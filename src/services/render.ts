import {
  agencyCoverage,
  approvalPosture,
  commentLane,
  obligationMap,
  summary,
  verification
} from "./regulatoryCommentService";

// ============================================================================
// KineticGain-Style01 v1.1.0 (CLOSED design system)
// Brand mark = 4 polygons, never altered. Single source CSS inlined for CWV.
// To change anything in the design system, bump to Style02 with a decision
// record — do not edit silently.
// ============================================================================

const KG_FAVICON_DATA_URI =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" role="img" aria-label="Kinetic Gain"><rect width="64" height="64" rx="15" fill="#0D0F12"/><g transform="translate(10 22.79) scale(0.25581)"><rect x="0" y="0" width="14" height="72" fill="#475B6B"/><polygon points="32,0 83,0 77,18 26,18" fill="#F5F2EB"/><polygon points="32,27 127,27 121,45 26,45" fill="#F5F2EB"/><polygon points="32,54 172,54 166,72 26,72" fill="#F5F2EB"/></g></svg>`
  );

const KG_MARK_SVG = `<svg class="kg-mark" viewBox="-8 -8 188 88" aria-hidden="true"><rect class="anchor" x="0" y="0" width="14" height="72"/><polygon class="bar" points="32,0 83,0 77,18 26,18"/><polygon class="bar" points="32,27 127,27 121,45 26,45"/><polygon class="bar" points="32,54 172,54 166,72 26,72"/></svg>`;

const KG_STYLE01_CSS = `:root{--onyx:#0D0F12;--cream:#F5F2EB;--bluegray:#475B6B;--bluegray-bright:#6E879A;--radius:16px;--maxw:1180px;--ease:cubic-bezier(.22,.61,.36,1);--font:"Geist",-apple-system,sans-serif;--mono:"Geist Mono",ui-monospace,monospace;--serif:"Newsreader",Georgia,serif;--a-emerald:#34D399;--a-cyan:#22D3EE;--a-violet:#A78BFA;--a-amber:#FBBF24;--a-pink:#F472B6;--a-blue:#60A5FA;--a-coral:#FB7185;--green:#69E3B3;--danger:#FF7F9B}html[data-theme="dark"]{--ground:#0D0F12;--ink:var(--cream);--ink-dim:#9AA1AD;--ink-faint:#868D99;--surface:rgba(255,255,255,.025);--surface-2:rgba(255,255,255,.045);--line:rgba(255,255,255,.08);--line-soft:rgba(255,255,255,.05);--signal:var(--bluegray-bright);--glow:1}html[data-theme="light"]{--ground:var(--cream);--ink:var(--onyx);--ink-dim:#5A5E63;--ink-faint:#66645E;--surface:rgba(13,15,18,.02);--surface-2:rgba(13,15,18,.04);--line:#E2DDD1;--line-soft:#EBE7DC;--signal:var(--bluegray);--glow:0}*{margin:0;padding:0;box-sizing:border-box}html{scroll-behavior:smooth}body{background:var(--ground);color:var(--ink);font-family:var(--font);line-height:1.5;letter-spacing:-.011em;-webkit-font-smoothing:antialiased;overflow-x:hidden;position:relative;transition:background .5s var(--ease),color .5s var(--ease)}body::after{content:"";position:fixed;inset:0;z-index:0;pointer-events:none;opacity:var(--glow);transition:opacity .5s var(--ease);background:radial-gradient(900px 600px at 12% -5%,rgba(124,92,232,.16),transparent 60%),radial-gradient(800px 600px at 92% 8%,rgba(34,211,238,.10),transparent 55%),radial-gradient(1000px 700px at 70% 100%,rgba(71,91,107,.18),transparent 60%),linear-gradient(180deg,#0D0F12 0%,#0E1014 55%,#0C0E11 100%)}::selection{background:var(--a-violet);color:#0A0B11}a{color:inherit}.wrap{max-width:var(--maxw);margin:0 auto;padding:0 28px}.eyebrow{font-family:var(--mono);font-size:11px;font-weight:500;letter-spacing:.18em;text-transform:uppercase;color:var(--ink-faint)}.kg-logo{display:flex;align-items:center;gap:11px;text-decoration:none;color:var(--ink)}.kg-mark{height:22px;width:auto;display:block;flex:none}.kg-mark .anchor{fill:var(--signal)}.kg-mark .bar{fill:var(--ink)}.kg-word{font-weight:600;font-size:18px;letter-spacing:-.035em;color:var(--ink);white-space:nowrap}header{position:sticky;top:0;z-index:50;background:color-mix(in srgb,var(--ground) 72%,transparent);backdrop-filter:blur(16px) saturate(150%);border-bottom:1px solid var(--line-soft)}.nav{display:flex;align-items:center;justify-content:space-between;height:68px;position:relative;z-index:2}.nav-links{display:flex;align-items:center;gap:22px;flex-wrap:wrap}.nav-links a{font-family:var(--mono);font-size:12px;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-dim);text-decoration:none;transition:color .25s var(--ease)}.nav-links a:hover,.nav-links a.active{color:var(--ink)}.nav-links a.active{border-bottom:1px solid var(--a-cyan);padding-bottom:2px}.nav-right{display:flex;align-items:center;gap:14px}.theme-btn,.menu-btn{width:34px;height:34px;border:1px solid var(--line);border-radius:9px;background:transparent;color:var(--ink-dim);cursor:pointer;display:grid;place-items:center;transition:all .25s var(--ease)}.menu-btn{display:none;color:var(--ink)}.theme-btn:hover,.menu-btn:hover{color:var(--ink);border-color:var(--a-violet)}.theme-btn svg,.menu-btn svg{width:15px;height:15px}.hero{padding:80px 0 50px;position:relative;z-index:2}.hero .eyebrow{margin-bottom:22px;display:inline-flex;align-items:center;gap:10px}.hero .eyebrow .dot{width:7px;height:7px;border-radius:50%;background:linear-gradient(120deg,var(--a-violet),var(--a-cyan));box-shadow:0 0 12px rgba(124,92,232,.7)}.hero h1,.hero h2{font-size:clamp(36px,5.6vw,68px);font-weight:600;line-height:1.04;letter-spacing:-.035em;max-width:18ch;color:var(--ink)}.hero h1 .grad,.hero h2 .grad{background:linear-gradient(110deg,var(--a-violet),var(--a-cyan) 55%,var(--a-emerald));-webkit-background-clip:text;background-clip:text;color:transparent}.hero p,.section p{margin-top:22px;max-width:60ch;font-size:clamp(15px,1.4vw,17px);color:var(--ink-dim);line-height:1.6}.hero p strong{color:var(--ink);font-weight:500}.sec{padding:70px 0;border-top:1px solid var(--line-soft);position:relative;z-index:2}.sec-head{display:flex;gap:18px;align-items:baseline;margin-bottom:38px;flex-wrap:wrap}.sec-num{font-family:var(--mono);font-size:12px;letter-spacing:.1em;background:linear-gradient(120deg,var(--a-violet),var(--a-cyan));-webkit-background-clip:text;background-clip:text;color:transparent}.sec-title{font-size:clamp(24px,3vw,38px);font-weight:600;letter-spacing:-.03em;line-height:1.08}.sec-lead{color:var(--ink-dim);max-width:54ch;font-size:16px;line-height:1.6;margin-top:6px}.acard,.card{position:relative;background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);overflow:hidden;transition:transform .3s var(--ease),border-color .3s var(--ease),background .3s var(--ease);padding:24px}.acard::before,.card::before{content:"";position:absolute;top:0;left:0;right:0;height:3px;background:var(--accent,linear-gradient(90deg,var(--a-violet),var(--a-cyan)));opacity:.9}.acard::after{content:"";position:absolute;inset:0;background:var(--accent,linear-gradient(90deg,var(--a-violet),var(--a-cyan)));opacity:0;filter:blur(40px);transition:opacity .4s var(--ease);z-index:-1}.acard:hover,.card:hover{transform:translateY(-3px);border-color:color-mix(in srgb,var(--ink) 22%,transparent);background:var(--surface-2)}.acard:hover::after{opacity:.08}footer{border-top:1px solid var(--line-soft);padding:44px 0 32px;position:relative;z-index:2;margin-top:48px}.foot-top{display:flex;justify-content:space-between;align-items:flex-start;gap:32px;flex-wrap:wrap;margin-bottom:32px}.foot-tag{max-width:38ch;color:var(--ink-dim);font-size:14.5px;line-height:1.6;margin-top:14px}.foot-cols{display:flex;gap:48px;flex-wrap:wrap}.foot-col h4{font-family:var(--mono);font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--ink-faint);margin-bottom:14px}.foot-col a{display:block;color:var(--ink-dim);text-decoration:none;font-size:13.5px;margin-bottom:8px;transition:color .2s var(--ease)}.foot-col a:hover{color:var(--ink)}.foot-bot{display:flex;justify-content:space-between;align-items:center;gap:20px;flex-wrap:wrap;padding-top:22px;border-top:1px solid var(--line-soft);font-family:var(--mono);font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:var(--ink-faint)}.reveal{opacity:0;transform:translateY(20px);transition:opacity .8s var(--ease),transform .8s var(--ease)}.reveal.in{opacity:1;transform:none}@media(max-width:880px){.menu-btn{display:grid}.nav-links{position:absolute;top:68px;left:0;right:0;flex-direction:column;align-items:flex-start;background:var(--ground);border-bottom:1px solid var(--line);padding:20px 28px;gap:18px;display:none}.nav-links.open{display:flex}}@media(max-width:560px){.hero{padding:50px 0 30px}}@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}.reveal{opacity:1;transform:none}}`;

// Compatibility layer — maps the per-page renderer class names (predates
// Style01) onto Style01 visual primitives. Per-page render functions stay
// untouched; render.test.ts assertions on class names stay green.
const KG_COMPAT_CSS = `.sample-note{margin:20px 0 0;padding:10px 14px;border:1px solid var(--line);border-radius:10px;color:var(--ink);font-size:13px}main{position:relative;z-index:2}.shell{max-width:var(--maxw);margin:0 auto;padding:0 28px 60px}.hero{display:grid;grid-template-columns:1.6fr 1fr;gap:18px;padding-top:48px;padding-bottom:24px}.hero .card h1{font-size:clamp(26px,3.2vw,40px)!important;font-weight:600;line-height:1.1;letter-spacing:-.025em;color:var(--ink);font-family:var(--font)!important;margin:8px 0 10px}.hero .card h3{font-family:var(--font)!important;font-size:18px!important;font-weight:600;line-height:1.35;color:var(--ink);margin:0 0 14px}.hero .card p{margin:0 0 14px;font-size:15px;color:var(--ink-dim);line-height:1.6}.right-panel h3{color:var(--ink)}.card.section h2,.card.section h3,.table-wrap.section h3{font-family:var(--font)!important;font-weight:600;color:var(--ink)}.card.section h2{font-size:clamp(24px,2.8vw,34px)!important;line-height:1.1;letter-spacing:-.02em;margin:6px 0 10px}.card.section h3,.table-wrap.section h3{font-size:17px;margin:0 0 14px}.section-grid{display:grid;grid-template-columns:1.3fr 1fr;gap:18px;margin:24px 0}.card-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:18px;margin:24px 0}.table-wrap{background:var(--surface);border:1px solid var(--line);border-radius:var(--radius);padding:18px 20px 20px;position:relative;overflow:hidden}.table-wrap::before{content:"";position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,var(--a-cyan),var(--a-violet));opacity:.9}.card.section,.table-wrap.section{margin-top:18px}.stat-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-top:18px}.stat{padding:20px 22px;background:var(--surface-2);border:1px solid var(--line);border-radius:14px;transition:border-color .25s var(--ease),transform .25s var(--ease)}.stat:hover{border-color:color-mix(in srgb,var(--a-cyan) 35%,transparent);transform:translateY(-2px)}.stat label{display:block;font-family:var(--mono);font-size:10.5px;font-weight:500;letter-spacing:.14em;text-transform:uppercase;color:var(--ink-faint);margin-bottom:10px}.stat strong{display:block;font-size:clamp(28px,3.4vw,40px);font-weight:600;letter-spacing:-.035em;line-height:1;background:linear-gradient(120deg,var(--a-cyan),var(--a-violet));-webkit-background-clip:text;background-clip:text;color:transparent;font-family:var(--font)}.stat span{display:block;margin-top:9px;font-size:12.5px;color:var(--ink-dim);line-height:1.5}.eyebrow{display:block;margin-bottom:8px}.list{display:grid;gap:0}.list .item{padding:14px 0;border-top:1px solid var(--line-soft);transition:padding-left .2s var(--ease)}.list .item:first-child{border-top:0;padding-top:4px}.list .item:hover{padding-left:6px}.item strong{display:block;font-size:14.5px;font-weight:600;color:var(--ink);margin-bottom:4px;font-family:var(--font)}.item p,.item span{color:var(--ink-dim);font-size:13px;line-height:1.55;margin:0;font-family:var(--font)}.item p{margin-bottom:3px}table{width:100%;border-collapse:collapse;font:13.5px/1.55 var(--font)}th,td{text-align:left;padding:11px 10px;border-bottom:1px solid var(--line-soft);vertical-align:top;color:var(--ink)}th{font-family:var(--mono);font-size:10.5px;font-weight:500;letter-spacing:.12em;text-transform:uppercase;color:var(--ink-faint);background:rgba(255,255,255,.02)}html[data-theme="light"] th{background:rgba(13,15,18,.025)}tbody tr{transition:background .15s var(--ease)}tbody tr:hover{background:var(--surface-2)}tbody tr:last-child td{border-bottom:0}td strong{color:var(--ink);font-weight:600}.tag{display:inline-block;padding:3px 10px;border-radius:999px;font-family:var(--mono);font-size:10.5px;font-weight:500;letter-spacing:.08em;text-transform:uppercase;background:color-mix(in srgb,var(--a-cyan) 12%,transparent);color:var(--a-cyan);border:1px solid color-mix(in srgb,var(--a-cyan) 32%,transparent)}.tag.watch,.tag.yellow{background:color-mix(in srgb,var(--a-amber) 12%,transparent);color:var(--a-amber);border-color:color-mix(in srgb,var(--a-amber) 32%,transparent)}.tag.critical,.tag.red{background:color-mix(in srgb,var(--a-coral) 12%,transparent);color:var(--a-coral);border-color:color-mix(in srgb,var(--a-coral) 32%,transparent)}.tag.healthy,.tag.green{background:color-mix(in srgb,var(--a-emerald) 14%,transparent);color:var(--a-emerald);border-color:color-mix(in srgb,var(--a-emerald) 35%,transparent)}
html[data-theme="light"] code{color:#3F5262}
html[data-theme="light"] .card code,html[data-theme="light"] .item code,html[data-theme="light"] .footer-note code{color:#3F5262}
html[data-theme="light"] .tag{background:rgba(13,15,18,.04);color:#3F5262;border-color:#3F5262}
html[data-theme="light"] .tag.watch,html[data-theme="light"] .tag.yellow{color:#6E4A00;border-color:#6E4A00}
html[data-theme="light"] .tag.critical,html[data-theme="light"] .tag.red{color:#9F1239;border-color:#9F1239}
html[data-theme="light"] .tag.healthy,html[data-theme="light"] .tag.green{color:#065F46;border-color:#065F46}.badge{width:42px;height:42px;border-radius:11px;background:linear-gradient(135deg,var(--a-violet),var(--a-cyan));color:#0A0B11;display:grid;place-items:center;font-family:var(--mono);font-size:13px;font-weight:600;letter-spacing:.04em;box-shadow:0 4px 18px rgba(124,92,232,.28);flex:none}.brand{display:flex;align-items:flex-start;gap:14px}.brand h1{font-size:clamp(20px,2.4vw,28px);font-weight:600;letter-spacing:-.015em;line-height:1.15;color:var(--ink);margin:2px 0 6px;font-family:var(--font)}.brand p{font-size:14px;color:var(--ink-dim);line-height:1.55;margin:0;font-family:var(--font);max-width:62ch}.footer-note{color:var(--ink-faint);font-size:13px;line-height:1.6;margin-top:14px;font-family:var(--font)}.card code,.item code,.footer-note code{font-family:var(--mono);font-size:12px;background:color-mix(in srgb,var(--a-cyan) 8%,transparent);border:1px solid color-mix(in srgb,var(--a-cyan) 22%,transparent);color:var(--a-cyan);padding:1px 7px;border-radius:6px}.demo-pill{display:inline-flex;align-items:center;gap:7px;padding:5px 11px;border-radius:999px;border:1px solid var(--line);color:var(--ink-faint);font-family:var(--mono);font-size:10.5px;font-weight:500;letter-spacing:.10em;text-transform:uppercase}.demo-pill::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--a-emerald);box-shadow:0 0 8px var(--a-emerald)}@media(max-width:980px){.hero{grid-template-columns:1fr}.section-grid,.card-grid{grid-template-columns:1fr}.stat-grid{grid-template-columns:repeat(2,1fr)}}@media(max-width:560px){.stat-grid{grid-template-columns:1fr}.shell{padding:0 16px 40px}.hero{padding-top:32px}}`;

const KG_THEME_JS = `(function(){var key='kg-theme';var saved=null;try{saved=localStorage.getItem(key)}catch(e){}var t=saved||'dark';document.documentElement.setAttribute('data-theme',t);document.addEventListener('DOMContentLoaded',function(){var btn=document.getElementById('themeBtn');if(btn){btn.addEventListener('click',function(){var cur=document.documentElement.getAttribute('data-theme');var n=cur==='dark'?'light':'dark';document.documentElement.setAttribute('data-theme',n);try{localStorage.setItem(key,n)}catch(e){}})}var m=document.getElementById('menuBtn');if(m){m.addEventListener('click',function(){var nl=document.querySelector('.nav-links');if(nl){nl.classList.toggle('open')}})}if('IntersectionObserver'in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});document.querySelectorAll('.reveal').forEach(function(el){io.observe(el)})}})})();`;

function layout(title: string, body: string, path: string | null = "") {
  return `<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>${title}</title>
  <meta name="description" content="Regulatory comment intake, obligation mapping, approval posture, and evidence-packaged submission workflows. TypeScript control plane with a deterministic static demo across 5 dockets (EPA, CMS, FTC, DOT, SEC). Part of the Kinetic Gain Suite." />
  <meta name="theme-color" content="#0D0F12" />
  <meta name="referrer" content="strict-origin-when-cross-origin" />
  <meta http-equiv="Content-Security-Policy" content="default-src 'self'; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; base-uri 'self'; form-action 'self'; object-src 'none'; upgrade-insecure-requests" />
  ${path === null ? `<meta name="robots" content="noindex" />` : `<link rel="canonical" href="https://dockets.kineticgain.com/${path}" />`}
  <link rel="icon" type="image/svg+xml" href="${KG_FAVICON_DATA_URI}" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Kinetic Gain" />
  <meta property="og:title" content="${title}" />
<meta property="og:image" content="https://dockets.kineticgain.com/og.png" />
  <meta property="og:url" content="https://dockets.kineticgain.com/" />
  <meta property="og:description" content="Regulatory comment intake, obligation mapping, approval posture, and evidence-packaged submission workflows. Operator surface in the Kinetic Gain Suite." />
  <meta name="twitter:card" content="summary" />
  <meta name="twitter:title" content="${title}" />
  <meta name="twitter:description" content="Regulatory comment intake, obligation mapping, approval posture, and evidence-packaged submission workflows." />
  <script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": "https://dockets.kineticgain.com/#service",
        name: "Kinetic Gain: Regulatory Comment Intelligence Hub",
        url: "https://dockets.kineticgain.com/",
        areaServed: "United States",
        description:
          "Regulatory comment intake, obligation mapping, approval posture, and evidence-packaged submission workflows. Vertical operator control plane in the Kinetic Gain Suite."
      },
      {
        "@type": "WebSite",
        "@id": "https://dockets.kineticgain.com/#website",
        url: "https://dockets.kineticgain.com/",
        name: "Regulatory Comment Intelligence Hub",
        publisher: { "@type": "Organization", name: "Kinetic Gain LLC" }
      }
    ]
  })}</script>
  <style>${KG_STYLE01_CSS}${KG_COMPAT_CSS}</style>
</head>
<body>
  <header>
    <div class="wrap nav">
      <a class="kg-logo" href="/" aria-label="Kinetic Gain: Regulatory Comment Intelligence Hub">
        ${KG_MARK_SVG}
        <span class="kg-word">Kinetic Gain</span>
      </a>
      <nav class="nav-links" id="primaryNav">
        <a href="/comment-lane">Comment Lane</a>
        <a href="/obligation-map">Obligation Map</a>
        <a href="/approval-posture">Approval Posture</a>
        <a href="/verification">Verification</a>
        <a href="/docs">Docs</a>
      </nav>
      <div class="nav-right">
        <span class="demo-pill" title="Static deterministic demo">Demo</span>
        <button class="theme-btn" id="themeBtn" aria-label="Toggle theme">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>
        </button>
        <button class="menu-btn" id="menuBtn" aria-label="Menu">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 6h16M4 12h16M4 18h16"/></svg>
        </button>
      </div>
    </div>
  </header>
  <main class="wrap shell">
    <p class="sample-note" role="note"><strong>Sample data.</strong> Docket numbers, rule titles, deadlines and figures on this demo are fictitious and do not refer to real agency proceedings.</p>
    ${body}
  </main>
  <footer>
    <div class="wrap">
      <div class="foot-top">
        <div>
          <a class="kg-logo" href="/" aria-label="Kinetic Gain">${KG_MARK_SVG}<span class="kg-word">Kinetic Gain</span></a>
          <p class="foot-tag">Submission-ready regulated workflow control plane: deterministic static demo across 5 dockets (EPA · CMS · FTC · DOT · SEC). No live agency calls.</p>
        </div>
        <div class="foot-cols">
          <div class="foot-col">
            <h4>Estate</h4>
            <a href="https://kineticgain.com/">kineticgain.com</a>
            <a href="https://kineticgain.com/contact/">Contact Kinetic Gain</a>
            <a href="https://suite.kineticgain.com/">Kinetic Gain Suite</a>
            <a href="https://kineticgain.com/embedded">Kinetic Gain Embedded</a>
          </div>
          <div class="foot-col">
            <h4>This surface</h4>
            <a href="https://github.com/mizcausevic-dev/regulatory-comment-intelligence-hub">GitHub repo</a>
            <a href="/docs">Routes &amp; API</a>
            <a href="/verification">Verification</a>
          </div>
        </div>
      </div>
      <div class="foot-bot">
        <span>© Kinetic Gain LLC, Boston, MA</span>
        <span>Style01 · v1.1.0</span>
      </div>
    </div>
  </footer>
  <script>${KG_THEME_JS}</script>
</body>
</html>`;
}

function topbar(active: string) {
  // Style01 nav lives in layout()'s <header>. This helper exists only so per-page
  // renderers can flag the active route without re-emitting the chrome. Returns an
  // empty string for index ("/"); for other routes, marks the matching nav item.
  const links = [
    { href: "/", label: "Overview" },
    { href: "/comment-lane", label: "Comment Lane" },
    { href: "/obligation-map", label: "Obligation Map" },
    { href: "/approval-posture", label: "Approval Posture" },
    { href: "/verification", label: "Verification" },
    { href: "/docs", label: "Docs" }
  ];
  const match = links.find((l) => l.href === active);
  if (!match) return "";
  // Emit an inline script that marks the active nav link client-side. The
  // prerender step rewrites href="/comment-lane" → href="comment-lane.html"
  // (and "/" → "index.html"), so the script matches on both forms.
  const file = active === "/" ? "index.html" : active.replace(/^\//, "") + ".html";
  return `<script>document.addEventListener('DOMContentLoaded',function(){var as=document.querySelectorAll('.nav-links a');for(var i=0;i<as.length;i++){var h=as[i].getAttribute('href');if(h==='${match.href}'||h==='${file}'){as[i].classList.add('active')}}});</script>`;
}

function riskClass(value: string) {
  return value.toLowerCase();
}

function readinessClass(value: string) {
  if (value === "green") return "green";
  if (value === "yellow") return "yellow";
  return "red";
}

export function renderOverview() {
  const stats = summary();
  const comments = commentLane();
  const obligations = obligationMap();
  const agencies = agencyCoverage();

  return layout(
    "Regulatory Comment Intelligence Hub",
    `${topbar("/")}
    <div class="hero">
      <div class="card">
        <div class="eyebrow">GovTech / RegTech</div>
        <h1>Good regulatory comments are workflow systems, not just polished prose.</h1>
        <p>This control plane makes deadline pressure, reviewer readiness, obligation coverage, and evidence gaps visible before a strong policy position dies in committee or misses the filing window.</p>
        <div class="stat-grid">
          <div class="stat"><label>Active Dockets</label><strong>${stats.docketCount}</strong><span>Rulemaking threads currently modeled across agencies and sectors.</span></div>
          <div class="stat"><label>Critical Items</label><strong>${stats.criticalCount}</strong><span>Comments or packets that can slip without direct intervention.</span></div>
          <div class="stat"><label>Due &lt; 14 Days</label><strong>${stats.dueWithin14Days}</strong><span>Submission windows with immediate calendar pressure.</span></div>
          <div class="stat"><label>Ready To Submit</label><strong>${stats.readyToSubmit}</strong><span>Dockets that have moved through drafting and review safely.</span></div>
        </div>
      </div>
      <div class="card right-panel">
        <div class="eyebrow">Operating Recommendation</div>
        <h3>${stats.recommendation}</h3>
        <div class="list">
          ${comments
            .slice(0, 3)
            .map(
              (item) => `<div class="item"><strong>${item.agency} · ${item.docketId}</strong><p>${item.ruleTitle}</p><span>${item.deadlineDays} days left (sample) · ${item.nextAction}</span></div>`
            )
            .join("")}
        </div>
      </div>
    </div>
    <div class="section-grid">
      <div class="table-wrap section">
        <div class="eyebrow">Deadline Queue</div>
        <h3>Which comments need intervention before the calendar wins.</h3>
        <table>
          <thead><tr><th>Docket</th><th>Agency</th><th>Stage</th><th>Days Left</th><th>Risk</th></tr></thead>
          <tbody>
            ${comments
              .map(
                (item) => `<tr><td><strong>${item.docketId}</strong><br />${item.ruleTitle}</td><td>${item.agency}</td><td>${item.stage}</td><td>${item.deadlineDays}</td><td><span class="tag ${riskClass(item.risk)}">${item.risk}</span></td></tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
      <div class="card section">
        <div class="eyebrow">Agency Coverage</div>
        <h3>Where the comment desk is carrying cross-sector load.</h3>
        <div class="list">
          ${agencies
            .map(
              (agency) => `<div class="item"><strong>${agency.agency}</strong><span>${agency.commentCount} active docket${agency.commentCount === 1 ? "" : "s"} currently modeled.</span></div>`
            )
            .join("")}
        </div>
      </div>
    </div>
    <div class="card section">
      <div class="eyebrow">Obligation Gaps</div>
      <h3>Strong comments usually break where evidence ownership is fuzzy.</h3>
      <div class="card-grid">
        ${obligations
          .map(
            (item) => `<div class="stat"><label>${item.sourceSection}</label><strong style="font-size: 24px;">${item.impactArea}</strong><span>${item.obligation}</span><div class="footer-note"><span class="tag ${readinessClass(item.readiness)}">${item.readiness}</span> · ${item.owner} · ${item.evidenceGap}</div></div>`
          )
          .join("")}
      </div>
      <div class="footer-note">The regulated-workflow value is not “write a comment.” It is “show what still blocks sign-off, who owns it, and whether the submission path is commercially and legally safe.”</div>
    </div>`
  );
}

export function renderCommentLane() {
  return layout(
    "Regulatory Comment Intelligence Hub: Comment Lane",
    `${topbar("/comment-lane")}
    <div class="card section">
      <div class="eyebrow">Comment Lane</div>
      <h1 style="margin: 6px 0 10px; font: 700 46px/1 Georgia, serif;">A queue view of comment work, not a pile of disconnected drafts.</h1>
      <p>Each row shows where the submission sits, who owns the next move, and whether the issue is really substance, evidence, or calendar risk.</p>
    </div>
    <div class="table-wrap section" style="margin-top: 22px;">
      <table>
        <thead><tr><th>Docket</th><th>Sector</th><th>Lead</th><th>Stage</th><th>Days Left</th><th>Next Action</th><th>Risk</th></tr></thead>
        <tbody>
          ${commentLane()
            .map(
              (item) => `<tr><td><strong>${item.agency}</strong><br />${item.docketId}<br />${item.ruleTitle}</td><td>${item.sector}</td><td>${item.leadAnalyst}</td><td>${item.stage}</td><td>${item.deadlineDays}</td><td>${item.nextAction}</td><td><span class="tag ${riskClass(item.risk)}">${item.risk}</span></td></tr>`
            )
            .join("")}
        </tbody>
      </table>
    </div>`,
    "comment-lane.html"
  );
}

export function renderObligationMap() {
  return layout(
    "Regulatory Comment Intelligence Hub: Obligation Map",
    `${topbar("/obligation-map")}
    <div class="card section">
      <div class="eyebrow">Obligation Map</div>
      <h1 style="margin: 6px 0 10px; font: 700 46px/1 Georgia, serif;">Submission quality depends on whether each prompt has a real owner and real evidence.</h1>
      <p>This lane maps comment obligations to impact areas, readiness, and the evidence gaps that still need operational closure.</p>
    </div>
    <div class="section-grid" style="margin-top: 22px;">
      <div class="table-wrap section">
        <table>
          <thead><tr><th>Section</th><th>Obligation</th><th>Owner</th><th>Readiness</th></tr></thead>
          <tbody>
            ${obligationMap()
              .map(
                (item) => `<tr><td><strong>${item.sourceSection}</strong><br />${item.impactArea}</td><td>${item.obligation}</td><td>${item.owner}</td><td><span class="tag ${readinessClass(item.readiness)}">${item.readiness}</span></td></tr>`
              )
              .join("")}
        </tbody>
      </table>
      </div>
      <div class="card section">
        <div class="eyebrow">Evidence Gaps</div>
        <h3>Where approval is likely to slow down.</h3>
        <div class="list">
          ${obligationMap()
            .map(
              (item) => `<div class="item"><strong>${item.id} · ${item.owner}</strong><p>${item.evidenceGap}</p><span>${item.impactArea} · ${item.sourceSection}</span></div>`
            )
            .join("")}
        </div>
      </div>
    </div>`,
    "obligation-map.html"
  );
}

export function renderApprovalPosture() {
  return layout(
    "Regulatory Comment Intelligence Hub: Approval Posture",
    `${topbar("/approval-posture")}
    <div class="card section">
      <div class="eyebrow">Approval Posture</div>
      <h1 style="margin: 6px 0 10px; font: 700 46px/1 Georgia, serif;">Submission quality does not matter if approval collapses at the end.</h1>
      <p>This lane surfaces which packets are ready, which audiences are blocking them, and whether the remaining issue is judgment, evidence, or scheduling.</p>
    </div>
    <div class="card-grid" style="margin-top: 22px;">
      ${approvalPosture()
        .map(
          (packet) => `<div class="card section"><div class="eyebrow">${packet.packetId}</div><h3>${packet.audience}</h3><div class="stat-grid" style="grid-template-columns: repeat(2, minmax(0, 1fr)); margin-top: 0;"><div class="stat"><label>Completeness</label><strong style="font-size: 30px;">${packet.completenessScore}%</strong><span>${packet.dueDate}</span></div><div class="stat"><label>Status</label><strong style="font-size: 30px;"><span class="tag ${readinessClass(packet.status)}">${packet.status}</span></strong><span>${packet.blocker}</span></div></div><div class="footer-note">${packet.decisionNote}</div></div>`
        )
        .join("")}
    </div>`,
    "approval-posture.html"
  );
}

export function renderVerification() {
  return layout(
    "Regulatory Comment Intelligence Hub: Verification",
    `${topbar("/verification")}
    <div class="card section">
      <div class="eyebrow">Verification</div>
      <h1 style="margin: 6px 0 10px; font: 700 46px/1 Georgia, serif;">What this repo proves about regulated workflow systems.</h1>
      <div class="list">
        ${verification().map((item) => `<div class="item"><strong>${item}</strong></div>`).join("")}
      </div>
    </div>`,
    "verification.html"
  );
}

export function renderDocs() {
  return layout(
    "Regulatory Comment Intelligence Hub: Docs",
    `${topbar("/docs")}
    <div class="card section">
      <div class="eyebrow">Docs</div>
      <h1 style="margin: 6px 0 10px; font: 700 46px/1 Georgia, serif;">A control plane for regulated commenting, evidence ownership, and buyer-safe approval flow.</h1>
      <p>This repo models the operational layer between a public rulemaking request and a submission-ready comment packet: intake, docket triage, section-level obligation tracking, evidence packaging, reviewer routing, and final approval posture.</p>
      <div class="footer-note">Routes: <code>/</code> · <code>/comment-lane</code> · <code>/obligation-map</code> · <code>/approval-posture</code> · <code>/verification</code> · <code>/docs</code></div>
    </div>`,
    "docs.html"
  );
}

export function renderNotFound() {
  return layout(
    "Page not found | Regulatory Comment Intelligence Hub",
    `<div class="card section">
      <h1>Page not found</h1>
      <p>This address is not part of the Regulatory Comment Intelligence Hub.</p>
      <p><a href="/">Back to the overview</a></p>
    </div>`,
    null
  );
}
