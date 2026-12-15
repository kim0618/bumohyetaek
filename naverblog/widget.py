#!/usr/bin/env python3
"""부모 네이버 위젯(캡처 1) 그리기: 표준 방패 + 제목 + 두 줄 요약 + 카테고리 칩 3개.
12/10 발행 글 위젯(노인복지카드·국가건강검진·상속포기)을 재서 맞춘 것. 규칙 naverblog-rules.md 9절.

사용: python3 widget.py <글 폴더>     → <폴더>/cap1.svg, cap1.png(1360x1360)
meta.json: "category"(부모님 연금·복지 / 부모님 건강·의료 / 부모님 금융·안전),
           "widget": {"title": "노인복지카드"(6글자 안팎, 방패와 안 겹치게), "sub": ["한 줄", "한 줄"]}
"""
import json, pathlib, subprocess, sys, os
from xml.sax.saxutils import escape

d = pathlib.Path(sys.argv[1]).resolve()
meta = json.loads((d / 'meta.json').read_text())
w = meta['widget']
# 카테고리 → (주색, 제목색, 연한 칩색). 실제 글에서 잰 값
COL = {
    '부모님 연금·복지': ('#2563EB', '#1E3A8A', '#EAF2FD'),
    '부모님 건강·의료': ('#059669', '#064E3B', '#E0FAEE'),
    '부모님 금융·안전': ('#1E3A8A', '#172554', '#EAF2FD'),
}
CHIPS = [('부모님 연금·복지', '연금·복지'), ('부모님 건강·의료', '건강·의료'), ('부모님 금융·안전', '금융·안전')]
main, dark, light = COL[meta['category']]
title = w['title']
# 제목 폭: 방패(x 440) 앞에서 끝나야 한다. 한글 1자 ≈ 글자 크기
size = 56 if len(title) <= 6 else max(40, int(56 * 6 / len(title)))
if len(title) > 8:
    sys.exit(f'위젯 제목 {len(title)}자: 6자 안팎으로 줄일 것')
shield = '''<path d="M0 -62 L50 -44 L50 2 C50 34 28 56 0 66 C-28 56 -50 34 -50 2 L-50 -44 Z" fill="#fff"/>
  <circle cx="0" cy="-14" r="11" fill="{c}"/>
  <path d="M-26 10 L-8 28 L26 -6" fill="none" stroke="{c}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>'''
def chip(i, cat, label):
    x = 41 + i * 136
    on = cat == meta['category']
    bg, fg = (main, '#fff') if on else (light, main)
    return (f'<rect x="{x}" y="600" width="{124}" height="44" rx="22" fill="{bg}"/>'
            f'<text x="{x + 62}" y="629" text-anchor="middle" font-size="17" font-weight="{700 if on else 500}" fill="{fg}" fill-opacity="{1 if on else 0.6}">{escape(label)}</text>')
subs = ''.join(f'<text x="42" y="{370 + i * 31}" font-size="21" fill="#475569">{escape(s)}</text>' for i, s in enumerate(w['sub'][:2]))
svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="680" height="680" viewBox="0 0 680 680" font-family="Noto Sans KR, sans-serif">
<rect width="680" height="680" fill="#F8FAFC"/>
<rect x="41" y="40" width="50" height="50" rx="10" fill="#2563EB"/>
<g transform="translate(66 66) scale(0.27)">{shield.format(c="#2563EB")}</g>
<text x="105" y="74" font-size="21" font-weight="700" fill="#2563EB">부모혜택</text>
<text x="40" y="287" font-size="{size}" font-weight="500" fill="{dark}" letter-spacing="-0.5">{escape(title)}</text>
<rect x="41" y="323" width="249" height="3" fill="{main}"/>
{subs}
<rect x="440" y="214" width="200" height="200" rx="36" fill="{main}"/>
<g transform="translate(540 316) scale(1.1)">{shield.format(c=main)}</g>
{''.join(chip(i, c, l) for i, (c, l) in enumerate(CHIPS))}
</svg>'''
(d / 'cap1.svg').write_text(svg)
js = f"""
const {{ chromium }} = await import('/home/tjd618/.claude/tools/calc-runner/node_modules/playwright/index.mjs');
const b = await chromium.launch({{ executablePath: process.env.HOME + '/.cache/ms-playwright/chromium-1223/chrome-linux64/chrome', args: ['--no-sandbox'] }});
const p = await b.newPage({{ viewport: {{ width: 680, height: 680 }}, deviceScaleFactor: 2 }});
await p.goto('file://{d}/cap1.svg');
await p.waitForTimeout(500);
await p.screenshot({{ path: '{d}/cap1.png' }});
await b.close();
"""
r = subprocess.run(['node', '--input-type=module', '-e', js], capture_output=True, text=True,
                   env={**os.environ, 'LD_LIBRARY_PATH': str(pathlib.Path.home() / '.local/emulib')})
if r.returncode:
    sys.exit(r.stderr[-400:])
print('ok', d / 'cap1.png', '| 제목', title, size, 'px')
