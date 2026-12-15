// 부모 네이버 캡처 2~4: 공공기관·부모혜택 가이드·제이퍼 계산기 페이지 첫 화면을 PC 폭으로 찍는다.
// 12/10 발행 글 그림(보건복지부·코레일 홈 첫 화면 약 1.85:1, 부모혜택 가이드 제목~첫 소제목 약 1.25:1, 제이퍼 계산기 첫 화면)에 맞춘 것.
// 사용: node capture_pages.mjs <글 폴더>     (폴더의 caps.json)
// caps.json: {"caps":[{"n":2,"url":"https://www.mohw.go.kr/","kind":"public"},
//                     {"n":3,"url":"https://www.bumohyetaek.kr/guide/x/","kind":"bumo"},
//                     {"n":4,"url":"https://www.jptcalc.kr/calc/.../","kind":"jpt"}]}
//   선택: "height"(잘라 낼 높이 px, 기본 public 700·bumo 1000·jpt 900), "hide":["css 선택자"](팝업 등 추가로 숨길 것)
// capN.txt = 'URL: …' + 'TITLE: …' + 화면에 보이는 글자. check_post.py가 링크·본문과 대조한다
import fs from 'fs';
const dir = process.argv[2];
if (!dir) { console.error('사용: node capture_pages.mjs <글 폴더>'); process.exit(2); }
const { chromium } = await import('/home/tjd618/.claude/tools/calc-runner/node_modules/playwright/index.mjs');
const b = await chromium.launch({ executablePath: process.env.HOME + '/.cache/ms-playwright/chromium-1223/chrome-linux64/chrome', args: ['--no-sandbox'] });
const spec = JSON.parse(fs.readFileSync(dir + '/caps.json', 'utf8'));
const H = { public: 700, bumo: 1000, jpt: 900 };
let bad = 0;
for (const c of spec.caps) {
  const ctx = await b.newContext({ viewport: { width: 1280, height: c.height || H[c.kind] || 700 }, deviceScaleFactor: 1.5, locale: 'ko-KR' });
  // 우리 사이트 광고·분석 스크립트는 막는다(그림에 광고가 찍히지 않게, 조회 기록도 안 남게)
  if (c.kind !== 'public') await ctx.route('**/*', r => /googlesyndication|googletagmanager|google-analytics|doubleclick|daumcdn|kakao|adfit|linkprice|coupang|analytics\.google|clarity/.test(r.request().url()) ? r.abort() : r.continue());
  const p = await ctx.newPage();
  let res;
  try { res = await p.goto(c.url, { waitUntil: 'networkidle', timeout: 45000 }); }
  catch (e) { res = await p.goto(c.url, { waitUntil: 'load', timeout: 45000 }).catch(() => null); }
  if (!res || res.status() >= 400) { console.error(`cap${c.n}: 응답 ${res && res.status()} ${c.url}`); bad++; await ctx.close(); continue; }
  await p.waitForTimeout(2500);
  const info = await p.evaluate(({ kind, hide }) => {
    // 첫 화면 팝업·쿠키 배너·채팅 버튼 숨기기(머리 메뉴는 남긴다)
    const sel = ['[class*=popup]', '[id*=popup]', '[class*=Popup]', '[class*=modal]', '[class*=layer_pop]', '[class*=cookie]', ...(hide || [])];
    for (const s of sel) for (const e of document.querySelectorAll(s)) {
      // body·html·화면 대부분을 덮는 본문 틀은 건드리지 않는다(12/10 제이퍼 body에 ds-has-cookie 클래스가 있어 통째로 사라짐)
      if (e === document.body || e === document.documentElement || e.contains(document.querySelector('main, h1'))) continue;
      const st = getComputedStyle(e);
      if (st.position === 'fixed' || st.position === 'absolute' || /popup|modal|cookie/i.test(e.className + e.id)) e.style.display = 'none';
    }
    if (kind !== 'public') {
      for (const e of document.querySelectorAll('.adsbygoogle, ins, [class*=adfit], [class*=aff], [class*=ad-slot]')) e.style.display = 'none';
      for (const e of document.querySelectorAll('body *')) if (getComputedStyle(e).position === 'fixed' && e.getBoundingClientRect().top > 200) e.style.display = 'none';
    }
    window.scrollTo(0, 0);
    return { title: document.title, text: document.body.innerText.slice(0, 3000) };
  }, { kind: c.kind, hide: c.hide });
  await p.waitForTimeout(600);
  await p.screenshot({ path: `${dir}/cap${c.n}.png` });
  const vis = await p.evaluate(() => [...document.querySelectorAll('h1, h2, h3, p, li, a, span, div')]
    .filter(e => !e.children.length && e.offsetParent && e.getBoundingClientRect().top < innerHeight && e.getBoundingClientRect().bottom > 0)
    .map(e => e.innerText.trim()).filter(Boolean).join('\n'));
  if (c.kind !== 'public' && /광고|쿠팡|수수료/.test(vis)) { console.error(`cap${c.n}: 화면에 광고 문구`); bad++; }
  fs.writeFileSync(`${dir}/cap${c.n}.txt`, `URL: ${c.url}\nKIND: ${c.kind}\nTITLE: ${info.title}\n${vis}\n`);
  console.log(`cap${c.n} ok | ${c.kind} | ${info.title.slice(0, 50)}`);
  await ctx.close();
}
await b.close();
process.exit(bad ? 1 : 0);
