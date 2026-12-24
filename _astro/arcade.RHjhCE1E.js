const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["_astro/tetris.Bi4PPiuj.js","_astro/IslandConsoleHub.astro_astro_type_script_index_0_lang.BuTfBypg.js","_astro/router.2W7FzLmj.js","_astro/tape-player.Clm5G_Gk.js","_astro/site.2oQ2yeHP.js","_astro/motion.CseWOWQ-.js","_astro/sound.CevPWB1g.js","_astro/prose.Ceq7RY-R.js","_astro/mario.DMK65I8q.js"])))=>i.map(i=>d[i]);
import{A as Z,r as oe,_ as ee,T as ce,M as de}from"./IslandConsoleHub.astro_astro_type_script_index_0_lang.BuTfBypg.js";import{p as S}from"./sound.CevPWB1g.js";import{e as R}from"./tape-player.Clm5G_Gk.js";import"./router.2W7FzLmj.js";import"./motion.CseWOWQ-.js";import"./prose.Ceq7RY-R.js";import"./site.2oQ2yeHP.js";const te="lizos-arcade-css";function ue(){if(typeof document>"u"||document.getElementById(te))return;const c=document.createElement("style");c.id=te,c.textContent=`
    .lizos-arcade-root {
      display: flex;
      flex-direction: column;
      width: 100%;
      height: 100%;
      min-height: 0;
      overflow: hidden;
      position: relative;
      background: #07080A;
      color: #F3F5F8;
    }
    .lizos-arcade-menu {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      flex: 1;
      min-height: 0;
      gap: 6px;
    }
    .lizos-arcade-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      padding-bottom: 4px;
      border-bottom: 1px solid #1E222B;
      font-size: 8px;
      line-height: 1;
      letter-spacing: 0.12em;
      color: #6D7684;
      flex-shrink: 0;
    }
    .lizos-arcade-cart-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 8px;
      flex: 1;
      min-height: 0;
    }
    .lizos-arcade-cart {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      min-width: 0;
      min-height: 0;
      padding: 7px 8px 6px;
      border-radius: 4px;
      border: 1px solid #1E222B;
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.025) 0%, rgba(7, 8, 10, 0.96) 100%);
      text-align: left;
      cursor: pointer;
      position: relative;
      transition: border-color 120ms ease, background-color 120ms ease, box-shadow 120ms ease;
    }
    .lizos-arcade-cart:hover {
      border-color: #384152;
      background: linear-gradient(180deg, rgba(255, 255, 255, 0.04) 0%, rgba(10, 12, 16, 0.98) 100%);
    }
    .lizos-arcade-cart[data-active="true"] {
      border-color: rgba(224, 83, 32, 0.78);
      background: linear-gradient(180deg, rgba(224, 83, 32, 0.12) 0%, rgba(7, 8, 10, 0.98) 72%);
      box-shadow: inset 0 2px 0 #E05320, 0 0 14px -6px rgba(224, 83, 32, 0.45);
    }
    .lizos-arcade-cart:focus-visible {
      outline: 1px solid #E05320;
      outline-offset: -1px;
    }
    .lizos-arcade-cart-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      width: 100%;
    }
    .lizos-arcade-cart-num {
      font-size: 8px;
      font-weight: 700;
      letter-spacing: 0.12em;
      color: #6D7684;
    }
    .lizos-arcade-cart[data-active="true"] .lizos-arcade-cart-num {
      color: #E05320;
    }
    .lizos-arcade-cart-ribs {
      display: flex;
      flex-direction: column;
      gap: 1.5px;
      flex: 1;
      max-width: 44px;
      opacity: 0.45;
    }
    .lizos-arcade-cart-ribs span {
      display: block;
      height: 1px;
      width: 100%;
      background: #464E5C;
    }
    .lizos-arcade-cart[data-active="true"] .lizos-arcade-cart-ribs span {
      background: rgba(224, 83, 32, 0.55);
    }
    .lizos-arcade-cart-led {
      width: 5px;
      height: 5px;
      border-radius: 999px;
      background: #252A34;
      flex-shrink: 0;
    }
    .lizos-arcade-cart[data-active="true"] .lizos-arcade-cart-led {
      background: #E05320;
      box-shadow: 0 0 6px #E05320;
    }
    .lizos-arcade-art {
      display: flex;
      align-items: center;
      justify-content: center;
      flex: 1;
      min-height: 0;
      margin: 5px 0;
      border: 1px solid #191D26;
      border-radius: 3px;
      background: #050608;
      position: relative;
      overflow: hidden;
    }
    .lizos-arcade-cart[data-active="true"] .lizos-arcade-art {
      border-color: rgba(224, 83, 32, 0.34);
    }
    .lizos-arcade-cart-meta {
      display: flex;
      flex-direction: column;
      gap: 1px;
      width: 100%;
    }
    .lizos-arcade-cart-title {
      font-size: 13.5px;
      font-weight: 700;
      line-height: 1.05;
      letter-spacing: 0.08em;
      color: #D2DAE4;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .lizos-arcade-cart[data-active="true"] .lizos-arcade-cart-title {
      color: #FFFFFF;
    }
    .lizos-arcade-cart-sub {
      font-size: 7.5px;
      letter-spacing: 0.09em;
      color: #6D7684;
      white-space: nowrap;
    }
    .lizos-arcade-cart-hi-row {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 4px;
      width: 100%;
      margin-top: 4px;
      padding-top: 4px;
      border-top: 1px solid #181C24;
    }
    .lizos-arcade-cart-hi-lbl {
      font-size: 7.5px;
      font-weight: 600;
      letter-spacing: 0.12em;
      color: #6D7684;
    }
    .lizos-arcade-cart[data-active="true"] .lizos-arcade-cart-hi-lbl {
      color: #E05320;
    }
    .lizos-arcade-cart-hi-val {
      font-size: 12px;
      font-weight: 700;
      line-height: 1;
      letter-spacing: 0.06em;
      color: #F3F5F8;
    }
    .lizos-arcade-hi-zeros {
      color: #464E5C;
    }
    .lizos-arcade-footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      padding-top: 3px;
      border-top: 1px solid #1E222B;
      font-size: 7.5px;
      line-height: 1;
      letter-spacing: 0.09em;
      color: #5E6878;
      flex-shrink: 0;
    }
  `,document.head.appendChild(c)}function pe(){return`<svg width="68" height="46" viewBox="0 0 68 46" fill="none" aria-hidden="true">
    <rect x="1" y="1" width="66" height="44" rx="2" fill="#07080A"/>
    <path d="M12 1v44M23 1v44M34 1v44M45 1v44M56 1v44M1 12h66M1 23h66M1 34h66" stroke="#181D27" stroke-width="0.8"/>
    <rect x="24" y="4" width="9" height="9" rx="1.2" fill="#E05320"/>
    <rect x="35" y="4" width="9" height="9" rx="1.2" fill="#E05320"/>
    <rect x="46" y="4" width="9" height="9" rx="1.2" fill="#E05320"/>
    <rect x="35" y="15" width="9" height="9" rx="1.2" fill="#E05320"/>
    <rect x="24" y="4" width="8" height="1" fill="#FFFFFF" opacity="0.4"/>
    <rect x="35" y="4" width="8" height="1" fill="#FFFFFF" opacity="0.4"/>
    <rect x="46" y="4" width="8" height="1" fill="#FFFFFF" opacity="0.4"/>
    <rect x="13" y="35" width="9" height="9" rx="1.2" fill="#FFFFFF"/>
    <rect x="24" y="35" width="9" height="9" rx="1.2" fill="#8E99A8"/>
    <rect x="35" y="35" width="9" height="9" rx="1.2" fill="#FFFFFF"/>
    <rect x="46" y="35" width="9" height="9" rx="1.2" fill="#C8D1DC"/>
    <rect x="13" y="24" width="9" height="9" rx="1.2" fill="#8E99A8"/>
    <rect x="46" y="24" width="9" height="9" rx="1.2" fill="#8E99A8"/>
  </svg>`}function fe(){return`<svg width="68" height="46" viewBox="0 0 68 46" fill="none" aria-hidden="true">
    <rect x="1" y="1" width="66" height="44" rx="2" fill="#07080A"/>
    <circle cx="10" cy="10" r="1" fill="#525B69"/>
    <circle cx="57" cy="13" r="1" fill="#525B69"/>
    <circle cx="52" cy="8" r="1" fill="#E05320" opacity="0.7"/>
    <rect x="23" y="9" width="22" height="22" rx="1.5" fill="#1C110A" stroke="#E05320" stroke-width="1.6"/>
    <rect x="25.5" y="11.5" width="1.6" height="1.6" fill="#E05320"/>
    <rect x="40.9" y="11.5" width="1.6" height="1.6" fill="#E05320"/>
    <rect x="25.5" y="26.9" width="1.6" height="1.6" fill="#E05320"/>
    <rect x="40.9" y="26.9" width="1.6" height="1.6" fill="#E05320"/>
    <path d="M30.5 16.5h7v3.2h-3.2v2.4h-1.8v-3.8h3.2v-0.4h-5.2v-1.4z" fill="#FFFFFF"/>
    <rect x="32.7" y="24.2" width="2.4" height="2.4" fill="#E05320"/>
    <rect x="7" y="38" width="54" height="2" fill="#F3F5F8"/>
    <rect x="7" y="40" width="54" height="5" fill="#141820"/>
    <rect x="13" y="31" width="6" height="7" fill="#183529" stroke="#5CA485" stroke-width="1"/>
    <rect x="12" y="29" width="8" height="3" fill="#254E3D" stroke="#5CA485" stroke-width="1"/>
    <circle cx="53" cy="20" r="3" fill="#E05320"/>
    <rect x="52.4" y="18.2" width="1.2" height="3.6" fill="#FFFFFF"/>
  </svg>`}function ae(c){const n=Math.max(0,Math.floor(c)),o=String(n).padStart(5,"0"),i=String(n).length,r=n===0?4:Math.max(0,o.length-i);return r<=0?o:`<span class="lizos-arcade-hi-zeros">${o.slice(0,r)}</span>${o.slice(r)}`}function re(c,n){if(!(typeof window>"u"))try{const o=Math.max(0,Math.floor(Number.isFinite(n)?n:0));window.localStorage.setItem(c,String(o))}catch{}}function Ee(){let c=null,n=null,o=!1,i="menu",r=0,C=0,H=!1;const d=[],E=[0,0];let w=null;function p(e){return Math.max(E[e],d[e]?.getHighScore()??0)}let L=null,I=null,h=null,B=null,M=null,O=null,N=null,T=null,Y=null,$=null,P=[],_=null,G=null,q=null,y=null,A=0,F=[];function K(){const e=p(0),t=p(1);if(_&&(_.innerHTML=ae(e)),G&&(G.innerHTML=ae(t)),q){const a=r===0?e:t;q.textContent=`HI ${String(a).padStart(5,"0")}`}}function k(){const e=p(0),t=p(1);if(re(ce,e),re(de,t),!n)return;const a=JSON.stringify({tetris:e,mario:t},null,2);H=!0;try{n.vfs.write(Z,a)}finally{H=!1}}function D(){if(!n)return;const{hiTetris:e,hiMario:t}=oe(n.vfs);E[0]=Math.max(p(0),e),E[1]=Math.max(p(1),t),d[0]?.setHighScore(E[0]),d[1]?.setHighScore(E[1]),K()}function z(){if(!n)return;const e=r===0?"tetris":"mario",t=d[r]?.getScore()??0;n.bus.emit("arcade:state",{phase:i,game:e,score:t,hiTetris:p(0),hiMario:p(1)})}function j(e,t){!n||t<=0||(C+=Math.max(5,Math.floor(t/10)),n.bus.emit("arcade:score",{game:e,points:t}))}function X(){k(),K(),z()}async function ie(e){if(e===0){const{TetrisGame:a}=await ee(async()=>{const{TetrisGame:s}=await import("./tetris.Bi4PPiuj.js");return{TetrisGame:s}},__vite__mapDeps([0,1,2,3,4,5,6,7]));return new a({onGameOver:(s,v,b)=>Q("GAME OVER",s,v,b),onScoreChange:z,onLinesCleared:s=>{j("tetris",s),k()},onHighScore:X})}const{MarioGame:t}=await ee(async()=>{const{MarioGame:a}=await import("./mario.DMK65I8q.js");return{MarioGame:a}},__vite__mapDeps([8,1,2,3,4,5,6,7]));return new t({onFinish:Q,onHudChange:z,onAwardPoints:a=>{j("mario",a),k()},onHighScore:X})}function f(){y!==null&&(window.cancelAnimationFrame(y),y=null),A=0}function g(){d[r]?.clearHolds()}function V(){if(!h)return;const e=h.getBoundingClientRect(),t=Math.round(e.width),a=Math.round(e.height);if(t<=0||a<=0)return;const s=Math.min(2,Math.max(1,window.devicePixelRatio||1)),v=Math.round(t*s),b=Math.round(a*s);(h.width!==v||h.height!==b)&&(h.width=v,h.height=b);const l=h.getContext("2d");l&&(l.save(),l.setTransform(s,0,0,s,0,0),d[r]?.render(l,t,a),l.restore())}function W(e){if(!o||i!=="playing"||document.hidden){f();return}const t=A>0?Math.min(.033,Math.max(.001,(e-A)/1e3)):1/60;A=e,d[r]?.step(t),V(),o&&i==="playing"&&!document.hidden?y=window.requestAnimationFrame(W):f()}function J(){y!==null||!o||i!=="playing"||document.hidden||(A=0,y=window.requestAnimationFrame(W))}function m(){K(),P.forEach((t,a)=>{const s=a===r;t.dataset.active=String(s),t.setAttribute("aria-selected",String(s))});const e=i==="menu";if(L&&(L.style.display=e?"flex":"none"),I&&(I.style.display=e?"none":"flex"),B&&B.classList.toggle("hidden",i!=="over"),!o||!n){z();return}i==="menu"?(n.setModeLabel("ARCADE"),n.setDockHint("←→/↑↓ PICK · ENT PLAY · BACK MAIN"),n.setSoftAction('<span class="text-[#E05320]">●</span> PLAY')):i==="playing"?(n.setModeLabel(r===0?"TETRIS":"MARIO·07"),n.setDockHint(r===0?"←→ MOVE · ↑ ROT · ENT DROP · BACK":"←→ RUN · ↑/ENT JUMP · BACK"),n.setSoftAction(r===0?'<span class="text-[#E05320]">●</span> DROP':'<span class="text-[#E05320]">●</span> JUMP')):(n.setModeLabel(r===0?"TETRIS":"MARIO·07"),n.setDockHint("ENT RETRY · BACK MENU"),n.setSoftAction('<span class="text-[#E05320]">●</span> RETRY')),z()}function Q(e,t,a,s){f(),g(),i="over",k(),V(),M&&(M.textContent=e,M.style.color=e==="STAGE CLEAR!"?"#FFFFFF":"#E05320"),O&&(O.textContent=`SCORE ${String(t).padStart(5,"0")} · HI ${String(a).padStart(5,"0")}`),N&&(N.style.display=s?"inline-flex":"none"),T&&(T.style.display=C>0?"inline-flex":"none",T.textContent=`UNIT-07 +${C} XP`),m()}function x(){w=null,c?.removeAttribute("aria-busy")}function u(e){x();const t=d[e];if(!t){const a=Symbol();w=a,c?.setAttribute("aria-busy","true"),ie(e).then(s=>{!o||n?.signal.aborted||w!==a||(d[e]=s,u(e))}).catch(s=>{!o||w!==a||(x(),console.error("LizOS cartridge load failed",s),n?.bus.toast("ROM · LOAD FAILED","accent"))});return}f(),g(),D(),r=e,i="playing",C=0,t.start(),m(),S("latch"),R(.85,"latch"),window.requestAnimationFrame(()=>{o&&i==="playing"&&(V(),J())})}function U(){x(),f(),g(),i="menu",m(),S("tick")}function ne(e){const t=(e||"").trim().toLowerCase();return t==="tetris"||t==="0"||t==="01"?0:t==="mario"||t==="mario07"||t==="1"||t==="02"?1:null}return{id:"arcade",mount(e,t){ue(),n=t,e.innerHTML="";const a=document.createElement("div");a.className="lizos-arcade-root",a.innerHTML=`
        <div class="lizos-arcade-menu" data-arcade-menu>
          <div class="lizos-arcade-header">
            <span>05 ARCADE // CARTRIDGES</span>
            <span data-arcade-menu-hi class="tabular-nums" style="color:#E05320;">HI 00000</span>
          </div>

          <div class="lizos-arcade-cart-grid" role="listbox" aria-label="Arcade Cartridges">
            <button type="button" class="lizos-arcade-cart" data-arcade-card="0" data-active="true" role="option" aria-selected="true">
              <div class="lizos-arcade-cart-top">
                <span class="lizos-arcade-cart-num">01</span>
                <span class="lizos-arcade-cart-ribs" aria-hidden="true"><span></span><span></span><span></span></span>
                <span class="lizos-arcade-cart-led" aria-hidden="true"></span>
              </div>
              <div class="lizos-arcade-art">
                ${pe()}
              </div>
              <div class="lizos-arcade-cart-meta">
                <span class="lizos-arcade-cart-title">TETRIS</span>
                <span class="lizos-arcade-cart-sub">10×18 · SRS · GHOST</span>
              </div>
              <div class="lizos-arcade-cart-hi-row">
                <span class="lizos-arcade-cart-hi-lbl">HI</span>
                <span class="lizos-arcade-cart-hi-val tabular-nums" data-tetris-hi>00000</span>
              </div>
            </button>

            <button type="button" class="lizos-arcade-cart" data-arcade-card="1" data-active="false" role="option" aria-selected="false">
              <div class="lizos-arcade-cart-top">
                <span class="lizos-arcade-cart-num">02</span>
                <span class="lizos-arcade-cart-ribs" aria-hidden="true"><span></span><span></span><span></span></span>
                <span class="lizos-arcade-cart-led" aria-hidden="true"></span>
              </div>
              <div class="lizos-arcade-art">
                ${fe()}
              </div>
              <div class="lizos-arcade-cart-meta">
                <span class="lizos-arcade-cart-title">MARIO·07</span>
                <span class="lizos-arcade-cart-sub">WORLD 1-1 · FLAG</span>
              </div>
              <div class="lizos-arcade-cart-hi-row">
                <span class="lizos-arcade-cart-hi-lbl">HI</span>
                <span class="lizos-arcade-cart-hi-val tabular-nums" data-mario-hi>00000</span>
              </div>
            </button>
          </div>

          <div class="lizos-arcade-footer">
            <span>←→/↑↓ SELECT · 1-2 QUICK</span>
            <span><span style="color:#E05320;">●</span> ENT PLAY · BACK EXIT</span>
          </div>
        </div>

        <div class="lizos-canvas-stage" data-arcade-stage style="display:none;flex:1;min-height:0;position:relative;border:1px solid #1E222B;background:#07080A;">
          <canvas data-arcade-canvas aria-label="LIZ-OS Arcade Game Viewport"></canvas>
          <div class="lizos-game-overlay hidden" data-arcade-overlay
            style="background:rgba(7,8,10,0.88);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);border:1px solid #1E222B;">
            <span data-arcade-new-hi
              style="display:none;padding:1px 6px;border:1px solid #E05320;border-radius:2px;font-size:7.5px;font-weight:700;letter-spacing:0.12em;color:#E05320;">
              NEW RECORD
            </span>
            <div data-arcade-over-title style="font-size:13px;font-weight:700;letter-spacing:0.16em;color:#E05320;">
              GAME OVER
            </div>
            <div data-arcade-over-sub class="tabular-nums" style="font-size:9.5px;letter-spacing:0.08em;color:#F3F5F8;">
              SCORE 00000 · HI 00000
            </div>
            <span data-arcade-over-xp
              style="display:none;font-size:7.5px;letter-spacing:0.1em;color:#8E99A8;">
              UNIT-07 +0 XP
            </span>
            <div style="display:flex;align-items:center;gap:10px;padding-top:4px;font-size:8.5px;letter-spacing:0.1em;">
              <button type="button" data-arcade-retry
                style="padding:3px 9px;border:1px solid #E05320;border-radius:2px;background:rgba(224,83,32,0.16);color:#FFFFFF;cursor:pointer;">
                ● RETRY
              </button>
              <button type="button" data-arcade-exit
                style="padding:3px 9px;border:1px solid #2A303B;border-radius:2px;background:rgba(255,255,255,0.03);color:#8E99A8;cursor:pointer;">
                ↩ MENU
              </button>
            </div>
          </div>
        </div>
      `,e.appendChild(a),c=a,L=a.querySelector("[data-arcade-menu]"),I=a.querySelector("[data-arcade-stage]"),h=a.querySelector("[data-arcade-canvas]"),B=a.querySelector("[data-arcade-overlay]"),M=a.querySelector("[data-arcade-over-title]"),O=a.querySelector("[data-arcade-over-sub]"),N=a.querySelector("[data-arcade-new-hi]"),T=a.querySelector("[data-arcade-over-xp]"),Y=a.querySelector("[data-arcade-retry]"),$=a.querySelector("[data-arcade-exit]"),P=[...a.querySelectorAll("[data-arcade-card]")],_=a.querySelector("[data-tetris-hi]"),G=a.querySelector("[data-mario-hi]"),q=a.querySelector("[data-arcade-menu-hi]");const s=()=>{document.hidden?(f(),g()):o&&i==="playing"&&J()};document.addEventListener("visibilitychange",s,{signal:t.signal}),F.push(()=>document.removeEventListener("visibilitychange",s));const v=t.vfs.subscribe(l=>{l===Z&&!H&&D()});F.push(v);const b=t.bus.on("arcade:cmd",({action:l})=>{if(t.getActiveApp()!=="arcade"){if(l==="launch-tetris"){t.openApp("arcade",{pushHistory:!0,subLaunch:"tetris"});return}if(l==="launch-mario"){t.openApp("arcade",{pushHistory:!0,subLaunch:"mario"});return}if(l==="restart"){t.openApp("arcade",{pushHistory:!0,subLaunch:r===0?"tetris":"mario"});return}if(l==="menu"){t.openApp("arcade",{pushHistory:!0});return}}l==="launch-tetris"?u(0):l==="launch-mario"?u(1):l==="restart"?u(r):l==="menu"&&U()});F.push(b),P.forEach(l=>{const se=()=>{const le=l.dataset.arcadeCard==="1"?1:0;u(le),t.focusChassis()};l.addEventListener("click",se,{signal:t.signal})}),Y?.addEventListener("click",()=>{u(r),t.focusChassis()},{signal:t.signal}),$?.addEventListener("click",()=>{U(),t.focusChassis()},{signal:t.signal}),D(),m()},onActivate(e){x(),o=!0,g(),D();const t=ne(e);t!==null?u(t):(i="menu",f(),m())},onDeactivate(){o=!1,x(),f(),g()},onDpad(e){return x(),i==="menu"?e==="up"||e==="down"?(r=r===0?1:0,m(),S("tick"),R(.45,"tick"),!0):e==="right"?(r===0?(r=1,m(),S("tick"),R(.45,"tick")):u(r),!0):e==="left"&&r===1?(r=0,m(),S("tick"),R(.45,"tick"),!0):!1:i==="playing"?d[r]?.onDpad(e)??!1:i==="over"},onDpadHold(e,t){if(i!=="playing"){t||g();return}d[r]?.onDpadHold(e,t)},onConfirm(){return i==="menu"||i==="over"?(u(r),!0):i==="playing"?d[r]?.onConfirm()??!1:!1},onBack(){return w?(x(),!0):i==="playing"||i==="over"?(U(),!0):!1},onKeyDown(e){return i==="menu"?e.key==="1"?(e.preventDefault(),u(0),!0):e.key==="2"?(e.preventDefault(),u(1),!0):e.key===" "?(e.preventDefault(),u(r),!0):!1:i==="over"?e.key===" "||e.key==="r"||e.key==="R"?(e.preventDefault(),u(r),!0):!1:i==="playing"?d[r]?.onKeyDown(e)??!1:!1},onKeyUp(e){i==="playing"&&d[r]?.onKeyUp(e)},getOsd(e){if(i==="menu")return e==="up"||e==="down"||e==="right"?"NAV ←→/↑↓ · 选择游戏卡带":e==="left"?r===1?"NAV ← · 选择 01 TETRIS":"BACK · 返回 MAIN 主菜单":e==="exec"?"ENT · 启动选中卡带":e==="return"?"BACK · 返回 MAIN 主菜单":null;if(i==="over")return e==="exec"?"ENT · 再来一局":e==="return"?"BACK · 返回卡带目录":null;if(r===0){if(e==="left"||e==="right")return"D-PAD ←→ · 移动方块";if(e==="up")return"D-PAD ↑ · 旋转方块";if(e==="down")return"D-PAD ↓ · 加速下落";if(e==="exec")return"ENT · 硬降落底";if(e==="return")return"BACK · 返回卡带目录"}else{if(e==="left"||e==="right")return"D-PAD ←→ · 奔跑 (支持长按)";if(e==="up"||e==="exec")return"ENT / ↑ · 跳跃";if(e==="return")return"BACK · 返回卡带目录"}return null},getBadgeText(){const e=Math.max(p(0),p(1));return e>0?`HI ${e}`:"2 PLAY"},destroy(){o=!1,x(),f(),g();for(const e of F)e();F=[],c&&c.parentNode&&c.parentNode.removeChild(c),c=null,n=null}}}export{Ee as createArcadeApp};
