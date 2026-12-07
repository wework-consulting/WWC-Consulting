# 위워크컨설팅 정부지원사업 찾기

중소기업이 회사 정보를 넣으면 맞는 정부지원사업을 찾아 주는 웹앱입니다. (https://wwc-support.netlify.app)

## 폴더 구성
- `site/` 앱 본체. Netlify가 이 폴더를 배포합니다.
  - `programs.js`(중기부 등), `programs2.js`(다른 부처), `programs3.js`(시·도 대표 사업) 요건 판정용 주요 지원사업 데이터
  - `notices.json` 접수 중 공고(매일 아침 자동 갱신, 직접 고치지 않습니다)
- `scripts/fetch-notices.mjs` 기업마당·K-Startup 공고 수집기
- `.github/workflows/fetch-notices.yml` 매일 06:10(한국 시간) 수집 실행
- `netlify.toml` Netlify 배포 설정

## 인증키(Secrets)
GitHub 저장소 Settings → Secrets and variables → Actions 에 등록합니다. 파일에 적지 않습니다.
- `DATA_GO_KR_KEY` 공공데이터포털 일반 인증키(Decoding). 이 키 하나로 「중소벤처기업부_중소기업 지원사업 공고 조회 서비스」(기업마당 공고)와 「창업진흥원_K-Startup 조회서비스」를 모두 받습니다. 두 API 모두 활용신청 승인이 필요합니다.
- `BIZINFO_API_KEY` (선택) 기업마당 자체 API 키. 공공데이터포털 키가 없을 때만 씁니다.
- `KSTARTUP_API_KEY` (선택) K-Startup에 다른 키를 쓸 때만 등록합니다.

## 수동 실행
Actions → 공고 갱신 → Run workflow. 로그 마지막 줄에 받은 건수와 필드 이름이 나옵니다.
한쪽 API가 실패하면 그쪽은 전날 공고를 유지하고, 오류 내용은 `site/notices.json`의 `meta`에 남습니다.

## 데이터 수정
주요 지원사업을 고치거나 추가할 때는 해당 programs 파일을 수정하고, `site/sw.js`의 `VERSION`을 올립니다.
