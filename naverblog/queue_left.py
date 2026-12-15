#!/usr/bin/env python3
"""부모 네이버 큐 남은 칸 세기 + 다음 칸 (제이퍼 queue_left.py 복제, 12/10).

사용: python3 queue_left.py
- 큐 = ~/bumohyetaek/naverblog-rules.md 운영 메모의 마지막 큐 표("| 날짜 | 카테 | 제목 앞 검색어 |" 머리줄).
  날짜 칸 앞에 [x]를 붙여도 읽는다("| [x] 12/22 화 |").
- 마지막으로 쓴 글 = ~/bumohyetaek/naverblog/<YYYYMMDD>_<영문>/ 폴더 중 가장 늦은 날짜.
  폴더가 없으면 클로드 웹으로 쓴 마지막 예약(MANUAL_LAST)을 기준으로 한다.
- 표에 연도가 없어서 2026년 12월부터 읽고, 월이 줄어들면 다음 해로 본다.
- 3개 이하로 남으면 "알림 필요"를 찍고 종료 코드 2.
"""
import pathlib, re, sys

# 12/9 Aside로 읽은 부모 예약 목록: 8건, 12/21(장수수당)까지 (memory reference 12/9 기록)
MANUAL_LAST = '20261221'
START_YEAR = 2026
CAT = {'혜택': '부모님 연금·복지', '건강': '부모님 건강·의료', '돈': '부모님 금융·안전'}
Q = pathlib.Path.home() / 'bumohyetaek/naverblog-rules.md'
N = pathlib.Path.home() / 'bumohyetaek/naverblog'
lines = Q.read_text().split('\n')
head = max(i for i, l in enumerate(lines) if re.match(r'^\| 날짜 \| 카테 \| 제목 앞 검색어 \|', l))
rows, year, prev_m = [], START_YEAR, 0
for l in lines[head + 2:]:
    m = re.match(r'^\| (?:\[[ x]\] )?(\d{1,2})/(\d{1,2}) ?\S* \| ([^|]+)\| ([^|]+)\|[^|]*\|([^|]*)\| ([^|]+)\|', l)
    if not m:
        if rows and not l.startswith('|'):
            break
        continue
    mo, dd = int(m.group(1)), int(m.group(2))
    if mo < prev_m:
        year += 1
    prev_m = mo
    rows.append((f'{year}{mo:02d}{dd:02d}', m.group(3).strip(), m.group(4).strip(), m.group(5).strip(), m.group(6).strip()))
done = sorted(p.name[:8] for p in N.iterdir() if p.is_dir() and re.match(r'^\d{8}_', p.name))
last = max(done + [MANUAL_LAST])
left = [r for r in rows if r[0] > last]
print(f'마지막으로 쓴 글: {last[:4]}-{last[4:6]}-{last[6:]} · 큐 남은 칸 {len(left)}개')
for i, (dt, cat, kw, angle, bottom) in enumerate(left):
    print(f'  {"→" if i == 0 else " "} {dt[4:6]}/{dt[6:]} | {CAT.get(cat.replace("[조건부]", "").strip(), cat)} | {kw} | 하단 {bottom} | {angle[:70]}')
if len(left) <= 3:
    print('알림 필요: 큐가 3개 이하로 남음, 작성 전에 사용자에게 먼저 알린다')
    sys.exit(2)
