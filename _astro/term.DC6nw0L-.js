import{e as $,f as Z,F as R,s as J,c as ee,a as te}from"./tape-player.BLrLr8M3.js";import{e as u}from"./IslandConsoleHub.astro_astro_type_script_index_0_lang.B63pH74K.js";import{p as se}from"./motion.BCyKbBJC.js";import{p as r,t as ie,a as j,c as B,d as le,g as M}from"./sound.CevPWB1g.js";import"./site.C8XhkuuN.js";import"./router.2W7FzLmj.js";const W="lizos-term-css",w=["ps","top","kill","ls","cd","pwd","cat","echo","rm","pet","stats","gh","reboot","open","play","pause","prev","next","theme","fx","vol","sound","neofetch","tetris","mario","arcade","sys","archive","clear","home","exit","help"];function re(){if(typeof document>"u"||document.getElementById(W))return;const e=document.createElement("style");e.id=W,e.textContent=`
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
  `,document.head.appendChild(e)}function _(e){return e==="/"?"~":e}function G(e,b){return`<div class="lizos-term-line"><span class="lizos-term-prompt">liz07:<span class="lizos-term-path">${u(_(e))}</span>$</span> <span class="lizos-term-cmd">${u(b)}</span></div>`}function q(e=te()){return R.find(b=>b.id===e)?.label??e.toUpperCase()}function X(e){return e.length>=2&&(e.startsWith('"')&&e.endsWith('"')||e.startsWith("'")&&e.endsWith("'"))?e.slice(1,-1):e}function me(){let e=null,b=null,g=null,E=null,H=null,m=null,T=!1,z="/";const k=["neofetch","ps","ls","help"];let x=k.length,O=0;const S=new Set;let N=null;const C=()=>{S.forEach(a=>window.clearTimeout(a)),S.clear()},I=a=>{z=a,E&&(E.textContent=_(a))},o=a=>{if(g){for(C(),g.insertAdjacentHTML("beforeend",a.join(""));g.children.length>64;)g.firstElementChild?.remove();g.scrollTop=g.scrollHeight}},F=(a=!1)=>{if(!g)return;C();const d=e?.payload,n=e?.pet.getState(),l=[G(z,"uname -a"),`<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> Liz Folio v2.0 microkernel · ${d?.frames?.length??6} frames</div>`,`<div class="lizos-term-line"><span class="lizos-term-accent">&gt;</span> UNIT-07 L${n?.level??1} ${u(n?.mood??"IDLE")} · VFS mounted</div>`,`<div class="lizos-term-line lizos-term-dim">↑↓ hist · Tab/→ complete · 'help'</div>`];if(!a||se()){g.innerHTML=l.join(""),g.scrollTop=g.scrollHeight;return}g.innerHTML="",l.forEach((f,p)=>{const c=window.setTimeout(()=>{S.delete(c),!(e?.signal.aborted||!g)&&(g.insertAdjacentHTML("beforeend",f),g.scrollTop=g.scrollHeight)},p*20);S.add(c)})},V=a=>{if(!e)return null;const d=a.trim();if(!d||d==="~"||d==="/home/liz07")return"/";const n=e.vfs.resolve(z,d),l=e.vfs.stat(n);if(l?.kind==="dir")return l.path;if(z==="/"&&!d.startsWith("/")){const f=e.vfs.resolve("/archive",d),p=e.vfs.stat(f);if(p?.kind==="dir")return p.path}return null},K=a=>{const d=a.trim().toLowerCase(),n=e?.payload;if(!n||!d)return null;const l=n.frames.find(i=>i.code.toLowerCase()===d);if(l)return{code:l.code,title:l.title,meta:l.meta||l.kind,summary:l.summary,url:l.url};const f=n.essays.find(i=>i.code.toLowerCase()===d);if(f)return{code:f.code,title:f.title,meta:f.meta,summary:f.summary||f.url,url:f.url};if(n.dailyCode.toLowerCase()===d||d==="daily")return{code:n.dailyCode,title:n.dailyTitle,meta:`${n.dailyFullDate||n.dailyDate} · ${n.dailyMood}`,summary:n.dailyTitle,url:`/daily#${n.dailyCode}`};const p=n.labs.find(i=>i.code.toLowerCase()===d)||(d==="lab"?n.labs[0]:void 0);if(p)return{code:p.code,title:p.title,meta:p.meta,summary:p.summary,url:p.url};const c=n.projects.find(i=>i.vol.toLowerCase()===d)||(d==="project"?n.projects[0]:void 0);return c?{code:c.vol,title:c.title,meta:c.status,summary:c.tagline,url:c.url}:null},Y=a=>{const d=e?.payload,n=[...d?.frames.map(t=>t.code)??[],...d?.essays.map(t=>t.code)??[],...d?.labs.map(t=>t.code)??[],...d?.dailyCode?[d.dailyCode]:[]],l=e?e.vfs.ls(z):[],f=l.map(t=>t.kind==="dir"?`${t.name}/`:t.name),p=l.filter(t=>t.kind==="dir").map(t=>t.name),c=a.split(/\s+/);if(c.length<=1){const t=(c[0]||"").toLowerCase();return t?w.filter(v=>v.startsWith(t)):[...w]}const i=c[0]?.toLowerCase()||"",L=(c[c.length-1]||"").toLowerCase();let s;return i==="cd"?s=[...p,"..","~","/archive","/lab","/notes","/sys","/arcade"]:i==="ls"?s=[...f,"/","/archive","/lab","/notes","/sys"]:i==="cat"||i==="rm"?s=[...f,...n,"/sys/stats.json","/notes/readme.txt","/sys/info","/sys/pet.json"]:i==="kill"?s=["2","3","4","tape","stats","pet"]:i==="pet"?s=["feed","ping","sleep","wake","status","open"]:i==="stats"?s=["act","stack","repos","status","open"]:i==="gh"?s=["reset"]:i==="fx"?s=R.map(t=>t.id):i==="vol"||i==="sound"?s=["+","-","mute","on","25","50","75","100"]:i==="open"?s=[...n,"slide0","slide1","slide2","slide3","slide4"]:s=[...f,...n],s.filter(t=>t.toLowerCase().startsWith(L))},P=()=>{if(!m)return;const d=m.value.trimStart();if(!d){m.value=w[O%w.length]||"neofetch",O=(O+1)%w.length,m.focus(),r("tick");return}const n=d.split(/\s+/),l=Y(d);if(l.length===0){r("microTick");return}if(n.length===1){const f=l.findIndex(c=>c.toLowerCase()===n[0]?.toLowerCase()),p=f>=0?l[(f+1)%l.length]:l[0];p&&(m.value=p)}else{const f=n[n.length-1]||"",p=l.findIndex(i=>i.toLowerCase()===f.toLowerCase()),c=p>=0?l[(p+1)%l.length]:l[0];c&&(n[n.length-1]=c,m.value=n.join(" "))}m.focus(),r("tick")},Q=(a,d)=>{if(!e)return[a];const n=e.proc.list(),l=[a];if(d){const f=e.pet.getState(),p=e.stats.getState(),c=n.filter(i=>i.state==="RUNNING").length;l.push(`<div class="lizos-term-line"><span class="lizos-term-accent">TOP</span> ${c}/${n.length} RUN · PET L${f.level} ${f.energy}% · STATS ${p.source==="github"&&p.handle?`@${u(p.handle)}`:`${p.events}E`}</div>`)}return l.push('<div class="lizos-term-line lizos-term-dim">PID  NAME            STATE    DETAIL</div>'),n.forEach(f=>{const p=f.state==="RUNNING"?"lizos-term-accent":f.state==="IDLE"?"lizos-term-ok":"lizos-term-dim",c=String(f.pid).padEnd(4," "),i=f.name.padEnd(15," "),L=f.state.padEnd(8," ");l.push(`<div class="lizos-term-line">${u(c)} ${u(i)} <span class="${p}">${u(L)}</span> ${u(f.detail||"")}</div>`)}),l},A=a=>{if(!e)return;const d=a.trim();if(!d){F(!1);return}k[k.length-1]!==d&&(k.push(d),k.length>32&&k.shift()),x=k.length,e.bus.emit("term:cmd",{cmd:d});const n=d.split(/\s+/),l=(n[0]||"").toLowerCase(),f=n.slice(1),p=f.join(" ").trim(),c=p.toLowerCase(),i=G(z,d),L=e.payload;if(l==="clear"){g&&(g.innerHTML=""),r("tick");return}if(l==="home"||l==="exit"||l==="back"){m?.blur(),r("tick"),$(.75,"click"),l==="home"?e.openApp("home",{pushHistory:!1}):e.goBack();return}if(l==="archive"){m?.blur(),r("latch"),e.openApp("archive",{pushHistory:!0});return}if(l==="arcade"){m?.blur(),r("latch"),e.openApp("arcade",{pushHistory:!0});return}if(l==="tetris"){m?.blur(),r("latch"),e.openApp("arcade",{pushHistory:!0,subLaunch:"tetris"});return}if(l==="mario"){m?.blur(),r("latch"),e.openApp("arcade",{pushHistory:!0,subLaunch:"mario"});return}if(l==="sys"){m?.blur(),r("latch"),e.openApp("sys",{pushHistory:!0});return}if(l==="boot"||l==="tp7"){r("click"),o([i,'<div class="lizos-term-line"><span class="lizos-term-accent">→</span> opening TP-7 standby deck...</div>']),e.openBootDeck();return}if(l==="ps"||l==="top"){o(Q(i,l==="top")),r("tick");return}if(l==="kill"){if(!p){o([i,'<div class="lizos-term-line lizos-term-dim">usage: kill &lt;pid|name&gt; (2:tape 3:stats 4:pet)</div>']),r("tick");return}const s=e.proc.kill(p);r(s.ok?"latch":"tick"),s.ok&&$(.8,"latch"),o([i,`<div class="lizos-term-line"><span class="${s.ok?"lizos-term-ok":"lizos-term-err"}">[${s.ok?"OK":"ERR"}]</span> ${u(s.msg)}</div>`]);return}if(l==="pwd"){o([i,`<div class="lizos-term-line"><span class="lizos-term-ok">${u(z)}</span></div>`]),r("tick");return}if(l==="cd"){const s=V(p);if(!s){o([i,`<div class="lizos-term-line lizos-term-err">cd: no such directory: ${u(p)}</div>`]),r("tick");return}I(s),o([i,`<div class="lizos-term-line lizos-term-dim">cwd → ${u(s)}</div>`]),r("tick");return}if(l==="ls"){const s=p?e.vfs.resolve(z,p):z,t=e.vfs.stat(s);if(!t){o([i,`<div class="lizos-term-line lizos-term-err">ls: cannot access '${u(p)}': No such path</div>`]),r("tick");return}if(t.kind==="file"){o([i,`<div class="lizos-term-line">${u(t.name)} <span class="lizos-term-dim">${t.size}B ${t.readonly?"RO":"RW"}</span></div>`]),r("tick");return}const v=e.vfs.ls(t.path);if(v.length===0){o([i,'<div class="lizos-term-line lizos-term-dim">(empty)</div>']),r("tick");return}const h=v.map(y=>y.kind==="dir"?`<span class="lizos-term-accent">${u(y.name)}/</span>`:`<span class="lizos-term-cmd">${u(y.name)}</span>`);o([i,`<div class="lizos-term-line">${h.join("  ")}</div>`]),r("tick");return}if(l==="cat"){if(!p){o([i,'<div class="lizos-term-line lizos-term-dim">usage: cat &lt;file|code&gt;</div>']),r("tick");return}const s=c==="readme"||c==="readme.md"?"/notes/readme.txt":e.vfs.resolve(z,p),t=e.vfs.read(s);if(t!==null){const h=t.split(`
`).slice(0,28);o([i,...h.map(y=>`<div class="lizos-term-line">${u(y||" ")}</div>`)]),r("tick");return}const v=K(c);if(v){o([i,`<div class="lizos-term-line"><span class="lizos-term-accent">[${u(v.code)}]</span> ${u(v.title)}</div>`,`<div class="lizos-term-line lizos-term-dim">${u(v.meta)} · 'open ${u(v.code)}'</div>`]),r("tick");return}o([i,`<div class="lizos-term-line lizos-term-err">cat: ${u(p)}: No such file or code</div>`]),r("tick");return}if(l==="echo"){const s=/^(.*?)\s*(>>?)\s*(\S+)\s*$/.exec(p);if(!s){o([i,`<div class="lizos-term-line">${u(X(p))}</div>`]),r("tick");return}const t=X((s[1]??"").trim()),v=s[2],h=s[3]??"",y=e.vfs.resolve(z,h),U=v===">>"?e.vfs.append(y,t):e.vfs.write(y,t);r(U?"click":"tick"),o([i,U?`<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> ${v===">>"?"appended":"wrote"} ${t.length}B → ${u(y)}</div>`:`<div class="lizos-term-line lizos-term-err">[ERR] vfs: read-only or invalid path: ${u(y)}</div>`]);return}if(l==="rm"){if(!p){o([i,'<div class="lizos-term-line lizos-term-dim">usage: rm &lt;path&gt;</div>']),r("tick");return}const s=e.vfs.resolve(z,p);if(e.vfs.rm(s)){r("click"),o([i,`<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> removed ${u(s)}</div>`]);return}const v=e.vfs.stat(s);r("tick"),o([i,`<div class="lizos-term-line lizos-term-err">rm: ${v?.readonly?"read-only":"cannot remove"} '${u(s)}'</div>`]);return}if(l==="pet"){const s=(f[0]||"status").toLowerCase();if(s==="open"){m?.blur(),r("latch"),e.openApp("pet",{pushHistory:!0});return}if(s==="feed"){const t=e.pet.feed();r("latch"),$(.75,"latch"),o([i,`<div class="lizos-term-line"><span class="lizos-term-accent">[PET]</span> +15 XP · L${t.level} (${t.xp}/${t.xpMax}) · EN ${t.energy}% · ${t.mood}</div>`]);return}if(s==="ping"){const t=e.pet.ping();r("click"),$(.6,"click"),o([i,`<div class="lizos-term-line"><span class="lizos-term-accent">[PET]</span> +10 XP · L${t.level} (${t.xp}/${t.xpMax}) · ${t.mood}</div>`]);return}if(s==="sleep"||s==="wake"){const t=e.pet.getState(),h=s==="sleep"&&!t.sleeping||s==="wake"&&t.sleeping||s==="sleep"?e.pet.toggleSleep():t;r("toggle"),o([i,`<div class="lizos-term-line"><span class="lizos-term-ok">[PET]</span> ${h.sleeping?"SLEEPING":"AWAKE"} · EN ${h.energy}% · ${h.mood}</div>`]);return}if(s==="status"){const t=e.pet.getState();r("tick"),o([i,`<div class="lizos-term-line"><span class="lizos-term-accent">${u(t.name)}</span> LVL ${t.level} (${t.xp}/${t.xpMax} XP) · EN ${t.energy}% · ${t.mood}</div>`]);return}o([i,'<div class="lizos-term-line lizos-term-dim">usage: pet [feed|ping|sleep|wake|status|open]</div>']),r("tick");return}if(l==="stats"){const s=(f[0]||"").toLowerCase();if(!s||s==="open"){m?.blur(),r("latch"),e.openApp("stats",{pushHistory:!0});return}if(s==="act"||s==="activity"){e.stats.setLens("activity"),m?.blur(),r("latch"),e.openApp("stats",{pushHistory:!0});return}if(s==="stack"||s==="lang"||s==="languages"){e.stats.setLens("languages"),m?.blur(),r("latch"),e.openApp("stats",{pushHistory:!0});return}if(s==="repos"||s==="repo"){e.stats.setLens("repos"),m?.blur(),r("latch"),e.openApp("stats",{pushHistory:!0});return}if(s==="status"){const t=e.stats.getState(),v=t.languages[0];r("tick"),o([i,`<div class="lizos-term-line"><span class="lizos-term-accent">[STATS]</span> ${t.source==="github"&&t.handle?`@${u(t.handle)}`:"LOCAL"} · ${t.events} EVENTS · ${v?`${u(v.name)} ${v.pct}%`:""} · LENS ${t.lens.toUpperCase()}</div>`]);return}o([i,'<div class="lizos-term-line lizos-term-dim">usage: stats [act|stack|repos|status|open]</div>']),r("tick");return}if(l==="gh"){const s=(f[0]||"").trim();if(s.toLowerCase()==="reset"){e.stats.resetLocal(),r("toggle"),o([i,'<div class="lizos-term-line"><span class="lizos-term-ok">[GH]</span> reset to LOCAL telemetry</div>']);return}if(!s&&!e.stats.getState().handle){o([i,'<div class="lizos-term-line lizos-term-dim">usage: gh &lt;username|reset&gt;</div>']),r("tick");return}r("tick"),o([i,`<div class="lizos-term-line"><span class="lizos-term-accent">[GH]</span> syncing ${s?`@${u(s.replace(/^@+/,""))}`:"stored handle"}...</div>`]),e.stats.syncGithub(s||void 0).then(t=>{!e||e.signal.aborted||(t.error?o([`<div class="lizos-term-line lizos-term-err">[GH] ${u(t.error)} (fallback LOCAL)</div>`]):o([`<div class="lizos-term-line"><span class="lizos-term-ok">[GH]</span> @${u(t.handle)} · ${t.publicRepos} repos · ${t.totalStars}★ · ${t.events} events</div>`]))});return}if(l==="reboot"){m?.blur(),e.focusChassis(),r("latch"),$(.9,"latch"),o([i,'<div class="lizos-term-line"><span class="lizos-term-accent">[SYS]</span> rebooting Liz Folio...</div>']),e.openApp("home",{pushHistory:!1}),e.bus.emit("ui:reboot",{force:!0});return}if(l==="open"){if(!c){const h=z.startsWith("/archive/selected")?1:z.startsWith("/archive/writing")?2:z.startsWith("/archive/field")?3:z.startsWith("/sys")?4:0;r("click"),e.scrollToSlide(h),o([i,`<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> slide → 0${h+1}</div>`]);return}const s=/^(?:slide)?([0-4])$/.exec(c);if(s){const h=Number(s[1]);r("click"),e.scrollToSlide(h),o([i,`<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> scrolling to slide ${h}</div>`]);return}const t={hub:0,selected:1,writing:2,field:3,exposure:4};if(c in t){const h=t[c];r("click"),e.scrollToSlide(h),o([i,`<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> slide → ${c}</div>`]);return}if(c==="shelf"||c==="uses"){r("click"),o([i,'<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> opening /shelf</div>']),e.navigate("/shelf");return}const v=K(c);if(v){r("click"),o([i,`<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> opening ${u(v.code)} → ${u(v.url)}</div>`]),e.navigate(v.url);return}o([i,`<div class="lizos-term-line lizos-term-err">open: target '${u(p)}' not found</div>`]),r("tick");return}if(l==="play"||l==="pause"){const s=e.getTapeState();(l==="play"&&!s.playing||l==="pause"&&s.playing)&&e.toggleTape();const t=e.getTapeState();r("latch"),$(.75,"latch"),o([i,`<div class="lizos-term-line"><span class="lizos-term-ok">[TAPE]</span> ${t.playing?"PLAYING":"PAUSED"} · ${u(t.track.code)} ${Z(t.currentTime)}</div>`]);return}if(l==="prev"||l==="next"){l==="prev"?e.prevTape():e.nextTape();const s=e.getTapeState();r("tick"),$(.55,"tick"),o([i,`<div class="lizos-term-line"><span class="lizos-term-ok">[TAPE]</span> ${u(s.track.code)} ${u(s.track.title)}</div>`]);return}if(l==="theme"){const s=document.querySelector("[data-theme-toggle]");s?s.click():(document.documentElement.classList.toggle("dark"),window.dispatchEvent(new CustomEvent("archive:theme-change"))),r("toggle"),$(.85,"latch"),window.setTimeout(()=>{if(e?.signal.aborted)return;const t=document.documentElement.classList.contains("dark");o([i,`<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> chassis → ${t?"907X DARK":"TP-7 SILVER"}</div>`])},35);return}if(l==="fx"){const s=c?R.find(v=>v.id===c||v.label.toLowerCase()===c):void 0;if(c&&!s){o([i,'<div class="lizos-term-line lizos-term-dim">usage: fx [wave|hybrid|sweep|radar]</div>']),r("tick");return}const t=s?J(s.id):ee();r("tick"),$(1,"shutter"),o([i,`<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> fx → <span class="lizos-term-cmd">${q(t)}</span></div>`]);return}if(l==="vol"||l==="sound"){if(!c){if(l==="sound"){const v=ie(),h=Math.round(M()*100);o([i,`<div class="lizos-term-line"><span class="lizos-term-ok">[VOL]</span> ${v?`${h}%`:"MUTE"}</div>`]);return}const t=Math.round(M()*100);r("tick"),o([i,`<div class="lizos-term-line"><span class="lizos-term-ok">[VOL]</span> ${t>0?`${t}%`:"MUTE"} · vol &lt;0-100|+|-|mute&gt;</div>`]);return}if(c==="+"||c==="up"){const t=j(1);t>0&&r("tick"),o([i,`<div class="lizos-term-line"><span class="lizos-term-ok">[VOL]</span> ${Math.round(t*100)}%</div>`]);return}if(c==="-"||c==="down"){const t=j(-1);t>0&&r("tick"),o([i,`<div class="lizos-term-line"><span class="lizos-term-ok">[VOL]</span> ${t>0?`${Math.round(t*100)}%`:"MUTE"}</div>`]);return}if(c==="mute"||c==="off"){B(0),o([i,'<div class="lizos-term-line"><span class="lizos-term-ok">[VOL]</span> MUTE</div>']);return}if(c==="on"){le(!0),r("toggle"),o([i,`<div class="lizos-term-line"><span class="lizos-term-ok">[VOL]</span> ${Math.round(M()*100)}%</div>`]);return}const s=Number(c);if(Number.isFinite(s)&&s>=0&&s<=100){const t=B(s/100);t>0&&r("tick"),o([i,`<div class="lizos-term-line"><span class="lizos-term-ok">[VOL]</span> ${t>0?`${Math.round(t*100)}%`:"MUTE"}</div>`]);return}o([i,'<div class="lizos-term-line lizos-term-dim">usage: vol &lt;0-100|+|-|mute|on&gt;</div>']);return}if(l==="neofetch"){const s=document.documentElement.classList.contains("dark"),t=Math.round(M()*100),v=e.pet.getState(),h=e.stats.getState();o([i,`<div class="lizos-term-line"><span class="lizos-term-accent">█▀█</span> <span class="lizos-term-cmd">Liz Folio v3.0</span> · ${s?"907X DARK":"TP-7 SILVER"}</div>`,`<div class="lizos-term-line"><span class="lizos-term-accent">█▄█</span> fx:${q()} · vol:${t>0?`${t}%`:"MUTE"} · scan:${e.getScanlinesEnabled()?"ON":"OFF"}</div>`,`<div class="lizos-term-line lizos-term-dim">pet:L${v.level} ${v.mood} · stats:${h.source==="github"&&h.handle?`@${u(h.handle)}`:"LOCAL"} ${h.events}E · up:${L?.exposure.uptimeDays??914}d</div>`]),r("click");return}if(l==="help"||l==="?"){o([i,'<div class="lizos-term-line"><span class="lizos-term-cmd">ps top kill</span> &lt;pid|name&gt; · <span class="lizos-term-cmd">ls cd pwd cat echo rm</span></div>','<div class="lizos-term-line"><span class="lizos-term-cmd">stats</span> [act|stack|repos] · <span class="lizos-term-cmd">gh</span> [user|reset] · <span class="lizos-term-cmd">pet</span> [feed|ping|sleep]</div>','<div class="lizos-term-line"><span class="lizos-term-cmd">open play pause prev next vol fx theme reboot neofetch</span></div>','<div class="lizos-term-line lizos-term-dim">apps: archive stats arcade tetris mario sys home clear</div>']),r("tick");return}r("tick"),o([i,`<div class="lizos-term-line lizos-term-err">zsh: not found: ${u(l)} (try 'help')</div>`])},D=a=>{!m||k.length===0||(a==="up"?x=Math.max(0,x-1):x=Math.min(k.length,x+1),m.value=x<k.length&&k[x]||"",m.focus(),r("tick"))};return{id:"term",mount(a,d){re(),e=d,b=a,a.className="lizos-app-view lizos-term",a.removeAttribute("style"),a.innerHTML=`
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
      `,g=a.querySelector("[data-term-output]"),E=a.querySelector("[data-term-cwd]"),H=a.querySelector("[data-term-form]"),m=a.querySelector("[data-term-input]"),a.addEventListener("click",()=>{window.getSelection()?.toString()||m?.focus()},{signal:d.signal}),H?.addEventListener("submit",n=>{if(n.preventDefault(),!m)return;const l=m.value;m.value="",$(.95,"latch"),A(l)},{signal:d.signal}),m?.addEventListener("keydown",n=>{if(n.key==="Escape"){n.preventDefault(),n.stopPropagation(),m?.blur(),e?.focusChassis(),r("tick"),e?.goBack();return}if(n.key==="Tab"){n.preventDefault(),n.stopPropagation(),P();return}if(n.key==="ArrowRight"&&m&&m.selectionStart===m.value.length&&m.selectionEnd===m.value.length){n.preventDefault(),n.stopPropagation(),P();return}if(n.key==="ArrowUp"){n.preventDefault(),n.stopPropagation(),D("up");return}if(n.key==="ArrowDown"){n.preventDefault(),n.stopPropagation(),D("down");return}n.stopPropagation()},{signal:d.signal}),N=d.bus.on("term:exec",({cmd:n})=>{!e||!g||(e.getActiveApp()!=="term"&&e.openApp("term",{pushHistory:!0}),A(n))}),F(!1)},onActivate(a){if(T=!0,e&&(e.setModeLabel("TERM"),e.setDockHint("↑↓ HIST · →/TAB COMP · BACK"),e.setSoftAction('<span class="text-[#E05320]">●</span> RUN')),a){const d=V(a);d?I(d):A(a)}window.requestAnimationFrame(()=>{T&&!e?.signal.aborted&&m?.focus()})},onDeactivate(){T=!1,C(),m?.blur()},onDpad(a){return a==="up"||a==="down"?(D(a),!0):a==="right"?(P(),!0):(a==="left"&&m?.blur(),!1)},onConfirm(){if(!m)return!1;const a=m.value.trim()||"neofetch";return m.value="",$(.95,"latch"),A(a),!0},onBack(){return m?.blur(),!1},getOsd(a){return a==="up"||a==="down"?"NAV ↑↓ · 浏览历史命令":a==="right"?"NAV → · 自动补全命令/路径":a==="exec"?"ENT · 执行当前终端命令":a==="left"||a==="return"?"BACK · 退出终端并返回":a==="focus-term"?"TERM · 返回上一模块":null},getBadgeText(){return"ZSH"},destroy(){T=!1,C(),N?.(),N=null,b&&(b.innerHTML=""),b=null,g=null,E=null,H=null,m=null,e=null}}}export{me as createTermApp};
