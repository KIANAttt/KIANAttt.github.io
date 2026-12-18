import{p as c}from"./sound.CevPWB1g.js";function E(){document.querySelectorAll('[data-lab="ring-buffer"]').forEach(l=>{if(l.dataset.bound==="1")return;l.dataset.bound="1";const d=8,o=d-1,i=Array(d).fill(null);let t=0,e=0,p=1;const b=l.querySelector("[data-rb-slots]"),x=l.querySelector("[data-rb-pointers]"),$=l.querySelector("[data-rb-status]");function a(r){if(!b)return;const s=t&o,n=e&o,u=t-e;b.innerHTML=i.map((y,f)=>{const S=f===s,v=f===n;return`
              <div class="p-2 rounded-[3px] border-[1.5px] ${y!==null?"border-ink bg-accent/25":"border-hairline bg-canvas"} flex flex-col justify-between min-h-[68px]">
                <div class="flex items-center justify-between text-[10px] text-muted">
                  <span>[${f}]</span>
                  <span class="font-bold text-ink">${S&&v?"H/T":S?"H":v?"T":""}</span>
                </div>
                <div class="text-center font-bold text-ink py-1">${y??"—"}</div>
              </div>
            `}).join(""),x&&(x.textContent=`HEAD(W): ${t}→[${s}] · TAIL(R): ${e}→[${n}] · USED: ${u}/${d}`),$&&r&&($.textContent=r)}l.querySelectorAll("[data-rb-action]").forEach(r=>{r.addEventListener("click",()=>{const s=r.dataset.rbAction;if(s==="enqueue"){if(t-e>=d){c("click"),a("缓冲区已满 (head - tail === 8)，等待消费者读取！");return}const n=t&o;i[n]=`F${String(p++).padStart(2,"0")}`,t+=1,c("latch"),a(`零拷贝写入槽位 [${n}]，写指针推进至 ${t}`)}else if(s==="dequeue"){if(t===e){c("click"),a("缓冲区为空 (head === tail)，无可读取帧");return}const n=e&o,u=i[n];i[n]=null,e+=1,c("zip"),a(`读取并释放槽位 [${n}] (${u})，读指针推进至 ${e}`)}else s==="reset"&&(i.fill(null),t=0,e=0,p=1,c("toggle"),a("已复位读写指针，无内存重新分配"))})}),a()})}document.addEventListener("astro:page-load",E);
