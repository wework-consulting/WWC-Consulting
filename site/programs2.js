/* 다른 부처 지원사업(2026년 공고 기준, 2026.12.7 확인)
   1차: 고용노동부 사업주 지원금·과학기술정보통신부(AI·데이터·SW·정보보호)·지식재산처
   2차: 산업통상부(FTA 통합공고·산업기술·디자인·에너지)·기후에너지환경부
   3차: 농림축산식품부·해양수산부·문화체육관광부·보건복지부·조달청·관세청·기타 부처, 창업 통합공고의 타 부처 사업
   금액을 공고문에서 확인하지 못한 사업은 '공고 확인'으로 둡니다.
   추가 필드: m 소관 부처, sub 허용 업종(KSIC 중분류 코드), b 근거 */
(function () {
  const L = window.PROGRAMS || (window.PROGRAMS = []);
  const SME = ['micro', 'small', 'medium'], SMEM = ['micro', 'small', 'medium', 'mid'], MICRO = ['micro'], ALL = ['micro', 'small', 'medium', 'mid'];
  const P = (o) => L.push(Object.assign({ sz: SME, tags: [], chk: [], st: '2026', b: '2026년 공고 기준' }, o));
  const W24 = 'https://www.work24.go.kr', KEAD = 'https://www.kead.or.kr', NOSA = 'https://www.nosa.or.kr', KOSHA = 'https://www.kosha.or.kr',
    COMWEL = 'https://www.comwel.or.kr', NIPA = 'https://www.nipa.kr', KDATA = 'https://kdata.or.kr', KISA = 'https://www.kisa.or.kr',
    NIA = 'https://www.nia.or.kr', IITP = 'https://www.iitp.kr', RIPC = 'https://www.ripc.org', KIPO = 'https://www.kipo.go.kr',
    IPM = 'https://www.ipmutual.or.kr', KOIPA = 'https://www.koipa.re.kr', MOTIR = 'https://www.motir.go.kr', KOTRA = 'https://www.kotra.or.kr',
    KITA = 'https://www.kita.net', KSURE = 'https://www.ksure.or.kr', YESFTA = 'https://www.yesfta.go.kr', IRIS = 'https://www.iris.go.kr',
    KIDP = 'https://www.kidp.or.kr', KICOX = 'https://www.kicox.or.kr', KEA = 'https://www.energy.or.kr', KEITI = 'https://www.keiti.re.kr',
    ME = 'https://www.me.go.kr', AT = 'https://www.at.or.kr', KATI = 'https://www.kati.net', APFS = 'https://www.apfs.kr', IPET = 'https://www.ipet.re.kr',
    KOAT = 'https://www.koat.or.kr', MOF = 'https://www.mof.go.kr', KIMST = 'https://www.kimst.re.kr', KOCCA = 'https://www.kocca.kr',
    KNTO = 'https://www.knto.or.kr', KTA = 'https://www.koreatravel.or.kr', MCST = 'https://www.mcst.go.kr', KSPO = 'https://www.kspo.or.kr',
    KHIDI = 'https://www.khidi.or.kr', PPS = 'https://www.pps.go.kr', CUSTOMS = 'https://www.customs.go.kr', KS = 'https://www.k-startup.go.kr',
    BIZ = 'https://www.bizinfo.go.kr', MFDS = 'https://www.haccp.or.kr', FOREST = 'https://www.forest.go.kr', KDB = 'https://www.kdb.co.kr',
    SAEIL = 'https://saeil.mogef.go.kr', MOIS = 'https://www.mois.go.kr', DAPA = 'https://www.dapa.go.kr', KTL = 'https://www.ktl.re.kr';
  const FOOD = ['C10', 'C11'], COSM = ['C20', 'G46', 'G47'], MED = ['C21', 'C27'], CONT = ['J58', 'J59', 'J60', 'R90', 'R91', 'M73'],
    FOODX = ['A01', 'A03', 'C10', 'C11', 'G46', 'G47'], TOUR = ['I55', 'I56', 'N75', 'R90', 'R91'], ICT = ['J58', 'J61', 'J62', 'J63', 'M70', 'M72'];

  /* ━━━━━ 1차 ━━━━━ */
  /* 고용노동부: 사업주 지원금 */
  const MOEL = '고용노동부';
  P({ id: 'h-pl-sub', m: MOEL, n: '육아휴직 지원금(사업주)', c: 'hire', o: '고용노동부', s: '근로자에게 육아휴직·육아기 근로시간 단축을 30일 이상 부여한 우선지원대상기업 사업주에게 지원.', a: '육아휴직자 1인당 월 30만원', t: '2026.1~12 수시', u: W24, sz: SME, tags: ['parent', 'hire'], chk: ['고용보험 우선지원대상기업 여부', '만 12개월 이내 자녀 특례는 2026년 하향 조정'] });
  P({ id: 'h-pl-share', m: MOEL, n: '업무분담지원금', c: 'hire', o: '고용노동부', s: '육아휴직·육아기 단축 근로자의 업무를 나눠 맡은 동료에게 보상한 사업주 지원. 2026.7부터 배우자 출산휴가도 포함.', a: '30인 미만 월 최대 60만원, 30인 이상 40만원(육아기 단축 20만원)', t: '2026 수시', u: W24, tags: ['parent', 'hire'], chk: ['업무분담자 지정·수당 지급 증빙', '30인 미만 여부로 단가 차등'] });
  P({ id: 'h-wlb45', m: MOEL, n: '워라밸일자리 장려금(워라밸+4.5 프로젝트)', c: 'hire', o: '고용노동부·노사발전재단', s: '임금 감소 없이 주 4.5일제 등 실근로시간을 줄인 기업의 인건비·인프라 지원.', a: '근로자 1인당 연 최대 720만원(신규 채용 시 연 최대 960만원 추가)', t: '2026 공모(참여신청 후 시행)', u: NOSA, emp: [20, null], tags: ['hire', 'parent'], chk: ['20인 이상 우선지원대상기업', '사업 시행 전 참여신청 필요(공모형)'] });
  P({ id: 'h-wlb-short', m: MOEL, n: '워라밸일자리 장려금(근로시간 단축·육아기 10시 출근제)', c: 'hire', o: '고용노동부', s: '가족돌봄·육아·학업 등으로 소정근로시간을 단축해 준 사업주에 장려금과 임금감소 보전금 지원.', a: '단축 근로자 1인당 월 최대 50만원, 육아기 10시 출근제 월 30만원', t: '2026 수시', u: W24, tags: ['parent', 'hire'], chk: ['단축 후 주 15~35시간 범위', '과거 워라밸일자리 장려금 수급 사업장은 제외'] });
  P({ id: 'h-flex', m: MOEL, n: '유연근무 장려금(일·가정 양립 환경개선)', c: 'hire', o: '고용노동부', s: '시차출퇴근·선택근무·재택·원격근무를 활용하게 한 우선지원대상기업 지원.', a: '유형별 월 20~30만원, 최대 1년', t: '2026 수시', u: W24, tags: ['parent', 'hire'], chk: ['전자적 근태기록 필요', '피보험자 수 30% 이내, 최대 70명'] });
  P({ id: 'h-wlb-infra', m: MOEL, n: '일·생활균형 인프라 구축비', c: 'hire', o: '고용노동부', s: '재택·원격근무용 시스템, 근태관리 시스템 등 유연근무 인프라 구축 비용 지원.', a: '구축비의 일부(한도 공고 확인)', t: '2026 공모', u: W24, tags: ['parent', 'ai'], chk: ['구축 전 신청 필요'] });
  P({ id: 'h-retain', m: MOEL, n: '고용유지지원금', c: 'crisis', o: '고용노동부', s: '매출 감소 등으로 고용조정이 불가피할 때 감원 대신 유급휴업·휴직을 하면 휴업·휴직수당 일부 지원.', a: '휴업수당의 2/3(우선지원), 1일 상한 있음', t: '2026 수시(계획 신고 후)', u: W24, sz: ALL, tags: ['crisis', 'hire'], chk: ['재고량 증가·매출 감소 등 고용조정 사유', '휴업·휴직 계획 사전 신고'] });
  P({ id: 'h-region', m: MOEL, n: '지역고용촉진지원금', c: 'hire', o: '고용노동부', s: '고용위기지역 등으로 이전하거나 신·증설해 지역 주민을 채용한 사업주 인건비 지원.', a: '임금의 일부, 1년', t: '2026 수시', u: W24, dom: ['고용위기 등 지정 지역', []], tags: ['hire'], chk: ['고용위기·조선업 등 지정 지역 해당', '이전·신증설 계획 사전 신고'] });
  P({ id: 'h-elder', m: MOEL, n: '고령자 고용지원금', c: 'hire', o: '고용노동부', s: '만 60세 이상 고령자 수가 늘어난 우선지원대상·중견기업에 분기별 지원.', a: '증가 인원 1인당 분기 30만원, 최대 2년', t: '2026 분기별', u: W24, sz: SMEM, tags: ['senior', 'hire'], chk: ['고용기간 1년 초과 60세 이상 근로자 수 증가', '2026 지원 단가'] });
  P({ id: 'h-dis', m: MOEL, n: '장애인 고용장려금', c: 'hire', o: '한국장애인고용공단', s: '의무고용률을 넘겨 장애인을 고용한 사업주에 초과 인원만큼 월별 지원.', a: '경증 월 35~50만원, 중증 월 70~90만원(성별·연령 차등)', t: '분기별 신청', u: KEAD, sz: ALL, dom: ['의무고용률 초과 장애인 고용', []], tags: ['hire'], chk: ['월 임금의 60% 한도', '최저임금 이상 지급'] });
  P({ id: 'h-dis-new', m: MOEL, n: '장애인 고용개선장려금(2026 신설)', c: 'hire', o: '한국장애인고용공단', s: '의무고용률(3.1%)에 못 미치는 50~99인 사업장이 중증장애인 고용을 늘리면 지원.', a: '중증장애인 1인당 월 35~45만원, 최장 1년', t: '2026.4~', u: KEAD, emp: [50, 99], dom: ['중증장애인 신규 고용', []], tags: ['hire'], chk: ['고용장려금과 동일인 중복 불가'] });
  P({ id: 'h-dis-std', m: MOEL, n: '장애인 표준사업장 설립 지원', c: 'hire', o: '한국장애인고용공단', s: '장애인을 일정 비율 이상 고용하는 표준사업장 설립·확장 시 시설·장비 비용 무상지원.', a: '공고 확인(사업장당 억원 단위)', t: '연중', u: KEAD, sz: ALL, dom: ['장애인 표준사업장 요건', []], tags: ['hire', 'sales'], chk: ['장애인 근로자 10명 이상·상시근로자 30% 이상 등 인증 요건'] });
  P({ id: 'h-dis-fac', m: MOEL, n: '장애인 고용시설·장비 무상지원', c: 'hire', o: '한국장애인고용공단', s: '장애인 근로자를 위한 작업 보조공학기기·편의시설·작업장비 지원.', a: '공고 확인', t: '연중', u: KEAD, sz: ALL, dom: ['장애인 근로자 고용', []], tags: ['hire', 'safety'] });
  P({ id: 'h-dorm', m: MOEL, n: '빈일자리 업종 기숙사 임차비 지원', c: 'hire', o: '고용노동부·지자체', s: '조선·뿌리·제조 등 인력난 업종 중소기업 근로자 기숙사 임차비 지원(지역별 운영).', a: '1인당 월 한도 내 지원', t: '지역별 공고', u: W24, ind: ['C'], tags: ['hire'], chk: ['시·도 지역고용 사업 운영 여부'] });
  P({ id: 'h-ojt', m: MOEL, n: '일학습병행', c: 'hire', o: '고용노동부·한국산업인력공단', s: '신규 채용 청년에게 현장훈련(OJT)과 외부훈련을 병행. 훈련비·현장교사 수당·인프라 지원.', a: '훈련비·전담인력 수당 지원', t: '학습기업 수시 모집', u: 'https://www.bizhrd.net', tags: ['edu', 'hire'], chk: ['상시근로자 20인 이상(일부 업종 예외)', '현장교사 지정'] });
  P({ id: 'h-learn', m: MOEL, n: '중소기업 학습조직화 지원', c: 'hire', o: '고용노동부·한국산업인력공단', s: '사내 학습조직(CoP)을 만들어 현장 노하우를 정리·공유하는 중소기업 지원.', a: '학습조 운영비·학습 인프라 지원', t: '연 1회 공모', u: 'https://www.hrd.go.kr', tags: ['edu', 'consult'] });
  P({ id: 'h-joint', m: MOEL, n: '대·중소 상생 공동훈련(공동훈련센터)', c: 'hire', o: '고용노동부', s: '대기업·대학 등 공동훈련센터가 협약 중소기업 재직자·채용예정자를 무료 훈련.', a: '훈련비 무료', t: '연중', u: 'https://www.hrd4u.or.kr', tags: ['edu', 'ai'], chk: ['공동훈련센터와 협약 체결'] });
  P({ id: 'h-digital', m: MOEL, n: '중소기업 재직자 AI·디지털 역량 훈련', c: 'hire', o: '고용노동부', s: '재직자 대상 AI·디지털 직무훈련 과정 비용 지원(국민내일배움카드·사업주훈련 연계).', a: '훈련비 지원', t: '연중', u: 'https://www.hrd.go.kr', tags: ['edu', 'ai'] });
  P({ id: 'h-hrd-doctor', m: MOEL, n: '능력개발전담주치의(중소기업 훈련 컨설팅)', c: 'hire', o: '고용노동부·한국산업인력공단', s: '훈련 경험이 적은 중소기업에 전담 컨설턴트가 훈련 진단·과정 설계·지원금 신청을 무료 지원.', a: '무료 컨설팅', t: '연중', u: 'https://www.hrd4u.or.kr', tags: ['edu', 'consult'] });
  P({ id: 'h-workinno', m: MOEL, n: '일터혁신 컨설팅', c: 'consult', o: '고용노동부·노사발전재단', s: '인사·임금체계, 노사관계, 근로시간, 고령자 고용 등 일하는 방식 개선 컨설팅 무료 제공.', a: '무료 컨설팅', t: '연중 신청', u: NOSA, tags: ['consult', 'senior', 'hire'], chk: ['상시근로자 300인 미만 우선'] });
  P({ id: 'h-daycare', m: MOEL, n: '직장어린이집 설치·운영 지원', c: 'hire', o: '근로복지공단', s: '중소기업 단독 또는 공동 직장어린이집 설치비·운영비 지원.', a: '공동 설치 시 우대(한도 공고 확인)', t: '연중', u: COMWEL, sz: ALL, tags: ['parent'] });
  P({ id: 'h-welfare-fund', m: MOEL, n: '공동근로복지기금 지원', c: 'hire', o: '근로복지공단', s: '중소기업 여럿이 함께 근로복지기금을 만들면 출연금에 맞춰 정부가 매칭 지원.', a: '출연금 매칭(연 한도 공고 확인)', t: '연중', u: COMWEL, tags: ['hire'] });
  P({ id: 'h-saeil', m: '성평등가족부', n: '새일여성인턴', c: 'hire', o: '성평등가족부·여성새로일하기센터', s: '경력단절 여성을 인턴으로 채용한 기업에 인턴 지원금과 정규직 전환 후 고용유지 장려금 지원.', a: '인턴 기간 월 지원 + 고용유지 장려금', t: '연중(센터별)', u: SAEIL, tags: ['hire'] });
  /* 고용노동부: 산업안전 */
  P({ id: 's-smart', m: MOEL, n: '스마트 안전장비 지원', c: 'safety', o: '안전보건공단', s: '50인 미만 사업장의 IoT·AI 기반 끼임·충돌 방지 등 스마트 안전장비 구입비 지원.', a: '구입비 80% 이내, 최대 3천만원', t: '연초 공고', u: KOSHA, emp: [0, 49], tags: ['safety', 'ai'], chk: ['2026년 지정 35종 품목', '예산 소진 시 조기 마감'] });
  P({ id: 's-invest', m: MOEL, n: '안전투자 혁신사업(위험공정·장비 개선)', c: 'safety', o: '안전보건공단', s: '50인 미만 제조업 등의 노후·위험 설비 교체와 공정 개선 비용 지원.', a: '공고 확인', t: '연초 공고', u: KOSHA, emp: [0, 49], tags: ['safety', 'sf'], chk: ['대상 위험기계·공정 목록'] });
  P({ id: 's-loan', m: MOEL, n: '산재예방시설 융자', c: 'safety', o: '안전보건공단', s: '위험기계 교체, 작업환경 개선 등 산재예방 시설 투자에 저리 융자.', a: '저리 시설자금(한도·금리 공고 확인)', t: '연중(예산 소진 시까지)', u: KOSHA, tags: ['safety', 'fund'] });
  P({ id: 's-consult', m: MOEL, n: '소규모 사업장 안전보건관리체계 구축 컨설팅', c: 'safety', o: '고용노동부·안전보건공단', s: '중대재해처벌법 대응을 위해 50인 미만 사업장의 안전보건관리체계 구축을 무료 컨설팅.', a: '무료 컨설팅', t: '연중', u: KOSHA, emp: [0, 49], tags: ['safety', 'consult'] });
  P({ id: 's-health', m: MOEL, n: '건강일터 조성 지원', c: 'safety', o: '안전보건공단', s: '근골격계·뇌심혈관·직업성 질환 예방을 위한 작업환경 개선 비용 지원.', a: '공고 확인', t: '연초 공고', u: KOSHA, emp: [0, 49], tags: ['safety'] });

  /* 과학기술정보통신부 */
  const MSIT = '과학기술정보통신부';
  P({ id: 'i-data', m: MSIT, n: '데이터바우처', c: 'ai', o: '과학기술정보통신부·한국데이터산업진흥원', s: '데이터 구매·가공(AI 학습용 가공 포함) 비용을 바우처로 지원.', a: '일반 최대 4,500만원, 공개·활용 최대 7,500만원', t: '2026.3.31 접수 마감(연 1회)', u: KDATA, sz: SMEM, tags: ['ai', 'rnd'], chk: ['자부담(현금) 비율', '2027 공고는 1~3월 예상'] });
  P({ id: 'i-ax1', m: MSIT, n: 'AX 원스톱 바우처', c: 'ai', o: '과학기술정보통신부·NIPA', s: 'AI 도입 진단부터 솔루션 구축·실증까지 한 번에 지원하는 컨소시엄형 바우처.', a: '과제당 약 13억원(20개 과제)', t: '2026 상반기 공고', u: NIPA, sz: SMEM, tags: ['ai', 'sf'], chk: ['수요기업·공급기업 컨소시엄 구성', '2027 공고 여부'] });
  P({ id: 'i-cloud', m: MSIT, n: '클라우드 서비스 이용 지원(SaaS 바우처)', c: 'ai', o: '과학기술정보통신부·NIPA', s: '중소기업이 클라우드(SaaS·IaaS) 서비스를 도입할 때 이용료 지원.', a: '공고 확인', t: '연초 공고', u: NIPA, tags: ['ai'] });
  P({ id: 'i-saas', m: MSIT, n: 'SaaS 개발·전환 지원', c: 'ai', o: '과학기술정보통신부·NIPA', s: '설치형 SW를 SaaS로 바꾸거나 신규 SaaS를 개발하는 SW기업 지원.', a: '공고 확인', t: '연초 공고', u: NIPA, sub: ICT, tags: ['rnd', 'ai'], chk: ['SW 개발·공급 기업'] });
  P({ id: 'i-swclub', m: MSIT, n: 'SW 고성장클럽', c: 'startup', o: '과학기술정보통신부·NIPA', s: '고성장 SW기업에 사업화 자금과 맞춤형 성장 프로그램 지원.', a: '공고 확인', t: '상반기 공고', u: NIPA, sub: ICT, tags: ['startup', 'rnd'], chk: ['최근 매출·고용 성장률 요건'] });
  P({ id: 'i-gpu', m: MSIT, n: 'AI 컴퓨팅 자원(GPU) 활용 지원', c: 'ai', o: '과학기술정보통신부·NIPA', s: 'AI 모델 개발·학습에 필요한 고성능 GPU 자원을 무상 또는 저렴하게 제공.', a: '컴퓨팅 자원 제공(공고 확인)', t: '연중 공고', u: NIPA, tags: ['ai', 'rnd'] });
  P({ id: 'i-aidata', m: MSIT, n: 'AI 학습용 데이터 구축', c: 'ai', o: '과학기술정보통신부·NIA', s: '분야별 AI 학습용 데이터를 구축하는 컨소시엄 과제(데이터 구축·가공 기업 참여).', a: '과제별 공고', t: '상반기 공고', u: NIA, sz: SMEM, tags: ['ai', 'rnd'] });
  P({ id: 'i-iitp', m: MSIT, n: 'ICT R&D(정보통신·방송 기술개발)', c: 'rnd', o: '과학기술정보통신부·IITP', s: 'AI·SW·네트워크·반도체 등 ICT 분야 기술개발 과제.', a: '과제별 공고', t: '연초 통합공고', u: IRIS, sz: SMEM, tags: ['rnd', 'ai'], chk: ['기업부설연구소 또는 연구전담부서'] });
  P({ id: 'i-kglobal', m: MSIT, n: 'ICT 창업 지원(K-Global 액셀러레이터 등)', c: 'startup', o: '과학기술정보통신부·NIPA', s: 'ICT 분야 창업기업 보육·투자유치·해외진출 프로그램.', a: '프로그램별 공고', t: '상반기 공고', u: NIPA, age: [0, 7], sub: ICT, tags: ['startup', 'export'] });
  P({ id: 'i-b2g', m: MSIT, n: '본투글로벌센터 해외진출 지원', c: 'export', o: '과학기술정보통신부·본투글로벌센터', s: 'ICT 스타트업의 해외 법인 설립·법률·회계·특허 자문을 무료 지원.', a: '전문 자문 무료', t: '연중 멤버사 모집', u: 'https://www.born2global.com', sub: ICT, tags: ['export', 'startup', 'consult'] });
  P({ id: 'i-sec-pkg', m: MSIT, n: '중소기업 정보보호 지원(IT보안 패키지·SECaaS)', c: 'tprot', o: '과학기술정보통신부·KISA', s: '보안 솔루션·보안관제(SECaaS) 도입 비용의 80%를 지원.', a: 'IT보안 패키지 최대 480만원, SECaaS 최대 360만원', t: '2026 상반기 공고', u: KISA, tags: ['tprot', 'ai'], chk: ['자부담 20%'] });
  P({ id: 'i-sec-consult', m: MSIT, n: '지역정보보호센터 무료 보안 컨설팅', c: 'tprot', o: '과학기술정보통신부·KISA', s: '지역 중소기업의 보안 취약점 점검과 개인정보 관리체계 컨설팅을 무료로 제공.', a: '무료', t: '연중', u: KISA, tags: ['tprot', 'consult'] });
  P({ id: 'i-ismsp', m: MSIT, n: '중소기업 정보보호 인증(ISMS 등) 취득 지원', c: 'cert', o: '과학기술정보통신부·KISA', s: '정보보호 관리체계 인증 취득을 위한 컨설팅 비용 지원.', a: '공고 확인', t: '상반기 공고', u: KISA, tags: ['cert', 'tprot'] });
  P({ id: 'i-fund', m: MSIT, n: '정보통신응용기술개발지원 융자(ICT 융자)', c: 'fund', o: '과학기술정보통신부', s: '정보통신진흥기금으로 ICT 중소기업의 기술개발·사업화 자금을 저리 융자.', a: '공고 확인', t: '연초 공고', u: BIZ, sub: ICT, tags: ['fund', 'rnd'] });

  /* 지식재산처 */
  const MOIP = '지식재산처';
  P({ id: 'p-didim', m: MOIP, n: 'IP 디딤돌 프로그램', c: 'ip', o: '지식재산처·지역지식재산센터', s: '예비창업자의 아이디어를 특허로 권리화하고 창업 컨설팅을 지원.', a: '권리화·컨설팅 지원', t: '상·하반기 공고', u: RIPC, age: [0, 0], tags: ['ip', 'startup'], chk: ['예비창업자(사업자 등록 전) 대상'] });
  P({ id: 'p-narae', m: MOIP, n: 'IP 나래 프로그램', c: 'ip', o: '지식재산처·지역지식재산센터', s: '창업 7년 이내 기업에 100일간 8회 전문가가 특허 전략·IP 경영전략을 밀착 컨설팅.', a: '컨설팅 + 권리화 비용 지원', t: '상·하반기 공고(지역별)', u: RIPC, age: [0, 7], tags: ['ip', 'startup', 'consult'], chk: ['글로벌 IP스타기업 등과 중복 지원 불가'] });
  P({ id: 'p-star', m: MOIP, n: '글로벌 IP스타기업 육성', c: 'ip', o: '지식재산처·지역지식재산센터', s: '수출(예정) 중소기업에 해외 권리화·특허맵·브랜드·디자인 개발을 3년간 종합 지원.', a: '연간 5천만원 이내, 최대 3년', t: '2026.1.12~2.19 접수(연 1회)', u: RIPC, tags: ['ip', 'export'], chk: ['본사 소재 지역센터에 신청', '2027 공고 1월 예상'] });
  P({ id: 'p-emerg', m: MOIP, n: '지식재산 긴급지원(중소기업 IP 바로지원)', c: 'ip', o: '지식재산처·지역지식재산센터', s: '해외 출원·분쟁 대응 등 급하게 필요한 지식재산 비용을 신속 지원.', a: '공고 확인', t: '연중(지역별)', u: RIPC, tags: ['ip', 'tprot'] });
  P({ id: 'p-sbiz', m: MOIP, n: '소상공인 IP 창출지원(브랜드·디자인)', c: 'ip', o: '지식재산처·지역지식재산센터', s: '소상공인의 브랜드·포장 디자인 개발과 상표·디자인 출원을 지원.', a: '전문기관 개발비 지원', t: '상반기 공고(지역별)', u: RIPC, sz: MICRO, tags: ['ip', 'sales'] });
  P({ id: 'p-iprnd', m: MOIP, n: 'IP-R&D 전략지원(특허 기반 연구개발 전략)', c: 'ip', o: '지식재산처·한국특허전략개발원', s: 'R&D 착수 전 특허 분석으로 회피 설계·핵심특허 확보 전략을 마련해 주는 사업.', a: '전략 수립 비용 지원', t: '상반기 공고', u: 'https://www.kista.re.kr', tags: ['ip', 'rnd'], chk: ['진행 중이거나 계획된 R&D 과제 보유'] });
  P({ id: 'p-eval', m: MOIP, n: 'IP 사업화·금융 연계 가치평가 지원', c: 'ip', o: '지식재산처', s: '특허 가치평가 비용을 지원해 IP 담보대출·보증·투자 유치에 활용.', a: '평가비 지원', t: '연중', u: KIPO, tags: ['ip', 'fund'] });
  P({ id: 'p-loan', m: MOIP, n: 'IP 담보대출(IP 금융)', c: 'ip', o: '지식재산처·협약 은행', s: '특허 등 지식재산을 담보로 은행 대출. 회수지원 장치로 은행 취급을 뒷받침.', a: '은행별 한도', t: '연중', u: KIPO, tags: ['fund', 'ip'] });
  P({ id: 'p-mutual', m: MOIP, n: '지식재산공제', c: 'ip', o: '지식재산처·한국발명진흥회', s: '부금을 적립해 두고 해외 출원·분쟁 비용이 필요할 때 대출받는 공제 제도.', a: '적립 부금 대비 대출', t: '연중 가입', u: IPM, tags: ['ip', 'export'] });
  P({ id: 'p-fee', m: MOIP, n: '특허·상표 수수료 감면', c: 'ip', o: '지식재산처', s: '중소기업의 출원료·심사청구료·등록료 등을 감면.', a: '중소기업 감면(공고 확인)', t: '상시', u: KIPO, tags: ['ip'] });
  P({ id: 'p-priority', m: MOIP, n: '특허 우선심사', c: 'ip', o: '지식재산처', s: '벤처·이노비즈, 수출 관련, 녹색기술 등 해당 시 특허를 빨리 심사받는 제도.', a: '심사 기간 단축', t: '상시', u: KIPO, tags: ['ip', 'cert'] });
  P({ id: 'p-dispute', m: MOIP, n: '특허분쟁 대응전략 지원', c: 'ip', o: '지식재산처·한국지식재산보호원', s: '국내외 특허분쟁에 휘말린 중소기업에 대응 전략과 비용 지원.', a: '공고 확인', t: '연중', u: KOIPA, tags: ['tprot', 'ip', 'export'] });
  P({ id: 'p-kbrand', m: MOIP, n: 'K-브랜드 분쟁대응·해외 위조상품 차단', c: 'ip', o: '지식재산처·한국지식재산보호원', s: '해외 상표 무단선점 대응, 온라인 위조상품 모니터링·차단 지원.', a: '공고 확인', t: '연중', u: KOIPA, tags: ['tprot', 'export', 'ip'] });
  P({ id: 'p-secret', m: MOIP, n: '영업비밀보호센터(원본증명 등)', c: 'tprot', o: '지식재산처·한국지식재산보호원', s: '영업비밀 원본증명, 유출 대응 법률자문, 관리체계 컨설팅.', a: '무료·저가', t: '상시', u: 'https://www.tradesecret.or.kr', tags: ['tprot', 'ip'] });
  P({ id: 'p-exporter', m: MOIP, n: '수출 도전기업 IP 위험 대응역량 강화', c: 'ip', o: '지식재산처·한국지식재산보호원', s: '수출을 앞둔 기업의 진출국 특허 침해 위험 분석과 대응 전략 컨설팅.', a: '공고 확인', t: '상반기 공고', u: KOIPA, tags: ['export', 'ip', 'tprot'] });
  P({ id: 'p-job', m: MOIP, n: '직무발명보상 우수기업 인증', c: 'cert', o: '지식재산처', s: '직무발명 보상제도를 운영하는 기업 인증. 특허 우선심사·정부사업 가점.', a: '가점·우선심사', t: '연중', u: KIPO, tags: ['cert', 'ip'], chk: ['직무발명 보상 규정 보유'] });
  P({ id: 'p-ideas', m: MOIP, n: '공공 특허기술 이전·사업화 지원', c: 'ip', o: '지식재산처', s: '대학·공공연 보유 특허를 이전받아 사업화하는 기업에 기술이전·사업화 지원.', a: '공고 확인', t: '상반기 공고', u: KIPO, tags: ['ip', 'rnd'] });
  P({ id: 'p-pkg27', m: MOIP, n: 'IP 전략패키지 지원(2027 신설 예정)', c: 'ip', o: '지식재산처', s: '지역 창업기업에 IP 진단부터 기술·경영전략 자문까지 맞춤형 종합 지원 예정.', a: '공고 전', t: '2027 공고 예정', u: RIPC, age: [0, 7], st: '2027', b: '2027년 신설 계획 발표(2026.11)', tags: ['ip', 'startup'], chk: ['공고 전: 세부 요건 미정'] });

  /* ━━━━━ 2차 ━━━━━ */
  /* 산업통상부(FTA 통합공고 등) */
  const MOTIE = '산업통상부';
  P({ id: 't-fta', m: MOTIE, n: 'FTA 활용 컨설팅(원산지 관리)', c: 'export', o: '산업통상부·FTA통상진흥센터 등', s: 'FTA 특혜관세 활용을 위한 원산지 판정·증명서 발급·사후검증 대응 컨설팅.', a: '무료·저가 컨설팅', t: '2026 통합공고(연중)', u: YESFTA, sz: SMEM, tags: ['export', 'consult'], chk: ['2026 FTA 활용지원사업 통합공고 참조(9개 부처·22개 기관)'] });
  P({ id: 't-ftapass', m: '관세청', n: '원산지관리시스템(FTA-PASS) 무료 보급', c: 'export', o: '관세청·한국원산지정보원', s: '원산지 판정·관리 전산시스템을 중소 수출기업에 무료 보급·교육.', a: '무료', t: '연중', u: YESFTA, tags: ['export'] });
  P({ id: 't-aeo', m: '관세청', n: '중소 수출기업 AEO 공인 지원', c: 'export', o: '관세청', s: '수출입 안전관리 우수업체(AEO) 공인 취득을 위한 컨설팅 지원. 통관 간소화 혜택.', a: '컨설팅 지원', t: '연중', u: CUSTOMS, tags: ['export', 'cert'] });
  P({ id: 't-fair', m: MOTIE, n: '해외전시회 개별참가 지원', c: 'export', o: '산업통상부·KOTRA', s: '기업이 직접 참가하는 해외전시회의 부스 임차료 등 직접비용과 마케팅비 지원.', a: '부스비 등 일부 지원', t: '2026 연중(승인까지 약 4일)', u: KOTRA, sz: SMEM, tags: ['export', 'sales'], chk: ['국고 지원 없이 개별 참가하는 전시회만 해당'] });
  P({ id: 't-pavilion', m: MOTIE, n: '해외전시회 한국관 참가(단체)', c: 'export', o: '산업통상부·KOTRA·무역협회', s: '주요 해외전시회 통합 한국관 부스·운송·홍보 지원.', a: '부스비 일부 지원', t: '전시회별 공고', u: KOTRA, sz: SMEM, tags: ['export', 'sales'] });
  P({ id: 't-mission', m: MOTIE, n: '무역사절단·수출상담회', c: 'export', o: '산업통상부·KOTRA', s: '국가·품목별 무역사절단 파견과 해외 바이어 상담 주선.', a: '현지 일정·상담 지원', t: '연중 공고', u: KOTRA, sz: SMEM, tags: ['export'] });
  P({ id: 't-bio', m: MOTIE, n: '바이오헬스케어 해외마케팅 지원', c: 'export', o: '산업통상부·KOTRA', s: '바이오·헬스케어 기업의 국제 전시회·파트너링·무역사절단 참가 지원.', a: '사업별 지원', t: '2026.1~12', u: KOTRA, sub: MED, tags: ['export'] });
  P({ id: 't-ksure', m: '산업통상부', n: '단기수출보험(중소·중견 Plus+ 등)', c: 'guar', o: '한국무역보험공사', s: '수출대금 미회수 위험을 보장. 중소기업 전용 상품은 보험료 할인·지자체 보험료 지원 연계.', a: '수출대금 보장', t: '상시', u: KSURE, sz: SMEM, exp: [1, null], tags: ['export', 'guar'] });
  P({ id: 't-ksure-g', m: '산업통상부', n: '수출신용보증(선적 전·후)', c: 'guar', o: '한국무역보험공사', s: '수출 계약을 근거로 은행 대출(제작자금 등)에 보증.', a: '수출 실적·계약 기반 한도', t: '상시', u: KSURE, sz: SMEM, tags: ['export', 'guar', 'fund'] });
  P({ id: 't-kita-fund', m: MOTIE, n: '무역진흥자금 융자(무역협회)', c: 'fund', o: '한국무역협회', s: '회원사 수출기업에 저리 무역진흥자금 융자.', a: '공고 확인', t: '상·하반기 공고', u: KITA, sz: SMEM, exp: [1, null], tags: ['fund', 'export'], chk: ['무역협회 회원사'] });
  P({ id: 't-kita-mkt', m: MOTIE, n: '무역협회 해외마케팅·수출 컨설팅', c: 'export', o: '한국무역협회', s: '해외 온라인 플랫폼 입점, 바이어 매칭, 수출 실무 상담 등.', a: '무료·일부 지원', t: '연중', u: KITA, sz: SMEM, tags: ['export', 'consult'] });
  P({ id: 't-ecom', m: MOTIE, n: '해외 온라인 플랫폼 입점(K-글로벌 몰 등)', c: 'export', o: '산업통상부·KOTRA', s: '아마존 등 해외 이커머스 플랫폼 입점과 판촉 지원.', a: '사업별 지원', t: '상반기 공고', u: KOTRA, tags: ['export', 'sales'] });
  P({ id: 't-rndi', m: MOTIE, n: '산업기술혁신사업(산업부 R&D)', c: 'rnd', o: '산업통상부·KEIT 등', s: '소재·부품·장비, 미래차, 로봇, 바이오 등 산업기술 개발 과제.', a: '과제별 공고', t: '연초 통합공고', u: IRIS, sz: SMEM, tags: ['rnd'], chk: ['기업부설연구소 또는 연구전담부서'] });
  P({ id: 't-sobujang', m: MOTIE, n: '소재·부품·장비 으뜸기업', c: 'rnd', o: '산업통상부', s: '핵심 소부장 품목 기업을 선정해 R&D·사업화·인력 등을 장기 패키지로 지원.', a: '장기 R&D 등 패키지', t: '연 1회 공모', u: MOTIR, sz: SMEM, ind: ['C'], tags: ['rnd'] });
  P({ id: 't-mid', m: MOTIE, n: '중견기업 성장 지원(월드클래스 플러스 등)', c: 'rnd', o: '산업통상부·KIAT', s: '중견기업과 중견 진입 예정 기업의 R&D·해외진출 지원.', a: '과제별 공고', t: '연초 공고', u: 'https://www.kiat.or.kr', sz: ['medium', 'mid'], tags: ['rnd', 'export'] });
  P({ id: 't-design', m: MOTIE, n: '디자인혁신역량강화(산업디자인 개발)', c: 'rnd', o: '산업통상부·한국디자인진흥원', s: '제품 디자인·브랜드 개발 비용 지원.', a: '과제별 공고', t: '상반기 공고', u: KIDP, tags: ['sales', 'rnd'] });
  P({ id: 't-ax-ind', m: MOTIE, n: '제조 AX 통합공고(AI 팩토리 선도 등)', c: 'ai', o: '산업통상부', s: '업종별 AI 팩토리 선도 모델과 제조 AI 전환 프로젝트(산업부 주관 AX 사업).', a: '과제별 공고', t: '2026 AX 통합공고', u: MOTIR, sz: SMEM, ind: ['C'], tags: ['ai', 'sf'] });
  P({ id: 't-protect', m: MOTIE, n: '산업기술 보호 컨설팅', c: 'tprot', o: '산업통상부·산업기술보호협회', s: '국가핵심·산업기술 보유 기업의 보호체계 진단과 보안 컨설팅.', a: '무료 컨설팅', t: '연중', u: 'https://www.kaits.or.kr', sz: SMEM, tags: ['tprot', 'consult'] });
  P({ id: 't-crisis', m: MOTIE, n: '산업위기대응 특별지역 이차보전', c: 'crisis', o: '산업통상부·지자체', s: '산업위기대응특별지역 소재 기업의 대출 이자 일부를 보전.', a: '이자 일부 보전', t: '지역별 공고', u: MOTIR, dom: ['산업위기대응 특별지역', []], tags: ['crisis', 'fund'], chk: ['특별지역 지정 지역 소재'] });
  P({ id: 't-cluster', m: MOTIE, n: '산업단지 입주기업 지원(산단공 스마트그린산단)', c: 'esg', o: '산업통상부·한국산업단지공단', s: '산업단지 입주기업의 에너지 절감·친환경 설비, 근로환경 개선 지원.', a: '공고 확인', t: '산단별 공고', u: KICOX, ind: ['C'], dom: ['산업단지 입주', []], tags: ['esg', 'sf'], chk: ['산업단지 입주기업'] });
  P({ id: 't-kc', m: MOTIE, n: '시험·인증 비용 지원(국가표준·KS 등)', c: 'cert', o: '산업통상부·국가기술표준원', s: 'KS 인증, 제품 안전인증, 해외 인증 등 시험·인증 비용 일부 지원.', a: '공고 확인', t: '연중', u: KTL, tags: ['cert', 'export'] });
  /* 에너지 */
  P({ id: 'e-loan', m: '기후에너지환경부', n: '에너지이용합리화자금 융자', c: 'esg', o: '한국에너지공단', s: '고효율 설비 교체, 폐열 회수 등 에너지 절약 시설 투자에 저리 융자.', a: '시설자금 저리 융자(한도 공고 확인)', t: '2026.4.9~12.31', u: KEA, sz: SMEM, tags: ['esg', 'fund'], chk: ['예산 소진 시 조기 마감'] });
  P({ id: 'e-audit', m: '기후에너지환경부', n: '중소기업 에너지진단 비용 지원', c: 'esg', o: '한국에너지공단', s: '에너지 사용량이 많은 중소 사업장의 에너지진단 비용 지원과 개선안 제시.', a: '진단비 일부 지원', t: '연중', u: KEA, ind: ['C'], tags: ['esg', 'consult'] });
  P({ id: 'e-hi', m: '기후에너지환경부', n: '소상공인 고효율기기 지원', c: 'esg', o: '한국에너지공단', s: '소상공인이 냉난방기·냉장고 등 고효율기기로 교체할 때 구입비 일부 지원.', a: '구입비 일부(한도 공고 확인)', t: '상반기 공고', u: KEA, sz: MICRO, tags: ['esg'] });
  P({ id: 'e-re', m: '기후에너지환경부', n: '신재생에너지 금융지원(자가용 태양광 등)', c: 'esg', o: '한국에너지공단', s: '사업장 지붕 태양광 등 신재생 설비 설치비 융자.', a: '설치비 저리 융자', t: '상반기 공고', u: KEA, tags: ['esg', 'fund'] });
  /* 기후에너지환경부 */
  const MCEE = '기후에너지환경부';
  P({ id: 'v-loan', m: MCEE, n: '미래환경산업육성융자', c: 'esg', o: '기후에너지환경부·한국환경산업기술원', s: '환경산업체의 시설·운전자금, 녹색 전환 투자 융자.', a: '공고 확인', t: '연초 공고', u: KEITI, dom: ['환경산업체·녹색 전환 투자', ['E37', 'E38', 'E39']], tags: ['esg', 'fund'], chk: ['환경산업체 또는 녹색 전환 투자 해당'] });
  P({ id: 'v-abs', m: MCEE, n: '녹색자산유동화증권(녹색 P-CBO) 이차보전', c: 'esg', o: '기후에너지환경부·한국환경산업기술원', s: '녹색 경제활동 기업이 회사채 유동화로 자금을 조달할 때 이자 일부 지원.', a: '이자 일부 보전', t: '공고 확인', u: KEITI, sz: SMEM, tags: ['esg', 'fund'] });
  P({ id: 'v-lca', m: MCEE, n: '환경성적표지(탄소발자국) 산정 지원', c: 'esg', o: '기후에너지환경부·한국환경산업기술원', s: '제품 탄소발자국·환경성적 산정 컨설팅과 인증 비용 지원. 공급망 탄소 요구 대응.', a: '컨설팅·인증비 지원', t: '상반기 공고', u: KEITI, tags: ['esg', 'cert', 'export'] });
  P({ id: 'v-label', m: MCEE, n: '환경표지 인증', c: 'cert', o: '기후에너지환경부·한국환경산업기술원', s: '친환경 제품 인증. 공공기관 녹색제품 의무구매 대상이 됨.', a: '인증(공공구매 연계)', t: '상시', u: KEITI, tags: ['cert', 'sales', 'esg'] });
  P({ id: 'v-prevent', m: MCEE, n: '소규모 사업장 대기방지시설 설치 지원', c: 'esg', o: '기후에너지환경부·지자체', s: '4~5종 소규모 대기배출 사업장의 노후 방지시설 설치·교체비 대부분을 보조.', a: '설치비 대부분 보조(자부담 일부)', t: '지자체별 공고', u: ME, ind: ['C'], dom: ['대기배출시설 4~5종 사업장', []], tags: ['esg', 'safety'], chk: ['대기배출시설 4~5종 사업장'] });
  P({ id: 'v-green', m: MCEE, n: '녹색기술·녹색전문기업 인증', c: 'cert', o: '기후에너지환경부 등 관계부처', s: '녹색기술 인증·녹색전문기업 확인. 정책자금·보증 우대와 공공구매 연계.', a: '정책 우대', t: '상시', u: 'https://www.greencertif.or.kr', tags: ['cert', 'esg'] });
  P({ id: 'v-eco', m: MCEE, n: '에코스타트업 지원', c: 'startup', o: '기후에너지환경부·한국환경산업기술원', s: '환경 분야 예비창업자와 창업 7년 이내 기업에 사업화 자금 지원.', a: '사업화 자금(공고 확인)', t: '상반기 공고', u: KEITI, age: [0, 7], dom: ['환경 분야 창업', ['E37', 'E38', 'E39', 'M71', 'M72']], tags: ['startup', 'esg'] });
  P({ id: 'v-export', m: MCEE, n: '환경산업 해외진출 지원', c: 'export', o: '기후에너지환경부·한국환경산업기술원', s: '환경기업의 해외 프로젝트 발굴, 타당성조사, 시장개척 지원.', a: '공고 확인', t: '상반기 공고', u: KEITI, dom: ['환경산업체', ['E37', 'E38', 'E39', 'M71', 'M72']], tags: ['export', 'esg'] });
  P({ id: 'v-rnd', m: MCEE, n: '환경기술 R&D(기후·환경 기술개발)', c: 'rnd', o: '기후에너지환경부·한국환경산업기술원', s: '탄소중립·자원순환·환경보건 등 환경기술 개발 과제.', a: '과제별 공고', t: '연초 공고', u: IRIS, sz: SMEM, dom: ['환경 분야 기술', ['E37', 'E38', 'E39', 'M70', 'M72']], tags: ['rnd', 'esg'] });
  P({ id: 'v-circular', m: MCEE, n: '순환경제 기업 지원(재활용·자원순환)', c: 'esg', o: '기후에너지환경부·한국환경공단', s: '재활용·자원순환 기업의 설비·기술 고도화 지원.', a: '공고 확인', t: '상반기 공고', u: 'https://www.keco.or.kr', ind: ['C', 'E'], dom: ['재활용·자원순환 기업', ['E38', 'E39']], tags: ['esg'] });

  /* ━━━━━ 3차 ━━━━━ */
  /* 농림축산식품부 */
  const MAFRA = '농림축산식품부';
  P({ id: 'a-food-voucher', m: MAFRA, n: '농식품 수출바우처', c: 'sector', o: '농림축산식품부·aT', s: '농식품 수출기업이 바우처로 해외 마케팅·인증·물류·디자인 서비스를 골라 이용.', a: '기업 규모·실적별 바우처(공고 확인)', t: '연초 공고', u: AT, sz: SMEM, sub: FOODX, tags: ['export', 'sales'], chk: ['농식품 품목 수출', '2026 K-푸드 수출지원 총 7,070억원 규모', '전년 수출 실적 구간'] });
  P({ id: 'a-next', m: MAFRA, n: '글로벌 NEXT K-푸드 프로젝트', c: 'sector', o: '농림축산식품부·aT', s: '라면을 잇는 차세대 수출 품목 기업을 선정해 해외 판촉·현지화 집중 지원(2026년 145개사).', a: '판촉·현지화 패키지', t: '연초 공모', u: AT, sz: SMEM, sub: FOOD, tags: ['export'] });
  P({ id: 'a-fair', m: MAFRA, n: '농식품 해외박람회·판촉 지원', c: 'sector', o: '농림축산식품부·aT', s: '해외 식품박람회 한국관 참가, 현지 유통매장 판촉행사 지원.', a: '부스·판촉비 지원', t: '연중', u: KATI, sub: FOODX, tags: ['export', 'sales'] });
  P({ id: 'a-fund', m: MAFRA, n: '농식품 수출·가공 정책자금', c: 'fund', o: '농림축산식품부·aT', s: '수출업체 원료 구매, 식품기업 시설·운영자금 저리 융자.', a: '공고 확인', t: '연초 공고', u: AT, sub: FOODX, tags: ['fund', 'export'] });
  P({ id: 'a-ferment', m: MAFRA, n: '종균활용 발효식품산업 지원', c: 'sector', o: '농림축산식품부·aT', s: '토종 종균을 쓰는 장류·식초류 제조업체의 제품 개발·시설 지원.', a: '공고 확인', t: '2026.3 공고', u: AT, sub: ['C10'], tags: ['rnd'], chk: ['장류·식초류 제조업체'] });
  P({ id: 'a-ai', m: MAFRA, n: '농식품 AI 응용제품 신속상용화', c: 'ai', o: '농림축산식품부·한국농업기술진흥원', s: '농식품 분야 AI 응용제품의 현장 실증과 상용화 지원.', a: '과제별 공고', t: '2026.3 공고', u: KOAT, dom: ['농식품 분야 AI 제품', FOODX], tags: ['ai', 'rnd'] });
  P({ id: 'a-rnd', m: MAFRA, n: '농식품 R&D(농림식품기술기획평가원)', c: 'rnd', o: '농림축산식품부·IPET', s: '그린바이오·푸드테크·스마트농업 등 농식품 기술개발. 2026 신규 456억원.', a: '과제별 공고', t: '연초 통합공고', u: IPET, sz: SMEM, dom: ['농식품 분야 기술', FOODX], tags: ['rnd'] });
  P({ id: 'a-venture', m: MAFRA, n: '농식품 벤처 창업 지원', c: 'startup', o: '농림축산식품부·한국농업기술진흥원', s: '농식품 분야 예비·초기 창업기업 사업화 자금과 보육(창업 통합공고 사업).', a: '공고 확인', t: '상반기 공고', u: KOAT, age: [0, 7], dom: ['농식품 분야 창업', FOODX], tags: ['startup'] });
  P({ id: 'a-invest', m: MAFRA, n: '농식품 모태펀드 투자유치(농업정책보험금융원)', c: 'fund', o: '농림축산식품부·농업정책보험금융원', s: '농식품 기업 전용 투자펀드 연계와 투자 로드쇼.', a: '투자 유치(지분)', t: '연중', u: APFS, dom: ['농식품 기업', FOODX], tags: ['fund', 'startup'] });
  P({ id: 'a-foodtech', m: MAFRA, n: '푸드테크·식품산업 육성 지원', c: 'sector', o: '농림축산식품부', s: '푸드테크 기업 실증·사업화, 식품기업 제품 고급화 지원.', a: '공고 확인', t: '상반기 공고', u: 'https://www.mafra.go.kr', sub: FOOD, tags: ['rnd', 'ai'] });
  P({ id: 'a-haccp', m: '식품의약품안전처', n: '소규모 식품업체 HACCP 인증·시설개선 지원', c: 'sector', o: '식품의약품안전처·한국식품안전관리인증원', s: '소규모 식품 제조업체의 HACCP 인증 컨설팅과 시설개선 비용 지원.', a: '공고 확인', t: '연초 공고', u: MFDS, sub: FOOD, tags: ['cert', 'safety'] });
  P({ id: 'a-forest', m: '산림청', n: '청년 산림창업 마중물 지원', c: 'startup', o: '산림청', s: '산림 분야 청년 창업자 사업화 지원(2026 신규 6억원, 16명).', a: '사업화 자금', t: '상반기 공고', u: FOREST, age: [0, 3], dom: ['산림 분야 창업', ['A02']], tags: ['startup'], chk: ['청년(만 39세 이하) 창업자'] });
  /* 해양수산부 */
  const MOF_ = '해양수산부';
  P({ id: 'o-startup', m: MOF_, n: '해양수산 창업·투자 지원(통합 모집)', c: 'startup', o: '해양수산부', s: '해양수산 예비창업자·창업기업 사업화 자금, 보육, 투자 연계를 통합 모집.', a: '사업별 공고', t: '연초 통합공고', u: MOF, dom: ['해양수산 분야', ['A03', 'C10', 'H50', 'H52']], tags: ['startup', 'fund'] });
  P({ id: 'o-export', m: MOF_, n: '수산식품 수출 지원', c: 'sector', o: '해양수산부·aT·수협', s: '수산식품 수출기업의 해외 판촉·박람회·물류 지원.', a: '공고 확인', t: '연초 공고', u: AT, sub: ['A03', 'C10', 'G46'], tags: ['export', 'sales'] });
  P({ id: 'o-rnd', m: MOF_, n: '해양수산 기술사업화 지원', c: 'rnd', o: '해양수산부·해양수산과학기술진흥원', s: '해양수산 분야 기술의 사업화·실증 지원.', a: '과제별 공고', t: '상반기 공고', u: KIMST, dom: ['해양수산 분야 기술', ['A03', 'C10', 'C31', 'H50']], tags: ['rnd'] });
  P({ id: 'o-fund', m: MOF_, n: '수산정책자금(가공·유통 시설)', c: 'fund', o: '해양수산부·수협', s: '수산물 가공·유통업체의 시설·운영자금 저리 융자.', a: '공고 확인', t: '연초 공고', u: MOF, sub: ['C10', 'A03', 'G46', 'H52'], tags: ['fund'] });
  /* 문화체육관광부 */
  const MCST_ = '문화체육관광부';
  P({ id: 'k-tour-loan', m: MCST_, n: '관광진흥개발기금 융자', c: 'sector', o: '문화체육관광부·한국관광협회중앙회', s: '호텔·여행업 등 관광사업자의 운영·시설자금 저리 융자(2026 상반기 3,375억원).', a: '운영·시설자금(반기 지침별 한도)', t: '반기별 공고(상반기 1월·하반기 7월)', u: KTA, sz: ALL, sub: TOUR, tags: ['fund'], chk: ['관광사업 등록 업체', '창업 7년 이내 스타트업 별도 트랙'] });
  P({ id: 'k-tour-int', m: MCST_, n: '관광진흥개발기금 이차보전', c: 'sector', o: '문화체육관광부', s: '관광사업자가 은행 대출을 받으면 관광기금으로 이자 일부를 보전.', a: '이자 일부 보전', t: '반기별 공고', u: MCST, sz: ALL, sub: TOUR, tags: ['fund'] });
  P({ id: 'k-tour-voucher', m: MCST_, n: '관광기업 혁신바우처', c: 'sector', o: '문화체육관광부·한국관광공사', s: '중소 관광기업의 AI·디지털 전환, 마케팅 등 과업 수행비용을 바우처로 지원(2026년 78개사).', a: '바우처(공고 확인)', t: '2026.2 공모', u: KNTO, sub: TOUR, tags: ['ai', 'sales'] });
  P({ id: 'k-tour-global', m: MCST_, n: '관광 글로벌 챌린지 프로그램', c: 'sector', o: '문화체육관광부·한국관광공사', s: '혁신 기술·서비스를 가진 관광기업의 해외진출 육성(2026년 30개사).', a: '사업화 자금 최대 2억원', t: '2026.1 공모(추경 5월 추가)', u: KNTO, dom: ['관광 분야 기업', TOUR], tags: ['export', 'startup'] });
  P({ id: 'k-tour-data', m: MCST_, n: '관광기업 데이터·AI 활용 지원', c: 'sector', o: '한국관광공사', s: '관광 데이터·AI 활용 컨설팅과 서비스 고도화 지원(2026년 27개사).', a: '컨설팅 + 광고비 최대 1천만원', t: '2026.4~5 공모', u: KNTO, sub: TOUR, tags: ['ai'] });
  P({ id: 'k-tour-oi', m: MCST_, n: '관광 오픈이노베이션', c: 'sector', o: '한국관광공사', s: '관광 수요기업과 스타트업을 매칭해 협업 프로젝트 지원.', a: '협업 사업비 지원', t: '2026.2~3 공모', u: KNTO, dom: ['관광 분야 기업', TOUR], tags: ['startup', 'sales'] });
  P({ id: 'k-tour-venture', m: MCST_, n: '관광벤처사업 공모전', c: 'startup', o: '문화체육관광부·한국관광공사', s: '관광 분야 예비·초기 창업기업 발굴과 사업화 자금·보육 지원.', a: '사업화 자금(공고 확인)', t: '연초 공고', u: KNTO, age: [0, 7], dom: ['관광 분야 창업', TOUR], tags: ['startup'] });
  P({ id: 'k-holiday', m: MCST_, n: '근로자 휴가지원사업', c: 'hire', o: '문화체육관광부·한국관광공사', s: '기업과 근로자가 여행 경비를 적립하면 정부가 함께 적립해 주는 휴가 지원.', a: '기업·근로자·정부 공동 적립', t: '연초 참여기업 모집', u: KNTO, tags: ['hire'], chk: ['2026 참여 규모·분담금'] });
  P({ id: 'k-content-fund', m: MCST_, n: '콘텐츠 정책금융(가치평가·완성보증)', c: 'sector', o: '문화체육관광부·한국콘텐츠진흥원', s: '콘텐츠 IP 가치평가, 제작 완성보증, 이차보전으로 콘텐츠 기업 자금조달 지원.', a: '공고 확인', t: '연중', u: KOCCA, sub: CONT, tags: ['fund', 'guar'] });
  P({ id: 'k-content-export', m: MCST_, n: '콘텐츠 해외진출·수출 마케팅 지원', c: 'sector', o: '한국콘텐츠진흥원', s: '게임·웹툰·애니·음악 등 콘텐츠 기업의 해외 마켓 참가와 현지화 지원.', a: '공고 확인', t: '연중 공고', u: KOCCA, sub: CONT, tags: ['export'] });
  P({ id: 'k-content-start', m: MCST_, n: '콘텐츠 스타트업 육성', c: 'startup', o: '한국콘텐츠진흥원', s: '콘텐츠 분야 창업기업 사업화·투자유치·보육 지원(창업 통합공고 사업).', a: '공고 확인', t: '상반기 공고', u: KOCCA, age: [0, 7], sub: CONT, tags: ['startup'] });
  P({ id: 'k-copyright', m: MCST_, n: '해외 저작권 보호 지원', c: 'tprot', o: '한국저작권위원회', s: '해외 불법 유통 모니터링, 저작권 침해 대응 자문.', a: '무료·일부 지원', t: '연중', u: 'https://www.copyright.or.kr', sub: CONT, tags: ['tprot', 'export'] });
  P({ id: 'k-sports', m: MCST_, n: '스포츠산업 융자', c: 'sector', o: '문화체육관광부·국민체육진흥공단', s: '스포츠 용품 제조·서비스 기업의 운영·시설자금 저리 융자.', a: '공고 확인', t: '연초 공고', u: KSPO, sub: ['C33', 'R91', 'G46', 'G47'], tags: ['fund'] });
  /* 보건복지부 */
  const MOHW = '보건복지부';
  P({ id: 'q-kb-hub', m: MOHW, n: 'K-뷰티 플래그십 허브 구축·운영', c: 'sector', o: '보건복지부·한국보건산업진흥원', s: '유통기업이 미국·프랑스 등에 뷰티 랜드마크 매장을 운영하고 화장품·뷰티테크 20개사 이상이 참여.', a: '과제당 연 최대 14억원, 최대 5년', t: '2026.1 공고', u: KHIDI, sz: SMEM, sub: COSM, tags: ['export', 'sales'], chk: ['주관 유통기업 + 참여기업 컨소시엄'] });
  P({ id: 'q-kb-store', m: MOHW, n: 'K-뷰티 해외 판매장·팝업스토어 운영 지원', c: 'sector', o: '한국보건산업진흥원', s: '화장품 15개사 이상 컨소시엄이 해외 판매장·팝업에서 판매·홍보·유통.', a: '공고 확인', t: '2026.1 공고(6월 추가 모집)', u: KHIDI, sub: COSM, tags: ['export', 'sales'] });
  P({ id: 'q-cos-cert', m: MOHW, n: '화장품 해외 인증·인허가 지원', c: 'sector', o: '보건복지부·대한화장품산업연구원', s: '해외 화장품 인허가 등록과 인증 취득 비용 지원(FTA 통합공고 사업).', a: '공고 확인', t: '상반기 공고', u: 'https://www.kcii.re.kr', sub: COSM, tags: ['export', 'cert'] });
  P({ id: 'q-md-reg', m: MOHW, n: '의료기기 글로벌 규제 대응 비용 지원', c: 'sector', o: '한국보건산업진흥원', s: 'FDA·CE 등 해외 인허가 취득 비용 지원(2026년 3차 공고까지 진행).', a: '공고 확인', t: '연중 차수별 공고', u: KHIDI, sub: MED, tags: ['export', 'cert'] });
  P({ id: 'q-md-use', m: MOHW, n: '국산 의료기기 사용적합성 평가 지원', c: 'sector', o: '한국보건산업진흥원', s: '의료기기 인허가에 필요한 사용적합성(사용성) 평가 비용 지원.', a: '공고 확인', t: '상반기 공고', u: KHIDI, sub: MED, tags: ['cert', 'rnd'] });
  P({ id: 'q-pharma', m: MOHW, n: '제약산업 글로벌 현지화 강화 지원', c: 'sector', o: '한국보건산업진흥원', s: '제약기업의 해외 현지 진출(인허가·현지 파트너링) 비용 지원.', a: '최대 1억원', t: '상반기 공고(2차 모집)', u: KHIDI, sub: ['C21'], tags: ['export'] });
  P({ id: 'q-supply', m: MOHW, n: '바이오헬스산업 공급망 안정 지원', c: 'sector', o: '한국보건산업진흥원', s: '원료 구매 다변화, 핵심 의약품 비축 등 공급망 안정 지원(2026 신규).', a: '공고 확인', t: '2026 공고', u: KHIDI, sub: MED, tags: ['crisis'] });
  P({ id: 'q-startup', m: MOHW, n: '보건산업 초기 기술창업 지원', c: 'startup', o: '보건복지부·한국보건산업진흥원', s: '바이오·의료기기·디지털헬스 초기 창업기업 보육과 사업화 지원(창업 통합공고 사업).', a: '공고 확인', t: '상반기 공고', u: KHIDI, age: [0, 7], dom: ['바이오·의료 분야', ['C21', 'C27', 'M70']], tags: ['startup'] });
  P({ id: 'q-ai', m: MOHW, n: 'AI 의료기기 실증 지원(2026 신규)', c: 'ai', o: '한국보건산업진흥원', s: 'AI 기반 의료기기의 의료현장 실증 지원.', a: '공고 확인', t: '2026 공고', u: KHIDI, sub: ['C27', 'J58', 'J62', 'J63'], dom: ['의료 AI 제품', ['C27']], tags: ['ai', 'rnd'] });

  /* 조달청·행정안전부·국방·금융위 */
  P({ id: 'g-excellent', m: '조달청', n: '우수조달물품 지정', c: 'sales', o: '조달청', s: '기술·품질이 우수한 제품을 지정해 수의계약으로 공공기관에 납품할 수 있게 함.', a: '수의계약 납품(지정 기간)', t: '분기별 심사', u: PPS, tags: ['sales', 'cert'], chk: ['성능인증·특허 등 기술 요건'] });
  P({ id: 'g-venture', m: '조달청', n: '벤처나라 등록', c: 'sales', o: '조달청', s: '창업·벤처기업의 기술 제품을 공공기관이 쉽게 구매하도록 전용몰에 등록.', a: '공공 판로', t: '상시', u: 'https://venture.g2b.go.kr', age: [0, 7], any: ['venture', 'innobiz'], tags: ['sales', 'startup'] });
  P({ id: 'g-gpass', m: '조달청', n: '해외조달시장 진출 지원(G-PASS 기업)', c: 'export', o: '조달청', s: '해외 정부조달 시장 진출 유망기업 지정과 해외 조달 박람회·컨설팅 지원.', a: '프로그램 지원', t: '연중', u: PPS, tags: ['export', 'sales'] });
  P({ id: 'g-village', m: '행정안전부', n: '마을기업 육성', c: 'special', o: '행정안전부·지자체', s: '지역 주민이 출자한 마을기업에 사업비와 경영 컨설팅 지원.', a: '사업비 지원(연차별)', t: '지자체 공고', u: MOIS, dom: ['마을기업 요건', []], tags: ['startup'], chk: ['주민 5인 이상 출자 등 마을기업 요건'] });
  P({ id: 'g-defense', m: '방위사업청', n: '국방벤처 지원(국방벤처센터)', c: 'sales', o: '방위사업청·국방기술진흥연구소', s: '방산 분야 진출 중소·벤처기업의 기술개발·시험평가·판로 지원.', a: '협약기업 지원', t: '연중 협약기업 모집', u: DAPA, dom: ['방산 분야 진출', []], tags: ['sales', 'rnd'] });
  P({ id: 'g-parts', m: '방위사업청', n: '무기체계 부품 국산화 개발', c: 'rnd', o: '방위사업청·국방기술진흥연구소', s: '수입 의존 국방 부품의 국산화 개발 과제.', a: '과제별 공고', t: '연초 공고', u: DAPA, ind: ['C'], dom: ['국방 부품 기술', []], tags: ['rnd', 'sales'] });
  P({ id: 'g-onlending', m: '금융위원회', n: '산업은행 온렌딩(정책 간접대출)', c: 'fund', o: '금융위원회·한국산업은행', s: '산업은행 재원을 시중은행이 중소·중견기업에 시설·운영자금으로 대출.', a: '은행 심사 한도', t: '상시', u: KDB, sz: SMEM, tags: ['fund'] });
  P({ id: 'g-kodit-start', m: '금융위원회', n: '창업기업 보증(퍼스트펭귄 등)', c: 'guar', o: '금융위원회·신용보증기금', s: '유망 창업기업에 보증한도 우대와 투자 연계(2026 창업 통합공고 비예산 사업).', a: '보증(한도 우대)', t: '상시', u: 'https://www.kodit.co.kr', age: [0, 7], tags: ['guar', 'startup'] });

  /* 기존 사업에 소관 부처 표시 */
  const MAP = [[/고용노동부|안전보건공단|두루누리/, '고용노동부'], [/과학기술정보통신부/, '과학기술정보통신부'], [/국세청/, '국세청'], [/KOTRA/, '산업통상부'],
    [/^신용보증기금$/, '금융위원회'], [/병무청/, '중소벤처기업부'], [/^지역 테크노파크$|시·도청/, '지자체']];
  L.forEach((p) => { if (!p.m) { const hit = MAP.find(([re]) => re.test(p.o)); p.m = hit ? hit[1] : '중소벤처기업부'; } if (!p.b) p.b = p.st === '2027' ? '2027년 예산·통합공고 기준' : '2026년 공고 기준'; });
  window.CHECKED = '2026.12.7';
})();
