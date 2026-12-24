import{e as $,f as Q,F as D,s as Z,c as J,a as ee}from"./tape-player.Clm5G_Gk.js";import{e as f}from"./IslandConsoleHub.astro_astro_type_script_index_0_lang.Dyqy06TV.js";import{p as te}from"./motion.CseWOWQ-.js";import{p as r,t as se,a as U,c as j,d as ie,g as A}from"./sound.CevPWB1g.js";import"./site.2oQ2yeHP.js";import"./router.2W7FzLmj.js";import"./prose.Ceq7RY-R.js";const B="lizos-term-css",w=["ps","top","kill","ls","cd","pwd","cat","echo","rm","pet","stats","gh","reboot","open","play","pause","prev","next","theme","fx","vol","sound","neofetch","tetris","mario","arcade","sys","archive","clear","home","exit","help"];function le(){if(typeof document>"u"||document.getElementById(B))return;const e=document.createElement("style");e.id=B,e.textContent=`
    .lizos-term {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      height: 100%;
      min-height: 0;
      width: 100%;
      background: #07080a;
      color: #f5f7fa;
      font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
    }
    .lizos-term-body {
      display: flex;
      flex-direction: column;
      gap: 2px;
      flex: 1;
      min-height: 0;
      padding: 2px 0;
      font-size: 11px;
      line-height: 1.38;
      font-variant-numeric: tabular-nums;
      overflow-y: auto;
      overflow-x: hidden;
      scrollbar-width: none;
      -ms-overflow-style: none;
    }
    .lizos-term-body::-webkit-scrollbar {
      display: none;
    }
    .lizos-term-line {
      white-space: pre-wrap;
      word-break: break-word;
      color: #d6dde6;
    }
    .lizos-term-prompt {
      color: #6d7684;
      flex-shrink: 0;
    }
    .lizos-term-path {
      color: #9aa5b4;
    }
    .lizos-term-cmd {
      color: #ffffff;
      font-weight: 600;
    }
    .lizos-term-ok {
      color: #ffffff;
      font-weight: 600;
    }
    .lizos-term-dim {
      color: #6d7684;
    }
    .lizos-term-accent {
      color: #e05320;
      font-weight: 600;
    }
    .lizos-term-err {
      color: #e05320;
    }
    .lizos-term-form {
      display: flex;
      align-items: center;
      gap: 5px;
      padding-top: 5px;
      margin-top: 3px;
      border-top: 1px solid #171a21;
      font-size: 11px;
      line-height: 1.3;
      flex-shrink: 0;
    }
    .lizos-term-input {
      width: 100%;
      min-width: 0;
      background: transparent;
      border: 0;
      outline: none;
      color: #ffffff;
      font-family: inherit;
      font-size: 11px;
      line-height: 1.3;
      caret-color: #e05320;
    }
    .lizos-term-input::placeholder {
      color: #525b69;
    }
    .lizos-term-cursor {
      display: inline-block;
      width: 6px;
      height: 11px;
      border-radius: 1px;
      background: #e05320;
      vertical-align: middle;
      flex-shrink: 0;
      animation: lizos-term-blink 1.05s steps(1) infinite;
    }
    @keyframes lizos-term-blink {
      0%, 49% { opacity: 1; }
      50%, 100% { opacity: 0; }
    }
    @media (prefers-reduced-motion: reduce) {
      .lizos-term-cursor {
        animation: none;
      }
    }
  `,document.head.appendChild(e)}function X(e){return e==="/"?"~":e}function W(e,b){return`<div class="lizos-term-line"><span class="lizos-term-prompt">liz07:<span class="lizos-term-path">${f(X(e))}</span>$</span> <span class="lizos-term-cmd">${f(b)}</span></div>`}function G(e=ee()){return D.find(b=>b.id===e)?.label??e.toUpperCase()}function q(e){return e.length>=2&&(e.startsWith('"')&&e.endsWith('"')||e.startsWith("'")&&e.endsWith("'"))?e.slice(1,-1):e}function me(){let e=null,b=null,g=null,x=null,M=null,u=null,E=!1,z="/";const k=["neofetch","ps","ls","help"];let L=k.length,H=0;const T=new Set;let O=null;const S=()=>{T.forEach(a=>window.clearTimeout(a)),T.clear()},R=a=>{z=a,x&&(x.textContent=X(a))},o=a=>{if(g){for(S(),g.insertAdjacentHTML("beforeend",a.join(""));g.children.length>64;)g.firstElementChild?.remove();g.scrollTop=g.scrollHeight}},I=(a=!1)=>{if(!g)return;S();const p=e?.payload,n=e?.pet.getState(),i=[W(z,"uname -a"),`<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> Liz Folio v2.0 microkernel · ${p?.frames?.length??6} frames</div>`,`<div class="lizos-term-line"><span class="lizos-term-accent">&gt;</span> UNIT-07 L${n?.level??1} ${f(n?.mood??"IDLE")} · VFS mounted</div>`,`<div class="lizos-term-line lizos-term-dim">↑↓ hist · Tab/→ complete · 'help'</div>`];if(!a||te()){g.innerHTML=i.join(""),g.scrollTop=g.scrollHeight;return}g.innerHTML="",i.forEach((v,m)=>{const d=window.setTimeout(()=>{T.delete(d),!(e?.signal.aborted||!g)&&(g.insertAdjacentHTML("beforeend",v),g.scrollTop=g.scrollHeight)},m*20);T.add(d)})},F=a=>{if(!e)return null;const p=a.trim();if(!p||p==="~"||p==="/home/liz07")return"/";const n=e.vfs.resolve(z,p),i=e.vfs.stat(n);if(i?.kind==="dir")return i.path;if(z==="/"&&!p.startsWith("/")){const v=e.vfs.resolve("/archive",p),m=e.vfs.stat(v);if(m?.kind==="dir")return m.path}return null},V=a=>{const p=a.trim().toLowerCase(),n=e?.payload;if(!n||!p)return null;const i=n.frames.find(s=>s.code.toLowerCase()===p);if(i)return{code:i.code,title:i.title,meta:i.meta||i.kind,summary:i.summary,url:i.url};const v=n.essays.find(s=>s.code.toLowerCase()===p);if(v)return{code:v.code,title:v.title,meta:v.meta,summary:v.summary||v.url,url:v.url};if(n.dailyCode.toLowerCase()===p||p==="daily")return{code:n.dailyCode,title:n.dailyTitle,meta:`${n.dailyFullDate||n.dailyDate} · ${n.dailyMood}`,summary:n.dailyTitle,url:`/daily#${n.dailyCode.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}`};const m=n.labs.find(s=>s.code.toLowerCase()===p)||(p==="lab"?n.labs[0]:void 0);if(m)return{code:m.code,title:m.title,meta:m.meta,summary:m.summary,url:m.url};const d=n.projects.find(s=>s.vol.toLowerCase()===p)||(p==="project"?n.projects[0]:void 0);return d?{code:d.vol,title:d.title,meta:d.status,summary:d.tagline,url:d.url}:null},_=a=>{const p=e?.payload,n=[...p?.frames.map(c=>c.code)??[],...p?.essays.map(c=>c.code)??[],...p?.labs.map(c=>c.code)??[],...p?.dailyCode?[p.dailyCode]:[]],i=e?e.vfs.ls(z):[],v=i.map(c=>c.kind==="dir"?`${c.name}/`:c.name),m=i.filter(c=>c.kind==="dir").map(c=>c.name),d=a.split(/\s+/);if(d.length<=1){const c=(d[0]||"").toLowerCase();return c?w.filter(h=>h.startsWith(c)):[...w]}const s=d[0]?.toLowerCase()||"",l=(d[d.length-1]||"").toLowerCase();let t;return s==="cd"?t=[...m,"..","~","/archive","/lab","/notes","/sys","/arcade"]:s==="ls"?t=[...v,"/","/archive","/lab","/notes","/sys"]:s==="cat"||s==="rm"?t=[...v,...n,"/sys/stats.json","/notes/readme.txt","/sys/info","/sys/pet.json"]:s==="kill"?t=["2","3","4","tape","stats","pet"]:s==="pet"?t=["feed","ping","sleep","wake","status","open"]:s==="stats"?t=["act","stack","repos","status","open"]:s==="gh"?t=["reset"]:s==="fx"?t=D.map(c=>c.id):s==="vol"||s==="sound"?t=["+","-","mute","on","25","50","75","100"]:s==="open"?t=[...n,"slide0","slide1","slide2","slide3","slide4"]:t=[...v,...n],t.filter(c=>c.toLowerCase().startsWith(l))},N=()=>{if(!u)return;const p=u.value.trimStart();if(!p){u.value=w[H%w.length]||"neofetch",H=(H+1)%w.length,u.focus(),r("tick");return}const n=p.split(/\s+/),i=_(p);if(i.length===0){r("microTick");return}if(n.length===1){const v=i.findIndex(d=>d.toLowerCase()===n[0]?.toLowerCase()),m=v>=0?i[(v+1)%i.length]:i[0];m&&(u.value=m)}else{const v=n[n.length-1]||"",m=i.findIndex(s=>s.toLowerCase()===v.toLowerCase()),d=m>=0?i[(m+1)%i.length]:i[0];d&&(n[n.length-1]=d,u.value=n.join(" "))}u.focus(),r("tick")},Y=(a,p)=>{if(!e)return[a];const n=e.proc.list(),i=[a];if(p){const v=e.pet.getState(),m=e.stats.getState(),d=n.filter(s=>s.state==="RUNNING").length;i.push(`<div class="lizos-term-line"><span class="lizos-term-accent">TOP</span> ${d}/${n.length} RUN · PET L${v.level} ${v.energy}% · STATS ${m.source==="github"&&m.handle?`@${f(m.handle)}`:`${m.events}E`}</div>`)}return i.push('<div class="lizos-term-line lizos-term-dim">PID  NAME            STATE    DETAIL</div>'),n.forEach(v=>{const m=v.state==="RUNNING"?"lizos-term-accent":v.state==="IDLE"?"lizos-term-ok":"lizos-term-dim",d=String(v.pid).padEnd(4," "),s=v.name.padEnd(15," "),l=v.state.padEnd(8," ");i.push(`<div class="lizos-term-line">${f(d)} ${f(s)} <span class="${m}">${f(l)}</span> ${f(v.detail||"")}</div>`)}),i},C=a=>{if(!e)return;const p=a.trim();if(!p){I(!1);return}k[k.length-1]!==p&&(k.push(p),k.length>32&&k.shift()),L=k.length,e.bus.emit("term:cmd",{cmd:p});const n=p.split(/\s+/),i=(n[0]||"").toLowerCase(),v=n.slice(1),m=v.join(" ").trim(),d=m.toLowerCase(),s=W(z,p);if(i==="clear"){g&&(g.innerHTML=""),r("tick");return}if(i==="home"||i==="exit"||i==="back"){u?.blur(),r("tick"),$(.75,"click"),i==="home"?e.openApp("home",{pushHistory:!1}):e.goBack();return}if(i==="archive"){u?.blur(),r("latch"),e.openApp("archive",{pushHistory:!0});return}if(i==="arcade"){u?.blur(),r("latch"),e.openApp("arcade",{pushHistory:!0});return}if(i==="tetris"){u?.blur(),r("latch"),e.openApp("arcade",{pushHistory:!0,subLaunch:"tetris"});return}if(i==="mario"){u?.blur(),r("latch"),e.openApp("arcade",{pushHistory:!0,subLaunch:"mario"});return}if(i==="sys"){u?.blur(),r("latch"),e.openApp("sys",{pushHistory:!0});return}if(i==="boot"||i==="tp7"){r("click"),o([s,'<div class="lizos-term-line"><span class="lizos-term-accent">→</span> opening TP-7 standby deck...</div>']),e.openBootDeck();return}if(i==="ps"||i==="top"){o(Y(s,i==="top")),r("tick");return}if(i==="kill"){if(!m){o([s,'<div class="lizos-term-line lizos-term-dim">usage: kill &lt;pid|name&gt; (2:tape 3:stats 4:pet)</div>']),r("tick");return}const l=e.proc.kill(m);r(l.ok?"latch":"tick"),l.ok&&$(.8,"latch"),o([s,`<div class="lizos-term-line"><span class="${l.ok?"lizos-term-ok":"lizos-term-err"}">[${l.ok?"OK":"ERR"}]</span> ${f(l.msg)}</div>`]);return}if(i==="pwd"){o([s,`<div class="lizos-term-line"><span class="lizos-term-ok">${f(z)}</span></div>`]),r("tick");return}if(i==="cd"){const l=F(m);if(!l){o([s,`<div class="lizos-term-line lizos-term-err">cd: no such directory: ${f(m)}</div>`]),r("tick");return}R(l),o([s,`<div class="lizos-term-line lizos-term-dim">cwd → ${f(l)}</div>`]),r("tick");return}if(i==="ls"){const l=m?e.vfs.resolve(z,m):z,t=e.vfs.stat(l);if(!t){o([s,`<div class="lizos-term-line lizos-term-err">ls: cannot access '${f(m)}': No such path</div>`]),r("tick");return}if(t.kind==="file"){o([s,`<div class="lizos-term-line">${f(t.name)} <span class="lizos-term-dim">${t.size}B ${t.readonly?"RO":"RW"}</span></div>`]),r("tick");return}const c=e.vfs.ls(t.path);if(c.length===0){o([s,'<div class="lizos-term-line lizos-term-dim">(empty)</div>']),r("tick");return}const h=c.map(y=>y.kind==="dir"?`<span class="lizos-term-accent">${f(y.name)}/</span>`:`<span class="lizos-term-cmd">${f(y.name)}</span>`);o([s,`<div class="lizos-term-line">${h.join("  ")}</div>`]),r("tick");return}if(i==="cat"){if(!m){o([s,'<div class="lizos-term-line lizos-term-dim">usage: cat &lt;file|code&gt;</div>']),r("tick");return}const l=d==="readme"||d==="readme.md"?"/notes/readme.txt":e.vfs.resolve(z,m),t=e.vfs.read(l);if(t!==null){const h=t.split(`
`).slice(0,28);o([s,...h.map(y=>`<div class="lizos-term-line">${f(y||" ")}</div>`)]),r("tick");return}const c=V(d);if(c){o([s,`<div class="lizos-term-line"><span class="lizos-term-accent">[${f(c.code)}]</span> ${f(c.title)}</div>`,`<div class="lizos-term-line lizos-term-dim">${f(c.meta)} · 'open ${f(c.code)}'</div>`]),r("tick");return}o([s,`<div class="lizos-term-line lizos-term-err">cat: ${f(m)}: No such file or code</div>`]),r("tick");return}if(i==="echo"){const l=/^(.*?)\s*(>>?)\s*(\S+)\s*$/.exec(m);if(!l){o([s,`<div class="lizos-term-line">${f(q(m))}</div>`]),r("tick");return}const t=q((l[1]??"").trim()),c=l[2],h=l[3]??"",y=e.vfs.resolve(z,h),K=c===">>"?e.vfs.append(y,t):e.vfs.write(y,t);r(K?"click":"tick"),o([s,K?`<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> ${c===">>"?"appended":"wrote"} ${t.length}B → ${f(y)}</div>`:`<div class="lizos-term-line lizos-term-err">[ERR] vfs: read-only or invalid path: ${f(y)}</div>`]);return}if(i==="rm"){if(!m){o([s,'<div class="lizos-term-line lizos-term-dim">usage: rm &lt;path&gt;</div>']),r("tick");return}const l=e.vfs.resolve(z,m);if(e.vfs.rm(l)){r("click"),o([s,`<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> removed ${f(l)}</div>`]);return}const c=e.vfs.stat(l);r("tick"),o([s,`<div class="lizos-term-line lizos-term-err">rm: ${c?.readonly?"read-only":"cannot remove"} '${f(l)}'</div>`]);return}if(i==="pet"){const l=(v[0]||"status").toLowerCase();if(l==="open"){u?.blur(),r("latch"),e.openApp("pet",{pushHistory:!0});return}if(l==="feed"){const t=e.pet.feed();r("latch"),$(.75,"latch"),o([s,`<div class="lizos-term-line"><span class="lizos-term-accent">[PET]</span> +15 XP · L${t.level} (${t.xp}/${t.xpMax}) · EN ${t.energy}% · ${t.mood}</div>`]);return}if(l==="ping"){const t=e.pet.ping();r("click"),$(.6,"click"),o([s,`<div class="lizos-term-line"><span class="lizos-term-accent">[PET]</span> +10 XP · L${t.level} (${t.xp}/${t.xpMax}) · ${t.mood}</div>`]);return}if(l==="sleep"||l==="wake"){const t=e.pet.getState(),h=l==="sleep"&&!t.sleeping||l==="wake"&&t.sleeping||l==="sleep"?e.pet.toggleSleep():t;r("toggle"),o([s,`<div class="lizos-term-line"><span class="lizos-term-ok">[PET]</span> ${h.sleeping?"SLEEPING":"AWAKE"} · EN ${h.energy}% · ${h.mood}</div>`]);return}if(l==="status"){const t=e.pet.getState();r("tick"),o([s,`<div class="lizos-term-line"><span class="lizos-term-accent">${f(t.name)}</span> LVL ${t.level} (${t.xp}/${t.xpMax} XP) · EN ${t.energy}% · ${t.mood}</div>`]);return}o([s,'<div class="lizos-term-line lizos-term-dim">usage: pet [feed|ping|sleep|wake|status|open]</div>']),r("tick");return}if(i==="stats"){const l=(v[0]||"").toLowerCase();if(!l||l==="open"){u?.blur(),r("latch"),e.openApp("stats",{pushHistory:!0});return}if(l==="act"||l==="activity"){e.stats.setLens("activity"),u?.blur(),r("latch"),e.openApp("stats",{pushHistory:!0});return}if(l==="stack"||l==="lang"||l==="languages"){e.stats.setLens("languages"),u?.blur(),r("latch"),e.openApp("stats",{pushHistory:!0});return}if(l==="repos"||l==="repo"){e.stats.setLens("repos"),u?.blur(),r("latch"),e.openApp("stats",{pushHistory:!0});return}if(l==="status"){const t=e.stats.getState(),c=t.languages[0];r("tick"),o([s,`<div class="lizos-term-line"><span class="lizos-term-accent">[STATS]</span> ${t.source==="github"&&t.handle?`@${f(t.handle)}`:"LOCAL"} · ${t.events} EVENTS · ${c?`${f(c.name)} ${c.pct}%`:""} · LENS ${t.lens.toUpperCase()}</div>`]);return}o([s,'<div class="lizos-term-line lizos-term-dim">usage: stats [act|stack|repos|status|open]</div>']),r("tick");return}if(i==="gh"){const l=(v[0]||"").trim();if(l.toLowerCase()==="reset"){e.stats.resetLocal(),r("toggle"),o([s,'<div class="lizos-term-line"><span class="lizos-term-ok">[GH]</span> reset to LOCAL telemetry</div>']);return}if(!l&&!e.stats.getState().handle){o([s,'<div class="lizos-term-line lizos-term-dim">usage: gh &lt;username|reset&gt;</div>']),r("tick");return}r("tick"),o([s,`<div class="lizos-term-line"><span class="lizos-term-accent">[GH]</span> syncing ${l?`@${f(l.replace(/^@+/,""))}`:"stored handle"}...</div>`]),e.stats.syncGithub(l||void 0).then(t=>{!e||e.signal.aborted||(t.error?o([`<div class="lizos-term-line lizos-term-err">[GH] ${f(t.error)} (fallback LOCAL)</div>`]):o([`<div class="lizos-term-line"><span class="lizos-term-ok">[GH]</span> @${f(t.handle)} · ${t.publicRepos} repos · ${t.totalStars}★ · ${t.events} events</div>`]))});return}if(i==="reboot"){u?.blur(),e.focusChassis(),r("latch"),$(.9,"latch"),o([s,'<div class="lizos-term-line"><span class="lizos-term-accent">[SYS]</span> rebooting Liz Folio...</div>']),e.openApp("home",{pushHistory:!1}),e.bus.emit("ui:reboot",{force:!0});return}if(i==="open"){if(!d){const h=z.startsWith("/archive/selected")?1:z.startsWith("/archive/writing")?2:z.startsWith("/archive/field")?3:z.startsWith("/sys")?4:0;r("click"),e.scrollToSlide(h),o([s,`<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> slide → 0${h+1}</div>`]);return}const l=/^(?:slide)?([0-4])$/.exec(d);if(l){const h=Number(l[1]);r("click"),e.scrollToSlide(h),o([s,`<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> scrolling to slide ${h}</div>`]);return}const t={hub:0,selected:1,writing:2,field:3,exposure:4};if(d in t){const h=t[d];r("click"),e.scrollToSlide(h),o([s,`<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> slide → ${d}</div>`]);return}if(d==="shelf"||d==="uses"){r("click"),o([s,'<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> opening /shelf</div>']),e.navigate("/shelf");return}const c=V(d);if(c){r("click"),o([s,`<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> opening ${f(c.code)} → ${f(c.url)}</div>`]),e.navigate(c.url);return}o([s,`<div class="lizos-term-line lizos-term-err">open: target '${f(m)}' not found</div>`]),r("tick");return}if(i==="play"||i==="pause"){const l=e.getTapeState();(i==="play"&&!l.playing||i==="pause"&&l.playing)&&e.toggleTape();const t=e.getTapeState();r("latch"),$(.75,"latch"),o([s,`<div class="lizos-term-line"><span class="lizos-term-ok">[TAPE]</span> ${t.playing?"PLAYING":"PAUSED"} · ${f(t.track.code)} ${Q(t.currentTime)}</div>`]);return}if(i==="prev"||i==="next"){i==="prev"?e.prevTape():e.nextTape();const l=e.getTapeState();r("tick"),$(.55,"tick"),o([s,`<div class="lizos-term-line"><span class="lizos-term-ok">[TAPE]</span> ${f(l.track.code)} ${f(l.track.title)}</div>`]);return}if(i==="theme"){const l=document.querySelector("[data-theme-toggle]");l?l.click():(document.documentElement.classList.toggle("dark"),window.dispatchEvent(new CustomEvent("archive:theme-change"))),r("toggle"),$(.85,"latch"),window.setTimeout(()=>{if(e?.signal.aborted)return;const t=document.documentElement.classList.contains("dark");o([s,`<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> chassis → ${t?"907X DARK":"TP-7 SILVER"}</div>`])},35);return}if(i==="fx"){const l=d?D.find(c=>c.id===d||c.label.toLowerCase()===d):void 0;if(d&&!l){o([s,'<div class="lizos-term-line lizos-term-dim">usage: fx [wave|hybrid|sweep|radar]</div>']),r("tick");return}const t=l?Z(l.id):J();r("tick"),$(1,"shutter"),o([s,`<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> fx → <span class="lizos-term-cmd">${G(t)}</span></div>`]);return}if(i==="vol"||i==="sound"){if(!d){if(i==="sound"){const c=se(),h=Math.round(A()*100);o([s,`<div class="lizos-term-line"><span class="lizos-term-ok">[VOL]</span> ${c?`${h}%`:"MUTE"}</div>`]);return}const t=Math.round(A()*100);r("tick"),o([s,`<div class="lizos-term-line"><span class="lizos-term-ok">[VOL]</span> ${t>0?`${t}%`:"MUTE"} · vol &lt;0-100|+|-|mute&gt;</div>`]);return}if(d==="+"||d==="up"){const t=U(1);t>0&&r("tick"),o([s,`<div class="lizos-term-line"><span class="lizos-term-ok">[VOL]</span> ${Math.round(t*100)}%</div>`]);return}if(d==="-"||d==="down"){const t=U(-1);t>0&&r("tick"),o([s,`<div class="lizos-term-line"><span class="lizos-term-ok">[VOL]</span> ${t>0?`${Math.round(t*100)}%`:"MUTE"}</div>`]);return}if(d==="mute"||d==="off"){j(0),o([s,'<div class="lizos-term-line"><span class="lizos-term-ok">[VOL]</span> MUTE</div>']);return}if(d==="on"){ie(!0),r("toggle"),o([s,`<div class="lizos-term-line"><span class="lizos-term-ok">[VOL]</span> ${Math.round(A()*100)}%</div>`]);return}const l=Number(d);if(Number.isFinite(l)&&l>=0&&l<=100){const t=j(l/100);t>0&&r("tick"),o([s,`<div class="lizos-term-line"><span class="lizos-term-ok">[VOL]</span> ${t>0?`${Math.round(t*100)}%`:"MUTE"}</div>`]);return}o([s,'<div class="lizos-term-line lizos-term-dim">usage: vol &lt;0-100|+|-|mute|on&gt;</div>']);return}if(i==="neofetch"){const l=document.documentElement.classList.contains("dark"),t=Math.round(A()*100),c=e.pet.getState(),h=e.stats.getState();o([s,`<div class="lizos-term-line"><span class="lizos-term-accent">█▀█</span> <span class="lizos-term-cmd">Liz Folio v3.0</span> · ${l?"907X DARK":"TP-7 SILVER"}</div>`,`<div class="lizos-term-line"><span class="lizos-term-accent">█▄█</span> fx:${G()} · vol:${t>0?`${t}%`:"MUTE"} · scan:${e.getScanlinesEnabled()?"ON":"OFF"}</div>`,`<div class="lizos-term-line lizos-term-dim">pet:L${c.level} ${c.mood} · stats:${h.source==="github"&&h.handle?`@${f(h.handle)}`:"LOCAL"} ${h.events}E · ${h.activeDays}d act</div>`]),r("click");return}if(i==="help"||i==="?"){o([s,'<div class="lizos-term-line"><span class="lizos-term-cmd">ps top kill</span> &lt;pid|name&gt; · <span class="lizos-term-cmd">ls cd pwd cat echo rm</span></div>','<div class="lizos-term-line"><span class="lizos-term-cmd">stats</span> [act|stack|repos] · <span class="lizos-term-cmd">gh</span> [user|reset] · <span class="lizos-term-cmd">pet</span> [feed|ping|sleep]</div>','<div class="lizos-term-line"><span class="lizos-term-cmd">open play pause prev next vol fx theme reboot neofetch</span></div>','<div class="lizos-term-line lizos-term-dim">apps: archive stats arcade tetris mario sys home clear</div>']),r("tick");return}r("tick"),o([s,`<div class="lizos-term-line lizos-term-err">zsh: not found: ${f(i)} (try 'help')</div>`])},P=a=>{!u||k.length===0||(a==="up"?L=Math.max(0,L-1):L=Math.min(k.length,L+1),u.value=L<k.length&&k[L]||"",u.focus(),r("tick"))};return{id:"term",mount(a,p){le(),e=p,b=a,a.className="lizos-app-view lizos-term",a.removeAttribute("style"),a.innerHTML=`
        <div class="lizos-term-body" data-term-output data-scroll-lock></div>
        <form class="lizos-term-form" data-term-form>
          <span class="lizos-term-prompt" aria-hidden="true">
            liz07:<span class="lizos-term-path" data-term-cwd>~</span>$
          </span>
          <input
            type="text"
            class="lizos-term-input"
            data-term-input
            autocomplete="off"
            autocorrect="off"
            autocapitalize="off"
            spellcheck="false"
            aria-label="Liz Folio terminal command input"
            placeholder="help / ps / stats / gh / ls"
          />
          <span class="lizos-term-cursor" aria-hidden="true"></span>
        </form>
      `,g=a.querySelector("[data-term-output]"),x=a.querySelector("[data-term-cwd]"),M=a.querySelector("[data-term-form]"),u=a.querySelector("[data-term-input]"),a.addEventListener("click",()=>{window.getSelection()?.toString()||u?.focus()},{signal:p.signal}),M?.addEventListener("submit",n=>{if(n.preventDefault(),!u)return;const i=u.value;u.value="",$(.95,"latch"),C(i)},{signal:p.signal}),u?.addEventListener("keydown",n=>{if(n.key==="Escape"){n.preventDefault(),n.stopPropagation(),u?.blur(),e?.focusChassis(),r("tick"),e?.goBack();return}if(n.key==="Tab"){n.preventDefault(),n.stopPropagation(),N();return}if(n.key==="ArrowRight"&&u&&u.selectionStart===u.value.length&&u.selectionEnd===u.value.length){n.preventDefault(),n.stopPropagation(),N();return}if(n.key==="ArrowUp"){n.preventDefault(),n.stopPropagation(),P("up");return}if(n.key==="ArrowDown"){n.preventDefault(),n.stopPropagation(),P("down");return}n.stopPropagation()},{signal:p.signal}),O=p.bus.on("term:exec",({cmd:n})=>{!e||!g||(e.getActiveApp()!=="term"&&e.openApp("term",{pushHistory:!0}),C(n))}),I(!1)},onActivate(a){if(E=!0,e&&(e.setModeLabel("TERM"),e.setDockHint("↑↓ HIST · →/TAB COMP · BACK"),e.setSoftAction('<span class="text-[#E05320]">●</span> RUN')),a){const p=F(a);p?R(p):C(a)}window.requestAnimationFrame(()=>{E&&!e?.signal.aborted&&u?.focus()})},onDeactivate(){E=!1,S(),u?.blur()},onDpad(a){return a==="up"||a==="down"?(P(a),!0):a==="right"?(N(),!0):(a==="left"&&u?.blur(),!1)},onConfirm(){if(!u)return!1;const a=u.value.trim()||"neofetch";return u.value="",$(.95,"latch"),C(a),!0},onBack(){return u?.blur(),!1},getOsd(a){return a==="up"||a==="down"?"NAV ↑↓ · 浏览历史命令":a==="right"?"NAV → · 自动补全命令/路径":a==="exec"?"ENT · 执行当前终端命令":a==="left"||a==="return"?"BACK · 退出终端并返回":a==="focus-term"?"TERM · 返回上一模块":null},getBadgeText(){return"ZSH"},destroy(){E=!1,S(),O?.(),O=null,b&&(b.innerHTML=""),b=null,g=null,x=null,M=null,u=null,e=null}}}export{me as createTermApp};
