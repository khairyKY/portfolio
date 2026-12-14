// Renders public/og/kai-{ar,en}.jpg (1200x630 share cards). Needs: npx astro build, astro preview on :4323, and puppeteer-core with Edge.
// Re-run after changing the hero headline.
import puppeteer from 'puppeteer-core';
import { writeFileSync, unlinkSync, mkdirSync } from 'node:fs';
const dist='D:/Coding/portfolio-freelance/dist/', out='D:/Coding/portfolio-freelance/public/og/';
mkdirSync(out,{recursive:true});
const page = ar => `<!doctype html><html lang="${ar?'ar':'en'}" dir="${ar?'rtl':'ltr'}"><head><meta charset="utf-8"><link rel="stylesheet" href="/_astro/Portfolio.DJBd-Y9Y.css">
<style>
html,body{margin:0;width:1200px;height:630px;overflow:hidden}
body::before,body::after{display:none}
.card{position:relative;width:1200px;height:630px;overflow:hidden;background:var(--paper) url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24'%3E%3Cpath d='M0 24V0H24' stroke='%23D9D6CD' stroke-width='2' fill='none'/%3E%3C/svg%3E")}
.copy{position:absolute;inset-block:64px 56px;inset-inline-start:72px;width:620px;display:flex;flex-direction:column;justify-content:space-between}
h1{margin:0;font:400 92px/1.02 var(--poster);text-transform:uppercase;letter-spacing:.01em;text-shadow:3px 2px #d3222a55,-3px -1px #00b3c655;color:var(--ink)}
h1:lang(ar){font:900 80px/1.45 'Alexandria Variable',sans-serif;letter-spacing:0}
.strike{display:inline-block;position:relative}
.strike::after{content:"";position:absolute;inset:43% -2% auto;height:.19em;background:var(--red);transform:rotate(-2deg);clip-path:polygon(0 45%,98% 0,100% 42%,65% 52%,99% 66%,95% 88%,16% 71%,3% 100%)}
.who{display:flex;white-space:nowrap;align-items:center;gap:16px;font:700 22px/1.3 var(--label)}
.who:lang(ar){font:700 26px/1.4 'Alexandria Variable'}
.url{background:var(--red);color:var(--white);padding:10px 20px;border-radius:999px;font:700 22px var(--label);box-shadow:0 3px 0 #8f1218;direction:ltr}
.photo{position:absolute;inset-inline-end:110px;top:40px;width:330px;filter:drop-shadow(0 0 0 #fff) drop-shadow(0 10px 14px rgb(20 20 20 / .22));transform:rotate(${ar?'4deg':'-4deg'})}
.dots{position:absolute;inset-inline-end:60px;top:70px;width:380px;height:300px;border-radius:48% 52% 40% 60%;background:radial-gradient(var(--red) 2.6px,transparent 3px) 0 0/13px 13px;opacity:.85}
.tag{position:absolute;inset-inline-end:96px;top:330px;width:360px;background:var(--white);border-radius:14px;overflow:hidden;box-shadow:0 2px 0 #D9D6CD,0 14px 22px rgb(20 20 20 / .18);transform:rotate(${ar?'3deg':'-3deg'});text-align:center}
.tag .band{background:var(--red);color:var(--white);padding:12px 0 10px}
.tag .band b{display:block;font:400 56px/1 var(--poster);letter-spacing:.04em}
.tag .band b:lang(ar){font:900 50px/1.2 'Alexandria Variable'}
.tag .band small{font:700 18px var(--label)}
.tag .band small:lang(ar){font:700 22px 'Alexandria Variable'}
.tag .name{padding:14px 0 20px;font:400 64px/1 var(--marker);color:var(--ink)}
.tag .name:lang(ar){font:700 58px/1.25 'Marhey'}
.st{position:absolute;filter:drop-shadow(0 6px 8px rgb(20 20 20 / .2))}
</style></head><body><div class="card">
<div class="dots"></div>
<img class="photo" src="/stickers/kai-cut.webp">
<div class="tag"><div class="band"><b>${ar?'أهلاً،':'HELLO'}</b><small>${ar?'اسمي':'my name is'}</small></div><div class="name">${ar?'خيري':'Kai'}</div></div>
<img class="st" src="/stickers/latte.webp" style="width:96px;top:34px;inset-inline-end:40px;transform:rotate(12deg)">
<img class="st" src="/stickers/toothless-meme.webp" style="width:120px;bottom:28px;inset-inline-end:36px;transform:rotate(10deg)">
<div class="copy">
<h1>${ar?'موقع <span class="strike">جاهز</span><br>متفصّل على<br>مقاس محلّك.':'A <span class="strike">ready-made</span><br>website, cut to<br>fit your shop.'}</h1>
<div class="who"><span class="url">khairy-kai.vercel.app</span><span>${ar?'خيري شاهين، طنطا':'Khairy Shaheen, Tanta'}</span></div>
</div></div></body></html>`;
const b = await puppeteer.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true});
const p = await b.newPage(); await p.setViewport({width:1200,height:630});
for (const ar of [true,false]) {
  const f='og-card-tmp.html'; writeFileSync(dist+f,page(ar));
  await p.goto('http://localhost:4323/'+f,{waitUntil:'networkidle0'}); await p.evaluate(()=>document.fonts.ready);
  await p.screenshot({path:out+(ar?'kai-ar':'kai-en')+'.jpg',type:'jpeg',quality:86});
  unlinkSync(dist+f);
}
await b.close(); console.log('ok');
