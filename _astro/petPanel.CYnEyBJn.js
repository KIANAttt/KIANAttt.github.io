import{e as i}from"./tape-player.BLrLr8M3.js";import{p as l}from"./sound.CevPWB1g.js";import{b as h}from"./IslandConsoleHub.astro_astro_type_script_index_0_lang.B63pH74K.js";import"./site.C8XhkuuN.js";import"./motion.BCyKbBJC.js";import"./router.2W7FzLmj.js";function T({host:e,listenerSignal:p,wireReturnButton:x,resolvePetMood:y}){const n=document.createElement("div");n.className="wing-app-panel wing-app-panel--left",n.innerHTML=`
    <div class="wing-app-list" role="group" aria-label="UNIT-07 照护指令">
      <button type="button" class="wing-app-btn" data-wing-pet="feed">
        <span class="wing-app-btn-lead">
          <span class="wing-app-num">01</span>
          <span class="wing-app-title">FEED</span>
        </span>
        <span class="wing-app-val">+22 EN</span>
      </button>
      <button type="button" class="wing-app-btn" data-wing-pet="ping">
        <span class="wing-app-btn-lead">
          <span class="wing-app-num">02</span>
          <span class="wing-app-title">PING</span>
        </span>
        <span class="wing-app-val">+10 XP</span>
      </button>
      <button type="button" class="wing-app-btn" data-wing-pet="sleep" data-active="false">
        <span class="wing-app-btn-lead">
          <span class="wing-app-num">03</span>
          <span class="wing-app-title" data-wing-pet-sleep-label>SLEEP</span>
        </span>
        <span class="wing-app-val" data-wing-pet-sleep-state>AWAKE</span>
      </button>
      <button type="button" class="wing-app-btn" data-wing-pet="cat">
        <span class="wing-app-btn-lead">
          <span class="wing-app-num">04</span>
          <span class="wing-app-title">CAT /sys/pet.json</span>
        </span>
        <span class="wing-app-val">TERM</span>
      </button>
    </div>
    ${h()}
  `;const c=n.querySelector('[data-wing-pet="sleep"]'),r=n.querySelector("[data-wing-pet-sleep-label]"),w=n.querySelector("[data-wing-pet-sleep-state]");n.querySelector('[data-wing-pet="feed"]')?.addEventListener("click",()=>{e.pet.feed(),l("tick"),i(.75,"tick"),e.focusChassis()},{signal:p}),n.querySelector('[data-wing-pet="ping"]')?.addEventListener("click",()=>{e.pet.ping(),l("tick"),i(.65,"tick"),e.focusChassis()},{signal:p}),c?.addEventListener("click",()=>{e.pet.toggleSleep(),l("latch"),i(.8,"latch"),e.focusChassis()},{signal:p}),n.querySelector('[data-wing-pet="cat"]')?.addEventListener("click",()=>{l("latch"),i(.6,"click"),e.openApp("term",{subLaunch:"cat /sys/pet.json"}),e.focusChassis()},{signal:p}),x(n);const t=document.createElement("div");t.className="wing-app-panel wing-app-panel--right",t.innerHTML=`
    <div class="wing-app-bio-head">
      <span class="wing-app-metric-value" data-wing-pet-lvl>LVL 01</span>
      <span class="wing-app-badge" data-wing-pet-mood data-tone="muted">IDLE</span>
    </div>
    <div class="wing-app-bar-group">
      <div class="wing-app-bar-head">
        <span class="wing-app-label">XP</span>
        <span class="wing-app-val" data-wing-pet-xp-text>0 / 100</span>
      </div>
      <div class="wing-app-bar-track" aria-hidden="true">
        <span class="wing-app-bar-fill" data-wing-pet-xp-bar data-tone="accent" style="width: 0%;"></span>
      </div>
    </div>
    <div class="wing-app-bar-group">
      <div class="wing-app-bar-head">
        <span class="wing-app-label">ENERGY</span>
        <span class="wing-app-val" data-wing-pet-en-text>82%</span>
      </div>
      <div class="wing-app-bar-track" aria-hidden="true">
        <span class="wing-app-bar-fill" data-wing-pet-en-bar data-tone="default" style="width: 82%;"></span>
      </div>
    </div>
    <div class="wing-app-kv-grid">
      <div class="wing-app-kv">
        <span class="wing-app-label">FEEDS</span>
        <span class="wing-app-val" data-wing-pet-feeds>00</span>
      </div>
      <div class="wing-app-kv">
        <span class="wing-app-label">LAST ACTION</span>
        <span class="wing-app-val" data-wing-pet-last>BOOT</span>
      </div>
    </div>
  `;const u=t.querySelector("[data-wing-pet-lvl]"),d=t.querySelector("[data-wing-pet-mood]"),b=t.querySelector("[data-wing-pet-xp-text]"),v=t.querySelector("[data-wing-pet-xp-bar]"),E=t.querySelector("[data-wing-pet-en-text]"),g=t.querySelector("[data-wing-pet-en-bar]"),f=t.querySelector("[data-wing-pet-feeds]"),m=t.querySelector("[data-wing-pet-last]");return{leftEl:n,rightEl:t,update:()=>{const a=e.pet.getState(),s=y(a);c&&(c.dataset.active=String(a.sleeping)),r&&(r.textContent=a.sleeping?"WAKE":"SLEEP"),w&&(w.textContent=a.sleeping?"SLEEPING":"AWAKE"),u&&(u.textContent=`LVL ${String(a.level).padStart(2,"0")}`),d&&(d.textContent=s,d.dataset.tone=s==="GROOVE"||s==="HAPPY"||s==="FOCUSED"?"accent":"muted");const S=Math.min(100,Math.max(0,Math.round(a.xp/Math.max(1,a.xpMax)*100)));b&&(b.textContent=`${a.xp} / ${a.xpMax}`),v&&(v.style.width=`${S}%`);const o=Math.min(100,Math.max(0,Math.round(a.energy)));E&&(E.textContent=`${o}%`),g&&(g.style.width=`${o}%`,g.dataset.tone=o<=25?"accent":a.sleeping?"muted":"default"),f&&(f.textContent=String(a.feedCount).padStart(2,"0")),m&&(m.textContent=a.lastAction)}}}export{T as createPanel};
