import{e as ee,g as ue}from"./tape-player.Clm5G_Gk.js";import{p as De}from"./motion.CseWOWQ-.js";import{p as te}from"./sound.CevPWB1g.js";import"./site.2oQ2yeHP.js";const Le="lizos-pet-styles";function Ue(){if(typeof document>"u"||document.getElementById(Le))return;const a=document.createElement("style");a.id=Le,a.textContent=`
.lizos-pet {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 6px;
  flex: 1 1 auto;
  min-height: 0;
  height: 100%;
  background: #07080A;
  color: #F5F7FA;
  font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  font-variant-numeric: tabular-nums;
  user-select: none;
}

.lizos-pet-stage-wrap {
  display: flex;
  flex-direction: column;
  flex: 0 0 66%;
  min-height: 112px;
  gap: 4px;
}

.lizos-pet-telemetry {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  height: 18px;
  flex-shrink: 0;
}

.lizos-pet-id {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #FFFFFF;
  white-space: nowrap;
  flex-shrink: 0;
}

.lizos-pet-lvl {
  color: #6D7684;
  font-weight: 600;
}

.lizos-pet-energy-wrap {
  display: flex;
  align-items: center;
  gap: 4px;
  flex: 1 1 auto;
  min-width: 44px;
  max-width: 110px;
}

.lizos-pet-energy-label {
  font-size: 7.5px;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: #6D7684;
}

.lizos-pet-energy-track {
  position: relative;
  flex: 1 1 auto;
  height: 3px;
  border-radius: 999px;
  background: rgba(109, 118, 132, 0.22);
  overflow: hidden;
}

.lizos-pet-energy-fill {
  display: block;
  height: 100%;
  width: 80%;
  border-radius: 999px;
  background: #FFFFFF;
  transition: width 180ms ease, background-color 180ms ease;
}

.lizos-pet-mood {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 15px;
  padding: 0 6px;
  border-radius: 999px;
  border: 1px solid rgba(109, 118, 132, 0.34);
  font-size: 7.5px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: #F5F7FA;
  white-space: nowrap;
  flex-shrink: 0;
  transition: border-color 140ms ease, color 140ms ease;
}

.lizos-pet-mood[data-accent="true"] {
  border-color: #E05320;
  color: #E05320;
}

.lizos-pet-mood[data-sleep="true"] {
  border-color: rgba(109, 118, 132, 0.22);
  color: #6D7684;
}

.lizos-pet-canvas-box {
  position: relative;
  flex: 1 1 auto;
  min-height: 0;
  width: 100%;
  border-top: 1px solid rgba(109, 118, 132, 0.18);
  border-bottom: 1px solid rgba(109, 118, 132, 0.18);
  background: #07080A;
  overflow: hidden;
}

.lizos-pet-canvas {
  display: block;
  width: 100%;
  height: 100%;
  cursor: pointer;
}

.lizos-pet-actions {
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  gap: 10px;
  flex: 1 1 34%;
  min-height: 0;
  padding: 2px 8px 0;
}

.lizos-pet-key {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 3px;
  width: 54px;
  height: 54px;
  border-radius: 999px;
  border: 1.5px solid rgba(109, 118, 132, 0.34);
  background: #0B0D11;
  color: #F5F7FA;
  font-family: inherit;
  cursor: pointer;
  transition: border-color 110ms ease, transform 80ms ease, color 110ms ease;
}

.lizos-pet-key:hover {
  border-color: #F5F7FA;
}

.lizos-pet-key:active {
  transform: scale(0.95);
}

.lizos-pet-key[data-active="true"] {
  border-color: #E05320;
  color: #FFFFFF;
}

.lizos-pet-key-pip {
  width: 4px;
  height: 4px;
  border-radius: 999px;
  background: #6D7684;
  transition: background-color 110ms ease;
}

.lizos-pet-key[data-active="true"] .lizos-pet-key-pip,
.lizos-pet-key[data-engaged="true"] .lizos-pet-key-pip {
  background: #E05320;
}

.lizos-pet-key-label {
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.11em;
  line-height: 1;
}

.lizos-pet button:focus-visible {
  outline: 1px solid #E05320;
  outline-offset: 2px;
}
`,document.head.appendChild(a)}function Ie(a,d,p,c,f){const u=Math.min(f,c*.5);a.beginPath(),a.moveTo(d+u,p),a.lineTo(d+c-u,p),a.quadraticCurveTo(d+c,p,d+c,p+u),a.lineTo(d+c,p+c-u),a.quadraticCurveTo(d+c,p+c,d+c-u,p+c),a.lineTo(d+u,p+c),a.quadraticCurveTo(d,p+c,d,p+c-u),a.lineTo(d,p+u),a.quadraticCurveTo(d,p,d+u,p),a.closePath(),a.fill()}const Ve=["101","111","010"],Xe=["011","010","110"],Ye=["111","010","111"],$e=["010","101","010"];function Ze(){let a=null,d=null,p=!1,c=!1,f=0,u=null,D=null,P=null,b=null,L=[],G=null,U=null,z=null,I=0,w=0,y=.5,V=1,S=.8,oe=0,ne=0,X=0;const m=[];let le=null,ae=null,Y=null;function N(){return a?a.pet.getState():{name:"UNIT-07",level:1,xp:0,xpMax:100,energy:82,mood:"IDLE",sleeping:!1,feedCount:0,lastAction:"BOOT"}}function Fe(){return a?a.getTapeState():ue().getState()}function ge(){return Fe().playing}function ie(o){return o.sleeping?"SLEEP":o.mood==="HAPPY"||o.mood==="GROOVE"||o.mood==="FOCUSED"?o.mood:ge()?"GROOVE":o.mood}function O(){const o=N(),i=ie(o);if(u&&(u.textContent=`LVL ${String(o.level).padStart(2,"0")}`),D){const s=Math.min(100,Math.max(0,o.energy));D.style.width=`${s}%`,D.style.backgroundColor=s<=25?"#E05320":o.sleeping?"#6D7684":"#FFFFFF"}P&&(P.textContent=i,P.dataset.accent=String(i==="GROOVE"||i==="HAPPY"),P.dataset.sleep=String(o.sleeping)),G&&U&&(G.textContent=o.sleeping?"WAKE":"SLEEP",U.dataset.engaged=String(o.sleeping))}function $(){L.forEach((o,i)=>{const s=i===f;o.dataset.active=String(s),o.setAttribute("aria-pressed",String(s))})}function K(){if(!a||!p)return;const o=N(),i=["FEED","PING",o.sleeping?"WAKE":"SLEEP"];a.setModeLabel(`PET · L${String(o.level).padStart(2,"0")}`),a.setDockHint(`←→ ACT · ENT ${i[f]??"EXEC"} · BACK MAIN`),a.setSoftAction(`<span class="text-[#E05320]">●</span> ${i[f]??"EXEC"}`)}function se(o,i){if(!De()){for(let s=0;s<i;s++){const E=(s-(i-1)*.5)*2.1+(Math.random()-.5)*1.4;m.push({x:y,y:0,vx:E,vy:-(5.2+Math.random()*4.5),life:0,maxLife:1.05+Math.random()*.45,kind:o,color:o==="zzz"?"#6D7684":s%2===0?"#E05320":"#FFFFFF"})}m.length>24&&m.splice(0,m.length-24)}}function re(o){if(!a)return;f=(o%3+3)%3;const i=f===0?"feed":f===1?"ping":"sleep";if(i==="feed")a.pet.feed(),te("tick"),ee(.75,"tick"),se("heart",4);else if(i==="ping")a.pet.ping(),te("tick"),ee(.65,"tick"),se("note",4);else{const s=a.pet.toggleSleep();te("latch"),ee(.8,"latch"),se(s.sleeping?"zzz":"spark",3)}$(),O(),K()}function pe(){z!==null&&(window.cancelAnimationFrame(z),z=null),I=0}function he(o){if(z=null,c||!p||document.hidden||!b){I=0;return}const i=b.getBoundingClientRect(),s=Math.round(i.width),E=Math.round(i.height);if(s>0&&E>0){const T=Math.min(2,Math.max(1,window.devicePixelRatio||1)),be=Math.round(s*T),Ee=Math.round(E*T);(b.width!==be||b.height!==Ee)&&(b.width=be,b.height=Ee);const F=b.getContext("2d");if(F){const M=I?Math.min(.05,Math.max(.001,(o-I)/1e3)):.016666666666666666;I=o;const g=N(),v=ie(g),ce=!g.sleeping&&ge(),W=De(),_=Fe(),xe=a?a.getTapeMeterLevels():ue().getMeterLevels(),Ne=_.playing?Math.min(1,xe[0]*.6+xe[1]*.4+.15):0;if(X+=(Ne-X)*Math.min(1,M*14),!W){w+=M,g.sleeping||(S>0?S-=M:(y+=V*(v==="GROOVE"?.18:.11)*M,y>=.86?(y=.86,V=-1,S=.9+Math.random()*1.1):y<=.14?(y=.14,V=1,S=.9+Math.random()*1.1):Math.random()<M*.22&&(S=.7+Math.random()*1.2))),ce&&(oe-=M,oe<=0&&(oe=_.playing?.68:1.15,m.push({x:y+(Math.random()-.5)*.08,y:0,vx:(Math.random()-.5)*2.2,vy:-(4.2+X*3.5),life:0,maxLife:1.35,kind:"note",color:Math.random()>.45?"#E05320":"#FFFFFF"}))),g.sleeping&&(ne-=M,ne<=0&&(ne=1.05,m.push({x:y+.06,y:0,vx:1.6,vy:-3.4,life:0,maxLife:1.5,kind:"zzz",color:"#6D7684"})));for(let l=m.length-1;l>=0;l--){const r=m[l];r.life+=M,r.life>=r.maxLife&&m.splice(l,1)}}const x=Math.max(4,Math.min(6,Math.floor(Math.min(s/46,E/20)))),de=Math.max(2.6,x-Math.max(1.2,x*.26)),ye=Math.max(.6,de*.24),R=Math.max(24,Math.floor((s-8)/x)),j=Math.max(15,Math.floor((E-6)/x)),Oe=R*x,Re=j*x,ve=Math.floor((s-Oe)*.5),Me=Math.floor((E-Re)*.5);F.save(),F.setTransform(T,0,0,T,0,0),F.clearRect(0,0,s,E);const e=(l,r,k)=>{const C=Math.round(l),q=Math.round(r);C<0||C>=R||q<0||q>=j||(F.fillStyle=k,Ie(F,ve+C*x,Me+q*x,de,ye))};F.fillStyle="rgba(109, 118, 132, 0.11)";for(let l=0;l<j;l++){const r=Me+l*x;for(let k=0;k<R;k++)Ie(F,ve+k*x,r,de,ye)}const ke=j-2;for(let l=1;l<R-1;l++)e(l,ke,l%6===0?"rgba(109, 118, 132, 0.45)":"rgba(109, 118, 132, 0.22)");const Be=14,He=12,B=3,ze=Math.max(B,R-Be-3),n=Math.round(B+y*(ze-B)),H=!g.sleeping&&S<=0&&!W,fe=H?Math.floor(w*6)%2:0;let A=0;if(g.sleeping)A=1;else if(ce&&!W){const l=_.playing?Math.max(70,_.track.bpm||96):84;A=w*(l/60)*2%2<.9||X>.48?-1:0}else v==="HAPPY"&&!W?A=Math.floor(w*7)%2===0?-1:0:H&&(A=fe===1?-1:0);const t=ke-He+A,we=g.sleeping?Math.sin(w*1.8)>.2:Math.sin(w*(ce?9:4.2))>-.25;e(n+6,t,we?"#E05320":"rgba(224, 83, 32, 0.42)"),e(n+7,t,we?"#E05320":"rgba(224, 83, 32, 0.42)"),e(n+6,t+1,"#6D7684"),e(n+7,t+1,"#6D7684");const qe=g.sleeping?"#8B95A5":"#FFFFFF";for(let l=2;l<=9;l++)for(let r=1;r<=12;r++){if((l===2||l===9)&&(r===1||r===12))continue;(l===2||l===9||r===1||r===12)&&e(n+r,t+l,qe)}const Z=v==="GROOVE"||v==="HAPPY"?"#E05320":"#6D7684";e(n,t+5,Z),e(n,t+6,Z),e(n+13,t+5,Z),e(n+13,t+6,Z);const Ge=!g.sleeping&&v!=="HAPPY"&&w%3.6>3.44,Pe=H&&V>0?1:0;if(g.sleeping)e(n+4,t+5,"#6D7684"),e(n+5,t+5,"#6D7684"),e(n+8,t+5,"#6D7684"),e(n+9,t+5,"#6D7684"),e(n+6,t+7,"rgba(109, 118, 132, 0.5)"),e(n+7,t+7,"rgba(109, 118, 132, 0.5)");else if(v==="HAPPY"||v==="GROOVE"&&A<0)e(n+4,t+4,"#FFFFFF"),e(n+3,t+5,"#FFFFFF"),e(n+5,t+5,"#FFFFFF"),e(n+9,t+4,"#FFFFFF"),e(n+8,t+5,"#FFFFFF"),e(n+10,t+5,"#FFFFFF"),e(n+3,t+7,"#E05320"),e(n+10,t+7,"#E05320"),e(n+6,t+7,"#FFFFFF"),e(n+7,t+7,"#FFFFFF");else if(Ge)e(n+4,t+5,"#FFFFFF"),e(n+5,t+5,"#FFFFFF"),e(n+8,t+5,"#FFFFFF"),e(n+9,t+5,"#FFFFFF");else{const l=n+4+Pe,r=n+8+Pe;e(l,t+4,"#FFFFFF"),e(l+1,t+4,"#FFFFFF"),e(l,t+5,"#FFFFFF"),e(l+1,t+5,"#FFFFFF"),e(r,t+4,"#FFFFFF"),e(r+1,t+4,"#FFFFFF"),e(r,t+5,"#FFFFFF"),e(r+1,t+5,"#FFFFFF"),e(n+6,t+7,v==="FOCUSED"?"#E05320":"#6D7684"),e(n+7,t+7,v==="FOCUSED"?"#E05320":"#6D7684")}const Se=H&&fe===0?-1:0,Te=H&&fe===1?-1:0,h=g.sleeping?"#6D7684":"#F5F7FA";g.sleeping?(e(n+3,t+10,h),e(n+4,t+10,h),e(n+9,t+10,h),e(n+10,t+10,h)):(e(n+3,t+10,h),e(n+4,t+10,h),e(n+3,t+11+Se,h),e(n+4,t+11+Se,h),e(n+9,t+10,h),e(n+10,t+10,h),e(n+9,t+11+Te,h),e(n+10,t+11+Te,h));for(const l of m){const r=l.life/l.maxLife,k=r<.7?1:Math.max(0,(1-r)/.3),C=Math.round(B+l.x*(ze-B)+5+l.vx*l.life),q=Math.round(t-1+l.vy*l.life),Ae=l.kind==="heart"?Ve:l.kind==="note"?Xe:l.kind==="zzz"?Ye:$e;F.save(),F.globalAlpha=k;for(let J=0;J<Ae.length;J++){const Ce=Ae[J];for(let Q=0;Q<Ce.length;Q++)Ce[Q]==="1"&&e(C+Q,q+J,l.color)}F.restore()}F.restore()}}p&&!document.hidden&&!c&&(z=window.requestAnimationFrame(he))}function me(){c||!p||document.hidden||z===null&&(z=window.requestAnimationFrame(he))}return{id:"pet",mount(o,i){Ue(),a=i,d=o,Y=new AbortController;const s=Y.signal;o.className="lizos-app-view lizos-pet",o.innerHTML=`
        <div class="lizos-pet-stage-wrap">
          <div class="lizos-pet-telemetry">
            <span class="lizos-pet-id">
              <span>UNIT-07</span>
              <span class="lizos-pet-lvl" data-pet-lvl>LVL 01</span>
            </span>
            <div class="lizos-pet-energy-wrap" aria-label="能量状态">
              <span class="lizos-pet-energy-label">EN</span>
              <div class="lizos-pet-energy-track">
                <span class="lizos-pet-energy-fill" data-pet-energy></span>
              </div>
            </div>
            <span class="lizos-pet-mood" data-pet-mood data-accent="false" data-sleep="false">IDLE</span>
          </div>
          <div class="lizos-pet-canvas-box">
            <canvas class="lizos-pet-canvas" data-pet-canvas aria-label="UNIT-07 点阵伴生核心"></canvas>
          </div>
        </div>
        <div class="lizos-pet-actions" role="group" aria-label="UNIT-07 交互按键">
          <button type="button" class="lizos-pet-key" data-pet-action="0" data-active="true" aria-label="投喂 UNIT-07">
            <span class="lizos-pet-key-pip" aria-hidden="true"></span>
            <span class="lizos-pet-key-label">FEED</span>
          </button>
          <button type="button" class="lizos-pet-key" data-pet-action="1" data-active="false" aria-label="互动 PING">
            <span class="lizos-pet-key-pip" aria-hidden="true"></span>
            <span class="lizos-pet-key-label">PING</span>
          </button>
          <button type="button" class="lizos-pet-key" data-pet-action="2" data-active="false" data-engaged="false" aria-label="切换休眠">
            <span class="lizos-pet-key-pip" aria-hidden="true"></span>
            <span class="lizos-pet-key-label" data-pet-sleep-label>SLEEP</span>
          </button>
        </div>
      `,u=o.querySelector("[data-pet-lvl]"),D=o.querySelector("[data-pet-energy]"),P=o.querySelector("[data-pet-mood]"),b=o.querySelector("[data-pet-canvas]"),L=[...o.querySelectorAll("[data-pet-action]")],U=L[2]??null,G=o.querySelector("[data-pet-sleep-label]"),L.forEach((E,T)=>{E.addEventListener("click",()=>{re(T),i.focusChassis()},{signal:s})}),b?.addEventListener("click",()=>{re(1),i.focusChassis()},{signal:s}),document.addEventListener("visibilitychange",()=>{document.hidden?pe():p&&!c&&me()},{signal:s}),le=i.pet.subscribe(()=>{c||(O(),K())}),ae=ue().subscribe(()=>{c||O()}),$(),O()},onActivate(){p=!0,$(),O(),K(),me()},onDeactivate(){p=!1,pe()},onDpad(o){return o==="left"||o==="right"?(f=(f+(o==="left"?-1:1)+3)%3,$(),K(),te("tick"),ee(.35,"tick"),!0):!1},onConfirm(){return re(f),!0},onBack(){return!1},getOsd(o){const i=N();return o==="left"||o==="right"?`NAV ←→ · 选中 ${["FEED","PING",i.sleeping?"WAKE":"SLEEP"][f]??"ACT"}`:o==="exec"?f===0?"ENT · 投喂能量 (+22 EN / +15 XP)":f===1?"ENT · 互动唤醒 (+10 XP)":i.sleeping?"ENT · 唤醒 UNIT-07":"ENT · 休眠 UNIT-07":o==="return"?"BACK · 返回主菜单":null},getBadgeText(){const o=N(),i=ie(o);return`LVL ${String(o.level).padStart(2,"0")} · ${i}`},destroy(){c=!0,p=!1,pe(),m.length=0,le?.(),le=null,ae?.(),ae=null,Y?.abort(),Y=null,d&&(d.innerHTML=""),d=null,u=null,D=null,P=null,b=null,L=[],U=null,G=null,a=null}}}export{Ze as createPetApp};
