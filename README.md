# Vet-DailyBriefing-LHM (데일리 브리핑)

소동물 내과·응급중환자의학 데일리 브리핑 아카이브 & 4:5 고화질 카드뉴스 스튜디오 PWA입니다.

## 포함된 파일
- `index.html` — 메인 아카이브 리더 + 숨김 관리자 카드뉴스 스튜디오
- `manifest.json` — PWA 설치 메타데이터
- `sw.js` — 서비스 워커 (오프라인 캐시 및 알림)
- `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png` — One UI 스쿼클 신문 아이콘
- `google_sheets_template.csv` — Google Sheets 업로드용 초기 템플릿

## 관리자 숨김 메뉴 여는 법
- 좌상단 **`수의학 데일리 브리핑`** 제목을 빠르게 **3번 클릭**하거나 **`Ctrl + Shift + A`**(Mac `Cmd + Shift + A`) 입력
- 관리자 PIN은 SHA-256 해시로 저장되어 평문으로 노출되지 않습니다.

## GitHub Pages 배포 방법
1. GitHub에서 새 저장소 **`Vet-DailyBriefing-LHM`** 생성 (Public)
2. 이 폴더 안의 모든 파일(`index.html`, `manifest.json`, `sw.js`, 아이콘 4종)을 저장소 루트에 Push 또는 Upload
3. 저장소 **`Settings → Pages → Build and deployment → Branch: main / (root)`** 저장
4. `https://<본인아이디>.github.io/Vet-DailyBriefing-LHM/` 접속

## Google Sheets 연동 방법
1. Google Sheets 새 스프레드시트 생성 후 `google_sheets_template.csv` 가져오기
2. **`파일 → 공유 → 웹에 게시 → 쉼표로 구분된 값(.csv)`** 게시 후 URL 복사
3. 배포된 앱에서 숨김 관리자 모드 → **`PIN 암호화`**에 CSV URL과 PIN 입력 → 생성된 `ENCRYPTED_SHEET_CONFIG`를 `index.html` 상단 `const ENCRYPTED_SHEET_CONFIG = null;` 자리에 붙여넣고 Push
4. 이후 매일 오전 브리핑 JSON 행이 시트에 추가되면, 관리자 모드 **`시트 동기화`**로 자동 반영됩니다.

## 매일 09:00 알림 안내
- 상단 **`지난 브리핑` 좌측의 `알림` 버튼**에서 시각(기본 `09:00`)과 브라우저/PWA 알림을 켜세요.
- iOS/Android에서 앱을 완전히 닫아둔 상태에서도 놓치지 않으려면 모달의 **`캘린더 매일 알림(.ics)`**을 내려받아 휴대폰·PC 캘린더에 추가하는 것을 권장합니다.
