const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["_astro/archive.BcmFg-4A.js","_astro/tape-player.Clm5G_Gk.js","_astro/site.2oQ2yeHP.js","_astro/motion.CseWOWQ-.js","_astro/sound.CevPWB1g.js","_astro/router.2W7FzLmj.js","_astro/prose.Ceq7RY-R.js","_astro/stats.BMfeo85o.js","_astro/term.DuN4pxZX.js","_astro/pet.DCtCodkx.js","_astro/arcade.BAOlVTeA.js","_astro/sys.CYZSo2Iv.js"])))=>i.map(i=>d[i]);
import{n as kt}from"./router.2W7FzLmj.js";import{e as V,a as $t,F as Ht,g as _t,m as Qt}from"./tape-player.Clm5G_Gk.js";import{p as ze,S as rt}from"./motion.CseWOWQ-.js";import{p as $,g as Bt}from"./sound.CevPWB1g.js";import{c as en}from"./prose.Ceq7RY-R.js";import"./site.2oQ2yeHP.js";const tn="modulepreload",nn=function(e){return"/"+e},Tt={},Fe=function(o,n,s){let t=Promise.resolve();if(n&&n.length>0){let h=function(g){return Promise.all(g.map(L=>Promise.resolve(L).then(E=>({status:"fulfilled",value:E}),E=>({status:"rejected",reason:E}))))};document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),f=a?.nonce||a?.getAttribute("nonce");t=h(n.map(g=>{if(g=nn(g),g in Tt)return;Tt[g]=!0;const L=g.endsWith(".css"),E=L?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${g}"]${E}`))return;const A=document.createElement("link");if(A.rel=L?"stylesheet":tn,L||(A.as="script"),A.crossOrigin="",A.href=g,f&&A.setAttribute("nonce",f),document.head.appendChild(A),L)return new Promise((M,O)=>{A.addEventListener("load",M),A.addEventListener("error",()=>O(new Error(`Unable to preload CSS for ${g}`)))})}))}function m(h){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=h,window.dispatchEvent(a),!a.defaultPrevented)throw h}return t.then(h=>{for(const a of h||[])a.status==="rejected"&&m(a.reason);return o().catch(m)})},X=[{id:"archive",num:"01",label:"ARCHIVE",subtitle:"内容档案",defaultBadge:"04 CH"},{id:"stats",num:"02",label:"STATS",subtitle:"代码统计",defaultBadge:"1.8K"},{id:"term",num:"03",label:"TERM",subtitle:"交互终端",defaultBadge:"ZSH"},{id:"pet",num:"04",label:"PET",subtitle:"伴生核心",defaultBadge:"UNIT-07"},{id:"arcade",num:"05",label:"ARCADE",subtitle:"掌机街机",defaultBadge:"2 PLAY"},{id:"sys",num:"06",label:"SYS",subtitle:"硬件设置",defaultBadge:"TP-7"}];function be(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function lt(e,o=36){const n=Math.max(12,Math.round(o)),s=`width="${n}" height="${n}" viewBox="0 0 36 36" fill="none" aria-hidden="true"`;switch(e){case"archive":return`<svg ${s}>
        <path d="M6 12V7.5C6 6.67 6.67 6 7.5 6H12M24 6h4.5C29.33 6 30 6.67 30 7.5V12M30 24v4.5c0 .83-.67 1.5-1.5 1.5H24M12 30H7.5C6.67 30 6 29.33 6 28.5V24" stroke="#F3F5F8" stroke-width="2" stroke-linecap="square"/>
        <circle cx="18" cy="18" r="6" stroke="#F3F5F8" stroke-width="1.75"/>
        <circle cx="18" cy="18" r="2.2" fill="#E05320"/>
        <circle cx="10.5" cy="18" r="1.1" fill="#525B69"/>
        <circle cx="25.5" cy="18" r="1.1" fill="#525B69"/>
      </svg>`;case"term":return`<svg ${s}>
        <rect x="4.5" y="6.5" width="27" height="23" rx="2.5" stroke="#F3F5F8" stroke-width="1.9"/>
        <line x1="5" y1="11.5" x2="31" y2="11.5" stroke="#2D3340" stroke-width="1.2"/>
        <circle cx="8.5" cy="9" r="1" fill="#E05320"/>
        <circle cx="12" cy="9" r="1" fill="#525B69"/>
        <circle cx="15.5" cy="9" r="1" fill="#525B69"/>
        <path d="M10 17.5L15.2 21L10 24.5" stroke="#F3F5F8" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="18" y="22.8" width="7.5" height="2.4" rx="0.6" fill="#E05320"/>
      </svg>`;case"stats":return`<svg ${s}>
        <rect x="4.5" y="5.5" width="27" height="25" rx="2.5" stroke="#262C38" stroke-width="1.4"/>
        <line x1="8" y1="26.5" x2="28" y2="26.5" stroke="#525B69" stroke-width="1.4" stroke-linecap="round"/>
        <rect x="8.5" y="19" width="3.4" height="6" rx="0.8" fill="#8E99A8"/>
        <rect x="13.8" y="14" width="3.4" height="11" rx="0.8" fill="#F3F5F8"/>
        <rect x="19.1" y="9" width="3.4" height="16" rx="0.8" fill="#E05320"/>
        <rect x="24.4" y="15.5" width="3.4" height="9.5" rx="0.8" fill="#F3F5F8"/>
        <circle cx="20.8" cy="7.2" r="1" fill="#E05320"/>
      </svg>`;case"pet":return`<svg ${s}>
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
      </svg>`;case"arcade":return`<svg ${s}>
        <rect x="4.5" y="9.5" width="27" height="17" rx="5.5" stroke="#F3F5F8" stroke-width="1.9"/>
        <path d="M11.5 14.5v7M8 18h7" stroke="#F3F5F8" stroke-width="2" stroke-linecap="round"/>
        <circle cx="22.5" cy="19.5" r="1.9" fill="#F3F5F8"/>
        <circle cx="26.5" cy="16.2" r="1.9" fill="#E05320"/>
        <circle cx="18" cy="14" r="1.1" fill="#525B69"/>
        <circle cx="18" cy="22" r="1.1" fill="#525B69"/>
      </svg>`;case"sys":return`<svg ${s}>
        <circle cx="18" cy="18" r="10.5" stroke="#F3F5F8" stroke-width="1.9"/>
        <circle cx="18" cy="18" r="4.5" stroke="#8E99A8" stroke-width="1.5"/>
        <line x1="18" y1="18" x2="23.5" y2="12.5" stroke="#E05320" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="18" cy="4.8" r="1.2" fill="#525B69"/>
        <circle cx="31.2" cy="18" r="1.2" fill="#525B69"/>
        <circle cx="18" cy="31.2" r="1.2" fill="#525B69"/>
        <circle cx="4.8" cy="18" r="1.2" fill="#525B69"/>
      </svg>`;case"home":default:return`<svg ${s}>
        <rect x="6.5" y="6.5" width="9.5" height="9.5" rx="2" stroke="#F3F5F8" stroke-width="1.8"/>
        <rect x="20" y="6.5" width="9.5" height="9.5" rx="2" stroke="#F3F5F8" stroke-width="1.8"/>
        <rect x="6.5" y="20" width="9.5" height="9.5" rx="2" stroke="#F3F5F8" stroke-width="1.8"/>
        <rect x="20" y="20" width="9.5" height="9.5" rx="2" fill="#E05320"/>
      </svg>`}}const zt="lizos-home-css";function on(){if(typeof document>"u"||document.getElementById(zt))return;const e=document.createElement("style");e.id=zt,e.textContent=`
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
  `,document.head.appendChild(e)}function rn(){let e=null,o=null,n=0,s=!1,t=null,m=null,h=null,a=null,f=null,g=null,L=null,E=[];const A=[],M=()=>{t!==null&&(window.clearInterval(t),t=null)},O=()=>{if(!e)return;const d=X[n]??X[0];d&&e.bus.emit("home:focus",{appId:d.id,index:n})},b=()=>{!o||ze()||(m!==null&&(window.clearTimeout(m),m=null),delete o.dataset.waking,o.offsetWidth,o.dataset.waking="true",m=window.setTimeout(()=>{m=null,o&&delete o.dataset.waking},300))},z=()=>{if(!e)return;const d=X[n]??X[0];d&&(a&&(a.innerHTML=lt(d.id,56)),f&&(f.textContent=d.num),g&&(g.textContent=d.label),E.forEach((p,u)=>{const l=u===n;p.dataset.active=String(l),p.setAttribute("aria-selected",String(l))}))},k=()=>{if(!e)return;const d=X[n]??X[0];if(!d)return;const u=e.getHomeSummary()[d.id]||d.defaultBadge;L&&(L.textContent=u)},x=()=>{!s||!e||typeof window>"u"||t===null&&(t=window.setInterval(()=>{!s||!e||document.hidden||k()},600))},i=(d,p=!0)=>{if(X.length===0)return;n=(d%X.length+X.length)%X.length,z(),k(),p&&O()},y=d=>{if(!e||X.length===0)return;const p=(d%X.length+X.length)%X.length;i(p,!0);const u=X[p];$("latch"),V(.85,"latch"),e.openApp(u.id,{pushHistory:!0})};return{id:"home",mount(d,p){on(),e=p,o=d,d.innerHTML="",d.className="lizos-app-view lizos-home",d.removeAttribute("style");const u=X[n]??X[0];d.innerHTML=`
        <div class="lizos-home-stage">
          <button
            type="button"
            class="lizos-home-hero"
            data-home-hero
            aria-label="Launch active module"
          >
            <span class="lizos-home-icon" data-home-icon>${u?lt(u.id,56):""}</span>
            <span class="lizos-home-heading">
              <span class="lizos-home-index" data-home-index>${be(u?.num??"01")}</span>
              <span class="lizos-home-title" data-home-title>${be(u?.label??"ARCHIVE")}</span>
            </span>
            <span class="lizos-home-telemetry" data-home-telemetry>
              <span class="lizos-home-telemetry-pip" aria-hidden="true"></span>
              <span data-home-telemetry-text>${be(u?.defaultBadge??"04 CH")}</span>
            </span>
          </button>
        </div>
        <div class="lizos-home-rail" role="listbox" aria-label="Liz Folio 模块索引">
          ${X.map((l,v)=>`
              <button
                type="button"
                role="option"
                class="lizos-home-rail-item"
                data-lizos-home-rail="${v}"
                data-active="${v===n?"true":"false"}"
                aria-selected="${v===n?"true":"false"}"
                aria-label="${be(l.num)} ${be(l.label)}"
              >${be(l.num)}</button>
            `).join("")}
        </div>
      `,h=d.querySelector("[data-home-hero]"),a=d.querySelector("[data-home-icon]"),f=d.querySelector("[data-home-index]"),g=d.querySelector("[data-home-title]"),L=d.querySelector("[data-home-telemetry-text]"),E=[...d.querySelectorAll("[data-lizos-home-rail]")],h?.addEventListener("click",()=>{y(n),e?.focusChassis()},{signal:p.signal}),E.forEach((l,v)=>{l.addEventListener("click",()=>{y(v),e?.focusChassis()},{signal:p.signal})}),A.push(p.stats.subscribe(()=>{s&&k()}),p.pet.subscribe(()=>{s&&k()}),p.vfs.subscribe(()=>{s&&k()}),p.bus.on("proc:change",()=>{s&&k()}),p.bus.on("arcade:score",()=>{s&&k()}),p.bus.on("home:select",({index:l,open:v})=>{v?y(l):(i(l,!0),$("tick"),V(.45,"tick"))}),p.bus.on("home:wake",()=>{b()})),document.addEventListener("visibilitychange",()=>{document.hidden?M():s&&(k(),x())},{signal:p.signal}),z(),k()},onActivate(){s=!0,e&&(e.setModeLabel("MAIN"),e.setDockHint("↑↓ RAIL · 1-6 JUMP · ● OPEN"),e.setSoftAction('<span class="text-[#E05320]">●</span> ENT'),z(),k(),O(),x())},onDeactivate(){s=!1,M()},onDpad(d){return d==="up"||d==="down"?(i(n+(d==="up"?-1:1),!0),$("tick"),V(.45,"tick"),!0):d==="right"?(y(n),!0):(d==="left"&&$("microTick"),!1)},onConfirm(){return y(n),!0},onBack(){return!1},onKeyDown(d){return d.key>="1"&&d.key<="6"?(d.preventDefault(),y(Number(d.key)-1),!0):!1},getOsd(d){return d==="up"||d==="down"?"NAV ↑↓ · 切换模块滚轮":d==="right"||d==="exec"?"ENT / → · 启动当前模块":d==="left"||d==="return"?"BACK · 当前已在主屏 MAIN":d==="focus-term"?"TERM · 一键进入 CLI 终端":d==="menu"?"APP · 打开 Liz Folio 应用抽屉":null},getBadgeText(){return"MAIN"},destroy(){for(s=!1,M(),m!==null&&(window.clearTimeout(m),m=null);A.length>0;)A.pop()?.();o&&(o.innerHTML=""),o=null,e=null,h=null,a=null,f=null,g=null,L=null,E=[]}}}const Ut="lizos-vfs-v2",ct="lizos-hi-tetris",dt="lizos-hi-mario",sn=["archive","lab","arcade","notes","sys"],At=new Set(["/lab","/arcade","/notes"]),an=new Set(["/sys/pet.json","/sys/stats.json"]),ln={source:"local",handle:null,lens:"activity",events:1842,streak:44,activeDays:268,uptimeDays:0,publicRepos:4,totalStars:0,followers:0,recentCommits:0,languages:[{name:"TS",pct:48},{name:"RS",pct:22},{name:"MDX",pct:20},{name:"SH",pct:10}],repos:[],updatedAt:0},ye={name:"UNIT-07",level:1,xp:0,xpMax:100,energy:82,mood:"IDLE",sleeping:!1,feedCount:0,lastAction:"BOOT"},cn=["Liz Folio v3.0 VIRTUAL FILE SYSTEM","================================","/archive/             RO  Site frames, essays, field & exposure","/sys/stats.json       RW  Live code stats & GitHub telemetry snapshot","/arcade/scores.json   RW  High-score registry (tetris/mario)","/notes/               RW  User scratch notes","/sys/pet.json         RW  UNIT-07 persistent companion state","/sys/*                RO  Live hardware nodes (info/volume/theme/fx/uptime)","","TIP: Use ls, cd, cat, write, rm, ps, kill, stats, gh, reboot in TERM."].join(`
`);function Je(e){if(typeof window>"u")return 0;try{const o=window.localStorage.getItem(e),n=Number(o);return Number.isFinite(n)&&n>0?Math.floor(n):0}catch{return 0}}function Lt(e,o){if(!(typeof window>"u"))try{const n=Math.max(0,Math.floor(Number.isFinite(o)?o:0));window.localStorage.setItem(e,String(n))}catch{}}function dn(e){const o=Math.max(0,Math.floor(e)),n=Math.floor(o/3600),s=Math.floor(o%3600/60),t=o%60;return n>0?`${String(n).padStart(2,"0")}:${String(s).padStart(2,"0")}:${String(t).padStart(2,"0")}`:`${String(s).padStart(2,"0")}:${String(t).padStart(2,"0")}`}function fe(e){let o=e.trim();if(!o||o==="~"||o==="/home/liz07")return"/";o.startsWith("~/")&&(o=`/${o.slice(2)}`),o.startsWith("/home/liz07/")&&(o=`/${o.slice(12)}`),o.startsWith("/")||(o=`/${o}`);const n=o.split("/"),s=[];for(const t of n)!t||t==="."||(t===".."?s.pop():s.push(t));return`/${s.join("/")}`}function Mt(e){const o=e.lastIndexOf("/");return o<=0?"/":e.slice(0,o)}function Ve(e){if(e==="/")return"/";const o=e.lastIndexOf("/");return o>=0?e.slice(o+1):e}function Ct(e,o){return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g,"-").replace(/^-+|-+$/g,"")||o}function un(e){const o=new Set(["/archive","/archive/selected","/archive/writing","/archive/field"]),n=new Map;(e?.frames&&e.frames.length>0?e.frames:e?[{code:e.selectedCode,title:e.selectedTitle,summary:e.selectedSummary,meta:e.selectedMeta,url:e.selectedUrl,kind:"6×6 FRAME"}]:[]).forEach((a,f)=>{const g=`/archive/selected/${Ct(a.code,`f0${f+1}`)}.txt`;n.set(g,[`CODE: ${a.code}`,`KIND: ${a.kind}`,`TITLE: ${a.title}`,`META: ${a.meta}`,`URL: ${a.url}`,"",a.summary].join(`
`))}),(e?.essays??[]).forEach((a,f)=>{const g=`/archive/writing/${Ct(a.code,`e0${f+1}`)}.txt`;n.set(g,[`CODE: ${a.code}`,`TITLE: ${a.title}`,`META: ${a.meta}`,`URL: ${a.url}`,...a.summary?["",a.summary]:[]].join(`
`))}),n.set("/archive/field/daily.txt",[`CODE: ${e?.dailyCode??"LOG. 06"}`,`DATE: ${e?.dailyFullDate??e?.dailyDate??"--"}`,`MOOD: ${e?.dailyMood??"CALM"}`,`TITLE: ${e?.dailyTitle??"Field Log"}`].join(`
`));const m=e?.labs&&e.labs.length>0?e.labs.map(a=>`[${a.code}] ${a.title}
${a.meta} · ${a.url}
${a.summary}`).join(`

`):"No lab entries mounted.";n.set("/archive/field/labs.txt",m);const h=e?.projects&&e.projects.length>0?e.projects.map(a=>`[${a.vol} · ${a.status}] ${a.title}
${a.tagline}
URL: ${a.url}`).join(`

`):`[${e?.projectVol??"VOL.01"} · ${e?.projectStatus??"ACTIVE"}] ${e?.projectTitle??"Project"}`;return n.set("/archive/field/projects.txt",h),n.set("/archive/exposure.json",JSON.stringify({coords:e?.coords??"32.06°N 118.80°E",focus:e?.focus??"OPTICS / DESIGN",...e?.exposure??{events:0,streak:0,activeDays:0,uptimeDays:0,records:0}},null,2)),{dirs:o,files:n}}function fn(){const e=Date.now(),o=new Map;return o.set("/sys/stats.json",{content:JSON.stringify(ln,null,2),mtime:e}),o.set("/sys/pet.json",{content:JSON.stringify(ye,null,2),mtime:e}),o.set("/notes/readme.txt",{content:cn,mtime:e}),o.set("/arcade/scores.json",{content:JSON.stringify({tetris:Je(ct),mario:Je(dt)},null,2),mtime:e}),o}function hn(){const e=fn();if(typeof window>"u")return{files:e,seeded:!1};try{const o=window.localStorage.getItem(Ut);if(!o)return{files:e,seeded:!0};const n=JSON.parse(o);if(n&&n.version===2&&n.files&&typeof n.files=="object"){const s=new Map;for(const[m,h]of Object.entries(n.files)){const a=fe(m);h&&typeof h.content=="string"&&s.set(a,{content:h.content,mtime:typeof h.mtime=="number"?h.mtime:Date.now()})}let t=!1;for(const m of["/sys/stats.json","/sys/pet.json","/arcade/scores.json"])if(!s.has(m)){const h=e.get(m);h&&(s.set(m,h),t=!0)}return{files:s,seeded:t}}}catch{}return{files:e,seeded:!0}}function pn(e,o={}){const n=o.getBootTimeMs?.()??Date.now(),s=un(e),{files:t,seeded:m}=hn(),h=new Set,a=()=>{if(!(typeof window>"u"))try{const u={};t.forEach((v,I)=>{u[I]=v});const l={version:2,files:u};window.localStorage.setItem(Ut,JSON.stringify(l))}catch{}};m&&a();const f=u=>{h.forEach(l=>{try{l(u)}catch{}})},g=()=>{const u=t.get("/arcade/scores.json");let l=Je(ct),v=Je(dt);if(u)try{const C=JSON.parse(u.content);typeof C.tetris=="number"&&Number.isFinite(C.tetris)&&(l=Math.max(l,Math.floor(C.tetris))),typeof C.mario=="number"&&Number.isFinite(C.mario)&&(v=Math.max(v,Math.floor(C.mario)))}catch{}const I=JSON.stringify({tetris:l,mario:v},null,2);return(!u||u.content!==I)&&(t.set("/arcade/scores.json",{content:I,mtime:Date.now()}),a()),I},L=u=>{try{const l=JSON.parse(u);typeof l.tetris=="number"&&Number.isFinite(l.tetris)&&Lt(ct,l.tetris),typeof l.mario=="number"&&Number.isFinite(l.mario)&&Lt(dt,l.mario)}catch{}},E=u=>{const l=o.getVolume?o.getVolume():Bt(),v=Math.round(l*100),I=o.getTheme?.()??(typeof document<"u"&&document.documentElement.classList.contains("dark")?"907X DARK":"TP-7 SILVER"),C=o.getFx?.()??$t(),H=Ht.find(ee=>ee.id===C||ee.label===C)?.label??C.toUpperCase(),F=Math.max(0,Math.floor((Date.now()-n)/1e3));switch(u){case"/sys/info":return["OS: Liz Folio v2.0 (MICROKERNEL)","HOST: Liz Folio CNC HANDHELD",`CHASSIS: ${I}`,`COORDS: ${e?.coords??"32.06°N 118.80°E"}`,`FOCUS: ${e?.focus??"OPTICS / DESIGN"}`].join(`
`);case"/sys/volume":return v>0?`${v}% (ON)`:"0% (MUTE)";case"/sys/theme":return I;case"/sys/fx":return H;case"/sys/uptime":return`SESSION ${dn(F)}`;default:return null}},A=["/sys/info","/sys/volume","/sys/theme","/sys/fx","/sys/uptime"],M=u=>{if(an.has(u))return!0;for(const l of At)if(u.startsWith(`${l}/`))return!0;return!1},O=u=>{if(u==="/"||u==="/sys"||At.has(u)||s.dirs.has(u))return!0;if(M(u)&&!t.has(u)){const l=`${u}/`;for(const v of t.keys())if(v.startsWith(l))return!0}return!1},b=(u,l)=>{const v=l.trim();if(!v)return fe(u||"/");if(v==="~"||v.startsWith("~/")||v.startsWith("/"))return fe(v);const I=fe(u||"/");return fe(I==="/"?`/${v}`:`${I}/${v}`)},z=u=>{const l=fe(u);return l==="/arcade/scores.json"?g():s.files.has(l)?s.files.get(l)??null:t.has(l)?t.get(l)?.content??null:l.startsWith("/sys/")?E(l):null},k=u=>{const l=fe(u);if(O(l)){const v=l==="/"||l==="/sys"||l.startsWith("/archive");return{name:Ve(l),path:l,kind:"dir",readonly:v,size:0}}if(s.files.has(l)){const v=s.files.get(l)??"";return{name:Ve(l),path:l,kind:"file",readonly:!0,size:v.length,mime:l.endsWith(".json")?"application/json":"text/plain"}}if(t.has(l)){const v=l==="/arcade/scores.json"?g():t.get(l).content,I=t.get(l);return{name:Ve(l),path:l,kind:"file",readonly:!1,size:v.length,mime:l.endsWith(".json")?"application/json":"text/plain",mtime:I.mtime}}if(l.startsWith("/sys/")){const v=E(l);return v===null?null:{name:Ve(l),path:l,kind:"file",readonly:!0,size:v.length,mime:"text/plain"}}return null},x=u=>{const l=fe(u);if(l==="/")return sn.map(H=>k(`/${H}`)).filter(Boolean);const v=k(l);if(!v)return[];if(v.kind==="file")return[v];const I=new Map,C=H=>{if(I.has(H))return;const F=k(H);F&&I.set(H,F)};if(l==="/sys")A.forEach(C),t.has("/sys/stats.json")&&C("/sys/stats.json"),t.has("/sys/pet.json")&&C("/sys/pet.json");else if(l.startsWith("/archive")){for(const H of s.dirs)Mt(H)===l&&C(H);for(const H of s.files.keys())Mt(H)===l&&C(H)}else{const H=`${l}/`;for(const F of t.keys()){if(!F.startsWith(H))continue;const ee=F.slice(H.length),oe=ee.indexOf("/"),se=oe>=0?`${l}/${ee.slice(0,oe)}`:F;C(se)}}return[...I.values()].sort((H,F)=>H.kind!==F.kind?H.kind==="dir"?-1:1:H.name.localeCompare(F.name))},i=(u,l)=>{const v=fe(u);return!M(v)||O(v)?!1:(t.set(v,{content:l,mtime:Date.now()}),v==="/arcade/scores.json"&&L(l),a(),f(v),!0)};return{resolve:b,stat:k,ls:x,read:z,write:i,append:(u,l)=>{const v=fe(u);if(!M(v)||O(v))return!1;const I=t.get(v)?.content??"",C=I?`${I.endsWith(`
`)?I:`${I}
`}${l}`:l;return i(v,C)},rm:u=>{const l=fe(u);return!M(l)||!t.has(l)?!1:(t.delete(l),a(),f(l),!0)},subscribe:u=>(h.add(u),()=>{h.delete(u)})}}const Dt="/sys/pet.json",mn=new Set(["IDLE","HAPPY","GROOVE","SLEEP","FOCUSED"]),gn=2e4,yn=3e3;function Ft(e){return 100+Math.max(0,e-1)*50}function It(e){return Number.isFinite(e)?Math.min(100,Math.max(0,Math.round(e))):82}function bn(e,o,n){let s={name:ye.name,level:ye.level,xp:ye.xp,xpMax:ye.xpMax,energy:ye.energy,mood:ye.mood,sleeping:ye.sleeping,feedCount:ye.feedCount,lastAction:ye.lastAction};const t=e.read(Dt);if(t)try{const i=JSON.parse(t),y=typeof i.level=="number"&&Number.isFinite(i.level)&&i.level>=1?Math.floor(i.level):1,d=typeof i.xpMax=="number"&&Number.isFinite(i.xpMax)&&i.xpMax>=50?Math.floor(i.xpMax):Ft(y),p=typeof i.xp=="number"&&Number.isFinite(i.xp)&&i.xp>=0?Math.floor(i.xp)%d:0,u=!!i.sleeping,l=u?"SLEEP":i.mood&&mn.has(i.mood)?i.mood:"IDLE";s={name:typeof i.name=="string"&&i.name.trim()?i.name.trim():"UNIT-07",level:y,xp:p,xpMax:d,energy:typeof i.energy=="number"?It(i.energy):82,mood:l,sleeping:u,feedCount:typeof i.feedCount=="number"&&Number.isFinite(i.feedCount)?Math.max(0,Math.floor(i.feedCount)):0,lastAction:typeof i.lastAction=="string"&&i.lastAction.trim()?i.lastAction.trim():"BOOT"}}catch{}let m=!1,h=null,a=null;const f=new Set,g=()=>{h!==null&&(window.clearTimeout(h),h=null)},L=()=>({...s}),E=()=>{e.write(Dt,JSON.stringify(s,null,2));const i=L();o.emit("pet:state",i),f.forEach(y=>{try{y(i)}catch{}})},A=()=>{typeof window>"u"||m||(g(),h=window.setTimeout(()=>{h=null,!(m||s.sleeping)&&s.mood!=="IDLE"&&(s.mood="IDLE",E())},yn))},M=(i,y="XP")=>{if(m)return L();const d=Math.max(0,Math.floor(Number.isFinite(i)?i:0));s.xp+=d;let p=!1;for(;s.xp>=s.xpMax;)s.xp-=s.xpMax,s.level+=1,s.xpMax=Ft(s.level),p=!0;return s.lastAction=y,E(),p&&o.toast(`UNIT-07 LVL ${s.level}`,"accent"),L()},O=()=>m?L():(s.sleeping=!1,s.energy=It(s.energy+22),s.feedCount+=1,s.mood="HAPPY",A(),M(15,"FEED")),b=()=>m?L():(s.sleeping=!1,s.mood="HAPPY",A(),M(10,"PING")),z=()=>(m||(g(),s.sleeping=!s.sleeping,s.mood=s.sleeping?"SLEEP":"IDLE",s.lastAction=s.sleeping?"SLEEP":"WAKE",E()),L()),k=o.on("term:cmd",()=>{m||(s.sleeping||(s.mood="FOCUSED",A()),M(5,"TERM"))}),x=o.on("arcade:score",i=>{if(m)return;const y=i&&typeof i.points=="number"&&Number.isFinite(i.points)?i.points:0,d=Math.max(5,Math.floor(y/10));s.sleeping||(s.mood="GROOVE",A()),M(d,"ARCADE")});return typeof window<"u"&&(a=window.setInterval(()=>{if(m)return;const i=s.energy;s.sleeping?s.energy=Math.min(100,s.energy+2):s.energy=Math.max(10,s.energy-1),s.energy!==i&&E()},gn)),{getState:L,feed:O,ping:b,toggleSleep:z,addXp:M,subscribe(i){return m?()=>{}:(f.add(i),i(L()),()=>{f.delete(i)})},destroy(){m||(m=!0,g(),a!==null&&(window.clearInterval(a),a=null),k(),x(),f.clear())}}}const wn="/sys/stats.json",_e="lizos-gh-user",Ze="lizos-gh-cache-v1",vn=900*1e3,En=6e3,Sn=/^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/,Be=["activity","languages","repos"],ut=[{name:"TS",pct:48},{name:"RS",pct:22},{name:"MDX",pct:20},{name:"SH",pct:10}],xn=[118,134,152,128,166,149,138,174,162,189,214,198],st=[{name:"Liz Folio // WEB",desc:"TP-7 × 907X modular console & archive",lang:"TS",stars:0,url:"/projects",status:"ACTIVE"},{name:"Liz Folio KERNEL",desc:"Deterministic VFS, bus & OLED apps",lang:"TS",stars:0,url:"/lab",status:"CORE"},{name:"AUDIO SYNTH",desc:"Zero-beep physical foley engine",lang:"TS",stars:0,url:"/lab",status:"ONLINE"},{name:"SIGNAL TOKENS",desc:"Anodized silver & matte obsidian CSS",lang:"MDX",stars:0,url:"/writing",status:"SPEC"}];function Xe(e){if(!e)return"";let o=e.trim();return o=o.replace(/^https?:\/\/(?:www\.)?github\.com\//i,""),o=o.replace(/^@+/,""),o=o.split(/[/?#]/)[0]?.trim()??"",o}function ft(e){return Sn.test(e)}function gt(e,o=!0){if(typeof e!="string"||/[\s\\]/.test(e))return!1;if(e.startsWith("/"))return o&&!e.startsWith("//");if(!/^https?:\/\/[^/]/i.test(e))return!1;try{const{protocol:n}=new URL(e);return n==="https:"||n==="http:"}catch{return!1}}function ht(e){const o=e.trim();if(!o)return"CODE";const n=o.toUpperCase(),s={TYPESCRIPT:"TS",JAVASCRIPT:"JS",RUST:"RS",PYTHON:"PY",SHELL:"SH",BASH:"SH",ZSH:"SH","MDX / CSS":"MDX",MARKDOWN:"MD",ASTRO:"ASTRO",GO:"GO",GOLANG:"GO","C++":"CPP","C#":"CS",SVELTE:"SVELTE",HTML:"HTML",CSS:"CSS",SCSS:"SCSS",VUE:"VUE",LUA:"LUA",ZIG:"ZIG",SWIFT:"SWIFT",KOTLIN:"KT"};return s[n]?s[n]:n.length>6?n.slice(0,6):n}function kn(e=24){const o=[],n=[{center:4.5,width:2.4,amp:.52},{center:12,width:2.6,amp:.56},{center:19.5,width:3.1,amp:.72}];for(let s=0;s<e;s++){let t=0;for(const a of n){const f=(s-a.center)/a.width;t+=a.amp*Math.exp(-.5*f*f)}const m=.24+.12*Math.sin(s/e*Math.PI*2-.5),h=[];for(let a=0;a<7;a++){const g=a===0||a===6?-.2:a===2||a===3?.08:.02,L=.12*Math.sin(s*.85+a*1.1)+.08*Math.cos(s*1.35-a*.9),E=m+t+g+L;E<.36?h.push(0):E<.54?h.push(1):E<.72?h.push(2):E<.88?h.push(3):h.push(4)}o.push(h)}return o}function jt(e){if(!Array.isArray(e)||e.length===0)return kn(24);const n=e.slice(-24).map(s=>{if(!Array.isArray(s))return[0,0,0,0,0,0,0];const t=[];for(let m=0;m<7;m++){const h=Number(s[m]??0);t.push(Number.isFinite(h)?Math.max(0,Math.min(4,Math.round(h))):0)}return t});for(;n.length<24;)n.unshift([0,0,0,0,0,0,0]);return n}function qt(e){return!Array.isArray(e)||e.length<12?[...xn]:e.slice(-13).map(o=>{const n=Number(o);return Number.isFinite(n)&&n>=0?Math.round(n):0})}function Wt(e){if(!Array.isArray(e)||e.length===0)return ut.map(n=>({...n}));const o=e.filter(n=>n&&typeof n.name=="string"&&Number.isFinite(n.pct)&&n.pct>0).slice(0,4).map(n=>({name:ht(n.name),pct:Math.max(1,Math.round(n.pct))}));return o.length===0?ut.map(n=>({...n})):o}function Gt(e){const o=e?.projects??[];if(o.length===0)return st.map(s=>({...s}));const n=o.slice(0,4).map((s,t)=>({name:s.title,desc:s.tagline||s.vol,lang:t===0?"TS":t===1?"RS":"MDX",stars:0,url:gt(s.url)?s.url:"/projects",status:s.status||"ACTIVE"}));for(;n.length<4&&st[n.length];)n.push({...st[n.length]});return n}function Ke(e,o="activity"){const n=e?.exposure,s=Xe(n?.githubHandle),t=ft(s)?s:"",m=Gt(e);return{source:"local",syncing:!1,error:null,handle:t,lens:o,events:typeof n?.events=="number"&&n.events>0?Math.round(n.events):1842,streak:typeof n?.streak=="number"&&n.streak>0?Math.round(n.streak):44,activeDays:typeof n?.activeDays=="number"&&n.activeDays>0?Math.round(n.activeDays):268,uptimeDays:typeof n?.uptimeDays=="number"&&n.uptimeDays>0?Math.round(n.uptimeDays):914,publicRepos:m.length,totalStars:0,followers:0,recentCommits:0,languages:Wt(n?.languages),monthlyActivity:qt(n?.monthlyActivity),recentWeeks:jt(n?.recentWeeks),repos:m,updatedAt:Date.now()}}function pt(e){if(typeof window>"u")return null;try{return window.localStorage.getItem(e)}catch{return null}}function it(e,o){if(!(typeof window>"u"))try{window.localStorage.setItem(e,o)}catch{}}function mt(e){if(!(typeof window>"u"))try{window.localStorage.removeItem(e)}catch{}}function Tn(e){if(!Array.isArray(e))return null;const o=[];for(const n of e){if(!n||typeof n!="object")return null;const{name:s,desc:t,lang:m,language:h,stars:a,url:f,status:g}=n;if(typeof s!="string"||!s.trim()||typeof t!="string"||!gt(f,!1)||typeof a!="number"||!Number.isFinite(a)||m!=null&&typeof m!="string"||h!=null&&typeof h!="string"||g!==void 0&&typeof g!="string")return null;o.length<4&&o.push({name:s.trim(),desc:t,lang:m?.trim()||h?.trim()||"CODE",stars:a,url:f,status:g})}return o}function Nt(e){if(!e)return null;const o=pt(Ze);if(o===null)return null;try{const n=JSON.parse(o);if(typeof n?.handle=="string"&&n.handle.toLowerCase()!==e.toLowerCase())return null;const s=Tn(n?.repos),t=Date.now();if(typeof n?.handle=="string"&&typeof n.updatedAt=="number"&&n.updatedAt<=t&&t-n.updatedAt<vn&&s&&Array.isArray(n.languages))return{handle:n.handle,updatedAt:n.updatedAt,publicRepos:Number(n.publicRepos)||0,totalStars:Number(n.totalStars)||0,followers:Number(n.followers)||0,recentCommits:Number(n.recentCommits)||0,events:Number(n.events)||0,languages:Wt(n.languages),monthlyActivity:qt(n.monthlyActivity),recentWeeks:jt(n.recentWeeks),repos:s}}catch{}return mt(Ze),null}function zn(e,o,n,s){const t=o.login?.trim()||e,m=Math.max(0,Math.round(Number(o.public_repos)||n.length||0)),h=Math.max(0,Math.round(Number(o.followers)||0));let a=0;const f=new Map;for(const y of n){const d=Math.max(0,Math.round(Number(y.stargazers_count)||0));if(a+=d,typeof y.language=="string"&&y.language.trim()){const p=ht(y.language);f.set(p,(f.get(p)??0)+(y.fork?1:2))}}let g;if(f.size===0)g=ut.map(y=>({...y}));else{const y=[...f.entries()].sort((u,l)=>l[1]-u[1]).slice(0,4),d=y.reduce((u,[,l])=>u+l,0)||1;g=y.map(([u,l])=>({name:u,pct:Math.max(1,Math.round(l/d*100))}));const p=g.reduce((u,l)=>u+l.pct,0);g[0]&&p!==100&&(g[0].pct=Math.max(1,g[0].pct+(100-p)))}const L=[...n].sort((y,d)=>{const p=(Number(d.stargazers_count)||0)-(Number(y.stargazers_count)||0);return p!==0?p:String(d.pushed_at||"").localeCompare(String(y.pushed_at||""))}).slice(0,4).map(y=>({name:typeof y.name=="string"&&y.name.trim()?y.name.trim():"repo",desc:(y.description||"GitHub repository").trim(),lang:y.language?ht(y.language):"CODE",stars:Math.max(0,Math.round(Number(y.stargazers_count)||0)),url:gt(y.html_url,!1)?y.html_url:`https://github.com/${encodeURIComponent(t)}`}));let E=0;const A=Date.now(),M=864e5,O=Array.from({length:24},()=>[0,0,0,0,0,0,0]),b=new Array(12).fill(0),z=new Date(A),k=z.getUTCFullYear(),x=z.getUTCMonth();for(const y of s){let d=1;if(y.type==="PushEvent"){const p=typeof y.payload?.size=="number"&&y.payload.size>0?y.payload.size:Array.isArray(y.payload?.commits)?y.payload.commits.length:1;E+=Math.max(1,Math.round(p)),d=Math.min(4,Math.max(1,Math.ceil(p/2)))}if(y.created_at){const p=Date.parse(y.created_at);if(Number.isFinite(p)){const u=Math.max(0,Math.floor((A-p)/M));if(u<168){const C=23-Math.floor(u/7),H=new Date(p).getUTCDay(),F=O[C];F&&F[H]!==void 0&&(F[H]=Math.min(4,F[H]+d))}const l=new Date(p),v=(k-l.getUTCFullYear())*12+(x-l.getUTCMonth());v>=0&&v<12&&(b[11-v]+=d)}}}for(const y of n){if(!y.pushed_at)continue;const d=Date.parse(y.pushed_at);if(!Number.isFinite(d))continue;const p=new Date(d),u=(k-p.getUTCFullYear())*12+(x-p.getUTCMonth());u>=0&&u<12&&(b[11-u]+=2)}const i=Math.max(s.length,E+s.length);return{handle:t,updatedAt:A,publicRepos:m,totalStars:a,followers:h,recentCommits:E,events:i,languages:g,monthlyActivity:b,recentWeeks:O,repos:L}}function Ot(e){return{...e,languages:e.languages.map(o=>({...o})),monthlyActivity:[...e.monthlyActivity],recentWeeks:e.recentWeeks.map(o=>[...o]),repos:e.repos.map(o=>({...o}))}}function An(e,o,n,s){let t=Ke(n,"activity"),m=!1,h=null,a=0;const f=new Set,g=pt(_e),L=Xe(g??void 0);if(ft(L)){t.handle=L;const i=Nt(L);i&&(t={...t,source:"github",syncing:!1,error:null,handle:i.handle,events:i.events,publicRepos:i.publicRepos,totalStars:i.totalStars,followers:i.followers,recentCommits:i.recentCommits,languages:i.languages,monthlyActivity:i.monthlyActivity,recentWeeks:i.recentWeeks,repos:i.repos.length>0?i.repos:t.repos,updatedAt:i.updatedAt})}const E=()=>{if(m)return;const i={source:t.source,handle:t.handle||null,lens:t.lens,events:t.events,streak:t.streak,activeDays:t.activeDays,uptimeDays:t.uptimeDays,publicRepos:t.publicRepos,totalStars:t.totalStars,followers:t.followers,recentCommits:t.recentCommits,languages:t.languages,repos:t.repos,updatedAt:t.updatedAt};e.write(wn,JSON.stringify(i,null,2))},A=()=>{if(m)return;E();const i=Ot(t);o.emit("stats:state",i),f.forEach(y=>{try{y(i)}catch{}})};E();const M=()=>Ot(t),O=i=>{m||!Be.includes(i)||t.lens===i||(t.lens=i,A())},b=i=>{if(m)return t.lens;const y=Be.indexOf(t.lens),d=y>=0?y:0,p=i>=0?1:-1,u=Be[(d+p+Be.length)%Be.length]??"activity";return u!==t.lens&&(t.lens=u,A()),t.lens},z=()=>{m||(a+=1,h?.abort(),h=null,mt(_e),mt(Ze),t=Ke(n,t.lens),t.handle="",A())},k=i=>{t={...t,source:"github",syncing:!1,error:null,handle:i.handle,events:i.events,publicRepos:i.publicRepos,totalStars:i.totalStars,followers:i.followers,recentCommits:i.recentCommits,languages:i.languages,monthlyActivity:i.monthlyActivity,recentWeeks:i.recentWeeks,repos:i.repos.length>0?i.repos:Gt(n),updatedAt:i.updatedAt}};return{getState:M,setLens:O,cycleLens:b,syncGithub:async i=>{if(m)return M();const y=Xe(i!==void 0?i:t.handle||pt(_e)||n?.exposure.githubHandle);if(!ft(y))return t.syncing=!1,t.error=i!==void 0?"INVALID HANDLE":"NO HANDLE",A(),o.toast(i!==void 0?"GH: INVALID HANDLE":"SET GH: gh <user>","info"),M();const d=Nt(y);if(d)return it(_e,d.handle),k(d),A(),o.toast(`GH @${d.handle} (CACHED)`,"accent"),M();a+=1;const p=a;h?.abort();const u=new AbortController;h=u;let l=null;typeof window<"u"&&(l=window.setTimeout(()=>{u.abort()},En)),t.syncing=!0,t.error=null,A();try{const v=encodeURIComponent(y),I={Accept:"application/vnd.github+json"},[C,H,F]=await Promise.all([fetch(`https://api.github.com/users/${v}`,{headers:I,signal:u.signal}),fetch(`https://api.github.com/users/${v}/repos?sort=updated&per_page=12`,{headers:I,signal:u.signal}),fetch(`https://api.github.com/users/${v}/events/public?per_page=30`,{headers:I,signal:u.signal})]);if(m||p!==a)return M();if(!C.ok){const q=C.status===404?"GH 404 NOT FOUND":C.status===403?"GH RATE LIMIT":`GH HTTP ${C.status}`;return t={...Ke(n,t.lens),handle:y,syncing:!1,error:q},A(),o.toast(q,"info"),M()}const ee=await C.json(),oe=H.ok?await H.json():[],se=F.ok?await F.json():[];if(m||p!==a)return M();const re=zn(y,ee,Array.isArray(oe)?oe:[],Array.isArray(se)?se:[]);return it(_e,re.handle),it(Ze,JSON.stringify(re)),k(re),A(),o.toast(`GH @${re.handle} SYNCED`,"accent"),M()}catch{return m||p!==a||(t={...Ke(n,t.lens),handle:y,syncing:!1,error:"OFFLINE · LOCAL"},A(),o.toast("GH OFFLINE · LOCAL","info")),M()}finally{l!==null&&typeof window<"u"&&window.clearTimeout(l),h===u&&(h=null)}},resetLocal:z,subscribe(i){return m?()=>{}:(f.add(i),i(M()),()=>{f.delete(i)})},destroy(){m||(m=!0,a+=1,h?.abort(),h=null,f.clear())}}}const Ln="lizos-hi-tetris",Mn="lizos-hi-mario",Cn="/arcade/scores.json";function Dn(e){let o=0,n=0;const s=e.read(Cn);if(s)try{const t=JSON.parse(s);typeof t.tetris=="number"&&Number.isFinite(t.tetris)&&(o=Math.max(0,Math.floor(t.tetris))),typeof t.mario=="number"&&Number.isFinite(t.mario)&&(n=Math.max(0,Math.floor(t.mario)))}catch{}if(typeof window<"u")try{const t=Number(window.localStorage.getItem(Ln)||0),m=Number(window.localStorage.getItem(Mn)||0);Number.isFinite(t)&&t>o&&(o=Math.floor(t)),Number.isFinite(m)&&m>n&&(n=Math.floor(m))}catch{}return{hiTetris:o,hiMario:n}}const Fn=1400;function In(){const e=new Map,o=new Set;let n=null,s=0,t=null,m=!1;const h=()=>{t!==null&&(window.clearTimeout(t),t=null)},a=()=>{o.forEach(b=>{try{b(n)}catch{}})},f=()=>{h(),n!==null&&(n=null,a())};function g(b,z){if(m)return()=>{};let k=e.get(b);k||(k=new Set,e.set(b,k));const x=z;return k.add(x),()=>{const i=e.get(b);i&&(i.delete(x),i.size===0&&e.delete(b))}}function L(b,z){if(m)return;const k=e.get(b);!k||k.size===0||[...k].forEach(x=>{try{x(z)}catch{}})}function E(b,z="info",k=Fn){if(m)return;const x=b.trim();if(!x)return;h(),s+=1;const i=Math.max(400,Math.min(8e3,k));if(n={id:s,message:x,tone:z,durationMs:i},a(),typeof window<"u"){const y=s;t=window.setTimeout(()=>{t=null,!m&&n?.id===y&&(n=null,a())},i)}}function A(){return n}function M(b){return m?()=>{}:(o.add(b),b(n),()=>{o.delete(b)})}function O(){m||(m=!0,h(),n=null,e.clear(),o.clear())}return{on:g,emit:L,toast:E,clearToast:f,getToast:A,subscribeToast:M,destroy:O}}function Nn(e){let o=e.initialApp??"home";const n=new Map,s=new Set;let t=e.stats.getState(),m=e.pet.getState();const h=()=>{const b=e.getTapeState(),z=t.syncing||t.source==="github"?"RUNNING":"IDLE",k=t.syncing?"SYNCING GH":t.source==="github"&&t.handle?`@${t.handle} ${t.publicRepos}R`:`LOCAL ${t.events}E`;return[{pid:1,name:"init",kind:"daemon",state:"RUNNING",detail:"Liz Folio v3.0",killable:!1},{pid:2,name:"tape-audio",kind:"daemon",state:b.playing?"RUNNING":"IDLE",detail:`${b.track.code} ${b.playing?"PLAY":"IDLE"}`,killable:!0},{pid:3,name:"stats-daemon",kind:"daemon",state:z,detail:k,killable:!0},{pid:4,name:"pet-daemon",kind:"daemon",state:"RUNNING",detail:`L${m.level} ${m.mood}`,killable:!0},{pid:5,name:`fg-${o}`,kind:"app",state:"RUNNING",detail:o.toUpperCase(),killable:!1}]},a=()=>{const b=h();s.forEach(z=>{try{z(b)}catch{}})},f=e.stats.subscribe(b=>{t=b,a()}),g=e.pet.subscribe(b=>{m=b,a()}),L=e.subscribeTape?e.subscribeTape(()=>a()):null,E=b=>String(b).trim().toLowerCase(),A=b=>{const z=E(b);if(!z)return null;if(/^\d+$/.test(z)){const k=Number(z);return k>=1&&k<=5?k:null}return z==="init"?1:z==="tape-audio"||z==="tape"?2:z==="stats-daemon"||z==="stats"||z==="gh"?3:z==="pet-daemon"||z==="pet"||z==="unit-07"?4:z===`fg-${o}`||z==="fg"?5:null};return{list:h,setForeground(b){o!==b&&(o=b,a())},registerKillHandler:(b,z)=>{const k=A(b),x=k!==null?`pid:${k}`:`name:${E(b)}`;return n.set(x,z),()=>{n.get(x)===z&&n.delete(x)}},kill:b=>{const z=A(b),k=h(),x=z!==null?k.find(d=>d.pid===z):void 0;if(!x)return{ok:!1,msg:`ESRCH: no process matching '${String(b)}'`};if(!x.killable)return{ok:!1,msg:`EPERM: PID ${x.pid} (${x.name}) protected`};const i=n.get(`pid:${x.pid}`)??n.get(`name:${x.name.toLowerCase()}`);return i?i()===!1?{ok:!1,msg:`SIGKILL aborted for ${x.name}`}:(a(),{ok:!0,msg:`KILLED PID ${x.pid} (${x.name})`}):{ok:!1,msg:`ENOSYS: no handler for PID ${x.pid} (${x.name})`}},subscribe(b){return s.add(b),b(h()),()=>{s.delete(b)}},notify:a,destroy(){f(),g(),L?.(),n.clear(),s.clear()}}}const Rt="lizos-boot-css",Yt="lizos-boot-played";function On(){if(typeof document>"u"||document.getElementById(Rt))return;const e=document.createElement("style");e.id=Rt,e.textContent=`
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
      transition: opacity 200ms cubic-bezier(0.22, 1, 0.36, 1), transform 200ms cubic-bezier(0.22, 1, 0.36, 1);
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
      transition: transform 200ms cubic-bezier(0.22, 1, 0.36, 1), opacity 160ms ease;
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
      transition: width 380ms cubic-bezier(0.22, 1, 0.36, 1);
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
  `,document.head.appendChild(e)}function Rn(){if(typeof window>"u")return!1;try{return window.sessionStorage.getItem(Yt)==="1"}catch{return!1}}function Pn(){if(!(typeof window>"u"))try{window.sessionStorage.setItem(Yt,"1")}catch{}}function $n(e,o={}){let n=!1,s=!1,t=!1;const m=new Set,h=new AbortController,a=()=>{if(typeof window>"u"){m.clear();return}m.forEach(O=>window.clearTimeout(O)),m.clear()},f=()=>{e&&(e.hidden=!0,e.style.pointerEvents="none",e.dataset.active="false",e.setAttribute("aria-hidden","true"))},g=()=>{t||s||(t=!0,o.onReveal?.())},L=()=>{a(),n=!1,f(),g(),s||o.onComplete?.()};e&&(On(),e.classList.add("lizos-boot-overlay"),e.innerHTML=`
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
    `,e.addEventListener("click",()=>{n&&M()},{signal:h.signal}));const E=(O,b)=>{if(typeof window>"u")return;const z=window.setTimeout(()=>{m.delete(z),!s&&n&&b()},O);m.add(z)},A=(O=!1)=>{if(s)return;if(a(),t=!1,!e||ze()||!O&&Rn()){L();return}Pn(),n=!0;const b=[...e.querySelectorAll("[data-boot-line]")];b.forEach(z=>{z.dataset.visible="false"}),e.hidden=!1,e.style.pointerEvents="auto",e.dataset.active="true",e.setAttribute("aria-hidden","false"),delete e.dataset.stage,e.offsetWidth,e.dataset.stage="beam",$("tick"),E(180,()=>{e.dataset.stage="mount",b[0]&&(b[0].dataset.visible="true"),$("microTick")}),E(300,()=>{b[1]&&(b[1].dataset.visible="true"),$("microTick")}),E(420,()=>{b[2]&&(b[2].dataset.visible="true"),$("microTick")}),E(580,()=>{e.dataset.stage="exit",$("latch"),g()}),E(780,()=>{L()})};function M(){s||!n||($("tick"),L())}return{play:A,skip:M,isPlaying(){return n},destroy(){s||(s=!0,n=!1,a(),h.abort(),f())}}}const Vt="lizos-scanlines",Pt="lizos-engine-css",Hn=1200;function _n(){if(typeof document>"u"||document.getElementById(Pt))return;const e=document.createElement("style");e.id=Pt,e.textContent=`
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
  `,document.head.appendChild(e)}function Bn(){if(typeof window>"u")return!0;try{return window.localStorage.getItem(Vt)!=="off"}catch{return!0}}function Un(e){const o=[],n=new AbortController,s=()=>{if(!n.signal.aborted){try{n.abort()}catch{}for(;o.length>0;)try{o.pop()?.()}catch{}}};try{return jn(e,n.signal,o,s)}catch(t){throw s(),t}}function jn(e,o,n,s){_n();const t=e.tape??_t(),m=Date.now(),h=new Map,a=new Map,f=[];n.push(()=>{h.clear(),a.clear(),f.length=0});let g=e.initialApp??"home",L,E=!1,A=0,M=Bn(),O=null,b=null,z='<span class="text-[#E05320]">●</span> ENT';const k=e.modeLabelEl??e.screenEl.querySelector("[data-lizos-mode]"),x=e.clockEl??e.screenEl.querySelector("[data-lizos-clock]"),i=e.bootEl??e.screenEl.querySelector("[data-lizos-boot]"),y=e.daemonGhEl??e.screenEl.querySelector("[data-lizos-daemon-gh]");let d=e.dockOsdEl??e.screenEl.querySelector("[data-lizos-dock-osd]");!d&&typeof document<"u"&&(d=document.createElement("div"),d.className="lizos-osd-pill",d.setAttribute("data-lizos-dock-osd",""),d.dataset.active="false",d.setAttribute("aria-live","polite"),e.screenEl.appendChild(d),n.push(()=>d?.remove()));let p=e.toastEl??e.screenEl.querySelector("[data-lizos-toast]");!p&&typeof document<"u"&&(p=document.createElement("div"),p.className="lizos-toast-pill",p.setAttribute("data-lizos-toast",""),p.dataset.active="false",p.dataset.tone="info",p.setAttribute("aria-live","polite"),e.screenEl.appendChild(p),n.push(()=>p?.remove()));const u=In();n.push(()=>u.destroy());const l=pn(e.payload,{getVolume:()=>Bt(),getTheme:()=>typeof document<"u"&&document.documentElement.classList.contains("dark")?"907X DARK":"TP-7 SILVER",getFx:()=>{const r=$t();return Ht.find(S=>S.id===r)?.label??r.toUpperCase()},getScanlines:()=>M,getUptimeDays:()=>e.payload?.exposure.uptimeDays??913,getBootTimeMs:()=>m}),v=An(l,u,e.payload);n.push(()=>v.destroy());const I=bn(l,u);n.push(()=>I.destroy());const C=Nn({getTapeState:()=>t.getState(),stats:v,pet:I,initialApp:g});n.push(()=>C.destroy()),t.subscribe&&n.push(t.subscribe(()=>C.notify()));const H=C.registerKillHandler(2,()=>{t.getState().playing&&t.toggle(),u.toast("TAPE PAUSED","info")});n.push(H);const F=C.registerKillHandler(3,()=>{v.resetLocal(),u.toast("STATS LOCAL","info")});n.push(F);const ee=C.registerKillHandler(4,()=>{I.getState().sleeping||I.toggleSleep(),u.toast("UNIT-07 SLEEP","info")});n.push(ee);const oe=()=>{const r=v.getState(),S=r.source==="github",R=I.getState();e.screenEl.dataset.ghActive=String(S),y&&(y.dataset.active=String(S),y.setAttribute("aria-hidden",String(!S))),e.onDaemonChange?.({ghActive:S,ghHandle:r.handle,petLevel:R.level,petMood:R.mood})};n.push(v.subscribe(oe)),n.push(I.subscribe(oe));let se={appId:X[0]?.id??"archive",index:0};const re=u.on("home:focus",r=>{se={appId:r.appId,index:r.index}});n.push(re);const q=$n(i,{onReveal:()=>{u.emit("home:wake",{ts:Date.now()})}});n.push(()=>q.destroy());const we=(r=!1)=>{o.aborted||q.play(r)},Ue=u.on("ui:reboot",({force:r})=>{we(!!r)});n.push(Ue);const je=u.subscribeToast(r=>{p&&(r?(p.textContent=r.message,p.dataset.tone=r.tone,p.dataset.active="true"):p.dataset.active="false")});n.push(je);const ne=()=>{if(x)try{const r=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Shanghai",hour:"2-digit",minute:"2-digit",hour12:!1});x.textContent=r.format(new Date)}catch{const r=new Date;x.textContent=`${String(r.getHours()).padStart(2,"0")}:${String(r.getMinutes()).padStart(2,"0")}`}};if(x&&typeof window<"u"){ne();const r=window.setInterval(ne,1e3);n.push(()=>window.clearInterval(r))}const Ie=()=>{O!==null&&(window.clearTimeout(O),O=null)},ie=()=>{b!==null&&(window.clearTimeout(b),b=null)};n.push(()=>{delete e.viewportEl.dataset.lizosTransition}),n.push(Ie,ie);const ae=r=>{o.aborted||(ie(),r?(d&&(d.textContent=r,d.dataset.active="true"),e.dockEl&&(e.dockEl.dataset.osd="true"),typeof window<"u"&&(b=window.setTimeout(()=>{b=null,!o.aborted&&(d&&(d.dataset.active="false"),e.dockEl&&delete e.dockEl.dataset.osd)},Hn))):(d&&(d.dataset.active="false"),e.dockEl&&delete e.dockEl.dataset.osd),u.emit("osd",{text:r}))},de=r=>{M=r,e.screenEl.dataset.scanlines=r?"on":"off";const S=e.scanlinesEl??e.screenEl.querySelector(".hh-lcd-scanlines");S&&(S.style.display=r?"":"none");try{window.localStorage.setItem(Vt,r?"on":"off")}catch{}};de(M);const Ne=r=>{switch(r){case"archive":return`${String(e.payload?.frames?.length||4).padStart(2,"0")} CH`;case"sys":return document.documentElement.classList.contains("dark")?"907X":"TP-7";case"pet":{const S=I.getState(),R=S.sleeping?"SLEEP":S.mood==="IDLE"&&t.getState().playing?"GROOVE":S.mood;return`LVL ${String(S.level).padStart(2,"0")} · ${R}`}case"arcade":{const S=Dn(l),R=Math.max(S.hiTetris,S.hiMario);return R>0?`HI ${R}`:void 0}}},he=()=>{const r={};for(const S of X){if(S.id==="stats"){const j=v.getState();r.stats=j.source==="github"&&j.handle?`@${j.handle}`:j.events>=1e3?`${(j.events/1e3).toFixed(1)}K`:String(j.events);continue}const _=h.get(S.id)?.getBadgeText?.()??Ne(S.id);r[S.id]=_&&_.trim()?_.trim():S.defaultBadge}return r},pe={get payload(){return e.payload},signal:o,vfs:l,proc:C,bus:u,stats:v,pet:I,getActiveApp(){return g},openApp:le,goBack:ve,navigate(r){e.navigate(r)},scrollToSlide(r){e.scrollToSlide(r)},openBootDeck(){e.openBootDeck()},playWakeSequence:we,getFocusedHomeApp(){return{...se}},setModeLabel(r){k&&!E&&(k.textContent=r)},setDockHint(r){e.dockHintEl&&!E&&(e.dockHintEl.textContent=r)},setSoftAction(r){z=r,e.softOpenEl&&!E&&(e.softOpenEl.innerHTML=r)},showOsd(r){ae(r)},syncRightWingChannel(r,S){g==="archive"&&e.syncRightWingChannel(r,S)},setScanlinesEnabled(r){de(r),u.emit("sys:scanlines",{enabled:r})},getScanlinesEnabled(){return M},getTapeState(){return t.getState()},getTapeMeterLevels(){return t.getMeterLevels()},toggleTape(){t.toggle(),C.notify()},prevTape(){t.prev(),C.notify()},nextTape(){t.next(),C.notify()},focusChassis(){e.chassisEl?.focus({preventScroll:!0})},getHomeSummary:he};e.viewportEl.querySelectorAll(".hh-view").forEach(r=>{r.style.display="none",r.setAttribute("aria-hidden","true")});const Oe=e.appMenuEl&&e.appMenuEl.parentElement===e.viewportEl?e.appMenuEl:e.viewportEl.querySelector("[data-lizos-loader]"),Re=r=>{const S=document.createElement("div");S.className="lizos-app-view",S.dataset.lizosAppView=r.id,S.dataset.active=String(r.id===g),Oe&&Oe.parentElement===e.viewportEl?e.viewportEl.insertBefore(S,Oe):e.viewportEl.appendChild(S);try{r.mount(S,pe)}catch(R){S.remove();try{r.destroy?.()}catch{}throw R}h.set(r.id,r),a.set(r.id,S),n.push(()=>S.remove(),()=>r.destroy?.(),()=>r.onDeactivate?.())};if(e.apps.forEach(Re),!h.has(g)){const r=e.apps[0];r&&(g=r.id)}const xe=()=>X.filter(r=>e.loadApp||h.has(r.id)),Ae=()=>{const r=e.appMenuEl;if(!r)return;const S=xe(),R=r.querySelector("[data-lizos-app-list]")||r.children[1];if(R instanceof HTMLElement){const _=he();R.innerHTML=S.map((j,Z)=>{const ce=Z===A,Q=_[j.id]||j.defaultBadge,Te=lt(j.id,13);return`
            <button type="button" class="lizos-row" data-app-item="${Z}" data-app-mode="${j.id}" data-active="${ce?"true":"false"}" style="padding:2.5px 6px;font-size:9px;">
              <span style="display:inline-flex;align-items:center;gap:5px;min-width:0;">
                <span style="color:${ce?"#E05320":"#8E99A8"};">${j.num}</span>
                <span style="display:inline-flex;flex-shrink:0;">${Te}</span>
                <span>${be(j.label)}</span>
              </span>
              <span style="font-size:8px;color:${ce?"#E05320":"#8E99A8"};">${be(Q)} · ${be(j.subtitle)}</span>
            </button>
          `}).join("")}r.dataset.open=String(E),r.setAttribute("aria-hidden",String(!E))},U=()=>{E?(k&&(k.textContent="APPS"),e.dockHintEl&&(e.dockHintEl.textContent="↑↓ APP · ← ESC · ● RUN"),e.softOpenEl&&(e.softOpenEl.innerHTML='<span class="text-[#E05320]">●</span> RUN'),e.softRightEl&&(e.softRightEl.textContent="↩ CLOSE")):(k&&(k.textContent=g==="home"?"MAIN":g.toUpperCase()),e.softRightEl&&(e.softRightEl.textContent=g==="term"?"↩ BACK":">_ TERM"),e.softOpenEl&&(e.softOpenEl.innerHTML=z))};let ue=null;const me=()=>ue?(ue=null,e.viewportEl.removeAttribute("aria-busy"),!0):!1;n.push(me);const J=(r,S=!1)=>{if(!o.aborted){if(me(),E=r,r){const _=xe().findIndex(j=>j.id===g);A=_>=0?_:0}if(Ae(),U(),!r){const R=h.get(g);k&&R?.getBadgeText&&(k.textContent=R.getBadgeText()),R?.onActivate?.(L)}S&&$("tick"),e.onStateChange?.({activeApp:g,drawerOpen:E})}};e.appMenuEl&&e.appMenuEl.addEventListener("click",r=>{const S=r.target instanceof Element?r.target:null;if(!S)return;if(S.closest("[data-app-home]")){$("click"),V(.75,"click"),J(!1,!1),le("home",{pushHistory:!1}),e.chassisEl?.focus({preventScroll:!0});return}const R=S.closest("[data-app-mode]");if(R?.dataset.appMode){const _=R.dataset.appMode;$("click"),V(.85,"latch"),J(!1,!1),le(_,{pushHistory:!0}),e.chassisEl?.focus({preventScroll:!0})}},{signal:o});const ke=()=>{if(Ie(),ze()){delete e.viewportEl.dataset.lizosTransition;return}delete e.viewportEl.dataset.lizosTransition,e.viewportEl.offsetWidth,e.viewportEl.dataset.lizosTransition="active",O=window.setTimeout(()=>{O=null,o.aborted||delete e.viewportEl.dataset.lizosTransition},120)};function le(r,S){if(o.aborted)return;me();const R=h.get(r);if(!R){if(r==="home"||!e.loadApp)return;const Q=Symbol(r);ue=Q,e.viewportEl.setAttribute("aria-busy","true"),e.loadApp(r).then(Te=>{o.aborted||ue!==Q||(Re(Te()),le(r,S))}).catch(Te=>{o.aborted||ue!==Q||(me(),console.error("LizOS app load failed",r,Te),u.toast(`${r.toUpperCase()} · LOAD FAILED`,"accent"))});return}const _=g,j=h.get(_),Z=S?.pushHistory!==!1;if(E&&(E=!1,Ae()),Z&&_!==r){const Q=f[f.length-1];(!Q||Q.app!==_||Q.subLaunch!==L)&&(f.push({app:_,subLaunch:L}),f.length>24&&f.shift())}if(_!==r){j?.onDeactivate?.();const Q=a.get(_);Q&&(Q.dataset.active="false")}g=r,L=r==="term"?void 0:S?.subLaunch,e.screenEl.dataset.hhMode=r;const ce=a.get(r);ce&&(ce.dataset.active="true"),C.setForeground(r),U(),R.onActivate?.(S?.subLaunch),u.emit("app:open",{app:r,prevApp:_,subLaunch:S?.subLaunch}),_!==r&&ke(),e.onStateChange?.({activeApp:g,drawerOpen:E})}function ve(){if(o.aborted||me())return;if(E){J(!1,!0),V(.6,"click");return}const r=f.pop();if(r&&h.has(r.app)&&r.app!==g){$("tick"),V(.6,"click"),le(r.app,{pushHistory:!1,subLaunch:r.subLaunch});return}if(g!=="home"&&h.has("home")){$("tick"),V(.65,"click"),le("home",{pushHistory:!1});return}$("microTick")}return e.screenEl.dataset.hhMode=g,a.forEach((r,S)=>{r.dataset.active=String(S===g)}),C.setForeground(g),oe(),Ae(),U(),h.get(g)?.onActivate?.(L),i&&q.play(!1),{host:pe,getActiveApp(){return g},getActiveController(){return h.get(g)},openApp:le,goBack:ve,handleDpad(r){if(o.aborted)return;if(q.isPlaying()){q.skip();return}if(E){const _=xe();if(r==="left"){J(!1,!0),V(.6,"click");return}if(r==="right"){const Z=_[A];Z&&($("latch"),V(.85,"latch"),le(Z.id,{pushHistory:!0}));return}const j=r==="up"?-1:1;_.length>0&&(A=(A+j+_.length)%_.length,Ae(),$("tick"),V(.45,"tick"));return}!(h.get(g)?.onDpad?.(r)??!1)&&r==="left"&&ve()},handleDpadHold(r,S){o.aborted||E||q.isPlaying()||h.get(g)?.onDpadHold?.(r,S)},handleConfirm(){if(!o.aborted){if(q.isPlaying()){q.skip();return}if(E){const r=xe()[A];r&&($("latch"),V(.85,"latch"),le(r.id,{pushHistory:!0}));return}h.get(g)?.onConfirm?.()}},handleBack(){if(o.aborted||me())return;if(q.isPlaying()){q.skip();return}if(E){J(!1,!0),V(.6,"click");return}(h.get(g)?.onBack?.()??!1)||ve()},handleKeyDown(r){if(o.aborted)return!1;if(q.isPlaying())return r.preventDefault(),r.stopPropagation(),q.skip(),!0;const S=r.target;return S&&(S.tagName==="INPUT"||S.tagName==="TEXTAREA")?!1:!E&&(h.get(g)?.onKeyDown?.(r)??!1)?!0:r.key==="ArrowUp"?(r.preventDefault(),this.handleDpad("up"),!0):r.key==="ArrowDown"?(r.preventDefault(),this.handleDpad("down"),!0):r.key==="ArrowLeft"?(r.preventDefault(),this.handleDpad("left"),!0):r.key==="ArrowRight"?(r.preventDefault(),this.handleDpad("right"),!0):r.key==="Enter"||r.key===" "?S?.tagName==="BUTTON"||S?.tagName==="A"?!1:(r.preventDefault(),this.handleConfirm(),!0):r.key==="Escape"?(r.preventDefault(),this.handleBack(),!0):r.key==="t"||r.key==="T"?(r.preventDefault(),E&&J(!1,!1),g==="term"?ve():($("tick"),V(.8,"click"),le("term",{pushHistory:!0})),!0):r.key==="m"||r.key==="M"?(r.preventDefault(),V(.8,"click"),J(!E,!0),!0):!1},handleKeyUp(r){o.aborted||E||h.get(g)?.onKeyUp?.(r)},getOsd(r,S=""){return E?r==="up"||r==="down"?"NAV ↑↓ · 选择应用模块":r==="right"||r==="exec"?"ENT · 启动选中应用":r==="left"||r==="return"||r==="menu"?"BACK · 关闭应用抽屉":S:h.get(g)?.getOsd?.(r)??S},showOsd:ae,toggleDrawer(r){if(q.isPlaying()){q.skip();return}J(r??!E,!0)},isDrawerOpen(){return E},destroy:s}}const qn={archive:()=>Fe(()=>import("./archive.BcmFg-4A.js"),__vite__mapDeps([0,1,2,3,4,5,6])).then(e=>e.createArchiveApp),stats:()=>Fe(()=>import("./stats.BMfeo85o.js"),__vite__mapDeps([7,1,2,3,4,5,6])).then(e=>e.createStatsApp),term:()=>Fe(()=>import("./term.DuN4pxZX.js"),__vite__mapDeps([8,1,2,3,4,5,6])).then(e=>e.createTermApp),pet:()=>Fe(()=>import("./pet.DCtCodkx.js"),__vite__mapDeps([9,1,2,3,4])).then(e=>e.createPetApp),arcade:()=>Fe(()=>import("./arcade.BAOlVTeA.js"),__vite__mapDeps([10,4,1,2,3,5,6])).then(e=>e.createArcadeApp),sys:()=>Fe(()=>import("./sys.CYZSo2Iv.js"),__vite__mapDeps([11,1,2,3,4])).then(e=>e.createSysApp)};let Qe=null,at=null;function Kt(){const e=document.getElementById("island-console-hub");if(!e||e===at)return;const o=e.querySelector("[data-hh-screen]"),n=e.querySelector("[data-lizos-viewport]");if(!o||!n)return;Qe?.(),at=e;const s=new AbortController,{signal:t}=s;let m=null;try{e.dataset.hhPayload&&(m=JSON.parse(e.dataset.hhPayload))}catch{}const h=e.querySelector('[data-ambient-canvas="hub"]'),a=e.querySelector("[data-hero-tilt-stage]"),f=e.querySelector("[data-hh-chassis]"),g=e.querySelector("[data-hh-scanlines]"),L=e.querySelector("[data-lizos-mode]"),E=e.querySelector("[data-lizos-daemon-gh]"),A=e.querySelector("[data-lizos-boot]"),M=e.querySelector("[data-lizos-clock]"),O=e.querySelector("[data-lizos-app-menu]"),b=e.querySelector("[data-lizos-toast]"),z=e.querySelector("[data-lizos-dock-osd]"),k=[...e.querySelectorAll("[data-hh-btn]")],x=e.querySelector("[data-hh-jog]"),i=e.querySelector("[data-hh-jog-rotor]"),y=e.querySelector("[data-hh-screen-placeholder]"),d=e.querySelector("[data-hh-zoom-toggle]"),p=e.querySelector("#hh-screen-zoom-modal"),u=p?.querySelector("[data-hh-zoom-shell]")??null,l=p?.querySelector("[data-hh-zoom-mount]")??null,v=p?.querySelector("[data-hh-zoom-scale]")??null,I=p?.querySelector("[data-hh-zoom-close]")??null,C=p?[...p.querySelectorAll("[data-zoom-btn]")]:[];p&&p.parentElement!==document.body&&document.body.appendChild(p);const H=h?Qt(h,{variant:"hub",pointerTarget:e}):()=>{},F=_t();let ee=null,oe=null,se=null,re=null,q=0,we=null;const Ue=()=>{O&&(O.inert=O.dataset.open!=="true")};O&&(Ue(),typeof MutationObserver<"u"&&(we=new MutationObserver(Ue),we.observe(O,{attributes:!0,attributeFilter:["data-open"]}))),f&&(f.addEventListener("focusin",()=>{f.dataset.hhEngaged="true"},{signal:t}),f.addEventListener("focusout",c=>{const w=c.relatedTarget;w instanceof Node&&f.contains(w)||(f.dataset.hhEngaged="false")},{signal:t}));let je=!1;try{je=window.sessionStorage.getItem("lizos-boot-played")==="1"}catch{}ze()||(f&&(f.dataset.hhPoweron="on",se=window.setTimeout(()=>{se=null,!t.aborted&&f&&delete f.dataset.hhPoweron},900)),je&&(o.dataset.crtWake="on",oe=window.setTimeout(()=>{oe=null,t.aborted||delete o.dataset.crtWake},460)));const ne=(c,w,D)=>Math.max(w,Math.min(D,c)),Ie=!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches);let ie=null,ae=null,de=null,Ne=0,he=null,pe=!1;if(a&&f&&!ze()){const c=()=>{const N=ie?.getValue()??0,Y=ae?.getValue()??0,T=de?.getValue()??0,B=ne(N/28,-1,1),G=ne(Y/28,-1,1),He=ne(T/22,-.2,1),De=Math.max(0,He),xt=Math.max(Math.abs(B),Math.abs(G),De),Jt=ne(Ne*.32+G,-1,1),Zt=Math.max(xt,Math.abs(Ne)*.35);f.style.setProperty("--hh-rx",`${N.toFixed(3)}deg`),f.style.setProperty("--hh-ry",`${Y.toFixed(3)}deg`),f.style.setProperty("--hh-tz",`${T.toFixed(2)}px`),f.style.setProperty("--hh-rx-n",B.toFixed(4)),f.style.setProperty("--hh-ry-n",G.toFixed(4)),f.style.setProperty("--hh-tilt-mag",xt.toFixed(4)),f.style.setProperty("--hh-sheen-x",Jt.toFixed(4)),f.style.setProperty("--hh-sheen-o",Zt.toFixed(4)),a.style.setProperty("--hh-shadow-x",`${(6-G*16).toFixed(2)}px`),a.style.setProperty("--hh-shadow-y",`${(De*10).toFixed(2)}px`),a.style.setProperty("--hh-shadow-sx",(1+De*.14-Math.abs(G)*.05).toFixed(4)),a.style.setProperty("--hh-shadow-sy",(1+De*.22).toFixed(4)),a.style.setProperty("--hh-shadow-o",ne(1-De*.34-Math.abs(B)*.14,.45,1).toFixed(4)),a.style.setProperty("--hh-lift-n",De.toFixed(4))},w={value:0,stiffness:150,damping:26,mass:1.35,precision:.01,onUpdate:c};ie=new rt(w),ae=new rt(w),de=new rt({value:0,stiffness:160,damping:25,mass:1.3,precision:.02,onUpdate:c}),a.__hhPoseMoving=()=>!!(ie?.isMoving()||ae?.isMoving()||de?.isMoving()),c();let D=0,W=0,P=[];const K=(N,Y,T)=>{P.push({t:N,rx:Y,ry:T});const B=N-80;for(;P.length>2&&P[0].t<B;)P.shift()},te=()=>{if(P.length<2)return{vx:0,vy:0};const N=P[0],Y=P[P.length-1],T=(Y.t-N.t)/1e3;return T<=.005?{vx:0,vy:0}:{vx:(Y.rx-N.rx)/T,vy:(Y.ry-N.ry)/T}};if(!Ie){let N=0;const Y=()=>{q=0,Ne=N,c()};a.addEventListener("pointermove",T=>{if(he!==null)return;const B=a.getBoundingClientRect();B.width<=0||(N=ne(((T.clientX-B.left)/B.width-.5)*2,-1,1),q||(q=window.requestAnimationFrame(Y)))},{passive:!0,signal:t}),a.addEventListener("pointerleave",()=>{he===null&&(N=0,q||(q=window.requestAnimationFrame(Y)))},{passive:!0,signal:t})}const Me=[...k],ge=()=>{pe||(ie?.setTarget(0),ae?.setTarget(0),de?.setTarget(0))};Me.forEach(N=>{N.addEventListener("pointerdown",Y=>{if(Y.button!==0||pe)return;const T=f.getBoundingClientRect(),B=N.getBoundingClientRect();if(T.width<=0||T.height<=0)return;const G=((B.left+B.width/2-T.left)/T.width-.5)*2,He=((B.top+B.height/2-T.top)/T.height-.5)*2;ae?.setTarget(ne(G*2.2,-2.4,2.4)),ie?.setTarget(ne(-He*2,-2.2,2.2)),de?.setTarget(-3)},{passive:!0,signal:t}),N.addEventListener("pointerup",ge,{passive:!0,signal:t}),N.addEventListener("pointercancel",ge,{passive:!0,signal:t}),N.addEventListener("pointerleave",ge,{passive:!0,signal:t})}),f.addEventListener("pointerdown",N=>{if(!(N.button!==0||he!==null||N.target?.closest("button, [data-hh-jog], [data-hh-screen], a, input"))){he=N.pointerId,D=N.clientX,W=N.clientY,pe=!1,P=[];try{f.setPointerCapture(N.pointerId)}catch{}}},{signal:t}),f.addEventListener("pointermove",N=>{if(N.pointerId!==he)return;const Y=N.clientX-D,T=N.clientY-W;if(!pe){if(Math.hypot(Y,T)<4)return;pe=!0,a.dataset.dragging="true",de?.setTarget(22),K(performance.now(),ie?.getValue()??0,ae?.getValue()??0)}const B=ne(Y*.22,-16,16),G=Ie?0:ne(-T*.14,-10,10);ae?.setTarget(B),ie?.setTarget(G),K(performance.now(),G,B)},{passive:!0,signal:t});const Ce=N=>{if(N.pointerId!==he)return;const Y=pe;he=null,pe=!1,delete a.dataset.dragging;try{f.hasPointerCapture(N.pointerId)&&f.releasePointerCapture(N.pointerId)}catch{}if(!Y)return;const{vx:T,vy:B}=te();P=[],de?.setTarget(0),ie?.setTarget(0,ne(T*.02,-40,40)),ae?.setTarget(0,ne(B*.02,-60,60))};f.addEventListener("pointerup",Ce,{signal:t}),f.addEventListener("pointercancel",Ce,{signal:t}),f.addEventListener("lostpointercapture",Ce,{signal:t})}const Oe=c=>{Re(!0);try{kt(c)}catch{window.location.href=c}};let Re=()=>{};const xe=c=>{window.dispatchEvent(new CustomEvent("field07:go-slide",{detail:{index:c}}))},Ae=()=>{window.dispatchEvent(new CustomEvent("field07:open-boot"))},U=Un({screenEl:o,viewportEl:n,apps:[rn()],async loadApp(c){return await qn[c]()},payload:m,initialApp:"home",chassisEl:f,modeLabelEl:L,clockEl:M,bootEl:A,daemonGhEl:E,dockOsdEl:z,toastEl:b,appMenuEl:O,scanlinesEl:g,navigate:Oe,scrollToSlide:xe,openBootDeck:Ae,syncRightWingChannel:()=>{},tape:{getState:()=>F.getState(),getMeterLevels:()=>F.getMeterLevels(),toggle:()=>F.toggle(),prev:()=>F.prev(),next:()=>F.next(),subscribe:c=>F.subscribe(c)}}),ue=c=>{e.querySelectorAll("[data-hh-legend]").forEach(w=>{w.dataset.hot=String(!!(c&&w.dataset.hhLegend===c))})},me=c=>{if(!c)return;const w=[...e.querySelectorAll(`[data-hh-legend="${c}"]`)];w.length&&(ee!==null&&window.clearTimeout(ee),w.forEach(D=>{D.dataset.pressed="true"}),ee=window.setTimeout(()=>{ee=null,t.aborted||w.forEach(D=>{delete D.dataset.pressed})},170))};let J=!1,ke=null,le="";const ve=()=>{if(!J||!l)return;const c=300,w=240,D=Math.min(window.innerWidth*.84,700),W=Math.min(window.innerHeight*.64,552),P=ne(Math.min(D/c,W/w),1.05,2.3);l.style.width=`${Math.round(c*P)}px`,l.style.height=`${Math.round(w*P)}px`,o.style.setProperty("--hh-zoom-scale",P.toFixed(3)),v&&(v.textContent=`${P.toFixed(1)}×`)},r=c=>{c==="up"||c==="down"||c==="left"||c==="right"?U.handleDpad(c):c==="return"?U.handleBack():c==="exec"?U.handleConfirm():c==="focus-term"?(V(.85,"click"),U.isDrawerOpen()&&U.toggleDrawer(!1),U.getActiveApp()==="term"?($("tick"),U.goBack()):($("tick"),U.openApp("term",{pushHistory:!0}))):c==="menu"&&(V(.85,"click"),U.toggleDrawer())},S=()=>{if(J||!p||!l||!f)return;const c=document.activeElement;ke=c instanceof HTMLElement?c:null,le=document.documentElement.style.overflow,y&&(y.hidden=!1),l.appendChild(o),o.dataset.zoomed="true",J=!0,ve(),d?.setAttribute("aria-expanded","true"),d?.setAttribute("aria-label","退出放大"),d?.setAttribute("title","退出放大 (ESC)"),p.hidden=!1,p.dataset.open="true",document.documentElement.style.overflow="hidden",$("click"),V(.8,"click"),u?.focus({preventScroll:!0}),window.dispatchEvent(new Event("resize"))},R=(c=!1)=>{!J||!p||!f||(J=!1,delete o.dataset.zoomed,o.style.removeProperty("--hh-zoom-scale"),y&&y.parentElement===f?(f.insertBefore(o,y),y.hidden=!0):f.appendChild(o),l&&(l.style.removeProperty("width"),l.style.removeProperty("height")),p.dataset.open="false",p.hidden=!0,document.documentElement.style.overflow=le,d?.setAttribute("aria-expanded","false"),d?.setAttribute("aria-label","放大掌机屏幕"),d?.setAttribute("title","放大屏幕 (ESC 退出)"),c||($("tick"),(ke&&ke.isConnected?ke:f).focus({preventScroll:!0})),ke=null,window.dispatchEvent(new Event("resize")))};Re=R,d?.addEventListener("click",c=>{c.stopPropagation(),J?R():S()},{signal:t}),I?.addEventListener("click",()=>R(),{signal:t}),p?.addEventListener("click",c=>{c.target===p&&R()},{signal:t}),C.forEach(c=>{const w=c.dataset.zoomBtn||"";if(w==="left"||w==="right"){let D=!1;const W=()=>{D&&(D=!1,U.handleDpadHold(w,!1))};c.addEventListener("pointerdown",P=>{P.button===0&&(D=!0,U.handleDpadHold(w,!0))},{signal:t}),c.addEventListener("pointerup",W,{signal:t}),c.addEventListener("pointercancel",W,{signal:t}),c.addEventListener("pointerleave",W,{signal:t})}c.addEventListener("click",D=>{r(w),D.detail>0&&(c.blur(),u?.focus({preventScroll:!0}))},{signal:t})}),window.addEventListener("keydown",c=>{J&&c.key==="Escape"&&(c.preventDefault(),c.stopPropagation(),R())},{capture:!0,signal:t}),p?.addEventListener("keydown",c=>{if(!J)return;const w=c.target;w&&(w.tagName==="INPUT"||w.tagName==="TEXTAREA")||U.handleKeyDown(c)},{signal:t}),p?.addEventListener("keyup",c=>{if(!J)return;const w=c.target;w&&(w.tagName==="INPUT"||w.tagName==="TEXTAREA")||U.handleKeyUp(c)},{signal:t}),window.addEventListener("resize",()=>{J&&ve()},{passive:!0,signal:t}),k.forEach(c=>{const w=c.dataset.hhBtn||"",D=c.dataset.hhOsd||"",W=c.dataset.hhGroup||null;if(D){const P=()=>{const te=U.getOsd(w,D);U.showOsd(te||null),ue(te?W:null)},K=()=>{U.showOsd(null),ue(null)};c.addEventListener("pointerenter",P,{signal:t}),c.addEventListener("pointerleave",K,{signal:t}),c.addEventListener("focus",P,{signal:t}),c.addEventListener("blur",K,{signal:t})}if(w==="left"||w==="right"){let P=!1;const K=()=>{P&&(P=!1,U.handleDpadHold(w,!1))};c.addEventListener("pointerdown",te=>{te.button===0&&(P=!0,U.handleDpadHold(w,!0))},{signal:t}),c.addEventListener("pointerup",K,{signal:t}),c.addEventListener("pointercancel",K,{signal:t}),c.addEventListener("pointerleave",K,{signal:t})}c.addEventListener("click",P=>{me(W),r(w),P.detail>0&&(U.showOsd(null),ue(null),c.blur(),f?.focus({preventScroll:!0}))},{signal:t})}),f?.addEventListener("keydown",c=>{const w=c.target;w&&(w.tagName==="INPUT"||w.tagName==="TEXTAREA")||w?.closest("[data-hh-jog]")||U.handleKeyDown(c)},{signal:t}),f?.addEventListener("keyup",c=>{const w=c.target;w&&(w.tagName==="INPUT"||w.tagName==="TEXTAREA")||w?.closest("[data-hh-jog]")||U.handleKeyUp(c)},{signal:t});let _=0,j=!1,Z=0,ce=null,Q=0;const Te=78,Pe=c=>{_=c,i&&(i.style.transform=`rotate(${c.toFixed(1)}deg)`)};let yt="",bt=-1;const et=c=>{const w=Math.max(0,Math.min(1,c.progress)),D=Math.round(w*100),W=String(c.playing);W!==yt&&(yt=W,o.dataset.playing=W,x&&(x.dataset.playing=W)),D!==bt&&(bt=D,x&&x.setAttribute("aria-valuenow",String(D)))},qe=()=>{ce!==null&&(window.cancelAnimationFrame(ce),ce=null),Q=0,i&&delete i.dataset.spinning},wt=c=>{if(t.aborted||document.hidden){qe();return}const w=Q>0?Math.min(.05,Math.max(.001,(c-Q)/1e3)):1/60;Q=c;const D=F.getState();et(D),!ze()&&!j?(D.playing?Z+=(Te-Z)*Math.min(1,w*8.5):(Z*=Math.exp(-w*4.8),Math.abs(Z)<.8&&(Z=0)),Z>.1?(i&&(i.dataset.spinning="true"),Pe((_+Z*w)%36e4)):!D.playing&&i&&delete i.dataset.spinning):i&&delete i.dataset.spinning,D.playing||Math.abs(Z)>.8?ce=window.requestAnimationFrame(wt):qe()},tt=()=>{ce===null&&!document.hidden&&(Q=0,ce=window.requestAnimationFrame(wt))};et(F.getState()),F.getState().playing&&tt();const Xt=F.subscribe(c=>{t.aborted||(et(c),(c.playing||Math.abs(Z)>.8)&&tt())});if(x&&i){const c=x.dataset.hhOsd||"REEL · 单击播放/暂停 · 旋转搓带调进度",w=()=>{U.showOsd(c),ue("jog")},D=()=>{U.showOsd(null),ue(null)};x.addEventListener("pointerenter",w,{signal:t}),x.addEventListener("pointerleave",D,{signal:t}),x.addEventListener("focus",w,{signal:t}),x.addEventListener("blur",D,{signal:t});let W=0,P=0,K=0,te=!1,Me=0,ge=null;const Ce=T=>{const B=x.getBoundingClientRect(),G=B.left+B.width/2,He=B.top+B.height/2;return Math.atan2(T.clientY-He,T.clientX-G)*180/Math.PI};x.addEventListener("pointerdown",T=>{if(!(T.button!==0||j)){j=!0,ge=T.pointerId,te=!1,P=T.clientX,K=T.clientY,W=Ce(T),Me=0,i.dataset.dragging="true";try{x.setPointerCapture(T.pointerId)}catch{}}},{signal:t}),x.addEventListener("pointermove",T=>{if(!j||ge!==null&&T.pointerId!==ge)return;Math.hypot(T.clientX-P,T.clientY-K)>4&&(te=!0);const B=Ce(T);let G=B-W;G>180&&(G-=360),G<-180&&(G+=360),W=B,Pe(_+G),Me+=G,F.scrubByDeltaSec(G/360*24),Math.abs(Me)>=18&&($("microTick"),V(.4,"tick"),Me=0)},{signal:t});const N=T=>{if(!(!j||ge!==null&&T.pointerId!==ge)){j=!1,ge=null,delete i.dataset.dragging;try{x.hasPointerCapture(T.pointerId)&&x.releasePointerCapture(T.pointerId)}catch{}T.type==="pointerup"&&!te&&(F.toggle(),$("click"),me("jog"),V(.8,"latch")),document.activeElement===x&&x.blur()}};x.addEventListener("pointerup",N,{signal:t}),x.addEventListener("pointercancel",N,{signal:t}),x.addEventListener("lostpointercapture",N,{signal:t});let Y=0;x.addEventListener("wheel",T=>{if(Math.abs(T.deltaY)<4)return;T.preventDefault(),T.stopPropagation();const B=Date.now();if(B-Y<70)return;Y=B;const G=T.deltaY>=0?1:-1;F.scrubByDeltaSec(G*3),Pe(_+G*18),$("microTick"),V(.35,"tick")},{passive:!1,signal:t}),x.addEventListener("keydown",T=>{T.key==="ArrowRight"||T.key==="ArrowUp"?(T.preventDefault(),F.scrubByDeltaSec(5),Pe(_+20),$("microTick")):T.key==="ArrowLeft"||T.key==="ArrowDown"?(T.preventDefault(),F.scrubByDeltaSec(-5),Pe(_-20),$("microTick")):(T.key==="Enter"||T.key===" ")&&(T.preventDefault(),F.toggle(),$("click"),me("jog"),V(.8,"latch"))},{signal:t})}const vt=e.querySelector("[data-hero-copy-rss]"),We=e.querySelector("[data-hero-copy-rss-label]");vt?.addEventListener("click",async()=>{const c=vt.dataset.rssUrl||`${window.location.origin}/rss.xml`,w=await en(c);if(!t.aborted){if(!w){kt("/subscribe");return}$("click"),We&&(We.textContent="已复制 ✓"),re!==null&&window.clearTimeout(re),re=window.setTimeout(()=>{re=null,!t.aborted&&We&&(We.textContent="复制 RSS")},1800)}},{signal:t}),e.querySelector("[data-hub-scroll-down]")?.addEventListener("click",()=>{$("tick"),xe(1)},{signal:t}),document.addEventListener("visibilitychange",()=>{document.hidden?qe():!t.aborted&&(F.getState().playing||Math.abs(Z)>.8)&&tt()},{signal:t});const Et=e.querySelector("[data-hero-terminal]"),$e=e.querySelector("[data-hero-term-cycle]"),St=e.querySelector("[data-hero-cursor-cycle]");let Le=null,nt=!1,Ee="typing",Se=0,Ge=0,Ye=!1;const ot=()=>{Le!==null&&(window.clearTimeout(Le),Le=null)};if(Et&&$e&&!ze()){let c=[];try{const K=JSON.parse(Et.dataset.termLines||"[]");Array.isArray(K)&&(c=K.filter(te=>typeof te=="string"&&te.length>0))}catch{}const w=(K,te)=>{ot(),Le=window.setTimeout(()=>{if(Le=null,!t.aborted){if(document.hidden){Ye=!0;return}K()}},te)},D=()=>{if(t.aborted||!$e||c.length===0)return;const K=c[Ge%c.length];if(Ee==="typing")if(Se<K.length){Se+=1,$e.textContent=K.slice(0,Se);const te=Se%3*5;w(D,26+te)}else Ee="hold",w(D,3200);else Ee==="hold"?(Ee="deleting",w(D,16)):Ee==="deleting"?Se>0?(Se-=1,$e.textContent=K.slice(0,Se),w(D,16)):(Ee="gap",Ge=(Ge+1)%c.length,w(D,260)):(Ee="typing",w(D,28))},W=()=>{nt||t.aborted||c.length===0||(nt=!0,Ee="typing",Se=0,Ge=0,$e.textContent="",St&&(St.hidden=!1),w(D,60))},P=document.getElementById("boot-deck-overlay");P&&!P.classList.contains("hidden")?window.addEventListener("field07:boot-entered",W,{once:!0,signal:t}):w(W,140),document.addEventListener("visibilitychange",()=>{document.hidden?Le!==null&&(ot(),Ye=!0):Ye&&!t.aborted&&(Ye=!1,nt?w(D,120):W())},{signal:t})}Qe=()=>{ot(),R(!0),p&&p.parentElement===document.body&&p.remove(),we?.disconnect(),we=null,U.destroy(),qe(),Xt(),H(),q&&(window.cancelAnimationFrame(q),q=0),se!==null&&(window.clearTimeout(se),se=null),f&&delete f.dataset.hhPoweron,ie?.stop(),ae?.stop(),de?.stop(),ie=null,ae=null,de=null,re!==null&&(window.clearTimeout(re),re=null),a&&(delete a.dataset.dragging,delete a.__hhPoseMoving),oe!==null&&(window.clearTimeout(oe),oe=null),ee!==null&&(window.clearTimeout(ee),ee=null),s.abort(),at=null}}document.addEventListener("astro:page-load",Kt);document.addEventListener("astro:before-swap",()=>{Qe?.(),Qe=null});document.readyState!=="loading"&&Kt();export{Cn as A,Mn as M,Ln as T,Fe as _,be as e,gt as i,Dn as r};
