import{e as d}from"./tape-player.BLrLr8M3.js";import{p as o}from"./sound.CevPWB1g.js";import{e as s,b as w}from"./IslandConsoleHub.astro_astro_type_script_index_0_lang.B63pH74K.js";import"./site.C8XhkuuN.js";import"./motion.BCyKbBJC.js";import"./router.2W7FzLmj.js";const b=[{num:"01",label:"ps",cmd:"ps"},{num:"02",label:"neofetch",cmd:"neofetch"},{num:"03",label:"ls /archive",cmd:"ls /archive"},{num:"04",label:"gh",cmd:"gh"},{num:"05",label:"cat /sys/stats.json",cmd:"cat /sys/stats.json"},{num:"06",label:"clear",cmd:"clear"}],f=["/sys/stats.json","/sys/pet.json","/arcade/scores.json","/notes/readme.txt"];function N({host:n,listenerSignal:p,wireReturnButton:u}){const i=document.createElement("div");i.className="wing-app-panel wing-app-panel--left",i.innerHTML=`
    <div class="wing-app-list" role="group" aria-label="终端快捷命令">
      ${b.map(t=>`
        <button type="button" class="wing-app-btn" data-wing-cmd="${s(t.cmd)}">
          <span class="wing-app-btn-lead">
            <span class="wing-app-num">${t.num}</span>
            <span class="wing-app-title">${s(t.label)}</span>
          </span>
          <span class="wing-app-val">RUN</span>
        </button>
      `).join("")}
    </div>
    ${w()}
  `,i.querySelectorAll("[data-wing-cmd]").forEach(t=>{t.addEventListener("click",()=>{const a=t.dataset.wingCmd;a&&(o("tick"),d(.55,"click"),n.bus.emit("term:exec",{cmd:a}),n.focusChassis())},{signal:p})}),u(i);const l=document.createElement("div");l.className="wing-app-panel wing-app-panel--right";const g=n.proc.list();l.innerHTML=`
    <div class="wing-app-proc-list" data-wing-proc-list>
      ${g.map(t=>`
        <div class="wing-app-proc-row" data-wing-pid="${t.pid}">
          <span class="wing-app-num">${String(t.pid).padStart(2,"0")}</span>
          <span class="wing-app-proc-name" data-proc-name>${s(t.name)}</span>
          <span class="wing-app-proc-detail" data-proc-detail>${s(t.detail||"")}</span>
          <span class="wing-app-proc-act">
            <span class="wing-app-badge" data-proc-state data-tone="${t.state==="RUNNING"?"accent":"muted"}">${t.state}</span>
            <button type="button" class="wing-app-proc-kill" data-wing-kill="${t.pid}" hidden>KILL</button>
          </span>
        </div>
      `).join("")}
    </div>
    <div class="wing-app-divider"></div>
    <div class="wing-app-section">
      <span class="wing-app-label">VFS QUICK CAT</span>
      <div class="wing-app-chips">
        ${f.map(t=>`
          <button type="button" class="wing-app-chip" data-wing-cat="${s(t)}">${s(t)}</button>
        `).join("")}
      </div>
    </div>
  `;const r=new Map;return l.querySelectorAll("[data-wing-pid]").forEach(t=>{const a=Number(t.dataset.wingPid),e=t.querySelector("[data-wing-kill]");e?.addEventListener("click",()=>{const c=n.proc.kill(a);o(c.ok?"latch":"tick"),c.ok&&d(.8,"latch"),n.focusChassis()},{signal:p}),r.set(a,{pid:a,nameEl:t.querySelector("[data-proc-name]"),detailEl:t.querySelector("[data-proc-detail]"),stateEl:t.querySelector("[data-proc-state]"),killBtn:e})}),l.querySelectorAll("[data-wing-cat]").forEach(t=>{t.addEventListener("click",()=>{const a=t.dataset.wingCat;a&&(o("tick"),d(.5,"click"),n.bus.emit("term:exec",{cmd:`cat ${a}`}),n.focusChassis())},{signal:p})}),{leftEl:i,rightEl:l,update:()=>{const t=n.proc.list();for(const a of t){const e=r.get(a.pid);if(!e)continue;e.nameEl&&e.nameEl.textContent!==a.name&&(e.nameEl.textContent=a.name);const c=a.detail||"";e.detailEl&&e.detailEl.textContent!==c&&(e.detailEl.textContent=c);const m=a.killable&&a.state==="RUNNING"&&(a.pid===2||a.pid===3);e.stateEl&&(e.stateEl.textContent!==a.state&&(e.stateEl.textContent=a.state),e.stateEl.dataset.tone=a.state==="RUNNING"?"accent":"muted",e.stateEl.hidden=m),e.killBtn&&(e.killBtn.hidden=!m)}}}}export{N as createPanel};
