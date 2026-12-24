import{e as z}from"./tape-player.Clm5G_Gk.js";import{e as r}from"./IslandConsoleHub.astro_astro_type_script_index_0_lang.BSlzReX2.js";import{p as m}from"./sound.CevPWB1g.js";import"./site.2oQ2yeHP.js";import"./motion.CseWOWQ-.js";import"./router.2W7FzLmj.js";import"./prose.Ceq7RY-R.js";const M="lizos-archive-css";function N(){if(typeof document>"u"||document.getElementById(M))return;const t=document.createElement("style");t.id=M,t.textContent=`
    .lizos-archive {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      height: 100%;
      min-height: 0;
      width: 100%;
      background: #07080a;
      color: #ffffff;
    }
    .lizos-arch-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 2px 0 6px;
      border-bottom: 1px solid #171a21;
      font-size: 8.5px;
      font-weight: 600;
      letter-spacing: 0.12em;
      color: #6d7684;
      flex-shrink: 0;
    }
    .lizos-arch-head-accent {
      color: #e05320;
      font-variant-numeric: tabular-nums;
    }
    .lizos-arch-list {
      flex: 1;
      min-height: 0;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 4px;
      padding: 4px 0;
    }
    .lizos-arch-item {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 8px;
      width: 100%;
      padding: 5px 4px 5px 10px;
      border: 0;
      background: transparent;
      box-shadow: inset 3px 0 0 transparent;
      text-align: left;
      cursor: pointer;
      color: #6d7684;
      transition: color 100ms ease, box-shadow 100ms ease;
    }
    .lizos-arch-item:hover {
      color: #c7d0dc;
    }
    .lizos-arch-item[data-active="true"] {
      color: #ffffff;
      box-shadow: inset 3px 0 0 #e05320;
    }
    .lizos-arch-item:focus-visible,
    .lizos-arch-action:focus-visible {
      outline: 1px solid #e05320;
      outline-offset: -1px;
    }
    .lizos-arch-main {
      display: flex;
      align-items: baseline;
      gap: 8px;
      min-width: 0;
      flex: 1;
    }
    .lizos-arch-code {
      font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
      font-size: 9px;
      font-weight: 600;
      letter-spacing: 0.08em;
      font-variant-numeric: tabular-nums;
      color: #525b69;
      flex-shrink: 0;
    }
    .lizos-arch-item[data-active="true"] .lizos-arch-code {
      color: #e05320;
    }
    .lizos-arch-name {
      font-size: 13px;
      font-weight: 600;
      line-height: 1.25;
      letter-spacing: 0.03em;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .lizos-arch-item[data-level="1"] .lizos-arch-name {
      font-size: 11px;
      font-weight: 500;
      letter-spacing: 0.01em;
    }
    .lizos-arch-item[data-active="true"] .lizos-arch-name {
      font-weight: 700;
      color: #ffffff;
    }
    .lizos-arch-meta {
      font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
      font-size: 8.5px;
      letter-spacing: 0.06em;
      font-variant-numeric: tabular-nums;
      color: #525b69;
      flex-shrink: 0;
    }
    .lizos-arch-item[data-active="true"] .lizos-arch-meta {
      color: #e05320;
    }
    .lizos-arch-detail {
      flex: 1;
      min-height: 0;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 8px;
      padding: 6px 2px 6px 10px;
      box-shadow: inset 3px 0 0 #e05320;
    }
    .lizos-arch-detail-title {
      font-size: 13px;
      font-weight: 700;
      line-height: 1.28;
      color: #ffffff;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .lizos-arch-detail-summary {
      margin: 0;
      font-size: 9.5px;
      line-height: 1.48;
      color: #8e99a8;
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .lizos-arch-stat-hero {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 8px;
    }
    .lizos-arch-stat-num {
      font-size: 24px;
      font-weight: 700;
      line-height: 1;
      letter-spacing: -0.02em;
      color: #ffffff;
      font-variant-numeric: tabular-nums;
    }
    .lizos-arch-meter-row {
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    .lizos-arch-meter-head {
      display: flex;
      justify-content: space-between;
      font-size: 8.5px;
      letter-spacing: 0.08em;
      color: #8e99a8;
      font-variant-numeric: tabular-nums;
    }
    .lizos-arch-meter-track {
      width: 100%;
      height: 2px;
      background: #1a1e26;
      overflow: hidden;
    }
    .lizos-arch-meter-fill {
      display: block;
      height: 100%;
      background: #e05320;
    }
    .lizos-arch-kv {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      font-size: 9.5px;
      letter-spacing: 0.06em;
      font-variant-numeric: tabular-nums;
    }
    .lizos-arch-foot {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 5px 0 1px;
      border-top: 1px solid #171a21;
      font-size: 8.5px;
      letter-spacing: 0.08em;
      color: #525b69;
      flex-shrink: 0;
    }
    .lizos-arch-actions {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      flex-shrink: 0;
    }
    .lizos-arch-action {
      background: transparent;
      border: 0;
      padding: 0;
      font: inherit;
      letter-spacing: inherit;
      color: #8e99a8;
      cursor: pointer;
    }
    .lizos-arch-action:hover {
      color: #ffffff;
    }
    .lizos-arch-action[data-primary="true"] {
      color: #e05320;
      font-weight: 700;
    }
    @media (prefers-reduced-motion: reduce) {
      .lizos-arch-item {
        transition: none;
      }
    }
  `,document.head.appendChild(t)}function V(){let t=null,h=null,$=!1,l=0,i=0;const u=[0,0,0,0],x=()=>{const a=t?.payload;return a?a.frames&&a.frames.length>0?a.frames:[{code:a.selectedCode,title:a.selectedTitle,summary:a.selectedSummary,meta:a.selectedMeta,url:a.selectedUrl||"/writing",kind:"6×6 FRAME"}]:[]},E=()=>{const a=t?.payload;if(!a)return[];const e=a.labs?.[0],d=a.projects?.[0];return[{badge:a.dailyCode,tag:"LOG",title:a.dailyTitle,meta:`${a.dailyFullDate||a.dailyDate} · ${a.dailyMood||"FOCUSED"}`,summary:`随笔日志 · ${a.dailyFullDate||a.dailyDate}`,url:`/daily#${a.dailyCode.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}`},{badge:e?.code||"EXP. 01",tag:"LAB",title:e?.title||"阻尼弹簧与机械棘轮实验台",meta:`${e?.meta||"INTERACTION"} · SPECIMEN`,summary:e?.summary||"阻尼物理与触觉交互实验台",url:e?.url||"/lab"},{badge:d?.vol||a.projectVol,tag:d?.status||a.projectStatus,title:d?.title||a.projectTitle,meta:`PROJECT · ${d?.status||a.projectStatus}`,summary:d?.tagline||"模块化工程实践",url:d?.url||"/projects"}]},S=()=>{const a=t?.payload,e=a?.exposure.events.toLocaleString("en-US")??"0",d=a?.exposure.activeDays??0,f=a?.exposure.streak??0,n=a?.exposure.records??0,o=a?.exposure.languages&&a.exposure.languages.length>0?a.exposure.languages:[{name:"Python",pct:44},{name:"TypeScript",pct:32},{name:"PySpark / SQL",pct:14}],s=o[0],c=o.slice(0,3).map(p=>`${p.name.toUpperCase()} ${p.pct}%`).join(" · ");return[{code:"METR",tag:`${f}D`,title:"年度活跃度统计",meta:`${e} EVENTS · ${d}/${a?.exposure.totalDays??0} DAYS`,kind:"metrics"},{code:"STCK",tag:`${s.name.toUpperCase().slice(0,6)} ${s.pct}%`,title:"技术栈分布光谱",meta:c,kind:"stack"},{code:"TELE",tag:`${n} REC`,title:"站点档案遥测",meta:`${d}D ACTIVE · ${a?.coords||"32.06°N 118.80°E"}`,kind:"telemetry"}]},T=a=>a===0?x().length:a===1?Math.min(4,t?.payload?.essays.length??0):a===2?E().length:S().length,g=()=>{if(!t||!$)return;const a=u[i]??0;if(t.syncRightWingChannel(i,a),l===0)t.setModeLabel("ARCHIVE"),t.setDockHint("↑↓ CH · → / ● ENTER · ← MAIN"),t.setSoftAction('<span class="text-[#E05320]">●</span> CH');else if(l===1)t.setModeLabel(`CH·0${i+1}`),t.setDockHint("↑↓ ITEM · ← CH · → / ● INSP"),t.setSoftAction('<span class="text-[#E05320]">●</span> INSP');else{const e=i===0?x()[a]?.code||"01":i===1?t.payload?.essays[a]?.code||"02":i===2?E()[a]?.badge||"03":S()[a]?.code||"STAT";t.setModeLabel(`CH·0${i+1} › ${e}`),t.setDockHint("↑↓ ITEM · ← LIST · ● OPEN"),t.setSoftAction(i===3?'<span class="text-[#E05320]">●</span> SLIDE':'<span class="text-[#E05320]">●</span> OPEN')}},v=()=>{if(!h||!t)return;const a=t.payload;if(!a){h.innerHTML='<div class="lizos-arch-list" style="align-items:center;font-size:9.5px;color:#6d7684;">NO ARCHIVE PAYLOAD</div>';return}if(l===0){const n=x(),o=a.essayCount??a.essays.length,s=[{code:"01",name:"SELECTED",meta:`${n.length} FRM`},{code:"02",name:"WRITING",meta:`${o} ESS`},{code:"03",name:"FIELD",meta:`${E().length} LOG`},{code:"04",name:"EXPOSURE",meta:`${a.exposure.records??0} REC`}];h.innerHTML=`
        <div class="lizos-arch-head">
          <span>ARCHIVE // CHANNELS</span>
          <span class="lizos-arch-head-accent">04 CH</span>
        </div>
        <div class="lizos-arch-list" role="listbox" aria-label="Archive channels">
          ${s.map((c,p)=>{const b=p===i;return`
                <button type="button" role="option" class="lizos-arch-item" data-level="0" data-arch-ch="${p}" data-active="${b}" aria-selected="${b}">
                  <span class="lizos-arch-main">
                    <span class="lizos-arch-code">${c.code}</span>
                    <span class="lizos-arch-name">${c.name}</span>
                  </span>
                  <span class="lizos-arch-meta">${c.meta}</span>
                </button>
              `}).join("")}
        </div>
        <div class="lizos-arch-foot">
          <span>L0 · ROOT</span>
          <span>SYNC: RIGHT WING</span>
        </div>
      `;return}if(i===0){const n=x(),o=Math.max(0,Math.min(n.length-1,u[0]??0));u[0]=o;const s=n[o];if(!s)return;if(l===2){h.innerHTML=`
          <div class="lizos-arch-head">
            <span>SPEC · ${r(s.code)}</span>
            <span class="lizos-arch-head-accent">0${o+1}/0${n.length}</span>
          </div>
          <div class="lizos-arch-detail">
            <div class="lizos-arch-detail-title">${r(s.title)}</div>
            <p class="lizos-arch-detail-summary">${r(s.summary||s.meta)}</p>
          </div>
          <div class="lizos-arch-foot">
            <button type="button" class="lizos-arch-action" data-arch-back>← LIST</button>
            <span class="lizos-arch-actions">
              <button type="button" class="lizos-arch-action" data-arch-slide="1">SLIDE ↓</button>
              <button type="button" class="lizos-arch-action" data-primary="true" data-arch-open="${r(s.url)}">OPEN ↗</button>
            </span>
          </div>
        `;return}const c=4,p=o>=c?o-c+1:0,b=n.slice(p,p+c);h.innerHTML=`
        <div class="lizos-arch-head">
          <span>01 / SELECTED</span>
          <span class="lizos-arch-head-accent">0${o+1}/0${n.length}</span>
        </div>
        <div class="lizos-arch-list" role="listbox" aria-label="Selected frames">
          ${b.map((y,C)=>{const L=p+C,I=L===o;return`
                <button type="button" role="option" class="lizos-arch-item" data-level="1" data-arch-row="${L}" data-active="${I}" aria-selected="${I}">
                  <span class="lizos-arch-main">
                    <span class="lizos-arch-code">${r(y.code)}</span>
                    <span class="lizos-arch-name">${r(y.title)}</span>
                  </span>
                  <span class="lizos-arch-meta">→</span>
                </button>
              `}).join("")}
        </div>
        <div class="lizos-arch-foot">
          <button type="button" class="lizos-arch-action" data-arch-back>← CHANNELS</button>
          <span>6×6 VIEWFINDER</span>
        </div>
      `;return}if(i===1){const n=a.essays.slice(0,4),o=a.essayCount??a.essays.length,s=Math.max(0,Math.min(n.length-1,u[1]??0));u[1]=s;const c=n[s];if(l===2&&c){h.innerHTML=`
          <div class="lizos-arch-head">
            <span>SPEC · ${r(c.code)}</span>
            <span class="lizos-arch-head-accent">${r(c.meta)}</span>
          </div>
          <div class="lizos-arch-detail">
            <div class="lizos-arch-detail-title">${r(c.title)}</div>
            <p class="lizos-arch-detail-summary">${r(c.summary||c.url)}</p>
          </div>
          <div class="lizos-arch-foot">
            <button type="button" class="lizos-arch-action" data-arch-back>← LIST</button>
            <span class="lizos-arch-actions">
              <button type="button" class="lizos-arch-action" data-arch-slide="2">SLIDE ↓</button>
              <button type="button" class="lizos-arch-action" data-primary="true" data-arch-open="${r(c.url)}">READ ↗</button>
            </span>
          </div>
        `;return}h.innerHTML=`
        <div class="lizos-arch-head">
          <span>02 / WRITING</span>
          <span class="lizos-arch-head-accent">${o} FILES</span>
        </div>
        <div class="lizos-arch-list" role="listbox" aria-label="Writing essays">
          ${n.map((p,b)=>{const y=b===s,C=r((p.meta||"").trim().replace(/\s*MIN$/i,"m")||"12m");return`
                <button type="button" role="option" class="lizos-arch-item" data-level="1" data-arch-row="${b}" data-active="${y}" aria-selected="${y}">
                  <span class="lizos-arch-main">
                    <span class="lizos-arch-code">${r(p.code)}</span>
                    <span class="lizos-arch-name">${r(p.title)}</span>
                  </span>
                  <span class="lizos-arch-meta">${C}</span>
                </button>
              `}).join("")}
        </div>
        <div class="lizos-arch-foot">
          <button type="button" class="lizos-arch-action" data-arch-back>← CHANNELS</button>
          <button type="button" class="lizos-arch-action" data-arch-open="/writing">ALL ↗</button>
        </div>
      `;return}if(i===2){const n=E(),o=Math.max(0,Math.min(n.length-1,u[2]??0));u[2]=o;const s=n[o];if(l===2&&s){h.innerHTML=`
          <div class="lizos-arch-head">
            <span>SPEC · ${r(s.badge)}</span>
            <span class="lizos-arch-head-accent">${r(s.tag)}</span>
          </div>
          <div class="lizos-arch-detail">
            <div class="lizos-arch-detail-title">${r(s.title)}</div>
            <p class="lizos-arch-detail-summary">${r(s.summary)}</p>
          </div>
          <div class="lizos-arch-foot">
            <button type="button" class="lizos-arch-action" data-arch-back>← LIST</button>
            <span class="lizos-arch-actions">
              <button type="button" class="lizos-arch-action" data-arch-slide="3">SLIDE ↓</button>
              <button type="button" class="lizos-arch-action" data-primary="true" data-arch-open="${r(s.url)}">OPEN ↗</button>
            </span>
          </div>
        `;return}h.innerHTML=`
        <div class="lizos-arch-head">
          <span>03 / FIELD</span>
          <span class="lizos-arch-head-accent">3 LOGS</span>
        </div>
        <div class="lizos-arch-list" role="listbox" aria-label="Field entries">
          ${n.map((c,p)=>{const b=p===o;return`
                <button type="button" role="option" class="lizos-arch-item" data-level="1" data-arch-row="${p}" data-active="${b}" aria-selected="${b}">
                  <span class="lizos-arch-main">
                    <span class="lizos-arch-code">${r(c.badge)}</span>
                    <span class="lizos-arch-name">${r(c.title)}</span>
                  </span>
                  <span class="lizos-arch-meta">${r(c.tag)}</span>
                </button>
              `}).join("")}
        </div>
        <div class="lizos-arch-foot">
          <button type="button" class="lizos-arch-action" data-arch-back>← CHANNELS</button>
          <span>LOG · LAB · PROJ</span>
        </div>
      `;return}const e=S(),d=Math.max(0,Math.min(e.length-1,u[3]??0));u[3]=d;const f=e[d];if(l===2&&f){const n=a.exposure.events.toLocaleString("en-US");if(f.kind==="stack"){const o=a.exposure.languages&&a.exposure.languages.length>0?a.exposure.languages:[{name:"Python",pct:44},{name:"TypeScript",pct:32},{name:"PySpark / SQL",pct:14}],s=["#e05320","#ffffff","#6d7684","#4b5563"],c=o.slice(0,3).map((p,b)=>{const y=s[b]??"#6d7684";return`
            <div class="lizos-arch-meter-row">
              <div class="lizos-arch-meter-head"><span>${r(p.name.toUpperCase())}</span><span style="color:#ffffff;">${p.pct}%</span></div>
              <div class="lizos-arch-meter-track"><span class="lizos-arch-meter-fill" style="width:${p.pct}%;background:${y}"></span></div>
            </div>`}).join("");h.innerHTML=`
          <div class="lizos-arch-head">
            <span>SPEC · STACK MIX</span>
            <span class="lizos-arch-head-accent">52W</span>
          </div>
          <div class="lizos-arch-detail">
            ${c}
          </div>
          <div class="lizos-arch-foot">
            <button type="button" class="lizos-arch-action" data-arch-back>← LIST</button>
            <button type="button" class="lizos-arch-action" data-primary="true" data-arch-slide="4">SLIDE 05 ↓</button>
          </div>
        `;return}if(f.kind==="telemetry"){h.innerHTML=`
          <div class="lizos-arch-head">
            <span>SPEC · TELEMETRY</span>
            <span class="lizos-arch-head-accent">ONLINE</span>
          </div>
          <div class="lizos-arch-detail">
            <div class="lizos-arch-kv"><span style="color:#6d7684;">ACTIVE</span><span style="color:#ffffff;">${a.exposure.activeDays} DAYS</span></div>
            <div class="lizos-arch-kv"><span style="color:#6d7684;">COORDS</span><span style="color:#ffffff;">${r(a.coords)}</span></div>
            <div class="lizos-arch-kv"><span style="color:#6d7684;">RECORDS</span><span style="color:#e05320;">${a.exposure.records??0} ENTRIES</span></div>
          </div>
          <div class="lizos-arch-foot">
            <button type="button" class="lizos-arch-action" data-arch-back>← LIST</button>
            <button type="button" class="lizos-arch-action" data-primary="true" data-arch-slide="4">SLIDE 05 ↓</button>
          </div>
        `;return}h.innerHTML=`
        <div class="lizos-arch-head">
          <span>SPEC · METRICS</span>
          <span class="lizos-arch-head-accent">${a.exposure.streak}D STREAK</span>
        </div>
        <div class="lizos-arch-detail">
          <div class="lizos-arch-stat-hero">
            <span class="lizos-arch-stat-num">${n}</span>
            <span style="font-size:8.5px;color:#8e99a8;font-variant-numeric:tabular-nums;">${a.exposure.activeDays} / ${a.exposure.totalDays} DAYS</span>
          </div>
          <div class="lizos-arch-meter-track"><span class="lizos-arch-meter-fill" style="width:${Math.min(100,Math.round(a.exposure.activeDays/a.exposure.totalDays*100))}%"></span></div>
        </div>
        <div class="lizos-arch-foot">
          <button type="button" class="lizos-arch-action" data-arch-back>← LIST</button>
          <button type="button" class="lizos-arch-action" data-primary="true" data-arch-slide="4">SLIDE 05 ↓</button>
        </div>
      `;return}h.innerHTML=`
      <div class="lizos-arch-head">
        <span>04 / EXPOSURE</span>
        <span class="lizos-arch-head-accent">3 ITEMS</span>
      </div>
      <div class="lizos-arch-list" role="listbox" aria-label="Exposure telemetry">
        ${e.map((n,o)=>{const s=o===d;return`
              <button type="button" role="option" class="lizos-arch-item" data-level="1" data-arch-row="${o}" data-active="${s}" aria-selected="${s}">
                <span class="lizos-arch-main">
                  <span class="lizos-arch-code">${n.code}</span>
                  <span class="lizos-arch-name">${n.title}</span>
                </span>
                <span class="lizos-arch-meta">${n.tag}</span>
              </button>
            `}).join("")}
      </div>
      <div class="lizos-arch-foot">
        <button type="button" class="lizos-arch-action" data-arch-back>← CHANNELS</button>
        <span>LIVE TELEMETRY</span>
      </div>
    `},A=()=>{if(!t)return;const a=u[i]??0;if(m("click"),z(1,"latch"),i===0){const e=x()[a];e?.url?t.navigate(e.url):t.scrollToSlide(1)}else if(i===1){const e=t.payload?.essays[a];e?.url?t.navigate(e.url):t.scrollToSlide(2)}else if(i===2){const e=E()[a];e?.url?t.navigate(e.url):t.scrollToSlide(3)}else t.scrollToSlide(4)},k=()=>l===2?(l=1,m("tick"),z(.55,"click"),g(),v(),!0):l===1?(l=0,m("tick"),z(.55,"click"),g(),v(),!0):!1,w=()=>{if(l===0){l=1,m("click"),z(.75,"latch"),g(),v();return}if(l===1){l=2,m("click"),z(.85,"latch"),g(),v();return}m("microTick")};return{id:"archive",mount(a,e){N(),t=e,h=a,a.className="lizos-app-view lizos-archive",a.removeAttribute("style"),a.addEventListener("click",d=>{if(!t)return;const f=d.target instanceof Element?d.target:null;if(!f)return;const n=f.closest("[data-arch-slide]");if(n){m("click"),z(.9,"latch"),t.scrollToSlide(Number(n.dataset.archSlide||1)),t.focusChassis();return}const o=f.closest("[data-arch-open]");if(o?.dataset.archOpen){m("click"),z(1,"latch"),t.navigate(o.dataset.archOpen);return}if(f.closest("[data-arch-back]")){k()||t.goBack(),t.focusChassis();return}const s=f.closest("[data-arch-ch]");if(s){i=Number(s.dataset.archCh||0),l=1,m("click"),z(.75,"latch"),g(),v(),t.focusChassis();return}const c=f.closest("[data-arch-row]");if(c){const p=Number(c.dataset.archRow||0);p===(u[i]??0)?(l=2,m("click"),z(.85,"latch")):(u[i]=p,m("tick"),z(.45,"tick")),g(),v(),t.focusChassis()}},{signal:e.signal}),v()},onActivate(a){if($=!0,a){const e=/^ch:([0-3])(?::(\d+))?$/.exec(a.trim()),d=/^view:([0-2])$/.exec(a.trim());if(e){if(i=Number(e[1]),l=1,e[2]!==void 0){const f=T(i),n=Number(e[2]);u[i]=f>0?Math.max(0,Math.min(f-1,n)):0}}else d&&(l=Number(d[1]))}else l=0;g(),v()},onDeactivate(){$=!1},onDpad(a){if(a==="left")return k();if(a==="right")return w(),!0;const e=a==="up"?-1:1;if(l===0)return i=(i+e+4)%4,m("tick"),z(.45,"tick"),g(),v(),!0;const d=T(i);return d<=0||(u[i]=((u[i]??0)+e+d)%d,m("tick"),z(.45,"tick"),g(),v()),!0},onConfirm(){return l<2?(w(),!0):(A(),!0)},onBack(){return k()},getOsd(a){if(l===0){if(a==="up"||a==="down")return"NAV ↑↓ · 选择内容频道";if(a==="right"||a==="exec")return"ENT / → · 进入频道列表";if(a==="left"||a==="return")return"BACK · 返回 MAIN 主屏"}else if(l===1){if(a==="up"||a==="down")return"NAV ↑↓ · 切换条目并同步右翼";if(a==="right"||a==="exec")return"ENT / → · 检视规格详情";if(a==="left"||a==="return")return"BACK · 返回频道目录"}else{if(a==="up"||a==="down")return"NAV ↑↓ · 切换上一条/下一条";if(a==="exec")return i===3?"ENT · 滑入统计展柜":"ENT · 打开完整页面";if(a==="left"||a==="return")return"BACK · 返回条目列表"}return null},getBadgeText(){const a=t?.payload?.frames?.length||4;return`${String(a).padStart(2,"0")} CH`},destroy(){$=!1,h&&(h.innerHTML=""),h=null,t=null}}}export{V as createArchiveApp};
