import{e as b}from"./tape-player.Clm5G_Gk.js";import{i as ht,e as E}from"./IslandConsoleHub.astro_astro_type_script_index_0_lang.BSlzReX2.js";import{p as m}from"./sound.CevPWB1g.js";import"./site.2oQ2yeHP.js";import"./motion.CseWOWQ-.js";import"./router.2W7FzLmj.js";import"./prose.Ceq7RY-R.js";const ot="lizos-stats-css",xt=[{id:"activity",num:"01",label:"ACT"},{id:"languages",num:"02",label:"STK"},{id:"repos",num:"03",label:"REP"}],it=["#E05320","#F5F7FA","#8E99A8","#394150"];function bt(){if(typeof document>"u"||document.getElementById(ot))return;const s=document.createElement("style");s.id=ot,s.textContent=`
    .lizos-stats {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 6px;
      flex: 1 1 auto;
      min-height: 0;
      height: 100%;
      width: 100%;
      background: #07080A;
      color: #F5F7FA;
      font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
      font-variant-numeric: tabular-nums;
      user-select: none;
    }
    .lizos-stats-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      height: 18px;
      padding-bottom: 4px;
      border-bottom: 1px solid #171A21;
      flex-shrink: 0;
    }
    .lizos-stats-tabs {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      min-width: 0;
    }
    .lizos-stats-tab {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      height: 15px;
      padding: 0 5px;
      border-radius: 999px;
      border: 1px solid rgba(109, 118, 132, 0.28);
      background: transparent;
      color: #6D7684;
      font-family: inherit;
      font-size: 7.5px;
      font-weight: 700;
      letter-spacing: 0.08em;
      line-height: 1;
      cursor: pointer;
      transition: border-color 100ms ease, color 100ms ease;
    }
    .lizos-stats-tab:hover {
      border-color: #9AA5B4;
      color: #F5F7FA;
    }
    .lizos-stats-tab[data-active="true"] {
      border-color: #E05320;
      color: #FFFFFF;
    }
    .lizos-stats-tab[data-active="true"] .lizos-stats-tab-num {
      color: #E05320;
    }
    .lizos-stats-badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      height: 15px;
      padding: 0 6px;
      border-radius: 999px;
      border: 1px solid rgba(109, 118, 132, 0.3);
      background: transparent;
      color: #8E99A8;
      font-family: inherit;
      font-size: 7.5px;
      font-weight: 700;
      letter-spacing: 0.08em;
      line-height: 1;
      max-width: 82px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      cursor: pointer;
      flex-shrink: 0;
    }
    .lizos-stats-badge[data-live="true"] {
      border-color: #E05320;
      color: #E05320;
    }
    .lizos-stats-badge-dot {
      width: 4px;
      height: 4px;
      border-radius: 999px;
      background: #525B69;
      flex-shrink: 0;
    }
    .lizos-stats-badge[data-live="true"] .lizos-stats-badge-dot {
      background: #E05320;
      box-shadow: 0 0 5px #E05320;
    }
    .lizos-stats-stage {
      flex: 1 1 auto;
      min-height: 0;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      overflow: hidden;
    }
    .lizos-stats-panel {
      display: none;
      flex: 1 1 auto;
      min-height: 0;
      flex-direction: column;
      justify-content: space-between;
      gap: 5px;
    }
    .lizos-stats-panel[data-active="true"] {
      display: flex;
    }
    .lizos-stats-hero {
      display: flex;
      flex-direction: column;
      gap: 2px;
      flex-shrink: 0;
    }
    .lizos-stats-hero-row {
      display: flex;
      align-items: baseline;
      gap: 6px;
      min-width: 0;
    }
    .lizos-stats-num {
      font-size: 24px;
      font-weight: 700;
      line-height: 0.98;
      letter-spacing: -0.02em;
      color: #FFFFFF;
    }
    .lizos-stats-unit {
      font-size: 8.5px;
      font-weight: 700;
      letter-spacing: 0.12em;
      color: #E05320;
    }
    .lizos-stats-sub {
      font-size: 8px;
      font-weight: 600;
      letter-spacing: 0.08em;
      color: #8E99A8;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .lizos-stats-canvas-wrap {
      position: relative;
      flex: 1 1 auto;
      min-height: 0;
      width: 100%;
      border: 1px solid #14171D;
      border-radius: 3px;
      background: #07080A;
      overflow: hidden;
    }
    .lizos-stats-canvas {
      display: block;
      width: 100%;
      height: 100%;
    }
    .lizos-stats-segbar {
      display: flex;
      width: 100%;
      height: 6px;
      border-radius: 2px;
      overflow: hidden;
      gap: 1.5px;
      background: #07080A;
      flex-shrink: 0;
    }
    .lizos-stats-seg {
      display: block;
      height: 100%;
      border-radius: 1px;
    }
    .lizos-stats-lang-list {
      flex: 1 1 auto;
      min-height: 0;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 5px;
    }
    .lizos-stats-lang-row {
      display: flex;
      align-items: center;
      gap: 7px;
      font-size: 9.5px;
      line-height: 1.2;
    }
    .lizos-stats-lang-rank {
      font-size: 8px;
      font-weight: 600;
      color: #525B69;
      flex-shrink: 0;
    }
    .lizos-stats-lang-row[data-top="true"] .lizos-stats-lang-rank {
      color: #E05320;
    }
    .lizos-stats-lang-name {
      width: 44px;
      font-weight: 700;
      letter-spacing: 0.06em;
      color: #F5F7FA;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      flex-shrink: 0;
    }
    .lizos-stats-lang-track {
      flex: 1 1 auto;
      height: 4px;
      border-radius: 999px;
      background: #14171D;
      overflow: hidden;
    }
    .lizos-stats-lang-fill {
      display: block;
      height: 100%;
      border-radius: 999px;
    }
    .lizos-stats-lang-pct {
      width: 30px;
      text-align: right;
      font-weight: 700;
      color: #9AA5B4;
      flex-shrink: 0;
    }
    .lizos-stats-lang-row[data-top="true"] .lizos-stats-lang-pct {
      color: #FFFFFF;
    }
    .lizos-stats-repo-list {
      flex: 1 1 auto;
      min-height: 0;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 3px;
    }
    .lizos-stats-repo-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      width: 100%;
      padding: 5px 4px 5px 9px;
      border: 0;
      background: transparent;
      box-shadow: inset 3px 0 0 transparent;
      color: #6D7684;
      font-family: inherit;
      text-align: left;
      cursor: pointer;
      transition: color 100ms ease, box-shadow 100ms ease;
    }
    .lizos-stats-repo-row:hover {
      color: #C7D0DC;
    }
    .lizos-stats-repo-row[data-active="true"] {
      color: #FFFFFF;
      box-shadow: inset 3px 0 0 #E05320;
    }
    .lizos-stats-repo-main {
      display: flex;
      flex-direction: column;
      gap: 1px;
      min-width: 0;
      flex: 1 1 auto;
    }
    .lizos-stats-repo-name {
      font-size: 10.5px;
      font-weight: 700;
      letter-spacing: 0.04em;
      line-height: 1.15;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .lizos-stats-repo-desc {
      font-size: 7.5px;
      color: #525B69;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .lizos-stats-repo-row[data-active="true"] .lizos-stats-repo-desc {
      color: #8E99A8;
    }
    .lizos-stats-repo-meta {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-size: 8px;
      font-weight: 700;
      letter-spacing: 0.06em;
      white-space: nowrap;
      flex-shrink: 0;
    }
    .lizos-stats-repo-star {
      color: #8E99A8;
    }
    .lizos-stats-repo-row[data-active="true"] .lizos-stats-repo-star {
      color: #E05320;
    }
    .lizos-stats-repo-lang {
      padding: 1px 4px;
      border: 1px solid #1E222B;
      border-radius: 2px;
      color: #8E99A8;
      font-size: 7px;
    }
    .lizos-stats-foot {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      padding-top: 3px;
      border-top: 1px solid #171A21;
      font-size: 7.5px;
      letter-spacing: 0.08em;
      color: #525B69;
      flex-shrink: 0;
    }
    .lizos-stats button:focus-visible {
      outline: 1px solid #E05320;
      outline-offset: -1px;
    }
    @media (prefers-reduced-motion: reduce) {
      .lizos-stats-tab,
      .lizos-stats-repo-row {
        transition: none;
      }
    }
  `,document.head.appendChild(s)}function mt(s){try{return Math.round(s).toLocaleString("en-US")}catch{return String(Math.round(s))}}function Mt(){let s=null,S=null,u=!1,f=!1,p=0,A=[],v=null,M=null,V={activity:null,languages:null,repos:null},F=null,C=null,k=null,o=null,T=null,L=null,N=null,$=null,R=null,z=null,g=null,D=null,G=null,q=null,c=null;function rt(t){if(!o||f)return;const a=o.getBoundingClientRect(),l=Math.round(a.width),e=Math.round(a.height);if(l<=0||e<=0)return;const n=Math.min(2,Math.max(1,window.devicePixelRatio||1)),d=Math.round(l*n),B=Math.round(e*n);(o.width!==d||o.height!==B)&&(o.width=d,o.height=B);const i=o.getContext("2d");if(!i)return;i.save(),i.setTransform(n,0,0,n,0,0),i.clearRect(0,0,l,e);const O=6,H=5,P=Math.max(40,l-O*2),_=Math.max(18,Math.floor((e-H*2)*.34)),et=H+_+6,at=Math.max(20,e-et-H),y=t.monthlyActivity,dt=Math.max(1,...y);let U=0;y.forEach((r,h)=>{r>=(y[U]??0)&&(U=h)});const X=P/y.length,lt=Math.max(3,Math.floor(X*.62)),nt=H+_;i.fillStyle="#171A21",i.fillRect(O,nt,P,1),y.forEach((r,h)=>{const x=r>0?Math.max(.12,r/dt):.06,K=Math.max(2,Math.round((_-2)*x)),Z=Math.round(O+h*X+(X-lt)*.5),tt=nt-K;i.fillStyle=r<=0?"#14171D":h===U?"#E05320":"#F5F7FA",i.fillRect(Z,tt,lt,K)});const pt=t.recentWeeks.slice(-24),J=24,Q=7,Y=P/J,j=at/Q,I=Math.max(2,Math.min(4.8,Math.min(Y,j)*.68)),ut=O+(P-J*Y)*.5+(Y-I)*.5,ft=et+(at-Q*j)*.5+(j-I)*.5,gt=["#14171D","#272D38","#6D7684","#F5F7FA","#E05320"];for(let r=0;r<J;r++){const h=pt[r]??[0,0,0,0,0,0,0];for(let x=0;x<Q;x++){const K=Math.max(0,Math.min(4,Math.round(h[x]??0)));i.fillStyle=gt[K]??"#14171D";const Z=Math.round(ut+r*Y),tt=Math.round(ft+x*j);i.fillRect(Z,tt,Math.round(I),Math.round(I))}}i.restore()}function W(){f||!u||!s||typeof window>"u"||c===null&&(c=window.requestAnimationFrame(()=>{if(c=null,!f&&u&&s){const t=s.stats.getState();t.lens==="activity"&&rt(t)}}))}function ct(t){if(!s||!u)return;const a=t.lens==="activity"?"ACT":t.lens==="languages"?"STK":"REP";s.setModeLabel(`STATS · ${a}`),t.lens==="repos"?(s.setDockHint("↑↓ REPO · ←→ LENS · ENT OPEN"),s.setSoftAction('<span class="text-[#E05320]">●</span> OPEN')):(s.setDockHint("←→ LENS · ENT SYNC · BACK"),s.setSoftAction('<span class="text-[#E05320]">●</span> SYNC'))}function w(){if(!s||f)return;const t=s.stats.getState();A.forEach(e=>{const n=e.dataset.statsLens===t.lens;e.dataset.active=String(n),e.setAttribute("aria-selected",String(n))}),v&&M&&(v.dataset.live=String(t.source==="github"||t.syncing),M.textContent=t.syncing?"SYNC...":t.source==="github"&&t.handle?`@${t.handle}`:"LOCAL"),["activity","languages","repos"].forEach(e=>{const n=V[e];n&&(n.dataset.active=String(t.lens===e))}),F&&(F.textContent=mt(t.events)),C&&(C.textContent=t.source==="github"?"GH EVENTS":"EVENTS"),k&&(k.textContent=t.source==="github"?`${t.recentCommits} COMMITS · ${t.publicRepos} REPOS · ${t.totalStars}★`:`${t.streak}D STREAK · ${t.activeDays}D ACTIVE · ${s?.payload?.exposure.records??0} REC`),t.lens==="activity"&&W();const a=t.languages[0]??{name:"Python",pct:44};T&&(T.textContent=a.name),L&&(L.textContent=`${a.pct}%`),N&&(N.textContent=t.source==="github"?`@${t.handle} · ${t.publicRepos} REPOS`:`PRIMARY STACK · ${t.languages.length} LANGS`),$&&($.innerHTML=t.languages.map((e,n)=>{const d=it[n]??"#394150";return`<span class="lizos-stats-seg" style="width:${Math.max(4,e.pct)}%;background:${d};"></span>`}).join("")),R&&(R.innerHTML=t.languages.map((e,n)=>{const d=it[n]??"#394150";return`
            <div class="lizos-stats-lang-row" data-top="${n===0?"true":"false"}">
              <span class="lizos-stats-lang-rank">0${n+1}</span>
              <span class="lizos-stats-lang-name">${E(e.name)}</span>
              <span class="lizos-stats-lang-track">
                <span class="lizos-stats-lang-fill" style="width:${Math.min(100,Math.max(4,e.pct))}%;background:${d};"></span>
              </span>
              <span class="lizos-stats-lang-pct">${e.pct}%</span>
            </div>
          `}).join(""));const l=t.repos.slice(0,4);l.length>0?p=Math.max(0,Math.min(l.length-1,p)):p=0,z&&(z.innerHTML=l.map((e,n)=>{const d=n===p,B=t.source==="github"||e.stars>0?`★ ${e.stars}`:e.status||"OPEN";return`
            <button
              type="button"
              role="option"
              class="lizos-stats-repo-row"
              data-stats-repo="${n}"
              data-active="${d?"true":"false"}"
              aria-selected="${d?"true":"false"}"
            >
              <span class="lizos-stats-repo-main">
                <span class="lizos-stats-repo-name">${E(e.name)}</span>
                <span class="lizos-stats-repo-desc">${E(e.desc)}</span>
              </span>
              <span class="lizos-stats-repo-meta">
                <span class="lizos-stats-repo-star">${E(B)}</span>
                <span class="lizos-stats-repo-lang">${E(e.lang)}</span>
              </span>
            </button>
          `}).join("")),g&&D&&(t.error?g.textContent=t.error:t.lens==="repos"?g.textContent="↑↓ SELECT · ENT OPEN":g.textContent=t.source==="github"?`GH · ${t.followers} FOLLOWERS`:"←→ LENS · ENT SYNC",D.textContent=t.source==="github"?"LIVE CACHE 15M":"TELEMETRY V2"),ct(t)}function st(t){if(!s)return;const l=s.stats.getState().repos[t];!l||!ht(l.url)||(m("latch"),b(.85,"latch"),l.url.startsWith("/")?s.navigate(l.url):window.open(l.url,"_blank","noopener,noreferrer"))}return{id:"stats",mount(t,a){bt(),s=a,S=t,t.className="lizos-app-view lizos-stats",t.removeAttribute("style"),t.innerHTML=`
        <div class="lizos-stats-bar">
          <div class="lizos-stats-tabs" role="tablist" aria-label="Stats lenses">
            ${xt.map(l=>`
                <button
                  type="button"
                  role="tab"
                  class="lizos-stats-tab"
                  data-stats-lens="${l.id}"
                  data-active="false"
                  aria-selected="false"
                >
                  <span class="lizos-stats-tab-num">${l.num}</span>
                  <span>${l.label}</span>
                </button>
              `).join("")}
          </div>
          <button type="button" class="lizos-stats-badge" data-stats-sync data-live="false" title="Sync GitHub telemetry">
            <span class="lizos-stats-badge-dot" aria-hidden="true"></span>
            <span data-stats-badge-text>LOCAL</span>
          </button>
        </div>

        <div class="lizos-stats-stage">
          <div class="lizos-stats-panel" data-stats-panel="activity" data-active="true">
            <div class="lizos-stats-hero">
              <div class="lizos-stats-hero-row">
                <span class="lizos-stats-num" data-stats-hero-num>1,842</span>
                <span class="lizos-stats-unit" data-stats-hero-unit>EVENTS</span>
              </div>
              <div class="lizos-stats-sub" data-stats-hero-sub>44D STREAK · 268D ACTIVE</div>
            </div>
            <div class="lizos-stats-canvas-wrap">
              <canvas class="lizos-stats-canvas" data-stats-canvas aria-label="12个月柱状图与24周贡献矩阵"></canvas>
            </div>
          </div>

          <div class="lizos-stats-panel" data-stats-panel="languages" data-active="false">
            <div class="lizos-stats-hero">
              <div class="lizos-stats-hero-row">
                <span class="lizos-stats-num" data-stats-lang-hero>TS</span>
                <span class="lizos-stats-num" style="color:#E05320;" data-stats-lang-pct>44%</span>
              </div>
              <div class="lizos-stats-sub" data-stats-lang-sub>PRIMARY STACK · 4 LANGS</div>
            </div>
            <div class="lizos-stats-segbar" data-stats-segbar aria-hidden="true"></div>
            <div class="lizos-stats-lang-list" data-stats-lang-list></div>
          </div>

          <div class="lizos-stats-panel" data-stats-panel="repos" data-active="false">
            <div class="lizos-stats-repo-list" role="listbox" aria-label="Repositories" data-stats-repo-list></div>
          </div>
        </div>

        <div class="lizos-stats-foot">
          <span data-stats-foot-left>←→ LENS · ENT SYNC</span>
          <span data-stats-foot-right>TELEMETRY V2</span>
        </div>
      `,A=[...t.querySelectorAll("[data-stats-lens]")],v=t.querySelector("[data-stats-sync]"),M=t.querySelector("[data-stats-badge-text]"),V={activity:t.querySelector('[data-stats-panel="activity"]'),languages:t.querySelector('[data-stats-panel="languages"]'),repos:t.querySelector('[data-stats-panel="repos"]')},F=t.querySelector("[data-stats-hero-num]"),C=t.querySelector("[data-stats-hero-unit]"),k=t.querySelector("[data-stats-hero-sub]"),o=t.querySelector("[data-stats-canvas]"),T=t.querySelector("[data-stats-lang-hero]"),L=t.querySelector("[data-stats-lang-pct]"),N=t.querySelector("[data-stats-lang-sub]"),$=t.querySelector("[data-stats-segbar]"),R=t.querySelector("[data-stats-lang-list]"),z=t.querySelector("[data-stats-repo-list]"),g=t.querySelector("[data-stats-foot-left]"),D=t.querySelector("[data-stats-foot-right]"),A.forEach(l=>{l.addEventListener("click",()=>{const e=l.dataset.statsLens;e&&(a.stats.setLens(e),m("tick"),b(.45,"tick"),a.focusChassis())},{signal:a.signal})}),v?.addEventListener("click",()=>{m("latch"),b(.75,"latch"),a.stats.syncGithub(),a.focusChassis()},{signal:a.signal}),z?.addEventListener("click",l=>{const e=l.target?.closest("[data-stats-repo]");if(!e)return;const n=Number(e.dataset.statsRepo);Number.isFinite(n)&&(p=n,w(),st(n),a.focusChassis())},{signal:a.signal}),typeof ResizeObserver<"u"&&o&&(q=new ResizeObserver(()=>{u&&!f&&W()}),q.observe(o)),G=a.stats.subscribe(()=>{f||w()}),w()},onActivate(){u=!0,w(),W()},onDeactivate(){u=!1,c!==null&&(window.cancelAnimationFrame(c),c=null)},onDpad(t){if(!s)return!1;if(t==="left"||t==="right")return s.stats.cycleLens(t==="left"?-1:1),m("tick"),b(.45,"tick"),!0;if(t==="up"||t==="down"){const a=s.stats.getState();if(a.lens==="repos"&&a.repos.length>0)return p=(p+(t==="up"?-1:1)+a.repos.length)%a.repos.length,w(),m("tick"),b(.35,"tick"),!0}return!1},onConfirm(){return s?s.stats.getState().lens==="repos"?(st(p),!0):(m("latch"),b(.75,"latch"),s.stats.syncGithub(),!0):!1},onBack(){return!1},getOsd(t){const a=s?.stats.getState();return t==="left"||t==="right"?"NAV ←→ · 切换统计视图 (ACT/STK/REP)":t==="up"||t==="down"?a?.lens==="repos"?"NAV ↑↓ · 选择仓库项目":"NAV ←→ · 切换统计维度":t==="exec"?a?.lens==="repos"?"ENT · 打开选中仓库":"ENT · 同步 GitHub 遥测":t==="return"?"BACK · 返回 MAIN 主屏":null},getBadgeText(){if(!s)return"1.8K";const t=s.stats.getState();return t.source==="github"&&t.handle?`@${t.handle}`:t.events>=1e3?`${(t.events/1e3).toFixed(1)}K`:String(t.events)},destroy(){f=!0,u=!1,c!==null&&(window.cancelAnimationFrame(c),c=null),q?.disconnect(),q=null,G?.(),G=null,S&&(S.innerHTML=""),S=null,A=[],v=null,M=null,V={activity:null,languages:null,repos:null},F=null,C=null,k=null,o=null,T=null,L=null,N=null,$=null,R=null,z=null,g=null,D=null,s=null}}}export{Mt as createStatsApp};
