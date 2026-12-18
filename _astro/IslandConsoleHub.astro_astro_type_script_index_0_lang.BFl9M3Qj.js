import{n as fa}from"./router.2W7FzLmj.js";import{e as U,g as de,c as He,a as te,F as Pt,s as Xs,f as Xe,m as ha}from"./tape-player.CgcdUCNb.js";import{p as m,b as Js,t as Zs,a as $e,g as Gt,c as Je,d as ga,s as ma}from"./sound.BGpPoOFG.js";import{p as Nt}from"./motion.CL53S3WR.js";import"./site.C8XhkuuN.js";const De="lizos-hi-tetris",ae=10,Dt=18,ya=.45,va=12,ba=.16,wa=.165,ys=.048,vs=.045,Sa=["I","O","T","S","Z","J","L"],Ea={I:[[[0,1],[1,1],[2,1],[3,1]],[[2,0],[2,1],[2,2],[2,3]],[[0,2],[1,2],[2,2],[3,2]],[[1,0],[1,1],[1,2],[1,3]]],O:[[[1,0],[2,0],[1,1],[2,1]],[[1,0],[2,0],[1,1],[2,1]],[[1,0],[2,0],[1,1],[2,1]],[[1,0],[2,0],[1,1],[2,1]]],T:[[[1,0],[0,1],[1,1],[2,1]],[[1,0],[1,1],[2,1],[1,2]],[[0,1],[1,1],[2,1],[1,2]],[[1,0],[0,1],[1,1],[1,2]]],S:[[[1,0],[2,0],[0,1],[1,1]],[[1,0],[1,1],[2,1],[2,2]],[[1,1],[2,1],[0,2],[1,2]],[[0,0],[0,1],[1,1],[1,2]]],Z:[[[0,0],[1,0],[1,1],[2,1]],[[2,0],[1,1],[2,1],[1,2]],[[0,1],[1,1],[1,2],[2,2]],[[1,0],[0,1],[1,1],[0,2]]],J:[[[0,0],[0,1],[1,1],[2,1]],[[1,0],[2,0],[1,1],[1,2]],[[0,1],[1,1],[2,1],[2,2]],[[1,0],[1,1],[0,2],[1,2]]],L:[[[2,0],[0,1],[1,1],[2,1]],[[1,0],[1,1],[1,2],[2,2]],[[0,1],[1,1],[2,1],[0,2]],[[0,0],[1,0],[1,1],[1,2]]]},xa={I:"#FFFFFF",O:"#E5EAF0",T:"#C8D1DC",S:"#A3AEBC",Z:"#8E99A8",J:"#7B8696",L:"#D7DEE7"},ka=[[[0,0],[-1,0],[-1,-1],[0,2],[-1,2]],[[0,0],[1,0],[1,1],[0,-2],[1,-2]],[[0,0],[1,0],[1,-1],[0,2],[1,2]],[[0,0],[-1,0],[-1,1],[0,-2],[-1,-2]]],za=[[[0,0],[-2,0],[1,0],[-2,1],[1,-2]],[[0,0],[-1,0],[2,0],[-1,-2],[2,1]],[[0,0],[2,0],[-1,0],[2,-1],[-1,2]],[[0,0],[1,0],[-2,0],[1,2],[-2,-1]]],Ma=[0,100,300,500,800];function qe(){if(typeof window>"u")return 0;try{const e=window.localStorage.getItem(De),t=e?Number(e):0;return Number.isFinite(t)&&t>0?Math.floor(t):0}catch{return 0}}function Ue(e){if(!(typeof window>"u"))try{window.localStorage.setItem(De,String(Math.floor(e)))}catch{}}function ze(e,t,s,n,a,l){const u=Math.min(l,n*.5,a*.5);if(u<=.4){e.fillRect(t,s,n,a);return}e.beginPath(),e.moveTo(t+u,s),e.lineTo(t+n-u,s),e.quadraticCurveTo(t+n,s,t+n,s+u),e.lineTo(t+n,s+a-u),e.quadraticCurveTo(t+n,s+a,t+n-u,s+a),e.lineTo(t+u,s+a),e.quadraticCurveTo(t,s+a,t,s+a-u),e.lineTo(t,s+u),e.quadraticCurveTo(t,s,t+u,s),e.closePath(),e.fill()}function Me(e,t,s,n,a,l,u,h){const F=Math.max(0,Math.floor(n)),R=String(F).padStart(a,"0"),O=String(F),y=F===0?Math.max(0,a-1):Math.max(0,R.length-O.length);e.font=l,e.textBaseline="top";let D=t;if(y>0){const _=R.slice(0,y);e.fillStyle=h,e.fillText(_,D,s),D+=e.measureText(_).width}const j=R.slice(y);e.fillStyle=u,e.fillText(j,D,s)}class Ta{grid=[];bag=[];curKind="T";nextKind="I";curX=3;curY=0;curRot=0;score=0;lines=0;level=1;hiScore=qe();newHi=!1;ended=!1;gravityAccum=0;lockAccum=0;lockResets=0;isGrounded=!1;clearingRows=[];flashTimer=0;dpadLeft=!1;dpadRight=!1;keyLeft=!1;keyRight=!1;keyDown=!1;activeHorizDir=0;dasAccum=0;arrAccum=0;dasTriggered=!1;downAccum=0;callbacks;constructor(t){this.callbacks=t,this.resetBoard()}setHighScore(t){const s=Math.max(0,Math.floor(Number.isFinite(t)?t:0));s>this.hiScore&&(this.hiScore=s,Ue(this.hiScore))}getHighScore(){return this.hiScore=Math.max(this.hiScore,qe()),this.hiScore}getScore(){return this.score}getLines(){return this.lines}getLevel(){return this.level}isEnded(){return this.ended}start(){this.hiScore=Math.max(this.hiScore,qe()),this.newHi=!1,this.score=0,this.lines=0,this.level=1,this.ended=!1,this.clearingRows=[],this.flashTimer=0,this.clearHolds(),this.resetBoard(),this.bag=[],this.fillBag(),this.nextKind=this.drawFromBag(),this.spawnNextPiece(),this.callbacks.onScoreChange?.(this.score,this.lines,this.level)}clearHolds(){this.dpadLeft=!1,this.dpadRight=!1,this.keyLeft=!1,this.keyRight=!1,this.keyDown=!1,this.activeHorizDir=0,this.dasAccum=0,this.arrAccum=0,this.dasTriggered=!1,this.downAccum=0}resetBoard(){this.grid=Array.from({length:Dt},()=>Array(ae).fill(null))}fillBag(){const t=[...Sa];for(let s=t.length-1;s>0;s--){const n=Math.floor(Math.random()*(s+1)),a=t[s];t[s]=t[n],t[n]=a}this.bag.push(...t)}drawFromBag(){return this.bag.length<=2&&this.fillBag(),this.bag.shift()??"T"}spawnNextPiece(){if(this.curKind=this.nextKind,this.nextKind=this.drawFromBag(),this.curRot=0,this.curX=3,this.curY=this.curKind==="I"?-1:0,this.gravityAccum=0,this.lockAccum=0,this.lockResets=0,this.isGrounded=!1,!this.canPlace(this.curX,this.curY,this.curRot))if(this.canPlace(this.curX,this.curY-1,this.curRot))this.curY-=1;else{this.triggerGameOver();return}this.isGrounded=!this.canPlace(this.curX,this.curY+1,this.curRot)}getCells(t,s){return Ea[t][(s%4+4)%4]}canPlace(t,s,n){const a=this.getCells(this.curKind,n);for(const[l,u]of a){const h=t+l,F=s+u;if(h<0||h>=ae||F>=Dt||F>=0&&this.grid[F][h]!==null)return!1}return!0}getGhostY(){let t=this.curY;for(;this.canPlace(this.curX,t+1,this.curRot);)t++;return t}getGravityIntervalSec(){return Math.max(.095,.72*Math.pow(.84,this.level-1))}onPieceManipulated(){const t=!this.canPlace(this.curX,this.curY+1,this.curRot);t&&this.lockResets<va?(this.lockAccum=0,this.lockResets++):t||(this.lockAccum=0),this.isGrounded=t}moveX(t){return this.ended||this.clearingRows.length>0||!this.canPlace(this.curX+t,this.curY,this.curRot)?!1:(this.curX+=t,this.onPieceManipulated(),m("microTick"),!0)}rotate(t){if(this.ended||this.clearingRows.length>0)return!1;if(this.curKind==="O")return m("microTick"),!0;const s=this.curRot,n=s+t+4&3,a=this.curKind==="I"?za:ka,l=t===1?a[s]:a[n];for(const[u,h]of l){const F=t===1?u:-u,R=t===1?h:-h;if(this.canPlace(this.curX+F,this.curY+R,n))return this.curX+=F,this.curY+=R,this.curRot=n,this.onPieceManipulated(),m("tick"),!0}return!1}softDrop(t=!0){return this.ended||this.clearingRows.length>0?!1:this.canPlace(this.curX,this.curY+1,this.curRot)?(this.curY+=1,this.gravityAccum=0,this.addScore(1),this.isGrounded=!this.canPlace(this.curX,this.curY+1,this.curRot),t&&m("microTick"),!0):!1}hardDrop(){if(this.ended||this.clearingRows.length>0)return;const t=this.getGhostY(),s=Math.max(0,t-this.curY);this.curY=t,s>0&&this.addScore(s*2),this.lockCurrentPiece()}lockCurrentPiece(){const t=this.getCells(this.curKind,this.curRot);let s=!1;for(const[a,l]of t){const u=this.curX+a,h=this.curY+l;h<0?s=!0:h<Dt&&u>=0&&u<ae&&(this.grid[h][u]=this.curKind)}if(s){this.triggerGameOver();return}const n=[];for(let a=0;a<Dt;a++)this.grid[a].every(l=>l!==null)&&n.push(a);n.length>0?(this.clearingRows=n,this.flashTimer=ba,m("shutter"),U(n.length>=4?1.25:.9,"shutter")):(m("latch"),this.spawnNextPiece())}finishLineClear(){const t=this.clearingRows.length;if(t<=0)return;const s=new Set(this.clearingRows),n=this.grid.filter((l,u)=>!s.has(u));for(;n.length<Dt;)n.unshift(Array(ae).fill(null));this.grid=n,this.clearingRows=[];const a=(Ma[Math.min(4,t)]??800)*this.level;this.lines+=t,this.level=1+Math.floor(this.lines/10),this.addScore(a),this.callbacks.onLinesCleared?.(a,t),this.spawnNextPiece()}addScore(t){t<=0||(this.score+=t,this.score>this.hiScore&&(this.hiScore=this.score,this.newHi=!0,Ue(this.hiScore),this.callbacks.onHighScore?.(this.hiScore)),this.callbacks.onScoreChange?.(this.score,this.lines,this.level))}triggerGameOver(){this.ended=!0,this.clearHolds(),this.score>this.hiScore&&(this.hiScore=this.score,this.newHi=!0,Ue(this.hiScore),this.callbacks.onHighScore?.(this.hiScore)),m("shutter"),U(.95,"shutter"),this.callbacks.onGameOver(this.score,this.hiScore,this.newHi)}syncHorizHold(){const t=this.dpadLeft||this.keyLeft,s=this.dpadRight||this.keyRight,n=t&&!s?-1:s&&!t?1:0;n!==this.activeHorizDir&&(this.activeHorizDir=n,this.dasAccum=0,this.arrAccum=0,this.dasTriggered=!1)}step(t){if(!this.ended){if(this.clearingRows.length>0){this.flashTimer-=t,this.flashTimer<=0&&this.finishLineClear();return}if(this.activeHorizDir!==0)if(!this.dasTriggered)this.dasAccum+=t,this.dasAccum>=wa&&(this.dasTriggered=!0,this.arrAccum=0,this.moveX(this.activeHorizDir));else for(this.arrAccum+=t;this.arrAccum>=ys&&(this.arrAccum-=ys,!!this.moveX(this.activeHorizDir)););if(this.keyDown)for(this.downAccum+=t;this.downAccum>=vs&&(this.downAccum-=vs,!!this.softDrop(!1)););if(this.isGrounded=!this.canPlace(this.curX,this.curY+1,this.curRot),this.isGrounded)this.lockAccum+=t,this.lockAccum>=ya&&this.lockCurrentPiece();else{this.lockAccum=0,this.gravityAccum+=t;const s=this.getGravityIntervalSec();for(;this.gravityAccum>=s;)if(this.gravityAccum-=s,this.canPlace(this.curX,this.curY+1,this.curRot))this.curY+=1;else{this.isGrounded=!0;break}}}}onDpad(t){return this.ended?!1:t==="left"?(this.moveX(-1),!0):t==="right"?(this.moveX(1),!0):t==="up"?(this.rotate(1),!0):t==="down"?(this.softDrop(!0),!0):!1}onDpadHold(t,s){t==="left"?this.dpadLeft=s:this.dpadRight=s,this.syncHorizHold()}onConfirm(){return this.ended?!1:(this.hardDrop(),!0)}onKeyDown(t){if(this.ended)return!1;const s=t.key;return s==="ArrowLeft"||s==="a"||s==="A"?(t.preventDefault(),t.repeat||(this.keyLeft=!0,this.syncHorizHold(),this.moveX(-1)),!0):s==="ArrowRight"||s==="d"||s==="D"?(t.preventDefault(),t.repeat||(this.keyRight=!0,this.syncHorizHold(),this.moveX(1)),!0):s==="ArrowUp"||s==="w"||s==="W"?(t.preventDefault(),t.repeat||this.rotate(1),!0):s==="z"||s==="Z"||s==="q"||s==="Q"?(t.preventDefault(),t.repeat||this.rotate(-1),!0):s==="ArrowDown"||s==="s"||s==="S"?(t.preventDefault(),t.repeat||(this.keyDown=!0,this.downAccum=0,this.softDrop(!0)),!0):s===" "?(t.preventDefault(),t.repeat||this.hardDrop(),!0):!1}onKeyUp(t){const s=t.key;s==="ArrowLeft"||s==="a"||s==="A"?(this.keyLeft=!1,this.syncHorizHold()):s==="ArrowRight"||s==="d"||s==="D"?(this.keyRight=!1,this.syncHorizHold()):(s==="ArrowDown"||s==="s"||s==="S")&&(this.keyDown=!1,this.downAccum=0)}render(t,s,n){t.fillStyle="#07080A",t.fillRect(0,0,s,n);const a=Math.max(6,Math.floor((n-8)/Dt)),l=a*ae,u=a*Dt,h=Math.max(12,Math.min(20,Math.floor((s-l)*.12))),F=Math.min(138,Math.max(96,s-l-h-14)),R=l+h+F,O=Math.max(8,Math.floor((s-R)*.5)),y=Math.floor((n-u)*.5);t.fillStyle="#050608",t.fillRect(O,y,l,u),t.strokeStyle="rgba(142, 153, 168, 0.1)",t.lineWidth=1,t.beginPath();for(let A=1;A<ae;A++){const S=O+A*a+.5;t.moveTo(S,y),t.lineTo(S,y+u)}for(let A=1;A<Dt;A++){const S=y+A*a+.5;t.moveTo(O,S),t.lineTo(O+l,S)}if(t.stroke(),a>=10){t.fillStyle="rgba(142, 153, 168, 0.18)";for(let A=1;A<Dt;A++)for(let S=1;S<ae;S++)t.fillRect(O+S*a,y+A*a,1,1)}const D=this.grid[2].some(A=>A!==null)||this.grid[1].some(A=>A!==null);t.strokeStyle=D?"#E05320":"#4E5766",t.lineWidth=1.25,t.beginPath(),t.moveTo(O-.5,y),t.lineTo(O-.5,y+u+.5),t.lineTo(O+l+.5,y+u+.5),t.lineTo(O+l+.5,y),t.stroke(),t.strokeStyle=D?"rgba(224, 83, 32, 0.45)":"rgba(142, 153, 168, 0.16)",t.lineWidth=1,t.beginPath(),t.moveTo(O,y+.5),t.lineTo(O+l,y+.5),t.stroke();const j=this.clearingRows.length>0?new Set(this.clearingRows):null,_=j?Math.floor(this.flashTimer*24)%2===0:!1,i=a>=9?1.5:0;for(let A=0;A<Dt;A++){const S=j?.has(A)??!1;for(let v=0;v<ae;v++){const q=this.grid[A][v];if(!q)continue;const W=O+v*a+1,$=y+A*a+1,K=a-2;S?(t.fillStyle=_?"#FFFFFF":"#E05320",ze(t,W,$,K,K,i)):(t.fillStyle=xa[q],ze(t,W,$,K,K,i),K>=7&&(t.fillStyle="rgba(7, 8, 10, 0.24)",t.fillRect(W+2,$+2,K-4,K-4),t.fillStyle="rgba(255, 255, 255, 0.35)",t.fillRect(W+1,$+1,K-2,1)))}}if(!this.ended&&this.clearingRows.length===0){const A=this.getCells(this.curKind,this.curRot),S=this.getGhostY();if(S>this.curY){t.save();for(const[v,q]of A){const W=this.curX+v,$=S+q;if($<0||$>=Dt)continue;const K=O+W*a+1,st=y+$*a+1,gt=a-2;t.fillStyle="rgba(224, 83, 32, 0.08)",t.fillRect(K,st,gt,gt),t.strokeStyle="rgba(224, 83, 32, 0.65)",t.lineWidth=1,t.setLineDash([2,2]),t.strokeRect(K+.5,st+.5,gt-1,gt-1)}t.restore()}t.save(),t.shadowColor="rgba(224, 83, 32, 0.55)",t.shadowBlur=7;for(const[v,q]of A){const W=this.curX+v,$=this.curY+q;if($<0||$>=Dt)continue;const K=O+W*a+1,st=y+$*a+1,gt=a-2;t.fillStyle="#E05320",ze(t,K,st,gt,gt,i)}t.restore();for(const[v,q]of A){const W=this.curX+v,$=this.curY+q;if($<0||$>=Dt)continue;const K=O+W*a+1,st=y+$*a+1,gt=a-2;gt>=6&&(t.fillStyle="rgba(255, 255, 255, 0.42)",t.fillRect(K+1,st+1,gt-2,1),t.fillRect(K+1,st+1,1,gt-2))}}const T=O+l+h,x='"JetBrains Mono", ui-monospace, SFMono-Regular, monospace';let C=y;t.fillStyle="#6D7684",t.font=`600 7.5px ${x}`,t.textBaseline="top",t.fillText("SCORE",T,C),C+=10,Me(t,T,C,this.score,6,`700 17px ${x}`,"#FFFFFF","#464E5C"),C+=22,t.fillStyle="#1E222B",t.fillRect(T,C,F,1),C+=7,t.fillStyle="#6D7684",t.font=`600 7.5px ${x}`,t.fillText("NEXT",T,C),C+=10;const r=Math.max(6,Math.min(9,a-1)),L=F,k=r*3+10;t.fillStyle="#050608",t.fillRect(T,C,L,k),t.strokeStyle="#1E222B",t.lineWidth=1,t.strokeRect(T+.5,C+.5,L-1,k-1);const N=this.getCells(this.nextKind,0);let b=4,d=0,w=4,c=0;for(const[A,S]of N)A<b&&(b=A),A>d&&(d=A),S<w&&(w=S),S>c&&(c=S);const p=(d-b+1)*r,M=(c-w+1)*r,o=T+Math.floor((L-p)*.5)-b*r,z=C+Math.floor((k-M)*.5)-w*r;for(const[A,S]of N){const v=o+A*r+1,q=z+S*r+1,W=r-2;t.fillStyle="#E05320",ze(t,v,q,W,W,1),W>=5&&(t.fillStyle="rgba(255, 255, 255, 0.38)",t.fillRect(v+1,q+1,W-2,1))}C+=k+10;const E=T+Math.floor(F*.56);t.fillStyle="#6D7684",t.font=`600 7.5px ${x}`,t.fillText("LINES",T,C),t.fillText("LVL",E,C),C+=10,Me(t,T,C,this.lines,3,`700 13px ${x}`,"#F3F5F8","#464E5C"),Me(t,E,C,this.level,2,`700 13px ${x}`,this.level>1?"#E05320":"#FFFFFF","#464E5C"),C+=20,t.fillStyle="#E05320",t.font=`600 7.5px ${x}`,t.fillText("HI",T,C),C+=10,Me(t,T,C,this.hiScore,6,`700 13px ${x}`,"#E05320","rgba(224, 83, 32, 0.36)")}}const Ne="lizos-hi-mario",Jt=140,ce=13,At=11,Zt=129,Aa=new Set(["G","B","?","U","S","[","]","{","}"]),Qt=.72,Ot=.92,Te=7.8,Ca=42,La=36,Fa=26,Ra=8,$a=-15.4,Da=33,Na=2.15,Ia=18,bs=.09,Ha=.09,Oa=Array.from({length:34},(e,t)=>({x:(t*37+11)%160*.9,y:1.4+(t*23+7)%58*.1,bright:t%5===0,accent:t%13===0})),Pa=[{col:5,row:2.6,span:2},{col:17,row:2,span:3},{col:32,row:3.1,span:2},{col:48,row:2.2,span:3},{col:65,row:2.9,span:2},{col:82,row:2.1,span:3},{col:100,row:3,span:2},{col:118,row:2.3,span:3}],Ba=[{col:3,w:5,h:2.1},{col:19,w:3.4,h:1.4},{col:37,w:5.4,h:2.3},{col:58,w:4.2,h:1.7},{col:83,w:5,h:2},{col:107,w:4.4,h:1.8}];function Ge(){if(typeof window>"u")return 0;try{const e=window.localStorage.getItem(Ne),t=e?Number(e):0;return Number.isFinite(t)&&t>0?Math.floor(t):0}catch{return 0}}function je(e){if(!(typeof window>"u"))try{window.localStorage.setItem(Ne,String(Math.floor(e)))}catch{}}function qa(e,t,s,n,a,l,u,h){const F=Math.max(0,Math.floor(a)),R=String(F).padStart(l,"0"),O=String(F).length,y=F===0?Math.max(0,l-1):Math.max(0,R.length-O);let D=t;if(e.fillStyle="#6D7684",e.fillText(n,D,s),D+=e.measureText(n).width,y>0){const j=R.slice(0,y);e.fillStyle=h,e.fillText(j,D,s),D+=e.measureText(j).width}e.fillStyle=u,e.fillText(R.slice(y),D,s)}class Ua{grid=[];enemies=[];coinsPop=[];scorePopups=[];debris=[];bumps=[];px=2.5;py=At-Ot;vx=0;vy=0;facing=1;grounded=!0;coyoteTimer=0;jumpBufferTimer=0;jumpHeld=!1;tapJumpHoldTimer=0;walkAnim=0;camX=0;maxPx=2.5;score=0;coins=0;hiScore=Ge();newHi=!1;phase="playing";clearTimer=0;flagSlideFrac=0;flagGrabStartY=3;dpadLeft=!1;dpadRight=!1;keyLeft=!1;keyRight=!1;tapNudgeTimer=0;tapNudgeDir=0;callbacks;constructor(t){this.callbacks=t,this.buildCourse()}setHighScore(t){const s=Math.max(0,Math.floor(Number.isFinite(t)?t:0));s>this.hiScore&&(this.hiScore=s,je(this.hiScore))}getHighScore(){return this.hiScore=Math.max(this.hiScore,Ge()),this.hiScore}getScore(){return this.score}getCoins(){return this.coins}getDistPct(){return Math.max(0,Math.min(100,Math.round((this.maxPx-2.5)/(Zt-2.5)*100)))}isEnded(){return this.phase==="ended"}start(){this.hiScore=Math.max(this.hiScore,Ge()),this.newHi=!1,this.score=0,this.coins=0,this.phase="playing",this.clearTimer=0,this.flagSlideFrac=0,this.px=2.5,this.py=At-Ot,this.vx=0,this.vy=0,this.facing=1,this.grounded=!0,this.coyoteTimer=bs,this.jumpBufferTimer=0,this.jumpHeld=!1,this.tapJumpHoldTimer=0,this.walkAnim=0,this.camX=0,this.maxPx=2.5,this.coinsPop=[],this.scorePopups=[],this.debris=[],this.bumps=[],this.clearHolds(),this.buildCourse(),this.callbacks.onHudChange?.(this.score,this.coins,0)}clearHolds(){this.dpadLeft=!1,this.dpadRight=!1,this.keyLeft=!1,this.keyRight=!1,this.jumpHeld=!1,this.tapJumpHoldTimer=0,this.tapNudgeTimer=0,this.tapNudgeDir=0}buildCourse(){const t=Array.from({length:ce},()=>Array(Jt).fill(".")),s=new Set([42,43,76,77,78,95,96]);for(let u=0;u<Jt;u++)s.has(u)||(t[At][u]="G",t[At+1][u]="G");const n=(u,h,F)=>{h>=0&&h<ce&&u>=0&&u<Jt&&(t[h][u]=F)},a=(u,h)=>{const F=At-h;n(u,F,"["),n(u+1,F,"]");for(let R=F+1;R<At;R++)n(u,R,"{"),n(u+1,R,"}")};n(10,8,"?"),n(14,8,"B"),n(15,8,"?"),n(16,8,"B"),n(17,8,"?"),n(18,8,"B"),n(16,5,"?"),a(22,2),a(30,3),n(26,7,"?"),n(40,8,"B"),n(41,8,"?"),n(44,8,"B"),n(45,8,"B");for(let u=52;u<=59;u++)n(u,8,u===54||u===57?"?":"B");for(let u=61;u<=66;u++)n(u,5,u===63?"?":"B");n(68,8,"?"),a(72,2),n(77,7,"?"),n(80,8,"B"),n(81,8,"?"),n(82,8,"B"),a(89,2),n(92,8,"?"),a(100,3),n(104,8,"?"),n(105,8,"B"),n(106,8,"?");for(let u=0;u<4;u++)for(let h=0;h<=u;h++)n(110+u,At-1-h,"S");for(let u=0;u<5;u++){const h=Math.min(4,u+1);for(let F=0;F<h;F++)n(117+u,At-1-F,"S")}n(Zt,At-1,"S"),this.grid=t;const l=[19,26,36,48,55,63,69,84,92,105,115];this.enemies=l.map((u,h)=>({id:h,x:u,y:At-.84,vx:h%2===0?-2.05:-2.3,w:.82,h:.84,active:u<28,alive:!0,squashTimer:0}))}isSolid(t,s){if(t<0||t>=Jt)return!0;if(s<0||s>=ce)return!1;const n=this.grid[s]?.[t]??".";return Aa.has(n)}addScore(t){t<=0||(this.score+=t,this.score>this.hiScore&&(this.hiScore=this.score,this.newHi=!0,je(this.hiScore),this.callbacks.onHighScore?.(this.hiScore)),this.callbacks.onHudChange?.(this.score,this.coins,this.getDistPct()))}pressJump(t){this.phase==="playing"&&(this.jumpBufferTimer=Ha,t?this.jumpHeld=!0:(this.tapJumpHoldTimer=.22,this.jumpHeld=!0))}releaseJump(){this.jumpHeld=!1,this.tapJumpHoldTimer=0}handleHeadBump(t,s){const n=this.grid[s]?.[t];if(n)if(n==="?")this.grid[s][t]="U",this.bumps.push({col:t,row:s,timer:.14}),this.coins+=1,this.coinsPop.push({x:t+.5,y:s-.2,vy:-7.4,life:.46,maxLife:.46}),this.scorePopups.push({x:t+.5,y:s-.85,text:"+100",color:"#E05320",life:.55,maxLife:.55}),this.addScore(100),this.callbacks.onAwardPoints?.(100,"coin"),m("latch"),U(.65,"tick");else if(n==="B"){this.grid[s][t]=".";const a=t+.5,l=s+.5,u=[[-2.4,-7.2],[2.4,-7.2],[-1.6,-4.4],[1.6,-4.4]];for(const[h,F]of u)this.debris.push({x:a,y:l,vx:h,vy:F,life:.55});this.addScore(50),m("tick")}else m("microTick")}triggerOutcome(t){this.phase!=="ended"&&(this.phase="ended",this.clearHolds(),this.score>this.hiScore&&(this.hiScore=this.score,this.newHi=!0,je(this.hiScore),this.callbacks.onHighScore?.(this.hiScore)),this.callbacks.onFinish(t,this.score,this.hiScore,this.newHi))}step(t){if(this.phase==="ended")return;if(this.updateEffects(t),this.phase==="clearing"){this.clearTimer+=t;const a=.65,l=Math.min(1,this.clearTimer/a);this.flagSlideFrac=l,this.py=this.flagGrabStartY+(At-1-Ot-this.flagGrabStartY)*l,this.clearTimer>=a&&this.triggerOutcome("STAGE CLEAR!");return}const s=t>.018?2:1,n=t/s;for(let a=0;a<s&&this.phase==="playing";a++)this.stepPhysics(n)}updateEffects(t){for(let s=this.coinsPop.length-1;s>=0;s--){const n=this.coinsPop[s];n.y+=n.vy*t,n.vy+=18*t,n.life-=t,n.life<=0&&this.coinsPop.splice(s,1)}for(let s=this.scorePopups.length-1;s>=0;s--){const n=this.scorePopups[s];n.y-=1.35*t,n.life-=t,n.life<=0&&this.scorePopups.splice(s,1)}for(let s=this.debris.length-1;s>=0;s--){const n=this.debris[s];n.x+=n.vx*t,n.y+=n.vy*t,n.vy+=26*t,n.life-=t,n.life<=0&&this.debris.splice(s,1)}for(let s=this.bumps.length-1;s>=0;s--){const n=this.bumps[s];n.timer-=t,n.timer<=0&&this.bumps.splice(s,1)}}stepPhysics(t){this.tapJumpHoldTimer>0&&(this.tapJumpHoldTimer-=t,this.tapJumpHoldTimer<=0&&(this.jumpHeld=!1)),this.tapNudgeTimer>0&&(this.tapNudgeTimer-=t,this.tapNudgeTimer<=0&&(this.tapNudgeDir=0));const s=this.dpadLeft||this.keyLeft||this.tapNudgeDir===-1,a=(this.dpadRight||this.keyRight||this.tapNudgeDir===1?1:0)-(s?1:0);if(a!==0){this.facing=a>0?1:-1;const y=this.grounded?Ca:Fa;this.vx+=a*y*t,this.vx>Te&&(this.vx=Te),this.vx<-Te&&(this.vx=-Te)}else{const y=this.grounded?La:Ra;Math.abs(this.vx)<=y*t?this.vx=0:this.vx-=Math.sign(this.vx)*y*t}this.grounded?this.coyoteTimer=bs:this.coyoteTimer=Math.max(0,this.coyoteTimer-t),this.jumpBufferTimer>0&&(this.jumpBufferTimer=Math.max(0,this.jumpBufferTimer-t)),this.jumpBufferTimer>0&&this.coyoteTimer>0&&(this.vy=$a,this.grounded=!1,this.coyoteTimer=0,this.jumpBufferTimer=0,m("tick"));const l=this.vy<0&&!this.jumpHeld?Na:1;this.vy=Math.min(Ia,this.vy+Da*l*t),this.px+=this.vx*t,this.px<.1&&(this.px=.1,this.vx=0),this.px>Jt-1-Qt&&(this.px=Jt-1-Qt,this.vx=0);const u=Math.floor(this.py+.06),h=Math.floor(this.py+Ot-.06);if(this.vx>0){const y=Math.floor(this.px+Qt);for(let D=u;D<=h;D++)if(this.isSolid(y,D)){this.px=y-Qt-.001,this.vx=0;break}}else if(this.vx<0){const y=Math.floor(this.px);for(let D=u;D<=h;D++)if(this.isSolid(y,D)){this.px=y+1+.001,this.vx=0;break}}const F=this.py+Ot;this.py+=this.vy*t,this.grounded=!1;const R=Math.floor(this.px+.06),O=Math.floor(this.px+Qt-.06);if(this.vy>=0){const y=Math.floor(this.py+Ot);for(let D=R;D<=O;D++)if(this.isSolid(D,y)){this.py=y-Ot,this.vy=0,this.grounded=!0;break}}else{const y=Math.floor(this.py);let D=-1,j=-1;for(let _=R;_<=O;_++)if(this.isSolid(_,y)){const i=Math.min(this.px+Qt,_+1)-Math.max(this.px,_);i>j&&(j=i,D=_)}D>=0&&(this.py=y+1+.001,this.vy=.5,this.handleHeadBump(D,y))}if(this.grounded&&Math.abs(this.vx)>.4?this.walkAnim+=Math.abs(this.vx)*t*2.2:this.walkAnim=0,this.px>this.maxPx&&(this.maxPx=this.px,this.callbacks.onHudChange?.(this.score,this.coins,this.getDistPct())),this.py>ce+.6){m("shutter"),U(.95,"shutter"),this.triggerOutcome("GAME OVER");return}if(this.px+Qt>=Zt+.1&&this.px<=Zt+.85&&this.py+Ot>=2&&this.py<=At-.5){const y=Math.max(0,Math.min(1,(At-1-this.py)/(At-3))),D=Math.round((100+y*900)/50)*50;this.addScore(D),this.callbacks.onAwardPoints?.(D,"clear"),this.scorePopups.push({x:Zt+.4,y:this.py-.3,text:`+${D}`,color:"#E05320",life:.75,maxLife:.75}),this.phase="clearing",this.clearTimer=0,this.flagGrabStartY=Math.min(At-1-Ot,Math.max(2,this.py)),this.px=Zt+.1,this.vx=0,this.vy=0,m("shutter"),U(1.2,"shutter");return}for(const y of this.enemies){if(!y.alive){y.squashTimer>0&&(y.squashTimer-=t);continue}if(!y.active&&Math.abs(y.x-this.px)<16&&(y.active=!0),!y.active)continue;const D=y.x+y.vx*t,j=y.vx>0?Math.floor(D+y.w):Math.floor(D),_=Math.floor(y.y+.4),i=this.isSolid(j,At);this.isSolid(j,_)||!i||D<1||D>Jt-3?y.vx=-y.vx:y.x=D;const x=this.px+Qt-.08>y.x+.06&&this.px+.08<y.x+y.w-.06,C=this.py+Ot>y.y+.06&&this.py+.06<y.y+y.h;if(x&&C)if(this.vy>0&&F<=y.y+.58)y.alive=!1,y.squashTimer=.28,this.py=y.y-Ot,this.vy=this.jumpHeld?-12.6:-9.8,this.grounded=!1,this.scorePopups.push({x:y.x+y.w*.5,y:y.y-.35,text:"+200",color:"#FFFFFF",life:.5,maxLife:.5}),this.addScore(200),this.callbacks.onAwardPoints?.(200,"stomp"),m("latch"),U(.7,"latch");else{m("shutter"),U(.95,"shutter"),this.triggerOutcome("GAME OVER");return}}}onDpad(t){return this.phase!=="playing"?!1:t==="up"?(this.pressJump(!1),!0):t==="left"||t==="right"?((t==="left"?this.dpadLeft:this.dpadRight)||(this.tapNudgeDir=t==="left"?-1:1,this.tapNudgeTimer=.11),!0):t==="down"?(!this.grounded&&this.vy<4&&(this.vy=4),!0):!1}onDpadHold(t,s){t==="left"?this.dpadLeft=s:this.dpadRight=s}onConfirm(){return this.phase!=="playing"?!1:(this.pressJump(!1),!0)}onKeyDown(t){if(this.phase!=="playing")return!1;const s=t.key;return s==="ArrowLeft"||s==="a"||s==="A"?(t.preventDefault(),this.keyLeft=!0,!0):s==="ArrowRight"||s==="d"||s==="D"?(t.preventDefault(),this.keyRight=!0,!0):s==="ArrowUp"||s==="w"||s==="W"||s===" "?(t.preventDefault(),t.repeat||this.pressJump(!0),!0):s==="ArrowDown"||s==="s"||s==="S"?(t.preventDefault(),!0):!1}onKeyUp(t){const s=t.key;s==="ArrowLeft"||s==="a"||s==="A"?this.keyLeft=!1:s==="ArrowRight"||s==="d"||s==="D"?this.keyRight=!1:(s==="ArrowUp"||s==="w"||s==="W"||s===" ")&&this.releaseJump()}render(t,s,n){t.fillStyle="#07080A",t.fillRect(0,0,s,n);const a=n/ce,l=s/a,u=Math.max(0,Math.min(Jt-l,this.px-l*.36));this.camX+=(u-this.camX)*.22;const h=performance.now();for(const c of Oa){const p=Math.round((c.x-this.camX*.15)%(l+6)*a),M=p<-4?p+Math.ceil((l+6)*a):p;if(M<0||M>s)continue;const o=Math.round(c.y*a);t.fillStyle=c.accent?"rgba(224, 83, 32, 0.45)":c.bright?"rgba(142, 153, 168, 0.32)":"rgba(142, 153, 168, 0.15)",t.fillRect(M,o,c.bright?2:1,c.bright?2:1)}for(const c of Pa){const p=Math.round((c.col-this.camX*.35)*a),M=Math.round(c.span*a);if(p+M<-8||p>s+8)continue;const o=Math.round(c.row*a),z=Math.max(5,Math.round(a*.65));t.fillStyle="#11151D",t.fillRect(p+Math.round(M*.22),o,Math.round(M*.56),Math.round(z*.55)),t.fillRect(p,o+Math.round(z*.35),M,Math.round(z*.65)),t.fillStyle="#262D3A",t.fillRect(p+Math.round(M*.24),o,Math.round(M*.52),1),t.fillRect(p+1,o+Math.round(z*.35),Math.round(M*.22),1),t.fillRect(p+Math.round(M*.76),o+Math.round(z*.35),Math.round(M*.22),1)}const F=Math.round(At*a);for(const c of Ba){const p=Math.round((c.col-this.camX*.55)*a),M=Math.round(c.w*a);if(p+M<-8||p>s+8)continue;const o=Math.round(c.h*a),z=Math.round(o*.45),E=Math.round(o*.35),A=Math.max(3,o-z-E);t.fillStyle="#0D1016",t.fillRect(p,F-z,M,z),t.fillRect(p+Math.round(M*.16),F-z-E,Math.round(M*.68),E),t.fillRect(p+Math.round(M*.34),F-o,Math.round(M*.32),A),t.fillStyle="#1D222D",t.fillRect(p+Math.round(M*.34),F-o,Math.round(M*.32),1)}t.strokeStyle="rgba(142, 153, 168, 0.05)",t.lineWidth=1;const R=Math.floor(this.camX/4)*4;t.beginPath();for(let c=R;c<this.camX+l+4;c+=4){const p=Math.round((c-this.camX)*a)+.5;t.moveTo(p,18),t.lineTo(p,F)}t.stroke();const O=Math.max(0,Math.floor(this.camX)-1),y=Math.min(Jt-1,Math.ceil(this.camX+l)+1);if(Zt>=O-1&&Zt<=y+6){const c=Math.round((Zt+.45-this.camX)*a),p=Math.round(2*a),M=Math.round(10*a);t.fillStyle="#8E99A8",t.fillRect(c,p,2,M-p),t.fillStyle="#E05320",t.beginPath(),t.arc(c+1,p,Math.max(2.5,a*.19),0,Math.PI*2),t.fill();const o=Math.round((2.3+this.flagSlideFrac*(At-3.6-2.3))*a),z=Math.round(a*.9),E=Math.round(a*.6);t.fillStyle="#E05320",t.beginPath(),t.moveTo(c,o),t.lineTo(c-z,o+E*.5),t.lineTo(c,o+E),t.closePath(),t.fill();const A=Math.round((133-this.camX)*a),S=Math.round(3.4*a),v=Math.round(2.5*a),q=F-v;t.fillStyle="#12151C",t.fillRect(A,q,S,v),t.strokeStyle="#5E6878",t.lineWidth=1,t.strokeRect(A+.5,q+.5,S-1,v-1);const W=Math.max(3,Math.round(S*.2));for(let st=0;st<3;st++){const gt=A+Math.round(st*((S-W)/2));t.fillStyle="#252B36",t.fillRect(gt,q-3,W,3)}t.fillStyle="#E05320",t.fillRect(A+Math.floor(S*.5)-1,q+3,2,2);const $=Math.round(a*.95),K=Math.round(a*1.25);t.fillStyle="#07080A",t.fillRect(A+Math.floor((S-$)*.5),F-K,$,K)}const D=new Map;for(const c of this.bumps)D.set(`${c.col},${c.row}`,Math.sin(c.timer/.14*Math.PI)*a*.26);const j=Math.floor(h/280)%2===0;for(let c=0;c<ce;c++)for(let p=O;p<=y;p++){const M=this.grid[c][p];if(M===".")continue;const o=Math.round((p-this.camX)*a),z=Math.round((p+1-this.camX)*a),E=D.get(`${p},${c}`)??0,A=Math.round(c*a-E),S=Math.round((c+1)*a-E),v=Math.max(1,z-o),q=Math.max(1,S-A);if(M==="G")t.fillStyle="#141820",t.fillRect(o,A,v,q),c===At?(t.fillStyle="#F3F5F8",t.fillRect(o,A,v,2),t.fillStyle="#5E6878",t.fillRect(o,A+2,v,1)):(t.fillStyle="#0E1117",t.fillRect(o+1,A+1,v-2,q-2)),t.fillStyle="#07080A",t.fillRect(o,A+Math.floor(q*.55),v,1),t.fillRect(o,A,1,q);else if(M==="B")t.fillStyle="#6D7684",t.fillRect(o+.5,A+.5,v-1,q-1),t.fillStyle="#F3F5F8",t.fillRect(o+1,A+1,v-2,1.5),t.fillStyle="#07080A",t.fillRect(o,A+Math.floor(q*.5),v,1),t.fillRect(o+Math.floor(v*.5),A,1,Math.floor(q*.5)),t.fillRect(o+Math.floor(v*.25),A+Math.floor(q*.5),1,Math.ceil(q*.5)),t.fillRect(o+Math.floor(v*.75),A+Math.floor(q*.5),1,Math.ceil(q*.5));else if(M==="?")t.fillStyle="#1E120B",t.fillRect(o+.5,A+.5,v-1,q-1),t.strokeStyle="#E05320",t.lineWidth=1,t.strokeRect(o+1,A+1,v-2,q-2),t.fillStyle="#E05320",t.fillRect(o+2,A+2,1.5,1.5),t.fillRect(o+v-3.5,A+2,1.5,1.5),t.fillRect(o+2,A+q-3.5,1.5,1.5),t.fillRect(o+v-3.5,A+q-3.5,1.5,1.5),t.fillStyle=j?"#FFFFFF":"#E05320",t.font=`700 ${Math.max(8,Math.round(a*.66))}px "JetBrains Mono", monospace`,t.textAlign="center",t.textBaseline="middle",t.fillText("?",o+v*.5,A+q*.55),t.textAlign="left",t.textBaseline="top";else if(M==="U")t.fillStyle="#1F242E",t.fillRect(o+.5,A+.5,v-1,q-1),t.strokeStyle="#4B5362",t.lineWidth=1,t.strokeRect(o+1,A+1,v-2,q-2),t.fillStyle="#4B5362",t.fillRect(o+2,A+2,1,1),t.fillRect(o+v-3,A+2,1,1),t.fillRect(o+2,A+q-3,1,1),t.fillRect(o+v-3,A+q-3,1,1);else if(M==="S")t.fillStyle="#8E99A8",t.fillRect(o+.5,A+.5,v-1,q-1),t.fillStyle="#525B69",t.fillRect(o+2,A+2,v-4,q-4),t.fillStyle="#FFFFFF",t.fillRect(o+1,A+1,v-2,1);else if(M==="["||M==="]"||M==="{"||M==="}"){const W=M==="["||M==="]",$=M==="["||M==="{",K=W?0:1.5,st=$?o+K:o,gt=v-K;t.fillStyle=W?"#254E3D":"#183529",t.fillRect(st,A,gt,q),$&&(t.fillStyle="#448469",t.fillRect(st+2,A+1,Math.max(2,Math.floor(gt*.24)),q-2)),t.strokeStyle="#5CA485",t.lineWidth=1,W?t.strokeRect(st+.5,A+.5,gt-1,q-1):(t.fillStyle="#5CA485",$?t.fillRect(st,A,1,q):t.fillRect(st+gt-1,A,1,q))}}for(const c of this.coinsPop){const p=(c.x-this.camX)*a,M=c.y*a,o=Math.max(2.5,a*.26),z=Math.max(.24,Math.abs(Math.cos((c.maxLife-c.life)*24)));t.fillStyle="#E05320",t.beginPath(),t.ellipse(p,M,o*.72*z,o,0,0,Math.PI*2),t.fill(),t.fillStyle="#FFFFFF",t.fillRect(p-.5,M-o*.45,1,o*.9)}t.fillStyle="#8E99A8";for(const c of this.debris){const p=(c.x-this.camX)*a,M=c.y*a;t.fillRect(p-1.5,M-1.5,3,3)}for(const c of this.enemies){if(c.x<this.camX-2||c.x>this.camX+l+2||!c.alive&&c.squashTimer<=0)continue;const p=Math.round((c.x-this.camX)*a),M=Math.max(6,Math.round(c.w*a)),o=Math.max(6,Math.round(c.h*a)),z=Math.round(c.y*a);if(!c.alive){t.fillStyle="#6D7684",t.fillRect(p,z+o-3,M,3),t.fillStyle="#E05320",t.fillRect(p+2,z+o-2,2,1),t.fillRect(p+M-4,z+o-2,2,1);continue}t.fillStyle="#8E99A8",t.fillRect(p+1,z+1,M-2,Math.round(o*.58)),t.fillStyle="#FFFFFF",t.fillRect(p+2,z,M-4,2),t.fillStyle="#07080A",t.fillRect(p+2,z+Math.round(o*.24),M-4,1),t.fillStyle="#E05320",t.fillRect(p+2,z+Math.round(o*.31),2,2),t.fillRect(p+M-4,z+Math.round(o*.31),2,2);const E=Math.sin(h*.015+c.id)>0?1:-1;t.fillStyle="#5E6878",t.fillRect(p+1+Math.max(0,E),z+Math.round(o*.62),Math.floor(M*.36),Math.ceil(o*.36)),t.fillRect(p+M-Math.floor(M*.36)-1+Math.min(0,E),z+Math.round(o*.62),Math.floor(M*.36),Math.ceil(o*.36))}if(this.scorePopups.length>0){t.font='700 7.5px "JetBrains Mono", ui-monospace, monospace',t.textAlign="center",t.textBaseline="middle";for(const c of this.scorePopups)t.globalAlpha=Math.max(0,Math.min(1,c.life/c.maxLife)),t.fillStyle=c.color,t.fillText(c.text,(c.x-this.camX)*a,c.y*a);t.globalAlpha=1,t.textAlign="left",t.textBaseline="top"}const _=Math.round((this.px-this.camX)*a),i=Math.round(this.py*a),T=Math.max(6,Math.round(Qt*a)),x=Math.max(8,Math.round(Ot*a));t.fillStyle="#E05320",t.fillRect(_+1,i,T-2,Math.max(2,Math.round(x*.26)));const C=this.facing>0?_+T-3:_;t.fillRect(C,i+Math.round(x*.14),3,2),t.fillStyle="#FFFFFF",t.fillRect(_+1,i+Math.round(x*.26),T-2,Math.round(x*.44)),t.fillStyle="#E05320",t.fillRect(_+2,i+Math.round(x*.56),T-4,1.5),t.fillStyle="#07080A";const r=this.facing>0?_+T-3:_+2;t.fillRect(r,i+Math.round(x*.32),1.5,2);const L=i+Math.round(x*.7),k=Math.max(2,i+x-L),N=this.grounded?Math.round(Math.sin(this.walkAnim)*1.5):1;t.fillStyle="#8E99A8",t.fillRect(_+1+N,L,Math.max(2,Math.floor(T*.34)),k),t.fillRect(_+T-Math.max(2,Math.floor(T*.34))-1-N,L,Math.max(2,Math.floor(T*.34)),k);const b=17;t.fillStyle="rgba(7, 8, 10, 0.88)",t.fillRect(0,0,s,b),t.fillStyle="#1E222B",t.fillRect(0,b-1,s,1);const d='"JetBrains Mono", ui-monospace, SFMono-Regular, monospace';t.font=`700 8.5px ${d}`,t.textBaseline="middle";const w=b*.5;qa(t,6,w,"SCR ",this.score,5,"#FFFFFF","#525B69"),t.fillStyle="#E05320",t.fillText(`● ×${String(this.coins).padStart(2,"0")}`,Math.round(s*.37),w),t.fillStyle="#8E99A8",t.fillText(`DIST ${String(this.getDistPct()).padStart(2,"0")}%`,Math.round(s*.58),w),t.textAlign="right",t.fillStyle=this.newHi?"#E05320":"#6D7684",t.fillText(`HI ${String(this.hiScore).padStart(5,"0")}`,s-6,w),t.textAlign="left",t.textBaseline="top"}}const Ye="/arcade/scores.json",ws="lizos-arcade-css";function Ga(){if(typeof document>"u"||document.getElementById(ws))return;const e=document.createElement("style");e.id=ws,e.textContent=`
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
  `,document.head.appendChild(e)}function ja(){return`<svg width="68" height="46" viewBox="0 0 68 46" fill="none" aria-hidden="true">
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
  </svg>`}function Ya(){return`<svg width="68" height="46" viewBox="0 0 68 46" fill="none" aria-hidden="true">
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
  </svg>`}function Ss(e){const t=Math.max(0,Math.floor(e)),s=String(t).padStart(5,"0"),n=String(t).length,a=t===0?4:Math.max(0,s.length-n);return a<=0?s:`<span class="lizos-arcade-hi-zeros">${s.slice(0,a)}</span>${s.slice(a)}`}function Es(e){if(typeof window>"u")return 0;try{const t=window.localStorage.getItem(e),s=t?Number(t):0;return Number.isFinite(s)&&s>0?Math.floor(s):0}catch{return 0}}function xs(e,t){if(!(typeof window>"u"))try{const s=Math.max(0,Math.floor(Number.isFinite(t)?t:0));window.localStorage.setItem(e,String(s))}catch{}}function Va(){let e=null,t=null,s=!1,n="menu",a=0,l=0,u=!1,h=null,F=null,R=null,O=null,y=null,D=null,j=null,_=null,i=null,T=null,x=[],C=null,r=null,L=null,k=null,N=0,b=[];function d(){const f=o.getHighScore(),P=z.getHighScore();if(C&&(C.innerHTML=Ss(f)),r&&(r.innerHTML=Ss(P)),L){const Y=a===0?f:P;L.textContent=`HI ${String(Y).padStart(5,"0")}`}}function w(){const f=o.getHighScore(),P=z.getHighScore();if(xs(De,f),xs(Ne,P),!t)return;const Y=JSON.stringify({tetris:f,mario:P},null,2);u=!0;try{t.vfs.write(Ye,Y)}finally{u=!1}}function c(){let f=Math.max(o.getHighScore(),Es(De)),P=Math.max(z.getHighScore(),Es(Ne));const Y=t?.vfs.read(Ye);if(Y)try{const at=JSON.parse(Y);typeof at.tetris=="number"&&Number.isFinite(at.tetris)&&(f=Math.max(f,Math.floor(at.tetris))),typeof at.mario=="number"&&Number.isFinite(at.mario)&&(P=Math.max(P,Math.floor(at.mario)))}catch{}o.setHighScore(f),z.setHighScore(P),d()}function p(){if(!t)return;const f=a===0?"tetris":"mario",P=a===0?o.getScore():z.getScore();t.bus.emit("arcade:state",{phase:n,game:f,score:P,hiTetris:o.getHighScore(),hiMario:z.getHighScore()})}function M(f,P){!t||P<=0||(l+=Math.max(5,Math.floor(P/10)),t.bus.emit("arcade:score",{game:f,points:P}))}const o=new Ta({onGameOver:(f,P,Y)=>{$("GAME OVER",f,P,Y)},onScoreChange:()=>{p()},onLinesCleared:f=>{M("tetris",f),w()},onHighScore:()=>{w(),d(),p()}}),z=new Ua({onFinish:(f,P,Y,at)=>{$(f,P,Y,at)},onHudChange:()=>{p()},onAwardPoints:f=>{M("mario",f),w()},onHighScore:()=>{w(),d(),p()}});function E(){k!==null&&(window.cancelAnimationFrame(k),k=null),N=0}function A(){o.clearHolds(),z.clearHolds()}function S(){if(!R)return;const f=R.getBoundingClientRect(),P=Math.round(f.width),Y=Math.round(f.height);if(P<=0||Y<=0)return;const at=Math.min(2,Math.max(1,window.devicePixelRatio||1)),rt=Math.round(P*at),G=Math.round(Y*at);(R.width!==rt||R.height!==G)&&(R.width=rt,R.height=G);const Z=R.getContext("2d");Z&&(Z.save(),Z.setTransform(at,0,0,at,0,0),a===0?o.render(Z,P,Y):z.render(Z,P,Y),Z.restore())}function v(f){if(!s||n!=="playing"||document.hidden){E();return}const P=N>0?Math.min(.033,Math.max(.001,(f-N)/1e3)):1/60;N=f,a===0?o.step(P):z.step(P),S(),s&&n==="playing"&&!document.hidden?k=window.requestAnimationFrame(v):E()}function q(){k!==null||!s||n!=="playing"||document.hidden||(N=0,k=window.requestAnimationFrame(v))}function W(){d(),x.forEach((P,Y)=>{const at=Y===a;P.dataset.active=String(at),P.setAttribute("aria-selected",String(at))});const f=n==="menu";if(h&&(h.style.display=f?"flex":"none"),F&&(F.style.display=f?"none":"flex"),O&&O.classList.toggle("hidden",n!=="over"),!s||!t){p();return}n==="menu"?(t.setModeLabel("ARCADE"),t.setDockHint("←→/↑↓ PICK · ENT PLAY · BACK MAIN"),t.setSoftAction('<span class="text-[#E05320]">●</span> PLAY')):n==="playing"?(t.setModeLabel(a===0?"TETRIS":"MARIO·07"),t.setDockHint(a===0?"←→ MOVE · ↑ ROT · ENT DROP · BACK":"←→ RUN · ↑/ENT JUMP · BACK"),t.setSoftAction(a===0?'<span class="text-[#E05320]">●</span> DROP':'<span class="text-[#E05320]">●</span> JUMP')):(t.setModeLabel(a===0?"TETRIS":"MARIO·07"),t.setDockHint("ENT RETRY · BACK MENU"),t.setSoftAction('<span class="text-[#E05320]">●</span> RETRY')),p()}function $(f,P,Y,at){E(),A(),n="over",w(),S(),y&&(y.textContent=f,y.style.color=f==="STAGE CLEAR!"?"#FFFFFF":"#E05320"),D&&(D.textContent=`SCORE ${String(P).padStart(5,"0")} · HI ${String(Y).padStart(5,"0")}`),j&&(j.style.display=at?"inline-flex":"none"),_&&(_.style.display=l>0?"inline-flex":"none",_.textContent=`UNIT-07 +${l} XP`),W()}function K(f){E(),A(),c(),a=f,n="playing",l=0,a===0?o.start():z.start(),W(),m("latch"),U(.85,"latch"),window.requestAnimationFrame(()=>{s&&n==="playing"&&(S(),q())})}function st(){E(),A(),n="menu",W(),m("tick")}function gt(f){const P=(f||"").trim().toLowerCase();return P==="tetris"||P==="0"||P==="01"?0:P==="mario"||P==="mario07"||P==="1"||P==="02"?1:null}return{id:"arcade",mount(f,P){Ga(),t=P,f.innerHTML="";const Y=document.createElement("div");Y.className="lizos-arcade-root",Y.innerHTML=`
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
                ${ja()}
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
                ${Ya()}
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
      `,f.appendChild(Y),e=Y,h=Y.querySelector("[data-arcade-menu]"),F=Y.querySelector("[data-arcade-stage]"),R=Y.querySelector("[data-arcade-canvas]"),O=Y.querySelector("[data-arcade-overlay]"),y=Y.querySelector("[data-arcade-over-title]"),D=Y.querySelector("[data-arcade-over-sub]"),j=Y.querySelector("[data-arcade-new-hi]"),_=Y.querySelector("[data-arcade-over-xp]"),i=Y.querySelector("[data-arcade-retry]"),T=Y.querySelector("[data-arcade-exit]"),x=[...Y.querySelectorAll("[data-arcade-card]")],C=Y.querySelector("[data-tetris-hi]"),r=Y.querySelector("[data-mario-hi]"),L=Y.querySelector("[data-arcade-menu-hi]");const at=()=>{document.hidden?(E(),A()):s&&n==="playing"&&q()};document.addEventListener("visibilitychange",at,{signal:P.signal}),b.push(()=>document.removeEventListener("visibilitychange",at));const rt=P.vfs.subscribe(Z=>{Z===Ye&&!u&&c()});b.push(rt);const G=P.bus.on("arcade:cmd",({action:Z})=>{if(P.getActiveApp()!=="arcade"){if(Z==="launch-tetris"){P.openApp("arcade",{pushHistory:!0,subLaunch:"tetris"});return}if(Z==="launch-mario"){P.openApp("arcade",{pushHistory:!0,subLaunch:"mario"});return}if(Z==="restart"){P.openApp("arcade",{pushHistory:!0,subLaunch:a===0?"tetris":"mario"});return}if(Z==="menu"){P.openApp("arcade",{pushHistory:!0});return}}Z==="launch-tetris"?K(0):Z==="launch-mario"?K(1):Z==="restart"?K(a):Z==="menu"&&st()});b.push(G),x.forEach(Z=>{const pt=()=>{const lt=Z.dataset.arcadeCard==="1"?1:0;K(lt),P.focusChassis()};Z.addEventListener("click",pt,{signal:P.signal})}),i?.addEventListener("click",()=>{K(a),P.focusChassis()},{signal:P.signal}),T?.addEventListener("click",()=>{st(),P.focusChassis()},{signal:P.signal}),c(),W()},onActivate(f){s=!0,A(),c();const P=gt(f);P!==null?K(P):(n="menu",E(),W())},onDeactivate(){s=!1,E(),A()},onDpad(f){return n==="menu"?f==="up"||f==="down"?(a=a===0?1:0,W(),m("tick"),U(.45,"tick"),!0):f==="right"?(a===0?(a=1,W(),m("tick"),U(.45,"tick")):K(a),!0):f==="left"&&a===1?(a=0,W(),m("tick"),U(.45,"tick"),!0):!1:n==="playing"?a===0?o.onDpad(f):z.onDpad(f):n==="over"},onDpadHold(f,P){if(n!=="playing"){P||A();return}a===0?o.onDpadHold(f,P):z.onDpadHold(f,P)},onConfirm(){return n==="menu"||n==="over"?(K(a),!0):n==="playing"?a===0?o.onConfirm():z.onConfirm():!1},onBack(){return n==="playing"||n==="over"?(st(),!0):!1},onKeyDown(f){return n==="menu"?f.key==="1"?(f.preventDefault(),K(0),!0):f.key==="2"?(f.preventDefault(),K(1),!0):f.key===" "?(f.preventDefault(),K(a),!0):!1:n==="over"?f.key===" "||f.key==="r"||f.key==="R"?(f.preventDefault(),K(a),!0):!1:n==="playing"?a===0?o.onKeyDown(f):z.onKeyDown(f):!1},onKeyUp(f){n==="playing"&&(a===0?o.onKeyUp(f):z.onKeyUp(f))},getOsd(f){if(n==="menu")return f==="up"||f==="down"||f==="right"?"NAV ←→/↑↓ · 选择游戏卡带":f==="left"?a===1?"NAV ← · 选择 01 TETRIS":"BACK · 返回 MAIN 主菜单":f==="exec"?"ENT · 启动选中卡带":f==="return"?"BACK · 返回 MAIN 主菜单":null;if(n==="over")return f==="exec"?"ENT · 再来一局":f==="return"?"BACK · 返回卡带目录":null;if(a===0){if(f==="left"||f==="right")return"D-PAD ←→ · 移动方块";if(f==="up")return"D-PAD ↑ · 旋转方块";if(f==="down")return"D-PAD ↓ · 加速下落";if(f==="exec")return"ENT · 硬降落底";if(f==="return")return"BACK · 返回卡带目录"}else{if(f==="left"||f==="right")return"D-PAD ←→ · 奔跑 (支持长按)";if(f==="up"||f==="exec")return"ENT / ↑ · 跳跃";if(f==="return")return"BACK · 返回卡带目录"}return null},getBadgeText(){const f=Math.max(o.getHighScore(),z.getHighScore());return f>0?`HI ${f}`:"2 PLAY"},destroy(){s=!1,E(),A();for(const f of b)f();b=[],e&&e.parentNode&&e.parentNode.removeChild(e),e=null,t=null}}}function H(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Ze(e,t=36){const s=Math.max(12,Math.round(t)),n=`width="${s}" height="${s}" viewBox="0 0 36 36" fill="none" aria-hidden="true"`;switch(e){case"archive":return`<svg ${n}>
        <path d="M6 12V7.5C6 6.67 6.67 6 7.5 6H12M24 6h4.5C29.33 6 30 6.67 30 7.5V12M30 24v4.5c0 .83-.67 1.5-1.5 1.5H24M12 30H7.5C6.67 30 6 29.33 6 28.5V24" stroke="#F3F5F8" stroke-width="2" stroke-linecap="square"/>
        <circle cx="18" cy="18" r="6" stroke="#F3F5F8" stroke-width="1.75"/>
        <circle cx="18" cy="18" r="2.2" fill="#E05320"/>
        <circle cx="10.5" cy="18" r="1.1" fill="#525B69"/>
        <circle cx="25.5" cy="18" r="1.1" fill="#525B69"/>
      </svg>`;case"term":return`<svg ${n}>
        <rect x="4.5" y="6.5" width="27" height="23" rx="2.5" stroke="#F3F5F8" stroke-width="1.9"/>
        <line x1="5" y1="11.5" x2="31" y2="11.5" stroke="#2D3340" stroke-width="1.2"/>
        <circle cx="8.5" cy="9" r="1" fill="#E05320"/>
        <circle cx="12" cy="9" r="1" fill="#525B69"/>
        <circle cx="15.5" cy="9" r="1" fill="#525B69"/>
        <path d="M10 17.5L15.2 21L10 24.5" stroke="#F3F5F8" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="18" y="22.8" width="7.5" height="2.4" rx="0.6" fill="#E05320"/>
      </svg>`;case"stats":return`<svg ${n}>
        <rect x="4.5" y="5.5" width="27" height="25" rx="2.5" stroke="#262C38" stroke-width="1.4"/>
        <line x1="8" y1="26.5" x2="28" y2="26.5" stroke="#525B69" stroke-width="1.4" stroke-linecap="round"/>
        <rect x="8.5" y="19" width="3.4" height="6" rx="0.8" fill="#8E99A8"/>
        <rect x="13.8" y="14" width="3.4" height="11" rx="0.8" fill="#F3F5F8"/>
        <rect x="19.1" y="9" width="3.4" height="16" rx="0.8" fill="#E05320"/>
        <rect x="24.4" y="15.5" width="3.4" height="9.5" rx="0.8" fill="#F3F5F8"/>
        <circle cx="20.8" cy="7.2" r="1" fill="#E05320"/>
      </svg>`;case"pet":return`<svg ${n}>
        <line x1="18" y1="5.5" x2="18" y2="9.5" stroke="#8E99A8" stroke-width="1.7" stroke-linecap="round"/>
        <circle cx="18" cy="4.8" r="1.7" fill="#E05320"/>
        <rect x="6.5" y="9.5" width="23" height="19" rx="4.5" stroke="#F3F5F8" stroke-width="1.95"/>
        <circle cx="13" cy="17" r="1.7" fill="#F3F5F8"/>
        <circle cx="23" cy="17" r="1.7" fill="#F3F5F8"/>
        <circle cx="13" cy="17" r="0.7" fill="#E05320"/>
        <circle cx="23" cy="17" r="0.7" fill="#E05320"/>
        <circle cx="10" cy="20.8" r="1" fill="#525B69"/>
        <circle cx="26" cy="20.8" r="1" fill="#525B69"/>
        <line x1="14.5" y1="23.2" x2="21.5" y2="23.2" stroke="#E05320" stroke-width="1.9" stroke-linecap="round"/>
      </svg>`;case"arcade":return`<svg ${n}>
        <rect x="4.5" y="9.5" width="27" height="17" rx="5.5" stroke="#F3F5F8" stroke-width="1.9"/>
        <path d="M11.5 14.5v7M8 18h7" stroke="#F3F5F8" stroke-width="2" stroke-linecap="round"/>
        <circle cx="22.5" cy="19.5" r="1.9" fill="#F3F5F8"/>
        <circle cx="26.5" cy="16.2" r="1.9" fill="#E05320"/>
        <circle cx="18" cy="14" r="1.1" fill="#525B69"/>
        <circle cx="18" cy="22" r="1.1" fill="#525B69"/>
      </svg>`;case"sys":return`<svg ${n}>
        <circle cx="18" cy="18" r="10.5" stroke="#F3F5F8" stroke-width="1.9"/>
        <circle cx="18" cy="18" r="4.5" stroke="#8E99A8" stroke-width="1.5"/>
        <line x1="18" y1="18" x2="23.5" y2="12.5" stroke="#E05320" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="18" cy="4.8" r="1.2" fill="#525B69"/>
        <circle cx="31.2" cy="18" r="1.2" fill="#525B69"/>
        <circle cx="18" cy="31.2" r="1.2" fill="#525B69"/>
        <circle cx="4.8" cy="18" r="1.2" fill="#525B69"/>
      </svg>`;case"home":default:return`<svg ${n}>
        <rect x="6.5" y="6.5" width="9.5" height="9.5" rx="2" stroke="#F3F5F8" stroke-width="1.8"/>
        <rect x="20" y="6.5" width="9.5" height="9.5" rx="2" stroke="#F3F5F8" stroke-width="1.8"/>
        <rect x="6.5" y="20" width="9.5" height="9.5" rx="2" stroke="#F3F5F8" stroke-width="1.8"/>
        <rect x="20" y="20" width="9.5" height="9.5" rx="2" fill="#E05320"/>
      </svg>`}}const ks="lizos-archive-css";function _a(){if(typeof document>"u"||document.getElementById(ks))return;const e=document.createElement("style");e.id=ks,e.textContent=`
    .lizos-archive {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      height: 100%;
      min-height: 0;
      width: 100%;
      background: #07080a;
      color: #ffffff;
    }
    .lizos-arch-head {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 2px 0 6px;
      border-bottom: 1px solid #171a21;
      font-size: 8.5px;
      font-weight: 600;
      letter-spacing: 0.12em;
      color: #6d7684;
      flex-shrink: 0;
    }
    .lizos-arch-head-accent {
      color: #e05320;
      font-variant-numeric: tabular-nums;
    }
    .lizos-arch-list {
      flex: 1;
      min-height: 0;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 4px;
      padding: 4px 0;
    }
    .lizos-arch-item {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 8px;
      width: 100%;
      padding: 5px 4px 5px 10px;
      border: 0;
      background: transparent;
      box-shadow: inset 3px 0 0 transparent;
      text-align: left;
      cursor: pointer;
      color: #6d7684;
      transition: color 100ms ease, box-shadow 100ms ease;
    }
    .lizos-arch-item:hover {
      color: #c7d0dc;
    }
    .lizos-arch-item[data-active="true"] {
      color: #ffffff;
      box-shadow: inset 3px 0 0 #e05320;
    }
    .lizos-arch-item:focus-visible,
    .lizos-arch-action:focus-visible {
      outline: 1px solid #e05320;
      outline-offset: -1px;
    }
    .lizos-arch-main {
      display: flex;
      align-items: baseline;
      gap: 8px;
      min-width: 0;
      flex: 1;
    }
    .lizos-arch-code {
      font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
      font-size: 9px;
      font-weight: 600;
      letter-spacing: 0.08em;
      font-variant-numeric: tabular-nums;
      color: #525b69;
      flex-shrink: 0;
    }
    .lizos-arch-item[data-active="true"] .lizos-arch-code {
      color: #e05320;
    }
    .lizos-arch-name {
      font-size: 13px;
      font-weight: 600;
      line-height: 1.25;
      letter-spacing: 0.03em;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .lizos-arch-item[data-level="1"] .lizos-arch-name {
      font-size: 11px;
      font-weight: 500;
      letter-spacing: 0.01em;
    }
    .lizos-arch-item[data-active="true"] .lizos-arch-name {
      font-weight: 700;
      color: #ffffff;
    }
    .lizos-arch-meta {
      font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
      font-size: 8.5px;
      letter-spacing: 0.06em;
      font-variant-numeric: tabular-nums;
      color: #525b69;
      flex-shrink: 0;
    }
    .lizos-arch-item[data-active="true"] .lizos-arch-meta {
      color: #e05320;
    }
    .lizos-arch-detail {
      flex: 1;
      min-height: 0;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 8px;
      padding: 6px 2px 6px 10px;
      box-shadow: inset 3px 0 0 #e05320;
    }
    .lizos-arch-detail-title {
      font-size: 13px;
      font-weight: 700;
      line-height: 1.28;
      color: #ffffff;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .lizos-arch-detail-summary {
      margin: 0;
      font-size: 9.5px;
      line-height: 1.48;
      color: #8e99a8;
      display: -webkit-box;
      -webkit-line-clamp: 3;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    .lizos-arch-stat-hero {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      gap: 8px;
    }
    .lizos-arch-stat-num {
      font-size: 24px;
      font-weight: 700;
      line-height: 1;
      letter-spacing: -0.02em;
      color: #ffffff;
      font-variant-numeric: tabular-nums;
    }
    .lizos-arch-meter-row {
      display: flex;
      flex-direction: column;
      gap: 3px;
    }
    .lizos-arch-meter-head {
      display: flex;
      justify-content: space-between;
      font-size: 8.5px;
      letter-spacing: 0.08em;
      color: #8e99a8;
      font-variant-numeric: tabular-nums;
    }
    .lizos-arch-meter-track {
      width: 100%;
      height: 2px;
      background: #1a1e26;
      overflow: hidden;
    }
    .lizos-arch-meter-fill {
      display: block;
      height: 100%;
      background: #e05320;
    }
    .lizos-arch-kv {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      font-size: 9.5px;
      letter-spacing: 0.06em;
      font-variant-numeric: tabular-nums;
    }
    .lizos-arch-foot {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 5px 0 1px;
      border-top: 1px solid #171a21;
      font-size: 8.5px;
      letter-spacing: 0.08em;
      color: #525b69;
      flex-shrink: 0;
    }
    .lizos-arch-actions {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      flex-shrink: 0;
    }
    .lizos-arch-action {
      background: transparent;
      border: 0;
      padding: 0;
      font: inherit;
      letter-spacing: inherit;
      color: #8e99a8;
      cursor: pointer;
    }
    .lizos-arch-action:hover {
      color: #ffffff;
    }
    .lizos-arch-action[data-primary="true"] {
      color: #e05320;
      font-weight: 700;
    }
    @media (prefers-reduced-motion: reduce) {
      .lizos-arch-item {
        transition: none;
      }
    }
  `,document.head.appendChild(e)}function Ka(){let e=null,t=null,s=!1,n=0,a=0;const l=[0,0,0,0],u=()=>{const i=e?.payload;return i?i.frames&&i.frames.length>0?i.frames:[{code:i.selectedCode,title:i.selectedTitle,summary:i.selectedSummary,meta:i.selectedMeta,url:i.selectedUrl||"/writing",kind:"6×6 FRAME"}]:[]},h=()=>{const i=e?.payload;if(!i)return[];const T=i.labs?.[0],x=i.projects?.[0];return[{badge:i.dailyCode,tag:"LOG",title:i.dailyTitle,meta:`${i.dailyFullDate||i.dailyDate} · ${i.dailyMood||"FOCUSED"}`,summary:`随笔日志 · ${i.dailyFullDate||i.dailyDate}`,url:`/daily#${i.dailyCode}`},{badge:T?.code||"EXP-01",tag:"LAB",title:T?.title||"阻尼弹簧与机械棘轮实验台",meta:`${T?.meta||"INTERACTION"} · SPECIMEN`,summary:T?.summary||"阻尼物理与触觉交互实验台",url:T?.url||"/lab"},{badge:x?.vol||i.projectVol,tag:x?.status||i.projectStatus,title:x?.title||i.projectTitle,meta:`PROJECT · ${x?.status||i.projectStatus}`,summary:x?.tagline||"模块化工程实践",url:x?.url||"/projects"}]},F=()=>{const i=e?.payload,T=i?.exposure.events.toLocaleString("en-US")??"1,842",x=i?.exposure.activeDays??268,C=i?.exposure.streak??44,r=i?.exposure.uptimeDays??913;return[{code:"METR",tag:`${C}D`,title:"年度活跃度统计",meta:`${T} EVENTS · ${x}/365 DAYS`,kind:"metrics"},{code:"STCK",tag:"TS 48%",title:"技术栈分布光谱",meta:"TS 48% · RS 22% · MDX 20%",kind:"stack"},{code:"TELE",tag:`${r}D`,title:"仪器运行遥测",meta:`UPTIME ${r}D · ${i?.coords||"31.23°N 121.47°E"}`,kind:"telemetry"}]},R=i=>i===0?u().length:i===1?Math.min(4,e?.payload?.essays.length??0):i===2?h().length:F().length,O=()=>{if(!e||!s)return;const i=l[a]??0;if(e.syncRightWingChannel(a,i),n===0)e.setModeLabel("ARCHIVE"),e.setDockHint("↑↓ CH · → / ● ENTER · ← MAIN"),e.setSoftAction('<span class="text-[#E05320]">●</span> CH');else if(n===1)e.setModeLabel(`CH·0${a+1}`),e.setDockHint("↑↓ ITEM · ← CH · → / ● INSP"),e.setSoftAction('<span class="text-[#E05320]">●</span> INSP');else{const T=a===0?u()[i]?.code||"01":a===1?e.payload?.essays[i]?.code||"02":a===2?h()[i]?.badge||"03":F()[i]?.code||"STAT";e.setModeLabel(`CH·0${a+1} › ${T}`),e.setDockHint("↑↓ ITEM · ← LIST · ● OPEN"),e.setSoftAction(a===3?'<span class="text-[#E05320]">●</span> SLIDE':'<span class="text-[#E05320]">●</span> OPEN')}},y=()=>{if(!t||!e)return;const i=e.payload;if(!i){t.innerHTML='<div class="lizos-arch-list" style="align-items:center;font-size:9.5px;color:#6d7684;">NO ARCHIVE PAYLOAD</div>';return}if(n===0){const r=u(),L=i.essayCount??i.essays.length,k=[{code:"01",name:"SELECTED",meta:`${r.length} FRM`},{code:"02",name:"WRITING",meta:`${L} ESS`},{code:"03",name:"FIELD",meta:`${h().length} LOG`},{code:"04",name:"EXPOSURE",meta:`${i.exposure.uptimeDays}D`}];t.innerHTML=`
        <div class="lizos-arch-head">
          <span>ARCHIVE // CHANNELS</span>
          <span class="lizos-arch-head-accent">04 CH</span>
        </div>
        <div class="lizos-arch-list" role="listbox" aria-label="Archive channels">
          ${k.map((N,b)=>{const d=b===a;return`
                <button type="button" role="option" class="lizos-arch-item" data-level="0" data-arch-ch="${b}" data-active="${d}" aria-selected="${d}">
                  <span class="lizos-arch-main">
                    <span class="lizos-arch-code">${N.code}</span>
                    <span class="lizos-arch-name">${N.name}</span>
                  </span>
                  <span class="lizos-arch-meta">${N.meta}</span>
                </button>
              `}).join("")}
        </div>
        <div class="lizos-arch-foot">
          <span>L0 · ROOT</span>
          <span>SYNC: RIGHT WING</span>
        </div>
      `;return}if(a===0){const r=u(),L=Math.max(0,Math.min(r.length-1,l[0]??0));l[0]=L;const k=r[L];if(!k)return;if(n===2){t.innerHTML=`
          <div class="lizos-arch-head">
            <span>SPEC · ${H(k.code)}</span>
            <span class="lizos-arch-head-accent">0${L+1}/0${r.length}</span>
          </div>
          <div class="lizos-arch-detail">
            <div class="lizos-arch-detail-title">${H(k.title)}</div>
            <p class="lizos-arch-detail-summary">${H(k.summary||k.meta)}</p>
          </div>
          <div class="lizos-arch-foot">
            <button type="button" class="lizos-arch-action" data-arch-back>← LIST</button>
            <span class="lizos-arch-actions">
              <button type="button" class="lizos-arch-action" data-arch-slide="1">SLIDE ↓</button>
              <button type="button" class="lizos-arch-action" data-primary="true" data-arch-open="${H(k.url)}">OPEN ↗</button>
            </span>
          </div>
        `;return}const N=4,b=L>=N?L-N+1:0,d=r.slice(b,b+N);t.innerHTML=`
        <div class="lizos-arch-head">
          <span>01 / SELECTED</span>
          <span class="lizos-arch-head-accent">0${L+1}/0${r.length}</span>
        </div>
        <div class="lizos-arch-list" role="listbox" aria-label="Selected frames">
          ${d.map((w,c)=>{const p=b+c,M=p===L;return`
                <button type="button" role="option" class="lizos-arch-item" data-level="1" data-arch-row="${p}" data-active="${M}" aria-selected="${M}">
                  <span class="lizos-arch-main">
                    <span class="lizos-arch-code">${H(w.code)}</span>
                    <span class="lizos-arch-name">${H(w.title)}</span>
                  </span>
                  <span class="lizos-arch-meta">→</span>
                </button>
              `}).join("")}
        </div>
        <div class="lizos-arch-foot">
          <button type="button" class="lizos-arch-action" data-arch-back>← CHANNELS</button>
          <span>6×6 VIEWFINDER</span>
        </div>
      `;return}if(a===1){const r=i.essays.slice(0,4),L=i.essayCount??i.essays.length,k=Math.max(0,Math.min(r.length-1,l[1]??0));l[1]=k;const N=r[k];if(n===2&&N){t.innerHTML=`
          <div class="lizos-arch-head">
            <span>SPEC · ${H(N.code)}</span>
            <span class="lizos-arch-head-accent">${H(N.meta)}</span>
          </div>
          <div class="lizos-arch-detail">
            <div class="lizos-arch-detail-title">${H(N.title)}</div>
            <p class="lizos-arch-detail-summary">${H(N.summary||N.url)}</p>
          </div>
          <div class="lizos-arch-foot">
            <button type="button" class="lizos-arch-action" data-arch-back>← LIST</button>
            <span class="lizos-arch-actions">
              <button type="button" class="lizos-arch-action" data-arch-slide="2">SLIDE ↓</button>
              <button type="button" class="lizos-arch-action" data-primary="true" data-arch-open="${H(N.url)}">READ ↗</button>
            </span>
          </div>
        `;return}t.innerHTML=`
        <div class="lizos-arch-head">
          <span>02 / WRITING</span>
          <span class="lizos-arch-head-accent">${L} FILES</span>
        </div>
        <div class="lizos-arch-list" role="listbox" aria-label="Writing essays">
          ${r.map((b,d)=>{const w=d===k,c=H((b.meta||"").trim().replace(/\s*MIN$/i,"m")||"12m");return`
                <button type="button" role="option" class="lizos-arch-item" data-level="1" data-arch-row="${d}" data-active="${w}" aria-selected="${w}">
                  <span class="lizos-arch-main">
                    <span class="lizos-arch-code">${H(b.code)}</span>
                    <span class="lizos-arch-name">${H(b.title)}</span>
                  </span>
                  <span class="lizos-arch-meta">${c}</span>
                </button>
              `}).join("")}
        </div>
        <div class="lizos-arch-foot">
          <button type="button" class="lizos-arch-action" data-arch-back>← CHANNELS</button>
          <button type="button" class="lizos-arch-action" data-arch-open="/writing">ALL ↗</button>
        </div>
      `;return}if(a===2){const r=h(),L=Math.max(0,Math.min(r.length-1,l[2]??0));l[2]=L;const k=r[L];if(n===2&&k){t.innerHTML=`
          <div class="lizos-arch-head">
            <span>SPEC · ${H(k.badge)}</span>
            <span class="lizos-arch-head-accent">${H(k.tag)}</span>
          </div>
          <div class="lizos-arch-detail">
            <div class="lizos-arch-detail-title">${H(k.title)}</div>
            <p class="lizos-arch-detail-summary">${H(k.summary)}</p>
          </div>
          <div class="lizos-arch-foot">
            <button type="button" class="lizos-arch-action" data-arch-back>← LIST</button>
            <span class="lizos-arch-actions">
              <button type="button" class="lizos-arch-action" data-arch-slide="3">SLIDE ↓</button>
              <button type="button" class="lizos-arch-action" data-primary="true" data-arch-open="${H(k.url)}">OPEN ↗</button>
            </span>
          </div>
        `;return}t.innerHTML=`
        <div class="lizos-arch-head">
          <span>03 / FIELD</span>
          <span class="lizos-arch-head-accent">3 LOGS</span>
        </div>
        <div class="lizos-arch-list" role="listbox" aria-label="Field entries">
          ${r.map((N,b)=>{const d=b===L;return`
                <button type="button" role="option" class="lizos-arch-item" data-level="1" data-arch-row="${b}" data-active="${d}" aria-selected="${d}">
                  <span class="lizos-arch-main">
                    <span class="lizos-arch-code">${H(N.badge)}</span>
                    <span class="lizos-arch-name">${H(N.title)}</span>
                  </span>
                  <span class="lizos-arch-meta">${H(N.tag)}</span>
                </button>
              `}).join("")}
        </div>
        <div class="lizos-arch-foot">
          <button type="button" class="lizos-arch-action" data-arch-back>← CHANNELS</button>
          <span>LOG · LAB · PROJ</span>
        </div>
      `;return}const T=F(),x=Math.max(0,Math.min(T.length-1,l[3]??0));l[3]=x;const C=T[x];if(n===2&&C){const r=i.exposure.events.toLocaleString("en-US");if(C.kind==="stack"){t.innerHTML=`
          <div class="lizos-arch-head">
            <span>SPEC · STACK MIX</span>
            <span class="lizos-arch-head-accent">52W</span>
          </div>
          <div class="lizos-arch-detail">
            <div class="lizos-arch-meter-row">
              <div class="lizos-arch-meter-head"><span>TYPESCRIPT</span><span style="color:#ffffff;">48%</span></div>
              <div class="lizos-arch-meter-track"><span class="lizos-arch-meter-fill" style="width:48%"></span></div>
            </div>
            <div class="lizos-arch-meter-row">
              <div class="lizos-arch-meter-head"><span>RUST / AUDIO</span><span style="color:#ffffff;">22%</span></div>
              <div class="lizos-arch-meter-track"><span class="lizos-arch-meter-fill" style="width:22%;background:#ffffff"></span></div>
            </div>
            <div class="lizos-arch-meter-row">
              <div class="lizos-arch-meter-head"><span>ASTRO / MDX</span><span style="color:#ffffff;">20%</span></div>
              <div class="lizos-arch-meter-track"><span class="lizos-arch-meter-fill" style="width:20%;background:#6d7684"></span></div>
            </div>
          </div>
          <div class="lizos-arch-foot">
            <button type="button" class="lizos-arch-action" data-arch-back>← LIST</button>
            <button type="button" class="lizos-arch-action" data-primary="true" data-arch-slide="4">SLIDE 05 ↓</button>
          </div>
        `;return}if(C.kind==="telemetry"){t.innerHTML=`
          <div class="lizos-arch-head">
            <span>SPEC · TELEMETRY</span>
            <span class="lizos-arch-head-accent">ONLINE</span>
          </div>
          <div class="lizos-arch-detail">
            <div class="lizos-arch-kv"><span style="color:#6d7684;">UPTIME</span><span style="color:#ffffff;">${i.exposure.uptimeDays} DAYS</span></div>
            <div class="lizos-arch-kv"><span style="color:#6d7684;">COORDS</span><span style="color:#ffffff;">${H(i.coords)}</span></div>
            <div class="lizos-arch-kv"><span style="color:#6d7684;">RECORDS</span><span style="color:#e05320;">${i.exposure.records??7} ENTRIES</span></div>
          </div>
          <div class="lizos-arch-foot">
            <button type="button" class="lizos-arch-action" data-arch-back>← LIST</button>
            <button type="button" class="lizos-arch-action" data-primary="true" data-arch-slide="4">SLIDE 05 ↓</button>
          </div>
        `;return}t.innerHTML=`
        <div class="lizos-arch-head">
          <span>SPEC · METRICS</span>
          <span class="lizos-arch-head-accent">${i.exposure.streak}D STREAK</span>
        </div>
        <div class="lizos-arch-detail">
          <div class="lizos-arch-stat-hero">
            <span class="lizos-arch-stat-num">${r}</span>
            <span style="font-size:8.5px;color:#8e99a8;font-variant-numeric:tabular-nums;">${i.exposure.activeDays} / 365 DAYS</span>
          </div>
          <div class="lizos-arch-meter-track"><span class="lizos-arch-meter-fill" style="width:${Math.min(100,Math.round(i.exposure.activeDays/365*100))}%"></span></div>
        </div>
        <div class="lizos-arch-foot">
          <button type="button" class="lizos-arch-action" data-arch-back>← LIST</button>
          <button type="button" class="lizos-arch-action" data-primary="true" data-arch-slide="4">SLIDE 05 ↓</button>
        </div>
      `;return}t.innerHTML=`
      <div class="lizos-arch-head">
        <span>04 / EXPOSURE</span>
        <span class="lizos-arch-head-accent">3 ITEMS</span>
      </div>
      <div class="lizos-arch-list" role="listbox" aria-label="Exposure telemetry">
        ${T.map((r,L)=>{const k=L===x;return`
              <button type="button" role="option" class="lizos-arch-item" data-level="1" data-arch-row="${L}" data-active="${k}" aria-selected="${k}">
                <span class="lizos-arch-main">
                  <span class="lizos-arch-code">${r.code}</span>
                  <span class="lizos-arch-name">${r.title}</span>
                </span>
                <span class="lizos-arch-meta">${r.tag}</span>
              </button>
            `}).join("")}
      </div>
      <div class="lizos-arch-foot">
        <button type="button" class="lizos-arch-action" data-arch-back>← CHANNELS</button>
        <span>LIVE TELEMETRY</span>
      </div>
    `},D=()=>{if(!e)return;const i=l[a]??0;if(m("click"),U(1,"latch"),a===0){const T=u()[i];T?.url?e.navigate(T.url):e.scrollToSlide(1)}else if(a===1){const T=e.payload?.essays[i];T?.url?e.navigate(T.url):e.scrollToSlide(2)}else if(a===2){const T=h()[i];T?.url?e.navigate(T.url):e.scrollToSlide(3)}else e.scrollToSlide(4)},j=()=>n===2?(n=1,m("tick"),U(.55,"click"),O(),y(),!0):n===1?(n=0,m("tick"),U(.55,"click"),O(),y(),!0):!1,_=()=>{if(n===0){n=1,m("click"),U(.75,"latch"),O(),y();return}if(n===1){n=2,m("click"),U(.85,"latch"),O(),y();return}m("microTick")};return{id:"archive",mount(i,T){_a(),e=T,t=i,i.className="lizos-app-view lizos-archive",i.removeAttribute("style"),i.addEventListener("click",x=>{if(!e)return;const C=x.target instanceof Element?x.target:null;if(!C)return;const r=C.closest("[data-arch-slide]");if(r){m("click"),U(.9,"latch"),e.scrollToSlide(Number(r.dataset.archSlide||1)),e.focusChassis();return}const L=C.closest("[data-arch-open]");if(L?.dataset.archOpen){m("click"),U(1,"latch"),e.navigate(L.dataset.archOpen);return}if(C.closest("[data-arch-back]")){j()||e.goBack(),e.focusChassis();return}const k=C.closest("[data-arch-ch]");if(k){a=Number(k.dataset.archCh||0),n=1,m("click"),U(.75,"latch"),O(),y(),e.focusChassis();return}const N=C.closest("[data-arch-row]");if(N){const b=Number(N.dataset.archRow||0);b===(l[a]??0)?(n=2,m("click"),U(.85,"latch")):(l[a]=b,m("tick"),U(.45,"tick")),O(),y(),e.focusChassis()}},{signal:T.signal}),y()},onActivate(i){if(s=!0,i){const T=/^ch:([0-3])(?::(\d+))?$/.exec(i.trim()),x=/^view:([0-2])$/.exec(i.trim());if(T){if(a=Number(T[1]),n=1,T[2]!==void 0){const C=R(a),r=Number(T[2]);l[a]=C>0?Math.max(0,Math.min(C-1,r)):0}}else x&&(n=Number(x[1]))}else n=0;O(),y()},onDeactivate(){s=!1},onDpad(i){if(i==="left")return j();if(i==="right")return _(),!0;const T=i==="up"?-1:1;if(n===0)return a=(a+T+4)%4,m("tick"),U(.45,"tick"),O(),y(),!0;const x=R(a);return x<=0||(l[a]=((l[a]??0)+T+x)%x,m("tick"),U(.45,"tick"),O(),y()),!0},onConfirm(){return n<2?(_(),!0):(D(),!0)},onBack(){return j()},getOsd(i){if(n===0){if(i==="up"||i==="down")return"NAV ↑↓ · 选择内容频道";if(i==="right"||i==="exec")return"ENT / → · 进入频道列表";if(i==="left"||i==="return")return"BACK · 返回 MAIN 主屏"}else if(n===1){if(i==="up"||i==="down")return"NAV ↑↓ · 切换条目并同步右翼";if(i==="right"||i==="exec")return"ENT / → · 检视规格详情";if(i==="left"||i==="return")return"BACK · 返回频道目录"}else{if(i==="up"||i==="down")return"NAV ↑↓ · 切换上一条/下一条";if(i==="exec")return a===3?"ENT · 滑入统计展柜":"ENT · 打开完整页面";if(i==="left"||i==="return")return"BACK · 返回条目列表"}return null},getBadgeText(){const i=e?.payload?.frames?.length||4;return`${String(i).padStart(2,"0")} CH`},destroy(){s=!1,t&&(t.innerHTML=""),t=null,e=null}}}const kt=[{id:"archive",num:"01",label:"ARCHIVE",subtitle:"内容档案",defaultBadge:"04 CH"},{id:"stats",num:"02",label:"STATS",subtitle:"代码统计",defaultBadge:"1.8K"},{id:"term",num:"03",label:"TERM",subtitle:"交互终端",defaultBadge:"ZSH"},{id:"pet",num:"04",label:"PET",subtitle:"伴生核心",defaultBadge:"UNIT-07"},{id:"arcade",num:"05",label:"ARCADE",subtitle:"掌机街机",defaultBadge:"2 PLAY"},{id:"sys",num:"06",label:"SYS",subtitle:"硬件设置",defaultBadge:"TP-7"}],zs="lizos-home-css";function Wa(){if(typeof document>"u"||document.getElementById(zs))return;const e=document.createElement("style");e.id=zs,e.textContent=`
    .lizos-home {
      box-sizing: border-box;
      display: flex;
      flex-direction: row;
      align-items: stretch;
      justify-content: space-between;
      height: 100%;
      min-height: 0;
      width: 100%;
      background: #07080a;
      color: #ffffff;
      overflow: hidden;
    }
    .lizos-home-stage {
      box-sizing: border-box;
      flex: 0 0 78%;
      width: 78%;
      min-width: 0;
      height: 100%;
      min-height: 0;
      display: flex;
      flex-direction: column;
      justify-content: center;
      padding: 6px 8px 8px 6px;
      background: #07080a;
    }
    .lizos-home-hero {
      flex: 1;
      min-height: 0;
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      justify-content: center;
      gap: 10px;
      width: 100%;
      padding: 4px 0;
      background: transparent;
      border: 0;
      text-align: left;
      cursor: pointer;
      color: inherit;
    }
    .lizos-home-hero:focus-visible,
    .lizos-home-rail-item:focus-visible {
      outline: 1px solid #e05320;
      outline-offset: -1px;
    }
    .lizos-home-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 56px;
      height: 56px;
      flex-shrink: 0;
    }
    .lizos-home-heading {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 2px;
      min-width: 0;
      max-width: 100%;
    }
    .lizos-home-index {
      font-size: 20px;
      font-weight: 700;
      line-height: 1;
      letter-spacing: 0.04em;
      font-variant-numeric: tabular-nums;
      color: #ffffff;
    }
    .lizos-home-title {
      font-size: 25px;
      font-weight: 700;
      line-height: 1.04;
      letter-spacing: 0.04em;
      color: #ffffff;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
    }
    .lizos-home-telemetry {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 3px 0 0;
      font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
      font-size: 9.5px;
      font-weight: 600;
      letter-spacing: 0.12em;
      line-height: 1.2;
      color: #9aa5b4;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      max-width: 100%;
    }
    .lizos-home-telemetry-pip {
      display: inline-block;
      width: 4px;
      height: 4px;
      border-radius: 1px;
      background: #e05320;
      flex-shrink: 0;
    }
    .lizos-home-rail {
      box-sizing: border-box;
      flex: 0 0 22%;
      width: 22%;
      height: 100%;
      min-height: 0;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      align-items: stretch;
      padding: 4px 0;
      background: #07080a;
    }
    .lizos-home-rail-item {
      position: relative;
      flex: 1;
      min-height: 0;
      display: flex;
      align-items: center;
      justify-content: flex-end;
      padding: 0 10px 0 4px;
      background: transparent;
      border: 0;
      font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
      font-size: 13px;
      font-weight: 500;
      line-height: 1;
      letter-spacing: 0.06em;
      font-variant-numeric: tabular-nums;
      color: #525b69;
      cursor: pointer;
      transition: color 100ms ease, box-shadow 100ms ease;
    }
    .lizos-home-rail-item:hover {
      color: #c7d0dc;
    }
    .lizos-home-rail-item[data-active="true"] {
      color: #ffffff;
      font-weight: 700;
      box-shadow: inset -3px 0 0 #e05320;
    }
    @keyframes lizos-home-wake-in {
      from {
        opacity: 0;
        transform: translateY(5px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    .lizos-home[data-waking="true"] .lizos-home-icon {
      animation: lizos-home-wake-in 180ms cubic-bezier(0.22, 1, 0.36, 1) 0ms both;
    }
    .lizos-home[data-waking="true"] .lizos-home-heading {
      animation: lizos-home-wake-in 180ms cubic-bezier(0.22, 1, 0.36, 1) 45ms both;
    }
    .lizos-home[data-waking="true"] .lizos-home-telemetry {
      animation: lizos-home-wake-in 180ms cubic-bezier(0.22, 1, 0.36, 1) 90ms both;
    }
    .lizos-home[data-waking="true"] .lizos-home-rail {
      animation: lizos-home-wake-in 180ms cubic-bezier(0.22, 1, 0.36, 1) 70ms both;
    }
    @media (prefers-reduced-motion: reduce) {
      .lizos-home-rail-item {
        transition: none;
      }
      .lizos-home[data-waking="true"] .lizos-home-icon,
      .lizos-home[data-waking="true"] .lizos-home-heading,
      .lizos-home[data-waking="true"] .lizos-home-telemetry,
      .lizos-home[data-waking="true"] .lizos-home-rail {
        animation: none;
      }
    }
  `,document.head.appendChild(e)}function Xa(){let e=null,t=null,s=0,n=!1,a=null,l=null,u=null,h=null,F=null,R=null,O=null,y=[];const D=[],j=()=>{a!==null&&(window.clearInterval(a),a=null)},_=()=>{if(!e)return;const k=kt[s]??kt[0];k&&e.bus.emit("home:focus",{appId:k.id,index:s})},i=()=>{!t||Nt()||(l!==null&&(window.clearTimeout(l),l=null),delete t.dataset.waking,t.offsetWidth,t.dataset.waking="true",l=window.setTimeout(()=>{l=null,t&&delete t.dataset.waking},300))},T=()=>{if(!e)return;const k=kt[s]??kt[0];k&&(h&&(h.innerHTML=Ze(k.id,56)),F&&(F.textContent=k.num),R&&(R.textContent=k.label),y.forEach((N,b)=>{const d=b===s;N.dataset.active=String(d),N.setAttribute("aria-selected",String(d))}))},x=()=>{if(!e)return;const k=kt[s]??kt[0];if(!k)return;const b=e.getHomeSummary()[k.id]||k.defaultBadge;O&&(O.textContent=b)},C=()=>{!n||!e||typeof window>"u"||a===null&&(a=window.setInterval(()=>{!n||!e||document.hidden||x()},600))},r=(k,N=!0)=>{if(kt.length===0)return;s=(k%kt.length+kt.length)%kt.length,T(),x(),N&&_()},L=k=>{if(!e||kt.length===0)return;const N=(k%kt.length+kt.length)%kt.length;r(N,!0);const b=kt[N];m("latch"),U(.85,"latch"),e.openApp(b.id,{pushHistory:!0})};return{id:"home",mount(k,N){Wa(),e=N,t=k,k.innerHTML="",k.className="lizos-app-view lizos-home",k.removeAttribute("style");const b=kt[s]??kt[0];k.innerHTML=`
        <div class="lizos-home-stage">
          <button
            type="button"
            class="lizos-home-hero"
            data-home-hero
            aria-label="Launch active module"
          >
            <span class="lizos-home-icon" data-home-icon>${b?Ze(b.id,56):""}</span>
            <span class="lizos-home-heading">
              <span class="lizos-home-index" data-home-index>${H(b?.num??"01")}</span>
              <span class="lizos-home-title" data-home-title>${H(b?.label??"ARCHIVE")}</span>
            </span>
            <span class="lizos-home-telemetry" data-home-telemetry>
              <span class="lizos-home-telemetry-pip" aria-hidden="true"></span>
              <span data-home-telemetry-text>${H(b?.defaultBadge??"04 CH")}</span>
            </span>
          </button>
        </div>
        <div class="lizos-home-rail" role="listbox" aria-label="LIZ·OS 模块索引">
          ${kt.map((d,w)=>`
              <button
                type="button"
                role="option"
                class="lizos-home-rail-item"
                data-lizos-home-rail="${w}"
                data-active="${w===s?"true":"false"}"
                aria-selected="${w===s?"true":"false"}"
                aria-label="${H(d.num)} ${H(d.label)}"
              >${H(d.num)}</button>
            `).join("")}
        </div>
      `,u=k.querySelector("[data-home-hero]"),h=k.querySelector("[data-home-icon]"),F=k.querySelector("[data-home-index]"),R=k.querySelector("[data-home-title]"),O=k.querySelector("[data-home-telemetry-text]"),y=[...k.querySelectorAll("[data-lizos-home-rail]")],u?.addEventListener("click",()=>{L(s),e?.focusChassis()},{signal:N.signal}),y.forEach((d,w)=>{d.addEventListener("click",()=>{L(w),e?.focusChassis()},{signal:N.signal})}),D.push(N.stats.subscribe(()=>{n&&x()}),N.pet.subscribe(()=>{n&&x()}),N.vfs.subscribe(()=>{n&&x()}),N.bus.on("proc:change",()=>{n&&x()}),N.bus.on("arcade:score",()=>{n&&x()}),N.bus.on("home:select",({index:d,open:w})=>{w?L(d):(r(d,!0),m("tick"),U(.45,"tick"))}),N.bus.on("home:wake",()=>{i()})),document.addEventListener("visibilitychange",()=>{document.hidden?j():n&&(x(),C())},{signal:N.signal}),T(),x()},onActivate(){n=!0,e&&(e.setModeLabel("MAIN"),e.setDockHint("↑↓ RAIL · 1-6 JUMP · ● OPEN"),e.setSoftAction('<span class="text-[#E05320]">●</span> ENT'),T(),x(),_(),C())},onDeactivate(){n=!1,j()},onDpad(k){return k==="up"||k==="down"?(r(s+(k==="up"?-1:1),!0),m("tick"),U(.45,"tick"),!0):k==="right"?(L(s),!0):(k==="left"&&m("microTick"),!1)},onConfirm(){return L(s),!0},onBack(){return!1},onKeyDown(k){return k.key>="1"&&k.key<="6"?(k.preventDefault(),L(Number(k.key)-1),!0):!1},getOsd(k){return k==="up"||k==="down"?"NAV ↑↓ · 切换模块滚轮":k==="right"||k==="exec"?"ENT / → · 启动当前模块":k==="left"||k==="return"?"BACK · 当前已在主屏 MAIN":k==="focus-term"?"TERM · 一键进入 CLI 终端":k==="menu"?"APP · 打开 LIZ·OS 应用抽屉":null},getBadgeText(){return"MAIN"},destroy(){for(n=!1,j(),l!==null&&(window.clearTimeout(l),l=null);D.length>0;)D.pop()?.();t&&(t.innerHTML=""),t=null,e=null,u=null,h=null,F=null,R=null,O=null,y=[]}}}const Ms="lizos-pet-styles";function Ja(){if(typeof document>"u"||document.getElementById(Ms))return;const e=document.createElement("style");e.id=Ms,e.textContent=`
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
`,document.head.appendChild(e)}function Ts(e,t,s,n,a){const l=Math.min(a,n*.5);e.beginPath(),e.moveTo(t+l,s),e.lineTo(t+n-l,s),e.quadraticCurveTo(t+n,s,t+n,s+l),e.lineTo(t+n,s+n-l),e.quadraticCurveTo(t+n,s+n,t+n-l,s+n),e.lineTo(t+l,s+n),e.quadraticCurveTo(t,s+n,t,s+n-l),e.lineTo(t,s+l),e.quadraticCurveTo(t,s,t+l,s),e.closePath(),e.fill()}const Za=["101","111","010"],Qa=["011","010","110"],tn=["111","010","111"],en=["010","101","010"];function sn(){let e=null,t=null,s=!1,n=!1,a=0,l=null,u=null,h=null,F=null,R=[],O=null,y=null,D=null,j=0,_=0,i=.5,T=1,x=.8,C=0,r=0,L=0;const k=[];let N=null,b=null,d=null;function w(){return e?e.pet.getState():{name:"UNIT-07",level:1,xp:0,xpMax:100,energy:82,mood:"IDLE",sleeping:!1,feedCount:0,lastAction:"BOOT"}}function c(){return e?e.getTapeState():de().getState()}function p(){return c().playing}function M($){return $.sleeping?"SLEEP":$.mood==="HAPPY"||$.mood==="GROOVE"||$.mood==="FOCUSED"?$.mood:p()?"GROOVE":$.mood}function o(){const $=w(),K=M($);if(l&&(l.textContent=`LVL ${String($.level).padStart(2,"0")}`),u){const st=Math.min(100,Math.max(0,$.energy));u.style.width=`${st}%`,u.style.backgroundColor=st<=25?"#E05320":$.sleeping?"#6D7684":"#FFFFFF"}h&&(h.textContent=K,h.dataset.accent=String(K==="GROOVE"||K==="HAPPY"),h.dataset.sleep=String($.sleeping)),O&&y&&(O.textContent=$.sleeping?"WAKE":"SLEEP",y.dataset.engaged=String($.sleeping))}function z(){R.forEach(($,K)=>{const st=K===a;$.dataset.active=String(st),$.setAttribute("aria-pressed",String(st))})}function E(){if(!e||!s)return;const $=w(),K=["FEED","PING",$.sleeping?"WAKE":"SLEEP"];e.setModeLabel(`PET · L${String($.level).padStart(2,"0")}`),e.setDockHint(`←→ ACT · ENT ${K[a]??"EXEC"} · BACK MAIN`),e.setSoftAction(`<span class="text-[#E05320]">●</span> ${K[a]??"EXEC"}`)}function A($,K){if(!Nt()){for(let st=0;st<K;st++){const gt=(st-(K-1)*.5)*2.1+(Math.random()-.5)*1.4;k.push({x:i,y:0,vx:gt,vy:-(5.2+Math.random()*4.5),life:0,maxLife:1.05+Math.random()*.45,kind:$,color:$==="zzz"?"#6D7684":st%2===0?"#E05320":"#FFFFFF"})}k.length>24&&k.splice(0,k.length-24)}}function S($){if(!e)return;a=($%3+3)%3;const K=a===0?"feed":a===1?"ping":"sleep";if(K==="feed")e.pet.feed(),m("tick"),U(.75,"tick"),A("heart",4);else if(K==="ping")e.pet.ping(),m("tick"),U(.65,"tick"),A("note",4);else{const st=e.pet.toggleSleep();m("latch"),U(.8,"latch"),A(st.sleeping?"zzz":"spark",3)}z(),o(),E()}function v(){D!==null&&(window.cancelAnimationFrame(D),D=null),j=0}function q($){if(D=null,n||!s||document.hidden||!F){j=0;return}const K=F.getBoundingClientRect(),st=Math.round(K.width),gt=Math.round(K.height);if(st>0&&gt>0){const f=Math.min(2,Math.max(1,window.devicePixelRatio||1)),P=Math.round(st*f),Y=Math.round(gt*f);(F.width!==P||F.height!==Y)&&(F.width=P,F.height=Y);const at=F.getContext("2d");if(at){const rt=j?Math.min(.05,Math.max(.001,($-j)/1e3)):.016666666666666666;j=$;const G=w(),Z=M(G),pt=!G.sleeping&&p(),lt=Nt(),et=c(),ft=e?e.getTapeMeterLevels():de().getMeterLevels(),dt=et.playing?Math.min(1,ft[0]*.6+ft[1]*.4+.15):0;if(L+=(dt-L)*Math.min(1,rt*14),!lt){_+=rt,G.sleeping||(x>0?x-=rt:(i+=T*(Z==="GROOVE"?.18:.11)*rt,i>=.86?(i=.86,T=-1,x=.9+Math.random()*1.1):i<=.14?(i=.14,T=1,x=.9+Math.random()*1.1):Math.random()<rt*.22&&(x=.7+Math.random()*1.2))),pt&&(C-=rt,C<=0&&(C=et.playing?.68:1.15,k.push({x:i+(Math.random()-.5)*.08,y:0,vx:(Math.random()-.5)*2.2,vy:-(4.2+L*3.5),life:0,maxLife:1.35,kind:"note",color:Math.random()>.45?"#E05320":"#FFFFFF"}))),G.sleeping&&(r-=rt,r<=0&&(r=1.05,k.push({x:i+.06,y:0,vx:1.6,vy:-3.4,life:0,maxLife:1.5,kind:"zzz",color:"#6D7684"})));for(let Q=k.length-1;Q>=0;Q--){const Et=k[Q];Et.life+=rt,Et.life>=Et.maxLife&&k.splice(Q,1)}}const yt=Math.max(4,Math.min(6,Math.floor(Math.min(st/46,gt/20)))),ut=Math.max(2.6,yt-Math.max(1.2,yt*.26)),vt=Math.max(.6,ut*.24),g=Math.max(24,Math.floor((st-8)/yt)),tt=Math.max(15,Math.floor((gt-6)/yt)),nt=g*yt,ct=tt*yt,I=Math.floor((st-nt)*.5),J=Math.floor((gt-ct)*.5);at.save(),at.setTransform(f,0,0,f,0,0),at.clearRect(0,0,st,gt);const V=(Q,Et,Bt)=>{const $t=Math.round(Q),ne=Math.round(Et);$t<0||$t>=g||ne<0||ne>=tt||(at.fillStyle=Bt,Ts(at,I+$t*yt,J+ne*yt,ut,vt))};at.fillStyle="rgba(109, 118, 132, 0.11)";for(let Q=0;Q<tt;Q++){const Et=J+Q*yt;for(let Bt=0;Bt<g;Bt++)Ts(at,I+Bt*yt,Et,ut,vt)}const bt=tt-2;for(let Q=1;Q<g-1;Q++)V(Q,bt,Q%6===0?"rgba(109, 118, 132, 0.45)":"rgba(109, 118, 132, 0.22)");const Mt=14,Ct=12,Tt=3,Rt=Math.max(Tt,g-Mt-3),ot=Math.round(Tt+i*(Rt-Tt)),Wt=!G.sleeping&&x<=0&&!lt,ie=Wt?Math.floor(_*6)%2:0;let ee=0;if(G.sleeping)ee=1;else if(pt&&!lt){const Q=et.playing?Math.max(70,et.track.bpm||96):84;ee=_*(Q/60)*2%2<.9||L>.48?-1:0}else Z==="HAPPY"&&!lt?ee=Math.floor(_*7)%2===0?-1:0:Wt&&(ee=ie===1?-1:0);const it=bt-Ct+ee,Xt=G.sleeping?Math.sin(_*1.8)>.2:Math.sin(_*(pt?9:4.2))>-.25;V(ot+6,it,Xt?"#E05320":"rgba(224, 83, 32, 0.42)"),V(ot+7,it,Xt?"#E05320":"rgba(224, 83, 32, 0.42)"),V(ot+6,it+1,"#6D7684"),V(ot+7,it+1,"#6D7684");const Oe=G.sleeping?"#8B95A5":"#FFFFFF";for(let Q=2;Q<=9;Q++)for(let Et=1;Et<=12;Et++){if((Q===2||Q===9)&&(Et===1||Et===12))continue;(Q===2||Q===9||Et===1||Et===12)&&V(ot+Et,it+Q,Oe)}const Lt=Z==="GROOVE"||Z==="HAPPY"?"#E05320":"#6D7684";V(ot,it+5,Lt),V(ot,it+6,Lt),V(ot+13,it+5,Lt),V(ot+13,it+6,Lt);const we=!G.sleeping&&Z!=="HAPPY"&&_%3.6>3.44,Se=Wt&&T>0?1:0;if(G.sleeping)V(ot+4,it+5,"#6D7684"),V(ot+5,it+5,"#6D7684"),V(ot+8,it+5,"#6D7684"),V(ot+9,it+5,"#6D7684"),V(ot+6,it+7,"rgba(109, 118, 132, 0.5)"),V(ot+7,it+7,"rgba(109, 118, 132, 0.5)");else if(Z==="HAPPY"||Z==="GROOVE"&&ee<0)V(ot+4,it+4,"#FFFFFF"),V(ot+3,it+5,"#FFFFFF"),V(ot+5,it+5,"#FFFFFF"),V(ot+9,it+4,"#FFFFFF"),V(ot+8,it+5,"#FFFFFF"),V(ot+10,it+5,"#FFFFFF"),V(ot+3,it+7,"#E05320"),V(ot+10,it+7,"#E05320"),V(ot+6,it+7,"#FFFFFF"),V(ot+7,it+7,"#FFFFFF");else if(we)V(ot+4,it+5,"#FFFFFF"),V(ot+5,it+5,"#FFFFFF"),V(ot+8,it+5,"#FFFFFF"),V(ot+9,it+5,"#FFFFFF");else{const Q=ot+4+Se,Et=ot+8+Se;V(Q,it+4,"#FFFFFF"),V(Q+1,it+4,"#FFFFFF"),V(Q,it+5,"#FFFFFF"),V(Q+1,it+5,"#FFFFFF"),V(Et,it+4,"#FFFFFF"),V(Et+1,it+4,"#FFFFFF"),V(Et,it+5,"#FFFFFF"),V(Et+1,it+5,"#FFFFFF"),V(ot+6,it+7,Z==="FOCUSED"?"#E05320":"#6D7684"),V(ot+7,it+7,Z==="FOCUSED"?"#E05320":"#6D7684")}const Ee=Wt&&ie===0?-1:0,oe=Wt&&ie===1?-1:0,Ft=G.sleeping?"#6D7684":"#F5F7FA";G.sleeping?(V(ot+3,it+10,Ft),V(ot+4,it+10,Ft),V(ot+9,it+10,Ft),V(ot+10,it+10,Ft)):(V(ot+3,it+10,Ft),V(ot+4,it+10,Ft),V(ot+3,it+11+Ee,Ft),V(ot+4,it+11+Ee,Ft),V(ot+9,it+10,Ft),V(ot+10,it+10,Ft),V(ot+9,it+11+oe,Ft),V(ot+10,it+11+oe,Ft));for(const Q of k){const Et=Q.life/Q.maxLife,Bt=Et<.7?1:Math.max(0,(1-Et)/.3),$t=Math.round(Tt+Q.x*(Rt-Tt)+5+Q.vx*Q.life),ne=Math.round(it-1+Q.vy*Q.life),pe=Q.kind==="heart"?Za:Q.kind==="note"?Qa:Q.kind==="zzz"?tn:en;at.save(),at.globalAlpha=Bt;for(let le=0;le<pe.length;le++){const se=pe[le];for(let jt=0;jt<se.length;jt++)se[jt]==="1"&&V($t+jt,ne+le,Q.color)}at.restore()}at.restore()}}s&&!document.hidden&&!n&&(D=window.requestAnimationFrame(q))}function W(){n||!s||document.hidden||D===null&&(D=window.requestAnimationFrame(q))}return{id:"pet",mount($,K){Ja(),e=K,t=$,d=new AbortController;const st=d.signal;$.className="lizos-app-view lizos-pet",$.innerHTML=`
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
      `,l=$.querySelector("[data-pet-lvl]"),u=$.querySelector("[data-pet-energy]"),h=$.querySelector("[data-pet-mood]"),F=$.querySelector("[data-pet-canvas]"),R=[...$.querySelectorAll("[data-pet-action]")],y=R[2]??null,O=$.querySelector("[data-pet-sleep-label]"),R.forEach((gt,f)=>{gt.addEventListener("click",()=>{S(f),K.focusChassis()},{signal:st})}),F?.addEventListener("click",()=>{S(1),K.focusChassis()},{signal:st}),document.addEventListener("visibilitychange",()=>{document.hidden?v():s&&!n&&W()},{signal:st}),N=K.pet.subscribe(()=>{n||(o(),E())}),b=de().subscribe(()=>{n||o()}),z(),o()},onActivate(){s=!0,z(),o(),E(),W()},onDeactivate(){s=!1,v()},onDpad($){return $==="left"||$==="right"?(a=(a+($==="left"?-1:1)+3)%3,z(),E(),m("tick"),U(.35,"tick"),!0):!1},onConfirm(){return S(a),!0},onBack(){return!1},getOsd($){const K=w();return $==="left"||$==="right"?`NAV ←→ · 选中 ${["FEED","PING",K.sleeping?"WAKE":"SLEEP"][a]??"ACT"}`:$==="exec"?a===0?"ENT · 投喂能量 (+22 EN / +15 XP)":a===1?"ENT · 互动唤醒 (+10 XP)":K.sleeping?"ENT · 唤醒 UNIT-07":"ENT · 休眠 UNIT-07":$==="return"?"BACK · 返回主菜单":null},getBadgeText(){const $=w(),K=M($);return`LVL ${String($.level).padStart(2,"0")} · ${K}`},destroy(){n=!0,s=!1,v(),k.length=0,N?.(),N=null,b?.(),b=null,d?.abort(),d=null,t&&(t.innerHTML=""),t=null,l=null,u=null,h=null,F=null,R=[],y=null,O=null,e=null}}}const As="lizos-stats-css",an=[{id:"activity",num:"01",label:"ACT"},{id:"languages",num:"02",label:"STK"},{id:"repos",num:"03",label:"REP"}],Cs=["#E05320","#F5F7FA","#8E99A8","#394150"];function nn(){if(typeof document>"u"||document.getElementById(As))return;const e=document.createElement("style");e.id=As,e.textContent=`
    .lizos-stats {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 6px;
      flex: 1 1 auto;
      min-height: 0;
      height: 100%;
      width: 100%;
      background: #07080A;
      color: #F5F7FA;
      font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
      font-variant-numeric: tabular-nums;
      user-select: none;
    }
    .lizos-stats-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      height: 18px;
      padding-bottom: 4px;
      border-bottom: 1px solid #171A21;
      flex-shrink: 0;
    }
    .lizos-stats-tabs {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      min-width: 0;
    }
    .lizos-stats-tab {
      display: inline-flex;
      align-items: center;
      gap: 3px;
      height: 15px;
      padding: 0 5px;
      border-radius: 999px;
      border: 1px solid rgba(109, 118, 132, 0.28);
      background: transparent;
      color: #6D7684;
      font-family: inherit;
      font-size: 7.5px;
      font-weight: 700;
      letter-spacing: 0.08em;
      line-height: 1;
      cursor: pointer;
      transition: border-color 100ms ease, color 100ms ease;
    }
    .lizos-stats-tab:hover {
      border-color: #9AA5B4;
      color: #F5F7FA;
    }
    .lizos-stats-tab[data-active="true"] {
      border-color: #E05320;
      color: #FFFFFF;
    }
    .lizos-stats-tab[data-active="true"] .lizos-stats-tab-num {
      color: #E05320;
    }
    .lizos-stats-badge {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      height: 15px;
      padding: 0 6px;
      border-radius: 999px;
      border: 1px solid rgba(109, 118, 132, 0.3);
      background: transparent;
      color: #8E99A8;
      font-family: inherit;
      font-size: 7.5px;
      font-weight: 700;
      letter-spacing: 0.08em;
      line-height: 1;
      max-width: 82px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      cursor: pointer;
      flex-shrink: 0;
    }
    .lizos-stats-badge[data-live="true"] {
      border-color: #E05320;
      color: #E05320;
    }
    .lizos-stats-badge-dot {
      width: 4px;
      height: 4px;
      border-radius: 999px;
      background: #525B69;
      flex-shrink: 0;
    }
    .lizos-stats-badge[data-live="true"] .lizos-stats-badge-dot {
      background: #E05320;
      box-shadow: 0 0 5px #E05320;
    }
    .lizos-stats-stage {
      flex: 1 1 auto;
      min-height: 0;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      overflow: hidden;
    }
    .lizos-stats-panel {
      display: none;
      flex: 1 1 auto;
      min-height: 0;
      flex-direction: column;
      justify-content: space-between;
      gap: 5px;
    }
    .lizos-stats-panel[data-active="true"] {
      display: flex;
    }
    .lizos-stats-hero {
      display: flex;
      flex-direction: column;
      gap: 2px;
      flex-shrink: 0;
    }
    .lizos-stats-hero-row {
      display: flex;
      align-items: baseline;
      gap: 6px;
      min-width: 0;
    }
    .lizos-stats-num {
      font-size: 24px;
      font-weight: 700;
      line-height: 0.98;
      letter-spacing: -0.02em;
      color: #FFFFFF;
    }
    .lizos-stats-unit {
      font-size: 8.5px;
      font-weight: 700;
      letter-spacing: 0.12em;
      color: #E05320;
    }
    .lizos-stats-sub {
      font-size: 8px;
      font-weight: 600;
      letter-spacing: 0.08em;
      color: #8E99A8;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .lizos-stats-canvas-wrap {
      position: relative;
      flex: 1 1 auto;
      min-height: 0;
      width: 100%;
      border: 1px solid #14171D;
      border-radius: 3px;
      background: #07080A;
      overflow: hidden;
    }
    .lizos-stats-canvas {
      display: block;
      width: 100%;
      height: 100%;
    }
    .lizos-stats-segbar {
      display: flex;
      width: 100%;
      height: 6px;
      border-radius: 2px;
      overflow: hidden;
      gap: 1.5px;
      background: #07080A;
      flex-shrink: 0;
    }
    .lizos-stats-seg {
      display: block;
      height: 100%;
      border-radius: 1px;
    }
    .lizos-stats-lang-list {
      flex: 1 1 auto;
      min-height: 0;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 5px;
    }
    .lizos-stats-lang-row {
      display: flex;
      align-items: center;
      gap: 7px;
      font-size: 9.5px;
      line-height: 1.2;
    }
    .lizos-stats-lang-rank {
      font-size: 8px;
      font-weight: 600;
      color: #525B69;
      flex-shrink: 0;
    }
    .lizos-stats-lang-row[data-top="true"] .lizos-stats-lang-rank {
      color: #E05320;
    }
    .lizos-stats-lang-name {
      width: 44px;
      font-weight: 700;
      letter-spacing: 0.06em;
      color: #F5F7FA;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      flex-shrink: 0;
    }
    .lizos-stats-lang-track {
      flex: 1 1 auto;
      height: 4px;
      border-radius: 999px;
      background: #14171D;
      overflow: hidden;
    }
    .lizos-stats-lang-fill {
      display: block;
      height: 100%;
      border-radius: 999px;
    }
    .lizos-stats-lang-pct {
      width: 30px;
      text-align: right;
      font-weight: 700;
      color: #9AA5B4;
      flex-shrink: 0;
    }
    .lizos-stats-lang-row[data-top="true"] .lizos-stats-lang-pct {
      color: #FFFFFF;
    }
    .lizos-stats-repo-list {
      flex: 1 1 auto;
      min-height: 0;
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 3px;
    }
    .lizos-stats-repo-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      width: 100%;
      padding: 5px 4px 5px 9px;
      border: 0;
      background: transparent;
      box-shadow: inset 3px 0 0 transparent;
      color: #6D7684;
      font-family: inherit;
      text-align: left;
      cursor: pointer;
      transition: color 100ms ease, box-shadow 100ms ease;
    }
    .lizos-stats-repo-row:hover {
      color: #C7D0DC;
    }
    .lizos-stats-repo-row[data-active="true"] {
      color: #FFFFFF;
      box-shadow: inset 3px 0 0 #E05320;
    }
    .lizos-stats-repo-main {
      display: flex;
      flex-direction: column;
      gap: 1px;
      min-width: 0;
      flex: 1 1 auto;
    }
    .lizos-stats-repo-name {
      font-size: 10.5px;
      font-weight: 700;
      letter-spacing: 0.04em;
      line-height: 1.15;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .lizos-stats-repo-desc {
      font-size: 7.5px;
      color: #525B69;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .lizos-stats-repo-row[data-active="true"] .lizos-stats-repo-desc {
      color: #8E99A8;
    }
    .lizos-stats-repo-meta {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-size: 8px;
      font-weight: 700;
      letter-spacing: 0.06em;
      white-space: nowrap;
      flex-shrink: 0;
    }
    .lizos-stats-repo-star {
      color: #8E99A8;
    }
    .lizos-stats-repo-row[data-active="true"] .lizos-stats-repo-star {
      color: #E05320;
    }
    .lizos-stats-repo-lang {
      padding: 1px 4px;
      border: 1px solid #1E222B;
      border-radius: 2px;
      color: #8E99A8;
      font-size: 7px;
    }
    .lizos-stats-foot {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      padding-top: 3px;
      border-top: 1px solid #171A21;
      font-size: 7.5px;
      letter-spacing: 0.08em;
      color: #525B69;
      flex-shrink: 0;
    }
    .lizos-stats button:focus-visible {
      outline: 1px solid #E05320;
      outline-offset: -1px;
    }
    @media (prefers-reduced-motion: reduce) {
      .lizos-stats-tab,
      .lizos-stats-repo-row {
        transition: none;
      }
    }
  `,document.head.appendChild(e)}function on(e){try{return Math.round(e).toLocaleString("en-US")}catch{return String(Math.round(e))}}function ln(){let e=null,t=null,s=!1,n=!1,a=0,l=[],u=null,h=null,F={activity:null,languages:null,repos:null},R=null,O=null,y=null,D=null,j=null,_=null,i=null,T=null,x=null,C=null,r=null,L=null,k=null,N=null,b=null;function d(o){if(!D||n)return;const z=D.getBoundingClientRect(),E=Math.round(z.width),A=Math.round(z.height);if(E<=0||A<=0)return;const S=Math.min(2,Math.max(1,window.devicePixelRatio||1)),v=Math.round(E*S),q=Math.round(A*S);(D.width!==v||D.height!==q)&&(D.width=v,D.height=q);const W=D.getContext("2d");if(!W)return;W.save(),W.setTransform(S,0,0,S,0,0),W.clearRect(0,0,E,A);const $=6,K=5,st=Math.max(40,E-$*2),gt=Math.max(18,Math.floor((A-K*2)*.34)),f=K+gt+6,P=Math.max(20,A-f-K),Y=o.monthlyActivity.slice(-12),at=Math.max(1,...Y);let rt=0;Y.forEach((nt,ct)=>{nt>=(Y[rt]??0)&&(rt=ct)});const G=st/12,Z=Math.max(3,Math.floor(G*.62)),pt=K+gt;W.fillStyle="#171A21",W.fillRect($,pt,st,1),Y.forEach((nt,ct)=>{const I=nt>0?Math.max(.12,nt/at):.06,J=Math.max(2,Math.round((gt-2)*I)),V=Math.round($+ct*G+(G-Z)*.5),bt=pt-J;W.fillStyle=nt<=0?"#14171D":ct===rt?"#E05320":"#F5F7FA",W.fillRect(V,bt,Z,J)});const lt=o.recentWeeks.slice(-24),et=24,ft=7,dt=st/et,yt=P/ft,ut=Math.max(2,Math.min(4.8,Math.min(dt,yt)*.68)),vt=$+(st-et*dt)*.5+(dt-ut)*.5,g=f+(P-ft*yt)*.5+(yt-ut)*.5,tt=["#14171D","#272D38","#6D7684","#F5F7FA","#E05320"];for(let nt=0;nt<et;nt++){const ct=lt[nt]??[0,0,0,0,0,0,0];for(let I=0;I<ft;I++){const J=Math.max(0,Math.min(4,Math.round(ct[I]??0)));W.fillStyle=tt[J]??"#14171D";const V=Math.round(vt+nt*dt),bt=Math.round(g+I*yt);W.fillRect(V,bt,Math.round(ut),Math.round(ut))}}W.restore()}function w(){n||!s||!e||typeof window>"u"||b===null&&(b=window.requestAnimationFrame(()=>{if(b=null,!n&&s&&e){const o=e.stats.getState();o.lens==="activity"&&d(o)}}))}function c(o){if(!e||!s)return;const z=o.lens==="activity"?"ACT":o.lens==="languages"?"STK":"REP";e.setModeLabel(`STATS · ${z}`),o.lens==="repos"?(e.setDockHint("↑↓ REPO · ←→ LENS · ENT OPEN"),e.setSoftAction('<span class="text-[#E05320]">●</span> OPEN')):(e.setDockHint("←→ LENS · ENT SYNC · BACK"),e.setSoftAction('<span class="text-[#E05320]">●</span> SYNC'))}function p(){if(!e||n)return;const o=e.stats.getState();l.forEach(A=>{const S=A.dataset.statsLens===o.lens;A.dataset.active=String(S),A.setAttribute("aria-selected",String(S))}),u&&h&&(u.dataset.live=String(o.source==="github"||o.syncing),h.textContent=o.syncing?"SYNC...":o.source==="github"&&o.handle?`@${o.handle}`:"LOCAL"),["activity","languages","repos"].forEach(A=>{const S=F[A];S&&(S.dataset.active=String(o.lens===A))}),R&&(R.textContent=on(o.events)),O&&(O.textContent=o.source==="github"?"GH EVENTS":"EVENTS"),y&&(y.textContent=o.source==="github"?`${o.recentCommits} COMMITS · ${o.publicRepos} REPOS · ${o.totalStars}★`:`${o.streak}D STREAK · ${o.activeDays}D ACTIVE · UP ${o.uptimeDays}D`),o.lens==="activity"&&w();const z=o.languages[0]??{name:"TS",pct:48};j&&(j.textContent=z.name),_&&(_.textContent=`${z.pct}%`),i&&(i.textContent=o.source==="github"?`@${o.handle} · ${o.publicRepos} REPOS`:`PRIMARY STACK · ${o.languages.length} LANGS`),T&&(T.innerHTML=o.languages.map((A,S)=>{const v=Cs[S]??"#394150";return`<span class="lizos-stats-seg" style="width:${Math.max(4,A.pct)}%;background:${v};"></span>`}).join("")),x&&(x.innerHTML=o.languages.map((A,S)=>{const v=Cs[S]??"#394150";return`
            <div class="lizos-stats-lang-row" data-top="${S===0?"true":"false"}">
              <span class="lizos-stats-lang-rank">0${S+1}</span>
              <span class="lizos-stats-lang-name">${H(A.name)}</span>
              <span class="lizos-stats-lang-track">
                <span class="lizos-stats-lang-fill" style="width:${Math.min(100,Math.max(4,A.pct))}%;background:${v};"></span>
              </span>
              <span class="lizos-stats-lang-pct">${A.pct}%</span>
            </div>
          `}).join(""));const E=o.repos.slice(0,4);E.length>0?a=Math.max(0,Math.min(E.length-1,a)):a=0,C&&(C.innerHTML=E.map((A,S)=>{const v=S===a,q=o.source==="github"||A.stars>0?`★ ${A.stars}`:A.status||"OPEN";return`
            <button
              type="button"
              role="option"
              class="lizos-stats-repo-row"
              data-stats-repo="${S}"
              data-active="${v?"true":"false"}"
              aria-selected="${v?"true":"false"}"
            >
              <span class="lizos-stats-repo-main">
                <span class="lizos-stats-repo-name">${H(A.name)}</span>
                <span class="lizos-stats-repo-desc">${H(A.desc)}</span>
              </span>
              <span class="lizos-stats-repo-meta">
                <span class="lizos-stats-repo-star">${H(q)}</span>
                <span class="lizos-stats-repo-lang">${H(A.lang)}</span>
              </span>
            </button>
          `}).join("")),r&&L&&(o.error?r.textContent=o.error:o.lens==="repos"?r.textContent="↑↓ SELECT · ENT OPEN":r.textContent=o.source==="github"?`GH · ${o.followers} FOLLOWERS`:"←→ LENS · ENT SYNC",L.textContent=o.source==="github"?"LIVE CACHE 15M":"TELEMETRY V2"),c(o)}function M(o){if(!e)return;const E=e.stats.getState().repos[o];E&&(m("latch"),U(.85,"latch"),/^https?:\/\//i.test(E.url)?window.open(E.url,"_blank","noopener,noreferrer"):e.navigate(E.url||"/projects"))}return{id:"stats",mount(o,z){nn(),e=z,t=o,o.className="lizos-app-view lizos-stats",o.removeAttribute("style"),o.innerHTML=`
        <div class="lizos-stats-bar">
          <div class="lizos-stats-tabs" role="tablist" aria-label="Stats lenses">
            ${an.map(E=>`
                <button
                  type="button"
                  role="tab"
                  class="lizos-stats-tab"
                  data-stats-lens="${E.id}"
                  data-active="false"
                  aria-selected="false"
                >
                  <span class="lizos-stats-tab-num">${E.num}</span>
                  <span>${E.label}</span>
                </button>
              `).join("")}
          </div>
          <button type="button" class="lizos-stats-badge" data-stats-sync data-live="false" title="Sync GitHub telemetry">
            <span class="lizos-stats-badge-dot" aria-hidden="true"></span>
            <span data-stats-badge-text>LOCAL</span>
          </button>
        </div>

        <div class="lizos-stats-stage">
          <div class="lizos-stats-panel" data-stats-panel="activity" data-active="true">
            <div class="lizos-stats-hero">
              <div class="lizos-stats-hero-row">
                <span class="lizos-stats-num" data-stats-hero-num>1,842</span>
                <span class="lizos-stats-unit" data-stats-hero-unit>EVENTS</span>
              </div>
              <div class="lizos-stats-sub" data-stats-hero-sub>44D STREAK · 268D ACTIVE</div>
            </div>
            <div class="lizos-stats-canvas-wrap">
              <canvas class="lizos-stats-canvas" data-stats-canvas aria-label="12个月柱状图与24周贡献矩阵"></canvas>
            </div>
          </div>

          <div class="lizos-stats-panel" data-stats-panel="languages" data-active="false">
            <div class="lizos-stats-hero">
              <div class="lizos-stats-hero-row">
                <span class="lizos-stats-num" data-stats-lang-hero>TS</span>
                <span class="lizos-stats-num" style="color:#E05320;" data-stats-lang-pct>48%</span>
              </div>
              <div class="lizos-stats-sub" data-stats-lang-sub>PRIMARY STACK · 4 LANGS</div>
            </div>
            <div class="lizos-stats-segbar" data-stats-segbar aria-hidden="true"></div>
            <div class="lizos-stats-lang-list" data-stats-lang-list></div>
          </div>

          <div class="lizos-stats-panel" data-stats-panel="repos" data-active="false">
            <div class="lizos-stats-repo-list" role="listbox" aria-label="Repositories" data-stats-repo-list></div>
          </div>
        </div>

        <div class="lizos-stats-foot">
          <span data-stats-foot-left>←→ LENS · ENT SYNC</span>
          <span data-stats-foot-right>TELEMETRY V2</span>
        </div>
      `,l=[...o.querySelectorAll("[data-stats-lens]")],u=o.querySelector("[data-stats-sync]"),h=o.querySelector("[data-stats-badge-text]"),F={activity:o.querySelector('[data-stats-panel="activity"]'),languages:o.querySelector('[data-stats-panel="languages"]'),repos:o.querySelector('[data-stats-panel="repos"]')},R=o.querySelector("[data-stats-hero-num]"),O=o.querySelector("[data-stats-hero-unit]"),y=o.querySelector("[data-stats-hero-sub]"),D=o.querySelector("[data-stats-canvas]"),j=o.querySelector("[data-stats-lang-hero]"),_=o.querySelector("[data-stats-lang-pct]"),i=o.querySelector("[data-stats-lang-sub]"),T=o.querySelector("[data-stats-segbar]"),x=o.querySelector("[data-stats-lang-list]"),C=o.querySelector("[data-stats-repo-list]"),r=o.querySelector("[data-stats-foot-left]"),L=o.querySelector("[data-stats-foot-right]"),l.forEach(E=>{E.addEventListener("click",()=>{const A=E.dataset.statsLens;A&&(z.stats.setLens(A),m("tick"),U(.45,"tick"),z.focusChassis())},{signal:z.signal})}),u?.addEventListener("click",()=>{m("latch"),U(.75,"latch"),z.stats.syncGithub(),z.focusChassis()},{signal:z.signal}),C?.addEventListener("click",E=>{const A=E.target?.closest("[data-stats-repo]");if(!A)return;const S=Number(A.dataset.statsRepo);Number.isFinite(S)&&(a=S,p(),M(S),z.focusChassis())},{signal:z.signal}),typeof ResizeObserver<"u"&&D&&(N=new ResizeObserver(()=>{s&&!n&&w()}),N.observe(D)),k=z.stats.subscribe(()=>{n||p()}),p()},onActivate(){s=!0,p(),w()},onDeactivate(){s=!1,b!==null&&(window.cancelAnimationFrame(b),b=null)},onDpad(o){if(!e)return!1;if(o==="left"||o==="right")return e.stats.cycleLens(o==="left"?-1:1),m("tick"),U(.45,"tick"),!0;if(o==="up"||o==="down"){const z=e.stats.getState();if(z.lens==="repos"&&z.repos.length>0)return a=(a+(o==="up"?-1:1)+z.repos.length)%z.repos.length,p(),m("tick"),U(.35,"tick"),!0}return!1},onConfirm(){return e?e.stats.getState().lens==="repos"?(M(a),!0):(m("latch"),U(.75,"latch"),e.stats.syncGithub(),!0):!1},onBack(){return!1},getOsd(o){const z=e?.stats.getState();return o==="left"||o==="right"?"NAV ←→ · 切换统计视图 (ACT/STK/REP)":o==="up"||o==="down"?z?.lens==="repos"?"NAV ↑↓ · 选择仓库项目":"NAV ←→ · 切换统计维度":o==="exec"?z?.lens==="repos"?"ENT · 打开选中仓库":"ENT · 同步 GitHub 遥测":o==="return"?"BACK · 返回 MAIN 主屏":null},getBadgeText(){if(!e)return"1.8K";const o=e.stats.getState();return o.source==="github"&&o.handle?`@${o.handle}`:o.events>=1e3?`${(o.events/1e3).toFixed(1)}K`:String(o.events)},destroy(){n=!0,s=!1,b!==null&&(window.cancelAnimationFrame(b),b=null),N?.disconnect(),N=null,k?.(),k=null,t&&(t.innerHTML=""),t=null,l=[],u=null,h=null,F={activity:null,languages:null,repos:null},R=null,O=null,y=null,D=null,j=null,_=null,i=null,T=null,x=null,C=null,r=null,L=null,e=null}}}const Ls="lizos-sys-css";function rn(){if(typeof document>"u"||document.getElementById(Ls))return;const e=document.createElement("style");e.id=Ls,e.textContent=`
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
  `,document.head.appendChild(e)}function cn(e=te()){return Pt.find(t=>t.id===e)?.label??e.toUpperCase()}function dn(){let e=null,t=null,s=0,n=[],a=null,l=null,u=null,h=null,F=null,R=null,O=null,y=null,D=null,j=null;const _=6,i=()=>{if(!e)return;const x=document.documentElement.classList.contains("dark"),C=Math.round(Gt()*100),r=C>0?`${C}%`:"MUTE",L=cn(),k=e.getScanlinesEnabled(),N=e.payload?.exposure.uptimeDays??913,b=e.getTapeState().playing,d=e.proc.list(),w=d.filter(c=>c.state==="RUNNING").length;a&&(a.textContent=r),l&&(l.textContent=x?"907X DARK":"TP-7 SILVER"),u&&(u.textContent=L),h&&(h.textContent=k?"ON":"OFF"),F&&(F.textContent=`${w} RUNNING · VIEW`),R&&(R.textContent=`CPU:120HZ · AUD:${b?"ACT":r} · PROC:${w}/${d.length} · UP:${N}D`),n.forEach((c,p)=>{const M=p===s;c.dataset.active=String(M),c.setAttribute("aria-selected",String(M))})},T=(x,C,r)=>{if(e){if(x===0)r?Zs():$e(C)>0&&m("tick"),U(.75,"latch");else if(x===1){m("toggle"),U(.9,"latch");const L=document.querySelector("[data-theme-toggle]");L?L.click():(document.documentElement.classList.toggle("dark"),window.dispatchEvent(new CustomEvent("archive:theme-change")))}else if(x===2){if(C===1)He();else{const L=te(),k=Pt.findIndex(b=>b.id===L),N=Pt[(k-1+Pt.length)%Pt.length]?.id??"wave";Xs(N)}m("tick"),U(1,"shutter")}else if(x===3)e.setScanlinesEnabled(!e.getScanlinesEnabled()),m("toggle"),U(.6,"click");else if(x===4){m("latch"),U(.75,"latch"),e.openApp("term",{pushHistory:!0,subLaunch:"ps"});return}else x===5&&(m("shutter"),U(.95,"shutter"),e.openBootDeck());window.setTimeout(()=>{e?.signal.aborted||i()},25)}};return{id:"sys",mount(x,C){rn(),e=C,t=x,x.className="lizos-app-view lizos-sys",x.removeAttribute("style"),x.innerHTML=`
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
      `,n=[...x.querySelectorAll("[data-sys-idx]")],a=x.querySelector("[data-sys-audio]"),l=x.querySelector("[data-sys-theme]"),u=x.querySelector("[data-sys-fx]"),h=x.querySelector("[data-sys-scan]"),F=x.querySelector("[data-sys-procs]"),R=x.querySelector("[data-sys-diag]"),n.forEach((r,L)=>{r.addEventListener("click",()=>{s=L,T(L,1,!0),e?.focusChassis()},{signal:C.signal})}),O=Js(()=>{C.signal.aborted||i()}),y=C.proc.subscribe(()=>{C.signal.aborted||i()}),D=C.bus.on("sys:scanlines",()=>{C.signal.aborted||i()}),j=new MutationObserver(()=>{C.signal.aborted||i()}),j.observe(document.documentElement,{attributes:!0,attributeFilter:["class"]}),window.addEventListener("liz07:fx-change",i,{signal:C.signal}),window.addEventListener("archive:theme-change",i,{signal:C.signal}),i()},onActivate(){e&&(e.setModeLabel("SYS"),e.setDockHint("↑↓ OPT · ←→ ADJ · ● SET"),e.setSoftAction('<span class="text-[#E05320]">●</span> SET')),i()},onDeactivate(){},onDpad(x){return x==="up"||x==="down"?(s=(s+(x==="up"?-1:1)+_)%_,i(),m("tick"),U(.4,"tick"),!0):x==="right"?(T(s,1,!1),!0):x==="left"&&s<4?(T(s,-1,!1),!0):!1},onConfirm(){return T(s,1,!0),!0},onBack(){return!1},getOsd(x){return x==="up"||x==="down"?"NAV ↑↓ · 选择硬件设置项":x==="left"||x==="right"?"NAV ←→ · 调节音量 / 切换 FX":x==="exec"?s===4?"ENT · 在终端查看进程列表":s===5?"ENT · 唤起 TP-7 待机封面":"ENT · 切换当前硬件选项":x==="return"?"BACK · 返回 MAIN 主屏":null},getBadgeText(){return typeof document<"u"&&document.documentElement.classList.contains("dark")?"907X":"TP-7"},destroy(){O?.(),O=null,y?.(),y=null,D?.(),D=null,j?.disconnect(),j=null,t&&(t.innerHTML=""),t=null,n=[],a=null,l=null,u=null,h=null,F=null,R=null,e=null}}}const Fs="lizos-term-css",he=["ps","top","kill","ls","cd","pwd","cat","echo","rm","pet","stats","gh","reboot","open","play","pause","prev","next","theme","fx","vol","sound","neofetch","tetris","mario","arcade","sys","archive","clear","home","exit","help"];function pn(){if(typeof document>"u"||document.getElementById(Fs))return;const e=document.createElement("style");e.id=Fs,e.textContent=`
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
  `,document.head.appendChild(e)}function Qs(e){return e==="/"?"~":e}function Rs(e,t){return`<div class="lizos-term-line"><span class="lizos-term-prompt">liz07:<span class="lizos-term-path">${H(Qs(e))}</span>$</span> <span class="lizos-term-cmd">${H(t)}</span></div>`}function $s(e=te()){return Pt.find(t=>t.id===e)?.label??e.toUpperCase()}function Ds(e){return e.length>=2&&(e.startsWith('"')&&e.endsWith('"')||e.startsWith("'")&&e.endsWith("'"))?e.slice(1,-1):e}function un(){let e=null,t=null,s=null,n=null,a=null,l=null,u=!1,h="/";const F=["neofetch","ps","ls","help"];let R=F.length,O=0;const y=new Set;let D=null;const j=()=>{y.forEach(d=>window.clearTimeout(d)),y.clear()},_=d=>{h=d,n&&(n.textContent=Qs(d))},i=d=>{if(s){for(j(),s.insertAdjacentHTML("beforeend",d.join(""));s.children.length>64;)s.firstElementChild?.remove();s.scrollTop=s.scrollHeight}},T=(d=!1)=>{if(!s)return;j();const w=e?.payload,c=e?.pet.getState(),p=[Rs(h,"uname -a"),`<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> LIZ·OS v2.0 microkernel · ${w?.frames?.length??6} frames</div>`,`<div class="lizos-term-line"><span class="lizos-term-accent">&gt;</span> UNIT-07 L${c?.level??1} ${H(c?.mood??"IDLE")} · VFS mounted</div>`,`<div class="lizos-term-line lizos-term-dim">↑↓ hist · Tab/→ complete · 'help'</div>`];if(!d||Nt()){s.innerHTML=p.join(""),s.scrollTop=s.scrollHeight;return}s.innerHTML="",p.forEach((M,o)=>{const z=window.setTimeout(()=>{y.delete(z),!(e?.signal.aborted||!s)&&(s.insertAdjacentHTML("beforeend",M),s.scrollTop=s.scrollHeight)},o*20);y.add(z)})},x=d=>{if(!e)return null;const w=d.trim();if(!w||w==="~"||w==="/home/liz07")return"/";const c=e.vfs.resolve(h,w),p=e.vfs.stat(c);if(p?.kind==="dir")return p.path;if(h==="/"&&!w.startsWith("/")){const M=e.vfs.resolve("/archive",w),o=e.vfs.stat(M);if(o?.kind==="dir")return o.path}return null},C=d=>{const w=d.trim().toLowerCase(),c=e?.payload;if(!c||!w)return null;const p=c.frames.find(E=>E.code.toLowerCase()===w);if(p)return{code:p.code,title:p.title,meta:p.meta||p.kind,summary:p.summary,url:p.url};const M=c.essays.find(E=>E.code.toLowerCase()===w);if(M)return{code:M.code,title:M.title,meta:M.meta,summary:M.summary||M.url,url:M.url};if(c.dailyCode.toLowerCase()===w||w==="daily")return{code:c.dailyCode,title:c.dailyTitle,meta:`${c.dailyFullDate||c.dailyDate} · ${c.dailyMood}`,summary:c.dailyTitle,url:`/daily#${c.dailyCode}`};const o=c.labs.find(E=>E.code.toLowerCase()===w)||(w==="lab"?c.labs[0]:void 0);if(o)return{code:o.code,title:o.title,meta:o.meta,summary:o.summary,url:o.url};const z=c.projects.find(E=>E.vol.toLowerCase()===w)||(w==="project"?c.projects[0]:void 0);return z?{code:z.vol,title:z.title,meta:z.status,summary:z.tagline,url:z.url}:null},r=d=>{const w=e?.payload,c=[...w?.frames.map(v=>v.code)??[],...w?.essays.map(v=>v.code)??[],...w?.labs.map(v=>v.code)??[],...w?.dailyCode?[w.dailyCode]:[]],p=e?e.vfs.ls(h):[],M=p.map(v=>v.kind==="dir"?`${v.name}/`:v.name),o=p.filter(v=>v.kind==="dir").map(v=>v.name),z=d.split(/\s+/);if(z.length<=1){const v=(z[0]||"").toLowerCase();return v?he.filter(q=>q.startsWith(v)):[...he]}const E=z[0]?.toLowerCase()||"",A=(z[z.length-1]||"").toLowerCase();let S;return E==="cd"?S=[...o,"..","~","/archive","/lab","/notes","/sys","/arcade"]:E==="ls"?S=[...M,"/","/archive","/lab","/notes","/sys"]:E==="cat"||E==="rm"?S=[...M,...c,"/sys/stats.json","/notes/readme.txt","/sys/info","/sys/pet.json"]:E==="kill"?S=["2","3","4","tape","stats","pet"]:E==="pet"?S=["feed","ping","sleep","wake","status","open"]:E==="stats"?S=["act","stack","repos","status","open"]:E==="gh"?S=["reset"]:E==="fx"?S=Pt.map(v=>v.id):E==="vol"||E==="sound"?S=["+","-","mute","on","25","50","75","100"]:E==="open"?S=[...c,"slide0","slide1","slide2","slide3","slide4"]:S=[...M,...c],S.filter(v=>v.toLowerCase().startsWith(A))},L=()=>{if(!l)return;const w=l.value.trimStart();if(!w){l.value=he[O%he.length]||"neofetch",O=(O+1)%he.length,l.focus(),m("tick");return}const c=w.split(/\s+/),p=r(w);if(p.length===0){m("microTick");return}if(c.length===1){const M=p.findIndex(z=>z.toLowerCase()===c[0]?.toLowerCase()),o=M>=0?p[(M+1)%p.length]:p[0];o&&(l.value=o)}else{const M=c[c.length-1]||"",o=p.findIndex(E=>E.toLowerCase()===M.toLowerCase()),z=o>=0?p[(o+1)%p.length]:p[0];z&&(c[c.length-1]=z,l.value=c.join(" "))}l.focus(),m("tick")},k=(d,w)=>{if(!e)return[d];const c=e.proc.list(),p=[d];if(w){const M=e.pet.getState(),o=e.stats.getState(),z=c.filter(E=>E.state==="RUNNING").length;p.push(`<div class="lizos-term-line"><span class="lizos-term-accent">TOP</span> ${z}/${c.length} RUN · PET L${M.level} ${M.energy}% · STATS ${o.source==="github"&&o.handle?`@${H(o.handle)}`:`${o.events}E`}</div>`)}return p.push('<div class="lizos-term-line lizos-term-dim">PID  NAME            STATE    DETAIL</div>'),c.forEach(M=>{const o=M.state==="RUNNING"?"lizos-term-accent":M.state==="IDLE"?"lizos-term-ok":"lizos-term-dim",z=String(M.pid).padEnd(4," "),E=M.name.padEnd(15," "),A=M.state.padEnd(8," ");p.push(`<div class="lizos-term-line">${H(z)} ${H(E)} <span class="${o}">${H(A)}</span> ${H(M.detail||"")}</div>`)}),p},N=d=>{if(!e)return;const w=d.trim();if(!w){T(!1);return}F[F.length-1]!==w&&(F.push(w),F.length>32&&F.shift()),R=F.length,e.bus.emit("term:cmd",{cmd:w});const c=w.split(/\s+/),p=(c[0]||"").toLowerCase(),M=c.slice(1),o=M.join(" ").trim(),z=o.toLowerCase(),E=Rs(h,w),A=e.payload;if(p==="clear"){s&&(s.innerHTML=""),m("tick");return}if(p==="home"||p==="exit"||p==="back"){l?.blur(),m("tick"),U(.75,"click"),p==="home"?e.openApp("home",{pushHistory:!1}):e.goBack();return}if(p==="archive"){l?.blur(),m("latch"),e.openApp("archive",{pushHistory:!0});return}if(p==="arcade"){l?.blur(),m("latch"),e.openApp("arcade",{pushHistory:!0});return}if(p==="tetris"){l?.blur(),m("latch"),e.openApp("arcade",{pushHistory:!0,subLaunch:"tetris"});return}if(p==="mario"){l?.blur(),m("latch"),e.openApp("arcade",{pushHistory:!0,subLaunch:"mario"});return}if(p==="sys"){l?.blur(),m("latch"),e.openApp("sys",{pushHistory:!0});return}if(p==="boot"||p==="tp7"){m("click"),i([E,'<div class="lizos-term-line"><span class="lizos-term-accent">→</span> opening TP-7 standby deck...</div>']),e.openBootDeck();return}if(p==="ps"||p==="top"){i(k(E,p==="top")),m("tick");return}if(p==="kill"){if(!o){i([E,'<div class="lizos-term-line lizos-term-dim">usage: kill &lt;pid|name&gt; (2:tape 3:stats 4:pet)</div>']),m("tick");return}const S=e.proc.kill(o);m(S.ok?"latch":"tick"),S.ok&&U(.8,"latch"),i([E,`<div class="lizos-term-line"><span class="${S.ok?"lizos-term-ok":"lizos-term-err"}">[${S.ok?"OK":"ERR"}]</span> ${H(S.msg)}</div>`]);return}if(p==="pwd"){i([E,`<div class="lizos-term-line"><span class="lizos-term-ok">${H(h)}</span></div>`]),m("tick");return}if(p==="cd"){const S=x(o);if(!S){i([E,`<div class="lizos-term-line lizos-term-err">cd: no such directory: ${H(o)}</div>`]),m("tick");return}_(S),i([E,`<div class="lizos-term-line lizos-term-dim">cwd → ${H(S)}</div>`]),m("tick");return}if(p==="ls"){const S=o?e.vfs.resolve(h,o):h,v=e.vfs.stat(S);if(!v){i([E,`<div class="lizos-term-line lizos-term-err">ls: cannot access '${H(o)}': No such path</div>`]),m("tick");return}if(v.kind==="file"){i([E,`<div class="lizos-term-line">${H(v.name)} <span class="lizos-term-dim">${v.size}B ${v.readonly?"RO":"RW"}</span></div>`]),m("tick");return}const q=e.vfs.ls(v.path);if(q.length===0){i([E,'<div class="lizos-term-line lizos-term-dim">(empty)</div>']),m("tick");return}const W=q.map($=>$.kind==="dir"?`<span class="lizos-term-accent">${H($.name)}/</span>`:`<span class="lizos-term-cmd">${H($.name)}</span>`);i([E,`<div class="lizos-term-line">${W.join("  ")}</div>`]),m("tick");return}if(p==="cat"){if(!o){i([E,'<div class="lizos-term-line lizos-term-dim">usage: cat &lt;file|code&gt;</div>']),m("tick");return}const S=z==="readme"||z==="readme.md"?"/notes/readme.txt":e.vfs.resolve(h,o),v=e.vfs.read(S);if(v!==null){const W=v.split(`
`).slice(0,28);i([E,...W.map($=>`<div class="lizos-term-line">${H($||" ")}</div>`)]),m("tick");return}const q=C(z);if(q){i([E,`<div class="lizos-term-line"><span class="lizos-term-accent">[${H(q.code)}]</span> ${H(q.title)}</div>`,`<div class="lizos-term-line lizos-term-dim">${H(q.meta)} · 'open ${H(q.code)}'</div>`]),m("tick");return}i([E,`<div class="lizos-term-line lizos-term-err">cat: ${H(o)}: No such file or code</div>`]),m("tick");return}if(p==="echo"){const S=/^(.*?)\s*(>>?)\s*(\S+)\s*$/.exec(o);if(!S){i([E,`<div class="lizos-term-line">${H(Ds(o))}</div>`]),m("tick");return}const v=Ds((S[1]??"").trim()),q=S[2],W=S[3]??"",$=e.vfs.resolve(h,W),K=q===">>"?e.vfs.append($,v):e.vfs.write($,v);m(K?"click":"tick"),i([E,K?`<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> ${q===">>"?"appended":"wrote"} ${v.length}B → ${H($)}</div>`:`<div class="lizos-term-line lizos-term-err">[ERR] vfs: read-only or invalid path: ${H($)}</div>`]);return}if(p==="rm"){if(!o){i([E,'<div class="lizos-term-line lizos-term-dim">usage: rm &lt;path&gt;</div>']),m("tick");return}const S=e.vfs.resolve(h,o);if(e.vfs.rm(S)){m("click"),i([E,`<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> removed ${H(S)}</div>`]);return}const q=e.vfs.stat(S);m("tick"),i([E,`<div class="lizos-term-line lizos-term-err">rm: ${q?.readonly?"read-only":"cannot remove"} '${H(S)}'</div>`]);return}if(p==="pet"){const S=(M[0]||"status").toLowerCase();if(S==="open"){l?.blur(),m("latch"),e.openApp("pet",{pushHistory:!0});return}if(S==="feed"){const v=e.pet.feed();m("latch"),U(.75,"latch"),i([E,`<div class="lizos-term-line"><span class="lizos-term-accent">[PET]</span> +15 XP · L${v.level} (${v.xp}/${v.xpMax}) · EN ${v.energy}% · ${v.mood}</div>`]);return}if(S==="ping"){const v=e.pet.ping();m("click"),U(.6,"click"),i([E,`<div class="lizos-term-line"><span class="lizos-term-accent">[PET]</span> +10 XP · L${v.level} (${v.xp}/${v.xpMax}) · ${v.mood}</div>`]);return}if(S==="sleep"||S==="wake"){const v=e.pet.getState(),W=S==="sleep"&&!v.sleeping||S==="wake"&&v.sleeping||S==="sleep"?e.pet.toggleSleep():v;m("toggle"),i([E,`<div class="lizos-term-line"><span class="lizos-term-ok">[PET]</span> ${W.sleeping?"SLEEPING":"AWAKE"} · EN ${W.energy}% · ${W.mood}</div>`]);return}if(S==="status"){const v=e.pet.getState();m("tick"),i([E,`<div class="lizos-term-line"><span class="lizos-term-accent">${H(v.name)}</span> LVL ${v.level} (${v.xp}/${v.xpMax} XP) · EN ${v.energy}% · ${v.mood}</div>`]);return}i([E,'<div class="lizos-term-line lizos-term-dim">usage: pet [feed|ping|sleep|wake|status|open]</div>']),m("tick");return}if(p==="stats"){const S=(M[0]||"").toLowerCase();if(!S||S==="open"){l?.blur(),m("latch"),e.openApp("stats",{pushHistory:!0});return}if(S==="act"||S==="activity"){e.stats.setLens("activity"),l?.blur(),m("latch"),e.openApp("stats",{pushHistory:!0});return}if(S==="stack"||S==="lang"||S==="languages"){e.stats.setLens("languages"),l?.blur(),m("latch"),e.openApp("stats",{pushHistory:!0});return}if(S==="repos"||S==="repo"){e.stats.setLens("repos"),l?.blur(),m("latch"),e.openApp("stats",{pushHistory:!0});return}if(S==="status"){const v=e.stats.getState(),q=v.languages[0];m("tick"),i([E,`<div class="lizos-term-line"><span class="lizos-term-accent">[STATS]</span> ${v.source==="github"&&v.handle?`@${H(v.handle)}`:"LOCAL"} · ${v.events} EVENTS · ${q?`${H(q.name)} ${q.pct}%`:""} · LENS ${v.lens.toUpperCase()}</div>`]);return}i([E,'<div class="lizos-term-line lizos-term-dim">usage: stats [act|stack|repos|status|open]</div>']),m("tick");return}if(p==="gh"){const S=(M[0]||"").trim();if(S.toLowerCase()==="reset"){e.stats.resetLocal(),m("toggle"),i([E,'<div class="lizos-term-line"><span class="lizos-term-ok">[GH]</span> reset to LOCAL telemetry</div>']);return}if(!S&&!e.stats.getState().handle){i([E,'<div class="lizos-term-line lizos-term-dim">usage: gh &lt;username|reset&gt;</div>']),m("tick");return}m("tick"),i([E,`<div class="lizos-term-line"><span class="lizos-term-accent">[GH]</span> syncing ${S?`@${H(S.replace(/^@+/,""))}`:"stored handle"}...</div>`]),e.stats.syncGithub(S||void 0).then(v=>{!e||e.signal.aborted||(v.error?i([`<div class="lizos-term-line lizos-term-err">[GH] ${H(v.error)} (fallback LOCAL)</div>`]):i([`<div class="lizos-term-line"><span class="lizos-term-ok">[GH]</span> @${H(v.handle)} · ${v.publicRepos} repos · ${v.totalStars}★ · ${v.events} events</div>`]))});return}if(p==="reboot"){l?.blur(),e.focusChassis(),m("latch"),U(.9,"latch"),i([E,'<div class="lizos-term-line"><span class="lizos-term-accent">[SYS]</span> rebooting LIZ·OS...</div>']),e.openApp("home",{pushHistory:!1}),e.bus.emit("ui:reboot",{force:!0});return}if(p==="open"){if(!z){const W=h.startsWith("/archive/selected")?1:h.startsWith("/archive/writing")?2:h.startsWith("/archive/field")?3:h.startsWith("/sys")?4:0;m("click"),e.scrollToSlide(W),i([E,`<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> slide → 0${W+1}</div>`]);return}const S=/^(?:slide)?([0-4])$/.exec(z);if(S){const W=Number(S[1]);m("click"),e.scrollToSlide(W),i([E,`<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> scrolling to slide ${W}</div>`]);return}const v={hub:0,selected:1,writing:2,field:3,exposure:4};if(z in v){const W=v[z];m("click"),e.scrollToSlide(W),i([E,`<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> slide → ${z}</div>`]);return}if(z==="shelf"||z==="uses"){m("click"),i([E,'<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> opening /shelf</div>']),e.navigate("/shelf");return}const q=C(z);if(q){m("click"),i([E,`<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> opening ${H(q.code)} → ${H(q.url)}</div>`]),e.navigate(q.url);return}i([E,`<div class="lizos-term-line lizos-term-err">open: target '${H(o)}' not found</div>`]),m("tick");return}if(p==="play"||p==="pause"){const S=e.getTapeState();(p==="play"&&!S.playing||p==="pause"&&S.playing)&&e.toggleTape();const v=e.getTapeState();m("latch"),U(.75,"latch"),i([E,`<div class="lizos-term-line"><span class="lizos-term-ok">[TAPE]</span> ${v.playing?"PLAYING":"PAUSED"} · ${H(v.track.code)} ${Xe(v.currentTime)}</div>`]);return}if(p==="prev"||p==="next"){p==="prev"?e.prevTape():e.nextTape();const S=e.getTapeState();m("tick"),U(.55,"tick"),i([E,`<div class="lizos-term-line"><span class="lizos-term-ok">[TAPE]</span> ${H(S.track.code)} ${H(S.track.title)}</div>`]);return}if(p==="theme"){const S=document.querySelector("[data-theme-toggle]");S?S.click():(document.documentElement.classList.toggle("dark"),window.dispatchEvent(new CustomEvent("archive:theme-change"))),m("toggle"),U(.85,"latch"),window.setTimeout(()=>{if(e?.signal.aborted)return;const v=document.documentElement.classList.contains("dark");i([E,`<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> chassis → ${v?"907X DARK":"TP-7 SILVER"}</div>`])},35);return}if(p==="fx"){const S=z?Pt.find(q=>q.id===z||q.label.toLowerCase()===z):void 0;if(z&&!S){i([E,'<div class="lizos-term-line lizos-term-dim">usage: fx [wave|hybrid|sweep|radar]</div>']),m("tick");return}const v=S?Xs(S.id):He();m("tick"),U(1,"shutter"),i([E,`<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> fx → <span class="lizos-term-cmd">${$s(v)}</span></div>`]);return}if(p==="vol"||p==="sound"){if(!z){if(p==="sound"){const q=Zs(),W=Math.round(Gt()*100);i([E,`<div class="lizos-term-line"><span class="lizos-term-ok">[VOL]</span> ${q?`${W}%`:"MUTE"}</div>`]);return}const v=Math.round(Gt()*100);m("tick"),i([E,`<div class="lizos-term-line"><span class="lizos-term-ok">[VOL]</span> ${v>0?`${v}%`:"MUTE"} · vol &lt;0-100|+|-|mute&gt;</div>`]);return}if(z==="+"||z==="up"){const v=$e(1);v>0&&m("tick"),i([E,`<div class="lizos-term-line"><span class="lizos-term-ok">[VOL]</span> ${Math.round(v*100)}%</div>`]);return}if(z==="-"||z==="down"){const v=$e(-1);v>0&&m("tick"),i([E,`<div class="lizos-term-line"><span class="lizos-term-ok">[VOL]</span> ${v>0?`${Math.round(v*100)}%`:"MUTE"}</div>`]);return}if(z==="mute"||z==="off"){Je(0),i([E,'<div class="lizos-term-line"><span class="lizos-term-ok">[VOL]</span> MUTE</div>']);return}if(z==="on"){ga(!0),m("toggle"),i([E,`<div class="lizos-term-line"><span class="lizos-term-ok">[VOL]</span> ${Math.round(Gt()*100)}%</div>`]);return}const S=Number(z);if(Number.isFinite(S)&&S>=0&&S<=100){const v=Je(S/100);v>0&&m("tick"),i([E,`<div class="lizos-term-line"><span class="lizos-term-ok">[VOL]</span> ${v>0?`${Math.round(v*100)}%`:"MUTE"}</div>`]);return}i([E,'<div class="lizos-term-line lizos-term-dim">usage: vol &lt;0-100|+|-|mute|on&gt;</div>']);return}if(p==="neofetch"){const S=document.documentElement.classList.contains("dark"),v=Math.round(Gt()*100),q=e.pet.getState(),W=e.stats.getState();i([E,`<div class="lizos-term-line"><span class="lizos-term-accent">█▀█</span> <span class="lizos-term-cmd">LIZ·OS v3.0</span> · ${S?"907X DARK":"TP-7 SILVER"}</div>`,`<div class="lizos-term-line"><span class="lizos-term-accent">█▄█</span> fx:${$s()} · vol:${v>0?`${v}%`:"MUTE"} · scan:${e.getScanlinesEnabled()?"ON":"OFF"}</div>`,`<div class="lizos-term-line lizos-term-dim">pet:L${q.level} ${q.mood} · stats:${W.source==="github"&&W.handle?`@${H(W.handle)}`:"LOCAL"} ${W.events}E · up:${A?.exposure.uptimeDays??914}d</div>`]),m("click");return}if(p==="help"||p==="?"){i([E,'<div class="lizos-term-line"><span class="lizos-term-cmd">ps top kill</span> &lt;pid|name&gt; · <span class="lizos-term-cmd">ls cd pwd cat echo rm</span></div>','<div class="lizos-term-line"><span class="lizos-term-cmd">stats</span> [act|stack|repos] · <span class="lizos-term-cmd">gh</span> [user|reset] · <span class="lizos-term-cmd">pet</span> [feed|ping|sleep]</div>','<div class="lizos-term-line"><span class="lizos-term-cmd">open play pause prev next vol fx theme reboot neofetch</span></div>','<div class="lizos-term-line lizos-term-dim">apps: archive stats arcade tetris mario sys home clear</div>']),m("tick");return}m("tick"),i([E,`<div class="lizos-term-line lizos-term-err">zsh: not found: ${H(p)} (try 'help')</div>`])},b=d=>{!l||F.length===0||(d==="up"?R=Math.max(0,R-1):R=Math.min(F.length,R+1),l.value=R<F.length&&F[R]||"",l.focus(),m("tick"))};return{id:"term",mount(d,w){pn(),e=w,t=d,d.className="lizos-app-view lizos-term",d.removeAttribute("style"),d.innerHTML=`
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
            aria-label="LIZ·OS terminal command input"
            placeholder="help / ps / stats / gh / ls"
          />
          <span class="lizos-term-cursor" aria-hidden="true"></span>
        </form>
      `,s=d.querySelector("[data-term-output]"),n=d.querySelector("[data-term-cwd]"),a=d.querySelector("[data-term-form]"),l=d.querySelector("[data-term-input]"),d.addEventListener("click",()=>{window.getSelection()?.toString()||l?.focus()},{signal:w.signal}),a?.addEventListener("submit",c=>{if(c.preventDefault(),!l)return;const p=l.value;l.value="",U(.95,"latch"),N(p)},{signal:w.signal}),l?.addEventListener("keydown",c=>{if(c.key==="Escape"){c.preventDefault(),c.stopPropagation(),l?.blur(),e?.focusChassis(),m("tick"),e?.goBack();return}if(c.key==="Tab"){c.preventDefault(),c.stopPropagation(),L();return}if(c.key==="ArrowRight"&&l&&l.selectionStart===l.value.length&&l.selectionEnd===l.value.length){c.preventDefault(),c.stopPropagation(),L();return}if(c.key==="ArrowUp"){c.preventDefault(),c.stopPropagation(),b("up");return}if(c.key==="ArrowDown"){c.preventDefault(),c.stopPropagation(),b("down");return}c.stopPropagation()},{signal:w.signal}),D=w.bus.on("term:exec",({cmd:c})=>{!e||!s||(e.getActiveApp()!=="term"&&e.openApp("term",{pushHistory:!0}),N(c))}),T(!1)},onActivate(d){if(u=!0,e&&(e.setModeLabel("TERM"),e.setDockHint("↑↓ HIST · →/TAB COMP · BACK"),e.setSoftAction('<span class="text-[#E05320]">●</span> RUN')),d){const w=x(d);w?_(w):N(d)}window.requestAnimationFrame(()=>{u&&!e?.signal.aborted&&l?.focus()})},onDeactivate(){u=!1,j(),l?.blur()},onDpad(d){return d==="up"||d==="down"?(b(d),!0):d==="right"?(L(),!0):(d==="left"&&l?.blur(),!1)},onConfirm(){if(!l)return!1;const d=l.value.trim()||"neofetch";return l.value="",U(.95,"latch"),N(d),!0},onBack(){return l?.blur(),!1},getOsd(d){return d==="up"||d==="down"?"NAV ↑↓ · 浏览历史命令":d==="right"?"NAV → · 自动补全命令/路径":d==="exec"?"ENT · 执行当前终端命令":d==="left"||d==="return"?"BACK · 退出终端并返回":d==="focus-term"?"TERM · 返回上一模块":null},getBadgeText(){return"ZSH"},destroy(){u=!1,j(),D?.(),D=null,t&&(t.innerHTML=""),t=null,s=null,n=null,a=null,l=null,e=null}}}const ta="lizos-vfs-v2",Qe="lizos-hi-tetris",ts="lizos-hi-mario",fn=["archive","lab","arcade","notes","sys"],Ns=new Set(["/lab","/arcade","/notes"]),hn=new Set(["/sys/pet.json","/sys/stats.json"]),gn={source:"local",handle:null,lens:"activity",events:1842,streak:44,activeDays:268,uptimeDays:914,publicRepos:4,totalStars:0,followers:0,recentCommits:0,languages:[{name:"TS",pct:48},{name:"RS",pct:22},{name:"MDX",pct:20},{name:"SH",pct:10}],repos:[],updatedAt:0},Kt={name:"UNIT-07",level:1,xp:0,xpMax:100,energy:82,mood:"IDLE",sleeping:!1,feedCount:0,lastAction:"BOOT"},mn=["LIZ·OS v3.0 VIRTUAL FILE SYSTEM","================================","/archive/             RO  Site frames, essays, field & exposure","/sys/stats.json       RW  Live code stats & GitHub telemetry snapshot","/arcade/scores.json   RW  High-score registry (tetris/mario)","/notes/               RW  User scratch notes","/sys/pet.json         RW  UNIT-07 persistent companion state","/sys/*                RO  Live hardware nodes (info/volume/theme/fx/uptime)","","TIP: Use ls, cd, cat, write, rm, ps, kill, stats, gh, reboot in TERM."].join(`
`);function Ie(e){if(typeof window>"u")return 0;try{const t=window.localStorage.getItem(e),s=Number(t);return Number.isFinite(s)&&s>0?Math.floor(s):0}catch{return 0}}function Is(e,t){if(!(typeof window>"u"))try{const s=Math.max(0,Math.floor(Number.isFinite(t)?t:0));window.localStorage.setItem(e,String(s))}catch{}}function yn(e){const t=Math.max(0,Math.floor(e)),s=Math.floor(t/3600),n=Math.floor(t%3600/60),a=t%60;return s>0?`${String(s).padStart(2,"0")}:${String(n).padStart(2,"0")}:${String(a).padStart(2,"0")}`:`${String(n).padStart(2,"0")}:${String(a).padStart(2,"0")}`}function Ut(e){let t=e.trim();if(!t||t==="~"||t==="/home/liz07")return"/";t.startsWith("~/")&&(t=`/${t.slice(2)}`),t.startsWith("/home/liz07/")&&(t=`/${t.slice(12)}`),t.startsWith("/")||(t=`/${t}`);const s=t.split("/"),n=[];for(const a of s)!a||a==="."||(a===".."?n.pop():n.push(a));return`/${n.join("/")}`}function Hs(e){const t=e.lastIndexOf("/");return t<=0?"/":e.slice(0,t)}function Ae(e){if(e==="/")return"/";const t=e.lastIndexOf("/");return t>=0?e.slice(t+1):e}function Os(e,t){return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g,"-").replace(/^-+|-+$/g,"")||t}function vn(e){const t=new Set(["/archive","/archive/selected","/archive/writing","/archive/field"]),s=new Map;(e?.frames&&e.frames.length>0?e.frames:e?[{code:e.selectedCode,title:e.selectedTitle,summary:e.selectedSummary,meta:e.selectedMeta,url:e.selectedUrl,kind:"6×6 FRAME"}]:[]).forEach((h,F)=>{const R=`/archive/selected/${Os(h.code,`f0${F+1}`)}.txt`;s.set(R,[`CODE: ${h.code}`,`KIND: ${h.kind}`,`TITLE: ${h.title}`,`META: ${h.meta}`,`URL: ${h.url}`,"",h.summary].join(`
`))}),(e?.essays??[]).forEach((h,F)=>{const R=`/archive/writing/${Os(h.code,`e0${F+1}`)}.txt`;s.set(R,[`CODE: ${h.code}`,`TITLE: ${h.title}`,`META: ${h.meta}`,`URL: ${h.url}`,...h.summary?["",h.summary]:[]].join(`
`))}),s.set("/archive/field/daily.txt",[`CODE: ${e?.dailyCode??"D01"}`,`DATE: ${e?.dailyFullDate??e?.dailyDate??"--"}`,`MOOD: ${e?.dailyMood??"CALM"}`,`TITLE: ${e?.dailyTitle??"Field Log"}`].join(`
`));const l=e?.labs&&e.labs.length>0?e.labs.map(h=>`[${h.code}] ${h.title}
${h.meta} · ${h.url}
${h.summary}`).join(`

`):"No lab entries mounted.";s.set("/archive/field/labs.txt",l);const u=e?.projects&&e.projects.length>0?e.projects.map(h=>`[${h.vol} · ${h.status}] ${h.title}
${h.tagline}
URL: ${h.url}`).join(`

`):`[${e?.projectVol??"VOL.01"} · ${e?.projectStatus??"ACTIVE"}] ${e?.projectTitle??"Project"}`;return s.set("/archive/field/projects.txt",u),s.set("/archive/exposure.json",JSON.stringify({coords:e?.coords??"31.23°N 121.47°E",focus:e?.focus??"OPTICS / DESIGN",...e?.exposure??{events:0,streak:0,activeDays:0,uptimeDays:913,records:0}},null,2)),{dirs:t,files:s}}function bn(){const e=Date.now(),t=new Map;return t.set("/sys/stats.json",{content:JSON.stringify(gn,null,2),mtime:e}),t.set("/sys/pet.json",{content:JSON.stringify(Kt,null,2),mtime:e}),t.set("/notes/readme.txt",{content:mn,mtime:e}),t.set("/arcade/scores.json",{content:JSON.stringify({tetris:Ie(Qe),mario:Ie(ts)},null,2),mtime:e}),t}function wn(){const e=bn();if(typeof window>"u")return{files:e,seeded:!1};try{const t=window.localStorage.getItem(ta);if(!t)return{files:e,seeded:!0};const s=JSON.parse(t);if(s&&s.version===2&&s.files&&typeof s.files=="object"){const n=new Map;for(const[l,u]of Object.entries(s.files)){const h=Ut(l);u&&typeof u.content=="string"&&n.set(h,{content:u.content,mtime:typeof u.mtime=="number"?u.mtime:Date.now()})}let a=!1;for(const l of["/sys/stats.json","/sys/pet.json","/arcade/scores.json"])if(!n.has(l)){const u=e.get(l);u&&(n.set(l,u),a=!0)}return{files:n,seeded:a}}}catch{}return{files:e,seeded:!0}}function Sn(e,t={}){const s=t.getBootTimeMs?.()??Date.now(),n=vn(e),{files:a,seeded:l}=wn(),u=new Set,h=()=>{if(!(typeof window>"u"))try{const b={};a.forEach((w,c)=>{b[c]=w});const d={version:2,files:b};window.localStorage.setItem(ta,JSON.stringify(d))}catch{}};l&&h();const F=b=>{u.forEach(d=>{try{d(b)}catch{}})},R=()=>{const b=a.get("/arcade/scores.json");let d=Ie(Qe),w=Ie(ts);if(b)try{const p=JSON.parse(b.content);typeof p.tetris=="number"&&Number.isFinite(p.tetris)&&(d=Math.max(d,Math.floor(p.tetris))),typeof p.mario=="number"&&Number.isFinite(p.mario)&&(w=Math.max(w,Math.floor(p.mario)))}catch{}const c=JSON.stringify({tetris:d,mario:w},null,2);return(!b||b.content!==c)&&(a.set("/arcade/scores.json",{content:c,mtime:Date.now()}),h()),c},O=b=>{try{const d=JSON.parse(b);typeof d.tetris=="number"&&Number.isFinite(d.tetris)&&Is(Qe,d.tetris),typeof d.mario=="number"&&Number.isFinite(d.mario)&&Is(ts,d.mario)}catch{}},y=b=>{const d=t.getVolume?t.getVolume():Gt(),w=Math.round(d*100),c=t.getTheme?.()??(typeof document<"u"&&document.documentElement.classList.contains("dark")?"907X DARK":"TP-7 SILVER"),p=t.getFx?.()??te(),M=Pt.find(E=>E.id===p||E.label===p)?.label??p.toUpperCase(),o=t.getUptimeDays?.()??e?.exposure.uptimeDays??913,z=Math.max(0,Math.floor((Date.now()-s)/1e3));switch(b){case"/sys/info":return["OS: LIZ·OS v2.0 (MICROKERNEL)","HOST: LIZ.07 CNC HANDHELD",`CHASSIS: ${c}`,`COORDS: ${e?.coords??"31.23°N 121.47°E"}`,`FOCUS: ${e?.focus??"OPTICS / DESIGN"}`].join(`
`);case"/sys/volume":return w>0?`${w}% (ON)`:"0% (MUTE)";case"/sys/theme":return c;case"/sys/fx":return M;case"/sys/uptime":return`SITE ${o}D · SESSION ${yn(z)}`;default:return null}},D=["/sys/info","/sys/volume","/sys/theme","/sys/fx","/sys/uptime"],j=b=>{if(hn.has(b))return!0;for(const d of Ns)if(b.startsWith(`${d}/`))return!0;return!1},_=b=>{if(b==="/"||b==="/sys"||Ns.has(b)||n.dirs.has(b))return!0;if(j(b)&&!a.has(b)){const d=`${b}/`;for(const w of a.keys())if(w.startsWith(d))return!0}return!1},i=(b,d)=>{const w=d.trim();if(!w)return Ut(b||"/");if(w==="~"||w.startsWith("~/")||w.startsWith("/"))return Ut(w);const c=Ut(b||"/");return Ut(c==="/"?`/${w}`:`${c}/${w}`)},T=b=>{const d=Ut(b);return d==="/arcade/scores.json"?R():n.files.has(d)?n.files.get(d)??null:a.has(d)?a.get(d)?.content??null:d.startsWith("/sys/")?y(d):null},x=b=>{const d=Ut(b);if(_(d)){const w=d==="/"||d==="/sys"||d.startsWith("/archive");return{name:Ae(d),path:d,kind:"dir",readonly:w,size:0}}if(n.files.has(d)){const w=n.files.get(d)??"";return{name:Ae(d),path:d,kind:"file",readonly:!0,size:w.length,mime:d.endsWith(".json")?"application/json":"text/plain"}}if(a.has(d)){const w=d==="/arcade/scores.json"?R():a.get(d).content,c=a.get(d);return{name:Ae(d),path:d,kind:"file",readonly:!1,size:w.length,mime:d.endsWith(".json")?"application/json":"text/plain",mtime:c.mtime}}if(d.startsWith("/sys/")){const w=y(d);return w===null?null:{name:Ae(d),path:d,kind:"file",readonly:!0,size:w.length,mime:"text/plain"}}return null},C=b=>{const d=Ut(b);if(d==="/")return fn.map(M=>x(`/${M}`)).filter(Boolean);const w=x(d);if(!w)return[];if(w.kind==="file")return[w];const c=new Map,p=M=>{if(c.has(M))return;const o=x(M);o&&c.set(M,o)};if(d==="/sys")D.forEach(p),a.has("/sys/stats.json")&&p("/sys/stats.json"),a.has("/sys/pet.json")&&p("/sys/pet.json");else if(d.startsWith("/archive")){for(const M of n.dirs)Hs(M)===d&&p(M);for(const M of n.files.keys())Hs(M)===d&&p(M)}else{const M=`${d}/`;for(const o of a.keys()){if(!o.startsWith(M))continue;const z=o.slice(M.length),E=z.indexOf("/"),A=E>=0?`${d}/${z.slice(0,E)}`:o;p(A)}}return[...c.values()].sort((M,o)=>M.kind!==o.kind?M.kind==="dir"?-1:1:M.name.localeCompare(o.name))},r=(b,d)=>{const w=Ut(b);return!j(w)||_(w)?!1:(a.set(w,{content:d,mtime:Date.now()}),w==="/arcade/scores.json"&&O(d),h(),F(w),!0)};return{resolve:i,stat:x,ls:C,read:T,write:r,append:(b,d)=>{const w=Ut(b);if(!j(w)||_(w))return!1;const c=a.get(w)?.content??"",p=c?`${c.endsWith(`
`)?c:`${c}
`}${d}`:d;return r(w,p)},rm:b=>{const d=Ut(b);return!j(d)||!a.has(d)?!1:(a.delete(d),h(),F(d),!0)},subscribe:b=>(u.add(b),()=>{u.delete(b)})}}const Ps="/sys/pet.json",En=new Set(["IDLE","HAPPY","GROOVE","SLEEP","FOCUSED"]),xn=2e4,kn=3e3;function Bs(e){return 100+Math.max(0,e-1)*50}function qs(e){return Number.isFinite(e)?Math.min(100,Math.max(0,Math.round(e))):82}function zn(e,t,s){let n={name:Kt.name,level:Kt.level,xp:Kt.xp,xpMax:Kt.xpMax,energy:Kt.energy,mood:Kt.mood,sleeping:Kt.sleeping,feedCount:Kt.feedCount,lastAction:Kt.lastAction};const a=e.read(Ps);if(a)try{const r=JSON.parse(a),L=typeof r.level=="number"&&Number.isFinite(r.level)&&r.level>=1?Math.floor(r.level):1,k=typeof r.xpMax=="number"&&Number.isFinite(r.xpMax)&&r.xpMax>=50?Math.floor(r.xpMax):Bs(L),N=typeof r.xp=="number"&&Number.isFinite(r.xp)&&r.xp>=0?Math.floor(r.xp)%k:0,b=!!r.sleeping,d=b?"SLEEP":r.mood&&En.has(r.mood)?r.mood:"IDLE";n={name:typeof r.name=="string"&&r.name.trim()?r.name.trim():"UNIT-07",level:L,xp:N,xpMax:k,energy:typeof r.energy=="number"?qs(r.energy):82,mood:d,sleeping:b,feedCount:typeof r.feedCount=="number"&&Number.isFinite(r.feedCount)?Math.max(0,Math.floor(r.feedCount)):0,lastAction:typeof r.lastAction=="string"&&r.lastAction.trim()?r.lastAction.trim():"BOOT"}}catch{}let l=!1,u=null,h=null;const F=new Set,R=()=>{u!==null&&(window.clearTimeout(u),u=null)},O=()=>({...n}),y=()=>{e.write(Ps,JSON.stringify(n,null,2));const r=O();t.emit("pet:state",r),F.forEach(L=>{try{L(r)}catch{}})},D=()=>{typeof window>"u"||l||(R(),u=window.setTimeout(()=>{u=null,!(l||n.sleeping)&&n.mood!=="IDLE"&&(n.mood="IDLE",y())},kn))},j=(r,L="XP")=>{if(l)return O();const k=Math.max(0,Math.floor(Number.isFinite(r)?r:0));n.xp+=k;let N=!1;for(;n.xp>=n.xpMax;)n.xp-=n.xpMax,n.level+=1,n.xpMax=Bs(n.level),N=!0;return n.lastAction=L,y(),N&&t.toast(`UNIT-07 LVL ${n.level}`,"accent"),O()},_=()=>l?O():(n.sleeping=!1,n.energy=qs(n.energy+22),n.feedCount+=1,n.mood="HAPPY",D(),j(15,"FEED")),i=()=>l?O():(n.sleeping=!1,n.mood="HAPPY",D(),j(10,"PING")),T=()=>(l||(R(),n.sleeping=!n.sleeping,n.mood=n.sleeping?"SLEEP":"IDLE",n.lastAction=n.sleeping?"SLEEP":"WAKE",y()),O()),x=t.on("term:cmd",()=>{l||(n.sleeping||(n.mood="FOCUSED",D()),j(5,"TERM"))}),C=t.on("arcade:score",r=>{if(l)return;const L=r&&typeof r.points=="number"&&Number.isFinite(r.points)?r.points:0,k=Math.max(5,Math.floor(L/10));n.sleeping||(n.mood="GROOVE",D()),j(k,"ARCADE")});return typeof window<"u"&&(h=window.setInterval(()=>{if(l)return;const r=n.energy;n.sleeping?n.energy=Math.min(100,n.energy+2):n.energy=Math.max(10,n.energy-1),n.energy!==r&&y()},xn)),{getState:O,feed:_,ping:i,toggleSleep:T,addXp:j,subscribe(r){return l?()=>{}:(F.add(r),r(O()),()=>{F.delete(r)})},destroy(){l||(l=!0,R(),h!==null&&(window.clearInterval(h),h=null),x(),C(),F.clear())}}}const Mn="/sys/stats.json",ge="lizos-gh-user",es="lizos-gh-cache-v1",Tn=900*1e3,An=6e3,Cn=/^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/,me=["activity","languages","repos"],ss=[{name:"TS",pct:48},{name:"RS",pct:22},{name:"MDX",pct:20},{name:"SH",pct:10}],Ln=[118,134,152,128,166,149,138,174,162,189,214,198],Ve=[{name:"LIZ.07 // WEB",desc:"TP-7 × 907X modular console & archive",lang:"TS",stars:0,url:"/projects",status:"ACTIVE"},{name:"LIZ·OS KERNEL",desc:"Deterministic VFS, bus & OLED apps",lang:"TS",stars:0,url:"/lab",status:"CORE"},{name:"AUDIO SYNTH",desc:"Zero-beep physical foley engine",lang:"TS",stars:0,url:"/lab",status:"ONLINE"},{name:"SIGNAL TOKENS",desc:"Anodized silver & matte obsidian CSS",lang:"MDX",stars:0,url:"/writing",status:"SPEC"}];function Fe(e){if(!e)return"";let t=e.trim();return t=t.replace(/^https?:\/\/(?:www\.)?github\.com\//i,""),t=t.replace(/^@+/,""),t=t.split(/[/?#]/)[0]?.trim()??"",t}function as(e){return Cn.test(e)}function ns(e){const t=e.trim();if(!t)return"CODE";const s=t.toUpperCase(),n={TYPESCRIPT:"TS",JAVASCRIPT:"JS",RUST:"RS",PYTHON:"PY",SHELL:"SH",BASH:"SH",ZSH:"SH","MDX / CSS":"MDX",MARKDOWN:"MD",ASTRO:"ASTRO",GO:"GO",GOLANG:"GO","C++":"CPP","C#":"CS",SVELTE:"SVELTE",HTML:"HTML",CSS:"CSS",SCSS:"SCSS",VUE:"VUE",LUA:"LUA",ZIG:"ZIG",SWIFT:"SWIFT",KOTLIN:"KT"};return n[s]?n[s]:s.length>6?s.slice(0,6):s}function Fn(e=24){const t=[],s=[{center:4.5,width:2.4,amp:.52},{center:12,width:2.6,amp:.56},{center:19.5,width:3.1,amp:.72}];for(let n=0;n<e;n++){let a=0;for(const h of s){const F=(n-h.center)/h.width;a+=h.amp*Math.exp(-.5*F*F)}const l=.24+.12*Math.sin(n/e*Math.PI*2-.5),u=[];for(let h=0;h<7;h++){const R=h===0||h===6?-.2:h===2||h===3?.08:.02,O=.12*Math.sin(n*.85+h*1.1)+.08*Math.cos(n*1.35-h*.9),y=l+a+R+O;y<.36?u.push(0):y<.54?u.push(1):y<.72?u.push(2):y<.88?u.push(3):u.push(4)}t.push(u)}return t}function ea(e){if(!Array.isArray(e)||e.length===0)return Fn(24);const s=e.slice(-24).map(n=>{if(!Array.isArray(n))return[0,0,0,0,0,0,0];const a=[];for(let l=0;l<7;l++){const u=Number(n[l]??0);a.push(Number.isFinite(u)?Math.max(0,Math.min(4,Math.round(u))):0)}return a});for(;s.length<24;)s.unshift([0,0,0,0,0,0,0]);return s}function sa(e){return!Array.isArray(e)||e.length<12?[...Ln]:e.slice(-12).map(t=>{const s=Number(t);return Number.isFinite(s)&&s>=0?Math.round(s):0})}function aa(e){if(!Array.isArray(e)||e.length===0)return ss.map(s=>({...s}));const t=e.filter(s=>s&&typeof s.name=="string"&&Number.isFinite(s.pct)&&s.pct>0).slice(0,4).map(s=>({name:ns(s.name),pct:Math.max(1,Math.round(s.pct))}));return t.length===0?ss.map(s=>({...s})):t}function na(e){const t=e?.projects??[];if(t.length===0)return Ve.map(n=>({...n}));const s=t.slice(0,4).map((n,a)=>({name:n.title,desc:n.tagline||n.vol,lang:a===0?"TS":a===1?"RS":"MDX",stars:0,url:n.url||"/projects",status:n.status||"ACTIVE"}));for(;s.length<4&&Ve[s.length];)s.push({...Ve[s.length]});return s}function Ce(e,t="activity"){const s=e?.exposure,n=Fe(s?.githubHandle),a=as(n)?n:"",l=na(e);return{source:"local",syncing:!1,error:null,handle:a,lens:t,events:typeof s?.events=="number"&&s.events>0?Math.round(s.events):1842,streak:typeof s?.streak=="number"&&s.streak>0?Math.round(s.streak):44,activeDays:typeof s?.activeDays=="number"&&s.activeDays>0?Math.round(s.activeDays):268,uptimeDays:typeof s?.uptimeDays=="number"&&s.uptimeDays>0?Math.round(s.uptimeDays):914,publicRepos:l.length,totalStars:0,followers:0,recentCommits:0,languages:aa(s?.languages),monthlyActivity:sa(s?.monthlyActivity),recentWeeks:ea(s?.recentWeeks),repos:l,updatedAt:Date.now()}}function is(e){if(typeof window>"u")return null;try{return window.localStorage.getItem(e)}catch{return null}}function _e(e,t){if(!(typeof window>"u"))try{window.localStorage.setItem(e,t)}catch{}}function Us(e){if(!(typeof window>"u"))try{window.localStorage.removeItem(e)}catch{}}function Gs(e){if(!e)return null;const t=is(es);if(!t)return null;try{const s=JSON.parse(t);if(s&&typeof s.handle=="string"&&s.handle.toLowerCase()===e.toLowerCase()&&typeof s.updatedAt=="number"&&Date.now()-s.updatedAt<Tn&&Array.isArray(s.repos)&&Array.isArray(s.languages))return{handle:s.handle,updatedAt:s.updatedAt,publicRepos:Number(s.publicRepos)||0,totalStars:Number(s.totalStars)||0,followers:Number(s.followers)||0,recentCommits:Number(s.recentCommits)||0,events:Number(s.events)||0,languages:aa(s.languages),monthlyActivity:sa(s.monthlyActivity),recentWeeks:ea(s.recentWeeks),repos:s.repos.slice(0,4)}}catch{}return null}function Rn(e,t,s,n){const a=t.login?.trim()||e,l=Math.max(0,Math.round(Number(t.public_repos)||s.length||0)),u=Math.max(0,Math.round(Number(t.followers)||0));let h=0;const F=new Map;for(const L of s){const k=Math.max(0,Math.round(Number(L.stargazers_count)||0));if(h+=k,typeof L.language=="string"&&L.language.trim()){const N=ns(L.language);F.set(N,(F.get(N)??0)+(L.fork?1:2))}}let R;if(F.size===0)R=ss.map(L=>({...L}));else{const L=[...F.entries()].sort((b,d)=>d[1]-b[1]).slice(0,4),k=L.reduce((b,[,d])=>b+d,0)||1;R=L.map(([b,d])=>({name:b,pct:Math.max(1,Math.round(d/k*100))}));const N=R.reduce((b,d)=>b+d.pct,0);R[0]&&N!==100&&(R[0].pct=Math.max(1,R[0].pct+(100-N)))}const O=[...s].sort((L,k)=>{const N=(Number(k.stargazers_count)||0)-(Number(L.stargazers_count)||0);return N!==0?N:String(k.pushed_at||"").localeCompare(String(L.pushed_at||""))}).slice(0,4).map(L=>({name:L.name||"repo",desc:(L.description||"GitHub repository").trim(),lang:L.language?ns(L.language):"CODE",stars:Math.max(0,Math.round(Number(L.stargazers_count)||0)),url:L.html_url||`https://github.com/${encodeURIComponent(a)}`}));let y=0;const D=Date.now(),j=864e5,_=Array.from({length:24},()=>[0,0,0,0,0,0,0]),i=new Array(12).fill(0),T=new Date(D),x=T.getUTCFullYear(),C=T.getUTCMonth();for(const L of n){let k=1;if(L.type==="PushEvent"){const N=typeof L.payload?.size=="number"&&L.payload.size>0?L.payload.size:Array.isArray(L.payload?.commits)?L.payload.commits.length:1;y+=Math.max(1,Math.round(N)),k=Math.min(4,Math.max(1,Math.ceil(N/2)))}if(L.created_at){const N=Date.parse(L.created_at);if(Number.isFinite(N)){const b=Math.max(0,Math.floor((D-N)/j));if(b<168){const p=23-Math.floor(b/7),M=new Date(N).getUTCDay(),o=_[p];o&&o[M]!==void 0&&(o[M]=Math.min(4,o[M]+k))}const d=new Date(N),w=(x-d.getUTCFullYear())*12+(C-d.getUTCMonth());w>=0&&w<12&&(i[11-w]+=k)}}}for(const L of s){if(!L.pushed_at)continue;const k=Date.parse(L.pushed_at);if(!Number.isFinite(k))continue;const N=new Date(k),b=(x-N.getUTCFullYear())*12+(C-N.getUTCMonth());b>=0&&b<12&&(i[11-b]+=2)}const r=Math.max(n.length,y+n.length);return{handle:a,updatedAt:D,publicRepos:l,totalStars:h,followers:u,recentCommits:y,events:r,languages:R,monthlyActivity:i,recentWeeks:_,repos:O}}function js(e){return{...e,languages:e.languages.map(t=>({...t})),monthlyActivity:[...e.monthlyActivity],recentWeeks:e.recentWeeks.map(t=>[...t]),repos:e.repos.map(t=>({...t}))}}function $n(e,t,s,n){let a=Ce(s,"activity"),l=!1,u=null,h=0;const F=new Set,R=is(ge),O=Fe(R??void 0);if(as(O)){a.handle=O;const r=Gs(O);r&&(a={...a,source:"github",syncing:!1,error:null,handle:r.handle,events:r.events,publicRepos:r.publicRepos,totalStars:r.totalStars,followers:r.followers,recentCommits:r.recentCommits,languages:r.languages,monthlyActivity:r.monthlyActivity,recentWeeks:r.recentWeeks,repos:r.repos.length>0?r.repos:a.repos,updatedAt:r.updatedAt})}const y=()=>{if(l)return;const r={source:a.source,handle:a.handle||null,lens:a.lens,events:a.events,streak:a.streak,activeDays:a.activeDays,uptimeDays:a.uptimeDays,publicRepos:a.publicRepos,totalStars:a.totalStars,followers:a.followers,recentCommits:a.recentCommits,languages:a.languages,repos:a.repos,updatedAt:a.updatedAt};e.write(Mn,JSON.stringify(r,null,2))},D=()=>{if(l)return;y();const r=js(a);t.emit("stats:state",r),F.forEach(L=>{try{L(r)}catch{}})};y();const j=()=>js(a),_=r=>{l||!me.includes(r)||a.lens===r||(a.lens=r,D())},i=r=>{if(l)return a.lens;const L=me.indexOf(a.lens),k=L>=0?L:0,N=r>=0?1:-1,b=me[(k+N+me.length)%me.length]??"activity";return b!==a.lens&&(a.lens=b,D()),a.lens},T=()=>{l||(h+=1,u?.abort(),u=null,Us(ge),Us(es),a=Ce(s,a.lens),a.handle="",D())},x=r=>{a={...a,source:"github",syncing:!1,error:null,handle:r.handle,events:r.events,publicRepos:r.publicRepos,totalStars:r.totalStars,followers:r.followers,recentCommits:r.recentCommits,languages:r.languages,monthlyActivity:r.monthlyActivity,recentWeeks:r.recentWeeks,repos:r.repos.length>0?r.repos:na(s),updatedAt:r.updatedAt}};return{getState:j,setLens:_,cycleLens:i,syncGithub:async r=>{if(l)return j();const L=Fe(r!==void 0?r:a.handle||is(ge)||s?.exposure.githubHandle);if(!as(L))return a.syncing=!1,a.error=r!==void 0?"INVALID HANDLE":"NO HANDLE",D(),t.toast(r!==void 0?"GH: INVALID HANDLE":"SET GH: gh <user>","info"),j();const k=Gs(L);if(k)return _e(ge,k.handle),x(k),D(),t.toast(`GH @${k.handle} (CACHED)`,"accent"),j();h+=1;const N=h;u?.abort();const b=new AbortController;u=b;let d=null;typeof window<"u"&&(d=window.setTimeout(()=>{b.abort()},An)),a.syncing=!0,a.error=null,D();try{const w=encodeURIComponent(L),c={Accept:"application/vnd.github+json"},[p,M,o]=await Promise.all([fetch(`https://api.github.com/users/${w}`,{headers:c,signal:b.signal}),fetch(`https://api.github.com/users/${w}/repos?sort=updated&per_page=12`,{headers:c,signal:b.signal}),fetch(`https://api.github.com/users/${w}/events/public?per_page=30`,{headers:c,signal:b.signal})]);if(l||N!==h)return j();if(!p.ok){const v=p.status===404?"GH 404 NOT FOUND":p.status===403?"GH RATE LIMIT":`GH HTTP ${p.status}`;return a={...Ce(s,a.lens),handle:L,syncing:!1,error:v},D(),t.toast(v,"info"),j()}const z=await p.json(),E=M.ok?await M.json():[],A=o.ok?await o.json():[];if(l||N!==h)return j();const S=Rn(L,z,Array.isArray(E)?E:[],Array.isArray(A)?A:[]);return _e(ge,S.handle),_e(es,JSON.stringify(S)),x(S),D(),t.toast(`GH @${S.handle} SYNCED`,"accent"),j()}catch{return l||N!==h||(a={...Ce(s,a.lens),handle:L,syncing:!1,error:"OFFLINE · LOCAL"},D(),t.toast("GH OFFLINE · LOCAL","info")),j()}finally{d!==null&&typeof window<"u"&&window.clearTimeout(d),u===b&&(u=null)}},resetLocal:T,subscribe(r){return l?()=>{}:(F.add(r),r(j()),()=>{F.delete(r)})},destroy(){l||(l=!0,h+=1,u?.abort(),u=null,F.clear())}}}const Dn=1400;function Nn(){const e=new Map,t=new Set;let s=null,n=0,a=null,l=!1;const u=()=>{a!==null&&(window.clearTimeout(a),a=null)},h=()=>{t.forEach(i=>{try{i(s)}catch{}})},F=()=>{u(),s!==null&&(s=null,h())};function R(i,T){if(l)return()=>{};let x=e.get(i);x||(x=new Set,e.set(i,x));const C=T;return x.add(C),()=>{const r=e.get(i);r&&(r.delete(C),r.size===0&&e.delete(i))}}function O(i,T){if(l)return;const x=e.get(i);!x||x.size===0||[...x].forEach(C=>{try{C(T)}catch{}})}function y(i,T="info",x=Dn){if(l)return;const C=i.trim();if(!C)return;u(),n+=1;const r=Math.max(400,Math.min(8e3,x));if(s={id:n,message:C,tone:T,durationMs:r},h(),typeof window<"u"){const L=n;a=window.setTimeout(()=>{a=null,!l&&s?.id===L&&(s=null,h())},r)}}function D(){return s}function j(i){return l?()=>{}:(t.add(i),i(s),()=>{t.delete(i)})}function _(){l||(l=!0,u(),s=null,e.clear(),t.clear())}return{on:R,emit:O,toast:y,clearToast:F,getToast:D,subscribeToast:j,destroy:_}}function In(e){let t=e.initialApp??"home";const s=new Map,n=new Set;let a=e.stats.getState(),l=e.pet.getState();const u=()=>{const i=e.getTapeState(),T=a.syncing||a.source==="github"?"RUNNING":"IDLE",x=a.syncing?"SYNCING GH":a.source==="github"&&a.handle?`@${a.handle} ${a.publicRepos}R`:`LOCAL ${a.events}E`;return[{pid:1,name:"init",kind:"daemon",state:"RUNNING",detail:"LIZ·OS v3.0",killable:!1},{pid:2,name:"tape-audio",kind:"daemon",state:i.playing?"RUNNING":"IDLE",detail:`${i.track.code} ${i.playing?"PLAY":"IDLE"}`,killable:!0},{pid:3,name:"stats-daemon",kind:"daemon",state:T,detail:x,killable:!0},{pid:4,name:"pet-daemon",kind:"daemon",state:"RUNNING",detail:`L${l.level} ${l.mood}`,killable:!0},{pid:5,name:`fg-${t}`,kind:"app",state:"RUNNING",detail:t.toUpperCase(),killable:!1}]},h=()=>{const i=u();n.forEach(T=>{try{T(i)}catch{}})},F=e.stats.subscribe(i=>{a=i,h()}),R=e.pet.subscribe(i=>{l=i,h()}),O=e.subscribeTape?e.subscribeTape(()=>h()):null,y=i=>String(i).trim().toLowerCase(),D=i=>{const T=y(i);if(!T)return null;if(/^\d+$/.test(T)){const x=Number(T);return x>=1&&x<=5?x:null}return T==="init"?1:T==="tape-audio"||T==="tape"?2:T==="stats-daemon"||T==="stats"||T==="gh"?3:T==="pet-daemon"||T==="pet"||T==="unit-07"?4:T===`fg-${t}`||T==="fg"?5:null};return{list:u,setForeground(i){t!==i&&(t=i,h())},registerKillHandler:(i,T)=>{const x=D(i),C=x!==null?`pid:${x}`:`name:${y(i)}`;return s.set(C,T),()=>{s.get(C)===T&&s.delete(C)}},kill:i=>{const T=D(i),x=u(),C=T!==null?x.find(k=>k.pid===T):void 0;if(!C)return{ok:!1,msg:`ESRCH: no process matching '${String(i)}'`};if(!C.killable)return{ok:!1,msg:`EPERM: PID ${C.pid} (${C.name}) protected`};const r=s.get(`pid:${C.pid}`)??s.get(`name:${C.name.toLowerCase()}`);return r?r()===!1?{ok:!1,msg:`SIGKILL aborted for ${C.name}`}:(h(),{ok:!0,msg:`KILLED PID ${C.pid} (${C.name})`}):{ok:!1,msg:`ENOSYS: no handler for PID ${C.pid} (${C.name})`}},subscribe(i){return n.add(i),i(u()),()=>{n.delete(i)}},notify:h,destroy(){F(),R(),O?.(),s.clear(),n.clear()}}}const Ys="lizos-boot-css",ia="lizos-boot-played";function Hn(){if(typeof document>"u"||document.getElementById(Ys))return;const e=document.createElement("style");e.id=Ys,e.textContent=`
    .lizos-boot-overlay {
      position: absolute;
      inset: 0;
      z-index: 40;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 16px 14px;
      background: #07080A;
      color: #F5F7FA;
      font-family: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
      font-variant-numeric: tabular-nums;
      cursor: pointer;
      user-select: none;
      opacity: 1;
      transition: opacity 280ms cubic-bezier(0.22, 1, 0.36, 1), transform 280ms cubic-bezier(0.22, 1, 0.36, 1);
    }
    .lizos-boot-overlay[hidden] {
      display: none !important;
    }
    .lizos-boot-overlay[data-stage="exit"] {
      opacity: 0;
      transform: scale(1.02);
      pointer-events: none;
    }
    .lizos-boot-beam {
      position: absolute;
      left: 12%;
      right: 12%;
      top: 50%;
      height: 1px;
      background: linear-gradient(90deg, transparent 0%, #F5F7FA 25%, #E05320 50%, #F5F7FA 75%, transparent 100%);
      transform: translateY(-50%) scaleX(0);
      opacity: 0.9;
      transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease;
    }
    .lizos-boot-overlay[data-stage="beam"] .lizos-boot-beam {
      transform: translateY(-50%) scaleX(1);
    }
    .lizos-boot-overlay[data-stage="mount"] .lizos-boot-beam,
    .lizos-boot-overlay[data-stage="exit"] .lizos-boot-beam {
      transform: translateY(-50%) scaleX(1);
      opacity: 0;
    }
    .lizos-boot-frame {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 10px;
      width: 100%;
      max-width: 196px;
      padding: 14px 12px;
    }
    .lizos-boot-bracket {
      position: absolute;
      width: 8px;
      height: 8px;
      border-color: #8E99A8;
      border-style: solid;
      border-width: 0;
      opacity: 0;
      transform: scale(1.35);
      transition: opacity 200ms ease, transform 240ms cubic-bezier(0.22, 1, 0.36, 1), border-color 200ms ease;
    }
    .lizos-boot-bracket--tl { top: 0; left: 0; border-top-width: 1.5px; border-left-width: 1.5px; }
    .lizos-boot-bracket--tr { top: 0; right: 0; border-top-width: 1.5px; border-right-width: 1.5px; }
    .lizos-boot-bracket--bl { bottom: 0; left: 0; border-bottom-width: 1.5px; border-left-width: 1.5px; }
    .lizos-boot-bracket--br { bottom: 0; right: 0; border-bottom-width: 1.5px; border-right-width: 1.5px; }
    .lizos-boot-overlay[data-stage="beam"] .lizos-boot-bracket,
    .lizos-boot-overlay[data-stage="mount"] .lizos-boot-bracket,
    .lizos-boot-overlay[data-stage="exit"] .lizos-boot-bracket {
      opacity: 1;
      transform: scale(1);
    }
    .lizos-boot-overlay[data-stage="mount"] .lizos-boot-bracket {
      border-color: #E05320;
    }
    .lizos-boot-mark {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      font-size: 16px;
      font-weight: 700;
      letter-spacing: 0.16em;
      color: #FFFFFF;
      opacity: 0;
      transform: translateY(2px);
      transition: opacity 220ms ease 60ms, transform 220ms ease 60ms;
    }
    .lizos-boot-overlay[data-stage="beam"] .lizos-boot-mark,
    .lizos-boot-overlay[data-stage="mount"] .lizos-boot-mark,
    .lizos-boot-overlay[data-stage="exit"] .lizos-boot-mark {
      opacity: 1;
      transform: translateY(0);
    }
    .lizos-boot-dot {
      width: 6px;
      height: 6px;
      border-radius: 999px;
      background: #E05320;
      box-shadow: 0 0 8px #E05320;
      animation: lizos-boot-pulse 640ms ease-in-out infinite alternate;
    }
    .lizos-boot-logs {
      display: flex;
      flex-direction: column;
      gap: 3px;
      width: 100%;
      min-height: 36px;
      font-size: 8px;
      line-height: 1.25;
      letter-spacing: 0.05em;
      color: #8E99A8;
    }
    .lizos-boot-log {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      white-space: nowrap;
      opacity: 0;
      transform: translateY(2px);
      transition: opacity 140ms ease, transform 140ms ease;
    }
    .lizos-boot-log[data-visible="true"] {
      opacity: 1;
      transform: translateY(0);
    }
    .lizos-boot-status {
      color: #F5F7FA;
      font-weight: 700;
    }
    .lizos-boot-log[data-ready="true"] .lizos-boot-status {
      color: #E05320;
    }
    .lizos-boot-bar {
      width: 100%;
      height: 2px;
      border-radius: 999px;
      background: #14171D;
      overflow: hidden;
    }
    .lizos-boot-fill {
      display: block;
      width: 0%;
      height: 100%;
      background: #E05320;
      transition: width 580ms cubic-bezier(0.22, 1, 0.36, 1);
    }
    .lizos-boot-overlay[data-stage="mount"] .lizos-boot-fill,
    .lizos-boot-overlay[data-stage="exit"] .lizos-boot-fill {
      width: 100%;
    }
    @keyframes lizos-boot-pulse {
      from { opacity: 0.45; transform: scale(0.85); }
      to { opacity: 1; transform: scale(1.1); }
    }
    @media (prefers-reduced-motion: reduce) {
      .lizos-boot-overlay,
      .lizos-boot-beam,
      .lizos-boot-bracket,
      .lizos-boot-mark,
      .lizos-boot-log,
      .lizos-boot-fill {
        transition: none;
        animation: none;
      }
      .lizos-boot-dot {
        animation: none;
      }
    }
  `,document.head.appendChild(e)}function On(){if(typeof window>"u")return!1;try{return window.sessionStorage.getItem(ia)==="1"}catch{return!1}}function Pn(){if(!(typeof window>"u"))try{window.sessionStorage.setItem(ia,"1")}catch{}}function Bn(e,t={}){let s=!1,n=!1,a=!1;const l=new Set,u=new AbortController,h=()=>{if(typeof window>"u"){l.clear();return}l.forEach(_=>window.clearTimeout(_)),l.clear()},F=()=>{e&&(e.hidden=!0,e.style.pointerEvents="none",e.dataset.active="false",e.setAttribute("aria-hidden","true"))},R=()=>{a||n||(a=!0,t.onReveal?.())},O=()=>{h(),s=!1,F(),R(),n||t.onComplete?.()};e&&(Hn(),e.classList.add("lizos-boot-overlay"),e.innerHTML=`
      <span class="lizos-boot-beam" aria-hidden="true"></span>
      <div class="lizos-boot-frame">
        <span class="lizos-boot-bracket lizos-boot-bracket--tl" aria-hidden="true"></span>
        <span class="lizos-boot-bracket lizos-boot-bracket--tr" aria-hidden="true"></span>
        <span class="lizos-boot-bracket lizos-boot-bracket--bl" aria-hidden="true"></span>
        <span class="lizos-boot-bracket lizos-boot-bracket--br" aria-hidden="true"></span>
        <div class="lizos-boot-mark">
          <span class="lizos-boot-dot" aria-hidden="true"></span>
          <span>LIZ·OS</span>
        </div>
        <div class="lizos-boot-logs">
          <div class="lizos-boot-log" data-boot-line="0" data-visible="false">
            <span>MOUNT /archive</span>
            <span class="lizos-boot-status">[ OK ]</span>
          </div>
          <div class="lizos-boot-log" data-boot-line="1" data-visible="false">
            <span>SYNC  /sys/stats</span>
            <span class="lizos-boot-status">[ OK ]</span>
          </div>
          <div class="lizos-boot-log" data-boot-line="2" data-visible="false" data-ready="true">
            <span>WAKE  UNIT-07</span>
            <span class="lizos-boot-status">[ RDY ]</span>
          </div>
        </div>
        <div class="lizos-boot-bar" aria-hidden="true">
          <span class="lizos-boot-fill"></span>
        </div>
      </div>
    `,e.addEventListener("click",()=>{s&&j()},{signal:u.signal}));const y=(_,i)=>{if(typeof window>"u")return;const T=window.setTimeout(()=>{l.delete(T),!n&&s&&i()},_);l.add(T)},D=(_=!1)=>{if(n)return;if(h(),a=!1,!e||Nt()||!_&&On()){O();return}Pn(),s=!0;const i=[...e.querySelectorAll("[data-boot-line]")];i.forEach(T=>{T.dataset.visible="false"}),e.hidden=!1,e.style.pointerEvents="auto",e.dataset.active="true",e.setAttribute("aria-hidden","false"),delete e.dataset.stage,e.offsetWidth,e.dataset.stage="beam",m("tick"),y(320,()=>{e.dataset.stage="mount",i[0]&&(i[0].dataset.visible="true"),m("microTick")}),y(500,()=>{i[1]&&(i[1].dataset.visible="true"),m("microTick")}),y(680,()=>{i[2]&&(i[2].dataset.visible="true"),m("microTick")}),y(920,()=>{e.dataset.stage="exit",m("latch"),R()}),y(1250,()=>{O()})};function j(){n||!s||(m("tick"),O())}return{play:D,skip:j,isPlaying(){return s},destroy(){n||(n=!0,s=!1,h(),u.abort(),F())}}}const oa="lizos-scanlines",Vs="lizos-engine-css",qn=1200;function Un(){if(typeof document>"u"||document.getElementById(Vs))return;const e=document.createElement("style");e.id=Vs,e.textContent=`
    .lizos-app-view {
      position: relative;
      z-index: 2;
      display: none;
      flex: 1;
      min-height: 0;
      flex-direction: column;
      justify-content: space-between;
    }
    .lizos-app-view[data-active="true"] {
      display: flex;
    }
    @keyframes lizos-view-enter {
      from {
        opacity: 0;
        transform: translateY(3px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    [data-lizos-transition="active"] .lizos-app-view[data-active="true"] {
      animation: lizos-view-enter 120ms cubic-bezier(0.22, 1, 0.36, 1) both;
    }
    .lizos-toast-pill {
      position: absolute;
      top: 24px;
      left: 50%;
      transform: translateX(-50%) translateY(-4px);
      z-index: 30;
      pointer-events: none;
      max-width: calc(100% - 20px);
      padding: 2px 8px;
      border-radius: 999px;
      background: rgba(14, 16, 21, 0.94);
      border: 1px solid #2A303B;
      color: #F3F5F8;
      font-size: 8.5px;
      font-weight: 600;
      letter-spacing: 0.08em;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      opacity: 0;
      transition: opacity 140ms ease, transform 140ms ease;
    }
    .lizos-toast-pill[data-tone="accent"] {
      border-color: #E05320;
      color: #FF8C61;
    }
    .lizos-toast-pill[data-active="true"] {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }
    .lizos-osd-pill {
      position: absolute;
      bottom: 6px;
      left: 50%;
      transform: translateX(-50%) translateY(4px);
      z-index: 28;
      pointer-events: none;
      max-width: calc(100% - 16px);
      padding: 2px 8px;
      border-radius: 999px;
      background: rgba(12, 14, 18, 0.92);
      border: 1px solid #262B35;
      color: #C7D0DC;
      font-size: 8px;
      letter-spacing: 0.06em;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      opacity: 0;
      transition: opacity 150ms ease, transform 150ms ease;
    }
    .lizos-osd-pill[data-active="true"] {
      opacity: 1;
      transform: translateX(-50%) translateY(0);
    }
    @media (prefers-reduced-motion: reduce) {
      [data-lizos-transition="active"] .lizos-app-view[data-active="true"] {
        animation: none;
      }
      .lizos-toast-pill,
      .lizos-osd-pill {
        transition: none;
      }
    }
  `,document.head.appendChild(e)}function Gn(){if(typeof window>"u")return!0;try{return window.localStorage.getItem(oa)!=="off"}catch{return!0}}function jn(e){Un();const t=new AbortController,{signal:s}=t,n=!e.tape,a=e.tape??de(),l=Date.now(),u=new Map,h=new Map,F=[];let R=e.initialApp??"home",O,y=!1,D=0,j=Gn(),_=null,i=null,T=null,x='<span class="text-[#E05320]">●</span> ENT',C=!1;const r=e.modeLabelEl??e.screenEl.querySelector("[data-lizos-mode]"),L=e.clockEl??e.screenEl.querySelector("[data-lizos-clock]"),k=e.bootEl??e.screenEl.querySelector("[data-lizos-boot]"),N=e.daemonGhEl??e.screenEl.querySelector("[data-lizos-daemon-gh]");let b=e.dockOsdEl??e.screenEl.querySelector("[data-lizos-dock-osd]"),d=!1;!b&&typeof document<"u"&&(b=document.createElement("div"),b.className="lizos-osd-pill",b.setAttribute("data-lizos-dock-osd",""),b.dataset.active="false",b.setAttribute("aria-live","polite"),e.screenEl.appendChild(b),d=!0);let w=e.toastEl??e.screenEl.querySelector("[data-lizos-toast]"),c=!1;!w&&typeof document<"u"&&(w=document.createElement("div"),w.className="lizos-toast-pill",w.setAttribute("data-lizos-toast",""),w.dataset.active="false",w.dataset.tone="info",w.setAttribute("aria-live","polite"),e.screenEl.appendChild(w),c=!0);const p=Nn(),M=Sn(e.payload,{getVolume:()=>Gt(),getTheme:()=>typeof document<"u"&&document.documentElement.classList.contains("dark")?"907X DARK":"TP-7 SILVER",getFx:()=>{const g=te();return Pt.find(tt=>tt.id===g)?.label??g.toUpperCase()},getScanlines:()=>j,getUptimeDays:()=>e.payload?.exposure.uptimeDays??913,getBootTimeMs:()=>l}),o=$n(M,p,e.payload),z=zn(M,p),E=In({getTapeState:()=>a.getState(),stats:o,pet:z,initialApp:R,subscribeTape:e.tape?.subscribe?g=>e.tape.subscribe(()=>g()):n?g=>de().subscribe(()=>g()):void 0});E.registerKillHandler(2,()=>{a.getState().playing&&a.toggle(),p.toast("TAPE PAUSED","info")}),E.registerKillHandler(3,()=>{o.resetLocal(),p.toast("STATS LOCAL","info")}),E.registerKillHandler(4,()=>{z.getState().sleeping||z.toggleSleep(),p.toast("UNIT-07 SLEEP","info")});const A=()=>{const g=o.getState(),tt=g.source==="github",nt=z.getState();e.screenEl.dataset.ghActive=String(tt),N&&(N.dataset.active=String(tt),N.setAttribute("aria-hidden",String(!tt))),e.onDaemonChange?.({ghActive:tt,ghHandle:g.handle,petLevel:nt.level,petMood:nt.mood})},S=o.subscribe(()=>A()),v=z.subscribe(()=>A());let q={appId:kt[0]?.id??"archive",index:0};const W=p.on("home:focus",g=>{q={appId:g.appId,index:g.index}}),$=Bn(k,{onReveal:()=>{p.emit("home:wake",{ts:Date.now()})}}),K=(g=!1)=>{C||$.play(g)},st=p.on("ui:reboot",({force:g})=>{K(!!g)}),gt=p.subscribeToast(g=>{w&&(g?(w.textContent=g.message,w.dataset.tone=g.tone,w.dataset.active="true"):w.dataset.active="false")}),f=()=>{if(L)try{const g=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Shanghai",hour:"2-digit",minute:"2-digit",hour12:!1});L.textContent=g.format(new Date)}catch{const g=new Date;L.textContent=`${String(g.getHours()).padStart(2,"0")}:${String(g.getMinutes()).padStart(2,"0")}`}};L&&typeof window<"u"&&(f(),T=window.setInterval(f,1e3));const P=()=>{_!==null&&(window.clearTimeout(_),_=null)},Y=()=>{i!==null&&(window.clearTimeout(i),i=null)},at=g=>{C||(Y(),g?(b&&(b.textContent=g,b.dataset.active="true"),e.dockEl&&(e.dockEl.dataset.osd="true"),typeof window<"u"&&(i=window.setTimeout(()=>{i=null,!C&&(b&&(b.dataset.active="false"),e.dockEl&&delete e.dockEl.dataset.osd)},qn))):(b&&(b.dataset.active="false"),e.dockEl&&delete e.dockEl.dataset.osd),p.emit("osd",{text:g}))},rt=g=>{j=g,e.screenEl.dataset.scanlines=g?"on":"off";const tt=e.scanlinesEl??e.screenEl.querySelector(".hh-lcd-scanlines");tt&&(tt.style.display=g?"":"none");try{window.localStorage.setItem(oa,g?"on":"off")}catch{}};rt(j);const G=()=>{const g={};for(const tt of kt){if(tt.id==="stats"){const I=o.getState();g.stats=I.source==="github"&&I.handle?`@${I.handle}`:I.events>=1e3?`${(I.events/1e3).toFixed(1)}K`:String(I.events);continue}const ct=u.get(tt.id)?.getBadgeText?.();g[tt.id]=ct&&ct.trim()?ct.trim():tt.defaultBadge}return g},Z={get payload(){return e.payload},signal:s,vfs:M,proc:E,bus:p,stats:o,pet:z,getActiveApp(){return R},openApp:ut,goBack:vt,navigate(g){e.navigate(g)},scrollToSlide(g){e.scrollToSlide(g)},openBootDeck(){e.openBootDeck()},playWakeSequence:K,getFocusedHomeApp(){return{...q}},setModeLabel(g){r&&!y&&(r.textContent=g)},setDockHint(g){e.dockHintEl&&!y&&(e.dockHintEl.textContent=g)},setSoftAction(g){x=g,e.softOpenEl&&!y&&(e.softOpenEl.innerHTML=g)},showOsd(g){at(g)},syncRightWingChannel(g,tt){R==="archive"&&e.syncRightWingChannel(g,tt)},setScanlinesEnabled(g){rt(g),p.emit("sys:scanlines",{enabled:g})},getScanlinesEnabled(){return j},getTapeState(){return a.getState()},getTapeMeterLevels(){return a.getMeterLevels()},toggleTape(){a.toggle(),E.notify()},prevTape(){a.prev(),E.notify()},nextTape(){a.next(),E.notify()},focusChassis(){e.chassisEl?.focus({preventScroll:!0})},getHomeSummary:G};e.viewportEl.querySelectorAll(".hh-view").forEach(g=>{g.style.display="none",g.setAttribute("aria-hidden","true")});const pt=e.appMenuEl&&e.appMenuEl.parentElement===e.viewportEl?e.appMenuEl:e.viewportEl.querySelector("[data-lizos-loader]");for(const g of e.apps){u.set(g.id,g);const tt=document.createElement("div");tt.className="lizos-app-view",tt.dataset.lizosAppView=g.id,tt.dataset.active=String(g.id===R),pt&&pt.parentElement===e.viewportEl?e.viewportEl.insertBefore(tt,pt):e.viewportEl.appendChild(tt),h.set(g.id,tt),g.mount(tt,Z)}if(!u.has(R)){const g=e.apps[0];g&&(R=g.id)}const lt=()=>kt.filter(g=>u.has(g.id)),et=()=>{const g=e.appMenuEl;if(!g)return;const tt=lt(),nt=g.querySelector("[data-lizos-app-list]")||g.children[1];if(nt instanceof HTMLElement){const ct=G();nt.innerHTML=tt.map((I,J)=>{const V=J===D,bt=ct[I.id]||I.defaultBadge,Mt=Ze(I.id,13);return`
            <button type="button" class="lizos-row" data-app-item="${J}" data-app-mode="${I.id}" data-active="${V?"true":"false"}" style="padding:2.5px 6px;font-size:9px;">
              <span style="display:inline-flex;align-items:center;gap:5px;min-width:0;">
                <span style="color:${V?"#E05320":"#8E99A8"};">${I.num}</span>
                <span style="display:inline-flex;flex-shrink:0;">${Mt}</span>
                <span>${H(I.label)}</span>
              </span>
              <span style="font-size:8px;color:${V?"#E05320":"#8E99A8"};">${H(bt)} · ${H(I.subtitle)}</span>
            </button>
          `}).join("")}g.dataset.open=String(y),g.setAttribute("aria-hidden",String(!y))},ft=()=>{y?(r&&(r.textContent="APPS"),e.dockHintEl&&(e.dockHintEl.textContent="↑↓ APP · ← ESC · ● RUN"),e.softOpenEl&&(e.softOpenEl.innerHTML='<span class="text-[#E05320]">●</span> RUN'),e.softRightEl&&(e.softRightEl.textContent="↩ CLOSE")):(r&&(r.textContent=R==="home"?"MAIN":R.toUpperCase()),e.softRightEl&&(e.softRightEl.textContent=R==="term"?"↩ BACK":">_ TERM"),e.softOpenEl&&(e.softOpenEl.innerHTML=x))},dt=(g,tt=!1)=>{if(!C){if(y=g,g){const ct=lt().findIndex(I=>I.id===R);D=ct>=0?ct:0}if(et(),ft(),!g){const nt=u.get(R);r&&nt?.getBadgeText&&(r.textContent=nt.getBadgeText()),nt?.onActivate?.(O)}tt&&m("tick"),e.onStateChange?.({activeApp:R,drawerOpen:y})}};e.appMenuEl&&e.appMenuEl.addEventListener("click",g=>{const tt=g.target instanceof Element?g.target:null;if(!tt)return;if(tt.closest("[data-app-home]")){m("click"),U(.75,"click"),dt(!1,!1),ut("home",{pushHistory:!1}),e.chassisEl?.focus({preventScroll:!0});return}const nt=tt.closest("[data-app-mode]");if(nt?.dataset.appMode){const ct=nt.dataset.appMode;m("click"),U(.85,"latch"),dt(!1,!1),ut(ct,{pushHistory:!0}),e.chassisEl?.focus({preventScroll:!0})}},{signal:s});const yt=()=>{if(P(),Nt()){delete e.viewportEl.dataset.lizosTransition;return}delete e.viewportEl.dataset.lizosTransition,e.viewportEl.offsetWidth,e.viewportEl.dataset.lizosTransition="active",_=window.setTimeout(()=>{_=null,s.aborted||delete e.viewportEl.dataset.lizosTransition},120)};function ut(g,tt){if(C)return;const nt=u.get(g);if(!nt)return;const ct=R,I=u.get(ct),J=tt?.pushHistory!==!1;if(y&&(y=!1,et()),J&&ct!==g){const bt=F[F.length-1];(!bt||bt.app!==ct||bt.subLaunch!==O)&&(F.push({app:ct,subLaunch:O}),F.length>24&&F.shift())}if(ct!==g){I?.onDeactivate?.();const bt=h.get(ct);bt&&(bt.dataset.active="false")}R=g,O=tt?.subLaunch,e.screenEl.dataset.hhMode=g;const V=h.get(g);V&&(V.dataset.active="true"),E.setForeground(g),ft(),nt.onActivate?.(tt?.subLaunch),p.emit("app:open",{app:g,prevApp:ct,subLaunch:tt?.subLaunch}),ct!==g&&yt(),e.onStateChange?.({activeApp:R,drawerOpen:y})}function vt(){if(C)return;if(y){dt(!1,!0),U(.6,"click");return}const g=F.pop();if(g&&u.has(g.app)&&g.app!==R){m("tick"),U(.6,"click"),ut(g.app,{pushHistory:!1,subLaunch:g.subLaunch});return}if(R!=="home"&&u.has("home")){m("tick"),U(.65,"click"),ut("home",{pushHistory:!1});return}m("microTick")}return e.screenEl.dataset.hhMode=R,h.forEach((g,tt)=>{g.dataset.active=String(tt===R)}),E.setForeground(R),A(),et(),ft(),u.get(R)?.onActivate?.(O),k&&$.play(!1),{host:Z,getActiveApp(){return R},getActiveController(){return u.get(R)},openApp:ut,goBack:vt,handleDpad(g){if(C)return;if($.isPlaying()){$.skip();return}if(y){const ct=lt();if(g==="left"){dt(!1,!0),U(.6,"click");return}if(g==="right"){const J=ct[D];J&&(m("latch"),U(.85,"latch"),ut(J.id,{pushHistory:!0}));return}const I=g==="up"?-1:1;ct.length>0&&(D=(D+I+ct.length)%ct.length,et(),m("tick"),U(.45,"tick"));return}!(u.get(R)?.onDpad?.(g)??!1)&&g==="left"&&vt()},handleDpadHold(g,tt){C||y||$.isPlaying()||u.get(R)?.onDpadHold?.(g,tt)},handleConfirm(){if(!C){if($.isPlaying()){$.skip();return}if(y){const g=lt()[D];g&&(m("latch"),U(.85,"latch"),ut(g.id,{pushHistory:!0}));return}u.get(R)?.onConfirm?.()}},handleBack(){if(C)return;if($.isPlaying()){$.skip();return}if(y){dt(!1,!0),U(.6,"click");return}(u.get(R)?.onBack?.()??!1)||vt()},handleKeyDown(g){if(C)return!1;if($.isPlaying())return g.preventDefault(),g.stopPropagation(),$.skip(),!0;const tt=g.target;return tt&&(tt.tagName==="INPUT"||tt.tagName==="TEXTAREA")?!1:!y&&(u.get(R)?.onKeyDown?.(g)??!1)?!0:g.key==="ArrowUp"?(g.preventDefault(),this.handleDpad("up"),!0):g.key==="ArrowDown"?(g.preventDefault(),this.handleDpad("down"),!0):g.key==="ArrowLeft"?(g.preventDefault(),this.handleDpad("left"),!0):g.key==="ArrowRight"?(g.preventDefault(),this.handleDpad("right"),!0):g.key==="Enter"||g.key===" "?tt?.tagName==="BUTTON"||tt?.tagName==="A"?!1:(g.preventDefault(),this.handleConfirm(),!0):g.key==="Escape"?(g.preventDefault(),this.handleBack(),!0):g.key==="t"||g.key==="T"?(g.preventDefault(),y&&dt(!1,!1),R==="term"?vt():(m("tick"),U(.8,"click"),ut("term",{pushHistory:!0})),!0):g.key==="m"||g.key==="M"?(g.preventDefault(),U(.8,"click"),dt(!y,!0),!0):!1},handleKeyUp(g){C||y||u.get(R)?.onKeyUp?.(g)},getOsd(g,tt=""){return y?g==="up"||g==="down"?"NAV ↑↓ · 选择应用模块":g==="right"||g==="exec"?"ENT · 启动选中应用":g==="left"||g==="return"||g==="menu"?"BACK · 关闭应用抽屉":tt:u.get(R)?.getOsd?.(g)??tt},showOsd:at,toggleDrawer(g){if($.isPlaying()){$.skip();return}dt(g??!y,!0)},isDrawerOpen(){return y},destroy(){if(!C){C=!0,P(),Y(),T!==null&&(window.clearInterval(T),T=null),delete e.viewportEl.dataset.lizosTransition,t.abort(),$.destroy(),st(),W(),S(),v(),gt();for(const g of u.values())g.onDeactivate?.(),g.destroy?.();for(const g of h.values())g.remove();d&&b&&b.remove(),c&&w&&w.remove(),E.destroy(),o.destroy(),z.destroy(),p.destroy(),u.clear(),h.clear(),F.length=0}}}}const Yn={home:{leftTitle:"LIZ·OS",leftMeta:"06 APP",rightTag:"MODULE BRIEF",rightStatus:"LIVE"},stats:{leftTitle:"STATS // LENS",leftMeta:"CODE",rightTag:"CODE TELEMETRY",rightStatus:"LOCAL"},term:{leftTitle:"CMD MACROS",leftMeta:"06 CMD",rightTag:"PROCESS TABLE",rightStatus:"PID 1-5"},pet:{leftTitle:"UNIT-07 CARE",leftMeta:"CORE",rightTag:"BIOMETRICS",rightStatus:"UNIT-07"},arcade:{leftTitle:"CARTRIDGE DECK",leftMeta:"02 ROM",rightTag:"ARCADE TELEMETRY",rightStatus:"SCORE"},sys:{leftTitle:"HARDWARE CTRL",leftMeta:"05 OPT",rightTag:"DIAGNOSTICS",rightStatus:"KERNEL"}},_s=[{id:"activity",num:"01",label:"ACTIVITY"},{id:"languages",num:"02",label:"LANGUAGES"},{id:"repos",num:"03",label:"REPOS"}],Vn=[{num:"01",label:"ps",cmd:"ps"},{num:"02",label:"neofetch",cmd:"neofetch"},{num:"03",label:"ls /archive",cmd:"ls /archive"},{num:"04",label:"gh",cmd:"gh"},{num:"05",label:"cat /sys/stats.json",cmd:"cat /sys/stats.json"},{num:"06",label:"clear",cmd:"clear"}],_n=["/sys/stats.json","/sys/pet.json","/arcade/scores.json","/notes/readme.txt"],Kn={archive:"打开 ARCHIVE →",stats:"打开 STATS →",term:"进入终端 >_",pet:"喂食 / 互动 →",arcade:"进入街机 →",sys:"硬件设置 →"};function Ke(e){return e!=="archive"}function Ks(e=te()){return Pt.find(t=>t.id===e)?.label??e.toUpperCase()}function ye(e){try{return Math.round(e).toLocaleString("en-US")}catch{return String(Math.round(e))}}function We(e){let t=0,s=0;const n=e.read("/arcade/scores.json");if(n)try{const a=JSON.parse(n);typeof a.tetris=="number"&&Number.isFinite(a.tetris)&&(t=Math.max(0,Math.floor(a.tetris))),typeof a.mario=="number"&&Number.isFinite(a.mario)&&(s=Math.max(0,Math.floor(a.mario)))}catch{}if(typeof window<"u")try{const a=Number(window.localStorage.getItem("lizos-hi-tetris")||0),l=Number(window.localStorage.getItem("lizos-hi-mario")||0);Number.isFinite(a)&&a>t&&(t=Math.floor(a)),Number.isFinite(l)&&l>s&&(s=Math.floor(l))}catch{}return{hiTetris:t,hiMario:s}}function Ws(e){const t=new Set,s=n=>{const a=e.ls(n);let l=0;for(const u of a)t.has(u.path)||(t.add(u.path),l+=1,u.kind==="dir"&&(l+=s(u.path)));return l};return s("/")}function ve(e){return String(Math.max(0,Math.floor(e))).padStart(5,"0")}function be(){return`
    <button type="button" class="wing-app-return" data-wing-return>
      <span>← MAIN</span>
      <span class="wing-app-return-meta">LIZ·OS</span>
    </button>
  `}function Wn(e){const{host:t,leftBlogEl:s,leftAppEl:n,leftHeadTitleEl:a,leftHeadMetaEl:l,rightBlogEl:u,rightAppEl:h,rightTagEl:F,rightStatusEl:R,blogReturnEl:O,onReturnToBlog:y,pulseCallouts:D,signal:j}=e,_=new AbortController,i=_.signal,T=[],x=new Map;let C=!1,r=t.getActiveApp(),L=null,k=Ke(r),N=!1,b=null,d=t.getFocusedHomeApp().index;const w=We(t.vfs);let c={phase:"menu",game:"tetris",score:0,hiTetris:w.hiTetris,hiMario:w.hiMario},p=Ws(t.vfs);const M=f=>f.sleeping?"SLEEP":f.mood==="HAPPY"||f.mood==="GROOVE"||f.mood==="FOCUSED"?f.mood:t.getTapeState().playing?"GROOVE":f.mood,o=f=>{f.querySelector("[data-wing-return]")?.addEventListener("click",()=>{m("tick"),U(.6,"click"),t.openApp("home",{pushHistory:!1}),t.focusChassis()},{signal:i})};O?.addEventListener("click",()=>{C||t.getActiveApp()!=="archive"||(m("tick"),U(.6,"click"),t.openApp("home",{pushHistory:!1}),t.focusChassis())},{signal:i});const z=()=>{const f=document.createElement("div");f.className="wing-app-panel wing-app-panel--left",f.innerHTML=`
      <div class="wing-app-list" role="listbox" aria-label="LIZ·OS 模块总览">
        ${kt.map((lt,et)=>`
          <button
            type="button"
            role="option"
            class="wing-app-btn"
            data-wing-home-idx="${et}"
            data-active="${et===d?"true":"false"}"
            aria-selected="${et===d?"true":"false"}"
          >
            <span class="wing-app-btn-lead">
              <span class="wing-app-num">${lt.num}</span>
              <span class="wing-app-title">${H(lt.label)}</span>
            </span>
            <span class="wing-app-val" data-wing-home-badge>${H(lt.defaultBadge)}</span>
          </button>
        `).join("")}
      </div>
    `;const P=[...f.querySelectorAll("[data-wing-home-idx]")],Y=P.map(lt=>lt.querySelector("[data-wing-home-badge]"));P.forEach((lt,et)=>{const ft=()=>{d!==et&&t.bus.emit("home:select",{index:et,open:!1})};lt.addEventListener("pointerenter",ft,{signal:i}),lt.addEventListener("focus",ft,{signal:i}),lt.addEventListener("click",()=>{t.bus.emit("home:select",{index:et,open:!0}),t.focusChassis()},{signal:i})});const at=document.createElement("div");at.className="wing-app-panel wing-app-panel--right",at.innerHTML='<div class="wing-app-brief" data-wing-home-brief></div>';const rt=at.querySelector("[data-wing-home-brief]");let G="";at.addEventListener("click",lt=>{const et=lt.target instanceof Element?lt.target:null;if(!et)return;const ft=et.closest("[data-wing-home-cmd]");if(ft?.dataset.wingHomeCmd){const yt=ft.dataset.wingHomeCmd;m("tick"),U(.6,"click"),t.bus.emit("term:exec",{cmd:yt}),t.focusChassis();return}et.closest("[data-wing-home-open]")&&(t.bus.emit("home:select",{index:d,open:!0}),t.focusChassis())},{signal:i});const Z=lt=>{const et=kt[lt]??kt[0],ft=t.getHomeSummary(),dt=Kn[et.id]??`打开 ${et.label} →`;if(et.id==="archive"){const I=t.payload?.essays?.[0],J=I?.title||t.payload?.selectedTitle||"LIZ·OS ARCHIVE",V=I?`${I.code} · ${I.meta}`:`${t.payload?.selectedCode||"CH-01"} · ${t.payload?.selectedMeta||"04 CH"}`,bt=t.payload?.selectedCount??t.payload?.frames?.length??6,Mt=t.payload?.essayCount??t.payload?.essays?.length??0,Ct=ft.archive||et.defaultBadge;return{sig:`archive|${Ct}|${J}|${V}|${bt}|${Mt}`,html:`
            <div class="wing-app-brief-head">
              <span class="wing-app-btn-lead">
                <span class="wing-app-num">${et.num}</span>
                <span class="wing-app-brief-title">${H(et.label)} · ${H(et.subtitle)}</span>
              </span>
              <span class="wing-app-badge" data-tone="muted">${H(Ct)}</span>
            </div>
            <div class="wing-app-brief-body">
              <div class="wing-app-brief-headline">${H(J)}</div>
              <div class="wing-app-brief-meta">${H(V)}</div>
              <div class="wing-app-note">
                <span>${bt} FRAMES · ${Mt} ESSAYS</span>
                <span>4 CHANNELS</span>
              </div>
            </div>
            <button type="button" class="wing-app-return wing-app-brief-action" data-wing-home-open>
              <span>${H(dt)}</span>
              <span class="wing-app-return-meta">INDEX</span>
            </button>
          `}}if(et.id==="stats"){const I=t.stats.getState(),J=I.languages[0]??{name:"TS",pct:48},V=I.source==="github"&&I.handle?`@${I.handle}`:"LOCAL",bt=I.source==="github"?"accent":"muted",Mt=I.source==="github"?`${I.publicRepos} REPOS · ★ ${ye(I.totalStars)}`:`${I.activeDays}D ACTIVE · UP ${I.uptimeDays}D`;return{sig:`stats|${V}|${I.events}|${I.streak}|${J.name}:${J.pct}|${I.publicRepos}|${I.totalStars}|${I.activeDays}`,html:`
            <div class="wing-app-brief-head">
              <span class="wing-app-btn-lead">
                <span class="wing-app-num">${et.num}</span>
                <span class="wing-app-brief-title">${H(et.label)} · ${H(et.subtitle)}</span>
              </span>
              <span class="wing-app-badge" data-tone="${bt}">${H(V)}</span>
            </div>
            <div class="wing-app-brief-body">
              <div class="wing-app-metrics">
                <div class="wing-app-metric">
                  <span class="wing-app-metric-label">EVENTS</span>
                  <span class="wing-app-metric-value">${H(ye(I.events))}</span>
                </div>
                <div class="wing-app-metric">
                  <span class="wing-app-metric-label">STREAK</span>
                  <span class="wing-app-metric-value">${I.streak}D</span>
                </div>
                <div class="wing-app-metric">
                  <span class="wing-app-metric-label">TOP LANG</span>
                  <span class="wing-app-metric-value">${H(J.name)} ${J.pct}%</span>
                </div>
              </div>
              <div class="wing-app-note">
                <span>${H(Mt)}</span>
                <span>${I.source==="github"?"GITHUB LIVE":"52W MATRIX"}</span>
              </div>
            </div>
            <button type="button" class="wing-app-return wing-app-brief-action" data-wing-home-open>
              <span>${H(dt)}</span>
              <span class="wing-app-return-meta">TELEMETRY</span>
            </button>
          `}}if(et.id==="term"){const I=t.proc.list(),J=I.filter(bt=>bt.state==="RUNNING").length;return{sig:`term|${J}/${I.length}|${p}`,html:`
            <div class="wing-app-brief-head">
              <span class="wing-app-btn-lead">
                <span class="wing-app-num">${et.num}</span>
                <span class="wing-app-brief-title">${H(et.label)} · ${H(et.subtitle)}</span>
              </span>
              <span class="wing-app-badge" data-tone="accent">${J}/${I.length} PID</span>
            </div>
            <div class="wing-app-brief-body">
              <div class="wing-app-kv-grid">
                <div class="wing-app-kv">
                  <span class="wing-app-label">ACTIVE PIDS</span>
                  <span class="wing-app-val">${J} / ${I.length}</span>
                </div>
                <div class="wing-app-kv">
                  <span class="wing-app-label">VFS NODES</span>
                  <span class="wing-app-val">${p}</span>
                </div>
              </div>
              <div class="wing-app-section">
                <span class="wing-app-label">SAMPLE CLI</span>
                <div class="wing-app-chips">
                  <button type="button" class="wing-app-chip" data-wing-home-cmd="ps">ps</button>
                  <button type="button" class="wing-app-chip" data-wing-home-cmd="neofetch">neofetch</button>
                  <button type="button" class="wing-app-chip" data-wing-home-cmd="gh">gh</button>
                  <button type="button" class="wing-app-chip" data-wing-home-cmd="cat /sys/stats.json">stats.json</button>
                </div>
              </div>
            </div>
            <button type="button" class="wing-app-return wing-app-brief-action" data-wing-home-open>
              <span>${H(dt)}</span>
              <span class="wing-app-return-meta">ZSH</span>
            </button>
          `}}if(et.id==="pet"){const I=t.pet.getState(),J=M(I),V=Math.min(100,Math.max(0,Math.round(I.xp/Math.max(1,I.xpMax)*100))),bt=Math.min(100,Math.max(0,Math.round(I.energy))),Mt=J==="GROOVE"||J==="HAPPY"||J==="FOCUSED"?"accent":"muted",Ct=bt<=25?"accent":I.sleeping?"muted":"default";return{sig:`pet|${I.level}|${I.xp}/${I.xpMax}|${bt}|${J}`,html:`
            <div class="wing-app-brief-head">
              <span class="wing-app-btn-lead">
                <span class="wing-app-num">${et.num}</span>
                <span class="wing-app-brief-title">UNIT-07 · LVL ${String(I.level).padStart(2,"0")}</span>
              </span>
              <span class="wing-app-badge" data-tone="${Mt}">${H(J)}</span>
            </div>
            <div class="wing-app-brief-body">
              <div class="wing-app-bar-group">
                <div class="wing-app-bar-head">
                  <span class="wing-app-label">XP</span>
                  <span class="wing-app-val">${I.xp} / ${I.xpMax}</span>
                </div>
                <div class="wing-app-bar-track" aria-hidden="true">
                  <span class="wing-app-bar-fill" data-tone="accent" style="width: ${V}%;"></span>
                </div>
              </div>
              <div class="wing-app-bar-group">
                <div class="wing-app-bar-head">
                  <span class="wing-app-label">ENERGY</span>
                  <span class="wing-app-val">${bt}%</span>
                </div>
                <div class="wing-app-bar-track" aria-hidden="true">
                  <span class="wing-app-bar-fill" data-tone="${Ct}" style="width: ${bt}%;"></span>
                </div>
              </div>
            </div>
            <button type="button" class="wing-app-return wing-app-brief-action" data-wing-home-open>
              <span>${H(dt)}</span>
              <span class="wing-app-return-meta">UNIT-07</span>
            </button>
          `}}if(et.id==="arcade"){const I=ve(c.hiTetris),J=ve(c.hiMario);return{sig:`arcade|${I}|${J}|${c.phase}`,html:`
            <div class="wing-app-brief-head">
              <span class="wing-app-btn-lead">
                <span class="wing-app-num">${et.num}</span>
                <span class="wing-app-brief-title">${H(et.label)} · ${H(et.subtitle)}</span>
              </span>
              <span class="wing-app-badge" data-tone="muted">02 ROM</span>
            </div>
            <div class="wing-app-brief-body">
              <div class="wing-app-kv-grid">
                <div class="wing-app-kv">
                  <span class="wing-app-label">TETRIS HI</span>
                  <span class="wing-app-metric-value">${I}</span>
                </div>
                <div class="wing-app-kv">
                  <span class="wing-app-label">MARIO HI</span>
                  <span class="wing-app-metric-value">${J}</span>
                </div>
              </div>
              <div class="wing-app-note">
                <span>SRS TETRIS · MARIO·07</span>
                <span>+XP → UNIT-07</span>
              </div>
            </div>
            <button type="button" class="wing-app-return wing-app-brief-action" data-wing-home-open>
              <span>${H(dt)}</span>
              <span class="wing-app-return-meta">2 PLAY</span>
            </button>
          `}}const ut=typeof document<"u"&&document.documentElement.classList.contains("dark")?"907X":"TP-7",vt=Math.round(Gt()*100),g=vt>0?`${vt}%`:"MUTE",tt=Ks(),nt=t.stats.getState().uptimeDays??t.payload?.exposure.uptimeDays??914;return{sig:`sys|${g}|${ut}|${tt}|${nt}`,html:`
          <div class="wing-app-brief-head">
            <span class="wing-app-btn-lead">
              <span class="wing-app-num">${et.num}</span>
              <span class="wing-app-brief-title">${H(et.label)} · ${H(et.subtitle)}</span>
            </span>
            <span class="wing-app-badge" data-tone="muted">${ut}</span>
          </div>
          <div class="wing-app-brief-body">
            <div class="wing-app-kv-grid">
              <div class="wing-app-kv">
                <span class="wing-app-label">VOLUME</span>
                <span class="wing-app-val">${g}</span>
              </div>
              <div class="wing-app-kv">
                <span class="wing-app-label">CHASSIS</span>
                <span class="wing-app-val">${ut}</span>
              </div>
              <div class="wing-app-kv">
                <span class="wing-app-label">OPTIC FX</span>
                <span class="wing-app-val">${H(tt)}</span>
              </div>
              <div class="wing-app-kv">
                <span class="wing-app-label">UPTIME</span>
                <span class="wing-app-val">${nt}D</span>
              </div>
            </div>
          </div>
          <button type="button" class="wing-app-return wing-app-brief-action" data-wing-home-open>
            <span>${H(dt)}</span>
            <span class="wing-app-return-meta">KERNEL</span>
          </button>
        `}};return{leftEl:f,rightEl:at,update:()=>{const lt=t.getHomeSummary(),et=Math.max(0,Math.min(kt.length-1,d));if(d=et,P.forEach((ft,dt)=>{const yt=kt[dt],ut=dt===et;ft.dataset.active=String(ut),ft.setAttribute("aria-selected",String(ut));const vt=Y[dt];if(vt&&yt){const g=lt[yt.id]||yt.defaultBadge;vt.textContent!==g&&(vt.textContent=g)}}),rt){const ft=Z(et);ft.sig!==G&&(G=ft.sig,rt.innerHTML=ft.html)}}}},E=()=>{const f=document.createElement("div");f.className="wing-app-panel wing-app-panel--left",f.innerHTML=`
      <div class="wing-app-list" role="group" aria-label="Stats 视图镜头">
        ${_s.map(I=>`
          <button type="button" class="wing-app-btn" data-wing-stats-lens="${I.id}" data-active="false" aria-pressed="false">
            <span class="wing-app-btn-lead">
              <span class="wing-app-num">${I.num}</span>
              <span class="wing-app-title">${I.label}</span>
            </span>
            <span class="wing-app-val" data-wing-stats-lens-val="${I.id}">--</span>
          </button>
        `).join("")}
      </div>
      <div class="wing-app-section">
        <button type="button" class="wing-app-pill-btn" data-wing-stats-sync>SYNC GITHUB</button>
        <button type="button" class="wing-app-pill-btn" data-wing-stats-heatmap>查看 52 周热力图 ↓</button>
      </div>
      ${be()}
    `;const P=[...f.querySelectorAll("[data-wing-stats-lens]")],Y=new Map;_s.forEach(I=>{Y.set(I.id,f.querySelector(`[data-wing-stats-lens-val="${I.id}"]`))});const at=f.querySelector("[data-wing-stats-sync]"),rt=f.querySelector("[data-wing-stats-heatmap]");P.forEach(I=>{I.addEventListener("click",()=>{const J=I.dataset.wingStatsLens;J&&(t.stats.setLens(J),m("tick"),U(.45,"tick"),t.focusChassis())},{signal:i})}),at?.addEventListener("click",()=>{m("latch"),U(.75,"latch"),t.stats.syncGithub(),t.focusChassis()},{signal:i}),rt?.addEventListener("click",()=>{m("tick"),U(.55,"click"),t.scrollToSlide(4)},{signal:i}),o(f);const G=document.createElement("div");G.className="wing-app-panel wing-app-panel--right",G.innerHTML=`
      <div class="wing-app-metrics wing-app-metrics--4">
        <div class="wing-app-metric">
          <span class="wing-app-metric-label">EVENTS</span>
          <span class="wing-app-metric-value" data-wing-stats-events>1,842</span>
        </div>
        <div class="wing-app-metric">
          <span class="wing-app-metric-label">STREAK</span>
          <span class="wing-app-metric-value" data-wing-stats-streak>44D</span>
        </div>
        <div class="wing-app-metric">
          <span class="wing-app-metric-label" data-wing-stats-m3-label>ACTIVE</span>
          <span class="wing-app-metric-value" data-wing-stats-m3-val>268D</span>
        </div>
        <div class="wing-app-metric">
          <span class="wing-app-metric-label" data-wing-stats-m4-label>TOP LANG</span>
          <span class="wing-app-metric-value" data-wing-stats-m4-val>TS 48%</span>
        </div>
      </div>
      <form class="wing-app-gh-form" data-wing-gh-form>
        <input
          type="text"
          class="wing-app-gh-input"
          data-wing-gh-input
          placeholder="github handle"
          aria-label="GitHub handle"
          autocomplete="off"
          autocapitalize="off"
          spellcheck="false"
        />
        <button type="submit" class="wing-app-gh-submit" data-wing-gh-submit>SYNC</button>
        <button type="button" class="wing-app-gh-clear" data-wing-gh-clear hidden>CLR</button>
      </form>
      <div class="wing-app-note">
        <span data-wing-stats-note-left>LOCAL TELEMETRY</span>
        <span data-wing-stats-note-right>UPTIME 914D</span>
      </div>
    `;const Z=G.querySelector("[data-wing-stats-events]"),pt=G.querySelector("[data-wing-stats-streak]"),lt=G.querySelector("[data-wing-stats-m3-label]"),et=G.querySelector("[data-wing-stats-m3-val]"),ft=G.querySelector("[data-wing-stats-m4-label]"),dt=G.querySelector("[data-wing-stats-m4-val]"),yt=G.querySelector("[data-wing-gh-form]"),ut=G.querySelector("[data-wing-gh-input]"),vt=G.querySelector("[data-wing-gh-submit]"),g=G.querySelector("[data-wing-gh-clear]"),tt=G.querySelector("[data-wing-stats-note-left]"),nt=G.querySelector("[data-wing-stats-note-right]");return ut?.addEventListener("keydown",I=>{I.stopPropagation()},{signal:i}),ut?.addEventListener("keyup",I=>{I.stopPropagation()},{signal:i}),yt?.addEventListener("submit",I=>{I.preventDefault();const J=ut?.value.trim()??"";m("latch"),U(.75,"latch"),t.stats.syncGithub(J||void 0),ut?.blur(),t.focusChassis()},{signal:i}),g?.addEventListener("click",()=>{t.stats.resetLocal(),ut&&(ut.value=""),m("tick"),U(.5,"click"),t.focusChassis()},{signal:i}),{leftEl:f,rightEl:G,update:()=>{const I=t.stats.getState(),J=I.languages[0]??{name:"TS",pct:48},V=I.source==="github"&&!!I.handle;P.forEach(Tt=>{const Rt=Tt.dataset.wingStatsLens===I.lens;Tt.dataset.active=String(Rt),Tt.setAttribute("aria-pressed",String(Rt))});const bt=Y.get("activity"),Mt=Y.get("languages"),Ct=Y.get("repos");bt&&(bt.textContent=ye(I.events)),Mt&&(Mt.textContent=`${J.name} ${J.pct}%`),Ct&&(Ct.textContent=`${I.publicRepos}R`),at&&(at.textContent=I.syncing?"SYNCING...":"SYNC GITHUB",at.dataset.active=String(V||I.syncing)),r==="stats"&&R&&(R.textContent=V?`GITHUB @${I.handle}`:"LOCAL"),Z&&(Z.textContent=ye(I.events)),pt&&(pt.textContent=`${I.streak}D`),V?(lt&&(lt.textContent="REPOS"),et&&(et.textContent=String(I.publicRepos)),ft&&(ft.textContent="★ STARS"),dt&&(dt.textContent=ye(I.totalStars))):(lt&&(lt.textContent="REPOS/ACT"),et&&(et.textContent=`${I.activeDays}D`),ft&&(ft.textContent="TOP LANG"),dt&&(dt.textContent=`${J.name} ${J.pct}%`)),ut&&document.activeElement!==ut&&(ut.value=I.handle||""),vt&&(vt.textContent=I.syncing?"...":"SYNC"),g&&(g.hidden=!(V||I.handle)),tt&&(tt.textContent=I.error?I.error:V?`@${I.handle} · ${I.recentCommits} COMMITS`:"LOCAL TELEMETRY"),nt&&(nt.textContent=V?`${I.followers} FOLLOWERS`:`UPTIME ${I.uptimeDays}D`)}}},A=()=>{const f=document.createElement("div");f.className="wing-app-panel wing-app-panel--left",f.innerHTML=`
      <div class="wing-app-list" role="group" aria-label="终端快捷命令">
        ${Vn.map(G=>`
          <button type="button" class="wing-app-btn" data-wing-cmd="${H(G.cmd)}">
            <span class="wing-app-btn-lead">
              <span class="wing-app-num">${G.num}</span>
              <span class="wing-app-title">${H(G.label)}</span>
            </span>
            <span class="wing-app-val">RUN</span>
          </button>
        `).join("")}
      </div>
      ${be()}
    `,f.querySelectorAll("[data-wing-cmd]").forEach(G=>{G.addEventListener("click",()=>{const Z=G.dataset.wingCmd;Z&&(m("tick"),U(.55,"click"),t.bus.emit("term:exec",{cmd:Z}),t.focusChassis())},{signal:i})}),o(f);const P=document.createElement("div");P.className="wing-app-panel wing-app-panel--right";const Y=t.proc.list();P.innerHTML=`
      <div class="wing-app-proc-list" data-wing-proc-list>
        ${Y.map(G=>`
          <div class="wing-app-proc-row" data-wing-pid="${G.pid}">
            <span class="wing-app-num">${String(G.pid).padStart(2,"0")}</span>
            <span class="wing-app-proc-name" data-proc-name>${H(G.name)}</span>
            <span class="wing-app-proc-detail" data-proc-detail>${H(G.detail||"")}</span>
            <span class="wing-app-proc-act">
              <span class="wing-app-badge" data-proc-state data-tone="${G.state==="RUNNING"?"accent":"muted"}">${G.state}</span>
              <button type="button" class="wing-app-proc-kill" data-wing-kill="${G.pid}" hidden>KILL</button>
            </span>
          </div>
        `).join("")}
      </div>
      <div class="wing-app-divider"></div>
      <div class="wing-app-section">
        <span class="wing-app-label">VFS QUICK CAT</span>
        <div class="wing-app-chips">
          ${_n.map(G=>`
            <button type="button" class="wing-app-chip" data-wing-cat="${H(G)}">${H(G)}</button>
          `).join("")}
        </div>
      </div>
    `;const at=new Map;return P.querySelectorAll("[data-wing-pid]").forEach(G=>{const Z=Number(G.dataset.wingPid),pt=G.querySelector("[data-wing-kill]");pt?.addEventListener("click",()=>{const lt=t.proc.kill(Z);m(lt.ok?"latch":"tick"),lt.ok&&U(.8,"latch"),t.focusChassis()},{signal:i}),at.set(Z,{pid:Z,nameEl:G.querySelector("[data-proc-name]"),detailEl:G.querySelector("[data-proc-detail]"),stateEl:G.querySelector("[data-proc-state]"),killBtn:pt})}),P.querySelectorAll("[data-wing-cat]").forEach(G=>{G.addEventListener("click",()=>{const Z=G.dataset.wingCat;Z&&(m("tick"),U(.5,"click"),t.bus.emit("term:exec",{cmd:`cat ${Z}`}),t.focusChassis())},{signal:i})}),{leftEl:f,rightEl:P,update:()=>{const G=t.proc.list();for(const Z of G){const pt=at.get(Z.pid);if(!pt)continue;pt.nameEl&&pt.nameEl.textContent!==Z.name&&(pt.nameEl.textContent=Z.name);const lt=Z.detail||"";pt.detailEl&&pt.detailEl.textContent!==lt&&(pt.detailEl.textContent=lt);const et=Z.killable&&Z.state==="RUNNING"&&(Z.pid===2||Z.pid===3);pt.stateEl&&(pt.stateEl.textContent!==Z.state&&(pt.stateEl.textContent=Z.state),pt.stateEl.dataset.tone=Z.state==="RUNNING"?"accent":"muted",pt.stateEl.hidden=et),pt.killBtn&&(pt.killBtn.hidden=!et)}}}},S=()=>{const f=document.createElement("div");f.className="wing-app-panel wing-app-panel--left",f.innerHTML=`
      <div class="wing-app-list" role="group" aria-label="UNIT-07 照护指令">
        <button type="button" class="wing-app-btn" data-wing-pet="feed">
          <span class="wing-app-btn-lead">
            <span class="wing-app-num">01</span>
            <span class="wing-app-title">FEED</span>
          </span>
          <span class="wing-app-val">+22 EN</span>
        </button>
        <button type="button" class="wing-app-btn" data-wing-pet="ping">
          <span class="wing-app-btn-lead">
            <span class="wing-app-num">02</span>
            <span class="wing-app-title">PING</span>
          </span>
          <span class="wing-app-val">+10 XP</span>
        </button>
        <button type="button" class="wing-app-btn" data-wing-pet="sleep" data-active="false">
          <span class="wing-app-btn-lead">
            <span class="wing-app-num">03</span>
            <span class="wing-app-title" data-wing-pet-sleep-label>SLEEP</span>
          </span>
          <span class="wing-app-val" data-wing-pet-sleep-state>AWAKE</span>
        </button>
        <button type="button" class="wing-app-btn" data-wing-pet="cat">
          <span class="wing-app-btn-lead">
            <span class="wing-app-num">04</span>
            <span class="wing-app-title">CAT /sys/pet.json</span>
          </span>
          <span class="wing-app-val">TERM</span>
        </button>
      </div>
      ${be()}
    `;const P=f.querySelector('[data-wing-pet="sleep"]'),Y=f.querySelector("[data-wing-pet-sleep-label]"),at=f.querySelector("[data-wing-pet-sleep-state]");f.querySelector('[data-wing-pet="feed"]')?.addEventListener("click",()=>{t.pet.feed(),m("tick"),U(.75,"tick"),t.focusChassis()},{signal:i}),f.querySelector('[data-wing-pet="ping"]')?.addEventListener("click",()=>{t.pet.ping(),m("tick"),U(.65,"tick"),t.focusChassis()},{signal:i}),P?.addEventListener("click",()=>{t.pet.toggleSleep(),m("latch"),U(.8,"latch"),t.focusChassis()},{signal:i}),f.querySelector('[data-wing-pet="cat"]')?.addEventListener("click",()=>{m("latch"),U(.6,"click"),t.bus.emit("term:exec",{cmd:"cat /sys/pet.json"}),t.focusChassis()},{signal:i}),o(f);const rt=document.createElement("div");rt.className="wing-app-panel wing-app-panel--right",rt.innerHTML=`
      <div class="wing-app-bio-head">
        <span class="wing-app-metric-value" data-wing-pet-lvl>LVL 01</span>
        <span class="wing-app-badge" data-wing-pet-mood data-tone="muted">IDLE</span>
      </div>
      <div class="wing-app-bar-group">
        <div class="wing-app-bar-head">
          <span class="wing-app-label">XP</span>
          <span class="wing-app-val" data-wing-pet-xp-text>0 / 100</span>
        </div>
        <div class="wing-app-bar-track" aria-hidden="true">
          <span class="wing-app-bar-fill" data-wing-pet-xp-bar data-tone="accent" style="width: 0%;"></span>
        </div>
      </div>
      <div class="wing-app-bar-group">
        <div class="wing-app-bar-head">
          <span class="wing-app-label">ENERGY</span>
          <span class="wing-app-val" data-wing-pet-en-text>82%</span>
        </div>
        <div class="wing-app-bar-track" aria-hidden="true">
          <span class="wing-app-bar-fill" data-wing-pet-en-bar data-tone="default" style="width: 82%;"></span>
        </div>
      </div>
      <div class="wing-app-kv-grid">
        <div class="wing-app-kv">
          <span class="wing-app-label">FEEDS</span>
          <span class="wing-app-val" data-wing-pet-feeds>00</span>
        </div>
        <div class="wing-app-kv">
          <span class="wing-app-label">LAST ACTION</span>
          <span class="wing-app-val" data-wing-pet-last>BOOT</span>
        </div>
      </div>
    `;const G=rt.querySelector("[data-wing-pet-lvl]"),Z=rt.querySelector("[data-wing-pet-mood]"),pt=rt.querySelector("[data-wing-pet-xp-text]"),lt=rt.querySelector("[data-wing-pet-xp-bar]"),et=rt.querySelector("[data-wing-pet-en-text]"),ft=rt.querySelector("[data-wing-pet-en-bar]"),dt=rt.querySelector("[data-wing-pet-feeds]"),yt=rt.querySelector("[data-wing-pet-last]");return{leftEl:f,rightEl:rt,update:()=>{const vt=t.pet.getState(),g=M(vt);P&&(P.dataset.active=String(vt.sleeping)),Y&&(Y.textContent=vt.sleeping?"WAKE":"SLEEP"),at&&(at.textContent=vt.sleeping?"SLEEPING":"AWAKE"),G&&(G.textContent=`LVL ${String(vt.level).padStart(2,"0")}`),Z&&(Z.textContent=g,Z.dataset.tone=g==="GROOVE"||g==="HAPPY"||g==="FOCUSED"?"accent":"muted");const tt=Math.min(100,Math.max(0,Math.round(vt.xp/Math.max(1,vt.xpMax)*100)));pt&&(pt.textContent=`${vt.xp} / ${vt.xpMax}`),lt&&(lt.style.width=`${tt}%`);const nt=Math.min(100,Math.max(0,Math.round(vt.energy)));et&&(et.textContent=`${nt}%`),ft&&(ft.style.width=`${nt}%`,ft.dataset.tone=nt<=25?"accent":vt.sleeping?"muted":"default"),dt&&(dt.textContent=String(vt.feedCount).padStart(2,"0")),yt&&(yt.textContent=vt.lastAction)}}},v=()=>{const f=document.createElement("div");f.className="wing-app-panel wing-app-panel--left",f.innerHTML=`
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
      ${be()}
    `;const P=[...f.querySelectorAll("[data-wing-arcade]")];P.forEach(ft=>{ft.addEventListener("click",()=>{const dt=ft.dataset.wingArcade;dt&&(m("click"),U(.65,"click"),t.bus.emit("arcade:cmd",{action:dt}),t.focusChassis())},{signal:i})}),o(f);const Y=document.createElement("div");Y.className="wing-app-panel wing-app-panel--right",Y.innerHTML=`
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
    `;const at=Y.querySelector("[data-wing-arcade-hi-t]"),rt=Y.querySelector("[data-wing-arcade-hi-m]"),G=Y.querySelector("[data-wing-arcade-score]"),Z=Y.querySelector("[data-wing-arcade-phase]"),pt=Y.querySelector("[data-wing-arcade-keymap]");let lt="";return{leftEl:f,rightEl:Y,update:()=>{if(P.forEach(dt=>{const yt=dt.dataset.wingArcade;let ut;c.phase==="menu"?ut=yt==="menu":c.game==="tetris"?ut=yt==="launch-tetris":ut=yt==="launch-mario",dt.dataset.active=String(ut)}),at&&(at.textContent=ve(c.hiTetris)),rt&&(rt.textContent=ve(c.hiMario)),G&&(G.textContent=ve(c.score)),Z){const dt=c.game==="tetris"?"TETRIS":"MARIO·07";Z.textContent=c.phase==="menu"?"ROM MENU":c.phase==="over"?`${dt} · OVER`:`${dt} · LIVE`}const ft=`${c.phase}:${c.game}`;pt&&ft!==lt&&(lt=ft,c.phase==="menu"?pt.innerHTML=`
            <div class="wing-app-keymap-row"><span class="wing-app-key">←→ / ↑↓</span><span>SELECT ROM</span></div>
            <div class="wing-app-keymap-row"><span class="wing-app-key">ENT / 1·2</span><span>BOOT CARTRIDGE</span></div>
            <div class="wing-app-keymap-row"><span class="wing-app-key">BACK</span><span>RETURN MAIN</span></div>
          `:c.phase==="over"?pt.innerHTML=`
            <div class="wing-app-keymap-row"><span class="wing-app-key">ENT / R</span><span>RETRY ROM</span></div>
            <div class="wing-app-keymap-row"><span class="wing-app-key">BACK</span><span>ROM MENU</span></div>
          `:c.game==="tetris"?pt.innerHTML=`
            <div class="wing-app-keymap-row"><span class="wing-app-key">←→</span><span>MOVE</span><span class="wing-app-key">↑</span><span>ROTATE</span></div>
            <div class="wing-app-keymap-row"><span class="wing-app-key">↓</span><span>SOFT DROP</span><span class="wing-app-key">ENT</span><span>HARD DROP</span></div>
            <div class="wing-app-keymap-row"><span class="wing-app-key">BACK</span><span>ROM MENU</span></div>
          `:pt.innerHTML=`
            <div class="wing-app-keymap-row"><span class="wing-app-key">←→ HOLD</span><span>RUN</span><span class="wing-app-key">↑ / ENT</span><span>JUMP</span></div>
            <div class="wing-app-keymap-row"><span class="wing-app-key">?</span><span>COIN</span><span class="wing-app-key">FLAG</span><span>CLEAR</span></div>
            <div class="wing-app-keymap-row"><span class="wing-app-key">BACK</span><span>ROM MENU</span></div>
          `)}}},q=()=>{const f=document.createElement("div");f.className="wing-app-panel wing-app-panel--left",f.innerHTML=`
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
      ${be()}
    `;const P=f.querySelector("[data-wing-sys-vol]"),Y=f.querySelector("[data-wing-sys-theme]"),at=f.querySelector("[data-wing-sys-fx]"),rt=f.querySelector("[data-wing-sys-scan]");f.querySelector('[data-wing-sys="volume"]')?.addEventListener("click",()=>{(Gt()>=.99?Je(0):$e(1))>0&&m("tick"),U(.7,"latch"),$(),t.focusChassis()},{signal:i}),f.querySelector('[data-wing-sys="chassis"]')?.addEventListener("click",()=>{m("toggle"),U(.9,"latch");const ut=document.querySelector("[data-theme-toggle]");ut?ut.click():(document.documentElement.classList.toggle("dark"),window.dispatchEvent(new CustomEvent("archive:theme-change"))),b!==null&&window.clearTimeout(b),b=window.setTimeout(()=>{b=null,C||$()},25),t.focusChassis()},{signal:i}),f.querySelector('[data-wing-sys="fx"]')?.addEventListener("click",()=>{He(),m("tick"),U(1,"shutter"),$(),t.focusChassis()},{signal:i}),f.querySelector('[data-wing-sys="scanline"]')?.addEventListener("click",()=>{t.setScanlinesEnabled(!t.getScanlinesEnabled()),m("toggle"),U(.6,"click"),$(),t.focusChassis()},{signal:i}),f.querySelector('[data-wing-sys="standby"]')?.addEventListener("click",()=>{m("shutter"),U(.95,"shutter"),t.openBootDeck()},{signal:i}),o(f);const G=document.createElement("div");G.className="wing-app-panel wing-app-panel--right",G.innerHTML=`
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
        <span data-wing-diag-coords>${H(t.payload?.coords??"31.23°N 121.47°E")}</span>
        <span>VFS RW · ONLINE</span>
      </div>
    `;const Z=G.querySelector("[data-wing-diag-up]"),pt=G.querySelector("[data-wing-diag-pids]"),lt=G.querySelector("[data-wing-diag-vfs]"),et=G.querySelector("[data-wing-diag-vol]"),ft=G.querySelector("[data-wing-diag-theme]"),dt=G.querySelector("[data-wing-diag-fx]");return{leftEl:f,rightEl:G,update:()=>{const vt=typeof document<"u"&&document.documentElement.classList.contains("dark")?"907X":"TP-7",g=Math.round(Gt()*100),tt=g>0?`${g}%`:"MUTE",nt=Ks(),ct=t.getScanlinesEnabled()?"ON":"OFF",I=t.stats.getState().uptimeDays??t.payload?.exposure.uptimeDays??914,J=t.proc.list(),V=J.filter(bt=>bt.state==="RUNNING").length;P&&(P.textContent=tt),Y&&(Y.textContent=vt),at&&(at.textContent=nt),rt&&(rt.textContent=ct),Z&&(Z.textContent=`${I}D`),pt&&(pt.textContent=`${V} / ${J.length}`),lt&&(lt.textContent=String(p)),et&&(et.textContent=tt),ft&&(ft.textContent=vt),dt&&(dt.textContent=nt)}}},W=f=>{const P=x.get(f);if(P)return P;let Y;switch(f){case"home":Y=z();break;case"stats":Y=E();break;case"term":Y=A();break;case"pet":Y=S();break;case"arcade":Y=v();break;case"sys":Y=q();break}return x.set(f,Y),Y},$=()=>{C||!Ke(r)||x.get(r)?.update()},K=(f=t.getActiveApp())=>{if(C)return;if(r=f,!Ke(f)){s.hidden=!1,u.hidden=!1,n.hidden=!0,h.hidden=!0,O&&(O.hidden=!1),delete n.dataset.wingApp,delete h.dataset.wingApp,a&&(a.textContent="INDEX"),l&&(l.textContent="04 CH");const rt=k||!N;k=!1,L=null,rt&&(y?.(),N&&D()),N=!0;return}f==="home"&&(d=t.getFocusedHomeApp().index);const P=!k||L!==f;k=!0,s.hidden=!0,u.hidden=!0,n.hidden=!1,h.hidden=!1,O&&(O.hidden=!0),n.dataset.wingApp=f,h.dataset.wingApp=f;const Y=Yn[f];a&&(a.textContent=Y.leftTitle),l&&(l.textContent=Y.leftMeta),F&&(F.textContent=Y.rightTag),R&&(R.textContent=Y.rightStatus);const at=W(f);L!==f&&(L=f,n.replaceChildren(at.leftEl),h.replaceChildren(at.rightEl)),at.update(),P&&N&&D(),N=!0},st=()=>{if(!C){for(C=!0,b!==null&&(window.clearTimeout(b),b=null);T.length>0;){const f=T.pop();try{f?.()}catch{}}gt?.disconnect(),_.abort(),x.clear(),n.innerHTML="",h.innerHTML="",delete n.dataset.wingApp,delete h.dataset.wingApp}};let gt=null;return j.aborted?(st(),{sync:()=>{},destroy:()=>{}}):(j.addEventListener("abort",st,{once:!0}),T.push(t.bus.on("app:open",({app:f})=>{K(f)}),t.bus.on("home:focus",({index:f})=>{d=f,r==="home"&&$()}),t.stats.subscribe(()=>{(r==="home"||r==="stats"||r==="sys")&&$()}),t.pet.subscribe(()=>{(r==="home"||r==="pet")&&$()}),t.proc.subscribe(()=>{(r==="home"||r==="term"||r==="sys"||r==="pet")&&$()}),t.vfs.subscribe(f=>{if(p=Ws(t.vfs),f==="/arcade/scores.json"){const P=We(t.vfs);c={...c,hiTetris:Math.max(c.hiTetris,P.hiTetris),hiMario:Math.max(c.hiMario,P.hiMario)}}(r==="home"||r==="term"||r==="sys"||r==="arcade")&&$()}),t.bus.on("arcade:state",f=>{c=f,(r==="home"||r==="arcade")&&$()}),t.bus.on("arcade:score",()=>{const f=We(t.vfs);c={...c,hiTetris:Math.max(c.hiTetris,f.hiTetris),hiMario:Math.max(c.hiMario,f.hiMario)},(r==="home"||r==="arcade")&&$()}),t.bus.on("sys:scanlines",()=>{(r==="home"||r==="sys")&&$()}),Js(()=>{(r==="home"||r==="sys")&&$()})),typeof window<"u"&&(window.addEventListener("liz07:fx-change",()=>{(r==="home"||r==="sys")&&$()},{signal:i}),window.addEventListener("archive:theme-change",()=>{(r==="home"||r==="sys")&&$()},{signal:i})),typeof document<"u"&&typeof MutationObserver<"u"&&(gt=new MutationObserver(()=>{(r==="home"||r==="sys")&&$()}),gt.observe(document.documentElement,{attributes:!0,attributeFilter:["class"]})),K(r),{sync:K,destroy:st})}const Le=["01 · SELECTED","02 · WRITING","03 · FIELD","04 · EXPOSURE"];let os=null,Re=null;function la(){const e=document.getElementById("island-console-hub");if(!e||e===Re)return;const t=e.querySelector("[data-hh-screen]"),s=e.querySelector("[data-lizos-viewport]");if(!t||!s)return;Re=e,os?.();const n=new AbortController,{signal:a}=n;let l=null;try{e.dataset.hhPayload&&(l=JSON.parse(e.dataset.hhPayload))}catch{}const u=e.querySelector("[data-wing-left-blog]"),h=e.querySelector("[data-wing-left-app]"),F=e.querySelector("[data-wing-left-title]"),R=e.querySelector("[data-wing-left-meta]"),O=e.querySelector("[data-wing-right-blog]"),y=e.querySelector("[data-wing-right-app]"),D=e.querySelector("[data-right-status]"),j=e.querySelector("[data-wing-blog-return]"),_=[...e.querySelectorAll("[data-island-ch]")],i=[...e.querySelectorAll("[data-island-panel]")],T=e.querySelector("[data-island-channel-tag]"),x=e.querySelector("[data-wing-glider]"),C=e.querySelector("[data-sel-code]"),r=e.querySelector("[data-sel-counter]"),L=e.querySelector("[data-sel-kind]"),k=e.querySelector("[data-sel-link]"),N=e.querySelector("[data-sel-title]"),b=e.querySelector("[data-sel-summary]"),d=e.querySelector("[data-sel-meta]"),w=[...e.querySelectorAll("[data-sel-dot]")],c=[...e.querySelectorAll("[data-right-ch][data-right-row]")],p=e.querySelector("[data-hub-clock]"),M=e.querySelector("[data-hub-sound-state]"),o=e.querySelector("[data-hub-chassis-state]"),z=e.querySelector('[data-ambient-canvas="hub"]'),E=e.querySelector("[data-fx-toggle]"),A=e.querySelector("[data-fx-label]"),S=e.querySelector("[data-tape-module]"),v=e.querySelector("[data-tape-slab]"),q=e.querySelector("[data-tape-toggle]"),W=e.querySelector("[data-tape-code]"),$=e.querySelector("[data-tape-title]"),K=e.querySelector("[data-tape-time]"),st=e.querySelector("[data-tape-scrub]"),gt=e.querySelector("[data-tape-fill]"),f=e.querySelector("[data-tape-thumb]"),P=e.querySelector("[data-tape-prev]"),Y=e.querySelector("[data-tape-next]"),at=[...e.querySelectorAll("[data-tape-bar]")],rt=e.querySelector("[data-hh-chassis]"),G=e.querySelector("[data-hh-scanlines]"),Z=e.querySelector("[data-lizos-mode]"),pt=e.querySelector("[data-lizos-daemon-gh]"),lt=e.querySelector("[data-lizos-boot]"),et=e.querySelector("[data-lizos-clock]"),ft=e.querySelector("[data-lizos-loader]"),dt=e.querySelector("[data-lizos-loader-label]"),yt=e.querySelector("[data-lizos-loader-fill]"),ut=e.querySelector("[data-lizos-app-menu]"),vt=e.querySelector("[data-lizos-toast]"),g=e.querySelector("[data-lizos-dock-osd]"),tt=[...e.querySelectorAll("[data-hh-btn]")],nt=e.querySelector("[data-hh-jog]"),ct=e.querySelector("[data-hh-jog-rotor]"),I=z?ha(z,{variant:"hub",pointerTarget:e}):()=>{},J=de();let V=null,bt=null,Mt=null,Ct=null,Tt=null,Rt=null,ot=0;const Wt=[0,0,0,0],ie=(B=te())=>Pt.find(X=>X.id===B)?.label??B.toUpperCase(),ee=()=>l?.frames&&l.frames.length>0?l.frames:l?[{code:l.selectedCode,title:l.selectedTitle,summary:l.selectedSummary,meta:l.selectedMeta,url:l.selectedUrl||"/writing",kind:"6×6 FRAME"}]:[],it=B=>{const X=_[B];!X||!x||X.offsetHeight>0&&(x.style.setProperty("--glider-y",`${X.offsetTop}px`),x.style.setProperty("--glider-h",`${X.offsetHeight}px`),x.dataset.ready="true")},Xt=()=>{Rt!==null&&window.clearTimeout(Rt),e.dataset.calloutPulse="true",Rt=window.setTimeout(()=>{Rt=null,a.aborted||delete e.dataset.calloutPulse},420)},Oe=()=>{const B=ee(),X=Math.max(0,Math.min(Math.max(0,B.length-1),Wt[0]??0)),mt=B[X];if(mt){if(C&&(C.textContent=mt.code),r&&(r.textContent=`0${X+1} / 0${B.length}`),L){const ht=(mt.kind||"").trim().toUpperCase();L.textContent=ht.startsWith("MODULE")?ht:"6×6 VIEWFINDER"}k&&(k.href=mt.url||"/writing"),N&&(N.textContent=mt.title),b&&(b.textContent=mt.summary||mt.meta),d&&(d.textContent=mt.meta)}w.forEach((ht,wt)=>{ht.dataset.active=String(wt===X)}),c.forEach(ht=>{const wt=Number(ht.dataset.rightCh||-1),xt=Number(ht.dataset.rightRow||-1),zt=Math.max(0,Wt[wt]??0);ht.dataset.focused=String(wt===ot&&xt===zt)})},Lt=(B,X,mt=!1)=>{const ht=_.length||4,wt=(B%ht+ht)%ht;ot=wt,X!==void 0&&Number.isFinite(X)&&(Wt[wt]=Math.max(0,X)),e.dataset.activeCh=String(wt),T&&!O?.hidden&&(T.textContent=Le[wt]||Le[0]),_.forEach((xt,zt)=>{const It=zt===wt;xt.dataset.active=String(It),xt.setAttribute("aria-selected",String(It))}),it(wt),i.forEach((xt,zt)=>{xt.dataset.active=String(zt===wt)}),Oe(),mt&&Xt()},we=()=>{V!==null&&(window.clearTimeout(V),V=null),bt!==null&&(window.clearTimeout(bt),bt=null),Mt!==null&&(window.cancelAnimationFrame(Mt),Mt=null)},Se=(B,X,mt=220)=>{we(),!(!ft||Nt())&&(dt&&(dt.textContent=B),yt&&(yt.style.transition="none",yt.style.width="0%"),ft.dataset.loading="true",Mt=window.requestAnimationFrame(()=>{Mt=null,yt&&(yt.style.transition=`width ${Math.max(120,mt-30)}ms cubic-bezier(0.22, 1, 0.36, 1)`,yt.style.width="100%")}),V=window.setTimeout(()=>{V=null,a.aborted},Math.round(mt*.45)),bt=window.setTimeout(()=>{bt=null,a.aborted||(ft.dataset.loading="false")},mt))},Ee=B=>{try{fa(B)}catch{window.location.href=B}},oe=B=>{window.dispatchEvent(new CustomEvent("field07:go-slide",{detail:{index:B}}))},Ft=()=>{window.dispatchEvent(new CustomEvent("field07:open-boot"))},Q=jn({screenEl:t,viewportEl:s,apps:[Xa(),Ka(),ln(),un(),sn(),Va(),dn()],payload:l,initialApp:"home",chassisEl:rt,modeLabelEl:Z,clockEl:et,bootEl:lt,daemonGhEl:pt,dockOsdEl:g,toastEl:vt,appMenuEl:ut,scanlinesEl:G,navigate:Ee,scrollToSlide:oe,openBootDeck:Ft,syncRightWingChannel:(B,X)=>Lt(B,X,!0),tape:{getState:()=>J.getState(),getMeterLevels:()=>J.getMeterLevels(),toggle:()=>J.toggle(),prev:()=>J.prev(),next:()=>J.next(),subscribe:B=>J.subscribe(B)}}),Et=u&&h&&O&&y?Wn({host:Q.host,leftBlogEl:u,leftAppEl:h,leftHeadTitleEl:F,leftHeadMetaEl:R,rightBlogEl:O,rightAppEl:y,rightTagEl:T,rightStatusEl:D,blogReturnEl:j,onReturnToBlog:()=>{T&&(T.textContent=Le[ot]||Le[0]),D&&(D.textContent="SIGNAL"),window.requestAnimationFrame(()=>{a.aborted||it(ot)})},pulseCallouts:Xt,signal:a}):null;Et?.sync();let Bt=!1;try{Bt=window.sessionStorage.getItem("field07-booted")==="1"}catch{}Bt&&lt?.dataset.active!=="true"&&Q.host.playWakeSequence(!1);const $t=(B=te())=>{const X=document.documentElement.classList.contains("dark"),mt=Math.round(Gt()*100);A&&(A.textContent=ie(B)),M&&(M.textContent=mt>0?"ON":"MUTE"),o&&(o.textContent=X?"907X":"TP-7")};$t(),E?.addEventListener("click",()=>{const B=He(),X=ie(B);$t(B),m("tick"),U(1,"shutter"),Se(`APPLYING // FX·${X}`,()=>{},220)},{signal:a}),window.addEventListener("liz07:fx-change",B=>{const X=B.detail;$t(X?.mode||te())},{signal:a}),window.addEventListener("field07:boot-entered",()=>{Ct!==null&&window.clearTimeout(Ct),e.dataset.dockAnim="entering",Q.host.playWakeSequence(!0),Ct=window.setTimeout(()=>{Ct=null,delete e.dataset.dockAnim},650)},{signal:a});const ne=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Shanghai",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1}),pe=()=>{p&&(p.textContent=ne.format(new Date))};pe();const le=window.setInterval(pe,1e3),se=B=>{e.querySelectorAll("[data-hh-legend]").forEach(X=>{X.dataset.hot=String(!!(B&&X.dataset.hhLegend===B))})},jt=B=>{if(!B)return;const X=[...e.querySelectorAll(`[data-hh-legend="${B}"]`)];X.length&&(Tt!==null&&window.clearTimeout(Tt),X.forEach(mt=>{mt.dataset.pressed="true"}),Tt=window.setTimeout(()=>{Tt=null,a.aborted||X.forEach(mt=>{delete mt.dataset.pressed})},170))};tt.forEach(B=>{const X=B.dataset.hhBtn||"",mt=B.dataset.hhOsd||"",ht=B.dataset.hhGroup||null;if(mt){const wt=()=>{const zt=Q.getOsd(X,mt);Q.showOsd(zt||null),se(zt?ht:null)},xt=()=>{Q.showOsd(null),se(null)};B.addEventListener("pointerenter",wt,{signal:a}),B.addEventListener("pointerleave",xt,{signal:a}),B.addEventListener("focus",wt,{signal:a}),B.addEventListener("blur",xt,{signal:a})}if(X==="left"||X==="right"){let wt=!1;const xt=()=>{wt&&(wt=!1,Q.handleDpadHold(X,!1))};B.addEventListener("pointerdown",zt=>{zt.button===0&&(wt=!0,Q.handleDpadHold(X,!0))},{signal:a}),B.addEventListener("pointerup",xt,{signal:a}),B.addEventListener("pointercancel",xt,{signal:a}),B.addEventListener("pointerleave",xt,{signal:a})}B.addEventListener("click",wt=>{jt(ht),X==="up"||X==="down"||X==="left"||X==="right"?Q.handleDpad(X):X==="return"?Q.handleBack():X==="exec"?Q.handleConfirm():X==="focus-term"?(U(.85,"click"),Q.isDrawerOpen()&&Q.toggleDrawer(!1),Q.getActiveApp()==="term"?(m("tick"),Q.goBack()):(m("tick"),Q.openApp("term",{pushHistory:!0}))):X==="menu"&&(U(.85,"click"),Q.toggleDrawer()),wt.detail>0&&(Q.showOsd(null),se(null),B.blur(),rt?.focus({preventScroll:!0}))},{signal:a})}),rt?.addEventListener("keydown",B=>{const X=B.target;X&&(X.tagName==="INPUT"||X.tagName==="TEXTAREA")||X?.closest("[data-hh-jog]")||Q.handleKeyDown(B)},{signal:a}),rt?.addEventListener("keyup",B=>{const X=B.target;X&&(X.tagName==="INPUT"||X.tagName==="TEXTAREA")||X?.closest("[data-hh-jog]")||Q.handleKeyUp(B)},{signal:a});let qt=0,ue=!1,Yt=0,re=null,fe=0,xe=!1;const ra=78,Vt=B=>{qt=B,ct&&(ct.style.transform=`rotate(${B.toFixed(1)}deg)`)},ca=()=>{at.forEach(B=>{B.style.transform="scaleY(0.24)"})};let ls="",rs="",cs="",ds=-1,ps="";const Pe=B=>{const X=Math.max(0,Math.min(1,B.progress)),mt=X*100,ht=Math.round(mt),wt=String(B.playing);wt!==ls&&(ls=wt,t.dataset.playing=wt,S&&(S.dataset.playing=wt),v&&(v.dataset.playing=wt),nt&&(nt.dataset.playing=wt),q&&(q.setAttribute("aria-pressed",wt),q.setAttribute("aria-label",B.playing?"暂停播放":"播放磁带音轨")),B.playing||ca()),B.track.id!==rs&&(rs=B.track.id,W&&(W.textContent=B.track.code),$&&($.textContent=B.track.title));const xt=`${Xe(B.currentTime)} / ${Xe(B.duration)}`;if(xt!==cs&&(cs=xt,K&&(K.textContent=xt)),ht!==ds){ds=ht;const It=String(ht);nt&&nt.setAttribute("aria-valuenow",It),st&&st.setAttribute("aria-valuenow",It)}const zt=X.toFixed(4);zt!==ps&&(ps=zt,gt&&(gt.style.transform=`scaleX(${zt})`),f&&(f.style.left=`${mt.toFixed(2)}%`))},ke=()=>{re!==null&&(window.cancelAnimationFrame(re),re=null),fe=0,ct&&delete ct.dataset.spinning},us=B=>{if(a.aborted||document.hidden){ke();return}const X=fe>0?Math.min(.05,Math.max(.001,(B-fe)/1e3)):1/60;fe=B;const mt=J.getState();if(Pe(mt),mt.playing){const ht=J.getMeterLevels(),wt=[.35+.25*Math.sin(B*.009),.42+.3*Math.sin(B*.012+1.1),.3+.22*Math.sin(B*.015+2.2)];at.forEach((xt,zt)=>{const It=Math.max(.2,Math.min(1,ht[zt]>.02?.24+ht[zt]*.76:wt[zt]??.3));xt.style.transform=`scaleY(${It.toFixed(3)})`})}!Nt()&&!ue?(mt.playing?Yt+=(ra-Yt)*Math.min(1,X*8.5):(Yt*=Math.exp(-X*4.8),Math.abs(Yt)<.8&&(Yt=0)),Yt>.1?(ct&&(ct.dataset.spinning="true"),Vt((qt+Yt*X)%36e4)):!mt.playing&&ct&&delete ct.dataset.spinning):ct&&delete ct.dataset.spinning,mt.playing||Math.abs(Yt)>.8?re=window.requestAnimationFrame(us):ke()},Be=()=>{re===null&&!document.hidden&&(fe=0,re=window.requestAnimationFrame(us))};Pe(J.getState()),J.getState().playing&&Be();const da=J.subscribe(B=>{a.aborted||(Pe(B),(B.playing||Math.abs(Yt)>.8)&&Be())});if(q?.addEventListener("click",()=>{J.toggle(),m("click"),jt("jog"),Xt(),U(.85,"latch")},{signal:a}),P?.addEventListener("click",()=>{J.prev(),m("tick"),Xt(),U(.55,"tick"),Nt()||Vt(qt-28)},{signal:a}),Y?.addEventListener("click",()=>{J.next(),m("tick"),Xt(),U(.55,"tick"),Nt()||Vt(qt+28)},{signal:a}),st){let B=J.getState().progress;const X=ht=>{const wt=st.getBoundingClientRect();if(wt.width<=0)return;const xt=Math.min(1,Math.max(0,(ht-wt.left)/wt.width)),zt=xt-B;B=xt,J.seekProgress(xt),!Nt()&&Math.abs(zt)>.001&&Vt(qt+zt*360)};st.addEventListener("pointerdown",ht=>{if(ht.button===0){xe=!0,B=J.getState().progress;try{st.setPointerCapture(ht.pointerId)}catch{}X(ht.clientX),m("microTick")}},{signal:a}),st.addEventListener("pointermove",ht=>{xe&&X(ht.clientX)},{signal:a});const mt=ht=>{if(xe){xe=!1;try{st.hasPointerCapture(ht.pointerId)&&st.releasePointerCapture(ht.pointerId)}catch{}}};st.addEventListener("pointerup",mt,{signal:a}),st.addEventListener("pointercancel",mt,{signal:a}),st.addEventListener("keydown",ht=>{ht.key==="ArrowRight"||ht.key==="ArrowUp"?(ht.preventDefault(),J.scrubByDeltaSec(5),m("microTick"),Nt()||Vt(qt+20)):ht.key==="ArrowLeft"||ht.key==="ArrowDown"?(ht.preventDefault(),J.scrubByDeltaSec(-5),m("microTick"),Nt()||Vt(qt-20)):(ht.key==="Enter"||ht.key===" ")&&(ht.preventDefault(),J.toggle(),m("click"),jt("jog"))},{signal:a})}if(nt&&ct){const B=nt.dataset.hhOsd||"REEL · 单击播放/暂停 · 旋转搓带调进度",X=()=>{Q.showOsd(B),se("jog")},mt=()=>{Q.showOsd(null),se(null)};nt.addEventListener("pointerenter",X,{signal:a}),nt.addEventListener("pointerleave",mt,{signal:a}),nt.addEventListener("focus",X,{signal:a}),nt.addEventListener("blur",mt,{signal:a});let ht=0,wt=0,xt=0,zt=!1,It=0;const hs=St=>{const _t=nt.getBoundingClientRect(),Ht=_t.left+_t.width/2,ua=_t.top+_t.height/2;return Math.atan2(St.clientY-ua,St.clientX-Ht)*180/Math.PI};nt.addEventListener("pointerdown",St=>{if(St.button===0){ue=!0,zt=!1,wt=St.clientX,xt=St.clientY,ht=hs(St),It=0,ct.dataset.dragging="true";try{nt.setPointerCapture(St.pointerId)}catch{}}},{signal:a}),nt.addEventListener("pointermove",St=>{if(!ue)return;Math.hypot(St.clientX-wt,St.clientY-xt)>4&&(zt=!0);const _t=hs(St);let Ht=_t-ht;Ht>180&&(Ht-=360),Ht<-180&&(Ht+=360),ht=_t,Vt(qt+Ht),It+=Ht,J.scrubByDeltaSec(Ht/360*24),Math.abs(It)>=18&&(m("microTick"),U(.4,"tick"),It=0)},{signal:a});const gs=St=>{if(ue){ue=!1,delete ct.dataset.dragging;try{nt.hasPointerCapture(St.pointerId)&&nt.releasePointerCapture(St.pointerId)}catch{}zt||(J.toggle(),m("click"),jt("jog"),Xt(),U(.8,"latch")),document.activeElement===nt&&nt.blur()}};nt.addEventListener("pointerup",gs,{signal:a}),nt.addEventListener("pointercancel",gs,{signal:a});let ms=0;nt.addEventListener("wheel",St=>{if(Math.abs(St.deltaY)<4)return;St.preventDefault(),St.stopPropagation();const _t=Date.now();if(_t-ms<70)return;ms=_t;const Ht=St.deltaY>=0?1:-1;J.scrubByDeltaSec(Ht*3),Vt(qt+Ht*18),m("microTick"),U(.35,"tick")},{passive:!1,signal:a}),nt.addEventListener("keydown",St=>{St.key==="ArrowRight"||St.key==="ArrowUp"?(St.preventDefault(),J.scrubByDeltaSec(5),Vt(qt+20),m("microTick")):St.key==="ArrowLeft"||St.key==="ArrowDown"?(St.preventDefault(),J.scrubByDeltaSec(-5),Vt(qt-20),m("microTick")):(St.key==="Enter"||St.key===" ")&&(St.preventDefault(),J.toggle(),m("click"),jt("jog"),U(.8,"latch"))},{signal:a})}const pa=ma(()=>$t()),fs=new MutationObserver(()=>$t());fs.observe(document.documentElement,{attributes:!0,attributeFilter:["class"]}),window.addEventListener("archive:theme-change",()=>$t(),{signal:a}),_.forEach(B=>{const X=Number(B.dataset.islandCh||0);B.addEventListener("pointerenter",()=>{Q.getActiveApp()==="archive"&&Lt(X,void 0,!1)},{signal:a}),B.addEventListener("focus",()=>{Q.getActiveApp()==="archive"&&Lt(X,void 0,!1)},{signal:a}),B.addEventListener("click",()=>{Q.getActiveApp()==="archive"&&(Lt(X,void 0,!0),m("click"),U(.65,"click"))},{signal:a})}),w.forEach((B,X)=>{B.addEventListener("click",()=>{Q.getActiveApp()==="archive"&&(Lt(0,X,!0),m("tick"),U(.45,"tick"))},{signal:a})}),c.forEach(B=>{const X=Number(B.dataset.rightCh||0),mt=Number(B.dataset.rightRow||0);B.addEventListener("pointerenter",()=>{Q.getActiveApp()==="archive"&&Lt(X,mt,!1)},{signal:a}),B.addEventListener("focus",()=>{Q.getActiveApp()==="archive"&&Lt(X,mt,!1)},{signal:a}),B.tagName==="BUTTON"&&B.addEventListener("click",()=>{Q.getActiveApp()==="archive"&&(Lt(X,mt,!0),m("tick"),U(.45,"tick"))},{signal:a})}),e.querySelectorAll("[data-hub-jump]").forEach(B=>{B.addEventListener("click",()=>{m("tick"),oe(ot+1)},{signal:a})}),e.querySelector("[data-hub-scroll-down]")?.addEventListener("click",()=>{m("tick"),oe(1)},{signal:a}),Lt(0,0,!1),window.requestAnimationFrame(()=>{a.aborted||it(ot)}),document.fonts?.ready?.then(()=>{a.aborted||it(ot)}),window.addEventListener("resize",()=>it(ot),{signal:a}),document.addEventListener("visibilitychange",()=>{document.hidden?ke():!a.aborted&&(J.getState().playing||Math.abs(Yt)>.8)&&Be()},{signal:a}),os=()=>{Et?.destroy(),Q.destroy(),ke(),da(),I(),we(),Ct!==null&&(window.clearTimeout(Ct),Ct=null),Tt!==null&&(window.clearTimeout(Tt),Tt=null),Rt!==null&&(window.clearTimeout(Rt),Rt=null),window.clearInterval(le),n.abort(),pa(),fs.disconnect(),Re=null}}document.addEventListener("astro:page-load",la);document.addEventListener("astro:before-swap",()=>{os?.(),Re=null});document.readyState!=="loading"&&la();
