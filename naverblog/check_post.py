#!/usr/bin/env python3
"""부모 네이버 원고 예약 전 자동 검사(naverblog-rules.md v2 + 12/10 실제 발행 글 형식). 하나라도 걸리면 종료 코드 1.
제이퍼 ~/jptcalc/naverblog/check_post.py를 부모 규칙으로 다시 쓴 것(12/10).

사용: python3 check_post.py <글 폴더>
검사:
  1. 메타: 카테고리 3개 중 하나, 날짜, 제목 26~30자·하이픈 1회·숫자·앞 12자 검색어·"부모님" 포함하되 맨 앞 아님,
     태그 8개(공통 3개 고정 + 주제 5, 첫 주제 태그 = 검색어), 위젯 제목·요약 2줄
  2. 문자 규칙: em/en dash, 본문 하이픈(URL 제외), 퍼센트 기호, 마크다운 볼드·표, AI 관용어, 이전 글 언급, 2027 예정 표현
  3. 구조: 맨 위 답 요약 2~3줄 + "(2026년 기준)", ■ 자주 묻는 질문 Q1~Q3, ■ 자녀가 챙기실 점 다섯 가지 [Case 1~5],
     ■ 자녀가 미리 챙겨드릴 체크리스트 [준비 1~4], ■ 정리, 면책 "이 글은 … 확인된", "숫자 출처:" 줄, ■ 소제목 수
  4. 링크(7절): 👉 줄 바로 다음 줄에 URL 하나. 상단 👉(캡처 1 앞) = meta.jpt 있을 때만 제이퍼 utm_medium=cta,
     하단 👉 = 부모혜택 utm_medium=post(meta.guide), 보조 👉 DueGuard·폼다는 하단에만, 👉 최대 3개, 그 밖 평문 URL 금지
  5. 캡처: 표시 1~4 순서, 캡처 1이 첫 ■ 앞, cap1 = widget.py(svg가 png보다 새것이면 실패), cap2~4 = capture_pages.mjs(caps.json),
     부모혜택 화면 URL = 하단 링크, 매칭 글이면 캡처 4 = 제이퍼 계산기(상단 링크와 같은 경로)
  6. 위젯 숫자 ⊂ 본문
  7. 분량: 공백 포함 2,500자 이상, 4,300자 이하(12/10 발행 글 2,900~4,250)
  8. 링크 살아 있음: 하단 부모혜택·상단 제이퍼 URL HTTP 200 (예약 시점에 이미 공개된 페이지만, 7절)
"""
import json, re, sys, pathlib, urllib.request

d = pathlib.Path(sys.argv[1])
body = (d / 'body.txt').read_text()
meta = json.loads((d / 'meta.json').read_text())
errs = []
CAP_RE = r'^-{3,}\s*(?:여기에\s*)?\[?\s*캡처\s*(\d+)'
CATS = ['부모님 연금·복지', '부모님 건강·의료', '부모님 금융·안전']
COMMON_TAGS = ['부모님혜택', '시니어복지', '부모혜택가이드']
lines = body.split('\n')
strip_marks = lambda ls: [l for l in ls if not re.match(CAP_RE, l.strip()) and l.strip() not in ('[인용]', '[/인용]')]

# 1. 메타
if meta.get('category') not in CATS:
    errs.append(f'카테고리 {meta.get("category")} (가능: {", ".join(CATS)})')
if not re.fullmatch(r'\d{4}-\d{2}-\d{2}', meta.get('date', '')):
    errs.append('날짜 형식')
t = meta.get('title', '')
if not 26 <= len(t) <= 30:
    errs.append(f'제목 길이 {len(t)}자 (규칙 28~30, 허용 26~30)')
if t.count('-') != 1:
    errs.append(f'제목 하이픈 {t.count("-")}개 (1개)')
if not re.search(r'\d', t):
    errs.append('제목에 숫자 없음')
if '부모님' not in t:
    errs.append('제목에 "부모님" 없음')
if t.startswith('부모'):
    errs.append('제목이 "부모"로 시작 (검색어를 맨 앞에)')
kw = meta.get('keyword', '')
if not kw or kw.replace(' ', '') not in t[:14].replace(' ', ''):
    errs.append(f'제목 앞 12자에 검색어 "{kw}" 없음')
tags = meta.get('tags', [])
if len(tags) != 8:
    errs.append(f'태그 {len(tags)}개 (8개)')
if tags[:3] != COMMON_TAGS:
    errs.append(f'태그 앞 3개는 공통 {COMMON_TAGS}')
if len(tags) > 3 and kw and tags[3] != kw.replace(' ', ''):
    errs.append(f'첫 주제 태그는 검색어 "{kw.replace(" ", "")}" (지금 {tags[3]})')
for g in tags:
    if re.search(r'[^0-9가-힣]', g):
        errs.append(f'태그는 한글·숫자만 "{g}"')
w = meta.get('widget', {})
if not w.get('title') or len(w.get('sub', [])) != 2:
    errs.append('meta.widget: title + sub 2줄 필요')
elif len(w['title']) > 7:
    errs.append(f'위젯 제목 {len(w["title"])}자 (6자 안팎)')

# 2. 문자 규칙
nourl = re.sub(r'https?://\S+', '', body)
for name, s in [('본문', body), ('제목', t), ('위젯', json.dumps(w, ensure_ascii=False))]:
    if re.search('[—–]', s):
        errs.append(f'{name}: em/en dash 있음')
    if '%' in (s if name != '본문' else nourl):
        errs.append(f'{name}: 퍼센트 기호(%) → "퍼센트"')
if '-' in '\n'.join(l for l in nourl.split('\n') if not re.match(CAP_RE, l.strip())):
    hy = [l.strip()[:30] for l in nourl.split('\n') if '-' in l and not re.match(CAP_RE, l.strip())]
    errs.append(f'본문 하이픈 {hy[:3]}')
if '**' in body:
    errs.append('마크다운 볼드(**) 있음')
if re.search(r'^\s*\|', body, re.M):
    errs.append('표(|) 있음')
for w_ in ['따라서', '결론적으로', '요약하자면', '살펴보겠습니다', '알아보겠습니다']:
    if w_ in body:
        errs.append(f'AI 관용어 "{w_}"')
for w_ in ['지난 글', '이전 글', '지난번 글', '전에 쓴 글', '어제 글', '지난주 글', '지난 포스팅']:
    if w_ in body:
        errs.append(f'이전 글 언급 "{w_}"')
for w_ in ['예정이에요', '추진 중', '시범사업', '국회 통과되면', '검토 중']:
    if w_ in body:
        errs.append(f'예정·시범 표현 "{w_}" (확정된 것만, 10절): 맞으면 재검증 결과와 함께 보고')

# 3. 구조
blocks = '\n'.join(strip_marks(lines)).strip().split('\n\n')
summ = [l for l in blocks[0].split('\n') if l.strip()]
if not 2 <= len(summ) <= 4 or '2026년 기준' not in blocks[0]:
    errs.append(f'맨 위 답 요약 2~3줄 + "(2026년 기준)" 필요 (지금 {len(summ)}줄)')
heads = [l.strip() for l in lines if l.startswith('■ ')]
for h in ['■ 자주 묻는 질문', '■ 자녀가 챙기실 점 다섯 가지', '■ 자녀가 미리 챙겨드릴 체크리스트', '■ 정리']:
    if h not in heads:
        errs.append(f'소제목 없음 "{h}"')
if heads[-1:] != ['■ 정리']:
    errs.append('마지막 ■는 "■ 정리"')
if not 9 <= len(heads) <= 13:
    errs.append(f'■ 소제목 {len(heads)}개 (본문 섹션 6~8 + 고정 4)')
for pat, n, nm in [(r'^Q(\d)\. ', 3, 'Q'), (r'^\[Case (\d)\] ', 5, 'Case'), (r'^\[준비 (\d)\] ', 4, '준비')]:
    got = [int(m.group(1)) for l in lines if (m := re.match(pat, l.strip()))]
    if got != list(range(1, n + 1)):
        errs.append(f'{nm} 번호 {got} (1~{n})')
tail = '\n'.join(lines[-6:])
if not re.search(r'이 글은 .*확인된', tail) or not re.search(r'^숫자 출처: ', tail, re.M):
    errs.append('맨 끝에 면책("이 글은 … 확인된 …") + "숫자 출처: " 줄 필요')
if re.search(r'숫자 출처:.*(https?://|www\.)', tail):
    errs.append('숫자 출처는 기관명·기준일만(URL 없이)')

# 4. 링크
urls = re.findall(r'https?://\S+', body)
arrows = [i for i, l in enumerate(lines) if l.startswith('👉')]
if len(arrows) > 3:
    errs.append(f'👉 {len(arrows)}개 (최대 3)')
arrow_urls = []
for i in arrows:
    nx = lines[i + 1].strip() if i + 1 < len(lines) else ''
    if not re.fullmatch(r'https?://\S+', nx):
        errs.append(f'👉 다음 줄이 URL 하나가 아님: {lines[i][:20]}')
    else:
        arrow_urls.append((i, nx))
if len(urls) != len(arrow_urls):
    errs.append(f'👉 밖 평문 URL {len(urls) - len(arrow_urls)}개 (금지)')
marks = [(i, int(m.group(1))) for i, l in enumerate(lines) if (m := re.match(CAP_RE, l.strip()))]
cap1_at = marks[0][0] if marks else 0
first_head = next((i for i, l in enumerate(lines) if l.startswith('■ ')), len(lines))
top = [(i, u) for i, u in arrow_urls if i < cap1_at]
bottom = [(i, u) for i, u in arrow_urls if i > first_head]
jpt, guide = meta.get('jpt'), meta.get('guide', '')
if jpt:
    if len(top) != 1 or not top[0][1].startswith(f'https://www.jptcalc.kr{jpt}?') or not top[0][1].endswith('utm_source=naverblog_bumo&utm_medium=cta'):
        errs.append(f'상단 👉 = https://www.jptcalc.kr{jpt}?utm_source=naverblog_bumo&utm_medium=cta 하나 (지금 {[u for _, u in top]})')
elif top:
    errs.append('무매칭 글(meta.jpt 없음)인데 상단 👉 있음')
if any(re.search(r'bumohyetaek|jptcalc', u) for _, u in bottom[1:]) or not bottom or bottom[0][1] != f'https://www.bumohyetaek.kr{guide}?utm_source=naverblog_bumo&utm_medium=post':
    errs.append(f'하단 첫 👉 = https://www.bumohyetaek.kr{guide}?utm_source=naverblog_bumo&utm_medium=post (지금 {[u for _, u in bottom]})')
for _, u in bottom[1:]:
    if not re.search(r'play\.google\.com/store/apps/details\?id=com\.dueguard\.dueguard$|formda\.kr', u):
        errs.append(f'보조 👉는 DueGuard·폼다만: {u}')
mid = [u for i, u in arrow_urls if cap1_at < i < first_head or (first_head < i and i < next((k for k, l in enumerate(lines) if l.strip() == '■ 정리'), 0))]
if mid:
    errs.append(f'본문 중간 링크 금지: {mid}')

# 5. 캡처
nums = [n for _, n in marks]
if nums != [1, 2, 3, 4]:
    errs.append(f'캡처 표시 {nums} (1~4 순서대로 4개)')
if marks and marks[0][0] > first_head:
    errs.append('캡처 1(위젯)은 첫 ■ 앞(도입·상단 👉 다음)')
for n in nums:
    if not (d / f'cap{n}.png').exists():
        errs.append(f'cap{n}.png 없음')
if (d / 'cap1.svg').exists() and (d / 'cap1.png').exists() and (d / 'cap1.svg').stat().st_mtime > (d / 'cap1.png').stat().st_mtime + 1:
    errs.append('cap1.svg가 PNG보다 새것: widget.py 다시 실행')
if (d / 'meta.json').exists() and (d / 'cap1.png').exists() and w and (d / 'cap1.svg').exists():
    if w.get('title', '') not in (d / 'cap1.svg').read_text():
        errs.append('위젯 그림이 meta.widget과 다름: widget.py 다시 실행')
spec = json.loads((d / 'caps.json').read_text()) if (d / 'caps.json').exists() else None
if not spec:
    errs.append('caps.json 없음 (capture_pages.mjs 입력)')
else:
    kinds = {c['n']: c for c in spec['caps']}
    if sorted(kinds) != [2, 3, 4]:
        errs.append(f'caps.json n {sorted(kinds)} (2,3,4)')
    for n, c in kinds.items():
        txt, png = d / f'cap{n}.txt', d / f'cap{n}.png'
        if not txt.exists() or not png.exists():
            continue
        if (d / 'caps.json').stat().st_mtime > png.stat().st_mtime + 1:
            errs.append(f'caps.json이 cap{n}.png보다 새것: 다시 캡처 필요')
        if not txt.read_text().startswith(f'URL: {c["url"]}\n'):
            errs.append(f'cap{n}.txt URL이 caps.json과 다름: 다시 캡처')
    bumo = [c for c in kinds.values() if c['kind'] == 'bumo']
    if len(bumo) != 1 or bumo[0]['url'].rstrip('/') != f'https://www.bumohyetaek.kr{guide}'.rstrip('/'):
        errs.append(f'부모혜택 화면 1장 = 하단 링크 페이지({guide}) 필요 (8절)')
    if jpt and (kinds.get(4, {}).get('kind') != 'jpt' or kinds[4]['url'].rstrip('/') != f'https://www.jptcalc.kr{jpt}'.rstrip('/')):
        errs.append(f'매칭 글은 캡처 4 = 제이퍼 계산기 {jpt} (8절)')
    if not jpt and any(c['kind'] == 'jpt' for c in kinds.values()):
        errs.append('무매칭 글인데 제이퍼 화면 있음')
    if not any(c['kind'] == 'public' for c in kinds.values()):
        errs.append('공공기관 화면 1장 이상 (8절)')

# 6. 위젯 숫자 ⊂ 본문
nb = body.replace(' ', '')
for s in [w.get('title', '')] + w.get('sub', []):
    for num in re.findall(r'\d[\d,.]*(?:만|억|천)?\d*(?:원|세|곳|일|월|년|퍼센트|개|번|등급|종)?', s):
        if num.replace(' ', '') not in nb:
            errs.append(f'위젯 숫자 "{num}" 가 본문에 없음')

# 7. 분량
plain = ''.join(strip_marks(lines))
plain = re.sub(r'https?://\S+', '', plain)
n_nospace = len(plain)  # 공백 포함, 줄바꿈 제외(12/10 발행 글 2,890~4,250)
if not 2500 <= n_nospace <= 4300:
    errs.append(f'분량 공백 포함 {n_nospace}자 (2,500~4,300)')

# 8. 링크 살아 있음
for u in [u for _, u in arrow_urls if re.search(r'bumohyetaek\.kr|jptcalc\.kr', u)]:
    try:
        code = urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent': 'Mozilla/5.0'}), timeout=20).status
    except Exception as e:
        code = getattr(e, 'code', str(e)[:40])
    if code != 200:
        errs.append(f'링크 응답 {code}: {u}')

print('검사', 'OK' if not errs else '실패', f'| 공백 포함 {n_nospace}자, 소제목 {len(heads)}, 👉 {len(arrows)}, 캡처 {nums}, 매칭 {jpt or "없음"}')
for e in errs:
    print(' -', e)
sys.exit(1 if errs else 0)
