const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["_astro/archive.B1oWFvSn.js","_astro/tape-player.Clm5G_Gk.js","_astro/site.2oQ2yeHP.js","_astro/motion.CseWOWQ-.js","_astro/sound.CevPWB1g.js","_astro/router.2W7FzLmj.js","_astro/prose.Ceq7RY-R.js","_astro/stats.C9uAYchu.js","_astro/term.DNCLPj42.js","_astro/pet.DCtCodkx.js","_astro/arcade.DHtuhhWl.js","_astro/sys.CYZSo2Iv.js"])))=>i.map(i=>d[i]);
import{n as $t}from"./router.2W7FzLmj.js";import{e as V,a as Zt,F as Qt,g as en,m as pn}from"./tape-player.Clm5G_Gk.js";import{p as De,S as yt}from"./motion.CseWOWQ-.js";import{p as _,g as tn}from"./sound.CevPWB1g.js";import{c as mn}from"./prose.Ceq7RY-R.js";import"./site.2oQ2yeHP.js";const gn="modulepreload",yn=function(e){return"/"+e},Ht={},Pe=function(o,n,s){let t=Promise.resolve();if(n&&n.length>0){let p=function(g){return Promise.all(g.map(z=>Promise.resolve(z).then(S=>({status:"fulfilled",value:S}),S=>({status:"rejected",reason:S}))))};document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),h=a?.nonce||a?.getAttribute("nonce");t=p(n.map(g=>{if(g=yn(g),g in Ht)return;Ht[g]=!0;const z=g.endsWith(".css"),S=z?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${g}"]${S}`))return;const L=document.createElement("link");if(L.rel=z?"stylesheet":gn,z||(L.as="script"),L.crossOrigin="",L.href=g,h&&L.setAttribute("nonce",h),document.head.appendChild(L),z)return new Promise((C,O)=>{L.addEventListener("load",C),L.addEventListener("error",()=>O(new Error(`Unable to preload CSS for ${g}`)))})}))}function m(p){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=p,window.dispatchEvent(a),!a.defaultPrevented)throw p}return t.then(p=>{for(const a of p||[])a.status==="rejected"&&m(a.reason);return o().catch(m)})},K=[{id:"archive",num:"01",label:"ARCHIVE",subtitle:"内容档案",defaultBadge:"04 CH"},{id:"stats",num:"02",label:"STATS",subtitle:"代码统计",defaultBadge:"1.8K"},{id:"term",num:"03",label:"TERM",subtitle:"交互终端",defaultBadge:"ZSH"},{id:"pet",num:"04",label:"PET",subtitle:"伴生核心",defaultBadge:"UNIT-07"},{id:"arcade",num:"05",label:"ARCADE",subtitle:"掌机街机",defaultBadge:"2 PLAY"},{id:"sys",num:"06",label:"SYS",subtitle:"硬件设置",defaultBadge:"TP-7"}];function Ae(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Et(e,o=36){const n=Math.max(12,Math.round(o)),s=`width="${n}" height="${n}" viewBox="0 0 36 36" fill="none" aria-hidden="true"`;switch(e){case"archive":return`<svg ${s}>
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
      </svg>`}}const _t="lizos-home-css";function bn(){if(typeof document>"u"||document.getElementById(_t))return;const e=document.createElement("style");e.id=_t,e.textContent=`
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
  `,document.head.appendChild(e)}function wn(){let e=null,o=null,n=0,s=!1,t=null,m=null,p=null,a=null,h=null,g=null,z=null,S=[];const L=[],C=()=>{t!==null&&(window.clearInterval(t),t=null)},O=()=>{if(!e)return;const u=K[n]??K[0];u&&e.bus.emit("home:focus",{appId:u.id,index:n})},b=()=>{!o||De()||(m!==null&&(window.clearTimeout(m),m=null),delete o.dataset.waking,o.offsetWidth,o.dataset.waking="true",m=window.setTimeout(()=>{m=null,o&&delete o.dataset.waking},300))},A=()=>{if(!e)return;const u=K[n]??K[0];u&&(a&&(a.innerHTML=Et(u.id,56)),h&&(h.textContent=u.num),g&&(g.textContent=u.label),S.forEach((f,d)=>{const l=d===n;f.dataset.active=String(l),f.setAttribute("aria-selected",String(l))}))},T=()=>{if(!e)return;const u=K[n]??K[0];if(!u)return;const d=e.getHomeSummary()[u.id]||u.defaultBadge;z&&(z.textContent=d)},x=()=>{!s||!e||typeof window>"u"||t===null&&(t=window.setInterval(()=>{!s||!e||document.hidden||T()},600))},i=(u,f=!0)=>{if(K.length===0)return;n=(u%K.length+K.length)%K.length,A(),T(),f&&O()},y=u=>{if(!e||K.length===0)return;const f=(u%K.length+K.length)%K.length;i(f,!0);const d=K[f];_("latch"),V(.85,"latch"),e.openApp(d.id,{pushHistory:!0})};return{id:"home",mount(u,f){bn(),e=f,o=u,u.innerHTML="",u.className="lizos-app-view lizos-home",u.removeAttribute("style");const d=K[n]??K[0];u.innerHTML=`
        <div class="lizos-home-stage">
          <button
            type="button"
            class="lizos-home-hero"
            data-home-hero
            aria-label="Launch active module"
          >
            <span class="lizos-home-icon" data-home-icon>${d?Et(d.id,56):""}</span>
            <span class="lizos-home-heading">
              <span class="lizos-home-index" data-home-index>${Ae(d?.num??"01")}</span>
              <span class="lizos-home-title" data-home-title>${Ae(d?.label??"ARCHIVE")}</span>
            </span>
            <span class="lizos-home-telemetry" data-home-telemetry>
              <span class="lizos-home-telemetry-pip" aria-hidden="true"></span>
              <span data-home-telemetry-text>${Ae(d?.defaultBadge??"04 CH")}</span>
            </span>
          </button>
        </div>
        <div class="lizos-home-rail" role="listbox" aria-label="Liz Folio 模块索引">
          ${K.map((l,v)=>`
              <button
                type="button"
                role="option"
                class="lizos-home-rail-item"
                data-lizos-home-rail="${v}"
                data-active="${v===n?"true":"false"}"
                aria-selected="${v===n?"true":"false"}"
                aria-label="${Ae(l.num)} ${Ae(l.label)}"
              >${Ae(l.num)}</button>
            `).join("")}
        </div>
      `,p=u.querySelector("[data-home-hero]"),a=u.querySelector("[data-home-icon]"),h=u.querySelector("[data-home-index]"),g=u.querySelector("[data-home-title]"),z=u.querySelector("[data-home-telemetry-text]"),S=[...u.querySelectorAll("[data-lizos-home-rail]")],p?.addEventListener("click",()=>{y(n),e?.focusChassis()},{signal:f.signal}),S.forEach((l,v)=>{l.addEventListener("click",()=>{y(v),e?.focusChassis()},{signal:f.signal})}),L.push(f.stats.subscribe(()=>{s&&T()}),f.pet.subscribe(()=>{s&&T()}),f.vfs.subscribe(()=>{s&&T()}),f.bus.on("proc:change",()=>{s&&T()}),f.bus.on("arcade:score",()=>{s&&T()}),f.bus.on("home:select",({index:l,open:v})=>{v?y(l):(i(l,!0),_("tick"),V(.45,"tick"))}),f.bus.on("home:wake",()=>{b()})),document.addEventListener("visibilitychange",()=>{document.hidden?C():s&&(T(),x())},{signal:f.signal}),A(),T()},onActivate(){s=!0,e&&(e.setModeLabel("MAIN"),e.setDockHint("↑↓ RAIL · 1-6 JUMP · ● OPEN"),e.setSoftAction('<span class="text-[#E05320]">●</span> ENT'),A(),T(),O(),x())},onDeactivate(){s=!1,C()},onDpad(u){return u==="up"||u==="down"?(i(n+(u==="up"?-1:1),!0),_("tick"),V(.45,"tick"),!0):u==="right"?(y(n),!0):(u==="left"&&_("microTick"),!1)},onConfirm(){return y(n),!0},onBack(){return!1},onKeyDown(u){return u.key>="1"&&u.key<="6"?(u.preventDefault(),y(Number(u.key)-1),!0):!1},getOsd(u){return u==="up"||u==="down"?"NAV ↑↓ · 切换模块滚轮":u==="right"||u==="exec"?"ENT / → · 启动当前模块":u==="left"||u==="return"?"BACK · 当前已在主屏 MAIN":u==="focus-term"?"TERM · 一键进入 CLI 终端":u==="menu"?"APP · 打开 Liz Folio 应用抽屉":null},getBadgeText(){return"MAIN"},destroy(){for(s=!1,C(),m!==null&&(window.clearTimeout(m),m=null);L.length>0;)L.pop()?.();o&&(o.innerHTML=""),o=null,e=null,p=null,a=null,h=null,g=null,z=null,S=[]}}}const nn="lizos-vfs-v2",St="lizos-hi-tetris",xt="lizos-hi-mario",vn=["archive","lab","arcade","notes","sys"],Bt=new Set(["/lab","/arcade","/notes"]),En=new Set(["/sys/pet.json","/sys/stats.json"]),Sn={source:"local",handle:null,lens:"activity",events:1842,streak:44,activeDays:268,uptimeDays:0,publicRepos:4,totalStars:0,followers:0,recentCommits:0,languages:[{name:"TS",pct:48},{name:"RS",pct:22},{name:"MDX",pct:20},{name:"SH",pct:10}],repos:[],updatedAt:0},Se={name:"UNIT-07",level:1,xp:0,xpMax:100,energy:82,mood:"IDLE",sleeping:!1,feedCount:0,lastAction:"BOOT"},xn=["Liz Folio v3.0 VIRTUAL FILE SYSTEM","================================","/archive/             RO  Site frames, essays, field & exposure","/sys/stats.json       RW  Live code stats & GitHub telemetry snapshot","/arcade/scores.json   RW  High-score registry (tetris/mario)","/notes/               RW  User scratch notes","/sys/pet.json         RW  UNIT-07 persistent companion state","/sys/*                RO  Live hardware nodes (info/volume/theme/fx/uptime)","","TIP: Use ls, cd, cat, write, rm, ps, kill, stats, gh, reboot in TERM."].join(`
`);function at(e){if(typeof window>"u")return 0;try{const o=window.localStorage.getItem(e),n=Number(o);return Number.isFinite(n)&&n>0?Math.floor(n):0}catch{return 0}}function Ut(e,o){if(!(typeof window>"u"))try{const n=Math.max(0,Math.floor(Number.isFinite(o)?o:0));window.localStorage.setItem(e,String(n))}catch{}}function kn(e){const o=Math.max(0,Math.floor(e)),n=Math.floor(o/3600),s=Math.floor(o%3600/60),t=o%60;return n>0?`${String(n).padStart(2,"0")}:${String(s).padStart(2,"0")}:${String(t).padStart(2,"0")}`:`${String(s).padStart(2,"0")}:${String(t).padStart(2,"0")}`}function ve(e){let o=e.trim();if(!o||o==="~"||o==="/home/liz07")return"/";o.startsWith("~/")&&(o=`/${o.slice(2)}`),o.startsWith("/home/liz07/")&&(o=`/${o.slice(12)}`),o.startsWith("/")||(o=`/${o}`);const n=o.split("/"),s=[];for(const t of n)!t||t==="."||(t===".."?s.pop():s.push(t));return`/${s.join("/")}`}function jt(e){const o=e.lastIndexOf("/");return o<=0?"/":e.slice(0,o)}function rt(e){if(e==="/")return"/";const o=e.lastIndexOf("/");return o>=0?e.slice(o+1):e}function qt(e,o){return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g,"-").replace(/^-+|-+$/g,"")||o}function Tn(e){const o=new Set(["/archive","/archive/selected","/archive/writing","/archive/field"]),n=new Map;(e?.frames&&e.frames.length>0?e.frames:e?[{code:e.selectedCode,title:e.selectedTitle,summary:e.selectedSummary,meta:e.selectedMeta,url:e.selectedUrl,kind:"6×6 FRAME"}]:[]).forEach((a,h)=>{const g=`/archive/selected/${qt(a.code,`f0${h+1}`)}.txt`;n.set(g,[`CODE: ${a.code}`,`KIND: ${a.kind}`,`TITLE: ${a.title}`,`META: ${a.meta}`,`URL: ${a.url}`,"",a.summary].join(`
`))}),(e?.essays??[]).forEach((a,h)=>{const g=`/archive/writing/${qt(a.code,`e0${h+1}`)}.txt`;n.set(g,[`CODE: ${a.code}`,`TITLE: ${a.title}`,`META: ${a.meta}`,`URL: ${a.url}`,...a.summary?["",a.summary]:[]].join(`
`))}),n.set("/archive/field/daily.txt",[`CODE: ${e?.dailyCode??"LOG. 06"}`,`DATE: ${e?.dailyFullDate??e?.dailyDate??"--"}`,`MOOD: ${e?.dailyMood??"CALM"}`,`TITLE: ${e?.dailyTitle??"Field Log"}`].join(`
`));const m=e?.labs&&e.labs.length>0?e.labs.map(a=>`[${a.code}] ${a.title}
${a.meta} · ${a.url}
${a.summary}`).join(`

`):"No lab entries mounted.";n.set("/archive/field/labs.txt",m);const p=e?.projects&&e.projects.length>0?e.projects.map(a=>`[${a.vol} · ${a.status}] ${a.title}
${a.tagline}
URL: ${a.url}`).join(`

`):`[${e?.projectVol??"VOL.01"} · ${e?.projectStatus??"ACTIVE"}] ${e?.projectTitle??"Project"}`;return n.set("/archive/field/projects.txt",p),n.set("/archive/exposure.json",JSON.stringify({coords:e?.coords??"32.06°N 118.80°E",focus:e?.focus??"OPTICS / DESIGN",...e?.exposure??{events:0,streak:0,activeDays:0,uptimeDays:0,records:0}},null,2)),{dirs:o,files:n}}function An(){const e=Date.now(),o=new Map;return o.set("/sys/stats.json",{content:JSON.stringify(Sn,null,2),mtime:e}),o.set("/sys/pet.json",{content:JSON.stringify(Se,null,2),mtime:e}),o.set("/notes/readme.txt",{content:xn,mtime:e}),o.set("/arcade/scores.json",{content:JSON.stringify({tetris:at(St),mario:at(xt)},null,2),mtime:e}),o}function Ln(){const e=An();if(typeof window>"u")return{files:e,seeded:!1};try{const o=window.localStorage.getItem(nn);if(!o)return{files:e,seeded:!0};const n=JSON.parse(o);if(n&&n.version===2&&n.files&&typeof n.files=="object"){const s=new Map;for(const[m,p]of Object.entries(n.files)){const a=ve(m);p&&typeof p.content=="string"&&s.set(a,{content:p.content,mtime:typeof p.mtime=="number"?p.mtime:Date.now()})}let t=!1;for(const m of["/sys/stats.json","/sys/pet.json","/arcade/scores.json"])if(!s.has(m)){const p=e.get(m);p&&(s.set(m,p),t=!0)}return{files:s,seeded:t}}}catch{}return{files:e,seeded:!0}}function zn(e,o={}){const n=o.getBootTimeMs?.()??Date.now(),s=Tn(e),{files:t,seeded:m}=Ln(),p=new Set,a=()=>{if(!(typeof window>"u"))try{const d={};t.forEach((v,F)=>{d[F]=v});const l={version:2,files:d};window.localStorage.setItem(nn,JSON.stringify(l))}catch{}};m&&a();const h=d=>{p.forEach(l=>{try{l(d)}catch{}})},g=()=>{const d=t.get("/arcade/scores.json");let l=at(St),v=at(xt);if(d)try{const D=JSON.parse(d.content);typeof D.tetris=="number"&&Number.isFinite(D.tetris)&&(l=Math.max(l,Math.floor(D.tetris))),typeof D.mario=="number"&&Number.isFinite(D.mario)&&(v=Math.max(v,Math.floor(D.mario)))}catch{}const F=JSON.stringify({tetris:l,mario:v},null,2);return(!d||d.content!==F)&&(t.set("/arcade/scores.json",{content:F,mtime:Date.now()}),a()),F},z=d=>{try{const l=JSON.parse(d);typeof l.tetris=="number"&&Number.isFinite(l.tetris)&&Ut(St,l.tetris),typeof l.mario=="number"&&Number.isFinite(l.mario)&&Ut(xt,l.mario)}catch{}},S=d=>{const l=o.getVolume?o.getVolume():tn(),v=Math.round(l*100),F=o.getTheme?.()??(typeof document<"u"&&document.documentElement.classList.contains("dark")?"907X DARK":"TP-7 SILVER"),D=o.getFx?.()??Zt(),B=Qt.find(Z=>Z.id===D||Z.label===D)?.label??D.toUpperCase(),N=Math.max(0,Math.floor((Date.now()-n)/1e3));switch(d){case"/sys/info":return["OS: Liz Folio v2.0 (MICROKERNEL)","HOST: Liz Folio CNC HANDHELD",`CHASSIS: ${F}`,`COORDS: ${e?.coords??"32.06°N 118.80°E"}`,`FOCUS: ${e?.focus??"OPTICS / DESIGN"}`].join(`
`);case"/sys/volume":return v>0?`${v}% (ON)`:"0% (MUTE)";case"/sys/theme":return F;case"/sys/fx":return B;case"/sys/uptime":return`SESSION ${kn(N)}`;default:return null}},L=["/sys/info","/sys/volume","/sys/theme","/sys/fx","/sys/uptime"],C=d=>{if(En.has(d))return!0;for(const l of Bt)if(d.startsWith(`${l}/`))return!0;return!1},O=d=>{if(d==="/"||d==="/sys"||Bt.has(d)||s.dirs.has(d))return!0;if(C(d)&&!t.has(d)){const l=`${d}/`;for(const v of t.keys())if(v.startsWith(l))return!0}return!1},b=(d,l)=>{const v=l.trim();if(!v)return ve(d||"/");if(v==="~"||v.startsWith("~/")||v.startsWith("/"))return ve(v);const F=ve(d||"/");return ve(F==="/"?`/${v}`:`${F}/${v}`)},A=d=>{const l=ve(d);return l==="/arcade/scores.json"?g():s.files.has(l)?s.files.get(l)??null:t.has(l)?t.get(l)?.content??null:l.startsWith("/sys/")?S(l):null},T=d=>{const l=ve(d);if(O(l)){const v=l==="/"||l==="/sys"||l.startsWith("/archive");return{name:rt(l),path:l,kind:"dir",readonly:v,size:0}}if(s.files.has(l)){const v=s.files.get(l)??"";return{name:rt(l),path:l,kind:"file",readonly:!0,size:v.length,mime:l.endsWith(".json")?"application/json":"text/plain"}}if(t.has(l)){const v=l==="/arcade/scores.json"?g():t.get(l).content,F=t.get(l);return{name:rt(l),path:l,kind:"file",readonly:!1,size:v.length,mime:l.endsWith(".json")?"application/json":"text/plain",mtime:F.mtime}}if(l.startsWith("/sys/")){const v=S(l);return v===null?null:{name:rt(l),path:l,kind:"file",readonly:!0,size:v.length,mime:"text/plain"}}return null},x=d=>{const l=ve(d);if(l==="/")return vn.map(B=>T(`/${B}`)).filter(Boolean);const v=T(l);if(!v)return[];if(v.kind==="file")return[v];const F=new Map,D=B=>{if(F.has(B))return;const N=T(B);N&&F.set(B,N)};if(l==="/sys")L.forEach(D),t.has("/sys/stats.json")&&D("/sys/stats.json"),t.has("/sys/pet.json")&&D("/sys/pet.json");else if(l.startsWith("/archive")){for(const B of s.dirs)jt(B)===l&&D(B);for(const B of s.files.keys())jt(B)===l&&D(B)}else{const B=`${l}/`;for(const N of t.keys()){if(!N.startsWith(B))continue;const Z=N.slice(B.length),ee=Z.indexOf("/"),de=ee>=0?`${l}/${Z.slice(0,ee)}`:N;D(de)}}return[...F.values()].sort((B,N)=>B.kind!==N.kind?B.kind==="dir"?-1:1:B.name.localeCompare(N.name))},i=(d,l)=>{const v=ve(d);return!C(v)||O(v)?!1:(t.set(v,{content:l,mtime:Date.now()}),v==="/arcade/scores.json"&&z(l),a(),h(v),!0)};return{resolve:b,stat:T,ls:x,read:A,write:i,append:(d,l)=>{const v=ve(d);if(!C(v)||O(v))return!1;const F=t.get(v)?.content??"",D=F?`${F.endsWith(`
`)?F:`${F}
`}${l}`:l;return i(v,D)},rm:d=>{const l=ve(d);return!C(l)||!t.has(l)?!1:(t.delete(l),a(),h(l),!0)},subscribe:d=>(p.add(d),()=>{p.delete(d)})}}const Wt="/sys/pet.json",Mn=new Set(["IDLE","HAPPY","GROOVE","SLEEP","FOCUSED"]),Cn=2e4,Dn=3e3;function Gt(e){return 100+Math.max(0,e-1)*50}function Yt(e){return Number.isFinite(e)?Math.min(100,Math.max(0,Math.round(e))):82}function Fn(e,o,n){let s={name:Se.name,level:Se.level,xp:Se.xp,xpMax:Se.xpMax,energy:Se.energy,mood:Se.mood,sleeping:Se.sleeping,feedCount:Se.feedCount,lastAction:Se.lastAction};const t=e.read(Wt);if(t)try{const i=JSON.parse(t),y=typeof i.level=="number"&&Number.isFinite(i.level)&&i.level>=1?Math.floor(i.level):1,u=typeof i.xpMax=="number"&&Number.isFinite(i.xpMax)&&i.xpMax>=50?Math.floor(i.xpMax):Gt(y),f=typeof i.xp=="number"&&Number.isFinite(i.xp)&&i.xp>=0?Math.floor(i.xp)%u:0,d=!!i.sleeping,l=d?"SLEEP":i.mood&&Mn.has(i.mood)?i.mood:"IDLE";s={name:typeof i.name=="string"&&i.name.trim()?i.name.trim():"UNIT-07",level:y,xp:f,xpMax:u,energy:typeof i.energy=="number"?Yt(i.energy):82,mood:l,sleeping:d,feedCount:typeof i.feedCount=="number"&&Number.isFinite(i.feedCount)?Math.max(0,Math.floor(i.feedCount)):0,lastAction:typeof i.lastAction=="string"&&i.lastAction.trim()?i.lastAction.trim():"BOOT"}}catch{}let m=!1,p=null,a=null;const h=new Set,g=()=>{p!==null&&(window.clearTimeout(p),p=null)},z=()=>({...s}),S=()=>{e.write(Wt,JSON.stringify(s,null,2));const i=z();o.emit("pet:state",i),h.forEach(y=>{try{y(i)}catch{}})},L=()=>{typeof window>"u"||m||(g(),p=window.setTimeout(()=>{p=null,!(m||s.sleeping)&&s.mood!=="IDLE"&&(s.mood="IDLE",S())},Dn))},C=(i,y="XP")=>{if(m)return z();const u=Math.max(0,Math.floor(Number.isFinite(i)?i:0));s.xp+=u;let f=!1;for(;s.xp>=s.xpMax;)s.xp-=s.xpMax,s.level+=1,s.xpMax=Gt(s.level),f=!0;return s.lastAction=y,S(),f&&o.toast(`UNIT-07 LVL ${s.level}`,"accent"),z()},O=()=>m?z():(s.sleeping=!1,s.energy=Yt(s.energy+22),s.feedCount+=1,s.mood="HAPPY",L(),C(15,"FEED")),b=()=>m?z():(s.sleeping=!1,s.mood="HAPPY",L(),C(10,"PING")),A=()=>(m||(g(),s.sleeping=!s.sleeping,s.mood=s.sleeping?"SLEEP":"IDLE",s.lastAction=s.sleeping?"SLEEP":"WAKE",S()),z()),T=o.on("term:cmd",()=>{m||(s.sleeping||(s.mood="FOCUSED",L()),C(5,"TERM"))}),x=o.on("arcade:score",i=>{if(m)return;const y=i&&typeof i.points=="number"&&Number.isFinite(i.points)?i.points:0,u=Math.max(5,Math.floor(y/10));s.sleeping||(s.mood="GROOVE",L()),C(u,"ARCADE")});return typeof window<"u"&&(a=window.setInterval(()=>{if(m)return;const i=s.energy;s.sleeping?s.energy=Math.min(100,s.energy+2):s.energy=Math.max(10,s.energy-1),s.energy!==i&&S()},Cn)),{getState:z,feed:O,ping:b,toggleSleep:A,addXp:C,subscribe(i){return m?()=>{}:(h.add(i),i(z()),()=>{h.delete(i)})},destroy(){m||(m=!0,g(),a!==null&&(window.clearInterval(a),a=null),T(),x(),h.clear())}}}const In="/sys/stats.json",We="lizos-gh-user",lt="lizos-gh-cache-v1",Nn=900*1e3,On=6e3,Rn=/^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/,Ge=["activity","languages","repos"],kt=[{name:"TS",pct:48},{name:"RS",pct:22},{name:"MDX",pct:20},{name:"SH",pct:10}],Pn=[118,134,152,128,166,149,138,174,162,189,214,198],bt=[{name:"Liz Folio // WEB",desc:"TP-7 × 907X modular console & archive",lang:"TS",stars:0,url:"/projects",status:"ACTIVE"},{name:"Liz Folio KERNEL",desc:"Deterministic VFS, bus & OLED apps",lang:"TS",stars:0,url:"/lab",status:"CORE"},{name:"AUDIO SYNTH",desc:"Zero-beep physical foley engine",lang:"TS",stars:0,url:"/lab",status:"ONLINE"},{name:"SIGNAL TOKENS",desc:"Anodized silver & matte obsidian CSS",lang:"MDX",stars:0,url:"/writing",status:"SPEC"}];function it(e){if(!e)return"";let o=e.trim();return o=o.replace(/^https?:\/\/(?:www\.)?github\.com\//i,""),o=o.replace(/^@+/,""),o=o.split(/[/?#]/)[0]?.trim()??"",o}function Tt(e){return Rn.test(e)}function Mt(e,o=!0){if(typeof e!="string"||/[\s\\]/.test(e))return!1;if(e.startsWith("/"))return o&&!e.startsWith("//");if(!/^https?:\/\/[^/]/i.test(e))return!1;try{const{protocol:n}=new URL(e);return n==="https:"||n==="http:"}catch{return!1}}function At(e){const o=e.trim();if(!o)return"CODE";const n=o.toUpperCase(),s={TYPESCRIPT:"TS",JAVASCRIPT:"JS",RUST:"RS",PYTHON:"PY",SHELL:"SH",BASH:"SH",ZSH:"SH","MDX / CSS":"MDX",MARKDOWN:"MD",ASTRO:"ASTRO",GO:"GO",GOLANG:"GO","C++":"CPP","C#":"CS",SVELTE:"SVELTE",HTML:"HTML",CSS:"CSS",SCSS:"SCSS",VUE:"VUE",LUA:"LUA",ZIG:"ZIG",SWIFT:"SWIFT",KOTLIN:"KT"};return s[n]?s[n]:n.length>6?n.slice(0,6):n}function $n(e=24){const o=[],n=[{center:4.5,width:2.4,amp:.52},{center:12,width:2.6,amp:.56},{center:19.5,width:3.1,amp:.72}];for(let s=0;s<e;s++){let t=0;for(const a of n){const h=(s-a.center)/a.width;t+=a.amp*Math.exp(-.5*h*h)}const m=.24+.12*Math.sin(s/e*Math.PI*2-.5),p=[];for(let a=0;a<7;a++){const g=a===0||a===6?-.2:a===2||a===3?.08:.02,z=.12*Math.sin(s*.85+a*1.1)+.08*Math.cos(s*1.35-a*.9),S=m+t+g+z;S<.36?p.push(0):S<.54?p.push(1):S<.72?p.push(2):S<.88?p.push(3):p.push(4)}o.push(p)}return o}function on(e){if(!Array.isArray(e)||e.length===0)return $n(24);const n=e.slice(-24).map(s=>{if(!Array.isArray(s))return[0,0,0,0,0,0,0];const t=[];for(let m=0;m<7;m++){const p=Number(s[m]??0);t.push(Number.isFinite(p)?Math.max(0,Math.min(4,Math.round(p))):0)}return t});for(;n.length<24;)n.unshift([0,0,0,0,0,0,0]);return n}function rn(e){return!Array.isArray(e)||e.length<12?[...Pn]:e.slice(-13).map(o=>{const n=Number(o);return Number.isFinite(n)&&n>=0?Math.round(n):0})}function sn(e){if(!Array.isArray(e)||e.length===0)return kt.map(n=>({...n}));const o=e.filter(n=>n&&typeof n.name=="string"&&Number.isFinite(n.pct)&&n.pct>0).slice(0,4).map(n=>({name:At(n.name),pct:Math.max(1,Math.round(n.pct))}));return o.length===0?kt.map(n=>({...n})):o}function an(e){const o=e?.projects??[];if(o.length===0)return bt.map(s=>({...s}));const n=o.slice(0,4).map((s,t)=>({name:s.title,desc:s.tagline||s.vol,lang:t===0?"TS":t===1?"RS":"MDX",stars:0,url:Mt(s.url)?s.url:"/projects",status:s.status||"ACTIVE"}));for(;n.length<4&&bt[n.length];)n.push({...bt[n.length]});return n}function st(e,o="activity"){const n=e?.exposure,s=it(n?.githubHandle),t=Tt(s)?s:"",m=an(e);return{source:"local",syncing:!1,error:null,handle:t,lens:o,events:typeof n?.events=="number"&&n.events>0?Math.round(n.events):1842,streak:typeof n?.streak=="number"&&n.streak>0?Math.round(n.streak):44,activeDays:typeof n?.activeDays=="number"&&n.activeDays>0?Math.round(n.activeDays):268,uptimeDays:typeof n?.uptimeDays=="number"&&n.uptimeDays>0?Math.round(n.uptimeDays):914,publicRepos:m.length,totalStars:0,followers:0,recentCommits:0,languages:sn(n?.languages),monthlyActivity:rn(n?.monthlyActivity),recentWeeks:on(n?.recentWeeks),repos:m,updatedAt:Date.now()}}function Lt(e){if(typeof window>"u")return null;try{return window.localStorage.getItem(e)}catch{return null}}function wt(e,o){if(!(typeof window>"u"))try{window.localStorage.setItem(e,o)}catch{}}function zt(e){if(!(typeof window>"u"))try{window.localStorage.removeItem(e)}catch{}}function Hn(e){if(!Array.isArray(e))return null;const o=[];for(const n of e){if(!n||typeof n!="object")return null;const{name:s,desc:t,lang:m,language:p,stars:a,url:h,status:g}=n;if(typeof s!="string"||!s.trim()||typeof t!="string"||!Mt(h,!1)||typeof a!="number"||!Number.isFinite(a)||m!=null&&typeof m!="string"||p!=null&&typeof p!="string"||g!==void 0&&typeof g!="string")return null;o.length<4&&o.push({name:s.trim(),desc:t,lang:m?.trim()||p?.trim()||"CODE",stars:a,url:h,status:g})}return o}function Vt(e){if(!e)return null;const o=Lt(lt);if(o===null)return null;try{const n=JSON.parse(o);if(typeof n?.handle=="string"&&n.handle.toLowerCase()!==e.toLowerCase())return null;const s=Hn(n?.repos),t=Date.now();if(typeof n?.handle=="string"&&typeof n.updatedAt=="number"&&n.updatedAt<=t&&t-n.updatedAt<Nn&&s&&Array.isArray(n.languages))return{handle:n.handle,updatedAt:n.updatedAt,publicRepos:Number(n.publicRepos)||0,totalStars:Number(n.totalStars)||0,followers:Number(n.followers)||0,recentCommits:Number(n.recentCommits)||0,events:Number(n.events)||0,languages:sn(n.languages),monthlyActivity:rn(n.monthlyActivity),recentWeeks:on(n.recentWeeks),repos:s}}catch{}return zt(lt),null}function _n(e,o,n,s){const t=o.login?.trim()||e,m=Math.max(0,Math.round(Number(o.public_repos)||n.length||0)),p=Math.max(0,Math.round(Number(o.followers)||0));let a=0;const h=new Map;for(const y of n){const u=Math.max(0,Math.round(Number(y.stargazers_count)||0));if(a+=u,typeof y.language=="string"&&y.language.trim()){const f=At(y.language);h.set(f,(h.get(f)??0)+(y.fork?1:2))}}let g;if(h.size===0)g=kt.map(y=>({...y}));else{const y=[...h.entries()].sort((d,l)=>l[1]-d[1]).slice(0,4),u=y.reduce((d,[,l])=>d+l,0)||1;g=y.map(([d,l])=>({name:d,pct:Math.max(1,Math.round(l/u*100))}));const f=g.reduce((d,l)=>d+l.pct,0);g[0]&&f!==100&&(g[0].pct=Math.max(1,g[0].pct+(100-f)))}const z=[...n].sort((y,u)=>{const f=(Number(u.stargazers_count)||0)-(Number(y.stargazers_count)||0);return f!==0?f:String(u.pushed_at||"").localeCompare(String(y.pushed_at||""))}).slice(0,4).map(y=>({name:typeof y.name=="string"&&y.name.trim()?y.name.trim():"repo",desc:(y.description||"GitHub repository").trim(),lang:y.language?At(y.language):"CODE",stars:Math.max(0,Math.round(Number(y.stargazers_count)||0)),url:Mt(y.html_url,!1)?y.html_url:`https://github.com/${encodeURIComponent(t)}`}));let S=0;const L=Date.now(),C=864e5,O=Array.from({length:24},()=>[0,0,0,0,0,0,0]),b=new Array(12).fill(0),A=new Date(L),T=A.getUTCFullYear(),x=A.getUTCMonth();for(const y of s){let u=1;if(y.type==="PushEvent"){const f=typeof y.payload?.size=="number"&&y.payload.size>0?y.payload.size:Array.isArray(y.payload?.commits)?y.payload.commits.length:1;S+=Math.max(1,Math.round(f)),u=Math.min(4,Math.max(1,Math.ceil(f/2)))}if(y.created_at){const f=Date.parse(y.created_at);if(Number.isFinite(f)){const d=Math.max(0,Math.floor((L-f)/C));if(d<168){const D=23-Math.floor(d/7),B=new Date(f).getUTCDay(),N=O[D];N&&N[B]!==void 0&&(N[B]=Math.min(4,N[B]+u))}const l=new Date(f),v=(T-l.getUTCFullYear())*12+(x-l.getUTCMonth());v>=0&&v<12&&(b[11-v]+=u)}}}for(const y of n){if(!y.pushed_at)continue;const u=Date.parse(y.pushed_at);if(!Number.isFinite(u))continue;const f=new Date(u),d=(T-f.getUTCFullYear())*12+(x-f.getUTCMonth());d>=0&&d<12&&(b[11-d]+=2)}const i=Math.max(s.length,S+s.length);return{handle:t,updatedAt:L,publicRepos:m,totalStars:a,followers:p,recentCommits:S,events:i,languages:g,monthlyActivity:b,recentWeeks:O,repos:z}}function Kt(e){return{...e,languages:e.languages.map(o=>({...o})),monthlyActivity:[...e.monthlyActivity],recentWeeks:e.recentWeeks.map(o=>[...o]),repos:e.repos.map(o=>({...o}))}}function Bn(e,o,n,s){let t=st(n,"activity"),m=!1,p=null,a=0;const h=new Set,g=Lt(We),z=it(g??void 0);if(Tt(z)){t.handle=z;const i=Vt(z);i&&(t={...t,source:"github",syncing:!1,error:null,handle:i.handle,events:i.events,publicRepos:i.publicRepos,totalStars:i.totalStars,followers:i.followers,recentCommits:i.recentCommits,languages:i.languages,monthlyActivity:i.monthlyActivity,recentWeeks:i.recentWeeks,repos:i.repos.length>0?i.repos:t.repos,updatedAt:i.updatedAt})}const S=()=>{if(m)return;const i={source:t.source,handle:t.handle||null,lens:t.lens,events:t.events,streak:t.streak,activeDays:t.activeDays,uptimeDays:t.uptimeDays,publicRepos:t.publicRepos,totalStars:t.totalStars,followers:t.followers,recentCommits:t.recentCommits,languages:t.languages,repos:t.repos,updatedAt:t.updatedAt};e.write(In,JSON.stringify(i,null,2))},L=()=>{if(m)return;S();const i=Kt(t);o.emit("stats:state",i),h.forEach(y=>{try{y(i)}catch{}})};S();const C=()=>Kt(t),O=i=>{m||!Ge.includes(i)||t.lens===i||(t.lens=i,L())},b=i=>{if(m)return t.lens;const y=Ge.indexOf(t.lens),u=y>=0?y:0,f=i>=0?1:-1,d=Ge[(u+f+Ge.length)%Ge.length]??"activity";return d!==t.lens&&(t.lens=d,L()),t.lens},A=()=>{m||(a+=1,p?.abort(),p=null,zt(We),zt(lt),t=st(n,t.lens),t.handle="",L())},T=i=>{t={...t,source:"github",syncing:!1,error:null,handle:i.handle,events:i.events,publicRepos:i.publicRepos,totalStars:i.totalStars,followers:i.followers,recentCommits:i.recentCommits,languages:i.languages,monthlyActivity:i.monthlyActivity,recentWeeks:i.recentWeeks,repos:i.repos.length>0?i.repos:an(n),updatedAt:i.updatedAt}};return{getState:C,setLens:O,cycleLens:b,syncGithub:async i=>{if(m)return C();const y=it(i!==void 0?i:t.handle||Lt(We)||n?.exposure.githubHandle);if(!Tt(y))return t.syncing=!1,t.error=i!==void 0?"INVALID HANDLE":"NO HANDLE",L(),o.toast(i!==void 0?"GH: INVALID HANDLE":"SET GH: gh <user>","info"),C();const u=Vt(y);if(u)return wt(We,u.handle),T(u),L(),o.toast(`GH @${u.handle} (CACHED)`,"accent"),C();a+=1;const f=a;p?.abort();const d=new AbortController;p=d;let l=null;typeof window<"u"&&(l=window.setTimeout(()=>{d.abort()},On)),t.syncing=!0,t.error=null,L();try{const v=encodeURIComponent(y),F={Accept:"application/vnd.github+json"},[D,B,N]=await Promise.all([fetch(`https://api.github.com/users/${v}`,{headers:F,signal:d.signal}),fetch(`https://api.github.com/users/${v}/repos?sort=updated&per_page=12`,{headers:F,signal:d.signal}),fetch(`https://api.github.com/users/${v}/events/public?per_page=30`,{headers:F,signal:d.signal})]);if(m||f!==a)return C();if(!D.ok){const W=D.status===404?"GH 404 NOT FOUND":D.status===403?"GH RATE LIMIT":`GH HTTP ${D.status}`;return t={...st(n,t.lens),handle:y,syncing:!1,error:W},L(),o.toast(W,"info"),C()}const Z=await D.json(),ee=B.ok?await B.json():[],de=N.ok?await N.json():[];if(m||f!==a)return C();const re=_n(y,Z,Array.isArray(ee)?ee:[],Array.isArray(de)?de:[]);return wt(We,re.handle),wt(lt,JSON.stringify(re)),T(re),L(),o.toast(`GH @${re.handle} SYNCED`,"accent"),C()}catch{return m||f!==a||(t={...st(n,t.lens),handle:y,syncing:!1,error:"OFFLINE · LOCAL"},L(),o.toast("GH OFFLINE · LOCAL","info")),C()}finally{l!==null&&typeof window<"u"&&window.clearTimeout(l),p===d&&(p=null)}},resetLocal:A,subscribe(i){return m?()=>{}:(h.add(i),i(C()),()=>{h.delete(i)})},destroy(){m||(m=!0,a+=1,p?.abort(),p=null,h.clear())}}}const Un="lizos-hi-tetris",jn="lizos-hi-mario",qn="/arcade/scores.json";function Wn(e){let o=0,n=0;const s=e.read(qn);if(s)try{const t=JSON.parse(s);typeof t.tetris=="number"&&Number.isFinite(t.tetris)&&(o=Math.max(0,Math.floor(t.tetris))),typeof t.mario=="number"&&Number.isFinite(t.mario)&&(n=Math.max(0,Math.floor(t.mario)))}catch{}if(typeof window<"u")try{const t=Number(window.localStorage.getItem(Un)||0),m=Number(window.localStorage.getItem(jn)||0);Number.isFinite(t)&&t>o&&(o=Math.floor(t)),Number.isFinite(m)&&m>n&&(n=Math.floor(m))}catch{}return{hiTetris:o,hiMario:n}}const Gn=1400;function Yn(){const e=new Map,o=new Set;let n=null,s=0,t=null,m=!1;const p=()=>{t!==null&&(window.clearTimeout(t),t=null)},a=()=>{o.forEach(b=>{try{b(n)}catch{}})},h=()=>{p(),n!==null&&(n=null,a())};function g(b,A){if(m)return()=>{};let T=e.get(b);T||(T=new Set,e.set(b,T));const x=A;return T.add(x),()=>{const i=e.get(b);i&&(i.delete(x),i.size===0&&e.delete(b))}}function z(b,A){if(m)return;const T=e.get(b);!T||T.size===0||[...T].forEach(x=>{try{x(A)}catch{}})}function S(b,A="info",T=Gn){if(m)return;const x=b.trim();if(!x)return;p(),s+=1;const i=Math.max(400,Math.min(8e3,T));if(n={id:s,message:x,tone:A,durationMs:i},a(),typeof window<"u"){const y=s;t=window.setTimeout(()=>{t=null,!m&&n?.id===y&&(n=null,a())},i)}}function L(){return n}function C(b){return m?()=>{}:(o.add(b),b(n),()=>{o.delete(b)})}function O(){m||(m=!0,p(),n=null,e.clear(),o.clear())}return{on:g,emit:z,toast:S,clearToast:h,getToast:L,subscribeToast:C,destroy:O}}function Vn(e){let o=e.initialApp??"home";const n=new Map,s=new Set;let t=e.stats.getState(),m=e.pet.getState();const p=()=>{const b=e.getTapeState(),A=t.syncing||t.source==="github"?"RUNNING":"IDLE",T=t.syncing?"SYNCING GH":t.source==="github"&&t.handle?`@${t.handle} ${t.publicRepos}R`:`LOCAL ${t.events}E`;return[{pid:1,name:"init",kind:"daemon",state:"RUNNING",detail:"Liz Folio v3.0",killable:!1},{pid:2,name:"tape-audio",kind:"daemon",state:b.playing?"RUNNING":"IDLE",detail:`${b.track.code} ${b.playing?"PLAY":"IDLE"}`,killable:!0},{pid:3,name:"stats-daemon",kind:"daemon",state:A,detail:T,killable:!0},{pid:4,name:"pet-daemon",kind:"daemon",state:"RUNNING",detail:`L${m.level} ${m.mood}`,killable:!0},{pid:5,name:`fg-${o}`,kind:"app",state:"RUNNING",detail:o.toUpperCase(),killable:!1}]},a=()=>{const b=p();s.forEach(A=>{try{A(b)}catch{}})},h=e.stats.subscribe(b=>{t=b,a()}),g=e.pet.subscribe(b=>{m=b,a()}),z=e.subscribeTape?e.subscribeTape(()=>a()):null,S=b=>String(b).trim().toLowerCase(),L=b=>{const A=S(b);if(!A)return null;if(/^\d+$/.test(A)){const T=Number(A);return T>=1&&T<=5?T:null}return A==="init"?1:A==="tape-audio"||A==="tape"?2:A==="stats-daemon"||A==="stats"||A==="gh"?3:A==="pet-daemon"||A==="pet"||A==="unit-07"?4:A===`fg-${o}`||A==="fg"?5:null};return{list:p,setForeground(b){o!==b&&(o=b,a())},registerKillHandler:(b,A)=>{const T=L(b),x=T!==null?`pid:${T}`:`name:${S(b)}`;return n.set(x,A),()=>{n.get(x)===A&&n.delete(x)}},kill:b=>{const A=L(b),T=p(),x=A!==null?T.find(u=>u.pid===A):void 0;if(!x)return{ok:!1,msg:`ESRCH: no process matching '${String(b)}'`};if(!x.killable)return{ok:!1,msg:`EPERM: PID ${x.pid} (${x.name}) protected`};const i=n.get(`pid:${x.pid}`)??n.get(`name:${x.name.toLowerCase()}`);return i?i()===!1?{ok:!1,msg:`SIGKILL aborted for ${x.name}`}:(a(),{ok:!0,msg:`KILLED PID ${x.pid} (${x.name})`}):{ok:!1,msg:`ENOSYS: no handler for PID ${x.pid} (${x.name})`}},subscribe(b){return s.add(b),b(p()),()=>{s.delete(b)}},notify:a,destroy(){h(),g(),z?.(),n.clear(),s.clear()}}}const Xt="lizos-boot-css",ln="lizos-boot-played";function Kn(){if(typeof document>"u"||document.getElementById(Xt))return;const e=document.createElement("style");e.id=Xt,e.textContent=`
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
  `,document.head.appendChild(e)}function Xn(){if(typeof window>"u")return!1;try{return window.sessionStorage.getItem(ln)==="1"}catch{return!1}}function Jn(){if(!(typeof window>"u"))try{window.sessionStorage.setItem(ln,"1")}catch{}}function Zn(e,o={}){let n=!1,s=!1,t=!1;const m=new Set,p=new AbortController,a=()=>{if(typeof window>"u"){m.clear();return}m.forEach(O=>window.clearTimeout(O)),m.clear()},h=()=>{e&&(e.hidden=!0,e.style.pointerEvents="none",e.dataset.active="false",e.setAttribute("aria-hidden","true"))},g=()=>{t||s||(t=!0,o.onReveal?.())},z=()=>{a(),n=!1,h(),g(),s||o.onComplete?.()};e&&(Kn(),e.classList.add("lizos-boot-overlay"),e.innerHTML=`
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
    `,e.addEventListener("click",()=>{n&&C()},{signal:p.signal}));const S=(O,b)=>{if(typeof window>"u")return;const A=window.setTimeout(()=>{m.delete(A),!s&&n&&b()},O);m.add(A)},L=(O=!1)=>{if(s)return;if(a(),t=!1,!e||De()||!O&&Xn()){z();return}Jn(),n=!0;const b=[...e.querySelectorAll("[data-boot-line]")];b.forEach(A=>{A.dataset.visible="false"}),e.hidden=!1,e.style.pointerEvents="auto",e.dataset.active="true",e.setAttribute("aria-hidden","false"),delete e.dataset.stage,e.offsetWidth,e.dataset.stage="beam",_("tick"),S(180,()=>{e.dataset.stage="mount",b[0]&&(b[0].dataset.visible="true"),_("microTick")}),S(300,()=>{b[1]&&(b[1].dataset.visible="true"),_("microTick")}),S(420,()=>{b[2]&&(b[2].dataset.visible="true"),_("microTick")}),S(580,()=>{e.dataset.stage="exit",_("latch"),g()}),S(780,()=>{z()})};function C(){s||!n||(_("tick"),z())}return{play:L,skip:C,isPlaying(){return n},destroy(){s||(s=!0,n=!1,a(),p.abort(),h())}}}const cn="lizos-scanlines",Jt="lizos-engine-css",Qn=1200;function eo(){if(typeof document>"u"||document.getElementById(Jt))return;const e=document.createElement("style");e.id=Jt,e.textContent=`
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
  `,document.head.appendChild(e)}function to(){if(typeof window>"u")return!0;try{return window.localStorage.getItem(cn)!=="off"}catch{return!0}}function no(e){const o=[],n=new AbortController,s=()=>{if(!n.signal.aborted){try{n.abort()}catch{}for(;o.length>0;)try{o.pop()?.()}catch{}}};try{return oo(e,n.signal,o,s)}catch(t){throw s(),t}}function oo(e,o,n,s){eo();const t=e.tape??en(),m=Date.now(),p=new Map,a=new Map,h=[];n.push(()=>{p.clear(),a.clear(),h.length=0});let g=e.initialApp??"home",z,S=!1,L=0,C=to(),O=null,b=null,A='<span class="text-[#E05320]">●</span> ENT';const T=e.modeLabelEl??e.screenEl.querySelector("[data-lizos-mode]"),x=e.clockEl??e.screenEl.querySelector("[data-lizos-clock]"),i=e.bootEl??e.screenEl.querySelector("[data-lizos-boot]"),y=e.daemonGhEl??e.screenEl.querySelector("[data-lizos-daemon-gh]");let u=e.dockOsdEl??e.screenEl.querySelector("[data-lizos-dock-osd]");!u&&typeof document<"u"&&(u=document.createElement("div"),u.className="lizos-osd-pill",u.setAttribute("data-lizos-dock-osd",""),u.dataset.active="false",u.setAttribute("aria-live","polite"),e.screenEl.appendChild(u),n.push(()=>u?.remove()));let f=e.toastEl??e.screenEl.querySelector("[data-lizos-toast]");!f&&typeof document<"u"&&(f=document.createElement("div"),f.className="lizos-toast-pill",f.setAttribute("data-lizos-toast",""),f.dataset.active="false",f.dataset.tone="info",f.setAttribute("aria-live","polite"),e.screenEl.appendChild(f),n.push(()=>f?.remove()));const d=Yn();n.push(()=>d.destroy());const l=zn(e.payload,{getVolume:()=>tn(),getTheme:()=>typeof document<"u"&&document.documentElement.classList.contains("dark")?"907X DARK":"TP-7 SILVER",getFx:()=>{const r=Zt();return Qt.find(w=>w.id===r)?.label??r.toUpperCase()},getScanlines:()=>C,getUptimeDays:()=>e.payload?.exposure.uptimeDays??913,getBootTimeMs:()=>m}),v=Bn(l,d,e.payload);n.push(()=>v.destroy());const F=Fn(l,d);n.push(()=>F.destroy());const D=Vn({getTapeState:()=>t.getState(),stats:v,pet:F,initialApp:g});n.push(()=>D.destroy()),t.subscribe&&n.push(t.subscribe(()=>D.notify()));const B=D.registerKillHandler(2,()=>{t.getState().playing&&t.toggle(),d.toast("TAPE PAUSED","info")});n.push(B);const N=D.registerKillHandler(3,()=>{v.resetLocal(),d.toast("STATS LOCAL","info")});n.push(N);const Z=D.registerKillHandler(4,()=>{F.getState().sleeping||F.toggleSleep(),d.toast("UNIT-07 SLEEP","info")});n.push(Z);const ee=()=>{const r=v.getState(),w=r.source==="github",H=F.getState();e.screenEl.dataset.ghActive=String(w),y&&(y.dataset.active=String(w),y.setAttribute("aria-hidden",String(!w))),e.onDaemonChange?.({ghActive:w,ghHandle:r.handle,petLevel:H.level,petMood:H.mood})};n.push(v.subscribe(ee)),n.push(F.subscribe(ee));let de={appId:K[0]?.id??"archive",index:0};const re=d.on("home:focus",r=>{de={appId:r.appId,index:r.index}});n.push(re);const W=Zn(i,{onReveal:()=>{d.emit("home:wake",{ts:Date.now()})}});n.push(()=>W.destroy());const Le=(r=!1)=>{o.aborted||W.play(r)},Ye=d.on("ui:reboot",({force:r})=>{Le(!!r)});n.push(Ye);const Ve=d.subscribeToast(r=>{f&&(r?(f.textContent=r.message,f.dataset.tone=r.tone,f.dataset.active="true"):f.dataset.active="false")});n.push(Ve);const Q=()=>{if(x)try{const r=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Shanghai",hour:"2-digit",minute:"2-digit",hour12:!1});x.textContent=r.format(new Date)}catch{const r=new Date;x.textContent=`${String(r.getHours()).padStart(2,"0")}:${String(r.getMinutes()).padStart(2,"0")}`}};if(x&&typeof window<"u"){Q();const r=window.setInterval(Q,1e3);n.push(()=>window.clearInterval(r))}const $e=()=>{O!==null&&(window.clearTimeout(O),O=null)},ue=()=>{b!==null&&(window.clearTimeout(b),b=null)};n.push(()=>{delete e.viewportEl.dataset.lizosTransition}),n.push($e,ue);const fe=r=>{o.aborted||(ue(),r?(u&&(u.textContent=r,u.dataset.active="true"),e.dockEl&&(e.dockEl.dataset.osd="true"),typeof window<"u"&&(b=window.setTimeout(()=>{b=null,!o.aborted&&(u&&(u.dataset.active="false"),e.dockEl&&delete e.dockEl.dataset.osd)},Qn))):(u&&(u.dataset.active="false"),e.dockEl&&delete e.dockEl.dataset.osd),d.emit("osd",{text:r}))},me=r=>{C=r,e.screenEl.dataset.scanlines=r?"on":"off";const w=e.scanlinesEl??e.screenEl.querySelector(".hh-lcd-scanlines");w&&(w.style.display=r?"":"none");try{window.localStorage.setItem(cn,r?"on":"off")}catch{}};me(C);const He=r=>{switch(r){case"archive":return`${String(e.payload?.frames?.length||4).padStart(2,"0")} CH`;case"sys":return document.documentElement.classList.contains("dark")?"907X":"TP-7";case"pet":{const w=F.getState(),H=w.sleeping?"SLEEP":w.mood==="IDLE"&&t.getState().playing?"GROOVE":w.mood;return`LVL ${String(w.level).padStart(2,"0")} · ${H}`}case"arcade":{const w=Wn(l),H=Math.max(w.hiTetris,w.hiMario);return H>0?`HI ${H}`:void 0}}},Ee=()=>{const r={};for(const w of K){if(w.id==="stats"){const j=v.getState();r.stats=j.source==="github"&&j.handle?`@${j.handle}`:j.events>=1e3?`${(j.events/1e3).toFixed(1)}K`:String(j.events);continue}const U=p.get(w.id)?.getBadgeText?.()??He(w.id);r[w.id]=U&&U.trim()?U.trim():w.defaultBadge}return r},ye=()=>{const r=e.viewportEl.closest('#hh-screen-zoom-modal[data-open="true"] [data-hh-zoom-shell]');if(r){r.focus({preventScroll:!0});return}e.chassisEl?.focus({preventScroll:!0})},Ke={get payload(){return e.payload},signal:o,vfs:l,proc:D,bus:d,stats:v,pet:F,getActiveApp(){return g},openApp:he,goBack:ze,navigate(r){e.navigate(r)},scrollToSlide(r){e.scrollToSlide(r)},openBootDeck(){e.openBootDeck()},playWakeSequence:Le,getFocusedHomeApp(){return{...de}},setModeLabel(r){T&&!S&&(T.textContent=r)},setDockHint(r){e.dockHintEl&&!S&&(e.dockHintEl.textContent=r)},setSoftAction(r){A=r,e.softOpenEl&&!S&&(e.softOpenEl.innerHTML=r)},showOsd(r){fe(r)},syncRightWingChannel(r,w){g==="archive"&&e.syncRightWingChannel(r,w)},setScanlinesEnabled(r){me(r),d.emit("sys:scanlines",{enabled:r})},getScanlinesEnabled(){return C},getTapeState(){return t.getState()},getTapeMeterLevels(){return t.getMeterLevels()},toggleTape(){t.toggle(),D.notify()},prevTape(){t.prev(),D.notify()},nextTape(){t.next(),D.notify()},focusChassis(){ye()},getHomeSummary:Ee};e.viewportEl.querySelectorAll(".hh-view").forEach(r=>{r.style.display="none",r.setAttribute("aria-hidden","true")});const Ie=e.appMenuEl&&e.appMenuEl.parentElement===e.viewportEl?e.appMenuEl:e.viewportEl.querySelector("[data-lizos-loader]"),_e=r=>{const w=document.createElement("div");w.className="lizos-app-view",w.dataset.lizosAppView=r.id,w.dataset.active=String(r.id===g),Ie&&Ie.parentElement===e.viewportEl?e.viewportEl.insertBefore(w,Ie):e.viewportEl.appendChild(w);try{r.mount(w,Ke)}catch(H){w.remove();try{r.destroy?.()}catch{}throw H}p.set(r.id,r),a.set(r.id,w),n.push(()=>w.remove(),()=>r.destroy?.(),()=>r.onDeactivate?.())};if(e.apps.forEach(_e),!p.has(g)){const r=e.apps[0];r&&(g=r.id)}const Ne=()=>K.filter(r=>e.loadApp||p.has(r.id)),q=()=>{const r=e.appMenuEl;if(!r)return;const w=Ne(),H=r.querySelector("[data-lizos-app-list]")||r.children[1];if(H instanceof HTMLElement){const U=Ee();H.innerHTML=w.map((j,ie)=>{const ge=ie===L,ae=U[j.id]||j.defaultBadge,be=Et(j.id,13);return`
            <button type="button" class="lizos-row" data-app-item="${ie}" data-app-mode="${j.id}" data-active="${ge?"true":"false"}" style="padding:2.5px 6px;font-size:9px;">
              <span style="display:inline-flex;align-items:center;gap:5px;min-width:0;">
                <span style="color:${ge?"#E05320":"#8E99A8"};">${j.num}</span>
                <span style="display:inline-flex;flex-shrink:0;">${be}</span>
                <span>${Ae(j.label)}</span>
              </span>
              <span style="font-size:8px;color:${ge?"#E05320":"#8E99A8"};">${Ae(ae)} · ${Ae(j.subtitle)}</span>
            </button>
          `}).join("")}r.dataset.open=String(S),r.setAttribute("aria-hidden",String(!S))},xe=()=>{S?(T&&(T.textContent="APPS"),e.dockHintEl&&(e.dockHintEl.textContent="↑↓ APP · ← ESC · ● RUN"),e.softOpenEl&&(e.softOpenEl.innerHTML='<span class="text-[#E05320]">●</span> RUN'),e.softRightEl&&(e.softRightEl.textContent="↩ CLOSE")):(T&&(T.textContent=g==="home"?"MAIN":g.toUpperCase()),e.softRightEl&&(e.softRightEl.textContent=g==="term"?"↩ BACK":">_ TERM"),e.softOpenEl&&(e.softOpenEl.innerHTML=A))};let ke=null;const X=()=>ke?(ke=null,e.viewportEl.removeAttribute("aria-busy"),!0):!1;n.push(X);const se=(r,w=!1)=>{if(!o.aborted){if(X(),S=r,r){const U=Ne().findIndex(j=>j.id===g);L=U>=0?U:0}if(q(),xe(),!r){const H=p.get(g);T&&H?.getBadgeText&&(T.textContent=H.getBadgeText()),H?.onActivate?.(z)}w&&_("tick"),e.onStateChange?.({activeApp:g,drawerOpen:S})}};e.appMenuEl&&e.appMenuEl.addEventListener("click",r=>{const w=r.target instanceof Element?r.target:null;if(!w)return;if(w.closest("[data-app-home]")){_("click"),V(.75,"click"),se(!1,!1),he("home",{pushHistory:!1}),ye();return}const H=w.closest("[data-app-mode]");if(H?.dataset.appMode){const U=H.dataset.appMode;_("click"),V(.85,"latch"),se(!1,!1),he(U,{pushHistory:!0}),ye()}},{signal:o});const Xe=()=>{if($e(),De()){delete e.viewportEl.dataset.lizosTransition;return}delete e.viewportEl.dataset.lizosTransition,e.viewportEl.offsetWidth,e.viewportEl.dataset.lizosTransition="active",O=window.setTimeout(()=>{O=null,o.aborted||delete e.viewportEl.dataset.lizosTransition},120)};function he(r,w){if(o.aborted)return;X();const H=p.get(r);if(!H){if(r==="home"||!e.loadApp)return;const ae=Symbol(r);ke=ae,e.viewportEl.setAttribute("aria-busy","true"),e.loadApp(r).then(be=>{o.aborted||ke!==ae||(_e(be()),he(r,w))}).catch(be=>{o.aborted||ke!==ae||(X(),console.error("LizOS app load failed",r,be),d.toast(`${r.toUpperCase()} · LOAD FAILED`,"accent"))});return}const U=g,j=p.get(U),ie=w?.pushHistory!==!1;if(S&&(S=!1,q()),ie&&U!==r){const ae=h[h.length-1];(!ae||ae.app!==U||ae.subLaunch!==z)&&(h.push({app:U,subLaunch:z}),h.length>24&&h.shift())}if(U!==r){j?.onDeactivate?.();const ae=a.get(U);ae&&(ae.dataset.active="false")}g=r,z=r==="term"?void 0:w?.subLaunch,e.screenEl.dataset.hhMode=r;const ge=a.get(r);ge&&(ge.dataset.active="true"),D.setForeground(r),xe(),H.onActivate?.(w?.subLaunch),d.emit("app:open",{app:r,prevApp:U,subLaunch:w?.subLaunch}),U!==r&&Xe(),e.onStateChange?.({activeApp:g,drawerOpen:S})}function ze(){if(o.aborted||X())return;if(S){se(!1,!0),V(.6,"click");return}const r=h.pop();if(r&&p.has(r.app)&&r.app!==g){_("tick"),V(.6,"click"),he(r.app,{pushHistory:!1,subLaunch:r.subLaunch});return}if(g!=="home"&&p.has("home")){_("tick"),V(.65,"click"),he("home",{pushHistory:!1});return}_("microTick")}return e.screenEl.dataset.hhMode=g,a.forEach((r,w)=>{r.dataset.active=String(w===g)}),D.setForeground(g),ee(),q(),xe(),p.get(g)?.onActivate?.(z),i&&W.play(!1),{host:Ke,getActiveApp(){return g},getActiveController(){return p.get(g)},openApp:he,goBack:ze,handleDpad(r){if(o.aborted)return;if(W.isPlaying()){W.skip();return}if(S){const U=Ne();if(r==="left"){se(!1,!0),V(.6,"click");return}if(r==="right"){const ie=U[L];ie&&(_("latch"),V(.85,"latch"),he(ie.id,{pushHistory:!0}));return}const j=r==="up"?-1:1;U.length>0&&(L=(L+j+U.length)%U.length,q(),_("tick"),V(.45,"tick"));return}!(p.get(g)?.onDpad?.(r)??!1)&&r==="left"&&ze()},handleDpadHold(r,w){o.aborted||S||W.isPlaying()||p.get(g)?.onDpadHold?.(r,w)},handleConfirm(){if(!o.aborted){if(W.isPlaying()){W.skip();return}if(S){const r=Ne()[L];r&&(_("latch"),V(.85,"latch"),he(r.id,{pushHistory:!0}));return}p.get(g)?.onConfirm?.()}},handleBack(){if(o.aborted||X())return;if(W.isPlaying()){W.skip();return}if(S){se(!1,!0),V(.6,"click");return}(p.get(g)?.onBack?.()??!1)||ze()},handleKeyDown(r){if(o.aborted)return!1;if(W.isPlaying())return r.preventDefault(),r.stopPropagation(),W.skip(),!0;const w=r.target;return w&&(w.tagName==="INPUT"||w.tagName==="TEXTAREA")?!1:!S&&(p.get(g)?.onKeyDown?.(r)??!1)?!0:r.key==="ArrowUp"?(r.preventDefault(),this.handleDpad("up"),!0):r.key==="ArrowDown"?(r.preventDefault(),this.handleDpad("down"),!0):r.key==="ArrowLeft"?(r.preventDefault(),this.handleDpad("left"),!0):r.key==="ArrowRight"?(r.preventDefault(),this.handleDpad("right"),!0):r.key==="Enter"||r.key===" "?w?.tagName==="BUTTON"||w?.tagName==="A"?!1:(r.preventDefault(),this.handleConfirm(),!0):r.key==="Escape"?(r.preventDefault(),this.handleBack(),!0):r.key==="t"||r.key==="T"?(r.preventDefault(),S&&se(!1,!1),g==="term"?ze():(_("tick"),V(.8,"click"),he("term",{pushHistory:!0})),!0):r.key==="m"||r.key==="M"?(r.preventDefault(),V(.8,"click"),se(!S,!0),!0):!1},handleKeyUp(r){o.aborted||S||p.get(g)?.onKeyUp?.(r)},getOsd(r,w=""){return S?r==="up"||r==="down"?"NAV ↑↓ · 选择应用模块":r==="right"||r==="exec"?"ENT · 启动选中应用":r==="left"||r==="return"||r==="menu"?"BACK · 关闭应用抽屉":w:p.get(g)?.getOsd?.(r)??w},showOsd:fe,toggleDrawer(r){if(W.isPlaying()){W.skip();return}se(r??!S,!0)},isDrawerOpen(){return S},destroy:s}}const ro={archive:()=>Pe(()=>import("./archive.B1oWFvSn.js"),__vite__mapDeps([0,1,2,3,4,5,6])).then(e=>e.createArchiveApp),stats:()=>Pe(()=>import("./stats.C9uAYchu.js"),__vite__mapDeps([7,1,2,3,4,5,6])).then(e=>e.createStatsApp),term:()=>Pe(()=>import("./term.DNCLPj42.js"),__vite__mapDeps([8,1,2,3,4,5,6])).then(e=>e.createTermApp),pet:()=>Pe(()=>import("./pet.DCtCodkx.js"),__vite__mapDeps([9,1,2,3,4])).then(e=>e.createPetApp),arcade:()=>Pe(()=>import("./arcade.DHtuhhWl.js"),__vite__mapDeps([10,4,1,2,3,5,6])).then(e=>e.createArcadeApp),sys:()=>Pe(()=>import("./sys.CYZSo2Iv.js"),__vite__mapDeps([11,1,2,3,4])).then(e=>e.createSysApp)};let ct=null,vt=null;function dn(){const e=document.getElementById("island-console-hub");if(!e||e===vt)return;const o=e.querySelector("[data-hh-screen]"),n=e.querySelector("[data-lizos-viewport]");if(!o||!n)return;ct?.(),vt=e;const s=new AbortController,{signal:t}=s;let m=null;try{e.dataset.hhPayload&&(m=JSON.parse(e.dataset.hhPayload))}catch{}const p=e.querySelector('[data-ambient-canvas="hub"]'),a=e.querySelector("[data-hero-tilt-stage]"),h=e.querySelector("[data-hh-chassis]"),g=e.querySelector("[data-hh-scanlines]"),z=e.querySelector("[data-lizos-mode]"),S=e.querySelector("[data-lizos-daemon-gh]"),L=e.querySelector("[data-lizos-boot]"),C=e.querySelector("[data-lizos-clock]"),O=e.querySelector("[data-lizos-app-menu]"),b=e.querySelector("[data-lizos-toast]"),A=e.querySelector("[data-lizos-dock-osd]"),T=[...e.querySelectorAll("[data-hh-btn]")],x=e.querySelector("[data-hh-jog]"),i=e.querySelector("[data-hh-jog-rotor]"),y=e.querySelector("[data-hh-screen-placeholder]"),u=e.querySelector("[data-hh-zoom-toggle]"),f=e.querySelector("#hh-screen-zoom-modal"),d=f?.querySelector("[data-hh-zoom-shell]")??null,l=f?.querySelector("[data-hh-zoom-mount]")??null,v=f?.querySelector("[data-hh-zoom-scale]")??null,F=f?.querySelector("[data-hh-zoom-close]")??null,D=f?[...f.querySelectorAll("[data-zoom-btn]")]:[];f&&f.parentElement!==document.body&&document.body.appendChild(f);const B=p?pn(p,{variant:"hub",pointerTarget:e}):()=>{},N=en();let Z=null,ee=null,de=null,re=null,W=0,Le=null;const Ye=()=>{O&&(O.inert=O.dataset.open!=="true")};O&&(Ye(),typeof MutationObserver<"u"&&(Le=new MutationObserver(Ye),Le.observe(O,{attributes:!0,attributeFilter:["data-open"]}))),h&&(h.addEventListener("focusin",()=>{h.dataset.hhEngaged="true"},{signal:t}),h.addEventListener("focusout",c=>{const E=c.relatedTarget;E instanceof Node&&h.contains(E)||(h.dataset.hhEngaged="false")},{signal:t}));let Ve=!1;try{Ve=window.sessionStorage.getItem("lizos-boot-played")==="1"}catch{}De()||(h&&(h.dataset.hhPoweron="on",de=window.setTimeout(()=>{de=null,!t.aborted&&h&&delete h.dataset.hhPoweron},900)),Ve&&(o.dataset.crtWake="on",ee=window.setTimeout(()=>{ee=null,t.aborted||delete o.dataset.crtWake},460)));const Q=(c,E,P)=>Math.max(E,Math.min(P,c)),$e=!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches);let ue=null,fe=null,me=null,He=0,Ee=null,ye=!1;if(a&&h&&!De()){const c=()=>{const I=ue?.getValue()??0,Y=fe?.getValue()??0,k=me?.getValue()??0,M=Q(I/28,-1,1),R=Q(Y/28,-1,1),ce=Q(k/22,-.2,1),ne=Math.max(0,ce),oe=Math.max(Math.abs(M),Math.abs(R),ne),qe=Q(He*.32+R,-1,1),Te=Math.max(oe,Math.abs(He)*.35);h.style.setProperty("--hh-rx",`${I.toFixed(3)}deg`),h.style.setProperty("--hh-ry",`${Y.toFixed(3)}deg`),h.style.setProperty("--hh-tz",`${k.toFixed(2)}px`),h.style.setProperty("--hh-rx-n",M.toFixed(4)),h.style.setProperty("--hh-ry-n",R.toFixed(4)),h.style.setProperty("--hh-tilt-mag",oe.toFixed(4)),h.style.setProperty("--hh-sheen-x",qe.toFixed(4)),h.style.setProperty("--hh-sheen-o",Te.toFixed(4)),a.style.setProperty("--hh-shadow-x",`${(6-R*16).toFixed(2)}px`),a.style.setProperty("--hh-shadow-y",`${(ne*10).toFixed(2)}px`),a.style.setProperty("--hh-shadow-sx",(1+ne*.14-Math.abs(R)*.05).toFixed(4)),a.style.setProperty("--hh-shadow-sy",(1+ne*.22).toFixed(4)),a.style.setProperty("--hh-shadow-o",Q(1-ne*.34-Math.abs(M)*.14,.45,1).toFixed(4)),a.style.setProperty("--hh-lift-n",ne.toFixed(4))},E={value:0,stiffness:150,damping:26,mass:1.35,precision:.01,onUpdate:c};ue=new yt(E),fe=new yt(E),me=new yt({value:0,stiffness:160,damping:25,mass:1.3,precision:.02,onUpdate:c}),a.__hhPoseMoving=()=>!!(ue?.isMoving()||fe?.isMoving()||me?.isMoving()),c();let P=0,G=0,$=[];const J=(I,Y,k)=>{$.push({t:I,rx:Y,ry:k});const M=I-80;for(;$.length>2&&$[0].t<M;)$.shift()},te=()=>{if($.length<2)return{vx:0,vy:0};const I=$[0],Y=$[$.length-1],k=(Y.t-I.t)/1e3;return k<=.005?{vx:0,vy:0}:{vx:(Y.rx-I.rx)/k,vy:(Y.ry-I.ry)/k}};if(!$e){let I=0;const Y=()=>{W=0,He=I,c()};a.addEventListener("pointermove",k=>{if(Ee!==null)return;const M=a.getBoundingClientRect();M.width<=0||(I=Q(((k.clientX-M.left)/M.width-.5)*2,-1,1),W||(W=window.requestAnimationFrame(Y)))},{passive:!0,signal:t}),a.addEventListener("pointerleave",()=>{Ee===null&&(I=0,W||(W=window.requestAnimationFrame(Y)))},{passive:!0,signal:t})}const le=[...T],pe=()=>{ye||(ue?.setTarget(0),fe?.setTarget(0),me?.setTarget(0))};le.forEach(I=>{I.addEventListener("pointerdown",Y=>{if(Y.button!==0||ye)return;const k=h.getBoundingClientRect(),M=I.getBoundingClientRect();if(k.width<=0||k.height<=0)return;const R=((M.left+M.width/2-k.left)/k.width-.5)*2,ce=((M.top+M.height/2-k.top)/k.height-.5)*2;fe?.setTarget(Q(R*2.2,-2.4,2.4)),ue?.setTarget(Q(-ce*2,-2.2,2.2)),me?.setTarget(-3)},{passive:!0,signal:t}),I.addEventListener("pointerup",pe,{passive:!0,signal:t}),I.addEventListener("pointercancel",pe,{passive:!0,signal:t}),I.addEventListener("pointerleave",pe,{passive:!0,signal:t})}),h.addEventListener("pointerdown",I=>{if(!(I.button!==0||Ee!==null||I.target?.closest("button, [data-hh-jog], [data-hh-screen], a, input"))){Ee=I.pointerId,P=I.clientX,G=I.clientY,ye=!1,$=[];try{h.setPointerCapture(I.pointerId)}catch{}}},{signal:t}),h.addEventListener("pointermove",I=>{if(I.pointerId!==Ee)return;const Y=I.clientX-P,k=I.clientY-G;if(!ye){if(Math.hypot(Y,k)<4)return;ye=!0,a.dataset.dragging="true",me?.setTarget(22),J(performance.now(),ue?.getValue()??0,fe?.getValue()??0)}const M=Q(Y*.22,-16,16),R=$e?0:Q(-k*.14,-10,10);fe?.setTarget(M),ue?.setTarget(R),J(performance.now(),R,M)},{passive:!0,signal:t});const Ce=I=>{if(I.pointerId!==Ee)return;const Y=ye;Ee=null,ye=!1,delete a.dataset.dragging;try{h.hasPointerCapture(I.pointerId)&&h.releasePointerCapture(I.pointerId)}catch{}if(!Y)return;const{vx:k,vy:M}=te();$=[],me?.setTarget(0),ue?.setTarget(0,Q(k*.02,-40,40)),fe?.setTarget(0,Q(M*.02,-60,60))};h.addEventListener("pointerup",Ce,{signal:t}),h.addEventListener("pointercancel",Ce,{signal:t}),h.addEventListener("lostpointercapture",Ce,{signal:t})}const Ke=c=>{Ie(!0);try{$t(c)}catch{window.location.href=c}};let Ie=()=>{};const _e=c=>{window.dispatchEvent(new CustomEvent("field07:go-slide",{detail:{index:c}}))},Ne=()=>{window.dispatchEvent(new CustomEvent("field07:open-boot"))},q=no({screenEl:o,viewportEl:n,apps:[wn()],async loadApp(c){return await ro[c]()},payload:m,initialApp:"home",chassisEl:h,modeLabelEl:z,clockEl:C,bootEl:L,daemonGhEl:S,dockOsdEl:A,toastEl:b,appMenuEl:O,scanlinesEl:g,navigate:Ke,scrollToSlide:_e,openBootDeck:Ne,syncRightWingChannel:()=>{},tape:{getState:()=>N.getState(),getMeterLevels:()=>N.getMeterLevels(),toggle:()=>N.toggle(),prev:()=>N.prev(),next:()=>N.next(),subscribe:c=>N.subscribe(c)}}),xe=c=>{e.querySelectorAll("[data-hh-legend]").forEach(E=>{E.dataset.hot=String(!!(c&&E.dataset.hhLegend===c))})},ke=c=>{if(!c)return;const E=[...e.querySelectorAll(`[data-hh-legend="${c}"]`)];E.length&&(Z!==null&&window.clearTimeout(Z),E.forEach(P=>{P.dataset.pressed="true"}),Z=window.setTimeout(()=>{Z=null,t.aborted||E.forEach(P=>{delete P.dataset.pressed})},170))};let X=!1,se=null,Xe="";const he=()=>{if(!X||!l)return;const c=300,E=240,P=Math.min(window.innerWidth*.84,700),G=Math.min(window.innerHeight*.64,552),$=Q(Math.min(P/c,G/E),1.05,2.3);l.style.width=`${Math.round(c*$)}px`,l.style.height=`${Math.round(E*$)}px`,o.style.setProperty("--hh-zoom-scale",$.toFixed(3)),v&&(v.textContent=`${$.toFixed(1)}×`)},ze=c=>{c==="up"||c==="down"||c==="left"||c==="right"?q.handleDpad(c):c==="return"?q.handleBack():c==="exec"?q.handleConfirm():c==="focus-term"?(V(.85,"click"),q.isDrawerOpen()&&q.toggleDrawer(!1),q.getActiveApp()==="term"?(_("tick"),q.goBack()):(_("tick"),q.openApp("term",{pushHistory:!0}))):c==="menu"&&(V(.85,"click"),q.toggleDrawer())},r=()=>{if(X||!f||!l||!h)return;const c=document.activeElement;se=c instanceof HTMLElement?c:null,Xe=document.documentElement.style.overflow,y&&(y.hidden=!1),l.appendChild(o),o.dataset.zoomed="true",X=!0,he(),u?.setAttribute("aria-expanded","true"),u?.setAttribute("aria-label","退出放大"),u?.setAttribute("title","退出放大 (ESC)"),f.hidden=!1,f.dataset.open="true",document.documentElement.style.overflow="hidden",_("click"),V(.8,"click"),(F??d)?.focus({preventScroll:!0}),window.dispatchEvent(new Event("resize"))},w=(c=!1)=>{!X||!f||!h||(X=!1,delete o.dataset.zoomed,o.style.removeProperty("--hh-zoom-scale"),y&&y.parentElement===h?(h.insertBefore(o,y),y.hidden=!0):h.appendChild(o),l&&(l.style.removeProperty("width"),l.style.removeProperty("height")),f.dataset.open="false",f.hidden=!0,document.documentElement.style.overflow=Xe,u?.setAttribute("aria-expanded","false"),u?.setAttribute("aria-label","放大掌机屏幕"),u?.setAttribute("title","放大屏幕 (ESC 退出)"),c||(_("tick"),(se&&se.isConnected?se:h).focus({preventScroll:!0})),se=null,window.dispatchEvent(new Event("resize")))};Ie=w,u?.addEventListener("click",c=>{c.stopPropagation(),X?w():r()},{signal:t}),F?.addEventListener("click",()=>w(),{signal:t}),f?.addEventListener("click",c=>{c.target===f&&w()},{signal:t}),D.forEach(c=>{const E=c.dataset.zoomBtn||"";if(E==="left"||E==="right"){let P=!1;const G=()=>{P&&(P=!1,q.handleDpadHold(E,!1))};c.addEventListener("pointerdown",$=>{$.button===0&&(P=!0,q.handleDpadHold(E,!0))},{signal:t}),c.addEventListener("pointerup",G,{signal:t}),c.addEventListener("pointercancel",G,{signal:t}),c.addEventListener("pointerleave",G,{signal:t})}c.addEventListener("click",P=>{ze(E),P.detail>0&&(c.blur(),d?.focus({preventScroll:!0}))},{signal:t})}),window.addEventListener("keydown",c=>{if(X){if(c.key==="Escape")c.preventDefault(),c.stopPropagation(),w();else if(c.key==="Tab"&&f){const E=Array.from(f.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(te=>te.offsetParent!==null&&!te.closest("[hidden]"));if(E.length===0){c.preventDefault(),d?.focus({preventScroll:!0});return}const P=E[0],G=E[E.length-1],$=document.activeElement,J=$?E.indexOf($):-1;J===-1?(c.preventDefault(),(c.shiftKey?G:P).focus({preventScroll:!0})):c.shiftKey&&J===0?(c.preventDefault(),G.focus({preventScroll:!0})):!c.shiftKey&&J===E.length-1&&(c.preventDefault(),P.focus({preventScroll:!0}))}}},{capture:!0,signal:t}),document.addEventListener("focusin",c=>{!X||!f||c.target instanceof Node&&!f.contains(c.target)&&(F??d)?.focus({preventScroll:!0})},{signal:t}),f?.addEventListener("keydown",c=>{if(!X)return;const E=c.target;E&&(E.tagName==="INPUT"||E.tagName==="TEXTAREA")||q.handleKeyDown(c)},{signal:t}),f?.addEventListener("keyup",c=>{if(!X)return;const E=c.target;E&&(E.tagName==="INPUT"||E.tagName==="TEXTAREA")||q.handleKeyUp(c)},{signal:t}),window.addEventListener("resize",()=>{X&&he()},{passive:!0,signal:t}),T.forEach(c=>{const E=c.dataset.hhBtn||"",P=c.dataset.hhOsd||"",G=c.dataset.hhGroup||null;if(P){const $=()=>{const te=q.getOsd(E,P);q.showOsd(te||null),xe(te?G:null)},J=()=>{q.showOsd(null),xe(null)};c.addEventListener("pointerenter",$,{signal:t}),c.addEventListener("pointerleave",J,{signal:t}),c.addEventListener("focus",$,{signal:t}),c.addEventListener("blur",J,{signal:t})}if(E==="left"||E==="right"){let $=!1;const J=()=>{$&&($=!1,q.handleDpadHold(E,!1))};c.addEventListener("pointerdown",te=>{te.button===0&&($=!0,q.handleDpadHold(E,!0))},{signal:t}),c.addEventListener("pointerup",J,{signal:t}),c.addEventListener("pointercancel",J,{signal:t}),c.addEventListener("pointerleave",J,{signal:t})}c.addEventListener("click",$=>{ke(G),ze(E),$.detail>0&&(q.showOsd(null),xe(null),c.blur(),h?.focus({preventScroll:!0}))},{signal:t})}),h?.addEventListener("keydown",c=>{const E=c.target;E&&(E.tagName==="INPUT"||E.tagName==="TEXTAREA")||E?.closest("[data-hh-jog]")||q.handleKeyDown(c)},{signal:t}),h?.addEventListener("keyup",c=>{const E=c.target;E&&(E.tagName==="INPUT"||E.tagName==="TEXTAREA")||E?.closest("[data-hh-jog]")||q.handleKeyUp(c)},{signal:t});let H=0,U=!1,j=0,ie=null,ge=0;const ae=78,be=c=>{H=c,i&&(i.style.transform=`rotate(${c.toFixed(1)}deg)`)};let Ct="",Dt=-1;const dt=c=>{const E=Math.max(0,Math.min(1,c.progress)),P=Math.round(E*100),G=String(c.playing);G!==Ct&&(Ct=G,o.dataset.playing=G,x&&(x.dataset.playing=G)),P!==Dt&&(Dt=P,x&&x.setAttribute("aria-valuenow",String(P)))},Je=()=>{ie!==null&&(window.cancelAnimationFrame(ie),ie=null),ge=0,i&&delete i.dataset.spinning},Ft=c=>{if(t.aborted||document.hidden){Je();return}const E=ge>0?Math.min(.05,Math.max(.001,(c-ge)/1e3)):1/60;ge=c;const P=N.getState();dt(P),!De()&&!U?(P.playing?j+=(ae-j)*Math.min(1,E*8.5):(j*=Math.exp(-E*4.8),Math.abs(j)<.8&&(j=0)),j>.1?(i&&(i.dataset.spinning="true"),be((H+j*E)%36e4)):!P.playing&&i&&delete i.dataset.spinning):i&&delete i.dataset.spinning,P.playing||Math.abs(j)>.8?ie=window.requestAnimationFrame(Ft):Je()},ut=()=>{ie===null&&!document.hidden&&(ge=0,ie=window.requestAnimationFrame(Ft))};dt(N.getState()),N.getState().playing&&ut();const un=N.subscribe(c=>{t.aborted||(dt(c),(c.playing||Math.abs(j)>.8)&&ut())});if(x&&i){const c=x.dataset.hhOsd||"REEL · 单击播放/暂停 · 旋转搓带调进度",E=()=>{q.showOsd(c),xe("jog")},P=()=>{q.showOsd(null),xe(null)};x.addEventListener("pointerenter",E,{signal:t}),x.addEventListener("pointerleave",P,{signal:t}),x.addEventListener("focus",E,{signal:t}),x.addEventListener("blur",P,{signal:t});let G=0,$=0,J=0,te=!1,le=0,pe=null;const Ce=k=>{const M=x.getBoundingClientRect(),R=M.left+M.width/2,ce=M.top+M.height/2;return Math.atan2(k.clientY-ce,k.clientX-R)*180/Math.PI};x.addEventListener("pointerdown",k=>{if(!(k.button!==0||U)){U=!0,pe=k.pointerId,te=!1,$=k.clientX,J=k.clientY,G=Ce(k),le=0,i.dataset.dragging="true";try{x.setPointerCapture(k.pointerId)}catch{}}},{signal:t}),x.addEventListener("pointermove",k=>{if(!U||pe!==null&&k.pointerId!==pe)return;Math.hypot(k.clientX-$,k.clientY-J)>4&&(te=!0);const M=Ce(k);let R=M-G;R>180&&(R-=360),R<-180&&(R+=360),G=M,be(H+R),le+=R,N.scrubByDeltaSec(R/360*24),Math.abs(le)>=18&&(_("microTick"),V(.4,"tick"),le=0)},{signal:t});const I=k=>{if(!(!U||pe!==null&&k.pointerId!==pe)){U=!1,pe=null,delete i.dataset.dragging;try{x.hasPointerCapture(k.pointerId)&&x.releasePointerCapture(k.pointerId)}catch{}k.type==="pointerup"&&!te&&(N.toggle(),_("click"),ke("jog"),V(.8,"latch")),document.activeElement===x&&x.blur()}};x.addEventListener("pointerup",I,{signal:t}),x.addEventListener("pointercancel",I,{signal:t}),x.addEventListener("lostpointercapture",I,{signal:t});let Y=0;x.addEventListener("wheel",k=>{if(Math.abs(k.deltaY)<4)return;k.preventDefault(),k.stopPropagation();const M=Date.now();if(M-Y<70)return;Y=M;const R=k.deltaY>=0?1:-1;N.scrubByDeltaSec(R*3),be(H+R*18),_("microTick"),V(.35,"tick")},{passive:!1,signal:t}),x.addEventListener("keydown",k=>{k.key==="ArrowRight"||k.key==="ArrowUp"?(k.preventDefault(),N.scrubByDeltaSec(5),be(H+20),_("microTick")):k.key==="ArrowLeft"||k.key==="ArrowDown"?(k.preventDefault(),N.scrubByDeltaSec(-5),be(H-20),_("microTick")):(k.key==="Enter"||k.key===" ")&&(k.preventDefault(),N.toggle(),_("click"),ke("jog"),V(.8,"latch"))},{signal:t})}const It=e.querySelector("[data-hero-copy-rss]"),Ze=e.querySelector("[data-hero-copy-rss-label]");It?.addEventListener("click",async()=>{const c=It.dataset.rssUrl||`${window.location.origin}/rss.xml`,E=await mn(c);if(!t.aborted){if(!E){$t("/subscribe");return}_("click"),Ze&&(Ze.textContent="已复制 ✓"),re!==null&&window.clearTimeout(re),re=window.setTimeout(()=>{re=null,!t.aborted&&Ze&&(Ze.textContent="复制 RSS")},1800)}},{signal:t}),e.querySelector("[data-hub-scroll-down]")?.addEventListener("click",()=>{_("tick"),_e(1)},{signal:t}),document.addEventListener("visibilitychange",()=>{document.hidden?Je():!t.aborted&&(N.getState().playing||Math.abs(j)>.8)&&ut()},{signal:t});const Me=e.querySelector("[data-hero-dot-bio]"),Qe=e.querySelector("[data-dot-l1-a]"),ft=e.querySelector("[data-dot-l1-name]"),ht=e.querySelector("[data-dot-l1-b]"),et=e.querySelector("[data-dot-l2-a]"),pt=e.querySelector("[data-dot-l2-spark]"),mt=e.querySelector("[data-dot-l2-b]"),gt=e.querySelector("[data-dot-l2-tail]"),tt=e.querySelector("[data-dot-star]"),Oe=e.querySelector("[data-dot-pill]"),Be=e.querySelector("[data-dot-caret-1]"),Re=e.querySelector("[data-dot-caret-2]"),Fe=e.querySelector("[data-dot-caret-end]"),nt=Oe?Array.from(Oe.querySelectorAll("[data-oled-glyph]")):[];let we=null,Ue=[],Nt=!1,ot=!1,je=null;const Ot=()=>{for(;Ue.length>0;){const c=Ue.pop();c!==void 0&&window.clearTimeout(c)}},Rt=()=>{we!==null&&(window.clearTimeout(we),we=null),Ot(),je=null};if(Me&&Qe&&ft&&ht&&et&&pt&&mt&&gt&&tt&&Oe&&Be&&Re&&Fe){const c=Me.dataset.l1A||"",E=Me.dataset.l1Name||"",P=Me.dataset.l1B||"",G=Me.dataset.l2A||"",$=Me.dataset.l2Spark||"",J=Me.dataset.l2B||"",te=Me.dataset.l2Tail||"",le=(M,R)=>{we!==null&&(window.clearTimeout(we),we=null),je=M,we=window.setTimeout(()=>{if(we=null,je=null,!t.aborted){if(document.hidden){ot=!0,je=M;return}M()}},R)},pe=(M,R)=>{const ce=window.setTimeout(()=>{Ue=Ue.filter(ne=>ne!==ce),!t.aborted&&M()},R);Ue.push(ce)},Ce=()=>{nt.forEach(M=>{M.querySelectorAll(".hero-ai-dot").forEach(R=>{R.classList.remove("is-lit","is-peak")})})},I=()=>{if(Ot(),tt.offsetWidth,tt.classList.add("is-on"),Oe.classList.add("is-on"),nt.length===0){Fe.hidden=!1,Fe.classList.add("is-on");return}nt.forEach((M,R)=>{const ce=Array.from(M.querySelectorAll(".hero-ai-dot")),ne=75+R*52;pe(()=>{ce.forEach(oe=>oe.classList.add("is-peak"))},ne),pe(()=>{ce.forEach(oe=>{oe.classList.remove("is-peak"),oe.classList.add("is-lit")}),R===nt.length-1&&(Fe.hidden=!1,Fe.classList.add("is-on"))},ne+60)})},Y=(M,R,ce)=>{let ne=0,oe=0;const qe=()=>{if(t.aborted)return;const Te=M[ne];if(!Te){ce();return}if(oe===0&&Te.el.after(R),oe<Te.text.length){const fn=Te.text[oe];oe+=1,Te.el.textContent=Te.text.slice(0,oe);const Pt=Te.baseMs??24,hn=fn===" "?Math.max(16,Pt-6):Pt+oe%3*7;le(qe,hn)}else ne+=1,oe=0,ne<M.length?le(qe,18):ce()};qe()},k=()=>{t.aborted||(Rt(),Nt=!0,Qe.textContent="",ft.textContent="",ht.textContent="",et.textContent="",pt.textContent="",mt.textContent="",gt.textContent="",tt.classList.remove("is-on"),Oe.classList.remove("is-on"),Fe.classList.remove("is-on"),Fe.hidden=!0,Ce(),Re.hidden=!0,Be.hidden=!1,Qe.after(Be),le(()=>{Y([{el:Qe,text:c},{el:ft,text:E},{el:ht,text:P}],Be,()=>{le(()=>{Be.hidden=!0,Re.hidden=!1,et.after(Re),Y([{el:et,text:G},{el:pt,text:$},{el:mt,text:J},{el:gt,text:te}],Re,()=>{Re.hidden=!0,I()})},150)})},90))};if(Oe.addEventListener("click",()=>{De()||k()},{signal:t}),!De()){const M=document.getElementById("boot-deck-overlay");M&&!M.classList.contains("hidden")?window.addEventListener("field07:boot-entered",()=>le(k,120),{once:!0,signal:t}):le(k,140),document.addEventListener("visibilitychange",()=>{if(document.hidden)we!==null&&(window.clearTimeout(we),we=null,ot=!0);else if(ot&&!t.aborted){ot=!1;const R=je;R?le(R,100):Nt||k()}},{signal:t})}}ct=()=>{Rt(),w(!0),f&&f.parentElement===document.body&&f.remove(),Le?.disconnect(),Le=null,q.destroy(),Je(),un(),B(),W&&(window.cancelAnimationFrame(W),W=0),de!==null&&(window.clearTimeout(de),de=null),h&&delete h.dataset.hhPoweron,ue?.stop(),fe?.stop(),me?.stop(),ue=null,fe=null,me=null,re!==null&&(window.clearTimeout(re),re=null),a&&(delete a.dataset.dragging,delete a.__hhPoseMoving),ee!==null&&(window.clearTimeout(ee),ee=null),Z!==null&&(window.clearTimeout(Z),Z=null),s.abort(),vt=null}}document.addEventListener("astro:page-load",dn);document.addEventListener("astro:before-swap",()=>{ct?.(),ct=null});document.readyState!=="loading"&&dn();export{qn as A,jn as M,Un as T,Pe as _,Ae as e,Mt as i,Wn as r};
