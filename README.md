# 수리력 진단평가 문항 예비검사

교사·학생이 로봇청소기 탐지 영역 문항을 풀고 해설을 확인한 다음 난이도·자유의견을 제출하는 정적 웹앱입니다. 개발자는 Supabase Auth 로그인 후 응답·선택지 분포·CSV를 확인합니다.

## 구성

- `index.html` / `app.js`: 참여자 페이지, 정답 및 해설, 익명 응답 제출
- `admin.html` / `admin.js`: 개발자 전용 로그인 및 대시보드
- `diagram.svg`: 동일 축척의 탐지 영역 그림
- `style.css`: 반응형 디자인
- `config.js`: Supabase 프로젝트 URL과 **공개 가능한 publishable key**
- `schema.sql`: Supabase DB 및 RLS 정책 (이미 해당 프로젝트에 적용됨)

## 배포 (GitHub Pages)

1. 새 GitHub 저장소 `numeracy-assessment-app` 생성 (기존 영어 학습 앱 저장소에는 업로드하지 마세요).
2. 파일을 저장소 루트에 업로드한 뒤 Settings → Pages에서 Deploy from a branch / main / root 선택.
3. 참여자에게 `https://<username>.github.io/numeracy-assessment-app/` 배포 주소 공유.
4. 개발자는 `.../admin.html`로 별도 접속합니다. 이 URL을 숨기는 것이 아니라 서버의 RLS가 보안을 보장합니다.

## 개발자 계정 활성화

1. Supabase Dashboard → Authentication → Users에서 개발자의 이메일 계정을 생성하거나 초대하고 안전한 비밀번호를 설정합니다.
2. Supabase Dashboard → SQL Editor에서 아래 SQL의 이메일만 변경하여 실행합니다:

```sql
insert into public.numeracy_admins(user_id)
select id from auth.users where email = '개발자@example.com'
on conflict (user_id) do nothing;
```

3. 개발자 2명인 경우 각각 등록합니다. **기존 영어 학습 앱의 사용자 계정은 자동으로 관리자 권한을 얻지 않습니다.**
4. Authentication → Providers → Email에서 공개적인 신규 회원가입을 차단할지 검토하세요. 기존 영어 학습 앱도 이 프로젝트를 공유하므로 설정 변경이 기존 앱에 영향을 줄 수 있습니다. 따라서 해당 설정을 임의로 변경하지 않았습니다.

## 데이터 보호 및 설계 범위

- `numeracy_responses`는 비로그인 응답자의 **INSERT만 허용**, SELECT/UPDATE/DELETE는 불허합니다.
- 개발자 Auth 로그인 후 `numeracy_admins` 허용 목록에 속한 계정만 응답 SELECT 권한을 가집니다.
- 직접 URL을 아는 것만으로 관리자 자료에 접근할 수 없습니다.
- 이름, 학교명, 학번, 전화번호를 수집하지 않습니다. 사용자가 자유의견에 이를 적지 않도록 안내합니다.
- 응답의 정답 여부는 ③ 135°를 기준으로 대시보드에서 계산합니다.
- 익명 제출은 별도의 사용자 식별·봇 방지 제한 없이 허용됩니다. 대규모 외부 공개 전에는 rate-limit / CAPTCHA 및 응답 보관기간 정책 검토가 필요합니다.
- 공개 클라이언트 파일에는 비밀키를 넣으면 안 됩니다.
- 기존 Supabase 프로젝트의 영어 단어장 데이터는 변경하지 않습니다.