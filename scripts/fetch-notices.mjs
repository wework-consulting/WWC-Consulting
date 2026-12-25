/* 정부지원사업 공고 수집기
   기업마당 지원사업정보 API와 K-Startup 사업공고 API(공공데이터포털)에서 접수 중·예정 공고를 받아
   site/notices.json 하나로 정리합니다. GitHub Actions가 매일 아침 실행합니다.
   - 인증키는 환경변수(BIZINFO_API_KEY, KSTARTUP_API_KEY)로만 받고, 파일이나 로그에 남기지 않습니다.
   - 한쪽 API가 실패하면 그쪽은 어제 받은 공고를 그대로 유지합니다. 둘 다 실패하면 파일을 바꾸지 않고 실패로 끝냅니다.
   - 접속이 잠시 끊긴 경우에는 2분, 4분 뒤에 다시 시도합니다.
   - 응답 필드 이름이 바뀌어도 버티도록 후보 이름을 차례로 찾고, 실제로 받은 필드 이름을 meta에 기록합니다. */
import { readFile, writeFile } from 'node:fs/promises';

const OUT = process.env.NOTICES_OUT || 'site/notices.json';
const BIZ_URL = process.env.BIZINFO_URL || 'https://www.bizinfo.go.kr/uss/rss/bizinfoApi.do';
// K-Startup 공고 조회 주소: 공식 End Point는 kisedKstartupService02. 기능 경로 이름이 명세에 없어 후보를 차례로 시험하고, 맞은 주소를 meta에 남깁니다.
const KS_BASE = process.env.KS_BASE || 'https://apis.data.go.kr/B552735/';
const KS_URLS = process.env.KSTARTUP_URL ? [process.env.KSTARTUP_URL]
  : ['kisedKstartupService02/getAnnouncementInformation02', 'kisedKstartupService02/getAnnouncementInformation01', 'kisedKstartupService02/getAnnouncementInformation', 'kisedKstartupService01/getAnnouncementInformation01'].map((x) => KS_BASE + x);
// 기업마당(공공데이터포털 「중소벤처기업부_중소기업 지원사업 공고 조회 서비스」) 공고 조회 주소
const BIZGO_BASE = 'https://apis.data.go.kr/1421000/bizinfo';
const BIZGO_URLS = [process.env.BIZINFO_GO_URL || BIZGO_BASE + '/pblancBsnsService'];
// 일시적인 접속 장애일 때 다시 받기까지 기다리는 시간(초). 두 번 더 시도합니다.
const RETRY_WAITS = (process.env.RETRY_WAITS || '120,240').split(',').map(Number);
const isTransient = (m) => /fetch failed|abort|terminated|ECONN|ETIMEDOUT|ENOTFOUND|EAI_AGAIN|UND_ERR|socket|HTTP 5\d\d|HTTP 429/i.test(String(m));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const dec = (k) => { k = (k || '').trim(); if (k.includes('%')) { try { return decodeURIComponent(k); } catch (e) { /* 그대로 사용 */ } } return k; };
// 공공데이터포털 인증키 하나로 기업마당(중기부 공고 조회 서비스)과 K-Startup을 모두 받습니다. 기업마당 자체 키는 선택입니다.
const GO_KEY = dec(process.env.DATA_GO_KR_KEY);
const BIZ_KEY = (process.env.BIZINFO_API_KEY || '').trim();
const KS_KEY = dec(process.env.KSTARTUP_API_KEY) || GO_KEY;

const now = new Date(Date.now() + 9 * 3600e3); // 한국 시간
const TODAY = now.toISOString().slice(0, 10);
const SIDO = [['서울', '서울'], ['부산', '부산'], ['대구', '대구'], ['인천', '인천'], ['광주', '광주'], ['대전', '대전'], ['울산', '울산'], ['세종', '세종'],
  ['경기', '경기'], ['강원', '강원'], ['충북', '충북'], ['충청북', '충북'], ['충남', '충남'], ['충청남', '충남'], ['전북', '전북'], ['전라북', '전북'],
  ['전남', '전남'], ['전라남', '전남'], ['경북', '경북'], ['경상북', '경북'], ['경남', '경남'], ['경상남', '경남'], ['제주', '제주']];

const CITY = { 강원: '춘천|원주|강릉|동해|태백|속초|삼척|홍천|횡성|평창|정선|철원|화천|양구|인제|고성군|양양|영월', 충북: '청주|충주|제천|보은|옥천|영동|증평|진천|괴산|음성|단양',
  충남: '천안|공주|보령|아산|서산|논산|계룡|당진|금산|부여|서천|청양|홍성|예산|태안', 전북: '전주|군산|익산|정읍|남원|김제|완주|진안|무주|장수|임실|순창|고창|부안',
  전남: '목포|여수|순천|나주|광양|담양|곡성|구례|고흥|보성|화순|장흥|강진|해남|영암|무안|함평|영광|장성|완도|진도|신안', 경북: '포항|경주|김천|안동|구미|영주|영천|상주|문경|경산|의성|청송|영양|영덕|청도|고령|성주|칠곡|예천|봉화|울진|울릉',
  경남: '창원|진주|통영|사천|김해|밀양|거제|양산|의령|함안|창녕|남해|하동|산청|함양|거창|합천', 경기: '수원|성남|고양|용인|부천|안산|안양|남양주|화성|평택|의정부|시흥|파주|김포|광명|군포|하남|오산|이천|안성|의왕|양평|여주|과천|구리|포천|동두천|가평|연천|판교|광교',
  제주: '서귀포', 울산: '울주' };
const CITY_RE = Object.entries(CITY).map(([k, v]) => [new RegExp(`(${v})(시|군|구)?`), k]);
const cityRegion = (t) => { const r = new Set(); CITY_RE.forEach(([re, k]) => { if (re.test(t)) r.add(k); }); return [...r]; };
const pickReg = (...tries) => { for (const t of tries) { if (!t) continue; const r = typeof t === 'function' ? t() : t; if (r && r.length) return r; } return []; };
// K-Startup 지역: 지원지역 값 → 시·군이 운영하는 기관(예: 춘천시○○센터) → 기관명의 시·도 → 지역 값이 비었을 때만 공고명의 시·도
const ksRegion = (regStr, org, title) => {
  const byOrg = Object.entries(CITY).filter(([, v]) => new RegExp(`(${v})(시|군)`).test(org)).map(([k]) => k);
  if (regStr && !/전국/.test(regStr)) { const r = regionsOf(regStr); if (r.length) return r; }
  if (byOrg.length) return byOrg;
  const sido = regionsOf(org); if (sido.length) return sido;
  return regStr ? [] : regionsOf(title);
};
const hide = (s) => [BIZ_KEY, KS_KEY, GO_KEY, encodeURIComponent(GO_KEY || '\u0000'), encodeURIComponent(KS_KEY || '\u0000')].filter(Boolean).reduce((t, k) => t.split(k).join('***'), String(s));
const pick = (o, names) => { for (const k of names) if (o[k] != null && String(o[k]).trim() !== '') return String(o[k]).trim(); return ''; };
const clean = (s, n) => { const t = String(s || '').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&#(\d+);/g, (m, n) => String.fromCharCode(+n)).replace(/&#x([0-9a-f]+);/gi, (m, n) => String.fromCharCode(parseInt(n, 16))).replace(/\s+/g, ' ').trim(); return n && t.length > n ? t.slice(0, n - 1) + '…' : t; };
const ymd = (s) => { const m = String(s || '').match(/(20\d{2})[-.\/년\s]*(\d{1,2})[-.\/월\s]*(\d{1,2})/); return m ? `${m[1]}-${m[2].padStart(2, '0')}-${m[3].padStart(2, '0')}` : ''; };
const allDates = (s) => [...String(s || '').matchAll(/(20\d{2})[-.\/]?(\d{2})[-.\/]?(\d{2})/g)].map((m) => `${m[1]}-${m[2]}-${m[3]}`);
const regionsOf = (...txt) => { const t = txt.join(' '); if (/전국/.test(t)) return []; const r = new Set(); SIDO.forEach(([k, v]) => { if (t.includes(k)) r.add(v); }); return [...r]; };

async function getJSON(url, tries = 3) {
  let last;
  for (let i = 0; i < tries; i++) {
    try {
      const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), 30000);
      const res = await fetch(url, { signal: ctl.signal, headers: { Accept: 'application/json' } });
      clearTimeout(tm);
      const text = await res.text();
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${text.slice(0, 200)}`);
      try { return JSON.parse(text); } catch (e) { throw new Error('JSON 아님: ' + text.slice(0, 200)); }
    } catch (e) { last = e; await new Promise((r) => setTimeout(r, 2000 * (i + 1))); }
  }
  const code = last?.cause?.code || last?.cause?.message;
  throw new Error(hide((last && last.message || last) + (code ? ` (${code})` : '')));
}

/* 기업마당 */
const asArr = (v) => (Array.isArray(v) ? v : v ? [v] : []);
function goErr(js) { const g = js?.OpenAPI_ServiceResponse?.cmmMsgHeader; if (g) return `${g.returnReasonCode || ''} ${g.errMsg || ''} ${g.returnAuthMsg || ''}`.trim(); const h = js?.response?.header || js?.header; if (h && h.resultCode && !['00', '0', '000'].includes(String(h.resultCode))) return `${h.resultCode} ${h.resultMsg || ''}`; if (js?.resultCode && !['00', '0'].includes(String(js.resultCode)) && js.errMsg) return `${js.resultCode} ${js.errMsg}`; return ''; }
async function fetchBizinfo(meta) {
  const viaGo = !!GO_KEY || !BIZ_KEY;
  if (!GO_KEY && !BIZ_KEY) throw new Error('DATA_GO_KR_KEY·BIZINFO_API_KEY 모두 없음');
  meta.via = viaGo ? '공공데이터포털' : '기업마당';
  const out = []; const UNIT = 100;
  const qs = (page) => (viaGo ? new URLSearchParams({ serviceKey: GO_KEY, dataType: 'json', pageNo: String(page), numOfRows: String(UNIT) })
    : new URLSearchParams({ crtfcKey: BIZ_KEY, dataType: 'json', pageUnit: String(UNIT), pageIndex: String(page) }));
  let url = viaGo ? null : BIZ_URL, first = null;
  if (viaGo) {
    const tried = [];
    for (const u of BIZGO_URLS) {
      try { const js = await getJSON(`${u}?${qs(1)}`, 2); const e = goErr(js); if (e) throw new Error(e); url = u; first = js; break; }
      catch (e) { tried.push(`${u.replace(BIZGO_BASE, '') || '(기본)'}: ${hide(e.message).slice(0, 60)}`); throw e; }
    }
    meta.tried = tried;
    if (!url) throw new Error('기업마당 공고 조회 경로를 찾지 못함');
    meta.url = url.replace(BIZGO_BASE, '/1421000/bizinfo');
  }
  for (let page = 1; page <= 40; page++) {
    const js = page === 1 && first ? first : await getJSON(`${url}?${qs(page)}`);
    if (js.reqErr) throw new Error('기업마당 오류: ' + js.reqErr);
    const e = goErr(js); if (e) throw new Error('공공데이터포털 오류: ' + e);
    const body = js.response?.body || js.body || {};
    const arr = asArr(js.jsonArray || body.items?.item || body.items || js.items || js.data || (Array.isArray(js) ? js : null));
    if (page === 1) { meta.keys = arr[0] ? Object.keys(arr[0]) : []; meta.shape = Object.keys(js).slice(0, 6); meta.total = Number(body.totalCount ?? js.totalCount ?? arr[0]?.totCnt) || null; }
    arr.forEach((o) => {
      const period = pick(o, ['reqstBeginEndDe', 'reqstDt']);
      const ds = allDates(period);
      const tags = pick(o, ['hashtags']).split(/[,#]/).map((s) => s.trim()).filter(Boolean);
      const org = pick(o, ['jrsdInsttNm']), exe = pick(o, ['excInsttNm']);
      let url = pick(o, ['pblancUrl', 'link']); if (url.startsWith('/')) url = 'https://www.bizinfo.go.kr' + url;
      out.push({ id: 'b-' + pick(o, ['pblancId', 'seq']), src: '기업마당', n: clean(pick(o, ['pblancNm', 'title']), 200), org, exe,
        sum: clean(pick(o, ['bsnsSumryCn', 'description']), 180), field: pick(o, ['pldirSportRealmLclasCodeNm']), sub: pick(o, ['pldirSportRealmMlsfcCodeNm']),
        target: clean(pick(o, ['trgetNm']), 80), reg: pickReg(regionsOf(tags.join(' '), org, exe), () => cityRegion(`${org} ${exe}`)),
        start: ds.length === 1 && /^\s*~|까지/.test(period) ? '' : ds[0] || '', end: ds[1] || (ds.length === 1 && /^\s*~|까지/.test(period) ? ds[0] : ''),
        always: !ds.length || /상시|소진|수시/.test(period), period: clean(period, 60), url, tags: tags.slice(0, 12), posted: ymd(pick(o, ['creatPnttm'])) });
    });
    if (arr.length < UNIT || (meta.total && page * UNIT >= meta.total)) break;
  }
  return out;
}

/* K-Startup(공공데이터포털) */
async function fetchKstartup(meta) {
  if (!KS_KEY) throw new Error('KSTARTUP_API_KEY·DATA_GO_KR_KEY 모두 없음');
  const out = []; const PER = 100;
  const qs = (page) => { const q = new URLSearchParams({ serviceKey: KS_KEY, page: String(page), perPage: String(PER), returnType: 'json' }); q.set('cond[rcrt_prgs_yn::EQ]', 'Y'); return q; };
  let url = null, firstErr = null, js = null;
  for (const u of KS_URLS) {
    try { js = await getJSON(`${u}?${qs(1)}`, 2); const e = goErr(js); if (e) throw new Error('공공데이터포털 오류: ' + e); url = u; break; }
    catch (e) { firstErr = firstErr || e; if (isTransient(e.message) || /SERVICE_KEY|인증|30 |LIMITED|22 /.test(e.message)) throw e; }
  }
  if (!url) throw firstErr || new Error('K-Startup 주소를 찾지 못함');
  meta.url = url.replace(KS_BASE, '');
  for (let page = 1; page <= 30; page++) {
    if (page > 1) { js = await getJSON(`${url}?${qs(page)}`); const e = goErr(js); if (e) throw new Error('공공데이터포털 오류: ' + e); }
    const arr = asArr(js.data || js.response?.body?.items?.item || js.response?.body?.items);
    if (page === 1) { meta.keys = arr[0] ? Object.keys(arr[0]) : []; meta.total = Number(js.matchCount ?? js.totalCount) || null; }
    arr.forEach((o) => {
      const reg = pick(o, ['supt_regin']);
      out.push({ id: 'k-' + pick(o, ['pbanc_sn', 'biz_pbanc_sn', 'id']), src: 'K-Startup', n: clean(pick(o, ['biz_pbanc_nm', 'pbanc_nm', 'intg_pbanc_biz_nm']), 200),
        org: clean(pick(o, ['pbanc_ntrp_nm', 'sprv_inst', 'biz_prch_dprt_nm']), 60), exe: clean(pick(o, ['sprv_inst', 'biz_prch_dprt_nm']), 60),
        sum: clean(pick(o, ['pbanc_ctnt', 'biz_pbanc_ctnt']), 180), field: pick(o, ['supt_biz_clsfc']), sub: '',
        target: clean(pick(o, ['aply_trgt_ctnt', 'aply_trgt']), 80),
        reg: ksRegion(reg, pick(o, ['pbanc_ntrp_nm']) + ' ' + pick(o, ['sprv_inst']), pick(o, ['biz_pbanc_nm'])), start: ymd(pick(o, ['pbanc_rcpt_bgng_dt'])), end: ymd(pick(o, ['pbanc_rcpt_end_dt'])),
        always: false, period: '', url: pick(o, ['detl_pg_url', 'biz_aply_url', 'biz_gdnc_url']) || 'https://www.k-startup.go.kr',
        tags: [], enyy: pick(o, ['biz_enyy']), ageT: pick(o, ['biz_trgt_age']), posted: '' });
    });
    if (arr.length < PER || (meta.total && page * PER >= meta.total)) break;
  }
  return out;
}

const keyOf = (n) => n.replace(/\[[^\]]*\]|\([^)]*\)|20\d{2}년?(도)?|\s|[「」『』"'·,.\-_:]/g, '').toLowerCase();

async function main() {
  let prev = { items: [] };
  try { prev = JSON.parse(await readFile(OUT, 'utf8')); } catch (e) { /* 첫 실행 */ }
  const meta = { 기업마당: { ok: false }, 'K-Startup': { ok: false } };
  const jobs = [['기업마당', fetchBizinfo], ['K-Startup', fetchKstartup]];
  const got = {};
  let todo = jobs;
  for (let round = 0; todo.length; round++) {
    const again = [];
    for (const [name, fn] of todo) {
      const m = meta[name] = { ok: false };
      try { got[name] = await fn(m); m.ok = true; m.count = got[name].length; }
      catch (e) { m.error = hide(e.message || e); if (isTransient(m.error)) again.push([name, fn]); console.error(`[${name}] ${round + 1}번째 시도 실패: ${m.error}`); }
    }
    if (!again.length || round >= RETRY_WAITS.length) break;
    console.error(`일시적인 접속 장애로 보여 ${RETRY_WAITS[round]}초 뒤 다시 받습니다: ${again.map(([n]) => n).join(', ')}`);
    await sleep(RETRY_WAITS[round] * 1000);
    todo = again;
  }
  for (const [name] of jobs) {
    if (meta[name].ok) continue;
    got[name] = (prev.items || []).filter((x) => x.src === name);
    meta[name].kept = got[name].length;
    console.error(`[${name}] 실패 → 이전 공고 ${got[name].length}건 유지: ${meta[name].error}`);
  }
  if (!meta['기업마당'].ok && !meta['K-Startup'].ok) { console.error('두 API 모두 실패해 파일을 바꾸지 않습니다.'); process.exitCode = 1; return; }

  // 접수 종료일이 지난 공고 제외, K-Startup을 먼저 두어 창업기간 정보가 있는 쪽을 남김
  const seen = new Map(); const items = [];
  for (const it of [...got['K-Startup'], ...got['기업마당']]) {
    if (!it.n) continue;
    if (it.end && it.end < TODAY) continue;
    const k = keyOf(it.n);
    if (seen.has(k)) { const o = seen.get(k); if (!o.also) o.also = it.src; if (!o.reg.length && it.reg.length) o.reg = it.reg; continue; }
    seen.set(k, it); items.push(it);
  }
  items.sort((a, b) => (a.end || '9999') .localeCompare(b.end || '9999') || a.n.localeCompare(b.n, 'ko'));
  const doc = { updated: new Date().toISOString(), today: TODAY, count: items.length, meta, items };
  await writeFile(OUT, JSON.stringify(doc));
  console.log(`완료: ${items.length}건 (기업마당 ${meta['기업마당'].count ?? '실패'}, K-Startup ${meta['K-Startup'].count ?? '실패'})`);
  console.log('받은 필드:', JSON.stringify({ 기업마당: meta['기업마당'].keys, 'K-Startup': meta['K-Startup'].keys }));
}
main().catch((e) => { console.error(hide(e.stack || e)); process.exitCode = 1; });
