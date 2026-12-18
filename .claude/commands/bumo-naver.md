---
description: 부모 네이버 블로그(blog.naver.com/bumohyetaek) 1편 작성부터 Aside 예약발행까지 - 큐 칸 확인, 하위 검색어, 원문 숫자로 원고, 위젯·화면 캡처 4장, 별도 에이전트 재검증, 자동 검사, 예약·목록 확인. 사용자가 "부모 네이버 작성해", "부모 글 작성해", "부모 다음꺼 쓰자"라고 할 때
---

# /bumo-naver

부모 네이버 블로그 글 1편을 **예약 목록에 올라간 상태까지** 끝낸다. 사용자는 예약 목록(날짜·시각·제목)만 확인한다.
원칙: **고칠 게 사용자 눈에 띄기 전에 여기서 걸러진다.** 아래 단계 중 하나라도 건너뛰면 그 글은 끝난 게 아니다.
제이퍼 `/jptcalc-naver`(~/jptcalc/.claude/commands/jptcalc-naver.md)를 부모 형식으로 옮긴 것이다(12/10). 제이퍼·폼다 파일은 고치지 않는다.

원고 규칙 정본: `~/bumohyetaek/naverblog-rules.md` v2 1~11절(제이퍼 v7 아님). 아래 "규칙 파일과 다른 점"이 우선한다.
폴더: `~/bumohyetaek/naverblog/<YYYYMMDD>_<영문 슬러그>/` (meta.json, body.txt, caps.json, cap1.svg, cap1~4.png, cap2~4.txt)
도구(전부 `~/bumohyetaek/naverblog/`, 사이트 빌드(out/)와 무관해 배포되지 않음):
- `queue_left.py`: 큐 남은 칸·다음 칸(카테고리 이름까지)
- `widget.py <폴더>`: meta.widget으로 캡처 1(방패 위젯) cap1.svg·cap1.png. 12/10 발행 위젯을 재서 맞춤(로고·워드마크는 항상 파랑, 방패 상자·밑줄·칩은 카테고리색)
- `capture_pages.mjs <폴더>`: caps.json대로 공공기관·부모혜택 가이드·제이퍼 계산기 첫 화면(PC 1280폭)을 찍는다. capN.txt = URL·제목·보이는 글자
- `check_post.py <폴더>`: 원고 자동 검사(규칙 v2 + 실제 발행 글 형식 + 링크 200 확인)
- `build_publish.py <폴더> [--dry]`: 검사 → 예약 스크립트 생성 → 문법 검사
- `preview_reserved.py <폴더>`: 예약된 글을 꺼내 독자 화면(뷰어 CSS)으로 그려 `<폴더>/preview/pv*.png` + 자동 대조. 끝에 `대조 OK`가 나와야 한다
- `bumo_list.js`: 예약 목록만 볼 때

## 규칙 파일과 다른 점 (12/10 실제 운영 기준)
- 원고는 클로드 웹이 아니라 여기서 쓴다. 규칙 6절 "캡처 가이드"·11절 자가검증표를 원고에 붙이지 않는다(check_post.py가 대신한다).
- 실제 발행 글(11/13~12/10) 형식이 기준이다: 맨 위 답 요약 2~3줄 끝에 `(2026년 기준)` → 빈 줄 → 일화 도입 한 문단 → (매칭 글만) 상단 👉 → 캡처 1 위젯 → ■ 섹션들(사이사이 캡처 2·3·4) → ■ 자주 묻는 질문(Q1~Q3) → ■ 자녀가 챙기실 점 다섯 가지([Case 1~5]) → ■ 자녀가 미리 챙겨드릴 체크리스트([준비 1~4]) → ■ 정리 → 하단 👉 → (보조 👉) → 면책 "이 글은 2026년 M월 D일까지 확인된 기준으로 정리했어요. …" → `숫자 출처: 기관 자료명(2026년 기준), …`.
- 👉 줄 형식: `👉 <행동 문구>` 다음 줄에 URL 한 줄. 상단(제이퍼) `https://www.jptcalc.kr<경로>?utm_source=naverblog_bumo&utm_medium=cta`, 하단(부모혜택) `https://www.bumohyetaek.kr<경로>?utm_source=naverblog_bumo&utm_medium=post`, 보조 DueGuard `https://play.google.com/store/apps/details?id=com.dueguard.dueguard`(UTM 없음, 기한·납부 주제만).
- 캡처 4장 = ①위젯 ②공공기관 홈페이지 첫 화면 ③부모혜택 가이드(하단 링크 페이지) 첫 화면 ④매칭 글은 제이퍼 계산기 첫 화면(빈 입력), 무매칭 글은 두 번째 공공기관 화면. 캡처 자리 표시는 `----- [캡처 N 삽입] 설명 -----`. 그림 다음 첫 문장은 그림 설명이 아니라 본문을 이어 간다.
- 분량: 공백 포함 2,500~4,300자(발행 글 2,890~4,250). 소제목 ■ 9~13개.
- 친척 일화는 실제 발행 글처럼 어머니·아버지·이모·외삼촌 등 2~5회, 최근 글과 같은 친척·같은 상황을 반복하지 않는다.

## 0. 큐에서 다음 칸 고르기
- **맨 먼저** `python3 ~/bumohyetaek/naverblog/queue_left.py`. 남은 칸이 **3개 이하**(종료 코드 2)면 원고를 쓰기 전에 멈추고 사용자에게 먼저 알린다: "큐가 N개 남았습니다(날짜·주제). 이번 글을 쓸까요, 새 큐부터 잡을까요?" 새 큐는 사용자가 정하라고 할 때만 잡는다.
- 큐 = naverblog-rules.md 운영 메모의 마지막 큐 표. 카테고리 혜택→부모님 연금·복지, 건강→부모님 건강·의료, 돈→부모님 금융·안전(queue_left.py가 바꿔 찍음).
- **[조건부] 칸**: 표에 적힌 확정 조건(고시·공고·국회 예산)을 원문으로 확인한다. 확정 안 됐으면 그 칸을 쓰지 않고 표 아래 "대기 순서" 첫 후보로 바꿔 쓰고, 보고에 적는다(규칙 2절·10절).
- 각도 칸을 지킨다: 같은 제도 기존 글(`~/bumohyetaek/naverblog-ledger.tsv` + RSS `https://rss.blog.naver.com/bumohyetaek.xml` 최근 글)과 질문이 겹치지 않게. 기존 글 본문은 PostView(`https://blog.naver.com/PostView.naver?blogId=bumohyetaek&logNo=<번호>`)로 읽어 숫자·사례를 피한다.
- 매칭: 규칙 7절 표의 제이퍼 계산기와 맞으면 meta.jpt에 경로. 계산기 페이지가 실제로 열리는지 본다.

## 1. 하위 검색어 조사 (`/keyword bumo` 방식)
- 큐의 "제목 앞 검색어"를 씨앗으로 자동완성 확장 → 키워드사운드 12개월 검색량. 결과는 `~/tools/kwsound/runs/bumo-<날짜>-<주제>/`.
  ```
  R=~/tools/kwsound/runs/bumo-<YYYYMMDD>-<주제>; mkdir -p $R
  printf '<헤드 검색어>\n<변형1>\n...' > $R/seeds.txt
  python3 ~/tools/kwsound/kw.py expand $R/seeds.txt $R
  cut -f1 $R/candidates.tsv | grep -v -E '<무관어>' > $R/keywords.txt
  python3 ~/tools/kwsound/kw.py groups $R/keywords.txt $R
  LD_LIBRARY_PATH=$HOME/.local/emulib node ~/tools/kwsound/harvest.js $R/groups.txt $R/out
  python3 ~/tools/kwsound/kw.py summary $R bumo; sort -t$'\t' -k2,2nr $R/summary.tsv | head -30 | cut -f1-3,7
  ```
- 하위 검색어 4~6개를 **표현 그대로** 답 요약·섹션 소제목·FAQ 질문에 넣는다. meta.json `keyword` = 제목 맨 앞 검색어, 태그 4번째 = 그 검색어(공백 없이), 5~8번째 = 하위 검색어.

## 2. 사실 확인 (원고 전에)
- 금액·나이·기한·대상은 **원문으로 확인한 것만** 쓴다: 법령 `node ~/jptcalc/scripts/law-render.mjs`(law.go.kr 렌더), 보건복지부·건보공단·국민연금공단·주택금융공사 등 공식 페이지·고시·보도자료. 웹검색 요약·블로그 금지. 부모혜택 사이트 `policy-data-points.md`는 출발점일 뿐 원문으로 다시 본다.
- 2027 숫자는 확정 고시·공고가 나온 것만(10절). 예정·시범·국회 계류는 쓰지 않는다.
- 조문이 직접 말하지 않는 해석은 "기관에 확인해 보세요"로 구분한다.
- 확인한 출처를 `<폴더>/sources.md`에 남긴다(URL·확인일·해당 숫자). 재검증 에이전트가 이걸로 다시 본다.

## 3. 원고 + 그림
- body.txt: 위 "다른 점" 형식대로. 해요체, 자녀 시점, 사례는 숫자로 끝까지 계산. em dash·본문 하이픈·퍼센트 기호·마크다운·평문 URL 금지(10절).
- meta.json:
  `{"date":"YYYY-MM-DD","time":"09:00","category":"부모님 금융·안전","title":"…","keyword":"주택연금 조건","tags":["부모님혜택","시니어복지","부모혜택가이드","주택연금조건",…4개],"widget":{"title":"주택연금","sub":["한 줄","한 줄"]},"guide":"/guide/housing-pension/","jpt":"/calc/pension-welfare/housing-pension/"}`
  무매칭이면 jpt를 뺀다. 위젯 제목은 6자 안팎(검색어를 줄여서), sub 2줄의 숫자는 본문에 있어야 한다.
- `python3 widget.py <폴더>`
- caps.json: `{"caps":[{"n":2,"url":"<그 제도 담당 기관 홈>","kind":"public"},{"n":3,"url":"https://www.bumohyetaek.kr<guide>","kind":"bumo"},{"n":4,"url":"https://www.jptcalc.kr<jpt>","kind":"jpt"}]}`. 공공기관은 그 제도를 실제로 운영·안내하는 곳(예: 주택연금=www.hf.go.kr, 기초연금=basicpension.mohw.go.kr, 장기요양=www.longtermcare.or.kr). 첫 화면에 팝업이 남으면 `"hide":["선택자"]`.
- `LD_LIBRARY_PATH=$HOME/.local/emulib node capture_pages.mjs <폴더>` → cap1~4.png를 **Read로 전부 열어 본다**: 빈 화면(12/10 body 클래스에 cookie가 있어 통째로 사라진 일 있음), 팝업, 광고, 잘림, 다른 페이지.

## 4. 별도 에이전트 재검증 (작성 맥락 없이)
Agent(general-purpose)에 폴더 경로, naverblog-rules.md, 큐 행, **이 파일의 "규칙 파일과 다른 점" 절**, 같은 제도 기존 블로그 글 PostView 주소와 부모혜택 가이드 주소만 주고 아래를 **전부** 보게 한다. 결과에서 틀린 것·티 나는 것만 고친다.
1. 숫자: 본문 모든 금액·나이·기한·비율을 원문(sources.md의 URL + 스스로 찾은 공식 원문)으로 재확인, 사례 계산 재계산, 기준 연도·시행일.
2. 확정 여부: 2027·개정 내용이 고시·공고로 확정됐는지(10절).
3. 카니발: 같은 제도 기존 블로그 글·부모혜택 가이드와 숫자 사례·결론·문장이 판박이인지(7절 마지막 줄).
4. 금지 목록(10절)과 링크 규칙(7절).
5. 하위 검색어가 표현 그대로 들어갔는지.
6. 문체: AI 티 나는 대구·나열, 같은 어미 연속, 최근 발행 글 3편(RSS)과 도입·일화 인물·정리 문장이 판박이인지.
7. 그림: cap1~4.png를 열어 본문 위치·내용과 맞는지, 위젯 문구가 본문과 맞는지.

## 5. 자동 검사 → 드라이런 → 예약
```
cd ~/bumohyetaek/naverblog
python3 build_publish.py <폴더> --dry      # check_post.py 먼저, 실패하면 publish.js 안 만듦
cp <폴더>/publish.js /mnt/c/Users/jinsung/aside_tmp/bumo_<YYYYMMDD>.js
cd /mnt/c/Users/jinsung && <aside.exe> repl --profile 076dfffe-dfce-4750-b489-eacba29b3f8e --agent claude-code --title "부모 <MMDD> 드라이런" --file 'C:\Users\jinsung\aside_tmp\bumo_<YYYYMMDD>.js'
```
- aside.exe: `/mnt/c/Users/jinsung/AppData/Local/Aside/CLI/versions/win-x64/<버전>/aside.exe`(`ls`로 최신). stdin 파이프 금지.
- **Aside 프로필(12/17~)**: 블로그마다 프로필이 나뉘어 있다(`aside.exe host profiles`: 부모 076dfffe…, 제이퍼 e137c914…, 폼다 1a793371…). repl에는 늘 `--profile <부모 id>`를 붙인다(preview_reserved.py도 붙여 둠). 프로필이 다른 블로그로 열리면 스크립트가 주소 검사로 멈춘다.
- **Aside 로그인 계정**: 네이버 ID가 블로그마다 다르다. 스크립트가 bumohyetaek 글쓰기 화면이 아니면 "Aside 네이버 로그인 계정 확인 필요"로 멈춘다 → 사용자에게 Aside 브라우저에서 부모 블로그 ID로 로그인해 달라고 한다. 이 상태에선 제이퍼·폼다 글쓰기가 안 되니, 다른 대화가 제이퍼·폼다 예약 중이면 끝난 뒤에.
- 카테고리 번호(12/10 드라이런 확인): categoryBtn_1 부모님 연금·복지, _2 부모님 건강·의료, _3 부모님 금융·안전. 스크립트는 이름으로 고른다.
- 드라이런 출력에서 `검사 OK`, `줄 수 원고/편집기` 같음, 구성(text/image 번갈아 4장), 링크 전부, 발행설정(카테고리·태그 8·날짜·09:00·pre true) 확인. 통과하면 `--dry` 없이 다시 만들어 실행. 출력에 `예약 후 URL`이 있어야 예약된 것.
- 일시 오류(`Element is not visible`)로 멈추면 한 번 더 실행하고, 그 뒤 예약 목록에서 같은 날짜 중복이 없는지 본다.

## 6. 예약 목록·화면 확인 후 기록·보고
- `python3 ~/bumohyetaek/naverblog/preview_reserved.py <폴더>` → `대조 OK` 확인, `preview/pv*.png`를 **전부 Read로 본다**: 그림 위치, 잘림, 문단 빈 줄, 👉 줄. 예약 직후 실행하면 `예약 목록에서 … 하나로 찾지 못함: 0`이 나올 수 있다(12/10, 목록 반영 지연) → `bumo_list.js`로 목록에 있는지 보고 다시 실행하면 된다. 문제가 있으면 고쳐 다시 예약(새로 예약 후 옛 것 `button[class*=delete_button]` evaluate click, 확인창 없음).
- 큐 표 해당 행 날짜 칸 앞에 `[x] `를 붙이고(`| [x] 12/22 화 |`), 제목이 큐와 다르거나 칸을 바꿨으면 각도 칸 끝에 `→ 실제: <제목>`을 적는다. 대장 `naverblog-ledger.tsv`에 `날짜\t\t\t제목\t` 행을 추가한다(logNo·조회는 발행 후).
- 보고: 제목, 예약 일시, 카테고리, 매칭 여부, 하위 검색어 반영, 핵심 숫자와 출처, 재검증에서 고친 것, 검사 결과.
- 보고 맨 끝에 **"사용자 확인 필요"** 칸을 반드시 둔다: 2차 자료로만 확인한 주장, 재검증과 판단이 갈린 것, 사용자 결정 필요(조건부 칸 교체, 계정 로그인 등). 없으면 "확인할 것 없음, 예약 목록만 보시면 됩니다" 한 줄.

## 알아 둘 것
- 예약본의 "사진 설명을 입력하세요."는 빈 캡션 자리표시라 발행 화면에 안 나온다(대조에서 자동 제외).
- 붙여넣기는 합성 paste 이벤트(DataTransfer). 시스템 클립보드를 안 쓴다. URL 줄은 붙여넣기 때 자동 링크가 되고, 링크 카드가 생기면 스크립트가 지운다.
- Aside repl 스크린샷은 실패(CDP 시간초과) → 화면 확인은 preview_reserved.py.
- 실패·드라이런은 임시저장을 남긴다 → 다음 실행 때 복구 팝업을 스크립트가 취소한다(정상).
- 글마다 새 대화가 가볍다.
