const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["_astro/statsPanel.DTCrEQSI.js","_astro/tape-player.BLrLr8M3.js","_astro/site.C8XhkuuN.js","_astro/motion.BCyKbBJC.js","_astro/sound.CevPWB1g.js","_astro/router.2W7FzLmj.js","_astro/termPanel.YEzAKY-n.js","_astro/petPanel.CYnEyBJn.js","_astro/arcadePanel.DvDDcMiN.js","_astro/sysPanel.B9ewh_E-.js","_astro/archive.BluPiQ71.js","_astro/stats.C-9j4p5C.js","_astro/term.DC6nw0L-.js","_astro/pet.D31vvq5d.js","_astro/arcade.C99-uRoj.js","_astro/sys.K6yTJHbh.js"])))=>i.map(i=>d[i]);
import{n as kn}from"./router.2W7FzLmj.js";import{e as j,a as Ue,F as ot,g as sn,m as An,c as Mn,f as _t}from"./tape-player.BLrLr8M3.js";import{p as Ae}from"./motion.BCyKbBJC.js";import{p as N,g as rt,b as Ln,s as Cn}from"./sound.CevPWB1g.js";import"./site.C8XhkuuN.js";const zn="modulepreload",Dn=function(e){return"/"+e},Bt={},Ee=function(t,a,i){let n=Promise.resolve();if(a&&a.length>0){let m=function(h){return Promise.all(h.map(k=>Promise.resolve(k).then(E=>({status:"fulfilled",value:E}),E=>({status:"rejected",reason:E}))))};document.getElementsByTagName("link");const r=document.querySelector("meta[property=csp-nonce]"),T=r?.nonce||r?.getAttribute("nonce");n=m(a.map(h=>{if(h=Dn(h),h in Bt)return;Bt[h]=!0;const k=h.endsWith(".css"),E=k?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${h}"]${E}`))return;const M=document.createElement("link");if(M.rel=k?"stylesheet":zn,k||(M.as="script"),M.crossOrigin="",M.href=h,T&&M.setAttribute("nonce",T),document.head.appendChild(M),k)return new Promise(($,P)=>{M.addEventListener("load",$),M.addEventListener("error",()=>P(new Error(`Unable to preload CSS for ${h}`)))})}))}function u(m){const r=new Event("vite:preloadError",{cancelable:!0});if(r.payload=m,window.dispatchEvent(r),!r.defaultPrevented)throw m}return n.then(m=>{for(const r of m||[])r.status==="rejected"&&u(r.reason);return t().catch(u)})},X=[{id:"archive",num:"01",label:"ARCHIVE",subtitle:"内容档案",defaultBadge:"04 CH"},{id:"stats",num:"02",label:"STATS",subtitle:"代码统计",defaultBadge:"1.8K"},{id:"term",num:"03",label:"TERM",subtitle:"交互终端",defaultBadge:"ZSH"},{id:"pet",num:"04",label:"PET",subtitle:"伴生核心",defaultBadge:"UNIT-07"},{id:"arcade",num:"05",label:"ARCADE",subtitle:"掌机街机",defaultBadge:"2 PLAY"},{id:"sys",num:"06",label:"SYS",subtitle:"硬件设置",defaultBadge:"TP-7"}];function B(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function yt(e,t=36){const a=Math.max(12,Math.round(t)),i=`width="${a}" height="${a}" viewBox="0 0 36 36" fill="none" aria-hidden="true"`;switch(e){case"archive":return`<svg ${i}>
        <path d="M6 12V7.5C6 6.67 6.67 6 7.5 6H12M24 6h4.5C29.33 6 30 6.67 30 7.5V12M30 24v4.5c0 .83-.67 1.5-1.5 1.5H24M12 30H7.5C6.67 30 6 29.33 6 28.5V24" stroke="#F3F5F8" stroke-width="2" stroke-linecap="square"/>
        <circle cx="18" cy="18" r="6" stroke="#F3F5F8" stroke-width="1.75"/>
        <circle cx="18" cy="18" r="2.2" fill="#E05320"/>
        <circle cx="10.5" cy="18" r="1.1" fill="#525B69"/>
        <circle cx="25.5" cy="18" r="1.1" fill="#525B69"/>
      </svg>`;case"term":return`<svg ${i}>
        <rect x="4.5" y="6.5" width="27" height="23" rx="2.5" stroke="#F3F5F8" stroke-width="1.9"/>
        <line x1="5" y1="11.5" x2="31" y2="11.5" stroke="#2D3340" stroke-width="1.2"/>
        <circle cx="8.5" cy="9" r="1" fill="#E05320"/>
        <circle cx="12" cy="9" r="1" fill="#525B69"/>
        <circle cx="15.5" cy="9" r="1" fill="#525B69"/>
        <path d="M10 17.5L15.2 21L10 24.5" stroke="#F3F5F8" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="18" y="22.8" width="7.5" height="2.4" rx="0.6" fill="#E05320"/>
      </svg>`;case"stats":return`<svg ${i}>
        <rect x="4.5" y="5.5" width="27" height="25" rx="2.5" stroke="#262C38" stroke-width="1.4"/>
        <line x1="8" y1="26.5" x2="28" y2="26.5" stroke="#525B69" stroke-width="1.4" stroke-linecap="round"/>
        <rect x="8.5" y="19" width="3.4" height="6" rx="0.8" fill="#8E99A8"/>
        <rect x="13.8" y="14" width="3.4" height="11" rx="0.8" fill="#F3F5F8"/>
        <rect x="19.1" y="9" width="3.4" height="16" rx="0.8" fill="#E05320"/>
        <rect x="24.4" y="15.5" width="3.4" height="9.5" rx="0.8" fill="#F3F5F8"/>
        <circle cx="20.8" cy="7.2" r="1" fill="#E05320"/>
      </svg>`;case"pet":return`<svg ${i}>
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
      </svg>`;case"arcade":return`<svg ${i}>
        <rect x="4.5" y="9.5" width="27" height="17" rx="5.5" stroke="#F3F5F8" stroke-width="1.9"/>
        <path d="M11.5 14.5v7M8 18h7" stroke="#F3F5F8" stroke-width="2" stroke-linecap="round"/>
        <circle cx="22.5" cy="19.5" r="1.9" fill="#F3F5F8"/>
        <circle cx="26.5" cy="16.2" r="1.9" fill="#E05320"/>
        <circle cx="18" cy="14" r="1.1" fill="#525B69"/>
        <circle cx="18" cy="22" r="1.1" fill="#525B69"/>
      </svg>`;case"sys":return`<svg ${i}>
        <circle cx="18" cy="18" r="10.5" stroke="#F3F5F8" stroke-width="1.9"/>
        <circle cx="18" cy="18" r="4.5" stroke="#8E99A8" stroke-width="1.5"/>
        <line x1="18" y1="18" x2="23.5" y2="12.5" stroke="#E05320" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="18" cy="4.8" r="1.2" fill="#525B69"/>
        <circle cx="31.2" cy="18" r="1.2" fill="#525B69"/>
        <circle cx="18" cy="31.2" r="1.2" fill="#525B69"/>
        <circle cx="4.8" cy="18" r="1.2" fill="#525B69"/>
      </svg>`;case"home":default:return`<svg ${i}>
        <rect x="6.5" y="6.5" width="9.5" height="9.5" rx="2" stroke="#F3F5F8" stroke-width="1.8"/>
        <rect x="20" y="6.5" width="9.5" height="9.5" rx="2" stroke="#F3F5F8" stroke-width="1.8"/>
        <rect x="6.5" y="20" width="9.5" height="9.5" rx="2" stroke="#F3F5F8" stroke-width="1.8"/>
        <rect x="20" y="20" width="9.5" height="9.5" rx="2" fill="#E05320"/>
      </svg>`}}const Ut="lizos-home-css";function $n(){if(typeof document>"u"||document.getElementById(Ut))return;const e=document.createElement("style");e.id=Ut,e.textContent=`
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
  `,document.head.appendChild(e)}function In(){let e=null,t=null,a=0,i=!1,n=null,u=null,m=null,r=null,T=null,h=null,k=null,E=[];const M=[],$=()=>{n!==null&&(window.clearInterval(n),n=null)},P=()=>{if(!e)return;const f=X[a]??X[0];f&&e.bus.emit("home:focus",{appId:f.id,index:a})},y=()=>{!t||Ae()||(u!==null&&(window.clearTimeout(u),u=null),delete t.dataset.waking,t.offsetWidth,t.dataset.waking="true",u=window.setTimeout(()=>{u=null,t&&delete t.dataset.waking},300))},x=()=>{if(!e)return;const f=X[a]??X[0];f&&(r&&(r.innerHTML=yt(f.id,56)),T&&(T.textContent=f.num),h&&(h.textContent=f.label),E.forEach((v,c)=>{const l=c===a;v.dataset.active=String(l),v.setAttribute("aria-selected",String(l))}))},S=()=>{if(!e)return;const f=X[a]??X[0];if(!f)return;const c=e.getHomeSummary()[f.id]||f.defaultBadge;k&&(k.textContent=c)},C=()=>{!i||!e||typeof window>"u"||n===null&&(n=window.setInterval(()=>{!i||!e||document.hidden||S()},600))},o=(f,v=!0)=>{if(X.length===0)return;a=(f%X.length+X.length)%X.length,x(),S(),v&&P()},w=f=>{if(!e||X.length===0)return;const v=(f%X.length+X.length)%X.length;o(v,!0);const c=X[v];N("latch"),j(.85,"latch"),e.openApp(c.id,{pushHistory:!0})};return{id:"home",mount(f,v){$n(),e=v,t=f,f.innerHTML="",f.className="lizos-app-view lizos-home",f.removeAttribute("style");const c=X[a]??X[0];f.innerHTML=`
        <div class="lizos-home-stage">
          <button
            type="button"
            class="lizos-home-hero"
            data-home-hero
            aria-label="Launch active module"
          >
            <span class="lizos-home-icon" data-home-icon>${c?yt(c.id,56):""}</span>
            <span class="lizos-home-heading">
              <span class="lizos-home-index" data-home-index>${B(c?.num??"01")}</span>
              <span class="lizos-home-title" data-home-title>${B(c?.label??"ARCHIVE")}</span>
            </span>
            <span class="lizos-home-telemetry" data-home-telemetry>
              <span class="lizos-home-telemetry-pip" aria-hidden="true"></span>
              <span data-home-telemetry-text>${B(c?.defaultBadge??"04 CH")}</span>
            </span>
          </button>
        </div>
        <div class="lizos-home-rail" role="listbox" aria-label="Liz Folio 模块索引">
          ${X.map((l,g)=>`
              <button
                type="button"
                role="option"
                class="lizos-home-rail-item"
                data-lizos-home-rail="${g}"
                data-active="${g===a?"true":"false"}"
                aria-selected="${g===a?"true":"false"}"
                aria-label="${B(l.num)} ${B(l.label)}"
              >${B(l.num)}</button>
            `).join("")}
        </div>
      `,m=f.querySelector("[data-home-hero]"),r=f.querySelector("[data-home-icon]"),T=f.querySelector("[data-home-index]"),h=f.querySelector("[data-home-title]"),k=f.querySelector("[data-home-telemetry-text]"),E=[...f.querySelectorAll("[data-lizos-home-rail]")],m?.addEventListener("click",()=>{w(a),e?.focusChassis()},{signal:v.signal}),E.forEach((l,g)=>{l.addEventListener("click",()=>{w(g),e?.focusChassis()},{signal:v.signal})}),M.push(v.stats.subscribe(()=>{i&&S()}),v.pet.subscribe(()=>{i&&S()}),v.vfs.subscribe(()=>{i&&S()}),v.bus.on("proc:change",()=>{i&&S()}),v.bus.on("arcade:score",()=>{i&&S()}),v.bus.on("home:select",({index:l,open:g})=>{g?w(l):(o(l,!0),N("tick"),j(.45,"tick"))}),v.bus.on("home:wake",()=>{y()})),document.addEventListener("visibilitychange",()=>{document.hidden?$():i&&(S(),C())},{signal:v.signal}),x(),S()},onActivate(){i=!0,e&&(e.setModeLabel("MAIN"),e.setDockHint("↑↓ RAIL · 1-6 JUMP · ● OPEN"),e.setSoftAction('<span class="text-[#E05320]">●</span> ENT'),x(),S(),P(),C())},onDeactivate(){i=!1,$()},onDpad(f){return f==="up"||f==="down"?(o(a+(f==="up"?-1:1),!0),N("tick"),j(.45,"tick"),!0):f==="right"?(w(a),!0):(f==="left"&&N("microTick"),!1)},onConfirm(){return w(a),!0},onBack(){return!1},onKeyDown(f){return f.key>="1"&&f.key<="6"?(f.preventDefault(),w(Number(f.key)-1),!0):!1},getOsd(f){return f==="up"||f==="down"?"NAV ↑↓ · 切换模块滚轮":f==="right"||f==="exec"?"ENT / → · 启动当前模块":f==="left"||f==="return"?"BACK · 当前已在主屏 MAIN":f==="focus-term"?"TERM · 一键进入 CLI 终端":f==="menu"?"APP · 打开 Liz Folio 应用抽屉":null},getBadgeText(){return"MAIN"},destroy(){for(i=!1,$(),u!==null&&(window.clearTimeout(u),u=null);M.length>0;)M.pop()?.();t&&(t.innerHTML=""),t=null,e=null,m=null,r=null,T=null,h=null,k=null,E=[]}}}const an="lizos-vfs-v2",bt="lizos-hi-tetris",wt="lizos-hi-mario",Rn=["archive","lab","arcade","notes","sys"],qt=new Set(["/lab","/arcade","/notes"]),On=new Set(["/sys/pet.json","/sys/stats.json"]),Nn={source:"local",handle:null,lens:"activity",events:1842,streak:44,activeDays:268,uptimeDays:914,publicRepos:4,totalStars:0,followers:0,recentCommits:0,languages:[{name:"TS",pct:48},{name:"RS",pct:22},{name:"MDX",pct:20},{name:"SH",pct:10}],repos:[],updatedAt:0},ke={name:"UNIT-07",level:1,xp:0,xpMax:100,energy:82,mood:"IDLE",sleeping:!1,feedCount:0,lastAction:"BOOT"},Fn=["Liz Folio v3.0 VIRTUAL FILE SYSTEM","================================","/archive/             RO  Site frames, essays, field & exposure","/sys/stats.json       RW  Live code stats & GitHub telemetry snapshot","/arcade/scores.json   RW  High-score registry (tetris/mario)","/notes/               RW  User scratch notes","/sys/pet.json         RW  UNIT-07 persistent companion state","/sys/*                RO  Live hardware nodes (info/volume/theme/fx/uptime)","","TIP: Use ls, cd, cat, write, rm, ps, kill, stats, gh, reboot in TERM."].join(`
`);function st(e){if(typeof window>"u")return 0;try{const t=window.localStorage.getItem(e),a=Number(t);return Number.isFinite(a)&&a>0?Math.floor(a):0}catch{return 0}}function jt(e,t){if(!(typeof window>"u"))try{const a=Math.max(0,Math.floor(Number.isFinite(t)?t:0));window.localStorage.setItem(e,String(a))}catch{}}function Pn(e){const t=Math.max(0,Math.floor(e)),a=Math.floor(t/3600),i=Math.floor(t%3600/60),n=t%60;return a>0?`${String(a).padStart(2,"0")}:${String(i).padStart(2,"0")}:${String(n).padStart(2,"0")}`:`${String(i).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function ve(e){let t=e.trim();if(!t||t==="~"||t==="/home/liz07")return"/";t.startsWith("~/")&&(t=`/${t.slice(2)}`),t.startsWith("/home/liz07/")&&(t=`/${t.slice(12)}`),t.startsWith("/")||(t=`/${t}`);const a=t.split("/"),i=[];for(const n of a)!n||n==="."||(n===".."?i.pop():i.push(n));return`/${i.join("/")}`}function Gt(e){const t=e.lastIndexOf("/");return t<=0?"/":e.slice(0,t)}function Ze(e){if(e==="/")return"/";const t=e.lastIndexOf("/");return t>=0?e.slice(t+1):e}function Vt(e,t){return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g,"-").replace(/^-+|-+$/g,"")||t}function Hn(e){const t=new Set(["/archive","/archive/selected","/archive/writing","/archive/field"]),a=new Map;(e?.frames&&e.frames.length>0?e.frames:e?[{code:e.selectedCode,title:e.selectedTitle,summary:e.selectedSummary,meta:e.selectedMeta,url:e.selectedUrl,kind:"6×6 FRAME"}]:[]).forEach((r,T)=>{const h=`/archive/selected/${Vt(r.code,`f0${T+1}`)}.txt`;a.set(h,[`CODE: ${r.code}`,`KIND: ${r.kind}`,`TITLE: ${r.title}`,`META: ${r.meta}`,`URL: ${r.url}`,"",r.summary].join(`
`))}),(e?.essays??[]).forEach((r,T)=>{const h=`/archive/writing/${Vt(r.code,`e0${T+1}`)}.txt`;a.set(h,[`CODE: ${r.code}`,`TITLE: ${r.title}`,`META: ${r.meta}`,`URL: ${r.url}`,...r.summary?["",r.summary]:[]].join(`
`))}),a.set("/archive/field/daily.txt",[`CODE: ${e?.dailyCode??"D01"}`,`DATE: ${e?.dailyFullDate??e?.dailyDate??"--"}`,`MOOD: ${e?.dailyMood??"CALM"}`,`TITLE: ${e?.dailyTitle??"Field Log"}`].join(`
`));const u=e?.labs&&e.labs.length>0?e.labs.map(r=>`[${r.code}] ${r.title}
${r.meta} · ${r.url}
${r.summary}`).join(`

`):"No lab entries mounted.";a.set("/archive/field/labs.txt",u);const m=e?.projects&&e.projects.length>0?e.projects.map(r=>`[${r.vol} · ${r.status}] ${r.title}
${r.tagline}
URL: ${r.url}`).join(`

`):`[${e?.projectVol??"VOL.01"} · ${e?.projectStatus??"ACTIVE"}] ${e?.projectTitle??"Project"}`;return a.set("/archive/field/projects.txt",m),a.set("/archive/exposure.json",JSON.stringify({coords:e?.coords??"31.23°N 121.47°E",focus:e?.focus??"OPTICS / DESIGN",...e?.exposure??{events:0,streak:0,activeDays:0,uptimeDays:913,records:0}},null,2)),{dirs:t,files:a}}function _n(){const e=Date.now(),t=new Map;return t.set("/sys/stats.json",{content:JSON.stringify(Nn,null,2),mtime:e}),t.set("/sys/pet.json",{content:JSON.stringify(ke,null,2),mtime:e}),t.set("/notes/readme.txt",{content:Fn,mtime:e}),t.set("/arcade/scores.json",{content:JSON.stringify({tetris:st(bt),mario:st(wt)},null,2),mtime:e}),t}function Bn(){const e=_n();if(typeof window>"u")return{files:e,seeded:!1};try{const t=window.localStorage.getItem(an);if(!t)return{files:e,seeded:!0};const a=JSON.parse(t);if(a&&a.version===2&&a.files&&typeof a.files=="object"){const i=new Map;for(const[u,m]of Object.entries(a.files)){const r=ve(u);m&&typeof m.content=="string"&&i.set(r,{content:m.content,mtime:typeof m.mtime=="number"?m.mtime:Date.now()})}let n=!1;for(const u of["/sys/stats.json","/sys/pet.json","/arcade/scores.json"])if(!i.has(u)){const m=e.get(u);m&&(i.set(u,m),n=!0)}return{files:i,seeded:n}}}catch{}return{files:e,seeded:!0}}function Un(e,t={}){const a=t.getBootTimeMs?.()??Date.now(),i=Hn(e),{files:n,seeded:u}=Bn(),m=new Set,r=()=>{if(!(typeof window>"u"))try{const c={};n.forEach((g,O)=>{c[O]=g});const l={version:2,files:c};window.localStorage.setItem(an,JSON.stringify(l))}catch{}};u&&r();const T=c=>{m.forEach(l=>{try{l(c)}catch{}})},h=()=>{const c=n.get("/arcade/scores.json");let l=st(bt),g=st(wt);if(c)try{const I=JSON.parse(c.content);typeof I.tetris=="number"&&Number.isFinite(I.tetris)&&(l=Math.max(l,Math.floor(I.tetris))),typeof I.mario=="number"&&Number.isFinite(I.mario)&&(g=Math.max(g,Math.floor(I.mario)))}catch{}const O=JSON.stringify({tetris:l,mario:g},null,2);return(!c||c.content!==O)&&(n.set("/arcade/scores.json",{content:O,mtime:Date.now()}),r()),O},k=c=>{try{const l=JSON.parse(c);typeof l.tetris=="number"&&Number.isFinite(l.tetris)&&jt(bt,l.tetris),typeof l.mario=="number"&&Number.isFinite(l.mario)&&jt(wt,l.mario)}catch{}},E=c=>{const l=t.getVolume?t.getVolume():rt(),g=Math.round(l*100),O=t.getTheme?.()??(typeof document<"u"&&document.documentElement.classList.contains("dark")?"907X DARK":"TP-7 SILVER"),I=t.getFx?.()??Ue(),U=ot.find(ae=>ae.id===I||ae.label===I)?.label??I.toUpperCase(),Y=t.getUptimeDays?.()??e?.exposure.uptimeDays??913,ie=Math.max(0,Math.floor((Date.now()-a)/1e3));switch(c){case"/sys/info":return["OS: Liz Folio v2.0 (MICROKERNEL)","HOST: Liz Folio CNC HANDHELD",`CHASSIS: ${O}`,`COORDS: ${e?.coords??"31.23°N 121.47°E"}`,`FOCUS: ${e?.focus??"OPTICS / DESIGN"}`].join(`
`);case"/sys/volume":return g>0?`${g}% (ON)`:"0% (MUTE)";case"/sys/theme":return O;case"/sys/fx":return U;case"/sys/uptime":return`SITE ${Y}D · SESSION ${Pn(ie)}`;default:return null}},M=["/sys/info","/sys/volume","/sys/theme","/sys/fx","/sys/uptime"],$=c=>{if(On.has(c))return!0;for(const l of qt)if(c.startsWith(`${l}/`))return!0;return!1},P=c=>{if(c==="/"||c==="/sys"||qt.has(c)||i.dirs.has(c))return!0;if($(c)&&!n.has(c)){const l=`${c}/`;for(const g of n.keys())if(g.startsWith(l))return!0}return!1},y=(c,l)=>{const g=l.trim();if(!g)return ve(c||"/");if(g==="~"||g.startsWith("~/")||g.startsWith("/"))return ve(g);const O=ve(c||"/");return ve(O==="/"?`/${g}`:`${O}/${g}`)},x=c=>{const l=ve(c);return l==="/arcade/scores.json"?h():i.files.has(l)?i.files.get(l)??null:n.has(l)?n.get(l)?.content??null:l.startsWith("/sys/")?E(l):null},S=c=>{const l=ve(c);if(P(l)){const g=l==="/"||l==="/sys"||l.startsWith("/archive");return{name:Ze(l),path:l,kind:"dir",readonly:g,size:0}}if(i.files.has(l)){const g=i.files.get(l)??"";return{name:Ze(l),path:l,kind:"file",readonly:!0,size:g.length,mime:l.endsWith(".json")?"application/json":"text/plain"}}if(n.has(l)){const g=l==="/arcade/scores.json"?h():n.get(l).content,O=n.get(l);return{name:Ze(l),path:l,kind:"file",readonly:!1,size:g.length,mime:l.endsWith(".json")?"application/json":"text/plain",mtime:O.mtime}}if(l.startsWith("/sys/")){const g=E(l);return g===null?null:{name:Ze(l),path:l,kind:"file",readonly:!0,size:g.length,mime:"text/plain"}}return null},C=c=>{const l=ve(c);if(l==="/")return Rn.map(U=>S(`/${U}`)).filter(Boolean);const g=S(l);if(!g)return[];if(g.kind==="file")return[g];const O=new Map,I=U=>{if(O.has(U))return;const Y=S(U);Y&&O.set(U,Y)};if(l==="/sys")M.forEach(I),n.has("/sys/stats.json")&&I("/sys/stats.json"),n.has("/sys/pet.json")&&I("/sys/pet.json");else if(l.startsWith("/archive")){for(const U of i.dirs)Gt(U)===l&&I(U);for(const U of i.files.keys())Gt(U)===l&&I(U)}else{const U=`${l}/`;for(const Y of n.keys()){if(!Y.startsWith(U))continue;const ie=Y.slice(U.length),ae=ie.indexOf("/"),me=ae>=0?`${l}/${ie.slice(0,ae)}`:Y;I(me)}}return[...O.values()].sort((U,Y)=>U.kind!==Y.kind?U.kind==="dir"?-1:1:U.name.localeCompare(Y.name))},o=(c,l)=>{const g=ve(c);return!$(g)||P(g)?!1:(n.set(g,{content:l,mtime:Date.now()}),g==="/arcade/scores.json"&&k(l),r(),T(g),!0)};return{resolve:y,stat:S,ls:C,read:x,write:o,append:(c,l)=>{const g=ve(c);if(!$(g)||P(g))return!1;const O=n.get(g)?.content??"",I=O?`${O.endsWith(`
`)?O:`${O}
`}${l}`:l;return o(g,I)},rm:c=>{const l=ve(c);return!$(l)||!n.has(l)?!1:(n.delete(l),r(),T(l),!0)},subscribe:c=>(m.add(c),()=>{m.delete(c)})}}const Wt="/sys/pet.json",qn=new Set(["IDLE","HAPPY","GROOVE","SLEEP","FOCUSED"]),jn=2e4,Gn=3e3;function Yt(e){return 100+Math.max(0,e-1)*50}function Kt(e){return Number.isFinite(e)?Math.min(100,Math.max(0,Math.round(e))):82}function Vn(e,t,a){let i={name:ke.name,level:ke.level,xp:ke.xp,xpMax:ke.xpMax,energy:ke.energy,mood:ke.mood,sleeping:ke.sleeping,feedCount:ke.feedCount,lastAction:ke.lastAction};const n=e.read(Wt);if(n)try{const o=JSON.parse(n),w=typeof o.level=="number"&&Number.isFinite(o.level)&&o.level>=1?Math.floor(o.level):1,f=typeof o.xpMax=="number"&&Number.isFinite(o.xpMax)&&o.xpMax>=50?Math.floor(o.xpMax):Yt(w),v=typeof o.xp=="number"&&Number.isFinite(o.xp)&&o.xp>=0?Math.floor(o.xp)%f:0,c=!!o.sleeping,l=c?"SLEEP":o.mood&&qn.has(o.mood)?o.mood:"IDLE";i={name:typeof o.name=="string"&&o.name.trim()?o.name.trim():"UNIT-07",level:w,xp:v,xpMax:f,energy:typeof o.energy=="number"?Kt(o.energy):82,mood:l,sleeping:c,feedCount:typeof o.feedCount=="number"&&Number.isFinite(o.feedCount)?Math.max(0,Math.floor(o.feedCount)):0,lastAction:typeof o.lastAction=="string"&&o.lastAction.trim()?o.lastAction.trim():"BOOT"}}catch{}let u=!1,m=null,r=null;const T=new Set,h=()=>{m!==null&&(window.clearTimeout(m),m=null)},k=()=>({...i}),E=()=>{e.write(Wt,JSON.stringify(i,null,2));const o=k();t.emit("pet:state",o),T.forEach(w=>{try{w(o)}catch{}})},M=()=>{typeof window>"u"||u||(h(),m=window.setTimeout(()=>{m=null,!(u||i.sleeping)&&i.mood!=="IDLE"&&(i.mood="IDLE",E())},Gn))},$=(o,w="XP")=>{if(u)return k();const f=Math.max(0,Math.floor(Number.isFinite(o)?o:0));i.xp+=f;let v=!1;for(;i.xp>=i.xpMax;)i.xp-=i.xpMax,i.level+=1,i.xpMax=Yt(i.level),v=!0;return i.lastAction=w,E(),v&&t.toast(`UNIT-07 LVL ${i.level}`,"accent"),k()},P=()=>u?k():(i.sleeping=!1,i.energy=Kt(i.energy+22),i.feedCount+=1,i.mood="HAPPY",M(),$(15,"FEED")),y=()=>u?k():(i.sleeping=!1,i.mood="HAPPY",M(),$(10,"PING")),x=()=>(u||(h(),i.sleeping=!i.sleeping,i.mood=i.sleeping?"SLEEP":"IDLE",i.lastAction=i.sleeping?"SLEEP":"WAKE",E()),k()),S=t.on("term:cmd",()=>{u||(i.sleeping||(i.mood="FOCUSED",M()),$(5,"TERM"))}),C=t.on("arcade:score",o=>{if(u)return;const w=o&&typeof o.points=="number"&&Number.isFinite(o.points)?o.points:0,f=Math.max(5,Math.floor(w/10));i.sleeping||(i.mood="GROOVE",M()),$(f,"ARCADE")});return typeof window<"u"&&(r=window.setInterval(()=>{if(u)return;const o=i.energy;i.sleeping?i.energy=Math.min(100,i.energy+2):i.energy=Math.max(10,i.energy-1),i.energy!==o&&E()},jn)),{getState:k,feed:P,ping:y,toggleSleep:x,addXp:$,subscribe(o){return u?()=>{}:(T.add(o),o(k()),()=>{T.delete(o)})},destroy(){u||(u=!0,h(),r!==null&&(window.clearInterval(r),r=null),S(),C(),T.clear())}}}const Wn="/sys/stats.json",Ye="lizos-gh-user",at="lizos-gh-cache-v1",Yn=900*1e3,Kn=6e3,Xn=/^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/,Ke=["activity","languages","repos"],vt=[{name:"TS",pct:48},{name:"RS",pct:22},{name:"MDX",pct:20},{name:"SH",pct:10}],Jn=[118,134,152,128,166,149,138,174,162,189,214,198],ft=[{name:"Liz Folio // WEB",desc:"TP-7 × 907X modular console & archive",lang:"TS",stars:0,url:"/projects",status:"ACTIVE"},{name:"Liz Folio KERNEL",desc:"Deterministic VFS, bus & OLED apps",lang:"TS",stars:0,url:"/lab",status:"CORE"},{name:"AUDIO SYNTH",desc:"Zero-beep physical foley engine",lang:"TS",stars:0,url:"/lab",status:"ONLINE"},{name:"SIGNAL TOKENS",desc:"Anodized silver & matte obsidian CSS",lang:"MDX",stars:0,url:"/writing",status:"SPEC"}];function tt(e){if(!e)return"";let t=e.trim();return t=t.replace(/^https?:\/\/(?:www\.)?github\.com\//i,""),t=t.replace(/^@+/,""),t=t.split(/[/?#]/)[0]?.trim()??"",t}function Et(e){return Xn.test(e)}function kt(e,t=!0){if(typeof e!="string"||/[\s\\]/.test(e))return!1;if(e.startsWith("/"))return t&&!e.startsWith("//");if(!/^https?:\/\/[^/]/i.test(e))return!1;try{const{protocol:a}=new URL(e);return a==="https:"||a==="http:"}catch{return!1}}function St(e){const t=e.trim();if(!t)return"CODE";const a=t.toUpperCase(),i={TYPESCRIPT:"TS",JAVASCRIPT:"JS",RUST:"RS",PYTHON:"PY",SHELL:"SH",BASH:"SH",ZSH:"SH","MDX / CSS":"MDX",MARKDOWN:"MD",ASTRO:"ASTRO",GO:"GO",GOLANG:"GO","C++":"CPP","C#":"CS",SVELTE:"SVELTE",HTML:"HTML",CSS:"CSS",SCSS:"SCSS",VUE:"VUE",LUA:"LUA",ZIG:"ZIG",SWIFT:"SWIFT",KOTLIN:"KT"};return i[a]?i[a]:a.length>6?a.slice(0,6):a}function Zn(e=24){const t=[],a=[{center:4.5,width:2.4,amp:.52},{center:12,width:2.6,amp:.56},{center:19.5,width:3.1,amp:.72}];for(let i=0;i<e;i++){let n=0;for(const r of a){const T=(i-r.center)/r.width;n+=r.amp*Math.exp(-.5*T*T)}const u=.24+.12*Math.sin(i/e*Math.PI*2-.5),m=[];for(let r=0;r<7;r++){const h=r===0||r===6?-.2:r===2||r===3?.08:.02,k=.12*Math.sin(i*.85+r*1.1)+.08*Math.cos(i*1.35-r*.9),E=u+n+h+k;E<.36?m.push(0):E<.54?m.push(1):E<.72?m.push(2):E<.88?m.push(3):m.push(4)}t.push(m)}return t}function on(e){if(!Array.isArray(e)||e.length===0)return Zn(24);const a=e.slice(-24).map(i=>{if(!Array.isArray(i))return[0,0,0,0,0,0,0];const n=[];for(let u=0;u<7;u++){const m=Number(i[u]??0);n.push(Number.isFinite(m)?Math.max(0,Math.min(4,Math.round(m))):0)}return n});for(;a.length<24;)a.unshift([0,0,0,0,0,0,0]);return a}function rn(e){return!Array.isArray(e)||e.length<12?[...Jn]:e.slice(-13).map(t=>{const a=Number(t);return Number.isFinite(a)&&a>=0?Math.round(a):0})}function ln(e){if(!Array.isArray(e)||e.length===0)return vt.map(a=>({...a}));const t=e.filter(a=>a&&typeof a.name=="string"&&Number.isFinite(a.pct)&&a.pct>0).slice(0,4).map(a=>({name:St(a.name),pct:Math.max(1,Math.round(a.pct))}));return t.length===0?vt.map(a=>({...a})):t}function cn(e){const t=e?.projects??[];if(t.length===0)return ft.map(i=>({...i}));const a=t.slice(0,4).map((i,n)=>({name:i.title,desc:i.tagline||i.vol,lang:n===0?"TS":n===1?"RS":"MDX",stars:0,url:kt(i.url)?i.url:"/projects",status:i.status||"ACTIVE"}));for(;a.length<4&&ft[a.length];)a.push({...ft[a.length]});return a}function Qe(e,t="activity"){const a=e?.exposure,i=tt(a?.githubHandle),n=Et(i)?i:"",u=cn(e);return{source:"local",syncing:!1,error:null,handle:n,lens:t,events:typeof a?.events=="number"&&a.events>0?Math.round(a.events):1842,streak:typeof a?.streak=="number"&&a.streak>0?Math.round(a.streak):44,activeDays:typeof a?.activeDays=="number"&&a.activeDays>0?Math.round(a.activeDays):268,uptimeDays:typeof a?.uptimeDays=="number"&&a.uptimeDays>0?Math.round(a.uptimeDays):914,publicRepos:u.length,totalStars:0,followers:0,recentCommits:0,languages:ln(a?.languages),monthlyActivity:rn(a?.monthlyActivity),recentWeeks:on(a?.recentWeeks),repos:u,updatedAt:Date.now()}}function xt(e){if(typeof window>"u")return null;try{return window.localStorage.getItem(e)}catch{return null}}function mt(e,t){if(!(typeof window>"u"))try{window.localStorage.setItem(e,t)}catch{}}function Tt(e){if(!(typeof window>"u"))try{window.localStorage.removeItem(e)}catch{}}function Qn(e){if(!Array.isArray(e))return null;const t=[];for(const a of e){if(!a||typeof a!="object")return null;const{name:i,desc:n,lang:u,language:m,stars:r,url:T,status:h}=a;if(typeof i!="string"||!i.trim()||typeof n!="string"||!kt(T,!1)||typeof r!="number"||!Number.isFinite(r)||u!=null&&typeof u!="string"||m!=null&&typeof m!="string"||h!==void 0&&typeof h!="string")return null;t.length<4&&t.push({name:i.trim(),desc:n,lang:u?.trim()||m?.trim()||"CODE",stars:r,url:T,status:h})}return t}function Xt(e){if(!e)return null;const t=xt(at);if(t===null)return null;try{const a=JSON.parse(t);if(typeof a?.handle=="string"&&a.handle.toLowerCase()!==e.toLowerCase())return null;const i=Qn(a?.repos),n=Date.now();if(typeof a?.handle=="string"&&typeof a.updatedAt=="number"&&a.updatedAt<=n&&n-a.updatedAt<Yn&&i&&Array.isArray(a.languages))return{handle:a.handle,updatedAt:a.updatedAt,publicRepos:Number(a.publicRepos)||0,totalStars:Number(a.totalStars)||0,followers:Number(a.followers)||0,recentCommits:Number(a.recentCommits)||0,events:Number(a.events)||0,languages:ln(a.languages),monthlyActivity:rn(a.monthlyActivity),recentWeeks:on(a.recentWeeks),repos:i}}catch{}return Tt(at),null}function es(e,t,a,i){const n=t.login?.trim()||e,u=Math.max(0,Math.round(Number(t.public_repos)||a.length||0)),m=Math.max(0,Math.round(Number(t.followers)||0));let r=0;const T=new Map;for(const w of a){const f=Math.max(0,Math.round(Number(w.stargazers_count)||0));if(r+=f,typeof w.language=="string"&&w.language.trim()){const v=St(w.language);T.set(v,(T.get(v)??0)+(w.fork?1:2))}}let h;if(T.size===0)h=vt.map(w=>({...w}));else{const w=[...T.entries()].sort((c,l)=>l[1]-c[1]).slice(0,4),f=w.reduce((c,[,l])=>c+l,0)||1;h=w.map(([c,l])=>({name:c,pct:Math.max(1,Math.round(l/f*100))}));const v=h.reduce((c,l)=>c+l.pct,0);h[0]&&v!==100&&(h[0].pct=Math.max(1,h[0].pct+(100-v)))}const k=[...a].sort((w,f)=>{const v=(Number(f.stargazers_count)||0)-(Number(w.stargazers_count)||0);return v!==0?v:String(f.pushed_at||"").localeCompare(String(w.pushed_at||""))}).slice(0,4).map(w=>({name:typeof w.name=="string"&&w.name.trim()?w.name.trim():"repo",desc:(w.description||"GitHub repository").trim(),lang:w.language?St(w.language):"CODE",stars:Math.max(0,Math.round(Number(w.stargazers_count)||0)),url:kt(w.html_url,!1)?w.html_url:`https://github.com/${encodeURIComponent(n)}`}));let E=0;const M=Date.now(),$=864e5,P=Array.from({length:24},()=>[0,0,0,0,0,0,0]),y=new Array(12).fill(0),x=new Date(M),S=x.getUTCFullYear(),C=x.getUTCMonth();for(const w of i){let f=1;if(w.type==="PushEvent"){const v=typeof w.payload?.size=="number"&&w.payload.size>0?w.payload.size:Array.isArray(w.payload?.commits)?w.payload.commits.length:1;E+=Math.max(1,Math.round(v)),f=Math.min(4,Math.max(1,Math.ceil(v/2)))}if(w.created_at){const v=Date.parse(w.created_at);if(Number.isFinite(v)){const c=Math.max(0,Math.floor((M-v)/$));if(c<168){const I=23-Math.floor(c/7),U=new Date(v).getUTCDay(),Y=P[I];Y&&Y[U]!==void 0&&(Y[U]=Math.min(4,Y[U]+f))}const l=new Date(v),g=(S-l.getUTCFullYear())*12+(C-l.getUTCMonth());g>=0&&g<12&&(y[11-g]+=f)}}}for(const w of a){if(!w.pushed_at)continue;const f=Date.parse(w.pushed_at);if(!Number.isFinite(f))continue;const v=new Date(f),c=(S-v.getUTCFullYear())*12+(C-v.getUTCMonth());c>=0&&c<12&&(y[11-c]+=2)}const o=Math.max(i.length,E+i.length);return{handle:n,updatedAt:M,publicRepos:u,totalStars:r,followers:m,recentCommits:E,events:o,languages:h,monthlyActivity:y,recentWeeks:P,repos:k}}function Jt(e){return{...e,languages:e.languages.map(t=>({...t})),monthlyActivity:[...e.monthlyActivity],recentWeeks:e.recentWeeks.map(t=>[...t]),repos:e.repos.map(t=>({...t}))}}function ts(e,t,a,i){let n=Qe(a,"activity"),u=!1,m=null,r=0;const T=new Set,h=xt(Ye),k=tt(h??void 0);if(Et(k)){n.handle=k;const o=Xt(k);o&&(n={...n,source:"github",syncing:!1,error:null,handle:o.handle,events:o.events,publicRepos:o.publicRepos,totalStars:o.totalStars,followers:o.followers,recentCommits:o.recentCommits,languages:o.languages,monthlyActivity:o.monthlyActivity,recentWeeks:o.recentWeeks,repos:o.repos.length>0?o.repos:n.repos,updatedAt:o.updatedAt})}const E=()=>{if(u)return;const o={source:n.source,handle:n.handle||null,lens:n.lens,events:n.events,streak:n.streak,activeDays:n.activeDays,uptimeDays:n.uptimeDays,publicRepos:n.publicRepos,totalStars:n.totalStars,followers:n.followers,recentCommits:n.recentCommits,languages:n.languages,repos:n.repos,updatedAt:n.updatedAt};e.write(Wn,JSON.stringify(o,null,2))},M=()=>{if(u)return;E();const o=Jt(n);t.emit("stats:state",o),T.forEach(w=>{try{w(o)}catch{}})};E();const $=()=>Jt(n),P=o=>{u||!Ke.includes(o)||n.lens===o||(n.lens=o,M())},y=o=>{if(u)return n.lens;const w=Ke.indexOf(n.lens),f=w>=0?w:0,v=o>=0?1:-1,c=Ke[(f+v+Ke.length)%Ke.length]??"activity";return c!==n.lens&&(n.lens=c,M()),n.lens},x=()=>{u||(r+=1,m?.abort(),m=null,Tt(Ye),Tt(at),n=Qe(a,n.lens),n.handle="",M())},S=o=>{n={...n,source:"github",syncing:!1,error:null,handle:o.handle,events:o.events,publicRepos:o.publicRepos,totalStars:o.totalStars,followers:o.followers,recentCommits:o.recentCommits,languages:o.languages,monthlyActivity:o.monthlyActivity,recentWeeks:o.recentWeeks,repos:o.repos.length>0?o.repos:cn(a),updatedAt:o.updatedAt}};return{getState:$,setLens:P,cycleLens:y,syncGithub:async o=>{if(u)return $();const w=tt(o!==void 0?o:n.handle||xt(Ye)||a?.exposure.githubHandle);if(!Et(w))return n.syncing=!1,n.error=o!==void 0?"INVALID HANDLE":"NO HANDLE",M(),t.toast(o!==void 0?"GH: INVALID HANDLE":"SET GH: gh <user>","info"),$();const f=Xt(w);if(f)return mt(Ye,f.handle),S(f),M(),t.toast(`GH @${f.handle} (CACHED)`,"accent"),$();r+=1;const v=r;m?.abort();const c=new AbortController;m=c;let l=null;typeof window<"u"&&(l=window.setTimeout(()=>{c.abort()},Kn)),n.syncing=!0,n.error=null,M();try{const g=encodeURIComponent(w),O={Accept:"application/vnd.github+json"},[I,U,Y]=await Promise.all([fetch(`https://api.github.com/users/${g}`,{headers:O,signal:c.signal}),fetch(`https://api.github.com/users/${g}/repos?sort=updated&per_page=12`,{headers:O,signal:c.signal}),fetch(`https://api.github.com/users/${g}/events/public?per_page=30`,{headers:O,signal:c.signal})]);if(u||v!==r)return $();if(!I.ok){const q=I.status===404?"GH 404 NOT FOUND":I.status===403?"GH RATE LIMIT":`GH HTTP ${I.status}`;return n={...Qe(a,n.lens),handle:w,syncing:!1,error:q},M(),t.toast(q,"info"),$()}const ie=await I.json(),ae=U.ok?await U.json():[],me=Y.ok?await Y.json():[];if(u||v!==r)return $();const be=es(w,ie,Array.isArray(ae)?ae:[],Array.isArray(me)?me:[]);return mt(Ye,be.handle),mt(at,JSON.stringify(be)),S(be),M(),t.toast(`GH @${be.handle} SYNCED`,"accent"),$()}catch{return u||v!==r||(n={...Qe(a,n.lens),handle:w,syncing:!1,error:"OFFLINE · LOCAL"},M(),t.toast("GH OFFLINE · LOCAL","info")),$()}finally{l!==null&&typeof window<"u"&&window.clearTimeout(l),m===c&&(m=null)}},resetLocal:x,subscribe(o){return u?()=>{}:(T.add(o),o($()),()=>{T.delete(o)})},destroy(){u||(u=!0,r+=1,m?.abort(),m=null,T.clear())}}}const ns="lizos-hi-tetris",ss="lizos-hi-mario",as="/arcade/scores.json";function nt(e){let t=0,a=0;const i=e.read(as);if(i)try{const n=JSON.parse(i);typeof n.tetris=="number"&&Number.isFinite(n.tetris)&&(t=Math.max(0,Math.floor(n.tetris))),typeof n.mario=="number"&&Number.isFinite(n.mario)&&(a=Math.max(0,Math.floor(n.mario)))}catch{}if(typeof window<"u")try{const n=Number(window.localStorage.getItem(ns)||0),u=Number(window.localStorage.getItem(ss)||0);Number.isFinite(n)&&n>t&&(t=Math.floor(n)),Number.isFinite(u)&&u>a&&(a=Math.floor(u))}catch{}return{hiTetris:t,hiMario:a}}const is=1400;function os(){const e=new Map,t=new Set;let a=null,i=0,n=null,u=!1;const m=()=>{n!==null&&(window.clearTimeout(n),n=null)},r=()=>{t.forEach(y=>{try{y(a)}catch{}})},T=()=>{m(),a!==null&&(a=null,r())};function h(y,x){if(u)return()=>{};let S=e.get(y);S||(S=new Set,e.set(y,S));const C=x;return S.add(C),()=>{const o=e.get(y);o&&(o.delete(C),o.size===0&&e.delete(y))}}function k(y,x){if(u)return;const S=e.get(y);!S||S.size===0||[...S].forEach(C=>{try{C(x)}catch{}})}function E(y,x="info",S=is){if(u)return;const C=y.trim();if(!C)return;m(),i+=1;const o=Math.max(400,Math.min(8e3,S));if(a={id:i,message:C,tone:x,durationMs:o},r(),typeof window<"u"){const w=i;n=window.setTimeout(()=>{n=null,!u&&a?.id===w&&(a=null,r())},o)}}function M(){return a}function $(y){return u?()=>{}:(t.add(y),y(a),()=>{t.delete(y)})}function P(){u||(u=!0,m(),a=null,e.clear(),t.clear())}return{on:h,emit:k,toast:E,clearToast:T,getToast:M,subscribeToast:$,destroy:P}}function rs(e){let t=e.initialApp??"home";const a=new Map,i=new Set;let n=e.stats.getState(),u=e.pet.getState();const m=()=>{const y=e.getTapeState(),x=n.syncing||n.source==="github"?"RUNNING":"IDLE",S=n.syncing?"SYNCING GH":n.source==="github"&&n.handle?`@${n.handle} ${n.publicRepos}R`:`LOCAL ${n.events}E`;return[{pid:1,name:"init",kind:"daemon",state:"RUNNING",detail:"Liz Folio v3.0",killable:!1},{pid:2,name:"tape-audio",kind:"daemon",state:y.playing?"RUNNING":"IDLE",detail:`${y.track.code} ${y.playing?"PLAY":"IDLE"}`,killable:!0},{pid:3,name:"stats-daemon",kind:"daemon",state:x,detail:S,killable:!0},{pid:4,name:"pet-daemon",kind:"daemon",state:"RUNNING",detail:`L${u.level} ${u.mood}`,killable:!0},{pid:5,name:`fg-${t}`,kind:"app",state:"RUNNING",detail:t.toUpperCase(),killable:!1}]},r=()=>{const y=m();i.forEach(x=>{try{x(y)}catch{}})},T=e.stats.subscribe(y=>{n=y,r()}),h=e.pet.subscribe(y=>{u=y,r()}),k=e.subscribeTape?e.subscribeTape(()=>r()):null,E=y=>String(y).trim().toLowerCase(),M=y=>{const x=E(y);if(!x)return null;if(/^\d+$/.test(x)){const S=Number(x);return S>=1&&S<=5?S:null}return x==="init"?1:x==="tape-audio"||x==="tape"?2:x==="stats-daemon"||x==="stats"||x==="gh"?3:x==="pet-daemon"||x==="pet"||x==="unit-07"?4:x===`fg-${t}`||x==="fg"?5:null};return{list:m,setForeground(y){t!==y&&(t=y,r())},registerKillHandler:(y,x)=>{const S=M(y),C=S!==null?`pid:${S}`:`name:${E(y)}`;return a.set(C,x),()=>{a.get(C)===x&&a.delete(C)}},kill:y=>{const x=M(y),S=m(),C=x!==null?S.find(f=>f.pid===x):void 0;if(!C)return{ok:!1,msg:`ESRCH: no process matching '${String(y)}'`};if(!C.killable)return{ok:!1,msg:`EPERM: PID ${C.pid} (${C.name}) protected`};const o=a.get(`pid:${C.pid}`)??a.get(`name:${C.name.toLowerCase()}`);return o?o()===!1?{ok:!1,msg:`SIGKILL aborted for ${C.name}`}:(r(),{ok:!0,msg:`KILLED PID ${C.pid} (${C.name})`}):{ok:!1,msg:`ENOSYS: no handler for PID ${C.pid} (${C.name})`}},subscribe(y){return i.add(y),y(m()),()=>{i.delete(y)}},notify:r,destroy(){T(),h(),k?.(),a.clear(),i.clear()}}}const Zt="lizos-boot-css",dn="lizos-boot-played";function ls(){if(typeof document>"u"||document.getElementById(Zt))return;const e=document.createElement("style");e.id=Zt,e.textContent=`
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
  `,document.head.appendChild(e)}function cs(){if(typeof window>"u")return!1;try{return window.sessionStorage.getItem(dn)==="1"}catch{return!1}}function ds(){if(!(typeof window>"u"))try{window.sessionStorage.setItem(dn,"1")}catch{}}function us(e,t={}){let a=!1,i=!1,n=!1;const u=new Set,m=new AbortController,r=()=>{if(typeof window>"u"){u.clear();return}u.forEach(P=>window.clearTimeout(P)),u.clear()},T=()=>{e&&(e.hidden=!0,e.style.pointerEvents="none",e.dataset.active="false",e.setAttribute("aria-hidden","true"))},h=()=>{n||i||(n=!0,t.onReveal?.())},k=()=>{r(),a=!1,T(),h(),i||t.onComplete?.()};e&&(ls(),e.classList.add("lizos-boot-overlay"),e.innerHTML=`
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
    `,e.addEventListener("click",()=>{a&&$()},{signal:m.signal}));const E=(P,y)=>{if(typeof window>"u")return;const x=window.setTimeout(()=>{u.delete(x),!i&&a&&y()},P);u.add(x)},M=(P=!1)=>{if(i)return;if(r(),n=!1,!e||Ae()||!P&&cs()){k();return}ds(),a=!0;const y=[...e.querySelectorAll("[data-boot-line]")];y.forEach(x=>{x.dataset.visible="false"}),e.hidden=!1,e.style.pointerEvents="auto",e.dataset.active="true",e.setAttribute("aria-hidden","false"),delete e.dataset.stage,e.offsetWidth,e.dataset.stage="beam",N("tick"),E(320,()=>{e.dataset.stage="mount",y[0]&&(y[0].dataset.visible="true"),N("microTick")}),E(500,()=>{y[1]&&(y[1].dataset.visible="true"),N("microTick")}),E(680,()=>{y[2]&&(y[2].dataset.visible="true"),N("microTick")}),E(920,()=>{e.dataset.stage="exit",N("latch"),h()}),E(1250,()=>{k()})};function $(){i||!a||(N("tick"),k())}return{play:M,skip:$,isPlaying(){return a},destroy(){i||(i=!0,a=!1,r(),m.abort(),T())}}}const un="lizos-scanlines",Qt="lizos-engine-css",ps=1200;function fs(){if(typeof document>"u"||document.getElementById(Qt))return;const e=document.createElement("style");e.id=Qt,e.textContent=`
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
  `,document.head.appendChild(e)}function ms(){if(typeof window>"u")return!0;try{return window.localStorage.getItem(un)!=="off"}catch{return!0}}function hs(e){const t=[],a=new AbortController,i=()=>{if(!a.signal.aborted){try{a.abort()}catch{}for(;t.length>0;)try{t.pop()?.()}catch{}}};try{return gs(e,a.signal,t,i)}catch(n){throw i(),n}}function gs(e,t,a,i){fs();const n=e.tape??sn(),u=Date.now(),m=new Map,r=new Map,T=[];a.push(()=>{m.clear(),r.clear(),T.length=0});let h=e.initialApp??"home",k,E=!1,M=0,$=ms(),P=null,y=null,x='<span class="text-[#E05320]">●</span> ENT';const S=e.modeLabelEl??e.screenEl.querySelector("[data-lizos-mode]"),C=e.clockEl??e.screenEl.querySelector("[data-lizos-clock]"),o=e.bootEl??e.screenEl.querySelector("[data-lizos-boot]"),w=e.daemonGhEl??e.screenEl.querySelector("[data-lizos-daemon-gh]");let f=e.dockOsdEl??e.screenEl.querySelector("[data-lizos-dock-osd]");!f&&typeof document<"u"&&(f=document.createElement("div"),f.className="lizos-osd-pill",f.setAttribute("data-lizos-dock-osd",""),f.dataset.active="false",f.setAttribute("aria-live","polite"),e.screenEl.appendChild(f),a.push(()=>f?.remove()));let v=e.toastEl??e.screenEl.querySelector("[data-lizos-toast]");!v&&typeof document<"u"&&(v=document.createElement("div"),v.className="lizos-toast-pill",v.setAttribute("data-lizos-toast",""),v.dataset.active="false",v.dataset.tone="info",v.setAttribute("aria-live","polite"),e.screenEl.appendChild(v),a.push(()=>v?.remove()));const c=os();a.push(()=>c.destroy());const l=Un(e.payload,{getVolume:()=>rt(),getTheme:()=>typeof document<"u"&&document.documentElement.classList.contains("dark")?"907X DARK":"TP-7 SILVER",getFx:()=>{const s=Ue();return ot.find(d=>d.id===s)?.label??s.toUpperCase()},getScanlines:()=>$,getUptimeDays:()=>e.payload?.exposure.uptimeDays??913,getBootTimeMs:()=>u}),g=ts(l,c,e.payload);a.push(()=>g.destroy());const O=Vn(l,c);a.push(()=>O.destroy());const I=rs({getTapeState:()=>n.getState(),stats:g,pet:O,initialApp:h});a.push(()=>I.destroy()),n.subscribe&&a.push(n.subscribe(()=>I.notify()));const U=I.registerKillHandler(2,()=>{n.getState().playing&&n.toggle(),c.toast("TAPE PAUSED","info")});a.push(U);const Y=I.registerKillHandler(3,()=>{g.resetLocal(),c.toast("STATS LOCAL","info")});a.push(Y);const ie=I.registerKillHandler(4,()=>{O.getState().sleeping||O.toggleSleep(),c.toast("UNIT-07 SLEEP","info")});a.push(ie);const ae=()=>{const s=g.getState(),d=s.source==="github",z=O.getState();e.screenEl.dataset.ghActive=String(d),w&&(w.dataset.active=String(d),w.setAttribute("aria-hidden",String(!d))),e.onDaemonChange?.({ghActive:d,ghHandle:s.handle,petLevel:z.level,petMood:z.mood})};a.push(g.subscribe(ae)),a.push(O.subscribe(ae));let me={appId:X[0]?.id??"archive",index:0};const be=c.on("home:focus",s=>{me={appId:s.appId,index:s.index}});a.push(be);const q=us(o,{onReveal:()=>{c.emit("home:wake",{ts:Date.now()})}});a.push(()=>q.destroy());const pe=(s=!1)=>{t.aborted||q.play(s)},Me=c.on("ui:reboot",({force:s})=>{pe(!!s)});a.push(Me);const ze=c.subscribeToast(s=>{v&&(s?(v.textContent=s.message,v.dataset.tone=s.tone,v.dataset.active="true"):v.dataset.active="false")});a.push(ze);const L=()=>{if(C)try{const s=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Shanghai",hour:"2-digit",minute:"2-digit",hour12:!1});C.textContent=s.format(new Date)}catch{const s=new Date;C.textContent=`${String(s.getHours()).padStart(2,"0")}:${String(s.getMinutes()).padStart(2,"0")}`}};if(C&&typeof window<"u"){L();const s=window.setInterval(L,1e3);a.push(()=>window.clearInterval(s))}const G=()=>{P!==null&&(window.clearTimeout(P),P=null)},le=()=>{y!==null&&(window.clearTimeout(y),y=null)};a.push(()=>{delete e.viewportEl.dataset.lizosTransition}),a.push(G,le);const ce=s=>{t.aborted||(le(),s?(f&&(f.textContent=s,f.dataset.active="true"),e.dockEl&&(e.dockEl.dataset.osd="true"),typeof window<"u"&&(y=window.setTimeout(()=>{y=null,!t.aborted&&(f&&(f.dataset.active="false"),e.dockEl&&delete e.dockEl.dataset.osd)},ps))):(f&&(f.dataset.active="false"),e.dockEl&&delete e.dockEl.dataset.osd),c.emit("osd",{text:s}))},Le=s=>{$=s,e.screenEl.dataset.scanlines=s?"on":"off";const d=e.scanlinesEl??e.screenEl.querySelector(".hh-lcd-scanlines");d&&(d.style.display=s?"":"none");try{window.localStorage.setItem(un,s?"on":"off")}catch{}};Le($);const Fe=s=>{switch(s){case"archive":return`${String(e.payload?.frames?.length||4).padStart(2,"0")} CH`;case"sys":return document.documentElement.classList.contains("dark")?"907X":"TP-7";case"pet":{const d=O.getState(),z=d.sleeping?"SLEEP":d.mood==="IDLE"&&n.getState().playing?"GROOVE":d.mood;return`LVL ${String(d.level).padStart(2,"0")} · ${z}`}case"arcade":{const d=nt(l),z=Math.max(d.hiTetris,d.hiMario);return z>0?`HI ${z}`:void 0}}},Re=()=>{const s={};for(const d of X){if(d.id==="stats"){const A=g.getState();s.stats=A.source==="github"&&A.handle?`@${A.handle}`:A.events>=1e3?`${(A.events/1e3).toFixed(1)}K`:String(A.events);continue}const H=m.get(d.id)?.getBadgeText?.()??Fe(d.id);s[d.id]=H&&H.trim()?H.trim():d.defaultBadge}return s},De={get payload(){return e.payload},signal:t,vfs:l,proc:I,bus:c,stats:g,pet:O,getActiveApp(){return h},openApp:de,goBack:$e,navigate(s){e.navigate(s)},scrollToSlide(s){e.scrollToSlide(s)},openBootDeck(){e.openBootDeck()},playWakeSequence:pe,getFocusedHomeApp(){return{...me}},setModeLabel(s){S&&!E&&(S.textContent=s)},setDockHint(s){e.dockHintEl&&!E&&(e.dockHintEl.textContent=s)},setSoftAction(s){x=s,e.softOpenEl&&!E&&(e.softOpenEl.innerHTML=s)},showOsd(s){ce(s)},syncRightWingChannel(s,d){h==="archive"&&e.syncRightWingChannel(s,d)},setScanlinesEnabled(s){Le(s),c.emit("sys:scanlines",{enabled:s})},getScanlinesEnabled(){return $},getTapeState(){return n.getState()},getTapeMeterLevels(){return n.getMeterLevels()},toggleTape(){n.toggle(),I.notify()},prevTape(){n.prev(),I.notify()},nextTape(){n.next(),I.notify()},focusChassis(){e.chassisEl?.focus({preventScroll:!0})},getHomeSummary:Re};e.viewportEl.querySelectorAll(".hh-view").forEach(s=>{s.style.display="none",s.setAttribute("aria-hidden","true")});const Z=e.appMenuEl&&e.appMenuEl.parentElement===e.viewportEl?e.appMenuEl:e.viewportEl.querySelector("[data-lizos-loader]"),R=s=>{const d=document.createElement("div");d.className="lizos-app-view",d.dataset.lizosAppView=s.id,d.dataset.active=String(s.id===h),Z&&Z.parentElement===e.viewportEl?e.viewportEl.insertBefore(d,Z):e.viewportEl.appendChild(d);try{s.mount(d,De)}catch(z){d.remove();try{s.destroy?.()}catch{}throw z}m.set(s.id,s),r.set(s.id,d),a.push(()=>d.remove(),()=>s.destroy?.(),()=>s.onDeactivate?.())};if(e.apps.forEach(R),!m.has(h)){const s=e.apps[0];s&&(h=s.id)}const Q=()=>X.filter(s=>e.loadApp||m.has(s.id)),te=()=>{const s=e.appMenuEl;if(!s)return;const d=Q(),z=s.querySelector("[data-lizos-app-list]")||s.children[1];if(z instanceof HTMLElement){const H=Re();z.innerHTML=d.map((A,ne)=>{const ue=ne===M,se=H[A.id]||A.defaultBadge,fe=yt(A.id,13);return`
            <button type="button" class="lizos-row" data-app-item="${ne}" data-app-mode="${A.id}" data-active="${ue?"true":"false"}" style="padding:2.5px 6px;font-size:9px;">
              <span style="display:inline-flex;align-items:center;gap:5px;min-width:0;">
                <span style="color:${ue?"#E05320":"#8E99A8"};">${A.num}</span>
                <span style="display:inline-flex;flex-shrink:0;">${fe}</span>
                <span>${B(A.label)}</span>
              </span>
              <span style="font-size:8px;color:${ue?"#E05320":"#8E99A8"};">${B(se)} · ${B(A.subtitle)}</span>
            </button>
          `}).join("")}s.dataset.open=String(E),s.setAttribute("aria-hidden",String(!E))},he=()=>{E?(S&&(S.textContent="APPS"),e.dockHintEl&&(e.dockHintEl.textContent="↑↓ APP · ← ESC · ● RUN"),e.softOpenEl&&(e.softOpenEl.innerHTML='<span class="text-[#E05320]">●</span> RUN'),e.softRightEl&&(e.softRightEl.textContent="↩ CLOSE")):(S&&(S.textContent=h==="home"?"MAIN":h.toUpperCase()),e.softRightEl&&(e.softRightEl.textContent=h==="term"?"↩ BACK":">_ TERM"),e.softOpenEl&&(e.softOpenEl.innerHTML=x))};let oe=null;const re=()=>oe?(oe=null,e.viewportEl.removeAttribute("aria-busy"),!0):!1;a.push(re);const ee=(s,d=!1)=>{if(!t.aborted){if(re(),E=s,s){const H=Q().findIndex(A=>A.id===h);M=H>=0?H:0}if(te(),he(),!s){const z=m.get(h);S&&z?.getBadgeText&&(S.textContent=z.getBadgeText()),z?.onActivate?.(k)}d&&N("tick"),e.onStateChange?.({activeApp:h,drawerOpen:E})}};e.appMenuEl&&e.appMenuEl.addEventListener("click",s=>{const d=s.target instanceof Element?s.target:null;if(!d)return;if(d.closest("[data-app-home]")){N("click"),j(.75,"click"),ee(!1,!1),de("home",{pushHistory:!1}),e.chassisEl?.focus({preventScroll:!0});return}const z=d.closest("[data-app-mode]");if(z?.dataset.appMode){const H=z.dataset.appMode;N("click"),j(.85,"latch"),ee(!1,!1),de(H,{pushHistory:!0}),e.chassisEl?.focus({preventScroll:!0})}},{signal:t});const Pe=()=>{if(G(),Ae()){delete e.viewportEl.dataset.lizosTransition;return}delete e.viewportEl.dataset.lizosTransition,e.viewportEl.offsetWidth,e.viewportEl.dataset.lizosTransition="active",P=window.setTimeout(()=>{P=null,t.aborted||delete e.viewportEl.dataset.lizosTransition},120)};function de(s,d){if(t.aborted)return;re();const z=m.get(s);if(!z){if(s==="home"||!e.loadApp)return;const se=Symbol(s);oe=se,e.viewportEl.setAttribute("aria-busy","true"),e.loadApp(s).then(fe=>{t.aborted||oe!==se||(R(fe()),de(s,d))}).catch(fe=>{t.aborted||oe!==se||(re(),console.error("LizOS app load failed",s,fe),c.toast(`${s.toUpperCase()} · LOAD FAILED`,"accent"))});return}const H=h,A=m.get(H),ne=d?.pushHistory!==!1;if(E&&(E=!1,te()),ne&&H!==s){const se=T[T.length-1];(!se||se.app!==H||se.subLaunch!==k)&&(T.push({app:H,subLaunch:k}),T.length>24&&T.shift())}if(H!==s){A?.onDeactivate?.();const se=r.get(H);se&&(se.dataset.active="false")}h=s,k=s==="term"?void 0:d?.subLaunch,e.screenEl.dataset.hhMode=s;const ue=r.get(s);ue&&(ue.dataset.active="true"),I.setForeground(s),he(),z.onActivate?.(d?.subLaunch),c.emit("app:open",{app:s,prevApp:H,subLaunch:d?.subLaunch}),H!==s&&Pe(),e.onStateChange?.({activeApp:h,drawerOpen:E})}function $e(){if(t.aborted||re())return;if(E){ee(!1,!0),j(.6,"click");return}const s=T.pop();if(s&&m.has(s.app)&&s.app!==h){N("tick"),j(.6,"click"),de(s.app,{pushHistory:!1,subLaunch:s.subLaunch});return}if(h!=="home"&&m.has("home")){N("tick"),j(.65,"click"),de("home",{pushHistory:!1});return}N("microTick")}return e.screenEl.dataset.hhMode=h,r.forEach((s,d)=>{s.dataset.active=String(d===h)}),I.setForeground(h),ae(),te(),he(),m.get(h)?.onActivate?.(k),o&&q.play(!1),{host:De,getActiveApp(){return h},getActiveController(){return m.get(h)},openApp:de,goBack:$e,handleDpad(s){if(t.aborted)return;if(q.isPlaying()){q.skip();return}if(E){const H=Q();if(s==="left"){ee(!1,!0),j(.6,"click");return}if(s==="right"){const ne=H[M];ne&&(N("latch"),j(.85,"latch"),de(ne.id,{pushHistory:!0}));return}const A=s==="up"?-1:1;H.length>0&&(M=(M+A+H.length)%H.length,te(),N("tick"),j(.45,"tick"));return}!(m.get(h)?.onDpad?.(s)??!1)&&s==="left"&&$e()},handleDpadHold(s,d){t.aborted||E||q.isPlaying()||m.get(h)?.onDpadHold?.(s,d)},handleConfirm(){if(!t.aborted){if(q.isPlaying()){q.skip();return}if(E){const s=Q()[M];s&&(N("latch"),j(.85,"latch"),de(s.id,{pushHistory:!0}));return}m.get(h)?.onConfirm?.()}},handleBack(){if(t.aborted||re())return;if(q.isPlaying()){q.skip();return}if(E){ee(!1,!0),j(.6,"click");return}(m.get(h)?.onBack?.()??!1)||$e()},handleKeyDown(s){if(t.aborted)return!1;if(q.isPlaying())return s.preventDefault(),s.stopPropagation(),q.skip(),!0;const d=s.target;return d&&(d.tagName==="INPUT"||d.tagName==="TEXTAREA")?!1:!E&&(m.get(h)?.onKeyDown?.(s)??!1)?!0:s.key==="ArrowUp"?(s.preventDefault(),this.handleDpad("up"),!0):s.key==="ArrowDown"?(s.preventDefault(),this.handleDpad("down"),!0):s.key==="ArrowLeft"?(s.preventDefault(),this.handleDpad("left"),!0):s.key==="ArrowRight"?(s.preventDefault(),this.handleDpad("right"),!0):s.key==="Enter"||s.key===" "?d?.tagName==="BUTTON"||d?.tagName==="A"?!1:(s.preventDefault(),this.handleConfirm(),!0):s.key==="Escape"?(s.preventDefault(),this.handleBack(),!0):s.key==="t"||s.key==="T"?(s.preventDefault(),E&&ee(!1,!1),h==="term"?$e():(N("tick"),j(.8,"click"),de("term",{pushHistory:!0})),!0):s.key==="m"||s.key==="M"?(s.preventDefault(),j(.8,"click"),ee(!E,!0),!0):!1},handleKeyUp(s){t.aborted||E||m.get(h)?.onKeyUp?.(s)},getOsd(s,d=""){return E?s==="up"||s==="down"?"NAV ↑↓ · 选择应用模块":s==="right"||s==="exec"?"ENT · 启动选中应用":s==="left"||s==="return"||s==="menu"?"BACK · 关闭应用抽屉":d:m.get(h)?.getOsd?.(s)??d},showOsd:ce,toggleDrawer(s){if(q.isPlaying()){q.skip();return}ee(s??!E,!0)},isDrawerOpen(){return E},destroy:i}}function ys(e=Ue()){return ot.find(t=>t.id===e)?.label??e.toUpperCase()}function en(e){try{return Math.round(e).toLocaleString("en-US")}catch{return String(Math.round(e))}}function tn(e){return String(Math.max(0,Math.floor(e))).padStart(5,"0")}function Ls(){return`
    <button type="button" class="wing-app-return" data-wing-return>
      <span>← MAIN</span>
      <span class="wing-app-return-meta">Liz Folio</span>
    </button>
  `}const bs={stats:()=>Ee(()=>import("./statsPanel.DTCrEQSI.js"),__vite__mapDeps([0,1,2,3,4,5])),term:()=>Ee(()=>import("./termPanel.YEzAKY-n.js"),__vite__mapDeps([6,1,2,3,4,5])),pet:()=>Ee(()=>import("./petPanel.CYnEyBJn.js"),__vite__mapDeps([7,1,2,3,4,5])),arcade:()=>Ee(()=>import("./arcadePanel.DvDDcMiN.js"),__vite__mapDeps([8,1,2,3,4,5])),sys:()=>Ee(()=>import("./sysPanel.B9ewh_E-.js"),__vite__mapDeps([9,1,2,3,4,5]))},ws={home:{leftTitle:"Liz Folio",leftMeta:"06 APP",rightTag:"MODULE BRIEF",rightStatus:"LIVE"},stats:{leftTitle:"STATS // LENS",leftMeta:"CODE",rightTag:"CODE TELEMETRY",rightStatus:"LOCAL"},term:{leftTitle:"CMD MACROS",leftMeta:"06 CMD",rightTag:"PROCESS TABLE",rightStatus:"PID 1-5"},pet:{leftTitle:"UNIT-07 CARE",leftMeta:"CORE",rightTag:"BIOMETRICS",rightStatus:"UNIT-07"},arcade:{leftTitle:"CARTRIDGE DECK",leftMeta:"02 ROM",rightTag:"ARCADE TELEMETRY",rightStatus:"SCORE"},sys:{leftTitle:"HARDWARE CTRL",leftMeta:"05 OPT",rightTag:"DIAGNOSTICS",rightStatus:"KERNEL"}},vs={archive:"打开 ARCHIVE →",stats:"打开 STATS →",term:"进入终端 >_",pet:"喂食 / 互动 →",arcade:"进入街机 →",sys:"硬件设置 →"};function ht(e){return e!=="archive"}function nn(e){const t=new Set,a=i=>{const n=e.ls(i);let u=0;for(const m of n)t.has(m.path)||(t.add(m.path),u+=1,m.kind==="dir"&&(u+=a(m.path)));return u};return a("/")}function Es(e){const{host:t,leftBlogEl:a,leftAppEl:i,leftHeadTitleEl:n,leftHeadMetaEl:u,rightBlogEl:m,rightAppEl:r,rightTagEl:T,rightStatusEl:h,blogReturnEl:k,onReturnToBlog:E,pulseCallouts:M,signal:$}=e,P=new AbortController,y=P.signal,x=[],S=new Map;let C=!1,o=t.getActiveApp(),w=null,f=ht(o),v=!1,c=t.getFocusedHomeApp().index;const l=nt(t.vfs);let g={phase:"menu",game:"tetris",score:0,hiTetris:l.hiTetris,hiMario:l.hiMario},O=nn(t.vfs);const I=L=>L.sleeping?"SLEEP":L.mood==="HAPPY"||L.mood==="GROOVE"||L.mood==="FOCUSED"?L.mood:t.getTapeState().playing?"GROOVE":L.mood,U=L=>{L.querySelector("[data-wing-return]")?.addEventListener("click",()=>{N("tick"),j(.6,"click"),t.openApp("home",{pushHistory:!1}),t.focusChassis()},{signal:y})};k?.addEventListener("click",()=>{C||t.getActiveApp()!=="archive"||(N("tick"),j(.6,"click"),t.openApp("home",{pushHistory:!1}),t.focusChassis())},{signal:y});const Y=()=>{const L=document.createElement("div");L.className="wing-app-panel wing-app-panel--left",L.innerHTML=`
      <div class="wing-app-list" role="listbox" aria-label="Liz Folio 模块总览">
        ${X.map((Z,R)=>`
          <button
            type="button"
            role="option"
            class="wing-app-btn"
            data-wing-home-idx="${R}"
            data-active="${R===c?"true":"false"}"
            aria-selected="${R===c?"true":"false"}"
          >
            <span class="wing-app-btn-lead">
              <span class="wing-app-num">${Z.num}</span>
              <span class="wing-app-title">${B(Z.label)}</span>
            </span>
            <span class="wing-app-val" data-wing-home-badge>${B(Z.defaultBadge)}</span>
          </button>
        `).join("")}
      </div>
    `;const G=[...L.querySelectorAll("[data-wing-home-idx]")],le=G.map(Z=>Z.querySelector("[data-wing-home-badge]"));G.forEach((Z,R)=>{const Q=()=>{c!==R&&t.bus.emit("home:select",{index:R,open:!1})};Z.addEventListener("pointerenter",Q,{signal:y}),Z.addEventListener("focus",Q,{signal:y}),Z.addEventListener("click",()=>{t.bus.emit("home:select",{index:R,open:!0}),t.focusChassis()},{signal:y})});const ce=document.createElement("div");ce.className="wing-app-panel wing-app-panel--right",ce.innerHTML='<div class="wing-app-brief" data-wing-home-brief></div>';const Le=ce.querySelector("[data-wing-home-brief]");let Fe="";ce.addEventListener("click",Z=>{const R=Z.target instanceof Element?Z.target:null;if(!R)return;const Q=R.closest("[data-wing-home-cmd]");if(Q?.dataset.wingHomeCmd){const he=Q.dataset.wingHomeCmd;N("tick"),j(.6,"click"),t.openApp("term",{subLaunch:he}),t.focusChassis();return}R.closest("[data-wing-home-open]")&&(t.bus.emit("home:select",{index:c,open:!0}),t.focusChassis())},{signal:y});const Re=Z=>{const R=X[Z]??X[0],Q=t.getHomeSummary(),te=vs[R.id]??`打开 ${R.label} →`;if(R.id==="archive"){const s=t.payload?.essays?.[0],d=s?.title||t.payload?.selectedTitle||"Liz Folio ARCHIVE",z=s?`${s.code} · ${s.meta}`:`${t.payload?.selectedCode||"CH-01"} · ${t.payload?.selectedMeta||"04 CH"}`,H=t.payload?.selectedCount??t.payload?.frames?.length??6,A=t.payload?.essayCount??t.payload?.essays?.length??0,ne=Q.archive||R.defaultBadge;return{sig:`archive|${ne}|${d}|${z}|${H}|${A}`,html:`
            <div class="wing-app-brief-head">
              <span class="wing-app-btn-lead">
                <span class="wing-app-num">${R.num}</span>
                <span class="wing-app-brief-title">${B(R.label)} · ${B(R.subtitle)}</span>
              </span>
              <span class="wing-app-badge" data-tone="muted">${B(ne)}</span>
            </div>
            <div class="wing-app-brief-body">
              <div class="wing-app-brief-headline">${B(d)}</div>
              <div class="wing-app-brief-meta">${B(z)}</div>
              <div class="wing-app-note">
                <span>${H} FRAMES · ${A} ESSAYS</span>
                <span>4 CHANNELS</span>
              </div>
            </div>
            <button type="button" class="wing-app-return wing-app-brief-action" data-wing-home-open>
              <span>${B(te)}</span>
              <span class="wing-app-return-meta">INDEX</span>
            </button>
          `}}if(R.id==="stats"){const s=t.stats.getState(),d=s.languages[0]??{name:"TS",pct:48},z=s.source==="github"&&s.handle?`@${s.handle}`:"LOCAL",H=s.source==="github"?"accent":"muted",A=s.source==="github"?`${s.publicRepos} REPOS · ★ ${en(s.totalStars)}`:`${s.activeDays}D ACTIVE · UP ${s.uptimeDays}D`;return{sig:`stats|${z}|${s.events}|${s.streak}|${d.name}:${d.pct}|${s.publicRepos}|${s.totalStars}|${s.activeDays}`,html:`
            <div class="wing-app-brief-head">
              <span class="wing-app-btn-lead">
                <span class="wing-app-num">${R.num}</span>
                <span class="wing-app-brief-title">${B(R.label)} · ${B(R.subtitle)}</span>
              </span>
              <span class="wing-app-badge" data-tone="${H}">${B(z)}</span>
            </div>
            <div class="wing-app-brief-body">
              <div class="wing-app-metrics">
                <div class="wing-app-metric">
                  <span class="wing-app-metric-label">EVENTS</span>
                  <span class="wing-app-metric-value">${B(en(s.events))}</span>
                </div>
                <div class="wing-app-metric">
                  <span class="wing-app-metric-label">STREAK</span>
                  <span class="wing-app-metric-value">${s.streak}D</span>
                </div>
                <div class="wing-app-metric">
                  <span class="wing-app-metric-label">TOP LANG</span>
                  <span class="wing-app-metric-value">${B(d.name)} ${d.pct}%</span>
                </div>
              </div>
              <div class="wing-app-note">
                <span>${B(A)}</span>
                <span>${s.source==="github"?"GITHUB LIVE":"52W MATRIX"}</span>
              </div>
            </div>
            <button type="button" class="wing-app-return wing-app-brief-action" data-wing-home-open>
              <span>${B(te)}</span>
              <span class="wing-app-return-meta">TELEMETRY</span>
            </button>
          `}}if(R.id==="term"){const s=t.proc.list(),d=s.filter(H=>H.state==="RUNNING").length;return{sig:`term|${d}/${s.length}|${O}`,html:`
            <div class="wing-app-brief-head">
              <span class="wing-app-btn-lead">
                <span class="wing-app-num">${R.num}</span>
                <span class="wing-app-brief-title">${B(R.label)} · ${B(R.subtitle)}</span>
              </span>
              <span class="wing-app-badge" data-tone="accent">${d}/${s.length} PID</span>
            </div>
            <div class="wing-app-brief-body">
              <div class="wing-app-kv-grid">
                <div class="wing-app-kv">
                  <span class="wing-app-label">ACTIVE PIDS</span>
                  <span class="wing-app-val">${d} / ${s.length}</span>
                </div>
                <div class="wing-app-kv">
                  <span class="wing-app-label">VFS NODES</span>
                  <span class="wing-app-val">${O}</span>
                </div>
              </div>
              <div class="wing-app-section">
                <span class="wing-app-label">SAMPLE CLI</span>
                <div class="wing-app-chips">
                  <button type="button" class="wing-app-chip" data-wing-home-cmd="ps">ps</button>
                  <button type="button" class="wing-app-chip" data-wing-home-cmd="neofetch">neofetch</button>
                  <button type="button" class="wing-app-chip" data-wing-home-cmd="gh">gh</button>
                  <button type="button" class="wing-app-chip" data-wing-home-cmd="cat /sys/stats.json">stats.json</button>
                </div>
              </div>
            </div>
            <button type="button" class="wing-app-return wing-app-brief-action" data-wing-home-open>
              <span>${B(te)}</span>
              <span class="wing-app-return-meta">ZSH</span>
            </button>
          `}}if(R.id==="pet"){const s=t.pet.getState(),d=I(s),z=Math.min(100,Math.max(0,Math.round(s.xp/Math.max(1,s.xpMax)*100))),H=Math.min(100,Math.max(0,Math.round(s.energy))),A=d==="GROOVE"||d==="HAPPY"||d==="FOCUSED"?"accent":"muted",ne=H<=25?"accent":s.sleeping?"muted":"default";return{sig:`pet|${s.level}|${s.xp}/${s.xpMax}|${H}|${d}`,html:`
            <div class="wing-app-brief-head">
              <span class="wing-app-btn-lead">
                <span class="wing-app-num">${R.num}</span>
                <span class="wing-app-brief-title">UNIT-07 · LVL ${String(s.level).padStart(2,"0")}</span>
              </span>
              <span class="wing-app-badge" data-tone="${A}">${B(d)}</span>
            </div>
            <div class="wing-app-brief-body">
              <div class="wing-app-bar-group">
                <div class="wing-app-bar-head">
                  <span class="wing-app-label">XP</span>
                  <span class="wing-app-val">${s.xp} / ${s.xpMax}</span>
                </div>
                <div class="wing-app-bar-track" aria-hidden="true">
                  <span class="wing-app-bar-fill" data-tone="accent" style="width: ${z}%;"></span>
                </div>
              </div>
              <div class="wing-app-bar-group">
                <div class="wing-app-bar-head">
                  <span class="wing-app-label">ENERGY</span>
                  <span class="wing-app-val">${H}%</span>
                </div>
                <div class="wing-app-bar-track" aria-hidden="true">
                  <span class="wing-app-bar-fill" data-tone="${ne}" style="width: ${H}%;"></span>
                </div>
              </div>
            </div>
            <button type="button" class="wing-app-return wing-app-brief-action" data-wing-home-open>
              <span>${B(te)}</span>
              <span class="wing-app-return-meta">UNIT-07</span>
            </button>
          `}}if(R.id==="arcade"){const s=tn(g.hiTetris),d=tn(g.hiMario);return{sig:`arcade|${s}|${d}|${g.phase}`,html:`
            <div class="wing-app-brief-head">
              <span class="wing-app-btn-lead">
                <span class="wing-app-num">${R.num}</span>
                <span class="wing-app-brief-title">${B(R.label)} · ${B(R.subtitle)}</span>
              </span>
              <span class="wing-app-badge" data-tone="muted">02 ROM</span>
            </div>
            <div class="wing-app-brief-body">
              <div class="wing-app-kv-grid">
                <div class="wing-app-kv">
                  <span class="wing-app-label">TETRIS HI</span>
                  <span class="wing-app-metric-value">${s}</span>
                </div>
                <div class="wing-app-kv">
                  <span class="wing-app-label">MARIO HI</span>
                  <span class="wing-app-metric-value">${d}</span>
                </div>
              </div>
              <div class="wing-app-note">
                <span>SRS TETRIS · MARIO·07</span>
                <span>+XP → UNIT-07</span>
              </div>
            </div>
            <button type="button" class="wing-app-return wing-app-brief-action" data-wing-home-open>
              <span>${B(te)}</span>
              <span class="wing-app-return-meta">2 PLAY</span>
            </button>
          `}}const oe=typeof document<"u"&&document.documentElement.classList.contains("dark")?"907X":"TP-7",re=Math.round(rt()*100),ee=re>0?`${re}%`:"MUTE",Pe=ys(),de=t.stats.getState().uptimeDays??t.payload?.exposure.uptimeDays??914;return{sig:`sys|${ee}|${oe}|${Pe}|${de}`,html:`
          <div class="wing-app-brief-head">
            <span class="wing-app-btn-lead">
              <span class="wing-app-num">${R.num}</span>
              <span class="wing-app-brief-title">${B(R.label)} · ${B(R.subtitle)}</span>
            </span>
            <span class="wing-app-badge" data-tone="muted">${oe}</span>
          </div>
          <div class="wing-app-brief-body">
            <div class="wing-app-kv-grid">
              <div class="wing-app-kv">
                <span class="wing-app-label">VOLUME</span>
                <span class="wing-app-val">${ee}</span>
              </div>
              <div class="wing-app-kv">
                <span class="wing-app-label">CHASSIS</span>
                <span class="wing-app-val">${oe}</span>
              </div>
              <div class="wing-app-kv">
                <span class="wing-app-label">OPTIC FX</span>
                <span class="wing-app-val">${B(Pe)}</span>
              </div>
              <div class="wing-app-kv">
                <span class="wing-app-label">UPTIME</span>
                <span class="wing-app-val">${de}D</span>
              </div>
            </div>
          </div>
          <button type="button" class="wing-app-return wing-app-brief-action" data-wing-home-open>
            <span>${B(te)}</span>
            <span class="wing-app-return-meta">KERNEL</span>
          </button>
        `}};return{leftEl:L,rightEl:ce,update:()=>{const Z=t.getHomeSummary(),R=Math.max(0,Math.min(X.length-1,c));if(c=R,G.forEach((Q,te)=>{const he=X[te],oe=te===R;Q.dataset.active=String(oe),Q.setAttribute("aria-selected",String(oe));const re=le[te];if(re&&he){const ee=Z[he.id]||he.defaultBadge;re.textContent!==ee&&(re.textContent=ee)}}),Le){const Q=Re(R);Q.sig!==Fe&&(Fe=Q.sig,Le.innerHTML=Q.html)}}}},ie=new Map,ae=async L=>{if(L==="archive"||ie.has(L)||C)return;const{createPanel:G}=await bs[L]();C||ie.set(L,G)},me={host:t,listenerSignal:y,rightStatusEl:h,wireReturnButton:U,resolvePetMood:I,getArcadeState:()=>g,getVfsNodeCount:()=>O},be=L=>{const G=S.get(L);if(G)return G;const le=L==="home"?Y():ie.get(L)(me);return S.set(L,le),le},q=()=>{C||!ht(o)||S.get(o)?.update()},pe=(L=t.getActiveApp())=>{if(C)return;if(o=L,!ht(L)){a.hidden=!1,m.hidden=!1,i.hidden=!0,r.hidden=!0,k&&(k.hidden=!1),delete i.dataset.wingApp,delete r.dataset.wingApp,n&&(n.textContent="INDEX"),u&&(u.textContent="04 CH");const Le=f||!v;f=!1,w=null,Le&&(E?.(),v&&M()),v=!0;return}L==="home"&&(c=t.getFocusedHomeApp().index);const G=!f||w!==L;f=!0,a.hidden=!0,m.hidden=!0,i.hidden=!1,r.hidden=!1,k&&(k.hidden=!0),i.dataset.wingApp=L,r.dataset.wingApp=L;const le=ws[L];n&&(n.textContent=le.leftTitle),u&&(u.textContent=le.leftMeta),T&&(T.textContent=le.rightTag),h&&(h.textContent=le.rightStatus);const ce=be(L);w!==L&&(w=L,i.replaceChildren(ce.leftEl),r.replaceChildren(ce.rightEl)),ce.update(),G&&v&&M(),v=!0},Me=()=>{if(!C){for(C=!0,ie.clear();x.length>0;){const L=x.pop();try{L?.()}catch{}}ze?.disconnect(),P.abort(),S.clear(),i.innerHTML="",r.innerHTML="",delete i.dataset.wingApp,delete r.dataset.wingApp}};let ze=null;return $.aborted?(Me(),{prepare:ae,sync:pe,destroy:Me}):($.addEventListener("abort",Me,{once:!0}),x.push(t.bus.on("app:open",({app:L})=>{pe(L)}),t.bus.on("home:focus",({index:L})=>{c=L,o==="home"&&q()}),t.stats.subscribe(()=>{(o==="home"||o==="stats"||o==="sys")&&q()}),t.pet.subscribe(()=>{(o==="home"||o==="pet")&&q()}),t.proc.subscribe(()=>{(o==="home"||o==="term"||o==="sys"||o==="pet")&&q()}),t.vfs.subscribe(L=>{if(O=nn(t.vfs),L==="/arcade/scores.json"){const G=nt(t.vfs);g={...g,hiTetris:Math.max(g.hiTetris,G.hiTetris),hiMario:Math.max(g.hiMario,G.hiMario)}}(o==="home"||o==="term"||o==="sys"||o==="arcade")&&q()}),t.bus.on("arcade:state",L=>{g=L,(o==="home"||o==="arcade")&&q()}),t.bus.on("arcade:score",()=>{const L=nt(t.vfs);g={...g,hiTetris:Math.max(g.hiTetris,L.hiTetris),hiMario:Math.max(g.hiMario,L.hiMario)},(o==="home"||o==="arcade")&&q()}),t.bus.on("sys:scanlines",()=>{(o==="home"||o==="sys")&&q()}),Ln(()=>{(o==="home"||o==="sys")&&q()})),typeof window<"u"&&(window.addEventListener("liz07:fx-change",()=>{(o==="home"||o==="sys")&&q()},{signal:y}),window.addEventListener("archive:theme-change",()=>{(o==="home"||o==="sys")&&q()},{signal:y})),typeof document<"u"&&typeof MutationObserver<"u"&&(ze=new MutationObserver(()=>{(o==="home"||o==="sys")&&q()}),ze.observe(document.documentElement,{attributes:!0,attributeFilter:["class"]})),pe(o),{prepare:ae,sync:pe,destroy:Me})}const Ss={archive:()=>Ee(()=>import("./archive.BluPiQ71.js"),__vite__mapDeps([10,1,2,3,4,5])).then(e=>e.createArchiveApp),stats:()=>Ee(()=>import("./stats.C-9j4p5C.js"),__vite__mapDeps([11,1,2,3,4,5])).then(e=>e.createStatsApp),term:()=>Ee(()=>import("./term.DC6nw0L-.js"),__vite__mapDeps([12,1,2,3,4,5])).then(e=>e.createTermApp),pet:()=>Ee(()=>import("./pet.D31vvq5d.js"),__vite__mapDeps([13,1,2,3,4])).then(e=>e.createPetApp),arcade:()=>Ee(()=>import("./arcade.C99-uRoj.js"),__vite__mapDeps([14,4,1,2,3,5])).then(e=>e.createArcadeApp),sys:()=>Ee(()=>import("./sys.K6yTJHbh.js"),__vite__mapDeps([15,1,2,3,4])).then(e=>e.createSysApp)},et=["01 · SELECTED","02 · WRITING","03 · FIELD","04 · EXPOSURE"];let it=null,gt=null;function pn(){const e=document.getElementById("island-console-hub");if(!e||e===gt)return;const t=e.querySelector("[data-hh-screen]"),a=e.querySelector("[data-lizos-viewport]");if(!t||!a)return;it?.(),gt=e;const i=new AbortController,{signal:n}=i;let u=null;try{e.dataset.hhPayload&&(u=JSON.parse(e.dataset.hhPayload))}catch{}const m=e.querySelector("[data-wing-left-blog]"),r=e.querySelector("[data-wing-left-app]"),T=e.querySelector("[data-wing-left-title]"),h=e.querySelector("[data-wing-left-meta]"),k=e.querySelector("[data-wing-right-blog]"),E=e.querySelector("[data-wing-right-app]"),M=e.querySelector("[data-right-status]"),$=e.querySelector("[data-wing-blog-return]"),P=[...e.querySelectorAll("[data-island-ch]")],y=[...e.querySelectorAll("[data-island-panel]")],x=e.querySelector("[data-island-channel-tag]"),S=e.querySelector("[data-wing-glider]"),C=e.querySelector("[data-sel-code]"),o=e.querySelector("[data-sel-counter]"),w=e.querySelector("[data-sel-kind]"),f=e.querySelector("[data-sel-link]"),v=e.querySelector("[data-sel-title]"),c=e.querySelector("[data-sel-summary]"),l=e.querySelector("[data-sel-meta]"),g=[...e.querySelectorAll("[data-sel-dot]")],O=[...e.querySelectorAll("[data-right-ch][data-right-row]")],I=e.querySelector("[data-hub-clock]"),U=e.querySelector("[data-hub-sound-state]"),Y=e.querySelector("[data-hub-chassis-state]"),ie=e.querySelector('[data-ambient-canvas="hub"]'),ae=e.querySelector("[data-fx-toggle]"),me=e.querySelector("[data-fx-label]"),be=e.querySelector("[data-tape-module]"),q=e.querySelector("[data-tape-slab]"),pe=e.querySelector("[data-tape-toggle]"),Me=e.querySelector("[data-tape-code]"),ze=e.querySelector("[data-tape-title]"),L=e.querySelector("[data-tape-time]"),G=e.querySelector("[data-tape-scrub]"),le=e.querySelector("[data-tape-fill]"),ce=e.querySelector("[data-tape-thumb]"),Le=e.querySelector("[data-tape-prev]"),Fe=e.querySelector("[data-tape-next]"),Re=[...e.querySelectorAll("[data-tape-bar]")],De=e.querySelector("[data-hh-chassis]"),Z=e.querySelector("[data-hh-scanlines]"),R=e.querySelector("[data-lizos-mode]"),Q=e.querySelector("[data-lizos-daemon-gh]"),te=e.querySelector("[data-lizos-boot]"),he=e.querySelector("[data-lizos-clock]"),oe=e.querySelector("[data-lizos-loader]"),re=e.querySelector("[data-lizos-loader-label]"),ee=e.querySelector("[data-lizos-loader-fill]"),Pe=e.querySelector("[data-lizos-app-menu]"),de=e.querySelector("[data-lizos-toast]"),$e=e.querySelector("[data-lizos-dock-osd]"),s=[...e.querySelectorAll("[data-hh-btn]")],d=e.querySelector("[data-hh-jog]"),z=e.querySelector("[data-hh-jog-rotor]"),H=ie?An(ie,{variant:"hub",pointerTarget:e}):()=>{},A=sn();let ne=null,ue=null,se=null,fe=null,Oe=null,Ne=null,Ie=0;const lt=[0,0,0,0],At=(p=Ue())=>ot.find(b=>b.id===p)?.label??p.toUpperCase(),fn=()=>u?.frames&&u.frames.length>0?u.frames:u?[{code:u.selectedCode,title:u.selectedTitle,summary:u.selectedSummary,meta:u.selectedMeta,url:u.selectedUrl||"/writing",kind:"6×6 FRAME"}]:[],qe=p=>{const b=P[p];!b||!S||b.offsetHeight>0&&(S.style.setProperty("--glider-y",`${b.offsetTop}px`),S.style.setProperty("--glider-h",`${b.offsetHeight}px`),S.dataset.ready="true")},He=()=>{Ne!==null&&window.clearTimeout(Ne),e.dataset.calloutPulse="true",Ne=window.setTimeout(()=>{Ne=null,n.aborted||delete e.dataset.calloutPulse},420)},mn=()=>{const p=fn(),b=Math.max(0,Math.min(Math.max(0,p.length-1),lt[0]??0)),F=p[b];if(F){if(C&&(C.textContent=F.code),o&&(o.textContent=`0${b+1} / 0${p.length}`),w){const D=(F.kind||"").trim().toUpperCase();w.textContent=D.startsWith("MODULE")?D:"6×6 VIEWFINDER"}f&&(f.href=F.url||"/writing"),v&&(v.textContent=F.title),c&&(c.textContent=F.summary||F.meta),l&&(l.textContent=F.meta)}g.forEach((D,_)=>{D.dataset.active=String(_===b)}),O.forEach(D=>{const _=Number(D.dataset.rightCh||-1),K=Number(D.dataset.rightRow||-1),J=Math.max(0,lt[_]??0);D.dataset.focused=String(_===Ie&&K===J)})},Ce=(p,b,F=!1)=>{const D=P.length||4,_=(p%D+D)%D;Ie=_,b!==void 0&&Number.isFinite(b)&&(lt[_]=Math.max(0,b)),e.dataset.activeCh=String(_),x&&!k?.hidden&&(x.textContent=et[_]||et[0]),P.forEach((K,J)=>{const ge=J===_;K.dataset.active=String(ge),K.setAttribute("aria-selected",String(ge))}),qe(_),y.forEach((K,J)=>{K.dataset.active=String(J===_)}),mn(),F&&He()},Mt=()=>{ne!==null&&(window.clearTimeout(ne),ne=null),ue!==null&&(window.clearTimeout(ue),ue=null),se!==null&&(window.cancelAnimationFrame(se),se=null)},hn=(p,b,F=220)=>{Mt(),!(!oe||Ae())&&(re&&(re.textContent=p),ee&&(ee.style.transition="none",ee.style.width="0%"),oe.dataset.loading="true",se=window.requestAnimationFrame(()=>{se=null,ee&&(ee.style.transition=`width ${Math.max(120,F-30)}ms cubic-bezier(0.22, 1, 0.36, 1)`,ee.style.width="100%")}),ne=window.setTimeout(()=>{ne=null,n.aborted},Math.round(F*.45)),ue=window.setTimeout(()=>{ue=null,n.aborted||(oe.dataset.loading="false")},F))},gn=p=>{try{kn(p)}catch{window.location.href=p}},ct=p=>{window.dispatchEvent(new CustomEvent("field07:go-slide",{detail:{index:p}}))},yn=()=>{window.dispatchEvent(new CustomEvent("field07:open-boot"))};let dt=null;const V=hs({screenEl:t,viewportEl:a,apps:[In()],async loadApp(p){const[b]=await Promise.all([Ss[p](),dt?.prepare(p)]);return b},payload:u,initialApp:"home",chassisEl:De,modeLabelEl:R,clockEl:he,bootEl:te,daemonGhEl:Q,dockOsdEl:$e,toastEl:de,appMenuEl:Pe,scanlinesEl:Z,navigate:gn,scrollToSlide:ct,openBootDeck:yn,syncRightWingChannel:(p,b)=>Ce(p,b,!0),tape:{getState:()=>A.getState(),getMeterLevels:()=>A.getMeterLevels(),toggle:()=>A.toggle(),prev:()=>A.prev(),next:()=>A.next(),subscribe:p=>A.subscribe(p)}});dt=m&&r&&k&&E?Es({host:V.host,leftBlogEl:m,leftAppEl:r,leftHeadTitleEl:T,leftHeadMetaEl:h,rightBlogEl:k,rightAppEl:E,rightTagEl:x,rightStatusEl:M,blogReturnEl:$,onReturnToBlog:()=>{x&&(x.textContent=et[Ie]||et[0]),M&&(M.textContent="SIGNAL"),window.requestAnimationFrame(()=>{n.aborted||qe(Ie)})},pulseCallouts:He,signal:n}):null;let Lt=!1;try{Lt=window.sessionStorage.getItem("field07-booted")==="1"}catch{}Lt&&te?.dataset.active!=="true"&&V.host.playWakeSequence(!1);const _e=(p=Ue())=>{const b=document.documentElement.classList.contains("dark"),F=Math.round(rt()*100);me&&(me.textContent=At(p)),U&&(U.textContent=F>0?"ON":"MUTE"),Y&&(Y.textContent=b?"907X":"TP-7")};_e(),ae?.addEventListener("click",()=>{const p=Mn(),b=At(p);_e(p),N("tick"),j(1,"shutter"),hn(`APPLYING // FX·${b}`,()=>{},220)},{signal:n}),window.addEventListener("liz07:fx-change",p=>{const b=p.detail;_e(b?.mode||Ue())},{signal:n}),window.addEventListener("field07:boot-entered",()=>{fe!==null&&window.clearTimeout(fe),e.dataset.dockAnim="entering",V.host.playWakeSequence(!0),fe=window.setTimeout(()=>{fe=null,delete e.dataset.dockAnim},650)},{signal:n});const bn=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Shanghai",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1}),Ct=()=>{I&&(I.textContent=bn.format(new Date))};Ct();const wn=window.setInterval(Ct,1e3),je=p=>{e.querySelectorAll("[data-hh-legend]").forEach(b=>{b.dataset.hot=String(!!(p&&b.dataset.hhLegend===p))})},Ge=p=>{if(!p)return;const b=[...e.querySelectorAll(`[data-hh-legend="${p}"]`)];b.length&&(Oe!==null&&window.clearTimeout(Oe),b.forEach(F=>{F.dataset.pressed="true"}),Oe=window.setTimeout(()=>{Oe=null,n.aborted||b.forEach(F=>{delete F.dataset.pressed})},170))};s.forEach(p=>{const b=p.dataset.hhBtn||"",F=p.dataset.hhOsd||"",D=p.dataset.hhGroup||null;if(F){const _=()=>{const J=V.getOsd(b,F);V.showOsd(J||null),je(J?D:null)},K=()=>{V.showOsd(null),je(null)};p.addEventListener("pointerenter",_,{signal:n}),p.addEventListener("pointerleave",K,{signal:n}),p.addEventListener("focus",_,{signal:n}),p.addEventListener("blur",K,{signal:n})}if(b==="left"||b==="right"){let _=!1;const K=()=>{_&&(_=!1,V.handleDpadHold(b,!1))};p.addEventListener("pointerdown",J=>{J.button===0&&(_=!0,V.handleDpadHold(b,!0))},{signal:n}),p.addEventListener("pointerup",K,{signal:n}),p.addEventListener("pointercancel",K,{signal:n}),p.addEventListener("pointerleave",K,{signal:n})}p.addEventListener("click",_=>{Ge(D),b==="up"||b==="down"||b==="left"||b==="right"?V.handleDpad(b):b==="return"?V.handleBack():b==="exec"?V.handleConfirm():b==="focus-term"?(j(.85,"click"),V.isDrawerOpen()&&V.toggleDrawer(!1),V.getActiveApp()==="term"?(N("tick"),V.goBack()):(N("tick"),V.openApp("term",{pushHistory:!0}))):b==="menu"&&(j(.85,"click"),V.toggleDrawer()),_.detail>0&&(V.showOsd(null),je(null),p.blur(),De?.focus({preventScroll:!0}))},{signal:n})}),De?.addEventListener("keydown",p=>{const b=p.target;b&&(b.tagName==="INPUT"||b.tagName==="TEXTAREA")||b?.closest("[data-hh-jog]")||V.handleKeyDown(p)},{signal:n}),De?.addEventListener("keyup",p=>{const b=p.target;b&&(b.tagName==="INPUT"||b.tagName==="TEXTAREA")||b?.closest("[data-hh-jog]")||V.handleKeyUp(p)},{signal:n});let we=0,Ve=!1,Se=0,Be=null,We=0,Xe=!1;const vn=78,xe=p=>{we=p,z&&(z.style.transform=`rotate(${p.toFixed(1)}deg)`)},En=()=>{Re.forEach(p=>{p.style.transform="scaleY(0.24)"})};let zt="",Dt="",$t="",It=-1,Rt="";const ut=p=>{const b=Math.max(0,Math.min(1,p.progress)),F=b*100,D=Math.round(F),_=String(p.playing);_!==zt&&(zt=_,t.dataset.playing=_,be&&(be.dataset.playing=_),q&&(q.dataset.playing=_),d&&(d.dataset.playing=_),pe&&(pe.setAttribute("aria-pressed",_),pe.setAttribute("aria-label",p.playing?"暂停播放":"播放磁带音轨")),p.playing||En()),p.track.id!==Dt&&(Dt=p.track.id,Me&&(Me.textContent=p.track.code),ze&&(ze.textContent=p.track.title));const K=`${_t(p.currentTime)} / ${_t(p.duration)}`;if(K!==$t&&($t=K,L&&(L.textContent=K)),D!==It){It=D;const ge=String(D);d&&d.setAttribute("aria-valuenow",ge),G&&G.setAttribute("aria-valuenow",ge)}const J=b.toFixed(4);J!==Rt&&(Rt=J,le&&(le.style.transform=`scaleX(${J})`),ce&&(ce.style.left=`${F.toFixed(2)}%`))},Je=()=>{Be!==null&&(window.cancelAnimationFrame(Be),Be=null),We=0,z&&delete z.dataset.spinning},Ot=p=>{if(n.aborted||document.hidden){Je();return}const b=We>0?Math.min(.05,Math.max(.001,(p-We)/1e3)):1/60;We=p;const F=A.getState();if(ut(F),F.playing){const D=A.getMeterLevels(),_=[.35+.25*Math.sin(p*.009),.42+.3*Math.sin(p*.012+1.1),.3+.22*Math.sin(p*.015+2.2)];Re.forEach((K,J)=>{const ge=Math.max(.2,Math.min(1,D[J]>.02?.24+D[J]*.76:_[J]??.3));K.style.transform=`scaleY(${ge.toFixed(3)})`})}!Ae()&&!Ve?(F.playing?Se+=(vn-Se)*Math.min(1,b*8.5):(Se*=Math.exp(-b*4.8),Math.abs(Se)<.8&&(Se=0)),Se>.1?(z&&(z.dataset.spinning="true"),xe((we+Se*b)%36e4)):!F.playing&&z&&delete z.dataset.spinning):z&&delete z.dataset.spinning,F.playing||Math.abs(Se)>.8?Be=window.requestAnimationFrame(Ot):Je()},pt=()=>{Be===null&&!document.hidden&&(We=0,Be=window.requestAnimationFrame(Ot))};ut(A.getState()),A.getState().playing&&pt();const Sn=A.subscribe(p=>{n.aborted||(ut(p),(p.playing||Math.abs(Se)>.8)&&pt())});if(pe?.addEventListener("click",()=>{A.toggle(),N("click"),Ge("jog"),He(),j(.85,"latch")},{signal:n}),Le?.addEventListener("click",()=>{A.prev(),N("tick"),He(),j(.55,"tick"),Ae()||xe(we-28)},{signal:n}),Fe?.addEventListener("click",()=>{A.next(),N("tick"),He(),j(.55,"tick"),Ae()||xe(we+28)},{signal:n}),G){let p=A.getState().progress;const b=D=>{const _=G.getBoundingClientRect();if(_.width<=0)return;const K=Math.min(1,Math.max(0,(D-_.left)/_.width)),J=K-p;p=K,A.seekProgress(K),!Ae()&&Math.abs(J)>.001&&xe(we+J*360)};G.addEventListener("pointerdown",D=>{if(D.button===0){Xe=!0,p=A.getState().progress;try{G.setPointerCapture(D.pointerId)}catch{}b(D.clientX),N("microTick")}},{signal:n}),G.addEventListener("pointermove",D=>{Xe&&b(D.clientX)},{signal:n});const F=D=>{if(Xe){Xe=!1;try{G.hasPointerCapture(D.pointerId)&&G.releasePointerCapture(D.pointerId)}catch{}}};G.addEventListener("pointerup",F,{signal:n}),G.addEventListener("pointercancel",F,{signal:n}),G.addEventListener("keydown",D=>{D.key==="ArrowRight"||D.key==="ArrowUp"?(D.preventDefault(),A.scrubByDeltaSec(5),N("microTick"),Ae()||xe(we+20)):D.key==="ArrowLeft"||D.key==="ArrowDown"?(D.preventDefault(),A.scrubByDeltaSec(-5),N("microTick"),Ae()||xe(we-20)):(D.key==="Enter"||D.key===" ")&&(D.preventDefault(),A.toggle(),N("click"),Ge("jog"))},{signal:n})}if(d&&z){const p=d.dataset.hhOsd||"REEL · 单击播放/暂停 · 旋转搓带调进度",b=()=>{V.showOsd(p),je("jog")},F=()=>{V.showOsd(null),je(null)};d.addEventListener("pointerenter",b,{signal:n}),d.addEventListener("pointerleave",F,{signal:n}),d.addEventListener("focus",b,{signal:n}),d.addEventListener("blur",F,{signal:n});let D=0,_=0,K=0,J=!1,ge=0;const Ft=W=>{const Te=d.getBoundingClientRect(),ye=Te.left+Te.width/2,Tn=Te.top+Te.height/2;return Math.atan2(W.clientY-Tn,W.clientX-ye)*180/Math.PI};d.addEventListener("pointerdown",W=>{if(W.button===0){Ve=!0,J=!1,_=W.clientX,K=W.clientY,D=Ft(W),ge=0,z.dataset.dragging="true";try{d.setPointerCapture(W.pointerId)}catch{}}},{signal:n}),d.addEventListener("pointermove",W=>{if(!Ve)return;Math.hypot(W.clientX-_,W.clientY-K)>4&&(J=!0);const Te=Ft(W);let ye=Te-D;ye>180&&(ye-=360),ye<-180&&(ye+=360),D=Te,xe(we+ye),ge+=ye,A.scrubByDeltaSec(ye/360*24),Math.abs(ge)>=18&&(N("microTick"),j(.4,"tick"),ge=0)},{signal:n});const Pt=W=>{if(Ve){Ve=!1,delete z.dataset.dragging;try{d.hasPointerCapture(W.pointerId)&&d.releasePointerCapture(W.pointerId)}catch{}J||(A.toggle(),N("click"),Ge("jog"),He(),j(.8,"latch")),document.activeElement===d&&d.blur()}};d.addEventListener("pointerup",Pt,{signal:n}),d.addEventListener("pointercancel",Pt,{signal:n});let Ht=0;d.addEventListener("wheel",W=>{if(Math.abs(W.deltaY)<4)return;W.preventDefault(),W.stopPropagation();const Te=Date.now();if(Te-Ht<70)return;Ht=Te;const ye=W.deltaY>=0?1:-1;A.scrubByDeltaSec(ye*3),xe(we+ye*18),N("microTick"),j(.35,"tick")},{passive:!1,signal:n}),d.addEventListener("keydown",W=>{W.key==="ArrowRight"||W.key==="ArrowUp"?(W.preventDefault(),A.scrubByDeltaSec(5),xe(we+20),N("microTick")):W.key==="ArrowLeft"||W.key==="ArrowDown"?(W.preventDefault(),A.scrubByDeltaSec(-5),xe(we-20),N("microTick")):(W.key==="Enter"||W.key===" ")&&(W.preventDefault(),A.toggle(),N("click"),Ge("jog"),j(.8,"latch"))},{signal:n})}const xn=Cn(()=>_e()),Nt=new MutationObserver(()=>_e());Nt.observe(document.documentElement,{attributes:!0,attributeFilter:["class"]}),window.addEventListener("archive:theme-change",()=>_e(),{signal:n}),P.forEach(p=>{const b=Number(p.dataset.islandCh||0);p.addEventListener("pointerenter",()=>{V.getActiveApp()==="archive"&&Ce(b,void 0,!1)},{signal:n}),p.addEventListener("focus",()=>{V.getActiveApp()==="archive"&&Ce(b,void 0,!1)},{signal:n}),p.addEventListener("click",()=>{V.getActiveApp()==="archive"&&(Ce(b,void 0,!0),N("click"),j(.65,"click"))},{signal:n})}),g.forEach((p,b)=>{p.addEventListener("click",()=>{V.getActiveApp()==="archive"&&(Ce(0,b,!0),N("tick"),j(.45,"tick"))},{signal:n})}),O.forEach(p=>{const b=Number(p.dataset.rightCh||0),F=Number(p.dataset.rightRow||0);p.addEventListener("pointerenter",()=>{V.getActiveApp()==="archive"&&Ce(b,F,!1)},{signal:n}),p.addEventListener("focus",()=>{V.getActiveApp()==="archive"&&Ce(b,F,!1)},{signal:n}),p.tagName==="BUTTON"&&p.addEventListener("click",()=>{V.getActiveApp()==="archive"&&(Ce(b,F,!0),N("tick"),j(.45,"tick"))},{signal:n})}),e.querySelectorAll("[data-hub-jump]").forEach(p=>{p.addEventListener("click",()=>{N("tick"),ct(Ie+1)},{signal:n})}),e.querySelector("[data-hub-scroll-down]")?.addEventListener("click",()=>{N("tick"),ct(1)},{signal:n}),Ce(0,0,!1),window.requestAnimationFrame(()=>{n.aborted||qe(Ie)}),document.fonts?.ready?.then(()=>{n.aborted||qe(Ie)}),window.addEventListener("resize",()=>qe(Ie),{signal:n}),document.addEventListener("visibilitychange",()=>{document.hidden?Je():!n.aborted&&(A.getState().playing||Math.abs(Se)>.8)&&pt()},{signal:n}),it=()=>{dt?.destroy(),V.destroy(),Je(),Sn(),H(),Mt(),fe!==null&&(window.clearTimeout(fe),fe=null),Oe!==null&&(window.clearTimeout(Oe),Oe=null),Ne!==null&&(window.clearTimeout(Ne),Ne=null),window.clearInterval(wn),i.abort(),xn(),Nt.disconnect(),gt=null}}document.addEventListener("astro:page-load",pn);document.addEventListener("astro:before-swap",()=>{it?.(),it=null});document.readyState!=="loading"&&pn();export{as as A,ss as M,ns as T,Ee as _,tn as a,Ls as b,B as e,en as f,ys as g,kt as i,nt as r};
