import{e as p,c as I}from"./tape-player.BLrLr8M3.js";import{c as D,a as M,p as l,g as k}from"./sound.CevPWB1g.js";import{b as O,e as V,g as F}from"./IslandConsoleHub.astro_astro_type_script_index_0_lang.B63pH74K.js";import"./site.C8XhkuuN.js";import"./motion.BCyKbBJC.js";import"./router.2W7FzLmj.js";function X({host:n,listenerSignal:t,wireReturnButton:T,getVfsNodeCount:h}){let e=null;t.addEventListener("abort",()=>{e!==null&&window.clearTimeout(e)},{once:!0});const a=document.createElement("div");a.className="wing-app-panel wing-app-panel--left",a.innerHTML=`
    <div class="wing-app-list" role="group" aria-label="硬件控制开关">
      <button type="button" class="wing-app-btn" data-wing-sys="volume">
        <span class="wing-app-btn-lead">
          <span class="wing-app-num">01</span>
          <span class="wing-app-title">VOLUME</span>
        </span>
        <span class="wing-app-val" data-wing-sys-vol>75%</span>
      </button>
      <button type="button" class="wing-app-btn" data-wing-sys="chassis">
        <span class="wing-app-btn-lead">
          <span class="wing-app-num">02</span>
          <span class="wing-app-title">CHASSIS</span>
        </span>
        <span class="wing-app-val" data-wing-sys-theme>TP-7</span>
      </button>
      <button type="button" class="wing-app-btn" data-wing-sys="fx">
        <span class="wing-app-btn-lead">
          <span class="wing-app-num">03</span>
          <span class="wing-app-title">OPTIC FX</span>
        </span>
        <span class="wing-app-val" data-wing-sys-fx>OPTIC</span>
      </button>
      <button type="button" class="wing-app-btn" data-wing-sys="scanline">
        <span class="wing-app-btn-lead">
          <span class="wing-app-num">04</span>
          <span class="wing-app-title">SCANLINE</span>
        </span>
        <span class="wing-app-val" data-wing-sys-scan>ON</span>
      </button>
      <button type="button" class="wing-app-btn" data-wing-sys="standby">
        <span class="wing-app-btn-lead">
          <span class="wing-app-num">05</span>
          <span class="wing-app-title">STANDBY</span>
        </span>
        <span class="wing-app-val">TP-7 ↗</span>
      </button>
    </div>
    ${O()}
  `;const o=a.querySelector("[data-wing-sys-vol]"),g=a.querySelector("[data-wing-sys-theme]"),w=a.querySelector("[data-wing-sys-fx]"),r=a.querySelector("[data-wing-sys-scan]");a.querySelector('[data-wing-sys="volume"]')?.addEventListener("click",()=>{(k()>=.99?D(0):M(1))>0&&l("tick"),p(.7,"latch"),i(),n.focusChassis()},{signal:t}),a.querySelector('[data-wing-sys="chassis"]')?.addEventListener("click",()=>{l("toggle"),p(.9,"latch");const c=document.querySelector("[data-theme-toggle]");c?c.click():(document.documentElement.classList.toggle("dark"),window.dispatchEvent(new CustomEvent("archive:theme-change"))),e!==null&&window.clearTimeout(e),e=window.setTimeout(()=>{e=null,t.aborted||i()},25),n.focusChassis()},{signal:t}),a.querySelector('[data-wing-sys="fx"]')?.addEventListener("click",()=>{I(),l("tick"),p(1,"shutter"),i(),n.focusChassis()},{signal:t}),a.querySelector('[data-wing-sys="scanline"]')?.addEventListener("click",()=>{n.setScanlinesEnabled(!n.getScanlinesEnabled()),l("toggle"),p(.6,"click"),i(),n.focusChassis()},{signal:t}),a.querySelector('[data-wing-sys="standby"]')?.addEventListener("click",()=>{l("shutter"),p(.95,"shutter"),n.openBootDeck()},{signal:t}),T(a);const s=document.createElement("div");s.className="wing-app-panel wing-app-panel--right",s.innerHTML=`
    <div class="wing-app-kv-grid">
      <div class="wing-app-kv">
        <span class="wing-app-label">UPTIME</span>
        <span class="wing-app-val" data-wing-diag-up>914D</span>
      </div>
      <div class="wing-app-kv">
        <span class="wing-app-label">ACTIVE PIDS</span>
        <span class="wing-app-val" data-wing-diag-pids>0 / 5</span>
      </div>
      <div class="wing-app-kv">
        <span class="wing-app-label">VFS NODES</span>
        <span class="wing-app-val" data-wing-diag-vfs>0</span>
      </div>
      <div class="wing-app-kv">
        <span class="wing-app-label">VOLUME</span>
        <span class="wing-app-val" data-wing-diag-vol>75%</span>
      </div>
      <div class="wing-app-kv">
        <span class="wing-app-label">CHASSIS</span>
        <span class="wing-app-val" data-wing-diag-theme>TP-7</span>
      </div>
      <div class="wing-app-kv">
        <span class="wing-app-label">OPTIC FX</span>
        <span class="wing-app-val" data-wing-diag-fx>OPTIC</span>
      </div>
    </div>
    <div class="wing-app-divider"></div>
    <div class="wing-app-note">
      <span data-wing-diag-coords>${V(n.payload?.coords??"31.23°N 121.47°E")}</span>
      <span>VFS RW · ONLINE</span>
    </div>
  `;const u=s.querySelector("[data-wing-diag-up]"),v=s.querySelector("[data-wing-diag-pids]"),m=s.querySelector("[data-wing-diag-vfs]"),y=s.querySelector("[data-wing-diag-vol]"),b=s.querySelector("[data-wing-diag-theme]"),f=s.querySelector("[data-wing-diag-fx]"),i=()=>{const d=typeof document<"u"&&document.documentElement.classList.contains("dark")?"907X":"TP-7",E=Math.round(k()*100),S=E>0?`${E}%`:"MUTE",x=F(),L=n.getScanlinesEnabled()?"ON":"OFF",q=n.stats.getState().uptimeDays??n.payload?.exposure.uptimeDays??914,C=n.proc.list(),P=C.filter(N=>N.state==="RUNNING").length;o&&(o.textContent=S),g&&(g.textContent=d),w&&(w.textContent=x),r&&(r.textContent=L),u&&(u.textContent=`${q}D`),v&&(v.textContent=`${P} / ${C.length}`),m&&(m.textContent=String(h())),y&&(y.textContent=S),b&&(b.textContent=d),f&&(f.textContent=x)};return{leftEl:a,rightEl:s,update:i}}export{X as createPanel};
