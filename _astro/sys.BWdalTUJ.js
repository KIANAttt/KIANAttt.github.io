import{e as o,c as O,a as V,F as u,s as L}from"./tape-player.__Pv33os.js";import{p as i,b as A,t as R,a as F,g as U}from"./sound.CevPWB1g.js";import"./site.2oQ2yeHP.js";import"./motion.gp2cn7b3.js";const P="lizos-sys-css";function H(){if(typeof document>"u"||document.getElementById(P))return;const e=document.createElement("style");e.id=P,e.textContent=`
    .lizos-sys {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 4px;
      height: 100%;
      min-height: 0;
      width: 100%;
      background: #07080a;
      color: #ffffff;
    }
    .lizos-sys-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 2px 0 5px;
      border-bottom: 1px solid #171a21;
      font-size: 8.5px;
      font-weight: 600;
      letter-spacing: 0.12em;
      color: #6d7684;
      flex-shrink: 0;
    }
    .lizos-sys-list {
      flex: 1;
      min-height: 0;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 3px;
    }
    .lizos-sys-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      width: 100%;
      padding: 4.5px 4px 4.5px 10px;
      border: 0;
      background: transparent;
      box-shadow: inset 3px 0 0 transparent;
      color: #6d7684;
      font-size: 10.5px;
      font-weight: 500;
      letter-spacing: 0.06em;
      line-height: 1.25;
      text-align: left;
      cursor: pointer;
      transition: color 100ms ease, box-shadow 100ms ease;
    }
    .lizos-sys-row:hover {
      color: #c7d0dc;
    }
    .lizos-sys-row[data-active="true"] {
      color: #ffffff;
      font-weight: 700;
      box-shadow: inset 3px 0 0 #e05320;
    }
    .lizos-sys-row:focus-visible {
      outline: 1px solid #e05320;
      outline-offset: -1px;
    }
    .lizos-sys-label {
      display: inline-flex;
      align-items: baseline;
      gap: 7px;
      min-width: 0;
    }
    .lizos-sys-num {
      font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
      font-size: 8.5px;
      font-weight: 600;
      color: #525b69;
      font-variant-numeric: tabular-nums;
      flex-shrink: 0;
    }
    .lizos-sys-row[data-active="true"] .lizos-sys-num {
      color: #e05320;
    }
    .lizos-sys-val {
      font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
      font-size: 9.5px;
      font-weight: 600;
      letter-spacing: 0.06em;
      font-variant-numeric: tabular-nums;
      color: #8e99a8;
      white-space: nowrap;
      flex-shrink: 0;
    }
    .lizos-sys-row[data-active="true"] .lizos-sys-val {
      color: #e05320;
    }
    .lizos-sys-diag {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 5px 0 1px;
      border-top: 1px solid #171a21;
      font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
      font-size: 8px;
      letter-spacing: 0.07em;
      color: #525b69;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      flex-shrink: 0;
    }
    @media (prefers-reduced-motion: reduce) {
      .lizos-sys-row {
        transition: none;
      }
    }
  `,document.head.appendChild(e)}function q(e=V()){return u.find(r=>r.id===e)?.label??e.toUpperCase()}function Y(){let e=null,r=null,n=0,p=[],d=null,f=null,y=null,m=null,g=null,b=null,w=null,v=null,S=null,x=null;const k=6,a=()=>{if(!e)return;const s=document.documentElement.classList.contains("dark"),t=Math.round(U()*100),c=t>0?`${t}%`:"MUTE",l=q(),E=e.getScanlinesEnabled(),T=e.payload?.exposure.uptimeDays??913,C=e.getTapeState().playing,N=e.proc.list(),M=N.filter(z=>z.state==="RUNNING").length;d&&(d.textContent=c),f&&(f.textContent=s?"907X DARK":"TP-7 SILVER"),y&&(y.textContent=l),m&&(m.textContent=E?"ON":"OFF"),g&&(g.textContent=`${M} RUNNING · VIEW`),b&&(b.textContent=`CPU:120HZ · AUD:${C?"ACT":c} · PROC:${M}/${N.length} · UP:${T}D`),p.forEach((z,I)=>{const D=I===n;z.dataset.active=String(D),z.setAttribute("aria-selected",String(D))})},h=(s,t,c)=>{if(e){if(s===0)c?R():F(t)>0&&i("tick"),o(.75,"latch");else if(s===1){i("toggle"),o(.9,"latch");const l=document.querySelector("[data-theme-toggle]");l?l.click():(document.documentElement.classList.toggle("dark"),window.dispatchEvent(new CustomEvent("archive:theme-change")))}else if(s===2){if(t===1)O();else{const l=V(),E=u.findIndex(C=>C.id===l),T=u[(E-1+u.length)%u.length]?.id??"wave";L(T)}i("tick"),o(1,"shutter")}else if(s===3)e.setScanlinesEnabled(!e.getScanlinesEnabled()),i("toggle"),o(.6,"click");else if(s===4){i("latch"),o(.75,"latch"),e.openApp("term",{pushHistory:!0,subLaunch:"ps"});return}else s===5&&(i("shutter"),o(.95,"shutter"),e.openBootDeck());window.setTimeout(()=>{e?.signal.aborted||a()},25)}};return{id:"sys",mount(s,t){H(),e=t,r=s,s.className="lizos-app-view lizos-sys",s.removeAttribute("style"),s.innerHTML=`
        <div class="lizos-sys-head">
          <span>SYS // HARDWARE</span>
          <span>←→ ADJ · ● SET</span>
        </div>
        <div class="lizos-sys-list" role="listbox" aria-label="Hardware settings">
          <button type="button" role="option" class="lizos-sys-row" data-sys-idx="0" data-active="true">
            <span class="lizos-sys-label"><span class="lizos-sys-num">01</span><span>VOLUME</span></span>
            <span class="lizos-sys-val" data-sys-audio>75%</span>
          </button>
          <button type="button" role="option" class="lizos-sys-row" data-sys-idx="1" data-active="false">
            <span class="lizos-sys-label"><span class="lizos-sys-num">02</span><span>CHASSIS</span></span>
            <span class="lizos-sys-val" data-sys-theme>TP-7 SILVER</span>
          </button>
          <button type="button" role="option" class="lizos-sys-row" data-sys-idx="2" data-active="false">
            <span class="lizos-sys-label"><span class="lizos-sys-num">03</span><span>OPTIC FX</span></span>
            <span class="lizos-sys-val" data-sys-fx>OPTIC</span>
          </button>
          <button type="button" role="option" class="lizos-sys-row" data-sys-idx="3" data-active="false">
            <span class="lizos-sys-label"><span class="lizos-sys-num">04</span><span>SCANLINE</span></span>
            <span class="lizos-sys-val" data-sys-scan>ON</span>
          </button>
          <button type="button" role="option" class="lizos-sys-row" data-sys-idx="4" data-active="false">
            <span class="lizos-sys-label"><span class="lizos-sys-num">05</span><span>PROCS</span></span>
            <span class="lizos-sys-val" data-sys-procs>2 RUNNING · VIEW</span>
          </button>
          <button type="button" role="option" class="lizos-sys-row" data-sys-idx="5" data-active="false">
            <span class="lizos-sys-label"><span class="lizos-sys-num">06</span><span>STANDBY</span></span>
            <span class="lizos-sys-val">TP-7 ↗</span>
          </button>
        </div>
        <div class="lizos-sys-diag" data-sys-diag>
          CPU:120HZ · AUD:75% · PROC:2/5 · UP:913D
        </div>
      `,p=[...s.querySelectorAll("[data-sys-idx]")],d=s.querySelector("[data-sys-audio]"),f=s.querySelector("[data-sys-theme]"),y=s.querySelector("[data-sys-fx]"),m=s.querySelector("[data-sys-scan]"),g=s.querySelector("[data-sys-procs]"),b=s.querySelector("[data-sys-diag]"),p.forEach((c,l)=>{c.addEventListener("click",()=>{n=l,h(l,1,!0),e?.focusChassis()},{signal:t.signal})}),w=A(()=>{t.signal.aborted||a()}),v=t.proc.subscribe(()=>{t.signal.aborted||a()}),S=t.bus.on("sys:scanlines",()=>{t.signal.aborted||a()}),x=new MutationObserver(()=>{t.signal.aborted||a()}),x.observe(document.documentElement,{attributes:!0,attributeFilter:["class"]}),window.addEventListener("liz07:fx-change",a,{signal:t.signal}),window.addEventListener("archive:theme-change",a,{signal:t.signal}),a()},onActivate(){e&&(e.setModeLabel("SYS"),e.setDockHint("↑↓ OPT · ←→ ADJ · ● SET"),e.setSoftAction('<span class="text-[#E05320]">●</span> SET')),a()},onDeactivate(){},onDpad(s){return s==="up"||s==="down"?(n=(n+(s==="up"?-1:1)+k)%k,a(),i("tick"),o(.4,"tick"),!0):s==="right"?(h(n,1,!1),!0):s==="left"&&n<4?(h(n,-1,!1),!0):!1},onConfirm(){return h(n,1,!0),!0},onBack(){return!1},getOsd(s){return s==="up"||s==="down"?"NAV ↑↓ · 选择硬件设置项":s==="left"||s==="right"?"NAV ←→ · 调节音量 / 切换 FX":s==="exec"?n===4?"ENT · 在终端查看进程列表":n===5?"ENT · 唤起 TP-7 待机封面":"ENT · 切换当前硬件选项":s==="return"?"BACK · 返回 MAIN 主屏":null},getBadgeText(){return typeof document<"u"&&document.documentElement.classList.contains("dark")?"907X":"TP-7"},destroy(){w?.(),w=null,v?.(),v=null,S?.(),S=null,x?.disconnect(),x=null,r&&(r.innerHTML=""),r=null,p=[],d=null,f=null,y=null,m=null,g=null,b=null,e=null}}}export{Y as createSysApp};
