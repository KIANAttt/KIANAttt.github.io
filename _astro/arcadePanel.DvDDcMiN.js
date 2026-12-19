import{e as k}from"./tape-player.BLrLr8M3.js";import{p as R}from"./sound.CevPWB1g.js";import{b as T,a as l}from"./IslandConsoleHub.astro_astro_type_script_index_0_lang.B63pH74K.js";import"./site.C8XhkuuN.js";import"./motion.BCyKbBJC.js";import"./router.2W7FzLmj.js";function N({host:r,listenerSignal:u,wireReturnButton:y,getArcadeState:E}){const p=document.createElement("div");p.className="wing-app-panel wing-app-panel--left",p.innerHTML=`
    <div class="wing-app-list" role="group" aria-label="街机卡带控制">
      <button type="button" class="wing-app-btn" data-wing-arcade="launch-tetris" data-active="false">
        <span class="wing-app-btn-lead">
          <span class="wing-app-num">01</span>
          <span class="wing-app-title">TETRIS</span>
        </span>
        <span class="wing-app-val">SRS</span>
      </button>
      <button type="button" class="wing-app-btn" data-wing-arcade="launch-mario" data-active="false">
        <span class="wing-app-btn-lead">
          <span class="wing-app-num">02</span>
          <span class="wing-app-title">MARIO·07</span>
        </span>
        <span class="wing-app-val">1-1</span>
      </button>
      <button type="button" class="wing-app-btn" data-wing-arcade="menu" data-active="true">
        <span class="wing-app-btn-lead">
          <span class="wing-app-num">03</span>
          <span class="wing-app-title">ROM MENU</span>
        </span>
        <span class="wing-app-val">LIST</span>
      </button>
      <button type="button" class="wing-app-btn" data-wing-arcade="restart" data-active="false">
        <span class="wing-app-btn-lead">
          <span class="wing-app-num">04</span>
          <span class="wing-app-title">RESTART</span>
        </span>
        <span class="wing-app-val">RST</span>
      </button>
    </div>
    ${T()}
  `;const d=[...p.querySelectorAll("[data-wing-arcade]")];d.forEach(a=>{a.addEventListener("click",()=>{const e=a.dataset.wingArcade;e&&(R("click"),k(.65,"click"),r.bus.emit("arcade:cmd",{action:e}),r.focusChassis())},{signal:u})}),y(p);const s=document.createElement("div");s.className="wing-app-panel wing-app-panel--right",s.innerHTML=`
    <div class="wing-app-metrics">
      <div class="wing-app-metric">
        <span class="wing-app-metric-label">TETRIS HI</span>
        <span class="wing-app-metric-value" data-wing-arcade-hi-t>00000</span>
      </div>
      <div class="wing-app-metric">
        <span class="wing-app-metric-label">MARIO HI</span>
        <span class="wing-app-metric-value" data-wing-arcade-hi-m>00000</span>
      </div>
      <div class="wing-app-metric">
        <span class="wing-app-metric-label">SESSION</span>
        <span class="wing-app-metric-value" data-wing-arcade-score>00000</span>
      </div>
    </div>
    <div class="wing-app-note">
      <span data-wing-arcade-phase>ROM MENU</span>
      <span>+XP → UNIT-07</span>
    </div>
    <div class="wing-app-divider"></div>
    <div class="wing-app-section">
      <span class="wing-app-label">KEYMAP</span>
      <div class="wing-app-keymap" data-wing-arcade-keymap></div>
    </div>
  `;const g=s.querySelector("[data-wing-arcade-hi-t]"),w=s.querySelector("[data-wing-arcade-hi-m]"),o=s.querySelector("[data-wing-arcade-score]"),m=s.querySelector("[data-wing-arcade-phase]"),n=s.querySelector("[data-wing-arcade-keymap]");let v="";return{leftEl:p,rightEl:s,update:()=>{const a=E();if(d.forEach(i=>{const c=i.dataset.wingArcade;let t;a.phase==="menu"?t=c==="menu":a.game==="tetris"?t=c==="launch-tetris":t=c==="launch-mario",i.dataset.active=String(t)}),g&&(g.textContent=l(a.hiTetris)),w&&(w.textContent=l(a.hiMario)),o&&(o.textContent=l(a.score)),m){const i=a.game==="tetris"?"TETRIS":"MARIO·07";m.textContent=a.phase==="menu"?"ROM MENU":a.phase==="over"?`${i} · OVER`:`${i} · LIVE`}const e=`${a.phase}:${a.game}`;n&&e!==v&&(v=e,a.phase==="menu"?n.innerHTML=`
          <div class="wing-app-keymap-row"><span class="wing-app-key">←→ / ↑↓</span><span>SELECT ROM</span></div>
          <div class="wing-app-keymap-row"><span class="wing-app-key">ENT / 1·2</span><span>BOOT CARTRIDGE</span></div>
          <div class="wing-app-keymap-row"><span class="wing-app-key">BACK</span><span>RETURN MAIN</span></div>
        `:a.phase==="over"?n.innerHTML=`
          <div class="wing-app-keymap-row"><span class="wing-app-key">ENT / R</span><span>RETRY ROM</span></div>
          <div class="wing-app-keymap-row"><span class="wing-app-key">BACK</span><span>ROM MENU</span></div>
        `:a.game==="tetris"?n.innerHTML=`
          <div class="wing-app-keymap-row"><span class="wing-app-key">←→</span><span>MOVE</span><span class="wing-app-key">↑</span><span>ROTATE</span></div>
          <div class="wing-app-keymap-row"><span class="wing-app-key">↓</span><span>SOFT DROP</span><span class="wing-app-key">ENT</span><span>HARD DROP</span></div>
          <div class="wing-app-keymap-row"><span class="wing-app-key">BACK</span><span>ROM MENU</span></div>
        `:n.innerHTML=`
          <div class="wing-app-keymap-row"><span class="wing-app-key">←→ HOLD</span><span>RUN</span><span class="wing-app-key">↑ / ENT</span><span>JUMP</span></div>
          <div class="wing-app-keymap-row"><span class="wing-app-key">?</span><span>COIN</span><span class="wing-app-key">FLAG</span><span>CLEAR</span></div>
          <div class="wing-app-keymap-row"><span class="wing-app-key">BACK</span><span>ROM MENU</span></div>
        `)}}}export{N as createPanel};
