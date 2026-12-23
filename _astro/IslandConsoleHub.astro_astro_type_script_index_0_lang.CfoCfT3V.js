const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["_astro/archive.gqAOboIm.js","_astro/tape-player.__Pv33os.js","_astro/site.2oQ2yeHP.js","_astro/motion.gp2cn7b3.js","_astro/sound.CevPWB1g.js","_astro/router.2W7FzLmj.js","_astro/stats.C1Nv_-pw.js","_astro/term.DiPeCPoi.js","_astro/pet.CsV8a0Az.js","_astro/arcade.5KdJ8p0W.js","_astro/sys.BWdalTUJ.js"])))=>i.map(i=>d[i]);
import{n as At}from"./router.2W7FzLmj.js";import{e as q,a as ft,F as pt,g as ht,m as zt}from"./tape-player.__Pv33os.js";import{p as Te,S as _e}from"./motion.gp2cn7b3.js";import{p as _,g as mt}from"./sound.CevPWB1g.js";import"./site.2oQ2yeHP.js";const Mt="modulepreload",Lt=function(e){return"/"+e},Qe={},ke=function(o,t,r){let n=Promise.resolve();if(t&&t.length>0){let u=function(p){return Promise.all(p.map(M=>Promise.resolve(M).then(E=>({status:"fulfilled",value:E}),E=>({status:"rejected",reason:E}))))};document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),m=a?.nonce||a?.getAttribute("nonce");n=u(t.map(p=>{if(p=Lt(p),p in Qe)return;Qe[p]=!0;const M=p.endsWith(".css"),E=M?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${p}"]${E}`))return;const z=document.createElement("link");if(z.rel=M?"stylesheet":Mt,M||(z.as="script"),z.crossOrigin="",z.href=p,m&&z.setAttribute("nonce",m),document.head.appendChild(z),M)return new Promise((C,I)=>{z.addEventListener("load",C),z.addEventListener("error",()=>I(new Error(`Unable to preload CSS for ${p}`)))})}))}function f(u){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=u,window.dispatchEvent(a),!a.defaultPrevented)throw u}return n.then(u=>{for(const a of u||[])a.status==="rejected"&&f(a.reason);return o().catch(f)})},V=[{id:"archive",num:"01",label:"ARCHIVE",subtitle:"内容档案",defaultBadge:"04 CH"},{id:"stats",num:"02",label:"STATS",subtitle:"代码统计",defaultBadge:"1.8K"},{id:"term",num:"03",label:"TERM",subtitle:"交互终端",defaultBadge:"ZSH"},{id:"pet",num:"04",label:"PET",subtitle:"伴生核心",defaultBadge:"UNIT-07"},{id:"arcade",num:"05",label:"ARCADE",subtitle:"掌机街机",defaultBadge:"2 PLAY"},{id:"sys",num:"06",label:"SYS",subtitle:"硬件设置",defaultBadge:"TP-7"}];function me(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function je(e,o=36){const t=Math.max(12,Math.round(o)),r=`width="${t}" height="${t}" viewBox="0 0 36 36" fill="none" aria-hidden="true"`;switch(e){case"archive":return`<svg ${r}>
        <path d="M6 12V7.5C6 6.67 6.67 6 7.5 6H12M24 6h4.5C29.33 6 30 6.67 30 7.5V12M30 24v4.5c0 .83-.67 1.5-1.5 1.5H24M12 30H7.5C6.67 30 6 29.33 6 28.5V24" stroke="#F3F5F8" stroke-width="2" stroke-linecap="square"/>
        <circle cx="18" cy="18" r="6" stroke="#F3F5F8" stroke-width="1.75"/>
        <circle cx="18" cy="18" r="2.2" fill="#E05320"/>
        <circle cx="10.5" cy="18" r="1.1" fill="#525B69"/>
        <circle cx="25.5" cy="18" r="1.1" fill="#525B69"/>
      </svg>`;case"term":return`<svg ${r}>
        <rect x="4.5" y="6.5" width="27" height="23" rx="2.5" stroke="#F3F5F8" stroke-width="1.9"/>
        <line x1="5" y1="11.5" x2="31" y2="11.5" stroke="#2D3340" stroke-width="1.2"/>
        <circle cx="8.5" cy="9" r="1" fill="#E05320"/>
        <circle cx="12" cy="9" r="1" fill="#525B69"/>
        <circle cx="15.5" cy="9" r="1" fill="#525B69"/>
        <path d="M10 17.5L15.2 21L10 24.5" stroke="#F3F5F8" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="18" y="22.8" width="7.5" height="2.4" rx="0.6" fill="#E05320"/>
      </svg>`;case"stats":return`<svg ${r}>
        <rect x="4.5" y="5.5" width="27" height="25" rx="2.5" stroke="#262C38" stroke-width="1.4"/>
        <line x1="8" y1="26.5" x2="28" y2="26.5" stroke="#525B69" stroke-width="1.4" stroke-linecap="round"/>
        <rect x="8.5" y="19" width="3.4" height="6" rx="0.8" fill="#8E99A8"/>
        <rect x="13.8" y="14" width="3.4" height="11" rx="0.8" fill="#F3F5F8"/>
        <rect x="19.1" y="9" width="3.4" height="16" rx="0.8" fill="#E05320"/>
        <rect x="24.4" y="15.5" width="3.4" height="9.5" rx="0.8" fill="#F3F5F8"/>
        <circle cx="20.8" cy="7.2" r="1" fill="#E05320"/>
      </svg>`;case"pet":return`<svg ${r}>
        <line x1="18" y1="5.5" x2="18" y2="9.5" stroke="#8E99A8" stroke-width="1.7" stroke-linecap="round"/>
        <circle cx="18" cy="4.8" r="1.7" fill="#E05320"/>
        <rect x="6.5" y="9.5" width="23" height="19" rx="4.5" stroke="#F3F5F8" stroke-width="1.95"/>
        <circle cx="13" cy="17" r="1.7" fill="#F3F5F8"/>
        <circle cx="23" cy="17" r="1.7" fill="#F3F5F8"/>
        <circle cx="13" cy="17" r="0.7" fill="#E05320"/>
        <circle cx="23" cy="17" r="0.7" fill="#E05320"/>
        <circle cx="10" cy="20.8" r="1" fill="#525B69"/>
        <circle cx="26" cy="20.8" r="1" fill="#525B69"/>
        <line x1="14.5" y1="23.2" x2="21.5" y2="23.2" stroke="#E05320" stroke-width="1.9" stroke-linecap="round"/>
      </svg>`;case"arcade":return`<svg ${r}>
        <rect x="4.5" y="9.5" width="27" height="17" rx="5.5" stroke="#F3F5F8" stroke-width="1.9"/>
        <path d="M11.5 14.5v7M8 18h7" stroke="#F3F5F8" stroke-width="2" stroke-linecap="round"/>
        <circle cx="22.5" cy="19.5" r="1.9" fill="#F3F5F8"/>
        <circle cx="26.5" cy="16.2" r="1.9" fill="#E05320"/>
        <circle cx="18" cy="14" r="1.1" fill="#525B69"/>
        <circle cx="18" cy="22" r="1.1" fill="#525B69"/>
      </svg>`;case"sys":return`<svg ${r}>
        <circle cx="18" cy="18" r="10.5" stroke="#F3F5F8" stroke-width="1.9"/>
        <circle cx="18" cy="18" r="4.5" stroke="#8E99A8" stroke-width="1.5"/>
        <line x1="18" y1="18" x2="23.5" y2="12.5" stroke="#E05320" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="18" cy="4.8" r="1.2" fill="#525B69"/>
        <circle cx="31.2" cy="18" r="1.2" fill="#525B69"/>
        <circle cx="18" cy="31.2" r="1.2" fill="#525B69"/>
        <circle cx="4.8" cy="18" r="1.2" fill="#525B69"/>
      </svg>`;case"home":default:return`<svg ${r}>
        <rect x="6.5" y="6.5" width="9.5" height="9.5" rx="2" stroke="#F3F5F8" stroke-width="1.8"/>
        <rect x="20" y="6.5" width="9.5" height="9.5" rx="2" stroke="#F3F5F8" stroke-width="1.8"/>
        <rect x="6.5" y="20" width="9.5" height="9.5" rx="2" stroke="#F3F5F8" stroke-width="1.8"/>
        <rect x="20" y="20" width="9.5" height="9.5" rx="2" fill="#E05320"/>
      </svg>`}}const et="lizos-home-css";function Dt(){if(typeof document>"u"||document.getElementById(et))return;const e=document.createElement("style");e.id=et,e.textContent=`
    .lizos-home {
      box-sizing: border-box;
      display: flex;
      flex-direction: row;
      align-items: stretch;
      justify-content: space-between;
      height: 100%;
      min-height: 0;
      width: 100%;
      background: #07080a;
      color: #ffffff;
      overflow: hidden;
    }
    .lizos-home-stage {
      box-sizing: border-box;
      flex: 0 0 78%;
      width: 78%;
      min-width: 0;
      height: 100%;
      min-height: 0;
      display: flex;
      flex-direction: column;
      justify-content: center;
      padding: 6px 8px 8px 6px;
      background: #07080a;
    }
    .lizos-home-hero {
      flex: 1;
      min-height: 0;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      justify-content: center;
      gap: 10px;
      width: 100%;
      padding: 4px 0;
      background: transparent;
      border: 0;
      text-align: left;
      cursor: pointer;
      color: inherit;
    }
    .lizos-home-hero:focus-visible,
    .lizos-home-rail-item:focus-visible {
      outline: 1px solid #e05320;
      outline-offset: -1px;
    }
    .lizos-home-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 56px;
      height: 56px;
      flex-shrink: 0;
    }
    .lizos-home-heading {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 2px;
      min-width: 0;
      max-width: 100%;
    }
    .lizos-home-index {
      font-size: 20px;
      font-weight: 700;
      line-height: 1;
      letter-spacing: 0.04em;
      font-variant-numeric: tabular-nums;
      color: #ffffff;
    }
    .lizos-home-title {
      font-size: 25px;
      font-weight: 700;
      line-height: 1.04;
      letter-spacing: 0.04em;
      color: #ffffff;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
    }
    .lizos-home-telemetry {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 3px 0 0;
      font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
      font-size: 9.5px;
      font-weight: 600;
      letter-spacing: 0.12em;
      line-height: 1.2;
      color: #9aa5b4;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
    }
    .lizos-home-telemetry-pip {
      display: inline-block;
      width: 4px;
      height: 4px;
      border-radius: 1px;
      background: #e05320;
      flex-shrink: 0;
    }
    .lizos-home-rail {
      box-sizing: border-box;
      flex: 0 0 22%;
      width: 22%;
      height: 100%;
      min-height: 0;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: stretch;
      padding: 4px 0;
      background: #07080a;
    }
    .lizos-home-rail-item {
      position: relative;
      flex: 1;
      min-height: 0;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      padding: 0 10px 0 4px;
      background: transparent;
      border: 0;
      font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
      font-size: 13px;
      font-weight: 500;
      line-height: 1;
      letter-spacing: 0.06em;
      font-variant-numeric: tabular-nums;
      color: #525b69;
      cursor: pointer;
      transition: color 100ms ease, box-shadow 100ms ease;
    }
    .lizos-home-rail-item:hover {
      color: #c7d0dc;
    }
    .lizos-home-rail-item[data-active="true"] {
      color: #ffffff;
      font-weight: 700;
      box-shadow: inset -3px 0 0 #e05320;
    }
    @keyframes lizos-home-wake-in {
      from {
        opacity: 0;
        transform: translateY(5px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    .lizos-home[data-waking="true"] .lizos-home-icon {
      animation: lizos-home-wake-in 180ms cubic-bezier(0.22, 1, 0.36, 1) 0ms both;
    }
    .lizos-home[data-waking="true"] .lizos-home-heading {
      animation: lizos-home-wake-in 180ms cubic-bezier(0.22, 1, 0.36, 1) 45ms both;
    }
    .lizos-home[data-waking="true"] .lizos-home-telemetry {
      animation: lizos-home-wake-in 180ms cubic-bezier(0.22, 1, 0.36, 1) 90ms both;
    }
    .lizos-home[data-waking="true"] .lizos-home-rail {
      animation: lizos-home-wake-in 180ms cubic-bezier(0.22, 1, 0.36, 1) 70ms both;
    }
    @media (prefers-reduced-motion: reduce) {
      .lizos-home-rail-item {
        transition: none;
      }
      .lizos-home[data-waking="true"] .lizos-home-icon,
      .lizos-home[data-waking="true"] .lizos-home-heading,
      .lizos-home[data-waking="true"] .lizos-home-telemetry,
      .lizos-home[data-waking="true"] .lizos-home-rail {
        animation: none;
      }
    }
  `,document.head.appendChild(e)}function Ct(){let e=null,o=null,t=0,r=!1,n=null,f=null,u=null,a=null,m=null,p=null,M=null,E=[];const z=[],C=()=>{n!==null&&(window.clearInterval(n),n=null)},I=()=>{if(!e)return;const c=V[t]??V[0];c&&e.bus.emit("home:focus",{appId:c.id,index:t})},v=()=>{!o||Te()||(f!==null&&(window.clearTimeout(f),f=null),delete o.dataset.waking,o.offsetWidth,o.dataset.waking="true",f=window.setTimeout(()=>{f=null,o&&delete o.dataset.waking},300))},A=()=>{if(!e)return;const c=V[t]??V[0];c&&(a&&(a.innerHTML=je(c.id,56)),m&&(m.textContent=c.num),p&&(p.textContent=c.label),E.forEach((g,d)=>{const l=d===t;g.dataset.active=String(l),g.setAttribute("aria-selected",String(l))}))},k=()=>{if(!e)return;const c=V[t]??V[0];if(!c)return;const d=e.getHomeSummary()[c.id]||c.defaultBadge;M&&(M.textContent=d)},S=()=>{!r||!e||typeof window>"u"||n===null&&(n=window.setInterval(()=>{!r||!e||document.hidden||k()},600))},i=(c,g=!0)=>{if(V.length===0)return;t=(c%V.length+V.length)%V.length,A(),k(),g&&I()},y=c=>{if(!e||V.length===0)return;const g=(c%V.length+V.length)%V.length;i(g,!0);const d=V[g];_("latch"),q(.85,"latch"),e.openApp(d.id,{pushHistory:!0})};return{id:"home",mount(c,g){Dt(),e=g,o=c,c.innerHTML="",c.className="lizos-app-view lizos-home",c.removeAttribute("style");const d=V[t]??V[0];c.innerHTML=`
        <div class="lizos-home-stage">
          <button
            type="button"
            class="lizos-home-hero"
            data-home-hero
            aria-label="Launch active module"
          >
            <span class="lizos-home-icon" data-home-icon>${d?je(d.id,56):""}</span>
            <span class="lizos-home-heading">
              <span class="lizos-home-index" data-home-index>${me(d?.num??"01")}</span>
              <span class="lizos-home-title" data-home-title>${me(d?.label??"ARCHIVE")}</span>
            </span>
            <span class="lizos-home-telemetry" data-home-telemetry>
              <span class="lizos-home-telemetry-pip" aria-hidden="true"></span>
              <span data-home-telemetry-text>${me(d?.defaultBadge??"04 CH")}</span>
            </span>
          </button>
        </div>
        <div class="lizos-home-rail" role="listbox" aria-label="Liz Folio 模块索引">
          ${V.map((l,b)=>`
              <button
                type="button"
                role="option"
                class="lizos-home-rail-item"
                data-lizos-home-rail="${b}"
                data-active="${b===t?"true":"false"}"
                aria-selected="${b===t?"true":"false"}"
                aria-label="${me(l.num)} ${me(l.label)}"
              >${me(l.num)}</button>
            `).join("")}
        </div>
      `,u=c.querySelector("[data-home-hero]"),a=c.querySelector("[data-home-icon]"),m=c.querySelector("[data-home-index]"),p=c.querySelector("[data-home-title]"),M=c.querySelector("[data-home-telemetry-text]"),E=[...c.querySelectorAll("[data-lizos-home-rail]")],u?.addEventListener("click",()=>{y(t),e?.focusChassis()},{signal:g.signal}),E.forEach((l,b)=>{l.addEventListener("click",()=>{y(b),e?.focusChassis()},{signal:g.signal})}),z.push(g.stats.subscribe(()=>{r&&k()}),g.pet.subscribe(()=>{r&&k()}),g.vfs.subscribe(()=>{r&&k()}),g.bus.on("proc:change",()=>{r&&k()}),g.bus.on("arcade:score",()=>{r&&k()}),g.bus.on("home:select",({index:l,open:b})=>{b?y(l):(i(l,!0),_("tick"),q(.45,"tick"))}),g.bus.on("home:wake",()=>{v()})),document.addEventListener("visibilitychange",()=>{document.hidden?C():r&&(k(),S())},{signal:g.signal}),A(),k()},onActivate(){r=!0,e&&(e.setModeLabel("MAIN"),e.setDockHint("↑↓ RAIL · 1-6 JUMP · ● OPEN"),e.setSoftAction('<span class="text-[#E05320]">●</span> ENT'),A(),k(),I(),S())},onDeactivate(){r=!1,C()},onDpad(c){return c==="up"||c==="down"?(i(t+(c==="up"?-1:1),!0),_("tick"),q(.45,"tick"),!0):c==="right"?(y(t),!0):(c==="left"&&_("microTick"),!1)},onConfirm(){return y(t),!0},onBack(){return!1},onKeyDown(c){return c.key>="1"&&c.key<="6"?(c.preventDefault(),y(Number(c.key)-1),!0):!1},getOsd(c){return c==="up"||c==="down"?"NAV ↑↓ · 切换模块滚轮":c==="right"||c==="exec"?"ENT / → · 启动当前模块":c==="left"||c==="return"?"BACK · 当前已在主屏 MAIN":c==="focus-term"?"TERM · 一键进入 CLI 终端":c==="menu"?"APP · 打开 Liz Folio 应用抽屉":null},getBadgeText(){return"MAIN"},destroy(){for(r=!1,C(),f!==null&&(window.clearTimeout(f),f=null);z.length>0;)z.pop()?.();o&&(o.innerHTML=""),o=null,e=null,u=null,a=null,m=null,p=null,M=null,E=[]}}}const gt="lizos-vfs-v2",Ge="lizos-hi-tetris",We="lizos-hi-mario",Ft=["archive","lab","arcade","notes","sys"],tt=new Set(["/lab","/arcade","/notes"]),It=new Set(["/sys/pet.json","/sys/stats.json"]),Ot={source:"local",handle:null,lens:"activity",events:1842,streak:44,activeDays:268,uptimeDays:914,publicRepos:4,totalStars:0,followers:0,recentCommits:0,languages:[{name:"TS",pct:48},{name:"RS",pct:22},{name:"MDX",pct:20},{name:"SH",pct:10}],repos:[],updatedAt:0},ie={name:"UNIT-07",level:1,xp:0,xpMax:100,energy:82,mood:"IDLE",sleeping:!1,feedCount:0,lastAction:"BOOT"},Nt=["Liz Folio v3.0 VIRTUAL FILE SYSTEM","================================","/archive/             RO  Site frames, essays, field & exposure","/sys/stats.json       RW  Live code stats & GitHub telemetry snapshot","/arcade/scores.json   RW  High-score registry (tetris/mario)","/notes/               RW  User scratch notes","/sys/pet.json         RW  UNIT-07 persistent companion state","/sys/*                RO  Live hardware nodes (info/volume/theme/fx/uptime)","","TIP: Use ls, cd, cat, write, rm, ps, kill, stats, gh, reboot in TERM."].join(`
`);function Re(e){if(typeof window>"u")return 0;try{const o=window.localStorage.getItem(e),t=Number(o);return Number.isFinite(t)&&t>0?Math.floor(t):0}catch{return 0}}function nt(e,o){if(!(typeof window>"u"))try{const t=Math.max(0,Math.floor(Number.isFinite(o)?o:0));window.localStorage.setItem(e,String(t))}catch{}}function Rt(e){const o=Math.max(0,Math.floor(e)),t=Math.floor(o/3600),r=Math.floor(o%3600/60),n=o%60;return t>0?`${String(t).padStart(2,"0")}:${String(r).padStart(2,"0")}:${String(n).padStart(2,"0")}`:`${String(r).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function ne(e){let o=e.trim();if(!o||o==="~"||o==="/home/liz07")return"/";o.startsWith("~/")&&(o=`/${o.slice(2)}`),o.startsWith("/home/liz07/")&&(o=`/${o.slice(12)}`),o.startsWith("/")||(o=`/${o}`);const t=o.split("/"),r=[];for(const n of t)!n||n==="."||(n===".."?r.pop():r.push(n));return`/${r.join("/")}`}function ot(e){const o=e.lastIndexOf("/");return o<=0?"/":e.slice(0,o)}function Ie(e){if(e==="/")return"/";const o=e.lastIndexOf("/");return o>=0?e.slice(o+1):e}function st(e,o){return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g,"-").replace(/^-+|-+$/g,"")||o}function Pt(e){const o=new Set(["/archive","/archive/selected","/archive/writing","/archive/field"]),t=new Map;(e?.frames&&e.frames.length>0?e.frames:e?[{code:e.selectedCode,title:e.selectedTitle,summary:e.selectedSummary,meta:e.selectedMeta,url:e.selectedUrl,kind:"6×6 FRAME"}]:[]).forEach((a,m)=>{const p=`/archive/selected/${st(a.code,`f0${m+1}`)}.txt`;t.set(p,[`CODE: ${a.code}`,`KIND: ${a.kind}`,`TITLE: ${a.title}`,`META: ${a.meta}`,`URL: ${a.url}`,"",a.summary].join(`
`))}),(e?.essays??[]).forEach((a,m)=>{const p=`/archive/writing/${st(a.code,`e0${m+1}`)}.txt`;t.set(p,[`CODE: ${a.code}`,`TITLE: ${a.title}`,`META: ${a.meta}`,`URL: ${a.url}`,...a.summary?["",a.summary]:[]].join(`
`))}),t.set("/archive/field/daily.txt",[`CODE: ${e?.dailyCode??"D01"}`,`DATE: ${e?.dailyFullDate??e?.dailyDate??"--"}`,`MOOD: ${e?.dailyMood??"CALM"}`,`TITLE: ${e?.dailyTitle??"Field Log"}`].join(`
`));const f=e?.labs&&e.labs.length>0?e.labs.map(a=>`[${a.code}] ${a.title}
${a.meta} · ${a.url}
${a.summary}`).join(`

`):"No lab entries mounted.";t.set("/archive/field/labs.txt",f);const u=e?.projects&&e.projects.length>0?e.projects.map(a=>`[${a.vol} · ${a.status}] ${a.title}
${a.tagline}
URL: ${a.url}`).join(`

`):`[${e?.projectVol??"VOL.01"} · ${e?.projectStatus??"ACTIVE"}] ${e?.projectTitle??"Project"}`;return t.set("/archive/field/projects.txt",u),t.set("/archive/exposure.json",JSON.stringify({coords:e?.coords??"31.23°N 121.47°E",focus:e?.focus??"OPTICS / DESIGN",...e?.exposure??{events:0,streak:0,activeDays:0,uptimeDays:913,records:0}},null,2)),{dirs:o,files:t}}function $t(){const e=Date.now(),o=new Map;return o.set("/sys/stats.json",{content:JSON.stringify(Ot,null,2),mtime:e}),o.set("/sys/pet.json",{content:JSON.stringify(ie,null,2),mtime:e}),o.set("/notes/readme.txt",{content:Nt,mtime:e}),o.set("/arcade/scores.json",{content:JSON.stringify({tetris:Re(Ge),mario:Re(We)},null,2),mtime:e}),o}function _t(){const e=$t();if(typeof window>"u")return{files:e,seeded:!1};try{const o=window.localStorage.getItem(gt);if(!o)return{files:e,seeded:!0};const t=JSON.parse(o);if(t&&t.version===2&&t.files&&typeof t.files=="object"){const r=new Map;for(const[f,u]of Object.entries(t.files)){const a=ne(f);u&&typeof u.content=="string"&&r.set(a,{content:u.content,mtime:typeof u.mtime=="number"?u.mtime:Date.now()})}let n=!1;for(const f of["/sys/stats.json","/sys/pet.json","/arcade/scores.json"])if(!r.has(f)){const u=e.get(f);u&&(r.set(f,u),n=!0)}return{files:r,seeded:n}}}catch{}return{files:e,seeded:!0}}function Ht(e,o={}){const t=o.getBootTimeMs?.()??Date.now(),r=Pt(e),{files:n,seeded:f}=_t(),u=new Set,a=()=>{if(!(typeof window>"u"))try{const d={};n.forEach((b,L)=>{d[L]=b});const l={version:2,files:d};window.localStorage.setItem(gt,JSON.stringify(l))}catch{}};f&&a();const m=d=>{u.forEach(l=>{try{l(d)}catch{}})},p=()=>{const d=n.get("/arcade/scores.json");let l=Re(Ge),b=Re(We);if(d)try{const D=JSON.parse(d.content);typeof D.tetris=="number"&&Number.isFinite(D.tetris)&&(l=Math.max(l,Math.floor(D.tetris))),typeof D.mario=="number"&&Number.isFinite(D.mario)&&(b=Math.max(b,Math.floor(D.mario)))}catch{}const L=JSON.stringify({tetris:l,mario:b},null,2);return(!d||d.content!==L)&&(n.set("/arcade/scores.json",{content:L,mtime:Date.now()}),a()),L},M=d=>{try{const l=JSON.parse(d);typeof l.tetris=="number"&&Number.isFinite(l.tetris)&&nt(Ge,l.tetris),typeof l.mario=="number"&&Number.isFinite(l.mario)&&nt(We,l.mario)}catch{}},E=d=>{const l=o.getVolume?o.getVolume():mt(),b=Math.round(l*100),L=o.getTheme?.()??(typeof document<"u"&&document.documentElement.classList.contains("dark")?"907X DARK":"TP-7 SILVER"),D=o.getFx?.()??ft(),N=pt.find(Z=>Z.id===D||Z.label===D)?.label??D.toUpperCase(),B=o.getUptimeDays?.()??e?.exposure.uptimeDays??913,W=Math.max(0,Math.floor((Date.now()-t)/1e3));switch(d){case"/sys/info":return["OS: Liz Folio v2.0 (MICROKERNEL)","HOST: Liz Folio CNC HANDHELD",`CHASSIS: ${L}`,`COORDS: ${e?.coords??"31.23°N 121.47°E"}`,`FOCUS: ${e?.focus??"OPTICS / DESIGN"}`].join(`
`);case"/sys/volume":return b>0?`${b}% (ON)`:"0% (MUTE)";case"/sys/theme":return L;case"/sys/fx":return N;case"/sys/uptime":return`SITE ${B}D · SESSION ${Rt(W)}`;default:return null}},z=["/sys/info","/sys/volume","/sys/theme","/sys/fx","/sys/uptime"],C=d=>{if(It.has(d))return!0;for(const l of tt)if(d.startsWith(`${l}/`))return!0;return!1},I=d=>{if(d==="/"||d==="/sys"||tt.has(d)||r.dirs.has(d))return!0;if(C(d)&&!n.has(d)){const l=`${d}/`;for(const b of n.keys())if(b.startsWith(l))return!0}return!1},v=(d,l)=>{const b=l.trim();if(!b)return ne(d||"/");if(b==="~"||b.startsWith("~/")||b.startsWith("/"))return ne(b);const L=ne(d||"/");return ne(L==="/"?`/${b}`:`${L}/${b}`)},A=d=>{const l=ne(d);return l==="/arcade/scores.json"?p():r.files.has(l)?r.files.get(l)??null:n.has(l)?n.get(l)?.content??null:l.startsWith("/sys/")?E(l):null},k=d=>{const l=ne(d);if(I(l)){const b=l==="/"||l==="/sys"||l.startsWith("/archive");return{name:Ie(l),path:l,kind:"dir",readonly:b,size:0}}if(r.files.has(l)){const b=r.files.get(l)??"";return{name:Ie(l),path:l,kind:"file",readonly:!0,size:b.length,mime:l.endsWith(".json")?"application/json":"text/plain"}}if(n.has(l)){const b=l==="/arcade/scores.json"?p():n.get(l).content,L=n.get(l);return{name:Ie(l),path:l,kind:"file",readonly:!1,size:b.length,mime:l.endsWith(".json")?"application/json":"text/plain",mtime:L.mtime}}if(l.startsWith("/sys/")){const b=E(l);return b===null?null:{name:Ie(l),path:l,kind:"file",readonly:!0,size:b.length,mime:"text/plain"}}return null},S=d=>{const l=ne(d);if(l==="/")return Ft.map(N=>k(`/${N}`)).filter(Boolean);const b=k(l);if(!b)return[];if(b.kind==="file")return[b];const L=new Map,D=N=>{if(L.has(N))return;const B=k(N);B&&L.set(N,B)};if(l==="/sys")z.forEach(D),n.has("/sys/stats.json")&&D("/sys/stats.json"),n.has("/sys/pet.json")&&D("/sys/pet.json");else if(l.startsWith("/archive")){for(const N of r.dirs)ot(N)===l&&D(N);for(const N of r.files.keys())ot(N)===l&&D(N)}else{const N=`${l}/`;for(const B of n.keys()){if(!B.startsWith(N))continue;const W=B.slice(N.length),Z=W.indexOf("/"),K=Z>=0?`${l}/${W.slice(0,Z)}`:B;D(K)}}return[...L.values()].sort((N,B)=>N.kind!==B.kind?N.kind==="dir"?-1:1:N.name.localeCompare(B.name))},i=(d,l)=>{const b=ne(d);return!C(b)||I(b)?!1:(n.set(b,{content:l,mtime:Date.now()}),b==="/arcade/scores.json"&&M(l),a(),m(b),!0)};return{resolve:v,stat:k,ls:S,read:A,write:i,append:(d,l)=>{const b=ne(d);if(!C(b)||I(b))return!1;const L=n.get(b)?.content??"",D=L?`${L.endsWith(`
`)?L:`${L}
`}${l}`:l;return i(b,D)},rm:d=>{const l=ne(d);return!C(l)||!n.has(l)?!1:(n.delete(l),a(),m(l),!0)},subscribe:d=>(u.add(d),()=>{u.delete(d)})}}const rt="/sys/pet.json",Bt=new Set(["IDLE","HAPPY","GROOVE","SLEEP","FOCUSED"]),Ut=2e4,jt=3e3;function it(e){return 100+Math.max(0,e-1)*50}function at(e){return Number.isFinite(e)?Math.min(100,Math.max(0,Math.round(e))):82}function Gt(e,o,t){let r={name:ie.name,level:ie.level,xp:ie.xp,xpMax:ie.xpMax,energy:ie.energy,mood:ie.mood,sleeping:ie.sleeping,feedCount:ie.feedCount,lastAction:ie.lastAction};const n=e.read(rt);if(n)try{const i=JSON.parse(n),y=typeof i.level=="number"&&Number.isFinite(i.level)&&i.level>=1?Math.floor(i.level):1,c=typeof i.xpMax=="number"&&Number.isFinite(i.xpMax)&&i.xpMax>=50?Math.floor(i.xpMax):it(y),g=typeof i.xp=="number"&&Number.isFinite(i.xp)&&i.xp>=0?Math.floor(i.xp)%c:0,d=!!i.sleeping,l=d?"SLEEP":i.mood&&Bt.has(i.mood)?i.mood:"IDLE";r={name:typeof i.name=="string"&&i.name.trim()?i.name.trim():"UNIT-07",level:y,xp:g,xpMax:c,energy:typeof i.energy=="number"?at(i.energy):82,mood:l,sleeping:d,feedCount:typeof i.feedCount=="number"&&Number.isFinite(i.feedCount)?Math.max(0,Math.floor(i.feedCount)):0,lastAction:typeof i.lastAction=="string"&&i.lastAction.trim()?i.lastAction.trim():"BOOT"}}catch{}let f=!1,u=null,a=null;const m=new Set,p=()=>{u!==null&&(window.clearTimeout(u),u=null)},M=()=>({...r}),E=()=>{e.write(rt,JSON.stringify(r,null,2));const i=M();o.emit("pet:state",i),m.forEach(y=>{try{y(i)}catch{}})},z=()=>{typeof window>"u"||f||(p(),u=window.setTimeout(()=>{u=null,!(f||r.sleeping)&&r.mood!=="IDLE"&&(r.mood="IDLE",E())},jt))},C=(i,y="XP")=>{if(f)return M();const c=Math.max(0,Math.floor(Number.isFinite(i)?i:0));r.xp+=c;let g=!1;for(;r.xp>=r.xpMax;)r.xp-=r.xpMax,r.level+=1,r.xpMax=it(r.level),g=!0;return r.lastAction=y,E(),g&&o.toast(`UNIT-07 LVL ${r.level}`,"accent"),M()},I=()=>f?M():(r.sleeping=!1,r.energy=at(r.energy+22),r.feedCount+=1,r.mood="HAPPY",z(),C(15,"FEED")),v=()=>f?M():(r.sleeping=!1,r.mood="HAPPY",z(),C(10,"PING")),A=()=>(f||(p(),r.sleeping=!r.sleeping,r.mood=r.sleeping?"SLEEP":"IDLE",r.lastAction=r.sleeping?"SLEEP":"WAKE",E()),M()),k=o.on("term:cmd",()=>{f||(r.sleeping||(r.mood="FOCUSED",z()),C(5,"TERM"))}),S=o.on("arcade:score",i=>{if(f)return;const y=i&&typeof i.points=="number"&&Number.isFinite(i.points)?i.points:0,c=Math.max(5,Math.floor(y/10));r.sleeping||(r.mood="GROOVE",z()),C(c,"ARCADE")});return typeof window<"u"&&(a=window.setInterval(()=>{if(f)return;const i=r.energy;r.sleeping?r.energy=Math.min(100,r.energy+2):r.energy=Math.max(10,r.energy-1),r.energy!==i&&E()},Ut)),{getState:M,feed:I,ping:v,toggleSleep:A,addXp:C,subscribe(i){return f?()=>{}:(m.add(i),i(M()),()=>{m.delete(i)})},destroy(){f||(f=!0,p(),a!==null&&(window.clearInterval(a),a=null),k(),S(),m.clear())}}}const Wt="/sys/stats.json",De="lizos-gh-user",Pe="lizos-gh-cache-v1",Yt=900*1e3,Vt=6e3,qt=/^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/,Ce=["activity","languages","repos"],Ye=[{name:"TS",pct:48},{name:"RS",pct:22},{name:"MDX",pct:20},{name:"SH",pct:10}],Kt=[118,134,152,128,166,149,138,174,162,189,214,198],He=[{name:"Liz Folio // WEB",desc:"TP-7 × 907X modular console & archive",lang:"TS",stars:0,url:"/projects",status:"ACTIVE"},{name:"Liz Folio KERNEL",desc:"Deterministic VFS, bus & OLED apps",lang:"TS",stars:0,url:"/lab",status:"CORE"},{name:"AUDIO SYNTH",desc:"Zero-beep physical foley engine",lang:"TS",stars:0,url:"/lab",status:"ONLINE"},{name:"SIGNAL TOKENS",desc:"Anodized silver & matte obsidian CSS",lang:"MDX",stars:0,url:"/writing",status:"SPEC"}];function Ne(e){if(!e)return"";let o=e.trim();return o=o.replace(/^https?:\/\/(?:www\.)?github\.com\//i,""),o=o.replace(/^@+/,""),o=o.split(/[/?#]/)[0]?.trim()??"",o}function Ve(e){return qt.test(e)}function Je(e,o=!0){if(typeof e!="string"||/[\s\\]/.test(e))return!1;if(e.startsWith("/"))return o&&!e.startsWith("//");if(!/^https?:\/\/[^/]/i.test(e))return!1;try{const{protocol:t}=new URL(e);return t==="https:"||t==="http:"}catch{return!1}}function qe(e){const o=e.trim();if(!o)return"CODE";const t=o.toUpperCase(),r={TYPESCRIPT:"TS",JAVASCRIPT:"JS",RUST:"RS",PYTHON:"PY",SHELL:"SH",BASH:"SH",ZSH:"SH","MDX / CSS":"MDX",MARKDOWN:"MD",ASTRO:"ASTRO",GO:"GO",GOLANG:"GO","C++":"CPP","C#":"CS",SVELTE:"SVELTE",HTML:"HTML",CSS:"CSS",SCSS:"SCSS",VUE:"VUE",LUA:"LUA",ZIG:"ZIG",SWIFT:"SWIFT",KOTLIN:"KT"};return r[t]?r[t]:t.length>6?t.slice(0,6):t}function Xt(e=24){const o=[],t=[{center:4.5,width:2.4,amp:.52},{center:12,width:2.6,amp:.56},{center:19.5,width:3.1,amp:.72}];for(let r=0;r<e;r++){let n=0;for(const a of t){const m=(r-a.center)/a.width;n+=a.amp*Math.exp(-.5*m*m)}const f=.24+.12*Math.sin(r/e*Math.PI*2-.5),u=[];for(let a=0;a<7;a++){const p=a===0||a===6?-.2:a===2||a===3?.08:.02,M=.12*Math.sin(r*.85+a*1.1)+.08*Math.cos(r*1.35-a*.9),E=f+n+p+M;E<.36?u.push(0):E<.54?u.push(1):E<.72?u.push(2):E<.88?u.push(3):u.push(4)}o.push(u)}return o}function yt(e){if(!Array.isArray(e)||e.length===0)return Xt(24);const t=e.slice(-24).map(r=>{if(!Array.isArray(r))return[0,0,0,0,0,0,0];const n=[];for(let f=0;f<7;f++){const u=Number(r[f]??0);n.push(Number.isFinite(u)?Math.max(0,Math.min(4,Math.round(u))):0)}return n});for(;t.length<24;)t.unshift([0,0,0,0,0,0,0]);return t}function bt(e){return!Array.isArray(e)||e.length<12?[...Kt]:e.slice(-13).map(o=>{const t=Number(o);return Number.isFinite(t)&&t>=0?Math.round(t):0})}function wt(e){if(!Array.isArray(e)||e.length===0)return Ye.map(t=>({...t}));const o=e.filter(t=>t&&typeof t.name=="string"&&Number.isFinite(t.pct)&&t.pct>0).slice(0,4).map(t=>({name:qe(t.name),pct:Math.max(1,Math.round(t.pct))}));return o.length===0?Ye.map(t=>({...t})):o}function vt(e){const o=e?.projects??[];if(o.length===0)return He.map(r=>({...r}));const t=o.slice(0,4).map((r,n)=>({name:r.title,desc:r.tagline||r.vol,lang:n===0?"TS":n===1?"RS":"MDX",stars:0,url:Je(r.url)?r.url:"/projects",status:r.status||"ACTIVE"}));for(;t.length<4&&He[t.length];)t.push({...He[t.length]});return t}function Oe(e,o="activity"){const t=e?.exposure,r=Ne(t?.githubHandle),n=Ve(r)?r:"",f=vt(e);return{source:"local",syncing:!1,error:null,handle:n,lens:o,events:typeof t?.events=="number"&&t.events>0?Math.round(t.events):1842,streak:typeof t?.streak=="number"&&t.streak>0?Math.round(t.streak):44,activeDays:typeof t?.activeDays=="number"&&t.activeDays>0?Math.round(t.activeDays):268,uptimeDays:typeof t?.uptimeDays=="number"&&t.uptimeDays>0?Math.round(t.uptimeDays):914,publicRepos:f.length,totalStars:0,followers:0,recentCommits:0,languages:wt(t?.languages),monthlyActivity:bt(t?.monthlyActivity),recentWeeks:yt(t?.recentWeeks),repos:f,updatedAt:Date.now()}}function Ke(e){if(typeof window>"u")return null;try{return window.localStorage.getItem(e)}catch{return null}}function Be(e,o){if(!(typeof window>"u"))try{window.localStorage.setItem(e,o)}catch{}}function Xe(e){if(!(typeof window>"u"))try{window.localStorage.removeItem(e)}catch{}}function Jt(e){if(!Array.isArray(e))return null;const o=[];for(const t of e){if(!t||typeof t!="object")return null;const{name:r,desc:n,lang:f,language:u,stars:a,url:m,status:p}=t;if(typeof r!="string"||!r.trim()||typeof n!="string"||!Je(m,!1)||typeof a!="number"||!Number.isFinite(a)||f!=null&&typeof f!="string"||u!=null&&typeof u!="string"||p!==void 0&&typeof p!="string")return null;o.length<4&&o.push({name:r.trim(),desc:n,lang:f?.trim()||u?.trim()||"CODE",stars:a,url:m,status:p})}return o}function lt(e){if(!e)return null;const o=Ke(Pe);if(o===null)return null;try{const t=JSON.parse(o);if(typeof t?.handle=="string"&&t.handle.toLowerCase()!==e.toLowerCase())return null;const r=Jt(t?.repos),n=Date.now();if(typeof t?.handle=="string"&&typeof t.updatedAt=="number"&&t.updatedAt<=n&&n-t.updatedAt<Yt&&r&&Array.isArray(t.languages))return{handle:t.handle,updatedAt:t.updatedAt,publicRepos:Number(t.publicRepos)||0,totalStars:Number(t.totalStars)||0,followers:Number(t.followers)||0,recentCommits:Number(t.recentCommits)||0,events:Number(t.events)||0,languages:wt(t.languages),monthlyActivity:bt(t.monthlyActivity),recentWeeks:yt(t.recentWeeks),repos:r}}catch{}return Xe(Pe),null}function Zt(e,o,t,r){const n=o.login?.trim()||e,f=Math.max(0,Math.round(Number(o.public_repos)||t.length||0)),u=Math.max(0,Math.round(Number(o.followers)||0));let a=0;const m=new Map;for(const y of t){const c=Math.max(0,Math.round(Number(y.stargazers_count)||0));if(a+=c,typeof y.language=="string"&&y.language.trim()){const g=qe(y.language);m.set(g,(m.get(g)??0)+(y.fork?1:2))}}let p;if(m.size===0)p=Ye.map(y=>({...y}));else{const y=[...m.entries()].sort((d,l)=>l[1]-d[1]).slice(0,4),c=y.reduce((d,[,l])=>d+l,0)||1;p=y.map(([d,l])=>({name:d,pct:Math.max(1,Math.round(l/c*100))}));const g=p.reduce((d,l)=>d+l.pct,0);p[0]&&g!==100&&(p[0].pct=Math.max(1,p[0].pct+(100-g)))}const M=[...t].sort((y,c)=>{const g=(Number(c.stargazers_count)||0)-(Number(y.stargazers_count)||0);return g!==0?g:String(c.pushed_at||"").localeCompare(String(y.pushed_at||""))}).slice(0,4).map(y=>({name:typeof y.name=="string"&&y.name.trim()?y.name.trim():"repo",desc:(y.description||"GitHub repository").trim(),lang:y.language?qe(y.language):"CODE",stars:Math.max(0,Math.round(Number(y.stargazers_count)||0)),url:Je(y.html_url,!1)?y.html_url:`https://github.com/${encodeURIComponent(n)}`}));let E=0;const z=Date.now(),C=864e5,I=Array.from({length:24},()=>[0,0,0,0,0,0,0]),v=new Array(12).fill(0),A=new Date(z),k=A.getUTCFullYear(),S=A.getUTCMonth();for(const y of r){let c=1;if(y.type==="PushEvent"){const g=typeof y.payload?.size=="number"&&y.payload.size>0?y.payload.size:Array.isArray(y.payload?.commits)?y.payload.commits.length:1;E+=Math.max(1,Math.round(g)),c=Math.min(4,Math.max(1,Math.ceil(g/2)))}if(y.created_at){const g=Date.parse(y.created_at);if(Number.isFinite(g)){const d=Math.max(0,Math.floor((z-g)/C));if(d<168){const D=23-Math.floor(d/7),N=new Date(g).getUTCDay(),B=I[D];B&&B[N]!==void 0&&(B[N]=Math.min(4,B[N]+c))}const l=new Date(g),b=(k-l.getUTCFullYear())*12+(S-l.getUTCMonth());b>=0&&b<12&&(v[11-b]+=c)}}}for(const y of t){if(!y.pushed_at)continue;const c=Date.parse(y.pushed_at);if(!Number.isFinite(c))continue;const g=new Date(c),d=(k-g.getUTCFullYear())*12+(S-g.getUTCMonth());d>=0&&d<12&&(v[11-d]+=2)}const i=Math.max(r.length,E+r.length);return{handle:n,updatedAt:z,publicRepos:f,totalStars:a,followers:u,recentCommits:E,events:i,languages:p,monthlyActivity:v,recentWeeks:I,repos:M}}function ct(e){return{...e,languages:e.languages.map(o=>({...o})),monthlyActivity:[...e.monthlyActivity],recentWeeks:e.recentWeeks.map(o=>[...o]),repos:e.repos.map(o=>({...o}))}}function Qt(e,o,t,r){let n=Oe(t,"activity"),f=!1,u=null,a=0;const m=new Set,p=Ke(De),M=Ne(p??void 0);if(Ve(M)){n.handle=M;const i=lt(M);i&&(n={...n,source:"github",syncing:!1,error:null,handle:i.handle,events:i.events,publicRepos:i.publicRepos,totalStars:i.totalStars,followers:i.followers,recentCommits:i.recentCommits,languages:i.languages,monthlyActivity:i.monthlyActivity,recentWeeks:i.recentWeeks,repos:i.repos.length>0?i.repos:n.repos,updatedAt:i.updatedAt})}const E=()=>{if(f)return;const i={source:n.source,handle:n.handle||null,lens:n.lens,events:n.events,streak:n.streak,activeDays:n.activeDays,uptimeDays:n.uptimeDays,publicRepos:n.publicRepos,totalStars:n.totalStars,followers:n.followers,recentCommits:n.recentCommits,languages:n.languages,repos:n.repos,updatedAt:n.updatedAt};e.write(Wt,JSON.stringify(i,null,2))},z=()=>{if(f)return;E();const i=ct(n);o.emit("stats:state",i),m.forEach(y=>{try{y(i)}catch{}})};E();const C=()=>ct(n),I=i=>{f||!Ce.includes(i)||n.lens===i||(n.lens=i,z())},v=i=>{if(f)return n.lens;const y=Ce.indexOf(n.lens),c=y>=0?y:0,g=i>=0?1:-1,d=Ce[(c+g+Ce.length)%Ce.length]??"activity";return d!==n.lens&&(n.lens=d,z()),n.lens},A=()=>{f||(a+=1,u?.abort(),u=null,Xe(De),Xe(Pe),n=Oe(t,n.lens),n.handle="",z())},k=i=>{n={...n,source:"github",syncing:!1,error:null,handle:i.handle,events:i.events,publicRepos:i.publicRepos,totalStars:i.totalStars,followers:i.followers,recentCommits:i.recentCommits,languages:i.languages,monthlyActivity:i.monthlyActivity,recentWeeks:i.recentWeeks,repos:i.repos.length>0?i.repos:vt(t),updatedAt:i.updatedAt}};return{getState:C,setLens:I,cycleLens:v,syncGithub:async i=>{if(f)return C();const y=Ne(i!==void 0?i:n.handle||Ke(De)||t?.exposure.githubHandle);if(!Ve(y))return n.syncing=!1,n.error=i!==void 0?"INVALID HANDLE":"NO HANDLE",z(),o.toast(i!==void 0?"GH: INVALID HANDLE":"SET GH: gh <user>","info"),C();const c=lt(y);if(c)return Be(De,c.handle),k(c),z(),o.toast(`GH @${c.handle} (CACHED)`,"accent"),C();a+=1;const g=a;u?.abort();const d=new AbortController;u=d;let l=null;typeof window<"u"&&(l=window.setTimeout(()=>{d.abort()},Vt)),n.syncing=!0,n.error=null,z();try{const b=encodeURIComponent(y),L={Accept:"application/vnd.github+json"},[D,N,B]=await Promise.all([fetch(`https://api.github.com/users/${b}`,{headers:L,signal:d.signal}),fetch(`https://api.github.com/users/${b}/repos?sort=updated&per_page=12`,{headers:L,signal:d.signal}),fetch(`https://api.github.com/users/${b}/events/public?per_page=30`,{headers:L,signal:d.signal})]);if(f||g!==a)return C();if(!D.ok){const H=D.status===404?"GH 404 NOT FOUND":D.status===403?"GH RATE LIMIT":`GH HTTP ${D.status}`;return n={...Oe(t,n.lens),handle:y,syncing:!1,error:H},z(),o.toast(H,"info"),C()}const W=await D.json(),Z=N.ok?await N.json():[],K=B.ok?await B.json():[];if(f||g!==a)return C();const X=Zt(y,W,Array.isArray(Z)?Z:[],Array.isArray(K)?K:[]);return Be(De,X.handle),Be(Pe,JSON.stringify(X)),k(X),z(),o.toast(`GH @${X.handle} SYNCED`,"accent"),C()}catch{return f||g!==a||(n={...Oe(t,n.lens),handle:y,syncing:!1,error:"OFFLINE · LOCAL"},z(),o.toast("GH OFFLINE · LOCAL","info")),C()}finally{l!==null&&typeof window<"u"&&window.clearTimeout(l),u===d&&(u=null)}},resetLocal:A,subscribe(i){return f?()=>{}:(m.add(i),i(C()),()=>{m.delete(i)})},destroy(){f||(f=!0,a+=1,u?.abort(),u=null,m.clear())}}}const en="lizos-hi-tetris",tn="lizos-hi-mario",nn="/arcade/scores.json";function on(e){let o=0,t=0;const r=e.read(nn);if(r)try{const n=JSON.parse(r);typeof n.tetris=="number"&&Number.isFinite(n.tetris)&&(o=Math.max(0,Math.floor(n.tetris))),typeof n.mario=="number"&&Number.isFinite(n.mario)&&(t=Math.max(0,Math.floor(n.mario)))}catch{}if(typeof window<"u")try{const n=Number(window.localStorage.getItem(en)||0),f=Number(window.localStorage.getItem(tn)||0);Number.isFinite(n)&&n>o&&(o=Math.floor(n)),Number.isFinite(f)&&f>t&&(t=Math.floor(f))}catch{}return{hiTetris:o,hiMario:t}}const sn=1400;function rn(){const e=new Map,o=new Set;let t=null,r=0,n=null,f=!1;const u=()=>{n!==null&&(window.clearTimeout(n),n=null)},a=()=>{o.forEach(v=>{try{v(t)}catch{}})},m=()=>{u(),t!==null&&(t=null,a())};function p(v,A){if(f)return()=>{};let k=e.get(v);k||(k=new Set,e.set(v,k));const S=A;return k.add(S),()=>{const i=e.get(v);i&&(i.delete(S),i.size===0&&e.delete(v))}}function M(v,A){if(f)return;const k=e.get(v);!k||k.size===0||[...k].forEach(S=>{try{S(A)}catch{}})}function E(v,A="info",k=sn){if(f)return;const S=v.trim();if(!S)return;u(),r+=1;const i=Math.max(400,Math.min(8e3,k));if(t={id:r,message:S,tone:A,durationMs:i},a(),typeof window<"u"){const y=r;n=window.setTimeout(()=>{n=null,!f&&t?.id===y&&(t=null,a())},i)}}function z(){return t}function C(v){return f?()=>{}:(o.add(v),v(t),()=>{o.delete(v)})}function I(){f||(f=!0,u(),t=null,e.clear(),o.clear())}return{on:p,emit:M,toast:E,clearToast:m,getToast:z,subscribeToast:C,destroy:I}}function an(e){let o=e.initialApp??"home";const t=new Map,r=new Set;let n=e.stats.getState(),f=e.pet.getState();const u=()=>{const v=e.getTapeState(),A=n.syncing||n.source==="github"?"RUNNING":"IDLE",k=n.syncing?"SYNCING GH":n.source==="github"&&n.handle?`@${n.handle} ${n.publicRepos}R`:`LOCAL ${n.events}E`;return[{pid:1,name:"init",kind:"daemon",state:"RUNNING",detail:"Liz Folio v3.0",killable:!1},{pid:2,name:"tape-audio",kind:"daemon",state:v.playing?"RUNNING":"IDLE",detail:`${v.track.code} ${v.playing?"PLAY":"IDLE"}`,killable:!0},{pid:3,name:"stats-daemon",kind:"daemon",state:A,detail:k,killable:!0},{pid:4,name:"pet-daemon",kind:"daemon",state:"RUNNING",detail:`L${f.level} ${f.mood}`,killable:!0},{pid:5,name:`fg-${o}`,kind:"app",state:"RUNNING",detail:o.toUpperCase(),killable:!1}]},a=()=>{const v=u();r.forEach(A=>{try{A(v)}catch{}})},m=e.stats.subscribe(v=>{n=v,a()}),p=e.pet.subscribe(v=>{f=v,a()}),M=e.subscribeTape?e.subscribeTape(()=>a()):null,E=v=>String(v).trim().toLowerCase(),z=v=>{const A=E(v);if(!A)return null;if(/^\d+$/.test(A)){const k=Number(A);return k>=1&&k<=5?k:null}return A==="init"?1:A==="tape-audio"||A==="tape"?2:A==="stats-daemon"||A==="stats"||A==="gh"?3:A==="pet-daemon"||A==="pet"||A==="unit-07"?4:A===`fg-${o}`||A==="fg"?5:null};return{list:u,setForeground(v){o!==v&&(o=v,a())},registerKillHandler:(v,A)=>{const k=z(v),S=k!==null?`pid:${k}`:`name:${E(v)}`;return t.set(S,A),()=>{t.get(S)===A&&t.delete(S)}},kill:v=>{const A=z(v),k=u(),S=A!==null?k.find(c=>c.pid===A):void 0;if(!S)return{ok:!1,msg:`ESRCH: no process matching '${String(v)}'`};if(!S.killable)return{ok:!1,msg:`EPERM: PID ${S.pid} (${S.name}) protected`};const i=t.get(`pid:${S.pid}`)??t.get(`name:${S.name.toLowerCase()}`);return i?i()===!1?{ok:!1,msg:`SIGKILL aborted for ${S.name}`}:(a(),{ok:!0,msg:`KILLED PID ${S.pid} (${S.name})`}):{ok:!1,msg:`ENOSYS: no handler for PID ${S.pid} (${S.name})`}},subscribe(v){return r.add(v),v(u()),()=>{r.delete(v)}},notify:a,destroy(){m(),p(),M?.(),t.clear(),r.clear()}}}const dt="lizos-boot-css",Et="lizos-boot-played";function ln(){if(typeof document>"u"||document.getElementById(dt))return;const e=document.createElement("style");e.id=dt,e.textContent=`
    .lizos-boot-overlay {
      position: absolute;
      inset: 0;
      z-index: 40;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 16px 14px;
      background: #07080A;
      color: #F5F7FA;
      font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
      font-variant-numeric: tabular-nums;
      cursor: pointer;
      user-select: none;
      opacity: 1;
      transition: opacity 280ms cubic-bezier(0.22, 1, 0.36, 1), transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
    }
    .lizos-boot-overlay[hidden] {
      display: none !important;
    }
    .lizos-boot-overlay[data-stage="exit"] {
      opacity: 0;
      transform: scale(1.02);
      pointer-events: none;
    }
    .lizos-boot-beam {
      position: absolute;
      left: 12%;
      right: 12%;
      top: 50%;
      height: 1px;
      background: linear-gradient(90deg, transparent 0%, #F5F7FA 25%, #E05320 50%, #F5F7FA 75%, transparent 100%);
      transform: translateY(-50%) scaleX(0);
      opacity: 0.9;
      transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease;
    }
    .lizos-boot-overlay[data-stage="beam"] .lizos-boot-beam {
      transform: translateY(-50%) scaleX(1);
    }
    .lizos-boot-overlay[data-stage="mount"] .lizos-boot-beam,
    .lizos-boot-overlay[data-stage="exit"] .lizos-boot-beam {
      transform: translateY(-50%) scaleX(1);
      opacity: 0;
    }
    .lizos-boot-frame {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 10px;
      width: 100%;
      max-width: 196px;
      padding: 14px 12px;
    }
    .lizos-boot-bracket {
      position: absolute;
      width: 8px;
      height: 8px;
      border-color: #8E99A8;
      border-style: solid;
      border-width: 0;
      opacity: 0;
      transform: scale(1.35);
      transition: opacity 200ms ease, transform 240ms cubic-bezier(0.22, 1, 0.36, 1), border-color 200ms ease;
    }
    .lizos-boot-bracket--tl { top: 0; left: 0; border-top-width: 1.5px; border-left-width: 1.5px; }
    .lizos-boot-bracket--tr { top: 0; right: 0; border-top-width: 1.5px; border-right-width: 1.5px; }
    .lizos-boot-bracket--bl { bottom: 0; left: 0; border-bottom-width: 1.5px; border-left-width: 1.5px; }
    .lizos-boot-bracket--br { bottom: 0; right: 0; border-bottom-width: 1.5px; border-right-width: 1.5px; }
    .lizos-boot-overlay[data-stage="beam"] .lizos-boot-bracket,
    .lizos-boot-overlay[data-stage="mount"] .lizos-boot-bracket,
    .lizos-boot-overlay[data-stage="exit"] .lizos-boot-bracket {
      opacity: 1;
      transform: scale(1);
    }
    .lizos-boot-overlay[data-stage="mount"] .lizos-boot-bracket {
      border-color: #E05320;
    }
    .lizos-boot-mark {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      font-size: 16px;
      font-weight: 700;
      letter-spacing: 0.16em;
      color: #FFFFFF;
      opacity: 0;
      transform: translateY(2px);
      transition: opacity 220ms ease 60ms, transform 220ms ease 60ms;
    }
    .lizos-boot-overlay[data-stage="beam"] .lizos-boot-mark,
    .lizos-boot-overlay[data-stage="mount"] .lizos-boot-mark,
    .lizos-boot-overlay[data-stage="exit"] .lizos-boot-mark {
      opacity: 1;
      transform: translateY(0);
    }
    .lizos-boot-dot {
      width: 6px;
      height: 6px;
      border-radius: 999px;
      background: #E05320;
      box-shadow: 0 0 8px #E05320;
      animation: lizos-boot-pulse 640ms ease-in-out infinite alternate;
    }
    .lizos-boot-logs {
      display: flex;
      flex-direction: column;
      gap: 3px;
      width: 100%;
      min-height: 36px;
      font-size: 8px;
      line-height: 1.25;
      letter-spacing: 0.05em;
      color: #8E99A8;
    }
    .lizos-boot-log {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      white-space: nowrap;
      opacity: 0;
      transform: translateY(2px);
      transition: opacity 140ms ease, transform 140ms ease;
    }
    .lizos-boot-log[data-visible="true"] {
      opacity: 1;
      transform: translateY(0);
    }
    .lizos-boot-status {
      color: #F5F7FA;
      font-weight: 700;
    }
    .lizos-boot-log[data-ready="true"] .lizos-boot-status {
      color: #E05320;
    }
    .lizos-boot-bar {
      width: 100%;
      height: 2px;
      border-radius: 999px;
      background: #14171D;
      overflow: hidden;
    }
    .lizos-boot-fill {
      display: block;
      width: 0%;
      height: 100%;
      background: #E05320;
      transition: width 580ms cubic-bezier(0.22, 1, 0.36, 1);
    }
    .lizos-boot-overlay[data-stage="mount"] .lizos-boot-fill,
    .lizos-boot-overlay[data-stage="exit"] .lizos-boot-fill {
      width: 100%;
    }
    @keyframes lizos-boot-pulse {
      from { opacity: 0.45; transform: scale(0.85); }
      to { opacity: 1; transform: scale(1.1); }
    }
    @media (prefers-reduced-motion: reduce) {
      .lizos-boot-overlay,
      .lizos-boot-beam,
      .lizos-boot-bracket,
      .lizos-boot-mark,
      .lizos-boot-log,
      .lizos-boot-fill {
        transition: none;
        animation: none;
      }
      .lizos-boot-dot {
        animation: none;
      }
    }
  `,document.head.appendChild(e)}function cn(){if(typeof window>"u")return!1;try{return window.sessionStorage.getItem(Et)==="1"}catch{return!1}}function dn(){if(!(typeof window>"u"))try{window.sessionStorage.setItem(Et,"1")}catch{}}function un(e,o={}){let t=!1,r=!1,n=!1;const f=new Set,u=new AbortController,a=()=>{if(typeof window>"u"){f.clear();return}f.forEach(I=>window.clearTimeout(I)),f.clear()},m=()=>{e&&(e.hidden=!0,e.style.pointerEvents="none",e.dataset.active="false",e.setAttribute("aria-hidden","true"))},p=()=>{n||r||(n=!0,o.onReveal?.())},M=()=>{a(),t=!1,m(),p(),r||o.onComplete?.()};e&&(ln(),e.classList.add("lizos-boot-overlay"),e.innerHTML=`
      <span class="lizos-boot-beam" aria-hidden="true"></span>
      <div class="lizos-boot-frame">
        <span class="lizos-boot-bracket lizos-boot-bracket--tl" aria-hidden="true"></span>
        <span class="lizos-boot-bracket lizos-boot-bracket--tr" aria-hidden="true"></span>
        <span class="lizos-boot-bracket lizos-boot-bracket--bl" aria-hidden="true"></span>
        <span class="lizos-boot-bracket lizos-boot-bracket--br" aria-hidden="true"></span>
        <div class="lizos-boot-mark">
          <span class="lizos-boot-dot" aria-hidden="true"></span>
          <span>Liz Folio</span>
        </div>
        <div class="lizos-boot-logs">
          <div class="lizos-boot-log" data-boot-line="0" data-visible="false">
            <span>MOUNT /archive</span>
            <span class="lizos-boot-status">[ OK ]</span>
          </div>
          <div class="lizos-boot-log" data-boot-line="1" data-visible="false">
            <span>SYNC  /sys/stats</span>
            <span class="lizos-boot-status">[ OK ]</span>
          </div>
          <div class="lizos-boot-log" data-boot-line="2" data-visible="false" data-ready="true">
            <span>WAKE  UNIT-07</span>
            <span class="lizos-boot-status">[ RDY ]</span>
          </div>
        </div>
        <div class="lizos-boot-bar" aria-hidden="true">
          <span class="lizos-boot-fill"></span>
        </div>
      </div>
    `,e.addEventListener("click",()=>{t&&C()},{signal:u.signal}));const E=(I,v)=>{if(typeof window>"u")return;const A=window.setTimeout(()=>{f.delete(A),!r&&t&&v()},I);f.add(A)},z=(I=!1)=>{if(r)return;if(a(),n=!1,!e||Te()||!I&&cn()){M();return}dn(),t=!0;const v=[...e.querySelectorAll("[data-boot-line]")];v.forEach(A=>{A.dataset.visible="false"}),e.hidden=!1,e.style.pointerEvents="auto",e.dataset.active="true",e.setAttribute("aria-hidden","false"),delete e.dataset.stage,e.offsetWidth,e.dataset.stage="beam",_("tick"),E(320,()=>{e.dataset.stage="mount",v[0]&&(v[0].dataset.visible="true"),_("microTick")}),E(500,()=>{v[1]&&(v[1].dataset.visible="true"),_("microTick")}),E(680,()=>{v[2]&&(v[2].dataset.visible="true"),_("microTick")}),E(920,()=>{e.dataset.stage="exit",_("latch"),p()}),E(1250,()=>{M()})};function C(){r||!t||(_("tick"),M())}return{play:z,skip:C,isPlaying(){return t},destroy(){r||(r=!0,t=!1,a(),u.abort(),m())}}}const xt="lizos-scanlines",ut="lizos-engine-css",fn=1200;function pn(){if(typeof document>"u"||document.getElementById(ut))return;const e=document.createElement("style");e.id=ut,e.textContent=`
    .lizos-app-view {
      position: relative;
      z-index: 2;
      display: none;
      flex: 1;
      min-height: 0;
      flex-direction: column;
      justify-content: space-between;
    }
    .lizos-app-view[data-active="true"] {
      display: flex;
    }
    @keyframes lizos-view-enter {
      from {
        opacity: 0;
        transform: translateY(3px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    [data-lizos-transition="active"] .lizos-app-view[data-active="true"] {
      animation: lizos-view-enter 120ms cubic-bezier(0.22, 1, 0.36, 1) both;
    }
    .lizos-toast-pill {
      position: absolute;
      top: 24px;
      left: 50%;
      transform: translateX(-50%) translateY(-4px);
      z-index: 30;
      pointer-events: none;
      max-width: calc(100% - 20px);
      padding: 2px 8px;
      border-radius: 999px;
      background: rgba(14, 16, 21, 0.94);
      border: 1px solid #2A303B;
      color: #F3F5F8;
      font-size: 8.5px;
      font-weight: 600;
      letter-spacing: 0.08em;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      opacity: 0;
      transition: opacity 140ms ease, transform 140ms ease;
    }
    .lizos-toast-pill[data-tone="accent"] {
      border-color: #E05320;
      color: #FF8C61;
    }
    .lizos-toast-pill[data-active="true"] {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }
    .lizos-osd-pill {
      position: absolute;
      bottom: 6px;
      left: 50%;
      transform: translateX(-50%) translateY(4px);
      z-index: 28;
      pointer-events: none;
      max-width: calc(100% - 16px);
      padding: 2px 8px;
      border-radius: 999px;
      background: rgba(12, 14, 18, 0.92);
      border: 1px solid #262B35;
      color: #C7D0DC;
      font-size: 8px;
      letter-spacing: 0.06em;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      opacity: 0;
      transition: opacity 150ms ease, transform 150ms ease;
    }
    .lizos-osd-pill[data-active="true"] {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }
    @media (prefers-reduced-motion: reduce) {
      [data-lizos-transition="active"] .lizos-app-view[data-active="true"] {
        animation: none;
      }
      .lizos-toast-pill,
      .lizos-osd-pill {
        transition: none;
      }
    }
  `,document.head.appendChild(e)}function hn(){if(typeof window>"u")return!0;try{return window.localStorage.getItem(xt)!=="off"}catch{return!0}}function mn(e){const o=[],t=new AbortController,r=()=>{if(!t.signal.aborted){try{t.abort()}catch{}for(;o.length>0;)try{o.pop()?.()}catch{}}};try{return gn(e,t.signal,o,r)}catch(n){throw r(),n}}function gn(e,o,t,r){pn();const n=e.tape??ht(),f=Date.now(),u=new Map,a=new Map,m=[];t.push(()=>{u.clear(),a.clear(),m.length=0});let p=e.initialApp??"home",M,E=!1,z=0,C=hn(),I=null,v=null,A='<span class="text-[#E05320]">●</span> ENT';const k=e.modeLabelEl??e.screenEl.querySelector("[data-lizos-mode]"),S=e.clockEl??e.screenEl.querySelector("[data-lizos-clock]"),i=e.bootEl??e.screenEl.querySelector("[data-lizos-boot]"),y=e.daemonGhEl??e.screenEl.querySelector("[data-lizos-daemon-gh]");let c=e.dockOsdEl??e.screenEl.querySelector("[data-lizos-dock-osd]");!c&&typeof document<"u"&&(c=document.createElement("div"),c.className="lizos-osd-pill",c.setAttribute("data-lizos-dock-osd",""),c.dataset.active="false",c.setAttribute("aria-live","polite"),e.screenEl.appendChild(c),t.push(()=>c?.remove()));let g=e.toastEl??e.screenEl.querySelector("[data-lizos-toast]");!g&&typeof document<"u"&&(g=document.createElement("div"),g.className="lizos-toast-pill",g.setAttribute("data-lizos-toast",""),g.dataset.active="false",g.dataset.tone="info",g.setAttribute("aria-live","polite"),e.screenEl.appendChild(g),t.push(()=>g?.remove()));const d=rn();t.push(()=>d.destroy());const l=Ht(e.payload,{getVolume:()=>mt(),getTheme:()=>typeof document<"u"&&document.documentElement.classList.contains("dark")?"907X DARK":"TP-7 SILVER",getFx:()=>{const s=ft();return pt.find(x=>x.id===s)?.label??s.toUpperCase()},getScanlines:()=>C,getUptimeDays:()=>e.payload?.exposure.uptimeDays??913,getBootTimeMs:()=>f}),b=Qt(l,d,e.payload);t.push(()=>b.destroy());const L=Gt(l,d);t.push(()=>L.destroy());const D=an({getTapeState:()=>n.getState(),stats:b,pet:L,initialApp:p});t.push(()=>D.destroy()),n.subscribe&&t.push(n.subscribe(()=>D.notify()));const N=D.registerKillHandler(2,()=>{n.getState().playing&&n.toggle(),d.toast("TAPE PAUSED","info")});t.push(N);const B=D.registerKillHandler(3,()=>{b.resetLocal(),d.toast("STATS LOCAL","info")});t.push(B);const W=D.registerKillHandler(4,()=>{L.getState().sleeping||L.toggleSleep(),d.toast("UNIT-07 SLEEP","info")});t.push(W);const Z=()=>{const s=b.getState(),x=s.source==="github",R=L.getState();e.screenEl.dataset.ghActive=String(x),y&&(y.dataset.active=String(x),y.setAttribute("aria-hidden",String(!x))),e.onDaemonChange?.({ghActive:x,ghHandle:s.handle,petLevel:R.level,petMood:R.mood})};t.push(b.subscribe(Z)),t.push(L.subscribe(Z));let K={appId:V[0]?.id??"archive",index:0};const X=d.on("home:focus",s=>{K={appId:s.appId,index:s.index}});t.push(X);const H=un(i,{onReveal:()=>{d.emit("home:wake",{ts:Date.now()})}});t.push(()=>H.destroy());const be=(s=!1)=>{o.aborted||H.play(s)},ae=d.on("ui:reboot",({force:s})=>{be(!!s)});t.push(ae);const le=d.subscribeToast(s=>{g&&(s?(g.textContent=s.message,g.dataset.tone=s.tone,g.dataset.active="true"):g.dataset.active="false")});t.push(le);const Ae=()=>{if(S)try{const s=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Shanghai",hour:"2-digit",minute:"2-digit",hour12:!1});S.textContent=s.format(new Date)}catch{const s=new Date;S.textContent=`${String(s.getHours()).padStart(2,"0")}:${String(s.getMinutes()).padStart(2,"0")}`}};if(S&&typeof window<"u"){Ae();const s=window.setInterval(Ae,1e3);t.push(()=>window.clearInterval(s))}const ze=()=>{I!==null&&(window.clearTimeout(I),I=null)},Fe=()=>{v!==null&&(window.clearTimeout(v),v=null)};t.push(()=>{delete e.viewportEl.dataset.lizosTransition}),t.push(ze,Fe);const U=s=>{o.aborted||(Fe(),s?(c&&(c.textContent=s,c.dataset.active="true"),e.dockEl&&(e.dockEl.dataset.osd="true"),typeof window<"u"&&(v=window.setTimeout(()=>{v=null,!o.aborted&&(c&&(c.dataset.active="false"),e.dockEl&&delete e.dockEl.dataset.osd)},fn))):(c&&(c.dataset.active="false"),e.dockEl&&delete e.dockEl.dataset.osd),d.emit("osd",{text:s}))},ge=s=>{C=s,e.screenEl.dataset.scanlines=s?"on":"off";const x=e.scanlinesEl??e.screenEl.querySelector(".hh-lcd-scanlines");x&&(x.style.display=s?"":"none");try{window.localStorage.setItem(xt,s?"on":"off")}catch{}};ge(C);const Me=s=>{switch(s){case"archive":return`${String(e.payload?.frames?.length||4).padStart(2,"0")} CH`;case"sys":return document.documentElement.classList.contains("dark")?"907X":"TP-7";case"pet":{const x=L.getState(),R=x.sleeping?"SLEEP":x.mood==="IDLE"&&n.getState().playing?"GROOVE":x.mood;return`LVL ${String(x.level).padStart(2,"0")} · ${R}`}case"arcade":{const x=on(l),R=Math.max(x.hiTetris,x.hiMario);return R>0?`HI ${R}`:void 0}}},ce=()=>{const s={};for(const x of V){if(x.id==="stats"){const w=b.getState();s.stats=w.source==="github"&&w.handle?`@${w.handle}`:w.events>=1e3?`${(w.events/1e3).toFixed(1)}K`:String(w.events);continue}const h=u.get(x.id)?.getBadgeText?.()??Me(x.id);s[x.id]=h&&h.trim()?h.trim():x.defaultBadge}return s},de={get payload(){return e.payload},signal:o,vfs:l,proc:D,bus:d,stats:b,pet:L,getActiveApp(){return p},openApp:ee,goBack:he,navigate(s){e.navigate(s)},scrollToSlide(s){e.scrollToSlide(s)},openBootDeck(){e.openBootDeck()},playWakeSequence:be,getFocusedHomeApp(){return{...K}},setModeLabel(s){k&&!E&&(k.textContent=s)},setDockHint(s){e.dockHintEl&&!E&&(e.dockHintEl.textContent=s)},setSoftAction(s){A=s,e.softOpenEl&&!E&&(e.softOpenEl.innerHTML=s)},showOsd(s){U(s)},syncRightWingChannel(s,x){p==="archive"&&e.syncRightWingChannel(s,x)},setScanlinesEnabled(s){ge(s),d.emit("sys:scanlines",{enabled:s})},getScanlinesEnabled(){return C},getTapeState(){return n.getState()},getTapeMeterLevels(){return n.getMeterLevels()},toggleTape(){n.toggle(),D.notify()},prevTape(){n.prev(),D.notify()},nextTape(){n.next(),D.notify()},focusChassis(){e.chassisEl?.focus({preventScroll:!0})},getHomeSummary:ce};e.viewportEl.querySelectorAll(".hh-view").forEach(s=>{s.style.display="none",s.setAttribute("aria-hidden","true")});const Q=e.appMenuEl&&e.appMenuEl.parentElement===e.viewportEl?e.appMenuEl:e.viewportEl.querySelector("[data-lizos-loader]"),ue=s=>{const x=document.createElement("div");x.className="lizos-app-view",x.dataset.lizosAppView=s.id,x.dataset.active=String(s.id===p),Q&&Q.parentElement===e.viewportEl?e.viewportEl.insertBefore(x,Q):e.viewportEl.appendChild(x);try{s.mount(x,de)}catch(R){x.remove();try{s.destroy?.()}catch{}throw R}u.set(s.id,s),a.set(s.id,x),t.push(()=>x.remove(),()=>s.destroy?.(),()=>s.onDeactivate?.())};if(e.apps.forEach(ue),!u.has(p)){const s=e.apps[0];s&&(p=s.id)}const oe=()=>V.filter(s=>e.loadApp||u.has(s.id)),we=()=>{const s=e.appMenuEl;if(!s)return;const x=oe(),R=s.querySelector("[data-lizos-app-list]")||s.children[1];if(R instanceof HTMLElement){const h=ce();R.innerHTML=x.map((w,P)=>{const Y=P===z,O=h[w.id]||w.defaultBadge,J=je(w.id,13);return`
            <button type="button" class="lizos-row" data-app-item="${P}" data-app-mode="${w.id}" data-active="${Y?"true":"false"}" style="padding:2.5px 6px;font-size:9px;">
              <span style="display:inline-flex;align-items:center;gap:5px;min-width:0;">
                <span style="color:${Y?"#E05320":"#8E99A8"};">${w.num}</span>
                <span style="display:inline-flex;flex-shrink:0;">${J}</span>
                <span>${me(w.label)}</span>
              </span>
              <span style="font-size:8px;color:${Y?"#E05320":"#8E99A8"};">${me(O)} · ${me(w.subtitle)}</span>
            </button>
          `}).join("")}s.dataset.open=String(E),s.setAttribute("aria-hidden",String(!E))},fe=()=>{E?(k&&(k.textContent="APPS"),e.dockHintEl&&(e.dockHintEl.textContent="↑↓ APP · ← ESC · ● RUN"),e.softOpenEl&&(e.softOpenEl.innerHTML='<span class="text-[#E05320]">●</span> RUN'),e.softRightEl&&(e.softRightEl.textContent="↩ CLOSE")):(k&&(k.textContent=p==="home"?"MAIN":p.toUpperCase()),e.softRightEl&&(e.softRightEl.textContent=p==="term"?"↩ BACK":">_ TERM"),e.softOpenEl&&(e.softOpenEl.innerHTML=A))};let ye=null;const pe=()=>ye?(ye=null,e.viewportEl.removeAttribute("aria-busy"),!0):!1;t.push(pe);const te=(s,x=!1)=>{if(!o.aborted){if(pe(),E=s,s){const h=oe().findIndex(w=>w.id===p);z=h>=0?h:0}if(we(),fe(),!s){const R=u.get(p);k&&R?.getBadgeText&&(k.textContent=R.getBadgeText()),R?.onActivate?.(M)}x&&_("tick"),e.onStateChange?.({activeApp:p,drawerOpen:E})}};e.appMenuEl&&e.appMenuEl.addEventListener("click",s=>{const x=s.target instanceof Element?s.target:null;if(!x)return;if(x.closest("[data-app-home]")){_("click"),q(.75,"click"),te(!1,!1),ee("home",{pushHistory:!1}),e.chassisEl?.focus({preventScroll:!0});return}const R=x.closest("[data-app-mode]");if(R?.dataset.appMode){const h=R.dataset.appMode;_("click"),q(.85,"latch"),te(!1,!1),ee(h,{pushHistory:!0}),e.chassisEl?.focus({preventScroll:!0})}},{signal:o});const ve=()=>{if(ze(),Te()){delete e.viewportEl.dataset.lizosTransition;return}delete e.viewportEl.dataset.lizosTransition,e.viewportEl.offsetWidth,e.viewportEl.dataset.lizosTransition="active",I=window.setTimeout(()=>{I=null,o.aborted||delete e.viewportEl.dataset.lizosTransition},120)};function ee(s,x){if(o.aborted)return;pe();const R=u.get(s);if(!R){if(s==="home"||!e.loadApp)return;const O=Symbol(s);ye=O,e.viewportEl.setAttribute("aria-busy","true"),e.loadApp(s).then(J=>{o.aborted||ye!==O||(ue(J()),ee(s,x))}).catch(J=>{o.aborted||ye!==O||(pe(),console.error("LizOS app load failed",s,J),d.toast(`${s.toUpperCase()} · LOAD FAILED`,"accent"))});return}const h=p,w=u.get(h),P=x?.pushHistory!==!1;if(E&&(E=!1,we()),P&&h!==s){const O=m[m.length-1];(!O||O.app!==h||O.subLaunch!==M)&&(m.push({app:h,subLaunch:M}),m.length>24&&m.shift())}if(h!==s){w?.onDeactivate?.();const O=a.get(h);O&&(O.dataset.active="false")}p=s,M=s==="term"?void 0:x?.subLaunch,e.screenEl.dataset.hhMode=s;const Y=a.get(s);Y&&(Y.dataset.active="true"),D.setForeground(s),fe(),R.onActivate?.(x?.subLaunch),d.emit("app:open",{app:s,prevApp:h,subLaunch:x?.subLaunch}),h!==s&&ve(),e.onStateChange?.({activeApp:p,drawerOpen:E})}function he(){if(o.aborted||pe())return;if(E){te(!1,!0),q(.6,"click");return}const s=m.pop();if(s&&u.has(s.app)&&s.app!==p){_("tick"),q(.6,"click"),ee(s.app,{pushHistory:!1,subLaunch:s.subLaunch});return}if(p!=="home"&&u.has("home")){_("tick"),q(.65,"click"),ee("home",{pushHistory:!1});return}_("microTick")}return e.screenEl.dataset.hhMode=p,a.forEach((s,x)=>{s.dataset.active=String(x===p)}),D.setForeground(p),Z(),we(),fe(),u.get(p)?.onActivate?.(M),i&&H.play(!1),{host:de,getActiveApp(){return p},getActiveController(){return u.get(p)},openApp:ee,goBack:he,handleDpad(s){if(o.aborted)return;if(H.isPlaying()){H.skip();return}if(E){const h=oe();if(s==="left"){te(!1,!0),q(.6,"click");return}if(s==="right"){const P=h[z];P&&(_("latch"),q(.85,"latch"),ee(P.id,{pushHistory:!0}));return}const w=s==="up"?-1:1;h.length>0&&(z=(z+w+h.length)%h.length,we(),_("tick"),q(.45,"tick"));return}!(u.get(p)?.onDpad?.(s)??!1)&&s==="left"&&he()},handleDpadHold(s,x){o.aborted||E||H.isPlaying()||u.get(p)?.onDpadHold?.(s,x)},handleConfirm(){if(!o.aborted){if(H.isPlaying()){H.skip();return}if(E){const s=oe()[z];s&&(_("latch"),q(.85,"latch"),ee(s.id,{pushHistory:!0}));return}u.get(p)?.onConfirm?.()}},handleBack(){if(o.aborted||pe())return;if(H.isPlaying()){H.skip();return}if(E){te(!1,!0),q(.6,"click");return}(u.get(p)?.onBack?.()??!1)||he()},handleKeyDown(s){if(o.aborted)return!1;if(H.isPlaying())return s.preventDefault(),s.stopPropagation(),H.skip(),!0;const x=s.target;return x&&(x.tagName==="INPUT"||x.tagName==="TEXTAREA")?!1:!E&&(u.get(p)?.onKeyDown?.(s)??!1)?!0:s.key==="ArrowUp"?(s.preventDefault(),this.handleDpad("up"),!0):s.key==="ArrowDown"?(s.preventDefault(),this.handleDpad("down"),!0):s.key==="ArrowLeft"?(s.preventDefault(),this.handleDpad("left"),!0):s.key==="ArrowRight"?(s.preventDefault(),this.handleDpad("right"),!0):s.key==="Enter"||s.key===" "?x?.tagName==="BUTTON"||x?.tagName==="A"?!1:(s.preventDefault(),this.handleConfirm(),!0):s.key==="Escape"?(s.preventDefault(),this.handleBack(),!0):s.key==="t"||s.key==="T"?(s.preventDefault(),E&&te(!1,!1),p==="term"?he():(_("tick"),q(.8,"click"),ee("term",{pushHistory:!0})),!0):s.key==="m"||s.key==="M"?(s.preventDefault(),q(.8,"click"),te(!E,!0),!0):!1},handleKeyUp(s){o.aborted||E||u.get(p)?.onKeyUp?.(s)},getOsd(s,x=""){return E?s==="up"||s==="down"?"NAV ↑↓ · 选择应用模块":s==="right"||s==="exec"?"ENT · 启动选中应用":s==="left"||s==="return"||s==="menu"?"BACK · 关闭应用抽屉":x:u.get(p)?.getOsd?.(s)??x},showOsd:U,toggleDrawer(s){if(H.isPlaying()){H.skip();return}te(s??!E,!0)},isDrawerOpen(){return E},destroy:r}}const yn={archive:()=>ke(()=>import("./archive.gqAOboIm.js"),__vite__mapDeps([0,1,2,3,4,5])).then(e=>e.createArchiveApp),stats:()=>ke(()=>import("./stats.C1Nv_-pw.js"),__vite__mapDeps([6,1,2,3,4,5])).then(e=>e.createStatsApp),term:()=>ke(()=>import("./term.DiPeCPoi.js"),__vite__mapDeps([7,1,2,3,4,5])).then(e=>e.createTermApp),pet:()=>ke(()=>import("./pet.CsV8a0Az.js"),__vite__mapDeps([8,1,2,3,4])).then(e=>e.createPetApp),arcade:()=>ke(()=>import("./arcade.5KdJ8p0W.js"),__vite__mapDeps([9,4,1,2,3,5])).then(e=>e.createArcadeApp),sys:()=>ke(()=>import("./sys.BWdalTUJ.js"),__vite__mapDeps([10,1,2,3,4])).then(e=>e.createSysApp)};async function bn(e){if(navigator.clipboard&&window.isSecureContext)try{return await navigator.clipboard.writeText(e),!0}catch{}const o=document.createElement("textarea");o.value=e,o.setAttribute("readonly",""),o.style.position="fixed",o.style.top="-9999px",o.style.opacity="0",document.body.appendChild(o),o.select();let t;try{t=document.execCommand("copy")}catch{t=!1}return document.body.removeChild(o),t}let $e=null,Ue=null;function St(){const e=document.getElementById("island-console-hub");if(!e||e===Ue)return;const o=e.querySelector("[data-hh-screen]"),t=e.querySelector("[data-lizos-viewport]");if(!o||!t)return;$e?.(),Ue=e;const r=new AbortController,{signal:n}=r;let f=null;try{e.dataset.hhPayload&&(f=JSON.parse(e.dataset.hhPayload))}catch{}const u=e.querySelector('[data-ambient-canvas="hub"]'),a=e.querySelector("[data-hero-tilt-stage]"),m=e.querySelector("[data-hh-chassis]"),p=e.querySelector("[data-hh-scanlines]"),M=e.querySelector("[data-lizos-mode]"),E=e.querySelector("[data-lizos-daemon-gh]"),z=e.querySelector("[data-lizos-boot]"),C=e.querySelector("[data-lizos-clock]"),I=e.querySelector("[data-lizos-app-menu]"),v=e.querySelector("[data-lizos-toast]"),A=e.querySelector("[data-lizos-dock-osd]"),k=[...e.querySelectorAll("[data-hh-btn]")],S=e.querySelector("[data-hh-jog]"),i=e.querySelector("[data-hh-jog-rotor]"),y=u?zt(u,{variant:"hub",pointerTarget:e}):()=>{},c=ht();let g=null,d=null,l=null,b=0,L=0,D=null;const N=()=>{I&&(I.inert=I.dataset.open!=="true")};I&&(N(),typeof MutationObserver<"u"&&(D=new MutationObserver(N),D.observe(I,{attributes:!0,attributeFilter:["data-open"]}))),m&&(m.addEventListener("focusin",()=>{m.dataset.hhEngaged="true"},{signal:n}),m.addEventListener("focusout",h=>{const w=h.relatedTarget;w instanceof Node&&m.contains(w)||(m.dataset.hhEngaged="false")},{signal:n}));let B=!1;try{B=window.sessionStorage.getItem("lizos-boot-played")==="1"}catch{}!Te()&&B&&(o.dataset.crtWake="on",d=window.setTimeout(()=>{d=null,n.aborted||delete o.dataset.crtWake},640));const W=(h,w,P)=>Math.max(w,Math.min(P,h)),Z=!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches);let K=null,X=null,H=null,be=0,ae=null,le=!1;if(a&&m&&!Te()){const h=()=>{const F=K?.getValue()??0,G=X?.getValue()??0,T=H?.getValue()??0,$=W(F/28,-1,1),j=W(G/28,-1,1),Le=W(T/22,-.2,1),Se=Math.max(0,Le),Ze=Math.max(Math.abs($),Math.abs(j),Se),kt=W(be*.32+j,-1,1),Tt=Math.max(Ze,Math.abs(be)*.35);m.style.setProperty("--hh-rx",`${F.toFixed(3)}deg`),m.style.setProperty("--hh-ry",`${G.toFixed(3)}deg`),m.style.setProperty("--hh-tz",`${T.toFixed(2)}px`),m.style.setProperty("--hh-rx-n",$.toFixed(4)),m.style.setProperty("--hh-ry-n",j.toFixed(4)),m.style.setProperty("--hh-tilt-mag",Ze.toFixed(4)),m.style.setProperty("--hh-sheen-x",kt.toFixed(4)),m.style.setProperty("--hh-sheen-o",Tt.toFixed(4)),a.style.setProperty("--hh-shadow-x",`${(6-j*16).toFixed(2)}px`),a.style.setProperty("--hh-shadow-y",`${(Se*10).toFixed(2)}px`),a.style.setProperty("--hh-shadow-sx",(1+Se*.14-Math.abs(j)*.05).toFixed(4)),a.style.setProperty("--hh-shadow-sy",(1+Se*.22).toFixed(4)),a.style.setProperty("--hh-shadow-o",W(1-Se*.34-Math.abs($)*.14,.45,1).toFixed(4)),a.style.setProperty("--hh-lift-n",Se.toFixed(4))},w={value:0,stiffness:140,damping:20,mass:1.4,precision:.01,onUpdate:h};K=new _e(w),X=new _e(w),H=new _e({value:0,stiffness:150,damping:21,mass:1.35,precision:.02,onUpdate:h}),a.__hhPoseMoving=()=>!!(K?.isMoving()||X?.isMoving()||H?.isMoving()),X.snapTo(-20),K.snapTo(4),H.snapTo(14),b=window.requestAnimationFrame(()=>{b=0,!n.aborted&&(X?.setTarget(0),K?.setTarget(0),H?.setTarget(0))});let P=0,Y=0,O=[];const J=(F,G,T)=>{O.push({t:F,rx:G,ry:T});const $=F-80;for(;O.length>2&&O[0].t<$;)O.shift()},se=()=>{if(O.length<2)return{vx:0,vy:0};const F=O[0],G=O[O.length-1],T=(G.t-F.t)/1e3;return T<=.005?{vx:0,vy:0}:{vx:(G.rx-F.rx)/T,vy:(G.ry-F.ry)/T}};if(!Z){let F=0;const G=()=>{L=0,be=F,h()};a.addEventListener("pointermove",T=>{if(ae!==null)return;const $=a.getBoundingClientRect();$.width<=0||(F=W(((T.clientX-$.left)/$.width-.5)*2,-1,1),L||(L=window.requestAnimationFrame(G)))},{passive:!0,signal:n}),a.addEventListener("pointerleave",()=>{ae===null&&(F=0,L||(L=window.requestAnimationFrame(G)))},{passive:!0,signal:n})}const Ee=[...k],re=()=>{le||(K?.setTarget(0),X?.setTarget(0),H?.setTarget(0))};Ee.forEach(F=>{F.addEventListener("pointerdown",G=>{if(G.button!==0||le)return;const T=m.getBoundingClientRect(),$=F.getBoundingClientRect();if(T.width<=0||T.height<=0)return;const j=(($.left+$.width/2-T.left)/T.width-.5)*2,Le=(($.top+$.height/2-T.top)/T.height-.5)*2;X?.setTarget(W(j*2.2,-2.4,2.4)),K?.setTarget(W(-Le*2,-2.2,2.2)),H?.setTarget(-3)},{passive:!0,signal:n}),F.addEventListener("pointerup",re,{passive:!0,signal:n}),F.addEventListener("pointercancel",re,{passive:!0,signal:n}),F.addEventListener("pointerleave",re,{passive:!0,signal:n})}),m.addEventListener("pointerdown",F=>{if(!(F.button!==0||ae!==null||F.target?.closest("button, [data-hh-jog], [data-hh-screen], a, input"))){ae=F.pointerId,P=F.clientX,Y=F.clientY,le=!1,O=[];try{m.setPointerCapture(F.pointerId)}catch{}}},{signal:n}),m.addEventListener("pointermove",F=>{if(F.pointerId!==ae)return;const G=F.clientX-P,T=F.clientY-Y;if(!le){if(Math.hypot(G,T)<4)return;le=!0,a.dataset.dragging="true",H?.setTarget(22),J(performance.now(),K?.getValue()??0,X?.getValue()??0)}const $=W(G*.25,-28,28),j=Z?0:W(-T*.18,-16,16);X?.setTarget($),K?.setTarget(j),J(performance.now(),j,$)},{passive:!0,signal:n});const xe=F=>{if(F.pointerId!==ae)return;const G=le;ae=null,le=!1,delete a.dataset.dragging;try{m.hasPointerCapture(F.pointerId)&&m.releasePointerCapture(F.pointerId)}catch{}if(!G)return;const{vx:T,vy:$}=se();O=[],H?.setTarget(0),K?.setTarget(0,W(T*.02,-40,40)),X?.setTarget(0,W($*.02,-60,60))};m.addEventListener("pointerup",xe,{signal:n}),m.addEventListener("pointercancel",xe,{signal:n}),m.addEventListener("lostpointercapture",xe,{signal:n})}const Ae=h=>{try{At(h)}catch{window.location.href=h}},ze=h=>{window.dispatchEvent(new CustomEvent("field07:go-slide",{detail:{index:h}}))},Fe=()=>{window.dispatchEvent(new CustomEvent("field07:open-boot"))},U=mn({screenEl:o,viewportEl:t,apps:[Ct()],async loadApp(h){return await yn[h]()},payload:f,initialApp:"home",chassisEl:m,modeLabelEl:M,clockEl:C,bootEl:z,daemonGhEl:E,dockOsdEl:A,toastEl:v,appMenuEl:I,scanlinesEl:p,navigate:Ae,scrollToSlide:ze,openBootDeck:Fe,syncRightWingChannel:()=>{},tape:{getState:()=>c.getState(),getMeterLevels:()=>c.getMeterLevels(),toggle:()=>c.toggle(),prev:()=>c.prev(),next:()=>c.next(),subscribe:h=>c.subscribe(h)}}),ge=h=>{e.querySelectorAll("[data-hh-legend]").forEach(w=>{w.dataset.hot=String(!!(h&&w.dataset.hhLegend===h))})},Me=h=>{if(!h)return;const w=[...e.querySelectorAll(`[data-hh-legend="${h}"]`)];w.length&&(g!==null&&window.clearTimeout(g),w.forEach(P=>{P.dataset.pressed="true"}),g=window.setTimeout(()=>{g=null,n.aborted||w.forEach(P=>{delete P.dataset.pressed})},170))};k.forEach(h=>{const w=h.dataset.hhBtn||"",P=h.dataset.hhOsd||"",Y=h.dataset.hhGroup||null;if(P){const O=()=>{const se=U.getOsd(w,P);U.showOsd(se||null),ge(se?Y:null)},J=()=>{U.showOsd(null),ge(null)};h.addEventListener("pointerenter",O,{signal:n}),h.addEventListener("pointerleave",J,{signal:n}),h.addEventListener("focus",O,{signal:n}),h.addEventListener("blur",J,{signal:n})}if(w==="left"||w==="right"){let O=!1;const J=()=>{O&&(O=!1,U.handleDpadHold(w,!1))};h.addEventListener("pointerdown",se=>{se.button===0&&(O=!0,U.handleDpadHold(w,!0))},{signal:n}),h.addEventListener("pointerup",J,{signal:n}),h.addEventListener("pointercancel",J,{signal:n}),h.addEventListener("pointerleave",J,{signal:n})}h.addEventListener("click",O=>{Me(Y),w==="up"||w==="down"||w==="left"||w==="right"?U.handleDpad(w):w==="return"?U.handleBack():w==="exec"?U.handleConfirm():w==="focus-term"?(q(.85,"click"),U.isDrawerOpen()&&U.toggleDrawer(!1),U.getActiveApp()==="term"?(_("tick"),U.goBack()):(_("tick"),U.openApp("term",{pushHistory:!0}))):w==="menu"&&(q(.85,"click"),U.toggleDrawer()),O.detail>0&&(U.showOsd(null),ge(null),h.blur(),m?.focus({preventScroll:!0}))},{signal:n})}),m?.addEventListener("keydown",h=>{const w=h.target;w&&(w.tagName==="INPUT"||w.tagName==="TEXTAREA")||w?.closest("[data-hh-jog]")||U.handleKeyDown(h)},{signal:n}),m?.addEventListener("keyup",h=>{const w=h.target;w&&(w.tagName==="INPUT"||w.tagName==="TEXTAREA")||w?.closest("[data-hh-jog]")||U.handleKeyUp(h)},{signal:n});let ce=0,de=!1,Q=0,ue=null,oe=0;const we=78,fe=h=>{ce=h,i&&(i.style.transform=`rotate(${h.toFixed(1)}deg)`)};let ye="",pe=-1;const te=h=>{const w=Math.max(0,Math.min(1,h.progress)),P=Math.round(w*100),Y=String(h.playing);Y!==ye&&(ye=Y,o.dataset.playing=Y,S&&(S.dataset.playing=Y)),P!==pe&&(pe=P,S&&S.setAttribute("aria-valuenow",String(P)))},ve=()=>{ue!==null&&(window.cancelAnimationFrame(ue),ue=null),oe=0,i&&delete i.dataset.spinning},ee=h=>{if(n.aborted||document.hidden){ve();return}const w=oe>0?Math.min(.05,Math.max(.001,(h-oe)/1e3)):1/60;oe=h;const P=c.getState();te(P),!Te()&&!de?(P.playing?Q+=(we-Q)*Math.min(1,w*8.5):(Q*=Math.exp(-w*4.8),Math.abs(Q)<.8&&(Q=0)),Q>.1?(i&&(i.dataset.spinning="true"),fe((ce+Q*w)%36e4)):!P.playing&&i&&delete i.dataset.spinning):i&&delete i.dataset.spinning,P.playing||Math.abs(Q)>.8?ue=window.requestAnimationFrame(ee):ve()},he=()=>{ue===null&&!document.hidden&&(oe=0,ue=window.requestAnimationFrame(ee))};te(c.getState()),c.getState().playing&&he();const s=c.subscribe(h=>{n.aborted||(te(h),(h.playing||Math.abs(Q)>.8)&&he())});if(S&&i){const h=S.dataset.hhOsd||"REEL · 单击播放/暂停 · 旋转搓带调进度",w=()=>{U.showOsd(h),ge("jog")},P=()=>{U.showOsd(null),ge(null)};S.addEventListener("pointerenter",w,{signal:n}),S.addEventListener("pointerleave",P,{signal:n}),S.addEventListener("focus",w,{signal:n}),S.addEventListener("blur",P,{signal:n});let Y=0,O=0,J=0,se=!1,Ee=0,re=null;const xe=T=>{const $=S.getBoundingClientRect(),j=$.left+$.width/2,Le=$.top+$.height/2;return Math.atan2(T.clientY-Le,T.clientX-j)*180/Math.PI};S.addEventListener("pointerdown",T=>{if(!(T.button!==0||de)){de=!0,re=T.pointerId,se=!1,O=T.clientX,J=T.clientY,Y=xe(T),Ee=0,i.dataset.dragging="true";try{S.setPointerCapture(T.pointerId)}catch{}}},{signal:n}),S.addEventListener("pointermove",T=>{if(!de||re!==null&&T.pointerId!==re)return;Math.hypot(T.clientX-O,T.clientY-J)>4&&(se=!0);const $=xe(T);let j=$-Y;j>180&&(j-=360),j<-180&&(j+=360),Y=$,fe(ce+j),Ee+=j,c.scrubByDeltaSec(j/360*24),Math.abs(Ee)>=18&&(_("microTick"),q(.4,"tick"),Ee=0)},{signal:n});const F=T=>{if(!(!de||re!==null&&T.pointerId!==re)){de=!1,re=null,delete i.dataset.dragging;try{S.hasPointerCapture(T.pointerId)&&S.releasePointerCapture(T.pointerId)}catch{}T.type==="pointerup"&&!se&&(c.toggle(),_("click"),Me("jog"),q(.8,"latch")),document.activeElement===S&&S.blur()}};S.addEventListener("pointerup",F,{signal:n}),S.addEventListener("pointercancel",F,{signal:n}),S.addEventListener("lostpointercapture",F,{signal:n});let G=0;S.addEventListener("wheel",T=>{if(Math.abs(T.deltaY)<4)return;T.preventDefault(),T.stopPropagation();const $=Date.now();if($-G<70)return;G=$;const j=T.deltaY>=0?1:-1;c.scrubByDeltaSec(j*3),fe(ce+j*18),_("microTick"),q(.35,"tick")},{passive:!1,signal:n}),S.addEventListener("keydown",T=>{T.key==="ArrowRight"||T.key==="ArrowUp"?(T.preventDefault(),c.scrubByDeltaSec(5),fe(ce+20),_("microTick")):T.key==="ArrowLeft"||T.key==="ArrowDown"?(T.preventDefault(),c.scrubByDeltaSec(-5),fe(ce-20),_("microTick")):(T.key==="Enter"||T.key===" ")&&(T.preventDefault(),c.toggle(),_("click"),Me("jog"),q(.8,"latch"))},{signal:n})}const x=e.querySelector("[data-hero-copy-rss]"),R=e.querySelector("[data-hero-copy-rss-label]");x?.addEventListener("click",async()=>{const h=x.dataset.rssUrl||`${window.location.origin}/rss.xml`,w=await bn(h);if(!n.aborted){if(!w){Ae("/subscribe");return}_("click"),R&&(R.textContent="已复制 ✓"),l!==null&&window.clearTimeout(l),l=window.setTimeout(()=>{l=null,!n.aborted&&R&&(R.textContent="复制 RSS")},1800)}},{signal:n}),e.querySelector("[data-hub-scroll-down]")?.addEventListener("click",()=>{_("tick"),ze(1)},{signal:n}),document.addEventListener("visibilitychange",()=>{document.hidden?ve():!n.aborted&&(c.getState().playing||Math.abs(Q)>.8)&&he()},{signal:n}),$e=()=>{D?.disconnect(),D=null,U.destroy(),ve(),s(),y(),b&&(window.cancelAnimationFrame(b),b=0),L&&(window.cancelAnimationFrame(L),L=0),K?.stop(),X?.stop(),H?.stop(),K=null,X=null,H=null,l!==null&&(window.clearTimeout(l),l=null),a&&(delete a.dataset.dragging,delete a.__hhPoseMoving),d!==null&&(window.clearTimeout(d),d=null),g!==null&&(window.clearTimeout(g),g=null),r.abort(),Ue=null}}document.addEventListener("astro:page-load",St);document.addEventListener("astro:before-swap",()=>{$e?.(),$e=null});document.readyState!=="loading"&&St();export{nn as A,tn as M,en as T,ke as _,me as e,Je as i,on as r};
