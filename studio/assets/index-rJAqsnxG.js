(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const i of o.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&a(i)}).observe(document,{childList:!0,subtree:!0});function n(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function a(r){if(r.ep)return;r.ep=!0;const o=n(r);fetch(r.href,o)}})();const Tn=1e-9;function pb(e,t,n,a=120){return Number.isFinite(e)?Math.min(n,Math.max(t,e)):Math.min(n,Math.max(t,a))}class ml{minBpm;maxBpm;maxPoints;segs;constructor(t={}){this.minBpm=t.minBpm??1,this.maxBpm=t.maxBpm??999,this.maxPoints=Math.max(2,t.maxPoints??4096);const n=t.anchor??{beat:0,time:0};this.segs=[{beat:n.beat,time:n.time,bpm:this.clamp(t.bpm??120)}]}get anchor(){return{beat:this.segs[0].beat,time:this.segs[0].time}}get points(){return this.segs.map(t=>({beat:t.beat,bpm:t.bpm}))}get bpm(){return this.segs[this.segs.length-1].bpm}clamp(t){return pb(t,this.minBpm,this.maxBpm,this.segs?.[this.segs.length-1]?.bpm??120)}reset(t,n){const a=n.filter(i=>Number.isFinite(i.beat)&&Number.isFinite(i.bpm)).slice().sort((i,l)=>i.beat-l.beat);let r=a.length?a[0].bpm:this.bpm;for(const i of a)i.beat<=t.beat+Tn&&(r=i.bpm);const o=[{beat:t.beat,time:t.time,bpm:this.clamp(r)}];for(const i of a){if(i.beat<=t.beat+Tn)continue;const l=this.clamp(i.bpm);l!==o[o.length-1].bpm&&o.push({beat:i.beat,time:0,bpm:l})}this.segs=o,this.recompute(1)}restart(t,n=this.bpm){this.segs=[{beat:t.beat,time:t.time,bpm:this.clamp(n)}]}setTempoAt(t,n){if(t=this.clamp(t),!Number.isFinite(n)||n<=this.segs[0].beat+Tn){this.segs=[{...this.segs[0],bpm:t}];return}for(;this.segs.length>1&&this.segs[this.segs.length-1].beat>=n-Tn;)this.segs.pop();this.segs[this.segs.length-1].bpm!==t&&(this.segs.push({beat:n,time:0,bpm:t}),this.recompute(this.segs.length-1),this.segs.length>this.maxPoints&&this.prune(this.segs[this.segs.length-this.maxPoints].beat))}rampTempo(t,n,a,r=.25){const o=this.bpmAt(n);if(!(a>0)||!(r>0)){this.setTempoAt(t,n);return}const i=Math.max(1,Math.round(a/r));this.setTempoAt(o,n);for(let l=1;l<=i;l++)this.setTempoAt(o+(t-o)*l/i,n+a*(l-1)/i)}prune(t){let n=0;for(let a=1;a<this.segs.length;a++)this.segs[a].beat<=t&&(n=a);n>0&&(this.segs=this.segs.slice(n))}bpmAt(t){return this.segAtBeat(t).bpm}timeAt(t){const n=this.segAtBeat(t);return n.time+(t-n.beat)*60/n.bpm}beatAt(t){const n=this.segAtTime(t);return n.beat+(t-n.time)*n.bpm/60}clone(){const t=new ml({minBpm:this.minBpm,maxBpm:this.maxBpm,maxPoints:this.maxPoints});return t.segs=this.segs.map(n=>({...n})),t}shift(t){this.segs[0].time+=t,this.recompute(1)}recompute(t){for(let n=Math.max(1,t);n<this.segs.length;n++){const a=this.segs[n-1];this.segs[n].time=a.time+(this.segs[n].beat-a.beat)*60/a.bpm}}segAtBeat(t){const n=this.segs;for(let a=n.length-1;a>0;a--)if(n[a].beat<=t+Tn)return n[a];return n[0]}segAtTime(t){const n=this.segs;for(let a=n.length-1;a>0;a--)if(n[a].time<=t+Tn)return n[a];return n[0]}}const fb=Object.freeze({beatsPerBar:4,beatUnit:4}),zn=1e-9;function hb(e){return Math.floor(e+zn)}function Vp(e,t,n=!1){if(!(t>0))return e;const r=Math.ceil(e/t-zn)*t;return n&&r<=e+zn?r+t:r}class mb{tempo;meter;startTime=null;stopTime=null;stoppedBeat=0;constructor(t={}){this.tempo=new ml({bpm:t.bpm,minBpm:t.minBpm,maxBpm:t.maxBpm}),this.meter={...t.meter??fb}}get bpm(){return this.tempo.bpm}get running(){return this.startTime!==null&&this.stopTime===null}isPlayingAt(t){return this.startTime!==null&&t>=this.startTime-zn&&(this.stopTime===null||t<this.stopTime-zn)}start(t){const n=t.beat??0;this.tempo.restart({beat:n,time:t.at},t.bpm??this.tempo.bpm),this.startTime=t.at,this.stopTime=null,this.stoppedBeat=n}stop(t){if(this.startTime===null)return;const n=Math.max(t.at,this.startTime);this.stoppedBeat=this.tempo.beatAt(n),this.stopTime=n}reset(t=0){this.startTime=null,this.stopTime=null,this.stoppedBeat=t}setTempo(t,n){if(!this.running||n===void 0){const a=this.tempo.anchor;return this.tempo.setTempoAt(t,a.beat),a.beat}return this.tempo.setTempoAt(t,n),n}beatAt(t){return this.startTime===null?this.stoppedBeat:this.stopTime!==null&&t>=this.stopTime-zn?this.stoppedBeat:this.tempo.beatAt(t)}timeAt(t){return this.tempo.timeAt(t)}position(t){const n=Math.max(1,this.meter.beatsPerBar),a=hb(t/n),r=Math.max(0,t-a*n);return{beat:t,bar:a,beatInBar:r,barPhase:r/n}}nextBar(t,n=!1){return Vp(t,Math.max(1,this.meter.beatsPerBar),n)}get anchor(){return this.tempo.anchor}get tempoPoints(){return this.tempo.points}}const Hp="nc-clock/snapshot",Up=1;function gb(e,t="local"){return{format:Hp,version:Up,timebase:t,anchor:e.tempo.anchor,tempo:e.tempo.points,meter:{...e.meter},playing:e.running,startTime:e.startTime,stopTime:e.stopTime,stoppedBeat:e.stoppedBeat}}function bb(e,t){const n=yb(t);e.tempo.reset(n.anchor,n.tempo),e.meter={...n.meter},e.startTime=n.startTime,e.stopTime=n.stopTime,e.stoppedBeat=n.stoppedBeat}const Mt=e=>typeof e=="number"&&Number.isFinite(e),Hc=e=>e===null||Mt(e);function yb(e){const t=e,n=a=>{throw new TypeError(`Invalid nc-clock snapshot: ${a}`)};return(!t||typeof t!="object")&&n("not an object"),t.format!==Hp&&n("format"),(!Mt(t.version)||Math.floor(t.version)!==Up)&&n(`unsupported version ${String(t.version)}`),(!t.anchor||!Mt(t.anchor.beat)||!Mt(t.anchor.time))&&n("anchor"),(!Array.isArray(t.tempo)||!t.tempo.length||!t.tempo.every(a=>a&&Mt(a.beat)&&Mt(a.bpm)&&a.bpm>0))&&n("tempo"),(!t.meter||!Mt(t.meter.beatsPerBar)||t.meter.beatsPerBar<1||!Mt(t.meter.beatUnit))&&n("meter"),(!Hc(t.startTime)||!Hc(t.stopTime)||!Mt(t.stoppedBeat))&&n("transport times"),t}class vb{transport;timebase;authority=null;listeners=new Set;constructor(t={}){this.transport=new mb(t),this.timebase=t.timebase??"local"}get external(){return this.authority!==null}setAuthority(t){this.authority=t}onChange(t){return this.listeners.add(t),()=>{this.listeners.delete(t)}}subscribe(t){const n=this.onChange(t);return t({kind:"snapshot",snapshot:this.toSnapshot(),replay:!0}),n}play(t){return this.authority?(this.authority.requestStart(t),!1):(this.commitStart(t.at,t.beat??0,t.bpm),!0)}stop(t){return this.authority?(this.authority.requestStop(t),!1):(this.commitStop(t.at,t.all??!1),!0)}setTempo(t){return this.authority?(this.authority.requestTempo(t),!1):(this.commitTempo(t.bpm,t.atBeat),!0)}setMeter(t){this.transport.meter={...t}}commitStart(t,n=0,a){this.transport.start({at:t,beat:n,bpm:a}),this.emit({kind:"start",at:t,beat:n})}commitStop(t,n=!1){this.transport.stop({at:t}),this.emit({kind:"stop",at:t,all:n})}commitTempo(t,n){const a=this.transport.setTempo(t,n);this.emit({kind:"tempo",atBeat:a,bpm:this.transport.tempo.bpmAt(a)})}applySnapshot(t){bb(this.transport,t),this.emit({kind:"snapshot",snapshot:t})}toSnapshot(){return gb(this.transport,this.timebase)}emit(t){for(const n of[...this.listeners])n(t)}}const wb="nc-sync/1",kb=1,xb="nc-sync",$b="nc-sync-leader",Sb=0,Ir=.5,Nr=.75;function Gp(e){return typeof e=="number"&&Number.isFinite(e)&&e>=Ir&&e<=Nr?e:null}const ui=Object.freeze({tempoRange:[20,300],tempoRamps:!1,swing:!1,meter:!1,prefersLeader:!1,canLead:!0,sampleAccurate:!1}),ua=e=>typeof e=="number"&&Number.isFinite(e),ur=e=>typeof e=="string"&&e.length>0;function Ab(e){const t=e;if(!t||typeof t!="object"||typeof t.proto!="string"||!t.proto.startsWith("nc-sync/")||parseInt(t.proto.slice(8),10)!==kb||!ur(t.type)||!ur(t.from)||!ua(t.term)||!ua(t.seq)||!ua(t.sentAt))return null;switch(t.type){case"hello":return ur(t.app)&&typeof t.capabilities=="object"&&t.capabilities?t:null;case"bye":return t;case"heartbeat":return t;case"state":return t.clock&&typeof t.clock=="object"?t:null;case"transport":return t.action==="start"||t.action==="stop"?t:null;case"tempo":return ua(t.bpm)&&t.bpm>0?t:null;case"swing":return Gp(t.swing)!==null?t:null;case"snapshot":return(t.op==="recall"||t.op==="stopSequence"||t.op==="store")&&ua(t.slot)?t:null;case"ping":case"pong":return ur(t.id)?t:null;case"notes":return Array.isArray(t.notes)?t:null;default:return null}}function Eb(e,t,n,a,r){return{proto:wb,from:t,term:n,seq:a,sentAt:r,...e}}function Fe(){return(performance.timeOrigin+performance.now())/1e3}const pi=.003,Mb=3,fi=.002+1e-6,Tb=.01,Uc=500;class Lb{ctx;keep;intervalMs;latencyIntervalMs;timeOrigin;perfNow;offsets=[];settled=!1;lastReal=!1;timer=null;warmIntervalMs;warmTimer=null;lastLatencyRead=-1/0;latency=null;onSink=()=>{this.held=null,this.offsets.length=0,this.settled=!1,this.revertUntil=-1/0,this.clearPending(),this.waitSince=null,this.readLatency(!0),this.sample(),this.warm()};pausedCtx=null;pausedWall=0;onState=()=>{const t=this.ctx;if(t.state!=="running"){this.clearPending(),this.coolDown(),this.pausedCtx===null&&(this.pausedCtx=t.currentTime,this.pausedWall=this.perfNow());return}if(this.pausedCtx===null){this.warm();return}const n=t.currentTime-this.pausedCtx-(this.perfNow()-this.pausedWall)/1e3;this.pausedCtx=null,Math.abs(n)<=(this.stepThreshold>0?Tb:0)?this.warm():this.onSink()};waitSince=null;lastStampC=-1;lastStampP=-1;stampSince=0;stepThreshold;stepConfirmations;stepCheckMs;stepTimer=null;pendingStep=null;pendingCount=0;pendingBack=!1;stepConfirmMs;confirmTimer=null;pendingStamp=0;stepCount=0;revertCount=0;stepRevert;preStep=[];preStepBase=0;preStepCount=0;revertUntil=-1/0;scratch=[];stepListeners=new Set;holdWhile;held=null;userOffsetMs;constructor(t,n={}){this.ctx=t,this.keep=Math.max(1,n.samples??9),this.intervalMs=n.intervalMs??250,this.warmIntervalMs=Math.max(0,n.warmIntervalMs??5),this.latencyIntervalMs=n.latencyIntervalMs??5e3,this.userOffsetMs=n.userOffsetMs??0,this.timeOrigin=n.timeOrigin??performance.timeOrigin,this.perfNow=n.perfNow??(()=>performance.now()),this.stepThreshold=Math.max(0,n.stepThresholdMs??2)/1e3,this.stepConfirmations=Math.max(1,n.stepConfirmations??3),this.stepCheckMs=n.stepCheckMs??50,this.stepConfirmMs=Math.max(0,n.stepConfirmMs??10),this.stepRevert=Math.max(0,n.stepRevertMs??200)/1e3,this.holdWhile=n.hold??null}heldBase(){return!this.holdWhile||!this.holdWhile()?(this.held=null,null):(this.held===null&&this.settled&&this.offsets.length&&(this.held=this.median()),this.held)}get holding(){return this.heldBase()!==null}get reanchors(){return this.stepCount}get reverts(){return this.revertCount}onStep(t){return this.stepListeners.add(t),()=>{this.stepListeners.delete(t)}}checkStep(){if(this.stepThreshold===0||this.ctx.state!=="running"||!this.settled)return!1;const t=typeof this.ctx.getOutputTimestamp=="function"?this.ctx.getOutputTimestamp():null,n=t?.contextTime??0,a=t?.performanceTime??0;if(!(n>=pi&&a>0)||!Number.isFinite(n)||!Number.isFinite(a))return!1;const r=n-(this.timeOrigin+a)/1e3,o=this.median(),i=r-o,l=Math.abs(r-this.preStepBase),d=this.ctx.currentTime<=this.revertUntil&&l<=this.stepThreshold&&l<Math.abs(i);return!d&&Math.abs(i)<=this.stepThreshold?(this.clearPending(),!1):this.pendingStep!==null&&d===this.pendingBack&&(d||Math.abs(i-this.pendingStep)<this.stepThreshold/2)?n===this.pendingStamp?(this.followUp(),!1):(this.pendingStamp=n,++this.pendingCount<this.stepConfirmations?(this.followUp(),!1):(this.clearPending(),this.reanchor(r,o,d))):(this.pendingStep=i,this.pendingBack=d,this.pendingCount=1,this.pendingStamp=n,this.stepConfirmations===1?this.checkStep():(this.followUp(),!1))}reanchor(t,n,a){const r=this.heldBase()!==null,o=this.ctx.currentTime,i=o<=this.revertUntil;let l;if(a&&i){const d=this.offsets,u=this.preStep;d.length=0;for(let c=0;c<u.length;c++)d.push(u[c]);this.stepCount=this.preStepCount,this.revertCount++,this.revertUntil=-1/0,l={stepSeconds:this.preStepBase-n,confirmedAt:o,reanchors:this.stepCount,revert:!0}}else{if(Math.abs(t-n)<=this.stepThreshold)return!1;if(!i){const c=this.offsets,p=this.preStep;p.length=0;for(let f=0;f<c.length;f++)p.push(c[f]);this.preStepBase=n,this.preStepCount=this.stepCount,this.revertUntil=this.stepRevert>0?o+this.stepRevert:-1/0}const d=this.offsets,u=t-n;for(let c=0;c<d.length;c++)d[c]+=u;this.stepCount++,l={stepSeconds:t-n,confirmedAt:o,reanchors:this.stepCount,revert:!1}}if(!r)for(const d of[...this.stepListeners])d(l);return!0}median(){const t=this.offsets,n=this.scratch,a=t.length;n.length=a;for(let o=0;o<a;o++){const i=t[o];let l=o-1;for(;l>=0&&n[l]>i;)n[l+1]=n[l],l--;n[l+1]=i}const r=a>>1;return a%2?n[r]:(n[r-1]+n[r])/2}followUp(){!this.stepTimer||this.stepConfirmMs===0||this.confirmTimer||(this.confirmTimer=setTimeout(()=>{this.confirmTimer=null,this.checkStep()},this.stepConfirmMs))}clearPending(){this.pendingStep=null,this.pendingBack=!1,this.pendingCount=0,this.pendingStamp=0,this.confirmTimer&&clearTimeout(this.confirmTimer),this.confirmTimer=null}sharedNow(){return(this.timeOrigin+this.perfNow())/1e3}sample(){const t=this.ctx;if(t.state!=="running")return!1;this.heldBase(),this.readLatency(!1);let n=null,a=!1;const r=typeof t.getOutputTimestamp=="function"?t.getOutputTimestamp():null;if(r&&Number.isFinite(r.contextTime)&&Number.isFinite(r.performanceTime)&&r.contextTime>=pi&&r.performanceTime>0)if(this.waitSince=null,r.contextTime===this.lastStampC&&r.performanceTime===this.lastStampP&&this.offsets.length){if(this.ready||this.perfNow()-this.stampSince<Uc)return!0;t.currentTime>0&&(n=t.currentTime-(this.latency??0)-this.sharedNow()),a=!1}else this.lastStampC=r.contextTime,this.lastStampP=r.performanceTime,this.stampSince=this.perfNow(),n=r.contextTime-(this.timeOrigin+r.performanceTime)/1e3,a=!0;else if(!r||!(r.contextTime>=pi)&&!(r.contextTime>0&&!(r.performanceTime>0))){if(r){const o=this.perfNow();if(this.waitSince===null&&(this.waitSince=o),o-this.waitSince<Uc)return!1}t.currentTime>0&&(n=t.currentTime-(this.latency??0)-this.sharedNow())}return n===null||!Number.isFinite(n)?!1:(this.offsets.push(n),this.offsets.length>this.keep&&this.offsets.shift(),this.lastReal=a,this.settled||this.settle(),!0)}settle(){const t=this.offsets,n=t.length,a=Math.min(Mb,this.keep);if(n<a)return;if(!this.lastReal||n>=this.keep){this.settled=!0;return}let r=-1,o=0;for(let l=0;l<n;l++){let d=0;for(let u=0;u<n;u++)Math.abs(t[u]-t[l])<=fi&&d++;d>o&&(r=l,o=d)}if(o<a)return;const i=t[r];for(let l=n-1;l>=0;l--)Math.abs(t[l]-i)>fi&&t.splice(l,1);this.settled=!0}warm(){!this.timer||this.warmTimer||this.settled||this.warmIntervalMs===0||this.ctx.state!=="running"||(this.warmTimer=setInterval(()=>{this.settled||this.sample(),(this.settled||this.ctx.state!=="running")&&this.coolDown()},this.warmIntervalMs))}coolDown(){this.warmTimer&&clearInterval(this.warmTimer),this.warmTimer=null}get ready(){return this.settled}sampleIfNotReady(){return this.ready?!0:(this.sample(),this.ready)}settledNow(){if(this.ctx.state!=="running"||!this.sampleIfNotReady())return!1;const t=typeof this.ctx.getOutputTimestamp=="function"?this.ctx.getOutputTimestamp():null;if(!t||!t.contextTime||!t.performanceTime||!Number.isFinite(t.contextTime)||!Number.isFinite(t.performanceTime))return!0;const n=t.contextTime-(this.timeOrigin+t.performanceTime)/1e3;return Math.abs(n-this.estimate())<=fi}whenSettled(t=1500){if(this.settledNow())return null;const n=this.perfNow()+t;return new Promise(a=>{const r=()=>{this.settledNow()?a(!0):this.perfNow()>=n?a(!1):setTimeout(r,2)};setTimeout(r,2)})}get offset(){return this.offsets.length||this.sample(),(this.heldBase()??this.estimate())+this.userOffsetMs/1e3}estimate(){return this.offsets.length?this.median():this.ctx.currentTime-this.sharedNow()}toContextTime(t){return t+this.offset}toSharedTime(t){return t-this.offset}get outputLatencyMs(){return this.readLatency(!1),this.latency===null?null:this.latency*1e3}start(){this.timer||(this.sample(),this.timer=setInterval(()=>this.sample(),this.intervalMs),this.stepThreshold>0&&(this.stepTimer=setInterval(()=>this.checkStep(),this.stepCheckMs)),this.warm(),this.ctx.addEventListener?.("sinkchange",this.onSink),this.pausedCtx=null,this.ctx.state!=="running"&&this.onState(),this.ctx.addEventListener?.("statechange",this.onState))}stop(){this.timer&&clearInterval(this.timer),this.timer=null,this.coolDown(),this.stepTimer&&clearInterval(this.stepTimer),this.stepTimer=null,this.clearPending(),this.revertUntil=-1/0,this.pausedCtx=null,this.pausedWall=0,this.ctx.removeEventListener?.("sinkchange",this.onSink),this.ctx.removeEventListener?.("statechange",this.onState)}readLatency(t){const n=this.perfNow();if(!t&&n-this.lastLatencyRead<this.latencyIntervalMs)return;this.lastLatencyRead=n;const a=this.ctx.outputLatency,r=this.ctx.baseLatency;this.latency=Number.isFinite(a)&&a>0?a:Number.isFinite(r)&&r>0?r:null}}const Cb="let t=null;onmessage=e=>{clearInterval(t);t=null;if(e.data>0)t=setInterval(()=>postMessage(0),e.data)}";function Ib(){const e=globalThis;return typeof e.Worker=="function"&&typeof e.Blob=="function"&&typeof e.document=="object"&&typeof e.URL?.createObjectURL=="function"}function Kp(e,t={}){const n=t.intervalMs??20,a=t.now??(typeof performance<"u"?()=>performance.now():()=>Date.now());let r=null,o=null,i=null,l=-1/0,d=!1;const u=()=>{if(!d)return;const c=a();c-l<n/2||(l=c,e())};if(t.worker===!0||t.worker!==!1&&Ib())try{o=URL.createObjectURL(new Blob([Cb],{type:"text/javascript"})),r=new Worker(o),r.onmessage=u}catch{r=null,o&&URL.revokeObjectURL(o),o=null}return{get running(){return d},get kind(){return r?"worker+timer":"timer"},start(){d||(d=!0,i=setInterval(u,n),r?.postMessage(n))},stop(){d=!1,i&&clearInterval(i),i=null,r?.postMessage(0)},dispose(){this.stop(),r?.terminate(),r=null,o&&URL.revokeObjectURL(o),o=null}}}class Nb{id;term=0;peers=new Map;o;startWaits=0;caps;clock;channel=null;channelOption;locks;seq=0;lastSeq=new Map;leader=!1;joinedAt=0;heartbeat=null;grace=null;releaseLock=null;lockAbort=null;yielding=!1;stopAll=!1;roleListeners=new Set;peerListeners=new Set;snapshotListeners=new Set;messageListeners=new Set;swingListeners=new Set;appliedSwing=null;constructor(t){const n=globalThis;this.clock=t.clock,this.caps={...ui,...t.capabilities},t.setSwing&&(this.caps.swingRequests=!0),this.channelOption=t.channel??xb,this.locks=t.locks===void 0?n.navigator?.locks??null:t.locks,this.id=t.instanceId??n.crypto?.randomUUID?.()??`p-${Math.random().toString(36).slice(2)}`,this.o={app:t.app,version:t.version,clock:t.clock,now:t.now??(()=>(n.performance.timeOrigin+n.performance.now())/1e3),audio:t.audio??(()=>"none"),hidden:t.hidden??(()=>n.document?.visibilityState==="hidden"),outputLatencyMs:t.outputLatencyMs??(()=>null),swing:t.swing??(()=>null),setSwing:t.setSwing??null,heartbeatMs:t.heartbeatMs??1e3,peerTimeoutMs:t.peerTimeoutMs??3e3,hiddenPeerTimeoutMs:t.hiddenPeerTimeoutMs??65e3,startLeadSeconds:t.startLeadSeconds??.2,minLeadSeconds:t.minLeadSeconds??.1,joinGraceMs:t.joinGraceMs??300,startGate:t.startGate??(()=>null),gatedStartLeadSeconds:t.gatedStartLeadSeconds??.3}}get isLeader(){return this.leader}get capabilities(){return{...this.caps}}async start(){this.channel||(this.channel=typeof this.channelOption=="string"?new BroadcastChannel(this.channelOption):this.channelOption,this.channel.onmessage=t=>this.receive(t.data),this.joinedAt=this.o.now(),this.clock.setAuthority(this),this.send({type:"hello",app:this.o.app,version:this.o.version,capabilities:this.caps,audio:this.o.audio(),outputLatencyMs:this.o.outputLatencyMs(),joinedAt:this.joinedAt}),this.heartbeat=setInterval(()=>this.beat(),this.o.heartbeatMs),this.locks?this.elect():this.grace=setTimeout(()=>{this.grace=null,this.elect()},this.o.joinGraceMs))}stop(){this.channel&&(this.heartbeat&&clearInterval(this.heartbeat),this.heartbeat=null,this.grace&&clearTimeout(this.grace),this.grace=null,this.yielding=!0,this.lockAbort?.abort(),this.lockAbort=null,this.releaseLock?.(),this.releaseLock=null,this.setLeader(!1),this.send({type:"bye"}),this.channel.onmessage=null,typeof this.channelOption=="string"&&this.channel.close(),this.channel=null,this.clock.setAuthority(null),this.peers.clear(),this.lastSeq.clear())}onRole(t){return this.roleListeners.add(t),()=>this.roleListeners.delete(t)}onPeers(t){return this.peerListeners.add(t),()=>this.peerListeners.delete(t)}onSnapshot(t){return this.snapshotListeners.add(t),()=>this.snapshotListeners.delete(t)}onMessage(t){return this.messageListeners.add(t),()=>this.messageListeners.delete(t)}onSwing(t){return this.swingListeners.add(t),()=>this.swingListeners.delete(t)}get swing(){return this.appliedSwing}publishState(){return!this.leader||!this.channel?!1:(this.broadcastState(),!0)}swingSettable(){if(this.leader||!this.channel)return!0;for(const t of this.peers.values())if(t.leader)return t.capabilities.swingRequests===!0;return!1}requestSwing(t){if(!Number.isFinite(t))return;const n=Math.min(Nr,Math.max(Ir,t));if(this.leader){this.o.setSwing?.(n),this.channel&&this.broadcastState();return}this.send({type:"swing",swing:n})}sendSnapshot(t,n,a={}){this.send({type:"snapshot",op:t,slot:n,...a})}requestStart(t){this.gated(n=>this.startNow(t,n))||this.startNow(t)}startNow(t,n){if(!this.leader&&!this.knownLeader()&&this.becomeLeaderIfAlone(),this.leader){this.decideStart(n);return}this.send({type:"transport",action:"start",...t.beat!==void 0?{atBeat:t.beat}:{}})}gated(t){const n=++this.startWaits;if(this.clock.transport.running)return!1;let a=null;try{a=this.o.startGate()}catch{a=null}if(!a||typeof a.then!="function")return!1;const r=this.o.now(),o=()=>{n===this.startWaits&&t(r)};return a.then(o,o),!0}requestStop(t){if(this.startWaits++,!this.leader&&!this.knownLeader()&&this.becomeLeaderIfAlone(),this.leader){this.decideStop(t.all??!1);return}this.send({type:"transport",action:"stop",all:t.all??!1})}requestTempo(t){if(!this.leader&&!this.knownLeader()&&this.becomeLeaderIfAlone(),this.leader){this.decideTempo(t.bpm,t.atBeat,t.rampBeats);return}this.send({type:"tempo",bpm:t.bpm,...t.atBeat!==void 0?{atBeat:t.atBeat}:{},...t.rampBeats?{rampBeats:t.rampBeats}:{}})}decideStart(t){const n=this.clock.transport,a=this.o.now();if(n.isPlayingAt(a)&&n.stopTime===null){const r=n.nextBar(n.beatAt(a+this.o.minLeadSeconds));this.clock.commitStart(n.timeAt(r),0)}else{const r=a+this.o.startLeadSeconds;this.clock.commitStart(t===void 0?r:Math.max(t+this.o.gatedStartLeadSeconds,r),0)}this.broadcastState()}decideStop(t){this.stopAll=t,this.clock.commitStop(this.o.now()+this.o.minLeadSeconds,t),this.broadcastState(),this.stopAll=!1}decideTempo(t,n,a){const[r,o]=this.tempoRange();t=Math.min(o,Math.max(r,t));const i=this.clock.transport,l=this.o.now();if(!i.running){this.clock.commitTempo(t),this.broadcastState();return}const d=i.beatAt(l+this.o.minLeadSeconds),u=Math.max(n??Vp(d,1),d);a&&a>0?(i.tempo.rampTempo(t,u,a),this.clock.applySnapshot(this.clock.toSnapshot())):this.clock.commitTempo(t,u),this.broadcastState()}tempoRange(){let[t,n]=this.caps.tempoRange;for(const a of this.peers.values())t=Math.max(t,a.capabilities.tempoRange[0]),n=Math.min(n,a.capabilities.tempoRange[1]);return t<=n?[t,n]:this.caps.tempoRange}broadcastState(){if(!this.leader)return;const t=this.o.swing(),n=typeof t=="number"&&Number.isFinite(t)?Math.min(Nr,Math.max(Ir,t)):Sb;this.send({type:"state",clock:this.clock.toSnapshot(),swing:n,leaderApp:this.o.app,...this.stopAll?{stopAll:!0}:{}}),this.noteSwing(n)}noteSwing(t){const n=Gp(t);if(!(n===null||n===this.appliedSwing)){this.appliedSwing=n;for(const a of[...this.swingListeners])a(n)}}receive(t){const n=Ab(t);if(!n||n.from===this.id)return;const a=this.lastSeq.get(n.from);if(!(a!==void 0&&n.seq<=a)){switch(this.lastSeq.set(n.from,n.seq),n.term>this.term&&n.type!=="state"&&(this.term=Math.max(this.term,n.term)),n.type){case"hello":case"heartbeat":{const r=this.peers.has(n.from);this.peers.set(n.from,{id:n.from,app:n.app,capabilities:{...ui,...n.capabilities},audio:n.audio,hidden:n.type==="heartbeat"?n.hidden:!1,leader:n.type==="heartbeat"?n.leader:!1,joinedAt:n.joinedAt,lastSeen:this.o.now(),outputLatencyMs:n.outputLatencyMs}),r||this.emitPeers(),n.type==="hello"&&(this.leader&&this.broadcastState(),this.sendHeartbeat()),this.elect();break}case"bye":this.peers.delete(n.from),this.lastSeq.delete(n.from),this.emitPeers(),this.elect();break;case"state":{if(n.term<this.term)return;if(this.leader){if(n.term===this.term&&this.outranks(n.from)){this.broadcastState();return}this.setLeader(!1)}this.term=n.term;for(const o of this.peers.values())o.leader=o.id===n.from;const r=this.peers.get(n.from);r?r.lastSeen=this.o.now():(this.peers.set(n.from,{id:n.from,app:n.leaderApp,capabilities:{...ui},audio:"none",hidden:!1,leader:!0,joinedAt:n.sentAt,lastSeen:this.o.now(),outputLatencyMs:null}),this.emitPeers()),this.clock.applySnapshot(n.clock),this.noteSwing(n.swing),n.stopAll&&this.clock.commitStop(n.clock.stopTime??this.o.now(),!0);break}case"transport":this.leader&&(n.action==="start"?this.gated(r=>{this.leader&&this.decideStart(r)})||this.decideStart():(this.startWaits++,this.decideStop(n.all??!1)));break;case"tempo":this.leader&&this.decideTempo(n.bpm,n.atBeat,n.rampBeats);break;case"swing":this.leader&&this.o.setSwing&&(this.o.setSwing(Math.min(Nr,Math.max(Ir,n.swing))),this.broadcastState());break;case"snapshot":for(const r of[...this.snapshotListeners])r(n);break;case"ping":this.send({type:"pong",id:n.id,receivedAt:this.o.now()});break}for(const r of[...this.messageListeners])r(n)}}outranked(){if(!this.caps.canLead)return!0;for(const t of this.peers.values())if(t.capabilities.canLead&&t.capabilities.prefersLeader&&!this.caps.prefersLeader)return!0;return!1}elect(){if(!this.channel)return;const t=this.outranked();if(this.locks){if(t){if(this.yielding=!0,this.lockAbort?.abort(),this.lockAbort=null,this.releaseLock){const i=this.releaseLock;this.releaseLock=null,i()}return}if(this.yielding=!1,this.releaseLock||this.lockAbort)return;const o=new AbortController;this.lockAbort=o,this.locks.request($b,{signal:o.signal},()=>(this.lockAbort=null,!this.channel||this.yielding?Promise.resolve():new Promise(i=>{this.releaseLock=()=>{this.setLeader(!1),i()},this.setLeader(!0)}))).catch(()=>{}).finally(()=>{this.lockAbort===o&&(this.lockAbort=null),this.channel&&!this.releaseLock&&!this.lockAbort&&!this.yielding&&queueMicrotask(()=>this.elect())});return}if(this.grace)return;const n=(o,i,l)=>[o?0:1,i,l];let a=n(this.caps.prefersLeader,this.joinedAt,this.id),r=this.caps.canLead?this.id:null;for(const o of this.peers.values()){if(!o.capabilities.canLead)continue;const i=n(o.capabilities.prefersLeader,o.joinedAt,o.id);(r===null||i[0]<a[0]||i[0]===a[0]&&(i[1]<a[1]||i[1]===a[1]&&i[2]<a[2]))&&(a=i,r=o.id)}this.setLeader(r===this.id)}outranks(t){const n=this.peers.get(t);if(!n)return this.id<t;const a=[this.caps.prefersLeader?0:1,this.joinedAt],r=[n.capabilities.prefersLeader?0:1,n.joinedAt];return a[0]!==r[0]?a[0]<r[0]:a[1]!==r[1]?a[1]<r[1]:this.id<t}knownLeader(){return[...this.peers.values()].some(t=>t.leader)}becomeLeaderIfAlone(){!this.peers.size&&!this.locks&&this.caps.canLead&&this.setLeader(!0)}setLeader(t){if(t!==this.leader){this.leader=t,t&&(this.term+=1,this.broadcastState());for(const n of[...this.roleListeners])n(t?"leader":"follower");this.beat()}}beat(){if(!this.channel)return;const t=this.o.now();let n=!1;for(const a of[...this.peers.values()]){const r=(a.hidden?this.o.hiddenPeerTimeoutMs:this.o.peerTimeoutMs)/1e3;t-a.lastSeen>r&&(this.peers.delete(a.id),this.lastSeq.delete(a.id),n=!0)}n&&(this.emitPeers(),this.elect()),this.sendHeartbeat()}sendHeartbeat(){this.send({type:"heartbeat",app:this.o.app,leader:this.leader,audio:this.o.audio(),hidden:this.o.hidden(),outputLatencyMs:this.o.outputLatencyMs(),joinedAt:this.joinedAt,capabilities:this.caps})}emitPeers(){const t=[...this.peers.values()];for(const n of[...this.peerListeners])n(t)}send(t){this.channel&&this.channel.postMessage(Eb(t,this.id,this.term,++this.seq,this.o.now()))}}const Fb="modulepreload",Pb=function(e){return"/studio/"+e},Gc={},Db=function(t,n,a){let r=Promise.resolve();if(n&&n.length>0){let i=function(u){return Promise.all(u.map(c=>Promise.resolve(c).then(p=>({status:"fulfilled",value:p}),p=>({status:"rejected",reason:p}))))};document.getElementsByTagName("link");const l=document.querySelector("meta[property=csp-nonce]"),d=l?.nonce||l?.getAttribute("nonce");r=i(n.map(u=>{if(u=Pb(u),u in Gc)return;Gc[u]=!0;const c=u.endsWith(".css"),p=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${u}"]${p}`))return;const f=document.createElement("link");if(f.rel=c?"stylesheet":Fb,c||(f.as="script"),f.crossOrigin="",f.href=u,d&&f.setAttribute("nonce",d),document.head.appendChild(f),c)return new Promise((y,g)=>{f.addEventListener("load",y),f.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${u}`)))})}))}function o(i){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=i,window.dispatchEvent(l),!l.defaultPrevented)throw i}return r.then(i=>{for(const l of i||[])l.status==="rejected"&&o(l.reason);return t().catch(o)})};var Rb=[[.125,"1/32"],[.25,"1/16"],[.5,"1/8"],[.75,"1/8 dotted"],[1,"1/4"],[1.5,"1/4 dotted"],[2,"1/2"]],is=[.25,.5,.75,1,1.5,2],Ob=4.9,se={cutoff:{pow:[2e4,150/2e4],div:100,round:!0,zeroNull:!0},hpHz:{pow:[20,100],div:100,round:!0,zeroNull:!0},hpQ:{pow:[.7071,8/.7071],div:100,fixed:3},bpHz:{pow:[100,80],div:100,round:!0},bpQ:{pow:[.4,20],div:100,fixed:2},midHz:{pow:[200,25],div:100,round:!0},eqQ:{pow:[.3,20],div:100,fixed:2},ratio:{pow:[1,20],div:100,fixed:2},rate:{pow:[.05,200],div:100,fixed:3},driveTone:{exp2:[500,5],div:99,round:!0},delayTone:{exp2:[800,4],div:99,round:!0},hallTone:{exp2:[1500,3.7],div:100,round:!0},crunchRate:{pow:[4e3,44100/4e3],div:100,round:!0}},ut={fmt:"wet"},xe={fmt:"pct"},_t={fmt:"db"},pr={fmt:"signedPct"},pa={fmt:"num",suffix:" ms"},ae={div:100};function B(e,t,n,a,r,o,i,l){var d={key:e,label:t,min:n,max:a,default:r,step:1,k:o,unit:null,format:i};if(l)for(var u in l)d[u]=l[u];return d}function pt(e){return e.map(function(t){return{value:t[0],label:t[1]}})}var $a=[{type:"lowpass",label:"Low-pass filter",hidden:!0,dials:[B("cutoff","Cutoff",0,100,0,1,{fmt:"hz",law:se.cutoff,astrid:!0,zero:"open"})]},{type:"highpass",label:"High-pass filter",hidden:!0,dials:[B("cutoff","Cutoff",0,100,0,1,{fmt:"hz",law:se.hpHz,astrid:!0,zero:"off"}),B("q","Resonance",0,100,0,2,{fmt:"q",law:se.hpQ},{dsp:{law:se.hpQ}})]},{type:"bandpass",label:"Band-pass filter",hidden:!0,dials:[B("centre_hz","Centre",0,100,53,1,{fmt:"hz",law:se.bpHz,astrid:!0},{dsp:{law:se.bpHz}}),B("q","Q",0,100,0,2,{fmt:"q",law:se.bpQ},{dsp:{law:se.bpQ}}),B("mix","Mix",0,100,100,3,ut,{dsp:ae,unit:"%"})]},{type:"delay",label:"Delay",fixed:!0,tempoSynced:!0,dials:[B("delay_beats","Timing",.125,2,.75,1,{fmt:"tempoMs"},{step:null,unit:"beats",options:pt(Rb),overriddenBy:"beats_free",tempoSynced:!0}),B("feedback","Feedback",0,90,35,2,xe,{dsp:ae,unit:"%"}),B("mix","Wet/dry",0,100,0,3,ut,{dsp:ae,unit:"%",astridKey:"wet"}),B("tone","Tone",0,100,100,4,{fmt:"hz",law:se.delayTone,offAt:100},{dsp:{div:99},more:!0}),B("low_cut","Low cut",0,1e3,0,5,{fmt:"hz",zero:"off"},{unit:"Hz",curve:"log",more:!0}),B("mode","Mode",0,1,0,6,{fmt:"option"},{step:null,options:pt([[0,"Insert"],[1,"Send"]]),more:!0}),B("send","Send",0,100,100,7,xe,{dsp:ae,unit:"%",more:!0}),B("mod_send","Accent → send",-100,100,0,8,pr,{dsp:ae,unit:"%",more:!0}),B("beats_free","Free time",0,2,0,9,{fmt:"freeBeats"},{step:.001,exact:!0,minOn:.125,unit:"beats",tempoSynced:!0,more:!0}),B("pingpong","Ping-pong",0,1,0,10,{fmt:"option"},{step:null,options:pt([[0,"Off"],[1,"On"]]),more:!0}),B("offset","Offset",0,100,0,11,{fmt:"offsetMs"},{dsp:ae,unit:"%",tempoSynced:!0,more:!0}),B("width","Width",0,200,100,12,xe,{dsp:{div:100,add:-1},unit:"%",more:!0})]},{type:"plate",label:"Reverb",fixed:!0,dials:[B("predelay","Pre-delay",0,200,0,1,pa,{dsp:{div:1e3},unit:"ms"}),B("size","Size",0,100,50,2,{fmt:"fixed",div:100,add:.5,digits:2,suffix:"×"},{dsp:ae,unit:"%"}),B("decay","Decay",0,100,50,3,xe,{dsp:ae,unit:"%"}),B("damping","Damping",0,100,0,4,xe,{dsp:ae,unit:"%"}),B("mix","Mix",0,100,0,5,ut,{dsp:ae,unit:"%"})]},{type:"hall",label:"Hall",own:!0,dials:[B("size","Size",0,100,60,1,xe,{dsp:ae,unit:"%"}),B("decay","Decay",5,120,35,2,{fmt:"fixed",div:10,add:0,digits:1,suffix:" s"},{dsp:{div:10},unit:"s"}),B("predelay","Pre-delay",0,250,20,3,pa,{dsp:{div:1e3},unit:"ms"}),B("tone","Tone",0,100,60,4,{fmt:"hz",law:se.hallTone,astrid:!0},{dsp:{law:se.hallTone}}),B("mix","Mix",0,100,25,5,ut,{dsp:ae,unit:"%"}),B("low_cut","Low cut",0,1e3,120,6,{fmt:"hz",zero:"off"},{unit:"Hz",curve:"log",more:!0}),B("width","Width",0,100,100,7,xe,{dsp:ae,unit:"%",more:!0}),B("motion","Motion",0,100,30,8,xe,{dsp:ae,unit:"%",more:!0})]},{type:"ensemble",label:"Ensemble",own:!0,dials:[B("rate","Rate",0,100,35,1,{fmt:"rate",law:se.rate},{dsp:{law:se.rate}}),B("depth","Depth",0,100,60,2,xe,{dsp:ae,unit:"%"}),B("width","Width",0,100,80,3,xe,{dsp:ae,unit:"%"}),B("mix","Mix",0,100,50,4,ut,{dsp:ae,unit:"%"}),B("voices","Voices",3,6,3,5,{fmt:"option"},{step:null,options:pt([[3,"3"],[6,"6"]]),more:!0}),B("vibrato","Vibrato",0,100,20,6,xe,{dsp:ae,unit:"%",more:!0})]},{type:"gate",label:"Gate",own:!0,tempoSynced:!0,pattern:!0,dials:[B("rate","Rate",4,16,4,1,{fmt:"option"},{step:null,options:pt([[4,"1/4"],[8,"1/8"],[16,"1/16"],[12,"1/8T"]])}),B("swing","Swing",0,100,0,3,xe,{dsp:ae,unit:"%"}),B("depth","Depth",0,100,90,4,xe,{dsp:ae,unit:"%"}),B("mix","Mix",0,100,100,5,ut,{dsp:ae,unit:"%"}),B("steps","Steps",8,16,8,2,{fmt:"option"},{step:null,options:pt([[8,"8"],[16,"16"]]),more:!0}),B("mode","Mode",0,1,0,6,{fmt:"option"},{step:null,options:pt([[0,"Volume"],[1,"Filter"]]),more:!0}),B("smooth","Smooth",1,20,4,7,pa,{unit:"ms",more:!0}),B("spread","Spread",0,100,0,8,xe,{dsp:ae,unit:"%",more:!0}),B("res","Resonance",0,100,20,9,xe,{dsp:ae,unit:"%",more:!0})]},{type:"crunch",label:"Crunch",own:!0,note:"Rate with no filter, then Bits: the S950 / SP-1200 grit.",dials:[B("rate","Rate",0,100,78,1,{fmt:"khz",law:se.crunchRate},{step:.1,dsp:{law:se.crunchRate}}),B("bits","Bits",4,16,12,2,{fmt:"num",suffix:"-bit"},{unit:"bits"}),B("hold","Steps",0,1,0,3,{fmt:"option"},{step:null,options:pt([[0,"Hard"],[1,"Smooth"]]),more:!0})]},{type:"flanger",label:"Flanger",dials:[B("rate","Rate",0,100,26,1,{fmt:"rate",law:se.rate},{dsp:{law:se.rate}}),B("depth","Depth",0,100,70,2,xe,{dsp:ae,unit:"%"}),B("feedback","Feedback",-90,90,50,3,pr,{dsp:ae,unit:"%"}),B("mix","Mix",0,100,50,4,ut,{dsp:ae,unit:"%"})]},{type:"chorus",label:"Chorus",dials:[B("rate","Rate",0,100,52,1,{fmt:"rate",law:se.rate},{dsp:{law:se.rate}}),B("depth","Depth",0,100,50,2,xe,{dsp:ae,unit:"%"}),B("spread","Spread",0,100,70,3,xe,{dsp:ae,unit:"%"}),B("mix","Mix",0,100,40,4,ut,{dsp:ae,unit:"%"})]},{type:"phaser",label:"Phaser",dials:[B("rate","Rate",0,100,39,1,{fmt:"rate",law:se.rate},{dsp:{law:se.rate}}),B("depth","Depth",0,100,70,2,xe,{dsp:ae,unit:"%"}),B("stages","Stages",4,8,6,3,{fmt:"stages"},{step:null,options:pt([[4,"4"],[6,"6"],[8,"8"]])}),B("feedback","Feedback",0,90,30,4,xe,{dsp:ae,unit:"%"}),B("mix","Mix",0,100,50,5,ut,{dsp:ae,unit:"%"})]},{type:"eq",label:"EQ",note:"Drag a dot: up and down for gain, sideways for frequency, the wheel for Q.",fold:"Values",dials:[B("low_db","Low",-18,18,0,1,_t,{unit:"dB"}),B("mid_db","Mid",-18,18,0,2,_t,{unit:"dB"}),B("mid_hz","Mid at",0,100,50,3,{fmt:"hz",law:se.midHz,astrid:!0},{dsp:{law:se.midHz}}),B("mid_q","Mid Q",0,100,40,5,{fmt:"q",law:se.eqQ},{dsp:{law:se.eqQ}}),B("high_db","High",-18,18,0,4,_t,{unit:"dB"}),B("low_hz","Low at",30,600,150,6,{fmt:"hz",astrid:!0},{unit:"Hz",curve:"log",more:!0}),B("lm_db","Low-mid",-18,18,0,8,_t,{unit:"dB",more:!0}),B("lm_hz","Low-mid at",60,1500,400,9,{fmt:"hz",astrid:!0},{unit:"Hz",curve:"log",more:!0}),B("lm_q","Low-mid Q",0,100,40,10,{fmt:"q",law:se.eqQ},{dsp:{law:se.eqQ},more:!0}),B("hm_db","High-mid",-18,18,0,11,_t,{unit:"dB",more:!0}),B("hm_hz","High-mid at",800,12e3,3500,12,{fmt:"hz",astrid:!0},{unit:"Hz",curve:"log",more:!0}),B("hm_q","High-mid Q",0,100,40,13,{fmt:"q",law:se.eqQ},{dsp:{law:se.eqQ},more:!0}),B("high_hz","High at",2e3,16e3,6e3,7,{fmt:"hz",astrid:!0},{unit:"Hz",curve:"log",more:!0})]},{type:"drive",label:"Drive",fixed:!0,dials:[B("drive_db","Drive",0,24,0,1,{fmt:"db",zero:"clean"},{unit:"dB",stepWhen:[{key:"curve",value:1,step:.1}]}),B("output_db","Output",-12,12,0,2,_t,{unit:"dB"}),B("mix","Mix",0,100,100,3,ut,{dsp:ae,unit:"%"}),B("curve","Curve",0,1,0,4,{fmt:"option"},{step:null,options:pt([[0,"Smooth"],[1,"Acid"]]),more:!0}),B("tone","Tone",0,100,100,5,{fmt:"hz",law:se.driveTone,offAt:100},{dsp:{div:99},more:!0}),B("mod_drive","Accent → drive",-100,100,0,6,pr,{dsp:ae,unit:"%",more:!0}),B("mod_tone","Accent → tone",-100,100,0,7,pr,{dsp:ae,unit:"%",more:!0})]},{type:"compressor",label:"Compressor",dials:[B("threshold_db","Threshold",-60,0,0,1,_t,{unit:"dB"}),B("ratio","Ratio",0,100,0,2,{fmt:"ratio",law:se.ratio},{dsp:{law:se.ratio}}),B("attack_ms","Attack",1,100,10,3,pa,{unit:"ms"}),B("release_ms","Release",10,1e3,150,4,pa,{unit:"ms"}),B("makeup_db","Makeup",0,24,0,5,_t,{unit:"dB"})]},{type:"width",label:"Width",note:"A mono sound has no sides, so width leaves it as it is.",dials:[B("width","Width",0,200,100,1,xe,{dsp:ae,unit:"%"}),B("balance","Balance",-100,100,0,2,{fmt:"balance"},{dsp:ae})]}],zb=$a.map(function(e){return e.type}),Bb=$a.filter(function(e){return!e.hidden}).map(function(e){return e.type}),_b={reverb:"plate"},Gn={},Wp=[],Sa=[];function qb(e){Gn[e.type]||Wp.push(e.type),Gn[e.type]=e;for(var t=0;t<Sa.length;t++)try{Sa[t](e.type)}catch(n){typeof console<"u"&&console.error(n)}}function jb(){return Wp.map(function(e){return Gn[e]})}function Vb(e){return Sa.push(e),function(){var t=Sa.indexOf(e);t>=0&&Sa.splice(t,1)}}function Yp(e){return typeof e=="string"&&/^plugin:[a-z0-9]+(?:[.-][a-z0-9]+)*$/.test(e)&&e.length<=71}function gl(e){var t=_b[e]||e;return zb.indexOf(t)>=0||typeof t=="string"&&Gn[t]?t:null}function fe(e){for(var t=gl(e),n=0;n<$a.length;n++)if($a[n].type===t)return $a[n];return t&&Gn[t]?Gn[t]:null}function Hb(e,t){var n=fe(e);if(!n)return null;for(var a=0;a<n.dials.length;a++)if(n.dials[a].key===t)return n.dials[a];return null}function un(e,t){if(e.zeroNull&&t<=0)return null;var n=e.pow?e.pow[0]*Math.pow(e.pow[1],t/e.div):e.exp2[0]*Math.pow(2,e.exp2[1]*t/e.div);return e.fixed!==void 0?+n.toFixed(e.fixed):e.round?Math.round(n):n}function jr(e,t){var n=e.dsp;if(!n)return t;if(n.div)return n.add?t/n.div+n.add:t/n.div;var a=un(n.law,t);return a===null?0:a}function hi(e,t){return Math.min(Ob,e*60/(t>0?t:120))}var Kc=function(e){return e>0?"+":e<0?"−":""};function Wc(e){return e==null?"open":e>=1e3?(e/1e3).toFixed(e>=1e4?0:1)+" kHz":e+" Hz"}function zo(e,t,n){var a=e.format,r;switch(a.fmt){case"db":return t===0&&a.zero?a.zero:Kc(t)+Math.abs(t)+" dB";case"pct":return t+"%";case"wet":return t+"% wet";case"signedPct":return Kc(t)+Math.abs(t)+"%";case"num":return t+a.suffix;case"fixed":return(a.add+t/a.div).toFixed(a.digits)+a.suffix;case"hz":return a.offAt!==void 0&&t>=a.offAt?"off":a.law?(r=un(a.law,t),r===null?a.zero||"open":a.astrid?Wc(r):r+" Hz"):t===0&&a.zero?a.zero:a.astrid?Wc(t):t+" Hz";case"khz":return(un(a.law,t)/1e3).toFixed(1)+" kHz";case"q":return"Q "+un(a.law,t).toFixed(1);case"ratio":return un(a.law,t).toFixed(1)+":1";case"rate":return r=un(a.law,t),(r<1?r.toFixed(2):r<10?r.toFixed(1):r.toFixed(0))+" Hz";case"balance":return t===0?"centre":t<0?"L "+-t:"R "+t;case"stages":return t+" stages";case"option":for(var o=0;o<e.options.length;o++)if(e.options[o].value===t)return e.options[o].label;return String(t);case"tempoMs":return Math.round(hi(t,n)*1e3)+" ms";case"offsetMs":return t===0?"off":"right +"+Math.round(hi(.125*t/100,n)*1e3)+" ms";case"freeBeats":return t===0?"off":"free "+ +t.toFixed(3)+" beats · "+Math.round(hi(t,n)*1e3)+" ms"}return String(t)}var Ub=1,Bo=["drive","delay","plate"];function Gb(e){var t={};for(var n in e)n!=="format"&&(t[n]=e[n]);return t.format=function(a,r){return zo(e,a,r)},t}var Bn=Bo.map(function(e){var t=fe(e),n={type:e,label:t.label,dials:t.dials.map(Gb)};return t.tempoSynced&&(n.tempoSynced=!0),n}),Kb={reverb:"plate"};function Vr(e){var t=Kb[e]||e;return Bo.indexOf(t)>=0?t:null}function _o(e){for(var t=Vr(e),n=0;n<Bn.length;n++)if(Bn[n].type===t)return Bn[n];return null}function Xp(e,t){var n=_o(e);if(!n)return null;for(var a=0;a<n.dials.length;a++)if(n.dials[a].key===t)return n.dials[a];return null}function Kn(e,t){if(e.stepWhen&&t){for(var n=0;n<e.stepWhen.length;n++)if(t[e.stepWhen[n].key]===e.stepWhen[n].value)return e.stepWhen[n].step}return e.step}function Nt(e,t,n){if(typeof t!="number"||!isFinite(t))return e.default;if(e.options){for(var a=e.options[0].value,r=1;r<e.options.length;r++)Math.abs(e.options[r].value-t)<Math.abs(a-t)&&(a=e.options[r].value);return a}if(e.exact)return t>0?t<e.minOn?e.minOn:t>e.max?e.max:t:0;var o=n>0&&n<1?Math.round(1/n):1;return Math.max(e.min,Math.min(e.max,Math.round(t*o)/o))+0}function Wb(){return{v:Ub,chain:Bn.map(function(e){var t={};return e.dials.forEach(function(n){t[n.key]=n.default}),{id:e.type,type:e.type,bypass:!0,dials:t}})}}function Yb(e){return is.reduce(function(t,n){return Math.abs(n-e)<Math.abs(t-e)?n:t},is[0])}function mi(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function Xb(e){for(var t=Array.isArray(e)?e:mi(e)&&Array.isArray(e.chain)?e.chain:[],n=Array.isArray(e),a=Wb(),r={},o=[],i=0;i<t.length;i++){var l=t[i];if(mi(l)){var d=Vr(l.type);if(!d){typeof l.type=="string"&&o.push(l.type);continue}if(r[d]){o.push(d);continue}r[d]=!0;var u=a.chain[Bo.indexOf(d)],c=mi(l.dials)?l.dials:{};d==="delay"&&c.mix===void 0&&c.wet!==void 0&&(c=Object.assign({},c,{mix:c.wet})),u.bypass=n?l.bypass===!0:l.bypass!==!1,_o(d).dials.forEach(function(p){u.dials[p.key]=Nt(p,c[p.key])}),Jb(d,u.dials,c)}}return{state:a,dropped:o}}function Jb(e,t,n){for(var a=_o(e),r=0;r<a.dials.length;r++){var o=a.dials[r];o.stepWhen&&(t[o.key]=Nt(o,n&&typeof n[o.key]=="number"?n[o.key]:t[o.key],Kn(o,t)))}}function Hr(e){return Xb(e).state}function Qb(e){return JSON.parse(JSON.stringify(e))}var Zb=27,ss={drive:{bypass:0,drive_db:1,output_db:2,mix:3,curve:14,tone:15,mod_drive:16,mod_tone:17},delay:{bypass:4,delay_beats:5,feedback:6,mix:7,tone:18,low_cut:19,mode:20,send:21,mod_send:22,beats_free:23,pingpong:24,offset:25,width:26},plate:{bypass:8,predelay:9,size:10,decay:11,damping:12,mix:13}};function ls(e,t,n){if(t==="bypass")return n?0:1;var a=Xp(e,t)||ey(e,t);return a?jr(a,n):0}function ey(e,t){var n=fe(e);if(!n)return null;for(var a=0;a<n.dials.length;a++)if(n.dials[a].key===t)return n.dials[a];return null}var ty={};Bn.forEach(function(e){e.dials.forEach(function(t){ty[e.type+"."+t.key]=t.format})});function gi(e,t){var n=new Float64Array(Zb),a=Hr(e);return a.chain.forEach(function(r){var o=ss[r.type];n[o.bypass]=r.bypass?0:1,Object.keys(r.dials).forEach(function(i){n[o[i]]=ls(r.type,i,r.dials[i])})}),n}var ny="__ncFxLoop",ay=/^(?:return|typeof|instanceof|in|of|new|delete|void|throw|case|do|else|yield|await)$/,Yc=/[A-Za-z_$\u0080-\uffff]/,bi=/[A-Za-z0-9_$\u0080-\uffff]/;function ry(e){var t=[],n=0,a=e.length,r=[],o,i;function l(){var f=t.length?t[t.length-1]:null;return f?f.t==="name"?ay.test(f.v):f.t==="num"||f.t==="str"||f.t==="tpl"||f.t==="re"?!1:f.v!==")"&&f.v!=="]":!0}function d(){for(var f=n-1;n<a;){if(o=e[n],o==="\\"){n+=2;continue}if(o==="`"){n++,t.push({t:"tpl",v:"",s:f,e:n});return}if(o==="$"&&e[n+1]==="{"){n+=2,r.push("tpl"),t.push({t:"tpl",v:"",s:f,e:n});return}n++}t.push({t:"tpl",v:"",s:f,e:a})}for(;n<a;){if(o=e[n],o===" "||o==="	"||o===`
`||o==="\r"||o==="\f"||o==="\v"||o===" "||o==="\uFEFF"||o==="\u2028"||o==="\u2029"){n++;continue}if(o==="/"&&e[n+1]==="/"){for(;n<a&&e[n]!==`
`&&e[n]!=="\r";)n++;continue}if(o==="/"&&e[n+1]==="*"){var u=e.indexOf("*/",n+2);n=u<0?a:u+2;continue}if(i=n,o==='"'||o==="'"){for(n++;n<a&&e[n]!==o&&e[n]!==`
`;)n+=e[n]==="\\"?2:1;n++,t.push({t:"str",v:"",s:i,e:n});continue}if(o==="`"){n++,d();continue}if(o==="/"&&l()){n++;for(var c=!1;n<a;){if(o=e[n],o==="\\"){n+=2;continue}if(o===`
`)break;if(c)o==="]"&&(c=!1);else if(o==="[")c=!0;else if(o==="/"){n++;break}n++}for(;n<a&&bi.test(e[n]);)n++;t.push({t:"re",v:"",s:i,e:n});continue}if(Yc.test(o)||o==="\\"){for(n++;n<a&&(bi.test(e[n])||e[n]==="\\");)n++;t.push({t:"name",v:e.slice(i,n),s:i,e:n});continue}if(o==="#"&&n+1<a&&Yc.test(e[n+1])){for(n+=2;n<a&&bi.test(e[n]);)n++;t.push({t:"name",v:e.slice(i,n),s:i,e:n});continue}if(o>="0"&&o<="9"||o==="."&&e[n+1]>="0"&&e[n+1]<="9"){for(n++;n<a&&/[0-9A-Za-z_.]/.test(e[n]);)(e[n]==="e"||e[n]==="E")&&(e[n+1]==="+"||e[n+1]==="-")&&!/^0[xX]/.test(e.slice(i,n))&&n++,n++;t.push({t:"num",v:"",s:i,e:n});continue}if(o==="{")r.push("{");else if(o==="}"){var p=r.pop();if(p==="tpl"){n++,d();continue}}if(o==="?"&&e[n+1]==="."&&!(e[n+2]>="0"&&e[n+2]<="9")){n+=2,t.push({t:"p",v:"?.",s:i,e:n});continue}if(o==="."&&e[n+1]==="."&&e[n+2]==="."){n+=3,t.push({t:"p",v:"...",s:i,e:n});continue}n++,t.push({t:"p",v:o,s:i,e:n})}return t}function oy(e,t){for(var n=0,a=t;a<e.length;a++){var r=e[a].t==="p"?e[a].v:"";if(r==="("||r==="["||r==="{")n++;else if((r===")"||r==="]"||r==="}")&&(n--,n===0))return r===")"?a:-1}return-1}function iy(e){for(var t=String(e),n=ry(t),a=[],r=ny+"()",o=0;o<n.length;o++){var i=n[o];if(!(i.t!=="name"||i.v!=="while"&&i.v!=="for")){var l=o>0?n[o-1]:null;if(!(l&&l.t==="p"&&(l.v==="."||l.v==="?."))){var d=o+1;if(!(i.v==="for"&&n[d]&&n[d].t==="name"&&n[d].v==="await")&&!(!n[d]||n[d].t!=="p"||n[d].v!=="(")){var u=oy(n,d);if(!(u<0)){if(i.v==="while"){if(u===d+1)continue;a.push([n[d].e,r+" && ("],[n[u].s,")"]);continue}for(var c=[],p=0,f=d+1;f<u;f++){var y=n[f].t==="p"?n[f].v:"";y==="("||y==="["||y==="{"?p++:y===")"||y==="]"||y==="}"?p--:y===";"&&p===0&&c.push(f)}c.length===2&&(c[1]===c[0]+1?a.push([n[c[0]].e," "+r]):a.push([n[c[0]].e," "+r+" && ("],[n[c[1]].s,")"]))}}}}}if(!a.length)return t;a.sort(function(b,$){return b[0]-$[0]});for(var g="",v=0,h=0;h<a.length;h++)g+=t.slice(v,a[h][0])+a[h][1],v=a[h][0];return g+t.slice(v)}var yi=1,Xc=15,Jp=/^[a-z0-9]+(?:[.-][a-z0-9]+)*$/,sy=/^[a-z][a-z0-9_]{0,31}$/,Qp=/^\d+\.\d+\.\d+$/,Zp=/^[A-Za-z0-9.+-]+(?: (?:AND|OR|WITH) [A-Za-z0-9.+-]+)*$/,ly=/^[A-Za-z0-9_-][A-Za-z0-9._-]{0,63}\.js$/,Jc=["$schema","ncPlugin","id","name","version","author","licence","description","website","keywords","dsp","params"],Qc=["id","label","type","defaultValue","minValue","maxValue","discreteStep","exponent","choices","units","more"],Ur={1:"It failed to start.",2:"It crashed while playing.",3:"It made bad numbers (NaN, infinity or runaway level).",4:"It crashed when a dial moved.",5:"Its code is not loaded.",6:"It got stuck in a loop, so it was stopped."};function Aa(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function Ln(e){return typeof e=="number"&&isFinite(e)}function pn(e,t){return typeof e=="string"&&e.trim().length>0&&e.length<=t}function qo(e){var t=[],n=e,a=function(l,d){t.push(l+": "+d)};if(!Aa(n))return{ok:!1,errors:["manifest: must be a JSON object"],manifest:null};Object.keys(n).forEach(function(l){Jc.indexOf(l)<0&&a(l,"unknown field (allowed: "+Jc.slice(1).join(", ")+")")}),n.ncPlugin!==yi&&a("ncPlugin","must be "+yi),(typeof n.id!="string"||!Jp.test(n.id)||n.id.length>64)&&a("id",'lowercase letters and digits, with dots or dashes between, up to 64 (e.g. "yourname.tremolo")'),pn(n.name,40)||a("name","a name of 1 to 40 characters"),(typeof n.version!="string"||!Qp.test(n.version))&&a("version",'x.y.z, e.g. "1.0.0"'),pn(n.author,80)||a("author","who made it, 1 to 80 characters"),(typeof n.licence!="string"||!Zp.test(n.licence)||n.licence.length>64)&&a("licence",'an SPDX licence id, e.g. "MIT"'),n.description!==void 0&&!(typeof n.description=="string"&&n.description.length<=200)&&a("description","up to 200 characters"),n.website!==void 0&&!(typeof n.website=="string"&&/^https:\/\/\S+$/.test(n.website)&&n.website.length<=2048)&&a("website","an https:// address"),n.keywords!==void 0&&!(Array.isArray(n.keywords)&&n.keywords.length<=8&&n.keywords.every(function(l){return pn(l,24)}))&&a("keywords","up to 8 short strings"),(typeof n.dsp!="string"||!ly.test(n.dsp))&&a("dsp",`the DSP file's name, in the same folder as plugin.json, ending in .js (e.g. "tremolo.dsp.js")`);var r=[];if(!Array.isArray(n.params))a("params","a list of params (may be empty)");else if(n.params.length>Xc)a("params","at most "+Xc);else{var o={};n.params.forEach(function(l,d){var u="params["+d+"]";if(!Aa(l)){a(u,"must be an object");return}Object.keys(l).forEach(function(f){Qc.indexOf(f)<0&&a(u+"."+f,"unknown field (allowed: "+Qc.join(", ")+")")}),typeof l.id!="string"||!sy.test(l.id)||l.id==="bypass"?a(u+".id",'lowercase, starting with a letter: letters, digits, _ (not "bypass")'):o[l.id]?a(u+".id",'"'+l.id+'" is used twice'):o[l.id]=!0,pn(l.label,24)||a(u+".label","the dial's name, 1 to 24 characters");var c=l.type===void 0?"float":l.type;if(["float","int","boolean","choice"].indexOf(c)<0){a(u+".type","float, int, boolean or choice");return}var p={id:l.id,label:l.label,type:c};if(c==="choice"){if(!Array.isArray(l.choices)||l.choices.length<2||l.choices.length>16||!l.choices.every(function(f){return pn(f,24)})){a(u+".choices","2 to 16 names");return}p.choices=l.choices.slice(),p.minValue=0,p.maxValue=l.choices.length-1,p.discreteStep=1,(l.minValue!==void 0&&l.minValue!==0||l.maxValue!==void 0&&l.maxValue!==p.maxValue)&&a(u,"a choice's values are 0 to choices.length - 1: leave out minValue and maxValue")}else if(c==="boolean")p.minValue=0,p.maxValue=1,p.discreteStep=1,(l.minValue!==void 0&&l.minValue!==0||l.maxValue!==void 0&&l.maxValue!==1)&&a(u,"a boolean is 0 or 1: leave out minValue and maxValue");else{if(!Ln(l.minValue)||!Ln(l.maxValue)||!(l.minValue<l.maxValue)){a(u,"minValue and maxValue: numbers, minValue < maxValue");return}p.minValue=l.minValue,p.maxValue=l.maxValue,l.discreteStep!==void 0&&!(Ln(l.discreteStep)&&l.discreteStep>0&&l.discreteStep<=l.maxValue-l.minValue)&&a(u+".discreteStep","a number > 0, at most the range"),p.discreteStep=c==="int"?Math.max(1,Math.round(l.discreteStep||1)):Ln(l.discreteStep)&&l.discreteStep>0?l.discreteStep:cy(l.maxValue-l.minValue),c==="int"&&(!Number.isInteger(l.minValue)||!Number.isInteger(l.maxValue))&&a(u,"an int has whole-number minValue and maxValue")}l.defaultValue===void 0?p.defaultValue=p.minValue:!Ln(l.defaultValue)||l.defaultValue<p.minValue||l.defaultValue>p.maxValue?a(u+".defaultValue","a number from "+p.minValue+" to "+p.maxValue):p.defaultValue=l.defaultValue,l.units!==void 0&&(typeof l.units=="string"&&l.units.length<=8?p.units=l.units:a(u+".units",'up to 8 characters, e.g. "Hz", "ms", "%", "dB"')),l.exponent!==void 0&&(Ln(l.exponent)&&l.exponent>0?p.exponent=l.exponent:a(u+".exponent","a number > 0")),l.more!==void 0&&(typeof l.more=="boolean"?l.more&&(p.more=!0):a(u+".more","true or false")),r.push(p)})}if(t.length)return{ok:!1,errors:t,manifest:null};var i={ncPlugin:yi,id:n.id,name:n.name.trim(),version:n.version,author:n.author.trim(),licence:n.licence,dsp:n.dsp,params:r};return n.description&&(i.description=n.description),n.website&&(i.website=n.website),n.keywords&&(i.keywords=n.keywords.slice()),{ok:!0,errors:[],manifest:i}}function cy(e){var t=Math.pow(10,Math.floor(Math.log10(e/100)));return t<.001?.001:t>1?1:+t.toFixed(3)}function dy(e){for(var t=0;t<3&&Math.abs(Math.round(e*Math.pow(10,t))-e*Math.pow(10,t))>1e-9;)t++;return t}function jo(e){return"plugin:"+e}function uy(e,t){var n=e,a=t||{},r=n.params.map(function(i,l){var d={key:i.id,label:i.label,min:i.minValue,max:i.maxValue,default:i.defaultValue,step:i.discreteStep,k:l+1,unit:i.units||null,format:null};if(i.type==="choice"||i.type==="boolean"){var u=i.type==="choice"?i.choices:["Off","On"];d.step=null,d.options=u.map(function(p,f){return{value:f,label:p}}),d.format={fmt:"option"}}else{var c=i.units?/^[%°×]/.test(i.units)?i.units:" "+i.units:"";d.format={fmt:"fixed",div:1,add:0,digits:dy(i.discreteStep),suffix:c}}return i.more&&(d.more=!0),d}),o={type:jo(n.id),label:n.name,dials:r,plugin:{id:n.id,version:n.version,author:n.author,licence:n.licence,engine:"plugin:"+n.id+"@"+n.version,idBase:n.id.split(".").pop(),url:typeof a.url=="string"?a.url:"",listed:a.listed===!0}};return n.description&&(o.note=n.description),n.website&&(o.plugin.website=n.website),o}function ef(e,t){var n=qo(e);if(!n.ok)throw new Error("nc-fx plugin: "+n.errors.join("; "));var a=fe(jo(n.manifest.id));if(a&&a.plugin.version!==n.manifest.version)throw new Error("nc-fx plugin: "+n.manifest.id+" "+a.plugin.version+" is already loaded on this page; reload to use "+n.manifest.version);if(a)return a;var r=uy(n.manifest,t);return qb(r),r}async function tf(e){var t=globalThis.crypto&&globalThis.crypto.subtle;if(!t)throw new Error("nc-fx plugin: no WebCrypto here (integrity needs a secure context: https or localhost)");for(var n=new Uint8Array(await t.digest("SHA-256",e)),a="",r=0;r<n.length;r++)a+=String.fromCharCode(n[r]);return"sha256-"+btoa(a)}function py(e){if(e.protocol!=="https:"&&!(e.protocol==="http:"&&/^(localhost|127\.0\.0\.1|\[::1\])$/.test(e.hostname)))throw new Error("nc-fx plugin: load plugins over https (http only from localhost): "+e.href)}async function Zc(e,t,n,a){var r=await t(e,{credentials:"omit",cache:"no-cache"});if(!r.ok)throw new Error("nc-fx plugin: "+a+" "+e+" answered "+r.status);var o=new Uint8Array(await r.arrayBuffer());if(n){var i=await tf(o);if(i!==n)throw new Error("nc-fx plugin: "+a+" "+e+" does not match the registry (expected "+n+", got "+i+")")}return new TextDecoder().decode(o)}var fr=typeof WeakMap=="function"?new WeakMap:null;function nf(e,t){var n=new Error("nc-fx plugin: "+e.name+" "+t+" is already loaded on this page. Reload the page to use "+e.version+".");return n.reload=!0,n}async function af(e,t,n,a,r){var o=t.id+"@"+t.version,i=fr&&fr.get(e);!i&&fr&&(i={},fr.set(e,i));var l=i&&i[o];if(l){var d=await l,u=await n();return{stale:u!==d}}var c=(async function(){var p=await n();await ff(e,r);var f=URL.createObjectURL(new Blob([iy(p)+`
//# sourceURL=`+a+`
`],{type:"text/javascript"}));try{await e.audioWorklet.addModule(f)}finally{URL.revokeObjectURL(f)}return p})();return i&&(i[o]=c,c.catch(function(){delete i[o]})),await c,{stale:!1}}async function rf(e,t,n){var a=n||{},r=new URL(String(t),a.base||(typeof location<"u"?location.href:void 0));py(r);var o=a.fetch||globalThis.fetch.bind(globalThis),i=a.integrity||{},l=await Zc(r.href,o,i.manifest,"plugin.json"),d;try{d=JSON.parse(l)}catch{throw new Error("nc-fx plugin: "+r.href+" is not JSON")}var u=qo(d);if(!u.ok)throw new Error("nc-fx plugin: "+r.href+": "+u.errors.join("; "));var c=u.manifest;if(a.expect&&(a.expect.id&&a.expect.id!==c.id||a.expect.version&&a.expect.version!==c.version))throw new Error("nc-fx plugin: "+r.href+" is "+c.id+" "+c.version+", not what the registry lists");var p=fe(jo(c.id));if(p&&p.plugin.version!==c.version)throw nf(c,p.plugin.version);var f=new URL(c.dsp,r),y=await af(e,c,function(){return Zc(f.href,o,i.dsp,"DSP file")},f.href,a.moduleUrl),g=ef(c,{url:r.href,listed:a.listed===!0});return{entry:g,manifest:c,url:r.href,stale:y.stale}}var fy=256*1024;async function ed(e,t,n){var a=n||{},r=t||{},o=r.manifest;if(typeof o=="string")try{o=JSON.parse(o)}catch{throw new Error("nc-fx plugin: plugin.json is not JSON")}var i=qo(o);if(!i.ok)throw new Error("nc-fx plugin: plugin.json: "+i.errors.join("; "));var l=i.manifest;if(typeof r.dsp!="string"||!r.dsp.trim())throw new Error("nc-fx plugin: "+l.name+" needs its DSP file, "+l.dsp);if(typeof r.dspName=="string"&&r.dspName!==l.dsp)throw new Error("nc-fx plugin: plugin.json names its DSP file "+l.dsp+", not "+r.dspName);if(new TextEncoder().encode(r.dsp).length>fy)throw new Error("nc-fx plugin: "+l.dsp+" is over 256 KB");var d=typeof a.url=="string"&&a.url?a.url:"local:"+l.id,u=fe(jo(l.id));if(u&&u.plugin.version!==l.version)throw nf(l,u.plugin.version);var c=r.dsp,p=await af(e,l,async function(){return c},d.replace(/[^A-Za-z0-9:._@\/-]/g,"_")+"/"+l.dsp,a.moduleUrl),f=ef(l,{url:d,listed:!1});return{entry:f,manifest:l,url:d,stale:p.stale}}function hy(e){var t=[];if(!Aa(e)||e.v!==1||!Array.isArray(e.plugins))return{ok:!1,errors:['registry: { "v": 1, "plugins": [...] }'],registry:{v:1,plugins:[]}};var n=[],a={};return e.plugins.forEach(function(r,o){var i="plugins["+o+"]",l=[];if(!Aa(r)){t.push(i+": must be an object");return}if((typeof r.id!="string"||!Jp.test(r.id))&&l.push("id"),pn(r.name,40)||l.push("name"),(typeof r.version!="string"||!Qp.test(r.version))&&l.push("version"),pn(r.author,80)||l.push("author"),(typeof r.licence!="string"||!Zp.test(r.licence))&&l.push("licence"),(typeof r.manifest!="string"||!r.manifest)&&l.push("manifest"),(!Aa(r.integrity)||!/^sha256-[A-Za-z0-9+/]{43}=$/.test(r.integrity.manifest||"")||!/^sha256-[A-Za-z0-9+/]{43}=$/.test(r.integrity.dsp||""))&&l.push("integrity"),(typeof r.checked!="string"||!/^\d{4}-\d{2}-\d{2}/.test(r.checked))&&l.push("checked"),a[r.id]&&l.push("id (listed twice)"),l.length){t.push(i+": bad "+l.join(", "));return}a[r.id]=!0;var d={id:r.id,name:r.name,version:r.version,author:r.author,licence:r.licence,manifest:r.manifest,integrity:{manifest:r.integrity.manifest,dsp:r.integrity.dsp},checked:r.checked};typeof r.description=="string"&&(d.description=r.description.slice(0,200)),n.push(d)}),{ok:t.length===0,errors:t,registry:{v:1,plugins:n}}}async function my(e,t){var n=t||{},a=new URL(String(e),n.base||(typeof location<"u"?location.href:void 0)),r=await(n.fetch||globalThis.fetch.bind(globalThis))(a.href,{credentials:"omit",cache:"no-cache"});if(!r.ok)throw new Error("nc-fx plugins: the registry "+a.href+" answered "+r.status);var o=hy(await r.json());return{registry:o.registry,url:a.href,errors:o.errors}}function gy(e,t,n,a){return rf(e,new URL(t.manifest,n).href,Object.assign({},a,{integrity:t.integrity,listed:!0,expect:{id:t.id,version:t.version}}))}function by(e,t){var n=t||{},a=n.stallMs>0?n.stallMs:1500,r=n.everyMs>0?n.everyMs:250,o=n.now||function(){return typeof performance<"u"?performance.now():Date.now()},i=n.setInterval||setInterval,l=n.clearInterval||clearInterval,d=e.currentTime,u=o(),c=0,p=!1,f=i(function(){var y=o(),g=y-u,v=e.currentTime;if(u=y,e.state!=="running"||v!==d){d=v,c=0,p&&e.state==="running"&&(p=!1,n.onResume&&n.onResume());return}if(g>4*r){c=0;return}c+=g,!p&&c>=a&&(p=!0,n.onStall&&n.onStall({frozenMs:c,at:v}))},r);return{stop:function(){l(f)},stalled:function(){return p}}}var yy=["hard","pump","swell","blip","glide"],vy=["Hard","Pump","Swell","Blip","Glide"],of=16;function $t(e){for(var t=[],n=0;n<of;n++)t.push(e[n%e.length]);return t}var Wn=[{name:"Ducker",note:"The four-on-the-floor duck: every beat dips and comes back.",dials:{rate:4,steps:8,swing:0,depth:90,mode:0},levels:$t([100]),shapes:$t([1])},{name:"Tide",note:"One slow breath a bar.",dials:{rate:8,steps:16,swing:0,depth:85,mode:0},levels:$t([15,35,60,85,100,85,60,35]),shapes:$t([4])},{name:"Stutter",note:"A sixteenth gate with gaps.",dials:{rate:16,steps:16,swing:0,depth:100,mode:0},levels:[100,0,100,100,0,100,0,100,100,0,100,100,0,100,100,0],shapes:$t([0])},{name:"Lope",note:"Swung eighths, short hits.",dials:{rate:8,steps:16,swing:50,depth:100,mode:0},levels:$t([100,55,85,40,100,55,85,70]),shapes:$t([3])},{name:"Embers",note:"Each eighth swells and cuts; the bar fades.",dials:{rate:8,steps:8,swing:0,depth:100,mode:0},levels:$t([100,85,70,60,50,40,30,20]),shapes:$t([2])},{name:"Sieve",note:"Filter mode: sixteenths open a low-pass, a climb at the end of the bar.",dials:{rate:16,steps:16,swing:0,depth:85,mode:1,res:35},levels:[100,20,55,25,95,25,60,35,100,20,55,25,70,80,90,100],shapes:[3,3,3,3,3,3,3,3,3,3,3,3,0,0,0,0]}],wy="Ducker";function sf(e){for(var t=String(e||"").toLowerCase(),n=0;n<Wn.length;n++){var a=Wn[n];if(a.name.toLowerCase()===t)return{name:a.name,dials:Object.assign({},a.dials),pattern:{levels:a.levels.slice(),shapes:a.shapes.slice()}}}return null}function td(e,t,n,a){return typeof e!="number"||!isFinite(e)?a:(e=Math.round(e),e<t?t:e>n?n:e)}function er(e){for(var t=Wn[0],n=e&&typeof e=="object"?e:{},a=Array.isArray(n.levels)?n.levels:[],r=Array.isArray(n.shapes)?n.shapes:[],o={levels:[],shapes:[]},i=0;i<of;i++)o.levels.push(td(a[i],0,100,t.levels[i])+0),o.shapes.push(td(r[i],0,yy.length-1,t.shapes[i])+0);return o}function ky(e){var t=er(e),n=[],a,r,o;for(a=0;a<4;a++){for(o=0,r=3;r>=0;r--)o=o*101+t.levels[a*4+r];n.push([10+a,o])}for(a=0;a<2;a++){for(o=0,r=7;r>=0;r--)o=o*5+t.shapes[a*8+r];n.push([14+a,o])}return n}function xy(e){if(!e||!e.dials)return"Custom";for(var t=er(e.pattern),n=0;n<Wn.length;n++){var a=Wn[n],r=!0,o;for(o in a.dials)e.dials[o]!==a.dials[o]&&(r=!1);var i=a.dials.steps;for(o=0;r&&o<i;o++)(t.levels[o]!==a.levels[o]||t.shapes[o]!==a.shapes[o])&&(r=!1);if(r)return a.name}return"Custom"}function lf(e){var t=e&&e.steps===8?8:16;return e&&e.rate===12&&t>12?12:t}function $y(e,t,n){var a=e&&(e.rate===4||e.rate===8||e.rate===12)?e.rate:16,r=e&&e.steps===8?8:16,o=4/a,i=+t||0;if(a===12){var l=n>0?n:4;i-=Math.floor(i/l)*l}var d=.5+.25*(e&&typeof e.swing=="number"?e.swing:0)/100,u=i/o*.5,c=Math.floor(u),p=u-c,f=(c%16+16)%16,y=p<d?f*2:f*2+1;return y&r-1}function Sy(e,t,n,a){for(var r=er(t),o=e&&e.steps===8?8:16,i=lf(e),l=(n%o+o)%o,d=l+1>=i?0:l+1,u=r.levels[l]/100,c=r.levels[d]/100,p=r.shapes[l],f=[],y=a>0?a:24,g=0;g<=y;g++){var v=g/y,h,b;switch(p){case 1:b=v*1.6667,b>1&&(b=1),h=u*b*(2-b);break;case 2:h=u*v*v;break;case 3:h=v<.12?u:u*Math.exp((.12-v)*18);break;case 4:b=v*v*(3-2*v),h=u+(c-u)*b;break;default:h=u}f.push(h)}return f}var Ay=2,Gr=3,nd=/^[A-Za-z0-9][A-Za-z0-9 _./:+-]{0,63}$/;function fn(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}var Ey=/^local:[A-Za-z0-9._@-]{1,200}$/,My=/^\d+\.\d+\.\d+$/;function Ty(e,t){var n=fn(e)?e:{},a=t.slice(7),r={id:a,version:typeof n.version=="string"&&My.test(n.version)?n.version:"0.0.0",url:"",name:a};return typeof n.url=="string"&&n.url.length<=2048&&(/^https?:\/\//.test(n.url)||Ey.test(n.url))&&(r.url=n.url),typeof n.name=="string"&&n.name.trim()&&(r.name=n.name.trim().slice(0,40)),r}function cf(e){var t=e.plugin;return{id:t.id,version:t.version,url:t.url,name:e.label}}function Ly(e){var t={},n=0;if(fn(e))for(var a in e)n<16&&/^[a-z][a-z0-9_]{0,31}$/.test(a)&&typeof e[a]=="number"&&isFinite(e[a])&&(t[a]=e[a],n++);return t}function Cy(e){return e.plugin?e.plugin.idBase:e.type}function df(e,t){var n=fe(e);if(!n)return null;var a={};(t||[]).forEach(function(u){u&&u.id&&(a[u.id]=!0)});for(var r=1,o=Cy(n);a[o+"-"+r];)r++;var i={};n.dials.forEach(function(u){i[u.key]=u.default});var l={id:o+"-"+r,type:n.type,bypass:!1,dials:i};if(n.plugin&&(l.plugin=cf(n)),n.pattern){var d=sf(wy);Object.assign(l.dials,d.dials),l.pattern=d.pattern}return l}function Iy(e){var t=fe(e.type),n=/-(\d+)$/.exec(e.id||""),a=t?t.label:e.plugin&&e.plugin.name?e.plugin.name:e.type;return a+(n&&+n[1]>1?" "+n[1]:"")}function Ny(e,t,n){var a=e.length-1,r=Math.max(0,Math.min(a,n));if(t<0||t>a||t===r)return e;var o=e.slice(),i=o.splice(t,1)[0];return o.splice(r,0,i),o}function Fy(e){return typeof e=="number"&&isFinite(e)?Yb(e):e}function ad(e,t,n){var a={};return e.dials.forEach(function(r){var o=t[r.key];o===void 0&&r.astridKey&&(o=t[r.astridKey]),n&&e.type==="delay"&&r.key==="delay_beats"&&(o=Fy(o)),a[r.key]=e.plugin?Nt(r,o,r.step):Nt(r,o)}),e.dials.forEach(function(r){r.stepWhen&&(a[r.key]=Nt(r,typeof t[r.key]=="number"?t[r.key]:a[r.key],Kn(r,a)))}),a}function Py(e,t){if(!(typeof t!="number"||!isFinite(t))){var n=e.dsp;if(!n)return t;if(n.div)return Math.round((n.add?t-n.add:t)*n.div*1e6)/1e6;for(var a=e.min,r=1/0,o=e.min;o<=e.max;o++){var i=un(n.law,o),l=i===null?1/0:Math.abs(i-t);l<r&&(r=l,a=o)}return a}}var Dy={rate:"rate_hz"};function Ry(e,t,n,a){var r={};return e.dials.forEach(function(o){if(!o.more){var i=o.astridKey||Dy[o.key]||o.key;r[o.key]=Py(o,t[i])}}),e.type==="eq"&&t.low_hz==null&&t.high_hz==null&&t.mid_q==null&&n.push(a+": EQ from before 2026-10-21 (first voicing) loads as the current one"),r}function Oy(e,t){var n=t>0?Math.floor(t):Gr,a=[],r=[],o=[],i=!1,l=!1;Array.isArray(e)?(o=e,l=!0):fn(e)&&Array.isArray(e.chain)&&(o=e.chain,i=e.v===1,l=e.schema===2);for(var d=[],u=0;u<o.length;u++){var c=o[u];if(fn(c)&&!(c.type==="limiter"||c.fixed===!0)){var p=gl(c.type),f=p&&fe(p);if(!f&&!i&&Yp(c.type)){if(d.length>=n){a.push(c.id||c.type);continue}for(var y=Ty(c.plugin,c.type),g=y.id.split(".").pop(),v=1;d.some(function(m){return m.id===g+"-"+v});)v++;var h=typeof c.id=="string"&&nd.test(c.id)&&!d.some(function(m){return m.id===c.id})?c.id:g+"-"+v;d.push({id:h,type:c.type,bypass:c.bypass===!0,dials:Ly(c.dials),plugin:y});continue}if(!f||i&&["drive","delay","plate"].indexOf(p)<0){typeof c.type=="string"&&a.push(c.type);continue}if(d.length>=n){a.push(c.id||p);continue}var b;fn(c.params)&&!fn(c.dials)?b=ad(f,Ry(f,c.params,r,c.id||p),l):b=ad(f,fn(c.dials)?c.dials:{},l);var $=df(p,d),k=typeof c.id=="string"&&nd.test(c.id)&&!d.some(function(m){return m.id===c.id})?c.id:$.id,M=i?c.bypass!==!1:c.bypass===!0,x={id:i?$.id:k,type:p,bypass:M,dials:b};f.plugin&&(x.plugin=cf(f)),f.pattern&&(x.pattern=er(c.pattern)),d.push(x)}}return{state:{v:Ay,chain:d},dropped:a,notes:r}}function bn(e,t){return Oy(e,t).state}function qt(e){var t=fe(e.type),n=[[0,e.bypass?0:1]];return t&&(t.dials.forEach(function(a){n.push([a.k,jr(a,e.dials[a.key])])}),t.pattern&&(n=n.concat(ky(e.pattern)))),n}function zy(e){var t=bn(e,8),n=[],a=t.chain.filter(function(r){if(r.plugin)return n.push(r.id+": ASTRID has no plugins"),!1;var o=fe(r.type);return o&&o.own?(n.push(r.id+": ASTRID has no "+o.label),!1):!0}).map(function(r,o){var i=fe(r.type),l={};return o>=Gr&&n.push(r.id+": ASTRID keeps three hacks"),i.dials.forEach(function(d){var u=r.dials[d.key];if(d.more){u!==d.default&&n.push(r.id+"."+d.key);return}d.key==="delay_beats"&&is.indexOf(u)<0&&n.push(r.id+".delay_beats"),l[d.astridKey||d.key]=u}),{id:r.id,type:r.type,bypass:r.bypass,dials:l}});return{hacks:a,lossy:n}}var By=18,uf=6.283185307179586;function Vo(e,t,n){return e<t?t:e>n?n:e}function _y(e,t,n,a,r){var o=Math.pow(10,n/40),i=uf*t/r,l=Math.cos(i),d=Math.sin(i),u,c,p,f,y,g,v,h;if(e===0||e===2){v=d/2*Math.SQRT2,h=2*Math.sqrt(o)*v;var b=e===0?1:-1;u=o*(o+1-b*(o-1)*l+h),c=b*2*o*(o-1-b*(o+1)*l),p=o*(o+1-b*(o-1)*l-h),f=o+1+b*(o-1)*l+h,y=-b*2*(o-1+b*(o+1)*l),g=o+1+b*(o-1)*l-h}else v=d/(2*a),u=1+v*o,c=-2*l,p=1-v*o,f=1+v/o,y=-2*l,g=1-v/o;return[u/f,c/f,p/f,y/f,g/f]}function qy(e,t,n){var a=uf*t/n,r=Math.cos(a),o=Math.sin(a),i=Math.cos(2*a),l=Math.sin(2*a),d=e[0]+e[1]*r+e[2]*i,u=-(e[1]*o+e[2]*l),c=1+e[3]*r+e[4]*i,p=-(e[3]*o+e[4]*l);return 10*Math.log10((d*d+u*u)/(c*c+p*p))}var rd={};function mt(e){return rd[e]||(rd[e]=Hb("eq",e))}function Gt(e,t){var n=mt(t),a=e&&typeof e[t]=="number"&&isFinite(e[t])?e[t]:n.default;return Vo(a,n.min,n.max)}function pf(e){var t=function(n,a){return{id:n,kind:1,hz:jr(mt(a+"_hz"),Gt(e,a+"_hz")),db:Gt(e,a+"_db"),q:jr(mt(a+"_q"),Gt(e,a+"_q"))}};return[{id:"low",kind:0,hz:Gt(e,"low_hz"),db:Gt(e,"low_db"),q:Math.SQRT1_2},t("lowmid","lm"),t("mid","mid"),t("highmid","hm"),{id:"high",kind:2,hz:Gt(e,"high_hz"),db:Gt(e,"high_db"),q:Math.SQRT1_2}]}var Kr={low:{db:"low_db",hz:"low_hz"},lowmid:{db:"lm_db",hz:"lm_hz",q:"lm_q"},mid:{db:"mid_db",hz:"mid_hz",q:"mid_q"},highmid:{db:"hm_db",hz:"hm_hz",q:"hm_q"},high:{db:"high_db",hz:"high_hz"}},jy=["low_db","low_hz","lm_db","lm_hz","lm_q","mid_db","mid_hz","mid_q","hm_db","hm_hz","hm_q","high_db","high_hz"];function Vy(e,t,n){for(var a=pf(e),r=n.length,o=new Float64Array(r),i=[],l=t/2,d=0;d<a.length;d++){var u=a[d],c=new Float64Array(r);if(u.db!==0)for(var p=_y(u.kind,u.hz,u.db,u.q,t),f=0;f<r;f++){var y=n[f]<l?n[f]:l*.9999;c[f]=qy(p,y,t),o[f]+=c[f]}i.push(c)}return{total:o,bands:i}}function Hy(e){var t=mt("mid_hz").dsp.law;return Vo(t.div*Math.log(e/t.pow[0])/Math.log(t.pow[1]),0,100)}function Uy(e){var t=mt("mid_q").dsp.law;return Vo(t.div*Math.log(e/t.pow[0])/Math.log(t.pow[1]),0,100)}function Gy(e,t){return e==="mid_hz"?Hy(t):t}var Ky={low:"Low",lowmid:"Low-mid",mid:"Mid",highmid:"High-mid",high:"High"};function Wy(e,t,n){var a=[];function r(i,l){var d=mt(i),u=d.step||1;l=Vo(Math.round(l/u)*u,d.min,d.max),l===0&&(l=0),l!==Gt(e,i)&&a.push([i,l])}var o=Kr[t];return o&&(typeof n.db=="number"&&r(o.db,n.db),typeof n.hz=="number"&&n.hz>0&&r(o.hz,Gy(o.hz,n.hz)),o.q&&typeof n.q=="number"&&n.q>0&&r(o.q,Uy(n.q))),a}function Yy(e){var t=Kr[e],n=t?[t.db,t.hz].concat(t.q?[t.q]:[]):[];return n.map(function(a){return[a,mt(a).default]})}var hr=typeof WeakMap=="function"?new WeakMap:null;function Xy(e){var t=e&&e.output;if(!t||!t.context||typeof t.context.createAnalyser!="function")return null;var n=hr&&hr.get(e);return n||(n={node:null,users:0,handle:null},n.handle={open:function(){return e.status==="disposed"?null:(n.node||(n.node=t.context.createAnalyser(),n.node.fftSize=4096,n.node.smoothingTimeConstant=.8,n.node.minDecibels=-110,n.node.maxDecibels=0),n.users++===0&&t.connect(n.node),n.node)},close:function(){if(n.users!==0&&--n.users===0&&n.node)try{t.disconnect(n.node)}catch{}}},hr&&hr.set(e,n)),n.handle}function Jy(e,t,n){var a=n||{},r={};jy.forEach(function(c){var p=e&&typeof e.getParam=="function"?e.getParam(t,c):void 0;r[c]=typeof p=="number"?p:mt(c).default});var o=e&&e.output&&e.output.context,i=a.sampleRate||o&&o.sampleRate||48e3,l=a.help||{},d=pf(r).map(function(c){var p=(c.db>0?"+":c.db<0?"−":"")+Math.abs(c.db)+" dB",f=c.hz>=1e3?(c.hz/1e3).toFixed(c.hz>=1e4?0:1)+" kHz":Math.round(c.hz)+" Hz";return{id:c.id,label:Ky[c.id],kind:c.kind===0?"lowshelf":c.kind===1?"peak":"highshelf",hz:c.hz,db:c.db,q:c.q,moveHz:!0,moveQ:c.kind===1,minHz:c.id==="mid"?200:mt(Kr[c.id].hz).min,maxHz:c.id==="mid"?5e3:mt(Kr[c.id].hz).max,minQ:.3,maxQ:6,valueText:c.kind===1?p+" at "+f+", Q "+c.q.toFixed(1):p+(c.id==="low"?", shelf below ":", shelf above ")+f,help:l[c.id]}}),u=function(c){for(var p=0;p<c.length;p++)a.set(c[p][0],c[p][1])};return{type:"eqGraph",id:a.id,label:a.label||"EQ curve",range:By,sampleRate:i,on:a.on!==!1,bands:d,help:l.graph,response:function(c){return Vy(r,i,c)},spectrum:a.spectrum===!1?void 0:Xy(e)||void 0,onBand:function(c,p){u(Wy(r,c,p))},onReset:function(c){u(Yy(c).filter(function(p){return p[1]!==r[p[0]]}))}}}var Qy="nc-fx@1",Zy=600,e0=256,t0=8,fa=typeof WeakMap=="function"?new WeakMap:null;function ff(e,t){var n=fa&&fa.get(e);return n||(n=(async function(){if(!e||!e.audioWorklet)throw new Error("nc-fx: AudioWorklet is not available in this context");if(t){await e.audioWorklet.addModule(String(t));return}var a=(await Db(async()=>{const{default:o}=await import("./worklet-source-DQSQDYpW.js");return{default:o}},[])).default,r=URL.createObjectURL(new Blob([a],{type:"text/javascript"}));try{await e.audioWorklet.addModule(r)}finally{URL.revokeObjectURL(r)}})(),fa&&(fa.set(e,n),n.catch(function(){fa.delete(e)})),n)}function jt(e,t){return typeof e=="number"&&isFinite(e)?e:t}function hf(e,t,n,a){var r=Math.min(400,Math.max(20,jt(t.bpm,120))),o=[],i=t.limiter==="soft"||t.limiter==="lookahead"?t.limiter:"off",l=t.bypassMode==="hold"?"hold":"run",d=jt(t.preGain,1),u=Math.max(0,jt(t.crossfade,.012)),c=jt(t.maxDelaySeconds,void 0),p=e.createGain(),f=e.createGain(),y=e.createGain(),g=e.createGain(),v=null;t.modInput===!0&&(v=e.createGain(),v.channelCount=1,v.channelCountMode="explicit",v.channelInterpretation="discrete"),g.gain.value=0,p.connect(y),y.connect(f),g.connect(f);var h={node:null,status:"loading",error:null,disposed:!1,listeners:[],bpm:r,mUsers:0,lv:null,lvAt:0,clk:null},b=n(r);h.post=function(m){h.node?h.node.port.postMessage(m):h.disposed||(o.length>=e0&&(o=a().concat([{t:"tempo",bpm:h.bpm,when:0}]),h.mUsers>0&&o.push({t:"meter",on:!0})),o.push(m))};function $(m){var w=o.map(function(A){var T=Object.assign({},A);return T.when>m||(T.when=0,T.t!=="clear"&&(T.snap=!0)),T});return o=[],w}h.emit=function(m){for(var w=0;w<h.listeners.length;w++)try{h.listeners[w](m)}catch(A){typeof console<"u"&&console.error(A)}},h.whenOf=function(m){return typeof m=="number"&&isFinite(m)&&m>0?m:0};var k=!1;h.tooFar=function(m){return typeof m=="number"&&m>e.currentTime+Zy?(!k&&typeof console<"u"&&(k=!0,console.warn("nc-fx: ignoring a time "+Math.round(m-e.currentTime)+" s ahead of AudioContext time; convert clock times with toContextTime() (see followClock)")),!0):!1};var M=ff(e,t.moduleUrl).then(function(){if(!h.disposed){var m=Object.assign({bpm:r,bypassMode:l,limiter:i,preGain:d,maxDelaySeconds:c},b);m.pending=$(e.currentTime),h.node=new AudioWorkletNode(e,Qy,{numberOfInputs:v?2:1,numberOfOutputs:1,outputChannelCount:[2],channelCount:2,channelCountMode:"explicit",channelInterpretation:"speakers",processorOptions:m}),h.node.port.onmessage=function(A){var T=A.data;if(T&&T.t==="lv"&&h.mUsers>0)h.lv=T.d,h.lvAt=od();else if(T&&T.t==="clk"&&T.d)h.clk={beat:T.d[0],frame:T.d[1],perFrame:T.d[2],locked:T.d[3]===1,bar:T.d[4]||4};else if(T&&T.t==="perr"&&h.onPluginError&&T.d)for(var O=0;O<(T.n|0);O++)h.onPluginError(T.d[2*O],T.d[2*O+1])},p.connect(h.node),v&&v.connect(h.node,0,1),h.node.connect(g);var w=e.currentTime;w<=0||u===0?(y.gain.value=0,g.gain.value=1):(y.gain.setValueAtTime(1,w),y.gain.linearRampToValueAtTime(0,w+u),g.gain.setValueAtTime(0,w),g.gain.linearRampToValueAtTime(1,w+u)),h.status="ready"}},function(m){h.status="unavailable",o=[],h.error=m});h.meterOpen=function(){return h.disposed||h.status==="unavailable"?!1:(h.mUsers++===0&&h.post({t:"meter",on:!0}),!0)},h.meterClose=function(){h.mUsers!==0&&--h.mUsers===0&&(h.lv=null,h.disposed||h.post({t:"meter",on:!1}))},h.levels=function(){return h.lv&&od()-h.lvAt<n0?h.lv:null};var x={};return h.meter=function(m,w){if(x[m])return x[m];var A=0,T={in:0,out:0,gr:0},O={open:function(){return h.meterOpen()?(A++,!0):!1},close:function(){A!==0&&(A--,h.meterClose())},read:function(){var S=A>0?h.levels():null;return T.in=0,T.out=0,T.gr=0,S&&w(S,T),T}};return x[m]=O,O},h.core={input:p,output:f,modInput:v,ready:M,get status(){return h.status},get error(){return h.error},latencySamples:i==="lookahead"?Math.max(1,Math.round(.0015*e.sampleRate)):0,limiter:i,setTempo:function(m,w){var A=jt(m,NaN);!(A>0)||h.disposed||h.tooFar(w)||(h.bpm=Math.min(400,Math.max(20,A)),h.post({t:"tempo",bpm:h.bpm,when:h.whenOf(w)}),h.emit({effect:null,key:"tempo",value:h.bpm}))},getTempo:function(){return h.bpm},setBeat:function(m,w){var A=jt(m,NaN);A!==A||h.disposed||h.tooFar(w)||h.post({t:"beat",beat:A,when:h.whenOf(w)})},freeRun:function(m){h.disposed||h.tooFar(m)||h.post({t:"free",when:h.whenOf(m)})},setBar:function(m,w){var A=Math.round(jt(m,NaN));!(A>=1&&A<=16)||h.disposed||h.tooFar(w)||h.post({t:"bar",beats:A,when:h.whenOf(w)})},beatAt:function(m){var w=h.clk;if(!w)return null;var A=typeof m=="number"&&isFinite(m)?m:e.currentTime;return{beat:w.beat+(A*e.sampleRate-w.frame)*w.perFrame,bpm:w.perFrame*60*e.sampleRate,locked:w.locked,beatsPerBar:w.bar}},clear:function(m){var w=m&&typeof m=="object"?m:{at:m};if(!(h.disposed||h.tooFar(w.at))){var A=jt(w.fadeMs,0);h.post({t:"clear",when:h.whenOf(w.at),fadeMs:A>0?Math.min(1e3,A):0})}},onChange:function(m){return h.listeners.push(m),function(){var w=h.listeners.indexOf(m);w>=0&&h.listeners.splice(w,1)}},dispose:function(){if(!h.disposed){if(h.disposed=!0,h.status="disposed",o=[],h.listeners.length=0,h.node){h.node.port.postMessage({t:"dispose"}),h.node.port.close();try{h.node.disconnect()}catch{}}[p,y,g,f,v].forEach(function(m){try{m&&m.disconnect()}catch{}})}}},h}var n0=250;function od(){return typeof performance<"u"&&performance.now?performance.now():Date.now()}function mf(e,t){t.in=e[0],t.out=e[1]}function mr(e,t){return e&&typeof e.meter=="function"?e.meter(t):null}function vi(e,t){var n=t||{};if(n.slots)return a0(e,n);var a=Hr(n.state),r=Array.from(gi(a)),o=hf(e,n,function(){return{program:r}},function(){return[{t:"load",program:Array.from(gi(a)),when:0}]}),i=o.core;function l(d){return a.chain[Bo.indexOf(d)]}return i.setParam=function(d,u,c,p){var f=Vr(d);if(!(!f||o.disposed||o.tooFar(p))){var y=l(f),g;if(u==="bypass")g=!!c;else{var v=Xp(f,u);if(!v)return;g=Nt(v,c,Kn(v,y.dials))}return u==="bypass"?y.bypass=g:y.dials[u]=g,o.post({t:"p",i:ss[f][u],v:ls(f,u,g),when:o.whenOf(p)}),o.emit({effect:f,key:u,value:g}),_o(f).dials.forEach(function(h){if(!(!h.stepWhen||!h.stepWhen.some(function(k){return k.key===u}))){var b=y.dials[h.key],$=Nt(h,b,Kn(h,y.dials));$!==b&&(y.dials[h.key]=$,o.post({t:"p",i:ss[f][h.key],v:ls(f,h.key,$),when:o.whenOf(p)}),o.emit({effect:f,key:h.key,value:$}))}}),g}},i.meter=function(){return o.meter("",mf)},i.getParam=function(d,u){var c=Vr(d);if(c){var p=l(c);return u==="bypass"?p.bypass:p.dials[u]}},i.getState=function(){return Qb(a)},i.setState=function(d,u){o.disposed||o.tooFar(u&&u.at)||(a=Hr(d),o.post({t:"load",program:Array.from(gi(a)),when:o.whenOf(u&&u.at)}),o.emit({effect:null,key:null,value:null}))},i}function a0(e,t){var n=t.slots===!0?Gr:Math.max(1,Math.min(t0,Math.floor(+t.slots)||Gr)),a=bn(t.state,n),r=1,o={},i={};function l(m){return!Yp(m.type)||fe(m.type)!==null}function d(m){var w=fe(m.type);return w&&w.plugin?w.plugin.engine:m.type}function u(m){return o[m.id]||(o[m.id]=r++),o[m.id]}function c(m){return m.filter(l).map(function(w){return{uid:u(w),type:d(w),program:qt(w)}})}function p(){return a.chain.filter(l).map(function(m){return o[m.id]})}var f=c(a.chain),y=p(),g=hf(e,t,function(){return{slots:n,chain:f,order:y}},function(){return[{t:"sync",chain:c(a.chain),order:p(),when:0}]}),v=g.core;g.onPluginError=function(m,w){for(var A in o)o[A]===m&&(i[A]=w,g.emit({effect:A,key:"error",value:w}))};function h(m){var w;for(w=0;w<a.chain.length;w++)if(a.chain[w].id===m)return a.chain[w];var A=gl(m);if(A){for(w=0;w<a.chain.length;w++)if(a.chain[w].type===A)return a.chain[w]}return null}function b(m,w){var A=u(m);g.post({t:"add",uid:A,type:d(m),when:w}),qt(m).forEach(function(T){g.post({t:"ps",uid:A,k:T[0],v:T[1],when:w,snap:!0})})}function $(m){g.post({t:"order",uids:p(),when:m})}function k(m,w){var A={};a.chain.forEach(function(S){A[S.id]=S});var T=p().join();m.chain.forEach(function(S){var E=A[S.id];if(!l(S)){delete o[S.id];return}if(!E||E.type!==S.type||!o[S.id]){delete o[S.id],delete i[S.id],b(S,w);return}var C={};qt(E).forEach(function(N){C[N[0]]=N[1]}),qt(S).forEach(function(N){C[N[0]]!==N[1]&&g.post({t:"ps",uid:o[S.id],k:N[0],v:N[1],when:w})})});var O={};m.chain.forEach(function(S){O[S.id]=!0}),Object.keys(o).forEach(function(S){O[S]||delete o[S]}),Object.keys(i).forEach(function(S){O[S]||delete i[S]}),a=m,p().join()!==T&&$(w)}var M=Vb(function(m){if(!(g.disposed||!a.chain.some(function(A){return A.type===m}))){var w=JSON.parse(JSON.stringify(a));w.chain=w.chain.map(function(A){return A.type===m?bn({v:2,chain:[A]},1).chain[0]:A}),k(w,0),g.emit({effect:null,key:"plugin",value:m})}}),x=v.dispose;return v.dispose=function(){M(),x()},v.slots=n,v.meter=function(m){return m==null||m===""?g.meter("",mf):g.meter("#"+m,function(w,A){var T=h(m),O=T?o[T.id]:0,S=w[2];if(O){for(var E=3,C=0;C<S;C++,E+=4)if(w[E]===O){A.in=w[E+1],A.out=w[E+2],A.gr=w[E+3];return}}})},v.setParam=function(m,w,A,T){var O=h(m);if(!(!O||g.disposed||g.tooFar(T))){var S=fe(O.type),E,C=null;if(!S)return w!=="bypass"?void 0:(O.bypass=!!A,g.emit({effect:O.id,key:w,value:O.bypass}),O.bypass);if(w==="bypass")E=!!A;else{for(var N=0;N<S.dials.length;N++)S.dials[N].key===w&&(C=S.dials[N]);if(!C)return;E=Nt(C,A,Kn(C,O.dials))}var F={},K={};qt(O).forEach(function(q){F[q[0]]=q[1]}),S.dials.forEach(function(q){q.stepWhen&&(K[q.key]=O.dials[q.key])}),w==="bypass"?O.bypass=E:O.dials[w]=E,S.dials.forEach(function(q){q.stepWhen&&(O.dials[q.key]=Nt(q,O.dials[q.key],Kn(q,O.dials)))});var D=g.whenOf(T),_=o[O.id];return _&&qt(O).forEach(function(q){(F[q[0]]!==q[1]||C&&q[0]===C.k)&&g.post({t:"ps",uid:_,k:q[0],v:q[1],when:D})}),g.emit({effect:O.id,key:w,value:E}),Object.keys(K).forEach(function(q){q!==w&&O.dials[q]!==K[q]&&g.emit({effect:O.id,key:q,value:O.dials[q]})}),E}},v.getParam=function(m,w){var A=h(m);if(A)return w==="bypass"?A.bypass:A.dials[w]},v.setPattern=function(m,w,A){var T=h(m);if(!(!T||!T.pattern||g.disposed||g.tooFar(A))){var O=w&&typeof w=="object"?w:{},S=er({levels:Array.isArray(O.levels)?O.levels:T.pattern.levels,shapes:Array.isArray(O.shapes)?O.shapes:T.pattern.shapes}),E={};qt(T).forEach(function(F){E[F[0]]=F[1]}),T.pattern=S;var C=o[T.id],N=g.whenOf(A);return C&&qt(T).forEach(function(F){E[F[0]]!==F[1]&&g.post({t:"ps",uid:C,k:F[0],v:F[1],when:N})}),g.emit({effect:T.id,key:"pattern",value:JSON.parse(JSON.stringify(S))}),JSON.parse(JSON.stringify(S))}},v.getPattern=function(m){var w=h(m);return w&&w.pattern?JSON.parse(JSON.stringify(w.pattern)):void 0},v.setGatePattern=function(m,w,A){var T=h(m),O=sf(w);return!T||!T.pattern||!O||g.disposed||g.tooFar(A)?!1:(Object.keys(O.dials).forEach(function(S){v.setParam(T.id,S,O.dials[S],A)}),v.setPattern(T.id,O.pattern,A),!0)},v.getState=function(){return JSON.parse(JSON.stringify(a))},v.setState=function(m,w){g.disposed||g.tooFar(w&&w.at)||(k(bn(m,n),g.whenOf(w&&w.at)),g.emit({effect:null,key:null,value:null}))},v.addEffect=function(m,w){var A=w||{},T=df(m,a.chain);if(!(!T||a.chain.length>=n||g.disposed||g.tooFar(A.at))){if(A.dials){var O=bn({v:2,chain:[{id:T.id,type:T.type,dials:A.dials}]},1).chain[0];T.dials=O.dials}A.bypass===!0&&(T.bypass=!0);var S=a.chain.slice(),E=typeof A.index=="number"?Math.max(0,Math.min(S.length,A.index)):S.length;return S.splice(E,0,T),k({v:2,chain:S},g.whenOf(A.at)),g.emit({effect:T.id,key:"chain",value:"add"}),T.id}},v.removeEffect=function(m,w){var A=h(m),T=w&&w.at;return!A||g.disposed||g.tooFar(T)?!1:(k({v:2,chain:a.chain.filter(function(O){return O!==A})},g.whenOf(T)),g.emit({effect:A.id,key:"chain",value:"remove"}),!0)},v.moveEffect=function(m,w,A){var T=h(m),O=A&&A.at;if(!T||g.disposed||g.tooFar(O))return!1;var S=Ny(a.chain,a.chain.indexOf(T),w);return S===a.chain?!1:(k({v:2,chain:S},g.whenOf(O)),g.emit({effect:T.id,key:"chain",value:"move"}),!0)},v.getChain=function(){return a.chain.map(function(m){var w={id:m.id,type:m.type,name:Iy(m),bypass:m.bypass};if(m.plugin){var A=i[m.id]||0,T=!l(m)||A===5;w.plugin={id:m.plugin.id,version:m.plugin.version,url:m.plugin.url,name:m.plugin.name,status:T?"missing":A?"failed":"ready"},A&&!T&&(w.plugin.error=Ur[A]||Ur[2])}return w})},v.toAstrid=function(){return zy(a)},v}function id(e,t){return typeof e=="number"?e:e?typeof e.bpmAt=="function"?+e.bpmAt(t||0):typeof e.bpm=="number"?e.bpm:NaN:NaN}function gf(e,t,n){var a=n||{},r=a.mapper&&typeof a.mapper.toContextTime=="function"?a.mapper:null,o=typeof a.toAudioTime=="function"?a.toAudioTime:r?function(h){return r.toContextTime(h)}:t&&t.timebase==="shared"?null:function(h){return h},i=typeof a.now=="function"?a.now:r&&typeof r.sharedNow=="function"?function(){return r.sharedNow()}:null,l=t&&t.transport?t.transport:t,d=l&&l.tempo?l.tempo:l,u=!1;function c(h){if(!o){!u&&typeof console<"u"&&(u=!0,console.warn("nc-fx followClock: a shared clock needs { mapper } (AudioClockMapper) or { toAudioTime }; applying tempo changes at once"));return}if(!(!l||typeof l.timeAt!="function"||typeof h!="number")){var b=o(l.timeAt(h));return typeof b=="number"&&isFinite(b)?b:void 0}}function p(){var h=i&&l&&typeof l.beatAt=="function"?l.beatAt(i()):NaN;if(!isFinite(h)){var b=l&&typeof l.bpm=="number"?l.bpm:id(d,0);b>0&&e.setTempo(b);return}var $=id(d,h);$>0&&e.setTempo($);for(var k=d&&(d.points||d.tempoPoints)||[],M=0;M<k.length;M++){var x=k[M];if(x.beat>h&&x.bpm>0){var m=c(x.beat);m!==void 0&&e.setTempo(x.bpm,m)}}}var f=typeof e.setBeat=="function";function y(){var h=l&&l.meter,b=h&&typeof h.beatsPerBar=="number"?h.beatsPerBar:0;f&&b>=1&&typeof e.setBar=="function"&&e.setBar(b)}function g(h){if(!(!o||typeof h!="number"||!isFinite(h))){var b=o(h);return typeof b=="number"&&isFinite(b)?b:void 0}}function v(){if(f){if(y(),!l||!l.running){e.freeRun();return}var h=i&&typeof l.beatAt=="function"?l.beatAt(i()):NaN;isFinite(h)&&e.setBeat(h,c(h))}}return p(),v(),!t||typeof t.onChange!="function"?function(){}:t.onChange(function(h){h&&(h.kind==="tempo"&&h.bpm>0?e.setTempo(h.bpm,c(h.atBeat)):h.kind==="snapshot"?(p(),v()):h.kind==="start"?(p(),f&&typeof h.beat=="number"&&isFinite(h.beat)&&(y(),e.setBeat(h.beat,g(h.at)))):h.kind==="stop"&&f&&e.freeRun(g(h.at)))})}const Ea="/studio/assets/worklet-DUzKCFuV.js",r0=1,o0="https://nc-perform-api.psemme.workers.dev",i0=128*1024,s0=Object.freeze({"netcomposer.synth":"/synth/","netcomposer.rhythm":"/rhythm/","netcomposer.bass":"/bass/","netcomposer.nyx":"/nyx/","netcomposer.calliope":"/calliope/"}),l0=80,c0=40,d0=32,u0=8,p0=24,f0=/^[0-9a-z]{10}$/,h0=Object.freeze(["netcomposer.art","triki.art"]);function m0(e){if(typeof e!="string"||e.length>4096)return!1;try{const t=new URL(e);return t.protocol==="https:"&&h0.includes(t.hostname)}catch{return!1}}function bf(e){if(!e||typeof e!="object"||Array.isArray(e))return"A link needs an object.";const t=e;return t.v!==r0?"Unknown link version.":t.kind!=="preset"?"Only presets can be shared.":typeof t.format!="string"||!Object.hasOwn(s0,t.format)?"That instrument can't be shared yet.":!("data"in t)||t.data===null||typeof t.data!="object"?"The preset is empty.":t.fv!==void 0&&(typeof t.fv!="number"||!Number.isFinite(t.fv))?"Bad format version.":t.name!==void 0&&(typeof t.name!="string"||t.name.length>l0)?"The name is too long.":t.by!==void 0&&(typeof t.by!="string"||t.by.length>c0)?"The author name is too long.":t.from!==void 0&&!m0(t.from)?"Bad remix link.":t.category!==void 0&&(typeof t.category!="string"||!t.category||t.category.length>d0)?"Bad category.":t.tags!==void 0&&(!Array.isArray(t.tags)||t.tags.length>u0||!t.tags.every(n=>typeof n=="string"&&n.length>0&&n.length<=p0))?"Bad tags.":null}function g0(e){const t=e.replace(/-/g,"+").replace(/_/g,"/"),n=atob(t+"===".slice((t.length+3)%4)),a=new Uint8Array(n.length);for(let r=0;r<n.length;r++)a[r]=n.charCodeAt(r);return a}async function b0(e,t,n){const a=new Blob([e]).stream().pipeThrough(t).getReader(),r=[];let o=0;for(;;){const{done:d,value:u}=await a.read();if(d)break;if(o+=u.length,o>n)throw await a.cancel(),new Error("This link is too large.");r.push(u)}const i=new Uint8Array(o);let l=0;for(const d of r)i.set(d,l),l+=d.length;return i}async function y0(e){try{if(typeof e!="string"||!/^[A-Za-z0-9_-]+$/.test(e))return null;const t=await b0(g0(e),new DecompressionStream("deflate"),i0),n=JSON.parse(new TextDecoder().decode(t));return bf(n)?null:n}catch{return null}}function v0(e){const t=String(e||"").replace(/^#/,""),n=new URLSearchParams(t),a=n.get("p");if(a)return{kind:"inline",code:a};const r=n.get("s");return r&&f0.test(r)?{kind:"short",id:r}:null}async function w0(e,{api:t=o0,fetch:n=globalThis.fetch}={}){const a=v0(e);if(!a)return null;if(a.kind==="inline"){const i=await y0(a.code);return i?{envelope:i,link:a}:{error:"This link is broken."}}let r;try{r=await n(`${t}/api/share/${a.id}`)}catch{return{error:"Couldn't reach the link service. Check your connection."}}if(r.status===404)return{error:"This link doesn't exist."};if(!r.ok)return{error:"Couldn't open this link."};const o=await r.json().catch(()=>null);return o&&!bf(o)?{envelope:o,link:a}:{error:"This link is broken."}}const k0={"netcomposer.synth":{type:"astrid-synth",brand:"ASTRID"},"netcomposer.rhythm":{type:"petra-rhythm",brand:"PETRA"},"netcomposer.bass":{type:"olive-bass",brand:"OLIVE"},"netcomposer.nyx":{type:"nyx",brand:"NYX"},"netcomposer.calliope":{type:"calliope",brand:"CALLIOPE"}};function yf(e){const t=new URLSearchParams(String(e||"").replace(/^#/,""));if(!t.has("new"))return null;const n=t.get("p");if(n)return`#p=${n}`;const a=t.get("s");return a?`#s=${a}`:null}async function x0(e,t=w0){const n=yf(e);if(!n)return null;const a=await t(n);if(!a)return{error:"This link is broken."};if("error"in a)return a;const r=k0[a.envelope.format];return r?{type:r.type,envelope:a.envelope,name:a.envelope.name?.trim()||r.brand}:{error:"That instrument can't be added from a link yet."}}function $0(e){return{format:e.format,...e.fv!==void 0?{v:e.fv}:{},data:e.data}}const wi=1e-6;function S0(e){let t=null;const n=new Set,a=new Map,r=new Map;let o=null;const i=new Set;let l=0;const d=()=>{for(const p of[...n])try{p(t!==null)}catch{}},u=(p,f)=>{for(const[y,g]of[...p]){if(!g.on){g.start>=f-wi&&p.delete(y);continue}g.end>f&&(g.end=Math.max(g.start,f))}},c=(p,f)=>{const y=r.get(p);if(y)for(const[g,v]of y){const h=[];for(const b of v.values())b.on&&h.push({type:"note",id:b.id,beat:f===null?b.end:Math.min(b.end,f),on:!1,note:b.note,...i.has(p)&&!b.hand?{pattern:!0,via:p}:{}});v.clear(),h.length&&e.report(g,h)}};return{available:()=>t!==null,onAvailable(p){return n.add(p),()=>n.delete(p)},ask(p){if(!t)return!1;try{return t.ask(p)===!0}catch{return!1}},cancel(p){try{t?.cancel(p)}catch{}},undo(p){try{t?.undo(p)}catch{}},onStatus(p,f){const y=a.get(p)??new Set;return y.add(f),a.set(p,y),()=>y.delete(f)},handle(p){return t=p,d(),()=>{if(t===p){t=null;for(const f of[...r.keys()])c(f,e.nowBeat()),r.delete(f);d()}}},status(p,f){for(const y of[...a.get(p)??[]])try{y({...f})}catch{}},tap(p,f){if(f){r.has(p)||r.set(p,new Map),i.delete(p);return}c(p,e.nowBeat()),r.delete(p)},tapAll(p,f=""){if(p){o={except:f};return}o=null;for(const y of[...i])c(y,e.nowBeat()),r.delete(y);i.clear()},delivered(p,f){if(f.kind==="audition"){const v=e.nowBeat();if(!o||f.source===o.except||v===null)return;r.has(f.source)||(r.set(f.source,new Map),i.add(f.source));const h=r.get(f.source),b=h.get(p)??new Map;h.set(p,b);for(const k of b.values())k.hand&&(k.end=Math.min(k.end,Math.max(k.start,v)));const $=f.holdSec*(e.beatsPerSec?.()??2);for(const k of f.events)b.set(`aud${++l}`,{id:`rec${l}`,note:k.note,velocity:Math.min(1,Math.max(.01,k.velocity)),start:v,end:v+$,on:!1,hand:!0});return}if(f.kind!=="notes"&&f.kind!=="off")return;if(o&&f.source!==o.except&&!r.has(f.source)){if(f.kind!=="notes")return;r.set(f.source,new Map),i.add(f.source)}const y=r.get(f.source);if(!y)return;const g=y.get(p)??new Map;if(y.set(p,g),f.kind==="off"){const v=e.nowBeat(),h=typeof f.atBeat=="number"?f.atBeat:v??Number.POSITIVE_INFINITY;u(g,h);return}for(const v of f.events)g.has(v.id)||v.lengthBeats>0&&g.set(v.id,{id:`rec${++l}`,note:v.note,velocity:Math.min(1,Math.max(.01,v.velocity)),start:v.startBeat,end:v.startBeat+v.lengthBeats,on:!1})},tick(){if(!r.size)return;const p=e.nowBeat();if(p!==null)for(const[f,y]of r){const g=i.has(f)?{pattern:!0,via:f}:{};for(const[v,h]of y){const b=[];for(const[$,k]of[...h])!k.on&&k.start<=p+wi&&(k.on=!0,b.push({type:"note",id:k.id,beat:k.start,on:!0,note:k.note,velocity:k.velocity,...k.hand?{}:g})),k.on&&k.end<=p+wi&&(b.push({type:"note",id:k.id,beat:k.end,on:!1,note:k.note,...k.hand?{}:g}),h.delete($));b.length&&e.report(v,b)}}},tapped:()=>[...r.keys()]}}var A0="nc-ui",E0={color:{paper:"#F5F5F5",ink:"#242424","ink-label":"#242424",white:"#FFFFFF",ivory:"#FBFBFB",surf:"#EAEAEA",accent:"#003153","accent-wash":"rgba(0,49,83,0.07)","astrid-orange":"#EB512E","petra-blue":"#0A94D6","olive-green":"#8A9230","hacks-grey":"#8C8C8C","lucy-purple":"#9B30FF","calliope-pink":"#FC409F","aria-magma":"#FF2A3D","vane-indigo":"#3A2FB0","ramp-1":"#B5B5B5","ramp-2":"#9E9E9E","ramp-3":"#878787","ramp-4":"#707070","ramp-5":"#5A5A5A","ramp-6":"#434343","ramp-7":"#2C2C2C","looper-gray":"#3F4448","triki-charcoal":"#2E2E2E","nyx-amber":"#BF8001","paper-bright":"#FCFCFC","accent-pad":"#1A6193","accent-velocity-min":"#477399","strip-3":"#E9E9E9","strip-4":"#E4E4E4","strip-5":"#DFDFDF","strip-6":"#DADADA","strip-7":"#D5D5D5","strip-8":"#D0D0D0","shade-1":"#F3F3F3","shade-2":"#EEEEEE","shade-3":"#E9E9E9","shade-4":"#E4E4E4","shade-5":"#FAFAFA","shade-6":"#EDEDED","shade-7":"#E0E0E0","shade-8":"#D3D3D3","sub-0":"#595959","sub-1":"#575757","sub-2":"#555555","sub-3":"#535353","sub-4":"#515151","div-0":"#DDDDDD","div-1":"#F2F2F2","div-2":"#E5E5E5","div-3":"#D8D8D8","div-4":"#CCCCCC",drawer:"#F1F1F1","mf-1":"#F2F2F2","mf-2":"#EFEFEF","mf-3":"#ECECEC","mf-4":"#E8E8E8","skeleton-hi":"#F0F0F0","map-off":"#9F9F9F",red:"hsl(8 55% 44%)","red-soft":"hsl(8 55% 44% / .5)","red-tension":"#A04A3F",amber:"#9A6B34","amber-stale":"hsl(38 50% 38%)",slate:"#56688C",plum:"#774A84","filter-blue":"#3E6FB0","filter-accent":"#315873","filter-red":"#B8443A","eq-blue-gray":"#B3C2D2","tw-gray-50":"oklch(98.5% 0.002 247.839)","tw-gray-100":"oklch(96.7% 0.003 264.542)","tw-gray-600":"oklch(44.6% 0.03 256.802)","tw-gray-700":"oklch(37.3% 0.034 259.733)","tw-gray-800":"oklch(27.8% 0.033 256.848)","tw-gray-900":"oklch(21% 0.034 264.665)","tw-red-500":"oklch(63.7% 0.237 25.331)","tw-red-600":"oklch(57.7% 0.245 27.325)","tw-red-700":"oklch(50.5% 0.213 27.518)","tw-red-50":"oklch(97.1% 0.013 17.38)","tw-red-300":"oklch(80.8% 0.114 19.571)","tw-red-400":"oklch(70.4% 0.191 22.216)",black:"#000000"}},bl={"surface-page":"#F5F5F5",text:"#242424","text-sub":"#595959","brand-ink":"#2E2E2E",divider:"#DDDDDD","surface-raised":"#EAEAEA",accent:"#003153","accent-tint":"#D8DDE2","accent-soft":"rgba(0,49,83,0.1)","accent-faint":"rgba(0,49,83,0.35)","on-accent":"#F5F5F5",danger:"hsl(8 55% 44%)","danger-soft":"hsl(8 55% 44% / .5)",warning:"#9A6B34","warning-text":"hsl(38 50% 38%)","module-bg-adjacent-1":"#F3F3F3","module-bg-adjacent-2":"#EEEEEE","module-bg-adjacent-3":"#E9E9E9","module-bg-adjacent-4":"#E4E4E4","module-bg-stack-1":"#FAFAFA","module-bg-stack-2":"#EDEDED","module-bg-stack-3":"#E0E0E0","module-bg-stack-4":"#D3D3D3","module-sub-stack-1":"#575757","module-sub-stack-2":"#555555","module-sub-stack-3":"#535353","module-sub-stack-4":"#515151","module-div-stack-1":"#F2F2F2","module-div-stack-2":"#E5E5E5","module-div-stack-3":"#D8D8D8","module-div-stack-4":"#CCCCCC","module-pad":"24px","module-pad-y-desktop":"28px","module-pad-x-desktop":"32px","module-pad-x-slim":"14px","module-slim-column":"120px","stack-card-pad-y":"20px","section-gap":"48px","section-rule-gap":"40px","font-ui":"'Inter', 'Geist', sans-serif","font-readout":"'IBM Plex Mono', monospace","title-size":"24px","title-size-slim":"18px","title-weight":"400","title-tracking":"-.01em","label-size":"11px","label-weight":"500","label-tracking":".14em","readout-size":"12px","readout-size-small":"11px","body-size":"13px","slider-track":"#DDDDDD","slider-progress":"#003153","slider-thumb":"#242424","slider-thumb-size":"11px","focus-ring":"#003153",playhead:"#003153","playhead-width":"2px","playhead-offset":"1px","slot-size":"14px","slot-span":"60px","slot-block":"48px","beat-gap":"8px","row-inset":"8px","marker-width":"4px","slot-radius":"2px","slot-gap":"2px","slot-font-size":"9px","slot-filled-bg":"#EAEAEA","slot-active-bg":"#003153","slot-active-ink":"#F5F5F5","slot-dot":"3px","slot-dot-playing":"5px","sparkle-size":"14px","sparkle-icon-size":"12px","label-on-fill-dark":"#242424","label-on-fill-light":"#FFFFFF","skeleton-highlight":"#F0F0F0","transition-feedback":".15s","motion-fade":".2s","motion-fade-easing":"ease","motion-fade-out":".25s","motion-fade-out-easing":"ease-out","motion-slide":".22s","motion-slide-easing":"ease-out","motion-press-easing":"ease-out","motion-thumb":".15s","motion-thumb-easing":"ease","motion-meter-rise":"0s","motion-meter-fall":".2s","motion-meter-easing":"linear","motion-meter-hold":"1.5s","meter-fill":"#1A6193","meter-peak":"rgba(26,97,147,0.4)","meter-hold-mark":"#003153","meter-clip":"hsl(8 55% 44%)","meter-track":"#DDDDDD","meter-width":"8px","clip-size":"6px","fx-level-bar":"3px","fx-level-height":"20px","fx-level-fold-length":"48px","fx-level-in":"#1A6193","fx-level-out":"#003153","fx-level-hot":"#EB512E","fader-height":"148px","fader-cap-width":"28px","fader-cap-height":"14px","fader-cap":"#242424","fader-cap-line":"#F5F5F5","fader-cap-master":"#003153","strip-bg":"#F3F3F3","strip-alt-bg":"#EEEEEE","strip-shade-1":"#F3F3F3","strip-shade-2":"#EEEEEE","strip-shade-3":"#E9E9E9","strip-shade-4":"#E4E4E4","strip-shade-5":"#DFDFDF","strip-shade-6":"#DADADA","strip-shade-7":"#D5D5D5","strip-shade-8":"#D0D0D0","strip-divider":"#DDDDDD","strip-hacks-text":"#8C8C8C","fader-track":"rgba(36,36,36,0.25)","strip-width":"88px","strip-width-master":"112px","fx-card-width":"232px","strip-fold-width":"40px","eq-graph-height":"168px","eq-graph-height-max":"248px","level-steps-height":"96px","level-steps-height-max":"192px","level-steps-curve":"#003153","level-steps-bar":"rgba(0,49,83,0.14)","level-steps-free":"#56688C","eq-node-size":"8px","eq-graph-bg":"#FCFCFC","eq-curve":"#003153","eq-fill":"#3E6FB0","eq-grid":"#DDDDDD","eq-spectrum":"#56688C","eq-band-1":"#8A9230","eq-band-2":"#EB512E","eq-band-3":"#0A94D6","eq-band-4":"#9B30FF","eq-band-5":"#BF8001","eq-panel-layer":"10","fx-fold-width":"120px","fx-fold-width-slim":"60px","head-margin-compact":"12px","scale-size":"9px","focus-width":"1px","focus-width-strong":"2px","target-min":"44px","target-min-coarse":"44px",hairline:"1px","rule-strong":"2px","trigger-dot":"6px","filter-lowpass":"#3E6FB0","filter-highpass":"#315873","filter-bandpass":"#B8443A","curve-stroke":"1.5","trace-stroke":"1.25","grid-stroke":"1","toast-bg":"#242424","toast-text":"#F5F5F5","toast-action":"#FFFFFF","toast-font-size":"12px","toast-pad-x":"16px","toast-gap":"8px","toast-radius":"2px","toast-offset":"16px","toast-anchor-gap":"8px","toast-target":"44px","move-size":"32px","move-icon":"16px","move-gap":"4px","move-row-gap":"8px","move-label-width":"64px","on-danger":"#F5F5F5","dialog-scrim":"rgba(36,36,36,0.35)","fill-rack":"#E2E2E2","fill-panel":"#FCFCFC","fill-cell":"#E4E4E4","fill-radius":"6px","fill-cell-radius":"3px","fill-gutter":"4px","dialog-width":"320px","dialog-pad":"16px","dialog-gap":"12px","dialog-button-gap":"8px","dialog-radius":"2px","dialog-leading":"1.35","module-gap":"8px","control-gap":"4px","header-gap":"12px","head-margin":"32px","name-width":"48px","slider-pitch":"20px","knob-size":"20px","display-height":"96px","button-tracking":".2em","button-pad-y":"12px","fx-name-weight":"700","label-leading":"1.35","motion-press":".1s","control-weight":"400","tab-size":"12px","tab-pad-y":"6px","tab-mark":"2px","select-pad-end":"18px","select-mark":"8px","select-mark-h":"4px","select-mark-inset":"3px","page-head-layer":"20","page-head-bg":"#FCFCFC","instrument-astrid":"#EB512E","instrument-petra":"#0A94D6","instrument-olive":"#8A9230","instrument-lucy":"#9B30FF","instrument-nyx":"#BF8001","instrument-calliope":"#FC409F","instrument-looper":"#3F4448","slider-ramp-1":"#B5B5B5","slider-ramp-2":"#9E9E9E","slider-ramp-3":"#878787","slider-ramp-4":"#707070","slider-ramp-5":"#5A5A5A","slider-ramp-6":"#434343","slider-ramp-7":"#2C2C2C","instrument-vane":"#3A2FB0","instrument-aria":"#FF2A3D","page-title-size":"15px","page-title-tracking":".28em","page-sub-size":"14px","page-sub-gap":"8px","page-action-gap":"24px","page-pad-x":"24px","page-pad-x-md":"48px","page-pad-x-xl":"64px","page-pad-y":"32px","page-pad-y-md":"48px","page-head-gap":"32px","page-head-gap-md":"48px","page-body-gap":"16px","page-body-gap-lg":"48px"},Wr={synth:{"key-white":"#FBFBFB","key-black":"#242424","key-hint-on-dark":"#F5F5F5","key-held-base":"#FFFFFF","keybed-height":"64px","curve-label-font":"monospace","curve-label-size":"8px","slim-curve-width":"48px"},meaning:{"area-1":"#F2F2F2","area-2":"#EFEFEF","area-3":"#ECECEC","area-4":"#E8E8E8",intimacy:"#003153",energy:"#9A6B34",tension:"#A04A3F",ambiguity:"#56688C",movement:"#774A84",highlight:"rgba(0,49,83,0.07)"},situation:{"drawer-bg":"#F1F1F1","drawer-width":"600px","map-marker-off":"#9F9F9F","chart-tick-size":"10px","chart-tooltip-size":"11px"},rhythm:{"step-cell-off":"#F5F5F5","step-cell-on":"#1A6193","step-cell-ink":"#F5F5F5","step-cell-accent":"#242424","step-cell-size":"14px","step-gap":"2px",playhead:"#003153","track-mute":"#595959","track-solo":"#003153","velocity-bar":"#003153","velocity-min":"#477399","velocity-max":"#003153","accent-mark":"#F5F5F5","accent-mark-size":"3px","step-mark-size":"9px","step-mark-inset":"2px","bar-accent":"#242424","lane-1":"#242424","lane-2":"#003153","lane-3":"#9A6B34","lane-4":"#595959","sparkle-gap":"6px","morph-max":"40px","morph-min":"24px","morph-readout":"34px","brand-size":"15px","brand-tracking":".28em","brand-weight":"500","brand-sub-size":"14px","brand-sub-gap":"8px"}},M0={"surprise-fill":"#EAEAEA","surprise-ink":"#242424","surprise-on":"#003153","surprise-on-ink":"#F5F5F5","velocity-fill":"#1A6193"},Zt={"label-min-contrast":4.5,"surprise-saturation":[.85,1],"surprise-lightness":[.5,.6],"surprise-min-hue-gap":60,"surprise-on-lightness":.27,"surprise-on-max-saturation":.75,"velocity-range":[.05,1],"toast-duration":5500},T0={light:{color:E0.color,semantic:bl,component:Wr,runtime:M0},dark:{color:{paper:"#1E1D1C",ink:"#E8E7E6","ink-label":"#242424",white:"#FFFFFF",ivory:"#CFCECD",surf:"#4C4B4A",accent:"#77B5E2","accent-wash":"rgba(119,181,226,0.07)","astrid-orange":"#EB512E","petra-blue":"#5AC4F7","olive-green":"#9CA536","hacks-grey":"#8C8C8C","lucy-purple":"#B566FF","calliope-pink":"#FD7CBD","aria-magma":"#FF2A3D","vane-indigo":"#8F86F0","ramp-1":"#5C5C5C","ramp-2":"#707070","ramp-3":"#868686","ramp-4":"#9C9C9C","ramp-5":"#B3B3B3","ramp-6":"#C9C9C9","ramp-7":"#E0E0E0","looper-gray":"#A9AFB4","triki-charcoal":"#BFBEBD","nyx-amber":"#FEAA02","paper-bright":"#1A1918","accent-pad":"#4B91C3","accent-velocity-min":"#5A8FB5","strip-3":"#343332","strip-4":"#373635","strip-5":"#3A3938","strip-6":"#3D3C3B","strip-7":"#403F3E","strip-8":"#434241","shade-1":"#272625","shade-2":"#302F2E","shade-3":"#393837","shade-4":"#424140","shade-5":"#191817","shade-6":"#262524","shade-7":"#333231","shade-8":"#403F3E","sub-0":"#AFAEAD","sub-1":"#AFAEAD","sub-2":"#939291","sub-3":"#A1A09F","sub-4":"#B1B0AF","div-0":"#4F4E4D","div-1":"#242322","div-2":"#31302F","div-3":"#3E3D3C","div-4":"#4B4A49",drawer:"#222120","mf-1":"#21201F","mf-2":"#242322","mf-3":"#272625","mf-4":"#2B2A29","skeleton-hi":"#292827","map-off":"#6F6E6D",red:"#DD7D6E","red-soft":"rgba(221, 125, 110, 0.5)","red-tension":"#D18075",amber:"#CC985C","amber-stale":"#D3AC69",slate:"#90A0C1",plum:"#BB93C8","filter-blue":"#6E9CD8","filter-accent":"#6597BA","filter-red":"#DC746A","eq-blue-gray":"#B3C2D2","tw-gray-50":"#1B1A19","tw-gray-100":"#232221","tw-gray-600":"#A6A5A4","tw-gray-700":"#BFBEBD","tw-gray-800":"#D5D4D3","tw-gray-900":"#E8E7E6","tw-red-500":"#ED645A","tw-red-600":"#EB7870","tw-red-700":"#EA8C86","tw-red-50":"#351E1D","tw-red-300":"#853832","tw-red-400":"#CC3D33",black:"#000000"},semantic:{"surface-page":"#1E1D1C",text:"#E8E7E6","text-sub":"#AFAEAD","brand-ink":"#BFBEBD",divider:"#4F4E4D","surface-raised":"#4C4B4A",accent:"#77B5E2","accent-tint":"#292F34","accent-soft":"rgba(119,181,226,0.1)","accent-faint":"rgba(119,181,226,0.35)","on-accent":"#1E1D1C",danger:"#DD7D6E","danger-soft":"rgba(221, 125, 110, 0.5)",warning:"#CC985C","warning-text":"#D3AC69","module-bg-adjacent-1":"#272625","module-bg-adjacent-2":"#302F2E","module-bg-adjacent-3":"#393837","module-bg-adjacent-4":"#424140","module-bg-stack-1":"#191817","module-bg-stack-2":"#262524","module-bg-stack-3":"#333231","module-bg-stack-4":"#403F3E","module-sub-stack-1":"#AFAEAD","module-sub-stack-2":"#939291","module-sub-stack-3":"#A1A09F","module-sub-stack-4":"#B1B0AF","module-div-stack-1":"#242322","module-div-stack-2":"#31302F","module-div-stack-3":"#3E3D3C","module-div-stack-4":"#4B4A49","module-pad":"24px","module-pad-y-desktop":"28px","module-pad-x-desktop":"32px","module-pad-x-slim":"14px","module-slim-column":"120px","stack-card-pad-y":"20px","section-gap":"48px","section-rule-gap":"40px","font-ui":"'Inter', 'Geist', sans-serif","font-readout":"'IBM Plex Mono', monospace","title-size":"24px","title-size-slim":"18px","title-weight":"400","title-tracking":"-.01em","label-size":"11px","label-weight":"500","label-tracking":".14em","readout-size":"12px","readout-size-small":"11px","body-size":"13px","slider-track":"#4F4E4D","slider-progress":"#77B5E2","slider-thumb":"#E8E7E6","slider-thumb-size":"11px","focus-ring":"#77B5E2",playhead:"#77B5E2","playhead-width":"2px","playhead-offset":"1px","slot-size":"14px","slot-span":"60px","slot-block":"48px","beat-gap":"8px","row-inset":"8px","marker-width":"4px","slot-radius":"2px","slot-gap":"2px","slot-font-size":"9px","slot-filled-bg":"#4C4B4A","slot-active-bg":"#77B5E2","slot-active-ink":"#1E1D1C","slot-dot":"3px","slot-dot-playing":"5px","sparkle-size":"14px","sparkle-icon-size":"12px","label-on-fill-dark":"#242424","label-on-fill-light":"#FFFFFF","skeleton-highlight":"#292827","transition-feedback":".15s","motion-fade":".2s","motion-fade-easing":"ease","motion-fade-out":".25s","motion-fade-out-easing":"ease-out","motion-slide":".22s","motion-slide-easing":"ease-out","motion-press-easing":"ease-out","motion-thumb":".15s","motion-thumb-easing":"ease","motion-meter-rise":"0s","motion-meter-fall":".2s","motion-meter-easing":"linear","motion-meter-hold":"1.5s","meter-fill":"#77B5E2","meter-peak":"rgba(75,145,195,0.4)","meter-hold-mark":"#77B5E2","meter-clip":"#DD7D6E","meter-track":"#4F4E4D","meter-width":"8px","clip-size":"6px","fx-level-bar":"3px","fx-level-height":"20px","fx-level-fold-length":"48px","fx-level-in":"#4B91C3","fx-level-out":"#77B5E2","fx-level-hot":"#EB512E","fader-height":"148px","fader-cap-width":"28px","fader-cap-height":"14px","fader-cap":"#E8E7E6","fader-cap-line":"#1E1D1C","fader-cap-master":"#77B5E2","strip-bg":"#272625","strip-alt-bg":"#302F2E","strip-shade-1":"#272625","strip-shade-2":"#302F2E","strip-shade-3":"#343332","strip-shade-4":"#373635","strip-shade-5":"#3A3938","strip-shade-6":"#3D3C3B","strip-shade-7":"#403F3E","strip-shade-8":"#434241","strip-divider":"#4F4E4D","strip-hacks-text":"#8C8C8C","fader-track":"rgba(232,231,230,0.25)","strip-width":"88px","strip-width-master":"112px","fx-card-width":"232px","strip-fold-width":"40px","eq-graph-height":"168px","eq-graph-height-max":"248px","level-steps-height":"96px","level-steps-height-max":"192px","level-steps-curve":"#77B5E2","level-steps-bar":"rgba(119,181,226,0.14)","level-steps-free":"#90A0C1","eq-node-size":"8px","eq-graph-bg":"#1A1918","eq-curve":"#B3C2D2","eq-fill":"#B3C2D2","eq-grid":"#4F4E4D","eq-spectrum":"#90A0C1","eq-band-1":"#9CA536","eq-band-2":"#EB512E","eq-band-3":"#5AC4F7","eq-band-4":"#B566FF","eq-band-5":"#FEAA02","eq-panel-layer":"10","fx-fold-width":"120px","fx-fold-width-slim":"60px","head-margin-compact":"12px","scale-size":"9px","focus-width":"1px","focus-width-strong":"2px","target-min":"44px","target-min-coarse":"44px",hairline:"1px","rule-strong":"2px","trigger-dot":"6px","filter-lowpass":"#6E9CD8","filter-highpass":"#6597BA","filter-bandpass":"#DC746A","curve-stroke":"1.5","trace-stroke":"1.25","grid-stroke":"1","toast-bg":"#403F3E","toast-text":"#E8E7E6","toast-action":"#FFFFFF","toast-font-size":"12px","toast-pad-x":"16px","toast-gap":"8px","toast-radius":"2px","toast-offset":"16px","toast-anchor-gap":"8px","toast-target":"44px","move-size":"32px","move-icon":"16px","move-gap":"4px","move-row-gap":"8px","move-label-width":"64px","on-danger":"#1E1D1C","dialog-scrim":"rgba(0,0,0,0.55)","fill-rack":"#141312","fill-panel":"#2C2B2A","fill-cell":"#383736","fill-radius":"6px","fill-cell-radius":"3px","fill-gutter":"4px","dialog-width":"320px","dialog-pad":"16px","dialog-gap":"12px","dialog-button-gap":"8px","dialog-radius":"2px","dialog-leading":"1.35","module-gap":"8px","control-gap":"4px","header-gap":"12px","head-margin":"32px","name-width":"48px","slider-pitch":"20px","knob-size":"20px","display-height":"96px","button-tracking":".2em","button-pad-y":"12px","fx-name-weight":"700","label-leading":"1.35","motion-press":".1s","control-weight":"400","tab-size":"12px","tab-pad-y":"6px","tab-mark":"2px","select-pad-end":"18px","select-mark":"8px","select-mark-h":"4px","select-mark-inset":"3px","page-head-layer":"20","page-head-bg":"#1A1918","instrument-astrid":"#EB512E","instrument-petra":"#5AC4F7","instrument-olive":"#9CA536","instrument-lucy":"#B566FF","instrument-nyx":"#FEAA02","instrument-calliope":"#FD7CBD","instrument-looper":"#A9AFB4","slider-ramp-1":"#5C5C5C","slider-ramp-2":"#707070","slider-ramp-3":"#868686","slider-ramp-4":"#9C9C9C","slider-ramp-5":"#B3B3B3","slider-ramp-6":"#C9C9C9","slider-ramp-7":"#E0E0E0","instrument-vane":"#8F86F0","instrument-aria":"#FF2A3D","page-title-size":"15px","page-title-tracking":".28em","page-sub-size":"14px","page-sub-gap":"8px","page-action-gap":"24px","page-pad-x":"24px","page-pad-x-md":"48px","page-pad-x-xl":"64px","page-pad-y":"32px","page-pad-y-md":"48px","page-head-gap":"32px","page-head-gap-md":"48px","page-body-gap":"16px","page-body-gap-lg":"48px"},component:{synth:{"key-white":"#CFCECD","key-black":"#0F0E0D","key-hint-on-dark":"#E8E7E6","key-held-base":"#FFFFFF","keybed-height":"64px","curve-label-font":"monospace","curve-label-size":"8px","slim-curve-width":"48px"},meaning:{"area-1":"#21201F","area-2":"#242322","area-3":"#272625","area-4":"#2B2A29",intimacy:"#77B5E2",energy:"#CC985C",tension:"#D18075",ambiguity:"#90A0C1",movement:"#BB93C8",highlight:"rgba(119,181,226,0.07)"},situation:{"drawer-bg":"#222120","drawer-width":"600px","map-marker-off":"#6F6E6D","chart-tick-size":"10px","chart-tooltip-size":"11px"},rhythm:{"step-cell-off":"#1E1D1C","step-cell-on":"#4B91C3","step-cell-ink":"#1E1D1C","step-cell-accent":"#E8E7E6","step-cell-size":"14px","step-gap":"2px",playhead:"#77B5E2","track-mute":"#AFAEAD","track-solo":"#77B5E2","velocity-bar":"#77B5E2","velocity-min":"#5A8FB5","velocity-max":"#77B5E2","accent-mark":"#1E1D1C","accent-mark-size":"3px","step-mark-size":"9px","step-mark-inset":"2px","bar-accent":"#E8E7E6","lane-1":"#E8E7E6","lane-2":"#77B5E2","lane-3":"#CC985C","lane-4":"#AFAEAD","sparkle-gap":"6px","morph-max":"40px","morph-min":"24px","morph-readout":"34px","brand-size":"15px","brand-tracking":".28em","brand-weight":"500","brand-sub-size":"14px","brand-sub-gap":"8px"}},runtime:{"surprise-fill":"#4C4B4A","surprise-ink":"#E8E7E6","surprise-on":"#77B5E2","surprise-on-ink":"#1E1D1C","velocity-fill":"#4B91C3"}}},Yr=[{id:"prussian",name:"Prussian",about:"True greys and Prussian blue.",default:!0,swatch:{light:{paper:"#F5F5F5",surf:"#EAEAEA",accent:"#003153"},dark:{paper:"#1E1D1C",surf:"#4C4B4A",accent:"#77B5E2"}}},{id:"graphite",name:"Graphite",about:"Pure mono: only the instruments carry colour.",swatch:{light:{paper:"#F5F5F5",surf:"#EAEAEA",accent:"#2E2E2E"},dark:{paper:"#1D1D1D",surf:"#4B4B4B",accent:"#D9D9D9"}}},{id:"oxide",name:"Oxide",about:"Warm stone grey with a tape-oxide brown accent.",swatch:{light:{paper:"#F7F5F3",surf:"#ECE9E7",accent:"#5E3420"},dark:{paper:"#211C18",surf:"#504A45",accent:"#C9997A"}}},{id:"steel",name:"Steel",about:"Cool charcoal with a steel-blue accent.",swatch:{light:{paper:"#F3F5F8",surf:"#E8EAED",accent:"#2F5878"},dark:{paper:"#181E24",surf:"#454C54",accent:"#8FB4D6"}}},{id:"verdigris",name:"Verdigris",about:"Cool blue-grey like weathered copper, with a deep teal accent.",swatch:{light:{paper:"#F2F6F7",surf:"#E6EBEC",accent:"#0C4C56"},dark:{paper:"#161F21",surf:"#434E4F",accent:"#60B0BE"}}}],wa=e=>`--${A0}-${e}`,Xr="data-nc-theme",cs="nc-ui-theme-change",L0=Object.freeze(["system","light","dark"]),C0="netcomposer.studio.theme.v1",I0="(prefers-color-scheme: dark)",na=e=>e?.documentElement??null,vf=e=>e?.defaultView?.matchMedia?.(I0)??null,yl=e=>e==="light"||e==="dark"?e:"system";function N0(e=globalThis.document){return yl(na(e)?.getAttribute(Xr))}function ja(e=globalThis.document){let t=N0(e);return t!=="system"?t:vf(e)?.matches?"dark":"light"}function vl(e,t=globalThis.document){let n=na(t);if(!n)return"light";let a=yl(e);a==="system"?n.removeAttribute(Xr):n.setAttribute(Xr,a);let r=ja(t),o=t.defaultView?.CustomEvent;return o&&t.dispatchEvent(new o(cs,{detail:{choice:a,theme:r}})),r}var Jr="data-nc-skin",ds="data-nc-fill",F0="nc-ui-look-change",Qr=Yr,Yn=(Yr.find(e=>e.default)??Yr[0])?.id??"prussian",P0="netcomposer.studio.skin.v1",D0="netcomposer.studio.fill.v1",Va=e=>Yr.some(t=>t.id===e)?e:Yn;function wf(e=globalThis.document){return Va(na(e)?.getAttribute(Jr))}function R0(e=globalThis.document){return na(e)?.hasAttribute(ds)??!1}function wl(e={},t=globalThis.document){let n=na(t);if(!n)return{skin:Yn,fill:!1};if("skin"in e){let o=Va(e.skin);o===Yn?n.removeAttribute(Jr):n.setAttribute(Jr,o)}"fill"in e&&(e.fill?n.setAttribute(ds,""):n.removeAttribute(ds));let a={skin:wf(t),fill:R0(t)},r=t.defaultView?.CustomEvent;return r&&t.dispatchEvent(new r(F0,{detail:a})),a}function kl(e,t=globalThis.document){let n=na(t);if(!n)return()=>{};let a=()=>`${ja(t)} ${wf(t)}`,r=a(),o=()=>{let u=a();u!==r&&(r=u,e(ja(t)))},i=t.defaultView?.MutationObserver,l=i?new i(o):null;l?.observe(n,{attributes:!0,attributeFilter:[Xr,Jr]});let d=vf(t);return d?.addEventListener?.("change",o),t.addEventListener(cs,o),()=>{l?.disconnect(),d?.removeEventListener?.("change",o),t.removeEventListener(cs,o)}}var us=bl["label-on-fill-dark"],sd=bl["label-on-fill-light"],O0=Zt["label-min-contrast"],z0=/^#[0-9a-f]{6}$/i,B0=e=>typeof e=="string"&&z0.test(e),Fr=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,"0");function ld(e,t,n){e=(e%360+360)%360,t=Math.max(0,Math.min(1,t)),n=Math.max(0,Math.min(1,n));let a=t*Math.min(n,1-n),r=o=>{let i=(o+e/30)%12;return n-a*Math.max(-1,Math.min(i-3,9-i,1))};return`#${Fr(r(0)*255)}${Fr(r(8)*255)}${Fr(r(4)*255)}`}function kf(e){let[t,n,a]=[1,3,5].map(u=>parseInt(e.slice(u,u+2),16)/255),r=Math.max(t,n,a),o=Math.min(t,n,a),i=(r+o)/2,l=r-o;if(!l)return{h:0,s:0,l:i};let d=l/(1-Math.abs(2*i-1));return{h:((r===t?60*((n-a)/l%6):r===n?60*((a-t)/l+2):60*((t-n)/l+4))+360)%360,s:d,l:i}}function cd(e){let[t,n,a]=[1,3,5].map(r=>{let o=parseInt(e.slice(r,r+2),16)/255;return o<=.03928?o/12.92:((o+.055)/1.055)**2.4});return .2126*t+.7152*n+.0722*a}function ps(e,t){let[n,a]=[cd(e),cd(t)].sort((r,o)=>o-r);return(n+.05)/(a+.05)}var Zr=e=>ps(e,us)>=ps(e,sd)?us:sd;function xf(e,t,n,a=O0){let r=ld(e,t,n),o=Zr(r)===us?1:-1;for(let i=0;i<40&&ps(r,Zr(r))<a;i++)n+=o*.01,r=ld(e,t,n);return r}function _0(e){let{h:t,s:n}=kf(e),a=xf(t,Math.min(n,Zt["surprise-on-max-saturation"]),Zt["surprise-on-lightness"]);return{fill:e,ink:Zr(e),on:a,onInk:Zr(a)}}var q0=(e,t)=>{let n=Math.abs(e-t)%360;return Math.min(n,360-n)};function j0(e,t=Math.random){let[n,a]=Zt["surprise-saturation"],[r,o]=Zt["surprise-lightness"],i=Zt["surprise-min-hue-gap"],l=B0(e)?kf(e).h:null,d=t()*360;return l!==null&&q0(d,l)<i&&(d=(l+i+t()*(360-2*i))%360),xf(d,n+t()*(a-n),r+t()*(o-r))}function V0(e){if(!e)return null;let t=_0(e);return{[wa("surprise-fill")]:t.fill,[wa("surprise-ink")]:t.ink,[wa("surprise-on")]:t.on,[wa("surprise-on-ink")]:t.onInk}}var H0=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,U0=e=>e<=.0031308?12.92*e:1.055*e**(1/2.4)-.055;function dd(e){let[t,n,a]=[1,3,5].map(l=>H0(parseInt(e.slice(l,l+2),16)/255)),r=Math.cbrt(.4122214708*t+.5363325363*n+.0514459929*a),o=Math.cbrt(.2119034982*t+.6806995451*n+.1073969566*a),i=Math.cbrt(.0883024619*t+.2817188376*n+.6299787005*a);return[.2104542553*r+.793617785*o-.0040720468*i,1.9779984951*r-2.428592205*o+.4505937099*i,.0259040371*r+.7827717662*o-.808675766*i]}function G0([e,t,n]){let a=(e+.3963377774*t+.2158037573*n)**3,r=(e-.1055613458*t-.0638541728*n)**3,o=(e-.0894841775*t-1.291485548*n)**3;return`#${[4.0767416621*a-3.3077115913*r+.2309699292*o,-1.2684380046*a+2.6097574011*r-.3413193965*o,-.0041960863*a-.7034186147*r+1.707614701*o].map(i=>Fr(U0(Math.max(0,Math.min(1,i)))*255)).join("")}`.toUpperCase()}var K0=Zt["velocity-range"],$f={min:Wr.rhythm["velocity-min"],max:Wr.rhythm["velocity-max"]},ud=Object.fromEntries(Object.entries(T0).map(([e,t])=>[e,{min:t.component.rhythm["velocity-min"],max:t.component.rhythm["velocity-max"],ink:t.component.rhythm["step-cell-ink"]}]));function W0(e,t=$f){let[n,a]=K0,r=Number.isFinite(e)?Math.max(n,Math.min(a,e)):n,o=(r-n)/(a-n),i=t.ink??Wr.rhythm["step-cell-ink"];if(o<=0)return{velocity:r,t:0,fill:t.min.toUpperCase(),ink:i};if(o>=1)return{velocity:r,t:1,fill:t.max.toUpperCase(),ink:i};let l=dd(t.min),d=dd(t.max);return{velocity:r,t:o,fill:G0(l.map((u,c)=>u+(d[c]-u)*o)),ink:i}}function pd(e,t=$f){return{[wa("velocity-fill")]:W0(e,t).fill}}var Y0={renames:[{old:"--nc-ui-key-white",new:"--nc-synth-key-white",js_old:"semantic['key-white']",js_new:"component.synth['key-white']"},{old:"--nc-ui-key-black",new:"--nc-synth-key-black",js_old:"semantic['key-black']",js_new:"component.synth['key-black']"},{old:"--nc-ui-key-hint-on-dark",new:"--nc-synth-key-hint-on-dark",js_old:"semantic['key-hint-on-dark']",js_new:"component.synth['key-hint-on-dark']"},{old:"--nc-ui-key-held-base",new:"--nc-synth-key-held-base",js_old:"semantic['key-held-base']",js_new:"component.synth['key-held-base']"},{old:"--nc-ui-keybed-height",new:"--nc-synth-keybed-height",js_old:"semantic['keybed-height']",js_new:"component.synth['keybed-height']"},{old:"--nc-ui-font-curve-label",new:"--nc-synth-curve-label-font",js_old:"semantic['font-curve-label']",js_new:"component.synth['curve-label-font']"},{old:"--nc-ui-curve-label-size",new:"--nc-synth-curve-label-size",js_old:"semantic['curve-label-size']",js_new:"component.synth['curve-label-size']"},{old:"--nc-ui-slim-curve-width",new:"--nc-synth-slim-curve-width",js_old:"semantic['slim-curve-width']",js_new:"component.synth['slim-curve-width']"},{old:"--nc-ui-meaning-area-1",new:"--nc-meaning-area-1",js_old:"semantic['meaning-area-1']",js_new:"component.meaning['area-1']"},{old:"--nc-ui-meaning-area-2",new:"--nc-meaning-area-2",js_old:"semantic['meaning-area-2']",js_new:"component.meaning['area-2']"},{old:"--nc-ui-meaning-area-3",new:"--nc-meaning-area-3",js_old:"semantic['meaning-area-3']",js_new:"component.meaning['area-3']"},{old:"--nc-ui-meaning-area-4",new:"--nc-meaning-area-4",js_old:"semantic['meaning-area-4']",js_new:"component.meaning['area-4']"},{old:"--nc-ui-meaning-intimacy",new:"--nc-meaning-intimacy",js_old:"semantic['meaning-intimacy']",js_new:"component.meaning['intimacy']"},{old:"--nc-ui-meaning-energy",new:"--nc-meaning-energy",js_old:"semantic['meaning-energy']",js_new:"component.meaning['energy']"},{old:"--nc-ui-meaning-tension",new:"--nc-meaning-tension",js_old:"semantic['meaning-tension']",js_new:"component.meaning['tension']"},{old:"--nc-ui-meaning-ambiguity",new:"--nc-meaning-ambiguity",js_old:"semantic['meaning-ambiguity']",js_new:"component.meaning['ambiguity']"},{old:"--nc-ui-meaning-movement",new:"--nc-meaning-movement",js_old:"semantic['meaning-movement']",js_new:"component.meaning['movement']"},{old:"--nc-ui-meaning-highlight",new:"--nc-meaning-highlight",js_old:"semantic['meaning-highlight']",js_new:"component.meaning['highlight']"},{old:"--nc-ui-drawer-bg",new:"--nc-situation-drawer-bg",js_old:"semantic['drawer-bg']",js_new:"component.situation['drawer-bg']"},{old:"--nc-ui-drawer-width",new:"--nc-situation-drawer-width",js_old:"semantic['drawer-width']",js_new:"component.situation['drawer-width']"},{old:"--nc-ui-map-marker-off",new:"--nc-situation-map-marker-off",js_old:"semantic['map-marker-off']",js_new:"component.situation['map-marker-off']"},{old:"--nc-ui-chart-tick-size",new:"--nc-situation-chart-tick-size",js_old:"semantic['chart-tick-size']",js_new:"component.situation['chart-tick-size']"},{old:"--nc-ui-chart-tooltip-size",new:"--nc-situation-chart-tooltip-size",js_old:"semantic['chart-tooltip-size']",js_new:"component.situation['chart-tooltip-size']"}]},X0={"surface-page":"color",text:"color","text-sub":"color",divider:"color","surface-raised":"color",accent:"color","on-accent":"color",danger:"color","module-bg-adjacent-1":"color","module-bg-adjacent-2":"color","module-bg-adjacent-3":"color","module-bg-adjacent-4":"color","module-bg-stack-1":"color","module-bg-stack-2":"color","module-bg-stack-3":"color","module-bg-stack-4":"color","module-sub-stack-1":"color","module-sub-stack-2":"color","module-sub-stack-3":"color","module-sub-stack-4":"color","module-div-stack-1":"color","module-div-stack-2":"color","module-div-stack-3":"color","module-div-stack-4":"color","module-pad":"length","module-pad-y-desktop":"length","module-pad-x-desktop":"length","module-pad-x-slim":"length","module-slim-column":"length","target-min":"length","target-min-coarse":"length","stack-card-pad-y":"length","font-ui":"family","font-readout":"family","title-size":"length","title-size-slim":"length","title-weight":"other","title-tracking":"other","label-size":"length","label-weight":"other","label-tracking":"other","readout-size":"length","readout-size-small":"length","body-size":"length","slot-font-size":"length","slider-track":"color","slider-progress":"color","slider-thumb":"color","slider-thumb-size":"length","focus-ring":"color","focus-width":"length","focus-width-strong":"length",playhead:"color","playhead-width":"length","playhead-offset":"length",hairline:"length","rule-strong":"length","slot-size":"length","slot-span":"length","slot-block":"length","accent-tint":"color","accent-soft":"color","accent-faint":"color","beat-gap":"length","row-inset":"length","marker-width":"length","slot-radius":"length","slot-gap":"length","slot-filled-bg":"color","slot-active-bg":"color","slot-active-ink":"color","sparkle-size":"length","sparkle-icon-size":"length","label-on-fill-dark":"color","label-on-fill-light":"color","curve-stroke":"length","trace-stroke":"length","grid-stroke":"length","transition-feedback":"duration","motion-fade":"duration","motion-fade-out":"duration","motion-slide":"duration","motion-fade-easing":"other","motion-fade-out-easing":"other","motion-slide-easing":"other","motion-press-easing":"other","motion-thumb":"duration","motion-thumb-easing":"other","motion-meter-rise":"duration","motion-meter-fall":"duration","motion-meter-easing":"other","motion-meter-hold":"duration","meter-fill":"color","meter-peak":"color","meter-hold-mark":"color","meter-clip":"color","meter-track":"color","meter-width":"length","clip-size":"length","fx-level-bar":"length","fx-level-height":"length","fx-level-fold-length":"length","fx-level-in":"color","fx-level-out":"color","fx-level-hot":"color","fader-height":"length","fader-cap-width":"length","fader-cap-height":"length","fader-cap":"color","fader-cap-line":"color","fader-track":"color","strip-width":"length","strip-width-master":"length","scale-size":"length","fx-card-width":"length","fx-fold-width":"length","fx-fold-width-slim":"length","eq-graph-height":"length","eq-graph-height-max":"length","level-steps-height":"length","level-steps-height-max":"length","level-steps-curve":"color","level-steps-bar":"color","level-steps-free":"color","eq-node-size":"length","eq-graph-bg":"color","eq-curve":"color","eq-fill":"color","eq-grid":"color","eq-spectrum":"color","eq-band-1":"color","eq-band-2":"color","eq-band-3":"color","eq-band-4":"color","eq-band-5":"color","eq-panel-layer":"other","strip-fold-width":"length","head-margin-compact":"length","motion-press":"duration","control-weight":"other","tab-size":"length","tab-pad-y":"length","tab-mark":"length","select-pad-end":"length","select-mark":"length","select-mark-h":"length","select-mark-inset":"length","page-head-layer":"other","page-head-bg":"color","instrument-astrid":"color","instrument-petra":"color","instrument-olive":"color","instrument-lucy":"color","instrument-nyx":"color","instrument-calliope":"color","fader-cap-master":"color","strip-hacks-text":"color","strip-alt-bg":"color","strip-shade-1":"color","strip-shade-2":"color","strip-shade-3":"color","strip-shade-4":"color","strip-shade-5":"color","strip-shade-6":"color","strip-shade-7":"color","strip-shade-8":"color","strip-bg":"color","strip-divider":"color","page-title-size":"length","page-title-tracking":"other","page-sub-size":"length","page-sub-gap":"length","page-action-gap":"length","page-pad-x":"length","page-pad-x-md":"length","page-pad-x-xl":"length","page-pad-y":"length","page-pad-y-md":"length","page-head-gap":"length","page-head-gap-md":"length","page-body-gap":"length","page-body-gap-lg":"length","filter-lowpass":"color","filter-highpass":"color","filter-bandpass":"color","toast-bg":"color","toast-text":"color","toast-action":"color","toast-font-size":"length","toast-pad-x":"length","toast-gap":"length","toast-radius":"length","toast-offset":"length","toast-anchor-gap":"length","toast-target":"length","move-size":"length","move-icon":"length","move-gap":"length","move-row-gap":"length","move-label-width":"length","on-danger":"color","dialog-scrim":"color","fill-rack":"color","fill-panel":"color","fill-cell":"color","fill-radius":"length","fill-cell-radius":"length","fill-gutter":"length","dialog-width":"length","dialog-pad":"length","dialog-gap":"length","dialog-button-gap":"length","dialog-radius":"length","dialog-leading":"other","module-gap":"length","control-gap":"length","header-gap":"length","head-margin":"length","name-width":"length","slider-pitch":"length","knob-size":"length","display-height":"length","button-tracking":"other","button-pad-y":"length","fx-name-weight":"other","label-leading":"other"},J0={"step-cell-off":"color","step-cell-on":"color","step-cell-ink":"color","step-cell-accent":"color","step-cell-size":"length","step-gap":"length",playhead:"color","track-mute":"color","track-solo":"color","velocity-bar":"color","velocity-min":"color","velocity-max":"color","accent-mark":"color","accent-mark-size":"length","step-mark-size":"length","step-mark-inset":"length","bar-accent":"color","lane-1":"color","lane-2":"color","lane-3":"color","lane-4":"color","sparkle-gap":"length","morph-max":"length","morph-min":"length","morph-readout":"length","brand-size":"length","brand-tracking":"other","brand-weight":"other","brand-sub-size":"length","brand-sub-gap":"length"},Q0={"surprise-fill":"color","surprise-ink":"color","surprise-on":"color","surprise-on-ink":"color","velocity-fill":"color"},Ho={};for(let[e,t]of Object.entries(X0))Ho[e]={prop:`--nc-ui-${e}`,kind:t,tier:"semantic"};for(let[e,t]of Object.entries(Q0))Ho[e]={prop:`--nc-ui-${e}`,kind:t,tier:"runtime"};for(let[e,t]of Object.entries(J0))Ho[`rhythm.${e}`]={prop:`--nc-rhythm-${e}`,kind:t,tier:"rhythm"};new Map(Y0.renames.map(e=>[e.old,e.new]));function Sf(e){let t=Ho[e];if(!t)throw new Error(`Unknown token "${e}". Add it to src/alias.js.`);return t}function be(e){return Sf(e).prop}function s(e){return`var(${be(e)})`}function Z0(e,t){if(!(e instanceof Element))return 0;let n=Number.parseFloat(getComputedStyle(e).getPropertyValue(be(t)));return Number.isFinite(n)?n:0}function Le(e,t){let n=Sf(t),a=e.ownerDocument??document,r=a.createElement("span");r.dataset.ncLive=t,r.style.position="absolute",r.style.pointerEvents="none";let o=`var(${n.prop})`;n.kind==="family"?r.style.fontFamily=o:n.kind==="length"||n.kind==="other"||n.kind==="duration"?r.style.paddingLeft=o:r.style.color=o,(e instanceof Element?e:a.documentElement).append(r);let i=(a.defaultView??window).getComputedStyle(r),l=n.kind==="family"?i.fontFamily:n.kind==="color"?i.color:i.paddingLeft;return r.remove(),l}function Af(e){return e==="hp"?"filter-highpass":e==="bp"?"filter-bandpass":"filter-lowpass"}function ev(e){let t=e.ownerDocument??document,n=t.createElement("span");n.style.fontFamily=s("font-ui"),n.style.fontSize=s("label-size"),n.style.fontWeight=s("label-weight"),(e instanceof Element?e:t.documentElement).append(n);let a=(t.defaultView??window).getComputedStyle(n).font;return n.remove(),a}var tv="[data-modulated], [data-modulated] *",Ef="(orientation: landscape) and (max-height: 500px) and (max-width: 1023px)";function ki(e){let t=`${e}.nc-group[data-nc-collapse="phone"]`;return`  ${t} { display: flex; }
  ${t} > .nc-group-toggle { display: grid; }
  ${t} > .nc-group-body { display: flex; }
  ${t}[data-nc-open="false"] > .nc-group-body { display: none; }`}function fd(e){let t=`${e}.nc-stack[data-nc-layout="adjacent"]`;return`  ${t} {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, calc(${s("module-slim-column")} * 2)), 1fr));
    align-items: start;
  }
  ${t} > .nc-module { border-inline-end: ${s("hairline")} solid ${s("divider")}; }
  /* Two rows tall as well, so the modules after it fill the column beside it before a new row starts. */
  ${t} > .nc-module[data-nc-lead]:not([data-nc-slim]) { grid-column: span 2; grid-row: span 2; }`}function xi(e){return`  background-image: conic-gradient(from -45deg at 50% 100%, ${s(e)} 90deg, transparent 0);`}function nv(){let e=a=>`
    .nc-module[data-nc-place="stack"][data-nc-shade="${a}"],
    .nc-ui-fx[data-nc-depth="${a}"] {
      background: ${s(`module-bg-stack-${a}`)};
      ${be("text-sub")}: ${s(`module-sub-stack-${a}`)};
      ${be("divider")}: ${s(`module-div-stack-${a}`)};
      ${be("slider-track")}: ${s(`module-div-stack-${a}`)};
    }`,t=a=>`.nc-module[data-nc-place="adjacent"][data-nc-shade="${a}"] { background: ${s(`module-bg-adjacent-${a}`)}; }`,n=a=>a<4?`.nc-module[data-nc-shade="${a}"] .nc-section[data-nc-inset="true"] { background: ${s(`module-bg-adjacent-${a+1}`)}; }`:`.nc-module[data-nc-shade="${a}"] .nc-section[data-nc-inset="true"] {
      background: ${s("module-bg-stack-1")};
      ${be("text-sub")}: ${s("module-sub-stack-1")};
      ${be("divider")}: ${s("module-div-stack-1")};
    }`;return`
*, *::before, *::after { box-sizing: border-box; }
html, body {
  margin: 0;
  background: ${s("surface-page")};
  color: ${s("text")};
  font-family: ${s("font-ui")};
  font-size: ${s("body-size")};
  font-weight: ${s("title-weight")};
  line-height: ${s("label-leading")};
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
  padding: ${s("page-pad-y")} ${s("page-pad-x")};
}
.nc-page-hd {
  display: flex;
  flex-direction: column;
  gap: ${s("page-action-gap")};
  min-width: 0;
  padding-bottom: ${s("page-head-gap")};
  border-bottom: ${s("hairline")} solid ${s("divider")};
  position: relative;
  /* Its own layer above the page body: the band sits behind the header's content, and a menu that opens from the
     header (Bass's and Rhythm's phone menu) draws over the modules, not under them. */
  z-index: ${s("page-head-layer")};
}
/* The title band (Peter): page-head-bg from the top of the page down to the header's divider, edge to edge. It
   reaches into the page's padding, so it never widens the page; the divider keeps its inset. */
.nc-page-hd::before {
  content: "";
  position: absolute;
  z-index: -1;
  top: calc(${s("page-pad-y")} * -1);
  bottom: 0;
  left: calc(${s("page-pad-x")} * -1);
  right: calc(${s("page-pad-x")} * -1);
  background: ${s("page-head-bg")};
  pointer-events: none;
}
.nc-page-body { min-width: 0; padding-top: ${s("page-body-gap")}; }
/* Page title (ASTRID: "ASTRID / SYNTH / 01"), the line under it, and the header's text actions (Save, Load, Panic). */
.nc-page-title {
  margin: 0;
  font-size: ${s("page-title-size")};
  font-weight: ${s("label-weight")};
  letter-spacing: ${s("page-title-tracking")};
  text-transform: uppercase;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.nc-page-sub { margin: ${s("page-sub-gap")} 0 0; font-size: ${s("page-sub-size")}; color: ${s("text-sub")}; }
.nc-page-title .nc-page-sep { color: ${s("text-sub")}; }
.nc-page-actions { display: flex; flex-wrap: wrap; align-items: flex-end; gap: ${s("control-gap")} ${s("page-action-gap")}; min-width: 0; }
.nc-page-action {
  border: 0;
  border-bottom: ${s("hairline")} solid transparent;
  background: transparent;
  padding: 0 0 ${s("control-gap")};
  color: ${s("text-sub")};
  font-size: ${s("label-size")};
  font-weight: ${s("control-weight")};
  letter-spacing: ${s("label-tracking")};
  text-transform: uppercase;
  cursor: pointer;
  transition-property: color, border-color;
  transition-duration: ${s("transition-feedback")};
}
.nc-page-action:hover { color: ${s("text")}; border-bottom-color: ${s("text")}; }
.nc-page-action:focus-visible { outline: ${s("focus-width")} solid ${s("focus-ring")}; outline-offset: ${s("control-gap")}; }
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
    min-width: ${s("target-min")};
    min-height: ${s("target-min")};
    /* The bars' right edge on the page gutter, as the text actions' last word. */
    margin-inline-end: calc((${s("target-min")} - ${s("target-min")} / 2.75) / -2);
    padding: 0;
    border: 0;
    background: transparent;
    color: ${s("text")};
    cursor: pointer;
  }
  .nc-page-menu-btn > svg { width: calc(${s("target-min")} / 2.75); height: calc(${s("target-min")} / 2.75); fill: currentColor; }
  .nc-page-menu-btn:focus-visible { outline: ${s("focus-width")} solid ${s("focus-ring")}; outline-offset: calc(${s("focus-width")} * -1); }
  .nc-page-menu[data-nc-open] {
    position: absolute;
    top: calc(100% + ${s("hairline")});
    left: 0;
    right: 0;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    padding-block: ${s("control-gap")};
    background: ${s("surface-page")};
    color: ${s("text")};
    border-bottom: ${s("hairline")} solid ${s("divider")};
  }
  /* Under a kit header: edge to edge, the items on the page gutter. */
  .nc-page-hd .nc-page-menu[data-nc-open] {
    left: calc(${s("page-pad-x")} * -1);
    right: calc(${s("page-pad-x")} * -1);
    padding-inline: ${s("page-pad-x")};
  }
  .nc-page-menu[data-nc-open] button {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    width: 100%;
    min-height: ${s("target-min")};
    margin: 0;
    padding: 0;
    border: 0;
    text-align: left;
    color: ${s("text")};
  }
  .nc-page-menu[data-nc-open] button:focus-visible { outline-offset: calc(${s("focus-width")} * -1); }
  .nc-page-menu[data-nc-open] > .nc-field { width: auto !important; padding-block: ${s("control-gap")}; }
  /* The header with a menu keeps one row on a phone: the title at the left (cut only if it must be), the kept
     actions and the ☰ at the right. */
  .nc-page-hd:has(.nc-page-menu-btn) { flex-direction: row; align-items: center; justify-content: space-between; gap: ${s("header-gap")}; }
  .nc-page-hd:has(.nc-page-menu-btn) > :first-child { min-width: 0; }
  .nc-page-actions:has(> .nc-page-menu-btn) { flex: none; flex-wrap: nowrap; align-items: center; }
}
@media (min-width: 768px) and (max-width: 768px) {
  .nc-page-hd .nc-page-menu[data-nc-open] {
    left: calc(${s("page-pad-x-md")} * -1);
    right: calc(${s("page-pad-x-md")} * -1);
    padding-inline: ${s("page-pad-x-md")};
  }
}
.nc-module {
  background: ${s("module-bg-adjacent-1")};
  color: ${s("text")};
  padding: ${s("module-pad")};
  border: 0;
  border-bottom: ${s("hairline")} solid ${s("divider")};
  border-radius: 0;
  min-width: 0;
  position: relative;
  font-family: ${s("font-ui")};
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
  gap: ${s("header-gap")};
  min-width: 0;
}
.nc-module[data-nc-open="true"] .nc-module-hd { margin-bottom: ${s("head-margin")}; }
/* A compact header (defineModule compact): the title at the slim size and the index on one slim line, a small gap
   under it. For a module that sits over others (the Studio's Mix). */
.nc-module[data-nc-compact] .nc-title { font-size: ${s("title-size-slim")}; }
.nc-module[data-nc-compact][data-nc-open="true"] .nc-module-hd { margin-bottom: ${s("head-margin-compact")}; }
.nc-module[data-nc-compact]:not([data-nc-slim]) { padding-top: ${s("module-gap")}; }
.nc-module[data-nc-compact][data-nc-slim] { padding-block: ${s("module-gap")}; }
.nc-title {
  margin: 0;
  min-width: 0;
  font-size: ${s("title-size")};
  font-weight: ${s("title-weight")};
  letter-spacing: ${s("title-tracking")};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.nc-module[data-nc-slim] .nc-title { font-size: ${s("title-size-slim")}; }
.nc-module-end { display: flex; align-items: baseline; gap: ${s("header-gap")}; flex: none; }
.nc-index {
  font-family: ${s("font-readout")};
  font-size: ${s("readout-size-small")};
  color: ${s("text-sub")};
}
.nc-hide, .nc-slim {
  padding: 0 ${s("control-gap")};
  border: 0;
  background: transparent;
  color: ${s("text-sub")};
  font-family: ${s("font-readout")};
  font-size: ${s("body-size")};
  line-height: ${s("label-leading")};
  cursor: pointer;
  transition: none;
}
.nc-slim {
  display: flex;
  align-items: center;
  gap: ${s("module-gap")};
  flex: 1;
  min-width: 0;
  margin-top: ${s("module-gap")};
  text-align: left;
}
.nc-hide:hover, .nc-slim:hover { color: ${s("text")}; }
.nc-hide:focus-visible, .nc-slim:focus-visible {
  outline: ${s("focus-width")} solid ${s("focus-ring")};
  outline-offset: ${s("control-gap")};
}
.nc-slim-lines {
  font-family: ${s("font-readout")};
  font-size: ${s("readout-size-small")};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.nc-module-body {
  display: flex;
  flex-direction: column;
  gap: ${s("module-pad")};
  min-width: 0;
  transition: none;
}
.nc-section { display: flex; flex-direction: column; gap: ${s("module-gap")}; min-width: 0; }
.nc-row, .nc-field, .nc-controls, .nc-slot-row {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: ${s("module-gap")};
  min-width: 0;
}
.nc-label {
  flex: 0 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: ${s("label-size")};
  font-weight: ${s("label-weight")};
  letter-spacing: ${s("label-tracking")};
  text-transform: uppercase;
  color: ${s("text-sub")};
}
.nc-readout, .nc-mono {
  font-family: ${s("font-readout")};
  font-variant-numeric: tabular-nums;
  font-size: ${s("readout-size")};
  color: ${s("text")};
  white-space: nowrap;
}
/* One label column (the lane-name width), so the sliders in a module start together, as in ASTRID. A label is never
   cut below that column (TEMPO, SWING and DECAY stay whole), but longer text gives way on one line with an ellipsis
   instead of widening the page; the full text stays in the DOM, so the accessible name is never cut. */
.nc-field .nc-label { flex: 0 1 auto; min-width: min(${s("name-width")}, 100%); }
/* A value never gives way to its label: it keeps its width (flex: none), so a long label is cut first and 0.3 stays
   0.3. Only a value that is itself longer than the row beside a name-width label is cut, with an ellipsis. The control
   beside it (range, knob, canvas, select) keeps its size. */
.nc-field .nc-readout {
  flex: none;
  min-width: 0;
  max-width: calc(100% - ${s("name-width")} - ${s("module-gap")});
  overflow: hidden;
  text-overflow: ellipsis;
}
.nc-field .nc-range, .nc-field .nc-canvas { flex: 1 1 0; min-width: 0; }
/* A display beside a label keeps the width it has next to a column-wide label: a long label is cut, not the display. */
.nc-field > .nc-label + .nc-canvas { min-width: calc(100% - ${s("name-width")} - ${s("module-gap")}); }
/* ASTRID slider rows: label and value on one baseline, the slider full width under them. */
.nc-field[data-nc-slider] {
  display: grid;
  grid-template-columns: minmax(min(${s("name-width")}, 100%), 1fr) auto;
  grid-template-areas: "label value" "range range";
  align-items: baseline;
  column-gap: ${s("module-gap")};
  row-gap: ${s("control-gap")};
  padding-bottom: ${s("module-gap")};
}
.nc-field[data-nc-slider] .nc-label { grid-area: label; min-width: 0; }
/* In the slider grid the value column is auto (sized to the value), so the flex-row cap does not apply. */
.nc-field[data-nc-slider] .nc-readout { grid-area: value; max-width: none; text-align: right; }
.nc-field[data-nc-slider] .nc-range { grid-area: range; width: 100%; margin: 0; }
/* Tap tempo: a small outlined button on the label line, between the label and the value. */
.nc-field[data-nc-slider]:has(> .nc-tap) {
  grid-template-columns: minmax(min(${s("name-width")}, 100%), 1fr) auto auto;
  grid-template-areas: "label tap value" "range range range";
}
.nc-tap {
  grid-area: tap;
  position: relative;
  align-self: center;
  padding: 0 ${s("control-gap")};
  border: ${s("hairline")} solid ${s("divider")};
  border-radius: ${s("slot-radius")};
  background: transparent;
  color: ${s("text-sub")};
  font-family: ${s("font-ui")};
  font-size: ${s("label-size")};
  font-weight: ${s("label-weight")};
  letter-spacing: ${s("label-tracking")};
  line-height: ${s("label-leading")};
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
  bottom: calc(-1 * ${s("control-gap")});
  width: max(100%, ${s("target-min")});
  height: max(100%, ${s("target-min")});
  transform: translateX(-50%);
}
/* The chip's ::before is already its touch box and stops at the slider; a hit pad on top of it covered the top
   half of the tempo slider, so a drag there tapped instead (Rhythm #40). */
.nc-tap > .nc-hit { display: none; }
.nc-tap:hover { border-color: ${s("text-sub")}; color: ${s("text")}; }
.nc-tap:active { background: ${s("text")}; border-color: ${s("text")}; color: ${s("surface-page")}; }
.nc-tap:focus-visible { outline: ${s("focus-width")} solid ${s("focus-ring")}; outline-offset: ${s("hairline")}; }
/* ASTRID row spacing: a 48 px row every 72 px (measured on ASTRID's VCA at 1280 and 390). */
/* A flat phone-only group's sliders count as the section's own (group.js, collapse: "phone"). */
.nc-section:is(:has(> .nc-field[data-nc-slider]), :has(> .nc-group[data-nc-collapse="phone"] > .nc-group-body > .nc-field[data-nc-slider])) { row-gap: ${s("module-pad")}; }
.nc-section[data-nc-inset="true"] {
  margin-inline: calc(${s("module-pad")} * -1);
  margin-bottom: calc(${s("module-pad")} * -1);
  padding: ${s("module-pad")};
}
.nc-range {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: ${s("slider-pitch")};
  background: transparent;
  cursor: pointer;
  transition: none;
  accent-color: ${s("accent")};
}
/* Dimming is by colour, never opacity (plan 5.1): a disabled or bypassed control's label, value, track and thumb go
   to text-sub at full strength, so every pair keeps its contrast (Lucy's panel fix: 38 of 38 pairs pass). */
.nc-range:disabled { cursor: not-allowed; accent-color: ${s("text-sub")}; }
.nc-range:disabled::-webkit-slider-thumb { background: ${s("text-sub")}; }
.nc-range:disabled::-moz-range-thumb { background: ${s("text-sub")}; }
.nc-range:disabled::-moz-range-progress { background: ${s("text-sub")}; }
[data-nc-dim="true"] .nc-label, [data-nc-dim="true"] .nc-readout, [data-nc-dim="true"] .nc-ui-fx-name, [data-nc-dim="true"] .nc-ui-fx-fold-name,
[data-nc-dim="true"] .nc-select { color: ${s("text-sub")}; }
[data-nc-dim="true"] .nc-range { accent-color: ${s("text-sub")}; }
[data-nc-dim="true"] .nc-range::-webkit-slider-thumb { background: ${s("text-sub")}; }
[data-nc-dim="true"] .nc-range::-moz-range-thumb { background: ${s("text-sub")}; }
[data-nc-dim="true"] .nc-range::-moz-range-progress { background: ${s("text-sub")}; }
.nc-range::-webkit-slider-runnable-track {
  height: ${s("hairline")};
  background: ${s("slider-track")};
  transition: none;
}
.nc-range::-moz-range-track {
  height: ${s("hairline")};
  background: ${s("slider-track")};
  transition: none;
}
.nc-range::-moz-range-progress {
  height: ${s("hairline")};
  background: ${s("slider-progress")};
  transition: none;
}
.nc-range::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: ${s("slider-thumb-size")};
  height: ${s("slider-thumb-size")};
  margin-top: calc(${s("slider-thumb-size")} / -2);
  border: 0;
  border-radius: 50%;
  background: ${s("slider-thumb")};
  transition: none;
}
.nc-range::-moz-range-thumb {
  width: ${s("slider-thumb-size")};
  height: ${s("slider-thumb-size")};
  border: 0;
  border-radius: 50%;
  background: ${s("slider-thumb")};
  transition: none;
}
${tv} { transition: none; }
.nc-range:focus-visible { outline: ${s("focus-width")} solid ${s("focus-ring")}; outline-offset: ${s("control-gap")}; }
.nc-btn {
  width: 100%;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  border: ${s("hairline")} solid ${s("text")};
  background: transparent;
  color: ${s("text")};
  min-height: ${s("target-min")};
  padding: ${s("button-pad-y")} 0;
  font-size: ${s("readout-size")};
  letter-spacing: ${s("button-tracking")};
  text-transform: uppercase;
  cursor: pointer;
  transition-property: color, background-color, border-color, transform;
  transition-duration: ${s("transition-feedback")};
}
.nc-btn:hover { background: ${s("surface-raised")}; }
.nc-btn:active { transform: scale(0.985); }
.nc-btn[data-on="true"] {
  background: ${s("accent")};
  border-color: ${s("accent")};
  color: ${s("on-accent")};
}
.nc-btn:focus-visible {
  outline: ${s("focus-width-strong")} solid ${s("focus-ring")};
  outline-offset: ${s("control-gap")};
}
.nc-btn:disabled { color: ${s("text-sub")}; border-color: ${s("divider")}; cursor: not-allowed; }
.nc-toggle {
  border: 0;
  border-bottom: ${s("hairline")} solid transparent;
  background: transparent;
  color: ${s("text-sub")};
  font-size: ${s("label-size")};
  font-weight: ${s("control-weight")};
  letter-spacing: ${s("label-tracking")};
  text-transform: uppercase;
  padding: 0 0 ${s("control-gap")};
  cursor: pointer;
  align-self: flex-start;
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition-property: color, border-color;
  transition-duration: ${s("transition-feedback")};
}
.nc-toggle:hover, .nc-toggle[aria-pressed="true"] { color: ${s("text")}; }
.nc-toggle:hover { border-bottom-color: ${s("text")}; }
.nc-toggle[aria-pressed="true"] { border-bottom-color: ${s("accent")}; }
.nc-toggle[data-nc-role="mute"][aria-pressed="true"] { color: ${s("rhythm.track-mute")}; }
.nc-toggle[data-nc-role="solo"][aria-pressed="true"] {
  color: ${s("rhythm.track-solo")};
  border-bottom-color: ${s("rhythm.track-solo")};
}
.nc-toggle:focus-visible {
  outline: ${s("focus-width")} solid ${s("focus-ring")};
  outline-offset: ${s("control-gap")};
}
/* Underline tabs (ASTRID .nc-seg): words on a hairline, the chosen one in text with a tab-mark accent bar on the
   line. Radio semantics stay (role="radio", aria-checked). */
.nc-seg {
  display: flex;
  border-bottom: ${s("hairline")} solid ${s("divider")};
  margin-bottom: ${s("module-gap")};
  min-width: 0;
}
.nc-seg > button {
  flex: 1 1 0;
  position: relative;
  min-width: 0;
  padding: ${s("tab-pad-y")} 0;
  border: 0;
  background: transparent;
  color: ${s("text-sub")};
  font-size: ${s("tab-size")};
  font-weight: ${s("control-weight")};
  white-space: nowrap;
  cursor: pointer;
  transition-property: color;
  transition-duration: ${s("transition-feedback")};
}
.nc-seg:has(> button:nth-child(4)) > button { font-size: ${s("label-size")}; padding-inline: ${s("control-gap")}; }
.nc-seg > button:hover { color: ${s("text")}; }
.nc-seg > button[aria-checked="true"] { color: ${s("text")}; }
.nc-seg > button[aria-checked="true"]::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: calc(${s("hairline")} * -1);
  height: ${s("tab-mark")};
  background: ${s("accent")};
}
.nc-seg > button:focus-visible {
  outline: ${s("focus-width")} solid ${s("focus-ring")};
  outline-offset: calc(${s("focus-width")} * -1);
}
.nc-select {
  flex: 1 1 auto;
  min-width: 0;
  appearance: none;
  background: transparent;
  border: 0;
  border-bottom: ${s("hairline")} solid ${s("divider")};
  border-radius: 0;
  color: ${s("text")};
  font-size: ${s("body-size")};
  padding: ${s("control-gap")} ${s("select-pad-end")} ${s("control-gap")} 0;
  cursor: pointer;
  transition: none;
}
.nc-select:hover:not(:disabled) { border-bottom-color: ${s("text-sub")}; }
.nc-select:focus-visible { outline: none; border-bottom-color: ${s("accent")}; }
/* The ▾ (Peter, 2026-11-23: "1/8" and "50%" didn't look like dropdowns; 2026-11-24: ASTRID's ▾, 8×4 px, 3 px in, on
   every instrument). A small solid
   triangle at the select's end, inside its end padding, so the words keep their room: quiet (text-sub), the text
   colour on hover and focus, the divider grey when the select is off. Drawn as a background (a <select> has no
   ::after), so it is the same on every platform and font. .nc-dd puts the same ▾ on an app's own select. */
:is(.nc-select, .nc-dd) {
${xi("text-sub")}
  background-size: ${s("select-mark")} ${s("select-mark-h")};
  background-position: right ${s("select-mark-inset")} top 55%;
  background-repeat: no-repeat;
  background-origin: border-box;
}
.nc-dd { appearance: none; }
:is(.nc-select, .nc-dd):is(:hover, :focus):not(:disabled) {
${xi("text")}
}
:is(.nc-select, .nc-dd):disabled {
${xi("divider")}
}
/* Slots on one line, Morph under them as a slider row (label and value, then the slider). */
.nc-slot-row { flex-direction: column; align-items: stretch; gap: ${s("module-gap")}; }
.nc-slot-line { display: flex; flex-wrap: nowrap; align-items: center; gap: ${s("slot-gap")}; min-width: 0; }
.nc-morph-field { padding-bottom: 0; }
.nc-snap-row {
  display: flex;
  flex-wrap: nowrap;
  gap: ${s("slot-gap")};
  min-width: 0;
  flex: 1 1 auto;
}
.nc-snap-wrap {
  position: relative;
  flex: 1 1 ${s("slot-size")};
  width: ${s("slot-size")};
  max-width: ${s("slot-size")};
  min-width: 0;
  height: ${s("slot-size")};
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
  border: ${s("hairline")} solid ${s("divider")};
  border-radius: ${s("slot-radius")};
  background: transparent;
  color: ${s("text-sub")};
  font-family: ${s("font-readout")};
  font-size: ${s("slot-font-size")};
  line-height: ${s("label-leading")};
  padding: 0;
  cursor: pointer;
  transition: none;
}
.nc-snap:hover { border-color: ${s("text-sub")}; }
/* Has saved content: an ink outline and ink digit, as in Bass (no grey fill). Empty: hairline, sub ink. */
.nc-snap[data-filled="true"] {
  border-color: ${s("text-sub")};
  color: ${s("text")};
}
/* Active (Bass): the accent outline, ink and underline, in every theme and surprise palette. */
.nc-snap[data-active="true"] {
  background: transparent;
  border-color: ${s("accent")};
  color: ${s("accent")};
  box-shadow: inset 0 calc(-1 * ${s("focus-width")} * 2) 0 ${s("accent")};
}
/* Queued for the end of the bar (Bass): a faint accent underline and outline that go full accent on each beat
   (audio-driven, from the playhead), steady under reduced motion. A second tap switches now. */
.nc-snap[data-queued="true"] {
  color: ${s("accent")};
  outline: ${s("focus-width")} solid ${s("accent-faint")};
  outline-offset: ${s("hairline")};
  box-shadow: inset 0 calc(-1 * ${s("focus-width")} * 2) 0 ${s("accent-faint")};
}
.nc-snap[data-queued="true"][data-pulse="true"] {
  outline-color: ${s("accent")};
  background: ${s("accent-soft")};
  box-shadow: inset 0 calc(-1 * ${s("focus-width")} * 2) 0 ${s("accent")};
}
/* Edited since it was stored or recalled: a small dot in the corner, in the slot's ink. */
.nc-snap[data-edited="true"] { position: relative; }
.nc-snap[data-edited="true"]::after {
  content: "";
  position: absolute;
  top: ${s("control-gap")};
  right: ${s("control-gap")};
  width: ${s("control-gap")};
  height: ${s("control-gap")};
  border-radius: 50%;
  background: currentColor;
}
.nc-snap:focus-visible {
  outline: ${s("focus-width")} solid ${s("focus-ring")};
  outline-offset: ${s("hairline")};
}
.nc-sparkle {
  position: relative;
  flex: 0 0 ${s("sparkle-size")};
  width: ${s("sparkle-size")};
  height: ${s("sparkle-size")};
  margin-inline: ${s("rhythm.sparkle-gap")};
  padding: 0;
  border: 0;
  background: transparent;
  color: ${s("text-sub")};
  display: grid;
  place-items: center;
  cursor: pointer;
  transition-property: color;
  transition-duration: ${s("transition-feedback")};
}
.nc-play-row {
  display: flex;
  align-items: stretch;
  gap: ${s("rhythm.sparkle-gap")};
}
.nc-play-row > .nc-btn { flex: 1 1 auto; width: auto; }
.nc-sparkle-btn {
  flex: 0 0 ${s("target-min")};
  width: ${s("target-min")};
  min-height: ${s("target-min")};
  padding: 0;
  border: ${s("hairline")} solid ${s("divider")};
  background: ${s("surprise-fill")};
  color: ${s("surprise-ink")};
  display: grid;
  place-items: center;
  cursor: pointer;
  transition-property: color, background-color, transform;
  transition-duration: ${s("transition-feedback")};
}
.nc-sparkle-btn svg { width: calc(${s("target-min")} / 2); height: calc(${s("target-min")} / 2); display: block; }
.nc-sparkle-btn:hover { background: ${s("surface-raised")}; }
.nc-sparkle-btn:active { transform: scale(0.985); }
.nc-sparkle-btn:focus-visible {
  outline: ${s("focus-width")} solid ${s("focus-ring")};
  outline-offset: ${s("hairline")};
}
.nc-sparkle svg { width: ${s("sparkle-icon-size")}; height: ${s("sparkle-icon-size")}; display: block; }
.nc-sparkle:hover { color: ${s("text")}; }
.nc-sparkle:focus-visible {
  outline: ${s("focus-width")} solid ${s("focus-ring")};
  outline-offset: ${s("hairline")};
}
.nc-module-hd:has(> .nc-snap-msg:not(:empty)) { flex-wrap: wrap; row-gap: 0; }
.nc-snap-msg:not(:empty) { order: 1; flex-basis: 100%; }
.nc-snap-msg {
  flex: 1 1 auto;
  min-width: 0;
  text-align: left;
  font-family: ${s("font-readout")};
  font-size: ${s("readout-size-small")};
  color: ${s("text-sub")};
  white-space: normal;
  overflow: hidden;
  transition: none;
}
.nc-module[data-nc-slim] {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: ${s("header-gap")};
}
.nc-module[data-nc-slim] .nc-module-hd { display: contents; }
.nc-module[data-nc-slim] .nc-title { order: 0; }
.nc-module[data-nc-slim] .nc-snap-msg { order: 1; }
.nc-module[data-nc-slim] .nc-slim { order: 2; margin-top: 0; }
.nc-module[data-nc-slim] .nc-module-end { order: 3; }
.nc-steps {
  display: flex;
  flex-wrap: nowrap;
  gap: ${s("rhythm.step-gap")};
  min-width: 0;
  flex: 1 1 auto;
}
.nc-name {
  flex: 0 1 ${s("name-width")};
  width: ${s("name-width")};
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: ${s("font-readout")};
  font-size: ${s("readout-size-small")};
  border: 0;
  background: transparent;
  padding: 0;
  text-align: left;
  cursor: pointer;
  user-select: none;
  -webkit-user-select: none;
}
.nc-name:focus-visible {
  outline: ${s("focus-width")} solid ${s("focus-ring")};
  outline-offset: ${s("hairline")};
}
/* Beats read at a glance: every 4 steps the gap widens from step-gap to beat-gap (one beat = one pad row on phones). */
/* Counted among the cells only ("of .nc-step-wrap"): the lane's end handle sits between cells when the lane is short,
   and must not push a beat gap onto the wrong cell. */
.nc-steps > .nc-step-wrap:nth-child(4n + 1 of .nc-step-wrap):not(:first-child) {
  margin-inline-start: calc(${s("beat-gap")} - ${s("rhythm.step-gap")});
}
/* Every lane row bleeds a little into the module padding, so the selected one can be tinted edge to edge (M, S,
   name, steps, menu) with its marker clear of the M button, without moving anything when the selection changes. */
.nc-row[data-nc-row] {
  margin-inline: calc(-1 * ${s("row-inset")});
  padding-inline: ${s("row-inset")};
}
/* The selected lane is lit, not just underlined: the whole row tinted, with a solid accent bar at its start. */
.nc-row[data-selected="true"] {
  background: ${s("accent-tint")};
  box-shadow: inset ${s("marker-width")} 0 0 ${s("accent")};
}
/* Also selected (multi-select): the same tint, no marker; the name underlined. */
.nc-row[data-picked="true"] { background: ${s("accent-tint")}; }
.nc-row[data-picked="true"] .nc-name,
.nc-row[data-selected="true"] .nc-name {
  color: ${s("text")};
  text-decoration: underline;
  text-decoration-color: ${s("accent")};
  text-decoration-thickness: ${s("hairline")};
  text-underline-offset: ${s("control-gap")};
}
/* On the tint, off steps and unlit M/S are paper squares (step-cell-off), as in the mockup, so their outlines stay
   crisp instead of melting into the tint. */
.nc-row[data-selected="true"] .nc-step:not([aria-pressed="true"]):not([data-accent="true"]):not([data-out="true"]),
.nc-row[data-selected="true"] .nc-ms:not([aria-pressed="true"]),
.nc-row[data-picked="true"] .nc-step:not([aria-pressed="true"]):not([data-accent="true"]):not([data-out="true"]),
.nc-row[data-picked="true"] .nc-ms:not([aria-pressed="true"]) { background: ${s("rhythm.step-cell-off")}; }
/* Moves (renderMoves): a label column, then quiet square icon buttons that darken on hover (Bass's look). */
.nc-moves { display: flex; flex-direction: column; gap: ${s("move-row-gap")}; margin-top: ${s("page-body-gap")}; }
.nc-moves-row { display: flex; align-items: center; gap: ${s("module-gap")}; }
.nc-moves-label {
  flex: none;
  width: ${s("move-label-width")};
  font-size: ${s("label-size")};
  font-weight: ${s("label-weight")};
  letter-spacing: ${s("label-tracking")};
  text-transform: uppercase;
  color: ${s("text-sub")};
}
.nc-moves-btns { display: flex; flex-wrap: wrap; gap: ${s("move-gap")}; min-width: 0; }
.nc-moves-btn {
  display: grid;
  place-items: center;
  width: ${s("move-size")};
  height: ${s("move-size")};
  padding: 0;
  border: ${s("hairline")} solid ${s("divider")};
  border-radius: ${s("slot-radius")};
  background: transparent;
  color: ${s("text-sub")};
  cursor: pointer;
}
.nc-moves-icon { width: ${s("move-icon")}; height: ${s("move-icon")}; }
.nc-moves-btn:hover:not(:disabled) { color: ${s("text")}; border-color: ${s("text-sub")}; }
.nc-moves-btn:focus-visible { outline: ${s("focus-width")} solid ${s("focus-ring")}; outline-offset: ${s("hairline")}; }
.nc-moves-btn:disabled { color: ${s("divider")}; cursor: default; }
@media (pointer: coarse) {
  .nc-moves-btn { width: ${s("target-min")}; height: ${s("target-min")}; }
}
/* Muted, or silenced by another lane's solo: the lane's steps dim by colour, not just its button. On steps fill with
   text-sub (the velocity shade is set aside while silent), off steps keep only a divider outline. */
.nc-row[data-silent="true"] .nc-step { border-color: ${s("divider")}; }
.nc-row[data-silent="true"] .nc-step[aria-pressed="true"] { background: ${s("text-sub")}; border-color: ${s("text-sub")}; }
.nc-name[data-nc-lane="1"] { color: ${s("rhythm.lane-1")}; }
.nc-name[data-nc-lane="2"] { color: ${s("rhythm.lane-2")}; }
.nc-name[data-nc-lane="3"] { color: ${s("rhythm.lane-3")}; }
.nc-name[data-nc-lane="4"] { color: ${s("rhythm.lane-4")}; }
.nc-ms-wrap {
  position: relative;
  flex: 0 0 ${s("slider-pitch")};
  height: ${s("slider-pitch")};
}
.nc-ms {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  padding: 0;
  border: ${s("hairline")} solid ${s("divider")};
  border-radius: ${s("slot-radius")};
  background: transparent;
  color: ${s("text-sub")};
  font-size: ${s("label-size")};
  font-weight: ${s("label-weight")};
  cursor: pointer;
  transition: none;
}
.nc-ms:hover { color: ${s("text")}; }
.nc-ms[data-nc-ms="mute"][aria-pressed="true"] {
  background: ${s("rhythm.track-mute")};
  border-color: ${s("rhythm.track-mute")};
  color: ${s("surface-page")};
}
.nc-ms[data-nc-ms="solo"][aria-pressed="true"] {
  background: ${s("rhythm.track-solo")};
  border-color: ${s("rhythm.track-solo")};
  color: ${s("surface-page")};
}
.nc-ms:focus-visible {
  outline: ${s("focus-width")} solid ${s("focus-ring")};
  outline-offset: ${s("hairline")};
}
.nc-step-wrap {
  position: relative;
  flex: 1 1 ${s("rhythm.step-cell-size")};
  min-width: 0;
  aspect-ratio: 1;
  max-height: ${s("slider-pitch")};
}
.nc-step {
  position: absolute;
  inset: 0;
  overflow: hidden;
  width: 100%;
  height: 100%;
  border: ${s("hairline")} solid ${s("text-sub")};
  border-radius: ${s("slot-radius")};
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
  background: ${s("velocity-fill")};
  border-color: ${s("velocity-fill")};
  color: ${s("rhythm.step-cell-ink")};
}
.nc-step[aria-pressed="true"][data-accent="true"] {
  box-shadow: inset 0 calc(-1 * ${s("rhythm.accent-mark-size")}) 0 0 ${s("rhythm.accent-mark")};
}
/* The playing step, Bass's method: an accent ring outside the step, one hairline clear of it, so it reads the same on an
   empty step or a filled one at any velocity, and every lane's ring at the playhead forms one column. It lifts
   above its neighbours (the ring is wider than step-gap). No transition: it follows the audio clock, step by step. */
.nc-step[data-playhead="true"] {
  z-index: 1;
  outline: ${s("playhead-width")} solid ${s("rhythm.playhead")};
  outline-offset: ${s("playhead-offset")};
}
.nc-step[data-bar="true"] { border-bottom-color: ${s("rhythm.bar-accent")}; }
/* A step's mark (StepCell.mark, data-nc-mark): a short tag in the lower right corner, e.g. NYX's bar number on a step
   that plays in one bar only. In the step's own ink: text-sub on an empty step, the accent mark's paper on a filled
   one (tested on every fill of the velocity ramp); above the accent bar when the step is accented. */
:is(.nc-step, .nc-pad)[data-nc-mark]::after {
  content: attr(data-nc-mark);
  position: absolute;
  right: ${s("rhythm.step-mark-inset")};
  bottom: ${s("rhythm.step-mark-inset")};
  font-family: ${s("font-readout")};
  font-size: ${s("rhythm.step-mark-size")};
  font-weight: ${s("control-weight")};
  line-height: 1;
  color: ${s("text-sub")};
  pointer-events: none;
}
:is(.nc-step, .nc-pad)[aria-pressed="true"][data-nc-mark]::after { color: ${s("rhythm.accent-mark")}; }
:is(.nc-step, .nc-pad)[aria-pressed="true"][data-accent="true"][data-nc-mark]::after {
  bottom: calc(${s("rhythm.step-mark-inset")} + ${s("rhythm.accent-mark-size")});
}
/* Chance below 100%: a dashed outline at the same width (style only, no opacity, since shade means velocity). The fill
   stops at the padding box, so the dashes are the step's own colour with the row showing between them. */
.nc-step[data-dim="true"] { border-style: dashed; background-clip: padding-box; }
/* Per-lane length: steps past the end are ghosted on the selected row; the end handle sits after the last step. */
.nc-step[data-out="true"] { border-color: ${s("divider")}; background: transparent; pointer-events: none; }
/* Every lane lays its handle out the same way, selected or not, and the handle takes no width in the row: its negative
   margins cancel its own width and the step gap it adds, so it sits centred in the gap after the last step and the
   cells never move when the selection changes. Unselected lanes keep it hidden (visibility, so it cannot be focused). */
.nc-len-handle {
  display: block;
  visibility: hidden;
  position: relative;
  flex: none;
  align-self: stretch;
  width: ${s("control-gap")};
  margin-inline: calc((${s("control-gap")} + ${s("rhythm.step-gap")}) / -2);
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
  width: ${s("hairline")};
  height: ${s("target-min")};
  max-height: calc(${s("target-min")} / 2);
  transform: translate(-50%, -50%);
  border-inline: ${s("hairline")} solid ${s("text-sub")};
  background: ${s("text-sub")};
}
.nc-row[data-selected="true"] .nc-len-handle { visibility: visible; z-index: 1; }
.nc-len-handle:hover::before, .nc-len-handle[data-dragging="true"]::before { background: ${s("text")}; border-color: ${s("text")}; }
.nc-len-handle:focus-visible { outline: ${s("focus-width")} solid ${s("focus-ring")}; outline-offset: ${s("hairline")}; }
button.nc-pads-label {
  border: 0;
  background: transparent;
  min-height: ${s("target-min")};
  padding: 0;
  font-family: inherit;
  cursor: pointer;
}
button.nc-pads-label[aria-pressed="true"] { color: ${s("accent")}; }
.nc-pad[data-out="true"] { border-color: ${s("divider")}; border-style: dashed; background: transparent; color: ${s("text-sub")}; }
.nc-pad[data-end="true"] { box-shadow: inset calc(-1 * ${s("focus-width")} * 2) 0 0 ${s("text")}; }
.nc-pad[data-end="true"][aria-pressed="true"][data-accent="true"] {
  box-shadow: inset calc(-1 * ${s("focus-width")} * 2) 0 0 ${s("text")}, inset 0 calc(-1 * ${s("rhythm.accent-mark-size")}) 0 0 ${s("rhythm.accent-mark")};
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
  font-size: ${s("label-size")};
  font-weight: ${s("label-weight")};
  letter-spacing: ${s("label-tracking")};
  text-transform: uppercase;
  color: ${s("text")};
}
.nc-step-tools {
  display: flex;
  align-items: stretch;
  gap: ${s("module-gap")};
  margin-bottom: ${s("module-gap")};
}
.nc-step-tools > .nc-seg { flex: 1 1 auto; align-self: flex-end; margin-bottom: 0; }
/* No margin (nor the sparkle's): the row gap already sets the dice off the length handle, and 1024 needs the
   width for 18 px cells now that beats are split by beat-gap. */
.nc-row-dice { flex: none; margin-inline: 0; }
.nc-pads-dice svg { width: calc(${s("target-min")} / 3); height: calc(${s("target-min")} / 3); display: block; margin: auto; }
.nc-fill { padding-inline: ${s("module-gap")}; touch-action: none; user-select: none; -webkit-user-select: none; }
/* Clear is a tap, not a hold: phones still scroll over it. */
.nc-clear { touch-action: manipulation; }
.nc-fill[aria-pressed="true"] { background: ${s("text")}; border-color: ${s("text")}; color: ${s("surface-page")}; }
.nc-pads-step, .nc-pads-play, .nc-fill {
  flex: none;
  min-width: ${s("target-min")};
  min-height: ${s("target-min")};
  border: ${s("hairline")} solid ${s("divider")};
  border-radius: ${s("slot-radius")};
  background: ${s("surface-page")};
  color: ${s("text")};
  font-family: ${s("font-ui")};
  font-size: ${s("label-size")};
  font-weight: ${s("title-weight")};
  letter-spacing: ${s("label-tracking")};
  text-transform: uppercase;
  cursor: pointer;
  transition: none;
}
.nc-pads-play { padding-inline: ${s("module-gap")}; }
.nc-pads-play[aria-pressed="true"] { background: ${s("text")}; border-color: ${s("text")}; color: ${s("surface-page")}; }
.nc-pads-step:focus-visible, .nc-pads-play:focus-visible, .nc-fill:focus-visible {
  outline: ${s("focus-width")} solid ${s("focus-ring")};
  outline-offset: ${s("hairline")};
}
/* Fill and Clear are text actions, like the page's Save and Load (Peter, 2026-10-31: the buttons took too much
   height). Fill held reads as pressed: ink with an ink underline. On a coarse pointer an invisible pad keeps each a
   full target (below). */
:is(.nc-step-tools .nc-fill, .nc-fill.nc-clear) {
  min-width: 0;
  min-height: 0;
  align-self: center;
  border: 0;
  border-bottom: ${s("hairline")} solid transparent;
  border-radius: 0;
  background: transparent;
  padding: 0 0 ${s("control-gap")};
  color: ${s("text-sub")};
  font-weight: ${s("control-weight")};
  transition-property: color, border-color;
  transition-duration: ${s("transition-feedback")};
}
:is(.nc-step-tools .nc-fill, .nc-fill.nc-clear):hover,
:is(.nc-step-tools .nc-fill, .nc-fill.nc-clear)[aria-pressed="true"] { background: transparent; color: ${s("text")}; border-bottom-color: ${s("text")}; }
:is(.nc-step-tools .nc-fill, .nc-fill.nc-clear):focus-visible { outline-offset: ${s("control-gap")}; }
/* Two text actions side by side (Fill, Clear) get the page actions' gap. */
.nc-step-tools .nc-fill + .nc-fill { margin-left: ${s("page-action-gap")}; }
.nc-pad {
  position: relative;
  overflow: hidden;
  min-height: calc(${s("target-min")} * 1.25);
  border: ${s("hairline")} solid ${s("text-sub")};
  border-radius: ${s("slot-radius")};
  background: transparent;
  color: ${s("text-sub")};
  font-family: ${s("font-readout")};
  font-size: ${s("readout-size-small")};
  text-align: start;
  vertical-align: top;
  padding: ${s("control-gap")} ${s("module-gap")};
  cursor: pointer;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  transition: none;
}
/* Pads show the selected lane's steps, so they follow the same rules: fill = velocity, accent = the paper mark,
   chance below 100% = dashed outline. */
.nc-pad[aria-pressed="true"] {
  background: ${s("velocity-fill")};
  border-color: ${s("velocity-fill")};
  color: ${s("rhythm.step-cell-ink")};
}
.nc-pad[aria-pressed="true"][data-accent="true"] {
  box-shadow: inset 0 calc(-1 * ${s("rhythm.accent-mark-size")}) 0 0 ${s("rhythm.accent-mark")};
}
.nc-pad[data-playhead="true"] {
  outline: ${s("playhead-width")} solid ${s("rhythm.playhead")};
  outline-offset: ${s("playhead-offset")};
}
.nc-pad[data-dim="true"] { border-style: dashed; background-clip: padding-box; }
.nc-pads[data-silent="true"] .nc-pad { border-color: ${s("divider")}; color: ${s("text-sub")}; }
.nc-pads[data-silent="true"] .nc-pad[aria-pressed="true"] { background: ${s("text-sub")}; border-color: ${s("text-sub")}; color: ${s("surface-page")}; }
.nc-pad:focus-visible {
  outline: ${s("focus-width")} solid ${s("focus-ring")};
  outline-offset: ${s("hairline")};
}
.nc-step:focus-visible {
  outline: ${s("focus-width")} solid ${s("focus-ring")};
  outline-offset: ${s("hairline")};
}
/* A focused step or pad that is also playing keeps the playhead ring (focus comes later at the same specificity and
   would thin it to focus-width; both are the accent). */
.nc-step[data-playhead="true"]:focus-visible, .nc-pad[data-playhead="true"]:focus-visible {
  outline-width: ${s("playhead-width")};
  outline-offset: ${s("playhead-offset")};
}
.nc-ui-fx {
  margin-inline: calc(${s("module-pad")} * -1);
  padding: ${s("stack-card-pad-y")} ${s("module-pad")};
  min-width: 0;
  transition: none;
}
.nc-ui-fx-name {
  margin: 0 0 ${s("module-gap")} 0;
  font-size: ${s("body-size")};
  font-weight: ${s("fx-name-weight")};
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
  gap: ${s("module-gap")};
  margin-bottom: ${s("module-gap")};
  min-width: 0;
}
.nc-ui-fx-hd > .nc-ui-fx-name { margin: 0 auto 0 0; }
/* A filter curve above the row it draws (Peter, 2026-11-07: "In Sampler, the filter slider belongs UNDER the
   graphic"): its 20 Hz and 20 kHz sit on the canvas's bottom edge, so the next row keeps a gap's distance. */
.nc-ui-fx > .nc-field:has(> .nc-canvas[data-nc-paint="filter"]) + .nc-field { margin-top: ${s("module-gap")}; }
/* Fold (onFold): a −/+ after the switch. Folded, the card keeps its header row only; in a console row from 769 px it
   is a narrow column instead (below). It folds and unfolds at once: no motion. */
.nc-ui-fx-hd > [data-nc-fx-hide] { flex: none; }
/* Like a channel strip's (Peter, 2026-11-01: "the minimize icon should be positioned in the same place as the
   instrument channels"): the fold triangle sits in the card's top-left corner, above the name. */
.nc-ui-fx:has(> .nc-ui-fx-hd > [data-nc-fx-hide]) { position: relative; }
.nc-ui-fx-hd > [data-nc-fx-hide] { position: absolute; top: ${s("control-gap")}; left: ${s("control-gap")}; z-index: 1; }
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
  padding: ${s("hairline")};
  border: 0;
  background: transparent;
  color: ${s("text-sub")};
  line-height: 1;
  cursor: pointer;
}
.nc-fold-toggle:hover { color: ${s("text")}; }
.nc-fold-toggle:focus-visible { outline: ${s("focus-width")} solid ${s("focus-ring")}; outline-offset: ${s("hairline")}; }
.nc-fold-tri {
  display: block;
  width: calc(${s("control-gap")} * 1.5);
  height: calc(${s("control-gap")} * 2);
  background: currentColor;
  clip-path: polygon(0 0, 100% 50%, 0 100%);
  transition: transform ${s("motion-press")} ${s("motion-press-easing")};
}
.nc-fold-toggle[aria-expanded="false"] .nc-fold-tri,
.nc-ui-fx-fold > .nc-fold-tri { transform: scaleX(-1); }
.nc-ui-fx-fold > .nc-fold-tri { flex: none; color: ${s("text-sub")}; }
.nc-ui-fx-fold:hover > .nc-fold-tri { color: ${s("text")}; }
.nc-ui-fx-fold { display: none; }
/* A folded card's column width: fx-fold-width, or fx-fold-width-slim for a card with foldSlim (the Studio's send
   returns; Peter, 2026-11-01: "make send effect minimized state 50% thinner"). */
.nc-ui-fx { --nc-fx-fold-w: ${s("fx-fold-width")}; }
.nc-ui-fx[data-nc-fold-slim] { --nc-fx-fold-w: ${s("fx-fold-width-slim")}; }
.nc-ui-fx[data-nc-folded] > :not(.nc-ui-fx-hd, .nc-token-probe) { display: none; }
.nc-ui-fx[data-nc-folded] > .nc-ui-fx-hd { margin-bottom: 0; }
.nc-ui-fx-fold {
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: ${s("module-gap")};
  flex: 1 1 auto;
  width: 100%;
  min-height: 0;
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: ${s("text-sub")};
  font: inherit;
  cursor: pointer;
  transition: none;
}
.nc-ui-fx-fold:focus-visible { outline: ${s("focus-width")} solid ${s("focus-ring")}; outline-offset: ${s("control-gap")}; }
/* The on/off word as the switch draws it: off text-sub, on text with the accent hairline. */
.nc-ui-fx-fold-state {
  padding-bottom: ${s("control-gap")};
  border-bottom: ${s("hairline")} solid transparent;
  font-size: ${s("label-size")};
  font-weight: ${s("control-weight")};
  letter-spacing: ${s("label-tracking")};
  text-transform: uppercase;
  line-height: ${s("label-leading")};
}
.nc-ui-fx-fold[data-on="true"] .nc-ui-fx-fold-state { color: ${s("text")}; border-bottom-color: ${s("accent")}; }
/* The name read bottom to top (the Studio's instrument spine). */
.nc-ui-fx-fold-name {
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  font-size: ${s("body-size")};
  font-weight: ${s("fx-name-weight")};
  color: ${s("text")};
  white-space: nowrap;
}
.nc-ui-fx-fold:hover .nc-ui-fx-fold-state { color: ${s("text")}; }
/* The slim column (fx-fold-width-slim): the same parts, the on/off word a step smaller so OFF fits with room. */
.nc-ui-fx[data-nc-fold-slim] .nc-ui-fx-fold-state { font-size: ${s("scale-size")}; letter-spacing: 0; }
.nc-ui-fx-visual { display: block; width: 100%; height: ${s("display-height")}; }
/* Level steps (level-steps.js, Gate's strip): a display like the EQ graph's, a column per step (beats a gap apart,
   swing widening the first of each pair), the level a soft bar, the shape's curve in the accent over it, the playing
   step ringed (the accent while locked to Play, quieter while it runs free). Under it the step numbers and the shape
   tabs. A long press opens the shape picker over the step. */
.nc-lsteps { position: relative; min-width: 0; margin-bottom: ${s("control-gap")}; }
.nc-lsteps-plot {
  position: relative;
  display: flex;
  align-items: stretch;
  gap: ${s("slot-gap")};
  height: ${s("level-steps-height")};
  padding: calc(${s("slot-gap")} * 2);
  background: ${s("eq-graph-bg")};
  border-radius: ${s("slot-radius")};
  box-shadow: inset 0 0 0 ${s("hairline")} ${s("divider")};
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  cursor: ns-resize;
}
.nc-lsteps-plot:focus-visible { outline: ${s("focus-width")} solid ${s("focus-ring")}; outline-offset: ${s("hairline")}; }
.nc-ui-fx[data-nc-max] .nc-lsteps-plot { height: ${s("level-steps-height-max")}; }
.nc-lsteps-step { position: relative; flex: var(--nc-lsteps-grow, 1) 1 0; min-width: 0; border-radius: ${s("slot-radius")}; }
.nc-lsteps-step[data-beat="true"], .nc-lsteps-axis > span[data-beat="true"] { margin-inline-start: calc(${s("beat-gap")} - ${s("slot-gap")}); }
.nc-lsteps-step > svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; overflow: visible; pointer-events: none; }
.nc-lsteps-level { fill: ${s("level-steps-bar")}; }
.nc-lsteps-env { fill: ${s("level-steps-curve")}; }
.nc-lsteps-top { fill: none; stroke: ${s("level-steps-curve")}; stroke-width: ${s("grid-stroke")}; vector-effect: non-scaling-stroke; }
.nc-lsteps-floor { stroke: ${s("divider")}; stroke-width: ${s("grid-stroke")}; vector-effect: non-scaling-stroke; }
.nc-lsteps-step[data-zero="true"] .nc-lsteps-floor { stroke: ${s("text-sub")}; stroke-dasharray: 2 2; }
/* 1/8T with 16 steps: 13-16 don't play. Dashed and empty, as a step grid's out-of-range steps. */
.nc-lsteps-step[data-out="true"] { box-shadow: inset 0 0 0 ${s("hairline")} ${s("divider")}; }
.nc-lsteps-step[data-out="true"] .nc-lsteps-level, .nc-lsteps-step[data-out="true"] .nc-lsteps-env { fill: transparent; }
.nc-lsteps-step[data-out="true"] .nc-lsteps-top { stroke: ${s("divider")}; }
.nc-lsteps-step[data-playhead="true"] { z-index: 1; outline: ${s("playhead-width")} solid ${s("playhead")}; outline-offset: ${s("playhead-offset")}; }
.nc-lsteps-step[data-playhead="true"][data-locked="false"] { outline-color: ${s("level-steps-free")}; outline-width: ${s("hairline")}; }
.nc-lsteps-step[data-focus="true"] { box-shadow: inset 0 calc(${s("playhead-width")} * -1) 0 0 ${s("focus-ring")}; }
.nc-lsteps-plot:not(:focus-visible) .nc-lsteps-step[data-focus="true"] { box-shadow: none; }
.nc-lsteps[data-on="false"] .nc-lsteps-env, .nc-lsteps[data-on="false"] .nc-lsteps-level { fill: ${s("divider")}; }
.nc-lsteps[data-on="false"] .nc-lsteps-top { stroke: ${s("text-sub")}; }
.nc-lsteps-step[data-dragging="true"]::after {
  content: attr(data-level);
  position: absolute;
  left: 50%;
  bottom: 100%;
  transform: translate(-50%, calc(calc(${s("slot-gap")} * 2) * -1));
  padding: calc(${s("slot-gap")} / 2) calc(${s("slot-gap")} * 2);
  border-radius: ${s("slot-radius")};
  background: ${s("accent")};
  color: ${s("on-accent")};
  font-family: ${s("font-readout")};
  font-size: ${s("readout-size-small")};
  white-space: nowrap;
  pointer-events: none;
}
.nc-lsteps-axis {
  display: flex;
  gap: ${s("slot-gap")};
  padding: ${s("slot-gap")} calc(${s("slot-gap")} * 2) 0;
  font-family: ${s("font-readout")};
  font-size: ${s("slot-font-size")};
  line-height: 1;
  color: ${s("text-sub")};
}
.nc-lsteps-axis > span { flex: var(--nc-lsteps-grow, 1) 1 0; min-width: 0; }
.nc-lsteps-shapes { display: flex; border-bottom: ${s("hairline")} solid ${s("divider")}; margin-top: ${s("control-gap")}; min-width: 0; }
.nc-lsteps-shapes[hidden] { display: none; }
.nc-lsteps-shape, .nc-lsteps-pick > button {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${s("slot-gap")};
  border: 0;
  background: transparent;
  color: ${s("text-sub")};
  font-family: ${s("font-ui")};
  font-size: ${s("label-size")};
  cursor: pointer;
  white-space: nowrap;
}
.nc-lsteps-shape { position: relative; flex: 1 1 0; min-width: 0; padding: ${s("slot-gap")} 0 ${s("control-gap")}; }
.nc-lsteps-shape:hover, .nc-lsteps-pick > button:hover { color: ${s("text")}; }
.nc-lsteps-shape[aria-selected="true"] { color: ${s("text")}; }
.nc-lsteps-shape[aria-selected="true"]::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: calc(${s("hairline")} * -1);
  height: ${s("tab-mark")};
  background: ${s("accent")};
}
.nc-lsteps-shape:focus-visible, .nc-lsteps-pick > button:focus-visible { outline: ${s("focus-width")} solid ${s("focus-ring")}; outline-offset: calc(${s("focus-width")} * -1); }
.nc-lsteps-ico { width: calc(${s("label-size")} * 1.8); height: calc(${s("label-size")} * 0.9); overflow: visible; }
.nc-lsteps-ico path { fill: none; stroke: currentColor; stroke-width: ${s("curve-stroke")}; vector-effect: non-scaling-stroke; }
.nc-lsteps-pick {
  position: absolute;
  z-index: 3;
  top: 0;
  left: var(--nc-lsteps-pick-x, 0);
  display: flex;
  align-items: stretch;
  gap: ${s("slot-gap")};
  padding: calc(${s("slot-gap")} * 2);
  background: ${s("surface-page")};
  border-radius: ${s("slot-radius")};
  box-shadow: 0 0 0 ${s("hairline")} ${s("divider")};
}
.nc-lsteps-pick[hidden] { display: none; }
.nc-lsteps-pick-head { align-self: center; padding: 0 calc(${s("slot-gap")} * 2); font-family: ${s("font-readout")}; font-size: ${s("readout-size-small")}; color: ${s("text-sub")}; white-space: nowrap; }
.nc-lsteps-pick > button { padding: calc(${s("slot-gap")} * 2); border-radius: ${s("slot-radius")}; }
.nc-lsteps-pick > button[aria-checked="true"] { color: ${s("on-accent")}; background: ${s("accent")}; }
@media (pointer: coarse) {
  .nc-lsteps-shape, .nc-lsteps-pick > button { min-height: ${s("target-min")}; justify-content: center; }
  .nc-lsteps-pick > button { min-width: ${s("target-min")}; }
}
/* EQ graph (eq-graph.js): a display at the top of an EQ card. A plot a touch off the card's shade, a hairline frame,
   the spectrum and curve canvases filling it, and one dot per band (its own colour) over them, each a 44 px target. */
.nc-eq { position: relative; min-width: 0; margin-bottom: ${s("control-gap")}; }
.nc-eq-plot {
  position: relative;
  height: ${s("eq-graph-height")};
  background: ${s("eq-graph-bg")};
  border-radius: ${s("slot-radius")};
  box-shadow: inset 0 0 0 ${s("hairline")} ${s("divider")};
}
.nc-eq-plot > canvas { position: absolute; inset: 0; display: block; width: 100%; height: 100%; pointer-events: none; }
.nc-eq-node {
  --nc-eq-tone: ${s("eq-curve")};
  position: absolute;
  width: ${s("eq-node-size")};
  height: ${s("eq-node-size")};
  margin: calc(${s("eq-node-size")} / -2) 0 0 calc(${s("eq-node-size")} / -2);
  border-radius: 50%;
  background: var(--nc-eq-tone);
  box-shadow: 0 0 0 ${s("hairline")} ${s("eq-graph-bg")};
  cursor: grab;
  touch-action: none;
  outline: none;
  z-index: 1;
}
.nc-eq-node[data-tone="1"] { --nc-eq-tone: ${s("eq-band-1")}; }
.nc-eq-node[data-tone="2"] { --nc-eq-tone: ${s("eq-band-2")}; }
.nc-eq-node[data-tone="3"] { --nc-eq-tone: ${s("eq-band-3")}; }
.nc-eq-node[data-tone="4"] { --nc-eq-tone: ${s("eq-band-4")}; }
.nc-eq-node[data-tone="5"] { --nc-eq-tone: ${s("eq-band-5")}; }
/* The hit area (target-min), and a soft halo in the band's colour while it is hovered, focused or dragged. */
.nc-eq-node::before {
  content: "";
  position: absolute;
  left: 50%;
  top: 50%;
  width: ${s("target-min")};
  height: ${s("target-min")};
  transform: translate(-50%, -50%);
  border-radius: 50%;
}
.nc-eq-node::after {
  content: "";
  position: absolute;
  inset: calc(${s("control-gap")} * -1.5);
  border-radius: 50%;
  background: color-mix(in srgb, var(--nc-eq-tone) 24%, transparent);
  transform: scale(0);
  transition: transform ${s("motion-press")} ${s("motion-press-easing")};
  pointer-events: none;
}
/* With a mouse the hit area is a little wider than the dot, not the touch target: five bands sit close in a card, and
   a 44 px area let a neighbour's dot take the press (Peter, 2026-11-28). The dot in use comes to the front. */
@media (hover: hover) and (pointer: fine) {
  .nc-eq-node::before { width: calc(${s("eq-node-size")} + ${s("control-gap")} * 2); height: calc(${s("eq-node-size")} + ${s("control-gap")} * 2); }
}
.nc-eq-node:hover, .nc-eq-node[data-active="true"], .nc-eq-node[data-drag="true"] { z-index: 2; }
.nc-eq-node:hover::after, .nc-eq-node[data-active="true"]::after { transform: scale(1); }
.nc-eq-node[data-drag="true"] { cursor: grabbing; }
.nc-eq-node:focus-visible { box-shadow: 0 0 0 calc(${s("hairline")} * 2) ${s("eq-graph-bg")}, 0 0 0 calc(${s("hairline")} * 2 + ${s("focus-width")}) ${s("focus-ring")}; }
.nc-eq[data-on="false"] .nc-eq-node { --nc-eq-tone: ${s("text-sub")}; }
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
  padding: ${s("control-gap")} calc(${s("control-gap")} * 1.5);
  border-radius: ${s("slot-radius")};
  background: ${s("eq-graph-bg")};
  box-shadow: inset 0 0 0 ${s("hairline")} ${s("divider")};
  color: ${s("text")};
  font-size: ${s("label-size")};
  font-weight: ${s("label-weight")};
  letter-spacing: ${s("label-tracking")};
  line-height: ${s("label-leading")};
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
  pointer-events: none;
}
.nc-eq-tip[hidden] { display: none; }
.nc-eq-tip-name { display: inline-flex; align-items: center; gap: ${s("control-gap")}; font-weight: 600; }
.nc-eq-tip-name::before { content: ""; width: ${s("control-gap")}; height: ${s("control-gap")}; border-radius: 50%; background: var(--nc-eq-tone, ${s("eq-curve")}); }
.nc-eq-tip[data-tone="1"] { --nc-eq-tone: ${s("eq-band-1")}; }
.nc-eq-tip[data-tone="2"] { --nc-eq-tone: ${s("eq-band-2")}; }
.nc-eq-tip[data-tone="3"] { --nc-eq-tone: ${s("eq-band-3")}; }
.nc-eq-tip[data-tone="4"] { --nc-eq-tone: ${s("eq-band-4")}; }
.nc-eq-tip[data-tone="5"] { --nc-eq-tone: ${s("eq-band-5")}; }
/* Maximize (controls.js setMax): four corner ticks, out to maximize and in to restore, after the switch. */
.nc-fx-max, .nc-fx-close {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  margin: 0;
  padding: ${s("hairline")};
  border: 0;
  background: transparent;
  color: ${s("text-sub")};
  font: inherit;
  line-height: 1;
  cursor: pointer;
}
.nc-fx-max[hidden] { display: none; }
.nc-fx-max:hover, .nc-fx-close:hover { color: ${s("text")}; }
.nc-fx-max:focus-visible, .nc-fx-close:focus-visible { outline: ${s("focus-width")} solid ${s("focus-ring")}; outline-offset: ${s("hairline")}; }
.nc-fx-close { font-size: ${s("title-size")}; padding-inline: ${s("control-gap")}; }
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
  padding: 0 ${s("hairline")};
  border: 0;
  background: transparent;
  color: ${s("text-sub")};
  font-family: ${s("font-readout")};
  font-size: ${s("body-size")};
  line-height: 1;
  cursor: pointer;
}
.nc-fx-remove::before {
  content: "";
  position: absolute;
  top: 50%;
  left: calc(${s("control-gap")} * -1);
  right: calc(${s("control-gap")} * -1);
  height: max(100%, calc(${s("control-gap")} * 5));
  transform: translateY(-50%);
}
.nc-fx-remove:hover { color: ${s("text")}; }
.nc-fx-remove:focus-visible { outline: ${s("focus-width")} solid ${s("focus-ring")}; outline-offset: ${s("hairline")}; }
.nc-fx-remove[hidden],
.nc-ui-fx[data-nc-folded] > .nc-ui-fx-hd > .nc-fx-remove,
.nc-ui-fx[data-nc-max="over"] > .nc-ui-fx-hd > .nc-fx-remove { display: none; }
.nc-fx-max-icon { position: relative; display: block; width: calc(${s("control-gap")} * 2.5); height: calc(${s("control-gap")} * 2.5); }
.nc-fx-max-icon > i {
  position: absolute;
  width: calc(${s("control-gap")} * 1.1);
  height: calc(${s("control-gap")} * 1.1);
  border: 0 solid currentColor;
  transition: transform ${s("motion-press")} ${s("motion-press-easing")};
}
.nc-fx-max-icon > i:nth-child(1) { left: 0; top: 0; border-left-width: calc(${s("hairline")} * 1.5); border-top-width: calc(${s("hairline")} * 1.5); }
.nc-fx-max-icon > i:nth-child(2) { right: 0; top: 0; border-right-width: calc(${s("hairline")} * 1.5); border-top-width: calc(${s("hairline")} * 1.5); }
.nc-fx-max-icon > i:nth-child(3) { left: 0; bottom: 0; border-left-width: calc(${s("hairline")} * 1.5); border-bottom-width: calc(${s("hairline")} * 1.5); }
.nc-fx-max-icon > i:nth-child(4) { right: 0; bottom: 0; border-right-width: calc(${s("hairline")} * 1.5); border-bottom-width: calc(${s("hairline")} * 1.5); }
.nc-fx-max[aria-pressed="true"] .nc-fx-max-icon > i { transform: rotate(180deg); }
/* Maximized: a taller plot, and the dials in columns under it (row and over). */
.nc-ui-fx[data-nc-max] .nc-eq-plot { height: ${s("eq-graph-height-max")}; }
.nc-ui-fx[data-nc-max="over"],
.nc-module-body[data-nc-layout="console"] .nc-ui-fx[data-nc-max="row"] {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, calc(${s("fx-card-width")} * 0.6)), 1fr));
  column-gap: calc(${s("module-pad")} * 2);
  row-gap: ${s("module-gap")};
  align-content: start;
}
/* Maximized, the dials sit on one line (Peter, 2026-11-01): as many columns as the card has dials (--nc-fx-dials,
   set by controls.js), sharing the width. */
.nc-ui-fx[data-nc-max="over"][style*="--nc-fx-dials"],
.nc-module-body[data-nc-layout="console"] .nc-ui-fx[data-nc-max="row"][style*="--nc-fx-dials"] {
  grid-template-columns: repeat(var(--nc-fx-dials), minmax(0, 1fr));
  column-gap: ${s("module-pad")};
}
.nc-ui-fx[data-nc-max="row"] > :is(.nc-ui-fx-hd, .nc-eq, .nc-ui-more, .nc-ui-fx-fold, .nc-note),
.nc-ui-fx[data-nc-max="over"] > :is(.nc-ui-fx-hd, .nc-eq, .nc-ui-more, .nc-ui-fx-fold, .nc-note) { grid-column: 1 / -1; }
.nc-ui-fx[data-nc-max] > .nc-eq { margin-bottom: ${s("module-gap")}; }
/* Over the modules (an instrument's Hacks column): a panel three module widths wide, in its module, above the rest. */
.nc-module:has(.nc-ui-fx[data-nc-max="over"]) { position: relative; z-index: ${s("eq-panel-layer")}; }
.nc-ui-fx[data-nc-max="over"] {
  position: absolute;
  z-index: ${s("eq-panel-layer")};
  margin: 0;
  box-shadow: 0 0 0 ${s("hairline")} ${s("text-sub")};
}
.nc-fx-ghost { margin-inline: calc(${s("module-pad")} * -1); }
.nc-ui-more > summary {
  display: flex;
  align-items: center;
  padding-block: ${s("control-gap")};
  cursor: pointer;
  font-size: ${s("label-size")};
  font-weight: ${s("label-weight")};
  letter-spacing: ${s("label-tracking")};
  text-transform: uppercase;
  color: ${s("text-sub")};
}
.nc-ui-more > summary:hover { color: ${s("text")}; }
.nc-ui-more > summary:focus-visible { outline: ${s("focus-width")} solid ${s("focus-ring")}; outline-offset: calc(${s("focus-width")} * -1); }
/* Group (group.js): a collapsible run of a module's controls. Its header is the More toggle's look (label style,
   text-sub, hover to text) as a real button: the title with the -/+ mark at the end of its line, and while closed a
   quiet summary on its own line under them, wrapping rather than cut (a narrow column still shows all of it).
   Open or closed at once: no motion. Open, its controls space as the module's own do. */
.nc-group { display: flex; flex-direction: column; gap: ${s("module-pad")}; min-width: 0; }
.nc-group-toggle {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: baseline;
  column-gap: ${s("module-gap")};
  row-gap: ${s("control-gap")};
  width: 100%;
  min-width: 0;
  margin: 0;
  padding: ${s("control-gap")} 0;
  border: 0;
  background: transparent;
  cursor: pointer;
  font-family: ${s("font-ui")};
  font-size: ${s("label-size")};
  font-weight: ${s("label-weight")};
  letter-spacing: ${s("label-tracking")};
  text-transform: uppercase;
  text-align: start;
  color: ${s("text-sub")};
}
.nc-group-toggle:hover { color: ${s("text")}; }
.nc-group-toggle:focus-visible { outline: ${s("focus-width")} solid ${s("focus-ring")}; outline-offset: calc(${s("focus-width")} * -1); }
.nc-group-title { grid-area: 1 / 1; min-width: 0; }
.nc-group-summary {
  grid-area: 2 / 1 / 3 / -1;
  min-width: 0;
  overflow-wrap: anywhere;
  font-family: ${s("font-readout")};
  font-size: ${s("readout-size-small")};
  letter-spacing: normal;
  text-transform: none;
}
.nc-group-mark { grid-area: 1 / 2; font-family: ${s("font-readout")}; }
.nc-group-summary:empty, .nc-group[data-nc-open="true"] .nc-group-summary { display: none; }
.nc-group-body { display: flex; flex-direction: column; gap: ${s("module-pad")}; min-width: 0; }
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
  padding: 0 0 ${s("control-gap")};
  border: 0;
  border-bottom: ${s("hairline")} solid transparent;
  background: transparent;
  cursor: pointer;
  font: inherit;
  font-size: ${s("label-size")};
  font-weight: ${s("control-weight")};
  letter-spacing: ${s("label-tracking")};
  text-transform: uppercase;
  color: ${s("text-sub")};
  transition-property: color, border-color;
  transition-duration: ${s("transition-feedback")};
}
.nc-ui-switch[aria-checked="true"] { color: ${s("text")}; border-bottom-color: ${s("accent")}; }
.nc-ui-switch:hover { color: ${s("text")}; border-bottom-color: ${s("text")}; }
.nc-ui-switch:focus-visible { outline: ${s("focus-width")} solid ${s("focus-ring")}; outline-offset: ${s("control-gap")}; }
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
    width: max(100%, ${s("target-min")});
    height: max(100%, ${s("target-min")});
    transform: translate(-50%, -50%);
  }
  .nc-toggle { overflow: visible; text-overflow: clip; }
  .nc-select { min-height: ${s("target-min")}; }
}
/* A panel (Rhythm's Parameters, under the grid): a page-coloured area, full bleed to the module's sides and
   bottom, a hairline above, a title and what it edits, and its controls in columns from 1024 px. */
.nc-section[data-nc-panel="true"] {
  flex: 1 0 auto;
  margin-inline: calc(${s("module-pad")} * -1);
  margin-bottom: calc(${s("module-pad")} * -1);
  padding: ${s("module-pad")};
  background: ${s("surface-page")};
  border-top: ${s("hairline")} solid ${s("divider")};
}
.nc-panel-hd {
  display: flex;
  align-items: baseline;
  gap: ${s("module-gap")};
  min-width: 0;
}
.nc-panel-title {
  margin: 0;
  font-size: ${s("title-size")};
  font-weight: ${s("title-weight")};
  letter-spacing: ${s("title-tracking")};
  white-space: nowrap;
}
.nc-panel-subject {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: ${s("font-readout")};
  font-size: ${s("readout-size-small")};
  color: ${s("text-sub")};
}
.nc-section[data-nc-lane="1"] .nc-panel-subject { color: ${s("rhythm.lane-1")}; }
.nc-section[data-nc-lane="2"] .nc-panel-subject { color: ${s("rhythm.lane-2")}; }
.nc-section[data-nc-lane="3"] .nc-panel-subject { color: ${s("rhythm.lane-3")}; }
.nc-section[data-nc-lane="4"] .nc-panel-subject { color: ${s("rhythm.lane-4")}; }
.nc-panel-body {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${s("module-pad")};
  min-width: 0;
}
.nc-canvas {
  width: 100%;
  height: ${s("display-height")};
  display: block;
  background: transparent;
}
.nc-note {
  /* The containing block for its absolute token probe, so overflow: hidden clips the probe after a long note. */
  position: relative;
  margin: 0;
  min-width: 0;
  color: ${s("text-sub")};
  font-family: ${s("font-readout")};
  font-size: ${s("readout-size-small")};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.nc-note[data-nc-tone="danger"] { color: ${s("danger")}; }
.nc-knob {
  width: ${s("knob-size")};
  height: ${s("knob-size")};
  flex: none;
  border-radius: 50%;
  border: ${s("hairline")} solid ${s("divider")};
  background: ${s("surface-page")};
  position: relative;
  padding: 0;
  touch-action: none;
  cursor: pointer;
  transition: none;
}
.nc-knob-mark {
  position: absolute;
  left: 50%;
  top: ${s("control-gap")};
  width: ${s("hairline")};
  height: ${s("control-gap")};
  background: ${s("text")};
  transform-origin: center ${s("module-gap")};
  transform: rotate(calc(var(--knob-turn, 0) * 1deg));
  transition: none;
}
.nc-knob:focus-visible {
  outline: ${s("focus-width")} solid ${s("focus-ring")};
  outline-offset: ${s("hairline")};
}
/* Tabs stay on one line (no height jump); a tab that does not fit gives way with an ellipsis, and its full text stays
   its accessible name. */
.nc-choice-row {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: ${s("control-gap")} ${s("header-gap")};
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
  border-bottom: ${s("hairline")} solid transparent;
  background: transparent;
  color: ${s("text-sub")};
  font-family: ${s("font-readout")};
  font-size: ${s("readout-size-small")};
  padding: ${s("control-gap")} 0;
  cursor: pointer;
  transition: none;
}
/* On touch a tab cut to an ellipsis is still a full target: never narrower or shorter than target-min. */
@media (pointer: coarse) {
  .nc-choice { min-width: ${s("target-min")}; min-height: ${s("target-min")}; }
  /* Tabs that cannot shrink below target-min scroll within their row (no visible scrollbar), never the page. */
  .nc-choice-row { overflow-x: auto; scrollbar-width: none; }
  .nc-choice-row::-webkit-scrollbar { display: none; }
}
/* A captioned row (Gate's Rate in a narrow FX card): the label, then the tabs packed close so short ones never cut. */
.nc-choice-caption { flex: 0 0 auto; margin-inline-end: auto; }
.nc-choice-row[data-nc-caption] { gap: ${s("control-gap")}; margin-bottom: ${s("control-gap")}; }
.nc-choice-row[data-nc-caption] > .nc-choice { flex: 0 0 auto; overflow: visible; }
.nc-choice[aria-selected="true"] {
  color: ${s("text")};
  border-bottom-color: ${s("accent")};
}
.nc-choice:focus-visible {
  outline: ${s("focus-width")} solid ${s("focus-ring")};
  outline-offset: ${s("hairline")};
}
/* Pad grid (NYX): pads as the way in. Empty pads are shaded and say Load; filled pads carry a lane-coloured bar and
   a mini waveform; the selected pad is outlined in the accent. */
.nc-padgrid { position: relative; }
.nc-padgrid-pads { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: ${s("control-gap")}; }
.nc-padgrid-pads[data-nc-columns="4"] { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.nc-padgrid-pad {
  position: relative;
  display: grid;
  grid-template-rows: auto 1fr;
  align-content: start;
  min-width: 0;
  min-height: calc(${s("target-min")} * 1.5);
  padding: ${s("control-gap")} ${s("control-gap")} ${s("control-gap")} calc(${s("control-gap")} * 2);
  border: ${s("hairline")} solid ${s("text-sub")};
  border-radius: ${s("slot-radius")};
  background: transparent;
  color: ${s("text")};
  font-family: ${s("font-ui")};
  font-size: ${s("label-size")};
  text-align: left;
  cursor: pointer;
  -webkit-touch-callout: none;
  user-select: none;
  touch-action: manipulation;
}
.nc-padgrid-pad-bar {
  position: absolute;
  inset-block: ${s("control-gap")};
  inset-inline-start: ${s("hairline")};
  width: ${s("focus-width")};
  background: currentColor;
}
.nc-padgrid-pad-name { justify-self: start; align-self: flex-start; max-width: 100%; font-weight: ${s("control-weight")}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.nc-padgrid-pad-hint { display: none; color: ${s("text-sub")}; font-size: ${s("readout-size-small")}; }
.nc-padgrid-pad-badge {
  position: absolute;
  inset-block-start: ${s("control-gap")};
  inset-inline-end: ${s("control-gap")};
  color: ${s("text-sub")};
  font-family: ${s("font-readout")};
  font-size: ${s("readout-size-small")};
  line-height: 1;
}
.nc-padgrid-pad-badge:empty { display: none; }
.nc-padgrid-pad-wave { width: 100%; height: ${s("slider-pitch")}; align-self: end; }
.nc-padgrid-pad-wave path { fill: currentColor; fill-opacity: 0.35; stroke: currentColor; stroke-width: 0.6; vector-effect: non-scaling-stroke; }
.nc-padgrid-pad[data-nc-lane="1"] :is(.nc-padgrid-pad-bar, .nc-padgrid-pad-wave) { color: ${s("rhythm.lane-1")}; }
.nc-padgrid-pad[data-nc-lane="2"] :is(.nc-padgrid-pad-bar, .nc-padgrid-pad-wave) { color: ${s("rhythm.lane-2")}; }
.nc-padgrid-pad[data-nc-lane="3"] :is(.nc-padgrid-pad-bar, .nc-padgrid-pad-wave) { color: ${s("rhythm.lane-3")}; }
.nc-padgrid-pad[data-nc-lane="4"] :is(.nc-padgrid-pad-bar, .nc-padgrid-pad-wave) { color: ${s("rhythm.lane-4")}; }
.nc-padgrid-pad[data-empty="true"] {
  align-content: center;
  justify-items: center;
  text-align: center;
  padding-inline-start: ${s("control-gap")};
  border-color: ${s("divider")};
  background: ${s("divider")};
  color: ${s("text-sub")};
}
.nc-padgrid-pad[data-empty="true"] .nc-padgrid-pad-name { font-weight: inherit; font-size: ${s("body-size")}; }
.nc-padgrid-pad[data-empty="true"] .nc-padgrid-pad-hint { display: block; }
.nc-padgrid-pad[data-hint="true"] .nc-padgrid-pad-hint { display: block; justify-self: start; max-width: 100%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.nc-padgrid-pad[data-empty="true"] :is(.nc-padgrid-pad-bar, .nc-padgrid-pad-wave) { display: none; }
.nc-padgrid-pad:hover { border-color: ${s("text")}; }
.nc-padgrid-pad[data-selected="true"] { border-color: ${s("accent")}; box-shadow: inset 0 0 0 ${s("hairline")} ${s("accent")}; }
.nc-padgrid-rename {
  position: absolute;
  z-index: 3;
  min-height: ${s("target-min")};
  padding: 0 ${s("control-gap")};
  border: ${s("hairline")} solid ${s("accent")};
  border-radius: ${s("slot-radius")};
  background: ${s("surface-page")};
  color: ${s("text")};
  font-family: ${s("font-ui")};
  font-size: ${s("label-size")};
  font-weight: ${s("control-weight")};
}
.nc-padgrid-rename:focus-visible { outline: ${s("focus-width")} solid ${s("focus-ring")}; outline-offset: ${s("hairline")}; }
.nc-padgrid-pad[data-dragging="true"] { border-style: dashed; color: ${s("text-sub")}; }
.nc-padgrid-pad[data-drop="true"] { border-style: dashed; border-color: ${s("accent")}; }
.nc-padgrid-pad[data-playing="true"] .nc-padgrid-pad-wave path { fill-opacity: 0.7; }
.nc-padgrid-pad:focus-visible { outline: ${s("focus-width")} solid ${s("focus-ring")}; outline-offset: ${s("hairline")}; }
.nc-slot-row { position: relative; }
.nc-slot-menu {
  position: absolute;
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: ${s("control-gap")};
  min-width: ${s("name-width")};
  padding: ${s("control-gap")};
  background: ${s("surface-page")};
  border: ${s("hairline")} solid ${s("divider")};
  color: ${s("text")};
}
.nc-menu-btn {
  display: flex;
  align-items: center;
  min-height: ${s("target-min")};
  border: 0;
  background: transparent;
  color: ${s("text")};
  font-family: ${s("font-readout")};
  font-size: ${s("readout-size-small")};
  text-align: left;
  padding: 0;
  cursor: pointer;
  transition: none;
}
/* 44 px on every pointer (desktop too): a touch band drawn at the 20 px slider pitch; the extra height overlaps the
   gaps, not the rows. */
.nc-field[data-nc-slider] .nc-range {
  height: ${s("target-min")};
  margin-block: calc((${s("slider-pitch")} - ${s("target-min")}) / 2);
}
/* M and S on touch: each a full target-min box (the button paints smaller inside), touching, never overlapping.
   Only on a coarse pointer: on every pointer it made each lane target-min tall on desktop (Rhythm #40). */
@media (pointer: coarse) {
  .nc-ms-wrap { flex-basis: ${s("target-min")}; height: ${s("target-min")}; }
  .nc-ms-wrap + .nc-ms-wrap { margin-inline-start: calc(${s("module-gap")} * -1); }
  /* The ×'s touch target: target-min tall, out to the card's padding on the right; never over maximize. */
  .nc-fx-remove::before { height: max(100%, ${s("target-min")}); right: calc(${s("control-gap")} * -3); }
  .nc-fold-toggle::before {
    content: "";
    position: absolute;
    left: 50%;
    top: 50%;
    width: max(100%, ${s("target-min")});
    height: max(100%, ${s("target-min")});
    transform: translate(-50%, -50%);
  }
  .nc-ms {
    inset: calc((${s("target-min")} - ${s("slider-pitch")}) / 2);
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
  outline: ${s("focus-width")} solid ${s("focus-ring")};
  outline-offset: ${s("hairline")};
}
/* A hit pad grows a control that cannot grow its look to target-min, on every pointer. */
.nc-hit {
  display: block;
  position: absolute;
  pointer-events: auto;
  left: 50%;
  top: 50%;
  width: ${s("target-min")};
  height: ${s("target-min")};
  transform: translate(-50%, -50%);
}
@media (pointer: coarse) {
  .nc-hit { width: ${s("target-min-coarse")}; height: ${s("target-min-coarse")}; }
}
/* nc-ui step editor (openStepEditor): long-press a step for velocity and chance. Sits under the step;
   a bottom sheet at phone widths. Rows are 44 px so the sliders are thumb-sized. */
.nc-step-editor {
  position: fixed;
  z-index: 4;
  display: flex;
  flex-direction: column;
  gap: ${s("module-gap")};
  width: calc(${s("name-width")} * 6);
  max-width: calc(100vw - 2 * ${s("module-gap")});
  padding: ${s("module-gap")};
  background: ${s("surface-page")};
  border: ${s("hairline")} solid ${s("divider")};
  color: ${s("text")};
}
/* The step being edited: a dark ring (as Bass marks its selected pad), full strength, fill unchanged. */
.nc-pad[data-editing="true"], .nc-step-wrap[data-editing="true"] .nc-step {
  outline: ${s("focus-width")} solid ${s("text")};
  outline-offset: ${s("hairline")};
}
.nc-step-editor-scrim[data-placement="sheet"] { z-index: 4; background: ${s("dialog-scrim")}; }
.nc-step-editor[data-placement="sheet"] { z-index: 5; }
.nc-step-editor-head { display: flex; align-items: center; justify-content: space-between; gap: ${s("module-gap")}; }
.nc-step-editor-row {
  display: flex;
  align-items: center;
  gap: ${s("module-gap")};
  min-height: ${s("target-min")};
}
.nc-step-editor-row .nc-label { flex: none; min-width: ${s("name-width")}; }
.nc-step-editor-row .nc-range { flex: 1 1 0; min-width: 0; height: ${s("target-min")}; }
.nc-step-editor-row .nc-readout { flex: none; min-width: ${s("name-width")}; text-align: right; }
.nc-step-editor-done {
  min-width: ${s("target-min")};
  min-height: ${s("target-min")};
  border: 0;
  background: none;
  color: ${s("text")};
  font-family: ${s("font-ui")};
  font-size: ${s("label-size")};
  font-weight: ${s("title-weight")};
  letter-spacing: ${s("label-tracking")};
  text-transform: uppercase;
  cursor: pointer;
  transition: none;
}
.nc-step-editor-done:focus-visible { outline: ${s("focus-width")} solid ${s("focus-ring")}; outline-offset: ${s("hairline")}; }
.nc-step-editor[data-placement="sheet"] {
  left: 0;
  right: 0;
  bottom: 0;
  width: auto;
  max-width: none;
  padding-bottom: calc(${s("module-gap")} + env(safe-area-inset-bottom));
  border-width: ${s("hairline")} 0 0;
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
  gap: ${s("toast-gap")};
  max-width: calc(100vw - 2 * ${s("toast-offset")});
  min-height: ${s("toast-target")};
  padding: 0 0 0 ${s("toast-pad-x")};
  border-radius: ${s("toast-radius")};
  background: ${s("toast-bg")};
  color: ${s("toast-text")};
  font-family: ${s("font-ui")};
  font-size: ${s("toast-font-size")};
  line-height: ${s("label-leading")};
  white-space: nowrap;
  pointer-events: auto;
  opacity: 0;
  transition: opacity ${s("motion-fade")} ${s("motion-fade-easing")};
}
.nc-ui-toast[data-placement="bottom"] { bottom: calc(${s("toast-offset")} + env(safe-area-inset-bottom)); }
.nc-ui-toast[data-placement="top"] { top: calc(${s("toast-offset")} + env(safe-area-inset-top)); }
/* In the Studio (html[data-nc-hosted]) the frame is as tall as its page: toasts and sheets keep to the part you can
   see, which the Studio writes as --nc-host-top / --nc-host-bottom. */
html[data-nc-hosted] .nc-ui-toast[data-placement="bottom"] { bottom: calc(var(--nc-host-bottom, 0px) + ${s("toast-offset")}); }
html[data-nc-hosted] .nc-ui-toast[data-placement="top"] { top: calc(var(--nc-host-top, 0px) + ${s("toast-offset")}); }
html[data-nc-hosted] .nc-step-editor[data-placement="sheet"] { bottom: var(--nc-host-bottom, 0px); }
.nc-ui-toast[data-placement="anchor"] { position: absolute; transform: none; }
.nc-ui-toast[data-state="open"] { opacity: 1; }
.nc-ui-toast[data-state="closing"] {
  opacity: 0;
  pointer-events: none;
  transition: opacity ${s("motion-fade-out")} ${s("motion-fade-out-easing")};
}
/* nc-ui help (installHelpTips): a label's description, shown when the pointer rests on it. The toast's dark slab,
   smaller and wrapping; it never takes the pointer, so it can't block the control under it. No motion. */
[data-nc-help] { cursor: help; }
[data-nc-help]:hover { text-decoration: underline dotted; text-underline-offset: 0.2em; }
.nc-ui-help {
  position: fixed;
  z-index: 6;
  max-width: 34ch;
  padding: calc(${s("toast-pad-x")} / 2) calc(${s("toast-pad-x")} * 0.75);
  border-radius: ${s("toast-radius")};
  background: ${s("toast-bg")};
  color: ${s("toast-text")};
  font-family: ${s("font-ui")};
  font-size: ${s("toast-font-size")};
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
  min-width: ${s("toast-target")};
  min-height: ${s("toast-target")};
  padding: 0 ${s("toast-pad-x")};
  border: 0;
  background: none;
  color: ${s("toast-action")};
  font: inherit;
  font-weight: ${s("title-weight")};
  letter-spacing: ${s("label-tracking")};
  text-transform: uppercase;
  cursor: pointer;
  transition: none;
}
.nc-ui-toast-action:focus-visible {
  outline: ${s("focus-width")} solid ${s("toast-action")};
  outline-offset: calc(-2 * ${s("focus-width")});
}
.nc-ui-toast-live {
  position: absolute;
  width: ${s("hairline")};
  height: ${s("hairline")};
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
  margin-inline: calc(${s("module-pad")} * -1);
  margin-bottom: calc(${s("module-pad")} * -1);
  border-top: ${s("hairline")} solid ${s("divider")};
}
.nc-module-body[data-nc-layout="console"] > .nc-section { gap: 0; padding-top: ${s("stack-card-pad-y")}; }
.nc-module-body[data-nc-layout="console"] > [data-nc-area="strips"] {
  grid-area: strips;
  flex-direction: row;
  align-items: flex-start;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scrollbar-width: thin;
  padding-inline: ${s("module-pad")} ${s("control-gap")};
  /* The strips run the full height (their own padding): no band above or below them. */
  padding-block: 0;
  /* The channel strips sit on the master's shade (Peter, 2026-10-30): the lightest step of the stack. */
  background: ${s("module-bg-stack-1")};
  ${be("text-sub")}: ${s("module-sub-stack-1")};
  ${be("divider")}: ${s("module-div-stack-1")};
  ${be("slider-track")}: ${s("module-div-stack-1")};
}
/* The fx area is as wide as the cards it shows (Peter, 2026-11-01: "Weird empty slot next to Master slider"): one
   column per shown card, none held empty, so the master sits right after the last card and the strips area (the
   flexible column) takes the rest. A paged area keeps three cards' width (below). */
.nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"] {
  grid-area: fx;
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: ${s("fx-card-width")};
  align-items: stretch;
  padding-top: 0;
}
/* An optional meters section (the Studio's VU meters): after the FX cards, just left of the master, on the master's
   shade with a hairline between them. Without one the column is empty. */
.nc-module-body[data-nc-layout="console"] > [data-nc-area="meters"] {
  grid-area: meters;
  padding: ${s("stack-card-pad-y")} ${s("module-pad")} ${s("module-pad")};
  border-inline-end: ${s("hairline")} solid ${s("module-div-stack-1")};
  background: ${s("module-bg-stack-1")};
  ${be("text-sub")}: ${s("module-sub-stack-1")};
  ${be("divider")}: ${s("module-div-stack-1")};
  ${be("slider-track")}: ${s("module-div-stack-1")};
}
.nc-module-body[data-nc-layout="console"] > [data-nc-area="master"] {
  grid-area: master;
  align-items: center;
  padding-inline: ${s("control-gap")} ${s("module-pad")};
  padding-bottom: ${s("module-pad")};
  background: ${s("module-bg-stack-1")};
  ${be("text-sub")}: ${s("module-sub-stack-1")};
  ${be("divider")}: ${s("module-div-stack-1")};
  ${be("slider-track")}: ${s("module-div-stack-1")};
}
.nc-module-body[data-nc-layout="console"] .nc-ui-fx {
  margin: 0;
  padding: ${s("stack-card-pad-y")} ${s("module-pad")} ${s("module-pad")};
  ${be("text-sub")}: inherit;
  ${be("divider")}: inherit;
  ${be("slider-track")}: inherit;
}
.nc-module-body[data-nc-layout="console"] .nc-ui-fx[data-nc-depth="1"] { --nc-fx-card-bg: ${s("module-bg-adjacent-2")}; background: var(--nc-fx-card-bg); }
.nc-module-body[data-nc-layout="console"] .nc-ui-fx[data-nc-depth="2"] { --nc-fx-card-bg: ${s("module-bg-adjacent-3")}; background: var(--nc-fx-card-bg); }
.nc-module-body[data-nc-layout="console"] .nc-ui-fx[data-nc-depth="3"] { --nc-fx-card-bg: ${s("module-bg-adjacent-4")}; background: var(--nc-fx-card-bg); }
/* In the console a card is a column: a select row gets the same space under it as a slider row. */
.nc-module-body[data-nc-layout="console"] .nc-ui-fx { display: flex; flex-direction: column; gap: ${s("module-gap")}; }
.nc-module-body[data-nc-layout="console"] .nc-ui-fx > .nc-field:not([data-nc-slider]) { padding-bottom: ${s("module-gap")}; }
/* Folded cards in a console row (769 px up): a narrow column, the whole column one button. Once any card is folded the
   fx area is a row of its cards' own widths, so the strips get the room back. */
@media (min-width: 769px) {
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"]:has(> .nc-ui-fx[data-nc-folded]) {
    display: flex;
    flex-direction: row;
    align-items: stretch;
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"]:has(> .nc-ui-fx[data-nc-folded]) > .nc-ui-fx { flex: none; width: ${s("fx-card-width")}; }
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
    width: calc(${s("fx-card-width")} * 3);
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"] > .nc-ui-fx[data-nc-max="row"] { grid-column: span 3; }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"]:has(> .nc-ui-fx[data-nc-folded]) > .nc-ui-fx[data-nc-max="row"][data-nc-max="row"] {
    width: calc(${s("fx-card-width")} * 3);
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
    scroll-padding-top: var(--nc-fx-pin-h, ${s("module-gap")});
    /* The foot shade (scroll) shows while there is more below; the card's own colour at the end of its content (local)
       covers it once scrolled to the end, or when nothing overflows. */
    background-image:
      linear-gradient(transparent, var(--nc-fx-card-bg) 70%),
      linear-gradient(transparent, ${s("divider")});
    background-position: bottom, bottom;
    background-size: 100% calc(${s("module-gap")} * 3), 100% ${s("module-gap")};
    background-repeat: no-repeat;
    background-attachment: local, scroll;
  }
  /* The pinned header (or bare name) holds the card's top padding, so nothing scrolls by above it; its fold triangle
     keeps its corner (the header is its containing block now, edge to edge). */
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"]:not(:has(> .nc-ui-fx[data-nc-max="row"])) > .nc-ui-fx:not([data-nc-folded]) > :is(.nc-ui-fx-hd, .nc-ui-fx-name) {
    position: sticky;
    top: 0;
    z-index: 2;
    margin: 0 calc(${s("module-pad")} * -1) calc(${s("module-gap")} * -1);
    padding: ${s("stack-card-pad-y")} ${s("module-pad")} calc(${s("module-gap")} * 2);
    background-color: var(--nc-fx-card-bg);
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"]:not(:has(> .nc-ui-fx[data-nc-max="row"])) > .nc-ui-fx:not([data-nc-folded]) > .nc-eq {
    position: sticky;
    top: var(--nc-fx-hd-h, 0);
    z-index: 1;
    margin-bottom: 0;
    padding-bottom: ${s("control-gap")};
    background-color: var(--nc-fx-card-bg);
    /* The card's colour out to its edges beside the graph (no spread: nothing below it is covered). */
    box-shadow: calc(${s("module-pad")} * -1) 0 0 var(--nc-fx-card-bg), ${s("module-pad")} 0 0 var(--nc-fx-card-bg);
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
    padding-top: ${s("target-min")};
  }
  /* No card folded on this page: three cards' width, a part-filled last page too, so the strips never shift. */
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"][data-nc-paged]:not(:has(> .nc-ui-fx[data-nc-folded]:not([data-nc-off-page]))) {
    min-width: calc(${s("fx-card-width")} * 3);
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"][data-nc-paged] > .nc-ui-fx { flex: none; width: ${s("fx-card-width")}; }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"][data-nc-paged] > .nc-ui-fx[data-nc-off-page][data-nc-off-page][data-nc-off-page] {
    order: -1;
    flex: none;
    width: ${s("fx-card-width")};
    margin-inline-end: calc(${s("fx-card-width")} * -1);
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
    gap: ${s("module-gap")};
    height: ${s("target-min")};
  }
}
/* A chevron button: a full target, a square outline like Moves' buttons, the chevron in ink so it reads at a glance.
   At an end it stays focusable (aria-disabled) and dims by colour. */
.nc-fx-page-btn {
  display: grid;
  place-items: center;
  flex: none;
  width: ${s("target-min")};
  height: ${s("target-min")};
  margin: 0;
  padding: 0;
  border: ${s("hairline")} solid ${s("text-sub")};
  border-radius: ${s("slot-radius")};
  background: transparent;
  color: ${s("text")};
  cursor: pointer;
}
.nc-fx-page-btn:hover:not([aria-disabled="true"]) { border-color: ${s("text")}; }
.nc-fx-page-btn:focus-visible { outline: ${s("focus-width")} solid ${s("focus-ring")}; outline-offset: ${s("hairline")}; }
.nc-fx-page-btn[aria-disabled="true"] { color: ${s("divider")}; border-color: ${s("divider")}; cursor: default; }
.nc-fx-page-icon {
  display: block;
  width: calc(${s("control-gap")} * 2.5);
  height: calc(${s("control-gap")} * 2.5);
  border-style: solid;
  border-color: currentColor;
  border-width: calc(${s("hairline")} * 2) calc(${s("hairline")} * 2) 0 0;
  transform: translateX(calc(${s("control-gap")} * -0.5)) rotate(45deg);
}
.nc-fx-page-btn[data-nc-fx-page="prev"] .nc-fx-page-icon { transform: translateX(calc(${s("control-gap")} * 0.5)) rotate(-135deg); }
.nc-fx-page-count {
  font-size: ${s("label-size")};
  font-weight: ${s("label-weight")};
  letter-spacing: ${s("label-tracking")};
  font-variant-numeric: tabular-nums;
  color: ${s("text")};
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
  --nc-strip-ms-row: ${s("slider-pitch")};
  --nc-strip-knob-row: calc(${s("knob-size")} + ${s("control-gap")} + ${s("label-size")} * ${s("label-leading")});
  position: relative;
  flex: none;
  width: ${s("strip-width")};
  display: grid;
  grid-template-columns: ${s("control-gap")} minmax(0, 1fr) ${s("control-gap")};
  /* Name, Inserts, M/S, sends, pan, the fader body, the readout. */
  grid-template-rows: auto ${s("slider-pitch")} var(--nc-strip-ms-row) var(--nc-strip-knob-row) var(--nc-strip-knob-row) auto auto;
  grid-template-areas: ". hd ." ". hacks ." "ms ms ms" ". sends ." ". pan ." ". body ." ". db .";
  justify-items: center;
  row-gap: ${s("module-gap")};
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
  .nc-strip { --nc-strip-ms-row: ${s("target-min")}; }
}
/* sendsHidden: no sends row (the host's "hide the sends"); give it to every strip so their rows still line up. */
.nc-strip[data-nc-sends-hidden] {
  grid-template-rows: auto ${s("slider-pitch")} var(--nc-strip-ms-row) var(--nc-strip-knob-row) auto auto;
  grid-template-areas: ". hd ." ". hacks ." "ms ms ms" ". pan ." ". body ." ". db .";
}
.nc-strip[data-nc-sends-hidden] > .nc-strip-sends { display: none; }
.nc-strip + .nc-strip { border-inline-start: ${s("hairline")} solid ${s("divider")}; }
/* Channel strips alternate light and dark grey, full height, so a row of identical strips reads apart (Peter,
   2026-10-30); the master keeps the module's shade. */
.nc-strip:not([data-nc-master]) { --nc-strip-ground: var(--nc-strip-shade, ${s("strip-bg")}); background: var(--nc-strip-ground); }
.nc-strip:not([data-nc-master]):nth-child(even of .nc-strip:not([data-nc-master])) { --nc-strip-ground: var(--nc-strip-shade, ${s("strip-alt-bg")}); }
/* A shade a player picked (shade, 1-8; Peter, 2026-11-04): one of eight neutral greys (strip-shade-1..8), in place of
   the alternation. 1 and 2 are the alternation's own greys. On the darker four (5-8) the Inserts word at rest takes
   text-sub, so it keeps its contrast (the lighter hacks grey falls to 2.2:1 there). */
${[1,2,3,4,5,6,7,8].map(a=>`.nc-strip[data-nc-shade="${a}"] { --nc-strip-shade: ${s(`strip-shade-${a}`)}; }`).join(`
`)}
/* A compact knob's centre is the strip's own grey (--nc-strip-ground), not the page's, so it never shows as a dot. On
   3-8 the M and S hairline is mixed from the strip's grey (strip-divider vanishes on the middle greys, and reads as a
   light box on the darkest). */
.nc-strip[data-nc-shade]:not([data-nc-shade="1"]):not([data-nc-shade="2"]):not([data-nc-master]) > .nc-strip-ms { ${be("divider")}: color-mix(in oklab, ${s("text-sub")} 30%, var(--nc-strip-shade)); }
/* …and the knob rings' and the meter's unlit track, which (div-0) vanishes on the middle light greys. */
.nc-strip[data-nc-shade]:not([data-nc-shade="1"]):not([data-nc-shade="2"]):not([data-nc-master]) { ${be("meter-track")}: color-mix(in oklab, ${s("text-sub")} 30%, var(--nc-strip-shade)); }
.nc-strip:is([data-nc-shade="5"], [data-nc-shade="6"], [data-nc-shade="7"], [data-nc-shade="8"]) .nc-hacks:not([aria-pressed="true"]) { color: ${s("text-sub")}; }
.nc-strip:is([data-nc-shade="5"], [data-nc-shade="6"], [data-nc-shade="7"], [data-nc-shade="8"]) .nc-hacks:not([aria-pressed="true"]):hover { color: ${s("text")}; }
/* The strip menu (onShade): a small sheet under the grip, or where the name was right-clicked: "Shade", a row of Auto
   and the eight swatches (the picked one ringed in ink), then Move left / Move right with their keys. Over the page,
   so it never shifts the layout; page ground and a hairline (the kit draws no shadows). */
.nc-strip-menu {
  position: fixed;
  z-index: 20;
  display: flex;
  flex-direction: column;
  gap: ${s("control-gap")};
  min-width: calc(${s("strip-width")} * 2.5);
  padding: calc(${s("control-gap")} * 2) calc(${s("control-gap")} * 2.5);
  border: ${s("hairline")} solid ${s("divider")};
  border-radius: ${s("slot-radius")};
  background: ${s("surface-page")};
  color: ${s("text")};
  font-size: ${s("label-size")};
}
.nc-strip-menu-title { color: ${s("text-sub")}; font-weight: ${s("label-weight")}; letter-spacing: ${s("label-tracking")}; text-transform: uppercase; }
.nc-strip-menu-shades { display: flex; gap: ${s("control-gap")}; margin-bottom: ${s("control-gap")}; }
.nc-strip-menu-shades > button {
  flex: none;
  min-width: calc(${s("control-gap")} * 4.5);
  height: calc(${s("control-gap")} * 4.5);
  margin: 0;
  padding: 0 ${s("hairline")};
  border: ${s("hairline")} solid ${s("divider")};
  border-radius: ${s("slot-radius")};
  background: var(--nc-swatch, transparent);
  color: ${s("text-sub")};
  font: inherit;
  font-size: ${s("scale-size")};
  cursor: pointer;
}
.nc-strip-menu-shades > button[aria-checked="true"] { outline: calc(${s("hairline")} * 2) solid ${s("text")}; outline-offset: ${s("hairline")}; color: ${s("text")}; }
.nc-strip-menu-shades > button:focus-visible { outline: ${s("focus-width")} solid ${s("focus-ring")}; outline-offset: ${s("hairline")}; }
.nc-strip-menu-item {
  display: flex;
  justify-content: space-between;
  gap: calc(${s("control-gap")} * 3);
  margin: 0;
  padding: ${s("control-gap")} 0;
  border: 0;
  border-top: ${s("hairline")} solid ${s("divider")};
  background: transparent;
  color: ${s("text")};
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.nc-strip-menu-item:disabled { color: ${s("text-sub")}; cursor: default; }
.nc-strip-menu-item > kbd { font: inherit; color: ${s("text-sub")}; }
.nc-strip-menu-item:focus-visible { outline: ${s("focus-width")} solid ${s("focus-ring")}; outline-offset: calc(${s("focus-width")} * -1); }
@media (pointer: coarse) {
  .nc-strip-menu-shades > button { min-width: calc(${s("target-min")} * 0.7); height: calc(${s("target-min")} * 0.7); }
  .nc-strip-menu-item { min-height: ${s("target-min")}; align-items: center; }
}
.nc-module-body[data-nc-layout="console"] > [data-nc-area="strips"] > .nc-strip {
  align-self: stretch;
  padding-block: ${s("stack-card-pad-y")} ${s("module-pad")};
}
.nc-module-body[data-nc-layout="console"] > [data-nc-area="strips"] > .nc-strip-add { margin-block: ${s("stack-card-pad-y")} ${s("module-pad")}; }
.nc-strip[data-nc-master] { width: ${s("strip-width-master")}; }
/* Name row: the name, and the remove × when the strip can be removed. */
.nc-strip-hd { display: flex; align-items: baseline; justify-content: center; gap: ${s("control-gap")}; max-width: 100%; min-width: 0; }
.nc-strip-remove {
  position: relative;
  flex: none;
  padding: 0;
  border: 0;
  background: transparent;
  color: ${s("text-sub")};
  font-family: ${s("font-readout")};
  font-size: ${s("label-size")};
  line-height: 1;
  cursor: pointer;
  transition-property: color;
  transition-duration: ${s("transition-feedback")};
}
.nc-strip-remove::before { content: ""; position: absolute; inset: calc(${s("control-gap")} * -1); }
.nc-strip-remove:hover { color: ${s("danger")}; }
.nc-strip-remove:focus-visible { outline: ${s("focus-width")} solid ${s("focus-ring")}; outline-offset: ${s("hairline")}; }
.nc-strip-name {
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: ${s("label-size")};
  font-weight: ${s("label-weight")};
  letter-spacing: ${s("label-tracking")};
  text-transform: uppercase;
  color: ${s("text")};
}
.nc-strip[data-silent="true"] .nc-strip-name, .nc-strip[data-silent="true"] .nc-strip-db { color: ${s("text-sub")}; }
/* Minimize (onFold): the fold triangle in the top-left corner, above the name; the name row and its × as before, so a
   minimize click can't land on remove. Folded, the strip is a narrow column on the same rows (meters still line up): the
   ◀ in the corner, the name row kept but unseen, M and S stacked over the Inserts and M/S rows, then the name read bottom to top under a small mark in the
   fader cap's colour (one button, the FX fold's look) beside a thin meter. At once: no motion. */
/* The triangle sits in the strip's top-left corner, above the name; folded, centred over the column. */
.nc-strip > [data-nc-strip-hide] { position: absolute; top: ${s("control-gap")}; left: ${s("control-gap")}; z-index: 1; }
.nc-strip[data-nc-folded] > [data-nc-strip-hide] { left: 50%; transform: translateX(-50%); }
/* Move (onMove): a grip of six dots in the top-right corner, across from the triangle, in text-sub (ink on hover), so a
   strip says it can be dragged. touch-action none: a drag from the grip moves the strip at once on touch, never the
   page. Not on a folded strip (its column is the handle there). */
.nc-strip > [data-nc-strip-grip] {
  position: absolute;
  top: ${s("control-gap")};
  right: ${s("control-gap")};
  /* Over the next strip's fold triangle, whose touch target reaches back across the strips' edge. */
  z-index: 2;
  display: inline-flex;
  margin: 0;
  padding: ${s("hairline")};
  border: 0;
  background: transparent;
  color: ${s("text-sub")};
  line-height: 1;
  cursor: grab;
  touch-action: none;
}
.nc-strip > [data-nc-strip-grip]:hover { color: ${s("text")}; }
.nc-strip > [data-nc-strip-grip]:active { cursor: grabbing; }
.nc-strip > [data-nc-strip-grip]:focus-visible { outline: ${s("focus-width")} solid ${s("focus-ring")}; outline-offset: ${s("hairline")}; }
.nc-strip-grip-dots {
  display: block;
  width: calc(${s("control-gap")} * 1.5);
  height: calc(${s("control-gap")} * 2.25);
  background: radial-gradient(circle, currentColor ${s("hairline")}, transparent calc(${s("hairline")} * 1.5)) 0 0 / calc(${s("control-gap")} * 0.75) calc(${s("control-gap")} * 0.75);
}
.nc-strip[data-nc-folded] > [data-nc-strip-grip] { display: none; }
@media (pointer: coarse) {
  .nc-strip > [data-nc-strip-grip]::before {
    content: "";
    position: absolute;
    right: calc(${s("control-gap")} * -1);
    top: calc(${s("control-gap")} * -1);
    width: calc(${s("target-min")} / 2);
    height: calc(${s("target-min")} / 2);
  }
}
/* Folded: no gutters, and M and S take the Inserts, M/S and sends rows (sends hidden: the pan row) as one area, so the
   two fit stacked at full size with the rows unchanged. */
.nc-strip[data-nc-folded] {
  width: ${s("strip-fold-width")};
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
  grid-template-rows: auto var(--nc-strip-knob-row) ${s("slider-pitch")} var(--nc-strip-ms-row) var(--nc-strip-knob-row) var(--nc-strip-knob-row) auto auto;
  grid-template-areas: ". hd ." ". trim ." ". hacks ." "ms ms ms" ". sends ." ". pan ." ". body ." ". db .";
}
.nc-strip[data-nc-trim][data-nc-sends-hidden] {
  grid-template-rows: auto var(--nc-strip-knob-row) ${s("slider-pitch")} var(--nc-strip-ms-row) var(--nc-strip-knob-row) auto auto;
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
  grid-auto-columns: ${s("slider-pitch")};
  grid-auto-rows: ${s("slider-pitch")};
  gap: ${s("module-gap")};
  align-self: start;
  justify-self: center;
}
/* Touch: each folded M and S as wide as the column and target-min tall, touching (after the rule above, so it wins). */
@media (pointer: coarse) {
  .nc-strip[data-nc-folded] > .nc-strip-ms { grid-auto-columns: minmax(0, 1fr); grid-auto-rows: ${s("target-min")}; gap: 0; justify-self: stretch; }
}
.nc-strip[data-nc-folded] > .nc-strip-body {
  grid-template-columns: auto auto;
  column-gap: ${s("control-gap")};
}
.nc-strip[data-nc-folded] .nc-strip-body > .nc-strip-fold { display: flex; grid-column: 1; grid-row: 1 / span 2; width: auto; }
.nc-strip[data-nc-folded] .nc-strip-body > .nc-meter { grid-column: 2; }
.nc-strip[data-nc-folded] .nc-meter-bar { width: ${s("control-gap")}; }
.nc-strip-fold { gap: ${s("control-gap")}; }
.nc-strip-fold > .nc-ui-fx-fold-name { font-size: ${s("label-size")}; font-weight: ${s("label-weight")}; letter-spacing: ${s("label-tracking")}; text-transform: uppercase; }
.nc-strip[data-silent="true"] .nc-strip-fold > .nc-ui-fx-fold-name { color: ${s("text-sub")}; }
/* Folded with a pan: a tiny track with a dot where the pan sits (--nc-strip-pan, −1..1). */
.nc-strip-fold-pan {
  position: relative;
  flex: none;
  width: ${s("fader-cap-height")};
  height: ${s("control-gap")};
  background: linear-gradient(${s("divider")}, ${s("divider")}) center / 100% ${s("hairline")} no-repeat;
}
.nc-strip-fold-pan[hidden] { display: none; }
.nc-strip-fold-pan::after {
  content: "";
  position: absolute;
  top: 0;
  left: calc((var(--nc-strip-pan, 0) + 1) / 2 * (100% - ${s("control-gap")}));
  width: ${s("control-gap")};
  height: ${s("control-gap")};
  border-radius: 50%;
  background: ${s("text-sub")};
}
.nc-strip-fold-cap {
  flex: none;
  width: ${s("fader-cap-height")};
  height: ${s("control-gap")};
  background: var(--nc-strip-cap, ${s("fader-cap")});
}
/* M and S: an explicit two-column grid (never flex with overlapping margins), centred at the slider pitch; on touch
   it fills the strip's full width (the gutters too), two target-min boxes side by side, touching, nothing past the
   strip's edges. The kit's hit pads take any width short of target-min (the divider hairline) outward. */
.nc-strip-ms {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: ${s("slider-pitch")};
  grid-template-rows: ${s("slider-pitch")};
  column-gap: ${s("control-gap")};
  justify-self: center;
  align-self: start;
}
.nc-strip > .nc-strip-ms > .nc-ms-wrap { margin: 0; width: auto; }
/* The master's Sends button (onSendsView): Inserts' twin in the M/S row, the strip's width, the slider pitch tall. */
.nc-strip > .nc-strip-ms:has(> .nc-sends-view-wrap) { grid-auto-columns: minmax(0, 1fr); justify-self: stretch; }
.nc-strip > .nc-strip-ms > .nc-sends-view-wrap { grid-column: 1 / -1; height: ${s("slider-pitch")}; }
.nc-strip > .nc-strip-ms > .nc-sends-view-wrap > .nc-sends-view { inset-inline: ${s("control-gap")}; width: auto; }
@media (pointer: coarse) {
  .nc-strip-ms { grid-auto-columns: minmax(0, 1fr); grid-template-rows: ${s("target-min")}; column-gap: 0; justify-self: stretch; }
}
/* M and S on a channel strip: the kit's outlined squares, their hairline the one for the strip's own shade
   (strip-divider). The console's body hands its stack-1 hairline down, a near match for the light strip (gone there)
   but lighter than the alternate one (a light box there), so M and S showed boxes on every other strip only. */
.nc-strip:not([data-nc-master]) > .nc-strip-ms { ${be("divider")}: ${s("strip-divider")}; }
/* Hacks: a full-width toggle above M and S, in mixed case and a lighter grey (Peter); pressed while the console's fx area shows this strip's stack. */
.nc-strip-hacks { display: flex; width: 100%; height: ${s("slider-pitch")}; }
.nc-hacks-wrap { position: relative; flex: 1 1 auto; height: ${s("slider-pitch")}; }
.nc-hacks {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  padding: 0;
  /* A light outline at rest, the same on every strip (Peter, 2026-11-01: the box only says the stack has effects):
     text-sub at 50% over the strip hairline; text-sub on hover, so it still reads as a button. */
  border: ${s("hairline")} solid color-mix(in oklab, ${s("text-sub")} 50%, ${s("strip-divider")});
  border-radius: ${s("slot-radius")};
  background: transparent;
  color: ${s("strip-hacks-text")};
  font-size: ${s("label-size")};
  font-weight: ${s("label-weight")};
  /* Stated, not left out: an older bundled copy of the kit (an app's fallback layer) set uppercase and tracking. */
  letter-spacing: normal;
  text-transform: none;
  cursor: pointer;
  transition: none;
}
.nc-hacks:hover { color: ${s("text")}; border-color: ${s("text-sub")}; }
/* hacksEmpty (no effects in the stack): the plain word, no box, hover too; still a button with its focus ring. */
.nc-hacks[data-nc-empty]:not([aria-pressed="true"]) { border-color: transparent; }
.nc-hacks[aria-pressed="true"] {
  background: ${s("fader-cap-master")};
  border-color: ${s("fader-cap-master")};
  color: ${s("surface-page")};
}
.nc-hacks:focus-visible { outline: ${s("focus-width")} solid ${s("focus-ring")}; outline-offset: ${s("hairline")}; }
.nc-strip-sends { display: flex; align-items: flex-start; gap: ${s("module-gap")}; }
/* Pan: one compact bipolar knob, centred, in its own row (empty on the master, so the faders line up). */
.nc-strip-pan { display: flex; justify-content: center; align-items: flex-start; }
.nc-field[data-nc-compact] {
  flex-direction: column-reverse;
  align-items: center;
  gap: ${s("control-gap")};
}
.nc-field[data-nc-compact] .nc-label { min-width: 0; line-height: ${s("label-leading")}; }
.nc-field[data-nc-compact] .nc-readout { display: none; }
/* A compact knob draws its amount: a ring over its 270° travel, filled in the meter blue up to the value. */
.nc-field[data-nc-compact] .nc-knob {
  border: 0;
  background:
    radial-gradient(closest-side, var(--nc-strip-ground, ${s("surface-page")}) 70%, transparent 72%),
    conic-gradient(from 225deg, ${s("meter-fill")} calc(var(--knob-turn, 0) * 1deg), ${s("meter-track")} 0 270deg, transparent 0);
}
/* A bipolar knob (pan) fills from the top of its travel (the centre) to the value, either way. */
.nc-field[data-nc-compact][data-nc-bipolar] .nc-knob {
  background:
    radial-gradient(closest-side, var(--nc-strip-ground, ${s("surface-page")}) 70%, transparent 72%),
    conic-gradient(from 225deg, ${s("meter-track")} calc(var(--knob-from, 135) * 1deg), ${s("meter-fill")} 0 calc(var(--knob-to, 135) * 1deg), ${s("meter-track")} 0 270deg, transparent 0);
}
/* Its value ("C", "L 30") shows in the label's place while hovered, focused or dragged; no motion. */
.nc-field[data-nc-compact][data-nc-bipolar] .nc-readout {
  order: -1;
  flex: none;
  width: auto;
  min-width: max-content;
  max-width: none;
  text-align: center;
  font-size: ${s("label-size")};
  line-height: ${s("label-leading")};
  white-space: nowrap;
}
.nc-field[data-nc-compact][data-nc-bipolar]:is(:hover, :focus-within, [data-nc-dragging]) .nc-label { display: none; }
.nc-field[data-nc-compact][data-nc-bipolar]:is(:hover, :focus-within, [data-nc-dragging]) .nc-readout { display: block; }
/* Its mark starts at the bottom of the travel (7:30) and turns 270° to 4:30, along the ring. */
.nc-field[data-nc-compact] .nc-knob-mark { transform: rotate(calc((var(--knob-turn, 0) - 135) * 1deg)); }
.nc-strip-body {
  display: grid;
  grid-template-columns: ${s("fader-cap-width")} auto auto;
  grid-template-rows: ${s("clip-size")} ${s("fader-height")};
  justify-content: center;
  column-gap: ${s("control-gap")};
  row-gap: ${s("control-gap")};
  padding-block: calc(${s("fader-cap-height")} / 2);
}
.nc-strip-body > .nc-fader { grid-column: 1; grid-row: 2; }
.nc-strip-body > .nc-scale { grid-column: 2; grid-row: 2; }
.nc-strip-body > .nc-meter { grid-column: 3; grid-row: 1 / span 2; }
/* The dB scale between fader and meter: faint mono labels, each centred on its level. */
.nc-scale {
  position: relative;
  width: 3ch;
  font-family: ${s("font-readout")};
  font-size: ${s("scale-size")};
  font-variant-numeric: tabular-nums;
  color: ${s("text-sub")};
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
  width: ${s("fader-cap-width")};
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
  width: ${s("rule-strong")};
  transform: translateX(-50%);
  background: ${s("fader-track")};
}
.nc-fader-cap {
  position: absolute;
  left: 0;
  width: 100%;
  height: ${s("fader-cap-height")};
  top: calc((1 - var(--fader-pos, 0)) * 100%);
  transform: translateY(-50%);
  background: ${s("fader-cap")};
  transition: none;
}
.nc-fader-cap::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: ${s("hairline")};
  transform: translateY(-50%);
  background: ${s("fader-cap-line")};
}
/* A host can colour a channel's fader cap with --nc-strip-cap (Peter, 2026-10-31: the Studio uses each instrument's
   own colour, muted). The kit names no instrument colours. Unset, the cap stays ink; the master stays accent. */
.nc-strip .nc-fader-cap { background: var(--nc-strip-cap, ${s("fader-cap")}); }
.nc-fader[data-dragging="true"] .nc-fader-cap { background: ${s("accent")}; }
/* The master's cap in Prussian blue (Peter, 2026-10-30): the master reads apart from the channels at a glance. */
.nc-module-body[data-nc-layout="console"] > [data-nc-area="master"] .nc-fader-cap { background: ${s("fader-cap-master")}; }
.nc-fader:focus-visible { outline: ${s("focus-width")} solid ${s("focus-ring")}; outline-offset: ${s("control-gap")}; }
/* The level meter: peak over RMS in the lighter Prussian blue, a hold line, a clip light on top. It follows the audio
   every frame (transforms written by the meter's own ballistics), so nothing here transitions. */
.nc-meter {
  display: grid;
  grid-template-rows: subgrid;
  row-gap: ${s("control-gap")};
  justify-items: stretch;
}
.nc-meter-clip {
  position: relative;
  display: block;
  height: ${s("clip-size")};
  padding: 0;
  border: 0;
  background: ${s("meter-track")};
  cursor: pointer;
  transition: none;
}
.nc-meter-clip::before {
  content: "";
  position: absolute;
  inset: calc(${s("control-gap")} * -1);
}
.nc-meter-clip[data-lit="true"] { background: ${s("meter-clip")}; }
.nc-meter-clip:focus-visible { outline: ${s("focus-width")} solid ${s("focus-ring")}; outline-offset: ${s("hairline")}; }
.nc-meter-bars { display: flex; gap: ${s("hairline")}; height: 100%; }
.nc-meter-bar {
  position: relative;
  width: ${s("meter-width")};
  height: 100%;
  overflow: hidden;
  background: ${s("meter-track")};
}
.nc-meter-peak, .nc-meter-rms {
  position: absolute;
  inset: 0;
  transform-origin: bottom;
  transform: scaleY(0);
  transition: none;
}
.nc-meter-peak { background: ${s("meter-peak")}; }
.nc-meter-rms { background: ${s("meter-fill")}; }
.nc-meter-hold {
  position: absolute;
  inset: 0;
  border-top: ${s("rule-strong")} solid ${s("meter-hold-mark")};
  transform: translateY(100%);
  transition: none;
}
.nc-meter-hold[data-off="true"] { visibility: hidden; }
/* An FX card's level meter (fx-level.js): two thin bars beside the switch, in (left) and out (right), on the card's own
   divider. Fixed size, so it never moves the header; the loop writes transforms, so nothing transitions. A bypassed
   card dims it by colour; the hot colour (ASTRID's title orange) shows only within 1 dB of full scale. Folded, it sits at the foot of the
   column and gives way when there is no room. */
.nc-fx-level { display: inline-flex; flex: none; align-items: stretch; gap: ${s("hairline")}; height: ${s("fx-level-height")}; }
.nc-fx-level-bar { position: relative; width: ${s("fx-level-bar")}; overflow: hidden; background: ${s("divider")}; }
.nc-fx-level[data-nc-rows="1"] > [data-nc-level="out"] { display: none; }
.nc-fx-level-fill {
  position: absolute;
  inset: 0;
  transform-origin: bottom;
  transform: scaleY(0);
  background: ${s("fx-level-in")};
  transition: none;
}
[data-nc-level="out"] > .nc-fx-level-fill { background: ${s("fx-level-out")}; }
[data-nc-dim="true"] .nc-fx-level-fill { background: ${s("text-sub")}; }
.nc-fx-level-fill[data-clip="true"], [data-nc-dim="true"] .nc-fx-level-fill[data-clip="true"] { background: ${s("fx-level-hot")}; }
.nc-ui-fx-fold > .nc-fx-level { margin-top: auto; height: auto; flex: 0 1 ${s("fx-level-fold-length")}; min-height: 0; }
.nc-strip-db {
  min-width: 0;
  max-width: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  font-family: ${s("font-readout")};
  font-size: ${s("readout-size")};
  font-variant-numeric: tabular-nums;
  color: ${s("text")};
  white-space: nowrap;
  cursor: default;
  transition: none;
}
.nc-strip-db:not(:disabled) { cursor: text; }
.nc-strip-db:hover { text-decoration: underline; text-decoration-color: ${s("divider")}; text-underline-offset: ${s("control-gap")}; }
/* The type-in: the readout opened as a field, the same size and font, an accent hairline under it. */
.nc-strip-db-input {
  width: 100%;
  min-width: 0;
  padding: 0;
  border: 0;
  border-bottom: ${s("hairline")} solid ${s("accent")};
  border-radius: 0;
  background: transparent;
  color: ${s("text")};
  font-family: ${s("font-readout")};
  font-size: ${s("readout-size")};
  font-variant-numeric: tabular-nums;
  text-align: center;
}
.nc-strip-db-input:focus-visible { outline: none; }
/* The add slot: a ghost strip after the last channel, "+ Add" over a select of what can be added. */
.nc-strip-add {
  position: relative;
  flex: none;
  align-self: stretch;
  width: ${s("strip-width")};
  margin-inline-start: ${s("module-gap")};
  border: ${s("hairline")} dashed ${s("divider")};
  color: ${s("text-sub")};
  transition-property: color, border-color;
  transition-duration: ${s("transition-feedback")};
}
.nc-strip-add:hover, .nc-strip-add:focus-within { color: ${s("text")}; border-color: ${s("text-sub")}; }
.nc-strip-add-face {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${s("control-gap")};
  pointer-events: none;
}
.nc-strip-add-plus { font-family: ${s("font-readout")}; font-size: ${s("title-size-slim")}; line-height: 1; }
.nc-strip-add-label {
  font-size: ${s("label-size")};
  font-weight: ${s("label-weight")};
  letter-spacing: ${s("label-tracking")};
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
  font-size: ${s("body-size")};
}
.nc-strip-add:has(.nc-strip-add-select:focus-visible) { outline: ${s("focus-width")} solid ${s("focus-ring")}; outline-offset: ${s("hairline")}; }
.nc-strip-db:focus-visible { outline: ${s("focus-width")} solid ${s("focus-ring")}; outline-offset: ${s("hairline")}; }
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
    border-top: ${s("hairline")} solid ${s("module-div-stack-1")};
  }
  /* Phones: the master as narrow as a channel strip, so the strips keep the room. */
  .nc-strip[data-nc-master] { width: ${s("strip-width")}; }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="master"] { padding-inline: 0; }
}
@media (min-width: 1024px) {
  .nc-module-body[data-nc-layout="console"] {
    margin-inline: calc(${s("module-pad-x-desktop")} * -1);
    margin-bottom: calc(${s("module-pad-y-desktop")} * -1);
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="strips"] {
    padding-inline-start: ${s("module-pad-x-desktop")};
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="strips"] > .nc-strip {
    padding-bottom: ${s("module-pad-y-desktop")};
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="strips"] > .nc-strip-add {
    margin-bottom: ${s("module-pad-y-desktop")};
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="master"] {
    padding-inline-end: ${s("module-pad-x-desktop")};
    padding-bottom: ${s("module-pad-y-desktop")};
  }
  .nc-module-body[data-nc-layout="console"] .nc-ui-fx {
    margin: 0;
    padding: ${s("stack-card-pad-y")} ${s("module-pad-x-desktop")} ${s("module-pad-y-desktop")};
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
  background: ${s("accent")};
  font-family: ${s("font-ui")};
  pointer-events: none;
}
@media (min-width: 768px) {
  .nc-page { padding: ${s("page-pad-y-md")} ${s("page-pad-x-md")}; }
  .nc-page-hd { flex-direction: row; align-items: flex-end; justify-content: space-between; padding-bottom: ${s("page-head-gap-md")}; }
  .nc-page-hd::before { top: calc(${s("page-pad-y-md")} * -1); left: calc(${s("page-pad-x-md")} * -1); right: calc(${s("page-pad-x-md")} * -1); }
}
/* A minimized full-width module (compact, e.g. the Studio's Mix): one slim bar at every width, title, then the summary
   on one line (cut with an ellipsis), then the index. Overrides the column-wise slim of side-by-side modules. */
.nc-module[data-nc-compact][data-nc-slim] {
  display: flex !important;
  flex-direction: row;
  align-items: center;
  gap: ${s("header-gap")};
  padding-inline: ${s("module-pad")};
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
html[data-nc-hosted] .nc-page { padding-top: ${s("module-gap")}; min-height: 0; }
html[data-nc-hosted] .nc-page-hd {
  flex-direction: row;
  align-items: center;
  justify-content: flex-end;
  padding-bottom: ${s("module-gap")};
}
html[data-nc-hosted] .nc-page-hd::before { display: none; }
html[data-nc-hosted] .nc-page-hd > :first-child { display: none; }
html[data-nc-hosted] .nc-page-body { padding-top: ${s("module-gap")}; }
/* Tablets (769-1023 px): the same 2 x 5 slot grid as phones and desktop; one row of 10 drew 14 px slots here. */
@media (min-width: 769px) and (max-width: 1023px) {
  .nc-slot-line { flex-wrap: wrap; }
  .nc-snap-row {
    flex: 1 0 100%;
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: ${s("control-gap")};
  }
  .nc-snap-wrap { width: 100%; max-width: none; height: ${s("target-min")}; }
  .nc-snap { font-size: ${s("readout-size")}; }
  .nc-snap-wrap > .nc-hit { display: none; }
}
@media (min-width: 1024px) {
  .nc-page-body { padding-top: ${s("page-body-gap-lg")}; }
}
@media (min-width: 1280px) {
  .nc-page { padding-inline: ${s("page-pad-x-xl")}; }
  .nc-page-hd::before { left: calc(${s("page-pad-x-xl")} * -1); right: calc(${s("page-pad-x-xl")} * -1); }
}
@media (min-width: 1024px) {
  .nc-stack[data-nc-layout="adjacent"] {
    display: grid;
    grid-template-columns: var(--astrid-cols);
    align-items: stretch;
  }
  .nc-stack[data-nc-layout="adjacent"] > .nc-module {
    border-bottom: 0;
    border-inline-end: ${s("hairline")} solid ${s("divider")};
  }
  .nc-stack[data-nc-layout="adjacent"] > .nc-module:last-child { border-inline-end: 0; }
  .nc-module { padding: ${s("module-pad-y-desktop")} ${s("module-pad-x-desktop")}; }
  /* Desktop slots (item C): Bass's 2 x 5 grid across the column, each slot as tall as the Pattern buttons
     (target-min). One row of 10 left each slot 19 px wide at 1280 and 16 px at 1024. */
  .nc-slot-line { flex-wrap: wrap; }
  .nc-snap-row {
    flex: 1 0 100%;
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: ${s("control-gap")};
  }
  .nc-snap-wrap {
    width: 100%;
    max-width: none;
    height: ${s("target-min")};
  }
  .nc-snap { font-size: ${s("readout-size")}; }
  .nc-snap-wrap > .nc-hit { display: none; }
  .nc-section[data-nc-inset="true"] {
    margin-inline: calc(${s("module-pad-x-desktop")} * -1);
    margin-bottom: calc(${s("module-pad-y-desktop")} * -1);
    padding: ${s("module-pad-y-desktop")} ${s("module-pad-x-desktop")};
  }
  .nc-section[data-nc-panel="true"] {
    margin-inline: calc(${s("module-pad-x-desktop")} * -1);
    margin-bottom: calc(${s("module-pad-y-desktop")} * -1);
    padding: ${s("module-pad-y-desktop")} ${s("module-pad-x-desktop")};
  }
  .nc-panel-body {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    column-gap: ${s("module-pad-x-desktop")};
  }
  .nc-module[data-nc-slim] {
    display: block;
    padding-inline: ${s("module-pad-x-slim")};
  }
  .nc-module[data-nc-slim] .nc-module-hd { display: flex; }
  .nc-module[data-nc-slim] .nc-module-hd,
  .nc-module[data-nc-slim] .nc-slim {
    flex-direction: column;
    align-items: flex-start;
  }
  .nc-module[data-nc-slim] .nc-slim { margin-top: ${s("module-gap")}; }
  .nc-module[data-nc-slim] .nc-slim-lines { white-space: normal; }
  .nc-ui-fx {
    margin-inline: calc(${s("module-pad-x-desktop")} * -1);
    padding-inline: ${s("module-pad-x-desktop")};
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
    border-bottom: ${s("hairline")} solid ${s("divider")};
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
    gap: ${s("module-gap")};
    padding-block: ${s("control-gap")};
    background: ${s("surface-page")};
    border-bottom: ${s("hairline")} solid ${s("divider")};
  }
  .nc-pads {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: ${s("module-gap")};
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
    max-width: ${s("slot-span")};
    height: ${s("slot-block")};
    justify-self: center;
  }
  .nc-snap { font-size: ${s("readout-size")}; }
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
${fd("")}
}
@media (max-width: 1023px) {
${fd("html[data-nc-landscape] ")}
}
/* Phone-only groups fold on phones: portrait, a landscape phone, and a Studio frame on a landscape phone. */
@media (max-width: 768px) {
${ki("")}
}
@media (orientation: landscape) and (max-height: 500px) and (max-width: 1023px) {
${ki("")}
}
@media (max-width: 1023px) {
${ki("html[data-nc-landscape] ")}
}
/* Filled panels (data-nc-fill on <html>, Peter 2026-11-19), an option over any skin: the page is a darker ground,
   each module a raised card (an inset ring of the ground makes the gutter, so nothing moves), empty steps are soft
   solid cells instead of outlines, and a host may wash each console strip in its instrument's colour (a custom
   property it sets on the strip; README, Filled panels). A strip with a shade the player picked keeps that shade. */
:root[data-nc-fill], :root[data-nc-fill] body { background: ${s("fill-rack")}; }
:root[data-nc-fill] .nc-module,
:root[data-nc-fill] .nc-module[data-nc-place][data-nc-shade] {
  background: ${s("fill-panel")};
  border-radius: ${s("fill-radius")};
  box-shadow: inset 0 0 0 ${s("fill-gutter")} ${s("fill-rack")};
}
:root[data-nc-fill] .nc-module[data-nc-place="stack"] > .nc-module-hd { border-radius: ${s("fill-radius")} ${s("fill-radius")} 0 0; }
:root[data-nc-fill] .nc-step:not([aria-pressed="true"]):not([data-out="true"]) {
  background: ${s("fill-cell")};
  border-color: ${s("fill-cell")};
  border-radius: ${s("fill-cell-radius")};
}
:root[data-nc-fill] .nc-step[aria-pressed="true"] { border-radius: ${s("fill-cell-radius")}; }
:root[data-nc-fill] .nc-step[data-bar="true"]:not([aria-pressed="true"]):not([data-out="true"]) { border-bottom-color: ${s("rhythm.bar-accent")}; }
:root[data-nc-fill] .nc-strip:not([data-nc-master]):not([data-nc-shade]),
:root[data-nc-fill] .nc-strip:not([data-nc-master]):not([data-nc-shade]):nth-child(even of .nc-strip:not([data-nc-master])) {
  --nc-strip-ground: color-mix(in srgb, var(--nc-strip-identity, ${s("fill-panel")}) 9%, ${s("fill-panel")});
  border-radius: ${s("fill-radius")};
}
:root[data-nc-fill][data-nc-theme="dark"] .nc-strip:not([data-nc-master]):not([data-nc-shade]),
:root[data-nc-fill][data-nc-theme="dark"] .nc-strip:not([data-nc-master]):not([data-nc-shade]):nth-child(even of .nc-strip:not([data-nc-master])) {
  --nc-strip-ground: color-mix(in srgb, var(--nc-strip-identity, ${s("fill-panel")}) 14%, ${s("fill-panel")});
}
@media (prefers-color-scheme: dark) {
  :root[data-nc-fill]:not([data-nc-theme="light"]) .nc-strip:not([data-nc-master]):not([data-nc-shade]),
  :root[data-nc-fill]:not([data-nc-theme="light"]) .nc-strip:not([data-nc-master]):not([data-nc-shade]):nth-child(even of .nc-strip:not([data-nc-master])) {
    --nc-strip-ground: color-mix(in srgb, var(--nc-strip-identity, ${s("fill-panel")}) 14%, ${s("fill-panel")});
  }
}
:root[data-nc-fill] .nc-strip + .nc-strip { border-inline-start-color: ${s("fill-panel")}; }
@media (prefers-reduced-motion: reduce) {
  .nc-btn, .nc-btn:active, .nc-toggle, .nc-seg > button, .nc-sparkle, .nc-sparkle-btn, .nc-sparkle-btn:active,
  .nc-ui-toast, .nc-ui-toast[data-state="closing"], .nc-ui-switch, .nc-select,
  .nc-meter, .nc-meter-fill, .nc-step[data-playhead="true"], .nc-fader-cap, .nc-meter-clip, .nc-ui-fx, .nc-ui-fx-fold, .nc-strip, .nc-eq-node::after, .nc-fx-max-icon > i, .nc-fold-tri {
    transition: none;
    animation: none;
  }
  .nc-snap[data-queued="true"][data-pulse="true"] {
    outline-color: ${s("accent-faint")};
    background: transparent;
    box-shadow: inset 0 calc(-1 * ${s("focus-width")} * 2) 0 ${s("accent-faint")};
  }
}
`}var $i=null,av="nc-ui-fallback";function Mf(e=globalThis.document){if(!e?.documentElement||(e.documentElement,$i&&$i.ownerDocument===e))return;let t=e.createElement("style");t.dataset.ncKit="",t.textContent=`@layer ${av} {
${nv()}
}
`,e.head.append(t),$i=t}var ha=null,rv=0,ov=new URL("/studio/assets/confirm-DwyQU4Nn.css",import.meta.url).href,Tf=e=>{let t=e.querySelector?.("link[data-nc-ui-confirm]");return!t&&e.head&&(t=e.createElement("link"),t.rel="stylesheet",t.href=ov,t.dataset.ncUiConfirm="",t.ncWait=new Promise(n=>{let a=()=>{t.ncWait=null,n()};t.onload=a,t.onerror=a}),e.head.append(t)),t?.ncWait};typeof document<"u"&&Tf(document);function gt(e){return Lf(e).then(t=>!!t.ok)}function Lf({title:e,body:t,lines:n=[],extra:a,confirmLabel:r="Confirm",cancelLabel:o="Cancel",danger:i=!1,root:l,returnFocus:d,signal:u},c){if(ha||u?.aborted)return Promise.resolve({});let p=l?.ownerDocument??document,f=Tf(p),y=l??p.body,g=p.defaultView??globalThis,v=`nc-ui-confirm-${++rv}`,h=(X,Ee,Me)=>{let rt=p.createElement(X);return rt.className=`nc-ui-confirm${Ee}`,Me!=null&&(rt.textContent=Me),rt},b=h("div","-layer");b.dataset.state="enter";let $=h("div","");$.setAttribute("role","alertdialog"),$.setAttribute("aria-modal","true"),$.setAttribute("aria-labelledby",`${v}-t`);let k=h("h2","-title",e);k.id=`${v}-t`;let M=h("p","-body",t);M.id=`${v}-b`;let x=n.map((X,Ee)=>{let Me=h("p","-body",X?.text??X);return Me.id=`${v}-b${Ee}`,X?.tone==="danger"&&(Me.dataset.tone="danger"),Me});$.setAttribute("aria-describedby",[M,...x].map(X=>X.id).join(" "));let m=a&&h("button","-extra",a.label);m&&(m.type="button",m.dataset.ncConfirm="extra",m.addEventListener("click",()=>a.onAction?.()));let w=h("div","-actions"),A=(X,Ee)=>{let Me=h("button","-btn",X);return Me.type="button",Me.dataset.ncConfirm=Ee,Me.addEventListener("click",()=>$e(Ee==="ok")),Me},T=A(o,"cancel"),O=A(r,"ok");i&&(O.dataset.danger="true"),w.append(T,O);let[S,E]=c?.(h,O)??[];$.append(k,M,...x,...S?[S]:[],...m?[m]:[],w);let C=[E,m,T,O].filter(Boolean);b.append($);let N={layer:b};ha=N;let F=d??p.activeElement,K=[];for(let X of y.children)X.hasAttribute("inert")||(X.setAttribute("inert",""),K.push(X));let D=()=>{if(ha!==N)return;y.append(b),(E??T).focus({preventScroll:!0});let X=g.requestAnimationFrame?.bind(g)??(Ee=>setTimeout(Ee,16));X(()=>X(()=>{b.dataset.state==="enter"&&(b.dataset.state="open")}))};f?f.then(D):D();let _=!1;b.addEventListener("pointerdown",X=>{_=X.target===b}),b.addEventListener("click",X=>{X.target===b&&_&&$e(!1),_=!1});let q=X=>{if(X.stopImmediatePropagation(),X.key==="Escape")X.preventDefault(),$e(!1);else if(X.key==="Tab"){X.preventDefault();let Ee=C.filter(rt=>!rt.disabled),Me=Ee.length;Ee[(Ee.indexOf(p.activeElement)+(X.shiftKey?Me-1:1))%Me].focus()}else X.key==="Enter"&&(X.preventDefault(),p.activeElement===m?m.click():p.activeElement===T?$e(!1):O.disabled||$e(!0))},G=X=>X.stopImmediatePropagation();g.addEventListener("keydown",q,!0),g.addEventListener("keyup",G,!0);let ce=()=>$e(!1);u?.addEventListener("abort",ce);let oe,Ae=new Promise(X=>{oe=X});function $e(X){if(ha!==N)return;ha=null,g.removeEventListener("keydown",q,!0),g.removeEventListener("keyup",G,!0),u?.removeEventListener("abort",ce);for(let kt of K)kt.removeAttribute("inert");b.dataset.state="closing",F?.isConnected&&typeof F.focus=="function"&&F.focus({preventScroll:!0});let Ee=g.getComputedStyle?.(b),Me=Math.max(0,...String(Ee?.transitionDuration??"").split(",").map(kt=>Number.parseFloat(kt)*(kt.trim().endsWith("ms")?1:1e3)||0)),rt=()=>b.remove();b.addEventListener("transitionend",kt=>kt.target===b&&rt()),setTimeout(rt,Me+50),oe({ok:X,value:E?.value.trim()})}return Ae}function iv(e){let t=e.field??{};return Lf(e,(n,a)=>{let r=n("label","-field"),o=n("input","-input");o.type=t.type??"text",o.value=t.value??"",t.placeholder&&(o.placeholder=t.placeholder),o.spellcheck=!1,o.autocomplete="off";let i=()=>{a.disabled=o.value.trim()===""};return o.addEventListener("input",i),i(),r.append(n("span","-label",t.label??""),o),[r,o]}).then(n=>n.ok?n.value:null)}function xl(e={}){let t=e.doc??globalThis.document,n=t.createElement("button");n.type="button",n.className="nc-ui-switch",n.setAttribute("role","switch"),e.id&&(n.id=e.id),e.labelledBy?n.setAttribute("aria-labelledby",e.labelledBy):e.label&&n.setAttribute("aria-label",e.label);let a=t.createElement("span");a.className="nc-ui-switch-text",a.setAttribute("aria-hidden","true");let r=t.createElement("span");r.dataset.ncOn="",r.textContent=e.onText??"On";let o=t.createElement("span");o.dataset.ncOff="",o.textContent=e.offText??"Off",a.append(r,o),n.append(a);let i=!1,l=u=>{i=u===!0,n.setAttribute("aria-checked",i?"true":"false")};l(e.checked);let d=()=>{l(!i),e.onChange?.(i)};return n.addEventListener("click",d),{el:n,get checked(){return i},set:l,destroy(){n.removeEventListener("click",d),n.remove()}}}var Cf=new WeakMap,hd=.25;function sv(e){let t=e.doc??globalThis.document,n=t.createElement("div");n.className="nc-fader",n.tabIndex=0,n.setAttribute("role","slider"),n.setAttribute("aria-orientation","vertical"),n.setAttribute("aria-valuemin","0"),n.setAttribute("aria-valuemax","1");let a=t.createElement("span");a.className="nc-fader-track",a.setAttribute("aria-hidden","true");let r=t.createElement("span");r.className="nc-fader-cap",r.setAttribute("aria-hidden","true"),n.append(a,r);let o=0,i=e.step??.005,l=e.onChange,d=e.onReset,u=h=>Math.min(1,Math.max(0,h)),c=()=>{n.style.setProperty("--fader-pos",String(o)),n.setAttribute("aria-valuenow",String(Math.round(o*1e3)/1e3))},p=h=>{let b=u(h);b!==o&&(o=b,c(),l?.(b))},f=0,y=!1;n.addEventListener("pointerdown",h=>{if(h.button!==0)return;h.preventDefault(),n.focus?.({preventScroll:!0});let b=n.getBoundingClientRect();h.target!==r&&b.height>0&&p(1-(h.clientY-b.top)/b.height),f=h.clientY,y=!0,n.dataset.dragging="true",n.setPointerCapture?.(h.pointerId)}),n.addEventListener("pointermove",h=>{if(!y)return;let b=n.getBoundingClientRect().height||1,$=(f-h.clientY)/b*(h.shiftKey?hd:1);f=h.clientY,p(o+$)});let g=()=>{y=!1,delete n.dataset.dragging};n.addEventListener("pointerup",g),n.addEventListener("pointercancel",g),n.addEventListener("lostpointercapture",g),n.addEventListener("dblclick",h=>{h.preventDefault(),d?.()}),n.addEventListener("keydown",h=>{let b=h.shiftKey?i*hd:i,$={ArrowUp:o+b,ArrowRight:o+b,ArrowDown:o-b,ArrowLeft:o-b,PageUp:o+i*10,PageDown:o-i*10,Home:0,End:1};h.key in $&&(h.preventDefault(),p($[h.key]))});let v={el:n,get value(){return o},get dragging(){return y},set(h){y||(o=u(Number(h)||0),c())},setText(h){h?n.setAttribute("aria-valuetext",h):n.removeAttribute("aria-valuetext")},setLabel(h){n.setAttribute("aria-label",h)},configure(h){typeof h.step=="number"&&h.step>0&&(i=h.step),h.onChange&&(l=h.onChange),h.onReset&&(d=h.onReset)}};return v.setLabel(e.label),v.set(e.value??0),v.setText(e.valueText),Cf.set(n,v),v}function lv(e){return Cf.get(e)}var If=new WeakMap,cv=.2,dv=1.5,uv=.5;function pv(e,t){let n=String(e??"").trim(),a=Number.parseFloat(n);return Number.isFinite(a)?n.endsWith("ms")?a/1e3:a:t}function md(e,t,n){let a=e.ownerDocument?.defaultView??globalThis;return typeof a.getComputedStyle!="function"?n:pv(a.getComputedStyle(e).getPropertyValue(be(t)),n)}function fv(e){let t=e.doc??globalThis.document,n=e.channels===2?2:1,a=t.createElement("div");a.className="nc-meter",a.dataset.ncChannels=String(n);let r=t.createElement("button");r.type="button",r.className="nc-meter-clip",r.dataset.lit="false";let o=t.createElement("div");o.className="nc-meter-bars",o.setAttribute("aria-hidden","true");let i=[];for(let v=0;v<n;v++){let h=t.createElement("span");h.className="nc-meter-bar";let b=t.createElement("span");b.className="nc-meter-peak";let $=t.createElement("span");$.className="nc-meter-rms";let k=t.createElement("span");k.className="nc-meter-hold",h.append(b,$,k),o.append(h),i.push({peak:b,rms:$,hold:k,shown:{peak:-1,rms:-1,hold:-1},level:{peak:0,rms:0},holdAt:0,holdAge:0})}a.append(r,o);let l=e.label,d=e.onClear,u=!1,c=-1,p=-1,f=()=>{r.dataset.lit=u?"true":"false",r.setAttribute("aria-pressed",u?"true":"false"),r.setAttribute("aria-label",u?`${l} clipped: clear`:`${l} clip light`),r.title=u?"Clipped. Click to clear":"Clip light"},y=(v,h,b,$)=>{let k=Math.round($*1e3)/1e3;b[h]!==k&&(b[h]=k,v.style.transform=h==="hold"?`translateY(${Math.round((1-k)*1e3)/10}%)`:`scaleY(${k})`)};r.addEventListener("click",()=>{g.clear(),d?.()});let g={el:a,get clipped(){return u},update(v,h){c<0&&(c=md(a,"motion-meter-fall",cv)),p<0&&(p=md(a,"motion-meter-hold",dv));let b=Math.max(0,Math.min(.25,Number(h)||0)),$=c>0?Math.exp(-b/c):0;i.forEach((k,M)=>{let x=v[M]??v[0]??{peak:0,rms:0},m=Math.min(1,Math.max(0,Number(x.peak)||0)),w=Math.min(m,Math.max(0,Number(x.rms)||0));x.over&&g.clip(),k.level.peak=m>=k.level.peak?m:m+(k.level.peak-m)*$,k.level.rms=w>=k.level.rms?w:w+(k.level.rms-w)*$,k.holdAge+=b,m>=k.holdAt?(k.holdAt=m,k.holdAge=0):k.holdAge>p&&(k.holdAt=Math.max(m,k.holdAt-uv*b)),y(k.peak,"peak",k.shown,k.level.peak),y(k.rms,"rms",k.shown,k.level.rms),y(k.hold,"hold",k.shown,k.holdAt),k.hold.dataset.off=k.holdAt<=.001?"true":"false"})},clip(){u||(u=!0,f())},clear(){u=!1,f()},reset(){for(let v of i)v.level.peak=0,v.level.rms=0,v.holdAt=0,v.holdAge=0,y(v.peak,"peak",v.shown,0),y(v.rms,"rms",v.shown,0),y(v.hold,"hold",v.shown,0),v.hold.dataset.off="true"},setLabel(v){l=v,f()},configure(v){v.onClear&&(d=v.onClear)}};return f(),g.reset(),If.set(a,g),g}function Nf(e){return e?If.get(e):void 0}var hv=3,mv=new Set(["freq","q","rate","time","log"]);function $l(e,t,n){return!e||!mv.has(e)||!(n>t)?"linear":t>0?"log":"power"}function Uo(e,t,n){return $l(e,t,n)!=="linear"}function eo(e,t,n,a){let r=Number(a);if(!(n>t)||!Number.isFinite(r))return 0;let o=Math.min(n,Math.max(t,r)),i=$l(e,t,n);if(i==="log")return Math.log(o/t)/Math.log(n/t);let l=(o-t)/(n-t);return i==="power"?Math.cbrt(l):l}function Ff(e,t,n,a){let r=Math.min(1,Math.max(0,Number(a)||0)),o=$l(e,t,n);return o==="log"?t*(n/t)**r:t+(n-t)*(o==="power"?r**hv:r)}function Pf(e,t,n,a){let r=Math.min(n,Math.max(t,e));if(a>0){r=t+Math.round((r-t)/a)*a;let o=Math.min(12,Math.max(0,Math.ceil(-Math.log10(a))+1));r=Number(r.toFixed(o)),r=Math.min(n,Math.max(t,r))}return r}function Sl(e,t,n,a){return Math.round(eo(e,t,n,a)*1e3)}function fs(e,t,n,a,r){return Pf(Ff(e,t,n,Number(a)/1e3),t,n,r)}function gv(e,t,n=!1){let a=Number(e)||0,r=n?1:1e3/100,o=null;return t==="ArrowRight"||t==="ArrowUp"?o=a+r:t==="ArrowLeft"||t==="ArrowDown"?o=a-r:t==="PageUp"?o=a+1e3/10:t==="PageDown"?o=a-1e3/10:t==="Home"?o=0:t==="End"&&(o=1e3),o===null?null:Math.min(1e3,Math.max(0,Math.round(o)))}function Df(e,t,n,a,r,o=!1,i){let l=Sl(e,t,n,a),d=gv(l,r,o);if(d===null)return null;let u=fs(e,t,n,d,i),c=Math.sign(d-l),p=Pf(Number(a),t,n,i);for(;c!==0&&u===p&&d>0&&d<1e3;)d+=c,u=fs(e,t,n,d,i);return u}function gd(e){return!e||e.options?"linear":typeof e.taper=="string"?e.taper:e.curve==="log"?"freq":e.unit==="ms"||/_ms$/.test(String(e.key??""))||e.key==="predelay"?"time":"linear"}function bd(e){let t=Number(e);return t>0&&Number.isFinite(t)?Math.log1p(t/.03):0}function bv(e,t,n,a=n/6){let r=e.some(c=>c===null),o=Math.max(0,n-(r?a:0)),i=e.reduce((c,p,f)=>p===null?c:c+bd(t[f]),0),l=i>0?o/i:0,d=e.map(c=>c===null?0:Math.min(o,bd(c)*l));if(r){let c=d.reduce((f,y)=>f+y,0),p=e.indexOf(null);d[p]=Math.max(a,n-c)}let u=[0];for(let c of d)u.push(Math.round((u[u.length-1]+c)*100)/100);return r&&(u[u.length-1]=n),u}function yv(e){let t=Math.max(1,e.clientWidth||0),n=Math.max(1,e.clientHeight||0),a=e.ownerDocument.defaultView?.devicePixelRatio||1,r=Math.max(1,Math.floor(t*a)),o=Math.max(1,Math.floor(n*a));(e.width!==r||e.height!==o)&&(e.width=r,e.height=o);let i=e.getContext("2d");return i?.setTransform(a,0,0,a,0,0),{ctx:i,w:t,h:n}}function Vt(e){return Math.max(0,Math.min(1,e))}function Rf(e,t){let{ctx:n,w:a,h:r}=yv(e);if(!n)return;n.clearRect(0,0,a,r);let o=ev(e);if(t.paint==="swatch"){let d=Le(e,"accent"),u=Le(e,"rhythm.step-cell-on");e.dataset.ncAccent=d,e.dataset.ncStep=u,n.fillStyle=d,n.fillRect(0,0,a/2,r),n.fillStyle=u,n.fillRect(a/2,0,a/2,r);return}if(t.paint==="filter"&&typeof t.hz=="number"){kv(n,a,r,t,e,o);return}if(t.paint==="filter"){let d=t.mode??"lp",u=Le(e,Af(d)),c=Le(e,"divider"),p=Vt(t.cutoff??.5),f=.08+(1-Vt(t.resonance??.2))*.22;n.strokeStyle=c,n.beginPath(),n.moveTo(0,r*.72),n.lineTo(a,r*.72),n.stroke(),n.beginPath();for(let y=0;y<=a;y++){let g=y/Math.max(1,a),v=0;d==="lp"?v=g<p?1:Math.max(0,1-(g-p)/f):d==="hp"?v=g>p?1:Math.max(0,1-(p-g)/f):v=Math.max(0,1-Math.abs(g-p)/f);let h=r*.78-v*r*.62;y===0?n.moveTo(y,h):n.lineTo(y,h)}n.strokeStyle=u,n.stroke(),n.fillStyle=Le(e,"text-sub"),n.font=o,n.fillText(d.toUpperCase(),0,r),e.dataset.ncAccent=u;return}if(t.paint==="envelope"){n.strokeStyle=Le(e,"accent");let d=Math.max(0,t.attack??0),u=Math.max(0,t.decay??.4),[c,p,f]=bv([d,u],t.max??[1,4],a),y=2,g=r-1;n.beginPath(),n.moveTo(c,g),n.lineTo(p,y);let v=Math.max(1,Math.ceil(f-p));for(let h=1;h<=v;h++){let b=h/v;n.lineTo(p+(f-p)*b,g-(g-y)*Math.exp(-4.6*b)*(1-b*.01))}n.lineTo(f,g),n.lineTo(a,g),n.stroke(),e.dataset.ncAccent=n.strokeStyle;return}if(t.paint==="waveform"){let d=Array.isArray(t.peaks)?t.peaks:[],[u,c]=Array.isArray(t.region)?t.region:[0,1],p=Le(e,"accent"),f=Le(e,"text-sub"),y=r/2;n.fillStyle=Le(e,"accent-soft"),n.fillRect(Vt(u)*a,0,(Vt(c)-Vt(u))*a,r),n.strokeStyle=Le(e,"divider"),n.beginPath(),n.moveTo(0,y),n.lineTo(a,y),n.stroke();let g=Math.floor(d.length/2);for(let v=0;v<g;v++){let h=(v+.5)/g*a,b=Math.max(-1,Math.min(1,d[v*2]??0)),$=Math.max(-1,Math.min(1,d[v*2+1]??0)),k=(v+.5)/g;n.strokeStyle=k>=u&&k<=c?p:f,n.beginPath(),n.moveTo(h,y-$*(y-1)),n.lineTo(h,y-b*(y-1)+.5),n.stroke()}n.strokeStyle=p;for(let v of[u,c,...Array.isArray(t.markers)?t.markers:[]]){let h=Math.round(Vt(v)*(a-1))+.5;n.beginPath(),n.moveTo(h,0),n.lineTo(h,r),n.stroke()}typeof t.position=="number"&&t.position>=0&&(n.fillStyle=Le(e,"text"),n.fillRect(Math.round(Vt(t.position)*(a-1)),0,1,r)),g||(n.fillStyle=f,n.font=o,n.fillText(t.empty??"Empty",0,y+4)),e.dataset.ncAccent=p;return}if(t.paint==="meter"){let d=Vt(t.level??0);n.fillStyle=Le(e,"divider"),n.fillRect(0,r*.4,a,r*.2),n.fillStyle=Le(e,"accent"),n.fillRect(0,r*.4,a*d,r*.2),e.dataset.ncAccent=n.fillStyle;return}let i=Math.max(1,t.steps??16),l=((t.step??0)%i+i)%i;n.fillStyle=Le(e,"rhythm.step-cell-off"),n.fillRect(0,r*.45,a,r*.1),n.fillStyle=Le(e,"rhythm.playhead"),n.fillRect(l/i*a,r*.3,Math.max(1,a/i),r*.4),e.dataset.ncAccent=Le(e,"accent")}var Ma=20,hs=2e4,Si=24,yd=-60;function vv(e,t,n,a,r=48e3){let o=2*Math.PI*Math.min(t,r*.49)/r,i=Math.cos(o),l=Math.sin(o)/(2*n),d,u,c;e==="hp"?[d,u,c]=[(1+i)/2,-(1+i),(1+i)/2]:e==="bp"?[d,u,c]=[l,0,-l]:[d,u,c]=[(1-i)/2,1-i,(1-i)/2];let p=1+l,f=-2*i,y=1-l,g=2*Math.PI*a/r,v=(k,M,x)=>k+M*Math.cos(g)+x*Math.cos(2*g),h=(k,M)=>-(k*Math.sin(g)+M*Math.sin(2*g)),b=Math.hypot(v(d,u,c),h(u,c)),$=Math.hypot(v(p,f,y),h(f,y));return $>0?b/$:0}function wv(e,t){return Math.log(Math.max(Ma,Math.min(hs,e))/Ma)/Math.log(hs/Ma)*t}function vd(e,t,n){let a=Math.max(yd,Math.min(Si,e));return t+(Si-a)/(Si-yd)*(n-t)}function kv(e,t,n,a,r,o){let i=a.mode??"lp",l=Le(r,Af(i)),d=Le(r,"divider"),u=Le(r,"text-sub"),c=Number.parseFloat(String(o).match(/(\d+(?:\.\d+)?)px/)?.[1]??"10"),p=1,f=Math.max(p+4,n-c-3),y=a.q??Math.SQRT1_2,g=Math.round(vd(0,p,f))+.5;e.strokeStyle=d,e.lineWidth=1,e.beginPath(),e.moveTo(0,g),e.lineTo(t,g),e.stroke(),e.beginPath();for(let v=0;v<=t;v++){let h=Ma*(hs/Ma)**(v/Math.max(1,t)),b=a.open?1:vv(i,a.hz,y,h,a.sampleRate),$=vd(20*Math.log10(Math.max(1e-5,b)),p,f);v===0?e.moveTo(v,$):e.lineTo(v,$)}if(e.strokeStyle=l,e.stroke(),!a.open){let v=Math.round(wv(a.hz,t))+.5;e.strokeStyle=u,e.setLineDash?.([2,3]),e.beginPath(),e.moveTo(v,p),e.lineTo(v,f),e.stroke(),e.setLineDash?.([])}e.fillStyle=u,e.font=o,e.textAlign="left",e.fillText("20 Hz",0,n-1),e.textAlign="right",e.fillText("20 kHz",t,n-1),e.textAlign="left",r.dataset.ncAccent=l,r.dataset.ncFilterHz=String(Math.round(a.hz))}function Ht(e,t){let n=e.ownerDocument,a=n.createElement("span");a.style.position="absolute",a.style.color=`var(--nc-ui-${t})`,e.append(a);let r=n.defaultView.getComputedStyle(a).color;return a.remove(),r}function xv(e){let t=e.ownerDocument,n=t.createElement("span");n.style.fontFamily="var(--nc-ui-font-ui)",n.style.fontSize="var(--nc-ui-label-size)",n.style.fontWeight="var(--nc-ui-label-weight)",e.append(n);let a=t.defaultView.getComputedStyle(n).font;return n.remove(),a}var xn=20,tr=2e4,Al=Math.log(tr/xn),ms=32,$v=250,Sv=-100,Av=1200,Ev=4.5,wd=-6,hn=-96,Mv=48,kd=[100,1e3,1e4],Tv=[6,12];function _n(e,t){return Math.log(Math.max(xn,Math.min(tr,e))/xn)/Al*t}function Pr(e,t){return xn*Math.exp(Math.max(0,Math.min(t,e))/Math.max(1,t)*Al)}function en(e,t,n,a){let r=t/2-a;return t/2-Math.max(-n,Math.min(n,e))/n*r}function Of(e){return e>=1e3?`${(e/1e3).toFixed(e>=1e4?0:1)} kHz`:`${Math.round(e)} Hz`}var zf=e=>`${e>0?"+":e<0?"−":""}${Math.abs(Math.round(e*10)/10)} dB`;function Lv(e,t,n,a){let r=n?3:1,o=d=>({db:Math.max(-a,Math.min(a,e.db+d*r))}),i=d=>({hz:Math.max(e.minHz??xn,Math.min(e.maxHz??tr,e.hz*2**(d*r/6)))}),l=d=>({q:Math.max(e.minQ??.1,Math.min(e.maxQ??20,e.q*1.25**(d*r)))});switch(t){case"ArrowUp":return o(1);case"ArrowDown":return o(-1);case"ArrowRight":return e.moveHz?i(1):o(1);case"ArrowLeft":return e.moveHz?i(-1):o(-1);case"PageUp":return e.moveQ?l(1):null;case"PageDown":return e.moveQ?l(-1):null;case"Delete":case"Backspace":case"Home":return"reset";default:return null}}function El(e){return e.kind==="lowshelf"||e.kind==="highshelf"?.5:1}function Cv(e,t,n,a,r,o,i,l,d){let u=d?.25:1,c={},p=Math.max(1,o/2-l);if(c.db=Math.max(-i,Math.min(i,t.db-a*u/p*i/El(e))),e.moveHz){let f=t.hz*Math.exp(n*u/Math.max(1,r)*Al);c.hz=Math.max(e.minHz??xn,Math.min(e.maxHz??tr,f))}return c}function Iv(e,t,n,a,r){let o=Math.max(0,n.left)+1,i=Math.min(n.right,r)-1,l=Math.min(t.width*3+a*2,i-o),d=Math.max(o,Math.min(e.left,i-l));return{left:Math.round(d-t.left),top:Math.round(e.top-t.top),width:Math.round(l)}}var De=new WeakMap;function Nv(e,t){let n=document.createElement("div");n.className="nc-eq",n.dataset.ncId=e.id,n.dataset.ncEq="",n.setAttribute("role","group");let a=document.createElement("div");a.className="nc-eq-plot";let r=document.createElement("canvas");r.className="nc-eq-spectrum",r.setAttribute("aria-hidden","true");let o=document.createElement("canvas");o.className="nc-eq-curve",o.setAttribute("aria-hidden","true");let i=document.createElement("span");i.className="nc-eq-tip",i.setAttribute("aria-hidden","true"),i.hidden=!0,a.append(r,o);for(let d of e.bands)a.append(Fv(n,d,t));a.append(i),a.addEventListener("click",d=>{if(!Hf(n)||d.button>0)return;let u=Vf(n)?.querySelector("[data-nc-max-toggle]");u instanceof HTMLElement&&u.click()}),n.append(a);let l=document.createElement("i");return l.className="nc-token-probe",l.dataset.ncProbe="",n.append(l),De.set(n,{control:e,cache:null,spec:null,active:null}),_f(n,e),n}function Bf(e,t){return[...e.querySelectorAll(".nc-eq-node")].find(n=>n.dataset.band===t)??null}function Fv(e,t,n){let a=document.createElement("div");a.className="nc-eq-node",a.tabIndex=0,a.dataset.band=t.id,a.setAttribute("role","slider"),a.setAttribute("aria-orientation","vertical");let r=()=>{let u=n(e);return u?.type==="eqGraph"?u:null},o=()=>r()?.bands.find(u=>u.id===t.id)??null,i=null;a.addEventListener("pointerdown",u=>{if(u.button!==0)return;let c=o();c&&(u.preventDefault(),a.focus({preventScroll:!0}),a.setPointerCapture?.(u.pointerId),i={id:u.pointerId,x:u.clientX,y:u.clientY,start:{hz:c.hz,db:c.db}},a.dataset.drag="true",Ut(e,t.id))}),a.addEventListener("pointermove",u=>{if(!i||u.pointerId!==i.id)return;let c=r(),p=o(),f=De.get(e);if(!c||!p||!f?.box)return;let{w:y,h:g,pad:v}=f.box;c.onBand(p.id,Cv(p,i.start,u.clientX-i.x,u.clientY-i.y,y,g,c.range??18,v,u.shiftKey))});let l=u=>{!i||u.pointerId!==i.id||(i=null,delete a.dataset.drag,e.ownerDocument.activeElement!==a&&!a.matches(":hover")&&Ut(e,null))};a.addEventListener("pointerup",l),a.addEventListener("pointercancel",l),a.addEventListener("dblclick",u=>{u.preventDefault(),r()?.onReset?.(t.id)}),a.addEventListener("keydown",u=>{let c=r(),p=o();if(!c||!p)return;let f=Lv(p,u.key,u.shiftKey,c.range??18);f&&(u.preventDefault(),f==="reset"?c.onReset?.(p.id):c.onBand(p.id,f),Ut(e,p.id))});let d=null;return a.addEventListener("wheel",u=>{let c=r(),p=o();if(!c||!p?.moveQ)return;u.preventDefault();let f=u.timeStamp;(!d||f-d.t>400)&&(d={q:p.q,t:f});let y=u.deltaMode===1?u.deltaY*16:u.deltaMode===2?u.deltaY*400:u.deltaY;d.q=Math.max(p.minQ??.1,Math.min(p.maxQ??20,d.q*2**(-y/240))),d.t=f,c.onBand(p.id,{q:d.q}),Ut(e,p.id)},{passive:!1}),a.addEventListener("pointerenter",()=>Ut(e,t.id)),a.addEventListener("focus",()=>Ut(e,t.id)),a.addEventListener("pointerleave",()=>{!i&&e.ownerDocument.activeElement!==a&&Ut(e,null)}),a.addEventListener("blur",()=>{i||Ut(e,null)}),a}function Ut(e,t){let n=De.get(e);if(!n)return;let a=n.active!==t;n.active=t,a?Xn(e):Ml(e)}function Ml(e){let t=De.get(e),n=e.querySelector(".nc-eq-tip");if(!t||!(n instanceof HTMLElement))return;let a=t.active?t.control.bands.find(v=>v.id===t.active):null;for(let v of e.querySelectorAll(".nc-eq-node"))v instanceof HTMLElement&&(a&&v.dataset.band===a.id?v.dataset.active="true":delete v.dataset.active);if(!a||!t.box){n.hidden=!0;return}let r=[Of(a.hz),zf(a.db)];a.kind==="peak"?r.push(`Q ${a.q.toFixed(1)}`):r.push(a.kind==="lowshelf"?"shelf below":"shelf above");let o=n.ownerDocument.createElement("span");o.className="nc-eq-tip-name",o.textContent=a.label,n.replaceChildren(o,...r.map(v=>{let h=n.ownerDocument.createElement("span");return h.textContent=v,h})),n.dataset.tone=String(Tl(t.control,a)),n.hidden=!1;let{w:i,h:l,pad:d}=t.box,u=_n(a.hz,i),c=en(a.db*El(a),l,t.control.range??18,d),p=n.offsetWidth,f=n.offsetHeight,y=Math.max(0,Math.min(i-p,u-p/2)),g=c-f-d*1.5>=0?c-f-d*1.5:Math.min(l-f,c+d*1.5);n.style.left=`${Math.round(y)}px`,n.style.top=`${Math.round(g)}px`}var xd={low:1,mid:2,high:3,lowmid:4,highmid:5};function Tl(e,t){return t&&xd[t.id]?xd[t.id]:Math.max(0,e.bands.indexOf(t))%5+1}function _f(e,t){let n=De.get(e);if(!n)return;n.control=t,e.setAttribute("aria-label",t.label??"EQ curve"),t.help?e.setAttribute("data-nc-help",t.help):e.removeAttribute("data-nc-help"),e.dataset.on=t.on===!1?"false":"true",Ll(e);let a=t.range??18;t.bands.forEach(r=>{let o=Bf(e,r.id);o instanceof HTMLElement&&(o.dataset.tone=String(Tl(t,r)),o.dataset.kind=r.kind,o.setAttribute("aria-label",`${r.label} band`),o.setAttribute("aria-valuemin",String(-a)),o.setAttribute("aria-valuemax",String(a)),o.setAttribute("aria-valuenow",String(r.db)),o.setAttribute("aria-valuetext",r.valueText??`${zf(r.db)}, ${Of(r.hz)}`),o.setAttribute("aria-keyshortcuts",r.moveQ?"ArrowUp ArrowDown ArrowLeft ArrowRight PageUp PageDown Delete":"ArrowUp ArrowDown Delete"),r.help?o.setAttribute("data-nc-help",r.help):o.removeAttribute("data-nc-help"))}),Xn(e),_v(e)}function qf(e){let t=Math.max(1,e.clientWidth||0),n=Math.max(1,e.clientHeight||0),a=e.ownerDocument.defaultView?.devicePixelRatio||1,r=Math.max(1,Math.round(t*a)),o=Math.max(1,Math.round(n*a));(e.width!==r||e.height!==o)&&(e.width=r,e.height=o);let i=e.getContext("2d");return i?.setTransform(a,0,0,a,0,0),{ctx:i,w:t,h:n}}function jf(e){return{curve:Ht(e,"eq-curve"),fill:Ht(e,"eq-fill"),quiet:Ht(e,"text-sub"),grid:Ht(e,"eq-grid"),zero:Ht(e,"divider"),label:Ht(e,"text-sub"),spectrum:Ht(e,"eq-spectrum"),bands:[1,2,3,4,5].map(t=>Ht(e,`eq-band-${t}`))}}function Pv(e,t){return`${t}|${e.sampleRate??""}|${e.bands.map(n=>`${n.id}:${n.hz}:${n.db}:${n.q}`).join(",")}`}function Xn(e){De.has(e)&&Ll(e);let t=De.get(e),n=e.querySelector(".nc-eq-curve");if(!t||!(n instanceof HTMLCanvasElement)||!e.isConnected)return;let a=t.control,{ctx:r,w:o,h:i}=qf(n);if(!r)return;let l=Math.max(8,Math.round(i*.06)),d=a.range??18;t.box={w:o,h:i,pad:l},t.colours=jf(e);let u=t.colours,c=Pv(a,o);if(!t.cache||t.cache.key!==c){let M=Math.max(64,Math.ceil(o)+1),x=new Float64Array(M);for(let w=0;w<M;w++)x[w]=Pr(w/(M-1)*o,o);let m=null;try{m=typeof a.response=="function"?a.response(x):null}catch{m=null}t.cache={key:c,freqs:x,total:m?.total??new Float64Array(M),bands:m?.bands??[]}}r.clearRect(0,0,o,i);let p=xv(e),f=a.on!==!1;Dv(r,o,i,d,l,u,p);let{freqs:y,total:g,bands:v}=t.cache,h=Array.from(y,M=>_n(M,o)),b=en(0,i,d,l);v.forEach((M,x)=>{if(!M||!M.some(A=>Math.abs(A)>.05))return;let m=f?u.bands[Tl(a,a.bands[x])-1]:u.quiet,w=Array.from(M,A=>en(A,i,d,l));r.save(),t.active&&a.bands[x]?.id===t.active&&(r.globalAlpha=.14,r.fillStyle=m,$d(r,h,w,b)),r.globalAlpha=f?.75:.4,r.strokeStyle=m,r.lineWidth=.75,Ai(r,h,w),r.restore()});let $=Array.from(g,M=>en(M,i,d,l)),k=f?u.curve:u.quiet;r.save(),r.fillStyle=f?u.fill:u.quiet,r.globalAlpha=f?.2:.08,$d(r,h,$,b),r.restore(),r.save(),r.strokeStyle=f?u.fill:k,r.lineJoin="round",r.lineCap="round",f&&(r.globalAlpha=.16,r.lineWidth=4,Ai(r,h,$)),r.globalAlpha=1,r.strokeStyle=k,r.lineWidth=1.25,Ai(r,h,$),r.restore(),Ov(e),Ml(e)}function Dv(e,t,n,a,r,o,i){e.save(),e.lineWidth=1;for(let d=10;d<=1e4;d*=10)for(let u=1;u<=9;u++){let c=d*u;if(c<xn||c>tr)continue;let p=Math.round(_n(c,t))+.5;e.globalAlpha=kd.includes(c)?.9:.35,e.strokeStyle=o.grid,e.beginPath(),e.moveTo(p,0),e.lineTo(p,n),e.stroke()}for(let d of Tv)if(!(d>a))for(let u of[1,-1]){let c=Math.round(en(d*u,n,a,r))+.5;e.globalAlpha=d===12?.75:.4,e.strokeStyle=o.grid,e.beginPath(),e.moveTo(0,c),e.lineTo(t,c),e.stroke()}e.globalAlpha=1,e.strokeStyle=o.zero;let l=Math.round(en(0,n,a,r))+.5;e.beginPath(),e.moveTo(0,l),e.lineTo(t,l),e.stroke(),e.font=i,e.fillStyle=o.label,e.globalAlpha=.9,e.textBaseline="bottom",e.textAlign="left";for(let d of kd){let u=d>=1e3?`${d/1e3}k`:String(d),c=e.measureText(u).width,p=_n(d,t)+3;e.fillText(u,p+c+2>t?_n(d,t)-c-3:p,n-2)}e.textBaseline="bottom",e.textAlign="right";for(let d of[12,0,-12]){if(Math.abs(d)>a)continue;let u=en(d,n,a,r);e.fillText(d>0?`+${d}`:d<0?`−${-d}`:"0",t-3,Math.round(u)-1)}e.restore()}function to(e,t,n){e.moveTo(t[0],n[0]);for(let a=1;a<t.length-1;a++){let r=(t[a]+t[a+1])/2,o=(n[a]+n[a+1])/2;e.quadraticCurveTo(t[a],n[a],r,o)}e.lineTo(t[t.length-1],n[n.length-1])}function Ai(e,t,n){e.beginPath(),to(e,t,n),e.stroke()}function $d(e,t,n,a){e.beginPath(),to(e,t,n),e.lineTo(t[t.length-1],a),e.lineTo(t[0],a),e.closePath(),e.fill()}function Vf(e){return e.closest("[data-nc-maxable]")}function Rv(e){let t=e.ownerDocument?.defaultView;try{return!!t?.matchMedia?.("(hover: hover) and (pointer: fine)").matches}catch{return!1}}function Hf(e){let t=Vf(e);return!!t&&!t.hasAttribute("data-nc-max")&&!Rv(e)}function Ll(e){let t=Hf(e);t?e.dataset.locked="":delete e.dataset.locked;for(let n of e.querySelectorAll(".nc-eq-node"))n instanceof HTMLElement&&(n.setAttribute("tabindex",t?"-1":"0"),t?n.setAttribute("aria-hidden","true"):n.removeAttribute("aria-hidden"));if(t){let n=De.get(e);n?.active&&(n.active=null,Ml(e))}return t}function Ov(e){Ll(e);let t=De.get(e);if(!t?.box)return;let{w:n,h:a,pad:r}=t.box,o=t.control.range??18;for(let i of t.control.bands){let l=Bf(e,i.id);l instanceof HTMLElement&&(l.style.left=`${_n(i.hz,n).toFixed(1)}px`,l.style.top=`${en(i.db*El(i),a,o,r).toFixed(1)}px`)}}function zv(e,t,n,a){let r=a/2/n,o=new Float32Array(e),i=new Float32Array(e),l=new Float32Array(e);for(let d=0;d<e;d++){let u=(d-.5)/(e-1)*t,c=(d+.5)/(e-1)*t,p=Pr(u,t),f=Pr(c,t),y=Pr(d/(e-1)*t,t);o[d]=Math.min(n-1,p/r),i[d]=Math.min(n-1,f/r),l[d]=Ev*Math.log2(y/1e3)}return{lo:o,hi:i,tilt:l}}function Bv(e,t,n){let a=Math.floor(t),r=Math.ceil(n);if(r-a<=1){let i=t-a,l=e[a]??-1/0,d=e[Math.min(e.length-1,a+1)]??l;return l+(d-l)*i}let o=-1/0;for(let i=a;i<=r&&i<e.length;i++)e[i]>o&&(o=e[i]);return o}function _v(e){let t=De.get(e);if(t){if(!t.control.spectrum){Gf(e);return}if(!t.spec){t.spec={analyser:null,buf:null,disp:null,map:null,raf:0,timer:0,last:0,loud:0,visible:!1,io:null};let n=e.ownerDocument.defaultView?.IntersectionObserver;n?(t.spec.io=new n(a=>{let r=De.get(e)?.spec;r&&(r.visible=a.some(o=>o.isIntersecting),gs(e))}),t.spec.io.observe(e)):t.spec.visible=!0}gs(e)}}function gs(e){let t=De.get(e),n=t?.spec;if(!n)return;let a=e.ownerDocument;if(!(e.isConnected&&n.visible&&a.visibilityState!=="hidden"&&t.control.spectrum)){Uf(e);return}if(!n.analyser){if(n.source=t.control.spectrum,n.analyser=n.source.open?.()??null,!n.analyser)return;n.buf=new Float32Array(n.analyser.frequencyBinCount),n.loud=bs(e),n.onVis||(n.onVis=()=>gs(e),a.addEventListener("visibilitychange",n.onVis))}!n.raf&&!n.timer&&ys(e,!1)}function bs(e){return e.ownerDocument.defaultView?.performance?.now()??Date.now()}function ys(e,t){let n=De.get(e)?.spec,a=e.ownerDocument.defaultView;!n||!a||(t?n.timer=a.setTimeout(()=>(n.timer=0,Ei(e,bs(e))),$v):typeof a.requestAnimationFrame=="function"?n.raf=a.requestAnimationFrame(r=>(n.raf=0,Ei(e,r))):n.timer=a.setTimeout(()=>(n.timer=0,Ei(e,bs(e))),ms))}function Uf(e){let t=De.get(e)?.spec;if(!t)return;let n=e.ownerDocument.defaultView;t.raf&&n?.cancelAnimationFrame?.(t.raf),t.timer&&n?.clearTimeout(t.timer),t.raf=0,t.timer=0,t.analyser&&(t.source?.close?.(),t.analyser=null,t.source=null),t.disp&&t.disp.fill(-1/0);let a=e.querySelector(".nc-eq-spectrum");a instanceof HTMLCanvasElement&&a.getContext("2d")?.clearRect(0,0,a.width,a.height)}function Gf(e){let t=De.get(e)?.spec;if(!t)return;Uf(e),t.io?.disconnect(),t.onVis&&e.ownerDocument.removeEventListener("visibilitychange",t.onVis);let n=De.get(e);n&&(n.spec=null)}function Ei(e,t){let n=De.get(e),a=n?.spec;if(!n||!a)return;if(!e.isConnected){Gf(e);return}if(!a.analyser)return;if(t-a.last<ms-4&&!a.idle){ys(e,!1);return}let r=a.last?Math.min(.25,(t-a.last)/1e3):ms/1e3;a.last=t;let o=e.querySelector(".nc-eq-spectrum");if(!(o instanceof HTMLCanvasElement))return;let{ctx:i,w:l,h:d}=qf(o);if(!i)return;let u=Math.max(16,Math.round(l/2)),c=a.analyser.context?.sampleRate??n.control.sampleRate??48e3;(!a.map||a.map.cols!==u||a.map.w!==l||a.map.sr!==c)&&(a.map={cols:u,w:l,sr:c,...zv(u,l,a.buf.length,c)},a.disp=new Float32Array(u).fill(-1/0)),a.analyser.getFloatFrequencyData(a.buf);let p=-1/0,f=Mv*r,{lo:y,hi:g,tilt:v}=a.map;for(let b=0;b<u;b++){let $=Bv(a.buf,y[b],g[b]);$>p&&(p=$);let k=$+v[b],M=a.disp[b]-f;a.disp[b]=k>M?k:M}p>Sv&&(a.loud=t);let h=t-a.loud>Av;i.clearRect(0,0,l,d),(!h||a.disp.some(b=>b>hn))&&qv(i,l,d,a.disp,n.colours??jf(e)),a.idle=h&&!a.disp.some(b=>b>hn),ys(e,a.idle)}function qv(e,t,n,a,r){let o=a.length,i=new Array(o),l=new Array(o),d=u=>{let c=a[Math.max(0,Math.min(o-1,u))];return Number.isFinite(c)?c:hn};for(let u=0;u<o;u++){let c=d(u)*.36+(d(u-1)+d(u+1))*.22+(d(u-2)+d(u+2))*.1,p=(Math.max(hn,Math.min(wd,Number.isFinite(c)?c:hn))-hn)/(wd-hn);i[u]=u/(o-1)*t,l[u]=n-p*n}e.save(),e.fillStyle=r.spectrum,e.globalAlpha=.13,e.beginPath(),to(e,i,l),e.lineTo(t,n),e.lineTo(0,n),e.closePath(),e.fill(),e.globalAlpha=.32,e.strokeStyle=r.spectrum,e.lineWidth=1,e.beginPath(),to(e,i,l),e.stroke(),e.restore()}var at=new WeakMap,Kf=450,jv=6,Vv=33,Mi=24,Hv="http://www.w3.org/2000/svg";function Uv(e,t){let n=1-e/Math.max(1,t);return Math.round(Math.max(0,Math.min(1,n))*100)/100}function Gv(e,t){for(let n=0;n<t.length;n++)if(e<t[n])return n;return t.length-1}function Kv(e,t,n,a,r){let o=e.slice();if(t===a)return o[a]=r,o;let i=t<a?1:-1;for(let l=t;l!==a+i;l+=i){let d=(l-t)/(a-t);o[l]=Math.round((n+(r-n)*d)*100)/100}return o}function Wv(e,t){let n=e.steps[t],a=(e.shapes??[]).find(o=>o.value===n.shape),r=e.played!==void 0&&t>=e.played?", not playing":"";return`Step ${t+1} of ${e.steps.length}: ${Math.round(n.level*100)}%${a?`, ${a.label}`:""}${r}`}function mn(e,t){let n=document.createElementNS(Hv,e);for(let[a,r]of Object.entries(t))n.setAttribute(a,String(r));return n}function Wf(e){let t=mn("svg",{class:"nc-lsteps-ico",viewBox:"0 0 20 10","aria-hidden":"true",focusable:"false"});return t.append(mn("path",{d:e})),t}function Yv(e,t){let n=document.createElement("div");n.className="nc-lsteps",n.dataset.ncId=e.id,n.dataset.ncLsteps="",n.setAttribute("role","group");let a=document.createElement("div");a.className="nc-lsteps-plot",a.tabIndex=0,a.setAttribute("role","slider"),a.setAttribute("aria-orientation","vertical"),a.setAttribute("aria-valuemin","0"),a.setAttribute("aria-valuemax","100"),a.setAttribute("aria-keyshortcuts","ArrowLeft ArrowRight ArrowUp ArrowDown PageUp PageDown Enter");let r=document.createElement("div");r.className="nc-lsteps-axis",r.setAttribute("aria-hidden","true");let o=document.createElement("div");o.className="nc-lsteps-shapes",o.setAttribute("role","tablist");let i=document.createElement("div");i.className="nc-lsteps-pick",i.setAttribute("role","menu"),i.hidden=!0,n.append(a,r,o,i);let l=document.createElement("i");l.className="nc-token-probe",l.dataset.ncProbe="",n.append(l);let d={control:e,lookup:t,focus:0,drag:null,timer:0,loop:0,last:-2,lastLocked:null,count:-1,shapeKey:"",outside:null};return at.set(n,d),Jv(n,a),Qv(n,i),Yf(n,e),n}function lt(e){let t=at.get(e),n=t?.lookup?.(e);return n?.type==="levelSteps"?n:t?.control}function Xv(e){return[...e.querySelectorAll(".nc-lsteps-step")].map(t=>t.getBoundingClientRect().right)}function Ti(e,t){let n=(e.querySelector(".nc-lsteps-step")??e).getBoundingClientRect(),a=Xv(e);return{i:Gv(t.clientX,a),level:Uv(t.clientY-n.top,n.height)}}function Jv(e,t){let n=at.get(e),a=()=>{n.timer&&(clearTimeout(n.timer),n.timer=0)};t.addEventListener("pointerdown",o=>{let i=lt(e);if(!i||o.button>0||!i.steps.length)return;o.preventDefault(),no(e),t.setPointerCapture?.(o.pointerId);let l=Ti(t,o),d=i.steps.map(u=>u.level);n.drag={id:o.pointerId,x:o.clientX,y:o.clientY,start:d,levels:d,i:l.i,level:l.level,moved:!1,long:!1},n.focus=l.i,Sd(e,l.i,l.level,l.i,l.level,!1),a(),n.timer=setTimeout(()=>{n.timer=0;let u=n.drag;!u||u.moved||(u.long=!0,lt(e)?.onLevels(u.start.slice(),!0),Li(e,u.i))},Kf)}),t.addEventListener("pointermove",o=>{let i=n.drag;if(!i||i.id!==o.pointerId||i.long||!i.moved&&Math.hypot(o.clientX-i.x,o.clientY-i.y)<jv)return;i.moved=!0,a();let l=Ti(t,o);Sd(e,i.i,i.level,l.i,l.level,!1),i.i=l.i,i.level=l.level});let r=o=>{let i=n.drag;!i||i.id!==o.pointerId||(a(),n.drag=null,t.releasePointerCapture?.(o.pointerId),i.long||lt(e)?.onLevels(i.levels.slice(),!0),vs(e,-1))};t.addEventListener("pointerup",r),t.addEventListener("pointercancel",o=>{let i=n.drag;!i||i.id!==o.pointerId||(a(),n.drag=null,i.long||lt(e)?.onLevels(i.start.slice(),!0),vs(e,-1))}),t.addEventListener("contextmenu",o=>{lt(e)?.onShape&&(o.preventDefault(),Li(e,Ti(t,o).i))}),t.addEventListener("keydown",o=>{let i=lt(e);if(!i||!i.steps.length)return;let l=i.steps.length,d=Math.min(n.focus,l-1),u=i.steps[d].level,c=p=>{let f=i.steps.map(y=>y.level);f[d]=Math.round(Math.max(0,Math.min(1,p))*100)/100,i.onLevels(f,!0)};switch(o.key){case"ArrowLeft":n.focus=(d-1+l)%l;break;case"ArrowRight":n.focus=(d+1)%l;break;case"ArrowUp":c(u+(o.shiftKey?.01:.05));break;case"ArrowDown":c(u-(o.shiftKey?.01:.05));break;case"PageUp":c(u+.25);break;case"PageDown":c(u-.25);break;case"Home":c(1);break;case"End":c(0);break;case"Enter":case" ":if(!i.onShape)return;Li(e,d);break;default:return}o.preventDefault(),ws(e)}),t.addEventListener("focus",()=>ws(e)),t.addEventListener("blur",()=>{for(let o of t.querySelectorAll("[data-focus]"))o.removeAttribute("data-focus")})}function Sd(e,t,n,a,r,o){let i=at.get(e).drag;i&&(i.levels=Kv(i.levels,t,n,a,r),vs(e,a,i.levels[a]),lt(e)?.onLevels(i.levels.slice(),o))}function vs(e,t,n){for(let a of e.querySelectorAll(".nc-lsteps-step"))Number(a.dataset.i)===t?(a.dataset.dragging="true",a.dataset.level=`${Math.round(n*100)}%`):a.removeAttribute("data-dragging")}function ws(e){let t=at.get(e),n=e.querySelector(".nc-lsteps-plot"),a=lt(e);if(!n||!a)return;for(let o of n.querySelectorAll(".nc-lsteps-step"))Number(o.dataset.i)===t.focus?o.dataset.focus="true":o.removeAttribute("data-focus");let r=Math.min(t.focus,a.steps.length-1);n.setAttribute("aria-valuenow",String(Math.round((a.steps[r]?.level??0)*100))),n.setAttribute("aria-valuetext",Wv(a,r))}function Qv(e,t){t.addEventListener("keydown",n=>{if(n.key==="Escape"){n.preventDefault(),no(e,!0);return}let a=[...t.querySelectorAll("button")],r=a.indexOf(n.target);(n.key==="ArrowRight"||n.key==="ArrowDown")&&(n.preventDefault(),a[(r+1)%a.length]?.focus()),(n.key==="ArrowLeft"||n.key==="ArrowUp")&&(n.preventDefault(),a[(r-1+a.length)%a.length]?.focus())}),at.get(e).outside=n=>{!t.hidden&&!t.contains(n.target)&&no(e)}}function Li(e,t){let n=lt(e),a=e.querySelector(".nc-lsteps-pick"),r=e.querySelector(".nc-lsteps-plot");if(!n?.onShape||!a||!r)return;let o=at.get(e);o.focus=t,a.textContent="";let i=document.createElement("span");i.className="nc-lsteps-pick-head",i.textContent=`Step ${t+1}`,a.append(i);for(let y of n.shapes??[]){let g=document.createElement("button");g.type="button",g.setAttribute("role","menuitemradio"),g.setAttribute("aria-checked",n.steps[t]?.shape===y.value?"true":"false"),y.icon&&g.append(Wf(y.icon)),g.append(document.createTextNode(y.label)),g.addEventListener("click",()=>{lt(e)?.onShape?.(t,y.value),no(e,!0)}),a.append(g)}a.setAttribute("aria-label",`Shape of step ${t+1}`),a.hidden=!1,e.ownerDocument.addEventListener("pointerdown",o.outside,!0);let l=r.querySelector(`.nc-lsteps-step[data-i="${t}"]`),d=e.getBoundingClientRect(),u=l?.getBoundingClientRect(),c=a.getBoundingClientRect().width,p=u?u.left+u.width/2-d.left:0,f=Math.max(0,Math.min(d.width-c,p-c/2));a.style.setProperty("--nc-lsteps-pick-x",`${Math.round(f)}px`),a.querySelector('[aria-checked="true"]')?.focus?.()??a.querySelector("button")?.focus?.()}function no(e,t=!1){let n=e.querySelector(".nc-lsteps-pick");!n||n.hidden||(e.ownerDocument.removeEventListener("pointerdown",at.get(e).outside,!0),n.hidden=!0,n.textContent="",t&&e.querySelector(".nc-lsteps-plot")?.focus?.())}function Zv(e,t){let n=at.get(e),a=e.querySelector(".nc-lsteps-plot"),r=e.querySelector(".nc-lsteps-axis");if(n.count!==t){n.count=t,a.textContent="",r.textContent="";for(let o=0;o<t;o++){let i=document.createElement("div");i.className="nc-lsteps-step",i.dataset.i=String(o),o%4===0&&o>0&&(i.dataset.beat="true");let l=mn("svg",{viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":"true",focusable:"false"});l.append(mn("rect",{class:"nc-lsteps-level",x:0,y:100,width:100,height:0}),mn("path",{class:"nc-lsteps-env",d:""}),mn("path",{class:"nc-lsteps-top",d:""}),mn("line",{class:"nc-lsteps-floor",x1:0,y1:100,x2:100,y2:100})),i.append(l),a.append(i);let d=document.createElement("span");o%4===0&&(d.textContent=String(o+1)),o%4===0&&o>0&&(d.dataset.beat="true"),r.append(d)}}}function Yf(e,t){let n=at.get(e);if(!n)return;n.control=t;let a=t.steps.length;Zv(e,a),e.setAttribute("aria-label",t.label??"Steps"),t.help?e.setAttribute("data-nc-help",t.help):e.removeAttribute("data-nc-help"),e.dataset.on=t.on===!1?"false":"true";let r=e.querySelector(".nc-lsteps-plot");r.setAttribute("aria-label",t.label??"Steps");let o=Math.max(.5,Math.min(.75,t.swing??.5)),i=r.querySelectorAll(".nc-lsteps-step"),l=e.querySelectorAll(".nc-lsteps-axis > span");t.steps.forEach((y,g)=>{let v=i[g];if(!v)return;let h=String((g%2?1-o:o)*2);v.style.setProperty("--nc-lsteps-grow",h),l[g]?.style.setProperty("--nc-lsteps-grow",h),t.played!==void 0&&g>=t.played?v.dataset.out="true":v.removeAttribute("data-out"),v.dataset.zero=y.level<=0?"true":"false";let b=Math.max(0,Math.min(1,y.level)),$=v.querySelector(".nc-lsteps-level");$.setAttribute("y",String(100-b*100)),$.setAttribute("height",String(b*100));let k=t.curve?t.curve(g,Mi):null,M="M0 100",x="";for(let m=0;m<=Mi;m++){let w=k?Math.max(0,Math.min(1,k[m]??b)):b,A=m/Mi*100,T=100-w*100;M+=` L${A.toFixed(2)} ${T.toFixed(2)}`,x+=`${m?" L":"M"}${A.toFixed(2)} ${T.toFixed(2)}`}v.querySelector(".nc-lsteps-env").setAttribute("d",`${M} L100 100 Z`),v.querySelector(".nc-lsteps-top").setAttribute("d",x)});let d=e.querySelector(".nc-lsteps-shapes"),u=(t.shapes??[]).map(y=>`${y.value}:${y.label}`).join();if(u!==n.shapeKey){n.shapeKey=u,d.textContent="";for(let y of t.shapes??[]){let g=document.createElement("button");g.type="button",g.className="nc-lsteps-shape",g.setAttribute("role","tab"),g.dataset.shape=String(y.value),y.icon&&g.append(Wf(y.icon)),g.append(document.createTextNode(y.label)),g.addEventListener("click",()=>lt(e)?.onShapeAll?.(y.value)),d.append(g)}}d.hidden=!(t.shapes?.length&&t.onShapeAll),d.setAttribute("aria-label",t.shapesLabel??"Shape of every step");let c=t.played??a,p=t.steps[0]?.shape,f=t.steps.slice(0,c).every(y=>y.shape===p);for(let y of d.querySelectorAll(".nc-lsteps-shape")){let g=f&&y.dataset.shape===String(p);y.setAttribute("aria-selected",g?"true":"false"),y.tabIndex=g||!f&&y===d.firstElementChild?0:-1}n.focus>=a&&(n.focus=0),ws(e),n.last=-2,ew(e)}function ew(e){let t=at.get(e),n=e.ownerDocument?.defaultView;if(!t||t.loop||!t.control.playhead||!n?.requestAnimationFrame){t&&!t.control.playhead&&Ci(e,null);return}let a=0,r=o=>{if(t.loop=0,!e.isConnected||!t.control.playhead){Ci(e,null);return}o-a>=Vv&&(a=o,Ci(e,t.control.playhead())),t.loop=n.requestAnimationFrame(r)};t.loop=n.requestAnimationFrame(r)}function Ci(e,t){let n=at.get(e),a=t&&Number.isInteger(t.step)?t.step:-1,r=!!t?.locked;if(!(n.last===a&&n.lastLocked===r)){n.last=a,n.lastLocked=r;for(let o of e.querySelectorAll(".nc-lsteps-step"))Number(o.dataset.i)===a?(o.dataset.playhead="true",o.dataset.locked=r?"true":"false"):(o.removeAttribute("data-playhead"),o.removeAttribute("data-locked"));e.dataset.free=t&&!r?"true":"false"}}var tw=.8912509381337456,ks=32,nw=250,aw=1200,rw=.2,Xf=1.5;function ow(e){let t=Number(e);if(!(t>0))return 0;let n=(20*Math.log10(t)- -48)/48;return n<=0?0:n>=1?1:n}function iw(e=globalThis.document){let t=e.createElement("span");t.className="nc-fx-level",t.setAttribute("aria-hidden","true"),t.dataset.ncRows="2";for(let n of["in","out"]){let a=e.createElement("span");a.className="nc-fx-level-bar",a.dataset.ncLevel=n;let r=e.createElement("span");r.className="nc-fx-level-fill",a.append(r),t.append(a)}return t}var ao=new WeakMap,Ad=new WeakMap;function Ed(e,t,n){let a=e.ownerDocument?.defaultView;if(typeof a?.getComputedStyle!="function")return n;let r=String(a.getComputedStyle(e).getPropertyValue(`--nc-ui-${t}`)??"").trim(),o=Number.parseFloat(r);return Number.isFinite(o)?r.endsWith("ms")?o/1e3:o:n}function sw(e){let t=Ad.get(e);if(t)return t;let n=e.defaultView;t={doc:e,recs:new Set,io:null,raf:0,timer:0,last:0,loud:0,idle:!1,frames:0};let a=n?.IntersectionObserver;return a&&(t.io=new a(r=>{for(let o of r){let i=ao.get(o.target);i&&(i.seen.set(o.target,o.isIntersecting),Ta(i))}Dn(t)})),e.addEventListener("visibilitychange",()=>{for(let r of t.recs)Ta(r);Dn(t)}),Ad.set(e,t),t}var Jf=e=>e.els.some(t=>t.isConnected);function lw(e){if(!e.loop.io)return Jf(e);for(let t of e.els)if(e.seen.get(t)===!0&&t.isConnected)return!0;return!1}function Ta(e){let t=!e.dead&&!!e.source&&lw(e)&&e.loop.doc.visibilityState!=="hidden";if(t&&!e.open){let n=typeof e.source.open=="function"?e.source.open():!0;e.open=n!==!1,e.open&&(e.loop.loud=Cl(e.loop))}else!t&&e.open&&(e.open=!1,e.source?.close?.(),Ss(e))}function Cl(e){return e.doc.defaultView?.performance?.now()??Date.now()}function Dn(e){let t=!1;for(let n of e.recs)n.open&&(t=!0);if(!t){Qf(e);return}e.idle&&e.timer&&(e.doc.defaultView?.clearTimeout(e.timer),e.timer=0,e.idle=!1,e.loud=Cl(e)),!e.raf&&!e.timer&&xs(e,!1)}function xs(e,t){let n=e.doc.defaultView;if(!n)return;let a=()=>Md(e,Cl(e));t?e.timer=n.setTimeout(()=>(e.timer=0,a()),nw):typeof n.requestAnimationFrame=="function"?e.raf=n.requestAnimationFrame(r=>(e.raf=0,Md(e,r))):e.timer=n.setTimeout(()=>(e.timer=0,a()),ks)}function Qf(e){let t=e.doc.defaultView;e.raf&&t?.cancelAnimationFrame?.(e.raf),e.timer&&t?.clearTimeout(e.timer),e.raf=0,e.timer=0,e.idle=!1,e.last=0}function Md(e,t){if(t-e.last<ks-4&&!e.idle&&e.last){xs(e,!1);return}let n=e.last?Math.min(.25,(t-e.last)/1e3):ks/1e3;e.last=t,e.frames++;let a=!1,r=!1;for(let o of e.recs){if(!Jf(o)){(o.placed||e.frames-o.born>90)&&Zf(o);continue}o.placed=!0,o.open&&(r=!0,cw(o,n,t)&&(e.loud=t),(o.disp[0]>0||o.disp[1]>0)&&(a=!0))}if(!r){Qf(e);return}e.idle=t-e.loud>aw&&!a,xs(e,e.idle)}function cw(e,t,n){if(e.fall<0){let f=e.els[0];e.fall=Ed(f,"motion-meter-fall",rw),e.hold=Ed(f,"motion-meter-hold",Xf)}let a=null;try{a=e.source.read()}catch{a=null}let r=typeof a=="number",o=r?a:Number(a?.in)||0,i=!r&&a!==null&&typeof a=="object"&&typeof a.out=="number",l=i&&Number(a.out)||0,d=i?"2":"1";if(e.rows!==d){e.rows=d;for(let f of e.els)f.dataset.ncRows=d}let u=e.fall>0?Math.exp(-t/e.fall):0,c=[o,l],p=!1;for(let f=0;f<2;f++){let y=ow(c[f]);y>0&&(p=!0),e.disp[f]=y>=e.disp[f]?y:y+(e.disp[f]-y)*u,e.disp[f]<.001&&(e.disp[f]=0),c[f]>=tw&&(e.clipAt[f]=n);let g=e.clipAt[f]>0&&n-e.clipAt[f]<e.hold*1e3;$s(e,f,e.disp[f],g)}return p}function $s(e,t,n,a){let r=Math.round(n*1e3)/1e3,o=a?"true":"false";if(!(e.shown[t]===r&&e.clipShown[t]===o)){e.shown[t]=r,e.clipShown[t]=o;for(let i of e.els){let l=i.children[t]?.firstElementChild;l&&(l.style.transform=`scaleY(${r})`,l.dataset.clip=o)}}}function Ss(e){e.disp[0]=0,e.disp[1]=0,e.clipAt[0]=0,e.clipAt[1]=0,$s(e,0,0,!1),$s(e,1,0,!1)}function Zf(e){e.open&&(e.open=!1,e.source?.close?.()),e.dead=!0,e.loop.recs.delete(e);for(let t of e.els)e.loop.io?.unobserve(t),ao.get(t)===e&&ao.delete(t)}function dw(e,t){let n=(Array.isArray(e)?e:[e]).filter(Boolean),a=n[0]?.ownerDocument??globalThis.document,r=sw(a),o={els:n,source:t??null,loop:r,open:!1,dead:!1,seen:new Map,born:r.frames,placed:!1,disp:[0,0],shown:[-1,-1],clipShown:["",""],clipAt:[0,0],fall:-1,hold:Xf,rows:""};for(let i of n)ao.set(i,o),r.io?.observe(i);if(r.recs.add(o),Ss(o),!r.io){let i=a.defaultView,l=()=>{Ta(o),Dn(r)};typeof i?.requestAnimationFrame=="function"?i.requestAnimationFrame(l):setTimeout(l,0)}return{set(i){let l=i??null;if(!o.dead){if(l===o.source){Ta(o),Dn(r);return}o.open&&(o.open=!1,o.source?.close?.(),Ss(o)),o.source=l,Ta(o),Dn(r)}},destroy(){o.dead||Zf(o),Dn(r)}}}var uw=[-48,-24,-12,0],As="−",Td=e=>e>0?20*Math.log10(e):-1/0;function Ha(e){return e>-48?e>=0?1:(e- -48)/48:0}function eh(e){return e>0?e>=24?1:e/24:0}function Es(e,t=!1){if(t)return`${e>.05?As:""}${Math.abs(e).toFixed(1)} dB`;if(!(e>-48))return"—";let n=Math.round(e*10)/10;return`${n<0?As:n>0?"+":""}${Math.abs(n).toFixed(1)}`}function ot(e,t,n){let a=e.createElement("span");return a.className=t,n!==void 0&&(a.textContent=n),a}function pw(e=globalThis.document){hw(e);let t=e.createElement("div");t.className="nc-comp-gauge",t.setAttribute("aria-hidden","true");for(let[a,r]of[["in","In"],["gr","GR"],["out","Out"]]){t.append(ot(e,"nc-comp-gauge-label",r));let o=ot(e,"nc-comp-gauge-bar");o.dataset.ncGauge=a,o.append(ot(e,"nc-comp-gauge-fill"),ot(e,"nc-comp-gauge-peak")),a!=="gr"&&o.append(ot(e,"nc-comp-gauge-hot")),a==="in"&&o.append(ot(e,"nc-comp-gauge-th")),t.append(o,ot(e,"nc-comp-gauge-val",a==="gr"?Es(0,!0):Es(-1/0)))}let n=ot(e,"nc-comp-gauge-ticks");for(let a of uw){let r=ot(e,"",a===0?"0":`${As}${-a}`);r.style.left=`${Ha(a)*100}%`,n.append(r)}return t.append(ot(e,""),n,ot(e,"")),t}var fw=`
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
`;function hw(e){if(!e?.head||e.head.querySelector("style[data-nc-comp-gauge]"))return;let t=e.createElement("style");t.dataset.ncCompGauge="",t.textContent=fw,e.head.append(t)}var ro=new WeakMap,Ld=new WeakMap;function Cd(e,t,n){let a=e.ownerDocument?.defaultView;if(typeof a?.getComputedStyle!="function")return n;let r=String(a.getComputedStyle(e).getPropertyValue(`--nc-ui-${t}`)??"").trim(),o=Number.parseFloat(r);return Number.isFinite(o)?r.endsWith("ms")?o/1e3:o:n}var oo=e=>e.doc.defaultView?.performance?.now()??Date.now();function mw(e){let t=Ld.get(e);if(t)return t;let n=e.defaultView;t={doc:e,recs:new Set,io:null,raf:0,timer:0,last:0,loud:0,idle:!1};let a=n?.IntersectionObserver;return a&&(t.io=new a(r=>{for(let o of r){let i=ro.get(o.target);i&&(i.seen=o.isIntersecting,io(i))}so(t)})),e.addEventListener("visibilitychange",()=>{for(let r of t.recs)io(r);so(t)}),Ld.set(e,t),t}function io(e){let t=e.loop.io?e.seen&&e.el.isConnected:e.el.isConnected,n=!e.dead&&!!e.source&&t&&e.loop.doc.visibilityState!=="hidden";if(n&&!e.open){let a=typeof e.source.open=="function"?e.source.open():!0;e.open=a!==!1,e.open&&(e.loop.loud=oo(e.loop))}else!n&&e.open&&(e.open=!1,e.source?.close?.(),Ts(e))}function so(e){let t=!1;for(let n of e.recs)n.open&&(t=!0);if(!t)return th(e);e.idle&&e.timer&&(e.doc.defaultView?.clearTimeout(e.timer),e.timer=0,e.idle=!1,e.loud=oo(e)),!e.raf&&!e.timer&&Ms(e,!1)}function Ms(e,t){let n=e.doc.defaultView;n&&(t?e.timer=n.setTimeout(()=>(e.timer=0,Ii(e,oo(e))),250):typeof n.requestAnimationFrame=="function"?e.raf=n.requestAnimationFrame(a=>(e.raf=0,Ii(e,a))):e.timer=n.setTimeout(()=>(e.timer=0,Ii(e,oo(e))),32))}function th(e){let t=e.doc.defaultView;e.raf&&t?.cancelAnimationFrame?.(e.raf),e.timer&&t?.clearTimeout(e.timer),e.raf=0,e.timer=0,e.idle=!1,e.last=0}function Ii(e,t){if(e.last&&!e.idle&&t-e.last<28)return Ms(e,!1);let n=e.last?Math.min(.25,(t-e.last)/1e3):32/1e3;e.last=t;let a=!1,r=!1;for(let o of e.recs){if(!o.el.isConnected){o.placed&&nh(o);continue}o.placed=!0,o.open&&(a=!0,gw(o,n,t)&&(e.loud=t),o.disp.some(i=>i>0)&&(r=!0))}if(!a)return th(e);e.idle=t-e.loud>1200&&!r,Ms(e,e.idle)}function gw(e,t,n){e.fall<0&&(e.fall=Cd(e.el,"motion-meter-fall",.2),e.hold=Cd(e.el,"motion-meter-hold",1.5));let a=null;try{a=e.source.read()}catch{a=null}let r=e.on();!r&&e.wasOn&&(e.disp[1]=e.disp[2]=0,e.peakDb[1]=0,e.peakDb[2]=-1/0),e.wasOn=r;let o=Td(Number(a?.in)||0),i=r?Td(Number(a?.out)||0):-1/0,l=r?Math.max(0,Number(a?.gr)||0):0,d=[Ha(o),eh(l),Ha(i)],u=[o,l,i],c=e.fall>0?Math.exp(-t/e.fall):0;for(let p=0;p<3;p++){let f=d[p];e.disp[p]=f>=e.disp[p]?f:f+(e.disp[p]-f)*c,e.disp[p]<.001&&(e.disp[p]=0);let y=u[p]>=e.peakDb[p];(y||n-e.peakAt[p]>e.hold*1e3)&&(y?(e.peakDb[p]=u[p],e.peakAt[p]=n):e.peakDb[p]=Math.max(p===1?l:u[p],e.peakDb[p]-t*20))}return Il(e,r),o>-48||l>0}function Il(e,t){let n=e.el.querySelectorAll(":scope > .nc-comp-gauge-bar"),a=e.el.querySelectorAll(":scope > .nc-comp-gauge-val"),r=t?"false":"true";e.el.dataset.ncOff!==r&&(e.el.dataset.ncOff=r);for(let d=0;d<3;d++){let u=n[d];if(!u)continue;let c=d===1,p=Math.round(e.disp[d]*1e3)/1e3,f=c?eh(e.peakDb[d]):Ha(e.peakDb[d]),y=!c&&e.peakDb[d]>=-1?"true":"false",g=`${p}|${Math.round(f*1e3)}|${y}`;if(e.shown[d]!==g){e.shown[d]=g;let h=u.children[0],b=u.children[1];h.style.transform=`scaleX(${p})`,b.style.left=c?`${(1-f)*100}%`:`${f*100}%`,b.hidden=f<=0,u.dataset.hot=y}let v=Es(e.peakDb[d],c);a[d]&&a[d].textContent!==v&&(a[d].textContent=v)}let o=e.el.querySelector(".nc-comp-gauge-th"),i=e.threshold(),l=typeof i=="number"&&Number.isFinite(i)?`${Ha(i)*100}%`:"";o&&o.style.left!==l&&(o.style.left=l,o.hidden=!l)}function Ts(e){e.disp=[0,0,0],e.peakDb=[-1/0,0,-1/0],e.peakAt=[0,0,0],e.shown=["","",""],Il(e,e.on())}function nh(e){e.open&&(e.open=!1,e.source?.close?.()),e.dead=!0,e.loop.recs.delete(e),e.loop.io?.unobserve(e.el),ro.get(e.el)===e&&ro.delete(e.el)}function bw(e,t){let n=e.ownerDocument??globalThis.document,a=mw(n),r={el:e,loop:a,open:!1,dead:!1,seen:!1,placed:!1,source:t?.source??null,threshold:t?.threshold??(()=>null),on:t?.on??(()=>!0),wasOn:!0,disp:[0,0,0],peakDb:[-1/0,0,-1/0],peakAt:[0,0,0],shown:["","",""],fall:-1,hold:1.5};if(ro.set(e,r),a.recs.add(r),a.io?.observe(e),Ts(r),!a.io){let o=n.defaultView,i=()=>{io(r),so(a)};typeof o?.requestAnimationFrame=="function"?o.requestAnimationFrame(i):setTimeout(i,0)}return{set(o){if(r.dead)return;r.threshold=o?.threshold??r.threshold,r.on=o?.on??r.on;let i=o?.source??null;i!==r.source&&(r.open&&(r.open=!1,r.source?.close?.()),r.source=i,Ts(r)),Il(r,r.on()),io(r),so(a)},destroy(){nh(r)}}}var ah={slop:8,longPressMs:500,pitchPx:16},yw=class{constructor(e,t,n=ah){this.hit=e,this.emit=t,this.config=n,this.phase="idle",this.pointer=-1,this.pad=-1,this.x0=0,this.y0=0,this.t0=0,this.degrees=0,this.lastPad=-1}get state(){return this.phase}down(e,t,n,a){if(this.phase!=="idle")return!1;let r=this.hit(t,n);return r<0?!1:(this.phase="pending",this.pointer=e,this.pad=r,this.x0=t,this.y0=n,this.t0=a,this.degrees=0,!0)}tick(e){this.phase==="pending"&&e-this.t0>=this.config.longPressMs&&(this.phase="long",this.emit({kind:"long",pad:this.pad}))}move(e,t,n,a){if(e!==this.pointer)return;let r=t-this.x0,o=n-this.y0;if(this.phase==="pending"){if(this.tick(a),this.phase!=="pending"||Math.hypot(r,o)<this.config.slop)return;Math.abs(o)>=Math.abs(r)?this.phase="pitch":(this.phase="paint",this.lastPad=this.pad,this.emit({kind:"paint",pad:this.pad,phase:"start"}))}if(this.phase==="pitch"){let i=Math.trunc(-o/this.config.pitchPx);i!==this.degrees&&(this.degrees=i,this.emit({kind:"pitch",pad:this.pad,degrees:i,phase:"move"}))}else if(this.phase==="paint"){let i=this.hit(t,n);i>=0&&i!==this.lastPad&&(this.lastPad=i,this.emit({kind:"paint",pad:i,phase:"enter"}))}}up(e,t,n,a){e===this.pointer&&(this.phase==="pending"&&this.move(e,t,n,a),this.phase==="pending"?this.emit({kind:"tap",pad:this.pad}):this.phase==="pitch"?this.emit({kind:"pitch",pad:this.pad,degrees:this.degrees,phase:"commit"}):this.phase==="paint"&&this.emit({kind:"paint-end"}),this.reset())}cancel(e){e===this.pointer&&(this.phase==="pitch"?this.emit({kind:"pitch",pad:this.pad,degrees:0,phase:"cancel"}):this.phase==="paint"&&this.emit({kind:"paint-end"}),this.reset())}reset(){this.phase="idle",this.pointer=-1,this.pad=-1,this.lastPad=-1,this.degrees=0}};function vw(e,t,n,a=ah){let r=!1,o=0,i=(u,c)=>{let p=e.ownerDocument.elementFromPoint?.(u,c),f=[...e.querySelectorAll(t)],y=p?f.findIndex(h=>h===p||h.contains(p)):-1;if(y>=0)return y;let g=-1,v=Number.POSITIVE_INFINITY;return f.forEach((h,b)=>{if(h.hidden)return;let $=h.getBoundingClientRect();if(c<$.top||c>$.bottom)return;let k=Math.abs(u-($.left+$.width/2));k<v&&k<=$.width&&(g=b,v=k)}),g},l=new yw(i,u=>{(u.kind==="paint"||u.kind==="long")&&(r=!0),n(u)},a),d=()=>{o&&clearTimeout(o),o=0};return e.addEventListener("pointerdown",u=>{u.button>0||(r=!1,l.down(u.pointerId,u.clientX,u.clientY,u.timeStamp)&&(d(),o=setTimeout(()=>l.tick(performance.now()),a.longPressMs)))}),e.addEventListener("pointermove",u=>{l.state!=="idle"&&(l.move(u.pointerId,u.clientX,u.clientY,u.timeStamp),l.state!=="pending"&&d())}),e.addEventListener("pointerup",u=>{d(),l.up(u.pointerId,u.clientX,u.clientY,u.timeStamp)}),e.addEventListener("pointercancel",u=>{d(),l.cancel(u.pointerId)}),e.addEventListener("click",u=>{r&&(r=!1,u.stopPropagation(),u.preventDefault())},!0),e.addEventListener("contextmenu",u=>u.preventDefault()),l}var rh="netcomposer.groups.v1";function Nl(){try{return globalThis.localStorage??null}catch{return null}}function oh(e=Nl(),t=rh){try{let n=JSON.parse(e?.getItem(t)??"{}"),a=new Map;if(n&&typeof n=="object"&&!Array.isArray(n))for(let[r,o]of Object.entries(n))typeof o=="boolean"&&a.set(r,o);return a}catch{return new Map}}function ww(e,t,n,a=rh){let r=oh(e,a);r.set(t,n);try{e?.setItem(a,JSON.stringify(Object.fromEntries(r)))}catch{}}function kw(e,t=Nl()){return oh(t).get(e.id)??e.open===!0}function xw(e,t,n){let a=document.createElement("div");a.className="nc-group",a.dataset.ncId=e.id;let r=document.createElement("button");r.type="button",r.className="nc-group-toggle",r.id=`${e.id}-group-toggle`;let o=document.createElement("span");o.className="nc-group-title";let i=document.createElement("span");i.className="nc-group-summary";let l=document.createElement("span");l.className="nc-group-mark",l.setAttribute("aria-hidden","true"),r.append(o,i,l);let d=document.createElement("div");d.className="nc-group-body",d.id=`${e.id}-group-body`,d.setAttribute("role","group"),d.setAttribute("aria-labelledby",r.id),r.setAttribute("aria-controls",d.id);for(let u of e.controls)d.append(n(u,t));return r.addEventListener("click",()=>{let u=a.dataset.ncOpen!=="true";ww(Nl(),e.id,u),Ls(a,u);let c=t(a);c?.type==="group"&&c.onToggle?.(u)}),a.append(r,d),ih(a,e),Ls(a,kw(e)),sh(a,e),a}function Ls(e,t){e.dataset.ncOpen=t?"true":"false";let n=e.querySelector(":scope > .nc-group-toggle"),a=e.querySelector(":scope > .nc-group-body");n?.setAttribute("aria-expanded",t?"true":"false");let r=n?.querySelector(".nc-group-mark");r&&(r.textContent=t?"−":"+"),a instanceof HTMLElement&&(a.hidden=!t&&e.dataset.ncCollapse!=="phone")}function ih(e,t){let n=t.collapse==="phone"?"phone":void 0;return e.dataset.ncCollapse===n?!1:(n?e.dataset.ncCollapse=n:delete e.dataset.ncCollapse,!0)}function sh(e,t){ih(e,t)&&Ls(e,e.dataset.ncOpen==="true");let n=e.querySelector(":scope > .nc-group-toggle > .nc-group-title");n&&n.textContent!==t.title&&(n.textContent=t.title);let a=e.querySelector(":scope > .nc-group-toggle > .nc-group-summary"),r=t.summary??"";a&&a.textContent!==r&&(a.textContent=r)}var gr="application/x-nc-pad",Id="http://www.w3.org/2000/svg";function $w(e){let t=Math.floor((e?.length??0)/2);if(!t)return"";let n=Math.min(48,t),a=[],r=[];for(let o=0;o<n;o++){let i=Math.floor(o*t/n),l=Math.max(i+1,Math.floor((o+1)*t/n)),d=0,u=0;for(let p=i;p<l;p++)d=Math.min(d,e[2*p]??0),u=Math.max(u,e[2*p+1]??0);let c=n===1?50:o/(n-1)*100;a.push(`${c.toFixed(1)} ${(10-Math.min(1,u)*10).toFixed(2)}`),r.push(`${c.toFixed(1)} ${(10-Math.max(-1,d)*10).toFixed(2)}`)}return`M${a.join("L")}L${r.reverse().join("L")}Z`}function Sw(e,t){let n=document.createElement("div");n.className="nc-padgrid",n.dataset.ncId=e.id,n.dataset.ncRow="",n.setAttribute("role","group"),n.setAttribute("aria-label",e.label??"Pads");let a=document.createElement("div");return a.className="nc-padgrid-pads",a.dataset.ncColumns=String(e.columns??2),e.pads.forEach((r,o)=>a.append(Aw(n,o,t))),n.append(a),n.addEventListener("keydown",r=>{r.key==="Escape"&&Dr(n)}),ch(n,e),n}function Aw(e,t,n){let a=document.createElement("button");a.type="button",a.className="nc-padgrid-pad",a.dataset.ncPad=String(t);let r=document.createElement("span");r.className="nc-padgrid-pad-bar",r.setAttribute("aria-hidden","true");let o=document.createElement("span");o.className="nc-padgrid-pad-name";let i=document.createElement("span");i.className="nc-padgrid-pad-hint";let l=document.createElement("span");l.className="nc-padgrid-pad-badge";let d=document.createElementNS(Id,"svg");d.setAttribute("class","nc-padgrid-pad-wave"),d.setAttribute("viewBox","0 0 100 20"),d.setAttribute("preserveAspectRatio","none"),d.setAttribute("aria-hidden","true");let u=document.createElementNS(Id,"path");return d.append(u),a.append(r,o,i,l,d),Mw(e,a,t,n),o.addEventListener("dblclick",()=>{let c=n(e);c?.type==="padGrid"&&c.onRename&&a.dataset.empty!=="true"&&lh(e,a,t,n)}),a.addEventListener("dragstart",c=>{if(a.dataset.empty==="true"||!c.dataTransfer){c.preventDefault();return}c.dataTransfer.setData(gr,String(t)),c.dataTransfer.effectAllowed="copyMove",a.dataset.dragging="true"}),a.addEventListener("dragend",()=>delete a.dataset.dragging),a.addEventListener("dragover",c=>{let p=c.dataTransfer?.types??[];!p.includes("Files")&&!p.includes(gr)||(c.preventDefault(),c.stopPropagation(),c.dataTransfer&&(c.dataTransfer.dropEffect=p.includes(gr)&&!c.altKey?"move":"copy"),a.dataset.drop="true")}),a.addEventListener("dragleave",()=>delete a.dataset.drop),a.addEventListener("drop",c=>{delete a.dataset.drop;let p=n(e);if(p?.type!=="padGrid")return;let f=c.dataTransfer?.getData(gr);if(f!==void 0&&f!==""){c.preventDefault(),c.stopPropagation();let g=Number(f);g!==t&&p.onMove?.(g,t,c.altKey);return}let y=c.dataTransfer?.files?.[0];y&&(c.preventDefault(),c.stopPropagation(),p.onFile?.(t,y))}),a}function Ew(e,t,n){let a=n(e);a?.type==="padGrid"&&a.onPress(t)}function Mw(e,t,n,a){let r=0,o=!1,i=0,l=0,d=()=>{window.clearTimeout(r),r=0};t.addEventListener("pointerdown",u=>{if(u.button!==0)return;o=!1,i=u.clientX,l=u.clientY,d();let c=a(e);c?.type==="padGrid"&&(c.onDown?.(n),!(c.onDown&&u.pointerType==="mouse")&&(r=window.setTimeout(()=>{r=0,o=Nd(e,t,n,a)},450)))}),t.addEventListener("pointermove",u=>{r&&Math.hypot(u.clientX-i,u.clientY-l)>8&&d()});for(let u of["pointerup","pointercancel","pointerleave"])t.addEventListener(u,d);t.addEventListener("contextmenu",u=>{u.preventDefault(),d(),o=Nd(e,t,n,a)}),t.addEventListener("click",()=>{if(o){o=!1;return}Ew(e,n,a)})}function Nd(e,t,n,a){let r=a(e);if(r?.type!=="padGrid"||!r.menu)return!1;let o=r.menu(n);if(!o.length)return!1;Dr(e);let i=document.createElement("div");i.className="nc-slot-scrim",i.setAttribute("aria-hidden","true"),i.addEventListener("pointerdown",c=>{c.preventDefault(),c.stopPropagation(),Dr(e)}),i.addEventListener("click",c=>c.stopPropagation());let l=document.createElement("div");l.className="nc-slot-menu nc-padgrid-pad-menu",l.setAttribute("role","menu"),l.setAttribute("aria-label",t.getAttribute("aria-label")??"Pad");for(let c of o){let p=document.createElement("button");p.type="button",p.className="nc-menu-btn",p.setAttribute("role","menuitem"),p.dataset.ncMenuItem=c.id,p.textContent=c.label,p.addEventListener("click",()=>{Dr(e);let f=a(e);f?.type==="padGrid"&&(c.id==="rename"&&f.onRename?lh(e,t,n,a):f.onMenu?.(n,c.id))}),l.append(p)}e.append(i,l);let d=e.getBoundingClientRect(),u=t.getBoundingClientRect();return l.style.left=`${u.left-d.left}px`,l.style.top=`${u.bottom-d.top}px`,l.querySelector("button")?.focus(),!0}function lh(e,t,n,a){e.querySelector(":scope > .nc-padgrid-rename")?.remove();let r=a(e);if(r?.type!=="padGrid")return;let o=document.createElement("input");o.type="text",o.className="nc-padgrid-rename",o.maxLength=r.nameMax??24,o.value=r.pads[n]?.label??"",o.setAttribute("aria-label",`Name of pad ${n+1}`);let i=e.getBoundingClientRect(),l=t.getBoundingClientRect();o.style.left=`${l.left-i.left}px`,o.style.top=`${l.top-i.top}px`,o.style.width=`${l.width}px`;let d=!1,u=c=>{if(d)return;d=!0;let p=o.value.trim();o.remove(),t.focus();let f=a(e);c&&p&&f?.type==="padGrid"&&f.onRename?.(n,p)};o.addEventListener("keydown",c=>{c.stopPropagation(),c.key==="Enter"?u(!0):c.key==="Escape"&&u(!1)}),o.addEventListener("blur",()=>u(!0));for(let c of["pointerdown","click","dblclick"])o.addEventListener(c,p=>p.stopPropagation());e.append(o),o.focus(),o.select()}function Dr(e){for(let t of e.querySelectorAll(":scope > .nc-slot-scrim, :scope > .nc-padgrid-pad-menu"))t.remove()}function ch(e,t){let n=e.querySelectorAll(".nc-padgrid-pad");t.pads.forEach((a,r)=>{let o=n[r];if(!(o instanceof HTMLButtonElement))return;let i=o.querySelector(".nc-padgrid-pad-name"),l=o.querySelector(".nc-padgrid-pad-hint"),d=o.querySelector(".nc-padgrid-pad-wave path"),u=o.querySelector(".nc-padgrid-pad-badge");u&&(u.textContent=a.empty?"":a.badge??""),o.draggable=!a.empty,a.empty?(o.dataset.empty="true",i&&(i.textContent=t.emptyLabel??"Load"),l&&(l.textContent=t.emptyHint??"tap or drop"),d?.setAttribute("d","")):(delete o.dataset.empty,i&&(i.textContent=a.label),l&&(l.textContent=a.hint??""),d?.setAttribute("d",$w(a.peaks))),!a.empty&&a.hint?o.dataset.hint="true":delete o.dataset.hint,a.lane?o.dataset.ncLane=String(a.lane):delete o.dataset.ncLane;let c=t.selected===r;c?o.dataset.selected="true":delete o.dataset.selected,o.setAttribute("aria-pressed",c?"true":"false"),a.playing?o.dataset.playing="true":delete o.dataset.playing,o.setAttribute("aria-label",a.empty?`Pad ${r+1}, empty: load a sample`:`Pad ${r+1}, ${a.label}${a.hint?`, ${a.hint}`:""}${a.badgeLabel?`, ${a.badgeLabel}`:""}${c?", selected":""}`)})}function He(){let e=document.createElement("i");return e.className="nc-token-probe",e.dataset.ncProbe="",e}function Go(e,t){let n=document.createElement("div");n.className="nc-field",n.dataset.ncRow="",n.dataset.ncId=e;let a=document.createElement("label");a.className="nc-label",a.htmlFor=e,a.textContent=t;let r=document.createElement("span");return r.className="nc-readout",r.dataset.ncReadout="",n.append(a,r),n}function Fd(e,t){let n=e.querySelector("[data-nc-probe]");e.textContent=t,n&&e.append(n)}function Ua(e){if(!Number.isFinite(e))return"";let t=Math.round(e*100)/100;return String(t)}var Tw=450,Pd=8;function bt(){let e=document.createElement("span");return e.className="nc-hit",e.setAttribute("aria-hidden","true"),e}function Lw(e){let t=Z0(e,"target-min");return t>0?t:44}function Cw(e){if(!(e instanceof HTMLElement))return;let t=[...e.querySelectorAll(".nc-hit")],n=Lw(e),a=n/2,r=t.map(o=>o.parentElement?.getBoundingClientRect()??null);for(let o=0;o<t.length;o++){let i=t[o],l=r[o];if(!(i instanceof HTMLElement)||!l||l.width===0||l.height===0)continue;if(l.width>=n&&l.height>=n){i.style.display="none";continue}let d=l.left+l.width/2,u=l.top+l.height/2,c=d-a,p=d+a,f=u-a,y=u+a;for(let g=0;g<t.length;g++){if(o===g)continue;let v=r[g];if(!v||v.width===0)continue;let h=v.left+v.width/2,b=v.top+v.height/2;Math.abs(b-u)<a*2&&(h>d?p=Math.min(p,(d+h)/2):h<d&&(c=Math.max(c,(d+h)/2))),Math.abs(h-d)<a*2&&(b>u?y=Math.min(y,(u+b)/2):b<u&&(f=Math.max(f,(u+b)/2)))}c=Math.min(c,l.left),p=Math.max(p,l.right),f=Math.min(f,l.top),y=Math.max(y,l.bottom),i.style.left=`${c-l.left}px`,i.style.top=`${f-l.top}px`,i.style.width=`${Math.max(0,p-c)}px`,i.style.height=`${Math.max(0,y-f)}px`,i.style.transform="none"}}function dh(){return'<svg viewBox="0 0 14 14" aria-hidden="true"><path fill="currentColor" d="M7 0 8.1 5.9 14 7 8.1 8.1 7 14 5.9 8.1 0 7 5.9 5.9Z"/></svg>'}function Dd(){return'<svg viewBox="0 0 14 14" aria-hidden="true"><rect x="1" y="1" width="12" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="4.5" cy="4.5" r="1.1" fill="currentColor"/><circle cx="9.5" cy="4.5" r="1.1" fill="currentColor"/><circle cx="7" cy="7" r="1.1" fill="currentColor"/><circle cx="4.5" cy="9.5" r="1.1" fill="currentColor"/><circle cx="9.5" cy="9.5" r="1.1" fill="currentColor"/></svg>'}function vn(e,t){switch(e.type){case"slider":return Iw(e,t);case"select":return Fw(e,t);case"toggle":return Pw(e,t);case"button":return Dw(e,t);case"readout":return Rw(e);case"label":return _w(e);case"note":return Rd(e);case"knob":return Vw(e,t);case"choice":return Hw(e,t);case"slotRow":return Uw(e,t);case"stepGrid":return Yw(e,t);case"canvas":return Zw(e);case"fx":return l1(e,t);case"eqGraph":return Nv(e,t);case"levelSteps":return Yv(e,t);case"group":return xw(e,t,vn);case"strip":return e1(e,t);case"stripAdd":return r1(e,t);case"padGrid":return Sw(e,t);case"moves":return zw(e,t);default:return Rd({id:"unknown",text:""})}}function ct(e,t){if(!(!(e instanceof Element)||e.dataset.ncId!==t.id)){if(t.type==="slider"&&e instanceof HTMLElement){let n=e.querySelector("input"),a=e.querySelector("label");a&&(a.textContent=t.label),n instanceof HTMLInputElement&&(n.disabled=t.disabled===!0,fh(n,t.modulated===!0),document.activeElement!==n&&(n.value=String(uh(t))),t.valueText?n.setAttribute("aria-valuetext",t.valueText):n.removeAttribute("aria-valuetext"));let r=e.querySelector("[data-nc-readout]");r&&(r.textContent=t.valueText??Ua(t.value))}else if(t.type==="select"){let n=e.querySelector("select");n instanceof HTMLSelectElement&&document.activeElement!==n&&(n.value=t.value)}else if(t.type==="toggle"&&e instanceof HTMLButtonElement)e.setAttribute("aria-pressed",t.pressed?"true":"false");else if(t.type==="button"&&e instanceof HTMLButtonElement)e.dataset.on=t.on?"true":"false",e.setAttribute("aria-pressed",t.on?"true":"false"),Fd(e,t.label),t.ariaLabel?e.setAttribute("aria-label",t.ariaLabel):e.removeAttribute("aria-label");else if(t.type==="readout"){let n=e.querySelector("[data-nc-readout]");n&&(n.textContent=t.value)}else if(t.type==="label"||t.type==="note")Fd(e,t.text),t.type==="note"&&e instanceof HTMLElement&&(t.tone?e.dataset.ncTone=t.tone:delete e.dataset.ncTone);else if(t.type==="knob"){e instanceof HTMLElement&&Ft(e,t.help);let n=e.querySelector(".nc-knob");n instanceof HTMLElement&&qw(n,t);let a=e.querySelector("[data-nc-readout]");a&&(a.textContent=t.valueText??Ua(t.value))}else if(t.type==="choice")hh(e,t);else if(t.type==="slotRow")gh(e,t);else if(t.type==="stepGrid")Is(e,t);else if(t.type==="padGrid")ch(e,t);else if(t.type==="moves")ph(e,t);else if(t.type==="canvas"&&e instanceof HTMLElement){let n=e.querySelector("canvas");n instanceof HTMLCanvasElement&&Rf(n,t)}else if(t.type==="eqGraph")_f(e,t);else if(t.type==="levelSteps")Yf(e,t);else if(t.type==="strip"){wh(e,t);for(let n of t.sends??[]){let a=e.querySelector(`[data-nc-id="${wn(n.id)}"]`);a instanceof Element&&ct(a,{...n,type:"knob",compact:!0})}}else if(t.type==="stripAdd")yh(e,t);else if(t.type==="group"){sh(e,t);for(let n of t.controls){let a=e.querySelector(`[data-nc-id="${wn(n.id)}"]`);a instanceof Element&&ct(a,n)}}else if(t.type==="fx"){Ch(e,t);for(let n of[...t.controls,...t.more??[]]){let a=e.querySelector(`[data-nc-id="${wn(n.id)}"]`);a instanceof Element&&ct(a,n)}}}}function Iw(e,t){let n=Go(e.id,e.label);n.dataset.ncSlider="";let a=document.createElement("input");a.type="range",a.className="nc-range",a.id=e.id;let r=Uo(e.taper,e.min,e.max);a.min=String(r?0:e.min),a.max=String(r?1e3:e.max),a.step=String(r?1:e.step),r&&(a.dataset.ncTaper=e.taper),a.value=String(uh(e)),a.disabled=e.disabled===!0,a.dataset.ncId=e.id;let o=l=>r?fs(l.taper??e.taper,l.min,l.max,a.value,l.step):Number(a.value);a.addEventListener("input",()=>{let l=t(a);l?.type==="slider"&&l.onChange(o(l))}),a.addEventListener("change",()=>{let l=t(a);l?.type==="slider"&&l.onCommit?.(o(l))}),r&&a.addEventListener("keydown",l=>{let d=t(a);if(d?.type!=="slider"||a.disabled)return;let u=d.taper??e.taper,c=Df(u,d.min,d.max,d.value,l.key,l.shiftKey,d.step);c!==null&&(l.preventDefault(),a.value=String(Sl(u,d.min,d.max,c)),d.onChange(c),d.onCommit?.(c))});let i=n.querySelector("[data-nc-readout]");return n.insertBefore(a,i),e.onTap&&n.insertBefore(Nw(e,a,t),i),n.append(He()),ct(n,e),n}function uh(e){return Uo(e.taper,e.min,e.max)?Sl(e.taper,e.min,e.max,e.value):e.value}function Nw(e,t,n){let a=document.createElement("button");a.type="button",a.className="nc-tap",a.dataset.ncTap=e.id,a.textContent="Tap",a.setAttribute("aria-label",`Tap ${e.label.toLowerCase()}`),a.title=`Tap ${e.label.toLowerCase()}: tap the beat, two taps or more`,a.append(bt());let r=o=>{let i=n(t);i?.type==="slider"&&i.onTap?.(o)};return a.addEventListener("pointerdown",o=>{o.button===0&&r(o.timeStamp)}),a.addEventListener("keydown",o=>{o.repeat||o.key!=="Enter"&&o.key!==" "||(o.preventDefault(),r(o.timeStamp))}),a}function Fw(e,t){let n=Go(e.id,e.label),a=document.createElement("select");a.className="nc-select",a.id=e.id,a.dataset.ncId=e.id;let r=null;for(let o of e.options){let i=document.createElement("option");i.value=o.value,i.textContent=o.label,o.disabled&&(i.disabled=!0),o.group?r?.getAttribute("label")!==o.group&&(r=document.createElement("optgroup"),r.setAttribute("label",o.group),a.append(r)):r=null,(r??a).append(i)}return a.value=e.value,a.addEventListener("change",()=>{let o=t(a);o?.type==="select"&&o.onChange(a.value)}),n.append(a,He()),n}function Pw(e,t){let n=document.createElement("button");return n.type="button",n.className="nc-toggle",n.id=e.id,n.dataset.ncId=e.id,n.dataset.ncRow="",e.role&&(n.dataset.ncRole=e.role),n.textContent=e.label,n.addEventListener("click",()=>{let a=t(n);a?.type==="toggle"&&a.onPress()}),n.append(He()),ct(n,e),n}function Dw(e,t){let n=document.createElement("button");if(n.type="button",n.className="nc-btn",n.id=e.id,n.dataset.ncId=e.id,n.addEventListener("click",()=>{let o=t(n);o?.type==="button"&&o.onPress()}),n.append(He()),ct(n,e),!e.onSparkle)return n;let a=document.createElement("div");a.className="nc-play-row";let r=document.createElement("button");return r.type="button",r.className="nc-sparkle-btn",r.dataset.ncSparkle=e.id,r.setAttribute("aria-label","Surprise me"),r.title=e.sparkleTitle??"Surprise me",r.innerHTML=dh(),r.addEventListener("click",()=>{let o=n.closest(".nc-module")?.querySelector(".nc-slot-row");o instanceof HTMLElement&&bh(o);let i=t(n);i?.type==="button"&&i.onSparkle?.()}),a.append(n,r),a}function Rw(e){let t=Go(e.id,e.label);return t.append(He()),ct(t,e),t}var Ow=450;function zw(e,t){let n=document.createElement("div");n.className="nc-moves",n.dataset.ncId=e.id,n.dataset.ncRow="",n.setAttribute("role","group"),n.setAttribute("aria-label",e.label??"Moves");for(let a of e.groups){let r=document.createElement("div");r.className="nc-moves-row",r.setAttribute("role","group"),r.setAttribute("aria-label",a.label),a.title&&(r.title=a.title);let o=document.createElement("span");o.className="nc-moves-label",o.setAttribute("aria-hidden","true"),o.textContent=a.label;let i=document.createElement("div");i.className="nc-moves-btns";for(let l of a.moves){let d=document.createElement("button");d.type="button",d.className="nc-moves-btn",d.dataset.ncMove=l.id,d.title=l.title??l.text,d.setAttribute("aria-label",`${a.label} ${l.text}`),d.append(Bw(l.icon)),d.addEventListener("click",()=>{let u=t(n);u?.type==="moves"&&u.onMove(l.id)}),i.append(d)}r.append(o,i),n.append(r)}return ph(n,e),n}function ph(e,t){for(let n of t.groups)for(let a of n.moves){let r=e.querySelector(`[data-nc-move="${wn(a.id)}"]`);r instanceof HTMLButtonElement&&(r.disabled=a.disabled===!0)}}function Bw(e){let t="http://www.w3.org/2000/svg",n=document.createElementNS(t,"svg");if(n.setAttribute("viewBox","0 0 16 16"),n.setAttribute("aria-hidden","true"),n.setAttribute("class","nc-moves-icon"),e?.stroke){let a=document.createElementNS(t,"path");a.setAttribute("d",e.stroke),a.setAttribute("fill","none"),a.setAttribute("stroke","currentColor"),a.setAttribute("stroke-width","1.5"),a.setAttribute("stroke-linecap","round"),a.setAttribute("stroke-linejoin","round"),n.append(a)}if(e?.fill){let a=document.createElementNS(t,"path");a.setAttribute("d",e.fill),a.setAttribute("fill","currentColor"),n.append(a)}return n}function _w(e){let t=document.createElement("span");return t.className="nc-label",t.dataset.ncId=e.id,t.dataset.ncText="",t.textContent=e.text,t.append(He()),t}function Rd(e){let t=document.createElement("p");return t.className="nc-note",t.dataset.ncId=e.id,t.dataset.ncRow="",e.tone&&(t.dataset.ncTone=e.tone),t.textContent=e.text,t.append(He()),t}function Od(e){if(typeof e.valueText=="string")return e.valueText;let t=Ua(e.value),n=typeof e.unit=="string"?e.unit:"";return n===""?t:n==="%"?`${t}%`:`${t} ${n}`}function fh(e,t){t?e.dataset.modulated="true":delete e.dataset.modulated}function qw(e,t){let n=eo(t.taper,t.min,t.max,t.value);fh(e,t.modulated===!0);let a=Math.round(n*270);if(e.style.setProperty("--knob-turn",String(a)),t.bipolar){let r=typeof t.origin=="number"&&Number.isFinite(t.origin)?Math.round(eo(t.taper,t.min,t.max,t.origin)*270):135;e.style.setProperty("--knob-from",String(Math.min(a,r))),e.style.setProperty("--knob-to",String(Math.max(a,r)))}e.setAttribute("role","slider"),e.setAttribute("aria-valuemin",String(t.min)),e.setAttribute("aria-valuemax",String(t.max)),e.setAttribute("aria-valuenow",String(t.value)),e.setAttribute("aria-valuetext",Od(t)),e.setAttribute("aria-label",t.ariaLabel??t.label),e.title=`${t.ariaLabel??t.label}: ${Od(t)}`}function jw(e,t){if(Uo(e.taper,e.min,e.max))return Df(e.taper,e.min,e.max,e.value,t.key,t.shiftKey,e.step);let n=e.max-e.min||1,a=typeof e.step=="number"&&e.step>0?e.step:n/100,r=t.shiftKey?a/10:a;return t.key==="Home"?e.min:t.key==="End"?e.max:t.key==="PageUp"?e.value+a*10:t.key==="PageDown"?e.value-a*10:t.key==="ArrowUp"||t.key==="ArrowRight"?e.value+r:t.key==="ArrowDown"||t.key==="ArrowLeft"?e.value-r:null}function Vw(e,t){let n=Go(e.id,e.label);e.compact&&(n.dataset.ncCompact=""),e.bipolar&&(n.dataset.ncBipolar="");let a=document.createElement("button");a.type="button",a.className="nc-knob",a.dataset.ncId=e.id;let r=document.createElement("i");r.className="nc-knob-mark",a.append(r);let o=0,i=0;a.addEventListener("pointerdown",u=>{o=u.clientY;let c=t(a);i=c&&"value"in c?Number(c.value):0,a.setPointerCapture?.(u.pointerId),n.dataset.ncDragging="true"});let l=()=>delete n.dataset.ncDragging;a.addEventListener("pointerup",l),a.addEventListener("pointercancel",l),a.addEventListener("lostpointercapture",l),a.addEventListener("pointermove",u=>{if(a.hasPointerCapture&&!a.hasPointerCapture(u.pointerId))return;let c=t(a);if(c?.type!=="knob")return;if(Uo(c.taper,c.min,c.max)){let y=eo(c.taper,c.min,c.max,i)-(u.clientY-o)/120;c.onChange(Ff(c.taper,c.min,c.max,y));return}let p=c.max-c.min||1,f=Math.min(c.max,Math.max(c.min,i-(u.clientY-o)*p/120));c.onChange(f)}),a.addEventListener("dblclick",()=>{let u=t(a);u?.type==="knob"&&typeof u.defaultValue=="number"&&u.onChange(u.defaultValue)}),a.addEventListener("keydown",u=>{let c=t(a);if(c?.type!=="knob")return;let p=jw(c,u);p!==null&&(u.preventDefault(),c.onChange(Math.min(c.max,Math.max(c.min,p))))});let d=n.querySelector("[data-nc-readout]");return n.insertBefore(a,d),n.append(He()),ct(n,e),n}function Hw(e,t){let n=document.createElement("div");if(n.className="nc-choice-row",n.dataset.ncId=e.id,n.dataset.ncRow="",n.setAttribute("role","tablist"),n.setAttribute("aria-label",e.label),e.caption){let a=document.createElement("span");a.className="nc-label nc-choice-caption",a.setAttribute("aria-hidden","true"),a.textContent=e.caption,n.dataset.ncCaption="",n.append(a)}for(let a of e.options){let r=document.createElement("button");r.type="button",r.className="nc-choice",r.dataset.ncChoice=a.value,r.setAttribute("role","tab"),r.textContent=a.label,r.addEventListener("click",()=>{let o=t(n);o?.type==="choice"&&o.onChange(a.value)}),r.addEventListener("keydown",o=>{let i=[...n.querySelectorAll("[data-nc-choice]")],l=i.indexOf(r),d=l;if(o.key==="ArrowRight"||o.key==="ArrowDown")d=(l+1)%i.length;else if(o.key==="ArrowLeft"||o.key==="ArrowUp")d=(l-1+i.length)%i.length;else if(o.key==="Home")d=0;else if(o.key==="End")d=i.length-1;else return;let u=i[d];u instanceof HTMLButtonElement&&(o.preventDefault(),u.focus(),u.click())}),n.append(r)}return n.append(He()),hh(n,e),n}function hh(e,t){for(let n of e.querySelectorAll("[data-nc-choice]")){if(!(n instanceof HTMLButtonElement))continue;let a=n.dataset.ncChoice===t.value;n.setAttribute("aria-selected",a?"true":"false"),n.tabIndex=a?0:-1}}function Uw(e,t){let n=document.createElement("div");n.className="nc-slot-row",n.dataset.ncRow="",n.dataset.ncId=e.id;let a=document.createElement("div");a.className="nc-snap-row",a.setAttribute("role","group"),a.setAttribute("aria-label","Snapshots");for(let c=0;c<e.slots.length;c++){let p=e.slots[c],f=document.createElement("span");f.className="nc-snap-wrap";let y=document.createElement("button");y.type="button",y.className="nc-snap",y.dataset.ncSlot=String(c),y.textContent=p.label,y.title="Recall. Long-press to save or clear. Shift-click saves. Option-click clears.",f.append(y,bt()),Gw(f,y,n,c,t),a.append(f)}let r=e.onSparkle?document.createElement("button"):null;r&&(r.type="button",r.className="nc-sparkle",r.setAttribute("aria-label","Surprise me"),r.innerHTML=dh(),r.append(bt()),r.addEventListener("click",()=>{bh(n);let c=t(n);c?.type==="slotRow"&&c.onSparkle?.()}));let o=document.createElement("div");o.className="nc-field nc-morph-field",o.dataset.ncSlider="";let i=document.createElement("span");i.className="nc-label",i.textContent="Morph";let l=document.createElement("input");l.type="range",l.className="nc-range nc-morph",l.min="0",l.max="4",l.step="0.01",l.setAttribute("aria-label","Morph time"),l.addEventListener("input",()=>{let c=t(n);c?.type==="slotRow"&&c.onMorph(Number(l.value))});let d=document.createElement("span");d.className="nc-readout nc-morph-readout",d.dataset.ncMorph="",o.append(i,d,l);let u=document.createElement("div");return u.className="nc-slot-line",u.append(a,...r?[r]:[]),n.append(u,o,He()),mh(n,t),gh(n,e),n}function zd(e,t,n,a){let r=n(e);if(r?.type!=="slotRow")return;ka(e);let o=a.shiftKey?"store":a.altKey?"clear":"recall";r.onSlot(t,o)}function Gw(e,t,n,a,r){let o=0,i=0,l=0,d=!1,u=!1,c=!1,p=!1,f=()=>{window.clearTimeout(o),o=0},y=b=>{let $=b.clientX-i,k=b.clientY-l;$*$+k*k>Pd*Pd&&(d=!0,f())},g=()=>{p&&(p=!1,window.removeEventListener("pointermove",y),window.removeEventListener("pointerup",v),window.removeEventListener("pointercancel",h))},v=b=>{let $=o!==0&&!d&&!u;f(),g(),$&&(c=!0,zd(n,a,r,b))},h=()=>{d=!0,f(),g()};e.addEventListener("pointerdown",b=>{b.button===0&&(g(),u=!1,d=!1,c=!1,i=b.clientX,l=b.clientY,f(),o=window.setTimeout(()=>{o=0,!d&&(u=!0,Kw(n,t,a,r))},Tw),p=!0,window.addEventListener("pointermove",y),window.addEventListener("pointerup",v),window.addEventListener("pointercancel",h))}),e.addEventListener("contextmenu",b=>b.preventDefault()),e.addEventListener("click",b=>{if(c||u||d){c=!1,u=!1,d=!1;return}zd(n,a,r,b)})}function mh(e,t){if(e.querySelector(".nc-slot-menu"))return;let n=document.createElement("div");n.className="nc-slot-menu",n.hidden=!0,n.setAttribute("role","menu"),n.setAttribute("aria-label","Slot");let a=Bd("Save","store"),r=Bd("Clear","clear");n.append(a,r);let o=document.createElement("div");o.className="nc-slot-scrim",o.hidden=!0,o.setAttribute("aria-hidden","true"),o.addEventListener("pointerdown",i=>{i.preventDefault(),i.stopPropagation(),ka(e)}),o.addEventListener("click",i=>i.stopPropagation()),e.append(o,n),n.addEventListener("click",i=>{let l=i.target;if(!(l instanceof HTMLButtonElement))return;let d=t(e);if(d?.type!=="slotRow")return;let u=Number(n.dataset.ncIndex);l.dataset.ncSlotOp==="store"?(d.onSlot(u,"store"),ka(e)):l.dataset.ncSlotOp==="clear"&&(d.onSlot(u,"clear"),ka(e))}),e.addEventListener("keydown",i=>{i.key==="Escape"&&ka(e)})}function Bd(e,t){let n=document.createElement("button");return n.type="button",n.className="nc-menu-btn",n.dataset.ncSlotOp=t,n.setAttribute("role","menuitem"),n.textContent=e,n}function Kw(e,t,n,a){mh(e,a);let r=e.querySelector(".nc-slot-menu");if(!(r instanceof HTMLElement))return;let o=e.querySelector(".nc-slot-scrim");o instanceof HTMLElement&&(o.hidden=!1),r.hidden=!1,r.dataset.ncIndex=String(n);let i=e.getBoundingClientRect(),l=t.getBoundingClientRect();r.style.left=`${l.left-i.left}px`,r.style.top=`${l.bottom-i.top}px`,r.querySelector("button")?.focus()}function ka(e){let t=e.querySelector(".nc-slot-menu"),n=e.querySelector(".nc-slot-scrim");t instanceof HTMLElement&&(t.hidden=!0),n instanceof HTMLElement&&(n.hidden=!0)}function gh(e,t){for(let r of e.querySelectorAll("[data-nc-slot]")){if(!(r instanceof HTMLButtonElement))continue;let o=Number(r.dataset.ncSlot),i=t.slots[o];if(!i)continue;r.textContent=i.label,i.filled?r.dataset.filled="true":delete r.dataset.filled,i.active?r.dataset.active="true":delete r.dataset.active,i.edited?r.dataset.edited="true":delete r.dataset.edited,i.queued?r.dataset.queued="true":delete r.dataset.queued,i.queued&&i.pulse?r.dataset.pulse="true":delete r.dataset.pulse;let l=[i.filled?"saved":"empty",i.active?"playing":"",i.edited?"edited":"",i.queued?"queued, tap again to switch now":""];r.setAttribute("aria-label",[i.label,...l.filter(Boolean)].join(", "))}let n=e.querySelector(".nc-morph");n instanceof HTMLInputElement&&document.activeElement!==n&&(n.value=String(t.morph));let a=e.querySelector("[data-nc-morph]");a&&(a.textContent=t.morphText)}function bh(e){let t=e.dataset.ncLastFill||null,n=j0(t);e.dataset.ncLastFill=n;let a=V0(n);if(a)for(let[r,o]of Object.entries(a))e.style.setProperty(r,o)}function Ww(e,t){let n=document.createElement("button");n.type="button",n.className="nc-fill",n.dataset.ncFill="",n.textContent="Fill",n.title="Hold for a fill",n.setAttribute("aria-pressed","false");let a=!1,r=o=>{if(a===o)return;a=o,n.setAttribute("aria-pressed",o?"true":"false");let i=t(e);i?.type==="stepGrid"&&i.onFill?.(o)};n.addEventListener("pointerdown",o=>{o.button===0&&(o.preventDefault(),n.setPointerCapture?.(o.pointerId),r(!0))});for(let o of["pointerup","pointercancel","lostpointercapture","blur"])n.addEventListener(o,()=>r(!1));return n.addEventListener("keydown",o=>{o.key!==" "&&o.key!=="Enter"||(o.preventDefault(),o.repeat||r(!0))}),n.addEventListener("keyup",o=>{o.key!==" "&&o.key!=="Enter"||(o.preventDefault(),r(!1))}),n.addEventListener("contextmenu",o=>o.preventDefault()),n}function Yw(e,t){let n=document.createElement("div");n.className="nc-section",n.dataset.ncId=e.id;let a=document.createElement("div");a.className="nc-seg",a.setAttribute("role","radiogroup"),a.setAttribute("aria-label","Step tool");let r=h=>{let b=document.createElement("button");return b.type="button",b.setAttribute("role","radio"),b.textContent=h,a.append(b),b},o=r("Note"),i=r("Accent");i.dataset.ncAccentMode="";let l=h=>{for(let b of[o,i]){let $=b===h;b.setAttribute("aria-checked",$?"true":"false"),b.tabIndex=$?0:-1}};l(o);for(let h of[o,i])h.addEventListener("click",()=>l(h));a.addEventListener("keydown",h=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(h.key))return;h.preventDefault();let b=i.getAttribute("aria-checked")==="true"?o:i;l(b),b.focus()});let d=document.createElement("div");if(d.className="nc-step-tools",d.append(a),e.onFill&&d.append(Ww(n,t)),e.onClear){let h=document.createElement("button");h.type="button",h.className="nc-fill nc-clear",h.dataset.ncClear="",h.textContent=e.clearLabel??"Clear",h.title="Clear every step (Undo takes it back)",h.addEventListener("click",()=>{let b=t(n);b?.type==="stepGrid"&&b.onClear?.()}),d.append(h)}n.append(d);for(let h of e.rows){let b=document.createElement("div");b.className="nc-row",b.dataset.ncRow="";let $=document.createElement("button");$.type="button",$.className="nc-name",$.textContent=h.label,$.setAttribute("aria-label",`Select ${h.label}`),h.lane&&($.dataset.ncLane=String((h.lane-1)%4+1));let k=!1,M=0;$.addEventListener("pointerdown",w=>{k=!1,!(w.pointerType==="mouse"||w.button!==0)&&(M=window.setTimeout(()=>{let A=t(n);A?.type!=="stepGrid"||!A.selectedRows||(k=!0,A.onSelectRow?.(A.rows.findIndex(T=>T.id===h.id),!0))},Ow))});for(let w of["pointerup","pointercancel","pointerleave"])$.addEventListener(w,()=>window.clearTimeout(M));$.addEventListener("contextmenu",w=>{k&&w.preventDefault()}),$.addEventListener("click",w=>{let A=t(n);if(A?.type!=="stepGrid")return;if(k){k=!1;return}let T=A.rows.findIndex(S=>S.id===h.id),O=!!A.selectedRows&&(w.shiftKey||w.metaKey||w.ctrlKey);A.onSelectRow?.(T,O)}),$.addEventListener("keydown",w=>Xw(n,$,w));let x=[];for(let w of["mute","solo"]){if(!(w==="mute"?e.onMute:e.onSolo))continue;let A=document.createElement("span");A.className="nc-ms-wrap";let T=document.createElement("button");T.type="button",T.className="nc-ms",T.dataset.ncMs=w,T.textContent=w==="mute"?"M":"S",T.setAttribute("aria-label",`${w==="mute"?"Mute":"Solo"} ${h.label}`),A.append(T,bt()),A.addEventListener("click",()=>{let O=t(n);if(O?.type!=="stepGrid")return;let S=O.rows.findIndex(E=>E.id===h.id);(w==="mute"?O.onMute:O.onSolo)?.(S)}),x.push(A)}let m=document.createElement("div");m.className="nc-steps";for(let w=0;w<h.steps.length;w++){let A=document.createElement("span");A.className="nc-step-wrap";let T=document.createElement("button");T.type="button",T.className="nc-step",T.dataset.ncStep=`${h.id}:${w}`,T.setAttribute("aria-label",`${h.label} step ${w+1}`),A.append(T,bt()),A.addEventListener("click",O=>{let S=t(n);if(S?.type!=="stepGrid")return;let E=S.rows.findIndex(N=>N.id===h.id),C=i.getAttribute("aria-checked")==="true";S.onToggle(E,w,O.shiftKey||C)}),m.append(A)}if(e.onLength&&m.append(Jw(n,m,h,t)),b.append(...x,$,m),e.onDice){let w=document.createElement("button");w.type="button",w.className="nc-sparkle nc-row-dice",w.dataset.ncDice=h.id,w.setAttribute("aria-label",`Re-roll ${h.label}`),w.title=`Re-roll ${h.label}: new steps for this lane (Undo takes it back)`,w.innerHTML=Dd(),w.append(bt()),w.addEventListener("click",()=>{let A=t(n);A?.type==="stepGrid"&&A.onDice?.(A.rows.findIndex(T=>T.id===h.id))}),b.append(w)}b.addEventListener("click",w=>{if(w.target!==b)return;let A=t(n);A?.type==="stepGrid"&&A.onSelectRow?.(A.rows.findIndex(T=>T.id===h.id))}),_d(n,m,".nc-step-wrap",t,i,()=>h.id),n.append(b)}let u=document.createElement("div");u.className="nc-pads-head";let c=(h,b,$)=>{let k=document.createElement("button");return k.type="button",k.className=h,k.textContent=b,$&&k.setAttribute("aria-label",$),k},p=c("nc-pads-step","‹","Previous lane"),f=c("nc-pads-step","›","Next lane"),y=document.createElement(e.onLength?"button":"span");y.className="nc-pads-label",y.setAttribute("aria-live","polite"),e.onLength&&(y.type="button",y.dataset.ncLenToggle="",y.addEventListener("click",()=>{let h=t(n);h?.type==="stepGrid"&&(n.dataset.ncLenMode==="true"?delete n.dataset.ncLenMode:n.dataset.ncLenMode="true",Is(n,h))}));for(let[h,b]of[[p,-1],[f,1]])h.addEventListener("click",()=>{let $=t(n);if($?.type!=="stepGrid"||$.rows.length===0)return;let k=$.rows.length;$.onSelectRow?.(((br($)+b)%k+k)%k)});if(u.append(p,y,f),e.onDice){let h=c("nc-pads-step nc-pads-dice","","Re-roll lane");h.dataset.ncPadsDice="",h.innerHTML=Dd(),h.addEventListener("click",()=>{let b=t(n);if(b?.type!=="stepGrid")return;let $=br(b);$>=0&&b.onDice?.($)}),u.append(h)}if(e.transport){let h=c("nc-pads-play","Play");h.dataset.ncPadsPlay="",h.addEventListener("click",()=>{let b=t(n);b?.type==="stepGrid"&&b.transport?.onToggle()}),u.append(h)}n.append(u);let g=document.createElement("div");g.className="nc-pads",g.setAttribute("role","group");let v=Math.max(0,...e.rows.map(h=>h.steps.length));for(let h=0;h<v;h++){let b=document.createElement("button");b.type="button",b.className="nc-pad",b.dataset.ncPad=String(h),b.textContent=String(h+1),b.addEventListener("click",$=>{let k=t(n);if(k?.type!=="stepGrid")return;let M=br(k);if(M<0)return;if(n.dataset.ncLenMode==="true"){k.onLength?.(M,h+1);return}let x=i.getAttribute("aria-checked")==="true";k.onToggle(M,h,$.shiftKey||x)}),g.append(b)}return _d(n,g,".nc-pad",t,i,()=>{let h=t(n);return h?.type==="stepGrid"?h.rows[br(h)]?.id:void 0}),n.append(g),n.append(He()),Is(n,e),n}function br(e){let t=e.rows.findIndex(n=>n.id===e.selectedRow);return t>=0?t:e.rows.length>0?0:-1}function _d(e,t,n,a,r,o){let i="on",l=!0,d=-1,u=(c,p)=>{let f=c.rows[d]?.steps[p];!f||p>=c.rows[d].length||(c.onSet?c.onSet(d,p,i,l):!!f[i]!==l&&c.onToggle(d,p,i==="accent"))};vw(t,n,c=>{let p=a(e);if(p?.type==="stepGrid"){if(e.dataset.ncLenMode==="true"&&t.classList.contains("nc-pads")){if(c.kind!=="paint")return;let f=p.rows.findIndex(y=>y.id===o());f>=0&&p.rows[f].length!==c.pad+1&&p.onLength?.(f,c.pad+1);return}if(c.kind==="paint"){if(c.phase==="start"){let f=o();d=p.rows.findIndex(g=>g.id===f);let y=p.rows[d]?.steps[c.pad];if(!y)return;i=r.getAttribute("aria-checked")==="true"?"accent":"on",l=!y[i]}u(p,c.pad)}else if(c.kind==="long"){let f=o(),y=p.rows.findIndex(v=>v.id===f),g=t.querySelectorAll(n)[c.pad];y>=0&&g instanceof HTMLElement&&p.onLongPress?.(y,c.pad,g)}}})}function Xw(e,t,n){if(n.key!=="ArrowDown"&&n.key!=="ArrowUp"&&n.key!=="Home"&&n.key!=="End")return;let a=[...e.querySelectorAll(".nc-name")],r=a.indexOf(t),o=r;n.key==="ArrowDown"?o=r+1:n.key==="ArrowUp"?o=r-1:n.key==="Home"?o=0:o=a.length-1;let i=a[o];!(i instanceof HTMLElement)||i===t||(n.preventDefault(),i.focus(),i.click())}function Jw(e,t,n,a){let r=document.createElement("button");r.type="button",r.className="nc-len-handle",r.dataset.ncLen=n.id,r.setAttribute("role","slider"),r.setAttribute("aria-valuemin","1"),r.setAttribute("aria-valuemax",String(n.steps.length)),r.append(bt());let o=u=>{let c=a(e);if(c?.type!=="stepGrid")return;let p=c.rows.findIndex(g=>g.id===n.id),f=c.rows[p];if(!f)return;let y=Math.max(1,Math.min(f.steps.length,u));y!==f.length&&c.onLength?.(p,y)},i=u=>{let c=[...t.querySelectorAll(".nc-step")],p=1;return c.forEach((f,y)=>{let g=f.getBoundingClientRect();g.width>0&&u>=g.left+g.width/2&&(p=y+1)}),p},l=u=>o(i(u.clientX)),d=()=>{window.removeEventListener("pointermove",l),window.removeEventListener("pointerup",d),window.removeEventListener("pointercancel",d),delete r.dataset.dragging};return r.addEventListener("pointerdown",u=>{u.button===0&&(u.preventDefault(),r.dataset.dragging="true",window.addEventListener("pointermove",l),window.addEventListener("pointerup",d),window.addEventListener("pointercancel",d))}),r.addEventListener("keydown",u=>{let c=a(e);if(c?.type!=="stepGrid")return;let p=c.rows.find(y=>y.id===n.id);if(!p)return;let f={ArrowLeft:p.length-1,ArrowDown:p.length-1,ArrowRight:p.length+1,ArrowUp:p.length+1,Home:1,End:p.steps.length};u.key in f&&(u.preventDefault(),o(f[u.key]))}),r}var Ni=new WeakMap,yr=new WeakMap;function Qw(e){return e?(yr.has(e)||(yr.set(e,ja(e)),kl(t=>{yr.set(e,t);for(let n of e.querySelectorAll("[data-nc-velocity]"))Cs(n,Number(n.getAttribute("data-nc-velocity")))},e)),yr.get(e)):"light"}function Cs(e,t){let n=typeof t=="number"&&Number.isFinite(t)?t:null,a=n===null?null:Qw(e.ownerDocument),r=n===null?null:`${a} ${n}`;if(!(Ni.has(e)&&Ni.get(e)===r)){if(Ni.set(e,r),n===null){for(let o of Object.keys(pd(1)))e.style.removeProperty(o);e.removeAttribute("data-nc-velocity");return}e.setAttribute("data-nc-velocity",String(n));for(let[o,i]of Object.entries(pd(n,ud[a]??ud.light)))e.style.setProperty(o,i)}}function qd(e,t){let n=typeof t?.mark=="string"?t.mark.trim().slice(0,2):"";n?e.dataset.ncMark!==n&&(e.dataset.ncMark=n):"ncMark"in e.dataset&&delete e.dataset.ncMark}function Is(e,t){let n=t.rows.some(c=>c.solo),a=e.querySelector("[data-nc-clear]");a&&a.textContent!==(t.clearLabel??"Clear")&&(a.textContent=t.clearLabel??"Clear");let r=e.querySelector(".nc-pads"),o=t.rows.find(c=>c.id===t.selectedRow)??t.rows[0],i=e.querySelector(".nc-pads-label"),l=e.dataset.ncLenMode==="true"&&!!t.onLength;i instanceof HTMLElement&&o&&(i.textContent=l?`${o.label} · ${o.length}`:o.label,t.onLength&&(i.setAttribute("aria-pressed",l?"true":"false"),i.setAttribute("aria-label",l?`${o.label} length ${o.length} steps: tap or drag the pads to set the end, tap here when done`:`${o.label}, ${o.length} steps: tap to set the length`)));let d=e.querySelector("[data-nc-pads-dice]");d instanceof HTMLElement&&o&&(d.setAttribute("aria-label",`Re-roll ${o.label}`),d.title=`Re-roll ${o.label}: new steps for this lane (Undo takes it back)`);let u=e.querySelector("[data-nc-pads-play]");if(u instanceof HTMLElement){let c=!!t.transport?.playing,p=t.transport?.label??(c?"Stop":"Play");u.textContent!==p&&(u.textContent=p),u.setAttribute("aria-pressed",c?"true":"false");let f=t.transport?.ariaLabel;f?u.setAttribute("aria-label",f):u.removeAttribute("aria-label")}if(r instanceof HTMLElement&&o){r.setAttribute("aria-label",`${o.label} steps`),o.lane&&(r.dataset.ncLane=String((o.lane-1)%4+1)),o.mute||n&&!o.solo?r.dataset.silent="true":delete r.dataset.silent;let c=o.length>0?(t.playhead%o.length+o.length)%o.length:-1;for(let p of r.querySelectorAll("[data-nc-pad]")){let f=Number(p.getAttribute("data-nc-pad")),y=o.steps[f];p instanceof HTMLButtonElement&&(p.hidden=!y||!l&&f>=o.length,l&&f>=o.length?p.dataset.out="true":delete p.dataset.out,l&&f===o.length-1?p.dataset.end="true":delete p.dataset.end,p.setAttribute("aria-label",`${o.label} step ${f+1}${y?.markLabel?`, ${y.markLabel}`:""}`),qd(p,y),p.setAttribute("aria-pressed",y?.on?"true":"false"),y?.accent?p.dataset.accent="true":delete p.dataset.accent,y?.dim?p.dataset.dim="true":delete p.dataset.dim,Cs(p,y?.velocity),t.playhead>=0&&f===c?p.dataset.playhead="true":delete p.dataset.playhead)}}for(let c of t.rows){for(let y=0;y<c.steps.length;y++){let g=c.steps[y],v=e.querySelector(`[data-nc-step="${c.id}:${y}"]`);if(!(v instanceof HTMLButtonElement))continue;let h=v.closest(".nc-row");if(h instanceof HTMLElement){t.selectedRow===c.id?h.dataset.selected="true":delete h.dataset.selected;let M=t.selectedRow!==c.id&&(t.selectedRows??[]).includes(c.id);M?h.dataset.picked="true":delete h.dataset.picked;let x=h.querySelector(".nc-name");x instanceof HTMLElement&&(x.setAttribute("aria-pressed",t.selectedRow===c.id||M?"true":"false"),x.textContent!==c.label&&(x.textContent=c.label,x.setAttribute("aria-label",`Select ${c.label}`))),c.mute||n&&!c.solo?h.dataset.silent="true":delete h.dataset.silent;for(let m of h.querySelectorAll("[data-nc-ms]")){let w=m.getAttribute("data-nc-ms")==="mute"?c.mute:c.solo;m.setAttribute("aria-pressed",w?"true":"false")}}v.setAttribute("aria-pressed",g.on?"true":"false");let b=`${c.label} step ${y+1}${g.markLabel?`, ${g.markLabel}`:""}`;v.getAttribute("aria-label")!==b&&v.setAttribute("aria-label",b),qd(v,g),g.accent?v.dataset.accent="true":delete v.dataset.accent,g.dim?v.dataset.dim="true":delete v.dataset.dim,y%4===0?v.dataset.bar="true":delete v.dataset.bar,typeof g.velocity=="number"?(v.dataset.velocity="true",v.style.setProperty("--level",`${Math.round(Math.max(0,Math.min(1,g.velocity))*100)}%`)):(delete v.dataset.velocity,v.style.removeProperty("--level")),Cs(v,g.velocity);let $=t.playhead>=0&&c.length>0?(t.playhead%c.length+c.length)%c.length:-1;y===$?v.dataset.playhead="true":delete v.dataset.playhead;let k=!!t.onLength&&t.selectedRow===c.id;v.hidden=y>=c.length&&!k,y>=c.length&&k?v.dataset.out="true":delete v.dataset.out}let p=e.querySelector(`[data-nc-len="${c.id}"]`),f=e.querySelector(`[data-nc-step="${c.id}:${Math.max(0,c.length-1)}"]`)?.closest(".nc-step-wrap");if(p instanceof HTMLElement&&f&&f.nextElementSibling!==p){let y=document.activeElement===p;f.after(p),y&&p.focus()}p instanceof HTMLElement&&(p.setAttribute("aria-valuenow",String(c.length)),p.setAttribute("aria-label",`${c.label} length, ${c.length} steps`),p.title=`${c.label}: drag to set the length (${c.length} steps)`)}}function Zw(e){let t=document.createElement("div");t.className="nc-field",t.dataset.ncId=e.id;let n=document.createElement("span");n.className="nc-label",n.textContent=e.label;let a=document.createElement("canvas");return a.className="nc-canvas",a.dataset.ncId=e.id,a.dataset.ncPaint=e.paint,t.append(n,a,He()),t}function e1(e,t){let n=document.createElement("div");n.className="nc-strip",n.dataset.ncId=e.id,n.setAttribute("role","group"),n.setAttribute("aria-label",e.label),e.master&&(n.dataset.ncMaster="");let a=document.createElement("div");a.className="nc-strip-hd";let r=document.createElement("span");r.className="nc-strip-name",r.dataset.ncStripName="";let o=!e.master&&typeof e.onFold=="function",i=null;o&&(n.dataset.ncFoldable="",i=Sh(),i.dataset.ncStripHide="",i.addEventListener("click",()=>{let k=t(n);k?.type==="strip"&&(k.onFold?.(k.folded!==!0),document.activeElement!==i&&i.focus())})),a.append(r);let l=null;if(!e.master&&typeof e.onMove=="function"){l=document.createElement("button"),l.type="button",l.className="nc-strip-grip",l.dataset.ncStripGrip="",l.setAttribute("aria-keyshortcuts","Alt+ArrowLeft Alt+ArrowRight");let k=document.createElement("span");k.className="nc-strip-grip-dots",k.setAttribute("aria-hidden","true"),l.append(k),l.addEventListener("keydown",M=>{if(M.key!=="ArrowLeft"&&M.key!=="ArrowRight"||M.ctrlKey||M.metaKey||M.shiftKey)return;let x=t(n);x?.type==="strip"&&(M.preventDefault(),x.onMove?.(M.key==="ArrowLeft"?-1:1))})}if(l&&typeof e.onShade=="function"&&(l.setAttribute("aria-haspopup","dialog"),l.addEventListener("click",()=>Hd(n,l,t))),!e.master&&typeof e.onShade=="function"&&a.addEventListener("contextmenu",k=>{k.pointerType==="touch"||k.pointerType==="pen"||k.target instanceof Element&&k.target.closest("input, .nc-strip-remove")||(k.preventDefault(),Hd(n,a,t,{x:k.clientX,y:k.clientY}))}),e.onRemove){let k=document.createElement("button");k.type="button",k.className="nc-strip-remove",k.dataset.ncStripRemove="",k.textContent="×",k.addEventListener("click",()=>{let M=t(n);M?.type==="strip"&&M.onRemove?.(k)}),a.append(k)}let d=document.createElement("div");if(d.className="nc-strip-hacks",e.onHacks){let k=document.createElement("span");k.className="nc-hacks-wrap";let M=document.createElement("button");M.type="button",M.className="nc-hacks",M.dataset.ncHacks="",k.append(M,bt()),k.addEventListener("click",()=>{let x=t(n);x?.type==="strip"&&x.onHacks?.()}),d.append(k)}let u=document.createElement("div");if(u.className="nc-strip-ms",e.onSendsView){let k=document.createElement("span");k.className="nc-hacks-wrap nc-sends-view-wrap";let M=document.createElement("button");M.type="button",M.className="nc-hacks nc-sends-view",M.dataset.ncSendsView="",k.append(M,bt()),k.addEventListener("click",()=>{let x=t(n);x?.type==="strip"&&x.onSendsView?.()}),u.append(k)}for(let k of["mute","solo"]){if(!(k==="mute"?e.onMute:e.onSolo))continue;let M=document.createElement("span");M.className="nc-ms-wrap";let x=document.createElement("button");x.type="button",x.className="nc-ms",x.dataset.ncMs=k,x.textContent=k==="mute"?"M":"S",M.append(x,bt()),M.addEventListener("click",()=>{let m=t(n);m?.type==="strip"&&(k==="mute"?m.onMute:m.onSolo)?.()}),u.append(M)}let c=document.createElement("div");c.className="nc-strip-sends";for(let k of e.sends??[])c.append(vn({...k,type:"knob",compact:!0},t));let p=document.createElement("div");p.className="nc-strip-pan",e.pan&&p.append(vn(Fl(e),t));let f=document.createElement("div");f.className="nc-strip-body";let y=document.createElement("span");y.className="nc-scale",y.setAttribute("aria-hidden","true");for(let k of e.ticks??[]){let M=document.createElement("span");M.className="nc-scale-tick",M.style.setProperty("--tick-pos",String(k.value)),M.textContent=k.label,y.append(M)}let g=sv({label:`${e.label} level`,value:e.value,step:e.step,valueText:e.valueText,onChange:k=>{let M=t(n);M?.type==="strip"&&M.onChange(k)},onReset:()=>{let k=t(n);k?.type==="strip"&&Vd(k)}}),v=fv({channels:e.channels===2?2:1,label:e.label,onClear:()=>{let k=t(n);k?.type==="strip"&&k.onClipClear?.()}});if(f.append(y,g.el,v.el),o){let k=document.createElement("button");k.type="button",k.className="nc-ui-fx-fold nc-strip-fold",k.dataset.ncStripFold="",k.setAttribute("aria-expanded","false");let M=document.createElement("span");M.className="nc-strip-fold-cap",M.setAttribute("aria-hidden","true");let x=document.createElement("span");x.className="nc-ui-fx-fold-name",x.dataset.ncStripFoldName="";let m=document.createElement("span");m.className="nc-strip-fold-pan",m.setAttribute("aria-hidden","true"),m.hidden=!e.pan,k.append(M,m,x),k.addEventListener("click",()=>{let w=t(n);if(w?.type!=="strip")return;w.onFold?.(!1);let A=n.querySelector("[data-nc-strip-hide]");A instanceof HTMLElement&&A.focus()}),f.prepend(k)}let h=document.createElement("button");h.type="button",h.className="nc-strip-db",h.dataset.ncReadout="";let b=0;h.addEventListener("click",k=>{let M=t(n);M?.type!=="strip"||!M.onTypeIn||(window.clearTimeout(b),k.detail===0?jd(n,h,t):k.detail===1&&(b=window.setTimeout(()=>jd(n,h,t),a1)))}),h.addEventListener("dblclick",()=>{window.clearTimeout(b);let k=t(n);k?.type==="strip"&&Vd(k)});let $=document.createElement("div");return $.className="nc-strip-trim",e.trim&&$.append(vn(Pl(e),t)),i&&n.append(i),l&&n.append(l),n.append(a,$,d,u,c,p,f,h,He()),wh(n,e),n}function Fl(e){let t=e.pan;return{type:"knob",id:t.id,label:t.label??"L R",ariaLabel:t.ariaLabel??`${e.label} pan`,min:-1,max:1,step:t.step??.05,value:t.value,valueText:t.valueText??n1(t.value),defaultValue:0,compact:!0,bipolar:!0,help:t.help,onChange:n=>t.onChange(n)}}function Pl(e){let t=e.trim,n=t.min??-12,a=t.max??24;return{type:"knob",id:t.id,label:t.label??"Trim",ariaLabel:t.ariaLabel??`${e.label} trim`,min:n,max:a,step:t.step??.5,value:t.value,valueText:t.valueText??t1(t.value),defaultValue:t.defaultValue??0,origin:0,compact:!0,bipolar:!0,help:t.help,onChange:r=>t.onChange(r)}}function t1(e){let t=Math.round((Number(e)||0)*10)/10;if(t===0)return"0 dB";let n=Number.isInteger(t)?String(Math.abs(t)):Math.abs(t).toFixed(1);return`${t>0?"+":"−"}${n} dB`}function n1(e){let t=Math.round(Math.min(1,Math.max(-1,e))*100);return t===0?"C":t<0?`L ${-t}`:`R ${t}`}var a1=250;function jd(e,t,n){let a=n(e);if(a?.type!=="strip"||!a.onTypeIn||e.querySelector(".nc-strip-db-input"))return;let r=document.createElement("input");r.type="text",r.className="nc-strip-db-input",r.inputMode="decimal",r.spellcheck=!1,r.autocomplete="off",r.value=a.valueText??Ua(a.value),r.setAttribute("aria-label",`${a.label} level in dB: type a value, Enter to set, Escape to cancel`),t.hidden=!0,t.after(r),r.focus(),r.select?.();let o=!1,i=l=>{if(o)return;o=!0;let d=r.value;if(r.remove(),t.hidden=!1,l){let u=n(e);u?.type==="strip"&&u.onTypeIn?.(d)}t.focus?.()};r.addEventListener("keydown",l=>{l.key==="Enter"?(l.preventDefault(),i(!0)):l.key==="Escape"&&(l.preventDefault(),i(!1))}),r.addEventListener("blur",()=>i(!1))}function r1(e,t){let n=document.createElement("div");n.className="nc-strip-add",n.dataset.ncId=e.id;let a=document.createElement("span");a.className="nc-strip-add-face",a.setAttribute("aria-hidden","true");let r=document.createElement("span");r.className="nc-strip-add-plus",r.textContent="+";let o=document.createElement("span");o.className="nc-strip-add-label",a.append(r,o);let i=document.createElement("select");return i.className="nc-strip-add-select",i.addEventListener("change",()=>{let l=t(n),d=i.value;vh(i),l?.type==="stripAdd"&&d&&l.onAdd(d)}),n.append(a,i,He()),yh(n,e),n}function yh(e,t){let n=e.querySelector(".nc-strip-add-label");n&&(n.textContent=t.label);let a=e.querySelector("select");if(!(a instanceof HTMLSelectElement))return;a.setAttribute("aria-label",t.ariaLabel??t.label);let r=[{value:"",label:t.ariaLabel??t.label,disabled:!0},...t.options],o=c=>c.parentElement?.tagName==="OPTGROUP"?c.parentElement.getAttribute("label"):"",i=[...a.querySelectorAll("option")].map(c=>`${c.value}|${c.textContent}|${c.disabled}|${o(c)}`).join(","),l=r.map(c=>`${c.value}|${c.label}|${c.disabled===!0}|${c.group??""}`).join(",");if(i===l)return;let d=c=>{let p=document.createElement("option");return p.value=c.value,p.textContent=c.label,p.disabled=c.disabled===!0,p},u=new Map;for(let c of r)c.group&&u.set(c.group,[...u.get(c.group)??[],c]);a.replaceChildren(...r.filter(c=>!c.group).map(d),...[...u].map(([c,p])=>{let f=document.createElement("optgroup");return f.setAttribute("label",c),f.append(...p.map(d)),f})),vh(a)}function vh(e){let t=e.options[0];t&&(t.selected=!0)}function Vd(e){e.onReset?e.onReset():typeof e.defaultValue=="number"&&e.onChange(e.defaultValue)}function wh(e,t){let n=e.querySelector("[data-nc-strip-name]");n&&n.textContent!==t.label&&(n.textContent=t.label);let a=e.querySelector("[data-nc-strip-remove]");a&&(a.setAttribute("aria-label",`Remove ${t.label}`),a.title=`Remove ${t.label}`),e.setAttribute("aria-label",t.label),e.toggleAttribute("data-nc-sends-hidden",t.sendsHidden===!0);let r=e.querySelector(".nc-fader"),o=r?lv(r):void 0;o&&(o.configure({step:t.step}),o.set(t.value),o.setText(t.valueText),o.setLabel(`${t.label} level`)),Nf(e.querySelector(".nc-meter")??void 0)?.setLabel(t.label);let i=e.querySelector(".nc-strip-db");if(i instanceof HTMLElement){let g=t.valueText??Ua(t.value);i.textContent!==g&&(i.textContent=g),i.setAttribute("aria-label",`${t.label} level ${g}`);let v=t.resetText?`Double-click: back to ${t.resetText}`:"Double-click to reset";i.title=t.onTypeIn?`Click to type a value. ${v}`:v}for(let g of e.querySelectorAll("[data-nc-ms]")){let v=g.getAttribute("data-nc-ms"),h=v==="mute"?t.mute===!0:t.solo===!0;g.setAttribute("aria-pressed",h?"true":"false"),g.setAttribute("aria-label",`${v==="mute"?"Mute":"Solo"} ${t.label}`)}let l=e.querySelector("[data-nc-hacks]");if(l){let g=t.hacksLabel??"Hacks";l.textContent!==g&&(l.textContent=g),l.setAttribute("aria-pressed",t.hacks===!0?"true":"false"),l.setAttribute("aria-label",`${g}: ${t.label}`),l.toggleAttribute("data-nc-empty",t.hacksEmpty===!0)}let d=e.querySelector("[data-nc-sends-view]");if(d){let g=t.sendsViewLabel??"Sends";d.textContent!==g&&(d.textContent=g),d.setAttribute("aria-pressed",t.sendsView===!0?"true":"false"),d.setAttribute("aria-label",`${g}: ${t.sendsView===!0?"hide":"show"} the send effects`),d.toggleAttribute("data-nc-empty",t.sendsViewEmpty===!0),Ft(d,t.sendsViewHelp)}let u=e.querySelector("[data-nc-strip-grip]");u instanceof HTMLElement&&(u.setAttribute("aria-label",`Move ${t.label}`),u.title=t.moveHelp??"Drag to move this channel");let c=kh(t);if(c?e.dataset.ncShade=String(c):delete e.dataset.ncShade,t.silent?e.dataset.silent="true":delete e.dataset.silent,delete e.dataset.ncIdentity,(t.trim||t.trimRow)&&!t.trimHidden?e.dataset.ncTrim="":delete e.dataset.ncTrim,t.trim){let g=e.querySelector(`.nc-strip-trim [data-nc-id="${wn(t.trim.id)}"]`);g&&ct(g,Pl(t))}if(t.pan){e.style.setProperty("--nc-strip-pan",String(t.pan.value));let g=e.querySelector(`.nc-strip-pan [data-nc-id="${wn(t.pan.id)}"]`);g&&ct(g,Fl(t))}let p=!t.master&&typeof t.onFold=="function"&&t.folded===!0;p?e.dataset.ncFolded="true":delete e.dataset.ncFolded;let f=e.querySelector("[data-nc-strip-hide]");f instanceof HTMLElement&&(Ah(f,p,t.label),Ft(f,t.foldHelp));let y=e.querySelector("[data-nc-strip-fold]");if(y instanceof HTMLElement){y.hidden=!p,y.setAttribute("aria-label",`Expand ${t.label}`);let g=y.querySelector("[data-nc-strip-fold-name]");g&&g.textContent!==t.label&&(g.textContent=t.label),Ft(y,t.foldedHelp??t.foldHelp)}}function kh(e){let t=e?.shade;return!e?.master&&Number.isInteger(t)&&t>=1&&t<=xh?t:0}var xh=8,vr=null;function Hd(e,t,n,a){vr?.();let r=n(e);if(r?.type!=="strip")return null;let o=e.ownerDocument,i=o.defaultView??globalThis,l=o.createElement("div");l.className="nc-strip-menu",l.dataset.ncStripMenu="",l.setAttribute("role","dialog"),l.setAttribute("aria-label",`${r.label}: shade and place`);let d=o.createElement("div");d.className="nc-strip-menu-title",d.id=`nc-strip-menu-title-${String(r.id).replace(/[^\w-]/g,"")}`,d.textContent="Shade";let u=o.createElement("div");u.className="nc-strip-menu-shades",u.setAttribute("role","radiogroup"),u.setAttribute("aria-labelledby",d.id);let c=kh(r),p=e.querySelector("[data-nc-strip-grip]")??t,f=(b=!1)=>{if(vr!==f)return;vr=null;let $=l.contains(o.activeElement);l.remove(),o.removeEventListener("keydown",g,!0),o.removeEventListener("pointerdown",v,!0),i.removeEventListener("resize",h),(b||$)&&p?.isConnected&&p.focus?.({preventScroll:!0})},y=[0,...Array.from({length:xh},(b,$)=>$+1)].map(b=>{let $=o.createElement("button");return $.type="button",$.setAttribute("role","radio"),$.setAttribute("aria-checked",b===c?"true":"false"),$.setAttribute("tabindex",b===c?"0":"-1"),$.dataset.ncShadeChoice=String(b),b===0?($.textContent="Auto",$.setAttribute("aria-label","Auto: alternate light and dark"),$.title="Auto: alternate light and dark"):($.textContent=String(b),$.setAttribute("aria-label",`Shade ${b}`),$.style.setProperty("--nc-swatch",`var(--nc-ui-strip-shade-${b})`)),$.addEventListener("click",()=>{let k=n(e);f(!0),k?.type==="strip"&&k.onShade?.(b===0?null:b)}),$});if(u.append(...y),u.addEventListener("keydown",b=>{let $=y.indexOf(o.activeElement);if($<0)return;let k=-1;b.key==="ArrowRight"||b.key==="ArrowDown"?k=($+1)%y.length:b.key==="ArrowLeft"||b.key==="ArrowUp"?k=($-1+y.length)%y.length:b.key==="Home"?k=0:b.key==="End"&&(k=y.length-1),!(k<0)&&(b.preventDefault(),y[$].setAttribute("tabindex","-1"),y[k].setAttribute("tabindex","0"),y[k].focus())}),l.append(d,u),typeof r.onMove=="function"){let b=[...e.parentElement?.children??[]].filter(k=>k.classList?.contains("nc-strip")&&!k.hasAttribute("data-nc-master")),$=b.indexOf(e);for(let[k,M,x]of[[-1,"Move left","Alt ←"],[1,"Move right","Alt →"]]){let m=o.createElement("button");m.type="button",m.className="nc-strip-menu-item",m.dataset.ncStripMove=k<0?"left":"right";let w=o.createElement("span");w.textContent=M;let A=o.createElement("kbd");A.textContent=x,A.setAttribute("aria-hidden","true"),m.append(w,A),m.disabled=k<0?$<=0:$<0||$>=b.length-1,m.addEventListener("click",()=>{let T=n(e);f(!0),T?.type==="strip"&&T.onMove?.(k)}),l.append(m)}}o.body.append(l),(()=>{let b=t.getBoundingClientRect?.()??{bottom:0,right:0},$=l.offsetWidth,k=l.offsetHeight,M=i.innerWidth||o.documentElement.clientWidth||$,x=i.innerHeight||o.documentElement.clientHeight||k,m=a?a.x:b.right-$,w=a?a.y:b.bottom+4;m=Math.max(4,Math.min(m,M-$-4)),w+k>x-4&&(w=Math.max(4,(a?a.y:b.top)-k-4)),l.style.left=`${Math.round(m)}px`,l.style.top=`${Math.round(w)}px`})();let g=b=>{if(b.key==="Escape")b.preventDefault(),b.stopPropagation(),f(!0);else if(b.key==="Tab"&&l.contains(o.activeElement)){let $=[...l.querySelectorAll("button:not([disabled])")].filter(M=>M.getAttribute("tabindex")!=="-1"),k=($.indexOf(o.activeElement)+(b.shiftKey?-1:1)+$.length)%$.length;b.preventDefault(),$[k]?.focus()}},v=b=>{l.contains(b.target)||f(!1)},h=()=>f(!1);return o.addEventListener("keydown",g,!0),o.addEventListener("pointerdown",v,!0),i.addEventListener("resize",h),vr=f,(y.find(b=>b.getAttribute("tabindex")==="0")??y[0]).focus({preventScroll:!0}),{el:l,close:()=>f(!1)}}function Ud(e,t){let n=e?.querySelector?.(`.nc-strip[data-nc-id="${wn(t)}"]`);return Nf(n?.querySelector(".nc-meter")??void 0)}var Ns=typeof ResizeObserver=="function"?new ResizeObserver(o1):null;function o1(e){for(let t of e){if(!t.target.isConnected){Ns.unobserve(t.target);continue}let n=t.target.parentElement;n?.classList.contains("nc-ui-fx")&&i1(n)}}function i1(e){let t=e.querySelector(":scope > :is(.nc-ui-fx-hd, .nc-ui-fx-name)"),n=e.querySelector(":scope > .nc-eq"),a=t instanceof HTMLElement?t.offsetHeight:0,r=n instanceof HTMLElement?n.offsetHeight:0,o=Number.parseFloat(getComputedStyle(e).rowGap)||0;e.style.setProperty("--nc-fx-hd-h",`${a}px`),e.style.setProperty("--nc-fx-pin-h",`${a+r+o}px`)}function s1(e){if(Ns)for(let t of e.querySelectorAll(":scope > :is(.nc-ui-fx-hd, .nc-ui-fx-name, .nc-eq)"))Ns.observe(t)}function l1(e,t){let n=document.createElement("div");n.className="nc-ui-fx",n.dataset.ncId=e.id,n.dataset.ncDepth=String(e.depth);let a=document.createElement("h3");a.className="nc-ui-fx-name",a.id=`${e.id}-name`,a.textContent=e.title;let r=typeof e.onFold=="function",o=!!e.meter,i=typeof e.onRemove=="function";if(e.on===void 0&&!r&&!lo(e)&&!o&&!i)n.append(a);else{let l=document.createElement("div");if(l.className="nc-ui-fx-hd",l.append(a),o&&l.append(Mh(n,"head")),e.on!==void 0){let d=xl({checked:e.on,labelledBy:a.id,onChange:u=>{let c=t(d.el);c?.type==="fx"&&c.onToggle?.(u)}});d.el.dataset.ncFxSwitch="",l.append(d.el)}r&&l.append(d1(n,t)),lo(e)&&l.append(h1(n,t)),i&&l.append(m1(t)),n.append(l)}if(r&&n.prepend(u1(n,t)),o&&Th(n,e),o&&e.gauge){let l=pw(n.ownerDocument);Ft(l,e.gauge.help),n.append(l),Lh(n,e,t)}for(let l of e.controls)n.append(vn(l,t));if(e.more?.length){let l=document.createElement("details");l.className="nc-ui-more";let d=document.createElement("summary");d.textContent=e.moreLabel??"More",l.append(d);for(let u of e.more)l.append(vn(u,t));n.append(l)}return n.append(He()),Ch(n,e),s1(n),n}var c1=e=>typeof e.getClientRects=="function"?e.getClientRects().length>0:!e.hidden;function $h(e){let t=e.querySelector(":scope > [data-nc-fx-fold]"),n=e.querySelector("[data-nc-fx-hide]"),a=e.dataset.ncFolded==="true"&&t&&c1(t)?t:n;a instanceof HTMLElement&&document.activeElement!==a&&a.focus()}function d1(e,t){let n=Sh();return n.dataset.ncFxHide="",n.addEventListener("click",()=>{let a=t(n);a?.type==="fx"&&(a.onFold?.(a.folded!==!0),$h(e))}),n}function Sh(){let e=document.createElement("button");e.type="button",e.className="nc-fold-toggle";let t=document.createElement("span");return t.className="nc-fold-tri",t.setAttribute("aria-hidden","true"),e.append(t),e}function Ah(e,t,n){e.setAttribute("aria-expanded",t?"false":"true"),e.setAttribute("aria-label",`${t?"Expand":"Minimize"} ${n}`),e.title=t?"Expand":"Minimize"}function u1(e,t){let n=document.createElement("button");n.type="button",n.className="nc-ui-fx-fold",n.dataset.ncFxFold="",n.setAttribute("aria-expanded","false");let a=document.createElement("span");a.className="nc-ui-fx-fold-state",a.dataset.ncFxFoldState="";let r=document.createElement("span");r.className="nc-ui-fx-fold-name",r.dataset.ncFxFoldName="";let o=document.createElement("span");return o.className="nc-fold-tri",o.setAttribute("aria-hidden","true"),n.append(o,a,r),e.querySelector(':scope > .nc-ui-fx-hd > [data-nc-fx-level="head"]')&&n.append(Mh(e,"fold")),n.addEventListener("click",()=>{let i=t(n);if(i?.type==="fx"){if(i.folded!==!0){let l=e.parentElement?.querySelector(':scope > .nc-ui-fx[data-nc-max="row"]')?.querySelector(":scope > .nc-ui-fx-hd > [data-nc-fx-max]");if(l instanceof HTMLElement){l.click();return}}i.onFold?.(!1),$h(e)}}),n}var Jn=new Set;function Rr(e,t){let n=e.defaultView;typeof n?.requestAnimationFrame=="function"?n.requestAnimationFrame(t):setTimeout(t,16)}var lo=e=>e.maximize===!0||e.maximize!==!1&&e.controls.some(t=>t.type==="eqGraph"||t.type==="levelSteps"),p1="(max-width: 768px)";function f1(){let e=document.createElement("span");e.className="nc-fx-max-icon",e.setAttribute("aria-hidden","true");for(let t=0;t<4;t++)e.append(document.createElement("i"));return e}function h1(e,t){let n=document.createElement("button");return n.type="button",n.className="nc-fx-max",n.dataset.ncFxMax="",n.dataset.ncMaxToggle="",n.append(f1()),n.addEventListener("click",()=>{let a=t(n);a?.type==="fx"&&(Eh(e,a,!Jn.has(a.id)),n.focus())}),n}function m1(e){let t=document.createElement("button");return t.type="button",t.className="nc-fx-remove",t.dataset.ncFxRemove="",t.textContent="×",t.addEventListener("click",()=>{let n=e(t);n?.type==="fx"&&n.onRemove?.(t)}),t}function Eh(e,t,n){n?Jn.add(t.id):Jn.delete(t.id),Dl(e,t)}function g1(e,t){t?.type==="fx"&&Jn.has(t.id)&&Eh(e,t,!1)}function b1(e){return e.ownerDocument.defaultView?.matchMedia?.(p1).matches?"tall":e.closest('[data-nc-layout="console"] [data-nc-area="fx"]')?"row":"over"}function Dl(e,t){let n=e.querySelector(":scope > .nc-ui-fx-hd > [data-nc-fx-max]"),a=lo(t)&&Jn.has(t.id)&&!(typeof t.onFold=="function"&&t.folded===!0);if(n instanceof HTMLElement&&(n.hidden=!lo(t)||typeof t.onFold=="function"&&t.folded===!0,e.hasAttribute("data-nc-maxable")===n.hidden&&(e.toggleAttribute("data-nc-maxable",!n.hidden),Rr(e.ownerDocument,()=>{for(let i of e.querySelectorAll(".nc-eq"))i instanceof HTMLElement&&Xn(i)})),n.setAttribute("aria-pressed",a?"true":"false"),n.setAttribute("aria-label",`${a?"Restore":"Maximize"} ${t.title}`),n.title=a?"Restore (Esc)":"Maximize",Ft(n,t.maxHelp)),!a){e.dataset.ncMax&&Gd(e);return}if(!e.isConnected){let i=()=>e.isConnected&&Jn.has(t.id)&&Dl(e,t);queueMicrotask(()=>{e.isConnected?i():Rr(e.ownerDocument,i)});return}let r=b1(e),o=[...e.children].filter(i=>i.matches?.(".nc-field, [data-nc-slider]")).length;o>0&&e.style.setProperty("--nc-fx-dials",String(o)),e.dataset.ncMax!==r&&(e.dataset.ncMax&&Gd(e),e.dataset.ncMax=r,r==="over"&&y1(e,t)),v1(e.ownerDocument),r==="over"&&Rl(e),Rr(e.ownerDocument,()=>{for(let i of e.querySelectorAll(".nc-eq"))i instanceof HTMLElement&&Xn(i)})}function Gd(e){let t=e.dataset.ncMax;delete e.dataset.ncMax,e.style.removeProperty("--nc-fx-dials"),t==="over"&&(e.previousElementSibling?.matches(".nc-fx-ghost")&&e.previousElementSibling.remove(),e.querySelector(":scope > .nc-ui-fx-hd > .nc-fx-close")?.remove(),e.style.removeProperty("left"),e.style.removeProperty("top"),e.style.removeProperty("width"),e.removeAttribute("role"),e.removeAttribute("aria-label")),Rr(e.ownerDocument,()=>{for(let n of e.querySelectorAll(".nc-eq"))n instanceof HTMLElement&&Xn(n)})}function y1(e,t){let n=document.createElement("div");n.className="nc-fx-ghost",n.setAttribute("aria-hidden","true"),n.style.height=`${e.offsetHeight}px`,e.before(n),e.setAttribute("role","region"),e.setAttribute("aria-label",`${t.title}, maximized`);let a=document.createElement("button");a.type="button",a.className="nc-fx-close",a.textContent="×",a.setAttribute("aria-label",`Close ${t.title}`),a.title="Close (Esc)",a.addEventListener("click",()=>{let r=e.querySelector("[data-nc-fx-max]");r instanceof HTMLElement&&r.click()}),e.querySelector(":scope > .nc-ui-fx-hd")?.append(a)}function Rl(e){let t=e.previousElementSibling,n=e.closest(".nc-module");if(!(t instanceof HTMLElement)||!t.matches(".nc-fx-ghost")||!(n instanceof HTMLElement))return;let a=n.parentElement instanceof HTMLElement?n.parentElement:n,r=e.ownerDocument.defaultView,o=Number.parseFloat(r?.getComputedStyle(a).columnGap??"")||0,i=Iv(t.getBoundingClientRect(),n.getBoundingClientRect(),a.getBoundingClientRect(),o,r?.innerWidth??Number.POSITIVE_INFINITY);e.style.left=`${i.left}px`,e.style.top=`${i.top}px`,e.style.width=`${i.width}px`}var Kd=new WeakSet;function v1(e){Kd.has(e)||(Kd.add(e),e.addEventListener("keydown",t=>{if(t.key!=="Escape"||t.defaultPrevented)return;let n=[...e.querySelectorAll(".nc-ui-fx[data-nc-max]")],a=(n.find(r=>r.contains(e.activeElement))??n[n.length-1])?.querySelector("[data-nc-fx-max]");a instanceof HTMLElement&&(t.preventDefault(),a.click())}),e.defaultView?.addEventListener("resize",()=>{for(let t of e.querySelectorAll('.nc-ui-fx[data-nc-max="over"]'))t instanceof HTMLElement&&Rl(t)}))}var Fs=new WeakMap;function Mh(e,t){let n=iw(e.ownerDocument);return n.dataset.ncFxLevel=t,n}function Th(e,t){let n=[...e.querySelectorAll("[data-nc-fx-level]")];if(!n.length)return;for(let r of n)Ft(r,t.meterHelp);let a=Fs.get(e);a?a.set(t.meter):Fs.set(e,dw(n,t.meter))}var Ps=new WeakMap;function Lh(e,t,n){let a=e.querySelector(":scope > .nc-comp-gauge");if(!a)return;let r=()=>{let l=n?n(e):null;return l?.type==="fx"?l:t},o={source:t.meter??null,threshold:()=>r().gauge?.threshold?.()??null,on:()=>r().on!==!1},i=Ps.get(e);i?i.set(o):Ps.set(e,bw(a,o))}function Ch(e,t){(t.meter||Fs.has(e))&&Th(e,t),Ps.has(e)&&Lh(e,t,null);let n=e.querySelector(".nc-ui-fx-name");n&&(n.textContent=t.title);let a=e.querySelector("[data-nc-fx-switch]");a&&a.setAttribute("aria-checked",t.on?"true":"false"),t.on===!1?e.dataset.ncDim="true":delete e.dataset.ncDim;let r=typeof t.onFold=="function"&&t.folded===!0;r?e.dataset.ncFolded="true":delete e.dataset.ncFolded,t.foldSlim===!0?e.dataset.ncFoldSlim="":delete e.dataset.ncFoldSlim;let o=e.querySelector("[data-nc-fx-hide]");o instanceof HTMLElement&&(Ah(o,r,t.title),Ft(o,t.foldHelp)),Dl(e,t);let i=e.querySelector(":scope > .nc-ui-fx-hd > [data-nc-fx-remove]");if(i instanceof HTMLElement){let d=t.removeLabel??`Remove ${t.title}`;i.hidden=r,i.setAttribute("aria-label",d),i.title=d}let l=e.querySelector(":scope > [data-nc-fx-fold]");if(l instanceof HTMLElement){let d=t.on===void 0?"":t.on?"On":"Off";l.hidden=!r,l.setAttribute("aria-label",`Expand ${t.title}${d?`, ${d.toLowerCase()}`:""}`),l.dataset.on=t.on===!0?"true":"false";let u=l.querySelector("[data-nc-fx-fold-state]");u&&(u.textContent=d,u.hidden=d==="");let c=l.querySelector("[data-nc-fx-fold-name]");c&&(c.textContent=t.title),Ft(l,t.foldHelp)}}function Ft(e,t){t?e.setAttribute("data-nc-help",t):e.removeAttribute("data-nc-help")}function wn(e){return e.replace(/["\\]/g,"\\$&")}function w1(e,t){for(let n of e.querySelectorAll("canvas")){if(!(n instanceof HTMLCanvasElement))continue;let a=t.find(r=>r.type==="canvas"&&r.id===n.dataset.ncId);a?.type==="canvas"&&Rf(n,a)}for(let n of e.querySelectorAll(".nc-eq"))n instanceof HTMLElement&&Xn(n);for(let n of e.querySelectorAll('.nc-ui-fx[data-nc-max="over"]'))n instanceof HTMLElement&&Rl(n);Cw(e)}var k1=Zt["toast-duration"];function x1({message:e,actionLabel:t}){return t?`${e}, ${t}`:String(e)}function $1(e,t,n,a){let r=l=>({top:l,bottom:l+n}),o=l=>e.some(d=>d&&d.bottom>l.top&&d.top<l.bottom),i=r(t-a-n);return o(i)?o(r(a))?"bottom":"top":"bottom"}function S1(e,t,n,a,r,o){let i=e.bottom+r,l=Math.max(o,Math.min(e.left,a-o-n.width));for(let d=!0,u=0;d&&u<8;u++){d=!1;for(let c of t)c&&c.bottom>i&&c.top<i+n.height&&c.right>l&&c.left<l+n.width&&(i=c.bottom+r,d=!0)}return{top:i,left:l}}var Wd="data-nc-ui-toast-live";function A1(e,t){let n=t.querySelector(`[${Wd}]`);return n||(n=e.createElement("div"),n.setAttribute(Wd,""),n.setAttribute("aria-live","polite"),n.setAttribute("aria-atomic","true"),n.setAttribute("role","status"),n.className="nc-ui-toast-live",t.appendChild(n)),n}function Ct({message:e,actionLabel:t,onAction:n,duration:a=k1,onClose:r,avoid:o=[],anchor:i,host:l,document:d=globalThis.document}={}){l=l??d.body;let u=d.defaultView??globalThis,c=d.createElement("div");c.className="nc-ui-toast",c.setAttribute("data-state","enter");let p=d.createElement("span");p.className="nc-ui-toast-message",p.textContent=e,c.appendChild(p);let f=null;t&&(f=d.createElement("button"),f.type="button",f.className="nc-ui-toast-action",f.textContent=t,c.appendChild(f)),l.appendChild(c);let y="open",g=_=>_&&typeof _.getBoundingClientRect=="function"?_.getBoundingClientRect():null,v=g(c),h=v?.height||44,b=u.getComputedStyle?.(c),$=Number.parseFloat(b?.getPropertyValue(be("toast-offset")))||16,k=Number.parseFloat(b?.getPropertyValue(be("toast-anchor-gap")))||8,M=g(i),x=u.innerHeight??0,m=o.map(g).filter(Boolean),w=M&&M.bottom>0&&M.top<x?S1(M,m,{width:v?.width||0,height:h},u.innerWidth??0,k,$):null;w&&w.top+h<=x?(c.setAttribute("data-placement","anchor"),c.style.top=`${w.top+(u.scrollY??0)}px`,c.style.left=`${w.left+(u.scrollX??0)}px`):c.setAttribute("data-placement",$1(m,x,h,$));let A=u.requestAnimationFrame?.bind(u)??(_=>setTimeout(_,16));A(()=>A(()=>{y==="open"&&c.setAttribute("data-state","open")})),A1(d,l).textContent=x1({message:e,actionLabel:t});let T,O,S=new Promise(_=>{O=_}),E=_=>{clearTimeout(T),T=setTimeout(()=>D("timeout"),_)},C=a,N=Date.now(),F=()=>{y==="open"&&(clearTimeout(T),C=Math.max(0,C-(Date.now()-N)))},K=()=>{y==="open"&&(N=Date.now(),E(C))};c.addEventListener("pointerenter",F),c.addEventListener("pointerleave",K),c.addEventListener("focusin",F),c.addEventListener("focusout",K),f?.addEventListener("click",()=>{if(y==="open")try{n?.()}finally{D("action")}}),Number.isFinite(a)&&E(a);function D(_="close"){if(y!=="open")return;y="closing",clearTimeout(T),c.setAttribute("data-state","closing"),r?.(_);let q=u.getComputedStyle?.(c),G=q?Math.max(0,...String(q.transitionDuration||"").split(",").map(oe=>Number.parseFloat(oe)*(oe.trim().endsWith("ms")?1:1e3)||0)):0,ce=()=>{y!=="gone"&&(y="gone",c.remove(),O(_))};c.addEventListener("transitionend",ce),setTimeout(ce,G+50)}return{el:c,close:D,closed:S}}var Qn="data-nc-help";function Ih(e,t,n,a=0,r=6,o=8){let i=e.top-r-t.height,l=i>=a+o?"above":"below",d=l==="above"?i:e.bottom+r,u=Math.max(o,Math.min(e.left,n-o-t.width));return{top:Math.round(d),left:Math.round(u),side:l}}var Fi=new WeakMap;function E1(e){let t=parseFloat(e.defaultView?.getComputedStyle(e.documentElement).getPropertyValue("--nc-host-top")??"");return Number.isFinite(t)?t:0}function M1({document:e=globalThis.document,delay:t=1e3}={}){if(!e)return{uninstall(){},hide(){}};let n=Fi.get(e);if(n)return n;let a=e.defaultView,r=null,o=null,i,l=!1,d,u=null,c=!1,p=0,f=()=>{clearTimeout(i),c&&!l&&(p=Date.now()+1500),c=!1,r&&(r.hidden=!0,delete r.dataset.pinned)},y=()=>{f(),clearTimeout(d),o=null,u=null,l=!1},g=(w,A)=>{clearTimeout(i),u=A;let T=Date.now()<p?Math.min(t,300):t;i=setTimeout(()=>{o===w&&w.isConnected&&!l&&b(w)&&(c=!0)},T)},v=w=>({x:Number(w.clientX)||0,y:Number(w.clientY)||0}),h=(w,A,T)=>!w||Math.hypot(w.x-A.x,w.y-A.y)>T,b=(w,A)=>{let T=A??w.getAttribute(Qn);if(!T)return!1;r||(r=e.createElement("div"),r.className="nc-ui-help",r.setAttribute("role","tooltip"),r.dataset.testid="nc-help",r.style.position="fixed",r.style.pointerEvents="none",r.style.zIndex="6",e.body.appendChild(r)),r.textContent=T,r.hidden=!1,r.style.visibility="hidden",r.style.top="0px",r.style.left="0px";let O=w.getBoundingClientRect(),S=Ih(O,{width:r.offsetWidth,height:r.offsetHeight},a.innerWidth,E1(e));return r.style.top=`${S.top}px`,r.style.left=`${S.left}px`,r.dataset.side=S.side,r.style.visibility="",!0},$=w=>{if(l||w.pointerType==="touch")return;let A=w.target&&w.target.closest?w.target.closest(`[${Qn}]`):null;A!==o&&(y(),!(!A||w.buttons)&&(o=A,g(A,v(w))))},k=w=>{if(l||w.pointerType==="touch"||!o)return;if(w.buttons){f(),u=null;return}let A=v(w);c?h(u,A,8)&&(f(),g(o,A)):h(u,A,4)&&g(o,A)},M=w=>{!l&&!w.relatedTarget&&y()},x=w=>{(l||w.key==="Escape")&&y()};e.addEventListener("pointerover",$),e.addEventListener("pointermove",k,{passive:!0}),e.addEventListener("pointerout",M),e.addEventListener("pointerdown",y,!0),e.addEventListener("keydown",x),a.addEventListener("scroll",y,!0),a.addEventListener("blur",y);let m={hide:y,pin(w,A,{ms:T=0}={}){return y(),!w||!w.isConnected||!b(w,A)?!1:(l=!0,r.dataset.pinned="",T>0&&(d=setTimeout(y,T)),!0)},uninstall(){y(),e.removeEventListener("pointerover",$),e.removeEventListener("pointermove",k),e.removeEventListener("pointerout",M),e.removeEventListener("pointerdown",y,!0),e.removeEventListener("keydown",x),a.removeEventListener("scroll",y,!0),a.removeEventListener("blur",y),r?.remove(),r=null,Fi.delete(e)}};return Fi.set(e,m),m}var Nh="(max-width: 768px)",T1='<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M2 3.25h12v1.5H2zM2 7.25h12v1.5H2zM2 11.25h12v1.5H2z"/></svg>',L1='button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',C1=0;function I1({panel:e,button:t,label:n="Menu",media:a=Nh}){let r=e.ownerDocument,o=r.defaultView??globalThis;e.classList.add("nc-page-menu"),e.id||(e.id=`nc-page-menu-${++C1}`);let i=t??r.createElement("button");t||(i.type="button",i.innerHTML=T1),i.classList.add("nc-page-menu-btn"),i.setAttribute("aria-label",n),i.setAttribute("aria-expanded","false"),i.setAttribute("aria-controls",e.id);let l=()=>e.hasAttribute("data-nc-open");function d(){l()||(e.setAttribute("data-nc-open",""),i.setAttribute("aria-expanded","true"),r.addEventListener("keydown",c,!0),r.addEventListener("pointerdown",p,!0),[...e.querySelectorAll(L1)].find(h=>!h.hidden&&h.getClientRects?.().length!==0)?.focus?.({preventScroll:!0}))}function u({focus:h}={}){if(!l())return;let b=e.contains(r.activeElement);e.removeAttribute("data-nc-open"),i.setAttribute("aria-expanded","false"),r.removeEventListener("keydown",c,!0),r.removeEventListener("pointerdown",p,!0),(h??b)&&i.focus?.({preventScroll:!0})}function c(h){h.key==="Escape"&&(h.preventDefault(),h.stopPropagation(),u({focus:!0}))}function p(h){let b=h.target;b instanceof o.Node&&(e.contains(b)||i.contains(b))||u({focus:!1})}let f=()=>l()?u({focus:!0}):d(),y=h=>{let b=h.target,$=b instanceof o.Element?b.closest("button"):null;!$||!e.contains($)||$.closest("[data-nc-menu-stay]")||u({focus:!0})};i.addEventListener("click",f),e.addEventListener("click",y);let g=o.matchMedia?.(a),v=()=>{g?.matches||u({focus:!1})};return g?.addEventListener?.("change",v),{button:i,panel:e,open:d,close:u,isOpen:l,destroy(){u({focus:!1}),i.removeEventListener("click",f),e.removeEventListener("click",y),g?.removeEventListener?.("change",v)}}}var Ol="netcomposer.rhythm.hidden.v1",Tt=new WeakMap;function Pi(){try{return globalThis.localStorage??null}catch{return null}}function Fh(e,t=Ol){try{let n=JSON.parse(e?.getItem(t)??"[]");return new Set(Array.isArray(n)?n.filter(a=>typeof a=="string"):[])}catch{return new Set}}function Yd(e,t,n,a=Ol){let r=Fh(e,a);n?r.add(t):r.delete(t);try{e?.setItem(a,JSON.stringify([...r]))}catch{}}function zl(e){let t=[...e.controls??[],...(e.sections??[]).flatMap(r=>r.controls)],n=[],a=r=>{if(n.push(r),r.type==="group")for(let o of r.controls)a(o);r.type==="fx"&&n.push(...r.controls,...r.more??[]),r.type==="strip"&&(n.push(...(r.sends??[]).map(o=>({...o,type:"knob",compact:!0}))),r.pan&&n.push(Fl(r)),r.trim&&n.push(Pl(r)))};for(let r of t)a(r);return n}function Ph(e,t){if(!(!e||!t))return zl(e).find(n=>n.id===t)}function N1(e){return`${`${e.layout??""}:${(e.sections??[]).map(t=>`${t.id}${t.panel?":panel":""}${t.area?`@${t.area}`:""}`).join(",")}`}#${zl(e).map(t=>t.type==="stepGrid"?`stepGrid:${t.id}:${t.rows.map(n=>`${n.id}/${n.steps.length}`).join(",")}${t.onMute?":m":""}${t.onSolo?":s":""}`:t.type==="moves"?`moves:${t.id}:${t.groups.map(n=>`${n.id}=${n.moves.map(a=>a.id).join("+")}`).join(",")}`:t.type==="padGrid"?`padGrid:${t.id}:${t.pads.length}:${t.columns??2}`:t.type==="slotRow"?`slotRow:${t.id}:${t.slots.length}${t.onSparkle?":spark":""}`:t.type==="button"?`button:${t.id}${t.onSparkle?":spark":""}`:t.type==="select"?`select:${t.id}:${t.options.map(n=>`${n.group?`${n.group}/`:""}${n.value}${n.disabled?"!":""}`).join(",")}`:t.type==="strip"?`strip:${t.id}:${t.channels??1}:${t.master?"master":""}:${t.onMute?"m":""}${t.onSolo?"s":""}${t.onRemove?"x":""}${t.onHacks?"h":""}${t.onFold?"f":""}${t.pan?`p=${t.pan.id}`:""}${t.trim?`t=${t.trim.id}`:""}:${(t.sends??[]).map(n=>n.id).join(",")}:${(t.ticks??[]).map(n=>`${n.label}@${n.value}`).join(",")}`:t.type==="group"?`group:${t.id}:${t.controls.map(n=>n.id).join(",")}`:t.type==="fx"?`fx:${t.id}:${t.depth}:${t.on===void 0?"":"sw"}${t.onFold?":fold":""}${t.onRemove?":x":""}:${t.controls.map(n=>n.id).join(",")}/${(t.more??[]).map(n=>n.id).join(",")}`:`${t.type}:${t.id}`).join("|")}`}function F1(e,t){if(!t.title)return;if(!t.panel){let o=document.createElement("h3");o.className="nc-ui-fx-name",o.textContent=t.title,e.append(o);return}let n=document.createElement("div");n.className="nc-panel-hd";let a=document.createElement("h3");a.className="nc-panel-title",a.textContent=t.title;let r=document.createElement("span");r.className="nc-panel-subject",r.dataset.ncPanelSubject="",n.append(a,r),e.append(n),Dh(e,t)}function Dh(e,t){if(!t.panel)return;let n=[...e.children].find(o=>o.classList.contains("nc-panel-hd")),a=n?.querySelector(".nc-panel-title"),r=n?.querySelector(".nc-panel-subject");a&&(a.textContent=t.title??""),r&&(r.textContent=t.subject??""),t.lane?e.dataset.ncLane=String(t.lane):delete e.dataset.ncLane}function P1(e){let t=e.closest?.(".nc-module");if(!(t instanceof HTMLElement))return;let n=Tt.get(t),a=e.getAttribute?.("data-nc-id")??e.closest?.("[data-nc-id]")?.getAttribute("data-nc-id");return Ph(n,a)}function D1(e,t,n){let a=t.sections??[{id:"main",controls:t.controls??[]}],r=N1(t);if(e.dataset.ncSignature===r){for(let o of a){let i=e.querySelector(`[data-nc-section="${Jd(o.id)}"]`);i&&Dh(i,o);for(let l of o.controls){let d=e.querySelector(`[data-nc-id="${Jd(l.id)}"]`);d instanceof Element&&ct(d,l)}i instanceof HTMLElement&&Ds(i,o,n)}return}e.dataset.ncSignature=r,e.replaceChildren(),t.layout==="console"?e.dataset.ncLayout="console":delete e.dataset.ncLayout;for(let o of a){let i=document.createElement("div");i.className="nc-section",i.dataset.ncSection=o.id,o.inset&&(i.dataset.ncInset="true"),o.area&&(i.dataset.ncArea=o.area),o.label&&(i.setAttribute("role","group"),i.setAttribute("aria-label",o.label)),o.panel&&(i.dataset.ncPanel="true",i.setAttribute("role","region"),o.title&&i.setAttribute("aria-label",o.title)),F1(i,o);let l=o.panel?document.createElement("div"):i;o.panel&&(l.className="nc-panel-body",i.append(l));for(let d of o.controls)l.append(vn(d,P1));e.append(i),Ds(i,o,n)}}function Rh(e,t,n){let a=t>0?Math.max(1,Math.ceil(e/t)):1,r=Number.isFinite(n)?Math.trunc(n):0;return{pages:a,page:Math.min(a-1,Math.max(0,r))}}var R1="(max-width: 768px)",Oh=new WeakMap;function Xd(e){let t=document.createElement("button");t.type="button",t.className="nc-fx-page-btn",t.dataset.ncFxPage=e;let n=e==="prev"?"Previous effects page":"Next effects page";t.setAttribute("aria-label",n),t.title=e==="prev"?"Previous page":"Next page";let a=document.createElement("span");return a.className="nc-fx-page-icon",a.setAttribute("aria-hidden","true"),t.append(a),t}function O1(e,t){let n=[...e.children].find(u=>u.classList.contains("nc-fx-pager"));if(n)return n;let a=document.createElement("div");a.className="nc-fx-pager",a.dataset.ncFxPager="",a.setAttribute("role","group"),a.setAttribute("aria-label","Effects pages");let r=Xd("prev"),o=Xd("next"),i=document.createElement("span");i.className="nc-fx-page-count",i.dataset.ncFxPageCount="",i.setAttribute("aria-hidden","true");let l=document.createElement("span");l.className="nc-ui-toast-live",l.dataset.ncFxPageLive="",l.setAttribute("aria-live","polite"),a.append(r,i,o,l);let d=(u,c)=>{let p=Oh.get(e);if(!p||c.getAttribute("aria-disabled")==="true")return;let f=e.querySelectorAll(":scope > .nc-ui-fx").length,{page:y}=Rh(f,p.pageSize,(t.pages.get(p.id)??0)+u);t.pages.set(p.id,y),p.onPage?.(y),Ds(e,{...p,page:y},t),c.getAttribute("aria-disabled")==="true"&&e.ownerDocument.activeElement===c&&(c===r?o:r).focus(),t.redraw()};return r.addEventListener("click",()=>d(-1,r)),o.addEventListener("click",()=>d(1,o)),e.prepend(a),a}function Ds(e,t,n){Oh.set(e,t);let a=[...e.querySelectorAll(":scope > .nc-ui-fx")],r=t.pageSize??0,{pages:o,page:i}=Rh(a.length,r,t.page??n.pages.get(t.id)??0);if(r>0&&n.pages.set(t.id,i),o<=1){for(let h of[...e.children])h.classList.contains("nc-fx-pager")&&h.remove();delete e.dataset.ncPaged;for(let h of a)delete h.dataset.ncOffPage;return}e.dataset.ncPaged="";let l=e.ownerDocument.defaultView?.matchMedia?.(R1).matches===!0,d=e.closest(".nc-module");a.forEach((h,b)=>{let $=Math.floor(b/r)!==i;if($?h.dataset.ncOffPage="":delete h.dataset.ncOffPage,$&&!l){let k=d instanceof HTMLElement?Tt.get(d):void 0;g1(h,Ph(k,h.dataset.ncId))}});let u=O1(e,n),c=u.querySelector('[data-nc-fx-page="prev"]'),p=u.querySelector('[data-nc-fx-page="next"]');c.setAttribute("aria-disabled",i===0?"true":"false"),p.setAttribute("aria-disabled",i===o-1?"true":"false");let f=u.querySelector("[data-nc-fx-page-count]"),y=`${i+1} / ${o}`;f.textContent!==y&&(f.textContent=y);let g=u.querySelector("[data-nc-fx-page-live]"),v=`Effects page ${i+1} of ${o}`;g.textContent!==v&&(g.textContent=v)}function Jd(e){return e.replace(/["\\]/g,"\\$&")}function z1(e,t=Ol){Mf();let n=document.createElement("section");n.className="nc nc-module",n.dataset.ncModule=e.id,n.dataset.ncOpen="true",n.dataset.ncPlace="adjacent",n.dataset.ncShade="1",e.lead&&(n.dataset.ncLead=""),e.compact&&(n.dataset.ncCompact="");let a=Fh(Pi(),t).has(e.id),r=document.createElement("header");r.className="nc-module-hd",r.dataset.ncRow="";let o=document.createElement("h2");o.className="nc-title",o.id=`${e.id}-title`;let i=document.createElement("span");i.className="nc-module-end";let l=document.createElement("button");l.type="button",l.className="nc-hide",l.dataset.ncHide="";let d=document.createElement("span");d.className="nc-index",d.dataset.ncIndex="";let u=xl({labelledBy:o.id,onChange:$=>(Tt.get(n)??e).onToggle?.($)});u.el.dataset.ncModuleSwitch="",i.append(u.el,l,d);let c=document.createElement("span");c.className="nc-snap-msg",c.dataset.ncStatus="",r.append(o,c,i);let p=document.createElement("div");p.className="nc-module-body",p.id=`${e.id}-body`;let f=document.createElement("button");f.type="button",f.className="nc-slim";let y=document.createElement("span");y.className="nc-slim-lines",f.append(y);let g=document.createElement("i");g.className="nc-token-probe",g.dataset.ncProbe="",n.append(g,r,p,f),n.setAttribute("aria-labelledby",o.id);let v=$=>{let k=Tt.get(n)??e;n.dataset.ncOpen=$?"false":"true",p.hidden=$,f.hidden=!$,l.textContent=$?"+":"−",l.setAttribute("aria-expanded",$?"false":"true"),l.setAttribute("aria-controls",p.id),l.setAttribute("aria-label",`${$?"Show":"Hide"} ${k.title}`),l.title=$?"Show":"Hide",$?n.dataset.ncSlim="":delete n.dataset.ncSlim};l.addEventListener("click",()=>{let $=n.dataset.ncOpen==="true";Yd(Pi(),(Tt.get(n)??e).id,$,t),v($),Rs(n.parentElement)}),f.addEventListener("click",()=>{Yd(Pi(),(Tt.get(n)??e).id,!1,t),v(!1),Rs(n.parentElement)});let h={pages:new Map,redraw:()=>b.redraw()},b={el:n,update($){Tt.set(n,$),$.compact?n.dataset.ncCompact="":delete n.dataset.ncCompact,o.textContent=$.title,c.textContent=$.status??"",$.status!==void 0?c.setAttribute("aria-live","polite"):c.removeAttribute("aria-live"),y.textContent=$.summary??$.title,u.el.hidden=$.on===void 0,u.set($.on===!0),$.on===!1?p.dataset.ncDim="true":delete p.dataset.ncDim,f.setAttribute("aria-label",`Show ${$.title}`),D1(p,$,h),v(p.hidden),b.redraw()},redraw(){let $=Tt.get(n);$&&w1(n,zl($))}};return Tt.set(n,e),v(a),b.update(e),typeof ResizeObserver<"u"&&new ResizeObserver(()=>b.redraw()).observe(n),kl(()=>b.redraw(),n.ownerDocument),b}function B1(e,t,n="adjacent"){Mf(e.ownerDocument),e.classList.add("nc-stack"),e.dataset.ncLayout=n==="stack"?"stack":"adjacent",e.replaceChildren();let a=n==="stack"?"stack":"adjacent";t.forEach((r,o)=>{let i=o%4+1;r.el.dataset.ncShade=String(i),r.el.dataset.ncPlace=a;let l=r.el.querySelector("[data-nc-index]");l&&(l.textContent=String(i).padStart(2,"0")),e.append(r.el),r.redraw()}),Rs(e)}function Rs(e){if(!(e instanceof HTMLElement))return;if(e.dataset.ncLayout!=="adjacent"){e.style.removeProperty("--astrid-cols"),delete e.dataset.ncStackLast;return}let t=[...e.children].filter(o=>o instanceof HTMLElement&&o.classList.contains("nc-module")),n=t.some(o=>o.hasAttribute("data-nc-lead")),a=t.map(o=>o.hasAttribute("data-nc-slim")?s("module-slim-column"):n?o.hasAttribute("data-nc-lead")?"minmax(0, var(--astrid-lead-fr, 30fr))":"minmax(0, var(--astrid-rest-fr, 23.333fr))":"minmax(0, 1fr)");e.style.setProperty("--astrid-cols",a.join(" "));let r=t.filter(o=>!o.hasAttribute("data-nc-slim"));n&&t.length===4&&r.length===4?e.dataset.ncStackLast="true":delete e.dataset.ncStackLast}const Ko="netcomposer.studio.instances.v1",Qd="netcomposer.studio.types-seen.v1",_1=["petra-rhythm","olive-bass"];function zh(e,t){return t===1?e:`${e}#${t}`}function Bl(e){const t=/^([a-z0-9][a-z0-9-]{0,47})(?:#([1-9][0-9]{0,2}))?$/.exec(e);if(!t?.[1])return null;const n=t[2]?Number(t[2]):1;return n===1&&t[2]?null:{type:t[1],n}}function q1(e,t){return t===1?e.name:`${e.name} ${t}`}function Sn(e,t,n){const a=q1(e,t),r=Bh(n,a);return{id:zh(e.id,t),type:e.id,n:t,name:r,src:e.src,...r!==a?{custom:!0}:{}}}const _l=20;function Bh(e,t){return typeof e!="string"?t:[...e.replace(/\s+/g," ").trim()].slice(0,_l).join("").trim()||t}function j1(e,t,n,a){return e.map(r=>{if(r.id!==t)return r;const o=a.find(i=>i.id===r.type);return o?Sn(o,r.n,n):r})}function _h(e,t,n){const a=new URLSearchParams({instance:String(e.n)});return t&&a.set("measure",""),n&&a.set("b",n),`${e.src}?${a.toString().replace(/=(&|$)/g,"$1")}`}function V1(e,t){const n=new Set(e.filter(r=>r.type===t.id).map(r=>r.n));let a=1;for(;n.has(a);)a++;return Sn(t,a)}function co(e){return e.filter(t=>t.available!==!1&&t.addOnly!==!0).map(t=>Sn(t,1))}function H1(e){return e.filter(t=>t.available!==!1&&(t.addOnly!==!0||t.inDefault===!0)).map(t=>Sn(t,1))}function U1(e,t){if(!Array.isArray(e))return co(t);const n=[];for(const a of e){const r=a&&typeof a=="object"?a:null,o=typeof a=="string"?a:r?.id;if(typeof o!="string")continue;const i=Bl(o),l=i&&t.find(d=>d.id===i.type&&d.available!==!1);!i||!l||n.some(d=>d.id===o)||n.push(Sn(l,i.n,r?.name))}return n.length>0||e.length===0?n:co(t)}function ql(){try{return globalThis.localStorage??null}catch{return null}}function G1(e,t=ql()){try{const n=t?.getItem(Ko);return n?U1(JSON.parse(n),e):co(e)}catch{return co(e)}}function K1(e,t,n=ql()){let a=_1;try{const i=JSON.parse(n?.getItem(Qd)??"null");Array.isArray(i)&&(a=i.filter(l=>typeof l=="string"))}catch{}const r=t.filter(i=>!a.includes(i.id)&&i.available!==!1);if(r.length===0)return[...e];const o=[...e];for(const i of r.filter(l=>l.addOnly!==!0))o.some(l=>l.type===i.id)||o.push(Sn(i,1));try{n?.setItem(Qd,JSON.stringify([...new Set([...a,...r.map(i=>i.id)])]))}catch{}return o.length!==e.length&&aa(o,n),o}function W1(e){return e.map(t=>t.custom?{id:t.id,name:t.name}:t.id)}function aa(e,t=ql()){try{t?.setItem(Ko,JSON.stringify(W1(e)))}catch{}}function Y1(e){const t=/^commit: ([0-9a-f]{7,40})\b/m.exec(e);return t?t[1].slice(0,12):null}function X1(e,t=1500){const n=new Map;return a=>{let r=n.get(a);if(!r){const o=e(`${a}BUILD.txt`,{cache:"no-cache"}).then(i=>i.ok?i.text():"").then(Y1,()=>null);r=Promise.race([o,new Promise(i=>setTimeout(()=>i(null),t))]),n.set(a,r)}return r}}function J1(e,t){const n=new Map;return(a,r)=>{const o=Bl(a),i=o?.type??a,l=r?.instance!==void 0?Number(r.instance):a.includes("#")?o?.n:void 0,d=e().filter(c=>c.instance.type===i);let u;if(l!==void 0&&Number.isInteger(l)&&l>=1)u=d.find(c=>c.instance.n===l);else{const c=d.filter(p=>{const f=p.window();return f!=null&&f!==n.get(p.instance.id)});u=c.find(p=>p.readyState?.()!=="complete")??c[0]??d[0]}if(!u){if(t.some(p=>p.id===i))return null;const c=l!==void 0?zh(i,l):a;return{id:c,name:c}}return n.set(u.instance.id,u.window()),{id:u.instance.id,name:u.instance.name}}}const Q1=2e4,Z1=500,ek={waiting:"Waiting",loading:"Loading…",starting:"Starting audio…",ready:"Ready",failed:"Didn't load"},tk=["ready","failed"];function nk(e){const t=e.map(c=>({id:c.id,brand:c.brand,name:c.name,state:"waiting",loaded:!1,attached:!1,holds:0})),n=new Set;let a=!1,r=[];const o=new Map,i=c=>t.find(p=>p.id===c),l=c=>tk.includes(c.state),d=()=>{if(!a&&t.every(l)){a=!0;const c=r;r=[];for(const p of c)p()}for(const c of t){if(!l(c))continue;const p=o.get(c.id);if(p){o.delete(c.id);for(const f of p)f()}}for(const c of[...n])try{c()}catch{}},u=c=>{if(a||l(c))return;const p=c.loaded&&c.attached&&c.holds===0?"ready":c.loaded||c.attached?"starting":c.state==="waiting"?"waiting":"loading";p!==c.state&&(c.state=p,d())};return{items:()=>t.map(c=>({id:c.id,brand:c.brand,name:c.name,state:c.state})),counts:()=>({done:t.filter(l).length,total:t.length}),settled:()=>a||t.every(l),whenSettled(){return a||t.every(l)?Promise.resolve():new Promise(c=>r.push(c))},whenDone(c){const p=i(c);return!p||a||l(p)?Promise.resolve():new Promise(f=>o.set(c,[...o.get(c)??[],f]))},requested(c){const p=i(c);!p||a||p.state!=="waiting"||(p.state="loading",d(),u(p))},loaded(c){const p=i(c);p&&(p.loaded=!0,u(p))},attached(c){const p=i(c);p&&(p.attached=!0,u(p))},hold(c){const p=i(c);if(!p||a)return()=>{};p.holds++,u(p);let f=!1;return()=>{f||(f=!0,p.holds--,u(p))}},fail(c){const p=i(c);!p||a||l(p)||(p.state="failed",d())},remove(c){const p=t.findIndex(y=>y.id===c);if(p<0||a)return;t.splice(p,1);const f=o.get(c);o.delete(c);for(const y of f??[])y();d()},onChange(c){return n.add(c),()=>n.delete(c)}}}function ak(e,t){return e.includes(t)?[t,...e.filter(n=>n!==t)]:[...e]}async function rk(e,t,n){for(let a=0;a<e.length;a++)a>0&&await n(),await t(e[a])}function ok(e=Z1,t=globalThis){return new Promise(n=>{typeof t.requestIdleCallback=="function"?t.requestIdleCallback(()=>n(),{timeout:e}):t.setTimeout(n,0)})}function ik(e,t){const n=new Set,a=new URL(t),r=/<(script|link)\b([^>]*)>/gi;for(const o of e.matchAll(r)){const i=(o[1]??"").toLowerCase(),l=o[2]??"",d=p=>new RegExp(`\\b${p}\\s*=\\s*("([^"]*)"|'([^']*)')`,"i").exec(l)?.slice(2).find(Boolean);let u;if(i==="script"&&/\btype\s*=\s*["']module["']/i.test(l)&&(u=d("src")),i==="link"){const p=(d("rel")??"").toLowerCase();(p==="modulepreload"||p==="stylesheet")&&(u=d("href"))}if(!u)continue;let c;try{c=new URL(u,a)}catch{continue}c.origin===a.origin&&n.add(c.href)}return[...n]}const Or="netcomposer.studio.pending-presets.v1",sk=3e3,lk=6e4;function Zd(e){return!!e&&typeof e=="object"&&typeof e.format=="string"&&"data"in e}function ck(e,t){return new Promise(n=>{const a=setTimeout(()=>n(void 0),t);e.then(r=>{clearTimeout(a),n(r)},()=>{clearTimeout(a),n(void 0)})})}function dk(e){const t=new Map,n=[],a=()=>{try{const i=JSON.parse(e()?.getItem(Or)??"{}"),l={};if(i&&typeof i=="object")for(const[d,u]of Object.entries(i))Zd(u)&&(l[d]=u);return l}catch{return{}}},r=i=>{try{const l=e();if(!l)return;Object.keys(i).length?l.setItem(Or,JSON.stringify(i)):l.removeItem(Or)}catch{}},o=async(i,l)=>{const d=a(),u=d[i];if(!u)return;delete d[i],r(d);let c=u.format===l.format;if(c)try{await l.set(u.data)}catch{c=!1}for(const p of n)p(i,c)};return{provide(i,l){!l||typeof l.get!="function"||typeof l.set!="function"||(t.set(i,l),o(i,l))},provided:()=>[...t.keys()],async collect(i,l=sk){const d={};return await Promise.all(i.map(async u=>{const c=t.get(u);if(!c)return;const p=await ck(Promise.resolve().then(()=>c.get()),l);p!=null&&(d[u]={format:c.format,...c.version!==void 0?{v:c.version}:{},data:p})})),d},stash(i){const l={};for(const[d,u]of Object.entries(i))Zd(u)&&(l[d]=u);r(l)},onApplied(i){n.push(i)},pending:()=>Object.keys(a()),peek:()=>a(),dropPending(){const i=Object.keys(a());return r({}),i}}}function uk(e,t,n=""){return n?`${e}@studio/${n}/${t}`:`${e}@studio/${t}`}const pk=1,fk=1;function hk(e,t=ke){if(!e||typeof e!="object")return null;const n=e;if(n.v!==fk||typeof n.type!="string")return null;const a=t.find(r=>r.id===n.type);return!a||a.available===!1||a.addOnly||a.sound===!1?null:a.id}const ke=[{id:"petra-rhythm",name:"Rhythm",src:"/rhythm/",brand:"PETRA",identity:"instrument-petra"},{id:"olive-bass",name:"Bass",src:"/bass/",brand:"OLIVE",identity:"instrument-olive"},{id:"astrid-synth",name:"Synth",src:"/synth/",brand:"ASTRID",identity:"instrument-astrid"},{id:"lucy",name:"Audio",src:"/lucy/",brand:"LUCY",identity:"instrument-lucy"},{id:"nyx",name:"Sampler",src:"/nyx/",brand:"NYX",identity:"instrument-nyx"},{id:"calliope",name:"Generator",src:"/calliope/",brand:"CALLIOPE",identity:"instrument-calliope",sound:!1},{id:"vane",name:"Arp",src:"/vane/",brand:"VANE",identity:"instrument-vane",sound:!1,noteTarget:!1,addOnly:!0},{id:"looper",name:"Looper",src:"/looper/",brand:"LUPA",identity:"instrument-looper",sound:!1,single:!0,noteTarget:!1,addOnly:!0,inDefault:!0},{id:"lfo",name:"LFO",src:"/lfo/",brand:"LFO",identity:"instrument-looper",sound:!1,single:!0,noteTarget:!1,addOnly:!0},{id:"aria",name:"Situation",src:"/aria/",brand:"ARIA",identity:"instrument-aria",sound:!1,single:!0,noteTarget:!1}],uo=[...ke];function mk(e,t,n={}){const a=n.instruments??ke;return{version:pk,...n.syncScope?{syncScope:n.syncScope}:{},...n.fxWorklet?{fxWorklet:n.fxWorklet}:{},...n.grab?{grab:n.grab}:{},...n.play?{play:n.play}:{},...n.countIn?{countIn:n.countIn}:{},...n.record?{record:{available:n.record.available,onAvailable:n.record.onAvailable,ask:n.record.ask,cancel:n.record.cancel,undo:n.record.undo,onStatus:n.record.onStatus},recorder:{handle:n.record.handle,status:n.record.status,tap:n.record.tap,tapAll:n.record.tapAll}}:{},attach(r,o){if(typeof r!="string"||r.length===0||r.length>64)return null;const i=n.resolve?n.resolve(r,o):{id:r,name:a.find(h=>h.id===r)?.name??r};if(!i)return null;const l=i.id.split("#")[0],u=a.find(h=>h.id===l)?.sound===!1?e.createGain():t.attach(i.id,i.name),c=i.id;n.attached?.(c);const p=n.presets,f=n.share?.host(c),y=n.picker?.host(c),g=n.notes?.host(c),v=n.situation?.host(c);return{ctx:e,output:u,...n.mapper===void 0?{}:{mapper:n.mapper},instance:c,storageKey:h=>uk(h,c,n.generation?.()??""),...n.legacyCopy?.()===!1?{legacyCopy:!1}:{},...n.holdFirstPlay?{holdFirstPlay:()=>n.holdFirstPlay?.(c)??(()=>{})}:{},...p?{providePreset:h=>p.provide(c,h)}:{},...f?{audioReceivers:f.audioReceivers,sendAudio:f.sendAudio,onAudio:f.onAudio,reveal:f.reveal}:{},...y?{pickerTarget:y.pickerTarget}:{},...g?{notesIn:g.notesIn,notesSource:g.notesSource,notesTakeBack:g.notesTakeBack,notesSwitch:g.notesSwitch,notesOut:g.notesOut,onPlayed:g.onPlayed}:{},...n.keys?{studioKey:h=>n.keys?.press(c,h)===!0,claimKeys:(h,b)=>Array.isArray(h)?n.keys?.claim(c,h,b)??(()=>{}):()=>{}}:{},...n.playKeys?{playKeys:h=>Array.isArray(h)?n.playKeys?.declare(c,h)??(()=>{}):()=>{},onStudioTyping:h=>typeof h=="function"?n.playKeys?.onTyping(h)??(()=>{}):()=>{}}:{},...n.metronome?{metronome:gk(n.metronome,c)}:{},...n.readout?{readout:(h,b)=>n.readout?.set(c,h,b)}:{},...n.studioTransport?{studioTransport:n.studioTransport}:{},...n.sounds?{onSound:h=>typeof h=="function"?n.sounds?.listen(c,h)??(()=>{}):()=>{}}:{},...n.midi?{midiIn:(h,b)=>typeof h=="function"?n.midi?.declare(c,h,{keys:b?.keys!==!1,pads:b?.pads===!0})??(()=>{}):()=>{}}:{},...n.chip?{chip:h=>n.chip?.(c,h&&typeof h=="object"?h:null)}:{},...v?{situationIn:v.situationIn,situationSource:v.situationSource,situationSources:v.situationSources,onSituationSources:v.onSituationSources}:{},...n.clock?{clock:n.clock()}:{},...n.targets?{notesTargets:()=>n.targets?.list()??[],onNotesTargets:h=>typeof h=="function"?n.targets?.listen(h)??(()=>{}):()=>{}}:{},...n.show?{showInstance:h=>typeof h=="string"&&n.show?.(h)}:{},...n.sends?{mixSends:h=>typeof h=="string"?n.sends?.get(h)??null:null,setMixSends:(h,b)=>{if(typeof h!="string"||!b||typeof b!="object")return;const $=x=>typeof x=="number"&&Number.isFinite(x)?Math.max(0,Math.min(1,x)):void 0,k=$(b.a),M=$(b.b);k===void 0&&M===void 0||n.sends?.set(h,{...k!==void 0?{a:k}:{},...M!==void 0?{b:M}:{}})}}:{},...n.lfos?(()=>{const h=n.lfos;return{globalLfos:()=>h.get(),onGlobalLfos:b=>typeof b=="function"?h.listen(b):()=>{},reportLfoUse:b=>h.report(c,b),setGlobalLfos:b=>h.set(b),lfoUsers:()=>h.users().map(b=>({...b,name:n.nameOf?.(b.instance)??b.instance})),onLfoUsers:b=>typeof b=="function"?h.listenUsers(b):()=>{}}})():{},...n.inserts?{mixInserts:h=>typeof h=="string"?n.inserts?.get(h)??null:null,setMixInsert:(h,b,$,k)=>typeof h=="string"&&typeof b=="string"&&typeof $=="string"&&typeof k=="number"&&Number.isFinite(k)?n.inserts?.set(h,b,$,k)??null:null,onMixInserts:h=>typeof h=="function"?n.inserts?.listen(h)??(()=>{}):()=>{}}:{},...n.add?{addInstrument:h=>{const b=hk(h,a);return b===null?null:n.add?.(b)??null}}:{}}}}}function gk(e,t){return{prefs:()=>e.prefs(),set:n=>e.set(n&&typeof n=="object"?n:{}),want:n=>e.want(t,n===!0),active:()=>e.active(),onChange:n=>typeof n=="function"?e.onChange(n):()=>{}}}const eu=16,bk=30;function yk(e){if(!e||typeof e!="object")return null;const t=e,n=Array.isArray(t.beats)?t.beats.slice(0,eu+1):[],a=t.until;if(n.length<1||n.length>eu||!n.every(l=>typeof l=="number"&&Number.isFinite(l))||n.some((l,d)=>d>0&&l<=n[d-1]))return null;const r=n[0],o=n[n.length-1];if(typeof a!="number"||!Number.isFinite(a)||a<=o||a-r>bk)return null;const i=Array.isArray(t.accents)?t.accents:[];return{beats:[...n],accents:n.map((l,d)=>i[d]===!0),until:a}}function vk(e,t){if(t>=e.until)return null;let n=-1;for(;n+1<e.beats.length&&e.beats[n+1]<=t;)n++;return{n:e.beats.length-Math.max(0,n),accent:n>=0&&e.accents?.[n]===!0}}function wk(e,t){return t===null?e:`${t} · ${e}`}function kk(e){let t=0;for(const n of e)Number.isFinite(n)&&n>t&&(t=n);return Math.round(t)}function xk(e){const t=e.doc??document,n=t.createElement("div");n.className="count-in",n.hidden=!0,n.setAttribute("role","status");const a=t.createElement("span");a.className="count-in-who";const r=t.createElement("span");r.className="count-in-n",n.append(a,r);const o=t.title,i=new Map;let l=!1;const d=()=>{const c=e.now();for(const[k,M]of i)c>=M.until&&i.delete(k);const[p,f]=[...i][0]??[],y=f?vk(f,c):null;if(!p||!y){n.hidden=!0,delete n.dataset.accent,t.title=o,l=!1;return}n.hidden=!1;const g=e.clearOf?.()??[],v=`${kk(g.map(k=>k.getBoundingClientRect().bottom))}px`;n.style.getPropertyValue("--count-in-top")!==v&&n.style.setProperty("--count-in-top",v);const h=e.labelOf(p);a.textContent!==h&&(a.textContent=h);const b=String(y.n);r.textContent!==b&&(r.textContent=b),n.toggleAttribute("data-accent",y.accent),n.setAttribute("aria-label",`${h} count-in ${b}`);const $=wk(o,y.n);t.title!==$&&(t.title=$),requestAnimationFrame(d)},u=()=>{l||(l=!0,requestAnimationFrame(d))};return{el:n,api:{show(c,p){if(typeof c!="string"||!c)return;const f=yk(p);f&&(i.set(c,f),u())},clear(c){i.delete(c)&&u()}}}}const $k=1e4;function Sk(e=$k,t=globalThis){const n=new Set;let a=[];const r=()=>{if(n.size>0)return;const o=a;a=[];for(const i of o)i()};return{hold(){const o={};n.add(o);const i=t.setTimeout(()=>l(),e),l=()=>{n.delete(o)&&(t.clearTimeout(i),r())};return l},get count(){return n.size},idle(){return n.size===0?Promise.resolve():new Promise(o=>a.push(o))}}}const Ak=["C","C♯","D","D♯","E","F","F♯","G","G♯","A","A♯","B"],ma=(e,t)=>t.map(([n,a,r,o])=>({id:n,name:a,intervals:r,category:e,symbol:o})),qh=[...ma("Essential",[["major","Major",[0,4,7],""],["minor","Minor",[0,3,7],"m"],["diminished","Diminished",[0,3,6],"dim"],["augmented","Augmented",[0,4,8],"aug"],["sus2","Sus2",[0,2,7],"sus2"],["sus4","Sus4",[0,5,7],"sus4"],["power","Power Chord",[0,7,12],"5"],["major-6","Major 6",[0,4,7,9],"6"],["minor-6","Minor 6",[0,3,7,9],"m6"]]),...ma("Seventh",[["major-7","Major 7",[0,4,7,11],"maj7"],["minor-7","Minor 7",[0,3,7,10],"m7"],["dominant-7","Dominant 7",[0,4,7,10],"7"],["minor-major-7","Minor-Major 7",[0,3,7,11],"m(maj7)"],["half-diminished-7","Half-Diminished 7",[0,3,6,10],"m7b5"],["diminished-7","Diminished 7",[0,3,6,9],"dim7"],["augmented-major-7","Augmented Major 7",[0,4,8,11],"aug(maj7)"],["augmented-7","Augmented 7",[0,4,8,10],"aug7"],["7sus4","7sus4",[0,5,7,10],"7sus4"]]),...ma("Extended",[["add9","Add9",[0,4,7,14],"add9"],["minor-add9","Minor Add9",[0,3,7,14],"m(add9)"],["major-9","Major 9",[0,4,7,11,14],"maj9"],["minor-9","Minor 9",[0,3,7,10,14],"m9"],["dominant-9","Dominant 9",[0,4,7,10,14],"9"],["6-9","6/9",[0,4,7,9,14],"6/9"],["minor-6-9","Minor 6/9",[0,3,7,9,14],"m6/9"],["major-7-sharp11","Major 7#11",[0,4,7,11,18],"maj7#11"],["minor-11","Minor 11",[0,3,7,10,14,17],"m11"],["dominant-11","Dominant 11",[0,4,7,10,14,17],"11"],["9sus4","9sus4",[0,5,7,10,14],"9sus4"],["major-13","Major 13",[0,4,7,11,14,21],"maj13"],["minor-13","Minor 13",[0,3,7,10,14,17,21],"m13"],["dominant-13","Dominant 13",[0,4,7,10,14,21],"13"]]),...ma("Altered",[["7b9","7b9",[0,4,7,10,13],"7b9"],["7-sharp9","7#9",[0,4,7,10,15],"7#9"],["7b5","7b5",[0,4,6,10],"7b5"],["7-sharp5","7#5",[0,4,8,10],"7#5"],["7b9-sharp5","7b9#5",[0,4,8,10,13],"7b9#5"],["7-sharp9-b5","7#9b5",[0,4,6,10,15],"7#9b5"],["7alt","7alt",[0,4,10,13,15,18,20],"7alt"],["major-7b5","Major 7b5",[0,4,6,11],"maj7b5"],["minor-7b9","Minor 7b9",[0,3,7,10,13],"m7b9"]]),...ma("Experimental",[["quartal-3","Quartal 3",[0,5,10]," Quartal 3"],["quartal-4","Quartal 4",[0,5,10,15]," Quartal 4"],["quartal-5","Quartal 5",[0,5,10,15,20]," Quartal 5"],["quintal-3","Quintal 3",[0,7,14]," Quintal 3"],["quintal-4","Quintal 4",[0,7,14,21]," Quintal 4"],["chromatic-cluster","Chromatic Cluster",[0,1,2]," Chromatic Cluster"],["whole-tone-cluster","Whole-Tone Cluster",[0,2,4,6]," Whole-Tone Cluster"],["minor-second-cluster","Minor-Second Cluster",[0,1,5,7]," Minor-Second Cluster"],["major-second-stack","Major-Second Stack",[0,2,4,7,9]," Major-Second Stack"],["lydian-stack","Lydian Stack",[0,2,4,6,7,11]," Lydian Stack"],["major-pentatonic","Major Pentatonic",[0,2,4,7,9]," Major Pentatonic"],["minor-pentatonic","Minor Pentatonic",[0,3,5,7,10]," Minor Pentatonic"],["in-sen","In-sen",[0,1,5,7,10]," In-sen"],["whole-tone","Whole-Tone Collection",[0,2,4,6,8,10]," Whole-Tone"]])],jh=new Map(qh.map(e=>[e.id,e])),Di={Major:"major",Minor:"minor",Diminished:"diminished",Augmented:"augmented",Sus2:"sus2",Sus4:"sus4","Major 7th":"major-7","Minor 7th":"minor-7","Dominant 7th":"dominant-7"};function Ek(e){if(typeof e!="string")return"major";if(jh.has(e))return e;if(Di[e])return Di[e];const t=a=>a.trim().toLowerCase().replace(/[\s_-]+/g,""),n=t(e);return Object.entries(Di).find(([a])=>t(a)===n)?.[1]??qh.find(a=>t(a.name)===n||t(a.id)===n)?.id??"major"}function jl(e){return jh.get(Ek(e))}const Os=(e,t,n)=>Math.max(t,Math.min(n,Math.round(Number.isFinite(e)?e:t)));function Vh(e){if(!e.length)return[];const t=Math.min(...e),n=Math.max(...e),a=Math.ceil(-t/12),r=Math.floor((127-n)/12);if(a>r)throw new RangeError("Voicing spans more than the supported MIDI range.");const o=Math.max(a,Math.min(r,0))*12;return e.map(i=>i+o)}function Mk(e,t,n=0,a="compact"){const o=jl(t).intervals.map(l=>Os(e,0,127)+l);for(let l=0;l<Os(n,0,o.length-1);l++){const d=o.shift(),u=o[o.length-1];o.push(d+Math.ceil((u-d+1)/12)*12)}const i={compact:0,wide:1,wider:2,maximum:4}[a]??0;return Vh(o.map((l,d)=>l+12*Math.floor(d*i/Math.max(1,o.length-1))))}function Tk(e,t=1){return[...new Set(Array.from({length:Os(t,1,4)},(n,a)=>e.map(r=>r+a*12)).flat().filter(n=>n>=0&&n<=127))]}function Lk(e,t){const n=[...new Set(e)].sort((o,i)=>o-i),a=n.length;if(a<2)return n;const r=[...n,...n.slice(1,-1).reverse()];switch(t){case"down":return n.reverse();case"up-down":return r;case"down-up":return r.map(o=>n[a-1-n.indexOf(o)]);case"up-down-repeat":return[...n,...[...n].reverse()];case"as-played":return[...new Set(e)];case"outside-in":{const o=[];for(let i=0,l=a-1;i<=l;i++,l--)o.push(n[i]),i!==l&&o.push(n[l]);return o}case"inside-out":return n.map((o,i)=>({note:o,i})).sort((o,i)=>Math.abs(o.i-(a-1)/2)-Math.abs(i.i-(a-1)/2)||o.i-i.i).map(o=>o.note);case"pendulum":{const o=Math.floor((a-1)/2);return[...r.slice(o),...r.slice(0,o)]}case"blossom-up":case"blossom-down":{const o=Math.floor((a-1)/2),i=t==="blossom-up"?1:-1,l=[n[o]];for(let d=1;l.length<a;d++)for(const u of[o+i*d,o-i*d])u>=0&&u<a&&l.push(n[u]);return l}case"low-and-up":case"low-and-down":case"hi-and-up":case"hi-and-down":{const o=t.startsWith("low"),i=o?n[0]:n[a-1],l=o?n.slice(1):n.slice(0,-1);return t.endsWith("down")&&l.reverse(),l.flatMap(d=>[i,d])}default:return n}}const Ck=16,zs={hits:5,steps:8,rotate:0};function Hh(e){const t=(a,r)=>typeof a=="number"&&Number.isFinite(a)?Math.round(a):r,n=Math.max(1,Math.min(Ck,t(e?.arpSteps,zs.steps)));return{steps:n,hits:Math.max(0,Math.min(n,t(e?.arpHits,zs.hits))),rotate:(t(e?.arpRotate,0)%n+n)%n}}function Uh(e,t){return((Math.floor(t)+e.rotate)%e.steps+e.steps)%e.steps*e.hits%e.steps<e.hits}function Ik(e,t){let n=Math.floor(t/e.steps)*e.hits;for(let a=t-t%e.steps;a<t;a++)Uh(e,a)&&n++;return n}const Nk=1592598566;function Fk(e){let t=(Math.imul(e^Nk,2654435761)^2246822507)>>>0;return t=Math.imul(t^t>>>16,2146121005),t=Math.imul(t^t>>>15,2221713035),((t^t>>>16)>>>0)/2**32}const tu=new Map;function Pk(e,t){if(e<2)return 0;const n=Math.max(0,Math.floor(t));let a=tu.get(e);(!a||a.step>n)&&(a={step:0,pos:0});let{step:r,pos:o}=a;for(;r<n;r++){const i=Fk(r+1);o=(o+(i<.5?1:i<.75?0:e-1))%e}return tu.set(e,{step:r,pos:o}),o}function Dk(e,t,n,a=zs,r=Math.random){if(t<1)return null;const o=i=>(Math.floor(i)%t+t)%t;if(e==="random")return Math.min(t-1,Math.max(0,Math.floor(r()*t)));if(e==="walk")return Pk(t,n);if(e==="euclidean"){const i=Hh({arpHits:a.hits,arpSteps:a.steps,arpRotate:a.rotate}),l=Math.max(0,Math.floor(n));return Uh(i,l)?o(Ik(i,l)):null}return o(n)}const Vl=[{id:"off",num:0,name:"Off — chord",description:"No arp: the chord plays together"},{id:"up",num:1,name:"Up",description:"Low to high, then again"},{id:"down",num:2,name:"Down",description:"High to low, then again"},{id:"up-down",num:3,name:"Up/Down",description:"Up then down, ends not repeated"},{id:"up-down-repeat",num:4,name:"Up/Down Repeat",description:"Up then down, ends repeated"},{id:"random",num:5,name:"Random",description:"Any note each step"},{id:"as-played",num:6,name:"As Played",description:"The order the keys were pressed"},{id:"outside-in",num:7,name:"Outside-In",description:"Lowest, highest, then inward"},{id:"inside-out",num:8,name:"Inside-Out",description:"From the middle outward, lower first"},{id:"pendulum",num:9,name:"Pendulum",description:"From the lower middle, swing between the ends"},{id:"blossom-up",num:10,name:"Blossom Up",description:"From center, spiral up"},{id:"blossom-down",num:11,name:"Blossom Down",description:"From center, spiral down"},{id:"low-and-up",num:12,name:"Low&Up",description:"Low pedal, others ascending"},{id:"low-and-down",num:13,name:"Low&Down",description:"Low pedal, others descending"},{id:"hi-and-up",num:14,name:"Hi&Up",description:"High pedal, others ascending"},{id:"hi-and-down",num:15,name:"Hi&Down",description:"High pedal, others descending"},{id:"walk",num:16,name:"Walk",description:"Next 50%, repeat 25%, back 25%"},{id:"euclidean",num:17,name:"Euclidean",description:"Hits spread evenly over Steps, rests between"},{id:"down-up",num:18,name:"Down/Up (legacy)",description:"Down then up, ends not repeated",legacy:!0}];new Set(Vl.map(e=>e.id));new Map(Vl.map(e=>[e.num,e.id]));Vl.map(e=>({value:e.id,label:e.name}));const Gh=[{id:"block",label:"Block",kind:"repeat"},{id:"walk-up",label:"Inversion walk · up",kind:"repeat"},{id:"walk-down",label:"Inversion walk · down",kind:"repeat"},{id:"walk-up-down",label:"Inversion walk · up-down",kind:"repeat"},{id:"walk-random",label:"Inversion walk · random",kind:"repeat"},{id:"oom-pah",label:"Oom-pah",kind:"bar"},{id:"alberti",label:"Alberti",kind:"repeat"},{id:"pulse",label:"Pulse + accents",kind:"repeat"},{id:"charleston",label:"Charleston",kind:"bar"},{id:"skank",label:"Skank",kind:"bar"},{id:"house",label:"House stab",kind:"bar"},{id:"montuno",label:"Montuno",kind:"bar"},{id:"push",label:"Push",kind:"bar"},{id:"strum",label:"Strum",kind:"bar"},{id:"drift",label:"Voicing drift",kind:"repeat"}];Gh.map(e=>e.id);const nu=e=>Gh.find(t=>t.id===e)?.kind??"repeat",Rk=15,Ok=40,Ye=e=>[...e].sort((t,n)=>t-n);function Kh(e,t){const n=Ye(e);for(let a=0;a<t;a++){const r=n.shift(),o=n[n.length-1]??r;n.push(r+Math.ceil((o-r+1)/12)*12)}return n}const wr=e=>Kh(e,1);function zk(e,t){const n=e[0];return n-((n-t)%12+12)%12}function Bk(e,t){const n=Ye(e);if(n.length<3)return n;switch((t%4+4)%4){case 1:return Ye([n[0],...n.slice(2),n[1]+12]);case 2:return Ye([n[0],...n.slice(3),n[1]+12,n[2]+12]);case 3:return Ye([n[0]-12,n[2],n[1]+12,...n.slice(3).map(r=>r+12)]);default:return n}}function _k(e,t,n,a=Math.random){const r=Math.max(1,Math.min(t,3)),o=Math.max(0,Math.floor(n));switch(e){case"walk-down":return(r-o%r)%r;case"walk-up-down":{if(r<2)return 0;const i=2*r-2,l=o%i;return l<r?l:i-l}case"walk-random":return Math.min(r-1,Math.floor(a()*r));default:return o%r}}function qk(e,t,n,a,r=Math.random){const o=Ye(t);if(!o.length)return{notes:[],velocity:1};switch(e){case"block":return{notes:o,velocity:1};case"walk-up":case"walk-down":case"walk-up-down":case"walk-random":return{notes:Kh(o,_k(e,o.length,n,r)),velocity:.9};case"alberti":return{notes:[[o[0],o[2]??o[o.length-1],o[1]??o[0],o[2]??o[o.length-1]][(Math.floor(n)%4+4)%4]],velocity:.85};case"pulse":{const i=Math.abs(a/2-Math.round(a/2))<1e-6;return{notes:o,velocity:i?1:.45}}case"drift":return{notes:Bk(o,n),velocity:.9};default:return null}}function jk(e,t,n,a,r=t){const o=Ye(t);if(!o.length)return[];const i=(d,u,c,p)=>d.map(f=>({step:f,len:u,notes:c,velocity:p})),l=zk(o,n);switch(e){case"oom-pah":return[...i([0],3,[l-12],1),...i([4],2,wr(o),.75),...i([8],3,[l-12],1),...i([12],2,wr(o),.75)];case"charleston":return i([0,6],2,o,.9);case"skank":return i([4,12],1,wr(o),.9);case"house":return i([2,6,10,14],1,wr(o),.9);case"montuno":{const d=l+(a[1]??4),u=l+(a[2]??7),c=a[3]!==void 0&&a[3]<12?l+a[3]:l+12,p=[l,l+12],f=[d,u];return[[0,p],[3,f],[5,p],[6,f],[8,[u,c]],[10,p],[13,f],[14,[u,l+12]]].map(([y,g])=>({step:y,len:1,notes:Ye(g),velocity:.85}))}case"push":return[...i([0],6,o,.9),...i([6],2,o,.9),{step:14,len:2,notes:Ye(r),velocity:.9,next:!0}];case"strum":{const d=[...o,o[0]+12];return[{step:0,len:3.5,notes:d,velocity:.95,strum:"down"},{step:8,len:3.5,notes:d,velocity:.75,strum:"up"}]}default:return[]}}function Vk(e,t,n){const a=n==="down"?Ye(e):Ye(e).reverse(),r=Math.max(0,Math.min(Ok,t))/1e3;return a.map((o,i)=>({midi:o,offset:i*r}))}const au=e=>Math.abs(e-Math.round(e))<1e-6?"down":"up";function Hk(e){const t=new Set(e.map(o=>(o%12+12)%12)),n=o=>t.has(o);let a;const r=n(3)&&!n(4);return r&&n(6)&&n(9)?a=[14]:r&&n(6)?a=[17]:n(4)&&n(8)&&!n(7)?a=[14]:n(4)&&n(10)?a=[14,21]:n(4)?a=[14,18,21]:n(3)?a=[14,17]:n(5)||n(2)?a=[14,21]:a=[14],a.filter(o=>!n(o%12))}function Uk(e,t,n,a=Math.random){const r=Hk(n);if(!r.length||!e.length)return null;const o=(t+r[Math.min(r.length-1,Math.floor(a()*r.length))])%12,i=Math.max(...e),l=i+1+((o-(i+1))%12+12)%12;return l<=127?l:null}function Bs(e,t,n=0,a="compact"){const r=t.map(l=>Math.max(0,Math.min(127,Math.round(e)))+l),o=Math.max(0,Math.min(r.length-1,Math.round(n)||0));for(let l=0;l<o;l++){const d=r.shift(),u=r[r.length-1];r.push(d+Math.ceil((u-d+1)/12)*12)}const i={compact:0,wide:1,wider:2,maximum:4}[a]??0;return Vh(r.map((l,d)=>l+12*Math.floor(d*i/Math.max(1,r.length-1))))}function Gk(e,t){const n=Ye(e),a=Ye(t);if(n.length===a.length)return n.reduce((o,i,l)=>o+Math.abs(i-a[l]),0);const r=(o,i)=>Math.min(...i.map(l=>Math.abs(l-o)));return n.reduce((o,i)=>o+r(i,a),0)+a.reduce((o,i)=>o+r(i,n),0)}function Kk(e,t,n,a,r,o="compact",i){const l=Bs(t,n,i??r,o);if(!e||!e.length)return l;let d=l,u=1/0,c=1/0;const p=i!==void 0?[i]:n.map((f,y)=>y);for(const f of p)for(const y of[-24,-12,0,12]){const g=Bs(t,n,f,o).map(b=>b+y);if(g[0]<a-7||g[0]>a+12||g[0]<0||g[g.length-1]>127)continue;const v=Gk(g,e),h=Math.abs(g.reduce((b,$)=>b+$,0)/g.length-e.reduce((b,$)=>b+$,0)/e.length);(v<u-1e-9||Math.abs(v-u)<1e-9&&h<c-1e-9)&&(d=g,u=v,c=h)}return d}const Wk={"Pop / Rock":"Pop",Blues:"Blues",Jazz:"Jazz","Soul / R&B / Neo-soul":"Soul",Gospel:"Gospel","EDM / House / Trance":"EDM","Cinematic / Ambient":"Cinematic","Latin / Flamenco":"Latin","Lo-fi / Chill":"Lo-fi",Modal:"Modal"},I=(e,t,n,a=1,r={})=>({degree:e,chord:t,numeral:n,bars:a,...r}),J="major",Re="minor",Q="dominant-7",le="minor-7",Be="major-7",Ri="half-diminished-7",Oi="diminished-7",ne=(e,t,n,a,r,o)=>({id:e,group:t,name:n,level:a,tonality:r,chords:o,short:Wk[t]}),ru=e=>[I(0,Q,"I7"),I(e==="IV7"?5:0,Q,e),I(0,Q,"I7"),I(0,Q,"I7"),I(5,Q,"IV7"),I(5,Q,"IV7"),I(0,Q,"I7"),I(0,Q,"I7"),I(7,Q,"V7"),I(5,Q,"IV7"),I(0,Q,"I7"),I(7,Q,"V7")],Wh=[ne("pop-1-5-6-4","Pop / Rock","I–V–vi–IV",1,"major",[I(0,J,"I"),I(7,J,"V"),I(9,Re,"vi"),I(5,J,"IV")]),ne("pop-6-4-1-5","Pop / Rock","vi–IV–I–V",1,"major",[I(9,Re,"vi"),I(5,J,"IV"),I(0,J,"I"),I(7,J,"V")]),ne("pop-50s","Pop / Rock","I–vi–IV–V · 50s",1,"major",[I(0,J,"I"),I(9,Re,"vi"),I(5,J,"IV"),I(7,J,"V")]),ne("rock-1-b7-4","Pop / Rock","I–♭VII–IV",2,"mixolydian",[I(0,J,"I"),I(10,J,"♭VII"),I(5,J,"IV",2)]),ne("pop-canon","Pop / Rock","Canon · 8 chords",2,"major",[I(0,J,"I",.5),I(7,J,"V",.5),I(9,Re,"vi",.5),I(4,Re,"iii",.5),I(5,J,"IV",.5),I(0,J,"I",.5),I(5,J,"IV",.5),I(7,J,"V",.5)]),ne("blues-12","Blues","12-bar",1,"blues",ru("I7")),ne("blues-12-quick","Blues","12-bar quick change",2,"blues",ru("IV7")),ne("blues-minor","Blues","Minor blues",2,"minor",[I(0,le,"i7"),I(0,le,"i7"),I(0,le,"i7"),I(0,le,"i7"),I(5,le,"iv7"),I(5,le,"iv7"),I(0,le,"i7"),I(0,le,"i7"),I(8,Q,"♭VI7"),I(7,Q,"V7"),I(0,le,"i7"),I(7,Q,"V7")]),ne("blues-jazz","Blues","Jazz blues",3,"blues",[I(0,Q,"I7"),I(5,Q,"IV7"),I(0,Q,"I7"),I(7,le,"v7",.5),I(0,Q,"I7",.5),I(5,Q,"IV7"),I(6,Oi,"♯iv°7"),I(0,Q,"I7"),I(9,Q,"VI7"),I(2,le,"ii7"),I(7,Q,"V7"),I(0,Q,"I7",.5),I(9,Q,"VI7",.5),I(2,le,"ii7",.5),I(7,Q,"V7",.5)]),ne("jazz-2-5-1","Jazz","ii–V–I",1,"major",[I(2,le,"ii7"),I(7,Q,"V7"),I(0,Be,"Imaj7",2)]),ne("jazz-2-5-1-minor","Jazz","ii–V–i minor",2,"minor",[I(2,Ri,"iiø7"),I(7,"7b9","V7♭9"),I(0,"minor-6","i6",2)]),ne("jazz-rhythm","Jazz","I–vi–ii–V · rhythm changes",2,"major",[I(0,Be,"Imaj7",.5),I(9,le,"vi7",.5),I(2,le,"ii7",.5),I(7,Q,"V7",.5)]),ne("jazz-turnaround","Jazz","iii–VI–ii–V turnaround",2,"major",[I(4,le,"iii7",.5),I(9,Q,"VI7",.5),I(2,le,"ii7",.5),I(7,Q,"V7",.5)]),ne("jazz-autumn","Jazz","Autumn cycle",3,"minor",[I(5,le,"iv7"),I(10,Q,"♭VII7"),I(3,Be,"♭IIImaj7"),I(8,Be,"♭VImaj7"),I(2,Ri,"iiø7"),I(7,"7b9","V7♭9"),I(0,le,"i7",2)]),ne("jazz-giant-steps","Jazz","Giant Steps cycle",3,"major",[I(0,Be,"Imaj7",.5),I(3,Q,"♭III7",.5),I(8,Be,"♭VImaj7",.5),I(11,Q,"VII7",.5),I(4,Be,"IIImaj7"),I(10,le,"♭vii7",.5),I(3,Q,"♭III7",.5),I(8,Be,"♭VImaj7",.5),I(11,Q,"VII7",.5),I(4,Be,"IIImaj7",.5),I(7,Q,"V7",.5),I(0,Be,"Imaj7"),I(6,le,"♯iv7",.5),I(11,Q,"VII7",.5)]),ne("soul-dorian-vamp","Soul / R&B / Neo-soul","Dorian vamp i7–IV7",1,"dorian",[I(0,le,"i7"),I(5,Q,"IV7")]),ne("soul-4-3-2-1","Soul / R&B / Neo-soul","IVmaj7–iii7–ii7–Imaj7",2,"major",[I(5,Be,"IVmaj7"),I(4,le,"iii7"),I(2,le,"ii7"),I(0,Be,"Imaj7")]),ne("soul-two-of-us","Soul / R&B / Neo-soul","Just the Two of Us",3,"major",[I(5,Be,"IVmaj7"),I(4,Q,"III7"),I(9,le,"vi7"),I(7,le,"v7",.5),I(0,Q,"I7",.5)]),ne("soul-2-5-1-ext","Soul / R&B / Neo-soul","ii9–V13sus–Imaj9",3,"major",[I(2,"minor-9","ii9"),I(7,"9sus4","V13sus",1,{intervals:[0,5,7,10,14,21],symbol:"13sus4"}),I(0,"major-9","Imaj9",2)]),ne("gospel-1-4-1-dim","Gospel","1–4–1 passing dim",2,"major",[I(0,J,"I"),I(5,J,"IV",.5),I(6,Oi,"♯iv°7",.5)]),ne("gospel-7-3-6","Gospel","7–3–6",3,"major",[I(11,Ri,"viiø7"),I(4,Q,"III7"),I(9,le,"vi7",2)]),ne("gospel-1-17-4-dim","Gospel","I–I7–IV–♯iv°–I/V",3,"major",[I(0,J,"I",.5),I(0,Q,"I7",.5),I(5,J,"IV",.5),I(6,Oi,"♯iv°7",.5),I(0,J,"I/V",2,{inversion:2})]),ne("edm-epic","EDM / House / Trance","i–VI–III–VII · epic",1,"minor",[I(0,Re,"i"),I(8,J,"VI"),I(3,J,"III"),I(10,J,"VII")]),ne("edm-1-7-6-7","EDM / House / Trance","i–VII–VI–VII",1,"minor",[I(0,Re,"i"),I(10,J,"VII"),I(8,J,"VI"),I(10,J,"VII")]),ne("house-organ","EDM / House / Trance","House organ i7–iv7",1,"minor",[I(0,le,"i7"),I(5,le,"iv7")]),ne("trance-1-6-7-5","EDM / House / Trance","Trance i–VI–VII–v",2,"minor",[I(0,Re,"i"),I(8,J,"VI"),I(10,J,"VII"),I(7,Re,"v")]),ne("cine-minor-plagal","Cinematic / Ambient","Minor plagal iv–i",1,"minor",[I(5,Re,"iv"),I(0,Re,"i")]),ne("cine-hero","Cinematic / Ambient","Hero I–♭VI–♭VII–I",2,"major",[I(0,J,"I"),I(8,J,"♭VI"),I(10,J,"♭VII"),I(0,J,"I")]),ne("cine-mediant","Cinematic / Ambient","Mediant I–III",2,"major",[I(0,J,"I"),I(4,J,"III")]),ne("cine-lydian","Cinematic / Ambient","Lydian I–II",2,"lydian",[I(0,J,"I"),I(2,J,"II")]),ne("latin-andalusian","Latin / Flamenco","Andalusian i–♭VII–♭VI–V",1,"minor",[I(0,Re,"i"),I(10,J,"♭VII"),I(8,J,"♭VI"),I(7,J,"V")]),ne("latin-montuno","Latin / Flamenco","Montuno i–iv–V7",1,"minor",[I(0,Re,"i"),I(5,Re,"iv"),I(7,Q,"V7",2)]),ne("latin-bossa","Latin / Flamenco","Bossa Imaj7–II7–ii7–V7",2,"major",[I(0,Be,"Imaj7",2),I(2,Q,"II7",2),I(2,le,"ii7"),I(7,Q,"V7")]),ne("lofi-2-5-1-6","Lo-fi / Chill","ii9–V9–Imaj9–vi9",2,"major",[I(2,"minor-9","ii9"),I(7,"dominant-9","V9"),I(0,"major-9","Imaj9"),I(9,"minor-9","vi9")]),ne("lofi-4-3-6","Lo-fi / Chill","IVmaj7–iii7–vi7",2,"major",[I(5,Be,"IVmaj7"),I(4,le,"iii7"),I(9,le,"vi7",2)]),ne("modal-dorian","Modal","Dorian i–IV",1,"dorian",[I(0,Re,"i"),I(5,J,"IV")]),ne("modal-mixolydian","Modal","Mixolydian I–♭VII",1,"mixolydian",[I(0,J,"I"),I(10,J,"♭VII")]),ne("modal-phrygian","Modal","Phrygian i–♭II",1,"phrygian",[I(0,Re,"i"),I(1,J,"♭II")])];Wh.map(e=>e.id);const Yk=e=>Wh.find(t=>t.id===e)??null;function zi(e,t,n,a=0){const r=Yk(e);if(!r)return null;const o=(n+1)*12+t;return r.chords.map((i,l)=>{const d=jl(i.chord),u=i.intervals??d.intervals,c=(t+i.degree)%12;return{index:l,root:o+i.degree,rootPc:c,chord:d.id,intervals:u,numeral:i.numeral,name:`${Ak[c]}${i.symbol??d.symbol}`,bars:a>0?a:i.bars,...i.inversion!==void 0?{inversion:i.inversion}:{}}})}const Xk=e=>e.reduce((t,n)=>t+n.bars,0),Jk=(e,t)=>e.slice(0,t).reduce((n,a)=>n+a.bars,0);function ou(e,t){const n=Xk(e),a=(t%n+n)%n;let r=0;for(let o=0;o<e.length;o++){if(a<r+e[o].bars-1e-9)return{chord:e[o],index:o,position:a,total:n};r+=e[o].bars}return{chord:e[e.length-1],index:e.length-1,position:a,total:n}}const Qk=16,Zk=()=>Array.from({length:Qk},()=>null),ex=["off","single","chord","random"],tx=e=>ex.includes(e),nx={mode:"single",note:0,octave:3,octaveRange:2,chord:"minor-7",inversion:0,interval:4,gate:75,arp:"off",arpOctaves:1,arpSpread:"compact",arpHits:5,arpSteps:8,arpRotate:0,chordStyle:"block",voiceLeading:"fixed",strum:0,tension:0,chordProgression:"off",progressionBars:0,favoriteChords:[],chordPads:Zk(),chordPadMode:"pad"};function iu(e,t,n=Math.random){if(e.mode==="off")return[];const a=Math.min(127,Math.max(0,(e.octave+1)*12+e.note));if(e.mode==="single")return[a];if(e.mode==="random"){const d=Math.min(127,(e.octave+1)*12),u=Math.min(127,d+e.octaveRange*12-1);return[d+Math.floor(n()*(u-d+1))]}const r=Mk(a,e.chord,e.inversion,e.arpSpread);if(e.arp==="off")return r;const o=Tk(r,e.arpOctaves),i=Lk(o,e.arp),l=Dk(e.arp,i.length,t,Hh(e),n);return l===null?[]:[i[l]]}function su(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}const ax=[{id:"sine",label:"Sine",short:"Sine"},{id:"triangle",label:"Triangle",short:"Triangle"},{id:"saw-up",label:"Saw up",short:"Saw up"},{id:"saw-down",label:"Saw down",short:"Saw down"},{id:"square",label:"Square",short:"Square"},{id:"random-hold",label:"Random S&H",short:"S&H"},{id:"random-smooth",label:"Random smooth",short:"Smooth"}],rx=[{beats:.25,label:"1/16"},{beats:.5,label:"1/8"},{beats:1,label:"1/4"},{beats:2,label:"1/2"},{beats:4,label:"1 bar"},{beats:8,label:"2 bars"},{beats:16,label:"4 bars"},{beats:32,label:"8 bars"},{beats:64,label:"16 bars"}],ox=[{value:"off",label:"Off",beats:0},{value:"bar",label:"1 bar",beats:4},{value:"1/2",label:"1/2",beats:2},{value:"1/4",label:"1/4",beats:1},{value:"1/8",label:"1/8",beats:.5},{value:"1/16",label:"1/16",beats:.25},{value:"1/32",label:"1/32",beats:.125},{value:"1/8T",label:"1/8 triplet",beats:1/3},{value:"1/16T",label:"1/16 triplet",beats:1/6}],ix=.01,sx=20,_s={v:1,lfos:[{wave:"sine",mode:"hz",hz:.25,syncBeats:16,grid:"off",amount:1,offset:0},{wave:"triangle",mode:"sync",hz:.5,syncBeats:16,grid:"off",amount:1,offset:0},{wave:"random-hold",mode:"hz",hz:1.2,syncBeats:4,grid:"off",amount:1,offset:0},{wave:"random-smooth",mode:"sync",hz:.1,syncBeats:64,grid:"off",amount:1,offset:0}]},Bi=(e,t,n,a)=>typeof e=="number"&&Number.isFinite(e)?Math.max(t,Math.min(n,e)):a;function lu(e){const t=e&&typeof e=="object"?e:{},n=Array.isArray(t.lfos)?t.lfos:[];return{v:1,lfos:_s.lfos.map((a,r)=>{const o=n[r]&&typeof n[r]=="object"?n[r]:{};return{wave:ax.some(i=>i.id===o.wave)?o.wave:a.wave,mode:o.mode==="sync"||o.mode==="hz"?o.mode:a.mode,hz:Bi(o.hz,ix,sx,a.hz),syncBeats:rx.some(i=>i.beats===o.syncBeats)?o.syncBeats:a.syncBeats,grid:ox.some(i=>i.value===o.grid)?o.grid:a.grid,amount:Bi(o.amount,0,1,1),offset:Bi(o.offset,-1,1,0)}})}}function lx(e,t,{octave:n}={}){if(t==="chord")return e.map(o=>({...o,role:"chord"}));const a=new Map;for(const o of e)a.set(o.hit,[...a.get(o.hit)??[],o]);const r=[];for(const o of a.values()){const i=o[0],l=Math.max(...o.map(d=>d.velocity));if(t==="top"){const d=o.reduce((u,c)=>c.note>u.note?c:u);r.push({...d,role:"top",offsetSec:0,velocity:l})}else{const d=n===void 0?i.root:Math.min(127,Math.max(0,(n+1)*12+(i.root%12+12)%12));r.push({...i,note:d,role:"root",offsetSec:0,velocity:l})}}return r}function cx(e,t){return t.direction&&t.strumMs>0&&e.length>1?Vk(e,t.strumMs,t.direction):e.map(n=>({midi:n,offset:0}))}function dx(e,t=0){return cx(e.notes,e).map(({midi:n,offset:a})=>({note:n,velocity:e.velocity,startBeat:e.beat,lengthBeats:e.spanBeats*e.gate,role:e.role,offsetSec:a,spanBeats:e.spanBeats,gate:e.gate,hit:t,root:e.root}))}const cu=(e,t,n)=>Math.min(n,Math.max(t,e)),ux=1e-9;function px(e,t){return t>0?Math.ceil(e/t-ux)*t:e}const du=(e,t)=>({from:e,origin:t,jump:null,last:null,lastKey:"",pushedTo:-1,bar:{bar:NaN,settings:null,hits:[]}});class Hl{step=0;grid={origin:0,index:0,interval:16};comp=du(0,0);read;random;chordRandom;bpb;serial=0;constructor(t,n={}){this.read=typeof t=="function"?t:()=>t,this.random=n.random??Math.random,this.chordRandom=n.chordRandom??Math.random,this.bpb=n.beatsPerBar??(()=>4)}get settings(){return this.read()}beatsPerBar(){return Math.max(1,this.bpb())}beatInBar(t){const n=this.beatsPerBar();return(t%n+n)%n}start(t,{join:n=!1}={}){const a=this.settings.interval,r=4/a,o=n?px(t,r):t;this.grid={origin:o,index:0,interval:a},this.step=Math.max(0,Math.round(o/r));const i=this.beatsPerBar();return this.comp=du(o,n?0:Math.floor(t/i+1e-9)*i),o}clone(t={}){const n=new Hl(t.settings??this.read,{random:t.random??this.random,chordRandom:t.chordRandom??this.chordRandom,beatsPerBar:t.beatsPerBar??this.bpb});n.step=this.step,n.grid={...this.grid},n.serial=this.serial;const a=this.comp;return n.comp={...a,jump:a.jump?{...a.jump}:null,last:a.last?[...a.last]:null,bar:{...a.bar}},n}resetGrid(){this.grid={origin:0,index:0,interval:this.settings.interval}}nextBeat(){return this.grid.origin+this.grid.index*4/this.grid.interval}stepBeats(){return 4/this.grid.interval}followInterval(){const t=this.settings.interval;t!==this.grid.interval&&(this.grid={origin:this.nextBeat(),index:0,interval:t})}skipTo(t){const n=Math.max(0,Math.ceil((t-this.nextBeat())/this.stepBeats()-1e-9));return this.grid.index+=n,this.step+=n,n}advance(){this.grid.index++}advanceStep(){this.step++}applyJump(t){const n=this.comp.jump;n&&t>=n.at-1e-9&&(this.comp.origin=n.origin,this.comp.jump=null)}plainChord(){const t=this.settings;return t.chordStyle==="block"&&t.chordProgression==="off"&&!(t.strum>0)&&!(t.tension>0)}barStyleActive(){const t=this.settings;return t.mode==="chord"&&t.arp==="off"&&!this.plainChord()&&nu(t.chordStyle)==="bar"}stepHit(t){const n=this.settings,a=this.stepBeats();if(n.mode==="chord"&&!this.plainChord()){if(n.arp!=="off"){const c=this.chordAt(t),p={...n,chord:c.chord,note:c.rootPc,octave:Math.floor(c.root/12)-1,...c.inversion!==void 0?{inversion:c.inversion}:{}},f=iu(p,this.step,this.random);return this.step++,f.length?this.hit(t,a,f,1,null,c,!1,"arp"):null}if(nu(n.chordStyle)==="bar")return this.step++,null;const l=this.chordAt(t),d=this.voicingFor(l),u=qk(n.chordStyle,d,this.step,this.beatInBar(t),this.chordRandom);return this.step++,!u||!u.notes.length?null:this.hit(t,a,u.notes,u.velocity,au(this.beatInBar(t)),l,!0,"chord")}if(!tx(n.mode))return this.step++,null;const r=iu(n,this.step,this.random);if(this.step++,!r.length)return null;const o=n.mode==="chord",i=o?Math.min(127,Math.max(0,(n.octave+1)*12+n.note)):r[0];return{beat:t,spanBeats:a,gate:cu(n.gate/100,.1,1),velocity:1,notes:r,kind:"plain",direction:null,strumMs:0,chord:o?this.plainChordAt():null,root:i,role:o?n.arp==="off"?"chord":"arp":"note"}}hit(t,n,a,r,o,i,l,d){const u=this.settings,c=[...a];if(l&&u.tension>0&&this.chordRandom()*100<u.tension){const f=Uk(c,i.rootPc,i.intervals,this.chordRandom);f!==null&&c.push(f)}const p=u.chordStyle==="strum"&&o?u.strum>0?u.strum:Rk:u.strum;return{beat:t,spanBeats:n,gate:cu(u.gate/100,.1,1),velocity:r,notes:c,kind:"comp",direction:o,strumMs:p,chord:i,root:i.root,role:d}}progressionOrigin(t){const n=this.comp.jump;return n&&t>=n.at-1e-9?n.origin:this.comp.origin}plainChordAt(){const t=this.settings,n=jl(t.chord);return{index:0,root:(t.octave+1)*12+t.note,rootPc:t.note,chord:n.id,intervals:n.intervals,name:"",numeral:"",bars:1}}chordAt(t){const n=this.settings,a=zi(n.chordProgression,n.note,n.octave,n.progressionBars);return a?.length?ou(a,(t+1e-6-this.progressionOrigin(t))/this.beatsPerBar()).chord:this.plainChordAt()}voicingFor(t){const n=this.settings,a=t.inversion??Math.min(Math.max(0,n.inversion|0),t.intervals.length-1),r=`${t.root}|${t.intervals.join(",")}|${a}|${n.voiceLeading}|${n.arpSpread}`;if(this.comp.last&&r===this.comp.lastKey)return this.comp.last;const o=n.voiceLeading==="smooth"?Kk(this.comp.last,t.root,t.intervals,(n.octave+1)*12+n.note,a,n.arpSpread,t.inversion):Bs(t.root,t.intervals,a,n.arpSpread);return this.comp.last=o,this.comp.lastKey=r,o}compBar(t){const n=this.comp.bar,a=this.settings;if(n.bar===t&&n.settings===a)return n.hits;const r=a,o=this.beatsPerBar(),i=r.chordStyle,l=this.chordAt(t*o),d=this.voicingFor(l);let u=d;if(i==="push"){const p=this.chordAt((t+1)*o);if(`${p.root}|${p.intervals.join(",")}`!=`${l.root}|${l.intervals.join(",")}`){const f={last:this.comp.last,key:this.comp.lastKey};u=this.voicingFor(p),this.comp.last=f.last,this.comp.lastKey=f.key}}let c=jk(i,d,l.rootPc,l.intervals,u).filter(p=>p.step/4<o-1e-9);return i==="push"&&this.comp.pushedTo===t&&(c=c.filter(p=>p.step!==0)),this.comp.bar={bar:t,settings:a,hits:c},c}barFrom(){return this.comp.from}catchUpBars(t){this.comp.from=t}syncBars(){this.comp.from=this.nextBeat()}barHits(t,n=()=>!1){const a=this.settings,r=this.beatsPerBar(),o=[];for(let i=0;i<128;i++){const l=Math.floor(this.comp.from/r+1e-9),u=this.compBar(l).find(y=>l*r+y.step/4>=this.comp.from-1e-9);if(!u){this.comp.from=(l+1)*r;continue}const c=l*r+u.step/4;if(!t(c))break;if(this.comp.from=c+1e-6,n())continue;const p=u.next&&a.chordStyle==="push"?u.len+6:u.len;u.next&&(this.comp.pushedTo=l+1);const f=this.chordAt(u.next?(l+1)*r:c);o.push(this.hit(c,p/4,u.notes,u.velocity,u.strum??au(this.beatInBar(c)),f,!0,"chord"))}return o}chordPosition(t){const n=this.settings;if(n.mode!=="chord")return null;const a=zi(n.chordProgression,n.note,n.octave,n.progressionBars);if(!a?.length)return null;const r=ou(a,(t+1e-6-this.progressionOrigin(t))/this.beatsPerBar());return{index:r.index,bar:Math.floor(r.position+1e-9)+1,bars:r.total}}jumpToChord(t,n){const a=this.settings,r=zi(a.chordProgression,a.note,a.octave,a.progressionBars);if(!r?.length||t<0||t>=r.length)return!1;const o=this.beatsPerBar(),i=Math.max(n,this.nextBeat(),this.comp.from),l=Math.ceil(i/o-1e-9)*o;return this.comp.jump={at:l,origin:l-Jk(r,t)*o},!0}window(t,{muted:n=()=>!1}={}){const a=[];this.followInterval(),this.applyJump(this.nextBeat());for(let o=0;o<4096;o++){const i=this.nextBeat();if(!(i<t))break;if(n())this.advanceStep();else{const l=this.stepHit(i);l&&a.push(l)}this.advance()}this.barStyleActive()?a.push(...this.barHits(o=>o<t,n)):this.syncBars();const r=[];for(const o of a)r.push(...dx(o,++this.serial));return r.sort((o,i)=>o.startBeat-i.startBeat)}}const qe=1,po=1024,fx=48,Yh=128,uu=40,pu=64,qs=8,fu=16,fo=1024,Xh=16,Ul=255,hx=["chord","root","top"],mx=["chord","root","top","arp","note"],hu=24,mu=-60,gx=["ask","armed","recording","cancel","quiet","added","undo","undone"],gu=9999,Cn=256,bu=2,kr=128,Jh=64,js=24,yu=4,vu=64;function bx(e){let t=null;for(const n of e){if(!(n.type==="note"&&n.on||n.type==="sound"))continue;const r={beat:n.beat,stopped:n.stopped===!0,pattern:n.type==="note"&&n.pattern===!0};(!t||r.beat<t.beat)&&(t=r)}return t}function yx(e,t,n,a,r){return`${e}|${t}|${n}|${a}|${r}`}function _i(e,t,n,a,r={}){const o=new Map;return lx(n,a,r).map(i=>{const l=o.get(i.hit)??0;return o.set(i.hit,l+1),{...i,id:yx(e,t,i.role,i.hit,l),source:e}})}const Ga=e=>typeof e=="object"&&e!==null,_e=e=>typeof e=="string"&&e.length>0&&e.length<=Yh,ve=e=>typeof e=="number"&&Number.isFinite(e);function wu(e){return Ga(e)?_e(e.id)?_e(e.source)?!Number.isInteger(e.note)||e.note<0||e.note>127?"note must be a whole number 0–127":!ve(e.velocity)||e.velocity<0||e.velocity>1?"velocity must be 0–1":ve(e.startBeat)?!ve(e.lengthBeats)||e.lengthBeats<0?"bad lengthBeats":!ve(e.spanBeats)||e.spanBeats<=0?"bad spanBeats":!ve(e.gate)||e.gate<=0||e.gate>1?"gate must be above 0, at most 1":!ve(e.offsetSec)||Math.abs(e.offsetSec)>2?"bad offsetSec":typeof e.role!="string"||!mx.includes(e.role)?"bad role":Number.isInteger(e.hit)?!Number.isInteger(e.root)||e.root<0||e.root>127?"bad root":e.slice!==void 0&&!Qh(e.slice)?`slice must be a whole number 0–${Ul}`:null:"bad hit":"bad startBeat":"bad source":"bad id":"not an object"}const Qh=e=>Number.isInteger(e)&&e>=0&&e<=Ul,vx=e=>Number.isInteger(e)&&e>=1&&e<=Xh;function Zh(e){return Ga(e)?_e(e.id)?ve(e.beat)?e.type==="slot"?!Number.isInteger(e.slot)||e.slot<1||e.slot>fu?`slot must be a whole number 1–${fu}`:null:e.type==="chordPad"?e.pad!==null&&!vx(e.pad)?`pad must be a whole number 1–${Xh}, or null`:null:e.type==="take"?_e(e.take)?!ve(e.lengthBeats)||e.lengthBeats<=0||e.lengthBeats>Cn?`lengthBeats must be above 0, at most ${Cn}`:e.gain!==void 0&&(!ve(e.gain)||e.gain<0||e.gain>bu)?`gain must be 0–${bu}`:e.offsetBeats!==void 0&&(!ve(e.offsetBeats)||e.offsetBeats<0||e.offsetBeats>=e.lengthBeats)?"offsetBeats must be from 0, below lengthBeats":e.peaks!==void 0&&!(Array.isArray(e.peaks)&&e.peaks.length<=kr&&e.peaks.every(t=>ve(t)&&t>=0&&t<=1))?`peaks must be at most ${kr} values 0–1`:e.normalize!==void 0&&typeof e.normalize!="boolean"?"normalize must be true or false":e.normalizeDb!==void 0&&(!ve(e.normalizeDb)||e.normalizeDb<mu||e.normalizeDb>hu)?`normalizeDb must be ${mu}–${hu}`:null:"bad take":e.type==="lap"?!ve(e.lengthBeats)||e.lengthBeats<=0||e.lengthBeats>Cn?`lengthBeats must be above 0, at most ${Cn}`:null:e.type==="voice"?typeof e.state!="string"||!gx.includes(e.state)?"bad voice state":e.lengthBeats!==void 0&&(!ve(e.lengthBeats)||e.lengthBeats<=0||e.lengthBeats>Cn)?`lengthBeats must be above 0, at most ${Cn}`:e.state==="armed"&&e.lengthBeats===void 0?"an armed voice pass needs lengthBeats":e.pass!==void 0&&!(Number.isInteger(e.pass)&&e.pass>=1&&e.pass<=gu)?`pass must be a whole number 1–${gu}`:e.take!==void 0&&!_e(e.take)?"bad take":(e.state==="undo"||e.state==="undone")&&e.take===void 0?"undo needs its take":e.peaks!==void 0&&!(Array.isArray(e.peaks)&&e.peaks.length<=kr&&e.peaks.every(t=>ve(t)&&t>=0&&t<=1))?`peaks must be at most ${kr} values 0–1`:null:e.type==="param"?typeof e.param!="string"||!wx.test(e.param)?`param must be 1–${Jh} letters, digits, '.', '-' or '_'`:ku(e.value)?e.label!==void 0&&!xu(e.label)?`label must be 1–${js} characters`:e.text!==void 0&&!xu(e.text)?`text must be 1–${js} characters`:e.from!==void 0&&!ku(e.from)?"from must be 0–1":e.glide!==void 0&&(!ve(e.glide)||e.glide<=0||e.glide>yu)?`glide must be above 0, at most ${yu} beats`:null:"value must be 0–1":"bad type":"bad beat":"bad id":"not an object"}const wx=new RegExp(`^[A-Za-z0-9._-]{1,${Jh}}$`),ku=e=>ve(e)&&e>=0&&e<=1,xu=e=>typeof e=="string"&&e.length>0&&e.length<=js;function kx(e){if(!Ga(e))return"not an object";if(e.type==="sound")return _e(e.id)?ve(e.beat)?e.stopped!==void 0&&e.stopped!==!0?"stopped must be true when present":null:"bad beat":"bad id";if(e.type!=="note")return Zh(e);if(!_e(e.id))return"bad id";if(!ve(e.beat))return"bad beat";if(typeof e.on!="boolean")return"on must be true or false";if(e.pattern!==void 0&&e.pattern!==!0)return"pattern must be true when present";if(e.stopped!==void 0&&e.stopped!==!0)return"stopped must be true when present";if(e.pattern===!0&&e.stopped===!0)return"a pattern note plays on a running clock";if(e.form!==void 0&&(e.pattern!==!0||typeof e.form!="string"||!e.form.length||e.form.length>vu))return`form is 1–${vu} characters, on a pattern note only`;if(!Number.isInteger(e.note)||e.note<0||e.note>127)return"note must be a whole number 0–127";if(e.on){if(!ve(e.velocity)||e.velocity<=0||e.velocity>1)return"velocity must be above 0, at most 1";if(e.slice!==void 0&&!Qh(e.slice))return`slice must be a whole number 0–${Ul}`;if(e.name!==void 0&&(typeof e.name!="string"||!e.name.length||e.name.length>uu))return`name must be 1–${uu} characters`}else if(e.velocity!==void 0||e.slice!==void 0||e.name!==void 0)return"an off has no velocity, slice or name";return null}function $u(e,t){if(!Array.isArray(e))return"events must be a list";if(e.length>po)return`more than ${po} events`;for(let n=0;n<e.length;n++){const a=t(e[n]);if(a)return`event ${n}: ${a}`}return null}function xx(e){if(!Ga(e))return"not an object";if(e.v!==qe)return`version ${String(e.v)} is not ${qe}`;if(e.kind==="notes"){if(!_e(e.source))return"bad source";if(!Array.isArray(e.events))return"events must be a list";if(e.events.length>po)return`more than ${po} events`;for(let t=0;t<e.events.length;t++){const n=wu(e.events[t]);if(n)return`event ${t}: ${n}`;if(e.events[t].source!==e.source)return`event ${t}: from another source`}return null}if(e.kind==="audition"){if(!_e(e.source))return"bad source";if(!Array.isArray(e.events))return"events must be a list";if(e.events.length>pu)return`more than ${pu} notes`;if(!ve(e.holdSec)||e.holdSec<=0||e.holdSec>qs)return`holdSec must be above 0, at most ${qs}`;for(let t=0;t<e.events.length;t++){const n=wu(e.events[t]);if(n)return`event ${t}: ${n}`;if(e.events[t].source!==e.source)return`event ${t}: from another source`}return null}if(e.kind==="played")return _e(e.source)?$u(e.events,kx):"bad source";if(e.kind==="controls")return _e(e.source)?$u(e.events,Zh):"bad source";if(e.kind==="off")return _e(e.source)?["stop","removed","off","restart"].includes(e.reason)?e.atBeat!==void 0&&!ve(e.atBeat)?"bad atBeat":null:"bad reason":"bad source";if(e.kind==="release"){if(!_e(e.source))return"bad source";if(!Array.isArray(e.ids))return"ids must be a list";if(e.ids.length>fo)return`more than ${fo} ids`;for(let t=0;t<e.ids.length;t++)if(!_e(e.ids[t]))return`id ${t}: bad id`;return null}if(e.kind==="routes"){if(!Array.isArray(e.routes)||e.routes.length>64)return"routes must be a list (at most 64)";for(const t of e.routes){if(!Ga(t)||!_e(t.source)||typeof t.name!="string"||t.name.length>Yh)return"bad route";if(!hx.includes(t.role))return"bad route role";if(t.octave!==void 0&&!(Number.isInteger(t.octave)&&t.octave>=-1&&t.octave<=9))return"bad route octave";if(t.transpose!==void 0&&!(Number.isInteger(t.transpose)&&Math.abs(t.transpose)<=fx))return"bad route transpose";if(t.layer!==void 0&&typeof t.layer!="boolean")return"bad route layer"}return null}return"unknown kind"}const Su=e=>({id:e.id,source:e.source,note:e.note,velocity:e.velocity,startBeat:e.startBeat,lengthBeats:e.lengthBeats,role:e.role,offsetSec:e.offsetSec,spanBeats:e.spanBeats,gate:e.gate,hit:e.hit,root:e.root,...e.slice===void 0?{}:{slice:e.slice}}),em=e=>e.type==="slot"?{type:"slot",id:e.id,beat:e.beat,slot:e.slot}:e.type==="take"?{type:"take",id:e.id,beat:e.beat,take:e.take,lengthBeats:e.lengthBeats,...e.gain===void 0?{}:{gain:e.gain},...e.offsetBeats===void 0?{}:{offsetBeats:e.offsetBeats},...e.peaks===void 0?{}:{peaks:[...e.peaks]},...e.normalize===void 0?{}:{normalize:e.normalize},...e.normalizeDb===void 0?{}:{normalizeDb:e.normalizeDb}}:e.type==="lap"?{type:"lap",id:e.id,beat:e.beat,lengthBeats:e.lengthBeats}:e.type==="voice"?{type:"voice",id:e.id,beat:e.beat,state:e.state,...e.lengthBeats===void 0?{}:{lengthBeats:e.lengthBeats},...e.pass===void 0?{}:{pass:e.pass},...e.take===void 0?{}:{take:e.take},...e.peaks===void 0?{}:{peaks:[...e.peaks]}}:e.type==="param"?{type:"param",id:e.id,beat:e.beat,param:e.param,value:e.value,...e.label===void 0?{}:{label:e.label},...e.text===void 0?{}:{text:e.text},...e.from===void 0?{}:{from:e.from},...e.glide===void 0?{}:{glide:e.glide}}:{type:"chordPad",id:e.id,beat:e.beat,pad:e.pad},$x=e=>e.type==="sound"?{type:"sound",id:e.id,beat:e.beat,...e.stopped===!0?{stopped:!0}:{}}:e.type!=="note"?em(e):{type:"note",id:e.id,beat:e.beat,on:e.on,note:e.note,...e.on?{velocity:e.velocity}:{},...e.on&&e.slice!==void 0?{slice:e.slice}:{},...e.on&&e.name!==void 0?{name:e.name}:{},...e.pattern===!0?{pattern:!0}:{},...e.pattern===!0&&e.form!==void 0?{form:e.form}:{},...e.stopped===!0?{stopped:!0}:{}};function Au(e){if(xx(e))return null;const t=e;return t.kind==="notes"?{v:qe,kind:"notes",source:t.source,events:t.events.map(Su)}:t.kind==="audition"?{v:qe,kind:"audition",source:t.source,events:t.events.map(Su),holdSec:t.holdSec}:t.kind==="played"?{v:qe,kind:"played",source:t.source,events:t.events.map($x)}:t.kind==="controls"?{v:qe,kind:"controls",source:t.source,events:t.events.map(em)}:t.kind==="off"?{v:qe,kind:"off",source:t.source,reason:t.reason,...t.atBeat===void 0?{}:{atBeat:t.atBeat}}:t.kind==="release"?{v:qe,kind:"release",source:t.source,ids:[...t.ids]}:{v:qe,kind:"routes",routes:t.routes.map(n=>({source:n.source,name:n.name,role:n.role,...n.octave===void 0?{}:{octave:n.octave},...n.transpose===void 0?{}:{transpose:n.transpose},...n.layer===void 0?{}:{layer:n.layer}}))}}const Sx=(e,t)=>({v:qe,kind:"notes",source:e,events:t}),xr=(e,t,n)=>({v:qe,kind:"off",source:e,reason:t,...n===void 0?{}:{atBeat:n}}),Ax=(e,t)=>({v:qe,kind:"release",source:e,ids:t}),Ex=e=>({v:qe,kind:"routes",routes:e}),Mx=(e,t,n)=>({v:qe,kind:"audition",source:e,events:t,holdSec:n}),Eu=(e,t)=>({v:qe,kind:"controls",source:e,events:t}),Tx=1e-6;function Lx(e){const t=new Map;let n=new Set;const a=()=>e.beatsPerBar?.()??4,r=d=>Math.ceil(d/a()-Tx)*a(),o=d=>{for(const[u,c]of[...t])if(!(c===d.from||!t.has(u)))try{u(d)}catch{}},i=(d,u,c)=>{const p=e.beatNow()!==null;return{from:d,kind:u,beat:p?c:null,stopped:!p||c===null,at:e.now()}},l=()=>new Set(e.beatNow()===null?[]:e.playing());return{listen(d,u){if(typeof u!="function")return()=>{};t.set(u,d),n=l();const c=e.beatNow(),p=[...n].filter(f=>f!==d);if(c!==null&&p.length){const f=i(p[0],"in",r(c));try{u(f)}catch{}}return()=>{t.delete(u)}},get listening(){return t.size>0},played(d,u){if(!t.size)return;const c=bx(u);if(!c)return;const p=u.some(f=>f.type==="sound");o(i(d,p?"voice":c.pattern?"pattern":"played",c.stopped?null:c.beat))},delivered(d,u){if(!t.size||typeof u.source!="string"||u.kind!=="notes"&&u.kind!=="audition")return;const c=Array.isArray(u.events)?u.events:[];if(!c.length)return;if(u.kind==="audition"){o(i(u.source,"notes",null));return}let p=Number.POSITIVE_INFINITY;for(const f of c){const y=f.startBeat;typeof y=="number"&&Number.isFinite(y)&&y<p&&(p=y)}Number.isFinite(p)&&o(i(u.source,"notes",p))},started(d,u){n=l(),t.size&&o({from:u??"studio",kind:"start",beat:d,stopped:!1,at:e.now()})},allIn(){const d=e.beatNow();d===null||!t.size||(o({from:"studio",kind:"in",beat:r(d),stopped:!1,at:e.now()}),n=l())},poll(){const d=e.beatNow();if(d===null){n=new Set;return}const u=l();if(t.size)for(const c of u)n.has(c)||o({from:c,kind:"in",beat:r(d),stopped:!1,at:e.now()});n=u},stopped(){n=new Set}}}const tm="netcomposer.studio.fx-fold.v1",Cx=["a","b","insert"],nm={a:!0,b:!0,insert:!1};function am(e){try{const t=e?.getItem(tm);if(!t)return{};const n=JSON.parse(t);if(!n||typeof n!="object")return{};const a=n,r={};for(const o of Cx)typeof a[o]=="boolean"&&(r[o]=a[o]);return r}catch{return{}}}function rm(e){return{...nm,...am(e)}}function om(e,t,n){const a={...am(e),[t]:n};try{e?.setItem(tm,JSON.stringify(a))}catch{}return{...nm,...a}}const im="netcomposer.studio.insert-fold.v1";function sm(e){try{const t=e?.getItem(im),n=t?JSON.parse(t):[];return new Set(Array.isArray(n)?n.filter(a=>typeof a=="string"):[])}catch{return new Set}}function lm(e,t,n){const a=[...sm(e)].filter(o=>o!==t);n&&a.push(t);const r=a.slice(-256);try{e?.setItem(im,JSON.stringify(r))}catch{}return new Set(r)}function Ix(e,t){return rm(e).insert?(om(e,"insert",!1),lm(e,t,!0)):sm(e)}function Ce(){try{return globalThis.localStorage??null}catch{return null}}const Nx={a:{plate:{size:55,decay:55,damping:20}},b:{delay:{delay_beats:.75,feedback:35,tone:60}},insert:{drive:{drive_db:6}}};function cm(e,t){const n=t.fx[e],a=Hr(n);for(const r of a.chain){const o=Nx[e][r.type];n===void 0&&o&&Object.assign(r.dials,o),e==="a"?(r.bypass=r.type!=="plate",r.type==="plate"&&(r.dials.mix=100)):e==="b"?(r.bypass=r.type!=="delay",r.type==="delay"&&(r.dials.mix=100,r.dials.mode=0,r.dials.send=100)):r.bypass=r.type!=="drive"||!t.insert.on}return a}const dm="drive-1",Vs=3;function Fx(e,t){if(e.masterFx!==null&&e.masterFx!==void 0)return bn(e.masterFx,t);const n=e.insert.on?cm("insert",e).chain.find(a=>a.type==="drive"):void 0;return bn({v:2,chain:n?[{id:dm,type:"drive",bypass:!1,dials:{...n.dials}}]:[]},t)}function Px(e){return e.chain.some(t=>t.type==="drive"&&!t.bypass)}const Mu="netcomposer.studio.lfos.v1";function Dx(e){let t;try{const i=e?.getItem(Mu);t=i?lu(JSON.parse(i)):_s}catch{t=_s}const n=new Set,a=new Set,r=new Map,o=(i,l)=>{for(const d of i)try{d(l)}catch{}};return{get:()=>t,set(i){t=lu(i);try{e?.setItem(Mu,JSON.stringify(t))}catch{}return o(n,t),t},listen(i){return n.add(i),()=>n.delete(i)},report(i,l){const u=(Array.isArray(l)?l:[]).filter(p=>!!p&&typeof p=="object"&&Number.isInteger(p.lfo)&&p.lfo>=0&&p.lfo<4&&typeof p.label=="string").slice(0,32).map(p=>({lfo:p.lfo,label:p.label.slice(0,60)})),c=JSON.stringify(r.get(i)??[]);u.length?r.set(i,u):r.delete(i),JSON.stringify(u)!==c&&o(a,void 0)},drop(i){r.delete(i)&&o(a,void 0)},users:()=>[...r].map(([i,l])=>({instance:i,uses:l})),listenUsers(i){return a.add(i),()=>a.delete(i)}}}const Rx={"no-source":"that source isn't there",empty:"the range is empty",gone:"that range is older than the 20 seconds kept","not-kept":"that source wasn't being kept yet when the range played",timeout:"no answer from the audio (is it running?)"};function Ox(e,t,n,a=2e3){return(Number.isFinite(e-t)?Math.max(0,e-t):0)/n*1e3+a}const $r=e=>({channels:null,reason:e,message:Rx[e]});function zx(e,t){const n=new Map,a=new Map;let r=1;const o=l=>{const d=t.nodeFor(l);if(!d)return null;const u=n.get(l);if(u&&u.source===d)return u.node;u?.node.disconnect();const c=new AudioWorkletNode(e,"nc-studio-grab",{numberOfInputs:1,numberOfOutputs:0,channelCount:2,channelCountMode:"explicit"});return c.port.onmessage=p=>{const f=p.data;f.type!=="took"&&f.type!=="recorded"||(a.get(f.id)?.(f.channels,f.reason),a.delete(f.id))},d.connect(c),n.set(l,{node:c,source:d}),c},i=async(l,d,u)=>{await t.ready;const c=o(l);if(!c)return $r("no-source");if(!(u>d))return $r("empty");const p=r++;return new Promise(f=>{a.set(p,(y,g)=>f(y?{channels:y}:$r(g??"gone"))),c.port.postMessage({type:"take",id:p,from:d,to:u}),setTimeout(()=>{a.delete(p)&&f($r("timeout"))},Ox(u,e.currentTime*e.sampleRate,e.sampleRate))})};return{record(l,d){if(!t.nodeFor(l))return null;const u=n.get(l)?.node??null,c=r++;let p=u;const f=g=>p?.port.postMessage(g);p?f({type:"record",id:c,from:d}):t.ready.then(()=>{p=o(l),f({type:"record",id:c,from:d})});let y=!1;return{stop(g){return y?Promise.resolve(null):(y=!0,new Promise(v=>{a.set(c,v),f({type:"record-end",id:c,to:g}),setTimeout(()=>{a.delete(c)&&v(null)},Math.max(0,(g-e.currentTime*e.sampleRate)/e.sampleRate)*1e3+5e3)}))},cancel(){y=!0,f({type:"record-cancel",id:c})}}},sources:()=>t.sources(),latency(l){if(typeof l!="string")return 0;const d=t.latencyFor?.(l)??0;return Number.isFinite(d)&&d>0?Math.round(d):0},listen(l){return t.nodeFor(l)?(t.ready.then(()=>o(l)),!0):!1},take:(l,d,u)=>i(l,d,u).then(c=>c.channels),takeResult:i}}function Bx(e){const t=()=>{};return new Proxy(e,{get(n,a,r){if(a==="stop")return t;const o=Reflect.get(n,a,r);return typeof o=="function"?o.bind(n):o}})}const Z={"picker:off":"Connects the Sample Picker on this computer: it shows a NYX's pads here, and a tap there loads a sound onto one. Off: the Picker can't reach this Studio.","picker:connecting":"Connecting to the Sample Picker on this computer. Press to disconnect.","picker:on":"The Sample Picker is connected: it shows a NYX's pads here and loads sounds onto them (you choose which NYX there). Press to disconnect.","picker:away":"The Sample Picker isn't answering: start it on this computer (on port 5177); the Studio keeps trying. Press to disconnect.","picker:ask":"The Sample Picker isn't connected yet. Press to connect (if Chrome asks to let this site reach this computer, choose Allow).","picker:blocked":"Chrome blocks this site from reaching this computer. Allow it in the site's settings (Local network access), then press here.","motion:live":"Your phone's motion is live in ARIA 1. Tap to open it.","motion:paused":"Your phone's motion is paused in ARIA 1 while its page is hidden. Tap to open it.","transport:rec":"Records the Master to a WAV file. If nothing is sounding, Rec arms and waits: it starts on the first sound or on bar 1. Press again to cancel or stop.","transport:swing":"One swing for every instrument: 50 % is straight, up to 75 % for a full shuffle. PETRA's and OLIVE's Swing sliders change it too.","transport:play-off":"Audio is off: press Play to start. Play starts every instrument on the Studio clock.","transport:play-tag":"What Play, Stop and Space play. LUPA: LUPA's song. STUDIO: every instrument's own pattern, LUPA sits out. A change lands on the next Play.","transport:play-loading":"Play is ready once every instrument is in. The line under the bar fills as they load.","transport:keep":"Saves the last minutes of the Master as a WAV, no Rec needed. It holds up to 5 min of sound; silence isn't held, so 2 min is 2 minutes of sound. K opens it.","keep:held":"How much sound Keep holds now, up to 5 min. Silence longer than 2 seconds isn't held. While the clock runs, a Keep starts on a bar line.","keep:switch":"Keeping on holds the Master's last 5 minutes of sound in this tab (about 58 MB). Off forgets it and holds nothing.","mix:sends":"The two send effects every channel feeds with its A and B knobs. The master's Sends button shows and hides them. Folded, click a column to open it.","inserts:channel":"Shows this channel's own effects, applied before its fader and sends. Press again to close them.","inserts:master":"Shows the master's own effects on the whole mix: none until you add one, up to three (EQ, compressor, drive and so on). Press again to close them.","fx:fold":"Folds this effect sideways into a narrow column so the Mix takes less room. It keeps sounding as set; a click on the column (or its ◀) opens it again.","fx:comp-gauge":"What reaches the compressor (In, the threshold as a tick), how much it turns down (GR) and what comes out (Out).","fx:meter":"The level going into this effect (left bar) and coming out of it (right bar), from −48 dB up to full scale; orange near clipping. It keeps showing the input, greyed, while the effect is off.","fx:meter-return":"The level the sends feed into this effect (left bar) and its return (right bar), from −48 dB up to full scale; orange near clipping. Silent while the return is off.","fx:max":"Widens this card to three cards so its graph is easy to see; the dials sit under it. Click again, or press Escape, to put it back.","gate:steps":"Tap or drag up and down to draw each step's level. Hold a step (or right-click it) to give it its own shape. The ring is the step playing: dimmed while stopped.","eq:graph":"The EQ's curve over the sound coming out right now: boosts rise above the middle line, cuts fall below it. Drag a dot to shape it (on a phone, tap to open it wide first).","eq:low":"The low shelf: drag up or down to boost or cut, sideways to move where it starts. Double-click resets it.","eq:lowmid":"The low-mid band: drag up or down to boost or cut, sideways to move it, and scroll for narrower or wider. Double-click resets it.","eq:mid":"The middle band: drag up or down to boost or cut, sideways to move it, and scroll over it for narrower or wider. Double-click resets it.","eq:highmid":"The high-mid band: drag up or down to boost or cut, sideways to move it, and scroll for narrower or wider. Double-click resets it.","eq:high":"The high shelf: drag up or down to boost or cut, sideways to move where it starts. Double-click resets it.","strip:fold":"Minimizes this channel sideways to a narrow column so more fit (right-click its tab, Minimize strip). It keeps playing at the same level; M and S still work, and Expand strip brings it back.","strip:folded":"A minimized channel: mute, solo and level meter, with its short name on the tab below. Right-click the tab and choose Expand strip to open it again; drag the tab's ⠿ to move it.","strip:trim":"Trim: this channel's input gain, before its Inserts and fader, −12 to +24 dB. Bring up a quiet instrument here; double-click for 0 dB.","strip:pan":"Balance: moves this channel left or right in the stereo mix by turning the other side down (its sends follow). Drag or use the arrow keys; double-click to centre it.","strip:name":"This channel's instrument, right under its strip. Click to show it below; drag ⠿ to move tab and strip together (Alt+← / Alt+→ too); double-click to rename; right-click (touch and hold) for Shade, Minimize and Rename; × removes it.","strip:played-by":"Played by {who}. The dot fades a bar after its notes stop.","strip:rename":"Type a new name (up to 20 characters) and press Enter; Escape cancels. Leave it empty to go back to the default name.","sends:view":"Shows or hides the send effects, A · Reverb and B · Delay. Outlined while a channel sends to them. They keep sounding either way.","vu:add":"Adds analog VU meters for the finished mix beside the master: left on top, right below. 0 VU is −18 dBFS RMS.","vu:module":"The master's left (top) and right (bottom) as classic VU meters, which show average loudness. 0 VU is −18 dBFS RMS; the red is louder than that.","vu:remove":"Hides the VU meters. + Meters in the Mix header brings them back.","vu:fold":"Folds the meters to a narrow column with two thin level bars, L and R. The triangle opens them again.","offline:ready":"This Studio and its instruments are saved in this browser, so they open with no connection. The Library, Picker, live ARIA and plugins need the internet.","offline:offline":"No connection: the Studio runs from this browser's saved copy. The NYX Library and Picker, live ARIA (it plays its 2010 recording) and plugins wait for the internet.","offline:update":"A newer Studio is saved in this browser. Reload to use it; until then this page keeps the version it opened with.","load:ok":"Audio load {pct}%. Plenty of room.","load:busy":"Audio load {pct}%. Close an instrument if you hear crackles.","load:dropout":"A brief spike caused an audio dropout. Average load is {pct}%. If you hear crackles often, close an instrument.","load:over":"Audio load {pct}%. The audio is dropping out. Stop or close an instrument."},La="data-nc-help-mode",um="nc-help-mode-tip",Tu="data-nc-help-mode-css",_x=`
.nc-ui-help:not([data-pinned]):not(.${um}) { display: none !important; }
html[${La}], html[${La}] * { cursor: help !important; }
`;function qx(e){const t=e;if(!t||typeof t.closest!="function")return!1;if(t.isContentEditable)return!0;const n=t.closest("input, textarea, select, [contenteditable='true']");return n?n instanceof HTMLInputElement?!["button","checkbox","radio","range","submit","reset","color","file"].includes(n.type):!0:!1}function Lu(e){const t=e;if(!t||typeof t.closest!="function"||t.closest("[data-help-mode-own]"))return null;const n=t.closest(`[${Qn}]`);return n&&(n.getAttribute(Qn)??"").trim()?n:null}function jx(e,t){let n=!1;const a=()=>e.defaultView?.matchMedia?.("(pointer: coarse)").matches===!0,r=e.createElement("button");r.type="button",r.className="help-btn",r.textContent="?",r.setAttribute("aria-label","Help"),r.setAttribute("aria-pressed","false"),r.setAttribute(Qn,"Help: point at anything to see what it does. ? or Esc turns it off."),r.dataset.helpModeOwn="",r.addEventListener("click",()=>v.toggle());const o=e.createElement("div");o.className="help-band",o.setAttribute("role","status"),o.hidden=!0,o.dataset.helpModeOwn="";const i=e.createElement("span"),l=e.createElement("b");l.textContent="Help";const d=e.createElement("span");i.append(l,d);const u=e.createElement("button");u.type="button",u.className="help-done",u.textContent="Done",u.addEventListener("click",()=>v.set(!1)),o.append(i,u);const c=new WeakMap;function p(h){let b=c.get(h);if(!b||!b.bubble.isConnected){const $=h.createElement("div");$.className=`nc-ui-help ${um}`,$.setAttribute("role","tooltip"),$.dataset.testid="nc-help-mode",$.hidden=!0,h.body?.append($),b={bubble:$,at:null},c.set(h,b)}return b}function f(h,b){const $=p(h);if($.at===b&&!$.bubble.hidden)return;if($.at=b,!b){$.bubble.hidden=!0;return}$.bubble.textContent=b.getAttribute(Qn)??"",$.bubble.hidden=!1;const k=h.defaultView,M=b.getBoundingClientRect(),x=$.bubble.getBoundingClientRect(),m=Number.parseFloat(k?.getComputedStyle(h.documentElement).getPropertyValue("--nc-host-top")??""),w=Ih(M,x,k?.innerWidth??0,Number.isFinite(m)?m:0);$.bubble.style.top=`${w.top}px`,$.bubble.style.left=`${w.left}px`,$.bubble.dataset.side=w.side}function y(){for(const h of[e,...t()]){const b=c.get(h);b&&(b.bubble.hidden=!0,b.at=null)}}function g(){for(const h of[e,...t()])h.documentElement?.toggleAttribute(La,n);r.setAttribute("aria-pressed",n?"true":"false"),o.hidden=!n,d.textContent=` · ${a()?"tap":"point at"} anything to see what it does.`,n||y()}const v={button:r,band:o,get on(){return n},set(h){n!==h&&(n=h,g())},toggle(){v.set(!n)},attach(h){const b=h.documentElement;if(!b||b.hasAttribute("data-nc-help-mode-wired")){b?.toggleAttribute(La,n);return}if(b.setAttribute("data-nc-help-mode-wired",""),b.toggleAttribute(La,n),!h.head?.querySelector(`[${Tu}]`)){const M=h.createElement("style");M.setAttribute(Tu,""),M.textContent=_x,h.head?.append(M)}const $=h.defaultView;h.addEventListener("pointerover",M=>{!n||M.pointerType==="touch"||f(h,Lu(M.target))},!0),h.addEventListener("pointerout",M=>{!n||M.pointerType==="touch"||M.relatedTarget||f(h,null)});const k=M=>{if(!n||!a())return;const x=Lu(M.target);x&&(M.preventDefault(),M.stopPropagation(),M.type==="pointerup"&&f(h,x))};for(const M of["pointerdown","pointerup","mousedown","mouseup","click","touchstart","touchend"])h.addEventListener(M,k,{capture:!0,passive:!1});$?.addEventListener("scroll",()=>n&&f(h,null),!0),$?.addEventListener("keydown",M=>{M.defaultPrevented||M.metaKey||M.ctrlKey||M.altKey||qx(M.target)||(M.key==="?"?(M.preventDefault(),M.stopImmediatePropagation(),v.toggle()):M.key==="Escape"&&n&&(M.preventDefault(),M.stopImmediatePropagation(),v.set(!1)))},!0)}};return d.textContent=` · ${a()?"tap":"point at"} anything to see what it does.`,v}const Vx=[60,120,300],Hx={on:!1,written:0,size:0,segments:[],lastDropped:null,bytes:0,sampleRate:48e3};function pm(e){return Math.max(0,Math.min(e.written,e.size))}function qi(e,t){let n=null;for(const a of e){if(a.pos>t)break;n=a}return n?n.frame+(t-n.pos):null}function Ux(e,t,n){for(let a=e.length-1;a>=0;a--){const r=e[a];if(r&&r.pos<=t)return{start:r.pos,end:e[a+1]?.pos??n}}return null}function Gx(e,t,n){const a=pm(e);if(a<=0)return null;const r=e.written-a;let o;if("last"in t){const u=Math.round(t.last*e.sampleRate);if(u<=0||u>a)return null;o=e.written-u}else{if(e.lastDropped!==null&&e.lastDropped>=t.since)return null;let u=null;for(let c=0;c<e.segments.length;c++){const p=e.segments[c];if(!p)continue;const f=e.segments[c+1]?.pos??e.written;if(t.since<p.frame+(f-p.pos)){u=Math.max(r,p.pos+Math.max(0,t.since-p.frame));break}}if(u===null||u>=e.written)return null;o=u}let i="exact";if(n&&n.barFrames>0){const u=qi(e.segments,o),c=Ux(e.segments,o,e.written);if(u!==null&&c){const p=((u-n.origin)%n.barFrames+n.barFrames)%n.barFrames,f=o-Math.round(p),y=p===0?o:o+Math.round(n.barFrames-p);p===0?i="bar":f>=Math.max(r,c.start)&&"last"in t?(o=f,i="bar"):y<Math.min(e.written,c.end)&&(o=y,i="bar")}}const l=qi(e.segments,o)??0,d=(qi(e.segments,e.written-1)??l)+1;return{from:o,to:e.written,frame:l,endFrame:d,start:i}}function Hs(e){const t=Math.max(0,Math.floor(e));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}function Kx(e,t,n){const a=l=>String(l).padStart(2,"0"),r=`${e.getFullYear()}-${a(e.getMonth()+1)}-${a(e.getDate())}-${a(e.getHours())}${a(e.getMinutes())}`,o=`${Math.round(t*10)/10}bpm`,i="last"in n?`${Math.round(n.last/60)}m`:"since-play";return`triki-keep-${r}-${o}-${i}.wav`}const fm="audio/wav";function Wx(e){const t=a=>String(a).padStart(2,"0");return`triki-studio-${`${e.getFullYear()}-${t(e.getMonth()+1)}-${t(e.getDate())}-${t(e.getHours())}${t(e.getMinutes())}`}.wav`}function Yx(e,t){const n=Math.min(e.length,t.length),a=new Uint8Array(n*6);let r=0;for(let o=0;o<n;o++)for(const i of[e[o]??0,t[o]??0]){const l=Math.max(-1,Math.min(1,i)),d=Math.round(l<0?l*8388608:l*8388607);a[r++]=d&255,a[r++]=d>>8&255,a[r++]=d>>16&255}return a}function hm(e,t,n=24){const r=n/8,o=e*2*r,i=new ArrayBuffer(44),l=new DataView(i),d=(u,c)=>{for(let p=0;p<4;p++)l.setUint8(u+p,c.charCodeAt(p))};return d(0,"RIFF"),l.setUint32(4,36+o,!0),d(8,"WAVE"),d(12,"fmt "),l.setUint32(16,16,!0),l.setUint16(20,1,!0),l.setUint16(22,2,!0),l.setUint32(24,t,!0),l.setUint32(28,t*2*r,!0),l.setUint16(32,2*r,!0),l.setUint16(34,r*8,!0),d(36,"data"),l.setUint32(40,o,!0),new Uint8Array(i)}class Xx{constructor(t,n){this.ctx=t,this.source=n}node=null;id=0;phase="idle";parts=[];frames=0;from=0;why="now";done=null;listeners=new Set;attach(){const t=this.source();if(this.node||!t)return;const n=new AudioWorkletNode(this.ctx,"nc-studio-rec",{numberOfInputs:1,numberOfOutputs:0,channelCount:2,channelCountMode:"explicit"});n.port.onmessage=a=>this.message(a.data),t.connect(n),this.node=n}get supported(){return typeof AudioWorkletNode<"u"}get state(){return this.phase}get started(){return this.phase==="recording"||this.phase==="stopping"?{from:this.from,why:this.why}:null}onChange(t){return this.listeners.add(t),()=>this.listeners.delete(t)}arm(t=!1){this.phase==="idle"&&(this.attach(),this.node&&(this.id++,this.parts=[],this.frames=0,this.set("arming"),this.node.port.postMessage({type:"arm",id:this.id,force:t})))}schedule(t){this.phase!=="arming"&&this.phase!=="armed"||this.node?.port.postMessage({type:"at",id:this.id,at:t})}cancel(){this.phase!=="arming"&&this.phase!=="armed"||(this.node?.port.postMessage({type:"cancel",id:this.id}),this.parts=[],this.id++,this.set("idle"))}stop(){return this.phase!=="recording"||!this.node?Promise.resolve(null):(this.set("stopping"),new Promise(t=>{this.done=t,this.node?.port.postMessage({type:"stop",id:this.id})}))}set(t){if(this.phase!==t){this.phase=t;for(const n of this.listeners)n()}}message(t){if(t.id===this.id){if(t.type==="rec")t.phase==="armed"&&this.phase==="arming"?this.set("armed"):t.phase==="recording"&&(this.phase==="arming"||this.phase==="armed")?(this.from=t.from??0,this.why=t.why??"now",this.set("recording")):t.phase==="idle"&&this.phase==="stopping"&&this.finish(null);else if(t.type==="rec-data"){const[n,a]=t.channels??[];if(!n||!a)return;this.parts.push(Yx(n,a)),this.frames+=n.length}else if(t.type==="rec-done"){const n=t.sampleRate??this.ctx.sampleRate,a=new Blob([hm(this.frames,n),...this.parts],{type:fm});this.finish({blob:a,name:Wx(new Date),seconds:this.frames/n,from:t.from??this.from,why:this.why})}}}finish(t){this.parts=[],this.frames=0;const n=this.done;this.done=null,this.set("idle"),n?.(t)}}const mm="netcomposer.studio.keeping.v1";function Jx(e){try{return e?.getItem(mm)!=="off"}catch{return!0}}function Qx(e,t){try{e?.setItem(mm,t?"on":"off")}catch{}}class Zx{constructor(t,n,a=!0){this.ctx=t,this.source=n,this.on=a}node=null;latest=Hx;on;id=0;jobs=new Map;listeners=new Set;attach(){const t=this.source();if(this.node||!t||typeof AudioWorkletNode>"u")return;const n=new AudioWorkletNode(this.ctx,"nc-studio-keep",{numberOfInputs:1,numberOfOutputs:0,channelCount:2,channelCountMode:"explicit"});n.port.onmessage=a=>this.message(a.data),t.connect(n),this.node=n,n.port.postMessage({type:"keeping",on:this.on})}get supported(){return typeof AudioWorkletNode<"u"}get keeping(){return this.on}get status(){return this.latest}setKeeping(t){this.on=t,this.node?.port.postMessage({type:"keeping",on:t}),t||(this.latest={...this.latest,on:t,written:0,segments:[],bytes:0,lastDropped:null}),this.emit()}refresh(){this.node?.port.postMessage({type:"status"})}plan(t,n){return this.on?Gx(this.latest,t,n):null}onChange(t){return this.listeners.add(t),()=>this.listeners.delete(t)}keep(t,n){const a=this.node;if(!a||!this.on)return Promise.resolve(null);const r=++this.id;return new Promise(o=>{this.jobs.set(r,{parts:[],plan:null,rate:this.ctx.sampleRate,done:i=>{if(!i)return o(null);const l=i.plan.to-i.plan.from,d=new Blob([hm(l,i.rate,16),...i.parts],{type:fm});o({blob:d,name:Kx(n.when??new Date,n.bpm,t),seconds:l/i.rate,frame:i.plan.frame,endFrame:i.plan.endFrame,start:i.plan.start,choice:t})}}),a.port.postMessage({type:"keep",id:r,choice:t,grid:n.grid??null,now:this.ctx.state!=="running"})})}emit(){for(const t of this.listeners)t()}message(t){if(t.type==="keep-status"&&t.status){this.latest=t.status,this.emit();return}const n=t.id===void 0?void 0:this.jobs.get(t.id);if(!(!n||t.id===void 0)){if(t.type==="keep-plan")n.plan=t.plan??null,n.rate=t.sampleRate??n.rate,n.plan||(this.jobs.delete(t.id),n.done(null));else if(t.type==="keep-part"){if(t.data)n.parts.push(t.data);else if(t.done){this.jobs.delete(t.id),n.done(null);return}t.done&&n.plan&&(this.jobs.delete(t.id),n.done({plan:n.plan,parts:n.parts,rate:n.rate}))}}}}const e$=new Set(["range","button","checkbox","radio","submit","reset","file","color","image"]);function gm(e){const t=e;if(!t||typeof t!="object")return!1;if(t.isContentEditable===!0)return!0;const n=t.tagName;return n==="TEXTAREA"?!0:n==="INPUT"&&!e$.has(String(t.type??"text").toLowerCase())}function t$(e,t=()=>!1){if(gm(e))return!0;const n=e;return!n||typeof n!="object"?!1:n.closest?.('dialog[open], [role="dialog"], [role="alertdialog"]')?!0:n.tagName==="SELECT"&&!t(e)}function n$(e){const t=new Map,n=new Map,a=(r,o)=>t.get(r)?.some(i=>i.has(o))===!0;return{declare(r,o){if(typeof r!="string"||!r||!Array.isArray(o))return()=>{};const i=new Set(o.filter(d=>typeof d=="string"&&d.length>0&&d.length<32)),l=t.get(r)??[];return l.push(i),t.set(r,l),()=>{const d=t.get(r);if(!d)return;const u=d.indexOf(i);u>=0&&d.splice(u,1),d.length||t.delete(r)}},down(r,o){if(!r||typeof r.code!="string"||r.ctrlKey||r.metaKey||r.isComposing||t$(r.target,o))return!1;const i=e.shown();if(!i||!a(i,r.code))return!1;const l=n.get(r.code);if(l!==void 0&&l!==i)return!0;let d=!1;try{d=e.deliver(i,"keydown",r)}catch{d=!1}return r.repeat||n.set(r.code,i),d},up(r){if(!r||typeof r.code!="string")return!1;const o=n.get(r.code);if(o===void 0)return!1;n.delete(r.code);try{e.deliver(o,"keyup",r)}catch{}return!0},releaseAll(){const r=[...n];n.clear();for(const[o,i]of r)try{e.deliver(i,"keyup",{code:o,key:""})}catch{}},drop(r){t.delete(r);for(const[o,i]of[...n])i===r&&n.delete(o)},codes:r=>[...new Set((t.get(r)??[]).flatMap(o=>[...o]))]}}function a$(e,t){const n=e.document,a=new WeakSet,r=n$({shown:t.shown,deliver(d,u,c){const p=t.frameDoc(d),f=p?.defaultView;if(!p||!f)return!1;const y=new f.KeyboardEvent(u,{code:c.code,key:c.key??"",shiftKey:c.shiftKey===!0,altKey:c.altKey===!0,repeat:c.repeat===!0,bubbles:!0,cancelable:!0});return!(p.body??p.documentElement).dispatchEvent(y)}});e.addEventListener("keydown",d=>{r.down(d,u=>a.has(u))&&(d.preventDefault(),d.stopImmediatePropagation())},!0),e.addEventListener("keyup",d=>r.up(d),!0),e.addEventListener("blur",()=>r.releaseAll()),n.addEventListener("visibilitychange",()=>{n.visibilityState==="hidden"&&r.releaseAll()}),n.addEventListener("pointerdown",d=>{const u=d.target;u?.tagName==="SELECT"&&a.add(u)},!0),n.addEventListener("keydown",d=>{if(d.code==="Tab"){const u=n.activeElement;u&&a.delete(u)}},!0);const o=new Set;let i=!1;const l=()=>{const d=gm(n.activeElement);if(d!==i){i=d;for(const u of[...o])try{u(i)}catch{}}};return n.addEventListener("focusin",l),n.addEventListener("focusout",d=>{const u=d.target;u?.tagName==="SELECT"&&a.delete(u),queueMicrotask(l)}),{route:r,onTyping(d){if(typeof d!="function")return()=>{};o.add(d);try{d(i)}catch{}return()=>o.delete(d)}}}const ho={threshold:-3,knee:0,ratio:20,attack:.001,release:.1},r$=(()=>{const e=ho.threshold,t=ho.ratio;return-.6*e*(1-1/t)})();function o$(e){return Math.floor(.006*e)}const Us=1024,Cu=Us+8192,i$=.25;function s$(e,t){let n=0;for(let a=t;a<e.length;a++)n=Math.max(n,Math.abs(e[a]??0));if(!(n>1e-6))return null;for(let a=t;a<e.length;a++)if(Math.abs(e[a]??0)>=n/2)return a-t;return null}async function l$(e,t,n=OfflineAudioContext){const a=new n(1,Cu,e),r=a.createBuffer(1,Cu,e);r.getChannelData(0)[Us]=i$;const o=new AudioBufferSourceNode(a,{buffer:r}),i=t(a);o.connect(i.input),i.output.connect(a.destination),o.start(0);const l=await a.startRendering();return s$(l.getChannelData(0),Us)}function c$(e,t=()=>l$(e,n=>{const a=new DynamicsCompressorNode(n,ho);return{input:a,output:a}})){let n=o$(e);const a=(async()=>{try{const r=await t();r!==null&&r>=0&&r<e/10&&(n=r)}catch{}})();return{get:()=>n,ready:a}}const Dt=-54,nr=6,Ue=-Dt/(nr-Dt),d$=-6,Gs=(d$-Dt)/(nr-Dt);function mo(e){const t=Math.min(1,Math.max(0,e));return t===0?Number.NEGATIVE_INFINITY:Dt+t*(nr-Dt)}function u$(e){return e===Number.NEGATIVE_INFINITY?0:10**(e/20)}function p$(e){return e<=0?Number.NEGATIVE_INFINITY:20*Math.log10(e)}function Kt(e){return u$(mo(e))}function f$(e){if(e===Number.NEGATIVE_INFINITY||e<-99)return"−∞";const t=e.toFixed(1);return t.startsWith("-")?`−${t.slice(1)}`:e>.05?`+${t}`:t}function h$(e){const t=e.some(n=>n.solo);return e.map(n=>n.mute||t&&!n.solo?0:Kt(n.position))}function Gl(e){return e===Number.NEGATIVE_INFINITY||Number.isNaN(e)?0:Math.min(1,Math.max(0,(e-Dt)/(nr-Dt)))}function Iu(e){return Gl(p$(e))}const Nu=[0,-6,-12,-24,-48].map(e=>({value:Gl(e),label:e===0?"0":`−${-e}`})),m$=1;function g$(e){let t=0,n=0;for(const a of e){const r=Math.abs(a);r>t&&(t=r),n+=a*a}return{peak:t,rms:e.length>0?Math.sqrt(n/e.length):0}}function Fu(e){const t=e.trim().toLowerCase().replace(/\u2212/g,"-").replace(/\s*db$/,"").trim();if(t==="")return null;if(t==="off"||t==="-inf"||t==="-∞"||t==="−∞")return 0;if(!/^[+-]?(\d+([.,]\d*)?|[.,]\d+)$/.test(t))return null;const n=Number(t.replace(",","."));return Number.isFinite(n)?n<Dt?0:Gl(Math.min(nr,n)):null}function b$(e){const t=Math.min(1,Math.max(-1,Number.isFinite(e)?e:0)),n=Math.cos(Math.abs(t)*Math.PI/2);return t>0?[n,1]:t<0?[1,n]:[1,1]}const y$=65,v$=60,w$=50;function k$(e,t,n){return t!=="ok"?!0:n?e>=w$:e>=v$}const x$=90,$$=5e3,zr=3,Br=1;function S$(e,t){return e>=x$||t>=zr?"over":t>0?"dropout":e>=y$?"busy":"ok"}function A$(e){return e==="over"?"Overloaded":e==="busy"?"Busy":e==="dropout"?"· dropout":""}function E$(e,t){return Z[`load:${t}`].replace("{pct}",String(Math.round(e)))}class M${pct=0;state="ok";shown=!1;underruns=0;recent=[];read(t,n){this.pct=Math.max(0,Math.min(100,Number.isFinite(t.pct)?t.pct:0));const a=Number.isFinite(t.underruns)?Math.max(0,Math.floor(t.underruns)):0;this.underruns+=a;for(let r=0;r<Math.min(a,zr);r++)this.recent.push(n);return this.tick(n)}tick(t){for(;this.recent.length&&t-this.recent[0]>=$$;)this.recent.shift();return this.recent.length>zr&&this.recent.splice(0,this.recent.length-zr),this.state=S$(this.pct,this.recent.length),this.shown=k$(this.pct,this.state,this.shown),this.state}}class T${constructor(t=Br){this.intervalS=t}lastStart=Number.NEGATIVE_INFINITY;take(t,n){return!((t??0)>0)||!Number.isFinite(n)||n<this.lastStart+this.intervalS*.9?0:(this.lastStart=n,1)}}function ln(e,t,n={}){const a=document.createElement(e);a.className=t;for(const[r,o]of Object.entries(n))a.setAttribute(r,o);return a}function L$(e={}){const t=e.now??(()=>performance.now()),n=new M$,a=ln("span","load-fill"),r=ln("span","load-pct"),o=ln("span","load-word"),i=ln("button","load",{type:"button","data-testid":"load-meter","data-state":"ok"});i.append(ln("span","load-label"),ln("span","load-bar",{"aria-hidden":"true"}),r,o),i.firstChild.textContent="Load",i.querySelector(".load-bar")?.append(a);const l=ln("div","nc-ui-help load-tip",{role:"tooltip",id:"load-tip","data-testid":"load-tip"});l.hidden=!0,i.setAttribute("aria-describedby","load-tip");let d=!1,u=0;const c={path:"none",pct:0,state:"ok",shown:!1,underruns:0,recent:0,readings:0,measured:!0,inject(k){d=k!==null,k&&f({pct:k.pct,underruns:k.underruns??(k.underrun?1:0)})}};window.__NC_LOAD__=c;function p(){const k=n.state;i.dataset.state=k,i.toggleAttribute("data-shown",n.shown),a.style.width=`${Math.round(n.pct)}%`,r.textContent=`${Math.round(n.pct)}%`,o.textContent=A$(k);const M=E$(n.pct,k);i.setAttribute("aria-label",M),l.textContent=M,c.pct=n.pct,c.state=k,c.shown=n.shown,c.underruns=n.underruns,c.recent=n.recent.length,c.readings=u,l.hidden||v()}function f(k){u++,n.read(k,t()),p()}function y(k){d||f(k)}window.setInterval(()=>{const k=n.state,M=n.shown;(n.tick(t())!==k||n.shown!==M)&&p()},500);let g=0;function v(){l.isConnected||document.body.append(l);const k=i.getBoundingClientRect();l.style.visibility="hidden",l.style.top="0px",l.style.left="0px";const M=l.offsetWidth,x=8,m=Math.max(x,Math.min(k.left,window.innerWidth-M-x));l.style.top=`${Math.round(k.bottom+6)}px`,l.style.left=`${Math.round(m)}px`,l.dataset.side="below",l.style.visibility=""}function h(){l.hidden=!1,v()}function b(){window.clearTimeout(g),l.hidden=!0}l.style.position="fixed",l.style.pointerEvents="none",i.addEventListener("pointerenter",k=>{k.pointerType!=="touch"&&(window.clearTimeout(g),g=window.setTimeout(h,e.helpDelay??500))}),i.addEventListener("pointerleave",k=>{k.pointerType!=="touch"&&b()}),i.addEventListener("click",()=>l.hidden?h():b()),i.addEventListener("blur",b),document.addEventListener("pointerdown",k=>{i.contains(k.target)||b()}),document.addEventListener("keydown",k=>{k.key==="Escape"&&b()}),window.addEventListener("scroll",b,!0),p();let $=!1;return{el:i,start(k,M){if($)return c.path;$=!0;const x=k.renderCapacity;if(x&&typeof x.start=="function"){const m=new T$(Br);return x.addEventListener("update",w=>{const A=w,T=typeof A.timestamp=="number"?A.timestamp:k.currentTime-Br;y({pct:(A.averageLoad??0)*100,underruns:m.take(A.underrunRatio,T)})}),x.start({updateInterval:Br}),c.path="renderCapacity",c.path}if(M&&typeof AudioWorkletNode=="function")try{const w=Math.round((k.baseLatency??0)*k.sampleRate),A=new AudioWorkletNode(k,"nc-studio-load",{numberOfInputs:1,numberOfOutputs:0,processorOptions:{framesPerCallback:w}});return A.port.onmessage=T=>{T.data?.type==="load"&&(c.measured=T.data.measured,y({pct:T.data.load,underruns:T.data.underruns}))},c.path="worklet",c.path}catch{}return c.path="none",c.path}}}function C$(e,t){e.after(t.el)}const ga={noManifest:"No plugin.json there. Pick the plugin's folder, or plugin.json and its DSP file.",noDsp:e=>`plugin.json names its DSP file ${e}. Pick that file too.`,badJson:"plugin.json is not JSON.",bad:e=>`plugin.json has a problem: ${e}`,tooBig:e=>`${e} is over 256 KB.`},I$=256*1024,N$=e=>e.includes("/")?e.slice(0,e.lastIndexOf("/")+1):"",Sr=e=>e.webkitRelativePath||e.name;async function F$(e){const t=[...e],a=t.filter(f=>f.name==="plugin.json").sort((f,y)=>Sr(f).split("/").length-Sr(y).split("/").length)[0];if(!a)throw new Error(ga.noManifest);const r=await a.text();let o;try{o=JSON.parse(r)}catch{throw new Error(ga.badJson)}const i=qo(o);if(!i.ok||!i.manifest)throw new Error(ga.bad(i.errors.join("; ")));const l=i.manifest,d=N$(Sr(a))+l.dsp,u=l.dsp.split("/").pop()??l.dsp,c=t.find(f=>Sr(f)===d)??t.find(f=>f!==a&&f.name===u&&!f.webkitRelativePath);if(!c)throw new Error(ga.noDsp(l.dsp));const p=await c.text();if(new TextEncoder().encode(p).length>I$)throw new Error(ga.tooBig(l.dsp));return{manifest:l,manifestText:r,dspName:l.dsp,dsp:p}}async function P$(e,t=Date.now()){return{id:e.manifest.id,version:e.manifest.version,name:e.manifest.name,author:e.manifest.author,licence:e.manifest.licence,manifest:e.manifestText,dspName:e.dspName,dsp:e.dsp,sha256:await tf(new TextEncoder().encode(e.dsp)),added:t}}const Pu=e=>`local:${e}`,go=e=>e.startsWith("local:"),bm=e=>({id:e.id,version:e.version,name:e.name,author:e.author,added:e.added});function ym(){const e=new Map;return{list:async()=>[...e.values()].sort((t,n)=>t.added-n.added).map(bm),get:async t=>e.get(t)??null,put:async t=>{e.set(t.id,t)},remove:async t=>{e.delete(t)}}}const D$="netcomposer-studio-plugins",Ar="plugins";function R$(e=globalThis.indexedDB){const t=ym(),n=new Promise(o=>{if(!e)return o(null);try{const i=e.open(D$,1);i.onupgradeneeded=()=>{i.result.objectStoreNames.contains(Ar)||i.result.createObjectStore(Ar,{keyPath:"id"})},i.onsuccess=()=>o(i.result),i.onerror=()=>o(null),i.onblocked=()=>o(null)}catch{o(null)}}),a=async(o,i,l)=>{const d=await n;return d?new Promise((u,c)=>{const p=d.transaction(Ar,o),f=i(p.objectStore(Ar));p.oncomplete=()=>u(f.result),p.onerror=()=>c(p.error??f.error),p.onabort=()=>c(p.error??f.error)}):l()},r=o=>{const i=o;return!!i&&typeof i.id=="string"&&typeof i.version=="string"&&typeof i.manifest=="string"&&typeof i.dsp=="string"};return{async list(){return(await a("readonly",i=>i.getAll(),async()=>{const i=await t.list();return Promise.all(i.map(l=>t.get(l.id)))})).filter(r).sort((i,l)=>i.added-l.added).map(bm)},async get(o){const i=await a("readonly",l=>l.get(o),()=>t.get(o));return r(i)?i:null},put:o=>a("readwrite",i=>i.put(o),()=>t.put(o)).then(()=>{}),remove:o=>a("readwrite",i=>i.delete(o),()=>t.remove(o)).then(()=>{})}}const Ks=P0,Ws=D0,O$={skin:Yn,fill:!1};function z$(e){try{return{skin:Va(e?.getItem(Ks)),fill:e?.getItem(Ws)==="1"}}catch{return{...O$}}}function B$(e,t){try{t.skin===Yn?e?.removeItem(Ks):e?.setItem(Ks,t.skin),t.fill?e?.setItem(Ws,"1"):e?.removeItem(Ws)}catch{}}function vm(e,t){try{const n=e.contentDocument;n?.documentElement&&wl(t,n)}catch{}}const _$=e=>Qr.find(t=>t.id===e)?.name??e;function Se(e,t={},...n){const a=document.createElement(e);for(const[r,o]of Object.entries(t))a.setAttribute(r,o);return a.append(...n),a}function Du(e,t){const n=Qr.find(r=>r.id===t)??Qr[0];if(!n)return;const a=n.swatch[ja()];e.style.setProperty("--look-paper",a.paper),e.style.setProperty("--look-surf",a.surf),e.style.setProperty("--look-accent",a.accent)}function q$(e,t,n={}){let a={...e};const r=Se("div",{class:"look"}),o=Se("span",{class:"look-dot","aria-hidden":"true"}),i=Se("span",{class:"look-word"}),l=Se("button",{type:"button",class:"ghost look-btn","aria-haspopup":"dialog","aria-expanded":"false",title:n.theme?"Theme, skin and panels":"Skin and panels"},o,i),d="look-panel";l.setAttribute("aria-controls",d);const u=Qr.map(x=>{const m=Se("span",{class:"look-sw","aria-hidden":"true"},Se("i",{class:"look-sw-paper"}),Se("i",{class:"look-sw-surf"}),Se("i",{class:"look-sw-accent"})),w=Se("button",{type:"button",class:"look-chip",role:"radio","data-skin":x.id,title:x.about},m,Se("span",{class:"look-chip-name"},x.name));return w.addEventListener("click",()=>v({...a,skin:x.id},w)),w}),c=Se("div",{class:"look-chips",role:"radiogroup","aria-label":"Skin"},...u),p=["outlined","filled"].map(x=>{const m=Se("button",{type:"button",class:"look-panel-choice",role:"radio","data-panels":x},x==="filled"?"Filled":"Outlined");return m.addEventListener("click",()=>v({...a,fill:x==="filled"},m)),m}),f=Se("div",{class:"look-panels-choices",role:"radiogroup","aria-label":"Panels"},...p),y=Se("div",{class:"look-pop",id:d,role:"dialog","aria-label":"Look"},...n.theme?[Se("div",{class:"look-theme"},Se("p",{class:"look-head"},"Theme"),n.theme)]:[],Se("p",{class:"look-head"},"Skin"),c,Se("div",{class:"look-panels"},Se("p",{class:"look-head"},"Panels"),f),Se("p",{class:"look-note"},"Instrument colours stay the same in every skin."));r.append(l,y);function g(){i.textContent="Look",l.setAttribute("aria-label",`Look: ${_$(a.skin)} skin${a.fill?", filled panels":""}`),Du(o,a.skin);for(const x of u){const m=x.dataset.skin===a.skin;x.setAttribute("aria-checked",m?"true":"false"),x.tabIndex=m?0:-1,Du(x.querySelector(".look-sw"),x.dataset.skin??"")}for(const x of p){const m=x.dataset.panels==="filled"===a.fill;x.setAttribute("aria-checked",m?"true":"false"),x.tabIndex=m?0:-1}}function v(x,m){a={skin:Va(x.skin),fill:x.fill},g(),t({...a}),m?.focus({preventScroll:!0})}const h=(x,m)=>w=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(w.key))return;w.preventDefault();const A=x.findIndex(S=>S.getAttribute("aria-checked")==="true"),T=w.key==="ArrowLeft"||w.key==="ArrowUp"?-1:1,O=(A+T+x.length)%x.length;v(m(O),x[O])};c.addEventListener("keydown",h(u,x=>({...a,skin:u[x]?.dataset.skin??Yn}))),f.addEventListener("keydown",h(p,x=>({...a,fill:p[x]?.dataset.panels==="filled"})));const b=()=>r.hasAttribute("data-open");function $(){b()||(r.setAttribute("data-open",""),l.setAttribute("aria-expanded","true"),u.find(x=>x.getAttribute("aria-checked")==="true")?.focus({preventScroll:!0}),document.addEventListener("pointerdown",M,!0))}function k(x=!1){b()&&(r.removeAttribute("data-open"),l.setAttribute("aria-expanded","false"),document.removeEventListener("pointerdown",M,!0),x&&l.focus({preventScroll:!0}))}function M(x){r.contains(x.target)||k()}return l.addEventListener("click",()=>b()?k():$()),r.addEventListener("keydown",x=>{x.key==="Escape"&&b()&&(x.preventDefault(),x.stopPropagation(),k(!0))}),kl(()=>g()),g(),{el:r,get look(){return{...a}},set(x){a={skin:Va(x.skin),fill:x.fill},g()},open:$,close:()=>k()}}const Ru="netcomposer.studio.metronome.v1",ji={on:!0,volume:.5},j$=.2,Vi=.03,Ou={accent:1600,beat:1e3};function zu(e){try{const t=e?JSON.parse(e):{},n=typeof t.volume=="number"&&Number.isFinite(t.volume)?Math.min(1,Math.max(0,t.volume)):ji.volume;return{on:typeof t.on=="boolean"?t.on:ji.on,volume:n}}catch{return{...ji}}}function V$(e,t,n,a=Number.NEGATIVE_INFINITY){const r=[],o=Math.max(1,Math.round(n)),i=Math.max(Math.ceil(e-1e-9),Math.ceil(a-1e-9))+0;for(let l=i;l<t-1e-9;l++)r.push({beat:l,accent:(l%o+o)%o===0});return r}const H$=(e,t)=>Math.min(1,Math.max(0,e))**2*(t?.9:.6);function U$(e){const{ctx:t}=e,n=e.storage===void 0?G$():e.storage;let a=zu(n?.getItem(Ru)??null);const r=new Set,o=new Set,i=t.createGain();i.connect(e.destination??t.destination);const l={scheduled:0};let d=Number.NEGATIVE_INFINITY,u=!1;const c=[],p=()=>a.on&&r.size>0,f=()=>{for(const b of[...o])try{b()}catch{}},y=()=>{const b=t.currentTime;for(const $ of c.splice(0))try{$.gain.gain.cancelScheduledValues(b),$.gain.gain.setValueAtTime(0,b),$.osc.stop(b+.005)}catch{}},g=(b,$)=>{const k=t.createOscillator(),M=t.createGain();k.frequency.value=$?Ou.accent:Ou.beat;const x=H$(a.volume,$);M.gain.setValueAtTime(0,b),M.gain.linearRampToValueAtTime(x,b+.001),M.gain.exponentialRampToValueAtTime(Math.max(x*.001,1e-5),b+Vi),k.connect(M).connect(i),k.start(b),k.stop(b+Vi+.005);const m={osc:k,gain:M,end:b+Vi+.005};c.push(m),k.onended=()=>{const w=c.indexOf(m);w>=0&&c.splice(w,1);try{M.disconnect()}catch{}},l.scheduled++},v=()=>{const b=e.transport();if(!b.running){u&&y(),u=!1,d=Number.NEGATIVE_INFINITY;return}if(u||(d=Number.NEGATIVE_INFINITY),u=!0,!p())return;const $=e.now(),k=b.beatAt($),M=b.beatAt($+j$),x=V$(Math.max(k,d+1),M,b.meter?.beatsPerBar??4);for(const m of x){const w=e.toContextTime(b.timeAt(m.beat));w<t.currentTime||(g(w,m.accent),d=m.beat)}},h=e.ticker(v);return h.start(),{prefs:()=>({...a}),set(b){const $=zu(JSON.stringify({...a,...b}));if($.on===a.on&&$.volume===a.volume)return;const k=p();a=$;try{n?.setItem(Ru,JSON.stringify(a))}catch{}k&&!p()&&y(),f()},want(b,$){if(typeof b!="string"||!b)return;const k=r.has(b);if($===k)return;const M=p();$?r.add(b):r.delete(b),M&&!p()&&y(),f()},active:p,onChange(b){return o.add(b),()=>o.delete(b)},bus:i,stats:l,dispose(){h.dispose(),y(),i.disconnect(),o.clear()}}}function G$(){try{return typeof localStorage>"u"?null:localStorage}catch{return null}}const Hi=36,K$=16,W$=10,wm=1,km=64,Y$=new Set([120,123]);function X$(e){if(!e||typeof e.length!="number"||e.length<2)return null;const t=Number(e[0]);if(!Number.isInteger(t)||t<128||t>=240)return null;const n=t&240,a=(t&15)+1,r=Number(e[1])&127,o=e.length>2?Number(e[2])&127:0;if(n===144||n===128){if(e.length<3)return null;const i=n===144&&o>0,l=i?o:0;return a===W$&&r>=Hi&&r<Hi+K$?{type:"pad",channel:a,pad:r-Hi+1,note:r,velocity:l,on:i}:{type:"note",channel:a,note:r,velocity:l,on:i}}if(n===224){if(e.length<3)return null;const i=(o<<7|r)-8192,l=i<0?i/8192:i/8191;return{type:"bend",channel:a,value:Math.max(-1,Math.min(1,l))}}return n===176?e.length<3?null:Y$.has(r)?{type:"all-off",channel:a}:{type:"cc",channel:a,controller:r,value:o}:null}const Bu=e=>Math.max(0,Math.min(1,Math.round(e)/127)),J$=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"],_u=e=>`${J$[(e%12+12)%12]}${Math.floor(e/12)-1}`;function Q$(e){return e.type==="note"?e.on?`${_u(e.note)} · velocity ${e.velocity} · channel ${e.channel}`:`${_u(e.note)} off · channel ${e.channel}`:e.type==="pad"?e.on?`Pad ${e.pad} · velocity ${e.velocity}`:`Pad ${e.pad} off`:e.type==="bend"?`Pitch bend ${e.value>=0?"+":"−"}${Math.abs(e.value).toFixed(2)}`:e.type==="all-off"?`All notes off · channel ${e.channel}`:e.controller===wm?`Mod ${e.value} · channel ${e.channel}`:e.controller===km?`Sustain ${e.value>=64?"down":"up"}`:`CC ${e.controller} · ${e.value} · channel ${e.channel}`}function Z$(e){const t=String(e??"");return/\b(MCU|HUI|DIN[\s_-]*THRU|ALV)\b/i.test(t)||/^MIDIIN\d+\s*\(/i.test(t.trim())}function eS(e){const t=String(e??"").trim();return/mini\s*lab\s*3/i.test(t)?"MiniLab 3":(t.replace(/\s+MIDI(\s+\d+)?$/i,"").trim()||t||"MIDI keyboard").slice(0,32)}const xm="triki.midi",qu={connected:!1,keys:"front"};function Er(e){try{const t=e?.getItem(xm);if(!t)return{...qu};const n=JSON.parse(t),a=typeof n.keys=="string"&&n.keys.length>0&&n.keys.length<=64?n.keys:"front";return{connected:n.connected===!0,keys:a}}catch{return{...qu}}}function Ui(e,t){try{e?.setItem(xm,JSON.stringify({v:1,...t}))}catch{}}function tS(e){const t=new Map,n=[];let a=null,r=null,o="front";const i=new Map,l=new Set;let d=!1;const u=new Set,c=new Set,p=new Set,f=new Set;let y=null;const g=m=>{const w=t.get(m);return w?.length?{keys:w.some(A=>A.keys),pads:w.some(A=>A.pads)}:null},v=(m,w)=>{try{e.deliver(m,w)}catch{}},h=()=>{if(o!=="front"&&g(o)?.keys)return o;const m=e.front();return m&&g(m)?.keys?m:a&&g(a)?.keys?a:null},b=()=>{const m=e.front();return m&&g(m)?.pads?m:r&&g(r)?.pads?r:null},$=()=>{for(const[m,w]of[...i])i.delete(m),M(m,w);l.clear();for(const m of u)v(m,{kind:"bend",value:0,at:k()});for(const m of c)v(m,{kind:"mod",value:0,at:k()});u.clear(),c.clear();for(const m of p)v(m,{kind:"release-all"});p.clear()},k=()=>typeof performance<"u"?performance.now():Date.now(),M=(m,w,A=k())=>{const T=Number(m.slice(1));m[0]==="p"?v(w,{kind:"pad",pad:T,velocity:0,on:!1,at:A}):v(w,{kind:"note",note:T,velocity:0,on:!1,at:A})},x=()=>{const m=h();m!==y&&(y=m,$())};return{declare(m,w){if(typeof m!="string"||!m)return()=>{};const A={keys:w?.keys===!0,pads:w?.pads===!0},T=t.get(m)??[];return T.push(A),t.set(m,T),n.includes(m)||n.push(m),e.front()===m&&(A.keys&&(a=m),A.pads&&(r=m)),y=h(),()=>{const O=t.get(m);if(!O)return;const S=O.indexOf(A);S>=0&&O.splice(S,1),O.length||t.delete(m)}},drop(m){t.delete(m);const w=n.indexOf(m);w>=0&&n.splice(w,1);for(const[A,T]of[...i])T===m&&i.delete(A);u.delete(m),c.delete(m),p.delete(m),a===m&&(a=null),r===m&&(r=null),x()},shown(m){const w=g(m);w?.keys&&(a=m),w?.pads&&(r=m),x()},pin(m){o=typeof m=="string"&&m?m:"front",x()},get pinned(){return o},keysTarget:h,padsTarget:b,keyInstances:()=>n.filter(m=>g(m)?.keys),message(m,w,A){const T=Number.isFinite(w)?w:k();if(m.type==="note"){const E=`n${m.note}`;if(!m.on){const F=i.get(E);if(F===void 0)return;if(d){l.add(E);return}i.delete(E),M(E,F,T);return}const C=h();if(!C)return;y=C;const N=i.get(E);N!==void 0&&M(E,N,T),l.delete(E),i.set(E,C),p.add(C),v(C,{kind:"note",note:m.note,velocity:Bu(m.velocity),on:!0,at:T,...A?{device:A}:{}});return}if(m.type==="pad"){const E=`p${m.pad}`;if(!m.on){const F=i.get(E);if(F===void 0)return;i.delete(E),M(E,F,T);return}const C=b();if(!C)return;const N=i.get(E);N!==void 0&&M(E,N,T),i.set(E,C),p.add(C),v(C,{kind:"pad",pad:m.pad,velocity:Bu(m.velocity),on:!0,at:T,...A?{device:A}:{}});return}if(m.type==="all-off"){$();return}if(m.type==="bend"){const E=h();if(!E)return;m.value===0?u.delete(E):u.add(E),v(E,{kind:"bend",value:m.value,at:T});return}if(m.controller===km){const E=m.value>=64;if(E===d)return;if(d=E,!E){for(const C of[...l]){const N=i.get(C);i.delete(C),N!==void 0&&M(C,N,T)}l.clear()}return}if(m.controller===wm){const E=h();if(!E)return;const C=Math.max(0,Math.min(1,m.value/127));C===0?c.delete(E):c.add(E),v(E,{kind:"mod",value:C,at:T});return}const O=e.front(),S={channel:m.channel,controller:m.controller,value:m.value,at:T,instance:O||null};for(const E of[...f])try{E(S)}catch{}},releaseAll(){d=!1,$()},onControl(m){return typeof m!="function"?()=>{}:(f.add(m),()=>f.delete(m))},held:()=>Object.fromEntries(i)}}const nS=120,aS=1e3;function de(e,t={},...n){const a=document.createElement(e);for(const[r,o]of Object.entries(t))a.setAttribute(r,o);return a.append(...n),a}function rS(e){return typeof e?.requestMIDIAccess=="function"}function oS(e,t){const n=Number(e);return!Number.isFinite(n)||n<=0||n>t+5||n<t-aS?t:n}const ju=18;function iS(e){const t=e.nav??(typeof navigator>"u"?void 0:navigator),n=e.now??(()=>performance.now()),a=rS(t);let r=a?"off":"none",o=null;const i=new Map;let l="",d=null;const u=de("span",{class:"picker-dot","aria-hidden":"true"}),c=de("span",{class:"picker-label"},"MIDI"),p=de("button",{type:"button",class:"ghost picker-link midi-link","data-midi":r,"aria-haspopup":"dialog","aria-expanded":"false","aria-controls":"midi-pop"},u,c),f=de("div",{class:"midi-pop",id:"midi-pop",role:"dialog","aria-label":"MIDI keyboard"}),y=de("div",{class:"midi"},p,f);a||(y.dataset.unsupported="");const g=()=>{try{return e.store()}catch{return null}},v=()=>[...new Set([...i.values()].map(D=>D.name))];function h(){p.dataset.midi=r;const D=v(),_=ce=>ce.length>ju?`${ce.slice(0,ju-1).trimEnd()}…`:ce,q=r==="on"&&D.length?D.length===1?_(D[0]):`${_(D[0])} +${D.length-1}`:r==="blocked"?"MIDI blocked":"MIDI";c.textContent!==q&&(c.textContent=q);const G=r==="on"&&D.length?D.join(", "):"";G?p.title=G:p.removeAttribute("title"),p.setAttribute("aria-label",r==="on"?D.length?`MIDI: ${D.join(", ")} connected`:"MIDI: connected, no keyboard plugged in":r==="ask"?"MIDI: waiting for the browser":r==="blocked"?"MIDI: blocked by the browser":r==="none"?"MIDI: this browser can't use MIDI keyboards":"MIDI: connect a keyboard"),E()&&M(),e.onChange?.(r)}function b(D,_,q){return de("div",{class:"midi-row"},de("span",{class:"midi-k"},D),de("span",{class:"midi-v"},_,...q?[de("span",{class:"midi-sub","data-midi-sub":""},q)]:[]))}function $(){const D=de("select",{class:"midi-select","data-midi-id":"keys","aria-label":"Keys play"});D.append(de("option",{value:"front"},"The tab in front"));const _=e.router.keyInstances(),q=e.router.pinned;for(const G of _){const ce=e.label(G);ce&&D.append(de("option",{value:G},ce))}return D.value=q!=="front"&&_.includes(q)?q:"front",D.addEventListener("change",()=>x(D.value)),de("span",{class:"midi-dd"},D)}function k(){const D=e.router.keysTarget(),_=D?e.label(D):null;return _?`now ${_}`:"no instrument with keys"}function M(){const D=[],_=G=>de("h4",{class:"midi-head"},G),q=(...G)=>de("p",{class:"midi-fine"},...G);if(r==="none")D.push(_("MIDI keyboard"),de("p",{},"This browser can’t use MIDI keyboards. Open TRIKI in Chrome, Edge or Firefox to play it from one."),q("Safari and every iPhone browser have no Web MIDI."));else if(r==="ask")D.push(_("MIDI keyboard"),de("p",{},"Waiting for your browser. Choose ",de("b",{},"Allow")," in its question at the top left."),q("Firefox asks to add a small site permission first. Said no by mistake? Click the icon left of the address and allow MIDI devices."));else if(r==="blocked"){const G=de("button",{type:"button",class:"midi-btn primary","data-midi-id":"connect"},"Try again");G.addEventListener("click",()=>void T()),D.push(_("MIDI keyboard"),de("p",{},"Your browser blocks MIDI devices for this site."),G,q("Click the icon left of the address, allow MIDI devices, then try again."))}else if(r==="off"){const G=de("button",{type:"button",class:"midi-btn primary","data-midi-id":"connect"},"Connect");G.addEventListener("click",()=>void T()),D.push(_("MIDI keyboard"),de("p",{},"Play TRIKI from a USB keyboard, with real velocity, on the instrument in front."),G,q("Your browser asks once to allow MIDI devices.",de("br"),"Chrome, Edge and Firefox. Not Safari."))}else{const G=v(),ce=de("div",{class:"midi-dev"},de("i",{"aria-hidden":"true"}),G.length?G.join(", "):"No keyboard plugged in"),oe=de("span",{class:"midi-mono","data-midi-id":"last"},G.length?`last: ${l||"nothing yet"}`:"Plug one in: it shows here."),Ae=de("button",{type:"button",class:"midi-link-btn","data-midi-id":"disconnect"},"Disconnect");Ae.addEventListener("click",()=>{O(),N(!0)}),D.push(ce,oe,b("Keys play",$(),k()),de("div",{class:"midi-links"},Ae))}f.replaceChildren(...D)}function x(D){e.router.pin(D),Ui(g(),{...Er(g()),keys:e.router.pinned}),E()&&M()}function m(){p.dataset.activity="",d&&clearTimeout(d),d=setTimeout(()=>{d=null,delete p.dataset.activity},nS)}function w(D){const _=eS(D.name);D.onmidimessage=q=>{const G=X$(q?.data);if(!G)return;const ce=oS(q?.timeStamp,n());if(e.router.message(G,ce,_),!(G.type==="note"&&!G.on)&&(l=Q$(G),m(),E())){const oe=f.querySelector('[data-midi-id="last"]');oe&&(oe.textContent=`last: ${l}`)}},i.set(D.id,{port:D,name:_})}function A(){if(!o)return;const D=new Set;for(const q of o.inputs.values())q.state==="disconnected"||Z$(q.name)||(D.add(q.id),i.has(q.id)||w(q));let _=!1;for(const[q,G]of[...i])D.has(q)||(G.port.onmidimessage=null,i.delete(q),_=!0);_&&e.router.releaseAll(),h()}async function T(D=!1){if(!(!a||!t)&&r!=="on"){D||(r="ask",h());try{o=await t.requestMIDIAccess({sysex:!1}),o.onstatechange=()=>A(),r="on",Ui(g(),{...Er(g()),connected:!0}),A()}catch{o=null,r=D?"off":"blocked",h()}}}function O(){e.router.releaseAll();for(const D of i.values())D.port.onmidimessage=null;i.clear(),o&&(o.onstatechange=null),o=null,l="",r=a?"off":"none",Ui(g(),{...Er(g()),connected:!1}),h()}async function S(){const D=Er(g());if(e.router.pin(D.keys),!a||!D.connected)return;let _="";try{_=(await t.permissions?.query({name:"midi"}))?.state??""}catch{_=""}_==="granted"&&await T(!0)}const E=()=>y.hasAttribute("data-open");function C(){E()||(y.setAttribute("data-open",""),p.setAttribute("aria-expanded","true"),M(),document.addEventListener("pointerdown",F,!0),document.addEventListener("keydown",K,!0))}function N(D=!1){E()&&(y.removeAttribute("data-open"),p.setAttribute("aria-expanded","false"),document.removeEventListener("pointerdown",F,!0),document.removeEventListener("keydown",K,!0),D&&p.focus({preventScroll:!0}))}function F(D){y.contains(D.target)||N()}function K(D){D.key!=="Escape"||!E()||(D.preventDefault(),D.stopPropagation(),N(y.contains(document.activeElement)||document.activeElement===document.body))}return p.addEventListener("click",()=>E()?N():C()),h(),{el:y,get look(){return r},devices:v,last:()=>l,connect:()=>T(),disconnect:O,autoConnect:S,refresh(){E()&&M()},open:C,close:()=>N()}}const Kl="netcomposer.studio.mix.v1",$m={position:Gs,mute:!1,solo:!1,sendA:0,sendB:0,pan:0,shade:0,trim:0},Sm=-12,Am=24,sS=.5;function Em(e){if(typeof e!="number"||!Number.isFinite(e))return 0;const t=Math.round(Math.min(Am,Math.max(Sm,e))*10)/10;return t===0?0:t}const lS=8;function cS(e){return typeof e=="number"&&Number.isInteger(e)&&e>=1&&e<=lS?e:0}function Ka(){return{v:1,channels:{},master:Ue,returns:{a:{on:!0,level:Ue},b:{on:!0,level:Ue}},insert:{on:!1},fx:{},channelFx:{},masterFx:null}}const Ca=(e,t)=>typeof e=="number"&&Number.isFinite(e)?Math.min(1,Math.max(0,e)):t,dS=e=>typeof e=="number"&&Number.isFinite(e)?Math.min(1,Math.max(-1,e)):0,bo=(e,t)=>typeof e=="boolean"?e:t,Wt=e=>e&&typeof e=="object"&&!Array.isArray(e)?e:{};function uS(e){const t=Wt(e);return{position:Ca(t.position,$m.position),mute:bo(t.mute,!1),solo:bo(t.solo,!1),sendA:Math.min(Ue,Ca(t.sendA,0)),sendB:Math.min(Ue,Ca(t.sendB,0)),pan:dS(t.pan),shade:cS(t.shade),trim:Em(t.trim)}}function Mm(e){const t=Ka(),n=Wt(e);if(n.v!==1)return t;const a={};for(const[u,c]of Object.entries(Wt(n.channels)))u.length>0&&u.length<=64&&(a[u]=uS(c));const r=Wt(n.returns),o=(u,c)=>{const p=Wt(u);return{on:bo(p.on,c.on),level:Ca(p.level,c.level)}},i={},l=Wt(n.fx);for(const u of["a","b","insert"])l[u]!==void 0&&(i[u]=l[u]);const d={};for(const[u,c]of Object.entries(Wt(n.channelFx)))u.length>0&&u.length<=64&&c&&typeof c=="object"&&(d[u]=c);return{v:1,channels:a,master:Ca(n.master,t.master),returns:{a:o(r.a,t.returns.a),b:o(r.b,t.returns.b)},insert:{on:bo(Wt(n.insert).on,t.insert.on)},fx:i,channelFx:d,masterFx:n.masterFx&&typeof n.masterFx=="object"?n.masterFx:null}}function Tm(){try{return globalThis.localStorage??null}catch{return null}}function pS(e=Tm()){try{const t=e?.getItem(Kl);return t?Mm(JSON.parse(t)):Ka()}catch{return Ka()}}function Lm(e,t=Tm()){try{return t?.setItem(Kl,JSON.stringify(e)),t!==null}catch{return!1}}const Ia=-48,Vu=24,fS=-1,Ys=32,hS=250,mS=1200,gS=.2,Cm=1.5,bS=[-48,-24,-12,0],Xs="−",Hu=e=>e>0?20*Math.log10(e):-1/0;function Wa(e){return e>Ia?e>=0?1:(e-Ia)/-Ia:0}function Im(e){return e>0?e>=Vu?1:e/Vu:0}function Js(e,t=!1){if(t)return`${e>.05?Xs:""}${Math.abs(e).toFixed(1)} dB`;if(!(e>Ia))return"—";const n=Math.round(e*10)/10;return`${n<0?Xs:n>0?"+":""}${Math.abs(n).toFixed(1)}`}function it(e,t,n){const a=e.createElement("span");return a.className=t,n!==void 0&&(a.textContent=n),a}function yS(e=globalThis.document){wS(e);const t=e.createElement("div");t.className="nc-comp-gauge",t.setAttribute("aria-hidden","true");for(const[a,r]of[["in","In"],["gr","GR"],["out","Out"]]){t.append(it(e,"nc-comp-gauge-label",r));const o=it(e,"nc-comp-gauge-bar");o.dataset.ncGauge=a,o.append(it(e,"nc-comp-gauge-fill"),it(e,"nc-comp-gauge-peak")),a!=="gr"&&o.append(it(e,"nc-comp-gauge-hot")),a==="in"&&o.append(it(e,"nc-comp-gauge-th")),t.append(o,it(e,"nc-comp-gauge-val",a==="gr"?Js(0,!0):Js(-1/0)))}const n=it(e,"nc-comp-gauge-ticks");for(const a of bS){const r=it(e,"",a===0?"0":`${Xs}${-a}`);r.style.left=`${Wa(a)*100}%`,n.append(r)}return t.append(it(e,""),n,it(e,"")),t}const vS=`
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
`;function wS(e){if(!e?.head||e.head.querySelector("style[data-nc-comp-gauge]"))return;const t=e.createElement("style");t.dataset.ncCompGauge="",t.textContent=vS,e.head.append(t)}const yo=new WeakMap,Uu=new WeakMap;function Gu(e,t,n){const a=e.ownerDocument?.defaultView;if(typeof a?.getComputedStyle!="function")return n;const r=String(a.getComputedStyle(e).getPropertyValue(`--nc-ui-${t}`)??"").trim(),o=Number.parseFloat(r);return Number.isFinite(o)?r.endsWith("ms")?o/1e3:o:n}const vo=e=>e.doc.defaultView?.performance?.now()??Date.now();function kS(e){let t=Uu.get(e);if(t)return t;const n=e.defaultView;t={doc:e,recs:new Set,io:null,raf:0,timer:0,last:0,loud:0,idle:!1};const a=n?.IntersectionObserver;return a&&(t.io=new a(r=>{for(const o of r){const i=yo.get(o.target);i&&(i.seen=o.isIntersecting,wo(i))}ko(t)})),e.addEventListener("visibilitychange",()=>{for(const r of t.recs)wo(r);ko(t)}),Uu.set(e,t),t}function wo(e){const t=e.loop.io?e.seen&&e.el.isConnected:e.el.isConnected,n=!e.dead&&!!e.source&&t&&e.loop.doc.visibilityState!=="hidden";if(n&&!e.open){const a=typeof e.source.open=="function"?e.source.open():!0;e.open=a!==!1,e.open&&(e.loop.loud=vo(e.loop))}else!n&&e.open&&(e.open=!1,e.source?.close?.(),Zs(e))}function ko(e){let t=!1;for(const n of e.recs)n.open&&(t=!0);if(!t)return Nm(e);e.idle&&e.timer&&(e.doc.defaultView?.clearTimeout(e.timer),e.timer=0,e.idle=!1,e.loud=vo(e)),!e.raf&&!e.timer&&Qs(e,!1)}function Qs(e,t){const n=e.doc.defaultView;n&&(t?e.timer=n.setTimeout(()=>(e.timer=0,Gi(e,vo(e))),hS):typeof n.requestAnimationFrame=="function"?e.raf=n.requestAnimationFrame(a=>(e.raf=0,Gi(e,a))):e.timer=n.setTimeout(()=>(e.timer=0,Gi(e,vo(e))),Ys))}function Nm(e){const t=e.doc.defaultView;e.raf&&t?.cancelAnimationFrame?.(e.raf),e.timer&&t?.clearTimeout(e.timer),e.raf=0,e.timer=0,e.idle=!1,e.last=0}function Gi(e,t){if(e.last&&!e.idle&&t-e.last<Ys-4)return Qs(e,!1);const n=e.last?Math.min(.25,(t-e.last)/1e3):Ys/1e3;e.last=t;let a=!1,r=!1;for(const o of e.recs){if(!o.el.isConnected){o.placed&&Fm(o);continue}o.placed=!0,o.open&&(a=!0,xS(o,n,t)&&(e.loud=t),o.disp.some(i=>i>0)&&(r=!0))}if(!a)return Nm(e);e.idle=t-e.loud>mS&&!r,Qs(e,e.idle)}function xS(e,t,n){e.fall<0&&(e.fall=Gu(e.el,"motion-meter-fall",gS),e.hold=Gu(e.el,"motion-meter-hold",Cm));let a=null;try{a=e.source.read()}catch{a=null}const r=e.on();!r&&e.wasOn&&(e.disp[1]=e.disp[2]=0,e.peakDb[1]=0,e.peakDb[2]=-1/0),e.wasOn=r;const o=Hu(Number(a?.in)||0),i=r?Hu(Number(a?.out)||0):-1/0,l=r?Math.max(0,Number(a?.gr)||0):0,d=[Wa(o),Im(l),Wa(i)],u=[o,l,i],c=e.fall>0?Math.exp(-t/e.fall):0;for(let p=0;p<3;p++){const f=d[p];e.disp[p]=f>=e.disp[p]?f:f+(e.disp[p]-f)*c,e.disp[p]<.001&&(e.disp[p]=0);const y=u[p]>=e.peakDb[p];(y||n-e.peakAt[p]>e.hold*1e3)&&(y?(e.peakDb[p]=u[p],e.peakAt[p]=n):e.peakDb[p]=Math.max(p===1?l:u[p],e.peakDb[p]-t*20))}return Wl(e,r),o>Ia||l>0}function Wl(e,t){const n=e.el.querySelectorAll(":scope > .nc-comp-gauge-bar"),a=e.el.querySelectorAll(":scope > .nc-comp-gauge-val"),r=t?"false":"true";e.el.dataset.ncOff!==r&&(e.el.dataset.ncOff=r);for(let d=0;d<3;d++){const u=n[d];if(!u)continue;const c=d===1,p=Math.round(e.disp[d]*1e3)/1e3,f=c?Im(e.peakDb[d]):Wa(e.peakDb[d]),y=!c&&e.peakDb[d]>=fS?"true":"false",g=`${p}|${Math.round(f*1e3)}|${y}`;if(e.shown[d]!==g){e.shown[d]=g;const h=u.children[0],b=u.children[1];h.style.transform=`scaleX(${p})`,b.style.left=c?`${(1-f)*100}%`:`${f*100}%`,b.hidden=f<=0,u.dataset.hot=y}const v=Js(e.peakDb[d],c);a[d]&&a[d].textContent!==v&&(a[d].textContent=v)}const o=e.el.querySelector(".nc-comp-gauge-th"),i=e.threshold(),l=typeof i=="number"&&Number.isFinite(i)?`${Wa(i)*100}%`:"";o&&o.style.left!==l&&(o.style.left=l,o.hidden=!l)}function Zs(e){e.disp=[0,0,0],e.peakDb=[-1/0,0,-1/0],e.peakAt=[0,0,0],e.shown=["","",""],Wl(e,e.on())}function Fm(e){e.open&&(e.open=!1,e.source?.close?.()),e.dead=!0,e.loop.recs.delete(e),e.loop.io?.unobserve(e.el),yo.get(e.el)===e&&yo.delete(e.el)}function $S(e,t){const n=e.ownerDocument??globalThis.document,a=kS(n),r={el:e,loop:a,open:!1,dead:!1,seen:!1,placed:!1,source:t?.source??null,threshold:t?.threshold??(()=>null),on:t?.on??(()=>!0),wasOn:!0,disp:[0,0,0],peakDb:[-1/0,0,-1/0],peakAt:[0,0,0],shown:["","",""],fall:-1,hold:Cm};if(yo.set(e,r),a.recs.add(r),a.io?.observe(e),Zs(r),!a.io){const o=n.defaultView,i=()=>{wo(r),ko(a)};typeof o?.requestAnimationFrame=="function"?o.requestAnimationFrame(i):setTimeout(i,0)}return{set(o){if(r.dead)return;r.threshold=o?.threshold??r.threshold,r.on=o?.on??r.on;const i=o?.source??null;i!==r.source&&(r.open&&(r.open=!1,r.source?.close?.()),r.source=i,Zs(r)),Wl(r,r.on()),wo(r),ko(a)},destroy(){Fm(r)}}}const Ku=new WeakMap;function SS(e,t){if(!e)return null;let n=Ku.get(e);if(!n||!n.el.isConnected||n.el.parentElement!==e){n?.binding.destroy();const a=yS(e.ownerDocument);t?.help&&(a.dataset.ncHelp=t.help);const r=t?.after??e.querySelector(":scope > .nc-ui-fx-hd");r&&r.parentElement===e?r.after(a):e.prepend(a),n={el:a,binding:$S(a,t)},Ku.set(e,n)}else n.binding.set(t);return t?.color&&n.el.style.setProperty("--nc-gauge-gr",t.color),n.el}const Wo=3;function AS(e,t=Wo){return Math.max(1,Math.ceil(e/t))}function Wu(e,t=Wo){return Math.max(0,Math.floor(e/t))}function ES(e,t,n,a=null,r=Wo){const o=AS(n.length,r)-1;if(!e||e.key!==t)return 0;const i=a===null?-1:n.indexOf(a);if(i>=0)return Wu(i,r);const l=new Set(e.ids);let d=-1;return n.forEach((u,c)=>{l.has(u)||(d=c)}),d>=0?Wu(d,r):Math.min(o,Math.max(0,e.page))}const MS=["M0 10 L0 1 L20 1 L20 10","M0 10 C3 10 6 1 12 1 L20 1","M0 10 C10 10 16 6 20 1 L20 10","M0 10 L0 1 L3 1 C5 1 6 9 11 10 L20 10","M0 8 C8 8 12 2 20 2"],Mr="Custom";function Yu(e,t){const n={};for(const a of fe("gate")?.dials??[])n[a.key]=Number(e.getParam(t,a.key)??a.default);return n}function TS(e,t,n,a,r){const o=fe("gate"),i=m=>o?.dials.find(w=>w.key===m),l=t.getPattern(n)??{levels:Array(16).fill(100),shapes:Array(16).fill(0)},d=Yu(t,n),u=d.steps===8?8:16,c=lf(d),p=m=>`hack-${e}-${n}-${m}`,f=xy({dials:d,pattern:l}),y=(m,w)=>{t.setParam(n,m,w),r.render()},g=(m,w)=>{const A=i(m);return A?.options?{type:"choice",id:p(m),label:A.label,caption:w,value:String(d[m]),options:A.options.map(T=>({value:String(T.value),label:T.label})),onChange:T=>y(m,Number(T))}:null},v=m=>{const w=i(m);return w?r.dial(w):null},h={type:"levelSteps",id:p("steps-strip"),label:`${f===Mr?"Gate":f} steps`,steps:l.levels.slice(0,u).map((m,w)=>({level:m/100,shape:l.shapes[w]})),played:c,swing:.5+.25*(d.swing??0)/100,on:a,shapes:vy.map((m,w)=>({value:w,label:m,icon:MS[w]})),curve:(m,w)=>Sy(d,l,m,w),onLevels:m=>{const w=l.levels.slice();m.forEach((A,T)=>{w[T]=Math.round(A*100)}),t.setPattern(n,{levels:w}),r.render()},onShape:(m,w)=>{const A=l.shapes.slice();A[m]=w,t.setPattern(n,{shapes:A}),r.render()},onShapeAll:m=>{t.setPattern(n,{shapes:Array(16).fill(m)}),r.render()},playhead:()=>{const m=t.beatAt(r.heardAt());return m?{step:$y(Yu(t,n),m.beat,m.beatsPerBar),locked:m.locked}:null},help:Z["gate:steps"]},$=[{type:"select",id:p("pattern"),label:"Pattern",value:f,options:[...Wn.map(m=>({value:m.name,label:m.name})),{value:Mr,label:Mr}],onChange:m=>{m!==Mr&&(t.setGatePattern(n,m),r.render())}},h,g("rate","Rate"),v("swing"),v("depth"),v("mix")],k=d.mode===1,M=[g("steps","Steps"),g("mode","Mode"),v("smooth"),v("spread"),...k?[v("res")]:[]],x=m=>m!==null;return{controls:$.filter(x),more:M.filter(x)}}const Pm=e=>!!e&&typeof e=="object"&&Array.isArray(e.chain);function LS(e,t){if(!Pm(e))return null;const n=e.chain.findIndex(a=>a?.id===t);return n<0?null:{slot:JSON.parse(JSON.stringify(e.chain[n])),index:n}}function CS(e,t,n){if(!Pm(e)||e.chain.length>=n||e.chain.some(r=>r?.id===t.slot.id))return null;const a=e.chain.slice();return a.splice(Math.max(0,Math.min(a.length,t.index)),0,t.slot),{...e,v:2,chain:a}}const Xu="plugin-url",Ki="plugin-folder",Ju="plugin-files",Wi="kept:",Yi="forget:",Xi="listed:",IS="../plugins/registry.json",W={urlTitle:"Load a plugin from a URL",urlBody:"Paste the address of the plugin's plugin.json.",urlField:"Address",urlPlaceholder:"https://…/plugin.json",urlNext:"Next",warnTitle:"Run this plugin?",warnBody:e=>`This runs code from ${e} in your browser. Only load plugins from people you trust. Listed plugins are checked; this one is not.`,warnLoad:"Load and run",badUrl:"That isn't a plugin address. Use https://, or http://localhost while you build one.",badUrlLocal:"Plugins load from this computer for now: pick its files, or use http://localhost while you build one.",urlPlaceholderLocal:"http://localhost:…/plugin.json",folder:"Load plugin folder…",files:"Load plugin from files…",url:"Load plugin from URL…",thisComputer:"this computer",kept:e=>`${e} (this computer)`,fileWarnBody:(e,t)=>`This runs ${e} by ${t}, from files on this computer, in your browser. Only run code you made or trust. It is kept in this browser until you remove it.`,forget:e=>`Remove ${e} from this computer…`,forgetTitle:e=>`Remove ${e}?`,forgetBody:"This browser forgets its copy. Slots that use it keep their dials and play as a wire after a reload.",forgetConfirm:"Remove",forgotten:e=>`${e} is removed from this computer.`,reloadToUse:(e,t)=>`Kept ${e} ${t}. Reload the page to hear the new code.`,reloadToHear:e=>`${e} has new code. Reload the page to hear it; until then the old code plays.`,reloadAction:"Reload",newCode:"Reload page: new code.",stuck:(e,t)=>`${e} on ${t} got stuck in a loop and was stopped. The rest of the mix plays on.`,frozenTitle:"The sound stopped",frozenBody:e=>`${e} froze the audio on this page, and it can't be restarted here. In a new tab your mix comes back with ${e} off (add it again to retry). This page stops saving.`,frozenOpen:"Open new tab",frozenStay:"Stay here",frozenShort:"Stopped: froze audio.",notKept:"Not on this computer.",pickAgain:"Pick files…",badUrlShort:"Not a plugin address.",failedShort:"Couldn't load it.",missing:"Missing: not loaded.",missingNoUrl:"Missing: no address saved.",through:"Sound passes through.",dialsKept:"Its dials are kept.",from:e=>`From ${e}`,load:"Load",loadAsk:"Load…",loading:"Loading…",retry:"Remove, add to retry."};function NS(e){const t={1:"Stopped: failed to start.",2:"Stopped: it crashed.",3:"Stopped: bad numbers.",4:"Stopped: a dial crashed it.",5:"Stopped: code not loaded.",6:"Stopped: stuck in a loop."};for(const[n,a]of Object.entries(Ur))if(a===e)return t[Number(n)];return"Stopped."}function ba(e){if(go(e))return W.thisComputer;try{return new URL(e).host||e}catch{return e}}function FS(e,t,n=!0){let a;try{a=new URL(e.trim(),t)}catch{return null}const r=/^(localhost|127\.0\.0\.1|\[::1\])$/.test(a.hostname);return a.protocol==="https:"&&(n||r)||a.protocol==="http:"&&r?a.href:null}function PS(e){const t=new URL(IS,e.base).href;let n=[];const a=new Set,r=new Map,o=[],i=new Set,l=()=>{for(const x of i)x()},d=x=>String(x?.message??x).replace(/^nc-fx plugins?: /,""),u=e.remote!==!1,c=e.store??ym();let p=[];const f=new Map,y=new Set,g=x=>{y.has(x)||(y.add(x),l())},v=e.frozen,h=async()=>{try{p=await c.list()}catch(x){console.warn(`Studio plugins: can't read this computer's plugins (${d(x)})`)}l()},b=h(),$=u?my(t,{fetch:e.fetch}).then(x=>{n=x.registry.plugins;for(const w of x.errors)console.warn(`Studio plugins: registry ${w}`);l();const m=o.splice(0);m.length&&M.restore(m)}).catch(x=>{console.info(`Studio plugins: no listed plugins (${d(x)})`)}):Promise.resolve(),k=async(x,m)=>{a.add(x),r.delete(x),l();try{const{entry:w,stale:A}=await m();return w.plugin&&(A&&g(w.plugin.id),v?.clear(w.plugin.id)),w.type}catch(w){throw r.set(x,d(w)),w}finally{a.delete(x),l()}},M={listed:()=>n,loaded:()=>jb().filter(x=>!x.plugin.listed&&!go(x.plugin.url)),remote:u,local:()=>p,stale:x=>y.has(x),frozen:x=>!!v?.has(x),async addPicked(x){const m=await P$(x);v?.clear(m.id);const w=fe(`plugin:${m.id}`);if(w){const T=w.plugin?.version===m.version&&f.get(m.id)===m.sha256;return await c.put(m),await h(),T||g(m.id),T?{type:w.type}:{reload:!0}}const A=await k(m.id,()=>ed(e.ctx,{manifest:m.manifest,dsp:m.dsp,dspName:m.dspName},{moduleUrl:e.moduleUrl,url:Pu(m.id)}));return f.set(m.id,m.sha256),await c.put(m),await h(),{type:A}},async loadKept(x){v?.clear(x);const m=fe(`plugin:${x}`),w=await c.get(x);if(m){const T=f.get(x);return w&&T&&T!==w.sha256&&g(x),m.type}if(!w)throw new Error(W.notKept);const A=await k(x,()=>ed(e.ctx,{manifest:w.manifest,dsp:w.dsp,dspName:w.dspName},{moduleUrl:e.moduleUrl,url:Pu(x)}));return f.set(x,w.sha256),A},async forget(x){await c.remove(x),await h()},listingFor(x){const m=n.find(A=>A.id===x.id);if(!m)return null;const w=new URL(m.manifest,t).href;return!x.url||x.url===w?m:null},loading:x=>a.has(x),async loadListed(x){v?.clear(x);const m=fe(`plugin:${x}`);if(m)return m.type;await $;const w=n.find(A=>A.id===x);if(!w)throw new Error(`${x} isn't listed`);return k(x,()=>gy(e.ctx,w,t,{moduleUrl:e.moduleUrl,fetch:e.fetch}))},loadUrl(x){return k("url",()=>rf(e.ctx,x,{moduleUrl:e.moduleUrl,fetch:e.fetch,base:e.base}))},restore(x){for(const m of x)if(!(m.status!=="missing"||a.has(m.id)||fe(`plugin:${m.id}`))&&!v?.has(m.id)){if(go(m.url)){b.then(()=>{p.some(w=>w.id===m.id)&&!a.has(m.id)&&!fe(`plugin:${m.id}`)&&M.loadKept(m.id).catch(()=>{})});continue}if(u){if(!n.length){o.some(w=>w.id===m.id)||o.push(m);continue}M.listingFor(m)&&M.loadListed(m.id).catch(()=>{})}}},onChange(x){return i.add(x),()=>i.delete(x)},problem:x=>r.get(x)??null,clearProblem(x){r.delete(x)&&l()}};return M}const Dm="netcomposer.studio.sends.v2";function DS(e){try{return e?.getItem(Dm)==="1"}catch{return!1}}function RS(e,t){try{e?.setItem(Dm,t?"1":"0")}catch{}}function OS(e,t){try{return!!(e?.matchMedia(t.portrait).matches||e?.matchMedia(t.landscape).matches)}catch{return!1}}function xo(e){return e.hacksShown!==null?{kind:"stack",id:e.hacksShown}:e.sendsShown?{kind:"sends"}:{kind:"none"}}function zS(e){return xo(e).kind==="sends"?{hacksShown:null,sendsShown:!1}:{hacksShown:null,sendsShown:!0}}function BS(e){for(const t of e)if(t.sendA>0||t.sendB>0)return!0;return!1}function Qu(e,t){return e&&!t}function _S(e,t,n){return e&&xo(t).kind==="none"&&n.every(a=>a===0)}const Rm="netcomposer.studio.strip-fold.v1";function Om(e){try{const t=e?.getItem(Rm),n=t?JSON.parse(t):[];return new Set(Array.isArray(n)?n.filter(a=>typeof a=="string"):[])}catch{return new Set}}function zm(e,t){try{e?.setItem(Rm,JSON.stringify([...t].sort()))}catch{}return t}function Bm(e,t,n){const a=new Set(Om(e));return n?a.add(t):a.delete(t),zm(e,a)}function qS(e,t){return Bm(e,t,!1)}function jS(e,t){const n=new Set(t),a=Om(e),r=new Set([...a].filter(o=>n.has(o)));return r.size===a.size?a:zm(e,r)}function VS(e,t){if(!e.includes(t.id))return[...e];const n=e.filter(o=>o!==t.id),a=t.before===null?-1:n.indexOf(t.before),r=a<0?n.length:a;return[...n.slice(0,r),t.id,...n.slice(r)]}function HS(e,t,n){const a=e.indexOf(t);if(a<0)return null;const r=a+n;return r<0||r>=e.length?null:n<0?{id:t,before:e[r]}:{id:t,before:e[r+1]??null}}function _m(e,t){if(e.length===0)return null;let n=e[0],a=Number.POSITIVE_INFINITY;for(const r of e){const o=t<r.left?r.left-t:t>r.left+r.width?t-(r.left+r.width):0;o<a&&(n=r,a=o)}return{target:n.id,side:t<n.left+n.width/2?"before":"after"}}function el(e,t,n){const a=e.indexOf(n.target);if(a<0||!e.includes(t))return null;const r=n.side==="before"?n.target:e[a+1]??null;if(r===t)return null;const o={id:t,before:r};return VS(e,o).every((l,d)=>l===e[d])?null:o}const US=-18,GS=-20,qm=3,KS=[-20,-10,-7,-5,-3,-2,-1,0,1,2,3],Zu=[-20,-10,-7,-5,-3,0,1,2,3],WS=.3,YS=6.638/WS,XS=48;function JS(e){return e-US}function jm(e){return Number.isFinite(e)?Math.min(1,Math.max(0,10**((e-qm)/20))):e>0?1:0}function QS(e){return e>0?jm(JS(20*Math.log10(e))):0}function Yl(e){return(Math.min(1,Math.max(0,e))*2-1)*XS}const ep={x:0,v:0};function ZS(e,t,n,a=!1){if(a)return{x:t,v:0};if(!(n>0))return e;const r=YS,o=e.x-t,i=e.v+r*o,l=Math.exp(-r*n),d=t+(o+i*n)*l,u=(e.v-r*i*n)*l;return d>=1?{x:1,v:0}:d<=0?{x:0,v:0}:{x:d,v:u}}function eA(e,t){return Math.abs(e.x-t)<1e-4&&Math.abs(e.v)<.001}const Vm="netcomposer.studio.vu.v1";function tA(e){try{return e?.getItem(Vm)==="1"}catch{return!1}}function nA(e,t){try{e?.setItem(Vm,t?"1":"0")}catch{}}const Hm="netcomposer.studio.vu-fold.v1";function aA(e){try{return e?.getItem(Hm)==="1"}catch{return!1}}function rA(e,t){try{e?.setItem(Hm,t?"1":"0")}catch{}}const oA="http://www.w3.org/2000/svg",tl=200,Ji=112,Rn=tl/2,Na=132,tp=100,iA=108,sA=105,lA=116,cA=103,dA=112,St=(e,t)=>{const n=document.createElementNS(oA,e);for(const[a,r]of Object.entries(t))n.setAttribute(a,String(r));return n},np=e=>Math.round(e*100)/100;function Fa(e,t){const n=Yl(jm(e))*Math.PI/180;return[np(Rn+t*Math.sin(n)),np(Na-t*Math.cos(n))]}function ap(e,t,n){const[a,r]=Fa(e,n),[o,i]=Fa(t,n);return`M ${a} ${r} A ${n} ${n} 0 0 1 ${o} ${i}`}const uA=e=>e>0?`+${e}`:e<0?`−${-e}`:"0";function rp(e){const t=St("svg",{class:"vu-meter",viewBox:`0 0 ${tl} ${Ji}`,role:"img","aria-label":`${e==="L"?"Left":"Right"} VU meter`,"data-vu-side":e});t.append(St("rect",{class:"vu-face",x:.5,y:.5,width:tl-1,height:Ji-1,rx:4})),t.append(St("path",{class:"vu-arc",d:ap(GS,0,tp)})),t.append(St("path",{class:"vu-zone",d:ap(0,qm,cA)}));for(const o of KS){const[i,l]=Fa(o,tp),[d,u]=Fa(o,Zu.includes(o)?iA:sA);t.append(St("line",{class:o>0?"vu-tick vu-red":"vu-tick",x1:i,y1:l,x2:d,y2:u}))}for(const o of Zu){const[i,l]=Fa(o,lA),d=St("text",{class:o>0?"vu-num vu-red":"vu-num",x:i,y:l,"text-anchor":"middle"});d.textContent=Math.abs(o)===20||o===3?uA(o):String(Math.abs(o)),t.append(d)}const n=St("text",{class:"vu-legend",x:Rn,y:92,"text-anchor":"middle"});n.textContent="VU";const a=St("text",{class:"vu-side",x:10,y:Ji-10});a.textContent=e;const r=St("line",{class:"vu-needle",x1:Rn,y1:Na,x2:Rn,y2:Na-dA,transform:`rotate(${Yl(0)} ${Rn} ${Na})`});return t.append(n,a,r),{svg:t,needle:r}}function pA(e){const t=document.createElement("div");t.className="vu",t.dataset.vu="",t.setAttribute("role","group"),t.setAttribute("aria-label","VU meters");const n=document.createElement("div");n.className="vu-hd";const a=document.createElement("button");a.type="button",a.className="nc-fold-toggle",a.dataset.vuFold="";const r=document.createElement("span");r.className="nc-fold-tri",r.setAttribute("aria-hidden","true"),a.append(r),a.setAttribute("data-nc-help",Z["vu:fold"]);const o=document.createElement("span");o.className="nc-strip-name vu-name",o.textContent="Meters",o.setAttribute("data-nc-help",Z["vu:module"]);const i=document.createElement("button");i.type="button",i.className="nc-page-action vu-hide",i.dataset.vuRemove="",i.textContent="Hide",i.setAttribute("aria-label","Hide VU meters"),i.setAttribute("data-nc-help",Z["vu:remove"]),i.addEventListener("click",()=>e.onRemove(i)),n.append(a,o,i);const l=document.createElement("div");l.className="vu-mini",l.setAttribute("aria-hidden","true");const d=["L","R"].map(b=>{const $=document.createElement("span");$.className="vu-bar",$.dataset.side=b;const k=document.createElement("span");return k.className="vu-bar-fill",$.append(k),l.append($),k});let u=e.folded;const c=()=>{t.toggleAttribute("data-folded",u),a.setAttribute("aria-expanded",u?"false":"true"),a.setAttribute("aria-label",u?"Expand VU meters":"Minimize VU meters"),a.title=u?"Expand":"Minimize"};c(),a.addEventListener("click",()=>{u=!u,c(),e.onFold(u)});const p=rp("L"),f=rp("R");t.append(n,p.svg,f.svg,l);const y=matchMedia("(prefers-reduced-motion: reduce)"),g=[ep,ep],v=[Number.NaN,Number.NaN],h=[p.needle,f.needle];return{el:t,frame(b,$){let k=!1;for(const M of[0,1]){const x=b?QS(b[M]):0;g[M]=ZS(g[M],x,$,y.matches),(!eA(g[M],x)||x>0)&&(k=!0);const m=Math.round(Yl(g[M].x)*10)/10;m!==v[M]&&(v[M]=m,h[M].setAttribute("transform",`rotate(${m} ${Rn} ${Na})`),d[M].style.transform=`scaleY(${Math.max(0,Math.min(1,g[M].x)).toFixed(3)})`,t.dataset[M===0?"vuL":"vuR"]=m.toFixed(1))}return k}}}const fA="netcomposer.studio.hidden.v1",Tr=1/120,At="master",op="Inserts",hA="(max-width: 768px)",Um=8,_r=e=>f$(mo(e)),ip=e=>{const t=_r(e);return t==="−∞"?"off":`${t} dB`};function mA(e,t){return Bn.find(n=>n.type===e)?.dials.find(n=>n.key===t)}function gA(e,t,n){const a=n.bpm,r=L=>{const P=n.order(),z=P.indexOf(L);return z<0?P.length:z},o=(L,P,z,H)=>{const j=mA(z,H);if(!j||!P)return null;const te=Number(P.getParam(z,H)??j.default),ie=`mix-${L}-${H}`;return j.options?{type:"select",id:ie,label:j.label,value:String(te),options:j.options.map(V=>({value:String(V.value),label:V.label})),onChange:V=>{P.setParam(z,H,Number(V)),me.render()}}:{type:"slider",id:ie,label:j.label,min:j.min,max:j.max,step:j.step??1,taper:gd(j),value:te,valueText:j.format(te,a()),onChange:V=>{P.setParam(z,H,V),me.render()}}},i=(L,P,z,H)=>H.map(j=>o(L,P,z,j)).filter(j=>j!==null),l=matchMedia(hA);let d=null;const u=L=>{d=L,me.render()},c=L=>u(d===L?null:L);l.addEventListener("change",()=>me.render());const p=(L,P,z,H)=>{L.setParam(P,z,H),me.render()},f=(L,P,z,H)=>Jy(P,z,{id:`hack-${L}-${z}-graph`,on:H,set:(j,te)=>p(P,z,j,te),help:{graph:Z["eq:graph"],low:Z["eq:low"],lowmid:Z["eq:lowmid"],mid:Z["eq:mid"],highmid:Z["eq:highmid"],high:Z["eq:high"]}}),y=(L,P,z,H)=>{const j=Number(P.getParam(z,H.key)??H.default),te=`hack-${L}-${z}-${H.key}`,ie=V=>p(P,z,H.key,V);return H.options?{type:"select",id:te,label:H.label,value:String(j),options:H.options.map(V=>({value:String(V.value),label:V.label})),onChange:V=>ie(Number(V))}:{type:"slider",id:te,label:H.label,min:H.min,max:H.max,step:H.step??.001,taper:gd(H),value:j,valueText:zo(H,j,a()),onChange:ie}},g="",v={plate:{mix:30},delay:{mix:30},compressor:{threshold_db:-18,ratio:40,makeup_db:3},drive:{drive_db:6}};let h=Ix(Ce(),`${At}/${dm}`);const b=L=>({folded:h.has(L),onFold:P=>{h=lm(Ce(),L,P),me.render()},foldHelp:Z["fx:fold"]}),$=n.plugins;$?.onChange(()=>me.render());const k=new Map,M=L=>String(L?.message??L).replace(/^nc-fx plugins?: /,""),x=(L,P,z)=>{k.set(L,P),me.render(),Ct({message:z,duration:9e3,anchor:pe.el.querySelector(`[data-nc-id='hack-${L}-add']`)})},m=(L,P)=>{const z=Ct({message:P,duration:12e3,actionLabel:W.reloadAction,onAction:()=>location.reload(),anchor:pe.el.querySelector(`[data-nc-id='hack-${L}-add']`)});z.el.dataset.pluginReload=L},w=L=>fe(L)?.label??L,A=L=>!!L&&L.startsWith("plugin:")&&!!$?.stale(L.slice(7)),T=async(L,P,z)=>{if(!$)return null;const H=z??await iv({title:W.urlTitle,body:W.urlBody,field:{label:W.urlField,placeholder:$.remote?W.urlPlaceholder:W.urlPlaceholderLocal,type:"url"},confirmLabel:W.urlNext,returnFocus:P??void 0});if(!H)return null;const j=FS(H,location.href,$.remote);if(!j)return x(L,W.badUrlShort,$.remote?W.badUrl:W.badUrlLocal),null;if(!await gt({title:W.warnTitle,body:W.warnBody(ba(j)),confirmLabel:W.warnLoad,danger:!0,returnFocus:P??void 0}))return null;try{const ie=await $.loadUrl(j);return A(ie)&&m(L,W.reloadToHear(w(ie))),ie}catch(ie){return ie?.reload?(k.set(L,W.failedShort),me.render(),m(L,M(ie))):x(L,W.failedShort,M(ie)),null}},O=L=>{const P=document.createElement("input");return P.type="file",P.hidden=!0,P.dataset.ncId="plugin-files",L?P.webkitdirectory=!0:(P.multiple=!0,P.accept=".json,.js,.mjs,application/json,text/javascript"),document.body.append(P),new Promise(z=>{const H=j=>{P.remove(),z(j)};P.addEventListener("change",()=>H(P.files?.length?[...P.files]:null)),P.addEventListener("cancel",()=>H(null)),P.click()})},S=async(L,P,z)=>{if(!$)return null;const H=await O(z);if(!H)return null;let j;try{j=await F$(H)}catch(ie){return x(L,W.failedShort,M(ie)),null}if(!await gt({title:W.warnTitle,body:W.fileWarnBody(j.manifest.name,j.manifest.author),confirmLabel:W.warnLoad,danger:!0,returnFocus:P??void 0}))return null;try{const ie=await $.addPicked(j);return"reload"in ie?(m(L,W.reloadToUse(j.manifest.name,j.manifest.version)),null):ie.type}catch(ie){return x(L,W.failedShort,M(ie)),null}},E=async(L,P,z)=>{if(!$)return;const H=$.local().find(te=>te.id===P)?.name??P;await gt({title:W.forgetTitle(H),body:W.forgetBody,confirmLabel:W.forgetConfirm,danger:!0,returnFocus:z??void 0})&&(await $.forget(P),Ct({message:W.forgotten(H),duration:5e3,anchor:pe.el.querySelector(`[data-nc-id='hack-${L}-add']`)}))},C=async(L,P,z,H)=>{k.delete(L);let j=z;if(z===Ki||z===Ju)j=await S(L,H,z===Ki);else if(z.startsWith(Yi))await E(L,z.slice(Yi.length),H),j=null;else if(z.startsWith(Wi)&&$){me.render();try{j=await $.loadKept(z.slice(Wi.length)),A(j)&&m(L,W.reloadToHear(w(j)))}catch(te){x(L,W.failedShort,M(te)),j=null}}else if(z===Xu)j=await T(L,H);else if(z.startsWith(Xi)&&$){me.render();try{j=await $.loadListed(z.slice(Xi.length))}catch(te){x(L,W.failedShort,M(te)),j=null}}j&&P.addEffect(j,{dials:v[j]}),me.render()},N=()=>$?[...$.listed().map(L=>({value:`${Xi}${L.id}`,label:L.name,group:"Plugins"})),...$.local().map(L=>({value:`${Wi}${L.id}`,label:W.kept(L.name),group:"Plugins"})),...$.loaded().map(L=>({value:L.type,label:`${L.label} (${ba(L.plugin.url)})`,group:"Plugins"})),{value:Ki,label:W.folder,group:"Plugins"},{value:Ju,label:W.files,group:"Plugins"},{value:Xu,label:W.url,group:"Plugins"},...$.local().map(L=>({value:`${Yi}${L.id}`,label:W.forget(L.name),group:"Plugins"}))]:[];let F=null,K=null,D=null;const _=L=>t.masterFx===L||t.list().some(P=>P.fx===L),q=L=>requestAnimationFrame(()=>pe.el.querySelector(L)?.focus()),G=(L,P,z,H,j,te,ie)=>{const V=LS(z.getState(),H);if(!V||!z.removeEffect(H))return;const Te=!!ie&&ie===document.activeElement;if(D?.close(),me.render(),Te){const on=z.getChain()[V.index];q(on?`[data-nc-id='hack-${L}-${on.id}'] [data-nc-fx-remove]`:`#hack-${L}-add-type`)}const ee=Ct({message:`${j} removed from ${P}.`,actionLabel:"Undo",anchor:pe.el.querySelector("[data-nc-area='fx']"),onAction:()=>ce(L,z,V,te),onClose:()=>{D===ee&&(D=null)}});ee.el.dataset.insertUndo=L,D=ee},ce=(L,P,z,H)=>{if(!_(P))return;const j=CS(P.getState(),z,H);let te=z.slot.id;if(j)P.setState(j);else{const{type:ie,dials:V,bypass:Te,pattern:ee}=z.slot;te=P.addEffect(ie,{index:z.index,dials:V,bypass:Te}),te&&ee&&P.setPattern(te,ee)}te&&(d=L,K=`hack-${L}-${te}`,me.render(),q(`[data-nc-id='hack-${L}-${te}'] [data-nc-fx-remove]`))},oe=(L,P,z,H)=>{const j=z.getChain(),te=j.map((V,Te)=>{const ee=fe(V.type),on=ee?.dials??[],zc=ge=>!!ee?.fold||!!ge.more,Bc=ge=>G(L,P,z,V.id,V.name,H,ge),_c=ge=>{z.moveEffect(V.id,ge),K=`hack-${L}-${V.id}`,me.render()},da=[];Te>0&&da.push({type:"button",id:`hack-${L}-${V.id}-left`,label:"Move left",on:!1,onPress:()=>_c(Te-1)}),Te<j.length-1&&da.push({type:"button",id:`hack-${L}-${V.id}-right`,label:"Move right",on:!1,onPress:()=>_c(Te+1)}),da.push({type:"button",id:`hack-${L}-${V.id}-remove`,label:"Remove",ariaLabel:`Remove ${V.name} from ${P}`,on:!1,onPress:()=>Bc(document.getElementById(`hack-${L}-${V.id}-remove`))});const qc={onRemove:ge=>Bc(ge),removeLabel:`Remove ${V.name}`},ye=V.plugin,Qe=(ge,sn,Mn=!1)=>({type:"note",id:`hack-${L}-${V.id}-${ge}`,...Mn?{tone:"danger"}:{},text:sn});if(ye&&ye.status==="missing"){const ge=$?.listingFor(ye)??null,sn=go(ye.url),Mn=sn&&!!$?.local().some(dr=>dr.id===ye.id),jc=$?.loading(ye.id)??!1,Vc=jc?[Qe("missing",W.loading)]:[Qe("missing",$?.frozen(ye.id)?W.frozenShort:sn&&!Mn?W.notKept:ye.url?W.missing:W.missingNoUrl,!0),Qe("through",W.through),Qe("kept",W.dialsKept),...ye.url?[Qe("from",W.from(ba(ye.url)))]:[]];return $&&ye.url&&!jc&&Vc.push({type:"button",id:`hack-${L}-${V.id}-load`,label:ge||Mn?W.load:sn?W.pickAgain:W.loadAsk,ariaLabel:ge||Mn?`Load ${ye.name}`:sn?`Pick ${ye.name}'s folder (asks first)`:`Load ${ye.name} from ${ba(ye.url)} (asks first)`,on:!1,onPress:()=>{const dr=document.getElementById(`hack-${L}-${V.id}-load`);ge?$.loadListed(ye.id).catch(()=>me.render()):Mn?$.loadKept(ye.id).catch(()=>me.render()):sn?S(L,dr,!0).then(()=>me.render()):T(L,dr,ye.url)}}),{type:"fx",id:`hack-${L}-${V.id}`,title:`${Te+1} · ${V.name}`,...b(`${L}/${V.id}`),depth:Te%4+1,controls:Vc,more:da,...qc}}const En=ee&&"plugin"in ee?ee.plugin:void 0,db=En?[Qe("by",`By ${En.author}`),Qe("version",`${En.licence} · ${En.version}`),Qe("source",En.listed?"Listed":W.from(ba(En.url)))]:[],ub=ye?.status==="failed"?[Qe("failed",NS(ye.error),!0),Qe("through",W.through),Qe("retry",W.retry)]:ye&&$?.stale(ye.id)?[Qe("newcode",W.newCode)]:[],cr=V.type==="gate"?TS(L,z,V.id,!V.bypass,{dial:ge=>y(L,z,V.id,ge),render:()=>me.render(),heardAt:()=>t.ctx.currentTime-(t.ctx.outputLatency||0)}):null;return{type:"fx",id:`hack-${L}-${V.id}`,title:`${Te+1} · ${V.name}`,...b(`${L}/${V.id}`),depth:Te%4+1,on:!V.bypass,meter:mr(z,V.id)??void 0,meterHelp:Z["fx:meter"],onToggle:ge=>{z.setParam(V.id,"bypass",!ge),me.render()},controls:cr?cr.controls:[...ub,...V.type==="eq"?[f(L,z,V.id,!V.bypass)]:[],...on.filter(ge=>!zc(ge)).map(ge=>y(L,z,V.id,ge))],maxHelp:Z["fx:max"],...qc,more:[...cr?cr.more:on.filter(ge=>zc(ge)).map(ge=>y(L,z,V.id,ge)),...db,...da]}}),ie=j.length>=H;return te.push({type:"fx",id:`hack-${L}-add`,title:`${P} · Inserts`,...b(`${L}/add`),depth:j.length%4+1,controls:[{type:"note",id:`hack-${L}-note`,...k.get(L)?{tone:"danger"}:{},text:k.get(L)??($?.loading("url")||$?.listed().some(V=>$.loading(V.id))||$?.local().some(V=>$.loading(V.id))?W.loading:ie?`${j.length} of ${H}: the stack is full.`:j.length===0?"No effects yet.":`${j.length} of ${H}, first to last.`)},...ie?[]:[{type:"select",id:`hack-${L}-add-type`,label:"Add",value:g,options:[{value:g,label:"Effect…"},...Bb.map(V=>({value:V,label:fe(V)?.label??V})),...N()],onChange:V=>{if(V===g)return;const Te=document.getElementById(`hack-${L}-add-type`);Te instanceof HTMLSelectElement&&(Te.value=g),C(L,z,V,Te)}}]]}),te},Ae=L=>{const P=t.returns[L];return{type:"slider",id:`mix-${L}-return`,label:"Return",min:0,max:1,step:Tr,value:P.level,valueText:ip(P.level),onChange:z=>t.setReturn(L,{level:z})}};let $e=DS(Ce());const X=()=>OS(globalThis.window,{portrait:Nh,landscape:Ef}),Ee=()=>{const L=zS({hacksShown:d,sendsShown:$e});d=L.hacksShown,L.sendsShown!==$e&&($e=L.sendsShown,RS(Ce(),$e)),me.render()},Me=(L,P,z)=>{const H=HS(n.order(),L,P);if(!H)return;n.onReorder?.(H.id,H.before);const te=pe.el.querySelector(`${Yt}[data-nc-id="strip-${CSS.escape(L)}"]`)?.querySelector(z);te&&document.activeElement!==te&&te.focus()};let rt=jS(Ce(),n.order());const kt=()=>_S(X(),{hacksShown:d,sendsShown:$e},t.list().map(L=>L.strip.trim)),ib=()=>[...t.list()].sort((L,P)=>r(L.id)-r(P.id)).map(L=>({type:"strip",id:`strip-${L.id}`,label:L.name,value:L.strip.position,valueText:_r(L.strip.position),step:Tr,defaultValue:Gs,resetText:`${_r(Gs)} dB`,ticks:[...Nu],mute:L.strip.mute,solo:L.strip.solo,silent:L.silent,sendsHidden:Qu(X(),$e),onChange:P=>t.set(L.id,{position:P}),onTypeIn:P=>{const z=Fu(P);z!==null&&t.set(L.id,{position:z})},onRemove:P=>n.onRemove(L.id,P),folded:rt.has(L.id),onFold:P=>{rt=Bm(Ce(),L.id,P),me.render()},foldHelp:Z["strip:fold"],foldedHelp:Z["strip:folded"],onMove:P=>Me(L.id,P,"[data-nc-strip-grip]"),shade:L.strip.shade,onShade:P=>t.set(L.id,{shade:P??0}),...L.fx?{hacks:d===L.id,hacksLabel:op,hacksEmpty:L.fx.getChain().length===0,onHacks:()=>c(L.id)}:{},trim:{id:`trim-${L.id}`,value:L.strip.trim,min:Sm,max:Am,step:sS,defaultValue:0,ariaLabel:`${L.name} trim`,help:Z["strip:trim"],onChange:P=>t.set(L.id,{trim:Em(P)})},trimHidden:kt(),pan:{id:`pan-${L.id}`,value:L.strip.pan,ariaLabel:`${L.name} pan`,help:Z["strip:pan"],onChange:P=>t.set(L.id,{pan:Math.abs(P)<.005?0:P})},onMute:()=>t.set(L.id,{mute:!L.strip.mute}),onSolo:()=>t.set(L.id,{solo:!L.strip.solo}),sends:["A","B"].map(P=>{const z=P==="A"?"sendA":"sendB",H=L.strip[z];return{id:`send-${P.toLowerCase()}-${L.id}`,label:P,ariaLabel:`${L.name} send ${P}`,min:0,max:Ue,step:Tr*2,value:H,valueText:ip(H),defaultValue:0,onChange:j=>t.set(L.id,{[z]:j})}})})),sb=()=>({type:"strip",id:`strip-${At}`,label:"Master",master:!0,sendsHidden:Qu(X(),$e),trimRow:!0,trimHidden:kt(),onSendsView:Ee,sendsView:xo({hacksShown:d,sendsShown:$e}).kind==="sends",sendsViewEmpty:!BS(t.list().map(L=>L.strip)),sendsViewLabel:"Sends",sendsViewHelp:Z["sends:view"],...t.masterFx?{hacks:d===At,hacksLabel:op,hacksEmpty:t.masterFx.getChain().length===0,onHacks:()=>c(At)}:{},channels:2,value:t.masterPositionValue,valueText:_r(t.masterPositionValue),step:Tr,defaultValue:Ue,resetText:"0.0 dB",ticks:[...Nu],onChange:L=>t.setMaster(L),onTypeIn:L=>{const P=Fu(L);P!==null&&t.setMaster(P)}});let Cc=rm(Ce());const Ic=L=>({folded:Cc[L],foldSlim:!0,onFold:P=>{Cc=om(Ce(),L,P),me.render()},foldHelp:Z["fx:fold"]});let la=tA(Ce()),An=null,ca=!0;const Nc=L=>{la=L,ca=!0,nA(Ce(),L),me.render()},Fc=()=>{const L=t.returns.a,P=t.returns.b,z=d===At&&t.masterFx?{id:At,name:"Master",fx:t.masterFx}:(()=>{const ee=t.list().find(on=>on.id===d);return ee?.fx?{id:ee.id,name:ee.name,fx:ee.fx}:null})();z||(d=null);const H=t.masterFx?.getChain()??[],j=[{type:"fx",id:"mix-a",title:"A · Reverb",depth:1,on:L.on,onToggle:ee=>t.setReturn("a",{on:ee}),meter:mr(L.fx)??void 0,meterHelp:Z["fx:meter-return"],...Ic("a"),controls:[Ae("a"),...i("a",L.fx,"plate",["decay","size"])],more:i("a",L.fx,"plate",["predelay","damping"])},{type:"fx",id:"mix-b",title:"B · Delay",depth:2,on:P.on,onToggle:ee=>t.setReturn("b",{on:ee}),meter:mr(P.fx)??void 0,meterHelp:Z["fx:meter-return"],...Ic("b"),controls:[Ae("b"),...i("b",P.fx,"delay",["delay_beats","feedback"])],more:i("b",P.fx,"delay",["tone","low_cut","pingpong","offset","width"])}],te=z?[...oe(z.id,z.name,z.fx,z.id===At?Vs:Um)]:$e?j:[],ie=z?.id??"sends",V=te.map(ee=>ee.id),Te=ES(F,ie,V,K);return F={key:ie,ids:V,page:Te},K=null,{id:"mix",title:"Mix",summary:`${t.list().map(ee=>ee.name).join(", ")||"No instruments"} · A Reverb · B Delay · Master ${H.filter(ee=>!ee.bypass).map(ee=>ee.name).join(", ")||"no inserts on"}`,layout:"console",compact:!0,sections:[{id:"strips",area:"strips",label:"Channels",controls:[...ib(),{type:"stripAdd",id:"mix-add",label:"Add",ariaLabel:"Add instrument",options:n.catalogue.map(ee=>({value:ee.id,label:ee.available===!1?`${ee.name} (soon)`:ee.name,disabled:ee.available===!1,...ee.sound===!1?{group:"Modules"}:{}})),onAdd:ee=>n.onAdd(ee)}]},{id:"fx",area:"fx",label:z?`${z.name} inserts`:"Send effects",pageSize:Wo,page:Te,onPage:ee=>{F&&(F={...F,page:ee})},controls:te},...la?[{id:"meters",area:"meters",label:"VU meters",controls:[]}]:[],{id:"master",area:"master",label:"Master",controls:[sb()]}]}},pe=z1(Fc(),fA),Pc=()=>pe.el.toggleAttribute("data-hacks-folded",xo({hacksShown:d,sendsShown:$e}).kind==="none"&&l.matches);Pc();const dt=document.createElement("button");dt.type="button",dt.className="nc-page-action vu-add",dt.dataset.vuAdd="",dt.textContent="+ Meters",dt.setAttribute("aria-label","Add VU meters"),dt.setAttribute("data-nc-help",Z["vu:add"]),dt.addEventListener("click",()=>{Nc(!0),An?.el.querySelector("[data-vu-remove]")?.focus()}),pe.el.querySelector(".nc-module-end")?.prepend(dt);const xt=document.createElement("button");xt.type="button",xt.className="mix-fold",xt.dataset.mixFold="",xt.innerHTML='<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M2 .5 9 5 2 9.5Z" fill="currentColor"/></svg>';const lb=pe.el.querySelector(".nc-module-end > .nc-hide"),di=()=>{const L=pe.el.dataset.ncOpen==="true";xt.setAttribute("aria-expanded",String(L)),xt.setAttribute("aria-label",`${L?"Hide":"Show"} Mix`),xt.title=L?"Hide the Mix":"Show the Mix"};xt.addEventListener("click",()=>{lb?.click(),di()}),new MutationObserver(di).observe(pe.el,{attributes:!0,attributeFilter:["data-nc-open"]}),pe.el.querySelector(".nc-module-hd > .nc-title")?.after(xt),di();const Dc=()=>pe.el.toggleAttribute("data-sends-hidden",!$e);Dc();const Rc=()=>{dt.hidden=la;const L=pe.el.querySelector('[data-nc-section="meters"]');!la||!L||(An??=pA({onRemove:()=>{Nc(!1),dt.focus()},folded:aA(Ce()),onFold:P=>{ca=!0,rA(Ce(),P)}}),An.el.parentElement!==L&&L.append(An.el))};Rc(),kA(pe.el,n,Me),wA(pe.el,t,n),lp(pe.el),sp(pe.el),B1(e,[pe],"adjacent");const Oc=L=>({peak:Iu(L.peak),rms:Iu(L.rms),over:L.peak>=m$});function cb(){const L=[];for(const P of t.list()){if(!P.fx)continue;const z=ke.find(H=>P.id===H.id||P.id.startsWith(`${H.id}#`));L.push({id:P.id,fx:P.fx,color:z?.identity?`var(--nc-ui-${z.identity})`:"var(--nc-ui-accent)"})}t.masterFx&&L.push({id:At,fx:t.masterFx,color:"var(--nc-ui-accent)"});for(const P of L)for(const z of P.fx.getChain()){if(z.type!=="compressor")continue;const H=pe.el.querySelector(`[data-nc-id="hack-${P.id}-${z.id}"]`);if(!H)continue;const j=P.fx,te=SS(H,{source:mr(j,z.id),color:P.color,threshold:()=>{const ie=j.getParam(z.id,"threshold_db");return typeof ie=="number"?ie:null},on:()=>j.getParam(z.id,"bypass")===!1});te&&Z["fx:comp-gauge"]&&(te.dataset.ncHelp=Z["fx:comp-gauge"])}}const me={module:pe,get hacksShown(){return d},showHacks:u,render(){pe.update(Fc()),cb(),Pc(),Rc(),Dc(),lp(pe.el),sp(pe.el)},frame(L){if(pe.el.dataset.ncOpen!=="true")return;for(const z of t.list())Ud(pe.el,`strip-${z.id}`)?.update([Oc(z.levels())],L);const P=t.masterLevels();if(Ud(pe.el,`strip-${At}`)?.update(P.map(Oc),L),An&&la){const z=t.ctx.state==="running";z&&(ca=!0),ca&&(ca=An.frame(z?[P[0].rms,P[1].rms]:null,L))}}};return me}const Yt=".nc-strip:not([data-nc-master])",qr=e=>e?.getAttribute("data-nc-id")?.replace(/^strip-/,"")??null,bA="[data-nc-strip-grip], .nc-strip-hd, .nc-strip-fold",yA=6,vA=400,Lr=12;function sp(e){for(const t of e.querySelectorAll(".nc-strip [data-nc-hacks]"))t.setAttribute("data-nc-help",t.closest("[data-nc-master]")?Z["inserts:master"]:Z["inserts:channel"]);for(const t of e.querySelectorAll(':is([data-nc-id="mix-a"], [data-nc-id="mix-b"]) .nc-ui-fx-hd .nc-ui-fx-name'))t.setAttribute("data-nc-help",Z["mix:sends"])}function lp(e){for(const t of e.querySelectorAll(`${Yt} .nc-strip-hd > .nc-strip-name`))t.setAttribute("data-nc-help",Z["strip:name"]);for(const t of e.querySelectorAll(`${Yt} .nc-strip-hd`))t.setAttribute("aria-keyshortcuts","Alt+ArrowLeft Alt+ArrowRight")}function wA(e,t,n){e.addEventListener("dblclick",a=>{const r=a.target instanceof Element?a.target.closest(".nc-strip-hd > .nc-strip-name"):null,o=r?.closest(Yt),i=qr(o??null),l=r?.parentElement;if(!i||!l||!n.onRename||l.hasAttribute("data-renaming"))return;const d=t.list().find(f=>f.id===i)?.name??r.textContent??"",u=document.createElement("input");u.type="text",u.className="nc-strip-name-input",u.value=d,u.maxLength=_l,u.spellcheck=!1,u.autocomplete="off",u.setAttribute("aria-label",`Rename ${d}`),u.setAttribute("data-nc-help",Z["strip:rename"]),l.setAttribute("data-renaming",""),l.insertBefore(u,r),u.focus(),u.select();let c=!1;const p=f=>{if(c)return;c=!0;const y=u.value;u.remove(),l.removeAttribute("data-renaming"),f&&y!==d&&n.onRename?.(i,y)};u.addEventListener("keydown",f=>{f.key==="Enter"?(f.preventDefault(),p(!0)):f.key==="Escape"&&(f.preventDefault(),p(!1))}),u.addEventListener("blur",()=>p(!0)),u.addEventListener("click",f=>f.stopPropagation())})}function kA(e,t,n){let a=null;const r=()=>{for(const c of e.querySelectorAll("[data-drop]"))c.removeAttribute("data-drop")},o=()=>{a&&(window.clearTimeout(a.timer),a.strip.removeAttribute("data-dragging"),e.removeAttribute("data-strip-drag"),r(),a=null)},i=c=>{c.active=!0,c.strip.setAttribute("data-dragging","true"),e.setAttribute("data-strip-drag",""),c.touch&&!c.grip&&navigator.vibrate?.(10)},l=()=>[...e.querySelectorAll(Yt)].map(c=>{const p=c.getBoundingClientRect();return{id:qr(c)??"",left:p.left,width:p.width}}),d=(c,p)=>{const f=c.strip.parentElement;if(f&&f.scrollWidth>f.clientWidth){const v=f.getBoundingClientRect();p<v.left+Lr*2?f.scrollLeft-=Lr:p>v.right-Lr*2&&(f.scrollLeft+=Lr)}const y=_m(l(),p),g=y?el(t.order(),c.id,y):null;c.mark=g?y:null,r(),c.mark&&e.querySelector(`${Yt}[data-nc-id="strip-${CSS.escape(c.mark.target)}"]`)?.setAttribute("data-drop",c.mark.side)},u=()=>{const c=p=>{p.stopPropagation(),p.preventDefault()};e.addEventListener("click",c,{capture:!0,once:!0}),window.setTimeout(()=>e.removeEventListener("click",c,{capture:!0}),0)};e.addEventListener("pointerdown",c=>{if(a||c.pointerType==="mouse"&&c.button!==0)return;const p=c.target instanceof Element?c.target:null;if(!p||p.closest("input, .nc-strip-remove, [data-nc-strip-hide], [data-renaming]"))return;const f=p.closest(bA),y=f?.closest(Yt),g=qr(y??null);if(!f||!y||!g)return;const v={id:g,strip:y,pointerId:c.pointerId,x0:c.clientX,y0:c.clientY,grip:f.matches("[data-nc-strip-grip]"),touch:c.pointerType!=="mouse",active:!1,timer:0,mark:null};a=v,v.touch&&!v.grip&&(v.timer=window.setTimeout(()=>{a===v&&!v.active&&i(v)},vA)),v.grip&&!v.touch&&c.preventDefault()}),window.addEventListener("pointermove",c=>{const p=a;if(!(!p||c.pointerId!==p.pointerId)){if(!p.active){if(Math.hypot(c.clientX-p.x0,c.clientY-p.y0)<yA)return;if(p.touch&&!p.grip)return o();i(p)}c.preventDefault(),d(p,c.clientX)}}),e.addEventListener("touchmove",c=>{a?.active&&c.preventDefault()},{passive:!1}),e.addEventListener("contextmenu",c=>{a?.touch&&c.preventDefault()}),window.addEventListener("pointerup",c=>{const p=a;if(!p||c.pointerId!==p.pointerId)return;const f=p.active?p.mark:null,y=p.active;if(o(),!y)return;u();const g=f?el(t.order(),p.id,f):null;g&&t.onReorder?.(g.id,g.before)}),window.addEventListener("pointercancel",c=>{a&&c.pointerId===a.pointerId&&o()}),window.addEventListener("keydown",c=>{c.key==="Escape"&&a?.active&&o()}),e.addEventListener("keydown",c=>{if(!c.altKey||c.ctrlKey||c.metaKey||c.shiftKey||c.key!=="ArrowLeft"&&c.key!=="ArrowRight")return;const p=c.target instanceof Element?c.target:null,f=p?.closest(".nc-strip-hd, [data-nc-strip-hide], .nc-strip-fold");if(!p||!f||p.closest("input, [data-nc-strip-grip]"))return;const y=qr(f.closest(Yt));if(!y)return;c.preventDefault();const g=f.matches("[data-nc-strip-hide]")?"[data-nc-strip-hide]":f.matches(".nc-strip-fold")?".nc-strip-fold":".nc-strip-hd :is(button, [tabindex])";n(y,c.key==="ArrowLeft"?-1:1,g)})}const xA=1e-5,$A=2e3,SA=500,Pa={parked:!1,quietSince:null};function AA(e,t,n,a){if(t)return Pa;if(e.parked)return e;if(!(n<xA))return Pa;const r=e.quietSince??a;return{parked:a-r>=$A,quietSince:r}}const cp=e=>10**(e/20),Et=.012,Qi=1024,dp=32768;class EA{ctx;bus;masterFx;master;limiter;masterMeter;masterMeters;insertMeters;returns;park={a:Pa,b:Pa};parkMeters;parkScratch=new Float32Array(dp);masterPosition=Ue;channels=[];listeners=new Set;scratch=new Float32Array(Qi);restore;channelFx;applyQueued=!1;constructor(t,n={}){this.ctx=t,this.restore=n.restore,this.channelFx=n.channelFx;const a=()=>new AnalyserNode(t,{fftSize:Qi});this.bus=new GainNode(t,{gain:1}),this.master=new GainNode(t,{gain:Kt(this.masterPosition)}),this.limiter=new DynamicsCompressorNode(t,ho),this.masterMeter=a(),this.masterMeters=[a(),a()],this.insertMeters={pre:a(),post:a()},this.masterFx=n.masterFx?.()??null,this.bus.connect(this.insertMeters.pre),this.masterFx?(this.bus.connect(this.masterFx.input),this.masterFx.output.connect(this.master),this.masterFx.output.connect(this.insertMeters.post)):(this.bus.connect(this.master),this.bus.connect(this.insertMeters.post)),this.master.connect(this.limiter),this.limiter.connect(this.masterMeter).connect(t.destination);const r=new ChannelSplitterNode(t,{numberOfOutputs:2});this.limiter.connect(r),r.connect(this.masterMeters[0],0),r.connect(this.masterMeters[1],1);const o=l=>{const d=new GainNode(t,{gain:1}),u=n.fx?.(l)??null,c=new GainNode(t,{gain:Kt(Ue)}),p=a();return u?(d.connect(u.input),u.output.connect(c)):c.gain.value=0,c.connect(p),c.connect(this.bus),{bus:d,fx:u,gain:c,meter:p,on:u!==null,level:Ue}};this.returns={a:o("a"),b:o("b")};const i=l=>{const d=new AnalyserNode(t,{fftSize:dp});return this.returns[l].gain.connect(d),d};this.parkMeters={a:i("a"),b:i("b")}}attach(t,n){let a=this.channels.find(r=>r.id===t);if(a)a.input.disconnect(),a.input=new GainNode(this.ctx,{gain:1}),a.input.connect(a.trim);else{const r=new GainNode(this.ctx,{gain:1}),o=this.restore?.(t)??$m,i=new GainNode(this.ctx,{gain:cp(o.trim)});r.connect(i);const l=new GainNode(this.ctx,{gain:0}),d=new AnalyserNode(this.ctx,{fftSize:Qi}),u=new GainNode(this.ctx,{gain:0}),c=new GainNode(this.ctx,{gain:0}),p=this.channelFx?.(t)??null;p?(i.connect(p.input),p.output.connect(l)):i.connect(l);const f=new GainNode(this.ctx,{gain:1,channelCount:2,channelCountMode:"explicit",channelInterpretation:"speakers"}),y=new ChannelSplitterNode(this.ctx,{numberOfOutputs:2}),g=new GainNode(this.ctx,{gain:1}),v=new GainNode(this.ctx,{gain:1}),h=new ChannelMergerNode(this.ctx,{numberOfInputs:2});l.connect(d),l.connect(f).connect(y),y.connect(g,0).connect(h,0,0),y.connect(v,1).connect(h,0,1),h.connect(this.bus),h.connect(u).connect(this.returns.a.bus),h.connect(c).connect(this.returns.b.bus),a={id:t,name:n,input:r,trim:i,fader:l,stereo:f,split:y,balL:g,balR:v,panner:h,meter:d,sendA:u,sendB:c,fx:p,strip:o},this.channels.push(a),this.queueApply()}return this.emit(),a.input}rename(t,n){const a=this.channels.find(r=>r.id===t);!a||a.name===n||(a.name=n,this.emit())}detach(t){const n=this.channels.findIndex(r=>r.id===t);if(n<0)return;const[a]=this.channels.splice(n,1);if(a){for(const r of[a.input,a.trim,a.fader,a.stereo,a.split,a.balL,a.balR,a.panner,a.meter,a.sendA,a.sendB])r.disconnect();a.fx?.output.disconnect(),a.fx?.dispose(),this.queueApply(),this.emit()}}tapNode(t){return t==="master"?this.limiter:this.channels.find(n=>n.id===t)?.panner??null}tapLatency(t,n){const a=o=>{const i=o?.latencySamples;return typeof i=="number"&&Number.isFinite(i)&&i>0?Math.round(i):0};if(t==="master")return Math.max(0,Math.round(n))+a(this.masterFx);const r=this.channels.find(o=>o.id===t);return r?a(r.fx):null}set(t,n){const a=this.channels.find(r=>r.id===t);a&&(a.strip={...a.strip,...n},this.queueApply(),this.emit())}channelOutDb(t){const n=this.channels.find(a=>a.id===t);return n?n.strip.trim+mo(n.strip.position)+mo(this.masterPosition)+r$:null}setMaster(t){this.masterPosition=t,this.master.gain.setTargetAtTime(Kt(t),this.ctx.currentTime,Et),this.emit()}get masterPositionValue(){return this.masterPosition}setReturn(t,n){const a=this.returns[t],r=this.ctx.currentTime;n.on!==void 0&&(a.on=n.on&&a.fx!==null,a.bus.gain.setTargetAtTime(a.on?1:0,r,Et),this.wakeFed()),n.level!==void 0&&(a.level=n.level,a.fx&&a.gain.gain.setTargetAtTime(Kt(a.level),r,Et)),this.emit()}fed(t){const n=this.returns[t];if(!n.on||!n.fx)return!1;const a=t==="a"?"sendA":"sendB";return this.channels.some(r=>Kt(r.strip[a])>0)}setParked(t,n){const a=this.returns[t];a.fx&&(n?(a.bus.disconnect(a.fx.input),a.fx.output.disconnect(a.gain),a.fx.clear()):(a.bus.connect(a.fx.input),a.fx.output.connect(a.gain)))}wakeFed(){for(const t of["a","b"])this.park[t].parked&&this.fed(t)&&(this.park[t]=Pa,this.setParked(t,!1))}parkIdleReturns(t=performance.now()){for(const n of["a","b"]){const a=this.park[n],r=AA(a,this.fed(n),a.parked?0:this.parkPeak(n),t);this.park[n]=r,r.parked!==a.parked&&this.setParked(n,r.parked)}}parkPeak(t){const n=this.parkScratch;this.parkMeters[t].getFloatTimeDomainData(n);let a=0;for(let r=0;r<n.length;r++)a=Math.max(a,Math.abs(n[r]??0));return a}returnParked(t){return this.park[t].parked}setTempo(t,n){for(const a of[this.returns.a.fx,this.returns.b.fx,this.masterFx])a?.setTempo(t,n);for(const a of this.channels)a.fx?.setTempo(t,n)}masterPeak(){return this.levelsOf(this.masterMeter).peak}masterLevels(){return[this.levelsOf(this.masterMeters[0]),this.levelsOf(this.masterMeters[1])]}returnLevels(t){return this.levelsOf(this.returns[t].meter)}insertLevels(){return{pre:this.levelsOf(this.insertMeters.pre),post:this.levelsOf(this.insertMeters.post)}}list(){const t=this.channels.some(n=>n.strip.solo);return this.channels.map(n=>({id:n.id,name:n.name,strip:n.strip,silent:n.strip.mute||t&&!n.strip.solo,fx:n.fx,peak:()=>this.levelsOf(n.meter).peak,levels:()=>this.levelsOf(n.meter)}))}onChange(t){return this.listeners.add(t),()=>this.listeners.delete(t)}queueApply(){this.applyQueued||(this.applyQueued=!0,queueMicrotask(()=>{this.applyQueued=!1,this.apply()}))}apply(){const t=h$(this.channels.map(a=>a.strip)),n=this.ctx.currentTime;this.channels.forEach((a,r)=>{a.fader.gain.setTargetAtTime(t[r]??0,n,Et),a.trim.gain.setTargetAtTime(cp(a.strip.trim),n,Et),a.sendA.gain.setTargetAtTime(Kt(a.strip.sendA),n,Et),a.sendB.gain.setTargetAtTime(Kt(a.strip.sendB),n,Et);const[o,i]=b$(a.strip.pan);a.balL.gain.setTargetAtTime(o,n,Et),a.balR.gain.setTargetAtTime(i,n,Et)}),this.wakeFed()}levelsOf(t){return t.getFloatTimeDomainData(this.scratch),g$(this.scratch)}emit(){for(const t of this.listeners)t()}}const st=1e-9,Cr=new WeakMap;function MA(e={}){const t=new Map,n=new Map,a=new Set,r=new Set,o={sent:{notes:0,off:0,routes:0,audition:0,controls:0,release:0},played:{events:0,refused:0},events:0,errors:0},i=new Set,l=()=>e.nowBeat?.()??null,d=new Set,u=()=>{for(const x of[...d])try{x()}catch{}},c=(x,m)=>!r.has(x)||t.get(m)?.targets.get(x)?.layer===!0,p=(x,m)=>{const w=n.get(x);if(!(!w||m.kind==="played")&&!(m.kind!=="routes"&&!c(x,m.source))){o.sent[m.kind]++,m.kind==="notes"&&(o.events+=m.events.length);try{w(m)}catch{o.errors++}try{e.onDeliver?.(x,m)}catch{}}},f=x=>{const m=[];for(const w of t.values()){const A=w.targets.get(x);A?.on&&c(x,w.handle.id)&&m.push({source:w.handle.id,name:w.handle.name,role:A.role,...A.octave===void 0?{}:{octave:A.octave},...A.transpose?{transpose:A.transpose}:{},...A.layer?{layer:!0}:{}})}return m},y=(x,m,w)=>{!x.targets.get(m)?.on||!w.length||p(m,Eu(x.handle.id,w.map(A=>({...A}))))},g=(x,m)=>{const w=l();return x.controls.filter(A=>(w===null||A.beat>=w-st)&&(Cr.get(A)??m)===m)},v=x=>p(x,Ex(f(x))),h=(x,m,w)=>{const A=x.targets.get(m);if(!A?.on||!w.length)return;const T=up(_i(x.handle.id,x.run,w,A.role,{...A.octave===void 0?{}:{octave:A.octave}}),A.transpose??0);T.length&&p(m,Sx(x.handle.id,T))},b=(x,m)=>{const w=[...x.current,...x.kept.filter(T=>T.startBeat<m-st)];if(!w.length)return[];let A=w[0];for(const T of w)T.startBeat>A.startBeat+st&&(A=T);return w.filter(T=>T.hit===A.hit&&Math.abs(T.startBeat-A.startBeat)<=st)},$=(x,m)=>{const w=l(),A=O=>(Cr.get(O)??m)===m;if(w===null)return x.kept.filter(A);const T=x.kept.filter(O=>O.startBeat>=w-st);return(a.has(m)?[...b(x,w),...T]:T).filter(A)},k=x=>{const m=l();m!==null&&x.kept.length&&x.kept[0].startBeat<m-st&&(x.current=b(x,m),x.kept=x.kept.filter(w=>w.startBeat>=m-st)),m!==null&&x.controls.length&&(x.controls=x.controls.filter(w=>w.beat>=m-st))};function M(x,m){const w=t.get(x);w&&w.handle.remove();const A={handle:void 0,run:1,kept:[],current:[],controls:[],targets:new Map,status:null,takeBack:null,switcher:null},T=()=>t.get(x)===A,O={id:x,name:m,send(S,E){if(!T()||!S.length||E!==void 0&&(typeof E!="string"||!E))return;k(A);const C=S.map(N=>({...N}));if(E!==void 0)for(const N of C)Cr.set(N,E);if(A.kept.push(...C),E!==void 0)A.targets.has(E)&&h(A,E,C);else for(const N of A.targets.keys())h(A,N,C)},sendControls(S,E){if(!T()||!Array.isArray(S)||!S.length||E!==void 0&&(typeof E!="string"||!E))return;const C=Au(Eu(x,[...S]));if(!(!C||C.kind!=="controls")){if(k(A),E!==void 0)for(const N of C.events)Cr.set(N,E);if(A.controls.push(...C.events),E!==void 0)A.targets.has(E)&&y(A,E,C.events);else for(const N of A.targets.keys())y(A,N,C.events)}},audition(S,E){if(!T()||!S.length||!(E>0))return;const C=Math.min(E,qs),N=S.map(D=>({...D})),F=()=>{if(T())for(const[D,_]of A.targets){if(!_.on||a.has(D))continue;const q=up(_i(x,0,N,_.role,{..._.octave===void 0?{}:{octave:_.octave}}),_.transpose??0);q.length&&p(D,Mx(x,q,C))}};let K;try{K=e.startAudio?.()}catch{K=void 0}K?K.then(F,F):F()},restart(){T()&&(A.run++,A.kept=[],A.current=[],A.controls=[])},release(S,E){if(!T()||!Array.isArray(S)||!S.length||E!==void 0&&(typeof E!="string"||!E))return;const C=new Set(S.map(N=>N.hit));A.kept=A.kept.filter(N=>!C.has(N.hit));for(const[N,F]of A.targets){if(!F.on||E!==void 0&&N!==E)continue;const K=_i(x,A.run,S,F.role,{...F.octave===void 0?{}:{octave:F.octave}});for(let D=0;D<K.length;D+=fo)p(N,Ax(x,K.slice(D,D+fo).map(_=>_.id)))}},off(S,E){if(T()){A.kept=E===void 0?[]:A.kept.filter(C=>C.startBeat<E-st),(E===void 0||A.current.some(C=>C.startBeat>=E-st))&&(A.current=[]),A.controls=E===void 0?[]:A.controls.filter(C=>C.beat<E-st);for(const[C,N]of A.targets)N.on&&p(C,xr(x,S??"stop",E))}},setTarget(S,E){if(!T()||typeof S!="string"||!S)return;const C=A.targets.get(S),N=TA(E.transpose),F={role:E.role,on:E.on===!0,...E.octave===void 0?{}:{octave:E.octave},...N?{transpose:N}:{},...E.layer===!0?{layer:!0}:{}};A.targets.set(S,F);const K=C!==void 0&&C.layer===!0!=(F.layer===!0),D=C&&(C.role!==F.role||C.octave!==F.octave||(C.transpose??0)!==(F.transpose??0))&&C.on;C?.on&&(!F.on||D)&&p(S,xr(x,"off")),(!C||C.on!==F.on||D||K)&&v(S),F.on&&(!C?.on||D)&&(h(A,S,$(A,S)),y(A,S,g(A,S))),(!C||C.on!==F.on)&&u()},removeTarget(S){const E=A.targets.get(S);!T()||!E||(A.targets.delete(S),E.on&&(p(S,xr(x,"removed")),v(S)))},targets:()=>[...A.targets].map(([S,E])=>({target:S,...E})),remove(){if(!T())return;const S=[...A.targets].filter(([,E])=>E.on).map(([E])=>E);for(const E of S)p(E,xr(x,"removed"));t.delete(x);for(const E of S)v(E);u()},status(S){if(!T())return;const E=S&&typeof S.now=="string"&&typeof S.next=="string"?{now:S.now.slice(0,32),next:S.next.slice(0,32)}:null;JSON.stringify(E)!==JSON.stringify(A.status)&&(A.status=E,u())},onTakeBack(S){T()&&(A.takeBack=typeof S=="function"?S:null)},onSwitch(S){T()&&(A.switcher=typeof S=="function"?S:null)}};return A.handle=O,t.set(x,A),O}return{source:M,sources:()=>[...t.values()].map(x=>x.handle),host:x=>({notesIn(m,w){if(typeof m!="function")return()=>{};const A=w?.takes==="pitch",T=w?.takes==="layer",O=!n.has(x)||a.has(x)!==A||r.has(x)!==T;n.set(x,m),A?a.add(x):a.delete(x),T?r.add(x):r.delete(x),O&&u(),v(x);for(const S of t.values())S.targets.get(x)?.on&&(h(S,x,$(S,x)),y(S,x,g(S,x)));return()=>{n.get(x)===m&&(n.delete(x),a.delete(x),r.delete(x),u())}},notesSource:m=>M(x,String(m).slice(0,64)),notesTakeBack(m){const w=t.get(m);if(!w?.takeBack||!w.targets.has(x))return null;try{const A=w.takeBack(x);return A==null?null:structuredClone(A)}catch{return null}},notesSwitch(m,w){const A=t.get(m);if(!A?.switcher||!A.targets.has(x))return!1;try{return A.switcher(x,w===!0)===!0}catch{return!1}},notesOut(m){const w=m&&typeof m=="object"&&m.source===void 0?{...m,source:x}:m,A=Au(w);if(!A||A.kind!=="played"||A.source!==x)return o.played.refused++,!1;if(!A.events.length)return!0;o.played.events+=A.events.length;for(const T of[...i])try{T(x,structuredClone(A.events))}catch{o.errors++}return!0},onPlayed(m){return typeof m!="function"?()=>{}:(i.add(m),()=>{i.delete(m)})}}),routesFor:f,relayPlayed(x,m){if(m.length){o.played.events+=m.length;for(const w of[...i])try{w(x,structuredClone(m))}catch{o.errors++}}},listening:x=>n.has(x),takesPitch:x=>n.has(x)&&a.has(x),layerOnly:x=>n.has(x)&&r.has(x),drop(x){n.delete(x),a.delete(x),r.delete(x);for(const m of[...t.values()])m.handle.id===x?m.handle.remove():m.targets.delete(x);u()},statuses:()=>[...t.values()].filter(x=>x.status!==null).map(x=>({source:x.handle.id,name:x.handle.name,status:{...x.status}})),onChange(x){return d.add(x),()=>d.delete(x)},stats:()=>({sent:{...o.sent},played:{...o.played},events:o.events,errors:o.errors})}}function TA(e){return typeof e=="number"&&Number.isFinite(e)?Math.max(-48,Math.min(48,Math.round(e))):0}function up(e,t){if(!t)return e;const n=a=>Math.max(0,Math.min(127,a+t));return e.map(a=>({...a,note:n(a.note),root:n(a.root)}))}const LA=.5,CA=20;function IA(e,t,n={}){const a=n.aheadSec??LA,r=n.now??Fe;let o={...nx,...n.settings};const i=n.seed??1,l=()=>new Hl(()=>o,{random:su(i),chordRandom:su(i+1),beatsPerBar:()=>Math.max(1,t.transport.meter?.beatsPerBar??4)});let d=null,u=0,c=!1;const p=()=>{const h=t.transport;if(!d||!h.running)return;const b=d.window(h.beatAt(r()+a));b.length&&(u+=b.length,e.send(b))},f=(h,b)=>{d=l(),e.restart(),d.start(h,{join:b}),p()},y=t.onChange(h=>{if(!c){if(h.kind==="start")f(h.beat,!1);else if(h.kind==="stop")d=null,e.off("stop");else if(h.kind==="snapshot"){const b=t.transport;!b.running&&d?(d=null,e.off("stop")):b.running&&!d&&f(b.beatAt(Math.max(b.startTime??r(),r())),!0)}}}),g=(n.ticker??(h=>Kp(h,{intervalMs:CA})))(p);g.start();const v=t.transport;return v.running&&f(v.beatAt(Math.max(v.startTime??r(),r())),!0),{source:e,set(h){o={...o,...h}},settings:()=>o,sent:()=>u,remove(){c||(c=!0,y(),g.dispose(),e.remove())}}}const NA={ready:"Offline ready",offline:"Offline — some features need the internet",update:"Update ready"};function FA(e,t,n=!1){return e?n?"update":t?t.page==="older"?"update":t.ready&&t.page==="current"?"ready":"none":"none":"offline"}function PA(e){if(!e||typeof e!="object")return null;const t=e;if(t.type!=="nc-offline:status"||typeof t.ready!="boolean")return null;const n=t.page==="current"||t.page==="older"?t.page:"unknown";return{ready:t.ready,page:n,bytes:typeof t.bytes=="number"?t.bytes:0}}const DA=2e3;function RA(e,t){const n={};for(const a of e){const r=new URL(a,t),o=r.searchParams.get("b");o&&(n[r.pathname]=o)}return n}async function OA(e,t,n={}){if(!e)return null;const a=new MessageChannel,r=new Promise(i=>{const l=setTimeout(()=>i(null),DA);a.port1.onmessage=d=>{clearTimeout(l),i(PA(d.data))}});e.postMessage({type:"nc-offline:status",script:t,builds:n},[a.port2]);const o=await r;return a.port1.close(),o}function zA(e){const t=e.win??window,n=e.container??t.navigator.serviceWorker;if(!n)return()=>{};let a=!1,r=null,o="";const i=async()=>{if(a)return;const y=await OA(r?.active??null,e.script,e.builds?.()??{}),g=!!r?.active&&r.waiting?.state==="installed",v=FA(t.navigator.onLine,y,g),h=`${v} ${y?.page??""} ${y?.ready??""}`;h===o||a||(o=h,e.onChange(v,y))},l=()=>{t.navigator.onLine&&r?.update().catch(()=>{})},d=()=>{i(),l()},u=()=>void i(),c=y=>{y.data?.type==="nc-offline:activated"&&i()},p=()=>void i();t.addEventListener("online",d),t.addEventListener("offline",u),n.addEventListener("message",c),n.addEventListener("controllerchange",p);const f=t.setInterval(l,e.updateEveryMs??1800*1e3);return i(),n.register("/sw.js",{scope:"/",updateViaCache:"none"}).then(y=>{r=y;const g=v=>v?.addEventListener("statechange",()=>{(v.state==="installed"||v.state==="activated")&&i()});return g(y.installing),y.addEventListener("updatefound",()=>g(y.installing)),i()}).catch(()=>{}),()=>{a=!0,t.removeEventListener("online",d),t.removeEventListener("offline",u),n.removeEventListener("message",c),n.removeEventListener("controllerchange",p),t.clearInterval(f)}}async function BA(e=window){const t=e.navigator.serviceWorker,a=(await t?.getRegistration("/").catch(()=>{}))?.waiting;if(t&&a){const r=new Promise(o=>{t.addEventListener("controllerchange",()=>o(),{once:!0}),e.setTimeout(o,3e3)});a.postMessage({type:"nc-offline:skip-waiting"}),await r}e.location.reload()}const Yo="studio";function _A(){let e=null;const t=new Set,n=new Set,a=new Set,r=new Map,o=u=>{try{return r.get(u)?.()===!0}catch{return!1}},i=u=>{for(const c of[...u])try{c()}catch{}},l=u=>{if(u!==e){e=u;for(const c of n)c()}},d=(u,c)=>(u.add(c),()=>{u.delete(c)});return{owner:()=>e,claim(u){e===null&&l(u)},claimAll(){l(Yo),i(t)},clear:()=>l(null),onAll:u=>d(t,u),member(u,c){return r.set(u,c),()=>{r.get(u)===c&&r.delete(u)}},out(u){for(const c of r.keys())if(c!==u&&o(c))return;i(a)},drop:u=>{r.delete(u)},onLastOut:u=>d(a,u),playing:()=>[...r.keys()].filter(o),onChange:u=>d(n,u)}}const qA=(e,t)=>`${e}\0${t}`;function Gm(){const e=new Map,t=(a,r)=>{for(const[o,i]of e)i.spans=i.spans.filter(l=>l.end+r>a),i.spans.length||e.delete(o)},n=(a,r,o)=>{let i=null;for(const l of a)l.start<=r&&(i===null||l.end>i)&&(i=l.end);return i===null?null:i+o};return{notes(a,r,o){const i=o.filter(u=>Number.isFinite(u.start)&&Number.isFinite(u.end)&&u.end>=u.start);if(!i.length)return;const l=qA(a,r);let d=e.get(l);d||(d={source:a,target:r,spans:[]},e.set(l,d)),d.spans.push(...i.map(u=>({start:u.start,end:u.end}))),d.spans.sort((u,c)=>u.start-c.start)},cut(a,r,o){for(const[i,l]of e)l.source!==a||r!==void 0&&l.target!==r||(l.spans=l.spans.filter(d=>d.start<o).map(d=>d.end>o?{start:d.start,end:o}:d),l.spans.length||e.delete(i))},drop(a){for(const[r,o]of e)(o.source===a||o.target===a)&&e.delete(r)},lit(a,r){t(a,r);const o=new Map;for(const i of e.values()){const l=n(i.spans,a,r);if(l===null||a>=l)continue;const d=o.get(i.target)??[];d.includes(i.source)||d.push(i.source),o.set(i.target,d)}return o},next(a,r){let o=null;const i=l=>{l>a&&(o===null||l<o)&&(o=l)};for(const l of e.values()){for(const u of l.spans)u.start>a&&i(u.start);const d=n(l.spans,a,r);d!==null&&i(d)}return o},get busy(){return e.size>0}}}function jA(e){return e.length<=1?e[0]??"":`${e.slice(0,-1).join(", ")} and ${e[e.length-1]}`}function VA(e,t=4){return e>0?t*60/e:2}const pp="netcomposer.studio.plugins.frozen.v1",HA=2e3;function UA(e,t){const n=[],a=new Set;for(const r of t)r.plugin?.status!=="failed"||r.plugin.error!==Ur[6]||(a.add(r.id),e.has(r.id)||n.push(r));for(const r of[...e])a.has(r)||e.delete(r);for(const r of a)e.add(r);return n}function GA(e){const t=new Map;for(const n of e)for(const a of n)a.plugin?.status==="ready"&&!t.has(a.plugin.id)&&t.set(a.plugin.id,a.plugin.name);return[...t].map(([n,a])=>({id:n,name:a}))}function KA(e){let t=[];const n=()=>{if(!e)return t;try{const r=JSON.parse(e.getItem(pp)??"[]");return Array.isArray(r)?r.filter(o=>typeof o=="string"):[]}catch{return[]}},a=r=>{t=r;try{e?.setItem(pp,JSON.stringify(r))}catch{}};return{has:r=>n().includes(r),list:n,add(r){a([...new Set([...n(),...r])])},clear(r){const o=n();o.includes(r)&&a(o.filter(i=>i!==r))}}}function WA(e){let t=!1;const n=(e.watch??by)(e.ctx,{stallMs:e.stallMs??HA,onStall:()=>{if(t)return;const a=e.running();a.length&&(t=!0,n.stop(),e.onFrozen(a))}});return{stop:()=>n.stop()}}const YA=48;function XA(e){return typeof e!="string"?null:e.replace(/\s+/g," ").trim().slice(0,YA)||null}function JA(e){const t=e&&typeof e=="object"?e.dot:void 0;return t==="rec"||t==="armed"?t:null}function QA(e){const n=(e.doc??document).createElement("div");n.className="studio-readout",n.hidden=!0,n.setAttribute("role","status"),n.setAttribute("aria-live","off");const a=new Map;let r=!1;const o=()=>[...a.values()].at(-1)??null,i=()=>o()?.text??null,l=()=>{const u=i();if(!u||e.blocked?.()){n.hidden=!0,u?requestAnimationFrame(l):r=!1;return}n.hidden=!1;let c=0;for(const y of e.clearOf?.()??[])c=Math.max(c,y.getBoundingClientRect().bottom);const p=`${Math.round(c)}px`;n.style.getPropertyValue("--count-in-top")!==p&&n.style.setProperty("--count-in-top",p),n.textContent!==u&&(n.textContent=u);const f=o()?.dot??null;(n.dataset.dot??null)!==f&&(f?n.dataset.dot=f:delete n.dataset.dot),requestAnimationFrame(l)},d=()=>{r||(r=!0,requestAnimationFrame(l))};return{el:n,api:{set(u,c,p){if(typeof u!="string"||!u)return;const f=XA(c);a.delete(u),f&&a.set(u,{text:f,dot:JA(p)}),d()},current:i,dot:()=>o()?.dot??null}}}const ZA="NetComposer Studio",Pt=[40,240],eE="nc-sync";function tE(e,t=globalThis.navigator?.locks){const n=`/studio/${e}`;return{channel:`${eE}${n}`,locks:t?{request:(a,r,o)=>t.request(`${a}${n}`,r,o)}:null}}function nE(){return globalThis.crypto?.randomUUID?.()??`${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`}const aE=.2,fp=.5;function rE(e,t,n){const a=new vb({bpm:120,minBpm:Pt[0],maxBpm:Pt[1],timebase:"shared"});let r=.5;const o=new Set,i=p=>{const f=Math.min(.75,Math.max(.5,p));if(f!==r){r=f;for(const y of[...o])y(r)}},l=new Nb({app:ZA,version:"0.1.0",clock:a,capabilities:{prefersLeader:!0,canLead:!0,swing:!0,tempoRange:Pt},swing:()=>r,setSwing:i,startLeadSeconds:aE,...n?{startGate:()=>n(),gatedStartLeadSeconds:fp}:{},...t?{channel:t.channel,locks:t.locks}:{},audio:()=>{const p=e();return p==="running"?"running":p==="closed"?"none":"needs-gesture"}});let d=!1,u=0,c=!1;return{clock:a,peer:l,async start(){d||(d=!0,await l.start())},play(){const p=n?.()??null;if(!p){c=!1,a.play({at:Fe()});return}const f=++u,y=Fe();c=!0;const g=()=>{f!==u||!c||(c=!1,l.isLeader&&!a.transport.running?(a.commitStart(Math.max(y,Fe())+fp,0),l.publishState()):a.play({at:Fe()}))};p.then(g,g)},stop(){c&&(c=!1,u++,!a.transport.running)||a.stop({at:Fe()})},setTempo:p=>a.setTempo({bpm:oE(p)}),swing:()=>r,setSwing(p){Number.isFinite(p)&&(l.isLeader?l.requestSwing(p):i(p))},onSwing(p){return o.add(p),()=>o.delete(p)},playing:()=>a.transport.isPlayingAt(Fe()),running:()=>c||a.transport.running,bpm:()=>a.transport.bpm,position(){const p=a.transport,f=Fe();return p.isPlayingAt(f)?iE(p.beatAt(f)):null},beatPhase(){const p=a.transport,f=Fe();if(!p.isPlayingAt(f))return null;const y=p.beatAt(f);return y-Math.floor(y)},peers:()=>[...l.peers.values()]}}function oE(e){return Number.isFinite(e)?Math.min(Pt[1],Math.max(Pt[0],Math.round(e*10)/10)):120}function iE(e){const t=Math.max(0,Math.floor(e));return{bar:Math.floor(t/4)+1,beat:t%4+1}}const nl="netcomposer.scene",Km=1,Xl="netcomposer.studio.tempo.v1",Jl="netcomposer.studio.scene-name.v1",$o=120,So=.5,Ql="netcomposer.studio.swing.v1",Zl="Untitled scene",Wm=2*1024*1024;function Xo(e){const t=typeof e=="number"?e:Number(e);return Number.isFinite(t)?Math.min(Pt[1],Math.max(Pt[0],Math.round(t*10)/10)):$o}function ra(e){const t=typeof e=="number"?e:Number(e);return!Number.isFinite(t)||t===0?So:Math.min(.75,Math.max(.5,Math.round(t*100)/100))}function ec(e){return Math.round(ra(e)*100)}function sE(e){const t=typeof e=="number"?e:Number(e);return Number.isFinite(t)?ra(Math.min(75,Math.max(50,t))/100):So}function an(e){return(typeof e=="string"?e.replace(/\s+/g," ").trim().slice(0,60):"")||Zl}function lE(e){return{format:nl,v:Km,name:an(e.name),saved:(e.now??new Date).toISOString(),tempo:{bpm:Xo(e.bpm),swing:ra(e.swing)},meter:[4,4],instances:e.instances.map(t=>({id:t.id,type:t.type,name:t.name})),mix:e.mix,presets:e.presets??{},media:e.media??[]}}function cE(e,t){if(e.length>Wm)return{ok:!1,error:"That file is too large to be a Scene."};let n;try{n=JSON.parse(e)}catch{return{ok:!1,error:"That file isn't a Scene (it isn't JSON)."}}if(!n||typeof n!="object")return{ok:!1,error:"That file isn't a Scene."};const a=n;if(a.format!==nl)return{ok:!1,error:"That file isn't a Scene. Load an instrument's own file from that instrument."};if((typeof a.v=="number"?a.v:0)<1)return{ok:!1,error:"That Scene has no version."};const o=new Set,i=[];for(const c of Array.isArray(a.instances)?a.instances:[]){if(!c||typeof c!="object")continue;const p=c.id;if(typeof p!="string")continue;const f=Bl(p);if(!f||!t.includes(f.type)||o.has(p))continue;o.add(p);const y=c.name;i.push({id:p,type:f.type,name:Bh(y,"")})}if(!i.length)return{ok:!1,error:"That Scene has no instruments this Studio knows."};const l=a.tempo&&typeof a.tempo=="object"?a.tempo:null,d=l?.bpm,u={};if(a.presets&&typeof a.presets=="object")for(const[c,p]of Object.entries(a.presets))o.has(c)&&(u[c]=p);return{ok:!0,scene:{format:nl,v:Km,name:an(a.name),saved:typeof a.saved=="string"?a.saved:"",tempo:{bpm:Xo(d),swing:ra(l?.swing)},meter:[4,4],instances:i,mix:Mm(a.mix??Ka()),presets:u,media:Array.isArray(a.media)?a.media:[]}}}const dE="nc-song-looper";function tc(e){for(const[t,n]of Object.entries(e)){if(!n||typeof n!="object")continue;const a=n;if(a.format!==dE||!a.data||typeof a.data!="object")continue;const r=a.data;if(typeof r.name=="string")return{id:t,name:r.name,passes:Array.isArray(r.passes)?r.passes.length:0}}return null}function hp(e){return`${JSON.stringify(e,null,2)}
`}const uE=e=>new TextEncoder().encode(e).length;function pE(e){const t=hp(e);if(uE(t)<=Wm)return{scene:e,text:t,droppedSong:!1};const n=tc(e.presets);if(!n)return{scene:e,text:t,droppedSong:!1};const a={...e.presets};delete a[n.id];const r={...e,presets:a};return{scene:r,text:hp(r),droppedSong:!0}}const fE=(e,t,n)=>`${e} ${e===1?t:n}`;function hE(e){const{name:t,missing:n,song:a}=e,r=a!==null&&(e.droppedSong===!0||a.passes>0),o=n.length?` (without ${n.join(", ")}: ${n.length===1?"it hasn't":"they haven't"} loaded yet)`:"";return r?e.droppedSong?`Saved${o}, without LUPA’s song: it’s too large for a Scene.`:`Saved${o}, with LUPA’s song (${fE(a.passes,"pass","passes")}).`:`Saved “${t}”${o}`}function mE(e){const{kept:t,song:n}=e;return t.length?`Scene loaded; ${t.join(", ")} kept ${t.length===1?"its":"their"} own sound`:n&&n.passes>0?"Loaded, with LUPA’s song.":"Scene loaded"}function gE(e){return`${an(e).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"scene"}.scene.json`}function bE(e){try{const t=e?.getItem(Xl);return t?Xo(Number(t)):$o}catch{return $o}}function Ym(e,t){try{t?.setItem(Xl,String(Xo(e)))}catch{}}function yE(e){try{const t=e?.getItem(Ql);return t?ra(Number(t)):So}catch{return So}}function Xm(e,t){try{t?.setItem(Ql,String(ra(e)))}catch{}}function vE(e){try{return an(e?.getItem(Jl))}catch{return Zl}}function Jm(e,t){try{t?.setItem(Jl,an(e))}catch{}}const al="netcomposer.studio.reset-pending.v1",Ao="nc-reset",wE=6e4,nc="netcomposer.studio.reset-undo.v1",ac="netcomposer.studio.legacy-copy.v1",Jo="netcomposer.studio.generation.v1",kE=/^[a-z0-9]{1,16}$/,mp="nyx.scene-samples",xE=3e4,$E=["astrid-synth","calliope","looper"],SE=["netcomposer.groups.v1","netcomposer.studio.fx-fold.v1","netcomposer.studio.insert-fold.v1","netcomposer.studio.strip-fold.v1","netcomposer.studio.vu-fold.v1","netcomposer.calliope.ui.v1"],AE=[...SE,Ko,Kl,Xl,Ql,Jl,ac,Jo];function EE(e){return e.includes("@studio/")||AE.includes(e)}function Qm(e){const t=[];for(let n=0;n<e.length;n++){const a=e.key(n);a!==null&&EE(a)&&t.push(a)}return t}const ME=/^[0-9a-f]{16,64}$/;function TE(e){const t=new Set,n=(a,r)=>{if(!(!a||typeof a!="object"||r>6))for(const[o,i]of Object.entries(a))o==="sample"&&typeof i=="string"&&ME.test(i)?t.add(i):n(i,r+1)};try{n(JSON.parse(e),0)}catch{}return[...t]}function LE(e,t){const n=new Set;for(const[o,i]of Object.entries(t))if(o.startsWith("nyx.state"))for(const l of TE(i))n.add(l);if(!n.size)return;let a=[];try{const o=JSON.parse(e.getItem(mp)??"[]");Array.isArray(o)&&(a=o.filter(i=>typeof i=="string"))}catch{}const r=[...a.filter(o=>!n.has(o)),...n].slice(-2048);e.setItem(mp,JSON.stringify(r))}function CE(e,t){for(const n of[e,t])try{const a=n?.getItem(nc);if(!a)continue;const r=JSON.parse(a);if(r?.v===1&&r.keys&&typeof r.keys=="object")return r}catch{}return null}function Qo(e,t){for(const n of[t,e])try{n?.removeItem(nc)}catch{}}function IE(e,t,n=Date.now(),a=NE()){const r={};for(const l of Qm(e)){const d=e.getItem(l);d!==null&&(r[l]=d)}const o=JSON.stringify({v:1,at:n,keys:r});try{LE(e,r)}catch{}for(const l of Object.keys(r))e.removeItem(l);try{t?.removeItem(Or)}catch{}Qo(e,t);let i=!1;for(const l of[e,t])if(!(i||!l))try{l.setItem(nc,o),i=!0}catch{}if(!i){for(const[l,d]of Object.entries(r))e.setItem(l,d);return!1}try{e.setItem(Ko,JSON.stringify($E))}catch{}try{e.setItem(ac,"off")}catch{}try{e.setItem(Jo,a)}catch{}return!0}function NE(){let e="";for(;e.length<8;)e+=Math.random().toString(36).slice(2);return e.slice(0,8)}function rc(e){try{const t=e?.getItem(Jo)??"";return kE.test(t)?t:""}catch{return""}}function FE(e){const t=e.indexOf("@studio/");if(t<0)return null;const n=e.slice(t+8),a=n.indexOf("/");return a<0?"":n.slice(0,a)}function PE(e){const t=rc(e),n=[];for(let a=0;a<e.length;a++){const r=e.key(a);if(r===null)continue;const o=FE(r);o!==null&&o!==t&&n.push(r)}for(const a of n)try{e.removeItem(a)}catch{}return n}function DE(e,t){const n=CE(e,t);if(!n)return!1;for(const a of Qm(e))e.removeItem(a);Qo(e,t);for(const[a,r]of Object.entries(n.keys))typeof r=="string"&&e.setItem(a,r);return!0}function RE(e){try{return e?.getItem(ac)==="off"}catch{return!1}}function oc(){try{return globalThis.sessionStorage??null}catch{return null}}function OE(e,t,n,a=Math.random().toString(36).slice(2,10),r=Date.now()){const o=JSON.stringify({what:n,nonce:a,at:r});let i=!1;for(const l of[e,t])try{l?.setItem(al,o),l&&(i=!0)}catch{}return i?a:null}function zE(e,t,n){const a=new URL(e);return a.searchParams.set(Ao,`${t}.${n}`),a.hash="",a.toString()}function BE(e){const t=new URL(e);return t.searchParams.has(Ao)?(t.searchParams.delete(Ao),t.toString()):null}function _E(e,t,n,a=Date.now()){const r=new URLSearchParams(n).get(Ao);let o=null;for(const i of[e,t])try{const l=i?.getItem(al);if(i?.removeItem(al),!l||o)continue;const d=JSON.parse(l);if(d.what!=="reset"&&d.what!=="undo")continue;const u=r===`${d.what}.${d.nonce}`,c=typeof d.at=="number"&&a-d.at>=0&&a-d.at<wE;(u||r===null&&c)&&(o=d.what)}catch{}return o}function qE(e,t,n="",a=Date.now()){if(!e)return null;const r=_E(e,t,n,a);try{if(r==="reset")return IE(e,t,a)?"reset":"failed";if(r==="undo")return DE(e,t)?"undo":null;Qo(e,t),PE(e)}catch{}return null}const Zm="netcomposer.studio.picker.v1",gp="http://127.0.0.1:5177",jE=2,qn=16,In=64*1024*1024,VE=4e3,HE=1536*1024*1024,bp=[1e3,2e3,5e3,1e4],eg=new Set(["127.0.0.1","localhost","[::1]"]);function ic(e){if(typeof e!="string"||!e||e.length>64)return null;let t;try{t=new URL(e)}catch{return null}return t.protocol!=="http:"||!eg.has(t.hostname)||!t.port||t.username||t.password||e.replace(/\/$/,"")!==t.origin?null:t.origin}function Eo(e){try{const t=JSON.parse(e?.getItem(Zm)??"null"),n=t&&typeof t=="object"?t:{};return{on:n.on===!0,address:ic(n.address)??gp,...n.ok===!0?{ok:!0}:{}}}catch{return{on:!1,address:gp}}}function Mo(e,t){try{e?.setItem(Zm,JSON.stringify(t))}catch{}}async function UE(e,t,n){if(eg.has(t))return"granted";try{const a=await e?.query({name:"loopback-network"});if(!a)return"unknown";const r=()=>a.state==="granted"||a.state==="denied"||a.state==="prompt"?a.state:"unknown";return n&&a.addEventListener?.("change",()=>n(r())),r()}catch{return"unknown"}}function GE(e,t){return e.on?t==="granted"?"start":t==="denied"?"blocked":t==="unknown"&&e.ok?"start":"ask":"off"}function yp(e){return typeof e!="number"||Number.isNaN(e)?null:e===Number.NEGATIVE_INFINITY?-120:Math.round(Math.min(24,Math.max(-120,e))*10)/10}function KE(e){let t=[];try{const n=e.pads();Array.isArray(n)&&(t=n)}catch{}return Array.from({length:qn},(n,a)=>{const r=t[a]&&typeof t[a]=="object"?t[a]:{},o=r.filled===!0;return{pad:a+1,name:typeof r.name=="string"?r.name.slice(0,40):"",filled:o,fp:o&&typeof r.fp=="string"&&/^[0-9a-f]{64}$/.test(r.fp)?r.fp:"",sid:o&&typeof r.sid=="string"?r.sid.slice(0,160):"",wave:o&&typeof r.wave=="string"&&/^[0-9a-z]{0,96}$/.test(r.wave)?r.wave:"",used:r.used===!0,playing:o&&r.playing===!0}})}function vp(e){let t=[];try{t=Array.isArray(e.can)?e.can:[]}catch{}const n={pad:"receivePad",undo:"undo",play:"play",remove:"remove",stop:"stop",instrument:"instrument"};return["pad","undo","play","remove","stop","instrument"].filter(a=>t.includes(a)&&typeof e[n[a]]=="function")}const Nn=e=>({ok:!1,placed:[],left:[],message:e}),Da=e=>Array.isArray(e)?e.filter(t=>Number.isInteger(t)&&t>=1&&t<=qn).slice(0,16):[];function cn(e){const t=e&&typeof e=="object"?e:{};return{ok:t.ok===!0,placed:(Array.isArray(t.placed)?t.placed:[]).flatMap(n=>{const a=n&&typeof n=="object"?n:{},[r]=Da([a.from]),[o]=Da([a.to]);return r&&o?[{from:r,to:o}]:[]}).slice(0,qn),left:Da(t.left),message:typeof t.message=="string"?t.message.slice(0,400):""}}async function Zi(e){const t=new Uint8Array(await crypto.subtle.digest("SHA-256",e));return Array.from(t,n=>n.toString(16).padStart(2,"0")).join("")}const wp=e=>typeof e=="string"&&/^[\w-]{1,40}$/.test(e);function WE(e){const t=e&&typeof e=="object"?e:{};if(!wp(t.id)||typeof t.target!="string"||!t.target||t.target.length>64)return null;if(t.type==="pad"||t.type==="play"||t.type==="remove"){const[n]=Da([t.pad]);return n?{type:t.type,id:t.id,target:t.target,pad:n}:null}if(t.type==="stop"){const n=t.pad===0?0:Da([t.pad])[0]??-1;return n>=0?{type:"stop",id:t.id,target:t.target,pad:n}:null}return t.type==="instrument"?{type:"instrument",id:t.id,target:t.target}:t.type==="undo"&&wp(t.of)?{type:"undo",id:t.id,target:t.target,of:t.of}:null}function YE(e){const t=e&&typeof e=="object"?e:{};return t.type!=="kit"||typeof t.id!="string"||!/^[\w-]{1,40}$/.test(t.id)||typeof t.target!="string"||!t.target||t.target.length>64?null:{id:t.id,target:t.target,mode:t.mode==="fill"?"fill":"replace"}}function XE(e){const t=new Map,n=new Map,a=new Set,r=new Map,o=e.now??(()=>Date.now()),i=e.setTimeout??((S,E)=>setTimeout(S,E)),l=S=>e.live?.(S)??!0;let d="off",u="",c=0,p=null,f=!1,y="";const g=S=>{S!==d&&(d=S,e.onStatus?.(S))},v=()=>[...t.entries()].filter(([S])=>l(S)).map(([S,E])=>{const C=e.brandOf?.(S),N=yp(E.masterDb?.()),F=yp(e.outDb?.(S));return{id:S,name:(e.nameOf?.(S)??S).slice(0,40),...C?{brand:C.slice(0,40)}:{},shown:e.shown?.()===S,seen:n.get(S)??0,pads:KE(E),can:vp(E),...N===null?{}:{master:N},...F===null?{}:{out:F}}}),h=S=>{const E=v();return y=JSON.stringify(E),JSON.stringify({v:jE,studio:e.studio,label:(e.label?.()??"Studio").slice(0,60),targets:E,results:[...r.entries()].map(([C,N])=>({id:C,...N})),wait:S})},b=(S,E)=>e.fetch(`${u}/api/studio/poll`,{method:"POST",headers:{"content-type":"application/json"},body:h(S),cache:"no-store",...E?{signal:E}:{},targetAddressSpace:"loopback"}),$=async(S,E)=>{if(!S.ok)throw new Error(`the picker said ${S.status}`);const C=await S.json();if(E!==c)return;if(g("on"),Array.isArray(C.ack))for(const F of C.ack)typeof F=="string"&&r.delete(F);const N=Array.isArray(C.commands)?C.commands:[];for(const F of N.slice(0,8)){const K=YE(F);K&&m(K,E);const D=K?null:WE(F);D&&T(D,E)}},k=async S=>{let E=0,C=!1;for(;S===c;){const N=new AbortController;p=N;try{await $(await b(C,N.signal),S),E=0,C=!0}catch{if(S!==c)return;C=!1,g("away");const F=bp[Math.min(E++,bp.length-1)];await new Promise(K=>i(K,F))}}},M=()=>{!u||f||(f=!0,queueMicrotask(()=>{f=!1;const S=c;!u||d!=="on"||!r.size&&JSON.stringify(v())===y||b(!1).then(E=>$(E,S)).catch(()=>{})}))},x=async S=>{const E=await e.fetch(S,{cache:"no-store",targetAddressSpace:"loopback"});if(!E.ok){const C=await E.json().catch(()=>({}));throw new Error(typeof C.error=="string"?C.error.slice(0,120):`the picker said ${E.status}`)}return E},m=async(S,E)=>{if(r.has(S.id))return;let C;const N=t.get(S.target);if(!N||!l(S.target))C=Nn("That NYX isn't in the Studio any more.");else if(a.has(S.target))C=Nn("NYX is still loading the last kit.");else{a.add(S.target);try{const F=`kit=${encodeURIComponent(S.id)}`,K=await(await x(`${u}/api/kit/manifest?${F}`)).json(),D=Array.isArray(K.sounds)?K.sounds:[];if(!D.length)throw new Error("the picker's pads are empty");if(D.length>qn)throw new Error(`more than ${qn} sounds`);const _={};for(const q of D){const G=q&&typeof q=="object"?q.pad:null;if(typeof G!="number"||!Number.isInteger(G)||G<1||G>qn||_[G])throw new Error("a sound has no pad of its own");const ce=await x(`${u}/api/kit/audio?${F}&pad=${G}`);if(Number(ce.headers.get("content-length")??0)>In)throw new Error(`pad ${G}'s sound is too big`);const oe=await ce.arrayBuffer();if(oe.byteLength>In)throw new Error(`pad ${G}'s sound is too big`);const Ae=q.sha256;if(typeof Ae=="string"&&Ae&&await Zi(oe)!==Ae.toLowerCase())throw new Error(`pad ${G}'s sound isn't the one sent`);_[String(G)]=oe}if(E!==c)return;e.reveal?.(S.target),C=cn(await N.receive(K,S.mode,_))}catch(F){C=Nn(`Not loaded: ${F.message||"it went wrong"}.`)}finally{a.delete(S.target)}}E===c&&(r.set(S.id,C),M())},w=async(S,E,C)=>{const N=await x(`${u}/api/kit/audio?kit=${encodeURIComponent(S)}&pad=${E}`);if(Number(N.headers.get("content-length")??0)>In)throw new Error(`pad ${E}'s sound is too big`);const F=await N.arrayBuffer();if(F.byteLength>In)throw new Error(`pad ${E}'s sound is too big`);if(typeof C=="string"&&C&&await Zi(F)!==C.toLowerCase())throw new Error(`pad ${E}'s sound isn't the one sent`);return F},A=async S=>{const E=`send=${encodeURIComponent(S)}`,C=await(await x(`${u}/api/instrument/manifest?${E}`)).json(),N=Array.isArray(C.files)?C.files:[];if(!N.length)throw new Error("the instrument has no files");if(N.length>VE)throw new Error("the instrument has too many files");const F=[];let K=0;for(const D of N){const _=D&&typeof D=="object"?D:{};if(typeof _.i!="number"||typeof _.path!="string"||!_.path)throw new Error("a file has no name");const q=await x(`${u}/api/instrument/file?${E}&i=${_.i}`);if(Number(q.headers.get("content-length")??0)>In)throw new Error(`${_.path} is too big`);const G=await q.arrayBuffer();if(G.byteLength>In)throw new Error(`${_.path} is too big`);if(K+=G.byteLength,K>HE)throw new Error("the instrument is too big");if(typeof _.sha256!="string"||await Zi(G)!==_.sha256.toLowerCase())throw new Error(`${_.path} isn't the file that was sent`);F.push({path:_.path.slice(0,400),bytes:G})}return{manifest:C,files:F}},T=async(S,E)=>{if(r.has(S.id))return;let C;const N=t.get(S.target);if(!N||!l(S.target))C=Nn("That NYX isn't in the Studio any more.");else if(!vp(N).includes(S.type))C=Nn("This NYX can't take that: reload the Studio to update it.");else try{if(S.type==="undo")C=cn(await N.undo?.(S.of));else if(S.type==="play")C=cn(await N.play?.(S.pad));else if(S.type==="stop")C=cn(await N.stop?.(S.pad));else if(S.type==="remove")C=cn(await N.remove?.(S.pad,S.id));else if(S.type==="instrument"){const F=await A(S.id);if(E!==c)return;e.reveal?.(S.target),C=cn(await N.instrument?.(F.manifest,F.files))}else{const F=await(await x(`${u}/api/kit/manifest?kit=${encodeURIComponent(S.id)}`)).json(),K=Array.isArray(F.sounds)?F.sounds:[],D=K[0]&&typeof K[0]=="object"?K[0]:{};if(K.length!==1||D.pad!==S.pad)throw new Error(`the picker's sound isn't for pad ${S.pad}`);const _=await w(S.id,S.pad,D.sha256);if(E!==c)return;C=cn(await N.receivePad?.(F,{[String(S.pad)]:_},S.pad,S.id))}}catch(F){C=Nn(`Not loaded: ${F.message||"it went wrong"}.`)}E===c&&(r.set(S.id,C),M())},O=()=>{c++,p?.abort(),p=null,f=!1,u="",r.clear(),g("off")};return{host(S){return{pickerTarget(E){return t.set(S,E),M(),{changed:M,remove(){t.get(S)===E&&t.delete(S),M()}}}}},start(S){const E=ic(S);E&&(O(),u=E,g("connecting"),k(++c))},stop:O,seen(S){n.set(S,o()),t.has(S)&&M()},changed:M,forget(S){t.delete(S),n.delete(S),M()},targets:v,get status(){return d}}}const kp="http://www.w3.org/2000/svg";function JE(){const e=document.createElementNS(kp,"svg");e.setAttribute("viewBox","0 0 10 10"),e.setAttribute("aria-hidden","true"),e.setAttribute("class","scene-menu-caret");const t=document.createElementNS(kp,"path");return t.setAttribute("d","M1.5 3.5 5 7l3.5-3.5"),e.append(t),e}function tg(e=typeof navigator<"u"?navigator.platform:""){return/Mac|iPhone|iPad|iPod/i.test(e)}function QE(e=tg()){return e?"⌘S":"Ctrl+S"}function ng(e){return(e.metaKey===!0||e.ctrlKey===!0)&&!e.altKey&&!e.shiftKey&&(e.key==="s"||e.key==="S")}function ZE(e,t){e.addEventListener("keydown",n=>{!ng(n)||n.defaultPrevented||(n.preventDefault(),n.repeat||t())})}function e2(e){const t=document.createElement("button");t.type="button",t.className="ghost scene-menu-btn",t.setAttribute("aria-haspopup","menu"),t.setAttribute("aria-expanded","false"),t.setAttribute("aria-controls","scene-menu"),t.setAttribute("aria-label","Scene menu: Save, Load, New"),t.title="Save, Load, New",t.append(JE());const n=document.createElement("div");n.id="scene-menu",n.className="scene-menu",n.setAttribute("role","menu"),n.setAttribute("aria-label","Scene"),n.append(...e);const a=document.createElement("div");a.className="scene-menu-wrap",a.append(t,n);const r=()=>[...n.querySelectorAll('[role="menuitem"]')].filter(u=>!u.disabled&&u.getClientRects().length>0);for(const u of e)u.getAttribute("role")==="menuitem"&&(u.tabIndex=-1,u.addEventListener("click",()=>l(!1)));const o=()=>a.hasAttribute("data-open");function i(){o()||(a.setAttribute("data-open",""),t.setAttribute("aria-expanded","true"),r()[0]?.focus({preventScroll:!0}),document.addEventListener("pointerdown",d,!0))}function l(u=!1){o()&&(a.removeAttribute("data-open"),t.setAttribute("aria-expanded","false"),document.removeEventListener("pointerdown",d,!0),u&&t.focus({preventScroll:!0}))}function d(u){a.contains(u.target)||l()}return t.addEventListener("click",()=>o()?l():i()),t.addEventListener("keydown",u=>{if(u.key==="ArrowDown"||u.key==="ArrowUp"){u.preventDefault(),i();const c=r();(u.key==="ArrowUp"?c[c.length-1]:c[0])?.focus({preventScroll:!0})}}),n.addEventListener("keydown",u=>{const c=r(),p=c.indexOf(document.activeElement);let f;if(u.key==="ArrowDown")f=c[(p+1)%c.length];else if(u.key==="ArrowUp")f=c[(p-1+c.length)%c.length];else if(u.key==="Home")f=c[0];else if(u.key==="End")f=c[c.length-1];else if(u.key==="Escape"){u.preventDefault(),u.stopPropagation(),l(!0);return}else if(u.key==="Tab"){l(!1);return}else return;u.preventDefault(),f?.focus({preventScroll:!0})}),{el:a,button:t,list:n,open:i,close:l,isOpen:o}}const t2=300,n2=120*1e3;function a2(e){return Object.prototype.toString.call(e)==="[object Float32Array]"}function r2(e){const t=e&&typeof e=="object"?e:null;if(!t)return{ok:!1,message:"No audio."};const n=typeof t.name=="string"?t.name.trim().slice(0,64):"";if(!n)return{ok:!1,message:"The audio has no name."};const a=t.sampleRate;if(typeof a!="number"||!Number.isFinite(a)||a<8e3||a>192e3)return{ok:!1,message:"The sample rate is out of range (8–192 kHz)."};const r=t.channels;if(!Array.isArray(r)||r.length<1||r.length>2)return{ok:!1,message:"The audio needs one or two channels."};if(!r.every(a2))return{ok:!1,message:"Channels must be 32-bit float arrays."};const o=r[0].length;if(o===0)return{ok:!1,message:"The audio is empty."};if(r.some(d=>d.length!==o))return{ok:!1,message:"The channels differ in length."};if(o>t2*a)return{ok:!1,message:"The audio is longer than five minutes."};const i=typeof t.bars=="number"&&Number.isInteger(t.bars)&&t.bars>=1&&t.bars<=256?t.bars:void 0,l=typeof t.bpm=="number"&&Number.isFinite(t.bpm)&&t.bpm>=20&&t.bpm<=300?t.bpm:void 0;return{ok:!0,audio:{name:n,sampleRate:a,channels:r.map(d=>new Float32Array(d)),...i===void 0?{}:{bars:i},...l===void 0?{}:{bpm:l},...t.rights==="unknown"?{rights:"unknown"}:{}}}}function xp(e){try{const t=e.targets();return Array.isArray(t)?t.flatMap(n=>{if(!n||typeof n.id!="string"||!n.id)return[];const a=typeof n.name=="string"&&n.name?n.name.slice(0,64):n.id;return[{id:n.id,name:a,...n.filled?{filled:!0}:{}}]}):[]}catch{return[]}}function o2(e={}){const t=new Map,n=i=>e.live?.(i)??!0,a=i=>e.nameOf?.(i)??i,r=e.answerMs??n2,o=i=>[...t.entries()].filter(([l])=>l!==i&&n(l)).map(([l,d])=>{const u=e.brandOf?.(l);return{instance:l,name:a(l),...u?{brand:u}:{},label:typeof d.label=="string"&&d.label?d.label.slice(0,24):"Target",targets:xp(d)}});return{forget(i){t.delete(i)},host(i){return{audioReceivers:()=>o(i),async sendAudio(l,d,u){const c=t.get(l);if(l===i||!c||!n(l))return{ok:!1,reason:"gone",message:"That instrument isn't in the Studio."};if(typeof u!="string"||!xp(c).some(g=>g.id===u))return{ok:!1,reason:"invalid",message:`No ${u} there.`};const p=r2(d);if(!p.ok)return{ok:!1,reason:"invalid",message:p.message};const f={...p.audio,from:i,fromName:e.brandOf?.(i)??a(i)};let y;try{const g=await Promise.race([Promise.resolve(c.receive(f,u)),new Promise(v=>{y=setTimeout(()=>v({ok:!1,reason:"timeout",message:"No answer."}),r)})]);return!g||typeof g!="object"||typeof g.ok!="boolean"?{ok:!1,reason:"error",message:"The instrument didn't answer."}:g}catch(g){return{ok:!1,reason:"error",message:g instanceof Error?g.message:String(g)}}finally{clearTimeout(y)}},onAudio(l){return t.set(i,l),()=>{t.get(i)===l&&t.delete(i)}},reveal(){n(i)&&e.reveal?.(i)}}}}}const i2="/studio/assets/silence-processor-BBLKD9j-.js",dn=1,es=1024,ag=[1,10,100],s2=32,l2=32,rg=128,c2=400,d2=["off","blocked","live","paused","none"],jn=e=>typeof e=="object"&&e!==null,Oe=e=>typeof e=="number"&&Number.isFinite(e),u2=(e,t=rg)=>typeof e=="string"&&e.length>0&&e.length<=t,ts=e=>e<0?0:e>1?1:e,p2=["live","quiet","offline","off"],f2=["removed","hold"],$p=e=>e<-1?-1:e>1?1:e,h2=/^[A-Z0-9?*-]{0,8}$/i;function Sp(e){if(!jn(e))return null;const{net:t,sta:n,loc:a,cha:r,name:o,rate:i}=e;return typeof t!="string"||typeof n!="string"||typeof a!="string"||typeof r!="string"||![t,n,a,r].every(l=>h2.test(l))||!t||!n||typeof o!="string"||o.length>rg||!Oe(i)||i<0||i>1e4?null:{net:t,sta:n,loc:a,cha:r,name:o,rate:i}}function m2(e){const t=e?.length;if(!(e instanceof Float32Array)&&!Array.isArray(e)&&!ArrayBuffer.isView(e)||t!==es)return null;const n=new Float32Array(es),a=e;for(let r=0;r<es;r++){const o=Number(a[r]);if(!Number.isFinite(o))return null;n[r]=o<-1?-1:o>1?1:o}return n}function g2(e){if(!jn(e))return null;const t=e.v;if(typeof t!="number"||Math.floor(t)!==dn||!u2(e.source))return null;const n=e.source;switch(e.kind){case"energy":{if(!Array.isArray(e.frames))return null;const a=[];for(const r of e.frames.slice(0,s2)){if(!jn(r)||!Oe(r.at)||!Oe(r.value))return null;a.push({at:r.at,value:ts(r.value)})}return{v:dn,kind:"energy",source:n,frames:a}}case"table":{if(!Oe(e.seq)||e.seq<0||!Oe(e.at)||!Oe(e.rms)||e.rms<0||!ag.includes(e.speed))return null;const a=m2(e.samples);if(!a)return null;const r=e.station===null?null:Sp(e.station);if(e.station!==null&&!r)return null;const o=e.behindSec===null?null:Oe(e.behindSec)?e.behindSec:void 0;return o===void 0?null:{v:dn,kind:"table",source:n,seq:Math.floor(e.seq),at:e.at,speed:e.speed,station:r,behindSec:o,samples:a,rms:Math.min(1,e.rms)}}case"status":{if(!p2.includes(e.state))return null;const a=e.station===null?null:Sp(e.station);if(e.station!==null&&!a)return null;const r=d=>d===null?null:Oe(d)?d:void 0,o=r(e.newestAgeSec),i=r(e.behindSec);if(o===void 0||i===void 0||typeof e.hold!="boolean"||typeof e.credit!="string"||e.credit.length>c2)return null;const l={v:dn,kind:"status",source:n,state:e.state,station:a,newestAgeSec:o,behindSec:i,hold:e.hold,credit:e.credit};return Oe(e.retryAt)&&(l.retryAt=e.retryAt),e.recorded===!0&&(l.recorded=!0),d2.includes(e.motion)&&(l.motion=e.motion),l}case"motion":{if(!Array.isArray(e.frames))return null;const a=[];for(const r of e.frames.slice(0,l2)){if(!jn(r)||!Oe(r.at)||!Oe(r.tiltX)||!Oe(r.tiltY)||!Oe(r.heading)||!Oe(r.shake))return null;const o=r.heading%1;a.push({at:r.at,tiltX:$p(r.tiltX),tiltY:$p(r.tiltY),heading:o<0?o+1:o,shake:ts(r.shake)})}return{v:dn,kind:"motion",source:n,frames:a}}case"shake":return!Oe(e.at)||!Oe(e.strength)?null:{v:dn,kind:"shake",source:n,at:e.at,strength:ts(e.strength)};case"off":return f2.includes(e.reason)?{v:dn,kind:"off",source:n,reason:e.reason}:null;default:return null}}function b2(e){if(!jn(e))return null;const t={};return e.energy===!0&&(t.energy=!0),jn(e.table)&&ag.includes(e.table.speed)&&(t.table={speed:e.table.speed}),e.motion===!0&&(t.motion=!0),t.energy||t.table||t.motion?t:null}function y2(e={}){const t=new Map,n=new Map,a=new Set,r=new Set,o={sent:{energy:0,table:0,status:0,off:0,motion:0,shake:0},errors:0},i=g=>e.name?.(g)??g,l=g=>{for(const v of[...g])try{v()}catch{}},d=()=>{l(a);for(const g of t.values())l(g.demandListeners)},u=(g,v)=>{try{g.receiver(v),o.sent[v.kind]++}catch{o.errors++}},c=(g,v)=>v.kind==="energy"?!!g.wants.energy:v.kind==="table"?g.wants.table?.speed===v.speed:v.kind==="motion"||v.kind==="shake"?!!g.wants.motion:!0,p=g=>{for(const v of t.values()){v.status&&u(g,v.status),v.energy&&g.wants.energy&&u(g,v.energy),v.motion&&g.wants.motion&&u(g,v.motion);const h=g.wants.table&&v.tables.get(g.wants.table.speed);h&&u(g,h)}},f=()=>{const g=new Set;let v=!1;const h=[],b=[];for(const[$,k]of n)k.wants.energy&&(v=!0),k.wants.table&&g.add(k.wants.table.speed),k.wants.motion&&b.push(i($)),h.push(i($));return{energy:v,speeds:[...g].sort(($,k)=>$-k),receivers:n.size,names:h,motion:b.length>0,motionNames:b}};function y(g,v){const h=t.get(g),b=h??{id:g,name:v,status:null,energy:null,motion:null,tables:new Map,demandListeners:new Set};return b.name=v,t.set(g,b),h||l(r),{id:g,name:v,send($){const k=g2($);if(!(!k||k.source!==g||t.get(g)!==b)){if(k.kind==="status"){const M=JSON.stringify(b.status);b.status=k,JSON.stringify(k)!==M&&l(a)}else k.kind==="energy"?b.energy=k:k.kind==="motion"?b.motion=k:k.kind==="table"?b.tables.set(k.speed,k):k.kind==="off"&&k.reason==="removed"&&(b.energy=null,b.motion=null);for(const M of n.values())c(M,k)&&u(M,k)}},demand:f,onDemand($){return typeof $!="function"?()=>{}:(b.demandListeners.add($),()=>b.demandListeners.delete($))},remove(){if(t.get(g)!==b)return;t.delete(g);const $={v:1,kind:"off",source:g,reason:"removed"};for(const k of n.values())u(k,$);l(r),l(a)}}}return{host(g){return{situationIn(v,h){const b=b2(h);if(typeof v!="function"||!b)return n.delete(g)&&d(),()=>{};const $={receiver:v,wants:b};return n.set(g,$),d(),p($),()=>{n.get(g)===$&&(n.delete(g),d())}},situationSource:v=>y(g,typeof v=="string"?v.slice(0,64):g),situationSources:()=>[...t.values()].map(v=>({id:v.id,name:v.name})),onSituationSources(v){return typeof v!="function"?()=>{}:(r.add(v),()=>r.delete(v))}}},statuses:()=>[...t.values()].flatMap(g=>g.status?[{source:g.id,name:g.name,status:g.status}]:[]),wants:g=>n.get(g)?.wants??null,drop(g){const v=t.get(g);if(v){t.delete(g);const h={v:1,kind:"off",source:g,reason:"removed"};for(const b of n.values())u(b,h);l(r)}(n.delete(g)||v)&&d()},onChange(g){return a.add(g),()=>a.delete(g)},stats:o}}function v2(e,t=uo){const n=t.find(o=>o.id===e.type),a=(n?.name??e.type).toUpperCase(),r=String(e.n).padStart(2,"0");return{brand:n?.brand??a,rest:e.custom&&e.name?` / ${e.name.toUpperCase()}`:` / ${a} / ${r}`,...n?.identity?{identity:n.identity}:{}}}const w2=["Space","Backspace"];function k2(){const e=new Map,t=n=>{const a=e.get(n);return a?.length?a[a.length-1]??null:null};return{claim(n,a,r){if(typeof n!="string"||!n||typeof r!="function")return()=>{};const o={owner:n,handler:r},i=[...new Set(a)].filter(l=>w2.includes(l));for(const l of i){const d=e.get(l)??[];d.push(o),e.set(l,d)}return()=>{for(const l of i){const d=e.get(l);if(!d)continue;const u=d.indexOf(o);u>=0&&d.splice(u,1),d.length||e.delete(l)}}},press(n,a){const r=typeof a?.code=="string"?a.code:"",o=t(r);if(!o)return!1;if(a.repeat===!0)return!0;try{return o.handler({code:r,shiftKey:a.shiftKey===!0,from:String(n)})===!0}catch{return!1}},owner:n=>t(n)?.owner??null,drop(n){for(const[a,r]of e){const o=r.filter(i=>i.owner!==n);o.length?e.set(a,o):e.delete(a)}}}}const x2=56;function $2(e){const{row:t}=e,n=p=>p-t.left,a=Math.max(0,n(e.strips.left)),r=Math.min(t.width,n(e.strips.left+e.strips.width)),o=e.add?n(e.add.left):null,i=o===null||o<a||o>=r||o+e.groupWidth>t.width,l=i?0:o,d=i?r:Math.max(a,Math.min(r,l)),u=new Map;for(const p of e.channels){const f=n(p.left),y=f+p.width;u.set(p.id,{left:f,width:p.width,out:y<=a+1||f>=d-1})}let c=null;if(e.master){const p=n(e.master.left);!(!i&&p<l+e.groupWidth&&p+e.master.width>l)&&p>=0&&p+e.master.width<=t.width+1&&(c={left:p,width:e.master.width})}return{laneWidth:d,laneClip:a,tabs:u,groupLeft:l,master:c,twoRows:i}}function S2(e,t){return[...e.filter(t),...e.filter(n=>!t(n))]}function A2(e){const t=/^(.*?)(?:\s+(\d+))?$/.exec(e.trim()),n=(t?.[1]??e).trim(),a=t?.[2],r=n.slice(0,2);return a?`${r} ${a}`:r}const Ap=6,ns=".nc-strip:not([data-nc-master])",Ep=e=>e?.getAttribute("data-nc-id")?.replace(/^strip-/,"")??null,Fn=e=>e?.id?.replace(/^tab-/,"")??null;function E2(e){const{tabs:t,addTab:n,mixHost:a}=e,r=document.createElement("div");r.className="tab-lane",r.setAttribute("role","none");const o=document.createElement("div");o.className="tab-lane-inner",o.setAttribute("role","none"),r.append(o);const i=document.createElement("div");i.className="tab-group",i.setAttribute("role","none");const l=document.createElement("span");l.className="tab-master",l.setAttribute("aria-hidden","true"),l.textContent="Master",t.prepend(r),t.append(i,l),i.append(n);const d=S=>document.getElementById(`tab-${S}`),u=S=>a.querySelector(`${ns}[data-nc-id="strip-${CSS.escape(S)}"]`);function c(){for(const S of e.order()){const E=d(S);E&&(e.hasStrip(S)?o.append(E):i.insertBefore(E,n))}f()}let p=0;function f(){p||(p=requestAnimationFrame(()=>{p=0,y()}))}function y(){const S=a.querySelector(".nc-section[data-nc-section='strips'], [data-nc-id='strips']"),E=[...a.querySelectorAll(ns)],C=!!S&&S.getClientRects().length>0&&E.length>0;if(t.toggleAttribute("data-aligned",C),C||t.removeAttribute("data-two-rows"),!C||!S){for(const ce of o.children){const oe=ce;oe.style.left="",oe.style.width="",oe.hidden=!1,oe.removeAttribute("data-narrow")}r.style.width="",i.style.left="",l.hidden=!0;return}const N=t.getBoundingClientRect(),F=S.getBoundingClientRect(),D=S.querySelector("[data-nc-id='mix-add']")?.getBoundingClientRect(),q=a.querySelector(".nc-strip[data-nc-master]")?.getBoundingClientRect(),G=$2({row:{left:N.left,width:N.width},strips:{left:F.left,width:F.width},channels:E.map(ce=>{const oe=ce.getBoundingClientRect();return{id:Ep(ce)??"",left:oe.left,width:oe.width}}),add:D&&D.width>0?{left:D.left,width:D.width}:null,master:q&&q.width>0?{left:q.left,width:q.width}:null,groupWidth:i.getBoundingClientRect().width});r.style.width=`${Math.max(0,G.laneWidth)}px`,r.style.clipPath=`inset(0 0 0 ${Math.max(0,G.laneClip)}px)`;for(const ce of o.children){const oe=ce,Ae=G.tabs.get(Fn(oe)??"");if(!Ae){oe.hidden=!0;continue}oe.hidden=!1,oe.style.left=`${Ae.left}px`,oe.style.width=`${Ae.width}px`,oe.toggleAttribute("data-narrow",Ae.width<x2),oe.toggleAttribute("data-out",Ae.out)}i.style.left=`${G.groupLeft}px`,t.toggleAttribute("data-two-rows",G.twoRows),l.hidden=!G.master,G.master&&(l.style.left=`${G.master.left}px`,l.style.width=`${G.master.width}px`)}if(new MutationObserver(()=>f()).observe(a,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["data-nc-folded","hidden","class"]}),a.addEventListener("scroll",()=>f(),{capture:!0,passive:!0}),typeof ResizeObserver=="function"){const S=new ResizeObserver(()=>f());S.observe(a),S.observe(t)}window.addEventListener("resize",()=>f()),document.fonts?.ready.then(()=>f());const g=()=>a.querySelector(".nc-section[data-nc-section='strips']");let v=null;r.addEventListener("pointerdown",S=>{S.pointerType==="mouse"||S.target?.closest?.(".tab-grip")||(v={pointerId:S.pointerId,x:S.clientX,moved:!1})}),r.addEventListener("pointermove",S=>{if(!v||S.pointerId!==v.pointerId)return;const E=S.clientX-v.x;if(!v.moved&&Math.abs(E)<Ap)return;v.moved=!0,v.x=S.clientX;const C=g();C&&(C.scrollLeft-=E)});const h=S=>{if(!v||S.pointerId!==v.pointerId)return;const E=v.moved;if(v=null,!E)return;const C=N=>{N.stopPropagation(),N.preventDefault()};t.addEventListener("click",C,{capture:!0,once:!0}),window.setTimeout(()=>t.removeEventListener("click",C,{capture:!0}),0)};r.addEventListener("pointerup",h),r.addEventListener("pointercancel",h),r.addEventListener("wheel",S=>{const E=g();!E||Math.abs(S.deltaX)<=Math.abs(S.deltaY)||(E.scrollLeft+=S.deltaX,S.preventDefault())},{passive:!1});let b=null;const $=()=>{for(const S of document.querySelectorAll("[data-tab-drop], .nc-strip[data-drop]"))S.removeAttribute("data-tab-drop"),S.removeAttribute("data-drop")},k=()=>[...a.querySelectorAll(ns)].map(S=>{const E=S.getBoundingClientRect();return{id:Ep(S)??"",left:E.left,width:E.width}}),M=()=>e.order().filter(S=>e.hasStrip(S)),x=()=>{b&&(b.tab.removeAttribute("data-dragging"),u(b.id)?.removeAttribute("data-dragging"),t.removeAttribute("data-tab-drag"),$(),b=null)},m=S=>{S.active=!0,S.tab.setAttribute("data-dragging","true"),u(S.id)?.setAttribute("data-dragging","true"),t.setAttribute("data-tab-drag",""),S.touch&&navigator.vibrate?.(10)};t.addEventListener("pointerdown",S=>{if(b||S.pointerType==="mouse"&&S.button!==0)return;const E=S.target?.closest?.(".tab-grip"),C=E?.closest(".tab"),N=Fn(C??null);if(!E||!C||!N||!e.hasStrip(N))return;b={id:N,tab:C,pointerId:S.pointerId,x0:S.clientX,y0:S.clientY,active:!1,move:null,touch:S.pointerType!=="mouse"},S.preventDefault()}),window.addEventListener("pointermove",S=>{const E=b;if(!E||S.pointerId!==E.pointerId)return;if(!E.active){if(Math.hypot(S.clientX-E.x0,S.clientY-E.y0)<Ap)return;m(E)}S.preventDefault();const C=_m(k(),S.clientX),N=C?el(M(),E.id,C):null;E.move=N,$(),C&&N&&(u(C.target)?.setAttribute("data-drop",C.side),d(C.target)?.setAttribute("data-tab-drop",C.side))});const w=S=>{const E=b;if(!E||S.pointerId!==E.pointerId)return;const C=E.active?E.move:null,N=E.active;if(x(),N){const F=K=>{K.stopPropagation(),K.preventDefault()};t.addEventListener("click",F,{capture:!0,once:!0}),window.setTimeout(()=>t.removeEventListener("click",F,{capture:!0}),0)}C&&e.onReorder(C.id,C.before)};window.addEventListener("pointerup",w),window.addEventListener("pointercancel",w),t.addEventListener("keydown",S=>{if(!S.altKey||S.key!=="ArrowLeft"&&S.key!=="ArrowRight")return;const E=Fn(S.target?.closest?.(".tab")??null);if(!E||!e.hasStrip(E))return;S.preventDefault(),S.stopImmediatePropagation();const C=M(),N=C.indexOf(E),F=N+(S.key==="ArrowLeft"?-1:1);N<0||F<0||F>=C.length||(e.onReorder(E,S.key==="ArrowLeft"?C[F]:C[F+1]??null),d(E)?.focus({preventScroll:!0}),requestAnimationFrame(()=>{const K=d(E);K&&document.activeElement!==K&&K.focus({preventScroll:!0})}))},{capture:!0});function A(S,E){const C=E.querySelector(".tab-name");if(!C||E.hasAttribute("data-renaming"))return;const N=e.nameOf(S),F=document.createElement("input");F.type="text",F.className="tab-name-input",F.value=N,F.maxLength=e.nameMax,F.spellcheck=!1,F.autocomplete="off",F.setAttribute("aria-label",`Rename ${N}`),F.setAttribute("data-nc-help",e.renameHelp),E.setAttribute("data-renaming",""),C.after(F),F.focus(),F.select();let K=!1;const D=_=>{if(K)return;K=!0;const q=F.value;F.remove(),E.removeAttribute("data-renaming"),_&&q!==N&&e.onRename(S,q),E.isConnected&&E.focus({preventScroll:!0})};F.addEventListener("keydown",_=>{_.stopPropagation(),_.key==="Enter"?(_.preventDefault(),D(!0)):_.key==="Escape"&&(_.preventDefault(),D(!1))});for(const _ of["click","pointerdown","dblclick"])F.addEventListener(_,q=>q.stopPropagation());F.addEventListener("blur",()=>D(!0))}const T=(S,E,C,N)=>{const F=u(S),K=F?.querySelector(".nc-strip-hd");if(!F||!K)return;K.dispatchEvent(new MouseEvent("contextmenu",{bubbles:!0,cancelable:!0,clientX:C,clientY:N}));const D=document.querySelector("[data-nc-strip-menu]");if(!D)return;const _=()=>document.dispatchEvent(new KeyboardEvent("keydown",{key:"Escape",bubbles:!0,cancelable:!0})),q=(oe,Ae,$e)=>{const X=document.createElement("button");X.type="button",X.className="nc-strip-menu-item",X.dataset.tabMenu=Ae;const Ee=document.createElement("span");return Ee.textContent=oe,X.append(Ee),X.addEventListener("click",()=>{_(),$e()}),X},G=F.dataset.ncFolded==="true";D.append(q(G?"Expand strip":"Minimize strip","fold",()=>{F.querySelector("[data-nc-strip-hide]")?.click(),f()}),q("Rename…","rename",()=>A(S,E)));const ce=D.getBoundingClientRect();ce.bottom>window.innerHeight-4&&(D.style.top=`${Math.max(4,window.innerHeight-ce.height-4)}px`)};t.addEventListener("contextmenu",S=>{const E=S.target?.closest?.(".tab"),C=Fn(E??null);!E||!C||!e.hasStrip(C)||(S.preventDefault(),T(C,E,S.clientX,S.clientY))});let O=0;t.addEventListener("pointerdown",S=>{if(S.pointerType==="mouse")return;const E=S.target;if(E?.closest?.(".tab-grip, .tab-remove"))return;const C=E?.closest?.(".tab"),N=Fn(C??null);if(!C||!N||!e.hasStrip(N))return;const F=S.clientX,K=S.clientY;window.clearTimeout(O),O=window.setTimeout(()=>T(N,C,F,K),Kf+200)});for(const S of["pointerup","pointercancel","pointermove"])t.addEventListener(S,E=>{S==="pointermove"&&E.pointerType==="mouse"||window.clearTimeout(O)});return t.addEventListener("dblclick",S=>{const E=S.target?.closest?.(".tab"),C=Fn(E??null);!E||!C||!e.hasStrip(C)||S.target.closest(".tab-grip, .tab-remove")||A(C,E)}),{sync:c,layout:f,visualOrder:()=>S2(e.order(),e.hasStrip)}}const rl=C0,Lt=L0,as={system:"System",light:"Light",dark:"Dark"};function M2(e){try{return yl(e?.getItem(rl))}catch{return"system"}}function T2(e,t){try{t==="system"?e?.removeItem(rl):e?.setItem(rl,t)}catch{}}const L2=e=>Lt[(Lt.indexOf(e)+1)%Lt.length]??"system";function C2(e){try{return e.contentDocument?.documentElement?e.contentDocument:null}catch{return null}}function og(e,t){const n=C2(e);n&&vl(t,n)}function I2(e,t){const n=document.createElement("div");n.className="theme",n.setAttribute("role","radiogroup"),n.setAttribute("aria-label","Theme"),n.dataset.theme="";let a=e;const r=Lt.map(i=>{const l=document.createElement("button");l.type="button",l.className="ghost theme-choice",l.setAttribute("role","radio"),l.dataset.themeChoice=i;const d=document.createElement("span");return d.className="theme-word",d.textContent=as[i],l.append(d),l.setAttribute("aria-label",`${as[i]} theme`),l.title=i==="system"?"Follow this computer's light or dark setting":`${as[i]} theme`,l.addEventListener("click",()=>{const u=n.closest(".nc-page-menu[data-nc-open]")!==null,c=i===a&&!u?L2(i):i;o(c),t(c),r[Lt.indexOf(c)]?.focus({preventScroll:!0})}),l});n.append(...r);function o(i){a=i;for(const l of r){const d=l.dataset.themeChoice===i;l.setAttribute("aria-checked",d?"true":"false"),l.tabIndex=d?0:-1}}return o(e),n.addEventListener("keydown",i=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(i.key))return;i.preventDefault();const l=i.key==="ArrowLeft"||i.key==="ArrowUp"?-1:1,d=(Lt.indexOf(a)+l+Lt.length)%Lt.length,u=Lt[d]??"system";o(u),t(u),r[d]?.focus()}),{el:n,get choice(){return a},set:o}}function N2(e,t){const n=e.addModule.bind(e),a=new Map;return Object.defineProperty(e,"addModule",{value:(o,i)=>{const l=new URL(String(o),t).href;let d=a.get(l);return d||(d=n(o,i),a.set(l,d),d.catch(()=>{a.get(l)===d&&a.delete(l)})),d},configurable:!0}),e}const ya=qE(Ce(),oc(),location.search);{const e=BE(location.href);if(e)try{history.replaceState(history.state,"",e)}catch{}}const ig=rc(Ce());let Rt=!1;const re=new AudioContext({latencyHint:"interactive"});N2(re.audioWorklet,location.href);const sc=KA(Ce()),F2=new URLSearchParams(location.search).has("plugins"),P2=F2,Ra=PS({ctx:re,moduleUrl:Ea,base:location.href,remote:P2,store:R$(),frozen:sc});function Mp(e,t){Ra?.restore(e.getChain().flatMap(r=>r.plugin?[r.plugin]:[])),lc.add(e);let n=e.getChain().length;const a=new Set;return e.onChange(r=>{if(r.key==="error"||r.key==="plugin"){zt?.render();for(const i of UA(a,e.getChain()))Ct({message:W.stuck(i.plugin?.name??i.name,t()),duration:12e3,anchor:document.querySelector("[data-nc-area='fx']")}).el.dataset.pluginStuck=i.plugin?.id??i.id}const o=e.getChain().length;o!==n&&(n=o,queueMicrotask(()=>zt?.render()))}),e}const sg=Dx((()=>{try{return globalThis.localStorage??null}catch{return null}})());function lg(e){return ue.list().find(t=>t.id===e)?.name??e}const lc=new Set,Xe=pS(),Zn={},D2=Um,oa=new Map,ol=new Set;function il(e){for(const t of ol)try{t(e)}catch{}}function R2(e){const t=oa.get(e);if(!t)return null;const n=U.bpm();return t.getChain().map(a=>{const r=fe(a.type),o=(r?.dials??[]).map(i=>{const l=t.getParam(a.id,i.key),d=typeof l=="number"?l:l===!0?1:l===!1?0:i.default;return{key:i.key,label:i.label,min:i.min,max:i.max,step:i.step,value:d,text:zo(i,d,n),...i.options?{options:i.options.map(u=>({value:u.value,label:u.label}))}:{},...i.more?{more:!0}:{},...i.curve==="log"||i.unit==="Hz"?{log:!0}:{}}});return{ref:a.id,type:a.type,label:r?.label??a.name,bypass:a.bypass,dials:o}})}const ue=new EA(re,{restore:e=>Xe.channels[e],fx:e=>{const t=vi(re,{moduleUrl:Ea,bpm:120,state:cm(e,Xe)});return Zn[e]=t,t},masterFx:()=>{const e=vi(re,{moduleUrl:Ea,bpm:120,slots:Vs,state:Fx(Xe,Vs)});return e.onChange(Qa),Mp(e,()=>"Master")},channelFx:e=>{Do.delete(e);const t=vi(re,{moduleUrl:Ea,bpm:U.bpm(),slots:D2,state:Xe.channelFx[e]??{v:2,chain:[]}}),n=gf(t,U.clock,{mapper:wt}),a=t.dispose.bind(t);return t.dispose=()=>{n(),a()},t.onChange(Qa),t.onChange(()=>il(e)),oa.set(e,t),queueMicrotask(()=>il(e)),t.dispose=(r=>()=>{lc.delete(t),r()})(t.dispose),Mp(t,()=>lg(e))}});ue.setMaster(Xe.master);ue.setReturn("a",Xe.returns.a);ue.setReturn("b",Xe.returns.b);let cg=()=>!1;const wt=new Lb(re,{hold:()=>cg()});wt.start();const dg=nE();let ug=()=>{};const pg=c$(re.sampleRate),Zo=zx(re,{nodeFor:e=>ue.tapNode(e),latencyFor:e=>ue.tapLatency(e,pg.get()),sources:()=>[{id:"master",name:"Master"},...ue.list().map(e=>({id:e.id,name:e.name}))],ready:new Promise(e=>{ug=e})}),Ne=_A(),It=dk(()=>{try{return globalThis.sessionStorage??null}catch{return null}}),rn=e=>Y.some(t=>t.id===e),cc=e=>Y.find(t=>t.id===e)?.name??e,fg=e=>{const t=Y.find(a=>a.id===e),n=ke.find(a=>a.id===t?.type)?.brand;return t&&n?t.n===1?n:`${n} ${t.n}`:void 0},ar=e=>{vt(e),document.getElementById(`tab-${e}`)?.scrollIntoView({block:"nearest"}),Ve.get(e)?.contentWindow?.focus()},hg=o2({live:rn,nameOf:cc,brandOf:fg,reveal:ar});let Oa=!1,va=null;const rs=2e4,tt=XE({fetch:(e,t)=>fetch(e,t),studio:`studio-${Math.random().toString(36).slice(2,10)}`,label:()=>Qt.value.trim()||"Studio",live:rn,nameOf:cc,brandOf:fg,shown:()=>Ge,reveal:ar,outDb:e=>ue.channelOutDb(e),onStatus:e=>{if(Oo(e),bM(e),e==="on"){const t=Eo(he());t.on&&!t.ok&&Mo(he(),{...t,ok:!0})}}});let mg=!1;const dc=Sk(),uc=xk({now:()=>re.currentTime,labelOf:e=>{const t=Y.find(a=>a.id===e),n=ke.find(a=>a.id===t?.type)?.brand??t?.name??e;return t&&t.n>1?`${n} ${t.n}`:n},clearOf:()=>[kc,Je,Ac]}),Tp=k2(),ei={...Tp,press(e,t){return t?.code==="Space"&&hc()===!1?!1:Tp.press(e,t)}},To=a$(window,{shown:()=>Ge,frameDoc:e=>{try{return Ve.get(e)?.contentDocument??null}catch{return null}}}),On=new Map,rr=tS({front:()=>Ge,deliver(e,t){const n=On.get(e),a=n?.[n.length-1];a&&((t.kind==="note"||t.kind==="pad")&&t.on&&re.state!=="running"&&Bt().catch(()=>{}),a(t))}}),tn=iS({router:rr,store:he,label:e=>{const t=Y.find(a=>a.id===e);if(!t)return null;const n=ke.find(a=>a.id===t.type)?.brand;return n?`${t.name} · ${n}`:t.name}});tn.el.addEventListener("click",e=>{e.target?.closest?.('[data-midi-id="connect"]')&&Bt().catch(()=>{})});const ti=QA({blocked:()=>!uc.el.hidden,clearOf:()=>[kc,Je,Ac]}),pc=U$({ctx:re,transport:()=>U.clock.transport,toContextTime:e=>wt.toContextTime(e),now:Fe,ticker:e=>Kp(e,{intervalMs:20})}),nt=MA({nowBeat:()=>{const e=U.clock.transport;return e.running?e.beatAt(Fe()):null},startAudio:()=>re.state==="running"?void 0:Bt(),onDeliver:(e,t)=>{q2(e,t),Ot.delivered(e,t),fc.delivered(e,t)}}),fc=S0({nowBeat:()=>{const e=U.clock.transport;return e.running?e.beatAt(Fe()):null},report:(e,t)=>nt.relayPlayed(e,t),beatsPerSec:()=>U.bpm()/60});setInterval(()=>fc.tick(),25);const Ot=Lx({now:Fe,beatNow:()=>{const e=U.clock.transport;return e.running?e.beatAt(Fe()):null},playing:()=>Ne.playing()});nt.host("studio").onPlayed((e,t)=>Ot.played(e,t));Ne.onAll(()=>Ot.allIn());setInterval(()=>{Ot.listening&&Ot.poll()},50);const sl=new Set,ni=()=>{for(const e of[...sl])try{e()}catch{}};nt.onChange(()=>{ni(),B2()});const ia=y2({name:e=>Y.find(t=>t.id===e)?.name??e});ia.onChange(()=>{j2(),V2()});window.ncStudio=mk(re,ue,{notes:nt,record:fc,sounds:Ot,situation:ia,clock:()=>U.clock,targets:{list:()=>Y.filter(e=>ke.find(t=>t.id===e.type)?.noteTarget!==!1).map(e=>({instance:e.id,name:e.name,type:e.type,n:e.n,takesNotes:nt.listening(e.id),takesPitch:nt.takesPitch(e.id),...nt.layerOnly(e.id)?{layerOnly:!0}:{}})),listen(e){return sl.add(e),()=>sl.delete(e)}},show:e=>{rn(e)&&ar(e)},add:e=>si(e,{show:!1}),inserts:{get:R2,set(e,t,n,a){const r=oa.get(e);if(!r||!r.getChain().some(u=>u.id===t))return null;const o=r.getChain().find(u=>u.id===t)?.type,i=fe(o)?.dials.find(u=>u.key===n);if(!i)return null;const l=r.setParam(t,n,a),d=typeof l=="number"?l:a;return{value:d,text:zo(i,d,U.bpm())}},listen(e){return ol.add(e),()=>ol.delete(e)}},lfos:sg,nameOf:e=>Y.find(t=>t.id===e)?.name??lg(e),sends:{get(e){const t=ue.list().find(n=>n.id===e);return t?{a:t.strip.sendA/Ue,b:t.strip.sendB/Ue}:null},set(e,t){ue.list().some(n=>n.id===e)&&ue.set(e,{...t.a!==void 0?{sendA:t.a*Ue}:{},...t.b!==void 0?{sendB:t.b*Ue}:{}})}},countIn:uc.api,keys:ei,playKeys:{declare:(e,t)=>To.route.declare(e,t),onTyping:e=>To.onTyping(e)},midi:{declare(e,t,n){const a=On.get(e)??[];a.push(t),On.set(e,a);const r=rr.declare(e,n);return tn.refresh(),()=>{r();const o=On.get(e),i=o?.indexOf(t)??-1;o&&i>=0&&o.splice(i,1),o&&!o.length&&On.delete(e),tn.refresh()}}},metronome:pc,readout:ti.api,studioTransport:{play:()=>eM(),playOnly:e=>{Bt(),!U.running()&&(Ne.claim(e),U.play(),we())},stop:()=>{U.running()&&U.stop(),we()},running:()=>U.running(),bpm:()=>U.bpm(),take:(e,t)=>{je?.off();const n=t.onChange(()=>we()),a={id:e,t,off:n};return je=a,we(),()=>{je===a&&(n(),je=null,we())}}},chip:(e,t)=>gc(e,t),holdFirstPlay:e=>{const t=dc.hold(),n=Ie.hold(e);return()=>{t(),n()}},attached:e=>Ie.attached(e),presets:It,share:hg,picker:tt,legacyCopy:()=>!RE(he()),generation:()=>ig,grab:Zo,play:Ne,mapper:Bx(wt),resolve:(e,t)=>J2(e,t),syncScope:dg,fxWorklet:new URL(Ea,location.href).href});const U=rE(()=>re.state,tE(dg),()=>mg&&re.state==="running"&&wt.ready&&dc.count===0&&Ie.settled()?null:Z2());cg=()=>U.clock.transport.isPlayingAt(Fe());function he(){try{return globalThis.localStorage??null}catch{return null}}U.setTempo(bE(he()));const ze=new Xx(re,()=>ue.tapNode("master"));let yn=null,gg=!0;const We=new Zx(re,()=>ue.tapNode("master"),Jx(he()));let bg=null;function R(e,t={},...n){const a=document.createElement(e);for(const[r,o]of Object.entries(t))o===void 0||o===!1||a.setAttribute(r,o===!0?"":String(o));return a.append(...n),a}const ft=R("button",{type:"button",class:"btn play","aria-pressed":"false"},"Play"),yg="netcomposer.studio.playmode.v1";let Xt=(()=>{try{return localStorage.getItem(yg)==="studio"?"studio":"lupa"}catch{return"lupa"}})(),ll=Xt;const kn=R("select",{class:"nc-dd play-mode",hidden:!0,"aria-label":"What Play plays","data-nc-help":Z["transport:play-tag"]},R("option",{value:"lupa"},"LUPA"),R("option",{value:"studio"},"STUDIO"));kn.value=Xt;kn.addEventListener("change",()=>{Xt=kn.value==="studio"?"studio":"lupa";try{localStorage.setItem(yg,Xt)}catch{}we()});function hc(){return je?ll==="lupa":null}let je=null;const ea=R("input",{type:"number",class:"bpm",min:Pt[0],max:Pt[1],step:.1,value:120,"aria-label":"Tempo in BPM"}),nn=R("input",{type:"number",class:"bpm swing",min:50,max:75,step:1,value:50,"aria-label":"Swing in percent","data-nc-help":Z["transport:swing"]}),Lo=R("output",{class:"position","aria-label":"Bar and beat"},"—"),Jt=R("button",{type:"button",class:"btn rec","aria-pressed":"false","data-state":"idle","data-nc-help":Z["transport:rec"]},"Rec"),$n=R("button",{type:"button",class:"btn keep","aria-haspopup":"menu","aria-expanded":"false","aria-controls":"keep-menu","aria-keyshortcuts":"K","data-nc-help":Z["transport:keep"]},"Keep"),vg=R("div",{class:"keep-held","data-nc-help":Z["keep:held"]}),mc=[...Vx.map(e=>({choice:()=>({last:e}),label:`Keep last ${e/60} min`,key:String(e)})),{choice:e=>({since:e}),label:"Keep since Play",key:"since"}],or=mc.map(e=>R("button",{type:"button",role:"menuitem",class:"keep-item","data-keep":e.key},e.label)),Ya=xl({checked:We.keeping,labelledBy:"keep-switch-label",onChange:e=>{Qx(he(),e),We.setKeeping(e),Pe(e?"Keeping: on":"Keeping: off (nothing held)")}}),yt=R("div",{class:"keep-menu",id:"keep-menu",role:"menu","aria-label":"Keep",hidden:!0},vg,...or,R("div",{class:"keep-switch","data-nc-help":Z["keep:switch"]},R("span",{id:"keep-switch-label"},"Keeping"),Ya.el)),wg=R("div",{class:"keep-wrap"},$n,yt),xa=R("a",{class:"take",hidden:!0}),Xa=new Map;function O2(e){const t=document.getElementById(`tab-${e}`);if(!t)return;const n=Xa.get(e);t.toggleAttribute("data-recording",n?.recording===!0),t.toggleAttribute("data-armed",n?.armed===!0&&n?.recording!==!0);const a=t.querySelector(".tab-status");a&&(a.textContent=n?.text??"",a.hidden=!n?.text)}function cl(e,t,n=!1,a=!1){const r=t.replace(/\s+/g," ").trim().slice(0,48);r?Xa.set(e,{text:r,recording:n,...a?{armed:a}:{}}):Xa.delete(e),O2(e)}const z2={notes:new Set,situation:new Set};function kg(e,t){const n=z2[e];for(const a of n)t.has(a)||cl(a,"");n.clear();for(const[a,r]of t)n.add(a),cl(a,r)}function B2(){const e=new Map;for(const t of nt.statuses()){if(!rn(t.source))continue;const{now:n,next:a}=t.status;e.set(t.source,`${n}${a&&a!==n?` → ${a}`:""}`)}kg("notes",e)}const Co=Gm(),Vn=new Map;let Lp=0;const Cp=.25,_2=e=>e.split("#")[0]==="calliope",Ip=e=>e.split("#")[0]==="looper",Io=Gm(),za=new Set;function q2(e,t){if(t.kind==="played"||t.kind==="routes"||!(_2(t.source)||Ip(t.source)))return;const n=Ip(t.source)?Io:Co,a=U.clock.transport,r=Fe();if(t.kind==="notes")n.notes(t.source,e,t.events.map(o=>({start:a.timeAt(o.startBeat),end:a.timeAt(o.startBeat+o.lengthBeats)})));else if(t.kind==="audition")n.notes(t.source,e,[{start:r,end:r+t.holdSec}]);else if(t.kind==="off")n.cut(t.source,e,t.atBeat!==void 0&&a.running?Math.max(r,a.timeAt(t.atBeat)):r);else return;xg()}function xg(){window.clearTimeout(Lp);const e=Fe(),t=VA(U.bpm()),n=Co.lit(e,t),a=l=>nt.sources().find(d=>d.id===l)?.name||cc(l),r=new Set;for(const[l]of Io.lit(e,Cp))r.add(l);for(const l of new Set([...za,...r])){const d=document.getElementById(`tab-${l}`);r.has(l)?d?.setAttribute("data-lupa",""):d?.removeAttribute("data-lupa")}za.clear();for(const l of r)za.add(l);for(const[l,d]of n){let u=Vn.get(l);u||(u=R("span",{class:"calliope-dot","aria-hidden":"true"}),Vn.set(l,u)),u.setAttribute("data-nc-help",Z["strip:played-by"].replace("{who}",jA(d.map(a)))),u.setAttribute("data-on",""),$g(l)}for(const[l,d]of Vn)n.has(l)||d.removeAttribute("data-on");const o=[Co.next(e,t),Io.next(e,Cp)].filter(l=>l!==null),i=o.length?Math.min(...o):null;(i!==null||n.size||r.size)&&(Lp=window.setTimeout(xg,Math.min(250,Math.max(16,i===null?250:(i-e)*1e3+5))))}function $g(e){const t=Vn.get(e),n=document.getElementById(`tab-${e}`);t&&n?.classList.contains("tab-channel")&&t.parentElement!==n&&n.append(t)}function gc(e,t){const n=typeof t?.text=="string"?t.text:"";cl(e,n,t?.recording===!0,t?.armed===!0)}const et=R("button",{type:"button",class:"situation-chip aria-line",hidden:!0});et.addEventListener("click",()=>{const e=et.dataset.source;e&&rn(e)&&ar(e)});function Np(e){return e.hold?"held":e.recorded&&e.state!=="live"?"recording · offline":e.state==="live"&&e.behindSec!==null?`${Math.round(e.behindSec)} s behind`:e.state}function j2(){const e=ia.statuses().filter(d=>rn(d.source)&&d.status.state!=="off");kg("situation",new Map(e.map(d=>[d.source,Np(d.status)])));const t=e[0];if(et.hidden=!t,!t)return;const n=t.status;et.dataset.source=t.source,et.dataset.state=n.state;const a=n.station?`${n.station.net}.${n.station.sta}`:"",r=Np(n),o=a&&!(n.recorded&&n.state!=="live")?`${a} · ${r}`:r,i=Y.find(d=>d.id===t.source),l=ke.find(d=>d.id===i?.type)?.brand??t.name;et.replaceChildren(R("span",{class:"aria-line-dot","aria-hidden":"true"}),R("span",{class:"aria-line-name"},l),R("span",{class:"aria-line-words"},o)),et.setAttribute("aria-label",`${t.name}: ${o}. Show it.`)}const Ba=R("button",{type:"button",class:"situation-chip aria-line motion-chip",hidden:!0}),No=R("button",{type:"button",class:"motion-dot",hidden:!0},R("span",{class:"motion-dot-mark","aria-hidden":"true"}));for(const e of[Ba,No])e.addEventListener("click",()=>{const t=e.dataset.source;t&&rn(t)&&ar(t)});function V2(){const e=ia.statuses().find(a=>rn(a.source)&&(a.status.motion==="live"||a.status.motion==="paused"));if(Ba.hidden=No.hidden=!e,!e)return;const t=e.status.motion,n=Z[`motion:${t}`].replace("ARIA 1",e.name);for(const a of[Ba,No])a.dataset.source=e.source,a.dataset.state=t,a.setAttribute("data-nc-help",n),a.setAttribute("aria-label",`My phone: motion ${t}. Show ${e.name}.`);Ba.replaceChildren(R("span",{class:"aria-line-dot","aria-hidden":"true"}),R("span",{class:"aria-line-name"},"PHONE"),R("span",{class:"aria-line-words"},`· ${t}`))}const Ze=R("span",{class:"status",role:"status"}),Qt=R("input",{type:"text",class:"scene-name",maxlength:60,value:vE(he()),"aria-label":"Scene name",title:"Scene name (used when you Save)"}),bc=(e,t,n,a)=>R("button",{type:"button",class:"ghost scene-item",role:"menuitem","data-scene":e,title:t},R("span",{class:"scene-item-label"},n),...a?[R("kbd",{class:"scene-item-key","aria-hidden":"true"},a)]:[]),yc=bc("save","Save this Scene as a file","Save",QE());yc.setAttribute("aria-keyshortcuts",tg()?"Meta+S":"Control+S");const Sg=bc("load","Load a Scene file","Load…"),Ag=bc("new","Start a new Scene","New scene"),_a=R("input",{type:"file",accept:".json,application/json",hidden:!0}),ht=R("button",{type:"button",class:"ghost picker-link","data-picker":"off","aria-pressed":"false"},R("span",{class:"picker-dot","aria-hidden":"true"}),R("span",{class:"picker-label"},"Picker")),vc=I2(M2(he()),e=>{T2(he(),e),vl(e);for(const t of Ve.values())og(t,e)});vl(vc.choice);const wc=q$(z$(he()),e=>{B$(he(),e),wl(e);for(const t of Ve.values())vm(t,e)},{theme:vc.el});wl(wc.look);const kc=R("h1",{class:"brand","aria-label":"TRIKI Studio"},R("span",{"aria-hidden":"true"},R("span",{class:"brand-name"},"TRIKI"),R("span",{class:"brand-sep"}," / "),"Studio")),dl=R("span",{class:"beat-light","aria-hidden":"true"}),gn=R("span",{class:"status-long"}),Pn=R("span",{class:"status-short"});Ze.append(gn,Pn);const Je=R("header",{class:"top"},R("div",{class:"transport"},ft,kn,R("label",{class:"tempo"},ea,R("span",{class:"tempo-unit"},"BPM")),R("label",{class:"tempo"},nn,R("span",{class:"tempo-unit"},"% Swing")),dl,Lo),R("div",{class:"record"},Jt,wg,xa),R("div",{class:"situation-chips"},et,Ba),No,Ze),Fp=window.matchMedia("(min-width: 1200px)");let Pp="";function xc(e=!1){const t=Ze.hasAttribute("data-quiet"),n=`${t}|${Fp.matches}|${gn.textContent}|${et.textContent}|${et.hidden}`;if(!e&&n===Pp||(Pp=n,Ze.removeAttribute("data-below"),t||!Fp.matches))return;const a=r=>!!r&&r.scrollWidth>r.clientWidth+1;(a(Ze)||a(et.querySelector(".aria-line-words")))&&Ze.setAttribute("data-below","")}new ResizeObserver(()=>xc(!0)).observe(Je);new MutationObserver(()=>xc()).observe(et,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["hidden"]});const Eg=L$();C$(Je.querySelector(".record"),Eg);const Mg=R("button",{type:"button",class:"ghost scene-item scene-item-reset",role:"menuitem","data-reset":"scene"},R("span",{class:"scene-item-label"},"Reset Studio…")),$c=e2([yc,Sg,Ag,R("div",{class:"scene-menu-sep",role:"separator"}),Mg]);Mg.addEventListener("click",()=>void Gg($c.button));const H2=R("div",{class:"scene-pick"},Qt,$c.el),ai=R("div",{class:"scene-actions"},H2,tn.el,ht,wc.el),Sc=R("button",{type:"button",class:"ghost menu-reset","data-reset":"menu"},"Reset Studio…");Sc.addEventListener("click",()=>void Gg(Fo.button));const U2=R("div",{class:"menu-credit"},"TRIKI · a NetComposer project");ai.append(Sc,U2);const Fo=I1({panel:ai}),Tg=R("span",{class:"offline-line foot-offline",role:"status",hidden:!0}),Lg=R("div",{class:"offline-line menu-offline",role:"status",hidden:!0});ai.insertBefore(Lg,Sc);function G2(e){document.documentElement.dataset.studioOffline=e;for(const t of[Tg,Lg]){if(t.hidden=e==="none",e==="none"){t.replaceChildren(),t.removeAttribute("data-nc-help");continue}if(t.dataset.state=e,t.setAttribute("data-nc-help",Z[`offline:${e}`]),t.replaceChildren(R("span",{},NA[e])),e==="update"){const n=R("button",{type:"button",class:"offline-reload"},"Reload");n.addEventListener("click",()=>void BA()),t.append(R("span",{class:"offline-sep","aria-hidden":"true"}," · "),n)}}}const K2=R("span",{class:"foot-credit"},"TRIKI · a NetComposer project"),W2=R("footer",{class:"studio-foot"},Tg,K2),ri=jx(document,function*(){for(const e of Ve.values())try{e.contentDocument?.documentElement&&(yield e.contentDocument)}catch{}}),Ac=R("div",{class:"scene",role:"group","aria-label":"Scene"},ai,_a,Fo.button,ri.button);ze.supported||(Jt.disabled=!0,Jt.title="This browser can't record audio",$n.disabled=!0);const ir=R("div",{class:"tabs",role:"tablist","aria-label":"Instruments"}),oi=R("div",{class:"stage"}),Ec=R("label",{class:"tab tab-add",title:"Add an instrument"},R("span",{"aria-hidden":"true"},"+")),Hn=R("select",{class:"tab-add-select","aria-label":"Add an instrument"});Hn.append(R("option",{value:""},"Add an instrument"),...uo.map(e=>{const t=R("option",{value:e.id},e.available===!1?`${e.name} (soon)`:e.name);return t.disabled=e.available===!1,t}));Hn.addEventListener("change",()=>{const e=Hn.value;Hn.value="",e&&si(e)});Ec.append(Hn);ir.append(Ec);let sa=null;M1();ri.attach(document);const Ja=R("div",{class:"spine","aria-hidden":"true"}),Ve=new Map;let Y=K1(G1(ke),ke),Ge=Y[0]?.id??"";const Cg=new URLSearchParams(location.search).has("measure"),Dp=new Map,Mc=X1((e,t)=>fetch(e,t));for(const e of Y)Mc(e.src);const Y2=2e4,Ie=nk(Y.map(e=>{const t=ke.find(a=>a.id===e.type),n=t?.brand??e.name;return{id:e.id,brand:e.n>1?`${n} ${e.n}`:n,name:t?.name??e.name}})),Ig=new Set,qa=new Map;for(const e of Y){let t=()=>{};const n=new Promise(a=>{t=a});qa.set(e.id,{go:t,turn:n})}function Ng(e){const t=R("button",{type:"button",role:"tab",id:`tab-${e.id}`,"aria-controls":`panel-${e.id}`,class:"tab"},e.name);qg(t,e),t.addEventListener("click",()=>vt(e.id)),ir.append(t),sa?.sync();const n=Dp.get(e.type)??Promise.resolve(),a=Mc(e.src),r=Promise.all([n,a,qa.get(e.id)?.turn]).then(([,o])=>new Promise(i=>{if(!Y.some(u=>u.id===e.id))return i();const l=R("iframe",{id:`panel-${e.id}`,role:"tabpanel","aria-labelledby":`tab-${e.id}`,title:e.name,src:_h(e,Cg,o),allow:"autoplay; clipboard-read; clipboard-write; microphone; display-capture; accelerometer; gyroscope; magnetometer; screen-wake-lock; geolocation"});Ve.set(e.id,l),Ie.requested(e.id),window.setTimeout(()=>Ie.fail(e.id),Q1),l.addEventListener("load",()=>{Ig.add(e.id),Ie.loaded(e.id),ci()},{once:!0});const d=window.setTimeout(i,Y2);l.addEventListener("load",()=>X2(l)),l.addEventListener("load",()=>{window.clearTimeout(d),i()},{once:!0}),oi.append(l),vt(Ge)}));return Dp.set(e.type,r),r}const Fg=window.matchMedia(Ef);function Pg(e){try{e.contentDocument?.documentElement.toggleAttribute("data-nc-landscape",Fg.matches)}catch{}}Fg.addEventListener("change",()=>{for(const e of Ve.values())Pg(e)});function X2(e){let t=null;try{t=e.contentDocument}catch{return}if(!t?.documentElement)return;t.documentElement.dataset.ncHosted="",t.defaultView&&ZE(t.defaultView,Hg),vm(e,wc.look),og(e,vc.choice),Pg(e),ri.attach(t);const n=e.id.replace(/^panel-/,""),a=()=>{const o=t?.querySelector(".nc-page"),i=o?o.getBoundingClientRect().height:t?.documentElement.scrollHeight??0;i>0&&(e.style.height=`${Math.ceil(i)}px`);const l=t?.querySelector(".nc-page-hd, .nc-title-band");l&&(Rg.set(n,Math.round(l.getBoundingClientRect().bottom)),n===Ge&&Og())};a();const r=t.querySelector(".nc-page")??t.body;r&&new ResizeObserver(()=>{a(),ii()}).observe(r),Tc.add(e),Dg(e)}const Tc=new Set;function Dg(e){let t;try{t=e.contentDocument?.documentElement}catch{return}if(!t||!e.isConnected){Tc.delete(e);return}const n=e.getBoundingClientRect();if(n.height<=0)return;const a=getComputedStyle(Je).position==="sticky"?Je.getBoundingClientRect().bottom:0,r=Math.min(n.height,Math.max(0,a-n.top)),o=Math.max(r,Math.min(n.height,window.innerHeight-n.top));t.style.setProperty("--nc-host-top",`${Math.round(r)}px`),t.style.setProperty("--nc-host-height",`${Math.round(o-r)}px`),t.style.setProperty("--nc-host-bottom",`${Math.round(n.height-o)}px`)}let os=!1;function ii(){os||(os=!0,requestAnimationFrame(()=>{os=!1;for(const e of Tc)Dg(e)}))}window.addEventListener("scroll",ii,{passive:!0});window.addEventListener("resize",ii);const Rg=new Map;function Og(){const e=Rg.get(Ge);e===void 0?Ja.style.removeProperty("--spine-top"):Ja.style.setProperty("--spine-top",`${e}px`)}function zg(e){if(!e){Ja.replaceChildren();return}const t=v2(e),n=R("span",{class:"spine-brand"},t.brand);t.identity&&(n.style.color=`var(--nc-ui-${t.identity})`),Ja.replaceChildren(R("span",{class:"spine-text"},n,R("span",{class:"spine-rest"},t.rest)))}function vt(e){Ge=e,rr.shown(e),tn.refresh(),ci(),tt.seen(e),zg(Y.find(t=>t.id===e)),Og(),ii();for(const t of Y){const n=t.id===e;Ve.get(t.id)?.classList.toggle("shown",n);const a=document.getElementById(`tab-${t.id}`);a?.setAttribute("aria-selected",String(n)),a?.setAttribute("tabindex",n?"0":"-1")}}const J2=J1(()=>Y.map(e=>({instance:e,window:()=>Ve.get(e.id)?.contentWindow,readyState:()=>{try{return Ve.get(e.id)?.contentDocument?.readyState}catch{return}}})),ke);function si(e,t={}){Yg();const n=ke.find(i=>i.id===e);if(!n)return null;const a=n.single?Y.find(i=>i.type===n.id):void 0;if(a)return t.show!==!1&&vt(a.id),a.id;const r=V1(Y,n),o=Y.map(i=>i.type).lastIndexOf(r.type);return Y=o<0?[...Y,r]:[...Y.slice(0,o+1),r,...Y.slice(o+1)],Rt||aa(Y),Ng(r),ni(),sa?.sync(),t.show!==!1&&vt(r.id),zt?.render(),r.id}function Bg(e,t){const n=Y.find(l=>l.id===e);if(!n)return;const a=Y.filter(l=>l.id!==e),r=l=>ke.find(d=>d.id===l.type)?.sound===!1,o=a.reduce((l,d,u)=>r(d)?l:u,-1),i=t===null?r(n)?a.length:o+1:a.findIndex(l=>l.id===t);Y=[...a.slice(0,i<0?a.length:i),n,...a.slice(i<0?a.length:i)],Rt||aa(Y),zt?.render(),sa?.sync()}function _g(e,t){Y=j1(Y,e,t,ke),Rt||aa(Y);const n=Y.find(r=>r.id===e);if(!n)return;const a=document.getElementById(`tab-${e}`);a&&qg(a,n),Ve.get(e)?.setAttribute("title",n.name),ni(),Ge===e&&zg(n),ue.rename(e,n.name)}async function ul(e,t){const n=Y.find(d=>d.id===e),a=n?.name??e,r=ke.find(d=>d.id===n?.type)?.sound===!1;if(!await gt({title:`Remove ${a}?`,body:r?"Its tab goes, and what it plays stops. Its settings stay in this browser.":`Its channel, strip and mix settings go. ${a}'s own saved patterns stay in the instrument.`,confirmLabel:"Remove",danger:!0,returnFocus:t}))return;Yg(),Y=Y.filter(d=>d.id!==e),Rt||aa(Y),hg.forget(e),tt.forget(e),nt.drop(e),Co.drop(e),Io.drop(e),za.delete(e),Vn.get(e)?.remove(),Vn.delete(e),ia.drop(e),ei.drop(e),To.route.drop(e),rr.drop(e),On.delete(e),tn.refresh(),pc.want(e,!1),ti.api.set(e,null),gc(e,null);const i=Ne.playing().includes(e);Ne.drop(e),je?.id===e&&(je.off(),je=null),i&&Ne.out(e);const l=Ve.get(e);Ve.delete(e),Ie.remove(e),l?.setAttribute("src","about:blank"),l?.remove(),document.getElementById(`tab-${e}`)?.remove(),sa?.sync(),ue.detach(e),Q2(e),qS(Ce(),e),Ge===e&&vt(Y[0]?.id??""),ni()}function qg(e,t){const n=ke.find(d=>d.id===t.type);if(n?.sound!==!1){const d=R("span",{class:"tab-grip","aria-hidden":"true",title:"Drag to move this channel"}),u=R("span",{class:"tab-name"},t.name),c=R("span",{class:"tab-short","aria-hidden":"true"},A2(t.name)),p=R("span",{class:"tab-brand","aria-hidden":"true"},n?.brand??""),f=R("span",{class:"tab-remove",role:"button",tabindex:"0","aria-label":`Remove ${t.name}`,title:`Remove ${t.name}`});f.textContent="×";const y=g=>{g.stopPropagation(),ul(t.id,e)};f.addEventListener("click",y),f.addEventListener("keydown",g=>{(g.key==="Enter"||g.key===" ")&&y(g)}),e.classList.add("tab-channel"),n?.identity&&e.style.setProperty("--tab-identity",`var(--nc-ui-${n.identity})`),e.title=t.name,e.setAttribute("data-nc-help",Z["strip:name"]),e.setAttribute("aria-keyshortcuts","Alt+ArrowLeft Alt+ArrowRight"),e.replaceChildren(d,R("span",{class:"tab-label"},u,c,p),f),$g(t.id),za.has(t.id)&&e.setAttribute("data-lupa","");return}const a=R("span",{class:"tab-dot","aria-hidden":"true"});n.identity&&(a.style.background=`var(--nc-ui-${n.identity})`);const r=R("span",{class:"tab-remove",role:"button",tabindex:"0","aria-label":`Remove ${t.name}`,title:`Remove ${t.name}`});r.textContent="×";const o=d=>{d.stopPropagation(),ul(t.id,e)};r.addEventListener("click",o),r.addEventListener("keydown",d=>{(d.key==="Enter"||d.key===" ")&&o(d)});const i=Xa.get(t.id),l=R("span",{class:"tab-status"},i?.text??"");l.hidden=!i?.text,e.toggleAttribute("data-recording",i?.recording===!0),e.toggleAttribute("data-armed",i?.armed===!0&&i?.recording!==!0),e.replaceChildren(a,R("span",{class:"tab-words"},R("span",{class:"tab-word"},t.name),l),r)}const Po=R("div",{class:"mix"});Po.addEventListener("click",e=>{const n=e.target?.closest?.(".nc-strip[data-nc-id]")?.dataset.ncId?.replace(/^strip-/,"");n&&n!==Ge&&Y.some(a=>a.id===n)&&vt(n)});sa=E2({tabs:ir,addTab:Ec,mixHost:Po,order:()=>Y.map(e=>e.id),hasStrip:e=>{const t=Y.find(n=>n.id===e);return ke.find(n=>n.id===t?.type)?.sound!==!1},onReorder:(e,t)=>Bg(e,t),onRename:(e,t)=>_g(e,t),nameOf:e=>Y.find(t=>t.id===e)?.name??"",renameHelp:Z["strip:rename"],nameMax:_l});let zt=null,ta=0;const Do=new Set;function Q2(e){Do.add(e),delete Xe.channels[e],delete Xe.channelFx[e],oa.delete(e),il(e),sg.drop(e),Qa()}let sr=!1;function Qa(){window.clearTimeout(ta),!sr&&(ta=window.setTimeout(()=>{Lm(jg())},300))}function jg(){const e={...Xe.channels};for(const r of ue.list())e[r.id]=r.strip;for(const r of Do)delete e[r];const t={};for(const r of["a","b"]){const o=Zn[r];o&&(t[r]=o.getState())}const n=ue.masterFx?.getState()??null,a={...Xe.channelFx};for(const[r,o]of oa)a[r]=o.getState();for(const r of Do)delete a[r];return{v:1,channels:e,master:ue.masterPositionValue,returns:{a:{on:ue.returns.a.on,level:ue.returns.a.level},b:{on:ue.returns.b.on,level:ue.returns.b.level}},insert:{on:n?Px(n):Xe.insert.on},fx:t,channelFx:a,masterFx:n??Xe.masterFx}}ue.onChange(()=>{zt?.render(),Qa(),tt.changed()});for(const e of Object.values(Zn))e?.onChange(Qa);async function Bt(){re.state!=="running"&&await re.resume()}const Rp=1500;async function Z2(){Ie.settled()||(Bt(),await Ie.whenSettled());const e=performance.now()+Rp;await Promise.race([Bt(),new Promise(t=>setTimeout(t,Rp))]),await wt.whenSettled(Math.max(0,e-performance.now())),await Promise.race([dc.idle(),new Promise(t=>setTimeout(t,Math.max(0,e-performance.now())))])}function eM(){Bt(),U.running()?Ne.owner()!==Yo&&Ne.claimAll():(Ne.claimAll(),U.play()),we()}ft.addEventListener("click",()=>{if(Bt(),je&&hc()){try{je.t.press()}catch{}we();return}U.running()&&Ne.owner()===Yo?U.stop():U.running()?Ne.claimAll():(Ne.claimAll(),U.play()),we()});function Vg(){const e=Number(ea.value);U.setTempo(e),Rt||Ym(U.bpm(),he())}Qt.addEventListener("change",()=>{Qt.value=an(Qt.value),Rt||Jm(Qt.value,he())});function tM(e,t,n){const a=URL.createObjectURL(new Blob([t],{type:n})),r=R("a",{href:a,download:e});document.body.append(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(a),1e4)}yc.addEventListener("click",()=>void Lc());function Hg(){$c.close(),Lc()}document.addEventListener("keydown",e=>{!ng(e)||e.repeat||(e.preventDefault(),Hg())});async function Lc(){const e=an(Qt.value),t=Y.map(o=>o.id),n=await It.collect(t),a=pE(lE({name:e,bpm:U.bpm(),swing:U.swing(),instances:Y,mix:jg(),presets:n}));tM(gE(e),a.text,"application/json");const r=Y.filter(o=>!n[o.id]).map(o=>o.name);Pe(hE({name:e,missing:r,song:tc(n),droppedSong:a.droppedSong}))}Sg.addEventListener("click",()=>_a.click());_a.addEventListener("change",async()=>{const e=_a.files?.[0];if(_a.value="",!e)return;const t=cE(await e.text(),ke.filter(r=>r.available!==!1).map(r=>r.id));if(!t.ok){Pe(t.error);return}const n=t.scene;await gt({title:`Load “${n.name}”?`,body:"The music stops and the Studio reloads with this Scene's instruments, their sounds and patterns, the mix and the tempo. Save the current Scene first to keep it.",confirmLabel:"Load"})&&Ug({name:n.name,bpm:n.tempo.bpm,swing:n.tempo.swing,instances:n.instances,mix:n.mix,presets:n.presets})});Ag.addEventListener("click",async()=>{await gt({title:"Start a new Scene?",body:"The music stops and the Studio reloads with one of each instrument, a fresh mix and 120 BPM. Each instrument keeps its own sound and pattern. Save the current Scene first to keep it.",confirmLabel:"New"})&&Ug({name:Zl,bpm:$o,instances:H1(ke),mix:Ka()})});function Ug(e){U.running()&&U.stop(),sr=!0,window.clearTimeout(ta);const t=e.instances.map(({id:n,name:a})=>{const[r,o]=n.split("#"),i=ke.find(l=>l.id===r);return i?Sn(i,o?Number(o):1,a):null}).filter(n=>n!==null);aa(t),Lm(e.mix),Ym(e.bpm,he()),Xm(e.swing??.5,he()),Jm(e.name,he()),It.stash({...e.presets??{}}),location.reload()}async function Gg(e){try{Fo.isOpen()&&Fo.close()}catch{}Ke("dialog: opened");const t=["Kept: your samples, LUCY takes and Scene files.","Kept: theme, Look and meters."];ze.state==="recording"?t.push({text:"Rec is recording: its take will be lost.",tone:"danger"}):yn&&!gg&&t.push({text:`Your last Rec take (${yn.take.seconds.toFixed(1)} s) isn't saved.`,tone:"danger"});const n=await gt({title:"Reset the Studio?",body:"The music stops and the Studio starts over as a blank canvas: one ASTRID at its factory sound, a fresh mix, 120 BPM, every fold closed. Instruments you add start empty. You can undo it for 30 seconds.",lines:t,extra:{label:"Save Scene first",onAction:()=>void Lc()},confirmLabel:"Reset",danger:!0,returnFocus:e});Ke(n?"dialog: Reset":"dialog: Cancel"),n&&Wg("reset")}const Kg=[];function Ke(e,t){const n=t?`${e}: ${t instanceof Error?t.message:String(t)}`:e;Kg.push(n),t?console.error(`[reset] ${n}`):console.info(`[reset] ${n}`)}let Un=null;function Wg(e){Ke(`${e}: asked`);let t=null;try{t=OE(Ce(),oc(),e)}catch(n){Ke(`${e}: storing the request failed`,n)}if(!t){Op("This browser's storage is blocked: the Studio can't reset");return}Ke(`${e}: request stored`);try{U.running()&&U.stop()}catch(n){Ke(`${e}: stopping the music failed (going on)`,n)}sr=!0,window.clearTimeout(ta);try{Un=zE(location.href,e,t),Ke(`${e}: going to ${Un}`),location.replace(Un)}catch(n){Ke(`${e}: navigating failed, reloading`,n);try{location.reload()}catch(a){Ke(`${e}: reloading failed`,a)}}window.setTimeout(()=>{Ke(`${e}: still on the page after 5 s`),Op(`The Studio didn't reload: reload to ${e==="reset"?"reset":"undo"}`,()=>location.reload())},5e3)}function Op(e,t){Pe(e,zp);try{const n=Ct({message:e,duration:zp,anchor:Je,...t?{actionLabel:"Reload",onAction:t}:{}});n.el.dataset.resetProblem=""}catch(n){Ke("showing the problem failed",n)}}const zp=12e3;addEventListener("pageshow",e=>{!e.persisted||!Un||(Ke("restored from the page cache: going again"),location.replace(Un))});addEventListener("storage",e=>{if(!(Rt||Un||e.key!==Jo&&e.key!==null)&&rc(he())!==ig){Rt=!0,sr=!0,window.clearTimeout(ta),Ke("another tab reset the Studio: this page saves nothing more"),document.documentElement.dataset.studioStale="";try{const t=Ct({message:"The Studio was reset in another tab",actionLabel:"Reload",duration:nM,anchor:Je,onAction:()=>location.reload()});t.el.dataset.studioStale=""}catch{Pe("The Studio was reset in another tab: reload")}}});const nM=6e5;let pl=null;function aM(){const e=Ct({message:"Studio reset",actionLabel:"Undo",duration:xE,anchor:Je,onAction:()=>Wg("undo"),onClose:t=>{pl=null,t!=="action"&&Qo(Ce(),oc())}});e.el.dataset.resetUndo="",pl=e}function Yg(){pl?.close("close")}let Bp=0,fl="",hl=0;function Pe(e,t=4e3){fl=e,hl=performance.now()+t,we(),window.clearTimeout(Bp),Bp=window.setTimeout(()=>{hl=0,we()},t)}function Xg(){U.setSwing(sE(nn.value)),nn.value=String(ec(U.swing()))}nn.addEventListener("change",Xg);nn.addEventListener("keydown",e=>{e.key==="Enter"&&Xg()});U.setSwing(yE(he()));U.onSwing(e=>{Rt||Xm(e,he()),document.activeElement!==nn&&(nn.value=String(ec(e)))});nn.value=String(ec(U.swing()));ea.addEventListener("change",Vg);ea.addEventListener("keydown",e=>{e.key==="Enter"&&Vg()});Jt.addEventListener("click",()=>{Bt();const e=ze.state;e==="recording"?rM():e==="arming"||e==="armed"?(ze.cancel(),Pe("Rec cancelled")):e==="idle"&&(ze.arm(U.playing()),Jg())});async function rM(){const e=await ze.stop();e&&(yn&&URL.revokeObjectURL(yn.url),yn={url:URL.createObjectURL(e.blob),take:e},xa.href=yn.url,xa.download=e.name,xa.textContent=`Save take (${e.seconds.toFixed(1)} s)`,xa.hidden=!1,gg=!1)}function Jg(){const e=ze.state;if(e!=="arming"&&e!=="armed")return;const t=U.clock.transport;if(!t.running||t.startTime===null){ze.schedule(null);return}const n=Math.round(wt.toContextTime(t.startTime)*re.sampleRate);ze.schedule(n+Zo.latency("master"))}function oM(){const e=ze.state,t=e==="arming"||e==="armed",n=e==="recording"||e==="stopping";Jt.dataset.state=t?"armed":n?"recording":"idle",Jt.setAttribute("aria-pressed",String(n)),Jt.textContent=t?"Armed":n?"Stop rec":"Rec",Jt.disabled=e==="stopping"||!ze.supported,we()}ze.onChange(oM);let Za=null;function iM(){const e=U.clock.transport;!e.running||e.startTime===null||(Za=Math.round(wt.toContextTime(e.startTime)*re.sampleRate)+Zo.latency("master"))}function Qg(){return!U.clock.transport.running||Za===null?null:{origin:Za,barFrames:240/U.bpm()*re.sampleRate}}function Zg(e){const t=mc[e];return!t||t.key==="since"&&Za===null?null:t.choice(Za??0)}function li(){const e=!yt.hidden;if($n.setAttribute("aria-expanded",String(e)),$n.dataset.keeping=We.keeping?"on":"off",!e)return;Ya.checked!==We.keeping&&Ya.set(We.keeping);const t=We.status,n=pm(t)/(t.sampleRate||re.sampleRate);vg.textContent=We.keeping?`${Hs(n)} of sound held`:"Keeping is off";const a=Qg();or.forEach((r,o)=>{const i=Zg(o),l=i?We.plan(i,a):null;r.disabled=!l;const d=mc[o];d?.key==="since"&&(r.textContent=l?`Keep since Play (${Hs((l.to-l.from)/(t.sampleRate||re.sampleRate))})`:d.label)})}We.onChange(li);function eb(){yt.hidden&&(yt.hidden=!1,We.refresh(),li(),(or.find(e=>!e.disabled)??Ya.el).focus())}function lr(e=!1){yt.hidden||(yt.hidden=!0,li(),e&&$n.focus())}$n.addEventListener("click",()=>{yt.hidden?eb():lr()});document.addEventListener("pointerdown",e=>{!yt.hidden&&!wg.contains(e.target)&&lr()});yt.addEventListener("keydown",e=>{if(e.key==="Escape"){e.preventDefault(),lr(!0);return}if(e.key!=="ArrowDown"&&e.key!=="ArrowUp")return;e.preventDefault();const t=[...or.filter(r=>!r.disabled),Ya.el],n=t.indexOf(document.activeElement);t[(n+(e.key==="ArrowDown"?1:t.length-1))%t.length]?.focus()});or.forEach((e,t)=>e.addEventListener("click",()=>{const n=Zg(t);n&&sM(n)}));async function sM(e){lr(!0);const t=await We.keep(e,{grid:Qg(),bpm:U.bpm()});if(!t){Pe("Nothing held to keep");return}bg=t;const n=URL.createObjectURL(t.blob);R("a",{href:n,download:t.name}).click(),window.setTimeout(()=>URL.revokeObjectURL(n),6e4),Pe(`Kept ${Hs(t.seconds)} as a WAV`)}document.addEventListener("keydown",e=>{if(e.repeat||e.ctrlKey||e.metaKey||e.altKey||e.key!=="k"&&e.key!=="K")return;const t=e.target;t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.tagName==="SELECT"||t.isContentEditable)||$n.disabled||(e.preventDefault(),yt.hidden?eb():lr(!0))});document.addEventListener("keydown",e=>{if(e.code!=="Space"&&e.code!=="Backspace")return;const t=e.target;if(!(t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.isContentEditable))){if(ei.press("studio",e)){e.preventDefault();return}e.code!=="Space"||e.repeat||(e.preventDefault(),ft.click())}});ir.addEventListener("keydown",e=>{if(e.target===Hn||e.altKey)return;const t=sa?.visualOrder()??Y.map(r=>r.id),n=t.indexOf(Ge),a=e.key==="ArrowRight"?t[(n+1)%t.length]:e.key==="ArrowLeft"?t[(n-1+t.length)%t.length]:null;a&&(e.preventDefault(),vt(a),document.getElementById(`tab-${a}`)?.focus())});function tb(){if(!je)return!1;try{return je.t.state()!=="stopped"}catch{return!1}}function we(){const e=U.running()&&Ne.owner()===Yo?"playing":"stopped";ll!==Xt&&e==="stopped"&&!tb()&&(ll=Xt);let t=e;if(je&&hc())try{t=je.t.state()}catch{t="stopped"}const n=t==="playing";ft.textContent=n?"Stop":t==="waiting"?"Waiting":"Play",ft.setAttribute("aria-pressed",String(n)),ft.toggleAttribute("data-waiting",t==="waiting"),kn.hidden=!je,kn.value!==Xt&&(kn.value=Xt),document.activeElement!==ea&&(ea.value=String(Math.round(U.bpm()*10)/10));const a=U.position();Lo.value=a?`${a.bar}.${a.beat}`:"—";const r=U.peers().length;gn.textContent=re.state==="running"?`${r} instrument${r===1?"":"s"} on the clock`:"Audio is off: press Play to start",Pn.textContent=re.state==="running"?"":"Audio off";const o=ze.state==="arming"||ze.state==="armed";o&&(gn.textContent="Rec armed: waiting for sound",Pn.textContent="Rec armed"),Ze.classList.toggle("off",re.state!=="running");const{done:i,total:l}=Ie.counts(),d=!Ie.settled(),u=!d&&Ro>0&&performance.now()-Ro<nb;if(Ze.classList.toggle("loading",d),Ze.classList.toggle("just-ready",u),d)gn.textContent=`Loading the Studio… ${i} of ${l} instruments ready`,Pn.textContent=`Loading ${i}/${l}`,Ze.classList.remove("off");else if(u&&!o){const f=Ie.items().filter(y=>y.state==="failed");gn.textContent=f.length?`Studio ready: ${f.map(y=>y.brand).join(", ")} didn't load`:"Studio ready: press Play",Pn.textContent="Ready",Ze.classList.remove("off")}const c=hl>performance.now();c&&(gn.textContent=fl,Pn.textContent=fl);const p=u&&Ie.items().some(f=>f.state==="failed");Ze.toggleAttribute("data-quiet",!(c||o||p)),Je.toggleAttribute("data-running",U.running()),xc(),d||(re.state==="running"?ft.removeAttribute("data-nc-help"):ft.setAttribute("data-nc-help",Z["transport:play-off"]))}const nb=2500;let Ro=0;U.clock.onChange(()=>{U.clock.transport.running&&(mg=!0),iM(),li(),U.running()||Ne.clear(),Jg(),we()});U.clock.onChange(e=>{e.kind==="start"?Ot.started(e.beat,Ne.owner()):e.kind==="stop"&&Ot.stopped()});Ne.onChange(we);Ne.onLastOut(()=>{if(tb()){we();return}U.running()&&U.stop(),we()});U.clock.onChange(()=>zt?.render());U.peer.onPeers(we);re.addEventListener("statechange",we);const lM=.25;let _p=performance.now();function ab(e){const t=Math.min(.1,(e-_p)/1e3);_p=e,zt?.frame(t);const n=U.position(),a=n?`${n.bar}.${n.beat}`:"—";Lo.value!==a&&(Lo.value=a);const r=U.beatPhase(),o=r!==null&&r<lM;dl.hasAttribute("data-on")!==o&&dl.toggleAttribute("data-on",o),requestAnimationFrame(ab)}const rb=R("ul",{class:"boot-list"}),ob=R("div",{class:"boot-panel"},R("p",{class:"boot-title"},"Loading the Studio"),rb,R("p",{class:"boot-note"},"Play is ready once every instrument is in."));oi.append(ob);let qp=!1;function ci(){const e=Ie.items(),{done:t,total:n}=Ie.counts(),a=Ie.settled();if(a&&!Ro&&(Ro=performance.now(),document.documentElement.dataset.studioLoaded="",window.setTimeout(we,nb)),qp){we();return}qp=a,document.documentElement.toggleAttribute("data-studio-loading",!a),Je.style.setProperty("--boot-done",String(n?t/n:1)),ft.disabled=!a,a||ft.setAttribute("data-nc-help",Z["transport:play-loading"]),rb.replaceChildren(...e.map(o=>R("li",{class:"boot-item","data-boot":o.state},R("span",{class:"boot-mark","aria-hidden":"true"}),R("span",{class:"boot-name"},R("span",{class:"boot-brand"},o.brand)," ",R("span",{class:"boot-type"},o.name)),R("span",{class:"boot-word"},ek[o.state]))));for(const o of Y){const i=document.getElementById(`tab-${o.id}`),l=a?void 0:e.find(d=>d.id===o.id)?.state;l?i?.setAttribute("data-boot",l):i?.removeAttribute("data-boot")}const r=a||Ig.has(Ge);ob.hidden=r,oi.classList.toggle("booting",!r),we()}Ie.onChange(ci);function cM(e){Mc(e.src).then(t=>{const n=new URL(_h(e,Cg,t),location.href).href;return fetch(n,{priority:"low"}).then(a=>a.ok?a.text():"").then(a=>{for(const r of ik(a,n))document.head.querySelector(`link[rel="prefetch"][href="${CSS.escape(r)}"]`)||document.head.append(R("link",{rel:"prefetch",href:r}))})}).catch(()=>{})}function dM(){const e=ak(Y.map(t=>t.id),Ge);rk(e,t=>{if(qa.get(t)?.go(),t===e[0])for(const n of Y)n.id!==t&&cM(n);return Ie.whenDone(t)},()=>ok()).then(()=>{for(const t of qa.values())t.go();qa.clear()})}async function uM(){const e=document.getElementById("app");if(!e)throw new Error("Missing #app");e.replaceChildren(kc,Je,Ac,ri.band,Po,R("main",{class:"instruments"},ir,R("div",{class:"bay"},Ja,oi),W2),uc.el,ti.el),zt=gA(Po,ue,{order:()=>Y.map(t=>t.id),catalogue:[...uo.filter(t=>t.sound!==!1),...uo.filter(t=>t.sound===!1)],bpm:()=>U.bpm(),onAdd:si,onRemove:(t,n)=>void ul(t,n),onReorder:(t,n)=>Bg(t,n),onRename:(t,n)=>_g(t,n),...Ra?{plugins:Ra}:{}});for(const t of Y)Ng(t);ci(),re.state==="running"&&await re.suspend(),await re.audioWorklet.addModule(i2),Eg.start(re,!0),ug(),ze.attach(),We.attach(),await U.start();for(const t of[Zn.a,Zn.b,ue.masterFx])t&&gf(t,U.clock,{mapper:wt});dM(),vt(Ge),we(),requestAnimationFrame(ab),window.setInterval(()=>ue.parkIdleReturns(),SA),document.documentElement.dataset.studioReady="",ya&&(document.documentElement.dataset.studioReset=ya),ya==="reset"?aM():ya==="undo"?Pe("Reset undone"):ya==="failed"&&Pe("Couldn't reset: this browser's storage is full"),fM(),jp(),window.addEventListener("hashchange",()=>void jp()),mM(),tn.autoConnect(),window.setTimeout(()=>zA({script:new URL(import.meta.url).pathname,builds:()=>RA([...Ve.values()].map(t=>t.src),location.href),onChange:G2}),3e3),Ra&&WA({ctx:re,running:()=>GA([...lc].map(t=>t.getChain())),onFrozen:pM})}async function pM(e){sc.add(e.map(a=>a.id)),window.clearTimeout(ta),sr=!0;const t=e.map(a=>a.name).join(", ");document.documentElement.dataset.pluginsFrozen=e.map(a=>a.id).join(" "),Pe(`${t} froze the audio`),await gt({title:W.frozenTitle,body:W.frozenBody(t),confirmLabel:W.frozenOpen,cancelLabel:W.frozenStay})&&window.open(location.href,"_blank")}async function jp(){if(!yf(location.hash))return;const e=location.hash;try{history.replaceState(null,"",location.pathname+location.search)}catch{}const t=await x0(e);if(!t)return;if("error"in t){Pe(t.error);return}const n=si(t.type);if(!n){Pe("Couldn't add that instrument.");return}It.stash({...It.peek(),[n]:$0(t.envelope)}),Pe(`Added ${t.name} from a link`)}function fM(){const e=new Set(It.pending());if(!e.size)return;const t=[],n=i=>Y.find(l=>l.id===i)?.name??i,a=tc(It.peek()),r=()=>{window.clearTimeout(o);const i=[...t,...It.dropPending()].map(n);Pe(mE({name:an(Qt.value),kept:i,song:a}))};It.onApplied((i,l)=>{e.delete(i)&&(l||t.push(i),e.size||r())});const o=window.setTimeout(r,lk)}window.__studio={resetTrail:Kg,ctx:re,mixer:ue,grab:Zo,recorder:ze,sounds:Ot,keys:ei,keyRoute:To.route,midi:{router:rr,control:tn},metronome:pc,readout:ti.api,moduleChip:gc,tabLine:e=>Xa.get(e)??null,get lastTake(){return yn?.take??null},keeper:We,get lastKeep(){return bg},limiterDelay:pg,mapper:wt,transport:U,frames:Ve,show:vt,get instances(){return Y},fx:Zn,plugins:Ra,frozen:sc,channelCores:oa,get mix(){return zt},situation:ia,notes:{bus:nt,dev:(e,t,n={})=>{const a=IA(nt.source(e,e),U.clock,{settings:t});for(const[r,o]of Object.entries(n))a.source.setTarget(r,{role:o.role,on:o.on??!0,...o.octave===void 0?{}:{octave:o.octave}});return a}}};uM();const hM={off:"Picker",connecting:"Picker…",on:"Picker on",away:"Picker: no answer",ask:"Picker: connect",blocked:"Picker: blocked"};function Oo(e){ht.dataset.picker=e;const t=ht.querySelector(".picker-label");t&&(t.textContent=hM[e]),ht.setAttribute("aria-pressed",String(e==="on"||e==="connecting"||e==="away")),ht.dataset.ncHelp=Z[`picker:${e}`]}Oo("off");async function mM(){let e=Eo(he());const t=new URLSearchParams(location.search).get("picker");if(t!==null){const r=t?ic(t):e.address;r&&(e={on:!0,address:r},Mo(he(),e))}if(!e.on)return;const n=await UE(navigator.permissions,location.hostname,r=>{const o=Eo(he()),i=ht.dataset.picker;o.on&&(r==="granted"&&(i==="ask"||i==="blocked")?tt.start(o.address):r==="denied"&&tt.status!=="on"&&(tt.stop(),Oo("blocked")))}),a=GE(e,n);a==="start"?tt.start(e.address):a!=="off"&&Oo(a)}ht.addEventListener("click",()=>void gM());async function gM(){const e=Eo(he()),t=ht.dataset.picker;if(t==="ask"||t==="blocked"){Oa=!0,tt.start(e.address);return}if(tt.status!=="off"){if(!await gt({title:"Disconnect the Sample Picker?",body:"The Picker won't see or load this Studio's NYX pads until you connect it again.",confirmLabel:"Disconnect",returnFocus:ht}))return;Mo(he(),{...e,on:!1}),tt.stop();return}await gt({title:"Connect the Sample Picker?",body:`Connected, the Sample Picker on this computer (${e.address}) shows your NYX's pads, and a tap on a pad there loads the sound here. Chrome may ask to let this site reach this computer: choose Allow.`,confirmLabel:"Connect",returnFocus:ht})&&(Mo(he(),{...e,on:!0}),Oa=!0,tt.start(e.address))}function bM(e){if(e==="on"||e==="off"){Oa=!1,va?.close("close");return}if(e!=="away"||!Oa)return;Oa=!1;const t="Can't reach the Sample Picker. Start it on this computer (it must be on port 5177). If it's running, allow Local network access for this site in Chrome's site settings.";Pe("Can't reach the Sample Picker",rs);try{va?.close("close");const n=Ct({message:t,duration:rs,anchor:Je,onClose:()=>{va===n&&(va=null)}});n.el.dataset.pickerCantReach="",va=n}catch{Pe(t,rs)}}
