import{p as c}from"./sound.CevPWB1g.js";function E(){document.querySelectorAll('[data-lab="ring-buffer"]').forEach(l=>{if(l.dataset.bound==="1")return;l.dataset.bound="1";const o=8,d=o-1,i=Array(o).fill(null);let t=0,e=0,b=1;const p=l.querySelector("[data-rb-slots]"),$=l.querySelector("[data-rb-pointers]"),x=l.querySelector("[data-rb-status]");function a(r){if(!p)return;const s=t&d,n=e&d,u=t-e;p.innerHTML=i.map((y,f)=>{const S=f===s,v=f===n;return`
              <div class="p-2 rounded-[8px] border ${y!==null?"border-accent bg-accent-soft":"border-hairline bg-canvas"} flex flex-col justify-between min-h-[68px]">
                <div class="flex items-center justify-between text-[10px] text-muted">
                  <span>[${f}]</span>
                  <span class="font-bold text-ink">${S&&v?"H/T":S?"H":v?"T":""}</span>
                </div>
                <div class="text-center font-bold text-ink py-1">${y??"—"}</div>
              </div>
            `}).join(""),$&&($.textContent=`HEAD(W): ${t}→[${s}] · TAIL(R): ${e}→[${n}] · USED: ${u}/${o}`),x&&r&&(x.textContent=r)}l.querySelectorAll("[data-rb-action]").forEach(r=>{r.addEventListener("click",()=>{const s=r.dataset.rbAction;if(s==="enqueue"){if(t-e>=o){c("click"),a("缓冲区已满 (head - tail === 8)，等待消费者读取！");return}const n=t&d;i[n]=`F${String(b++).padStart(2,"0")}`,t+=1,c("latch"),a(`零拷贝写入槽位 [${n}]，写指针推进至 ${t}`)}else if(s==="dequeue"){if(t===e){c("click"),a("缓冲区为空 (head === tail)，无可读取帧");return}const n=e&d,u=i[n];i[n]=null,e+=1,c("zip"),a(`读取并释放槽位 [${n}] (${u})，读指针推进至 ${e}`)}else s==="reset"&&(i.fill(null),t=0,e=0,b=1,c("toggle"),a("已复位读写指针，无内存重新分配"))})}),a()})}document.addEventListener("astro:page-load",E);
