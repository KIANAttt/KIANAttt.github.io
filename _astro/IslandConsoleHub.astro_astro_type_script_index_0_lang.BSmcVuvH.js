import{n as ha}from"./router.2W7FzLmj.js";import{e as U,g as be,c as Oe,a as te,F as Pt,s as Js,f as Ze,m as ga}from"./tape-player.BLrLr8M3.js";import{p as y,b as Zs,t as Qs,a as $e,g as Gt,c as Qe,d as ma,s as ya}from"./sound.CevPWB1g.js";import{p as Nt}from"./motion.BCyKbBJC.js";import"./site.C8XhkuuN.js";const De="lizos-hi-tetris",ae=10,Dt=18,va=.45,ba=12,wa=.16,Ea=.165,bs=.048,ws=.045,Sa=["I","O","T","S","Z","J","L"],xa={I:[[[0,1],[1,1],[2,1],[3,1]],[[2,0],[2,1],[2,2],[2,3]],[[0,2],[1,2],[2,2],[3,2]],[[1,0],[1,1],[1,2],[1,3]]],O:[[[1,0],[2,0],[1,1],[2,1]],[[1,0],[2,0],[1,1],[2,1]],[[1,0],[2,0],[1,1],[2,1]],[[1,0],[2,0],[1,1],[2,1]]],T:[[[1,0],[0,1],[1,1],[2,1]],[[1,0],[1,1],[2,1],[1,2]],[[0,1],[1,1],[2,1],[1,2]],[[1,0],[0,1],[1,1],[1,2]]],S:[[[1,0],[2,0],[0,1],[1,1]],[[1,0],[1,1],[2,1],[2,2]],[[1,1],[2,1],[0,2],[1,2]],[[0,0],[0,1],[1,1],[1,2]]],Z:[[[0,0],[1,0],[1,1],[2,1]],[[2,0],[1,1],[2,1],[1,2]],[[0,1],[1,1],[1,2],[2,2]],[[1,0],[0,1],[1,1],[0,2]]],J:[[[0,0],[0,1],[1,1],[2,1]],[[1,0],[2,0],[1,1],[1,2]],[[0,1],[1,1],[2,1],[2,2]],[[1,0],[1,1],[0,2],[1,2]]],L:[[[2,0],[0,1],[1,1],[2,1]],[[1,0],[1,1],[1,2],[2,2]],[[0,1],[1,1],[2,1],[0,2]],[[0,0],[1,0],[1,1],[1,2]]]},ka={I:"#FFFFFF",O:"#E5EAF0",T:"#C8D1DC",S:"#A3AEBC",Z:"#8E99A8",J:"#7B8696",L:"#D7DEE7"},za=[[[0,0],[-1,0],[-1,-1],[0,2],[-1,2]],[[0,0],[1,0],[1,1],[0,-2],[1,-2]],[[0,0],[1,0],[1,-1],[0,2],[1,2]],[[0,0],[-1,0],[-1,1],[0,-2],[-1,-2]]],Ma=[[[0,0],[-2,0],[1,0],[-2,1],[1,-2]],[[0,0],[-1,0],[2,0],[-1,-2],[2,1]],[[0,0],[2,0],[-1,0],[2,-1],[-1,2]],[[0,0],[1,0],[-2,0],[1,2],[-2,-1]]],Ta=[0,100,300,500,800];function Ge(){if(typeof window>"u")return 0;try{const e=window.localStorage.getItem(De),t=e?Number(e):0;return Number.isFinite(t)&&t>0?Math.floor(t):0}catch{return 0}}function je(e){if(!(typeof window>"u"))try{window.localStorage.setItem(De,String(Math.floor(e)))}catch{}}function ze(e,t,s,n,a,l){const p=Math.min(l,n*.5,a*.5);if(p<=.4){e.fillRect(t,s,n,a);return}e.beginPath(),e.moveTo(t+p,s),e.lineTo(t+n-p,s),e.quadraticCurveTo(t+n,s,t+n,s+p),e.lineTo(t+n,s+a-p),e.quadraticCurveTo(t+n,s+a,t+n-p,s+a),e.lineTo(t+p,s+a),e.quadraticCurveTo(t,s+a,t,s+a-p),e.lineTo(t,s+p),e.quadraticCurveTo(t,s,t+p,s),e.closePath(),e.fill()}function Me(e,t,s,n,a,l,p,g){const F=Math.max(0,Math.floor(n)),L=String(F).padStart(a,"0"),H=String(F),v=F===0?Math.max(0,a-1):Math.max(0,L.length-H.length);e.font=l,e.textBaseline="top";let D=t;if(v>0){const _=L.slice(0,v);e.fillStyle=g,e.fillText(_,D,s),D+=e.measureText(_).width}const Y=L.slice(v);e.fillStyle=p,e.fillText(Y,D,s)}class Aa{grid=[];bag=[];curKind="T";nextKind="I";curX=3;curY=0;curRot=0;score=0;lines=0;level=1;hiScore=Ge();newHi=!1;ended=!1;gravityAccum=0;lockAccum=0;lockResets=0;isGrounded=!1;clearingRows=[];flashTimer=0;dpadLeft=!1;dpadRight=!1;keyLeft=!1;keyRight=!1;keyDown=!1;activeHorizDir=0;dasAccum=0;arrAccum=0;dasTriggered=!1;downAccum=0;callbacks;constructor(t){this.callbacks=t,this.resetBoard()}setHighScore(t){const s=Math.max(0,Math.floor(Number.isFinite(t)?t:0));s>this.hiScore&&(this.hiScore=s,je(this.hiScore))}getHighScore(){return this.hiScore=Math.max(this.hiScore,Ge()),this.hiScore}getScore(){return this.score}getLines(){return this.lines}getLevel(){return this.level}isEnded(){return this.ended}start(){this.hiScore=Math.max(this.hiScore,Ge()),this.newHi=!1,this.score=0,this.lines=0,this.level=1,this.ended=!1,this.clearingRows=[],this.flashTimer=0,this.clearHolds(),this.resetBoard(),this.bag=[],this.fillBag(),this.nextKind=this.drawFromBag(),this.spawnNextPiece(),this.callbacks.onScoreChange?.(this.score,this.lines,this.level)}clearHolds(){this.dpadLeft=!1,this.dpadRight=!1,this.keyLeft=!1,this.keyRight=!1,this.keyDown=!1,this.activeHorizDir=0,this.dasAccum=0,this.arrAccum=0,this.dasTriggered=!1,this.downAccum=0}resetBoard(){this.grid=Array.from({length:Dt},()=>Array(ae).fill(null))}fillBag(){const t=[...Sa];for(let s=t.length-1;s>0;s--){const n=Math.floor(Math.random()*(s+1)),a=t[s];t[s]=t[n],t[n]=a}this.bag.push(...t)}drawFromBag(){return this.bag.length<=2&&this.fillBag(),this.bag.shift()??"T"}spawnNextPiece(){if(this.curKind=this.nextKind,this.nextKind=this.drawFromBag(),this.curRot=0,this.curX=3,this.curY=this.curKind==="I"?-1:0,this.gravityAccum=0,this.lockAccum=0,this.lockResets=0,this.isGrounded=!1,!this.canPlace(this.curX,this.curY,this.curRot))if(this.canPlace(this.curX,this.curY-1,this.curRot))this.curY-=1;else{this.triggerGameOver();return}this.isGrounded=!this.canPlace(this.curX,this.curY+1,this.curRot)}getCells(t,s){return xa[t][(s%4+4)%4]}canPlace(t,s,n){const a=this.getCells(this.curKind,n);for(const[l,p]of a){const g=t+l,F=s+p;if(g<0||g>=ae||F>=Dt||F>=0&&this.grid[F][g]!==null)return!1}return!0}getGhostY(){let t=this.curY;for(;this.canPlace(this.curX,t+1,this.curRot);)t++;return t}getGravityIntervalSec(){return Math.max(.095,.72*Math.pow(.84,this.level-1))}onPieceManipulated(){const t=!this.canPlace(this.curX,this.curY+1,this.curRot);t&&this.lockResets<ba?(this.lockAccum=0,this.lockResets++):t||(this.lockAccum=0),this.isGrounded=t}moveX(t){return this.ended||this.clearingRows.length>0||!this.canPlace(this.curX+t,this.curY,this.curRot)?!1:(this.curX+=t,this.onPieceManipulated(),y("microTick"),!0)}rotate(t){if(this.ended||this.clearingRows.length>0)return!1;if(this.curKind==="O")return y("microTick"),!0;const s=this.curRot,n=s+t+4&3,a=this.curKind==="I"?Ma:za,l=t===1?a[s]:a[n];for(const[p,g]of l){const F=t===1?p:-p,L=t===1?g:-g;if(this.canPlace(this.curX+F,this.curY+L,n))return this.curX+=F,this.curY+=L,this.curRot=n,this.onPieceManipulated(),y("tick"),!0}return!1}softDrop(t=!0){return this.ended||this.clearingRows.length>0?!1:this.canPlace(this.curX,this.curY+1,this.curRot)?(this.curY+=1,this.gravityAccum=0,this.addScore(1),this.isGrounded=!this.canPlace(this.curX,this.curY+1,this.curRot),t&&y("microTick"),!0):!1}hardDrop(){if(this.ended||this.clearingRows.length>0)return;const t=this.getGhostY(),s=Math.max(0,t-this.curY);this.curY=t,s>0&&this.addScore(s*2),this.lockCurrentPiece()}lockCurrentPiece(){const t=this.getCells(this.curKind,this.curRot);let s=!1;for(const[a,l]of t){const p=this.curX+a,g=this.curY+l;g<0?s=!0:g<Dt&&p>=0&&p<ae&&(this.grid[g][p]=this.curKind)}if(s){this.triggerGameOver();return}const n=[];for(let a=0;a<Dt;a++)this.grid[a].every(l=>l!==null)&&n.push(a);n.length>0?(this.clearingRows=n,this.flashTimer=wa,y("shutter"),U(n.length>=4?1.25:.9,"shutter")):(y("latch"),this.spawnNextPiece())}finishLineClear(){const t=this.clearingRows.length;if(t<=0)return;const s=new Set(this.clearingRows),n=this.grid.filter((l,p)=>!s.has(p));for(;n.length<Dt;)n.unshift(Array(ae).fill(null));this.grid=n,this.clearingRows=[];const a=(Ta[Math.min(4,t)]??800)*this.level;this.lines+=t,this.level=1+Math.floor(this.lines/10),this.addScore(a),this.callbacks.onLinesCleared?.(a,t),this.spawnNextPiece()}addScore(t){t<=0||(this.score+=t,this.score>this.hiScore&&(this.hiScore=this.score,this.newHi=!0,je(this.hiScore),this.callbacks.onHighScore?.(this.hiScore)),this.callbacks.onScoreChange?.(this.score,this.lines,this.level))}triggerGameOver(){this.ended=!0,this.clearHolds(),this.score>this.hiScore&&(this.hiScore=this.score,this.newHi=!0,je(this.hiScore),this.callbacks.onHighScore?.(this.hiScore)),y("shutter"),U(.95,"shutter"),this.callbacks.onGameOver(this.score,this.hiScore,this.newHi)}syncHorizHold(){const t=this.dpadLeft||this.keyLeft,s=this.dpadRight||this.keyRight,n=t&&!s?-1:s&&!t?1:0;n!==this.activeHorizDir&&(this.activeHorizDir=n,this.dasAccum=0,this.arrAccum=0,this.dasTriggered=!1)}step(t){if(!this.ended){if(this.clearingRows.length>0){this.flashTimer-=t,this.flashTimer<=0&&this.finishLineClear();return}if(this.activeHorizDir!==0)if(!this.dasTriggered)this.dasAccum+=t,this.dasAccum>=Ea&&(this.dasTriggered=!0,this.arrAccum=0,this.moveX(this.activeHorizDir));else for(this.arrAccum+=t;this.arrAccum>=bs&&(this.arrAccum-=bs,!!this.moveX(this.activeHorizDir)););if(this.keyDown)for(this.downAccum+=t;this.downAccum>=ws&&(this.downAccum-=ws,!!this.softDrop(!1)););if(this.isGrounded=!this.canPlace(this.curX,this.curY+1,this.curRot),this.isGrounded)this.lockAccum+=t,this.lockAccum>=va&&this.lockCurrentPiece();else{this.lockAccum=0,this.gravityAccum+=t;const s=this.getGravityIntervalSec();for(;this.gravityAccum>=s;)if(this.gravityAccum-=s,this.canPlace(this.curX,this.curY+1,this.curRot))this.curY+=1;else{this.isGrounded=!0;break}}}}onDpad(t){return this.ended?!1:t==="left"?(this.moveX(-1),!0):t==="right"?(this.moveX(1),!0):t==="up"?(this.rotate(1),!0):t==="down"?(this.softDrop(!0),!0):!1}onDpadHold(t,s){t==="left"?this.dpadLeft=s:this.dpadRight=s,this.syncHorizHold()}onConfirm(){return this.ended?!1:(this.hardDrop(),!0)}onKeyDown(t){if(this.ended)return!1;const s=t.key;return s==="ArrowLeft"||s==="a"||s==="A"?(t.preventDefault(),t.repeat||(this.keyLeft=!0,this.syncHorizHold(),this.moveX(-1)),!0):s==="ArrowRight"||s==="d"||s==="D"?(t.preventDefault(),t.repeat||(this.keyRight=!0,this.syncHorizHold(),this.moveX(1)),!0):s==="ArrowUp"||s==="w"||s==="W"?(t.preventDefault(),t.repeat||this.rotate(1),!0):s==="z"||s==="Z"||s==="q"||s==="Q"?(t.preventDefault(),t.repeat||this.rotate(-1),!0):s==="ArrowDown"||s==="s"||s==="S"?(t.preventDefault(),t.repeat||(this.keyDown=!0,this.downAccum=0,this.softDrop(!0)),!0):s===" "?(t.preventDefault(),t.repeat||this.hardDrop(),!0):!1}onKeyUp(t){const s=t.key;s==="ArrowLeft"||s==="a"||s==="A"?(this.keyLeft=!1,this.syncHorizHold()):s==="ArrowRight"||s==="d"||s==="D"?(this.keyRight=!1,this.syncHorizHold()):(s==="ArrowDown"||s==="s"||s==="S")&&(this.keyDown=!1,this.downAccum=0)}render(t,s,n){t.fillStyle="#07080A",t.fillRect(0,0,s,n);const a=Math.max(6,Math.floor((n-8)/Dt)),l=a*ae,p=a*Dt,g=Math.max(12,Math.min(20,Math.floor((s-l)*.12))),F=Math.min(138,Math.max(96,s-l-g-14)),L=l+g+F,H=Math.max(8,Math.floor((s-L)*.5)),v=Math.floor((n-p)*.5);t.fillStyle="#050608",t.fillRect(H,v,l,p),t.strokeStyle="rgba(142, 153, 168, 0.1)",t.lineWidth=1,t.beginPath();for(let A=1;A<ae;A++){const S=H+A*a+.5;t.moveTo(S,v),t.lineTo(S,v+p)}for(let A=1;A<Dt;A++){const S=v+A*a+.5;t.moveTo(H,S),t.lineTo(H+l,S)}if(t.stroke(),a>=10){t.fillStyle="rgba(142, 153, 168, 0.18)";for(let A=1;A<Dt;A++)for(let S=1;S<ae;S++)t.fillRect(H+S*a,v+A*a,1,1)}const D=this.grid[2].some(A=>A!==null)||this.grid[1].some(A=>A!==null);t.strokeStyle=D?"#E05320":"#4E5766",t.lineWidth=1.25,t.beginPath(),t.moveTo(H-.5,v),t.lineTo(H-.5,v+p+.5),t.lineTo(H+l+.5,v+p+.5),t.lineTo(H+l+.5,v),t.stroke(),t.strokeStyle=D?"rgba(224, 83, 32, 0.45)":"rgba(142, 153, 168, 0.16)",t.lineWidth=1,t.beginPath(),t.moveTo(H,v+.5),t.lineTo(H+l,v+.5),t.stroke();const Y=this.clearingRows.length>0?new Set(this.clearingRows):null,_=Y?Math.floor(this.flashTimer*24)%2===0:!1,i=a>=9?1.5:0;for(let A=0;A<Dt;A++){const S=Y?.has(A)??!1;for(let m=0;m<ae;m++){const q=this.grid[A][m];if(!q)continue;const X=H+m*a+1,N=v+A*a+1,K=a-2;S?(t.fillStyle=_?"#FFFFFF":"#E05320",ze(t,X,N,K,K,i)):(t.fillStyle=ka[q],ze(t,X,N,K,K,i),K>=7&&(t.fillStyle="rgba(7, 8, 10, 0.24)",t.fillRect(X+2,N+2,K-4,K-4),t.fillStyle="rgba(255, 255, 255, 0.35)",t.fillRect(X+1,N+1,K-2,1)))}}if(!this.ended&&this.clearingRows.length===0){const A=this.getCells(this.curKind,this.curRot),S=this.getGhostY();if(S>this.curY){t.save();for(const[m,q]of A){const X=this.curX+m,N=S+q;if(N<0||N>=Dt)continue;const K=H+X*a+1,tt=v+N*a+1,gt=a-2;t.fillStyle="rgba(224, 83, 32, 0.08)",t.fillRect(K,tt,gt,gt),t.strokeStyle="rgba(224, 83, 32, 0.65)",t.lineWidth=1,t.setLineDash([2,2]),t.strokeRect(K+.5,tt+.5,gt-1,gt-1)}t.restore()}t.save(),t.shadowColor="rgba(224, 83, 32, 0.55)",t.shadowBlur=7;for(const[m,q]of A){const X=this.curX+m,N=this.curY+q;if(N<0||N>=Dt)continue;const K=H+X*a+1,tt=v+N*a+1,gt=a-2;t.fillStyle="#E05320",ze(t,K,tt,gt,gt,i)}t.restore();for(const[m,q]of A){const X=this.curX+m,N=this.curY+q;if(N<0||N>=Dt)continue;const K=H+X*a+1,tt=v+N*a+1,gt=a-2;gt>=6&&(t.fillStyle="rgba(255, 255, 255, 0.42)",t.fillRect(K+1,tt+1,gt-2,1),t.fillRect(K+1,tt+1,1,gt-2))}}const T=H+l+g,E='"JetBrains Mono", ui-monospace, SFMono-Regular, monospace';let $=v;t.fillStyle="#6D7684",t.font=`600 7.5px ${E}`,t.textBaseline="top",t.fillText("SCORE",T,$),$+=10,Me(t,T,$,this.score,6,`700 17px ${E}`,"#FFFFFF","#464E5C"),$+=22,t.fillStyle="#1E222B",t.fillRect(T,$,F,1),$+=7,t.fillStyle="#6D7684",t.font=`600 7.5px ${E}`,t.fillText("NEXT",T,$),$+=10;const r=Math.max(6,Math.min(9,a-1)),C=F,b=r*3+10;t.fillStyle="#050608",t.fillRect(T,$,C,b),t.strokeStyle="#1E222B",t.lineWidth=1,t.strokeRect(T+.5,$+.5,C-1,b-1);const R=this.getCells(this.nextKind,0);let w=4,d=0,x=4,c=0;for(const[A,S]of R)A<w&&(w=A),A>d&&(d=A),S<x&&(x=S),S>c&&(c=S);const u=(d-w+1)*r,z=(c-x+1)*r,o=T+Math.floor((C-u)*.5)-w*r,M=$+Math.floor((b-z)*.5)-x*r;for(const[A,S]of R){const m=o+A*r+1,q=M+S*r+1,X=r-2;t.fillStyle="#E05320",ze(t,m,q,X,X,1),X>=5&&(t.fillStyle="rgba(255, 255, 255, 0.38)",t.fillRect(m+1,q+1,X-2,1))}$+=b+10;const k=T+Math.floor(F*.56);t.fillStyle="#6D7684",t.font=`600 7.5px ${E}`,t.fillText("LINES",T,$),t.fillText("LVL",k,$),$+=10,Me(t,T,$,this.lines,3,`700 13px ${E}`,"#F3F5F8","#464E5C"),Me(t,k,$,this.level,2,`700 13px ${E}`,this.level>1?"#E05320":"#FFFFFF","#464E5C"),$+=20,t.fillStyle="#E05320",t.font=`600 7.5px ${E}`,t.fillText("HI",T,$),$+=10,Me(t,T,$,this.hiScore,6,`700 13px ${E}`,"#E05320","rgba(224, 83, 32, 0.36)")}}const Ne="lizos-hi-mario",Jt=140,ce=13,Tt=11,Zt=129,Ca=new Set(["G","B","?","U","S","[","]","{","}"]),Qt=.72,Ot=.92,Te=7.8,La=42,Fa=36,Ra=26,$a=8,Da=-15.4,Na=33,Ia=2.15,Ha=18,Es=.09,Oa=.09,Pa=Array.from({length:34},(e,t)=>({x:(t*37+11)%160*.9,y:1.4+(t*23+7)%58*.1,bright:t%5===0,accent:t%13===0})),Ba=[{col:5,row:2.6,span:2},{col:17,row:2,span:3},{col:32,row:3.1,span:2},{col:48,row:2.2,span:3},{col:65,row:2.9,span:2},{col:82,row:2.1,span:3},{col:100,row:3,span:2},{col:118,row:2.3,span:3}],qa=[{col:3,w:5,h:2.1},{col:19,w:3.4,h:1.4},{col:37,w:5.4,h:2.3},{col:58,w:4.2,h:1.7},{col:83,w:5,h:2},{col:107,w:4.4,h:1.8}];function Ye(){if(typeof window>"u")return 0;try{const e=window.localStorage.getItem(Ne),t=e?Number(e):0;return Number.isFinite(t)&&t>0?Math.floor(t):0}catch{return 0}}function Ve(e){if(!(typeof window>"u"))try{window.localStorage.setItem(Ne,String(Math.floor(e)))}catch{}}function Ua(e,t,s,n,a,l,p,g){const F=Math.max(0,Math.floor(a)),L=String(F).padStart(l,"0"),H=String(F).length,v=F===0?Math.max(0,l-1):Math.max(0,L.length-H);let D=t;if(e.fillStyle="#6D7684",e.fillText(n,D,s),D+=e.measureText(n).width,v>0){const Y=L.slice(0,v);e.fillStyle=g,e.fillText(Y,D,s),D+=e.measureText(Y).width}e.fillStyle=p,e.fillText(L.slice(v),D,s)}class Ga{grid=[];enemies=[];coinsPop=[];scorePopups=[];debris=[];bumps=[];px=2.5;py=Tt-Ot;vx=0;vy=0;facing=1;grounded=!0;coyoteTimer=0;jumpBufferTimer=0;jumpHeld=!1;tapJumpHoldTimer=0;walkAnim=0;camX=0;maxPx=2.5;score=0;coins=0;hiScore=Ye();newHi=!1;phase="playing";clearTimer=0;flagSlideFrac=0;flagGrabStartY=3;dpadLeft=!1;dpadRight=!1;keyLeft=!1;keyRight=!1;tapNudgeTimer=0;tapNudgeDir=0;callbacks;constructor(t){this.callbacks=t,this.buildCourse()}setHighScore(t){const s=Math.max(0,Math.floor(Number.isFinite(t)?t:0));s>this.hiScore&&(this.hiScore=s,Ve(this.hiScore))}getHighScore(){return this.hiScore=Math.max(this.hiScore,Ye()),this.hiScore}getScore(){return this.score}getCoins(){return this.coins}getDistPct(){return Math.max(0,Math.min(100,Math.round((this.maxPx-2.5)/(Zt-2.5)*100)))}isEnded(){return this.phase==="ended"}start(){this.hiScore=Math.max(this.hiScore,Ye()),this.newHi=!1,this.score=0,this.coins=0,this.phase="playing",this.clearTimer=0,this.flagSlideFrac=0,this.px=2.5,this.py=Tt-Ot,this.vx=0,this.vy=0,this.facing=1,this.grounded=!0,this.coyoteTimer=Es,this.jumpBufferTimer=0,this.jumpHeld=!1,this.tapJumpHoldTimer=0,this.walkAnim=0,this.camX=0,this.maxPx=2.5,this.coinsPop=[],this.scorePopups=[],this.debris=[],this.bumps=[],this.clearHolds(),this.buildCourse(),this.callbacks.onHudChange?.(this.score,this.coins,0)}clearHolds(){this.dpadLeft=!1,this.dpadRight=!1,this.keyLeft=!1,this.keyRight=!1,this.jumpHeld=!1,this.tapJumpHoldTimer=0,this.tapNudgeTimer=0,this.tapNudgeDir=0}buildCourse(){const t=Array.from({length:ce},()=>Array(Jt).fill(".")),s=new Set([42,43,76,77,78,95,96]);for(let p=0;p<Jt;p++)s.has(p)||(t[Tt][p]="G",t[Tt+1][p]="G");const n=(p,g,F)=>{g>=0&&g<ce&&p>=0&&p<Jt&&(t[g][p]=F)},a=(p,g)=>{const F=Tt-g;n(p,F,"["),n(p+1,F,"]");for(let L=F+1;L<Tt;L++)n(p,L,"{"),n(p+1,L,"}")};n(10,8,"?"),n(14,8,"B"),n(15,8,"?"),n(16,8,"B"),n(17,8,"?"),n(18,8,"B"),n(16,5,"?"),a(22,2),a(30,3),n(26,7,"?"),n(40,8,"B"),n(41,8,"?"),n(44,8,"B"),n(45,8,"B");for(let p=52;p<=59;p++)n(p,8,p===54||p===57?"?":"B");for(let p=61;p<=66;p++)n(p,5,p===63?"?":"B");n(68,8,"?"),a(72,2),n(77,7,"?"),n(80,8,"B"),n(81,8,"?"),n(82,8,"B"),a(89,2),n(92,8,"?"),a(100,3),n(104,8,"?"),n(105,8,"B"),n(106,8,"?");for(let p=0;p<4;p++)for(let g=0;g<=p;g++)n(110+p,Tt-1-g,"S");for(let p=0;p<5;p++){const g=Math.min(4,p+1);for(let F=0;F<g;F++)n(117+p,Tt-1-F,"S")}n(Zt,Tt-1,"S"),this.grid=t;const l=[19,26,36,48,55,63,69,84,92,105,115];this.enemies=l.map((p,g)=>({id:g,x:p,y:Tt-.84,vx:g%2===0?-2.05:-2.3,w:.82,h:.84,active:p<28,alive:!0,squashTimer:0}))}isSolid(t,s){if(t<0||t>=Jt)return!0;if(s<0||s>=ce)return!1;const n=this.grid[s]?.[t]??".";return Ca.has(n)}addScore(t){t<=0||(this.score+=t,this.score>this.hiScore&&(this.hiScore=this.score,this.newHi=!0,Ve(this.hiScore),this.callbacks.onHighScore?.(this.hiScore)),this.callbacks.onHudChange?.(this.score,this.coins,this.getDistPct()))}pressJump(t){this.phase==="playing"&&(this.jumpBufferTimer=Oa,t?this.jumpHeld=!0:(this.tapJumpHoldTimer=.22,this.jumpHeld=!0))}releaseJump(){this.jumpHeld=!1,this.tapJumpHoldTimer=0}handleHeadBump(t,s){const n=this.grid[s]?.[t];if(n)if(n==="?")this.grid[s][t]="U",this.bumps.push({col:t,row:s,timer:.14}),this.coins+=1,this.coinsPop.push({x:t+.5,y:s-.2,vy:-7.4,life:.46,maxLife:.46}),this.scorePopups.push({x:t+.5,y:s-.85,text:"+100",color:"#E05320",life:.55,maxLife:.55}),this.addScore(100),this.callbacks.onAwardPoints?.(100,"coin"),y("latch"),U(.65,"tick");else if(n==="B"){this.grid[s][t]=".";const a=t+.5,l=s+.5,p=[[-2.4,-7.2],[2.4,-7.2],[-1.6,-4.4],[1.6,-4.4]];for(const[g,F]of p)this.debris.push({x:a,y:l,vx:g,vy:F,life:.55});this.addScore(50),y("tick")}else y("microTick")}triggerOutcome(t){this.phase!=="ended"&&(this.phase="ended",this.clearHolds(),this.score>this.hiScore&&(this.hiScore=this.score,this.newHi=!0,Ve(this.hiScore),this.callbacks.onHighScore?.(this.hiScore)),this.callbacks.onFinish(t,this.score,this.hiScore,this.newHi))}step(t){if(this.phase==="ended")return;if(this.updateEffects(t),this.phase==="clearing"){this.clearTimer+=t;const a=.65,l=Math.min(1,this.clearTimer/a);this.flagSlideFrac=l,this.py=this.flagGrabStartY+(Tt-1-Ot-this.flagGrabStartY)*l,this.clearTimer>=a&&this.triggerOutcome("STAGE CLEAR!");return}const s=t>.018?2:1,n=t/s;for(let a=0;a<s&&this.phase==="playing";a++)this.stepPhysics(n)}updateEffects(t){for(let s=this.coinsPop.length-1;s>=0;s--){const n=this.coinsPop[s];n.y+=n.vy*t,n.vy+=18*t,n.life-=t,n.life<=0&&this.coinsPop.splice(s,1)}for(let s=this.scorePopups.length-1;s>=0;s--){const n=this.scorePopups[s];n.y-=1.35*t,n.life-=t,n.life<=0&&this.scorePopups.splice(s,1)}for(let s=this.debris.length-1;s>=0;s--){const n=this.debris[s];n.x+=n.vx*t,n.y+=n.vy*t,n.vy+=26*t,n.life-=t,n.life<=0&&this.debris.splice(s,1)}for(let s=this.bumps.length-1;s>=0;s--){const n=this.bumps[s];n.timer-=t,n.timer<=0&&this.bumps.splice(s,1)}}stepPhysics(t){this.tapJumpHoldTimer>0&&(this.tapJumpHoldTimer-=t,this.tapJumpHoldTimer<=0&&(this.jumpHeld=!1)),this.tapNudgeTimer>0&&(this.tapNudgeTimer-=t,this.tapNudgeTimer<=0&&(this.tapNudgeDir=0));const s=this.dpadLeft||this.keyLeft||this.tapNudgeDir===-1,a=(this.dpadRight||this.keyRight||this.tapNudgeDir===1?1:0)-(s?1:0);if(a!==0){this.facing=a>0?1:-1;const v=this.grounded?La:Ra;this.vx+=a*v*t,this.vx>Te&&(this.vx=Te),this.vx<-Te&&(this.vx=-Te)}else{const v=this.grounded?Fa:$a;Math.abs(this.vx)<=v*t?this.vx=0:this.vx-=Math.sign(this.vx)*v*t}this.grounded?this.coyoteTimer=Es:this.coyoteTimer=Math.max(0,this.coyoteTimer-t),this.jumpBufferTimer>0&&(this.jumpBufferTimer=Math.max(0,this.jumpBufferTimer-t)),this.jumpBufferTimer>0&&this.coyoteTimer>0&&(this.vy=Da,this.grounded=!1,this.coyoteTimer=0,this.jumpBufferTimer=0,y("tick"));const l=this.vy<0&&!this.jumpHeld?Ia:1;this.vy=Math.min(Ha,this.vy+Na*l*t),this.px+=this.vx*t,this.px<.1&&(this.px=.1,this.vx=0),this.px>Jt-1-Qt&&(this.px=Jt-1-Qt,this.vx=0);const p=Math.floor(this.py+.06),g=Math.floor(this.py+Ot-.06);if(this.vx>0){const v=Math.floor(this.px+Qt);for(let D=p;D<=g;D++)if(this.isSolid(v,D)){this.px=v-Qt-.001,this.vx=0;break}}else if(this.vx<0){const v=Math.floor(this.px);for(let D=p;D<=g;D++)if(this.isSolid(v,D)){this.px=v+1+.001,this.vx=0;break}}const F=this.py+Ot;this.py+=this.vy*t,this.grounded=!1;const L=Math.floor(this.px+.06),H=Math.floor(this.px+Qt-.06);if(this.vy>=0){const v=Math.floor(this.py+Ot);for(let D=L;D<=H;D++)if(this.isSolid(D,v)){this.py=v-Ot,this.vy=0,this.grounded=!0;break}}else{const v=Math.floor(this.py);let D=-1,Y=-1;for(let _=L;_<=H;_++)if(this.isSolid(_,v)){const i=Math.min(this.px+Qt,_+1)-Math.max(this.px,_);i>Y&&(Y=i,D=_)}D>=0&&(this.py=v+1+.001,this.vy=.5,this.handleHeadBump(D,v))}if(this.grounded&&Math.abs(this.vx)>.4?this.walkAnim+=Math.abs(this.vx)*t*2.2:this.walkAnim=0,this.px>this.maxPx&&(this.maxPx=this.px,this.callbacks.onHudChange?.(this.score,this.coins,this.getDistPct())),this.py>ce+.6){y("shutter"),U(.95,"shutter"),this.triggerOutcome("GAME OVER");return}if(this.px+Qt>=Zt+.1&&this.px<=Zt+.85&&this.py+Ot>=2&&this.py<=Tt-.5){const v=Math.max(0,Math.min(1,(Tt-1-this.py)/(Tt-3))),D=Math.round((100+v*900)/50)*50;this.addScore(D),this.callbacks.onAwardPoints?.(D,"clear"),this.scorePopups.push({x:Zt+.4,y:this.py-.3,text:`+${D}`,color:"#E05320",life:.75,maxLife:.75}),this.phase="clearing",this.clearTimer=0,this.flagGrabStartY=Math.min(Tt-1-Ot,Math.max(2,this.py)),this.px=Zt+.1,this.vx=0,this.vy=0,y("shutter"),U(1.2,"shutter");return}for(const v of this.enemies){if(!v.alive){v.squashTimer>0&&(v.squashTimer-=t);continue}if(!v.active&&Math.abs(v.x-this.px)<16&&(v.active=!0),!v.active)continue;const D=v.x+v.vx*t,Y=v.vx>0?Math.floor(D+v.w):Math.floor(D),_=Math.floor(v.y+.4),i=this.isSolid(Y,Tt);this.isSolid(Y,_)||!i||D<1||D>Jt-3?v.vx=-v.vx:v.x=D;const E=this.px+Qt-.08>v.x+.06&&this.px+.08<v.x+v.w-.06,$=this.py+Ot>v.y+.06&&this.py+.06<v.y+v.h;if(E&&$)if(this.vy>0&&F<=v.y+.58)v.alive=!1,v.squashTimer=.28,this.py=v.y-Ot,this.vy=this.jumpHeld?-12.6:-9.8,this.grounded=!1,this.scorePopups.push({x:v.x+v.w*.5,y:v.y-.35,text:"+200",color:"#FFFFFF",life:.5,maxLife:.5}),this.addScore(200),this.callbacks.onAwardPoints?.(200,"stomp"),y("latch"),U(.7,"latch");else{y("shutter"),U(.95,"shutter"),this.triggerOutcome("GAME OVER");return}}}onDpad(t){return this.phase!=="playing"?!1:t==="up"?(this.pressJump(!1),!0):t==="left"||t==="right"?((t==="left"?this.dpadLeft:this.dpadRight)||(this.tapNudgeDir=t==="left"?-1:1,this.tapNudgeTimer=.11),!0):t==="down"?(!this.grounded&&this.vy<4&&(this.vy=4),!0):!1}onDpadHold(t,s){t==="left"?this.dpadLeft=s:this.dpadRight=s}onConfirm(){return this.phase!=="playing"?!1:(this.pressJump(!1),!0)}onKeyDown(t){if(this.phase!=="playing")return!1;const s=t.key;return s==="ArrowLeft"||s==="a"||s==="A"?(t.preventDefault(),this.keyLeft=!0,!0):s==="ArrowRight"||s==="d"||s==="D"?(t.preventDefault(),this.keyRight=!0,!0):s==="ArrowUp"||s==="w"||s==="W"||s===" "?(t.preventDefault(),t.repeat||this.pressJump(!0),!0):s==="ArrowDown"||s==="s"||s==="S"?(t.preventDefault(),!0):!1}onKeyUp(t){const s=t.key;s==="ArrowLeft"||s==="a"||s==="A"?this.keyLeft=!1:s==="ArrowRight"||s==="d"||s==="D"?this.keyRight=!1:(s==="ArrowUp"||s==="w"||s==="W"||s===" ")&&this.releaseJump()}render(t,s,n){t.fillStyle="#07080A",t.fillRect(0,0,s,n);const a=n/ce,l=s/a,p=Math.max(0,Math.min(Jt-l,this.px-l*.36));this.camX+=(p-this.camX)*.22;const g=performance.now();for(const c of Pa){const u=Math.round((c.x-this.camX*.15)%(l+6)*a),z=u<-4?u+Math.ceil((l+6)*a):u;if(z<0||z>s)continue;const o=Math.round(c.y*a);t.fillStyle=c.accent?"rgba(224, 83, 32, 0.45)":c.bright?"rgba(142, 153, 168, 0.32)":"rgba(142, 153, 168, 0.15)",t.fillRect(z,o,c.bright?2:1,c.bright?2:1)}for(const c of Ba){const u=Math.round((c.col-this.camX*.35)*a),z=Math.round(c.span*a);if(u+z<-8||u>s+8)continue;const o=Math.round(c.row*a),M=Math.max(5,Math.round(a*.65));t.fillStyle="#11151D",t.fillRect(u+Math.round(z*.22),o,Math.round(z*.56),Math.round(M*.55)),t.fillRect(u,o+Math.round(M*.35),z,Math.round(M*.65)),t.fillStyle="#262D3A",t.fillRect(u+Math.round(z*.24),o,Math.round(z*.52),1),t.fillRect(u+1,o+Math.round(M*.35),Math.round(z*.22),1),t.fillRect(u+Math.round(z*.76),o+Math.round(M*.35),Math.round(z*.22),1)}const F=Math.round(Tt*a);for(const c of qa){const u=Math.round((c.col-this.camX*.55)*a),z=Math.round(c.w*a);if(u+z<-8||u>s+8)continue;const o=Math.round(c.h*a),M=Math.round(o*.45),k=Math.round(o*.35),A=Math.max(3,o-M-k);t.fillStyle="#0D1016",t.fillRect(u,F-M,z,M),t.fillRect(u+Math.round(z*.16),F-M-k,Math.round(z*.68),k),t.fillRect(u+Math.round(z*.34),F-o,Math.round(z*.32),A),t.fillStyle="#1D222D",t.fillRect(u+Math.round(z*.34),F-o,Math.round(z*.32),1)}t.strokeStyle="rgba(142, 153, 168, 0.05)",t.lineWidth=1;const L=Math.floor(this.camX/4)*4;t.beginPath();for(let c=L;c<this.camX+l+4;c+=4){const u=Math.round((c-this.camX)*a)+.5;t.moveTo(u,18),t.lineTo(u,F)}t.stroke();const H=Math.max(0,Math.floor(this.camX)-1),v=Math.min(Jt-1,Math.ceil(this.camX+l)+1);if(Zt>=H-1&&Zt<=v+6){const c=Math.round((Zt+.45-this.camX)*a),u=Math.round(2*a),z=Math.round(10*a);t.fillStyle="#8E99A8",t.fillRect(c,u,2,z-u),t.fillStyle="#E05320",t.beginPath(),t.arc(c+1,u,Math.max(2.5,a*.19),0,Math.PI*2),t.fill();const o=Math.round((2.3+this.flagSlideFrac*(Tt-3.6-2.3))*a),M=Math.round(a*.9),k=Math.round(a*.6);t.fillStyle="#E05320",t.beginPath(),t.moveTo(c,o),t.lineTo(c-M,o+k*.5),t.lineTo(c,o+k),t.closePath(),t.fill();const A=Math.round((133-this.camX)*a),S=Math.round(3.4*a),m=Math.round(2.5*a),q=F-m;t.fillStyle="#12151C",t.fillRect(A,q,S,m),t.strokeStyle="#5E6878",t.lineWidth=1,t.strokeRect(A+.5,q+.5,S-1,m-1);const X=Math.max(3,Math.round(S*.2));for(let tt=0;tt<3;tt++){const gt=A+Math.round(tt*((S-X)/2));t.fillStyle="#252B36",t.fillRect(gt,q-3,X,3)}t.fillStyle="#E05320",t.fillRect(A+Math.floor(S*.5)-1,q+3,2,2);const N=Math.round(a*.95),K=Math.round(a*1.25);t.fillStyle="#07080A",t.fillRect(A+Math.floor((S-N)*.5),F-K,N,K)}const D=new Map;for(const c of this.bumps)D.set(`${c.col},${c.row}`,Math.sin(c.timer/.14*Math.PI)*a*.26);const Y=Math.floor(g/280)%2===0;for(let c=0;c<ce;c++)for(let u=H;u<=v;u++){const z=this.grid[c][u];if(z===".")continue;const o=Math.round((u-this.camX)*a),M=Math.round((u+1-this.camX)*a),k=D.get(`${u},${c}`)??0,A=Math.round(c*a-k),S=Math.round((c+1)*a-k),m=Math.max(1,M-o),q=Math.max(1,S-A);if(z==="G")t.fillStyle="#141820",t.fillRect(o,A,m,q),c===Tt?(t.fillStyle="#F3F5F8",t.fillRect(o,A,m,2),t.fillStyle="#5E6878",t.fillRect(o,A+2,m,1)):(t.fillStyle="#0E1117",t.fillRect(o+1,A+1,m-2,q-2)),t.fillStyle="#07080A",t.fillRect(o,A+Math.floor(q*.55),m,1),t.fillRect(o,A,1,q);else if(z==="B")t.fillStyle="#6D7684",t.fillRect(o+.5,A+.5,m-1,q-1),t.fillStyle="#F3F5F8",t.fillRect(o+1,A+1,m-2,1.5),t.fillStyle="#07080A",t.fillRect(o,A+Math.floor(q*.5),m,1),t.fillRect(o+Math.floor(m*.5),A,1,Math.floor(q*.5)),t.fillRect(o+Math.floor(m*.25),A+Math.floor(q*.5),1,Math.ceil(q*.5)),t.fillRect(o+Math.floor(m*.75),A+Math.floor(q*.5),1,Math.ceil(q*.5));else if(z==="?")t.fillStyle="#1E120B",t.fillRect(o+.5,A+.5,m-1,q-1),t.strokeStyle="#E05320",t.lineWidth=1,t.strokeRect(o+1,A+1,m-2,q-2),t.fillStyle="#E05320",t.fillRect(o+2,A+2,1.5,1.5),t.fillRect(o+m-3.5,A+2,1.5,1.5),t.fillRect(o+2,A+q-3.5,1.5,1.5),t.fillRect(o+m-3.5,A+q-3.5,1.5,1.5),t.fillStyle=Y?"#FFFFFF":"#E05320",t.font=`700 ${Math.max(8,Math.round(a*.66))}px "JetBrains Mono", monospace`,t.textAlign="center",t.textBaseline="middle",t.fillText("?",o+m*.5,A+q*.55),t.textAlign="left",t.textBaseline="top";else if(z==="U")t.fillStyle="#1F242E",t.fillRect(o+.5,A+.5,m-1,q-1),t.strokeStyle="#4B5362",t.lineWidth=1,t.strokeRect(o+1,A+1,m-2,q-2),t.fillStyle="#4B5362",t.fillRect(o+2,A+2,1,1),t.fillRect(o+m-3,A+2,1,1),t.fillRect(o+2,A+q-3,1,1),t.fillRect(o+m-3,A+q-3,1,1);else if(z==="S")t.fillStyle="#8E99A8",t.fillRect(o+.5,A+.5,m-1,q-1),t.fillStyle="#525B69",t.fillRect(o+2,A+2,m-4,q-4),t.fillStyle="#FFFFFF",t.fillRect(o+1,A+1,m-2,1);else if(z==="["||z==="]"||z==="{"||z==="}"){const X=z==="["||z==="]",N=z==="["||z==="{",K=X?0:1.5,tt=N?o+K:o,gt=m-K;t.fillStyle=X?"#254E3D":"#183529",t.fillRect(tt,A,gt,q),N&&(t.fillStyle="#448469",t.fillRect(tt+2,A+1,Math.max(2,Math.floor(gt*.24)),q-2)),t.strokeStyle="#5CA485",t.lineWidth=1,X?t.strokeRect(tt+.5,A+.5,gt-1,q-1):(t.fillStyle="#5CA485",N?t.fillRect(tt,A,1,q):t.fillRect(tt+gt-1,A,1,q))}}for(const c of this.coinsPop){const u=(c.x-this.camX)*a,z=c.y*a,o=Math.max(2.5,a*.26),M=Math.max(.24,Math.abs(Math.cos((c.maxLife-c.life)*24)));t.fillStyle="#E05320",t.beginPath(),t.ellipse(u,z,o*.72*M,o,0,0,Math.PI*2),t.fill(),t.fillStyle="#FFFFFF",t.fillRect(u-.5,z-o*.45,1,o*.9)}t.fillStyle="#8E99A8";for(const c of this.debris){const u=(c.x-this.camX)*a,z=c.y*a;t.fillRect(u-1.5,z-1.5,3,3)}for(const c of this.enemies){if(c.x<this.camX-2||c.x>this.camX+l+2||!c.alive&&c.squashTimer<=0)continue;const u=Math.round((c.x-this.camX)*a),z=Math.max(6,Math.round(c.w*a)),o=Math.max(6,Math.round(c.h*a)),M=Math.round(c.y*a);if(!c.alive){t.fillStyle="#6D7684",t.fillRect(u,M+o-3,z,3),t.fillStyle="#E05320",t.fillRect(u+2,M+o-2,2,1),t.fillRect(u+z-4,M+o-2,2,1);continue}t.fillStyle="#8E99A8",t.fillRect(u+1,M+1,z-2,Math.round(o*.58)),t.fillStyle="#FFFFFF",t.fillRect(u+2,M,z-4,2),t.fillStyle="#07080A",t.fillRect(u+2,M+Math.round(o*.24),z-4,1),t.fillStyle="#E05320",t.fillRect(u+2,M+Math.round(o*.31),2,2),t.fillRect(u+z-4,M+Math.round(o*.31),2,2);const k=Math.sin(g*.015+c.id)>0?1:-1;t.fillStyle="#5E6878",t.fillRect(u+1+Math.max(0,k),M+Math.round(o*.62),Math.floor(z*.36),Math.ceil(o*.36)),t.fillRect(u+z-Math.floor(z*.36)-1+Math.min(0,k),M+Math.round(o*.62),Math.floor(z*.36),Math.ceil(o*.36))}if(this.scorePopups.length>0){t.font='700 7.5px "JetBrains Mono", ui-monospace, monospace',t.textAlign="center",t.textBaseline="middle";for(const c of this.scorePopups)t.globalAlpha=Math.max(0,Math.min(1,c.life/c.maxLife)),t.fillStyle=c.color,t.fillText(c.text,(c.x-this.camX)*a,c.y*a);t.globalAlpha=1,t.textAlign="left",t.textBaseline="top"}const _=Math.round((this.px-this.camX)*a),i=Math.round(this.py*a),T=Math.max(6,Math.round(Qt*a)),E=Math.max(8,Math.round(Ot*a));t.fillStyle="#E05320",t.fillRect(_+1,i,T-2,Math.max(2,Math.round(E*.26)));const $=this.facing>0?_+T-3:_;t.fillRect($,i+Math.round(E*.14),3,2),t.fillStyle="#FFFFFF",t.fillRect(_+1,i+Math.round(E*.26),T-2,Math.round(E*.44)),t.fillStyle="#E05320",t.fillRect(_+2,i+Math.round(E*.56),T-4,1.5),t.fillStyle="#07080A";const r=this.facing>0?_+T-3:_+2;t.fillRect(r,i+Math.round(E*.32),1.5,2);const C=i+Math.round(E*.7),b=Math.max(2,i+E-C),R=this.grounded?Math.round(Math.sin(this.walkAnim)*1.5):1;t.fillStyle="#8E99A8",t.fillRect(_+1+R,C,Math.max(2,Math.floor(T*.34)),b),t.fillRect(_+T-Math.max(2,Math.floor(T*.34))-1-R,C,Math.max(2,Math.floor(T*.34)),b);const w=17;t.fillStyle="rgba(7, 8, 10, 0.88)",t.fillRect(0,0,s,w),t.fillStyle="#1E222B",t.fillRect(0,w-1,s,1);const d='"JetBrains Mono", ui-monospace, SFMono-Regular, monospace';t.font=`700 8.5px ${d}`,t.textBaseline="middle";const x=w*.5;Ua(t,6,x,"SCR ",this.score,5,"#FFFFFF","#525B69"),t.fillStyle="#E05320",t.fillText(`● ×${String(this.coins).padStart(2,"0")}`,Math.round(s*.37),x),t.fillStyle="#8E99A8",t.fillText(`DIST ${String(this.getDistPct()).padStart(2,"0")}%`,Math.round(s*.58),x),t.textAlign="right",t.fillStyle=this.newHi?"#E05320":"#6D7684",t.fillText(`HI ${String(this.hiScore).padStart(5,"0")}`,s-6,x),t.textAlign="left",t.textBaseline="top"}}const _e="/arcade/scores.json",Ss="lizos-arcade-css";function ja(){if(typeof document>"u"||document.getElementById(Ss))return;const e=document.createElement("style");e.id=Ss,e.textContent=`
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
  `,document.head.appendChild(e)}function Ya(){return`<svg width="68" height="46" viewBox="0 0 68 46" fill="none" aria-hidden="true">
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
  </svg>`}function Va(){return`<svg width="68" height="46" viewBox="0 0 68 46" fill="none" aria-hidden="true">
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
  </svg>`}function xs(e){const t=Math.max(0,Math.floor(e)),s=String(t).padStart(5,"0"),n=String(t).length,a=t===0?4:Math.max(0,s.length-n);return a<=0?s:`<span class="lizos-arcade-hi-zeros">${s.slice(0,a)}</span>${s.slice(a)}`}function ks(e){if(typeof window>"u")return 0;try{const t=window.localStorage.getItem(e),s=t?Number(t):0;return Number.isFinite(s)&&s>0?Math.floor(s):0}catch{return 0}}function zs(e,t){if(!(typeof window>"u"))try{const s=Math.max(0,Math.floor(Number.isFinite(t)?t:0));window.localStorage.setItem(e,String(s))}catch{}}function _a(){let e=null,t=null,s=!1,n="menu",a=0,l=0,p=!1,g=null,F=null,L=null,H=null,v=null,D=null,Y=null,_=null,i=null,T=null,E=[],$=null,r=null,C=null,b=null,R=0,w=[];function d(){const f=o.getHighScore(),P=M.getHighScore();if($&&($.innerHTML=xs(f)),r&&(r.innerHTML=xs(P)),C){const V=a===0?f:P;C.textContent=`HI ${String(V).padStart(5,"0")}`}}function x(){const f=o.getHighScore(),P=M.getHighScore();if(zs(De,f),zs(Ne,P),!t)return;const V=JSON.stringify({tetris:f,mario:P},null,2);p=!0;try{t.vfs.write(_e,V)}finally{p=!1}}function c(){let f=Math.max(o.getHighScore(),ks(De)),P=Math.max(M.getHighScore(),ks(Ne));const V=t?.vfs.read(_e);if(V)try{const st=JSON.parse(V);typeof st.tetris=="number"&&Number.isFinite(st.tetris)&&(f=Math.max(f,Math.floor(st.tetris))),typeof st.mario=="number"&&Number.isFinite(st.mario)&&(P=Math.max(P,Math.floor(st.mario)))}catch{}o.setHighScore(f),M.setHighScore(P),d()}function u(){if(!t)return;const f=a===0?"tetris":"mario",P=a===0?o.getScore():M.getScore();t.bus.emit("arcade:state",{phase:n,game:f,score:P,hiTetris:o.getHighScore(),hiMario:M.getHighScore()})}function z(f,P){!t||P<=0||(l+=Math.max(5,Math.floor(P/10)),t.bus.emit("arcade:score",{game:f,points:P}))}const o=new Aa({onGameOver:(f,P,V)=>{N("GAME OVER",f,P,V)},onScoreChange:()=>{u()},onLinesCleared:f=>{z("tetris",f),x()},onHighScore:()=>{x(),d(),u()}}),M=new Ga({onFinish:(f,P,V,st)=>{N(f,P,V,st)},onHudChange:()=>{u()},onAwardPoints:f=>{z("mario",f),x()},onHighScore:()=>{x(),d(),u()}});function k(){b!==null&&(window.cancelAnimationFrame(b),b=null),R=0}function A(){o.clearHolds(),M.clearHolds()}function S(){if(!L)return;const f=L.getBoundingClientRect(),P=Math.round(f.width),V=Math.round(f.height);if(P<=0||V<=0)return;const st=Math.min(2,Math.max(1,window.devicePixelRatio||1)),dt=Math.round(P*st),G=Math.round(V*st);(L.width!==dt||L.height!==G)&&(L.width=dt,L.height=G);const Z=L.getContext("2d");Z&&(Z.save(),Z.setTransform(st,0,0,st,0,0),a===0?o.render(Z,P,V):M.render(Z,P,V),Z.restore())}function m(f){if(!s||n!=="playing"||document.hidden){k();return}const P=R>0?Math.min(.033,Math.max(.001,(f-R)/1e3)):1/60;R=f,a===0?o.step(P):M.step(P),S(),s&&n==="playing"&&!document.hidden?b=window.requestAnimationFrame(m):k()}function q(){b!==null||!s||n!=="playing"||document.hidden||(R=0,b=window.requestAnimationFrame(m))}function X(){d(),E.forEach((P,V)=>{const st=V===a;P.dataset.active=String(st),P.setAttribute("aria-selected",String(st))});const f=n==="menu";if(g&&(g.style.display=f?"flex":"none"),F&&(F.style.display=f?"none":"flex"),H&&H.classList.toggle("hidden",n!=="over"),!s||!t){u();return}n==="menu"?(t.setModeLabel("ARCADE"),t.setDockHint("←→/↑↓ PICK · ENT PLAY · BACK MAIN"),t.setSoftAction('<span class="text-[#E05320]">●</span> PLAY')):n==="playing"?(t.setModeLabel(a===0?"TETRIS":"MARIO·07"),t.setDockHint(a===0?"←→ MOVE · ↑ ROT · ENT DROP · BACK":"←→ RUN · ↑/ENT JUMP · BACK"),t.setSoftAction(a===0?'<span class="text-[#E05320]">●</span> DROP':'<span class="text-[#E05320]">●</span> JUMP')):(t.setModeLabel(a===0?"TETRIS":"MARIO·07"),t.setDockHint("ENT RETRY · BACK MENU"),t.setSoftAction('<span class="text-[#E05320]">●</span> RETRY')),u()}function N(f,P,V,st){k(),A(),n="over",x(),S(),v&&(v.textContent=f,v.style.color=f==="STAGE CLEAR!"?"#FFFFFF":"#E05320"),D&&(D.textContent=`SCORE ${String(P).padStart(5,"0")} · HI ${String(V).padStart(5,"0")}`),Y&&(Y.style.display=st?"inline-flex":"none"),_&&(_.style.display=l>0?"inline-flex":"none",_.textContent=`UNIT-07 +${l} XP`),X()}function K(f){k(),A(),c(),a=f,n="playing",l=0,a===0?o.start():M.start(),X(),y("latch"),U(.85,"latch"),window.requestAnimationFrame(()=>{s&&n==="playing"&&(S(),q())})}function tt(){k(),A(),n="menu",X(),y("tick")}function gt(f){const P=(f||"").trim().toLowerCase();return P==="tetris"||P==="0"||P==="01"?0:P==="mario"||P==="mario07"||P==="1"||P==="02"?1:null}return{id:"arcade",mount(f,P){ja(),t=P,f.innerHTML="";const V=document.createElement("div");V.className="lizos-arcade-root",V.innerHTML=`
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
                ${Ya()}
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
                ${Va()}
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
      `,f.appendChild(V),e=V,g=V.querySelector("[data-arcade-menu]"),F=V.querySelector("[data-arcade-stage]"),L=V.querySelector("[data-arcade-canvas]"),H=V.querySelector("[data-arcade-overlay]"),v=V.querySelector("[data-arcade-over-title]"),D=V.querySelector("[data-arcade-over-sub]"),Y=V.querySelector("[data-arcade-new-hi]"),_=V.querySelector("[data-arcade-over-xp]"),i=V.querySelector("[data-arcade-retry]"),T=V.querySelector("[data-arcade-exit]"),E=[...V.querySelectorAll("[data-arcade-card]")],$=V.querySelector("[data-tetris-hi]"),r=V.querySelector("[data-mario-hi]"),C=V.querySelector("[data-arcade-menu-hi]");const st=()=>{document.hidden?(k(),A()):s&&n==="playing"&&q()};document.addEventListener("visibilitychange",st,{signal:P.signal}),w.push(()=>document.removeEventListener("visibilitychange",st));const dt=P.vfs.subscribe(Z=>{Z===_e&&!p&&c()});w.push(dt);const G=P.bus.on("arcade:cmd",({action:Z})=>{if(P.getActiveApp()!=="arcade"){if(Z==="launch-tetris"){P.openApp("arcade",{pushHistory:!0,subLaunch:"tetris"});return}if(Z==="launch-mario"){P.openApp("arcade",{pushHistory:!0,subLaunch:"mario"});return}if(Z==="restart"){P.openApp("arcade",{pushHistory:!0,subLaunch:a===0?"tetris":"mario"});return}if(Z==="menu"){P.openApp("arcade",{pushHistory:!0});return}}Z==="launch-tetris"?K(0):Z==="launch-mario"?K(1):Z==="restart"?K(a):Z==="menu"&&tt()});w.push(G),E.forEach(Z=>{const ut=()=>{const it=Z.dataset.arcadeCard==="1"?1:0;K(it),P.focusChassis()};Z.addEventListener("click",ut,{signal:P.signal})}),i?.addEventListener("click",()=>{K(a),P.focusChassis()},{signal:P.signal}),T?.addEventListener("click",()=>{tt(),P.focusChassis()},{signal:P.signal}),c(),X()},onActivate(f){s=!0,A(),c();const P=gt(f);P!==null?K(P):(n="menu",k(),X())},onDeactivate(){s=!1,k(),A()},onDpad(f){return n==="menu"?f==="up"||f==="down"?(a=a===0?1:0,X(),y("tick"),U(.45,"tick"),!0):f==="right"?(a===0?(a=1,X(),y("tick"),U(.45,"tick")):K(a),!0):f==="left"&&a===1?(a=0,X(),y("tick"),U(.45,"tick"),!0):!1:n==="playing"?a===0?o.onDpad(f):M.onDpad(f):n==="over"},onDpadHold(f,P){if(n!=="playing"){P||A();return}a===0?o.onDpadHold(f,P):M.onDpadHold(f,P)},onConfirm(){return n==="menu"||n==="over"?(K(a),!0):n==="playing"?a===0?o.onConfirm():M.onConfirm():!1},onBack(){return n==="playing"||n==="over"?(tt(),!0):!1},onKeyDown(f){return n==="menu"?f.key==="1"?(f.preventDefault(),K(0),!0):f.key==="2"?(f.preventDefault(),K(1),!0):f.key===" "?(f.preventDefault(),K(a),!0):!1:n==="over"?f.key===" "||f.key==="r"||f.key==="R"?(f.preventDefault(),K(a),!0):!1:n==="playing"?a===0?o.onKeyDown(f):M.onKeyDown(f):!1},onKeyUp(f){n==="playing"&&(a===0?o.onKeyUp(f):M.onKeyUp(f))},getOsd(f){if(n==="menu")return f==="up"||f==="down"||f==="right"?"NAV ←→/↑↓ · 选择游戏卡带":f==="left"?a===1?"NAV ← · 选择 01 TETRIS":"BACK · 返回 MAIN 主菜单":f==="exec"?"ENT · 启动选中卡带":f==="return"?"BACK · 返回 MAIN 主菜单":null;if(n==="over")return f==="exec"?"ENT · 再来一局":f==="return"?"BACK · 返回卡带目录":null;if(a===0){if(f==="left"||f==="right")return"D-PAD ←→ · 移动方块";if(f==="up")return"D-PAD ↑ · 旋转方块";if(f==="down")return"D-PAD ↓ · 加速下落";if(f==="exec")return"ENT · 硬降落底";if(f==="return")return"BACK · 返回卡带目录"}else{if(f==="left"||f==="right")return"D-PAD ←→ · 奔跑 (支持长按)";if(f==="up"||f==="exec")return"ENT / ↑ · 跳跃";if(f==="return")return"BACK · 返回卡带目录"}return null},getBadgeText(){const f=Math.max(o.getHighScore(),M.getHighScore());return f>0?`HI ${f}`:"2 PLAY"},destroy(){s=!1,k(),A();for(const f of w)f();w=[],e&&e.parentNode&&e.parentNode.removeChild(e),e=null,t=null}}}function I(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ts(e,t=36){const s=Math.max(12,Math.round(t)),n=`width="${s}" height="${s}" viewBox="0 0 36 36" fill="none" aria-hidden="true"`;switch(e){case"archive":return`<svg ${n}>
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
      </svg>`}}const Ms="lizos-archive-css";function Ka(){if(typeof document>"u"||document.getElementById(Ms))return;const e=document.createElement("style");e.id=Ms,e.textContent=`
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
  `,document.head.appendChild(e)}function Wa(){let e=null,t=null,s=!1,n=0,a=0;const l=[0,0,0,0],p=()=>{const i=e?.payload;return i?i.frames&&i.frames.length>0?i.frames:[{code:i.selectedCode,title:i.selectedTitle,summary:i.selectedSummary,meta:i.selectedMeta,url:i.selectedUrl||"/writing",kind:"6×6 FRAME"}]:[]},g=()=>{const i=e?.payload;if(!i)return[];const T=i.labs?.[0],E=i.projects?.[0];return[{badge:i.dailyCode,tag:"LOG",title:i.dailyTitle,meta:`${i.dailyFullDate||i.dailyDate} · ${i.dailyMood||"FOCUSED"}`,summary:`随笔日志 · ${i.dailyFullDate||i.dailyDate}`,url:`/daily#${i.dailyCode}`},{badge:T?.code||"EXP-01",tag:"LAB",title:T?.title||"阻尼弹簧与机械棘轮实验台",meta:`${T?.meta||"INTERACTION"} · SPECIMEN`,summary:T?.summary||"阻尼物理与触觉交互实验台",url:T?.url||"/lab"},{badge:E?.vol||i.projectVol,tag:E?.status||i.projectStatus,title:E?.title||i.projectTitle,meta:`PROJECT · ${E?.status||i.projectStatus}`,summary:E?.tagline||"模块化工程实践",url:E?.url||"/projects"}]},F=()=>{const i=e?.payload,T=i?.exposure.events.toLocaleString("en-US")??"1,842",E=i?.exposure.activeDays??268,$=i?.exposure.streak??44,r=i?.exposure.uptimeDays??913;return[{code:"METR",tag:`${$}D`,title:"年度活跃度统计",meta:`${T} EVENTS · ${E}/365 DAYS`,kind:"metrics"},{code:"STCK",tag:"TS 48%",title:"技术栈分布光谱",meta:"TS 48% · RS 22% · MDX 20%",kind:"stack"},{code:"TELE",tag:`${r}D`,title:"仪器运行遥测",meta:`UPTIME ${r}D · ${i?.coords||"31.23°N 121.47°E"}`,kind:"telemetry"}]},L=i=>i===0?p().length:i===1?Math.min(4,e?.payload?.essays.length??0):i===2?g().length:F().length,H=()=>{if(!e||!s)return;const i=l[a]??0;if(e.syncRightWingChannel(a,i),n===0)e.setModeLabel("ARCHIVE"),e.setDockHint("↑↓ CH · → / ● ENTER · ← MAIN"),e.setSoftAction('<span class="text-[#E05320]">●</span> CH');else if(n===1)e.setModeLabel(`CH·0${a+1}`),e.setDockHint("↑↓ ITEM · ← CH · → / ● INSP"),e.setSoftAction('<span class="text-[#E05320]">●</span> INSP');else{const T=a===0?p()[i]?.code||"01":a===1?e.payload?.essays[i]?.code||"02":a===2?g()[i]?.badge||"03":F()[i]?.code||"STAT";e.setModeLabel(`CH·0${a+1} › ${T}`),e.setDockHint("↑↓ ITEM · ← LIST · ● OPEN"),e.setSoftAction(a===3?'<span class="text-[#E05320]">●</span> SLIDE':'<span class="text-[#E05320]">●</span> OPEN')}},v=()=>{if(!t||!e)return;const i=e.payload;if(!i){t.innerHTML='<div class="lizos-arch-list" style="align-items:center;font-size:9.5px;color:#6d7684;">NO ARCHIVE PAYLOAD</div>';return}if(n===0){const r=p(),C=i.essayCount??i.essays.length,b=[{code:"01",name:"SELECTED",meta:`${r.length} FRM`},{code:"02",name:"WRITING",meta:`${C} ESS`},{code:"03",name:"FIELD",meta:`${g().length} LOG`},{code:"04",name:"EXPOSURE",meta:`${i.exposure.uptimeDays}D`}];t.innerHTML=`
        <div class="lizos-arch-head">
          <span>ARCHIVE // CHANNELS</span>
          <span class="lizos-arch-head-accent">04 CH</span>
        </div>
        <div class="lizos-arch-list" role="listbox" aria-label="Archive channels">
          ${b.map((R,w)=>{const d=w===a;return`
                <button type="button" role="option" class="lizos-arch-item" data-level="0" data-arch-ch="${w}" data-active="${d}" aria-selected="${d}">
                  <span class="lizos-arch-main">
                    <span class="lizos-arch-code">${R.code}</span>
                    <span class="lizos-arch-name">${R.name}</span>
                  </span>
                  <span class="lizos-arch-meta">${R.meta}</span>
                </button>
              `}).join("")}
        </div>
        <div class="lizos-arch-foot">
          <span>L0 · ROOT</span>
          <span>SYNC: RIGHT WING</span>
        </div>
      `;return}if(a===0){const r=p(),C=Math.max(0,Math.min(r.length-1,l[0]??0));l[0]=C;const b=r[C];if(!b)return;if(n===2){t.innerHTML=`
          <div class="lizos-arch-head">
            <span>SPEC · ${I(b.code)}</span>
            <span class="lizos-arch-head-accent">0${C+1}/0${r.length}</span>
          </div>
          <div class="lizos-arch-detail">
            <div class="lizos-arch-detail-title">${I(b.title)}</div>
            <p class="lizos-arch-detail-summary">${I(b.summary||b.meta)}</p>
          </div>
          <div class="lizos-arch-foot">
            <button type="button" class="lizos-arch-action" data-arch-back>← LIST</button>
            <span class="lizos-arch-actions">
              <button type="button" class="lizos-arch-action" data-arch-slide="1">SLIDE ↓</button>
              <button type="button" class="lizos-arch-action" data-primary="true" data-arch-open="${I(b.url)}">OPEN ↗</button>
            </span>
          </div>
        `;return}const R=4,w=C>=R?C-R+1:0,d=r.slice(w,w+R);t.innerHTML=`
        <div class="lizos-arch-head">
          <span>01 / SELECTED</span>
          <span class="lizos-arch-head-accent">0${C+1}/0${r.length}</span>
        </div>
        <div class="lizos-arch-list" role="listbox" aria-label="Selected frames">
          ${d.map((x,c)=>{const u=w+c,z=u===C;return`
                <button type="button" role="option" class="lizos-arch-item" data-level="1" data-arch-row="${u}" data-active="${z}" aria-selected="${z}">
                  <span class="lizos-arch-main">
                    <span class="lizos-arch-code">${I(x.code)}</span>
                    <span class="lizos-arch-name">${I(x.title)}</span>
                  </span>
                  <span class="lizos-arch-meta">→</span>
                </button>
              `}).join("")}
        </div>
        <div class="lizos-arch-foot">
          <button type="button" class="lizos-arch-action" data-arch-back>← CHANNELS</button>
          <span>6×6 VIEWFINDER</span>
        </div>
      `;return}if(a===1){const r=i.essays.slice(0,4),C=i.essayCount??i.essays.length,b=Math.max(0,Math.min(r.length-1,l[1]??0));l[1]=b;const R=r[b];if(n===2&&R){t.innerHTML=`
          <div class="lizos-arch-head">
            <span>SPEC · ${I(R.code)}</span>
            <span class="lizos-arch-head-accent">${I(R.meta)}</span>
          </div>
          <div class="lizos-arch-detail">
            <div class="lizos-arch-detail-title">${I(R.title)}</div>
            <p class="lizos-arch-detail-summary">${I(R.summary||R.url)}</p>
          </div>
          <div class="lizos-arch-foot">
            <button type="button" class="lizos-arch-action" data-arch-back>← LIST</button>
            <span class="lizos-arch-actions">
              <button type="button" class="lizos-arch-action" data-arch-slide="2">SLIDE ↓</button>
              <button type="button" class="lizos-arch-action" data-primary="true" data-arch-open="${I(R.url)}">READ ↗</button>
            </span>
          </div>
        `;return}t.innerHTML=`
        <div class="lizos-arch-head">
          <span>02 / WRITING</span>
          <span class="lizos-arch-head-accent">${C} FILES</span>
        </div>
        <div class="lizos-arch-list" role="listbox" aria-label="Writing essays">
          ${r.map((w,d)=>{const x=d===b,c=I((w.meta||"").trim().replace(/\s*MIN$/i,"m")||"12m");return`
                <button type="button" role="option" class="lizos-arch-item" data-level="1" data-arch-row="${d}" data-active="${x}" aria-selected="${x}">
                  <span class="lizos-arch-main">
                    <span class="lizos-arch-code">${I(w.code)}</span>
                    <span class="lizos-arch-name">${I(w.title)}</span>
                  </span>
                  <span class="lizos-arch-meta">${c}</span>
                </button>
              `}).join("")}
        </div>
        <div class="lizos-arch-foot">
          <button type="button" class="lizos-arch-action" data-arch-back>← CHANNELS</button>
          <button type="button" class="lizos-arch-action" data-arch-open="/writing">ALL ↗</button>
        </div>
      `;return}if(a===2){const r=g(),C=Math.max(0,Math.min(r.length-1,l[2]??0));l[2]=C;const b=r[C];if(n===2&&b){t.innerHTML=`
          <div class="lizos-arch-head">
            <span>SPEC · ${I(b.badge)}</span>
            <span class="lizos-arch-head-accent">${I(b.tag)}</span>
          </div>
          <div class="lizos-arch-detail">
            <div class="lizos-arch-detail-title">${I(b.title)}</div>
            <p class="lizos-arch-detail-summary">${I(b.summary)}</p>
          </div>
          <div class="lizos-arch-foot">
            <button type="button" class="lizos-arch-action" data-arch-back>← LIST</button>
            <span class="lizos-arch-actions">
              <button type="button" class="lizos-arch-action" data-arch-slide="3">SLIDE ↓</button>
              <button type="button" class="lizos-arch-action" data-primary="true" data-arch-open="${I(b.url)}">OPEN ↗</button>
            </span>
          </div>
        `;return}t.innerHTML=`
        <div class="lizos-arch-head">
          <span>03 / FIELD</span>
          <span class="lizos-arch-head-accent">3 LOGS</span>
        </div>
        <div class="lizos-arch-list" role="listbox" aria-label="Field entries">
          ${r.map((R,w)=>{const d=w===C;return`
                <button type="button" role="option" class="lizos-arch-item" data-level="1" data-arch-row="${w}" data-active="${d}" aria-selected="${d}">
                  <span class="lizos-arch-main">
                    <span class="lizos-arch-code">${I(R.badge)}</span>
                    <span class="lizos-arch-name">${I(R.title)}</span>
                  </span>
                  <span class="lizos-arch-meta">${I(R.tag)}</span>
                </button>
              `}).join("")}
        </div>
        <div class="lizos-arch-foot">
          <button type="button" class="lizos-arch-action" data-arch-back>← CHANNELS</button>
          <span>LOG · LAB · PROJ</span>
        </div>
      `;return}const T=F(),E=Math.max(0,Math.min(T.length-1,l[3]??0));l[3]=E;const $=T[E];if(n===2&&$){const r=i.exposure.events.toLocaleString("en-US");if($.kind==="stack"){t.innerHTML=`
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
        `;return}if($.kind==="telemetry"){t.innerHTML=`
          <div class="lizos-arch-head">
            <span>SPEC · TELEMETRY</span>
            <span class="lizos-arch-head-accent">ONLINE</span>
          </div>
          <div class="lizos-arch-detail">
            <div class="lizos-arch-kv"><span style="color:#6d7684;">UPTIME</span><span style="color:#ffffff;">${i.exposure.uptimeDays} DAYS</span></div>
            <div class="lizos-arch-kv"><span style="color:#6d7684;">COORDS</span><span style="color:#ffffff;">${I(i.coords)}</span></div>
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
        ${T.map((r,C)=>{const b=C===E;return`
              <button type="button" role="option" class="lizos-arch-item" data-level="1" data-arch-row="${C}" data-active="${b}" aria-selected="${b}">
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
    `},D=()=>{if(!e)return;const i=l[a]??0;if(y("click"),U(1,"latch"),a===0){const T=p()[i];T?.url?e.navigate(T.url):e.scrollToSlide(1)}else if(a===1){const T=e.payload?.essays[i];T?.url?e.navigate(T.url):e.scrollToSlide(2)}else if(a===2){const T=g()[i];T?.url?e.navigate(T.url):e.scrollToSlide(3)}else e.scrollToSlide(4)},Y=()=>n===2?(n=1,y("tick"),U(.55,"click"),H(),v(),!0):n===1?(n=0,y("tick"),U(.55,"click"),H(),v(),!0):!1,_=()=>{if(n===0){n=1,y("click"),U(.75,"latch"),H(),v();return}if(n===1){n=2,y("click"),U(.85,"latch"),H(),v();return}y("microTick")};return{id:"archive",mount(i,T){Ka(),e=T,t=i,i.className="lizos-app-view lizos-archive",i.removeAttribute("style"),i.addEventListener("click",E=>{if(!e)return;const $=E.target instanceof Element?E.target:null;if(!$)return;const r=$.closest("[data-arch-slide]");if(r){y("click"),U(.9,"latch"),e.scrollToSlide(Number(r.dataset.archSlide||1)),e.focusChassis();return}const C=$.closest("[data-arch-open]");if(C?.dataset.archOpen){y("click"),U(1,"latch"),e.navigate(C.dataset.archOpen);return}if($.closest("[data-arch-back]")){Y()||e.goBack(),e.focusChassis();return}const b=$.closest("[data-arch-ch]");if(b){a=Number(b.dataset.archCh||0),n=1,y("click"),U(.75,"latch"),H(),v(),e.focusChassis();return}const R=$.closest("[data-arch-row]");if(R){const w=Number(R.dataset.archRow||0);w===(l[a]??0)?(n=2,y("click"),U(.85,"latch")):(l[a]=w,y("tick"),U(.45,"tick")),H(),v(),e.focusChassis()}},{signal:T.signal}),v()},onActivate(i){if(s=!0,i){const T=/^ch:([0-3])(?::(\d+))?$/.exec(i.trim()),E=/^view:([0-2])$/.exec(i.trim());if(T){if(a=Number(T[1]),n=1,T[2]!==void 0){const $=L(a),r=Number(T[2]);l[a]=$>0?Math.max(0,Math.min($-1,r)):0}}else E&&(n=Number(E[1]))}else n=0;H(),v()},onDeactivate(){s=!1},onDpad(i){if(i==="left")return Y();if(i==="right")return _(),!0;const T=i==="up"?-1:1;if(n===0)return a=(a+T+4)%4,y("tick"),U(.45,"tick"),H(),v(),!0;const E=L(a);return E<=0||(l[a]=((l[a]??0)+T+E)%E,y("tick"),U(.45,"tick"),H(),v()),!0},onConfirm(){return n<2?(_(),!0):(D(),!0)},onBack(){return Y()},getOsd(i){if(n===0){if(i==="up"||i==="down")return"NAV ↑↓ · 选择内容频道";if(i==="right"||i==="exec")return"ENT / → · 进入频道列表";if(i==="left"||i==="return")return"BACK · 返回 MAIN 主屏"}else if(n===1){if(i==="up"||i==="down")return"NAV ↑↓ · 切换条目并同步右翼";if(i==="right"||i==="exec")return"ENT / → · 检视规格详情";if(i==="left"||i==="return")return"BACK · 返回频道目录"}else{if(i==="up"||i==="down")return"NAV ↑↓ · 切换上一条/下一条";if(i==="exec")return a===3?"ENT · 滑入统计展柜":"ENT · 打开完整页面";if(i==="left"||i==="return")return"BACK · 返回条目列表"}return null},getBadgeText(){const i=e?.payload?.frames?.length||4;return`${String(i).padStart(2,"0")} CH`},destroy(){s=!1,t&&(t.innerHTML=""),t=null,e=null}}}const kt=[{id:"archive",num:"01",label:"ARCHIVE",subtitle:"内容档案",defaultBadge:"04 CH"},{id:"stats",num:"02",label:"STATS",subtitle:"代码统计",defaultBadge:"1.8K"},{id:"term",num:"03",label:"TERM",subtitle:"交互终端",defaultBadge:"ZSH"},{id:"pet",num:"04",label:"PET",subtitle:"伴生核心",defaultBadge:"UNIT-07"},{id:"arcade",num:"05",label:"ARCADE",subtitle:"掌机街机",defaultBadge:"2 PLAY"},{id:"sys",num:"06",label:"SYS",subtitle:"硬件设置",defaultBadge:"TP-7"}],Ts="lizos-home-css";function Xa(){if(typeof document>"u"||document.getElementById(Ts))return;const e=document.createElement("style");e.id=Ts,e.textContent=`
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
  `,document.head.appendChild(e)}function Ja(){let e=null,t=null,s=0,n=!1,a=null,l=null,p=null,g=null,F=null,L=null,H=null,v=[];const D=[],Y=()=>{a!==null&&(window.clearInterval(a),a=null)},_=()=>{if(!e)return;const b=kt[s]??kt[0];b&&e.bus.emit("home:focus",{appId:b.id,index:s})},i=()=>{!t||Nt()||(l!==null&&(window.clearTimeout(l),l=null),delete t.dataset.waking,t.offsetWidth,t.dataset.waking="true",l=window.setTimeout(()=>{l=null,t&&delete t.dataset.waking},300))},T=()=>{if(!e)return;const b=kt[s]??kt[0];b&&(g&&(g.innerHTML=ts(b.id,56)),F&&(F.textContent=b.num),L&&(L.textContent=b.label),v.forEach((R,w)=>{const d=w===s;R.dataset.active=String(d),R.setAttribute("aria-selected",String(d))}))},E=()=>{if(!e)return;const b=kt[s]??kt[0];if(!b)return;const w=e.getHomeSummary()[b.id]||b.defaultBadge;H&&(H.textContent=w)},$=()=>{!n||!e||typeof window>"u"||a===null&&(a=window.setInterval(()=>{!n||!e||document.hidden||E()},600))},r=(b,R=!0)=>{if(kt.length===0)return;s=(b%kt.length+kt.length)%kt.length,T(),E(),R&&_()},C=b=>{if(!e||kt.length===0)return;const R=(b%kt.length+kt.length)%kt.length;r(R,!0);const w=kt[R];y("latch"),U(.85,"latch"),e.openApp(w.id,{pushHistory:!0})};return{id:"home",mount(b,R){Xa(),e=R,t=b,b.innerHTML="",b.className="lizos-app-view lizos-home",b.removeAttribute("style");const w=kt[s]??kt[0];b.innerHTML=`
        <div class="lizos-home-stage">
          <button
            type="button"
            class="lizos-home-hero"
            data-home-hero
            aria-label="Launch active module"
          >
            <span class="lizos-home-icon" data-home-icon>${w?ts(w.id,56):""}</span>
            <span class="lizos-home-heading">
              <span class="lizos-home-index" data-home-index>${I(w?.num??"01")}</span>
              <span class="lizos-home-title" data-home-title>${I(w?.label??"ARCHIVE")}</span>
            </span>
            <span class="lizos-home-telemetry" data-home-telemetry>
              <span class="lizos-home-telemetry-pip" aria-hidden="true"></span>
              <span data-home-telemetry-text>${I(w?.defaultBadge??"04 CH")}</span>
            </span>
          </button>
        </div>
        <div class="lizos-home-rail" role="listbox" aria-label="Liz Folio 模块索引">
          ${kt.map((d,x)=>`
              <button
                type="button"
                role="option"
                class="lizos-home-rail-item"
                data-lizos-home-rail="${x}"
                data-active="${x===s?"true":"false"}"
                aria-selected="${x===s?"true":"false"}"
                aria-label="${I(d.num)} ${I(d.label)}"
              >${I(d.num)}</button>
            `).join("")}
        </div>
      `,p=b.querySelector("[data-home-hero]"),g=b.querySelector("[data-home-icon]"),F=b.querySelector("[data-home-index]"),L=b.querySelector("[data-home-title]"),H=b.querySelector("[data-home-telemetry-text]"),v=[...b.querySelectorAll("[data-lizos-home-rail]")],p?.addEventListener("click",()=>{C(s),e?.focusChassis()},{signal:R.signal}),v.forEach((d,x)=>{d.addEventListener("click",()=>{C(x),e?.focusChassis()},{signal:R.signal})}),D.push(R.stats.subscribe(()=>{n&&E()}),R.pet.subscribe(()=>{n&&E()}),R.vfs.subscribe(()=>{n&&E()}),R.bus.on("proc:change",()=>{n&&E()}),R.bus.on("arcade:score",()=>{n&&E()}),R.bus.on("home:select",({index:d,open:x})=>{x?C(d):(r(d,!0),y("tick"),U(.45,"tick"))}),R.bus.on("home:wake",()=>{i()})),document.addEventListener("visibilitychange",()=>{document.hidden?Y():n&&(E(),$())},{signal:R.signal}),T(),E()},onActivate(){n=!0,e&&(e.setModeLabel("MAIN"),e.setDockHint("↑↓ RAIL · 1-6 JUMP · ● OPEN"),e.setSoftAction('<span class="text-[#E05320]">●</span> ENT'),T(),E(),_(),$())},onDeactivate(){n=!1,Y()},onDpad(b){return b==="up"||b==="down"?(r(s+(b==="up"?-1:1),!0),y("tick"),U(.45,"tick"),!0):b==="right"?(C(s),!0):(b==="left"&&y("microTick"),!1)},onConfirm(){return C(s),!0},onBack(){return!1},onKeyDown(b){return b.key>="1"&&b.key<="6"?(b.preventDefault(),C(Number(b.key)-1),!0):!1},getOsd(b){return b==="up"||b==="down"?"NAV ↑↓ · 切换模块滚轮":b==="right"||b==="exec"?"ENT / → · 启动当前模块":b==="left"||b==="return"?"BACK · 当前已在主屏 MAIN":b==="focus-term"?"TERM · 一键进入 CLI 终端":b==="menu"?"APP · 打开 Liz Folio 应用抽屉":null},getBadgeText(){return"MAIN"},destroy(){for(n=!1,Y(),l!==null&&(window.clearTimeout(l),l=null);D.length>0;)D.pop()?.();t&&(t.innerHTML=""),t=null,e=null,p=null,g=null,F=null,L=null,H=null,v=[]}}}const As="lizos-pet-styles";function Za(){if(typeof document>"u"||document.getElementById(As))return;const e=document.createElement("style");e.id=As,e.textContent=`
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
`,document.head.appendChild(e)}function Cs(e,t,s,n,a){const l=Math.min(a,n*.5);e.beginPath(),e.moveTo(t+l,s),e.lineTo(t+n-l,s),e.quadraticCurveTo(t+n,s,t+n,s+l),e.lineTo(t+n,s+n-l),e.quadraticCurveTo(t+n,s+n,t+n-l,s+n),e.lineTo(t+l,s+n),e.quadraticCurveTo(t,s+n,t,s+n-l),e.lineTo(t,s+l),e.quadraticCurveTo(t,s,t+l,s),e.closePath(),e.fill()}const Qa=["101","111","010"],tn=["011","010","110"],en=["111","010","111"],sn=["010","101","010"];function an(){let e=null,t=null,s=!1,n=!1,a=0,l=null,p=null,g=null,F=null,L=[],H=null,v=null,D=null,Y=0,_=0,i=.5,T=1,E=.8,$=0,r=0,C=0;const b=[];let R=null,w=null,d=null;function x(){return e?e.pet.getState():{name:"UNIT-07",level:1,xp:0,xpMax:100,energy:82,mood:"IDLE",sleeping:!1,feedCount:0,lastAction:"BOOT"}}function c(){return e?e.getTapeState():be().getState()}function u(){return c().playing}function z(N){return N.sleeping?"SLEEP":N.mood==="HAPPY"||N.mood==="GROOVE"||N.mood==="FOCUSED"?N.mood:u()?"GROOVE":N.mood}function o(){const N=x(),K=z(N);if(l&&(l.textContent=`LVL ${String(N.level).padStart(2,"0")}`),p){const tt=Math.min(100,Math.max(0,N.energy));p.style.width=`${tt}%`,p.style.backgroundColor=tt<=25?"#E05320":N.sleeping?"#6D7684":"#FFFFFF"}g&&(g.textContent=K,g.dataset.accent=String(K==="GROOVE"||K==="HAPPY"),g.dataset.sleep=String(N.sleeping)),H&&v&&(H.textContent=N.sleeping?"WAKE":"SLEEP",v.dataset.engaged=String(N.sleeping))}function M(){L.forEach((N,K)=>{const tt=K===a;N.dataset.active=String(tt),N.setAttribute("aria-pressed",String(tt))})}function k(){if(!e||!s)return;const N=x(),K=["FEED","PING",N.sleeping?"WAKE":"SLEEP"];e.setModeLabel(`PET · L${String(N.level).padStart(2,"0")}`),e.setDockHint(`←→ ACT · ENT ${K[a]??"EXEC"} · BACK MAIN`),e.setSoftAction(`<span class="text-[#E05320]">●</span> ${K[a]??"EXEC"}`)}function A(N,K){if(!Nt()){for(let tt=0;tt<K;tt++){const gt=(tt-(K-1)*.5)*2.1+(Math.random()-.5)*1.4;b.push({x:i,y:0,vx:gt,vy:-(5.2+Math.random()*4.5),life:0,maxLife:1.05+Math.random()*.45,kind:N,color:N==="zzz"?"#6D7684":tt%2===0?"#E05320":"#FFFFFF"})}b.length>24&&b.splice(0,b.length-24)}}function S(N){if(!e)return;a=(N%3+3)%3;const K=a===0?"feed":a===1?"ping":"sleep";if(K==="feed")e.pet.feed(),y("tick"),U(.75,"tick"),A("heart",4);else if(K==="ping")e.pet.ping(),y("tick"),U(.65,"tick"),A("note",4);else{const tt=e.pet.toggleSleep();y("latch"),U(.8,"latch"),A(tt.sleeping?"zzz":"spark",3)}M(),o(),k()}function m(){D!==null&&(window.cancelAnimationFrame(D),D=null),Y=0}function q(N){if(D=null,n||!s||document.hidden||!F){Y=0;return}const K=F.getBoundingClientRect(),tt=Math.round(K.width),gt=Math.round(K.height);if(tt>0&&gt>0){const f=Math.min(2,Math.max(1,window.devicePixelRatio||1)),P=Math.round(tt*f),V=Math.round(gt*f);(F.width!==P||F.height!==V)&&(F.width=P,F.height=V);const st=F.getContext("2d");if(st){const dt=Y?Math.min(.05,Math.max(.001,(N-Y)/1e3)):.016666666666666666;Y=N;const G=x(),Z=z(G),ut=!G.sleeping&&u(),it=Nt(),at=c(),ct=e?e.getTapeMeterLevels():be().getMeterLevels(),ft=at.playing?Math.min(1,ct[0]*.6+ct[1]*.4+.15):0;if(C+=(ft-C)*Math.min(1,dt*14),!it){_+=dt,G.sleeping||(E>0?E-=dt:(i+=T*(Z==="GROOVE"?.18:.11)*dt,i>=.86?(i=.86,T=-1,E=.9+Math.random()*1.1):i<=.14?(i=.14,T=1,E=.9+Math.random()*1.1):Math.random()<dt*.22&&(E=.7+Math.random()*1.2))),ut&&($-=dt,$<=0&&($=at.playing?.68:1.15,b.push({x:i+(Math.random()-.5)*.08,y:0,vx:(Math.random()-.5)*2.2,vy:-(4.2+C*3.5),life:0,maxLife:1.35,kind:"note",color:Math.random()>.45?"#E05320":"#FFFFFF"}))),G.sleeping&&(r-=dt,r<=0&&(r=1.05,b.push({x:i+.06,y:0,vx:1.6,vy:-3.4,life:0,maxLife:1.5,kind:"zzz",color:"#6D7684"})));for(let Q=b.length-1;Q>=0;Q--){const St=b[Q];St.life+=dt,St.life>=St.maxLife&&b.splice(Q,1)}}const h=Math.max(4,Math.min(6,Math.floor(Math.min(tt/46,gt/20)))),j=Math.max(2.6,h-Math.max(1.2,h*.26)),lt=Math.max(.6,j*.24),pt=Math.max(24,Math.floor((tt-8)/h)),yt=Math.max(15,Math.floor((gt-6)/h)),ot=pt*h,bt=yt*h,O=Math.floor((tt-ot)*.5),et=Math.floor((gt-bt)*.5);st.save(),st.setTransform(f,0,0,f,0,0),st.clearRect(0,0,tt,gt);const W=(Q,St,Bt)=>{const $t=Math.round(Q),ne=Math.round(St);$t<0||$t>=pt||ne<0||ne>=yt||(st.fillStyle=Bt,Cs(st,O+$t*h,et+ne*h,j,lt))};st.fillStyle="rgba(109, 118, 132, 0.11)";for(let Q=0;Q<yt;Q++){const St=et+Q*h;for(let Bt=0;Bt<pt;Bt++)Cs(st,O+Bt*h,St,j,lt)}const Et=yt-2;for(let Q=1;Q<pt-1;Q++)W(Q,Et,Q%6===0?"rgba(109, 118, 132, 0.45)":"rgba(109, 118, 132, 0.22)");const Ct=14,At=12,Mt=3,Rt=Math.max(Mt,pt-Ct-3),rt=Math.round(Mt+i*(Rt-Mt)),Wt=!G.sleeping&&E<=0&&!it,ie=Wt?Math.floor(_*6)%2:0;let ee=0;if(G.sleeping)ee=1;else if(ut&&!it){const Q=at.playing?Math.max(70,at.track.bpm||96):84;ee=_*(Q/60)*2%2<.9||C>.48?-1:0}else Z==="HAPPY"&&!it?ee=Math.floor(_*7)%2===0?-1:0:Wt&&(ee=ie===1?-1:0);const nt=Et-At+ee,Xt=G.sleeping?Math.sin(_*1.8)>.2:Math.sin(_*(ut?9:4.2))>-.25;W(rt+6,nt,Xt?"#E05320":"rgba(224, 83, 32, 0.42)"),W(rt+7,nt,Xt?"#E05320":"rgba(224, 83, 32, 0.42)"),W(rt+6,nt+1,"#6D7684"),W(rt+7,nt+1,"#6D7684");const Be=G.sleeping?"#8B95A5":"#FFFFFF";for(let Q=2;Q<=9;Q++)for(let St=1;St<=12;St++){if((Q===2||Q===9)&&(St===1||St===12))continue;(Q===2||Q===9||St===1||St===12)&&W(rt+St,nt+Q,Be)}const Lt=Z==="GROOVE"||Z==="HAPPY"?"#E05320":"#6D7684";W(rt,nt+5,Lt),W(rt,nt+6,Lt),W(rt+13,nt+5,Lt),W(rt+13,nt+6,Lt);const we=!G.sleeping&&Z!=="HAPPY"&&_%3.6>3.44,Ee=Wt&&T>0?1:0;if(G.sleeping)W(rt+4,nt+5,"#6D7684"),W(rt+5,nt+5,"#6D7684"),W(rt+8,nt+5,"#6D7684"),W(rt+9,nt+5,"#6D7684"),W(rt+6,nt+7,"rgba(109, 118, 132, 0.5)"),W(rt+7,nt+7,"rgba(109, 118, 132, 0.5)");else if(Z==="HAPPY"||Z==="GROOVE"&&ee<0)W(rt+4,nt+4,"#FFFFFF"),W(rt+3,nt+5,"#FFFFFF"),W(rt+5,nt+5,"#FFFFFF"),W(rt+9,nt+4,"#FFFFFF"),W(rt+8,nt+5,"#FFFFFF"),W(rt+10,nt+5,"#FFFFFF"),W(rt+3,nt+7,"#E05320"),W(rt+10,nt+7,"#E05320"),W(rt+6,nt+7,"#FFFFFF"),W(rt+7,nt+7,"#FFFFFF");else if(we)W(rt+4,nt+5,"#FFFFFF"),W(rt+5,nt+5,"#FFFFFF"),W(rt+8,nt+5,"#FFFFFF"),W(rt+9,nt+5,"#FFFFFF");else{const Q=rt+4+Ee,St=rt+8+Ee;W(Q,nt+4,"#FFFFFF"),W(Q+1,nt+4,"#FFFFFF"),W(Q,nt+5,"#FFFFFF"),W(Q+1,nt+5,"#FFFFFF"),W(St,nt+4,"#FFFFFF"),W(St+1,nt+4,"#FFFFFF"),W(St,nt+5,"#FFFFFF"),W(St+1,nt+5,"#FFFFFF"),W(rt+6,nt+7,Z==="FOCUSED"?"#E05320":"#6D7684"),W(rt+7,nt+7,Z==="FOCUSED"?"#E05320":"#6D7684")}const Se=Wt&&ie===0?-1:0,oe=Wt&&ie===1?-1:0,Ft=G.sleeping?"#6D7684":"#F5F7FA";G.sleeping?(W(rt+3,nt+10,Ft),W(rt+4,nt+10,Ft),W(rt+9,nt+10,Ft),W(rt+10,nt+10,Ft)):(W(rt+3,nt+10,Ft),W(rt+4,nt+10,Ft),W(rt+3,nt+11+Se,Ft),W(rt+4,nt+11+Se,Ft),W(rt+9,nt+10,Ft),W(rt+10,nt+10,Ft),W(rt+9,nt+11+oe,Ft),W(rt+10,nt+11+oe,Ft));for(const Q of b){const St=Q.life/Q.maxLife,Bt=St<.7?1:Math.max(0,(1-St)/.3),$t=Math.round(Mt+Q.x*(Rt-Mt)+5+Q.vx*Q.life),ne=Math.round(nt-1+Q.vy*Q.life),de=Q.kind==="heart"?Qa:Q.kind==="note"?tn:Q.kind==="zzz"?en:sn;st.save(),st.globalAlpha=Bt;for(let le=0;le<de.length;le++){const se=de[le];for(let jt=0;jt<se.length;jt++)se[jt]==="1"&&W($t+jt,ne+le,Q.color)}st.restore()}st.restore()}}s&&!document.hidden&&!n&&(D=window.requestAnimationFrame(q))}function X(){n||!s||document.hidden||D===null&&(D=window.requestAnimationFrame(q))}return{id:"pet",mount(N,K){Za(),e=K,t=N,d=new AbortController;const tt=d.signal;N.className="lizos-app-view lizos-pet",N.innerHTML=`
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
      `,l=N.querySelector("[data-pet-lvl]"),p=N.querySelector("[data-pet-energy]"),g=N.querySelector("[data-pet-mood]"),F=N.querySelector("[data-pet-canvas]"),L=[...N.querySelectorAll("[data-pet-action]")],v=L[2]??null,H=N.querySelector("[data-pet-sleep-label]"),L.forEach((gt,f)=>{gt.addEventListener("click",()=>{S(f),K.focusChassis()},{signal:tt})}),F?.addEventListener("click",()=>{S(1),K.focusChassis()},{signal:tt}),document.addEventListener("visibilitychange",()=>{document.hidden?m():s&&!n&&X()},{signal:tt}),R=K.pet.subscribe(()=>{n||(o(),k())}),w=be().subscribe(()=>{n||o()}),M(),o()},onActivate(){s=!0,M(),o(),k(),X()},onDeactivate(){s=!1,m()},onDpad(N){return N==="left"||N==="right"?(a=(a+(N==="left"?-1:1)+3)%3,M(),k(),y("tick"),U(.35,"tick"),!0):!1},onConfirm(){return S(a),!0},onBack(){return!1},getOsd(N){const K=x();return N==="left"||N==="right"?`NAV ←→ · 选中 ${["FEED","PING",K.sleeping?"WAKE":"SLEEP"][a]??"ACT"}`:N==="exec"?a===0?"ENT · 投喂能量 (+22 EN / +15 XP)":a===1?"ENT · 互动唤醒 (+10 XP)":K.sleeping?"ENT · 唤醒 UNIT-07":"ENT · 休眠 UNIT-07":N==="return"?"BACK · 返回主菜单":null},getBadgeText(){const N=x(),K=z(N);return`LVL ${String(N.level).padStart(2,"0")} · ${K}`},destroy(){n=!0,s=!1,m(),b.length=0,R?.(),R=null,w?.(),w=null,d?.abort(),d=null,t&&(t.innerHTML=""),t=null,l=null,p=null,g=null,F=null,L=[],v=null,H=null,e=null}}}const nn="/sys/stats.json",fe="lizos-gh-user",Ie="lizos-gh-cache-v1",on=900*1e3,ln=6e3,rn=/^[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,37}[a-zA-Z0-9])?$/,he=["activity","languages","repos"],es=[{name:"TS",pct:48},{name:"RS",pct:22},{name:"MDX",pct:20},{name:"SH",pct:10}],cn=[118,134,152,128,166,149,138,174,162,189,214,198],Ke=[{name:"Liz Folio // WEB",desc:"TP-7 × 907X modular console & archive",lang:"TS",stars:0,url:"/projects",status:"ACTIVE"},{name:"Liz Folio KERNEL",desc:"Deterministic VFS, bus & OLED apps",lang:"TS",stars:0,url:"/lab",status:"CORE"},{name:"AUDIO SYNTH",desc:"Zero-beep physical foley engine",lang:"TS",stars:0,url:"/lab",status:"ONLINE"},{name:"SIGNAL TOKENS",desc:"Anodized silver & matte obsidian CSS",lang:"MDX",stars:0,url:"/writing",status:"SPEC"}];function Fe(e){if(!e)return"";let t=e.trim();return t=t.replace(/^https?:\/\/(?:www\.)?github\.com\//i,""),t=t.replace(/^@+/,""),t=t.split(/[/?#]/)[0]?.trim()??"",t}function ss(e){return rn.test(e)}function Pe(e,t=!0){if(typeof e!="string"||/[\s\\]/.test(e))return!1;if(e.startsWith("/"))return t&&!e.startsWith("//");if(!/^https?:\/\/[^/]/i.test(e))return!1;try{const{protocol:s}=new URL(e);return s==="https:"||s==="http:"}catch{return!1}}function as(e){const t=e.trim();if(!t)return"CODE";const s=t.toUpperCase(),n={TYPESCRIPT:"TS",JAVASCRIPT:"JS",RUST:"RS",PYTHON:"PY",SHELL:"SH",BASH:"SH",ZSH:"SH","MDX / CSS":"MDX",MARKDOWN:"MD",ASTRO:"ASTRO",GO:"GO",GOLANG:"GO","C++":"CPP","C#":"CS",SVELTE:"SVELTE",HTML:"HTML",CSS:"CSS",SCSS:"SCSS",VUE:"VUE",LUA:"LUA",ZIG:"ZIG",SWIFT:"SWIFT",KOTLIN:"KT"};return n[s]?n[s]:s.length>6?s.slice(0,6):s}function dn(e=24){const t=[],s=[{center:4.5,width:2.4,amp:.52},{center:12,width:2.6,amp:.56},{center:19.5,width:3.1,amp:.72}];for(let n=0;n<e;n++){let a=0;for(const g of s){const F=(n-g.center)/g.width;a+=g.amp*Math.exp(-.5*F*F)}const l=.24+.12*Math.sin(n/e*Math.PI*2-.5),p=[];for(let g=0;g<7;g++){const L=g===0||g===6?-.2:g===2||g===3?.08:.02,H=.12*Math.sin(n*.85+g*1.1)+.08*Math.cos(n*1.35-g*.9),v=l+a+L+H;v<.36?p.push(0):v<.54?p.push(1):v<.72?p.push(2):v<.88?p.push(3):p.push(4)}t.push(p)}return t}function ta(e){if(!Array.isArray(e)||e.length===0)return dn(24);const s=e.slice(-24).map(n=>{if(!Array.isArray(n))return[0,0,0,0,0,0,0];const a=[];for(let l=0;l<7;l++){const p=Number(n[l]??0);a.push(Number.isFinite(p)?Math.max(0,Math.min(4,Math.round(p))):0)}return a});for(;s.length<24;)s.unshift([0,0,0,0,0,0,0]);return s}function ea(e){return!Array.isArray(e)||e.length<12?[...cn]:e.slice(-12).map(t=>{const s=Number(t);return Number.isFinite(s)&&s>=0?Math.round(s):0})}function sa(e){if(!Array.isArray(e)||e.length===0)return es.map(s=>({...s}));const t=e.filter(s=>s&&typeof s.name=="string"&&Number.isFinite(s.pct)&&s.pct>0).slice(0,4).map(s=>({name:as(s.name),pct:Math.max(1,Math.round(s.pct))}));return t.length===0?es.map(s=>({...s})):t}function aa(e){const t=e?.projects??[];if(t.length===0)return Ke.map(n=>({...n}));const s=t.slice(0,4).map((n,a)=>({name:n.title,desc:n.tagline||n.vol,lang:a===0?"TS":a===1?"RS":"MDX",stars:0,url:Pe(n.url)?n.url:"/projects",status:n.status||"ACTIVE"}));for(;s.length<4&&Ke[s.length];)s.push({...Ke[s.length]});return s}function Ae(e,t="activity"){const s=e?.exposure,n=Fe(s?.githubHandle),a=ss(n)?n:"",l=aa(e);return{source:"local",syncing:!1,error:null,handle:a,lens:t,events:typeof s?.events=="number"&&s.events>0?Math.round(s.events):1842,streak:typeof s?.streak=="number"&&s.streak>0?Math.round(s.streak):44,activeDays:typeof s?.activeDays=="number"&&s.activeDays>0?Math.round(s.activeDays):268,uptimeDays:typeof s?.uptimeDays=="number"&&s.uptimeDays>0?Math.round(s.uptimeDays):914,publicRepos:l.length,totalStars:0,followers:0,recentCommits:0,languages:sa(s?.languages),monthlyActivity:ea(s?.monthlyActivity),recentWeeks:ta(s?.recentWeeks),repos:l,updatedAt:Date.now()}}function ns(e){if(typeof window>"u")return null;try{return window.localStorage.getItem(e)}catch{return null}}function We(e,t){if(!(typeof window>"u"))try{window.localStorage.setItem(e,t)}catch{}}function is(e){if(!(typeof window>"u"))try{window.localStorage.removeItem(e)}catch{}}function pn(e){if(!Array.isArray(e))return null;const t=[];for(const s of e){if(!s||typeof s!="object")return null;const{name:n,desc:a,lang:l,language:p,stars:g,url:F,status:L}=s;if(typeof n!="string"||!n.trim()||typeof a!="string"||!Pe(F,!1)||typeof g!="number"||!Number.isFinite(g)||l!=null&&typeof l!="string"||p!=null&&typeof p!="string"||L!==void 0&&typeof L!="string")return null;t.length<4&&t.push({name:n.trim(),desc:a,lang:l?.trim()||p?.trim()||"CODE",stars:g,url:F,status:L})}return t}function Ls(e){if(!e)return null;const t=ns(Ie);if(t===null)return null;try{const s=JSON.parse(t);if(typeof s?.handle=="string"&&s.handle.toLowerCase()!==e.toLowerCase())return null;const n=pn(s?.repos),a=Date.now();if(typeof s?.handle=="string"&&typeof s.updatedAt=="number"&&s.updatedAt<=a&&a-s.updatedAt<on&&n&&Array.isArray(s.languages))return{handle:s.handle,updatedAt:s.updatedAt,publicRepos:Number(s.publicRepos)||0,totalStars:Number(s.totalStars)||0,followers:Number(s.followers)||0,recentCommits:Number(s.recentCommits)||0,events:Number(s.events)||0,languages:sa(s.languages),monthlyActivity:ea(s.monthlyActivity),recentWeeks:ta(s.recentWeeks),repos:n}}catch{}return is(Ie),null}function un(e,t,s,n){const a=t.login?.trim()||e,l=Math.max(0,Math.round(Number(t.public_repos)||s.length||0)),p=Math.max(0,Math.round(Number(t.followers)||0));let g=0;const F=new Map;for(const C of s){const b=Math.max(0,Math.round(Number(C.stargazers_count)||0));if(g+=b,typeof C.language=="string"&&C.language.trim()){const R=as(C.language);F.set(R,(F.get(R)??0)+(C.fork?1:2))}}let L;if(F.size===0)L=es.map(C=>({...C}));else{const C=[...F.entries()].sort((w,d)=>d[1]-w[1]).slice(0,4),b=C.reduce((w,[,d])=>w+d,0)||1;L=C.map(([w,d])=>({name:w,pct:Math.max(1,Math.round(d/b*100))}));const R=L.reduce((w,d)=>w+d.pct,0);L[0]&&R!==100&&(L[0].pct=Math.max(1,L[0].pct+(100-R)))}const H=[...s].sort((C,b)=>{const R=(Number(b.stargazers_count)||0)-(Number(C.stargazers_count)||0);return R!==0?R:String(b.pushed_at||"").localeCompare(String(C.pushed_at||""))}).slice(0,4).map(C=>({name:typeof C.name=="string"&&C.name.trim()?C.name.trim():"repo",desc:(C.description||"GitHub repository").trim(),lang:C.language?as(C.language):"CODE",stars:Math.max(0,Math.round(Number(C.stargazers_count)||0)),url:Pe(C.html_url,!1)?C.html_url:`https://github.com/${encodeURIComponent(a)}`}));let v=0;const D=Date.now(),Y=864e5,_=Array.from({length:24},()=>[0,0,0,0,0,0,0]),i=new Array(12).fill(0),T=new Date(D),E=T.getUTCFullYear(),$=T.getUTCMonth();for(const C of n){let b=1;if(C.type==="PushEvent"){const R=typeof C.payload?.size=="number"&&C.payload.size>0?C.payload.size:Array.isArray(C.payload?.commits)?C.payload.commits.length:1;v+=Math.max(1,Math.round(R)),b=Math.min(4,Math.max(1,Math.ceil(R/2)))}if(C.created_at){const R=Date.parse(C.created_at);if(Number.isFinite(R)){const w=Math.max(0,Math.floor((D-R)/Y));if(w<168){const u=23-Math.floor(w/7),z=new Date(R).getUTCDay(),o=_[u];o&&o[z]!==void 0&&(o[z]=Math.min(4,o[z]+b))}const d=new Date(R),x=(E-d.getUTCFullYear())*12+($-d.getUTCMonth());x>=0&&x<12&&(i[11-x]+=b)}}}for(const C of s){if(!C.pushed_at)continue;const b=Date.parse(C.pushed_at);if(!Number.isFinite(b))continue;const R=new Date(b),w=(E-R.getUTCFullYear())*12+($-R.getUTCMonth());w>=0&&w<12&&(i[11-w]+=2)}const r=Math.max(n.length,v+n.length);return{handle:a,updatedAt:D,publicRepos:l,totalStars:g,followers:p,recentCommits:v,events:r,languages:L,monthlyActivity:i,recentWeeks:_,repos:H}}function Fs(e){return{...e,languages:e.languages.map(t=>({...t})),monthlyActivity:[...e.monthlyActivity],recentWeeks:e.recentWeeks.map(t=>[...t]),repos:e.repos.map(t=>({...t}))}}function fn(e,t,s,n){let a=Ae(s,"activity"),l=!1,p=null,g=0;const F=new Set,L=ns(fe),H=Fe(L??void 0);if(ss(H)){a.handle=H;const r=Ls(H);r&&(a={...a,source:"github",syncing:!1,error:null,handle:r.handle,events:r.events,publicRepos:r.publicRepos,totalStars:r.totalStars,followers:r.followers,recentCommits:r.recentCommits,languages:r.languages,monthlyActivity:r.monthlyActivity,recentWeeks:r.recentWeeks,repos:r.repos.length>0?r.repos:a.repos,updatedAt:r.updatedAt})}const v=()=>{if(l)return;const r={source:a.source,handle:a.handle||null,lens:a.lens,events:a.events,streak:a.streak,activeDays:a.activeDays,uptimeDays:a.uptimeDays,publicRepos:a.publicRepos,totalStars:a.totalStars,followers:a.followers,recentCommits:a.recentCommits,languages:a.languages,repos:a.repos,updatedAt:a.updatedAt};e.write(nn,JSON.stringify(r,null,2))},D=()=>{if(l)return;v();const r=Fs(a);t.emit("stats:state",r),F.forEach(C=>{try{C(r)}catch{}})};v();const Y=()=>Fs(a),_=r=>{l||!he.includes(r)||a.lens===r||(a.lens=r,D())},i=r=>{if(l)return a.lens;const C=he.indexOf(a.lens),b=C>=0?C:0,R=r>=0?1:-1,w=he[(b+R+he.length)%he.length]??"activity";return w!==a.lens&&(a.lens=w,D()),a.lens},T=()=>{l||(g+=1,p?.abort(),p=null,is(fe),is(Ie),a=Ae(s,a.lens),a.handle="",D())},E=r=>{a={...a,source:"github",syncing:!1,error:null,handle:r.handle,events:r.events,publicRepos:r.publicRepos,totalStars:r.totalStars,followers:r.followers,recentCommits:r.recentCommits,languages:r.languages,monthlyActivity:r.monthlyActivity,recentWeeks:r.recentWeeks,repos:r.repos.length>0?r.repos:aa(s),updatedAt:r.updatedAt}};return{getState:Y,setLens:_,cycleLens:i,syncGithub:async r=>{if(l)return Y();const C=Fe(r!==void 0?r:a.handle||ns(fe)||s?.exposure.githubHandle);if(!ss(C))return a.syncing=!1,a.error=r!==void 0?"INVALID HANDLE":"NO HANDLE",D(),t.toast(r!==void 0?"GH: INVALID HANDLE":"SET GH: gh <user>","info"),Y();const b=Ls(C);if(b)return We(fe,b.handle),E(b),D(),t.toast(`GH @${b.handle} (CACHED)`,"accent"),Y();g+=1;const R=g;p?.abort();const w=new AbortController;p=w;let d=null;typeof window<"u"&&(d=window.setTimeout(()=>{w.abort()},ln)),a.syncing=!0,a.error=null,D();try{const x=encodeURIComponent(C),c={Accept:"application/vnd.github+json"},[u,z,o]=await Promise.all([fetch(`https://api.github.com/users/${x}`,{headers:c,signal:w.signal}),fetch(`https://api.github.com/users/${x}/repos?sort=updated&per_page=12`,{headers:c,signal:w.signal}),fetch(`https://api.github.com/users/${x}/events/public?per_page=30`,{headers:c,signal:w.signal})]);if(l||R!==g)return Y();if(!u.ok){const m=u.status===404?"GH 404 NOT FOUND":u.status===403?"GH RATE LIMIT":`GH HTTP ${u.status}`;return a={...Ae(s,a.lens),handle:C,syncing:!1,error:m},D(),t.toast(m,"info"),Y()}const M=await u.json(),k=z.ok?await z.json():[],A=o.ok?await o.json():[];if(l||R!==g)return Y();const S=un(C,M,Array.isArray(k)?k:[],Array.isArray(A)?A:[]);return We(fe,S.handle),We(Ie,JSON.stringify(S)),E(S),D(),t.toast(`GH @${S.handle} SYNCED`,"accent"),Y()}catch{return l||R!==g||(a={...Ae(s,a.lens),handle:C,syncing:!1,error:"OFFLINE · LOCAL"},D(),t.toast("GH OFFLINE · LOCAL","info")),Y()}finally{d!==null&&typeof window<"u"&&window.clearTimeout(d),p===w&&(p=null)}},resetLocal:T,subscribe(r){return l?()=>{}:(F.add(r),r(Y()),()=>{F.delete(r)})},destroy(){l||(l=!0,g+=1,p?.abort(),p=null,F.clear())}}}const Rs="lizos-stats-css",hn=[{id:"activity",num:"01",label:"ACT"},{id:"languages",num:"02",label:"STK"},{id:"repos",num:"03",label:"REP"}],$s=["#E05320","#F5F7FA","#8E99A8","#394150"];function gn(){if(typeof document>"u"||document.getElementById(Rs))return;const e=document.createElement("style");e.id=Rs,e.textContent=`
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
  `,document.head.appendChild(e)}function mn(e){try{return Math.round(e).toLocaleString("en-US")}catch{return String(Math.round(e))}}function yn(){let e=null,t=null,s=!1,n=!1,a=0,l=[],p=null,g=null,F={activity:null,languages:null,repos:null},L=null,H=null,v=null,D=null,Y=null,_=null,i=null,T=null,E=null,$=null,r=null,C=null,b=null,R=null,w=null;function d(o){if(!D||n)return;const M=D.getBoundingClientRect(),k=Math.round(M.width),A=Math.round(M.height);if(k<=0||A<=0)return;const S=Math.min(2,Math.max(1,window.devicePixelRatio||1)),m=Math.round(k*S),q=Math.round(A*S);(D.width!==m||D.height!==q)&&(D.width=m,D.height=q);const X=D.getContext("2d");if(!X)return;X.save(),X.setTransform(S,0,0,S,0,0),X.clearRect(0,0,k,A);const N=6,K=5,tt=Math.max(40,k-N*2),gt=Math.max(18,Math.floor((A-K*2)*.34)),f=K+gt+6,P=Math.max(20,A-f-K),V=o.monthlyActivity.slice(-12),st=Math.max(1,...V);let dt=0;V.forEach((ot,bt)=>{ot>=(V[dt]??0)&&(dt=bt)});const G=tt/12,Z=Math.max(3,Math.floor(G*.62)),ut=K+gt;X.fillStyle="#171A21",X.fillRect(N,ut,tt,1),V.forEach((ot,bt)=>{const O=ot>0?Math.max(.12,ot/st):.06,et=Math.max(2,Math.round((gt-2)*O)),W=Math.round(N+bt*G+(G-Z)*.5),Et=ut-et;X.fillStyle=ot<=0?"#14171D":bt===dt?"#E05320":"#F5F7FA",X.fillRect(W,Et,Z,et)});const it=o.recentWeeks.slice(-24),at=24,ct=7,ft=tt/at,h=P/ct,j=Math.max(2,Math.min(4.8,Math.min(ft,h)*.68)),lt=N+(tt-at*ft)*.5+(ft-j)*.5,pt=f+(P-ct*h)*.5+(h-j)*.5,yt=["#14171D","#272D38","#6D7684","#F5F7FA","#E05320"];for(let ot=0;ot<at;ot++){const bt=it[ot]??[0,0,0,0,0,0,0];for(let O=0;O<ct;O++){const et=Math.max(0,Math.min(4,Math.round(bt[O]??0)));X.fillStyle=yt[et]??"#14171D";const W=Math.round(lt+ot*ft),Et=Math.round(pt+O*h);X.fillRect(W,Et,Math.round(j),Math.round(j))}}X.restore()}function x(){n||!s||!e||typeof window>"u"||w===null&&(w=window.requestAnimationFrame(()=>{if(w=null,!n&&s&&e){const o=e.stats.getState();o.lens==="activity"&&d(o)}}))}function c(o){if(!e||!s)return;const M=o.lens==="activity"?"ACT":o.lens==="languages"?"STK":"REP";e.setModeLabel(`STATS · ${M}`),o.lens==="repos"?(e.setDockHint("↑↓ REPO · ←→ LENS · ENT OPEN"),e.setSoftAction('<span class="text-[#E05320]">●</span> OPEN')):(e.setDockHint("←→ LENS · ENT SYNC · BACK"),e.setSoftAction('<span class="text-[#E05320]">●</span> SYNC'))}function u(){if(!e||n)return;const o=e.stats.getState();l.forEach(A=>{const S=A.dataset.statsLens===o.lens;A.dataset.active=String(S),A.setAttribute("aria-selected",String(S))}),p&&g&&(p.dataset.live=String(o.source==="github"||o.syncing),g.textContent=o.syncing?"SYNC...":o.source==="github"&&o.handle?`@${o.handle}`:"LOCAL"),["activity","languages","repos"].forEach(A=>{const S=F[A];S&&(S.dataset.active=String(o.lens===A))}),L&&(L.textContent=mn(o.events)),H&&(H.textContent=o.source==="github"?"GH EVENTS":"EVENTS"),v&&(v.textContent=o.source==="github"?`${o.recentCommits} COMMITS · ${o.publicRepos} REPOS · ${o.totalStars}★`:`${o.streak}D STREAK · ${o.activeDays}D ACTIVE · UP ${o.uptimeDays}D`),o.lens==="activity"&&x();const M=o.languages[0]??{name:"TS",pct:48};Y&&(Y.textContent=M.name),_&&(_.textContent=`${M.pct}%`),i&&(i.textContent=o.source==="github"?`@${o.handle} · ${o.publicRepos} REPOS`:`PRIMARY STACK · ${o.languages.length} LANGS`),T&&(T.innerHTML=o.languages.map((A,S)=>{const m=$s[S]??"#394150";return`<span class="lizos-stats-seg" style="width:${Math.max(4,A.pct)}%;background:${m};"></span>`}).join("")),E&&(E.innerHTML=o.languages.map((A,S)=>{const m=$s[S]??"#394150";return`
            <div class="lizos-stats-lang-row" data-top="${S===0?"true":"false"}">
              <span class="lizos-stats-lang-rank">0${S+1}</span>
              <span class="lizos-stats-lang-name">${I(A.name)}</span>
              <span class="lizos-stats-lang-track">
                <span class="lizos-stats-lang-fill" style="width:${Math.min(100,Math.max(4,A.pct))}%;background:${m};"></span>
              </span>
              <span class="lizos-stats-lang-pct">${A.pct}%</span>
            </div>
          `}).join(""));const k=o.repos.slice(0,4);k.length>0?a=Math.max(0,Math.min(k.length-1,a)):a=0,$&&($.innerHTML=k.map((A,S)=>{const m=S===a,q=o.source==="github"||A.stars>0?`★ ${A.stars}`:A.status||"OPEN";return`
            <button
              type="button"
              role="option"
              class="lizos-stats-repo-row"
              data-stats-repo="${S}"
              data-active="${m?"true":"false"}"
              aria-selected="${m?"true":"false"}"
            >
              <span class="lizos-stats-repo-main">
                <span class="lizos-stats-repo-name">${I(A.name)}</span>
                <span class="lizos-stats-repo-desc">${I(A.desc)}</span>
              </span>
              <span class="lizos-stats-repo-meta">
                <span class="lizos-stats-repo-star">${I(q)}</span>
                <span class="lizos-stats-repo-lang">${I(A.lang)}</span>
              </span>
            </button>
          `}).join("")),r&&C&&(o.error?r.textContent=o.error:o.lens==="repos"?r.textContent="↑↓ SELECT · ENT OPEN":r.textContent=o.source==="github"?`GH · ${o.followers} FOLLOWERS`:"←→ LENS · ENT SYNC",C.textContent=o.source==="github"?"LIVE CACHE 15M":"TELEMETRY V2"),c(o)}function z(o){if(!e)return;const k=e.stats.getState().repos[o];!k||!Pe(k.url)||(y("latch"),U(.85,"latch"),k.url.startsWith("/")?e.navigate(k.url):window.open(k.url,"_blank","noopener,noreferrer"))}return{id:"stats",mount(o,M){gn(),e=M,t=o,o.className="lizos-app-view lizos-stats",o.removeAttribute("style"),o.innerHTML=`
        <div class="lizos-stats-bar">
          <div class="lizos-stats-tabs" role="tablist" aria-label="Stats lenses">
            ${hn.map(k=>`
                <button
                  type="button"
                  role="tab"
                  class="lizos-stats-tab"
                  data-stats-lens="${k.id}"
                  data-active="false"
                  aria-selected="false"
                >
                  <span class="lizos-stats-tab-num">${k.num}</span>
                  <span>${k.label}</span>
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
      `,l=[...o.querySelectorAll("[data-stats-lens]")],p=o.querySelector("[data-stats-sync]"),g=o.querySelector("[data-stats-badge-text]"),F={activity:o.querySelector('[data-stats-panel="activity"]'),languages:o.querySelector('[data-stats-panel="languages"]'),repos:o.querySelector('[data-stats-panel="repos"]')},L=o.querySelector("[data-stats-hero-num]"),H=o.querySelector("[data-stats-hero-unit]"),v=o.querySelector("[data-stats-hero-sub]"),D=o.querySelector("[data-stats-canvas]"),Y=o.querySelector("[data-stats-lang-hero]"),_=o.querySelector("[data-stats-lang-pct]"),i=o.querySelector("[data-stats-lang-sub]"),T=o.querySelector("[data-stats-segbar]"),E=o.querySelector("[data-stats-lang-list]"),$=o.querySelector("[data-stats-repo-list]"),r=o.querySelector("[data-stats-foot-left]"),C=o.querySelector("[data-stats-foot-right]"),l.forEach(k=>{k.addEventListener("click",()=>{const A=k.dataset.statsLens;A&&(M.stats.setLens(A),y("tick"),U(.45,"tick"),M.focusChassis())},{signal:M.signal})}),p?.addEventListener("click",()=>{y("latch"),U(.75,"latch"),M.stats.syncGithub(),M.focusChassis()},{signal:M.signal}),$?.addEventListener("click",k=>{const A=k.target?.closest("[data-stats-repo]");if(!A)return;const S=Number(A.dataset.statsRepo);Number.isFinite(S)&&(a=S,u(),z(S),M.focusChassis())},{signal:M.signal}),typeof ResizeObserver<"u"&&D&&(R=new ResizeObserver(()=>{s&&!n&&x()}),R.observe(D)),b=M.stats.subscribe(()=>{n||u()}),u()},onActivate(){s=!0,u(),x()},onDeactivate(){s=!1,w!==null&&(window.cancelAnimationFrame(w),w=null)},onDpad(o){if(!e)return!1;if(o==="left"||o==="right")return e.stats.cycleLens(o==="left"?-1:1),y("tick"),U(.45,"tick"),!0;if(o==="up"||o==="down"){const M=e.stats.getState();if(M.lens==="repos"&&M.repos.length>0)return a=(a+(o==="up"?-1:1)+M.repos.length)%M.repos.length,u(),y("tick"),U(.35,"tick"),!0}return!1},onConfirm(){return e?e.stats.getState().lens==="repos"?(z(a),!0):(y("latch"),U(.75,"latch"),e.stats.syncGithub(),!0):!1},onBack(){return!1},getOsd(o){const M=e?.stats.getState();return o==="left"||o==="right"?"NAV ←→ · 切换统计视图 (ACT/STK/REP)":o==="up"||o==="down"?M?.lens==="repos"?"NAV ↑↓ · 选择仓库项目":"NAV ←→ · 切换统计维度":o==="exec"?M?.lens==="repos"?"ENT · 打开选中仓库":"ENT · 同步 GitHub 遥测":o==="return"?"BACK · 返回 MAIN 主屏":null},getBadgeText(){if(!e)return"1.8K";const o=e.stats.getState();return o.source==="github"&&o.handle?`@${o.handle}`:o.events>=1e3?`${(o.events/1e3).toFixed(1)}K`:String(o.events)},destroy(){n=!0,s=!1,w!==null&&(window.cancelAnimationFrame(w),w=null),R?.disconnect(),R=null,b?.(),b=null,t&&(t.innerHTML=""),t=null,l=[],p=null,g=null,F={activity:null,languages:null,repos:null},L=null,H=null,v=null,D=null,Y=null,_=null,i=null,T=null,E=null,$=null,r=null,C=null,e=null}}}const Ds="lizos-sys-css";function vn(){if(typeof document>"u"||document.getElementById(Ds))return;const e=document.createElement("style");e.id=Ds,e.textContent=`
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
  `,document.head.appendChild(e)}function bn(e=te()){return Pt.find(t=>t.id===e)?.label??e.toUpperCase()}function wn(){let e=null,t=null,s=0,n=[],a=null,l=null,p=null,g=null,F=null,L=null,H=null,v=null,D=null,Y=null;const _=6,i=()=>{if(!e)return;const E=document.documentElement.classList.contains("dark"),$=Math.round(Gt()*100),r=$>0?`${$}%`:"MUTE",C=bn(),b=e.getScanlinesEnabled(),R=e.payload?.exposure.uptimeDays??913,w=e.getTapeState().playing,d=e.proc.list(),x=d.filter(c=>c.state==="RUNNING").length;a&&(a.textContent=r),l&&(l.textContent=E?"907X DARK":"TP-7 SILVER"),p&&(p.textContent=C),g&&(g.textContent=b?"ON":"OFF"),F&&(F.textContent=`${x} RUNNING · VIEW`),L&&(L.textContent=`CPU:120HZ · AUD:${w?"ACT":r} · PROC:${x}/${d.length} · UP:${R}D`),n.forEach((c,u)=>{const z=u===s;c.dataset.active=String(z),c.setAttribute("aria-selected",String(z))})},T=(E,$,r)=>{if(e){if(E===0)r?Qs():$e($)>0&&y("tick"),U(.75,"latch");else if(E===1){y("toggle"),U(.9,"latch");const C=document.querySelector("[data-theme-toggle]");C?C.click():(document.documentElement.classList.toggle("dark"),window.dispatchEvent(new CustomEvent("archive:theme-change")))}else if(E===2){if($===1)Oe();else{const C=te(),b=Pt.findIndex(w=>w.id===C),R=Pt[(b-1+Pt.length)%Pt.length]?.id??"wave";Js(R)}y("tick"),U(1,"shutter")}else if(E===3)e.setScanlinesEnabled(!e.getScanlinesEnabled()),y("toggle"),U(.6,"click");else if(E===4){y("latch"),U(.75,"latch"),e.openApp("term",{pushHistory:!0,subLaunch:"ps"});return}else E===5&&(y("shutter"),U(.95,"shutter"),e.openBootDeck());window.setTimeout(()=>{e?.signal.aborted||i()},25)}};return{id:"sys",mount(E,$){vn(),e=$,t=E,E.className="lizos-app-view lizos-sys",E.removeAttribute("style"),E.innerHTML=`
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
      `,n=[...E.querySelectorAll("[data-sys-idx]")],a=E.querySelector("[data-sys-audio]"),l=E.querySelector("[data-sys-theme]"),p=E.querySelector("[data-sys-fx]"),g=E.querySelector("[data-sys-scan]"),F=E.querySelector("[data-sys-procs]"),L=E.querySelector("[data-sys-diag]"),n.forEach((r,C)=>{r.addEventListener("click",()=>{s=C,T(C,1,!0),e?.focusChassis()},{signal:$.signal})}),H=Zs(()=>{$.signal.aborted||i()}),v=$.proc.subscribe(()=>{$.signal.aborted||i()}),D=$.bus.on("sys:scanlines",()=>{$.signal.aborted||i()}),Y=new MutationObserver(()=>{$.signal.aborted||i()}),Y.observe(document.documentElement,{attributes:!0,attributeFilter:["class"]}),window.addEventListener("liz07:fx-change",i,{signal:$.signal}),window.addEventListener("archive:theme-change",i,{signal:$.signal}),i()},onActivate(){e&&(e.setModeLabel("SYS"),e.setDockHint("↑↓ OPT · ←→ ADJ · ● SET"),e.setSoftAction('<span class="text-[#E05320]">●</span> SET')),i()},onDeactivate(){},onDpad(E){return E==="up"||E==="down"?(s=(s+(E==="up"?-1:1)+_)%_,i(),y("tick"),U(.4,"tick"),!0):E==="right"?(T(s,1,!1),!0):E==="left"&&s<4?(T(s,-1,!1),!0):!1},onConfirm(){return T(s,1,!0),!0},onBack(){return!1},getOsd(E){return E==="up"||E==="down"?"NAV ↑↓ · 选择硬件设置项":E==="left"||E==="right"?"NAV ←→ · 调节音量 / 切换 FX":E==="exec"?s===4?"ENT · 在终端查看进程列表":s===5?"ENT · 唤起 TP-7 待机封面":"ENT · 切换当前硬件选项":E==="return"?"BACK · 返回 MAIN 主屏":null},getBadgeText(){return typeof document<"u"&&document.documentElement.classList.contains("dark")?"907X":"TP-7"},destroy(){H?.(),H=null,v?.(),v=null,D?.(),D=null,Y?.disconnect(),Y=null,t&&(t.innerHTML=""),t=null,n=[],a=null,l=null,p=null,g=null,F=null,L=null,e=null}}}const Ns="lizos-term-css",ge=["ps","top","kill","ls","cd","pwd","cat","echo","rm","pet","stats","gh","reboot","open","play","pause","prev","next","theme","fx","vol","sound","neofetch","tetris","mario","arcade","sys","archive","clear","home","exit","help"];function En(){if(typeof document>"u"||document.getElementById(Ns))return;const e=document.createElement("style");e.id=Ns,e.textContent=`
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
  `,document.head.appendChild(e)}function na(e){return e==="/"?"~":e}function Is(e,t){return`<div class="lizos-term-line"><span class="lizos-term-prompt">liz07:<span class="lizos-term-path">${I(na(e))}</span>$</span> <span class="lizos-term-cmd">${I(t)}</span></div>`}function Hs(e=te()){return Pt.find(t=>t.id===e)?.label??e.toUpperCase()}function Os(e){return e.length>=2&&(e.startsWith('"')&&e.endsWith('"')||e.startsWith("'")&&e.endsWith("'"))?e.slice(1,-1):e}function Sn(){let e=null,t=null,s=null,n=null,a=null,l=null,p=!1,g="/";const F=["neofetch","ps","ls","help"];let L=F.length,H=0;const v=new Set;let D=null;const Y=()=>{v.forEach(d=>window.clearTimeout(d)),v.clear()},_=d=>{g=d,n&&(n.textContent=na(d))},i=d=>{if(s){for(Y(),s.insertAdjacentHTML("beforeend",d.join(""));s.children.length>64;)s.firstElementChild?.remove();s.scrollTop=s.scrollHeight}},T=(d=!1)=>{if(!s)return;Y();const x=e?.payload,c=e?.pet.getState(),u=[Is(g,"uname -a"),`<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> Liz Folio v2.0 microkernel · ${x?.frames?.length??6} frames</div>`,`<div class="lizos-term-line"><span class="lizos-term-accent">&gt;</span> UNIT-07 L${c?.level??1} ${I(c?.mood??"IDLE")} · VFS mounted</div>`,`<div class="lizos-term-line lizos-term-dim">↑↓ hist · Tab/→ complete · 'help'</div>`];if(!d||Nt()){s.innerHTML=u.join(""),s.scrollTop=s.scrollHeight;return}s.innerHTML="",u.forEach((z,o)=>{const M=window.setTimeout(()=>{v.delete(M),!(e?.signal.aborted||!s)&&(s.insertAdjacentHTML("beforeend",z),s.scrollTop=s.scrollHeight)},o*20);v.add(M)})},E=d=>{if(!e)return null;const x=d.trim();if(!x||x==="~"||x==="/home/liz07")return"/";const c=e.vfs.resolve(g,x),u=e.vfs.stat(c);if(u?.kind==="dir")return u.path;if(g==="/"&&!x.startsWith("/")){const z=e.vfs.resolve("/archive",x),o=e.vfs.stat(z);if(o?.kind==="dir")return o.path}return null},$=d=>{const x=d.trim().toLowerCase(),c=e?.payload;if(!c||!x)return null;const u=c.frames.find(k=>k.code.toLowerCase()===x);if(u)return{code:u.code,title:u.title,meta:u.meta||u.kind,summary:u.summary,url:u.url};const z=c.essays.find(k=>k.code.toLowerCase()===x);if(z)return{code:z.code,title:z.title,meta:z.meta,summary:z.summary||z.url,url:z.url};if(c.dailyCode.toLowerCase()===x||x==="daily")return{code:c.dailyCode,title:c.dailyTitle,meta:`${c.dailyFullDate||c.dailyDate} · ${c.dailyMood}`,summary:c.dailyTitle,url:`/daily#${c.dailyCode}`};const o=c.labs.find(k=>k.code.toLowerCase()===x)||(x==="lab"?c.labs[0]:void 0);if(o)return{code:o.code,title:o.title,meta:o.meta,summary:o.summary,url:o.url};const M=c.projects.find(k=>k.vol.toLowerCase()===x)||(x==="project"?c.projects[0]:void 0);return M?{code:M.vol,title:M.title,meta:M.status,summary:M.tagline,url:M.url}:null},r=d=>{const x=e?.payload,c=[...x?.frames.map(m=>m.code)??[],...x?.essays.map(m=>m.code)??[],...x?.labs.map(m=>m.code)??[],...x?.dailyCode?[x.dailyCode]:[]],u=e?e.vfs.ls(g):[],z=u.map(m=>m.kind==="dir"?`${m.name}/`:m.name),o=u.filter(m=>m.kind==="dir").map(m=>m.name),M=d.split(/\s+/);if(M.length<=1){const m=(M[0]||"").toLowerCase();return m?ge.filter(q=>q.startsWith(m)):[...ge]}const k=M[0]?.toLowerCase()||"",A=(M[M.length-1]||"").toLowerCase();let S;return k==="cd"?S=[...o,"..","~","/archive","/lab","/notes","/sys","/arcade"]:k==="ls"?S=[...z,"/","/archive","/lab","/notes","/sys"]:k==="cat"||k==="rm"?S=[...z,...c,"/sys/stats.json","/notes/readme.txt","/sys/info","/sys/pet.json"]:k==="kill"?S=["2","3","4","tape","stats","pet"]:k==="pet"?S=["feed","ping","sleep","wake","status","open"]:k==="stats"?S=["act","stack","repos","status","open"]:k==="gh"?S=["reset"]:k==="fx"?S=Pt.map(m=>m.id):k==="vol"||k==="sound"?S=["+","-","mute","on","25","50","75","100"]:k==="open"?S=[...c,"slide0","slide1","slide2","slide3","slide4"]:S=[...z,...c],S.filter(m=>m.toLowerCase().startsWith(A))},C=()=>{if(!l)return;const x=l.value.trimStart();if(!x){l.value=ge[H%ge.length]||"neofetch",H=(H+1)%ge.length,l.focus(),y("tick");return}const c=x.split(/\s+/),u=r(x);if(u.length===0){y("microTick");return}if(c.length===1){const z=u.findIndex(M=>M.toLowerCase()===c[0]?.toLowerCase()),o=z>=0?u[(z+1)%u.length]:u[0];o&&(l.value=o)}else{const z=c[c.length-1]||"",o=u.findIndex(k=>k.toLowerCase()===z.toLowerCase()),M=o>=0?u[(o+1)%u.length]:u[0];M&&(c[c.length-1]=M,l.value=c.join(" "))}l.focus(),y("tick")},b=(d,x)=>{if(!e)return[d];const c=e.proc.list(),u=[d];if(x){const z=e.pet.getState(),o=e.stats.getState(),M=c.filter(k=>k.state==="RUNNING").length;u.push(`<div class="lizos-term-line"><span class="lizos-term-accent">TOP</span> ${M}/${c.length} RUN · PET L${z.level} ${z.energy}% · STATS ${o.source==="github"&&o.handle?`@${I(o.handle)}`:`${o.events}E`}</div>`)}return u.push('<div class="lizos-term-line lizos-term-dim">PID  NAME            STATE    DETAIL</div>'),c.forEach(z=>{const o=z.state==="RUNNING"?"lizos-term-accent":z.state==="IDLE"?"lizos-term-ok":"lizos-term-dim",M=String(z.pid).padEnd(4," "),k=z.name.padEnd(15," "),A=z.state.padEnd(8," ");u.push(`<div class="lizos-term-line">${I(M)} ${I(k)} <span class="${o}">${I(A)}</span> ${I(z.detail||"")}</div>`)}),u},R=d=>{if(!e)return;const x=d.trim();if(!x){T(!1);return}F[F.length-1]!==x&&(F.push(x),F.length>32&&F.shift()),L=F.length,e.bus.emit("term:cmd",{cmd:x});const c=x.split(/\s+/),u=(c[0]||"").toLowerCase(),z=c.slice(1),o=z.join(" ").trim(),M=o.toLowerCase(),k=Is(g,x),A=e.payload;if(u==="clear"){s&&(s.innerHTML=""),y("tick");return}if(u==="home"||u==="exit"||u==="back"){l?.blur(),y("tick"),U(.75,"click"),u==="home"?e.openApp("home",{pushHistory:!1}):e.goBack();return}if(u==="archive"){l?.blur(),y("latch"),e.openApp("archive",{pushHistory:!0});return}if(u==="arcade"){l?.blur(),y("latch"),e.openApp("arcade",{pushHistory:!0});return}if(u==="tetris"){l?.blur(),y("latch"),e.openApp("arcade",{pushHistory:!0,subLaunch:"tetris"});return}if(u==="mario"){l?.blur(),y("latch"),e.openApp("arcade",{pushHistory:!0,subLaunch:"mario"});return}if(u==="sys"){l?.blur(),y("latch"),e.openApp("sys",{pushHistory:!0});return}if(u==="boot"||u==="tp7"){y("click"),i([k,'<div class="lizos-term-line"><span class="lizos-term-accent">→</span> opening TP-7 standby deck...</div>']),e.openBootDeck();return}if(u==="ps"||u==="top"){i(b(k,u==="top")),y("tick");return}if(u==="kill"){if(!o){i([k,'<div class="lizos-term-line lizos-term-dim">usage: kill &lt;pid|name&gt; (2:tape 3:stats 4:pet)</div>']),y("tick");return}const S=e.proc.kill(o);y(S.ok?"latch":"tick"),S.ok&&U(.8,"latch"),i([k,`<div class="lizos-term-line"><span class="${S.ok?"lizos-term-ok":"lizos-term-err"}">[${S.ok?"OK":"ERR"}]</span> ${I(S.msg)}</div>`]);return}if(u==="pwd"){i([k,`<div class="lizos-term-line"><span class="lizos-term-ok">${I(g)}</span></div>`]),y("tick");return}if(u==="cd"){const S=E(o);if(!S){i([k,`<div class="lizos-term-line lizos-term-err">cd: no such directory: ${I(o)}</div>`]),y("tick");return}_(S),i([k,`<div class="lizos-term-line lizos-term-dim">cwd → ${I(S)}</div>`]),y("tick");return}if(u==="ls"){const S=o?e.vfs.resolve(g,o):g,m=e.vfs.stat(S);if(!m){i([k,`<div class="lizos-term-line lizos-term-err">ls: cannot access '${I(o)}': No such path</div>`]),y("tick");return}if(m.kind==="file"){i([k,`<div class="lizos-term-line">${I(m.name)} <span class="lizos-term-dim">${m.size}B ${m.readonly?"RO":"RW"}</span></div>`]),y("tick");return}const q=e.vfs.ls(m.path);if(q.length===0){i([k,'<div class="lizos-term-line lizos-term-dim">(empty)</div>']),y("tick");return}const X=q.map(N=>N.kind==="dir"?`<span class="lizos-term-accent">${I(N.name)}/</span>`:`<span class="lizos-term-cmd">${I(N.name)}</span>`);i([k,`<div class="lizos-term-line">${X.join("  ")}</div>`]),y("tick");return}if(u==="cat"){if(!o){i([k,'<div class="lizos-term-line lizos-term-dim">usage: cat &lt;file|code&gt;</div>']),y("tick");return}const S=M==="readme"||M==="readme.md"?"/notes/readme.txt":e.vfs.resolve(g,o),m=e.vfs.read(S);if(m!==null){const X=m.split(`
`).slice(0,28);i([k,...X.map(N=>`<div class="lizos-term-line">${I(N||" ")}</div>`)]),y("tick");return}const q=$(M);if(q){i([k,`<div class="lizos-term-line"><span class="lizos-term-accent">[${I(q.code)}]</span> ${I(q.title)}</div>`,`<div class="lizos-term-line lizos-term-dim">${I(q.meta)} · 'open ${I(q.code)}'</div>`]),y("tick");return}i([k,`<div class="lizos-term-line lizos-term-err">cat: ${I(o)}: No such file or code</div>`]),y("tick");return}if(u==="echo"){const S=/^(.*?)\s*(>>?)\s*(\S+)\s*$/.exec(o);if(!S){i([k,`<div class="lizos-term-line">${I(Os(o))}</div>`]),y("tick");return}const m=Os((S[1]??"").trim()),q=S[2],X=S[3]??"",N=e.vfs.resolve(g,X),K=q===">>"?e.vfs.append(N,m):e.vfs.write(N,m);y(K?"click":"tick"),i([k,K?`<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> ${q===">>"?"appended":"wrote"} ${m.length}B → ${I(N)}</div>`:`<div class="lizos-term-line lizos-term-err">[ERR] vfs: read-only or invalid path: ${I(N)}</div>`]);return}if(u==="rm"){if(!o){i([k,'<div class="lizos-term-line lizos-term-dim">usage: rm &lt;path&gt;</div>']),y("tick");return}const S=e.vfs.resolve(g,o);if(e.vfs.rm(S)){y("click"),i([k,`<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> removed ${I(S)}</div>`]);return}const q=e.vfs.stat(S);y("tick"),i([k,`<div class="lizos-term-line lizos-term-err">rm: ${q?.readonly?"read-only":"cannot remove"} '${I(S)}'</div>`]);return}if(u==="pet"){const S=(z[0]||"status").toLowerCase();if(S==="open"){l?.blur(),y("latch"),e.openApp("pet",{pushHistory:!0});return}if(S==="feed"){const m=e.pet.feed();y("latch"),U(.75,"latch"),i([k,`<div class="lizos-term-line"><span class="lizos-term-accent">[PET]</span> +15 XP · L${m.level} (${m.xp}/${m.xpMax}) · EN ${m.energy}% · ${m.mood}</div>`]);return}if(S==="ping"){const m=e.pet.ping();y("click"),U(.6,"click"),i([k,`<div class="lizos-term-line"><span class="lizos-term-accent">[PET]</span> +10 XP · L${m.level} (${m.xp}/${m.xpMax}) · ${m.mood}</div>`]);return}if(S==="sleep"||S==="wake"){const m=e.pet.getState(),X=S==="sleep"&&!m.sleeping||S==="wake"&&m.sleeping||S==="sleep"?e.pet.toggleSleep():m;y("toggle"),i([k,`<div class="lizos-term-line"><span class="lizos-term-ok">[PET]</span> ${X.sleeping?"SLEEPING":"AWAKE"} · EN ${X.energy}% · ${X.mood}</div>`]);return}if(S==="status"){const m=e.pet.getState();y("tick"),i([k,`<div class="lizos-term-line"><span class="lizos-term-accent">${I(m.name)}</span> LVL ${m.level} (${m.xp}/${m.xpMax} XP) · EN ${m.energy}% · ${m.mood}</div>`]);return}i([k,'<div class="lizos-term-line lizos-term-dim">usage: pet [feed|ping|sleep|wake|status|open]</div>']),y("tick");return}if(u==="stats"){const S=(z[0]||"").toLowerCase();if(!S||S==="open"){l?.blur(),y("latch"),e.openApp("stats",{pushHistory:!0});return}if(S==="act"||S==="activity"){e.stats.setLens("activity"),l?.blur(),y("latch"),e.openApp("stats",{pushHistory:!0});return}if(S==="stack"||S==="lang"||S==="languages"){e.stats.setLens("languages"),l?.blur(),y("latch"),e.openApp("stats",{pushHistory:!0});return}if(S==="repos"||S==="repo"){e.stats.setLens("repos"),l?.blur(),y("latch"),e.openApp("stats",{pushHistory:!0});return}if(S==="status"){const m=e.stats.getState(),q=m.languages[0];y("tick"),i([k,`<div class="lizos-term-line"><span class="lizos-term-accent">[STATS]</span> ${m.source==="github"&&m.handle?`@${I(m.handle)}`:"LOCAL"} · ${m.events} EVENTS · ${q?`${I(q.name)} ${q.pct}%`:""} · LENS ${m.lens.toUpperCase()}</div>`]);return}i([k,'<div class="lizos-term-line lizos-term-dim">usage: stats [act|stack|repos|status|open]</div>']),y("tick");return}if(u==="gh"){const S=(z[0]||"").trim();if(S.toLowerCase()==="reset"){e.stats.resetLocal(),y("toggle"),i([k,'<div class="lizos-term-line"><span class="lizos-term-ok">[GH]</span> reset to LOCAL telemetry</div>']);return}if(!S&&!e.stats.getState().handle){i([k,'<div class="lizos-term-line lizos-term-dim">usage: gh &lt;username|reset&gt;</div>']),y("tick");return}y("tick"),i([k,`<div class="lizos-term-line"><span class="lizos-term-accent">[GH]</span> syncing ${S?`@${I(S.replace(/^@+/,""))}`:"stored handle"}...</div>`]),e.stats.syncGithub(S||void 0).then(m=>{!e||e.signal.aborted||(m.error?i([`<div class="lizos-term-line lizos-term-err">[GH] ${I(m.error)} (fallback LOCAL)</div>`]):i([`<div class="lizos-term-line"><span class="lizos-term-ok">[GH]</span> @${I(m.handle)} · ${m.publicRepos} repos · ${m.totalStars}★ · ${m.events} events</div>`]))});return}if(u==="reboot"){l?.blur(),e.focusChassis(),y("latch"),U(.9,"latch"),i([k,'<div class="lizos-term-line"><span class="lizos-term-accent">[SYS]</span> rebooting Liz Folio...</div>']),e.openApp("home",{pushHistory:!1}),e.bus.emit("ui:reboot",{force:!0});return}if(u==="open"){if(!M){const X=g.startsWith("/archive/selected")?1:g.startsWith("/archive/writing")?2:g.startsWith("/archive/field")?3:g.startsWith("/sys")?4:0;y("click"),e.scrollToSlide(X),i([k,`<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> slide → 0${X+1}</div>`]);return}const S=/^(?:slide)?([0-4])$/.exec(M);if(S){const X=Number(S[1]);y("click"),e.scrollToSlide(X),i([k,`<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> scrolling to slide ${X}</div>`]);return}const m={hub:0,selected:1,writing:2,field:3,exposure:4};if(M in m){const X=m[M];y("click"),e.scrollToSlide(X),i([k,`<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> slide → ${M}</div>`]);return}if(M==="shelf"||M==="uses"){y("click"),i([k,'<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> opening /shelf</div>']),e.navigate("/shelf");return}const q=$(M);if(q){y("click"),i([k,`<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> opening ${I(q.code)} → ${I(q.url)}</div>`]),e.navigate(q.url);return}i([k,`<div class="lizos-term-line lizos-term-err">open: target '${I(o)}' not found</div>`]),y("tick");return}if(u==="play"||u==="pause"){const S=e.getTapeState();(u==="play"&&!S.playing||u==="pause"&&S.playing)&&e.toggleTape();const m=e.getTapeState();y("latch"),U(.75,"latch"),i([k,`<div class="lizos-term-line"><span class="lizos-term-ok">[TAPE]</span> ${m.playing?"PLAYING":"PAUSED"} · ${I(m.track.code)} ${Ze(m.currentTime)}</div>`]);return}if(u==="prev"||u==="next"){u==="prev"?e.prevTape():e.nextTape();const S=e.getTapeState();y("tick"),U(.55,"tick"),i([k,`<div class="lizos-term-line"><span class="lizos-term-ok">[TAPE]</span> ${I(S.track.code)} ${I(S.track.title)}</div>`]);return}if(u==="theme"){const S=document.querySelector("[data-theme-toggle]");S?S.click():(document.documentElement.classList.toggle("dark"),window.dispatchEvent(new CustomEvent("archive:theme-change"))),y("toggle"),U(.85,"latch"),window.setTimeout(()=>{if(e?.signal.aborted)return;const m=document.documentElement.classList.contains("dark");i([k,`<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> chassis → ${m?"907X DARK":"TP-7 SILVER"}</div>`])},35);return}if(u==="fx"){const S=M?Pt.find(q=>q.id===M||q.label.toLowerCase()===M):void 0;if(M&&!S){i([k,'<div class="lizos-term-line lizos-term-dim">usage: fx [wave|hybrid|sweep|radar]</div>']),y("tick");return}const m=S?Js(S.id):Oe();y("tick"),U(1,"shutter"),i([k,`<div class="lizos-term-line"><span class="lizos-term-ok">[OK]</span> fx → <span class="lizos-term-cmd">${Hs(m)}</span></div>`]);return}if(u==="vol"||u==="sound"){if(!M){if(u==="sound"){const q=Qs(),X=Math.round(Gt()*100);i([k,`<div class="lizos-term-line"><span class="lizos-term-ok">[VOL]</span> ${q?`${X}%`:"MUTE"}</div>`]);return}const m=Math.round(Gt()*100);y("tick"),i([k,`<div class="lizos-term-line"><span class="lizos-term-ok">[VOL]</span> ${m>0?`${m}%`:"MUTE"} · vol &lt;0-100|+|-|mute&gt;</div>`]);return}if(M==="+"||M==="up"){const m=$e(1);m>0&&y("tick"),i([k,`<div class="lizos-term-line"><span class="lizos-term-ok">[VOL]</span> ${Math.round(m*100)}%</div>`]);return}if(M==="-"||M==="down"){const m=$e(-1);m>0&&y("tick"),i([k,`<div class="lizos-term-line"><span class="lizos-term-ok">[VOL]</span> ${m>0?`${Math.round(m*100)}%`:"MUTE"}</div>`]);return}if(M==="mute"||M==="off"){Qe(0),i([k,'<div class="lizos-term-line"><span class="lizos-term-ok">[VOL]</span> MUTE</div>']);return}if(M==="on"){ma(!0),y("toggle"),i([k,`<div class="lizos-term-line"><span class="lizos-term-ok">[VOL]</span> ${Math.round(Gt()*100)}%</div>`]);return}const S=Number(M);if(Number.isFinite(S)&&S>=0&&S<=100){const m=Qe(S/100);m>0&&y("tick"),i([k,`<div class="lizos-term-line"><span class="lizos-term-ok">[VOL]</span> ${m>0?`${Math.round(m*100)}%`:"MUTE"}</div>`]);return}i([k,'<div class="lizos-term-line lizos-term-dim">usage: vol &lt;0-100|+|-|mute|on&gt;</div>']);return}if(u==="neofetch"){const S=document.documentElement.classList.contains("dark"),m=Math.round(Gt()*100),q=e.pet.getState(),X=e.stats.getState();i([k,`<div class="lizos-term-line"><span class="lizos-term-accent">█▀█</span> <span class="lizos-term-cmd">Liz Folio v3.0</span> · ${S?"907X DARK":"TP-7 SILVER"}</div>`,`<div class="lizos-term-line"><span class="lizos-term-accent">█▄█</span> fx:${Hs()} · vol:${m>0?`${m}%`:"MUTE"} · scan:${e.getScanlinesEnabled()?"ON":"OFF"}</div>`,`<div class="lizos-term-line lizos-term-dim">pet:L${q.level} ${q.mood} · stats:${X.source==="github"&&X.handle?`@${I(X.handle)}`:"LOCAL"} ${X.events}E · up:${A?.exposure.uptimeDays??914}d</div>`]),y("click");return}if(u==="help"||u==="?"){i([k,'<div class="lizos-term-line"><span class="lizos-term-cmd">ps top kill</span> &lt;pid|name&gt; · <span class="lizos-term-cmd">ls cd pwd cat echo rm</span></div>','<div class="lizos-term-line"><span class="lizos-term-cmd">stats</span> [act|stack|repos] · <span class="lizos-term-cmd">gh</span> [user|reset] · <span class="lizos-term-cmd">pet</span> [feed|ping|sleep]</div>','<div class="lizos-term-line"><span class="lizos-term-cmd">open play pause prev next vol fx theme reboot neofetch</span></div>','<div class="lizos-term-line lizos-term-dim">apps: archive stats arcade tetris mario sys home clear</div>']),y("tick");return}y("tick"),i([k,`<div class="lizos-term-line lizos-term-err">zsh: not found: ${I(u)} (try 'help')</div>`])},w=d=>{!l||F.length===0||(d==="up"?L=Math.max(0,L-1):L=Math.min(F.length,L+1),l.value=L<F.length&&F[L]||"",l.focus(),y("tick"))};return{id:"term",mount(d,x){En(),e=x,t=d,d.className="lizos-app-view lizos-term",d.removeAttribute("style"),d.innerHTML=`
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
      `,s=d.querySelector("[data-term-output]"),n=d.querySelector("[data-term-cwd]"),a=d.querySelector("[data-term-form]"),l=d.querySelector("[data-term-input]"),d.addEventListener("click",()=>{window.getSelection()?.toString()||l?.focus()},{signal:x.signal}),a?.addEventListener("submit",c=>{if(c.preventDefault(),!l)return;const u=l.value;l.value="",U(.95,"latch"),R(u)},{signal:x.signal}),l?.addEventListener("keydown",c=>{if(c.key==="Escape"){c.preventDefault(),c.stopPropagation(),l?.blur(),e?.focusChassis(),y("tick"),e?.goBack();return}if(c.key==="Tab"){c.preventDefault(),c.stopPropagation(),C();return}if(c.key==="ArrowRight"&&l&&l.selectionStart===l.value.length&&l.selectionEnd===l.value.length){c.preventDefault(),c.stopPropagation(),C();return}if(c.key==="ArrowUp"){c.preventDefault(),c.stopPropagation(),w("up");return}if(c.key==="ArrowDown"){c.preventDefault(),c.stopPropagation(),w("down");return}c.stopPropagation()},{signal:x.signal}),D=x.bus.on("term:exec",({cmd:c})=>{!e||!s||(e.getActiveApp()!=="term"&&e.openApp("term",{pushHistory:!0}),R(c))}),T(!1)},onActivate(d){if(p=!0,e&&(e.setModeLabel("TERM"),e.setDockHint("↑↓ HIST · →/TAB COMP · BACK"),e.setSoftAction('<span class="text-[#E05320]">●</span> RUN')),d){const x=E(d);x?_(x):R(d)}window.requestAnimationFrame(()=>{p&&!e?.signal.aborted&&l?.focus()})},onDeactivate(){p=!1,Y(),l?.blur()},onDpad(d){return d==="up"||d==="down"?(w(d),!0):d==="right"?(C(),!0):(d==="left"&&l?.blur(),!1)},onConfirm(){if(!l)return!1;const d=l.value.trim()||"neofetch";return l.value="",U(.95,"latch"),R(d),!0},onBack(){return l?.blur(),!1},getOsd(d){return d==="up"||d==="down"?"NAV ↑↓ · 浏览历史命令":d==="right"?"NAV → · 自动补全命令/路径":d==="exec"?"ENT · 执行当前终端命令":d==="left"||d==="return"?"BACK · 退出终端并返回":d==="focus-term"?"TERM · 返回上一模块":null},getBadgeText(){return"ZSH"},destroy(){p=!1,Y(),D?.(),D=null,t&&(t.innerHTML=""),t=null,s=null,n=null,a=null,l=null,e=null}}}const ia="lizos-vfs-v2",os="lizos-hi-tetris",ls="lizos-hi-mario",xn=["archive","lab","arcade","notes","sys"],Ps=new Set(["/lab","/arcade","/notes"]),kn=new Set(["/sys/pet.json","/sys/stats.json"]),zn={source:"local",handle:null,lens:"activity",events:1842,streak:44,activeDays:268,uptimeDays:914,publicRepos:4,totalStars:0,followers:0,recentCommits:0,languages:[{name:"TS",pct:48},{name:"RS",pct:22},{name:"MDX",pct:20},{name:"SH",pct:10}],repos:[],updatedAt:0},Kt={name:"UNIT-07",level:1,xp:0,xpMax:100,energy:82,mood:"IDLE",sleeping:!1,feedCount:0,lastAction:"BOOT"},Mn=["Liz Folio v3.0 VIRTUAL FILE SYSTEM","================================","/archive/             RO  Site frames, essays, field & exposure","/sys/stats.json       RW  Live code stats & GitHub telemetry snapshot","/arcade/scores.json   RW  High-score registry (tetris/mario)","/notes/               RW  User scratch notes","/sys/pet.json         RW  UNIT-07 persistent companion state","/sys/*                RO  Live hardware nodes (info/volume/theme/fx/uptime)","","TIP: Use ls, cd, cat, write, rm, ps, kill, stats, gh, reboot in TERM."].join(`
`);function He(e){if(typeof window>"u")return 0;try{const t=window.localStorage.getItem(e),s=Number(t);return Number.isFinite(s)&&s>0?Math.floor(s):0}catch{return 0}}function Bs(e,t){if(!(typeof window>"u"))try{const s=Math.max(0,Math.floor(Number.isFinite(t)?t:0));window.localStorage.setItem(e,String(s))}catch{}}function Tn(e){const t=Math.max(0,Math.floor(e)),s=Math.floor(t/3600),n=Math.floor(t%3600/60),a=t%60;return s>0?`${String(s).padStart(2,"0")}:${String(n).padStart(2,"0")}:${String(a).padStart(2,"0")}`:`${String(n).padStart(2,"0")}:${String(a).padStart(2,"0")}`}function Ut(e){let t=e.trim();if(!t||t==="~"||t==="/home/liz07")return"/";t.startsWith("~/")&&(t=`/${t.slice(2)}`),t.startsWith("/home/liz07/")&&(t=`/${t.slice(12)}`),t.startsWith("/")||(t=`/${t}`);const s=t.split("/"),n=[];for(const a of s)!a||a==="."||(a===".."?n.pop():n.push(a));return`/${n.join("/")}`}function qs(e){const t=e.lastIndexOf("/");return t<=0?"/":e.slice(0,t)}function Ce(e){if(e==="/")return"/";const t=e.lastIndexOf("/");return t>=0?e.slice(t+1):e}function Us(e,t){return e.trim().toLowerCase().replace(/[^a-z0-9_-]+/g,"-").replace(/^-+|-+$/g,"")||t}function An(e){const t=new Set(["/archive","/archive/selected","/archive/writing","/archive/field"]),s=new Map;(e?.frames&&e.frames.length>0?e.frames:e?[{code:e.selectedCode,title:e.selectedTitle,summary:e.selectedSummary,meta:e.selectedMeta,url:e.selectedUrl,kind:"6×6 FRAME"}]:[]).forEach((g,F)=>{const L=`/archive/selected/${Us(g.code,`f0${F+1}`)}.txt`;s.set(L,[`CODE: ${g.code}`,`KIND: ${g.kind}`,`TITLE: ${g.title}`,`META: ${g.meta}`,`URL: ${g.url}`,"",g.summary].join(`
`))}),(e?.essays??[]).forEach((g,F)=>{const L=`/archive/writing/${Us(g.code,`e0${F+1}`)}.txt`;s.set(L,[`CODE: ${g.code}`,`TITLE: ${g.title}`,`META: ${g.meta}`,`URL: ${g.url}`,...g.summary?["",g.summary]:[]].join(`
`))}),s.set("/archive/field/daily.txt",[`CODE: ${e?.dailyCode??"D01"}`,`DATE: ${e?.dailyFullDate??e?.dailyDate??"--"}`,`MOOD: ${e?.dailyMood??"CALM"}`,`TITLE: ${e?.dailyTitle??"Field Log"}`].join(`
`));const l=e?.labs&&e.labs.length>0?e.labs.map(g=>`[${g.code}] ${g.title}
${g.meta} · ${g.url}
${g.summary}`).join(`

`):"No lab entries mounted.";s.set("/archive/field/labs.txt",l);const p=e?.projects&&e.projects.length>0?e.projects.map(g=>`[${g.vol} · ${g.status}] ${g.title}
${g.tagline}
URL: ${g.url}`).join(`

`):`[${e?.projectVol??"VOL.01"} · ${e?.projectStatus??"ACTIVE"}] ${e?.projectTitle??"Project"}`;return s.set("/archive/field/projects.txt",p),s.set("/archive/exposure.json",JSON.stringify({coords:e?.coords??"31.23°N 121.47°E",focus:e?.focus??"OPTICS / DESIGN",...e?.exposure??{events:0,streak:0,activeDays:0,uptimeDays:913,records:0}},null,2)),{dirs:t,files:s}}function Cn(){const e=Date.now(),t=new Map;return t.set("/sys/stats.json",{content:JSON.stringify(zn,null,2),mtime:e}),t.set("/sys/pet.json",{content:JSON.stringify(Kt,null,2),mtime:e}),t.set("/notes/readme.txt",{content:Mn,mtime:e}),t.set("/arcade/scores.json",{content:JSON.stringify({tetris:He(os),mario:He(ls)},null,2),mtime:e}),t}function Ln(){const e=Cn();if(typeof window>"u")return{files:e,seeded:!1};try{const t=window.localStorage.getItem(ia);if(!t)return{files:e,seeded:!0};const s=JSON.parse(t);if(s&&s.version===2&&s.files&&typeof s.files=="object"){const n=new Map;for(const[l,p]of Object.entries(s.files)){const g=Ut(l);p&&typeof p.content=="string"&&n.set(g,{content:p.content,mtime:typeof p.mtime=="number"?p.mtime:Date.now()})}let a=!1;for(const l of["/sys/stats.json","/sys/pet.json","/arcade/scores.json"])if(!n.has(l)){const p=e.get(l);p&&(n.set(l,p),a=!0)}return{files:n,seeded:a}}}catch{}return{files:e,seeded:!0}}function Fn(e,t={}){const s=t.getBootTimeMs?.()??Date.now(),n=An(e),{files:a,seeded:l}=Ln(),p=new Set,g=()=>{if(!(typeof window>"u"))try{const w={};a.forEach((x,c)=>{w[c]=x});const d={version:2,files:w};window.localStorage.setItem(ia,JSON.stringify(d))}catch{}};l&&g();const F=w=>{p.forEach(d=>{try{d(w)}catch{}})},L=()=>{const w=a.get("/arcade/scores.json");let d=He(os),x=He(ls);if(w)try{const u=JSON.parse(w.content);typeof u.tetris=="number"&&Number.isFinite(u.tetris)&&(d=Math.max(d,Math.floor(u.tetris))),typeof u.mario=="number"&&Number.isFinite(u.mario)&&(x=Math.max(x,Math.floor(u.mario)))}catch{}const c=JSON.stringify({tetris:d,mario:x},null,2);return(!w||w.content!==c)&&(a.set("/arcade/scores.json",{content:c,mtime:Date.now()}),g()),c},H=w=>{try{const d=JSON.parse(w);typeof d.tetris=="number"&&Number.isFinite(d.tetris)&&Bs(os,d.tetris),typeof d.mario=="number"&&Number.isFinite(d.mario)&&Bs(ls,d.mario)}catch{}},v=w=>{const d=t.getVolume?t.getVolume():Gt(),x=Math.round(d*100),c=t.getTheme?.()??(typeof document<"u"&&document.documentElement.classList.contains("dark")?"907X DARK":"TP-7 SILVER"),u=t.getFx?.()??te(),z=Pt.find(k=>k.id===u||k.label===u)?.label??u.toUpperCase(),o=t.getUptimeDays?.()??e?.exposure.uptimeDays??913,M=Math.max(0,Math.floor((Date.now()-s)/1e3));switch(w){case"/sys/info":return["OS: Liz Folio v2.0 (MICROKERNEL)","HOST: Liz Folio CNC HANDHELD",`CHASSIS: ${c}`,`COORDS: ${e?.coords??"31.23°N 121.47°E"}`,`FOCUS: ${e?.focus??"OPTICS / DESIGN"}`].join(`
`);case"/sys/volume":return x>0?`${x}% (ON)`:"0% (MUTE)";case"/sys/theme":return c;case"/sys/fx":return z;case"/sys/uptime":return`SITE ${o}D · SESSION ${Tn(M)}`;default:return null}},D=["/sys/info","/sys/volume","/sys/theme","/sys/fx","/sys/uptime"],Y=w=>{if(kn.has(w))return!0;for(const d of Ps)if(w.startsWith(`${d}/`))return!0;return!1},_=w=>{if(w==="/"||w==="/sys"||Ps.has(w)||n.dirs.has(w))return!0;if(Y(w)&&!a.has(w)){const d=`${w}/`;for(const x of a.keys())if(x.startsWith(d))return!0}return!1},i=(w,d)=>{const x=d.trim();if(!x)return Ut(w||"/");if(x==="~"||x.startsWith("~/")||x.startsWith("/"))return Ut(x);const c=Ut(w||"/");return Ut(c==="/"?`/${x}`:`${c}/${x}`)},T=w=>{const d=Ut(w);return d==="/arcade/scores.json"?L():n.files.has(d)?n.files.get(d)??null:a.has(d)?a.get(d)?.content??null:d.startsWith("/sys/")?v(d):null},E=w=>{const d=Ut(w);if(_(d)){const x=d==="/"||d==="/sys"||d.startsWith("/archive");return{name:Ce(d),path:d,kind:"dir",readonly:x,size:0}}if(n.files.has(d)){const x=n.files.get(d)??"";return{name:Ce(d),path:d,kind:"file",readonly:!0,size:x.length,mime:d.endsWith(".json")?"application/json":"text/plain"}}if(a.has(d)){const x=d==="/arcade/scores.json"?L():a.get(d).content,c=a.get(d);return{name:Ce(d),path:d,kind:"file",readonly:!1,size:x.length,mime:d.endsWith(".json")?"application/json":"text/plain",mtime:c.mtime}}if(d.startsWith("/sys/")){const x=v(d);return x===null?null:{name:Ce(d),path:d,kind:"file",readonly:!0,size:x.length,mime:"text/plain"}}return null},$=w=>{const d=Ut(w);if(d==="/")return xn.map(z=>E(`/${z}`)).filter(Boolean);const x=E(d);if(!x)return[];if(x.kind==="file")return[x];const c=new Map,u=z=>{if(c.has(z))return;const o=E(z);o&&c.set(z,o)};if(d==="/sys")D.forEach(u),a.has("/sys/stats.json")&&u("/sys/stats.json"),a.has("/sys/pet.json")&&u("/sys/pet.json");else if(d.startsWith("/archive")){for(const z of n.dirs)qs(z)===d&&u(z);for(const z of n.files.keys())qs(z)===d&&u(z)}else{const z=`${d}/`;for(const o of a.keys()){if(!o.startsWith(z))continue;const M=o.slice(z.length),k=M.indexOf("/"),A=k>=0?`${d}/${M.slice(0,k)}`:o;u(A)}}return[...c.values()].sort((z,o)=>z.kind!==o.kind?z.kind==="dir"?-1:1:z.name.localeCompare(o.name))},r=(w,d)=>{const x=Ut(w);return!Y(x)||_(x)?!1:(a.set(x,{content:d,mtime:Date.now()}),x==="/arcade/scores.json"&&H(d),g(),F(x),!0)};return{resolve:i,stat:E,ls:$,read:T,write:r,append:(w,d)=>{const x=Ut(w);if(!Y(x)||_(x))return!1;const c=a.get(x)?.content??"",u=c?`${c.endsWith(`
`)?c:`${c}
`}${d}`:d;return r(x,u)},rm:w=>{const d=Ut(w);return!Y(d)||!a.has(d)?!1:(a.delete(d),g(),F(d),!0)},subscribe:w=>(p.add(w),()=>{p.delete(w)})}}const Gs="/sys/pet.json",Rn=new Set(["IDLE","HAPPY","GROOVE","SLEEP","FOCUSED"]),$n=2e4,Dn=3e3;function js(e){return 100+Math.max(0,e-1)*50}function Ys(e){return Number.isFinite(e)?Math.min(100,Math.max(0,Math.round(e))):82}function Nn(e,t,s){let n={name:Kt.name,level:Kt.level,xp:Kt.xp,xpMax:Kt.xpMax,energy:Kt.energy,mood:Kt.mood,sleeping:Kt.sleeping,feedCount:Kt.feedCount,lastAction:Kt.lastAction};const a=e.read(Gs);if(a)try{const r=JSON.parse(a),C=typeof r.level=="number"&&Number.isFinite(r.level)&&r.level>=1?Math.floor(r.level):1,b=typeof r.xpMax=="number"&&Number.isFinite(r.xpMax)&&r.xpMax>=50?Math.floor(r.xpMax):js(C),R=typeof r.xp=="number"&&Number.isFinite(r.xp)&&r.xp>=0?Math.floor(r.xp)%b:0,w=!!r.sleeping,d=w?"SLEEP":r.mood&&Rn.has(r.mood)?r.mood:"IDLE";n={name:typeof r.name=="string"&&r.name.trim()?r.name.trim():"UNIT-07",level:C,xp:R,xpMax:b,energy:typeof r.energy=="number"?Ys(r.energy):82,mood:d,sleeping:w,feedCount:typeof r.feedCount=="number"&&Number.isFinite(r.feedCount)?Math.max(0,Math.floor(r.feedCount)):0,lastAction:typeof r.lastAction=="string"&&r.lastAction.trim()?r.lastAction.trim():"BOOT"}}catch{}let l=!1,p=null,g=null;const F=new Set,L=()=>{p!==null&&(window.clearTimeout(p),p=null)},H=()=>({...n}),v=()=>{e.write(Gs,JSON.stringify(n,null,2));const r=H();t.emit("pet:state",r),F.forEach(C=>{try{C(r)}catch{}})},D=()=>{typeof window>"u"||l||(L(),p=window.setTimeout(()=>{p=null,!(l||n.sleeping)&&n.mood!=="IDLE"&&(n.mood="IDLE",v())},Dn))},Y=(r,C="XP")=>{if(l)return H();const b=Math.max(0,Math.floor(Number.isFinite(r)?r:0));n.xp+=b;let R=!1;for(;n.xp>=n.xpMax;)n.xp-=n.xpMax,n.level+=1,n.xpMax=js(n.level),R=!0;return n.lastAction=C,v(),R&&t.toast(`UNIT-07 LVL ${n.level}`,"accent"),H()},_=()=>l?H():(n.sleeping=!1,n.energy=Ys(n.energy+22),n.feedCount+=1,n.mood="HAPPY",D(),Y(15,"FEED")),i=()=>l?H():(n.sleeping=!1,n.mood="HAPPY",D(),Y(10,"PING")),T=()=>(l||(L(),n.sleeping=!n.sleeping,n.mood=n.sleeping?"SLEEP":"IDLE",n.lastAction=n.sleeping?"SLEEP":"WAKE",v()),H()),E=t.on("term:cmd",()=>{l||(n.sleeping||(n.mood="FOCUSED",D()),Y(5,"TERM"))}),$=t.on("arcade:score",r=>{if(l)return;const C=r&&typeof r.points=="number"&&Number.isFinite(r.points)?r.points:0,b=Math.max(5,Math.floor(C/10));n.sleeping||(n.mood="GROOVE",D()),Y(b,"ARCADE")});return typeof window<"u"&&(g=window.setInterval(()=>{if(l)return;const r=n.energy;n.sleeping?n.energy=Math.min(100,n.energy+2):n.energy=Math.max(10,n.energy-1),n.energy!==r&&v()},$n)),{getState:H,feed:_,ping:i,toggleSleep:T,addXp:Y,subscribe(r){return l?()=>{}:(F.add(r),r(H()),()=>{F.delete(r)})},destroy(){l||(l=!0,L(),g!==null&&(window.clearInterval(g),g=null),E(),$(),F.clear())}}}const In=1400;function Hn(){const e=new Map,t=new Set;let s=null,n=0,a=null,l=!1;const p=()=>{a!==null&&(window.clearTimeout(a),a=null)},g=()=>{t.forEach(i=>{try{i(s)}catch{}})},F=()=>{p(),s!==null&&(s=null,g())};function L(i,T){if(l)return()=>{};let E=e.get(i);E||(E=new Set,e.set(i,E));const $=T;return E.add($),()=>{const r=e.get(i);r&&(r.delete($),r.size===0&&e.delete(i))}}function H(i,T){if(l)return;const E=e.get(i);!E||E.size===0||[...E].forEach($=>{try{$(T)}catch{}})}function v(i,T="info",E=In){if(l)return;const $=i.trim();if(!$)return;p(),n+=1;const r=Math.max(400,Math.min(8e3,E));if(s={id:n,message:$,tone:T,durationMs:r},g(),typeof window<"u"){const C=n;a=window.setTimeout(()=>{a=null,!l&&s?.id===C&&(s=null,g())},r)}}function D(){return s}function Y(i){return l?()=>{}:(t.add(i),i(s),()=>{t.delete(i)})}function _(){l||(l=!0,p(),s=null,e.clear(),t.clear())}return{on:L,emit:H,toast:v,clearToast:F,getToast:D,subscribeToast:Y,destroy:_}}function On(e){let t=e.initialApp??"home";const s=new Map,n=new Set;let a=e.stats.getState(),l=e.pet.getState();const p=()=>{const i=e.getTapeState(),T=a.syncing||a.source==="github"?"RUNNING":"IDLE",E=a.syncing?"SYNCING GH":a.source==="github"&&a.handle?`@${a.handle} ${a.publicRepos}R`:`LOCAL ${a.events}E`;return[{pid:1,name:"init",kind:"daemon",state:"RUNNING",detail:"Liz Folio v3.0",killable:!1},{pid:2,name:"tape-audio",kind:"daemon",state:i.playing?"RUNNING":"IDLE",detail:`${i.track.code} ${i.playing?"PLAY":"IDLE"}`,killable:!0},{pid:3,name:"stats-daemon",kind:"daemon",state:T,detail:E,killable:!0},{pid:4,name:"pet-daemon",kind:"daemon",state:"RUNNING",detail:`L${l.level} ${l.mood}`,killable:!0},{pid:5,name:`fg-${t}`,kind:"app",state:"RUNNING",detail:t.toUpperCase(),killable:!1}]},g=()=>{const i=p();n.forEach(T=>{try{T(i)}catch{}})},F=e.stats.subscribe(i=>{a=i,g()}),L=e.pet.subscribe(i=>{l=i,g()}),H=e.subscribeTape?e.subscribeTape(()=>g()):null,v=i=>String(i).trim().toLowerCase(),D=i=>{const T=v(i);if(!T)return null;if(/^\d+$/.test(T)){const E=Number(T);return E>=1&&E<=5?E:null}return T==="init"?1:T==="tape-audio"||T==="tape"?2:T==="stats-daemon"||T==="stats"||T==="gh"?3:T==="pet-daemon"||T==="pet"||T==="unit-07"?4:T===`fg-${t}`||T==="fg"?5:null};return{list:p,setForeground(i){t!==i&&(t=i,g())},registerKillHandler:(i,T)=>{const E=D(i),$=E!==null?`pid:${E}`:`name:${v(i)}`;return s.set($,T),()=>{s.get($)===T&&s.delete($)}},kill:i=>{const T=D(i),E=p(),$=T!==null?E.find(b=>b.pid===T):void 0;if(!$)return{ok:!1,msg:`ESRCH: no process matching '${String(i)}'`};if(!$.killable)return{ok:!1,msg:`EPERM: PID ${$.pid} (${$.name}) protected`};const r=s.get(`pid:${$.pid}`)??s.get(`name:${$.name.toLowerCase()}`);return r?r()===!1?{ok:!1,msg:`SIGKILL aborted for ${$.name}`}:(g(),{ok:!0,msg:`KILLED PID ${$.pid} (${$.name})`}):{ok:!1,msg:`ENOSYS: no handler for PID ${$.pid} (${$.name})`}},subscribe(i){return n.add(i),i(p()),()=>{n.delete(i)}},notify:g,destroy(){F(),L(),H?.(),s.clear(),n.clear()}}}const Vs="lizos-boot-css",oa="lizos-boot-played";function Pn(){if(typeof document>"u"||document.getElementById(Vs))return;const e=document.createElement("style");e.id=Vs,e.textContent=`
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
  `,document.head.appendChild(e)}function Bn(){if(typeof window>"u")return!1;try{return window.sessionStorage.getItem(oa)==="1"}catch{return!1}}function qn(){if(!(typeof window>"u"))try{window.sessionStorage.setItem(oa,"1")}catch{}}function Un(e,t={}){let s=!1,n=!1,a=!1;const l=new Set,p=new AbortController,g=()=>{if(typeof window>"u"){l.clear();return}l.forEach(_=>window.clearTimeout(_)),l.clear()},F=()=>{e&&(e.hidden=!0,e.style.pointerEvents="none",e.dataset.active="false",e.setAttribute("aria-hidden","true"))},L=()=>{a||n||(a=!0,t.onReveal?.())},H=()=>{g(),s=!1,F(),L(),n||t.onComplete?.()};e&&(Pn(),e.classList.add("lizos-boot-overlay"),e.innerHTML=`
      <span class="lizos-boot-beam" aria-hidden="true"></span>
      <div class="lizos-boot-frame">
        <span class="lizos-boot-bracket lizos-boot-bracket--tl" aria-hidden="true"></span>
        <span class="lizos-boot-bracket lizos-boot-bracket--tr" aria-hidden="true"></span>
        <span class="lizos-boot-bracket lizos-boot-bracket--bl" aria-hidden="true"></span>
        <span class="lizos-boot-bracket lizos-boot-bracket--br" aria-hidden="true"></span>
        <div class="lizos-boot-mark">
          <span class="lizos-boot-dot" aria-hidden="true"></span>
          <span>Liz Folio</span>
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
    `,e.addEventListener("click",()=>{s&&Y()},{signal:p.signal}));const v=(_,i)=>{if(typeof window>"u")return;const T=window.setTimeout(()=>{l.delete(T),!n&&s&&i()},_);l.add(T)},D=(_=!1)=>{if(n)return;if(g(),a=!1,!e||Nt()||!_&&Bn()){H();return}qn(),s=!0;const i=[...e.querySelectorAll("[data-boot-line]")];i.forEach(T=>{T.dataset.visible="false"}),e.hidden=!1,e.style.pointerEvents="auto",e.dataset.active="true",e.setAttribute("aria-hidden","false"),delete e.dataset.stage,e.offsetWidth,e.dataset.stage="beam",y("tick"),v(320,()=>{e.dataset.stage="mount",i[0]&&(i[0].dataset.visible="true"),y("microTick")}),v(500,()=>{i[1]&&(i[1].dataset.visible="true"),y("microTick")}),v(680,()=>{i[2]&&(i[2].dataset.visible="true"),y("microTick")}),v(920,()=>{e.dataset.stage="exit",y("latch"),L()}),v(1250,()=>{H()})};function Y(){n||!s||(y("tick"),H())}return{play:D,skip:Y,isPlaying(){return s},destroy(){n||(n=!0,s=!1,g(),p.abort(),F())}}}const la="lizos-scanlines",_s="lizos-engine-css",Gn=1200;function jn(){if(typeof document>"u"||document.getElementById(_s))return;const e=document.createElement("style");e.id=_s,e.textContent=`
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
  `,document.head.appendChild(e)}function Yn(){if(typeof window>"u")return!0;try{return window.localStorage.getItem(la)!=="off"}catch{return!0}}function Vn(e){const t=[],s=new AbortController,n=()=>{if(!s.signal.aborted){try{s.abort()}catch{}for(;t.length>0;)try{t.pop()?.()}catch{}}};try{return _n(e,s.signal,t,n)}catch(a){throw n(),a}}function _n(e,t,s,n){jn();const a=e.tape??be(),l=Date.now(),p=new Map,g=new Map,F=[];s.push(()=>{p.clear(),g.clear(),F.length=0});let L=e.initialApp??"home",H,v=!1,D=0,Y=Yn(),_=null,i=null,T='<span class="text-[#E05320]">●</span> ENT';const E=e.modeLabelEl??e.screenEl.querySelector("[data-lizos-mode]"),$=e.clockEl??e.screenEl.querySelector("[data-lizos-clock]"),r=e.bootEl??e.screenEl.querySelector("[data-lizos-boot]"),C=e.daemonGhEl??e.screenEl.querySelector("[data-lizos-daemon-gh]");let b=e.dockOsdEl??e.screenEl.querySelector("[data-lizos-dock-osd]");!b&&typeof document<"u"&&(b=document.createElement("div"),b.className="lizos-osd-pill",b.setAttribute("data-lizos-dock-osd",""),b.dataset.active="false",b.setAttribute("aria-live","polite"),e.screenEl.appendChild(b),s.push(()=>b?.remove()));let R=e.toastEl??e.screenEl.querySelector("[data-lizos-toast]");!R&&typeof document<"u"&&(R=document.createElement("div"),R.className="lizos-toast-pill",R.setAttribute("data-lizos-toast",""),R.dataset.active="false",R.dataset.tone="info",R.setAttribute("aria-live","polite"),e.screenEl.appendChild(R),s.push(()=>R?.remove()));const w=Hn();s.push(()=>w.destroy());const d=Fn(e.payload,{getVolume:()=>Gt(),getTheme:()=>typeof document<"u"&&document.documentElement.classList.contains("dark")?"907X DARK":"TP-7 SILVER",getFx:()=>{const h=te();return Pt.find(j=>j.id===h)?.label??h.toUpperCase()},getScanlines:()=>Y,getUptimeDays:()=>e.payload?.exposure.uptimeDays??913,getBootTimeMs:()=>l}),x=fn(d,w,e.payload);s.push(()=>x.destroy());const c=Nn(d,w);s.push(()=>c.destroy());const u=On({getTapeState:()=>a.getState(),stats:x,pet:c,initialApp:L});s.push(()=>u.destroy()),a.subscribe&&s.push(a.subscribe(()=>u.notify()));const z=u.registerKillHandler(2,()=>{a.getState().playing&&a.toggle(),w.toast("TAPE PAUSED","info")});s.push(z);const o=u.registerKillHandler(3,()=>{x.resetLocal(),w.toast("STATS LOCAL","info")});s.push(o);const M=u.registerKillHandler(4,()=>{c.getState().sleeping||c.toggleSleep(),w.toast("UNIT-07 SLEEP","info")});s.push(M);const k=()=>{const h=x.getState(),j=h.source==="github",lt=c.getState();e.screenEl.dataset.ghActive=String(j),C&&(C.dataset.active=String(j),C.setAttribute("aria-hidden",String(!j))),e.onDaemonChange?.({ghActive:j,ghHandle:h.handle,petLevel:lt.level,petMood:lt.mood})};s.push(x.subscribe(k)),s.push(c.subscribe(k));let A={appId:kt[0]?.id??"archive",index:0};const S=w.on("home:focus",h=>{A={appId:h.appId,index:h.index}});s.push(S);const m=Un(r,{onReveal:()=>{w.emit("home:wake",{ts:Date.now()})}});s.push(()=>m.destroy());const q=(h=!1)=>{t.aborted||m.play(h)},X=w.on("ui:reboot",({force:h})=>{q(!!h)});s.push(X);const N=w.subscribeToast(h=>{R&&(h?(R.textContent=h.message,R.dataset.tone=h.tone,R.dataset.active="true"):R.dataset.active="false")});s.push(N);const K=()=>{if($)try{const h=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Shanghai",hour:"2-digit",minute:"2-digit",hour12:!1});$.textContent=h.format(new Date)}catch{const h=new Date;$.textContent=`${String(h.getHours()).padStart(2,"0")}:${String(h.getMinutes()).padStart(2,"0")}`}};if($&&typeof window<"u"){K();const h=window.setInterval(K,1e3);s.push(()=>window.clearInterval(h))}const tt=()=>{_!==null&&(window.clearTimeout(_),_=null)},gt=()=>{i!==null&&(window.clearTimeout(i),i=null)};s.push(()=>{delete e.viewportEl.dataset.lizosTransition}),s.push(tt,gt);const f=h=>{t.aborted||(gt(),h?(b&&(b.textContent=h,b.dataset.active="true"),e.dockEl&&(e.dockEl.dataset.osd="true"),typeof window<"u"&&(i=window.setTimeout(()=>{i=null,!t.aborted&&(b&&(b.dataset.active="false"),e.dockEl&&delete e.dockEl.dataset.osd)},Gn))):(b&&(b.dataset.active="false"),e.dockEl&&delete e.dockEl.dataset.osd),w.emit("osd",{text:h}))},P=h=>{Y=h,e.screenEl.dataset.scanlines=h?"on":"off";const j=e.scanlinesEl??e.screenEl.querySelector(".hh-lcd-scanlines");j&&(j.style.display=h?"":"none");try{window.localStorage.setItem(la,h?"on":"off")}catch{}};P(Y);const V=()=>{const h={};for(const j of kt){if(j.id==="stats"){const yt=x.getState();h.stats=yt.source==="github"&&yt.handle?`@${yt.handle}`:yt.events>=1e3?`${(yt.events/1e3).toFixed(1)}K`:String(yt.events);continue}const pt=p.get(j.id)?.getBadgeText?.();h[j.id]=pt&&pt.trim()?pt.trim():j.defaultBadge}return h},st={get payload(){return e.payload},signal:t,vfs:d,proc:u,bus:w,stats:x,pet:c,getActiveApp(){return L},openApp:ct,goBack:ft,navigate(h){e.navigate(h)},scrollToSlide(h){e.scrollToSlide(h)},openBootDeck(){e.openBootDeck()},playWakeSequence:q,getFocusedHomeApp(){return{...A}},setModeLabel(h){E&&!v&&(E.textContent=h)},setDockHint(h){e.dockHintEl&&!v&&(e.dockHintEl.textContent=h)},setSoftAction(h){T=h,e.softOpenEl&&!v&&(e.softOpenEl.innerHTML=h)},showOsd(h){f(h)},syncRightWingChannel(h,j){L==="archive"&&e.syncRightWingChannel(h,j)},setScanlinesEnabled(h){P(h),w.emit("sys:scanlines",{enabled:h})},getScanlinesEnabled(){return Y},getTapeState(){return a.getState()},getTapeMeterLevels(){return a.getMeterLevels()},toggleTape(){a.toggle(),u.notify()},prevTape(){a.prev(),u.notify()},nextTape(){a.next(),u.notify()},focusChassis(){e.chassisEl?.focus({preventScroll:!0})},getHomeSummary:V};e.viewportEl.querySelectorAll(".hh-view").forEach(h=>{h.style.display="none",h.setAttribute("aria-hidden","true")});const dt=e.appMenuEl&&e.appMenuEl.parentElement===e.viewportEl?e.appMenuEl:e.viewportEl.querySelector("[data-lizos-loader]");for(const h of e.apps){p.set(h.id,h);const j=document.createElement("div");j.className="lizos-app-view",j.dataset.lizosAppView=h.id,j.dataset.active=String(h.id===L),dt&&dt.parentElement===e.viewportEl?e.viewportEl.insertBefore(j,dt):e.viewportEl.appendChild(j),s.push(()=>j.remove()),g.set(h.id,j),s.push(()=>h.destroy?.()),h.mount(j,st),s.push(()=>h.onDeactivate?.())}if(!p.has(L)){const h=e.apps[0];h&&(L=h.id)}const G=()=>kt.filter(h=>p.has(h.id)),Z=()=>{const h=e.appMenuEl;if(!h)return;const j=G(),lt=h.querySelector("[data-lizos-app-list]")||h.children[1];if(lt instanceof HTMLElement){const pt=V();lt.innerHTML=j.map((yt,ot)=>{const bt=ot===D,O=pt[yt.id]||yt.defaultBadge,et=ts(yt.id,13);return`
            <button type="button" class="lizos-row" data-app-item="${ot}" data-app-mode="${yt.id}" data-active="${bt?"true":"false"}" style="padding:2.5px 6px;font-size:9px;">
              <span style="display:inline-flex;align-items:center;gap:5px;min-width:0;">
                <span style="color:${bt?"#E05320":"#8E99A8"};">${yt.num}</span>
                <span style="display:inline-flex;flex-shrink:0;">${et}</span>
                <span>${I(yt.label)}</span>
              </span>
              <span style="font-size:8px;color:${bt?"#E05320":"#8E99A8"};">${I(O)} · ${I(yt.subtitle)}</span>
            </button>
          `}).join("")}h.dataset.open=String(v),h.setAttribute("aria-hidden",String(!v))},ut=()=>{v?(E&&(E.textContent="APPS"),e.dockHintEl&&(e.dockHintEl.textContent="↑↓ APP · ← ESC · ● RUN"),e.softOpenEl&&(e.softOpenEl.innerHTML='<span class="text-[#E05320]">●</span> RUN'),e.softRightEl&&(e.softRightEl.textContent="↩ CLOSE")):(E&&(E.textContent=L==="home"?"MAIN":L.toUpperCase()),e.softRightEl&&(e.softRightEl.textContent=L==="term"?"↩ BACK":">_ TERM"),e.softOpenEl&&(e.softOpenEl.innerHTML=T))},it=(h,j=!1)=>{if(!t.aborted){if(v=h,h){const pt=G().findIndex(yt=>yt.id===L);D=pt>=0?pt:0}if(Z(),ut(),!h){const lt=p.get(L);E&&lt?.getBadgeText&&(E.textContent=lt.getBadgeText()),lt?.onActivate?.(H)}j&&y("tick"),e.onStateChange?.({activeApp:L,drawerOpen:v})}};e.appMenuEl&&e.appMenuEl.addEventListener("click",h=>{const j=h.target instanceof Element?h.target:null;if(!j)return;if(j.closest("[data-app-home]")){y("click"),U(.75,"click"),it(!1,!1),ct("home",{pushHistory:!1}),e.chassisEl?.focus({preventScroll:!0});return}const lt=j.closest("[data-app-mode]");if(lt?.dataset.appMode){const pt=lt.dataset.appMode;y("click"),U(.85,"latch"),it(!1,!1),ct(pt,{pushHistory:!0}),e.chassisEl?.focus({preventScroll:!0})}},{signal:t});const at=()=>{if(tt(),Nt()){delete e.viewportEl.dataset.lizosTransition;return}delete e.viewportEl.dataset.lizosTransition,e.viewportEl.offsetWidth,e.viewportEl.dataset.lizosTransition="active",_=window.setTimeout(()=>{_=null,t.aborted||delete e.viewportEl.dataset.lizosTransition},120)};function ct(h,j){if(t.aborted)return;const lt=p.get(h);if(!lt)return;const pt=L,yt=p.get(pt),ot=j?.pushHistory!==!1;if(v&&(v=!1,Z()),ot&&pt!==h){const O=F[F.length-1];(!O||O.app!==pt||O.subLaunch!==H)&&(F.push({app:pt,subLaunch:H}),F.length>24&&F.shift())}if(pt!==h){yt?.onDeactivate?.();const O=g.get(pt);O&&(O.dataset.active="false")}L=h,H=j?.subLaunch,e.screenEl.dataset.hhMode=h;const bt=g.get(h);bt&&(bt.dataset.active="true"),u.setForeground(h),ut(),lt.onActivate?.(j?.subLaunch),w.emit("app:open",{app:h,prevApp:pt,subLaunch:j?.subLaunch}),pt!==h&&at(),e.onStateChange?.({activeApp:L,drawerOpen:v})}function ft(){if(t.aborted)return;if(v){it(!1,!0),U(.6,"click");return}const h=F.pop();if(h&&p.has(h.app)&&h.app!==L){y("tick"),U(.6,"click"),ct(h.app,{pushHistory:!1,subLaunch:h.subLaunch});return}if(L!=="home"&&p.has("home")){y("tick"),U(.65,"click"),ct("home",{pushHistory:!1});return}y("microTick")}return e.screenEl.dataset.hhMode=L,g.forEach((h,j)=>{h.dataset.active=String(j===L)}),u.setForeground(L),k(),Z(),ut(),p.get(L)?.onActivate?.(H),r&&m.play(!1),{host:st,getActiveApp(){return L},getActiveController(){return p.get(L)},openApp:ct,goBack:ft,handleDpad(h){if(t.aborted)return;if(m.isPlaying()){m.skip();return}if(v){const pt=G();if(h==="left"){it(!1,!0),U(.6,"click");return}if(h==="right"){const ot=pt[D];ot&&(y("latch"),U(.85,"latch"),ct(ot.id,{pushHistory:!0}));return}const yt=h==="up"?-1:1;pt.length>0&&(D=(D+yt+pt.length)%pt.length,Z(),y("tick"),U(.45,"tick"));return}!(p.get(L)?.onDpad?.(h)??!1)&&h==="left"&&ft()},handleDpadHold(h,j){t.aborted||v||m.isPlaying()||p.get(L)?.onDpadHold?.(h,j)},handleConfirm(){if(!t.aborted){if(m.isPlaying()){m.skip();return}if(v){const h=G()[D];h&&(y("latch"),U(.85,"latch"),ct(h.id,{pushHistory:!0}));return}p.get(L)?.onConfirm?.()}},handleBack(){if(t.aborted)return;if(m.isPlaying()){m.skip();return}if(v){it(!1,!0),U(.6,"click");return}(p.get(L)?.onBack?.()??!1)||ft()},handleKeyDown(h){if(t.aborted)return!1;if(m.isPlaying())return h.preventDefault(),h.stopPropagation(),m.skip(),!0;const j=h.target;return j&&(j.tagName==="INPUT"||j.tagName==="TEXTAREA")?!1:!v&&(p.get(L)?.onKeyDown?.(h)??!1)?!0:h.key==="ArrowUp"?(h.preventDefault(),this.handleDpad("up"),!0):h.key==="ArrowDown"?(h.preventDefault(),this.handleDpad("down"),!0):h.key==="ArrowLeft"?(h.preventDefault(),this.handleDpad("left"),!0):h.key==="ArrowRight"?(h.preventDefault(),this.handleDpad("right"),!0):h.key==="Enter"||h.key===" "?j?.tagName==="BUTTON"||j?.tagName==="A"?!1:(h.preventDefault(),this.handleConfirm(),!0):h.key==="Escape"?(h.preventDefault(),this.handleBack(),!0):h.key==="t"||h.key==="T"?(h.preventDefault(),v&&it(!1,!1),L==="term"?ft():(y("tick"),U(.8,"click"),ct("term",{pushHistory:!0})),!0):h.key==="m"||h.key==="M"?(h.preventDefault(),U(.8,"click"),it(!v,!0),!0):!1},handleKeyUp(h){t.aborted||v||p.get(L)?.onKeyUp?.(h)},getOsd(h,j=""){return v?h==="up"||h==="down"?"NAV ↑↓ · 选择应用模块":h==="right"||h==="exec"?"ENT · 启动选中应用":h==="left"||h==="return"||h==="menu"?"BACK · 关闭应用抽屉":j:p.get(L)?.getOsd?.(h)??j},showOsd:f,toggleDrawer(h){if(m.isPlaying()){m.skip();return}it(h??!v,!0)},isDrawerOpen(){return v},destroy:n}}const Kn={home:{leftTitle:"Liz Folio",leftMeta:"06 APP",rightTag:"MODULE BRIEF",rightStatus:"LIVE"},stats:{leftTitle:"STATS // LENS",leftMeta:"CODE",rightTag:"CODE TELEMETRY",rightStatus:"LOCAL"},term:{leftTitle:"CMD MACROS",leftMeta:"06 CMD",rightTag:"PROCESS TABLE",rightStatus:"PID 1-5"},pet:{leftTitle:"UNIT-07 CARE",leftMeta:"CORE",rightTag:"BIOMETRICS",rightStatus:"UNIT-07"},arcade:{leftTitle:"CARTRIDGE DECK",leftMeta:"02 ROM",rightTag:"ARCADE TELEMETRY",rightStatus:"SCORE"},sys:{leftTitle:"HARDWARE CTRL",leftMeta:"05 OPT",rightTag:"DIAGNOSTICS",rightStatus:"KERNEL"}},Ks=[{id:"activity",num:"01",label:"ACTIVITY"},{id:"languages",num:"02",label:"LANGUAGES"},{id:"repos",num:"03",label:"REPOS"}],Wn=[{num:"01",label:"ps",cmd:"ps"},{num:"02",label:"neofetch",cmd:"neofetch"},{num:"03",label:"ls /archive",cmd:"ls /archive"},{num:"04",label:"gh",cmd:"gh"},{num:"05",label:"cat /sys/stats.json",cmd:"cat /sys/stats.json"},{num:"06",label:"clear",cmd:"clear"}],Xn=["/sys/stats.json","/sys/pet.json","/arcade/scores.json","/notes/readme.txt"],Jn={archive:"打开 ARCHIVE →",stats:"打开 STATS →",term:"进入终端 >_",pet:"喂食 / 互动 →",arcade:"进入街机 →",sys:"硬件设置 →"};function Xe(e){return e!=="archive"}function Ws(e=te()){return Pt.find(t=>t.id===e)?.label??e.toUpperCase()}function me(e){try{return Math.round(e).toLocaleString("en-US")}catch{return String(Math.round(e))}}function Je(e){let t=0,s=0;const n=e.read("/arcade/scores.json");if(n)try{const a=JSON.parse(n);typeof a.tetris=="number"&&Number.isFinite(a.tetris)&&(t=Math.max(0,Math.floor(a.tetris))),typeof a.mario=="number"&&Number.isFinite(a.mario)&&(s=Math.max(0,Math.floor(a.mario)))}catch{}if(typeof window<"u")try{const a=Number(window.localStorage.getItem("lizos-hi-tetris")||0),l=Number(window.localStorage.getItem("lizos-hi-mario")||0);Number.isFinite(a)&&a>t&&(t=Math.floor(a)),Number.isFinite(l)&&l>s&&(s=Math.floor(l))}catch{}return{hiTetris:t,hiMario:s}}function Xs(e){const t=new Set,s=n=>{const a=e.ls(n);let l=0;for(const p of a)t.has(p.path)||(t.add(p.path),l+=1,p.kind==="dir"&&(l+=s(p.path)));return l};return s("/")}function ye(e){return String(Math.max(0,Math.floor(e))).padStart(5,"0")}function ve(){return`
    <button type="button" class="wing-app-return" data-wing-return>
      <span>← MAIN</span>
      <span class="wing-app-return-meta">Liz Folio</span>
    </button>
  `}function Zn(e){const{host:t,leftBlogEl:s,leftAppEl:n,leftHeadTitleEl:a,leftHeadMetaEl:l,rightBlogEl:p,rightAppEl:g,rightTagEl:F,rightStatusEl:L,blogReturnEl:H,onReturnToBlog:v,pulseCallouts:D,signal:Y}=e,_=new AbortController,i=_.signal,T=[],E=new Map;let $=!1,r=t.getActiveApp(),C=null,b=Xe(r),R=!1,w=null,d=t.getFocusedHomeApp().index;const x=Je(t.vfs);let c={phase:"menu",game:"tetris",score:0,hiTetris:x.hiTetris,hiMario:x.hiMario},u=Xs(t.vfs);const z=f=>f.sleeping?"SLEEP":f.mood==="HAPPY"||f.mood==="GROOVE"||f.mood==="FOCUSED"?f.mood:t.getTapeState().playing?"GROOVE":f.mood,o=f=>{f.querySelector("[data-wing-return]")?.addEventListener("click",()=>{y("tick"),U(.6,"click"),t.openApp("home",{pushHistory:!1}),t.focusChassis()},{signal:i})};H?.addEventListener("click",()=>{$||t.getActiveApp()!=="archive"||(y("tick"),U(.6,"click"),t.openApp("home",{pushHistory:!1}),t.focusChassis())},{signal:i});const M=()=>{const f=document.createElement("div");f.className="wing-app-panel wing-app-panel--left",f.innerHTML=`
      <div class="wing-app-list" role="listbox" aria-label="Liz Folio 模块总览">
        ${kt.map((it,at)=>`
          <button
            type="button"
            role="option"
            class="wing-app-btn"
            data-wing-home-idx="${at}"
            data-active="${at===d?"true":"false"}"
            aria-selected="${at===d?"true":"false"}"
          >
            <span class="wing-app-btn-lead">
              <span class="wing-app-num">${it.num}</span>
              <span class="wing-app-title">${I(it.label)}</span>
            </span>
            <span class="wing-app-val" data-wing-home-badge>${I(it.defaultBadge)}</span>
          </button>
        `).join("")}
      </div>
    `;const P=[...f.querySelectorAll("[data-wing-home-idx]")],V=P.map(it=>it.querySelector("[data-wing-home-badge]"));P.forEach((it,at)=>{const ct=()=>{d!==at&&t.bus.emit("home:select",{index:at,open:!1})};it.addEventListener("pointerenter",ct,{signal:i}),it.addEventListener("focus",ct,{signal:i}),it.addEventListener("click",()=>{t.bus.emit("home:select",{index:at,open:!0}),t.focusChassis()},{signal:i})});const st=document.createElement("div");st.className="wing-app-panel wing-app-panel--right",st.innerHTML='<div class="wing-app-brief" data-wing-home-brief></div>';const dt=st.querySelector("[data-wing-home-brief]");let G="";st.addEventListener("click",it=>{const at=it.target instanceof Element?it.target:null;if(!at)return;const ct=at.closest("[data-wing-home-cmd]");if(ct?.dataset.wingHomeCmd){const h=ct.dataset.wingHomeCmd;y("tick"),U(.6,"click"),t.bus.emit("term:exec",{cmd:h}),t.focusChassis();return}at.closest("[data-wing-home-open]")&&(t.bus.emit("home:select",{index:d,open:!0}),t.focusChassis())},{signal:i});const Z=it=>{const at=kt[it]??kt[0],ct=t.getHomeSummary(),ft=Jn[at.id]??`打开 ${at.label} →`;if(at.id==="archive"){const O=t.payload?.essays?.[0],et=O?.title||t.payload?.selectedTitle||"Liz Folio ARCHIVE",W=O?`${O.code} · ${O.meta}`:`${t.payload?.selectedCode||"CH-01"} · ${t.payload?.selectedMeta||"04 CH"}`,Et=t.payload?.selectedCount??t.payload?.frames?.length??6,Ct=t.payload?.essayCount??t.payload?.essays?.length??0,At=ct.archive||at.defaultBadge;return{sig:`archive|${At}|${et}|${W}|${Et}|${Ct}`,html:`
            <div class="wing-app-brief-head">
              <span class="wing-app-btn-lead">
                <span class="wing-app-num">${at.num}</span>
                <span class="wing-app-brief-title">${I(at.label)} · ${I(at.subtitle)}</span>
              </span>
              <span class="wing-app-badge" data-tone="muted">${I(At)}</span>
            </div>
            <div class="wing-app-brief-body">
              <div class="wing-app-brief-headline">${I(et)}</div>
              <div class="wing-app-brief-meta">${I(W)}</div>
              <div class="wing-app-note">
                <span>${Et} FRAMES · ${Ct} ESSAYS</span>
                <span>4 CHANNELS</span>
              </div>
            </div>
            <button type="button" class="wing-app-return wing-app-brief-action" data-wing-home-open>
              <span>${I(ft)}</span>
              <span class="wing-app-return-meta">INDEX</span>
            </button>
          `}}if(at.id==="stats"){const O=t.stats.getState(),et=O.languages[0]??{name:"TS",pct:48},W=O.source==="github"&&O.handle?`@${O.handle}`:"LOCAL",Et=O.source==="github"?"accent":"muted",Ct=O.source==="github"?`${O.publicRepos} REPOS · ★ ${me(O.totalStars)}`:`${O.activeDays}D ACTIVE · UP ${O.uptimeDays}D`;return{sig:`stats|${W}|${O.events}|${O.streak}|${et.name}:${et.pct}|${O.publicRepos}|${O.totalStars}|${O.activeDays}`,html:`
            <div class="wing-app-brief-head">
              <span class="wing-app-btn-lead">
                <span class="wing-app-num">${at.num}</span>
                <span class="wing-app-brief-title">${I(at.label)} · ${I(at.subtitle)}</span>
              </span>
              <span class="wing-app-badge" data-tone="${Et}">${I(W)}</span>
            </div>
            <div class="wing-app-brief-body">
              <div class="wing-app-metrics">
                <div class="wing-app-metric">
                  <span class="wing-app-metric-label">EVENTS</span>
                  <span class="wing-app-metric-value">${I(me(O.events))}</span>
                </div>
                <div class="wing-app-metric">
                  <span class="wing-app-metric-label">STREAK</span>
                  <span class="wing-app-metric-value">${O.streak}D</span>
                </div>
                <div class="wing-app-metric">
                  <span class="wing-app-metric-label">TOP LANG</span>
                  <span class="wing-app-metric-value">${I(et.name)} ${et.pct}%</span>
                </div>
              </div>
              <div class="wing-app-note">
                <span>${I(Ct)}</span>
                <span>${O.source==="github"?"GITHUB LIVE":"52W MATRIX"}</span>
              </div>
            </div>
            <button type="button" class="wing-app-return wing-app-brief-action" data-wing-home-open>
              <span>${I(ft)}</span>
              <span class="wing-app-return-meta">TELEMETRY</span>
            </button>
          `}}if(at.id==="term"){const O=t.proc.list(),et=O.filter(Et=>Et.state==="RUNNING").length;return{sig:`term|${et}/${O.length}|${u}`,html:`
            <div class="wing-app-brief-head">
              <span class="wing-app-btn-lead">
                <span class="wing-app-num">${at.num}</span>
                <span class="wing-app-brief-title">${I(at.label)} · ${I(at.subtitle)}</span>
              </span>
              <span class="wing-app-badge" data-tone="accent">${et}/${O.length} PID</span>
            </div>
            <div class="wing-app-brief-body">
              <div class="wing-app-kv-grid">
                <div class="wing-app-kv">
                  <span class="wing-app-label">ACTIVE PIDS</span>
                  <span class="wing-app-val">${et} / ${O.length}</span>
                </div>
                <div class="wing-app-kv">
                  <span class="wing-app-label">VFS NODES</span>
                  <span class="wing-app-val">${u}</span>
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
              <span>${I(ft)}</span>
              <span class="wing-app-return-meta">ZSH</span>
            </button>
          `}}if(at.id==="pet"){const O=t.pet.getState(),et=z(O),W=Math.min(100,Math.max(0,Math.round(O.xp/Math.max(1,O.xpMax)*100))),Et=Math.min(100,Math.max(0,Math.round(O.energy))),Ct=et==="GROOVE"||et==="HAPPY"||et==="FOCUSED"?"accent":"muted",At=Et<=25?"accent":O.sleeping?"muted":"default";return{sig:`pet|${O.level}|${O.xp}/${O.xpMax}|${Et}|${et}`,html:`
            <div class="wing-app-brief-head">
              <span class="wing-app-btn-lead">
                <span class="wing-app-num">${at.num}</span>
                <span class="wing-app-brief-title">UNIT-07 · LVL ${String(O.level).padStart(2,"0")}</span>
              </span>
              <span class="wing-app-badge" data-tone="${Ct}">${I(et)}</span>
            </div>
            <div class="wing-app-brief-body">
              <div class="wing-app-bar-group">
                <div class="wing-app-bar-head">
                  <span class="wing-app-label">XP</span>
                  <span class="wing-app-val">${O.xp} / ${O.xpMax}</span>
                </div>
                <div class="wing-app-bar-track" aria-hidden="true">
                  <span class="wing-app-bar-fill" data-tone="accent" style="width: ${W}%;"></span>
                </div>
              </div>
              <div class="wing-app-bar-group">
                <div class="wing-app-bar-head">
                  <span class="wing-app-label">ENERGY</span>
                  <span class="wing-app-val">${Et}%</span>
                </div>
                <div class="wing-app-bar-track" aria-hidden="true">
                  <span class="wing-app-bar-fill" data-tone="${At}" style="width: ${Et}%;"></span>
                </div>
              </div>
            </div>
            <button type="button" class="wing-app-return wing-app-brief-action" data-wing-home-open>
              <span>${I(ft)}</span>
              <span class="wing-app-return-meta">UNIT-07</span>
            </button>
          `}}if(at.id==="arcade"){const O=ye(c.hiTetris),et=ye(c.hiMario);return{sig:`arcade|${O}|${et}|${c.phase}`,html:`
            <div class="wing-app-brief-head">
              <span class="wing-app-btn-lead">
                <span class="wing-app-num">${at.num}</span>
                <span class="wing-app-brief-title">${I(at.label)} · ${I(at.subtitle)}</span>
              </span>
              <span class="wing-app-badge" data-tone="muted">02 ROM</span>
            </div>
            <div class="wing-app-brief-body">
              <div class="wing-app-kv-grid">
                <div class="wing-app-kv">
                  <span class="wing-app-label">TETRIS HI</span>
                  <span class="wing-app-metric-value">${O}</span>
                </div>
                <div class="wing-app-kv">
                  <span class="wing-app-label">MARIO HI</span>
                  <span class="wing-app-metric-value">${et}</span>
                </div>
              </div>
              <div class="wing-app-note">
                <span>SRS TETRIS · MARIO·07</span>
                <span>+XP → UNIT-07</span>
              </div>
            </div>
            <button type="button" class="wing-app-return wing-app-brief-action" data-wing-home-open>
              <span>${I(ft)}</span>
              <span class="wing-app-return-meta">2 PLAY</span>
            </button>
          `}}const j=typeof document<"u"&&document.documentElement.classList.contains("dark")?"907X":"TP-7",lt=Math.round(Gt()*100),pt=lt>0?`${lt}%`:"MUTE",yt=Ws(),ot=t.stats.getState().uptimeDays??t.payload?.exposure.uptimeDays??914;return{sig:`sys|${pt}|${j}|${yt}|${ot}`,html:`
          <div class="wing-app-brief-head">
            <span class="wing-app-btn-lead">
              <span class="wing-app-num">${at.num}</span>
              <span class="wing-app-brief-title">${I(at.label)} · ${I(at.subtitle)}</span>
            </span>
            <span class="wing-app-badge" data-tone="muted">${j}</span>
          </div>
          <div class="wing-app-brief-body">
            <div class="wing-app-kv-grid">
              <div class="wing-app-kv">
                <span class="wing-app-label">VOLUME</span>
                <span class="wing-app-val">${pt}</span>
              </div>
              <div class="wing-app-kv">
                <span class="wing-app-label">CHASSIS</span>
                <span class="wing-app-val">${j}</span>
              </div>
              <div class="wing-app-kv">
                <span class="wing-app-label">OPTIC FX</span>
                <span class="wing-app-val">${I(yt)}</span>
              </div>
              <div class="wing-app-kv">
                <span class="wing-app-label">UPTIME</span>
                <span class="wing-app-val">${ot}D</span>
              </div>
            </div>
          </div>
          <button type="button" class="wing-app-return wing-app-brief-action" data-wing-home-open>
            <span>${I(ft)}</span>
            <span class="wing-app-return-meta">KERNEL</span>
          </button>
        `}};return{leftEl:f,rightEl:st,update:()=>{const it=t.getHomeSummary(),at=Math.max(0,Math.min(kt.length-1,d));if(d=at,P.forEach((ct,ft)=>{const h=kt[ft],j=ft===at;ct.dataset.active=String(j),ct.setAttribute("aria-selected",String(j));const lt=V[ft];if(lt&&h){const pt=it[h.id]||h.defaultBadge;lt.textContent!==pt&&(lt.textContent=pt)}}),dt){const ct=Z(at);ct.sig!==G&&(G=ct.sig,dt.innerHTML=ct.html)}}}},k=()=>{const f=document.createElement("div");f.className="wing-app-panel wing-app-panel--left",f.innerHTML=`
      <div class="wing-app-list" role="group" aria-label="Stats 视图镜头">
        ${Ks.map(O=>`
          <button type="button" class="wing-app-btn" data-wing-stats-lens="${O.id}" data-active="false" aria-pressed="false">
            <span class="wing-app-btn-lead">
              <span class="wing-app-num">${O.num}</span>
              <span class="wing-app-title">${O.label}</span>
            </span>
            <span class="wing-app-val" data-wing-stats-lens-val="${O.id}">--</span>
          </button>
        `).join("")}
      </div>
      <div class="wing-app-section">
        <button type="button" class="wing-app-pill-btn" data-wing-stats-sync>SYNC GITHUB</button>
        <button type="button" class="wing-app-pill-btn" data-wing-stats-heatmap>查看 52 周热力图 ↓</button>
      </div>
      ${ve()}
    `;const P=[...f.querySelectorAll("[data-wing-stats-lens]")],V=new Map;Ks.forEach(O=>{V.set(O.id,f.querySelector(`[data-wing-stats-lens-val="${O.id}"]`))});const st=f.querySelector("[data-wing-stats-sync]"),dt=f.querySelector("[data-wing-stats-heatmap]");P.forEach(O=>{O.addEventListener("click",()=>{const et=O.dataset.wingStatsLens;et&&(t.stats.setLens(et),y("tick"),U(.45,"tick"),t.focusChassis())},{signal:i})}),st?.addEventListener("click",()=>{y("latch"),U(.75,"latch"),t.stats.syncGithub(),t.focusChassis()},{signal:i}),dt?.addEventListener("click",()=>{y("tick"),U(.55,"click"),t.scrollToSlide(4)},{signal:i}),o(f);const G=document.createElement("div");G.className="wing-app-panel wing-app-panel--right",G.innerHTML=`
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
    `;const Z=G.querySelector("[data-wing-stats-events]"),ut=G.querySelector("[data-wing-stats-streak]"),it=G.querySelector("[data-wing-stats-m3-label]"),at=G.querySelector("[data-wing-stats-m3-val]"),ct=G.querySelector("[data-wing-stats-m4-label]"),ft=G.querySelector("[data-wing-stats-m4-val]"),h=G.querySelector("[data-wing-gh-form]"),j=G.querySelector("[data-wing-gh-input]"),lt=G.querySelector("[data-wing-gh-submit]"),pt=G.querySelector("[data-wing-gh-clear]"),yt=G.querySelector("[data-wing-stats-note-left]"),ot=G.querySelector("[data-wing-stats-note-right]");return j?.addEventListener("keydown",O=>{O.stopPropagation()},{signal:i}),j?.addEventListener("keyup",O=>{O.stopPropagation()},{signal:i}),h?.addEventListener("submit",O=>{O.preventDefault();const et=j?.value.trim()??"";y("latch"),U(.75,"latch"),t.stats.syncGithub(et||void 0),j?.blur(),t.focusChassis()},{signal:i}),pt?.addEventListener("click",()=>{t.stats.resetLocal(),j&&(j.value=""),y("tick"),U(.5,"click"),t.focusChassis()},{signal:i}),{leftEl:f,rightEl:G,update:()=>{const O=t.stats.getState(),et=O.languages[0]??{name:"TS",pct:48},W=O.source==="github"&&!!O.handle;P.forEach(Mt=>{const Rt=Mt.dataset.wingStatsLens===O.lens;Mt.dataset.active=String(Rt),Mt.setAttribute("aria-pressed",String(Rt))});const Et=V.get("activity"),Ct=V.get("languages"),At=V.get("repos");Et&&(Et.textContent=me(O.events)),Ct&&(Ct.textContent=`${et.name} ${et.pct}%`),At&&(At.textContent=`${O.publicRepos}R`),st&&(st.textContent=O.syncing?"SYNCING...":"SYNC GITHUB",st.dataset.active=String(W||O.syncing)),r==="stats"&&L&&(L.textContent=W?`GITHUB @${O.handle}`:"LOCAL"),Z&&(Z.textContent=me(O.events)),ut&&(ut.textContent=`${O.streak}D`),W?(it&&(it.textContent="REPOS"),at&&(at.textContent=String(O.publicRepos)),ct&&(ct.textContent="★ STARS"),ft&&(ft.textContent=me(O.totalStars))):(it&&(it.textContent="REPOS/ACT"),at&&(at.textContent=`${O.activeDays}D`),ct&&(ct.textContent="TOP LANG"),ft&&(ft.textContent=`${et.name} ${et.pct}%`)),j&&document.activeElement!==j&&(j.value=O.handle||""),lt&&(lt.textContent=O.syncing?"...":"SYNC"),pt&&(pt.hidden=!(W||O.handle)),yt&&(yt.textContent=O.error?O.error:W?`@${O.handle} · ${O.recentCommits} COMMITS`:"LOCAL TELEMETRY"),ot&&(ot.textContent=W?`${O.followers} FOLLOWERS`:`UPTIME ${O.uptimeDays}D`)}}},A=()=>{const f=document.createElement("div");f.className="wing-app-panel wing-app-panel--left",f.innerHTML=`
      <div class="wing-app-list" role="group" aria-label="终端快捷命令">
        ${Wn.map(G=>`
          <button type="button" class="wing-app-btn" data-wing-cmd="${I(G.cmd)}">
            <span class="wing-app-btn-lead">
              <span class="wing-app-num">${G.num}</span>
              <span class="wing-app-title">${I(G.label)}</span>
            </span>
            <span class="wing-app-val">RUN</span>
          </button>
        `).join("")}
      </div>
      ${ve()}
    `,f.querySelectorAll("[data-wing-cmd]").forEach(G=>{G.addEventListener("click",()=>{const Z=G.dataset.wingCmd;Z&&(y("tick"),U(.55,"click"),t.bus.emit("term:exec",{cmd:Z}),t.focusChassis())},{signal:i})}),o(f);const P=document.createElement("div");P.className="wing-app-panel wing-app-panel--right";const V=t.proc.list();P.innerHTML=`
      <div class="wing-app-proc-list" data-wing-proc-list>
        ${V.map(G=>`
          <div class="wing-app-proc-row" data-wing-pid="${G.pid}">
            <span class="wing-app-num">${String(G.pid).padStart(2,"0")}</span>
            <span class="wing-app-proc-name" data-proc-name>${I(G.name)}</span>
            <span class="wing-app-proc-detail" data-proc-detail>${I(G.detail||"")}</span>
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
          ${Xn.map(G=>`
            <button type="button" class="wing-app-chip" data-wing-cat="${I(G)}">${I(G)}</button>
          `).join("")}
        </div>
      </div>
    `;const st=new Map;return P.querySelectorAll("[data-wing-pid]").forEach(G=>{const Z=Number(G.dataset.wingPid),ut=G.querySelector("[data-wing-kill]");ut?.addEventListener("click",()=>{const it=t.proc.kill(Z);y(it.ok?"latch":"tick"),it.ok&&U(.8,"latch"),t.focusChassis()},{signal:i}),st.set(Z,{pid:Z,nameEl:G.querySelector("[data-proc-name]"),detailEl:G.querySelector("[data-proc-detail]"),stateEl:G.querySelector("[data-proc-state]"),killBtn:ut})}),P.querySelectorAll("[data-wing-cat]").forEach(G=>{G.addEventListener("click",()=>{const Z=G.dataset.wingCat;Z&&(y("tick"),U(.5,"click"),t.bus.emit("term:exec",{cmd:`cat ${Z}`}),t.focusChassis())},{signal:i})}),{leftEl:f,rightEl:P,update:()=>{const G=t.proc.list();for(const Z of G){const ut=st.get(Z.pid);if(!ut)continue;ut.nameEl&&ut.nameEl.textContent!==Z.name&&(ut.nameEl.textContent=Z.name);const it=Z.detail||"";ut.detailEl&&ut.detailEl.textContent!==it&&(ut.detailEl.textContent=it);const at=Z.killable&&Z.state==="RUNNING"&&(Z.pid===2||Z.pid===3);ut.stateEl&&(ut.stateEl.textContent!==Z.state&&(ut.stateEl.textContent=Z.state),ut.stateEl.dataset.tone=Z.state==="RUNNING"?"accent":"muted",ut.stateEl.hidden=at),ut.killBtn&&(ut.killBtn.hidden=!at)}}}},S=()=>{const f=document.createElement("div");f.className="wing-app-panel wing-app-panel--left",f.innerHTML=`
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
      ${ve()}
    `;const P=f.querySelector('[data-wing-pet="sleep"]'),V=f.querySelector("[data-wing-pet-sleep-label]"),st=f.querySelector("[data-wing-pet-sleep-state]");f.querySelector('[data-wing-pet="feed"]')?.addEventListener("click",()=>{t.pet.feed(),y("tick"),U(.75,"tick"),t.focusChassis()},{signal:i}),f.querySelector('[data-wing-pet="ping"]')?.addEventListener("click",()=>{t.pet.ping(),y("tick"),U(.65,"tick"),t.focusChassis()},{signal:i}),P?.addEventListener("click",()=>{t.pet.toggleSleep(),y("latch"),U(.8,"latch"),t.focusChassis()},{signal:i}),f.querySelector('[data-wing-pet="cat"]')?.addEventListener("click",()=>{y("latch"),U(.6,"click"),t.bus.emit("term:exec",{cmd:"cat /sys/pet.json"}),t.focusChassis()},{signal:i}),o(f);const dt=document.createElement("div");dt.className="wing-app-panel wing-app-panel--right",dt.innerHTML=`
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
    `;const G=dt.querySelector("[data-wing-pet-lvl]"),Z=dt.querySelector("[data-wing-pet-mood]"),ut=dt.querySelector("[data-wing-pet-xp-text]"),it=dt.querySelector("[data-wing-pet-xp-bar]"),at=dt.querySelector("[data-wing-pet-en-text]"),ct=dt.querySelector("[data-wing-pet-en-bar]"),ft=dt.querySelector("[data-wing-pet-feeds]"),h=dt.querySelector("[data-wing-pet-last]");return{leftEl:f,rightEl:dt,update:()=>{const lt=t.pet.getState(),pt=z(lt);P&&(P.dataset.active=String(lt.sleeping)),V&&(V.textContent=lt.sleeping?"WAKE":"SLEEP"),st&&(st.textContent=lt.sleeping?"SLEEPING":"AWAKE"),G&&(G.textContent=`LVL ${String(lt.level).padStart(2,"0")}`),Z&&(Z.textContent=pt,Z.dataset.tone=pt==="GROOVE"||pt==="HAPPY"||pt==="FOCUSED"?"accent":"muted");const yt=Math.min(100,Math.max(0,Math.round(lt.xp/Math.max(1,lt.xpMax)*100)));ut&&(ut.textContent=`${lt.xp} / ${lt.xpMax}`),it&&(it.style.width=`${yt}%`);const ot=Math.min(100,Math.max(0,Math.round(lt.energy)));at&&(at.textContent=`${ot}%`),ct&&(ct.style.width=`${ot}%`,ct.dataset.tone=ot<=25?"accent":lt.sleeping?"muted":"default"),ft&&(ft.textContent=String(lt.feedCount).padStart(2,"0")),h&&(h.textContent=lt.lastAction)}}},m=()=>{const f=document.createElement("div");f.className="wing-app-panel wing-app-panel--left",f.innerHTML=`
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
      ${ve()}
    `;const P=[...f.querySelectorAll("[data-wing-arcade]")];P.forEach(ct=>{ct.addEventListener("click",()=>{const ft=ct.dataset.wingArcade;ft&&(y("click"),U(.65,"click"),t.bus.emit("arcade:cmd",{action:ft}),t.focusChassis())},{signal:i})}),o(f);const V=document.createElement("div");V.className="wing-app-panel wing-app-panel--right",V.innerHTML=`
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
    `;const st=V.querySelector("[data-wing-arcade-hi-t]"),dt=V.querySelector("[data-wing-arcade-hi-m]"),G=V.querySelector("[data-wing-arcade-score]"),Z=V.querySelector("[data-wing-arcade-phase]"),ut=V.querySelector("[data-wing-arcade-keymap]");let it="";return{leftEl:f,rightEl:V,update:()=>{if(P.forEach(ft=>{const h=ft.dataset.wingArcade;let j;c.phase==="menu"?j=h==="menu":c.game==="tetris"?j=h==="launch-tetris":j=h==="launch-mario",ft.dataset.active=String(j)}),st&&(st.textContent=ye(c.hiTetris)),dt&&(dt.textContent=ye(c.hiMario)),G&&(G.textContent=ye(c.score)),Z){const ft=c.game==="tetris"?"TETRIS":"MARIO·07";Z.textContent=c.phase==="menu"?"ROM MENU":c.phase==="over"?`${ft} · OVER`:`${ft} · LIVE`}const ct=`${c.phase}:${c.game}`;ut&&ct!==it&&(it=ct,c.phase==="menu"?ut.innerHTML=`
            <div class="wing-app-keymap-row"><span class="wing-app-key">←→ / ↑↓</span><span>SELECT ROM</span></div>
            <div class="wing-app-keymap-row"><span class="wing-app-key">ENT / 1·2</span><span>BOOT CARTRIDGE</span></div>
            <div class="wing-app-keymap-row"><span class="wing-app-key">BACK</span><span>RETURN MAIN</span></div>
          `:c.phase==="over"?ut.innerHTML=`
            <div class="wing-app-keymap-row"><span class="wing-app-key">ENT / R</span><span>RETRY ROM</span></div>
            <div class="wing-app-keymap-row"><span class="wing-app-key">BACK</span><span>ROM MENU</span></div>
          `:c.game==="tetris"?ut.innerHTML=`
            <div class="wing-app-keymap-row"><span class="wing-app-key">←→</span><span>MOVE</span><span class="wing-app-key">↑</span><span>ROTATE</span></div>
            <div class="wing-app-keymap-row"><span class="wing-app-key">↓</span><span>SOFT DROP</span><span class="wing-app-key">ENT</span><span>HARD DROP</span></div>
            <div class="wing-app-keymap-row"><span class="wing-app-key">BACK</span><span>ROM MENU</span></div>
          `:ut.innerHTML=`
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
      ${ve()}
    `;const P=f.querySelector("[data-wing-sys-vol]"),V=f.querySelector("[data-wing-sys-theme]"),st=f.querySelector("[data-wing-sys-fx]"),dt=f.querySelector("[data-wing-sys-scan]");f.querySelector('[data-wing-sys="volume"]')?.addEventListener("click",()=>{(Gt()>=.99?Qe(0):$e(1))>0&&y("tick"),U(.7,"latch"),N(),t.focusChassis()},{signal:i}),f.querySelector('[data-wing-sys="chassis"]')?.addEventListener("click",()=>{y("toggle"),U(.9,"latch");const j=document.querySelector("[data-theme-toggle]");j?j.click():(document.documentElement.classList.toggle("dark"),window.dispatchEvent(new CustomEvent("archive:theme-change"))),w!==null&&window.clearTimeout(w),w=window.setTimeout(()=>{w=null,$||N()},25),t.focusChassis()},{signal:i}),f.querySelector('[data-wing-sys="fx"]')?.addEventListener("click",()=>{Oe(),y("tick"),U(1,"shutter"),N(),t.focusChassis()},{signal:i}),f.querySelector('[data-wing-sys="scanline"]')?.addEventListener("click",()=>{t.setScanlinesEnabled(!t.getScanlinesEnabled()),y("toggle"),U(.6,"click"),N(),t.focusChassis()},{signal:i}),f.querySelector('[data-wing-sys="standby"]')?.addEventListener("click",()=>{y("shutter"),U(.95,"shutter"),t.openBootDeck()},{signal:i}),o(f);const G=document.createElement("div");G.className="wing-app-panel wing-app-panel--right",G.innerHTML=`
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
        <span data-wing-diag-coords>${I(t.payload?.coords??"31.23°N 121.47°E")}</span>
        <span>VFS RW · ONLINE</span>
      </div>
    `;const Z=G.querySelector("[data-wing-diag-up]"),ut=G.querySelector("[data-wing-diag-pids]"),it=G.querySelector("[data-wing-diag-vfs]"),at=G.querySelector("[data-wing-diag-vol]"),ct=G.querySelector("[data-wing-diag-theme]"),ft=G.querySelector("[data-wing-diag-fx]");return{leftEl:f,rightEl:G,update:()=>{const lt=typeof document<"u"&&document.documentElement.classList.contains("dark")?"907X":"TP-7",pt=Math.round(Gt()*100),yt=pt>0?`${pt}%`:"MUTE",ot=Ws(),bt=t.getScanlinesEnabled()?"ON":"OFF",O=t.stats.getState().uptimeDays??t.payload?.exposure.uptimeDays??914,et=t.proc.list(),W=et.filter(Et=>Et.state==="RUNNING").length;P&&(P.textContent=yt),V&&(V.textContent=lt),st&&(st.textContent=ot),dt&&(dt.textContent=bt),Z&&(Z.textContent=`${O}D`),ut&&(ut.textContent=`${W} / ${et.length}`),it&&(it.textContent=String(u)),at&&(at.textContent=yt),ct&&(ct.textContent=lt),ft&&(ft.textContent=ot)}}},X=f=>{const P=E.get(f);if(P)return P;let V;switch(f){case"home":V=M();break;case"stats":V=k();break;case"term":V=A();break;case"pet":V=S();break;case"arcade":V=m();break;case"sys":V=q();break}return E.set(f,V),V},N=()=>{$||!Xe(r)||E.get(r)?.update()},K=(f=t.getActiveApp())=>{if($)return;if(r=f,!Xe(f)){s.hidden=!1,p.hidden=!1,n.hidden=!0,g.hidden=!0,H&&(H.hidden=!1),delete n.dataset.wingApp,delete g.dataset.wingApp,a&&(a.textContent="INDEX"),l&&(l.textContent="04 CH");const dt=b||!R;b=!1,C=null,dt&&(v?.(),R&&D()),R=!0;return}f==="home"&&(d=t.getFocusedHomeApp().index);const P=!b||C!==f;b=!0,s.hidden=!0,p.hidden=!0,n.hidden=!1,g.hidden=!1,H&&(H.hidden=!0),n.dataset.wingApp=f,g.dataset.wingApp=f;const V=Kn[f];a&&(a.textContent=V.leftTitle),l&&(l.textContent=V.leftMeta),F&&(F.textContent=V.rightTag),L&&(L.textContent=V.rightStatus);const st=X(f);C!==f&&(C=f,n.replaceChildren(st.leftEl),g.replaceChildren(st.rightEl)),st.update(),P&&R&&D(),R=!0},tt=()=>{if(!$){for($=!0,w!==null&&(window.clearTimeout(w),w=null);T.length>0;){const f=T.pop();try{f?.()}catch{}}gt?.disconnect(),_.abort(),E.clear(),n.innerHTML="",g.innerHTML="",delete n.dataset.wingApp,delete g.dataset.wingApp}};let gt=null;return Y.aborted?(tt(),{sync:()=>{},destroy:()=>{}}):(Y.addEventListener("abort",tt,{once:!0}),T.push(t.bus.on("app:open",({app:f})=>{K(f)}),t.bus.on("home:focus",({index:f})=>{d=f,r==="home"&&N()}),t.stats.subscribe(()=>{(r==="home"||r==="stats"||r==="sys")&&N()}),t.pet.subscribe(()=>{(r==="home"||r==="pet")&&N()}),t.proc.subscribe(()=>{(r==="home"||r==="term"||r==="sys"||r==="pet")&&N()}),t.vfs.subscribe(f=>{if(u=Xs(t.vfs),f==="/arcade/scores.json"){const P=Je(t.vfs);c={...c,hiTetris:Math.max(c.hiTetris,P.hiTetris),hiMario:Math.max(c.hiMario,P.hiMario)}}(r==="home"||r==="term"||r==="sys"||r==="arcade")&&N()}),t.bus.on("arcade:state",f=>{c=f,(r==="home"||r==="arcade")&&N()}),t.bus.on("arcade:score",()=>{const f=Je(t.vfs);c={...c,hiTetris:Math.max(c.hiTetris,f.hiTetris),hiMario:Math.max(c.hiMario,f.hiMario)},(r==="home"||r==="arcade")&&N()}),t.bus.on("sys:scanlines",()=>{(r==="home"||r==="sys")&&N()}),Zs(()=>{(r==="home"||r==="sys")&&N()})),typeof window<"u"&&(window.addEventListener("liz07:fx-change",()=>{(r==="home"||r==="sys")&&N()},{signal:i}),window.addEventListener("archive:theme-change",()=>{(r==="home"||r==="sys")&&N()},{signal:i})),typeof document<"u"&&typeof MutationObserver<"u"&&(gt=new MutationObserver(()=>{(r==="home"||r==="sys")&&N()}),gt.observe(document.documentElement,{attributes:!0,attributeFilter:["class"]})),K(r),{sync:K,destroy:tt})}const Le=["01 · SELECTED","02 · WRITING","03 · FIELD","04 · EXPOSURE"];let rs=null,Re=null;function ra(){const e=document.getElementById("island-console-hub");if(!e||e===Re)return;const t=e.querySelector("[data-hh-screen]"),s=e.querySelector("[data-lizos-viewport]");if(!t||!s)return;Re=e,rs?.();const n=new AbortController,{signal:a}=n;let l=null;try{e.dataset.hhPayload&&(l=JSON.parse(e.dataset.hhPayload))}catch{}const p=e.querySelector("[data-wing-left-blog]"),g=e.querySelector("[data-wing-left-app]"),F=e.querySelector("[data-wing-left-title]"),L=e.querySelector("[data-wing-left-meta]"),H=e.querySelector("[data-wing-right-blog]"),v=e.querySelector("[data-wing-right-app]"),D=e.querySelector("[data-right-status]"),Y=e.querySelector("[data-wing-blog-return]"),_=[...e.querySelectorAll("[data-island-ch]")],i=[...e.querySelectorAll("[data-island-panel]")],T=e.querySelector("[data-island-channel-tag]"),E=e.querySelector("[data-wing-glider]"),$=e.querySelector("[data-sel-code]"),r=e.querySelector("[data-sel-counter]"),C=e.querySelector("[data-sel-kind]"),b=e.querySelector("[data-sel-link]"),R=e.querySelector("[data-sel-title]"),w=e.querySelector("[data-sel-summary]"),d=e.querySelector("[data-sel-meta]"),x=[...e.querySelectorAll("[data-sel-dot]")],c=[...e.querySelectorAll("[data-right-ch][data-right-row]")],u=e.querySelector("[data-hub-clock]"),z=e.querySelector("[data-hub-sound-state]"),o=e.querySelector("[data-hub-chassis-state]"),M=e.querySelector('[data-ambient-canvas="hub"]'),k=e.querySelector("[data-fx-toggle]"),A=e.querySelector("[data-fx-label]"),S=e.querySelector("[data-tape-module]"),m=e.querySelector("[data-tape-slab]"),q=e.querySelector("[data-tape-toggle]"),X=e.querySelector("[data-tape-code]"),N=e.querySelector("[data-tape-title]"),K=e.querySelector("[data-tape-time]"),tt=e.querySelector("[data-tape-scrub]"),gt=e.querySelector("[data-tape-fill]"),f=e.querySelector("[data-tape-thumb]"),P=e.querySelector("[data-tape-prev]"),V=e.querySelector("[data-tape-next]"),st=[...e.querySelectorAll("[data-tape-bar]")],dt=e.querySelector("[data-hh-chassis]"),G=e.querySelector("[data-hh-scanlines]"),Z=e.querySelector("[data-lizos-mode]"),ut=e.querySelector("[data-lizos-daemon-gh]"),it=e.querySelector("[data-lizos-boot]"),at=e.querySelector("[data-lizos-clock]"),ct=e.querySelector("[data-lizos-loader]"),ft=e.querySelector("[data-lizos-loader-label]"),h=e.querySelector("[data-lizos-loader-fill]"),j=e.querySelector("[data-lizos-app-menu]"),lt=e.querySelector("[data-lizos-toast]"),pt=e.querySelector("[data-lizos-dock-osd]"),yt=[...e.querySelectorAll("[data-hh-btn]")],ot=e.querySelector("[data-hh-jog]"),bt=e.querySelector("[data-hh-jog-rotor]"),O=M?ga(M,{variant:"hub",pointerTarget:e}):()=>{},et=be();let W=null,Et=null,Ct=null,At=null,Mt=null,Rt=null,rt=0;const Wt=[0,0,0,0],ie=(B=te())=>Pt.find(J=>J.id===B)?.label??B.toUpperCase(),ee=()=>l?.frames&&l.frames.length>0?l.frames:l?[{code:l.selectedCode,title:l.selectedTitle,summary:l.selectedSummary,meta:l.selectedMeta,url:l.selectedUrl||"/writing",kind:"6×6 FRAME"}]:[],nt=B=>{const J=_[B];!J||!E||J.offsetHeight>0&&(E.style.setProperty("--glider-y",`${J.offsetTop}px`),E.style.setProperty("--glider-h",`${J.offsetHeight}px`),E.dataset.ready="true")},Xt=()=>{Rt!==null&&window.clearTimeout(Rt),e.dataset.calloutPulse="true",Rt=window.setTimeout(()=>{Rt=null,a.aborted||delete e.dataset.calloutPulse},420)},Be=()=>{const B=ee(),J=Math.max(0,Math.min(Math.max(0,B.length-1),Wt[0]??0)),mt=B[J];if(mt){if($&&($.textContent=mt.code),r&&(r.textContent=`0${J+1} / 0${B.length}`),C){const ht=(mt.kind||"").trim().toUpperCase();C.textContent=ht.startsWith("MODULE")?ht:"6×6 VIEWFINDER"}b&&(b.href=mt.url||"/writing"),R&&(R.textContent=mt.title),w&&(w.textContent=mt.summary||mt.meta),d&&(d.textContent=mt.meta)}x.forEach((ht,vt)=>{ht.dataset.active=String(vt===J)}),c.forEach(ht=>{const vt=Number(ht.dataset.rightCh||-1),xt=Number(ht.dataset.rightRow||-1),zt=Math.max(0,Wt[vt]??0);ht.dataset.focused=String(vt===rt&&xt===zt)})},Lt=(B,J,mt=!1)=>{const ht=_.length||4,vt=(B%ht+ht)%ht;rt=vt,J!==void 0&&Number.isFinite(J)&&(Wt[vt]=Math.max(0,J)),e.dataset.activeCh=String(vt),T&&!H?.hidden&&(T.textContent=Le[vt]||Le[0]),_.forEach((xt,zt)=>{const It=zt===vt;xt.dataset.active=String(It),xt.setAttribute("aria-selected",String(It))}),nt(vt),i.forEach((xt,zt)=>{xt.dataset.active=String(zt===vt)}),Be(),mt&&Xt()},we=()=>{W!==null&&(window.clearTimeout(W),W=null),Et!==null&&(window.clearTimeout(Et),Et=null),Ct!==null&&(window.cancelAnimationFrame(Ct),Ct=null)},Ee=(B,J,mt=220)=>{we(),!(!ct||Nt())&&(ft&&(ft.textContent=B),h&&(h.style.transition="none",h.style.width="0%"),ct.dataset.loading="true",Ct=window.requestAnimationFrame(()=>{Ct=null,h&&(h.style.transition=`width ${Math.max(120,mt-30)}ms cubic-bezier(0.22, 1, 0.36, 1)`,h.style.width="100%")}),W=window.setTimeout(()=>{W=null,a.aborted},Math.round(mt*.45)),Et=window.setTimeout(()=>{Et=null,a.aborted||(ct.dataset.loading="false")},mt))},Se=B=>{try{ha(B)}catch{window.location.href=B}},oe=B=>{window.dispatchEvent(new CustomEvent("field07:go-slide",{detail:{index:B}}))},Ft=()=>{window.dispatchEvent(new CustomEvent("field07:open-boot"))},Q=Vn({screenEl:t,viewportEl:s,apps:[Ja(),Wa(),yn(),Sn(),an(),_a(),wn()],payload:l,initialApp:"home",chassisEl:dt,modeLabelEl:Z,clockEl:at,bootEl:it,daemonGhEl:ut,dockOsdEl:pt,toastEl:lt,appMenuEl:j,scanlinesEl:G,navigate:Se,scrollToSlide:oe,openBootDeck:Ft,syncRightWingChannel:(B,J)=>Lt(B,J,!0),tape:{getState:()=>et.getState(),getMeterLevels:()=>et.getMeterLevels(),toggle:()=>et.toggle(),prev:()=>et.prev(),next:()=>et.next(),subscribe:B=>et.subscribe(B)}}),St=p&&g&&H&&v?Zn({host:Q.host,leftBlogEl:p,leftAppEl:g,leftHeadTitleEl:F,leftHeadMetaEl:L,rightBlogEl:H,rightAppEl:v,rightTagEl:T,rightStatusEl:D,blogReturnEl:Y,onReturnToBlog:()=>{T&&(T.textContent=Le[rt]||Le[0]),D&&(D.textContent="SIGNAL"),window.requestAnimationFrame(()=>{a.aborted||nt(rt)})},pulseCallouts:Xt,signal:a}):null;St?.sync();let Bt=!1;try{Bt=window.sessionStorage.getItem("field07-booted")==="1"}catch{}Bt&&it?.dataset.active!=="true"&&Q.host.playWakeSequence(!1);const $t=(B=te())=>{const J=document.documentElement.classList.contains("dark"),mt=Math.round(Gt()*100);A&&(A.textContent=ie(B)),z&&(z.textContent=mt>0?"ON":"MUTE"),o&&(o.textContent=J?"907X":"TP-7")};$t(),k?.addEventListener("click",()=>{const B=Oe(),J=ie(B);$t(B),y("tick"),U(1,"shutter"),Ee(`APPLYING // FX·${J}`,()=>{},220)},{signal:a}),window.addEventListener("liz07:fx-change",B=>{const J=B.detail;$t(J?.mode||te())},{signal:a}),window.addEventListener("field07:boot-entered",()=>{At!==null&&window.clearTimeout(At),e.dataset.dockAnim="entering",Q.host.playWakeSequence(!0),At=window.setTimeout(()=>{At=null,delete e.dataset.dockAnim},650)},{signal:a});const ne=new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Shanghai",hour:"2-digit",minute:"2-digit",second:"2-digit",hour12:!1}),de=()=>{u&&(u.textContent=ne.format(new Date))};de();const le=window.setInterval(de,1e3),se=B=>{e.querySelectorAll("[data-hh-legend]").forEach(J=>{J.dataset.hot=String(!!(B&&J.dataset.hhLegend===B))})},jt=B=>{if(!B)return;const J=[...e.querySelectorAll(`[data-hh-legend="${B}"]`)];J.length&&(Mt!==null&&window.clearTimeout(Mt),J.forEach(mt=>{mt.dataset.pressed="true"}),Mt=window.setTimeout(()=>{Mt=null,a.aborted||J.forEach(mt=>{delete mt.dataset.pressed})},170))};yt.forEach(B=>{const J=B.dataset.hhBtn||"",mt=B.dataset.hhOsd||"",ht=B.dataset.hhGroup||null;if(mt){const vt=()=>{const zt=Q.getOsd(J,mt);Q.showOsd(zt||null),se(zt?ht:null)},xt=()=>{Q.showOsd(null),se(null)};B.addEventListener("pointerenter",vt,{signal:a}),B.addEventListener("pointerleave",xt,{signal:a}),B.addEventListener("focus",vt,{signal:a}),B.addEventListener("blur",xt,{signal:a})}if(J==="left"||J==="right"){let vt=!1;const xt=()=>{vt&&(vt=!1,Q.handleDpadHold(J,!1))};B.addEventListener("pointerdown",zt=>{zt.button===0&&(vt=!0,Q.handleDpadHold(J,!0))},{signal:a}),B.addEventListener("pointerup",xt,{signal:a}),B.addEventListener("pointercancel",xt,{signal:a}),B.addEventListener("pointerleave",xt,{signal:a})}B.addEventListener("click",vt=>{jt(ht),J==="up"||J==="down"||J==="left"||J==="right"?Q.handleDpad(J):J==="return"?Q.handleBack():J==="exec"?Q.handleConfirm():J==="focus-term"?(U(.85,"click"),Q.isDrawerOpen()&&Q.toggleDrawer(!1),Q.getActiveApp()==="term"?(y("tick"),Q.goBack()):(y("tick"),Q.openApp("term",{pushHistory:!0}))):J==="menu"&&(U(.85,"click"),Q.toggleDrawer()),vt.detail>0&&(Q.showOsd(null),se(null),B.blur(),dt?.focus({preventScroll:!0}))},{signal:a})}),dt?.addEventListener("keydown",B=>{const J=B.target;J&&(J.tagName==="INPUT"||J.tagName==="TEXTAREA")||J?.closest("[data-hh-jog]")||Q.handleKeyDown(B)},{signal:a}),dt?.addEventListener("keyup",B=>{const J=B.target;J&&(J.tagName==="INPUT"||J.tagName==="TEXTAREA")||J?.closest("[data-hh-jog]")||Q.handleKeyUp(B)},{signal:a});let qt=0,pe=!1,Yt=0,re=null,ue=0,xe=!1;const ca=78,Vt=B=>{qt=B,bt&&(bt.style.transform=`rotate(${B.toFixed(1)}deg)`)},da=()=>{st.forEach(B=>{B.style.transform="scaleY(0.24)"})};let cs="",ds="",ps="",us=-1,fs="";const qe=B=>{const J=Math.max(0,Math.min(1,B.progress)),mt=J*100,ht=Math.round(mt),vt=String(B.playing);vt!==cs&&(cs=vt,t.dataset.playing=vt,S&&(S.dataset.playing=vt),m&&(m.dataset.playing=vt),ot&&(ot.dataset.playing=vt),q&&(q.setAttribute("aria-pressed",vt),q.setAttribute("aria-label",B.playing?"暂停播放":"播放磁带音轨")),B.playing||da()),B.track.id!==ds&&(ds=B.track.id,X&&(X.textContent=B.track.code),N&&(N.textContent=B.track.title));const xt=`${Ze(B.currentTime)} / ${Ze(B.duration)}`;if(xt!==ps&&(ps=xt,K&&(K.textContent=xt)),ht!==us){us=ht;const It=String(ht);ot&&ot.setAttribute("aria-valuenow",It),tt&&tt.setAttribute("aria-valuenow",It)}const zt=J.toFixed(4);zt!==fs&&(fs=zt,gt&&(gt.style.transform=`scaleX(${zt})`),f&&(f.style.left=`${mt.toFixed(2)}%`))},ke=()=>{re!==null&&(window.cancelAnimationFrame(re),re=null),ue=0,bt&&delete bt.dataset.spinning},hs=B=>{if(a.aborted||document.hidden){ke();return}const J=ue>0?Math.min(.05,Math.max(.001,(B-ue)/1e3)):1/60;ue=B;const mt=et.getState();if(qe(mt),mt.playing){const ht=et.getMeterLevels(),vt=[.35+.25*Math.sin(B*.009),.42+.3*Math.sin(B*.012+1.1),.3+.22*Math.sin(B*.015+2.2)];st.forEach((xt,zt)=>{const It=Math.max(.2,Math.min(1,ht[zt]>.02?.24+ht[zt]*.76:vt[zt]??.3));xt.style.transform=`scaleY(${It.toFixed(3)})`})}!Nt()&&!pe?(mt.playing?Yt+=(ca-Yt)*Math.min(1,J*8.5):(Yt*=Math.exp(-J*4.8),Math.abs(Yt)<.8&&(Yt=0)),Yt>.1?(bt&&(bt.dataset.spinning="true"),Vt((qt+Yt*J)%36e4)):!mt.playing&&bt&&delete bt.dataset.spinning):bt&&delete bt.dataset.spinning,mt.playing||Math.abs(Yt)>.8?re=window.requestAnimationFrame(hs):ke()},Ue=()=>{re===null&&!document.hidden&&(ue=0,re=window.requestAnimationFrame(hs))};qe(et.getState()),et.getState().playing&&Ue();const pa=et.subscribe(B=>{a.aborted||(qe(B),(B.playing||Math.abs(Yt)>.8)&&Ue())});if(q?.addEventListener("click",()=>{et.toggle(),y("click"),jt("jog"),Xt(),U(.85,"latch")},{signal:a}),P?.addEventListener("click",()=>{et.prev(),y("tick"),Xt(),U(.55,"tick"),Nt()||Vt(qt-28)},{signal:a}),V?.addEventListener("click",()=>{et.next(),y("tick"),Xt(),U(.55,"tick"),Nt()||Vt(qt+28)},{signal:a}),tt){let B=et.getState().progress;const J=ht=>{const vt=tt.getBoundingClientRect();if(vt.width<=0)return;const xt=Math.min(1,Math.max(0,(ht-vt.left)/vt.width)),zt=xt-B;B=xt,et.seekProgress(xt),!Nt()&&Math.abs(zt)>.001&&Vt(qt+zt*360)};tt.addEventListener("pointerdown",ht=>{if(ht.button===0){xe=!0,B=et.getState().progress;try{tt.setPointerCapture(ht.pointerId)}catch{}J(ht.clientX),y("microTick")}},{signal:a}),tt.addEventListener("pointermove",ht=>{xe&&J(ht.clientX)},{signal:a});const mt=ht=>{if(xe){xe=!1;try{tt.hasPointerCapture(ht.pointerId)&&tt.releasePointerCapture(ht.pointerId)}catch{}}};tt.addEventListener("pointerup",mt,{signal:a}),tt.addEventListener("pointercancel",mt,{signal:a}),tt.addEventListener("keydown",ht=>{ht.key==="ArrowRight"||ht.key==="ArrowUp"?(ht.preventDefault(),et.scrubByDeltaSec(5),y("microTick"),Nt()||Vt(qt+20)):ht.key==="ArrowLeft"||ht.key==="ArrowDown"?(ht.preventDefault(),et.scrubByDeltaSec(-5),y("microTick"),Nt()||Vt(qt-20)):(ht.key==="Enter"||ht.key===" ")&&(ht.preventDefault(),et.toggle(),y("click"),jt("jog"))},{signal:a})}if(ot&&bt){const B=ot.dataset.hhOsd||"REEL · 单击播放/暂停 · 旋转搓带调进度",J=()=>{Q.showOsd(B),se("jog")},mt=()=>{Q.showOsd(null),se(null)};ot.addEventListener("pointerenter",J,{signal:a}),ot.addEventListener("pointerleave",mt,{signal:a}),ot.addEventListener("focus",J,{signal:a}),ot.addEventListener("blur",mt,{signal:a});let ht=0,vt=0,xt=0,zt=!1,It=0;const ms=wt=>{const _t=ot.getBoundingClientRect(),Ht=_t.left+_t.width/2,fa=_t.top+_t.height/2;return Math.atan2(wt.clientY-fa,wt.clientX-Ht)*180/Math.PI};ot.addEventListener("pointerdown",wt=>{if(wt.button===0){pe=!0,zt=!1,vt=wt.clientX,xt=wt.clientY,ht=ms(wt),It=0,bt.dataset.dragging="true";try{ot.setPointerCapture(wt.pointerId)}catch{}}},{signal:a}),ot.addEventListener("pointermove",wt=>{if(!pe)return;Math.hypot(wt.clientX-vt,wt.clientY-xt)>4&&(zt=!0);const _t=ms(wt);let Ht=_t-ht;Ht>180&&(Ht-=360),Ht<-180&&(Ht+=360),ht=_t,Vt(qt+Ht),It+=Ht,et.scrubByDeltaSec(Ht/360*24),Math.abs(It)>=18&&(y("microTick"),U(.4,"tick"),It=0)},{signal:a});const ys=wt=>{if(pe){pe=!1,delete bt.dataset.dragging;try{ot.hasPointerCapture(wt.pointerId)&&ot.releasePointerCapture(wt.pointerId)}catch{}zt||(et.toggle(),y("click"),jt("jog"),Xt(),U(.8,"latch")),document.activeElement===ot&&ot.blur()}};ot.addEventListener("pointerup",ys,{signal:a}),ot.addEventListener("pointercancel",ys,{signal:a});let vs=0;ot.addEventListener("wheel",wt=>{if(Math.abs(wt.deltaY)<4)return;wt.preventDefault(),wt.stopPropagation();const _t=Date.now();if(_t-vs<70)return;vs=_t;const Ht=wt.deltaY>=0?1:-1;et.scrubByDeltaSec(Ht*3),Vt(qt+Ht*18),y("microTick"),U(.35,"tick")},{passive:!1,signal:a}),ot.addEventListener("keydown",wt=>{wt.key==="ArrowRight"||wt.key==="ArrowUp"?(wt.preventDefault(),et.scrubByDeltaSec(5),Vt(qt+20),y("microTick")):wt.key==="ArrowLeft"||wt.key==="ArrowDown"?(wt.preventDefault(),et.scrubByDeltaSec(-5),Vt(qt-20),y("microTick")):(wt.key==="Enter"||wt.key===" ")&&(wt.preventDefault(),et.toggle(),y("click"),jt("jog"),U(.8,"latch"))},{signal:a})}const ua=ya(()=>$t()),gs=new MutationObserver(()=>$t());gs.observe(document.documentElement,{attributes:!0,attributeFilter:["class"]}),window.addEventListener("archive:theme-change",()=>$t(),{signal:a}),_.forEach(B=>{const J=Number(B.dataset.islandCh||0);B.addEventListener("pointerenter",()=>{Q.getActiveApp()==="archive"&&Lt(J,void 0,!1)},{signal:a}),B.addEventListener("focus",()=>{Q.getActiveApp()==="archive"&&Lt(J,void 0,!1)},{signal:a}),B.addEventListener("click",()=>{Q.getActiveApp()==="archive"&&(Lt(J,void 0,!0),y("click"),U(.65,"click"))},{signal:a})}),x.forEach((B,J)=>{B.addEventListener("click",()=>{Q.getActiveApp()==="archive"&&(Lt(0,J,!0),y("tick"),U(.45,"tick"))},{signal:a})}),c.forEach(B=>{const J=Number(B.dataset.rightCh||0),mt=Number(B.dataset.rightRow||0);B.addEventListener("pointerenter",()=>{Q.getActiveApp()==="archive"&&Lt(J,mt,!1)},{signal:a}),B.addEventListener("focus",()=>{Q.getActiveApp()==="archive"&&Lt(J,mt,!1)},{signal:a}),B.tagName==="BUTTON"&&B.addEventListener("click",()=>{Q.getActiveApp()==="archive"&&(Lt(J,mt,!0),y("tick"),U(.45,"tick"))},{signal:a})}),e.querySelectorAll("[data-hub-jump]").forEach(B=>{B.addEventListener("click",()=>{y("tick"),oe(rt+1)},{signal:a})}),e.querySelector("[data-hub-scroll-down]")?.addEventListener("click",()=>{y("tick"),oe(1)},{signal:a}),Lt(0,0,!1),window.requestAnimationFrame(()=>{a.aborted||nt(rt)}),document.fonts?.ready?.then(()=>{a.aborted||nt(rt)}),window.addEventListener("resize",()=>nt(rt),{signal:a}),document.addEventListener("visibilitychange",()=>{document.hidden?ke():!a.aborted&&(et.getState().playing||Math.abs(Yt)>.8)&&Ue()},{signal:a}),rs=()=>{St?.destroy(),Q.destroy(),ke(),pa(),O(),we(),At!==null&&(window.clearTimeout(At),At=null),Mt!==null&&(window.clearTimeout(Mt),Mt=null),Rt!==null&&(window.clearTimeout(Rt),Rt=null),window.clearInterval(le),n.abort(),ua(),gs.disconnect(),Re=null}}document.addEventListener("astro:page-load",ra);document.addEventListener("astro:before-swap",()=>{rs?.(),Re=null});document.readyState!=="loading"&&ra();
