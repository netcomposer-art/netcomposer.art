const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/preset-library-mount-17-hRm9T.js","assets/studio-preset-CsdHsMP3.js"])))=>i.map(i=>d[i]);
import{S as qi,c as rd,a as Fs,b as ld,v as i,p as U,d as cd,r as Sr,e as G,f as Ar,g as dd,h as qa,O as ta,l as ud,i as pd,j as Ia,K as hd,k as fd,m as Mr,w as md,s as gd,n as bd,o as Ns,q as yd,t as wd,u as vd,x as Oa,y as xd,z as jn,A as Ye,B as Tr,C as Lr,D as kd,E as $d,F as Ed,G as zs,H as Sd,I as Je,J as Ad,L as dt,M as Md,N as Td,P as Ld,Q as Cd,R as Fd,T as Nd,U as zd,V as Pd,W as Dd,X as Ps,Y as Ds,Z as qd,_ as Id}from"./studio-preset-CsdHsMP3.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&a(r)}).observe(document,{childList:!0,subtree:!0});function n(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function a(s){if(s.ep)return;s.ep=!0;const o=n(s);fetch(s.href,o)}})();const Od="modulepreload",Rd=function(e){return"/rhythm/"+e},qs={},Cr=function(t,n,a){let s=Promise.resolve();if(n&&n.length>0){let r=function(c){return Promise.all(c.map(u=>Promise.resolve(u).then(p=>({status:"fulfilled",value:p}),p=>({status:"rejected",reason:p}))))};document.getElementsByTagName("link");const l=document.querySelector("meta[property=csp-nonce]"),d=l?.nonce||l?.getAttribute("nonce");s=r(n.map(c=>{if(c=Rd(c),c in qs)return;qs[c]=!0;const u=c.endsWith(".css"),p=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${p}`))return;const f=document.createElement("link");if(f.rel=u?"stylesheet":Od,u||(f.as="script"),f.crossOrigin="",f.href=c,d&&f.setAttribute("nonce",d),document.head.appendChild(f),u)return new Promise((m,g)=>{f.addEventListener("load",m),f.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${c}`)))})}))}function o(r){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=r,window.dispatchEvent(l),!l.defaultPrevented)throw r}return s.then(r=>{for(const l of r||[])l.status==="rejected"&&o(l.reason);return t().catch(o)})},it=1e-9;function _d(e,t,n,a=120){return Number.isFinite(e)?Math.min(n,Math.max(t,e)):Math.min(n,Math.max(t,a))}class Ii{minBpm;maxBpm;maxPoints;segs;constructor(t={}){this.minBpm=t.minBpm??1,this.maxBpm=t.maxBpm??999,this.maxPoints=Math.max(2,t.maxPoints??4096);const n=t.anchor??{beat:0,time:0};this.segs=[{beat:n.beat,time:n.time,bpm:this.clamp(t.bpm??120)}]}get anchor(){return{beat:this.segs[0].beat,time:this.segs[0].time}}get points(){return this.segs.map(t=>({beat:t.beat,bpm:t.bpm}))}get bpm(){return this.segs[this.segs.length-1].bpm}clamp(t){return _d(t,this.minBpm,this.maxBpm,this.segs?.[this.segs.length-1]?.bpm??120)}reset(t,n){const a=n.filter(r=>Number.isFinite(r.beat)&&Number.isFinite(r.bpm)).slice().sort((r,l)=>r.beat-l.beat);let s=a.length?a[0].bpm:this.bpm;for(const r of a)r.beat<=t.beat+it&&(s=r.bpm);const o=[{beat:t.beat,time:t.time,bpm:this.clamp(s)}];for(const r of a){if(r.beat<=t.beat+it)continue;const l=this.clamp(r.bpm);l!==o[o.length-1].bpm&&o.push({beat:r.beat,time:0,bpm:l})}this.segs=o,this.recompute(1)}restart(t,n=this.bpm){this.segs=[{beat:t.beat,time:t.time,bpm:this.clamp(n)}]}setTempoAt(t,n){if(t=this.clamp(t),!Number.isFinite(n)||n<=this.segs[0].beat+it){this.segs=[{...this.segs[0],bpm:t}];return}for(;this.segs.length>1&&this.segs[this.segs.length-1].beat>=n-it;)this.segs.pop();this.segs[this.segs.length-1].bpm!==t&&(this.segs.push({beat:n,time:0,bpm:t}),this.recompute(this.segs.length-1),this.segs.length>this.maxPoints&&this.prune(this.segs[this.segs.length-this.maxPoints].beat))}rampTempo(t,n,a,s=.25){const o=this.bpmAt(n);if(!(a>0)||!(s>0)){this.setTempoAt(t,n);return}const r=Math.max(1,Math.round(a/s));this.setTempoAt(o,n);for(let l=1;l<=r;l++)this.setTempoAt(o+(t-o)*l/r,n+a*(l-1)/r)}prune(t){let n=0;for(let a=1;a<this.segs.length;a++)this.segs[a].beat<=t&&(n=a);n>0&&(this.segs=this.segs.slice(n))}bpmAt(t){return this.segAtBeat(t).bpm}timeAt(t){const n=this.segAtBeat(t);return n.time+(t-n.beat)*60/n.bpm}beatAt(t){const n=this.segAtTime(t);return n.beat+(t-n.time)*n.bpm/60}clone(){const t=new Ii({minBpm:this.minBpm,maxBpm:this.maxBpm,maxPoints:this.maxPoints});return t.segs=this.segs.map(n=>({...n})),t}shift(t){this.segs[0].time+=t,this.recompute(1)}recompute(t){for(let n=Math.max(1,t);n<this.segs.length;n++){const a=this.segs[n-1];this.segs[n].time=a.time+(this.segs[n].beat-a.beat)*60/a.bpm}}segAtBeat(t){const n=this.segs;for(let a=n.length-1;a>0;a--)if(n[a].beat<=t+it)return n[a];return n[0]}segAtTime(t){const n=this.segs;for(let a=n.length-1;a>0;a--)if(n[a].time<=t+it)return n[a];return n[0]}}const Bd=Object.freeze({beatsPerBar:4,beatUnit:4}),ht=1e-9;function Hd(e){return Math.floor(e+ht)}function Fr(e,t,n=!1){if(!(t>0))return e;const s=Math.ceil(e/t-ht)*t;return n&&s<=e+ht?s+t:s}class jd{tempo;meter;startTime=null;stopTime=null;stoppedBeat=0;constructor(t={}){this.tempo=new Ii({bpm:t.bpm,minBpm:t.minBpm,maxBpm:t.maxBpm}),this.meter={...t.meter??Bd}}get bpm(){return this.tempo.bpm}get running(){return this.startTime!==null&&this.stopTime===null}isPlayingAt(t){return this.startTime!==null&&t>=this.startTime-ht&&(this.stopTime===null||t<this.stopTime-ht)}start(t){const n=t.beat??0;this.tempo.restart({beat:n,time:t.at},t.bpm??this.tempo.bpm),this.startTime=t.at,this.stopTime=null,this.stoppedBeat=n}stop(t){if(this.startTime===null)return;const n=Math.max(t.at,this.startTime);this.stoppedBeat=this.tempo.beatAt(n),this.stopTime=n}reset(t=0){this.startTime=null,this.stopTime=null,this.stoppedBeat=t}setTempo(t,n){if(!this.running||n===void 0){const a=this.tempo.anchor;return this.tempo.setTempoAt(t,a.beat),a.beat}return this.tempo.setTempoAt(t,n),n}beatAt(t){return this.startTime===null?this.stoppedBeat:this.stopTime!==null&&t>=this.stopTime-ht?this.stoppedBeat:this.tempo.beatAt(t)}timeAt(t){return this.tempo.timeAt(t)}position(t){const n=Math.max(1,this.meter.beatsPerBar),a=Hd(t/n),s=Math.max(0,t-a*n);return{beat:t,bar:a,beatInBar:s,barPhase:s/n}}nextBar(t,n=!1){return Fr(t,Math.max(1,this.meter.beatsPerBar),n)}get anchor(){return this.tempo.anchor}get tempoPoints(){return this.tempo.points}}const Nr="nc-clock/snapshot",zr=1;function Gd(e,t="local"){return{format:Nr,version:zr,timebase:t,anchor:e.tempo.anchor,tempo:e.tempo.points,meter:{...e.meter},playing:e.running,startTime:e.startTime,stopTime:e.stopTime,stoppedBeat:e.stoppedBeat}}function Ud(e,t){const n=Wd(t);e.tempo.reset(n.anchor,n.tempo),e.meter={...n.meter},e.startTime=n.startTime,e.stopTime=n.stopTime,e.stoppedBeat=n.stoppedBeat}function Vd(e,t,n=e.timebase){const a=s=>s===null?null:s+t;return{...e,timebase:n,anchor:{beat:e.anchor.beat,time:e.anchor.time+t},tempo:e.tempo.map(s=>({...s})),meter:{...e.meter},startTime:a(e.startTime),stopTime:a(e.stopTime)}}const ke=e=>typeof e=="number"&&Number.isFinite(e),Is=e=>e===null||ke(e);function Wd(e){const t=e,n=a=>{throw new TypeError(`Invalid nc-clock snapshot: ${a}`)};return(!t||typeof t!="object")&&n("not an object"),t.format!==Nr&&n("format"),(!ke(t.version)||Math.floor(t.version)!==zr)&&n(`unsupported version ${String(t.version)}`),(!t.anchor||!ke(t.anchor.beat)||!ke(t.anchor.time))&&n("anchor"),(!Array.isArray(t.tempo)||!t.tempo.length||!t.tempo.every(a=>a&&ke(a.beat)&&ke(a.bpm)&&a.bpm>0))&&n("tempo"),(!t.meter||!ke(t.meter.beatsPerBar)||t.meter.beatsPerBar<1||!ke(t.meter.beatUnit))&&n("meter"),(!Is(t.startTime)||!Is(t.stopTime)||!ke(t.stoppedBeat))&&n("transport times"),t}class Kd{transport;timebase;authority=null;listeners=new Set;constructor(t={}){this.transport=new jd(t),this.timebase=t.timebase??"local"}get external(){return this.authority!==null}setAuthority(t){this.authority=t}onChange(t){return this.listeners.add(t),()=>{this.listeners.delete(t)}}subscribe(t){const n=this.onChange(t);return t({kind:"snapshot",snapshot:this.toSnapshot(),replay:!0}),n}play(t){return this.authority?(this.authority.requestStart(t),!1):(this.commitStart(t.at,t.beat??0,t.bpm),!0)}stop(t){return this.authority?(this.authority.requestStop(t),!1):(this.commitStop(t.at,t.all??!1),!0)}setTempo(t){return this.authority?(this.authority.requestTempo(t),!1):(this.commitTempo(t.bpm,t.atBeat),!0)}setMeter(t){this.transport.meter={...t}}commitStart(t,n=0,a){this.transport.start({at:t,beat:n,bpm:a}),this.emit({kind:"start",at:t,beat:n})}commitStop(t,n=!1){this.transport.stop({at:t}),this.emit({kind:"stop",at:t,all:n})}commitTempo(t,n){const a=this.transport.setTempo(t,n);this.emit({kind:"tempo",atBeat:a,bpm:this.transport.tempo.bpmAt(a)})}applySnapshot(t){Ud(this.transport,t),this.emit({kind:"snapshot",snapshot:t})}toSnapshot(){return Gd(this.transport,this.timebase)}emit(t){for(const n of[...this.listeners])n(t)}}const Yd="nc-sync/1",Xd=1,Qd="nc-sync",Jd="nc-sync-leader",Zd=0,cn=.5,dn=.75;function Pr(e){return typeof e=="number"&&Number.isFinite(e)&&e>=cn&&e<=dn?e:null}const na=Object.freeze({tempoRange:[20,300],tempoRamps:!1,swing:!1,meter:!1,prefersLeader:!1,canLead:!0,sampleAccurate:!1}),Mt=e=>typeof e=="number"&&Number.isFinite(e),Zt=e=>typeof e=="string"&&e.length>0;function eu(e){const t=e;if(!t||typeof t!="object"||typeof t.proto!="string"||!t.proto.startsWith("nc-sync/")||parseInt(t.proto.slice(8),10)!==Xd||!Zt(t.type)||!Zt(t.from)||!Mt(t.term)||!Mt(t.seq)||!Mt(t.sentAt))return null;switch(t.type){case"hello":return Zt(t.app)&&typeof t.capabilities=="object"&&t.capabilities?t:null;case"bye":return t;case"heartbeat":return t;case"state":return t.clock&&typeof t.clock=="object"?t:null;case"transport":return t.action==="start"||t.action==="stop"?t:null;case"tempo":return Mt(t.bpm)&&t.bpm>0?t:null;case"swing":return Pr(t.swing)!==null?t:null;case"snapshot":return(t.op==="recall"||t.op==="stopSequence"||t.op==="store")&&Mt(t.slot)?t:null;case"ping":case"pong":return Zt(t.id)?t:null;case"notes":return Array.isArray(t.notes)?t:null;default:return null}}function tu(e,t,n,a,s){return{proto:Yd,from:t,term:n,seq:a,sentAt:s,...e}}function V(){return(performance.timeOrigin+performance.now())/1e3}const aa=.003,nu=3,ia=.002+1e-6,au=.01,Os=500;class iu{ctx;keep;intervalMs;latencyIntervalMs;timeOrigin;perfNow;offsets=[];settled=!1;lastReal=!1;timer=null;warmIntervalMs;warmTimer=null;lastLatencyRead=-1/0;latency=null;onSink=()=>{this.held=null,this.offsets.length=0,this.settled=!1,this.revertUntil=-1/0,this.clearPending(),this.waitSince=null,this.readLatency(!0),this.sample(),this.warm()};pausedCtx=null;pausedWall=0;onState=()=>{const t=this.ctx;if(t.state!=="running"){this.clearPending(),this.coolDown(),this.pausedCtx===null&&(this.pausedCtx=t.currentTime,this.pausedWall=this.perfNow());return}if(this.pausedCtx===null){this.warm();return}const n=t.currentTime-this.pausedCtx-(this.perfNow()-this.pausedWall)/1e3;this.pausedCtx=null,Math.abs(n)<=(this.stepThreshold>0?au:0)?this.warm():this.onSink()};waitSince=null;lastStampC=-1;lastStampP=-1;stampSince=0;stepThreshold;stepConfirmations;stepCheckMs;stepTimer=null;pendingStep=null;pendingCount=0;pendingBack=!1;stepConfirmMs;confirmTimer=null;pendingStamp=0;stepCount=0;revertCount=0;stepRevert;preStep=[];preStepBase=0;preStepCount=0;revertUntil=-1/0;scratch=[];stepListeners=new Set;holdWhile;held=null;userOffsetMs;constructor(t,n={}){this.ctx=t,this.keep=Math.max(1,n.samples??9),this.intervalMs=n.intervalMs??250,this.warmIntervalMs=Math.max(0,n.warmIntervalMs??5),this.latencyIntervalMs=n.latencyIntervalMs??5e3,this.userOffsetMs=n.userOffsetMs??0,this.timeOrigin=n.timeOrigin??performance.timeOrigin,this.perfNow=n.perfNow??(()=>performance.now()),this.stepThreshold=Math.max(0,n.stepThresholdMs??2)/1e3,this.stepConfirmations=Math.max(1,n.stepConfirmations??3),this.stepCheckMs=n.stepCheckMs??50,this.stepConfirmMs=Math.max(0,n.stepConfirmMs??10),this.stepRevert=Math.max(0,n.stepRevertMs??200)/1e3,this.holdWhile=n.hold??null}heldBase(){return!this.holdWhile||!this.holdWhile()?(this.held=null,null):(this.held===null&&this.settled&&this.offsets.length&&(this.held=this.median()),this.held)}get holding(){return this.heldBase()!==null}get reanchors(){return this.stepCount}get reverts(){return this.revertCount}onStep(t){return this.stepListeners.add(t),()=>{this.stepListeners.delete(t)}}checkStep(){if(this.stepThreshold===0||this.ctx.state!=="running"||!this.settled)return!1;const t=typeof this.ctx.getOutputTimestamp=="function"?this.ctx.getOutputTimestamp():null,n=t?.contextTime??0,a=t?.performanceTime??0;if(!(n>=aa&&a>0)||!Number.isFinite(n)||!Number.isFinite(a))return!1;const s=n-(this.timeOrigin+a)/1e3,o=this.median(),r=s-o,l=Math.abs(s-this.preStepBase),d=this.ctx.currentTime<=this.revertUntil&&l<=this.stepThreshold&&l<Math.abs(r);return!d&&Math.abs(r)<=this.stepThreshold?(this.clearPending(),!1):this.pendingStep!==null&&d===this.pendingBack&&(d||Math.abs(r-this.pendingStep)<this.stepThreshold/2)?n===this.pendingStamp?(this.followUp(),!1):(this.pendingStamp=n,++this.pendingCount<this.stepConfirmations?(this.followUp(),!1):(this.clearPending(),this.reanchor(s,o,d))):(this.pendingStep=r,this.pendingBack=d,this.pendingCount=1,this.pendingStamp=n,this.stepConfirmations===1?this.checkStep():(this.followUp(),!1))}reanchor(t,n,a){const s=this.heldBase()!==null,o=this.ctx.currentTime,r=o<=this.revertUntil;let l;if(a&&r){const d=this.offsets,c=this.preStep;d.length=0;for(let u=0;u<c.length;u++)d.push(c[u]);this.stepCount=this.preStepCount,this.revertCount++,this.revertUntil=-1/0,l={stepSeconds:this.preStepBase-n,confirmedAt:o,reanchors:this.stepCount,revert:!0}}else{if(Math.abs(t-n)<=this.stepThreshold)return!1;if(!r){const u=this.offsets,p=this.preStep;p.length=0;for(let f=0;f<u.length;f++)p.push(u[f]);this.preStepBase=n,this.preStepCount=this.stepCount,this.revertUntil=this.stepRevert>0?o+this.stepRevert:-1/0}const d=this.offsets,c=t-n;for(let u=0;u<d.length;u++)d[u]+=c;this.stepCount++,l={stepSeconds:t-n,confirmedAt:o,reanchors:this.stepCount,revert:!1}}if(!s)for(const d of[...this.stepListeners])d(l);return!0}median(){const t=this.offsets,n=this.scratch,a=t.length;n.length=a;for(let o=0;o<a;o++){const r=t[o];let l=o-1;for(;l>=0&&n[l]>r;)n[l+1]=n[l],l--;n[l+1]=r}const s=a>>1;return a%2?n[s]:(n[s-1]+n[s])/2}followUp(){!this.stepTimer||this.stepConfirmMs===0||this.confirmTimer||(this.confirmTimer=setTimeout(()=>{this.confirmTimer=null,this.checkStep()},this.stepConfirmMs))}clearPending(){this.pendingStep=null,this.pendingBack=!1,this.pendingCount=0,this.pendingStamp=0,this.confirmTimer&&clearTimeout(this.confirmTimer),this.confirmTimer=null}sharedNow(){return(this.timeOrigin+this.perfNow())/1e3}sample(){const t=this.ctx;if(t.state!=="running")return!1;this.heldBase(),this.readLatency(!1);let n=null,a=!1;const s=typeof t.getOutputTimestamp=="function"?t.getOutputTimestamp():null;if(s&&Number.isFinite(s.contextTime)&&Number.isFinite(s.performanceTime)&&s.contextTime>=aa&&s.performanceTime>0)if(this.waitSince=null,s.contextTime===this.lastStampC&&s.performanceTime===this.lastStampP&&this.offsets.length){if(this.ready||this.perfNow()-this.stampSince<Os)return!0;t.currentTime>0&&(n=t.currentTime-(this.latency??0)-this.sharedNow()),a=!1}else this.lastStampC=s.contextTime,this.lastStampP=s.performanceTime,this.stampSince=this.perfNow(),n=s.contextTime-(this.timeOrigin+s.performanceTime)/1e3,a=!0;else if(!s||!(s.contextTime>=aa)&&!(s.contextTime>0&&!(s.performanceTime>0))){if(s){const o=this.perfNow();if(this.waitSince===null&&(this.waitSince=o),o-this.waitSince<Os)return!1}t.currentTime>0&&(n=t.currentTime-(this.latency??0)-this.sharedNow())}return n===null||!Number.isFinite(n)?!1:(this.offsets.push(n),this.offsets.length>this.keep&&this.offsets.shift(),this.lastReal=a,this.settled||this.settle(),!0)}settle(){const t=this.offsets,n=t.length,a=Math.min(nu,this.keep);if(n<a)return;if(!this.lastReal||n>=this.keep){this.settled=!0;return}let s=-1,o=0;for(let l=0;l<n;l++){let d=0;for(let c=0;c<n;c++)Math.abs(t[c]-t[l])<=ia&&d++;d>o&&(s=l,o=d)}if(o<a)return;const r=t[s];for(let l=n-1;l>=0;l--)Math.abs(t[l]-r)>ia&&t.splice(l,1);this.settled=!0}warm(){!this.timer||this.warmTimer||this.settled||this.warmIntervalMs===0||this.ctx.state!=="running"||(this.warmTimer=setInterval(()=>{this.settled||this.sample(),(this.settled||this.ctx.state!=="running")&&this.coolDown()},this.warmIntervalMs))}coolDown(){this.warmTimer&&clearInterval(this.warmTimer),this.warmTimer=null}get ready(){return this.settled}sampleIfNotReady(){return this.ready?!0:(this.sample(),this.ready)}settledNow(){if(this.ctx.state!=="running"||!this.sampleIfNotReady())return!1;const t=typeof this.ctx.getOutputTimestamp=="function"?this.ctx.getOutputTimestamp():null;if(!t||!t.contextTime||!t.performanceTime||!Number.isFinite(t.contextTime)||!Number.isFinite(t.performanceTime))return!0;const n=t.contextTime-(this.timeOrigin+t.performanceTime)/1e3;return Math.abs(n-this.estimate())<=ia}whenSettled(t=1500){if(this.settledNow())return null;const n=this.perfNow()+t;return new Promise(a=>{const s=()=>{this.settledNow()?a(!0):this.perfNow()>=n?a(!1):setTimeout(s,2)};setTimeout(s,2)})}get offset(){return this.offsets.length||this.sample(),(this.heldBase()??this.estimate())+this.userOffsetMs/1e3}estimate(){return this.offsets.length?this.median():this.ctx.currentTime-this.sharedNow()}toContextTime(t){return t+this.offset}toSharedTime(t){return t-this.offset}get outputLatencyMs(){return this.readLatency(!1),this.latency===null?null:this.latency*1e3}start(){this.timer||(this.sample(),this.timer=setInterval(()=>this.sample(),this.intervalMs),this.stepThreshold>0&&(this.stepTimer=setInterval(()=>this.checkStep(),this.stepCheckMs)),this.warm(),this.ctx.addEventListener?.("sinkchange",this.onSink),this.pausedCtx=null,this.ctx.state!=="running"&&this.onState(),this.ctx.addEventListener?.("statechange",this.onState))}stop(){this.timer&&clearInterval(this.timer),this.timer=null,this.coolDown(),this.stepTimer&&clearInterval(this.stepTimer),this.stepTimer=null,this.clearPending(),this.revertUntil=-1/0,this.pausedCtx=null,this.pausedWall=0,this.ctx.removeEventListener?.("sinkchange",this.onSink),this.ctx.removeEventListener?.("statechange",this.onState)}readLatency(t){const n=this.perfNow();if(!t&&n-this.lastLatencyRead<this.latencyIntervalMs)return;this.lastLatencyRead=n;const a=this.ctx.outputLatency,s=this.ctx.baseLatency;this.latency=Number.isFinite(a)&&a>0?a:Number.isFinite(s)&&s>0?s:null}}class su{id;term=0;peers=new Map;o;startWaits=0;caps;clock;channel=null;channelOption;locks;seq=0;lastSeq=new Map;leader=!1;joinedAt=0;heartbeat=null;grace=null;releaseLock=null;lockAbort=null;yielding=!1;stopAll=!1;roleListeners=new Set;peerListeners=new Set;snapshotListeners=new Set;messageListeners=new Set;swingListeners=new Set;appliedSwing=null;constructor(t){const n=globalThis;this.clock=t.clock,this.caps={...na,...t.capabilities},t.setSwing&&(this.caps.swingRequests=!0),this.channelOption=t.channel??Qd,this.locks=t.locks===void 0?n.navigator?.locks??null:t.locks,this.id=t.instanceId??n.crypto?.randomUUID?.()??`p-${Math.random().toString(36).slice(2)}`,this.o={app:t.app,version:t.version,clock:t.clock,now:t.now??(()=>(n.performance.timeOrigin+n.performance.now())/1e3),audio:t.audio??(()=>"none"),hidden:t.hidden??(()=>n.document?.visibilityState==="hidden"),outputLatencyMs:t.outputLatencyMs??(()=>null),swing:t.swing??(()=>null),setSwing:t.setSwing??null,heartbeatMs:t.heartbeatMs??1e3,peerTimeoutMs:t.peerTimeoutMs??3e3,hiddenPeerTimeoutMs:t.hiddenPeerTimeoutMs??65e3,startLeadSeconds:t.startLeadSeconds??.2,minLeadSeconds:t.minLeadSeconds??.1,joinGraceMs:t.joinGraceMs??300,startGate:t.startGate??(()=>null),gatedStartLeadSeconds:t.gatedStartLeadSeconds??.3}}get isLeader(){return this.leader}get capabilities(){return{...this.caps}}async start(){this.channel||(this.channel=typeof this.channelOption=="string"?new BroadcastChannel(this.channelOption):this.channelOption,this.channel.onmessage=t=>this.receive(t.data),this.joinedAt=this.o.now(),this.clock.setAuthority(this),this.send({type:"hello",app:this.o.app,version:this.o.version,capabilities:this.caps,audio:this.o.audio(),outputLatencyMs:this.o.outputLatencyMs(),joinedAt:this.joinedAt}),this.locks?this.elect():this.grace=setTimeout(()=>{this.grace=null,this.elect()},this.o.joinGraceMs))}stop(){this.channel&&(this.heartbeat&&clearInterval(this.heartbeat),this.heartbeat=null,this.grace&&clearTimeout(this.grace),this.grace=null,this.yielding=!0,this.lockAbort?.abort(),this.lockAbort=null,this.releaseLock?.(),this.releaseLock=null,this.setLeader(!1),this.send({type:"bye"}),this.channel.onmessage=null,typeof this.channelOption=="string"&&this.channel.close(),this.channel=null,this.clock.setAuthority(null),this.peers.clear(),this.lastSeq.clear())}onRole(t){return this.roleListeners.add(t),()=>this.roleListeners.delete(t)}onPeers(t){return this.peerListeners.add(t),()=>this.peerListeners.delete(t)}onSnapshot(t){return this.snapshotListeners.add(t),()=>this.snapshotListeners.delete(t)}onMessage(t){return this.messageListeners.add(t),()=>this.messageListeners.delete(t)}onSwing(t){return this.swingListeners.add(t),()=>this.swingListeners.delete(t)}get swing(){return this.appliedSwing}publishState(){return!this.leader||!this.channel?!1:(this.broadcastState(),!0)}swingSettable(){if(this.leader||!this.channel)return!0;for(const t of this.peers.values())if(t.leader)return t.capabilities.swingRequests===!0;return!1}requestSwing(t){if(!Number.isFinite(t))return;const n=Math.min(dn,Math.max(cn,t));if(this.leader){this.o.setSwing?.(n),this.channel&&this.broadcastState();return}this.send({type:"swing",swing:n})}sendSnapshot(t,n,a={}){this.send({type:"snapshot",op:t,slot:n,...a})}requestStart(t){this.gated(n=>this.startNow(t,n))||this.startNow(t)}startNow(t,n){if(!this.leader&&!this.knownLeader()&&this.becomeLeaderIfAlone(),this.leader){this.decideStart(n);return}this.send({type:"transport",action:"start",...t.beat!==void 0?{atBeat:t.beat}:{}})}gated(t){const n=++this.startWaits;if(this.clock.transport.running)return!1;let a=null;try{a=this.o.startGate()}catch{a=null}if(!a||typeof a.then!="function")return!1;const s=this.o.now(),o=()=>{n===this.startWaits&&t(s)};return a.then(o,o),!0}requestStop(t){if(this.startWaits++,!this.leader&&!this.knownLeader()&&this.becomeLeaderIfAlone(),this.leader){this.decideStop(t.all??!1);return}this.send({type:"transport",action:"stop",all:t.all??!1})}requestTempo(t){if(!this.leader&&!this.knownLeader()&&this.becomeLeaderIfAlone(),this.leader){this.decideTempo(t.bpm,t.atBeat,t.rampBeats);return}this.send({type:"tempo",bpm:t.bpm,...t.atBeat!==void 0?{atBeat:t.atBeat}:{},...t.rampBeats?{rampBeats:t.rampBeats}:{}})}decideStart(t){const n=this.clock.transport,a=this.o.now();if(n.isPlayingAt(a)&&n.stopTime===null){const s=n.nextBar(n.beatAt(a+this.o.minLeadSeconds));this.clock.commitStart(n.timeAt(s),0)}else{const s=a+this.o.startLeadSeconds;this.clock.commitStart(t===void 0?s:Math.max(t+this.o.gatedStartLeadSeconds,s),0)}this.broadcastState()}decideStop(t){this.stopAll=t,this.clock.commitStop(this.o.now()+this.o.minLeadSeconds,t),this.broadcastState(),this.stopAll=!1}decideTempo(t,n,a){const[s,o]=this.tempoRange();t=Math.min(o,Math.max(s,t));const r=this.clock.transport,l=this.o.now();if(!r.running){this.clock.commitTempo(t),this.broadcastState();return}const d=r.beatAt(l+this.o.minLeadSeconds),c=Math.max(n??Fr(d,1),d);a&&a>0?(r.tempo.rampTempo(t,c,a),this.clock.applySnapshot(this.clock.toSnapshot())):this.clock.commitTempo(t,c),this.broadcastState()}tempoRange(){let[t,n]=this.caps.tempoRange;for(const a of this.peers.values())t=Math.max(t,a.capabilities.tempoRange[0]),n=Math.min(n,a.capabilities.tempoRange[1]);return t<=n?[t,n]:this.caps.tempoRange}broadcastState(){if(!this.leader)return;const t=this.o.swing(),n=typeof t=="number"&&Number.isFinite(t)?Math.min(dn,Math.max(cn,t)):Zd;this.send({type:"state",clock:this.clock.toSnapshot(),swing:n,leaderApp:this.o.app,...this.stopAll?{stopAll:!0}:{}}),this.noteSwing(n)}noteSwing(t){const n=Pr(t);if(!(n===null||n===this.appliedSwing)){this.appliedSwing=n;for(const a of[...this.swingListeners])a(n)}}receive(t){const n=eu(t);if(!n||n.from===this.id)return;const a=this.lastSeq.get(n.from);if(!(a!==void 0&&n.seq<=a)){switch(this.lastSeq.set(n.from,n.seq),n.term>this.term&&n.type!=="state"&&(this.term=Math.max(this.term,n.term)),n.type){case"hello":case"heartbeat":{const s=this.peers.has(n.from);this.peers.set(n.from,{id:n.from,app:n.app,capabilities:{...na,...n.capabilities},audio:n.audio,hidden:n.type==="heartbeat"?n.hidden:!1,leader:n.type==="heartbeat"?n.leader:!1,joinedAt:n.joinedAt,lastSeen:this.o.now(),outputLatencyMs:n.outputLatencyMs}),s||this.emitPeers(),n.type==="hello"&&(this.leader&&this.broadcastState(),this.sendHeartbeat()),this.elect();break}case"bye":this.peers.delete(n.from),this.lastSeq.delete(n.from),this.emitPeers(),this.elect();break;case"state":{if(n.term<this.term)return;if(this.leader){if(n.term===this.term&&this.outranks(n.from)){this.broadcastState();return}this.setLeader(!1)}this.term=n.term;for(const o of this.peers.values())o.leader=o.id===n.from;const s=this.peers.get(n.from);s?s.lastSeen=this.o.now():(this.peers.set(n.from,{id:n.from,app:n.leaderApp,capabilities:{...na},audio:"none",hidden:!1,leader:!0,joinedAt:n.sentAt,lastSeen:this.o.now(),outputLatencyMs:null}),this.emitPeers()),this.clock.applySnapshot(n.clock),this.noteSwing(n.swing),n.stopAll&&this.clock.commitStop(n.clock.stopTime??this.o.now(),!0);break}case"transport":this.leader&&(n.action==="start"?this.gated(s=>{this.leader&&this.decideStart(s)})||this.decideStart():(this.startWaits++,this.decideStop(n.all??!1)));break;case"tempo":this.leader&&this.decideTempo(n.bpm,n.atBeat,n.rampBeats);break;case"swing":this.leader&&this.o.setSwing&&(this.o.setSwing(Math.min(dn,Math.max(cn,n.swing))),this.broadcastState());break;case"snapshot":for(const s of[...this.snapshotListeners])s(n);break;case"ping":this.send({type:"pong",id:n.id,receivedAt:this.o.now()});break}for(const s of[...this.messageListeners])s(n)}}outranked(){if(!this.caps.canLead)return!0;for(const t of this.peers.values())if(t.capabilities.canLead&&t.capabilities.prefersLeader&&!this.caps.prefersLeader)return!0;return!1}elect(){if(!this.channel)return;const t=this.outranked();if(this.locks){if(t){if(this.yielding=!0,this.lockAbort?.abort(),this.lockAbort=null,this.releaseLock){const r=this.releaseLock;this.releaseLock=null,r()}return}if(this.yielding=!1,this.releaseLock||this.lockAbort)return;const o=new AbortController;this.lockAbort=o,this.locks.request(Jd,{signal:o.signal},()=>(this.lockAbort=null,!this.channel||this.yielding?Promise.resolve():new Promise(r=>{this.releaseLock=()=>{this.setLeader(!1),r()},this.setLeader(!0)}))).catch(()=>{}).finally(()=>{this.lockAbort===o&&(this.lockAbort=null),this.channel&&!this.releaseLock&&!this.lockAbort&&!this.yielding&&queueMicrotask(()=>this.elect())});return}if(this.grace)return;const n=(o,r,l)=>[o?0:1,r,l];let a=n(this.caps.prefersLeader,this.joinedAt,this.id),s=this.caps.canLead?this.id:null;for(const o of this.peers.values()){if(!o.capabilities.canLead)continue;const r=n(o.capabilities.prefersLeader,o.joinedAt,o.id);(s===null||r[0]<a[0]||r[0]===a[0]&&(r[1]<a[1]||r[1]===a[1]&&r[2]<a[2]))&&(a=r,s=o.id)}this.setLeader(s===this.id)}outranks(t){const n=this.peers.get(t);if(!n)return this.id<t;const a=[this.caps.prefersLeader?0:1,this.joinedAt],s=[n.capabilities.prefersLeader?0:1,n.joinedAt];return a[0]!==s[0]?a[0]<s[0]:a[1]!==s[1]?a[1]<s[1]:this.id<t}knownLeader(){return[...this.peers.values()].some(t=>t.leader)}becomeLeaderIfAlone(){!this.peers.size&&!this.locks&&this.caps.canLead&&this.setLeader(!0)}setLeader(t){if(t!==this.leader){this.leader=t,t&&(this.term+=1,this.broadcastState());for(const n of[...this.roleListeners])n(t?"leader":"follower");this.beat()}}beat(){if(!this.channel)return;const t=this.o.now();let n=!1;for(const a of[...this.peers.values()]){const s=(a.hidden?this.o.hiddenPeerTimeoutMs:this.o.peerTimeoutMs)/1e3;t-a.lastSeen>s&&(this.peers.delete(a.id),this.lastSeq.delete(a.id),n=!0)}n&&(this.emitPeers(),this.elect()),this.sendHeartbeat()}sendHeartbeat(){this.send({type:"heartbeat",app:this.o.app,leader:this.leader,audio:this.o.audio(),hidden:this.o.hidden(),outputLatencyMs:this.o.outputLatencyMs(),joinedAt:this.joinedAt,capabilities:this.caps})}emitPeers(){this.syncHeartbeat();const t=[...this.peers.values()];for(const n of[...this.peerListeners])n(t)}syncHeartbeat(){const t=!!this.channel&&this.peers.size>0;t&&!this.heartbeat?this.heartbeat=setInterval(()=>this.beat(),this.o.heartbeatMs):!t&&this.heartbeat&&(clearInterval(this.heartbeat),this.heartbeat=null)}get beating(){return this.heartbeat!==null}send(t){this.channel&&this.channel.postMessage(tu(t,this.id,this.term,++this.seq,this.o.now()))}}const Dr=16,ou=[2,6,10,14],ru=[2,3,6,10,11,14],jt=[0,2,4,6,8,10,12,14],lu=[2,6,10,14],cu=[1,3,7,9,11,15],Rs=[[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],jt,[2,6,10,14]],qr=[jt,[0,4,8,12]],du=[32,64],uu=.95,pu=.55,hu=.15,fu=.3,mu={kick:{tune:[40,75],decay:[.28,.6],level:[.7,.9]},tom:{tune:[70,140],decay:[.2,.5],level:[.5,.75]},snare:{tune:[140,240],decay:[.12,.32],level:[.45,.7]},clap:{tune:[150,260],decay:[.1,.3],level:[.3,.55]},rim:{tune:[280,620],decay:[.04,.12],level:[.25,.5]},hat:{tune:[280,440],decay:[.03,.09],level:[.25,.45]},hatOpen:{tune:[250,380],decay:[.1,.28],level:[.22,.42]},metal:{tune:[180,340],decay:[.08,.28],level:[.25,.5]},shaker:{tune:[5200,9e3],decay:[.02,.028],level:[.24,.36]},ride:{tune:[3800,4800],decay:[3.2,4.6],level:[.42,.55]},crash:{tune:[6e3,7200],decay:[4.6,6.5],level:[.45,.55]}},gu=new Set(["ride","crash"]);function Q(){return Array.from({length:Dr},()=>!1)}function qe(e,t,n,a=!1){const s=t+e()*(n-t);return a?Math.round(s):Math.round(s*100)/100}function sa(e,t,n){return qe(e,Math.max(0,t-n),Math.min(1,t+n))}function bu(e){const t=Q();t[0]=!0,e()<.85&&(t[8]=!0),e()<.75&&(t[4]=!0),e()<.75&&(t[12]=!0);const n=[3,6,10,14],a=n[Math.floor(e()*n.length)]??6;return e()<.35&&(t[a]=!0),t}function yu(e){const t=Q();t[4]=e()<.85,t[12]=e()<.85,!t[4]&&!t[12]&&(t[e()<.5?4:12]=!0);const n=ou.filter(()=>e()<.22);for(const a of n.slice(0,2))t[a]=!0;return t}function wu(e,t){const n=Q();return e[4]&&t()<.65&&(n[4]=!0),e[12]&&t()<.65&&(n[12]=!0),n}function vu(e,t){const n=Q();let a=0;for(const s of ru)a>=3||e[s]||t()<.35&&(n[s]=!0,a+=1);return n}function xu(e){const t=Q();let n=0;for(const a of lu){if(n>=2)break;e()<.4&&(t[a]=!0,n+=1)}return t}function ku(e,t){const n=Q();for(const r of jt)n[r]=!e[r];const a=jt.filter(r=>n[r]&&r!==0),s=1+Math.floor(t()*3);for(let r=0;r<s&&a.length>0;r+=1){const l=Math.floor(t()*a.length),d=a.splice(l,1)[0];d!==void 0&&(n[d]=!1)}let o=0;for(const r of[1,3,5,7,9,11,13,15]){if(o>=2)break;t()<.12&&(n[r]=!0,o+=1)}return n}function $u(e,t){const n=Q(),a=e[12]?[13,14,15]:[12,13,14,15];let s=0;for(const o of a){if(s>=3)break;t()<.45&&(n[o]=!0,s+=1)}return n}function Eu(e,t,n){const a=Q();let s=0;for(const o of cu)s>=2||e[o]||t[o]||n()<.35&&(a[o]=!0,s+=1);return a}function Ir(e,t){const n=Q(),a=e[Math.floor(t()*e.length)]??e[0]??[];for(const s of a)n[s]=!0;return n}function Or(e){const t=Q(),n=Rs[Math.floor(e()*Rs.length)]??jt;for(const a of n)t[a]=!0;return t}function xn(e,t,n){return Array.from({length:t},(a,s)=>{const o=e[s]===!0,r=o&&n(s);return{on:o,accent:r,velocity:r?1:.8}})}function Rr(e,t){return e==="kick"?t===0||t===8:e==="snare"?t===4||t===12:e==="shaker"?t%4===2:!1}function Ra(e,t,n){const a=mu[e];return{tune:qe(n,a.tune[0],a.tune[1],!0),decay:e==="shaker"?Math.round((a.decay[0]+n()*(a.decay[1]-a.decay[0]))*1e3)/1e3:qe(n,a.decay[0],a.decay[1]),tone:sa(n,t.tone,.15),snap:sa(n,t.snap,.15),drive:sa(n,t.drive,.1),level:qe(n,a.level[0],a.level[1])}}function _r(e,t=!1){const n=bu(e),a=yu(e),s=xu(e);return{kick:n,snare:a,clap:wu(a,e),rim:vu(n,e),hat:ku(s,e),hatOpen:s,tom:$u(a,e),metal:Eu(n,a,e),shaker:t?Or(e):Q(),ride:Q(),crash:Q()}}function Su(e,t,n){const a=e.tracks[t];if(!a)return e;const s=l=>l.every((d,c)=>d.on===(a.steps[c]?.on??!1));if(a.voice==="crash"){const l=du.filter(u=>u!==a.length),d=l[Math.floor(n()*l.length)]??64,c={...a,...Hr(d)};return{...e,tracks:e.tracks.map((u,p)=>p===t?c:u)}}let o=a.steps;for(let l=0;l<6;l++){const d=a.voice==="ride"?Ir(qr,n):_r(n,a.voice==="shaker")[a.voice];if(o=a.voice==="ride"?Br(d,a.length):xn(d,a.length,c=>Rr(a.voice,c)),!s(o)&&o.some(c=>c.on))break}const r=a.steps.slice(a.length);return{...e,tracks:e.tracks.map((l,d)=>d===t?{...l,steps:[...o,...r]}:l)}}function Au(e){return{...e,tracks:e.tracks.map(t=>{const n=Math.max(0,t.length-4),a=t.steps.map((s,o)=>{if(o<n||o>=t.length)return s;const r=o-n;return t.voice==="snare"?{on:!0,accent:r===3,velocity:[.55,.7,.85,1][r]??1}:t.voice==="tom"?{on:r%2===1,accent:!1,velocity:.9}:t.voice==="hat"?{...s,on:!1,accent:!1}:s});return{...t,steps:a}})}}function Mu(e,t){return Lu(Tu(e,t),t)}function Tu(e,t){const n=_r(t),a=t()<.4?.5:qe(t,.5,.62),s=t(),o=s<.8?"lp":s<.9?"hp":"bp";return{...e,bpm:e.bpm,swing:a,fx:{...e.fx,mode:o,cutoff:qe(t,.55,.9),resonance:qe(t,.05,.3),drive:qe(t,.02,.18)},tracks:e.tracks.map(r=>{if(gu.has(r.voice))return r;const l=Ra(r.voice,r.params,t),d=r.voice==="shaker"?t()<.5?Q():Or(t):n[r.voice];return{...r,mute:r.mute,solo:r.solo,params:l,steps:xn(d,r.length,c=>Rr(r.voice,c))}})}}function Br(e,t){return Array.from({length:t},(n,a)=>({on:e[a%Dr]===!0,accent:!1,velocity:a%4===0?uu:pu}))}function Hr(e){return{length:e,steps:Array.from({length:e},(t,n)=>({on:n===0,accent:n===0,velocity:1}))}}function Lu(e,t){const n=e.tracks.find(c=>c.voice==="ride"),a=e.tracks.find(c=>c.voice==="crash");if(!n&&!a)return e;const s=n?Ra("ride",n.params,t):null,o=a?Ra("crash",a.params,t):null,r=n!==void 0&&t()<hu,l=r?Ir(qr,t):Q(),d=a!==void 0&&t()<fu;return{...e,tracks:e.tracks.map(c=>c.voice==="ride"&&s?{...c,params:s,steps:Br(l,c.length)}:c.voice==="crash"&&o?d?{...c,params:o,...Hr(64)}:{...c,params:o,steps:xn(Q(),c.length,()=>!1)}:c.voice==="hat"&&r?{...c,steps:xn(Q(),c.length,()=>!1)}:c)}}function Cu(e,t=Math.random){const n=[];let a=null;for(let o=0;o<qi;o+=1){const r=rd(Mu(e,t));n.push(r),o===0&&(a=r)}const s=a?{...e,bpm:e.bpm,swing:a.swing,fx:structuredClone(a.fx),tracks:structuredClone(a.tracks)}:e;return{bank:{slots:n,active:0},document:s}}function ne(e){return`${Math.round(e*100)}%`}function _s(e){return ne(e)}function Fu(e,t){return e==="tune"?`${Math.round(t)} Hz`:ne(t)}function Nu(e){return e.charAt(0).toUpperCase()+e.slice(1)}function Bs(e){return`${Math.round(e*1e3)} ms`}const zu={tune:{label:"Shell",min:3e3,max:12e3,step:10,text:e=>`${Math.round(e)} Hz`},decay:{label:"Length",min:.006,max:.06,step:.001,text:Bs},tone:{label:"Bright",min:0,max:1,step:.01,text:ne},snap:{label:"Beads",min:0,max:1,step:.01,text:ne},drive:{label:"Attack",min:0,max:1,step:.01,text:e=>Bs(Fs+(ld-Fs)*e)},level:{label:"Level",min:0,max:1,step:.01,text:ne}};function Hs(e){const t=e==="ride";return{tune:{label:"Tone",min:t?3e3:3500,max:t?8e3:12e3,step:10,text:n=>`${(n/1e3).toFixed(1)} kHz`},decay:{label:"Decay",min:.5,max:t?8:11,step:.01,text:n=>`${n.toFixed(1)} s`},tone:{label:"Wash",min:0,max:1,step:.01,text:ne},snap:{label:"Hit",min:0,max:1,step:.01,text:ne},drive:{label:"Drive",min:0,max:1,step:.01,text:ne},level:{label:"Level",min:0,max:1,step:.01,text:ne}}}const Pu={ride:Hs("ride"),crash:Hs("crash")};function Du(e){return e==="shaker"||e==="ride"||e==="crash"}function qu(e,t){return e==="shaker"?zu[t]:e==="ride"||e==="crash"?Pu[e][t]:{label:Nu(t),min:t==="tune"?20:0,max:t==="tune"?800:1,step:t==="tune"?1:.01,text:n=>Fu(t,n)}}const js={drive:{on:!1,dials:{drive_db:9,output_db:3,mix:100,tone:100,curve:0,bias:0}},compressor:{on:!1,dials:{threshold_db:-18,ratio:30,attack_ms:10,release_ms:120,makeup_db:9}}},Gs=(e,t)=>{const n=e&&typeof e=="object"?e:{},a={...t.dials};for(const[s,o]of Object.entries(n.dials??{}))s in t.dials&&typeof o=="number"&&Number.isFinite(o)&&(a[s]=o);return{on:typeof n.on=="boolean"?n.on:t.on,dials:a}};function Ze(e){const t=e.hacks??{};return{filter:typeof t.filter=="boolean"?t.filter:!0,drive:Gs(t.drive,js.drive),compressor:Gs(t.compressor,js.compressor)}}function Iu(e){const t=Math.max(0,Math.min(1,e));return Math.min(2e4,40*2**(t*10))}const en=e=>Math.max(0,Math.min(100,e));function jr(e){const t=Iu(e.cutoff),n=en(Math.max(0,Math.min(1,e.resonance))*100);return e.mode==="hp"?{type:"highpass",dials:{cutoff:t<=20?0:en(100*Math.log(t/20)/Math.log(100)),q:n}}:e.mode==="bp"?{type:"bandpass",dials:{centre_hz:en(100*Math.log(Math.max(100,t)/100)/Math.log(80)),q:n,mix:100}}:{type:"lowpass",dials:{cutoff:e.cutoff>=.999?0:en(100*Math.log(t/2e4)/Math.log(150/2e4))}}}function Ou(e){const{type:t,dials:n}=jr(e);if(t==="highpass"){const s=n.cutoff??0;return{hz:20*100**(s/100),q:Math.SQRT1_2*(8/Math.SQRT1_2)**((n.q??0)/100),open:s<=0}}if(t==="bandpass")return{hz:100*80**((n.centre_hz??0)/100),q:.4*20**((n.q??0)/100),open:!1};const a=n.cutoff??0;return{hz:2e4*(150/2e4)**(a/100),q:Math.SQRT1_2,open:a<=0}}const Ru="Tap to join",Gr="Tap to join the playing beat";function un(e,t){return e&&t?"join":t?"stop":"play"}function Oi(e){return e==="join"?Ru:e==="stop"?"Stop":"Play"}function _u(e,t,n={}){const a=n.beatsPerBar??4,s=(n.leadSeconds??.15)*t/60;return Math.max(0,Math.ceil((e+s)/a-1e-9)*a)}class Bu{constructor(t={}){this.options=t}joining=!1;joinedBy=!1;entry=null;shown="play";mode(t,n){return this.shown=un(t,n),this.shown}gesture(t,n,a=!1){return this.joinedBy=!1,a||this.joining||un(t,n)!=="join"?!1:(this.joining=!0,this.joinedBy=!0,!0)}swallowClick(t,n){const a=this.joinedBy||this.joining||un(t,n)==="join";return this.joinedBy=!1,a}get pending(){return this.joining}enter(t,n){return this.joining=!1,this.entry=_u(t,n,this.options),this.entry}cancel(){this.joining=!1}toJSON(){return{mode:this.shown,joining:this.joining,gesture:this.joinedBy,entryBeat:this.entry}}}class Hu{constructor(t=n=>JSON.stringify(n)){this.key=t}value;has=!1;lastKey;listeners=new Set;set(t,n=!1){const a=this.key(t);if(this.value=t,this.has=!0,!n&&a===this.lastKey)return!1;this.lastKey=a;for(const s of this.listeners)s(t);return!0}get current(){return this.value}subscribe(t){return this.listeners.add(t),this.has&&t(this.value),()=>{this.listeners.delete(t)}}get size(){return this.listeners.size}}class Ri{queued=null;held=null;seq=0;taken=0;get pending(){return this.held}get lastTaken(){return this.taken}tap(t,n){return!n||this.queued===t?(this.queued=null,this.drop(),{kind:"now",index:t}):(this.queued=t,{kind:"queue",index:t})}recall(t,n,a,s={}){const o=s.id??this.seq+1;this.seq=Math.max(this.seq,o);const r=s.atBeat??Ur(n,s.beatsPerBar);return this.held={id:o,slot:t,atBeat:r,payload:a},this.queued=t,this.held}due(t){const n=this.held;return!n||t<n.atBeat?null:this.finish(n)}takeHeld(t){const n=this.held;return!n||n.id!==t?null:this.finish(n)}drop(){const t=this.held;return t?(this.held=null,this.queued===t.slot&&(this.queued=null),this.taken=Math.max(this.taken,t.id),t):null}spent(t){return t<=this.taken}live(t){return t<this.taken?!1:(this.held&&t>=this.held.id&&this.drop(),!0)}hold(t){this.queued=t}take(){const t=this.queued;return this.queued=null,this.drop(),t}cancel(t){(t===void 0||this.queued===t)&&(this.queued=null,this.drop())}toJSON(){return{queued:this.queued,held:this.held,seq:this.seq,taken:this.taken}}static fromJSON(t){const n=new Ri;return n.queued=t.queued,n.held=t.held,n.seq=t.seq,n.taken=t.taken,n}finish(t){return this.held=null,this.queued===t.slot&&(this.queued=null),this.taken=Math.max(this.taken,t.id),t}}function Ur(e,t=4){return e<0?0:(Math.floor(e/t+1e-9)+1)*t}class ju{constructor(t){this.options=t}taps=[];tap(t){const{window:n=4,resetMs:a=2e3,jump:s=.4}=this.options,o=this.taps[this.taps.length-1];if(o===void 0||t-o>a||t<=o)return this.taps=[t],null;const r=t-o,l=this.meanInterval();l!==null&&Math.abs(r-l)>l*s&&(this.taps=[o]),this.taps.push(t),this.taps.length>n+1&&this.taps.splice(0,this.taps.length-n-1);const d=this.meanInterval();return d===null?null:Math.min(this.options.max,Math.max(this.options.min,Math.round(6e4/d)))}get count(){return this.taps.length}reset(){this.taps=[]}meanInterval(){if(this.taps.length<2)return null;const t=this.taps[0];return(this.taps[this.taps.length-1]-t)/(this.taps.length-1)}}const Vr=globalThis,Gu="linkslots",Uu=new Set(["0","false","off","no"]);function Vu(e,t=Vr.location?.search??"",n=Ku()){const a=new URLSearchParams(t).get(Gu);if(a!==null)return!Uu.has(a.trim().toLowerCase());try{return n?.getItem(e)==="1"}catch{return!1}}function Wu(e,t,n){return n||t===e}function Ku(){try{return Vr.localStorage??null}catch{return null}}function Yu(e){return Number.isFinite(e)?Math.min(.75,Math.max(.5,e)):.5}function Xu(e,t){const n=Math.floor(e/2),a=Yu(t);return n*.5+(e%2===0?0:a*.5)}function Qu(e,t){let n=(Math.imul(e+1,2654435761)^Math.imul(t|0,2246822519))>>>0;return n=Math.imul(n^n>>>16,2146121005),n=Math.imul(n^n>>>15,2221713035),n^=n>>>16,(n>>>0)/4294967296}function Wr(e,t,n,a){const s=[];if(!(a>n))return s;let o=!1;for(const d of e)d.solo&&(o=!0);const r=Math.max(0,Math.floor(n*4)-2),l=Math.ceil(a*4)+2;for(let d=r;d<=l;d++){const c=Xu(d,t);if(!(c<n||c>=a))for(let u=0;u<e.length;u++){const p=e[u];if(p.mute||o&&!p.solo)continue;const f=Math.max(1,p.length),m=p.steps[(d%f+f)%f];if(!m?.on)continue;const g=m.probability;g!==void 0&&g<1&&Qu(u,d)>=g||s.push({beat:c,step:d,voice:p.voice,velocity:m.velocity,accent:m.accent})}}return s}const Ju="nc-ui",Kr={color:{paper:"#F5F5F5",ink:"#242424","ink-label":"#242424",white:"#FFFFFF",ivory:"#FBFBFB",surf:"#EAEAEA",accent:"#003153","accent-wash":"rgba(0,49,83,0.07)","astrid-orange":"#EB512E","petra-blue":"#0A94D6","olive-green":"#8A9230","hacks-grey":"#8C8C8C","lucy-purple":"#9B30FF","calliope-pink":"#FC409F","aria-magma":"#FF2A3D","vane-indigo":"#3A2FB0","layers-slate":"#6282AD","layers-mauve":"#9A7096","layers-clay":"#A87062","layers-sand":"#987B4B","ramp-1":"#B5B5B5","ramp-2":"#9E9E9E","ramp-3":"#878787","ramp-4":"#707070","ramp-5":"#5A5A5A","ramp-6":"#434343","ramp-7":"#2C2C2C","looper-gray":"#3F4448","triki-charcoal":"#2E2E2E","nyx-amber":"#BF8001","paper-bright":"#FCFCFC","accent-pad":"#1A6193","accent-velocity-min":"#477399","strip-3":"#E9E9E9","strip-4":"#E4E4E4","strip-5":"#DFDFDF","strip-6":"#DADADA","strip-7":"#D5D5D5","strip-8":"#D0D0D0","shade-1":"#F3F3F3","shade-2":"#EEEEEE","shade-3":"#E9E9E9","shade-4":"#E4E4E4","shade-5":"#FAFAFA","shade-6":"#EDEDED","shade-7":"#E0E0E0","shade-8":"#D3D3D3","sub-0":"#595959","sub-1":"#575757","sub-2":"#555555","sub-3":"#535353","sub-4":"#515151","div-0":"#DDDDDD","div-1":"#F2F2F2","div-2":"#E5E5E5","div-3":"#D8D8D8","div-4":"#CCCCCC",drawer:"#F1F1F1","mf-1":"#F2F2F2","mf-2":"#EFEFEF","mf-3":"#ECECEC","mf-4":"#E8E8E8","skeleton-hi":"#F0F0F0","map-off":"#9F9F9F",red:"hsl(8 55% 44%)","red-soft":"hsl(8 55% 44% / .5)","red-tension":"#A04A3F",amber:"#9A6B34","amber-stale":"hsl(38 50% 38%)",slate:"#56688C",plum:"#774A84","filter-blue":"#3E6FB0","filter-accent":"#315873","filter-red":"#B8443A","eq-blue-gray":"#B3C2D2","tw-gray-50":"oklch(98.5% 0.002 247.839)","tw-gray-100":"oklch(96.7% 0.003 264.542)","tw-gray-600":"oklch(44.6% 0.03 256.802)","tw-gray-700":"oklch(37.3% 0.034 259.733)","tw-gray-800":"oklch(27.8% 0.033 256.848)","tw-gray-900":"oklch(21% 0.034 264.665)","tw-red-500":"oklch(63.7% 0.237 25.331)","tw-red-600":"oklch(57.7% 0.245 27.325)","tw-red-700":"oklch(50.5% 0.213 27.518)","tw-red-50":"oklch(97.1% 0.013 17.38)","tw-red-300":"oklch(80.8% 0.114 19.571)","tw-red-400":"oklch(70.4% 0.191 22.216)",black:"#000000"},breakpoint:{md:"768px"}},_i={"surface-page":"#F5F5F5",text:"#242424","text-sub":"#595959","brand-ink":"#2E2E2E",divider:"#DDDDDD","surface-raised":"#EAEAEA",accent:"#003153","accent-tint":"#D8DDE2","accent-soft":"rgba(0,49,83,0.1)","accent-faint":"rgba(0,49,83,0.35)","on-accent":"#F5F5F5",danger:"hsl(8 55% 44%)","danger-soft":"hsl(8 55% 44% / .5)",warning:"#9A6B34","warning-text":"hsl(38 50% 38%)","module-bg-adjacent-1":"#F3F3F3","module-bg-adjacent-2":"#EEEEEE","module-bg-adjacent-3":"#E9E9E9","module-bg-adjacent-4":"#E4E4E4","module-bg-stack-1":"#FAFAFA","module-bg-stack-2":"#EDEDED","module-bg-stack-3":"#E0E0E0","module-bg-stack-4":"#D3D3D3","module-sub-stack-1":"#575757","module-sub-stack-2":"#555555","module-sub-stack-3":"#535353","module-sub-stack-4":"#515151","module-div-stack-1":"#F2F2F2","module-div-stack-2":"#E5E5E5","module-div-stack-3":"#D8D8D8","module-div-stack-4":"#CCCCCC","module-pad":"24px","module-pad-y-desktop":"28px","module-pad-x-desktop":"32px","module-pad-x-slim":"14px","module-slim-column":"120px","stack-card-pad-y":"20px","section-gap":"48px","section-rule-gap":"40px","font-ui":"'Inter', 'Geist', sans-serif","font-readout":"'IBM Plex Mono', monospace","title-size":"24px","title-size-slim":"18px","title-weight":"400","title-tracking":"-.01em","label-size":"11px","label-weight":"500","label-tracking":".14em","readout-size":"12px","readout-size-small":"11px","body-size":"13px","slider-track":"#DDDDDD","slider-progress":"#003153","slider-thumb":"#242424","slider-thumb-size":"11px","focus-ring":"#003153",playhead:"#003153","playhead-width":"2px","playhead-offset":"1px","slot-size":"14px","slot-span":"60px","slot-block":"48px","beat-gap":"8px","row-inset":"8px","marker-width":"4px","slot-radius":"2px","slot-gap":"2px","slot-font-size":"9px","slot-filled-bg":"#EAEAEA","slot-active-bg":"#003153","slot-active-ink":"#F5F5F5","slot-dot":"3px","slot-dot-playing":"5px","sparkle-size":"14px","sparkle-icon-size":"12px","label-on-fill-dark":"#242424","label-on-fill-light":"#FFFFFF","skeleton-highlight":"#F0F0F0","transition-feedback":".15s","motion-fade":".2s","motion-fade-easing":"ease","motion-fade-out":".25s","motion-fade-out-easing":"ease-out","motion-slide":".22s","motion-slide-easing":"ease-out","motion-press-easing":"ease-out","motion-thumb":".15s","motion-thumb-easing":"ease","motion-meter-rise":"0s","motion-meter-fall":".2s","motion-meter-easing":"linear","motion-meter-hold":"1.5s","meter-fill":"#1A6193","meter-peak":"rgba(26,97,147,0.4)","meter-hold-mark":"#003153","meter-clip":"hsl(8 55% 44%)","meter-track":"#DDDDDD","meter-width":"8px","clip-size":"6px","fx-level-bar":"3px","fx-level-height":"20px","fx-level-fold-length":"48px","fx-level-in":"#1A6193","fx-level-out":"#003153","fx-level-hot":"#EB512E","fader-height":"148px","fader-cap-width":"28px","fader-cap-height":"14px","fader-cap":"#242424","fader-cap-line":"#F5F5F5","fader-cap-master":"#003153","strip-bg":"#F3F3F3","strip-alt-bg":"#EEEEEE","strip-shade-1":"#F3F3F3","strip-shade-2":"#EEEEEE","strip-shade-3":"#E9E9E9","strip-shade-4":"#E4E4E4","strip-shade-5":"#DFDFDF","strip-shade-6":"#DADADA","strip-shade-7":"#D5D5D5","strip-shade-8":"#D0D0D0","strip-divider":"#DDDDDD","strip-hacks-text":"#8C8C8C","fader-track":"rgba(36,36,36,0.25)","strip-width":"88px","strip-width-master":"112px","fx-card-width":"232px","strip-fold-width":"40px","eq-graph-height":"168px","eq-graph-height-max":"248px","level-steps-height":"96px","level-steps-height-max":"192px","level-steps-curve":"#003153","level-steps-bar":"rgba(0,49,83,0.14)","level-steps-free":"#56688C","eq-node-size":"8px","eq-graph-bg":"#FCFCFC","eq-curve":"#003153","eq-fill":"#3E6FB0","eq-grid":"#DDDDDD","eq-spectrum":"#56688C","eq-band-1":"#8A9230","eq-band-2":"#EB512E","eq-band-3":"#0A94D6","eq-band-4":"#9B30FF","eq-band-5":"#BF8001","eq-panel-layer":"10","fx-fold-width":"120px","fx-fold-width-slim":"60px","head-margin-compact":"12px","scale-size":"9px","focus-width":"1px","focus-width-strong":"2px","target-min":"44px","target-min-coarse":"44px",hairline:"1px","rule-strong":"2px","trigger-dot":"6px","filter-lowpass":"#3E6FB0","filter-highpass":"#315873","filter-bandpass":"#B8443A","curve-stroke":"1.5","trace-stroke":"1.25","grid-stroke":"1","toast-bg":"#242424","toast-text":"#F5F5F5","toast-action":"#FFFFFF","toast-font-size":"12px","toast-pad-x":"16px","toast-gap":"8px","toast-radius":"2px","toast-offset":"16px","toast-anchor-gap":"8px","toast-target":"44px","move-size":"32px","move-icon":"16px","move-gap":"4px","move-row-gap":"8px","move-label-width":"64px","on-danger":"#F5F5F5","dialog-scrim":"rgba(36,36,36,0.35)","fill-rack":"#E2E2E2","fill-panel":"#FCFCFC","fill-cell":"#E4E4E4","fill-radius":"6px","fill-cell-radius":"3px","fill-gutter":"4px","dialog-width":"320px","dialog-pad":"16px","dialog-gap":"12px","dialog-button-gap":"8px","dialog-radius":"2px","dialog-leading":"1.35","module-gap":"8px","control-gap":"4px","header-gap":"12px","head-margin":"32px","name-width":"48px","slider-pitch":"20px","knob-size":"20px","display-height":"96px","button-tracking":".2em","button-pad-y":"12px","fx-name-weight":"700","label-leading":"1.35","motion-press":".1s","control-weight":"400","tab-size":"12px","tab-pad-y":"6px","tab-mark":"2px","select-pad-end":"18px","select-mark":"8px","select-mark-h":"4px","select-mark-inset":"3px","page-head-layer":"20","page-head-bg":"#FCFCFC","instrument-astrid":"#EB512E","instrument-petra":"#0A94D6","instrument-olive":"#8A9230","instrument-lucy":"#9B30FF","instrument-nyx":"#BF8001","instrument-calliope":"#FC409F","instrument-looper":"#3F4448","slider-ramp-1":"#B5B5B5","slider-ramp-2":"#9E9E9E","slider-ramp-3":"#878787","slider-ramp-4":"#707070","slider-ramp-5":"#5A5A5A","slider-ramp-6":"#434343","slider-ramp-7":"#2C2C2C","instrument-vane":"#3A2FB0","instrument-aria":"#FF2A3D","layer-1":"#6282AD","layer-2":"#9A7096","layer-3":"#A87062","layer-4":"#987B4B","page-title-size":"15px","page-title-tracking":".28em","page-sub-size":"14px","page-sub-gap":"8px","page-action-gap":"24px","page-pad-x":"24px","page-pad-x-md":"48px","page-pad-x-xl":"64px","page-pad-y":"32px","page-pad-y-md":"48px","page-head-gap":"32px","page-head-gap-md":"48px","page-body-gap":"16px","page-body-gap-lg":"48px"},kn={synth:{"key-white":"#FBFBFB","key-black":"#242424","key-hint-on-dark":"#F5F5F5","key-on":"#1A6193","key-held-base":"#FFFFFF","keybed-height":"64px","curve-label-font":"monospace","curve-label-size":"8px","slim-curve-width":"48px"},meaning:{"area-1":"#F2F2F2","area-2":"#EFEFEF","area-3":"#ECECEC","area-4":"#E8E8E8",intimacy:"#003153",energy:"#9A6B34",tension:"#A04A3F",ambiguity:"#56688C",movement:"#774A84",highlight:"rgba(0,49,83,0.07)"},situation:{"drawer-bg":"#F1F1F1","drawer-width":"600px","map-marker-off":"#9F9F9F","chart-tick-size":"10px","chart-tooltip-size":"11px"},rhythm:{"step-cell-off":"#F5F5F5","step-cell-on":"#1A6193","step-cell-ink":"#F5F5F5","step-cell-accent":"#242424","step-cell-size":"14px","step-gap":"2px",playhead:"#003153","track-mute":"#595959","track-solo":"#003153","velocity-bar":"#003153","velocity-min":"#477399","velocity-max":"#003153","accent-mark":"#F5F5F5","accent-mark-size":"3px","step-mark-size":"9px","step-mark-inset":"2px","bar-accent":"#242424","lane-1":"#242424","lane-2":"#003153","lane-3":"#9A6B34","lane-4":"#595959","sparkle-gap":"6px","morph-max":"40px","morph-min":"24px","morph-readout":"34px","brand-size":"15px","brand-tracking":".28em","brand-weight":"500","brand-sub-size":"14px","brand-sub-gap":"8px"}},Zu={"surprise-fill":"#EAEAEA","surprise-ink":"#242424","surprise-on":"#003153","surprise-on-ink":"#F5F5F5","velocity-fill":"#1A6193"},Ie={"label-min-contrast":4.5,"surprise-saturation":[.85,1],"surprise-lightness":[.5,.6],"surprise-min-hue-gap":60,"surprise-on-lightness":.27,"surprise-on-max-saturation":.75,"velocity-range":[.05,1],"toast-duration":5500},ep={light:{color:Kr.color,semantic:_i,component:kn,runtime:Zu},dark:{color:{paper:"#1E1D1C",ink:"#E8E7E6","ink-label":"#242424",white:"#FFFFFF",ivory:"#CFCECD",surf:"#4C4B4A",accent:"#77B5E2","accent-wash":"rgba(119,181,226,0.07)","astrid-orange":"#EB512E","petra-blue":"#5AC4F7","olive-green":"#9CA536","hacks-grey":"#8C8C8C","lucy-purple":"#B566FF","calliope-pink":"#FD7CBD","aria-magma":"#FF2A3D","vane-indigo":"#8F86F0","layers-slate":"#87A7D0","layers-mauve":"#BE95BA","layers-clay":"#CC9587","layers-sand":"#BCA072","ramp-1":"#5C5C5C","ramp-2":"#707070","ramp-3":"#868686","ramp-4":"#9C9C9C","ramp-5":"#B3B3B3","ramp-6":"#C9C9C9","ramp-7":"#E0E0E0","looper-gray":"#A9AFB4","triki-charcoal":"#BFBEBD","nyx-amber":"#FEAA02","paper-bright":"#1A1918","accent-pad":"#4B91C3","accent-velocity-min":"#5A8FB5","strip-3":"#343332","strip-4":"#373635","strip-5":"#3A3938","strip-6":"#3D3C3B","strip-7":"#403F3E","strip-8":"#434241","shade-1":"#272625","shade-2":"#302F2E","shade-3":"#393837","shade-4":"#424140","shade-5":"#191817","shade-6":"#262524","shade-7":"#333231","shade-8":"#403F3E","sub-0":"#AFAEAD","sub-1":"#AFAEAD","sub-2":"#939291","sub-3":"#A1A09F","sub-4":"#B1B0AF","div-0":"#4F4E4D","div-1":"#242322","div-2":"#31302F","div-3":"#3E3D3C","div-4":"#4B4A49",drawer:"#222120","mf-1":"#21201F","mf-2":"#242322","mf-3":"#272625","mf-4":"#2B2A29","skeleton-hi":"#292827","map-off":"#6F6E6D",red:"#DD7D6E","red-soft":"rgba(221, 125, 110, 0.5)","red-tension":"#D18075",amber:"#CC985C","amber-stale":"#D3AC69",slate:"#90A0C1",plum:"#BB93C8","filter-blue":"#6E9CD8","filter-accent":"#6597BA","filter-red":"#DC746A","eq-blue-gray":"#B3C2D2","tw-gray-50":"#1B1A19","tw-gray-100":"#232221","tw-gray-600":"#A6A5A4","tw-gray-700":"#BFBEBD","tw-gray-800":"#D5D4D3","tw-gray-900":"#E8E7E6","tw-red-500":"#ED645A","tw-red-600":"#EB7870","tw-red-700":"#EA8C86","tw-red-50":"#351E1D","tw-red-300":"#853832","tw-red-400":"#CC3D33",black:"#000000"},semantic:{"surface-page":"#1E1D1C",text:"#E8E7E6","text-sub":"#AFAEAD","brand-ink":"#BFBEBD",divider:"#4F4E4D","surface-raised":"#4C4B4A",accent:"#77B5E2","accent-tint":"#292F34","accent-soft":"rgba(119,181,226,0.1)","accent-faint":"rgba(119,181,226,0.35)","on-accent":"#1E1D1C",danger:"#DD7D6E","danger-soft":"rgba(221, 125, 110, 0.5)",warning:"#CC985C","warning-text":"#D3AC69","module-bg-adjacent-1":"#272625","module-bg-adjacent-2":"#302F2E","module-bg-adjacent-3":"#393837","module-bg-adjacent-4":"#424140","module-bg-stack-1":"#191817","module-bg-stack-2":"#262524","module-bg-stack-3":"#333231","module-bg-stack-4":"#403F3E","module-sub-stack-1":"#AFAEAD","module-sub-stack-2":"#939291","module-sub-stack-3":"#A1A09F","module-sub-stack-4":"#B1B0AF","module-div-stack-1":"#242322","module-div-stack-2":"#31302F","module-div-stack-3":"#3E3D3C","module-div-stack-4":"#4B4A49","module-pad":"24px","module-pad-y-desktop":"28px","module-pad-x-desktop":"32px","module-pad-x-slim":"14px","module-slim-column":"120px","stack-card-pad-y":"20px","section-gap":"48px","section-rule-gap":"40px","font-ui":"'Inter', 'Geist', sans-serif","font-readout":"'IBM Plex Mono', monospace","title-size":"24px","title-size-slim":"18px","title-weight":"400","title-tracking":"-.01em","label-size":"11px","label-weight":"500","label-tracking":".14em","readout-size":"12px","readout-size-small":"11px","body-size":"13px","slider-track":"#4F4E4D","slider-progress":"#77B5E2","slider-thumb":"#E8E7E6","slider-thumb-size":"11px","focus-ring":"#77B5E2",playhead:"#77B5E2","playhead-width":"2px","playhead-offset":"1px","slot-size":"14px","slot-span":"60px","slot-block":"48px","beat-gap":"8px","row-inset":"8px","marker-width":"4px","slot-radius":"2px","slot-gap":"2px","slot-font-size":"9px","slot-filled-bg":"#4C4B4A","slot-active-bg":"#77B5E2","slot-active-ink":"#1E1D1C","slot-dot":"3px","slot-dot-playing":"5px","sparkle-size":"14px","sparkle-icon-size":"12px","label-on-fill-dark":"#242424","label-on-fill-light":"#FFFFFF","skeleton-highlight":"#292827","transition-feedback":".15s","motion-fade":".2s","motion-fade-easing":"ease","motion-fade-out":".25s","motion-fade-out-easing":"ease-out","motion-slide":".22s","motion-slide-easing":"ease-out","motion-press-easing":"ease-out","motion-thumb":".15s","motion-thumb-easing":"ease","motion-meter-rise":"0s","motion-meter-fall":".2s","motion-meter-easing":"linear","motion-meter-hold":"1.5s","meter-fill":"#77B5E2","meter-peak":"rgba(75,145,195,0.4)","meter-hold-mark":"#77B5E2","meter-clip":"#DD7D6E","meter-track":"#4F4E4D","meter-width":"8px","clip-size":"6px","fx-level-bar":"3px","fx-level-height":"20px","fx-level-fold-length":"48px","fx-level-in":"#4B91C3","fx-level-out":"#77B5E2","fx-level-hot":"#EB512E","fader-height":"148px","fader-cap-width":"28px","fader-cap-height":"14px","fader-cap":"#E8E7E6","fader-cap-line":"#1E1D1C","fader-cap-master":"#77B5E2","strip-bg":"#272625","strip-alt-bg":"#302F2E","strip-shade-1":"#272625","strip-shade-2":"#302F2E","strip-shade-3":"#343332","strip-shade-4":"#373635","strip-shade-5":"#3A3938","strip-shade-6":"#3D3C3B","strip-shade-7":"#403F3E","strip-shade-8":"#434241","strip-divider":"#4F4E4D","strip-hacks-text":"#8C8C8C","fader-track":"rgba(232,231,230,0.25)","strip-width":"88px","strip-width-master":"112px","fx-card-width":"232px","strip-fold-width":"40px","eq-graph-height":"168px","eq-graph-height-max":"248px","level-steps-height":"96px","level-steps-height-max":"192px","level-steps-curve":"#77B5E2","level-steps-bar":"rgba(119,181,226,0.14)","level-steps-free":"#90A0C1","eq-node-size":"8px","eq-graph-bg":"#1A1918","eq-curve":"#B3C2D2","eq-fill":"#B3C2D2","eq-grid":"#4F4E4D","eq-spectrum":"#90A0C1","eq-band-1":"#9CA536","eq-band-2":"#EB512E","eq-band-3":"#5AC4F7","eq-band-4":"#B566FF","eq-band-5":"#FEAA02","eq-panel-layer":"10","fx-fold-width":"120px","fx-fold-width-slim":"60px","head-margin-compact":"12px","scale-size":"9px","focus-width":"1px","focus-width-strong":"2px","target-min":"44px","target-min-coarse":"44px",hairline:"1px","rule-strong":"2px","trigger-dot":"6px","filter-lowpass":"#6E9CD8","filter-highpass":"#6597BA","filter-bandpass":"#DC746A","curve-stroke":"1.5","trace-stroke":"1.25","grid-stroke":"1","toast-bg":"#403F3E","toast-text":"#E8E7E6","toast-action":"#FFFFFF","toast-font-size":"12px","toast-pad-x":"16px","toast-gap":"8px","toast-radius":"2px","toast-offset":"16px","toast-anchor-gap":"8px","toast-target":"44px","move-size":"32px","move-icon":"16px","move-gap":"4px","move-row-gap":"8px","move-label-width":"64px","on-danger":"#1E1D1C","dialog-scrim":"rgba(0,0,0,0.55)","fill-rack":"#141312","fill-panel":"#2C2B2A","fill-cell":"#383736","fill-radius":"6px","fill-cell-radius":"3px","fill-gutter":"4px","dialog-width":"320px","dialog-pad":"16px","dialog-gap":"12px","dialog-button-gap":"8px","dialog-radius":"2px","dialog-leading":"1.35","module-gap":"8px","control-gap":"4px","header-gap":"12px","head-margin":"32px","name-width":"48px","slider-pitch":"20px","knob-size":"20px","display-height":"96px","button-tracking":".2em","button-pad-y":"12px","fx-name-weight":"700","label-leading":"1.35","motion-press":".1s","control-weight":"400","tab-size":"12px","tab-pad-y":"6px","tab-mark":"2px","select-pad-end":"18px","select-mark":"8px","select-mark-h":"4px","select-mark-inset":"3px","page-head-layer":"20","page-head-bg":"#1A1918","instrument-astrid":"#EB512E","instrument-petra":"#5AC4F7","instrument-olive":"#9CA536","instrument-lucy":"#B566FF","instrument-nyx":"#FEAA02","instrument-calliope":"#FD7CBD","instrument-looper":"#A9AFB4","slider-ramp-1":"#5C5C5C","slider-ramp-2":"#707070","slider-ramp-3":"#868686","slider-ramp-4":"#9C9C9C","slider-ramp-5":"#B3B3B3","slider-ramp-6":"#C9C9C9","slider-ramp-7":"#E0E0E0","instrument-vane":"#8F86F0","instrument-aria":"#FF2A3D","layer-1":"#87A7D0","layer-2":"#BE95BA","layer-3":"#CC9587","layer-4":"#BCA072","page-title-size":"15px","page-title-tracking":".28em","page-sub-size":"14px","page-sub-gap":"8px","page-action-gap":"24px","page-pad-x":"24px","page-pad-x-md":"48px","page-pad-x-xl":"64px","page-pad-y":"32px","page-pad-y-md":"48px","page-head-gap":"32px","page-head-gap-md":"48px","page-body-gap":"16px","page-body-gap-lg":"48px"},component:{synth:{"key-white":"#CFCECD","key-black":"#0F0E0D","key-hint-on-dark":"#E8E7E6","key-on":"#4B91C3","key-held-base":"#FFFFFF","keybed-height":"64px","curve-label-font":"monospace","curve-label-size":"8px","slim-curve-width":"48px"},meaning:{"area-1":"#21201F","area-2":"#242322","area-3":"#272625","area-4":"#2B2A29",intimacy:"#77B5E2",energy:"#CC985C",tension:"#D18075",ambiguity:"#90A0C1",movement:"#BB93C8",highlight:"rgba(119,181,226,0.07)"},situation:{"drawer-bg":"#222120","drawer-width":"600px","map-marker-off":"#6F6E6D","chart-tick-size":"10px","chart-tooltip-size":"11px"},rhythm:{"step-cell-off":"#1E1D1C","step-cell-on":"#4B91C3","step-cell-ink":"#1E1D1C","step-cell-accent":"#E8E7E6","step-cell-size":"14px","step-gap":"2px",playhead:"#77B5E2","track-mute":"#AFAEAD","track-solo":"#77B5E2","velocity-bar":"#77B5E2","velocity-min":"#5A8FB5","velocity-max":"#77B5E2","accent-mark":"#1E1D1C","accent-mark-size":"3px","step-mark-size":"9px","step-mark-inset":"2px","bar-accent":"#E8E7E6","lane-1":"#E8E7E6","lane-2":"#77B5E2","lane-3":"#CC985C","lane-4":"#AFAEAD","sparkle-gap":"6px","morph-max":"40px","morph-min":"24px","morph-readout":"34px","brand-size":"15px","brand-tracking":".28em","brand-weight":"500","brand-sub-size":"14px","brand-sub-gap":"8px"}},runtime:{"surprise-fill":"#4C4B4A","surprise-ink":"#E8E7E6","surprise-on":"#77B5E2","surprise-on-ink":"#1E1D1C","velocity-fill":"#4B91C3"}}},We=e=>`--${Ju}-${e}`,Yr="data-nc-theme",Us="nc-ui-theme-change",tp="(prefers-color-scheme: dark)",Xr=e=>e?.documentElement??null,Qr=e=>e?.defaultView?.matchMedia?.(tp)??null,np=e=>e==="light"||e==="dark"?e:"system";function ap(e=globalThis.document){return np(Xr(e)?.getAttribute(Yr))}function _a(e=globalThis.document){const t=ap(e);return t!=="system"?t:Qr(e)?.matches?"dark":"light"}const Vs="data-nc-skin";function Jr(e,t=globalThis.document){const n=Xr(t);if(!n)return()=>{};const a=()=>`${_a(t)} ${n.getAttribute(Vs)??""}`;let s=a();const o=()=>{const c=a();c!==s&&(s=c,e(_a(t)))},r=t.defaultView?.MutationObserver,l=r?new r(o):null;l?.observe(n,{attributes:!0,attributeFilter:[Yr,Vs]});const d=Qr(t);return d?.addEventListener?.("change",o),t.addEventListener(Us,o),()=>{l?.disconnect(),d?.removeEventListener?.("change",o),t.removeEventListener(Us,o)}}const Ba=_i["label-on-fill-dark"],Ws=_i["label-on-fill-light"],ip=Ie["label-min-contrast"],sp=/^#[0-9a-f]{6}$/i,op=e=>typeof e=="string"&&sp.test(e),pn=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,"0");function Ks(e,t,n){e=(e%360+360)%360,t=Math.max(0,Math.min(1,t)),n=Math.max(0,Math.min(1,n));const a=t*Math.min(n,1-n),s=o=>{const r=(o+e/30)%12;return n-a*Math.max(-1,Math.min(r-3,9-r,1))};return`#${pn(s(0)*255)}${pn(s(8)*255)}${pn(s(4)*255)}`}function Zr(e){const[t,n,a]=[1,3,5].map(u=>parseInt(e.slice(u,u+2),16)/255),s=Math.max(t,n,a),o=Math.min(t,n,a),r=(s+o)/2,l=s-o;if(!l)return{h:0,s:0,l:r};const d=l/(1-Math.abs(2*r-1));return{h:((s===t?60*((n-a)/l%6):s===n?60*((a-t)/l+2):60*((t-n)/l+4))+360)%360,s:d,l:r}}function Ys(e){const[t,n,a]=[1,3,5].map(s=>{const o=parseInt(e.slice(s,s+2),16)/255;return o<=.03928?o/12.92:((o+.055)/1.055)**2.4});return .2126*t+.7152*n+.0722*a}function Ha(e,t){const[n,a]=[Ys(e),Ys(t)].sort((s,o)=>o-s);return(n+.05)/(a+.05)}const $n=e=>Ha(e,Ba)>=Ha(e,Ws)?Ba:Ws;function el(e,t,n,a=ip){let s=Ks(e,t,n);const o=$n(s)===Ba?1:-1;for(let r=0;r<40&&Ha(s,$n(s))<a;r++)n+=o*.01,s=Ks(e,t,n);return s}function rp(e){const{h:t,s:n}=Zr(e),a=el(t,Math.min(n,Ie["surprise-on-max-saturation"]),Ie["surprise-on-lightness"]);return{fill:e,ink:$n(e),on:a,onInk:$n(a)}}const lp=(e,t)=>{const n=Math.abs(e-t)%360;return Math.min(n,360-n)};function cp(e,t=Math.random){const[n,a]=Ie["surprise-saturation"],[s,o]=Ie["surprise-lightness"],r=Ie["surprise-min-hue-gap"],l=op(e)?Zr(e).h:null;let d=t()*360;return l!==null&&lp(d,l)<r&&(d=(l+r+t()*(360-2*r))%360),el(d,n+t()*(a-n),s+t()*(o-s))}function dp(e){if(!e)return null;const t=rp(e);return{[We("surprise-fill")]:t.fill,[We("surprise-ink")]:t.ink,[We("surprise-on")]:t.on,[We("surprise-on-ink")]:t.onInk}}const up=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,pp=e=>e<=.0031308?12.92*e:1.055*e**(1/2.4)-.055;function Xs(e){const[t,n,a]=[1,3,5].map(l=>up(parseInt(e.slice(l,l+2),16)/255)),s=Math.cbrt(.4122214708*t+.5363325363*n+.0514459929*a),o=Math.cbrt(.2119034982*t+.6806995451*n+.1073969566*a),r=Math.cbrt(.0883024619*t+.2817188376*n+.6299787005*a);return[.2104542553*s+.793617785*o-.0040720468*r,1.9779984951*s-2.428592205*o+.4505937099*r,.0259040371*s+.7827717662*o-.808675766*r]}function hp([e,t,n]){const a=(e+.3963377774*t+.2158037573*n)**3,s=(e-.1055613458*t-.0638541728*n)**3,o=(e-.0894841775*t-1.291485548*n)**3;return`#${[4.0767416621*a-3.3077115913*s+.2309699292*o,-1.2684380046*a+2.6097574011*s-.3413193965*o,-.0041960863*a-.7034186147*s+1.707614701*o].map(l=>pn(pp(Math.max(0,Math.min(1,l)))*255)).join("")}`.toUpperCase()}const fp=Ie["velocity-range"],tl={min:kn.rhythm["velocity-min"],max:kn.rhythm["velocity-max"]},Qs=Object.fromEntries(Object.entries(ep).map(([e,t])=>[e,{min:t.component.rhythm["velocity-min"],max:t.component.rhythm["velocity-max"],ink:t.component.rhythm["step-cell-ink"]}]));function mp(e,t=tl){const[n,a]=fp,s=Number.isFinite(e)?Math.max(n,Math.min(a,e)):n,o=(s-n)/(a-n),r=t.ink??kn.rhythm["step-cell-ink"];if(o<=0)return{velocity:s,t:0,fill:t.min.toUpperCase(),ink:r};if(o>=1)return{velocity:s,t:1,fill:t.max.toUpperCase(),ink:r};const l=Xs(t.min),d=Xs(t.max);return{velocity:s,t:o,fill:hp(l.map((c,u)=>c+(d[u]-c)*o)),ink:r}}function Js(e,t=tl){return{[We("velocity-fill")]:mp(e,t).fill}}const gp="[data-modulated], [data-modulated] *";function oa(e){const t=`${e}.nc-group[data-nc-collapse="phone"]`;return`  ${t} { display: flex; }
  ${t} > .nc-group-toggle { display: grid; }
  ${t} > .nc-group-body { display: flex; }
  ${t}[data-nc-open="false"] > .nc-group-body { display: none; }`}function Zs(e){const t=`${e}.nc-stack[data-nc-layout="adjacent"]`;return`  ${t} {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, calc(${i("module-slim-column")} * 2)), 1fr));
    align-items: start;
  }
  ${t} > .nc-module { border-inline-end: ${i("hairline")} solid ${i("divider")}; }
  /* Two rows tall as well, so the modules after it fill the column beside it before a new row starts. */
  ${t} > .nc-module[data-nc-lead]:not([data-nc-slim]) { grid-column: span 2; grid-row: span 2; }`}function ra(e){return`  background-image: conic-gradient(from -45deg at 50% 100%, ${i(e)} 90deg, transparent 0);`}function bp(){const e=a=>`
    .nc-module[data-nc-place="stack"][data-nc-shade="${a}"],
    .nc-ui-fx[data-nc-depth="${a}"] {
      background: ${i(`module-bg-stack-${a}`)};
      ${U("text-sub")}: ${i(`module-sub-stack-${a}`)};
      ${U("divider")}: ${i(`module-div-stack-${a}`)};
      ${U("slider-track")}: ${i(`module-div-stack-${a}`)};
    }`,t=a=>`.nc-module[data-nc-place="adjacent"][data-nc-shade="${a}"] { background: ${i(`module-bg-adjacent-${a}`)}; }`,n=a=>a<4?`.nc-module[data-nc-shade="${a}"] .nc-section[data-nc-inset="true"] { background: ${i(`module-bg-adjacent-${a+1}`)}; }`:`.nc-module[data-nc-shade="${a}"] .nc-section[data-nc-inset="true"] {
      background: ${i("module-bg-stack-1")};
      ${U("text-sub")}: ${i("module-sub-stack-1")};
      ${U("divider")}: ${i("module-div-stack-1")};
    }`;return`
*, *::before, *::after { box-sizing: border-box; }
html, body {
  margin: 0;
  background: ${i("surface-page")};
  color: ${i("text")};
  font-family: ${i("font-ui")};
  font-size: ${i("body-size")};
  font-weight: ${i("title-weight")};
  line-height: ${i("label-leading")};
}
/* Phones: a page never pans sideways. A guard only: whatever is wider than the screen is the bug, fixed where it is
   (an iPhone sizes a Studio frame to its content, so one wide element pans the whole Studio: Peter, 2026-11-01).
   clip, not hidden: no scroll container, so position: sticky still sticks. */
@media (max-width: 768px) {
  html, body { overflow-x: clip; }
}
button, input, select { font: inherit; color: inherit; }
.nc [hidden] { display: none !important; }
.nc-stack { display: flex; flex-direction: column; min-width: 0; }
/* ASTRID's page frame: side gutters, a header with a divider under it, then the modules, inset from the edges. */
.nc-page {
  min-width: 0;
  padding: ${i("page-pad-y")} ${i("page-pad-x")};
}
.nc-page-hd {
  display: flex;
  flex-direction: column;
  gap: ${i("page-action-gap")};
  min-width: 0;
  padding-bottom: ${i("page-head-gap")};
  border-bottom: ${i("hairline")} solid ${i("divider")};
  position: relative;
  /* Its own layer above the page body: the band sits behind the header's content, and a menu that opens from the
     header (Bass's and Rhythm's phone menu) draws over the modules, not under them. */
  z-index: ${i("page-head-layer")};
}
/* The title band (Peter): page-head-bg from the top of the page down to the header's divider, edge to edge. It
   reaches into the page's padding, so it never widens the page; the divider keeps its inset. */
.nc-page-hd::before {
  content: "";
  position: absolute;
  z-index: -1;
  top: calc(${i("page-pad-y")} * -1);
  bottom: 0;
  left: calc(${i("page-pad-x")} * -1);
  right: calc(${i("page-pad-x")} * -1);
  background: ${i("page-head-bg")};
  pointer-events: none;
}
.nc-page-body { min-width: 0; padding-top: ${i("page-body-gap")}; }
/* Page title (ASTRID: "ASTRID / SYNTH / 01"), the line under it, and the header's text actions (Save, Load, Panic). */
.nc-page-title {
  margin: 0;
  font-size: ${i("page-title-size")};
  font-weight: ${i("label-weight")};
  letter-spacing: ${i("page-title-tracking")};
  text-transform: uppercase;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.nc-page-sub { margin: ${i("page-sub-gap")} 0 0; font-size: ${i("page-sub-size")}; color: ${i("text-sub")}; }
.nc-page-title .nc-page-sep { color: ${i("text-sub")}; }
.nc-page-actions { display: flex; flex-wrap: wrap; align-items: flex-end; gap: ${i("control-gap")} ${i("page-action-gap")}; min-width: 0; }
.nc-page-action {
  border: 0;
  border-bottom: ${i("hairline")} solid transparent;
  background: transparent;
  padding: 0 0 ${i("control-gap")};
  color: ${i("text-sub")};
  font-size: ${i("label-size")};
  font-weight: ${i("control-weight")};
  letter-spacing: ${i("label-tracking")};
  text-transform: uppercase;
  cursor: pointer;
  transition-property: color, border-color;
  transition-duration: ${i("transition-feedback")};
}
.nc-page-action:hover { color: ${i("text")}; border-bottom-color: ${i("text")}; }
.nc-page-action:focus-visible { outline: ${i("focus-width")} solid ${i("focus-ring")}; outline-offset: ${i("control-gap")}; }
/* Page menu (pageMenu, page-menu.js; Peter, 2026-11-01: "On mobile put the top menu choices in a hamburger"). Wider
   than a phone the panel is display: contents, so the actions lay out as before and the ☰ hides. On a phone the
   actions wait behind the ☰ at the header's right; open, they are a flat list under the header, over the page (no
   layout shift), each a full-width target-min row. What an app keeps outside the panel (Panic) stays in the header. */
.nc-page-menu { display: contents; }
.nc-page-menu-btn { display: none; }
@media (max-width: 768px) {
  .nc-page-menu:not([data-nc-open]) { display: none !important; }
  .nc-page-menu-btn {
    display: inline-grid;
    place-items: center;
    flex: none;
    min-width: ${i("target-min")};
    min-height: ${i("target-min")};
    /* The bars' right edge on the page gutter, as the text actions' last word. */
    margin-inline-end: calc((${i("target-min")} - ${i("target-min")} / 2.75) / -2);
    padding: 0;
    border: 0;
    background: transparent;
    color: ${i("text")};
    cursor: pointer;
  }
  .nc-page-menu-btn > svg { width: calc(${i("target-min")} / 2.75); height: calc(${i("target-min")} / 2.75); fill: currentColor; }
  .nc-page-menu-btn:focus-visible { outline: ${i("focus-width")} solid ${i("focus-ring")}; outline-offset: calc(${i("focus-width")} * -1); }
  .nc-page-menu[data-nc-open] {
    position: absolute;
    top: calc(100% + ${i("hairline")});
    left: 0;
    right: 0;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    padding-block: ${i("control-gap")};
    background: ${i("surface-page")};
    color: ${i("text")};
    border-bottom: ${i("hairline")} solid ${i("divider")};
  }
  /* Under a kit header: edge to edge, the items on the page gutter. */
  .nc-page-hd .nc-page-menu[data-nc-open] {
    left: calc(${i("page-pad-x")} * -1);
    right: calc(${i("page-pad-x")} * -1);
    padding-inline: ${i("page-pad-x")};
  }
  .nc-page-menu[data-nc-open] button {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    width: 100%;
    min-height: ${i("target-min")};
    margin: 0;
    padding: 0;
    border: 0;
    text-align: left;
    color: ${i("text")};
  }
  .nc-page-menu[data-nc-open] button:focus-visible { outline-offset: calc(${i("focus-width")} * -1); }
  .nc-page-menu[data-nc-open] > .nc-field { width: auto !important; padding-block: ${i("control-gap")}; }
  /* The header with a menu keeps one row on a phone: the title at the left (cut only if it must be), the kept
     actions and the ☰ at the right. */
  .nc-page-hd:has(.nc-page-menu-btn) { flex-direction: row; align-items: center; justify-content: space-between; gap: ${i("header-gap")}; }
  .nc-page-hd:has(.nc-page-menu-btn) > :first-child { min-width: 0; }
  .nc-page-actions:has(> .nc-page-menu-btn) { flex: none; flex-wrap: nowrap; align-items: center; }
}
@media (min-width: 768px) and (max-width: 768px) {
  .nc-page-hd .nc-page-menu[data-nc-open] {
    left: calc(${i("page-pad-x-md")} * -1);
    right: calc(${i("page-pad-x-md")} * -1);
    padding-inline: ${i("page-pad-x-md")};
  }
}
.nc-module {
  background: ${i("module-bg-adjacent-1")};
  color: ${i("text")};
  padding: ${i("module-pad")};
  border: 0;
  border-bottom: ${i("hairline")} solid ${i("divider")};
  border-radius: 0;
  min-width: 0;
  position: relative;
  font-family: ${i("font-ui")};
  transition: none;
}
${[1,2,3,4].map(t).join(`
`)}
${[1,2,3,4].map(e).join(`
`)}
${[1,2,3,4].map(n).join(`
`)}
.nc-module-hd {
  display: flex;
  flex-wrap: nowrap;
  align-items: baseline;
  justify-content: space-between;
  gap: ${i("header-gap")};
  min-width: 0;
}
.nc-module[data-nc-open="true"] .nc-module-hd { margin-bottom: ${i("head-margin")}; }
/* A compact header (defineModule compact): the title at the slim size and the index on one slim line, a small gap
   under it. For a module that sits over others (the Studio's Mix). */
.nc-module[data-nc-compact] .nc-title { font-size: ${i("title-size-slim")}; }
.nc-module[data-nc-compact][data-nc-open="true"] .nc-module-hd { margin-bottom: ${i("head-margin-compact")}; }
.nc-module[data-nc-compact]:not([data-nc-slim]) { padding-top: ${i("module-gap")}; }
.nc-module[data-nc-compact][data-nc-slim] { padding-block: ${i("module-gap")}; }
.nc-title {
  margin: 0;
  min-width: 0;
  font-size: ${i("title-size")};
  font-weight: ${i("title-weight")};
  letter-spacing: ${i("title-tracking")};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.nc-module[data-nc-slim] .nc-title { font-size: ${i("title-size-slim")}; }
.nc-module-end { display: flex; align-items: baseline; gap: ${i("header-gap")}; flex: none; }
.nc-index {
  font-family: ${i("font-readout")};
  font-size: ${i("readout-size-small")};
  color: ${i("text-sub")};
}
.nc-hide, .nc-slim {
  padding: 0 ${i("control-gap")};
  border: 0;
  background: transparent;
  color: ${i("text-sub")};
  font-family: ${i("font-readout")};
  font-size: ${i("body-size")};
  line-height: ${i("label-leading")};
  cursor: pointer;
  transition: none;
}
.nc-slim {
  display: flex;
  align-items: center;
  gap: ${i("module-gap")};
  flex: 1;
  min-width: 0;
  margin-top: ${i("module-gap")};
  text-align: left;
}
.nc-hide:hover, .nc-slim:hover { color: ${i("text")}; }
.nc-hide:focus-visible, .nc-slim:focus-visible {
  outline: ${i("focus-width")} solid ${i("focus-ring")};
  outline-offset: ${i("control-gap")};
}
.nc-slim-lines {
  font-family: ${i("font-readout")};
  font-size: ${i("readout-size-small")};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.nc-module-body {
  display: flex;
  flex-direction: column;
  gap: ${i("module-pad")};
  min-width: 0;
  transition: none;
}
.nc-section { display: flex; flex-direction: column; gap: ${i("module-gap")}; min-width: 0; }
.nc-row, .nc-field, .nc-controls, .nc-slot-row {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: ${i("module-gap")};
  min-width: 0;
}
.nc-label {
  flex: 0 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: ${i("label-size")};
  font-weight: ${i("label-weight")};
  letter-spacing: ${i("label-tracking")};
  text-transform: uppercase;
  color: ${i("text-sub")};
}
.nc-readout, .nc-mono {
  font-family: ${i("font-readout")};
  font-variant-numeric: tabular-nums;
  font-size: ${i("readout-size")};
  color: ${i("text")};
  white-space: nowrap;
}
/* One label column (the lane-name width), so the sliders in a module start together, as in ASTRID. A label is never
   cut below that column (TEMPO, SWING and DECAY stay whole), but longer text gives way on one line with an ellipsis
   instead of widening the page; the full text stays in the DOM, so the accessible name is never cut. */
.nc-field .nc-label { flex: 0 1 auto; min-width: min(${i("name-width")}, 100%); }
/* A value never gives way to its label: it keeps its width (flex: none), so a long label is cut first and 0.3 stays
   0.3. Only a value that is itself longer than the row beside a name-width label is cut, with an ellipsis. The control
   beside it (range, knob, canvas, select) keeps its size. */
.nc-field .nc-readout {
  flex: none;
  min-width: 0;
  max-width: calc(100% - ${i("name-width")} - ${i("module-gap")});
  overflow: hidden;
  text-overflow: ellipsis;
}
.nc-field .nc-range, .nc-field .nc-canvas { flex: 1 1 0; min-width: 0; }
/* A display beside a label keeps the width it has next to a column-wide label: a long label is cut, not the display. */
.nc-field > .nc-label + .nc-canvas { min-width: calc(100% - ${i("name-width")} - ${i("module-gap")}); }
/* ASTRID slider rows: label and value on one baseline, the slider full width under them. */
.nc-field[data-nc-slider] {
  display: grid;
  grid-template-columns: minmax(min(${i("name-width")}, 100%), 1fr) auto;
  grid-template-areas: "label value" "range range";
  align-items: baseline;
  column-gap: ${i("module-gap")};
  row-gap: ${i("control-gap")};
  padding-bottom: ${i("module-gap")};
}
.nc-field[data-nc-slider] .nc-label { grid-area: label; min-width: 0; }
/* In the slider grid the value column is auto (sized to the value), so the flex-row cap does not apply. */
.nc-field[data-nc-slider] .nc-readout { grid-area: value; max-width: none; text-align: right; }
.nc-field[data-nc-slider] .nc-range { grid-area: range; width: 100%; margin: 0; }
/* Tap tempo: a small outlined button on the label line, between the label and the value. */
.nc-field[data-nc-slider]:has(> .nc-tap) {
  grid-template-columns: minmax(min(${i("name-width")}, 100%), 1fr) auto auto;
  grid-template-areas: "label tap value" "range range range";
}
.nc-tap {
  grid-area: tap;
  position: relative;
  align-self: center;
  padding: 0 ${i("control-gap")};
  border: ${i("hairline")} solid ${i("divider")};
  border-radius: ${i("slot-radius")};
  background: transparent;
  color: ${i("text-sub")};
  font-family: ${i("font-ui")};
  font-size: ${i("label-size")};
  font-weight: ${i("label-weight")};
  letter-spacing: ${i("label-tracking")};
  line-height: ${i("label-leading")};
  text-transform: uppercase;
  cursor: pointer;
  touch-action: manipulation;
  user-select: none;
  -webkit-user-select: none;
  transition: none;
}
/* The chip stays small; an invisible 44 px box takes the touch. It stops at the slider's top edge (the row gap
   under the chip) and grows upward into the row spacing, so it never takes a drag meant for the slider. */
.nc-tap::before {
  content: "";
  position: absolute;
  left: 50%;
  bottom: calc(-1 * ${i("control-gap")});
  width: max(100%, ${i("target-min")});
  height: max(100%, ${i("target-min")});
  transform: translateX(-50%);
}
/* The chip's ::before is already its touch box and stops at the slider; a hit pad on top of it covered the top
   half of the tempo slider, so a drag there tapped instead (Rhythm #40). */
.nc-tap > .nc-hit { display: none; }
.nc-tap:hover { border-color: ${i("text-sub")}; color: ${i("text")}; }
.nc-tap:active { background: ${i("text")}; border-color: ${i("text")}; color: ${i("surface-page")}; }
.nc-tap:focus-visible { outline: ${i("focus-width")} solid ${i("focus-ring")}; outline-offset: ${i("hairline")}; }
/* ASTRID row spacing: a 48 px row every 72 px (measured on ASTRID's VCA at 1280 and 390). */
/* A flat phone-only group's sliders count as the section's own (group.js, collapse: "phone"). */
.nc-section:is(:has(> .nc-field[data-nc-slider]), :has(> .nc-group[data-nc-collapse="phone"] > .nc-group-body > .nc-field[data-nc-slider])) { row-gap: ${i("module-pad")}; }
.nc-section[data-nc-inset="true"] {
  margin-inline: calc(${i("module-pad")} * -1);
  margin-bottom: calc(${i("module-pad")} * -1);
  padding: ${i("module-pad")};
}
.nc-range {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: ${i("slider-pitch")};
  background: transparent;
  cursor: pointer;
  transition: none;
  accent-color: ${i("accent")};
}
/* Dimming is by colour, never opacity (plan 5.1): a disabled or bypassed control's label, value, track and thumb go
   to text-sub at full strength, so every pair keeps its contrast (Lucy's panel fix: 38 of 38 pairs pass). */
.nc-range:disabled { cursor: not-allowed; accent-color: ${i("text-sub")}; }
.nc-range:disabled::-webkit-slider-thumb { background: ${i("text-sub")}; }
.nc-range:disabled::-moz-range-thumb { background: ${i("text-sub")}; }
.nc-range:disabled::-moz-range-progress { background: ${i("text-sub")}; }
[data-nc-dim="true"] .nc-label, [data-nc-dim="true"] .nc-readout, [data-nc-dim="true"] .nc-ui-fx-name, [data-nc-dim="true"] .nc-ui-fx-fold-name,
[data-nc-dim="true"] .nc-select { color: ${i("text-sub")}; }
[data-nc-dim="true"] .nc-range { accent-color: ${i("text-sub")}; }
[data-nc-dim="true"] .nc-range::-webkit-slider-thumb { background: ${i("text-sub")}; }
[data-nc-dim="true"] .nc-range::-moz-range-thumb { background: ${i("text-sub")}; }
[data-nc-dim="true"] .nc-range::-moz-range-progress { background: ${i("text-sub")}; }
.nc-range::-webkit-slider-runnable-track {
  height: ${i("hairline")};
  background: ${i("slider-track")};
  transition: none;
}
.nc-range::-moz-range-track {
  height: ${i("hairline")};
  background: ${i("slider-track")};
  transition: none;
}
.nc-range::-moz-range-progress {
  height: ${i("hairline")};
  background: ${i("slider-progress")};
  transition: none;
}
.nc-range::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: ${i("slider-thumb-size")};
  height: ${i("slider-thumb-size")};
  margin-top: calc(${i("slider-thumb-size")} / -2);
  border: 0;
  border-radius: 50%;
  background: ${i("slider-thumb")};
  transition: none;
}
.nc-range::-moz-range-thumb {
  width: ${i("slider-thumb-size")};
  height: ${i("slider-thumb-size")};
  border: 0;
  border-radius: 50%;
  background: ${i("slider-thumb")};
  transition: none;
}
${gp} { transition: none; }
.nc-range:focus-visible { outline: ${i("focus-width")} solid ${i("focus-ring")}; outline-offset: ${i("control-gap")}; }
.nc-btn {
  width: 100%;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  border: ${i("hairline")} solid ${i("text")};
  background: transparent;
  color: ${i("text")};
  min-height: ${i("target-min")};
  padding: ${i("button-pad-y")} 0;
  font-size: ${i("readout-size")};
  letter-spacing: ${i("button-tracking")};
  text-transform: uppercase;
  cursor: pointer;
  transition-property: color, background-color, border-color, transform;
  transition-duration: ${i("transition-feedback")};
}
.nc-btn:hover { background: ${i("surface-raised")}; }
.nc-btn:active { transform: scale(0.985); }
.nc-btn[data-on="true"] {
  background: ${i("accent")};
  border-color: ${i("accent")};
  color: ${i("on-accent")};
}
.nc-btn:focus-visible {
  outline: ${i("focus-width-strong")} solid ${i("focus-ring")};
  outline-offset: ${i("control-gap")};
}
.nc-btn:disabled { color: ${i("text-sub")}; border-color: ${i("divider")}; cursor: not-allowed; }
.nc-toggle {
  border: 0;
  border-bottom: ${i("hairline")} solid transparent;
  background: transparent;
  color: ${i("text-sub")};
  font-size: ${i("label-size")};
  font-weight: ${i("control-weight")};
  letter-spacing: ${i("label-tracking")};
  text-transform: uppercase;
  padding: 0 0 ${i("control-gap")};
  cursor: pointer;
  align-self: flex-start;
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition-property: color, border-color;
  transition-duration: ${i("transition-feedback")};
}
.nc-toggle:hover, .nc-toggle[aria-pressed="true"] { color: ${i("text")}; }
.nc-toggle:hover { border-bottom-color: ${i("text")}; }
.nc-toggle[aria-pressed="true"] { border-bottom-color: ${i("accent")}; }
.nc-toggle[data-nc-role="mute"][aria-pressed="true"] { color: ${i("rhythm.track-mute")}; }
.nc-toggle[data-nc-role="solo"][aria-pressed="true"] {
  color: ${i("rhythm.track-solo")};
  border-bottom-color: ${i("rhythm.track-solo")};
}
.nc-toggle:focus-visible {
  outline: ${i("focus-width")} solid ${i("focus-ring")};
  outline-offset: ${i("control-gap")};
}
/* Underline tabs (ASTRID .nc-seg): words on a hairline, the chosen one in text with a tab-mark accent bar on the
   line. Radio semantics stay (role="radio", aria-checked). */
.nc-seg {
  display: flex;
  border-bottom: ${i("hairline")} solid ${i("divider")};
  margin-bottom: ${i("module-gap")};
  min-width: 0;
}
.nc-seg > button {
  flex: 1 1 0;
  position: relative;
  min-width: 0;
  padding: ${i("tab-pad-y")} 0;
  border: 0;
  background: transparent;
  color: ${i("text-sub")};
  font-size: ${i("tab-size")};
  font-weight: ${i("control-weight")};
  white-space: nowrap;
  cursor: pointer;
  transition-property: color;
  transition-duration: ${i("transition-feedback")};
}
.nc-seg:has(> button:nth-child(4)) > button { font-size: ${i("label-size")}; padding-inline: ${i("control-gap")}; }
.nc-seg > button:hover { color: ${i("text")}; }
.nc-seg > button[aria-checked="true"] { color: ${i("text")}; }
.nc-seg > button[aria-checked="true"]::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: calc(${i("hairline")} * -1);
  height: ${i("tab-mark")};
  background: ${i("accent")};
}
.nc-seg > button:focus-visible {
  outline: ${i("focus-width")} solid ${i("focus-ring")};
  outline-offset: calc(${i("focus-width")} * -1);
}
.nc-select {
  flex: 1 1 auto;
  min-width: 0;
  appearance: none;
  background: transparent;
  border: 0;
  border-bottom: ${i("hairline")} solid ${i("divider")};
  border-radius: 0;
  color: ${i("text")};
  font-size: ${i("body-size")};
  padding: ${i("control-gap")} ${i("select-pad-end")} ${i("control-gap")} 0;
  cursor: pointer;
  transition: none;
}
.nc-select:hover:not(:disabled) { border-bottom-color: ${i("text-sub")}; }
.nc-select:focus-visible { outline: none; border-bottom-color: ${i("accent")}; }
/* The ▾ (Peter, 2026-11-23: "1/8" and "50%" didn't look like dropdowns; 2026-11-24: ASTRID's ▾, 8×4 px, 3 px in, on
   every instrument). A small solid
   triangle at the select's end, inside its end padding, so the words keep their room: quiet (text-sub), the text
   colour on hover and focus, the divider grey when the select is off. Drawn as a background (a <select> has no
   ::after), so it is the same on every platform and font. .nc-dd puts the same ▾ on an app's own select. */
:is(.nc-select, .nc-dd) {
${ra("text-sub")}
  background-size: ${i("select-mark")} ${i("select-mark-h")};
  background-position: right ${i("select-mark-inset")} top 55%;
  background-repeat: no-repeat;
  background-origin: border-box;
}
.nc-dd { appearance: none; }
:is(.nc-select, .nc-dd):is(:hover, :focus):not(:disabled) {
${ra("text")}
}
:is(.nc-select, .nc-dd):disabled {
${ra("divider")}
}
/* Slots on one line, Morph under them as a slider row (label and value, then the slider). */
.nc-slot-row { flex-direction: column; align-items: stretch; gap: ${i("module-gap")}; }
.nc-slot-line { display: flex; flex-wrap: nowrap; align-items: center; gap: ${i("slot-gap")}; min-width: 0; }
.nc-morph-field { padding-bottom: 0; }
.nc-snap-row {
  display: flex;
  flex-wrap: nowrap;
  gap: ${i("slot-gap")};
  min-width: 0;
  flex: 1 1 auto;
}
.nc-snap-wrap {
  position: relative;
  flex: 1 1 ${i("slot-size")};
  width: ${i("slot-size")};
  max-width: ${i("slot-size")};
  min-width: 0;
  height: ${i("slot-size")};
  -webkit-touch-callout: none;
  user-select: none;
}
.nc-snap {
  display: block;
  width: 100%;
  height: 100%;
  -webkit-touch-callout: none;
  user-select: none;
  touch-action: manipulation;
  border: ${i("hairline")} solid ${i("divider")};
  border-radius: ${i("slot-radius")};
  background: transparent;
  color: ${i("text-sub")};
  font-family: ${i("font-readout")};
  font-size: ${i("slot-font-size")};
  line-height: ${i("label-leading")};
  padding: 0;
  cursor: pointer;
  transition: none;
}
.nc-snap:hover { border-color: ${i("text-sub")}; }
/* Has saved content: an ink outline and ink digit, as in Bass (no grey fill). Empty: hairline, sub ink. */
.nc-snap[data-filled="true"] {
  border-color: ${i("text-sub")};
  color: ${i("text")};
}
/* Active (Bass): the accent outline, ink and underline, in every theme and surprise palette. */
.nc-snap[data-active="true"] {
  background: transparent;
  border-color: ${i("accent")};
  color: ${i("accent")};
  box-shadow: inset 0 calc(-1 * ${i("focus-width")} * 2) 0 ${i("accent")};
}
/* Queued for the end of the bar (Bass): a faint accent underline and outline that go full accent on each beat
   (audio-driven, from the playhead), steady under reduced motion. A second tap switches now. */
.nc-snap[data-queued="true"] {
  color: ${i("accent")};
  outline: ${i("focus-width")} solid ${i("accent-faint")};
  outline-offset: ${i("hairline")};
  box-shadow: inset 0 calc(-1 * ${i("focus-width")} * 2) 0 ${i("accent-faint")};
}
.nc-snap[data-queued="true"][data-pulse="true"] {
  outline-color: ${i("accent")};
  background: ${i("accent-soft")};
  box-shadow: inset 0 calc(-1 * ${i("focus-width")} * 2) 0 ${i("accent")};
}
/* Edited since it was stored or recalled: a small dot in the corner, in the slot's ink. */
.nc-snap[data-edited="true"] { position: relative; }
.nc-snap[data-edited="true"]::after {
  content: "";
  position: absolute;
  top: ${i("control-gap")};
  right: ${i("control-gap")};
  width: ${i("control-gap")};
  height: ${i("control-gap")};
  border-radius: 50%;
  background: currentColor;
}
.nc-snap:focus-visible {
  outline: ${i("focus-width")} solid ${i("focus-ring")};
  outline-offset: ${i("hairline")};
}
.nc-sparkle {
  position: relative;
  flex: 0 0 ${i("sparkle-size")};
  width: ${i("sparkle-size")};
  height: ${i("sparkle-size")};
  margin-inline: ${i("rhythm.sparkle-gap")};
  padding: 0;
  border: 0;
  background: transparent;
  color: ${i("text-sub")};
  display: grid;
  place-items: center;
  cursor: pointer;
  transition-property: color;
  transition-duration: ${i("transition-feedback")};
}
.nc-play-row {
  display: flex;
  align-items: stretch;
  gap: ${i("rhythm.sparkle-gap")};
}
.nc-play-row > .nc-btn { flex: 1 1 auto; width: auto; }
.nc-sparkle-btn {
  flex: 0 0 ${i("target-min")};
  width: ${i("target-min")};
  min-height: ${i("target-min")};
  padding: 0;
  border: ${i("hairline")} solid ${i("divider")};
  background: ${i("surprise-fill")};
  color: ${i("surprise-ink")};
  display: grid;
  place-items: center;
  cursor: pointer;
  transition-property: color, background-color, transform;
  transition-duration: ${i("transition-feedback")};
}
.nc-sparkle-btn svg { width: calc(${i("target-min")} / 2); height: calc(${i("target-min")} / 2); display: block; }
.nc-sparkle-btn:hover { background: ${i("surface-raised")}; }
.nc-sparkle-btn:active { transform: scale(0.985); }
.nc-sparkle-btn:focus-visible {
  outline: ${i("focus-width")} solid ${i("focus-ring")};
  outline-offset: ${i("hairline")};
}
.nc-sparkle svg { width: ${i("sparkle-icon-size")}; height: ${i("sparkle-icon-size")}; display: block; }
.nc-sparkle:hover { color: ${i("text")}; }
.nc-sparkle:focus-visible {
  outline: ${i("focus-width")} solid ${i("focus-ring")};
  outline-offset: ${i("hairline")};
}
.nc-module-hd:has(> .nc-snap-msg:not(:empty)) { flex-wrap: wrap; row-gap: 0; }
.nc-snap-msg:not(:empty) { order: 1; flex-basis: 100%; }
.nc-snap-msg {
  flex: 1 1 auto;
  min-width: 0;
  text-align: left;
  font-family: ${i("font-readout")};
  font-size: ${i("readout-size-small")};
  color: ${i("text-sub")};
  white-space: normal;
  overflow: hidden;
  transition: none;
}
.nc-module[data-nc-slim] {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: ${i("header-gap")};
}
.nc-module[data-nc-slim] .nc-module-hd { display: contents; }
.nc-module[data-nc-slim] .nc-title { order: 0; }
.nc-module[data-nc-slim] .nc-snap-msg { order: 1; }
.nc-module[data-nc-slim] .nc-slim { order: 2; margin-top: 0; }
.nc-module[data-nc-slim] .nc-module-end { order: 3; }
.nc-steps {
  display: flex;
  flex-wrap: nowrap;
  gap: ${i("rhythm.step-gap")};
  min-width: 0;
  flex: 1 1 auto;
}
.nc-name {
  flex: 0 1 ${i("name-width")};
  width: ${i("name-width")};
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: ${i("font-readout")};
  font-size: ${i("readout-size-small")};
  border: 0;
  background: transparent;
  padding: 0;
  text-align: left;
  cursor: pointer;
  user-select: none;
  -webkit-user-select: none;
}
.nc-name:focus-visible {
  outline: ${i("focus-width")} solid ${i("focus-ring")};
  outline-offset: ${i("hairline")};
}
/* Beats read at a glance: every 4 steps the gap widens from step-gap to beat-gap (one beat = one pad row on phones). */
/* Counted among the cells only ("of .nc-step-wrap"): the lane's end handle sits between cells when the lane is short,
   and must not push a beat gap onto the wrong cell. */
.nc-steps > .nc-step-wrap:nth-child(4n + 1 of .nc-step-wrap):not(:first-child) {
  margin-inline-start: calc(${i("beat-gap")} - ${i("rhythm.step-gap")});
}
/* Every lane row bleeds a little into the module padding, so the selected one can be tinted edge to edge (M, S,
   name, steps, menu) with its marker clear of the M button, without moving anything when the selection changes. */
.nc-row[data-nc-row] {
  margin-inline: calc(-1 * ${i("row-inset")});
  padding-inline: ${i("row-inset")};
}
/* The selected lane is lit, not just underlined: the whole row tinted, with a solid accent bar at its start. */
.nc-row[data-selected="true"] {
  background: ${i("accent-tint")};
  box-shadow: inset ${i("marker-width")} 0 0 ${i("accent")};
}
/* Also selected (multi-select): the same tint, no marker; the name underlined. */
.nc-row[data-picked="true"] { background: ${i("accent-tint")}; }
.nc-row[data-picked="true"] .nc-name,
.nc-row[data-selected="true"] .nc-name {
  color: ${i("text")};
  text-decoration: underline;
  text-decoration-color: ${i("accent")};
  text-decoration-thickness: ${i("hairline")};
  text-underline-offset: ${i("control-gap")};
}
/* On the tint, off steps and unlit M/S are paper squares (step-cell-off), as in the mockup, so their outlines stay
   crisp instead of melting into the tint. */
.nc-row[data-selected="true"] .nc-step:not([aria-pressed="true"]):not([data-accent="true"]):not([data-out="true"]),
.nc-row[data-selected="true"] .nc-ms:not([aria-pressed="true"]),
.nc-row[data-picked="true"] .nc-step:not([aria-pressed="true"]):not([data-accent="true"]):not([data-out="true"]),
.nc-row[data-picked="true"] .nc-ms:not([aria-pressed="true"]) { background: ${i("rhythm.step-cell-off")}; }
/* Moves (renderMoves): a label column, then quiet square icon buttons that darken on hover (Bass's look). */
.nc-moves { display: flex; flex-direction: column; gap: ${i("move-row-gap")}; margin-top: ${i("page-body-gap")}; }
.nc-moves-row { display: flex; align-items: center; gap: ${i("module-gap")}; }
.nc-moves-label {
  flex: none;
  width: ${i("move-label-width")};
  font-size: ${i("label-size")};
  font-weight: ${i("label-weight")};
  letter-spacing: ${i("label-tracking")};
  text-transform: uppercase;
  color: ${i("text-sub")};
}
.nc-moves-btns { display: flex; flex-wrap: wrap; gap: ${i("move-gap")}; min-width: 0; }
.nc-moves-btn {
  display: grid;
  place-items: center;
  width: ${i("move-size")};
  height: ${i("move-size")};
  padding: 0;
  border: ${i("hairline")} solid ${i("divider")};
  border-radius: ${i("slot-radius")};
  background: transparent;
  color: ${i("text-sub")};
  cursor: pointer;
}
.nc-moves-icon { width: ${i("move-icon")}; height: ${i("move-icon")}; }
.nc-moves-btn:hover:not(:disabled) { color: ${i("text")}; border-color: ${i("text-sub")}; }
.nc-moves-btn:focus-visible { outline: ${i("focus-width")} solid ${i("focus-ring")}; outline-offset: ${i("hairline")}; }
.nc-moves-btn:disabled { color: ${i("divider")}; cursor: default; }
@media (pointer: coarse) {
  .nc-moves-btn { width: ${i("target-min")}; height: ${i("target-min")}; }
}
/* Muted, or silenced by another lane's solo: the lane's steps dim by colour, not just its button. On steps fill with
   text-sub (the velocity shade is set aside while silent), off steps keep only a divider outline. */
.nc-row[data-silent="true"] .nc-step { border-color: ${i("divider")}; }
.nc-row[data-silent="true"] .nc-step[aria-pressed="true"] { background: ${i("text-sub")}; border-color: ${i("text-sub")}; }
.nc-name[data-nc-lane="1"] { color: ${i("rhythm.lane-1")}; }
.nc-name[data-nc-lane="2"] { color: ${i("rhythm.lane-2")}; }
.nc-name[data-nc-lane="3"] { color: ${i("rhythm.lane-3")}; }
.nc-name[data-nc-lane="4"] { color: ${i("rhythm.lane-4")}; }
.nc-ms-wrap {
  position: relative;
  flex: 0 0 ${i("slider-pitch")};
  height: ${i("slider-pitch")};
}
.nc-ms {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  padding: 0;
  border: ${i("hairline")} solid ${i("divider")};
  border-radius: ${i("slot-radius")};
  background: transparent;
  color: ${i("text-sub")};
  font-size: ${i("label-size")};
  font-weight: ${i("label-weight")};
  cursor: pointer;
  transition: none;
}
.nc-ms:hover { color: ${i("text")}; }
.nc-ms[data-nc-ms="mute"][aria-pressed="true"] {
  background: ${i("rhythm.track-mute")};
  border-color: ${i("rhythm.track-mute")};
  color: ${i("surface-page")};
}
.nc-ms[data-nc-ms="solo"][aria-pressed="true"] {
  background: ${i("rhythm.track-solo")};
  border-color: ${i("rhythm.track-solo")};
  color: ${i("surface-page")};
}
.nc-ms:focus-visible {
  outline: ${i("focus-width")} solid ${i("focus-ring")};
  outline-offset: ${i("hairline")};
}
.nc-step-wrap {
  position: relative;
  flex: 1 1 ${i("rhythm.step-cell-size")};
  min-width: 0;
  aspect-ratio: 1;
  max-height: ${i("slider-pitch")};
}
.nc-step {
  position: absolute;
  inset: 0;
  overflow: hidden;
  width: 100%;
  height: 100%;
  border: ${i("hairline")} solid ${i("text-sub")};
  border-radius: ${i("slot-radius")};
  background: transparent;
  padding: 0;
  cursor: pointer;
  transition: none;
}
/* Readable grid: off = empty outline, on = solid. The fill is the step's velocity (velocity-fill, set per cell from
   velocityFill: 5% = rhythm.velocity-min, 100% = rhythm.velocity-max, the accent; step-cell-on when a cell has no
   velocity). Shade means velocity, so an accent is a mark instead: a paper bar inside the step's bottom edge (an inset
   shadow, no layout), clear on every fill of the ramp. No transition: the shade snaps when the velocity changes. */
.nc-step[aria-pressed="true"] {
  background: ${i("velocity-fill")};
  border-color: ${i("velocity-fill")};
  color: ${i("rhythm.step-cell-ink")};
}
.nc-step[aria-pressed="true"][data-accent="true"] {
  box-shadow: inset 0 calc(-1 * ${i("rhythm.accent-mark-size")}) 0 0 ${i("rhythm.accent-mark")};
}
/* The playing step, Bass's method: an accent ring outside the step, one hairline clear of it, so it reads the same on an
   empty step or a filled one at any velocity, and every lane's ring at the playhead forms one column. It lifts
   above its neighbours (the ring is wider than step-gap). No transition: it follows the audio clock, step by step. */
.nc-step[data-playhead="true"] {
  z-index: 1;
  outline: ${i("playhead-width")} solid ${i("rhythm.playhead")};
  outline-offset: ${i("playhead-offset")};
}
.nc-step[data-bar="true"] { border-bottom-color: ${i("rhythm.bar-accent")}; }
/* A step's mark (StepCell.mark, data-nc-mark): a short tag in the lower right corner, e.g. NYX's bar number on a step
   that plays in one bar only. In the step's own ink: text-sub on an empty step, the accent mark's paper on a filled
   one (tested on every fill of the velocity ramp); above the accent bar when the step is accented. */
:is(.nc-step, .nc-pad)[data-nc-mark]::after {
  content: attr(data-nc-mark);
  position: absolute;
  right: ${i("rhythm.step-mark-inset")};
  bottom: ${i("rhythm.step-mark-inset")};
  font-family: ${i("font-readout")};
  font-size: ${i("rhythm.step-mark-size")};
  font-weight: ${i("control-weight")};
  line-height: 1;
  color: ${i("text-sub")};
  pointer-events: none;
}
:is(.nc-step, .nc-pad)[aria-pressed="true"][data-nc-mark]::after { color: ${i("rhythm.accent-mark")}; }
:is(.nc-step, .nc-pad)[aria-pressed="true"][data-accent="true"][data-nc-mark]::after {
  bottom: calc(${i("rhythm.step-mark-inset")} + ${i("rhythm.accent-mark-size")});
}
/* Chance below 100%: a dashed outline at the same width (style only, no opacity, since shade means velocity). The fill
   stops at the padding box, so the dashes are the step's own colour with the row showing between them. */
.nc-step[data-dim="true"] { border-style: dashed; background-clip: padding-box; }
/* Per-lane length: steps past the end are ghosted on the selected row; the end handle sits after the last step. */
.nc-step[data-out="true"] { border-color: ${i("divider")}; background: transparent; pointer-events: none; }
/* Every lane lays its handle out the same way, selected or not, and the handle takes no width in the row: its negative
   margins cancel its own width and the step gap it adds, so it sits centred in the gap after the last step and the
   cells never move when the selection changes. Unselected lanes keep it hidden (visibility, so it cannot be focused). */
.nc-len-handle {
  display: block;
  visibility: hidden;
  position: relative;
  flex: none;
  align-self: stretch;
  width: ${i("control-gap")};
  margin-inline: calc((${i("control-gap")} + ${i("rhythm.step-gap")}) / -2);
  min-height: 0;
  padding: 0;
  border: 0;
  background: transparent;
  cursor: ew-resize;
  touch-action: none;
  transition: none;
}
/* The bar itself overhangs the step row (a lane-height grip) without changing the row's layout. */
.nc-len-handle::before {
  content: "";
  position: absolute;
  left: 50%;
  top: 50%;
  width: ${i("hairline")};
  height: ${i("target-min")};
  max-height: calc(${i("target-min")} / 2);
  transform: translate(-50%, -50%);
  border-inline: ${i("hairline")} solid ${i("text-sub")};
  background: ${i("text-sub")};
}
.nc-row[data-selected="true"] .nc-len-handle { visibility: visible; z-index: 1; }
.nc-len-handle:hover::before, .nc-len-handle[data-dragging="true"]::before { background: ${i("text")}; border-color: ${i("text")}; }
.nc-len-handle:focus-visible { outline: ${i("focus-width")} solid ${i("focus-ring")}; outline-offset: ${i("hairline")}; }
button.nc-pads-label {
  border: 0;
  background: transparent;
  min-height: ${i("target-min")};
  padding: 0;
  font-family: inherit;
  cursor: pointer;
}
button.nc-pads-label[aria-pressed="true"] { color: ${i("accent")}; }
.nc-pad[data-out="true"] { border-color: ${i("divider")}; border-style: dashed; background: transparent; color: ${i("text-sub")}; }
.nc-pad[data-end="true"] { box-shadow: inset calc(-1 * ${i("focus-width")} * 2) 0 0 ${i("text")}; }
.nc-pad[data-end="true"][aria-pressed="true"][data-accent="true"] {
  box-shadow: inset calc(-1 * ${i("focus-width")} * 2) 0 0 ${i("text")}, inset 0 calc(-1 * ${i("rhythm.accent-mark-size")}) 0 0 ${i("rhythm.accent-mark")};
}
.nc-pads { display: none; }
.nc-pads-head { display: none; }
.nc-pads-label {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  text-align: center;
  font-size: ${i("label-size")};
  font-weight: ${i("label-weight")};
  letter-spacing: ${i("label-tracking")};
  text-transform: uppercase;
  color: ${i("text")};
}
.nc-step-tools {
  display: flex;
  align-items: stretch;
  gap: ${i("module-gap")};
  margin-bottom: ${i("module-gap")};
}
.nc-step-tools > .nc-seg { flex: 1 1 auto; align-self: flex-end; margin-bottom: 0; }
/* No margin (nor the sparkle's): the row gap already sets the dice off the length handle, and 1024 needs the
   width for 18 px cells now that beats are split by beat-gap. */
.nc-row-dice { flex: none; margin-inline: 0; }
.nc-pads-dice svg { width: calc(${i("target-min")} / 3); height: calc(${i("target-min")} / 3); display: block; margin: auto; }
.nc-fill { padding-inline: ${i("module-gap")}; touch-action: none; user-select: none; -webkit-user-select: none; }
/* Clear is a tap, not a hold: phones still scroll over it. */
.nc-clear { touch-action: manipulation; }
.nc-fill[aria-pressed="true"] { background: ${i("text")}; border-color: ${i("text")}; color: ${i("surface-page")}; }
.nc-pads-step, .nc-pads-play, .nc-fill {
  flex: none;
  min-width: ${i("target-min")};
  min-height: ${i("target-min")};
  border: ${i("hairline")} solid ${i("divider")};
  border-radius: ${i("slot-radius")};
  background: ${i("surface-page")};
  color: ${i("text")};
  font-family: ${i("font-ui")};
  font-size: ${i("label-size")};
  font-weight: ${i("title-weight")};
  letter-spacing: ${i("label-tracking")};
  text-transform: uppercase;
  cursor: pointer;
  transition: none;
}
.nc-pads-play { padding-inline: ${i("module-gap")}; }
.nc-pads-play[aria-pressed="true"] { background: ${i("text")}; border-color: ${i("text")}; color: ${i("surface-page")}; }
.nc-pads-step:focus-visible, .nc-pads-play:focus-visible, .nc-fill:focus-visible {
  outline: ${i("focus-width")} solid ${i("focus-ring")};
  outline-offset: ${i("hairline")};
}
/* Fill and Clear are text actions, like the page's Save and Load (Peter, 2026-10-31: the buttons took too much
   height). Fill held reads as pressed: ink with an ink underline. On a coarse pointer an invisible pad keeps each a
   full target (below). */
:is(.nc-step-tools .nc-fill, .nc-fill.nc-clear) {
  min-width: 0;
  min-height: 0;
  align-self: center;
  border: 0;
  border-bottom: ${i("hairline")} solid transparent;
  border-radius: 0;
  background: transparent;
  padding: 0 0 ${i("control-gap")};
  color: ${i("text-sub")};
  font-weight: ${i("control-weight")};
  transition-property: color, border-color;
  transition-duration: ${i("transition-feedback")};
}
:is(.nc-step-tools .nc-fill, .nc-fill.nc-clear):hover,
:is(.nc-step-tools .nc-fill, .nc-fill.nc-clear)[aria-pressed="true"] { background: transparent; color: ${i("text")}; border-bottom-color: ${i("text")}; }
:is(.nc-step-tools .nc-fill, .nc-fill.nc-clear):focus-visible { outline-offset: ${i("control-gap")}; }
/* Two text actions side by side (Fill, Clear) get the page actions' gap. */
.nc-step-tools .nc-fill + .nc-fill { margin-left: ${i("page-action-gap")}; }
.nc-pad {
  position: relative;
  overflow: hidden;
  min-height: calc(${i("target-min")} * 1.25);
  border: ${i("hairline")} solid ${i("text-sub")};
  border-radius: ${i("slot-radius")};
  background: transparent;
  color: ${i("text-sub")};
  font-family: ${i("font-readout")};
  font-size: ${i("readout-size-small")};
  text-align: start;
  vertical-align: top;
  padding: ${i("control-gap")} ${i("module-gap")};
  cursor: pointer;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  transition: none;
}
/* Pads show the selected lane's steps, so they follow the same rules: fill = velocity, accent = the paper mark,
   chance below 100% = dashed outline. */
.nc-pad[aria-pressed="true"] {
  background: ${i("velocity-fill")};
  border-color: ${i("velocity-fill")};
  color: ${i("rhythm.step-cell-ink")};
}
.nc-pad[aria-pressed="true"][data-accent="true"] {
  box-shadow: inset 0 calc(-1 * ${i("rhythm.accent-mark-size")}) 0 0 ${i("rhythm.accent-mark")};
}
.nc-pad[data-playhead="true"] {
  outline: ${i("playhead-width")} solid ${i("rhythm.playhead")};
  outline-offset: ${i("playhead-offset")};
}
.nc-pad[data-dim="true"] { border-style: dashed; background-clip: padding-box; }
.nc-pads[data-silent="true"] .nc-pad { border-color: ${i("divider")}; color: ${i("text-sub")}; }
.nc-pads[data-silent="true"] .nc-pad[aria-pressed="true"] { background: ${i("text-sub")}; border-color: ${i("text-sub")}; color: ${i("surface-page")}; }
.nc-pad:focus-visible {
  outline: ${i("focus-width")} solid ${i("focus-ring")};
  outline-offset: ${i("hairline")};
}
.nc-step:focus-visible {
  outline: ${i("focus-width")} solid ${i("focus-ring")};
  outline-offset: ${i("hairline")};
}
/* A focused step or pad that is also playing keeps the playhead ring (focus comes later at the same specificity and
   would thin it to focus-width; both are the accent). */
.nc-step[data-playhead="true"]:focus-visible, .nc-pad[data-playhead="true"]:focus-visible {
  outline-width: ${i("playhead-width")};
  outline-offset: ${i("playhead-offset")};
}
.nc-ui-fx {
  margin-inline: calc(${i("module-pad")} * -1);
  padding: ${i("stack-card-pad-y")} ${i("module-pad")};
  min-width: 0;
  transition: none;
}
.nc-ui-fx-name {
  margin: 0 0 ${i("module-gap")} 0;
  font-size: ${i("body-size")};
  font-weight: ${i("fx-name-weight")};
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
/* FX card header: the effect's name and its switch on one row of at least a target's height. When the switch is
   off the card dims by colour ([data-nc-dim]). "More" holds the rarely used rows (fx-blocks' <details>). */
.nc-ui-fx-hd {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${i("module-gap")};
  margin-bottom: ${i("module-gap")};
  min-width: 0;
}
.nc-ui-fx-hd > .nc-ui-fx-name { margin: 0 auto 0 0; }
/* A filter curve above the row it draws (Peter, 2026-11-07: "In Sampler, the filter slider belongs UNDER the
   graphic"): its 20 Hz and 20 kHz sit on the canvas's bottom edge, so the next row keeps a gap's distance. */
.nc-ui-fx > .nc-field:has(> .nc-canvas[data-nc-paint="filter"]) + .nc-field { margin-top: ${i("module-gap")}; }
/* Fold (onFold): a −/+ after the switch. Folded, the card keeps its header row only; in a console row from 769 px it
   is a narrow column instead (below). It folds and unfolds at once: no motion. */
.nc-ui-fx-hd > [data-nc-fx-hide] { flex: none; }
/* Like a channel strip's (Peter, 2026-11-01: "the minimize icon should be positioned in the same place as the
   instrument channels"): the fold triangle sits in the card's top-left corner, above the name. */
.nc-ui-fx:has(> .nc-ui-fx-hd > [data-nc-fx-hide]) { position: relative; }
.nc-ui-fx-hd > [data-nc-fx-hide] { position: absolute; top: ${i("control-gap")}; left: ${i("control-gap")}; z-index: 1; }
/* The horizontal-fold toggle (foldToggle): a small solid triangle, about the ×'s size, in text-sub (ink on hover).
   ▶ while open, flipped to ◀ while folded (Peter, 2026-11-24, reversing 2026-10-31); the flip takes motion-press,
   and reduced motion makes it instant. −/+
   (.nc-hide) stays the vertical hide: the triangle means fold sideways. */
.nc-fold-toggle {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  margin: 0;
  padding: ${i("hairline")};
  border: 0;
  background: transparent;
  color: ${i("text-sub")};
  line-height: 1;
  cursor: pointer;
}
.nc-fold-toggle:hover { color: ${i("text")}; }
.nc-fold-toggle:focus-visible { outline: ${i("focus-width")} solid ${i("focus-ring")}; outline-offset: ${i("hairline")}; }
.nc-fold-tri {
  display: block;
  width: calc(${i("control-gap")} * 1.5);
  height: calc(${i("control-gap")} * 2);
  background: currentColor;
  clip-path: polygon(0 0, 100% 50%, 0 100%);
  transition: transform ${i("motion-press")} ${i("motion-press-easing")};
}
.nc-fold-toggle[aria-expanded="false"] .nc-fold-tri,
.nc-ui-fx-fold > .nc-fold-tri { transform: scaleX(-1); }
.nc-ui-fx-fold > .nc-fold-tri { flex: none; color: ${i("text-sub")}; }
.nc-ui-fx-fold:hover > .nc-fold-tri { color: ${i("text")}; }
.nc-ui-fx-fold { display: none; }
/* A folded card's column width: fx-fold-width, or fx-fold-width-slim for a card with foldSlim (the Studio's send
   returns; Peter, 2026-11-01: "make send effect minimized state 50% thinner"). */
.nc-ui-fx { --nc-fx-fold-w: ${i("fx-fold-width")}; }
.nc-ui-fx[data-nc-fold-slim] { --nc-fx-fold-w: ${i("fx-fold-width-slim")}; }
.nc-ui-fx[data-nc-folded] > :not(.nc-ui-fx-hd, .nc-token-probe) { display: none; }
.nc-ui-fx[data-nc-folded] > .nc-ui-fx-hd { margin-bottom: 0; }
.nc-ui-fx-fold {
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: ${i("module-gap")};
  flex: 1 1 auto;
  width: 100%;
  min-height: 0;
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: ${i("text-sub")};
  font: inherit;
  cursor: pointer;
  transition: none;
}
.nc-ui-fx-fold:focus-visible { outline: ${i("focus-width")} solid ${i("focus-ring")}; outline-offset: ${i("control-gap")}; }
/* The on/off word as the switch draws it: off text-sub, on text with the accent hairline. */
.nc-ui-fx-fold-state {
  padding-bottom: ${i("control-gap")};
  border-bottom: ${i("hairline")} solid transparent;
  font-size: ${i("label-size")};
  font-weight: ${i("control-weight")};
  letter-spacing: ${i("label-tracking")};
  text-transform: uppercase;
  line-height: ${i("label-leading")};
}
.nc-ui-fx-fold[data-on="true"] .nc-ui-fx-fold-state { color: ${i("text")}; border-bottom-color: ${i("accent")}; }
/* The name read bottom to top (the Studio's instrument spine). */
.nc-ui-fx-fold-name {
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  font-size: ${i("body-size")};
  font-weight: ${i("fx-name-weight")};
  color: ${i("text")};
  white-space: nowrap;
}
.nc-ui-fx-fold:hover .nc-ui-fx-fold-state { color: ${i("text")}; }
/* The slim column (fx-fold-width-slim): the same parts, the on/off word a step smaller so OFF fits with room. */
.nc-ui-fx[data-nc-fold-slim] .nc-ui-fx-fold-state { font-size: ${i("scale-size")}; letter-spacing: 0; }
.nc-ui-fx-visual { display: block; width: 100%; height: ${i("display-height")}; }
/* Level steps (level-steps.js, Gate's strip): a display like the EQ graph's, a column per step (beats a gap apart,
   swing widening the first of each pair), the level a soft bar, the shape's curve in the accent over it, the playing
   step ringed (the accent while locked to Play, quieter while it runs free). Under it the step numbers and the shape
   tabs. A long press opens the shape picker over the step. */
.nc-lsteps { position: relative; min-width: 0; margin-bottom: ${i("control-gap")}; }
.nc-lsteps-plot {
  position: relative;
  display: flex;
  align-items: stretch;
  gap: ${i("slot-gap")};
  height: ${i("level-steps-height")};
  padding: calc(${i("slot-gap")} * 2);
  background: ${i("eq-graph-bg")};
  border-radius: ${i("slot-radius")};
  box-shadow: inset 0 0 0 ${i("hairline")} ${i("divider")};
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  cursor: ns-resize;
}
.nc-lsteps-plot:focus-visible { outline: ${i("focus-width")} solid ${i("focus-ring")}; outline-offset: ${i("hairline")}; }
.nc-ui-fx[data-nc-max] .nc-lsteps-plot { height: ${i("level-steps-height-max")}; }
.nc-lsteps-step { position: relative; flex: var(--nc-lsteps-grow, 1) 1 0; min-width: 0; border-radius: ${i("slot-radius")}; }
.nc-lsteps-step[data-beat="true"], .nc-lsteps-axis > span[data-beat="true"] { margin-inline-start: calc(${i("beat-gap")} - ${i("slot-gap")}); }
.nc-lsteps-step > svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; overflow: visible; pointer-events: none; }
.nc-lsteps-level { fill: ${i("level-steps-bar")}; }
.nc-lsteps-env { fill: ${i("level-steps-curve")}; }
.nc-lsteps-top { fill: none; stroke: ${i("level-steps-curve")}; stroke-width: ${i("grid-stroke")}; vector-effect: non-scaling-stroke; }
.nc-lsteps-floor { stroke: ${i("divider")}; stroke-width: ${i("grid-stroke")}; vector-effect: non-scaling-stroke; }
.nc-lsteps-step[data-zero="true"] .nc-lsteps-floor { stroke: ${i("text-sub")}; stroke-dasharray: 2 2; }
/* 1/8T with 16 steps: 13-16 don't play. Dashed and empty, as a step grid's out-of-range steps. */
.nc-lsteps-step[data-out="true"] { box-shadow: inset 0 0 0 ${i("hairline")} ${i("divider")}; }
.nc-lsteps-step[data-out="true"] .nc-lsteps-level, .nc-lsteps-step[data-out="true"] .nc-lsteps-env { fill: transparent; }
.nc-lsteps-step[data-out="true"] .nc-lsteps-top { stroke: ${i("divider")}; }
.nc-lsteps-step[data-playhead="true"] { z-index: 1; outline: ${i("playhead-width")} solid ${i("playhead")}; outline-offset: ${i("playhead-offset")}; }
.nc-lsteps-step[data-playhead="true"][data-locked="false"] { outline-color: ${i("level-steps-free")}; outline-width: ${i("hairline")}; }
.nc-lsteps-step[data-focus="true"] { box-shadow: inset 0 calc(${i("playhead-width")} * -1) 0 0 ${i("focus-ring")}; }
.nc-lsteps-plot:not(:focus-visible) .nc-lsteps-step[data-focus="true"] { box-shadow: none; }
.nc-lsteps[data-on="false"] .nc-lsteps-env, .nc-lsteps[data-on="false"] .nc-lsteps-level { fill: ${i("divider")}; }
.nc-lsteps[data-on="false"] .nc-lsteps-top { stroke: ${i("text-sub")}; }
.nc-lsteps-step[data-dragging="true"]::after {
  content: attr(data-level);
  position: absolute;
  left: 50%;
  bottom: 100%;
  transform: translate(-50%, calc(calc(${i("slot-gap")} * 2) * -1));
  padding: calc(${i("slot-gap")} / 2) calc(${i("slot-gap")} * 2);
  border-radius: ${i("slot-radius")};
  background: ${i("accent")};
  color: ${i("on-accent")};
  font-family: ${i("font-readout")};
  font-size: ${i("readout-size-small")};
  white-space: nowrap;
  pointer-events: none;
}
.nc-lsteps-axis {
  display: flex;
  gap: ${i("slot-gap")};
  padding: ${i("slot-gap")} calc(${i("slot-gap")} * 2) 0;
  font-family: ${i("font-readout")};
  font-size: ${i("slot-font-size")};
  line-height: 1;
  color: ${i("text-sub")};
}
.nc-lsteps-axis > span { flex: var(--nc-lsteps-grow, 1) 1 0; min-width: 0; }
.nc-lsteps-shapes { display: flex; border-bottom: ${i("hairline")} solid ${i("divider")}; margin-top: ${i("control-gap")}; min-width: 0; }
.nc-lsteps-shapes[hidden] { display: none; }
.nc-lsteps-shape, .nc-lsteps-pick > button {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${i("slot-gap")};
  border: 0;
  background: transparent;
  color: ${i("text-sub")};
  font-family: ${i("font-ui")};
  font-size: ${i("label-size")};
  cursor: pointer;
  white-space: nowrap;
}
.nc-lsteps-shape { position: relative; flex: 1 1 0; min-width: 0; padding: ${i("slot-gap")} 0 ${i("control-gap")}; }
.nc-lsteps-shape:hover, .nc-lsteps-pick > button:hover { color: ${i("text")}; }
.nc-lsteps-shape[aria-selected="true"] { color: ${i("text")}; }
.nc-lsteps-shape[aria-selected="true"]::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: calc(${i("hairline")} * -1);
  height: ${i("tab-mark")};
  background: ${i("accent")};
}
.nc-lsteps-shape:focus-visible, .nc-lsteps-pick > button:focus-visible { outline: ${i("focus-width")} solid ${i("focus-ring")}; outline-offset: calc(${i("focus-width")} * -1); }
.nc-lsteps-ico { width: calc(${i("label-size")} * 1.8); height: calc(${i("label-size")} * 0.9); overflow: visible; }
.nc-lsteps-ico path { fill: none; stroke: currentColor; stroke-width: ${i("curve-stroke")}; vector-effect: non-scaling-stroke; }
.nc-lsteps-pick {
  position: absolute;
  z-index: 3;
  top: 0;
  left: var(--nc-lsteps-pick-x, 0);
  display: flex;
  align-items: stretch;
  gap: ${i("slot-gap")};
  padding: calc(${i("slot-gap")} * 2);
  background: ${i("surface-page")};
  border-radius: ${i("slot-radius")};
  box-shadow: 0 0 0 ${i("hairline")} ${i("divider")};
}
.nc-lsteps-pick[hidden] { display: none; }
.nc-lsteps-pick-head { align-self: center; padding: 0 calc(${i("slot-gap")} * 2); font-family: ${i("font-readout")}; font-size: ${i("readout-size-small")}; color: ${i("text-sub")}; white-space: nowrap; }
.nc-lsteps-pick > button { padding: calc(${i("slot-gap")} * 2); border-radius: ${i("slot-radius")}; }
.nc-lsteps-pick > button[aria-checked="true"] { color: ${i("on-accent")}; background: ${i("accent")}; }
@media (pointer: coarse) {
  .nc-lsteps-shape, .nc-lsteps-pick > button { min-height: ${i("target-min")}; justify-content: center; }
  .nc-lsteps-pick > button { min-width: ${i("target-min")}; }
}
/* EQ graph (eq-graph.js): a display at the top of an EQ card. A plot a touch off the card's shade, a hairline frame,
   the spectrum and curve canvases filling it, and one dot per band (its own colour) over them, each a 44 px target. */
.nc-eq { position: relative; min-width: 0; margin-bottom: ${i("control-gap")}; }
.nc-eq-plot {
  position: relative;
  height: ${i("eq-graph-height")};
  background: ${i("eq-graph-bg")};
  border-radius: ${i("slot-radius")};
  box-shadow: inset 0 0 0 ${i("hairline")} ${i("divider")};
}
.nc-eq-plot > canvas { position: absolute; inset: 0; display: block; width: 100%; height: 100%; pointer-events: none; }
.nc-eq-node {
  --nc-eq-tone: ${i("eq-curve")};
  position: absolute;
  width: ${i("eq-node-size")};
  height: ${i("eq-node-size")};
  margin: calc(${i("eq-node-size")} / -2) 0 0 calc(${i("eq-node-size")} / -2);
  border-radius: 50%;
  background: var(--nc-eq-tone);
  box-shadow: 0 0 0 ${i("hairline")} ${i("eq-graph-bg")};
  cursor: grab;
  touch-action: none;
  outline: none;
  z-index: 1;
}
.nc-eq-node[data-tone="1"] { --nc-eq-tone: ${i("eq-band-1")}; }
.nc-eq-node[data-tone="2"] { --nc-eq-tone: ${i("eq-band-2")}; }
.nc-eq-node[data-tone="3"] { --nc-eq-tone: ${i("eq-band-3")}; }
.nc-eq-node[data-tone="4"] { --nc-eq-tone: ${i("eq-band-4")}; }
.nc-eq-node[data-tone="5"] { --nc-eq-tone: ${i("eq-band-5")}; }
/* A selected dot's sliders (Peter, 2026-12-06): the selected-row tint, edge to edge into the module padding as a lane
   row's, with a marker in the dot's own colour. Nothing moves: the inset and the padding cancel. */
[data-nc-eq-linked] {
  margin-inline: calc(-1 * ${i("row-inset")});
  padding-inline: ${i("row-inset")};
  background: ${i("accent-tint")};
  box-shadow: inset ${i("marker-width")} 0 0 var(--nc-eq-tone, ${i("accent")});
}
/* The hit area (target-min), and a soft halo in the band's colour while it is hovered, focused or dragged. */
.nc-eq-node::before {
  content: "";
  position: absolute;
  left: 50%;
  top: 50%;
  width: ${i("target-min")};
  height: ${i("target-min")};
  transform: translate(-50%, -50%);
  border-radius: 50%;
}
.nc-eq-node::after {
  content: "";
  position: absolute;
  inset: calc(${i("control-gap")} * -1.5);
  border-radius: 50%;
  background: color-mix(in srgb, var(--nc-eq-tone) 24%, transparent);
  transform: scale(0);
  transition: transform ${i("motion-press")} ${i("motion-press-easing")};
  pointer-events: none;
}
/* With a mouse the hit area is a little wider than the dot, not the touch target: five bands sit close in a card, and
   a 44 px area let a neighbour's dot take the press (Peter, 2026-11-28). The dot in use comes to the front. */
@media (hover: hover) and (pointer: fine) {
  .nc-eq-node::before { width: calc(${i("eq-node-size")} + ${i("control-gap")} * 2); height: calc(${i("eq-node-size")} + ${i("control-gap")} * 2); }
}
.nc-eq-node:hover, .nc-eq-node[data-active="true"], .nc-eq-node[data-drag="true"] { z-index: 2; }
.nc-eq-node:hover::after, .nc-eq-node[data-active="true"]::after { transform: scale(1); }
.nc-eq-node[data-drag="true"] { cursor: grabbing; }
.nc-eq-node:focus-visible { box-shadow: 0 0 0 calc(${i("hairline")} * 2) ${i("eq-graph-bg")}, 0 0 0 calc(${i("hairline")} * 2 + ${i("focus-width")}) ${i("focus-ring")}; }
.nc-eq[data-on="false"] .nc-eq-node { --nc-eq-tone: ${i("text-sub")}; }
/* Not maximized on a touch screen: a display. The dots are markers; a tap on the plot maximizes the card. With a mouse
   (Peter, 2026-11-28) the dots drag in the card too. */
.nc-eq[data-locked] .nc-eq-plot { cursor: zoom-in; }
.nc-eq[data-locked] .nc-eq-node { pointer-events: none; cursor: inherit; }
/* The readout beside the band in use (Peter, 2026-11-28, like FabFilter): the band's name with its dot, then its
   frequency, gain and Q, one per line. */
.nc-eq-tip {
  position: absolute;
  z-index: 2;
  display: flex;
  flex-direction: column;
  padding: ${i("control-gap")} calc(${i("control-gap")} * 1.5);
  border-radius: ${i("slot-radius")};
  background: ${i("eq-graph-bg")};
  box-shadow: inset 0 0 0 ${i("hairline")} ${i("divider")};
  color: ${i("text")};
  font-size: ${i("label-size")};
  font-weight: ${i("label-weight")};
  letter-spacing: ${i("label-tracking")};
  line-height: ${i("label-leading")};
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
  pointer-events: none;
}
.nc-eq-tip[hidden] { display: none; }
.nc-eq-tip-name { display: inline-flex; align-items: center; gap: ${i("control-gap")}; font-weight: 600; }
.nc-eq-tip-name::before { content: ""; width: ${i("control-gap")}; height: ${i("control-gap")}; border-radius: 50%; background: var(--nc-eq-tone, ${i("eq-curve")}); }
.nc-eq-tip[data-tone="1"] { --nc-eq-tone: ${i("eq-band-1")}; }
.nc-eq-tip[data-tone="2"] { --nc-eq-tone: ${i("eq-band-2")}; }
.nc-eq-tip[data-tone="3"] { --nc-eq-tone: ${i("eq-band-3")}; }
.nc-eq-tip[data-tone="4"] { --nc-eq-tone: ${i("eq-band-4")}; }
.nc-eq-tip[data-tone="5"] { --nc-eq-tone: ${i("eq-band-5")}; }
/* Maximize (controls.js setMax): four corner ticks, out to maximize and in to restore, after the switch. */
.nc-fx-max, .nc-fx-close {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  margin: 0;
  padding: ${i("hairline")};
  border: 0;
  background: transparent;
  color: ${i("text-sub")};
  font: inherit;
  line-height: 1;
  cursor: pointer;
}
.nc-fx-max[hidden] { display: none; }
.nc-fx-max:hover, .nc-fx-close:hover { color: ${i("text")}; }
.nc-fx-max:focus-visible, .nc-fx-close:focus-visible { outline: ${i("focus-width")} solid ${i("focus-ring")}; outline-offset: ${i("hairline")}; }
.nc-fx-close { font-size: ${i("title-size")}; padding-inline: ${i("control-gap")}; }
/* Remove (onRemove): a quiet × at the header's end, after maximize, sized like the header's other marks; text-sub,
   ink on hover (the strip's × turns danger: here Undo follows, so it stays calm). Its hit area reaches past the glyph
   to the right and a little up and down, never left over maximize. Not on a folded card (as a minimized strip),
   nor beside the wide panel's own ×. */
.nc-fx-remove {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  margin: 0;
  padding: 0 ${i("hairline")};
  border: 0;
  background: transparent;
  color: ${i("text-sub")};
  font-family: ${i("font-readout")};
  font-size: ${i("body-size")};
  line-height: 1;
  cursor: pointer;
}
.nc-fx-remove::before {
  content: "";
  position: absolute;
  top: 50%;
  left: calc(${i("control-gap")} * -1);
  right: calc(${i("control-gap")} * -1);
  height: max(100%, calc(${i("control-gap")} * 5));
  transform: translateY(-50%);
}
.nc-fx-remove:hover { color: ${i("text")}; }
.nc-fx-remove:focus-visible { outline: ${i("focus-width")} solid ${i("focus-ring")}; outline-offset: ${i("hairline")}; }
.nc-fx-remove[hidden],
.nc-ui-fx[data-nc-folded] > .nc-ui-fx-hd > .nc-fx-remove,
.nc-ui-fx[data-nc-max="over"] > .nc-ui-fx-hd > .nc-fx-remove { display: none; }
.nc-fx-max-icon { position: relative; display: block; width: calc(${i("control-gap")} * 2.5); height: calc(${i("control-gap")} * 2.5); }
.nc-fx-max-icon > i {
  position: absolute;
  width: calc(${i("control-gap")} * 1.1);
  height: calc(${i("control-gap")} * 1.1);
  border: 0 solid currentColor;
  transition: transform ${i("motion-press")} ${i("motion-press-easing")};
}
.nc-fx-max-icon > i:nth-child(1) { left: 0; top: 0; border-left-width: calc(${i("hairline")} * 1.5); border-top-width: calc(${i("hairline")} * 1.5); }
.nc-fx-max-icon > i:nth-child(2) { right: 0; top: 0; border-right-width: calc(${i("hairline")} * 1.5); border-top-width: calc(${i("hairline")} * 1.5); }
.nc-fx-max-icon > i:nth-child(3) { left: 0; bottom: 0; border-left-width: calc(${i("hairline")} * 1.5); border-bottom-width: calc(${i("hairline")} * 1.5); }
.nc-fx-max-icon > i:nth-child(4) { right: 0; bottom: 0; border-right-width: calc(${i("hairline")} * 1.5); border-bottom-width: calc(${i("hairline")} * 1.5); }
.nc-fx-max[aria-pressed="true"] .nc-fx-max-icon > i { transform: rotate(180deg); }
/* Maximized: a taller plot, and the dials in columns under it (row and over). */
.nc-ui-fx[data-nc-max] .nc-eq-plot { height: ${i("eq-graph-height-max")}; }
.nc-ui-fx[data-nc-max="over"],
.nc-module-body[data-nc-layout="console"] .nc-ui-fx[data-nc-max="row"] {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, calc(${i("fx-card-width")} * 0.6)), 1fr));
  column-gap: calc(${i("module-pad")} * 2);
  row-gap: ${i("module-gap")};
  align-content: start;
}
/* Maximized, the dials sit on one line (Peter, 2026-11-01): as many columns as the card has dials (--nc-fx-dials,
   set by controls.js), sharing the width. */
.nc-ui-fx[data-nc-max="over"][style*="--nc-fx-dials"],
.nc-module-body[data-nc-layout="console"] .nc-ui-fx[data-nc-max="row"][style*="--nc-fx-dials"] {
  grid-template-columns: repeat(var(--nc-fx-dials), minmax(0, 1fr));
  column-gap: ${i("module-pad")};
}
.nc-ui-fx[data-nc-max="row"] > :is(.nc-ui-fx-hd, .nc-eq, .nc-ui-more, .nc-ui-fx-fold, .nc-note),
.nc-ui-fx[data-nc-max="over"] > :is(.nc-ui-fx-hd, .nc-eq, .nc-ui-more, .nc-ui-fx-fold, .nc-note) { grid-column: 1 / -1; }
.nc-ui-fx[data-nc-max] > .nc-eq { margin-bottom: ${i("module-gap")}; }
/* Over the modules (an instrument's Hacks column): a panel three module widths wide, in its module, above the rest. */
.nc-module:has(.nc-ui-fx[data-nc-max="over"]) { position: relative; z-index: ${i("eq-panel-layer")}; }
.nc-ui-fx[data-nc-max="over"] {
  position: absolute;
  z-index: ${i("eq-panel-layer")};
  margin: 0;
  box-shadow: 0 0 0 ${i("hairline")} ${i("text-sub")};
}
.nc-fx-ghost { margin-inline: calc(${i("module-pad")} * -1); }
.nc-ui-more > summary {
  display: flex;
  align-items: center;
  padding-block: ${i("control-gap")};
  cursor: pointer;
  font-size: ${i("label-size")};
  font-weight: ${i("label-weight")};
  letter-spacing: ${i("label-tracking")};
  text-transform: uppercase;
  color: ${i("text-sub")};
}
.nc-ui-more > summary:hover { color: ${i("text")}; }
.nc-ui-more > summary:focus-visible { outline: ${i("focus-width")} solid ${i("focus-ring")}; outline-offset: calc(${i("focus-width")} * -1); }
/* Group (group.js): a collapsible run of a module's controls. Its header is the More toggle's look (label style,
   text-sub, hover to text) as a real button: the title with the -/+ mark at the end of its line, and while closed a
   quiet summary on its own line under them, wrapping rather than cut (a narrow column still shows all of it).
   Open or closed at once: no motion. Open, its controls space as the module's own do. */
.nc-group { display: flex; flex-direction: column; gap: ${i("module-pad")}; min-width: 0; }
.nc-group-toggle {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: baseline;
  column-gap: ${i("module-gap")};
  row-gap: ${i("control-gap")};
  width: 100%;
  min-width: 0;
  margin: 0;
  padding: ${i("control-gap")} 0;
  border: 0;
  background: transparent;
  cursor: pointer;
  font-family: ${i("font-ui")};
  font-size: ${i("label-size")};
  font-weight: ${i("label-weight")};
  letter-spacing: ${i("label-tracking")};
  text-transform: uppercase;
  text-align: start;
  color: ${i("text-sub")};
}
.nc-group-toggle:hover { color: ${i("text")}; }
.nc-group-toggle:focus-visible { outline: ${i("focus-width")} solid ${i("focus-ring")}; outline-offset: calc(${i("focus-width")} * -1); }
.nc-group-title { grid-area: 1 / 1; min-width: 0; }
.nc-group-summary {
  grid-area: 2 / 1 / 3 / -1;
  min-width: 0;
  overflow-wrap: anywhere;
  font-family: ${i("font-readout")};
  font-size: ${i("readout-size-small")};
  letter-spacing: normal;
  text-transform: none;
}
.nc-group-mark { grid-area: 1 / 2; font-family: ${i("font-readout")}; }
.nc-group-summary:empty, .nc-group[data-nc-open="true"] .nc-group-summary { display: none; }
.nc-group-body { display: flex; flex-direction: column; gap: ${i("module-pad")}; min-width: 0; }
.nc-group-body[hidden] { display: none; }
/* A phone-only group (collapse: "phone"): flat on tablets and desktops (no header; group and body are display:
   contents, so its controls are the section's own flex items, as before it was grouped); a group on phones, below,
   where data-nc-open (not the hidden attribute, which group.js leaves off it) hides its body while closed. */
.nc-group[data-nc-collapse="phone"], .nc-group[data-nc-collapse="phone"] > .nc-group-body { display: contents; }
.nc-group[data-nc-collapse="phone"] > .nc-group-toggle { display: none; }
/* On/off (ASTRID's ghost On / Off, Peter 2026-10): role="switch", the word alone, no track. Off is text-sub; on is
   text with an accent hairline under it; hover takes the word and the line to text. Both words share one grid cell,
   so the control never changes width when it flips. */
.nc-ui-switch {
  display: inline-flex;
  align-items: baseline;
  flex: none;
  margin: 0;
  padding: 0 0 ${i("control-gap")};
  border: 0;
  border-bottom: ${i("hairline")} solid transparent;
  background: transparent;
  cursor: pointer;
  font: inherit;
  font-size: ${i("label-size")};
  font-weight: ${i("control-weight")};
  letter-spacing: ${i("label-tracking")};
  text-transform: uppercase;
  color: ${i("text-sub")};
  transition-property: color, border-color;
  transition-duration: ${i("transition-feedback")};
}
.nc-ui-switch[aria-checked="true"] { color: ${i("text")}; border-bottom-color: ${i("accent")}; }
.nc-ui-switch:hover { color: ${i("text")}; border-bottom-color: ${i("text")}; }
.nc-ui-switch:focus-visible { outline: ${i("focus-width")} solid ${i("focus-ring")}; outline-offset: ${i("control-gap")}; }
.nc-ui-switch-text { display: inline-grid; }
.nc-ui-switch-text > span { grid-area: 1 / 1; }
/* ON reads bold (Peter, 2026-11-01: "Hack OFF/ON. ON should be bold"). The word is always bold, shown or not, so the
   switch keeps one width whichever word shows. The fold column's on/off word follows. */
.nc-ui-switch [data-nc-on], .nc-ui-fx-fold[data-on="true"] .nc-ui-fx-fold-state { font-weight: var(--nc-ui-font-weight-bold); }
.nc-ui-switch[aria-checked="true"] [data-nc-off], .nc-ui-switch[aria-checked="false"] [data-nc-on] { visibility: hidden; }
/* Touch (ASTRID's coarse-pointer rule): text controls are drawn small and an invisible pad grows each to target-min,
   centred on it. A select cannot carry a pad, so it grows itself. */
@media (pointer: coarse) {
  :is(.nc-hide, .nc-slim, .nc-toggle, .nc-ui-switch, .nc-seg > button, .nc-ui-more > summary, .nc-group-toggle, .nc-page-action, .nc-step-tools .nc-fill, .nc-fill.nc-clear) { position: relative; }
  :is(.nc-hide, .nc-slim, .nc-toggle, .nc-ui-switch, .nc-seg > button, .nc-ui-more > summary, .nc-group-toggle, .nc-page-action, .nc-step-tools .nc-fill, .nc-fill.nc-clear)::before {
    content: "";
    position: absolute;
    left: 50%;
    top: 50%;
    width: max(100%, ${i("target-min")});
    height: max(100%, ${i("target-min")});
    transform: translate(-50%, -50%);
  }
  .nc-toggle { overflow: visible; text-overflow: clip; }
  .nc-select { min-height: ${i("target-min")}; }
}
/* A panel (Rhythm's Parameters, under the grid): a page-coloured area, full bleed to the module's sides and
   bottom, a hairline above, a title and what it edits, and its controls in columns from 1024 px. */
.nc-section[data-nc-panel="true"] {
  flex: 1 0 auto;
  margin-inline: calc(${i("module-pad")} * -1);
  margin-bottom: calc(${i("module-pad")} * -1);
  padding: ${i("module-pad")};
  background: ${i("surface-page")};
  border-top: ${i("hairline")} solid ${i("divider")};
}
.nc-panel-hd {
  display: flex;
  align-items: baseline;
  gap: ${i("module-gap")};
  min-width: 0;
}
.nc-panel-title {
  margin: 0;
  font-size: ${i("title-size")};
  font-weight: ${i("title-weight")};
  letter-spacing: ${i("title-tracking")};
  white-space: nowrap;
}
.nc-panel-subject {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: ${i("font-readout")};
  font-size: ${i("readout-size-small")};
  color: ${i("text-sub")};
}
.nc-section[data-nc-lane="1"] .nc-panel-subject { color: ${i("rhythm.lane-1")}; }
.nc-section[data-nc-lane="2"] .nc-panel-subject { color: ${i("rhythm.lane-2")}; }
.nc-section[data-nc-lane="3"] .nc-panel-subject { color: ${i("rhythm.lane-3")}; }
.nc-section[data-nc-lane="4"] .nc-panel-subject { color: ${i("rhythm.lane-4")}; }
.nc-panel-body {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${i("module-pad")};
  min-width: 0;
}
.nc-canvas {
  width: 100%;
  height: ${i("display-height")};
  display: block;
  background: transparent;
}
.nc-note {
  /* The containing block for its absolute token probe, so overflow: hidden clips the probe after a long note. */
  position: relative;
  margin: 0;
  min-width: 0;
  color: ${i("text-sub")};
  font-family: ${i("font-readout")};
  font-size: ${i("readout-size-small")};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.nc-note[data-nc-tone="danger"] { color: ${i("danger")}; }
.nc-knob {
  width: ${i("knob-size")};
  height: ${i("knob-size")};
  flex: none;
  border-radius: 50%;
  border: ${i("hairline")} solid ${i("divider")};
  background: ${i("surface-page")};
  position: relative;
  padding: 0;
  touch-action: none;
  cursor: pointer;
  transition: none;
}
.nc-knob-mark {
  position: absolute;
  left: 50%;
  top: ${i("control-gap")};
  width: ${i("hairline")};
  height: ${i("control-gap")};
  background: ${i("text")};
  transform-origin: center ${i("module-gap")};
  transform: rotate(calc(var(--knob-turn, 0) * 1deg));
  transition: none;
}
.nc-knob:focus-visible {
  outline: ${i("focus-width")} solid ${i("focus-ring")};
  outline-offset: ${i("hairline")};
}
/* Tabs stay on one line (no height jump); a tab that does not fit gives way with an ellipsis, and its full text stays
   its accessible name. */
.nc-choice-row {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: ${i("control-gap")} ${i("header-gap")};
  min-width: 0;
}
.nc-choice {
  flex: 0 1 auto;
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  border: 0;
  border-bottom: ${i("hairline")} solid transparent;
  background: transparent;
  color: ${i("text-sub")};
  font-family: ${i("font-readout")};
  font-size: ${i("readout-size-small")};
  padding: ${i("control-gap")} 0;
  cursor: pointer;
  transition: none;
}
/* On touch a tab cut to an ellipsis is still a full target: never narrower or shorter than target-min. */
@media (pointer: coarse) {
  .nc-choice { min-width: ${i("target-min")}; min-height: ${i("target-min")}; }
  /* Tabs that cannot shrink below target-min scroll within their row (no visible scrollbar), never the page. */
  .nc-choice-row { overflow-x: auto; scrollbar-width: none; }
  .nc-choice-row::-webkit-scrollbar { display: none; }
}
/* A captioned row (Gate's Rate in a narrow FX card): the label, then the tabs packed close so short ones never cut. */
.nc-choice-caption { flex: 0 0 auto; margin-inline-end: auto; }
.nc-choice-row[data-nc-caption] { gap: ${i("control-gap")}; margin-bottom: ${i("control-gap")}; }
.nc-choice-row[data-nc-caption] > .nc-choice { flex: 0 0 auto; overflow: visible; }
.nc-choice[aria-selected="true"] {
  color: ${i("text")};
  border-bottom-color: ${i("accent")};
}
.nc-choice:focus-visible {
  outline: ${i("focus-width")} solid ${i("focus-ring")};
  outline-offset: ${i("hairline")};
}
/* Pad grid (NYX): pads as the way in. Empty pads are shaded and say Load; filled pads carry a lane-coloured bar and
   a mini waveform; the selected pad is outlined in the accent. */
.nc-padgrid { position: relative; }
.nc-padgrid-pads { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: ${i("control-gap")}; }
.nc-padgrid-pads[data-nc-columns="4"] { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.nc-padgrid-pad {
  position: relative;
  display: grid;
  grid-template-rows: auto 1fr;
  align-content: start;
  min-width: 0;
  min-height: calc(${i("target-min")} * 1.5);
  padding: ${i("control-gap")} ${i("control-gap")} ${i("control-gap")} calc(${i("control-gap")} * 2);
  border: ${i("hairline")} solid ${i("text-sub")};
  border-radius: ${i("slot-radius")};
  background: transparent;
  color: ${i("text")};
  font-family: ${i("font-ui")};
  font-size: ${i("label-size")};
  text-align: left;
  cursor: pointer;
  -webkit-touch-callout: none;
  user-select: none;
  touch-action: manipulation;
}
.nc-padgrid-pad-bar {
  position: absolute;
  inset-block: ${i("control-gap")};
  inset-inline-start: ${i("hairline")};
  width: ${i("focus-width")};
  background: currentColor;
}
.nc-padgrid-pad-name { justify-self: start; align-self: flex-start; max-width: 100%; font-weight: ${i("control-weight")}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.nc-padgrid-pad-hint { display: none; color: ${i("text-sub")}; font-size: ${i("readout-size-small")}; }
.nc-padgrid-pad-badge {
  position: absolute;
  inset-block-start: ${i("control-gap")};
  inset-inline-end: ${i("control-gap")};
  color: ${i("text-sub")};
  font-family: ${i("font-readout")};
  font-size: ${i("readout-size-small")};
  line-height: 1;
}
.nc-padgrid-pad-badge:empty { display: none; }
.nc-padgrid-pad-wave { width: 100%; height: ${i("slider-pitch")}; align-self: end; }
.nc-padgrid-pad-wave path { fill: currentColor; fill-opacity: 0.35; stroke: currentColor; stroke-width: 0.6; vector-effect: non-scaling-stroke; }
.nc-padgrid-pad[data-nc-lane="1"] :is(.nc-padgrid-pad-bar, .nc-padgrid-pad-wave) { color: ${i("rhythm.lane-1")}; }
.nc-padgrid-pad[data-nc-lane="2"] :is(.nc-padgrid-pad-bar, .nc-padgrid-pad-wave) { color: ${i("rhythm.lane-2")}; }
.nc-padgrid-pad[data-nc-lane="3"] :is(.nc-padgrid-pad-bar, .nc-padgrid-pad-wave) { color: ${i("rhythm.lane-3")}; }
.nc-padgrid-pad[data-nc-lane="4"] :is(.nc-padgrid-pad-bar, .nc-padgrid-pad-wave) { color: ${i("rhythm.lane-4")}; }
.nc-padgrid-pad[data-empty="true"] {
  align-content: center;
  justify-items: center;
  text-align: center;
  padding-inline-start: ${i("control-gap")};
  border-color: ${i("divider")};
  background: ${i("divider")};
  color: ${i("text-sub")};
}
.nc-padgrid-pad[data-empty="true"] .nc-padgrid-pad-name { font-weight: inherit; font-size: ${i("body-size")}; }
.nc-padgrid-pad[data-empty="true"] .nc-padgrid-pad-hint { display: block; }
.nc-padgrid-pad[data-hint="true"] .nc-padgrid-pad-hint { display: block; justify-self: start; max-width: 100%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.nc-padgrid-pad[data-empty="true"] :is(.nc-padgrid-pad-bar, .nc-padgrid-pad-wave) { display: none; }
.nc-padgrid-pad:hover { border-color: ${i("text")}; }
.nc-padgrid-pad[data-selected="true"] { border-color: ${i("accent")}; box-shadow: inset 0 0 0 ${i("hairline")} ${i("accent")}; }
.nc-padgrid-rename {
  position: absolute;
  z-index: 3;
  min-height: ${i("target-min")};
  padding: 0 ${i("control-gap")};
  border: ${i("hairline")} solid ${i("accent")};
  border-radius: ${i("slot-radius")};
  background: ${i("surface-page")};
  color: ${i("text")};
  font-family: ${i("font-ui")};
  font-size: ${i("label-size")};
  font-weight: ${i("control-weight")};
}
.nc-padgrid-rename:focus-visible { outline: ${i("focus-width")} solid ${i("focus-ring")}; outline-offset: ${i("hairline")}; }
.nc-padgrid-pad[data-dragging="true"] { border-style: dashed; color: ${i("text-sub")}; }
.nc-padgrid-pad[data-drop="true"] { border-style: dashed; border-color: ${i("accent")}; }
.nc-padgrid-pad[data-playing="true"] .nc-padgrid-pad-wave path { fill-opacity: 0.7; }
.nc-padgrid-pad:focus-visible { outline: ${i("focus-width")} solid ${i("focus-ring")}; outline-offset: ${i("hairline")}; }
.nc-slot-row { position: relative; }
.nc-slot-menu {
  position: absolute;
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: ${i("control-gap")};
  min-width: ${i("name-width")};
  padding: ${i("control-gap")};
  background: ${i("surface-page")};
  border: ${i("hairline")} solid ${i("divider")};
  color: ${i("text")};
}
.nc-menu-btn {
  display: flex;
  align-items: center;
  min-height: ${i("target-min")};
  border: 0;
  background: transparent;
  color: ${i("text")};
  font-family: ${i("font-readout")};
  font-size: ${i("readout-size-small")};
  text-align: left;
  padding: 0;
  cursor: pointer;
  transition: none;
}
/* 44 px on every pointer (desktop too): a touch band drawn at the 20 px slider pitch; the extra height overlaps the
   gaps, not the rows. */
.nc-field[data-nc-slider] .nc-range {
  height: ${i("target-min")};
  margin-block: calc((${i("slider-pitch")} - ${i("target-min")}) / 2);
}
/* M and S on touch: each a full target-min box (the button paints smaller inside), touching, never overlapping.
   Only on a coarse pointer: on every pointer it made each lane target-min tall on desktop (Rhythm #40). */
@media (pointer: coarse) {
  .nc-ms-wrap { flex-basis: ${i("target-min")}; height: ${i("target-min")}; }
  .nc-ms-wrap + .nc-ms-wrap { margin-inline-start: calc(${i("module-gap")} * -1); }
  /* The ×'s touch target: target-min tall, out to the card's padding on the right; never over maximize. */
  .nc-fx-remove::before { height: max(100%, ${i("target-min")}); right: calc(${i("control-gap")} * -3); }
  .nc-fold-toggle::before {
    content: "";
    position: absolute;
    left: 50%;
    top: 50%;
    width: max(100%, ${i("target-min")});
    height: max(100%, ${i("target-min")});
    transform: translate(-50%, -50%);
  }
  .nc-ms {
    inset: calc((${i("target-min")} - ${i("slider-pitch")}) / 2);
    width: auto;
    height: auto;
  }
}
.nc-slot-scrim {
  position: fixed;
  inset: 0;
  z-index: 2;
  background: transparent;
  touch-action: none;
}
.nc-menu-btn:focus-visible {
  outline: ${i("focus-width")} solid ${i("focus-ring")};
  outline-offset: ${i("hairline")};
}
/* A hit pad grows a control that cannot grow its look to target-min, on every pointer. */
.nc-hit {
  display: block;
  position: absolute;
  pointer-events: auto;
  left: 50%;
  top: 50%;
  width: ${i("target-min")};
  height: ${i("target-min")};
  transform: translate(-50%, -50%);
}
@media (pointer: coarse) {
  .nc-hit { width: ${i("target-min-coarse")}; height: ${i("target-min-coarse")}; }
}
/* nc-ui step editor (openStepEditor): long-press a step for velocity and chance. Sits under the step;
   a bottom sheet at phone widths. Rows are 44 px so the sliders are thumb-sized. */
.nc-step-editor {
  position: fixed;
  z-index: 4;
  display: flex;
  flex-direction: column;
  gap: ${i("module-gap")};
  width: calc(${i("name-width")} * 6);
  max-width: calc(100vw - 2 * ${i("module-gap")});
  padding: ${i("module-gap")};
  background: ${i("surface-page")};
  border: ${i("hairline")} solid ${i("divider")};
  color: ${i("text")};
}
/* The step being edited: a dark ring (as Bass marks its selected pad), full strength, fill unchanged. */
.nc-pad[data-editing="true"], .nc-step-wrap[data-editing="true"] .nc-step {
  outline: ${i("focus-width")} solid ${i("text")};
  outline-offset: ${i("hairline")};
}
.nc-step-editor-scrim[data-placement="sheet"] { z-index: 4; background: ${i("dialog-scrim")}; }
.nc-step-editor[data-placement="sheet"] { z-index: 5; }
.nc-step-editor-head { display: flex; align-items: center; justify-content: space-between; gap: ${i("module-gap")}; }
.nc-step-editor-row {
  display: flex;
  align-items: center;
  gap: ${i("module-gap")};
  min-height: ${i("target-min")};
}
.nc-step-editor-row .nc-label { flex: none; min-width: ${i("name-width")}; }
.nc-step-editor-row .nc-range { flex: 1 1 0; min-width: 0; height: ${i("target-min")}; }
.nc-step-editor-row .nc-readout { flex: none; min-width: ${i("name-width")}; text-align: right; }
.nc-step-editor-done {
  min-width: ${i("target-min")};
  min-height: ${i("target-min")};
  border: 0;
  background: none;
  color: ${i("text")};
  font-family: ${i("font-ui")};
  font-size: ${i("label-size")};
  font-weight: ${i("title-weight")};
  letter-spacing: ${i("label-tracking")};
  text-transform: uppercase;
  cursor: pointer;
  transition: none;
}
.nc-step-editor-done:focus-visible { outline: ${i("focus-width")} solid ${i("focus-ring")}; outline-offset: ${i("hairline")}; }
.nc-step-editor[data-placement="sheet"] {
  left: 0;
  right: 0;
  bottom: 0;
  width: auto;
  max-width: none;
  padding-bottom: calc(${i("module-gap")} + env(safe-area-inset-bottom));
  border-width: ${i("hairline")} 0 0;
}
/* nc-ui toast (createToast): ASTRID's small dark chip with an uppercase, letter-spaced action.
   Opacity only: in with motion-fade, out with motion-fade-out. Only the chip takes taps. */
.nc-ui-toast {
  position: fixed;
  left: 50%;
  transform: translateX(-50%);
  z-index: 5;
  display: flex;
  align-items: center;
  gap: ${i("toast-gap")};
  max-width: calc(100vw - 2 * ${i("toast-offset")});
  min-height: ${i("toast-target")};
  padding: 0 0 0 ${i("toast-pad-x")};
  border-radius: ${i("toast-radius")};
  background: ${i("toast-bg")};
  color: ${i("toast-text")};
  font-family: ${i("font-ui")};
  font-size: ${i("toast-font-size")};
  line-height: ${i("label-leading")};
  white-space: nowrap;
  pointer-events: auto;
  opacity: 0;
  transition: opacity ${i("motion-fade")} ${i("motion-fade-easing")};
}
.nc-ui-toast[data-placement="bottom"] { bottom: calc(${i("toast-offset")} + env(safe-area-inset-bottom)); }
.nc-ui-toast[data-placement="top"] { top: calc(${i("toast-offset")} + env(safe-area-inset-top)); }
/* In the Studio (html[data-nc-hosted]) the frame is as tall as its page: toasts and sheets keep to the part you can
   see, which the Studio writes as --nc-host-top / --nc-host-bottom. */
html[data-nc-hosted] .nc-ui-toast[data-placement="bottom"] { bottom: calc(var(--nc-host-bottom, 0px) + ${i("toast-offset")}); }
html[data-nc-hosted] .nc-ui-toast[data-placement="top"] { top: calc(var(--nc-host-top, 0px) + ${i("toast-offset")}); }
html[data-nc-hosted] .nc-step-editor[data-placement="sheet"] { bottom: var(--nc-host-bottom, 0px); }
.nc-ui-toast[data-placement="anchor"] { position: absolute; transform: none; }
.nc-ui-toast[data-state="open"] { opacity: 1; }
.nc-ui-toast[data-state="closing"] {
  opacity: 0;
  pointer-events: none;
  transition: opacity ${i("motion-fade-out")} ${i("motion-fade-out-easing")};
}
/* nc-ui help (installHelpTips): a label's description, shown when the pointer rests on it. The toast's dark slab,
   smaller and wrapping; it never takes the pointer, so it can't block the control under it. No motion. */
/* No help cursor: the "?" over every control was annoying and distracting (Peter, 2026-12-05). Each element keeps its
   own cursor; the dotted underline on hover says there is help, and the words come after the pointer rests. Apps built
   with an older kit still carry the help cursor in their fallback layer: this rule (unlayered in the live sheet, no
   specificity, so any control's own cursor still wins) puts the plain arrow back over them. */
:where([data-nc-help]:not(a, button, input, select, textarea, [role="button"], [role="slider"], [contenteditable])) {
  cursor: default;
}
:where(input[data-nc-help], textarea[data-nc-help]) {
  cursor: auto;
}
[data-nc-help]:hover { text-decoration: underline dotted; text-underline-offset: 0.2em; }
/* The EQ graph carries help text on its plot and every dot, and the "?" above read as "not something to drag" (Peter,
   2026-12-04). The dots show a hand (closed while dragged), the plot the plain arrow; the help still shows on hover. A
   locked graph keeps its zoom-in plot and inert dots. */
.nc-eq[data-nc-help]:not([data-locked]) .nc-eq-plot { cursor: default; }
.nc-eq-node[data-nc-help] { cursor: grab; }
.nc-eq-node[data-nc-help][data-drag="true"] { cursor: grabbing; }
.nc-eq[data-locked] .nc-eq-node[data-nc-help] { cursor: inherit; }
.nc-ui-help {
  position: fixed;
  z-index: 6;
  max-width: 34ch;
  padding: calc(${i("toast-pad-x")} / 2) calc(${i("toast-pad-x")} * 0.75);
  border-radius: ${i("toast-radius")};
  background: ${i("toast-bg")};
  color: ${i("toast-text")};
  font-family: ${i("font-ui")};
  font-size: ${i("toast-font-size")};
  font-weight: normal;
  line-height: 1.4;
  letter-spacing: normal;
  text-transform: none;
  text-align: left;
  white-space: normal;
  pointer-events: none;
}
.nc-ui-help[hidden] { display: none; }
/* A slider row's input reaches up over its label (the target-min hit band), so with a mouse most of the label was the
   slider's and its description never opened (found in LUCY). With a fine pointer a described label sits above the
   band; touch keeps the full band and has no hover. Nothing moves. */
@media (hover: hover) and (pointer: fine) {
  .nc-field[data-nc-slider] > .nc-label[data-nc-help] { position: relative; z-index: 1; }
}
.nc-ui-toast-message { overflow: hidden; text-overflow: ellipsis; }
.nc-ui-toast-action {
  min-width: ${i("toast-target")};
  min-height: ${i("toast-target")};
  padding: 0 ${i("toast-pad-x")};
  border: 0;
  background: none;
  color: ${i("toast-action")};
  font: inherit;
  font-weight: ${i("title-weight")};
  letter-spacing: ${i("label-tracking")};
  text-transform: uppercase;
  cursor: pointer;
  transition: none;
}
.nc-ui-toast-action:focus-visible {
  outline: ${i("focus-width")} solid ${i("toast-action")};
  outline-offset: calc(-2 * ${i("focus-width")});
}
.nc-ui-toast-live {
  position: absolute;
  width: ${i("hairline")};
  height: ${i("hairline")};
  overflow: hidden;
  clip-path: inset(50%);
  pointer-events: none;
  white-space: nowrap;
}
/* Console (the Studio's Mix): channel strips, the FX cards, then the master strip, on one row. The body bleeds to the
   module's sides and bottom so each area is a shade block: strips on the module, the FX cards one adjacent shade
   darker each, and the master darkest (stack-1), so the row reads as the signal path ending on the right. */
.nc-module-body[data-nc-layout="console"] {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto auto auto;
  grid-template-areas: "strips fx meters master";
  align-items: stretch;
  gap: 0;
  margin-inline: calc(${i("module-pad")} * -1);
  margin-bottom: calc(${i("module-pad")} * -1);
  border-top: ${i("hairline")} solid ${i("divider")};
}
.nc-module-body[data-nc-layout="console"] > .nc-section { gap: 0; padding-top: ${i("stack-card-pad-y")}; }
.nc-module-body[data-nc-layout="console"] > [data-nc-area="strips"] {
  grid-area: strips;
  flex-direction: row;
  align-items: flex-start;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scrollbar-width: thin;
  padding-inline: ${i("module-pad")} ${i("control-gap")};
  /* The strips run the full height (their own padding): no band above or below them. */
  padding-block: 0;
  /* The channel strips sit on the master's shade (Peter, 2026-10-30): the lightest step of the stack. */
  background: ${i("module-bg-stack-1")};
  ${U("text-sub")}: ${i("module-sub-stack-1")};
  ${U("divider")}: ${i("module-div-stack-1")};
  ${U("slider-track")}: ${i("module-div-stack-1")};
}
/* The fx area is as wide as the cards it shows (Peter, 2026-11-01: "Weird empty slot next to Master slider"): one
   column per shown card, none held empty, so the master sits right after the last card and the strips area (the
   flexible column) takes the rest. A paged area keeps three cards' width (below). */
.nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"] {
  grid-area: fx;
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: ${i("fx-card-width")};
  align-items: stretch;
  padding-top: 0;
}
/* An optional meters section (the Studio's VU meters): after the FX cards, just left of the master, on the master's
   shade with a hairline between them. Without one the column is empty. */
.nc-module-body[data-nc-layout="console"] > [data-nc-area="meters"] {
  grid-area: meters;
  padding: ${i("stack-card-pad-y")} ${i("module-pad")} ${i("module-pad")};
  border-inline-end: ${i("hairline")} solid ${i("module-div-stack-1")};
  background: ${i("module-bg-stack-1")};
  ${U("text-sub")}: ${i("module-sub-stack-1")};
  ${U("divider")}: ${i("module-div-stack-1")};
  ${U("slider-track")}: ${i("module-div-stack-1")};
}
.nc-module-body[data-nc-layout="console"] > [data-nc-area="master"] {
  grid-area: master;
  align-items: center;
  padding-inline: ${i("control-gap")} ${i("module-pad")};
  padding-bottom: ${i("module-pad")};
  background: ${i("module-bg-stack-1")};
  ${U("text-sub")}: ${i("module-sub-stack-1")};
  ${U("divider")}: ${i("module-div-stack-1")};
  ${U("slider-track")}: ${i("module-div-stack-1")};
}
.nc-module-body[data-nc-layout="console"] .nc-ui-fx {
  margin: 0;
  padding: ${i("stack-card-pad-y")} ${i("module-pad")} ${i("module-pad")};
  ${U("text-sub")}: inherit;
  ${U("divider")}: inherit;
  ${U("slider-track")}: inherit;
}
.nc-module-body[data-nc-layout="console"] .nc-ui-fx[data-nc-depth="1"] { --nc-fx-card-bg: ${i("module-bg-adjacent-2")}; background: var(--nc-fx-card-bg); }
.nc-module-body[data-nc-layout="console"] .nc-ui-fx[data-nc-depth="2"] { --nc-fx-card-bg: ${i("module-bg-adjacent-3")}; background: var(--nc-fx-card-bg); }
.nc-module-body[data-nc-layout="console"] .nc-ui-fx[data-nc-depth="3"] { --nc-fx-card-bg: ${i("module-bg-adjacent-4")}; background: var(--nc-fx-card-bg); }
/* In the console a card is a column: a select row gets the same space under it as a slider row. */
.nc-module-body[data-nc-layout="console"] .nc-ui-fx { display: flex; flex-direction: column; gap: ${i("module-gap")}; }
.nc-module-body[data-nc-layout="console"] .nc-ui-fx > .nc-field:not([data-nc-slider]) { padding-bottom: ${i("module-gap")}; }
/* More's rows keep the same leading as the card's own (Peter, 2026-12-11: "the MORE section ... is way too tightly
   designed. Put more vertical space between all the adjusters and dropdown"): a gap under its label and between every
   row, and a dropdown keeps the gap under it, as above. */
.nc-module-body[data-nc-layout="console"] .nc-ui-fx > .nc-ui-more > :not(summary) { margin-top: ${i("module-gap")}; }
.nc-module-body[data-nc-layout="console"] .nc-ui-fx > .nc-ui-more > .nc-field:not([data-nc-slider]) { padding-bottom: ${i("module-gap")}; }
/* Folded cards in a console row (769 px up): a narrow column, the whole column one button. Once any card is folded the
   fx area is a row of its cards' own widths, so the strips get the room back. */
@media (min-width: 769px) {
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"]:has(> .nc-ui-fx[data-nc-folded]) {
    display: flex;
    flex-direction: row;
    align-items: stretch;
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"]:has(> .nc-ui-fx[data-nc-folded]) > .nc-ui-fx { flex: none; width: ${i("fx-card-width")}; }
  /* :has() counts its argument, so the folded card repeats it to win over the open cards' width. */
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"]:has(> .nc-ui-fx[data-nc-folded]) > .nc-ui-fx[data-nc-folded] {
    width: var(--nc-fx-fold-w);
    padding-inline: 0;
  }
  .nc-module-body[data-nc-layout="console"] .nc-ui-fx[data-nc-folded] > .nc-ui-fx-hd { display: none; }
  .nc-module-body[data-nc-layout="console"] .nc-ui-fx[data-nc-folded] > .nc-ui-fx-fold { display: flex; }
}
/* A maximized card in a console row takes three cards' width (the whole fx row), folded neighbours or not. */
@media (min-width: 769px) {
  /* Its neighbours (Peter, 2026-11-01: "don't wrap the other inserts below, minimize them horizontally") show as
     folded columns beside it for as long as it is maximized; a click on one restores the card (controls.js). Their
     own fold state is untouched. */
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"]:has(> .nc-ui-fx[data-nc-max="row"]) {
    display: flex;
    flex-direction: row;
    align-items: stretch;
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"]:has(> .nc-ui-fx[data-nc-max="row"]) > .nc-ui-fx:not([data-nc-max]):has(> .nc-ui-fx-fold) {
    flex: none;
    width: var(--nc-fx-fold-w);
    padding-inline: 0;
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"]:has(> .nc-ui-fx[data-nc-max="row"]) > .nc-ui-fx:not([data-nc-max]):has(> .nc-ui-fx-fold) > :not(.nc-ui-fx-fold, .nc-token-probe) { display: none; }
  /* !important: the fold button is [hidden] while its card is open, and .nc [hidden] is display: none !important. */
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"]:has(> .nc-ui-fx[data-nc-max="row"]) > .nc-ui-fx:not([data-nc-max]) > .nc-ui-fx-fold { display: flex !important; }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"] > .nc-ui-fx[data-nc-max="row"][data-nc-max="row"][data-nc-max="row"] {
    flex: none;
    width: calc(${i("fx-card-width")} * 3);
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"] > .nc-ui-fx[data-nc-max="row"] { grid-column: span 3; }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"]:has(> .nc-ui-fx[data-nc-folded]) > .nc-ui-fx[data-nc-max="row"][data-nc-max="row"] {
    width: calc(${i("fx-card-width")} * 3);
  }
}
/* An FX card never makes the console taller (Peter, 2026-11-01: "don't make the vertical version higher. Pin the
   graphic at the top and scroll the freq controls behind it"). From 1024 px, where the fx area shares the strips'
   row, the area takes the row's height (the strips, the master and the meters set it) and adds none of its own; a
   card taller than that keeps its header (and an EQ graph under it) pinned at its top while the rest of its controls
   scroll under them, with a soft shade at the foot while there is more below. Focus scrolls a control clear of the
   pinned part (--nc-fx-pin-h, controls.js). A maximized card's row is unchanged (it has its one-line dial row);
   tablets and phones, where the fx cards have their own row, are unchanged. */
@media (min-width: 1024px) {
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"]:not(:has(> .nc-ui-fx[data-nc-max="row"])) {
    height: 0;
    min-height: 100%;
    grid-auto-rows: minmax(0, 1fr);
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"]:not(:has(> .nc-ui-fx[data-nc-max="row"])) > .nc-ui-fx:not([data-nc-folded]) {
    min-height: 0;
    /* The pinned header carries the top padding: a sticky box sticks inside the scroller's padding. */
    padding-top: 0;
    overflow-x: hidden;
    overflow-y: auto;
    overscroll-behavior-y: contain;
    scrollbar-width: thin;
    scroll-padding-top: var(--nc-fx-pin-h, ${i("module-gap")});
    /* The foot shade (scroll) shows while there is more below; the card's own colour at the end of its content (local)
       covers it once scrolled to the end, or when nothing overflows. */
    background-image:
      linear-gradient(transparent, var(--nc-fx-card-bg) 70%),
      linear-gradient(transparent, ${i("divider")});
    background-position: bottom, bottom;
    background-size: 100% calc(${i("module-gap")} * 3), 100% ${i("module-gap")};
    background-repeat: no-repeat;
    background-attachment: local, scroll;
  }
  /* The pinned header (or bare name) holds the card's top padding, so nothing scrolls by above it; its fold triangle
     keeps its corner (the header is its containing block now, edge to edge). */
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"]:not(:has(> .nc-ui-fx[data-nc-max="row"])) > .nc-ui-fx:not([data-nc-folded]) > :is(.nc-ui-fx-hd, .nc-ui-fx-name) {
    position: sticky;
    top: 0;
    z-index: 2;
    margin: 0 calc(${i("module-pad")} * -1) calc(${i("module-gap")} * -1);
    padding: ${i("stack-card-pad-y")} ${i("module-pad")} calc(${i("module-gap")} * 2);
    background-color: var(--nc-fx-card-bg);
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"]:not(:has(> .nc-ui-fx[data-nc-max="row"])) > .nc-ui-fx:not([data-nc-folded]) > .nc-eq {
    position: sticky;
    top: var(--nc-fx-hd-h, 0);
    z-index: 1;
    margin-bottom: 0;
    padding-bottom: ${i("control-gap")};
    background-color: var(--nc-fx-card-bg);
    /* The card's colour out to its edges beside the graph (no spread: nothing below it is covered). */
    box-shadow: calc(${i("module-pad")} * -1) 0 0 var(--nc-fx-card-bg), ${i("module-pad")} 0 0 var(--nc-fx-card-bg);
  }
}
/* Pages (define-module.js, a section's pageSize; Peter, 2026-11-01: "don't push to a second row, create a second
   'page' ... Needs to be obvious though"). From 769 px a paged fx area shows one page of cards in its row, never a
   second row, under a slim bar: ‹ at its left end, "1 / 3" in the middle, › at its right end. The cards of the other
   pages stay laid out but unseen, at their own width and taking no room (a negative margin as wide as the card), so
   the row is as tall as the tallest card of any page and turning a page never changes the Mix's height. Phones (up
   to 768 px) stack every card as before: no bar. */
.nc-fx-pager { display: none; }
@media (min-width: 769px) {
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"][data-nc-paged] {
    position: relative;
    display: flex;
    flex-direction: row;
    align-items: stretch;
    padding-top: ${i("target-min")};
  }
  /* No card folded on this page: three cards' width, a part-filled last page too, so the strips never shift. */
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"][data-nc-paged]:not(:has(> .nc-ui-fx[data-nc-folded]:not([data-nc-off-page]))) {
    min-width: calc(${i("fx-card-width")} * 3);
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"][data-nc-paged] > .nc-ui-fx { flex: none; width: ${i("fx-card-width")}; }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"][data-nc-paged] > .nc-ui-fx[data-nc-off-page][data-nc-off-page][data-nc-off-page] {
    order: -1;
    flex: none;
    width: ${i("fx-card-width")};
    margin-inline-end: calc(${i("fx-card-width")} * -1);
    visibility: hidden;
    pointer-events: none;
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"][data-nc-paged] > .nc-ui-fx[data-nc-off-page][data-nc-off-page][data-nc-off-page][data-nc-folded] {
    width: var(--nc-fx-fold-w);
    margin-inline-end: calc(var(--nc-fx-fold-w) * -1);
    padding-inline: 0;
  }
  /* A maximized card takes its page (its page-mates as fold columns beside it): the other pages stay out of it. */
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"][data-nc-paged]:has(> .nc-ui-fx[data-nc-max="row"]) > .nc-ui-fx[data-nc-off-page] { display: none; }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"][data-nc-paged] > .nc-fx-pager {
    position: absolute;
    inset: 0 0 auto 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: ${i("module-gap")};
    height: ${i("target-min")};
  }
}
/* A chevron button: a full target, a square outline like Moves' buttons, the chevron in ink so it reads at a glance.
   At an end it stays focusable (aria-disabled) and dims by colour. */
.nc-fx-page-btn {
  display: grid;
  place-items: center;
  flex: none;
  width: ${i("target-min")};
  height: ${i("target-min")};
  margin: 0;
  padding: 0;
  border: ${i("hairline")} solid ${i("text-sub")};
  border-radius: ${i("slot-radius")};
  background: transparent;
  color: ${i("text")};
  cursor: pointer;
}
.nc-fx-page-btn:hover:not([aria-disabled="true"]) { border-color: ${i("text")}; }
.nc-fx-page-btn:focus-visible { outline: ${i("focus-width")} solid ${i("focus-ring")}; outline-offset: ${i("hairline")}; }
.nc-fx-page-btn[aria-disabled="true"] { color: ${i("divider")}; border-color: ${i("divider")}; cursor: default; }
.nc-fx-page-icon {
  display: block;
  width: calc(${i("control-gap")} * 2.5);
  height: calc(${i("control-gap")} * 2.5);
  border-style: solid;
  border-color: currentColor;
  border-width: calc(${i("hairline")} * 2) calc(${i("hairline")} * 2) 0 0;
  transform: translateX(calc(${i("control-gap")} * -0.5)) rotate(45deg);
}
.nc-fx-page-btn[data-nc-fx-page="prev"] .nc-fx-page-icon { transform: translateX(calc(${i("control-gap")} * 0.5)) rotate(-135deg); }
.nc-fx-page-count {
  font-size: ${i("label-size")};
  font-weight: ${i("label-weight")};
  letter-spacing: ${i("label-tracking")};
  font-variant-numeric: tabular-nums;
  color: ${i("text")};
  white-space: nowrap;
}
/* One channel strip: name, M and S, sends, then the fader with its scale and meter, then the readout. Every strip
   (the master too, with empty M/S and send rows) keeps the same row heights, so faders and ticks line up.
   Every row is a named area and every child is placed by name (never by auto-placement), so a row taken out (the
   sends, display: none) can't shift the rows after it, in any engine. Three columns: a control-gap gutter each side
   of the content; only M and S span the gutters, so on touch two target-min boxes fit side by side inside the strip
   (they overflowed it, and Safari drew S under the next strip; Peter, 2026-11-01). No negative margins. */
.nc-strip {
  /* The M/S row: the slider pitch; target-min on touch (the buttons' full boxes, so they never reach the pan row). */
  --nc-strip-ms-row: ${i("slider-pitch")};
  --nc-strip-knob-row: calc(${i("knob-size")} + ${i("control-gap")} + ${i("label-size")} * ${i("label-leading")});
  position: relative;
  flex: none;
  width: ${i("strip-width")};
  display: grid;
  grid-template-columns: ${i("control-gap")} minmax(0, 1fr) ${i("control-gap")};
  /* Name, Inserts, M/S, sends, pan, the fader body, the readout. */
  grid-template-rows: auto ${i("slider-pitch")} var(--nc-strip-ms-row) var(--nc-strip-knob-row) var(--nc-strip-knob-row) auto auto;
  grid-template-areas: ". hd ." ". hacks ." "ms ms ms" ". sends ." ". pan ." ". body ." ". db .";
  justify-items: center;
  row-gap: ${i("module-gap")};
  min-width: 0;
}
.nc-strip > .nc-strip-hd { grid-area: hd; }
.nc-strip > .nc-strip-hacks { grid-area: hacks; }
.nc-strip > .nc-strip-ms { grid-area: ms; }
.nc-strip > .nc-strip-sends { grid-area: sends; }
.nc-strip > .nc-strip-pan { grid-area: pan; }
.nc-strip > .nc-strip-body { grid-area: body; }
.nc-strip > .nc-strip-db, .nc-strip > .nc-strip-db-input { grid-area: db; }
@media (pointer: coarse) {
  .nc-strip { --nc-strip-ms-row: ${i("target-min")}; }
}
/* sendsHidden: no sends row (the host's "hide the sends"); give it to every strip so their rows still line up. */
.nc-strip[data-nc-sends-hidden] {
  grid-template-rows: auto ${i("slider-pitch")} var(--nc-strip-ms-row) var(--nc-strip-knob-row) auto auto;
  grid-template-areas: ". hd ." ". hacks ." "ms ms ms" ". pan ." ". body ." ". db .";
}
.nc-strip[data-nc-sends-hidden] > .nc-strip-sends { display: none; }
.nc-strip + .nc-strip { border-inline-start: ${i("hairline")} solid ${i("divider")}; }
/* Channel strips alternate light and dark grey, full height, so a row of identical strips reads apart (Peter,
   2026-10-30); the master keeps the module's shade. */
.nc-strip:not([data-nc-master]) { --nc-strip-ground: var(--nc-strip-shade, ${i("strip-bg")}); background: var(--nc-strip-ground); }
.nc-strip:not([data-nc-master]):nth-child(even of .nc-strip:not([data-nc-master])) { --nc-strip-ground: var(--nc-strip-shade, ${i("strip-alt-bg")}); }
/* A shade a player picked (shade, 1-8; Peter, 2026-11-04): one of eight neutral greys (strip-shade-1..8), in place of
   the alternation. 1 and 2 are the alternation's own greys. On the darker four (5-8) the Inserts word at rest takes
   text-sub, so it keeps its contrast (the lighter hacks grey falls to 2.2:1 there). */
${[1,2,3,4,5,6,7,8].map(a=>`.nc-strip[data-nc-shade="${a}"] { --nc-strip-shade: ${i(`strip-shade-${a}`)}; }`).join(`
`)}
/* A compact knob's centre is the strip's own grey (--nc-strip-ground), not the page's, so it never shows as a dot. On
   3-8 the M and S hairline is mixed from the strip's grey (strip-divider vanishes on the middle greys, and reads as a
   light box on the darkest). */
.nc-strip[data-nc-shade]:not([data-nc-shade="1"]):not([data-nc-shade="2"]):not([data-nc-master]) > .nc-strip-ms { ${U("divider")}: color-mix(in oklab, ${i("text-sub")} 30%, var(--nc-strip-shade)); }
/* …and the knob rings' and the meter's unlit track, which (div-0) vanishes on the middle light greys. */
.nc-strip[data-nc-shade]:not([data-nc-shade="1"]):not([data-nc-shade="2"]):not([data-nc-master]) { ${U("meter-track")}: color-mix(in oklab, ${i("text-sub")} 30%, var(--nc-strip-shade)); }
.nc-strip:is([data-nc-shade="5"], [data-nc-shade="6"], [data-nc-shade="7"], [data-nc-shade="8"]) .nc-hacks:not([aria-pressed="true"]) { color: ${i("text-sub")}; }
.nc-strip:is([data-nc-shade="5"], [data-nc-shade="6"], [data-nc-shade="7"], [data-nc-shade="8"]) .nc-hacks:not([aria-pressed="true"]):hover { color: ${i("text")}; }
/* The strip menu (onShade): a small sheet under the grip, or where the name was right-clicked: "Shade", a row of Auto
   and the eight swatches (the picked one ringed in ink), then Move left / Move right with their keys. Over the page,
   so it never shifts the layout; page ground and a hairline (the kit draws no shadows). */
.nc-strip-menu {
  position: fixed;
  z-index: 20;
  display: flex;
  flex-direction: column;
  gap: ${i("control-gap")};
  min-width: calc(${i("strip-width")} * 2.5);
  padding: calc(${i("control-gap")} * 2) calc(${i("control-gap")} * 2.5);
  border: ${i("hairline")} solid ${i("divider")};
  border-radius: ${i("slot-radius")};
  background: ${i("surface-page")};
  color: ${i("text")};
  font-size: ${i("label-size")};
}
.nc-strip-menu-title { color: ${i("text-sub")}; font-weight: ${i("label-weight")}; letter-spacing: ${i("label-tracking")}; text-transform: uppercase; }
.nc-strip-menu-shades { display: flex; gap: ${i("control-gap")}; margin-bottom: ${i("control-gap")}; }
.nc-strip-menu-shades > button {
  flex: none;
  min-width: calc(${i("control-gap")} * 4.5);
  height: calc(${i("control-gap")} * 4.5);
  margin: 0;
  padding: 0 ${i("hairline")};
  border: ${i("hairline")} solid ${i("divider")};
  border-radius: ${i("slot-radius")};
  background: var(--nc-swatch, transparent);
  color: ${i("text-sub")};
  font: inherit;
  font-size: ${i("scale-size")};
  cursor: pointer;
}
.nc-strip-menu-shades > button[aria-checked="true"] { outline: calc(${i("hairline")} * 2) solid ${i("text")}; outline-offset: ${i("hairline")}; color: ${i("text")}; }
.nc-strip-menu-shades > button:focus-visible { outline: ${i("focus-width")} solid ${i("focus-ring")}; outline-offset: ${i("hairline")}; }
.nc-strip-menu-item {
  display: flex;
  justify-content: space-between;
  gap: calc(${i("control-gap")} * 3);
  margin: 0;
  padding: ${i("control-gap")} 0;
  border: 0;
  border-top: ${i("hairline")} solid ${i("divider")};
  background: transparent;
  color: ${i("text")};
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.nc-strip-menu-item:disabled { color: ${i("text-sub")}; cursor: default; }
.nc-strip-menu-item > kbd { font: inherit; color: ${i("text-sub")}; }
.nc-strip-menu-item:focus-visible { outline: ${i("focus-width")} solid ${i("focus-ring")}; outline-offset: calc(${i("focus-width")} * -1); }
@media (pointer: coarse) {
  .nc-strip-menu-shades > button { min-width: calc(${i("target-min")} * 0.7); height: calc(${i("target-min")} * 0.7); }
  .nc-strip-menu-item { min-height: ${i("target-min")}; align-items: center; }
}
.nc-module-body[data-nc-layout="console"] > [data-nc-area="strips"] > .nc-strip {
  align-self: stretch;
  padding-block: ${i("stack-card-pad-y")} ${i("module-pad")};
}
.nc-module-body[data-nc-layout="console"] > [data-nc-area="strips"] > .nc-strip-add { margin-block: ${i("stack-card-pad-y")} ${i("module-pad")}; }
.nc-strip[data-nc-master] { width: ${i("strip-width-master")}; }
/* Name row: the name, and the remove × when the strip can be removed. */
.nc-strip-hd { display: flex; align-items: baseline; justify-content: center; gap: ${i("control-gap")}; max-width: 100%; min-width: 0; }
.nc-strip-remove {
  position: relative;
  flex: none;
  padding: 0;
  border: 0;
  background: transparent;
  color: ${i("text-sub")};
  font-family: ${i("font-readout")};
  font-size: ${i("label-size")};
  line-height: 1;
  cursor: pointer;
  transition-property: color;
  transition-duration: ${i("transition-feedback")};
}
.nc-strip-remove::before { content: ""; position: absolute; inset: calc(${i("control-gap")} * -1); }
.nc-strip-remove:hover { color: ${i("danger")}; }
.nc-strip-remove:focus-visible { outline: ${i("focus-width")} solid ${i("focus-ring")}; outline-offset: ${i("hairline")}; }
.nc-strip-name {
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: ${i("label-size")};
  font-weight: ${i("label-weight")};
  letter-spacing: ${i("label-tracking")};
  text-transform: uppercase;
  color: ${i("text")};
}
.nc-strip[data-silent="true"] .nc-strip-name, .nc-strip[data-silent="true"] .nc-strip-db { color: ${i("text-sub")}; }
/* Minimize (onFold): the fold triangle in the top-left corner, above the name; the name row and its × as before, so a
   minimize click can't land on remove. Folded, the strip is a narrow column on the same rows (meters still line up): the
   ◀ in the corner, the name row kept but unseen, M and S stacked over the Inserts and M/S rows, then the name read bottom to top under a small mark in the
   fader cap's colour (one button, the FX fold's look) beside a thin meter. At once: no motion. */
/* The triangle sits in the strip's top-left corner, above the name; folded, centred over the column. */
.nc-strip > [data-nc-strip-hide] { position: absolute; top: ${i("control-gap")}; left: ${i("control-gap")}; z-index: 1; }
.nc-strip[data-nc-folded] > [data-nc-strip-hide] { left: 50%; transform: translateX(-50%); }
/* Move (onMove): a grip of six dots in the top-right corner, across from the triangle, in text-sub (ink on hover), so a
   strip says it can be dragged. touch-action none: a drag from the grip moves the strip at once on touch, never the
   page. Not on a folded strip (its column is the handle there). */
.nc-strip > [data-nc-strip-grip] {
  position: absolute;
  top: ${i("control-gap")};
  right: ${i("control-gap")};
  /* Over the next strip's fold triangle, whose touch target reaches back across the strips' edge. */
  z-index: 2;
  display: inline-flex;
  margin: 0;
  padding: ${i("hairline")};
  border: 0;
  background: transparent;
  color: ${i("text-sub")};
  line-height: 1;
  cursor: grab;
  touch-action: none;
}
.nc-strip > [data-nc-strip-grip]:hover { color: ${i("text")}; }
.nc-strip > [data-nc-strip-grip]:active { cursor: grabbing; }
.nc-strip > [data-nc-strip-grip]:focus-visible { outline: ${i("focus-width")} solid ${i("focus-ring")}; outline-offset: ${i("hairline")}; }
.nc-strip-grip-dots {
  display: block;
  width: calc(${i("control-gap")} * 1.5);
  height: calc(${i("control-gap")} * 2.25);
  background: radial-gradient(circle, currentColor ${i("hairline")}, transparent calc(${i("hairline")} * 1.5)) 0 0 / calc(${i("control-gap")} * 0.75) calc(${i("control-gap")} * 0.75);
}
.nc-strip[data-nc-folded] > [data-nc-strip-grip] { display: none; }
@media (pointer: coarse) {
  .nc-strip > [data-nc-strip-grip]::before {
    content: "";
    position: absolute;
    right: calc(${i("control-gap")} * -1);
    top: calc(${i("control-gap")} * -1);
    width: calc(${i("target-min")} / 2);
    height: calc(${i("target-min")} / 2);
  }
}
/* Folded: no gutters, and M and S take the Inserts, M/S and sends rows (sends hidden: the pan row) as one area, so the
   two fit stacked at full size with the rows unchanged. */
.nc-strip[data-nc-folded] {
  width: ${i("strip-fold-width")};
  align-content: start;
  grid-template-columns: 0 minmax(0, 1fr) 0;
  grid-template-areas: ". hd ." "ms ms ms" "ms ms ms" "ms ms ms" ". pan ." ". body ." ". db .";
}
.nc-strip[data-nc-folded][data-nc-sends-hidden] {
  grid-template-areas: ". hd ." "ms ms ms" "ms ms ms" "ms ms ms" ". body ." ". db .";
}
/* Trim (a strip's trim, or the master's trimRow): a knob row at the top, under the name, before the Inserts; every row
   still named. trimHidden (the host's phones) takes the row out, the knob kept unseen. Folded, the trim row joins the
   M and S area. */
.nc-strip > .nc-strip-trim { grid-area: trim; display: flex; justify-content: center; align-items: flex-start; }
.nc-strip:not([data-nc-trim]) > .nc-strip-trim, .nc-strip[data-nc-folded] > .nc-strip-trim { display: none; }
.nc-strip[data-nc-trim] {
  grid-template-rows: auto var(--nc-strip-knob-row) ${i("slider-pitch")} var(--nc-strip-ms-row) var(--nc-strip-knob-row) var(--nc-strip-knob-row) auto auto;
  grid-template-areas: ". hd ." ". trim ." ". hacks ." "ms ms ms" ". sends ." ". pan ." ". body ." ". db .";
}
.nc-strip[data-nc-trim][data-nc-sends-hidden] {
  grid-template-rows: auto var(--nc-strip-knob-row) ${i("slider-pitch")} var(--nc-strip-ms-row) var(--nc-strip-knob-row) auto auto;
  grid-template-areas: ". hd ." ". trim ." ". hacks ." "ms ms ms" ". pan ." ". body ." ". db .";
}
.nc-strip[data-nc-folded][data-nc-trim] {
  grid-template-areas: ". hd ." "ms ms ms" "ms ms ms" "ms ms ms" "ms ms ms" ". pan ." ". body ." ". db .";
}
.nc-strip[data-nc-folded][data-nc-trim][data-nc-sends-hidden] {
  grid-template-areas: ". hd ." "ms ms ms" "ms ms ms" "ms ms ms" "ms ms ms" ". body ." ". db .";
}
.nc-strip[data-nc-folded] > .nc-strip-hd { justify-content: center; }
/* The name stays in the row, unseen and zero wide, so the row keeps the open strips' height and the meters line up. */
.nc-strip[data-nc-folded] > .nc-strip-hd > .nc-strip-name { visibility: hidden; width: 0; flex: 0 0 0; }
.nc-strip[data-nc-folded] > .nc-strip-hd > .nc-strip-remove,
.nc-strip[data-nc-folded] > .nc-strip-hacks,
.nc-strip[data-nc-folded] > .nc-strip-sends,
.nc-strip[data-nc-folded] > .nc-strip-pan,
.nc-strip[data-nc-folded] > .nc-strip-db,
.nc-strip[data-nc-folded] > .nc-strip-db-input,
.nc-strip[data-nc-folded] .nc-strip-body > .nc-fader,
.nc-strip[data-nc-folded] .nc-strip-body > .nc-scale { display: none; }
.nc-strip[data-nc-folded] > .nc-strip-ms {
  grid-auto-flow: row;
  grid-template-rows: none;
  grid-auto-columns: ${i("slider-pitch")};
  grid-auto-rows: ${i("slider-pitch")};
  gap: ${i("module-gap")};
  align-self: start;
  justify-self: center;
}
/* Touch: each folded M and S as wide as the column and target-min tall, touching (after the rule above, so it wins). */
@media (pointer: coarse) {
  .nc-strip[data-nc-folded] > .nc-strip-ms { grid-auto-columns: minmax(0, 1fr); grid-auto-rows: ${i("target-min")}; gap: 0; justify-self: stretch; }
}
.nc-strip[data-nc-folded] > .nc-strip-body {
  grid-template-columns: auto auto;
  column-gap: ${i("control-gap")};
}
.nc-strip[data-nc-folded] .nc-strip-body > .nc-strip-fold { display: flex; grid-column: 1; grid-row: 1 / span 2; width: auto; }
.nc-strip[data-nc-folded] .nc-strip-body > .nc-meter { grid-column: 2; }
.nc-strip[data-nc-folded] .nc-meter-bar { width: ${i("control-gap")}; }
.nc-strip-fold { gap: ${i("control-gap")}; }
.nc-strip-fold > .nc-ui-fx-fold-name { font-size: ${i("label-size")}; font-weight: ${i("label-weight")}; letter-spacing: ${i("label-tracking")}; text-transform: uppercase; }
.nc-strip[data-silent="true"] .nc-strip-fold > .nc-ui-fx-fold-name { color: ${i("text-sub")}; }
/* Folded with a pan: a tiny track with a dot where the pan sits (--nc-strip-pan, −1..1). */
.nc-strip-fold-pan {
  position: relative;
  flex: none;
  width: ${i("fader-cap-height")};
  height: ${i("control-gap")};
  background: linear-gradient(${i("divider")}, ${i("divider")}) center / 100% ${i("hairline")} no-repeat;
}
.nc-strip-fold-pan[hidden] { display: none; }
.nc-strip-fold-pan::after {
  content: "";
  position: absolute;
  top: 0;
  left: calc((var(--nc-strip-pan, 0) + 1) / 2 * (100% - ${i("control-gap")}));
  width: ${i("control-gap")};
  height: ${i("control-gap")};
  border-radius: 50%;
  background: ${i("text-sub")};
}
.nc-strip-fold-cap {
  flex: none;
  width: ${i("fader-cap-height")};
  height: ${i("control-gap")};
  background: var(--nc-strip-cap, ${i("fader-cap")});
}
/* M and S: an explicit two-column grid (never flex with overlapping margins), centred at the slider pitch; on touch
   it fills the strip's full width (the gutters too), two target-min boxes side by side, touching, nothing past the
   strip's edges. The kit's hit pads take any width short of target-min (the divider hairline) outward. */
.nc-strip-ms {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: ${i("slider-pitch")};
  grid-template-rows: ${i("slider-pitch")};
  column-gap: ${i("control-gap")};
  justify-self: center;
  align-self: start;
}
.nc-strip > .nc-strip-ms > .nc-ms-wrap { margin: 0; width: auto; }
/* The master's Sends button (onSendsView): Inserts' twin in the M/S row, the strip's width, the slider pitch tall. */
.nc-strip > .nc-strip-ms:has(> .nc-sends-view-wrap) { grid-auto-columns: minmax(0, 1fr); justify-self: stretch; }
.nc-strip > .nc-strip-ms > .nc-sends-view-wrap { grid-column: 1 / -1; height: ${i("slider-pitch")}; }
.nc-strip > .nc-strip-ms > .nc-sends-view-wrap > .nc-sends-view { inset-inline: ${i("control-gap")}; width: auto; }
@media (pointer: coarse) {
  .nc-strip-ms { grid-auto-columns: minmax(0, 1fr); grid-template-rows: ${i("target-min")}; column-gap: 0; justify-self: stretch; }
}
/* M and S on a channel strip: the kit's outlined squares, their hairline the one for the strip's own shade
   (strip-divider). The console's body hands its stack-1 hairline down, a near match for the light strip (gone there)
   but lighter than the alternate one (a light box there), so M and S showed boxes on every other strip only. */
.nc-strip:not([data-nc-master]) > .nc-strip-ms { ${U("divider")}: ${i("strip-divider")}; }
/* Hacks: a full-width toggle above M and S, in mixed case and a lighter grey (Peter); pressed while the console's fx area shows this strip's stack. */
.nc-strip-hacks { display: flex; width: 100%; height: ${i("slider-pitch")}; }
.nc-hacks-wrap { position: relative; flex: 1 1 auto; height: ${i("slider-pitch")}; }
.nc-hacks {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  padding: 0;
  /* A light outline at rest, the same on every strip (Peter, 2026-11-01: the box only says the stack has effects):
     text-sub at 50% over the strip hairline; text-sub on hover, so it still reads as a button. */
  border: ${i("hairline")} solid color-mix(in oklab, ${i("text-sub")} 50%, ${i("strip-divider")});
  border-radius: ${i("slot-radius")};
  background: transparent;
  color: ${i("strip-hacks-text")};
  font-size: ${i("label-size")};
  font-weight: ${i("label-weight")};
  /* Stated, not left out: an older bundled copy of the kit (an app's fallback layer) set uppercase and tracking. */
  letter-spacing: normal;
  text-transform: none;
  cursor: pointer;
  transition: none;
}
.nc-hacks:hover { color: ${i("text")}; border-color: ${i("text-sub")}; }
/* hacksEmpty (no effects in the stack): the plain word, no box, hover too; still a button with its focus ring. */
.nc-hacks[data-nc-empty]:not([aria-pressed="true"]) { border-color: transparent; }
.nc-hacks[aria-pressed="true"] {
  background: ${i("fader-cap-master")};
  border-color: ${i("fader-cap-master")};
  color: ${i("surface-page")};
}
.nc-hacks:focus-visible { outline: ${i("focus-width")} solid ${i("focus-ring")}; outline-offset: ${i("hairline")}; }
.nc-strip-sends { display: flex; align-items: flex-start; gap: ${i("module-gap")}; }
/* Pan: one compact bipolar knob, centred, in its own row (empty on the master, so the faders line up). */
.nc-strip-pan { display: flex; justify-content: center; align-items: flex-start; }
.nc-field[data-nc-compact] {
  flex-direction: column-reverse;
  align-items: center;
  gap: ${i("control-gap")};
}
.nc-field[data-nc-compact] .nc-label { min-width: 0; line-height: ${i("label-leading")}; }
.nc-field[data-nc-compact] .nc-readout { display: none; }
/* A compact knob draws its amount: a ring over its 270° travel, filled in the meter blue up to the value. */
.nc-field[data-nc-compact] .nc-knob {
  border: 0;
  background:
    radial-gradient(closest-side, var(--nc-strip-ground, ${i("surface-page")}) 70%, transparent 72%),
    conic-gradient(from 225deg, ${i("meter-fill")} calc(var(--knob-turn, 0) * 1deg), ${i("meter-track")} 0 270deg, transparent 0);
}
/* A bipolar knob (pan) fills from the top of its travel (the centre) to the value, either way. */
.nc-field[data-nc-compact][data-nc-bipolar] .nc-knob {
  background:
    radial-gradient(closest-side, var(--nc-strip-ground, ${i("surface-page")}) 70%, transparent 72%),
    conic-gradient(from 225deg, ${i("meter-track")} calc(var(--knob-from, 135) * 1deg), ${i("meter-fill")} 0 calc(var(--knob-to, 135) * 1deg), ${i("meter-track")} 0 270deg, transparent 0);
}
/* Its value ("C", "L 30") shows in the label's place while hovered, focused or dragged; no motion. */
.nc-field[data-nc-compact][data-nc-bipolar] .nc-readout {
  order: -1;
  flex: none;
  width: auto;
  min-width: max-content;
  max-width: none;
  text-align: center;
  font-size: ${i("label-size")};
  line-height: ${i("label-leading")};
  white-space: nowrap;
}
.nc-field[data-nc-compact][data-nc-bipolar]:is(:hover, :focus-within, [data-nc-dragging]) .nc-label { display: none; }
.nc-field[data-nc-compact][data-nc-bipolar]:is(:hover, :focus-within, [data-nc-dragging]) .nc-readout { display: block; }
/* Its mark starts at the bottom of the travel (7:30) and turns 270° to 4:30, along the ring. */
.nc-field[data-nc-compact] .nc-knob-mark { transform: rotate(calc((var(--knob-turn, 0) - 135) * 1deg)); }
.nc-strip-body {
  display: grid;
  grid-template-columns: ${i("fader-cap-width")} auto auto;
  grid-template-rows: ${i("clip-size")} ${i("fader-height")};
  justify-content: center;
  column-gap: ${i("control-gap")};
  row-gap: ${i("control-gap")};
  padding-block: calc(${i("fader-cap-height")} / 2);
}
.nc-strip-body > .nc-fader { grid-column: 1; grid-row: 2; }
.nc-strip-body > .nc-scale { grid-column: 2; grid-row: 2; }
.nc-strip-body > .nc-meter { grid-column: 3; grid-row: 1 / span 2; }
/* The dB scale between fader and meter: faint mono labels, each centred on its level. */
.nc-scale {
  position: relative;
  width: 3ch;
  font-family: ${i("font-readout")};
  font-size: ${i("scale-size")};
  font-variant-numeric: tabular-nums;
  color: ${i("text-sub")};
}
.nc-scale-tick {
  position: absolute;
  right: 0;
  top: calc((1 - var(--tick-pos, 0)) * 100%);
  transform: translateY(-50%);
  line-height: 1;
  white-space: nowrap;
}
/* The console fader: a slot and a flat cap with a line across its centre. The cap follows the hand: no transition. */
.nc-fader {
  position: relative;
  width: ${i("fader-cap-width")};
  height: 100%;
  cursor: ns-resize;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  transition: none;
}
.nc-fader-track {
  position: absolute;
  left: 50%;
  top: 0;
  bottom: 0;
  width: ${i("rule-strong")};
  transform: translateX(-50%);
  background: ${i("fader-track")};
}
.nc-fader-cap {
  position: absolute;
  left: 0;
  width: 100%;
  height: ${i("fader-cap-height")};
  top: calc((1 - var(--fader-pos, 0)) * 100%);
  transform: translateY(-50%);
  background: ${i("fader-cap")};
  transition: none;
}
.nc-fader-cap::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: ${i("hairline")};
  transform: translateY(-50%);
  background: ${i("fader-cap-line")};
}
/* A host can colour a channel's fader cap with --nc-strip-cap (Peter, 2026-10-31: the Studio uses each instrument's
   own colour, muted). The kit names no instrument colours. Unset, the cap stays ink; the master stays accent. */
.nc-strip .nc-fader-cap { background: var(--nc-strip-cap, ${i("fader-cap")}); }
.nc-fader[data-dragging="true"] .nc-fader-cap { background: ${i("accent")}; }
/* The master's cap in Prussian blue (Peter, 2026-10-30): the master reads apart from the channels at a glance. */
.nc-module-body[data-nc-layout="console"] > [data-nc-area="master"] .nc-fader-cap { background: ${i("fader-cap-master")}; }
.nc-fader:focus-visible { outline: ${i("focus-width")} solid ${i("focus-ring")}; outline-offset: ${i("control-gap")}; }
/* The level meter: peak over RMS in the lighter Prussian blue, a hold line, a clip light on top. It follows the audio
   every frame (transforms written by the meter's own ballistics), so nothing here transitions. */
.nc-meter {
  display: grid;
  grid-template-rows: subgrid;
  row-gap: ${i("control-gap")};
  justify-items: stretch;
}
.nc-meter-clip {
  position: relative;
  display: block;
  height: ${i("clip-size")};
  padding: 0;
  border: 0;
  background: ${i("meter-track")};
  cursor: pointer;
  transition: none;
}
.nc-meter-clip::before {
  content: "";
  position: absolute;
  inset: calc(${i("control-gap")} * -1);
}
.nc-meter-clip[data-lit="true"] { background: ${i("meter-clip")}; }
.nc-meter-clip:focus-visible { outline: ${i("focus-width")} solid ${i("focus-ring")}; outline-offset: ${i("hairline")}; }
.nc-meter-bars { display: flex; gap: ${i("hairline")}; height: 100%; }
.nc-meter-bar {
  position: relative;
  width: ${i("meter-width")};
  height: 100%;
  overflow: hidden;
  background: ${i("meter-track")};
}
.nc-meter-peak, .nc-meter-rms {
  position: absolute;
  inset: 0;
  transform-origin: bottom;
  transform: scaleY(0);
  transition: none;
}
.nc-meter-peak { background: ${i("meter-peak")}; }
.nc-meter-rms { background: ${i("meter-fill")}; }
.nc-meter-hold {
  position: absolute;
  inset: 0;
  border-top: ${i("rule-strong")} solid ${i("meter-hold-mark")};
  transform: translateY(100%);
  transition: none;
}
.nc-meter-hold[data-off="true"] { visibility: hidden; }
/* An FX card's level meter (fx-level.js): two thin bars beside the switch, in (left) and out (right), on the card's own
   divider. Fixed size, so it never moves the header; the loop writes transforms, so nothing transitions. A bypassed
   card dims it by colour; the hot colour (ASTRID's title orange) shows only within 1 dB of full scale. Folded, it sits at the foot of the
   column and gives way when there is no room. */
.nc-fx-level { display: inline-flex; flex: none; align-items: stretch; gap: ${i("hairline")}; height: ${i("fx-level-height")}; }
.nc-fx-level-bar { position: relative; width: ${i("fx-level-bar")}; overflow: hidden; background: ${i("divider")}; }
.nc-fx-level[data-nc-rows="1"] > [data-nc-level="out"] { display: none; }
.nc-fx-level-fill {
  position: absolute;
  inset: 0;
  transform-origin: bottom;
  transform: scaleY(0);
  background: ${i("fx-level-in")};
  transition: none;
}
[data-nc-level="out"] > .nc-fx-level-fill { background: ${i("fx-level-out")}; }
[data-nc-dim="true"] .nc-fx-level-fill { background: ${i("text-sub")}; }
.nc-fx-level-fill[data-clip="true"], [data-nc-dim="true"] .nc-fx-level-fill[data-clip="true"] { background: ${i("fx-level-hot")}; }
.nc-ui-fx-fold > .nc-fx-level { margin-top: auto; height: auto; flex: 0 1 ${i("fx-level-fold-length")}; min-height: 0; }
.nc-strip-db {
  min-width: 0;
  max-width: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  font-family: ${i("font-readout")};
  font-size: ${i("readout-size")};
  font-variant-numeric: tabular-nums;
  color: ${i("text")};
  white-space: nowrap;
  cursor: default;
  transition: none;
}
.nc-strip-db:not(:disabled) { cursor: text; }
.nc-strip-db:hover { text-decoration: underline; text-decoration-color: ${i("divider")}; text-underline-offset: ${i("control-gap")}; }
/* The type-in: the readout opened as a field, the same size and font, an accent hairline under it. */
.nc-strip-db-input {
  width: 100%;
  min-width: 0;
  padding: 0;
  border: 0;
  border-bottom: ${i("hairline")} solid ${i("accent")};
  border-radius: 0;
  background: transparent;
  color: ${i("text")};
  font-family: ${i("font-readout")};
  font-size: ${i("readout-size")};
  font-variant-numeric: tabular-nums;
  text-align: center;
}
.nc-strip-db-input:focus-visible { outline: none; }
/* The add slot: a ghost strip after the last channel, "+ Add" over a select of what can be added. */
.nc-strip-add {
  position: relative;
  flex: none;
  align-self: stretch;
  width: ${i("strip-width")};
  margin-inline-start: ${i("module-gap")};
  border: ${i("hairline")} dashed ${i("divider")};
  color: ${i("text-sub")};
  transition-property: color, border-color;
  transition-duration: ${i("transition-feedback")};
}
.nc-strip-add:hover, .nc-strip-add:focus-within { color: ${i("text")}; border-color: ${i("text-sub")}; }
.nc-strip-add-face {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${i("control-gap")};
  pointer-events: none;
}
.nc-strip-add-plus { font-family: ${i("font-readout")}; font-size: ${i("title-size-slim")}; line-height: 1; }
.nc-strip-add-label {
  font-size: ${i("label-size")};
  font-weight: ${i("label-weight")};
  letter-spacing: ${i("label-tracking")};
  text-transform: uppercase;
}
/* The select covers the slot (fully transparent, not dimmed), so a click anywhere on it opens the list. */
.nc-strip-add-select {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
  font-size: ${i("body-size")};
}
.nc-strip-add:has(.nc-strip-add-select:focus-visible) { outline: ${i("focus-width")} solid ${i("focus-ring")}; outline-offset: ${i("hairline")}; }
.nc-strip-db:focus-visible { outline: ${i("focus-width")} solid ${i("focus-ring")}; outline-offset: ${i("hairline")}; }
/* Phones and tablets: the strips scroll in their row with the master pinned at the right; the FX cards go under them
   (three across on tablets, stacked on phones). */
@media (max-width: 1023px) {
  .nc-module-body[data-nc-layout="console"] {
    grid-template-columns: minmax(0, 1fr) auto auto;
    grid-template-areas: "strips meters master" "fx fx fx";
  }
}
@media (max-width: 1023px) {
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"] { grid-auto-flow: row; grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
/* Tablets (769-1023 px): the fx row is full width under the strips; with a card folded, the open ones share the rest. */
@media (min-width: 769px) and (max-width: 1023px) {
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"]:has(> .nc-ui-fx[data-nc-folded]) > .nc-ui-fx:not([data-nc-folded]) {
    flex: 1 1 0;
    width: auto;
    min-width: 0;
  }
  /* Paged: a third each, so a part-filled last page keeps the columns; with a card folded on the page the open
     ones share the rest. */
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"][data-nc-paged][data-nc-paged] > .nc-ui-fx:not([data-nc-folded], [data-nc-off-page]) {
    flex: 0 0 calc(100% / 3);
    width: auto;
    min-width: 0;
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"][data-nc-paged][data-nc-paged]:has(> .nc-ui-fx[data-nc-folded]:not([data-nc-off-page])) > .nc-ui-fx:not([data-nc-folded], [data-nc-off-page]) {
    flex: 1 1 0;
  }
}
@media (max-width: 768px) {
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"] { grid-template-columns: minmax(0, 1fr); }
  /* Phones: the strips and the master keep their row; the meters get their own row under it, above the FX. */
  .nc-module-body[data-nc-layout="console"] {
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-areas: "strips master" "meters meters" "fx fx";
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="meters"] {
    border-inline-end: 0;
    border-top: ${i("hairline")} solid ${i("module-div-stack-1")};
  }
  /* Phones: the master as narrow as a channel strip, so the strips keep the room. */
  .nc-strip[data-nc-master] { width: ${i("strip-width")}; }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="master"] { padding-inline: 0; }
}
@media (min-width: 1024px) {
  .nc-module-body[data-nc-layout="console"] {
    margin-inline: calc(${i("module-pad-x-desktop")} * -1);
    margin-bottom: calc(${i("module-pad-y-desktop")} * -1);
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="strips"] {
    padding-inline-start: ${i("module-pad-x-desktop")};
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="strips"] > .nc-strip {
    padding-bottom: ${i("module-pad-y-desktop")};
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="strips"] > .nc-strip-add {
    margin-bottom: ${i("module-pad-y-desktop")};
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="master"] {
    padding-inline-end: ${i("module-pad-x-desktop")};
    padding-bottom: ${i("module-pad-y-desktop")};
  }
  .nc-module-body[data-nc-layout="console"] .nc-ui-fx {
    margin: 0;
    padding: ${i("stack-card-pad-y")} ${i("module-pad-x-desktop")} ${i("module-pad-y-desktop")};
  }
}
/* Pinned to its containing block's corner at zero size, so wherever it sits in a control (after a long label or
   note, in an unpositioned box) it can never reach past the page edge. It is empty and never shown; it only carries
   the accent and the UI font for token reads. */
.nc-token-probe {
  position: absolute;
  inset: 0 auto auto 0;
  width: 0;
  height: 0;
  overflow: hidden;
  background: ${i("accent")};
  font-family: ${i("font-ui")};
  pointer-events: none;
}
@media (min-width: 768px) {
  .nc-page { padding: ${i("page-pad-y-md")} ${i("page-pad-x-md")}; }
  .nc-page-hd { flex-direction: row; align-items: flex-end; justify-content: space-between; padding-bottom: ${i("page-head-gap-md")}; }
  .nc-page-hd::before { top: calc(${i("page-pad-y-md")} * -1); left: calc(${i("page-pad-x-md")} * -1); right: calc(${i("page-pad-x-md")} * -1); }
}
/* A minimized full-width module (compact, e.g. the Studio's Mix): one slim bar at every width, title, then the summary
   on one line (cut with an ellipsis), then the index. Overrides the column-wise slim of side-by-side modules. */
.nc-module[data-nc-compact][data-nc-slim] {
  display: flex !important;
  flex-direction: row;
  align-items: center;
  gap: ${i("header-gap")};
  padding-inline: ${i("module-pad")};
}
.nc-module[data-nc-compact][data-nc-slim] .nc-module-hd { display: contents !important; }
/* A full-width module's row is its own: minimized it keeps the whole width, not the slim side column. */
.nc-stack:has(> .nc-module[data-nc-compact]) { grid-template-columns: minmax(0, 1fr) !important; }
.nc-module[data-nc-compact][data-nc-slim] .nc-title { flex: none; }
.nc-module[data-nc-compact][data-nc-slim] .nc-slim {
  flex: 1 1 auto;
  min-width: 0;
  margin-top: 0 !important;
  flex-direction: row !important;
  align-items: center !important;
  justify-content: flex-start;
  text-align: left;
}
.nc-module[data-nc-compact][data-nc-slim] .nc-slim-lines {
  white-space: nowrap !important;
  overflow: hidden;
  text-overflow: ellipsis;
}
/* Hosted (an instrument inside the Studio, html[data-nc-hosted]): the Studio already names it on its tab, so the
   title block and its band go; the header keeps only its controls (Master, Save, Load...) on one short row. */
html[data-nc-hosted] .nc-page { padding-top: ${i("module-gap")}; min-height: 0; }
html[data-nc-hosted] .nc-page-hd {
  flex-direction: row;
  align-items: center;
  justify-content: flex-end;
  padding-bottom: ${i("module-gap")};
}
html[data-nc-hosted] .nc-page-hd::before { display: none; }
html[data-nc-hosted] .nc-page-hd > :first-child { display: none; }
html[data-nc-hosted] .nc-page-body { padding-top: ${i("module-gap")}; }
/* Tablets (769-1023 px): the same 2 x 5 slot grid as phones and desktop; one row of 10 drew 14 px slots here. */
@media (min-width: 769px) and (max-width: 1023px) {
  .nc-slot-line { flex-wrap: wrap; }
  .nc-snap-row {
    flex: 1 0 100%;
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: ${i("control-gap")};
  }
  .nc-snap-wrap { width: 100%; max-width: none; height: ${i("target-min")}; }
  .nc-snap { font-size: ${i("readout-size")}; }
  .nc-snap-wrap > .nc-hit { display: none; }
}
@media (min-width: 1024px) {
  .nc-page-body { padding-top: ${i("page-body-gap-lg")}; }
}
@media (min-width: 1280px) {
  .nc-page { padding-inline: ${i("page-pad-x-xl")}; }
  .nc-page-hd::before { left: calc(${i("page-pad-x-xl")} * -1); right: calc(${i("page-pad-x-xl")} * -1); }
}
@media (min-width: 1024px) {
  .nc-stack[data-nc-layout="adjacent"] {
    display: grid;
    grid-template-columns: var(--astrid-cols);
    align-items: stretch;
  }
  .nc-stack[data-nc-layout="adjacent"] > .nc-module {
    border-bottom: 0;
    border-inline-end: ${i("hairline")} solid ${i("divider")};
  }
  .nc-stack[data-nc-layout="adjacent"] > .nc-module:last-child { border-inline-end: 0; }
  .nc-module { padding: ${i("module-pad-y-desktop")} ${i("module-pad-x-desktop")}; }
  /* Desktop slots (item C): Bass's 2 x 5 grid across the column, each slot as tall as the Pattern buttons
     (target-min). One row of 10 left each slot 19 px wide at 1280 and 16 px at 1024. */
  .nc-slot-line { flex-wrap: wrap; }
  .nc-snap-row {
    flex: 1 0 100%;
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: ${i("control-gap")};
  }
  .nc-snap-wrap {
    width: 100%;
    max-width: none;
    height: ${i("target-min")};
  }
  .nc-snap { font-size: ${i("readout-size")}; }
  .nc-snap-wrap > .nc-hit { display: none; }
  .nc-section[data-nc-inset="true"] {
    margin-inline: calc(${i("module-pad-x-desktop")} * -1);
    margin-bottom: calc(${i("module-pad-y-desktop")} * -1);
    padding: ${i("module-pad-y-desktop")} ${i("module-pad-x-desktop")};
  }
  .nc-section[data-nc-panel="true"] {
    margin-inline: calc(${i("module-pad-x-desktop")} * -1);
    margin-bottom: calc(${i("module-pad-y-desktop")} * -1);
    padding: ${i("module-pad-y-desktop")} ${i("module-pad-x-desktop")};
  }
  .nc-panel-body {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    column-gap: ${i("module-pad-x-desktop")};
  }
  .nc-module[data-nc-slim] {
    display: block;
    padding-inline: ${i("module-pad-x-slim")};
  }
  .nc-module[data-nc-slim] .nc-module-hd { display: flex; }
  .nc-module[data-nc-slim] .nc-module-hd,
  .nc-module[data-nc-slim] .nc-slim {
    flex-direction: column;
    align-items: flex-start;
  }
  .nc-module[data-nc-slim] .nc-slim { margin-top: ${i("module-gap")}; }
  .nc-module[data-nc-slim] .nc-slim-lines { white-space: normal; }
  .nc-ui-fx {
    margin-inline: calc(${i("module-pad-x-desktop")} * -1);
    padding-inline: ${i("module-pad-x-desktop")};
  }
}
/* 1024-1279 px (item C): four open columns left the lead about 240 px (3.5 px step cells). With a lead and three
   open modules, the last two share the last column (stacked), so the lead is 53fr against 23.333fr and every lane
   stays on one row with 18 px+ cells; the outer columns keep their width. */
@media (min-width: 1024px) and (not (min-width: 1280px)) {
  /* Three open columns (Rhythm: Transport, Pattern, Filter) get the same 53fr lead. */
  .nc-stack[data-nc-layout="adjacent"] { --astrid-lead-fr: 53fr; }
  .nc-stack[data-nc-layout="adjacent"][data-nc-stack-last="true"] {
    grid-template-columns: minmax(0, 23.333fr) minmax(0, 53fr) minmax(0, 23.333fr);
  }
  .nc-stack[data-nc-stack-last="true"] > .nc-module { grid-row: 1 / span 2; }
  .nc-stack[data-nc-stack-last="true"] > .nc-module:nth-last-child(2) {
    grid-column: 3;
    grid-row: 1;
    border-inline-end: 0;
    border-bottom: ${i("hairline")} solid ${i("divider")};
  }
  .nc-stack[data-nc-stack-last="true"] > .nc-module:last-child { grid-column: 3; grid-row: 2; }
}
/* From 1280 px the lead (Rhythm's step grid) widens from ASTRID's 30fr to 48fr so its 16 cells are 18 px+ on one row. */
@media (min-width: 1280px) {
  .nc-stack[data-nc-layout="adjacent"] {
    --astrid-lead-fr: 48fr;
    --astrid-rest-fr: 21.333fr;
  }
}
@media (max-width: 768px) {
  /* Phones: rows are the overview and lane picker; the selected lane edits on 4x4 pads (one row = one beat). */
  .nc-row-dice { display: none; }
  .nc-pads-head {
    position: sticky;
    top: 0;
    z-index: 2;
    display: flex;
    align-items: center;
    gap: ${i("module-gap")};
    padding-block: ${i("control-gap")};
    background: ${i("surface-page")};
    border-bottom: ${i("hairline")} solid ${i("divider")};
  }
  .nc-pads {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: ${i("module-gap")};
    touch-action: pan-y;
  }
  .nc-steps { pointer-events: none; }
  .nc-steps .nc-hit { display: none; }
  .nc-row { cursor: pointer; }
  .nc-slot-line { flex-wrap: wrap; }
  .nc-snap-row {
    flex: 1 0 100%;
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
  }
  .nc-snap-wrap {
    width: 100%;
    max-width: ${i("slot-span")};
    height: ${i("slot-block")};
    justify-self: center;
  }
  .nc-snap { font-size: ${i("readout-size")}; }
  .nc-snap-wrap > .nc-hit { display: none; }
}
@media (max-width: 360px) {
  .nc-label, .nc-name, .nc-note, .nc-title { text-overflow: ellipsis; }
}
/* Phones in landscape (Peter, 2026-11-01: "these sections can be side by side in landscape mode"): a short, wide
   screen puts the modules side by side, as many columns as fit at two slim columns wide (two or three on a phone),
   each module at its own height, in reading order; the lead (a step grid) takes two columns and two rows. Tablets and
   desktops are unchanged. An instrument inside the Studio has a frame as tall as its page, so its own media never
   reads as landscape: the Studio sets html[data-nc-landscape] on the frame when the Studio's screen is (LANDSCAPE_PHONE). */
@media (orientation: landscape) and (max-height: 500px) and (max-width: 1023px) {
${Zs("")}
}
@media (max-width: 1023px) {
${Zs("html[data-nc-landscape] ")}
}
/* Phone-only groups fold on phones: portrait, a landscape phone, and a Studio frame on a landscape phone. */
@media (max-width: 768px) {
${oa("")}
}
@media (orientation: landscape) and (max-height: 500px) and (max-width: 1023px) {
${oa("")}
}
@media (max-width: 1023px) {
${oa("html[data-nc-landscape] ")}
}
/* Filled panels (data-nc-fill on <html>, Peter 2026-11-19), an option over any skin: the page is a darker ground,
   each module a raised card (an inset ring of the ground makes the gutter, so nothing moves), empty steps are soft
   solid cells instead of outlines, and a host may wash each console strip in its instrument's colour (a custom
   property it sets on the strip; README, Filled panels). A strip with a shade the player picked keeps that shade. */
:root[data-nc-fill], :root[data-nc-fill] body { background: ${i("fill-rack")}; }
:root[data-nc-fill] .nc-module,
:root[data-nc-fill] .nc-module[data-nc-place][data-nc-shade] {
  background: ${i("fill-panel")};
  border-radius: ${i("fill-radius")};
  box-shadow: inset 0 0 0 ${i("fill-gutter")} ${i("fill-rack")};
}
:root[data-nc-fill] .nc-module[data-nc-place="stack"] > .nc-module-hd { border-radius: ${i("fill-radius")} ${i("fill-radius")} 0 0; }
:root[data-nc-fill] .nc-step:not([aria-pressed="true"]):not([data-out="true"]) {
  background: ${i("fill-cell")};
  border-color: ${i("fill-cell")};
  border-radius: ${i("fill-cell-radius")};
}
:root[data-nc-fill] .nc-step[aria-pressed="true"] { border-radius: ${i("fill-cell-radius")}; }
:root[data-nc-fill] .nc-step[data-bar="true"]:not([aria-pressed="true"]):not([data-out="true"]) { border-bottom-color: ${i("rhythm.bar-accent")}; }
:root[data-nc-fill] .nc-strip:not([data-nc-master]):not([data-nc-shade]),
:root[data-nc-fill] .nc-strip:not([data-nc-master]):not([data-nc-shade]):nth-child(even of .nc-strip:not([data-nc-master])) {
  --nc-strip-ground: color-mix(in srgb, var(--nc-strip-identity, ${i("fill-panel")}) 9%, ${i("fill-panel")});
  border-radius: ${i("fill-radius")};
}
:root[data-nc-fill][data-nc-theme="dark"] .nc-strip:not([data-nc-master]):not([data-nc-shade]),
:root[data-nc-fill][data-nc-theme="dark"] .nc-strip:not([data-nc-master]):not([data-nc-shade]):nth-child(even of .nc-strip:not([data-nc-master])) {
  --nc-strip-ground: color-mix(in srgb, var(--nc-strip-identity, ${i("fill-panel")}) 14%, ${i("fill-panel")});
}
@media (prefers-color-scheme: dark) {
  :root[data-nc-fill]:not([data-nc-theme="light"]) .nc-strip:not([data-nc-master]):not([data-nc-shade]),
  :root[data-nc-fill]:not([data-nc-theme="light"]) .nc-strip:not([data-nc-master]):not([data-nc-shade]):nth-child(even of .nc-strip:not([data-nc-master])) {
    --nc-strip-ground: color-mix(in srgb, var(--nc-strip-identity, ${i("fill-panel")}) 14%, ${i("fill-panel")});
  }
}
:root[data-nc-fill] .nc-strip + .nc-strip { border-inline-start-color: ${i("fill-panel")}; }
@media (prefers-reduced-motion: reduce) {
  .nc-btn, .nc-btn:active, .nc-toggle, .nc-seg > button, .nc-sparkle, .nc-sparkle-btn, .nc-sparkle-btn:active,
  .nc-ui-toast, .nc-ui-toast[data-state="closing"], .nc-ui-switch, .nc-select,
  .nc-meter, .nc-meter-fill, .nc-step[data-playhead="true"], .nc-fader-cap, .nc-meter-clip, .nc-ui-fx, .nc-ui-fx-fold, .nc-strip, .nc-eq-node::after, .nc-fx-max-icon > i, .nc-fold-tri {
    transition: none;
    animation: none;
  }
  .nc-snap[data-queued="true"][data-pulse="true"] {
    outline-color: ${i("accent-faint")};
    background: transparent;
    box-shadow: inset 0 calc(-1 * ${i("focus-width")} * 2) 0 ${i("accent-faint")};
  }
}
`}let la=null;const yp="nc-ui-fallback";function nl(e=globalThis.document){if(!e?.documentElement||(cd(e.documentElement),la&&la.ownerDocument===e))return;const t=e.createElement("style");t.dataset.ncKit="",t.textContent=`@layer ${yp} {
${bp()}
}
`,e.head.append(t),la=t}function al(e={}){const t=e.doc??globalThis.document,n=t.createElement("button");n.type="button",n.className="nc-ui-switch",n.setAttribute("role","switch"),e.id&&(n.id=e.id),e.labelledBy?n.setAttribute("aria-labelledby",e.labelledBy):e.label&&n.setAttribute("aria-label",e.label);const a=t.createElement("span");a.className="nc-ui-switch-text",a.setAttribute("aria-hidden","true");const s=t.createElement("span");s.dataset.ncOn="",s.textContent=e.onText??"On";const o=t.createElement("span");o.dataset.ncOff="",o.textContent=e.offText??"Off",a.append(s,o),n.append(a);let r=!1;const l=c=>{r=c===!0,n.setAttribute("aria-checked",r?"true":"false")};l(e.checked);const d=()=>{l(!r),e.onChange?.(r)};return n.addEventListener("click",d),{el:n,get checked(){return r},set:l,destroy(){n.removeEventListener("click",d),n.remove()}}}const il=new WeakMap,eo=.25;function wp(e){const t=e.doc??globalThis.document,n=t.createElement("div");n.className="nc-fader",n.tabIndex=0,n.setAttribute("role","slider"),n.setAttribute("aria-orientation","vertical"),n.setAttribute("aria-valuemin","0"),n.setAttribute("aria-valuemax","1");const a=t.createElement("span");a.className="nc-fader-track",a.setAttribute("aria-hidden","true");const s=t.createElement("span");s.className="nc-fader-cap",s.setAttribute("aria-hidden","true"),n.append(a,s);let o=0,r=e.step??.005,l=e.onChange,d=e.onReset;const c=h=>Math.min(1,Math.max(0,h)),u=()=>{n.style.setProperty("--fader-pos",String(o)),n.setAttribute("aria-valuenow",String(Math.round(o*1e3)/1e3))},p=h=>{const k=c(h);k!==o&&(o=k,u(),l?.(k))};let f=0,m=!1;n.addEventListener("pointerdown",h=>{if(h.button!==0)return;h.preventDefault(),n.focus?.({preventScroll:!0});const k=n.getBoundingClientRect();h.target!==s&&k.height>0&&p(1-(h.clientY-k.top)/k.height),f=h.clientY,m=!0,n.dataset.dragging="true",n.setPointerCapture?.(h.pointerId)}),n.addEventListener("pointermove",h=>{if(!m)return;const k=n.getBoundingClientRect().height||1,w=(f-h.clientY)/k*(h.shiftKey?eo:1);f=h.clientY,p(o+w)});const g=()=>{m=!1,delete n.dataset.dragging};n.addEventListener("pointerup",g),n.addEventListener("pointercancel",g),n.addEventListener("lostpointercapture",g),n.addEventListener("dblclick",h=>{h.preventDefault(),d?.()}),n.addEventListener("keydown",h=>{const k=h.shiftKey?r*eo:r,w={ArrowUp:o+k,ArrowRight:o+k,ArrowDown:o-k,ArrowLeft:o-k,PageUp:o+r*10,PageDown:o-r*10,Home:0,End:1};h.key in w&&(h.preventDefault(),p(w[h.key]))});const b={el:n,get value(){return o},get dragging(){return m},set(h){m||(o=c(Number(h)||0),u())},setText(h){h?n.setAttribute("aria-valuetext",h):n.removeAttribute("aria-valuetext")},setLabel(h){n.setAttribute("aria-label",h)},configure(h){typeof h.step=="number"&&h.step>0&&(r=h.step),h.onChange&&(l=h.onChange),h.onReset&&(d=h.onReset)}};return b.setLabel(e.label),b.set(e.value??0),b.setText(e.valueText),il.set(n,b),b}function vp(e){return il.get(e)}const sl=new WeakMap,xp=.2,kp=1.5,$p=.5;function Ep(e,t){const n=String(e??"").trim(),a=Number.parseFloat(n);return Number.isFinite(a)?n.endsWith("ms")?a/1e3:a:t}function to(e,t,n){const a=e.ownerDocument?.defaultView??globalThis;return typeof a.getComputedStyle!="function"?n:Ep(a.getComputedStyle(e).getPropertyValue(U(t)),n)}function Sp(e){const t=e.doc??globalThis.document,n=e.channels===2?2:1,a=t.createElement("div");a.className="nc-meter",a.dataset.ncChannels=String(n);const s=t.createElement("button");s.type="button",s.className="nc-meter-clip",s.dataset.lit="false";const o=t.createElement("div");o.className="nc-meter-bars",o.setAttribute("aria-hidden","true");const r=[];for(let b=0;b<n;b++){const h=t.createElement("span");h.className="nc-meter-bar";const k=t.createElement("span");k.className="nc-meter-peak";const w=t.createElement("span");w.className="nc-meter-rms";const y=t.createElement("span");y.className="nc-meter-hold",h.append(k,w,y),o.append(h),r.push({peak:k,rms:w,hold:y,shown:{peak:-1,rms:-1,hold:-1},level:{peak:0,rms:0},holdAt:0,holdAge:0})}a.append(s,o);let l=e.label,d=e.onClear,c=!1,u=-1,p=-1;const f=()=>{s.dataset.lit=c?"true":"false",s.setAttribute("aria-pressed",c?"true":"false"),s.setAttribute("aria-label",c?`${l} clipped: clear`:`${l} clip light`),s.title=c?"Clipped. Click to clear":"Clip light"},m=(b,h,k,w)=>{const y=Math.round(w*1e3)/1e3;k[h]!==y&&(k[h]=y,b.style.transform=h==="hold"?`translateY(${Math.round((1-y)*1e3)/10}%)`:`scaleY(${y})`)};s.addEventListener("click",()=>{g.clear(),d?.()});const g={el:a,get clipped(){return c},update(b,h){u<0&&(u=to(a,"motion-meter-fall",xp)),p<0&&(p=to(a,"motion-meter-hold",kp));const k=Math.max(0,Math.min(.25,Number(h)||0)),w=u>0?Math.exp(-k/u):0;r.forEach((y,$)=>{const S=b[$]??b[0]??{peak:0,rms:0},x=Math.min(1,Math.max(0,Number(S.peak)||0)),v=Math.min(x,Math.max(0,Number(S.rms)||0));S.over&&g.clip(),y.level.peak=x>=y.level.peak?x:x+(y.level.peak-x)*w,y.level.rms=v>=y.level.rms?v:v+(y.level.rms-v)*w,y.holdAge+=k,x>=y.holdAt?(y.holdAt=x,y.holdAge=0):y.holdAge>p&&(y.holdAt=Math.max(x,y.holdAt-$p*k)),m(y.peak,"peak",y.shown,y.level.peak),m(y.rms,"rms",y.shown,y.level.rms),m(y.hold,"hold",y.shown,y.holdAt),y.hold.dataset.off=y.holdAt<=.001?"true":"false"})},clip(){c||(c=!0,f())},clear(){c=!1,f()},reset(){for(const b of r)b.level.peak=0,b.level.rms=0,b.holdAt=0,b.holdAge=0,m(b.peak,"peak",b.shown,0),m(b.rms,"rms",b.shown,0),m(b.hold,"hold",b.shown,0),b.hold.dataset.off="true"},setLabel(b){l=b,f()},configure(b){b.onClear&&(d=b.onClear)}};return f(),g.reset(),sl.set(a,g),g}function Ap(e){return e?sl.get(e):void 0}const Ee=1e3,Mp=3,Tp=new Set(["freq","q","rate","time","log"]);function Bi(e,t,n){return!e||!Tp.has(e)||!(n>t)?"linear":t>0?"log":"power"}function Gn(e,t,n){return Bi(e,t,n)!=="linear"}function En(e,t,n,a){const s=Number(a);if(!(n>t)||!Number.isFinite(s))return 0;const o=Math.min(n,Math.max(t,s)),r=Bi(e,t,n);if(r==="log")return Math.log(o/t)/Math.log(n/t);const l=(o-t)/(n-t);return r==="power"?Math.cbrt(l):l}function ol(e,t,n,a){const s=Math.min(1,Math.max(0,Number(a)||0)),o=Bi(e,t,n);return o==="log"?t*(n/t)**s:t+(n-t)*(o==="power"?s**Mp:s)}function rl(e,t,n,a){let s=Math.min(n,Math.max(t,e));if(a>0){s=t+Math.round((s-t)/a)*a;const o=Math.min(12,Math.max(0,Math.ceil(-Math.log10(a))+1));s=Number(s.toFixed(o)),s=Math.min(n,Math.max(t,s))}return s}function Hi(e,t,n,a){return Math.round(En(e,t,n,a)*Ee)}function ja(e,t,n,a,s){return rl(ol(e,t,n,Number(a)/Ee),t,n,s)}function Lp(e,t,n=!1){const a=Number(e)||0,s=n?1:Ee/100;let o=null;return t==="ArrowRight"||t==="ArrowUp"?o=a+s:t==="ArrowLeft"||t==="ArrowDown"?o=a-s:t==="PageUp"?o=a+Ee/10:t==="PageDown"?o=a-Ee/10:t==="Home"?o=0:t==="End"&&(o=Ee),o===null?null:Math.min(Ee,Math.max(0,Math.round(o)))}function ll(e,t,n,a,s,o=!1,r){const l=Hi(e,t,n,a);let d=Lp(l,s,o);if(d===null)return null;let c=ja(e,t,n,d,r);const u=Math.sign(d-l),p=rl(Number(a),t,n,r);for(;u!==0&&c===p&&d>0&&d<Ee;)d+=u,c=ja(e,t,n,d,r);return c}const Cp=.03;function no(e){const t=Number(e);return t>0&&Number.isFinite(t)?Math.log1p(t/Cp):0}function Fp(e,t,n,a=n/6){const s=e.some(u=>u===null),o=Math.max(0,n-(s?a:0)),r=e.reduce((u,p,f)=>p===null?u:u+no(t[f]),0),l=r>0?o/r:0,d=e.map(u=>u===null?0:Math.min(o,no(u)*l));if(s){const u=d.reduce((f,m)=>f+m,0),p=e.indexOf(null);d[p]=Math.max(a,n-u)}const c=[0];for(const u of d)c.push(Math.round((c[c.length-1]+u)*100)/100);return s&&(c[c.length-1]=n),c}function Np(e){const t=Math.max(1,e.clientWidth||0),n=Math.max(1,e.clientHeight||0),a=e.ownerDocument.defaultView?.devicePixelRatio||1,s=Math.max(1,Math.floor(t*a)),o=Math.max(1,Math.floor(n*a));(e.width!==s||e.height!==o)&&(e.width=s,e.height=o);const r=e.getContext("2d");return r?.setTransform(a,0,0,a,0,0),{ctx:r,w:t,h:n}}function Ce(e){return Math.max(0,Math.min(1,e))}function cl(e,t){const{ctx:n,w:a,h:s}=Np(e);if(!n)return;n.clearRect(0,0,a,s);const o=Sr(e);if(t.paint==="swatch"){const d=G(e,"accent"),c=G(e,"rhythm.step-cell-on");e.dataset.ncAccent=d,e.dataset.ncStep=c,n.fillStyle=d,n.fillRect(0,0,a/2,s),n.fillStyle=c,n.fillRect(a/2,0,a/2,s);return}if(t.paint==="filter"&&typeof t.hz=="number"){Dp(n,a,s,t,e,o);return}if(t.paint==="filter"){const d=t.mode??"lp",c=G(e,Ar(d)),u=G(e,"divider"),p=Ce(t.cutoff??.5),f=.08+(1-Ce(t.resonance??.2))*.22;n.strokeStyle=u,n.beginPath(),n.moveTo(0,s*.72),n.lineTo(a,s*.72),n.stroke(),n.beginPath();for(let m=0;m<=a;m++){const g=m/Math.max(1,a);let b=0;d==="lp"?b=g<p?1:Math.max(0,1-(g-p)/f):d==="hp"?b=g>p?1:Math.max(0,1-(p-g)/f):b=Math.max(0,1-Math.abs(g-p)/f);const h=s*.78-b*s*.62;m===0?n.moveTo(m,h):n.lineTo(m,h)}n.strokeStyle=c,n.stroke(),n.fillStyle=G(e,"text-sub"),n.font=o,n.fillText(d.toUpperCase(),0,s),e.dataset.ncAccent=c;return}if(t.paint==="envelope"){n.strokeStyle=G(e,"accent");const d=Math.max(0,t.attack??0),c=Math.max(0,t.decay??.4),[u,p,f]=Fp([d,c],t.max??[1,4],a),m=2,g=s-1;n.beginPath(),n.moveTo(u,g),n.lineTo(p,m);const b=Math.max(1,Math.ceil(f-p));for(let h=1;h<=b;h++){const k=h/b;n.lineTo(p+(f-p)*k,g-(g-m)*Math.exp(-4.6*k)*(1-k*.01))}n.lineTo(f,g),n.lineTo(a,g),n.stroke(),e.dataset.ncAccent=n.strokeStyle;return}if(t.paint==="waveform"){const d=Array.isArray(t.peaks)?t.peaks:[],[c,u]=Array.isArray(t.region)?t.region:[0,1],p=G(e,"accent"),f=G(e,"text-sub"),m=s/2;n.fillStyle=G(e,"accent-soft"),n.fillRect(Ce(c)*a,0,(Ce(u)-Ce(c))*a,s),n.strokeStyle=G(e,"divider"),n.beginPath(),n.moveTo(0,m),n.lineTo(a,m),n.stroke();const g=Math.floor(d.length/2);for(let b=0;b<g;b++){const h=(b+.5)/g*a,k=Math.max(-1,Math.min(1,d[b*2]??0)),w=Math.max(-1,Math.min(1,d[b*2+1]??0)),y=(b+.5)/g;n.strokeStyle=y>=c&&y<=u?p:f,n.beginPath(),n.moveTo(h,m-w*(m-1)),n.lineTo(h,m-k*(m-1)+.5),n.stroke()}n.strokeStyle=p;for(const b of[c,u,...Array.isArray(t.markers)?t.markers:[]]){const h=Math.round(Ce(b)*(a-1))+.5;n.beginPath(),n.moveTo(h,0),n.lineTo(h,s),n.stroke()}typeof t.position=="number"&&t.position>=0&&(n.fillStyle=G(e,"text"),n.fillRect(Math.round(Ce(t.position)*(a-1)),0,1,s)),g||(n.fillStyle=f,n.font=o,n.fillText(t.empty??"Empty",0,m+4)),e.dataset.ncAccent=p;return}if(t.paint==="meter"){const d=Ce(t.level??0);n.fillStyle=G(e,"divider"),n.fillRect(0,s*.4,a,s*.2),n.fillStyle=G(e,"accent"),n.fillRect(0,s*.4,a*d,s*.2),e.dataset.ncAccent=n.fillStyle;return}const r=Math.max(1,t.steps??16),l=((t.step??0)%r+r)%r;n.fillStyle=G(e,"rhythm.step-cell-off"),n.fillRect(0,s*.45,a,s*.1),n.fillStyle=G(e,"rhythm.playhead"),n.fillRect(l/r*a,s*.3,Math.max(1,a/r),s*.4),e.dataset.ncAccent=G(e,"accent")}const Pt=20,Ga=2e4,ca=24,ao=-60;function zp(e,t,n,a,s=48e3){const o=2*Math.PI*Math.min(t,s*.49)/s,r=Math.cos(o),l=Math.sin(o)/(2*n);let d,c,u;e==="hp"?[d,c,u]=[(1+r)/2,-(1+r),(1+r)/2]:e==="bp"?[d,c,u]=[l,0,-l]:[d,c,u]=[(1-r)/2,1-r,(1-r)/2];const p=1+l,f=-2*r,m=1-l,g=2*Math.PI*a/s,b=(y,$,S)=>y+$*Math.cos(g)+S*Math.cos(2*g),h=(y,$)=>-(y*Math.sin(g)+$*Math.sin(2*g)),k=Math.hypot(b(d,c,u),h(c,u)),w=Math.hypot(b(p,f,m),h(f,m));return w>0?k/w:0}function Pp(e,t){return Math.log(Math.max(Pt,Math.min(Ga,e))/Pt)/Math.log(Ga/Pt)*t}function io(e,t,n){const a=Math.max(ao,Math.min(ca,e));return t+(ca-a)/(ca-ao)*(n-t)}function Dp(e,t,n,a,s,o){const r=a.mode??"lp",l=G(s,Ar(r)),d=G(s,"divider"),c=G(s,"text-sub"),u=Number.parseFloat(String(o).match(/(\d+(?:\.\d+)?)px/)?.[1]??"10"),p=1,f=Math.max(p+4,n-u-3),m=a.q??Math.SQRT1_2,g=Math.round(io(0,p,f))+.5;e.strokeStyle=d,e.lineWidth=1,e.beginPath(),e.moveTo(0,g),e.lineTo(t,g),e.stroke(),e.beginPath();for(let b=0;b<=t;b++){const h=Pt*(Ga/Pt)**(b/Math.max(1,t)),k=a.open?1:zp(r,a.hz,m,h,a.sampleRate),w=io(20*Math.log10(Math.max(1e-5,k)),p,f);b===0?e.moveTo(b,w):e.lineTo(b,w)}if(e.strokeStyle=l,e.stroke(),!a.open){const b=Math.round(Pp(a.hz,t))+.5;e.strokeStyle=c,e.setLineDash?.([2,3]),e.beginPath(),e.moveTo(b,p),e.lineTo(b,f),e.stroke(),e.setLineDash?.([])}e.fillStyle=c,e.font=o,e.textAlign="left",e.fillText("20 Hz",0,n-1),e.textAlign="right",e.fillText("20 kHz",t,n-1),e.textAlign="left",s.dataset.ncAccent=l,s.dataset.ncFilterHz=String(Math.round(a.hz))}function Fe(e,t){const n=e.ownerDocument,a=n.createElement("span");a.style.position="absolute",a.style.color=`var(--nc-ui-${t})`,e.append(a);const s=n.defaultView.getComputedStyle(a).color;return a.remove(),s}function qp(e){const t=e.ownerDocument,n=t.createElement("span");n.style.fontFamily="var(--nc-ui-font-ui)",n.style.fontSize="var(--nc-ui-label-size)",n.style.fontWeight="var(--nc-ui-label-weight)",e.append(n);const a=t.defaultView.getComputedStyle(n).font;return n.remove(),a}const et=20,Qt=2e4,ji=Math.log(Qt/et),Ua=32,Ip=250,Op=-100,Rp=1200,_p=4.5,so=-6,je=-96,Bp=48,oo=[100,1e3,1e4],Hp=[6,12];function ft(e,t){return Math.log(Math.max(et,Math.min(Qt,e))/et)/ji*t}function hn(e,t){return et*Math.exp(Math.max(0,Math.min(t,e))/Math.max(1,t)*ji)}function Oe(e,t,n,a){const s=t/2-a;return t/2-Math.max(-n,Math.min(n,e))/n*s}function dl(e){return e>=1e3?`${(e/1e3).toFixed(e>=1e4?0:1)} kHz`:`${Math.round(e)} Hz`}const ul=e=>`${e>0?"+":e<0?"−":""}${Math.abs(Math.round(e*10)/10)} dB`;function jp(e,t,n,a){const s=n?3:1,o=d=>({db:Math.max(-a,Math.min(a,e.db+d*s))}),r=d=>({hz:Math.max(e.minHz??et,Math.min(e.maxHz??Qt,e.hz*2**(d*s/6)))}),l=d=>({q:Math.max(e.minQ??.1,Math.min(e.maxQ??20,e.q*1.25**(d*s)))});switch(t){case"ArrowUp":return o(1);case"ArrowDown":return o(-1);case"ArrowRight":return e.moveHz?r(1):o(1);case"ArrowLeft":return e.moveHz?r(-1):o(-1);case"PageUp":return e.moveQ?l(1):null;case"PageDown":return e.moveQ?l(-1):null;case"Delete":case"Backspace":case"Home":return"reset";default:return null}}function Gi(e){return e.kind==="lowshelf"||e.kind==="highshelf"?.5:1}const Gp=60;function Up(e,t,n,a){const s=a?.25:1,o=t*2**(-n*s/Gp);return{q:Math.max(e.minQ??.1,Math.min(e.maxQ??20,o))}}function Vp(e,t,n,a,s,o,r,l,d){const c=d?.25:1,u={},p=Math.max(1,o/2-l);if(u.db=Math.max(-r,Math.min(r,t.db-a*c/p*r/Gi(e))),e.moveHz){const f=t.hz*Math.exp(n*c/Math.max(1,s)*ji);u.hz=Math.max(e.minHz??et,Math.min(e.maxHz??Qt,f))}return u}function Wp(e,t,n,a,s){const o=Math.max(0,n.left)+1,r=Math.min(n.right,s)-1,l=Math.min(t.width*3+a*2,r-o),d=Math.max(o,Math.min(e.left,r-l));return{left:Math.round(d-t.left),top:Math.round(e.top-t.top),width:Math.round(l)}}const K=new WeakMap;function Kp(e,t){const n=document.createElement("div");n.className="nc-eq",n.dataset.ncId=e.id,n.dataset.ncEq="",n.setAttribute("role","group");const a=document.createElement("div");a.className="nc-eq-plot";const s=document.createElement("canvas");s.className="nc-eq-spectrum",s.setAttribute("aria-hidden","true");const o=document.createElement("canvas");o.className="nc-eq-curve",o.setAttribute("aria-hidden","true");const r=document.createElement("span");r.className="nc-eq-tip",r.setAttribute("aria-hidden","true"),r.hidden=!0,a.append(s,o);for(const d of e.bands)a.append(Yp(n,d,t));a.append(r),a.addEventListener("click",d=>{if(!gl(n)||d.button>0)return;const c=ml(n)?.querySelector("[data-nc-max-toggle]");c instanceof HTMLElement&&c.click()}),n.append(a);const l=document.createElement("i");return l.className="nc-token-probe",l.dataset.ncProbe="",n.append(l),K.set(n,{control:e,cache:null,spec:null,active:null}),pl(n,e),n}function Ui(e,t){return[...e.querySelectorAll(".nc-eq-node")].find(n=>n.dataset.band===t)??null}function Yp(e,t,n){const a=document.createElement("div");a.className="nc-eq-node",a.tabIndex=0,a.dataset.band=t.id,a.setAttribute("role","slider"),a.setAttribute("aria-orientation","vertical");const s=()=>{const c=n(e);return c?.type==="eqGraph"?c:null},o=()=>s()?.bands.find(c=>c.id===t.id)??null;let r=null;a.addEventListener("pointerdown",c=>{if(c.button!==0)return;const u=o();if(!u)return;c.preventDefault(),a.focus({preventScroll:!0}),a.setPointerCapture?.(c.pointerId);const p=c.ctrlKey&&u.moveQ===!0;r={id:c.pointerId,x:c.clientX,y:c.clientY,start:{hz:u.hz,db:u.db,q:u.q},q:p},a.dataset.drag=p?"q":"true",Ne(e,t.id),da(e,t.id)}),a.addEventListener("pointermove",c=>{if(!r||c.pointerId!==r.id)return;const u=s(),p=o(),f=K.get(e);if(!u||!p)return;if(r.q)return u.onBand(p.id,Up(p,r.start.q,c.clientY-r.y,c.shiftKey));if(!f?.box)return;const{w:m,h:g,pad:b}=f.box;u.onBand(p.id,Vp(p,r.start,c.clientX-r.x,c.clientY-r.y,m,g,u.range??18,b,c.shiftKey))});const l=c=>{!r||c.pointerId!==r.id||(r=null,delete a.dataset.drag,e.ownerDocument.activeElement!==a&&!a.matches(":hover")&&Ne(e,null))};a.addEventListener("pointerup",l),a.addEventListener("pointercancel",l),a.addEventListener("contextmenu",c=>c.preventDefault()),a.addEventListener("dblclick",c=>{c.preventDefault(),s()?.onReset?.(t.id)}),a.addEventListener("keydown",c=>{const u=s(),p=o();if(!u||!p)return;const f=jp(p,c.key,c.shiftKey,u.range??18);f&&(c.preventDefault(),f==="reset"?u.onReset?.(p.id):u.onBand(p.id,f),Ne(e,p.id))});let d=null;return a.addEventListener("wheel",c=>{const u=s(),p=o();if(!u||!p?.moveQ)return;c.preventDefault();const f=c.timeStamp;(!d||f-d.t>400)&&(d={q:p.q,t:f});const m=c.deltaMode===1?c.deltaY*16:c.deltaMode===2?c.deltaY*400:c.deltaY;d.q=Math.max(p.minQ??.1,Math.min(p.maxQ??20,d.q*2**(-m/240))),d.t=f,u.onBand(p.id,{q:d.q}),Ne(e,p.id)},{passive:!1}),a.addEventListener("pointerenter",()=>Ne(e,t.id)),a.addEventListener("focus",()=>{Ne(e,t.id),da(e,t.id)}),a.addEventListener("pointerleave",()=>{!r&&e.ownerDocument.activeElement!==a&&Ne(e,null)}),a.addEventListener("blur",()=>{r||Ne(e,null),K.get(e)?.linkedBand===t.id&&da(e,null)}),a}function da(e,t){const n=K.get(e);if(!n)return;for(const r of n.linked??[])delete r.dataset.ncEqLinked,r.style.removeProperty("--nc-eq-tone");n.linked=[],n.linkedBand=t;const a=t?n.control.bands.find(r=>r.id===t):null;if(!a?.targets?.length)return;const s=e.ownerDocument,o=Ui(e,t)?.dataset.tone;for(const r of a.targets){const l=s.getElementById(r),d=l?.closest("[data-nc-slider], .nc-ctl")??l?.parentElement;!(d instanceof HTMLElement)||n.linked.includes(d)||(d.dataset.ncEqLinked="",o&&d.style.setProperty("--nc-eq-tone",`var(--nc-ui-eq-band-${o})`),n.linked.push(d))}}function Ne(e,t){const n=K.get(e);if(!n)return;const a=n.active!==t;n.active=t,a?vt(e):Vi(e)}function Vi(e){const t=K.get(e),n=e.querySelector(".nc-eq-tip");if(!t||!(n instanceof HTMLElement))return;const a=t.active?t.control.bands.find(b=>b.id===t.active):null;for(const b of e.querySelectorAll(".nc-eq-node"))b instanceof HTMLElement&&(a&&b.dataset.band===a.id?b.dataset.active="true":delete b.dataset.active);if(!a||!t.box){n.hidden=!0;return}const s=[dl(a.hz),ul(a.db)];a.kind==="peak"?s.push(`Q ${a.q.toFixed(1)}`):s.push(a.kind==="lowshelf"?"shelf below":"shelf above");const o=n.ownerDocument.createElement("span");o.className="nc-eq-tip-name",o.textContent=a.label,n.replaceChildren(o,...s.map(b=>{const h=n.ownerDocument.createElement("span");return h.textContent=b,h})),n.dataset.tone=String(Wi(t.control,a)),n.hidden=!1;const{w:r,h:l,pad:d}=t.box,c=ft(a.hz,r),u=Oe(a.db*Gi(a),l,t.control.range??18,d),p=n.offsetWidth,f=n.offsetHeight,m=Math.max(0,Math.min(r-p,c-p/2)),g=u-f-d*1.5>=0?u-f-d*1.5:Math.min(l-f,u+d*1.5);n.style.left=`${Math.round(m)}px`,n.style.top=`${Math.round(g)}px`}const ro={low:1,mid:2,high:3,lowmid:4,highmid:5};function Wi(e,t){return t&&ro[t.id]?ro[t.id]:Math.max(0,e.bands.indexOf(t))%5+1}function pl(e,t){const n=K.get(e);if(!n)return;n.control=t,e.setAttribute("aria-label",t.label??"EQ curve"),t.help?e.setAttribute("data-nc-help",t.help):e.removeAttribute("data-nc-help"),e.dataset.on=t.on===!1?"false":"true",Ki(e);const a=t.range??18;t.bands.forEach(s=>{const o=Ui(e,s.id);o instanceof HTMLElement&&(o.dataset.tone=String(Wi(t,s)),o.dataset.kind=s.kind,o.setAttribute("aria-label",`${s.label} band`),o.setAttribute("aria-valuemin",String(-a)),o.setAttribute("aria-valuemax",String(a)),o.setAttribute("aria-valuenow",String(s.db)),o.setAttribute("aria-valuetext",s.valueText??`${ul(s.db)}, ${dl(s.hz)}`),o.setAttribute("aria-keyshortcuts",s.moveQ?"ArrowUp ArrowDown ArrowLeft ArrowRight PageUp PageDown Delete":"ArrowUp ArrowDown Delete"),s.help?o.setAttribute("data-nc-help",s.help):o.removeAttribute("data-nc-help"))}),vt(e),nh(e)}function hl(e){const t=Math.max(1,e.clientWidth||0),n=Math.max(1,e.clientHeight||0),a=e.ownerDocument.defaultView?.devicePixelRatio||1,s=Math.max(1,Math.round(t*a)),o=Math.max(1,Math.round(n*a));(e.width!==s||e.height!==o)&&(e.width=s,e.height=o);const r=e.getContext("2d");return r?.setTransform(a,0,0,a,0,0),{ctx:r,w:t,h:n}}function fl(e){return{curve:Fe(e,"eq-curve"),fill:Fe(e,"eq-fill"),quiet:Fe(e,"text-sub"),grid:Fe(e,"eq-grid"),zero:Fe(e,"divider"),label:Fe(e,"text-sub"),spectrum:Fe(e,"eq-spectrum"),bands:[1,2,3,4,5].map(t=>Fe(e,`eq-band-${t}`))}}function Xp(e,t){return`${t}|${e.sampleRate??""}|${e.bands.map(n=>`${n.id}:${n.hz}:${n.db}:${n.q}`).join(",")}`}function vt(e){K.has(e)&&Ki(e);const t=K.get(e),n=e.querySelector(".nc-eq-curve");if(!t||!(n instanceof HTMLCanvasElement)||!e.isConnected)return;const a=t.control,{ctx:s,w:o,h:r}=hl(n);if(!s)return;const l=Math.max(8,Math.round(r*.06)),d=a.range??18;t.box={w:o,h:r,pad:l},t.colours=fl(e);const c=t.colours,u=Xp(a,o);if(!t.cache||t.cache.key!==u){const $=Math.max(64,Math.ceil(o)+1),S=new Float64Array($);for(let v=0;v<$;v++)S[v]=hn(v/($-1)*o,o);let x=null;try{x=typeof a.response=="function"?a.response(S):null}catch{x=null}t.cache={key:u,freqs:S,total:x?.total??new Float64Array($),bands:x?.bands??[]}}s.clearRect(0,0,o,r);const p=qp(e),f=a.on!==!1;Qp(s,o,r,d,l,c,p);const{freqs:m,total:g,bands:b}=t.cache,h=Array.from(m,$=>ft($,o)),k=Oe(0,r,d,l);b.forEach(($,S)=>{if(!$||!$.some(E=>Math.abs(E)>.05))return;const x=f?c.bands[Wi(a,a.bands[S])-1]:c.quiet,v=Array.from($,E=>Oe(E,r,d,l));s.save(),t.active&&a.bands[S]?.id===t.active&&(s.globalAlpha=.14,s.fillStyle=x,lo(s,h,v,k)),s.globalAlpha=f?.75:.4,s.strokeStyle=x,s.lineWidth=.75,ua(s,h,v),s.restore()});const w=Array.from(g,$=>Oe($,r,d,l)),y=f?c.curve:c.quiet;s.save(),s.fillStyle=f?c.fill:c.quiet,s.globalAlpha=f?.2:.08,lo(s,h,w,k),s.restore(),s.save(),s.strokeStyle=f?c.fill:y,s.lineJoin="round",s.lineCap="round",f&&(s.globalAlpha=.16,s.lineWidth=4,ua(s,h,w)),s.globalAlpha=1,s.strokeStyle=y,s.lineWidth=1.25,ua(s,h,w),s.restore(),Zp(e),Vi(e)}function Qp(e,t,n,a,s,o,r){e.save(),e.lineWidth=1;for(let d=10;d<=1e4;d*=10)for(let c=1;c<=9;c++){const u=d*c;if(u<et||u>Qt)continue;const p=Math.round(ft(u,t))+.5;e.globalAlpha=oo.includes(u)?.9:.35,e.strokeStyle=o.grid,e.beginPath(),e.moveTo(p,0),e.lineTo(p,n),e.stroke()}for(const d of Hp)if(!(d>a))for(const c of[1,-1]){const u=Math.round(Oe(d*c,n,a,s))+.5;e.globalAlpha=d===12?.75:.4,e.strokeStyle=o.grid,e.beginPath(),e.moveTo(0,u),e.lineTo(t,u),e.stroke()}e.globalAlpha=1,e.strokeStyle=o.zero;const l=Math.round(Oe(0,n,a,s))+.5;e.beginPath(),e.moveTo(0,l),e.lineTo(t,l),e.stroke(),e.font=r,e.fillStyle=o.label,e.globalAlpha=.9,e.textBaseline="bottom",e.textAlign="left";for(const d of oo){const c=d>=1e3?`${d/1e3}k`:String(d),u=e.measureText(c).width,p=ft(d,t)+3;e.fillText(c,p+u+2>t?ft(d,t)-u-3:p,n-2)}e.textBaseline="bottom",e.textAlign="right";for(const d of[12,0,-12]){if(Math.abs(d)>a)continue;const c=Oe(d,n,a,s);e.fillText(d>0?`+${d}`:d<0?`−${-d}`:"0",t-3,Math.round(c)-1)}e.restore()}function Sn(e,t,n){e.moveTo(t[0],n[0]);for(let a=1;a<t.length-1;a++){const s=(t[a]+t[a+1])/2,o=(n[a]+n[a+1])/2;e.quadraticCurveTo(t[a],n[a],s,o)}e.lineTo(t[t.length-1],n[n.length-1])}function ua(e,t,n){e.beginPath(),Sn(e,t,n),e.stroke()}function lo(e,t,n,a){e.beginPath(),Sn(e,t,n),e.lineTo(t[t.length-1],a),e.lineTo(t[0],a),e.closePath(),e.fill()}function ml(e){return e.closest("[data-nc-maxable]")}function Jp(e){const t=e.ownerDocument?.defaultView;try{return!!t?.matchMedia?.("(hover: hover) and (pointer: fine)").matches}catch{return!1}}function gl(e){const t=ml(e);return!!t&&!t.hasAttribute("data-nc-max")&&!Jp(e)}function Ki(e){const t=gl(e);t?e.dataset.locked="":delete e.dataset.locked;for(const n of e.querySelectorAll(".nc-eq-node"))n instanceof HTMLElement&&(n.setAttribute("tabindex",t?"-1":"0"),t?n.setAttribute("aria-hidden","true"):n.removeAttribute("aria-hidden"));if(t){const n=K.get(e);n?.active&&(n.active=null,Vi(e))}return t}function Zp(e){Ki(e);const t=K.get(e);if(!t?.box)return;const{w:n,h:a,pad:s}=t.box,o=t.control.range??18;for(const r of t.control.bands){const l=Ui(e,r.id);l instanceof HTMLElement&&(l.style.left=`${ft(r.hz,n).toFixed(1)}px`,l.style.top=`${Oe(r.db*Gi(r),a,o,s).toFixed(1)}px`)}}function eh(e,t,n,a){const s=a/2/n,o=new Float32Array(e),r=new Float32Array(e),l=new Float32Array(e);for(let d=0;d<e;d++){const c=(d-.5)/(e-1)*t,u=(d+.5)/(e-1)*t,p=hn(c,t),f=hn(u,t),m=hn(d/(e-1)*t,t);o[d]=Math.min(n-1,p/s),r[d]=Math.min(n-1,f/s),l[d]=_p*Math.log2(m/1e3)}return{lo:o,hi:r,tilt:l}}function th(e,t,n){const a=Math.floor(t),s=Math.ceil(n);if(s-a<=1){const r=t-a,l=e[a]??-1/0,d=e[Math.min(e.length-1,a+1)]??l;return l+(d-l)*r}let o=-1/0;for(let r=a;r<=s&&r<e.length;r++)e[r]>o&&(o=e[r]);return o}function nh(e){const t=K.get(e);if(t){if(!t.control.spectrum){yl(e);return}if(!t.spec){t.spec={analyser:null,buf:null,disp:null,map:null,raf:0,timer:0,last:0,loud:0,visible:!1,io:null};const a=e.ownerDocument.defaultView?.IntersectionObserver;a?(t.spec.io=new a(s=>{const o=K.get(e)?.spec;o&&(o.visible=s.some(r=>r.isIntersecting),Va(e))}),t.spec.io.observe(e)):t.spec.visible=!0}Va(e)}}function Va(e){const t=K.get(e),n=t?.spec;if(!n)return;const a=e.ownerDocument;if(!(e.isConnected&&n.visible&&a.visibilityState!=="hidden"&&!!t.control.spectrum)){bl(e);return}if(!n.analyser){if(n.source=t.control.spectrum,n.analyser=n.source.open?.()??null,!n.analyser)return;n.buf=new Float32Array(n.analyser.frequencyBinCount),n.loud=Wa(e),n.onVis||(n.onVis=()=>Va(e),a.addEventListener("visibilitychange",n.onVis))}!n.raf&&!n.timer&&Ka(e,!1)}function Wa(e){return e.ownerDocument.defaultView?.performance?.now()??Date.now()}function Ka(e,t){const n=K.get(e)?.spec,a=e.ownerDocument.defaultView;!n||!a||(t?n.timer=a.setTimeout(()=>(n.timer=0,pa(e,Wa(e))),Ip):typeof a.requestAnimationFrame=="function"?n.raf=a.requestAnimationFrame(s=>(n.raf=0,pa(e,s))):n.timer=a.setTimeout(()=>(n.timer=0,pa(e,Wa(e))),Ua))}function bl(e){const t=K.get(e)?.spec;if(!t)return;const n=e.ownerDocument.defaultView;t.raf&&n?.cancelAnimationFrame?.(t.raf),t.timer&&n?.clearTimeout(t.timer),t.raf=0,t.timer=0,t.analyser&&(t.source?.close?.(),t.analyser=null,t.source=null),t.disp&&t.disp.fill(-1/0);const a=e.querySelector(".nc-eq-spectrum");a instanceof HTMLCanvasElement&&a.getContext("2d")?.clearRect(0,0,a.width,a.height)}function yl(e){const t=K.get(e)?.spec;if(!t)return;bl(e),t.io?.disconnect(),t.onVis&&e.ownerDocument.removeEventListener("visibilitychange",t.onVis);const n=K.get(e);n&&(n.spec=null)}function pa(e,t){const n=K.get(e),a=n?.spec;if(!n||!a)return;if(!e.isConnected){yl(e);return}if(!a.analyser)return;if(t-a.last<Ua-4&&!a.idle){Ka(e,!1);return}const s=a.last?Math.min(.25,(t-a.last)/1e3):Ua/1e3;a.last=t;const o=e.querySelector(".nc-eq-spectrum");if(!(o instanceof HTMLCanvasElement))return;const{ctx:r,w:l,h:d}=hl(o);if(!r)return;const c=Math.max(16,Math.round(l/2)),u=a.analyser.context?.sampleRate??n.control.sampleRate??48e3;(!a.map||a.map.cols!==c||a.map.w!==l||a.map.sr!==u)&&(a.map={cols:c,w:l,sr:u,...eh(c,l,a.buf.length,u)},a.disp=new Float32Array(c).fill(-1/0)),a.analyser.getFloatFrequencyData(a.buf);let p=-1/0;const f=Bp*s,{lo:m,hi:g,tilt:b}=a.map;for(let k=0;k<c;k++){const w=th(a.buf,m[k],g[k]);w>p&&(p=w);const y=w+b[k],$=a.disp[k]-f;a.disp[k]=y>$?y:$}p>Op&&(a.loud=t);const h=t-a.loud>Rp;r.clearRect(0,0,l,d),(!h||a.disp.some(k=>k>je))&&ah(r,l,d,a.disp,n.colours??fl(e)),a.idle=h&&!a.disp.some(k=>k>je),Ka(e,a.idle)}function ah(e,t,n,a,s){const o=a.length,r=new Array(o),l=new Array(o),d=c=>{const u=a[Math.max(0,Math.min(o-1,c))];return Number.isFinite(u)?u:je};for(let c=0;c<o;c++){const u=d(c)*.36+(d(c-1)+d(c+1))*.22+(d(c-2)+d(c+2))*.1,p=(Math.max(je,Math.min(so,Number.isFinite(u)?u:je))-je)/(so-je);r[c]=c/(o-1)*t,l[c]=n-p*n}e.save(),e.fillStyle=s.spectrum,e.globalAlpha=.13,e.beginPath(),Sn(e,r,l),e.lineTo(t,n),e.lineTo(0,n),e.closePath(),e.fill(),e.globalAlpha=.32,e.strokeStyle=s.spectrum,e.lineWidth=1,e.beginPath(),Sn(e,r,l),e.stroke(),e.restore()}const ie=new WeakMap,ih=450,sh=6,oh=33,ha=24,rh="http://www.w3.org/2000/svg";function lh(e,t){const n=1-e/Math.max(1,t);return Math.round(Math.max(0,Math.min(1,n))*100)/100}function ch(e,t){for(let n=0;n<t.length;n++)if(e<t[n])return n;return t.length-1}function dh(e,t,n,a,s){const o=e.slice();if(t===a)return o[a]=s,o;const r=t<a?1:-1;for(let l=t;l!==a+r;l+=r){const d=(l-t)/(a-t);o[l]=Math.round((n+(s-n)*d)*100)/100}return o}function uh(e,t){const n=e.steps[t],a=(e.shapes??[]).find(o=>o.value===n.shape),s=e.played!==void 0&&t>=e.played?", not playing":"";return`Step ${t+1} of ${e.steps.length}: ${Math.round(n.level*100)}%${a?`, ${a.label}`:""}${s}`}function Ge(e,t){const n=document.createElementNS(rh,e);for(const[a,s]of Object.entries(t))n.setAttribute(a,String(s));return n}function wl(e){const t=Ge("svg",{class:"nc-lsteps-ico",viewBox:"0 0 20 10","aria-hidden":"true",focusable:"false"});return t.append(Ge("path",{d:e})),t}function ph(e,t){const n=document.createElement("div");n.className="nc-lsteps",n.dataset.ncId=e.id,n.dataset.ncLsteps="",n.setAttribute("role","group");const a=document.createElement("div");a.className="nc-lsteps-plot",a.tabIndex=0,a.setAttribute("role","slider"),a.setAttribute("aria-orientation","vertical"),a.setAttribute("aria-valuemin","0"),a.setAttribute("aria-valuemax","100"),a.setAttribute("aria-keyshortcuts","ArrowLeft ArrowRight ArrowUp ArrowDown PageUp PageDown Enter");const s=document.createElement("div");s.className="nc-lsteps-axis",s.setAttribute("aria-hidden","true");const o=document.createElement("div");o.className="nc-lsteps-shapes",o.setAttribute("role","tablist");const r=document.createElement("div");r.className="nc-lsteps-pick",r.setAttribute("role","menu"),r.hidden=!0,n.append(a,s,o,r);const l=document.createElement("i");l.className="nc-token-probe",l.dataset.ncProbe="",n.append(l);const d={control:e,lookup:t,focus:0,drag:null,timer:0,loop:0,last:-2,lastLocked:null,count:-1,shapeKey:"",outside:null};return ie.set(n,d),fh(n,a),mh(n,r),vl(n,e),n}function re(e){const t=ie.get(e),n=t?.lookup?.(e);return n?.type==="levelSteps"?n:t?.control}function hh(e){return[...e.querySelectorAll(".nc-lsteps-step")].map(t=>t.getBoundingClientRect().right)}function fa(e,t){const a=(e.querySelector(".nc-lsteps-step")??e).getBoundingClientRect(),s=hh(e);return{i:ch(t.clientX,s),level:lh(t.clientY-a.top,a.height)}}function fh(e,t){const n=ie.get(e),a=()=>{n.timer&&(clearTimeout(n.timer),n.timer=0)};t.addEventListener("pointerdown",o=>{const r=re(e);if(!r||o.button>0||!r.steps.length)return;o.preventDefault(),An(e),t.setPointerCapture?.(o.pointerId);const l=fa(t,o),d=r.steps.map(c=>c.level);n.drag={id:o.pointerId,x:o.clientX,y:o.clientY,start:d,levels:d,i:l.i,level:l.level,moved:!1,long:!1},n.focus=l.i,co(e,l.i,l.level,l.i,l.level,!1),a(),n.timer=setTimeout(()=>{n.timer=0;const c=n.drag;!c||c.moved||(c.long=!0,re(e)?.onLevels(c.start.slice(),!0),ma(e,c.i))},ih)}),t.addEventListener("pointermove",o=>{const r=n.drag;if(!r||r.id!==o.pointerId||r.long||!r.moved&&Math.hypot(o.clientX-r.x,o.clientY-r.y)<sh)return;r.moved=!0,a();const l=fa(t,o);co(e,r.i,r.level,l.i,l.level,!1),r.i=l.i,r.level=l.level});const s=o=>{const r=n.drag;!r||r.id!==o.pointerId||(a(),n.drag=null,t.releasePointerCapture?.(o.pointerId),r.long||re(e)?.onLevels(r.levels.slice(),!0),Ya(e,-1))};t.addEventListener("pointerup",s),t.addEventListener("pointercancel",o=>{const r=n.drag;!r||r.id!==o.pointerId||(a(),n.drag=null,r.long||re(e)?.onLevels(r.start.slice(),!0),Ya(e,-1))}),t.addEventListener("contextmenu",o=>{re(e)?.onShape&&(o.preventDefault(),ma(e,fa(t,o).i))}),t.addEventListener("keydown",o=>{const r=re(e);if(!r||!r.steps.length)return;const l=r.steps.length,d=Math.min(n.focus,l-1),c=r.steps[d].level,u=p=>{const f=r.steps.map(m=>m.level);f[d]=Math.round(Math.max(0,Math.min(1,p))*100)/100,r.onLevels(f,!0)};switch(o.key){case"ArrowLeft":n.focus=(d-1+l)%l;break;case"ArrowRight":n.focus=(d+1)%l;break;case"ArrowUp":u(c+(o.shiftKey?.01:.05));break;case"ArrowDown":u(c-(o.shiftKey?.01:.05));break;case"PageUp":u(c+.25);break;case"PageDown":u(c-.25);break;case"Home":u(1);break;case"End":u(0);break;case"Enter":case" ":if(!r.onShape)return;ma(e,d);break;default:return}o.preventDefault(),Xa(e)}),t.addEventListener("focus",()=>Xa(e)),t.addEventListener("blur",()=>{for(const o of t.querySelectorAll("[data-focus]"))o.removeAttribute("data-focus")})}function co(e,t,n,a,s,o){const l=ie.get(e).drag;l&&(l.levels=dh(l.levels,t,n,a,s),Ya(e,a,l.levels[a]),re(e)?.onLevels(l.levels.slice(),o))}function Ya(e,t,n){for(const a of e.querySelectorAll(".nc-lsteps-step"))Number(a.dataset.i)===t?(a.dataset.dragging="true",a.dataset.level=`${Math.round(n*100)}%`):a.removeAttribute("data-dragging")}function Xa(e){const t=ie.get(e),n=e.querySelector(".nc-lsteps-plot"),a=re(e);if(!n||!a)return;for(const o of n.querySelectorAll(".nc-lsteps-step"))Number(o.dataset.i)===t.focus?o.dataset.focus="true":o.removeAttribute("data-focus");const s=Math.min(t.focus,a.steps.length-1);n.setAttribute("aria-valuenow",String(Math.round((a.steps[s]?.level??0)*100))),n.setAttribute("aria-valuetext",uh(a,s))}function mh(e,t){t.addEventListener("keydown",n=>{if(n.key==="Escape"){n.preventDefault(),An(e,!0);return}const a=[...t.querySelectorAll("button")],s=a.indexOf(n.target);(n.key==="ArrowRight"||n.key==="ArrowDown")&&(n.preventDefault(),a[(s+1)%a.length]?.focus()),(n.key==="ArrowLeft"||n.key==="ArrowUp")&&(n.preventDefault(),a[(s-1+a.length)%a.length]?.focus())}),ie.get(e).outside=n=>{!t.hidden&&!t.contains(n.target)&&An(e)}}function ma(e,t){const n=re(e),a=e.querySelector(".nc-lsteps-pick"),s=e.querySelector(".nc-lsteps-plot");if(!n?.onShape||!a||!s)return;const o=ie.get(e);o.focus=t,a.textContent="";const r=document.createElement("span");r.className="nc-lsteps-pick-head",r.textContent=`Step ${t+1}`,a.append(r);for(const m of n.shapes??[]){const g=document.createElement("button");g.type="button",g.setAttribute("role","menuitemradio"),g.setAttribute("aria-checked",n.steps[t]?.shape===m.value?"true":"false"),m.icon&&g.append(wl(m.icon)),g.append(document.createTextNode(m.label)),g.addEventListener("click",()=>{re(e)?.onShape?.(t,m.value),An(e,!0)}),a.append(g)}a.setAttribute("aria-label",`Shape of step ${t+1}`),a.hidden=!1,e.ownerDocument.addEventListener("pointerdown",o.outside,!0);const l=s.querySelector(`.nc-lsteps-step[data-i="${t}"]`),d=e.getBoundingClientRect(),c=l?.getBoundingClientRect(),u=a.getBoundingClientRect().width,p=c?c.left+c.width/2-d.left:0,f=Math.max(0,Math.min(d.width-u,p-u/2));a.style.setProperty("--nc-lsteps-pick-x",`${Math.round(f)}px`),a.querySelector('[aria-checked="true"]')?.focus?.()??a.querySelector("button")?.focus?.()}function An(e,t=!1){const n=e.querySelector(".nc-lsteps-pick");!n||n.hidden||(e.ownerDocument.removeEventListener("pointerdown",ie.get(e).outside,!0),n.hidden=!0,n.textContent="",t&&e.querySelector(".nc-lsteps-plot")?.focus?.())}function gh(e,t){const n=ie.get(e),a=e.querySelector(".nc-lsteps-plot"),s=e.querySelector(".nc-lsteps-axis");if(n.count!==t){n.count=t,a.textContent="",s.textContent="";for(let o=0;o<t;o++){const r=document.createElement("div");r.className="nc-lsteps-step",r.dataset.i=String(o),o%4===0&&o>0&&(r.dataset.beat="true");const l=Ge("svg",{viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":"true",focusable:"false"});l.append(Ge("rect",{class:"nc-lsteps-level",x:0,y:100,width:100,height:0}),Ge("path",{class:"nc-lsteps-env",d:""}),Ge("path",{class:"nc-lsteps-top",d:""}),Ge("line",{class:"nc-lsteps-floor",x1:0,y1:100,x2:100,y2:100})),r.append(l),a.append(r);const d=document.createElement("span");o%4===0&&(d.textContent=String(o+1)),o%4===0&&o>0&&(d.dataset.beat="true"),s.append(d)}}}function vl(e,t){const n=ie.get(e);if(!n)return;n.control=t;const a=t.steps.length;gh(e,a),e.setAttribute("aria-label",t.label??"Steps"),t.help?e.setAttribute("data-nc-help",t.help):e.removeAttribute("data-nc-help"),e.dataset.on=t.on===!1?"false":"true";const s=e.querySelector(".nc-lsteps-plot");s.setAttribute("aria-label",t.label??"Steps");const o=Math.max(.5,Math.min(.75,t.swing??.5)),r=s.querySelectorAll(".nc-lsteps-step"),l=e.querySelectorAll(".nc-lsteps-axis > span");t.steps.forEach((m,g)=>{const b=r[g];if(!b)return;const h=String((g%2?1-o:o)*2);b.style.setProperty("--nc-lsteps-grow",h),l[g]?.style.setProperty("--nc-lsteps-grow",h),t.played!==void 0&&g>=t.played?b.dataset.out="true":b.removeAttribute("data-out"),b.dataset.zero=m.level<=0?"true":"false";const w=Math.max(0,Math.min(1,m.level)),y=b.querySelector(".nc-lsteps-level");y.setAttribute("y",String(100-w*100)),y.setAttribute("height",String(w*100));const $=t.curve?t.curve(g,ha):null;let S="M0 100",x="";for(let v=0;v<=ha;v++){const E=$?Math.max(0,Math.min(1,$[v]??w)):w,M=v/ha*100,L=100-E*100;S+=` L${M.toFixed(2)} ${L.toFixed(2)}`,x+=`${v?" L":"M"}${M.toFixed(2)} ${L.toFixed(2)}`}b.querySelector(".nc-lsteps-env").setAttribute("d",`${S} L100 100 Z`),b.querySelector(".nc-lsteps-top").setAttribute("d",x)});const d=e.querySelector(".nc-lsteps-shapes"),c=(t.shapes??[]).map(m=>`${m.value}:${m.label}`).join();if(c!==n.shapeKey){n.shapeKey=c,d.textContent="";for(const m of t.shapes??[]){const g=document.createElement("button");g.type="button",g.className="nc-lsteps-shape",g.setAttribute("role","tab"),g.dataset.shape=String(m.value),m.icon&&g.append(wl(m.icon)),g.append(document.createTextNode(m.label)),g.addEventListener("click",()=>re(e)?.onShapeAll?.(m.value)),d.append(g)}}d.hidden=!(t.shapes?.length&&t.onShapeAll),d.setAttribute("aria-label",t.shapesLabel??"Shape of every step");const u=t.played??a,p=t.steps[0]?.shape,f=t.steps.slice(0,u).every(m=>m.shape===p);for(const m of d.querySelectorAll(".nc-lsteps-shape")){const g=f&&m.dataset.shape===String(p);m.setAttribute("aria-selected",g?"true":"false"),m.tabIndex=g||!f&&m===d.firstElementChild?0:-1}n.focus>=a&&(n.focus=0),Xa(e),n.last=-2,bh(e)}function bh(e){const t=ie.get(e),n=e.ownerDocument?.defaultView;if(!t||t.loop||!t.control.playhead||!n?.requestAnimationFrame){t&&!t.control.playhead&&ga(e,null);return}let a=0;const s=o=>{if(t.loop=0,!e.isConnected||!t.control.playhead){ga(e,null);return}o-a>=oh&&(a=o,ga(e,t.control.playhead())),t.loop=n.requestAnimationFrame(s)};t.loop=n.requestAnimationFrame(s)}function ga(e,t){const n=ie.get(e),a=t&&Number.isInteger(t.step)?t.step:-1,s=!!t?.locked;if(!(n.last===a&&n.lastLocked===s)){n.last=a,n.lastLocked=s;for(const o of e.querySelectorAll(".nc-lsteps-step"))Number(o.dataset.i)===a?(o.dataset.playhead="true",o.dataset.locked=s?"true":"false"):(o.removeAttribute("data-playhead"),o.removeAttribute("data-locked"));e.dataset.free=t&&!s?"true":"false"}}const uo=-48,yh=-1,wh=10**(yh/20),Qa=32,vh=250,xh=1200,kh=.2,xl=1.5;function $h(e){const t=Number(e);if(!(t>0))return 0;const n=(20*Math.log10(t)-uo)/-uo;return n<=0?0:n>=1?1:n}function Eh(e=globalThis.document){const t=e.createElement("span");t.className="nc-fx-level",t.setAttribute("aria-hidden","true"),t.dataset.ncRows="2";for(const n of["in","out"]){const a=e.createElement("span");a.className="nc-fx-level-bar",a.dataset.ncLevel=n;const s=e.createElement("span");s.className="nc-fx-level-fill",a.append(s),t.append(a)}return t}const Mn=new WeakMap,po=new WeakMap;function ho(e,t,n){const a=e.ownerDocument?.defaultView;if(typeof a?.getComputedStyle!="function")return n;const s=String(a.getComputedStyle(e).getPropertyValue(`--nc-ui-${t}`)??"").trim(),o=Number.parseFloat(s);return Number.isFinite(o)?s.endsWith("ms")?o/1e3:o:n}function Sh(e){let t=po.get(e);if(t)return t;const n=e.defaultView;t={doc:e,recs:new Set,io:null,raf:0,timer:0,last:0,loud:0,idle:!1,frames:0};const a=n?.IntersectionObserver;return a&&(t.io=new a(s=>{for(const o of s){const r=Mn.get(o.target);r&&(r.seen.set(o.target,o.isIntersecting),Dt(r))}ut(t)})),e.addEventListener("visibilitychange",()=>{for(const s of t.recs)Dt(s);ut(t)}),po.set(e,t),t}const kl=e=>e.els.some(t=>t.isConnected);function Ah(e){if(!e.loop.io)return kl(e);for(const t of e.els)if(e.seen.get(t)===!0&&t.isConnected)return!0;return!1}function Dt(e){const t=!e.dead&&!!e.source&&Ah(e)&&e.loop.doc.visibilityState!=="hidden";if(t&&!e.open){const n=typeof e.source.open=="function"?e.source.open():!0;e.open=n!==!1,e.open&&(e.loop.loud=Yi(e.loop))}else!t&&e.open&&(e.open=!1,e.source?.close?.(),ei(e))}function Yi(e){return e.doc.defaultView?.performance?.now()??Date.now()}function ut(e){let t=!1;for(const n of e.recs)n.open&&(t=!0);if(!t){$l(e);return}e.idle&&e.timer&&(e.doc.defaultView?.clearTimeout(e.timer),e.timer=0,e.idle=!1,e.loud=Yi(e)),!e.raf&&!e.timer&&Ja(e,!1)}function Ja(e,t){const n=e.doc.defaultView;if(!n)return;const a=()=>fo(e,Yi(e));t?e.timer=n.setTimeout(()=>(e.timer=0,a()),vh):typeof n.requestAnimationFrame=="function"?e.raf=n.requestAnimationFrame(s=>(e.raf=0,fo(e,s))):e.timer=n.setTimeout(()=>(e.timer=0,a()),Qa)}function $l(e){const t=e.doc.defaultView;e.raf&&t?.cancelAnimationFrame?.(e.raf),e.timer&&t?.clearTimeout(e.timer),e.raf=0,e.timer=0,e.idle=!1,e.last=0}function fo(e,t){if(t-e.last<Qa-4&&!e.idle&&e.last){Ja(e,!1);return}const n=e.last?Math.min(.25,(t-e.last)/1e3):Qa/1e3;e.last=t,e.frames++;let a=!1,s=!1;for(const o of e.recs){if(!kl(o)){(o.placed||e.frames-o.born>90)&&El(o);continue}o.placed=!0,o.open&&(s=!0,Mh(o,n,t)&&(e.loud=t),(o.disp[0]>0||o.disp[1]>0)&&(a=!0))}if(!s){$l(e);return}e.idle=t-e.loud>xh&&!a,Ja(e,e.idle)}function Mh(e,t,n){if(e.fall<0){const f=e.els[0];e.fall=ho(f,"motion-meter-fall",kh),e.hold=ho(f,"motion-meter-hold",xl)}let a=null;try{a=e.source.read()}catch{a=null}const s=typeof a=="number",o=s?a:Number(a?.in)||0,r=!s&&a!==null&&typeof a=="object"&&typeof a.out=="number",l=r&&Number(a.out)||0,d=r?"2":"1";if(e.rows!==d){e.rows=d;for(const f of e.els)f.dataset.ncRows=d}const c=e.fall>0?Math.exp(-t/e.fall):0,u=[o,l];let p=!1;for(let f=0;f<2;f++){const m=$h(u[f]);m>0&&(p=!0),e.disp[f]=m>=e.disp[f]?m:m+(e.disp[f]-m)*c,e.disp[f]<.001&&(e.disp[f]=0),u[f]>=wh&&(e.clipAt[f]=n);const g=e.clipAt[f]>0&&n-e.clipAt[f]<e.hold*1e3;Za(e,f,e.disp[f],g)}return p}function Za(e,t,n,a){const s=Math.round(n*1e3)/1e3,o=a?"true":"false";if(!(e.shown[t]===s&&e.clipShown[t]===o)){e.shown[t]=s,e.clipShown[t]=o;for(const r of e.els){const l=r.children[t]?.firstElementChild;l&&(l.style.transform=`scaleY(${s})`,l.dataset.clip=o)}}}function ei(e){e.disp[0]=0,e.disp[1]=0,e.clipAt[0]=0,e.clipAt[1]=0,Za(e,0,0,!1),Za(e,1,0,!1)}function El(e){e.open&&(e.open=!1,e.source?.close?.()),e.dead=!0,e.loop.recs.delete(e);for(const t of e.els)e.loop.io?.unobserve(t),Mn.get(t)===e&&Mn.delete(t)}function Th(e,t){const n=(Array.isArray(e)?e:[e]).filter(Boolean),a=n[0]?.ownerDocument??globalThis.document,s=Sh(a),o={els:n,source:t??null,loop:s,open:!1,dead:!1,seen:new Map,born:s.frames,placed:!1,disp:[0,0],shown:[-1,-1],clipShown:["",""],clipAt:[0,0],fall:-1,hold:xl,rows:""};for(const r of n)Mn.set(r,o),s.io?.observe(r);if(s.recs.add(o),ei(o),!s.io){const r=a.defaultView,l=()=>{Dt(o),ut(s)};typeof r?.requestAnimationFrame=="function"?r.requestAnimationFrame(l):setTimeout(l,0)}return{set(r){const l=r??null;if(!o.dead){if(l===o.source){Dt(o),ut(s);return}o.open&&(o.open=!1,o.source?.close?.(),ei(o)),o.source=l,Dt(o),ut(s)}},destroy(){o.dead||El(o),ut(s)}}}const qt=-48,mo=24,Lh=-1,ti=32,Ch=250,Fh=1200,Nh=.2,Sl=1.5,zh=[-48,-24,-12,0],ni="−",go=e=>e>0?20*Math.log10(e):-1/0;function Gt(e){return e>qt?e>=0?1:(e-qt)/-qt:0}function Al(e){return e>0?e>=mo?1:e/mo:0}function ai(e,t=!1){if(t)return`${e>.05?ni:""}${Math.abs(e).toFixed(1)} dB`;if(!(e>qt))return"—";const n=Math.round(e*10)/10;return`${n<0?ni:n>0?"+":""}${Math.abs(n).toFixed(1)}`}function se(e,t,n){const a=e.createElement("span");return a.className=t,n!==void 0&&(a.textContent=n),a}function Ml(e=globalThis.document){Dh(e);const t=e.createElement("div");t.className="nc-comp-gauge",t.setAttribute("aria-hidden","true");for(const[a,s]of[["in","In"],["gr","GR"],["out","Out"]]){t.append(se(e,"nc-comp-gauge-label",s));const o=se(e,"nc-comp-gauge-bar");o.dataset.ncGauge=a,o.append(se(e,"nc-comp-gauge-fill"),se(e,"nc-comp-gauge-peak")),a!=="gr"&&o.append(se(e,"nc-comp-gauge-hot")),a==="in"&&o.append(se(e,"nc-comp-gauge-th")),t.append(o,se(e,"nc-comp-gauge-val",a==="gr"?ai(0,!0):ai(-1/0)))}const n=se(e,"nc-comp-gauge-ticks");for(const a of zh){const s=se(e,"",a===0?"0":`${ni}${-a}`);s.style.left=`${Gt(a)*100}%`,n.append(s)}return t.append(se(e,""),n,se(e,"")),t}const Ph=`
/* A compressor's level gauge (comp-gauge.js; Peter, 2026-11-27, option B): IN, GR, OUT rows, the number at the end of
   each, the dBFS ticks under them. IN and OUT in ink like every meter, the hot colour within 1 dB of full scale; GR
   (filling from the right) and the threshold tick in the instrument's colour (--nc-gauge-gr, set by the app). Rectangles,
   no radius. The loop writes transforms, so nothing transitions. Switched off: GR and OUT grey, IN keeps moving. */
.nc-comp-gauge {
  --nc-gauge-gr-color: var(--nc-gauge-gr, var(--nc-ui-accent));
  display: grid;
  grid-template-columns: max-content minmax(0, 1fr) max-content;
  column-gap: var(--nc-ui-control-gap, var(--nc-ui-space-6));
  row-gap: calc(var(--nc-ui-control-gap, var(--nc-ui-space-6)) * 1.25);
  align-items: center;
  min-width: 0;
}
.nc-comp-gauge-label {
  font-size: var(--nc-ui-label-size);
  font-weight: var(--nc-ui-label-weight);
  letter-spacing: var(--nc-ui-label-tracking);
  text-transform: uppercase;
  color: var(--nc-ui-text-sub);
}
.nc-comp-gauge-val {
  min-width: 6ch;
  text-align: right;
  font-family: var(--nc-ui-font-readout);
  font-size: var(--nc-ui-readout-size-small);
  font-variant-numeric: tabular-nums;
  color: var(--nc-ui-text-sub);
}
.nc-comp-gauge-bar[data-nc-gauge="gr"] + .nc-comp-gauge-val { color: var(--nc-gauge-gr-color); }
.nc-comp-gauge-bar { position: relative; height: calc(var(--nc-ui-control-gap, var(--nc-ui-space-6)) * 1.5); background: var(--nc-ui-divider); }
.nc-comp-gauge-fill {
  position: absolute;
  inset: 0;
  transform-origin: left;
  transform: scaleX(0);
  background: var(--nc-ui-text);
  transition: none;
}
.nc-comp-gauge-bar[data-nc-gauge="gr"] > .nc-comp-gauge-fill { transform-origin: right; background: var(--nc-gauge-gr-color); }
.nc-comp-gauge-hot { position: absolute; top: 0; bottom: 0; right: 0; width: calc(var(--nc-ui-hairline) * 4); background: var(--nc-ui-fx-level-hot, var(--nc-ui-instrument-astrid, var(--nc-ui-accent))); display: none; }
.nc-comp-gauge-bar[data-hot="true"] > .nc-comp-gauge-hot { display: block; }
.nc-comp-gauge-peak {
  position: absolute;
  top: 0;
  bottom: 0;
  width: calc(var(--nc-ui-hairline) * 2);
  margin-left: calc(var(--nc-ui-hairline) * -1);
  background: var(--nc-ui-text);
}
.nc-comp-gauge-bar[data-nc-gauge="gr"] > .nc-comp-gauge-peak { background: var(--nc-ui-text); }
.nc-comp-gauge-bar[data-hot="true"] > .nc-comp-gauge-peak { background: var(--nc-ui-fx-level-hot, var(--nc-ui-instrument-astrid, var(--nc-ui-accent))); }
.nc-comp-gauge-peak[hidden], .nc-comp-gauge-th[hidden] { display: none; }
.nc-comp-gauge-th {
  position: absolute;
  top: calc(var(--nc-ui-hairline) * -4);
  bottom: calc(var(--nc-ui-hairline) * -4);
  width: 0;
  border-left: calc(var(--nc-ui-hairline) * 1.5) solid var(--nc-gauge-gr-color);
}
.nc-comp-gauge-ticks { position: relative; height: calc(var(--nc-ui-readout-size-small) * 1.2); margin-top: calc(var(--nc-ui-control-gap, var(--nc-ui-space-6)) * -0.5); }
.nc-comp-gauge-ticks > span {
  position: absolute;
  transform: translateX(-50%);
  font-family: var(--nc-ui-font-readout);
  font-size: calc(var(--nc-ui-readout-size-small) * 0.85);
  color: var(--nc-ui-text-sub);
  white-space: nowrap;
}
/* A narrow column (NYX's Hacks): only the ends of the scale. */
.nc-comp-gauge { container-type: inline-size; }
@container (max-width: 240px) { .nc-comp-gauge-ticks > span:not(:first-child):not(:last-child) { display: none; } }
.nc-comp-gauge-ticks > span:first-child { transform: none; }
.nc-comp-gauge-ticks > span:last-child { transform: translateX(-100%); }
.nc-comp-gauge[data-nc-off="true"] .nc-comp-gauge-bar:not([data-nc-gauge="in"]) > .nc-comp-gauge-fill { background: var(--nc-ui-text-sub); }
.nc-comp-gauge[data-nc-off="true"] .nc-comp-gauge-bar[data-nc-gauge="gr"] + .nc-comp-gauge-val { color: var(--nc-ui-text-sub); }
.nc-ui-fx > .nc-comp-gauge { margin-bottom: var(--nc-ui-control-gap, var(--nc-ui-space-6)); }
`;function Dh(e){if(!e?.head||e.head.querySelector("style[data-nc-comp-gauge]"))return;const t=e.createElement("style");t.dataset.ncCompGauge="",t.textContent=Ph,e.head.append(t)}const Tn=new WeakMap,bo=new WeakMap;function yo(e,t,n){const a=e.ownerDocument?.defaultView;if(typeof a?.getComputedStyle!="function")return n;const s=String(a.getComputedStyle(e).getPropertyValue(`--nc-ui-${t}`)??"").trim(),o=Number.parseFloat(s);return Number.isFinite(o)?s.endsWith("ms")?o/1e3:o:n}const Ln=e=>e.doc.defaultView?.performance?.now()??Date.now();function qh(e){let t=bo.get(e);if(t)return t;const n=e.defaultView;t={doc:e,recs:new Set,io:null,raf:0,timer:0,last:0,loud:0,idle:!1};const a=n?.IntersectionObserver;return a&&(t.io=new a(s=>{for(const o of s){const r=Tn.get(o.target);r&&(r.seen=o.isIntersecting,Cn(r))}Fn(t)})),e.addEventListener("visibilitychange",()=>{for(const s of t.recs)Cn(s);Fn(t)}),bo.set(e,t),t}function Cn(e){const t=e.loop.io?e.seen&&e.el.isConnected:e.el.isConnected,n=!e.dead&&!!e.source&&t&&e.loop.doc.visibilityState!=="hidden";if(n&&!e.open){const a=typeof e.source.open=="function"?e.source.open():!0;e.open=a!==!1,e.open&&(e.loop.loud=Ln(e.loop))}else!n&&e.open&&(e.open=!1,e.source?.close?.(),si(e))}function Fn(e){let t=!1;for(const n of e.recs)n.open&&(t=!0);if(!t)return Tl(e);e.idle&&e.timer&&(e.doc.defaultView?.clearTimeout(e.timer),e.timer=0,e.idle=!1,e.loud=Ln(e)),!e.raf&&!e.timer&&ii(e,!1)}function ii(e,t){const n=e.doc.defaultView;n&&(t?e.timer=n.setTimeout(()=>(e.timer=0,ba(e,Ln(e))),Ch):typeof n.requestAnimationFrame=="function"?e.raf=n.requestAnimationFrame(a=>(e.raf=0,ba(e,a))):e.timer=n.setTimeout(()=>(e.timer=0,ba(e,Ln(e))),ti))}function Tl(e){const t=e.doc.defaultView;e.raf&&t?.cancelAnimationFrame?.(e.raf),e.timer&&t?.clearTimeout(e.timer),e.raf=0,e.timer=0,e.idle=!1,e.last=0}function ba(e,t){if(e.last&&!e.idle&&t-e.last<ti-4)return ii(e,!1);const n=e.last?Math.min(.25,(t-e.last)/1e3):ti/1e3;e.last=t;let a=!1,s=!1;for(const o of e.recs){if(!o.el.isConnected){o.placed&&Ll(o);continue}o.placed=!0,o.open&&(a=!0,Ih(o,n,t)&&(e.loud=t),o.disp.some(r=>r>0)&&(s=!0))}if(!a)return Tl(e);e.idle=t-e.loud>Fh&&!s,ii(e,e.idle)}function Ih(e,t,n){e.fall<0&&(e.fall=yo(e.el,"motion-meter-fall",Nh),e.hold=yo(e.el,"motion-meter-hold",Sl));let a=null;try{a=e.source.read()}catch{a=null}const s=e.on();!s&&e.wasOn&&(e.disp[1]=e.disp[2]=0,e.peakDb[1]=0,e.peakDb[2]=-1/0),e.wasOn=s;const o=go(Number(a?.in)||0),r=s?go(Number(a?.out)||0):-1/0,l=s?Math.max(0,Number(a?.gr)||0):0,d=[Gt(o),Al(l),Gt(r)],c=[o,l,r],u=e.fall>0?Math.exp(-t/e.fall):0;for(let p=0;p<3;p++){const f=d[p];e.disp[p]=f>=e.disp[p]?f:f+(e.disp[p]-f)*u,e.disp[p]<.001&&(e.disp[p]=0);const m=c[p]>=e.peakDb[p];(m||n-e.peakAt[p]>e.hold*1e3)&&(m?(e.peakDb[p]=c[p],e.peakAt[p]=n):e.peakDb[p]=Math.max(p===1?l:c[p],e.peakDb[p]-t*20))}return Xi(e,s),o>qt||l>0}function Xi(e,t){const n=e.el.querySelectorAll(":scope > .nc-comp-gauge-bar"),a=e.el.querySelectorAll(":scope > .nc-comp-gauge-val"),s=t?"false":"true";e.el.dataset.ncOff!==s&&(e.el.dataset.ncOff=s);for(let d=0;d<3;d++){const c=n[d];if(!c)continue;const u=d===1,p=Math.round(e.disp[d]*1e3)/1e3,f=u?Al(e.peakDb[d]):Gt(e.peakDb[d]),m=!u&&e.peakDb[d]>=Lh?"true":"false",g=`${p}|${Math.round(f*1e3)}|${m}`;if(e.shown[d]!==g){e.shown[d]=g;const h=c.children[0],k=c.children[1];h.style.transform=`scaleX(${p})`,k.style.left=u?`${(1-f)*100}%`:`${f*100}%`,k.hidden=f<=0,c.dataset.hot=m}const b=ai(e.peakDb[d],u);a[d]&&a[d].textContent!==b&&(a[d].textContent=b)}const o=e.el.querySelector(".nc-comp-gauge-th"),r=e.threshold(),l=typeof r=="number"&&Number.isFinite(r)?`${Gt(r)*100}%`:"";o&&o.style.left!==l&&(o.style.left=l,o.hidden=!l)}function si(e){e.disp=[0,0,0],e.peakDb=[-1/0,0,-1/0],e.peakAt=[0,0,0],e.shown=["","",""],Xi(e,e.on())}function Ll(e){e.open&&(e.open=!1,e.source?.close?.()),e.dead=!0,e.loop.recs.delete(e),e.loop.io?.unobserve(e.el),Tn.get(e.el)===e&&Tn.delete(e.el)}function Cl(e,t){const n=e.ownerDocument??globalThis.document,a=qh(n),s={el:e,loop:a,open:!1,dead:!1,seen:!1,placed:!1,source:t?.source??null,threshold:t?.threshold??(()=>null),on:t?.on??(()=>!0),wasOn:!0,disp:[0,0,0],peakDb:[-1/0,0,-1/0],peakAt:[0,0,0],shown:["","",""],fall:-1,hold:Sl};if(Tn.set(e,s),a.recs.add(s),a.io?.observe(e),si(s),!a.io){const o=n.defaultView,r=()=>{Cn(s),Fn(a)};typeof o?.requestAnimationFrame=="function"?o.requestAnimationFrame(r):setTimeout(r,0)}return{set(o){if(s.dead)return;s.threshold=o?.threshold??s.threshold,s.on=o?.on??s.on;const r=o?.source??null;r!==s.source&&(s.open&&(s.open=!1,s.source?.close?.()),s.source=r,si(s)),Xi(s,s.on()),Cn(s),Fn(a)},destroy(){Ll(s)}}}const wo=new WeakMap;function Oh(e,t){if(!e)return null;let n=wo.get(e);if(!n||!n.el.isConnected||n.el.parentElement!==e){n?.binding.destroy();const a=Ml(e.ownerDocument);t?.help&&(a.dataset.ncHelp=t.help);const s=t?.after??e.querySelector(":scope > .nc-ui-fx-hd");s&&s.parentElement===e?s.after(a):e.prepend(a),n={el:a,binding:Cl(a,t)},wo.set(e,n)}else n.binding.set(t);return t?.color&&n.el.style.setProperty("--nc-gauge-gr",t.color),n.el}const Fl={slop:8,longPressMs:500,pitchPx:16};class Rh{constructor(t,n,a=Fl){this.hit=t,this.emit=n,this.config=a,this.phase="idle",this.pointer=-1,this.pad=-1,this.x0=0,this.y0=0,this.t0=0,this.degrees=0,this.lastPad=-1}get state(){return this.phase}down(t,n,a,s){if(this.phase!=="idle")return!1;const o=this.hit(n,a);return o<0?!1:(this.phase="pending",this.pointer=t,this.pad=o,this.x0=n,this.y0=a,this.t0=s,this.degrees=0,!0)}tick(t){this.phase==="pending"&&t-this.t0>=this.config.longPressMs&&(this.phase="long",this.emit({kind:"long",pad:this.pad}))}move(t,n,a,s){if(t!==this.pointer)return;const o=n-this.x0,r=a-this.y0;if(this.phase==="pending"){if(this.tick(s),this.phase!=="pending"||Math.hypot(o,r)<this.config.slop)return;Math.abs(r)>=Math.abs(o)?this.phase="pitch":(this.phase="paint",this.lastPad=this.pad,this.emit({kind:"paint",pad:this.pad,phase:"start"}))}if(this.phase==="pitch"){const l=Math.trunc(-r/this.config.pitchPx);l!==this.degrees&&(this.degrees=l,this.emit({kind:"pitch",pad:this.pad,degrees:l,phase:"move"}))}else if(this.phase==="paint"){const l=this.hit(n,a);l>=0&&l!==this.lastPad&&(this.lastPad=l,this.emit({kind:"paint",pad:l,phase:"enter"}))}}up(t,n,a,s){t===this.pointer&&(this.phase==="pending"&&this.move(t,n,a,s),this.phase==="pending"?this.emit({kind:"tap",pad:this.pad}):this.phase==="pitch"?this.emit({kind:"pitch",pad:this.pad,degrees:this.degrees,phase:"commit"}):this.phase==="paint"&&this.emit({kind:"paint-end"}),this.reset())}cancel(t){t===this.pointer&&(this.phase==="pitch"?this.emit({kind:"pitch",pad:this.pad,degrees:0,phase:"cancel"}):this.phase==="paint"&&this.emit({kind:"paint-end"}),this.reset())}reset(){this.phase="idle",this.pointer=-1,this.pad=-1,this.lastPad=-1,this.degrees=0}}function _h(e,t,n,a=Fl){let s=!1,o=0;const r=(c,u)=>{const f=e.ownerDocument.elementFromPoint?.(c,u),m=[...e.querySelectorAll(t)],g=f?m.findIndex(k=>k===f||k.contains(f)):-1;if(g>=0)return g;let b=-1,h=Number.POSITIVE_INFINITY;return m.forEach((k,w)=>{if(k.hidden)return;const y=k.getBoundingClientRect();if(u<y.top||u>y.bottom)return;const $=Math.abs(c-(y.left+y.width/2));$<h&&$<=y.width&&(b=w,h=$)}),b},l=new Rh(r,c=>{(c.kind==="paint"||c.kind==="long")&&(s=!0),n(c)},a),d=()=>{o&&clearTimeout(o),o=0};return e.addEventListener("pointerdown",c=>{c.button>0||(s=!1,l.down(c.pointerId,c.clientX,c.clientY,c.timeStamp)&&(d(),o=setTimeout(()=>l.tick(performance.now()),a.longPressMs)))}),e.addEventListener("pointermove",c=>{l.state!=="idle"&&(l.move(c.pointerId,c.clientX,c.clientY,c.timeStamp),l.state!=="pending"&&d())}),e.addEventListener("pointerup",c=>{d(),l.up(c.pointerId,c.clientX,c.clientY,c.timeStamp)}),e.addEventListener("pointercancel",c=>{d(),l.cancel(c.pointerId)}),e.addEventListener("click",c=>{s&&(s=!1,c.stopPropagation(),c.preventDefault())},!0),e.addEventListener("contextmenu",c=>c.preventDefault()),l}const Nl="netcomposer.groups.v1";function Qi(){try{return globalThis.localStorage??null}catch{return null}}function zl(e=Qi(),t=Nl){try{const n=JSON.parse(e?.getItem(t)??"{}"),a=new Map;if(n&&typeof n=="object"&&!Array.isArray(n))for(const[s,o]of Object.entries(n))typeof o=="boolean"&&a.set(s,o);return a}catch{return new Map}}function Bh(e,t,n,a=Nl){const s=zl(e,a);s.set(t,n);try{e?.setItem(a,JSON.stringify(Object.fromEntries(s)))}catch{}}function Hh(e,t=Qi()){return zl(t).get(e.id)??e.open===!0}function jh(e,t,n){const a=document.createElement("div");a.className="nc-group",a.dataset.ncId=e.id;const s=document.createElement("button");s.type="button",s.className="nc-group-toggle",s.id=`${e.id}-group-toggle`;const o=document.createElement("span");o.className="nc-group-title";const r=document.createElement("span");r.className="nc-group-summary";const l=document.createElement("span");l.className="nc-group-mark",l.setAttribute("aria-hidden","true"),s.append(o,r,l);const d=document.createElement("div");d.className="nc-group-body",d.id=`${e.id}-group-body`,d.setAttribute("role","group"),d.setAttribute("aria-labelledby",s.id),s.setAttribute("aria-controls",d.id);for(const c of e.controls)d.append(n(c,t));return s.addEventListener("click",()=>{const c=a.dataset.ncOpen!=="true";Bh(Qi(),e.id,c),oi(a,c);const u=t(a);u?.type==="group"&&u.onToggle?.(c)}),a.append(s,d),Pl(a,e),oi(a,Hh(e)),Dl(a,e),a}function oi(e,t){e.dataset.ncOpen=t?"true":"false";const n=e.querySelector(":scope > .nc-group-toggle"),a=e.querySelector(":scope > .nc-group-body");n?.setAttribute("aria-expanded",t?"true":"false");const s=n?.querySelector(".nc-group-mark");s&&(s.textContent=t?"−":"+"),a instanceof HTMLElement&&(a.hidden=!t&&e.dataset.ncCollapse!=="phone")}function Pl(e,t){const n=t.collapse==="phone"?"phone":void 0;return e.dataset.ncCollapse===n?!1:(n?e.dataset.ncCollapse=n:delete e.dataset.ncCollapse,!0)}function Dl(e,t){Pl(e,t)&&oi(e,e.dataset.ncOpen==="true");const n=e.querySelector(":scope > .nc-group-toggle > .nc-group-title");n&&n.textContent!==t.title&&(n.textContent=t.title);const a=e.querySelector(":scope > .nc-group-toggle > .nc-group-summary"),s=t.summary??"";a&&a.textContent!==s&&(a.textContent=s)}const Gh=450,tn="application/x-nc-pad",vo="http://www.w3.org/2000/svg",Uh=48;function Vh(e){const t=Math.floor((e?.length??0)/2);if(!t)return"";const n=Math.min(Uh,t),a=[],s=[];for(let o=0;o<n;o++){const r=Math.floor(o*t/n),l=Math.max(r+1,Math.floor((o+1)*t/n));let d=0,c=0;for(let p=r;p<l;p++)d=Math.min(d,e[2*p]??0),c=Math.max(c,e[2*p+1]??0);const u=n===1?50:o/(n-1)*100;a.push(`${u.toFixed(1)} ${(10-Math.min(1,c)*10).toFixed(2)}`),s.push(`${u.toFixed(1)} ${(10-Math.max(-1,d)*10).toFixed(2)}`)}return`M${a.join("L")}L${s.reverse().join("L")}Z`}function Wh(e,t){const n=document.createElement("div");n.className="nc-padgrid",n.dataset.ncId=e.id,n.dataset.ncRow="",n.setAttribute("role","group"),n.setAttribute("aria-label",e.label??"Pads");const a=document.createElement("div");return a.className="nc-padgrid-pads",a.dataset.ncColumns=String(e.columns??2),e.pads.forEach((s,o)=>a.append(Kh(n,o,t))),n.append(a),n.addEventListener("keydown",s=>{s.key==="Escape"&&fn(n)}),Il(n,e),n}function Kh(e,t,n){const a=document.createElement("button");a.type="button",a.className="nc-padgrid-pad",a.dataset.ncPad=String(t);const s=document.createElement("span");s.className="nc-padgrid-pad-bar",s.setAttribute("aria-hidden","true");const o=document.createElement("span");o.className="nc-padgrid-pad-name";const r=document.createElement("span");r.className="nc-padgrid-pad-hint";const l=document.createElement("span");l.className="nc-padgrid-pad-badge";const d=document.createElementNS(vo,"svg");d.setAttribute("class","nc-padgrid-pad-wave"),d.setAttribute("viewBox","0 0 100 20"),d.setAttribute("preserveAspectRatio","none"),d.setAttribute("aria-hidden","true");const c=document.createElementNS(vo,"path");return d.append(c),a.append(s,o,r,l,d),Xh(e,a,t,n),o.addEventListener("dblclick",()=>{const u=n(e);u?.type==="padGrid"&&u.onRename&&a.dataset.empty!=="true"&&ql(e,a,t,n)}),a.addEventListener("dragstart",u=>{if(a.dataset.empty==="true"||!u.dataTransfer){u.preventDefault();return}u.dataTransfer.setData(tn,String(t)),u.dataTransfer.effectAllowed="copyMove",a.dataset.dragging="true"}),a.addEventListener("dragend",()=>delete a.dataset.dragging),a.addEventListener("dragover",u=>{const p=u.dataTransfer?.types??[];!p.includes("Files")&&!p.includes(tn)||(u.preventDefault(),u.stopPropagation(),u.dataTransfer&&(u.dataTransfer.dropEffect=p.includes(tn)&&!u.altKey?"move":"copy"),a.dataset.drop="true")}),a.addEventListener("dragleave",()=>delete a.dataset.drop),a.addEventListener("drop",u=>{delete a.dataset.drop;const p=n(e);if(p?.type!=="padGrid")return;const f=u.dataTransfer?.getData(tn);if(f!==void 0&&f!==""){u.preventDefault(),u.stopPropagation();const g=Number(f);g!==t&&p.onMove?.(g,t,u.altKey);return}const m=u.dataTransfer?.files?.[0];m&&(u.preventDefault(),u.stopPropagation(),p.onFile?.(t,m))}),a}function Yh(e,t,n){const a=n(e);a?.type==="padGrid"&&a.onPress(t)}function Xh(e,t,n,a){let s=0,o=!1,r=0,l=0;const d=()=>{window.clearTimeout(s),s=0};t.addEventListener("pointerdown",c=>{if(c.button!==0)return;o=!1,r=c.clientX,l=c.clientY,d();const u=a(e);u?.type==="padGrid"&&(u.onDown?.(n),!(u.onDown&&c.pointerType==="mouse")&&(s=window.setTimeout(()=>{s=0,o=xo(e,t,n,a)},Gh)))}),t.addEventListener("pointermove",c=>{s&&Math.hypot(c.clientX-r,c.clientY-l)>8&&d()});for(const c of["pointerup","pointercancel","pointerleave"])t.addEventListener(c,d);t.addEventListener("contextmenu",c=>{c.preventDefault(),d(),o=xo(e,t,n,a)}),t.addEventListener("click",()=>{if(o){o=!1;return}Yh(e,n,a)})}function xo(e,t,n,a){const s=a(e);if(s?.type!=="padGrid"||!s.menu)return!1;const o=s.menu(n);if(!o.length)return!1;fn(e);const r=document.createElement("div");r.className="nc-slot-scrim",r.setAttribute("aria-hidden","true"),r.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation(),fn(e)}),r.addEventListener("click",u=>u.stopPropagation());const l=document.createElement("div");l.className="nc-slot-menu nc-padgrid-pad-menu",l.setAttribute("role","menu"),l.setAttribute("aria-label",t.getAttribute("aria-label")??"Pad");for(const u of o){const p=document.createElement("button");p.type="button",p.className="nc-menu-btn",p.setAttribute("role","menuitem"),p.dataset.ncMenuItem=u.id,p.textContent=u.label,p.addEventListener("click",()=>{fn(e);const f=a(e);f?.type==="padGrid"&&(u.id==="rename"&&f.onRename?ql(e,t,n,a):f.onMenu?.(n,u.id))}),l.append(p)}e.append(r,l);const d=e.getBoundingClientRect(),c=t.getBoundingClientRect();return l.style.left=`${c.left-d.left}px`,l.style.top=`${c.bottom-d.top}px`,l.querySelector("button")?.focus(),!0}function ql(e,t,n,a){e.querySelector(":scope > .nc-padgrid-rename")?.remove();const s=a(e);if(s?.type!=="padGrid")return;const o=document.createElement("input");o.type="text",o.className="nc-padgrid-rename",o.maxLength=s.nameMax??24,o.value=s.pads[n]?.label??"",o.setAttribute("aria-label",`Name of pad ${n+1}`);const r=e.getBoundingClientRect(),l=t.getBoundingClientRect();o.style.left=`${l.left-r.left}px`,o.style.top=`${l.top-r.top}px`,o.style.width=`${l.width}px`;let d=!1;const c=u=>{if(d)return;d=!0;const p=o.value.trim();o.remove(),t.focus();const f=a(e);u&&p&&f?.type==="padGrid"&&f.onRename?.(n,p)};o.addEventListener("keydown",u=>{u.stopPropagation(),u.key==="Enter"?c(!0):u.key==="Escape"&&c(!1)}),o.addEventListener("blur",()=>c(!0));for(const u of["pointerdown","click","dblclick"])o.addEventListener(u,p=>p.stopPropagation());e.append(o),o.focus(),o.select()}function fn(e){for(const t of e.querySelectorAll(":scope > .nc-slot-scrim, :scope > .nc-padgrid-pad-menu"))t.remove()}function Il(e,t){const n=e.querySelectorAll(".nc-padgrid-pad");t.pads.forEach((a,s)=>{const o=n[s];if(!(o instanceof HTMLButtonElement))return;const r=o.querySelector(".nc-padgrid-pad-name"),l=o.querySelector(".nc-padgrid-pad-hint"),d=o.querySelector(".nc-padgrid-pad-wave path"),c=o.querySelector(".nc-padgrid-pad-badge");c&&(c.textContent=a.empty?"":a.badge??""),o.draggable=!a.empty,a.empty?(o.dataset.empty="true",r&&(r.textContent=t.emptyLabel??"Load"),l&&(l.textContent=t.emptyHint??"tap or drop"),d?.setAttribute("d","")):(delete o.dataset.empty,r&&(r.textContent=a.label),l&&(l.textContent=a.hint??""),d?.setAttribute("d",Vh(a.peaks))),!a.empty&&a.hint?o.dataset.hint="true":delete o.dataset.hint,a.lane?o.dataset.ncLane=String(a.lane):delete o.dataset.ncLane;const u=t.selected===s;u?o.dataset.selected="true":delete o.dataset.selected,o.setAttribute("aria-pressed",u?"true":"false"),a.playing?o.dataset.playing="true":delete o.dataset.playing,o.setAttribute("aria-label",a.empty?`Pad ${s+1}, empty: load a sample`:`Pad ${s+1}, ${a.label}${a.hint?`, ${a.hint}`:""}${a.badgeLabel?`, ${a.badgeLabel}`:""}${u?", selected":""}`)})}function ee(){const e=document.createElement("i");return e.className="nc-token-probe",e.dataset.ncProbe="",e}function Un(e,t){const n=document.createElement("div");n.className="nc-field",n.dataset.ncRow="",n.dataset.ncId=e;const a=document.createElement("label");a.className="nc-label",a.htmlFor=e,a.textContent=t;const s=document.createElement("span");return s.className="nc-readout",s.dataset.ncReadout="",n.append(a,s),n}function ko(e,t){const n=e.querySelector("[data-nc-probe]");e.textContent=t,n&&e.append(n)}function Ut(e){if(!Number.isFinite(e))return"";const t=Math.round(e*100)/100;return String(t)}const Qh=450,$o=8;function ge(){const e=document.createElement("span");return e.className="nc-hit",e.setAttribute("aria-hidden","true"),e}function Jh(e){const t=dd(e,"target-min");return t>0?t:44}function Zh(e){if(!(e instanceof HTMLElement))return;const t=[...e.querySelectorAll(".nc-hit")],n=Jh(e),a=n/2,s=t.map(o=>o.parentElement?.getBoundingClientRect()??null);for(let o=0;o<t.length;o++){const r=t[o],l=s[o];if(!(r instanceof HTMLElement)||!l||l.width===0||l.height===0)continue;if(l.width>=n&&l.height>=n){r.style.display="none";continue}const d=l.left+l.width/2,c=l.top+l.height/2;let u=d-a,p=d+a,f=c-a,m=c+a;for(let g=0;g<t.length;g++){if(o===g)continue;const b=s[g];if(!b||b.width===0)continue;const h=b.left+b.width/2,k=b.top+b.height/2;Math.abs(k-c)<a*2&&(h>d?p=Math.min(p,(d+h)/2):h<d&&(u=Math.max(u,(d+h)/2))),Math.abs(h-d)<a*2&&(k>c?m=Math.min(m,(c+k)/2):k<c&&(f=Math.max(f,(c+k)/2)))}u=Math.min(u,l.left),p=Math.max(p,l.right),f=Math.min(f,l.top),m=Math.max(m,l.bottom),r.style.left=`${u-l.left}px`,r.style.top=`${f-l.top}px`,r.style.width=`${Math.max(0,p-u)}px`,r.style.height=`${Math.max(0,m-f)}px`,r.style.transform="none"}}function Ol(){return'<svg viewBox="0 0 14 14" aria-hidden="true"><path fill="currentColor" d="M7 0 8.1 5.9 14 7 8.1 8.1 7 14 5.9 8.1 0 7 5.9 5.9Z"/></svg>'}function Eo(){return'<svg viewBox="0 0 14 14" aria-hidden="true"><rect x="1" y="1" width="12" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="4.5" cy="4.5" r="1.1" fill="currentColor"/><circle cx="9.5" cy="4.5" r="1.1" fill="currentColor"/><circle cx="7" cy="7" r="1.1" fill="currentColor"/><circle cx="4.5" cy="9.5" r="1.1" fill="currentColor"/><circle cx="9.5" cy="9.5" r="1.1" fill="currentColor"/></svg>'}function Xe(e,t){switch(e.type){case"slider":return ef(e,t);case"select":return nf(e,t);case"toggle":return af(e,t);case"button":return sf(e,t);case"readout":return of(e);case"label":return df(e);case"note":return So(e);case"knob":return hf(e,t);case"choice":return ff(e,t);case"slotRow":return mf(e,t);case"stepGrid":return wf(e,t);case"canvas":return $f(e);case"fx":return Nf(e,t);case"eqGraph":return Kp(e,t);case"levelSteps":return ph(e,t);case"group":return jh(e,t,Xe);case"strip":return Ef(e,t);case"stripAdd":return Tf(e,t);case"padGrid":return Wh(e,t);case"moves":return lf(e,t);default:return So({id:"unknown",text:""})}}function de(e,t){if(!(!(e instanceof Element)||e.dataset.ncId!==t.id)){if(t.type==="slider"&&e instanceof HTMLElement){const n=e.querySelector("input"),a=e.querySelector("label");a&&(a.textContent=t.label),n instanceof HTMLInputElement&&(n.disabled=t.disabled===!0,Bl(n,t.modulated===!0),document.activeElement!==n&&(n.value=String(Rl(t))),t.valueText?n.setAttribute("aria-valuetext",t.valueText):n.removeAttribute("aria-valuetext"));const s=e.querySelector("[data-nc-readout]");s&&(s.textContent=t.valueText??Ut(t.value))}else if(t.type==="select"){const n=e.querySelector("select");n instanceof HTMLSelectElement&&document.activeElement!==n&&(n.value=t.value)}else if(t.type==="toggle"&&e instanceof HTMLButtonElement)e.setAttribute("aria-pressed",t.pressed?"true":"false");else if(t.type==="button"&&e instanceof HTMLButtonElement)e.dataset.on=t.on?"true":"false",e.setAttribute("aria-pressed",t.on?"true":"false"),ko(e,t.label),t.ariaLabel?e.setAttribute("aria-label",t.ariaLabel):e.removeAttribute("aria-label");else if(t.type==="readout"){const n=e.querySelector("[data-nc-readout]");n&&(n.textContent=t.value)}else if(t.type==="label"||t.type==="note")ko(e,t.text),t.type==="note"&&e instanceof HTMLElement&&(t.tone?e.dataset.ncTone=t.tone:delete e.dataset.ncTone);else if(t.type==="knob"){e instanceof HTMLElement&&Ae(e,t.help);const n=e.querySelector(".nc-knob");n instanceof HTMLElement&&uf(n,t);const a=e.querySelector("[data-nc-readout]");a&&(a.textContent=t.valueText??Ut(t.value))}else if(t.type==="choice")Hl(e,t);else if(t.type==="slotRow")Gl(e,t);else if(t.type==="stepGrid")li(e,t);else if(t.type==="padGrid")Il(e,t);else if(t.type==="moves")_l(e,t);else if(t.type==="canvas"&&e instanceof HTMLElement){const n=e.querySelector("canvas");n instanceof HTMLCanvasElement&&cl(n,t)}else if(t.type==="eqGraph")pl(e,t);else if(t.type==="levelSteps")vl(e,t);else if(t.type==="strip"){Kl(e,t);for(const n of t.sends??[]){const a=e.querySelector(`[data-nc-id="${mt(n.id)}"]`);a instanceof Element&&de(a,{...n,type:"knob",compact:!0})}}else if(t.type==="stripAdd")Vl(e,t);else if(t.type==="group"){Dl(e,t);for(const n of t.controls){const a=e.querySelector(`[data-nc-id="${mt(n.id)}"]`);a instanceof Element&&de(a,n)}}else if(t.type==="fx"){ic(e,t);for(const n of[...t.controls,...t.more??[]]){const a=e.querySelector(`[data-nc-id="${mt(n.id)}"]`);a instanceof Element&&de(a,n)}}}}function ef(e,t){const n=Un(e.id,e.label);n.dataset.ncSlider="";const a=document.createElement("input");a.type="range",a.className="nc-range",a.id=e.id;const s=Gn(e.taper,e.min,e.max);a.min=String(s?0:e.min),a.max=String(s?Ee:e.max),a.step=String(s?1:e.step),s&&(a.dataset.ncTaper=e.taper),a.value=String(Rl(e)),a.disabled=e.disabled===!0,a.dataset.ncId=e.id;const o=l=>s?ja(l.taper??e.taper,l.min,l.max,a.value,l.step):Number(a.value);a.addEventListener("input",()=>{const l=t(a);l?.type==="slider"&&l.onChange(o(l))}),a.addEventListener("change",()=>{const l=t(a);l?.type==="slider"&&l.onCommit?.(o(l))}),s&&a.addEventListener("keydown",l=>{const d=t(a);if(d?.type!=="slider"||a.disabled)return;const c=d.taper??e.taper,u=ll(c,d.min,d.max,d.value,l.key,l.shiftKey,d.step);u!==null&&(l.preventDefault(),a.value=String(Hi(c,d.min,d.max,u)),d.onChange(u),d.onCommit?.(u))});const r=n.querySelector("[data-nc-readout]");return n.insertBefore(a,r),e.onTap&&n.insertBefore(tf(e,a,t),r),n.append(ee()),de(n,e),n}function Rl(e){return Gn(e.taper,e.min,e.max)?Hi(e.taper,e.min,e.max,e.value):e.value}function tf(e,t,n){const a=document.createElement("button");a.type="button",a.className="nc-tap",a.dataset.ncTap=e.id,a.textContent="Tap",a.setAttribute("aria-label",`Tap ${e.label.toLowerCase()}`),a.title=`Tap ${e.label.toLowerCase()}: tap the beat, two taps or more`,a.append(ge());const s=o=>{const r=n(t);r?.type==="slider"&&r.onTap?.(o)};return a.addEventListener("pointerdown",o=>{o.button===0&&s(o.timeStamp)}),a.addEventListener("keydown",o=>{o.repeat||o.key!=="Enter"&&o.key!==" "||(o.preventDefault(),s(o.timeStamp))}),a}function nf(e,t){const n=Un(e.id,e.label),a=document.createElement("select");a.className="nc-select",a.id=e.id,a.dataset.ncId=e.id;let s=null;for(const o of e.options){const r=document.createElement("option");r.value=o.value,r.textContent=o.label,o.disabled&&(r.disabled=!0),o.group?s?.getAttribute("label")!==o.group&&(s=document.createElement("optgroup"),s.setAttribute("label",o.group),a.append(s)):s=null,(s??a).append(r)}return a.value=e.value,a.addEventListener("change",()=>{const o=t(a);o?.type==="select"&&o.onChange(a.value)}),n.append(a,ee()),n}function af(e,t){const n=document.createElement("button");return n.type="button",n.className="nc-toggle",n.id=e.id,n.dataset.ncId=e.id,n.dataset.ncRow="",e.role&&(n.dataset.ncRole=e.role),n.textContent=e.label,n.addEventListener("click",()=>{const a=t(n);a?.type==="toggle"&&a.onPress()}),n.append(ee()),de(n,e),n}function sf(e,t){const n=document.createElement("button");if(n.type="button",n.className="nc-btn",n.id=e.id,n.dataset.ncId=e.id,n.addEventListener("click",()=>{const o=t(n);o?.type==="button"&&o.onPress()}),n.append(ee()),de(n,e),!e.onSparkle)return n;const a=document.createElement("div");a.className="nc-play-row";const s=document.createElement("button");return s.type="button",s.className="nc-sparkle-btn",s.dataset.ncSparkle=e.id,s.setAttribute("aria-label","Surprise me"),s.title=e.sparkleTitle??"Surprise me",s.innerHTML=Ol(),s.addEventListener("click",()=>{const o=n.closest(".nc-module")?.querySelector(".nc-slot-row");o instanceof HTMLElement&&Ul(o);const r=t(n);r?.type==="button"&&r.onSparkle?.()}),a.append(n,s),a}function of(e){const t=Un(e.id,e.label);return t.append(ee()),de(t,e),t}const rf=450;function lf(e,t){const n=document.createElement("div");n.className="nc-moves",n.dataset.ncId=e.id,n.dataset.ncRow="",n.setAttribute("role","group"),n.setAttribute("aria-label",e.label??"Moves");for(const a of e.groups){const s=document.createElement("div");s.className="nc-moves-row",s.setAttribute("role","group"),s.setAttribute("aria-label",a.label),a.title&&(s.title=a.title);const o=document.createElement("span");o.className="nc-moves-label",o.setAttribute("aria-hidden","true"),o.textContent=a.label;const r=document.createElement("div");r.className="nc-moves-btns";for(const l of a.moves){const d=document.createElement("button");d.type="button",d.className="nc-moves-btn",d.dataset.ncMove=l.id,d.title=l.title??l.text,d.setAttribute("aria-label",`${a.label} ${l.text}`),d.append(cf(l.icon)),d.addEventListener("click",()=>{const c=t(n);c?.type==="moves"&&c.onMove(l.id)}),r.append(d)}s.append(o,r),n.append(s)}return _l(n,e),n}function _l(e,t){for(const n of t.groups)for(const a of n.moves){const s=e.querySelector(`[data-nc-move="${mt(a.id)}"]`);s instanceof HTMLButtonElement&&(s.disabled=a.disabled===!0)}}function cf(e){const t="http://www.w3.org/2000/svg",n=document.createElementNS(t,"svg");if(n.setAttribute("viewBox","0 0 16 16"),n.setAttribute("aria-hidden","true"),n.setAttribute("class","nc-moves-icon"),e?.stroke){const a=document.createElementNS(t,"path");a.setAttribute("d",e.stroke),a.setAttribute("fill","none"),a.setAttribute("stroke","currentColor"),a.setAttribute("stroke-width","1.5"),a.setAttribute("stroke-linecap","round"),a.setAttribute("stroke-linejoin","round"),n.append(a)}if(e?.fill){const a=document.createElementNS(t,"path");a.setAttribute("d",e.fill),a.setAttribute("fill","currentColor"),n.append(a)}return n}function df(e){const t=document.createElement("span");return t.className="nc-label",t.dataset.ncId=e.id,t.dataset.ncText="",t.textContent=e.text,t.append(ee()),t}function So(e){const t=document.createElement("p");return t.className="nc-note",t.dataset.ncId=e.id,t.dataset.ncRow="",e.tone&&(t.dataset.ncTone=e.tone),t.textContent=e.text,t.append(ee()),t}function Ao(e){if(typeof e.valueText=="string")return e.valueText;const t=Ut(e.value),n=typeof e.unit=="string"?e.unit:"";return n===""?t:n==="%"?`${t}%`:`${t} ${n}`}function Bl(e,t){t?e.dataset.modulated="true":delete e.dataset.modulated}function uf(e,t){const n=En(t.taper,t.min,t.max,t.value);Bl(e,t.modulated===!0);const a=Math.round(n*270);if(e.style.setProperty("--knob-turn",String(a)),t.bipolar){const s=typeof t.origin=="number"&&Number.isFinite(t.origin)?Math.round(En(t.taper,t.min,t.max,t.origin)*270):135;e.style.setProperty("--knob-from",String(Math.min(a,s))),e.style.setProperty("--knob-to",String(Math.max(a,s)))}e.setAttribute("role","slider"),e.setAttribute("aria-valuemin",String(t.min)),e.setAttribute("aria-valuemax",String(t.max)),e.setAttribute("aria-valuenow",String(t.value)),e.setAttribute("aria-valuetext",Ao(t)),e.setAttribute("aria-label",t.ariaLabel??t.label),e.title=`${t.ariaLabel??t.label}: ${Ao(t)}`}function pf(e,t){if(Gn(e.taper,e.min,e.max))return ll(e.taper,e.min,e.max,e.value,t.key,t.shiftKey,e.step);const n=e.max-e.min||1,a=typeof e.step=="number"&&e.step>0?e.step:n/100,s=t.shiftKey?a/10:a;return t.key==="Home"?e.min:t.key==="End"?e.max:t.key==="PageUp"?e.value+a*10:t.key==="PageDown"?e.value-a*10:t.key==="ArrowUp"||t.key==="ArrowRight"?e.value+s:t.key==="ArrowDown"||t.key==="ArrowLeft"?e.value-s:null}function hf(e,t){const n=Un(e.id,e.label);e.compact&&(n.dataset.ncCompact=""),e.bipolar&&(n.dataset.ncBipolar="");const a=document.createElement("button");a.type="button",a.className="nc-knob",a.dataset.ncId=e.id;const s=document.createElement("i");s.className="nc-knob-mark",a.append(s);let o=0,r=0;a.addEventListener("pointerdown",c=>{o=c.clientY;const u=t(a);r=u&&"value"in u?Number(u.value):0,a.setPointerCapture?.(c.pointerId),n.dataset.ncDragging="true"});const l=()=>delete n.dataset.ncDragging;a.addEventListener("pointerup",l),a.addEventListener("pointercancel",l),a.addEventListener("lostpointercapture",l),a.addEventListener("pointermove",c=>{if(a.hasPointerCapture&&!a.hasPointerCapture(c.pointerId))return;const u=t(a);if(u?.type!=="knob")return;if(Gn(u.taper,u.min,u.max)){const m=En(u.taper,u.min,u.max,r)-(c.clientY-o)/120;u.onChange(ol(u.taper,u.min,u.max,m));return}const p=u.max-u.min||1,f=Math.min(u.max,Math.max(u.min,r-(c.clientY-o)*p/120));u.onChange(f)}),a.addEventListener("dblclick",()=>{const c=t(a);c?.type==="knob"&&typeof c.defaultValue=="number"&&c.onChange(c.defaultValue)}),a.addEventListener("keydown",c=>{const u=t(a);if(u?.type!=="knob")return;const p=pf(u,c);p!==null&&(c.preventDefault(),u.onChange(Math.min(u.max,Math.max(u.min,p))))});const d=n.querySelector("[data-nc-readout]");return n.insertBefore(a,d),n.append(ee()),de(n,e),n}function ff(e,t){const n=document.createElement("div");if(n.className="nc-choice-row",n.dataset.ncId=e.id,n.dataset.ncRow="",n.setAttribute("role","tablist"),n.setAttribute("aria-label",e.label),e.caption){const a=document.createElement("span");a.className="nc-label nc-choice-caption",a.setAttribute("aria-hidden","true"),a.textContent=e.caption,n.dataset.ncCaption="",n.append(a)}for(const a of e.options){const s=document.createElement("button");s.type="button",s.className="nc-choice",s.dataset.ncChoice=a.value,s.setAttribute("role","tab"),s.textContent=a.label,s.addEventListener("click",()=>{const o=t(n);o?.type==="choice"&&o.onChange(a.value)}),s.addEventListener("keydown",o=>{const r=[...n.querySelectorAll("[data-nc-choice]")],l=r.indexOf(s);let d=l;if(o.key==="ArrowRight"||o.key==="ArrowDown")d=(l+1)%r.length;else if(o.key==="ArrowLeft"||o.key==="ArrowUp")d=(l-1+r.length)%r.length;else if(o.key==="Home")d=0;else if(o.key==="End")d=r.length-1;else return;const c=r[d];c instanceof HTMLButtonElement&&(o.preventDefault(),c.focus(),c.click())}),n.append(s)}return n.append(ee()),Hl(n,e),n}function Hl(e,t){for(const n of e.querySelectorAll("[data-nc-choice]")){if(!(n instanceof HTMLButtonElement))continue;const a=n.dataset.ncChoice===t.value;n.setAttribute("aria-selected",a?"true":"false"),n.tabIndex=a?0:-1}}function mf(e,t){const n=document.createElement("div");n.className="nc-slot-row",n.dataset.ncRow="",n.dataset.ncId=e.id;const a=document.createElement("div");a.className="nc-snap-row",a.setAttribute("role","group"),a.setAttribute("aria-label","Snapshots");for(let u=0;u<e.slots.length;u++){const p=e.slots[u],f=document.createElement("span");f.className="nc-snap-wrap";const m=document.createElement("button");m.type="button",m.className="nc-snap",m.dataset.ncSlot=String(u),m.textContent=p.label,m.title="Recall. Long-press to save or clear. Shift-click saves. Option-click clears.",f.append(m,ge()),gf(f,m,n,u,t),a.append(f)}const s=e.onSparkle?document.createElement("button"):null;s&&(s.type="button",s.className="nc-sparkle",s.setAttribute("aria-label","Surprise me"),s.innerHTML=Ol(),s.append(ge()),s.addEventListener("click",()=>{Ul(n);const u=t(n);u?.type==="slotRow"&&u.onSparkle?.()}));const o=document.createElement("div");o.className="nc-field nc-morph-field",o.dataset.ncSlider="";const r=document.createElement("span");r.className="nc-label",r.textContent="Morph";const l=document.createElement("input");l.type="range",l.className="nc-range nc-morph",l.min="0",l.max="4",l.step="0.01",l.setAttribute("aria-label","Morph time"),l.addEventListener("input",()=>{const u=t(n);u?.type==="slotRow"&&u.onMorph(Number(l.value))});const d=document.createElement("span");d.className="nc-readout nc-morph-readout",d.dataset.ncMorph="",o.append(r,d,l);const c=document.createElement("div");return c.className="nc-slot-line",c.append(a,...s?[s]:[]),n.append(c,o,ee()),jl(n,t),Gl(n,e),n}function Mo(e,t,n,a){const s=n(e);if(s?.type!=="slotRow")return;Nt(e);const o=a.shiftKey?"store":a.altKey?"clear":"recall";s.onSlot(t,o)}function gf(e,t,n,a,s){let o=0,r=0,l=0,d=!1,c=!1,u=!1,p=!1;const f=()=>{window.clearTimeout(o),o=0},m=k=>{const w=k.clientX-r,y=k.clientY-l;w*w+y*y>$o*$o&&(d=!0,f())},g=()=>{p&&(p=!1,window.removeEventListener("pointermove",m),window.removeEventListener("pointerup",b),window.removeEventListener("pointercancel",h))},b=k=>{const w=o!==0&&!d&&!c;f(),g(),w&&(u=!0,Mo(n,a,s,k))},h=()=>{d=!0,f(),g()};e.addEventListener("pointerdown",k=>{k.button===0&&(g(),c=!1,d=!1,u=!1,r=k.clientX,l=k.clientY,f(),o=window.setTimeout(()=>{o=0,!d&&(c=!0,bf(n,t,a,s))},Qh),p=!0,window.addEventListener("pointermove",m),window.addEventListener("pointerup",b),window.addEventListener("pointercancel",h))}),e.addEventListener("contextmenu",k=>k.preventDefault()),e.addEventListener("click",k=>{if(u||c||d){u=!1,c=!1,d=!1;return}Mo(n,a,s,k)})}function jl(e,t){if(e.querySelector(".nc-slot-menu"))return;const n=document.createElement("div");n.className="nc-slot-menu",n.hidden=!0,n.setAttribute("role","menu"),n.setAttribute("aria-label","Slot");const a=To("Save","store"),s=To("Clear","clear");n.append(a,s);const o=document.createElement("div");o.className="nc-slot-scrim",o.hidden=!0,o.setAttribute("aria-hidden","true"),o.addEventListener("pointerdown",r=>{r.preventDefault(),r.stopPropagation(),Nt(e)}),o.addEventListener("click",r=>r.stopPropagation()),e.append(o,n),n.addEventListener("click",r=>{const l=r.target;if(!(l instanceof HTMLButtonElement))return;const d=t(e);if(d?.type!=="slotRow")return;const c=Number(n.dataset.ncIndex);l.dataset.ncSlotOp==="store"?(d.onSlot(c,"store"),Nt(e)):l.dataset.ncSlotOp==="clear"&&(d.onSlot(c,"clear"),Nt(e))}),e.addEventListener("keydown",r=>{r.key==="Escape"&&Nt(e)})}function To(e,t){const n=document.createElement("button");return n.type="button",n.className="nc-menu-btn",n.dataset.ncSlotOp=t,n.setAttribute("role","menuitem"),n.textContent=e,n}function bf(e,t,n,a){jl(e,a);const s=e.querySelector(".nc-slot-menu");if(!(s instanceof HTMLElement))return;const o=e.querySelector(".nc-slot-scrim");o instanceof HTMLElement&&(o.hidden=!1),s.hidden=!1,s.dataset.ncIndex=String(n);const r=e.getBoundingClientRect(),l=t.getBoundingClientRect();s.style.left=`${l.left-r.left}px`,s.style.top=`${l.bottom-r.top}px`,s.querySelector("button")?.focus()}function Nt(e){const t=e.querySelector(".nc-slot-menu"),n=e.querySelector(".nc-slot-scrim");t instanceof HTMLElement&&(t.hidden=!0),n instanceof HTMLElement&&(n.hidden=!0)}function Gl(e,t){for(const s of e.querySelectorAll("[data-nc-slot]")){if(!(s instanceof HTMLButtonElement))continue;const o=Number(s.dataset.ncSlot),r=t.slots[o];if(!r)continue;s.textContent=r.label,r.filled?s.dataset.filled="true":delete s.dataset.filled,r.active?s.dataset.active="true":delete s.dataset.active,r.edited?s.dataset.edited="true":delete s.dataset.edited,r.queued?s.dataset.queued="true":delete s.dataset.queued,r.queued&&r.pulse?s.dataset.pulse="true":delete s.dataset.pulse;const l=[r.filled?"saved":"empty",r.active?"playing":"",r.edited?"edited":"",r.queued?"queued, tap again to switch now":""];s.setAttribute("aria-label",[r.label,...l.filter(Boolean)].join(", "))}const n=e.querySelector(".nc-morph");n instanceof HTMLInputElement&&document.activeElement!==n&&(n.value=String(t.morph));const a=e.querySelector("[data-nc-morph]");a&&(a.textContent=t.morphText)}function Ul(e){const t=e.dataset.ncLastFill||null,n=cp(t);e.dataset.ncLastFill=n;const a=dp(n);if(a)for(const[s,o]of Object.entries(a))e.style.setProperty(s,o)}function yf(e,t){const n=document.createElement("button");n.type="button",n.className="nc-fill",n.dataset.ncFill="",n.textContent="Fill",n.title="Hold for a fill",n.setAttribute("aria-pressed","false");let a=!1;const s=o=>{if(a===o)return;a=o,n.setAttribute("aria-pressed",o?"true":"false");const r=t(e);r?.type==="stepGrid"&&r.onFill?.(o)};n.addEventListener("pointerdown",o=>{o.button===0&&(o.preventDefault(),n.setPointerCapture?.(o.pointerId),s(!0))});for(const o of["pointerup","pointercancel","lostpointercapture","blur"])n.addEventListener(o,()=>s(!1));return n.addEventListener("keydown",o=>{o.key!==" "&&o.key!=="Enter"||(o.preventDefault(),o.repeat||s(!0))}),n.addEventListener("keyup",o=>{o.key!==" "&&o.key!=="Enter"||(o.preventDefault(),s(!1))}),n.addEventListener("contextmenu",o=>o.preventDefault()),n}function wf(e,t){const n=document.createElement("div");n.className="nc-section",n.dataset.ncId=e.id;const a=document.createElement("div");a.className="nc-seg",a.setAttribute("role","radiogroup"),a.setAttribute("aria-label","Step tool");const s=h=>{const k=document.createElement("button");return k.type="button",k.setAttribute("role","radio"),k.textContent=h,a.append(k),k},o=s("Note"),r=s("Accent");r.dataset.ncAccentMode="";const l=h=>{for(const k of[o,r]){const w=k===h;k.setAttribute("aria-checked",w?"true":"false"),k.tabIndex=w?0:-1}};l(o);for(const h of[o,r])h.addEventListener("click",()=>l(h));a.addEventListener("keydown",h=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(h.key))return;h.preventDefault();const k=r.getAttribute("aria-checked")==="true"?o:r;l(k),k.focus()});const d=document.createElement("div");if(d.className="nc-step-tools",d.append(a),e.onFill&&d.append(yf(n,t)),e.onClear){const h=document.createElement("button");h.type="button",h.className="nc-fill nc-clear",h.dataset.ncClear="",h.textContent=e.clearLabel??"Clear",h.title="Clear every step (Undo takes it back)",h.addEventListener("click",()=>{const k=t(n);k?.type==="stepGrid"&&k.onClear?.()}),d.append(h)}n.append(d);for(const h of e.rows){const k=document.createElement("div");k.className="nc-row",k.dataset.ncRow="";const w=document.createElement("button");w.type="button",w.className="nc-name",w.textContent=h.label,w.setAttribute("aria-label",`Select ${h.label}`),h.lane&&(w.dataset.ncLane=String((h.lane-1)%4+1));let y=!1,$=0;w.addEventListener("pointerdown",v=>{y=!1,!(v.pointerType==="mouse"||v.button!==0)&&($=window.setTimeout(()=>{const E=t(n);E?.type!=="stepGrid"||!E.selectedRows||(y=!0,E.onSelectRow?.(E.rows.findIndex(M=>M.id===h.id),!0))},rf))});for(const v of["pointerup","pointercancel","pointerleave"])w.addEventListener(v,()=>window.clearTimeout($));w.addEventListener("contextmenu",v=>{y&&v.preventDefault()}),w.addEventListener("click",v=>{const E=t(n);if(E?.type!=="stepGrid")return;if(y){y=!1;return}const M=E.rows.findIndex(N=>N.id===h.id),L=!!E.selectedRows&&(v.shiftKey||v.metaKey||v.ctrlKey);E.onSelectRow?.(M,L)}),w.addEventListener("keydown",v=>vf(n,w,v));const S=[];for(const v of["mute","solo"]){if(!(v==="mute"?e.onMute:e.onSolo))continue;const M=document.createElement("span");M.className="nc-ms-wrap";const L=document.createElement("button");L.type="button",L.className="nc-ms",L.dataset.ncMs=v,L.textContent=v==="mute"?"M":"S",L.setAttribute("aria-label",`${v==="mute"?"Mute":"Solo"} ${h.label}`),M.append(L,ge()),M.addEventListener("click",()=>{const N=t(n);if(N?.type!=="stepGrid")return;const R=N.rows.findIndex(_=>_.id===h.id);(v==="mute"?N.onMute:N.onSolo)?.(R)}),S.push(M)}const x=document.createElement("div");x.className="nc-steps";for(let v=0;v<h.steps.length;v++){const E=document.createElement("span");E.className="nc-step-wrap";const M=document.createElement("button");M.type="button",M.className="nc-step",M.dataset.ncStep=`${h.id}:${v}`,M.setAttribute("aria-label",`${h.label} step ${v+1}`),E.append(M,ge()),E.addEventListener("click",L=>{const N=t(n);if(N?.type!=="stepGrid")return;const R=N.rows.findIndex(X=>X.id===h.id),_=r.getAttribute("aria-checked")==="true";N.onToggle(R,v,L.shiftKey||_)}),x.append(E)}if(e.onLength&&x.append(xf(n,x,h,t)),k.append(...S,w,x),e.onDice){const v=document.createElement("button");v.type="button",v.className="nc-sparkle nc-row-dice",v.dataset.ncDice=h.id,v.setAttribute("aria-label",`Re-roll ${h.label}`),v.title=`Re-roll ${h.label}: new steps for this lane (Undo takes it back)`,v.innerHTML=Eo(),v.append(ge()),v.addEventListener("click",()=>{const E=t(n);E?.type==="stepGrid"&&E.onDice?.(E.rows.findIndex(M=>M.id===h.id))}),k.append(v)}k.addEventListener("click",v=>{if(v.target!==k)return;const E=t(n);E?.type==="stepGrid"&&E.onSelectRow?.(E.rows.findIndex(M=>M.id===h.id))}),Lo(n,x,".nc-step-wrap",t,r,()=>h.id),n.append(k)}const c=document.createElement("div");c.className="nc-pads-head";const u=(h,k,w)=>{const y=document.createElement("button");return y.type="button",y.className=h,y.textContent=k,w&&y.setAttribute("aria-label",w),y},p=u("nc-pads-step","‹","Previous lane"),f=u("nc-pads-step","›","Next lane"),m=document.createElement(e.onLength?"button":"span");m.className="nc-pads-label",m.setAttribute("aria-live","polite"),e.onLength&&(m.type="button",m.dataset.ncLenToggle="",m.addEventListener("click",()=>{const h=t(n);h?.type==="stepGrid"&&(n.dataset.ncLenMode==="true"?delete n.dataset.ncLenMode:n.dataset.ncLenMode="true",li(n,h))}));for(const[h,k]of[[p,-1],[f,1]])h.addEventListener("click",()=>{const w=t(n);if(w?.type!=="stepGrid"||w.rows.length===0)return;const y=w.rows.length;w.onSelectRow?.(((nn(w)+k)%y+y)%y)});if(c.append(p,m,f),e.onDice){const h=u("nc-pads-step nc-pads-dice","","Re-roll lane");h.dataset.ncPadsDice="",h.innerHTML=Eo(),h.addEventListener("click",()=>{const k=t(n);if(k?.type!=="stepGrid")return;const w=nn(k);w>=0&&k.onDice?.(w)}),c.append(h)}if(e.transport){const h=u("nc-pads-play","Play");h.dataset.ncPadsPlay="",h.addEventListener("click",()=>{const k=t(n);k?.type==="stepGrid"&&k.transport?.onToggle()}),c.append(h)}n.append(c);const g=document.createElement("div");g.className="nc-pads",g.setAttribute("role","group");const b=Math.max(0,...e.rows.map(h=>h.steps.length));for(let h=0;h<b;h++){const k=document.createElement("button");k.type="button",k.className="nc-pad",k.dataset.ncPad=String(h),k.textContent=String(h+1),k.addEventListener("click",w=>{const y=t(n);if(y?.type!=="stepGrid")return;const $=nn(y);if($<0)return;if(n.dataset.ncLenMode==="true"){y.onLength?.($,h+1);return}const S=r.getAttribute("aria-checked")==="true";y.onToggle($,h,w.shiftKey||S)}),g.append(k)}return Lo(n,g,".nc-pad",t,r,()=>{const h=t(n);return h?.type==="stepGrid"?h.rows[nn(h)]?.id:void 0}),n.append(g),n.append(ee()),li(n,e),n}function nn(e){const t=e.rows.findIndex(n=>n.id===e.selectedRow);return t>=0?t:e.rows.length>0?0:-1}function Lo(e,t,n,a,s,o){let r="on",l=!0,d=-1;const c=(u,p)=>{const f=u.rows[d]?.steps[p];!f||p>=u.rows[d].length||(u.onSet?u.onSet(d,p,r,l):!!f[r]!==l&&u.onToggle(d,p,r==="accent"))};_h(t,n,u=>{const p=a(e);if(p?.type==="stepGrid"){if(e.dataset.ncLenMode==="true"&&t.classList.contains("nc-pads")){if(u.kind!=="paint")return;const f=p.rows.findIndex(m=>m.id===o());f>=0&&p.rows[f].length!==u.pad+1&&p.onLength?.(f,u.pad+1);return}if(u.kind==="paint"){if(u.phase==="start"){const f=o();d=p.rows.findIndex(g=>g.id===f);const m=p.rows[d]?.steps[u.pad];if(!m)return;r=s.getAttribute("aria-checked")==="true"?"accent":"on",l=!m[r]}c(p,u.pad)}else if(u.kind==="long"){const f=o(),m=p.rows.findIndex(b=>b.id===f),g=t.querySelectorAll(n)[u.pad];m>=0&&g instanceof HTMLElement&&p.onLongPress?.(m,u.pad,g)}}})}function vf(e,t,n){if(n.key!=="ArrowDown"&&n.key!=="ArrowUp"&&n.key!=="Home"&&n.key!=="End")return;const a=[...e.querySelectorAll(".nc-name")],s=a.indexOf(t);let o=s;n.key==="ArrowDown"?o=s+1:n.key==="ArrowUp"?o=s-1:n.key==="Home"?o=0:o=a.length-1;const r=a[o];!(r instanceof HTMLElement)||r===t||(n.preventDefault(),r.focus(),r.click())}function xf(e,t,n,a){const s=document.createElement("button");s.type="button",s.className="nc-len-handle",s.dataset.ncLen=n.id,s.setAttribute("role","slider"),s.setAttribute("aria-valuemin","1"),s.setAttribute("aria-valuemax",String(n.steps.length)),s.append(ge());const o=c=>{const u=a(e);if(u?.type!=="stepGrid")return;const p=u.rows.findIndex(g=>g.id===n.id),f=u.rows[p];if(!f)return;const m=Math.max(1,Math.min(f.steps.length,c));m!==f.length&&u.onLength?.(p,m)},r=c=>{const u=[...t.querySelectorAll(".nc-step")];let p=1;return u.forEach((f,m)=>{const g=f.getBoundingClientRect();g.width>0&&c>=g.left+g.width/2&&(p=m+1)}),p},l=c=>o(r(c.clientX)),d=()=>{window.removeEventListener("pointermove",l),window.removeEventListener("pointerup",d),window.removeEventListener("pointercancel",d),delete s.dataset.dragging};return s.addEventListener("pointerdown",c=>{c.button===0&&(c.preventDefault(),s.dataset.dragging="true",window.addEventListener("pointermove",l),window.addEventListener("pointerup",d),window.addEventListener("pointercancel",d))}),s.addEventListener("keydown",c=>{const u=a(e);if(u?.type!=="stepGrid")return;const p=u.rows.find(m=>m.id===n.id);if(!p)return;const f={ArrowLeft:p.length-1,ArrowDown:p.length-1,ArrowRight:p.length+1,ArrowUp:p.length+1,Home:1,End:p.steps.length};c.key in f&&(c.preventDefault(),o(f[c.key]))}),s}const ya=new WeakMap,an=new WeakMap;function kf(e){return e?(an.has(e)||(an.set(e,_a(e)),Jr(t=>{an.set(e,t);for(const n of e.querySelectorAll("[data-nc-velocity]"))ri(n,Number(n.getAttribute("data-nc-velocity")))},e)),an.get(e)):"light"}function ri(e,t){const n=typeof t=="number"&&Number.isFinite(t)?t:null,a=n===null?null:kf(e.ownerDocument),s=n===null?null:`${a} ${n}`;if(!(ya.has(e)&&ya.get(e)===s)){if(ya.set(e,s),n===null){for(const o of Object.keys(Js(1)))e.style.removeProperty(o);e.removeAttribute("data-nc-velocity");return}e.setAttribute("data-nc-velocity",String(n));for(const[o,r]of Object.entries(Js(n,Qs[a]??Qs.light)))e.style.setProperty(o,r)}}function Co(e,t){const n=typeof t?.mark=="string"?t.mark.trim().slice(0,2):"";n?e.dataset.ncMark!==n&&(e.dataset.ncMark=n):"ncMark"in e.dataset&&delete e.dataset.ncMark}function li(e,t){const n=t.rows.some(u=>u.solo),a=e.querySelector("[data-nc-clear]");a&&a.textContent!==(t.clearLabel??"Clear")&&(a.textContent=t.clearLabel??"Clear");const s=e.querySelector(".nc-pads"),o=t.rows.find(u=>u.id===t.selectedRow)??t.rows[0],r=e.querySelector(".nc-pads-label"),l=e.dataset.ncLenMode==="true"&&!!t.onLength;r instanceof HTMLElement&&o&&(r.textContent=l?`${o.label} · ${o.length}`:o.label,t.onLength&&(r.setAttribute("aria-pressed",l?"true":"false"),r.setAttribute("aria-label",l?`${o.label} length ${o.length} steps: tap or drag the pads to set the end, tap here when done`:`${o.label}, ${o.length} steps: tap to set the length`)));const d=e.querySelector("[data-nc-pads-dice]");d instanceof HTMLElement&&o&&(d.setAttribute("aria-label",`Re-roll ${o.label}`),d.title=`Re-roll ${o.label}: new steps for this lane (Undo takes it back)`);const c=e.querySelector("[data-nc-pads-play]");if(c instanceof HTMLElement){const u=!!t.transport?.playing,p=t.transport?.label??(u?"Stop":"Play");c.textContent!==p&&(c.textContent=p),c.setAttribute("aria-pressed",u?"true":"false");const f=t.transport?.ariaLabel;f?c.setAttribute("aria-label",f):c.removeAttribute("aria-label")}if(s instanceof HTMLElement&&o){s.setAttribute("aria-label",`${o.label} steps`),o.lane&&(s.dataset.ncLane=String((o.lane-1)%4+1)),o.mute||n&&!o.solo?s.dataset.silent="true":delete s.dataset.silent;const u=o.length>0?(t.playhead%o.length+o.length)%o.length:-1;for(const p of s.querySelectorAll("[data-nc-pad]")){const f=Number(p.getAttribute("data-nc-pad")),m=o.steps[f];p instanceof HTMLButtonElement&&(p.hidden=!m||!l&&f>=o.length,l&&f>=o.length?p.dataset.out="true":delete p.dataset.out,l&&f===o.length-1?p.dataset.end="true":delete p.dataset.end,p.setAttribute("aria-label",`${o.label} step ${f+1}${m?.markLabel?`, ${m.markLabel}`:""}`),Co(p,m),p.setAttribute("aria-pressed",m?.on?"true":"false"),m?.accent?p.dataset.accent="true":delete p.dataset.accent,m?.dim?p.dataset.dim="true":delete p.dataset.dim,ri(p,m?.velocity),t.playhead>=0&&f===u?p.dataset.playhead="true":delete p.dataset.playhead)}}for(const u of t.rows){for(let g=0;g<u.steps.length;g++){const b=u.steps[g],h=e.querySelector(`[data-nc-step="${u.id}:${g}"]`);if(!(h instanceof HTMLButtonElement))continue;const k=h.closest(".nc-row");if(k instanceof HTMLElement){t.selectedRow===u.id?k.dataset.selected="true":delete k.dataset.selected;const S=t.selectedRow!==u.id&&(t.selectedRows??[]).includes(u.id);S?k.dataset.picked="true":delete k.dataset.picked;const x=k.querySelector(".nc-name");x instanceof HTMLElement&&(x.setAttribute("aria-pressed",t.selectedRow===u.id||S?"true":"false"),x.textContent!==u.label&&(x.textContent=u.label,x.setAttribute("aria-label",`Select ${u.label}`))),u.mute||n&&!u.solo?k.dataset.silent="true":delete k.dataset.silent;for(const E of k.querySelectorAll("[data-nc-ms]")){const M=E.getAttribute("data-nc-ms")==="mute"?u.mute:u.solo;E.setAttribute("aria-pressed",M?"true":"false")}}h.setAttribute("aria-pressed",b.on?"true":"false");const w=`${u.label} step ${g+1}${b.markLabel?`, ${b.markLabel}`:""}`;h.getAttribute("aria-label")!==w&&h.setAttribute("aria-label",w),Co(h,b),b.accent?h.dataset.accent="true":delete h.dataset.accent,b.dim?h.dataset.dim="true":delete h.dataset.dim,g%4===0?h.dataset.bar="true":delete h.dataset.bar,typeof b.velocity=="number"?(h.dataset.velocity="true",h.style.setProperty("--level",`${Math.round(Math.max(0,Math.min(1,b.velocity))*100)}%`)):(delete h.dataset.velocity,h.style.removeProperty("--level")),ri(h,b.velocity);const y=t.playhead>=0&&u.length>0?(t.playhead%u.length+u.length)%u.length:-1;g===y?h.dataset.playhead="true":delete h.dataset.playhead;const $=!!t.onLength&&t.selectedRow===u.id;h.hidden=g>=u.length&&!$,g>=u.length&&$?h.dataset.out="true":delete h.dataset.out}const p=e.querySelector(`[data-nc-len="${u.id}"]`),m=e.querySelector(`[data-nc-step="${u.id}:${Math.max(0,u.length-1)}"]`)?.closest(".nc-step-wrap");if(p instanceof HTMLElement&&m&&m.nextElementSibling!==p){const g=document.activeElement===p;m.after(p),g&&p.focus()}p instanceof HTMLElement&&(p.setAttribute("aria-valuenow",String(u.length)),p.setAttribute("aria-label",`${u.label} length, ${u.length} steps`),p.title=`${u.label}: drag to set the length (${u.length} steps)`)}}function $f(e){const t=document.createElement("div");t.className="nc-field",t.dataset.ncId=e.id;const n=document.createElement("span");n.className="nc-label",n.textContent=e.label;const a=document.createElement("canvas");return a.className="nc-canvas",a.dataset.ncId=e.id,a.dataset.ncPaint=e.paint,t.append(n,a,ee()),t}function Ef(e,t){const n=document.createElement("div");n.className="nc-strip",n.dataset.ncId=e.id,n.setAttribute("role","group"),n.setAttribute("aria-label",e.label),e.master&&(n.dataset.ncMaster="");const a=document.createElement("div");a.className="nc-strip-hd";const s=document.createElement("span");s.className="nc-strip-name",s.dataset.ncStripName="";const o=!e.master&&typeof e.onFold=="function";let r=null;o&&(n.dataset.ncFoldable="",r=Jl(),r.dataset.ncStripHide="",r.addEventListener("click",()=>{const y=t(n);y?.type==="strip"&&(y.onFold?.(y.folded!==!0),document.activeElement!==r&&r.focus())})),a.append(s);let l=null;if(!e.master&&typeof e.onMove=="function"){l=document.createElement("button"),l.type="button",l.className="nc-strip-grip",l.dataset.ncStripGrip="",l.setAttribute("aria-keyshortcuts","Alt+ArrowLeft Alt+ArrowRight");const y=document.createElement("span");y.className="nc-strip-grip-dots",y.setAttribute("aria-hidden","true"),l.append(y),l.addEventListener("keydown",$=>{if($.key!=="ArrowLeft"&&$.key!=="ArrowRight"||$.ctrlKey||$.metaKey||$.shiftKey)return;const S=t(n);S?.type==="strip"&&($.preventDefault(),S.onMove?.($.key==="ArrowLeft"?-1:1))})}if(l&&typeof e.onShade=="function"&&(l.setAttribute("aria-haspopup","dialog"),l.addEventListener("click",()=>zo(n,l,t))),!e.master&&typeof e.onShade=="function"&&a.addEventListener("contextmenu",y=>{y.pointerType==="touch"||y.pointerType==="pen"||y.target instanceof Element&&y.target.closest("input, .nc-strip-remove")||(y.preventDefault(),zo(n,a,t,{x:y.clientX,y:y.clientY}))}),e.onRemove){const y=document.createElement("button");y.type="button",y.className="nc-strip-remove",y.dataset.ncStripRemove="",y.textContent="×",y.addEventListener("click",()=>{const $=t(n);$?.type==="strip"&&$.onRemove?.(y)}),a.append(y)}const d=document.createElement("div");if(d.className="nc-strip-hacks",e.onHacks){const y=document.createElement("span");y.className="nc-hacks-wrap";const $=document.createElement("button");$.type="button",$.className="nc-hacks",$.dataset.ncHacks="",y.append($,ge()),y.addEventListener("click",()=>{const S=t(n);S?.type==="strip"&&S.onHacks?.()}),d.append(y)}const c=document.createElement("div");if(c.className="nc-strip-ms",e.onSendsView){const y=document.createElement("span");y.className="nc-hacks-wrap nc-sends-view-wrap";const $=document.createElement("button");$.type="button",$.className="nc-hacks nc-sends-view",$.dataset.ncSendsView="",y.append($,ge()),y.addEventListener("click",()=>{const S=t(n);S?.type==="strip"&&S.onSendsView?.()}),c.append(y)}for(const y of["mute","solo"]){if(!(y==="mute"?e.onMute:e.onSolo))continue;const S=document.createElement("span");S.className="nc-ms-wrap";const x=document.createElement("button");x.type="button",x.className="nc-ms",x.dataset.ncMs=y,x.textContent=y==="mute"?"M":"S",S.append(x,ge()),S.addEventListener("click",()=>{const v=t(n);v?.type==="strip"&&(y==="mute"?v.onMute:v.onSolo)?.()}),c.append(S)}const u=document.createElement("div");u.className="nc-strip-sends";for(const y of e.sends??[])u.append(Xe({...y,type:"knob",compact:!0},t));const p=document.createElement("div");p.className="nc-strip-pan",e.pan&&p.append(Xe(Ji(e),t));const f=document.createElement("div");f.className="nc-strip-body";const m=document.createElement("span");m.className="nc-scale",m.setAttribute("aria-hidden","true");for(const y of e.ticks??[]){const $=document.createElement("span");$.className="nc-scale-tick",$.style.setProperty("--tick-pos",String(y.value)),$.textContent=y.label,m.append($)}const g=wp({label:`${e.label} level`,value:e.value,step:e.step,valueText:e.valueText,onChange:y=>{const $=t(n);$?.type==="strip"&&$.onChange(y)},onReset:()=>{const y=t(n);y?.type==="strip"&&No(y)}}),b=Sp({channels:e.channels===2?2:1,label:e.label,onClear:()=>{const y=t(n);y?.type==="strip"&&y.onClipClear?.()}});if(f.append(m,g.el,b.el),o){const y=document.createElement("button");y.type="button",y.className="nc-ui-fx-fold nc-strip-fold",y.dataset.ncStripFold="",y.setAttribute("aria-expanded","false");const $=document.createElement("span");$.className="nc-strip-fold-cap",$.setAttribute("aria-hidden","true");const S=document.createElement("span");S.className="nc-ui-fx-fold-name",S.dataset.ncStripFoldName="";const x=document.createElement("span");x.className="nc-strip-fold-pan",x.setAttribute("aria-hidden","true"),x.hidden=!e.pan,y.append($,x,S),y.addEventListener("click",()=>{const v=t(n);if(v?.type!=="strip")return;v.onFold?.(!1);const E=n.querySelector("[data-nc-strip-hide]");E instanceof HTMLElement&&E.focus()}),f.prepend(y)}const h=document.createElement("button");h.type="button",h.className="nc-strip-db",h.dataset.ncReadout="";let k=0;h.addEventListener("click",y=>{const $=t(n);$?.type!=="strip"||!$.onTypeIn||(window.clearTimeout(k),y.detail===0?Fo(n,h,t):y.detail===1&&(k=window.setTimeout(()=>Fo(n,h,t),Mf)))}),h.addEventListener("dblclick",()=>{window.clearTimeout(k);const y=t(n);y?.type==="strip"&&No(y)});const w=document.createElement("div");return w.className="nc-strip-trim",e.trim&&w.append(Xe(Zi(e),t)),r&&n.append(r),l&&n.append(l),n.append(a,w,d,c,u,p,f,h,ee()),Kl(n,e),n}function Ji(e){const t=e.pan;return{type:"knob",id:t.id,label:t.label??"L R",ariaLabel:t.ariaLabel??`${e.label} pan`,min:-1,max:1,step:t.step??.05,value:t.value,valueText:t.valueText??Af(t.value),defaultValue:0,compact:!0,bipolar:!0,help:t.help,onChange:n=>t.onChange(n)}}function Zi(e){const t=e.trim,n=t.min??-12,a=t.max??24;return{type:"knob",id:t.id,label:t.label??"Trim",ariaLabel:t.ariaLabel??`${e.label} trim`,min:n,max:a,step:t.step??.5,value:t.value,valueText:t.valueText??Sf(t.value),defaultValue:t.defaultValue??0,origin:0,compact:!0,bipolar:!0,help:t.help,onChange:s=>t.onChange(s)}}function Sf(e){const t=Math.round((Number(e)||0)*10)/10;if(t===0)return"0 dB";const n=Number.isInteger(t)?String(Math.abs(t)):Math.abs(t).toFixed(1);return`${t>0?"+":"−"}${n} dB`}function Af(e){const t=Math.round(Math.min(1,Math.max(-1,e))*100);return t===0?"C":t<0?`L ${-t}`:`R ${t}`}const Mf=250;function Fo(e,t,n){const a=n(e);if(a?.type!=="strip"||!a.onTypeIn||e.querySelector(".nc-strip-db-input"))return;const s=document.createElement("input");s.type="text",s.className="nc-strip-db-input",s.inputMode="decimal",s.spellcheck=!1,s.autocomplete="off",s.value=a.valueText??Ut(a.value),s.setAttribute("aria-label",`${a.label} level in dB: type a value, Enter to set, Escape to cancel`),t.hidden=!0,t.after(s),s.focus(),s.select?.();let o=!1;const r=l=>{if(o)return;o=!0;const d=s.value;if(s.remove(),t.hidden=!1,l){const c=n(e);c?.type==="strip"&&c.onTypeIn?.(d)}t.focus?.()};s.addEventListener("keydown",l=>{l.key==="Enter"?(l.preventDefault(),r(!0)):l.key==="Escape"&&(l.preventDefault(),r(!1))}),s.addEventListener("blur",()=>r(!1))}function Tf(e,t){const n=document.createElement("div");n.className="nc-strip-add",n.dataset.ncId=e.id;const a=document.createElement("span");a.className="nc-strip-add-face",a.setAttribute("aria-hidden","true");const s=document.createElement("span");s.className="nc-strip-add-plus",s.textContent="+";const o=document.createElement("span");o.className="nc-strip-add-label",a.append(s,o);const r=document.createElement("select");return r.className="nc-strip-add-select",r.addEventListener("change",()=>{const l=t(n),d=r.value;Wl(r),l?.type==="stripAdd"&&d&&l.onAdd(d)}),n.append(a,r,ee()),Vl(n,e),n}function Vl(e,t){const n=e.querySelector(".nc-strip-add-label");n&&(n.textContent=t.label);const a=e.querySelector("select");if(!(a instanceof HTMLSelectElement))return;a.setAttribute("aria-label",t.ariaLabel??t.label);const s=[{value:"",label:t.ariaLabel??t.label,disabled:!0},...t.options],o=u=>u.parentElement?.tagName==="OPTGROUP"?u.parentElement.getAttribute("label"):"",r=[...a.querySelectorAll("option")].map(u=>`${u.value}|${u.textContent}|${u.disabled}|${o(u)}`).join(","),l=s.map(u=>`${u.value}|${u.label}|${u.disabled===!0}|${u.group??""}`).join(",");if(r===l)return;const d=u=>{const p=document.createElement("option");return p.value=u.value,p.textContent=u.label,p.disabled=u.disabled===!0,p},c=new Map;for(const u of s)u.group&&c.set(u.group,[...c.get(u.group)??[],u]);a.replaceChildren(...s.filter(u=>!u.group).map(d),...[...c].map(([u,p])=>{const f=document.createElement("optgroup");return f.setAttribute("label",u),f.append(...p.map(d)),f})),Wl(a)}function Wl(e){const t=e.options[0];t&&(t.selected=!0)}function No(e){e.onReset?e.onReset():typeof e.defaultValue=="number"&&e.onChange(e.defaultValue)}function Kl(e,t){const n=e.querySelector("[data-nc-strip-name]");n&&n.textContent!==t.label&&(n.textContent=t.label);const a=e.querySelector("[data-nc-strip-remove]");a&&(a.setAttribute("aria-label",`Remove ${t.label}`),a.title=`Remove ${t.label}`),e.setAttribute("aria-label",t.label),e.toggleAttribute("data-nc-sends-hidden",t.sendsHidden===!0);const s=e.querySelector(".nc-fader"),o=s?vp(s):void 0;o&&(o.configure({step:t.step}),o.set(t.value),o.setText(t.valueText),o.setLabel(`${t.label} level`)),Ap(e.querySelector(".nc-meter")??void 0)?.setLabel(t.label);const r=e.querySelector(".nc-strip-db");if(r instanceof HTMLElement){const g=t.valueText??Ut(t.value);r.textContent!==g&&(r.textContent=g),r.setAttribute("aria-label",`${t.label} level ${g}`);const b=t.resetText?`Double-click: back to ${t.resetText}`:"Double-click to reset";r.title=t.onTypeIn?`Click to type a value. ${b}`:b}for(const g of e.querySelectorAll("[data-nc-ms]")){const b=g.getAttribute("data-nc-ms"),h=b==="mute"?t.mute===!0:t.solo===!0;g.setAttribute("aria-pressed",h?"true":"false"),g.setAttribute("aria-label",`${b==="mute"?"Mute":"Solo"} ${t.label}`)}const l=e.querySelector("[data-nc-hacks]");if(l){const g=t.hacksLabel??"Hacks";l.textContent!==g&&(l.textContent=g),l.setAttribute("aria-pressed",t.hacks===!0?"true":"false"),l.setAttribute("aria-label",`${g}: ${t.label}`),l.toggleAttribute("data-nc-empty",t.hacksEmpty===!0)}const d=e.querySelector("[data-nc-sends-view]");if(d){const g=t.sendsViewLabel??"Sends";d.textContent!==g&&(d.textContent=g),d.setAttribute("aria-pressed",t.sendsView===!0?"true":"false"),d.setAttribute("aria-label",`${g}: ${t.sendsView===!0?"hide":"show"} the send effects`),d.toggleAttribute("data-nc-empty",t.sendsViewEmpty===!0),Ae(d,t.sendsViewHelp)}const c=e.querySelector("[data-nc-strip-grip]");c instanceof HTMLElement&&(c.setAttribute("aria-label",`Move ${t.label}`),c.title=t.moveHelp??"Drag to move this channel");const u=Yl(t);if(u?e.dataset.ncShade=String(u):delete e.dataset.ncShade,t.silent?e.dataset.silent="true":delete e.dataset.silent,delete e.dataset.ncIdentity,(t.trim||t.trimRow)&&!t.trimHidden?e.dataset.ncTrim="":delete e.dataset.ncTrim,t.trim){const g=e.querySelector(`.nc-strip-trim [data-nc-id="${mt(t.trim.id)}"]`);g&&de(g,Zi(t))}if(t.pan){e.style.setProperty("--nc-strip-pan",String(t.pan.value));const g=e.querySelector(`.nc-strip-pan [data-nc-id="${mt(t.pan.id)}"]`);g&&de(g,Ji(t))}const p=!t.master&&typeof t.onFold=="function"&&t.folded===!0;p?e.dataset.ncFolded="true":delete e.dataset.ncFolded;const f=e.querySelector("[data-nc-strip-hide]");f instanceof HTMLElement&&(Zl(f,p,t.label),Ae(f,t.foldHelp));const m=e.querySelector("[data-nc-strip-fold]");if(m instanceof HTMLElement){m.hidden=!p,m.setAttribute("aria-label",`Expand ${t.label}`);const g=m.querySelector("[data-nc-strip-fold-name]");g&&g.textContent!==t.label&&(g.textContent=t.label),Ae(m,t.foldedHelp??t.foldHelp)}}function Yl(e){const t=e?.shade;return!e?.master&&Number.isInteger(t)&&t>=1&&t<=Xl?t:0}const Xl=8;let sn=null;function zo(e,t,n,a){sn?.();const s=n(e);if(s?.type!=="strip")return null;const o=e.ownerDocument,r=o.defaultView??globalThis,l=o.createElement("div");l.className="nc-strip-menu",l.dataset.ncStripMenu="",l.setAttribute("role","dialog"),l.setAttribute("aria-label",`${s.label}: shade and place`);const d=o.createElement("div");d.className="nc-strip-menu-title",d.id=`nc-strip-menu-title-${String(s.id).replace(/[^\w-]/g,"")}`,d.textContent="Shade";const c=o.createElement("div");c.className="nc-strip-menu-shades",c.setAttribute("role","radiogroup"),c.setAttribute("aria-labelledby",d.id);const u=Yl(s),p=e.querySelector("[data-nc-strip-grip]")??t,f=(w=!1)=>{if(sn!==f)return;sn=null;const y=l.contains(o.activeElement);l.remove(),o.removeEventListener("keydown",b,!0),o.removeEventListener("pointerdown",h,!0),r.removeEventListener("resize",k),(w||y)&&p?.isConnected&&p.focus?.({preventScroll:!0})},m=[0,...Array.from({length:Xl},(w,y)=>y+1)].map(w=>{const y=o.createElement("button");return y.type="button",y.setAttribute("role","radio"),y.setAttribute("aria-checked",w===u?"true":"false"),y.setAttribute("tabindex",w===u?"0":"-1"),y.dataset.ncShadeChoice=String(w),w===0?(y.textContent="Auto",y.setAttribute("aria-label","Auto: alternate light and dark"),y.title="Auto: alternate light and dark"):(y.textContent=String(w),y.setAttribute("aria-label",`Shade ${w}`),y.style.setProperty("--nc-swatch",`var(--nc-ui-strip-shade-${w})`)),y.addEventListener("click",()=>{const $=n(e);f(!0),$?.type==="strip"&&$.onShade?.(w===0?null:w)}),y});if(c.append(...m),c.addEventListener("keydown",w=>{const y=m.indexOf(o.activeElement);if(y<0)return;let $=-1;w.key==="ArrowRight"||w.key==="ArrowDown"?$=(y+1)%m.length:w.key==="ArrowLeft"||w.key==="ArrowUp"?$=(y-1+m.length)%m.length:w.key==="Home"?$=0:w.key==="End"&&($=m.length-1),!($<0)&&(w.preventDefault(),m[y].setAttribute("tabindex","-1"),m[$].setAttribute("tabindex","0"),m[$].focus())}),l.append(d,c),typeof s.onMove=="function"){const w=[...e.parentElement?.children??[]].filter($=>$.classList?.contains("nc-strip")&&!$.hasAttribute("data-nc-master")),y=w.indexOf(e);for(const[$,S,x]of[[-1,"Move left","Alt ←"],[1,"Move right","Alt →"]]){const v=o.createElement("button");v.type="button",v.className="nc-strip-menu-item",v.dataset.ncStripMove=$<0?"left":"right";const E=o.createElement("span");E.textContent=S;const M=o.createElement("kbd");M.textContent=x,M.setAttribute("aria-hidden","true"),v.append(E,M),v.disabled=$<0?y<=0:y<0||y>=w.length-1,v.addEventListener("click",()=>{const L=n(e);f(!0),L?.type==="strip"&&L.onMove?.($)}),l.append(v)}}o.body.append(l),(()=>{const w=t.getBoundingClientRect?.()??{bottom:0,right:0},y=l.offsetWidth,$=l.offsetHeight,S=r.innerWidth||o.documentElement.clientWidth||y,x=r.innerHeight||o.documentElement.clientHeight||$;let v=a?a.x:w.right-y,E=a?a.y:w.bottom+4;v=Math.max(4,Math.min(v,S-y-4)),E+$>x-4&&(E=Math.max(4,(a?a.y:w.top)-$-4)),l.style.left=`${Math.round(v)}px`,l.style.top=`${Math.round(E)}px`})();const b=w=>{if(w.key==="Escape")w.preventDefault(),w.stopPropagation(),f(!0);else if(w.key==="Tab"&&l.contains(o.activeElement)){const y=[...l.querySelectorAll("button:not([disabled])")].filter(x=>x.getAttribute("tabindex")!=="-1"),S=(y.indexOf(o.activeElement)+(w.shiftKey?-1:1)+y.length)%y.length;w.preventDefault(),y[S]?.focus()}},h=w=>{l.contains(w.target)||f(!1)},k=()=>f(!1);return o.addEventListener("keydown",b,!0),o.addEventListener("pointerdown",h,!0),r.addEventListener("resize",k),sn=f,(m.find(w=>w.getAttribute("tabindex")==="0")??m[0]).focus({preventScroll:!0}),{el:l,close:()=>f(!1)}}const ci=typeof ResizeObserver=="function"?new ResizeObserver(Lf):null;function Lf(e){for(const t of e){if(!t.target.isConnected){ci.unobserve(t.target);continue}const n=t.target.parentElement;n?.classList.contains("nc-ui-fx")&&Cf(n)}}function Cf(e){const t=e.querySelector(":scope > :is(.nc-ui-fx-hd, .nc-ui-fx-name)"),n=e.querySelector(":scope > .nc-eq"),a=t instanceof HTMLElement?t.offsetHeight:0,s=n instanceof HTMLElement?n.offsetHeight:0,o=Number.parseFloat(getComputedStyle(e).rowGap)||0;e.style.setProperty("--nc-fx-hd-h",`${a}px`),e.style.setProperty("--nc-fx-pin-h",`${a+s+o}px`)}function Ff(e){if(ci)for(const t of e.querySelectorAll(":scope > :is(.nc-ui-fx-hd, .nc-ui-fx-name, .nc-eq)"))ci.observe(t)}function Nf(e,t){const n=document.createElement("div");n.className="nc-ui-fx",n.dataset.ncId=e.id,n.dataset.ncDepth=String(e.depth);const a=document.createElement("h3");a.className="nc-ui-fx-name",a.id=`${e.id}-name`,a.textContent=e.title;const s=typeof e.onFold=="function",o=!!e.meter,r=typeof e.onRemove=="function";if(e.on===void 0&&!s&&!Nn(e)&&!o&&!r)n.append(a);else{const l=document.createElement("div");if(l.className="nc-ui-fx-hd",l.append(a),o&&l.append(tc(n,"head")),e.on!==void 0){const d=al({checked:e.on,labelledBy:a.id,onChange:c=>{const u=t(d.el);u?.type==="fx"&&u.onToggle?.(c)}});d.el.dataset.ncFxSwitch="",l.append(d.el)}s&&l.append(Pf(n,t)),Nn(e)&&l.append(Of(n,t)),r&&l.append(Rf(t)),n.append(l)}if(s&&n.prepend(Df(n,t)),o&&nc(n,e),o&&e.gauge){const l=Ml(n.ownerDocument);Ae(l,e.gauge.help),n.append(l),ac(n,e,t)}for(const l of e.controls)n.append(Xe(l,t));if(e.more?.length){const l=document.createElement("details");l.className="nc-ui-more";const d=document.createElement("summary");d.textContent=e.moreLabel??"More",l.append(d);for(const c of e.more)l.append(Xe(c,t));n.append(l)}return n.append(ee()),ic(n,e),Ff(n),n}const zf=e=>typeof e.getClientRects=="function"?e.getClientRects().length>0:!e.hidden;function Ql(e){const t=e.querySelector(":scope > [data-nc-fx-fold]"),n=e.querySelector("[data-nc-fx-hide]"),s=e.dataset.ncFolded==="true"&&t&&zf(t)?t:n;s instanceof HTMLElement&&document.activeElement!==s&&s.focus()}function Pf(e,t){const n=Jl();return n.dataset.ncFxHide="",n.addEventListener("click",()=>{const a=t(n);a?.type==="fx"&&(a.onFold?.(a.folded!==!0),Ql(e))}),n}function Jl(){const e=document.createElement("button");e.type="button",e.className="nc-fold-toggle";const t=document.createElement("span");return t.className="nc-fold-tri",t.setAttribute("aria-hidden","true"),e.append(t),e}function Zl(e,t,n){e.setAttribute("aria-expanded",t?"false":"true"),e.setAttribute("aria-label",`${t?"Expand":"Minimize"} ${n}`),e.title=t?"Expand":"Minimize"}function Df(e,t){const n=document.createElement("button");n.type="button",n.className="nc-ui-fx-fold",n.dataset.ncFxFold="",n.setAttribute("aria-expanded","false");const a=document.createElement("span");a.className="nc-ui-fx-fold-state",a.dataset.ncFxFoldState="";const s=document.createElement("span");s.className="nc-ui-fx-fold-name",s.dataset.ncFxFoldName="";const o=document.createElement("span");return o.className="nc-fold-tri",o.setAttribute("aria-hidden","true"),n.append(o,a,s),e.querySelector(':scope > .nc-ui-fx-hd > [data-nc-fx-level="head"]')&&n.append(tc(e,"fold")),n.addEventListener("click",()=>{const r=t(n);if(r?.type==="fx"){if(r.folded!==!0){const d=e.parentElement?.querySelector(':scope > .nc-ui-fx[data-nc-max="row"]')?.querySelector(":scope > .nc-ui-fx-hd > [data-nc-fx-max]");if(d instanceof HTMLElement){d.click();return}}r.onFold?.(!1),Ql(e)}}),n}const xt=new Set;function mn(e,t){const n=e.defaultView;typeof n?.requestAnimationFrame=="function"?n.requestAnimationFrame(t):setTimeout(t,16)}const Nn=e=>e.maximize===!0||e.maximize!==!1&&e.controls.some(t=>t.type==="eqGraph"||t.type==="levelSteps"),qf="(max-width: 768px)";function If(){const e=document.createElement("span");e.className="nc-fx-max-icon",e.setAttribute("aria-hidden","true");for(let t=0;t<4;t++)e.append(document.createElement("i"));return e}function Of(e,t){const n=document.createElement("button");return n.type="button",n.className="nc-fx-max",n.dataset.ncFxMax="",n.dataset.ncMaxToggle="",n.append(If()),n.addEventListener("click",()=>{const a=t(n);a?.type==="fx"&&(ec(e,a,!xt.has(a.id)),n.focus())}),n}function Rf(e){const t=document.createElement("button");return t.type="button",t.className="nc-fx-remove",t.dataset.ncFxRemove="",t.textContent="×",t.addEventListener("click",()=>{const n=e(t);n?.type==="fx"&&n.onRemove?.(t)}),t}function ec(e,t,n){n?xt.add(t.id):xt.delete(t.id),es(e,t)}function _f(e,t){t?.type==="fx"&&xt.has(t.id)&&ec(e,t,!1)}function Bf(e){return e.ownerDocument.defaultView?.matchMedia?.(qf).matches?"tall":e.closest('[data-nc-layout="console"] [data-nc-area="fx"]')?"row":"over"}function es(e,t){const n=e.querySelector(":scope > .nc-ui-fx-hd > [data-nc-fx-max]"),a=Nn(t)&&xt.has(t.id)&&!(typeof t.onFold=="function"&&t.folded===!0);if(n instanceof HTMLElement&&(n.hidden=!Nn(t)||typeof t.onFold=="function"&&t.folded===!0,e.hasAttribute("data-nc-maxable")===n.hidden&&(e.toggleAttribute("data-nc-maxable",!n.hidden),mn(e.ownerDocument,()=>{for(const r of e.querySelectorAll(".nc-eq"))r instanceof HTMLElement&&vt(r)})),n.setAttribute("aria-pressed",a?"true":"false"),n.setAttribute("aria-label",`${a?"Restore":"Maximize"} ${t.title}`),n.title=a?"Restore (Esc)":"Maximize",Ae(n,t.maxHelp)),!a){e.dataset.ncMax&&Po(e);return}if(!e.isConnected){const r=()=>e.isConnected&&xt.has(t.id)&&es(e,t);queueMicrotask(()=>{e.isConnected?r():mn(e.ownerDocument,r)});return}const s=Bf(e),o=[...e.children].filter(r=>r.matches?.(".nc-field, [data-nc-slider]")).length;o>0&&e.style.setProperty("--nc-fx-dials",String(o)),e.dataset.ncMax!==s&&(e.dataset.ncMax&&Po(e),e.dataset.ncMax=s,s==="over"&&Hf(e,t)),jf(e.ownerDocument),s==="over"&&ts(e),mn(e.ownerDocument,()=>{for(const r of e.querySelectorAll(".nc-eq"))r instanceof HTMLElement&&vt(r)})}function Po(e){const t=e.dataset.ncMax;delete e.dataset.ncMax,e.style.removeProperty("--nc-fx-dials"),t==="over"&&(e.previousElementSibling?.matches(".nc-fx-ghost")&&e.previousElementSibling.remove(),e.querySelector(":scope > .nc-ui-fx-hd > .nc-fx-close")?.remove(),e.style.removeProperty("left"),e.style.removeProperty("top"),e.style.removeProperty("width"),e.removeAttribute("role"),e.removeAttribute("aria-label")),mn(e.ownerDocument,()=>{for(const n of e.querySelectorAll(".nc-eq"))n instanceof HTMLElement&&vt(n)})}function Hf(e,t){const n=document.createElement("div");n.className="nc-fx-ghost",n.setAttribute("aria-hidden","true"),n.style.height=`${e.offsetHeight}px`,e.before(n),e.setAttribute("role","region"),e.setAttribute("aria-label",`${t.title}, maximized`);const a=document.createElement("button");a.type="button",a.className="nc-fx-close",a.textContent="×",a.setAttribute("aria-label",`Close ${t.title}`),a.title="Close (Esc)",a.addEventListener("click",()=>{const s=e.querySelector("[data-nc-fx-max]");s instanceof HTMLElement&&s.click()}),e.querySelector(":scope > .nc-ui-fx-hd")?.append(a)}function ts(e){const t=e.previousElementSibling,n=e.closest(".nc-module");if(!(t instanceof HTMLElement)||!t.matches(".nc-fx-ghost")||!(n instanceof HTMLElement))return;const a=n.parentElement instanceof HTMLElement?n.parentElement:n,s=e.ownerDocument.defaultView,o=Number.parseFloat(s?.getComputedStyle(a).columnGap??"")||0,r=Wp(t.getBoundingClientRect(),n.getBoundingClientRect(),a.getBoundingClientRect(),o,s?.innerWidth??Number.POSITIVE_INFINITY);e.style.left=`${r.left}px`,e.style.top=`${r.top}px`,e.style.width=`${r.width}px`}const Do=new WeakSet;function jf(e){Do.has(e)||(Do.add(e),e.addEventListener("keydown",t=>{if(t.key!=="Escape"||t.defaultPrevented)return;const n=[...e.querySelectorAll(".nc-ui-fx[data-nc-max]")],s=(n.find(o=>o.contains(e.activeElement))??n[n.length-1])?.querySelector("[data-nc-fx-max]");s instanceof HTMLElement&&(t.preventDefault(),s.click())}),e.defaultView?.addEventListener("resize",()=>{for(const t of e.querySelectorAll('.nc-ui-fx[data-nc-max="over"]'))t instanceof HTMLElement&&ts(t)}))}const di=new WeakMap;function tc(e,t){const n=Eh(e.ownerDocument);return n.dataset.ncFxLevel=t,n}function nc(e,t){const n=[...e.querySelectorAll("[data-nc-fx-level]")];if(!n.length)return;for(const s of n)Ae(s,t.meterHelp);const a=di.get(e);a?a.set(t.meter):di.set(e,Th(n,t.meter))}const ui=new WeakMap;function ac(e,t,n){const a=e.querySelector(":scope > .nc-comp-gauge");if(!a)return;const s=()=>{const l=n?n(e):null;return l?.type==="fx"?l:t},o={source:t.meter??null,threshold:()=>s().gauge?.threshold?.()??null,on:()=>s().on!==!1},r=ui.get(e);r?r.set(o):ui.set(e,Cl(a,o))}function ic(e,t){(t.meter||di.has(e))&&nc(e,t),ui.has(e)&&ac(e,t,null);const n=e.querySelector(".nc-ui-fx-name");n&&(n.textContent=t.title);const a=e.querySelector("[data-nc-fx-switch]");a&&a.setAttribute("aria-checked",t.on?"true":"false"),t.on===!1?e.dataset.ncDim="true":delete e.dataset.ncDim;const s=typeof t.onFold=="function"&&t.folded===!0;s?e.dataset.ncFolded="true":delete e.dataset.ncFolded,t.foldSlim===!0?e.dataset.ncFoldSlim="":delete e.dataset.ncFoldSlim;const o=e.querySelector("[data-nc-fx-hide]");o instanceof HTMLElement&&(Zl(o,s,t.title),Ae(o,t.foldHelp)),es(e,t);const r=e.querySelector(":scope > .nc-ui-fx-hd > [data-nc-fx-remove]");if(r instanceof HTMLElement){const d=t.removeLabel??`Remove ${t.title}`;r.hidden=s,r.setAttribute("aria-label",d),r.title=d}const l=e.querySelector(":scope > [data-nc-fx-fold]");if(l instanceof HTMLElement){const d=t.on===void 0?"":t.on?"On":"Off";l.hidden=!s,l.setAttribute("aria-label",`Expand ${t.title}${d?`, ${d.toLowerCase()}`:""}`),l.dataset.on=t.on===!0?"true":"false";const c=l.querySelector("[data-nc-fx-fold-state]");c&&(c.textContent=d,c.hidden=d==="");const u=l.querySelector("[data-nc-fx-fold-name]");u&&(u.textContent=t.title),Ae(l,t.foldHelp)}}function Ae(e,t){t?e.setAttribute("data-nc-help",t):e.removeAttribute("data-nc-help")}function mt(e){return e.replace(/["\\]/g,"\\$&")}function Gf(e,t){for(const n of e.querySelectorAll("canvas")){if(!(n instanceof HTMLCanvasElement))continue;const a=t.find(s=>s.type==="canvas"&&s.id===n.dataset.ncId);a?.type==="canvas"&&cl(n,a)}for(const n of e.querySelectorAll(".nc-eq"))n instanceof HTMLElement&&vt(n);for(const n of e.querySelectorAll('.nc-ui-fx[data-nc-max="over"]'))n instanceof HTMLElement&&ts(n);Zh(e)}const Uf=Ie["toast-duration"];function Vf({message:e,actionLabel:t}){return t?`${e}, ${t}`:String(e)}function Wf(e,t,n,a){const s=l=>({top:l,bottom:l+n}),o=l=>e.some(d=>d&&d.bottom>l.top&&d.top<l.bottom),r=s(t-a-n);return o(r)?o(s(a))?"bottom":"top":"bottom"}function sc(e,t,n,a,s,o){let r=e.bottom+s;const l=Math.max(o,Math.min(e.left,a-o-n.width));for(let d=!0,c=0;d&&c<8;c++){d=!1;for(const u of t)u&&u.bottom>r&&u.top<r+n.height&&u.right>l&&u.left<l+n.width&&(r=u.bottom+s,d=!0)}return{top:r,left:l}}const qo="data-nc-ui-toast-live";function Kf(e,t){let n=t.querySelector(`[${qo}]`);return n||(n=e.createElement("div"),n.setAttribute(qo,""),n.setAttribute("aria-live","polite"),n.setAttribute("aria-atomic","true"),n.setAttribute("role","status"),n.className="nc-ui-toast-live",t.appendChild(n)),n}function Yf({message:e,actionLabel:t,onAction:n,duration:a=Uf,onClose:s,avoid:o=[],anchor:r,host:l,document:d=globalThis.document}={}){l=l??d.body;const c=d.defaultView??globalThis,u=d.createElement("div");u.className="nc-ui-toast",u.setAttribute("data-state","enter");const p=d.createElement("span");p.className="nc-ui-toast-message",p.textContent=e,u.appendChild(p);let f=null;t&&(f=d.createElement("button"),f.type="button",f.className="nc-ui-toast-action",f.textContent=t,u.appendChild(f)),l.appendChild(u);let m="open";const g=D=>D&&typeof D.getBoundingClientRect=="function"?D.getBoundingClientRect():null,b=g(u),h=b?.height||44,k=c.getComputedStyle?.(u),w=Number.parseFloat(k?.getPropertyValue(We("toast-offset")))||16,y=Number.parseFloat(k?.getPropertyValue(We("toast-anchor-gap")))||8,$=g(r),S=c.innerHeight??0,x=o.map(g).filter(Boolean),v=$&&$.bottom>0&&$.top<S?sc($,x,{width:b?.width||0,height:h},c.innerWidth??0,y,w):null;v&&v.top+h<=S?(u.setAttribute("data-placement","anchor"),u.style.top=`${v.top+(c.scrollY??0)}px`,u.style.left=`${v.left+(c.scrollX??0)}px`):u.setAttribute("data-placement",Wf(x,S,h,w));const E=c.requestAnimationFrame?.bind(c)??(D=>setTimeout(D,16));E(()=>E(()=>{m==="open"&&u.setAttribute("data-state","open")})),Kf(d,l).textContent=Vf({message:e,actionLabel:t});let M,L;const N=new Promise(D=>{L=D}),R=D=>{clearTimeout(M),M=setTimeout(()=>at("timeout"),D)};let _=a,X=Date.now();const he=()=>{m==="open"&&(clearTimeout(M),_=Math.max(0,_-(Date.now()-X)))},Jt=()=>{m==="open"&&(X=Date.now(),R(_))};u.addEventListener("pointerenter",he),u.addEventListener("pointerleave",Jt),u.addEventListener("focusin",he),u.addEventListener("focusout",Jt),f?.addEventListener("click",()=>{if(m==="open")try{n?.()}finally{at("action")}}),Number.isFinite(a)&&R(a);function at(D="close"){if(m!=="open")return;m="closing",clearTimeout(M),u.setAttribute("data-state","closing"),s?.(D);const Ts=c.getComputedStyle?.(u),od=Ts?Math.max(0,...String(Ts.transitionDuration||"").split(",").map(Cs=>Number.parseFloat(Cs)*(Cs.trim().endsWith("ms")?1:1e3)||0)):0,Ls=()=>{m!=="gone"&&(m="gone",u.remove(),L(D))};u.addEventListener("transitionend",Ls),setTimeout(Ls,od+50)}return{el:u,close:at,closed:N}}function Io(e){return`${Math.round(Math.min(1,Math.max(0,Number(e)||0))*100)}%`}function Xf({anchor:e,title:t,velocity:n,probability:a,onChange:s,onClose:o,host:r,document:l=globalThis.document}){r=r??l.body;const d=l.defaultView??globalThis,c={velocity:n,probability:a},u=l.createElement("div");u.className="nc-slot-scrim nc-step-editor-scrim";const p=l.createElement("div");p.className="nc-step-editor",p.setAttribute("role","dialog"),p.setAttribute("aria-label",t);const f=l.createElement("div");f.className="nc-step-editor-head";const m=l.createElement("span");m.className="nc-label",m.textContent=t;const g=l.createElement("button");g.type="button",g.className="nc-step-editor-done",g.textContent="Done",f.append(m,g),p.appendChild(f);const b=[];for(const[$,S]of[["velocity","Velocity"],["probability","Chance"]]){const x=l.createElement("label");x.className="nc-step-editor-row";const v=l.createElement("span");v.className="nc-label",v.textContent=S;const E=l.createElement("input");E.type="range",E.className="nc-range",E.min=$==="velocity"?"0.05":"0",E.max="1",E.step="0.05",E.value=String(c[$]),E.setAttribute("data-nc-edit",$);const M=l.createElement("output");M.className="nc-readout",M.textContent=Io(c[$]),E.setAttribute("aria-valuetext",M.textContent),E.addEventListener("input",()=>{c[$]=Number(E.value),M.textContent=Io(c[$]),E.setAttribute("aria-valuetext",M.textContent),s({velocity:c.velocity,probability:c.probability})}),x.append(v,E,M),p.appendChild(x),b.push(E)}if(r.append(u,p),e?.setAttribute?.("data-editing","true"),d.matchMedia?.(`(max-width: ${Kr.breakpoint.md})`).matches??!1)p.setAttribute("data-placement","sheet"),u.setAttribute("data-placement","sheet");else{const $=e?.getBoundingClientRect?.(),S=p.getBoundingClientRect(),x=Number.parseFloat(d.getComputedStyle(p).getPropertyValue("row-gap"))||8;if($){let{top:v,left:E}=sc($,[],{width:S.width,height:S.height},d.innerWidth,x,x);v+S.height>d.innerHeight&&(v=Math.max(x,$.top-x-S.height)),p.style.top=`${v}px`,p.style.left=`${E}px`}p.setAttribute("data-placement","anchor")}b[0]?.focus({preventScroll:!0});let k=!0;const w=$=>{$.key==="Escape"&&($.preventDefault(),y())};function y(){k&&(k=!1,l.removeEventListener("keydown",w,!0),u.remove(),p.remove(),e?.removeAttribute?.("data-editing"),e?.isConnected&&typeof e.focus=="function"&&e.focus({preventScroll:!0}),o?.())}return l.addEventListener("keydown",w,!0),u.addEventListener("pointerdown",$=>{$.preventDefault(),y()}),g.addEventListener("click",y),{el:p,close:y}}const It="data-nc-help",Qf=1e3,Jf=300,Zf=1500,em=4,tm=8;function nm(e,t,n,a=0,s=6,o=8){const r=e.top-s-t.height,l=r>=a+o?"above":"below",d=l==="above"?r:e.bottom+s,c=Math.max(o,Math.min(e.left,n-o-t.width));return{top:Math.round(d),left:Math.round(c),side:l}}const wa=new WeakMap;function am(e){const t=parseFloat(e.defaultView?.getComputedStyle(e.documentElement).getPropertyValue("--nc-host-top")??"");return Number.isFinite(t)?t:0}function im({document:e=globalThis.document,delay:t=Qf}={}){if(!e)return{uninstall(){},hide(){}};const n=wa.get(e);if(n)return n;const a=e.defaultView;let s=null,o=null,r,l=!1,d,c=null,u=!1,p=0;const f=()=>{clearTimeout(r),u&&!l&&(p=Date.now()+Zf),u=!1,s&&(s.hidden=!0,delete s.dataset.pinned)},m=()=>{f(),clearTimeout(d),o=null,c=null,l=!1},g=(v,E)=>{clearTimeout(r),c=E;const M=Date.now()<p?Math.min(t,Jf):t;r=setTimeout(()=>{o===v&&v.isConnected&&!l&&k(v)&&(u=!0)},M)},b=v=>({x:Number(v.clientX)||0,y:Number(v.clientY)||0}),h=(v,E,M)=>!v||Math.hypot(v.x-E.x,v.y-E.y)>M,k=(v,E)=>{const M=E??v.getAttribute(It);if(!M)return!1;s||(s=e.createElement("div"),s.className="nc-ui-help",s.setAttribute("role","tooltip"),s.dataset.testid="nc-help",s.style.position="fixed",s.style.pointerEvents="none",s.style.zIndex="6",e.body.appendChild(s)),s.textContent=M,s.hidden=!1,s.style.visibility="hidden",s.style.top="0px",s.style.left="0px";const L=v.getBoundingClientRect(),N=nm(L,{width:s.offsetWidth,height:s.offsetHeight},a.innerWidth,am(e));return s.style.top=`${N.top}px`,s.style.left=`${N.left}px`,s.dataset.side=N.side,s.style.visibility="",!0},w=v=>{if(l||v.pointerType==="touch")return;const E=v.target&&v.target.closest?v.target.closest(`[${It}]`):null;E!==o&&(m(),!(!E||v.buttons)&&(o=E,g(E,b(v))))},y=v=>{if(l||v.pointerType==="touch"||!o)return;if(v.buttons){f(),c=null;return}const E=b(v);u?h(c,E,tm)&&(f(),g(o,E)):h(c,E,em)&&g(o,E)},$=v=>{!l&&!v.relatedTarget&&m()},S=v=>{(l||v.key==="Escape")&&m()};e.addEventListener("pointerover",w),e.addEventListener("pointermove",y,{passive:!0}),e.addEventListener("pointerout",$),e.addEventListener("pointerdown",m,!0),e.addEventListener("keydown",S),a.addEventListener("scroll",m,!0),a.addEventListener("blur",m);const x={hide:m,pin(v,E,{ms:M=0}={}){return m(),!v||!v.isConnected||!k(v,E)?!1:(l=!0,s.dataset.pinned="",M>0&&(d=setTimeout(m,M)),!0)},uninstall(){m(),e.removeEventListener("pointerover",w),e.removeEventListener("pointermove",y),e.removeEventListener("pointerout",$),e.removeEventListener("pointerdown",m,!0),e.removeEventListener("keydown",S),a.removeEventListener("scroll",m,!0),a.removeEventListener("blur",m),s?.remove(),s=null,wa.delete(e)}};return wa.set(e,x),x}const ns="netcomposer.rhythm.hidden.v1",$e=new WeakMap;function va(){try{return globalThis.localStorage??null}catch{return null}}function oc(e,t=ns){try{const n=JSON.parse(e?.getItem(t)??"[]");return new Set(Array.isArray(n)?n.filter(a=>typeof a=="string"):[])}catch{return new Set}}function Oo(e,t,n,a=ns){const s=oc(e,a);n?s.add(t):s.delete(t);try{e?.setItem(a,JSON.stringify([...s]))}catch{}}function as(e){const t=[...e.controls??[],...(e.sections??[]).flatMap(s=>s.controls)],n=[],a=s=>{if(n.push(s),s.type==="group")for(const o of s.controls)a(o);s.type==="fx"&&n.push(...s.controls,...s.more??[]),s.type==="strip"&&(n.push(...(s.sends??[]).map(o=>({...o,type:"knob",compact:!0}))),s.pan&&n.push(Ji(s)),s.trim&&n.push(Zi(s)))};for(const s of t)a(s);return n}function rc(e,t){if(!(!e||!t))return as(e).find(n=>n.id===t)}function sm(e){return`${`${e.layout??""}:${(e.sections??[]).map(n=>`${n.id}${n.panel?":panel":""}${n.area?`@${n.area}`:""}`).join(",")}`}#${as(e).map(n=>n.type==="stepGrid"?`stepGrid:${n.id}:${n.rows.map(a=>`${a.id}/${a.steps.length}`).join(",")}${n.onMute?":m":""}${n.onSolo?":s":""}`:n.type==="moves"?`moves:${n.id}:${n.groups.map(a=>`${a.id}=${a.moves.map(s=>s.id).join("+")}`).join(",")}`:n.type==="padGrid"?`padGrid:${n.id}:${n.pads.length}:${n.columns??2}`:n.type==="slotRow"?`slotRow:${n.id}:${n.slots.length}${n.onSparkle?":spark":""}`:n.type==="button"?`button:${n.id}${n.onSparkle?":spark":""}`:n.type==="select"?`select:${n.id}:${n.options.map(a=>`${a.group?`${a.group}/`:""}${a.value}${a.disabled?"!":""}`).join(",")}`:n.type==="strip"?`strip:${n.id}:${n.channels??1}:${n.master?"master":""}:${n.onMute?"m":""}${n.onSolo?"s":""}${n.onRemove?"x":""}${n.onHacks?"h":""}${n.onFold?"f":""}${n.pan?`p=${n.pan.id}`:""}${n.trim?`t=${n.trim.id}`:""}:${(n.sends??[]).map(a=>a.id).join(",")}:${(n.ticks??[]).map(a=>`${a.label}@${a.value}`).join(",")}`:n.type==="group"?`group:${n.id}:${n.controls.map(a=>a.id).join(",")}`:n.type==="fx"?`fx:${n.id}:${n.depth}:${n.on===void 0?"":"sw"}${n.onFold?":fold":""}${n.onRemove?":x":""}:${n.controls.map(a=>a.id).join(",")}/${(n.more??[]).map(a=>a.id).join(",")}`:`${n.type}:${n.id}`).join("|")}`}function om(e,t){if(!t.title)return;if(!t.panel){const o=document.createElement("h3");o.className="nc-ui-fx-name",o.textContent=t.title,e.append(o);return}const n=document.createElement("div");n.className="nc-panel-hd";const a=document.createElement("h3");a.className="nc-panel-title",a.textContent=t.title;const s=document.createElement("span");s.className="nc-panel-subject",s.dataset.ncPanelSubject="",n.append(a,s),e.append(n),lc(e,t)}function lc(e,t){if(!t.panel)return;const n=[...e.children].find(o=>o.classList.contains("nc-panel-hd")),a=n?.querySelector(".nc-panel-title"),s=n?.querySelector(".nc-panel-subject");a&&(a.textContent=t.title??""),s&&(s.textContent=t.subject??""),t.lane?e.dataset.ncLane=String(t.lane):delete e.dataset.ncLane}function rm(e){const t=e.closest?.(".nc-module");if(!(t instanceof HTMLElement))return;const n=$e.get(t),a=e.getAttribute?.("data-nc-id")??e.closest?.("[data-nc-id]")?.getAttribute("data-nc-id");return rc(n,a)}function lm(e,t,n){const a=t.sections??[{id:"main",controls:t.controls??[]}],s=sm(t);if(e.dataset.ncSignature===s){for(const o of a){const r=e.querySelector(`[data-nc-section="${_o(o.id)}"]`);r&&lc(r,o);for(const l of o.controls){const d=e.querySelector(`[data-nc-id="${_o(l.id)}"]`);d instanceof Element&&de(d,l)}r instanceof HTMLElement&&pi(r,o,n)}return}e.dataset.ncSignature=s,e.replaceChildren(),t.layout==="console"?e.dataset.ncLayout="console":delete e.dataset.ncLayout;for(const o of a){const r=document.createElement("div");r.className="nc-section",r.dataset.ncSection=o.id,o.inset&&(r.dataset.ncInset="true"),o.area&&(r.dataset.ncArea=o.area),o.label&&(r.setAttribute("role","group"),r.setAttribute("aria-label",o.label)),o.panel&&(r.dataset.ncPanel="true",r.setAttribute("role","region"),o.title&&r.setAttribute("aria-label",o.title)),om(r,o);const l=o.panel?document.createElement("div"):r;o.panel&&(l.className="nc-panel-body",r.append(l));for(const d of o.controls)l.append(Xe(d,rm));e.append(r),pi(r,o,n)}}function cc(e,t,n){const a=t>0?Math.max(1,Math.ceil(e/t)):1,s=Number.isFinite(n)?Math.trunc(n):0;return{pages:a,page:Math.min(a-1,Math.max(0,s))}}const cm="(max-width: 768px)",dc=new WeakMap;function Ro(e){const t=document.createElement("button");t.type="button",t.className="nc-fx-page-btn",t.dataset.ncFxPage=e;const n=e==="prev"?"Previous effects page":"Next effects page";t.setAttribute("aria-label",n),t.title=e==="prev"?"Previous page":"Next page";const a=document.createElement("span");return a.className="nc-fx-page-icon",a.setAttribute("aria-hidden","true"),t.append(a),t}function dm(e,t){const n=[...e.children].find(c=>c.classList.contains("nc-fx-pager"));if(n)return n;const a=document.createElement("div");a.className="nc-fx-pager",a.dataset.ncFxPager="",a.setAttribute("role","group"),a.setAttribute("aria-label","Effects pages");const s=Ro("prev"),o=Ro("next"),r=document.createElement("span");r.className="nc-fx-page-count",r.dataset.ncFxPageCount="",r.setAttribute("aria-hidden","true");const l=document.createElement("span");l.className="nc-ui-toast-live",l.dataset.ncFxPageLive="",l.setAttribute("aria-live","polite"),a.append(s,r,o,l);const d=(c,u)=>{const p=dc.get(e);if(!p||u.getAttribute("aria-disabled")==="true")return;const f=e.querySelectorAll(":scope > .nc-ui-fx").length,{page:m}=cc(f,p.pageSize,(t.pages.get(p.id)??0)+c);t.pages.set(p.id,m),p.onPage?.(m),pi(e,{...p,page:m},t),u.getAttribute("aria-disabled")==="true"&&e.ownerDocument.activeElement===u&&(u===s?o:s).focus(),t.redraw()};return s.addEventListener("click",()=>d(-1,s)),o.addEventListener("click",()=>d(1,o)),e.prepend(a),a}function pi(e,t,n){dc.set(e,t);const a=[...e.querySelectorAll(":scope > .nc-ui-fx")],s=t.pageSize??0,{pages:o,page:r}=cc(a.length,s,t.page??n.pages.get(t.id)??0);if(s>0&&n.pages.set(t.id,r),o<=1){for(const h of[...e.children])h.classList.contains("nc-fx-pager")&&h.remove();delete e.dataset.ncPaged;for(const h of a)delete h.dataset.ncOffPage;return}e.dataset.ncPaged="";const l=e.ownerDocument.defaultView?.matchMedia?.(cm).matches===!0,d=e.closest(".nc-module");a.forEach((h,k)=>{const w=Math.floor(k/s)!==r;if(w?h.dataset.ncOffPage="":delete h.dataset.ncOffPage,w&&!l){const y=d instanceof HTMLElement?$e.get(d):void 0;_f(h,rc(y,h.dataset.ncId))}});const c=dm(e,n),u=c.querySelector('[data-nc-fx-page="prev"]'),p=c.querySelector('[data-nc-fx-page="next"]');u.setAttribute("aria-disabled",r===0?"true":"false"),p.setAttribute("aria-disabled",r===o-1?"true":"false");const f=c.querySelector("[data-nc-fx-page-count]"),m=`${r+1} / ${o}`;f.textContent!==m&&(f.textContent=m);const g=c.querySelector("[data-nc-fx-page-live]"),b=`Effects page ${r+1} of ${o}`;g.textContent!==b&&(g.textContent=b)}function _o(e){return e.replace(/["\\]/g,"\\$&")}function is(e,t=ns){nl();const n=document.createElement("section");n.className="nc nc-module",n.dataset.ncModule=e.id,n.dataset.ncOpen="true",n.dataset.ncPlace="adjacent",n.dataset.ncShade="1",e.lead&&(n.dataset.ncLead=""),e.compact&&(n.dataset.ncCompact="");const a=oc(va(),t).has(e.id),s=document.createElement("header");s.className="nc-module-hd",s.dataset.ncRow="";const o=document.createElement("h2");o.className="nc-title",o.id=`${e.id}-title`;const r=document.createElement("span");r.className="nc-module-end";const l=document.createElement("button");l.type="button",l.className="nc-hide",l.dataset.ncHide="";const d=document.createElement("span");d.className="nc-index",d.dataset.ncIndex="";const c=al({labelledBy:o.id,onChange:w=>($e.get(n)??e).onToggle?.(w)});c.el.dataset.ncModuleSwitch="",r.append(c.el,l,d);const u=document.createElement("span");u.className="nc-snap-msg",u.dataset.ncStatus="",s.append(o,u,r);const p=document.createElement("div");p.className="nc-module-body",p.id=`${e.id}-body`;const f=document.createElement("button");f.type="button",f.className="nc-slim";const m=document.createElement("span");m.className="nc-slim-lines",f.append(m);const g=document.createElement("i");g.className="nc-token-probe",g.dataset.ncProbe="",n.append(g,s,p,f),n.setAttribute("aria-labelledby",o.id);const b=w=>{const y=$e.get(n)??e;n.dataset.ncOpen=w?"false":"true",p.hidden=w,f.hidden=!w,l.textContent=w?"+":"−",l.setAttribute("aria-expanded",w?"false":"true"),l.setAttribute("aria-controls",p.id),l.setAttribute("aria-label",`${w?"Show":"Hide"} ${y.title}`),l.title=w?"Show":"Hide",w?n.dataset.ncSlim="":delete n.dataset.ncSlim};l.addEventListener("click",()=>{const w=n.dataset.ncOpen==="true";Oo(va(),($e.get(n)??e).id,w,t),b(w),hi(n.parentElement)}),f.addEventListener("click",()=>{Oo(va(),($e.get(n)??e).id,!1,t),b(!1),hi(n.parentElement)});const h={pages:new Map,redraw:()=>k.redraw()},k={el:n,update(w){$e.set(n,w),w.compact?n.dataset.ncCompact="":delete n.dataset.ncCompact,o.textContent=w.title,u.textContent=w.status??"",w.status!==void 0?u.setAttribute("aria-live","polite"):u.removeAttribute("aria-live"),m.textContent=w.summary??w.title,c.el.hidden=w.on===void 0,c.set(w.on===!0),w.on===!1?p.dataset.ncDim="true":delete p.dataset.ncDim,f.setAttribute("aria-label",`Show ${w.title}`),lm(p,w,h),b(p.hidden),k.redraw()},redraw(){const w=$e.get(n);w&&Gf(n,as(w))}};return $e.set(n,e),b(a),k.update(e),typeof ResizeObserver<"u"&&new ResizeObserver(()=>k.redraw()).observe(n),Jr(()=>k.redraw(),n.ownerDocument),k}function um(e,t,n="adjacent"){nl(e.ownerDocument),e.classList.add("nc-stack"),e.dataset.ncLayout=n==="stack"?"stack":"adjacent",e.replaceChildren();const a=n==="stack"?"stack":"adjacent";t.forEach((s,o)=>{const r=o%4+1;s.el.dataset.ncShade=String(r),s.el.dataset.ncPlace=a;const l=s.el.querySelector("[data-nc-index]");l&&(l.textContent=String(r).padStart(2,"0")),e.append(s.el),s.redraw()}),hi(e)}function hi(e){if(!(e instanceof HTMLElement))return;if(e.dataset.ncLayout!=="adjacent"){e.style.removeProperty("--astrid-cols"),delete e.dataset.ncStackLast;return}const t=[...e.children].filter(o=>o instanceof HTMLElement&&o.classList.contains("nc-module")),n=t.some(o=>o.hasAttribute("data-nc-lead")),a=t.map(o=>o.hasAttribute("data-nc-slim")?i("module-slim-column"):n?o.hasAttribute("data-nc-lead")?"minmax(0, var(--astrid-lead-fr, 30fr))":"minmax(0, var(--astrid-rest-fr, 23.333fr))":"minmax(0, 1fr)");e.style.setProperty("--astrid-cols",a.join(" "));const s=t.filter(o=>!o.hasAttribute("data-nc-slim"));n&&t.length===4&&s.length===4?e.dataset.ncStackLast="true":delete e.dataset.ncStackLast}function uc(){return new Promise(e=>{if(typeof requestAnimationFrame!="function"){setTimeout(e,0);return}requestAnimationFrame(()=>setTimeout(e,0))})}function pm(e=200){return new Promise(t=>{const n=globalThis.requestIdleCallback;typeof n=="function"?n(()=>t(),{timeout:e}):setTimeout(t,0)})}function hm(e,t={}){const n=new Set,a=(async()=>{await uc();for(const s of e)await pm(t.timeoutMs??200),s.build(),n.add(s)})();return{ready:s=>n.has(s),done:a,toJSON:()=>({built:n.size,total:e.length})}}function ss(){const e=globalThis.scheduler;return typeof e?.yield=="function"?e.yield():typeof MessageChannel!="function"?new Promise(t=>setTimeout(t,0)):new Promise(t=>{const n=new MessageChannel;n.port1.onmessage=()=>{n.port1.close(),t()},n.port2.postMessage(null)})}var fm=[[.125,"1/32"],[.25,"1/16"],[.5,"1/8"],[.75,"1/8 dotted"],[1,"1/4"],[1.5,"1/4 dotted"],[2,"1/2"]],fi=[.25,.5,.75,1,1.5,2],mm=4.9,O={cutoff:{pow:[2e4,150/2e4],div:100,round:!0,zeroNull:!0},hpHz:{pow:[20,100],div:100,round:!0,zeroNull:!0},hpQ:{pow:[.7071,8/.7071],div:100,fixed:3},bpHz:{pow:[100,80],div:100,round:!0},bpQ:{pow:[.4,20],div:100,fixed:2},midHz:{pow:[200,25],div:100,round:!0},eqQ:{pow:[.3,20],div:100,fixed:2},ratio:{pow:[1,20],div:100,fixed:2},rate:{pow:[.05,200],div:100,fixed:3},driveTone:{exp2:[500,5],div:99,round:!0},delayTone:{exp2:[800,4],div:99,round:!0},hallTone:{exp2:[1500,3.7],div:100,round:!0},crunchRate:{pow:[4e3,44100/4e3],div:100,round:!0}},fe={fmt:"wet"},j={fmt:"pct"},ze={fmt:"db"},on={fmt:"signedPct"},Tt={fmt:"num",suffix:" ms"},P={div:100};function T(e,t,n,a,s,o,r,l){var d={key:e,label:t,min:n,max:a,default:s,step:1,k:o,unit:null,format:r};if(l)for(var c in l)d[c]=l[c];return d}function me(e){return e.map(function(t){return{value:t[0],label:t[1]}})}var Ot=[{type:"lowpass",label:"Low-pass filter",hidden:!0,dials:[T("cutoff","Cutoff",0,100,0,1,{fmt:"hz",law:O.cutoff,astrid:!0,zero:"open"})]},{type:"highpass",label:"High-pass filter",hidden:!0,dials:[T("cutoff","Cutoff",0,100,0,1,{fmt:"hz",law:O.hpHz,astrid:!0,zero:"off"}),T("q","Resonance",0,100,0,2,{fmt:"q",law:O.hpQ},{dsp:{law:O.hpQ}})]},{type:"bandpass",label:"Band-pass filter",hidden:!0,dials:[T("centre_hz","Centre",0,100,53,1,{fmt:"hz",law:O.bpHz,astrid:!0},{dsp:{law:O.bpHz}}),T("q","Q",0,100,0,2,{fmt:"q",law:O.bpQ},{dsp:{law:O.bpQ}}),T("mix","Mix",0,100,100,3,fe,{dsp:P,unit:"%"})]},{type:"delay",label:"Delay",fixed:!0,tempoSynced:!0,dials:[T("delay_beats","Timing",.125,2,.75,1,{fmt:"tempoMs"},{step:null,unit:"beats",options:me(fm),overriddenBy:"beats_free",tempoSynced:!0}),T("feedback","Feedback",0,90,35,2,j,{dsp:P,unit:"%"}),T("mix","Wet/dry",0,100,0,3,fe,{dsp:P,unit:"%",astridKey:"wet"}),T("tone","Tone",0,100,100,4,{fmt:"hz",law:O.delayTone,offAt:100},{dsp:{div:99},more:!0}),T("low_cut","Low cut",0,1e3,0,5,{fmt:"hz",zero:"off"},{unit:"Hz",curve:"log",more:!0}),T("mode","Mode",0,1,0,6,{fmt:"option"},{step:null,options:me([[0,"Insert"],[1,"Send"]]),more:!0}),T("send","Send",0,100,100,7,j,{dsp:P,unit:"%",more:!0}),T("mod_send","Accent → send",-100,100,0,8,on,{dsp:P,unit:"%",more:!0}),T("beats_free","Free time",0,2,0,9,{fmt:"freeBeats"},{step:.001,exact:!0,minOn:.125,unit:"beats",tempoSynced:!0,more:!0}),T("pingpong","Ping-pong",0,1,0,10,{fmt:"option"},{step:null,options:me([[0,"Off"],[1,"On"]]),more:!0}),T("offset","Offset",0,100,0,11,{fmt:"offsetMs"},{dsp:P,unit:"%",tempoSynced:!0,more:!0}),T("width","Width",0,200,100,12,j,{dsp:{div:100,add:-1},unit:"%",more:!0})]},{type:"plate",label:"Reverb",fixed:!0,dials:[T("predelay","Pre-delay",0,200,0,1,Tt,{dsp:{div:1e3},unit:"ms"}),T("size","Size",0,100,50,2,{fmt:"fixed",div:100,add:.5,digits:2,suffix:"×"},{dsp:P,unit:"%"}),T("decay","Decay",0,100,50,3,j,{dsp:P,unit:"%"}),T("damping","Damping",0,100,0,4,j,{dsp:P,unit:"%"}),T("mix","Mix",0,100,0,5,fe,{dsp:P,unit:"%"})]},{type:"hall",label:"Hall",own:!0,dials:[T("size","Size",0,100,60,1,j,{dsp:P,unit:"%"}),T("decay","Decay",5,120,35,2,{fmt:"fixed",div:10,add:0,digits:1,suffix:" s"},{dsp:{div:10},unit:"s"}),T("predelay","Pre-delay",0,250,20,3,Tt,{dsp:{div:1e3},unit:"ms"}),T("tone","Tone",0,100,60,4,{fmt:"hz",law:O.hallTone,astrid:!0},{dsp:{law:O.hallTone}}),T("mix","Mix",0,100,25,5,fe,{dsp:P,unit:"%"}),T("low_cut","Low cut",0,1e3,120,6,{fmt:"hz",zero:"off"},{unit:"Hz",curve:"log",more:!0}),T("width","Width",0,100,100,7,j,{dsp:P,unit:"%",more:!0}),T("motion","Motion",0,100,30,8,j,{dsp:P,unit:"%",more:!0})]},{type:"ensemble",label:"Ensemble",own:!0,dials:[T("rate","Rate",0,100,35,1,{fmt:"rate",law:O.rate},{dsp:{law:O.rate}}),T("depth","Depth",0,100,60,2,j,{dsp:P,unit:"%"}),T("width","Width",0,100,80,3,j,{dsp:P,unit:"%"}),T("mix","Mix",0,100,50,4,fe,{dsp:P,unit:"%"}),T("voices","Voices",3,6,3,5,{fmt:"option"},{step:null,options:me([[3,"3"],[6,"6"]]),more:!0}),T("vibrato","Vibrato",0,100,20,6,j,{dsp:P,unit:"%",more:!0})]},{type:"gate",label:"Gate",own:!0,tempoSynced:!0,pattern:!0,dials:[T("rate","Rate",4,16,4,1,{fmt:"option"},{step:null,options:me([[4,"1/4"],[8,"1/8"],[16,"1/16"],[12,"1/8T"]])}),T("swing","Swing",0,100,0,3,j,{dsp:P,unit:"%"}),T("depth","Depth",0,100,90,4,j,{dsp:P,unit:"%"}),T("mix","Mix",0,100,100,5,fe,{dsp:P,unit:"%"}),T("steps","Steps",8,16,8,2,{fmt:"option"},{step:null,options:me([[8,"8"],[16,"16"]]),more:!0}),T("mode","Mode",0,1,0,6,{fmt:"option"},{step:null,options:me([[0,"Volume"],[1,"Filter"]]),more:!0}),T("smooth","Smooth",1,20,4,7,Tt,{unit:"ms",more:!0}),T("spread","Spread",0,100,0,8,j,{dsp:P,unit:"%",more:!0}),T("res","Resonance",0,100,20,9,j,{dsp:P,unit:"%",more:!0})]},{type:"crunch",label:"Crunch",own:!0,note:"Rate with no filter, then Bits: the S950 / SP-1200 grit.",dials:[T("rate","Rate",0,100,78,1,{fmt:"khz",law:O.crunchRate},{step:.1,dsp:{law:O.crunchRate}}),T("bits","Bits",4,16,12,2,{fmt:"num",suffix:"-bit"},{unit:"bits"}),T("hold","Steps",0,1,0,3,{fmt:"option"},{step:null,options:me([[0,"Hard"],[1,"Smooth"]]),more:!0})]},{type:"flanger",label:"Flanger",dials:[T("rate","Rate",0,100,26,1,{fmt:"rate",law:O.rate},{dsp:{law:O.rate}}),T("depth","Depth",0,100,70,2,j,{dsp:P,unit:"%"}),T("feedback","Feedback",-90,90,50,3,on,{dsp:P,unit:"%"}),T("mix","Mix",0,100,50,4,fe,{dsp:P,unit:"%"})]},{type:"chorus",label:"Chorus",dials:[T("rate","Rate",0,100,52,1,{fmt:"rate",law:O.rate},{dsp:{law:O.rate}}),T("depth","Depth",0,100,50,2,j,{dsp:P,unit:"%"}),T("spread","Spread",0,100,70,3,j,{dsp:P,unit:"%"}),T("mix","Mix",0,100,40,4,fe,{dsp:P,unit:"%"})]},{type:"phaser",label:"Phaser",dials:[T("rate","Rate",0,100,39,1,{fmt:"rate",law:O.rate},{dsp:{law:O.rate}}),T("depth","Depth",0,100,70,2,j,{dsp:P,unit:"%"}),T("stages","Stages",4,8,6,3,{fmt:"stages"},{step:null,options:me([[4,"4"],[6,"6"],[8,"8"]])}),T("feedback","Feedback",0,90,30,4,j,{dsp:P,unit:"%"}),T("mix","Mix",0,100,50,5,fe,{dsp:P,unit:"%"})]},{type:"eq",label:"EQ",note:"Drag a dot: up and down for gain, sideways for frequency, the wheel for Q.",fold:"Values",dials:[T("low_db","Low",-18,18,0,1,ze,{unit:"dB"}),T("mid_db","Mid",-18,18,0,2,ze,{unit:"dB"}),T("mid_hz","Mid at",0,100,50,3,{fmt:"hz",law:O.midHz,astrid:!0},{dsp:{law:O.midHz}}),T("mid_q","Mid Q",0,100,40,5,{fmt:"q",law:O.eqQ},{dsp:{law:O.eqQ}}),T("high_db","High",-18,18,0,4,ze,{unit:"dB"}),T("low_hz","Low at",30,600,150,6,{fmt:"hz",astrid:!0},{unit:"Hz",curve:"log",more:!0}),T("lm_db","Low-mid",-18,18,0,8,ze,{unit:"dB",more:!0}),T("lm_hz","Low-mid at",60,1500,400,9,{fmt:"hz",astrid:!0},{unit:"Hz",curve:"log",more:!0}),T("lm_q","Low-mid Q",0,100,40,10,{fmt:"q",law:O.eqQ},{dsp:{law:O.eqQ},more:!0}),T("hm_db","High-mid",-18,18,0,11,ze,{unit:"dB",more:!0}),T("hm_hz","High-mid at",800,12e3,3500,12,{fmt:"hz",astrid:!0},{unit:"Hz",curve:"log",more:!0}),T("hm_q","High-mid Q",0,100,40,13,{fmt:"q",law:O.eqQ},{dsp:{law:O.eqQ},more:!0}),T("high_hz","High at",2e3,16e3,6e3,7,{fmt:"hz",astrid:!0},{unit:"Hz",curve:"log",more:!0})]},{type:"drive",label:"Drive",fixed:!0,dials:[T("drive_db","Drive",0,24,0,1,{fmt:"db",zero:"clean"},{unit:"dB",stepWhen:[{key:"curve",value:1,step:.1}]}),T("output_db","Output",-12,12,0,2,ze,{unit:"dB"}),T("mix","Mix",0,100,100,3,fe,{dsp:P,unit:"%"}),T("curve","Curve",0,1,0,4,{fmt:"option"},{step:null,options:me([[0,"Smooth"],[1,"Acid"]]),more:!0}),T("tone","Tone",0,100,100,5,{fmt:"hz",law:O.driveTone,offAt:100},{dsp:{div:99},more:!0}),T("bias","Bias",0,100,0,8,j,{dsp:P,unit:"%",more:!0}),T("mod_drive","Accent → drive",-100,100,0,6,on,{dsp:P,unit:"%",more:!0}),T("mod_tone","Accent → tone",-100,100,0,7,on,{dsp:P,unit:"%",more:!0})]},{type:"compressor",label:"Compressor",dials:[T("threshold_db","Threshold",-60,0,0,1,ze,{unit:"dB"}),T("ratio","Ratio",0,100,0,2,{fmt:"ratio",law:O.ratio},{dsp:{law:O.ratio}}),T("attack_ms","Attack",1,100,10,3,Tt,{unit:"ms"}),T("release_ms","Release",10,1e3,150,4,Tt,{unit:"ms"}),T("makeup_db","Makeup",0,24,0,5,ze,{unit:"dB"})]},{type:"width",label:"Width",note:"A mono sound has no sides, so width leaves it as it is.",dials:[T("width","Width",0,200,100,1,j,{dsp:P,unit:"%"}),T("balance","Balance",-100,100,0,2,{fmt:"balance"},{dsp:P})]}],gm=Ot.map(function(e){return e.type});Ot.filter(function(e){return!e.hidden}).map(function(e){return e.type});var bm={reverb:"plate"},mi={};function pc(e){return typeof e=="string"&&/^plugin:[a-z0-9]+(?:[.-][a-z0-9]+)*$/.test(e)&&e.length<=71}function os(e){var t=bm[e]||e;return gm.indexOf(t)>=0||typeof t=="string"&&mi[t]?t:null}function ae(e){for(var t=os(e),n=0;n<Ot.length;n++)if(Ot[n].type===t)return Ot[n];return t&&mi[t]?mi[t]:null}function Ue(e,t){if(e.zeroNull&&t<=0)return null;var n=e.pow?e.pow[0]*Math.pow(e.pow[1],t/e.div):e.exp2[0]*Math.pow(2,e.exp2[1]*t/e.div);return e.fixed!==void 0?+n.toFixed(e.fixed):e.round?Math.round(n):n}function hc(e,t){var n=e.dsp;if(!n)return t;if(n.div)return n.add?t/n.div+n.add:t/n.div;var a=Ue(n.law,t);return a===null?0:a}function xa(e,t){return Math.min(mm,e*60/(t>0?t:120))}var Bo=function(e){return e>0?"+":e<0?"−":""};function Ho(e){return e==null?"open":e>=1e3?(e/1e3).toFixed(e>=1e4?0:1)+" kHz":e+" Hz"}function fc(e,t,n){var a=e.format,s;switch(a.fmt){case"db":return t===0&&a.zero?a.zero:Bo(t)+Math.abs(t)+" dB";case"pct":return t+"%";case"wet":return t+"% wet";case"signedPct":return Bo(t)+Math.abs(t)+"%";case"num":return t+a.suffix;case"fixed":return(a.add+t/a.div).toFixed(a.digits)+a.suffix;case"hz":return a.offAt!==void 0&&t>=a.offAt?"off":a.law?(s=Ue(a.law,t),s===null?a.zero||"open":a.astrid?Ho(s):s+" Hz"):t===0&&a.zero?a.zero:a.astrid?Ho(t):t+" Hz";case"khz":return(Ue(a.law,t)/1e3).toFixed(1)+" kHz";case"q":return"Q "+Ue(a.law,t).toFixed(1);case"ratio":return Ue(a.law,t).toFixed(1)+":1";case"rate":return s=Ue(a.law,t),(s<1?s.toFixed(2):s<10?s.toFixed(1):s.toFixed(0))+" Hz";case"balance":return t===0?"centre":t<0?"L "+-t:"R "+t;case"stages":return t+" stages";case"option":for(var o=0;o<e.options.length;o++)if(e.options[o].value===t)return e.options[o].label;return String(t);case"tempoMs":return Math.round(xa(t,n)*1e3)+" ms";case"offsetMs":return t===0?"off":"right +"+Math.round(xa(.125*t/100,n)*1e3)+" ms";case"freeBeats":return t===0?"off":"free "+ +t.toFixed(3)+" beats · "+Math.round(xa(t,n)*1e3)+" ms"}return String(t)}var ym=1,Vn=["drive","delay","plate"];function wm(e){var t={};for(var n in e)n!=="format"&&(t[n]=e[n]);return t.format=function(a,s){return fc(e,a,s)},t}var Rt=Vn.map(function(e){var t=ae(e),n={type:e,label:t.label,dials:t.dials.map(wm)};return t.tempoSynced&&(n.tempoSynced=!0),n}),vm={reverb:"plate"};function zn(e){var t=vm[e]||e;return Vn.indexOf(t)>=0?t:null}function Wn(e){for(var t=zn(e),n=0;n<Rt.length;n++)if(Rt[n].type===t)return Rt[n];return null}function mc(e,t){var n=Wn(e);if(!n)return null;for(var a=0;a<n.dials.length;a++)if(n.dials[a].key===t)return n.dials[a];return null}function kt(e,t){if(e.stepWhen&&t){for(var n=0;n<e.stepWhen.length;n++)if(t[e.stepWhen[n].key]===e.stepWhen[n].value)return e.stepWhen[n].step}return e.step}function Me(e,t,n){if(typeof t!="number"||!isFinite(t))return e.default;if(e.options){for(var a=e.options[0].value,s=1;s<e.options.length;s++)Math.abs(e.options[s].value-t)<Math.abs(a-t)&&(a=e.options[s].value);return a}if(e.exact)return t>0?t<e.minOn?e.minOn:t>e.max?e.max:t:0;var o=n>0&&n<1?Math.round(1/n):1;return Math.max(e.min,Math.min(e.max,Math.round(t*o)/o))+0}function xm(){return{v:ym,chain:Rt.map(function(e){var t={};return e.dials.forEach(function(n){t[n.key]=n.default}),{id:e.type,type:e.type,bypass:!0,dials:t}})}}function km(e){return fi.reduce(function(t,n){return Math.abs(n-e)<Math.abs(t-e)?n:t},fi[0])}function ka(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function $m(e){for(var t=Array.isArray(e)?e:ka(e)&&Array.isArray(e.chain)?e.chain:[],n=Array.isArray(e),a=xm(),s={},o=[],r=0;r<t.length;r++){var l=t[r];if(ka(l)){var d=zn(l.type);if(!d){typeof l.type=="string"&&o.push(l.type);continue}if(s[d]){o.push(d);continue}s[d]=!0;var c=a.chain[Vn.indexOf(d)],u=ka(l.dials)?l.dials:{};d==="delay"&&u.mix===void 0&&u.wet!==void 0&&(u=Object.assign({},u,{mix:u.wet})),c.bypass=n?l.bypass===!0:l.bypass!==!1,Wn(d).dials.forEach(function(p){c.dials[p.key]=Me(p,u[p.key])}),Em(d,c.dials,u)}}return{state:a,dropped:o}}function Em(e,t,n){for(var a=Wn(e),s=0;s<a.dials.length;s++){var o=a.dials[s];o.stepWhen&&(t[o.key]=Me(o,n&&typeof n[o.key]=="number"?n[o.key]:t[o.key],kt(o,t)))}}function gi(e){return $m(e).state}function Sm(e){return JSON.parse(JSON.stringify(e))}var Am=28,bi={drive:{bypass:0,drive_db:1,output_db:2,mix:3,curve:14,tone:15,mod_drive:16,mod_tone:17,bias:27},delay:{bypass:4,delay_beats:5,feedback:6,mix:7,tone:18,low_cut:19,mode:20,send:21,mod_send:22,beats_free:23,pingpong:24,offset:25,width:26},plate:{bypass:8,predelay:9,size:10,decay:11,damping:12,mix:13}};function yi(e,t,n){if(t==="bypass")return n?0:1;var a=mc(e,t)||Mm(e,t);return a?hc(a,n):0}function Mm(e,t){var n=ae(e);if(!n)return null;for(var a=0;a<n.dials.length;a++)if(n.dials[a].key===t)return n.dials[a];return null}var Tm={};Rt.forEach(function(e){e.dials.forEach(function(t){Tm[e.type+"."+t.key]=t.format})});function $a(e,t){var n=new Float64Array(Am),a=gi(e);return a.chain.forEach(function(s){var o=bi[s.type];n[o.bypass]=s.bypass?0:1,Object.keys(s.dials).forEach(function(r){n[o[r]]=yi(s.type,r,s.dials[r])})}),n}var jo={1:"It failed to start.",2:"It crashed while playing.",3:"It made bad numbers (NaN, infinity or runaway level).",4:"It crashed when a dial moved.",5:"Its code is not loaded.",6:"It got stuck in a loop, so it was stopped."},Lm=["hard","pump","swell","blip","glide"],gc=16;function xe(e){for(var t=[],n=0;n<gc;n++)t.push(e[n%e.length]);return t}var wi=[{name:"Ducker",note:"The four-on-the-floor duck: every beat dips and comes back.",dials:{rate:4,steps:8,swing:0,depth:90,mode:0},levels:xe([100]),shapes:xe([1])},{name:"Tide",note:"One slow breath a bar.",dials:{rate:8,steps:16,swing:0,depth:85,mode:0},levels:xe([15,35,60,85,100,85,60,35]),shapes:xe([4])},{name:"Stutter",note:"A sixteenth gate with gaps.",dials:{rate:16,steps:16,swing:0,depth:100,mode:0},levels:[100,0,100,100,0,100,0,100,100,0,100,100,0,100,100,0],shapes:xe([0])},{name:"Lope",note:"Swung eighths, short hits.",dials:{rate:8,steps:16,swing:50,depth:100,mode:0},levels:xe([100,55,85,40,100,55,85,70]),shapes:xe([3])},{name:"Embers",note:"Each eighth swells and cuts; the bar fades.",dials:{rate:8,steps:8,swing:0,depth:100,mode:0},levels:xe([100,85,70,60,50,40,30,20]),shapes:xe([2])},{name:"Sieve",note:"Filter mode: sixteenths open a low-pass, a climb at the end of the bar.",dials:{rate:16,steps:16,swing:0,depth:85,mode:1,res:35},levels:[100,20,55,25,95,25,60,35,100,20,55,25,70,80,90,100],shapes:[3,3,3,3,3,3,3,3,3,3,3,3,0,0,0,0]}],Cm="Ducker";function bc(e){for(var t=String(e||"").toLowerCase(),n=0;n<wi.length;n++){var a=wi[n];if(a.name.toLowerCase()===t)return{name:a.name,dials:Object.assign({},a.dials),pattern:{levels:a.levels.slice(),shapes:a.shapes.slice()}}}return null}function Go(e,t,n,a){return typeof e!="number"||!isFinite(e)?a:(e=Math.round(e),e<t?t:e>n?n:e)}function rs(e){for(var t=wi[0],n=e&&typeof e=="object"?e:{},a=Array.isArray(n.levels)?n.levels:[],s=Array.isArray(n.shapes)?n.shapes:[],o={levels:[],shapes:[]},r=0;r<gc;r++)o.levels.push(Go(a[r],0,100,t.levels[r])+0),o.shapes.push(Go(s[r],0,Lm.length-1,t.shapes[r])+0);return o}function Fm(e){var t=rs(e),n=[],a,s,o;for(a=0;a<4;a++){for(o=0,s=3;s>=0;s--)o=o*101+t.levels[a*4+s];n.push([10+a,o])}for(a=0;a<2;a++){for(o=0,s=7;s>=0;s--)o=o*5+t.shapes[a*8+s];n.push([14+a,o])}return n}var Nm=2,Pn=3,Uo=/^[A-Za-z0-9][A-Za-z0-9 _./:+-]{0,63}$/;function Ve(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}var zm=/^local:[A-Za-z0-9._@-]{1,200}$/,Pm=/^\d+\.\d+\.\d+$/;function Dm(e,t){var n=Ve(e)?e:{},a=t.slice(7),s={id:a,version:typeof n.version=="string"&&Pm.test(n.version)?n.version:"0.0.0",url:"",name:a};return typeof n.url=="string"&&n.url.length<=2048&&(/^https?:\/\//.test(n.url)||zm.test(n.url))&&(s.url=n.url),typeof n.name=="string"&&n.name.trim()&&(s.name=n.name.trim().slice(0,40)),s}function yc(e){var t=e.plugin;return{id:t.id,version:t.version,url:t.url,name:e.label}}function qm(e){var t={},n=0;if(Ve(e))for(var a in e)n<16&&/^[a-z][a-z0-9_]{0,31}$/.test(a)&&typeof e[a]=="number"&&isFinite(e[a])&&(t[a]=e[a],n++);return t}function Im(e){return e.plugin?e.plugin.idBase:e.type}function wc(e,t){var n=ae(e);if(!n)return null;var a={};(t||[]).forEach(function(c){c&&c.id&&(a[c.id]=!0)});for(var s=1,o=Im(n);a[o+"-"+s];)s++;var r={};n.dials.forEach(function(c){r[c.key]=c.default});var l={id:o+"-"+s,type:n.type,bypass:!1,dials:r};if(n.plugin&&(l.plugin=yc(n)),n.pattern){var d=bc(Cm);Object.assign(l.dials,d.dials),l.pattern=d.pattern}return l}function Om(e){var t=ae(e.type),n=/-(\d+)$/.exec(e.id||""),a=t?t.label:e.plugin&&e.plugin.name?e.plugin.name:e.type;return a+(n&&+n[1]>1?" "+n[1]:"")}function Rm(e,t,n){var a=e.length-1,s=Math.max(0,Math.min(a,n));if(t<0||t>a||t===s)return e;var o=e.slice(),r=o.splice(t,1)[0];return o.splice(s,0,r),o}function _m(e){return typeof e=="number"&&isFinite(e)?km(e):e}function Vo(e,t,n){var a={};return e.dials.forEach(function(s){var o=t[s.key];o===void 0&&s.astridKey&&(o=t[s.astridKey]),n&&e.type==="delay"&&s.key==="delay_beats"&&(o=_m(o)),a[s.key]=e.plugin?Me(s,o,s.step):Me(s,o)}),e.dials.forEach(function(s){s.stepWhen&&(a[s.key]=Me(s,typeof t[s.key]=="number"?t[s.key]:a[s.key],kt(s,a)))}),a}function Bm(e,t){if(!(typeof t!="number"||!isFinite(t))){var n=e.dsp;if(!n)return t;if(n.div)return Math.round((n.add?t-n.add:t)*n.div*1e6)/1e6;for(var a=e.min,s=1/0,o=e.min;o<=e.max;o++){var r=Ue(n.law,o),l=r===null?1/0:Math.abs(r-t);l<s&&(s=l,a=o)}return a}}var Hm={rate:"rate_hz"};function jm(e,t,n,a){var s={};return e.dials.forEach(function(o){if(!o.more){var r=o.astridKey||Hm[o.key]||o.key;s[o.key]=Bm(o,t[r])}}),e.type==="eq"&&t.low_hz==null&&t.high_hz==null&&t.mid_q==null&&n.push(a+": EQ from before 2026-10-21 (first voicing) loads as the current one"),s}function Gm(e,t){var n=t>0?Math.floor(t):Pn,a=[],s=[],o=[],r=!1,l=!1;Array.isArray(e)?(o=e,l=!0):Ve(e)&&Array.isArray(e.chain)&&(o=e.chain,r=e.v===1,l=e.schema===2);for(var d=[],c=0;c<o.length;c++){var u=o[c];if(Ve(u)&&!(u.type==="limiter"||u.fixed===!0)){var p=os(u.type),f=p&&ae(p);if(!f&&!r&&pc(u.type)){if(d.length>=n){a.push(u.id||u.type);continue}for(var m=Dm(u.plugin,u.type),g=m.id.split(".").pop(),b=1;d.some(function(x){return x.id===g+"-"+b});)b++;var h=typeof u.id=="string"&&Uo.test(u.id)&&!d.some(function(x){return x.id===u.id})?u.id:g+"-"+b;d.push({id:h,type:u.type,bypass:u.bypass===!0,dials:qm(u.dials),plugin:m});continue}if(!f||r&&["drive","delay","plate"].indexOf(p)<0){typeof u.type=="string"&&a.push(u.type);continue}if(d.length>=n){a.push(u.id||p);continue}var k;Ve(u.params)&&!Ve(u.dials)?k=Vo(f,jm(f,u.params,s,u.id||p),l):k=Vo(f,Ve(u.dials)?u.dials:{},l);var w=wc(p,d),y=typeof u.id=="string"&&Uo.test(u.id)&&!d.some(function(x){return x.id===u.id})?u.id:w.id,$=r?u.bypass!==!1:u.bypass===!0,S={id:r?w.id:y,type:p,bypass:$,dials:k};f.plugin&&(S.plugin=yc(f)),f.pattern&&(S.pattern=rs(u.pattern)),d.push(S)}}return{state:{v:Nm,chain:d},dropped:a,notes:s}}function gn(e,t){return Gm(e,t).state}function Pe(e){var t=ae(e.type),n=[[0,e.bypass?0:1]];return t&&(t.dials.forEach(function(a){n.push([a.k,hc(a,e.dials[a.key])])}),t.pattern&&(n=n.concat(Fm(e.pattern)))),n}function Um(e){var t=gn(e,8),n=[],a=t.chain.filter(function(s){if(s.plugin)return n.push(s.id+": ASTRID has no plugins"),!1;var o=ae(s.type);return o&&o.own?(n.push(s.id+": ASTRID has no "+o.label),!1):!0}).map(function(s,o){var r=ae(s.type),l={};return o>=Pn&&n.push(s.id+": ASTRID keeps three hacks"),r.dials.forEach(function(d){var c=s.dials[d.key];if(d.more){c!==d.default&&n.push(s.id+"."+d.key);return}d.key==="delay_beats"&&fi.indexOf(c)<0&&n.push(s.id+".delay_beats"),l[d.astridKey||d.key]=c}),{id:s.id,type:s.type,bypass:s.bypass,dials:l}});return{hacks:a,lossy:n}}var Vm="nc-fx@1",Wm=600,Km=256,Ym=8,Lt=typeof WeakMap=="function"?new WeakMap:null;function Xm(e,t){var n=Lt&&Lt.get(e);return n||(n=(async function(){if(!e||!e.audioWorklet)throw new Error("nc-fx: AudioWorklet is not available in this context");if(t){await e.audioWorklet.addModule(String(t));return}var a=(await Cr(async()=>{const{default:o}=await import("./worklet-source-CNKYeNSq.js");return{default:o}},[])).default,s=URL.createObjectURL(new Blob([a],{type:"text/javascript"}));try{await e.audioWorklet.addModule(s)}finally{URL.revokeObjectURL(s)}})(),Lt&&(Lt.set(e,n),n.catch(function(){Lt.delete(e)})),n)}function De(e,t){return typeof e=="number"&&isFinite(e)?e:t}function vc(e,t,n,a){var s=Math.min(400,Math.max(20,De(t.bpm,120))),o=[],r=t.limiter==="soft"||t.limiter==="lookahead"?t.limiter:"off",l=t.bypassMode==="hold"?"hold":"run",d=De(t.preGain,1),c=Math.max(0,De(t.crossfade,.012)),u=De(t.maxDelaySeconds,void 0),p=e.createGain(),f=e.createGain(),m=e.createGain(),g=e.createGain(),b=null;t.modInput===!0&&(b=e.createGain(),b.channelCount=1,b.channelCountMode="explicit",b.channelInterpretation="discrete"),g.gain.value=0,p.connect(m),m.connect(f),g.connect(f);var h={node:null,status:"loading",error:null,disposed:!1,listeners:[],bpm:s,mUsers:0,lv:null,lvAt:0,clk:null},k=n(s);h.post=function(x){h.node?h.node.port.postMessage(x):h.disposed||(o.length>=Km&&(o=a().concat([{t:"tempo",bpm:h.bpm,when:0}]),h.mUsers>0&&o.push({t:"meter",on:!0})),o.push(x))};function w(x){var v=o.map(function(E){var M=Object.assign({},E);return M.when>x||(M.when=0,M.t!=="clear"&&(M.snap=!0)),M});return o=[],v}h.emit=function(x){for(var v=0;v<h.listeners.length;v++)try{h.listeners[v](x)}catch(E){typeof console<"u"&&console.error(E)}},h.whenOf=function(x){return typeof x=="number"&&isFinite(x)&&x>0?x:0};var y=!1;h.tooFar=function(x){return typeof x=="number"&&x>e.currentTime+Wm?(!y&&typeof console<"u"&&(y=!0,console.warn("nc-fx: ignoring a time "+Math.round(x-e.currentTime)+" s ahead of AudioContext time; convert clock times with toContextTime() (see followClock)")),!0):!1};var $=Xm(e,t.moduleUrl).then(function(){if(!h.disposed){var x=Object.assign({bpm:s,bypassMode:l,limiter:r,preGain:d,maxDelaySeconds:u},k);x.pending=w(e.currentTime),h.node=new AudioWorkletNode(e,Vm,{numberOfInputs:b?2:1,numberOfOutputs:1,outputChannelCount:[2],channelCount:2,channelCountMode:"explicit",channelInterpretation:"speakers",processorOptions:x}),h.node.port.onmessage=function(E){var M=E.data;if(M&&M.t==="lv"&&h.mUsers>0)h.lv=M.d,h.lvAt=Wo();else if(M&&M.t==="clk"&&M.d)h.clk={beat:M.d[0],frame:M.d[1],perFrame:M.d[2],locked:M.d[3]===1,bar:M.d[4]||4};else if(M&&M.t==="perr"&&h.onPluginError&&M.d)for(var L=0;L<(M.n|0);L++)h.onPluginError(M.d[2*L],M.d[2*L+1])},p.connect(h.node),b&&b.connect(h.node,0,1),h.node.connect(g);var v=e.currentTime;v<=0||c===0?(m.gain.value=0,g.gain.value=1):(m.gain.setValueAtTime(1,v),m.gain.linearRampToValueAtTime(0,v+c),g.gain.setValueAtTime(0,v),g.gain.linearRampToValueAtTime(1,v+c)),h.status="ready"}},function(x){h.status="unavailable",o=[],h.error=x});h.meterOpen=function(){return h.disposed||h.status==="unavailable"?!1:(h.mUsers++===0&&h.post({t:"meter",on:!0}),!0)},h.meterClose=function(){h.mUsers!==0&&--h.mUsers===0&&(h.lv=null,h.disposed||h.post({t:"meter",on:!1}))},h.levels=function(){return h.lv&&Wo()-h.lvAt<Qm?h.lv:null};var S={};return h.meter=function(x,v){if(S[x])return S[x];var E=0,M={in:0,out:0,gr:0},L={open:function(){return h.meterOpen()?(E++,!0):!1},close:function(){E!==0&&(E--,h.meterClose())},read:function(){var N=E>0?h.levels():null;return M.in=0,M.out=0,M.gr=0,N&&v(N,M),M}};return S[x]=L,L},h.core={input:p,output:f,modInput:b,ready:$,get status(){return h.status},get error(){return h.error},latencySamples:r==="lookahead"?Math.max(1,Math.round(.0015*e.sampleRate)):0,limiter:r,setTempo:function(x,v){var E=De(x,NaN);!(E>0)||h.disposed||h.tooFar(v)||(h.bpm=Math.min(400,Math.max(20,E)),h.post({t:"tempo",bpm:h.bpm,when:h.whenOf(v)}),h.emit({effect:null,key:"tempo",value:h.bpm}))},getTempo:function(){return h.bpm},setBeat:function(x,v){var E=De(x,NaN);E!==E||h.disposed||h.tooFar(v)||h.post({t:"beat",beat:E,when:h.whenOf(v)})},freeRun:function(x){h.disposed||h.tooFar(x)||h.post({t:"free",when:h.whenOf(x)})},setBar:function(x,v){var E=Math.round(De(x,NaN));!(E>=1&&E<=16)||h.disposed||h.tooFar(v)||h.post({t:"bar",beats:E,when:h.whenOf(v)})},beatAt:function(x){var v=h.clk;if(!v)return null;var E=typeof x=="number"&&isFinite(x)?x:e.currentTime;return{beat:v.beat+(E*e.sampleRate-v.frame)*v.perFrame,bpm:v.perFrame*60*e.sampleRate,locked:v.locked,beatsPerBar:v.bar}},clear:function(x){var v=x&&typeof x=="object"?x:{at:x};if(!(h.disposed||h.tooFar(v.at))){var E=De(v.fadeMs,0);h.post({t:"clear",when:h.whenOf(v.at),fadeMs:E>0?Math.min(1e3,E):0})}},onChange:function(x){return h.listeners.push(x),function(){var v=h.listeners.indexOf(x);v>=0&&h.listeners.splice(v,1)}},dispose:function(){if(!h.disposed){if(h.disposed=!0,h.status="disposed",o=[],h.listeners.length=0,h.node){h.node.port.postMessage({t:"dispose"}),h.node.port.close();try{h.node.disconnect()}catch{}}[p,m,g,f,b].forEach(function(x){try{x&&x.disconnect()}catch{}})}}},h}var Qm=250;function Wo(){return typeof performance<"u"&&performance.now?performance.now():Date.now()}function xc(e,t){t.in=e[0],t.out=e[1]}function Jm(e,t){var n=t||{};if(n.slots)return Zm(e,n);var a=gi(n.state),s=Array.from($a(a)),o=vc(e,n,function(){return{program:s}},function(){return[{t:"load",program:Array.from($a(a)),when:0}]}),r=o.core;function l(d){return a.chain[Vn.indexOf(d)]}return r.setParam=function(d,c,u,p){var f=zn(d);if(!(!f||o.disposed||o.tooFar(p))){var m=l(f),g;if(c==="bypass")g=!!u;else{var b=mc(f,c);if(!b)return;g=Me(b,u,kt(b,m.dials))}return c==="bypass"?m.bypass=g:m.dials[c]=g,o.post({t:"p",i:bi[f][c],v:yi(f,c,g),when:o.whenOf(p)}),o.emit({effect:f,key:c,value:g}),Wn(f).dials.forEach(function(h){if(!(!h.stepWhen||!h.stepWhen.some(function(y){return y.key===c}))){var k=m.dials[h.key],w=Me(h,k,kt(h,m.dials));w!==k&&(m.dials[h.key]=w,o.post({t:"p",i:bi[f][h.key],v:yi(f,h.key,w),when:o.whenOf(p)}),o.emit({effect:f,key:h.key,value:w}))}}),g}},r.meter=function(){return o.meter("",xc)},r.getParam=function(d,c){var u=zn(d);if(u){var p=l(u);return c==="bypass"?p.bypass:p.dials[c]}},r.getState=function(){return Sm(a)},r.setState=function(d,c){o.disposed||o.tooFar(c&&c.at)||(a=gi(d),o.post({t:"load",program:Array.from($a(a)),when:o.whenOf(c&&c.at)}),o.emit({effect:null,key:null,value:null}))},r}function Zm(e,t){var n=t.slots===!0?Pn:Math.max(1,Math.min(Ym,Math.floor(+t.slots)||Pn)),a=gn(t.state,n),s=1,o={},r={};function l(S){return!pc(S.type)||ae(S.type)!==null}function d(S){var x=ae(S.type);return x&&x.plugin?x.plugin.engine:S.type}function c(S){return o[S.id]||(o[S.id]=s++),o[S.id]}function u(S){return S.filter(l).map(function(x){return{uid:c(x),type:d(x),program:Pe(x)}})}function p(){return a.chain.filter(l).map(function(S){return o[S.id]})}var f=u(a.chain),m=p(),g=vc(e,t,function(){return{slots:n,chain:f,order:m}},function(){return[{t:"sync",chain:u(a.chain),order:p(),when:0}]}),b=g.core;g.onPluginError=function(S,x){for(var v in o)o[v]===S&&(r[v]=x,g.emit({effect:v,key:"error",value:x}))};function h(S){var x;for(x=0;x<a.chain.length;x++)if(a.chain[x].id===S)return a.chain[x];var v=os(S);if(v){for(x=0;x<a.chain.length;x++)if(a.chain[x].type===v)return a.chain[x]}return null}function k(S,x){var v=c(S);g.post({t:"add",uid:v,type:d(S),when:x}),Pe(S).forEach(function(E){g.post({t:"ps",uid:v,k:E[0],v:E[1],when:x,snap:!0})})}function w(S){g.post({t:"order",uids:p(),when:S})}function y(S,x){var v={};a.chain.forEach(function(L){v[L.id]=L});var E=p().join();S.chain.forEach(function(L){var N=v[L.id];if(!l(L)){delete o[L.id];return}if(!N||N.type!==L.type||!o[L.id]){delete o[L.id],delete r[L.id],k(L,x);return}var R={};Pe(N).forEach(function(_){R[_[0]]=_[1]}),Pe(L).forEach(function(_){R[_[0]]!==_[1]&&g.post({t:"ps",uid:o[L.id],k:_[0],v:_[1],when:x})})});var M={};S.chain.forEach(function(L){M[L.id]=!0}),Object.keys(o).forEach(function(L){M[L]||delete o[L]}),Object.keys(r).forEach(function(L){M[L]||delete r[L]}),a=S,p().join()!==E&&w(x)}var $=b.dispose;return b.dispose=function(){$()},b.slots=n,b.meter=function(S){return S==null||S===""?g.meter("",xc):g.meter("#"+S,function(x,v){var E=h(S),M=E?o[E.id]:0,L=x[2];if(M){for(var N=3,R=0;R<L;R++,N+=4)if(x[N]===M){v.in=x[N+1],v.out=x[N+2],v.gr=x[N+3];return}}})},b.setParam=function(S,x,v,E){var M=h(S);if(!(!M||g.disposed||g.tooFar(E))){var L=ae(M.type),N,R=null;if(!L)return x!=="bypass"?void 0:(M.bypass=!!v,g.emit({effect:M.id,key:x,value:M.bypass}),M.bypass);if(x==="bypass")N=!!v;else{for(var _=0;_<L.dials.length;_++)L.dials[_].key===x&&(R=L.dials[_]);if(!R)return;N=Me(R,v,kt(R,M.dials))}var X={},he={};Pe(M).forEach(function(D){X[D[0]]=D[1]}),L.dials.forEach(function(D){D.stepWhen&&(he[D.key]=M.dials[D.key])}),x==="bypass"?M.bypass=N:M.dials[x]=N,L.dials.forEach(function(D){D.stepWhen&&(M.dials[D.key]=Me(D,M.dials[D.key],kt(D,M.dials)))});var Jt=g.whenOf(E),at=o[M.id];return at&&Pe(M).forEach(function(D){(X[D[0]]!==D[1]||R&&D[0]===R.k)&&g.post({t:"ps",uid:at,k:D[0],v:D[1],when:Jt})}),g.emit({effect:M.id,key:x,value:N}),Object.keys(he).forEach(function(D){D!==x&&M.dials[D]!==he[D]&&g.emit({effect:M.id,key:D,value:M.dials[D]})}),N}},b.getParam=function(S,x){var v=h(S);if(v)return x==="bypass"?v.bypass:v.dials[x]},b.setPattern=function(S,x,v){var E=h(S);if(!(!E||!E.pattern||g.disposed||g.tooFar(v))){var M=x&&typeof x=="object"?x:{},L=rs({levels:Array.isArray(M.levels)?M.levels:E.pattern.levels,shapes:Array.isArray(M.shapes)?M.shapes:E.pattern.shapes}),N={};Pe(E).forEach(function(X){N[X[0]]=X[1]}),E.pattern=L;var R=o[E.id],_=g.whenOf(v);return R&&Pe(E).forEach(function(X){N[X[0]]!==X[1]&&g.post({t:"ps",uid:R,k:X[0],v:X[1],when:_})}),g.emit({effect:E.id,key:"pattern",value:JSON.parse(JSON.stringify(L))}),JSON.parse(JSON.stringify(L))}},b.getPattern=function(S){var x=h(S);return x&&x.pattern?JSON.parse(JSON.stringify(x.pattern)):void 0},b.setGatePattern=function(S,x,v){var E=h(S),M=bc(x);return!E||!E.pattern||!M||g.disposed||g.tooFar(v)?!1:(Object.keys(M.dials).forEach(function(L){b.setParam(E.id,L,M.dials[L],v)}),b.setPattern(E.id,M.pattern,v),!0)},b.getState=function(){return JSON.parse(JSON.stringify(a))},b.setState=function(S,x){g.disposed||g.tooFar(x&&x.at)||(y(gn(S,n),g.whenOf(x&&x.at)),g.emit({effect:null,key:null,value:null}))},b.addEffect=function(S,x){var v=x||{},E=wc(S,a.chain);if(!(!E||a.chain.length>=n||g.disposed||g.tooFar(v.at))){if(v.dials){var M=gn({v:2,chain:[{id:E.id,type:E.type,dials:v.dials}]},1).chain[0];E.dials=M.dials}v.bypass===!0&&(E.bypass=!0);var L=a.chain.slice(),N=typeof v.index=="number"?Math.max(0,Math.min(L.length,v.index)):L.length;return L.splice(N,0,E),y({v:2,chain:L},g.whenOf(v.at)),g.emit({effect:E.id,key:"chain",value:"add"}),E.id}},b.removeEffect=function(S,x){var v=h(S),E=x&&x.at;return!v||g.disposed||g.tooFar(E)?!1:(y({v:2,chain:a.chain.filter(function(M){return M!==v})},g.whenOf(E)),g.emit({effect:v.id,key:"chain",value:"remove"}),!0)},b.moveEffect=function(S,x,v){var E=h(S),M=v&&v.at;if(!E||g.disposed||g.tooFar(M))return!1;var L=Rm(a.chain,a.chain.indexOf(E),x);return L===a.chain?!1:(y({v:2,chain:L},g.whenOf(M)),g.emit({effect:E.id,key:"chain",value:"move"}),!0)},b.getChain=function(){return a.chain.map(function(S){var x={id:S.id,type:S.type,name:Om(S),bypass:S.bypass};if(S.plugin){var v=r[S.id]||0,E=!l(S)||v===5;x.plugin={id:S.plugin.id,version:S.plugin.version,url:S.plugin.url,name:S.plugin.name,status:E?"missing":v?"failed":"ready"},v&&!E&&(x.plugin.error=jo[v]||jo[2])}return x})},b.toAstrid=function(){return Um(a)},b}const eg="/rhythm/assets/worklet-FhDspDn_.js",gt="petra-rhythm.state",kc=3,$c=new Set([1,2,kc]),Ec=400,tg=2e3;function ng(e){return JSON.stringify({v:kc,doc:{...e.doc,engine:Ia(e.doc.tracks)},bank:{...e.bank,slots:e.bank.slots.map(t=>t?{...t,engine:Ia(t.tracks)}:null)},selectedTrack:e.selectedTrack})}function ag(e,t,n){return!t||typeof t!="object"?null:pd(e,n?{...t,engine:void 0,deep:void 0}:t)}function Sc(e){if(!e)return null;let t;try{t=JSON.parse(e)}catch{return null}if(!t||!$c.has(t.v))return null;const n=t.v===1,a=qa(n&&t.doc&&typeof t.doc=="object"?{...t.doc,version:1}:t.doc);if(!a.ok||!a.document)return null;const s=a.document,o=t.bank;if(!o||!Array.isArray(o.slots)||o.slots.length!==qi)return null;const r=[];for(const p of o.slots){if(p===null){r.push(null);continue}const f=ag(s,p,n);if(!f)return null;r.push(f)}const l=Number.isInteger(o.active)&&r[o.active]?o.active:null,d=t.selectedTrack,c=t.doc.tracks??[],u=Number.isInteger(d)&&d>=0&&d<c.length?ud(c,s.tracks,d):0;return{doc:s,bank:{slots:r,active:l},selectedTrack:u}}function ig(e,t,n=Ec,a=gt){let s,o=0,r="";const l=()=>{clearTimeout(s),s=void 0,o=0;try{const d=ng(t());if(d===r)return;e.setItem(a,d),r=d}catch{}};return{schedule(){const d=Date.now();o||(o=d),clearTimeout(s),s=setTimeout(l,Math.min(n,Math.max(0,o+tg-d)))},flush:l}}function sg(e,t,n=gt){if(new URLSearchParams(t).has("fresh"))return null;let a;try{a=e.getItem(n)}catch{return null}if(!a||Sc(a)!==null)return null;let s=null;try{s=JSON.parse(a)}catch{}return s!==null&&typeof s=="object"&&(!$c.has(s.v)||qa(s.doc).errors[0]===ta||Array.isArray(s.bank?.slots)&&s.bank.slots.some(r=>r!==null&&typeof r=="object"&&qa({...s?.doc,...r}).errors[0]===ta))?`Couldn't open your last session: ${ta}`:"Couldn't open your last session: it is malformed"}function og(e,t,n=gt){if(new URLSearchParams(t).has("fresh"))return null;try{return Sc(e.getItem(n))}catch{return null}}const Ea={maker:"PETRA",instrument:"RHYTHM",number:"01"},rg="PETRA Rhythm";let Ko=!1;function lg(){return`
.petra-head-name {
  margin: 0;
  font-size: ${i("rhythm.brand-size")};
  font-weight: ${i("rhythm.brand-weight")};
  letter-spacing: ${i("rhythm.brand-tracking")};
}
.petra-head-sep { color: ${i("text-sub")}; }
.petra-head-num { font-family: ${i("font-readout")}; }
.petra-head-line {
  margin: ${i("rhythm.brand-sub-gap")} 0 0;
  font-size: ${i("rhythm.brand-sub-size")};
  color: ${i("text-sub")};
}
/* The ⋯ menu (Bass's header menu): Save, Load, New. Phone: a 44 px ⋯ that opens a small panel.
   Desktop: the buttons sit inline in the header and the ⋯ hides. */
/* The frame (gutters, padding, the divider under the header) is the kit's .nc-page-hd, as in ASTRID. */
/* The kit's title band isolates the header (nc-ui 6884367: position relative, isolation: isolate), so the ⋯ panel's
   z-index only counts inside it; lifting the header over the page body keeps the open panel above the modules. */
.petra-head { position: relative; z-index: 20; }
.petra-head-title { flex: 1 1 auto; min-width: 0; }
.petra-menu > summary {
  list-style: none;
  display: grid;
  place-items: center;
  min-width: ${i("target-min")};
  min-height: ${i("target-min")};
  color: ${i("text-sub")};
  cursor: pointer;
}
.petra-menu > summary::-webkit-details-marker { display: none; }
.petra-menu > summary svg { width: calc(${i("target-min")} / 2.75); height: calc(${i("target-min")} / 2.75); fill: currentColor; }
.petra-menu-body {
  position: absolute;
  right: 0;
  z-index: 20;
  display: flex;
  flex-direction: column;
  padding: ${i("control-gap")};
  background: ${i("surface-page")};
  border: ${i("hairline")} solid ${i("text-sub")};
  border-radius: ${i("slot-radius")};
}
.petra-menu-body button {
  min-height: ${i("target-min")};
  padding: 0 ${i("module-pad")};
  border: 0;
  background: transparent;
  color: ${i("text")};
  font-family: ${i("font-ui")};
  font-size: ${i("label-size")};
  font-weight: ${i("label-weight")};
  letter-spacing: ${i("label-tracking")};
  text-transform: uppercase;
  text-align: left;
  cursor: pointer;
}
.petra-menu-body button:focus-visible { outline: ${i("focus-width")} solid ${i("focus-ring")}; }
@media (min-width: 1024px) {
  .petra-menu > summary { display: none; }
  .petra-menu-body { position: static; flex-direction: row; padding: 0; border: 0; background: transparent; }
  .petra-menu-body button { color: ${i("text-sub")}; padding: 0 ${i("module-gap")}; }
  /* The last word sits on the page gutter, as ASTRID's header does. */
  .petra-menu-body button:last-of-type { padding-inline-end: 0; }
  .petra-menu-body button:hover { color: ${i("text")}; }
}
`}function cg(e){const t=e.ownerDocument;if(!Ko){const c=t.createElement("style");c.dataset.petraHead="",c.textContent=lg(),t.head.append(c),Ko=!0}const n=t.createElement("header");n.className="nc-page-hd petra-head";const a=t.createElement("h1");a.className="petra-head-name";const s=()=>{const c=t.createElement("span");return c.className="petra-head-sep",c.textContent="/",c},o=t.createElement("span");o.className="petra-head-num",o.textContent=Ea.number;const r=t.createElement("span");r.className="petra-head-maker",r.style.color=i("instrument-petra"),r.textContent=Ea.maker,a.append(r," ",s(),` ${Ea.instrument} `,s()," ",o);const l=t.createElement("p");l.className="petra-head-line",l.textContent="A TRIKI instrument.";const d=t.createElement("div");return d.className="petra-head-title",d.append(a,l),n.append(d),e.before(n),n}function dg(e,t){const n=e.ownerDocument,a=n.createElement("details");a.className="petra-menu";const s=n.createElement("summary");s.setAttribute("aria-label","Menu"),s.innerHTML='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 6.5h3v3H2zM6.5 6.5h3v3h-3zM11 6.5h3v3h-3z"/></svg>';const o=n.createElement("div");o.className="petra-menu-body";const r=n.createElement("input");r.type="file",r.accept=".rhythm,.json,application/json",r.hidden=!0,r.addEventListener("change",async()=>{const f=r.files?.[0];r.value="",f&&t.load?.(await f.text(),f.name)});const l=(f,m)=>{const g=n.createElement("button");return g.type="button",g.textContent=f,g.dataset.petraMenu=f.toLowerCase(),g.addEventListener("click",()=>{m(),u||(a.open=!1)}),g},{save:d,load:c}=t;o.append(...d?[l("Save",d)]:[],...c?[l("Load",()=>r.click()),r]:[],l("New",t.create),...t.panic?[l("Panic",t.panic)]:[]),a.append(s,o),e.append(a);let u=null;const p=()=>{const f=getComputedStyle(s).display==="none";f!==u&&(a.open=f),u=f};return window.addEventListener("resize",p),p(),a}const Yo=e=>`${Math.round(e*100)}%`;function Xo(e,t){if(e==="tune"){const n=Math.round(t*10)/10;return n===0?"0 st":`${n>0?"+":"−"}${Math.abs(n)} st`}if(e==="noise"){const n=Math.round(t*100)/100;return n===0?"0 oct":`${n>0?"brighter":"darker"} ${Math.abs(n).toFixed(2)} oct`}if(e==="level"){if(t<=.001)return"off";const n=20*Math.log10(t),a=Math.round(n*10)/10;return a===0?"0 dB":`${a>0?"+":"−"}${Math.abs(a).toFixed(1)} dB`}return e==="drive"&&t<=0?"clean":Yo(t)}const ug={tune:"Tune",decay:"Decay",body:"Body",snap:"Snap",noise:"Noise",sizzle:"Sizzle",drive:"Drive",level:"Level"};function rn(e,t){return Math.abs(e-t)<.5?"off":e>=1e3?`${(e/1e3).toFixed(e>=1e4?0:1)} kHz`:`${Math.round(e)} Hz`}const bn=8,_t=72,ls=240,cs=.03,pg=4,Ac=ls/Math.log1p(pg/cs),vi=e=>e>0?Math.log1p(e/cs)*Ac:0,hg=e=>cs*Math.expm1(e/Ac),Be=(e,t,n)=>e<0?0:e<t?e/t:Math.exp(-(e-t)/n);function fg(e,t,n=96){const a=t.decay,s=e.len*(a>1?a:1),o=[];let r=0;for(let l=0;l<=n;l++){const d=hg(l/n*ls);let c=0;const u=e.body;if(u){const m=u.a??5e-4,g=d<m?d/m:(1-(u.mix??0))*Math.exp(-(d-m)/(u.d1*a))+(u.mix??0)*Math.exp(-(d-m)/((u.d2??u.d1)*a));c+=g*u.lvl*t.body,u.second&&(c+=Be(d,5e-4,u.second.d*a)*u.second.lvl*t.body)}e.click&&(c+=Be(d,2e-4,e.click.d)*e.click.lvl*t.snap*.5),e.noise&&(c+=Be(d,e.noise.a??5e-4,e.noise.d*a)*e.noise.lvl*.5),e.noise2&&(c+=Be(d,e.noise2.a??5e-4,e.noise2.d*a)*e.noise2.lvl*t.sizzle*.5),e.metal&&(c+=Be(d,3e-4,e.metal.d*a)*e.metal.lvl*t.sizzle*.33);const p=e.clap;if(p){let m=0;for(let g=0;g<p.bursts;g++)m+=Be(d-g*p.gap,3e-4,p.bd)*(g===p.bursts-1?1:.8)*t.snap;m+=Be(d-p.bursts*p.gap,.002,p.tail*a)*.6,c+=m*p.lvl*.5}const f=s-d;f<=0?c=0:f<.08&&(c*=f/.08),o.push([d,c]),c>r&&(r=c)}if(r>0)for(const l of o)l[1]/=r;return o}const mg="http://www.w3.org/2000/svg";function st(e,t={}){const n=document.createElementNS(mg,e);for(const[a,s]of Object.entries(t))n.setAttribute(a,s);return n}const gg=e=>Math.round((_t-Math.max(0,Math.min(1,e))*(_t-bn))*100)/100;function bg(e){return e.map(([t,n],a)=>`${a?"L":"M"}${Math.round(vi(t)*100)/100},${gg(n)}`).join(" ")}const yg=[[.01,"10 ms"],[.1,"100 ms"],[1,"1 s"]],wg=e=>e<1?`${Math.round(e*1e3)} ms`:`${Number(e.toFixed(1))} s`;function vg(e){const t=document.createElement("div");t.className="petra-deep-env",t.dataset.petraDeep="envelope";const n=st("svg",{viewBox:"-1 0 242 88",preserveAspectRatio:"none",role:"button",tabindex:"0","data-testid":"deep-envelope"}),a="non-scaling-stroke",s=c=>st("line",{class:"petra-deep-grid",x1:"0",x2:String(ls),y1:String(c),y2:String(c),"vector-effect":a}),o=yg.map(([c,u])=>{const p=String(Math.round(vi(c)*100)/100),f=st("line",{class:"petra-deep-guide",x1:p,x2:p,y1:String(bn),y2:String(_t),"vector-effect":a}),m=st("text",{class:"petra-deep-label",x:p,y:"86","text-anchor":"middle"});return m.textContent=u,[f,m]}),r=st("line",{class:"petra-deep-end",y1:String(bn),y2:String(_t),"vector-effect":a}),l=st("path",{class:"petra-deep-curve",fill:"none","stroke-linejoin":"round","vector-effect":a});n.append(s(bn),s(_t),...o.flat(),r,l),t.append(n),n.addEventListener("click",e),n.addEventListener("keydown",c=>{c.key!=="Enter"&&c.key!==" "||(c.preventDefault(),e())});let d="";return{el:t,set(c,u,p){const f=fg(c,u),m=bg(f),g=c.len*(u.decay>1?u.decay:1);let b=g;for(const[w,y]of f)w>.001&&y>.0316&&(b=w);b=Math.min(b,g);const h=`${m}|${p}`;if(h===d)return;d=h,l.setAttribute("d",m);const k=String(Math.round(vi(b)*100)/100);r.setAttribute("x1",k),r.setAttribute("x2",k),n.setAttribute("aria-label",`${p}'s loudness over time: heard for about ${wg(b)}. Click to hear it.`)}}}const q=(e,t,n)=>{const a=document.createElement(e);return a.className=t,n!==void 0&&(a.textContent=n),a};function Qo(e,t,n,a,s){const o=q("form","petra-kit-form");o.noValidate=!0;const r=q("input","petra-kit-input");r.type="text",r.value=e,r.maxLength=hd,r.setAttribute("aria-label",t),r.autocomplete="off",r.spellcheck=!1;const l=q("button","petra-kit-act","Save");l.type="submit",l.dataset.petraHelp="kit-save-ok";const d=q("button","petra-kit-act","Cancel");d.type="button",d.dataset.petraHelp="kit-save-cancel";const c=()=>{const u=r.value.trim();l.disabled=u.length===0,l.textContent=u&&s(u)?t==="Kit name"?"Replace":"Taken":"Save",t!=="Kit name"&&u&&s(u)&&(l.disabled=!0)};return r.addEventListener("input",c),r.addEventListener("keydown",u=>{u.stopPropagation(),u.key==="Escape"&&(u.preventDefault(),a())}),o.addEventListener("submit",u=>{u.preventDefault();const p=r.value.trim();p&&n(p)}),d.addEventListener("click",a),o.append(r,l,d),c(),queueMicrotask(()=>{r.focus(),r.select()}),o}function xg(e){const t=q("div","nc-field petra-kit-field");t.dataset.petraDeep="kit";const n=q("span","nc-label","Kit");n.dataset.petraHelp="kit";const a=q("div","petra-kit"),s=q("div","petra-kit-row"),o=q("button","petra-kit-name");o.type="button",o.dataset.testid="deep-kit-name",o.setAttribute("aria-haspopup","menu"),o.setAttribute("aria-expanded","false");const r=q("span","petra-kit-label"),l=q("span","petra-kit-caret","▾");l.setAttribute("aria-hidden","true"),o.append(r,l);const d=q("output","petra-kit-line");d.setAttribute("aria-live","polite");const c=q("div","petra-kit-menu");c.setAttribute("role","menu"),c.setAttribute("aria-label","Kits"),c.hidden=!0;const u=(w,y,$,S)=>{const x=q("button","petra-kit-step",y);return x.type="button",x.dataset.petraHelp=S,x.setAttribute("aria-label",$),x.addEventListener("click",()=>{h(),e.step(w)}),x};s.append(u(-1,"‹","Previous kit","kit-prev"),o,u(1,"›","Next kit","kit-next")),a.append(s,d,c),t.append(n,a);let p=null,f=null;const m=(w,y,$)=>{const S=q("div","petra-kit-item");$&&(S.dataset.saved="");const x=q("button","petra-kit-choice");x.type="button",x.setAttribute("role","menuitemradio"),x.setAttribute("aria-checked",String(w.mark==="current")),x.dataset.kit=w.id;const v=q("span","petra-kit-dot");v.setAttribute("aria-hidden","true"),w.mark&&(v.dataset.mark=w.mark);const E=q("span","petra-kit-item-name",w.name),M=q("span","petra-kit-item-line",w.line),L=q("span","petra-kit-item-count",w.count??"");if(x.append(v,E,M,L),x.addEventListener("click",()=>{h(),y()}),S.append(x),!$)return S;if(f===w.id){const X=Qo(w.name,`Rename ${w.name}`,he=>(f=null,e.rename(w.id,he)?!0:(f=w.id,!1)),()=>{f=null,g(),x.focus()},he=>e.taken(he,w.id));return S.append(X),S}const N=q("span","petra-kit-tools"),R=q("button","petra-kit-act","Rename");R.type="button",R.dataset.petraHelp="kit-rename",R.setAttribute("aria-label",`Rename ${w.name}`),R.addEventListener("click",()=>{f=w.id,g()});const _=q("button","petra-kit-act","Delete");return _.type="button",_.dataset.petraHelp="kit-delete",_.setAttribute("aria-label",`Delete ${w.name}`),_.addEventListener("click",()=>{h(),e.remove(w.id)}),N.append(R,_),S.append(N),S};function g(){if(!p)return;const w=p;c.replaceChildren();for(const $ of w.kits)c.append(m($,()=>e.pick($.id),!1));if(w.saved.length){const $=q("div","petra-kit-head","Your kits");$.setAttribute("role","presentation"),c.append($);for(const S of w.saved)c.append(m(S,()=>e.pickSaved(S.id),!0))}const y=q("div","petra-kit-foot");if(f==="")y.append(Qo(w.suggest,"Kit name",$=>(f=null,e.save($)?(h(),!0):(f="",!1)),()=>{f=null,g()},$=>e.taken($)));else if(y.append(q("span","petra-kit-foot-text",w.mixed?"Mixed: drums use different kits. A choice sets every drum.":"Sets every drum to this kit")),w.mixed){const $=q("button","petra-kit-act petra-kit-save","Save as kit…");$.type="button",$.dataset.petraHelp="kit-save",$.addEventListener("click",()=>{f="",g()}),y.append($)}c.append(y)}function b(){f=null,g(),c.hidden=!1,o.setAttribute("aria-expanded","true"),document.addEventListener("pointerdown",k,!0),(c.querySelector('[aria-checked="true"]')??c.querySelector(".petra-kit-choice"))?.closest("button")?.focus()}function h(){c.hidden||(c.hidden=!0,f=null,o.setAttribute("aria-expanded","false"),document.removeEventListener("pointerdown",k,!0))}function k(w){a.contains(w.target)||h()}return o.addEventListener("click",()=>c.hidden?b():h()),a.addEventListener("keydown",w=>{if(c.hidden)return;if(w.key==="Escape"){w.preventDefault(),h(),o.focus();return}if(w.key!=="ArrowDown"&&w.key!=="ArrowUp")return;const y=Array.from(c.querySelectorAll(".petra-kit-choice")),$=y.indexOf(document.activeElement),S=y[($+(w.key==="ArrowDown"?1:-1)+y.length)%y.length];S&&(w.preventDefault(),S.focus())}),{el:t,set(w){const y=p;p=w,r.textContent=w.label,o.dataset.mixed=String(w.mixed),o.setAttribute("aria-label",`Kit: ${w.label}. Open the kits`),d.textContent=w.line,!c.hidden&&f===null&&JSON.stringify(y)!==JSON.stringify(w)&&g()},close:h}}function kg(e,t,n){const a=q("div","nc-field petra-source");a.dataset.petraDeep="source";const s=q("span","nc-label","Source");s.dataset.petraHelp="drum-source";const o=q("div","nc-choice-row petra-source-tabs");o.setAttribute("role","tablist"),o.setAttribute("aria-label","Source"),o.dataset.petraHelp="source";const r=t.map(p=>{const f=q("button","nc-choice",n(p));return f.type="button",f.setAttribute("role","tab"),f.dataset.source=p,f.addEventListener("click",()=>e(p)),f});o.append(...r),o.addEventListener("keydown",p=>{if(p.key!=="ArrowRight"&&p.key!=="ArrowLeft")return;const f=r.indexOf(document.activeElement);if(f<0)return;p.preventDefault();const m=r[(f+(p.key==="ArrowRight"?1:-1)+r.length)%r.length];m?.focus(),m?.click()});const l=q("div","petra-source-note"),d=q("span","petra-source-text"),c=q("button","petra-kit-act petra-use-kit","Use kit");c.type="button",c.dataset.petraHelp="use-kit",l.append(d,c),a.append(s,o,l);let u="classic";return c.addEventListener("click",()=>e(u)),{el:a,set(p){u=p.base;for(const m of r){const g=m.dataset.source===p.source;m.setAttribute("aria-selected",String(g)),m.tabIndex=g?0:-1}const f=p.source!==p.base;d.textContent=f?`Kit is ${p.baseName} · ${p.drum} plays ${n(p.source)}`:`Follows the kit · ${p.baseName}`,c.hidden=!f}}}const Mc=680;let Jo=null,Tc=[];function $g(e){Jo===e||typeof ResizeObserver>"u"||(Jo=e,new ResizeObserver(()=>{e.getBoundingClientRect().width>=Mc!==e.hasAttribute("data-petra-wide")&&Lc(e,Tc)}).observe(e))}function Lc(e,t){Tc=t;let n=!1;e instanceof Element&&($g(e),n=e.getBoundingClientRect().width>=Mc,e.toggleAttribute("data-petra-wide",n));const a=Array.from(e.querySelectorAll(".nc-row[data-nc-row]"));for(const s of a){const o=s.querySelector(":scope > .nc-name"),r=s.querySelector("[data-nc-dice]")?.getAttribute("data-nc-dice")??s.querySelector("[data-nc-len]")?.getAttribute("data-nc-len"),l=t.find(c=>c.id===r);let d=s.querySelector(":scope > .petra-src");if(!o||!l||!(n||l.differs)){d?.remove();continue}d||(d=q("span","petra-src"),d.setAttribute("aria-hidden","true")),o.nextElementSibling!==d&&o.after(d),d.textContent=l.tag,d.toggleAttribute("data-differs",l.differs),d.style.left=`${o.offsetLeft}px`}}function Bt(e,t,n){const a=e.querySelector(`[data-nc-id="${t}"]`);return a?(a.nextElementSibling!==n&&a.after(n),!0):(n.remove(),!1)}let Zo=!1;function Eg(){return`
:root { --petra-deep-curve: ${i("text")}; }
.petra-kit-row {
  display: flex;
  align-items: center;
  gap: ${i("control-gap")};
  max-width: calc(${i("slot-span")} * 5);
  margin-inline: auto;
}
.petra-kit-step {
  flex: none;
  inline-size: calc(${i("target-min")} * 0.75);
  block-size: calc(${i("target-min")} * 0.75);
  padding: 0;
  border: ${i("hairline")} solid ${i("divider")};
  border-radius: ${i("slot-radius")};
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: ${i("body-size")};
  line-height: 1;
  cursor: pointer;
}
.petra-kit-step:hover { border-color: ${i("text-sub")}; }
.petra-kit-step:focus-visible { outline: ${i("focus-width")} solid ${i("focus-ring")}; outline-offset: ${i("hairline")}; }
@media (pointer: coarse) {
  .petra-kit-step { inline-size: ${i("target-min")}; block-size: ${i("target-min")}; }
}
.petra-kit { position: relative; min-width: 0; }
.petra-kit-name {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: baseline;
  justify-content: center;
  gap: ${i("control-gap")};
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  font-size: ${i("tab-size")};
  font-weight: ${i("label-weight")};
  cursor: pointer;
}
.petra-kit-label { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.petra-kit-caret { flex: none; font-size: calc(${i("readout-size-small")} * 0.8); color: ${i("text-sub")}; }
.petra-kit-name:focus-visible { outline: ${i("focus-width")} solid ${i("focus-ring")}; outline-offset: ${i("hairline")}; }
.petra-kit-line {
  display: block;
  margin-top: ${i("control-gap")};
  text-align: center;
  font: ${i("readout-size-small")} ${i("font-readout")};
  color: ${i("text-sub")};
}
/* The kits' menu: a raised sheet under the picker, the slots' small radius. */
.petra-kit-menu {
  position: absolute;
  z-index: 20;
  inset-inline: 0;
  top: calc(100% + ${i("module-gap")});
  max-height: 70vh;
  overflow-y: auto;
  padding-block: ${i("control-gap")};
  background: ${i("surface-page")};
  border: ${i("hairline")} solid ${i("divider")};
  border-radius: ${i("slot-radius")};
  box-shadow: 0 calc(${i("module-gap")} * 0.75) calc(${i("module-gap")} * 2.25) color-mix(in srgb, ${i("text")} 10%, transparent);
  text-align: start;
}
.petra-kit-menu[hidden] { display: none; }
.petra-kit-item { display: flex; align-items: center; min-width: 0; }
.petra-kit-item:has(:focus-visible) { background: ${i("accent-soft")}; }
@media (hover: hover) { .petra-kit-item:hover { background: ${i("accent-soft")}; } }
.petra-kit-choice {
  flex: 1;
  min-width: 0;
  display: grid;
  grid-template-columns: calc(${i("control-gap")} * 3.5) calc(${i("name-width")} * 1.35) minmax(0, 1fr) auto;
  align-items: baseline;
  column-gap: ${i("module-gap")};
  padding: calc(${i("module-gap")} * 1.1) calc(${i("module-gap")} * 1.75) calc(${i("module-gap")} * 1.1) calc(${i("module-gap")} * 1.25);
  border: 0;
  background: transparent;
  color: ${i("text")};
  font: ${i("body-size")} ${i("font-ui")};
  text-align: start;
  cursor: pointer;
}
.petra-kit-choice:focus-visible { outline: ${i("focus-width")} solid ${i("focus-ring")}; outline-offset: calc(-1 * ${i("focus-width")}); }
.petra-kit-item-name { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
/* A saved kit's name is the player's own: it takes the room it needs (up to half the row) before its line. */
.petra-kit-item[data-saved] > .petra-kit-choice { grid-template-columns: calc(${i("control-gap")} * 3.5) fit-content(50%) minmax(0, 1fr); }
.petra-kit-item[data-saved] .petra-kit-item-count { display: none; }
.petra-kit-item-line, .petra-kit-item-count, .petra-kit-foot, .petra-kit-head, .petra-source-note {
  font: ${i("readout-size-small")} ${i("font-readout")};
  color: ${i("text-sub")};
}
.petra-kit-item-line { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.petra-kit-item-count { white-space: nowrap; }
/* The only circles: the current kit's dot, and a ring for a kit some drums play while Mixed. */
.petra-kit-dot { justify-self: center; align-self: center; inline-size: calc(${i("control-gap")} * 1.5); block-size: calc(${i("control-gap")} * 1.5); border-radius: 50%; }
.petra-kit-dot[data-mark="current"] { background: ${i("accent")}; }
.petra-kit-dot[data-mark="used"] { box-shadow: inset 0 0 0 ${i("hairline")} ${i("text-sub")}; }
.petra-kit-head {
  margin-top: ${i("control-gap")};
  padding: ${i("module-gap")} calc(${i("module-gap")} * 1.75) ${i("control-gap")} calc(${i("module-gap")} * 1.25 + ${i("control-gap")} * 3.5 + ${i("module-gap")});
  border-top: ${i("hairline")} solid ${i("divider")};
  letter-spacing: ${i("label-tracking")};
  text-transform: uppercase;
  font-size: ${i("label-size")};
}
.petra-kit-tools { flex: none; display: flex; gap: ${i("header-gap")}; padding-inline-end: calc(${i("module-gap")} * 1.75); }
.petra-kit-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: ${i("module-gap")};
  margin-top: ${i("control-gap")};
  padding: ${i("module-gap")} calc(${i("module-gap")} * 1.75) calc(${i("module-gap")} * 0.75) calc(${i("module-gap")} * 1.25 + ${i("control-gap")} * 3.5 + ${i("module-gap")});
  border-top: ${i("hairline")} solid ${i("divider")};
}
.petra-kit-foot-text { flex: 1 1 auto; min-width: 0; }
.petra-kit-foot:has(> .petra-kit-form) { padding-inline-start: calc(${i("module-gap")} * 1.25); }
/* Quiet text actions (Save as kit, Rename, Delete, Use kit): ASTRID's small capitals, no box. */
.petra-kit-act {
  flex: none;
  padding: ${i("control-gap")} 0;
  border: 0;
  background: transparent;
  color: ${i("text-sub")};
  font: ${i("label-size")} ${i("font-ui")};
  letter-spacing: ${i("label-tracking")};
  text-transform: uppercase;
  cursor: pointer;
}
.petra-kit-act:hover:not(:disabled) { color: ${i("text")}; }
.petra-kit-act:disabled { opacity: 0.45; cursor: default; }
.petra-kit-act:focus-visible { outline: ${i("focus-width")} solid ${i("focus-ring")}; outline-offset: ${i("hairline")}; }
.petra-kit-act[hidden] { display: none; }
@media (pointer: coarse) {
  .petra-kit-act { min-height: ${i("target-min")}; }
}
/* The name field: a plain rectangle with the small radius. */
.petra-kit-form { flex: 1 1 100%; display: flex; align-items: center; gap: ${i("header-gap")}; min-width: 0; }
.petra-kit-item > .petra-kit-form { padding: ${i("control-gap")} calc(${i("module-gap")} * 1.75) ${i("control-gap")} calc(${i("module-gap")} * 1.25 + ${i("control-gap")} * 3.5 + ${i("module-gap")}); }
.petra-kit-item:has(> .petra-kit-form) > .petra-kit-choice { display: none; }
.petra-kit-input {
  flex: 1 1 auto;
  min-width: 0;
  padding: ${i("control-gap")} ${i("module-gap")};
  border: ${i("hairline")} solid ${i("text-sub")};
  border-radius: ${i("slot-radius")};
  background: transparent;
  color: ${i("text")};
  font: ${i("body-size")} ${i("font-ui")};
}
.petra-kit-input:focus-visible { outline: ${i("focus-width")} solid ${i("focus-ring")}; outline-offset: ${i("hairline")}; }
/* A drum's Source: the label, the tabs, and the line with Use kit. */
.petra-source { display: flex; flex-direction: column; align-items: stretch; gap: ${i("module-gap")}; min-width: 0; }
.petra-source > .nc-label { align-self: flex-start; }
.petra-source-note { display: flex; align-items: baseline; justify-content: space-between; gap: ${i("header-gap")}; min-height: calc(${i("readout-size-small")} * 1.6); }
.petra-source-text { min-width: 0; }
/*
 * Lane tags. Where the grid has room (data-petra-wide on the Pattern module: laneTags) every lane has its source after its name, the quiet grey unless
 * the drum differs from the kit. Narrower (phones, tablets, laptops, most Studio frames) the step cells keep their
 * size: only a drum that differs gets a small tag under its name, inside the row gap, so the rows keep their height
 * and a kit where every drum matches shows none.
 */
.nc-row[data-nc-row] { position: relative; }
.petra-src {
  position: absolute;
  top: calc(50% + ${i("readout-size-small")} * 0.55);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font: calc(${i("readout-size-small")} * 0.73) / 1 ${i("font-readout")};
  color: ${i("text")};
  pointer-events: none;
}
.petra-src:not([data-differs]) { display: none; }
[data-petra-wide] .petra-src {
  position: static;
  flex: none;
  inline-size: calc(${i("name-width")} * 1.05);
  margin-inline-start: calc(-1 * ${i("control-gap")});
  font-size: calc(${i("readout-size-small")} * 0.9);
  color: ${i("text-sub")};
}
[data-petra-wide] .petra-src:not([data-differs]) { display: block; }
[data-petra-wide] .petra-src[data-differs] { color: ${i("text")}; }
@media (max-width: 768px) {
  .petra-kit-choice { grid-template-columns: calc(${i("control-gap")} * 3.5) minmax(0, 1fr) auto; row-gap: calc(${i("control-gap")} * 0.75); }
  .petra-kit-item-line { grid-column: 2 / -1; grid-row: 2; white-space: normal; }
  .petra-kit-item[data-saved] > .petra-kit-choice { grid-template-columns: calc(${i("control-gap")} * 3.5) minmax(0, 1fr); }
  .petra-kit-tools { flex-direction: column; align-items: flex-end; gap: 0; }
}
@media (min-width: 1024px) {
  /* A Source per drum (Peter, 2026-11-23): the Kit label in the first column and the picker over the other two;
     Room, Grit and Hiss on the row under them. A drum's Source the same way, its line with Use kit under the tabs. */
  .nc-panel-body > .petra-kit-field,
  .nc-panel-body > .petra-source {
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: subgrid;
    align-items: center;
    row-gap: ${i("module-gap")};
  }
  .nc-panel-body > .petra-kit-field > .nc-label {
    align-self: start;
    padding-top: calc(${i("target-min")} * 0.375 - ${i("label-size")} * 0.6);
  }
  .nc-panel-body > .petra-kit-field > .petra-kit,
  .nc-panel-body > .petra-source > .nc-choice-row,
  .nc-panel-body > .petra-source > .petra-source-note {
    grid-column: 2 / -1;
  }
}
/* The Kit field on phones and tablets: the label over the picker. */
.petra-kit-field {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: ${i("module-gap")};
}
.petra-deep-env svg {
  display: block;
  width: 100%;
  height: calc(${i("slot-span")} * 1.6);
  overflow: visible;
  cursor: pointer;
}
.petra-deep-env svg:focus-visible { outline: ${i("focus-width")} solid ${i("focus-ring")}; outline-offset: ${i("control-gap")}; }
.petra-deep-grid, .petra-deep-guide, .petra-deep-end { stroke: ${i("divider")}; stroke-width: ${i("grid-stroke")}; }
.petra-deep-guide, .petra-deep-end { stroke-dasharray: 2 3; }
.petra-deep-end { stroke: ${i("text-sub")}; }
.petra-deep-curve { stroke: var(--petra-deep-curve); stroke-width: ${i("curve-stroke")}; }
.petra-deep-label { fill: ${i("text-sub")}; font: ${i("readout-size-small")} ${i("font-readout")}; }
@media (min-width: 1024px) {
  .nc-panel-body > .nc-group[data-nc-id="deep-more"] > .nc-group-body,
  .nc-panel-body > .nc-group[data-nc-id="deep-kit-more"] > .nc-group-body { column-gap: ${i("module-pad-x-desktop")}; }
}
`}function Sg(e=document){if(Zo)return;const t=e.createElement("style");t.dataset.petraDeep="",t.textContent=Eg(),e.head.append(t),Zo=!0}function Ag(e){return{params:e.tracks.map(t=>({voice:t.voice,params:{...t.params},deep:{...t.deep},source:t.source,deepVersion:t.deepVersion,pan:t.pan??0,width:t.width??0})),engine:Ia(e.tracks),deep:{kit:e.deep.kit,character:{...e.deep.character},version:e.deep.version}}}function Mg(e){return e==="hp"?"filter-highpass":e==="bp"?"filter-bandpass":"filter-lowpass"}const Ht=20,xi=2e4,Sa=24,er=-60;function Tg(e,t,n,a,s=48e3){const o=2*Math.PI*Math.min(t,s*.49)/s,r=Math.cos(o),l=Math.sin(o)/(2*n);let d,c,u;e==="hp"?[d,c,u]=[(1+r)/2,-(1+r),(1+r)/2]:e==="bp"?[d,c,u]=[l,0,-l]:[d,c,u]=[(1-r)/2,1-r,(1-r)/2];const p=1+l,f=-2*r,m=1-l,g=2*Math.PI*a/s,b=(y,$,S)=>y+$*Math.cos(g)+S*Math.cos(2*g),h=(y,$)=>-(y*Math.sin(g)+$*Math.sin(2*g)),k=Math.hypot(b(d,c,u),h(c,u)),w=Math.hypot(b(p,f,m),h(f,m));return w>0?k/w:0}function Lg(e,t){return Math.log(Math.max(Ht,Math.min(xi,e))/Ht)/Math.log(xi/Ht)*t}function tr(e,t,n){const a=Math.max(er,Math.min(Sa,e));return t+(Sa-a)/(Sa-er)*(n-t)}function Cg(e){const t=Math.max(1,e.clientWidth||0),n=Math.max(1,e.clientHeight||0),a=e.ownerDocument.defaultView?.devicePixelRatio||1,s=Math.max(1,Math.floor(t*a)),o=Math.max(1,Math.floor(n*a));(e.width!==s||e.height!==o)&&(e.width=s,e.height=o);const r=e.getContext("2d");return r?.setTransform(a,0,0,a,0,0),{ctx:r,w:t,h:n}}function Fg(e,t){const{ctx:n,w:a,h:s}=Cg(e);if(!n)return;n.clearRect(0,0,a,s);const o=Sr(e),r=t.mode??"lp",l=G(e,Mg(r)),d=G(e,"divider"),c=G(e,"text-sub"),u=Number.parseFloat(String(o).match(/(\d+(?:\.\d+)?)px/)?.[1]??"10"),p=1,f=Math.max(p+4,s-u-3),m=t.q??Math.SQRT1_2,g=Math.round(tr(0,p,f))+.5;n.strokeStyle=d,n.lineWidth=1,n.beginPath(),n.moveTo(0,g),n.lineTo(a,g),n.stroke(),n.beginPath();for(let b=0;b<=a;b++){const h=Ht*(xi/Ht)**(b/Math.max(1,a)),k=t.open?1:Tg(r,t.hz,m,h,t.sampleRate),w=tr(20*Math.log10(Math.max(1e-5,k)),p,f);b===0?n.moveTo(b,w):n.lineTo(b,w)}if(n.strokeStyle=l,n.stroke(),!t.open){const b=Math.round(Lg(t.hz,a))+.5;n.strokeStyle=c,n.setLineDash?.([2,3]),n.beginPath(),n.moveTo(b,p),n.lineTo(b,f),n.stroke(),n.setLineDash?.([])}n.fillStyle=c,n.font=o,n.textAlign="left",n.fillText("20 Hz",0,s-1),n.textAlign="right",n.fillText("20 kHz",a,s-1),n.textAlign="left",e.dataset.ncAccent=l,e.dataset.ncFilterHz=String(Math.round(t.hz))}function Ng(e,t){const n=e.redraw.bind(e);return e.redraw=()=>{n();const a=t();if(!a)return;const s=e.el.querySelectorAll('canvas.nc-canvas[data-nc-paint="filter"]');for(let o=0;o<s.length;o++){const r=s[o];r instanceof HTMLCanvasElement&&Fg(r,a)}},e.redraw(),e}const nr="http://www.w3.org/2000/svg";function ar(e,t){const n=document.createElementNS(nr,"svg");n.setAttribute("viewBox","0 0 16 16"),n.setAttribute("aria-hidden","true"),n.setAttribute("class","petra-fold-play-icon"),n.dataset.petraIcon=e;const a=document.createElementNS(nr,"path");return a.setAttribute("fill","currentColor"),a.setAttribute("d",t),n.append(a),n}function zg(e,t){Dg(e.ownerDocument);const n=document.createElement("button");n.type="button",n.className="petra-fold-play",n.dataset.petraFoldPlay="",n.append(ar("play","M4.5 2.8 12.8 8 4.5 13.2Z"),ar("stop","M4.2 4.2h7.6v7.6H4.2Z")),n.addEventListener("click",r=>{r.stopPropagation(),t.onPress()});const a=()=>{if(n.isConnected&&e.contains(n))return;const r=e.querySelector(".nc-module-end"),l=r?.querySelector(".nc-hide");r&&l?r.insertBefore(n,l):(e.querySelector(".nc-module-hd")??e).append(n)},s=()=>{a();const r=t.mode(),l=r==="stop",d=Oi(r);n.setAttribute("aria-label",d),n.title=d,n.setAttribute("aria-pressed",l?"true":"false"),n.dataset.mode=r,n.querySelector('[data-petra-icon="play"]')?.toggleAttribute("hidden",l),n.querySelector('[data-petra-icon="stop"]')?.toggleAttribute("hidden",!l);const c=e.hasAttribute("data-nc-slim");n.hidden=!c,c?n.removeAttribute("aria-hidden"):n.setAttribute("aria-hidden","true")},o=new MutationObserver(()=>s());return o.observe(e,{attributes:!0,attributeFilter:["data-nc-slim"]}),s(),{button:n,sync:s,destroy(){o.disconnect(),n.remove()}}}function Pg(){return`
/* Folded Transport (fold-play.ts; Peter, 2026-12-13, as in the Sampler): a play icon beside +, the same press as the
   open Play button. Hidden while the module is open, so Play isn't shown twice. Header icon size, so the folded
   summary keeps its room; the pad around it is the touch target. On the desktop slim column the icon takes its own
   row so it and + both fit. */
.nc-page .petra-fold-play {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  box-sizing: border-box;
  width: ${i("move-icon")};
  height: ${i("move-icon")};
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: ${i("text-sub")};
  line-height: 1;
  cursor: pointer;
  touch-action: manipulation;
  user-select: none;
  -webkit-user-select: none;
}
.nc-page .petra-fold-play::before {
  content: "";
  position: absolute;
  left: 50%;
  top: 50%;
  width: ${i("target-min")};
  height: ${i("target-min")};
  transform: translate(-50%, -50%);
}
.nc-page .nc-module:not([data-nc-slim]) .petra-fold-play {
  display: none;
}
.nc-page .petra-fold-play:hover,
.nc-page .petra-fold-play[aria-pressed="true"] {
  color: ${i("text")};
}
.nc-page .petra-fold-play:focus-visible {
  outline: ${i("focus-width")} solid ${i("focus-ring")};
  outline-offset: ${i("hairline")};
}
.nc-page .petra-fold-play-icon {
  display: block;
  flex: none;
  width: ${i("move-icon")};
  height: ${i("move-icon")};
}
.nc-page .nc-module[data-nc-module="transport"][data-nc-slim] .nc-module-end {
  align-items: center;
}
@media (max-width: 1023px) {
  .nc-page .nc-module[data-nc-module="transport"][data-nc-slim] .nc-slim {
    flex: none;
    min-width: max-content;
  }
}
@media (min-width: 1024px) {
  .nc-page .nc-module[data-nc-module="transport"][data-nc-slim] .nc-module-end {
    display: grid;
    grid-template-columns: auto auto;
    justify-content: start;
    align-items: center;
    column-gap: ${i("header-gap")};
    row-gap: ${i("module-gap")};
  }
  .nc-page .nc-module[data-nc-module="transport"][data-nc-slim] .petra-fold-play {
    grid-column: 1 / -1;
    justify-self: start;
  }
}
`}let ir=!1;function Dg(e=document){if(ir)return;const t=e.createElement("style");t.dataset.petraFoldPlayCss="",t.textContent=Pg(),e.head.append(t),ir=!0}const yn={brand:"PETRA Rhythm, a drum machine and one of the TRIKI instruments. Open with the others, it plays on their clock.",menu:"New and Panic. Saving is in Presets, under the groove's name.","menu:new":"Starts over with the default kit, every lane empty and every slot cleared. Undo in the message that follows brings it back.","menu:panic":"Silences every sound that is still ringing, at once. The beat keeps playing.","module:transport":"Starts and stops the beat, sets its speed and swing, and holds the 10 pattern slots.","module:pattern":"The drum pattern: one lane per drum, one square per 16th note. Click squares to add hits; click a drum's name to shape its sound.","module:filter":"Effects on the whole kit, in this order: Filter, Drive, Compressor. They are saved with the pattern and its slots.",hide:"Folds this module down to a slim bar to save room. Press again to open it.",index:"This module's number on the page.",slim:"This module is folded away. Click to open it again.",play:"Starts and stops the beat; Space does the same. When it reads Tap to join, the beat is already playing: tap and you come in on the next bar.",surprise:"Fills all 10 slots with new grooves and plays the first. Undo (or Cmd/Ctrl+Z) puts everything back.",bpm:"The speed of the beat in beats per minute (BPM), from 40 to 240. Higher is faster.",tap:"Tap this in time with the music, two taps or more, and Tempo follows your taps.",swing:"Pushes every second 16th note later for a shuffled, laid-back feel. 50% is straight; higher swings harder, up to 75%.","petra-presets":"Your grooves: the ten slots (your Favs, keys 1 to 0) and the library of factory grooves and your own. Folded, the line says how many slots hold a pattern and which is playing.","preset-now":"The groove playing now: its name, and where it's from. Edited means you changed it since you loaded it; Save as… keeps it.","preset-prev":"The previous groove in the list below. The tempo stays; Undo in the message puts your groove back.","preset-next":"The next groove in the list below. The tempo stays; Undo in the message puts your groove back.","presets-max":"Opens Presets over the instrument, three columns wide, so the whole list fits. Esc or this again puts it back.","pl-source":"Shows the grooves from one place: All, Factory (made for PETRA), Mine (Save as…) or Shared. The number is how many.","pl-row":"Plays this groove now: its pattern and sound. The tempo stays; Undo in the message puts your groove back.","pl-pad":"☆ puts this groove on the next free slot (key 1 to 0); a number says which slot it's on. Click again to take it off or move it.","pl-more":"More for this groove: put it on a slot, rename it, its category and tags, duplicate, delete.","pl-menu":"Does this to the groove.","pl-to-pad":"The slot (key 1 to 0) to put the groove on.","preset-save-as":"Saves the groove playing now into your library, under Mine, with a name, category and tags.","preset-save":"Saves it into your library.","now-save":"Keeps your changes in this groove, over what it was. On a factory or shared groove, it asks for a name and keeps it under Mine.","now-save-as":"Keeps the groove playing now as a new one under Mine, with a name, category and tags.","now-undo":"Puts back the groove as it was before you saved.","pl-cancel":"Closes this without saving.","preset-import":"Adds grooves from a library file (one exported from PETRA, here or on another computer), or opens an older .rhythm file: its pattern and 10 slots play now, and the groove joins Mine.","preset-folder-choose":"Pick a folder on this computer for your presets: every groove in it shows up here, and what you save goes into it as a .rhythm file.","preset-folder-not-now":"Puts this away. Choose a folder later from here, after a reload.","preset-folder-reconnect":"Chrome asks again after a restart. One click and your folder is back.","preset-folder-add-files":"Adds the grooves in a folder you pick, once. Linking a folder works in Chrome and Edge.","preset-folder-change":"Pick another folder. Your grooves are saved into it too.","preset-folder-unlink":"Stops using the folder. Your grooves stay here, in this browser; the files stay where they are.","preset-export":"Downloads your own and shared grooves as one file, to keep or to import on another computer.","preset-lib":"The library: factory grooves and yours, by category. Click one to play it (the tempo stays); ☆ puts it on a slot; ⋯ to rename, tag or delete.","transport-more":"On a phone, Swing (and the Sync line, with another tab open) folds away; the line shows them. Tap to show or hide it.","moves-more":"On a phone, the pattern moves (Shift, Groove, Hits) fold away; the line names the lane they act on. Tap to show or hide them.","params-more":"On a phone, the drum's three shaping sliders fold away under one line with their values. Tap to show or hide them.","hacks-more":"On a phone, Drive, Compressor and the meter fold away under the Filter; the line says which are on. Tap to show them.","swing-note":"Whose swing this tab plays. Join the beat (Tap to join or Play) to share one swing with every tab, set from any of them; Save stores it in a slot.",role:"With other TRIKI tabs open, one leads the shared tempo and clock and the others follow it. This tab's part is shown here.",slots:"Ten pattern slots. Click a saved one to play it (while playing, it switches on the next bar); Shift-click or long-press saves, Option-click clears.","slots@touch":"Ten pattern slots. Tap a saved one to play it (while playing, it switches on the next bar); long-press to save or clear.","slot-save":"Saves the pattern as it is now into this slot.","slot-clear":"Empties this slot. Undo in the message that follows puts it back.",morph:"How long a slot change glides from the old sound to the new one. 0 s switches at once.","tool-note":"In Note mode, clicking a square adds or removes a hit. Long-press a square to set its velocity and chance.","tool-note@touch":"In Note mode, tapping a square adds or removes a hit. Long-press a square to set its velocity and chance.","tool-accent@touch":"In Accent mode, tapping a square adds or removes an accent, a louder hit. An empty square gets the hit too.","tool-accent":"In Accent mode, clicking a square adds or removes an accent, a louder hit (an empty square gets the hit too). Shift-click does this in Note mode.",fill:"Hold it for a fill over the last beat: a snare roll, tom answers, the closed hat drops out. Let go and the pattern is as it was.",clear:"Turns every square off on every lane; the sounds and lengths stay. Undo takes it back.",mute:"Mute: silences this lane. Press again to hear it.",solo:"Solo: plays only the soloed lanes. Solo more than one to hear them together.",lane:"Click to shape its sound below; Shift- or Cmd-click adds it to the lanes Moves act on.","lane@touch":"Tap to shape its sound below; long-press adds it to the lanes Moves act on.","drum@kick":"Kick drum, the low thump.","drum@snare":"Snare drum, the crack on the backbeat.","drum@clap":"Hand clap, a quick burst of noise.","drum@rim":"Rimshot, a short knock.","drum@hat":"Closed hi-hat, a short tick that cuts the open hat short.","drum@hatOpen":"Open hi-hat, a longer sizzle that a closed-hat hit cuts short.","drum@ride":"Ride cymbal, a stick's tick on a long wash that nothing cuts short.","drum@crash":"Crash cymbal, a bright splash with a long tail that nothing cuts short.","drum@tom":"Tom, a pitched drum.","drum@metal":"Metal, a clanging, bell-like hit.","drum@shaker":"Shaker, beads in a shell.",length:"Drag to set how many steps this lane plays before it starts over. A shorter lane drifts against the others for shifting patterns.",dice:"New steps for this lane only; its sound and length stay. Undo takes it back.","pads-prev":"Shows the previous lane on the pads.","pads-next":"Shows the next lane on the pads.","pads-lane":"The lane on the pads. Tap it, then tap a pad to set where the lane ends; tap it again when done.","moves:shift":"Moves the selected lanes' hits together, wrapping round the end. Shift-click lane names to move several at once.","moves:shift@touch":"Moves the selected lanes' hits together, wrapping round the end. Long-press lane names to move several at once.","moves:groove":"Moves the accents and velocities from hit to hit; the hits stay where they are.","moves:hits":"Trades hits between the selected lanes, or nudges a few so the part evolves.","move:shift-left":"Every hit one step earlier; the first wraps round to the end.","move:shift-right":"Every hit one step later; the last wraps round to the start.","move:shift-random":"Shifts by a random number of steps, every selected lane by the same amount.","move:reverse":"Plays the selected lanes backwards.","move:groove-left":"Each hit takes the next hit's accent and velocity.","move:groove-right":"Each hit takes the previous hit's accent and velocity.","move:shuffle":"Trades hits between the selected lanes, step by step. Select two lanes or more first.","move:mutate":"Moves or adds one or two hits on each selected lane, so the part evolves.","edit-step":"The step you are editing. Long-press another square to edit that one.","edit-velocity":"How hard this step hits. Lower is softer.","edit-chance":"How often this step plays: 100% every time, 50% about every other time. Steps under 100% show dimmed.","edit-done":"Closes the step editor.","section:parameters":"The sound of the selected lane. Click a drum's name in the grid to pick another.","panel-subject":"The lane these sliders shape. Click another drum's name in the grid to switch.",tune:"The drum's pitch in hertz (Hz, vibrations per second). Lower is deeper; higher is tighter.","tune@kick":"The pitch the kick settles on, in hertz (Hz, vibrations per second). Lower is deeper and boomier; higher is punchier.","tune@tom":"The pitch the tom settles on, in hertz (Hz, vibrations per second). Lower is a deep floor tom; higher is a small tom.","tune@snare":"The pitch of the snare's ringing body under the noise, in hertz (Hz). Lower is deeper; higher is tighter.","tune@rim":"The pitch of the rimshot's knock, in hertz (Hz). Lower is woodier; higher is sharper.","tune@clap":"A clap has no pitched body, so Tune does nothing on this lane.","tune@hat":"The pitch of the hat's metallic ring, in hertz (Hz). Lower is darker and trashier; higher is thinner.","tune@hatOpen":"The pitch of the hat's metallic ring, in hertz (Hz). Lower is darker and trashier; higher is thinner.","tune@metal":"The pitch of the clang, in hertz (Hz). Lower is a deep gong; higher is a small bell.",decay:"How long each hit rings before it fades. Short is tight; long rings on.","decay@kick":"How long the kick booms, and how slowly its pitch falls. Short is a tight thud; long is a deep boom.","decay@tom":"How long the tom rings, and how slowly its pitch falls. Short is a thud; long rings on.","decay@hatOpen":"How long the open hat sizzles; it rings far longer than the closed hat at the same setting. A closed-hat hit still cuts it short.",tone:"How bright the hit is. Lower is darker; higher is brighter.","tone@kick":"How bright the click at the start of each hit is. Lower is softer; higher is sharper.","tone@tom":"How bright the click at the start of each hit is. Lower is softer; higher is sharper.","tone@snare":"How bright the noise is. Lower is dull and dark; higher is crisp.","tone@clap":"How bright the noise is. Lower is dull and dark; higher is crisp.","tone@rim":"How bright the noise is. Lower is dull and dark; higher is crisp.","tone@hat":"How full the metal sounds. Lower keeps only a thin top sizzle; higher lets more of the ring through.","tone@hatOpen":"How full the metal sounds. Lower keeps only a thin top sizzle; higher lets more of the ring through.","tone@metal":"How much the clang rings with extra overtones. Lower is a purer tone; higher is harsher.",snap:"How sharp the start of each hit is. More is punchier.","snap@kick":"How far the pitch drops at the start of each hit, plus the click. More is punchier; 0 is a soft, round tone.","snap@tom":"How far the pitch drops at the start of each hit, plus the click. More is punchier; 0 is a soft, round tone.","snap@snare":"Noise rattle against the drum's body. More is a noisier crack; less is more tone.","snap@rim":"Noise against the knock's body. More is a noisier click; less is more tone.","snap@clap":"How tight the clap's bursts are and how much noise they carry. More is a tighter, snappier clap.","snap@hat":"How much hiss mixes in with the metal. More is noisier and breathier.","snap@hatOpen":"How much hiss mixes in with the metal. More is noisier and breathier.","snap@metal":"Moves the clang's overtones for a different metallic colour. Try a few settings to hear each one.",drive:"Saturation on this drum alone. More is fatter and grittier; 0 is clean.",level:"How loud this lane is. Turn it down to sit it back in the mix.","drum-pan":"Where this drum sits, left to right (C is the centre). New kits start from the drummer's seat.","drum-width":"How wide the cymbal's wash spreads either side of its place. 0% is a point.","shaker-tune":"The shell's resonance in hertz (Hz, vibrations per second). Lower is a bigger, darker shaker; higher is smaller and brighter.","shaker-decay":"How long each shake rings after its peak. Short is a tight tick; long is a smoother swish.","shaker-tone":"How bright and ringing the shell is. Higher is brighter and thinner; lower is softer.","shaker-snap":"How many beads: few is a coarse, ticking cabasa, many is a dense, soft egg shaker.","shaker-drive":"How quickly each stroke swells in. Short is a sharp chick; long is a soft swish.","shaker-level":"How loud the shaker is. Turn it down to sit it back in the mix.","ride-tune":"The ride's tone, from darker to brighter, in kilohertz (kHz). The wash darkens from there as it fades.","ride-decay":"About how long the ride rings, in seconds, until it has faded away. Short is a tight ping; long is a big ride.","ride-tone":"How loud the smooth wash is under the click. Lower is a dry tick; higher is washier.","ride-snap":"How hard the stick's click is. More is a clearer ping on every beat.","ride-drive":"Saturation on the ride alone. More is grittier; 0 is clean.","ride-level":"How loud the ride is. It keeps time, so it usually sits under the kit.","crash-tune":"The crash's tone, from darker to brighter, in kilohertz (kHz). The tail darkens from there as it fades.","crash-decay":"About how long the crash rings, in seconds, until it has faded away. Short is a quick splash; long is a big crash.","crash-tone":"How loud the long wash is after the burst. Lower is a short splash; higher is a big, washy crash.","crash-snap":"How hard the crash's first burst is. More is a sharper accent.","crash-drive":"Saturation on the crash alone. More is grittier; 0 is clean.","crash-level":"How loud the crash is. It is an accent, so it usually sits on top.","section:sound":"The whole kit's sound: the kit every drum plays, and the character of the Deep drums. The pattern stays as it is.",kit:"The kit every drum plays: Classic or a Deep kit (808, Lo-fi, Linn, Minimal). Mixed: drums play different kits, as tagged after their names.","deep-kit":"Opens the kits, your saved kits under them. Choosing one sets every drum and the character to that kit's sound.","sound-subject":"The kit every drum plays, Mixed when they differ, or your saved kit's name.","kit-prev":"The previous kit, for every drum. From Mixed it steps from the kit most drums play.","kit-next":"The next kit, for every drum. From Mixed it steps from the kit most drums play.","kit-save":"Keep this mix of drums as your own kit, with each drum's sound and the character, to pick again later.","kit-save-ok":"Save the kit under this name. A kit with the same name is replaced.","kit-save-cancel":"Close the name field without saving.","kit-rename":"Give this saved kit a new name. Songs that used it keep playing as they were.","kit-delete":"Removes this saved kit (Undo brings it back). Songs that used it keep their drums and play the same.","drum-source":"Where this drum's sound comes from: Classic or one of the Deep kits. Only this drum changes; the rest keep the kit.",source:"Where this drum's sound comes from: Classic or one of the Deep kits. Only this drum changes; it remembers its settings on each kit.","use-kit":"Put this drum back on the kit the others play.","deep-room":"A small room around the Deep drums (Classic drums stay dry). 0 is dry; more is a bigger, wetter space.","deep-grit":"Bit and sample-rate crush on the Deep drums, for an old sampler's grit. 0 is clean.","deep-hiss":"Tape hiss and vinyl crackle under the Deep drums while they play. 0 is silent.","deep-kit-more":"Saturation and the kit's low and high cut. The line shows their settings.","deep-sat":"Warm saturation on the Deep drums. 0 is off; more is fatter and louder.","deep-lowCut":"Takes the rumble below this pitch out of the Deep drums. All the way down is off.","deep-highCut":"Takes the top above this pitch off the Deep drums, for a darker sound. All the way up is off.","deep-env":"How the selected drum's loudness falls over time, on a stretched time scale. Click it to hear the drum.","deep-tune":"The pitch of the drum's tone and ring, in semitones. Lower is deeper.","deep-tune@kick":"The kick's pitch, in semitones. Lower is a deeper thump; higher is tighter.","deep-tune@tom":"The tom's pitch, in semitones. Lower is a floor tom; higher is a small tom.","deep-decay":"How long the drum rings. 100% is the kit's own; lower is tighter, higher rings on.","deep-body":"How much of the drum's tone sounds under the noise. Lower is more noise and snap; higher is rounder.","deep-snap":"How hard the attack clicks. More is a sharper, punchier start.","deep-snap@clap":"How sharp the clap's quick bursts are. More is a snappier clap.","deep-noise@ride":"The ride's tone, from darker to brighter: the click, the wash and how it darkens all move together, with no pitch.","deep-noise@crash":"The crash's tone, from darker to brighter: the burst, the wash and how it darkens all move together, with no pitch.","deep-decay@ride":"How long the ride's wash rings on. 100% is the kit's own; lower is a tight ping, higher a big wash.","deep-decay@crash":"How long the crash's tail rings on. 100% is the kit's own; lower is a quick splash, higher a long wash.","deep-snap@ride":"How loud the stick's tick is on top of the wash. More is a clearer ping.","deep-snap@crash":"How hard the crash's first splash is. More is a bigger hit.","deep-noise":"The colour of the drum's noise, in octaves. Brighter moves it up; darker moves it down.","deep-sizzle":"How much high sizzle sits on the drum. More is brighter and airier.","deep-drive":"Saturation on this drum alone. More is fatter and grittier; clean is none.","deep-level":"How loud this drum is in the kit, in decibels (dB). 0 dB is the kit's own.","deep-more":"The drum's Body, Noise colour and Drive. The line shows their settings.","hack:hack-filter":"A filter on the whole kit: it takes away part of the sound to make it darker or thinner.","hack:hack-drive":"Saturation on the whole kit for warmth and grit. It also tames the loudest peaks.","hack:hack-compressor":"Evens out the loud and quiet parts of the kit for a tighter, punchier sound.","comp-gauge":"What reaches the compressor (In, the threshold as a tick), how much it turns down (GR) and what comes out (Out).","hack-switch":"Turns this effect on or off. Off, the sound passes through untouched and the settings are kept.",more:"More settings for this effect.",mode:"Low pass keeps the lows and cuts the highs; High pass does the opposite. Band pass keeps only a band around Cutoff.",cutoff:"Where the filter cuts, in hertz (Hz). In Low pass, lower is darker and all the way up is open; in High pass, higher is thinner.",resonance:"Boosts the sound right at the Cutoff for a sharper, ringing edge. 0 is smooth.",curve:"A picture of the filter: low pitches on the left, high on the right. Where the line is high the sound passes; where it drops, it is cut.",meter:"How loud the kit is right now, after the Hacks.","hack-drive-drive_db":"How hard the sound is pushed into saturation, in decibels (dB). More is grittier; 0 is clean.","hack-drive-output_db":"The level after the drive, in decibels (dB). Use it to match the loudness with Drive on and off.","hack-drive-mix":"The blend of driven and clean sound. 100% is all driven; lower mixes the clean kit back in.","hack-drive-curve":"The drive's character. Smooth is warm and keeps the level steady; Acid is harder and rawer.","hack-drive-tone":"Darkens the driven sound by cutting its highs. All the way up is off; lower is darker.","hack-drive-bias":"Makes the distortion lopsided, adding the warmer, tube-like harmonics. 0% is the even drive.","hack-compressor-threshold_db":"The level, in decibels (dB), above which the compressor turns the sound down. Lower acts on more of the sound.","hack-compressor-ratio":"How strongly sound above the Threshold is turned down. 1:1 does nothing; higher squashes harder.","hack-compressor-attack_ms":"How quickly the compressor clamps down, in milliseconds (ms). Slower lets each hit's punch through first.","hack-compressor-release_ms":"How quickly the compressor lets go after a hit, in milliseconds (ms). Shorter pumps with the beat; longer is smoother.","hack-compressor-makeup_db":"Turns the compressed kit back up, in decibels (dB), to make up for what the compressor took off.","toast-undo":"Takes back the last surprise, re-roll, clear, move, slot clear or load."};function sr(e,t,n=!1){return(t?yn[`${e}@${t}`]:void 0)??(n?yn[`${e}@touch`]:void 0)??yn[e]}function qg(e,t=!1){if(e.key!=="lane")return sr(e.key,e.voice,t);const n=e.voice?yn[`drum@${e.voice}`]:void 0,a=sr("lane",void 0,t);return n&&a?`${n} ${a}`:a}const oe=(e,t)=>e.dataset?.[t];function Ig(e,t){const n=[],a=(o,r)=>{for(const l of Array.from(e.querySelectorAll(o))){const d=r(l);d&&n.push({el:l,...d})}},s=o=>()=>({key:o});return a(".petra-head-title",s("brand")),a(".petra-menu > summary",s("menu")),a("[data-petra-menu]",o=>({key:`menu:${oe(o,"petraMenu")}`})),a(".nc-module-hd > .nc-title",o=>{const r=o.closest("[data-nc-module]")?.getAttribute("data-nc-module");return r?{key:`module:${r}`}:null}),a("[data-nc-hide]",s("hide")),a("[data-nc-index]",s("index")),a(".nc-slim",s("slim")),a(".nc-field",o=>{const r=Array.from(o.children).find(p=>p.classList.contains("nc-label"));if(!r)return null;const l=o.classList.contains("nc-morph-field")?"morph":oe(o,"ncId");if(!l)return null;const d=r.getAttribute("for"),c=d?o.ownerDocument.getElementById(d)??null:o.querySelector("input, select"),u=o.closest('[data-nc-section="parameters"]')?t.selectedVoice():void 0;return{key:l,voice:u,control:c,el:r}}),a(".nc-group[data-nc-id] > .nc-group-toggle",o=>({key:o.parentElement?.getAttribute("data-nc-id")??"",control:o})),a(".nc-btn[data-nc-id]",o=>({key:oe(o,"ncId")??""})),a("[data-nc-sparkle]",s("surprise")),a("[data-nc-tap]",s("tap")),a(".nc-snap[data-nc-slot]",s("slots")),a("[data-nc-slot-op]",o=>({key:`slot-${oe(o,"ncSlotOp")==="store"?"save":"clear"}`})),a(".nc-note[data-nc-id]",o=>({key:oe(o,"ncId")??""})),a(".nc-choice-row[data-nc-id]",o=>({key:oe(o,"ncId")??""})),a("[data-petra-help]",o=>({key:oe(o,"petraHelp")??""})),a(".petra-kit-name",s("deep-kit")),a(".nc-pl-chip",s("pl-source")),a(".nc-pl-load",s("pl-row")),a(".nc-pl-pad",s("pl-pad")),a(".nc-pl-more",s("pl-more")),a(".nc-pl-menu > button",s("pl-menu")),a(".nc-pl-pads > button",s("pl-to-pad")),a(".nc-pl-btn",o=>({key:oe(o,"ncId")??"pl-cancel"})),a(".nc-pl-link",o=>({key:oe(o,"ncId")??""})),a(".petra-deep-env > svg",s("deep-env")),a('.nc-seg[aria-label="Step tool"] > button',o=>({key:o.hasAttribute("data-nc-accent-mode")?"tool-accent":"tool-note"})),a("[data-nc-fill]:not([data-nc-clear])",s("fill")),a("[data-nc-clear]",s("clear")),a("[data-nc-ms]",o=>({key:oe(o,"ncMs")==="solo"?"solo":"mute"})),a(".nc-row > .nc-name",o=>{const r=o.closest(".nc-row"),l=r?.querySelector("[data-nc-dice]")?.getAttribute("data-nc-dice")??r?.querySelector("[data-nc-len]")?.getAttribute("data-nc-len")??void 0;return{key:"lane",voice:l?t.voiceOf(l):void 0}}),a(".nc-len-handle",s("length")),a(".nc-row-dice, [data-nc-pads-dice]",s("dice")),a(".nc-pads-step:not([data-nc-pads-dice])",o=>({key:o.getAttribute("aria-label")?.startsWith("Next")?"pads-next":"pads-prev"})),a(".nc-pads-label",s("pads-lane")),a("[data-nc-pads-play]",s("play")),a(".nc-moves-row > .nc-moves-label",o=>({key:`moves:${(o.parentElement?.getAttribute("aria-label")??"").toLowerCase()}`,control:o.parentElement})),a("[data-nc-move]",o=>({key:`move:${oe(o,"ncMove")}`})),a(".nc-panel-title",o=>{const r=o.closest("[data-nc-section]")?.getAttribute("data-nc-section");return r?{key:`section:${r}`}:null}),a(".nc-panel-subject",o=>({key:o.closest('[data-nc-section="sound"]')?"sound-subject":"panel-subject"})),a(".nc-ui-fx > .nc-ui-fx-hd > .nc-ui-fx-name",o=>{const r=o.closest(".nc-ui-fx")?.getAttribute("data-nc-id");return r?{key:`hack:${r}`}:null}),a("[data-nc-fx-switch]",s("hack-switch")),a("details.nc-ui-more > summary",s("more")),a(".nc-step-editor-head > .nc-label",s("edit-step")),a(".nc-step-editor-done",s("edit-done")),a(".nc-step-editor-row > .nc-label",o=>{const r=o.parentElement?.querySelector("input[data-nc-edit]");return{key:`edit-${r?.getAttribute("data-nc-edit")==="probability"?"chance":"velocity"}`,control:r??null}}),a(".nc-ui-toast-action",s("toast-undo")),n}const or="rhythm-help-",Og="button, input, select, summary, [role]";function Rg(e,t=document){im({document:t});const n=t.createElement("div");n.id="rhythm-help",n.hidden=!0,t.body.append(n);const a=new Map,s=c=>{let u=a.get(c);if(!u){u=`${or}${a.size+1}`;const p=t.createElement("span");p.id=u,p.textContent=c,n.append(p),a.set(c,u)}return u},o=(c,u)=>{const p=c.getAttribute("aria-describedby")??"",m=[...p.split(/\s+/).filter(g=>g&&!g.startsWith(or)),u].join(" ");m!==p&&c.setAttribute("aria-describedby",m)};let r;const l=()=>{r=e.selectedVoice();const c=t.defaultView?.matchMedia?.("(pointer: coarse)").matches??!1;for(const u of Ig(t,e)){const p=qg(u,c);if(!p)continue;u.el.getAttribute(It)!==p&&u.el.setAttribute(It,p),u.el.removeAttribute("title"),u.control?.classList.contains("nc-moves-row")&&u.control.removeAttribute("title");const f=u.control??(u.el.matches(Og)?u.el:null);f&&o(f,s(p))}},d=new MutationObserver(c=>{let u=!1;for(const p of c){if(p.type==="attributes"){const f=p.target;f.hasAttribute("title")&&f.hasAttribute(It)&&f.removeAttribute("title");continue}if(!(p.target===n||p.target.localName==="canvas"))for(const f of Array.from(p.addedNodes))f.nodeType===1&&!f.matches(".nc-ui-help, [data-nc-probe]")&&(u=!0)}u&&l()});return d.observe(t.body,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["title"]}),l(),{refresh:l,follow(){e.selectedVoice()!==r&&l()},disconnect(){d.disconnect(),n.remove()}}}const Cc={on:!1,accent:!1,velocity:.8},ue=e=>({...e??Cc});function be(e){return Math.max(1,Math.min(e.length,e.steps.length))}function Aa(e,t){const n=be(e),a=e.steps.map(ue);for(let s=0;s<n;s++)a[((s+t)%n+n)%n]=ue(e.steps[s]);return{...e,steps:a}}function _g(e){const t=be(e),n=e.steps.map(ue);for(let a=0;a<t;a++)n[t-1-a]=ue(e.steps[a]);return{...e,steps:n}}function rr(e,t){const n=be(e),a=[];for(let r=0;r<n;r++)e.steps[r]?.on&&a.push(r);if(a.length<2)return{...e,steps:e.steps.map(ue)};const s=a.map(r=>e.steps[r]),o=e.steps.map(ue);return a.forEach((r,l)=>{const d=s[((l-t)%a.length+a.length)%a.length];o[r]={on:!0,accent:d.accent,velocity:d.velocity,...d.probability!==void 0?{probability:d.probability}:{}}}),{...e,steps:o}}function Bg(e,t){const n=e.map(s=>({...s,steps:s.steps.map(ue)})),a=Math.max(0,...e.map(be));for(let s=0;s<a;s++){const o=e.flatMap((l,d)=>s<be(l)?[d]:[]);if(o.length<2)continue;const r=o.map(l=>ue(e[l]?.steps[s]));for(let l=r.length-1;l>0;l--){const d=Math.floor(t()*(l+1));[r[l],r[d]]=[r[d],r[l]]}o.forEach((l,d)=>{const c=n[l];c&&(c.steps[s]=r[d])})}return n}function Hg(e,t){const n=be(e),a=e.steps.map(ue),s=t()<.5?1:2;for(let o=0;o<s;o++){const r=[],l=[];for(let c=0;c<n;c++)(a[c]?.on?r:l).push(c);if(!l.length)break;const d=r.flatMap(c=>[-1,1].map(u=>[c,(c+u+n)%n]).filter(([,u])=>!a[u]?.on));if(d.length&&t()<.7){const[c,u]=d[Math.floor(t()*d.length)];a[u]=ue(a[c]),a[c]=ue(Cc)}else{const c=l[Math.floor(t()*l.length)];a[c]={on:!0,accent:!1,velocity:.55}}}return{...e,steps:a}}function jg(e,t){const n=s=>s.steps.slice(0,be(s)).filter(o=>o.on).length,a=t.some(s=>n(s)>0);switch(e){case"shift-left":case"shift-right":case"shift-random":case"reverse":return t.some(s=>n(s)>0&&n(s)<be(s));case"groove-left":case"groove-right":return t.some(s=>{const o=s.steps.slice(0,be(s)).filter(r=>r.on);return o.length>1&&o.some(r=>r.accent!==o[0]?.accent||r.velocity!==o[0]?.velocity)});case"shuffle":return t.length>1&&a;case"mutate":return t.length>0}}function Gg(e,t,n){switch(e){case"shift-left":return t.map(a=>Aa(a,-1));case"shift-right":return t.map(a=>Aa(a,1));case"shift-random":{const a=Math.min(...t.map(be)),s=a>1?1+Math.floor(n()*(a-1)):0;return t.map(o=>Aa(o,s))}case"reverse":return t.map(_g);case"groove-left":return t.map(a=>rr(a,-1));case"groove-right":return t.map(a=>rr(a,1));case"shuffle":return Bg(t,n);case"mutate":return t.map(a=>Hg(a,n))}}class Ug{doc=fd();bank=Mr();morphSeconds=0;get recallGlideSeconds(){return 0}playing=!1;edited=null;glidePending=null;selectedTrack=0;sparkleUndo=null;sparkleEdited=!1;selectTrack(t){!Number.isInteger(t)||t<0||t>=this.doc.tracks.length||(this.selectedTrack=t)}edit(t){this.retireSparkle(),t(this.doc),this.writeActive(),this.glidePending=0}writeActive(){const t=this.bank.active;t==null||!this.bank.slots[t]||(this.bank=md(this.bank,this.doc),this.edited=t)}store(t){this.retireSparkle(),this.doc.swing=this.liveSwing,this.bank=gd(this.bank,t,this.doc),this.edited=null}replace(t,n){this.retireSparkle();const a={bank:structuredClone(this.bank),edited:this.edited,doc:structuredClone(this.doc),selectedTrack:this.selectedTrack};this.doc={...structuredClone(t),bpm:this.doc.bpm},this.bank=structuredClone(n),this.edited=null,this.selectedTrack=Math.min(this.selectedTrack,this.doc.tracks.length-1),this.glidePending=0,this.sparkleUndo=a}loadGroove(t){this.retireSparkle();const n={bank:structuredClone(this.bank),edited:this.edited,doc:structuredClone(this.doc),selectedTrack:this.selectedTrack};this.doc={...this.doc,swing:t.swing,fx:structuredClone(t.fx),tracks:structuredClone(t.tracks),engine:t.engine,deep:structuredClone(t.deep)},this.bank={slots:this.bank.slots,active:null},this.edited=null,this.selectedTrack=Math.min(this.selectedTrack,this.doc.tracks.length-1),this.glidePending=0,this.sparkleUndo=n}putSlot(t,n){if(t<0||t>=this.bank.slots.length)return;this.retireSparkle();const a=this.bank.slots.slice();a[t]=n?structuredClone(n):null;const s=!n&&this.bank.active===t?null:this.bank.active;this.edited===t&&(this.edited=null),this.bank={slots:a,active:s}}clear(t){this.retireSparkle();const n={bank:structuredClone(this.bank),edited:this.edited,doc:null,selectedTrack:this.selectedTrack};this.bank=bd(this.bank,t),this.edited===t&&(this.edited=null),this.sparkleUndo=n}peek(t){const n=Ns(this.bank,t,this.doc,0);return n.applied?n.document:null}recall(t,n=this.recallGlideSeconds){const a=Ns(this.bank,t,this.doc,n);return a.applied?(this.retireSparkle(),this.bank=a.bank,this.doc=a.document,this.edited=null,this.glidePending=a.glideSeconds,!0):!1}surprise(t=Math.random){const n={bank:structuredClone(this.bank),edited:this.edited,doc:structuredClone(this.doc),selectedTrack:this.selectedTrack},a=Cu(this.doc,t);this.sparkleUndo=n,this.bank=a.bank,this.doc=a.document,this.edited=null,this.glidePending=0}diceLane(t,n=Math.random){if(!this.doc.tracks[t])return!1;const a={bank:structuredClone(this.bank),edited:this.edited,doc:structuredClone(this.doc),selectedTrack:this.selectedTrack};return this.doc=Su(this.doc,t,n),this.writeActive(),this.sparkleUndo=a,this.glidePending=0,!0}clearSteps(){if(!this.doc.tracks.some(a=>a.steps.some(s=>s.on)))return!1;const t={bank:structuredClone(this.bank),edited:this.edited,doc:structuredClone(this.doc),selectedTrack:this.selectedTrack},n=structuredClone(this.doc);for(const a of n.tracks)a.steps=a.steps.map(()=>({on:!1,accent:!1,velocity:.8}));return this.doc=n,this.writeActive(),this.sparkleUndo=t,this.glidePending=0,!0}moveTracks(t,n,a=Math.random){const s=t.filter(c=>this.doc.tracks[c]);if(!s.length)return!1;const o=s.map(c=>this.doc.tracks[c]),r=Gg(n,o,a);if(JSON.stringify(r)===JSON.stringify(o))return!1;const l={bank:structuredClone(this.bank),edited:this.edited,doc:structuredClone(this.doc),selectedTrack:this.selectedTrack},d=structuredClone(this.doc);return s.forEach((c,u)=>{const p=r[u];p&&(d.tracks[c]=structuredClone(p))}),this.doc=d,this.writeActive(),this.sparkleUndo=l,this.glidePending=0,!0}undoableEdit(t){const n={bank:structuredClone(this.bank),edited:this.edited,doc:structuredClone(this.doc),selectedTrack:this.selectedTrack};this.retireSparkle(),this.sparkleEdited=!1,t(this.doc),this.writeActive(),this.sparkleUndo=n,this.glidePending=0}undoSurprise(){const t=this.sparkleUndo;return t?(this.bank=t.bank,this.edited=t.edited,this.sparkleUndo=null,t.doc&&(this.doc=t.doc,this.selectedTrack=t.selectedTrack,this.glidePending=0),!0):!1}takeSurpriseEdit(){const t=this.sparkleEdited;return this.sparkleEdited=!1,t}retireSparkle(){this.sparkleUndo&&(this.sparkleUndo=null,this.sparkleEdited=!0)}followSwing=null;get liveSwing(){return this.followSwing??this.doc.swing}adoptSwing(t){if(t==null||t===0||!Number.isFinite(t))return!1;const n=Math.min(.75,Math.max(.5,t)),a=this.liveSwing;return this.followSwing=n,n===a?!1:(this.glidePending=0,!0)}setSwing(t){this.followSwing=null,this.edit(n=>{n.swing=t})}consumeGlide(){if(this.glidePending===null)return;const t=this.glidePending;return this.glidePending=null,t}}let lr=!1;function Vg(){return`
#app .nc-morph-field { display: none; }
button[data-nc-help], summary[data-nc-help] { cursor: pointer; }
.nc-len-handle[data-nc-help] { cursor: ew-resize; }
.nc-btn[data-nc-help]:disabled { cursor: not-allowed; }
.nc-moves-btn[data-nc-help]:disabled { cursor: default; }
/* nc-ui help/slider-labels (not vendored yet): the slider's hit band covers most of its label, so with a mouse the
   label sits above it and opens its description. In the fallback layer, as the kit is: the live kit takes over. */
@layer nc-ui-fallback {
  @media (hover: hover) and (pointer: fine) {
    .nc-field[data-nc-slider] > .nc-label[data-nc-help] { position: relative; z-index: 1; }
  }
  /* nc-ui 29f443d (#73, not vendored yet): the row under a filter curve in an FX card keeps a gap from its 20 Hz and
     20 kHz (the Hacks Filter's Cutoff, Peter 2026-11-07). Drop it when re-pinning past 29f443d. */
  .nc-ui-fx > .nc-field:has(> .nc-canvas[data-nc-paint="filter"]) + .nc-field { margin-top: ${i("module-gap")}; }
  /* nc-ui #80 (not vendored yet; this copy is 0.2.0 at 6b4d6a1): the ▾ at a dropdown's end (Peter, 2026-11-23:
     dropdowns must look like dropdowns). The live kit draws it; this is the same ▾ for when only the bundled kit is
     there. ASTRID's ▾ (Peter, 2026-11-24; nc-ui #81): 8×4 px, 3 px in from the end (control-gap × 2 by control-gap,
     inset control-gap × 0.75: this copy has no select-mark tokens). Drop it when re-pinning past #81. */
${Wg()}
}
`}function Ma(e){return`background-image: conic-gradient(from -45deg at 50% 100%, ${i(e)} 90deg, transparent 0);`}function Wg(){const e=`calc(${i("control-gap")} * 2)`,t=`calc(${i("control-gap")} * 0.75)`;return`  .nc-select {
    ${Ma("text-sub")}
    background-size: ${e} ${i("control-gap")};
    background-position: right ${t} top 55%;
    background-repeat: no-repeat;
    background-origin: border-box;
  }
  .nc-select:is(:hover, :focus):not(:disabled) { ${Ma("text")} }
  .nc-select:disabled { ${Ma("divider")} }`}function Kg(e=document){if(lr)return;const t=e.createElement("style");t.dataset.rhythmKitOverrides="",t.textContent=Vg(),e.head.append(t),lr=!0}function Yg(e){const t=e.getOutputTimestamp?.(),n=t?.contextTime,a=t?.performanceTime;if(n===void 0||a===void 0||!(n>0)||!(a>0))return null;const s=Number.isFinite(e.outputLatency)?e.outputLatency*1e3:0;return{contextTime:n,performanceTime:a,timeOrigin:performance.timeOrigin,latencyMs:s,wallMs:performance.timeOrigin+performance.now(),hidden:document.hidden}}function cr(e,t){const n=e.getOutputTimestamp?.(),a=n?.contextTime,s=n?.performanceTime;if(a===void 0||s===void 0||!(a>0)||!(s>0)||!Number.isFinite(t))return null;const o=s+(t-a)*1e3,r=Number.isFinite(e.outputLatency)?e.outputLatency*1e3:0,l=performance.timeOrigin+o;return{playedMs:l,plusLatencyMs:l+r,latencyMs:r,stampContextTime:a,stampPerformanceTime:s}}const Xg=new Set(["transport-more","moves-more","params-more","hacks-more"]);function Kn(e){for(const t of Array.from(e.querySelectorAll(".nc-group[data-nc-id]")))Xg.has(t.dataset.ncId??"")&&(t.dataset.ncCollapse!=="phone"&&(t.dataset.ncCollapse="phone"),dr(t),!t.dataset.petraFold&&(t.dataset.petraFold="",Fc(t,"nc-group-toggle")?.addEventListener("click",()=>dr(t))))}function dr(e){const t=Fc(e,"nc-group-body");t?.hidden&&(t.hidden=!1)}function Fc(e,t){return Array.from(e.children).find(n=>n instanceof HTMLElement&&n.classList.contains(t))}function Yn(e){return e.map(([t,n])=>`${t} ${n}`).join(" · ")}const ki="petra-presets";function Qg(e,t,n){const a=e.filter(Boolean).length,s=[a?`${a} of ${e.length} saved`:"none saved"];return t!=null&&e[t]&&s.push(`slot ${n[t]??t+1}`),s.join(" · ")}const Jg=1400;function Ta(e,t,n,a=!1){return e==="store"?null:e==="clear"?n?`Cleared ${t}`:null:n?null:a?`${t} is empty · hold to save`:`${t} is empty · Shift+${t} stores`}function Zg(e){return e===0?"0 s":`${Math.round(e*100)/100} s`}class eb{constructor(t){this.repaint=t}text="";timer=0;say(t,n=Jg){window.clearTimeout(this.timer),this.timer=0,this.text=t??"",t&&(this.timer=window.setTimeout(()=>{this.timer=0,this.text="",this.repaint()},n))}}const tb=50;function nb(e,t,n,a=tb){if(n)return 0;const s=e-t;return s>=a?0:a-s}const Ke=1e3;function ds(e,t,n){return e==="linear"||!(n>t)?"linear":t>0?"log":"power"}function ab(e,t,n,a){if(!(n>t)||!Number.isFinite(a))return 0;const s=Math.min(n,Math.max(t,a)),o=ds(e,t,n);if(o==="log")return Math.log(s/t)/Math.log(n/t);const r=(s-t)/(n-t);return o==="power"?Math.cbrt(r):r}function ib(e,t,n,a){const s=Math.min(1,Math.max(0,a||0)),o=ds(e,t,n);return o==="log"?t*(n/t)**s:t+(n-t)*(o==="power"?s**3:s)}function sb(e,t,n,a){let s=Math.min(n,Math.max(t,e));if(a&&a>0){s=t+Math.round((s-t)/a)*a;const o=Math.min(12,Math.max(0,Math.ceil(-Math.log10(a))+1));s=Math.min(n,Math.max(t,Number(s.toFixed(o))))}return s}const Nc=(e,t,n,a)=>Math.round(ab(e,t,n,a)*Ke),Dn=(e,t,n,a,s)=>sb(ib(e,t,n,a/Ke),t,n,s),zc=new Map;let ur=!1;function ob(){ur||typeof document>"u"||(ur=!0,document.addEventListener("keydown",e=>{const t=e.target;if(!(t instanceof HTMLInputElement)||t.type!=="range"||t.disabled)return;const n=zc.get(t.id);if(!n)return;const a=Nc(n.taper,n.min,n.max,n.value),s=e.shiftKey?1:Ke/100,o={ArrowRight:s,ArrowUp:s,ArrowLeft:-s,ArrowDown:-s,PageUp:100,PageDown:-100};let r=e.key==="Home"?0:e.key==="End"?Ke:o[e.key]===void 0?null:a+o[e.key];if(r===null)return;e.preventDefault(),r=Math.min(Ke,Math.max(0,Math.round(r)));const l=Math.sign(r-a);let d=Dn(n.taper,n.min,n.max,r,n.step);for(;l!==0&&d===n.value&&r>0&&r<Ke;)r+=l,d=Dn(n.taper,n.min,n.max,r,n.step);t.value=String(r),n.set(d)},!0))}function Xn(e,t){const{min:n,max:a,step:s}=e;return ds(t,n,a)==="linear"?e:(zc.set(e.id,{taper:t,min:n,max:a,step:s,value:e.value,set:o=>e.onChange(o)}),ob(),{...e,min:0,max:Ke,step:1,value:Nc(t,n,a,e.value),onChange:o=>e.onChange(Dn(t,n,a,o,s)),...e.onCommit?{onCommit:o=>e.onCommit?.(Dn(t,n,a,o,s))}:{}})}class rb{constructor(t,n=()=>null){this.host=t,this.anchor=n}handle=null;get open(){return this.handle!==null}show(t,n="Surprise applied"){this.handle?.close();const a=Yf({message:n,actionLabel:"Undo",onAction:t,host:this.host,anchor:this.anchor(),onClose:()=>{this.handle===a&&(this.handle=null,this.clearLive())}});this.handle=a}dismiss(){const t=this.handle;this.handle=null,t?.close(),this.clearLive()}clearLive(){const t=this.host.querySelector("[data-nc-ui-toast-live]");t&&(t.textContent="")}}function pr(e,t){const n=new AudioContext(t);let a="loading";const s=(async()=>{n.state==="running"&&await n.suspend();for(const o of e)await n.audioWorklet.addModule(o)})().then(()=>{a="loaded"},o=>{throw a="failed",o});return s.catch(()=>{}),{context:n,ready:s,get status(){return a},async start(){return a==="loaded"&&He(n),await s,n.state!=="running"&&await n.resume(),n.state}}}function He(e){e.state==="running"||e.state==="closed"||e.resume().catch(()=>{})}const lb=5e3;function cb(){return typeof navigator<"u"&&"userAgentData"in navigator}function db(e,t,n,a={}){const s=a.restartsOnWorkletReady??cb(),o=a.preloadTimeoutMs??lb;let r=null,l=!1,d=null,c=null;async function u(){const b=new AudioContext(t);He(b);try{for(const h of e)await b.audioWorklet.addModule(h);return b}catch(h){throw b.close().catch(()=>{}),h}}function p(b,h=!1){l=!0,r=null,b.context.close().catch(()=>{}),h?n?.(new Error(`audio preload still loading after ${o} ms`)):b.ready.catch(k=>n?.(k))}async function f(b){const{context:h}=b;n?.(new Error(`audio preload still loading after ${o} ms; loading into its context again`)),He(h);const k=(async()=>{for(const w of e)await h.audioWorklet.addModule(w)})();try{return await Promise.race([b.ready.then(()=>{},()=>k),k]),h}catch(w){throw l=!0,r===b&&(r=null),h.close().catch(()=>{}),w}}function m(b){let h;const k=new Promise(w=>{h=setTimeout(()=>w("timeout"),o)});return Promise.race([b.ready.then(()=>"ready"),k]).finally(()=>clearTimeout(h))}async function g(){if(!l){r??=pr(e,t);const b=r;if(b.status==="failed")p(b);else{const h=b.status==="loaded"||!s;if(h&&He(b.context),b.status==="loading"){let k;try{k=await m(b)}catch{return p(b),u()}if(k==="timeout")return s?(p(b,!0),u()):f(b)}return b.context.state==="closed"?(r===b&&(r=null),g()):(h||He(b.context),b.context)}}return u()}return{preload(){r||d||c||l||(r=pr(e,t))},load(){return d&&d.state!=="closed"?(He(d),Promise.resolve(d)):c?(r&&(r.status==="loaded"||!s)&&He(r.context),c):(c=g().then(b=>(d=b,r=null,b)).finally(()=>{c=null}),c)}}}const us={kick:36,rim:37,snare:38,clap:39,hat:42,tom:45,hatOpen:46,crash:49,ride:51,metal:56,shaker:70},ub=new Map(Object.entries(us).map(([e,t])=>[t,e])),pb=e=>ub.get(e)??null,$i=.5,hr=8,hb=.25,fb=1.2;function mb(e,t){const n=JSON.stringify([Math.round(t*1e3),e.map(s=>[s.voice,s.length,s.mute?1:0,s.solo?1:0,s.steps.map(o=>o.on?[o.accent?1:0,Math.round(o.velocity*1e3),Math.round((o.probability??1)*1e3)]:0)])]);let a=2166136261;for(let s=0;s<n.length;s++)a^=n.charCodeAt(s),a=Math.imul(a,16777619);return`p${(a>>>0).toString(36)}`}function gb(e){let t=Number.NEGATIVE_INFINITY,n=0;const a={hits:0,messages:0,refused:0};return{tick(s){if(s.beat===null){t=Number.NEGATIVE_INFINITY;return}s.beat<t-$i-1e-9&&(t=Number.NEGATIVE_INFINITY);const o=s.beat<=hr?0:s.beat,r=Math.max(Number.isFinite(t)?Math.max(t,s.beat-hr):o,s.entry),l=s.beat+$i;if(!(l>r))return;t=l;const d=Wr(s.tracks,s.swing,r,l);if(!d.length)return;const c=mb(s.tracks,s.swing),u=[];for(const p of d){const f=`r|${++n}`,m=us[p.voice],g=Math.min(1,Math.max(.01,p.velocity*(p.accent?fb:1)));u.push({type:"note",id:f,beat:p.beat,on:!0,note:m,velocity:g,pattern:!0,form:c},{type:"note",id:f,beat:p.beat+hb,on:!1,note:m,pattern:!0,form:c})}try{e({v:1,kind:"played",events:u})?(a.messages++,a.hits+=d.length):a.refused++}catch{a.refused++}},reset(){t=Number.NEGATIVE_INFINITY},stats:a}}const fr=e=>typeof e=="object"&&e!==null,La=e=>typeof e=="number"&&Number.isFinite(e),bb=e=>typeof e=="string"&&e.length>0&&e.length<=128;function yb(e){const t=new Map,n={hits:0,duplicates:0,notDrums:0,refused:0};return{message(a){if(!fr(a)||a.v!==1){n.refused++;return}if(a.kind==="off"){const o=a.atBeat;if(o!==void 0&&!La(o)){n.refused++;return}for(const[r,l]of t)(o===void 0||l>=o-1e-9)&&t.delete(r);e(o===void 0?{type:"unlayer"}:{type:"unlayer",atBeat:o});return}if(a.kind!=="notes"||!Array.isArray(a.events)||a.events.length>1024)return;const s=[];for(const o of a.events){if(!fr(o)||!bb(o.id)||!Number.isInteger(o.note)||!La(o.startBeat)||!La(o.velocity)||o.velocity<0||o.velocity>1){n.refused++;continue}if(t.has(o.id)){n.duplicates++;continue}const r=pb(o.note);if(!r){n.notDrums++;continue}t.set(o.id,o.startBeat),s.push({beat:o.startBeat,voice:r,velocity:o.velocity})}if(t.size>4096){const o=Math.max(...t.values());for(const[r,l]of t)l<o-64&&t.delete(r)}s.length&&(n.hits+=s.length,e({type:"layer",hits:s}))},stats:n}}const wb=.6,vb=1.2;function xb(e){let t=Number.NEGATIVE_INFINITY,n=!1;const a={hits:0,messages:0,refused:0},s=(r,l)=>{try{if(e(r)){a.messages++,a.hits+=l;return}}catch{}a.refused++},o=()=>{t=Number.NEGATIVE_INFINITY,n&&(n=!1,s({v:1,kind:"hits-off"},0))};return{tick(r){if(r.beat===null){o();return}const l=Math.max($i,wb*Math.max(1,r.bpm)/60);Number.isFinite(t)&&r.beat<t-l-.5&&o();const d=r.beat<=1?0:r.beat,c=Math.max(Number.isFinite(t)?Math.max(t,r.beat-1):d,r.entry),u=r.beat+l;if(!(u>c))return;t=u;const p=Wr(r.tracks,r.swing,c,u);p.length&&(n=!0,s({v:1,kind:"hits",to:u,events:p.map(f=>({beat:f.beat,voice:f.voice,velocity:Math.min(1,Math.max(.01,f.velocity*(f.accent?vb:1)))}))},p.length))},extra(r){const l=r.filter(d=>Number.isFinite(d.beat)&&Number.isFinite(d.velocity)).map(d=>({beat:d.beat,voice:d.voice,velocity:Math.min(1,Math.max(0,d.velocity))}));l.length&&(n=!0,s({v:1,kind:"hits",events:l},l.length))},stats:a}}const kb=["kick","snare","clap","rim","hat","hatOpen","ride","crash","tom","metal","shaker",null,null,null,null,null],Pc=e=>Number.isInteger(e)&&e>=1&&e<=16?kb[e-1]??null:null;function $b(e,t){let n=0;const a=new Map,s={sent:0,stopped:0,refused:0},o=(l,d)=>{const c=(t.origin+d)/1e3-Math.max(0,t.latency()),u=t.beatAt(c),p=u===null||!Number.isFinite(u)?{...l,beat:0,stopped:!0}:{...l,beat:u};try{e({v:1,kind:"played",events:[p]})?"stopped"in p?s.stopped++:s.sent++:s.refused++}catch{s.refused++}},r=(l,d)=>{const c=a.get(l);c&&(a.delete(l),o({type:"note",id:c.id,on:!1,note:c.note},d))};return{pad(l,d,c,u){const p=Pc(l);if(!p)return;if(!d){r(l,u);return}a.has(l)&&r(l,u);const f=`m|${++n}`,m=us[p];a.set(l,{id:f,note:m});const g=Math.min(1,Math.max(.01,Number.isFinite(c)?c:.8));o({type:"note",id:f,on:!0,note:m,velocity:g},u)},releaseAll(l){for(const d of[...a.keys()])r(d,l)},stats:s}}const Eb=-11,Dc=10**(Eb/20),ps={knee:.6,ceiling:.944,range:4,points:8193};function Sb(e,{knee:t,ceiling:n}=ps){const a=Math.abs(e);if(a<=t)return e;const s=n-t;return Math.sign(e)*(t+s*Math.tanh((a-t)/s))}function Ab({range:e,points:t}=ps){const n=new Float32Array(t);for(let a=0;a<t;a++)n[a]=Sb((2*a/(t-1)-1)*e);return n}function Mb(e){const t=e.createGain();t.gain.value=Dc;const n=e.createGain();n.gain.value=1/ps.range;const a=e.createWaveShaper();return a.curve=Ab(),a.oversample="none",t.connect(n).connect(a),{input:t,output:a}}const mr="/rhythm/assets/processor-C1BhjbAM.js";function Tb(){try{return globalThis.localStorage??null}catch{return null}}function hs(e,t,n=t,a=Tb()){if(!e||typeof e.storageKey!="function")return n;const s=e.storageKey(t);if(typeof s!="string"||!s||s===n)return n;try{if(e.legacyCopy!==!1&&a&&a.getItem(s)===null){const o=a.getItem(n);o!==null&&a.setItem(s,o)}}catch{}return s}const Lb="instance",Cb=99;function Qn(e=typeof location>"u"?"":location.search){const t=new URLSearchParams(e).get(Lb)?.trim()??"";if(!/^\d+$/.test(t))return 1;const n=Number(t);return n>=2&&n<=Cb?n:1}function qn(e,t){return t===1?e:`${e}#${t}`}function Fb(e,t){return t===1?e:`${e} ${t}`}let ot;function Nb(e,t=Qn()){if(ot!==void 0)return ot;ot=null;try{if(typeof window>"u"||window.parent===window)return ot;const n=window.parent.ncStudio;n&&n.version===1&&(ot=n.attach(e,{instance:t}))}catch{}return ot}function zb(){let e;try{if(typeof window<"u"&&window.parent!==window){const a=window.parent.ncStudio;a&&a.version===1&&typeof a.syncScope=="string"&&a.syncScope&&(e=a.syncScope)}}catch{}if(!e)return{};const t=`/studio/${e}`,n=globalThis.navigator?.locks??null;return{channel:`nc-sync${t}`,locks:n?{request:(a,s,o)=>n.request(`${a}${t}`,s,o)}:null}}function Pb(){try{if(typeof window>"u"||window.parent===window)return null;const e=window.parent.ncStudio;return e&&e.version===1&&typeof e.fxWorklet=="string"&&e.fxWorklet?e.fxWorklet:null}catch{return null}}function Vt(){try{if(typeof window>"u"||window.parent===window)return null;const e=window.parent.ncStudio;return e?.version===1&&e.play?e.play:null}catch{return null}}function In(e,t=Qn()){return t>1?`${e}#${t}`:e}function Db(e,t=Qn()){const n=Vt()?.owner()??null;return n===null||n==="studio"||n===In(e,t)}function qb(e,t,n,a){return t&&!e.running&&n?!a():e.sittingOut}function Ib(e,t=4){return Number.isFinite(e)&&e>=0&&e<t}function Ob(e,t=globalThis){typeof t.requestIdleCallback=="function"?t.requestIdleCallback(e,{timeout:250}):t.setTimeout(e,50)}function Rb(e,t){let n=null;const a=()=>(n??=(async()=>{for(const s of t)await e.audioWorklet.addModule(s);return e})(),n.catch(()=>{n=null}),n);return{preload(){a().catch(()=>{})},load:a}}const qc=new URLSearchParams(location.search),J=qc.has("measure"),ye=Qn(),B=Nb("petra-rhythm",ye),gr=B?.holdFirstPlay?.()??(()=>{}),fs=Fb(rg,ye),_b=hs(B,"petra-rhythm.linkslots",qn("petra-rhythm.linkslots",ye)),Bb=Vu(_b),Hb=!(J&&qc.get("clockStepFix")==="0");let Ei=0;const jb=.05;J&&(window.__onsets=[],window.__render=[],window.__stamps=[],window.__ts=[],window.__steps=[],window.__kicks=[],window.__recalls=[],window.__ignoredRecalls=[],window.__posts=[]);const tt=[40,240],A=new Ug,ms=J?qn(gt,ye):hs(B,gt,qn(gt,ye)),zt=J?null:og(localStorage,location.search,ms),Si=J||zt?null:sg(localStorage,location.search,ms);if(zt)A.doc=zt.doc,A.bank=zt.bank,A.selectTrack(zt.selectedTrack);else if(!J&&!Si&&B?.legacyCopy===!1)for(const e of A.doc.tracks)e.steps=e.steps.map(()=>({on:!1,accent:!1,velocity:.8}));const Jn=J?null:ig(localStorage,()=>({doc:A.doc,bank:A.bank,selectedTrack:A.selectedTrack}),Ec,ms);if(J){for(const t of A.doc.tracks)t.solo=t.voice==="kick";const e=A.doc.tracks.find(t=>t.voice==="kick");e&&(e.params.decay=jb)}const I=new Kd({bpm:A.doc.bpm,minBpm:tt[0],maxBpm:tt[1],timebase:"shared"}),gs=document.querySelector("#app");if(!(gs instanceof HTMLElement))throw new Error("Missing #app");const Gb=cg(gs);Kg();Sg();const Ub=Rg({voiceOf:e=>A.doc.tracks.find(t=>t.id===e)?.voice,selectedVoice:()=>A.doc.tracks[pe()]?.voice}),te=new rb(document.body,()=>{const e=document.querySelector("#play")?.closest(".nc-module");return e&&e.getBoundingClientRect().width<window.innerWidth/2?e:null});let F=null;J&&(window.__audioInfo=()=>F?{sampleRate:F.sampleRate,outputLatency:F.outputLatency,baseLatency:F.baseLatency,state:F.state,hidden:document.hidden}:null,window.__errors=[],window.addEventListener("unhandledrejection",e=>{window.__errors?.push(String(e.reason))}),window.__toggle=()=>Gc(),window.__clockStep=e=>{Ei=e},window.__debug=()=>({audio:F?.state??null,onsets:window.__onsets?.length??0,stamps:window.__stamps?.length??0,render:window.__render?.length??0,ts:F?.getOutputTimestamp?.()??null,currentTime:F?.currentTime??null,reanchors:Te?.reanchors??0,play:document.querySelector("#play")?.textContent??null,errors:window.__errors??[]}));let Y=null,le=null,Te=null,On=0,Ai=0;function Vb(){return F?F.state==="running"?"running":F.state==="suspended"?"suspended":F.state==="interrupted"?"interrupted":"none":"needs-gesture"}const H=new su({...zb(),app:fs,version:"0.1.0",clock:I,capabilities:{prefersLeader:!0,sampleAccurate:!0,swing:!0,tempoRamps:!0,meter:!0,tempoRange:tt},audio:Vb,outputLatencyMs:()=>Te?.outputLatencyMs??null,swing:()=>A.liveSwing,setSwing:e=>{A.setSwing(e),z(),C()},startGate:()=>Te?Te.whenSettled():null});let pt="",Ic=0,Oc=!1,br=Number.NEGATIVE_INFINITY,rt=null;const W=new Ri;let ce=!1,Rn=Number.NEGATIVE_INFINITY;function Z(e=V()){return!ce&&I.transport.isPlayingAt(e)}function Wt(e){if(!H.isLeader)return;const t=nb(performance.now(),br,e);if(t>0){rt===null&&(rt=setTimeout(()=>{rt=null,Wt(!0)},t));return}rt!==null&&(clearTimeout(rt),rt=null),H.publishState()&&(br=performance.now())}function _n(){const e=Oc?Au(A.doc).tracks:A.doc.tracks;return ce?e.map(t=>({...t,mute:!0})):e}function Kt(){if(!Te)return null;const e=Math.round(Te.offset*1e4)/1e4;return{offset:e,shifted:Vd(I.toSnapshot(),e,"audio")}}const bs=new Hu(({offset:e,shifted:t})=>JSON.stringify([e,t.anchor,t.startTime,t.stopTime,t.tempo,t.playing]));function Mi(e=!1){const t=Kt();t&&bs.set(t,e)}const Wb={mode:"lp",cutoff:1,resonance:0,drive:0};function Ti(e){const t=Ze(e),n=jr(e);return{v:2,chain:[{id:`${n.type}-1`,type:n.type,bypass:!t.filter||e.mode==="lp"&&e.cutoff>=.999,dials:n.dials},{id:"drive-1",type:"drive",bypass:!t.drive.on,dials:{...t.drive.dials}},{id:"compressor-1",type:"compressor",bypass:!t.compressor.on,dials:{...t.compressor.dials}}]}}let Li=null;function Kb(){if(!le)return;const e=Ti(A.doc.fx),t=Li;if(Li=e,!t||t.chain.some((n,a)=>n.type!==e.chain[a]?.type)){le.setState(e);return}e.chain.forEach((n,a)=>{const s=t.chain[a];if(s){s.bypass!==n.bypass&&le?.setParam(n.id,"bypass",n.bypass);for(const[o,r]of Object.entries(n.dials))s.dials[o]!==r&&le?.setParam(n.id,o,r)}})}function Rc(e,t,n,a){return{clock:e,measure:J,swing:A.followSwing??t.swing,fx:Wb,...a===void 0?{}:{glideSeconds:a},tracks:n.map(s=>({id:s.id,voice:s.voice,length:s.length,mute:s.mute,solo:s.solo,steps:s.steps})),...Ag(t)}}let Se=null;function z(e="state"){const t=e==="state"?Kt():bs.current??Kt();if(!Y||!t)return;e0(),e!=="state"&&(pt="");const{offset:n,shifted:a}=t,s=Se;s!==null&&(Se=null,pt="",Rn=s);const o=A.consumeGlide(),r=JSON.stringify({seen:W.lastTaken,offset:n,anchor:a.anchor,start:a.startTime,stop:a.stopTime,tempo:a.tempo,swing:A.liveSwing,glide:o??null,tracks:_n(),fx:A.doc.fx,deep:A.doc.deep});if(Kb(),r===pt)return;pt=r;const l={...Rc(a,A.doc,_n(),o),seen:W.lastTaken,...s===null?{}:{enterBeat:s}};Ic=n,Y.port.postMessage({type:"state",state:l}),window.__posts?.push({why:e,anchor:a.anchor.time,start:a.startTime??Number.NaN,wallMs:performance.timeOrigin+performance.now()})}const ys=B?Rb(B.ctx,[mr]):db([mr],void 0,e=>console.warn("[rhythm] audio preload failed; loading on Play instead",e));async function At(){const e=ys.load();if(F)return;const t=await e;if(F){t!==F&&t.close().catch(()=>{});return}if(F=t,J){const s=F,o=s.getOutputTimestamp.bind(s);s.getOutputTimestamp=()=>{const r=o(),l=!Ei||!r.contextTime?r:{contextTime:r.contextTime+Ei/1e3,performanceTime:r.performanceTime},d=window.__ts;return d&&d.length<2e5&&d.push([performance.timeOrigin+performance.now(),l.contextTime??0,l.performanceTime??0]),l}}F.addEventListener("statechange",()=>{C(),nt()}),Te=B?.mapper??new iu(F,Hb?{}:{stepThresholdMs:0}),Te.onStep(s=>{window.__steps?.push({wallMs:performance.timeOrigin+performance.now(),stepMs:s.stepSeconds*1e3,confirmedAt:s.confirmedAt,reanchors:s.reanchors,revert:s.revert===!0}),Mi(!0)}),Te.start(),Y=new AudioWorkletNode(F,"rhythm",{outputChannelCount:[2]}),Y.port.onmessage=s=>{if(s.data.switched!==void 0&&t0(s.data.switched),s.data.level!==void 0&&s.data.step!==void 0&&(Ai=s.data.level*Dc,On!==s.data.step&&(On=s.data.step,C())),!(!J||!F)){for(const o of s.data.onsets??[])window.__kicks?.push({step:o.step,beat:o.beat,shared:o.contextTime-Ic});for(const o of s.data.onsets??[]){const r=cr(F,o.contextTime);r&&window.__onsets?.push({app:fs,beat:o.beat,contextTime:o.contextTime,hidden:document.hidden,stampAgeMs:(F.currentTime-o.contextTime)*1e3,...r})}for(const o of s.data.render??[]){const r=cr(F,o.contextTime);r&&window.__render?.push({contextTime:o.contextTime,peak:o.peak,playedMs:r.playedMs})}}},le=Jm(F,{moduleUrl:Pb()??eg,slots:3,state:Ti(A.doc.fx)}),Li=Ti(A.doc.fx),Y.connect(le.input),le.ready.then(()=>Ss()),window.__hacks=()=>({state:le?.getState(),status:le?.status}),window.__rhythmLevel=()=>Ai;const n=Mb(F);le.output.connect(n.input),n.output.connect(B?.output??F.destination);let a=!1;bs.subscribe(()=>z(a?"clock":"attach")),I.subscribe(s=>Mi(s.kind==="snapshot"&&s.replay===!0)),a=!0}const Qe=new Bu;let ws=!1,wn=null,bt=null;function Zn(){return!F||F.state!=="running"}function _c(){return bt=Qe.mode(Zn(),Z()),bt}function vs(){return wn??=(async()=>{try{Se=Number.POSITIVE_INFINITY,F&&z(),await At(),F&&F.state!=="running"&&await F.resume();const e=I.transport;Se=Qe.enter(e.beatAt(V()),e.bpm),Ci&&(Ci=!1,Se=Math.floor(e.beatAt(V())/4)*4);const t=Se;ws=!0,xs(),z(),J&&(window.__join={...Qe.toJSON(),tapBeat:Bc,sentBeat:t})}catch(e){throw Qe.cancel(),Se=Number.NEGATIVE_INFINITY,z(),e}})().finally(()=>{wn=null,C(),nt()}),wn}let Bc=Number.NaN,Ci=!1;function Hc(e){const t=e instanceof KeyboardEvent&&e.repeat;Qe.gesture(Zn(),Z(),t)&&(Bc=I.transport.beatAt(V()),vs().catch(jc))}document.addEventListener("pointerdown",Hc,{capture:!0});document.addEventListener("keydown",Hc,{capture:!0});document.addEventListener("pointerup",()=>{Qe.pending&&F&&F.state!=="running"&&F.resume()},{capture:!0});function jc(e){console.warn("[rhythm] audio couldn't start",e),Re.say("Audio couldn't start. Press Play to try again."),C()}function ea(){Yb().catch(jc)}async function Yb(){if(Qe.swallowClick(Zn(),Z())){await vs();return}await Gc()}let Ct=null;function nt(){if(Ct!==null&&(clearTimeout(Ct),Ct=null),!Zn())return;un(!0,Z())!==bt&&C();const e=V(),{startTime:t,stopTime:n}=I.transport,a=[t,n].filter(o=>o!==null&&o>e);if(a.length===0)return;const s=Math.min((Math.min(...a)-e)*1e3+1,2**31-1);Ct=setTimeout(()=>{Ct=null,nt()},s)}const Xb=1500;function Qb(e){let t,n;const a=new Promise(r=>{t=setTimeout(()=>r(!1),Xb)}),s=new Promise(r=>{n=()=>{e.state==="running"&&r(!0)},e.addEventListener("statechange",n)}),o=e.resume().then(()=>e.state==="running",()=>!1);return Promise.race([o,s,a]).finally(()=>{clearTimeout(t),n&&e.removeEventListener("statechange",n)})}let Ca=!1;function Jb(){F?F.state!=="running"&&F.resume().catch(()=>{}):ys.load().catch(()=>{})}async function Gc(){if(Ca){Jb();return}Ca=!0;try{if(await At(),!F)return;if(F.state!=="running"&&!await Qb(F)&&!Z()){Re.say("Tap Play to start audio"),C();return}}finally{Ca=!1}if(B&&I.transport.isPlayingAt(V())){ce?(ce=!1,Se=Math.ceil(I.transport.beatAt(V())/4-1e-9)*4):ce=!0,A.playing=Z(),pt="",z(),C(),ce&&Vt()?.out?.(In("petra-rhythm",ye));return}if(Z()){I.stop({at:V()});return}B&&Vt()?.claim(In("petra-rhythm",ye)),I.play({at:V()}),!H.isLeader&&[...H.peers.values()].some(e=>e.leader)&&(ws=!0,xs(),C())}const Re=new eb(()=>C()),Zb=6e3;Si&&Re.say(Si,Zb);function Le(){return(ws||B!=null)&&!H.isLeader}function xs(){!Le()||!A.adoptSwing(H.swing)||(z(),C())}function Uc(e,t,n){const a=A.peek(e),s=Kt();if(!a||!Y||!s)return!1;const o=I.transport.beatAt(V()),r=W.recall(e,o,{glide:t},n===void 0?{}:{atBeat:n});return Yc(r,a,s.shifted),!0}let Vc="";function Wc(e){return Le()?A.followSwing??e.swing:e.swing}function Kc(e,t){return JSON.stringify([e,Wc(t),t.fx,t.tracks,t.deep])}function Yc(e,t,n){if(!Y)return;Vc=Kc(e.id,t);const a={...Rc(n,t,t.tracks,e.payload.glide),swing:Wc(t),atBeat:e.atBeat,switchId:e.id,slot:e.slot};Y.port.postMessage({type:"state",state:a})}function e0(){const e=W.pending;if(!e||!Y)return;const t=A.peek(e.slot);if(!t){W.cancel();return}if(Kc(e.id,t)===Vc)return;const n=Kt();n&&Yc(e,t,n.shifted)}function ks(e,t){const n=A.liveSwing;return A.recall(e,t)?(Le()||(A.followSwing=null),A.liveSwing!==n&&Wt(!0),!0):!1}function t0(e){const t=W.takeHeld(e);t&&(ks(t.slot,t.payload.glide),A.consumeGlide(),z(),C())}function Xc(e){if(W.cancel(),!ks(e,A.recallGlideSeconds))return;const t=A.recallGlideSeconds>0?A.recallGlideSeconds:0;H.sendSnapshot("recall",e,{atBeat:I.transport.beatAt(V()),...t>0?{glide:{seconds:t}}:{}})}function n0(e){if(W.tap(e,Z()).kind==="queue"){const n=A.recallGlideSeconds>0?A.recallGlideSeconds:0;if(Uc(e,n,Ur(I.transport.beatAt(V())))){const a=W.pending?.atBeat;H.sendSnapshot("recall",e,{...a===void 0?{}:{atBeat:a},...n>0?{glide:{seconds:n}}:{}});return}}Xc(e)}function yt(e,t){const n=Oa[e]??"";if(t==="store")A.store(e),Re.say(Ta(t,n,!0));else if(t==="clear"){const a=A.bank.slots[e]!=null;if(W.queued===e){const s=W.drop();W.cancel();const o=A.bank.active;s&&o!=null&&H.sendSnapshot("recall",o,{atBeat:s.atBeat})}A.clear(e),Re.say(Ta(t,n,a)),a&&te.show(we,`Slot ${n} cleared`)}else A.bank.slots[e]==null?Re.say(Ta(t,n,!1,matchMedia("(pointer: coarse)").matches)):n0(e);z(),C()}function we(){A.undoSurprise()&&(te.dismiss(),z(),C())}function a0(e){const t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement||t instanceof HTMLSelectElement)return;if((e.metaKey||e.ctrlKey)&&e.key==="z"&&!e.shiftKey){e.preventDefault(),we();return}if(e.code==="Space"){e.preventDefault(),e.repeat||ea();return}const n=e.code.startsWith("Digit")?Number(e.code.slice(5)):Number.NaN;if(!Number.isInteger(n))return;const a=n===0?9:n-1;a<0||a>=qi||(e.preventDefault(),e.shiftKey?yt(a,"store"):e.altKey?yt(a,"clear"):yt(a,"recall"))}const i0=new ju({min:tt[0],max:tt[1]});function Fi(e){A.doc.bpm=e,I.setTempo({bpm:e}),z(),C()}let yr=0,Ft=null,Fa=.5;function Ni(e,t){Fa=e;const n=t?0:yr+50-performance.now();if(n>0){Ft??=setTimeout(()=>{Ft=null,Ni(Fa,!0)},n);return}Ft!==null&&clearTimeout(Ft),Ft=null,yr=performance.now(),H.requestSwing(Fa)}function s0(){return Le()&&H.swingSettable()?"Shared swing · Save stores it":Le()?"Leader's swing · Save stores it":"Own swing · join to follow"}function Qc(){const e=Z(),t=_c(),a=Le()&&!H.swingSettable();return{id:"transport",title:"Transport",summary:e?"playing":"stopped",status:Re.text,controls:[{type:"button",id:"play",label:Oi(t),on:t==="stop",...t==="join"?{ariaLabel:Gr}:{},onPress:()=>ea(),onSparkle:()=>{A.surprise(),z(),C(),te.show(we)}},...B?[]:[{type:"slider",id:"bpm",label:"Tempo",min:tt[0],max:tt[1],step:1,value:I.transport.bpm,onChange:Fi,onTap:s=>{const o=i0.tap(s);o!==null&&o!==I.transport.bpm&&Fi(o)}}],{type:"group",id:"transport-more",title:Na()?"Swing & sync":"Swing",summary:Yn([["Swing",_s(A.liveSwing)],...Na()?[["Sync",H.isLeader?"leader":"follower"]]:[]]),controls:[{type:"slider",id:"swing",label:a?"Swing (leader)":"Swing",min:.5,max:.75,step:.01,value:A.liveSwing,valueText:_s(A.liveSwing),disabled:a,modulated:a&&A.followSwing!=null,onChange:s=>{if(!wn){if(Le()){if(!H.swingSettable())return;A.adoptSwing(s)&&z(),Ni(s,!1),C();return}A.setSwing(s),Wt(!1),z(),C()}},onCommit:()=>{Le()&&H.swingSettable()?Ni(A.liveSwing,!0):Wt(!0)}},...H.isLeader||B?[]:[{type:"note",id:"swing-note",text:s0()}],...Na()?[{type:"readout",id:"role",label:"Sync",value:H.isLeader?"leader":"follower"}]:[]]},{type:"group",id:ki,title:"Presets",summary:Qg(A.bank.slots.map(s=>s!=null),A.bank.active??null,Oa),onToggle:s=>{s&&$s()},controls:[{type:"note",id:"preset-now",text:""},{type:"slotRow",id:"slots",morph:A.morphSeconds,morphText:Zg(A.morphSeconds),slots:Oa.map((s,o)=>({label:s,filled:A.bank.slots[o]!=null,active:A.bank.active===o,edited:A.edited===o,queued:W.queued===o,pulse:W.queued===o&&e&&On%4<2})),onMorph:s=>{A.morphSeconds=s,C()},onSlot:(s,o)=>{yt(s,o)}},{type:"note",id:"preset-lib",text:""}]}]}}const wr="triki.share.by";let lt=null,vr=!1;function $s(){const e=$t.el,t=e.querySelector(`[data-nc-id="${ki}"]`);if(!lt){if(vr||t?.dataset.ncOpen!=="true")return;vr=!0,Cr(async()=>{const{createPetraPresets:n}=await import("./preset-library-mount-17-hRm9T.js");return{createPetraPresets:n}},__vite__mapDeps([0,1])).then(({createPetraPresets:n})=>{xd(),lt=n({doc:()=>A.doc,load:(a,s)=>{A.loadGroove(a),z(),C(),te.show(we,`${s.name} loaded`)},loadFile:(a,s,o)=>As(a,s,`Loaded ${o}`),slots:()=>A.bank.slots,putSlot:(a,s)=>{A.putSlot(a,s),z(),C()},by:()=>{try{return(localStorage.getItem(wr)??"").slice(0,40)}catch{return""}},setBy:a=>{try{localStorage.setItem(wr,a.trim().slice(0,40))}catch{}}}),$s()});return}Bt(e,"preset-now",lt.now.el),Bt(e,"preset-lib",lt.lib.el),lt.max.sync(e.querySelector(`[data-nc-id="${ki}"]`)),lt.refresh()}function Na(){return!B&&H.peers.size>0}function pe(){const e=A.doc.tracks.length;return e===0?0:Math.min(A.selectedTrack,e-1)}let ct=[];function wt(){const e=A.doc.tracks,t=e[pe()]?.id,n=ct.filter(a=>e.some(s=>s.id===a));return t&&!n.includes(t)&&n.unshift(t),n}function o0(e,t=!1){const n=A.doc.tracks,a=n[e]?.id;if(!a)return;if(!t){ct=[],A.selectTrack(e);return}const s=wt();if(s.includes(a)&&s.length>1){if(ct=s.filter(o=>o!==a),n[pe()]?.id===a){const o=n.findIndex(r=>r.id===ct[ct.length-1]);o>=0&&A.selectTrack(o)}}else ct=s.includes(a)?s:[...s,a],A.selectTrack(e)}const xr={stroke:"M13 8H3M7 4 3 8l4 4"},kr={stroke:"M3 8h10M9 4l4 4-4 4"},$r=[{id:"shift",label:"Shift",moves:[{id:"shift-left",text:"Left",icon:xr},{id:"shift-right",text:"Right",icon:kr},{id:"shift-random",text:"Random",icon:{stroke:"M3 3h10v10H3zM6 6h0M8 8h0M10 10h0"}},{id:"reverse",text:"Reverse",icon:{stroke:"M2 5h11M10 2l3 3-3 3M14 11H3M6 8l-3 3 3 3"}}]},{id:"groove",label:"Groove",moves:[{id:"groove-left",text:"Left",icon:xr},{id:"groove-right",text:"Right",icon:kr}]},{id:"hits",label:"Hits",moves:[{id:"shuffle",text:"Shuffle",icon:{stroke:"M2 4.5h2.5l6 7H14M2 11.5h2.5l6-7H14M12 2.5l2 2-2 2M12 9.5l2 2-2 2"}},{id:"mutate",text:"Mutate",icon:{fill:"M8 1.5 9.3 6.7 14.5 8 9.3 9.3 8 14.5 6.7 9.3 1.5 8 6.7 6.7Z"}}]}];function r0(){const e=wt(),t=A.doc.tracks.filter(n=>e.includes(n.id));return{type:"moves",id:"moves",label:"Pattern moves",groups:$r.map(n=>({...n,moves:n.moves.map(a=>({...a,disabled:!jg(a.id,t)}))})),onMove:n=>{const a=$r.flatMap(l=>l.moves.map(d=>({...d,group:l.label}))).find(l=>l.id===n);if(!a)return;const s=wt(),o=A.doc.tracks.flatMap((l,d)=>s.includes(l.id)?[d]:[]);if(!A.moveTracks(o,a.id))return;z(),C();const r=o.length===1?A.doc.tracks[o[0]??0]?.name??"":`${o.length} tracks`;te.show(we,`${a.group} ${a.text.toLowerCase()}: ${r}`)}}}function Jc(){const e=A.doc.tracks[pe()];return{id:"pattern",title:"Pattern",lead:!0,summary:e?`${A.doc.tracks.length} tracks · ${e.name}`:`${A.doc.tracks.length} tracks`,sections:[{id:"grid",controls:[{type:"stepGrid",transport:{playing:bt==="stop",label:Oi(bt??"play"),...bt==="join"?{ariaLabel:Gr}:{},onToggle:()=>ea()},id:"grid",playhead:Z()?On:-1,selectedRow:e?.id,selectedRows:wt(),onSelectRow:(t,n)=>{o0(t,n),C()},onDice:t=>{const n=A.doc.tracks[t]?.name??"Lane";A.diceLane(t)&&(z(),C(),te.show(we,`New ${n} steps`))},onFill:t=>{Oc=t,z(),C()},onClear:()=>{A.clearSteps()&&(z(),C(),te.show(we,"Pattern cleared"))},onLength:(t,n)=>{A.edit(a=>{const s=a.tracks[t];s&&(s.length=Math.max(1,Math.min(s.steps.length,Math.round(n))))}),z(),C()},onMute:t=>{A.edit(n=>{const a=n.tracks[t];a&&(a.mute=!a.mute)}),z(),C()},onSolo:t=>{A.edit(n=>{const a=n.tracks[t];a&&(a.solo=!a.solo)}),z(),C()},onToggle:(t,n,a)=>{A.edit(s=>{const o=s.tracks[t]?.steps[n];o&&(a?(o.accent=!o.accent,o.accent&&(o.on=!0)):(o.on=!o.on,o.on||(o.accent=!1)))}),z(),C()},onLongPress:(t,n,a)=>{const s=A.doc.tracks[t],o=s?.steps[n];!s||!o||Xf({anchor:a,title:`${s.name} · step ${n+1}`,velocity:o.velocity,probability:o.probability??1,onChange:({velocity:r,probability:l})=>{A.edit(d=>{const c=d.tracks[t]?.steps[n];c&&(c.on=!0,c.velocity=r,c.probability=l>=1?void 0:l)}),z(),C()}})},onSet:(t,n,a,s)=>{A.edit(o=>{const r=o.tracks[t]?.steps[n];r&&(a==="accent"?(r.accent=s,s&&(r.on=!0)):(r.on=s,s||(r.accent=!1)))}),z(),C()},rows:A.doc.tracks.map((t,n)=>({id:t.id,label:t.name,lane:n%4+1,mute:t.mute,solo:t.solo,length:t.length,steps:t.steps.map(a=>({on:a.on,accent:a.accent,velocity:a.velocity,dim:(a.probability??1)<1}))}))},{type:"group",id:"moves-more",title:"Moves",summary:`Shift · Groove · Hits on ${wt().length>1?`${wt().length} lanes`:e?.name??"the lane"}`,controls:[r0()]}]},c0(),w0()]}}function l0(e,t=!1){if(!t&&Z())return;const n=()=>Y?.port.postMessage({type:"audition",voice:e,velocity:.8});if(B){F?.state==="running"&&n();return}At().then(async()=>{F&&F.state!=="running"&&await F.resume(),n()}).catch(()=>{})}function _e(e=!1){const t=A.doc.tracks[pe()];t&&l0(t.voice,e)}function c0(){const e=A.doc,t=e.tracks.some(a=>a.source!=="classic"),n=[{type:"note",id:"deep-kit",text:Yt().line}];if(t){const a=e.deep.character,s=(l,d,c)=>{const u=Md[l];return Xn({type:"slider",id:`deep-${l}`,label:d,min:u.min,max:u.max,step:u.step,value:a[l],valueText:c(a[l]),onChange:p=>{A.edit(f=>{f.deep.character[l]=p}),z(),C()},onCommit:()=>_e()},l==="lowCut"||l==="highCut"?"freq":"linear")},o=l=>l<=0?"off":ne(l),r=[s("sat","Saturation",o),s("lowCut","Low cut",l=>rn(l,20)),s("highCut","High cut",l=>rn(l,2e4))];n.push(s("room","Room",o),s("grit","Grit",o),s("hiss","Hiss",o),{type:"group",id:"deep-kit-more",title:"More",summary:Yn([["Saturation",o(a.sat)],["Low cut",rn(a.lowCut,20)],["High cut",rn(a.highCut,2e4)]]),controls:r})}return{id:"sound",title:"Sound",panel:!0,subject:Yt().label,controls:n}}const Zc=hs(B,"petra-rhythm.kits",qn("petra-rhythm.kits",ye));let ve=J?[]:(()=>{try{return yd(localStorage.getItem(Zc))}catch{return[]}})();function Bn(e){if(ve=e,!J)try{localStorage.setItem(Zc,Id(e))}catch{}}function d0(e){const t=e.deep.name;return t?ve.find(n=>Je(n.name,t))??null:null}function Yt(){const e=A.doc,t=jn(e),n=e.deep.name??null,a=d0(e),s=t.uniform===null,o=n?a?!kd(e,a):!1:$d(e),r=s?Ed(e,t):zs(t.uniform??"classic"),l=d=>`${d} ${d===1?"drum":"drums"}`;return{label:n??(s?"Mixed":Ye(t.uniform??"classic")),line:o?`Edited · ${r}`:r,mixed:s,kits:dt.map(d=>{const c=t.counts[d]??0,u=!n&&t.uniform===d;return{id:d,name:Ye(d),line:zs(d),...u?{mark:"current"}:s&&c?{mark:"used"}:{},...s&&c?{count:l(c)}:{}}}),saved:ve.map(d=>({id:d.name,name:d.name,line:Ad(d),...n&&Je(n,d.name)?{mark:"current"}:{}})),suggest:Sd(e)}}function ed(e){const n=Yt().mixed||!!A.doc.deep.name;n?A.undoableEdit(a=>Ds(a,e)):A.edit(a=>Ds(a,e)),z(),C(),_e(),n&&te.show(we,`Every drum now ${Ye(e)}`)}function u0(e){const{base:t}=jn(A.doc),n=dt.indexOf(t),a=dt[(n+e+dt.length)%dt.length];a&&ed(a)}function p0(e){const t=ve.find(a=>Je(a.name,e));if(!t)return;const n=Yt().mixed||!!A.doc.deep.name;n?A.undoableEdit(a=>Ps(a,t)):A.edit(a=>Ps(a,t)),z(),C(),_e(),n&&te.show(we,`Every drum now ${t.name}`)}function h0(e){const t=Pd(A.doc,e);return t.name?(Bn(Dd(ve,t)),A.edit(n=>{n.deep.name=t.name}),C(),Re.say(`Saved the kit ${t.name}`),!0):!1}function f0(e,t){const n=zd(ve,e,t),a=n.find((s,o)=>!Je(s.name,ve[o]?.name??""));return a?(Bn(n),A.doc.deep.name&&Je(A.doc.deep.name,e)&&A.edit(s=>{s.deep.name=a.name}),C(),!0):!1}function m0(e){const t=ve;Bn(Nd(ve,e)),C(),te.show(()=>{Bn(t),te.dismiss(),C()},`Deleted the kit ${e}`)}function g0(e){const t=pe(),n=A.doc.tracks[t]?.source;n===void 0||n===e||(A.edit(a=>{qd(a,t,e)}),z(),C(),_e())}const b0=["tune","decay","snap","sizzle","level"];function y0(e){if(!e)return[];const t=Lr(Tr(e.source)??"808",e.deepVersion).voices[e.voice],n=Td(t),a=Ld(t),s=c=>a&&c==="noise"?"Tone":ug[c],o=c=>{const u=Cd(t,c),p=e.deep[c];return Xn({type:"slider",id:`deep-${c}`,label:s(c),min:u.min,max:u.max,step:u.step,value:p,valueText:Xo(c,p),onChange:f=>{A.edit(m=>{const g=m.tracks[pe()];g&&(g.deep[c]=f)}),z(),C()},onCommit:()=>_e()},c==="decay"&&!a?"time":"linear")},r=c=>b0.includes(c)||a&&c==="noise",l=n.filter(r).map(o),d=n.filter(c=>!r(c));return[{type:"note",id:"deep-env",text:""},...l,{type:"group",id:"deep-more",title:"More",summary:Yn(d.map(c=>[s(c),Xo(c,e.deep[c])])),controls:d.map(o)}]}let za=null,Pa=null,ln=null;function td(){const e=Et.el;za??=xg({pick:ed,step:u0,pickSaved:p0,save:h0,rename:f0,remove:m0,taken:(o,r)=>ve.some(l=>Je(l.name,o)&&!(r&&Je(l.name,r)))}),Pa??=kg(g0,dt,Ye),ln??=vg(()=>_e(!0));const t=A.doc,n=jn(t);Bt(e,"deep-kit",za.el)&&za.set(Yt());const a=t.tracks[pe()];a&&Bt(e,"drum-source",Pa.el)&&Pa.set({drum:a.name,source:a.source,base:n.base,baseName:Ye(n.base)});const s=a?Tr(a.source):null;a&&s&&Bt(e,"deep-env",ln.el)?ln.set(Lr(s,a.deepVersion).voices[a.voice],a.deep,a.name):ln.el.remove(),Lc(e,t.tracks.map(o=>({id:o.id,tag:Ye(o.source),differs:o.source!==n.base})))}function w0(){const e=pe(),t=A.doc.tracks[e],n=["tune","decay","tone","snap","drive","level"],{base:a}=jn(A.doc),s=t&&t.source!==a;return{id:"parameters",title:"Params",panel:!0,subject:t?s?`${t.name} · ${Ye(t.source)}`:t.name:"",lane:e%4+1,controls:[{type:"note",id:"drum-source",text:""},...t&&t.source!=="classic"?y0(t):E0(n,t),...x0(t)]}}function v0(e){return Math.abs(e)<.005?"C":`${e<0?"L":"R"}${Math.round(Math.abs(e)*100)}`}function x0(e){if(!e)return[];const t=(s,o)=>{A.edit(r=>{const l=r.tracks[pe()];l&&(l[s]=Math.round(o*100)/100)}),z(),C()},n=e.pan??0,a=[{type:"slider",id:"drum-pan",label:"Pan",min:-1,max:1,step:.01,value:n,valueText:v0(n),onChange:s=>t("pan",s),onCommit:()=>_e()}];if(e.voice==="ride"||e.voice==="crash"){const s=e.width??0;a.push({type:"slider",id:"drum-width",label:"Width",min:0,max:1,step:.01,value:s,valueText:ne(s),onChange:o=>t("width",o),onCommit:()=>_e()})}return a}const k0={tune:"freq",decay:"time",tone:"linear",snap:"linear",drive:"linear",level:"linear"},$0=e=>e.curve==="log"?"freq":/_ms$/.test(e.key)||e.key==="predelay"?"time":"linear";function E0(e,t){const n=e.map(o=>{const r=qu(t?.voice,o);return Xn({type:"slider",id:Du(t?.voice)?`${t?.voice}-${o}`:o,label:r.label,valueText:r.text(t?.params[o]??0),min:r.min,max:r.max,step:r.step,value:t?.params[o]??0,onChange:l=>{A.edit(d=>{const c=d.tracks[pe()];c&&(c.params[o]=l)}),z(),C()}},k0[o])}),a=n.slice(2,5),s=a.map(o=>o.label.toLowerCase());return[...n.slice(0,2),{type:"group",id:"params-more",title:`${s[0]}, ${s[1]} & ${s[2]}`.replace(/^./,o=>o.toUpperCase()),summary:Yn(a.map(o=>[o.label,o.valueText??""])),controls:a},...n.slice(5)]}function zi(e,t){A.edit(n=>{const a=Ze(n.fx);t(a[e]),n.fx.hacks=a}),z(),C()}function S0(e,t){const n=Ze(A.doc.fx)[e].dials[t.key]??t.default,a=`hack-${e}-${t.key}`,s=o=>zi(e,r=>{r.dials[t.key]=o});return t.options?{type:"select",id:a,label:t.label,value:String(n),options:t.options.map(o=>({value:String(o.value),label:o.label})),onChange:o=>s(Number(o))}:Xn({type:"slider",id:a,label:t.label,min:t.min,max:t.max,step:t.step??1,value:n,valueText:fc(t,n,A.doc.bpm),onChange:s},$0(t))}const Da=(e,t)=>(ae(e)?.dials??[]).filter(n=>!n.key.startsWith("mod_")&&n.more===!0===t).map(n=>S0(e,n));function A0(e){return e>=1e3?`${(e/1e3).toFixed(e>=1e4?0:1)} kHz`:`${Math.round(e)} Hz`}let nd=null;function Es(){const e=A.doc.fx,t=Ze(e),n=e.mode==="lp"&&e.cutoff>=.999,a=Ou(e);nd={mode:e.mode,...a};const s=r=>{A.edit(r),z(),C()},o=[t.filter&&!n?"Filter":"",t.drive.on?"Drive":"",t.compressor.on?"Comp":""].filter(Boolean);return{id:"filter",title:"Hacks",summary:o.length?o.join(" · "):"All off",controls:[{type:"fx",id:"hack-filter",title:"Filter",depth:1,on:t.filter,onToggle:r=>s(l=>{l.fx.hacks={...Ze(l.fx),filter:r}}),controls:[{type:"select",id:"mode",label:"Mode",value:e.mode,options:[{value:"lp",label:"Low pass"},{value:"hp",label:"High pass"},{value:"bp",label:"Band pass"}],onChange:r=>s(l=>{(r==="lp"||r==="hp"||r==="bp")&&(l.fx.mode=r)})},{type:"canvas",id:"curve",label:"Curve",paint:"filter",mode:e.mode,cutoff:e.cutoff,resonance:e.mode==="lp"?0:e.resonance,...a},{type:"slider",id:"cutoff",label:"Cutoff",min:0,max:1,step:.01,value:e.cutoff,valueText:n?"open":A0(a.hz),onChange:r=>s(l=>{l.fx.cutoff=r})},...e.mode==="lp"?[]:[{type:"slider",id:"resonance",label:"Resonance",min:0,max:1,step:.01,value:e.resonance,valueText:ne(e.resonance),onChange:r=>s(l=>{l.fx.resonance=r})}]]},{type:"group",id:"hacks-more",title:"Drive & Compressor",summary:`Drive ${t.drive.on?"on":"off"} · Compressor ${t.compressor.on?"on":"off"}`,controls:[{type:"fx",id:"hack-drive",title:"Drive",depth:2,on:t.drive.on,onToggle:r=>zi("drive",l=>{l.on=r}),controls:Da("drive",!1),more:Da("drive",!0)},{type:"fx",id:"hack-compressor",title:"Compressor",depth:3,on:t.compressor.on,onToggle:r=>zi("compressor",l=>{l.on=r}),controls:Da("compressor",!1)},{type:"canvas",id:"meter",label:"Meter",paint:"meter",level:Ai}]}]}}await uc();const $t=is(Qc());Kn($t.el);const M0=zg($t.el,{mode:()=>_c(),onPress:()=>ea()});await ss();const Et=is({id:"pattern",title:"Pattern",lead:!0}),St=Ng(is({id:"filter",title:Es().title}),()=>nd),ad={build:()=>{Et.update(Jc()),Kn(Et.el),td()}},id={build:()=>{St.update(Es()),Kn(St.el),Ss()}};let Hn=null;function C(){A.takeSurpriseEdit()&&te.dismiss(),$t.update(Qc()),M0.sync(),$s(),Hn?.ready(ad)&&(Et.update(Jc()),td()),Hn?.ready(id)&&(St.update(Es()),Ss());for(const e of[$t,Et,St])Kn(e.el);Ub.follow(),Jn?.schedule()}window.addEventListener("pagehide",()=>Jn?.flush());const T0={m:null,open(){const e=le?.meter("compressor-1")??null;return e?(this.m=e,e.open()):!1},close(){this.m?.close(),this.m=null},read(){return this.m?.read()??null}};function Ss(){const e=St.el.querySelector('[data-nc-id="hack-compressor"]');if(!e)return;const t=Oh(e,{source:T0,color:i("instrument-petra"),threshold:()=>Ze(A.doc.fx).compressor.dials.threshold_db??null,on:()=>Ze(A.doc.fx).compressor.on});t&&(t.dataset.petraHelp="comp-gauge")}function As(e,t,n){W.cancel(),A.replace(e,t),z(),C(),Jn?.schedule(),te.show(we,n)}dg(Gb,{create:()=>As(Fd(),Mr(),"New pattern"),panic:()=>Y?.port.postMessage({type:"panic"})});B?.providePreset?.(wd(()=>({doc:A.doc,bank:A.bank}),(e,t)=>{As(e,t,"Loaded the Scene's pattern"),Jn?.flush()}));let Er=I.transport.running;I.onChange(()=>{if(ce=qb({sittingOut:ce,running:Er},I.transport.running,!!B,()=>Db("petra-rhythm",ye)),Er=I.transport.running,A.playing=Z(),!A.playing&&W.pending){const e=W.drop();e&&Xc(e.slot)}A.doc.bpm=I.transport.bpm,z(),C(),nt()});Vt()?.member?.(In("petra-rhythm",ye),()=>I.transport.running&&!ce);Vt()?.onAll(()=>{ce&&(ce=!1,I.transport.isPlayingAt(V())&&(Se=Math.ceil(I.transport.beatAt(V())/4-1e-9)*4),A.playing=Z(),pt="",z(),C())});const Pi=B?.notesOut?gb(e=>B.notesOut?.(e)===!0):null;Pi&&setInterval(()=>{const e=I.transport,t=Y&&e.running?e.beatAt(V()):null;e.running||(Rn=Number.NEGATIVE_INFINITY),Pi.tick({beat:t,tracks:_n(),swing:A.liveSwing,entry:Rn})},50);const Xt=B?.hitsOut?xb(e=>B.hitsOut?.(e)===!0):null;Xt&&setInterval(()=>{const e=I.transport;Xt.tick({beat:Y&&e.running?e.beatAt(V()):null,bpm:e.bpm,tracks:_n(),swing:A.liveSwing,entry:Rn})},50);const sd=yb(e=>{e.type==="layer"&&Xt?.extra(e.hits),Y?Y.port.postMessage(e):At().then(()=>Y?.port.postMessage(e))});B?.notesIn?.(e=>sd.message(e),{takes:"layer"});let Ms=performance.timeOrigin;try{window.parent!==window&&(Ms=window.parent.performance.timeOrigin)}catch{}const Di=B?.notesOut?$b(e=>B.notesOut?.(e)===!0,{beatAt:e=>I.transport.running?I.transport.beatAt(e):null,latency:()=>{const e=F?.outputLatency||F?.baseLatency||0;return Number.isFinite(e)?e:0},origin:Ms}):null,vn=[],L0=700;function C0(e,t){const n=A.doc.tracks.findIndex(o=>o.voice===e);if(n<0)return;const a=document.querySelectorAll("[data-nc-row] > .nc-name")[n];if(!a)return;a.querySelector(".petra-midi-vel")?.remove();const s=document.createElement("span");s.className="petra-midi-vel",s.setAttribute("aria-hidden","true"),s.title=`vel ${Math.round(t*127)}`,s.dataset.velocity=String(Math.round(t*127)),getComputedStyle(a).position==="static"&&(a.style.position="relative"),s.style.position="absolute",s.style.left="0",s.style.bottom="0",s.style.height=i("focus-width"),s.style.width=`${Math.round(Math.max(.05,t)*100)}%`,s.style.background=i("instrument-petra"),s.style.pointerEvents="none",a.append(s),window.setTimeout(()=>s.remove(),L0)}B?.midiIn?.(e=>{if(!(!e||typeof e!="object"))try{if(e.kind==="release-all"){Di?.releaseAll(performance.now()+performance.timeOrigin-Ms);return}if(e.kind!=="pad")return;const t=Pc(e.pad);if(!t)return;const n=Math.min(1,Math.max(.01,typeof e.velocity=="number"&&Number.isFinite(e.velocity)?e.velocity:.8)),a=typeof e.at=="number"&&Number.isFinite(e.at)?e.at:performance.now();if(vn.push({pad:e.pad,voice:t,velocity:n,on:e.on===!0}),vn.length>64&&vn.splice(0,32),Di?.pad(e.pad,e.on===!0,n,a),e.on!==!0)return;if(Y&&F?.state==="running"){Y.port.postMessage({type:"audition",voice:t,velocity:n});const s=I.transport;s.running&&Xt?.extra([{beat:s.beatAt(V()),voice:t,velocity:n}])}C0(t,n)}catch{}},{keys:!1,pads:!0});window.__lupa={out:Pi?.stats??null,layer:sd.stats,hits:Xt?.stats??null};window.__NC_MIDI__={read:()=>({hits:vn.slice(),out:Di?.stats??null})};H.onSwing(e=>{Le()&&A.adoptSwing(e)&&z(),C()});H.onSnapshot(e=>{if(e.op!=="recall")return;const t=H.peers.get(e.from)?.app;if(!Wu(fs,t,Bb)){window.__ignoredRecalls?.push({slot:e.slot,app:t??null});return}window.__recalls?.push({slot:e.slot,atBeat:e.atBeat??null,shared:V()});const n=e.glide?.seconds??0;if(Z()&&Uc(e.slot,n,e.atBeat)){C();return}W.cancel(),ks(e.slot,n),z(),C()});H.onRole(()=>{xs(),C(),nt()});H.onPeers(()=>{C(),nt()});J&&(window.__rhythm={setKick:e=>{A.edit(t=>{const n=t.tracks.find(a=>a.voice==="kick");n&&n.steps.forEach((a,s)=>{a.on=e.includes(s)})}),z(),C()},store:e=>yt(e,"store"),file:()=>vd(A.doc,A.bank),tap:e=>yt(e,"recall"),tempo:e=>Fi(e),beat:()=>I.transport.beatAt(V()),timeAt:e=>I.transport.timeAt(e),slots:()=>({active:A.bank.active??null,queued:W.queued}),swing:()=>{const e=A.bank.active;return{live:A.liveSwing,doc:A.doc.swing,slot:e==null?null:A.bank.slots[e]?.swing??null,leader:H.isLeader}},setSwing:e=>{A.setSwing(e),Wt(!0),z(),C()},lateEnter:()=>{Ci=!0},audio:async()=>(await At(),await F?.resume(),F?.state??"none")});await ss();await H.start();document.addEventListener("keydown",a0);um(gs,[$t,Et,St],"adjacent");await ss();C();Hn=hm([ad,id]);nt();Hn.done.then(()=>{ys.preload(),B&&At().then(()=>{Ob(gr),!(!Z()||F?.state!=="running")&&(Ib(I.transport.beatAt(V()))||vs())}).catch(gr),document.documentElement.dataset.rhythmReady=""});setInterval(()=>{const e=Z();if(e!==A.playing&&(A.playing=e,C()),Mi(),z(),!J||!F)return;const t=Yg(F);t&&window.__stamps?.push(t)},250);
