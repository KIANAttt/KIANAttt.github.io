const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["_astro/archive.CjBh6x9Z.js","_astro/tape-player.Clm5G_Gk.js","_astro/site.2oQ2yeHP.js","_astro/motion.CseWOWQ-.js","_astro/sound.CevPWB1g.js","_astro/router.2W7FzLmj.js","_astro/prose.Ceq7RY-R.js","_astro/stats.YFt1eWfm.js","_astro/term.Cbp8xahc.js","_astro/pet.DCtCodkx.js","_astro/arcade.DxBdPi9k.js","_astro/sys.CYZSo2Iv.js"])))=>i.map(i=>d[i]);
import{n as Ot}from"./router.2W7FzLmj.js";import{e as V,a as Kt,F as Xt,g as Jt,m as dn}from"./tape-player.Clm5G_Gk.js";import{p as ze,S as yt}from"./motion.CseWOWQ-.js";import{p as H,g as Zt}from"./sound.CevPWB1g.js";import{c as un}from"./prose.Ceq7RY-R.js";import"./site.2oQ2yeHP.js";const fn="modulepreload",hn=function(e){return"/"+e},Rt={},Ne=function(o,n,r){let t=Promise.resolve();if(n&&n.length>0){let h=function(g){return Promise.all(g.map(z=>Promise.resolve(z).then(v=>({status:"fulfilled",value:v}),v=>({status:"rejected",reason:v}))))};document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),f=a?.nonce||a?.getAttribute("nonce");t=h(n.map(g=>{if(g=hn(g),g in Rt)return;Rt[g]=!0;const z=g.endsWith(".css"),v=z?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${g}"]${v}`))return;const L=document.createElement("link");if(L.rel=z?"stylesheet":fn,z||(L.as="script"),L.crossOrigin="",L.href=g,f&&L.setAttribute("nonce",f),document.head.appendChild(L),z)return new Promise((M,N)=>{L.addEventListener("load",M),L.addEventListener("error",()=>N(new Error(`Unable to preload CSS for ${g}`)))})}))}function m(h){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=h,window.dispatchEvent(a),!a.defaultPrevented)throw h}return t.then(h=>{for(const a of h||[])a.status==="rejected"&&m(a.reason);return o().catch(m)})},K=[{id:"archive",num:"01",label:"ARCHIVE",subtitle:"内容档案",defaultBadge:"04 CH"},{id:"stats",num:"02",label:"STATS",subtitle:"代码统计",defaultBadge:"1.8K"},{id:"term",num:"03",label:"TERM",subtitle:"交互终端",defaultBadge:"ZSH"},{id:"pet",num:"04",label:"PET",subtitle:"伴生核心",defaultBadge:"UNIT-07"},{id:"arcade",num:"05",label:"ARCADE",subtitle:"掌机街机",defaultBadge:"2 PLAY"},{id:"sys",num:"06",label:"SYS",subtitle:"硬件设置",defaultBadge:"TP-7"}];function ke(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Et(e,o=36){const n=Math.max(12,Math.round(o)),r=`width="${n}" height="${n}" viewBox="0 0 36 36" fill="none" aria-hidden="true"`;switch(e){case"archive":return`<svg ${r}>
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
      </svg>`}}const Pt="lizos-home-css";function pn(){if(typeof document>"u"||document.getElementById(Pt))return;const e=document.createElement("style");e.id=Pt,e.textContent=`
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
  `,document.head.appendChild(e)}function mn(){let e=null,o=null,n=0,r=!1,t=null,m=null,h=null,a=null,f=null,g=null,z=null,v=[];const L=[],M=()=>{t!==null&&(window.clearInterval(t),t=null)},N=()=>{if(!e)return;const c=K[n]??K[0];c&&e.bus.emit("home:focus",{appId:c.id,index:n})},b=()=>{!o||ze()||(m!==null&&(window.clearTimeout(m),m=null),delete o.dataset.waking,o.offsetWidth,o.dataset.waking="true",m=window.setTimeout(()=>{m=null,o&&delete o.dataset.waking},300))},A=()=>{if(!e)return;const c=K[n]??K[0];c&&(a&&(a.innerHTML=Et(c.id,56)),f&&(f.textContent=c.num),g&&(g.textContent=c.label),v.forEach((p,d)=>{const l=d===n;p.dataset.active=String(l),p.setAttribute("aria-selected",String(l))}))},T=()=>{if(!e)return;const c=K[n]??K[0];if(!c)return;const d=e.getHomeSummary()[c.id]||c.defaultBadge;z&&(z.textContent=d)},S=()=>{!r||!e||typeof window>"u"||t===null&&(t=window.setInterval(()=>{!r||!e||document.hidden||T()},600))},i=(c,p=!0)=>{if(K.length===0)return;n=(c%K.length+K.length)%K.length,A(),T(),p&&N()},y=c=>{if(!e||K.length===0)return;const p=(c%K.length+K.length)%K.length;i(p,!0);const d=K[p];H("latch"),V(.85,"latch"),e.openApp(d.id,{pushHistory:!0})};return{id:"home",mount(c,p){pn(),e=p,o=c,c.innerHTML="",c.className="lizos-app-view lizos-home",c.removeAttribute("style");const d=K[n]??K[0];c.innerHTML=`
        <div class="lizos-home-stage">
          <button
            type="button"
            class="lizos-home-hero"
            data-home-hero
            aria-label="Launch active module"
          >
            <span class="lizos-home-icon" data-home-icon>${d?Et(d.id,56):""}</span>
            <span class="lizos-home-heading">
              <span class="lizos-home-index" data-home-index>${ke(d?.num??"01")}</span>
              <span class="lizos-home-title" data-home-title>${ke(d?.label??"ARCHIVE")}</span>
            </span>
            <span class="lizos-home-telemetry" data-home-telemetry>
              <span class="lizos-home-telemetry-pip" aria-hidden="true"></span>
              <span data-home-telemetry-text>${ke(d?.defaultBadge??"04 CH")}</span>
            </span>
          </button>
        </div>
        <div class="lizos-home-rail" role="listbox" aria-label="Liz Folio 模块索引">
          ${K.map((l,w)=>`
              <button
                type="button"
                role="option"
                class="lizos-home-rail-item"
                data-lizos-home-rail="${w}"
                data-active="${w===n?"true":"false"}"
                aria-selected="${w===n?"true":"false"}"
                aria-label="${ke(l.num)} ${ke(l.label)}"
              >${ke(l.num)}</button>
            `).join("")}
        </div>
      `,h=c.querySelector("[data-home-hero]"),a=c.querySelector("[data-home-icon]"),f=c.querySelector("[data-home-index]"),g=c.querySelector("[data-home-title]"),z=c.querySelector("[data-home-telemetry-text]"),v=[...c.querySelectorAll("[data-lizos-home-rail]")],h?.addEventListener("click",()=>{y(n),e?.focusChassis()},{signal:p.signal}),v.forEach((l,w)=>{l.addEventListener("click",()=>{y(w),e?.focusChassis()},{signal:p.signal})}),L.push(p.stats.subscribe(()=>{r&&T()}),p.pet.subscribe(()=>{r&&T()}),p.vfs.subscribe(()=>{r&&T()}),p.bus.on("proc:change",()=>{r&&T()}),p.bus.on("arcade:score",()=>{r&&T()}),p.bus.on("home:select",({index:l,open:w})=>{w?y(l):(i(l,!0),H("tick"),V(.45,"tick"))}),p.bus.on("home:wake",()=>{b()})),document.addEventListener("visibilitychange",()=>{document.hidden?M():r&&(T(),S())},{signal:p.signal}),A(),T()},onActivate(){r=!0,e&&(e.setModeLabel("MAIN"),e.setDockHint("↑↓ RAIL · 1-6 JUMP · ● OPEN"),e.setSoftAction('<span class="text-[#E05320]">●</span> ENT'),A(),T(),N(),S())},onDeactivate(){r=!1,M()},onDpad(c){return c==="up"||c==="down"?(i(n+(c==="up"?-1:1),!0),H("tick"),V(.45,"tick"),!0):c==="right"?(y(n),!0):(c==="left"&&H("microTick"),!1)},onConfirm(){return y(n),!0},onBack(){return!1},onKeyDown(c){return c.key>="1"&&c.key<="6"?(c.preventDefault(),y(Number(c.key)-1),!0):!1},getOsd(c){return c==="up"||c==="down"?"NAV ↑↓ · 切换模块滚轮":c==="right"||c==="exec"?"ENT / → · 启动当前模块":c==="left"||c==="return"?"BACK · 当前已在主屏 MAIN":c==="focus-term"?"TERM · 一键进入 CLI 终端":c==="menu"?"APP · 打开 Liz Folio 应用抽屉":null},getBadgeText(){return"MAIN"},destroy(){for(r=!1,M(),m!==null&&(window.clearTimeout(m),m=null);L.length>0;)L.pop()?.();o&&(o.innerHTML=""),o=null,e=null,h=null,a=null,f=null,g=null,z=null,v=[]}}}const Qt="lizos-vfs-v2",xt="lizos-hi-tetris",St="lizos-hi-mario",gn=["archive","lab","arcade","notes","sys"],$t=new Set(["/lab","/arcade","/notes"]),yn=new Set(["/sys/pet.json","/sys/stats.json"]),bn={source:"local",handle:null,lens:"activity",events:1842,streak:44,activeDays:268,uptimeDays:0,publicRepos:4,totalStars:0,followers:0,recentCommits:0,languages:[{name:"TS",pct:48},{name:"RS",pct:22},{name:"MDX",pct:20},{name:"SH",pct:10}],repos:[],updatedAt:0},ve={name:"UNIT-07",level:1,xp:0,xpMax:100,energy:82,mood:"IDLE",sleeping:!1,feedCount:0,lastAction:"BOOT"},wn=["Liz Folio v3.0 VIRTUAL FILE SYSTEM","================================","/archive/             RO  Site frames, essays, field & exposure","/sys/stats.json       RW  Live code stats & GitHub telemetry snapshot","/arcade/scores.json   RW  High-score registry (tetris/mario)","/notes/               RW  User scratch notes","/sys/pet.json         RW  UNIT-07 persistent companion state","/sys/*                RO  Live hardware nodes (info/volume/theme/fx/uptime)","","TIP: Use ls, cd, cat, write, rm, ps, kill, stats, gh, reboot in TERM."].join(`
`);function rt(e){if(typeof window>"u")return 0;try{const o=window.localStorage.getItem(e),n=Number(o);return Number.isFinite(n)&&n>0?Math.floor(n):0}catch{return 0}}function Ht(e,o){if(!(typeof window>"u"))try{const n=Math.max(0,Math.floor(Number.isFinite(o)?o:0));window.localStorage.setItem(e,String(n))}catch{}}function vn(e){const o=Math.max(0,Math.floor(e)),n=Math.floor(o/3600),r=Math.floor(o%3600/60),t=o%60;return n>0?`${String(n).padStart(2,"0")}:${String(r).padStart(2,"0")}:${String(t).padStart(2,"0")}`:`${String(r).padStart(2,"0")}:${String(t).padStart(2,"0")}`}function me(e){let o=e.trim();if(!o||o==="~"||o==="/home/liz07")return"/";o.startsWith("~/")&&(o=`/${o.slice(2)}`),o.startsWith("/home/liz07/")&&(o=`/${o.slice(12)}`),o.startsWith("/")||(o=`/${o}`);const n=o.split("/"),r=[];for(const t of n)!t||t==="."||(t===".."?r.pop():r.push(t));return`/${r.join("/")}`}function _t(e){const o=e.lastIndexOf("/");return o<=0?"/":e.slice(0,o)}function nt(e){if(e==="/")return"/";const o=e.lastIndexOf("/");return o>=0?e.slice(o+1):e}function Bt(e,o){return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g,"-").replace(/^-+|-+$/g,"")||o}function En(e){const o=new Set(["/archive","/archive/selected","/archive/writing","/archive/field"]),n=new Map;(e?.frames&&e.frames.length>0?e.frames:e?[{code:e.selectedCode,title:e.selectedTitle,summary:e.selectedSummary,meta:e.selectedMeta,url:e.selectedUrl,kind:"6×6 FRAME"}]:[]).forEach((a,f)=>{const g=`/archive/selected/${Bt(a.code,`f0${f+1}`)}.txt`;n.set(g,[`CODE: ${a.code}`,`KIND: ${a.kind}`,`TITLE: ${a.title}`,`META: ${a.meta}`,`URL: ${a.url}`,"",a.summary].join(`
`))}),(e?.essays??[]).forEach((a,f)=>{const g=`/archive/writing/${Bt(a.code,`e0${f+1}`)}.txt`;n.set(g,[`CODE: ${a.code}`,`TITLE: ${a.title}`,`META: ${a.meta}`,`URL: ${a.url}`,...a.summary?["",a.summary]:[]].join(`
`))}),n.set("/archive/field/daily.txt",[`CODE: ${e?.dailyCode??"LOG. 06"}`,`DATE: ${e?.dailyFullDate??e?.dailyDate??"--"}`,`MOOD: ${e?.dailyMood??"CALM"}`,`TITLE: ${e?.dailyTitle??"Field Log"}`].join(`
`));const m=e?.labs&&e.labs.length>0?e.labs.map(a=>`[${a.code}] ${a.title}
${a.meta} · ${a.url}
${a.summary}`).join(`

`):"No lab entries mounted.";n.set("/archive/field/labs.txt",m);const h=e?.projects&&e.projects.length>0?e.projects.map(a=>`[${a.vol} · ${a.status}] ${a.title}
${a.tagline}
URL: ${a.url}`).join(`

`):`[${e?.projectVol??"VOL.01"} · ${e?.projectStatus??"ACTIVE"}] ${e?.projectTitle??"Project"}`;return n.set("/archive/field/projects.txt",h),n.set("/archive/exposure.json",JSON.stringify({coords:e?.coords??"32.06°N 118.80°E",focus:e?.focus??"OPTICS / DESIGN",...e?.exposure??{events:0,streak:0,activeDays:0,uptimeDays:0,records:0}},null,2)),{dirs:o,files:n}}function xn(){const e=Date.now(),o=new Map;return o.set("/sys/stats.json",{content:JSON.stringify(bn,null,2),mtime:e}),o.set("/sys/pet.json",{content:JSON.stringify(ve,null,2),mtime:e}),o.set("/notes/readme.txt",{content:wn,mtime:e}),o.set("/arcade/scores.json",{content:JSON.stringify({tetris:rt(xt),mario:rt(St)},null,2),mtime:e}),o}function Sn(){const e=xn();if(typeof window>"u")return{files:e,seeded:!1};try{const o=window.localStorage.getItem(Qt);if(!o)return{files:e,seeded:!0};const n=JSON.parse(o);if(n&&n.version===2&&n.files&&typeof n.files=="object"){const r=new Map;for(const[m,h]of Object.entries(n.files)){const a=me(m);h&&typeof h.content=="string"&&r.set(a,{content:h.content,mtime:typeof h.mtime=="number"?h.mtime:Date.now()})}let t=!1;for(const m of["/sys/stats.json","/sys/pet.json","/arcade/scores.json"])if(!r.has(m)){const h=e.get(m);h&&(r.set(m,h),t=!0)}return{files:r,seeded:t}}}catch{}return{files:e,seeded:!0}}function kn(e,o={}){const n=o.getBootTimeMs?.()??Date.now(),r=En(e),{files:t,seeded:m}=Sn(),h=new Set,a=()=>{if(!(typeof window>"u"))try{const d={};t.forEach((w,I)=>{d[I]=w});const l={version:2,files:d};window.localStorage.setItem(Qt,JSON.stringify(l))}catch{}};m&&a();const f=d=>{h.forEach(l=>{try{l(d)}catch{}})},g=()=>{const d=t.get("/arcade/scores.json");let l=rt(xt),w=rt(St);if(d)try{const D=JSON.parse(d.content);typeof D.tetris=="number"&&Number.isFinite(D.tetris)&&(l=Math.max(l,Math.floor(D.tetris))),typeof D.mario=="number"&&Number.isFinite(D.mario)&&(w=Math.max(w,Math.floor(D.mario)))}catch{}const I=JSON.stringify({tetris:l,mario:w},null,2);return(!d||d.content!==I)&&(t.set("/arcade/scores.json",{content:I,mtime:Date.now()}),a()),I},z=d=>{try{const l=JSON.parse(d);typeof l.tetris=="number"&&Number.isFinite(l.tetris)&&Ht(xt,l.tetris),typeof l.mario=="number"&&Number.isFinite(l.mario)&&Ht(St,l.mario)}catch{}},v=d=>{const l=o.getVolume?o.getVolume():Zt(),w=Math.round(l*100),I=o.getTheme?.()??(typeof document<"u"&&document.documentElement.classList.contains("dark")?"907X DARK":"TP-7 SILVER"),D=o.getFx?.()??Kt(),_=Xt.find(ee=>ee.id===D||ee.label===D)?.label??D.toUpperCase(),F=Math.max(0,Math.floor((Date.now()-n)/1e3));switch(d){case"/sys/info":return["OS: Liz Folio v2.0 (MICROKERNEL)","HOST: Liz Folio CNC HANDHELD",`CHASSIS: ${I}`,`COORDS: ${e?.coords??"32.06°N 118.80°E"}`,`FOCUS: ${e?.focus??"OPTICS / DESIGN"}`].join(`
`);case"/sys/volume":return w>0?`${w}% (ON)`:"0% (MUTE)";case"/sys/theme":return I;case"/sys/fx":return _;case"/sys/uptime":return`SESSION ${vn(F)}`;default:return null}},L=["/sys/info","/sys/volume","/sys/theme","/sys/fx","/sys/uptime"],M=d=>{if(yn.has(d))return!0;for(const l of $t)if(d.startsWith(`${l}/`))return!0;return!1},N=d=>{if(d==="/"||d==="/sys"||$t.has(d)||r.dirs.has(d))return!0;if(M(d)&&!t.has(d)){const l=`${d}/`;for(const w of t.keys())if(w.startsWith(l))return!0}return!1},b=(d,l)=>{const w=l.trim();if(!w)return me(d||"/");if(w==="~"||w.startsWith("~/")||w.startsWith("/"))return me(w);const I=me(d||"/");return me(I==="/"?`/${w}`:`${I}/${w}`)},A=d=>{const l=me(d);return l==="/arcade/scores.json"?g():r.files.has(l)?r.files.get(l)??null:t.has(l)?t.get(l)?.content??null:l.startsWith("/sys/")?v(l):null},T=d=>{const l=me(d);if(N(l)){const w=l==="/"||l==="/sys"||l.startsWith("/archive");return{name:nt(l),path:l,kind:"dir",readonly:w,size:0}}if(r.files.has(l)){const w=r.files.get(l)??"";return{name:nt(l),path:l,kind:"file",readonly:!0,size:w.length,mime:l.endsWith(".json")?"application/json":"text/plain"}}if(t.has(l)){const w=l==="/arcade/scores.json"?g():t.get(l).content,I=t.get(l);return{name:nt(l),path:l,kind:"file",readonly:!1,size:w.length,mime:l.endsWith(".json")?"application/json":"text/plain",mtime:I.mtime}}if(l.startsWith("/sys/")){const w=v(l);return w===null?null:{name:nt(l),path:l,kind:"file",readonly:!0,size:w.length,mime:"text/plain"}}return null},S=d=>{const l=me(d);if(l==="/")return gn.map(_=>T(`/${_}`)).filter(Boolean);const w=T(l);if(!w)return[];if(w.kind==="file")return[w];const I=new Map,D=_=>{if(I.has(_))return;const F=T(_);F&&I.set(_,F)};if(l==="/sys")L.forEach(D),t.has("/sys/stats.json")&&D("/sys/stats.json"),t.has("/sys/pet.json")&&D("/sys/pet.json");else if(l.startsWith("/archive")){for(const _ of r.dirs)_t(_)===l&&D(_);for(const _ of r.files.keys())_t(_)===l&&D(_)}else{const _=`${l}/`;for(const F of t.keys()){if(!F.startsWith(_))continue;const ee=F.slice(_.length),ne=ee.indexOf("/"),re=ne>=0?`${l}/${ee.slice(0,ne)}`:F;D(re)}}return[...I.values()].sort((_,F)=>_.kind!==F.kind?_.kind==="dir"?-1:1:_.name.localeCompare(F.name))},i=(d,l)=>{const w=me(d);return!M(w)||N(w)?!1:(t.set(w,{content:l,mtime:Date.now()}),w==="/arcade/scores.json"&&z(l),a(),f(w),!0)};return{resolve:b,stat:T,ls:S,read:A,write:i,append:(d,l)=>{const w=me(d);if(!M(w)||N(w))return!1;const I=t.get(w)?.content??"",D=I?`${I.endsWith(`
`)?I:`${I}
`}${l}`:l;return i(w,D)},rm:d=>{const l=me(d);return!M(l)||!t.has(l)?!1:(t.delete(l),a(),f(l),!0)},subscribe:d=>(h.add(d),()=>{h.delete(d)})}}const Ut="/sys/pet.json",Tn=new Set(["IDLE","HAPPY","GROOVE","SLEEP","FOCUSED"]),An=2e4,Ln=3e3;function jt(e){return 100+Math.max(0,e-1)*50}function qt(e){return Number.isFinite(e)?Math.min(100,Math.max(0,Math.round(e))):82}function zn(e,o,n){let r={name:ve.name,level:ve.level,xp:ve.xp,xpMax:ve.xpMax,energy:ve.energy,mood:ve.mood,sleeping:ve.sleeping,feedCount:ve.feedCount,lastAction:ve.lastAction};const t=e.read(Ut);if(t)try{const i=JSON.parse(t),y=typeof i.level=="number"&&Number.isFinite(i.level)&&i.level>=1?Math.floor(i.level):1,c=typeof i.xpMax=="number"&&Number.isFinite(i.xpMax)&&i.xpMax>=50?Math.floor(i.xpMax):jt(y),p=typeof i.xp=="number"&&Number.isFinite(i.xp)&&i.xp>=0?Math.floor(i.xp)%c:0,d=!!i.sleeping,l=d?"SLEEP":i.mood&&Tn.has(i.mood)?i.mood:"IDLE";r={name:typeof i.name=="string"&&i.name.trim()?i.name.trim():"UNIT-07",level:y,xp:p,xpMax:c,energy:typeof i.energy=="number"?qt(i.energy):82,mood:l,sleeping:d,feedCount:typeof i.feedCount=="number"&&Number.isFinite(i.feedCount)?Math.max(0,Math.floor(i.feedCount)):0,lastAction:typeof i.lastAction=="string"&&i.lastAction.trim()?i.lastAction.trim():"BOOT"}}catch{}let m=!1,h=null,a=null;const f=new Set,g=()=>{h!==null&&(window.clearTimeout(h),h=null)},z=()=>({...r}),v=()=>{e.write(Ut,JSON.stringify(r,null,2));const i=z();o.emit("pet:state",i),f.forEach(y=>{try{y(i)}catch{}})},L=()=>{typeof window>"u"||m||(g(),h=window.setTimeout(()=>{h=null,!(m||r.sleeping)&&r.mood!=="IDLE"&&(r.mood="IDLE",v())},Ln))},M=(i,y="XP")=>{if(m)return z();const c=Math.max(0,Math.floor(Number.isFinite(i)?i:0));r.xp+=c;let p=!1;for(;r.xp>=r.xpMax;)r.xp-=r.xpMax,r.level+=1,r.xpMax=jt(r.level),p=!0;return r.lastAction=y,v(),p&&o.toast(`UNIT-07 LVL ${r.level}`,"accent"),z()},N=()=>m?z():(r.sleeping=!1,r.energy=qt(r.energy+22),r.feedCount+=1,r.mood="HAPPY",L(),M(15,"FEED")),b=()=>m?z():(r.sleeping=!1,r.mood="HAPPY",L(),M(10,"PING")),A=()=>(m||(g(),r.sleeping=!r.sleeping,r.mood=r.sleeping?"SLEEP":"IDLE",r.lastAction=r.sleeping?"SLEEP":"WAKE",v()),z()),T=o.on("term:cmd",()=>{m||(r.sleeping||(r.mood="FOCUSED",L()),M(5,"TERM"))}),S=o.on("arcade:score",i=>{if(m)return;const y=i&&typeof i.points=="number"&&Number.isFinite(i.points)?i.points:0,c=Math.max(5,Math.floor(y/10));r.sleeping||(r.mood="GROOVE",L()),M(c,"ARCADE")});return typeof window<"u"&&(a=window.setInterval(()=>{if(m)return;const i=r.energy;r.sleeping?r.energy=Math.min(100,r.energy+2):r.energy=Math.max(10,r.energy-1),r.energy!==i&&v()},An)),{getState:z,feed:N,ping:b,toggleSleep:A,addXp:M,subscribe(i){return m?()=>{}:(f.add(i),i(z()),()=>{f.delete(i)})},destroy(){m||(m=!0,g(),a!==null&&(window.clearInterval(a),a=null),T(),S(),f.clear())}}}const Mn="/sys/stats.json",We="lizos-gh-user",it="lizos-gh-cache-v1",Cn=900*1e3,Dn=6e3,Fn=/^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/,Ge=["activity","languages","repos"],kt=[{name:"TS",pct:48},{name:"RS",pct:22},{name:"MDX",pct:20},{name:"SH",pct:10}],In=[118,134,152,128,166,149,138,174,162,189,214,198],bt=[{name:"Liz Folio // WEB",desc:"TP-7 × 907X modular console & archive",lang:"TS",stars:0,url:"/projects",status:"ACTIVE"},{name:"Liz Folio KERNEL",desc:"Deterministic VFS, bus & OLED apps",lang:"TS",stars:0,url:"/lab",status:"CORE"},{name:"AUDIO SYNTH",desc:"Zero-beep physical foley engine",lang:"TS",stars:0,url:"/lab",status:"ONLINE"},{name:"SIGNAL TOKENS",desc:"Anodized silver & matte obsidian CSS",lang:"MDX",stars:0,url:"/writing",status:"SPEC"}];function st(e){if(!e)return"";let o=e.trim();return o=o.replace(/^https?:\/\/(?:www\.)?github\.com\//i,""),o=o.replace(/^@+/,""),o=o.split(/[/?#]/)[0]?.trim()??"",o}function Tt(e){return Fn.test(e)}function Mt(e,o=!0){if(typeof e!="string"||/[\s\\]/.test(e))return!1;if(e.startsWith("/"))return o&&!e.startsWith("//");if(!/^https?:\/\/[^/]/i.test(e))return!1;try{const{protocol:n}=new URL(e);return n==="https:"||n==="http:"}catch{return!1}}function At(e){const o=e.trim();if(!o)return"CODE";const n=o.toUpperCase(),r={TYPESCRIPT:"TS",JAVASCRIPT:"JS",RUST:"RS",PYTHON:"PY",SHELL:"SH",BASH:"SH",ZSH:"SH","MDX / CSS":"MDX",MARKDOWN:"MD",ASTRO:"ASTRO",GO:"GO",GOLANG:"GO","C++":"CPP","C#":"CS",SVELTE:"SVELTE",HTML:"HTML",CSS:"CSS",SCSS:"SCSS",VUE:"VUE",LUA:"LUA",ZIG:"ZIG",SWIFT:"SWIFT",KOTLIN:"KT"};return r[n]?r[n]:n.length>6?n.slice(0,6):n}function Nn(e=24){const o=[],n=[{center:4.5,width:2.4,amp:.52},{center:12,width:2.6,amp:.56},{center:19.5,width:3.1,amp:.72}];for(let r=0;r<e;r++){let t=0;for(const a of n){const f=(r-a.center)/a.width;t+=a.amp*Math.exp(-.5*f*f)}const m=.24+.12*Math.sin(r/e*Math.PI*2-.5),h=[];for(let a=0;a<7;a++){const g=a===0||a===6?-.2:a===2||a===3?.08:.02,z=.12*Math.sin(r*.85+a*1.1)+.08*Math.cos(r*1.35-a*.9),v=m+t+g+z;v<.36?h.push(0):v<.54?h.push(1):v<.72?h.push(2):v<.88?h.push(3):h.push(4)}o.push(h)}return o}function en(e){if(!Array.isArray(e)||e.length===0)return Nn(24);const n=e.slice(-24).map(r=>{if(!Array.isArray(r))return[0,0,0,0,0,0,0];const t=[];for(let m=0;m<7;m++){const h=Number(r[m]??0);t.push(Number.isFinite(h)?Math.max(0,Math.min(4,Math.round(h))):0)}return t});for(;n.length<24;)n.unshift([0,0,0,0,0,0,0]);return n}function tn(e){return!Array.isArray(e)||e.length<12?[...In]:e.slice(-13).map(o=>{const n=Number(o);return Number.isFinite(n)&&n>=0?Math.round(n):0})}function nn(e){if(!Array.isArray(e)||e.length===0)return kt.map(n=>({...n}));const o=e.filter(n=>n&&typeof n.name=="string"&&Number.isFinite(n.pct)&&n.pct>0).slice(0,4).map(n=>({name:At(n.name),pct:Math.max(1,Math.round(n.pct))}));return o.length===0?kt.map(n=>({...n})):o}function on(e){const o=e?.projects??[];if(o.length===0)return bt.map(r=>({...r}));const n=o.slice(0,4).map((r,t)=>({name:r.title,desc:r.tagline||r.vol,lang:t===0?"TS":t===1?"RS":"MDX",stars:0,url:Mt(r.url)?r.url:"/projects",status:r.status||"ACTIVE"}));for(;n.length<4&&bt[n.length];)n.push({...bt[n.length]});return n}function ot(e,o="activity"){const n=e?.exposure,r=st(n?.githubHandle),t=Tt(r)?r:"",m=on(e);return{source:"local",syncing:!1,error:null,handle:t,lens:o,events:typeof n?.events=="number"&&n.events>0?Math.round(n.events):1842,streak:typeof n?.streak=="number"&&n.streak>0?Math.round(n.streak):44,activeDays:typeof n?.activeDays=="number"&&n.activeDays>0?Math.round(n.activeDays):268,uptimeDays:typeof n?.uptimeDays=="number"&&n.uptimeDays>0?Math.round(n.uptimeDays):914,publicRepos:m.length,totalStars:0,followers:0,recentCommits:0,languages:nn(n?.languages),monthlyActivity:tn(n?.monthlyActivity),recentWeeks:en(n?.recentWeeks),repos:m,updatedAt:Date.now()}}function Lt(e){if(typeof window>"u")return null;try{return window.localStorage.getItem(e)}catch{return null}}function wt(e,o){if(!(typeof window>"u"))try{window.localStorage.setItem(e,o)}catch{}}function zt(e){if(!(typeof window>"u"))try{window.localStorage.removeItem(e)}catch{}}function On(e){if(!Array.isArray(e))return null;const o=[];for(const n of e){if(!n||typeof n!="object")return null;const{name:r,desc:t,lang:m,language:h,stars:a,url:f,status:g}=n;if(typeof r!="string"||!r.trim()||typeof t!="string"||!Mt(f,!1)||typeof a!="number"||!Number.isFinite(a)||m!=null&&typeof m!="string"||h!=null&&typeof h!="string"||g!==void 0&&typeof g!="string")return null;o.length<4&&o.push({name:r.trim(),desc:t,lang:m?.trim()||h?.trim()||"CODE",stars:a,url:f,status:g})}return o}function Wt(e){if(!e)return null;const o=Lt(it);if(o===null)return null;try{const n=JSON.parse(o);if(typeof n?.handle=="string"&&n.handle.toLowerCase()!==e.toLowerCase())return null;const r=On(n?.repos),t=Date.now();if(typeof n?.handle=="string"&&typeof n.updatedAt=="number"&&n.updatedAt<=t&&t-n.updatedAt<Cn&&r&&Array.isArray(n.languages))return{handle:n.handle,updatedAt:n.updatedAt,publicRepos:Number(n.publicRepos)||0,totalStars:Number(n.totalStars)||0,followers:Number(n.followers)||0,recentCommits:Number(n.recentCommits)||0,events:Number(n.events)||0,languages:nn(n.languages),monthlyActivity:tn(n.monthlyActivity),recentWeeks:en(n.recentWeeks),repos:r}}catch{}return zt(it),null}function Rn(e,o,n,r){const t=o.login?.trim()||e,m=Math.max(0,Math.round(Number(o.public_repos)||n.length||0)),h=Math.max(0,Math.round(Number(o.followers)||0));let a=0;const f=new Map;for(const y of n){const c=Math.max(0,Math.round(Number(y.stargazers_count)||0));if(a+=c,typeof y.language=="string"&&y.language.trim()){const p=At(y.language);f.set(p,(f.get(p)??0)+(y.fork?1:2))}}let g;if(f.size===0)g=kt.map(y=>({...y}));else{const y=[...f.entries()].sort((d,l)=>l[1]-d[1]).slice(0,4),c=y.reduce((d,[,l])=>d+l,0)||1;g=y.map(([d,l])=>({name:d,pct:Math.max(1,Math.round(l/c*100))}));const p=g.reduce((d,l)=>d+l.pct,0);g[0]&&p!==100&&(g[0].pct=Math.max(1,g[0].pct+(100-p)))}const z=[...n].sort((y,c)=>{const p=(Number(c.stargazers_count)||0)-(Number(y.stargazers_count)||0);return p!==0?p:String(c.pushed_at||"").localeCompare(String(y.pushed_at||""))}).slice(0,4).map(y=>({name:typeof y.name=="string"&&y.name.trim()?y.name.trim():"repo",desc:(y.description||"GitHub repository").trim(),lang:y.language?At(y.language):"CODE",stars:Math.max(0,Math.round(Number(y.stargazers_count)||0)),url:Mt(y.html_url,!1)?y.html_url:`https://github.com/${encodeURIComponent(t)}`}));let v=0;const L=Date.now(),M=864e5,N=Array.from({length:24},()=>[0,0,0,0,0,0,0]),b=new Array(12).fill(0),A=new Date(L),T=A.getUTCFullYear(),S=A.getUTCMonth();for(const y of r){let c=1;if(y.type==="PushEvent"){const p=typeof y.payload?.size=="number"&&y.payload.size>0?y.payload.size:Array.isArray(y.payload?.commits)?y.payload.commits.length:1;v+=Math.max(1,Math.round(p)),c=Math.min(4,Math.max(1,Math.ceil(p/2)))}if(y.created_at){const p=Date.parse(y.created_at);if(Number.isFinite(p)){const d=Math.max(0,Math.floor((L-p)/M));if(d<168){const D=23-Math.floor(d/7),_=new Date(p).getUTCDay(),F=N[D];F&&F[_]!==void 0&&(F[_]=Math.min(4,F[_]+c))}const l=new Date(p),w=(T-l.getUTCFullYear())*12+(S-l.getUTCMonth());w>=0&&w<12&&(b[11-w]+=c)}}}for(const y of n){if(!y.pushed_at)continue;const c=Date.parse(y.pushed_at);if(!Number.isFinite(c))continue;const p=new Date(c),d=(T-p.getUTCFullYear())*12+(S-p.getUTCMonth());d>=0&&d<12&&(b[11-d]+=2)}const i=Math.max(r.length,v+r.length);return{handle:t,updatedAt:L,publicRepos:m,totalStars:a,followers:h,recentCommits:v,events:i,languages:g,monthlyActivity:b,recentWeeks:N,repos:z}}function Gt(e){return{...e,languages:e.languages.map(o=>({...o})),monthlyActivity:[...e.monthlyActivity],recentWeeks:e.recentWeeks.map(o=>[...o]),repos:e.repos.map(o=>({...o}))}}function Pn(e,o,n,r){let t=ot(n,"activity"),m=!1,h=null,a=0;const f=new Set,g=Lt(We),z=st(g??void 0);if(Tt(z)){t.handle=z;const i=Wt(z);i&&(t={...t,source:"github",syncing:!1,error:null,handle:i.handle,events:i.events,publicRepos:i.publicRepos,totalStars:i.totalStars,followers:i.followers,recentCommits:i.recentCommits,languages:i.languages,monthlyActivity:i.monthlyActivity,recentWeeks:i.recentWeeks,repos:i.repos.length>0?i.repos:t.repos,updatedAt:i.updatedAt})}const v=()=>{if(m)return;const i={source:t.source,handle:t.handle||null,lens:t.lens,events:t.events,streak:t.streak,activeDays:t.activeDays,uptimeDays:t.uptimeDays,publicRepos:t.publicRepos,totalStars:t.totalStars,followers:t.followers,recentCommits:t.recentCommits,languages:t.languages,repos:t.repos,updatedAt:t.updatedAt};e.write(Mn,JSON.stringify(i,null,2))},L=()=>{if(m)return;v();const i=Gt(t);o.emit("stats:state",i),f.forEach(y=>{try{y(i)}catch{}})};v();const M=()=>Gt(t),N=i=>{m||!Ge.includes(i)||t.lens===i||(t.lens=i,L())},b=i=>{if(m)return t.lens;const y=Ge.indexOf(t.lens),c=y>=0?y:0,p=i>=0?1:-1,d=Ge[(c+p+Ge.length)%Ge.length]??"activity";return d!==t.lens&&(t.lens=d,L()),t.lens},A=()=>{m||(a+=1,h?.abort(),h=null,zt(We),zt(it),t=ot(n,t.lens),t.handle="",L())},T=i=>{t={...t,source:"github",syncing:!1,error:null,handle:i.handle,events:i.events,publicRepos:i.publicRepos,totalStars:i.totalStars,followers:i.followers,recentCommits:i.recentCommits,languages:i.languages,monthlyActivity:i.monthlyActivity,recentWeeks:i.recentWeeks,repos:i.repos.length>0?i.repos:on(n),updatedAt:i.updatedAt}};return{getState:M,setLens:N,cycleLens:b,syncGithub:async i=>{if(m)return M();const y=st(i!==void 0?i:t.handle||Lt(We)||n?.exposure.githubHandle);if(!Tt(y))return t.syncing=!1,t.error=i!==void 0?"INVALID HANDLE":"NO HANDLE",L(),o.toast(i!==void 0?"GH: INVALID HANDLE":"SET GH: gh <user>","info"),M();const c=Wt(y);if(c)return wt(We,c.handle),T(c),L(),o.toast(`GH @${c.handle} (CACHED)`,"accent"),M();a+=1;const p=a;h?.abort();const d=new AbortController;h=d;let l=null;typeof window<"u"&&(l=window.setTimeout(()=>{d.abort()},Dn)),t.syncing=!0,t.error=null,L();try{const w=encodeURIComponent(y),I={Accept:"application/vnd.github+json"},[D,_,F]=await Promise.all([fetch(`https://api.github.com/users/${w}`,{headers:I,signal:d.signal}),fetch(`https://api.github.com/users/${w}/repos?sort=updated&per_page=12`,{headers:I,signal:d.signal}),fetch(`https://api.github.com/users/${w}/events/public?per_page=30`,{headers:I,signal:d.signal})]);if(m||p!==a)return M();if(!D.ok){const G=D.status===404?"GH 404 NOT FOUND":D.status===403?"GH RATE LIMIT":`GH HTTP ${D.status}`;return t={...ot(n,t.lens),handle:y,syncing:!1,error:G},L(),o.toast(G,"info"),M()}const ee=await D.json(),ne=_.ok?await _.json():[],re=F.ok?await F.json():[];if(m||p!==a)return M();const oe=Rn(y,ee,Array.isArray(ne)?ne:[],Array.isArray(re)?re:[]);return wt(We,oe.handle),wt(it,JSON.stringify(oe)),T(oe),L(),o.toast(`GH @${oe.handle} SYNCED`,"accent"),M()}catch{return m||p!==a||(t={...ot(n,t.lens),handle:y,syncing:!1,error:"OFFLINE · LOCAL"},L(),o.toast("GH OFFLINE · LOCAL","info")),M()}finally{l!==null&&typeof window<"u"&&window.clearTimeout(l),h===d&&(h=null)}},resetLocal:A,subscribe(i){return m?()=>{}:(f.add(i),i(M()),()=>{f.delete(i)})},destroy(){m||(m=!0,a+=1,h?.abort(),h=null,f.clear())}}}const $n="lizos-hi-tetris",Hn="lizos-hi-mario",_n="/arcade/scores.json";function Bn(e){let o=0,n=0;const r=e.read(_n);if(r)try{const t=JSON.parse(r);typeof t.tetris=="number"&&Number.isFinite(t.tetris)&&(o=Math.max(0,Math.floor(t.tetris))),typeof t.mario=="number"&&Number.isFinite(t.mario)&&(n=Math.max(0,Math.floor(t.mario)))}catch{}if(typeof window<"u")try{const t=Number(window.localStorage.getItem($n)||0),m=Number(window.localStorage.getItem(Hn)||0);Number.isFinite(t)&&t>o&&(o=Math.floor(t)),Number.isFinite(m)&&m>n&&(n=Math.floor(m))}catch{}return{hiTetris:o,hiMario:n}}const Un=1400;function jn(){const e=new Map,o=new Set;let n=null,r=0,t=null,m=!1;const h=()=>{t!==null&&(window.clearTimeout(t),t=null)},a=()=>{o.forEach(b=>{try{b(n)}catch{}})},f=()=>{h(),n!==null&&(n=null,a())};function g(b,A){if(m)return()=>{};let T=e.get(b);T||(T=new Set,e.set(b,T));const S=A;return T.add(S),()=>{const i=e.get(b);i&&(i.delete(S),i.size===0&&e.delete(b))}}function z(b,A){if(m)return;const T=e.get(b);!T||T.size===0||[...T].forEach(S=>{try{S(A)}catch{}})}function v(b,A="info",T=Un){if(m)return;const S=b.trim();if(!S)return;h(),r+=1;const i=Math.max(400,Math.min(8e3,T));if(n={id:r,message:S,tone:A,durationMs:i},a(),typeof window<"u"){const y=r;t=window.setTimeout(()=>{t=null,!m&&n?.id===y&&(n=null,a())},i)}}function L(){return n}function M(b){return m?()=>{}:(o.add(b),b(n),()=>{o.delete(b)})}function N(){m||(m=!0,h(),n=null,e.clear(),o.clear())}return{on:g,emit:z,toast:v,clearToast:f,getToast:L,subscribeToast:M,destroy:N}}function qn(e){let o=e.initialApp??"home";const n=new Map,r=new Set;let t=e.stats.getState(),m=e.pet.getState();const h=()=>{const b=e.getTapeState(),A=t.syncing||t.source==="github"?"RUNNING":"IDLE",T=t.syncing?"SYNCING GH":t.source==="github"&&t.handle?`@${t.handle} ${t.publicRepos}R`:`LOCAL ${t.events}E`;return[{pid:1,name:"init",kind:"daemon",state:"RUNNING",detail:"Liz Folio v3.0",killable:!1},{pid:2,name:"tape-audio",kind:"daemon",state:b.playing?"RUNNING":"IDLE",detail:`${b.track.code} ${b.playing?"PLAY":"IDLE"}`,killable:!0},{pid:3,name:"stats-daemon",kind:"daemon",state:A,detail:T,killable:!0},{pid:4,name:"pet-daemon",kind:"daemon",state:"RUNNING",detail:`L${m.level} ${m.mood}`,killable:!0},{pid:5,name:`fg-${o}`,kind:"app",state:"RUNNING",detail:o.toUpperCase(),killable:!1}]},a=()=>{const b=h();r.forEach(A=>{try{A(b)}catch{}})},f=e.stats.subscribe(b=>{t=b,a()}),g=e.pet.subscribe(b=>{m=b,a()}),z=e.subscribeTape?e.subscribeTape(()=>a()):null,v=b=>String(b).trim().toLowerCase(),L=b=>{const A=v(b);if(!A)return null;if(/^\d+$/.test(A)){const T=Number(A);return T>=1&&T<=5?T:null}return A==="init"?1:A==="tape-audio"||A==="tape"?2:A==="stats-daemon"||A==="stats"||A==="gh"?3:A==="pet-daemon"||A==="pet"||A==="unit-07"?4:A===`fg-${o}`||A==="fg"?5:null};return{list:h,setForeground(b){o!==b&&(o=b,a())},registerKillHandler:(b,A)=>{const T=L(b),S=T!==null?`pid:${T}`:`name:${v(b)}`;return n.set(S,A),()=>{n.get(S)===A&&n.delete(S)}},kill:b=>{const A=L(b),T=h(),S=A!==null?T.find(c=>c.pid===A):void 0;if(!S)return{ok:!1,msg:`ESRCH: no process matching '${String(b)}'`};if(!S.killable)return{ok:!1,msg:`EPERM: PID ${S.pid} (${S.name}) protected`};const i=n.get(`pid:${S.pid}`)??n.get(`name:${S.name.toLowerCase()}`);return i?i()===!1?{ok:!1,msg:`SIGKILL aborted for ${S.name}`}:(a(),{ok:!0,msg:`KILLED PID ${S.pid} (${S.name})`}):{ok:!1,msg:`ENOSYS: no handler for PID ${S.pid} (${S.name})`}},subscribe(b){return r.add(b),b(h()),()=>{r.delete(b)}},notify:a,destroy(){f(),g(),z?.(),n.clear(),r.clear()}}}const Yt="lizos-boot-css",sn="lizos-boot-played";function Wn(){if(typeof document>"u"||document.getElementById(Yt))return;const e=document.createElement("style");e.id=Yt,e.textContent=`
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
  `,document.head.appendChild(e)}function Gn(){if(typeof window>"u")return!1;try{return window.sessionStorage.getItem(sn)==="1"}catch{return!1}}function Yn(){if(!(typeof window>"u"))try{window.sessionStorage.setItem(sn,"1")}catch{}}function Vn(e,o={}){let n=!1,r=!1,t=!1;const m=new Set,h=new AbortController,a=()=>{if(typeof window>"u"){m.clear();return}m.forEach(N=>window.clearTimeout(N)),m.clear()},f=()=>{e&&(e.hidden=!0,e.style.pointerEvents="none",e.dataset.active="false",e.setAttribute("aria-hidden","true"))},g=()=>{t||r||(t=!0,o.onReveal?.())},z=()=>{a(),n=!1,f(),g(),r||o.onComplete?.()};e&&(Wn(),e.classList.add("lizos-boot-overlay"),e.innerHTML=`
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
    `,e.addEventListener("click",()=>{n&&M()},{signal:h.signal}));const v=(N,b)=>{if(typeof window>"u")return;const A=window.setTimeout(()=>{m.delete(A),!r&&n&&b()},N);m.add(A)},L=(N=!1)=>{if(r)return;if(a(),t=!1,!e||ze()||!N&&Gn()){z();return}Yn(),n=!0;const b=[...e.querySelectorAll("[data-boot-line]")];b.forEach(A=>{A.dataset.visible="false"}),e.hidden=!1,e.style.pointerEvents="auto",e.dataset.active="true",e.setAttribute("aria-hidden","false"),delete e.dataset.stage,e.offsetWidth,e.dataset.stage="beam",H("tick"),v(180,()=>{e.dataset.stage="mount",b[0]&&(b[0].dataset.visible="true"),H("microTick")}),v(300,()=>{b[1]&&(b[1].dataset.visible="true"),H("microTick")}),v(420,()=>{b[2]&&(b[2].dataset.visible="true"),H("microTick")}),v(580,()=>{e.dataset.stage="exit",H("latch"),g()}),v(780,()=>{z()})};function M(){r||!n||(H("tick"),z())}return{play:L,skip:M,isPlaying(){return n},destroy(){r||(r=!0,n=!1,a(),h.abort(),f())}}}const rn="lizos-scanlines",Vt="lizos-engine-css",Kn=1200;function Xn(){if(typeof document>"u"||document.getElementById(Vt))return;const e=document.createElement("style");e.id=Vt,e.textContent=`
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
  `,document.head.appendChild(e)}function Jn(){if(typeof window>"u")return!0;try{return window.localStorage.getItem(rn)!=="off"}catch{return!0}}function Zn(e){const o=[],n=new AbortController,r=()=>{if(!n.signal.aborted){try{n.abort()}catch{}for(;o.length>0;)try{o.pop()?.()}catch{}}};try{return Qn(e,n.signal,o,r)}catch(t){throw r(),t}}function Qn(e,o,n,r){Xn();const t=e.tape??Jt(),m=Date.now(),h=new Map,a=new Map,f=[];n.push(()=>{h.clear(),a.clear(),f.length=0});let g=e.initialApp??"home",z,v=!1,L=0,M=Jn(),N=null,b=null,A='<span class="text-[#E05320]">●</span> ENT';const T=e.modeLabelEl??e.screenEl.querySelector("[data-lizos-mode]"),S=e.clockEl??e.screenEl.querySelector("[data-lizos-clock]"),i=e.bootEl??e.screenEl.querySelector("[data-lizos-boot]"),y=e.daemonGhEl??e.screenEl.querySelector("[data-lizos-daemon-gh]");let c=e.dockOsdEl??e.screenEl.querySelector("[data-lizos-dock-osd]");!c&&typeof document<"u"&&(c=document.createElement("div"),c.className="lizos-osd-pill",c.setAttribute("data-lizos-dock-osd",""),c.dataset.active="false",c.setAttribute("aria-live","polite"),e.screenEl.appendChild(c),n.push(()=>c?.remove()));let p=e.toastEl??e.screenEl.querySelector("[data-lizos-toast]");!p&&typeof document<"u"&&(p=document.createElement("div"),p.className="lizos-toast-pill",p.setAttribute("data-lizos-toast",""),p.dataset.active="false",p.dataset.tone="info",p.setAttribute("aria-live","polite"),e.screenEl.appendChild(p),n.push(()=>p?.remove()));const d=jn();n.push(()=>d.destroy());const l=kn(e.payload,{getVolume:()=>Zt(),getTheme:()=>typeof document<"u"&&document.documentElement.classList.contains("dark")?"907X DARK":"TP-7 SILVER",getFx:()=>{const s=Kt();return Xt.find(x=>x.id===s)?.label??s.toUpperCase()},getScanlines:()=>M,getUptimeDays:()=>e.payload?.exposure.uptimeDays??913,getBootTimeMs:()=>m}),w=Pn(l,d,e.payload);n.push(()=>w.destroy());const I=zn(l,d);n.push(()=>I.destroy());const D=qn({getTapeState:()=>t.getState(),stats:w,pet:I,initialApp:g});n.push(()=>D.destroy()),t.subscribe&&n.push(t.subscribe(()=>D.notify()));const _=D.registerKillHandler(2,()=>{t.getState().playing&&t.toggle(),d.toast("TAPE PAUSED","info")});n.push(_);const F=D.registerKillHandler(3,()=>{w.resetLocal(),d.toast("STATS LOCAL","info")});n.push(F);const ee=D.registerKillHandler(4,()=>{I.getState().sleeping||I.toggleSleep(),d.toast("UNIT-07 SLEEP","info")});n.push(ee);const ne=()=>{const s=w.getState(),x=s.source==="github",R=I.getState();e.screenEl.dataset.ghActive=String(x),y&&(y.dataset.active=String(x),y.setAttribute("aria-hidden",String(!x))),e.onDaemonChange?.({ghActive:x,ghHandle:s.handle,petLevel:R.level,petMood:R.mood})};n.push(w.subscribe(ne)),n.push(I.subscribe(ne));let re={appId:K[0]?.id??"archive",index:0};const oe=d.on("home:focus",s=>{re={appId:s.appId,index:s.index}});n.push(oe);const G=Vn(i,{onReveal:()=>{d.emit("home:wake",{ts:Date.now()})}});n.push(()=>G.destroy());const Te=(s=!1)=>{o.aborted||G.play(s)},Ye=d.on("ui:reboot",({force:s})=>{Te(!!s)});n.push(Ye);const Ve=d.subscribeToast(s=>{p&&(s?(p.textContent=s.message,p.dataset.tone=s.tone,p.dataset.active="true"):p.dataset.active="false")});n.push(Ve);const te=()=>{if(S)try{const s=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Shanghai",hour:"2-digit",minute:"2-digit",hour12:!1});S.textContent=s.format(new Date)}catch{const s=new Date;S.textContent=`${String(s.getHours()).padStart(2,"0")}:${String(s.getMinutes()).padStart(2,"0")}`}};if(S&&typeof window<"u"){te();const s=window.setInterval(te,1e3);n.push(()=>window.clearInterval(s))}const Oe=()=>{N!==null&&(window.clearTimeout(N),N=null)},ie=()=>{b!==null&&(window.clearTimeout(b),b=null)};n.push(()=>{delete e.viewportEl.dataset.lizosTransition}),n.push(Oe,ie);const ae=s=>{o.aborted||(ie(),s?(c&&(c.textContent=s,c.dataset.active="true"),e.dockEl&&(e.dockEl.dataset.osd="true"),typeof window<"u"&&(b=window.setTimeout(()=>{b=null,!o.aborted&&(c&&(c.dataset.active="false"),e.dockEl&&delete e.dockEl.dataset.osd)},Kn))):(c&&(c.dataset.active="false"),e.dockEl&&delete e.dockEl.dataset.osd),d.emit("osd",{text:s}))},ue=s=>{M=s,e.screenEl.dataset.scanlines=s?"on":"off";const x=e.scanlinesEl??e.screenEl.querySelector(".hh-lcd-scanlines");x&&(x.style.display=s?"":"none");try{window.localStorage.setItem(rn,s?"on":"off")}catch{}};ue(M);const Re=s=>{switch(s){case"archive":return`${String(e.payload?.frames?.length||4).padStart(2,"0")} CH`;case"sys":return document.documentElement.classList.contains("dark")?"907X":"TP-7";case"pet":{const x=I.getState(),R=x.sleeping?"SLEEP":x.mood==="IDLE"&&t.getState().playing?"GROOVE":x.mood;return`LVL ${String(x.level).padStart(2,"0")} · ${R}`}case"arcade":{const x=Bn(l),R=Math.max(x.hiTetris,x.hiMario);return R>0?`HI ${R}`:void 0}}},ge=()=>{const s={};for(const x of K){if(x.id==="stats"){const q=w.getState();s.stats=q.source==="github"&&q.handle?`@${q.handle}`:q.events>=1e3?`${(q.events/1e3).toFixed(1)}K`:String(q.events);continue}const B=h.get(x.id)?.getBadgeText?.()??Re(x.id);s[x.id]=B&&B.trim()?B.trim():x.defaultBadge}return s},ye={get payload(){return e.payload},signal:o,vfs:l,proc:D,bus:d,stats:w,pet:I,getActiveApp(){return g},openApp:le,goBack:Ae,navigate(s){e.navigate(s)},scrollToSlide(s){e.scrollToSlide(s)},openBootDeck(){e.openBootDeck()},playWakeSequence:Te,getFocusedHomeApp(){return{...re}},setModeLabel(s){T&&!v&&(T.textContent=s)},setDockHint(s){e.dockHintEl&&!v&&(e.dockHintEl.textContent=s)},setSoftAction(s){A=s,e.softOpenEl&&!v&&(e.softOpenEl.innerHTML=s)},showOsd(s){ae(s)},syncRightWingChannel(s,x){g==="archive"&&e.syncRightWingChannel(s,x)},setScanlinesEnabled(s){ue(s),d.emit("sys:scanlines",{enabled:s})},getScanlinesEnabled(){return M},getTapeState(){return t.getState()},getTapeMeterLevels(){return t.getMeterLevels()},toggleTape(){t.toggle(),D.notify()},prevTape(){t.prev(),D.notify()},nextTape(){t.next(),D.notify()},focusChassis(){e.chassisEl?.focus({preventScroll:!0})},getHomeSummary:ge};e.viewportEl.querySelectorAll(".hh-view").forEach(s=>{s.style.display="none",s.setAttribute("aria-hidden","true")});const Pe=e.appMenuEl&&e.appMenuEl.parentElement===e.viewportEl?e.appMenuEl:e.viewportEl.querySelector("[data-lizos-loader]"),$e=s=>{const x=document.createElement("div");x.className="lizos-app-view",x.dataset.lizosAppView=s.id,x.dataset.active=String(s.id===g),Pe&&Pe.parentElement===e.viewportEl?e.viewportEl.insertBefore(x,Pe):e.viewportEl.appendChild(x);try{s.mount(x,ye)}catch(R){x.remove();try{s.destroy?.()}catch{}throw R}h.set(s.id,s),a.set(s.id,x),n.push(()=>x.remove(),()=>s.destroy?.(),()=>s.onDeactivate?.())};if(e.apps.forEach($e),!h.has(g)){const s=e.apps[0];s&&(g=s.id)}const Me=()=>K.filter(s=>e.loadApp||h.has(s.id)),Fe=()=>{const s=e.appMenuEl;if(!s)return;const x=Me(),R=s.querySelector("[data-lizos-app-list]")||s.children[1];if(R instanceof HTMLElement){const B=ge();R.innerHTML=x.map((q,Z)=>{const ce=Z===L,Q=B[q.id]||q.defaultBadge,De=Et(q.id,13);return`
            <button type="button" class="lizos-row" data-app-item="${Z}" data-app-mode="${q.id}" data-active="${ce?"true":"false"}" style="padding:2.5px 6px;font-size:9px;">
              <span style="display:inline-flex;align-items:center;gap:5px;min-width:0;">
                <span style="color:${ce?"#E05320":"#8E99A8"};">${q.num}</span>
                <span style="display:inline-flex;flex-shrink:0;">${De}</span>
                <span>${ke(q.label)}</span>
              </span>
              <span style="font-size:8px;color:${ce?"#E05320":"#8E99A8"};">${ke(Q)} · ${ke(q.subtitle)}</span>
            </button>
          `}).join("")}s.dataset.open=String(v),s.setAttribute("aria-hidden",String(!v))},j=()=>{v?(T&&(T.textContent="APPS"),e.dockHintEl&&(e.dockHintEl.textContent="↑↓ APP · ← ESC · ● RUN"),e.softOpenEl&&(e.softOpenEl.innerHTML='<span class="text-[#E05320]">●</span> RUN'),e.softRightEl&&(e.softRightEl.textContent="↩ CLOSE")):(T&&(T.textContent=g==="home"?"MAIN":g.toUpperCase()),e.softRightEl&&(e.softRightEl.textContent=g==="term"?"↩ BACK":">_ TERM"),e.softOpenEl&&(e.softOpenEl.innerHTML=A))};let he=null;const be=()=>he?(he=null,e.viewportEl.removeAttribute("aria-busy"),!0):!1;n.push(be);const J=(s,x=!1)=>{if(!o.aborted){if(be(),v=s,s){const B=Me().findIndex(q=>q.id===g);L=B>=0?B:0}if(Fe(),j(),!s){const R=h.get(g);T&&R?.getBadgeText&&(T.textContent=R.getBadgeText()),R?.onActivate?.(z)}x&&H("tick"),e.onStateChange?.({activeApp:g,drawerOpen:v})}};e.appMenuEl&&e.appMenuEl.addEventListener("click",s=>{const x=s.target instanceof Element?s.target:null;if(!x)return;if(x.closest("[data-app-home]")){H("click"),V(.75,"click"),J(!1,!1),le("home",{pushHistory:!1}),e.chassisEl?.focus({preventScroll:!0});return}const R=x.closest("[data-app-mode]");if(R?.dataset.appMode){const B=R.dataset.appMode;H("click"),V(.85,"latch"),J(!1,!1),le(B,{pushHistory:!0}),e.chassisEl?.focus({preventScroll:!0})}},{signal:o});const Ce=()=>{if(Oe(),ze()){delete e.viewportEl.dataset.lizosTransition;return}delete e.viewportEl.dataset.lizosTransition,e.viewportEl.offsetWidth,e.viewportEl.dataset.lizosTransition="active",N=window.setTimeout(()=>{N=null,o.aborted||delete e.viewportEl.dataset.lizosTransition},120)};function le(s,x){if(o.aborted)return;be();const R=h.get(s);if(!R){if(s==="home"||!e.loadApp)return;const Q=Symbol(s);he=Q,e.viewportEl.setAttribute("aria-busy","true"),e.loadApp(s).then(De=>{o.aborted||he!==Q||($e(De()),le(s,x))}).catch(De=>{o.aborted||he!==Q||(be(),console.error("LizOS app load failed",s,De),d.toast(`${s.toUpperCase()} · LOAD FAILED`,"accent"))});return}const B=g,q=h.get(B),Z=x?.pushHistory!==!1;if(v&&(v=!1,Fe()),Z&&B!==s){const Q=f[f.length-1];(!Q||Q.app!==B||Q.subLaunch!==z)&&(f.push({app:B,subLaunch:z}),f.length>24&&f.shift())}if(B!==s){q?.onDeactivate?.();const Q=a.get(B);Q&&(Q.dataset.active="false")}g=s,z=s==="term"?void 0:x?.subLaunch,e.screenEl.dataset.hhMode=s;const ce=a.get(s);ce&&(ce.dataset.active="true"),D.setForeground(s),j(),R.onActivate?.(x?.subLaunch),d.emit("app:open",{app:s,prevApp:B,subLaunch:x?.subLaunch}),B!==s&&Ce(),e.onStateChange?.({activeApp:g,drawerOpen:v})}function Ae(){if(o.aborted||be())return;if(v){J(!1,!0),V(.6,"click");return}const s=f.pop();if(s&&h.has(s.app)&&s.app!==g){H("tick"),V(.6,"click"),le(s.app,{pushHistory:!1,subLaunch:s.subLaunch});return}if(g!=="home"&&h.has("home")){H("tick"),V(.65,"click"),le("home",{pushHistory:!1});return}H("microTick")}return e.screenEl.dataset.hhMode=g,a.forEach((s,x)=>{s.dataset.active=String(x===g)}),D.setForeground(g),ne(),Fe(),j(),h.get(g)?.onActivate?.(z),i&&G.play(!1),{host:ye,getActiveApp(){return g},getActiveController(){return h.get(g)},openApp:le,goBack:Ae,handleDpad(s){if(o.aborted)return;if(G.isPlaying()){G.skip();return}if(v){const B=Me();if(s==="left"){J(!1,!0),V(.6,"click");return}if(s==="right"){const Z=B[L];Z&&(H("latch"),V(.85,"latch"),le(Z.id,{pushHistory:!0}));return}const q=s==="up"?-1:1;B.length>0&&(L=(L+q+B.length)%B.length,Fe(),H("tick"),V(.45,"tick"));return}!(h.get(g)?.onDpad?.(s)??!1)&&s==="left"&&Ae()},handleDpadHold(s,x){o.aborted||v||G.isPlaying()||h.get(g)?.onDpadHold?.(s,x)},handleConfirm(){if(!o.aborted){if(G.isPlaying()){G.skip();return}if(v){const s=Me()[L];s&&(H("latch"),V(.85,"latch"),le(s.id,{pushHistory:!0}));return}h.get(g)?.onConfirm?.()}},handleBack(){if(o.aborted||be())return;if(G.isPlaying()){G.skip();return}if(v){J(!1,!0),V(.6,"click");return}(h.get(g)?.onBack?.()??!1)||Ae()},handleKeyDown(s){if(o.aborted)return!1;if(G.isPlaying())return s.preventDefault(),s.stopPropagation(),G.skip(),!0;const x=s.target;return x&&(x.tagName==="INPUT"||x.tagName==="TEXTAREA")?!1:!v&&(h.get(g)?.onKeyDown?.(s)??!1)?!0:s.key==="ArrowUp"?(s.preventDefault(),this.handleDpad("up"),!0):s.key==="ArrowDown"?(s.preventDefault(),this.handleDpad("down"),!0):s.key==="ArrowLeft"?(s.preventDefault(),this.handleDpad("left"),!0):s.key==="ArrowRight"?(s.preventDefault(),this.handleDpad("right"),!0):s.key==="Enter"||s.key===" "?x?.tagName==="BUTTON"||x?.tagName==="A"?!1:(s.preventDefault(),this.handleConfirm(),!0):s.key==="Escape"?(s.preventDefault(),this.handleBack(),!0):s.key==="t"||s.key==="T"?(s.preventDefault(),v&&J(!1,!1),g==="term"?Ae():(H("tick"),V(.8,"click"),le("term",{pushHistory:!0})),!0):s.key==="m"||s.key==="M"?(s.preventDefault(),V(.8,"click"),J(!v,!0),!0):!1},handleKeyUp(s){o.aborted||v||h.get(g)?.onKeyUp?.(s)},getOsd(s,x=""){return v?s==="up"||s==="down"?"NAV ↑↓ · 选择应用模块":s==="right"||s==="exec"?"ENT · 启动选中应用":s==="left"||s==="return"||s==="menu"?"BACK · 关闭应用抽屉":x:h.get(g)?.getOsd?.(s)??x},showOsd:ae,toggleDrawer(s){if(G.isPlaying()){G.skip();return}J(s??!v,!0)},isDrawerOpen(){return v},destroy:r}}const eo={archive:()=>Ne(()=>import("./archive.CjBh6x9Z.js"),__vite__mapDeps([0,1,2,3,4,5,6])).then(e=>e.createArchiveApp),stats:()=>Ne(()=>import("./stats.YFt1eWfm.js"),__vite__mapDeps([7,1,2,3,4,5,6])).then(e=>e.createStatsApp),term:()=>Ne(()=>import("./term.Cbp8xahc.js"),__vite__mapDeps([8,1,2,3,4,5,6])).then(e=>e.createTermApp),pet:()=>Ne(()=>import("./pet.DCtCodkx.js"),__vite__mapDeps([9,1,2,3,4])).then(e=>e.createPetApp),arcade:()=>Ne(()=>import("./arcade.DxBdPi9k.js"),__vite__mapDeps([10,4,1,2,3,5,6])).then(e=>e.createArcadeApp),sys:()=>Ne(()=>import("./sys.CYZSo2Iv.js"),__vite__mapDeps([11,1,2,3,4])).then(e=>e.createSysApp)};let at=null,vt=null;function an(){const e=document.getElementById("island-console-hub");if(!e||e===vt)return;const o=e.querySelector("[data-hh-screen]"),n=e.querySelector("[data-lizos-viewport]");if(!o||!n)return;at?.(),vt=e;const r=new AbortController,{signal:t}=r;let m=null;try{e.dataset.hhPayload&&(m=JSON.parse(e.dataset.hhPayload))}catch{}const h=e.querySelector('[data-ambient-canvas="hub"]'),a=e.querySelector("[data-hero-tilt-stage]"),f=e.querySelector("[data-hh-chassis]"),g=e.querySelector("[data-hh-scanlines]"),z=e.querySelector("[data-lizos-mode]"),v=e.querySelector("[data-lizos-daemon-gh]"),L=e.querySelector("[data-lizos-boot]"),M=e.querySelector("[data-lizos-clock]"),N=e.querySelector("[data-lizos-app-menu]"),b=e.querySelector("[data-lizos-toast]"),A=e.querySelector("[data-lizos-dock-osd]"),T=[...e.querySelectorAll("[data-hh-btn]")],S=e.querySelector("[data-hh-jog]"),i=e.querySelector("[data-hh-jog-rotor]"),y=e.querySelector("[data-hh-screen-placeholder]"),c=e.querySelector("[data-hh-zoom-toggle]"),p=e.querySelector("#hh-screen-zoom-modal"),d=p?.querySelector("[data-hh-zoom-shell]")??null,l=p?.querySelector("[data-hh-zoom-mount]")??null,w=p?.querySelector("[data-hh-zoom-scale]")??null,I=p?.querySelector("[data-hh-zoom-close]")??null,D=p?[...p.querySelectorAll("[data-zoom-btn]")]:[];p&&p.parentElement!==document.body&&document.body.appendChild(p);const _=h?dn(h,{variant:"hub",pointerTarget:e}):()=>{},F=Jt();let ee=null,ne=null,re=null,oe=null,G=0,Te=null;const Ye=()=>{N&&(N.inert=N.dataset.open!=="true")};N&&(Ye(),typeof MutationObserver<"u"&&(Te=new MutationObserver(Ye),Te.observe(N,{attributes:!0,attributeFilter:["data-open"]}))),f&&(f.addEventListener("focusin",()=>{f.dataset.hhEngaged="true"},{signal:t}),f.addEventListener("focusout",u=>{const k=u.relatedTarget;k instanceof Node&&f.contains(k)||(f.dataset.hhEngaged="false")},{signal:t}));let Ve=!1;try{Ve=window.sessionStorage.getItem("lizos-boot-played")==="1"}catch{}ze()||(f&&(f.dataset.hhPoweron="on",re=window.setTimeout(()=>{re=null,!t.aborted&&f&&delete f.dataset.hhPoweron},900)),Ve&&(o.dataset.crtWake="on",ne=window.setTimeout(()=>{ne=null,t.aborted||delete o.dataset.crtWake},460)));const te=(u,k,P)=>Math.max(k,Math.min(P,u)),Oe=!!(window.matchMedia&&window.matchMedia("(pointer: coarse)").matches);let ie=null,ae=null,ue=null,Re=0,ge=null,ye=!1;if(a&&f&&!ze()){const u=()=>{const C=ie?.getValue()??0,O=ae?.getValue()??0,E=ue?.getValue()??0,$=te(C/28,-1,1),W=te(O/28,-1,1),de=te(E/22,-.2,1),we=Math.max(0,de),pe=Math.max(Math.abs($),Math.abs(W),we),gt=te(Re*.32+W,-1,1),tt=Math.max(pe,Math.abs(Re)*.35);f.style.setProperty("--hh-rx",`${C.toFixed(3)}deg`),f.style.setProperty("--hh-ry",`${O.toFixed(3)}deg`),f.style.setProperty("--hh-tz",`${E.toFixed(2)}px`),f.style.setProperty("--hh-rx-n",$.toFixed(4)),f.style.setProperty("--hh-ry-n",W.toFixed(4)),f.style.setProperty("--hh-tilt-mag",pe.toFixed(4)),f.style.setProperty("--hh-sheen-x",gt.toFixed(4)),f.style.setProperty("--hh-sheen-o",tt.toFixed(4)),a.style.setProperty("--hh-shadow-x",`${(6-W*16).toFixed(2)}px`),a.style.setProperty("--hh-shadow-y",`${(we*10).toFixed(2)}px`),a.style.setProperty("--hh-shadow-sx",(1+we*.14-Math.abs(W)*.05).toFixed(4)),a.style.setProperty("--hh-shadow-sy",(1+we*.22).toFixed(4)),a.style.setProperty("--hh-shadow-o",te(1-we*.34-Math.abs($)*.14,.45,1).toFixed(4)),a.style.setProperty("--hh-lift-n",we.toFixed(4))},k={value:0,stiffness:150,damping:26,mass:1.35,precision:.01,onUpdate:u};ie=new yt(k),ae=new yt(k),ue=new yt({value:0,stiffness:160,damping:25,mass:1.3,precision:.02,onUpdate:u}),a.__hhPoseMoving=()=>!!(ie?.isMoving()||ae?.isMoving()||ue?.isMoving()),u();let P=0,Y=0,U=[];const se=(C,O,E)=>{U.push({t:C,rx:O,ry:E});const $=C-80;for(;U.length>2&&U[0].t<$;)U.shift()},fe=()=>{if(U.length<2)return{vx:0,vy:0};const C=U[0],O=U[U.length-1],E=(O.t-C.t)/1e3;return E<=.005?{vx:0,vy:0}:{vx:(O.rx-C.rx)/E,vy:(O.ry-C.ry)/E}};if(!Oe){let C=0;const O=()=>{G=0,Re=C,u()};a.addEventListener("pointermove",E=>{if(ge!==null)return;const $=a.getBoundingClientRect();$.width<=0||(C=te(((E.clientX-$.left)/$.width-.5)*2,-1,1),G||(G=window.requestAnimationFrame(O)))},{passive:!0,signal:t}),a.addEventListener("pointerleave",()=>{ge===null&&(C=0,G||(G=window.requestAnimationFrame(O)))},{passive:!0,signal:t})}const xe=[...T],X=()=>{ye||(ie?.setTarget(0),ae?.setTarget(0),ue?.setTarget(0))};xe.forEach(C=>{C.addEventListener("pointerdown",O=>{if(O.button!==0||ye)return;const E=f.getBoundingClientRect(),$=C.getBoundingClientRect();if(E.width<=0||E.height<=0)return;const W=(($.left+$.width/2-E.left)/E.width-.5)*2,de=(($.top+$.height/2-E.top)/E.height-.5)*2;ae?.setTarget(te(W*2.2,-2.4,2.4)),ie?.setTarget(te(-de*2,-2.2,2.2)),ue?.setTarget(-3)},{passive:!0,signal:t}),C.addEventListener("pointerup",X,{passive:!0,signal:t}),C.addEventListener("pointercancel",X,{passive:!0,signal:t}),C.addEventListener("pointerleave",X,{passive:!0,signal:t})}),f.addEventListener("pointerdown",C=>{if(!(C.button!==0||ge!==null||C.target?.closest("button, [data-hh-jog], [data-hh-screen], a, input"))){ge=C.pointerId,P=C.clientX,Y=C.clientY,ye=!1,U=[];try{f.setPointerCapture(C.pointerId)}catch{}}},{signal:t}),f.addEventListener("pointermove",C=>{if(C.pointerId!==ge)return;const O=C.clientX-P,E=C.clientY-Y;if(!ye){if(Math.hypot(O,E)<4)return;ye=!0,a.dataset.dragging="true",ue?.setTarget(22),se(performance.now(),ie?.getValue()??0,ae?.getValue()??0)}const $=te(O*.22,-16,16),W=Oe?0:te(-E*.14,-10,10);ae?.setTarget($),ie?.setTarget(W),se(performance.now(),W,$)},{passive:!0,signal:t});const Se=C=>{if(C.pointerId!==ge)return;const O=ye;ge=null,ye=!1,delete a.dataset.dragging;try{f.hasPointerCapture(C.pointerId)&&f.releasePointerCapture(C.pointerId)}catch{}if(!O)return;const{vx:E,vy:$}=fe();U=[],ue?.setTarget(0),ie?.setTarget(0,te(E*.02,-40,40)),ae?.setTarget(0,te($*.02,-60,60))};f.addEventListener("pointerup",Se,{signal:t}),f.addEventListener("pointercancel",Se,{signal:t}),f.addEventListener("lostpointercapture",Se,{signal:t})}const Pe=u=>{$e(!0);try{Ot(u)}catch{window.location.href=u}};let $e=()=>{};const Me=u=>{window.dispatchEvent(new CustomEvent("field07:go-slide",{detail:{index:u}}))},Fe=()=>{window.dispatchEvent(new CustomEvent("field07:open-boot"))},j=Zn({screenEl:o,viewportEl:n,apps:[mn()],async loadApp(u){return await eo[u]()},payload:m,initialApp:"home",chassisEl:f,modeLabelEl:z,clockEl:M,bootEl:L,daemonGhEl:v,dockOsdEl:A,toastEl:b,appMenuEl:N,scanlinesEl:g,navigate:Pe,scrollToSlide:Me,openBootDeck:Fe,syncRightWingChannel:()=>{},tape:{getState:()=>F.getState(),getMeterLevels:()=>F.getMeterLevels(),toggle:()=>F.toggle(),prev:()=>F.prev(),next:()=>F.next(),subscribe:u=>F.subscribe(u)}}),he=u=>{e.querySelectorAll("[data-hh-legend]").forEach(k=>{k.dataset.hot=String(!!(u&&k.dataset.hhLegend===u))})},be=u=>{if(!u)return;const k=[...e.querySelectorAll(`[data-hh-legend="${u}"]`)];k.length&&(ee!==null&&window.clearTimeout(ee),k.forEach(P=>{P.dataset.pressed="true"}),ee=window.setTimeout(()=>{ee=null,t.aborted||k.forEach(P=>{delete P.dataset.pressed})},170))};let J=!1,Ce=null,le="";const Ae=()=>{if(!J||!l)return;const u=300,k=240,P=Math.min(window.innerWidth*.84,700),Y=Math.min(window.innerHeight*.64,552),U=te(Math.min(P/u,Y/k),1.05,2.3);l.style.width=`${Math.round(u*U)}px`,l.style.height=`${Math.round(k*U)}px`,o.style.setProperty("--hh-zoom-scale",U.toFixed(3)),w&&(w.textContent=`${U.toFixed(1)}×`)},s=u=>{u==="up"||u==="down"||u==="left"||u==="right"?j.handleDpad(u):u==="return"?j.handleBack():u==="exec"?j.handleConfirm():u==="focus-term"?(V(.85,"click"),j.isDrawerOpen()&&j.toggleDrawer(!1),j.getActiveApp()==="term"?(H("tick"),j.goBack()):(H("tick"),j.openApp("term",{pushHistory:!0}))):u==="menu"&&(V(.85,"click"),j.toggleDrawer())},x=()=>{if(J||!p||!l||!f)return;const u=document.activeElement;Ce=u instanceof HTMLElement?u:null,le=document.documentElement.style.overflow,y&&(y.hidden=!1),l.appendChild(o),o.dataset.zoomed="true",J=!0,Ae(),c?.setAttribute("aria-expanded","true"),c?.setAttribute("aria-label","退出放大"),c?.setAttribute("title","退出放大 (ESC)"),p.hidden=!1,p.dataset.open="true",document.documentElement.style.overflow="hidden",H("click"),V(.8,"click"),d?.focus({preventScroll:!0}),window.dispatchEvent(new Event("resize"))},R=(u=!1)=>{!J||!p||!f||(J=!1,delete o.dataset.zoomed,o.style.removeProperty("--hh-zoom-scale"),y&&y.parentElement===f?(f.insertBefore(o,y),y.hidden=!0):f.appendChild(o),l&&(l.style.removeProperty("width"),l.style.removeProperty("height")),p.dataset.open="false",p.hidden=!0,document.documentElement.style.overflow=le,c?.setAttribute("aria-expanded","false"),c?.setAttribute("aria-label","放大掌机屏幕"),c?.setAttribute("title","放大屏幕 (ESC 退出)"),u||(H("tick"),(Ce&&Ce.isConnected?Ce:f).focus({preventScroll:!0})),Ce=null,window.dispatchEvent(new Event("resize")))};$e=R,c?.addEventListener("click",u=>{u.stopPropagation(),J?R():x()},{signal:t}),I?.addEventListener("click",()=>R(),{signal:t}),p?.addEventListener("click",u=>{u.target===p&&R()},{signal:t}),D.forEach(u=>{const k=u.dataset.zoomBtn||"";if(k==="left"||k==="right"){let P=!1;const Y=()=>{P&&(P=!1,j.handleDpadHold(k,!1))};u.addEventListener("pointerdown",U=>{U.button===0&&(P=!0,j.handleDpadHold(k,!0))},{signal:t}),u.addEventListener("pointerup",Y,{signal:t}),u.addEventListener("pointercancel",Y,{signal:t}),u.addEventListener("pointerleave",Y,{signal:t})}u.addEventListener("click",P=>{s(k),P.detail>0&&(u.blur(),d?.focus({preventScroll:!0}))},{signal:t})}),window.addEventListener("keydown",u=>{J&&u.key==="Escape"&&(u.preventDefault(),u.stopPropagation(),R())},{capture:!0,signal:t}),p?.addEventListener("keydown",u=>{if(!J)return;const k=u.target;k&&(k.tagName==="INPUT"||k.tagName==="TEXTAREA")||j.handleKeyDown(u)},{signal:t}),p?.addEventListener("keyup",u=>{if(!J)return;const k=u.target;k&&(k.tagName==="INPUT"||k.tagName==="TEXTAREA")||j.handleKeyUp(u)},{signal:t}),window.addEventListener("resize",()=>{J&&Ae()},{passive:!0,signal:t}),T.forEach(u=>{const k=u.dataset.hhBtn||"",P=u.dataset.hhOsd||"",Y=u.dataset.hhGroup||null;if(P){const U=()=>{const fe=j.getOsd(k,P);j.showOsd(fe||null),he(fe?Y:null)},se=()=>{j.showOsd(null),he(null)};u.addEventListener("pointerenter",U,{signal:t}),u.addEventListener("pointerleave",se,{signal:t}),u.addEventListener("focus",U,{signal:t}),u.addEventListener("blur",se,{signal:t})}if(k==="left"||k==="right"){let U=!1;const se=()=>{U&&(U=!1,j.handleDpadHold(k,!1))};u.addEventListener("pointerdown",fe=>{fe.button===0&&(U=!0,j.handleDpadHold(k,!0))},{signal:t}),u.addEventListener("pointerup",se,{signal:t}),u.addEventListener("pointercancel",se,{signal:t}),u.addEventListener("pointerleave",se,{signal:t})}u.addEventListener("click",U=>{be(Y),s(k),U.detail>0&&(j.showOsd(null),he(null),u.blur(),f?.focus({preventScroll:!0}))},{signal:t})}),f?.addEventListener("keydown",u=>{const k=u.target;k&&(k.tagName==="INPUT"||k.tagName==="TEXTAREA")||k?.closest("[data-hh-jog]")||j.handleKeyDown(u)},{signal:t}),f?.addEventListener("keyup",u=>{const k=u.target;k&&(k.tagName==="INPUT"||k.tagName==="TEXTAREA")||k?.closest("[data-hh-jog]")||j.handleKeyUp(u)},{signal:t});let B=0,q=!1,Z=0,ce=null,Q=0;const De=78,He=u=>{B=u,i&&(i.style.transform=`rotate(${u.toFixed(1)}deg)`)};let Ct="",Dt=-1;const lt=u=>{const k=Math.max(0,Math.min(1,u.progress)),P=Math.round(k*100),Y=String(u.playing);Y!==Ct&&(Ct=Y,o.dataset.playing=Y,S&&(S.dataset.playing=Y)),P!==Dt&&(Dt=P,S&&S.setAttribute("aria-valuenow",String(P)))},Ke=()=>{ce!==null&&(window.cancelAnimationFrame(ce),ce=null),Q=0,i&&delete i.dataset.spinning},Ft=u=>{if(t.aborted||document.hidden){Ke();return}const k=Q>0?Math.min(.05,Math.max(.001,(u-Q)/1e3)):1/60;Q=u;const P=F.getState();lt(P),!ze()&&!q?(P.playing?Z+=(De-Z)*Math.min(1,k*8.5):(Z*=Math.exp(-k*4.8),Math.abs(Z)<.8&&(Z=0)),Z>.1?(i&&(i.dataset.spinning="true"),He((B+Z*k)%36e4)):!P.playing&&i&&delete i.dataset.spinning):i&&delete i.dataset.spinning,P.playing||Math.abs(Z)>.8?ce=window.requestAnimationFrame(Ft):Ke()},ct=()=>{ce===null&&!document.hidden&&(Q=0,ce=window.requestAnimationFrame(Ft))};lt(F.getState()),F.getState().playing&&ct();const ln=F.subscribe(u=>{t.aborted||(lt(u),(u.playing||Math.abs(Z)>.8)&&ct())});if(S&&i){const u=S.dataset.hhOsd||"REEL · 单击播放/暂停 · 旋转搓带调进度",k=()=>{j.showOsd(u),he("jog")},P=()=>{j.showOsd(null),he(null)};S.addEventListener("pointerenter",k,{signal:t}),S.addEventListener("pointerleave",P,{signal:t}),S.addEventListener("focus",k,{signal:t}),S.addEventListener("blur",P,{signal:t});let Y=0,U=0,se=0,fe=!1,xe=0,X=null;const Se=E=>{const $=S.getBoundingClientRect(),W=$.left+$.width/2,de=$.top+$.height/2;return Math.atan2(E.clientY-de,E.clientX-W)*180/Math.PI};S.addEventListener("pointerdown",E=>{if(!(E.button!==0||q)){q=!0,X=E.pointerId,fe=!1,U=E.clientX,se=E.clientY,Y=Se(E),xe=0,i.dataset.dragging="true";try{S.setPointerCapture(E.pointerId)}catch{}}},{signal:t}),S.addEventListener("pointermove",E=>{if(!q||X!==null&&E.pointerId!==X)return;Math.hypot(E.clientX-U,E.clientY-se)>4&&(fe=!0);const $=Se(E);let W=$-Y;W>180&&(W-=360),W<-180&&(W+=360),Y=$,He(B+W),xe+=W,F.scrubByDeltaSec(W/360*24),Math.abs(xe)>=18&&(H("microTick"),V(.4,"tick"),xe=0)},{signal:t});const C=E=>{if(!(!q||X!==null&&E.pointerId!==X)){q=!1,X=null,delete i.dataset.dragging;try{S.hasPointerCapture(E.pointerId)&&S.releasePointerCapture(E.pointerId)}catch{}E.type==="pointerup"&&!fe&&(F.toggle(),H("click"),be("jog"),V(.8,"latch")),document.activeElement===S&&S.blur()}};S.addEventListener("pointerup",C,{signal:t}),S.addEventListener("pointercancel",C,{signal:t}),S.addEventListener("lostpointercapture",C,{signal:t});let O=0;S.addEventListener("wheel",E=>{if(Math.abs(E.deltaY)<4)return;E.preventDefault(),E.stopPropagation();const $=Date.now();if($-O<70)return;O=$;const W=E.deltaY>=0?1:-1;F.scrubByDeltaSec(W*3),He(B+W*18),H("microTick"),V(.35,"tick")},{passive:!1,signal:t}),S.addEventListener("keydown",E=>{E.key==="ArrowRight"||E.key==="ArrowUp"?(E.preventDefault(),F.scrubByDeltaSec(5),He(B+20),H("microTick")):E.key==="ArrowLeft"||E.key==="ArrowDown"?(E.preventDefault(),F.scrubByDeltaSec(-5),He(B-20),H("microTick")):(E.key==="Enter"||E.key===" ")&&(E.preventDefault(),F.toggle(),H("click"),be("jog"),V(.8,"latch"))},{signal:t})}const It=e.querySelector("[data-hero-copy-rss]"),Xe=e.querySelector("[data-hero-copy-rss-label]");It?.addEventListener("click",async()=>{const u=It.dataset.rssUrl||`${window.location.origin}/rss.xml`,k=await un(u);if(!t.aborted){if(!k){Ot("/subscribe");return}H("click"),Xe&&(Xe.textContent="已复制 ✓"),oe!==null&&window.clearTimeout(oe),oe=window.setTimeout(()=>{oe=null,!t.aborted&&Xe&&(Xe.textContent="复制 RSS")},1800)}},{signal:t}),e.querySelector("[data-hub-scroll-down]")?.addEventListener("click",()=>{H("tick"),Me(1)},{signal:t}),document.addEventListener("visibilitychange",()=>{document.hidden?Ke():!t.aborted&&(F.getState().playing||Math.abs(Z)>.8)&&ct()},{signal:t});const Ee=e.querySelector("[data-hero-dot-bio]"),Je=e.querySelector("[data-dot-l1-a]"),_e=e.querySelector("[data-dot-l1-name]"),dt=e.querySelector("[data-dot-l1-b]"),Ze=e.querySelector("[data-dot-l2-a]"),Be=e.querySelector("[data-dot-l2-spark]"),ut=e.querySelector("[data-dot-l2-b]"),ft=e.querySelector("[data-dot-l2-tail]"),ht=e.querySelector("[data-dot-ai-text]"),Qe=e.querySelector("[data-dot-star]"),Ue=e.querySelector("[data-dot-pill]"),je=e.querySelector("[data-dot-caret-1]"),Ie=e.querySelector("[data-dot-caret-2]"),pt=e.querySelector("[data-dot-caret-end]");let Le=null,Nt=!1,et=!1,qe=null;const mt=()=>{Le!==null&&(window.clearTimeout(Le),Le=null),qe=null};if(Ee&&Je&&_e&&dt&&Ze&&Be&&ut&&ft&&ht&&Qe&&Ue&&je&&Ie&&pt){const u=Ee.dataset.l1A||"",k=Ee.dataset.l1Name||"",P=Ee.dataset.l1B||"",Y=Ee.dataset.l2A||"",U=Ee.dataset.l2Spark||"",se=Ee.dataset.l2B||"",fe=Ee.dataset.l2Tail||"",xe=Ee.dataset.aiLabel||"",X=(O,E)=>{mt(),qe=O,Le=window.setTimeout(()=>{if(Le=null,qe=null,!t.aborted){if(document.hidden){et=!0,qe=O;return}O()}},E)},Se=(O,E,$)=>{let W=0,de=0;const we=()=>{if(t.aborted)return;const pe=O[W];if(!pe){$();return}if(de===0&&pe.el.after(E),de<pe.text.length){const gt=pe.text[de];de+=1,pe.el.textContent=pe.text.slice(0,de);const tt=pe.baseMs??24,cn=gt===" "?Math.max(16,tt-6):tt+de%3*7;X(we,cn)}else pe.onDone?.(),W+=1,de=0,W<O.length?X(we,18):$()};we()},C=()=>{t.aborted||(mt(),Nt=!0,Je.textContent="",_e.textContent="",dt.textContent="",Ze.textContent="",Be.textContent="",ut.textContent="",ft.textContent="",ht.textContent="",_e.classList.remove("is-accent"),Be.classList.remove("is-accent"),Qe.classList.remove("is-on"),Ue.classList.remove("is-on","is-typing"),Ie.hidden=!0,pt.hidden=!0,je.hidden=!1,Je.after(je),X(()=>{Se([{el:Je,text:u},{el:_e,text:k,onDone:()=>_e.classList.add("is-accent")},{el:dt,text:P}],je,()=>{X(()=>{je.hidden=!0,Ie.hidden=!1,Ze.after(Ie),Se([{el:Ze,text:Y},{el:Be,text:U,onDone:()=>Be.classList.add("is-accent")},{el:ut,text:se},{el:ft,text:fe}],Ie,()=>{Ie.hidden=!0,Qe.offsetWidth,Qe.classList.add("is-on"),X(()=>{Ue.classList.add("is-on","is-typing"),pt.hidden=!1;let O=0;const E=()=>{t.aborted||(O<xe.length?(O+=1,ht.textContent=xe.slice(0,O),X(E,44)):Ue.classList.remove("is-typing"))};E()},85)})},160)})},90))};if(Ue.addEventListener("click",()=>{ze()||C()},{signal:t}),!ze()){const O=document.getElementById("boot-deck-overlay");O&&!O.classList.contains("hidden")?window.addEventListener("field07:boot-entered",()=>X(C,120),{once:!0,signal:t}):X(C,140),document.addEventListener("visibilitychange",()=>{if(document.hidden)Le!==null&&(window.clearTimeout(Le),Le=null,et=!0);else if(et&&!t.aborted){et=!1;const E=qe;E?X(E,100):Nt||C()}},{signal:t})}}at=()=>{mt(),R(!0),p&&p.parentElement===document.body&&p.remove(),Te?.disconnect(),Te=null,j.destroy(),Ke(),ln(),_(),G&&(window.cancelAnimationFrame(G),G=0),re!==null&&(window.clearTimeout(re),re=null),f&&delete f.dataset.hhPoweron,ie?.stop(),ae?.stop(),ue?.stop(),ie=null,ae=null,ue=null,oe!==null&&(window.clearTimeout(oe),oe=null),a&&(delete a.dataset.dragging,delete a.__hhPoseMoving),ne!==null&&(window.clearTimeout(ne),ne=null),ee!==null&&(window.clearTimeout(ee),ee=null),r.abort(),vt=null}}document.addEventListener("astro:page-load",an);document.addEventListener("astro:before-swap",()=>{at?.(),at=null});document.readyState!=="loading"&&an();export{_n as A,Hn as M,$n as T,Ne as _,ke as e,Mt as i,Bn as r};
