import{e as p}from"./tape-player.BLrLr8M3.js";import{p as o}from"./sound.CevPWB1g.js";import{b as I,f as b}from"./IslandConsoleHub.astro_astro_type_script_index_0_lang.B63pH74K.js";import"./site.C8XhkuuN.js";import"./motion.BCyKbBJC.js";import"./router.2W7FzLmj.js";const q=[{id:"activity",num:"01",label:"ACTIVITY"},{id:"languages",num:"02",label:"LANGUAGES"},{id:"repos",num:"03",label:"REPOS"}];function H({host:e,listenerSignal:l,wireReturnButton:N,rightStatusEl:E}){const i=document.createElement("div");i.className="wing-app-panel wing-app-panel--left",i.innerHTML=`
    <div class="wing-app-list" role="group" aria-label="Stats 视图镜头">
      ${q.map(t=>`
        <button type="button" class="wing-app-btn" data-wing-stats-lens="${t.id}" data-active="false" aria-pressed="false">
          <span class="wing-app-btn-lead">
            <span class="wing-app-num">${t.num}</span>
            <span class="wing-app-title">${t.label}</span>
          </span>
          <span class="wing-app-val" data-wing-stats-lens-val="${t.id}">--</span>
        </button>
      `).join("")}
    </div>
    <div class="wing-app-section">
      <button type="button" class="wing-app-pill-btn" data-wing-stats-sync>SYNC GITHUB</button>
      <button type="button" class="wing-app-pill-btn" data-wing-stats-heatmap>查看 52 周热力图 ↓</button>
    </div>
    ${I()}
  `;const S=[...i.querySelectorAll("[data-wing-stats-lens]")],r=new Map;q.forEach(t=>{r.set(t.id,i.querySelector(`[data-wing-stats-lens-val="${t.id}"]`))});const g=i.querySelector("[data-wing-stats-sync]"),R=i.querySelector("[data-wing-stats-heatmap]");S.forEach(t=>{t.addEventListener("click",()=>{const s=t.dataset.wingStatsLens;s&&(e.stats.setLens(s),o("tick"),p(.45,"tick"),e.focusChassis())},{signal:l})}),g?.addEventListener("click",()=>{o("latch"),p(.75,"latch"),e.stats.syncGithub(),e.focusChassis()},{signal:l}),R?.addEventListener("click",()=>{o("tick"),p(.55,"click"),e.scrollToSlide(4)},{signal:l}),N(i);const a=document.createElement("div");a.className="wing-app-panel wing-app-panel--right",a.innerHTML=`
    <div class="wing-app-metrics wing-app-metrics--4">
      <div class="wing-app-metric">
        <span class="wing-app-metric-label">EVENTS</span>
        <span class="wing-app-metric-value" data-wing-stats-events>1,842</span>
      </div>
      <div class="wing-app-metric">
        <span class="wing-app-metric-label">STREAK</span>
        <span class="wing-app-metric-value" data-wing-stats-streak>44D</span>
      </div>
      <div class="wing-app-metric">
        <span class="wing-app-metric-label" data-wing-stats-m3-label>ACTIVE</span>
        <span class="wing-app-metric-value" data-wing-stats-m3-val>268D</span>
      </div>
      <div class="wing-app-metric">
        <span class="wing-app-metric-label" data-wing-stats-m4-label>TOP LANG</span>
        <span class="wing-app-metric-value" data-wing-stats-m4-val>TS 48%</span>
      </div>
    </div>
    <form class="wing-app-gh-form" data-wing-gh-form>
      <input
        type="text"
        class="wing-app-gh-input"
        data-wing-gh-input
        placeholder="github handle"
        aria-label="GitHub handle"
        autocomplete="off"
        autocapitalize="off"
        spellcheck="false"
      />
      <button type="submit" class="wing-app-gh-submit" data-wing-gh-submit>SYNC</button>
      <button type="button" class="wing-app-gh-clear" data-wing-gh-clear hidden>CLR</button>
    </form>
    <div class="wing-app-note">
      <span data-wing-stats-note-left>LOCAL TELEMETRY</span>
      <span data-wing-stats-note-right>UPTIME 914D</span>
    </div>
  `;const h=a.querySelector("[data-wing-stats-events]"),y=a.querySelector("[data-wing-stats-streak]"),d=a.querySelector("[data-wing-stats-m3-label]"),u=a.querySelector("[data-wing-stats-m3-val]"),m=a.querySelector("[data-wing-stats-m4-label]"),w=a.querySelector("[data-wing-stats-m4-val]"),G=a.querySelector("[data-wing-gh-form]"),n=a.querySelector("[data-wing-gh-input]"),C=a.querySelector("[data-wing-gh-submit]"),v=a.querySelector("[data-wing-gh-clear]"),L=a.querySelector("[data-wing-stats-note-left]"),T=a.querySelector("[data-wing-stats-note-right]");return n?.addEventListener("keydown",t=>{t.stopPropagation()},{signal:l}),n?.addEventListener("keyup",t=>{t.stopPropagation()},{signal:l}),G?.addEventListener("submit",t=>{t.preventDefault();const s=n?.value.trim()??"";o("latch"),p(.75,"latch"),e.stats.syncGithub(s||void 0),n?.blur(),e.focusChassis()},{signal:l}),v?.addEventListener("click",()=>{e.stats.resetLocal(),n&&(n.value=""),o("tick"),p(.5,"click"),e.focusChassis()},{signal:l}),{leftEl:i,rightEl:a,update:()=>{const t=e.stats.getState(),s=t.languages[0]??{name:"TS",pct:48},c=t.source==="github"&&!!t.handle;S.forEach(f=>{const k=f.dataset.wingStatsLens===t.lens;f.dataset.active=String(k),f.setAttribute("aria-pressed",String(k))});const x=r.get("activity"),A=r.get("languages"),$=r.get("repos");x&&(x.textContent=b(t.events)),A&&(A.textContent=`${s.name} ${s.pct}%`),$&&($.textContent=`${t.publicRepos}R`),g&&(g.textContent=t.syncing?"SYNCING...":"SYNC GITHUB",g.dataset.active=String(c||t.syncing)),e.getActiveApp()==="stats"&&E&&(E.textContent=c?`GITHUB @${t.handle}`:"LOCAL"),h&&(h.textContent=b(t.events)),y&&(y.textContent=`${t.streak}D`),c?(d&&(d.textContent="REPOS"),u&&(u.textContent=String(t.publicRepos)),m&&(m.textContent="★ STARS"),w&&(w.textContent=b(t.totalStars))):(d&&(d.textContent="REPOS/ACT"),u&&(u.textContent=`${t.activeDays}D`),m&&(m.textContent="TOP LANG"),w&&(w.textContent=`${s.name} ${s.pct}%`)),n&&document.activeElement!==n&&(n.value=t.handle||""),C&&(C.textContent=t.syncing?"...":"SYNC"),v&&(v.hidden=!(c||t.handle)),L&&(L.textContent=t.error?t.error:c?`@${t.handle} · ${t.recentCommits} COMMITS`:"LOCAL TELEMETRY"),T&&(T.textContent=c?`${t.followers} FOLLOWERS`:`UPTIME ${t.uptimeDays}D`)}}}export{H as createPanel};
