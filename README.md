# 우리 가족 포인트

React + Vite + Supabase 기반 모바일 PWA. 가족 5명이 각자 휴대폰에서 같은 방에 접속해 미션 사진을 제출하고 관리자 승인 후 포인트를 적립합니다.

## 1. Supabase 설정
1. Supabase에서 프로젝트를 생성합니다.
2. Authentication → Providers → Email을 활성화합니다.
3. Authentication → Settings에서 **Confirm email을 끕니다.** 이 초기 버전은 이름으로 내부 이메일 별칭(`이름@family.local`)을 만들고 비밀번호로 로그인합니다. 실제 이메일 주소를 수집하지 않습니다.
4. SQL Editor에서 `supabase/migrations/001_init.sql` 전체를 실행합니다.
5. Storage에 비공개 `proofs` 버킷이 생성됐는지 확인합니다.
6. Project Settings → API에서 Project URL과 anon/publishable key를 확인합니다.

## 2. 로컬 실행
```bash
cp .env.example .env
# .env의 VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY 입력
npm install
npm run dev
```

## 3. Vercel 배포
1. 이 폴더를 GitHub 저장소에 올리고 Vercel에서 Import합니다.
2. Build Command `npm run build`, Output Directory `dist`.
3. 환경변수 `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` 등록.
4. 자동 사진 정리를 위해 `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `CRON_SECRET`도 등록합니다. Service Role Key는 **VITE_ 접두사를 붙이지 말고 절대 브라우저에 노출하지 마세요.**
5. Vercel Cron은 배포 후 15분마다 `/api/cleanup-album`을 호출합니다. Cron 사용 가능 여부는 Vercel 요금제와 계정 제한을 확인하세요.

## 확정한 세부 규칙(초기 구현 기본값)
- 같은 사용자는 같은 미션을 하루에 한 번 승인받을 수 있습니다. 심사 대기 중 중복 제출은 차단하고, 실패한 미션은 다시 제출할 수 있습니다.
- 앨범 사진 삭제 기준은 **관리자 승인 시각 + 168시간**입니다. Vercel Cron이 15분 간격으로 만료 사진과 앨범 행을 삭제합니다.
- 같은 미션의 이벤트가 겹치면 새 이벤트 시작 시 기존 활성 이벤트를 즉시 종료하고 새 이벤트로 대체합니다.
- 두 관리자가 동시에 심사해도 DB 행 잠금과 상태 확인으로 한 번만 승인·지급됩니다.
- 이벤트 중 미션의 추가 포인트는 기본 포인트 × 이벤트 배율입니다. 0.5+는 절반 추가, 1+는 기본 포인트만큼 추가합니다.

## 중요한 운영 메모
- 무료 요금제의 DB/스토리지/대역폭/프로젝트 일시중지/백업/cron 제한은 서비스 정책에 따라 바뀝니다. 사진 7일 보관이라도 사용량을 주기적으로 확인하세요.
- 사진은 비공개 Storage에 저장하고 가족 구성원에게만 읽기 권한을 부여합니다.
- 이 버전은 이름 중복을 전체 서비스 기준으로 차단합니다. 계정 복구를 위해 비밀번호를 가족이 안전하게 보관해야 합니다. 비밀번호 분실 시 Supabase 관리자 측 계정 복구 절차가 필요합니다.
- PWA는 브라우저 메뉴에서 '홈 화면에 추가'로 설치합니다. iOS/Android 브라우저마다 설치 UI가 다릅니다.
- 관리자 2명 선정 전에는 미션 기능이 잠깁니다. 방장은 관리자 선정 이후 자동으로 관리자 권한을 갖지 않습니다.

## 빌드
```bash
npm run build
```
