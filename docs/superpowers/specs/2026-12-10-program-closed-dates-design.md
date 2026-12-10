# 프로그램 설정 — 불가 일정 Design Spec

**Date:** 2026-12-10  
**Status:** Approved  

---

## 1. Problem

파트너십 프로그램 신청의 희망 진행일은 브라우저 기본 `<input type="date">`다. 이 입력은 오늘 이전만 막을 수 있고, 운영자가 지정한 날짜나 월은 빼지 못한다. 신청은 메일로만 전달된다. 막힌 날짜로 제출하면 메일을 보내지 않는다.

## 2. Goals

1. 관리자 사이드바 **설정**에 **프로그램 설정**을 두고, 누르면 개요가 나오게 한다.
2. 개요의 **불가 일정**에서 막을 날짜와 월을 저장한다.
3. 신청 달력은 그 날짜와 월, 그리고 오늘(서울) 이전을 선택할 수 없게 한다.
4. 희망 진행일은 계속 선택 사항이다. 비어 있으면 접수된다.
5. 화면을 우회한 제출도 서버에서 같은 규칙으로 거절한다.

## 3. Non-goals

- 프로그램별 문구 관리. 개요에 카드만 나중에 추가할 수 있으면 된다. 이번 작업에서 화면과 저장소는 만들지 않는다.
- 스프레드시트를 불가 일정의 원본으로 쓰기.
- 요일 반복(매주 일요일), 시간대, 프로그램별 서로 다른 불가 일정.
- 메인 대시보드(`/admin`)에 프로그램 설정 통계 카드를 넣기.

## 4. Decisions

| Question | Decision | Rationale |
|---|---|---|
| 원본 | Supabase 테이블 `program_closed_slots` | 사이트 설정 단일 행은 푸터·메뉴용이다. 날짜 목록은 별도 테이블이 맞다. |
| 메뉴 위치 | 사이드바 설정: 통계 → 프로그램 설정 → 사이트 설정 | 콘텐츠 게시판도, 사이트 전역 설정도 아니다. |
| 진입 | `/admin/programs` 개요 | 나중에 문구 같은 메뉴가 붙는다. 달력으로 바로 들어가면 안 된다. |
| 달력 | 직접 만든 월 그리드 | 기본 날짜 입력은 개별 날짜를 끄지 못한다. |
| 오늘 기준 | `Asia/Seoul` | 신청 시각·견적일도 서울 기준이다. |
| 공개 읽기 | `GET /api/partnerships/closed-dates` | 신청 모달은 클라이언트다. 목록은 이 응답만 믿는다. |

## 5. Information architecture

사이드바 `SETTINGS_NAV_ITEMS` 순서:

1. 통계 `/admin/stats`
2. 프로그램 설정 `/admin/programs`
3. 사이트 설정 `/admin/settings`

프로그램 설정은 사이트 설정 레이아웃을 쓰지 않는다. `/admin/programs/layout`에 자체 탭을 둔다.

| 탭 | 주소 | 내용 |
|---|---|---|
| 개요 | `/admin/programs` | 카드 하나. 제목 **불가 일정**, 설명은 희망 진행일에서 뺄 날짜와 월. 링크는 불가 일정 화면. |
| 불가 일정 | `/admin/programs/closed-dates` | 월 달력 |

경로:

- 개요: `관리자 / 프로그램 설정`
- 불가 일정: `관리자 / 프로그램 설정 / 불가 일정`

`AdminBreadcrumb`의 `SECTION_LABELS`에 `/admin/programs`를 등록한다. 하위 `closed-dates`는 세 번째 조각 **불가 일정**으로 표시하고, 두 번째 조각은 `/admin/programs`로 연결한다. 등록하지 않으면 상단 경로가 사라진다.

사이드바 활성 상태는 `/admin/programs`와 그 하위 경로에서 **프로그램 설정**만 켠다. `/admin/settings`와 겹치지 않는다.

## 6. Data model

```sql
create table public.program_closed_slots (
  id bigint generated always as identity primary key,
  kind text not null check (kind in ('date', 'month')),
  value text not null,
  created_at timestamptz not null default now(),
  constraint program_closed_slots_value_shape check (
    (kind = 'date' and value ~ '^\d{4}-\d{2}-\d{2}$')
    or (kind = 'month' and value ~ '^\d{4}-\d{2}$')
  ),
  constraint program_closed_slots_kind_value_key unique (kind, value)
);
```

- `date`의 `value`는 `YYYY-MM-DD`, `month`는 `YYYY-MM`.
- 존재하지 않는 날짜(`2026-02-31`)는 체크 제약이 걸러 주지 못한다. 서버 액션이 달력으로 파싱해 거절한다.
- RLS를 켠다. `anon`, `authenticated`는 SELECT. INSERT/UPDATE/DELETE는 `service_role`만.
- `GRANT SELECT`를 `anon`, `authenticated`에, `GRANT ALL`을 `service_role`에 준다. identity 시퀀스 사용 권한도 `service_role`에 준다.
- 월 한 줄은 그 달의 모든 날을 막는다. 그 달의 날짜 줄은 저장하지 않는다.
- 월 슬롯이 있는 달에 날짜 슬롯을 넣는 요청은 서버가 거절한다.

## 7. Admin: 불가 일정

한 달씩 보여 준다. 이전 달·다음 달로 이동한다.

- 날짜를 누르면 그 날만 막거나 다시 연다.
- **이 달 전체 막기**는 월 슬롯을 넣는다. 그때 그 달의 날짜 슬롯은 지운다.
- **이 달 전체 열기**는 월 슬롯만 지운다. 날짜 슬롯을 만들어 두지 않으므로 그 달은 열린다.
- 월이 막혀 있으면 날짜 칸은 막힌 상태로 보이고, 날짜 단위 토글은 동작하지 않는다.
- 오늘 이전 날짜도 관리자 화면에서는 막을 수 있다.
- 저장은 토글마다 서버 액션 한 번이다. 날짜 토글이 성공하면 그 칸만 갱신한다. 월 전체 막기·열기가 성공하면 그 달의 모든 칸을 갱신한다.
- 실패하면 화면은 그대로 두고, 달력 위에 짧은 오류를 보여 준다.
- 서버 액션은 `menus` 액션과 같이 관리자 세션 쿠키를 확인한 뒤에 쓴다. 세션이 없으면 저장하지 않는다.
- `kind`와 `value`가 형식이 아니거나, 날짜가 실제 달력에 없으면 저장하지 않는다.

## 8. Public apply calendar

`ProgramApply` 2단계의 `<input type="date">`를 월 그리드로 바꾼다. 값은 계속 `YYYY-MM-DD` 또는 빈 문자열이다. 처음에는 서울 기준 이번 달을 보여 주고, 이전 달·다음 달로 이동한다. 고를 수 있는 마지막 달은 두지 않는다.

모달이 열릴 때 `GET /api/partnerships/closed-dates`를 한 번 호출한다. 응답:

```json
{ "dates": ["2026-12-25"], "months": ["2026-08"] }
```

선택 불가:

- 서울 기준 오늘보다 이전
- `dates`에 있는 날
- `months`에 속한 모든 날

동작:

- 고른 날은 다시 누르면 선택이 해제된다. 필수는 아니다.
- 도움말은 지금과 같다. 미정이면 비워 둔다.
- 목록을 불러오지 못하면 날짜 칸을 고를 수 없게 하고, 불러오지 못했다는 문장을 보여 준다. 날짜 없이 다음 단계로 갈 수는 있다.
- 제출 응답에 `errors.preferredDate`가 있으면 2단계로 돌려 그 문장을 보여 준다.

## 9. Server validation

`GET /api/partnerships/closed-dates`는 서비스 롤로 슬롯을 읽어 `{ dates, months }`만 반환한다. 캐시하지 않는다.

`POST /api/partnerships/apply`는 형식 검사 뒤에, `preferredDate`가 있을 때만 슬롯을 다시 읽는다.

거절 조건:

- 달력에 없는 날짜. 관리자 저장과 같은 파서를 쓴다.
- 서울 기준 오늘보다 이전
- 날짜 슬롯과 같음
- `YYYY-MM`이 월 슬롯과 같음

거절 문구: `선택할 수 없는 희망 진행일입니다.`

슬롯 조회가 실패하면 신청 전체를 거절한다. 메시지: `일정을 확인하지 못했습니다. 잠시 후 다시 시도해 주세요.` 막힌 날, 지난 날, 없는 날짜는 메일을 보내지 않는다. `deliverApplication`은 호출하지 않는다.

빈 `preferredDate`는 이 검사를 하지 않는다.

## 10. Error handling

| 상황 | 결과 |
|---|---|
| 관리자 세션 없음 | 저장하지 않음 |
| 잘못된 날짜·월 | 저장하지 않음 |
| 월을 막는 도중 날짜 슬롯 삭제가 실패 | 월 슬롯을 넣지 않은 상태로 남기거나, 넣은 월 슬롯을 되돌린다. 월은 막혀 있는데 날짜 줄이 남는 상태를 만들지 않는다. |
| 공개 목록 조회 실패 | 신청 달력은 날짜를 고르지 못하게 함. 빈 값은 허용 |
| 제출 시 목록 조회 실패 | `preferredDate`가 있을 때만 신청 거절. 빈 값은 슬롯을 읽지 않고 통과 |
| 창을 연 뒤 그 날이 막힘 | 제출 때 거절하고 2단계에서 오류 표시 |

## 11. Testing

자동 테스트 파일은 없다. 순수 함수로 날짜·월 판정을 분리하고, 완료 전에 브라우저에서 확인한다.

1. 프로그램 설정을 누르면 개요 카드만 보이고, 카드로 불가 일정에 들어간다.
2. 날짜 하나와 월 전체를 막으면 새로고침 후에도 유지된다. 월을 막으면 그 달의 개별 날짜 줄은 없다.
3. 신청 달력에서 오늘 이전, 막힌 날, 막힌 달은 선택되지 않는다. 빈 값과 열린 날은 다음 단계로 간다.
4. 막힌 날짜를 직접 넣어 제출하면 거절된다.

## 12. Files

- `supabase/migrations/*_program_closed_slots.sql`
- `src/app/admin/programs/layout.jsx`, `page.jsx`, `closed-dates/`
- `src/app/admin/programs/actions.js`
- `src/lib/program-closed-slots.js` — 형식, 서울 오늘, 슬롯 판정
- `src/app/api/partnerships/closed-dates/route.js`
- `src/app/api/partnerships/apply/route.js` — 슬롯 재검사
- `src/components/partnerships/ProgramApply.jsx`
- `src/components/admin/AdminSidebar.jsx`
- `src/components/admin/AdminBreadcrumb.jsx`
