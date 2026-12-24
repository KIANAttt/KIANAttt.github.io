const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["_astro/archive.DjkXg-wh.js","_astro/tape-player.Clm5G_Gk.js","_astro/site.2oQ2yeHP.js","_astro/motion.CseWOWQ-.js","_astro/sound.CevPWB1g.js","_astro/router.2W7FzLmj.js","_astro/prose.Ceq7RY-R.js","_astro/stats.Bhf1kS14.js","_astro/term.CiUAt9_8.js","_astro/pet.DCtCodkx.js","_astro/arcade.RHjhCE1E.js","_astro/sys.CYZSo2Iv.js"])))=>i.map(i=>d[i]);
import{n as ht}from"./router.2W7FzLmj.js";import{e as Y,a as Mt,F as Lt,g as Dt,m as jt}from"./tape-player.Clm5G_Gk.js";import{p as Le,S as Xe}from"./motion.CseWOWQ-.js";import{p as R,g as Ct}from"./sound.CevPWB1g.js";import{c as Wt}from"./prose.Ceq7RY-R.js";import"./site.2oQ2yeHP.js";const qt="modulepreload",Gt=function(e){return"/"+e},mt={},Me=function(o,n,s){let t=Promise.resolve();if(n&&n.length>0){let p=function(g){return Promise.all(g.map(M=>Promise.resolve(M).then(v=>({status:"fulfilled",value:v}),v=>({status:"rejected",reason:v}))))};document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),f=a?.nonce||a?.getAttribute("nonce");t=p(n.map(g=>{if(g=Gt(g),g in mt)return;mt[g]=!0;const M=g.endsWith(".css"),v=M?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${g}"]${v}`))return;const A=document.createElement("link");if(A.rel=M?"stylesheet":qt,M||(A.as="script"),A.crossOrigin="",A.href=g,f&&A.setAttribute("nonce",f),document.head.appendChild(A),M)return new Promise((L,N)=>{A.addEventListener("load",L),A.addEventListener("error",()=>N(new Error(`Unable to preload CSS for ${g}`)))})}))}function m(p){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=p,window.dispatchEvent(a),!a.defaultPrevented)throw p}return t.then(p=>{for(const a of p||[])a.status==="rejected"&&m(a.reason);return o().catch(m)})},V=[{id:"archive",num:"01",label:"ARCHIVE",subtitle:"内容档案",defaultBadge:"04 CH"},{id:"stats",num:"02",label:"STATS",subtitle:"代码统计",defaultBadge:"1.8K"},{id:"term",num:"03",label:"TERM",subtitle:"交互终端",defaultBadge:"ZSH"},{id:"pet",num:"04",label:"PET",subtitle:"伴生核心",defaultBadge:"UNIT-07"},{id:"arcade",num:"05",label:"ARCADE",subtitle:"掌机街机",defaultBadge:"2 PLAY"},{id:"sys",num:"06",label:"SYS",subtitle:"硬件设置",defaultBadge:"TP-7"}];function be(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function et(e,o=36){const n=Math.max(12,Math.round(o)),s=`width="${n}" height="${n}" viewBox="0 0 36 36" fill="none" aria-hidden="true"`;switch(e){case"archive":return`<svg ${s}>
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
      </svg>`}}const gt="lizos-home-css";function Yt(){if(typeof document>"u"||document.getElementById(gt))return;const e=document.createElement("style");e.id=gt,e.textContent=`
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
  `,document.head.appendChild(e)}function Vt(){let e=null,o=null,n=0,s=!1,t=null,m=null,p=null,a=null,f=null,g=null,M=null,v=[];const A=[],L=()=>{t!==null&&(window.clearInterval(t),t=null)},N=()=>{if(!e)return;const c=V[n]??V[0];c&&e.bus.emit("home:focus",{appId:c.id,index:n})},b=()=>{!o||Le()||(m!==null&&(window.clearTimeout(m),m=null),delete o.dataset.waking,o.offsetWidth,o.dataset.waking="true",m=window.setTimeout(()=>{m=null,o&&delete o.dataset.waking},300))},z=()=>{if(!e)return;const c=V[n]??V[0];c&&(a&&(a.innerHTML=et(c.id,56)),f&&(f.textContent=c.num),g&&(g.textContent=c.label),v.forEach((h,d)=>{const l=d===n;h.dataset.active=String(l),h.setAttribute("aria-selected",String(l))}))},k=()=>{if(!e)return;const c=V[n]??V[0];if(!c)return;const d=e.getHomeSummary()[c.id]||c.defaultBadge;M&&(M.textContent=d)},S=()=>{!s||!e||typeof window>"u"||t===null&&(t=window.setInterval(()=>{!s||!e||document.hidden||k()},600))},i=(c,h=!0)=>{if(V.length===0)return;n=(c%V.length+V.length)%V.length,z(),k(),h&&N()},y=c=>{if(!e||V.length===0)return;const h=(c%V.length+V.length)%V.length;i(h,!0);const d=V[h];R("latch"),Y(.85,"latch"),e.openApp(d.id,{pushHistory:!0})};return{id:"home",mount(c,h){Yt(),e=h,o=c,c.innerHTML="",c.className="lizos-app-view lizos-home",c.removeAttribute("style");const d=V[n]??V[0];c.innerHTML=`
        <div class="lizos-home-stage">
          <button
            type="button"
            class="lizos-home-hero"
            data-home-hero
            aria-label="Launch active module"
          >
            <span class="lizos-home-icon" data-home-icon>${d?et(d.id,56):""}</span>
            <span class="lizos-home-heading">
              <span class="lizos-home-index" data-home-index>${be(d?.num??"01")}</span>
              <span class="lizos-home-title" data-home-title>${be(d?.label??"ARCHIVE")}</span>
            </span>
            <span class="lizos-home-telemetry" data-home-telemetry>
              <span class="lizos-home-telemetry-pip" aria-hidden="true"></span>
              <span data-home-telemetry-text>${be(d?.defaultBadge??"04 CH")}</span>
            </span>
          </button>
        </div>
        <div class="lizos-home-rail" role="listbox" aria-label="Liz Folio 模块索引">
          ${V.map((l,w)=>`
              <button
                type="button"
                role="option"
                class="lizos-home-rail-item"
                data-lizos-home-rail="${w}"
                data-active="${w===n?"true":"false"}"
                aria-selected="${w===n?"true":"false"}"
                aria-label="${be(l.num)} ${be(l.label)}"
              >${be(l.num)}</button>
            `).join("")}
        </div>
      `,p=c.querySelector("[data-home-hero]"),a=c.querySelector("[data-home-icon]"),f=c.querySelector("[data-home-index]"),g=c.querySelector("[data-home-title]"),M=c.querySelector("[data-home-telemetry-text]"),v=[...c.querySelectorAll("[data-lizos-home-rail]")],p?.addEventListener("click",()=>{y(n),e?.focusChassis()},{signal:h.signal}),v.forEach((l,w)=>{l.addEventListener("click",()=>{y(w),e?.focusChassis()},{signal:h.signal})}),A.push(h.stats.subscribe(()=>{s&&k()}),h.pet.subscribe(()=>{s&&k()}),h.vfs.subscribe(()=>{s&&k()}),h.bus.on("proc:change",()=>{s&&k()}),h.bus.on("arcade:score",()=>{s&&k()}),h.bus.on("home:select",({index:l,open:w})=>{w?y(l):(i(l,!0),R("tick"),Y(.45,"tick"))}),h.bus.on("home:wake",()=>{b()})),document.addEventListener("visibilitychange",()=>{document.hidden?L():s&&(k(),S())},{signal:h.signal}),z(),k()},onActivate(){s=!0,e&&(e.setModeLabel("MAIN"),e.setDockHint("↑↓ RAIL · 1-6 JUMP · ● OPEN"),e.setSoftAction('<span class="text-[#E05320]">●</span> ENT'),z(),k(),N(),S())},onDeactivate(){s=!1,L()},onDpad(c){return c==="up"||c==="down"?(i(n+(c==="up"?-1:1),!0),R("tick"),Y(.45,"tick"),!0):c==="right"?(y(n),!0):(c==="left"&&R("microTick"),!1)},onConfirm(){return y(n),!0},onBack(){return!1},onKeyDown(c){return c.key>="1"&&c.key<="6"?(c.preventDefault(),y(Number(c.key)-1),!0):!1},getOsd(c){return c==="up"||c==="down"?"NAV ↑↓ · 切换模块滚轮":c==="right"||c==="exec"?"ENT / → · 启动当前模块":c==="left"||c==="return"?"BACK · 当前已在主屏 MAIN":c==="focus-term"?"TERM · 一键进入 CLI 终端":c==="menu"?"APP · 打开 Liz Folio 应用抽屉":null},getBadgeText(){return"MAIN"},destroy(){for(s=!1,L(),m!==null&&(window.clearTimeout(m),m=null);A.length>0;)A.pop()?.();o&&(o.innerHTML=""),o=null,e=null,p=null,a=null,f=null,g=null,M=null,v=[]}}}const Ft="lizos-vfs-v2",tt="lizos-hi-tetris",nt="lizos-hi-mario",Kt=["archive","lab","arcade","notes","sys"],yt=new Set(["/lab","/arcade","/notes"]),Xt=new Set(["/sys/pet.json","/sys/stats.json"]),Jt={source:"local",handle:null,lens:"activity",events:1842,streak:44,activeDays:268,uptimeDays:0,publicRepos:4,totalStars:0,followers:0,recentCommits:0,languages:[{name:"TS",pct:48},{name:"RS",pct:22},{name:"MDX",pct:20},{name:"SH",pct:10}],repos:[],updatedAt:0},ye={name:"UNIT-07",level:1,xp:0,xpMax:100,energy:82,mood:"IDLE",sleeping:!1,feedCount:0,lastAction:"BOOT"},Zt=["Liz Folio v3.0 VIRTUAL FILE SYSTEM","================================","/archive/             RO  Site frames, essays, field & exposure","/sys/stats.json       RW  Live code stats & GitHub telemetry snapshot","/arcade/scores.json   RW  High-score registry (tetris/mario)","/notes/               RW  User scratch notes","/sys/pet.json         RW  UNIT-07 persistent companion state","/sys/*                RO  Live hardware nodes (info/volume/theme/fx/uptime)","","TIP: Use ls, cd, cat, write, rm, ps, kill, stats, gh, reboot in TERM."].join(`
`);function qe(e){if(typeof window>"u")return 0;try{const o=window.localStorage.getItem(e),n=Number(o);return Number.isFinite(n)&&n>0?Math.floor(n):0}catch{return 0}}function bt(e,o){if(!(typeof window>"u"))try{const n=Math.max(0,Math.floor(Number.isFinite(o)?o:0));window.localStorage.setItem(e,String(n))}catch{}}function Qt(e){const o=Math.max(0,Math.floor(e)),n=Math.floor(o/3600),s=Math.floor(o%3600/60),t=o%60;return n>0?`${String(n).padStart(2,"0")}:${String(s).padStart(2,"0")}:${String(t).padStart(2,"0")}`:`${String(s).padStart(2,"0")}:${String(t).padStart(2,"0")}`}function ue(e){let o=e.trim();if(!o||o==="~"||o==="/home/liz07")return"/";o.startsWith("~/")&&(o=`/${o.slice(2)}`),o.startsWith("/home/liz07/")&&(o=`/${o.slice(12)}`),o.startsWith("/")||(o=`/${o}`);const n=o.split("/"),s=[];for(const t of n)!t||t==="."||(t===".."?s.pop():s.push(t));return`/${s.join("/")}`}function wt(e){const o=e.lastIndexOf("/");return o<=0?"/":e.slice(0,o)}function Ue(e){if(e==="/")return"/";const o=e.lastIndexOf("/");return o>=0?e.slice(o+1):e}function vt(e,o){return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g,"-").replace(/^-+|-+$/g,"")||o}function en(e){const o=new Set(["/archive","/archive/selected","/archive/writing","/archive/field"]),n=new Map;(e?.frames&&e.frames.length>0?e.frames:e?[{code:e.selectedCode,title:e.selectedTitle,summary:e.selectedSummary,meta:e.selectedMeta,url:e.selectedUrl,kind:"6×6 FRAME"}]:[]).forEach((a,f)=>{const g=`/archive/selected/${vt(a.code,`f0${f+1}`)}.txt`;n.set(g,[`CODE: ${a.code}`,`KIND: ${a.kind}`,`TITLE: ${a.title}`,`META: ${a.meta}`,`URL: ${a.url}`,"",a.summary].join(`
`))}),(e?.essays??[]).forEach((a,f)=>{const g=`/archive/writing/${vt(a.code,`e0${f+1}`)}.txt`;n.set(g,[`CODE: ${a.code}`,`TITLE: ${a.title}`,`META: ${a.meta}`,`URL: ${a.url}`,...a.summary?["",a.summary]:[]].join(`
`))}),n.set("/archive/field/daily.txt",[`CODE: ${e?.dailyCode??"LOG. 06"}`,`DATE: ${e?.dailyFullDate??e?.dailyDate??"--"}`,`MOOD: ${e?.dailyMood??"CALM"}`,`TITLE: ${e?.dailyTitle??"Field Log"}`].join(`
`));const m=e?.labs&&e.labs.length>0?e.labs.map(a=>`[${a.code}] ${a.title}
${a.meta} · ${a.url}
${a.summary}`).join(`

`):"No lab entries mounted.";n.set("/archive/field/labs.txt",m);const p=e?.projects&&e.projects.length>0?e.projects.map(a=>`[${a.vol} · ${a.status}] ${a.title}
${a.tagline}
URL: ${a.url}`).join(`

`):`[${e?.projectVol??"VOL.01"} · ${e?.projectStatus??"ACTIVE"}] ${e?.projectTitle??"Project"}`;return n.set("/archive/field/projects.txt",p),n.set("/archive/exposure.json",JSON.stringify({coords:e?.coords??"32.06°N 118.80°E",focus:e?.focus??"OPTICS / DESIGN",...e?.exposure??{events:0,streak:0,activeDays:0,uptimeDays:0,records:0}},null,2)),{dirs:o,files:n}}function tn(){const e=Date.now(),o=new Map;return o.set("/sys/stats.json",{content:JSON.stringify(Jt,null,2),mtime:e}),o.set("/sys/pet.json",{content:JSON.stringify(ye,null,2),mtime:e}),o.set("/notes/readme.txt",{content:Zt,mtime:e}),o.set("/arcade/scores.json",{content:JSON.stringify({tetris:qe(tt),mario:qe(nt)},null,2),mtime:e}),o}function nn(){const e=tn();if(typeof window>"u")return{files:e,seeded:!1};try{const o=window.localStorage.getItem(Ft);if(!o)return{files:e,seeded:!0};const n=JSON.parse(o);if(n&&n.version===2&&n.files&&typeof n.files=="object"){const s=new Map;for(const[m,p]of Object.entries(n.files)){const a=ue(m);p&&typeof p.content=="string"&&s.set(a,{content:p.content,mtime:typeof p.mtime=="number"?p.mtime:Date.now()})}let t=!1;for(const m of["/sys/stats.json","/sys/pet.json","/arcade/scores.json"])if(!s.has(m)){const p=e.get(m);p&&(s.set(m,p),t=!0)}return{files:s,seeded:t}}}catch{}return{files:e,seeded:!0}}function on(e,o={}){const n=o.getBootTimeMs?.()??Date.now(),s=en(e),{files:t,seeded:m}=nn(),p=new Set,a=()=>{if(!(typeof window>"u"))try{const d={};t.forEach((w,F)=>{d[F]=w});const l={version:2,files:d};window.localStorage.setItem(Ft,JSON.stringify(l))}catch{}};m&&a();const f=d=>{p.forEach(l=>{try{l(d)}catch{}})},g=()=>{const d=t.get("/arcade/scores.json");let l=qe(tt),w=qe(nt);if(d)try{const D=JSON.parse(d.content);typeof D.tetris=="number"&&Number.isFinite(D.tetris)&&(l=Math.max(l,Math.floor(D.tetris))),typeof D.mario=="number"&&Number.isFinite(D.mario)&&(w=Math.max(w,Math.floor(D.mario)))}catch{}const F=JSON.stringify({tetris:l,mario:w},null,2);return(!d||d.content!==F)&&(t.set("/arcade/scores.json",{content:F,mtime:Date.now()}),a()),F},M=d=>{try{const l=JSON.parse(d);typeof l.tetris=="number"&&Number.isFinite(l.tetris)&&bt(tt,l.tetris),typeof l.mario=="number"&&Number.isFinite(l.mario)&&bt(nt,l.mario)}catch{}},v=d=>{const l=o.getVolume?o.getVolume():Ct(),w=Math.round(l*100),F=o.getTheme?.()??(typeof document<"u"&&document.documentElement.classList.contains("dark")?"907X DARK":"TP-7 SILVER"),D=o.getFx?.()??Mt(),P=Lt.find(Q=>Q.id===D||Q.label===D)?.label??D.toUpperCase(),C=Math.max(0,Math.floor((Date.now()-n)/1e3));switch(d){case"/sys/info":return["OS: Liz Folio v2.0 (MICROKERNEL)","HOST: Liz Folio CNC HANDHELD",`CHASSIS: ${F}`,`COORDS: ${e?.coords??"32.06°N 118.80°E"}`,`FOCUS: ${e?.focus??"OPTICS / DESIGN"}`].join(`
`);case"/sys/volume":return w>0?`${w}% (ON)`:"0% (MUTE)";case"/sys/theme":return F;case"/sys/fx":return P;case"/sys/uptime":return`SESSION ${Qt(C)}`;default:return null}},A=["/sys/info","/sys/volume","/sys/theme","/sys/fx","/sys/uptime"],L=d=>{if(Xt.has(d))return!0;for(const l of yt)if(d.startsWith(`${l}/`))return!0;return!1},N=d=>{if(d==="/"||d==="/sys"||yt.has(d)||s.dirs.has(d))return!0;if(L(d)&&!t.has(d)){const l=`${d}/`;for(const w of t.keys())if(w.startsWith(l))return!0}return!1},b=(d,l)=>{const w=l.trim();if(!w)return ue(d||"/");if(w==="~"||w.startsWith("~/")||w.startsWith("/"))return ue(w);const F=ue(d||"/");return ue(F==="/"?`/${w}`:`${F}/${w}`)},z=d=>{const l=ue(d);return l==="/arcade/scores.json"?g():s.files.has(l)?s.files.get(l)??null:t.has(l)?t.get(l)?.content??null:l.startsWith("/sys/")?v(l):null},k=d=>{const l=ue(d);if(N(l)){const w=l==="/"||l==="/sys"||l.startsWith("/archive");return{name:Ue(l),path:l,kind:"dir",readonly:w,size:0}}if(s.files.has(l)){const w=s.files.get(l)??"";return{name:Ue(l),path:l,kind:"file",readonly:!0,size:w.length,mime:l.endsWith(".json")?"application/json":"text/plain"}}if(t.has(l)){const w=l==="/arcade/scores.json"?g():t.get(l).content,F=t.get(l);return{name:Ue(l),path:l,kind:"file",readonly:!1,size:w.length,mime:l.endsWith(".json")?"application/json":"text/plain",mtime:F.mtime}}if(l.startsWith("/sys/")){const w=v(l);return w===null?null:{name:Ue(l),path:l,kind:"file",readonly:!0,size:w.length,mime:"text/plain"}}return null},S=d=>{const l=ue(d);if(l==="/")return Kt.map(P=>k(`/${P}`)).filter(Boolean);const w=k(l);if(!w)return[];if(w.kind==="file")return[w];const F=new Map,D=P=>{if(F.has(P))return;const C=k(P);C&&F.set(P,C)};if(l==="/sys")A.forEach(D),t.has("/sys/stats.json")&&D("/sys/stats.json"),t.has("/sys/pet.json")&&D("/sys/pet.json");else if(l.startsWith("/archive")){for(const P of s.dirs)wt(P)===l&&D(P);for(const P of s.files.keys())wt(P)===l&&D(P)}else{const P=`${l}/`;for(const C of t.keys()){if(!C.startsWith(P))continue;const Q=C.slice(P.length),te=Q.indexOf("/"),oe=te>=0?`${l}/${Q.slice(0,te)}`:C;D(oe)}}return[...F.values()].sort((P,C)=>P.kind!==C.kind?P.kind==="dir"?-1:1:P.name.localeCompare(C.name))},i=(d,l)=>{const w=ue(d);return!L(w)||N(w)?!1:(t.set(w,{content:l,mtime:Date.now()}),w==="/arcade/scores.json"&&M(l),a(),f(w),!0)};return{resolve:b,stat:k,ls:S,read:z,write:i,append:(d,l)=>{const w=ue(d);if(!L(w)||N(w))return!1;const F=t.get(w)?.content??"",D=F?`${F.endsWith(`
`)?F:`${F}
`}${l}`:l;return i(w,D)},rm:d=>{const l=ue(d);return!L(l)||!t.has(l)?!1:(t.delete(l),a(),f(l),!0)},subscribe:d=>(p.add(d),()=>{p.delete(d)})}}const Et="/sys/pet.json",rn=new Set(["IDLE","HAPPY","GROOVE","SLEEP","FOCUSED"]),sn=2e4,an=3e3;function St(e){return 100+Math.max(0,e-1)*50}function xt(e){return Number.isFinite(e)?Math.min(100,Math.max(0,Math.round(e))):82}function ln(e,o,n){let s={name:ye.name,level:ye.level,xp:ye.xp,xpMax:ye.xpMax,energy:ye.energy,mood:ye.mood,sleeping:ye.sleeping,feedCount:ye.feedCount,lastAction:ye.lastAction};const t=e.read(Et);if(t)try{const i=JSON.parse(t),y=typeof i.level=="number"&&Number.isFinite(i.level)&&i.level>=1?Math.floor(i.level):1,c=typeof i.xpMax=="number"&&Number.isFinite(i.xpMax)&&i.xpMax>=50?Math.floor(i.xpMax):St(y),h=typeof i.xp=="number"&&Number.isFinite(i.xp)&&i.xp>=0?Math.floor(i.xp)%c:0,d=!!i.sleeping,l=d?"SLEEP":i.mood&&rn.has(i.mood)?i.mood:"IDLE";s={name:typeof i.name=="string"&&i.name.trim()?i.name.trim():"UNIT-07",level:y,xp:h,xpMax:c,energy:typeof i.energy=="number"?xt(i.energy):82,mood:l,sleeping:d,feedCount:typeof i.feedCount=="number"&&Number.isFinite(i.feedCount)?Math.max(0,Math.floor(i.feedCount)):0,lastAction:typeof i.lastAction=="string"&&i.lastAction.trim()?i.lastAction.trim():"BOOT"}}catch{}let m=!1,p=null,a=null;const f=new Set,g=()=>{p!==null&&(window.clearTimeout(p),p=null)},M=()=>({...s}),v=()=>{e.write(Et,JSON.stringify(s,null,2));const i=M();o.emit("pet:state",i),f.forEach(y=>{try{y(i)}catch{}})},A=()=>{typeof window>"u"||m||(g(),p=window.setTimeout(()=>{p=null,!(m||s.sleeping)&&s.mood!=="IDLE"&&(s.mood="IDLE",v())},an))},L=(i,y="XP")=>{if(m)return M();const c=Math.max(0,Math.floor(Number.isFinite(i)?i:0));s.xp+=c;let h=!1;for(;s.xp>=s.xpMax;)s.xp-=s.xpMax,s.level+=1,s.xpMax=St(s.level),h=!0;return s.lastAction=y,v(),h&&o.toast(`UNIT-07 LVL ${s.level}`,"accent"),M()},N=()=>m?M():(s.sleeping=!1,s.energy=xt(s.energy+22),s.feedCount+=1,s.mood="HAPPY",A(),L(15,"FEED")),b=()=>m?M():(s.sleeping=!1,s.mood="HAPPY",A(),L(10,"PING")),z=()=>(m||(g(),s.sleeping=!s.sleeping,s.mood=s.sleeping?"SLEEP":"IDLE",s.lastAction=s.sleeping?"SLEEP":"WAKE",v()),M()),k=o.on("term:cmd",()=>{m||(s.sleeping||(s.mood="FOCUSED",A()),L(5,"TERM"))}),S=o.on("arcade:score",i=>{if(m)return;const y=i&&typeof i.points=="number"&&Number.isFinite(i.points)?i.points:0,c=Math.max(5,Math.floor(y/10));s.sleeping||(s.mood="GROOVE",A()),L(c,"ARCADE")});return typeof window<"u"&&(a=window.setInterval(()=>{if(m)return;const i=s.energy;s.sleeping?s.energy=Math.min(100,s.energy+2):s.energy=Math.max(10,s.energy-1),s.energy!==i&&v()},sn)),{getState:M,feed:N,ping:b,toggleSleep:z,addXp:L,subscribe(i){return m?()=>{}:(f.add(i),i(M()),()=>{f.delete(i)})},destroy(){m||(m=!0,g(),a!==null&&(window.clearInterval(a),a=null),k(),S(),f.clear())}}}const cn="/sys/stats.json",Re="lizos-gh-user",Ge="lizos-gh-cache-v1",dn=900*1e3,un=6e3,fn=/^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/,Pe=["activity","languages","repos"],ot=[{name:"TS",pct:48},{name:"RS",pct:22},{name:"MDX",pct:20},{name:"SH",pct:10}],pn=[118,134,152,128,166,149,138,174,162,189,214,198],Je=[{name:"Liz Folio // WEB",desc:"TP-7 × 907X modular console & archive",lang:"TS",stars:0,url:"/projects",status:"ACTIVE"},{name:"Liz Folio KERNEL",desc:"Deterministic VFS, bus & OLED apps",lang:"TS",stars:0,url:"/lab",status:"CORE"},{name:"AUDIO SYNTH",desc:"Zero-beep physical foley engine",lang:"TS",stars:0,url:"/lab",status:"ONLINE"},{name:"SIGNAL TOKENS",desc:"Anodized silver & matte obsidian CSS",lang:"MDX",stars:0,url:"/writing",status:"SPEC"}];function We(e){if(!e)return"";let o=e.trim();return o=o.replace(/^https?:\/\/(?:www\.)?github\.com\//i,""),o=o.replace(/^@+/,""),o=o.split(/[/?#]/)[0]?.trim()??"",o}function rt(e){return fn.test(e)}function lt(e,o=!0){if(typeof e!="string"||/[\s\\]/.test(e))return!1;if(e.startsWith("/"))return o&&!e.startsWith("//");if(!/^https?:\/\/[^/]/i.test(e))return!1;try{const{protocol:n}=new URL(e);return n==="https:"||n==="http:"}catch{return!1}}function st(e){const o=e.trim();if(!o)return"CODE";const n=o.toUpperCase(),s={TYPESCRIPT:"TS",JAVASCRIPT:"JS",RUST:"RS",PYTHON:"PY",SHELL:"SH",BASH:"SH",ZSH:"SH","MDX / CSS":"MDX",MARKDOWN:"MD",ASTRO:"ASTRO",GO:"GO",GOLANG:"GO","C++":"CPP","C#":"CS",SVELTE:"SVELTE",HTML:"HTML",CSS:"CSS",SCSS:"SCSS",VUE:"VUE",LUA:"LUA",ZIG:"ZIG",SWIFT:"SWIFT",KOTLIN:"KT"};return s[n]?s[n]:n.length>6?n.slice(0,6):n}function hn(e=24){const o=[],n=[{center:4.5,width:2.4,amp:.52},{center:12,width:2.6,amp:.56},{center:19.5,width:3.1,amp:.72}];for(let s=0;s<e;s++){let t=0;for(const a of n){const f=(s-a.center)/a.width;t+=a.amp*Math.exp(-.5*f*f)}const m=.24+.12*Math.sin(s/e*Math.PI*2-.5),p=[];for(let a=0;a<7;a++){const g=a===0||a===6?-.2:a===2||a===3?.08:.02,M=.12*Math.sin(s*.85+a*1.1)+.08*Math.cos(s*1.35-a*.9),v=m+t+g+M;v<.36?p.push(0):v<.54?p.push(1):v<.72?p.push(2):v<.88?p.push(3):p.push(4)}o.push(p)}return o}function It(e){if(!Array.isArray(e)||e.length===0)return hn(24);const n=e.slice(-24).map(s=>{if(!Array.isArray(s))return[0,0,0,0,0,0,0];const t=[];for(let m=0;m<7;m++){const p=Number(s[m]??0);t.push(Number.isFinite(p)?Math.max(0,Math.min(4,Math.round(p))):0)}return t});for(;n.length<24;)n.unshift([0,0,0,0,0,0,0]);return n}function Nt(e){return!Array.isArray(e)||e.length<12?[...pn]:e.slice(-13).map(o=>{const n=Number(o);return Number.isFinite(n)&&n>=0?Math.round(n):0})}function Ot(e){if(!Array.isArray(e)||e.length===0)return ot.map(n=>({...n}));const o=e.filter(n=>n&&typeof n.name=="string"&&Number.isFinite(n.pct)&&n.pct>0).slice(0,4).map(n=>({name:st(n.name),pct:Math.max(1,Math.round(n.pct))}));return o.length===0?ot.map(n=>({...n})):o}function Rt(e){const o=e?.projects??[];if(o.length===0)return Je.map(s=>({...s}));const n=o.slice(0,4).map((s,t)=>({name:s.title,desc:s.tagline||s.vol,lang:t===0?"TS":t===1?"RS":"MDX",stars:0,url:lt(s.url)?s.url:"/projects",status:s.status||"ACTIVE"}));for(;n.length<4&&Je[n.length];)n.push({...Je[n.length]});return n}function je(e,o="activity"){const n=e?.exposure,s=We(n?.githubHandle),t=rt(s)?s:"",m=Rt(e);return{source:"local",syncing:!1,error:null,handle:t,lens:o,events:typeof n?.events=="number"&&n.events>0?Math.round(n.events):1842,streak:typeof n?.streak=="number"&&n.streak>0?Math.round(n.streak):44,activeDays:typeof n?.activeDays=="number"&&n.activeDays>0?Math.round(n.activeDays):268,uptimeDays:typeof n?.uptimeDays=="number"&&n.uptimeDays>0?Math.round(n.uptimeDays):914,publicRepos:m.length,totalStars:0,followers:0,recentCommits:0,languages:Ot(n?.languages),monthlyActivity:Nt(n?.monthlyActivity),recentWeeks:It(n?.recentWeeks),repos:m,updatedAt:Date.now()}}function it(e){if(typeof window>"u")return null;try{return window.localStorage.getItem(e)}catch{return null}}function Ze(e,o){if(!(typeof window>"u"))try{window.localStorage.setItem(e,o)}catch{}}function at(e){if(!(typeof window>"u"))try{window.localStorage.removeItem(e)}catch{}}function mn(e){if(!Array.isArray(e))return null;const o=[];for(const n of e){if(!n||typeof n!="object")return null;const{name:s,desc:t,lang:m,language:p,stars:a,url:f,status:g}=n;if(typeof s!="string"||!s.trim()||typeof t!="string"||!lt(f,!1)||typeof a!="number"||!Number.isFinite(a)||m!=null&&typeof m!="string"||p!=null&&typeof p!="string"||g!==void 0&&typeof g!="string")return null;o.length<4&&o.push({name:s.trim(),desc:t,lang:m?.trim()||p?.trim()||"CODE",stars:a,url:f,status:g})}return o}function kt(e){if(!e)return null;const o=it(Ge);if(o===null)return null;try{const n=JSON.parse(o);if(typeof n?.handle=="string"&&n.handle.toLowerCase()!==e.toLowerCase())return null;const s=mn(n?.repos),t=Date.now();if(typeof n?.handle=="string"&&typeof n.updatedAt=="number"&&n.updatedAt<=t&&t-n.updatedAt<dn&&s&&Array.isArray(n.languages))return{handle:n.handle,updatedAt:n.updatedAt,publicRepos:Number(n.publicRepos)||0,totalStars:Number(n.totalStars)||0,followers:Number(n.followers)||0,recentCommits:Number(n.recentCommits)||0,events:Number(n.events)||0,languages:Ot(n.languages),monthlyActivity:Nt(n.monthlyActivity),recentWeeks:It(n.recentWeeks),repos:s}}catch{}return at(Ge),null}function gn(e,o,n,s){const t=o.login?.trim()||e,m=Math.max(0,Math.round(Number(o.public_repos)||n.length||0)),p=Math.max(0,Math.round(Number(o.followers)||0));let a=0;const f=new Map;for(const y of n){const c=Math.max(0,Math.round(Number(y.stargazers_count)||0));if(a+=c,typeof y.language=="string"&&y.language.trim()){const h=st(y.language);f.set(h,(f.get(h)??0)+(y.fork?1:2))}}let g;if(f.size===0)g=ot.map(y=>({...y}));else{const y=[...f.entries()].sort((d,l)=>l[1]-d[1]).slice(0,4),c=y.reduce((d,[,l])=>d+l,0)||1;g=y.map(([d,l])=>({name:d,pct:Math.max(1,Math.round(l/c*100))}));const h=g.reduce((d,l)=>d+l.pct,0);g[0]&&h!==100&&(g[0].pct=Math.max(1,g[0].pct+(100-h)))}const M=[...n].sort((y,c)=>{const h=(Number(c.stargazers_count)||0)-(Number(y.stargazers_count)||0);return h!==0?h:String(c.pushed_at||"").localeCompare(String(y.pushed_at||""))}).slice(0,4).map(y=>({name:typeof y.name=="string"&&y.name.trim()?y.name.trim():"repo",desc:(y.description||"GitHub repository").trim(),lang:y.language?st(y.language):"CODE",stars:Math.max(0,Math.round(Number(y.stargazers_count)||0)),url:lt(y.html_url,!1)?y.html_url:`https://github.com/${encodeURIComponent(t)}`}));let v=0;const A=Date.now(),L=864e5,N=Array.from({length:24},()=>[0,0,0,0,0,0,0]),b=new Array(12).fill(0),z=new Date(A),k=z.getUTCFullYear(),S=z.getUTCMonth();for(const y of s){let c=1;if(y.type==="PushEvent"){const h=typeof y.payload?.size=="number"&&y.payload.size>0?y.payload.size:Array.isArray(y.payload?.commits)?y.payload.commits.length:1;v+=Math.max(1,Math.round(h)),c=Math.min(4,Math.max(1,Math.ceil(h/2)))}if(y.created_at){const h=Date.parse(y.created_at);if(Number.isFinite(h)){const d=Math.max(0,Math.floor((A-h)/L));if(d<168){const D=23-Math.floor(d/7),P=new Date(h).getUTCDay(),C=N[D];C&&C[P]!==void 0&&(C[P]=Math.min(4,C[P]+c))}const l=new Date(h),w=(k-l.getUTCFullYear())*12+(S-l.getUTCMonth());w>=0&&w<12&&(b[11-w]+=c)}}}for(const y of n){if(!y.pushed_at)continue;const c=Date.parse(y.pushed_at);if(!Number.isFinite(c))continue;const h=new Date(c),d=(k-h.getUTCFullYear())*12+(S-h.getUTCMonth());d>=0&&d<12&&(b[11-d]+=2)}const i=Math.max(s.length,v+s.length);return{handle:t,updatedAt:A,publicRepos:m,totalStars:a,followers:p,recentCommits:v,events:i,languages:g,monthlyActivity:b,recentWeeks:N,repos:M}}function Tt(e){return{...e,languages:e.languages.map(o=>({...o})),monthlyActivity:[...e.monthlyActivity],recentWeeks:e.recentWeeks.map(o=>[...o]),repos:e.repos.map(o=>({...o}))}}function yn(e,o,n,s){let t=je(n,"activity"),m=!1,p=null,a=0;const f=new Set,g=it(Re),M=We(g??void 0);if(rt(M)){t.handle=M;const i=kt(M);i&&(t={...t,source:"github",syncing:!1,error:null,handle:i.handle,events:i.events,publicRepos:i.publicRepos,totalStars:i.totalStars,followers:i.followers,recentCommits:i.recentCommits,languages:i.languages,monthlyActivity:i.monthlyActivity,recentWeeks:i.recentWeeks,repos:i.repos.length>0?i.repos:t.repos,updatedAt:i.updatedAt})}const v=()=>{if(m)return;const i={source:t.source,handle:t.handle||null,lens:t.lens,events:t.events,streak:t.streak,activeDays:t.activeDays,uptimeDays:t.uptimeDays,publicRepos:t.publicRepos,totalStars:t.totalStars,followers:t.followers,recentCommits:t.recentCommits,languages:t.languages,repos:t.repos,updatedAt:t.updatedAt};e.write(cn,JSON.stringify(i,null,2))},A=()=>{if(m)return;v();const i=Tt(t);o.emit("stats:state",i),f.forEach(y=>{try{y(i)}catch{}})};v();const L=()=>Tt(t),N=i=>{m||!Pe.includes(i)||t.lens===i||(t.lens=i,A())},b=i=>{if(m)return t.lens;const y=Pe.indexOf(t.lens),c=y>=0?y:0,h=i>=0?1:-1,d=Pe[(c+h+Pe.length)%Pe.length]??"activity";return d!==t.lens&&(t.lens=d,A()),t.lens},z=()=>{m||(a+=1,p?.abort(),p=null,at(Re),at(Ge),t=je(n,t.lens),t.handle="",A())},k=i=>{t={...t,source:"github",syncing:!1,error:null,handle:i.handle,events:i.events,publicRepos:i.publicRepos,totalStars:i.totalStars,followers:i.followers,recentCommits:i.recentCommits,languages:i.languages,monthlyActivity:i.monthlyActivity,recentWeeks:i.recentWeeks,repos:i.repos.length>0?i.repos:Rt(n),updatedAt:i.updatedAt}};return{getState:L,setLens:N,cycleLens:b,syncGithub:async i=>{if(m)return L();const y=We(i!==void 0?i:t.handle||it(Re)||n?.exposure.githubHandle);if(!rt(y))return t.syncing=!1,t.error=i!==void 0?"INVALID HANDLE":"NO HANDLE",A(),o.toast(i!==void 0?"GH: INVALID HANDLE":"SET GH: gh <user>","info"),L();const c=kt(y);if(c)return Ze(Re,c.handle),k(c),A(),o.toast(`GH @${c.handle} (CACHED)`,"accent"),L();a+=1;const h=a;p?.abort();const d=new AbortController;p=d;let l=null;typeof window<"u"&&(l=window.setTimeout(()=>{d.abort()},un)),t.syncing=!0,t.error=null,A();try{const w=encodeURIComponent(y),F={Accept:"application/vnd.github+json"},[D,P,C]=await Promise.all([fetch(`https://api.github.com/users/${w}`,{headers:F,signal:d.signal}),fetch(`https://api.github.com/users/${w}/repos?sort=updated&per_page=12`,{headers:F,signal:d.signal}),fetch(`https://api.github.com/users/${w}/events/public?per_page=30`,{headers:F,signal:d.signal})]);if(m||h!==a)return L();if(!D.ok){const W=D.status===404?"GH 404 NOT FOUND":D.status===403?"GH RATE LIMIT":`GH HTTP ${D.status}`;return t={...je(n,t.lens),handle:y,syncing:!1,error:W},A(),o.toast(W,"info"),L()}const Q=await D.json(),te=P.ok?await P.json():[],oe=C.ok?await C.json():[];if(m||h!==a)return L();const ne=gn(y,Q,Array.isArray(te)?te:[],Array.isArray(oe)?oe:[]);return Ze(Re,ne.handle),Ze(Ge,JSON.stringify(ne)),k(ne),A(),o.toast(`GH @${ne.handle} SYNCED`,"accent"),L()}catch{return m||h!==a||(t={...je(n,t.lens),handle:y,syncing:!1,error:"OFFLINE · LOCAL"},A(),o.toast("GH OFFLINE · LOCAL","info")),L()}finally{l!==null&&typeof window<"u"&&window.clearTimeout(l),p===d&&(p=null)}},resetLocal:z,subscribe(i){return m?()=>{}:(f.add(i),i(L()),()=>{f.delete(i)})},destroy(){m||(m=!0,a+=1,p?.abort(),p=null,f.clear())}}}const bn="lizos-hi-tetris",wn="lizos-hi-mario",vn="/arcade/scores.json";function En(e){let o=0,n=0;const s=e.read(vn);if(s)try{const t=JSON.parse(s);typeof t.tetris=="number"&&Number.isFinite(t.tetris)&&(o=Math.max(0,Math.floor(t.tetris))),typeof t.mario=="number"&&Number.isFinite(t.mario)&&(n=Math.max(0,Math.floor(t.mario)))}catch{}if(typeof window<"u")try{const t=Number(window.localStorage.getItem(bn)||0),m=Number(window.localStorage.getItem(wn)||0);Number.isFinite(t)&&t>o&&(o=Math.floor(t)),Number.isFinite(m)&&m>n&&(n=Math.floor(m))}catch{}return{hiTetris:o,hiMario:n}}const Sn=1400;function xn(){const e=new Map,o=new Set;let n=null,s=0,t=null,m=!1;const p=()=>{t!==null&&(window.clearTimeout(t),t=null)},a=()=>{o.forEach(b=>{try{b(n)}catch{}})},f=()=>{p(),n!==null&&(n=null,a())};function g(b,z){if(m)return()=>{};let k=e.get(b);k||(k=new Set,e.set(b,k));const S=z;return k.add(S),()=>{const i=e.get(b);i&&(i.delete(S),i.size===0&&e.delete(b))}}function M(b,z){if(m)return;const k=e.get(b);!k||k.size===0||[...k].forEach(S=>{try{S(z)}catch{}})}function v(b,z="info",k=Sn){if(m)return;const S=b.trim();if(!S)return;p(),s+=1;const i=Math.max(400,Math.min(8e3,k));if(n={id:s,message:S,tone:z,durationMs:i},a(),typeof window<"u"){const y=s;t=window.setTimeout(()=>{t=null,!m&&n?.id===y&&(n=null,a())},i)}}function A(){return n}function L(b){return m?()=>{}:(o.add(b),b(n),()=>{o.delete(b)})}function N(){m||(m=!0,p(),n=null,e.clear(),o.clear())}return{on:g,emit:M,toast:v,clearToast:f,getToast:A,subscribeToast:L,destroy:N}}function kn(e){let o=e.initialApp??"home";const n=new Map,s=new Set;let t=e.stats.getState(),m=e.pet.getState();const p=()=>{const b=e.getTapeState(),z=t.syncing||t.source==="github"?"RUNNING":"IDLE",k=t.syncing?"SYNCING GH":t.source==="github"&&t.handle?`@${t.handle} ${t.publicRepos}R`:`LOCAL ${t.events}E`;return[{pid:1,name:"init",kind:"daemon",state:"RUNNING",detail:"Liz Folio v3.0",killable:!1},{pid:2,name:"tape-audio",kind:"daemon",state:b.playing?"RUNNING":"IDLE",detail:`${b.track.code} ${b.playing?"PLAY":"IDLE"}`,killable:!0},{pid:3,name:"stats-daemon",kind:"daemon",state:z,detail:k,killable:!0},{pid:4,name:"pet-daemon",kind:"daemon",state:"RUNNING",detail:`L${m.level} ${m.mood}`,killable:!0},{pid:5,name:`fg-${o}`,kind:"app",state:"RUNNING",detail:o.toUpperCase(),killable:!1}]},a=()=>{const b=p();s.forEach(z=>{try{z(b)}catch{}})},f=e.stats.subscribe(b=>{t=b,a()}),g=e.pet.subscribe(b=>{m=b,a()}),M=e.subscribeTape?e.subscribeTape(()=>a()):null,v=b=>String(b).trim().toLowerCase(),A=b=>{const z=v(b);if(!z)return null;if(/^\d+$/.test(z)){const k=Number(z);return k>=1&&k<=5?k:null}return z==="init"?1:z==="tape-audio"||z==="tape"?2:z==="stats-daemon"||z==="stats"||z==="gh"?3:z==="pet-daemon"||z==="pet"||z==="unit-07"?4:z===`fg-${o}`||z==="fg"?5:null};return{list:p,setForeground(b){o!==b&&(o=b,a())},registerKillHandler:(b,z)=>{const k=A(b),S=k!==null?`pid:${k}`:`name:${v(b)}`;return n.set(S,z),()=>{n.get(S)===z&&n.delete(S)}},kill:b=>{const z=A(b),k=p(),S=z!==null?k.find(c=>c.pid===z):void 0;if(!S)return{ok:!1,msg:`ESRCH: no process matching '${String(b)}'`};if(!S.killable)return{ok:!1,msg:`EPERM: PID ${S.pid} (${S.name}) protected`};const i=n.get(`pid:${S.pid}`)??n.get(`name:${S.name.toLowerCase()}`);return i?i()===!1?{ok:!1,msg:`SIGKILL aborted for ${S.name}`}:(a(),{ok:!0,msg:`KILLED PID ${S.pid} (${S.name})`}):{ok:!1,msg:`ENOSYS: no handler for PID ${S.pid} (${S.name})`}},subscribe(b){return s.add(b),b(p()),()=>{s.delete(b)}},notify:a,destroy(){f(),g(),M?.(),n.clear(),s.clear()}}}const zt="lizos-boot-css",Pt="lizos-boot-played";function Tn(){if(typeof document>"u"||document.getElementById(zt))return;const e=document.createElement("style");e.id=zt,e.textContent=`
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
  `,document.head.appendChild(e)}function zn(){if(typeof window>"u")return!1;try{return window.sessionStorage.getItem(Pt)==="1"}catch{return!1}}function An(){if(!(typeof window>"u"))try{window.sessionStorage.setItem(Pt,"1")}catch{}}function Mn(e,o={}){let n=!1,s=!1,t=!1;const m=new Set,p=new AbortController,a=()=>{if(typeof window>"u"){m.clear();return}m.forEach(N=>window.clearTimeout(N)),m.clear()},f=()=>{e&&(e.hidden=!0,e.style.pointerEvents="none",e.dataset.active="false",e.setAttribute("aria-hidden","true"))},g=()=>{t||s||(t=!0,o.onReveal?.())},M=()=>{a(),n=!1,f(),g(),s||o.onComplete?.()};e&&(Tn(),e.classList.add("lizos-boot-overlay"),e.innerHTML=`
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
    `,e.addEventListener("click",()=>{n&&L()},{signal:p.signal}));const v=(N,b)=>{if(typeof window>"u")return;const z=window.setTimeout(()=>{m.delete(z),!s&&n&&b()},N);m.add(z)},A=(N=!1)=>{if(s)return;if(a(),t=!1,!e||Le()||!N&&zn()){M();return}An(),n=!0;const b=[...e.querySelectorAll("[data-boot-line]")];b.forEach(z=>{z.dataset.visible="false"}),e.hidden=!1,e.style.pointerEvents="auto",e.dataset.active="true",e.setAttribute("aria-hidden","false"),delete e.dataset.stage,e.offsetWidth,e.dataset.stage="beam",R("tick"),v(180,()=>{e.dataset.stage="mount",b[0]&&(b[0].dataset.visible="true"),R("microTick")}),v(300,()=>{b[1]&&(b[1].dataset.visible="true"),R("microTick")}),v(420,()=>{b[2]&&(b[2].dataset.visible="true"),R("microTick")}),v(580,()=>{e.dataset.stage="exit",R("latch"),g()}),v(780,()=>{M()})};function L(){s||!n||(R("tick"),M())}return{play:A,skip:L,isPlaying(){return n},destroy(){s||(s=!0,n=!1,a(),p.abort(),f())}}}const $t="lizos-scanlines",At="lizos-engine-css",Ln=1200;function Dn(){if(typeof document>"u"||document.getElementById(At))return;const e=document.createElement("style");e.id=At,e.textContent=`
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
  `,document.head.appendChild(e)}function Cn(){if(typeof window>"u")return!0;try{return window.localStorage.getItem($t)!=="off"}catch{return!0}}function Fn(e){const o=[],n=new AbortController,s=()=>{if(!n.signal.aborted){try{n.abort()}catch{}for(;o.length>0;)try{o.pop()?.()}catch{}}};try{return In(e,n.signal,o,s)}catch(t){throw s(),t}}function In(e,o,n,s){Dn();const t=e.tape??Dt(),m=Date.now(),p=new Map,a=new Map,f=[];n.push(()=>{p.clear(),a.clear(),f.length=0});let g=e.initialApp??"home",M,v=!1,A=0,L=Cn(),N=null,b=null,z='<span class="text-[#E05320]">●</span> ENT';const k=e.modeLabelEl??e.screenEl.querySelector("[data-lizos-mode]"),S=e.clockEl??e.screenEl.querySelector("[data-lizos-clock]"),i=e.bootEl??e.screenEl.querySelector("[data-lizos-boot]"),y=e.daemonGhEl??e.screenEl.querySelector("[data-lizos-daemon-gh]");let c=e.dockOsdEl??e.screenEl.querySelector("[data-lizos-dock-osd]");!c&&typeof document<"u"&&(c=document.createElement("div"),c.className="lizos-osd-pill",c.setAttribute("data-lizos-dock-osd",""),c.dataset.active="false",c.setAttribute("aria-live","polite"),e.screenEl.appendChild(c),n.push(()=>c?.remove()));let h=e.toastEl??e.screenEl.querySelector("[data-lizos-toast]");!h&&typeof document<"u"&&(h=document.createElement("div"),h.className="lizos-toast-pill",h.setAttribute("data-lizos-toast",""),h.dataset.active="false",h.dataset.tone="info",h.setAttribute("aria-live","polite"),e.screenEl.appendChild(h),n.push(()=>h?.remove()));const d=xn();n.push(()=>d.destroy());const l=on(e.payload,{getVolume:()=>Ct(),getTheme:()=>typeof document<"u"&&document.documentElement.classList.contains("dark")?"907X DARK":"TP-7 SILVER",getFx:()=>{const r=Mt();return Lt.find(E=>E.id===r)?.label??r.toUpperCase()},getScanlines:()=>L,getUptimeDays:()=>e.payload?.exposure.uptimeDays??913,getBootTimeMs:()=>m}),w=yn(l,d,e.payload);n.push(()=>w.destroy());const F=ln(l,d);n.push(()=>F.destroy());const D=kn({getTapeState:()=>t.getState(),stats:w,pet:F,initialApp:g});n.push(()=>D.destroy()),t.subscribe&&n.push(t.subscribe(()=>D.notify()));const P=D.registerKillHandler(2,()=>{t.getState().playing&&t.toggle(),d.toast("TAPE PAUSED","info")});n.push(P);const C=D.registerKillHandler(3,()=>{w.resetLocal(),d.toast("STATS LOCAL","info")});n.push(C);const Q=D.registerKillHandler(4,()=>{F.getState().sleeping||F.toggleSleep(),d.toast("UNIT-07 SLEEP","info")});n.push(Q);const te=()=>{const r=w.getState(),E=r.source==="github",O=F.getState();e.screenEl.dataset.ghActive=String(E),y&&(y.dataset.active=String(E),y.setAttribute("aria-hidden",String(!E))),e.onDaemonChange?.({ghActive:E,ghHandle:r.handle,petLevel:O.level,petMood:O.mood})};n.push(w.subscribe(te)),n.push(F.subscribe(te));let oe={appId:V[0]?.id??"archive",index:0};const ne=d.on("home:focus",r=>{oe={appId:r.appId,index:r.index}});n.push(ne);const W=Mn(i,{onReveal:()=>{d.emit("home:wake",{ts:Date.now()})}});n.push(()=>W.destroy());const we=(r=!1)=>{o.aborted||W.play(r)},$e=d.on("ui:reboot",({force:r})=>{we(!!r)});n.push($e);const He=d.subscribeToast(r=>{h&&(r?(h.textContent=r.message,h.dataset.tone=r.tone,h.dataset.active="true"):h.dataset.active="false")});n.push(He);const ee=()=>{if(S)try{const r=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Shanghai",hour:"2-digit",minute:"2-digit",hour12:!1});S.textContent=r.format(new Date)}catch{const r=new Date;S.textContent=`${String(r.getHours()).padStart(2,"0")}:${String(r.getMinutes()).padStart(2,"0")}`}};if(S&&typeof window<"u"){ee();const r=window.setInterval(ee,1e3);n.push(()=>window.clearInterval(r))}const De=()=>{N!==null&&(window.clearTimeout(N),N=null)},re=()=>{b!==null&&(window.clearTimeout(b),b=null)};n.push(()=>{delete e.viewportEl.dataset.lizosTransition}),n.push(De,re);const se=r=>{o.aborted||(re(),r?(c&&(c.textContent=r,c.dataset.active="true"),e.dockEl&&(e.dockEl.dataset.osd="true"),typeof window<"u"&&(b=window.setTimeout(()=>{b=null,!o.aborted&&(c&&(c.dataset.active="false"),e.dockEl&&delete e.dockEl.dataset.osd)},Ln))):(c&&(c.dataset.active="false"),e.dockEl&&delete e.dockEl.dataset.osd),d.emit("osd",{text:r}))},le=r=>{L=r,e.screenEl.dataset.scanlines=r?"on":"off";const E=e.scanlinesEl??e.screenEl.querySelector(".hh-lcd-scanlines");E&&(E.style.display=r?"":"none");try{window.localStorage.setItem($t,r?"on":"off")}catch{}};le(L);const Ce=r=>{switch(r){case"archive":return`${String(e.payload?.frames?.length||4).padStart(2,"0")} CH`;case"sys":return document.documentElement.classList.contains("dark")?"907X":"TP-7";case"pet":{const E=F.getState(),O=E.sleeping?"SLEEP":E.mood==="IDLE"&&t.getState().playing?"GROOVE":E.mood;return`LVL ${String(E.level).padStart(2,"0")} · ${O}`}case"arcade":{const E=En(l),O=Math.max(E.hiTetris,E.hiMario);return O>0?`HI ${O}`:void 0}}},fe=()=>{const r={};for(const E of V){if(E.id==="stats"){const j=w.getState();r.stats=j.source==="github"&&j.handle?`@${j.handle}`:j.events>=1e3?`${(j.events/1e3).toFixed(1)}K`:String(j.events);continue}const $=p.get(E.id)?.getBadgeText?.()??Ce(E.id);r[E.id]=$&&$.trim()?$.trim():E.defaultBadge}return r},pe={get payload(){return e.payload},signal:o,vfs:l,proc:D,bus:d,stats:w,pet:F,getActiveApp(){return g},openApp:ie,goBack:ve,navigate(r){e.navigate(r)},scrollToSlide(r){e.scrollToSlide(r)},openBootDeck(){e.openBootDeck()},playWakeSequence:we,getFocusedHomeApp(){return{...oe}},setModeLabel(r){k&&!v&&(k.textContent=r)},setDockHint(r){e.dockHintEl&&!v&&(e.dockHintEl.textContent=r)},setSoftAction(r){z=r,e.softOpenEl&&!v&&(e.softOpenEl.innerHTML=r)},showOsd(r){se(r)},syncRightWingChannel(r,E){g==="archive"&&e.syncRightWingChannel(r,E)},setScanlinesEnabled(r){le(r),d.emit("sys:scanlines",{enabled:r})},getScanlinesEnabled(){return L},getTapeState(){return t.getState()},getTapeMeterLevels(){return t.getMeterLevels()},toggleTape(){t.toggle(),D.notify()},prevTape(){t.prev(),D.notify()},nextTape(){t.next(),D.notify()},focusChassis(){e.chassisEl?.focus({preventScroll:!0})},getHomeSummary:fe};e.viewportEl.querySelectorAll(".hh-view").forEach(r=>{r.style.display="none",r.setAttribute("aria-hidden","true")});const Fe=e.appMenuEl&&e.appMenuEl.parentElement===e.viewportEl?e.appMenuEl:e.viewportEl.querySelector("[data-lizos-loader]"),Ie=r=>{const E=document.createElement("div");E.className="lizos-app-view",E.dataset.lizosAppView=r.id,E.dataset.active=String(r.id===g),Fe&&Fe.parentElement===e.viewportEl?e.viewportEl.insertBefore(E,Fe):e.viewportEl.appendChild(E);try{r.mount(E,pe)}catch(O){E.remove();try{r.destroy?.()}catch{}throw O}p.set(r.id,r),a.set(r.id,E),n.push(()=>E.remove(),()=>r.destroy?.(),()=>r.onDeactivate?.())};if(e.apps.forEach(Ie),!p.has(g)){const r=e.apps[0];r&&(g=r.id)}const Ee=()=>V.filter(r=>e.loadApp||p.has(r.id)),ke=()=>{const r=e.appMenuEl;if(!r)return;const E=Ee(),O=r.querySelector("[data-lizos-app-list]")||r.children[1];if(O instanceof HTMLElement){const $=fe();O.innerHTML=E.map((j,J)=>{const ae=J===A,Z=$[j.id]||j.defaultBadge,xe=et(j.id,13);return`
            <button type="button" class="lizos-row" data-app-item="${J}" data-app-mode="${j.id}" data-active="${ae?"true":"false"}" style="padding:2.5px 6px;font-size:9px;">
              <span style="display:inline-flex;align-items:center;gap:5px;min-width:0;">
                <span style="color:${ae?"#E05320":"#8E99A8"};">${j.num}</span>
                <span style="display:inline-flex;flex-shrink:0;">${xe}</span>
                <span>${be(j.label)}</span>
              </span>
              <span style="font-size:8px;color:${ae?"#E05320":"#8E99A8"};">${be(Z)} · ${be(j.subtitle)}</span>
            </button>
          `}).join("")}r.dataset.open=String(v),r.setAttribute("aria-hidden",String(!v))},U=()=>{v?(k&&(k.textContent="APPS"),e.dockHintEl&&(e.dockHintEl.textContent="↑↓ APP · ← ESC · ● RUN"),e.softOpenEl&&(e.softOpenEl.innerHTML='<span class="text-[#E05320]">●</span> RUN'),e.softRightEl&&(e.softRightEl.textContent="↩ CLOSE")):(k&&(k.textContent=g==="home"?"MAIN":g.toUpperCase()),e.softRightEl&&(e.softRightEl.textContent=g==="term"?"↩ BACK":">_ TERM"),e.softOpenEl&&(e.softOpenEl.innerHTML=z))};let de=null;const he=()=>de?(de=null,e.viewportEl.removeAttribute("aria-busy"),!0):!1;n.push(he);const X=(r,E=!1)=>{if(!o.aborted){if(he(),v=r,r){const $=Ee().findIndex(j=>j.id===g);A=$>=0?$:0}if(ke(),U(),!r){const O=p.get(g);k&&O?.getBadgeText&&(k.textContent=O.getBadgeText()),O?.onActivate?.(M)}E&&R("tick"),e.onStateChange?.({activeApp:g,drawerOpen:v})}};e.appMenuEl&&e.appMenuEl.addEventListener("click",r=>{const E=r.target instanceof Element?r.target:null;if(!E)return;if(E.closest("[data-app-home]")){R("click"),Y(.75,"click"),X(!1,!1),ie("home",{pushHistory:!1}),e.chassisEl?.focus({preventScroll:!0});return}const O=E.closest("[data-app-mode]");if(O?.dataset.appMode){const $=O.dataset.appMode;R("click"),Y(.85,"latch"),X(!1,!1),ie($,{pushHistory:!0}),e.chassisEl?.focus({preventScroll:!0})}},{signal:o});const Se=()=>{if(De(),Le()){delete e.viewportEl.dataset.lizosTransition;return}delete e.viewportEl.dataset.lizosTransition,e.viewportEl.offsetWidth,e.viewportEl.dataset.lizosTransition="active",N=window.setTimeout(()=>{N=null,o.aborted||delete e.viewportEl.dataset.lizosTransition},120)};function ie(r,E){if(o.aborted)return;he();const O=p.get(r);if(!O){if(r==="home"||!e.loadApp)return;const Z=Symbol(r);de=Z,e.viewportEl.setAttribute("aria-busy","true"),e.loadApp(r).then(xe=>{o.aborted||de!==Z||(Ie(xe()),ie(r,E))}).catch(xe=>{o.aborted||de!==Z||(he(),console.error("LizOS app load failed",r,xe),d.toast(`${r.toUpperCase()} · LOAD FAILED`,"accent"))});return}const $=g,j=p.get($),J=E?.pushHistory!==!1;if(v&&(v=!1,ke()),J&&$!==r){const Z=f[f.length-1];(!Z||Z.app!==$||Z.subLaunch!==M)&&(f.push({app:$,subLaunch:M}),f.length>24&&f.shift())}if($!==r){j?.onDeactivate?.();const Z=a.get($);Z&&(Z.dataset.active="false")}g=r,M=r==="term"?void 0:E?.subLaunch,e.screenEl.dataset.hhMode=r;const ae=a.get(r);ae&&(ae.dataset.active="true"),D.setForeground(r),U(),O.onActivate?.(E?.subLaunch),d.emit("app:open",{app:r,prevApp:$,subLaunch:E?.subLaunch}),$!==r&&Se(),e.onStateChange?.({activeApp:g,drawerOpen:v})}function ve(){if(o.aborted||he())return;if(v){X(!1,!0),Y(.6,"click");return}const r=f.pop();if(r&&p.has(r.app)&&r.app!==g){R("tick"),Y(.6,"click"),ie(r.app,{pushHistory:!1,subLaunch:r.subLaunch});return}if(g!=="home"&&p.has("home")){R("tick"),Y(.65,"click"),ie("home",{pushHistory:!1});return}R("microTick")}return e.screenEl.dataset.hhMode=g,a.forEach((r,E)=>{r.dataset.active=String(E===g)}),D.setForeground(g),te(),ke(),U(),p.get(g)?.onActivate?.(M),i&&W.play(!1),{host:pe,getActiveApp(){return g},getActiveController(){return p.get(g)},openApp:ie,goBack:ve,handleDpad(r){if(o.aborted)return;if(W.isPlaying()){W.skip();return}if(v){const $=Ee();if(r==="left"){X(!1,!0),Y(.6,"click");return}if(r==="right"){const J=$[A];J&&(R("latch"),Y(.85,"latch"),ie(J.id,{pushHistory:!0}));return}const j=r==="up"?-1:1;$.length>0&&(A=(A+j+$.length)%$.length,ke(),R("tick"),Y(.45,"tick"));return}!(p.get(g)?.onDpad?.(r)??!1)&&r==="left"&&ve()},handleDpadHold(r,E){o.aborted||v||W.isPlaying()||p.get(g)?.onDpadHold?.(r,E)},handleConfirm(){if(!o.aborted){if(W.isPlaying()){W.skip();return}if(v){const r=Ee()[A];r&&(R("latch"),Y(.85,"latch"),ie(r.id,{pushHistory:!0}));return}p.get(g)?.onConfirm?.()}},handleBack(){if(o.aborted||he())return;if(W.isPlaying()){W.skip();return}if(v){X(!1,!0),Y(.6,"click");return}(p.get(g)?.onBack?.()??!1)||ve()},handleKeyDown(r){if(o.aborted)return!1;if(W.isPlaying())return r.preventDefault(),r.stopPropagation(),W.skip(),!0;const E=r.target;return E&&(E.tagName==="INPUT"||E.tagName==="TEXTAREA")?!1:!v&&(p.get(g)?.onKeyDown?.(r)??!1)?!0:r.key==="ArrowUp"?(r.preventDefault(),this.handleDpad("up"),!0):r.key==="ArrowDown"?(r.preventDefault(),this.handleDpad("down"),!0):r.key==="ArrowLeft"?(r.preventDefault(),this.handleDpad("left"),!0):r.key==="ArrowRight"?(r.preventDefault(),this.handleDpad("right"),!0):r.key==="Enter"||r.key===" "?E?.tagName==="BUTTON"||E?.tagName==="A"?!1:(r.preventDefault(),this.handleConfirm(),!0):r.key==="Escape"?(r.preventDefault(),this.handleBack(),!0):r.key==="t"||r.key==="T"?(r.preventDefault(),v&&X(!1,!1),g==="term"?ve():(R("tick"),Y(.8,"click"),ie("term",{pushHistory:!0})),!0):r.key==="m"||r.key==="M"?(r.preventDefault(),Y(.8,"click"),X(!v,!0),!0):!1},handleKeyUp(r){o.aborted||v||p.get(g)?.onKeyUp?.(r)},getOsd(r,E=""){return v?r==="up"||r==="down"?"NAV ↑↓ · 选择应用模块":r==="right"||r==="exec"?"ENT · 启动选中应用":r==="left"||r==="return"||r==="menu"?"BACK · 关闭应用抽屉":E:p.get(g)?.getOsd?.(r)??E},showOsd:se,toggleDrawer(r){if(W.isPlaying()){W.skip();return}X(r??!v,!0)},isDrawerOpen(){return v},destroy:s}}const Nn={archive:()=>Me(()=>import("./archive.DjkXg-wh.js"),__vite__mapDeps([0,1,2,3,4,5,6])).then(e=>e.createArchiveApp),stats:()=>Me(()=>import("./stats.Bhf1kS14.js"),__vite__mapDeps([7,1,2,3,4,5,6])).then(e=>e.createStatsApp),term:()=>Me(()=>import("./term.CiUAt9_8.js"),__vite__mapDeps([8,1,2,3,4,5,6])).then(e=>e.createTermApp),pet:()=>Me(()=>import("./pet.DCtCodkx.js"),__vite__mapDeps([9,1,2,3,4])).then(e=>e.createPetApp),arcade:()=>Me(()=>import("./arcade.RHjhCE1E.js"),__vite__mapDeps([10,4,1,2,3,5,6])).then(e=>e.createArcadeApp),sys:()=>Me(()=>import("./sys.CYZSo2Iv.js"),__vite__mapDeps([11,1,2,3,4])).then(e=>e.createSysApp)};let Ye=null,Qe=null;function Ht(){const e=document.getElementById("island-console-hub");if(!e||e===Qe)return;const o=e.querySelector("[data-hh-screen]"),n=e.querySelector("[data-lizos-viewport]");if(!o||!n)return;Ye?.(),Qe=e;const s=new AbortController,{signal:t}=s;let m=null;try{e.dataset.hhPayload&&(m=JSON.parse(e.dataset.hhPayload))}catch{}const p=e.querySelector('[data-ambient-canvas="hub"]'),a=e.querySelector("[data-hero-tilt-stage]"),f=e.querySelector("[data-hh-chassis]"),g=e.querySelector("[data-hh-scanlines]"),M=e.querySelector("[data-lizos-mode]"),v=e.querySelector("[data-lizos-daemon-gh]"),A=e.querySelector("[data-lizos-boot]"),L=e.querySelector("[data-lizos-clock]"),N=e.querySelector("[data-lizos-app-menu]"),b=e.querySelector("[data-lizos-toast]"),z=e.querySelector("[data-lizos-dock-osd]"),k=[...e.querySelectorAll("[data-hh-btn]")],S=e.querySelector("[data-hh-jog]"),i=e.querySelector("[data-hh-jog-rotor]"),y=e.querySelector("[data-hh-screen-placeholder]"),c=e.querySelector("[data-hh-zoom-toggle]"),h=e.querySelector("#hh-screen-zoom-modal"),d=h?.querySelector("[data-hh-zoom-shell]")??null,l=h?.querySelector("[data-hh-zoom-mount]")??null,w=h?.querySelector("[data-hh-zoom-scale]")??null,F=h?.querySelector("[data-hh-zoom-close]")??null,D=h?[...h.querySelectorAll("[data-zoom-btn]")]:[];h&&h.parentElement!==document.body&&document.body.appendChild(h);const P=p?jt(p,{variant:"hub",pointerTarget:e}):()=>{},C=Dt();let Q=null,te=null,oe=null,ne=null,W=0,we=null;const $e=()=>{N&&(N.inert=N.dataset.open!=="true")};N&&($e(),typeof MutationObserver<"u"&&(we=new MutationObserver($e),we.observe(N,{attributes:!0,attributeFilter:["data-open"]}))),f&&(f.addEventListener("focusin",()=>{f.dataset.hhEngaged="true"},{signal:t}),f.addEventListener("focusout",u=>{const x=u.relatedTarget;x instanceof Node&&f.contains(x)||(f.dataset.hhEngaged="false")},{signal:t}));let He=!1;try{He=window.sessionStorage.getItem("lizos-boot-played")==="1"}catch{}Le()||(f&&(f.dataset.hhPoweron="on",oe=window.setTimeout(()=>{oe=null,!t.aborted&&f&&delete f.dataset.hhPoweron},900)),He&&(o.dataset.crtWake="on",te=window.setTimeout(()=>{te=null,t.aborted||delete o.dataset.crtWake},460)));const ee=(u,x,H)=>Math.max(x,Math.min(H,u)),De=!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches);let re=null,se=null,le=null,Ce=0,fe=null,pe=!1;if(a&&f&&!Le()){const u=()=>{const I=re?.getValue()??0,G=se?.getValue()??0,T=le?.getValue()??0,_=ee(I/28,-1,1),q=ee(G/28,-1,1),Oe=ee(T/22,-.2,1),Ae=Math.max(0,Oe),pt=Math.max(Math.abs(_),Math.abs(q),Ae),Bt=ee(Ce*.32+q,-1,1),Ut=Math.max(pt,Math.abs(Ce)*.35);f.style.setProperty("--hh-rx",`${I.toFixed(3)}deg`),f.style.setProperty("--hh-ry",`${G.toFixed(3)}deg`),f.style.setProperty("--hh-tz",`${T.toFixed(2)}px`),f.style.setProperty("--hh-rx-n",_.toFixed(4)),f.style.setProperty("--hh-ry-n",q.toFixed(4)),f.style.setProperty("--hh-tilt-mag",pt.toFixed(4)),f.style.setProperty("--hh-sheen-x",Bt.toFixed(4)),f.style.setProperty("--hh-sheen-o",Ut.toFixed(4)),a.style.setProperty("--hh-shadow-x",`${(6-q*16).toFixed(2)}px`),a.style.setProperty("--hh-shadow-y",`${(Ae*10).toFixed(2)}px`),a.style.setProperty("--hh-shadow-sx",(1+Ae*.14-Math.abs(q)*.05).toFixed(4)),a.style.setProperty("--hh-shadow-sy",(1+Ae*.22).toFixed(4)),a.style.setProperty("--hh-shadow-o",ee(1-Ae*.34-Math.abs(_)*.14,.45,1).toFixed(4)),a.style.setProperty("--hh-lift-n",Ae.toFixed(4))},x={value:0,stiffness:150,damping:26,mass:1.35,precision:.01,onUpdate:u};re=new Xe(x),se=new Xe(x),le=new Xe({value:0,stiffness:160,damping:25,mass:1.3,precision:.02,onUpdate:u}),a.__hhPoseMoving=()=>!!(re?.isMoving()||se?.isMoving()||le?.isMoving()),u();let H=0,K=0,B=[];const ce=(I,G,T)=>{B.push({t:I,rx:G,ry:T});const _=I-80;for(;B.length>2&&B[0].t<_;)B.shift()},me=()=>{if(B.length<2)return{vx:0,vy:0};const I=B[0],G=B[B.length-1],T=(G.t-I.t)/1e3;return T<=.005?{vx:0,vy:0}:{vx:(G.rx-I.rx)/T,vy:(G.ry-I.ry)/T}};if(!De){let I=0;const G=()=>{W=0,Ce=I,u()};a.addEventListener("pointermove",T=>{if(fe!==null)return;const _=a.getBoundingClientRect();_.width<=0||(I=ee(((T.clientX-_.left)/_.width-.5)*2,-1,1),W||(W=window.requestAnimationFrame(G)))},{passive:!0,signal:t}),a.addEventListener("pointerleave",()=>{fe===null&&(I=0,W||(W=window.requestAnimationFrame(G)))},{passive:!0,signal:t})}const Te=[...k],ge=()=>{pe||(re?.setTarget(0),se?.setTarget(0),le?.setTarget(0))};Te.forEach(I=>{I.addEventListener("pointerdown",G=>{if(G.button!==0||pe)return;const T=f.getBoundingClientRect(),_=I.getBoundingClientRect();if(T.width<=0||T.height<=0)return;const q=((_.left+_.width/2-T.left)/T.width-.5)*2,Oe=((_.top+_.height/2-T.top)/T.height-.5)*2;se?.setTarget(ee(q*2.2,-2.4,2.4)),re?.setTarget(ee(-Oe*2,-2.2,2.2)),le?.setTarget(-3)},{passive:!0,signal:t}),I.addEventListener("pointerup",ge,{passive:!0,signal:t}),I.addEventListener("pointercancel",ge,{passive:!0,signal:t}),I.addEventListener("pointerleave",ge,{passive:!0,signal:t})}),f.addEventListener("pointerdown",I=>{if(!(I.button!==0||fe!==null||I.target?.closest("button, [data-hh-jog], [data-hh-screen], a, input"))){fe=I.pointerId,H=I.clientX,K=I.clientY,pe=!1,B=[];try{f.setPointerCapture(I.pointerId)}catch{}}},{signal:t}),f.addEventListener("pointermove",I=>{if(I.pointerId!==fe)return;const G=I.clientX-H,T=I.clientY-K;if(!pe){if(Math.hypot(G,T)<4)return;pe=!0,a.dataset.dragging="true",le?.setTarget(22),ce(performance.now(),re?.getValue()??0,se?.getValue()??0)}const _=ee(G*.22,-16,16),q=De?0:ee(-T*.14,-10,10);se?.setTarget(_),re?.setTarget(q),ce(performance.now(),q,_)},{passive:!0,signal:t});const ze=I=>{if(I.pointerId!==fe)return;const G=pe;fe=null,pe=!1,delete a.dataset.dragging;try{f.hasPointerCapture(I.pointerId)&&f.releasePointerCapture(I.pointerId)}catch{}if(!G)return;const{vx:T,vy:_}=me();B=[],le?.setTarget(0),re?.setTarget(0,ee(T*.02,-40,40)),se?.setTarget(0,ee(_*.02,-60,60))};f.addEventListener("pointerup",ze,{signal:t}),f.addEventListener("pointercancel",ze,{signal:t}),f.addEventListener("lostpointercapture",ze,{signal:t})}const Fe=u=>{Ie(!0);try{ht(u)}catch{window.location.href=u}};let Ie=()=>{};const Ee=u=>{window.dispatchEvent(new CustomEvent("field07:go-slide",{detail:{index:u}}))},ke=()=>{window.dispatchEvent(new CustomEvent("field07:open-boot"))},U=Fn({screenEl:o,viewportEl:n,apps:[Vt()],async loadApp(u){return await Nn[u]()},payload:m,initialApp:"home",chassisEl:f,modeLabelEl:M,clockEl:L,bootEl:A,daemonGhEl:v,dockOsdEl:z,toastEl:b,appMenuEl:N,scanlinesEl:g,navigate:Fe,scrollToSlide:Ee,openBootDeck:ke,syncRightWingChannel:()=>{},tape:{getState:()=>C.getState(),getMeterLevels:()=>C.getMeterLevels(),toggle:()=>C.toggle(),prev:()=>C.prev(),next:()=>C.next(),subscribe:u=>C.subscribe(u)}}),de=u=>{e.querySelectorAll("[data-hh-legend]").forEach(x=>{x.dataset.hot=String(!!(u&&x.dataset.hhLegend===u))})},he=u=>{if(!u)return;const x=[...e.querySelectorAll(`[data-hh-legend="${u}"]`)];x.length&&(Q!==null&&window.clearTimeout(Q),x.forEach(H=>{H.dataset.pressed="true"}),Q=window.setTimeout(()=>{Q=null,t.aborted||x.forEach(H=>{delete H.dataset.pressed})},170))};let X=!1,Se=null,ie="";const ve=()=>{if(!X||!l)return;const u=300,x=240,H=Math.min(window.innerWidth*.84,700),K=Math.min(window.innerHeight*.64,552),B=ee(Math.min(H/u,K/x),1.05,2.3);l.style.width=`${Math.round(u*B)}px`,l.style.height=`${Math.round(x*B)}px`,o.style.setProperty("--hh-zoom-scale",B.toFixed(3)),w&&(w.textContent=`${B.toFixed(1)}×`)},r=u=>{u==="up"||u==="down"||u==="left"||u==="right"?U.handleDpad(u):u==="return"?U.handleBack():u==="exec"?U.handleConfirm():u==="focus-term"?(Y(.85,"click"),U.isDrawerOpen()&&U.toggleDrawer(!1),U.getActiveApp()==="term"?(R("tick"),U.goBack()):(R("tick"),U.openApp("term",{pushHistory:!0}))):u==="menu"&&(Y(.85,"click"),U.toggleDrawer())},E=()=>{if(X||!h||!l||!f)return;const u=document.activeElement;Se=u instanceof HTMLElement?u:null,ie=document.documentElement.style.overflow,y&&(y.hidden=!1),l.appendChild(o),o.dataset.zoomed="true",X=!0,ve(),c?.setAttribute("aria-expanded","true"),c?.setAttribute("aria-label","退出放大"),c?.setAttribute("title","退出放大 (ESC)"),h.hidden=!1,h.dataset.open="true",document.documentElement.style.overflow="hidden",R("click"),Y(.8,"click"),d?.focus({preventScroll:!0}),window.dispatchEvent(new Event("resize"))},O=(u=!1)=>{!X||!h||!f||(X=!1,delete o.dataset.zoomed,o.style.removeProperty("--hh-zoom-scale"),y&&y.parentElement===f?(f.insertBefore(o,y),y.hidden=!0):f.appendChild(o),l&&(l.style.removeProperty("width"),l.style.removeProperty("height")),h.dataset.open="false",h.hidden=!0,document.documentElement.style.overflow=ie,c?.setAttribute("aria-expanded","false"),c?.setAttribute("aria-label","放大掌机屏幕"),c?.setAttribute("title","放大屏幕 (ESC 退出)"),u||(R("tick"),(Se&&Se.isConnected?Se:f).focus({preventScroll:!0})),Se=null,window.dispatchEvent(new Event("resize")))};Ie=O,c?.addEventListener("click",u=>{u.stopPropagation(),X?O():E()},{signal:t}),F?.addEventListener("click",()=>O(),{signal:t}),h?.addEventListener("click",u=>{u.target===h&&O()},{signal:t}),D.forEach(u=>{const x=u.dataset.zoomBtn||"";if(x==="left"||x==="right"){let H=!1;const K=()=>{H&&(H=!1,U.handleDpadHold(x,!1))};u.addEventListener("pointerdown",B=>{B.button===0&&(H=!0,U.handleDpadHold(x,!0))},{signal:t}),u.addEventListener("pointerup",K,{signal:t}),u.addEventListener("pointercancel",K,{signal:t}),u.addEventListener("pointerleave",K,{signal:t})}u.addEventListener("click",H=>{r(x),H.detail>0&&(u.blur(),d?.focus({preventScroll:!0}))},{signal:t})}),window.addEventListener("keydown",u=>{X&&u.key==="Escape"&&(u.preventDefault(),u.stopPropagation(),O())},{capture:!0,signal:t}),h?.addEventListener("keydown",u=>{if(!X)return;const x=u.target;x&&(x.tagName==="INPUT"||x.tagName==="TEXTAREA")||U.handleKeyDown(u)},{signal:t}),h?.addEventListener("keyup",u=>{if(!X)return;const x=u.target;x&&(x.tagName==="INPUT"||x.tagName==="TEXTAREA")||U.handleKeyUp(u)},{signal:t}),window.addEventListener("resize",()=>{X&&ve()},{passive:!0,signal:t}),k.forEach(u=>{const x=u.dataset.hhBtn||"",H=u.dataset.hhOsd||"",K=u.dataset.hhGroup||null;if(H){const B=()=>{const me=U.getOsd(x,H);U.showOsd(me||null),de(me?K:null)},ce=()=>{U.showOsd(null),de(null)};u.addEventListener("pointerenter",B,{signal:t}),u.addEventListener("pointerleave",ce,{signal:t}),u.addEventListener("focus",B,{signal:t}),u.addEventListener("blur",ce,{signal:t})}if(x==="left"||x==="right"){let B=!1;const ce=()=>{B&&(B=!1,U.handleDpadHold(x,!1))};u.addEventListener("pointerdown",me=>{me.button===0&&(B=!0,U.handleDpadHold(x,!0))},{signal:t}),u.addEventListener("pointerup",ce,{signal:t}),u.addEventListener("pointercancel",ce,{signal:t}),u.addEventListener("pointerleave",ce,{signal:t})}u.addEventListener("click",B=>{he(K),r(x),B.detail>0&&(U.showOsd(null),de(null),u.blur(),f?.focus({preventScroll:!0}))},{signal:t})}),f?.addEventListener("keydown",u=>{const x=u.target;x&&(x.tagName==="INPUT"||x.tagName==="TEXTAREA")||x?.closest("[data-hh-jog]")||U.handleKeyDown(u)},{signal:t}),f?.addEventListener("keyup",u=>{const x=u.target;x&&(x.tagName==="INPUT"||x.tagName==="TEXTAREA")||x?.closest("[data-hh-jog]")||U.handleKeyUp(u)},{signal:t});let $=0,j=!1,J=0,ae=null,Z=0;const xe=78,Ne=u=>{$=u,i&&(i.style.transform=`rotate(${u.toFixed(1)}deg)`)};let ct="",dt=-1;const Ve=u=>{const x=Math.max(0,Math.min(1,u.progress)),H=Math.round(x*100),K=String(u.playing);K!==ct&&(ct=K,o.dataset.playing=K,S&&(S.dataset.playing=K)),H!==dt&&(dt=H,S&&S.setAttribute("aria-valuenow",String(H)))},_e=()=>{ae!==null&&(window.cancelAnimationFrame(ae),ae=null),Z=0,i&&delete i.dataset.spinning},ut=u=>{if(t.aborted||document.hidden){_e();return}const x=Z>0?Math.min(.05,Math.max(.001,(u-Z)/1e3)):1/60;Z=u;const H=C.getState();Ve(H),!Le()&&!j?(H.playing?J+=(xe-J)*Math.min(1,x*8.5):(J*=Math.exp(-x*4.8),Math.abs(J)<.8&&(J=0)),J>.1?(i&&(i.dataset.spinning="true"),Ne(($+J*x)%36e4)):!H.playing&&i&&delete i.dataset.spinning):i&&delete i.dataset.spinning,H.playing||Math.abs(J)>.8?ae=window.requestAnimationFrame(ut):_e()},Ke=()=>{ae===null&&!document.hidden&&(Z=0,ae=window.requestAnimationFrame(ut))};Ve(C.getState()),C.getState().playing&&Ke();const _t=C.subscribe(u=>{t.aborted||(Ve(u),(u.playing||Math.abs(J)>.8)&&Ke())});if(S&&i){const u=S.dataset.hhOsd||"REEL · 单击播放/暂停 · 旋转搓带调进度",x=()=>{U.showOsd(u),de("jog")},H=()=>{U.showOsd(null),de(null)};S.addEventListener("pointerenter",x,{signal:t}),S.addEventListener("pointerleave",H,{signal:t}),S.addEventListener("focus",x,{signal:t}),S.addEventListener("blur",H,{signal:t});let K=0,B=0,ce=0,me=!1,Te=0,ge=null;const ze=T=>{const _=S.getBoundingClientRect(),q=_.left+_.width/2,Oe=_.top+_.height/2;return Math.atan2(T.clientY-Oe,T.clientX-q)*180/Math.PI};S.addEventListener("pointerdown",T=>{if(!(T.button!==0||j)){j=!0,ge=T.pointerId,me=!1,B=T.clientX,ce=T.clientY,K=ze(T),Te=0,i.dataset.dragging="true";try{S.setPointerCapture(T.pointerId)}catch{}}},{signal:t}),S.addEventListener("pointermove",T=>{if(!j||ge!==null&&T.pointerId!==ge)return;Math.hypot(T.clientX-B,T.clientY-ce)>4&&(me=!0);const _=ze(T);let q=_-K;q>180&&(q-=360),q<-180&&(q+=360),K=_,Ne($+q),Te+=q,C.scrubByDeltaSec(q/360*24),Math.abs(Te)>=18&&(R("microTick"),Y(.4,"tick"),Te=0)},{signal:t});const I=T=>{if(!(!j||ge!==null&&T.pointerId!==ge)){j=!1,ge=null,delete i.dataset.dragging;try{S.hasPointerCapture(T.pointerId)&&S.releasePointerCapture(T.pointerId)}catch{}T.type==="pointerup"&&!me&&(C.toggle(),R("click"),he("jog"),Y(.8,"latch")),document.activeElement===S&&S.blur()}};S.addEventListener("pointerup",I,{signal:t}),S.addEventListener("pointercancel",I,{signal:t}),S.addEventListener("lostpointercapture",I,{signal:t});let G=0;S.addEventListener("wheel",T=>{if(Math.abs(T.deltaY)<4)return;T.preventDefault(),T.stopPropagation();const _=Date.now();if(_-G<70)return;G=_;const q=T.deltaY>=0?1:-1;C.scrubByDeltaSec(q*3),Ne($+q*18),R("microTick"),Y(.35,"tick")},{passive:!1,signal:t}),S.addEventListener("keydown",T=>{T.key==="ArrowRight"||T.key==="ArrowUp"?(T.preventDefault(),C.scrubByDeltaSec(5),Ne($+20),R("microTick")):T.key==="ArrowLeft"||T.key==="ArrowDown"?(T.preventDefault(),C.scrubByDeltaSec(-5),Ne($-20),R("microTick")):(T.key==="Enter"||T.key===" ")&&(T.preventDefault(),C.toggle(),R("click"),he("jog"),Y(.8,"latch"))},{signal:t})}const ft=e.querySelector("[data-hero-copy-rss]"),Be=e.querySelector("[data-hero-copy-rss-label]");ft?.addEventListener("click",async()=>{const u=ft.dataset.rssUrl||`${window.location.origin}/rss.xml`,x=await Wt(u);if(!t.aborted){if(!x){ht("/subscribe");return}R("click"),Be&&(Be.textContent="已复制 ✓"),ne!==null&&window.clearTimeout(ne),ne=window.setTimeout(()=>{ne=null,!t.aborted&&Be&&(Be.textContent="复制 RSS")},1800)}},{signal:t}),e.querySelector("[data-hub-scroll-down]")?.addEventListener("click",()=>{R("tick"),Ee(1)},{signal:t}),document.addEventListener("visibilitychange",()=>{document.hidden?_e():!t.aborted&&(C.getState().playing||Math.abs(J)>.8)&&Ke()},{signal:t}),Ye=()=>{O(!0),h&&h.parentElement===document.body&&h.remove(),we?.disconnect(),we=null,U.destroy(),_e(),_t(),P(),W&&(window.cancelAnimationFrame(W),W=0),oe!==null&&(window.clearTimeout(oe),oe=null),f&&delete f.dataset.hhPoweron,re?.stop(),se?.stop(),le?.stop(),re=null,se=null,le=null,ne!==null&&(window.clearTimeout(ne),ne=null),a&&(delete a.dataset.dragging,delete a.__hhPoseMoving),te!==null&&(window.clearTimeout(te),te=null),Q!==null&&(window.clearTimeout(Q),Q=null),s.abort(),Qe=null}}document.addEventListener("astro:page-load",Ht);document.addEventListener("astro:before-swap",()=>{Ye?.(),Ye=null});document.readyState!=="loading"&&Ht();export{vn as A,wn as M,bn as T,Me as _,be as e,lt as i,En as r};
