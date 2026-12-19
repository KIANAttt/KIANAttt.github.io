import{e as v}from"./tape-player.BLrLr8M3.js";import{e as l}from"./IslandConsoleHub.astro_astro_type_script_index_0_lang.B63pH74K.js";import{p as m}from"./sound.CevPWB1g.js";import"./site.C8XhkuuN.js";import"./motion.BCyKbBJC.js";import"./router.2W7FzLmj.js";const M="lizos-archive-css";function A(){if(typeof document>"u"||document.getElementById(M))return;const t=document.createElement("style");t.id=M,t.textContent=`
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
  `,document.head.appendChild(t)}function F(){let t=null,p=null,$=!1,o=0,i=0;const u=[0,0,0,0],g=()=>{const a=t?.payload;return a?a.frames&&a.frames.length>0?a.frames:[{code:a.selectedCode,title:a.selectedTitle,summary:a.selectedSummary,meta:a.selectedMeta,url:a.selectedUrl||"/writing",kind:"6×6 FRAME"}]:[]},x=()=>{const a=t?.payload;if(!a)return[];const s=a.labs?.[0],c=a.projects?.[0];return[{badge:a.dailyCode,tag:"LOG",title:a.dailyTitle,meta:`${a.dailyFullDate||a.dailyDate} · ${a.dailyMood||"FOCUSED"}`,summary:`随笔日志 · ${a.dailyFullDate||a.dailyDate}`,url:`/daily#${a.dailyCode}`},{badge:s?.code||"EXP-01",tag:"LAB",title:s?.title||"阻尼弹簧与机械棘轮实验台",meta:`${s?.meta||"INTERACTION"} · SPECIMEN`,summary:s?.summary||"阻尼物理与触觉交互实验台",url:s?.url||"/lab"},{badge:c?.vol||a.projectVol,tag:c?.status||a.projectStatus,title:c?.title||a.projectTitle,meta:`PROJECT · ${c?.status||a.projectStatus}`,summary:c?.tagline||"模块化工程实践",url:c?.url||"/projects"}]},S=()=>{const a=t?.payload,s=a?.exposure.events.toLocaleString("en-US")??"1,842",c=a?.exposure.activeDays??268,f=a?.exposure.streak??44,e=a?.exposure.uptimeDays??913;return[{code:"METR",tag:`${f}D`,title:"年度活跃度统计",meta:`${s} EVENTS · ${c}/${a?.exposure.totalDays??0} DAYS`,kind:"metrics"},{code:"STCK",tag:"TS 48%",title:"技术栈分布光谱",meta:"TS 48% · RS 22% · MDX 20%",kind:"stack"},{code:"TELE",tag:`${e}D`,title:"仪器运行遥测",meta:`UPTIME ${e}D · ${a?.coords||"31.23°N 121.47°E"}`,kind:"telemetry"}]},w=a=>a===0?g().length:a===1?Math.min(4,t?.payload?.essays.length??0):a===2?x().length:S().length,y=()=>{if(!t||!$)return;const a=u[i]??0;if(t.syncRightWingChannel(i,a),o===0)t.setModeLabel("ARCHIVE"),t.setDockHint("↑↓ CH · → / ● ENTER · ← MAIN"),t.setSoftAction('<span class="text-[#E05320]">●</span> CH');else if(o===1)t.setModeLabel(`CH·0${i+1}`),t.setDockHint("↑↓ ITEM · ← CH · → / ● INSP"),t.setSoftAction('<span class="text-[#E05320]">●</span> INSP');else{const s=i===0?g()[a]?.code||"01":i===1?t.payload?.essays[a]?.code||"02":i===2?x()[a]?.badge||"03":S()[a]?.code||"STAT";t.setModeLabel(`CH·0${i+1} › ${s}`),t.setDockHint("↑↓ ITEM · ← LIST · ● OPEN"),t.setSoftAction(i===3?'<span class="text-[#E05320]">●</span> SLIDE':'<span class="text-[#E05320]">●</span> OPEN')}},z=()=>{if(!p||!t)return;const a=t.payload;if(!a){p.innerHTML='<div class="lizos-arch-list" style="align-items:center;font-size:9.5px;color:#6d7684;">NO ARCHIVE PAYLOAD</div>';return}if(o===0){const e=g(),d=a.essayCount??a.essays.length,n=[{code:"01",name:"SELECTED",meta:`${e.length} FRM`},{code:"02",name:"WRITING",meta:`${d} ESS`},{code:"03",name:"FIELD",meta:`${x().length} LOG`},{code:"04",name:"EXPOSURE",meta:`${a.exposure.uptimeDays}D`}];p.innerHTML=`
        <div class="lizos-arch-head">
          <span>ARCHIVE // CHANNELS</span>
          <span class="lizos-arch-head-accent">04 CH</span>
        </div>
        <div class="lizos-arch-list" role="listbox" aria-label="Archive channels">
          ${n.map((r,h)=>{const b=h===i;return`
                <button type="button" role="option" class="lizos-arch-item" data-level="0" data-arch-ch="${h}" data-active="${b}" aria-selected="${b}">
                  <span class="lizos-arch-main">
                    <span class="lizos-arch-code">${r.code}</span>
                    <span class="lizos-arch-name">${r.name}</span>
                  </span>
                  <span class="lizos-arch-meta">${r.meta}</span>
                </button>
              `}).join("")}
        </div>
        <div class="lizos-arch-foot">
          <span>L0 · ROOT</span>
          <span>SYNC: RIGHT WING</span>
        </div>
      `;return}if(i===0){const e=g(),d=Math.max(0,Math.min(e.length-1,u[0]??0));u[0]=d;const n=e[d];if(!n)return;if(o===2){p.innerHTML=`
          <div class="lizos-arch-head">
            <span>SPEC · ${l(n.code)}</span>
            <span class="lizos-arch-head-accent">0${d+1}/0${e.length}</span>
          </div>
          <div class="lizos-arch-detail">
            <div class="lizos-arch-detail-title">${l(n.title)}</div>
            <p class="lizos-arch-detail-summary">${l(n.summary||n.meta)}</p>
          </div>
          <div class="lizos-arch-foot">
            <button type="button" class="lizos-arch-action" data-arch-back>← LIST</button>
            <span class="lizos-arch-actions">
              <button type="button" class="lizos-arch-action" data-arch-slide="1">SLIDE ↓</button>
              <button type="button" class="lizos-arch-action" data-primary="true" data-arch-open="${l(n.url)}">OPEN ↗</button>
            </span>
          </div>
        `;return}const r=4,h=d>=r?d-r+1:0,b=e.slice(h,h+r);p.innerHTML=`
        <div class="lizos-arch-head">
          <span>01 / SELECTED</span>
          <span class="lizos-arch-head-accent">0${d+1}/0${e.length}</span>
        </div>
        <div class="lizos-arch-list" role="listbox" aria-label="Selected frames">
          ${b.map((E,T)=>{const L=h+T,I=L===d;return`
                <button type="button" role="option" class="lizos-arch-item" data-level="1" data-arch-row="${L}" data-active="${I}" aria-selected="${I}">
                  <span class="lizos-arch-main">
                    <span class="lizos-arch-code">${l(E.code)}</span>
                    <span class="lizos-arch-name">${l(E.title)}</span>
                  </span>
                  <span class="lizos-arch-meta">→</span>
                </button>
              `}).join("")}
        </div>
        <div class="lizos-arch-foot">
          <button type="button" class="lizos-arch-action" data-arch-back>← CHANNELS</button>
          <span>6×6 VIEWFINDER</span>
        </div>
      `;return}if(i===1){const e=a.essays.slice(0,4),d=a.essayCount??a.essays.length,n=Math.max(0,Math.min(e.length-1,u[1]??0));u[1]=n;const r=e[n];if(o===2&&r){p.innerHTML=`
          <div class="lizos-arch-head">
            <span>SPEC · ${l(r.code)}</span>
            <span class="lizos-arch-head-accent">${l(r.meta)}</span>
          </div>
          <div class="lizos-arch-detail">
            <div class="lizos-arch-detail-title">${l(r.title)}</div>
            <p class="lizos-arch-detail-summary">${l(r.summary||r.url)}</p>
          </div>
          <div class="lizos-arch-foot">
            <button type="button" class="lizos-arch-action" data-arch-back>← LIST</button>
            <span class="lizos-arch-actions">
              <button type="button" class="lizos-arch-action" data-arch-slide="2">SLIDE ↓</button>
              <button type="button" class="lizos-arch-action" data-primary="true" data-arch-open="${l(r.url)}">READ ↗</button>
            </span>
          </div>
        `;return}p.innerHTML=`
        <div class="lizos-arch-head">
          <span>02 / WRITING</span>
          <span class="lizos-arch-head-accent">${d} FILES</span>
        </div>
        <div class="lizos-arch-list" role="listbox" aria-label="Writing essays">
          ${e.map((h,b)=>{const E=b===n,T=l((h.meta||"").trim().replace(/\s*MIN$/i,"m")||"12m");return`
                <button type="button" role="option" class="lizos-arch-item" data-level="1" data-arch-row="${b}" data-active="${E}" aria-selected="${E}">
                  <span class="lizos-arch-main">
                    <span class="lizos-arch-code">${l(h.code)}</span>
                    <span class="lizos-arch-name">${l(h.title)}</span>
                  </span>
                  <span class="lizos-arch-meta">${T}</span>
                </button>
              `}).join("")}
        </div>
        <div class="lizos-arch-foot">
          <button type="button" class="lizos-arch-action" data-arch-back>← CHANNELS</button>
          <button type="button" class="lizos-arch-action" data-arch-open="/writing">ALL ↗</button>
        </div>
      `;return}if(i===2){const e=x(),d=Math.max(0,Math.min(e.length-1,u[2]??0));u[2]=d;const n=e[d];if(o===2&&n){p.innerHTML=`
          <div class="lizos-arch-head">
            <span>SPEC · ${l(n.badge)}</span>
            <span class="lizos-arch-head-accent">${l(n.tag)}</span>
          </div>
          <div class="lizos-arch-detail">
            <div class="lizos-arch-detail-title">${l(n.title)}</div>
            <p class="lizos-arch-detail-summary">${l(n.summary)}</p>
          </div>
          <div class="lizos-arch-foot">
            <button type="button" class="lizos-arch-action" data-arch-back>← LIST</button>
            <span class="lizos-arch-actions">
              <button type="button" class="lizos-arch-action" data-arch-slide="3">SLIDE ↓</button>
              <button type="button" class="lizos-arch-action" data-primary="true" data-arch-open="${l(n.url)}">OPEN ↗</button>
            </span>
          </div>
        `;return}p.innerHTML=`
        <div class="lizos-arch-head">
          <span>03 / FIELD</span>
          <span class="lizos-arch-head-accent">3 LOGS</span>
        </div>
        <div class="lizos-arch-list" role="listbox" aria-label="Field entries">
          ${e.map((r,h)=>{const b=h===d;return`
                <button type="button" role="option" class="lizos-arch-item" data-level="1" data-arch-row="${h}" data-active="${b}" aria-selected="${b}">
                  <span class="lizos-arch-main">
                    <span class="lizos-arch-code">${l(r.badge)}</span>
                    <span class="lizos-arch-name">${l(r.title)}</span>
                  </span>
                  <span class="lizos-arch-meta">${l(r.tag)}</span>
                </button>
              `}).join("")}
        </div>
        <div class="lizos-arch-foot">
          <button type="button" class="lizos-arch-action" data-arch-back>← CHANNELS</button>
          <span>LOG · LAB · PROJ</span>
        </div>
      `;return}const s=S(),c=Math.max(0,Math.min(s.length-1,u[3]??0));u[3]=c;const f=s[c];if(o===2&&f){const e=a.exposure.events.toLocaleString("en-US");if(f.kind==="stack"){p.innerHTML=`
          <div class="lizos-arch-head">
            <span>SPEC · STACK MIX</span>
            <span class="lizos-arch-head-accent">52W</span>
          </div>
          <div class="lizos-arch-detail">
            <div class="lizos-arch-meter-row">
              <div class="lizos-arch-meter-head"><span>TYPESCRIPT</span><span style="color:#ffffff;">48%</span></div>
              <div class="lizos-arch-meter-track"><span class="lizos-arch-meter-fill" style="width:48%"></span></div>
            </div>
            <div class="lizos-arch-meter-row">
              <div class="lizos-arch-meter-head"><span>RUST / AUDIO</span><span style="color:#ffffff;">22%</span></div>
              <div class="lizos-arch-meter-track"><span class="lizos-arch-meter-fill" style="width:22%;background:#ffffff"></span></div>
            </div>
            <div class="lizos-arch-meter-row">
              <div class="lizos-arch-meter-head"><span>ASTRO / MDX</span><span style="color:#ffffff;">20%</span></div>
              <div class="lizos-arch-meter-track"><span class="lizos-arch-meter-fill" style="width:20%;background:#6d7684"></span></div>
            </div>
          </div>
          <div class="lizos-arch-foot">
            <button type="button" class="lizos-arch-action" data-arch-back>← LIST</button>
            <button type="button" class="lizos-arch-action" data-primary="true" data-arch-slide="4">SLIDE 05 ↓</button>
          </div>
        `;return}if(f.kind==="telemetry"){p.innerHTML=`
          <div class="lizos-arch-head">
            <span>SPEC · TELEMETRY</span>
            <span class="lizos-arch-head-accent">ONLINE</span>
          </div>
          <div class="lizos-arch-detail">
            <div class="lizos-arch-kv"><span style="color:#6d7684;">UPTIME</span><span style="color:#ffffff;">${a.exposure.uptimeDays} DAYS</span></div>
            <div class="lizos-arch-kv"><span style="color:#6d7684;">COORDS</span><span style="color:#ffffff;">${l(a.coords)}</span></div>
            <div class="lizos-arch-kv"><span style="color:#6d7684;">RECORDS</span><span style="color:#e05320;">${a.exposure.records??7} ENTRIES</span></div>
          </div>
          <div class="lizos-arch-foot">
            <button type="button" class="lizos-arch-action" data-arch-back>← LIST</button>
            <button type="button" class="lizos-arch-action" data-primary="true" data-arch-slide="4">SLIDE 05 ↓</button>
          </div>
        `;return}p.innerHTML=`
        <div class="lizos-arch-head">
          <span>SPEC · METRICS</span>
          <span class="lizos-arch-head-accent">${a.exposure.streak}D STREAK</span>
        </div>
        <div class="lizos-arch-detail">
          <div class="lizos-arch-stat-hero">
            <span class="lizos-arch-stat-num">${e}</span>
            <span style="font-size:8.5px;color:#8e99a8;font-variant-numeric:tabular-nums;">${a.exposure.activeDays} / ${a.exposure.totalDays} DAYS</span>
          </div>
          <div class="lizos-arch-meter-track"><span class="lizos-arch-meter-fill" style="width:${Math.min(100,Math.round(a.exposure.activeDays/a.exposure.totalDays*100))}%"></span></div>
        </div>
        <div class="lizos-arch-foot">
          <button type="button" class="lizos-arch-action" data-arch-back>← LIST</button>
          <button type="button" class="lizos-arch-action" data-primary="true" data-arch-slide="4">SLIDE 05 ↓</button>
        </div>
      `;return}p.innerHTML=`
      <div class="lizos-arch-head">
        <span>04 / EXPOSURE</span>
        <span class="lizos-arch-head-accent">3 ITEMS</span>
      </div>
      <div class="lizos-arch-list" role="listbox" aria-label="Exposure telemetry">
        ${s.map((e,d)=>{const n=d===c;return`
              <button type="button" role="option" class="lizos-arch-item" data-level="1" data-arch-row="${d}" data-active="${n}" aria-selected="${n}">
                <span class="lizos-arch-main">
                  <span class="lizos-arch-code">${e.code}</span>
                  <span class="lizos-arch-name">${e.title}</span>
                </span>
                <span class="lizos-arch-meta">${e.tag}</span>
              </button>
            `}).join("")}
      </div>
      <div class="lizos-arch-foot">
        <button type="button" class="lizos-arch-action" data-arch-back>← CHANNELS</button>
        <span>LIVE TELEMETRY</span>
      </div>
    `},D=()=>{if(!t)return;const a=u[i]??0;if(m("click"),v(1,"latch"),i===0){const s=g()[a];s?.url?t.navigate(s.url):t.scrollToSlide(1)}else if(i===1){const s=t.payload?.essays[a];s?.url?t.navigate(s.url):t.scrollToSlide(2)}else if(i===2){const s=x()[a];s?.url?t.navigate(s.url):t.scrollToSlide(3)}else t.scrollToSlide(4)},k=()=>o===2?(o=1,m("tick"),v(.55,"click"),y(),z(),!0):o===1?(o=0,m("tick"),v(.55,"click"),y(),z(),!0):!1,C=()=>{if(o===0){o=1,m("click"),v(.75,"latch"),y(),z();return}if(o===1){o=2,m("click"),v(.85,"latch"),y(),z();return}m("microTick")};return{id:"archive",mount(a,s){A(),t=s,p=a,a.className="lizos-app-view lizos-archive",a.removeAttribute("style"),a.addEventListener("click",c=>{if(!t)return;const f=c.target instanceof Element?c.target:null;if(!f)return;const e=f.closest("[data-arch-slide]");if(e){m("click"),v(.9,"latch"),t.scrollToSlide(Number(e.dataset.archSlide||1)),t.focusChassis();return}const d=f.closest("[data-arch-open]");if(d?.dataset.archOpen){m("click"),v(1,"latch"),t.navigate(d.dataset.archOpen);return}if(f.closest("[data-arch-back]")){k()||t.goBack(),t.focusChassis();return}const n=f.closest("[data-arch-ch]");if(n){i=Number(n.dataset.archCh||0),o=1,m("click"),v(.75,"latch"),y(),z(),t.focusChassis();return}const r=f.closest("[data-arch-row]");if(r){const h=Number(r.dataset.archRow||0);h===(u[i]??0)?(o=2,m("click"),v(.85,"latch")):(u[i]=h,m("tick"),v(.45,"tick")),y(),z(),t.focusChassis()}},{signal:s.signal}),z()},onActivate(a){if($=!0,a){const s=/^ch:([0-3])(?::(\d+))?$/.exec(a.trim()),c=/^view:([0-2])$/.exec(a.trim());if(s){if(i=Number(s[1]),o=1,s[2]!==void 0){const f=w(i),e=Number(s[2]);u[i]=f>0?Math.max(0,Math.min(f-1,e)):0}}else c&&(o=Number(c[1]))}else o=0;y(),z()},onDeactivate(){$=!1},onDpad(a){if(a==="left")return k();if(a==="right")return C(),!0;const s=a==="up"?-1:1;if(o===0)return i=(i+s+4)%4,m("tick"),v(.45,"tick"),y(),z(),!0;const c=w(i);return c<=0||(u[i]=((u[i]??0)+s+c)%c,m("tick"),v(.45,"tick"),y(),z()),!0},onConfirm(){return o<2?(C(),!0):(D(),!0)},onBack(){return k()},getOsd(a){if(o===0){if(a==="up"||a==="down")return"NAV ↑↓ · 选择内容频道";if(a==="right"||a==="exec")return"ENT / → · 进入频道列表";if(a==="left"||a==="return")return"BACK · 返回 MAIN 主屏"}else if(o===1){if(a==="up"||a==="down")return"NAV ↑↓ · 切换条目并同步右翼";if(a==="right"||a==="exec")return"ENT / → · 检视规格详情";if(a==="left"||a==="return")return"BACK · 返回频道目录"}else{if(a==="up"||a==="down")return"NAV ↑↓ · 切换上一条/下一条";if(a==="exec")return i===3?"ENT · 滑入统计展柜":"ENT · 打开完整页面";if(a==="left"||a==="return")return"BACK · 返回条目列表"}return null},getBadgeText(){const a=t?.payload?.frames?.length||4;return`${String(a).padStart(2,"0")} CH`},destroy(){$=!1,p&&(p.innerHTML=""),p=null,t=null}}}export{F as createArchiveApp};
