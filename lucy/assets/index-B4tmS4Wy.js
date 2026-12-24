(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&a(r)}).observe(document,{childList:!0,subtree:!0});function n(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(o){if(o.ep)return;o.ep=!0;const i=n(o);fetch(o.href,i)}})();const Pn=1e-9;function dm(e,t,n,a=120){return Number.isFinite(e)?Math.min(n,Math.max(t,e)):Math.min(n,Math.max(t,a))}class Pr{minBpm;maxBpm;maxPoints;segs;constructor(t={}){this.minBpm=t.minBpm??1,this.maxBpm=t.maxBpm??999,this.maxPoints=Math.max(2,t.maxPoints??4096);const n=t.anchor??{beat:0,time:0};this.segs=[{beat:n.beat,time:n.time,bpm:this.clamp(t.bpm??120)}]}get anchor(){return{beat:this.segs[0].beat,time:this.segs[0].time}}get points(){return this.segs.map(t=>({beat:t.beat,bpm:t.bpm}))}get bpm(){return this.segs[this.segs.length-1].bpm}clamp(t){return dm(t,this.minBpm,this.maxBpm,this.segs?.[this.segs.length-1]?.bpm??120)}reset(t,n){const a=n.filter(r=>Number.isFinite(r.beat)&&Number.isFinite(r.bpm)).slice().sort((r,l)=>r.beat-l.beat);let o=a.length?a[0].bpm:this.bpm;for(const r of a)r.beat<=t.beat+Pn&&(o=r.bpm);const i=[{beat:t.beat,time:t.time,bpm:this.clamp(o)}];for(const r of a){if(r.beat<=t.beat+Pn)continue;const l=this.clamp(r.bpm);l!==i[i.length-1].bpm&&i.push({beat:r.beat,time:0,bpm:l})}this.segs=i,this.recompute(1)}restart(t,n=this.bpm){this.segs=[{beat:t.beat,time:t.time,bpm:this.clamp(n)}]}setTempoAt(t,n){if(t=this.clamp(t),!Number.isFinite(n)||n<=this.segs[0].beat+Pn){this.segs=[{...this.segs[0],bpm:t}];return}for(;this.segs.length>1&&this.segs[this.segs.length-1].beat>=n-Pn;)this.segs.pop();this.segs[this.segs.length-1].bpm!==t&&(this.segs.push({beat:n,time:0,bpm:t}),this.recompute(this.segs.length-1),this.segs.length>this.maxPoints&&this.prune(this.segs[this.segs.length-this.maxPoints].beat))}rampTempo(t,n,a,o=.25){const i=this.bpmAt(n);if(!(a>0)||!(o>0)){this.setTempoAt(t,n);return}const r=Math.max(1,Math.round(a/o));this.setTempoAt(i,n);for(let l=1;l<=r;l++)this.setTempoAt(i+(t-i)*l/r,n+a*(l-1)/r)}prune(t){let n=0;for(let a=1;a<this.segs.length;a++)this.segs[a].beat<=t&&(n=a);n>0&&(this.segs=this.segs.slice(n))}bpmAt(t){return this.segAtBeat(t).bpm}timeAt(t){const n=this.segAtBeat(t);return n.time+(t-n.beat)*60/n.bpm}beatAt(t){const n=this.segAtTime(t);return n.beat+(t-n.time)*n.bpm/60}clone(){const t=new Pr({minBpm:this.minBpm,maxBpm:this.maxBpm,maxPoints:this.maxPoints});return t.segs=this.segs.map(n=>({...n})),t}shift(t){this.segs[0].time+=t,this.recompute(1)}recompute(t){for(let n=Math.max(1,t);n<this.segs.length;n++){const a=this.segs[n-1];this.segs[n].time=a.time+(this.segs[n].beat-a.beat)*60/a.bpm}}segAtBeat(t){const n=this.segs;for(let a=n.length-1;a>0;a--)if(n[a].beat<=t+Pn)return n[a];return n[0]}segAtTime(t){const n=this.segs;for(let a=n.length-1;a>0;a--)if(n[a].time<=t+Pn)return n[a];return n[0]}}const um=Object.freeze({beatsPerBar:4,beatUnit:4}),Yn=1e-9;function pm(e){return Math.floor(e+Yn)}function hu(e,t,n=!1){if(!(t>0))return e;const o=Math.ceil(e/t-Yn)*t;return n&&o<=e+Yn?o+t:o}class hm{tempo;meter;startTime=null;stopTime=null;stoppedBeat=0;constructor(t={}){this.tempo=new Pr({bpm:t.bpm,minBpm:t.minBpm,maxBpm:t.maxBpm}),this.meter={...t.meter??um}}get bpm(){return this.tempo.bpm}get running(){return this.startTime!==null&&this.stopTime===null}isPlayingAt(t){return this.startTime!==null&&t>=this.startTime-Yn&&(this.stopTime===null||t<this.stopTime-Yn)}start(t){const n=t.beat??0;this.tempo.restart({beat:n,time:t.at},t.bpm??this.tempo.bpm),this.startTime=t.at,this.stopTime=null,this.stoppedBeat=n}stop(t){if(this.startTime===null)return;const n=Math.max(t.at,this.startTime);this.stoppedBeat=this.tempo.beatAt(n),this.stopTime=n}reset(t=0){this.startTime=null,this.stopTime=null,this.stoppedBeat=t}setTempo(t,n){if(!this.running||n===void 0){const a=this.tempo.anchor;return this.tempo.setTempoAt(t,a.beat),a.beat}return this.tempo.setTempoAt(t,n),n}beatAt(t){return this.startTime===null?this.stoppedBeat:this.stopTime!==null&&t>=this.stopTime-Yn?this.stoppedBeat:this.tempo.beatAt(t)}timeAt(t){return this.tempo.timeAt(t)}position(t){const n=Math.max(1,this.meter.beatsPerBar),a=pm(t/n),o=Math.max(0,t-a*n);return{beat:t,bar:a,beatInBar:o,barPhase:o/n}}nextBar(t,n=!1){return hu(t,Math.max(1,this.meter.beatsPerBar),n)}get anchor(){return this.tempo.anchor}get tempoPoints(){return this.tempo.points}}const fu="nc-clock/snapshot",mu=1;function fm(e,t="local"){return{format:fu,version:mu,timebase:t,anchor:e.tempo.anchor,tempo:e.tempo.points,meter:{...e.meter},playing:e.running,startTime:e.startTime,stopTime:e.stopTime,stoppedBeat:e.stoppedBeat}}function mm(e,t){const n=gm(t);e.tempo.reset(n.anchor,n.tempo),e.meter={...n.meter},e.startTime=n.startTime,e.stopTime=n.stopTime,e.stoppedBeat=n.stoppedBeat}const Bt=e=>typeof e=="number"&&Number.isFinite(e),Ql=e=>e===null||Bt(e);function gm(e){const t=e,n=a=>{throw new TypeError(`Invalid nc-clock snapshot: ${a}`)};return(!t||typeof t!="object")&&n("not an object"),t.format!==fu&&n("format"),(!Bt(t.version)||Math.floor(t.version)!==mu)&&n(`unsupported version ${String(t.version)}`),(!t.anchor||!Bt(t.anchor.beat)||!Bt(t.anchor.time))&&n("anchor"),(!Array.isArray(t.tempo)||!t.tempo.length||!t.tempo.every(a=>a&&Bt(a.beat)&&Bt(a.bpm)&&a.bpm>0))&&n("tempo"),(!t.meter||!Bt(t.meter.beatsPerBar)||t.meter.beatsPerBar<1||!Bt(t.meter.beatUnit))&&n("meter"),(!Ql(t.startTime)||!Ql(t.stopTime)||!Bt(t.stoppedBeat))&&n("transport times"),t}class bm{transport;timebase;authority=null;listeners=new Set;constructor(t={}){this.transport=new hm(t),this.timebase=t.timebase??"local"}get external(){return this.authority!==null}setAuthority(t){this.authority=t}onChange(t){return this.listeners.add(t),()=>{this.listeners.delete(t)}}subscribe(t){const n=this.onChange(t);return t({kind:"snapshot",snapshot:this.toSnapshot(),replay:!0}),n}play(t){return this.authority?(this.authority.requestStart(t),!1):(this.commitStart(t.at,t.beat??0,t.bpm),!0)}stop(t){return this.authority?(this.authority.requestStop(t),!1):(this.commitStop(t.at,t.all??!1),!0)}setTempo(t){return this.authority?(this.authority.requestTempo(t),!1):(this.commitTempo(t.bpm,t.atBeat),!0)}setMeter(t){this.transport.meter={...t}}commitStart(t,n=0,a){this.transport.start({at:t,beat:n,bpm:a}),this.emit({kind:"start",at:t,beat:n})}commitStop(t,n=!1){this.transport.stop({at:t}),this.emit({kind:"stop",at:t,all:n})}commitTempo(t,n){const a=this.transport.setTempo(t,n);this.emit({kind:"tempo",atBeat:a,bpm:this.transport.tempo.bpmAt(a)})}applySnapshot(t){mm(this.transport,t),this.emit({kind:"snapshot",snapshot:t})}toSnapshot(){return fm(this.transport,this.timebase)}emit(t){for(const n of[...this.listeners])n(t)}}const ym="nc-sync/1",vm=1,wm="nc-sync",km="nc-sync-leader",xm=0,wo=.5,ko=.75;function gu(e){return typeof e=="number"&&Number.isFinite(e)&&e>=wo&&e<=ko?e:null}const Wi=Object.freeze({tempoRange:[20,300],tempoRamps:!1,swing:!1,meter:!1,prefersLeader:!1,canLead:!0,sampleAccurate:!1}),ga=e=>typeof e=="number"&&Number.isFinite(e),so=e=>typeof e=="string"&&e.length>0;function $m(e){const t=e;if(!t||typeof t!="object"||typeof t.proto!="string"||!t.proto.startsWith("nc-sync/")||parseInt(t.proto.slice(8),10)!==vm||!so(t.type)||!so(t.from)||!ga(t.term)||!ga(t.seq)||!ga(t.sentAt))return null;switch(t.type){case"hello":return so(t.app)&&typeof t.capabilities=="object"&&t.capabilities?t:null;case"bye":return t;case"heartbeat":return t;case"state":return t.clock&&typeof t.clock=="object"?t:null;case"transport":return t.action==="start"||t.action==="stop"?t:null;case"tempo":return ga(t.bpm)&&t.bpm>0?t:null;case"swing":return gu(t.swing)!==null?t:null;case"snapshot":return(t.op==="recall"||t.op==="stopSequence"||t.op==="store")&&ga(t.slot)?t:null;case"ping":case"pong":return so(t.id)?t:null;case"notes":return Array.isArray(t.notes)?t:null;default:return null}}function Mm(e,t,n,a,o){return{proto:ym,from:t,term:n,seq:a,sentAt:o,...e}}function xe(){return(performance.timeOrigin+performance.now())/1e3}const Ui=.003,Am=3,Vi=.002+1e-6,Sm=.01,Zl=500;class Jl{ctx;keep;intervalMs;latencyIntervalMs;timeOrigin;perfNow;offsets=[];settled=!1;lastReal=!1;timer=null;warmIntervalMs;warmTimer=null;lastLatencyRead=-1/0;latency=null;onSink=()=>{this.held=null,this.offsets.length=0,this.settled=!1,this.revertUntil=-1/0,this.clearPending(),this.waitSince=null,this.readLatency(!0),this.sample(),this.warm()};pausedCtx=null;pausedWall=0;onState=()=>{const t=this.ctx;if(t.state!=="running"){this.clearPending(),this.coolDown(),this.pausedCtx===null&&(this.pausedCtx=t.currentTime,this.pausedWall=this.perfNow());return}if(this.pausedCtx===null){this.warm();return}const n=t.currentTime-this.pausedCtx-(this.perfNow()-this.pausedWall)/1e3;this.pausedCtx=null,Math.abs(n)<=(this.stepThreshold>0?Sm:0)?this.warm():this.onSink()};waitSince=null;lastStampC=-1;lastStampP=-1;stampSince=0;stepThreshold;stepConfirmations;stepCheckMs;stepTimer=null;pendingStep=null;pendingCount=0;pendingBack=!1;stepConfirmMs;confirmTimer=null;pendingStamp=0;stepCount=0;revertCount=0;stepRevert;preStep=[];preStepBase=0;preStepCount=0;revertUntil=-1/0;scratch=[];stepListeners=new Set;holdWhile;held=null;userOffsetMs;constructor(t,n={}){this.ctx=t,this.keep=Math.max(1,n.samples??9),this.intervalMs=n.intervalMs??250,this.warmIntervalMs=Math.max(0,n.warmIntervalMs??5),this.latencyIntervalMs=n.latencyIntervalMs??5e3,this.userOffsetMs=n.userOffsetMs??0,this.timeOrigin=n.timeOrigin??performance.timeOrigin,this.perfNow=n.perfNow??(()=>performance.now()),this.stepThreshold=Math.max(0,n.stepThresholdMs??2)/1e3,this.stepConfirmations=Math.max(1,n.stepConfirmations??3),this.stepCheckMs=n.stepCheckMs??50,this.stepConfirmMs=Math.max(0,n.stepConfirmMs??10),this.stepRevert=Math.max(0,n.stepRevertMs??200)/1e3,this.holdWhile=n.hold??null}heldBase(){return!this.holdWhile||!this.holdWhile()?(this.held=null,null):(this.held===null&&this.settled&&this.offsets.length&&(this.held=this.median()),this.held)}get holding(){return this.heldBase()!==null}get reanchors(){return this.stepCount}get reverts(){return this.revertCount}onStep(t){return this.stepListeners.add(t),()=>{this.stepListeners.delete(t)}}checkStep(){if(this.stepThreshold===0||this.ctx.state!=="running"||!this.settled)return!1;const t=typeof this.ctx.getOutputTimestamp=="function"?this.ctx.getOutputTimestamp():null,n=t?.contextTime??0,a=t?.performanceTime??0;if(!(n>=Ui&&a>0)||!Number.isFinite(n)||!Number.isFinite(a))return!1;const o=n-(this.timeOrigin+a)/1e3,i=this.median(),r=o-i,l=Math.abs(o-this.preStepBase),c=this.ctx.currentTime<=this.revertUntil&&l<=this.stepThreshold&&l<Math.abs(r);return!c&&Math.abs(r)<=this.stepThreshold?(this.clearPending(),!1):this.pendingStep!==null&&c===this.pendingBack&&(c||Math.abs(r-this.pendingStep)<this.stepThreshold/2)?n===this.pendingStamp?(this.followUp(),!1):(this.pendingStamp=n,++this.pendingCount<this.stepConfirmations?(this.followUp(),!1):(this.clearPending(),this.reanchor(o,i,c))):(this.pendingStep=r,this.pendingBack=c,this.pendingCount=1,this.pendingStamp=n,this.stepConfirmations===1?this.checkStep():(this.followUp(),!1))}reanchor(t,n,a){const o=this.heldBase()!==null,i=this.ctx.currentTime,r=i<=this.revertUntil;let l;if(a&&r){const c=this.offsets,d=this.preStep;c.length=0;for(let u=0;u<d.length;u++)c.push(d[u]);this.stepCount=this.preStepCount,this.revertCount++,this.revertUntil=-1/0,l={stepSeconds:this.preStepBase-n,confirmedAt:i,reanchors:this.stepCount,revert:!0}}else{if(Math.abs(t-n)<=this.stepThreshold)return!1;if(!r){const u=this.offsets,p=this.preStep;p.length=0;for(let f=0;f<u.length;f++)p.push(u[f]);this.preStepBase=n,this.preStepCount=this.stepCount,this.revertUntil=this.stepRevert>0?i+this.stepRevert:-1/0}const c=this.offsets,d=t-n;for(let u=0;u<c.length;u++)c[u]+=d;this.stepCount++,l={stepSeconds:t-n,confirmedAt:i,reanchors:this.stepCount,revert:!1}}if(!o)for(const c of[...this.stepListeners])c(l);return!0}median(){const t=this.offsets,n=this.scratch,a=t.length;n.length=a;for(let i=0;i<a;i++){const r=t[i];let l=i-1;for(;l>=0&&n[l]>r;)n[l+1]=n[l],l--;n[l+1]=r}const o=a>>1;return a%2?n[o]:(n[o-1]+n[o])/2}followUp(){!this.stepTimer||this.stepConfirmMs===0||this.confirmTimer||(this.confirmTimer=setTimeout(()=>{this.confirmTimer=null,this.checkStep()},this.stepConfirmMs))}clearPending(){this.pendingStep=null,this.pendingBack=!1,this.pendingCount=0,this.pendingStamp=0,this.confirmTimer&&clearTimeout(this.confirmTimer),this.confirmTimer=null}sharedNow(){return(this.timeOrigin+this.perfNow())/1e3}sample(){const t=this.ctx;if(t.state!=="running")return!1;this.heldBase(),this.readLatency(!1);let n=null,a=!1;const o=typeof t.getOutputTimestamp=="function"?t.getOutputTimestamp():null;if(o&&Number.isFinite(o.contextTime)&&Number.isFinite(o.performanceTime)&&o.contextTime>=Ui&&o.performanceTime>0)if(this.waitSince=null,o.contextTime===this.lastStampC&&o.performanceTime===this.lastStampP&&this.offsets.length){if(this.ready||this.perfNow()-this.stampSince<Zl)return!0;t.currentTime>0&&(n=t.currentTime-(this.latency??0)-this.sharedNow()),a=!1}else this.lastStampC=o.contextTime,this.lastStampP=o.performanceTime,this.stampSince=this.perfNow(),n=o.contextTime-(this.timeOrigin+o.performanceTime)/1e3,a=!0;else if(!o||!(o.contextTime>=Ui)&&!(o.contextTime>0&&!(o.performanceTime>0))){if(o){const i=this.perfNow();if(this.waitSince===null&&(this.waitSince=i),i-this.waitSince<Zl)return!1}t.currentTime>0&&(n=t.currentTime-(this.latency??0)-this.sharedNow())}return n===null||!Number.isFinite(n)?!1:(this.offsets.push(n),this.offsets.length>this.keep&&this.offsets.shift(),this.lastReal=a,this.settled||this.settle(),!0)}settle(){const t=this.offsets,n=t.length,a=Math.min(Am,this.keep);if(n<a)return;if(!this.lastReal||n>=this.keep){this.settled=!0;return}let o=-1,i=0;for(let l=0;l<n;l++){let c=0;for(let d=0;d<n;d++)Math.abs(t[d]-t[l])<=Vi&&c++;c>i&&(o=l,i=c)}if(i<a)return;const r=t[o];for(let l=n-1;l>=0;l--)Math.abs(t[l]-r)>Vi&&t.splice(l,1);this.settled=!0}warm(){!this.timer||this.warmTimer||this.settled||this.warmIntervalMs===0||this.ctx.state!=="running"||(this.warmTimer=setInterval(()=>{this.settled||this.sample(),(this.settled||this.ctx.state!=="running")&&this.coolDown()},this.warmIntervalMs))}coolDown(){this.warmTimer&&clearInterval(this.warmTimer),this.warmTimer=null}get ready(){return this.settled}sampleIfNotReady(){return this.ready?!0:(this.sample(),this.ready)}settledNow(){if(this.ctx.state!=="running"||!this.sampleIfNotReady())return!1;const t=typeof this.ctx.getOutputTimestamp=="function"?this.ctx.getOutputTimestamp():null;if(!t||!t.contextTime||!t.performanceTime||!Number.isFinite(t.contextTime)||!Number.isFinite(t.performanceTime))return!0;const n=t.contextTime-(this.timeOrigin+t.performanceTime)/1e3;return Math.abs(n-this.estimate())<=Vi}whenSettled(t=1500){if(this.settledNow())return null;const n=this.perfNow()+t;return new Promise(a=>{const o=()=>{this.settledNow()?a(!0):this.perfNow()>=n?a(!1):setTimeout(o,2)};setTimeout(o,2)})}get offset(){return this.offsets.length||this.sample(),(this.heldBase()??this.estimate())+this.userOffsetMs/1e3}estimate(){return this.offsets.length?this.median():this.ctx.currentTime-this.sharedNow()}toContextTime(t){return t+this.offset}toSharedTime(t){return t-this.offset}get outputLatencyMs(){return this.readLatency(!1),this.latency===null?null:this.latency*1e3}start(){this.timer||(this.sample(),this.timer=setInterval(()=>this.sample(),this.intervalMs),this.stepThreshold>0&&(this.stepTimer=setInterval(()=>this.checkStep(),this.stepCheckMs)),this.warm(),this.ctx.addEventListener?.("sinkchange",this.onSink),this.pausedCtx=null,this.ctx.state!=="running"&&this.onState(),this.ctx.addEventListener?.("statechange",this.onState))}stop(){this.timer&&clearInterval(this.timer),this.timer=null,this.coolDown(),this.stepTimer&&clearInterval(this.stepTimer),this.stepTimer=null,this.clearPending(),this.revertUntil=-1/0,this.pausedCtx=null,this.pausedWall=0,this.ctx.removeEventListener?.("sinkchange",this.onSink),this.ctx.removeEventListener?.("statechange",this.onState)}readLatency(t){const n=this.perfNow();if(!t&&n-this.lastLatencyRead<this.latencyIntervalMs)return;this.lastLatencyRead=n;const a=this.ctx.outputLatency,o=this.ctx.baseLatency;this.latency=Number.isFinite(a)&&a>0?a:Number.isFinite(o)&&o>0?o:null}}class Em{id;term=0;peers=new Map;o;startWaits=0;caps;clock;channel=null;channelOption;locks;seq=0;lastSeq=new Map;leader=!1;joinedAt=0;heartbeat=null;grace=null;releaseLock=null;lockAbort=null;yielding=!1;stopAll=!1;roleListeners=new Set;peerListeners=new Set;snapshotListeners=new Set;messageListeners=new Set;swingListeners=new Set;appliedSwing=null;constructor(t){const n=globalThis;this.clock=t.clock,this.caps={...Wi,...t.capabilities},t.setSwing&&(this.caps.swingRequests=!0),this.channelOption=t.channel??wm,this.locks=t.locks===void 0?n.navigator?.locks??null:t.locks,this.id=t.instanceId??n.crypto?.randomUUID?.()??`p-${Math.random().toString(36).slice(2)}`,this.o={app:t.app,version:t.version,clock:t.clock,now:t.now??(()=>(n.performance.timeOrigin+n.performance.now())/1e3),audio:t.audio??(()=>"none"),hidden:t.hidden??(()=>n.document?.visibilityState==="hidden"),outputLatencyMs:t.outputLatencyMs??(()=>null),swing:t.swing??(()=>null),setSwing:t.setSwing??null,heartbeatMs:t.heartbeatMs??1e3,peerTimeoutMs:t.peerTimeoutMs??3e3,hiddenPeerTimeoutMs:t.hiddenPeerTimeoutMs??65e3,startLeadSeconds:t.startLeadSeconds??.2,minLeadSeconds:t.minLeadSeconds??.1,joinGraceMs:t.joinGraceMs??300,startGate:t.startGate??(()=>null),gatedStartLeadSeconds:t.gatedStartLeadSeconds??.3}}get isLeader(){return this.leader}get capabilities(){return{...this.caps}}async start(){this.channel||(this.channel=typeof this.channelOption=="string"?new BroadcastChannel(this.channelOption):this.channelOption,this.channel.onmessage=t=>this.receive(t.data),this.joinedAt=this.o.now(),this.clock.setAuthority(this),this.send({type:"hello",app:this.o.app,version:this.o.version,capabilities:this.caps,audio:this.o.audio(),outputLatencyMs:this.o.outputLatencyMs(),joinedAt:this.joinedAt}),this.locks?this.elect():this.grace=setTimeout(()=>{this.grace=null,this.elect()},this.o.joinGraceMs))}stop(){this.channel&&(this.heartbeat&&clearInterval(this.heartbeat),this.heartbeat=null,this.grace&&clearTimeout(this.grace),this.grace=null,this.yielding=!0,this.lockAbort?.abort(),this.lockAbort=null,this.releaseLock?.(),this.releaseLock=null,this.setLeader(!1),this.send({type:"bye"}),this.channel.onmessage=null,typeof this.channelOption=="string"&&this.channel.close(),this.channel=null,this.clock.setAuthority(null),this.peers.clear(),this.lastSeq.clear())}onRole(t){return this.roleListeners.add(t),()=>this.roleListeners.delete(t)}onPeers(t){return this.peerListeners.add(t),()=>this.peerListeners.delete(t)}onSnapshot(t){return this.snapshotListeners.add(t),()=>this.snapshotListeners.delete(t)}onMessage(t){return this.messageListeners.add(t),()=>this.messageListeners.delete(t)}onSwing(t){return this.swingListeners.add(t),()=>this.swingListeners.delete(t)}get swing(){return this.appliedSwing}publishState(){return!this.leader||!this.channel?!1:(this.broadcastState(),!0)}swingSettable(){if(this.leader||!this.channel)return!0;for(const t of this.peers.values())if(t.leader)return t.capabilities.swingRequests===!0;return!1}requestSwing(t){if(!Number.isFinite(t))return;const n=Math.min(ko,Math.max(wo,t));if(this.leader){this.o.setSwing?.(n),this.channel&&this.broadcastState();return}this.send({type:"swing",swing:n})}sendSnapshot(t,n,a={}){this.send({type:"snapshot",op:t,slot:n,...a})}requestStart(t){this.gated(n=>this.startNow(t,n))||this.startNow(t)}startNow(t,n){if(!this.leader&&!this.knownLeader()&&this.becomeLeaderIfAlone(),this.leader){this.decideStart(n);return}this.send({type:"transport",action:"start",...t.beat!==void 0?{atBeat:t.beat}:{}})}gated(t){const n=++this.startWaits;if(this.clock.transport.running)return!1;let a=null;try{a=this.o.startGate()}catch{a=null}if(!a||typeof a.then!="function")return!1;const o=this.o.now(),i=()=>{n===this.startWaits&&t(o)};return a.then(i,i),!0}requestStop(t){if(this.startWaits++,!this.leader&&!this.knownLeader()&&this.becomeLeaderIfAlone(),this.leader){this.decideStop(t.all??!1);return}this.send({type:"transport",action:"stop",all:t.all??!1})}requestTempo(t){if(!this.leader&&!this.knownLeader()&&this.becomeLeaderIfAlone(),this.leader){this.decideTempo(t.bpm,t.atBeat,t.rampBeats);return}this.send({type:"tempo",bpm:t.bpm,...t.atBeat!==void 0?{atBeat:t.atBeat}:{},...t.rampBeats?{rampBeats:t.rampBeats}:{}})}decideStart(t){const n=this.clock.transport,a=this.o.now();if(n.isPlayingAt(a)&&n.stopTime===null){const o=n.nextBar(n.beatAt(a+this.o.minLeadSeconds));this.clock.commitStart(n.timeAt(o),0)}else{const o=a+this.o.startLeadSeconds;this.clock.commitStart(t===void 0?o:Math.max(t+this.o.gatedStartLeadSeconds,o),0)}this.broadcastState()}decideStop(t){this.stopAll=t,this.clock.commitStop(this.o.now()+this.o.minLeadSeconds,t),this.broadcastState(),this.stopAll=!1}decideTempo(t,n,a){const[o,i]=this.tempoRange();t=Math.min(i,Math.max(o,t));const r=this.clock.transport,l=this.o.now();if(!r.running){this.clock.commitTempo(t),this.broadcastState();return}const c=r.beatAt(l+this.o.minLeadSeconds),d=Math.max(n??hu(c,1),c);a&&a>0?(r.tempo.rampTempo(t,d,a),this.clock.applySnapshot(this.clock.toSnapshot())):this.clock.commitTempo(t,d),this.broadcastState()}tempoRange(){let[t,n]=this.caps.tempoRange;for(const a of this.peers.values())t=Math.max(t,a.capabilities.tempoRange[0]),n=Math.min(n,a.capabilities.tempoRange[1]);return t<=n?[t,n]:this.caps.tempoRange}broadcastState(){if(!this.leader)return;const t=this.o.swing(),n=typeof t=="number"&&Number.isFinite(t)?Math.min(ko,Math.max(wo,t)):xm;this.send({type:"state",clock:this.clock.toSnapshot(),swing:n,leaderApp:this.o.app,...this.stopAll?{stopAll:!0}:{}}),this.noteSwing(n)}noteSwing(t){const n=gu(t);if(!(n===null||n===this.appliedSwing)){this.appliedSwing=n;for(const a of[...this.swingListeners])a(n)}}receive(t){const n=$m(t);if(!n||n.from===this.id)return;const a=this.lastSeq.get(n.from);if(!(a!==void 0&&n.seq<=a)){switch(this.lastSeq.set(n.from,n.seq),n.term>this.term&&n.type!=="state"&&(this.term=Math.max(this.term,n.term)),n.type){case"hello":case"heartbeat":{const o=this.peers.has(n.from);this.peers.set(n.from,{id:n.from,app:n.app,capabilities:{...Wi,...n.capabilities},audio:n.audio,hidden:n.type==="heartbeat"?n.hidden:!1,leader:n.type==="heartbeat"?n.leader:!1,joinedAt:n.joinedAt,lastSeen:this.o.now(),outputLatencyMs:n.outputLatencyMs}),o||this.emitPeers(),n.type==="hello"&&(this.leader&&this.broadcastState(),this.sendHeartbeat()),this.elect();break}case"bye":this.peers.delete(n.from),this.lastSeq.delete(n.from),this.emitPeers(),this.elect();break;case"state":{if(n.term<this.term)return;if(this.leader){if(n.term===this.term&&this.outranks(n.from)){this.broadcastState();return}this.setLeader(!1)}this.term=n.term;for(const i of this.peers.values())i.leader=i.id===n.from;const o=this.peers.get(n.from);o?o.lastSeen=this.o.now():(this.peers.set(n.from,{id:n.from,app:n.leaderApp,capabilities:{...Wi},audio:"none",hidden:!1,leader:!0,joinedAt:n.sentAt,lastSeen:this.o.now(),outputLatencyMs:null}),this.emitPeers()),this.clock.applySnapshot(n.clock),this.noteSwing(n.swing),n.stopAll&&this.clock.commitStop(n.clock.stopTime??this.o.now(),!0);break}case"transport":this.leader&&(n.action==="start"?this.gated(o=>{this.leader&&this.decideStart(o)})||this.decideStart():(this.startWaits++,this.decideStop(n.all??!1)));break;case"tempo":this.leader&&this.decideTempo(n.bpm,n.atBeat,n.rampBeats);break;case"swing":this.leader&&this.o.setSwing&&(this.o.setSwing(Math.min(ko,Math.max(wo,n.swing))),this.broadcastState());break;case"snapshot":for(const o of[...this.snapshotListeners])o(n);break;case"ping":this.send({type:"pong",id:n.id,receivedAt:this.o.now()});break}for(const o of[...this.messageListeners])o(n)}}outranked(){if(!this.caps.canLead)return!0;for(const t of this.peers.values())if(t.capabilities.canLead&&t.capabilities.prefersLeader&&!this.caps.prefersLeader)return!0;return!1}elect(){if(!this.channel)return;const t=this.outranked();if(this.locks){if(t){if(this.yielding=!0,this.lockAbort?.abort(),this.lockAbort=null,this.releaseLock){const r=this.releaseLock;this.releaseLock=null,r()}return}if(this.yielding=!1,this.releaseLock||this.lockAbort)return;const i=new AbortController;this.lockAbort=i,this.locks.request(km,{signal:i.signal},()=>(this.lockAbort=null,!this.channel||this.yielding?Promise.resolve():new Promise(r=>{this.releaseLock=()=>{this.setLeader(!1),r()},this.setLeader(!0)}))).catch(()=>{}).finally(()=>{this.lockAbort===i&&(this.lockAbort=null),this.channel&&!this.releaseLock&&!this.lockAbort&&!this.yielding&&queueMicrotask(()=>this.elect())});return}if(this.grace)return;const n=(i,r,l)=>[i?0:1,r,l];let a=n(this.caps.prefersLeader,this.joinedAt,this.id),o=this.caps.canLead?this.id:null;for(const i of this.peers.values()){if(!i.capabilities.canLead)continue;const r=n(i.capabilities.prefersLeader,i.joinedAt,i.id);(o===null||r[0]<a[0]||r[0]===a[0]&&(r[1]<a[1]||r[1]===a[1]&&r[2]<a[2]))&&(a=r,o=i.id)}this.setLeader(o===this.id)}outranks(t){const n=this.peers.get(t);if(!n)return this.id<t;const a=[this.caps.prefersLeader?0:1,this.joinedAt],o=[n.capabilities.prefersLeader?0:1,n.joinedAt];return a[0]!==o[0]?a[0]<o[0]:a[1]!==o[1]?a[1]<o[1]:this.id<t}knownLeader(){return[...this.peers.values()].some(t=>t.leader)}becomeLeaderIfAlone(){!this.peers.size&&!this.locks&&this.caps.canLead&&this.setLeader(!0)}setLeader(t){if(t!==this.leader){this.leader=t,t&&(this.term+=1,this.broadcastState());for(const n of[...this.roleListeners])n(t?"leader":"follower");this.beat()}}beat(){if(!this.channel)return;const t=this.o.now();let n=!1;for(const a of[...this.peers.values()]){const o=(a.hidden?this.o.hiddenPeerTimeoutMs:this.o.peerTimeoutMs)/1e3;t-a.lastSeen>o&&(this.peers.delete(a.id),this.lastSeq.delete(a.id),n=!0)}n&&(this.emitPeers(),this.elect()),this.sendHeartbeat()}sendHeartbeat(){this.send({type:"heartbeat",app:this.o.app,leader:this.leader,audio:this.o.audio(),hidden:this.o.hidden(),outputLatencyMs:this.o.outputLatencyMs(),joinedAt:this.joinedAt,capabilities:this.caps})}emitPeers(){this.syncHeartbeat();const t=[...this.peers.values()];for(const n of[...this.peerListeners])n(t)}syncHeartbeat(){const t=!!this.channel&&this.peers.size>0;t&&!this.heartbeat?this.heartbeat=setInterval(()=>this.beat(),this.o.heartbeatMs):!t&&this.heartbeat&&(clearInterval(this.heartbeat),this.heartbeat=null)}get beating(){return this.heartbeat!==null}send(t){this.channel&&this.channel.postMessage(Mm(t,this.id,this.term,++this.seq,this.o.now()))}}const Tm="modulepreload",Lm=function(e){return"/lucy/"+e},ec={},Cm=function(t,n,a){let o=Promise.resolve();if(n&&n.length>0){let r=function(d){return Promise.all(d.map(u=>Promise.resolve(u).then(p=>({status:"fulfilled",value:p}),p=>({status:"rejected",reason:p}))))};document.getElementsByTagName("link");const l=document.querySelector("meta[property=csp-nonce]"),c=l?.nonce||l?.getAttribute("nonce");o=r(n.map(d=>{if(d=Lm(d),d in ec)return;ec[d]=!0;const u=d.endsWith(".css"),p=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${d}"]${p}`))return;const f=document.createElement("link");if(f.rel=u?"stylesheet":Tm,u||(f.as="script"),f.crossOrigin="",f.href=d,c&&f.setAttribute("nonce",c),document.head.appendChild(f),u)return new Promise((m,g)=>{f.addEventListener("load",m),f.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${d}`)))})}))}function i(r){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=r,window.dispatchEvent(l),!l.defaultPrevented)throw r}return o.then(r=>{for(const l of r||[])l.status==="rejected"&&i(l.reason);return t().catch(i)})};var Nm=[[.125,"1/32"],[.25,"1/16"],[.5,"1/8"],[.75,"1/8 dotted"],[1,"1/4"],[1.5,"1/4 dotted"],[2,"1/2"]],Es=[.25,.5,.75,1,1.5,2],Fm=4.9,re={cutoff:{pow:[2e4,150/2e4],div:100,round:!0,zeroNull:!0},hpHz:{pow:[20,100],div:100,round:!0,zeroNull:!0},hpQ:{pow:[.7071,8/.7071],div:100,fixed:3},bpHz:{pow:[100,80],div:100,round:!0},bpQ:{pow:[.4,20],div:100,fixed:2},midHz:{pow:[200,25],div:100,round:!0},eqQ:{pow:[.3,20],div:100,fixed:2},ratio:{pow:[1,20],div:100,fixed:2},rate:{pow:[.05,200],div:100,fixed:3},driveTone:{exp2:[500,5],div:99,round:!0},delayTone:{exp2:[800,4],div:99,round:!0},hallTone:{exp2:[1500,3.7],div:100,round:!0},crunchRate:{pow:[4e3,44100/4e3],div:100,round:!0}},ut={fmt:"wet"},pe={fmt:"pct"},Xt={fmt:"db"},ro={fmt:"signedPct"},On={fmt:"num",suffix:" ms"},G={div:100};function C(e,t,n,a,o,i,r,l){var c={key:e,label:t,min:n,max:a,default:o,step:1,k:i,unit:null,format:r};if(l)for(var d in l)c[d]=l[d];return c}function Ce(e){return e.map(function(t){return{value:t[0],label:t[1]}})}var Ea=[{type:"lowpass",label:"Low-pass filter",hidden:!0,dials:[C("cutoff","Cutoff",0,100,0,1,{fmt:"hz",law:re.cutoff,astrid:!0,zero:"open"})]},{type:"highpass",label:"High-pass filter",hidden:!0,dials:[C("cutoff","Cutoff",0,100,0,1,{fmt:"hz",law:re.hpHz,astrid:!0,zero:"off"}),C("q","Resonance",0,100,0,2,{fmt:"q",law:re.hpQ},{dsp:{law:re.hpQ}})]},{type:"bandpass",label:"Band-pass filter",hidden:!0,dials:[C("centre_hz","Centre",0,100,53,1,{fmt:"hz",law:re.bpHz,astrid:!0},{dsp:{law:re.bpHz}}),C("q","Q",0,100,0,2,{fmt:"q",law:re.bpQ},{dsp:{law:re.bpQ}}),C("mix","Mix",0,100,100,3,ut,{dsp:G,unit:"%"})]},{type:"delay",label:"Delay",fixed:!0,tempoSynced:!0,dials:[C("delay_beats","Timing",.125,2,.75,1,{fmt:"tempoMs"},{step:null,unit:"beats",options:Ce(Nm),overriddenBy:"beats_free",tempoSynced:!0}),C("feedback","Feedback",0,90,35,2,pe,{dsp:G,unit:"%"}),C("mix","Wet/dry",0,100,0,3,ut,{dsp:G,unit:"%",astridKey:"wet"}),C("tone","Tone",0,100,100,4,{fmt:"hz",law:re.delayTone,offAt:100},{dsp:{div:99},more:!0}),C("low_cut","Low cut",0,1e3,0,5,{fmt:"hz",zero:"off"},{unit:"Hz",curve:"log",more:!0}),C("mode","Mode",0,1,0,6,{fmt:"option"},{step:null,options:Ce([[0,"Insert"],[1,"Send"]]),more:!0}),C("send","Send",0,100,100,7,pe,{dsp:G,unit:"%",more:!0}),C("mod_send","Accent → send",-100,100,0,8,ro,{dsp:G,unit:"%",more:!0}),C("beats_free","Free time",0,2,0,9,{fmt:"freeBeats"},{step:.001,exact:!0,minOn:.125,unit:"beats",tempoSynced:!0,more:!0}),C("pingpong","Ping-pong",0,1,0,10,{fmt:"option"},{step:null,options:Ce([[0,"Off"],[1,"On"]]),more:!0}),C("offset","Offset",0,100,0,11,{fmt:"offsetMs"},{dsp:G,unit:"%",tempoSynced:!0,more:!0}),C("width","Width",0,200,100,12,pe,{dsp:{div:100,add:-1},unit:"%",more:!0})]},{type:"plate",label:"Reverb",fixed:!0,dials:[C("predelay","Pre-delay",0,200,0,1,On,{dsp:{div:1e3},unit:"ms"}),C("size","Size",0,100,50,2,{fmt:"fixed",div:100,add:.5,digits:2,suffix:"×"},{dsp:G,unit:"%"}),C("decay","Decay",0,100,50,3,pe,{dsp:G,unit:"%"}),C("damping","Damping",0,100,0,4,pe,{dsp:G,unit:"%"}),C("mix","Mix",0,100,0,5,ut,{dsp:G,unit:"%"})]},{type:"hall",label:"Hall",own:!0,dials:[C("size","Size",0,100,60,1,pe,{dsp:G,unit:"%"}),C("decay","Decay",5,120,35,2,{fmt:"fixed",div:10,add:0,digits:1,suffix:" s"},{dsp:{div:10},unit:"s"}),C("predelay","Pre-delay",0,250,20,3,On,{dsp:{div:1e3},unit:"ms"}),C("tone","Tone",0,100,60,4,{fmt:"hz",law:re.hallTone,astrid:!0},{dsp:{law:re.hallTone}}),C("mix","Mix",0,100,25,5,ut,{dsp:G,unit:"%"}),C("low_cut","Low cut",0,1e3,120,6,{fmt:"hz",zero:"off"},{unit:"Hz",curve:"log",more:!0}),C("width","Width",0,100,100,7,pe,{dsp:G,unit:"%",more:!0}),C("motion","Motion",0,100,30,8,pe,{dsp:G,unit:"%",more:!0})]},{type:"ensemble",label:"Ensemble",own:!0,dials:[C("rate","Rate",0,100,35,1,{fmt:"rate",law:re.rate},{dsp:{law:re.rate}}),C("depth","Depth",0,100,60,2,pe,{dsp:G,unit:"%"}),C("width","Width",0,100,80,3,pe,{dsp:G,unit:"%"}),C("mix","Mix",0,100,50,4,ut,{dsp:G,unit:"%"}),C("voices","Voices",3,6,3,5,{fmt:"option"},{step:null,options:Ce([[3,"3"],[6,"6"]]),more:!0}),C("vibrato","Vibrato",0,100,20,6,pe,{dsp:G,unit:"%",more:!0})]},{type:"gate",label:"Gate",own:!0,tempoSynced:!0,pattern:!0,dials:[C("rate","Rate",4,16,4,1,{fmt:"option"},{step:null,options:Ce([[4,"1/4"],[8,"1/8"],[16,"1/16"],[12,"1/8T"]])}),C("swing","Swing",0,100,0,3,pe,{dsp:G,unit:"%"}),C("depth","Depth",0,100,90,4,pe,{dsp:G,unit:"%"}),C("mix","Mix",0,100,100,5,ut,{dsp:G,unit:"%"}),C("steps","Steps",8,16,8,2,{fmt:"option"},{step:null,options:Ce([[8,"8"],[16,"16"]]),more:!0}),C("mode","Mode",0,1,0,6,{fmt:"option"},{step:null,options:Ce([[0,"Volume"],[1,"Filter"]]),more:!0}),C("smooth","Smooth",1,20,4,7,On,{unit:"ms",more:!0}),C("spread","Spread",0,100,0,8,pe,{dsp:G,unit:"%",more:!0}),C("res","Resonance",0,100,20,9,pe,{dsp:G,unit:"%",more:!0})]},{type:"crunch",label:"Crunch",own:!0,note:"Rate with no filter, then Bits: the S950 / SP-1200 grit.",dials:[C("rate","Rate",0,100,78,1,{fmt:"khz",law:re.crunchRate},{step:.1,dsp:{law:re.crunchRate}}),C("bits","Bits",4,16,12,2,{fmt:"num",suffix:"-bit"},{unit:"bits"}),C("hold","Steps",0,1,0,3,{fmt:"option"},{step:null,options:Ce([[0,"Hard"],[1,"Smooth"]]),more:!0})]},{type:"flanger",label:"Flanger",dials:[C("rate","Rate",0,100,26,1,{fmt:"rate",law:re.rate},{dsp:{law:re.rate}}),C("depth","Depth",0,100,70,2,pe,{dsp:G,unit:"%"}),C("feedback","Feedback",-90,90,50,3,ro,{dsp:G,unit:"%"}),C("mix","Mix",0,100,50,4,ut,{dsp:G,unit:"%"})]},{type:"chorus",label:"Chorus",dials:[C("rate","Rate",0,100,52,1,{fmt:"rate",law:re.rate},{dsp:{law:re.rate}}),C("depth","Depth",0,100,50,2,pe,{dsp:G,unit:"%"}),C("spread","Spread",0,100,70,3,pe,{dsp:G,unit:"%"}),C("mix","Mix",0,100,40,4,ut,{dsp:G,unit:"%"})]},{type:"phaser",label:"Phaser",dials:[C("rate","Rate",0,100,39,1,{fmt:"rate",law:re.rate},{dsp:{law:re.rate}}),C("depth","Depth",0,100,70,2,pe,{dsp:G,unit:"%"}),C("stages","Stages",4,8,6,3,{fmt:"stages"},{step:null,options:Ce([[4,"4"],[6,"6"],[8,"8"]])}),C("feedback","Feedback",0,90,30,4,pe,{dsp:G,unit:"%"}),C("mix","Mix",0,100,50,5,ut,{dsp:G,unit:"%"})]},{type:"eq",label:"EQ",note:"Drag a dot: up and down for gain, sideways for frequency, the wheel for Q.",fold:"Values",dials:[C("low_db","Low",-18,18,0,1,Xt,{unit:"dB"}),C("mid_db","Mid",-18,18,0,2,Xt,{unit:"dB"}),C("mid_hz","Mid at",0,100,50,3,{fmt:"hz",law:re.midHz,astrid:!0},{dsp:{law:re.midHz}}),C("mid_q","Mid Q",0,100,40,5,{fmt:"q",law:re.eqQ},{dsp:{law:re.eqQ}}),C("high_db","High",-18,18,0,4,Xt,{unit:"dB"}),C("low_hz","Low at",30,600,150,6,{fmt:"hz",astrid:!0},{unit:"Hz",curve:"log",more:!0}),C("lm_db","Low-mid",-18,18,0,8,Xt,{unit:"dB",more:!0}),C("lm_hz","Low-mid at",60,1500,400,9,{fmt:"hz",astrid:!0},{unit:"Hz",curve:"log",more:!0}),C("lm_q","Low-mid Q",0,100,40,10,{fmt:"q",law:re.eqQ},{dsp:{law:re.eqQ},more:!0}),C("hm_db","High-mid",-18,18,0,11,Xt,{unit:"dB",more:!0}),C("hm_hz","High-mid at",800,12e3,3500,12,{fmt:"hz",astrid:!0},{unit:"Hz",curve:"log",more:!0}),C("hm_q","High-mid Q",0,100,40,13,{fmt:"q",law:re.eqQ},{dsp:{law:re.eqQ},more:!0}),C("high_hz","High at",2e3,16e3,6e3,7,{fmt:"hz",astrid:!0},{unit:"Hz",curve:"log",more:!0})]},{type:"drive",label:"Drive",fixed:!0,dials:[C("drive_db","Drive",0,24,0,1,{fmt:"db",zero:"clean"},{unit:"dB",stepWhen:[{key:"curve",value:1,step:.1}]}),C("output_db","Output",-12,12,0,2,Xt,{unit:"dB"}),C("mix","Mix",0,100,100,3,ut,{dsp:G,unit:"%"}),C("curve","Curve",0,1,0,4,{fmt:"option"},{step:null,options:Ce([[0,"Smooth"],[1,"Acid"]]),more:!0}),C("tone","Tone",0,100,100,5,{fmt:"hz",law:re.driveTone,offAt:100},{dsp:{div:99},more:!0}),C("bias","Bias",0,100,0,8,pe,{dsp:G,unit:"%",more:!0}),C("mod_drive","Accent → drive",-100,100,0,6,ro,{dsp:G,unit:"%",more:!0}),C("mod_tone","Accent → tone",-100,100,0,7,ro,{dsp:G,unit:"%",more:!0})]},{type:"compressor",label:"Compressor",dials:[C("threshold_db","Threshold",-60,0,0,1,Xt,{unit:"dB"}),C("ratio","Ratio",0,100,0,2,{fmt:"ratio",law:re.ratio},{dsp:{law:re.ratio}}),C("attack_ms","Attack",1,100,10,3,On,{unit:"ms"}),C("release_ms","Release",10,1e3,150,4,On,{unit:"ms"}),C("makeup_db","Makeup",0,24,0,5,Xt,{unit:"dB"})]},{type:"width",label:"Width",note:"A mono sound has no sides, so width leaves it as it is.",dials:[C("width","Width",0,200,100,1,pe,{dsp:G,unit:"%"}),C("balance","Balance",-100,100,0,2,{fmt:"balance"},{dsp:G})]},{type:"panner",label:"Panner",source:!0,note:"Moves the sound between left and right.",dials:[C("shape","Shape",0,3,0,2,{fmt:"option"},{step:null,options:Ce([[0,"Sine"],[1,"Triangle"],[2,"Square, smoothed"],[3,"Random, smooth"]])}),C("rate","Rate",10,1e4,100,3,{fmt:"panRate"},{dsp:{div:1e3},unit:"Hz",taper:"rate"}),C("sync","Sync",0,128,0,4,{fmt:"option"},{step:null,unit:"beats",tempoSynced:!0,options:Ce([[0,"Off"],[.25,"1/16"],[.5,"1/8"],[1,"1/4"],[2,"1/2"],[4,"1 bar"],[8,"2 bars"],[16,"4 bars"],[32,"8 bars"],[64,"16 bars"],[128,"32 bars"]])}),C("depth","Depth",0,100,60,5,pe,{dsp:G,unit:"%"}),C("centre","Centre",-100,100,0,6,{fmt:"balance"},{dsp:G}),C("phase","Phase",0,360,0,7,{fmt:"num",suffix:"°"},{dsp:{div:360},more:!0,astridMore:!0}),C("smooth","Smooth",1,500,20,8,On,{dsp:{div:1e3},unit:"ms",more:!0,astridMore:!0}),C("stereo","Stereo in",0,1,0,9,{fmt:"option"},{step:null,options:Ce([[0,"Move"],[1,"Balance"]]),more:!0,astridMore:!0})]},{type:"filter",label:"Filter",source:!0,note:"The VCF's filters, on the whole sound.",dials:[C("type","Type",0,2,0,2,{fmt:"option"},{step:null,options:Ce([[0,"Low pass"],[1,"High pass"],[2,"Band pass"]])}),C("cutoff","Cutoff",20,2e4,2e3,4,{fmt:"filterHz"},{unit:"Hz",taper:"freq"}),C("resonance","Resonance",1,200,10,5,{fmt:"fixed",div:10,add:0,digits:1,suffix:""},{dsp:{div:10}}),C("model","Model",0,3,1,3,{fmt:"option"},{step:null,options:Ce([[0,"Clean"],[1,"Ladder"],[2,"SVF"],[3,"Punch"]])}),C("shape","Shape",0,3,0,9,{fmt:"option"},{step:null,options:Ce([[0,"Sine"],[1,"Triangle"],[2,"Square, smoothed"],[3,"Random, smooth"]])}),C("rate","Rate",10,1e4,100,10,{fmt:"panRate"},{dsp:{div:1e3},unit:"Hz",taper:"rate"}),C("sync","Sync",0,128,0,11,{fmt:"option"},{step:null,unit:"beats",tempoSynced:!0,options:Ce([[0,"Off"],[.25,"1/16"],[.5,"1/8"],[1,"1/4"],[2,"1/2"],[4,"1 bar"],[8,"2 bars"],[16,"4 bars"],[32,"8 bars"],[64,"16 bars"],[128,"32 bars"]])}),C("depth","Depth",0,40,10,12,{fmt:"octaves"},{dsp:{div:10},unit:"oct"}),C("drive","Drive",0,100,0,6,pe,{unit:"%",more:!0,astridMore:!0}),C("morph","Morph",0,100,0,7,pe,{dsp:G,unit:"%",more:!0,astridMore:!0}),C("mix","Mix",0,100,100,8,ut,{dsp:G,unit:"%",more:!0,astridMore:!0})]}],zm=Ea.map(function(e){return e.type});Ea.filter(function(e){return!e.hidden}).sort(function(e,t){return e.label.localeCompare(t.label,"en",{sensitivity:"base"})}).map(function(e){return e.type});var Dm={reverb:"plate"},Ts={};function bu(e){return typeof e=="string"&&/^plugin:[a-z0-9]+(?:[.-][a-z0-9]+)*$/.test(e)&&e.length<=71}function Or(e){var t=Dm[e]||e;return zm.indexOf(t)>=0||typeof t=="string"&&Ts[t]?t:null}function Oe(e){for(var t=Or(e),n=0;n<Ea.length;n++)if(Ea[n].type===t)return Ea[n];return t&&Ts[t]?Ts[t]:null}function Rm(e,t){var n=Oe(e);if(!n)return null;for(var a=0;a<n.dials.length;a++)if(n.dials[a].key===t)return n.dials[a];return null}function gn(e,t){if(e.zeroNull&&t<=0)return null;var n=e.pow?e.pow[0]*Math.pow(e.pow[1],t/e.div):e.exp2[0]*Math.pow(2,e.exp2[1]*t/e.div);return e.fixed!==void 0?+n.toFixed(e.fixed):e.round?Math.round(n):n}function Bo(e,t){var n=e.dsp;if(!n)return t;if(n.div)return n.add?t/n.div+n.add:t/n.div;var a=gn(n.law,t);return a===null?0:a}function Gi(e,t){return Math.min(Fm,e*60/(t>0?t:120))}var tc=function(e){return e>0?"+":e<0?"−":""};function nc(e){return e==null?"open":e>=1e3?(e/1e3).toFixed(e>=1e4?0:1)+" kHz":e+" Hz"}function yu(e,t,n){var a=e.format,o;switch(a.fmt){case"db":return t===0&&a.zero?a.zero:tc(t)+Math.abs(t)+" dB";case"pct":return t+"%";case"wet":return t+"% wet";case"signedPct":return tc(t)+Math.abs(t)+"%";case"num":return t+a.suffix;case"fixed":return(a.add+t/a.div).toFixed(a.digits)+a.suffix;case"hz":return a.offAt!==void 0&&t>=a.offAt?"off":a.law?(o=gn(a.law,t),o===null?a.zero||"open":a.astrid?nc(o):o+" Hz"):t===0&&a.zero?a.zero:a.astrid?nc(t):t+" Hz";case"khz":return(gn(a.law,t)/1e3).toFixed(1)+" kHz";case"q":return"Q "+gn(a.law,t).toFixed(1);case"ratio":return gn(a.law,t).toFixed(1)+":1";case"rate":return o=gn(a.law,t),(o<1?o.toFixed(2):o<10?o.toFixed(1):o.toFixed(0))+" Hz";case"balance":return t===0?"centre":t<0?"L "+-t:"R "+t;case"stages":return t+" stages";case"option":for(var i=0;i<e.options.length;i++)if(e.options[i].value===t)return e.options[i].label;return String(t);case"tempoMs":return Math.round(Gi(t,n)*1e3)+" ms";case"offsetMs":return t===0?"off":"right +"+Math.round(Gi(.125*t/100,n)*1e3)+" ms";case"freeBeats":return t===0?"off":"free "+ +t.toFixed(3)+" beats · "+Math.round(Gi(t,n)*1e3)+" ms";case"filterHz":return t<1e3?Math.round(t)+" Hz":t<1e4?(t/1e3).toFixed(2)+" kHz":(t/1e3).toFixed(1)+" kHz";case"octaves":return"± "+(t/10).toFixed(1)+" oct";case"panRate":return o=t/1e3,(o<1?o.toFixed(2):o<10?o.toFixed(1):o.toFixed(0))+" Hz · "+(1/o<10?+(1/o).toFixed(1):Math.round(1/o))+" s"}return String(t)}var Bm=1,xi=["drive","delay","plate"];function qm(e){var t={};for(var n in e)n!=="format"&&(t[n]=e[n]);return t.format=function(a,o){return yu(e,a,o)},t}var Ta=xi.map(function(e){var t=Oe(e),n={type:e,label:t.label,dials:t.dials.map(qm)};return t.tempoSynced&&(n.tempoSynced=!0),n}),Pm={reverb:"plate"};function qo(e){var t=Pm[e]||e;return xi.indexOf(t)>=0?t:null}function $i(e){for(var t=qo(e),n=0;n<Ta.length;n++)if(Ta[n].type===t)return Ta[n];return null}function vu(e,t){var n=$i(e);if(!n)return null;for(var a=0;a<n.dials.length;a++)if(n.dials[a].key===t)return n.dials[a];return null}function sa(e,t){if(e.stepWhen&&t){for(var n=0;n<e.stepWhen.length;n++)if(t[e.stepWhen[n].key]===e.stepWhen[n].value)return e.stepWhen[n].step}return e.step}function Wt(e,t,n){if(typeof t!="number"||!isFinite(t))return e.default;if(e.options){for(var a=e.options[0].value,o=1;o<e.options.length;o++)Math.abs(e.options[o].value-t)<Math.abs(a-t)&&(a=e.options[o].value);return a}if(e.exact)return t>0?t<e.minOn?e.minOn:t>e.max?e.max:t:0;var i=n>0&&n<1?Math.round(1/n):1;return Math.max(e.min,Math.min(e.max,Math.round(t*i)/i))+0}function Om(){return{v:Bm,chain:Ta.map(function(e){var t={};return e.dials.forEach(function(n){t[n.key]=n.default}),{id:e.type,type:e.type,bypass:!0,dials:t}})}}function Im(e){return Es.reduce(function(t,n){return Math.abs(n-e)<Math.abs(t-e)?n:t},Es[0])}function Ki(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function _m(e){for(var t=Array.isArray(e)?e:Ki(e)&&Array.isArray(e.chain)?e.chain:[],n=Array.isArray(e),a=Om(),o={},i=[],r=0;r<t.length;r++){var l=t[r];if(Ki(l)){var c=qo(l.type);if(!c){typeof l.type=="string"&&i.push(l.type);continue}if(o[c]){i.push(c);continue}o[c]=!0;var d=a.chain[xi.indexOf(c)],u=Ki(l.dials)?l.dials:{};c==="delay"&&u.mix===void 0&&u.wet!==void 0&&(u=Object.assign({},u,{mix:u.wet})),d.bypass=n?l.bypass===!0:l.bypass!==!1,$i(c).dials.forEach(function(p){d.dials[p.key]=Wt(p,u[p.key])}),Hm(c,d.dials,u)}}return{state:a,dropped:i}}function Hm(e,t,n){for(var a=$i(e),o=0;o<a.dials.length;o++){var i=a.dials[o];i.stepWhen&&(t[i.key]=Wt(i,n&&typeof n[i.key]=="number"?n[i.key]:t[i.key],sa(i,t)))}}function Ls(e){return _m(e).state}function jm(e){return JSON.parse(JSON.stringify(e))}var Wm=28,Cs={drive:{bypass:0,drive_db:1,output_db:2,mix:3,curve:14,tone:15,mod_drive:16,mod_tone:17,bias:27},delay:{bypass:4,delay_beats:5,feedback:6,mix:7,tone:18,low_cut:19,mode:20,send:21,mod_send:22,beats_free:23,pingpong:24,offset:25,width:26},plate:{bypass:8,predelay:9,size:10,decay:11,damping:12,mix:13}};function Ns(e,t,n){if(t==="bypass")return n?0:1;var a=vu(e,t)||Um(e,t);return a?Bo(a,n):0}function Um(e,t){var n=Oe(e);if(!n)return null;for(var a=0;a<n.dials.length;a++)if(n.dials[a].key===t)return n.dials[a];return null}var Vm={};Ta.forEach(function(e){e.dials.forEach(function(t){Vm[e.type+"."+t.key]=t.format})});function Yi(e,t){var n=new Float64Array(Wm),a=Ls(e);return a.chain.forEach(function(o){var i=Cs[o.type];n[i.bypass]=o.bypass?0:1,Object.keys(o.dials).forEach(function(r){n[i[r]]=Ns(o.type,r,o.dials[r])})}),n}var ac={1:"It failed to start.",2:"It crashed while playing.",3:"It made bad numbers (NaN, infinity or runaway level).",4:"It crashed when a dial moved.",5:"Its code is not loaded.",6:"It got stuck in a loop, so it was stopped."},Gm=["hard","pump","swell","blip","glide"],wu=16;function Rt(e){for(var t=[],n=0;n<wu;n++)t.push(e[n%e.length]);return t}var Fs=[{name:"Ducker",note:"The four-on-the-floor duck: every beat dips and comes back.",dials:{rate:4,steps:8,swing:0,depth:90,mode:0},levels:Rt([100]),shapes:Rt([1])},{name:"Tide",note:"One slow breath a bar.",dials:{rate:8,steps:16,swing:0,depth:85,mode:0},levels:Rt([15,35,60,85,100,85,60,35]),shapes:Rt([4])},{name:"Stutter",note:"A sixteenth gate with gaps.",dials:{rate:16,steps:16,swing:0,depth:100,mode:0},levels:[100,0,100,100,0,100,0,100,100,0,100,100,0,100,100,0],shapes:Rt([0])},{name:"Lope",note:"Swung eighths, short hits.",dials:{rate:8,steps:16,swing:50,depth:100,mode:0},levels:Rt([100,55,85,40,100,55,85,70]),shapes:Rt([3])},{name:"Embers",note:"Each eighth swells and cuts; the bar fades.",dials:{rate:8,steps:8,swing:0,depth:100,mode:0},levels:Rt([100,85,70,60,50,40,30,20]),shapes:Rt([2])},{name:"Sieve",note:"Filter mode: sixteenths open a low-pass, a climb at the end of the bar.",dials:{rate:16,steps:16,swing:0,depth:85,mode:1,res:35},levels:[100,20,55,25,95,25,60,35,100,20,55,25,70,80,90,100],shapes:[3,3,3,3,3,3,3,3,3,3,3,3,0,0,0,0]}],Km="Ducker";function ku(e){for(var t=String(e||"").toLowerCase(),n=0;n<Fs.length;n++){var a=Fs[n];if(a.name.toLowerCase()===t)return{name:a.name,dials:Object.assign({},a.dials),pattern:{levels:a.levels.slice(),shapes:a.shapes.slice()}}}return null}function oc(e,t,n,a){return typeof e!="number"||!isFinite(e)?a:(e=Math.round(e),e<t?t:e>n?n:e)}function Ir(e){for(var t=Fs[0],n=e&&typeof e=="object"?e:{},a=Array.isArray(n.levels)?n.levels:[],o=Array.isArray(n.shapes)?n.shapes:[],i={levels:[],shapes:[]},r=0;r<wu;r++)i.levels.push(oc(a[r],0,100,t.levels[r])+0),i.shapes.push(oc(o[r],0,Gm.length-1,t.shapes[r])+0);return i}function Ym(e){var t=Ir(e),n=[],a,o,i;for(a=0;a<4;a++){for(i=0,o=3;o>=0;o--)i=i*101+t.levels[a*4+o];n.push([10+a,i])}for(a=0;a<2;a++){for(i=0,o=7;o>=0;o--)i=i*5+t.shapes[a*8+o];n.push([14+a,i])}return n}var Xn=[{id:"lfo",code:0,label:"Own LFO"},{id:"global:lfo1",code:1,label:"Global LFO 1",global:!0},{id:"global:lfo2",code:2,label:"Global LFO 2",global:!0},{id:"global:lfo3",code:3,label:"Global LFO 3",global:!0},{id:"global:lfo4",code:4,label:"Global LFO 4",global:!0}];(function(){for(var e=[],t=0;t<=48;t++)e.push((t?"L":"M")+(2+28*t/48).toFixed(2)+","+(9-6.5*Math.sin(2*Math.PI*t/48)).toFixed(2));return e.join(" ")})();var Xm=/^[a-z][a-z0-9:_.-]{0,39}$/;function Qm(e){return typeof e=="string"&&e!=="lfo"&&Xm.test(e)?e:void 0}function Zm(e){if(e==null||e==="lfo")return 0;for(var t=0;t<Xn.length;t++)if(Xn[t].id===e)return Xn[t].code;return-1}function Jm(e){for(var t=1;t<Xn.length;t++)if(Xn[t].code===e)return Xn[t].id}var eg=["sine","triangle","saw-up","saw-down","square","random-hold","random-smooth"],tg={off:0,bar:4,"1/2":2,"1/4":1,"1/8":.5,"1/16":.25,"1/32":.125,"1/8T":1/3,"1/16T":1/6};function ng(e){var t=e&&!Array.isArray(e)&&Array.isArray(e.lfos)?e.lfos:e;if(!Array.isArray(t))return null;for(var n=[],a=0;a<33;a++)n.push(0);n[0]=1;for(var o=0;o<4;o++){var i=t[o],r=1+8*o;!i||typeof i!="object"||(n[r]=Math.max(0,eg.indexOf(i.wave)),n[r+1]=i.mode==="sync"?1:0,n[r+2]=i.hz,n[r+3]=i.syncBeats,n[r+4]=tg[i.grid]||0,n[r+5]=typeof i.amount=="number"?i.amount:1,n[r+6]=typeof i.offset=="number"?i.offset:0)}return n}var Qn=[{id:"none",code:-1,label:"None"},{id:"lfo",code:0,label:"Own LFO"},{id:"global:lfo1",code:1,label:"Global LFO 1",global:!0},{id:"global:lfo2",code:2,label:"Global LFO 2",global:!0},{id:"global:lfo3",code:3,label:"Global LFO 3",global:!0},{id:"global:lfo4",code:4,label:"Global LFO 4",global:!0}],ag=/^[a-z][a-z0-9:_.-]{0,39}$/;function og(e){return typeof e=="string"&&e!=="none"&&ag.test(e)?e:void 0}function ig(e){if(e==null)return-1;for(var t=0;t<Qn.length;t++)if(Qn[t].id===e)return Qn[t].code;return-1}function sg(e){for(var t=1;t<Qn.length;t++)if(Qn[t].code===e)return Qn[t].id}function xu(e,t){return e==="filter"?og(t):Qm(t)}function rg(e,t){return e==="filter"?ig(t):Zm(t)}function lg(e,t){return e==="filter"?sg(t):Jm(t)}var cg=2,Po=3,ic=/^[A-Za-z0-9][A-Za-z0-9 _./:+-]{0,63}$/;function Pt(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}var dg=/^local:[A-Za-z0-9._@-]{1,200}$/,ug=/^\d+\.\d+\.\d+$/;function pg(e,t){var n=Pt(e)?e:{},a=t.slice(7),o={id:a,version:typeof n.version=="string"&&ug.test(n.version)?n.version:"0.0.0",url:"",name:a};return typeof n.url=="string"&&n.url.length<=2048&&(/^https?:\/\//.test(n.url)||dg.test(n.url))&&(o.url=n.url),typeof n.name=="string"&&n.name.trim()&&(o.name=n.name.trim().slice(0,40)),o}function $u(e){var t=e.plugin;return{id:t.id,version:t.version,url:t.url,name:e.label}}function hg(e){var t={},n=0;if(Pt(e))for(var a in e)n<16&&/^[a-z][a-z0-9_]{0,31}$/.test(a)&&typeof e[a]=="number"&&isFinite(e[a])&&(t[a]=e[a],n++);return t}function fg(e){return e.plugin?e.plugin.idBase:e.type}function _r(e,t){var n=Oe(e);if(!n)return null;var a={};(t||[]).forEach(function(d){d&&d.id&&(a[d.id]=!0)});for(var o=1,i=fg(n);a[i+"-"+o];)o++;var r={};n.dials.forEach(function(d){r[d.key]=d.default});var l={id:i+"-"+o,type:n.type,bypass:!1,dials:r};if(n.plugin&&(l.plugin=$u(n)),n.pattern){var c=ku(Km);Object.assign(l.dials,c.dials),l.pattern=c.pattern}return l}function mg(e){var t=Oe(e.type),n=/-(\d+)$/.exec(e.id||""),a=t?t.label:e.plugin&&e.plugin.name?e.plugin.name:e.type;return a+(n&&+n[1]>1?" "+n[1]:"")}function gg(e,t,n){var a=e.length-1,o=Math.max(0,Math.min(a,n));if(t<0||t>a||t===o)return e;var i=e.slice(),r=i.splice(t,1)[0];return i.splice(o,0,r),i}function bg(e){return typeof e=="number"&&isFinite(e)?Im(e):e}function sc(e,t,n){var a={};return e.dials.forEach(function(o){var i=t[o.key];i===void 0&&o.astridKey&&(i=t[o.astridKey]),n&&e.type==="delay"&&o.key==="delay_beats"&&(i=bg(i)),a[o.key]=e.plugin?Wt(o,i,o.step):Wt(o,i)}),e.dials.forEach(function(o){o.stepWhen&&(a[o.key]=Wt(o,typeof t[o.key]=="number"?t[o.key]:a[o.key],sa(o,a)))}),a}function yg(e,t){if(!(typeof t!="number"||!isFinite(t))){var n=e.dsp;if(!n)return t;if(n.div)return Math.round((n.add?t-n.add:t)*n.div*1e6)/1e6;for(var a=e.min,o=1/0,i=e.min;i<=e.max;i++){var r=gn(n.law,i),l=r===null?1/0:Math.abs(r-t);l<o&&(o=l,a=i)}return a}}var vg={rate:"rate_hz"},wg={rate:"rate_hz",sync:"sync_beats",smooth:"smooth_s"},kg={cutoff:"cutoff_hz",rate:"rate_hz",sync:"sync_beats",depth:"depth_oct"};function xg(e,t,n,a){var o={};return e.dials.forEach(function(i){if(!(i.more&&!i.astridMore)){var r=i.astridKey||(e.type==="panner"?wg[i.key]:e.type==="filter"?kg[i.key]:vg[i.key])||i.key;o[i.key]=yg(i,t[r])}}),e.type==="eq"&&t.low_hz==null&&t.high_hz==null&&t.mid_q==null&&n.push(a+": EQ from before 2026-10-21 (first voicing) loads as the current one"),o}function $g(e,t){var n=t>0?Math.floor(t):Po,a=[],o=[],i=[],r=!1,l=!1;Array.isArray(e)?(i=e,l=!0):Pt(e)&&Array.isArray(e.chain)&&(i=e.chain,r=e.v===1,l=e.schema===2);for(var c=[],d=0;d<i.length;d++){var u=i[d];if(Pt(u)&&!(u.type==="limiter"||u.fixed===!0)){var p=Or(u.type),f=p&&Oe(p);if(!f&&!r&&bu(u.type)){if(c.length>=n){a.push(u.id||u.type);continue}for(var m=pg(u.plugin,u.type),g=m.id.split(".").pop(),b=1;c.some(function(w){return w.id===g+"-"+b});)b++;var h=typeof u.id=="string"&&ic.test(u.id)&&!c.some(function(w){return w.id===u.id})?u.id:g+"-"+b;c.push({id:h,type:u.type,bypass:u.bypass===!0,dials:hg(u.dials),plugin:m});continue}if(!f||r&&["drive","delay","plate"].indexOf(p)<0){typeof u.type=="string"&&a.push(u.type);continue}if(c.length>=n){a.push(u.id||p);continue}var y;Pt(u.params)&&!Pt(u.dials)?y=sc(f,xg(f,u.params,o,u.id||p),l):y=sc(f,Pt(u.dials)?u.dials:{},l);var v=_r(p,c),k=typeof u.id=="string"&&ic.test(u.id)&&!c.some(function(w){return w.id===u.id})?u.id:v.id,A=r?u.bypass!==!1:u.bypass===!0,L={id:r?v.id:k,type:p,bypass:A,dials:y};if(f.plugin&&(L.plugin=$u(f)),f.pattern&&(L.pattern=Ir(u.pattern)),f.source){var x=Pt(u.params)&&!Pt(u.dials)?lg(p,Math.round(+u.params.source)):xu(p,u.source);x&&(L.source=x)}c.push(L)}}return{state:{v:cg,chain:c},dropped:a,notes:o}}function La(e,t){return $g(e,t).state}function $t(e){var t=Oe(e.type),n=[[0,e.bypass?0:1]];return t&&(t.dials.forEach(function(a){n.push([a.k,Bo(a,e.dials[a.key])])}),t.pattern&&(n=n.concat(Ym(e.pattern))),t.source&&n.push([1,rg(t.type,e.source)])),n}function Mg(e){var t=La(e,8),n=[],a=t.chain.filter(function(o){if(o.plugin)return n.push(o.id+": ASTRID has no plugins"),!1;var i=Oe(o.type);return i&&i.own?(n.push(o.id+": ASTRID has no "+i.label),!1):!0}).map(function(o,i){var r=Oe(o.type),l={};i>=Po&&n.push(o.id+": ASTRID keeps three hacks"),r.dials.forEach(function(d){var u=o.dials[d.key];if(d.more&&!d.astridMore){u!==d.default&&n.push(o.id+"."+d.key);return}d.key==="delay_beats"&&Es.indexOf(u)<0&&n.push(o.id+".delay_beats"),l[d.astridKey||d.key]=u});var c={id:o.id,type:o.type,bypass:o.bypass,dials:l};return o.source&&(c.source=o.source),c});return{hacks:a,lossy:n}}var Ag=18,Mu=6.283185307179586;function Mi(e,t,n){return e<t?t:e>n?n:e}function Sg(e,t,n,a,o){var i=Math.pow(10,n/40),r=Mu*t/o,l=Math.cos(r),c=Math.sin(r),d,u,p,f,m,g,b,h;if(e===0||e===2){b=c/2*Math.SQRT2,h=2*Math.sqrt(i)*b;var y=e===0?1:-1;d=i*(i+1-y*(i-1)*l+h),u=y*2*i*(i-1-y*(i+1)*l),p=i*(i+1-y*(i-1)*l-h),f=i+1+y*(i-1)*l+h,m=-y*2*(i-1+y*(i+1)*l),g=i+1+y*(i-1)*l-h}else b=c/(2*a),d=1+b*i,u=-2*l,p=1-b*i,f=1+b/i,m=-2*l,g=1-b/i;return[d/f,u/f,p/f,m/f,g/f]}function Eg(e,t,n){var a=Mu*t/n,o=Math.cos(a),i=Math.sin(a),r=Math.cos(2*a),l=Math.sin(2*a),c=e[0]+e[1]*o+e[2]*r,d=-(e[1]*i+e[2]*l),u=1+e[3]*o+e[4]*r,p=-(e[3]*i+e[4]*l);return 10*Math.log10((c*c+d*d)/(u*u+p*p))}var rc={};function Et(e){return rc[e]||(rc[e]=Rm("eq",e))}function tn(e,t){var n=Et(t),a=e&&typeof e[t]=="number"&&isFinite(e[t])?e[t]:n.default;return Mi(a,n.min,n.max)}function Au(e){var t=function(n,a){return{id:n,kind:1,hz:Bo(Et(a+"_hz"),tn(e,a+"_hz")),db:tn(e,a+"_db"),q:Bo(Et(a+"_q"),tn(e,a+"_q"))}};return[{id:"low",kind:0,hz:tn(e,"low_hz"),db:tn(e,"low_db"),q:Math.SQRT1_2},t("lowmid","lm"),t("mid","mid"),t("highmid","hm"),{id:"high",kind:2,hz:tn(e,"high_hz"),db:tn(e,"high_db"),q:Math.SQRT1_2}]}var Oo={low:{db:"low_db",hz:"low_hz"},lowmid:{db:"lm_db",hz:"lm_hz",q:"lm_q"},mid:{db:"mid_db",hz:"mid_hz",q:"mid_q"},highmid:{db:"hm_db",hz:"hm_hz",q:"hm_q"},high:{db:"high_db",hz:"high_hz"}},Tg=["low_db","low_hz","lm_db","lm_hz","lm_q","mid_db","mid_hz","mid_q","hm_db","hm_hz","hm_q","high_db","high_hz"];function Lg(e,t,n){for(var a=Au(e),o=n.length,i=new Float64Array(o),r=[],l=t/2,c=0;c<a.length;c++){var d=a[c],u=new Float64Array(o);if(d.db!==0)for(var p=Sg(d.kind,d.hz,d.db,d.q,t),f=0;f<o;f++){var m=n[f]<l?n[f]:l*.9999;u[f]=Eg(p,m,t),i[f]+=u[f]}r.push(u)}return{total:i,bands:r}}function Cg(e){var t=Et("mid_hz").dsp.law;return Mi(t.div*Math.log(e/t.pow[0])/Math.log(t.pow[1]),0,100)}function Ng(e){var t=Et("mid_q").dsp.law;return Mi(t.div*Math.log(e/t.pow[0])/Math.log(t.pow[1]),0,100)}function Fg(e,t){return e==="mid_hz"?Cg(t):t}var zg={low:"Low",lowmid:"Low-mid",mid:"Mid",highmid:"High-mid",high:"High"};function Dg(e,t,n){var a=[];function o(r,l){var c=Et(r),d=c.step||1;l=Mi(Math.round(l/d)*d,c.min,c.max),l===0&&(l=0),l!==tn(e,r)&&a.push([r,l])}var i=Oo[t];return i&&(typeof n.db=="number"&&o(i.db,n.db),typeof n.hz=="number"&&n.hz>0&&o(i.hz,Fg(i.hz,n.hz)),i.q&&typeof n.q=="number"&&n.q>0&&o(i.q,Ng(n.q))),a}function Rg(e){var t=Oo[e],n=t?[t.db,t.hz].concat(t.q?[t.q]:[]):[];return n.map(function(a){return[a,Et(a).default]})}var lo=typeof WeakMap=="function"?new WeakMap:null;function Bg(e){var t=e&&e.output;if(!t||!t.context||typeof t.context.createAnalyser!="function")return null;var n=lo&&lo.get(e);return n||(n={node:null,users:0,handle:null},n.handle={open:function(){return e.status==="disposed"?null:(n.node||(n.node=t.context.createAnalyser(),n.node.fftSize=4096,n.node.smoothingTimeConstant=.8,n.node.minDecibels=-110,n.node.maxDecibels=0),n.users++===0&&t.connect(n.node),n.node)},close:function(){if(n.users!==0&&--n.users===0&&n.node)try{t.disconnect(n.node)}catch{}}},lo&&lo.set(e,n)),n.handle}function qg(e,t,n){var a=n||{},o={};Tg.forEach(function(u){var p=e&&typeof e.getParam=="function"?e.getParam(t,u):void 0;o[u]=typeof p=="number"?p:Et(u).default});var i=e&&e.output&&e.output.context,r=a.sampleRate||i&&i.sampleRate||48e3,l=a.help||{},c=Au(o).map(function(u){var p=(u.db>0?"+":u.db<0?"−":"")+Math.abs(u.db)+" dB",f=u.hz>=1e3?(u.hz/1e3).toFixed(u.hz>=1e4?0:1)+" kHz":Math.round(u.hz)+" Hz";return{id:u.id,label:zg[u.id],kind:u.kind===0?"lowshelf":u.kind===1?"peak":"highshelf",hz:u.hz,db:u.db,q:u.q,moveHz:!0,moveQ:u.kind===1,minHz:u.id==="mid"?200:Et(Oo[u.id].hz).min,maxHz:u.id==="mid"?5e3:Et(Oo[u.id].hz).max,minQ:.3,maxQ:6,valueText:u.kind===1?p+" at "+f+", Q "+u.q.toFixed(1):p+(u.id==="low"?", shelf below ":", shelf above ")+f,help:l[u.id]}}),d=function(u){for(var p=0;p<u.length;p++)a.set(u[p][0],u[p][1])};return{type:"eqGraph",id:a.id,label:a.label||"EQ curve",range:Ag,sampleRate:r,on:a.on!==!1,bands:c,help:l.graph,response:function(u){return Lg(o,r,u)},spectrum:a.spectrum===!1?void 0:Bg(e)||void 0,onBand:function(u,p){d(Dg(o,u,p))},onReset:function(u){d(Rg(u).filter(function(p){return p[1]!==o[p[0]]}))}}}var Pg="nc-fx@1",Og=600,Ig=256,_g=8,ba=typeof WeakMap=="function"?new WeakMap:null;function Hg(e,t){var n=ba&&ba.get(e);return n||(n=(async function(){if(!e||!e.audioWorklet)throw new Error("nc-fx: AudioWorklet is not available in this context");if(t){await e.audioWorklet.addModule(String(t));return}var a=(await Cm(async()=>{const{default:i}=await import("./worklet-source-D0sWGa7z.js");return{default:i}},[])).default,o=URL.createObjectURL(new Blob([a],{type:"text/javascript"}));try{await e.audioWorklet.addModule(o)}finally{URL.revokeObjectURL(o)}})(),ba&&(ba.set(e,n),n.catch(function(){ba.delete(e)})),n)}function Qt(e,t){return typeof e=="number"&&isFinite(e)?e:t}function Su(e,t,n,a){var o=Math.min(400,Math.max(20,Qt(t.bpm,120))),i=[],r=t.limiter==="soft"||t.limiter==="lookahead"?t.limiter:"off",l=t.bypassMode==="hold"?"hold":"run",c=Qt(t.preGain,1),d=Math.max(0,Qt(t.crossfade,.012)),u=Qt(t.maxDelaySeconds,void 0),p=e.createGain(),f=e.createGain(),m=e.createGain(),g=e.createGain(),b=null;t.modInput===!0&&(b=e.createGain(),b.channelCount=1,b.channelCountMode="explicit",b.channelInterpretation="discrete"),g.gain.value=0,p.connect(m),m.connect(f),g.connect(f);var h={node:null,status:"loading",error:null,disposed:!1,listeners:[],bpm:o,mUsers:0,lv:null,lvAt:0,clk:null},y=n(o);h.post=function(x){h.node?h.node.port.postMessage(x):h.disposed||(i.length>=Ig&&(i=a().concat([{t:"tempo",bpm:h.bpm,when:0}]),h.mUsers>0&&i.push({t:"meter",on:!0})),i.push(x))};function v(x){var w=i.map(function(M){var S=Object.assign({},M);return S.when>x||(S.when=0,S.t!=="clear"&&(S.snap=!0)),S});return i=[],w}h.emit=function(x){for(var w=0;w<h.listeners.length;w++)try{h.listeners[w](x)}catch(M){typeof console<"u"&&console.error(M)}},h.whenOf=function(x){return typeof x=="number"&&isFinite(x)&&x>0?x:0};var k=!1;h.tooFar=function(x){return typeof x=="number"&&x>e.currentTime+Og?(!k&&typeof console<"u"&&(k=!0,console.warn("nc-fx: ignoring a time "+Math.round(x-e.currentTime)+" s ahead of AudioContext time; convert clock times with toContextTime() (see followClock)")),!0):!1};var A=Hg(e,t.moduleUrl).then(function(){if(!h.disposed){var x=Object.assign({bpm:o,bypassMode:l,limiter:r,preGain:c,maxDelaySeconds:u},y);x.pending=v(e.currentTime),h.node=new AudioWorkletNode(e,Pg,{numberOfInputs:b?2:1,numberOfOutputs:1,outputChannelCount:[2],channelCount:2,channelCountMode:"explicit",channelInterpretation:"speakers",processorOptions:x}),h.node.port.onmessage=function(M){var S=M.data;if(S&&S.t==="lv"&&h.mUsers>0)h.lv=S.d,h.lvAt=lc();else if(S&&S.t==="clk"&&S.d)h.clk={beat:S.d[0],frame:S.d[1],perFrame:S.d[2],locked:S.d[3]===1,bar:S.d[4]||4};else if(S&&S.t==="perr"&&h.onPluginError&&S.d)for(var F=0;F<(S.n|0);F++)h.onPluginError(S.d[2*F],S.d[2*F+1])},p.connect(h.node),b&&b.connect(h.node,0,1),h.node.connect(g);var w=e.currentTime;w<=0||d===0?(m.gain.value=0,g.gain.value=1):(m.gain.setValueAtTime(1,w),m.gain.linearRampToValueAtTime(0,w+d),g.gain.setValueAtTime(0,w),g.gain.linearRampToValueAtTime(1,w+d)),h.status="ready"}},function(x){h.status="unavailable",i=[],h.error=x});h.meterOpen=function(){return h.disposed||h.status==="unavailable"?!1:(h.mUsers++===0&&h.post({t:"meter",on:!0}),!0)},h.meterClose=function(){h.mUsers!==0&&--h.mUsers===0&&(h.lv=null,h.disposed||h.post({t:"meter",on:!1}))},h.levels=function(){return h.lv&&lc()-h.lvAt<jg?h.lv:null};var L={};return h.meter=function(x,w){if(L[x])return L[x];var M=0,S={in:0,out:0,gr:0,pos:null,hz:null},F={open:function(){return h.meterOpen()?(M++,!0):!1},close:function(){M!==0&&(M--,h.meterClose())},read:function(){var R=M>0?h.levels():null;return S.in=0,S.out=0,S.gr=0,S.pos=null,S.hz=null,R&&w(R,S),S}};return L[x]=F,F},h.core={input:p,output:f,modInput:b,ready:A,get status(){return h.status},get error(){return h.error},latencySamples:r==="lookahead"?Math.max(1,Math.round(.0015*e.sampleRate)):0,limiter:r,setTempo:function(x,w){var M=Qt(x,NaN);!(M>0)||h.disposed||h.tooFar(w)||(h.bpm=Math.min(400,Math.max(20,M)),h.post({t:"tempo",bpm:h.bpm,when:h.whenOf(w)}),h.emit({effect:null,key:"tempo",value:h.bpm}))},getTempo:function(){return h.bpm},setBeat:function(x,w){var M=Qt(x,NaN);M!==M||h.disposed||h.tooFar(w)||h.post({t:"beat",beat:M,when:h.whenOf(w)})},freeRun:function(x){h.disposed||h.tooFar(x)||h.post({t:"free",when:h.whenOf(x)})},setBar:function(x,w){var M=Math.round(Qt(x,NaN));!(M>=1&&M<=16)||h.disposed||h.tooFar(w)||h.post({t:"bar",beats:M,when:h.whenOf(w)})},beatAt:function(x){var w=h.clk;if(!w)return null;var M=typeof x=="number"&&isFinite(x)?x:e.currentTime;return{beat:w.beat+(M*e.sampleRate-w.frame)*w.perFrame,bpm:w.perFrame*60*e.sampleRate,locked:w.locked,beatsPerBar:w.bar}},clear:function(x){var w=x&&typeof x=="object"?x:{at:x};if(!(h.disposed||h.tooFar(w.at))){var M=Qt(w.fadeMs,0);h.post({t:"clear",when:h.whenOf(w.at),fadeMs:M>0?Math.min(1e3,M):0})}},onChange:function(x){return h.listeners.push(x),function(){var w=h.listeners.indexOf(x);w>=0&&h.listeners.splice(w,1)}},dispose:function(){if(!h.disposed){if(h.disposed=!0,h.status="disposed",i=[],h.listeners.length=0,h.node){h.node.port.postMessage({t:"dispose"}),h.node.port.close();try{h.node.disconnect()}catch{}}[p,m,g,f,b].forEach(function(x){try{x&&x.disconnect()}catch{}})}}},h}var jg=250;function lc(){return typeof performance<"u"&&performance.now?performance.now():Date.now()}function Eu(e,t){t.in=e[0],t.out=e[1]}function Tu(e,t){return e&&typeof e.meter=="function"?e.meter(t):null}function Lu(e,t){var n=t||{};if(n.slots)return Wg(e,n);var a=Ls(n.state),o=Array.from(Yi(a)),i=Su(e,n,function(){return{program:o}},function(){return[{t:"load",program:Array.from(Yi(a)),when:0}]}),r=i.core;function l(c){return a.chain[xi.indexOf(c)]}return r.setParam=function(c,d,u,p){var f=qo(c);if(!(!f||i.disposed||i.tooFar(p))){var m=l(f),g;if(d==="bypass")g=!!u;else{var b=vu(f,d);if(!b)return;g=Wt(b,u,sa(b,m.dials))}return d==="bypass"?m.bypass=g:m.dials[d]=g,i.post({t:"p",i:Cs[f][d],v:Ns(f,d,g),when:i.whenOf(p)}),i.emit({effect:f,key:d,value:g}),$i(f).dials.forEach(function(h){if(!(!h.stepWhen||!h.stepWhen.some(function(k){return k.key===d}))){var y=m.dials[h.key],v=Wt(h,y,sa(h,m.dials));v!==y&&(m.dials[h.key]=v,i.post({t:"p",i:Cs[f][h.key],v:Ns(f,h.key,v),when:i.whenOf(p)}),i.emit({effect:f,key:h.key,value:v}))}}),g}},r.meter=function(){return i.meter("",Eu)},r.getParam=function(c,d){var u=qo(c);if(u){var p=l(u);return d==="bypass"?p.bypass:p.dials[d]}},r.getState=function(){return jm(a)},r.setState=function(c,d){i.disposed||i.tooFar(d&&d.at)||(a=Ls(c),i.post({t:"load",program:Array.from(Yi(a)),when:i.whenOf(d&&d.at)}),i.emit({effect:null,key:null,value:null}))},r}function Wg(e,t){var n=t.slots===!0?Po:Math.max(1,Math.min(_g,Math.floor(+t.slots)||Po)),a=La(t.state,n),o=1,i={},r={};function l(x){return!bu(x.type)||Oe(x.type)!==null}function c(x){var w=Oe(x.type);return w&&w.plugin?w.plugin.engine:x.type}function d(x){return i[x.id]||(i[x.id]=o++),i[x.id]}function u(x){return x.filter(l).map(function(w){return{uid:d(w),type:c(w),program:$t(w)}})}function p(){return a.chain.filter(l).map(function(x){return i[x.id]})}var f=u(a.chain),m=p(),g=null,b=Su(e,t,function(){return{slots:n,chain:f,order:m}},function(){return[{t:"sync",chain:u(a.chain),order:p(),when:0}].concat(g?[{t:"lfos",d:g,when:0}]:[])}),h=b.core;b.onPluginError=function(x,w){for(var M in i)i[M]===x&&(r[M]=w,b.emit({effect:M,key:"error",value:w}))};function y(x){var w;for(w=0;w<a.chain.length;w++)if(a.chain[w].id===x)return a.chain[w];var M=Or(x);if(M){for(w=0;w<a.chain.length;w++)if(a.chain[w].type===M)return a.chain[w]}return null}function v(x,w){var M=d(x);b.post({t:"add",uid:M,type:c(x),when:w}),$t(x).forEach(function(S){b.post({t:"ps",uid:M,k:S[0],v:S[1],when:w,snap:!0})})}function k(x){b.post({t:"order",uids:p(),when:x})}function A(x,w){var M={};a.chain.forEach(function(R){M[R.id]=R});var S=p().join();x.chain.forEach(function(R){var X=M[R.id];if(!l(R)){delete i[R.id];return}if(!X||X.type!==R.type||!i[R.id]){delete i[R.id],delete r[R.id],v(R,w);return}var B={};$t(X).forEach(function(P){B[P[0]]=P[1]}),$t(R).forEach(function(P){B[P[0]]!==P[1]&&b.post({t:"ps",uid:i[R.id],k:P[0],v:P[1],when:w})})});var F={};x.chain.forEach(function(R){F[R.id]=!0}),Object.keys(i).forEach(function(R){F[R]||delete i[R]}),Object.keys(r).forEach(function(R){F[R]||delete r[R]}),a=x,p().join()!==S&&k(w)}var L=h.dispose;return h.dispose=function(){L()},h.slots=n,h.meter=function(x){return x==null||x===""?b.meter("",Eu):b.meter("#"+x,function(w,M){var S=y(x),F=S?i[S.id]:0,R=w[2];if(F){for(var X=3,B=0;B<R;B++,X+=4)if(w[X]===F){M.in=w[X+1],M.out=w[X+2],M.gr=w[X+3],S.type==="panner"?(M.pos=M.gr>=.5?M.gr-2:null,M.gr=0):S.type==="filter"&&(M.hz=M.gr>=1?M.gr:null,M.gr=0);return}}})},h.setParam=function(x,w,M,S){var F=y(x);if(!(!F||b.disposed||b.tooFar(S))){var R=Oe(F.type),X,B=null;if(!R)return w!=="bypass"?void 0:(F.bypass=!!M,b.emit({effect:F.id,key:w,value:F.bypass}),F.bypass);if(w==="bypass")X=!!M;else{for(var P=0;P<R.dials.length;P++)R.dials[P].key===w&&(B=R.dials[P]);if(!B)return;X=Wt(B,M,sa(B,F.dials))}var j={},Z={};$t(F).forEach(function(H){j[H[0]]=H[1]}),R.dials.forEach(function(H){H.stepWhen&&(Z[H.key]=F.dials[H.key])}),w==="bypass"?F.bypass=X:F.dials[w]=X,R.dials.forEach(function(H){H.stepWhen&&(F.dials[H.key]=Wt(H,F.dials[H.key],sa(H,F.dials)))});var te=b.whenOf(S),O=i[F.id];return O&&$t(F).forEach(function(H){(j[H[0]]!==H[1]||B&&H[0]===B.k)&&b.post({t:"ps",uid:O,k:H[0],v:H[1],when:te})}),b.emit({effect:F.id,key:w,value:X}),Object.keys(Z).forEach(function(H){H!==w&&F.dials[H]!==Z[H]&&b.emit({effect:F.id,key:H,value:F.dials[H]})}),X}},h.getParam=function(x,w){var M=y(x);if(M)return w==="bypass"?M.bypass:M.dials[w]},h.setPattern=function(x,w,M){var S=y(x);if(!(!S||!S.pattern||b.disposed||b.tooFar(M))){var F=w&&typeof w=="object"?w:{},R=Ir({levels:Array.isArray(F.levels)?F.levels:S.pattern.levels,shapes:Array.isArray(F.shapes)?F.shapes:S.pattern.shapes}),X={};$t(S).forEach(function(j){X[j[0]]=j[1]}),S.pattern=R;var B=i[S.id],P=b.whenOf(M);return B&&$t(S).forEach(function(j){X[j[0]]!==j[1]&&b.post({t:"ps",uid:B,k:j[0],v:j[1],when:P})}),b.emit({effect:S.id,key:"pattern",value:JSON.parse(JSON.stringify(R))}),JSON.parse(JSON.stringify(R))}},h.getPattern=function(x){var w=y(x);return w&&w.pattern?JSON.parse(JSON.stringify(w.pattern)):void 0},h.setSource=function(x,w,M){var S=y(x),F=S&&Oe(S.type);if(!S||!F||!F.source||b.disposed||b.tooFar(M))return!1;var R=xu(S.type,w),X={};$t(S).forEach(function(j){X[j[0]]=j[1]}),R?S.source=R:delete S.source;var B=i[S.id],P=b.whenOf(M);return B&&$t(S).forEach(function(j){X[j[0]]!==j[1]&&b.post({t:"ps",uid:B,k:j[0],v:j[1],when:P})}),b.emit({effect:S.id,key:"source",value:R===void 0?null:R}),R},h.getSource=function(x){var w=y(x);return w?w.source:void 0},h.setGlobalLfos=function(x){b.disposed||(g=ng(x),b.post({t:"lfos",d:g,when:0}))},h.setGatePattern=function(x,w,M){var S=y(x),F=ku(w);return!S||!S.pattern||!F||b.disposed||b.tooFar(M)?!1:(Object.keys(F.dials).forEach(function(R){h.setParam(S.id,R,F.dials[R],M)}),h.setPattern(S.id,F.pattern,M),!0)},h.getState=function(){return JSON.parse(JSON.stringify(a))},h.setState=function(x,w){b.disposed||b.tooFar(w&&w.at)||(A(La(x,n),b.whenOf(w&&w.at)),b.emit({effect:null,key:null,value:null}))},h.addEffect=function(x,w){var M=w||{},S=_r(x,a.chain);if(!(!S||a.chain.length>=n||b.disposed||b.tooFar(M.at))){if(M.dials){var F=La({v:2,chain:[{id:S.id,type:S.type,dials:M.dials}]},1).chain[0];S.dials=F.dials}M.bypass===!0&&(S.bypass=!0);var R=a.chain.slice(),X=typeof M.index=="number"?Math.max(0,Math.min(R.length,M.index)):R.length;return R.splice(X,0,S),A({v:2,chain:R},b.whenOf(M.at)),b.emit({effect:S.id,key:"chain",value:"add"}),S.id}},h.removeEffect=function(x,w){var M=y(x),S=w&&w.at;return!M||b.disposed||b.tooFar(S)?!1:(A({v:2,chain:a.chain.filter(function(F){return F!==M})},b.whenOf(S)),b.emit({effect:M.id,key:"chain",value:"remove"}),!0)},h.moveEffect=function(x,w,M){var S=y(x),F=M&&M.at;if(!S||b.disposed||b.tooFar(F))return!1;var R=gg(a.chain,a.chain.indexOf(S),w);return R===a.chain?!1:(A({v:2,chain:R},b.whenOf(F)),b.emit({effect:S.id,key:"chain",value:"move"}),!0)},h.getChain=function(){return a.chain.map(function(x){var w={id:x.id,type:x.type,name:mg(x),bypass:x.bypass};if(x.plugin){var M=r[x.id]||0,S=!l(x)||M===5;w.plugin={id:x.plugin.id,version:x.plugin.version,url:x.plugin.url,name:x.plugin.name,status:S?"missing":M?"failed":"ready"},M&&!S&&(w.plugin.error=ac[M]||ac[2])}return w})},h.toAstrid=function(){return Mg(a)},h}function cc(e,t){return typeof e=="number"?e:e?typeof e.bpmAt=="function"?+e.bpmAt(t||0):typeof e.bpm=="number"?e.bpm:NaN:NaN}function Ug(e,t,n){var a=n||{},o=a.mapper&&typeof a.mapper.toContextTime=="function"?a.mapper:null,i=typeof a.toAudioTime=="function"?a.toAudioTime:o?function(h){return o.toContextTime(h)}:t&&t.timebase==="shared"?null:function(h){return h},r=typeof a.now=="function"?a.now:o&&typeof o.sharedNow=="function"?function(){return o.sharedNow()}:null,l=t&&t.transport?t.transport:t,c=l&&l.tempo?l.tempo:l,d=!1;function u(h){if(!i){!d&&typeof console<"u"&&(d=!0,console.warn("nc-fx followClock: a shared clock needs { mapper } (AudioClockMapper) or { toAudioTime }; applying tempo changes at once"));return}if(!(!l||typeof l.timeAt!="function"||typeof h!="number")){var y=i(l.timeAt(h));return typeof y=="number"&&isFinite(y)?y:void 0}}function p(){var h=r&&l&&typeof l.beatAt=="function"?l.beatAt(r()):NaN;if(!isFinite(h)){var y=l&&typeof l.bpm=="number"?l.bpm:cc(c,0);y>0&&e.setTempo(y);return}var v=cc(c,h);v>0&&e.setTempo(v);for(var k=c&&(c.points||c.tempoPoints)||[],A=0;A<k.length;A++){var L=k[A];if(L.beat>h&&L.bpm>0){var x=u(L.beat);x!==void 0&&e.setTempo(L.bpm,x)}}}var f=typeof e.setBeat=="function";function m(){var h=l&&l.meter,y=h&&typeof h.beatsPerBar=="number"?h.beatsPerBar:0;f&&y>=1&&typeof e.setBar=="function"&&e.setBar(y)}function g(h){if(!(!i||typeof h!="number"||!isFinite(h))){var y=i(h);return typeof y=="number"&&isFinite(y)?y:void 0}}function b(){if(f){if(m(),!l||!l.running){e.freeRun();return}var h=r&&typeof l.beatAt=="function"?l.beatAt(r()):NaN;isFinite(h)&&e.setBeat(h,u(h))}}return p(),b(),!t||typeof t.onChange!="function"?function(){}:t.onChange(function(h){h&&(h.kind==="tempo"&&h.bpm>0?e.setTempo(h.bpm,u(h.atBeat)):h.kind==="snapshot"?(p(),b()):h.kind==="start"?(p(),f&&typeof h.beat=="number"&&isFinite(h.beat)&&(m(),e.setBeat(h.beat,g(h.at)))):h.kind==="stop"&&f&&e.freeRun(g(h.at)))})}const Cu="/lucy/assets/worklet-CWLpaBbc.js";var Vg="nc-ui",Gg={color:{paper:"#F5F5F5",ink:"#242424","ink-label":"#242424",white:"#FFFFFF",ivory:"#FBFBFB",surf:"#EAEAEA",accent:"#003153","accent-wash":"rgba(0,49,83,0.07)","astrid-orange":"#EB512E","petra-blue":"#0A94D6","olive-green":"#8A9230","hacks-grey":"#8C8C8C","lucy-purple":"#9B30FF","calliope-pink":"#FC409F","aria-magma":"#FF2A3D","vane-indigo":"#3A2FB0","layers-slate":"#6282AD","layers-mauve":"#9A7096","layers-clay":"#A87062","layers-sand":"#987B4B","ramp-1":"#B5B5B5","ramp-2":"#9E9E9E","ramp-3":"#878787","ramp-4":"#707070","ramp-5":"#5A5A5A","ramp-6":"#434343","ramp-7":"#2C2C2C","looper-gray":"#3F4448","triki-charcoal":"#2E2E2E","nyx-amber":"#BF8001","paper-bright":"#FCFCFC","accent-pad":"#1A6193","accent-velocity-min":"#477399","strip-3":"#E9E9E9","strip-4":"#E4E4E4","strip-5":"#DFDFDF","strip-6":"#DADADA","strip-7":"#D5D5D5","strip-8":"#D0D0D0","shade-1":"#F3F3F3","shade-2":"#EEEEEE","shade-3":"#E9E9E9","shade-4":"#E4E4E4","shade-5":"#FAFAFA","shade-6":"#EDEDED","shade-7":"#E0E0E0","shade-8":"#D3D3D3","sub-0":"#595959","sub-1":"#575757","sub-2":"#555555","sub-3":"#535353","sub-4":"#515151","div-0":"#DDDDDD","div-1":"#F2F2F2","div-2":"#E5E5E5","div-3":"#D8D8D8","div-4":"#CCCCCC",drawer:"#F1F1F1","mf-1":"#F2F2F2","mf-2":"#EFEFEF","mf-3":"#ECECEC","mf-4":"#E8E8E8","skeleton-hi":"#F0F0F0","map-off":"#9F9F9F",red:"hsl(8 55% 44%)","red-soft":"hsl(8 55% 44% / .5)","red-tension":"#A04A3F",amber:"#9A6B34","amber-stale":"hsl(38 50% 38%)",slate:"#56688C",plum:"#774A84","filter-blue":"#3E6FB0","filter-accent":"#315873","filter-red":"#B8443A","eq-blue-gray":"#B3C2D2","tw-gray-50":"oklch(98.5% 0.002 247.839)","tw-gray-100":"oklch(96.7% 0.003 264.542)","tw-gray-600":"oklch(44.6% 0.03 256.802)","tw-gray-700":"oklch(37.3% 0.034 259.733)","tw-gray-800":"oklch(27.8% 0.033 256.848)","tw-gray-900":"oklch(21% 0.034 264.665)","tw-red-500":"oklch(63.7% 0.237 25.331)","tw-red-600":"oklch(57.7% 0.245 27.325)","tw-red-700":"oklch(50.5% 0.213 27.518)","tw-red-50":"oklch(97.1% 0.013 17.38)","tw-red-300":"oklch(80.8% 0.114 19.571)","tw-red-400":"oklch(70.4% 0.191 22.216)",black:"#000000"}},Hr={"surface-page":"#F5F5F5",text:"#242424","text-sub":"#595959","brand-ink":"#2E2E2E",divider:"#DDDDDD","surface-raised":"#EAEAEA",accent:"#003153","accent-tint":"#D8DDE2","accent-soft":"rgba(0,49,83,0.1)","accent-faint":"rgba(0,49,83,0.35)","on-accent":"#F5F5F5",danger:"hsl(8 55% 44%)","danger-soft":"hsl(8 55% 44% / .5)",warning:"#9A6B34","warning-text":"hsl(38 50% 38%)","module-bg-adjacent-1":"#F3F3F3","module-bg-adjacent-2":"#EEEEEE","module-bg-adjacent-3":"#E9E9E9","module-bg-adjacent-4":"#E4E4E4","module-bg-stack-1":"#FAFAFA","module-bg-stack-2":"#EDEDED","module-bg-stack-3":"#E0E0E0","module-bg-stack-4":"#D3D3D3","module-sub-stack-1":"#575757","module-sub-stack-2":"#555555","module-sub-stack-3":"#535353","module-sub-stack-4":"#515151","module-div-stack-1":"#F2F2F2","module-div-stack-2":"#E5E5E5","module-div-stack-3":"#D8D8D8","module-div-stack-4":"#CCCCCC","module-pad":"24px","module-pad-y-desktop":"28px","module-pad-x-desktop":"32px","module-pad-x-slim":"14px","module-slim-column":"120px","stack-card-pad-y":"20px","section-gap":"48px","section-rule-gap":"40px","font-ui":"'Inter', 'Geist', sans-serif","font-readout":"'IBM Plex Mono', monospace","title-size":"24px","title-size-slim":"18px","title-weight":"400","title-tracking":"-.01em","label-size":"11px","label-weight":"500","label-tracking":".14em","readout-size":"12px","readout-size-small":"11px","body-size":"13px","slider-track":"#DDDDDD","slider-progress":"#003153","slider-thumb":"#242424","slider-thumb-size":"11px","focus-ring":"#003153",playhead:"#003153","playhead-width":"2px","playhead-offset":"1px","slot-size":"14px","slot-span":"60px","slot-block":"48px","beat-gap":"8px","row-inset":"8px","marker-width":"4px","slot-radius":"2px","slot-gap":"2px","slot-font-size":"9px","slot-filled-bg":"#EAEAEA","slot-active-bg":"#003153","slot-active-ink":"#F5F5F5","slot-dot":"3px","slot-dot-playing":"5px","sparkle-size":"14px","sparkle-icon-size":"12px","label-on-fill-dark":"#242424","label-on-fill-light":"#FFFFFF","skeleton-highlight":"#F0F0F0","transition-feedback":".15s","motion-fade":".2s","motion-fade-easing":"ease","motion-fade-out":".25s","motion-fade-out-easing":"ease-out","motion-slide":".22s","motion-slide-easing":"ease-out","motion-press-easing":"ease-out","motion-thumb":".15s","motion-thumb-easing":"ease","motion-meter-rise":"0s","motion-meter-fall":".2s","motion-meter-easing":"linear","motion-meter-hold":"1.5s","meter-fill":"#1A6193","meter-peak":"rgba(26,97,147,0.4)","meter-hold-mark":"#003153","meter-clip":"hsl(8 55% 44%)","meter-track":"#DDDDDD","meter-width":"8px","clip-size":"6px","fx-level-bar":"3px","fx-level-height":"20px","fx-level-fold-length":"48px","fx-level-in":"#1A6193","fx-level-out":"#003153","fx-level-hot":"#EB512E","fader-height":"148px","fader-cap-width":"28px","fader-cap-height":"14px","fader-cap":"#242424","fader-cap-line":"#F5F5F5","fader-cap-master":"#003153","strip-bg":"#F3F3F3","strip-alt-bg":"#EEEEEE","strip-shade-1":"#F3F3F3","strip-shade-2":"#EEEEEE","strip-shade-3":"#E9E9E9","strip-shade-4":"#E4E4E4","strip-shade-5":"#DFDFDF","strip-shade-6":"#DADADA","strip-shade-7":"#D5D5D5","strip-shade-8":"#D0D0D0","strip-divider":"#DDDDDD","strip-hacks-text":"#8C8C8C","fader-track":"rgba(36,36,36,0.25)","strip-width":"88px","strip-width-master":"112px","fx-card-width":"232px","strip-fold-width":"40px","eq-graph-height":"168px","eq-graph-height-max":"248px","level-steps-height":"96px","level-steps-height-max":"192px","level-steps-curve":"#003153","level-steps-bar":"rgba(0,49,83,0.14)","level-steps-free":"#56688C","eq-node-size":"8px","eq-graph-bg":"#FCFCFC","eq-curve":"#003153","eq-fill":"#3E6FB0","eq-grid":"#DDDDDD","eq-spectrum":"#56688C","eq-band-1":"#8A9230","eq-band-2":"#EB512E","eq-band-3":"#0A94D6","eq-band-4":"#9B30FF","eq-band-5":"#BF8001","eq-panel-layer":"10","fx-fold-width":"120px","fx-fold-width-slim":"60px","head-margin-compact":"12px","scale-size":"9px","focus-width":"1px","focus-width-strong":"2px","target-min":"44px","target-min-coarse":"44px",hairline:"1px","rule-strong":"2px","trigger-dot":"6px","filter-lowpass":"#3E6FB0","filter-highpass":"#315873","filter-bandpass":"#B8443A","curve-stroke":"1.5","trace-stroke":"1.25","grid-stroke":"1","toast-bg":"#242424","toast-text":"#F5F5F5","toast-action":"#FFFFFF","toast-font-size":"12px","toast-pad-x":"16px","toast-gap":"8px","toast-radius":"2px","toast-offset":"16px","toast-anchor-gap":"8px","toast-target":"44px","move-size":"32px","move-icon":"16px","move-gap":"4px","move-row-gap":"8px","move-label-width":"64px","on-danger":"#F5F5F5","dialog-scrim":"rgba(36,36,36,0.35)","fill-rack":"#E2E2E2","fill-panel":"#FCFCFC","fill-cell":"#E4E4E4","fill-radius":"6px","fill-cell-radius":"3px","fill-gutter":"4px","dialog-width":"320px","dialog-pad":"16px","dialog-gap":"12px","dialog-button-gap":"8px","dialog-radius":"2px","dialog-leading":"1.35","module-gap":"8px","control-gap":"4px","header-gap":"12px","head-margin":"32px","name-width":"48px","slider-pitch":"20px","knob-size":"20px","display-height":"96px","button-tracking":".2em","button-pad-y":"12px","fx-name-weight":"700","label-leading":"1.35","motion-press":".1s","control-weight":"400","tab-size":"12px","tab-pad-y":"6px","tab-mark":"2px","select-pad-end":"18px","select-mark":"8px","select-mark-h":"4px","select-mark-inset":"3px","page-head-layer":"20","page-head-bg":"#FCFCFC","instrument-astrid":"#EB512E","instrument-petra":"#0A94D6","instrument-olive":"#8A9230","instrument-lucy":"#9B30FF","instrument-nyx":"#BF8001","instrument-calliope":"#FC409F","instrument-looper":"#3F4448","slider-ramp-1":"#B5B5B5","slider-ramp-2":"#9E9E9E","slider-ramp-3":"#878787","slider-ramp-4":"#707070","slider-ramp-5":"#5A5A5A","slider-ramp-6":"#434343","slider-ramp-7":"#2C2C2C","instrument-vane":"#3A2FB0","instrument-aria":"#FF2A3D","layer-1":"#6282AD","layer-2":"#9A7096","layer-3":"#A87062","layer-4":"#987B4B","page-title-size":"15px","page-title-tracking":".28em","page-sub-size":"14px","page-sub-gap":"8px","page-action-gap":"24px","page-pad-x":"24px","page-pad-x-md":"48px","page-pad-x-xl":"64px","page-pad-y":"32px","page-pad-y-md":"48px","page-head-gap":"32px","page-head-gap-md":"48px","page-body-gap":"16px","page-body-gap-lg":"48px"},Io={synth:{"key-white":"#FBFBFB","key-black":"#242424","key-hint-on-dark":"#F5F5F5","key-on":"#1A6193","key-held-base":"#FFFFFF","keybed-height":"64px","curve-label-font":"monospace","curve-label-size":"8px","slim-curve-width":"48px"},meaning:{"area-1":"#F2F2F2","area-2":"#EFEFEF","area-3":"#ECECEC","area-4":"#E8E8E8",intimacy:"#003153",energy:"#9A6B34",tension:"#A04A3F",ambiguity:"#56688C",movement:"#774A84",highlight:"rgba(0,49,83,0.07)"},situation:{"drawer-bg":"#F1F1F1","drawer-width":"600px","map-marker-off":"#9F9F9F","chart-tick-size":"10px","chart-tooltip-size":"11px"},rhythm:{"step-cell-off":"#F5F5F5","step-cell-on":"#1A6193","step-cell-ink":"#F5F5F5","step-cell-accent":"#242424","step-cell-size":"14px","step-gap":"2px",playhead:"#003153","track-mute":"#595959","track-solo":"#003153","velocity-bar":"#003153","velocity-min":"#477399","velocity-max":"#003153","accent-mark":"#F5F5F5","accent-mark-size":"3px","step-mark-size":"9px","step-mark-inset":"2px","bar-accent":"#242424","lane-1":"#242424","lane-2":"#003153","lane-3":"#9A6B34","lane-4":"#595959","sparkle-gap":"6px","morph-max":"40px","morph-min":"24px","morph-readout":"34px","brand-size":"15px","brand-tracking":".28em","brand-weight":"500","brand-sub-size":"14px","brand-sub-gap":"8px"}},Kg={"surprise-fill":"#EAEAEA","surprise-ink":"#242424","surprise-on":"#003153","surprise-on-ink":"#F5F5F5","velocity-fill":"#1A6193"},on={"label-min-contrast":4.5,"surprise-saturation":[.85,1],"surprise-lightness":[.5,.6],"surprise-min-hue-gap":60,"surprise-on-lightness":.27,"surprise-on-max-saturation":.75,"velocity-range":[.05,1],"toast-duration":5500},Yg={light:{color:Gg.color,semantic:Hr,component:Io,runtime:Kg},dark:{color:{paper:"#1E1D1C",ink:"#E8E7E6","ink-label":"#242424",white:"#FFFFFF",ivory:"#CFCECD",surf:"#4C4B4A",accent:"#77B5E2","accent-wash":"rgba(119,181,226,0.07)","astrid-orange":"#EB512E","petra-blue":"#5AC4F7","olive-green":"#9CA536","hacks-grey":"#8C8C8C","lucy-purple":"#B566FF","calliope-pink":"#FD7CBD","aria-magma":"#FF2A3D","vane-indigo":"#8F86F0","layers-slate":"#87A7D0","layers-mauve":"#BE95BA","layers-clay":"#CC9587","layers-sand":"#BCA072","ramp-1":"#5C5C5C","ramp-2":"#707070","ramp-3":"#868686","ramp-4":"#9C9C9C","ramp-5":"#B3B3B3","ramp-6":"#C9C9C9","ramp-7":"#E0E0E0","looper-gray":"#A9AFB4","triki-charcoal":"#BFBEBD","nyx-amber":"#FEAA02","paper-bright":"#1A1918","accent-pad":"#4B91C3","accent-velocity-min":"#5A8FB5","strip-3":"#343332","strip-4":"#373635","strip-5":"#3A3938","strip-6":"#3D3C3B","strip-7":"#403F3E","strip-8":"#434241","shade-1":"#272625","shade-2":"#302F2E","shade-3":"#393837","shade-4":"#424140","shade-5":"#191817","shade-6":"#262524","shade-7":"#333231","shade-8":"#403F3E","sub-0":"#AFAEAD","sub-1":"#AFAEAD","sub-2":"#939291","sub-3":"#A1A09F","sub-4":"#B1B0AF","div-0":"#4F4E4D","div-1":"#242322","div-2":"#31302F","div-3":"#3E3D3C","div-4":"#4B4A49",drawer:"#222120","mf-1":"#21201F","mf-2":"#242322","mf-3":"#272625","mf-4":"#2B2A29","skeleton-hi":"#292827","map-off":"#6F6E6D",red:"#DD7D6E","red-soft":"rgba(221, 125, 110, 0.5)","red-tension":"#D18075",amber:"#CC985C","amber-stale":"#D3AC69",slate:"#90A0C1",plum:"#BB93C8","filter-blue":"#6E9CD8","filter-accent":"#6597BA","filter-red":"#DC746A","eq-blue-gray":"#B3C2D2","tw-gray-50":"#1B1A19","tw-gray-100":"#232221","tw-gray-600":"#A6A5A4","tw-gray-700":"#BFBEBD","tw-gray-800":"#D5D4D3","tw-gray-900":"#E8E7E6","tw-red-500":"#ED645A","tw-red-600":"#EB7870","tw-red-700":"#EA8C86","tw-red-50":"#351E1D","tw-red-300":"#853832","tw-red-400":"#CC3D33",black:"#000000"},semantic:{"surface-page":"#1E1D1C",text:"#E8E7E6","text-sub":"#AFAEAD","brand-ink":"#BFBEBD",divider:"#4F4E4D","surface-raised":"#4C4B4A",accent:"#77B5E2","accent-tint":"#292F34","accent-soft":"rgba(119,181,226,0.1)","accent-faint":"rgba(119,181,226,0.35)","on-accent":"#1E1D1C",danger:"#DD7D6E","danger-soft":"rgba(221, 125, 110, 0.5)",warning:"#CC985C","warning-text":"#D3AC69","module-bg-adjacent-1":"#272625","module-bg-adjacent-2":"#302F2E","module-bg-adjacent-3":"#393837","module-bg-adjacent-4":"#424140","module-bg-stack-1":"#191817","module-bg-stack-2":"#262524","module-bg-stack-3":"#333231","module-bg-stack-4":"#403F3E","module-sub-stack-1":"#AFAEAD","module-sub-stack-2":"#939291","module-sub-stack-3":"#A1A09F","module-sub-stack-4":"#B1B0AF","module-div-stack-1":"#242322","module-div-stack-2":"#31302F","module-div-stack-3":"#3E3D3C","module-div-stack-4":"#4B4A49","module-pad":"24px","module-pad-y-desktop":"28px","module-pad-x-desktop":"32px","module-pad-x-slim":"14px","module-slim-column":"120px","stack-card-pad-y":"20px","section-gap":"48px","section-rule-gap":"40px","font-ui":"'Inter', 'Geist', sans-serif","font-readout":"'IBM Plex Mono', monospace","title-size":"24px","title-size-slim":"18px","title-weight":"400","title-tracking":"-.01em","label-size":"11px","label-weight":"500","label-tracking":".14em","readout-size":"12px","readout-size-small":"11px","body-size":"13px","slider-track":"#4F4E4D","slider-progress":"#77B5E2","slider-thumb":"#E8E7E6","slider-thumb-size":"11px","focus-ring":"#77B5E2",playhead:"#77B5E2","playhead-width":"2px","playhead-offset":"1px","slot-size":"14px","slot-span":"60px","slot-block":"48px","beat-gap":"8px","row-inset":"8px","marker-width":"4px","slot-radius":"2px","slot-gap":"2px","slot-font-size":"9px","slot-filled-bg":"#4C4B4A","slot-active-bg":"#77B5E2","slot-active-ink":"#1E1D1C","slot-dot":"3px","slot-dot-playing":"5px","sparkle-size":"14px","sparkle-icon-size":"12px","label-on-fill-dark":"#242424","label-on-fill-light":"#FFFFFF","skeleton-highlight":"#292827","transition-feedback":".15s","motion-fade":".2s","motion-fade-easing":"ease","motion-fade-out":".25s","motion-fade-out-easing":"ease-out","motion-slide":".22s","motion-slide-easing":"ease-out","motion-press-easing":"ease-out","motion-thumb":".15s","motion-thumb-easing":"ease","motion-meter-rise":"0s","motion-meter-fall":".2s","motion-meter-easing":"linear","motion-meter-hold":"1.5s","meter-fill":"#77B5E2","meter-peak":"rgba(75,145,195,0.4)","meter-hold-mark":"#77B5E2","meter-clip":"#DD7D6E","meter-track":"#4F4E4D","meter-width":"8px","clip-size":"6px","fx-level-bar":"3px","fx-level-height":"20px","fx-level-fold-length":"48px","fx-level-in":"#4B91C3","fx-level-out":"#77B5E2","fx-level-hot":"#EB512E","fader-height":"148px","fader-cap-width":"28px","fader-cap-height":"14px","fader-cap":"#E8E7E6","fader-cap-line":"#1E1D1C","fader-cap-master":"#77B5E2","strip-bg":"#272625","strip-alt-bg":"#302F2E","strip-shade-1":"#272625","strip-shade-2":"#302F2E","strip-shade-3":"#343332","strip-shade-4":"#373635","strip-shade-5":"#3A3938","strip-shade-6":"#3D3C3B","strip-shade-7":"#403F3E","strip-shade-8":"#434241","strip-divider":"#4F4E4D","strip-hacks-text":"#8C8C8C","fader-track":"rgba(232,231,230,0.25)","strip-width":"88px","strip-width-master":"112px","fx-card-width":"232px","strip-fold-width":"40px","eq-graph-height":"168px","eq-graph-height-max":"248px","level-steps-height":"96px","level-steps-height-max":"192px","level-steps-curve":"#77B5E2","level-steps-bar":"rgba(119,181,226,0.14)","level-steps-free":"#90A0C1","eq-node-size":"8px","eq-graph-bg":"#1A1918","eq-curve":"#B3C2D2","eq-fill":"#B3C2D2","eq-grid":"#4F4E4D","eq-spectrum":"#90A0C1","eq-band-1":"#9CA536","eq-band-2":"#EB512E","eq-band-3":"#5AC4F7","eq-band-4":"#B566FF","eq-band-5":"#FEAA02","eq-panel-layer":"10","fx-fold-width":"120px","fx-fold-width-slim":"60px","head-margin-compact":"12px","scale-size":"9px","focus-width":"1px","focus-width-strong":"2px","target-min":"44px","target-min-coarse":"44px",hairline:"1px","rule-strong":"2px","trigger-dot":"6px","filter-lowpass":"#6E9CD8","filter-highpass":"#6597BA","filter-bandpass":"#DC746A","curve-stroke":"1.5","trace-stroke":"1.25","grid-stroke":"1","toast-bg":"#403F3E","toast-text":"#E8E7E6","toast-action":"#FFFFFF","toast-font-size":"12px","toast-pad-x":"16px","toast-gap":"8px","toast-radius":"2px","toast-offset":"16px","toast-anchor-gap":"8px","toast-target":"44px","move-size":"32px","move-icon":"16px","move-gap":"4px","move-row-gap":"8px","move-label-width":"64px","on-danger":"#1E1D1C","dialog-scrim":"rgba(0,0,0,0.55)","fill-rack":"#141312","fill-panel":"#2C2B2A","fill-cell":"#383736","fill-radius":"6px","fill-cell-radius":"3px","fill-gutter":"4px","dialog-width":"320px","dialog-pad":"16px","dialog-gap":"12px","dialog-button-gap":"8px","dialog-radius":"2px","dialog-leading":"1.35","module-gap":"8px","control-gap":"4px","header-gap":"12px","head-margin":"32px","name-width":"48px","slider-pitch":"20px","knob-size":"20px","display-height":"96px","button-tracking":".2em","button-pad-y":"12px","fx-name-weight":"700","label-leading":"1.35","motion-press":".1s","control-weight":"400","tab-size":"12px","tab-pad-y":"6px","tab-mark":"2px","select-pad-end":"18px","select-mark":"8px","select-mark-h":"4px","select-mark-inset":"3px","page-head-layer":"20","page-head-bg":"#1A1918","instrument-astrid":"#EB512E","instrument-petra":"#5AC4F7","instrument-olive":"#9CA536","instrument-lucy":"#B566FF","instrument-nyx":"#FEAA02","instrument-calliope":"#FD7CBD","instrument-looper":"#A9AFB4","slider-ramp-1":"#5C5C5C","slider-ramp-2":"#707070","slider-ramp-3":"#868686","slider-ramp-4":"#9C9C9C","slider-ramp-5":"#B3B3B3","slider-ramp-6":"#C9C9C9","slider-ramp-7":"#E0E0E0","instrument-vane":"#8F86F0","instrument-aria":"#FF2A3D","layer-1":"#87A7D0","layer-2":"#BE95BA","layer-3":"#CC9587","layer-4":"#BCA072","page-title-size":"15px","page-title-tracking":".28em","page-sub-size":"14px","page-sub-gap":"8px","page-action-gap":"24px","page-pad-x":"24px","page-pad-x-md":"48px","page-pad-x-xl":"64px","page-pad-y":"32px","page-pad-y-md":"48px","page-head-gap":"32px","page-head-gap-md":"48px","page-body-gap":"16px","page-body-gap-lg":"48px"},component:{synth:{"key-white":"#CFCECD","key-black":"#0F0E0D","key-hint-on-dark":"#E8E7E6","key-on":"#4B91C3","key-held-base":"#FFFFFF","keybed-height":"64px","curve-label-font":"monospace","curve-label-size":"8px","slim-curve-width":"48px"},meaning:{"area-1":"#21201F","area-2":"#242322","area-3":"#272625","area-4":"#2B2A29",intimacy:"#77B5E2",energy:"#CC985C",tension:"#D18075",ambiguity:"#90A0C1",movement:"#BB93C8",highlight:"rgba(119,181,226,0.07)"},situation:{"drawer-bg":"#222120","drawer-width":"600px","map-marker-off":"#6F6E6D","chart-tick-size":"10px","chart-tooltip-size":"11px"},rhythm:{"step-cell-off":"#1E1D1C","step-cell-on":"#4B91C3","step-cell-ink":"#1E1D1C","step-cell-accent":"#E8E7E6","step-cell-size":"14px","step-gap":"2px",playhead:"#77B5E2","track-mute":"#AFAEAD","track-solo":"#77B5E2","velocity-bar":"#77B5E2","velocity-min":"#5A8FB5","velocity-max":"#77B5E2","accent-mark":"#1E1D1C","accent-mark-size":"3px","step-mark-size":"9px","step-mark-inset":"2px","bar-accent":"#E8E7E6","lane-1":"#E8E7E6","lane-2":"#77B5E2","lane-3":"#CC985C","lane-4":"#AFAEAD","sparkle-gap":"6px","morph-max":"40px","morph-min":"24px","morph-readout":"34px","brand-size":"15px","brand-tracking":".28em","brand-weight":"500","brand-sub-size":"14px","brand-sub-gap":"8px"}},runtime:{"surprise-fill":"#4C4B4A","surprise-ink":"#E8E7E6","surprise-on":"#77B5E2","surprise-on-ink":"#1E1D1C","velocity-fill":"#4B91C3"}}},dc=[{id:"prussian",name:"Prussian",about:"True greys and Prussian blue.",default:!0,swatch:{light:{paper:"#F5F5F5",surf:"#EAEAEA",accent:"#003153"},dark:{paper:"#1E1D1C",surf:"#4C4B4A",accent:"#77B5E2"}}},{id:"graphite",name:"Graphite",about:"Pure mono: only the instruments carry colour.",swatch:{light:{paper:"#F5F5F5",surf:"#EAEAEA",accent:"#2E2E2E"},dark:{paper:"#1D1D1D",surf:"#4B4B4B",accent:"#D9D9D9"}}},{id:"oxide",name:"Oxide",about:"Warm stone grey with a tape-oxide brown accent.",swatch:{light:{paper:"#F7F5F3",surf:"#ECE9E7",accent:"#5E3420"},dark:{paper:"#211C18",surf:"#504A45",accent:"#C9997A"}}},{id:"steel",name:"Steel",about:"Cool charcoal with a steel-blue accent.",swatch:{light:{paper:"#F3F5F8",surf:"#E8EAED",accent:"#2F5878"},dark:{paper:"#181E24",surf:"#454C54",accent:"#8FB4D6"}}},{id:"verdigris",name:"Verdigris",about:"Cool blue-grey like weathered copper, with a deep teal accent.",swatch:{light:{paper:"#F2F6F7",surf:"#E6EBEC",accent:"#0C4C56"},dark:{paper:"#161F21",surf:"#434E4F",accent:"#60B0BE"}}}],wn=e=>`--${Vg}-${e}`,Nu="data-nc-theme",uc="nc-ui-theme-change",Xg="(prefers-color-scheme: dark)",Fu=e=>e?.documentElement??null,zu=e=>e?.defaultView?.matchMedia?.(Xg)??null,Qg=e=>e==="light"||e==="dark"?e:"system";function Zg(e=globalThis.document){return Qg(Fu(e)?.getAttribute(Nu))}function zs(e=globalThis.document){let t=Zg(e);return t!=="system"?t:zu(e)?.matches?"dark":"light"}var pc="data-nc-skin";(dc.find(e=>e.default)??dc[0])?.id;function Du(e,t=globalThis.document){let n=Fu(t);if(!n)return()=>{};let a=()=>`${zs(t)} ${n.getAttribute(pc)??""}`,o=a(),i=()=>{let d=a();d!==o&&(o=d,e(zs(t)))},r=t.defaultView?.MutationObserver,l=r?new r(i):null;l?.observe(n,{attributes:!0,attributeFilter:[Nu,pc]});let c=zu(t);return c?.addEventListener?.("change",i),t.addEventListener(uc,i),()=>{l?.disconnect(),c?.removeEventListener?.("change",i),t.removeEventListener(uc,i)}}var Ds=Hr["label-on-fill-dark"],hc=Hr["label-on-fill-light"],Jg=on["label-min-contrast"],eb=/^#[0-9a-f]{6}$/i,tb=e=>typeof e=="string"&&eb.test(e),xo=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,"0");function fc(e,t,n){e=(e%360+360)%360,t=Math.max(0,Math.min(1,t)),n=Math.max(0,Math.min(1,n));let a=t*Math.min(n,1-n),o=i=>{let r=(i+e/30)%12;return n-a*Math.max(-1,Math.min(r-3,9-r,1))};return`#${xo(o(0)*255)}${xo(o(8)*255)}${xo(o(4)*255)}`}function Ru(e){let[t,n,a]=[1,3,5].map(d=>parseInt(e.slice(d,d+2),16)/255),o=Math.max(t,n,a),i=Math.min(t,n,a),r=(o+i)/2,l=o-i;if(!l)return{h:0,s:0,l:r};let c=l/(1-Math.abs(2*r-1));return{h:((o===t?60*((n-a)/l%6):o===n?60*((a-t)/l+2):60*((t-n)/l+4))+360)%360,s:c,l:r}}function mc(e){let[t,n,a]=[1,3,5].map(o=>{let i=parseInt(e.slice(o,o+2),16)/255;return i<=.03928?i/12.92:((i+.055)/1.055)**2.4});return .2126*t+.7152*n+.0722*a}function Rs(e,t){let[n,a]=[mc(e),mc(t)].sort((o,i)=>i-o);return(n+.05)/(a+.05)}var _o=e=>Rs(e,Ds)>=Rs(e,hc)?Ds:hc;function Bu(e,t,n,a=Jg){let o=fc(e,t,n),i=_o(o)===Ds?1:-1;for(let r=0;r<40&&Rs(o,_o(o))<a;r++)n+=i*.01,o=fc(e,t,n);return o}function nb(e){let{h:t,s:n}=Ru(e),a=Bu(t,Math.min(n,on["surprise-on-max-saturation"]),on["surprise-on-lightness"]);return{fill:e,ink:_o(e),on:a,onInk:_o(a)}}var ab=(e,t)=>{let n=Math.abs(e-t)%360;return Math.min(n,360-n)};function ob(e,t=Math.random){let[n,a]=on["surprise-saturation"],[o,i]=on["surprise-lightness"],r=on["surprise-min-hue-gap"],l=tb(e)?Ru(e).h:null,c=t()*360;return l!==null&&ab(c,l)<r&&(c=(l+r+t()*(360-2*r))%360),Bu(c,n+t()*(a-n),o+t()*(i-o))}function ib(e){if(!e)return null;let t=nb(e);return{[wn("surprise-fill")]:t.fill,[wn("surprise-ink")]:t.ink,[wn("surprise-on")]:t.on,[wn("surprise-on-ink")]:t.onInk}}var sb=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,rb=e=>e<=.0031308?12.92*e:1.055*e**(1/2.4)-.055;function gc(e){let[t,n,a]=[1,3,5].map(l=>sb(parseInt(e.slice(l,l+2),16)/255)),o=Math.cbrt(.4122214708*t+.5363325363*n+.0514459929*a),i=Math.cbrt(.2119034982*t+.6806995451*n+.1073969566*a),r=Math.cbrt(.0883024619*t+.2817188376*n+.6299787005*a);return[.2104542553*o+.793617785*i-.0040720468*r,1.9779984951*o-2.428592205*i+.4505937099*r,.0259040371*o+.7827717662*i-.808675766*r]}function lb([e,t,n]){let a=(e+.3963377774*t+.2158037573*n)**3,o=(e-.1055613458*t-.0638541728*n)**3,i=(e-.0894841775*t-1.291485548*n)**3;return`#${[4.0767416621*a-3.3077115913*o+.2309699292*i,-1.2684380046*a+2.6097574011*o-.3413193965*i,-.0041960863*a-.7034186147*o+1.707614701*i].map(r=>xo(rb(Math.max(0,Math.min(1,r)))*255)).join("")}`.toUpperCase()}var cb=on["velocity-range"],qu={min:Io.rhythm["velocity-min"],max:Io.rhythm["velocity-max"]},bc=Object.fromEntries(Object.entries(Yg).map(([e,t])=>[e,{min:t.component.rhythm["velocity-min"],max:t.component.rhythm["velocity-max"],ink:t.component.rhythm["step-cell-ink"]}]));function db(e,t=qu){let[n,a]=cb,o=Number.isFinite(e)?Math.max(n,Math.min(a,e)):n,i=(o-n)/(a-n),r=t.ink??Io.rhythm["step-cell-ink"];if(i<=0)return{velocity:o,t:0,fill:t.min.toUpperCase(),ink:r};if(i>=1)return{velocity:o,t:1,fill:t.max.toUpperCase(),ink:r};let l=gc(t.min),c=gc(t.max);return{velocity:o,t:i,fill:lb(l.map((d,u)=>d+(c[u]-d)*i)),ink:r}}function yc(e,t=qu){return{[wn("velocity-fill")]:db(e,t).fill}}var ub={renames:[{old:"--nc-ui-key-white",new:"--nc-synth-key-white",js_old:"semantic['key-white']",js_new:"component.synth['key-white']"},{old:"--nc-ui-key-black",new:"--nc-synth-key-black",js_old:"semantic['key-black']",js_new:"component.synth['key-black']"},{old:"--nc-ui-key-hint-on-dark",new:"--nc-synth-key-hint-on-dark",js_old:"semantic['key-hint-on-dark']",js_new:"component.synth['key-hint-on-dark']"},{old:"--nc-ui-key-held-base",new:"--nc-synth-key-held-base",js_old:"semantic['key-held-base']",js_new:"component.synth['key-held-base']"},{old:"--nc-ui-keybed-height",new:"--nc-synth-keybed-height",js_old:"semantic['keybed-height']",js_new:"component.synth['keybed-height']"},{old:"--nc-ui-font-curve-label",new:"--nc-synth-curve-label-font",js_old:"semantic['font-curve-label']",js_new:"component.synth['curve-label-font']"},{old:"--nc-ui-curve-label-size",new:"--nc-synth-curve-label-size",js_old:"semantic['curve-label-size']",js_new:"component.synth['curve-label-size']"},{old:"--nc-ui-slim-curve-width",new:"--nc-synth-slim-curve-width",js_old:"semantic['slim-curve-width']",js_new:"component.synth['slim-curve-width']"},{old:"--nc-ui-meaning-area-1",new:"--nc-meaning-area-1",js_old:"semantic['meaning-area-1']",js_new:"component.meaning['area-1']"},{old:"--nc-ui-meaning-area-2",new:"--nc-meaning-area-2",js_old:"semantic['meaning-area-2']",js_new:"component.meaning['area-2']"},{old:"--nc-ui-meaning-area-3",new:"--nc-meaning-area-3",js_old:"semantic['meaning-area-3']",js_new:"component.meaning['area-3']"},{old:"--nc-ui-meaning-area-4",new:"--nc-meaning-area-4",js_old:"semantic['meaning-area-4']",js_new:"component.meaning['area-4']"},{old:"--nc-ui-meaning-intimacy",new:"--nc-meaning-intimacy",js_old:"semantic['meaning-intimacy']",js_new:"component.meaning['intimacy']"},{old:"--nc-ui-meaning-energy",new:"--nc-meaning-energy",js_old:"semantic['meaning-energy']",js_new:"component.meaning['energy']"},{old:"--nc-ui-meaning-tension",new:"--nc-meaning-tension",js_old:"semantic['meaning-tension']",js_new:"component.meaning['tension']"},{old:"--nc-ui-meaning-ambiguity",new:"--nc-meaning-ambiguity",js_old:"semantic['meaning-ambiguity']",js_new:"component.meaning['ambiguity']"},{old:"--nc-ui-meaning-movement",new:"--nc-meaning-movement",js_old:"semantic['meaning-movement']",js_new:"component.meaning['movement']"},{old:"--nc-ui-meaning-highlight",new:"--nc-meaning-highlight",js_old:"semantic['meaning-highlight']",js_new:"component.meaning['highlight']"},{old:"--nc-ui-drawer-bg",new:"--nc-situation-drawer-bg",js_old:"semantic['drawer-bg']",js_new:"component.situation['drawer-bg']"},{old:"--nc-ui-drawer-width",new:"--nc-situation-drawer-width",js_old:"semantic['drawer-width']",js_new:"component.situation['drawer-width']"},{old:"--nc-ui-map-marker-off",new:"--nc-situation-map-marker-off",js_old:"semantic['map-marker-off']",js_new:"component.situation['map-marker-off']"},{old:"--nc-ui-chart-tick-size",new:"--nc-situation-chart-tick-size",js_old:"semantic['chart-tick-size']",js_new:"component.situation['chart-tick-size']"},{old:"--nc-ui-chart-tooltip-size",new:"--nc-situation-chart-tooltip-size",js_old:"semantic['chart-tooltip-size']",js_new:"component.situation['chart-tooltip-size']"}]},pb={"surface-page":"color",text:"color","text-sub":"color",divider:"color","surface-raised":"color",accent:"color","on-accent":"color",danger:"color","module-bg-adjacent-1":"color","module-bg-adjacent-2":"color","module-bg-adjacent-3":"color","module-bg-adjacent-4":"color","module-bg-stack-1":"color","module-bg-stack-2":"color","module-bg-stack-3":"color","module-bg-stack-4":"color","module-sub-stack-1":"color","module-sub-stack-2":"color","module-sub-stack-3":"color","module-sub-stack-4":"color","module-div-stack-1":"color","module-div-stack-2":"color","module-div-stack-3":"color","module-div-stack-4":"color","module-pad":"length","module-pad-y-desktop":"length","module-pad-x-desktop":"length","module-pad-x-slim":"length","module-slim-column":"length","target-min":"length","target-min-coarse":"length","stack-card-pad-y":"length","font-ui":"family","font-readout":"family","title-size":"length","title-size-slim":"length","title-weight":"other","title-tracking":"other","label-size":"length","label-weight":"other","label-tracking":"other","readout-size":"length","readout-size-small":"length","body-size":"length","slot-font-size":"length","slider-track":"color","slider-progress":"color","slider-thumb":"color","slider-thumb-size":"length","focus-ring":"color","focus-width":"length","focus-width-strong":"length",playhead:"color","playhead-width":"length","playhead-offset":"length",hairline:"length","rule-strong":"length","slot-size":"length","slot-span":"length","slot-block":"length","accent-tint":"color","accent-soft":"color","accent-faint":"color","beat-gap":"length","row-inset":"length","marker-width":"length","slot-radius":"length","slot-gap":"length","slot-filled-bg":"color","slot-active-bg":"color","slot-active-ink":"color","sparkle-size":"length","sparkle-icon-size":"length","label-on-fill-dark":"color","label-on-fill-light":"color","curve-stroke":"length","trace-stroke":"length","grid-stroke":"length","transition-feedback":"duration","motion-fade":"duration","motion-fade-out":"duration","motion-slide":"duration","motion-fade-easing":"other","motion-fade-out-easing":"other","motion-slide-easing":"other","motion-press-easing":"other","motion-thumb":"duration","motion-thumb-easing":"other","motion-meter-rise":"duration","motion-meter-fall":"duration","motion-meter-easing":"other","motion-meter-hold":"duration","meter-fill":"color","meter-peak":"color","meter-hold-mark":"color","meter-clip":"color","meter-track":"color","meter-width":"length","clip-size":"length","fx-level-bar":"length","fx-level-height":"length","fx-level-fold-length":"length","fx-level-in":"color","fx-level-out":"color","fx-level-hot":"color","fader-height":"length","fader-cap-width":"length","fader-cap-height":"length","fader-cap":"color","fader-cap-line":"color","fader-track":"color","strip-width":"length","strip-width-master":"length","scale-size":"length","fx-card-width":"length","fx-fold-width":"length","fx-fold-width-slim":"length","eq-graph-height":"length","eq-graph-height-max":"length","level-steps-height":"length","level-steps-height-max":"length","level-steps-curve":"color","level-steps-bar":"color","level-steps-free":"color","eq-node-size":"length","eq-graph-bg":"color","eq-curve":"color","eq-fill":"color","eq-grid":"color","eq-spectrum":"color","eq-band-1":"color","eq-band-2":"color","eq-band-3":"color","eq-band-4":"color","eq-band-5":"color","eq-panel-layer":"other","strip-fold-width":"length","head-margin-compact":"length","motion-press":"duration","control-weight":"other","tab-size":"length","tab-pad-y":"length","tab-mark":"length","select-pad-end":"length","select-mark":"length","select-mark-h":"length","select-mark-inset":"length","page-head-layer":"other","page-head-bg":"color","instrument-astrid":"color","instrument-petra":"color","instrument-olive":"color","instrument-lucy":"color","instrument-nyx":"color","instrument-calliope":"color","fader-cap-master":"color","strip-hacks-text":"color","strip-alt-bg":"color","strip-shade-1":"color","strip-shade-2":"color","strip-shade-3":"color","strip-shade-4":"color","strip-shade-5":"color","strip-shade-6":"color","strip-shade-7":"color","strip-shade-8":"color","strip-bg":"color","strip-divider":"color","page-title-size":"length","page-title-tracking":"other","page-sub-size":"length","page-sub-gap":"length","page-action-gap":"length","page-pad-x":"length","page-pad-x-md":"length","page-pad-x-xl":"length","page-pad-y":"length","page-pad-y-md":"length","page-head-gap":"length","page-head-gap-md":"length","page-body-gap":"length","page-body-gap-lg":"length","filter-lowpass":"color","filter-highpass":"color","filter-bandpass":"color","toast-bg":"color","toast-text":"color","toast-action":"color","toast-font-size":"length","toast-pad-x":"length","toast-gap":"length","toast-radius":"length","toast-offset":"length","toast-anchor-gap":"length","toast-target":"length","move-size":"length","move-icon":"length","move-gap":"length","move-row-gap":"length","move-label-width":"length","on-danger":"color","dialog-scrim":"color","fill-rack":"color","fill-panel":"color","fill-cell":"color","fill-radius":"length","fill-cell-radius":"length","fill-gutter":"length","dialog-width":"length","dialog-pad":"length","dialog-gap":"length","dialog-button-gap":"length","dialog-radius":"length","dialog-leading":"other","module-gap":"length","control-gap":"length","header-gap":"length","head-margin":"length","name-width":"length","slider-pitch":"length","knob-size":"length","display-height":"length","button-tracking":"other","button-pad-y":"length","fx-name-weight":"other","label-leading":"other"},hb={"step-cell-off":"color","step-cell-on":"color","step-cell-ink":"color","step-cell-accent":"color","step-cell-size":"length","step-gap":"length",playhead:"color","track-mute":"color","track-solo":"color","velocity-bar":"color","velocity-min":"color","velocity-max":"color","accent-mark":"color","accent-mark-size":"length","step-mark-size":"length","step-mark-inset":"length","bar-accent":"color","lane-1":"color","lane-2":"color","lane-3":"color","lane-4":"color","sparkle-gap":"length","morph-max":"length","morph-min":"length","morph-readout":"length","brand-size":"length","brand-tracking":"other","brand-weight":"other","brand-sub-size":"length","brand-sub-gap":"length"},fb={"surprise-fill":"color","surprise-ink":"color","surprise-on":"color","surprise-on-ink":"color","velocity-fill":"color"},Ai={};for(let[e,t]of Object.entries(pb))Ai[e]={prop:`--nc-ui-${e}`,kind:t,tier:"semantic"};for(let[e,t]of Object.entries(fb))Ai[e]={prop:`--nc-ui-${e}`,kind:t,tier:"runtime"};for(let[e,t]of Object.entries(hb))Ai[`rhythm.${e}`]={prop:`--nc-rhythm-${e}`,kind:t,tier:"rhythm"};new Map(ub.renames.map(e=>[e.old,e.new]));function Pu(e){let t=Ai[e];if(!t)throw new Error(`Unknown token "${e}". Add it to src/alias.js.`);return t}function me(e){return Pu(e).prop}function s(e){return`var(${me(e)})`}function mb(e,t){if(!(e instanceof Element))return 0;let n=Number.parseFloat(getComputedStyle(e).getPropertyValue(me(t)));return Number.isFinite(n)?n:0}function $e(e,t){let n=Pu(t),a=e.ownerDocument??document,o=a.createElement("span");o.dataset.ncLive=t,o.style.position="absolute",o.style.pointerEvents="none";let i=`var(${n.prop})`;n.kind==="family"?o.style.fontFamily=i:n.kind==="length"||n.kind==="other"||n.kind==="duration"?o.style.paddingLeft=i:o.style.color=i,(e instanceof Element?e:a.documentElement).append(o);let r=(a.defaultView??window).getComputedStyle(o),l=n.kind==="family"?r.fontFamily:n.kind==="color"?r.color:r.paddingLeft;return o.remove(),l}function Ou(e){return e==="hp"?"filter-highpass":e==="bp"?"filter-bandpass":"filter-lowpass"}function gb(e){let t=e.ownerDocument??document,n=t.createElement("span");n.style.fontFamily=s("font-ui"),n.style.fontSize=s("label-size"),n.style.fontWeight=s("label-weight"),(e instanceof Element?e:t.documentElement).append(n);let a=(t.defaultView??window).getComputedStyle(n).font;return n.remove(),a}var bb="[data-modulated], [data-modulated] *";function Xi(e){let t=`${e}.nc-group[data-nc-collapse="phone"]`;return`  ${t} { display: flex; }
  ${t} > .nc-group-toggle { display: grid; }
  ${t} > .nc-group-body { display: flex; }
  ${t}[data-nc-open="false"] > .nc-group-body { display: none; }`}function vc(e){let t=`${e}.nc-stack[data-nc-layout="adjacent"]`;return`  ${t} {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, calc(${s("module-slim-column")} * 2)), 1fr));
    align-items: start;
  }
  ${t} > .nc-module { border-inline-end: ${s("hairline")} solid ${s("divider")}; }
  /* Two rows tall as well, so the modules after it fill the column beside it before a new row starts. */
  ${t} > .nc-module[data-nc-lead]:not([data-nc-slim]) { grid-column: span 2; grid-row: span 2; }`}function Qi(e){return`  background-image: conic-gradient(from -45deg at 50% 100%, ${s(e)} 90deg, transparent 0);`}function yb(){let e=a=>`
    .nc-module[data-nc-place="stack"][data-nc-shade="${a}"],
    .nc-ui-fx[data-nc-depth="${a}"] {
      background: ${s(`module-bg-stack-${a}`)};
      ${me("text-sub")}: ${s(`module-sub-stack-${a}`)};
      ${me("divider")}: ${s(`module-div-stack-${a}`)};
      ${me("slider-track")}: ${s(`module-div-stack-${a}`)};
    }`,t=a=>`.nc-module[data-nc-place="adjacent"][data-nc-shade="${a}"] { background: ${s(`module-bg-adjacent-${a}`)}; }`,n=a=>a<4?`.nc-module[data-nc-shade="${a}"] .nc-section[data-nc-inset="true"] { background: ${s(`module-bg-adjacent-${a+1}`)}; }`:`.nc-module[data-nc-shade="${a}"] .nc-section[data-nc-inset="true"] {
      background: ${s("module-bg-stack-1")};
      ${me("text-sub")}: ${s("module-sub-stack-1")};
      ${me("divider")}: ${s("module-div-stack-1")};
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
${bb} { transition: none; }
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
${Qi("text-sub")}
  background-size: ${s("select-mark")} ${s("select-mark-h")};
  background-position: right ${s("select-mark-inset")} top 55%;
  background-repeat: no-repeat;
  background-origin: border-box;
}
.nc-dd { appearance: none; }
:is(.nc-select, .nc-dd):is(:hover, :focus):not(:disabled) {
${Qi("text")}
}
:is(.nc-select, .nc-dd):disabled {
${Qi("divider")}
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
/* A selected dot's sliders (Peter, 2026-12-06): the selected-row tint, edge to edge into the module padding as a lane
   row's, with a marker in the dot's own colour. Nothing moves: the inset and the padding cancel. */
[data-nc-eq-linked] {
  margin-inline: calc(-1 * ${s("row-inset")});
  padding-inline: ${s("row-inset")};
  background: ${s("accent-tint")};
  box-shadow: inset ${s("marker-width")} 0 0 var(--nc-eq-tone, ${s("accent")});
}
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
/* A number to type or nudge (nudge-field.js; LUCY's Start, End and Length in ms): ◀ [value unit] ▶. The arrows are
   quiet icons with small corners (no pills); the value sits on a hairline that takes the accent while it is typed in. */
.nc-nudge { display: inline-flex; align-items: center; gap: ${s("slot-gap")}; white-space: nowrap; }
.nc-nudge-step {
  width: calc(${s("control-gap")} * 4);
  height: calc(${s("control-gap")} * 6);
  padding: 0;
  border: 0;
  border-radius: ${s("slot-radius")};
  background: transparent;
  color: ${s("text-sub")};
  font-size: ${s("readout-size-small")};
  line-height: 1;
  cursor: pointer;
}
.nc-nudge-step:hover { color: ${s("text")}; background: ${s("divider")}; }
.nc-nudge-step:disabled { color: ${s("divider")}; background: transparent; cursor: default; }
.nc-nudge-step:focus-visible { outline: ${s("focus-width")} solid ${s("focus-ring")}; outline-offset: 0; }
.nc-nudge-field {
  display: inline-flex;
  align-items: baseline;
  gap: ${s("control-gap")};
  padding: ${s("slot-gap")} ${s("control-gap")};
  border-bottom: ${s("hairline")} solid ${s("divider")};
  font-family: ${s("font-readout")};
  font-size: ${s("readout-size")};
}
.nc-nudge-field:focus-within { border-bottom-color: ${s("accent")}; }
.nc-nudge-input {
  min-width: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: ${s("text")};
  font: inherit;
  text-align: right;
}
.nc-nudge-input:focus { outline: none; }
.nc-nudge-input:disabled { color: ${s("text-sub")}; }
.nc-nudge-unit { font-style: normal; color: ${s("text-sub")}; font-size: ${s("readout-size-small")}; }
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
/* In an FX card that scrolls (a tall one, the Filter's on its own LFO), a note keeps its line instead of shrinking away. */
.nc-ui-fx > .nc-note { flex-shrink: 0; }
/* A curve that needs no name on screen (\`bare\`, the Filter's): the label stays for screen readers, the curve takes the row. */
.nc-field[data-nc-bare] > .nc-label {
  position: absolute;
  width: ${s("hairline")};
  height: ${s("hairline")};
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.nc-field[data-nc-bare] > .nc-label + .nc-canvas { min-width: 100%; }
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
  ${me("text-sub")}: ${s("module-sub-stack-1")};
  ${me("divider")}: ${s("module-div-stack-1")};
  ${me("slider-track")}: ${s("module-div-stack-1")};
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
  ${me("text-sub")}: ${s("module-sub-stack-1")};
  ${me("divider")}: ${s("module-div-stack-1")};
  ${me("slider-track")}: ${s("module-div-stack-1")};
}
.nc-module-body[data-nc-layout="console"] > [data-nc-area="master"] {
  grid-area: master;
  align-items: center;
  padding-inline: ${s("control-gap")} ${s("module-pad")};
  padding-bottom: ${s("module-pad")};
  background: ${s("module-bg-stack-1")};
  ${me("text-sub")}: ${s("module-sub-stack-1")};
  ${me("divider")}: ${s("module-div-stack-1")};
  ${me("slider-track")}: ${s("module-div-stack-1")};
}
.nc-module-body[data-nc-layout="console"] .nc-ui-fx {
  margin: 0;
  padding: ${s("stack-card-pad-y")} ${s("module-pad")} ${s("module-pad")};
  ${me("text-sub")}: inherit;
  ${me("divider")}: inherit;
  ${me("slider-track")}: inherit;
}
.nc-module-body[data-nc-layout="console"] .nc-ui-fx[data-nc-depth="1"] { --nc-fx-card-bg: ${s("module-bg-adjacent-2")}; background: var(--nc-fx-card-bg); }
.nc-module-body[data-nc-layout="console"] .nc-ui-fx[data-nc-depth="2"] { --nc-fx-card-bg: ${s("module-bg-adjacent-3")}; background: var(--nc-fx-card-bg); }
.nc-module-body[data-nc-layout="console"] .nc-ui-fx[data-nc-depth="3"] { --nc-fx-card-bg: ${s("module-bg-adjacent-4")}; background: var(--nc-fx-card-bg); }
/* In the console a card is a column: a select row gets the same space under it as a slider row. */
.nc-module-body[data-nc-layout="console"] .nc-ui-fx { display: flex; flex-direction: column; gap: ${s("module-gap")}; }
.nc-module-body[data-nc-layout="console"] .nc-ui-fx > .nc-field:not([data-nc-slider]) { padding-bottom: ${s("module-gap")}; }
/* More's rows keep the same leading as the card's own (Peter, 2026-12-11: "the MORE section ... is way too tightly
   designed. Put more vertical space between all the adjusters and dropdown"): a gap under its label and between every
   row, and a dropdown keeps the gap under it, as above. */
.nc-module-body[data-nc-layout="console"] .nc-ui-fx > .nc-ui-more > :not(summary) { margin-top: ${s("module-gap")}; }
.nc-module-body[data-nc-layout="console"] .nc-ui-fx > .nc-ui-more > .nc-field:not([data-nc-slider]) { padding-bottom: ${s("module-gap")}; }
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
.nc-strip[data-nc-shade]:not([data-nc-shade="1"]):not([data-nc-shade="2"]):not([data-nc-master]) > .nc-strip-ms { ${me("divider")}: color-mix(in oklab, ${s("text-sub")} 30%, var(--nc-strip-shade)); }
/* …and the knob rings' and the meter's unlit track, which (div-0) vanishes on the middle light greys. */
.nc-strip[data-nc-shade]:not([data-nc-shade="1"]):not([data-nc-shade="2"]):not([data-nc-master]) { ${me("meter-track")}: color-mix(in oklab, ${s("text-sub")} 30%, var(--nc-strip-shade)); }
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
.nc-strip:not([data-nc-master]) > .nc-strip-ms { ${me("divider")}: ${s("strip-divider")}; }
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
${vc("")}
}
@media (max-width: 1023px) {
${vc("html[data-nc-landscape] ")}
}
/* Phone-only groups fold on phones: portrait, a landscape phone, and a Studio frame on a landscape phone. */
@media (max-width: 768px) {
${Xi("")}
}
@media (orientation: landscape) and (max-height: 500px) and (max-width: 1023px) {
${Xi("")}
}
@media (max-width: 1023px) {
${Xi("html[data-nc-landscape] ")}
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
`}var Zi=null,vb="nc-ui-fallback";function Iu(e=globalThis.document){if(!e?.documentElement||(e.documentElement,Zi&&Zi.ownerDocument===e))return;let t=e.createElement("style");t.dataset.ncKit="",t.textContent=`@layer ${vb} {
${yb()}
}
`,e.head.append(t),Zi=t}var wb=new URL("/lucy/assets/confirm-DwyQU4Nn.css",import.meta.url).href,kb=e=>{let t=e.querySelector?.("link[data-nc-ui-confirm]");return!t&&e.head&&(t=e.createElement("link"),t.rel="stylesheet",t.href=wb,t.dataset.ncUiConfirm="",t.ncWait=new Promise(n=>{let a=()=>{t.ncWait=null,n()};t.onload=a,t.onerror=a}),e.head.append(t)),t?.ncWait};typeof document<"u"&&kb(document);function jr(e={}){let t=e.doc??globalThis.document,n=t.createElement("button");n.type="button",n.className="nc-ui-switch",n.setAttribute("role","switch"),e.id&&(n.id=e.id),e.labelledBy?n.setAttribute("aria-labelledby",e.labelledBy):e.label&&n.setAttribute("aria-label",e.label);let a=t.createElement("span");a.className="nc-ui-switch-text",a.setAttribute("aria-hidden","true");let o=t.createElement("span");o.dataset.ncOn="",o.textContent=e.onText??"On";let i=t.createElement("span");i.dataset.ncOff="",i.textContent=e.offText??"Off",a.append(o,i),n.append(a);let r=!1,l=d=>{r=d===!0,n.setAttribute("aria-checked",r?"true":"false")};l(e.checked);let c=()=>{l(!r),e.onChange?.(r)};return n.addEventListener("click",c),{el:n,get checked(){return r},set:l,destroy(){n.removeEventListener("click",c),n.remove()}}}function xb(e){let t=e.doc??globalThis.document,n=t.createElement("span");n.className="nc-nudge",e.id&&(n.dataset.ncId=e.id);let a=(p,f)=>{let m=t.createElement("button");return m.type="button",m.className="nc-nudge-step",m.dataset.dir=p>0?"more":"less",m.setAttribute("aria-label",f),m.textContent=p>0?"▶":"◀",m.addEventListener("click",g=>e.onNudge?.(p,g.shiftKey,!1)),m},o=a(-1,e.less??`${e.label}: less`),i=a(1,e.more??`${e.label}: more`),r=t.createElement("label");r.className="nc-nudge-field";let l=t.createElement("input");if(l.type="text",l.className="nc-nudge-input",l.inputMode="decimal",l.spellcheck=!1,l.autocomplete="off",l.size=e.size??7,l.setAttribute("aria-label",e.label),e.id&&(l.id=e.id),r.append(l),e.unit){let p=t.createElement("i");p.className="nc-nudge-unit",p.setAttribute("aria-hidden","true"),p.textContent=e.unit,r.append(p)}n.append(o,r,i);let c=e.value??"",d=!1;l.value=c;let u=()=>{if(!d)return;d=!1;let p=l.value;l.value=c,e.onCommit?.(p)};return l.addEventListener("input",()=>{d=!0}),l.addEventListener("keydown",p=>{if(p.key==="Enter")p.preventDefault(),u(),l.select?.();else if(p.key==="Escape"){if(!d)return;p.preventDefault(),p.stopPropagation(),d=!1,l.value=c}else(p.key==="ArrowUp"||p.key==="ArrowDown")&&(p.preventDefault(),u(),e.onNudge?.(p.key==="ArrowUp"?1:-1,p.shiftKey,p.repeat))}),l.addEventListener("blur",u),{el:n,input:l,less:o,more:i,set(p){c=p,!d&&l.value!==p&&(l.value=p)},setDisabled(p){l.disabled=p,o.disabled=p,i.disabled=p}}}var _u=new WeakMap,wc=.25;function $b(e){let t=e.doc??globalThis.document,n=t.createElement("div");n.className="nc-fader",n.tabIndex=0,n.setAttribute("role","slider"),n.setAttribute("aria-orientation","vertical"),n.setAttribute("aria-valuemin","0"),n.setAttribute("aria-valuemax","1");let a=t.createElement("span");a.className="nc-fader-track",a.setAttribute("aria-hidden","true");let o=t.createElement("span");o.className="nc-fader-cap",o.setAttribute("aria-hidden","true"),n.append(a,o);let i=0,r=e.step??.005,l=e.onChange,c=e.onReset,d=h=>Math.min(1,Math.max(0,h)),u=()=>{n.style.setProperty("--fader-pos",String(i)),n.setAttribute("aria-valuenow",String(Math.round(i*1e3)/1e3))},p=h=>{let y=d(h);y!==i&&(i=y,u(),l?.(y))},f=0,m=!1;n.addEventListener("pointerdown",h=>{if(h.button!==0)return;h.preventDefault(),n.focus?.({preventScroll:!0});let y=n.getBoundingClientRect();h.target!==o&&y.height>0&&p(1-(h.clientY-y.top)/y.height),f=h.clientY,m=!0,n.dataset.dragging="true",n.setPointerCapture?.(h.pointerId)}),n.addEventListener("pointermove",h=>{if(!m)return;let y=n.getBoundingClientRect().height||1,v=(f-h.clientY)/y*(h.shiftKey?wc:1);f=h.clientY,p(i+v)});let g=()=>{m=!1,delete n.dataset.dragging};n.addEventListener("pointerup",g),n.addEventListener("pointercancel",g),n.addEventListener("lostpointercapture",g),n.addEventListener("dblclick",h=>{h.preventDefault(),c?.()}),n.addEventListener("keydown",h=>{let y=h.shiftKey?r*wc:r,v={ArrowUp:i+y,ArrowRight:i+y,ArrowDown:i-y,ArrowLeft:i-y,PageUp:i+r*10,PageDown:i-r*10,Home:0,End:1};h.key in v&&(h.preventDefault(),p(v[h.key]))});let b={el:n,get value(){return i},get dragging(){return m},set(h){m||(i=d(Number(h)||0),u())},setText(h){h?n.setAttribute("aria-valuetext",h):n.removeAttribute("aria-valuetext")},setLabel(h){n.setAttribute("aria-label",h)},configure(h){typeof h.step=="number"&&h.step>0&&(r=h.step),h.onChange&&(l=h.onChange),h.onReset&&(c=h.onReset)}};return b.setLabel(e.label),b.set(e.value??0),b.setText(e.valueText),_u.set(n,b),b}function Mb(e){return _u.get(e)}var Hu=new WeakMap,Ab=.2,Sb=1.5,Eb=.5;function Tb(e,t){let n=String(e??"").trim(),a=Number.parseFloat(n);return Number.isFinite(a)?n.endsWith("ms")?a/1e3:a:t}function kc(e,t,n){let a=e.ownerDocument?.defaultView??globalThis;return typeof a.getComputedStyle!="function"?n:Tb(a.getComputedStyle(e).getPropertyValue(me(t)),n)}function Lb(e){let t=e.doc??globalThis.document,n=e.channels===2?2:1,a=t.createElement("div");a.className="nc-meter",a.dataset.ncChannels=String(n);let o=t.createElement("button");o.type="button",o.className="nc-meter-clip",o.dataset.lit="false";let i=t.createElement("div");i.className="nc-meter-bars",i.setAttribute("aria-hidden","true");let r=[];for(let b=0;b<n;b++){let h=t.createElement("span");h.className="nc-meter-bar";let y=t.createElement("span");y.className="nc-meter-peak";let v=t.createElement("span");v.className="nc-meter-rms";let k=t.createElement("span");k.className="nc-meter-hold",h.append(y,v,k),i.append(h),r.push({peak:y,rms:v,hold:k,shown:{peak:-1,rms:-1,hold:-1},level:{peak:0,rms:0},holdAt:0,holdAge:0})}a.append(o,i);let l=e.label,c=e.onClear,d=!1,u=-1,p=-1,f=()=>{o.dataset.lit=d?"true":"false",o.setAttribute("aria-pressed",d?"true":"false"),o.setAttribute("aria-label",d?`${l} clipped: clear`:`${l} clip light`),o.title=d?"Clipped. Click to clear":"Clip light"},m=(b,h,y,v)=>{let k=Math.round(v*1e3)/1e3;y[h]!==k&&(y[h]=k,b.style.transform=h==="hold"?`translateY(${Math.round((1-k)*1e3)/10}%)`:`scaleY(${k})`)};o.addEventListener("click",()=>{g.clear(),c?.()});let g={el:a,get clipped(){return d},update(b,h){u<0&&(u=kc(a,"motion-meter-fall",Ab)),p<0&&(p=kc(a,"motion-meter-hold",Sb));let y=Math.max(0,Math.min(.25,Number(h)||0)),v=u>0?Math.exp(-y/u):0;r.forEach((k,A)=>{let L=b[A]??b[0]??{peak:0,rms:0},x=Math.min(1,Math.max(0,Number(L.peak)||0)),w=Math.min(x,Math.max(0,Number(L.rms)||0));L.over&&g.clip(),k.level.peak=x>=k.level.peak?x:x+(k.level.peak-x)*v,k.level.rms=w>=k.level.rms?w:w+(k.level.rms-w)*v,k.holdAge+=y,x>=k.holdAt?(k.holdAt=x,k.holdAge=0):k.holdAge>p&&(k.holdAt=Math.max(x,k.holdAt-Eb*y)),m(k.peak,"peak",k.shown,k.level.peak),m(k.rms,"rms",k.shown,k.level.rms),m(k.hold,"hold",k.shown,k.holdAt),k.hold.dataset.off=k.holdAt<=.001?"true":"false"})},clip(){d||(d=!0,f())},clear(){d=!1,f()},reset(){for(let b of r)b.level.peak=0,b.level.rms=0,b.holdAt=0,b.holdAge=0,m(b.peak,"peak",b.shown,0),m(b.rms,"rms",b.shown,0),m(b.hold,"hold",b.shown,0),b.hold.dataset.off="true"},setLabel(b){l=b,f()},configure(b){b.onClear&&(c=b.onClear)}};return f(),g.reset(),Hu.set(a,g),g}function Cb(e){return e?Hu.get(e):void 0}var Nb=3,Fb=new Set(["freq","q","rate","time","log"]);function Wr(e,t,n){return!e||!Fb.has(e)||!(n>t)?"linear":t>0?"log":"power"}function Si(e,t,n){return Wr(e,t,n)!=="linear"}function Ho(e,t,n,a){let o=Number(a);if(!(n>t)||!Number.isFinite(o))return 0;let i=Math.min(n,Math.max(t,o)),r=Wr(e,t,n);if(r==="log")return Math.log(i/t)/Math.log(n/t);let l=(i-t)/(n-t);return r==="power"?Math.cbrt(l):l}function ju(e,t,n,a){let o=Math.min(1,Math.max(0,Number(a)||0)),i=Wr(e,t,n);return i==="log"?t*(n/t)**o:t+(n-t)*(i==="power"?o**Nb:o)}function Wu(e,t,n,a){let o=Math.min(n,Math.max(t,e));if(a>0){o=t+Math.round((o-t)/a)*a;let i=Math.min(12,Math.max(0,Math.ceil(-Math.log10(a))+1));o=Number(o.toFixed(i)),o=Math.min(n,Math.max(t,o))}return o}function Ur(e,t,n,a){return Math.round(Ho(e,t,n,a)*1e3)}function Bs(e,t,n,a,o){return Wu(ju(e,t,n,Number(a)/1e3),t,n,o)}function zb(e,t,n=!1){let a=Number(e)||0,o=n?1:1e3/100,i=null;return t==="ArrowRight"||t==="ArrowUp"?i=a+o:t==="ArrowLeft"||t==="ArrowDown"?i=a-o:t==="PageUp"?i=a+1e3/10:t==="PageDown"?i=a-1e3/10:t==="Home"?i=0:t==="End"&&(i=1e3),i===null?null:Math.min(1e3,Math.max(0,Math.round(i)))}function Uu(e,t,n,a,o,i=!1,r){let l=Ur(e,t,n,a),c=zb(l,o,i);if(c===null)return null;let d=Bs(e,t,n,c,r),u=Math.sign(c-l),p=Wu(Number(a),t,n,r);for(;u!==0&&d===p&&c>0&&c<1e3;)c+=u,d=Bs(e,t,n,c,r);return d}function Db(e){return!e||e.options?"linear":typeof e.taper=="string"?e.taper:e.curve==="log"?"freq":e.unit==="ms"||/_ms$/.test(String(e.key??""))||e.key==="predelay"?"time":"linear"}function xc(e){let t=Number(e);return t>0&&Number.isFinite(t)?Math.log1p(t/.03):0}function Rb(e,t,n,a=n/6){let o=e.some(u=>u===null),i=Math.max(0,n-(o?a:0)),r=e.reduce((u,p,f)=>p===null?u:u+xc(t[f]),0),l=r>0?i/r:0,c=e.map(u=>u===null?0:Math.min(i,xc(u)*l));if(o){let u=c.reduce((f,m)=>f+m,0),p=e.indexOf(null);c[p]=Math.max(a,n-u)}let d=[0];for(let u of c)d.push(Math.round((d[d.length-1]+u)*100)/100);return o&&(d[d.length-1]=n),d}function Bb(e){let t=Math.max(1,e.clientWidth||0),n=Math.max(1,e.clientHeight||0),a=e.ownerDocument.defaultView?.devicePixelRatio||1,o=Math.max(1,Math.floor(t*a)),i=Math.max(1,Math.floor(n*a));(e.width!==o||e.height!==i)&&(e.width=o,e.height=i);let r=e.getContext("2d");return r?.setTransform(a,0,0,a,0,0),{ctx:r,w:t,h:n}}function Zt(e){return Math.max(0,Math.min(1,e))}function Vr(e,t){let{ctx:n,w:a,h:o}=Bb(e);if(!n)return;n.clearRect(0,0,a,o);let i=gb(e);if(t.paint==="swatch"){let c=$e(e,"accent"),d=$e(e,"rhythm.step-cell-on");e.dataset.ncAccent=c,e.dataset.ncStep=d,n.fillStyle=c,n.fillRect(0,0,a/2,o),n.fillStyle=d,n.fillRect(a/2,0,a/2,o);return}if(t.paint==="filter"&&typeof t.hz=="number"){Pb(n,a,o,t,e,i);return}if(t.paint==="filter"){let c=t.mode??"lp",d=$e(e,Ou(c)),u=$e(e,"divider"),p=Zt(t.cutoff??.5),f=.08+(1-Zt(t.resonance??.2))*.22;n.strokeStyle=u,n.beginPath(),n.moveTo(0,o*.72),n.lineTo(a,o*.72),n.stroke(),n.beginPath();for(let m=0;m<=a;m++){let g=m/Math.max(1,a),b=0;c==="lp"?b=g<p?1:Math.max(0,1-(g-p)/f):c==="hp"?b=g>p?1:Math.max(0,1-(p-g)/f):b=Math.max(0,1-Math.abs(g-p)/f);let h=o*.78-b*o*.62;m===0?n.moveTo(m,h):n.lineTo(m,h)}n.strokeStyle=d,n.stroke(),n.fillStyle=$e(e,"text-sub"),n.font=i,n.fillText(c.toUpperCase(),0,o),e.dataset.ncAccent=d;return}if(t.paint==="envelope"){n.strokeStyle=$e(e,"accent");let c=Math.max(0,t.attack??0),d=Math.max(0,t.decay??.4),[u,p,f]=Rb([c,d],t.max??[1,4],a),m=2,g=o-1;n.beginPath(),n.moveTo(u,g),n.lineTo(p,m);let b=Math.max(1,Math.ceil(f-p));for(let h=1;h<=b;h++){let y=h/b;n.lineTo(p+(f-p)*y,g-(g-m)*Math.exp(-4.6*y)*(1-y*.01))}n.lineTo(f,g),n.lineTo(a,g),n.stroke(),e.dataset.ncAccent=n.strokeStyle;return}if(t.paint==="waveform"){let c=Array.isArray(t.peaks)?t.peaks:[],[d,u]=Array.isArray(t.region)?t.region:[0,1],p=$e(e,"accent"),f=$e(e,"text-sub"),m=o/2;n.fillStyle=$e(e,"accent-soft"),n.fillRect(Zt(d)*a,0,(Zt(u)-Zt(d))*a,o),n.strokeStyle=$e(e,"divider"),n.beginPath(),n.moveTo(0,m),n.lineTo(a,m),n.stroke();let g=Math.floor(c.length/2);for(let b=0;b<g;b++){let h=(b+.5)/g*a,y=Math.max(-1,Math.min(1,c[b*2]??0)),v=Math.max(-1,Math.min(1,c[b*2+1]??0)),k=(b+.5)/g;n.strokeStyle=k>=d&&k<=u?p:f,n.beginPath(),n.moveTo(h,m-v*(m-1)),n.lineTo(h,m-y*(m-1)+.5),n.stroke()}n.strokeStyle=p;for(let b of[d,u,...Array.isArray(t.markers)?t.markers:[]]){let h=Math.round(Zt(b)*(a-1))+.5;n.beginPath(),n.moveTo(h,0),n.lineTo(h,o),n.stroke()}typeof t.position=="number"&&t.position>=0&&(n.fillStyle=$e(e,"text"),n.fillRect(Math.round(Zt(t.position)*(a-1)),0,1,o)),g||(n.fillStyle=f,n.font=i,n.fillText(t.empty??"Empty",0,m+4)),e.dataset.ncAccent=p;return}if(t.paint==="meter"){let c=Zt(t.level??0);n.fillStyle=$e(e,"divider"),n.fillRect(0,o*.4,a,o*.2),n.fillStyle=$e(e,"accent"),n.fillRect(0,o*.4,a*c,o*.2),e.dataset.ncAccent=n.fillStyle;return}let r=Math.max(1,t.steps??16),l=((t.step??0)%r+r)%r;n.fillStyle=$e(e,"rhythm.step-cell-off"),n.fillRect(0,o*.45,a,o*.1),n.fillStyle=$e(e,"rhythm.playhead"),n.fillRect(l/r*a,o*.3,Math.max(1,a/r),o*.4),e.dataset.ncAccent=$e(e,"accent")}var Ca=20,qs=2e4,Ji=24,$c=-60;function qb(e,t,n,a,o=48e3){let i=2*Math.PI*Math.min(t,o*.49)/o,r=Math.cos(i),l=Math.sin(i)/(2*n),c,d,u;e==="hp"?[c,d,u]=[(1+r)/2,-(1+r),(1+r)/2]:e==="bp"?[c,d,u]=[l,0,-l]:[c,d,u]=[(1-r)/2,1-r,(1-r)/2];let p=1+l,f=-2*r,m=1-l,g=2*Math.PI*a/o,b=(k,A,L)=>k+A*Math.cos(g)+L*Math.cos(2*g),h=(k,A)=>-(k*Math.sin(g)+A*Math.sin(2*g)),y=Math.hypot(b(c,d,u),h(d,u)),v=Math.hypot(b(p,f,m),h(f,m));return v>0?y/v:0}function co(e,t){return Math.log(Math.max(Ca,Math.min(qs,e))/Ca)/Math.log(qs/Ca)*t}function Mc(e,t,n){let a=Math.max($c,Math.min(Ji,e));return t+(Ji-a)/(Ji-$c)*(n-t)}function Pb(e,t,n,a,o,i){let r=a.mode??"lp",l=$e(o,a.accent?"accent":Ou(r)),c=$e(o,"divider"),d=$e(o,"text-sub"),u=Number.parseFloat(String(i).match(/(\d+(?:\.\d+)?)px/)?.[1]??"10"),p=1,f=Math.max(p+4,n-u-3),m=a.q??Math.SQRT1_2,g=Array.isArray(a.swing)&&!a.open?a.swing:null,b=(k,A)=>a.open?1:a.gain?a.gain(k,A):qb(r,A,m,k,a.sampleRate),h=(k,A)=>Mc(20*Math.log10(Math.max(1e-5,b(k,A))),p,f),y=Math.round(Mc(0,p,f))+.5;e.strokeStyle=c,e.lineWidth=1,e.beginPath(),e.moveTo(0,y),e.lineTo(t,y),e.stroke();let v=k=>{e.beginPath();for(let A=0;A<=t;A++){let L=h(Ca*(qs/Ca)**(A/Math.max(1,t)),k);A===0?e.moveTo(A,L):e.lineTo(A,L)}e.stroke()};if(e.strokeStyle=l,g&&e.setLineDash?.([3,3]),v(a.hz),e.setLineDash?.([]),g){let k=a.live?.()??a.hz;e.lineWidth=1.5,v(k),e.lineWidth=1;let A=co(Math.min(g[0],g[1]),t),L=co(Math.max(g[0],g[1]),t);e.fillStyle=d,e.fillRect(A,f+1,Math.max(1,L-A),1.5);let x=co(k,t),w=h(k,k);e.fillStyle=$e(o,"accent-faint"),e.beginPath(),e.arc(x,w,6,0,2*Math.PI),e.fill(),e.fillStyle=l,e.beginPath(),e.arc(x,w,3,0,2*Math.PI),e.fill(),o.dataset.ncFilterNow=String(Math.round(k))}else delete o.dataset.ncFilterNow;if(!a.open&&!g){let k=Math.round(co(a.hz,t))+.5;e.strokeStyle=d,e.setLineDash?.([2,3]),e.beginPath(),e.moveTo(k,p),e.lineTo(k,f),e.stroke(),e.setLineDash?.([])}e.fillStyle=d,e.font=i,e.textAlign="left",e.fillText("20 Hz",0,n-1),e.textAlign="right",e.fillText("20 kHz",t,n-1),e.textAlign="left",o.dataset.ncAccent=l,o.dataset.ncFilterHz=String(Math.round(a.hz))}function Jt(e,t){let n=e.ownerDocument,a=n.createElement("span");a.style.position="absolute",a.style.color=`var(--nc-ui-${t})`,e.append(a);let o=n.defaultView.getComputedStyle(a).color;return a.remove(),o}function Ob(e){let t=e.ownerDocument,n=t.createElement("span");n.style.fontFamily="var(--nc-ui-font-ui)",n.style.fontSize="var(--nc-ui-label-size)",n.style.fontWeight="var(--nc-ui-label-weight)",e.append(n);let a=t.defaultView.getComputedStyle(n).font;return n.remove(),a}var Sn=20,Ya=2e4,Gr=Math.log(Ya/Sn),Ps=32,Ib=250,_b=-100,Hb=1200,jb=4.5,Ac=-6,bn=-96,Wb=48,Sc=[100,1e3,1e4],Ub=[6,12];function Zn(e,t){return Math.log(Math.max(Sn,Math.min(Ya,e))/Sn)/Gr*t}function $o(e,t){return Sn*Math.exp(Math.max(0,Math.min(t,e))/Math.max(1,t)*Gr)}function sn(e,t,n,a){let o=t/2-a;return t/2-Math.max(-n,Math.min(n,e))/n*o}function Vu(e){return e>=1e3?`${(e/1e3).toFixed(e>=1e4?0:1)} kHz`:`${Math.round(e)} Hz`}var Gu=e=>`${e>0?"+":e<0?"−":""}${Math.abs(Math.round(e*10)/10)} dB`;function Vb(e,t,n,a){let o=n?3:1,i=c=>({db:Math.max(-a,Math.min(a,e.db+c*o))}),r=c=>({hz:Math.max(e.minHz??Sn,Math.min(e.maxHz??Ya,e.hz*2**(c*o/6)))}),l=c=>({q:Math.max(e.minQ??.1,Math.min(e.maxQ??20,e.q*1.25**(c*o)))});switch(t){case"ArrowUp":return i(1);case"ArrowDown":return i(-1);case"ArrowRight":return e.moveHz?r(1):i(1);case"ArrowLeft":return e.moveHz?r(-1):i(-1);case"PageUp":return e.moveQ?l(1):null;case"PageDown":return e.moveQ?l(-1):null;case"Delete":case"Backspace":case"Home":return"reset";default:return null}}function Kr(e){return e.kind==="lowshelf"||e.kind==="highshelf"?.5:1}var Gb=60;function Kb(e,t,n,a){let o=a?.25:1,i=t*2**(-n*o/Gb);return{q:Math.max(e.minQ??.1,Math.min(e.maxQ??20,i))}}function Yb(e,t,n,a,o,i,r,l,c){let d=c?.25:1,u={},p=Math.max(1,i/2-l);if(u.db=Math.max(-r,Math.min(r,t.db-a*d/p*r/Kr(e))),e.moveHz){let f=t.hz*Math.exp(n*d/Math.max(1,o)*Gr);u.hz=Math.max(e.minHz??Sn,Math.min(e.maxHz??Ya,f))}return u}function Xb(e,t,n,a,o){let i=Math.max(0,n.left)+1,r=Math.min(n.right,o)-1,l=Math.min(t.width*3+a*2,r-i),c=Math.max(i,Math.min(e.left,r-l));return{left:Math.round(c-t.left),top:Math.round(e.top-t.top),width:Math.round(l)}}var Ee=new WeakMap;function Qb(e,t){let n=document.createElement("div");n.className="nc-eq",n.dataset.ncId=e.id,n.dataset.ncEq="",n.setAttribute("role","group");let a=document.createElement("div");a.className="nc-eq-plot";let o=document.createElement("canvas");o.className="nc-eq-spectrum",o.setAttribute("aria-hidden","true");let i=document.createElement("canvas");i.className="nc-eq-curve",i.setAttribute("aria-hidden","true");let r=document.createElement("span");r.className="nc-eq-tip",r.setAttribute("aria-hidden","true"),r.hidden=!0,a.append(o,i);for(let c of e.bands)a.append(Zb(n,c,t));a.append(r),a.addEventListener("click",c=>{if(!Zu(n)||c.button>0)return;let d=Qu(n)?.querySelector("[data-nc-max-toggle]");d instanceof HTMLElement&&d.click()}),n.append(a);let l=document.createElement("i");return l.className="nc-token-probe",l.dataset.ncProbe="",n.append(l),Ee.set(n,{control:e,cache:null,spec:null,active:null}),Ku(n,e),n}function Yr(e,t){return[...e.querySelectorAll(".nc-eq-node")].find(n=>n.dataset.band===t)??null}function Zb(e,t,n){let a=document.createElement("div");a.className="nc-eq-node",a.tabIndex=0,a.dataset.band=t.id,a.setAttribute("role","slider"),a.setAttribute("aria-orientation","vertical");let o=()=>{let d=n(e);return d?.type==="eqGraph"?d:null},i=()=>o()?.bands.find(d=>d.id===t.id)??null,r=null;a.addEventListener("pointerdown",d=>{if(d.button!==0)return;let u=i();if(!u)return;d.preventDefault(),a.focus({preventScroll:!0}),a.setPointerCapture?.(d.pointerId);let p=d.ctrlKey&&u.moveQ===!0;r={id:d.pointerId,x:d.clientX,y:d.clientY,start:{hz:u.hz,db:u.db,q:u.q},q:p},a.dataset.drag=p?"q":"true",en(e,t.id),es(e,t.id)}),a.addEventListener("pointermove",d=>{if(!r||d.pointerId!==r.id)return;let u=o(),p=i(),f=Ee.get(e);if(!u||!p)return;if(r.q)return u.onBand(p.id,Kb(p,r.start.q,d.clientY-r.y,d.shiftKey));if(!f?.box)return;let{w:m,h:g,pad:b}=f.box;u.onBand(p.id,Yb(p,r.start,d.clientX-r.x,d.clientY-r.y,m,g,u.range??18,b,d.shiftKey))});let l=d=>{!r||d.pointerId!==r.id||(r=null,delete a.dataset.drag,e.ownerDocument.activeElement!==a&&!a.matches(":hover")&&en(e,null))};a.addEventListener("pointerup",l),a.addEventListener("pointercancel",l),a.addEventListener("contextmenu",d=>d.preventDefault()),a.addEventListener("dblclick",d=>{d.preventDefault(),o()?.onReset?.(t.id)}),a.addEventListener("keydown",d=>{let u=o(),p=i();if(!u||!p)return;let f=Vb(p,d.key,d.shiftKey,u.range??18);f&&(d.preventDefault(),f==="reset"?u.onReset?.(p.id):u.onBand(p.id,f),en(e,p.id))});let c=null;return a.addEventListener("wheel",d=>{let u=o(),p=i();if(!u||!p?.moveQ)return;d.preventDefault();let f=d.timeStamp;(!c||f-c.t>400)&&(c={q:p.q,t:f});let m=d.deltaMode===1?d.deltaY*16:d.deltaMode===2?d.deltaY*400:d.deltaY;c.q=Math.max(p.minQ??.1,Math.min(p.maxQ??20,c.q*2**(-m/240))),c.t=f,u.onBand(p.id,{q:c.q}),en(e,p.id)},{passive:!1}),a.addEventListener("pointerenter",()=>en(e,t.id)),a.addEventListener("focus",()=>{en(e,t.id),es(e,t.id)}),a.addEventListener("pointerleave",()=>{!r&&e.ownerDocument.activeElement!==a&&en(e,null)}),a.addEventListener("blur",()=>{r||en(e,null),Ee.get(e)?.linkedBand===t.id&&es(e,null)}),a}function es(e,t){let n=Ee.get(e);if(!n)return;for(let r of n.linked??[])delete r.dataset.ncEqLinked,r.style.removeProperty("--nc-eq-tone");n.linked=[],n.linkedBand=t;let a=t?n.control.bands.find(r=>r.id===t):null;if(!a?.targets?.length)return;let o=e.ownerDocument,i=Yr(e,t)?.dataset.tone;for(let r of a.targets){let l=o.getElementById(r),c=l?.closest("[data-nc-slider], .nc-ctl")??l?.parentElement;!(c instanceof HTMLElement)||n.linked.includes(c)||(c.dataset.ncEqLinked="",i&&c.style.setProperty("--nc-eq-tone",`var(--nc-ui-eq-band-${i})`),n.linked.push(c))}}function en(e,t){let n=Ee.get(e);if(!n)return;let a=n.active!==t;n.active=t,a?ra(e):Xr(e)}function Xr(e){let t=Ee.get(e),n=e.querySelector(".nc-eq-tip");if(!t||!(n instanceof HTMLElement))return;let a=t.active?t.control.bands.find(b=>b.id===t.active):null;for(let b of e.querySelectorAll(".nc-eq-node"))b instanceof HTMLElement&&(a&&b.dataset.band===a.id?b.dataset.active="true":delete b.dataset.active);if(!a||!t.box){n.hidden=!0;return}let o=[Vu(a.hz),Gu(a.db)];a.kind==="peak"?o.push(`Q ${a.q.toFixed(1)}`):o.push(a.kind==="lowshelf"?"shelf below":"shelf above");let i=n.ownerDocument.createElement("span");i.className="nc-eq-tip-name",i.textContent=a.label,n.replaceChildren(i,...o.map(b=>{let h=n.ownerDocument.createElement("span");return h.textContent=b,h})),n.dataset.tone=String(Qr(t.control,a)),n.hidden=!1;let{w:r,h:l,pad:c}=t.box,d=Zn(a.hz,r),u=sn(a.db*Kr(a),l,t.control.range??18,c),p=n.offsetWidth,f=n.offsetHeight,m=Math.max(0,Math.min(r-p,d-p/2)),g=u-f-c*1.5>=0?u-f-c*1.5:Math.min(l-f,u+c*1.5);n.style.left=`${Math.round(m)}px`,n.style.top=`${Math.round(g)}px`}var Ec={low:1,mid:2,high:3,lowmid:4,highmid:5};function Qr(e,t){return t&&Ec[t.id]?Ec[t.id]:Math.max(0,e.bands.indexOf(t))%5+1}function Ku(e,t){let n=Ee.get(e);if(!n)return;n.control=t,e.setAttribute("aria-label",t.label??"EQ curve"),t.help?e.setAttribute("data-nc-help",t.help):e.removeAttribute("data-nc-help"),e.dataset.on=t.on===!1?"false":"true",Zr(e);let a=t.range??18;t.bands.forEach(o=>{let i=Yr(e,o.id);i instanceof HTMLElement&&(i.dataset.tone=String(Qr(t,o)),i.dataset.kind=o.kind,i.setAttribute("aria-label",`${o.label} band`),i.setAttribute("aria-valuemin",String(-a)),i.setAttribute("aria-valuemax",String(a)),i.setAttribute("aria-valuenow",String(o.db)),i.setAttribute("aria-valuetext",o.valueText??`${Gu(o.db)}, ${Vu(o.hz)}`),i.setAttribute("aria-keyshortcuts",o.moveQ?"ArrowUp ArrowDown ArrowLeft ArrowRight PageUp PageDown Delete":"ArrowUp ArrowDown Delete"),o.help?i.setAttribute("data-nc-help",o.help):i.removeAttribute("data-nc-help"))}),ra(e),i0(e)}function Yu(e){let t=Math.max(1,e.clientWidth||0),n=Math.max(1,e.clientHeight||0),a=e.ownerDocument.defaultView?.devicePixelRatio||1,o=Math.max(1,Math.round(t*a)),i=Math.max(1,Math.round(n*a));(e.width!==o||e.height!==i)&&(e.width=o,e.height=i);let r=e.getContext("2d");return r?.setTransform(a,0,0,a,0,0),{ctx:r,w:t,h:n}}function Xu(e){return{curve:Jt(e,"eq-curve"),fill:Jt(e,"eq-fill"),quiet:Jt(e,"text-sub"),grid:Jt(e,"eq-grid"),zero:Jt(e,"divider"),label:Jt(e,"text-sub"),spectrum:Jt(e,"eq-spectrum"),bands:[1,2,3,4,5].map(t=>Jt(e,`eq-band-${t}`))}}function Jb(e,t){return`${t}|${e.sampleRate??""}|${e.bands.map(n=>`${n.id}:${n.hz}:${n.db}:${n.q}`).join(",")}`}function ra(e){Ee.has(e)&&Zr(e);let t=Ee.get(e),n=e.querySelector(".nc-eq-curve");if(!t||!(n instanceof HTMLCanvasElement)||!e.isConnected)return;let a=t.control,{ctx:o,w:i,h:r}=Yu(n);if(!o)return;let l=Math.max(8,Math.round(r*.06)),c=a.range??18;t.box={w:i,h:r,pad:l},t.colours=Xu(e);let d=t.colours,u=Jb(a,i);if(!t.cache||t.cache.key!==u){let A=Math.max(64,Math.ceil(i)+1),L=new Float64Array(A);for(let w=0;w<A;w++)L[w]=$o(w/(A-1)*i,i);let x=null;try{x=typeof a.response=="function"?a.response(L):null}catch{x=null}t.cache={key:u,freqs:L,total:x?.total??new Float64Array(A),bands:x?.bands??[]}}o.clearRect(0,0,i,r);let p=Ob(e),f=a.on!==!1;e0(o,i,r,c,l,d,p);let{freqs:m,total:g,bands:b}=t.cache,h=Array.from(m,A=>Zn(A,i)),y=sn(0,r,c,l);b.forEach((A,L)=>{if(!A||!A.some(M=>Math.abs(M)>.05))return;let x=f?d.bands[Qr(a,a.bands[L])-1]:d.quiet,w=Array.from(A,M=>sn(M,r,c,l));o.save(),t.active&&a.bands[L]?.id===t.active&&(o.globalAlpha=.14,o.fillStyle=x,Tc(o,h,w,y)),o.globalAlpha=f?.75:.4,o.strokeStyle=x,o.lineWidth=.75,ts(o,h,w),o.restore()});let v=Array.from(g,A=>sn(A,r,c,l)),k=f?d.curve:d.quiet;o.save(),o.fillStyle=f?d.fill:d.quiet,o.globalAlpha=f?.2:.08,Tc(o,h,v,y),o.restore(),o.save(),o.strokeStyle=f?d.fill:k,o.lineJoin="round",o.lineCap="round",f&&(o.globalAlpha=.16,o.lineWidth=4,ts(o,h,v)),o.globalAlpha=1,o.strokeStyle=k,o.lineWidth=1.25,ts(o,h,v),o.restore(),n0(e),Xr(e)}function e0(e,t,n,a,o,i,r){e.save(),e.lineWidth=1;for(let c=10;c<=1e4;c*=10)for(let d=1;d<=9;d++){let u=c*d;if(u<Sn||u>Ya)continue;let p=Math.round(Zn(u,t))+.5;e.globalAlpha=Sc.includes(u)?.9:.35,e.strokeStyle=i.grid,e.beginPath(),e.moveTo(p,0),e.lineTo(p,n),e.stroke()}for(let c of Ub)if(!(c>a))for(let d of[1,-1]){let u=Math.round(sn(c*d,n,a,o))+.5;e.globalAlpha=c===12?.75:.4,e.strokeStyle=i.grid,e.beginPath(),e.moveTo(0,u),e.lineTo(t,u),e.stroke()}e.globalAlpha=1,e.strokeStyle=i.zero;let l=Math.round(sn(0,n,a,o))+.5;e.beginPath(),e.moveTo(0,l),e.lineTo(t,l),e.stroke(),e.font=r,e.fillStyle=i.label,e.globalAlpha=.9,e.textBaseline="bottom",e.textAlign="left";for(let c of Sc){let d=c>=1e3?`${c/1e3}k`:String(c),u=e.measureText(d).width,p=Zn(c,t)+3;e.fillText(d,p+u+2>t?Zn(c,t)-u-3:p,n-2)}e.textBaseline="bottom",e.textAlign="right";for(let c of[12,0,-12]){if(Math.abs(c)>a)continue;let d=sn(c,n,a,o);e.fillText(c>0?`+${c}`:c<0?`−${-c}`:"0",t-3,Math.round(d)-1)}e.restore()}function jo(e,t,n){e.moveTo(t[0],n[0]);for(let a=1;a<t.length-1;a++){let o=(t[a]+t[a+1])/2,i=(n[a]+n[a+1])/2;e.quadraticCurveTo(t[a],n[a],o,i)}e.lineTo(t[t.length-1],n[n.length-1])}function ts(e,t,n){e.beginPath(),jo(e,t,n),e.stroke()}function Tc(e,t,n,a){e.beginPath(),jo(e,t,n),e.lineTo(t[t.length-1],a),e.lineTo(t[0],a),e.closePath(),e.fill()}function Qu(e){return e.closest("[data-nc-maxable]")}function t0(e){let t=e.ownerDocument?.defaultView;try{return!!t?.matchMedia?.("(hover: hover) and (pointer: fine)").matches}catch{return!1}}function Zu(e){let t=Qu(e);return!!t&&!t.hasAttribute("data-nc-max")&&!t0(e)}function Zr(e){let t=Zu(e);t?e.dataset.locked="":delete e.dataset.locked;for(let n of e.querySelectorAll(".nc-eq-node"))n instanceof HTMLElement&&(n.setAttribute("tabindex",t?"-1":"0"),t?n.setAttribute("aria-hidden","true"):n.removeAttribute("aria-hidden"));if(t){let n=Ee.get(e);n?.active&&(n.active=null,Xr(e))}return t}function n0(e){Zr(e);let t=Ee.get(e);if(!t?.box)return;let{w:n,h:a,pad:o}=t.box,i=t.control.range??18;for(let r of t.control.bands){let l=Yr(e,r.id);l instanceof HTMLElement&&(l.style.left=`${Zn(r.hz,n).toFixed(1)}px`,l.style.top=`${sn(r.db*Kr(r),a,i,o).toFixed(1)}px`)}}function a0(e,t,n,a){let o=a/2/n,i=new Float32Array(e),r=new Float32Array(e),l=new Float32Array(e);for(let c=0;c<e;c++){let d=(c-.5)/(e-1)*t,u=(c+.5)/(e-1)*t,p=$o(d,t),f=$o(u,t),m=$o(c/(e-1)*t,t);i[c]=Math.min(n-1,p/o),r[c]=Math.min(n-1,f/o),l[c]=jb*Math.log2(m/1e3)}return{lo:i,hi:r,tilt:l}}function o0(e,t,n){let a=Math.floor(t),o=Math.ceil(n);if(o-a<=1){let r=t-a,l=e[a]??-1/0,c=e[Math.min(e.length-1,a+1)]??l;return l+(c-l)*r}let i=-1/0;for(let r=a;r<=o&&r<e.length;r++)e[r]>i&&(i=e[r]);return i}function i0(e){let t=Ee.get(e);if(t){if(!t.control.spectrum){ep(e);return}if(!t.spec){t.spec={analyser:null,buf:null,disp:null,map:null,raf:0,timer:0,last:0,loud:0,visible:!1,io:null};let n=e.ownerDocument.defaultView?.IntersectionObserver;n?(t.spec.io=new n(a=>{let o=Ee.get(e)?.spec;o&&(o.visible=a.some(i=>i.isIntersecting),Os(e))}),t.spec.io.observe(e)):t.spec.visible=!0}Os(e)}}function Os(e){let t=Ee.get(e),n=t?.spec;if(!n)return;let a=e.ownerDocument;if(!(e.isConnected&&n.visible&&a.visibilityState!=="hidden"&&t.control.spectrum)){Ju(e);return}if(!n.analyser){if(n.source=t.control.spectrum,n.analyser=n.source.open?.()??null,!n.analyser)return;n.buf=new Float32Array(n.analyser.frequencyBinCount),n.loud=Is(e),n.onVis||(n.onVis=()=>Os(e),a.addEventListener("visibilitychange",n.onVis))}!n.raf&&!n.timer&&_s(e,!1)}function Is(e){return e.ownerDocument.defaultView?.performance?.now()??Date.now()}function _s(e,t){let n=Ee.get(e)?.spec,a=e.ownerDocument.defaultView;!n||!a||(t?n.timer=a.setTimeout(()=>(n.timer=0,ns(e,Is(e))),Ib):typeof a.requestAnimationFrame=="function"?n.raf=a.requestAnimationFrame(o=>(n.raf=0,ns(e,o))):n.timer=a.setTimeout(()=>(n.timer=0,ns(e,Is(e))),Ps))}function Ju(e){let t=Ee.get(e)?.spec;if(!t)return;let n=e.ownerDocument.defaultView;t.raf&&n?.cancelAnimationFrame?.(t.raf),t.timer&&n?.clearTimeout(t.timer),t.raf=0,t.timer=0,t.analyser&&(t.source?.close?.(),t.analyser=null,t.source=null),t.disp&&t.disp.fill(-1/0);let a=e.querySelector(".nc-eq-spectrum");a instanceof HTMLCanvasElement&&a.getContext("2d")?.clearRect(0,0,a.width,a.height)}function ep(e){let t=Ee.get(e)?.spec;if(!t)return;Ju(e),t.io?.disconnect(),t.onVis&&e.ownerDocument.removeEventListener("visibilitychange",t.onVis);let n=Ee.get(e);n&&(n.spec=null)}function ns(e,t){let n=Ee.get(e),a=n?.spec;if(!n||!a)return;if(!e.isConnected){ep(e);return}if(!a.analyser)return;if(t-a.last<Ps-4&&!a.idle){_s(e,!1);return}let o=a.last?Math.min(.25,(t-a.last)/1e3):Ps/1e3;a.last=t;let i=e.querySelector(".nc-eq-spectrum");if(!(i instanceof HTMLCanvasElement))return;let{ctx:r,w:l,h:c}=Yu(i);if(!r)return;let d=Math.max(16,Math.round(l/2)),u=a.analyser.context?.sampleRate??n.control.sampleRate??48e3;(!a.map||a.map.cols!==d||a.map.w!==l||a.map.sr!==u)&&(a.map={cols:d,w:l,sr:u,...a0(d,l,a.buf.length,u)},a.disp=new Float32Array(d).fill(-1/0)),a.analyser.getFloatFrequencyData(a.buf);let p=-1/0,f=Wb*o,{lo:m,hi:g,tilt:b}=a.map;for(let y=0;y<d;y++){let v=o0(a.buf,m[y],g[y]);v>p&&(p=v);let k=v+b[y],A=a.disp[y]-f;a.disp[y]=k>A?k:A}p>_b&&(a.loud=t);let h=t-a.loud>Hb;r.clearRect(0,0,l,c),(!h||a.disp.some(y=>y>bn))&&s0(r,l,c,a.disp,n.colours??Xu(e)),a.idle=h&&!a.disp.some(y=>y>bn),_s(e,a.idle)}function s0(e,t,n,a,o){let i=a.length,r=new Array(i),l=new Array(i),c=d=>{let u=a[Math.max(0,Math.min(i-1,d))];return Number.isFinite(u)?u:bn};for(let d=0;d<i;d++){let u=c(d)*.36+(c(d-1)+c(d+1))*.22+(c(d-2)+c(d+2))*.1,p=(Math.max(bn,Math.min(Ac,Number.isFinite(u)?u:bn))-bn)/(Ac-bn);r[d]=d/(i-1)*t,l[d]=n-p*n}e.save(),e.fillStyle=o.spectrum,e.globalAlpha=.13,e.beginPath(),jo(e,r,l),e.lineTo(t,n),e.lineTo(0,n),e.closePath(),e.fill(),e.globalAlpha=.32,e.strokeStyle=o.spectrum,e.lineWidth=1,e.beginPath(),jo(e,r,l),e.stroke(),e.restore()}var ct=new WeakMap,r0=450,l0=6,c0=33,as=24,d0="http://www.w3.org/2000/svg";function u0(e,t){let n=1-e/Math.max(1,t);return Math.round(Math.max(0,Math.min(1,n))*100)/100}function p0(e,t){for(let n=0;n<t.length;n++)if(e<t[n])return n;return t.length-1}function h0(e,t,n,a,o){let i=e.slice();if(t===a)return i[a]=o,i;let r=t<a?1:-1;for(let l=t;l!==a+r;l+=r){let c=(l-t)/(a-t);i[l]=Math.round((n+(o-n)*c)*100)/100}return i}function f0(e,t){let n=e.steps[t],a=(e.shapes??[]).find(i=>i.value===n.shape),o=e.played!==void 0&&t>=e.played?", not playing":"";return`Step ${t+1} of ${e.steps.length}: ${Math.round(n.level*100)}%${a?`, ${a.label}`:""}${o}`}function yn(e,t){let n=document.createElementNS(d0,e);for(let[a,o]of Object.entries(t))n.setAttribute(a,String(o));return n}function tp(e){let t=yn("svg",{class:"nc-lsteps-ico",viewBox:"0 0 20 10","aria-hidden":"true",focusable:"false"});return t.append(yn("path",{d:e})),t}function m0(e,t){let n=document.createElement("div");n.className="nc-lsteps",n.dataset.ncId=e.id,n.dataset.ncLsteps="",n.setAttribute("role","group");let a=document.createElement("div");a.className="nc-lsteps-plot",a.tabIndex=0,a.setAttribute("role","slider"),a.setAttribute("aria-orientation","vertical"),a.setAttribute("aria-valuemin","0"),a.setAttribute("aria-valuemax","100"),a.setAttribute("aria-keyshortcuts","ArrowLeft ArrowRight ArrowUp ArrowDown PageUp PageDown Enter");let o=document.createElement("div");o.className="nc-lsteps-axis",o.setAttribute("aria-hidden","true");let i=document.createElement("div");i.className="nc-lsteps-shapes",i.setAttribute("role","tablist");let r=document.createElement("div");r.className="nc-lsteps-pick",r.setAttribute("role","menu"),r.hidden=!0,n.append(a,o,i,r);let l=document.createElement("i");l.className="nc-token-probe",l.dataset.ncProbe="",n.append(l);let c={control:e,lookup:t,focus:0,drag:null,timer:0,loop:0,last:-2,lastLocked:null,count:-1,shapeKey:"",outside:null};return ct.set(n,c),b0(n,a),y0(n,r),np(n,e),n}function mt(e){let t=ct.get(e),n=t?.lookup?.(e);return n?.type==="levelSteps"?n:t?.control}function g0(e){return[...e.querySelectorAll(".nc-lsteps-step")].map(t=>t.getBoundingClientRect().right)}function os(e,t){let n=(e.querySelector(".nc-lsteps-step")??e).getBoundingClientRect(),a=g0(e);return{i:p0(t.clientX,a),level:u0(t.clientY-n.top,n.height)}}function b0(e,t){let n=ct.get(e),a=()=>{n.timer&&(clearTimeout(n.timer),n.timer=0)};t.addEventListener("pointerdown",i=>{let r=mt(e);if(!r||i.button>0||!r.steps.length)return;i.preventDefault(),Wo(e),t.setPointerCapture?.(i.pointerId);let l=os(t,i),c=r.steps.map(d=>d.level);n.drag={id:i.pointerId,x:i.clientX,y:i.clientY,start:c,levels:c,i:l.i,level:l.level,moved:!1,long:!1},n.focus=l.i,Lc(e,l.i,l.level,l.i,l.level,!1),a(),n.timer=setTimeout(()=>{n.timer=0;let d=n.drag;!d||d.moved||(d.long=!0,mt(e)?.onLevels(d.start.slice(),!0),is(e,d.i))},r0)}),t.addEventListener("pointermove",i=>{let r=n.drag;if(!r||r.id!==i.pointerId||r.long||!r.moved&&Math.hypot(i.clientX-r.x,i.clientY-r.y)<l0)return;r.moved=!0,a();let l=os(t,i);Lc(e,r.i,r.level,l.i,l.level,!1),r.i=l.i,r.level=l.level});let o=i=>{let r=n.drag;!r||r.id!==i.pointerId||(a(),n.drag=null,t.releasePointerCapture?.(i.pointerId),r.long||mt(e)?.onLevels(r.levels.slice(),!0),Hs(e,-1))};t.addEventListener("pointerup",o),t.addEventListener("pointercancel",i=>{let r=n.drag;!r||r.id!==i.pointerId||(a(),n.drag=null,r.long||mt(e)?.onLevels(r.start.slice(),!0),Hs(e,-1))}),t.addEventListener("contextmenu",i=>{mt(e)?.onShape&&(i.preventDefault(),is(e,os(t,i).i))}),t.addEventListener("keydown",i=>{let r=mt(e);if(!r||!r.steps.length)return;let l=r.steps.length,c=Math.min(n.focus,l-1),d=r.steps[c].level,u=p=>{let f=r.steps.map(m=>m.level);f[c]=Math.round(Math.max(0,Math.min(1,p))*100)/100,r.onLevels(f,!0)};switch(i.key){case"ArrowLeft":n.focus=(c-1+l)%l;break;case"ArrowRight":n.focus=(c+1)%l;break;case"ArrowUp":u(d+(i.shiftKey?.01:.05));break;case"ArrowDown":u(d-(i.shiftKey?.01:.05));break;case"PageUp":u(d+.25);break;case"PageDown":u(d-.25);break;case"Home":u(1);break;case"End":u(0);break;case"Enter":case" ":if(!r.onShape)return;is(e,c);break;default:return}i.preventDefault(),js(e)}),t.addEventListener("focus",()=>js(e)),t.addEventListener("blur",()=>{for(let i of t.querySelectorAll("[data-focus]"))i.removeAttribute("data-focus")})}function Lc(e,t,n,a,o,i){let r=ct.get(e).drag;r&&(r.levels=h0(r.levels,t,n,a,o),Hs(e,a,r.levels[a]),mt(e)?.onLevels(r.levels.slice(),i))}function Hs(e,t,n){for(let a of e.querySelectorAll(".nc-lsteps-step"))Number(a.dataset.i)===t?(a.dataset.dragging="true",a.dataset.level=`${Math.round(n*100)}%`):a.removeAttribute("data-dragging")}function js(e){let t=ct.get(e),n=e.querySelector(".nc-lsteps-plot"),a=mt(e);if(!n||!a)return;for(let i of n.querySelectorAll(".nc-lsteps-step"))Number(i.dataset.i)===t.focus?i.dataset.focus="true":i.removeAttribute("data-focus");let o=Math.min(t.focus,a.steps.length-1);n.setAttribute("aria-valuenow",String(Math.round((a.steps[o]?.level??0)*100))),n.setAttribute("aria-valuetext",f0(a,o))}function y0(e,t){t.addEventListener("keydown",n=>{if(n.key==="Escape"){n.preventDefault(),Wo(e,!0);return}let a=[...t.querySelectorAll("button")],o=a.indexOf(n.target);(n.key==="ArrowRight"||n.key==="ArrowDown")&&(n.preventDefault(),a[(o+1)%a.length]?.focus()),(n.key==="ArrowLeft"||n.key==="ArrowUp")&&(n.preventDefault(),a[(o-1+a.length)%a.length]?.focus())}),ct.get(e).outside=n=>{!t.hidden&&!t.contains(n.target)&&Wo(e)}}function is(e,t){let n=mt(e),a=e.querySelector(".nc-lsteps-pick"),o=e.querySelector(".nc-lsteps-plot");if(!n?.onShape||!a||!o)return;let i=ct.get(e);i.focus=t,a.textContent="";let r=document.createElement("span");r.className="nc-lsteps-pick-head",r.textContent=`Step ${t+1}`,a.append(r);for(let m of n.shapes??[]){let g=document.createElement("button");g.type="button",g.setAttribute("role","menuitemradio"),g.setAttribute("aria-checked",n.steps[t]?.shape===m.value?"true":"false"),m.icon&&g.append(tp(m.icon)),g.append(document.createTextNode(m.label)),g.addEventListener("click",()=>{mt(e)?.onShape?.(t,m.value),Wo(e,!0)}),a.append(g)}a.setAttribute("aria-label",`Shape of step ${t+1}`),a.hidden=!1,e.ownerDocument.addEventListener("pointerdown",i.outside,!0);let l=o.querySelector(`.nc-lsteps-step[data-i="${t}"]`),c=e.getBoundingClientRect(),d=l?.getBoundingClientRect(),u=a.getBoundingClientRect().width,p=d?d.left+d.width/2-c.left:0,f=Math.max(0,Math.min(c.width-u,p-u/2));a.style.setProperty("--nc-lsteps-pick-x",`${Math.round(f)}px`),a.querySelector('[aria-checked="true"]')?.focus?.()??a.querySelector("button")?.focus?.()}function Wo(e,t=!1){let n=e.querySelector(".nc-lsteps-pick");!n||n.hidden||(e.ownerDocument.removeEventListener("pointerdown",ct.get(e).outside,!0),n.hidden=!0,n.textContent="",t&&e.querySelector(".nc-lsteps-plot")?.focus?.())}function v0(e,t){let n=ct.get(e),a=e.querySelector(".nc-lsteps-plot"),o=e.querySelector(".nc-lsteps-axis");if(n.count!==t){n.count=t,a.textContent="",o.textContent="";for(let i=0;i<t;i++){let r=document.createElement("div");r.className="nc-lsteps-step",r.dataset.i=String(i),i%4===0&&i>0&&(r.dataset.beat="true");let l=yn("svg",{viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":"true",focusable:"false"});l.append(yn("rect",{class:"nc-lsteps-level",x:0,y:100,width:100,height:0}),yn("path",{class:"nc-lsteps-env",d:""}),yn("path",{class:"nc-lsteps-top",d:""}),yn("line",{class:"nc-lsteps-floor",x1:0,y1:100,x2:100,y2:100})),r.append(l),a.append(r);let c=document.createElement("span");i%4===0&&(c.textContent=String(i+1)),i%4===0&&i>0&&(c.dataset.beat="true"),o.append(c)}}}function np(e,t){let n=ct.get(e);if(!n)return;n.control=t;let a=t.steps.length;v0(e,a),e.setAttribute("aria-label",t.label??"Steps"),t.help?e.setAttribute("data-nc-help",t.help):e.removeAttribute("data-nc-help"),e.dataset.on=t.on===!1?"false":"true";let o=e.querySelector(".nc-lsteps-plot");o.setAttribute("aria-label",t.label??"Steps");let i=Math.max(.5,Math.min(.75,t.swing??.5)),r=o.querySelectorAll(".nc-lsteps-step"),l=e.querySelectorAll(".nc-lsteps-axis > span");t.steps.forEach((m,g)=>{let b=r[g];if(!b)return;let h=String((g%2?1-i:i)*2);b.style.setProperty("--nc-lsteps-grow",h),l[g]?.style.setProperty("--nc-lsteps-grow",h),t.played!==void 0&&g>=t.played?b.dataset.out="true":b.removeAttribute("data-out"),b.dataset.zero=m.level<=0?"true":"false";let y=Math.max(0,Math.min(1,m.level)),v=b.querySelector(".nc-lsteps-level");v.setAttribute("y",String(100-y*100)),v.setAttribute("height",String(y*100));let k=t.curve?t.curve(g,as):null,A="M0 100",L="";for(let x=0;x<=as;x++){let w=k?Math.max(0,Math.min(1,k[x]??y)):y,M=x/as*100,S=100-w*100;A+=` L${M.toFixed(2)} ${S.toFixed(2)}`,L+=`${x?" L":"M"}${M.toFixed(2)} ${S.toFixed(2)}`}b.querySelector(".nc-lsteps-env").setAttribute("d",`${A} L100 100 Z`),b.querySelector(".nc-lsteps-top").setAttribute("d",L)});let c=e.querySelector(".nc-lsteps-shapes"),d=(t.shapes??[]).map(m=>`${m.value}:${m.label}`).join();if(d!==n.shapeKey){n.shapeKey=d,c.textContent="";for(let m of t.shapes??[]){let g=document.createElement("button");g.type="button",g.className="nc-lsteps-shape",g.setAttribute("role","tab"),g.dataset.shape=String(m.value),m.icon&&g.append(tp(m.icon)),g.append(document.createTextNode(m.label)),g.addEventListener("click",()=>mt(e)?.onShapeAll?.(m.value)),c.append(g)}}c.hidden=!(t.shapes?.length&&t.onShapeAll),c.setAttribute("aria-label",t.shapesLabel??"Shape of every step");let u=t.played??a,p=t.steps[0]?.shape,f=t.steps.slice(0,u).every(m=>m.shape===p);for(let m of c.querySelectorAll(".nc-lsteps-shape")){let g=f&&m.dataset.shape===String(p);m.setAttribute("aria-selected",g?"true":"false"),m.tabIndex=g||!f&&m===c.firstElementChild?0:-1}n.focus>=a&&(n.focus=0),js(e),n.last=-2,w0(e)}function w0(e){let t=ct.get(e),n=e.ownerDocument?.defaultView;if(!t||t.loop||!t.control.playhead||!n?.requestAnimationFrame){t&&!t.control.playhead&&ss(e,null);return}let a=0,o=i=>{if(t.loop=0,!e.isConnected||!t.control.playhead){ss(e,null);return}i-a>=c0&&(a=i,ss(e,t.control.playhead())),t.loop=n.requestAnimationFrame(o)};t.loop=n.requestAnimationFrame(o)}function ss(e,t){let n=ct.get(e),a=t&&Number.isInteger(t.step)?t.step:-1,o=!!t?.locked;if(!(n.last===a&&n.lastLocked===o)){n.last=a,n.lastLocked=o;for(let i of e.querySelectorAll(".nc-lsteps-step"))Number(i.dataset.i)===a?(i.dataset.playhead="true",i.dataset.locked=o?"true":"false"):(i.removeAttribute("data-playhead"),i.removeAttribute("data-locked"));e.dataset.free=t&&!o?"true":"false"}}var k0=.8912509381337456,Ws=32,x0=250,$0=1200,M0=.2,ap=1.5;function A0(e){let t=Number(e);if(!(t>0))return 0;let n=(20*Math.log10(t)- -48)/48;return n<=0?0:n>=1?1:n}function S0(e=globalThis.document){let t=e.createElement("span");t.className="nc-fx-level",t.setAttribute("aria-hidden","true"),t.dataset.ncRows="2";for(let n of["in","out"]){let a=e.createElement("span");a.className="nc-fx-level-bar",a.dataset.ncLevel=n;let o=e.createElement("span");o.className="nc-fx-level-fill",a.append(o),t.append(a)}return t}var Uo=new WeakMap,Cc=new WeakMap;function Nc(e,t,n){let a=e.ownerDocument?.defaultView;if(typeof a?.getComputedStyle!="function")return n;let o=String(a.getComputedStyle(e).getPropertyValue(`--nc-ui-${t}`)??"").trim(),i=Number.parseFloat(o);return Number.isFinite(i)?o.endsWith("ms")?i/1e3:i:n}function E0(e){let t=Cc.get(e);if(t)return t;let n=e.defaultView;t={doc:e,recs:new Set,io:null,raf:0,timer:0,last:0,loud:0,idle:!1,frames:0};let a=n?.IntersectionObserver;return a&&(t.io=new a(o=>{for(let i of o){let r=Uo.get(i.target);r&&(r.seen.set(i.target,i.isIntersecting),Na(r))}Vn(t)})),e.addEventListener("visibilitychange",()=>{for(let o of t.recs)Na(o);Vn(t)}),Cc.set(e,t),t}var op=e=>e.els.some(t=>t.isConnected);function T0(e){if(!e.loop.io)return op(e);for(let t of e.els)if(e.seen.get(t)===!0&&t.isConnected)return!0;return!1}function Na(e){let t=!e.dead&&!!e.source&&T0(e)&&e.loop.doc.visibilityState!=="hidden";if(t&&!e.open){let n=typeof e.source.open=="function"?e.source.open():!0;e.open=n!==!1,e.open&&(e.loop.loud=Jr(e.loop))}else!t&&e.open&&(e.open=!1,e.source?.close?.(),Gs(e))}function Jr(e){return e.doc.defaultView?.performance?.now()??Date.now()}function Vn(e){let t=!1;for(let n of e.recs)n.open&&(t=!0);if(!t){ip(e);return}e.idle&&e.timer&&(e.doc.defaultView?.clearTimeout(e.timer),e.timer=0,e.idle=!1,e.loud=Jr(e)),!e.raf&&!e.timer&&Us(e,!1)}function Us(e,t){let n=e.doc.defaultView;if(!n)return;let a=()=>Fc(e,Jr(e));t?e.timer=n.setTimeout(()=>(e.timer=0,a()),x0):typeof n.requestAnimationFrame=="function"?e.raf=n.requestAnimationFrame(o=>(e.raf=0,Fc(e,o))):e.timer=n.setTimeout(()=>(e.timer=0,a()),Ws)}function ip(e){let t=e.doc.defaultView;e.raf&&t?.cancelAnimationFrame?.(e.raf),e.timer&&t?.clearTimeout(e.timer),e.raf=0,e.timer=0,e.idle=!1,e.last=0}function Fc(e,t){if(t-e.last<Ws-4&&!e.idle&&e.last){Us(e,!1);return}let n=e.last?Math.min(.25,(t-e.last)/1e3):Ws/1e3;e.last=t,e.frames++;let a=!1,o=!1;for(let i of e.recs){if(!op(i)){(i.placed||e.frames-i.born>90)&&sp(i);continue}i.placed=!0,i.open&&(o=!0,L0(i,n,t)&&(e.loud=t),(i.disp[0]>0||i.disp[1]>0)&&(a=!0))}if(!o){ip(e);return}e.idle=t-e.loud>$0&&!a,Us(e,e.idle)}function L0(e,t,n){if(e.fall<0){let f=e.els[0];e.fall=Nc(f,"motion-meter-fall",M0),e.hold=Nc(f,"motion-meter-hold",ap)}let a=null;try{a=e.source.read()}catch{a=null}let o=typeof a=="number",i=o?a:Number(a?.in)||0,r=!o&&a!==null&&typeof a=="object"&&typeof a.out=="number",l=r&&Number(a.out)||0,c=r?"2":"1";if(e.rows!==c){e.rows=c;for(let f of e.els)f.dataset.ncRows=c}let d=e.fall>0?Math.exp(-t/e.fall):0,u=[i,l],p=!1;for(let f=0;f<2;f++){let m=A0(u[f]);m>0&&(p=!0),e.disp[f]=m>=e.disp[f]?m:m+(e.disp[f]-m)*d,e.disp[f]<.001&&(e.disp[f]=0),u[f]>=k0&&(e.clipAt[f]=n);let g=e.clipAt[f]>0&&n-e.clipAt[f]<e.hold*1e3;Vs(e,f,e.disp[f],g)}return p}function Vs(e,t,n,a){let o=Math.round(n*1e3)/1e3,i=a?"true":"false";if(!(e.shown[t]===o&&e.clipShown[t]===i)){e.shown[t]=o,e.clipShown[t]=i;for(let r of e.els){let l=r.children[t]?.firstElementChild;l&&(l.style.transform=`scaleY(${o})`,l.dataset.clip=i)}}}function Gs(e){e.disp[0]=0,e.disp[1]=0,e.clipAt[0]=0,e.clipAt[1]=0,Vs(e,0,0,!1),Vs(e,1,0,!1)}function sp(e){e.open&&(e.open=!1,e.source?.close?.()),e.dead=!0,e.loop.recs.delete(e);for(let t of e.els)e.loop.io?.unobserve(t),Uo.get(t)===e&&Uo.delete(t)}function C0(e,t){let n=(Array.isArray(e)?e:[e]).filter(Boolean),a=n[0]?.ownerDocument??globalThis.document,o=E0(a),i={els:n,source:t??null,loop:o,open:!1,dead:!1,seen:new Map,born:o.frames,placed:!1,disp:[0,0],shown:[-1,-1],clipShown:["",""],clipAt:[0,0],fall:-1,hold:ap,rows:""};for(let r of n)Uo.set(r,i),o.io?.observe(r);if(o.recs.add(i),Gs(i),!o.io){let r=a.defaultView,l=()=>{Na(i),Vn(o)};typeof r?.requestAnimationFrame=="function"?r.requestAnimationFrame(l):setTimeout(l,0)}return{set(r){let l=r??null;if(!i.dead){if(l===i.source){Na(i),Vn(o);return}i.open&&(i.open=!1,i.source?.close?.(),Gs(i)),i.source=l,Na(i),Vn(o)}},destroy(){i.dead||sp(i),Vn(o)}}}var N0=[-48,-24,-12,0],Ks="−",zc=e=>e>0?20*Math.log10(e):-1/0;function qa(e){return e>-48?e>=0?1:(e- -48)/48:0}function rp(e){return e>0?e>=24?1:e/24:0}function Ys(e,t=!1){if(t)return`${e>.05?Ks:""}${Math.abs(e).toFixed(1)} dB`;if(!(e>-48))return"—";let n=Math.round(e*10)/10;return`${n<0?Ks:n>0?"+":""}${Math.abs(n).toFixed(1)}`}function pt(e,t,n){let a=e.createElement("span");return a.className=t,n!==void 0&&(a.textContent=n),a}function F0(e=globalThis.document){D0(e);let t=e.createElement("div");t.className="nc-comp-gauge",t.setAttribute("aria-hidden","true");for(let[a,o]of[["in","In"],["gr","GR"],["out","Out"]]){t.append(pt(e,"nc-comp-gauge-label",o));let i=pt(e,"nc-comp-gauge-bar");i.dataset.ncGauge=a,i.append(pt(e,"nc-comp-gauge-fill"),pt(e,"nc-comp-gauge-peak")),a!=="gr"&&i.append(pt(e,"nc-comp-gauge-hot")),a==="in"&&i.append(pt(e,"nc-comp-gauge-th")),t.append(i,pt(e,"nc-comp-gauge-val",a==="gr"?Ys(0,!0):Ys(-1/0)))}let n=pt(e,"nc-comp-gauge-ticks");for(let a of N0){let o=pt(e,"",a===0?"0":`${Ks}${-a}`);o.style.left=`${qa(a)*100}%`,n.append(o)}return t.append(pt(e,""),n,pt(e,"")),t}var z0=`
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
`;function D0(e){if(!e?.head||e.head.querySelector("style[data-nc-comp-gauge]"))return;let t=e.createElement("style");t.dataset.ncCompGauge="",t.textContent=z0,e.head.append(t)}var Vo=new WeakMap,Dc=new WeakMap;function Rc(e,t,n){let a=e.ownerDocument?.defaultView;if(typeof a?.getComputedStyle!="function")return n;let o=String(a.getComputedStyle(e).getPropertyValue(`--nc-ui-${t}`)??"").trim(),i=Number.parseFloat(o);return Number.isFinite(i)?o.endsWith("ms")?i/1e3:i:n}var Go=e=>e.doc.defaultView?.performance?.now()??Date.now();function R0(e){let t=Dc.get(e);if(t)return t;let n=e.defaultView;t={doc:e,recs:new Set,io:null,raf:0,timer:0,last:0,loud:0,idle:!1};let a=n?.IntersectionObserver;return a&&(t.io=new a(o=>{for(let i of o){let r=Vo.get(i.target);r&&(r.seen=i.isIntersecting,Ko(r))}Yo(t)})),e.addEventListener("visibilitychange",()=>{for(let o of t.recs)Ko(o);Yo(t)}),Dc.set(e,t),t}function Ko(e){let t=e.loop.io?e.seen&&e.el.isConnected:e.el.isConnected,n=!e.dead&&!!e.source&&t&&e.loop.doc.visibilityState!=="hidden";if(n&&!e.open){let a=typeof e.source.open=="function"?e.source.open():!0;e.open=a!==!1,e.open&&(e.loop.loud=Go(e.loop))}else!n&&e.open&&(e.open=!1,e.source?.close?.(),Qs(e))}function Yo(e){let t=!1;for(let n of e.recs)n.open&&(t=!0);if(!t)return lp(e);e.idle&&e.timer&&(e.doc.defaultView?.clearTimeout(e.timer),e.timer=0,e.idle=!1,e.loud=Go(e)),!e.raf&&!e.timer&&Xs(e,!1)}function Xs(e,t){let n=e.doc.defaultView;n&&(t?e.timer=n.setTimeout(()=>(e.timer=0,rs(e,Go(e))),250):typeof n.requestAnimationFrame=="function"?e.raf=n.requestAnimationFrame(a=>(e.raf=0,rs(e,a))):e.timer=n.setTimeout(()=>(e.timer=0,rs(e,Go(e))),32))}function lp(e){let t=e.doc.defaultView;e.raf&&t?.cancelAnimationFrame?.(e.raf),e.timer&&t?.clearTimeout(e.timer),e.raf=0,e.timer=0,e.idle=!1,e.last=0}function rs(e,t){if(e.last&&!e.idle&&t-e.last<28)return Xs(e,!1);let n=e.last?Math.min(.25,(t-e.last)/1e3):32/1e3;e.last=t;let a=!1,o=!1;for(let i of e.recs){if(!i.el.isConnected){i.placed&&cp(i);continue}i.placed=!0,i.open&&(a=!0,B0(i,n,t)&&(e.loud=t),i.disp.some(r=>r>0)&&(o=!0))}if(!a)return lp(e);e.idle=t-e.loud>1200&&!o,Xs(e,e.idle)}function B0(e,t,n){e.fall<0&&(e.fall=Rc(e.el,"motion-meter-fall",.2),e.hold=Rc(e.el,"motion-meter-hold",1.5));let a=null;try{a=e.source.read()}catch{a=null}let o=e.on();!o&&e.wasOn&&(e.disp[1]=e.disp[2]=0,e.peakDb[1]=0,e.peakDb[2]=-1/0),e.wasOn=o;let i=zc(Number(a?.in)||0),r=o?zc(Number(a?.out)||0):-1/0,l=o?Math.max(0,Number(a?.gr)||0):0,c=[qa(i),rp(l),qa(r)],d=[i,l,r],u=e.fall>0?Math.exp(-t/e.fall):0;for(let p=0;p<3;p++){let f=c[p];e.disp[p]=f>=e.disp[p]?f:f+(e.disp[p]-f)*u,e.disp[p]<.001&&(e.disp[p]=0);let m=d[p]>=e.peakDb[p];(m||n-e.peakAt[p]>e.hold*1e3)&&(m?(e.peakDb[p]=d[p],e.peakAt[p]=n):e.peakDb[p]=Math.max(p===1?l:d[p],e.peakDb[p]-t*20))}return el(e,o),i>-48||l>0}function el(e,t){let n=e.el.querySelectorAll(":scope > .nc-comp-gauge-bar"),a=e.el.querySelectorAll(":scope > .nc-comp-gauge-val"),o=t?"false":"true";e.el.dataset.ncOff!==o&&(e.el.dataset.ncOff=o);for(let c=0;c<3;c++){let d=n[c];if(!d)continue;let u=c===1,p=Math.round(e.disp[c]*1e3)/1e3,f=u?rp(e.peakDb[c]):qa(e.peakDb[c]),m=!u&&e.peakDb[c]>=-1?"true":"false",g=`${p}|${Math.round(f*1e3)}|${m}`;if(e.shown[c]!==g){e.shown[c]=g;let h=d.children[0],y=d.children[1];h.style.transform=`scaleX(${p})`,y.style.left=u?`${(1-f)*100}%`:`${f*100}%`,y.hidden=f<=0,d.dataset.hot=m}let b=Ys(e.peakDb[c],u);a[c]&&a[c].textContent!==b&&(a[c].textContent=b)}let i=e.el.querySelector(".nc-comp-gauge-th"),r=e.threshold(),l=typeof r=="number"&&Number.isFinite(r)?`${qa(r)*100}%`:"";i&&i.style.left!==l&&(i.style.left=l,i.hidden=!l)}function Qs(e){e.disp=[0,0,0],e.peakDb=[-1/0,0,-1/0],e.peakAt=[0,0,0],e.shown=["","",""],el(e,e.on())}function cp(e){e.open&&(e.open=!1,e.source?.close?.()),e.dead=!0,e.loop.recs.delete(e),e.loop.io?.unobserve(e.el),Vo.get(e.el)===e&&Vo.delete(e.el)}function q0(e,t){let n=e.ownerDocument??globalThis.document,a=R0(n),o={el:e,loop:a,open:!1,dead:!1,seen:!1,placed:!1,source:t?.source??null,threshold:t?.threshold??(()=>null),on:t?.on??(()=>!0),wasOn:!0,disp:[0,0,0],peakDb:[-1/0,0,-1/0],peakAt:[0,0,0],shown:["","",""],fall:-1,hold:1.5};if(Vo.set(e,o),a.recs.add(o),a.io?.observe(e),Qs(o),!a.io){let i=n.defaultView,r=()=>{Ko(o),Yo(a)};typeof i?.requestAnimationFrame=="function"?i.requestAnimationFrame(r):setTimeout(r,0)}return{set(i){if(o.dead)return;o.threshold=i?.threshold??o.threshold,o.on=i?.on??o.on;let r=i?.source??null;r!==o.source&&(o.open&&(o.open=!1,o.source?.close?.()),o.source=r,Qs(o)),el(o,o.on()),Ko(o),Yo(a)},destroy(){cp(o)}}}var dp={slop:8,longPressMs:500,pitchPx:16},P0=class{constructor(e,t,n=dp){this.hit=e,this.emit=t,this.config=n,this.phase="idle",this.pointer=-1,this.pad=-1,this.x0=0,this.y0=0,this.t0=0,this.degrees=0,this.lastPad=-1}get state(){return this.phase}down(e,t,n,a){if(this.phase!=="idle")return!1;let o=this.hit(t,n);return o<0?!1:(this.phase="pending",this.pointer=e,this.pad=o,this.x0=t,this.y0=n,this.t0=a,this.degrees=0,!0)}tick(e){this.phase==="pending"&&e-this.t0>=this.config.longPressMs&&(this.phase="long",this.emit({kind:"long",pad:this.pad}))}move(e,t,n,a){if(e!==this.pointer)return;let o=t-this.x0,i=n-this.y0;if(this.phase==="pending"){if(this.tick(a),this.phase!=="pending"||Math.hypot(o,i)<this.config.slop)return;Math.abs(i)>=Math.abs(o)?this.phase="pitch":(this.phase="paint",this.lastPad=this.pad,this.emit({kind:"paint",pad:this.pad,phase:"start"}))}if(this.phase==="pitch"){let r=Math.trunc(-i/this.config.pitchPx);r!==this.degrees&&(this.degrees=r,this.emit({kind:"pitch",pad:this.pad,degrees:r,phase:"move"}))}else if(this.phase==="paint"){let r=this.hit(t,n);r>=0&&r!==this.lastPad&&(this.lastPad=r,this.emit({kind:"paint",pad:r,phase:"enter"}))}}up(e,t,n,a){e===this.pointer&&(this.phase==="pending"&&this.move(e,t,n,a),this.phase==="pending"?this.emit({kind:"tap",pad:this.pad}):this.phase==="pitch"?this.emit({kind:"pitch",pad:this.pad,degrees:this.degrees,phase:"commit"}):this.phase==="paint"&&this.emit({kind:"paint-end"}),this.reset())}cancel(e){e===this.pointer&&(this.phase==="pitch"?this.emit({kind:"pitch",pad:this.pad,degrees:0,phase:"cancel"}):this.phase==="paint"&&this.emit({kind:"paint-end"}),this.reset())}reset(){this.phase="idle",this.pointer=-1,this.pad=-1,this.lastPad=-1,this.degrees=0}};function O0(e,t,n,a=dp){let o=!1,i=0,r=(d,u)=>{let p=e.ownerDocument.elementFromPoint?.(d,u),f=[...e.querySelectorAll(t)],m=p?f.findIndex(h=>h===p||h.contains(p)):-1;if(m>=0)return m;let g=-1,b=Number.POSITIVE_INFINITY;return f.forEach((h,y)=>{if(h.hidden)return;let v=h.getBoundingClientRect();if(u<v.top||u>v.bottom)return;let k=Math.abs(d-(v.left+v.width/2));k<b&&k<=v.width&&(g=y,b=k)}),g},l=new P0(r,d=>{(d.kind==="paint"||d.kind==="long")&&(o=!0),n(d)},a),c=()=>{i&&clearTimeout(i),i=0};return e.addEventListener("pointerdown",d=>{d.button>0||(o=!1,l.down(d.pointerId,d.clientX,d.clientY,d.timeStamp)&&(c(),i=setTimeout(()=>l.tick(performance.now()),a.longPressMs)))}),e.addEventListener("pointermove",d=>{l.state!=="idle"&&(l.move(d.pointerId,d.clientX,d.clientY,d.timeStamp),l.state!=="pending"&&c())}),e.addEventListener("pointerup",d=>{c(),l.up(d.pointerId,d.clientX,d.clientY,d.timeStamp)}),e.addEventListener("pointercancel",d=>{c(),l.cancel(d.pointerId)}),e.addEventListener("click",d=>{o&&(o=!1,d.stopPropagation(),d.preventDefault())},!0),e.addEventListener("contextmenu",d=>d.preventDefault()),l}var up="netcomposer.groups.v1";function tl(){try{return globalThis.localStorage??null}catch{return null}}function pp(e=tl(),t=up){try{let n=JSON.parse(e?.getItem(t)??"{}"),a=new Map;if(n&&typeof n=="object"&&!Array.isArray(n))for(let[o,i]of Object.entries(n))typeof i=="boolean"&&a.set(o,i);return a}catch{return new Map}}function I0(e,t,n,a=up){let o=pp(e,a);o.set(t,n);try{e?.setItem(a,JSON.stringify(Object.fromEntries(o)))}catch{}}function _0(e,t=tl()){return pp(t).get(e.id)??e.open===!0}function H0(e,t,n){let a=document.createElement("div");a.className="nc-group",a.dataset.ncId=e.id;let o=document.createElement("button");o.type="button",o.className="nc-group-toggle",o.id=`${e.id}-group-toggle`;let i=document.createElement("span");i.className="nc-group-title";let r=document.createElement("span");r.className="nc-group-summary";let l=document.createElement("span");l.className="nc-group-mark",l.setAttribute("aria-hidden","true"),o.append(i,r,l);let c=document.createElement("div");c.className="nc-group-body",c.id=`${e.id}-group-body`,c.setAttribute("role","group"),c.setAttribute("aria-labelledby",o.id),o.setAttribute("aria-controls",c.id);for(let d of e.controls)c.append(n(d,t));return o.addEventListener("click",()=>{let d=a.dataset.ncOpen!=="true";I0(tl(),e.id,d),Zs(a,d);let u=t(a);u?.type==="group"&&u.onToggle?.(d)}),a.append(o,c),hp(a,e),Zs(a,_0(e)),fp(a,e),a}function Zs(e,t){e.dataset.ncOpen=t?"true":"false";let n=e.querySelector(":scope > .nc-group-toggle"),a=e.querySelector(":scope > .nc-group-body");n?.setAttribute("aria-expanded",t?"true":"false");let o=n?.querySelector(".nc-group-mark");o&&(o.textContent=t?"−":"+"),a instanceof HTMLElement&&(a.hidden=!t&&e.dataset.ncCollapse!=="phone")}function hp(e,t){let n=t.collapse==="phone"?"phone":void 0;return e.dataset.ncCollapse===n?!1:(n?e.dataset.ncCollapse=n:delete e.dataset.ncCollapse,!0)}function fp(e,t){hp(e,t)&&Zs(e,e.dataset.ncOpen==="true");let n=e.querySelector(":scope > .nc-group-toggle > .nc-group-title");n&&n.textContent!==t.title&&(n.textContent=t.title);let a=e.querySelector(":scope > .nc-group-toggle > .nc-group-summary"),o=t.summary??"";a&&a.textContent!==o&&(a.textContent=o)}var uo="application/x-nc-pad",Bc="http://www.w3.org/2000/svg";function j0(e){let t=Math.floor((e?.length??0)/2);if(!t)return"";let n=Math.min(48,t),a=[],o=[];for(let i=0;i<n;i++){let r=Math.floor(i*t/n),l=Math.max(r+1,Math.floor((i+1)*t/n)),c=0,d=0;for(let p=r;p<l;p++)c=Math.min(c,e[2*p]??0),d=Math.max(d,e[2*p+1]??0);let u=n===1?50:i/(n-1)*100;a.push(`${u.toFixed(1)} ${(10-Math.min(1,d)*10).toFixed(2)}`),o.push(`${u.toFixed(1)} ${(10-Math.max(-1,c)*10).toFixed(2)}`)}return`M${a.join("L")}L${o.reverse().join("L")}Z`}function W0(e,t){let n=document.createElement("div");n.className="nc-padgrid",n.dataset.ncId=e.id,n.dataset.ncRow="",n.setAttribute("role","group"),n.setAttribute("aria-label",e.label??"Pads");let a=document.createElement("div");return a.className="nc-padgrid-pads",a.dataset.ncColumns=String(e.columns??2),e.pads.forEach((o,i)=>a.append(U0(n,i,t))),n.append(a),n.addEventListener("keydown",o=>{o.key==="Escape"&&Mo(n)}),gp(n,e),n}function U0(e,t,n){let a=document.createElement("button");a.type="button",a.className="nc-padgrid-pad",a.dataset.ncPad=String(t);let o=document.createElement("span");o.className="nc-padgrid-pad-bar",o.setAttribute("aria-hidden","true");let i=document.createElement("span");i.className="nc-padgrid-pad-name";let r=document.createElement("span");r.className="nc-padgrid-pad-hint";let l=document.createElement("span");l.className="nc-padgrid-pad-badge";let c=document.createElementNS(Bc,"svg");c.setAttribute("class","nc-padgrid-pad-wave"),c.setAttribute("viewBox","0 0 100 20"),c.setAttribute("preserveAspectRatio","none"),c.setAttribute("aria-hidden","true");let d=document.createElementNS(Bc,"path");return c.append(d),a.append(o,i,r,l,c),G0(e,a,t,n),i.addEventListener("dblclick",()=>{let u=n(e);u?.type==="padGrid"&&u.onRename&&a.dataset.empty!=="true"&&mp(e,a,t,n)}),a.addEventListener("dragstart",u=>{if(a.dataset.empty==="true"||!u.dataTransfer){u.preventDefault();return}u.dataTransfer.setData(uo,String(t)),u.dataTransfer.effectAllowed="copyMove",a.dataset.dragging="true"}),a.addEventListener("dragend",()=>delete a.dataset.dragging),a.addEventListener("dragover",u=>{let p=u.dataTransfer?.types??[];!p.includes("Files")&&!p.includes(uo)||(u.preventDefault(),u.stopPropagation(),u.dataTransfer&&(u.dataTransfer.dropEffect=p.includes(uo)&&!u.altKey?"move":"copy"),a.dataset.drop="true")}),a.addEventListener("dragleave",()=>delete a.dataset.drop),a.addEventListener("drop",u=>{delete a.dataset.drop;let p=n(e);if(p?.type!=="padGrid")return;let f=u.dataTransfer?.getData(uo);if(f!==void 0&&f!==""){u.preventDefault(),u.stopPropagation();let g=Number(f);g!==t&&p.onMove?.(g,t,u.altKey);return}let m=u.dataTransfer?.files?.[0];m&&(u.preventDefault(),u.stopPropagation(),p.onFile?.(t,m))}),a}function V0(e,t,n){let a=n(e);a?.type==="padGrid"&&a.onPress(t)}function G0(e,t,n,a){let o=0,i=!1,r=0,l=0,c=()=>{window.clearTimeout(o),o=0};t.addEventListener("pointerdown",d=>{if(d.button!==0)return;i=!1,r=d.clientX,l=d.clientY,c();let u=a(e);u?.type==="padGrid"&&(u.onDown?.(n),!(u.onDown&&d.pointerType==="mouse")&&(o=window.setTimeout(()=>{o=0,i=qc(e,t,n,a)},450)))}),t.addEventListener("pointermove",d=>{o&&Math.hypot(d.clientX-r,d.clientY-l)>8&&c()});for(let d of["pointerup","pointercancel","pointerleave"])t.addEventListener(d,c);t.addEventListener("contextmenu",d=>{d.preventDefault(),c(),i=qc(e,t,n,a)}),t.addEventListener("click",()=>{if(i){i=!1;return}V0(e,n,a)})}function qc(e,t,n,a){let o=a(e);if(o?.type!=="padGrid"||!o.menu)return!1;let i=o.menu(n);if(!i.length)return!1;Mo(e);let r=document.createElement("div");r.className="nc-slot-scrim",r.setAttribute("aria-hidden","true"),r.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation(),Mo(e)}),r.addEventListener("click",u=>u.stopPropagation());let l=document.createElement("div");l.className="nc-slot-menu nc-padgrid-pad-menu",l.setAttribute("role","menu"),l.setAttribute("aria-label",t.getAttribute("aria-label")??"Pad");for(let u of i){let p=document.createElement("button");p.type="button",p.className="nc-menu-btn",p.setAttribute("role","menuitem"),p.dataset.ncMenuItem=u.id,p.textContent=u.label,p.addEventListener("click",()=>{Mo(e);let f=a(e);f?.type==="padGrid"&&(u.id==="rename"&&f.onRename?mp(e,t,n,a):f.onMenu?.(n,u.id))}),l.append(p)}e.append(r,l);let c=e.getBoundingClientRect(),d=t.getBoundingClientRect();return l.style.left=`${d.left-c.left}px`,l.style.top=`${d.bottom-c.top}px`,l.querySelector("button")?.focus(),!0}function mp(e,t,n,a){e.querySelector(":scope > .nc-padgrid-rename")?.remove();let o=a(e);if(o?.type!=="padGrid")return;let i=document.createElement("input");i.type="text",i.className="nc-padgrid-rename",i.maxLength=o.nameMax??24,i.value=o.pads[n]?.label??"",i.setAttribute("aria-label",`Name of pad ${n+1}`);let r=e.getBoundingClientRect(),l=t.getBoundingClientRect();i.style.left=`${l.left-r.left}px`,i.style.top=`${l.top-r.top}px`,i.style.width=`${l.width}px`;let c=!1,d=u=>{if(c)return;c=!0;let p=i.value.trim();i.remove(),t.focus();let f=a(e);u&&p&&f?.type==="padGrid"&&f.onRename?.(n,p)};i.addEventListener("keydown",u=>{u.stopPropagation(),u.key==="Enter"?d(!0):u.key==="Escape"&&d(!1)}),i.addEventListener("blur",()=>d(!0));for(let u of["pointerdown","click","dblclick"])i.addEventListener(u,p=>p.stopPropagation());e.append(i),i.focus(),i.select()}function Mo(e){for(let t of e.querySelectorAll(":scope > .nc-slot-scrim, :scope > .nc-padgrid-pad-menu"))t.remove()}function gp(e,t){let n=e.querySelectorAll(".nc-padgrid-pad");t.pads.forEach((a,o)=>{let i=n[o];if(!(i instanceof HTMLButtonElement))return;let r=i.querySelector(".nc-padgrid-pad-name"),l=i.querySelector(".nc-padgrid-pad-hint"),c=i.querySelector(".nc-padgrid-pad-wave path"),d=i.querySelector(".nc-padgrid-pad-badge");d&&(d.textContent=a.empty?"":a.badge??""),i.draggable=!a.empty,a.empty?(i.dataset.empty="true",r&&(r.textContent=t.emptyLabel??"Load"),l&&(l.textContent=t.emptyHint??"tap or drop"),c?.setAttribute("d","")):(delete i.dataset.empty,r&&(r.textContent=a.label),l&&(l.textContent=a.hint??""),c?.setAttribute("d",j0(a.peaks))),!a.empty&&a.hint?i.dataset.hint="true":delete i.dataset.hint,a.lane?i.dataset.ncLane=String(a.lane):delete i.dataset.ncLane;let u=t.selected===o;u?i.dataset.selected="true":delete i.dataset.selected,i.setAttribute("aria-pressed",u?"true":"false"),a.playing?i.dataset.playing="true":delete i.dataset.playing,i.setAttribute("aria-label",a.empty?`Pad ${o+1}, empty: load a sample`:`Pad ${o+1}, ${a.label}${a.hint?`, ${a.hint}`:""}${a.badgeLabel?`, ${a.badgeLabel}`:""}${u?", selected":""}`)})}function Be(){let e=document.createElement("i");return e.className="nc-token-probe",e.dataset.ncProbe="",e}function Xa(e,t){let n=document.createElement("div");n.className="nc-field",n.dataset.ncRow="",n.dataset.ncId=e;let a=document.createElement("label");a.className="nc-label",a.htmlFor=e,a.textContent=t;let o=document.createElement("span");return o.className="nc-readout",o.dataset.ncReadout="",n.append(a,o),n}function Pc(e,t){let n=e.querySelector("[data-nc-probe]");e.textContent=t,n&&e.append(n)}function la(e){if(!Number.isFinite(e))return"";let t=Math.round(e*100)/100;return String(t)}var K0=450,Oc=8;function Tt(){let e=document.createElement("span");return e.className="nc-hit",e.setAttribute("aria-hidden","true"),e}function Y0(e){let t=mb(e,"target-min");return t>0?t:44}function X0(e){if(!(e instanceof HTMLElement))return;let t=[...e.querySelectorAll(".nc-hit")],n=Y0(e),a=n/2,o=t.map(i=>i.parentElement?.getBoundingClientRect()??null);for(let i=0;i<t.length;i++){let r=t[i],l=o[i];if(!(r instanceof HTMLElement)||!l||l.width===0||l.height===0)continue;if(l.width>=n&&l.height>=n){r.style.display="none";continue}let c=l.left+l.width/2,d=l.top+l.height/2,u=c-a,p=c+a,f=d-a,m=d+a;for(let g=0;g<t.length;g++){if(i===g)continue;let b=o[g];if(!b||b.width===0)continue;let h=b.left+b.width/2,y=b.top+b.height/2;Math.abs(y-d)<a*2&&(h>c?p=Math.min(p,(c+h)/2):h<c&&(u=Math.max(u,(c+h)/2))),Math.abs(h-c)<a*2&&(y>d?m=Math.min(m,(d+y)/2):y<d&&(f=Math.max(f,(d+y)/2)))}u=Math.min(u,l.left),p=Math.max(p,l.right),f=Math.min(f,l.top),m=Math.max(m,l.bottom),r.style.left=`${u-l.left}px`,r.style.top=`${f-l.top}px`,r.style.width=`${Math.max(0,p-u)}px`,r.style.height=`${Math.max(0,m-f)}px`,r.style.transform="none"}}function bp(){return'<svg viewBox="0 0 14 14" aria-hidden="true"><path fill="currentColor" d="M7 0 8.1 5.9 14 7 8.1 8.1 7 14 5.9 8.1 0 7 5.9 5.9Z"/></svg>'}function Ic(){return'<svg viewBox="0 0 14 14" aria-hidden="true"><rect x="1" y="1" width="12" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="4.5" cy="4.5" r="1.1" fill="currentColor"/><circle cx="9.5" cy="4.5" r="1.1" fill="currentColor"/><circle cx="7" cy="7" r="1.1" fill="currentColor"/><circle cx="4.5" cy="9.5" r="1.1" fill="currentColor"/><circle cx="9.5" cy="9.5" r="1.1" fill="currentColor"/></svg>'}var yp=new Set(["slider","select","choice","readout","position","canvas"]);function $n(e,t){let n=Q0(e,t);return yp.has(e.type)&&e.help&&n instanceof HTMLElement&&it(n,e.help),n}function Q0(e,t){switch(e.type){case"slider":return Z0(e,t);case"select":return ey(e,t);case"toggle":return ty(e,t);case"button":return ny(e,t);case"readout":return ay(e);case"label":return ry(e);case"note":return _c(e);case"knob":return dy(e,t);case"choice":return uy(e,t);case"slotRow":return fy(e,t);case"stepGrid":return yy(e,t);case"canvas":return xy(e);case"fx":return Fy(e,t);case"eqGraph":return Qb(e,t);case"levelSteps":return m0(e,t);case"group":return H0(e,t,$n);case"strip":return My(e,t);case"stripAdd":return Ty(e,t);case"padGrid":return W0(e,t);case"moves":return iy(e,t);case"position":return hy(e);default:return _c({id:"unknown",text:""})}}function vt(e,t){if(!(!(e instanceof Element)||e.dataset.ncId!==t.id)){if(yp.has(t.type)&&e instanceof HTMLElement&&it(e,t.help),t.type==="position"){Mp(e,t);return}if(t.type==="slider"&&e instanceof HTMLElement){let n=e.querySelector("input"),a=e.querySelector("label");a&&(a.textContent=t.label),n instanceof HTMLInputElement&&(n.disabled=t.disabled===!0,kp(n,t.modulated===!0),document.activeElement!==n&&(n.value=String(vp(t))),t.valueText?n.setAttribute("aria-valuetext",t.valueText):n.removeAttribute("aria-valuetext"));let o=e.querySelector("[data-nc-readout]");o&&(o.textContent=t.valueText??la(t.value))}else if(t.type==="select"){let n=e.querySelector("select");n instanceof HTMLSelectElement&&document.activeElement!==n&&(n.value=t.value)}else if(t.type==="toggle"&&e instanceof HTMLButtonElement)e.setAttribute("aria-pressed",t.pressed?"true":"false");else if(t.type==="button"&&e instanceof HTMLButtonElement)e.dataset.on=t.on?"true":"false",e.setAttribute("aria-pressed",t.on?"true":"false"),Pc(e,t.label),t.ariaLabel?e.setAttribute("aria-label",t.ariaLabel):e.removeAttribute("aria-label");else if(t.type==="readout"){let n=e.querySelector("[data-nc-readout]");n&&(n.textContent=t.value)}else if(t.type==="label"||t.type==="note")Pc(e,t.text),t.type==="note"&&e instanceof HTMLElement&&(t.tone?e.dataset.ncTone=t.tone:delete e.dataset.ncTone);else if(t.type==="knob"){e instanceof HTMLElement&&it(e,t.help);let n=e.querySelector(".nc-knob");n instanceof HTMLElement&&ly(n,t);let a=e.querySelector("[data-nc-readout]");a&&(a.textContent=t.valueText??la(t.value))}else if(t.type==="choice")xp(e,t);else if(t.type==="slotRow")Sp(e,t);else if(t.type==="stepGrid")er(e,t);else if(t.type==="padGrid")gp(e,t);else if(t.type==="moves")wp(e,t);else if(t.type==="canvas"&&e instanceof HTMLElement){let n=e.querySelector("canvas");n instanceof HTMLCanvasElement&&(Vr(n,t),Tp(e,n,t))}else if(t.type==="eqGraph")Ku(e,t);else if(t.type==="levelSteps")np(e,t);else if(t.type==="strip"){Np(e,t);for(let n of t.sends??[]){let a=e.querySelector(`[data-nc-id="${Jn(n.id)}"]`);a instanceof Element&&vt(a,{...n,type:"knob",compact:!0})}}else if(t.type==="stripAdd")Lp(e,t);else if(t.type==="group"){fp(e,t);for(let n of t.controls){let a=e.querySelector(`[data-nc-id="${Jn(n.id)}"]`);a instanceof Element&&vt(a,n)}}else if(t.type==="fx"){_p(e,t);for(let n of[...t.controls,...t.more??[]]){let a=e.querySelector(`[data-nc-id="${Jn(n.id)}"]`);a instanceof Element&&vt(a,n)}}}}function Z0(e,t){let n=Xa(e.id,e.label);n.dataset.ncSlider="";let a=document.createElement("input");a.type="range",a.className="nc-range",a.id=e.id;let o=Si(e.taper,e.min,e.max);a.min=String(o?0:e.min),a.max=String(o?1e3:e.max),a.step=String(o?1:e.step),o&&(a.dataset.ncTaper=e.taper),a.value=String(vp(e)),a.disabled=e.disabled===!0,a.dataset.ncId=e.id;let i=l=>o?Bs(l.taper??e.taper,l.min,l.max,a.value,l.step):Number(a.value);a.addEventListener("input",()=>{let l=t(a);l?.type==="slider"&&l.onChange(i(l))}),a.addEventListener("change",()=>{let l=t(a);l?.type==="slider"&&l.onCommit?.(i(l))}),o&&a.addEventListener("keydown",l=>{let c=t(a);if(c?.type!=="slider"||a.disabled)return;let d=c.taper??e.taper,u=Uu(d,c.min,c.max,c.value,l.key,l.shiftKey,c.step);u!==null&&(l.preventDefault(),a.value=String(Ur(d,c.min,c.max,u)),c.onChange(u),c.onCommit?.(u))});let r=n.querySelector("[data-nc-readout]");return n.insertBefore(a,r),e.onTap&&n.insertBefore(J0(e,a,t),r),n.append(Be()),vt(n,e),n}function vp(e){return Si(e.taper,e.min,e.max)?Ur(e.taper,e.min,e.max,e.value):e.value}function J0(e,t,n){let a=document.createElement("button");a.type="button",a.className="nc-tap",a.dataset.ncTap=e.id,a.textContent="Tap",a.setAttribute("aria-label",`Tap ${e.label.toLowerCase()}`),a.title=`Tap ${e.label.toLowerCase()}: tap the beat, two taps or more`,a.append(Tt());let o=i=>{let r=n(t);r?.type==="slider"&&r.onTap?.(i)};return a.addEventListener("pointerdown",i=>{i.button===0&&o(i.timeStamp)}),a.addEventListener("keydown",i=>{i.repeat||i.key!=="Enter"&&i.key!==" "||(i.preventDefault(),o(i.timeStamp))}),a}function ey(e,t){let n=Xa(e.id,e.label),a=document.createElement("select");a.className="nc-select",a.id=e.id,a.dataset.ncId=e.id;let o=null;for(let i of e.options){let r=document.createElement("option");r.value=i.value,r.textContent=i.label,i.disabled&&(r.disabled=!0),i.group?o?.getAttribute("label")!==i.group&&(o=document.createElement("optgroup"),o.setAttribute("label",i.group),a.append(o)):o=null,(o??a).append(r)}return a.value=e.value,a.addEventListener("change",()=>{let i=t(a);i?.type==="select"&&i.onChange(a.value)}),n.append(a,Be()),n}function ty(e,t){let n=document.createElement("button");return n.type="button",n.className="nc-toggle",n.id=e.id,n.dataset.ncId=e.id,n.dataset.ncRow="",e.role&&(n.dataset.ncRole=e.role),n.textContent=e.label,n.addEventListener("click",()=>{let a=t(n);a?.type==="toggle"&&a.onPress()}),n.append(Be()),vt(n,e),n}function ny(e,t){let n=document.createElement("button");if(n.type="button",n.className="nc-btn",n.id=e.id,n.dataset.ncId=e.id,n.addEventListener("click",()=>{let i=t(n);i?.type==="button"&&i.onPress()}),n.append(Be()),vt(n,e),!e.onSparkle)return n;let a=document.createElement("div");a.className="nc-play-row";let o=document.createElement("button");return o.type="button",o.className="nc-sparkle-btn",o.dataset.ncSparkle=e.id,o.setAttribute("aria-label","Surprise me"),o.title=e.sparkleTitle??"Surprise me",o.innerHTML=bp(),o.addEventListener("click",()=>{let i=n.closest(".nc-module")?.querySelector(".nc-slot-row");i instanceof HTMLElement&&Ep(i);let r=t(n);r?.type==="button"&&r.onSparkle?.()}),a.append(n,o),a}function ay(e){let t=Xa(e.id,e.label);return t.append(Be()),vt(t,e),t}var oy=450;function iy(e,t){let n=document.createElement("div");n.className="nc-moves",n.dataset.ncId=e.id,n.dataset.ncRow="",n.setAttribute("role","group"),n.setAttribute("aria-label",e.label??"Moves");for(let a of e.groups){let o=document.createElement("div");o.className="nc-moves-row",o.setAttribute("role","group"),o.setAttribute("aria-label",a.label),a.title&&(o.title=a.title);let i=document.createElement("span");i.className="nc-moves-label",i.setAttribute("aria-hidden","true"),i.textContent=a.label;let r=document.createElement("div");r.className="nc-moves-btns";for(let l of a.moves){let c=document.createElement("button");c.type="button",c.className="nc-moves-btn",c.dataset.ncMove=l.id,c.title=l.title??l.text,c.setAttribute("aria-label",`${a.label} ${l.text}`),c.append(sy(l.icon)),c.addEventListener("click",()=>{let d=t(n);d?.type==="moves"&&d.onMove(l.id)}),r.append(c)}o.append(i,r),n.append(o)}return wp(n,e),n}function wp(e,t){for(let n of t.groups)for(let a of n.moves){let o=e.querySelector(`[data-nc-move="${Jn(a.id)}"]`);o instanceof HTMLButtonElement&&(o.disabled=a.disabled===!0)}}function sy(e){let t="http://www.w3.org/2000/svg",n=document.createElementNS(t,"svg");if(n.setAttribute("viewBox","0 0 16 16"),n.setAttribute("aria-hidden","true"),n.setAttribute("class","nc-moves-icon"),e?.stroke){let a=document.createElementNS(t,"path");a.setAttribute("d",e.stroke),a.setAttribute("fill","none"),a.setAttribute("stroke","currentColor"),a.setAttribute("stroke-width","1.5"),a.setAttribute("stroke-linecap","round"),a.setAttribute("stroke-linejoin","round"),n.append(a)}if(e?.fill){let a=document.createElementNS(t,"path");a.setAttribute("d",e.fill),a.setAttribute("fill","currentColor"),n.append(a)}return n}function ry(e){let t=document.createElement("span");return t.className="nc-label",t.dataset.ncId=e.id,t.dataset.ncText="",t.textContent=e.text,t.append(Be()),t}function _c(e){let t=document.createElement("p");return t.className="nc-note",t.dataset.ncId=e.id,t.dataset.ncRow="",e.tone&&(t.dataset.ncTone=e.tone),t.textContent=e.text,t.append(Be()),t}function Hc(e){if(typeof e.valueText=="string")return e.valueText;let t=la(e.value),n=typeof e.unit=="string"?e.unit:"";return n===""?t:n==="%"?`${t}%`:`${t} ${n}`}function kp(e,t){t?e.dataset.modulated="true":delete e.dataset.modulated}function ly(e,t){let n=Ho(t.taper,t.min,t.max,t.value);kp(e,t.modulated===!0);let a=Math.round(n*270);if(e.style.setProperty("--knob-turn",String(a)),t.bipolar){let o=typeof t.origin=="number"&&Number.isFinite(t.origin)?Math.round(Ho(t.taper,t.min,t.max,t.origin)*270):135;e.style.setProperty("--knob-from",String(Math.min(a,o))),e.style.setProperty("--knob-to",String(Math.max(a,o)))}e.setAttribute("role","slider"),e.setAttribute("aria-valuemin",String(t.min)),e.setAttribute("aria-valuemax",String(t.max)),e.setAttribute("aria-valuenow",String(t.value)),e.setAttribute("aria-valuetext",Hc(t)),e.setAttribute("aria-label",t.ariaLabel??t.label),e.title=`${t.ariaLabel??t.label}: ${Hc(t)}`}function cy(e,t){if(Si(e.taper,e.min,e.max))return Uu(e.taper,e.min,e.max,e.value,t.key,t.shiftKey,e.step);let n=e.max-e.min||1,a=typeof e.step=="number"&&e.step>0?e.step:n/100,o=t.shiftKey?a/10:a;return t.key==="Home"?e.min:t.key==="End"?e.max:t.key==="PageUp"?e.value+a*10:t.key==="PageDown"?e.value-a*10:t.key==="ArrowUp"||t.key==="ArrowRight"?e.value+o:t.key==="ArrowDown"||t.key==="ArrowLeft"?e.value-o:null}function dy(e,t){let n=Xa(e.id,e.label);e.compact&&(n.dataset.ncCompact=""),e.bipolar&&(n.dataset.ncBipolar="");let a=document.createElement("button");a.type="button",a.className="nc-knob",a.dataset.ncId=e.id;let o=document.createElement("i");o.className="nc-knob-mark",a.append(o);let i=0,r=0;a.addEventListener("pointerdown",d=>{i=d.clientY;let u=t(a);r=u&&"value"in u?Number(u.value):0,a.setPointerCapture?.(d.pointerId),n.dataset.ncDragging="true"});let l=()=>delete n.dataset.ncDragging;a.addEventListener("pointerup",l),a.addEventListener("pointercancel",l),a.addEventListener("lostpointercapture",l),a.addEventListener("pointermove",d=>{if(a.hasPointerCapture&&!a.hasPointerCapture(d.pointerId))return;let u=t(a);if(u?.type!=="knob")return;if(Si(u.taper,u.min,u.max)){let m=Ho(u.taper,u.min,u.max,r)-(d.clientY-i)/120;u.onChange(ju(u.taper,u.min,u.max,m));return}let p=u.max-u.min||1,f=Math.min(u.max,Math.max(u.min,r-(d.clientY-i)*p/120));u.onChange(f)}),a.addEventListener("dblclick",()=>{let d=t(a);d?.type==="knob"&&typeof d.defaultValue=="number"&&d.onChange(d.defaultValue)}),a.addEventListener("keydown",d=>{let u=t(a);if(u?.type!=="knob")return;let p=cy(u,d);p!==null&&(d.preventDefault(),u.onChange(Math.min(u.max,Math.max(u.min,p))))});let c=n.querySelector("[data-nc-readout]");return n.insertBefore(a,c),n.append(Be()),vt(n,e),n}function uy(e,t){let n=document.createElement("div"),a=e.options.length>0&&e.options.every(o=>typeof o.icon=="string");if(n.className=a?"nc-lsteps-shapes":"nc-choice-row",a&&(n.dataset.ncIcons=""),n.dataset.ncId=e.id,n.dataset.ncRow="",n.setAttribute("role","tablist"),n.setAttribute("aria-label",e.label),e.caption){let o=document.createElement("span");o.className="nc-label nc-choice-caption",o.setAttribute("aria-hidden","true"),o.textContent=e.caption,n.dataset.ncCaption="",n.append(o)}for(let o of e.options){let i=document.createElement("button");if(i.type="button",i.className=a?"nc-lsteps-shape":"nc-choice",i.dataset.ncChoice=o.value,i.setAttribute("role","tab"),a){let r=document.createElementNS(jc,"svg");r.setAttribute("class","nc-lsteps-ico"),r.setAttribute("viewBox",e.iconBox??"0 0 20 10"),r.setAttribute("aria-hidden","true"),r.setAttribute("focusable","false");let l=document.createElementNS(jc,"path");l.setAttribute("d",o.icon),r.append(l),i.append(r),i.setAttribute("aria-label",o.label),it(i,o.help)}else i.textContent=o.label;i.addEventListener("click",()=>{let r=t(n);r?.type==="choice"&&r.onChange(o.value)}),i.addEventListener("keydown",r=>{let l=[...n.querySelectorAll("[data-nc-choice]")],c=l.indexOf(i),d=c;if(r.key==="ArrowRight"||r.key==="ArrowDown")d=(c+1)%l.length;else if(r.key==="ArrowLeft"||r.key==="ArrowUp")d=(c-1+l.length)%l.length;else if(r.key==="Home")d=0;else if(r.key==="End")d=l.length-1;else return;let u=l[d];u instanceof HTMLButtonElement&&(r.preventDefault(),u.focus(),u.click())}),n.append(i)}return n.append(Be()),xp(n,e),n}function xp(e,t){for(let n of e.querySelectorAll("[data-nc-choice]")){if(!(n instanceof HTMLButtonElement))continue;let a=n.dataset.ncChoice===t.value;n.setAttribute("aria-selected",a?"true":"false"),n.tabIndex=a?0:-1}}var jc="http://www.w3.org/2000/svg",py=33,nl=new WeakMap,$p=e=>`${((Math.max(-1,Math.min(1,Number(e)||0))+1)*50).toFixed(2)}%`;function hy(e){let t=Xa(e.id,e.label);t.dataset.ncSlider="",t.dataset.ncPosition="",t.querySelector("label")?.removeAttribute("for");let n=document.createElement("div");n.setAttribute("role","img"),Object.assign(n.style,{gridArea:"range",position:"relative",height:"var(--nc-ui-slider-pitch)",display:"flex",alignItems:"center",gap:"var(--nc-ui-control-gap)"});let a=c=>{let d=document.createElement("span");return d.textContent=c,d.setAttribute("aria-hidden","true"),Object.assign(d.style,{fontFamily:"var(--nc-ui-font-readout)",fontSize:"var(--nc-ui-scale-size)",color:"var(--nc-ui-text-sub)"}),d},o=document.createElement("span");Object.assign(o.style,{position:"relative",flex:"1 1 auto",alignSelf:"stretch"});let i=c=>{let d=document.createElement("span");return Object.assign(d.style,{position:"absolute",top:"50%"},c),o.append(d),d};i({left:"0",right:"0",height:"var(--nc-ui-hairline)",background:"var(--nc-ui-slider-track)",transform:"translateY(-50%)"});let r=i({height:"var(--nc-ui-border-thick)",background:"var(--nc-ui-accent-tint)",transform:"translateY(-50%)"});i({left:"50%",width:"var(--nc-ui-hairline)",height:"var(--nc-ui-space-8)",background:"var(--nc-ui-text-sub)",transform:"translate(-50%, -50%)"});let l=i({width:"var(--nc-ui-space-8)",height:"var(--nc-ui-space-8)",borderRadius:"var(--nc-ui-radius-round)",background:"var(--nc-ui-accent)",boxShadow:"0 0 0 var(--nc-ui-space-3) var(--nc-ui-accent-faint)",transform:"translate(-50%, -50%)"});return l.dataset.ncDot="",n.append(a(e.ends?.[0]??"L"),o,a(e.ends?.[1]??"R")),t.insertBefore(n,t.querySelector("[data-nc-readout]")),t.append(Be()),nl.set(t,{control:e,span:r,dot:l,shown:NaN,loop:0}),Mp(t,e),t}function Wc(e,t){let n=nl.get(e);if(!n||t===n.shown)return;n.shown=t,n.dot.style.left=$p(t);let a=e.querySelector("[data-nc-readout]"),o=n.control.text?n.control.text(t):la(t);a&&(a.textContent=o),e.querySelector('[role="img"]')?.setAttribute("aria-label",`${n.control.label}: ${o}`)}function Mp(e,t){let n=nl.get(e);if(!n)return;n.control=t;let[a,o]=t.range??[t.value,t.value];n.span.style.left=$p(Math.min(a,o)),n.span.style.width=`${((Math.min(1,Math.max(a,o))-Math.max(-1,Math.min(a,o)))*50).toFixed(2)}%`,n.shown=NaN,Wc(e,t.read?.()??t.value);let i=e.ownerDocument?.defaultView;if(n.loop||!t.read||!i?.requestAnimationFrame)return;let r=0,l=c=>{n.loop=0,!(!e.isConnected||!n.control.read)&&(c-r>=py&&(r=c,Wc(e,n.control.read()??n.control.value)),n.loop=i.requestAnimationFrame(l))};n.loop=i.requestAnimationFrame(l)}function fy(e,t){let n=document.createElement("div");n.className="nc-slot-row",n.dataset.ncRow="",n.dataset.ncId=e.id;let a=document.createElement("div");a.className="nc-snap-row",a.setAttribute("role","group"),a.setAttribute("aria-label","Snapshots");for(let u=0;u<e.slots.length;u++){let p=e.slots[u],f=document.createElement("span");f.className="nc-snap-wrap";let m=document.createElement("button");m.type="button",m.className="nc-snap",m.dataset.ncSlot=String(u),m.textContent=p.label,m.title="Recall. Long-press to save or clear. Shift-click saves. Option-click clears.",f.append(m,Tt()),my(f,m,n,u,t),a.append(f)}let o=e.onSparkle?document.createElement("button"):null;o&&(o.type="button",o.className="nc-sparkle",o.setAttribute("aria-label","Surprise me"),o.innerHTML=bp(),o.append(Tt()),o.addEventListener("click",()=>{Ep(n);let u=t(n);u?.type==="slotRow"&&u.onSparkle?.()}));let i=document.createElement("div");i.className="nc-field nc-morph-field",i.dataset.ncSlider="";let r=document.createElement("span");r.className="nc-label",r.textContent="Morph";let l=document.createElement("input");l.type="range",l.className="nc-range nc-morph",l.min="0",l.max="4",l.step="0.01",l.setAttribute("aria-label","Morph time"),l.addEventListener("input",()=>{let u=t(n);u?.type==="slotRow"&&u.onMorph(Number(l.value))});let c=document.createElement("span");c.className="nc-readout nc-morph-readout",c.dataset.ncMorph="",i.append(r,c,l);let d=document.createElement("div");return d.className="nc-slot-line",d.append(a,...o?[o]:[]),n.append(d,i,Be()),Ap(n,t),Sp(n,e),n}function Uc(e,t,n,a){let o=n(e);if(o?.type!=="slotRow")return;Ma(e);let i=a.shiftKey?"store":a.altKey?"clear":"recall";o.onSlot(t,i)}function my(e,t,n,a,o){let i=0,r=0,l=0,c=!1,d=!1,u=!1,p=!1,f=()=>{window.clearTimeout(i),i=0},m=y=>{let v=y.clientX-r,k=y.clientY-l;v*v+k*k>Oc*Oc&&(c=!0,f())},g=()=>{p&&(p=!1,window.removeEventListener("pointermove",m),window.removeEventListener("pointerup",b),window.removeEventListener("pointercancel",h))},b=y=>{let v=i!==0&&!c&&!d;f(),g(),v&&(u=!0,Uc(n,a,o,y))},h=()=>{c=!0,f(),g()};e.addEventListener("pointerdown",y=>{y.button===0&&(g(),d=!1,c=!1,u=!1,r=y.clientX,l=y.clientY,f(),i=window.setTimeout(()=>{i=0,!c&&(d=!0,gy(n,t,a,o))},K0),p=!0,window.addEventListener("pointermove",m),window.addEventListener("pointerup",b),window.addEventListener("pointercancel",h))}),e.addEventListener("contextmenu",y=>y.preventDefault()),e.addEventListener("click",y=>{if(u||d||c){u=!1,d=!1,c=!1;return}Uc(n,a,o,y)})}function Ap(e,t){if(e.querySelector(".nc-slot-menu"))return;let n=document.createElement("div");n.className="nc-slot-menu",n.hidden=!0,n.setAttribute("role","menu"),n.setAttribute("aria-label","Slot");let a=Vc("Save","store"),o=Vc("Clear","clear");n.append(a,o);let i=document.createElement("div");i.className="nc-slot-scrim",i.hidden=!0,i.setAttribute("aria-hidden","true"),i.addEventListener("pointerdown",r=>{r.preventDefault(),r.stopPropagation(),Ma(e)}),i.addEventListener("click",r=>r.stopPropagation()),e.append(i,n),n.addEventListener("click",r=>{let l=r.target;if(!(l instanceof HTMLButtonElement))return;let c=t(e);if(c?.type!=="slotRow")return;let d=Number(n.dataset.ncIndex);l.dataset.ncSlotOp==="store"?(c.onSlot(d,"store"),Ma(e)):l.dataset.ncSlotOp==="clear"&&(c.onSlot(d,"clear"),Ma(e))}),e.addEventListener("keydown",r=>{r.key==="Escape"&&Ma(e)})}function Vc(e,t){let n=document.createElement("button");return n.type="button",n.className="nc-menu-btn",n.dataset.ncSlotOp=t,n.setAttribute("role","menuitem"),n.textContent=e,n}function gy(e,t,n,a){Ap(e,a);let o=e.querySelector(".nc-slot-menu");if(!(o instanceof HTMLElement))return;let i=e.querySelector(".nc-slot-scrim");i instanceof HTMLElement&&(i.hidden=!1),o.hidden=!1,o.dataset.ncIndex=String(n);let r=e.getBoundingClientRect(),l=t.getBoundingClientRect();o.style.left=`${l.left-r.left}px`,o.style.top=`${l.bottom-r.top}px`,o.querySelector("button")?.focus()}function Ma(e){let t=e.querySelector(".nc-slot-menu"),n=e.querySelector(".nc-slot-scrim");t instanceof HTMLElement&&(t.hidden=!0),n instanceof HTMLElement&&(n.hidden=!0)}function Sp(e,t){for(let o of e.querySelectorAll("[data-nc-slot]")){if(!(o instanceof HTMLButtonElement))continue;let i=Number(o.dataset.ncSlot),r=t.slots[i];if(!r)continue;o.textContent=r.label,r.filled?o.dataset.filled="true":delete o.dataset.filled,r.active?o.dataset.active="true":delete o.dataset.active,r.edited?o.dataset.edited="true":delete o.dataset.edited,r.queued?o.dataset.queued="true":delete o.dataset.queued,r.queued&&r.pulse?o.dataset.pulse="true":delete o.dataset.pulse;let l=[r.filled?"saved":"empty",r.active?"playing":"",r.edited?"edited":"",r.queued?"queued, tap again to switch now":""];o.setAttribute("aria-label",[r.label,...l.filter(Boolean)].join(", "))}let n=e.querySelector(".nc-morph");n instanceof HTMLInputElement&&document.activeElement!==n&&(n.value=String(t.morph));let a=e.querySelector("[data-nc-morph]");a&&(a.textContent=t.morphText)}function Ep(e){let t=e.dataset.ncLastFill||null,n=ob(t);e.dataset.ncLastFill=n;let a=ib(n);if(a)for(let[o,i]of Object.entries(a))e.style.setProperty(o,i)}function by(e,t){let n=document.createElement("button");n.type="button",n.className="nc-fill",n.dataset.ncFill="",n.textContent="Fill",n.title="Hold for a fill",n.setAttribute("aria-pressed","false");let a=!1,o=i=>{if(a===i)return;a=i,n.setAttribute("aria-pressed",i?"true":"false");let r=t(e);r?.type==="stepGrid"&&r.onFill?.(i)};n.addEventListener("pointerdown",i=>{i.button===0&&(i.preventDefault(),n.setPointerCapture?.(i.pointerId),o(!0))});for(let i of["pointerup","pointercancel","lostpointercapture","blur"])n.addEventListener(i,()=>o(!1));return n.addEventListener("keydown",i=>{i.key!==" "&&i.key!=="Enter"||(i.preventDefault(),i.repeat||o(!0))}),n.addEventListener("keyup",i=>{i.key!==" "&&i.key!=="Enter"||(i.preventDefault(),o(!1))}),n.addEventListener("contextmenu",i=>i.preventDefault()),n}function yy(e,t){let n=document.createElement("div");n.className="nc-section",n.dataset.ncId=e.id;let a=document.createElement("div");a.className="nc-seg",a.setAttribute("role","radiogroup"),a.setAttribute("aria-label","Step tool");let o=h=>{let y=document.createElement("button");return y.type="button",y.setAttribute("role","radio"),y.textContent=h,a.append(y),y},i=o("Note"),r=o("Accent");r.dataset.ncAccentMode="";let l=h=>{for(let y of[i,r]){let v=y===h;y.setAttribute("aria-checked",v?"true":"false"),y.tabIndex=v?0:-1}};l(i);for(let h of[i,r])h.addEventListener("click",()=>l(h));a.addEventListener("keydown",h=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(h.key))return;h.preventDefault();let y=r.getAttribute("aria-checked")==="true"?i:r;l(y),y.focus()});let c=document.createElement("div");if(c.className="nc-step-tools",c.append(a),e.onFill&&c.append(by(n,t)),e.onClear){let h=document.createElement("button");h.type="button",h.className="nc-fill nc-clear",h.dataset.ncClear="",h.textContent=e.clearLabel??"Clear",h.title="Clear every step (Undo takes it back)",h.addEventListener("click",()=>{let y=t(n);y?.type==="stepGrid"&&y.onClear?.()}),c.append(h)}n.append(c);for(let h of e.rows){let y=document.createElement("div");y.className="nc-row",y.dataset.ncRow="";let v=document.createElement("button");v.type="button",v.className="nc-name",v.textContent=h.label,v.setAttribute("aria-label",`Select ${h.label}`),h.lane&&(v.dataset.ncLane=String((h.lane-1)%4+1));let k=!1,A=0;v.addEventListener("pointerdown",w=>{k=!1,!(w.pointerType==="mouse"||w.button!==0)&&(A=window.setTimeout(()=>{let M=t(n);M?.type!=="stepGrid"||!M.selectedRows||(k=!0,M.onSelectRow?.(M.rows.findIndex(S=>S.id===h.id),!0))},oy))});for(let w of["pointerup","pointercancel","pointerleave"])v.addEventListener(w,()=>window.clearTimeout(A));v.addEventListener("contextmenu",w=>{k&&w.preventDefault()}),v.addEventListener("click",w=>{let M=t(n);if(M?.type!=="stepGrid")return;if(k){k=!1;return}let S=M.rows.findIndex(R=>R.id===h.id),F=!!M.selectedRows&&(w.shiftKey||w.metaKey||w.ctrlKey);M.onSelectRow?.(S,F)}),v.addEventListener("keydown",w=>vy(n,v,w));let L=[];for(let w of["mute","solo"]){if(!(w==="mute"?e.onMute:e.onSolo))continue;let M=document.createElement("span");M.className="nc-ms-wrap";let S=document.createElement("button");S.type="button",S.className="nc-ms",S.dataset.ncMs=w,S.textContent=w==="mute"?"M":"S",S.setAttribute("aria-label",`${w==="mute"?"Mute":"Solo"} ${h.label}`),M.append(S,Tt()),M.addEventListener("click",()=>{let F=t(n);if(F?.type!=="stepGrid")return;let R=F.rows.findIndex(X=>X.id===h.id);(w==="mute"?F.onMute:F.onSolo)?.(R)}),L.push(M)}let x=document.createElement("div");x.className="nc-steps";for(let w=0;w<h.steps.length;w++){let M=document.createElement("span");M.className="nc-step-wrap";let S=document.createElement("button");S.type="button",S.className="nc-step",S.dataset.ncStep=`${h.id}:${w}`,S.setAttribute("aria-label",`${h.label} step ${w+1}`),M.append(S,Tt()),M.addEventListener("click",F=>{let R=t(n);if(R?.type!=="stepGrid")return;let X=R.rows.findIndex(P=>P.id===h.id),B=r.getAttribute("aria-checked")==="true";R.onToggle(X,w,F.shiftKey||B)}),x.append(M)}if(e.onLength&&x.append(wy(n,x,h,t)),y.append(...L,v,x),e.onDice){let w=document.createElement("button");w.type="button",w.className="nc-sparkle nc-row-dice",w.dataset.ncDice=h.id,w.setAttribute("aria-label",`Re-roll ${h.label}`),w.title=`Re-roll ${h.label}: new steps for this lane (Undo takes it back)`,w.innerHTML=Ic(),w.append(Tt()),w.addEventListener("click",()=>{let M=t(n);M?.type==="stepGrid"&&M.onDice?.(M.rows.findIndex(S=>S.id===h.id))}),y.append(w)}y.addEventListener("click",w=>{if(w.target!==y)return;let M=t(n);M?.type==="stepGrid"&&M.onSelectRow?.(M.rows.findIndex(S=>S.id===h.id))}),Gc(n,x,".nc-step-wrap",t,r,()=>h.id),n.append(y)}let d=document.createElement("div");d.className="nc-pads-head";let u=(h,y,v)=>{let k=document.createElement("button");return k.type="button",k.className=h,k.textContent=y,v&&k.setAttribute("aria-label",v),k},p=u("nc-pads-step","‹","Previous lane"),f=u("nc-pads-step","›","Next lane"),m=document.createElement(e.onLength?"button":"span");m.className="nc-pads-label",m.setAttribute("aria-live","polite"),e.onLength&&(m.type="button",m.dataset.ncLenToggle="",m.addEventListener("click",()=>{let h=t(n);h?.type==="stepGrid"&&(n.dataset.ncLenMode==="true"?delete n.dataset.ncLenMode:n.dataset.ncLenMode="true",er(n,h))}));for(let[h,y]of[[p,-1],[f,1]])h.addEventListener("click",()=>{let v=t(n);if(v?.type!=="stepGrid"||v.rows.length===0)return;let k=v.rows.length;v.onSelectRow?.(((po(v)+y)%k+k)%k)});if(d.append(p,m,f),e.onDice){let h=u("nc-pads-step nc-pads-dice","","Re-roll lane");h.dataset.ncPadsDice="",h.innerHTML=Ic(),h.addEventListener("click",()=>{let y=t(n);if(y?.type!=="stepGrid")return;let v=po(y);v>=0&&y.onDice?.(v)}),d.append(h)}if(e.transport){let h=u("nc-pads-play","Play");h.dataset.ncPadsPlay="",h.addEventListener("click",()=>{let y=t(n);y?.type==="stepGrid"&&y.transport?.onToggle()}),d.append(h)}n.append(d);let g=document.createElement("div");g.className="nc-pads",g.setAttribute("role","group");let b=Math.max(0,...e.rows.map(h=>h.steps.length));for(let h=0;h<b;h++){let y=document.createElement("button");y.type="button",y.className="nc-pad",y.dataset.ncPad=String(h),y.textContent=String(h+1),y.addEventListener("click",v=>{let k=t(n);if(k?.type!=="stepGrid")return;let A=po(k);if(A<0)return;if(n.dataset.ncLenMode==="true"){k.onLength?.(A,h+1);return}let L=r.getAttribute("aria-checked")==="true";k.onToggle(A,h,v.shiftKey||L)}),g.append(y)}return Gc(n,g,".nc-pad",t,r,()=>{let h=t(n);return h?.type==="stepGrid"?h.rows[po(h)]?.id:void 0}),n.append(g),n.append(Be()),er(n,e),n}function po(e){let t=e.rows.findIndex(n=>n.id===e.selectedRow);return t>=0?t:e.rows.length>0?0:-1}function Gc(e,t,n,a,o,i){let r="on",l=!0,c=-1,d=(u,p)=>{let f=u.rows[c]?.steps[p];!f||p>=u.rows[c].length||(u.onSet?u.onSet(c,p,r,l):!!f[r]!==l&&u.onToggle(c,p,r==="accent"))};O0(t,n,u=>{let p=a(e);if(p?.type==="stepGrid"){if(e.dataset.ncLenMode==="true"&&t.classList.contains("nc-pads")){if(u.kind!=="paint")return;let f=p.rows.findIndex(m=>m.id===i());f>=0&&p.rows[f].length!==u.pad+1&&p.onLength?.(f,u.pad+1);return}if(u.kind==="paint"){if(u.phase==="start"){let f=i();c=p.rows.findIndex(g=>g.id===f);let m=p.rows[c]?.steps[u.pad];if(!m)return;r=o.getAttribute("aria-checked")==="true"?"accent":"on",l=!m[r]}d(p,u.pad)}else if(u.kind==="long"){let f=i(),m=p.rows.findIndex(b=>b.id===f),g=t.querySelectorAll(n)[u.pad];m>=0&&g instanceof HTMLElement&&p.onLongPress?.(m,u.pad,g)}}})}function vy(e,t,n){if(n.key!=="ArrowDown"&&n.key!=="ArrowUp"&&n.key!=="Home"&&n.key!=="End")return;let a=[...e.querySelectorAll(".nc-name")],o=a.indexOf(t),i=o;n.key==="ArrowDown"?i=o+1:n.key==="ArrowUp"?i=o-1:n.key==="Home"?i=0:i=a.length-1;let r=a[i];!(r instanceof HTMLElement)||r===t||(n.preventDefault(),r.focus(),r.click())}function wy(e,t,n,a){let o=document.createElement("button");o.type="button",o.className="nc-len-handle",o.dataset.ncLen=n.id,o.setAttribute("role","slider"),o.setAttribute("aria-valuemin","1"),o.setAttribute("aria-valuemax",String(n.steps.length)),o.append(Tt());let i=d=>{let u=a(e);if(u?.type!=="stepGrid")return;let p=u.rows.findIndex(g=>g.id===n.id),f=u.rows[p];if(!f)return;let m=Math.max(1,Math.min(f.steps.length,d));m!==f.length&&u.onLength?.(p,m)},r=d=>{let u=[...t.querySelectorAll(".nc-step")],p=1;return u.forEach((f,m)=>{let g=f.getBoundingClientRect();g.width>0&&d>=g.left+g.width/2&&(p=m+1)}),p},l=d=>i(r(d.clientX)),c=()=>{window.removeEventListener("pointermove",l),window.removeEventListener("pointerup",c),window.removeEventListener("pointercancel",c),delete o.dataset.dragging};return o.addEventListener("pointerdown",d=>{d.button===0&&(d.preventDefault(),o.dataset.dragging="true",window.addEventListener("pointermove",l),window.addEventListener("pointerup",c),window.addEventListener("pointercancel",c))}),o.addEventListener("keydown",d=>{let u=a(e);if(u?.type!=="stepGrid")return;let p=u.rows.find(m=>m.id===n.id);if(!p)return;let f={ArrowLeft:p.length-1,ArrowDown:p.length-1,ArrowRight:p.length+1,ArrowUp:p.length+1,Home:1,End:p.steps.length};d.key in f&&(d.preventDefault(),i(f[d.key]))}),o}var ls=new WeakMap,ho=new WeakMap;function ky(e){return e?(ho.has(e)||(ho.set(e,zs(e)),Du(t=>{ho.set(e,t);for(let n of e.querySelectorAll("[data-nc-velocity]"))Js(n,Number(n.getAttribute("data-nc-velocity")))},e)),ho.get(e)):"light"}function Js(e,t){let n=typeof t=="number"&&Number.isFinite(t)?t:null,a=n===null?null:ky(e.ownerDocument),o=n===null?null:`${a} ${n}`;if(!(ls.has(e)&&ls.get(e)===o)){if(ls.set(e,o),n===null){for(let i of Object.keys(yc(1)))e.style.removeProperty(i);e.removeAttribute("data-nc-velocity");return}e.setAttribute("data-nc-velocity",String(n));for(let[i,r]of Object.entries(yc(n,bc[a]??bc.light)))e.style.setProperty(i,r)}}function Kc(e,t){let n=typeof t?.mark=="string"?t.mark.trim().slice(0,2):"";n?e.dataset.ncMark!==n&&(e.dataset.ncMark=n):"ncMark"in e.dataset&&delete e.dataset.ncMark}function er(e,t){let n=t.rows.some(u=>u.solo),a=e.querySelector("[data-nc-clear]");a&&a.textContent!==(t.clearLabel??"Clear")&&(a.textContent=t.clearLabel??"Clear");let o=e.querySelector(".nc-pads"),i=t.rows.find(u=>u.id===t.selectedRow)??t.rows[0],r=e.querySelector(".nc-pads-label"),l=e.dataset.ncLenMode==="true"&&!!t.onLength;r instanceof HTMLElement&&i&&(r.textContent=l?`${i.label} · ${i.length}`:i.label,t.onLength&&(r.setAttribute("aria-pressed",l?"true":"false"),r.setAttribute("aria-label",l?`${i.label} length ${i.length} steps: tap or drag the pads to set the end, tap here when done`:`${i.label}, ${i.length} steps: tap to set the length`)));let c=e.querySelector("[data-nc-pads-dice]");c instanceof HTMLElement&&i&&(c.setAttribute("aria-label",`Re-roll ${i.label}`),c.title=`Re-roll ${i.label}: new steps for this lane (Undo takes it back)`);let d=e.querySelector("[data-nc-pads-play]");if(d instanceof HTMLElement){let u=!!t.transport?.playing,p=t.transport?.label??(u?"Stop":"Play");d.textContent!==p&&(d.textContent=p),d.setAttribute("aria-pressed",u?"true":"false");let f=t.transport?.ariaLabel;f?d.setAttribute("aria-label",f):d.removeAttribute("aria-label")}if(o instanceof HTMLElement&&i){o.setAttribute("aria-label",`${i.label} steps`),i.lane&&(o.dataset.ncLane=String((i.lane-1)%4+1)),i.mute||n&&!i.solo?o.dataset.silent="true":delete o.dataset.silent;let u=i.length>0?(t.playhead%i.length+i.length)%i.length:-1;for(let p of o.querySelectorAll("[data-nc-pad]")){let f=Number(p.getAttribute("data-nc-pad")),m=i.steps[f];p instanceof HTMLButtonElement&&(p.hidden=!m||!l&&f>=i.length,l&&f>=i.length?p.dataset.out="true":delete p.dataset.out,l&&f===i.length-1?p.dataset.end="true":delete p.dataset.end,p.setAttribute("aria-label",`${i.label} step ${f+1}${m?.markLabel?`, ${m.markLabel}`:""}`),Kc(p,m),p.setAttribute("aria-pressed",m?.on?"true":"false"),m?.accent?p.dataset.accent="true":delete p.dataset.accent,m?.dim?p.dataset.dim="true":delete p.dataset.dim,Js(p,m?.velocity),t.playhead>=0&&f===u?p.dataset.playhead="true":delete p.dataset.playhead)}}for(let u of t.rows){for(let m=0;m<u.steps.length;m++){let g=u.steps[m],b=e.querySelector(`[data-nc-step="${u.id}:${m}"]`);if(!(b instanceof HTMLButtonElement))continue;let h=b.closest(".nc-row");if(h instanceof HTMLElement){t.selectedRow===u.id?h.dataset.selected="true":delete h.dataset.selected;let A=t.selectedRow!==u.id&&(t.selectedRows??[]).includes(u.id);A?h.dataset.picked="true":delete h.dataset.picked;let L=h.querySelector(".nc-name");L instanceof HTMLElement&&(L.setAttribute("aria-pressed",t.selectedRow===u.id||A?"true":"false"),L.textContent!==u.label&&(L.textContent=u.label,L.setAttribute("aria-label",`Select ${u.label}`))),u.mute||n&&!u.solo?h.dataset.silent="true":delete h.dataset.silent;for(let x of h.querySelectorAll("[data-nc-ms]")){let w=x.getAttribute("data-nc-ms")==="mute"?u.mute:u.solo;x.setAttribute("aria-pressed",w?"true":"false")}}b.setAttribute("aria-pressed",g.on?"true":"false");let y=`${u.label} step ${m+1}${g.markLabel?`, ${g.markLabel}`:""}`;b.getAttribute("aria-label")!==y&&b.setAttribute("aria-label",y),Kc(b,g),g.accent?b.dataset.accent="true":delete b.dataset.accent,g.dim?b.dataset.dim="true":delete b.dataset.dim,m%4===0?b.dataset.bar="true":delete b.dataset.bar,typeof g.velocity=="number"?(b.dataset.velocity="true",b.style.setProperty("--level",`${Math.round(Math.max(0,Math.min(1,g.velocity))*100)}%`)):(delete b.dataset.velocity,b.style.removeProperty("--level")),Js(b,g.velocity);let v=t.playhead>=0&&u.length>0?(t.playhead%u.length+u.length)%u.length:-1;m===v?b.dataset.playhead="true":delete b.dataset.playhead;let k=!!t.onLength&&t.selectedRow===u.id;b.hidden=m>=u.length&&!k,m>=u.length&&k?b.dataset.out="true":delete b.dataset.out}let p=e.querySelector(`[data-nc-len="${u.id}"]`),f=e.querySelector(`[data-nc-step="${u.id}:${Math.max(0,u.length-1)}"]`)?.closest(".nc-step-wrap");if(p instanceof HTMLElement&&f&&f.nextElementSibling!==p){let m=document.activeElement===p;f.after(p),m&&p.focus()}p instanceof HTMLElement&&(p.setAttribute("aria-valuenow",String(u.length)),p.setAttribute("aria-label",`${u.label} length, ${u.length} steps`),p.title=`${u.label}: drag to set the length (${u.length} steps)`)}}function xy(e){let t=document.createElement("div");t.className="nc-field",t.dataset.ncId=e.id;let n=document.createElement("span");n.className="nc-label",n.textContent=e.label;let a=document.createElement("canvas");return a.className="nc-canvas",a.dataset.ncId=e.id,a.dataset.ncPaint=e.paint,e.bare&&(t.dataset.ncBare=""),t.append(n,a,Be()),Tp(t,a,e),t}var $y=33,Yc=new WeakMap;function Tp(e,t,n){let a=Yc.get(e);a||(a={control:n,loop:0,shown:NaN},Yc.set(e,a)),a.control=n,a.shown=NaN;let o=e.ownerDocument?.defaultView;if(a.loop||n.paint!=="filter"||!n.live||!n.swing||!o?.requestAnimationFrame)return;let i=0,r=l=>{a.loop=0;let c=a.control;if(!(!e.isConnected||!c.live||!c.swing)){if(l-i>=$y){i=l;let d=c.live()??c.hz;d!==a.shown&&(a.shown=d,Vr(t,c))}a.loop=o.requestAnimationFrame(r)}};a.loop=o.requestAnimationFrame(r)}function My(e,t){let n=document.createElement("div");n.className="nc-strip",n.dataset.ncId=e.id,n.setAttribute("role","group"),n.setAttribute("aria-label",e.label),e.master&&(n.dataset.ncMaster="");let a=document.createElement("div");a.className="nc-strip-hd";let o=document.createElement("span");o.className="nc-strip-name",o.dataset.ncStripName="";let i=!e.master&&typeof e.onFold=="function",r=null;i&&(n.dataset.ncFoldable="",r=Rp(),r.dataset.ncStripHide="",r.addEventListener("click",()=>{let k=t(n);k?.type==="strip"&&(k.onFold?.(k.folded!==!0),document.activeElement!==r&&r.focus())})),a.append(o);let l=null;if(!e.master&&typeof e.onMove=="function"){l=document.createElement("button"),l.type="button",l.className="nc-strip-grip",l.dataset.ncStripGrip="",l.setAttribute("aria-keyshortcuts","Alt+ArrowLeft Alt+ArrowRight");let k=document.createElement("span");k.className="nc-strip-grip-dots",k.setAttribute("aria-hidden","true"),l.append(k),l.addEventListener("keydown",A=>{if(A.key!=="ArrowLeft"&&A.key!=="ArrowRight"||A.ctrlKey||A.metaKey||A.shiftKey)return;let L=t(n);L?.type==="strip"&&(A.preventDefault(),L.onMove?.(A.key==="ArrowLeft"?-1:1))})}if(l&&typeof e.onShade=="function"&&(l.setAttribute("aria-haspopup","dialog"),l.addEventListener("click",()=>Zc(n,l,t))),!e.master&&typeof e.onShade=="function"&&a.addEventListener("contextmenu",k=>{k.pointerType==="touch"||k.pointerType==="pen"||k.target instanceof Element&&k.target.closest("input, .nc-strip-remove")||(k.preventDefault(),Zc(n,a,t,{x:k.clientX,y:k.clientY}))}),e.onRemove){let k=document.createElement("button");k.type="button",k.className="nc-strip-remove",k.dataset.ncStripRemove="",k.textContent="×",k.addEventListener("click",()=>{let A=t(n);A?.type==="strip"&&A.onRemove?.(k)}),a.append(k)}let c=document.createElement("div");if(c.className="nc-strip-hacks",e.onHacks){let k=document.createElement("span");k.className="nc-hacks-wrap";let A=document.createElement("button");A.type="button",A.className="nc-hacks",A.dataset.ncHacks="",k.append(A,Tt()),k.addEventListener("click",()=>{let L=t(n);L?.type==="strip"&&L.onHacks?.()}),c.append(k)}let d=document.createElement("div");if(d.className="nc-strip-ms",e.onSendsView){let k=document.createElement("span");k.className="nc-hacks-wrap nc-sends-view-wrap";let A=document.createElement("button");A.type="button",A.className="nc-hacks nc-sends-view",A.dataset.ncSendsView="",k.append(A,Tt()),k.addEventListener("click",()=>{let L=t(n);L?.type==="strip"&&L.onSendsView?.()}),d.append(k)}for(let k of["mute","solo"]){if(!(k==="mute"?e.onMute:e.onSolo))continue;let A=document.createElement("span");A.className="nc-ms-wrap";let L=document.createElement("button");L.type="button",L.className="nc-ms",L.dataset.ncMs=k,L.textContent=k==="mute"?"M":"S",A.append(L,Tt()),A.addEventListener("click",()=>{let x=t(n);x?.type==="strip"&&(k==="mute"?x.onMute:x.onSolo)?.()}),d.append(A)}let u=document.createElement("div");u.className="nc-strip-sends";for(let k of e.sends??[])u.append($n({...k,type:"knob",compact:!0},t));let p=document.createElement("div");p.className="nc-strip-pan",e.pan&&p.append($n(al(e),t));let f=document.createElement("div");f.className="nc-strip-body";let m=document.createElement("span");m.className="nc-scale",m.setAttribute("aria-hidden","true");for(let k of e.ticks??[]){let A=document.createElement("span");A.className="nc-scale-tick",A.style.setProperty("--tick-pos",String(k.value)),A.textContent=k.label,m.append(A)}let g=$b({label:`${e.label} level`,value:e.value,step:e.step,valueText:e.valueText,onChange:k=>{let A=t(n);A?.type==="strip"&&A.onChange(k)},onReset:()=>{let k=t(n);k?.type==="strip"&&Qc(k)}}),b=Lb({channels:e.channels===2?2:1,label:e.label,onClear:()=>{let k=t(n);k?.type==="strip"&&k.onClipClear?.()}});if(f.append(m,g.el,b.el),i){let k=document.createElement("button");k.type="button",k.className="nc-ui-fx-fold nc-strip-fold",k.dataset.ncStripFold="",k.setAttribute("aria-expanded","false");let A=document.createElement("span");A.className="nc-strip-fold-cap",A.setAttribute("aria-hidden","true");let L=document.createElement("span");L.className="nc-ui-fx-fold-name",L.dataset.ncStripFoldName="";let x=document.createElement("span");x.className="nc-strip-fold-pan",x.setAttribute("aria-hidden","true"),x.hidden=!e.pan,k.append(A,x,L),k.addEventListener("click",()=>{let w=t(n);if(w?.type!=="strip")return;w.onFold?.(!1);let M=n.querySelector("[data-nc-strip-hide]");M instanceof HTMLElement&&M.focus()}),f.prepend(k)}let h=document.createElement("button");h.type="button",h.className="nc-strip-db",h.dataset.ncReadout="";let y=0;h.addEventListener("click",k=>{let A=t(n);A?.type!=="strip"||!A.onTypeIn||(window.clearTimeout(y),k.detail===0?Xc(n,h,t):k.detail===1&&(y=window.setTimeout(()=>Xc(n,h,t),Ey)))}),h.addEventListener("dblclick",()=>{window.clearTimeout(y);let k=t(n);k?.type==="strip"&&Qc(k)});let v=document.createElement("div");return v.className="nc-strip-trim",e.trim&&v.append($n(ol(e),t)),r&&n.append(r),l&&n.append(l),n.append(a,v,c,d,u,p,f,h,Be()),Np(n,e),n}function al(e){let t=e.pan;return{type:"knob",id:t.id,label:t.label??"L R",ariaLabel:t.ariaLabel??`${e.label} pan`,min:-1,max:1,step:t.step??.05,value:t.value,valueText:t.valueText??Sy(t.value),defaultValue:0,compact:!0,bipolar:!0,help:t.help,onChange:n=>t.onChange(n)}}function ol(e){let t=e.trim,n=t.min??-12,a=t.max??24;return{type:"knob",id:t.id,label:t.label??"Trim",ariaLabel:t.ariaLabel??`${e.label} trim`,min:n,max:a,step:t.step??.5,value:t.value,valueText:t.valueText??Ay(t.value),defaultValue:t.defaultValue??0,origin:0,compact:!0,bipolar:!0,help:t.help,onChange:o=>t.onChange(o)}}function Ay(e){let t=Math.round((Number(e)||0)*10)/10;if(t===0)return"0 dB";let n=Number.isInteger(t)?String(Math.abs(t)):Math.abs(t).toFixed(1);return`${t>0?"+":"−"}${n} dB`}function Sy(e){let t=Math.round(Math.min(1,Math.max(-1,e))*100);return t===0?"C":t<0?`L ${-t}`:`R ${t}`}var Ey=250;function Xc(e,t,n){let a=n(e);if(a?.type!=="strip"||!a.onTypeIn||e.querySelector(".nc-strip-db-input"))return;let o=document.createElement("input");o.type="text",o.className="nc-strip-db-input",o.inputMode="decimal",o.spellcheck=!1,o.autocomplete="off",o.value=a.valueText??la(a.value),o.setAttribute("aria-label",`${a.label} level in dB: type a value, Enter to set, Escape to cancel`),t.hidden=!0,t.after(o),o.focus(),o.select?.();let i=!1,r=l=>{if(i)return;i=!0;let c=o.value;if(o.remove(),t.hidden=!1,l){let d=n(e);d?.type==="strip"&&d.onTypeIn?.(c)}t.focus?.()};o.addEventListener("keydown",l=>{l.key==="Enter"?(l.preventDefault(),r(!0)):l.key==="Escape"&&(l.preventDefault(),r(!1))}),o.addEventListener("blur",()=>r(!1))}function Ty(e,t){let n=document.createElement("div");n.className="nc-strip-add",n.dataset.ncId=e.id;let a=document.createElement("span");a.className="nc-strip-add-face",a.setAttribute("aria-hidden","true");let o=document.createElement("span");o.className="nc-strip-add-plus",o.textContent="+";let i=document.createElement("span");i.className="nc-strip-add-label",a.append(o,i);let r=document.createElement("select");return r.className="nc-strip-add-select",r.addEventListener("change",()=>{let l=t(n),c=r.value;Cp(r),l?.type==="stripAdd"&&c&&l.onAdd(c)}),n.append(a,r,Be()),Lp(n,e),n}function Lp(e,t){let n=e.querySelector(".nc-strip-add-label");n&&(n.textContent=t.label);let a=e.querySelector("select");if(!(a instanceof HTMLSelectElement))return;a.setAttribute("aria-label",t.ariaLabel??t.label);let o=[{value:"",label:t.ariaLabel??t.label,disabled:!0},...t.options],i=u=>u.parentElement?.tagName==="OPTGROUP"?u.parentElement.getAttribute("label"):"",r=[...a.querySelectorAll("option")].map(u=>`${u.value}|${u.textContent}|${u.disabled}|${i(u)}`).join(","),l=o.map(u=>`${u.value}|${u.label}|${u.disabled===!0}|${u.group??""}`).join(",");if(r===l)return;let c=u=>{let p=document.createElement("option");return p.value=u.value,p.textContent=u.label,p.disabled=u.disabled===!0,p},d=new Map;for(let u of o)u.group&&d.set(u.group,[...d.get(u.group)??[],u]);a.replaceChildren(...o.filter(u=>!u.group).map(c),...[...d].map(([u,p])=>{let f=document.createElement("optgroup");return f.setAttribute("label",u),f.append(...p.map(c)),f})),Cp(a)}function Cp(e){let t=e.options[0];t&&(t.selected=!0)}function Qc(e){e.onReset?e.onReset():typeof e.defaultValue=="number"&&e.onChange(e.defaultValue)}function Np(e,t){let n=e.querySelector("[data-nc-strip-name]");n&&n.textContent!==t.label&&(n.textContent=t.label);let a=e.querySelector("[data-nc-strip-remove]");a&&(a.setAttribute("aria-label",`Remove ${t.label}`),a.title=`Remove ${t.label}`),e.setAttribute("aria-label",t.label),e.toggleAttribute("data-nc-sends-hidden",t.sendsHidden===!0);let o=e.querySelector(".nc-fader"),i=o?Mb(o):void 0;i&&(i.configure({step:t.step}),i.set(t.value),i.setText(t.valueText),i.setLabel(`${t.label} level`)),Cb(e.querySelector(".nc-meter")??void 0)?.setLabel(t.label);let r=e.querySelector(".nc-strip-db");if(r instanceof HTMLElement){let g=t.valueText??la(t.value);r.textContent!==g&&(r.textContent=g),r.setAttribute("aria-label",`${t.label} level ${g}`);let b=t.resetText?`Double-click: back to ${t.resetText}`:"Double-click to reset";r.title=t.onTypeIn?`Click to type a value. ${b}`:b}for(let g of e.querySelectorAll("[data-nc-ms]")){let b=g.getAttribute("data-nc-ms"),h=b==="mute"?t.mute===!0:t.solo===!0;g.setAttribute("aria-pressed",h?"true":"false"),g.setAttribute("aria-label",`${b==="mute"?"Mute":"Solo"} ${t.label}`)}let l=e.querySelector("[data-nc-hacks]");if(l){let g=t.hacksLabel??"Hacks";l.textContent!==g&&(l.textContent=g),l.setAttribute("aria-pressed",t.hacks===!0?"true":"false"),l.setAttribute("aria-label",`${g}: ${t.label}`),l.toggleAttribute("data-nc-empty",t.hacksEmpty===!0)}let c=e.querySelector("[data-nc-sends-view]");if(c){let g=t.sendsViewLabel??"Sends";c.textContent!==g&&(c.textContent=g),c.setAttribute("aria-pressed",t.sendsView===!0?"true":"false"),c.setAttribute("aria-label",`${g}: ${t.sendsView===!0?"hide":"show"} the send effects`),c.toggleAttribute("data-nc-empty",t.sendsViewEmpty===!0),it(c,t.sendsViewHelp)}let d=e.querySelector("[data-nc-strip-grip]");d instanceof HTMLElement&&(d.setAttribute("aria-label",`Move ${t.label}`),d.title=t.moveHelp??"Drag to move this channel");let u=Fp(t);if(u?e.dataset.ncShade=String(u):delete e.dataset.ncShade,t.silent?e.dataset.silent="true":delete e.dataset.silent,delete e.dataset.ncIdentity,(t.trim||t.trimRow)&&!t.trimHidden?e.dataset.ncTrim="":delete e.dataset.ncTrim,t.trim){let g=e.querySelector(`.nc-strip-trim [data-nc-id="${Jn(t.trim.id)}"]`);g&&vt(g,ol(t))}if(t.pan){e.style.setProperty("--nc-strip-pan",String(t.pan.value));let g=e.querySelector(`.nc-strip-pan [data-nc-id="${Jn(t.pan.id)}"]`);g&&vt(g,al(t))}let p=!t.master&&typeof t.onFold=="function"&&t.folded===!0;p?e.dataset.ncFolded="true":delete e.dataset.ncFolded;let f=e.querySelector("[data-nc-strip-hide]");f instanceof HTMLElement&&(Bp(f,p,t.label),it(f,t.foldHelp));let m=e.querySelector("[data-nc-strip-fold]");if(m instanceof HTMLElement){m.hidden=!p,m.setAttribute("aria-label",`Expand ${t.label}`);let g=m.querySelector("[data-nc-strip-fold-name]");g&&g.textContent!==t.label&&(g.textContent=t.label),it(m,t.foldedHelp??t.foldHelp)}}function Fp(e){let t=e?.shade;return!e?.master&&Number.isInteger(t)&&t>=1&&t<=zp?t:0}var zp=8,fo=null;function Zc(e,t,n,a){fo?.();let o=n(e);if(o?.type!=="strip")return null;let i=e.ownerDocument,r=i.defaultView??globalThis,l=i.createElement("div");l.className="nc-strip-menu",l.dataset.ncStripMenu="",l.setAttribute("role","dialog"),l.setAttribute("aria-label",`${o.label}: shade and place`);let c=i.createElement("div");c.className="nc-strip-menu-title",c.id=`nc-strip-menu-title-${String(o.id).replace(/[^\w-]/g,"")}`,c.textContent="Shade";let d=i.createElement("div");d.className="nc-strip-menu-shades",d.setAttribute("role","radiogroup"),d.setAttribute("aria-labelledby",c.id);let u=Fp(o),p=e.querySelector("[data-nc-strip-grip]")??t,f=(y=!1)=>{if(fo!==f)return;fo=null;let v=l.contains(i.activeElement);l.remove(),i.removeEventListener("keydown",g,!0),i.removeEventListener("pointerdown",b,!0),r.removeEventListener("resize",h),(y||v)&&p?.isConnected&&p.focus?.({preventScroll:!0})},m=[0,...Array.from({length:zp},(y,v)=>v+1)].map(y=>{let v=i.createElement("button");return v.type="button",v.setAttribute("role","radio"),v.setAttribute("aria-checked",y===u?"true":"false"),v.setAttribute("tabindex",y===u?"0":"-1"),v.dataset.ncShadeChoice=String(y),y===0?(v.textContent="Auto",v.setAttribute("aria-label","Auto: alternate light and dark"),v.title="Auto: alternate light and dark"):(v.textContent=String(y),v.setAttribute("aria-label",`Shade ${y}`),v.style.setProperty("--nc-swatch",`var(--nc-ui-strip-shade-${y})`)),v.addEventListener("click",()=>{let k=n(e);f(!0),k?.type==="strip"&&k.onShade?.(y===0?null:y)}),v});if(d.append(...m),d.addEventListener("keydown",y=>{let v=m.indexOf(i.activeElement);if(v<0)return;let k=-1;y.key==="ArrowRight"||y.key==="ArrowDown"?k=(v+1)%m.length:y.key==="ArrowLeft"||y.key==="ArrowUp"?k=(v-1+m.length)%m.length:y.key==="Home"?k=0:y.key==="End"&&(k=m.length-1),!(k<0)&&(y.preventDefault(),m[v].setAttribute("tabindex","-1"),m[k].setAttribute("tabindex","0"),m[k].focus())}),l.append(c,d),typeof o.onMove=="function"){let y=[...e.parentElement?.children??[]].filter(k=>k.classList?.contains("nc-strip")&&!k.hasAttribute("data-nc-master")),v=y.indexOf(e);for(let[k,A,L]of[[-1,"Move left","Alt ←"],[1,"Move right","Alt →"]]){let x=i.createElement("button");x.type="button",x.className="nc-strip-menu-item",x.dataset.ncStripMove=k<0?"left":"right";let w=i.createElement("span");w.textContent=A;let M=i.createElement("kbd");M.textContent=L,M.setAttribute("aria-hidden","true"),x.append(w,M),x.disabled=k<0?v<=0:v<0||v>=y.length-1,x.addEventListener("click",()=>{let S=n(e);f(!0),S?.type==="strip"&&S.onMove?.(k)}),l.append(x)}}i.body.append(l),(()=>{let y=t.getBoundingClientRect?.()??{bottom:0,right:0},v=l.offsetWidth,k=l.offsetHeight,A=r.innerWidth||i.documentElement.clientWidth||v,L=r.innerHeight||i.documentElement.clientHeight||k,x=a?a.x:y.right-v,w=a?a.y:y.bottom+4;x=Math.max(4,Math.min(x,A-v-4)),w+k>L-4&&(w=Math.max(4,(a?a.y:y.top)-k-4)),l.style.left=`${Math.round(x)}px`,l.style.top=`${Math.round(w)}px`})();let g=y=>{if(y.key==="Escape")y.preventDefault(),y.stopPropagation(),f(!0);else if(y.key==="Tab"&&l.contains(i.activeElement)){let v=[...l.querySelectorAll("button:not([disabled])")].filter(A=>A.getAttribute("tabindex")!=="-1"),k=(v.indexOf(i.activeElement)+(y.shiftKey?-1:1)+v.length)%v.length;y.preventDefault(),v[k]?.focus()}},b=y=>{l.contains(y.target)||f(!1)},h=()=>f(!1);return i.addEventListener("keydown",g,!0),i.addEventListener("pointerdown",b,!0),r.addEventListener("resize",h),fo=f,(m.find(y=>y.getAttribute("tabindex")==="0")??m[0]).focus({preventScroll:!0}),{el:l,close:()=>f(!1)}}var tr=typeof ResizeObserver=="function"?new ResizeObserver(Ly):null;function Ly(e){for(let t of e){if(!t.target.isConnected){tr.unobserve(t.target);continue}let n=t.target.parentElement;n?.classList.contains("nc-ui-fx")&&Cy(n)}}function Cy(e){let t=e.querySelector(":scope > :is(.nc-ui-fx-hd, .nc-ui-fx-name)"),n=e.querySelector(":scope > .nc-eq"),a=t instanceof HTMLElement?t.offsetHeight:0,o=n instanceof HTMLElement?n.offsetHeight:0,i=Number.parseFloat(getComputedStyle(e).rowGap)||0;e.style.setProperty("--nc-fx-hd-h",`${a}px`),e.style.setProperty("--nc-fx-pin-h",`${a+o+i}px`)}function Ny(e){if(tr)for(let t of e.querySelectorAll(":scope > :is(.nc-ui-fx-hd, .nc-ui-fx-name, .nc-eq)"))tr.observe(t)}function Fy(e,t){let n=document.createElement("div");n.className="nc-ui-fx",n.dataset.ncId=e.id,n.dataset.ncDepth=String(e.depth);let a=document.createElement("h3");a.className="nc-ui-fx-name",a.id=`${e.id}-name`,a.textContent=e.title;let o=typeof e.onFold=="function",i=!!e.meter,r=typeof e.onRemove=="function";if(e.on===void 0&&!o&&!Xo(e)&&!i&&!r)n.append(a);else{let l=document.createElement("div");if(l.className="nc-ui-fx-hd",l.append(a),i&&l.append(Pp(n,"head")),e.on!==void 0){let c=jr({checked:e.on,labelledBy:a.id,onChange:d=>{let u=t(c.el);u?.type==="fx"&&u.onToggle?.(d)}});c.el.dataset.ncFxSwitch="",l.append(c.el)}o&&l.append(Dy(n,t)),Xo(e)&&l.append(Py(n,t)),r&&l.append(Oy(t)),n.append(l)}if(o&&n.prepend(Ry(n,t)),i&&Op(n,e),i&&e.gauge){let l=F0(n.ownerDocument);it(l,e.gauge.help),n.append(l),Ip(n,e,t)}for(let l of e.controls)n.append($n(l,t));if(e.more?.length){let l=document.createElement("details");l.className="nc-ui-more";let c=document.createElement("summary");c.textContent=e.moreLabel??"More",l.append(c);for(let d of e.more)l.append($n(d,t));n.append(l)}return n.append(Be()),_p(n,e),Ny(n),n}var zy=e=>typeof e.getClientRects=="function"?e.getClientRects().length>0:!e.hidden;function Dp(e){let t=e.querySelector(":scope > [data-nc-fx-fold]"),n=e.querySelector("[data-nc-fx-hide]"),a=e.dataset.ncFolded==="true"&&t&&zy(t)?t:n;a instanceof HTMLElement&&document.activeElement!==a&&a.focus()}function Dy(e,t){let n=Rp();return n.dataset.ncFxHide="",n.addEventListener("click",()=>{let a=t(n);a?.type==="fx"&&(a.onFold?.(a.folded!==!0),Dp(e))}),n}function Rp(){let e=document.createElement("button");e.type="button",e.className="nc-fold-toggle";let t=document.createElement("span");return t.className="nc-fold-tri",t.setAttribute("aria-hidden","true"),e.append(t),e}function Bp(e,t,n){e.setAttribute("aria-expanded",t?"false":"true"),e.setAttribute("aria-label",`${t?"Expand":"Minimize"} ${n}`),e.title=t?"Expand":"Minimize"}function Ry(e,t){let n=document.createElement("button");n.type="button",n.className="nc-ui-fx-fold",n.dataset.ncFxFold="",n.setAttribute("aria-expanded","false");let a=document.createElement("span");a.className="nc-ui-fx-fold-state",a.dataset.ncFxFoldState="";let o=document.createElement("span");o.className="nc-ui-fx-fold-name",o.dataset.ncFxFoldName="";let i=document.createElement("span");return i.className="nc-fold-tri",i.setAttribute("aria-hidden","true"),n.append(i,a,o),e.querySelector(':scope > .nc-ui-fx-hd > [data-nc-fx-level="head"]')&&n.append(Pp(e,"fold")),n.addEventListener("click",()=>{let r=t(n);if(r?.type==="fx"){if(r.folded!==!0){let l=e.parentElement?.querySelector(':scope > .nc-ui-fx[data-nc-max="row"]')?.querySelector(":scope > .nc-ui-fx-hd > [data-nc-fx-max]");if(l instanceof HTMLElement){l.click();return}}r.onFold?.(!1),Dp(e)}}),n}var ca=new Set;function Ao(e,t){let n=e.defaultView;typeof n?.requestAnimationFrame=="function"?n.requestAnimationFrame(t):setTimeout(t,16)}var Xo=e=>e.maximize===!0||e.maximize!==!1&&e.controls.some(t=>t.type==="eqGraph"||t.type==="levelSteps"),By="(max-width: 768px)";function qy(){let e=document.createElement("span");e.className="nc-fx-max-icon",e.setAttribute("aria-hidden","true");for(let t=0;t<4;t++)e.append(document.createElement("i"));return e}function Py(e,t){let n=document.createElement("button");return n.type="button",n.className="nc-fx-max",n.dataset.ncFxMax="",n.dataset.ncMaxToggle="",n.append(qy()),n.addEventListener("click",()=>{let a=t(n);a?.type==="fx"&&(qp(e,a,!ca.has(a.id)),n.focus())}),n}function Oy(e){let t=document.createElement("button");return t.type="button",t.className="nc-fx-remove",t.dataset.ncFxRemove="",t.textContent="×",t.addEventListener("click",()=>{let n=e(t);n?.type==="fx"&&n.onRemove?.(t)}),t}function qp(e,t,n){n?ca.add(t.id):ca.delete(t.id),il(e,t)}function Iy(e,t){t?.type==="fx"&&ca.has(t.id)&&qp(e,t,!1)}function _y(e){return e.ownerDocument.defaultView?.matchMedia?.(By).matches?"tall":e.closest('[data-nc-layout="console"] [data-nc-area="fx"]')?"row":"over"}function il(e,t){let n=e.querySelector(":scope > .nc-ui-fx-hd > [data-nc-fx-max]"),a=Xo(t)&&ca.has(t.id)&&!(typeof t.onFold=="function"&&t.folded===!0);if(n instanceof HTMLElement&&(n.hidden=!Xo(t)||typeof t.onFold=="function"&&t.folded===!0,e.hasAttribute("data-nc-maxable")===n.hidden&&(e.toggleAttribute("data-nc-maxable",!n.hidden),Ao(e.ownerDocument,()=>{for(let r of e.querySelectorAll(".nc-eq"))r instanceof HTMLElement&&ra(r)})),n.setAttribute("aria-pressed",a?"true":"false"),n.setAttribute("aria-label",`${a?"Restore":"Maximize"} ${t.title}`),n.title=a?"Restore (Esc)":"Maximize",it(n,t.maxHelp)),!a){e.dataset.ncMax&&Jc(e);return}if(!e.isConnected){let r=()=>e.isConnected&&ca.has(t.id)&&il(e,t);queueMicrotask(()=>{e.isConnected?r():Ao(e.ownerDocument,r)});return}let o=_y(e),i=[...e.children].filter(r=>r.matches?.(".nc-field, [data-nc-slider]")).length;i>0&&e.style.setProperty("--nc-fx-dials",String(i)),e.dataset.ncMax!==o&&(e.dataset.ncMax&&Jc(e),e.dataset.ncMax=o,o==="over"&&Hy(e,t)),jy(e.ownerDocument),o==="over"&&sl(e),Ao(e.ownerDocument,()=>{for(let r of e.querySelectorAll(".nc-eq"))r instanceof HTMLElement&&ra(r)})}function Jc(e){let t=e.dataset.ncMax;delete e.dataset.ncMax,e.style.removeProperty("--nc-fx-dials"),t==="over"&&(e.previousElementSibling?.matches(".nc-fx-ghost")&&e.previousElementSibling.remove(),e.querySelector(":scope > .nc-ui-fx-hd > .nc-fx-close")?.remove(),e.style.removeProperty("left"),e.style.removeProperty("top"),e.style.removeProperty("width"),e.removeAttribute("role"),e.removeAttribute("aria-label")),Ao(e.ownerDocument,()=>{for(let n of e.querySelectorAll(".nc-eq"))n instanceof HTMLElement&&ra(n)})}function Hy(e,t){let n=document.createElement("div");n.className="nc-fx-ghost",n.setAttribute("aria-hidden","true"),n.style.height=`${e.offsetHeight}px`,e.before(n),e.setAttribute("role","region"),e.setAttribute("aria-label",`${t.title}, maximized`);let a=document.createElement("button");a.type="button",a.className="nc-fx-close",a.textContent="×",a.setAttribute("aria-label",`Close ${t.title}`),a.title="Close (Esc)",a.addEventListener("click",()=>{let o=e.querySelector("[data-nc-fx-max]");o instanceof HTMLElement&&o.click()}),e.querySelector(":scope > .nc-ui-fx-hd")?.append(a)}function sl(e){let t=e.previousElementSibling,n=e.closest(".nc-module");if(!(t instanceof HTMLElement)||!t.matches(".nc-fx-ghost")||!(n instanceof HTMLElement))return;let a=n.parentElement instanceof HTMLElement?n.parentElement:n,o=e.ownerDocument.defaultView,i=Number.parseFloat(o?.getComputedStyle(a).columnGap??"")||0,r=Xb(t.getBoundingClientRect(),n.getBoundingClientRect(),a.getBoundingClientRect(),i,o?.innerWidth??Number.POSITIVE_INFINITY);e.style.left=`${r.left}px`,e.style.top=`${r.top}px`,e.style.width=`${r.width}px`}var ed=new WeakSet;function jy(e){ed.has(e)||(ed.add(e),e.addEventListener("keydown",t=>{if(t.key!=="Escape"||t.defaultPrevented)return;let n=[...e.querySelectorAll(".nc-ui-fx[data-nc-max]")],a=(n.find(o=>o.contains(e.activeElement))??n[n.length-1])?.querySelector("[data-nc-fx-max]");a instanceof HTMLElement&&(t.preventDefault(),a.click())}),e.defaultView?.addEventListener("resize",()=>{for(let t of e.querySelectorAll('.nc-ui-fx[data-nc-max="over"]'))t instanceof HTMLElement&&sl(t)}))}var nr=new WeakMap;function Pp(e,t){let n=S0(e.ownerDocument);return n.dataset.ncFxLevel=t,n}function Op(e,t){let n=[...e.querySelectorAll("[data-nc-fx-level]")];if(!n.length)return;for(let o of n)it(o,t.meterHelp);let a=nr.get(e);a?a.set(t.meter):nr.set(e,C0(n,t.meter))}var ar=new WeakMap;function Ip(e,t,n){let a=e.querySelector(":scope > .nc-comp-gauge");if(!a)return;let o=()=>{let l=n?n(e):null;return l?.type==="fx"?l:t},i={source:t.meter??null,threshold:()=>o().gauge?.threshold?.()??null,on:()=>o().on!==!1},r=ar.get(e);r?r.set(i):ar.set(e,q0(a,i))}function _p(e,t){(t.meter||nr.has(e))&&Op(e,t),ar.has(e)&&Ip(e,t,null);let n=e.querySelector(".nc-ui-fx-name");n&&(n.textContent=t.title);let a=e.querySelector("[data-nc-fx-switch]");a&&a.setAttribute("aria-checked",t.on?"true":"false"),t.on===!1?e.dataset.ncDim="true":delete e.dataset.ncDim;let o=typeof t.onFold=="function"&&t.folded===!0;o?e.dataset.ncFolded="true":delete e.dataset.ncFolded,t.foldSlim===!0?e.dataset.ncFoldSlim="":delete e.dataset.ncFoldSlim;let i=e.querySelector("[data-nc-fx-hide]");i instanceof HTMLElement&&(Bp(i,o,t.title),it(i,t.foldHelp)),il(e,t);let r=e.querySelector(":scope > .nc-ui-fx-hd > [data-nc-fx-remove]");if(r instanceof HTMLElement){let c=t.removeLabel??`Remove ${t.title}`;r.hidden=o,r.setAttribute("aria-label",c),r.title=c}let l=e.querySelector(":scope > [data-nc-fx-fold]");if(l instanceof HTMLElement){let c=t.on===void 0?"":t.on?"On":"Off";l.hidden=!o,l.setAttribute("aria-label",`Expand ${t.title}${c?`, ${c.toLowerCase()}`:""}`),l.dataset.on=t.on===!0?"true":"false";let d=l.querySelector("[data-nc-fx-fold-state]");d&&(d.textContent=c,d.hidden=c==="");let u=l.querySelector("[data-nc-fx-fold-name]");u&&(u.textContent=t.title),it(l,t.foldHelp)}}function it(e,t){t?e.setAttribute("data-nc-help",t):e.removeAttribute("data-nc-help")}function Jn(e){return e.replace(/["\\]/g,"\\$&")}function Wy(e,t){for(let n of e.querySelectorAll("canvas")){if(!(n instanceof HTMLCanvasElement))continue;let a=t.find(o=>o.type==="canvas"&&o.id===n.dataset.ncId);a?.type==="canvas"&&Vr(n,a)}for(let n of e.querySelectorAll(".nc-eq"))n instanceof HTMLElement&&ra(n);for(let n of e.querySelectorAll('.nc-ui-fx[data-nc-max="over"]'))n instanceof HTMLElement&&sl(n);X0(e)}var Uy=on["toast-duration"];function Vy({message:e,actionLabel:t}){return t?`${e}, ${t}`:String(e)}function Gy(e,t,n,a){let o=l=>({top:l,bottom:l+n}),i=l=>e.some(c=>c&&c.bottom>l.top&&c.top<l.bottom),r=o(t-a-n);return i(r)?i(o(a))?"bottom":"top":"bottom"}function Ky(e,t,n,a,o,i){let r=e.bottom+o,l=Math.max(i,Math.min(e.left,a-i-n.width));for(let c=!0,d=0;c&&d<8;d++){c=!1;for(let u of t)u&&u.bottom>r&&u.top<r+n.height&&u.right>l&&u.left<l+n.width&&(r=u.bottom+o,c=!0)}return{top:r,left:l}}var td="data-nc-ui-toast-live";function Yy(e,t){let n=t.querySelector(`[${td}]`);return n||(n=e.createElement("div"),n.setAttribute(td,""),n.setAttribute("aria-live","polite"),n.setAttribute("aria-atomic","true"),n.setAttribute("role","status"),n.className="nc-ui-toast-live",t.appendChild(n)),n}function Hp({message:e,actionLabel:t,onAction:n,duration:a=Uy,onClose:o,avoid:i=[],anchor:r,host:l,document:c=globalThis.document}={}){l=l??c.body;let d=c.defaultView??globalThis,u=c.createElement("div");u.className="nc-ui-toast",u.setAttribute("data-state","enter");let p=c.createElement("span");p.className="nc-ui-toast-message",p.textContent=e,u.appendChild(p);let f=null;t&&(f=c.createElement("button"),f.type="button",f.className="nc-ui-toast-action",f.textContent=t,u.appendChild(f)),l.appendChild(u);let m="open",g=O=>O&&typeof O.getBoundingClientRect=="function"?O.getBoundingClientRect():null,b=g(u),h=b?.height||44,y=d.getComputedStyle?.(u),v=Number.parseFloat(y?.getPropertyValue(wn("toast-offset")))||16,k=Number.parseFloat(y?.getPropertyValue(wn("toast-anchor-gap")))||8,A=g(r),L=d.innerHeight??0,x=i.map(g).filter(Boolean),w=A&&A.bottom>0&&A.top<L?Ky(A,x,{width:b?.width||0,height:h},d.innerWidth??0,k,v):null;w&&w.top+h<=L?(u.setAttribute("data-placement","anchor"),u.style.top=`${w.top+(d.scrollY??0)}px`,u.style.left=`${w.left+(d.scrollX??0)}px`):u.setAttribute("data-placement",Gy(x,L,h,v));let M=d.requestAnimationFrame?.bind(d)??(O=>setTimeout(O,16));M(()=>M(()=>{m==="open"&&u.setAttribute("data-state","open")})),Yy(c,l).textContent=Vy({message:e,actionLabel:t});let S,F,R=new Promise(O=>{F=O}),X=O=>{clearTimeout(S),S=setTimeout(()=>te("timeout"),O)},B=a,P=Date.now(),j=()=>{m==="open"&&(clearTimeout(S),B=Math.max(0,B-(Date.now()-P)))},Z=()=>{m==="open"&&(P=Date.now(),X(B))};u.addEventListener("pointerenter",j),u.addEventListener("pointerleave",Z),u.addEventListener("focusin",j),u.addEventListener("focusout",Z),f?.addEventListener("click",()=>{if(m==="open")try{n?.()}finally{te("action")}}),Number.isFinite(a)&&X(a);function te(O="close"){if(m!=="open")return;m="closing",clearTimeout(S),u.setAttribute("data-state","closing"),o?.(O);let H=d.getComputedStyle?.(u),se=H?Math.max(0,...String(H.transitionDuration||"").split(",").map(oe=>Number.parseFloat(oe)*(oe.trim().endsWith("ms")?1:1e3)||0)):0,J=()=>{m!=="gone"&&(m="gone",u.remove(),F(O))};u.addEventListener("transitionend",J),setTimeout(J,se+50)}return{el:u,close:te,closed:R}}var Qo="data-nc-help";function Xy(e,t,n,a=0,o=6,i=8){let r=e.top-o-t.height,l=r>=a+i?"above":"below",c=l==="above"?r:e.bottom+o,d=Math.max(i,Math.min(e.left,n-i-t.width));return{top:Math.round(c),left:Math.round(d),side:l}}var cs=new WeakMap;function Qy(e){let t=parseFloat(e.defaultView?.getComputedStyle(e.documentElement).getPropertyValue("--nc-host-top")??"");return Number.isFinite(t)?t:0}function Zy({document:e=globalThis.document,delay:t=1e3}={}){if(!e)return{uninstall(){},hide(){}};let n=cs.get(e);if(n)return n;let a=e.defaultView,o=null,i=null,r,l=!1,c,d=null,u=!1,p=0,f=()=>{clearTimeout(r),u&&!l&&(p=Date.now()+1500),u=!1,o&&(o.hidden=!0,delete o.dataset.pinned)},m=()=>{f(),clearTimeout(c),i=null,d=null,l=!1},g=(w,M)=>{clearTimeout(r),d=M;let S=Date.now()<p?Math.min(t,300):t;r=setTimeout(()=>{i===w&&w.isConnected&&!l&&y(w)&&(u=!0)},S)},b=w=>({x:Number(w.clientX)||0,y:Number(w.clientY)||0}),h=(w,M,S)=>!w||Math.hypot(w.x-M.x,w.y-M.y)>S,y=(w,M)=>{let S=M??w.getAttribute(Qo);if(!S)return!1;o||(o=e.createElement("div"),o.className="nc-ui-help",o.setAttribute("role","tooltip"),o.dataset.testid="nc-help",o.style.position="fixed",o.style.pointerEvents="none",o.style.zIndex="6",e.body.appendChild(o)),o.textContent=S,o.hidden=!1,o.style.visibility="hidden",o.style.top="0px",o.style.left="0px";let F=w.getBoundingClientRect(),R=Xy(F,{width:o.offsetWidth,height:o.offsetHeight},a.innerWidth,Qy(e));return o.style.top=`${R.top}px`,o.style.left=`${R.left}px`,o.dataset.side=R.side,o.style.visibility="",!0},v=w=>{if(l||w.pointerType==="touch")return;let M=w.target&&w.target.closest?w.target.closest(`[${Qo}]`):null;M!==i&&(m(),!(!M||w.buttons)&&(i=M,g(M,b(w))))},k=w=>{if(l||w.pointerType==="touch"||!i)return;if(w.buttons){f(),d=null;return}let M=b(w);u?h(d,M,8)&&(f(),g(i,M)):h(d,M,4)&&g(i,M)},A=w=>{!l&&!w.relatedTarget&&m()},L=w=>{(l||w.key==="Escape")&&m()};e.addEventListener("pointerover",v),e.addEventListener("pointermove",k,{passive:!0}),e.addEventListener("pointerout",A),e.addEventListener("pointerdown",m,!0),e.addEventListener("keydown",L),a.addEventListener("scroll",m,!0),a.addEventListener("blur",m);let x={hide:m,pin(w,M,{ms:S=0}={}){return m(),!w||!w.isConnected||!y(w,M)?!1:(l=!0,o.dataset.pinned="",S>0&&(c=setTimeout(m,S)),!0)},uninstall(){m(),e.removeEventListener("pointerover",v),e.removeEventListener("pointermove",k),e.removeEventListener("pointerout",A),e.removeEventListener("pointerdown",m,!0),e.removeEventListener("keydown",L),a.removeEventListener("scroll",m,!0),a.removeEventListener("blur",m),o?.remove(),o=null,cs.delete(e)}};return cs.set(e,x),x}var Jy="(max-width: 768px)",ev='<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M2 3.25h12v1.5H2zM2 7.25h12v1.5H2zM2 11.25h12v1.5H2z"/></svg>',tv='button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',nv=0;function av({panel:e,button:t,label:n="Menu",media:a=Jy}){let o=e.ownerDocument,i=o.defaultView??globalThis;e.classList.add("nc-page-menu"),e.id||(e.id=`nc-page-menu-${++nv}`);let r=t??o.createElement("button");t||(r.type="button",r.innerHTML=ev),r.classList.add("nc-page-menu-btn"),r.setAttribute("aria-label",n),r.setAttribute("aria-expanded","false"),r.setAttribute("aria-controls",e.id);let l=()=>e.hasAttribute("data-nc-open");function c(){l()||(e.setAttribute("data-nc-open",""),r.setAttribute("aria-expanded","true"),o.addEventListener("keydown",u,!0),o.addEventListener("pointerdown",p,!0),[...e.querySelectorAll(tv)].find(h=>!h.hidden&&h.getClientRects?.().length!==0)?.focus?.({preventScroll:!0}))}function d({focus:h}={}){if(!l())return;let y=e.contains(o.activeElement);e.removeAttribute("data-nc-open"),r.setAttribute("aria-expanded","false"),o.removeEventListener("keydown",u,!0),o.removeEventListener("pointerdown",p,!0),(h??y)&&r.focus?.({preventScroll:!0})}function u(h){h.key==="Escape"&&(h.preventDefault(),h.stopPropagation(),d({focus:!0}))}function p(h){let y=h.target;y instanceof i.Node&&(e.contains(y)||r.contains(y))||d({focus:!1})}let f=()=>l()?d({focus:!0}):c(),m=h=>{let y=h.target,v=y instanceof i.Element?y.closest("button"):null;!v||!e.contains(v)||v.closest("[data-nc-menu-stay]")||d({focus:!0})};r.addEventListener("click",f),e.addEventListener("click",m);let g=i.matchMedia?.(a),b=()=>{g?.matches||d({focus:!1})};return g?.addEventListener?.("change",b),{button:r,panel:e,open:c,close:d,isOpen:l,destroy(){d({focus:!1}),r.removeEventListener("click",f),e.removeEventListener("click",m),g?.removeEventListener?.("change",b)}}}var rl="netcomposer.rhythm.hidden.v1",Ot=new WeakMap;function ds(){try{return globalThis.localStorage??null}catch{return null}}function jp(e,t=rl){try{let n=JSON.parse(e?.getItem(t)??"[]");return new Set(Array.isArray(n)?n.filter(a=>typeof a=="string"):[])}catch{return new Set}}function nd(e,t,n,a=rl){let o=jp(e,a);n?o.add(t):o.delete(t);try{e?.setItem(a,JSON.stringify([...o]))}catch{}}function ll(e){let t=[...e.controls??[],...(e.sections??[]).flatMap(o=>o.controls)],n=[],a=o=>{if(n.push(o),o.type==="group")for(let i of o.controls)a(i);o.type==="fx"&&n.push(...o.controls,...o.more??[]),o.type==="strip"&&(n.push(...(o.sends??[]).map(i=>({...i,type:"knob",compact:!0}))),o.pan&&n.push(al(o)),o.trim&&n.push(ol(o)))};for(let o of t)a(o);return n}function Wp(e,t){if(!(!e||!t))return ll(e).find(n=>n.id===t)}function ov(e){return`${`${e.layout??""}:${(e.sections??[]).map(t=>`${t.id}${t.panel?":panel":""}${t.area?`@${t.area}`:""}`).join(",")}`}#${ll(e).map(t=>t.type==="stepGrid"?`stepGrid:${t.id}:${t.rows.map(n=>`${n.id}/${n.steps.length}`).join(",")}${t.onMute?":m":""}${t.onSolo?":s":""}`:t.type==="moves"?`moves:${t.id}:${t.groups.map(n=>`${n.id}=${n.moves.map(a=>a.id).join("+")}`).join(",")}`:t.type==="padGrid"?`padGrid:${t.id}:${t.pads.length}:${t.columns??2}`:t.type==="slotRow"?`slotRow:${t.id}:${t.slots.length}${t.onSparkle?":spark":""}`:t.type==="button"?`button:${t.id}${t.onSparkle?":spark":""}`:t.type==="select"?`select:${t.id}:${t.options.map(n=>`${n.group?`${n.group}/`:""}${n.value}${n.disabled?"!":""}`).join(",")}`:t.type==="strip"?`strip:${t.id}:${t.channels??1}:${t.master?"master":""}:${t.onMute?"m":""}${t.onSolo?"s":""}${t.onRemove?"x":""}${t.onHacks?"h":""}${t.onFold?"f":""}${t.pan?`p=${t.pan.id}`:""}${t.trim?`t=${t.trim.id}`:""}:${(t.sends??[]).map(n=>n.id).join(",")}:${(t.ticks??[]).map(n=>`${n.label}@${n.value}`).join(",")}`:t.type==="group"?`group:${t.id}:${t.controls.map(n=>n.id).join(",")}`:t.type==="fx"?`fx:${t.id}:${t.depth}:${t.on===void 0?"":"sw"}${t.onFold?":fold":""}${t.onRemove?":x":""}:${t.controls.map(n=>n.id).join(",")}/${(t.more??[]).map(n=>n.id).join(",")}`:`${t.type}:${t.id}`).join("|")}`}function iv(e,t){if(!t.title)return;if(!t.panel){let i=document.createElement("h3");i.className="nc-ui-fx-name",i.textContent=t.title,e.append(i);return}let n=document.createElement("div");n.className="nc-panel-hd";let a=document.createElement("h3");a.className="nc-panel-title",a.textContent=t.title;let o=document.createElement("span");o.className="nc-panel-subject",o.dataset.ncPanelSubject="",n.append(a,o),e.append(n),Up(e,t)}function Up(e,t){if(!t.panel)return;let n=[...e.children].find(i=>i.classList.contains("nc-panel-hd")),a=n?.querySelector(".nc-panel-title"),o=n?.querySelector(".nc-panel-subject");a&&(a.textContent=t.title??""),o&&(o.textContent=t.subject??""),t.lane?e.dataset.ncLane=String(t.lane):delete e.dataset.ncLane}function sv(e){let t=e.closest?.(".nc-module");if(!(t instanceof HTMLElement))return;let n=Ot.get(t),a=e.getAttribute?.("data-nc-id")??e.closest?.("[data-nc-id]")?.getAttribute("data-nc-id");return Wp(n,a)}function rv(e,t,n){let a=t.sections??[{id:"main",controls:t.controls??[]}],o=ov(t);if(e.dataset.ncSignature===o){for(let i of a){let r=e.querySelector(`[data-nc-section="${od(i.id)}"]`);r&&Up(r,i);for(let l of i.controls){let c=e.querySelector(`[data-nc-id="${od(l.id)}"]`);c instanceof Element&&vt(c,l)}r instanceof HTMLElement&&or(r,i,n)}return}e.dataset.ncSignature=o,e.replaceChildren(),t.layout==="console"?e.dataset.ncLayout="console":delete e.dataset.ncLayout;for(let i of a){let r=document.createElement("div");r.className="nc-section",r.dataset.ncSection=i.id,i.inset&&(r.dataset.ncInset="true"),i.area&&(r.dataset.ncArea=i.area),i.label&&(r.setAttribute("role","group"),r.setAttribute("aria-label",i.label)),i.panel&&(r.dataset.ncPanel="true",r.setAttribute("role","region"),i.title&&r.setAttribute("aria-label",i.title)),iv(r,i);let l=i.panel?document.createElement("div"):r;i.panel&&(l.className="nc-panel-body",r.append(l));for(let c of i.controls)l.append($n(c,sv));e.append(r),or(r,i,n)}}function Vp(e,t,n){let a=t>0?Math.max(1,Math.ceil(e/t)):1,o=Number.isFinite(n)?Math.trunc(n):0;return{pages:a,page:Math.min(a-1,Math.max(0,o))}}var lv="(max-width: 768px)",Gp=new WeakMap;function ad(e){let t=document.createElement("button");t.type="button",t.className="nc-fx-page-btn",t.dataset.ncFxPage=e;let n=e==="prev"?"Previous effects page":"Next effects page";t.setAttribute("aria-label",n),t.title=e==="prev"?"Previous page":"Next page";let a=document.createElement("span");return a.className="nc-fx-page-icon",a.setAttribute("aria-hidden","true"),t.append(a),t}function cv(e,t){let n=[...e.children].find(d=>d.classList.contains("nc-fx-pager"));if(n)return n;let a=document.createElement("div");a.className="nc-fx-pager",a.dataset.ncFxPager="",a.setAttribute("role","group"),a.setAttribute("aria-label","Effects pages");let o=ad("prev"),i=ad("next"),r=document.createElement("span");r.className="nc-fx-page-count",r.dataset.ncFxPageCount="",r.setAttribute("aria-hidden","true");let l=document.createElement("span");l.className="nc-ui-toast-live",l.dataset.ncFxPageLive="",l.setAttribute("aria-live","polite"),a.append(o,r,i,l);let c=(d,u)=>{let p=Gp.get(e);if(!p||u.getAttribute("aria-disabled")==="true")return;let f=e.querySelectorAll(":scope > .nc-ui-fx").length,{page:m}=Vp(f,p.pageSize,(t.pages.get(p.id)??0)+d);t.pages.set(p.id,m),p.onPage?.(m),or(e,{...p,page:m},t),u.getAttribute("aria-disabled")==="true"&&e.ownerDocument.activeElement===u&&(u===o?i:o).focus(),t.redraw()};return o.addEventListener("click",()=>c(-1,o)),i.addEventListener("click",()=>c(1,i)),e.prepend(a),a}function or(e,t,n){Gp.set(e,t);let a=[...e.querySelectorAll(":scope > .nc-ui-fx")],o=t.pageSize??0,{pages:i,page:r}=Vp(a.length,o,t.page??n.pages.get(t.id)??0);if(o>0&&n.pages.set(t.id,r),i<=1){for(let h of[...e.children])h.classList.contains("nc-fx-pager")&&h.remove();delete e.dataset.ncPaged;for(let h of a)delete h.dataset.ncOffPage;return}e.dataset.ncPaged="";let l=e.ownerDocument.defaultView?.matchMedia?.(lv).matches===!0,c=e.closest(".nc-module");a.forEach((h,y)=>{let v=Math.floor(y/o)!==r;if(v?h.dataset.ncOffPage="":delete h.dataset.ncOffPage,v&&!l){let k=c instanceof HTMLElement?Ot.get(c):void 0;Iy(h,Wp(k,h.dataset.ncId))}});let d=cv(e,n),u=d.querySelector('[data-nc-fx-page="prev"]'),p=d.querySelector('[data-nc-fx-page="next"]');u.setAttribute("aria-disabled",r===0?"true":"false"),p.setAttribute("aria-disabled",r===i-1?"true":"false");let f=d.querySelector("[data-nc-fx-page-count]"),m=`${r+1} / ${i}`;f.textContent!==m&&(f.textContent=m);let g=d.querySelector("[data-nc-fx-page-live]"),b=`Effects page ${r+1} of ${i}`;g.textContent!==b&&(g.textContent=b)}function od(e){return e.replace(/["\\]/g,"\\$&")}function dv(e,t=rl){Iu();let n=document.createElement("section");n.className="nc nc-module",n.dataset.ncModule=e.id,n.dataset.ncOpen="true",n.dataset.ncPlace="adjacent",n.dataset.ncShade="1",e.lead&&(n.dataset.ncLead=""),e.compact&&(n.dataset.ncCompact="");let a=jp(ds(),t).has(e.id),o=document.createElement("header");o.className="nc-module-hd",o.dataset.ncRow="";let i=document.createElement("h2");i.className="nc-title",i.id=`${e.id}-title`;let r=document.createElement("span");r.className="nc-module-end";let l=document.createElement("button");l.type="button",l.className="nc-hide",l.dataset.ncHide="";let c=document.createElement("span");c.className="nc-index",c.dataset.ncIndex="";let d=jr({labelledBy:i.id,onChange:v=>(Ot.get(n)??e).onToggle?.(v)});d.el.dataset.ncModuleSwitch="",r.append(d.el,l,c);let u=document.createElement("span");u.className="nc-snap-msg",u.dataset.ncStatus="",o.append(i,u,r);let p=document.createElement("div");p.className="nc-module-body",p.id=`${e.id}-body`;let f=document.createElement("button");f.type="button",f.className="nc-slim";let m=document.createElement("span");m.className="nc-slim-lines",f.append(m);let g=document.createElement("i");g.className="nc-token-probe",g.dataset.ncProbe="",n.append(g,o,p,f),n.setAttribute("aria-labelledby",i.id);let b=v=>{let k=Ot.get(n)??e;n.dataset.ncOpen=v?"false":"true",p.hidden=v,f.hidden=!v,l.textContent=v?"+":"−",l.setAttribute("aria-expanded",v?"false":"true"),l.setAttribute("aria-controls",p.id),l.setAttribute("aria-label",`${v?"Show":"Hide"} ${k.title}`),l.title=v?"Show":"Hide",v?n.dataset.ncSlim="":delete n.dataset.ncSlim};l.addEventListener("click",()=>{let v=n.dataset.ncOpen==="true";nd(ds(),(Ot.get(n)??e).id,v,t),b(v),ir(n.parentElement)}),f.addEventListener("click",()=>{nd(ds(),(Ot.get(n)??e).id,!1,t),b(!1),ir(n.parentElement)});let h={pages:new Map,redraw:()=>y.redraw()},y={el:n,update(v){Ot.set(n,v),v.compact?n.dataset.ncCompact="":delete n.dataset.ncCompact,i.textContent=v.title,u.textContent=v.status??"",v.status!==void 0?u.setAttribute("aria-live","polite"):u.removeAttribute("aria-live"),m.textContent=v.summary??v.title,d.el.hidden=v.on===void 0,d.set(v.on===!0),v.on===!1?p.dataset.ncDim="true":delete p.dataset.ncDim,f.setAttribute("aria-label",`Show ${v.title}`),rv(p,v,h),b(p.hidden),y.redraw()},redraw(){let v=Ot.get(n);v&&Wy(n,ll(v))}};return Ot.set(n,e),b(a),y.update(e),typeof ResizeObserver<"u"&&new ResizeObserver(()=>y.redraw()).observe(n),Du(()=>y.redraw(),n.ownerDocument),y}function uv(e,t,n="adjacent"){Iu(e.ownerDocument),e.classList.add("nc-stack"),e.dataset.ncLayout=n==="stack"?"stack":"adjacent",e.replaceChildren();let a=n==="stack"?"stack":"adjacent";t.forEach((o,i)=>{let r=i%4+1;o.el.dataset.ncShade=String(r),o.el.dataset.ncPlace=a;let l=o.el.querySelector("[data-nc-index]");l&&(l.textContent=String(r).padStart(2,"0")),e.append(o.el),o.redraw()}),ir(e)}function ir(e){if(!(e instanceof HTMLElement))return;if(e.dataset.ncLayout!=="adjacent"){e.style.removeProperty("--astrid-cols"),delete e.dataset.ncStackLast;return}let t=[...e.children].filter(i=>i instanceof HTMLElement&&i.classList.contains("nc-module")),n=t.some(i=>i.hasAttribute("data-nc-lead")),a=t.map(i=>i.hasAttribute("data-nc-slim")?s("module-slim-column"):n?i.hasAttribute("data-nc-lead")?"minmax(0, var(--astrid-lead-fr, 30fr))":"minmax(0, var(--astrid-rest-fr, 23.333fr))":"minmax(0, 1fr)");e.style.setProperty("--astrid-cols",a.join(" "));let o=t.filter(i=>!i.hasAttribute("data-nc-slim"));n&&t.length===4&&o.length===4?e.dataset.ncStackLast="true":delete e.dataset.ncStackLast}const Fa=-48,id=24,pv=-1,sr=32,hv=250,fv=1200,mv=.2,Kp=1.5,gv=[-48,-24,-12,0],rr="−",sd=e=>e>0?20*Math.log10(e):-1/0;function Pa(e){return e>Fa?e>=0?1:(e-Fa)/-Fa:0}function Yp(e){return e>0?e>=id?1:e/id:0}function lr(e,t=!1){if(t)return`${e>.05?rr:""}${Math.abs(e).toFixed(1)} dB`;if(!(e>Fa))return"—";const n=Math.round(e*10)/10;return`${n<0?rr:n>0?"+":""}${Math.abs(n).toFixed(1)}`}function ht(e,t,n){const a=e.createElement("span");return a.className=t,n!==void 0&&(a.textContent=n),a}function bv(e=globalThis.document){vv(e);const t=e.createElement("div");t.className="nc-comp-gauge",t.setAttribute("aria-hidden","true");for(const[a,o]of[["in","In"],["gr","GR"],["out","Out"]]){t.append(ht(e,"nc-comp-gauge-label",o));const i=ht(e,"nc-comp-gauge-bar");i.dataset.ncGauge=a,i.append(ht(e,"nc-comp-gauge-fill"),ht(e,"nc-comp-gauge-peak")),a!=="gr"&&i.append(ht(e,"nc-comp-gauge-hot")),a==="in"&&i.append(ht(e,"nc-comp-gauge-th")),t.append(i,ht(e,"nc-comp-gauge-val",a==="gr"?lr(0,!0):lr(-1/0)))}const n=ht(e,"nc-comp-gauge-ticks");for(const a of gv){const o=ht(e,"",a===0?"0":`${rr}${-a}`);o.style.left=`${Pa(a)*100}%`,n.append(o)}return t.append(ht(e,""),n,ht(e,"")),t}const yv=`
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
`;function vv(e){if(!e?.head||e.head.querySelector("style[data-nc-comp-gauge]"))return;const t=e.createElement("style");t.dataset.ncCompGauge="",t.textContent=yv,e.head.append(t)}const Zo=new WeakMap,rd=new WeakMap;function ld(e,t,n){const a=e.ownerDocument?.defaultView;if(typeof a?.getComputedStyle!="function")return n;const o=String(a.getComputedStyle(e).getPropertyValue(`--nc-ui-${t}`)??"").trim(),i=Number.parseFloat(o);return Number.isFinite(i)?o.endsWith("ms")?i/1e3:i:n}const Jo=e=>e.doc.defaultView?.performance?.now()??Date.now();function wv(e){let t=rd.get(e);if(t)return t;const n=e.defaultView;t={doc:e,recs:new Set,io:null,raf:0,timer:0,last:0,loud:0,idle:!1};const a=n?.IntersectionObserver;return a&&(t.io=new a(o=>{for(const i of o){const r=Zo.get(i.target);r&&(r.seen=i.isIntersecting,ei(r))}ti(t)})),e.addEventListener("visibilitychange",()=>{for(const o of t.recs)ei(o);ti(t)}),rd.set(e,t),t}function ei(e){const t=e.loop.io?e.seen&&e.el.isConnected:e.el.isConnected,n=!e.dead&&!!e.source&&t&&e.loop.doc.visibilityState!=="hidden";if(n&&!e.open){const a=typeof e.source.open=="function"?e.source.open():!0;e.open=a!==!1,e.open&&(e.loop.loud=Jo(e.loop))}else!n&&e.open&&(e.open=!1,e.source?.close?.(),dr(e))}function ti(e){let t=!1;for(const n of e.recs)n.open&&(t=!0);if(!t)return Xp(e);e.idle&&e.timer&&(e.doc.defaultView?.clearTimeout(e.timer),e.timer=0,e.idle=!1,e.loud=Jo(e)),!e.raf&&!e.timer&&cr(e,!1)}function cr(e,t){const n=e.doc.defaultView;n&&(t?e.timer=n.setTimeout(()=>(e.timer=0,us(e,Jo(e))),hv):typeof n.requestAnimationFrame=="function"?e.raf=n.requestAnimationFrame(a=>(e.raf=0,us(e,a))):e.timer=n.setTimeout(()=>(e.timer=0,us(e,Jo(e))),sr))}function Xp(e){const t=e.doc.defaultView;e.raf&&t?.cancelAnimationFrame?.(e.raf),e.timer&&t?.clearTimeout(e.timer),e.raf=0,e.timer=0,e.idle=!1,e.last=0}function us(e,t){if(e.last&&!e.idle&&t-e.last<sr-4)return cr(e,!1);const n=e.last?Math.min(.25,(t-e.last)/1e3):sr/1e3;e.last=t;let a=!1,o=!1;for(const i of e.recs){if(!i.el.isConnected){i.placed&&Qp(i);continue}i.placed=!0,i.open&&(a=!0,kv(i,n,t)&&(e.loud=t),i.disp.some(r=>r>0)&&(o=!0))}if(!a)return Xp(e);e.idle=t-e.loud>fv&&!o,cr(e,e.idle)}function kv(e,t,n){e.fall<0&&(e.fall=ld(e.el,"motion-meter-fall",mv),e.hold=ld(e.el,"motion-meter-hold",Kp));let a=null;try{a=e.source.read()}catch{a=null}const o=e.on();!o&&e.wasOn&&(e.disp[1]=e.disp[2]=0,e.peakDb[1]=0,e.peakDb[2]=-1/0),e.wasOn=o;const i=sd(Number(a?.in)||0),r=o?sd(Number(a?.out)||0):-1/0,l=o?Math.max(0,Number(a?.gr)||0):0,c=[Pa(i),Yp(l),Pa(r)],d=[i,l,r],u=e.fall>0?Math.exp(-t/e.fall):0;for(let p=0;p<3;p++){const f=c[p];e.disp[p]=f>=e.disp[p]?f:f+(e.disp[p]-f)*u,e.disp[p]<.001&&(e.disp[p]=0);const m=d[p]>=e.peakDb[p];(m||n-e.peakAt[p]>e.hold*1e3)&&(m?(e.peakDb[p]=d[p],e.peakAt[p]=n):e.peakDb[p]=Math.max(p===1?l:d[p],e.peakDb[p]-t*20))}return cl(e,o),i>Fa||l>0}function cl(e,t){const n=e.el.querySelectorAll(":scope > .nc-comp-gauge-bar"),a=e.el.querySelectorAll(":scope > .nc-comp-gauge-val"),o=t?"false":"true";e.el.dataset.ncOff!==o&&(e.el.dataset.ncOff=o);for(let c=0;c<3;c++){const d=n[c];if(!d)continue;const u=c===1,p=Math.round(e.disp[c]*1e3)/1e3,f=u?Yp(e.peakDb[c]):Pa(e.peakDb[c]),m=!u&&e.peakDb[c]>=pv?"true":"false",g=`${p}|${Math.round(f*1e3)}|${m}`;if(e.shown[c]!==g){e.shown[c]=g;const h=d.children[0],y=d.children[1];h.style.transform=`scaleX(${p})`,y.style.left=u?`${(1-f)*100}%`:`${f*100}%`,y.hidden=f<=0,d.dataset.hot=m}const b=lr(e.peakDb[c],u);a[c]&&a[c].textContent!==b&&(a[c].textContent=b)}const i=e.el.querySelector(".nc-comp-gauge-th"),r=e.threshold(),l=typeof r=="number"&&Number.isFinite(r)?`${Pa(r)*100}%`:"";i&&i.style.left!==l&&(i.style.left=l,i.hidden=!l)}function dr(e){e.disp=[0,0,0],e.peakDb=[-1/0,0,-1/0],e.peakAt=[0,0,0],e.shown=["","",""],cl(e,e.on())}function Qp(e){e.open&&(e.open=!1,e.source?.close?.()),e.dead=!0,e.loop.recs.delete(e),e.loop.io?.unobserve(e.el),Zo.get(e.el)===e&&Zo.delete(e.el)}function xv(e,t){const n=e.ownerDocument??globalThis.document,a=wv(n),o={el:e,loop:a,open:!1,dead:!1,seen:!1,placed:!1,source:t?.source??null,threshold:t?.threshold??(()=>null),on:t?.on??(()=>!0),wasOn:!0,disp:[0,0,0],peakDb:[-1/0,0,-1/0],peakAt:[0,0,0],shown:["","",""],fall:-1,hold:Kp};if(Zo.set(e,o),a.recs.add(o),a.io?.observe(e),dr(o),!a.io){const i=n.defaultView,r=()=>{ei(o),ti(a)};typeof i?.requestAnimationFrame=="function"?i.requestAnimationFrame(r):setTimeout(r,0)}return{set(i){if(o.dead)return;o.threshold=i?.threshold??o.threshold,o.on=i?.on??o.on;const r=i?.source??null;r!==o.source&&(o.open&&(o.open=!1,o.source?.close?.()),o.source=r,dr(o)),cl(o,o.on()),ei(o),ti(a)},destroy(){Qp(o)}}}const cd=new WeakMap;function $v(e,t){if(!e)return null;let n=cd.get(e);if(!n||!n.el.isConnected||n.el.parentElement!==e){n?.binding.destroy();const a=bv(e.ownerDocument);t?.help&&(a.dataset.ncHelp=t.help);const o=t?.after??e.querySelector(":scope > .nc-ui-fx-hd");o&&o.parentElement===e?o.after(a):e.prepend(a),n={el:a,binding:xv(a,t)},cd.set(e,n)}else n.binding.set(t);return t?.color&&n.el.style.setProperty("--nc-gauge-gr",t.color),n.el}function Mv(e,t,n,a){const o=Math.min(n,e.length);for(let i=Math.max(0,t);i<o;i++)if(Math.abs(e[i]??0)>=a)return i;return-1}function Av(e,t,n,a=.35){let o=0;for(let l=0;l<e.length;l++)o=Math.max(o,Math.abs(e[l]??0));if(o<.01)return null;const i=[];for(const l of t){const c=Mv(e,l,l+n,o*a);c>=0&&i.push(c-l)}if(i.length*2<t.length||i.length===0)return null;i.sort((l,c)=>l-c);const r=Math.floor(i.length/2);return i.length%2?i[r]??0:((i[r-1]??0)+(i[r]??0))/2}const Sv="/lucy/assets/capture-processor-CPwVoccb.js",ne=4,So=[1,2,4,8],ni=64;function ai(e){return Math.ceil(e/ne-1e-6)*ne+0}function Ev(e,t,n=0){let a=ai(e);return a-e<n&&(a+=ne),{startBeat:a,endBeat:a+t*ne}}function Tv(e,t,n,a){const o=Math.round((e+n)*a);return{startFrame:o,endFrame:o+Math.round((t-e)*a)}}function ea(e,t){return Math.round(e*t)/t}function Ae(e){return 60/e}function Lv(e,t,n){const a=i=>Math.round(i*4*Ae(n)*t),o=So.find(i=>a(i)>=e)??So[So.length-1];return{bars:o,frames:a(o),trimmed:e>a(o)}}function Cv(e,t,n=0){const a=e.currentTime;let o=null;try{o=typeof e.getOutputTimestamp=="function"?e.getOutputTimestamp():null}catch{o=null}if(o&&typeof o.contextTime=="number"&&typeof o.performanceTime=="number"){if(!(o.contextTime>0)||!(o.performanceTime>0))return Number.NEGATIVE_INFINITY;const r=o.contextTime+Math.max(0,t-(n+o.performanceTime))/1e3;if(Number.isFinite(r))return Math.min(a,r)}const i=(e.baseLatency??0)+(e.outputLatency??0);return a-(Number.isFinite(i)&&i>0?i:0)}const Nv=[0,4,8],Fv=["sound","visual","both"],Zp=4,Jp="both";function zv(e){return Nv.includes(e)?e:Zp}function Dv(e){return Fv.includes(e)?e:Jp}const Rv=e=>e!=="visual",dl=e=>e!=="sound",Bv=1;function eh(e,t,n,a=0,o=Bv){if(t){const r=Math.max(0,Math.floor(e/ne)*ne);if(e-r<=o){const l=r+Math.ceil(n/ne)*ne;return{countBeat:l-n,startBeat:l}}}const i=Math.max(0,ai(e+a+n));return{countBeat:i-n,startBeat:i}}function qv(e,t,n){if(e>=n)return null;const a=n-t,o=Math.max(0,Math.floor(e-t+1e-6));return Math.max(1,a-o)}const Eo=.03,Pv=.25;function Ov(e,t,n,a=Number.NEGATIVE_INFINITY,o=n(t),i=0){const r=[],l=t-e;for(let c=0;c<l;c++){const d=e+c,u=n(d);if(u<a-i)continue;const p=Math.max(u,a);p+Eo>o||r.push({time:p,accent:d%ne===0,n:l-c})}return r}function Iv(e,t){return t===null?e:`${t} · ${e}`}const kn=["eq","compressor"],_v={eq:{},compressor:{threshold_db:-18,ratio:40,makeup_db:3}};function Ei(e){if(e!==void 0){const n=La(e,kn.length);if(n.chain.length===kn.length&&n.chain.every((a,o)=>a.type===kn[o]))return n}return{v:2,chain:kn.flatMap(n=>{const a=_r(n);return a?[{...a,bypass:!0,dials:{...a.dials,..._v[n]}}]:[]})}}const St={"page:title":"LUCY records a few bars from your mic, or the Studio's Master, and loops them in time with the clock. The number is this copy's, when the Studio holds more than one.",master:"LUCY's output level: the loop and the monitored mic together. Lower is quieter; 0% is silent.","action:save":"Downloads the selected take's region (between its markers) as a WAV file you can open in any audio app.","action:load":"Brings in audio files as takes, up to 8 at once, or drop them here. Each is kept whole up to 64 bars and loops whole bars, at a tempo in its name (Groove_96) if it has one.","action:load file":"Brings in WAV, AIFF, FLAC, MP3, M4A, AAC, OGG or WebM files as takes, up to 8 at once, each kept whole up to 64 bars. Or drop them anywhere on the page.","action:panic":"Stops it all at once: cancels a take, stops the loop, turns Monitor off and clears effect tails. Play brings the loop back.","module:transport":"Play the loop, record a take and choose how many bars it lasts.","module:input":"What Record records: an input (your mic, an audio interface or a virtual cable, with its level, monitor and timing correction), a tab's or the computer's sound, or in the Studio its Master.","module:takes":"Everything you have recorded or loaded, kept in this browser, newest first. The outlined take is the one that loops.","module:hacks":"Effects on everything LUCY plays, the takes and the monitored mic: EQ, then Compressor. Both start off.",play:"Starts or stops the selected take's region looping in time. In the Studio, Stop sits LUCY out while the others play on, and Play brings it back on the next bar.",arm:"Records the chosen bars from the next bar line: the mic at once, the Master once the music plays. While Lupa jams: Record voice pass, its next loop as a pass.",mic:"The mic threshold: how loud the mic must get for a voice pass to be kept.","mic-threshold":"How loud the mic must get for a voice pass to be kept (default −45 dB): the mark on the meter. A loop quieter than this the whole way leaves nothing.","mic-meter":"What the mic hears now: past the mark it turns purple, loud enough for a voice pass. Drag the mark to change the threshold.","mic-mark":"The mic threshold. Drag it left if your voice doesn't reach it.",bars:"How many bars Record captures: 1, 2, 4 or 8. The new take loops at that length.","record-from":"Input: your mic, interface or a virtual cable (BlackHole); Computer audio: a tab's or the computer's sound; Master: the whole Studio mix, inside the page.","capture-label":"What Computer audio records: a browser tab's sound, or the whole computer's (another app or DAW).","input-device":"Which input LUCY records from, chosen here (your Mac's own setting is left alone; each LUCY remembers its own). Unplugged, it falls back to the default and says so.",share:"Opens the browser's picker: a tab with Also share tab audio, or Entire screen with Also share system audio for another app. Only the sound is kept.","share-how-app":"For another app or DAW, choose Entire screen in the picker: the whole computer's sound needs Chrome 141+ on macOS 14.2+.","share-how-tick":"In the picker, turn on Also share tab audio (a tab) or Also share system audio (the screen), or no sound comes.","share-how":"A tab's sound works in Chrome; the whole computer's sound needs Chrome 141+ on macOS 14.2+. Safari can't share sound.","computer-source":"What is being shared now: a tab, a window or the entire screen.","stop-sharing":"Stops sharing (the browser's own Stop sharing bar does the same). A take recording from it is cancelled.","rights-note":"Nobody here knows who owns a tab's or another app's sound, so takes from it are marked Unknown rights, and so is a Sampler pad they're sent to.","count-in":"Counts 4 or 8 beats before a take starts, mic or Master, so you come in on time. Off starts on the next bar line.",click:"The Studio's metronome while a take records, so you play to the beat. It never reaches the take.","count-in-label":"Counts 4 or 8 beats before a take starts, mic or Master, so you come in on time. Off starts on the next bar line.","cue-label":"How the count-in reaches you: a click on each beat, the number in big type here and over every Studio tab, or both.","click-label":"The Studio's metronome while a take records, so you play to the beat. It never reaches the take.",cue:"How the count-in reaches you: a click on each beat, the number in big type here and over every Studio tab, or both.",source:"The input LUCY records from: mono or stereo, and its sample rate (how many times a second it is measured).",allow:"Asks the browser for the microphone. LUCY needs it to record and to calibrate, and to show your inputs by name.","inputs-after":"The browser shows your inputs' names (mic, interface, BlackHole) only once the mic is allowed: then an Input menu appears here.",meter:"How loud your input is right now. Keep it below the top so takes don't distort.",monitor:"Lets you hear your input through LUCY as you play. Use headphones: on speakers it can feed back, and LUCY turns it off if it does.","input-more":"On a phone, timing correction folds away (round trip, Calibrate, Nudge): set it once. Tap to show or hide it.",count:"On a phone, the count-in, how it reaches you, and the click fold away. Tap to show or hide them.","hacks-cards":"On a phone, LUCY's effects fold away: the line says which are on. Tap to show the EQ and Compressor.","timing-label":"Allows for the delay between sound leaving and coming back in, so what you play on the beat lands on the beat.",roundtrip:"The delay from LUCY's output back to its input; takes are shifted by it. Until you Calibrate it is the browser's estimate.",calibrate:"Plays four clicks and listens for them to measure the round trip. Use speakers, not headphones, and keep quiet for two seconds.",nudge:"Fine-tunes the timing by up to 10 ms either way, on top of the round trip. Raise it if takes sound late, lower it if they sound early.","takes:empty":"Drop audio files here, or click to choose them. Takes you record or load appear here as cards, newest first.","take:card":"One take: click it to make it the one Record and Play act on. The outlined card is the selected one.","take:name":"The take's name. Double-click to rename it: Enter saves, Escape cancels.","take:region":"The part that plays, as bar.beat from Start to End, its length in bars and beats, and in seconds.","take:wave":"The take's sound with its bar lines and beats; outside the markers it is skipped. Click it to open the take large and edit it.","editor:start":"Where the take starts playing. Drag it (⌘ or Ctrl places it freely) or use the arrow keys; Shift moves a bar.","editor:end":"Where the take stops. Drag it (⌘ or Ctrl places it freely) or use the arrow keys; Shift moves a bar.","editor:overview":"The whole take. The frame is what the stage shows: drag it, or click to jump there.","editor:snap":"What Start and End snap to as you drag them: a zero crossing, or a bar, beat, eighth or sixteenth at the take's tempo. Zero makes loops join without a click.","editor:snippets":"Ten saved Start–End pairs to try before you send one. Click a number to jump there: while playing, it switches at the loop's end.","editor:snippet":"Saved: a click jumps Start and End here (again: at once); keys 1 to 0 do the same. Shift-click saves Start–End over it; Option-click clears it.","editor:snippet-empty":"Empty: click saves Start–End here; + saves in the first free slot.","editor:snip-add":"Saves Start and End in the first free slot. Nothing is overwritten.","editor:zoom-in":"Zooms in, past 128× to 8k×, then to Samples: one dot per sample. Pinch or ⌘-scroll zoom too.","editor:region":"Start, End and Length in milliseconds. Type a value or nudge it; under 50 ms the loop is heard as a tone and its pitch shows.","editor:start-ms":"Where the loop starts, in ms. Type a value and press Enter; with Zero it lands on the nearest rising zero crossing.","editor:end-ms":"Where the loop ends, in ms. Type a value and press Enter; with Zero it lands on the nearest rising zero crossing.","editor:length-ms":"How long the loop is, in ms (End moves); the shortest is 1 ms. A 4.54 ms loop plays as a 220 Hz tone.","editor:osc":"Under 50 ms the loop is an oscillator: play it here, on the computer keys or on a MIDI keyboard. Every key is its true note, whatever Tune is.","editor:osc-down":"An octave lower. Z does the same.","editor:osc-up":"An octave higher. X does the same.","editor:osc-send":"This loop becomes a table on ASTRID's OSC 1, with ASTRID's own filter, envelopes and Hacks. Undo is there.","editor:tune":"The note heard from Start to End, and moving it: the speed stays. Tuned, a take keeps its pitch when the song's tempo changes.","editor:match":"Moves it as little as it takes to put every note heard into the song's key, on pitch. The song's key is set in LUPA.","editor:match-none":"Needs the song's key: set Key in LUPA's top bar. LUPA suggests one once enough notes are recorded.","editor:tune-note":"Tunes it to this note, the short way up or down. In a phrase, its longest note goes there.","editor:tune-st":"Up or down by whole semitones. The speed stays the same.","editor:tune-ct":"Up or down by cents, hundredths of a semitone, to bring it on pitch by ear.","editor:natural":"On: the same person, singing higher or lower. Off: the voice gets smaller or bigger with the notes.","editor:natural-off":"For a tuned take. On is the same person, singing higher or lower; Off, the voice gets smaller or bigger with the notes.","editor:tune-back":"Takes the tuning off: the take plays as it was recorded.","editor:add":"Start to End becomes a pass in LUPA's song, as you hear it now. What you do to the take later doesn't change the song.","editor:start-less":"Start earlier: one sample (Snap Off), one zero crossing (Zero) or one grid line. Shift moves ten.","editor:start-more":"Start later: one sample (Snap Off), one zero crossing (Zero) or one grid line. Shift moves ten.","editor:end-less":"End earlier: one sample (Snap Off), one zero crossing (Zero) or one grid line. Shift moves ten.","editor:end-more":"End later: one sample (Snap Off), one zero crossing (Zero) or one grid line. Shift moves ten.","editor:length-less":"Shorter: End moves one sample (Snap Off), one zero crossing (Zero) or one grid line. Shift moves ten.","editor:length-more":"Longer: End moves one sample (Snap Off), one zero crossing (Zero) or one grid line. Shift moves ten.","editor:loop":"How the loop goes round. Shorter than a 1/16 it is a drone, free of the tempo; longer, it stays locked to the bars.","editor:crossfade":"Fades the loop's end into the sound just before Start, 0 to 50% of the loop, so the seam is smooth. Send and Download keep it.","editor:normalize":"On, the take plays at LUCY's level standard; off, as it was recorded. The file is never changed.","editor:timing":"Plays the take a millisecond earlier or later (ten with Shift), to line it up with the music. The file is never changed.","editor:reset":"The whole take plays again: Start at its beginning, End at its end.","editor:undo":"Puts the last Start or End move back (⌘Z or Ctrl+Z). Each take remembers its last 50 moves until you reload.","editor:redo":"Puts the move you undid forward again (⇧⌘Z or Ctrl+Shift+Z). A new move clears it.","editor:play":"Loops the take from Start to End. Press again to stop.","editor:send":"Sends what you hear to the Sampler: Start to End at the Studio's tempo, through the Hacks, onto a pad, or all saved snippets at once. The take stays here.","editor:send-one":"The take as it plays now, onto the next empty pad or a pad you choose.","editor:send-all":"Every saved snippet, in key order 1 to 9, then 0, each on its own pad, named after the take and its key. One Undo in NYX puts the pads back.","editor:send-all-none":"Save a snippet first: + keeps Start–End in the next free slot.","editor:send-all-old":"This Sampler takes one sound at a time: an older NYX or Studio. Send the take, or one snippet at a time.","editor:send-empty":"Each snippet onto the next empty pad; pads that hold a sound are kept. Snippets that don't fit are listed and stay here.","editor:send-over":"Snippets onto Pads 1, 2, 3 and on, in key order, whatever they hold. NYX asks once before replacing, and one Undo puts them back.","editor:send-go":"Sends the snippets shown on the pads. No steps are turned on: tap a pad in NYX, or add its steps.","editor:send-add":"There's no Sampler in the Studio yet: adds one and puts the take as it plays on its Pad 1.","take:start":"Where the take starts playing. Drag it (Alt or Option skips the snap) or use the arrow keys; double-click to put it back at the start.","take:end":"Where the take stops and loops back to Start. Drag it or use the arrow keys; double-click to put it back at the end.","take:timing":"Shifts this take earlier (◀) or later (▶) by a millisecond, ten with Shift; double-click the value for 0. The recording itself is never changed.","take:snap":"What the markers snap to: a zero crossing (a smooth join), or a bar, beat, eighth or sixteenth (whole beats, in time), or off.","take:normalize":"On, the take plays at the TRIKI level, so a quiet one fits the mix. Off, it plays as recorded; the audio itself is never changed.","take:normalize-gain":"How much Normalize turns this take up or down to sit at the TRIKI level. It never pushes a peak past −3 dBFS.","take:play":"Plays this take, looping its region in time with the clock; Stop stops it. Only the part between the markers plays.","take:send":"Puts this region on a Sampler pad as you hear it: at the Studio's tempo, through the Hacks. Whole bars loop on the Sampler's grid; any other length lands as it is.","take:more":"Download this take as a WAV file, or delete it.","take:undo":"Puts the last Start or End move back. ⌘Z or Ctrl+Z on the card does the same; ⇧ with it is Redo.","take:download":"Saves this take's region (between the markers) as a WAV file you can open in any audio app.","take:delete":"Deletes this take from this browser. Undo on the message that follows brings it back.","take:recording":"The take being recorded: it waits for the bar line (or for the Master's music), then fills in as the audio arrives.","take:cancel":"Stops this recording and drops it. Nothing is kept.","take:source":"Where the take came from: your Mic (or another input), the Studio's Master, Computer audio, a File you loaded, or LUPA's Print to LUCY.","take:rights":"A take of computer audio: nobody here knows who owns it, and a Sampler pad it's sent to says so too. Check the licence before you release anything with it.","take:fact:bars":"How many bars the whole take lasts at its tempo: 1, 2, 4 or 8 when recorded, up to 64 for a loaded file.","take:fact:secs":"How long the whole take lasts, in seconds.","take:fact:bpm":"The tempo it was recorded at. At another tempo it plays faster or slower, and its pitch follows.","take:fact:chans":"Mono (one channel) or stereo (two).","take:fact:rate":"Its sample rate: how many times a second the sound was measured.","take:fact:when":"When it was recorded or loaded. Rest on it for the full date and time.","send-to":"Which Sampler gets the take, when the Studio holds more than one.","send-pad":"The pad the take goes onto. A pad that has a sample is replaced only if you say so in the Sampler, and Undo there brings it back.","send-go":"Sends the region as you hear it to the chosen pad and opens the Sampler, where Undo puts the pad back. If that pad has a sample, the Sampler asks first.","send-name":"An optional name for the sample in the Sampler. Leave it empty to use the take's own name.","send-cancel":"Closes the picker without sending anything.","hack:switch":"Turns this effect on or off. Off, the sound passes through unchanged.","hack:eq":"Tone control: boost or cut the lows (below 150 Hz), the highs (above 6 kHz) and a middle band you can move.","hack:eq:low_db":"Boosts or cuts the lows, below about 150 Hz. Up is fuller and boomier, down is thinner.","hack:eq:mid_db":"Boosts or cuts the middle band set by Mid at. Up pushes that range forward, down scoops it out.","hack:eq:mid_hz":"Where the middle band sits, from 200 Hz (low) to 5 kHz (high). Move it to the range you want to boost or cut.","hack:eq:mid_q":"How wide the middle band is. Higher is narrower and more focused, lower is broader and gentler.","hack:eq:high_db":"Boosts or cuts the highs, above about 6 kHz. Up is brighter and airier, down is darker.","hack:eq:low_hz":"Where the low shelf starts: everything below it is boosted or cut.","hack:eq:lm_db":"Boosts or cuts the low-mid band.","hack:eq:lm_hz":"Where the low-mid band sits.","hack:eq:lm_q":"How narrow the low-mid band is. Higher is narrower.","hack:eq:hm_db":"Boosts or cuts the high-mid band.","hack:eq:hm_hz":"Where the high-mid band sits.","hack:eq:hm_q":"How narrow the high-mid band is. Higher is narrower.","hack:eq:high_hz":"Where the high shelf starts: everything above it is boosted or cut.","hack:eq:graph":"The EQ's curve over what LUCY plays right now: boosts rise above the middle line, cuts fall below it. Drag a dot to shape it (on a phone, tap to open it wide first).","hack:eq:node:low":"The low shelf: drag up or down to boost or cut, sideways to move where it starts. Double-click resets it.","hack:eq:node:lowmid":"The low-mid band: drag up or down to boost or cut, sideways to move it, and scroll for narrower or wider. Double-click resets it.","hack:eq:node:mid":"The middle band: drag up or down to boost or cut, sideways to move it, and scroll over it for narrower or wider. Double-click resets it.","hack:eq:node:highmid":"The high-mid band: drag up or down to boost or cut, sideways to move it, and scroll for narrower or wider. Double-click resets it.","hack:eq:node:high":"The high shelf: drag up or down to boost or cut, sideways to move where it starts. Double-click resets it.","comp-gauge":"What reaches the compressor (In, the threshold as a tick), how much it turns down (GR) and what comes out (Out).","hack:meter":"The level going into this effect (left bar) and coming out of it (right bar), from −48 dB up to full scale; orange near clipping. Off, it still shows the input, greyed.","hack:max":"Opens this effect wide, over the modules beside it, so its graph is easy to see. Click again, the ×, or Escape puts it back.","hack:compressor":"Evens out the volume: loud moments are turned down, so the take sounds tighter and more even.","hack:compressor:threshold_db":"The level where turning down starts. Lower catches more of the sound, for a stronger, flatter effect.","hack:compressor:ratio":"How hard loud parts are turned down above the threshold. 1:1 does nothing; higher squashes more.","hack:compressor:attack_ms":"How quickly it turns down once the sound gets loud. Slower lets the start of each note punch through.","hack:compressor:release_ms":"How quickly it lets go once the sound gets quieter. Short recovers fast; long is smoother and steadier.","hack:compressor:makeup_db":"Turns the result back up after compression, to win back the lost volume."};function th(e){return`lucy-help-${e.replace(/[^\w-]/g,"-")}`}function Hv(e=document){const t=e.querySelector("[data-lucy-help]");if(t)return t;const n=e.createElement("div");n.hidden=!0,n.dataset.lucyHelp="";for(const[a,o]of Object.entries(St)){const i=e.createElement("span");i.id=th(a),i.textContent=o,n.append(i)}return e.body.append(n),n}function U(e,t,...n){const a=St[e];if(!a)return;t&&t.getAttribute(Qo)!==a&&t.setAttribute(Qo,a);const o=th(e);for(const i of n)i&&i.getAttribute("aria-describedby")!==o&&i.setAttribute("aria-describedby",o)}function jv(e,t,n,a=o=>o){const o=`module:${t}`;U(o,e.querySelector(".nc-module-hd .nc-title")),U(o,e.querySelector(".nc-slim"));const i=l=>e.querySelector(`[data-nc-id="${l.replace(/["\\]/g,"\\$&")}"]`),r=l=>{const c=i(l.id);if(!c)return;const d=a(l.id);switch(l.type){case"slider":case"select":U(d,c.querySelector(".nc-label"),c.querySelector("input, select"));break;case"readout":case"canvas":U(d,c.querySelector(".nc-label"));break;case"button":U(d,c,c);break;case"choice":U(d,c,...c.querySelectorAll("[data-nc-choice]"));break;case"label":U(d,c);break;case"group":U(d,c.querySelector(":scope > .nc-group-toggle"),c.querySelector(":scope > .nc-group-toggle"));for(const u of l.controls??[])r(u);break;case"fx":{U(d,c.querySelector(".nc-ui-fx-name"),c.querySelector("[data-nc-fx-switch]")),U("hack:switch",c.querySelector("[data-nc-fx-switch]")),U("hack:meter",null,...c.querySelectorAll("[data-nc-fx-level]"));for(const u of[...l.controls??[],...l.more??[]])r(u);break}}};for(const l of n)r(l)}const Wv=48e3;function Uv(e,t){try{const n=e?.latency?.(t);return typeof n=="number"&&Number.isFinite(n)&&n>0&&n<=Wv?Math.round(n):0}catch{return 0}}function Vv(e,t){return{from:e.from+t,to:e.to+t}}const Gv="instance",Kv=99;function Qa(e=typeof location>"u"?"":location.search){const t=new URLSearchParams(e).get(Gv)?.trim()??"";if(!/^\d+$/.test(t))return 1;const n=Number(t);return n>=2&&n<=Kv?n:1}function dd(e,t){return t===1?e:`${e}#${t}`}function Yv(e,t){return t===1?e:`${e} ${t}`}let In;function Xv(e,t=Qa()){if(In!==void 0)return In;In=null;try{if(typeof window>"u"||window.parent===window)return In;const n=window.parent.ncStudio;n&&n.version===1&&(In=n.attach(e,{instance:t}))}catch{}return In}function Qv(){let e;try{if(typeof window<"u"&&window.parent!==window){const a=window.parent.ncStudio;a&&a.version===1&&typeof a.syncScope=="string"&&a.syncScope&&(e=a.syncScope)}}catch{}if(!e)return{};const t=`/studio/${e}`,n=globalThis.navigator?.locks??null;return{channel:`nc-sync${t}`,locks:n?{request:(a,o,i)=>n.request(`${a}${t}`,o,i)}:null}}function nh(){try{if(typeof window>"u"||window.parent===window)return null;const e=window.parent.ncStudio;return e&&e.version===1&&typeof e.fxWorklet=="string"&&e.fxWorklet?e.fxWorklet:null}catch{return null}}function ul(){try{if(typeof window>"u"||window.parent===window)return null;const e=window.parent.ncStudio;return e?.version===1&&e.grab?e.grab:null}catch{return null}}function ah(){try{if(typeof window>"u"||window.parent===window)return null;const e=window.parent.ncStudio;return e?.version===1&&e.countIn?e.countIn:null}catch{return null}}function En(){try{if(typeof window>"u"||window.parent===window)return null;const e=window.parent.ncStudio;return e?.version===1&&e.play?e.play:null}catch{return null}}function un(e,t=Qa()){return t>1?`${e}#${t}`:e}function Zv(e,t=Qa()){const n=En()?.owner()??null;return n===null||n==="studio"||n===un(e,t)}const ps="master",Jv=1,ew=6e3;function tw(e,t,n=0,a=Jv){if(t){const i=Math.max(0,Math.floor(e/ne)*ne);return e-i<=a?i:ai(e)}let o=Math.max(0,ai(e));return o-e<n&&(o+=ne),o}function nw(e,t,n,a){const o=Math.round(e*a);return{from:o,to:o+aw(t,n,a)}}function aw(e,t,n){return Math.round(e*ne*60/t*n)}class ow{constructor(t){this.deps=t}current={kind:"idle"};rec=null;stopTimer=null;job=0;startSeconds=null;get phase(){return this.current}get busy(){return this.current.kind!=="idle"}press(){this.busy?this.cancel():this.arm()}arm(){if(this.busy)return!0;const t=this.deps.grab();return t?.record?(t.listen(ps),this.set({kind:"waiting"}),this.deps.running()&&this.start(!1),!0):(this.deps.failed("unavailable"),!1)}cancel(){this.drop(),this.set({kind:"idle"})}clockChanged(t){if(this.current.kind==="waiting"&&this.deps.running())this.start(t);else if(this.current.kind==="recording"&&!this.deps.running()){const n=this.current,a=this.deps.now?.();if(n.countBeat<n.startBeat&&a!==void 0&&a<(this.startSeconds??0)){this.drop(),this.set({kind:"waiting"});return}this.drop(),this.set({kind:"idle"}),this.deps.failed("stopped")}}start(t){const n=this.deps.grab(),a=this.deps.beatNow(),o=Math.max(0,Math.round(this.deps.countIn?.()??0)),{countBeat:i,startBeat:r}=o>0?eh(a,t,o,this.deps.leadBeats()):(()=>{const y=tw(a,t,this.deps.leadBeats());return{countBeat:y,startBeat:y}})(),l=this.deps.bars(),c=this.deps.bpm(),d=this.deps.sampleRate(),{from:u,to:p}=Vv(nw(this.deps.contextTime(r),l,c,d),Uv(n??null,ps)),f=n?.record?.(ps,u)??null;if(!f){this.set({kind:"idle"}),this.deps.failed("unavailable");return}const m=++this.job,g=this.deps.nextId();this.rec=f,this.startSeconds=this.deps.contextTime(r),this.set({kind:"recording",id:g,countBeat:i,startBeat:r,endBeat:r+l*ne,bars:l,bpm:c,from:u,to:p});const b=(p-u)/d*1e3,h=Math.max(0,(this.deps.contextTime(r)-this.nowContext())*1e3);this.stopTimer=this.deps.after(h+b+ew,()=>{m===this.job&&(this.drop(),this.set({kind:"idle"}),this.deps.failed("timeout"))}),f.stop(p).then(y=>this.finish(m,y),()=>this.finish(m,null))}nowContext(){return this.deps.contextTime(this.deps.beatNow())}finish(t,n){if(t!==this.job||this.current.kind!=="recording")return;const a=this.current;this.stopTimer?.(),this.stopTimer=null,this.rec=null,this.set({kind:"idle"});const o=n?.[0]?.length??0;if(!n||o===0){this.deps.failed("empty");return}this.deps.done({id:a.id,bars:a.bars,bpm:a.bpm,startBeat:a.startBeat,from:a.from,to:a.to,channels:n})}drop(){this.job++,this.stopTimer?.(),this.stopTimer=null,this.rec?.cancel(),this.rec=null,this.startSeconds=null}set(t){this.current=t,this.deps.changed()}}function iw(e){let t=0;for(const n of e)for(const a of n)t=Math.max(t,Math.abs(a));return t}const vn=["off","zero","bar","beat","8","16"],sw="beat",To={off:"Off",zero:"Zero",bar:"Bar",beat:"Beat",8:"1/8",16:"1/16"};function st(e){return 60/e.bpm*e.sampleRate}function oh(e,t){const n=st(e);switch(t){case"bar":return n*ne;case"beat":return n;case"8":return n/2;case"16":return n/4;default:return null}}function Tn(e,t){return t==="off"||t==="zero"?Math.min(e.frames,rw(e)):Math.min(e.frames,Math.max(1,Math.round(st(e)/4)))}function rw(e){return Math.max(1,Math.round(e.sampleRate/1e3))}function V(e){return e.region??{start:0,end:e.frames}}function lw(e,t){return t.start<=0&&t.end>=e.frames}function pl(e,t,n,a){const o=oh(e,n),i=Math.max(0,Math.min(e.frames,t));if(n==="zero")return a?.nearest(i)??Math.round(i);if(o===null)return Math.round(i);const r=Math.round(Math.round(i/o)*o);return Math.abs(e.frames-i)<Math.abs(r-i)?e.frames:Math.max(0,Math.min(e.frames,r))}function nn(e,t,n,a){const o=V(e),i=Tn(e,a),r=Math.round(n);return t==="start"?{start:Math.max(0,Math.min(r,o.end-i)),end:o.end}:{start:o.start,end:Math.min(e.frames,Math.max(r,o.start+i))}}function cw(e,t){if(!t||typeof t!="object")return;const n=t,a=n.start,o=n.end;if(typeof a!="number"||typeof o!="number"||!Number.isFinite(a)||!Number.isFinite(o))return;const i=Math.round(a),r=Math.round(o);if(!(i<0||r>e.frames||r-i<Tn(e,"off"))&&!(i===0&&r===e.frames))return{start:i,end:r}}function oi(e,t,n,a,o=!1,i){const r=V(e),l=t==="start"?r.start:r.end;if(a==="zero"&&!o){const g=i?.next(l,n)??Math.round(l+n*st(e)/4);return nn(e,t,Math.max(0,Math.min(e.frames,g)),a)}const c=o?st(e)*ne:oh(e,a)??st(e)/4,d=l/c,p=Math.abs(d-Math.round(d))*c<.5?Math.round(d)+n:n>0?Math.ceil(d):Math.floor(d);let f=Math.round(p*c);return n>0&&f>e.frames&&(f=e.frames),n>0&&Math.abs(e.frames-f)<1&&(f=e.frames),nn(e,t,f,a)}function Ge(e,t){const n=t/st(e)*4,a=Math.round(n),o=Math.abs(n-a)*(st(e)/4)<1,i=o?a:Math.floor(n),r=Math.floor(i/16)+1,l=Math.floor(i%16/4)+1,c=i%4+1;return`${o?"":"≈"}${r}.${l}${c===1?"":`.${c}`}`}function ih(e){const t=Math.round(e*1e3)/1e3,n=Math.floor((t+1e-9)/ne),a=Math.round((t-n*ne)*1e3)/1e3,o=[];if(n&&o.push(`${n} bar${n===1?"":"s"}`),a>0||!n){const i=Number.isInteger(a)?String(a):String(Math.round(a*100)/100);o.push(`${i} beat${a===1?"":"s"}`)}return o.join(" ")}function zn(e,t=V(e)){return(t.end-t.start)/st(e)}function dw(e,t=V(e)){const n=(t.end-t.start)/e.sampleRate;return t.end-t.start<Tn(e)?`${Ge(e,t.start)} · ${(n*1e3).toFixed(2)} ms loop`:`${Ge(e,t.start)} → ${Ge(e,t.end)} · ${ih(zn(e,t))} · ${n.toFixed(2)} s`}function uw(e,t,n){const a=Math.round(n/st(e)*4),o=Math.floor(a/16)+1,i=Math.floor(a%16/4)+1;return`${t==="start"?"Start":"End"}: ${(n/e.sampleRate).toFixed(2)} s, bar ${o} beat ${i}`}const pw=4,hw=256;function fw(e,t=V(e),n=pw){const a=st(e)*ne,o=t.end-t.start,i=Math.round(o/a);if(!(i<1||i>hw))return Math.abs(o-i*a)<=n?i:void 0}function ur(e,t,n=0){let a=Math.ceil(e/ne-1e-6)*ne+0;a-e<n&&(a+=ne);const o=Math.max(1e-6,t),i=(a%o+o)%o;return{startBeat:a,offsetBeats:Math.abs(i-o)<1e-6?0:i}}function mw(e){const t=st(e),n=[],a=[],o=Math.floor(e.frames/t+1e-6);for(let i=1;i<=o;i++){const r=i*t/e.frames;if(r>=1-1e-6)break;(i%ne===0?n:a).push(r)}return{bars:n,beats:a}}const sh=50,pr=.5,rh=2,lh=1,Un=(e,t)=>e/t*1e3,gw=(e,t)=>Math.round(e*t/1e3);function mo(e){return(Math.round(e*100)/100).toFixed(2)}function bw(e){const t=e.trim().replace(/\s*ms$/i,"").replace(",",".").replace(/\s+/g,"");if(!/^\+?\d*\.?\d+$|^\+?\d+\.$/.test(t))return null;const n=Number(t);return Number.isFinite(n)&&n>=0?n:null}function De(e,t=V(e)){return t.end-t.start<Tn(e)}function yw(e,t=V(e)){return De(e,t)?"Drone (free-running)":"Tempo-locked"}const vw=["C","C♯","D","D♯","E","F","F♯","G","G♯","A","A♯","B"];function Oa(e,t,n=1){if(e<=0||Un(e,t)>=sh)return null;const a=t/e*n,o=69+12*Math.log2(a/440),i=Math.round(o),r=Math.round((o-i)*100),l=`${vw[(i%12+12)%12]}${Math.floor(i/12)-1}`,c=r===0?"±0":r>0?`+${r}`:`−${-r}`;return{hz:a,note:l,cents:r,text:`${a.toFixed(1)} Hz · ${l} ${c} c`}}function Ie(e){return typeof e=="number"&&Number.isFinite(e)?Math.min(pr,Math.max(0,Math.round(e*100)/100)):0}function hr(e,t){const n=e.end-e.start;return Math.max(0,Math.min(Math.round(n*Ie(t)),e.start,n))}function ch(e,t){const n=Math.min(1,Math.max(0,e))*Math.PI/2,a=Math.cos(n),o=Math.sin(n),i=1/Math.sqrt(1+Math.min(1,Math.max(0,t))*2*a*o);return{out:a*i,in:o*i}}function dh(e,t,n,a){let o=0,i=0,r=0;for(const l of e)for(let c=0;c<a;c++){const d=l[t+c]??0,u=l[n+c]??0;o+=d*u,i+=d*d,r+=u*u}return i>0&&r>0?o/Math.sqrt(i*r):0}function Dn(e,t,n,a=!1){const o=Math.max(0,t.end-t.start),i=e.map(l=>l.slice(t.start,t.end)),r=hr(t,n);if(r>0){const l=t.end-r,c=t.start-r,d=dh(e,l,c,r);for(let u=0;u<r;u++){const p=ch((u+1)/r,d);for(const[f,m]of e.entries()){const g=i[f];g&&(g[o-r+u]=(m[l+u]??0)*p.out+(m[c+u]??0)*p.in)}}}if(a&&o>0)for(const l of i){let c=0;for(let u=0;u<o;u++)c+=l[u]??0;const d=c/o;if(d)for(let u=0;u<o;u++)l[u]=(l[u]??0)-d}return i}function hl(e,t){const n=e[0]?.length??0;if(!n)return e.map(o=>o.slice());const a=Math.max(1,Math.ceil(t/n));return e.map(o=>{const i=new Float32Array(n*a);for(let r=0;r<a;r++)i.set(o,r*n);return i})}function ww(e,t){const n=V(e),a=De(e,n),o=Ie(e.crossfade);if(!a&&!o)return{channels:t.map(r=>r.slice(n.start,n.end)),loops:!1};const i=Dn(t,n,o,a);return{channels:a?hl(i,rh*e.sampleRate):i,loops:!0}}function fr(e,t,n,a){return nn(e,t,Math.max(0,Math.min(e.frames,n)),a)}function kw(e,t,n,a,o){const i=V(e),r=gw(n,e.sampleRate),l=t==="start"?"start":"end",c=t==="length"?i.start+r:r;return fr(e,l,pl(e,c,a,o),a)}function xw(e,t,n,a,o=!1,i){const r=t==="start"?"start":"end";let l=V(e);for(let c=o?10:1;c>0;c--){const d={...e,region:l},u=r==="start"?l.start:l.end;let p;if(a==="off"?p=fr(d,r,u+n,a):a==="zero"?p=fr(d,r,i?.next(u,n)??u+n,a):p=oi(d,r,n,a,!1),p.start===l.start&&p.end===l.end)break;l=p}return l}const $w=-16,Mw=-3,uh=24,Aw=3,Sw=-80,ud=e=>e>0?20*Math.log10(e):Number.NEGATIVE_INFINITY;function Ew(e,t,n=Aw){const a=e[0]?.length??0;if(!a||!e.length)return{rmsDb:Number.NEGATIVE_INFINITY,peakDb:Number.NEGATIVE_INFINITY};const o=Math.max(1,Math.round(t*.01)),i=Math.ceil(a/o),r=new Float64Array(i);let l=0;for(const m of e)for(let g=0;g<a;g++){const b=m[g]??0;r[g/o|0]+=b*b;const h=b<0?-b:b;h>l&&(l=h)}const c=Math.min(i,Math.max(1,Math.round(n*t/o))),d=c===i?a:c*o;let u=0;for(let m=0;m<c;m++)u+=r[m];let p=u;for(let m=c;m<i;m++)u+=r[m]-r[m-c],u>p&&(p=u);const f=Math.max(0,p)/(d*e.length);return{rmsDb:ud(Math.sqrt(f)),peakDb:ud(l)}}function Tw(e){if(!Number.isFinite(e.rmsDb)||e.rmsDb<Sw)return 0;let t=Math.min($w-e.rmsDb,uh);return Number.isFinite(e.peakDb)&&(t=Math.min(t,Mw-e.peakDb)),Math.round(t*10)/10}function Vt(e,t){return Tw(Ew(e,t))}function Ct(e){const t=e.normalize;return 10**((t?.on?t.gainDb:e.levelDb??0)/20)}function Lw(e){if(!e||typeof e!="object")return;const t=e;if(typeof t.on!="boolean")return;const n=t.gainDb;if(!(typeof n!="number"||!Number.isFinite(n)||n<-60||n>uh))return{on:t.on,gainDb:n}}function ph(e){const t=Math.round(e*10)/10;return t===0?"0.0 dB":`${t>0?"+":"−"}${Math.abs(t).toFixed(1)} dB`}function Cw(e){const t=e.length,n=Math.floor((t-1)/2),a=new Float32Array(n+1),o=new Float32Array(n+1);for(let i=1;i<=n;i++){const[r,l]=[Math.cos(2*Math.PI*i/t),Math.sin(2*Math.PI*i/t)];let[c,d,u,p]=[1,0,0,0];for(let f=0;f<t;f++){const m=e[f]??0;u+=m*c,p+=m*d;const g=c*r-d*l;d=c*l+d*r,c=g}a[i]=2*u/t,o[i]=2*p/t}return{cos:a,sin:o}}const Nw=.95,Fw=32,zw=8;function Dw(e){const t=(e[0]?.cos.length??1)-1,n=new Float64Array(t+1);let a=0;for(const o of e)for(let i=1;i<=t;i++){const r=(o.cos[i]??0)**2+(o.sin[i]??0)**2;n[i]=(n[i]??0)+r,a+=r}if(!(a>0))return 1;for(let o=Math.min(Fw,Math.floor(2*t/zw));o>1;o--){let i=0;for(let r=o;r<=t;r+=o)i+=n[r]??0;if(i>=a*Nw)return o}return 1}const hh={KeyA:0,KeyW:1,KeyS:2,KeyE:3,KeyD:4,KeyF:5,KeyT:6,KeyG:7,KeyY:8,KeyH:9,KeyU:10,KeyJ:11,KeyK:12,KeyO:13,KeyL:14,KeyP:15,Semicolon:16,Quote:17},fh=[..."AWSEDFTGYHUJKOLP;'"],mh="KeyZ",gh="KeyX",Rw=[...Object.keys(hh),mh,gh],hs=fh.length,bh=1,yh=6,Bw=3,mr=.8,vh=e=>Math.min(yh,Math.max(bh,Math.round(e))),wh=e=>(vh(e)+1)*12,pd=e=>[1,3,6,8,10].includes(e%12),qw=["C","C♯","D","D♯","E","F","F♯","G","G♯","A","A♯","B"],hd=e=>`${qw[(e%12+12)%12]}${Math.floor(e/12)-1}`,Pw=e=>.35+.65*Math.min(1,Math.max(0,e));function Ow(e){if(e.ctrlKey||e.metaKey||e.altKey||e.isComposing)return null;if(e.code===mh)return{kind:"octave",by:-1};if(e.code===gh)return{kind:"octave",by:1};const t=hh[e.code];return t===void 0?null:{kind:"note",semitone:t}}class Iw{constructor(t,n){this.on=t,this.off=n}holders=new Map;press(t,n,a){if(this.holders.get(t)===n)return;this.release(t);const o=this.has(n);this.holders.set(t,n),o||this.on(n,a)}release(t){const n=this.holders.get(t);n!==void 0&&(this.holders.delete(t),this.has(n)||this.off(n))}releaseAll(t=()=>!0){for(const n of[...this.holders.keys()])t(n)&&this.release(n)}has(t){return[...this.holders.values()].includes(t)}}const _w=.004,Hw=.013,jw=.12,fs=.015,Ww=16,Uw=.5,Vw=e=>440*2**((e-69)/12);class kh{constructor(t,n){this.ctx=t,this.output=n}voices=new Map;wave=null;waves=[];order=0;get sounding(){return[...this.voices.keys()]}setWave(t){if(!t){this.wave=null,this.allOff();return}const n=this.wave;if(n?.key===t.key&&n.level===t.level)return;this.wave=t,n?.key!==t.key&&(this.waves=t.parts.map(o=>new PeriodicWave(this.ctx,{real:o.cos,imag:o.sin,disableNormalization:!0})));const a=this.ctx.currentTime;for(const o of this.voices.values()){const i=o.tone;i.gain.gain.cancelScheduledValues(a),i.gain.gain.setValueAtTime(i.gain.gain.value,a),i.gain.gain.linearRampToValueAtTime(0,a+fs);for(const r of i.oscillators)r.stop(a+fs+.01);o.tone=this.tone(o.midi,a,fs,o.envelope)}}noteOn(t,n){const a=this.output();if(!this.wave||!a)return;if(this.noteOff(t),this.voices.size>=Ww){const l=[...this.voices.values()].reduce((c,d)=>d.order<c.order?d:c);this.noteOff(l.midi)}const o=this.ctx.currentTime,i=new GainNode(this.ctx,{gain:0});i.gain.setValueAtTime(0,o),i.gain.linearRampToValueAtTime(n*Uw,o+_w),i.connect(a);const r=this.tone(t,o,0,i);this.voices.set(t,{midi:t,velocity:n,envelope:i,tone:r,order:this.order++})}noteOff(t){const n=this.voices.get(t);if(!n)return;this.voices.delete(t);const a=this.ctx.currentTime,o=n.envelope.gain;typeof o.cancelAndHoldAtTime=="function"?o.cancelAndHoldAtTime(a):(o.cancelScheduledValues(a),o.setValueAtTime(o.value,a)),o.setTargetAtTime(0,a,Hw);for(const r of n.tone.oscillators)r.stop(a+jw);const i=n.tone.oscillators[0];i&&(i.onended=()=>n.envelope.disconnect())}allOff(){for(const t of[...this.voices.keys()])this.noteOff(t)}tone(t,n,a,o){const{level:i=1,cycles:r=1}=this.wave??{},l=new GainNode(this.ctx,{gain:a?0:i});a&&(l.gain.setValueAtTime(0,n),l.gain.linearRampToValueAtTime(i,n+a));const d=this.waves.length>1?new ChannelMergerNode(this.ctx,{numberOfInputs:2}):null;d?.connect(l);const u=Vw(t)/r,p=this.waves.slice(0,2).map((f,m)=>{const g=new OscillatorNode(this.ctx,{frequency:u,periodicWave:f});return d?g.connect(d,0,m):g.connect(l),g.start(n),g});return l.connect(o),{oscillators:p,gain:l}}}const Ti=600;class ii{constructor(t,n=Ti){this.totalFrames=t,this.columns=n,this.peaks=new Float32Array(n*2)}peaks;at=0;get filled(){return this.totalFrames<=0?0:Math.min(this.columns,Math.ceil(this.at/this.totalFrames*this.columns))}get frames(){return this.at}add(t){const n=t[0]?.length??0;if(!n||this.totalFrames<=0)return;const a=this.totalFrames/this.columns;let o=0;for(;o<n&&this.at<this.totalFrames;){const i=Math.min(this.columns-1,Math.floor(this.at/a)),r=Math.min(this.totalFrames,Math.ceil((i+1)*a)),l=Math.max(1,Math.min(n-o,r-this.at));let c=this.peaks[i*2]??0,d=this.peaks[i*2+1]??0;for(const u of t)for(let p=o;p<o+l;p++){const f=u[p]??0;f<c&&(c=f),f>d&&(d=f)}this.peaks[i*2]=Math.max(-1,c),this.peaks[i*2+1]=Math.min(1,d),o+=l,this.at+=l}}}function Rn(e,t=Ti){const n=new ii(e[0]?.length??0,t);return n.add(e),n.peaks}function fd(e,t=e.length/2,n=.01){const a=Math.min(e.length/2,Math.max(0,Math.floor(t)));if(!a)return"";const o=d=>Math.round(d*1e3)/1e3,i=[],r=[],l=d=>o(-Math.max(e[d*2+1]??0,n)),c=d=>o(-Math.min(e[d*2]??0,-n));i.push(`0 ${l(0)}`);for(let d=0;d<a;d++)i.push(`${d+.5} ${l(d)}`);i.push(`${a} ${l(a-1)}`),r.push(`${a} ${c(a-1)}`);for(let d=a-1;d>=0;d--)r.push(`${d+.5} ${c(d)}`);return r.push(`0 ${c(0)}`),`M${i.join("L")}L${r.join("L")}Z`}function Gw(e,t=Date.now()){const n=Date.parse(e);if(!Number.isFinite(n))return"";const a=Math.max(0,(t-n)/1e3);if(a<45)return"just now";const o=Math.round(a/60);if(o<60)return`${o} min ago`;const i=Math.round(o/60);if(i<24)return`${i} h ago`;const r=Math.round(i/24);return r===1?"yesterday":r<7?`${r} days ago`:new Date(n).toLocaleDateString(void 0,{day:"numeric",month:"short"})}function Kw(e){const t=Date.parse(e);return Number.isFinite(t)?new Date(t).toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short"}):""}const fl=["C","C♯","D","D♯","E","F","F♯","G","G♯","A","A♯","B"],ft=1,si=1024,Yw=48,xh=128,md=40,gd=64,bd=8,yd=16,vd=1024,$h=16,ml=255,Xw=["chord","root","top"],Qw=["chord","root","top","arp","note"];function Zw(e){const t=ta(e.fromBeat??0),n=Math.max(t,ta(e.toBeat??e.lengthBeats)),a=Math.min(ta(e.fadeBeats??0),(n-t)/2),o=e.reverse===!0;return!o&&t===0&&n>=e.lengthBeats&&!(e.fadeBeats&&e.fadeBeats>0)?null:{fromBeat:t,toBeat:n,fadeBeats:a,reverse:o}}const ta=e=>Math.max(0,Math.min(mn,e)),wd=24,kd=-60,Jw=["ask","armed","recording","cancel","quiet","added","undo","undone"],xd=9999,mn=256,gr=2,go=128,Mh=64,br=24,$d=4,Md=64,Ia=e=>typeof e=="object"&&e!==null,qe=e=>typeof e=="string"&&e.length>0&&e.length<=xh,ge=e=>typeof e=="number"&&Number.isFinite(e);function Ad(e){return Ia(e)?qe(e.id)?qe(e.source)?!Number.isInteger(e.note)||e.note<0||e.note>127?"note must be a whole number 0–127":!ge(e.velocity)||e.velocity<0||e.velocity>1?"velocity must be 0–1":ge(e.startBeat)?!ge(e.lengthBeats)||e.lengthBeats<0?"bad lengthBeats":!ge(e.spanBeats)||e.spanBeats<=0?"bad spanBeats":!ge(e.gate)||e.gate<=0||e.gate>1?"gate must be above 0, at most 1":!ge(e.offsetSec)||Math.abs(e.offsetSec)>2?"bad offsetSec":typeof e.role!="string"||!Qw.includes(e.role)?"bad role":Number.isInteger(e.hit)?!Number.isInteger(e.root)||e.root<0||e.root>127?"bad root":e.slice!==void 0&&!Ah(e.slice)?`slice must be a whole number 0–${ml}`:null:"bad hit":"bad startBeat":"bad source":"bad id":"not an object"}const Ah=e=>Number.isInteger(e)&&e>=0&&e<=ml,ek=e=>Number.isInteger(e)&&e>=1&&e<=$h;function Sh(e){if(!Ia(e))return"not an object";if(!qe(e.id))return"bad id";if(!ge(e.beat))return"bad beat";if(e.type==="slot")return!Number.isInteger(e.slot)||e.slot<1||e.slot>yd?`slot must be a whole number 1–${yd}`:null;if(e.type==="chordPad")return e.pad!==null&&!ek(e.pad)?`pad must be a whole number 1–${$h}, or null`:null;if(e.type==="take"){if(!qe(e.take))return"bad take";if(!ge(e.lengthBeats)||e.lengthBeats<=0||e.lengthBeats>mn)return`lengthBeats must be above 0, at most ${mn}`;if(e.gain!==void 0&&(!ge(e.gain)||e.gain<0||e.gain>gr))return`gain must be 0–${gr}`;if(e.offsetBeats!==void 0&&(!ge(e.offsetBeats)||e.offsetBeats<0||e.offsetBeats>=e.lengthBeats))return"offsetBeats must be from 0, below lengthBeats";if(e.peaks!==void 0&&!(Array.isArray(e.peaks)&&e.peaks.length<=go&&e.peaks.every(t=>ge(t)&&t>=0&&t<=1)))return`peaks must be at most ${go} values 0–1`;if(e.normalize!==void 0&&typeof e.normalize!="boolean")return"normalize must be true or false";if(e.normalizeDb!==void 0&&(!ge(e.normalizeDb)||e.normalizeDb<kd||e.normalizeDb>wd))return`normalizeDb must be ${kd}–${wd}`;for(const t of["fromBeat","toBeat","fadeBeats"])if(e[t]!==void 0&&!ge(e[t]))return`${t} must be a number`;return e.reverse!==void 0&&typeof e.reverse!="boolean"?"reverse must be true or false":null}return e.type==="lap"?!ge(e.lengthBeats)||e.lengthBeats<=0||e.lengthBeats>mn?`lengthBeats must be above 0, at most ${mn}`:null:e.type==="voice"?typeof e.state!="string"||!Jw.includes(e.state)?"bad voice state":e.lengthBeats!==void 0&&(!ge(e.lengthBeats)||e.lengthBeats<=0||e.lengthBeats>mn)?`lengthBeats must be above 0, at most ${mn}`:e.state==="armed"&&e.lengthBeats===void 0?"an armed voice pass needs lengthBeats":e.pass!==void 0&&!(Number.isInteger(e.pass)&&e.pass>=1&&e.pass<=xd)?`pass must be a whole number 1–${xd}`:e.take!==void 0&&!qe(e.take)?"bad take":(e.state==="undo"||e.state==="undone")&&e.take===void 0?"undo needs its take":e.peaks!==void 0&&!(Array.isArray(e.peaks)&&e.peaks.length<=go&&e.peaks.every(t=>ge(t)&&t>=0&&t<=1))?`peaks must be at most ${go} values 0–1`:null:e.type==="param"?typeof e.param!="string"||!tk.test(e.param)?`param must be 1–${Mh} letters, digits, '.', '-' or '_'`:Sd(e.value)?e.label!==void 0&&!Ed(e.label)?`label must be 1–${br} characters`:e.text!==void 0&&!Ed(e.text)?`text must be 1–${br} characters`:e.from!==void 0&&!Sd(e.from)?"from must be 0–1":e.glide!==void 0&&(!ge(e.glide)||e.glide<=0||e.glide>$d)?`glide must be above 0, at most ${$d} beats`:null:"value must be 0–1":"bad type"}const tk=new RegExp(`^[A-Za-z0-9._-]{1,${Mh}}$`),Sd=e=>ge(e)&&e>=0&&e<=1,Ed=e=>typeof e=="string"&&e.length>0&&e.length<=br;function nk(e){if(!Ia(e))return"not an object";if(e.type==="sound")return qe(e.id)?ge(e.beat)?e.stopped!==void 0&&e.stopped!==!0?"stopped must be true when present":null:"bad beat":"bad id";if(e.type!=="note")return Sh(e);if(!qe(e.id))return"bad id";if(!ge(e.beat))return"bad beat";if(typeof e.on!="boolean")return"on must be true or false";if(e.pattern!==void 0&&e.pattern!==!0)return"pattern must be true when present";if(e.stopped!==void 0&&e.stopped!==!0)return"stopped must be true when present";if(e.pattern===!0&&e.stopped===!0)return"a pattern note plays on a running clock";if(e.form!==void 0&&(e.pattern!==!0||typeof e.form!="string"||!e.form.length||e.form.length>Md))return`form is 1–${Md} characters, on a pattern note only`;if(!Number.isInteger(e.note)||e.note<0||e.note>127)return"note must be a whole number 0–127";if(e.on){if(!ge(e.velocity)||e.velocity<=0||e.velocity>1)return"velocity must be above 0, at most 1";if(e.slice!==void 0&&!Ah(e.slice))return`slice must be a whole number 0–${ml}`;if(e.name!==void 0&&(typeof e.name!="string"||!e.name.length||e.name.length>md))return`name must be 1–${md} characters`}else if(e.velocity!==void 0||e.slice!==void 0||e.name!==void 0)return"an off has no velocity, slice or name";return null}function Td(e,t){if(!Array.isArray(e))return"events must be a list";if(e.length>si)return`more than ${si} events`;for(let n=0;n<e.length;n++){const a=t(e[n]);if(a)return`event ${n}: ${a}`}return null}function ak(e){if(!Ia(e))return"not an object";if(e.v!==ft)return`version ${String(e.v)} is not ${ft}`;if(e.kind==="notes"){if(!qe(e.source))return"bad source";if(!Array.isArray(e.events))return"events must be a list";if(e.events.length>si)return`more than ${si} events`;for(let t=0;t<e.events.length;t++){const n=Ad(e.events[t]);if(n)return`event ${t}: ${n}`;if(e.events[t].source!==e.source)return`event ${t}: from another source`}return null}if(e.kind==="audition"){if(!qe(e.source))return"bad source";if(!Array.isArray(e.events))return"events must be a list";if(e.events.length>gd)return`more than ${gd} notes`;if(!ge(e.holdSec)||e.holdSec<=0||e.holdSec>bd)return`holdSec must be above 0, at most ${bd}`;for(let t=0;t<e.events.length;t++){const n=Ad(e.events[t]);if(n)return`event ${t}: ${n}`;if(e.events[t].source!==e.source)return`event ${t}: from another source`}return null}if(e.kind==="played")return qe(e.source)?Td(e.events,nk):"bad source";if(e.kind==="controls")return qe(e.source)?Td(e.events,Sh):"bad source";if(e.kind==="off")return qe(e.source)?["stop","removed","off","restart"].includes(e.reason)?e.atBeat!==void 0&&!ge(e.atBeat)?"bad atBeat":null:"bad reason":"bad source";if(e.kind==="release"){if(!qe(e.source))return"bad source";if(!Array.isArray(e.ids))return"ids must be a list";if(e.ids.length>vd)return`more than ${vd} ids`;for(let t=0;t<e.ids.length;t++)if(!qe(e.ids[t]))return`id ${t}: bad id`;return null}if(e.kind==="routes"){if(!Array.isArray(e.routes)||e.routes.length>64)return"routes must be a list (at most 64)";for(const t of e.routes){if(!Ia(t)||!qe(t.source)||typeof t.name!="string"||t.name.length>xh)return"bad route";if(!Xw.includes(t.role))return"bad route role";if(t.octave!==void 0&&!(Number.isInteger(t.octave)&&t.octave>=-1&&t.octave<=9))return"bad route octave";if(t.transpose!==void 0&&!(Number.isInteger(t.transpose)&&Math.abs(t.transpose)<=Yw))return"bad route transpose";if(t.layer!==void 0&&typeof t.layer!="boolean")return"bad route layer"}return null}return"unknown kind"}const Ld=e=>({id:e.id,source:e.source,note:e.note,velocity:e.velocity,startBeat:e.startBeat,lengthBeats:e.lengthBeats,role:e.role,offsetSec:e.offsetSec,spanBeats:e.spanBeats,gate:e.gate,hit:e.hit,root:e.root,...e.slice===void 0?{}:{slice:e.slice}}),Eh=e=>e.type==="slot"?{type:"slot",id:e.id,beat:e.beat,slot:e.slot}:e.type==="take"?{type:"take",id:e.id,beat:e.beat,take:e.take,lengthBeats:e.lengthBeats,...e.gain===void 0?{}:{gain:e.gain},...e.offsetBeats===void 0?{}:{offsetBeats:e.offsetBeats},...e.peaks===void 0?{}:{peaks:[...e.peaks]},...e.normalize===void 0?{}:{normalize:e.normalize},...e.normalizeDb===void 0?{}:{normalizeDb:e.normalizeDb},...e.fromBeat===void 0?{}:{fromBeat:ta(e.fromBeat)},...e.toBeat===void 0?{}:{toBeat:ta(e.toBeat)},...e.fadeBeats===void 0?{}:{fadeBeats:ta(e.fadeBeats)},...e.reverse===void 0?{}:{reverse:e.reverse}}:e.type==="lap"?{type:"lap",id:e.id,beat:e.beat,lengthBeats:e.lengthBeats}:e.type==="voice"?{type:"voice",id:e.id,beat:e.beat,state:e.state,...e.lengthBeats===void 0?{}:{lengthBeats:e.lengthBeats},...e.pass===void 0?{}:{pass:e.pass},...e.take===void 0?{}:{take:e.take},...e.peaks===void 0?{}:{peaks:[...e.peaks]}}:e.type==="param"?{type:"param",id:e.id,beat:e.beat,param:e.param,value:e.value,...e.label===void 0?{}:{label:e.label},...e.text===void 0?{}:{text:e.text},...e.from===void 0?{}:{from:e.from},...e.glide===void 0?{}:{glide:e.glide}}:{type:"chordPad",id:e.id,beat:e.beat,pad:e.pad},ok=e=>e.type==="sound"?{type:"sound",id:e.id,beat:e.beat,...e.stopped===!0?{stopped:!0}:{}}:e.type!=="note"?Eh(e):{type:"note",id:e.id,beat:e.beat,on:e.on,note:e.note,...e.on?{velocity:e.velocity}:{},...e.on&&e.slice!==void 0?{slice:e.slice}:{},...e.on&&e.name!==void 0?{name:e.name}:{},...e.pattern===!0?{pattern:!0}:{},...e.pattern===!0&&e.form!==void 0?{form:e.form}:{},...e.stopped===!0?{stopped:!0}:{}};function ik(e){if(ak(e))return null;const t=e;return t.kind==="notes"?{v:ft,kind:"notes",source:t.source,events:t.events.map(Ld)}:t.kind==="audition"?{v:ft,kind:"audition",source:t.source,events:t.events.map(Ld),holdSec:t.holdSec}:t.kind==="played"?{v:ft,kind:"played",source:t.source,events:t.events.map(ok)}:t.kind==="controls"?{v:ft,kind:"controls",source:t.source,events:t.events.map(Eh)}:t.kind==="off"?{v:ft,kind:"off",source:t.source,reason:t.reason,...t.atBeat===void 0?{}:{atBeat:t.atBeat}}:t.kind==="release"?{v:ft,kind:"release",source:t.source,ids:[...t.ids]}:{v:ft,kind:"routes",routes:t.routes.map(n=>({source:n.source,name:n.name,role:n.role,...n.octave===void 0?{}:{octave:n.octave},...n.transpose===void 0?{}:{transpose:n.transpose},...n.layer===void 0?{}:{layer:n.layer}}))}}const Th={major:[0,2,4,5,7,9,11],minor:[0,2,3,5,7,8,10]},Lh=e=>(Math.round(e)%12+12)%12,sk=e=>Th[e.mode].map(t=>Lh(e.root+t)),Ch=(e,t)=>Th[t.mode].includes(Lh(e-t.root)),ri=e=>`${fl[e.root]} ${e.mode}`,Nh=/^[0-9a-f]{16}$/;function Lt(e){let t=0;for(const i of e)t+=i.length;let n=2166136261^t,a=2654435769^Math.imul(t,668265261);for(const i of e){const r=new Uint32Array(i.buffer,i.byteOffset,i.length);for(let l=0;l<r.length;l++){const c=r[l];n=Math.imul(n^c,16777619),a=Math.imul(a^c,1540483477),a^=a>>>15}}const o=i=>{let r=i^i>>>16;return r=Math.imul(r,2246822507),r^=r>>>13,r=Math.imul(r,3266489909),r^=r>>>16,(r>>>0).toString(16).padStart(8,"0")};return o(n)+o(a^n)}const rk=/^[a-z0-9]{1,16}$/,Cd=e=>e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");function lk(e){const t="@studio~",n=e.indexOf(t);if(n<0)return null;const a=e.slice(0,n+t.length),o=e.slice(n+t.length),i=o.indexOf("~"),r=i>=0&&rk.test(o.slice(0,i))?o.slice(i+1):o;if(!r||r.includes("~"))return null;const l=new RegExp(`^${Cd(a)}(?:[a-z0-9]{1,16}~)?${Cd(r)}-take-([1-9][0-9]{0,8})\\.f32$`);return c=>{const d=l.exec(c);return d?Number(d[1]):null}}const ck=5e3;function dk(e,t){const n=e.channels*e.frames*4,a=t.filter(c=>c.size===n),o=c=>Number.isFinite(c.modified)&&c.modified>0,i=(c,d)=>Number(d.current)-Number(c.current)||(o(d)?d.modified:0)-(o(c)?c.modified:0);if(e.print)return[...a].sort(i);const r=Date.parse(e.created??"");if(!Number.isFinite(r))return[...a].sort(i);const l=a.filter(c=>!o(c)||c.modified>=r-ck);return l.sort((c,d)=>{const u=o(c)?Math.abs(c.modified-r):Number.POSITIVE_INFINITY,p=o(d)?Math.abs(d.modified-r):Number.POSITIVE_INFINITY;return u-p||Number(d.current)-Number(c.current)}),l.length?l:a.filter(c=>c.current)}const uk=.005,pk=.02,hk=.002;function fk(e){const t=e.sampleRate,n=b=>Math.round(b*e.beatSeconds*t),a=n(e.region.fromBeat),o=n(e.region.toBeat);let i=Math.round(e.startTime*e.contextRate),r=n(e.offsetBeats);const l=e.region.reverse?a+o-e.frames:0,c=e.region.reverse?a+o:e.frames,d=Math.max(a,l);d>r&&(i+=Math.round((d-r)*e.contextRate/t),r=d);const u=Math.ceil((e.now+pk)*e.contextRate);i<u&&(r+=Math.round((u-i)*t/e.contextRate),i=u);const f=Math.min(o,c,n(e.lengthBeats))-r;if(f<hk*t)return null;const m=uk*t,g=Math.min(Math.max(m,e.region.fadeBeats*e.beatSeconds*t),(o-a)/2);return{when:i/e.contextRate,offset:(e.region.reverse?r-l:r)/t,duration:f/t,fade:mk(a-r,o-r,g,f,Math.min(m,f/2)).map(b=>({at:b.at/t,gain:b.gain}))}}function mk(e,t,n,a,o){const i=[{slope:0,base:1},{slope:1/n,base:-e/n},{slope:-1/n,base:t/n},{slope:1/o,base:0},{slope:-1/o,base:a/o}],r=[0,a];for(const[c,d]of i.entries())for(const u of i.slice(c+1)){if(d.slope===u.slope)continue;const p=(u.base-d.base)/(d.slope-u.slope);p>0&&p<a&&r.push(p)}r.sort((c,d)=>c-d);const l=[];for(const c of r){const d=l[l.length-1];if(d&&c-d.at<.001)continue;const u=Math.min(...i.map(p=>p.slope*c+p.base));l.push({at:c,gain:Math.max(0,Math.min(1,u))})}return l}const Fh=-45,pn=-70,Za=-20,Nd=.05,zh=128,gk=1e6,bk=3,yk=.25,vk=.05,wk=.01,kk=10,xk=.1,Lo=e=>10**(e/20),$k={takes:"layer"};function Mk(e,t){return e?.notesIn?.(t,$k)??(()=>{})}function Dh(e){return typeof e=="number"&&Number.isFinite(e)?Math.round(Math.max(pn,Math.min(Za,e))):Fh}const Ak={thresholdDb:Fh,nextVoice:1,voices:[]};function li(e){const t=e&&typeof e=="object"?e:{},n=Array.isArray(t.voices)?t.voices.filter(o=>!!o&&[o.id,o.frames,o.sampleRate,o.channels].every(i=>typeof i=="number"&&Number.isInteger(i)&&i>0)):[];for(const o of n)o.normalizeDb!==void 0&&!(Number.isFinite(o.normalizeDb)&&Math.abs(o.normalizeDb)<=60)&&Reflect.deleteProperty(o,"normalizeDb");for(const o of n)o.created!==void 0&&typeof o.created!="string"&&Reflect.deleteProperty(o,"created"),o.print!==void 0&&!(typeof o.print=="string"&&Nh.test(o.print))&&Reflect.deleteProperty(o,"print");const a=n.reduce((o,i)=>Math.max(o,i.id),0);return{thresholdDb:Dh(t.thresholdDb),nextVoice:Math.max(a+1,typeof t.nextVoice=="number"?Math.floor(t.nextVoice):1),voices:n}}const Rh=e=>`v${e}`;function ms(e){const t=/^v(\d{1,9})$/.exec(e);return t?Number(t[1]):null}const Bh=e=>{const t=e>0?20*Math.log10(e):-120;return Math.round(Math.max(0,Math.min(1,(t+60)/60))*100)/100};function qh(e,t=zh){const n=e[0]?.length??0;if(!n)return[];const a=Math.min(t,n),o=[];for(let i=0;i<a;i++){const r=Math.floor(i*n/a),l=Math.max(r+1,Math.floor((i+1)*n/a));let c=0;for(const d of e)for(let u=r;u<l;u++){const p=Math.abs(d[u]??0);p>c&&(c=p)}o.push(Bh(c))}return o}function Sk(e,t){const n=e[0]?.length??0;let a=0;for(let o=0;o<n;o++)for(const i of e)if(Math.abs(i[o]??0)>=t){a++;break}return a}class Fd{constructor(t,n=zh){this.total=t,this.points=n,this.max=new Float32Array(n)}max;frames=0;add(t){const n=t[0]?.length??0;for(let a=0;a<n;a++){const o=this.frames+a;if(o>=this.total)break;const i=Math.min(this.points-1,Math.floor(o*this.points/this.total));for(const r of t){const l=Math.abs(r[a]??0);l>(this.max[i]??0)&&(this.max[i]=l)}}this.frames=Math.min(this.total,this.frames+n)}values(){const t=this.total>0?Math.floor(this.frames*this.points/this.total):0;return Array.from(this.max.subarray(0,t),Bh)}get fraction(){return this.total>0?this.frames/this.total:0}}class gs{constructor(t){this.deps=t}serial=0;takes=[];jam=null;buffers=new Map;backwards=new Map;cuts=new Map;view={kind:"idle"};job=null;askedAt=0;confirmed=new Map;stats={asked:0,kept:0,quiet:0,played:0,cancelled:0};setThreshold(t){this.deps.state().thresholdDb=Dh(t),this.deps.save(),this.deps.changed()}get voice(){return this.view}get busy(){const t=this.view.kind;return t==="asking"||t==="armed"||t==="recording"}clear(){this.busy||this.view.kind==="saving"||(this.view={kind:"idle"},this.deps.changed())}set(t){this.view=t,this.deps.changed()}message(t){const n=ik(t);n&&(n.kind==="controls"?this.controls(n.events):n.kind==="off"&&this.off(n.atBeat))}controls(t){for(const n of t)n.type==="lap"?this.heardLap(n.beat,n.lengthBeats):n.type==="take"?this.playTake(n):n.type==="voice"&&this.fromLupa(n)}heardLap(t,n){const a=this.jam,o=!!a;!a||t>a.to+n+1e-6||t<a.from-n?this.jam={from:t,to:t+n,lapBeat:t,lengthBeats:n}:(a.to=Math.max(a.to,t+n),t>=a.lapBeat&&(a.lapBeat=t,a.lengthBeats=n)),o||this.deps.changed()}jamming(t){const n=this.jam;return!!n&&t>=n.from-1e-6&&t<n.to-1e-6}jammingNow(){const t=this.beatNow();return t!==null&&this.jamming(t)}loopAt(t){const n=this.jam;if(!n||!this.jamming(t))return null;const a=n.lengthBeats,o=((t-n.lapBeat)%a+a)%a;return{bar:Math.floor(o/4)+1,beat:Math.floor(o%4)+1,bars:Math.max(1,Math.round(a/4))}}beatNow(){try{const t=this.deps.beatNow?.()??null;return t===null||!Number.isFinite(t)?null:t}catch{return null}}ask(){if(this.busy||!this.jammingNow())return!1;const t=this.beatNow()??0;return this.stats.asked++,this.askedAt=this.deps.now(),this.set({kind:"asking"}),this.tell({state:"ask",beat:t})?!0:(this.view.kind==="asking"&&this.set({kind:"failed",text:"Lupa didn't hear. Try again."}),!1)}cancel(){this.busy&&(this.drop(),this.stats.cancelled++,this.tell({state:"cancel",beat:this.beatNow()??0}),this.set({kind:"idle"}))}undo(){const t=this.view;return t.kind!=="added"?!1:this.tell({state:"undo",beat:this.beatNow()??0,take:t.take})}drop(){this.job&&this.deps.cancel(this.job.id),this.job=null}tell(t){try{return this.deps.report({v:ft,kind:"played",events:[{type:"voice",id:`vp-${++this.serial}`,...t}]})}catch{return!1}}fromLupa(t){if(t.state==="armed"&&t.lengthBeats!==void 0)this.armed(t.beat,t.lengthBeats,t.pass??1);else if(t.state==="cancel"){if(!this.busy)return;this.drop(),this.set({kind:"idle"})}else if(t.state==="added"){t.take&&this.confirmed.set(t.take,t.pass??0);const n=this.view;n.kind==="added"&&(!t.take||t.take===n.take)&&this.set({...n,confirmed:!0,...t.pass?{pass:t.pass}:{}})}else if(t.state==="undone"){const n=this.view;n.kind==="added"&&t.take===n.take&&this.set({kind:"undone",pass:n.pass});const a=t.take?ms(t.take):null;if(a!==null)try{this.deps.uncopyFromTakes?.(a)}catch{}}}async armed(t,n,a){if(this.job){if(Math.abs(this.job.beat-t)<1e-6)return;this.drop()}const o=this.view.kind!=="asking"&&!this.jammingNow(),i=gk+ ++this.serial,r={id:i,beat:t,lengthBeats:n,pass:a,started:o,frames:0,parts:[],peaks:new Fd(1),loud:!1,queued:!1,sentAt:0};if(this.job=r,this.set({kind:"armed",beat:t,lengthBeats:n,pass:a,started:o}),!this.deps.micOpen()){const f=await this.deps.openMic?.().catch(()=>!1)??!1;if(this.job!==r)return;if(!f||!this.deps.micOpen()){this.job=null,this.tell({state:"cancel",beat:t}),this.set({kind:"failed",text:"Allow the mic to record a voice pass."});return}}const l=this.deps.sampleRate(),c=this.deps.roundTrip(),d=this.deps.timeAt(t);if(d-this.deps.now()<vk){this.job=null,this.tell({state:"cancel",beat:t}),this.set({kind:"failed",text:"The mic opened too late for that loop. Try again."});return}const u=Math.round((d+c)*l),p=Math.round((this.deps.timeAt(t+n)+c)*l);p<=u||(r.frames=p-u,r.peaks=new Fd(r.frames),r.queued=!0,this.deps.record({id:i,startFrame:u,endFrame:p,channels:this.deps.inputChannels(),gate:Lo(this.deps.state().thresholdDb)}))}tick(){this.dropUnused();const t=this.view,n=this.deps.now();if(t.kind==="asking"&&n-this.askedAt>bk){this.set({kind:"failed",text:"Lupa didn't answer. Try again."});return}const a=this.job;if(a){if(t.kind==="armed"&&a.queued&&n>=this.deps.timeAt(a.beat)){this.set({kind:"recording",beat:a.beat,lengthBeats:a.lengthBeats,pass:a.pass,peaks:[],loud:a.loud});return}t.kind==="recording"&&n-a.sentAt>=yk&&a.parts.length&&(a.sentAt=n,this.tell({state:"recording",beat:a.beat,peaks:t.peaks}))}}level(t){const n=this.job;!n||this.view.kind!=="recording"||n.loud||t>=Lo(this.deps.state().thresholdDb)&&(n.loud=!0,this.set({...this.view,loud:!0}))}owns(t){return t!==void 0&&this.job?.id===t}capture(t){const n=this.job;if(!n||t.id!==n.id)return;if(t.type==="chunk"&&t.channels){n.parts.push(t.channels),n.peaks.add(t.channels);const o=this.view;o.kind==="recording"&&this.set({...o,peaks:n.peaks.values()});return}if(t.type!=="done")return;this.job=null;const a=(t.loudFrames??0)/this.deps.sampleRate();this.finish(n,zd(n.parts),a>=Nd,n.lengthBeats)}async finish(t,n,a,o){const i=qh(n);if(!a||!n[0]?.length){this.stats.quiet++,this.tell({state:"quiet",beat:t.beat}),this.set({kind:"quiet",lengthBeats:t.lengthBeats,peaks:t.peaks.values()});return}this.set({kind:"saving",lengthBeats:t.lengthBeats,pass:t.pass,peaks:t.peaks.values()});const r=await this.keep(t.beat,o,n,i);if(!r){this.set({kind:"failed",text:"Lupa didn't take the voice pass."});return}const l=t.peaks.values(),c=this.confirmed.get(r);this.confirmed.clear();const d=ms(r),u=d===null?void 0:this.deps.state().voices.find(p=>p.id===d);if(u)try{this.deps.copyToTakes?.(u,n,c||t.pass)}catch{}this.set({kind:"added",pass:c||t.pass,take:r,lengthBeats:t.lengthBeats,keptBeats:o,peaks:l,confirmed:c!==void 0})}async keep(t,n,a,o){if(!a[0]?.length)return null;const i=await this.store(a),r={type:"take",id:`lap-${i.id}`,beat:t,take:Rh(i.id),lengthBeats:n,peaks:o,...i.normalizeDb!==void 0?{normalizeDb:i.normalizeDb}:{}},l=this.deps.report({v:ft,kind:"played",events:[r]});return l&&this.stats.kept++,l?r.take:null}async store(t){const n=t[0]?.length??0,a=this.deps.state(),o={id:a.nextVoice++,frames:n,sampleRate:this.deps.sampleRate(),channels:t.length,normalizeDb:Vt(t,this.deps.sampleRate()),created:new Date().toISOString(),print:Lt(t)};a.voices.push(o),this.deps.save();const i=this.deps.storeVoice(o.id,t).catch(()=>!1);return this.buffers.set(o.id,i.then(()=>this.deps.loadVoice(o))),await i,o}async playTake(t){const n=ms(t.take),a=n===null?void 0:this.deps.state().voices.find(b=>b.id===n);if(!a||n===null)return;this.dropUnused();const o=t.offsetBeats??0,i={beat:t.beat,endBeat:t.beat+t.lengthBeats-o,playing:null,cancelled:!1};this.takes.push(i);let r=this.buffers.get(n);r||(r=this.deps.loadVoice(a),this.buffers.set(n,r));const l=await r;if(!l||i.cancelled){this.takes=this.takes.filter(b=>b!==i);return}const c=this.deps.beatSeconds();let d=this.deps.timeAt(t.beat);const u=Zw(t)??this.carriesOn(n,d,t);if(u){const b=u.reverse?this.backwardsOf(n,l):l,h=this.levelOf(t,a,l),y=fk({region:u,lengthBeats:t.lengthBeats,offsetBeats:o,beatSeconds:c,startTime:d,now:this.deps.now(),contextRate:this.deps.sampleRate(),sampleRate:l.sampleRate,frames:l.length});if(!y){this.takes=this.takes.filter(k=>k!==i);return}i.edited=n;const v=this.backwards.get(n);v&&u.reverse&&(v.until=Math.max(v.until,y.when+y.duration)),i.playing=this.deps.play(b,y.when,y.offset,y.duration,h,y.fade),this.stats.played++;return}let p=o*c;const f=this.deps.timeAt(i.endBeat),m=this.deps.now();d<m&&(p+=m-d,d=m);const g=Math.min(f-d,l.duration-p);if(g<=.02){this.takes=this.takes.filter(b=>b!==i);return}i.playing=this.deps.play(l,d,p,g,this.levelOf(t,a,l)),this.stats.played++}levelOf(t,n,a){let o=Math.max(0,Math.min(gr,t.gain??1));if(t.normalize){if(n.normalizeDb===void 0){const i=Array.from({length:a.numberOfChannels},(r,l)=>a.getChannelData(l));n.normalizeDb=Vt(i,a.sampleRate),this.deps.save()}o*=10**(n.normalizeDb/20)}return o}carriesOn(t,n,a){const o=this.cuts.get(t);return o===void 0||!a.offsetBeats||Math.abs(n-o)>xk?null:{fromBeat:0,toBeat:a.lengthBeats,fadeBeats:0,reverse:!1}}backwardsOf(t,n){const a=this.deps.now(),o=this.backwards.get(t)??{audio:this.deps.reversed(n),until:a};return o.until=Math.max(o.until,a),this.backwards.set(t,o),o.audio}dropUnused(){const t=this.deps.now();for(const[n,a]of this.backwards)a.until+kk<t&&this.backwards.delete(n);this.takes.some(n=>n.edited!==void 0)&&(this.takes=this.takes.filter(n=>n.edited===void 0||this.deps.timeAt(n.endBeat)+1>t))}off(t){if(t===void 0){const o=!!this.jam;this.jam=null;const i=this.deps.now();for(const r of this.backwards.values())r.until=Math.min(r.until,i);this.stopped(),o&&this.deps.changed()}const n=t===void 0?void 0:this.deps.timeAt(t),a=[];for(const o of this.takes){if(t!==void 0&&o.endBeat<=t){a.push(o);continue}o.cancelled=!0,o.edited!==void 0&&this.cuts.set(o.edited,n??this.deps.now()),o.playing?.stop(t!==void 0&&o.beat<t?n:void 0)}this.takes=a}stopped(){const t=this.view;if(t.kind==="asking"){this.set({kind:"idle"});return}const n=this.job;if(!n)return;const a=this.deps.now();if(t.kind==="armed"||a<this.deps.timeAt(n.beat)){this.drop(),this.set({kind:"idle"});return}this.drop();const o=zd(n.parts),i=o[0]?.length??0,r=this.deps.sampleRate(),l=Lo(this.deps.state().thresholdDb),c=Sk(o,l)/r>=Nd,d=this.deps.beatSeconds(),u=Math.max(.001,Math.min(n.lengthBeats,i/r/d));this.finish(n,o,c,u)}static fadeSeconds=wk}function zd(e){const t=e[0]?.length??0,n=e.reduce((a,o)=>a+(o[0]?.length??0),0);return Array.from({length:t},(a,o)=>{const i=new Float32Array(n);let r=0;for(const l of e){const c=l[o];c&&(i.set(c,r),r+=c.length)}return i})}const _a=24,yr=100,vr=_a+yr/100,Ph=3,wr=e=>Math.round(e*100)/100+0,Ek=e=>wr(Math.max(-vr,Math.min(vr,Number.isFinite(e)?e:0)));function Oh(e){if(!e||typeof e!="object")return;const{st:t,bpm:n,natural:a}=e;if(!(typeof t!="number"||!Number.isFinite(t)||Math.abs(t)>vr)&&!(typeof n!="number"||!Number.isFinite(n)||n<20||n>300))return wr(t)?{st:wr(t),bpm:n,...a===!0?{natural:a}:{}}:void 0}const kr=(e,t)=>e?.st===t?.st&&e?.bpm===t?.bpm&&e?.natural===t?.natural;function Ih(e){const t=Math.max(-_a,Math.min(_a,Math.round(e)));return{semitones:t+0,cents:Math.round((e-t)*100)+0}}function Li(e,t,n){return n?e.tune?.st??0:e.tune?e.tune.st+12*Math.log2(e.tune.bpm/e.bpm):12*Math.log2(t/e.bpm)}function Tk(e,t,n,a=!1){const o=Ek(t);if(!o)return;const i=e?e.natural===!0:a;return{st:o,bpm:e?.bpm??n,...i?{natural:!0}:{}}}const Dd=[40,84];function Lk(e,t){return e!=="mic"?!1:t?t.main!==null&&t.main>=Dd[0]&&t.main<=Dd[1]:!0}const _h=(e,t)=>`${e>0?"+":e<0?"−":""}${Math.abs(e)} ${t}`,xr=e=>_h(e,"st"),Hh=e=>_h(e,"c");function Rd(e){if(!e)return"as recorded";const{semitones:t,cents:n}=Ih(e.st);return[t?xr(t):"",n?Hh(n):""].filter(Boolean).join(" ")}const jh=e=>(Math.round(e)%12+12)%12,bs=e=>fl[jh(e)]??"",Wh=e=>Math.round((e-Math.round(e))*100)+0;function Ck(e,t,n,a,o=1){if(e.main===null)return{note:"No clear note",detail:"tune it by ear",more:"Chords, drums and noise have no one note. The sliders still work."};const i=e.main+t,r=Wh(i),l=[Math.abs(r)<=Ph?"in tune":`${Math.abs(r)} cents ${r>0?"sharp":"flat"}`];a&&l.push(`${(440*2**((i-69)/12)).toFixed(1)} Hz`),n&&!Ch(Math.round(i),n)&&l.push(`not in ${ri(n)}`);const c=[...new Set(gl(e).map(d=>bs(i+d)))];return{note:a?`${bs(i)}${Math.floor(Math.round(i)/12)-1}`:bs(i),detail:l.join(" · "),more:a?`Exact, from the loop's length${o>1?`: it holds ${o} cycles`:""}.`:c.length>1?`Notes heard: ${c.join(" ")}. Match song moves them all together.`:""}}const gl=e=>e.main===null?[]:e.notes.map(t=>Math.round(t.pitch-(e.main??0)));function Nk(e,t,n){if(e.main===null)return null;const a=e.main+t,o=gl(e),i=e.notes.reduce((l,c)=>l+c.seconds,0)||1;let r=null;for(let l=-12;l<=12;l++){const c=Math.round(a)+l;let d=0;for(const[p,f]of o.entries())Ch(c+f,n)&&(d+=(e.notes[p]?.seconds??0)/i);const u=c-a;(!r||d>r.inside+1e-9||d>r.inside-1e-9&&Math.abs(u)<Math.abs(r.move)-1e-9)&&(r={move:u,inside:d,all:d>1-1e-9})}return r&&{move:r.move,all:r.all}}function Fk(e,t,n){if(e.main===null)return null;const a=e.main+t,o=((n-a)%12+12)%12;return o>6?o-12:o}function zk(e,t,n){const a=Math.round(Math.abs(e.move)*100),o=new Set(gl(t).map(jh)).size>1,i=Math.floor(a/100),r=a%100,l=[i?`${i} semitone${i===1?"":"s"}`:"",r?`${r} cent${r===1?"":"s"}`:""].filter(Boolean),c=a?`Moved ${e.move>0?"up":"down"} ${l.join(" and ")}.`:"Nothing to move.",d=e.all?`${o?"Every note is":"It's"} in ${ri(n)}${a?" now":""}.`:`Most of its notes are in ${ri(n)}: no move puts them all in.`;return`${c} ${d}`}const Dk=e=>sk(e).map(t=>({note:t,name:fl[t]??""})),Rk=.03,Bk=.35;function qk(e,t,n,a){const o=V(e),i=Dn(t,o,e.crossfade??0),r=Math.max(1,o.end-o.start),l=r/n,c=Math.min(Math.round(Rk*a),Math.floor(n/4)),d=Math.ceil(Bk*e.sampleRate),u=d+Math.ceil(c*l),p=u-Math.round(c*l),f=u+r+d,m=i.map(b=>{const h=new Float32Array(f);for(let y=0;y<f;y++)h[y]=b[((y-u)%r+r)%r]??0;return h}),g=12*Math.log2(a/e.sampleRate);return{...e.tune?.natural?{keepFormants:!0,formantSemitones:-g}:{},channels:m,sampleRate:a,from:p,to:u+r,frames:c+n,semitones:Li(e,e.bpm,!1)-g,join:c}}function Pk(e,t){const n=(e[0]?.length??0)-t,a=dh(e,n,0,t);return e.map(o=>{const i=o.slice(t);for(let r=0;r<t;r++){const l=ch((r+1)/t,a);i[n-t+r]=(o[n+r]??0)*l.out+(o[r]??0)*l.in}return i})}const at=10,Uh=e=>({start:e.start,end:e.end,...e.tune?{tune:{...e.tune}}:{}}),an=e=>e===at-1?"0":String(e+1);function Bd(e){const t=/^(?:Digit|Numpad)([0-9])$/.exec(e);if(!t)return null;const n=Number(t[1]);return n===0?at-1:n-1}function je(e){return Array.from({length:at},(t,n)=>{const a=e.snippets?.[n];return a?Uh(a):null})}const ci=e=>e.filter(Boolean).length;function Ok(e){for(let t=0;t<at;t++)if(!e[t])return t;return null}const Ha=(e,t)=>!!e&&!!t&&e.start===t.start&&e.end===t.end;function bl(e,t,n){const a=je({snippets:e});return t>=0&&t<at&&(a[t]=Uh(n)),a}function Ik(e,t){const n=je({snippets:e});return t>=0&&t<at&&(n[t]=null),n}function _k(e,t){const n=Ok(e);return n===null?null:{snippets:bl(e,n,t),slot:n}}const Hk="All 10 snippets are saved. ⇧-click a number to save Start–End over it, or ⌥-click one to clear it.";function jk(e){return ci(e)?je({snippets:e}):void 0}function Wk(e,t){if(!Array.isArray(t))return;const n=Tn(e,"off"),a=Array.from({length:at},(o,i)=>{const r=t[i];if(!r||typeof r!="object")return null;const l=r.start,c=r.end;if(typeof l!="number"||typeof c!="number"||!Number.isFinite(l)||!Number.isFinite(c))return null;const d=Math.round(l),u=Math.round(c);if(d<0||u>e.frames||u-d<n)return null;const p=Oh(r.tune);return{start:d,end:u,...p?{tune:p}:{}}});return ci(a)?a:void 0}const da=500,Uk=2;function rn(e){return Math.round(e*10)/10}function yl(e){return Number.isFinite(e)?rn(Math.max(-da,Math.min(da,e))):0}function Vh(e,t,n){return yl(e+t*(n?10:1))}function vl(e){const t=rn(e);if(t===0)return"0 ms";const n=Math.abs(t),a=Number.isInteger(n)?String(n):n.toFixed(1);return`${t<0?"−":"+"}${a} ms`}function Vk(e,t){return Math.round(e/1e3*t)}function Gk(e,t,n){const a=Vk(t,n);return a===0?e:e.map(o=>{const i=new Float32Array(o.length);return a<0?i.set(o.subarray(Math.min(o.length,-a)),0):a<o.length&&i.set(o.subarray(0,o.length-a),a),i})}function Kk(e,t){if(e.source!=="mic"||t.roundTripMs===null||e.timingNoteOff)return null;const n=rn(t.roundTripMs+t.nudgeMs),a=e.tripMs===void 0||e.tripEstimate===!0,o=rn(e.tripMs??t.estimateMs),i=e.shiftMs??0,r=rn(n-(o-i));return Math.abs(r)<=Uk?null:{usedMs:o,estimate:a,nowMs:n,lateMs:r,matchMs:yl(i-r)}}const Yk={mic:"Mic",master:"Master",file:"File",computer:"Computer",lupa:"From LUPA"};function Gh(e){return Ci(e)==="computer"?"unknown":null}const di=24,pa=40;function Ci(e){return e.source??(e.name===`Master ${e.id}`?"master":"mic")}function Ue(e){return e.snap??sw}function Xk(e,t){e.source??=Ci(e);const n=t.replace(/\s+/g," ").trim().slice(0,pa);return!n||n===`Take ${e.id}`?e.name=void 0:e.name=n,e.name}const na={bars:2,monitor:!1,roundTripMs:null,nudgeMs:0,takes:[],selected:null,nextId:1,master:1,source:"mic",input:null,countIn:Zp,cue:Jp,click:!0,lupa:Ak};function we(e){return e.name??`Take ${e.id}`}const Kh=new Set([1,2,4,8]);function Qk(e,t){return typeof e!="number"||!Number.isFinite(e)?null:Kh.has(e)||(t==="file"||t==="lupa")&&Number.isInteger(e)&&e>=1&&e<=ni?e:null}function Ja(e){const t=e&&typeof e=="object"?e:{},n=(l,c,d)=>typeof l=="number"&&Number.isFinite(l)&&l>=c&&l<=d?l:null,a=Array.isArray(t.takes)?t.takes.flatMap(l=>{const c=l&&typeof l=="object"?l:{},d=n(c.id,1,1e9),u=Qk(c.bars,c.source),p=n(c.bpm,20,300),f=n(c.sampleRate,8e3,192e3),m=n(c.channels,1,2),g=n(c.frames,0,1e9);if(d===null||u===null||p===null||f===null||m===null||g===null)return[];if(c.saved!==!0)return[];const b=typeof c.name=="string"&&c.name.trim()?c.name.trim().slice(0,pa):void 0,h={id:d,bars:u,bpm:p,sampleRate:f,channels:m,frames:g,created:String(c.created??""),saved:!0,...b?{name:b}:{}};(c.source==="mic"||c.source==="master"||c.source==="file"||c.source==="computer"||c.source==="lupa")&&(h.source=c.source);const y=cw(h,c.region);y&&(h.region=y),typeof c.snap=="string"&&vn.includes(c.snap)&&(h.snap=c.snap);const v=Wk(h,c.snippets);v&&(h.snippets=v);const k=Ie(c.crossfade);k&&(h.crossfade=k);const A=Lw(c.normalize);A&&(h.normalize=A);const L=Oh(c.tune);L&&(h.tune=L),typeof c.natural=="boolean"&&(h.natural=c.natural);const x=n(c.levelDb,-di,di);x&&(h.levelDb=x);const w=n(c.shiftMs,-da,da);w&&(h.shiftMs=w);const M=n(c.fromVoice,1,1e9);M!==null&&(h.fromVoice=Math.floor(M));const S=n(c.tripMs,0,2e3);return S!==null&&(h.tripMs=S),c.tripEstimate===!0&&(h.tripEstimate=!0),c.timingNoteOff===!0&&(h.timingNoteOff=!0),typeof c.print=="string"&&Nh.test(c.print)&&(h.print=c.print),[h]}):[],o=n(t.bars,1,8),i=n(t.selected,1,1e9),r=Math.max(n(t.nextId,1,1e9)??1,...a.map(l=>l.id+1));return{bars:o!==null&&Kh.has(o)?o:na.bars,monitor:typeof t.monitor=="boolean"?t.monitor:na.monitor,roundTripMs:n(t.roundTripMs,0,1e3),nudgeMs:n(t.nudgeMs,-10,10)??0,takes:a,selected:i!==null&&a.some(l=>l.id===i)?i:t.selected===null&&a.at(-1)?.source==="lupa"?null:a.at(-1)?.id??null,nextId:r,master:n(t.master,0,1)??na.master,source:t.source==="master"||t.source==="computer"?t.source:"mic",input:Zk(t.input),countIn:zv(t.countIn),cue:Dv(t.cue),click:t.click!==!1,lupa:li(t.lupa),...t.fx&&typeof t.fx=="object"?{fx:t.fx}:{}}}function Zk(e){if(!e||typeof e!="object"||Array.isArray(e))return null;const t=e,n=typeof t.id=="string"?t.id.slice(0,200):"",a=typeof t.label=="string"?t.label.replace(/\s+/g," ").trim().slice(0,80):"";return n&&n!=="default"?{id:n,label:a||"Input"}:null}function Jk(e,t=Ni()){try{const n=t?.getItem(e);return n?Ja(JSON.parse(n)):{...na,takes:[],lupa:li(null)}}catch{return{...na,takes:[],lupa:li(null)}}}const Yh="lucy.calibration.v1",$r=e=>e.roundTripMs!==null||e.nudgeMs!==0;function e1(e,t=Ni()){try{const n=t?.getItem(Yh),a=n?Ja(JSON.parse(n)):null;a&&$r(a)?(e.roundTripMs=a.roundTripMs,e.nudgeMs=a.nudgeMs):$r(e)&&Xh(e,t)}catch{}return e}function Xh(e,t=Ni()){if($r(e))try{t?.setItem(Yh,JSON.stringify({roundTripMs:e.roundTripMs,nudgeMs:e.nudgeMs}))}catch{}}function t1(e,t){const n=`${t}-take-`;let a=0;for(const o of e){if(!o.startsWith(n))continue;const i=/^([1-9][0-9]{0,8})\.f32$/.exec(o.slice(n.length));i&&(a=Math.max(a,Number(i[1])))}return a}function n1(e,t,n=Ni()){try{n?.setItem(e,JSON.stringify(t))}catch{}}function Ni(){try{return globalThis.localStorage??null}catch{return null}}function a1(e,t){return(e??"").replace(/\s+/g," ").trim().slice(0,60)||we(t)}function Qh(e,t){return{name:we(e),sampleRate:t.sampleRate,channels:t.channels,...t.bars!==void 0?{bars:t.bars}:{},bpm:t.bpm,...Gh(e)?{rights:"unknown"}:{}}}class o1{constructor(t,n){this.state=t,this.removeFile=n}pending=new Map;delete(t){const n=this.state.takes.findIndex(o=>o.id===t),a=this.state.takes[n];return a?(this.pending.set(t,{meta:a,index:n,selected:this.state.selected===t}),this.state.takes.splice(n,1),this.state.selected===t&&(this.state.selected=null),!0):!1}undo(t){const n=this.pending.get(t);return n?(this.pending.delete(t),this.state.takes.some(a=>a.id===t)||this.state.takes.splice(Math.min(n.index,this.state.takes.length),0,n.meta),n.selected&&(this.state.selected=t),n.meta):null}async settle(t){this.pending.delete(t)&&await this.removeFile(t)}get held(){return[...this.pending.keys()]}}function _n(e,t){return`${e}-take-${t}.f32`}function Zh(e){return e.channels*e.frames*4}class Jh{constructor(t,n={}){this.prefix=t,this.options=n}memory=new Map;elsewhere=new Set;dir=null;epoch=0;ready=Promise.resolve();adopt(t,n){return t===this.prefix||!n.length?this.ready:(this.ready=(async()=>{const a=await this.folder();if(a)for(const o of n){try{await a.getFileHandle(_n(this.prefix,o));continue}catch{}try{const i=await(await a.getFileHandle(_n(t,o))).getFile();await ys(a,_n(this.prefix,o),[await i.arrayBuffer()])}catch{}}})(),this.ready)}async highestOnDisk(){await this.ready;const t=await this.folder();if(!t)return 0;try{return t1(await qd(t),this.prefix)}catch{return 0}}folder(){return this.dir??=(async()=>{try{const t=await navigator.storage?.getDirectory?.();return t?await t.getDirectoryHandle("lucy",{create:!0}):null}catch{return null}})(),this.dir}forget(){this.epoch++,this.memory.clear(),this.elsewhere.clear()}async save(t,n){return await this.store(t,n)==="saved"}async store(t,n){this.memory.set(t,{channels:n}),this.elsewhere.delete(t),await this.ready;const a=await this.folder();if(!a)return"unavailable";try{return await ys(a,_n(this.prefix,t),n)?"saved":"unavailable"}catch(o){return o?.name==="QuotaExceededError"?"full":"unavailable"}}async load(t){const n=r=>r.length===t.channels&&r.every(l=>l.length===t.frames),a=this.memory.get(t.id);if(a&&n(a.channels)){if(!t.print)return this.stamp(t,a);if(a.print??=Lt(a.channels),a.print===t.print)return a.channels}const o=this.epoch;await this.ready;const i=await this.folder();if(!i)return null;try{const r=await this.find(i,t);if(!r)return null;const l={channels:r.channels,print:r.print};return o===this.epoch&&this.memory.set(t.id,l),this.stamp(t,l)}catch{return null}}stamp(t,n){return t.print||(n.print??=Lt(n.channels),t.print=n.print,this.options.stamped?.(t)),n.channels}async find(t,n){const a=_n(this.prefix,n.id),o=Zh(n),i=await Pd(t,a),r=async u=>{const p=await(await t.getFileHandle(u)).getFile();if(p.size!==o)return null;const f=new Float32Array(await p.arrayBuffer());return{channels:Array.from({length:n.channels},(g,b)=>f.slice(b*n.frames,(b+1)*n.frames)),print:Lt([f])}},l=lk(this.prefix);if(i&&i.size===o&&(n.print||!l)){const u=await r(a);if(u&&(!n.print||u.print===n.print))return this.elsewhere.delete(n.id),u}if(!l)return null;const c=i?[{...i,name:a,current:!0}]:[];for(const u of await qd(t).catch(()=>[])){if(u===a||l(u)!==n.id)continue;const p=await Pd(t,u);p&&c.push({...p,name:u,current:!1})}const d=dk({channels:n.channels,frames:n.frames,created:n.created??"",print:n.print},c).filter(u=>!(n.print&&u.current));for(const u of d){const p=await r(u.name);if(!(!p||n.print&&p.print!==n.print)){if(u.current)return this.elsewhere.delete(n.id),p;if(i)this.elsewhere.add(n.id);else try{await ys(t,a,p.channels)}catch{}return p}}return null}async remove(t){if(this.memory.delete(t),await this.ready,this.elsewhere.delete(t))return;const n=await this.folder();try{await n?.removeEntry(_n(this.prefix,t))}catch{}}}async function qd(e){const t=[];for await(const n of e.keys())t.push(n);return t}async function Pd(e,t){try{const n=await(await e.getFileHandle(t)).getFile();return{size:n.size,modified:Number(n.lastModified)||0}}catch{return null}}async function ys(e,t,n){const o=await(await e.getFileHandle(t,{create:!0})).createWritable?.();if(!o)return!1;for(const i of n)await o.write(i);return await o.close(),!0}function i1(e,t,n=!1){const a=e[0]?.length??0,o=e.length,i=a*o*4,r=n&&a>0?68:0,l=new DataView(new ArrayBuffer(44+i+r)),c=(u,p)=>{for(let f=0;f<p.length;f++)l.setUint8(u+f,p.charCodeAt(f))};c(0,"RIFF"),l.setUint32(4,36+i+r,!0),c(8,"WAVE"),c(12,"fmt "),l.setUint32(16,16,!0),l.setUint16(20,3,!0),l.setUint16(22,o,!0),l.setUint32(24,t,!0),l.setUint32(28,t*o*4,!0),l.setUint16(32,o*4,!0),l.setUint16(34,32,!0),c(36,"data"),l.setUint32(40,i,!0);let d=44;for(let u=0;u<a;u++)for(let p=0;p<o;p++)l.setFloat32(d,e[p]?.[u]??0,!0),d+=4;if(r){c(d,"smpl"),l.setUint32(d+4,r-8,!0);const u=d+8;l.setUint32(u+8,Math.round(1e9/t),!0),l.setUint32(u+12,60,!0),l.setUint32(u+28,1,!0),l.setUint32(u+36+12,a-1,!0),l.setUint32(u+36+8,0,!0)}return new Uint8Array(l.buffer)}const wl="netcomposer.lucy",ui=1;function s1(e){const{roundTripMs:t,nudgeMs:n,...a}=Ja(JSON.parse(JSON.stringify(e)));return{format:wl,v:ui,...a,fx:Ei(a.fx)}}function r1(e,t){const n=l1(t);return{...n,roundTripMs:e.roundTripMs,nudgeMs:e.nudgeMs,nextId:Math.max(n.nextId,e.nextId)}}function l1(e){if(!e||typeof e!="object"||Array.isArray(e))throw new Error("Not a LUCY preset: expected an object.");const t=e;if(t.format!==void 0&&t.format!==wl)throw new Error(`Not a LUCY preset: format ${String(t.format)}.`);if(t.v!==void 0){if(typeof t.v!="number"||!Number.isInteger(t.v)||t.v<0)throw new Error("Not a LUCY preset: bad version.");if(t.v>ui)throw new Error(`LUCY preset v${t.v} is newer than this LUCY (v${ui}).`)}if(!Array.isArray(t.takes)||typeof t.bars!="number")throw new Error("Not a LUCY preset: no takes or length.");const n=Ja(t);return{...n,fx:Ei(n.fx)}}function c1(e){return e.replace(/[\\/]/g,"~")}function d1(e,t=Qa()){const n=dd("lucy.state",t),a=dd("lucy",t),o=typeof e?.storageKey=="function"?e.storageKey.bind(e):null;return o?{state:o("lucy.state"),files:c1(o("lucy")),legacyState:n,legacyFiles:a}:{state:n,files:a,legacyState:n,legacyFiles:a}}function u1(e,t,n=!0){if(!n||!t||e.state===e.legacyState)return null;try{if(t.getItem(e.state)!==null)return null;const a=t.getItem(e.legacyState);let o={...na,takes:[],lupa:li(null)};if(a)try{o=Ja(JSON.parse(a))}catch{}return t.setItem(e.state,JSON.stringify(o)),a?o.takes.map(i=>i.id):null}catch{return null}}const p1=50,Od=(e,t)=>e.start===t.start&&e.end===t.end,vs=e=>({start:e.start,end:e.end});class h1{constructor(t=p1){this.depth=t}takes=new Map;of(t){let n=this.takes.get(t);return n||(n={undo:[],redo:[]},this.takes.set(t,n)),n}record(t,n,a,o="move",i,r){const l=!!r&&!kr(r.before,r.after);if(Od(n,a)&&!l)return;const c=this.of(t);c.redo.length=0;const d=c.undo.at(-1);if(o==="held"&&d?.key&&!d.recall&&!!d.tune==!!r){d.after=vs(a),d.tune&&r&&(d.tune={before:d.tune.before,after:r.after}),Od(d.before,d.after)&&(!d.tune||kr(d.tune.before,d.tune.after))&&c.undo.pop();return}const u={before:vs(n),after:vs(a)};o!=="move"&&(u.key=!0),i&&(u.recall={...i}),l&&r&&(u.tune={...r}),c.undo.push(u),c.undo.length>this.depth&&c.undo.splice(0,c.undo.length-this.depth)}close(t){const n=this.takes.get(t)?.undo.at(-1);n&&(n.key=!1)}peek(t){return this.takes.get(t)?.undo.at(-1)??null}undo(t){const n=this.takes.get(t),a=n?.undo.pop();return!n||!a?null:(a.key=!1,n.redo.push(a),a)}redo(t){const n=this.takes.get(t),a=n?.redo.pop();return!n||!a?null:(n.undo.push(a),a)}count(t){const n=this.takes.get(t);return{undo:n?.undo.length??0,redo:n?.redo.length??0}}clear(t){this.takes.delete(t)}clearAll(){this.takes.clear()}}function Fi(e){const t=e.before.start!==e.after.start,n=e.before.end!==e.after.end;return!t&&!n?"none":t&&n?"both":t?"start":"end"}function f1(e,t,n){return!!t.recall&&!!n&&n.id===e&&n.slot===t.recall.slot}function ef(e,t,n,a=!1){const o=n==="undo"?t.before:t.after,i=n==="undo"?t.after:t.before,r=Fi(t),l=t.tune,[c,d]=n==="undo"?[l?.before,l?.after]:[l?.after,l?.before],[u,p]=[c,d].map(v=>v?.natural?"on":"off");if(c&&d&&c.st===d.st&&u!==p&&r==="none"&&!a)return`Keep voice natural ${n==="undo"?"back":"again"} ${u} · was ${p}`;const f=l?`Tune ${n==="undo"?"back to":"again at"} ${Rd(c)}`:"";if(r==="none"){const v=`${f} · was ${Rd(d)}`;return a&&t.recall?`Snippet ${an(t.recall.slot)} cancelled · ${v}`:v}const m=r!=="end"&&Ge(e,o.start)===Ge(e,i.start)||r!=="start"&&Ge(e,o.end)===Ge(e,i.end),g=v=>m?`${(v/e.sampleRate*1e3).toFixed(2)} ms`:Ge(e,v),b=n==="undo"?"back to":"again at",h=r==="both"?`Start and End ${b} ${g(o.start)}–${g(o.end)} · was ${g(i.start)}–${g(i.end)}`:r==="start"?`Start ${b} ${g(o.start)} · was ${g(i.start)}`:`End ${b} ${g(o.end)} · was ${g(i.end)}`,y=f?`${h} · ${f}`:h;return a&&t.recall?`Snippet ${an(t.recall.slot)} cancelled · ${y}`:y}function m1(e){return e?`${e} step${e===1?"":"s"} to undo`:""}const g1="audio/*,.wav,.mp3,.m4a,.aac,.ogg,.oga,.flac,.aif,.aiff,.webm",Id="WAV · AIFF · FLAC · MP3 · M4A · AAC · OGG · WebM",Gn=8,b1=40,y1=240,v1=/\.(wav|mp3|m4a|aac|ogg|oga|flac|aif|aiff|webm)$/i;function _d(e){return e.type.startsWith("audio/")||v1.test(e.name)}function w1(e){const t=e.filter(n=>n.kind==="file");return t.length?t.some(n=>n.type.startsWith("audio/"))?"audio":t.every(n=>n.type!=="")?"other":"unknown":"none"}function k1(e){return e.replace(/\.[^./\\]{1,5}$/,"").replace(/\s+/g," ").trim().slice(0,pa).trim()||void 0}function x1(e){const t=e.replace(/\.[^./\\]{1,5}$/,""),n=r=>Number.isFinite(r)&&r>=b1&&r<=y1,o=[...t.matchAll(/(\d{2,3}(?:\.\d+)?)\s*bpm\b/gi)].map(r=>Number(r[1])).find(n);if(o!==void 0)return o;const i=t.split(/[\s_\-.()[\]]+/).filter(r=>/^\d{2,3}$/.test(r)).map(Number);for(let r=i.length-1;r>=0;r--)if(n(i[r]))return i[r];return null}const tf=3e7,$1=e=>Math.round(e/1e6),Mr=(e,t,n)=>`${e} ${t?"are":"is"} large: ${t?"they use":"it uses"} ${$1(n)} MB of this browser's storage and memory.`;function M1(e){return e>tf?Mr("This take",!1,e):""}function A1(e){const t=e.filter(o=>o.bytes>tf);if(!t.length)return"";const n=t.reduce((o,i)=>o+i.bytes,0),a=t.map(o=>o.id).join(", ");return t.length===1?Mr(`Take ${a}`,!1,n):Mr(`Takes ${a}`,!0,n)}function S1(e,t,n){const a=d=>Math.round(d*4*Ae(n)*t),o=a(1);let i=Math.min(ni,Math.max(1,Math.ceil(e/o)));for(;i>1&&a(i-1)>=e;)i--;for(;i<ni&&a(i)<e;)i++;const r=a(i),l=e>r;if(l)return{bars:i,frames:r,trimmed:l,loopBars:i};const c=Math.max(1,Math.round(e/o));return c>=i?{bars:i,frames:r,trimmed:l,loopBars:i}:{bars:i,frames:r,trimmed:l,region:{start:0,end:a(c)},loopBars:c}}function E1(e,t){const n=e/t;if(n<60)return`${n.toFixed(1)} s`;const a=Math.floor(n/60);return`${a}:${String(Math.round(n-a*60)).padStart(2,"0")}`}function T1(e){const t=`${e.fit.loopBars} bar${e.fit.loopBars===1?"":"s"}`,n=`${Math.round(e.bpm*10)/10} BPM${e.fromName?" (from its name)":""}`,a=e.fit.trimmed?`, cut at ${e.fit.bars} bars`:"",o=e.saved?"":" Kept until you reload: this browser has no file storage here.",i=M1(e.bytes??0);return`${e.fileName} is take ${e.id}: ${e.seconds}, looped as ${t} at ${n}${a}.${i?` ${i}`:""}${o}`}function L1(e){return`Couldn't read ${e}: not an audio file this browser can decode. A WAV or FLAC copy will load.`}const za="http://www.w3.org/2000/svg";function C1(e){const t=o=>`${Number.isInteger(o)?o:o.toFixed(1)} ms`,n=e.estimate?`the ${t(e.usedMs)} estimate`:t(e.usedMs),a=Math.abs(e.lateMs);return`Recorded with ${n}; this setup measures ${t(e.nowMs)}. It plays ${t(a)} ${e.lateMs>0?"late":"early"}.`}function D(e,t,n={},...a){const o=document.createElement(e);t&&(o.className=t);for(const[i,r]of Object.entries(n))o.setAttribute(i,r);return o.append(...a),o}function he(e,t){e.textContent!==t&&(e.textContent=t)}function Ne(e,t,n){n===null?e.hasAttribute(t)&&e.removeAttribute(t):e.getAttribute(t)!==n&&e.setAttribute(t,n)}function Hn(e,t,n){Ne(e,`data-${t}`,n?"true":null)}function Hd(){const e=document.createElementNS(za,"svg");e.setAttribute("class","lucy-wave-svg"),e.setAttribute("viewBox",`0 -1 ${Ti} 2`),e.setAttribute("preserveAspectRatio","none"),e.setAttribute("aria-hidden","true");const t=i=>{const r=document.createElementNS(za,"path");return r.setAttribute("class",i),e.append(r),r},n=t("lucy-wave-beats"),a=t("lucy-wave-bars"),o=t("lucy-wave-env");return{svg:e,beats:n,bars:a,env:o}}function N1(){const e=document.createElementNS(za,"svg");e.setAttribute("class","lucy-take-play-icon"),e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("aria-hidden","true");const t=document.createElementNS(za,"path");t.setAttribute("class","lucy-icon-play"),t.setAttribute("d","M7 5 L19 12 L7 19 Z");const n=document.createElementNS(za,"path");return n.setAttribute("class","lucy-icon-stop"),n.setAttribute("d","M6 6 H18 V18 H6 Z"),e.append(t,n),e}function ws(e){return e.map(t=>`M${Math.round(t*Ti*100)/100} -1V1`).join("")}class F1{constructor(t){this.on=t,this.el=D("div","lucy-takes"),this.list=D("div","lucy-take-list",{role:"list"});const n=D("button","nc-page-action",{type:"button","data-lucy-action":"load file"},"Load file");n.addEventListener("click",()=>this.on.load()),U("action:load file",n),this.loadCount=D("span","lucy-load-count");const a=D("div","lucy-load-row");a.append(n,this.loadCount),this.emptyLine=D("button","lucy-takes-empty",{type:"button"}),this.emptyLine.addEventListener("click",()=>this.on.load()),U("takes:empty",this.emptyLine),this.emptyLine.append(D("span","lucy-takes-empty-line lucy-for-mouse",{},"Drop an audio file here, or click to choose one."),D("span","lucy-takes-empty-line lucy-for-touch",{},"Tap to choose an audio file."),D("span","lucy-takes-empty-sub"),D("span","lucy-takes-empty-hint",{},Id)),this.slot=D("div","lucy-drop-slot",{"aria-hidden":"true"}),this.slot.append(D("span","lucy-drop-title"),D("span","lucy-drop-sub")),this.slot.hidden=!0,this.el.append(a,this.slot,this.emptyLine,this.list),document.addEventListener("pointerdown",o=>{this.openMenu&&!this.openMenu.root.querySelector(".lucy-take-more-wrap")?.contains(o.target)&&this.closeMenu()})}el;list;emptyLine;loadCount;slot;cards=new Map;live=null;openMenu=null;render(t){this.renderLive(t.live);const n=!t.takes.length&&!t.live,a=t.takes.length;if(he(this.loadCount,a?`or drop audio here · ${a} take${a===1?"":"s"} in this browser`:"No takes yet"),this.renderSlot(t),this.emptyLine.hidden=!n||!!t.drop,n){const r=this.emptyLine.querySelector(".lucy-takes-empty-sub");r&&he(r,`It becomes a take on the bar grid at ${t.tempo}, kept in this browser. ${t.hint}`)}const o=new Set;let i=this.live?.root??null;for(const r of t.takes){o.add(r.id);let l=this.cards.get(r.id);l||(l=this.create(r),this.cards.set(r.id,l)),this.update(l,r,t),(i?i.nextElementSibling:this.list.firstElementChild)!==l.root&&(i?i.after(l.root):this.list.prepend(l.root)),i=l.root}for(const[r,l]of this.cards)o.has(r)||(this.openMenu===l&&(this.openMenu=null),l.root.remove(),this.cards.delete(r))}renderSlot(t){const n=t.drop;if(this.slot.hidden=!n,!n)return;Ne(this.slot,"data-kind",n.kind==="other"?"other":"audio");const a=this.slot.querySelector(".lucy-drop-title"),o=this.slot.querySelector(".lucy-drop-sub");if(!a||!o)return;if(n.kind==="other"){he(a,"Not an audio file"),he(o,`LUCY loads ${Id.split(" · ").join(", ")}.`);return}const i=Math.min(n.count,Gn);he(a,i<=1?`Drop to load it as Take ${n.next}`:`Drop to load ${n.count>Gn?`the first ${i}`:`all ${i}`} as Takes ${n.next} to ${n.next+i-1}`),he(o,`${i<=1?"1 audio file. It lands":`${i} audio files. They land`} here, on the bar grid at ${n.bpm} BPM, kept in this browser.`)}setPlayhead(t,n){for(const a of this.cards.values()){const o=a.id===t&&n>=0;if(o){const i=n.toFixed(4);a.wave.style.getPropertyValue("--lucy-at")!==i&&a.wave.style.setProperty("--lucy-at",i)}Hn(a.wave,"head",o)}}card(t){return this.cards.get(t)?.root}renderLive(t){if(!t){this.live?.root.remove(),this.live=null;return}if(!this.live){const i=D("span","lucy-take-live-label",{"aria-live":"polite"}),r=D("button","nc-page-action lucy-take-action",{type:"button"},"Cancel");r.addEventListener("click",()=>this.on.cancelRecording()),U("take:cancel",r,r);const{svg:l,bars:c,env:d}=Hd(),u=D("span","lucy-take-count",{"aria-hidden":"true",hidden:""}),p=D("div","lucy-take-wave",{"data-live":"true"},l,u),f=D("span","lucy-take-name lucy-take-name-live",{},"New take"),m=D("article","lucy-take",{"data-live":"true",role:"listitem","aria-label":"Recording"},D("div","lucy-take-hd",{},f,i,D("div","lucy-take-actions",{},r)),p);U("take:recording",i),this.list.prepend(m),this.live={root:m,label:i,count:u,env:d,bars:c,drawn:""}}he(this.live.label,t.label);const n=t.count??null;this.live.count.hidden=n===null,he(this.live.count,n===null?"":String(n));const a=t.bars.join(",");this.live.bars.dataset.key!==a&&(this.live.bars.dataset.key=a,this.live.bars.setAttribute("d",ws(t.bars)));const o=t.peaks?`${t.filled}`:"";o!==this.live.drawn&&(this.live.drawn=o,this.live.env.setAttribute("d",t.peaks?fd(t.peaks,t.filled):"")),this.list.firstElementChild!==this.live.root&&this.list.prepend(this.live.root)}create(t){const n=t.id,a=D("h3","lucy-take-name",{tabindex:"0"}),o=D("span","lucy-take-region nc-readout"),i=(q,de)=>{const dt=D("button","nc-page-action lucy-take-action",{type:"button","data-take-action":de},q);return U(`take:${de}`,dt,dt),dt},r=D("button","lucy-take-play",{type:"button","data-take-action":"play","aria-label":"Play","aria-pressed":"false"},N1());U("take:play",r,r);const l=D("span","lucy-take-source");U("take:source",l);const c=D("span","lucy-take-source lucy-take-rights");U("take:rights",c);const d=i("Send to Sampler","send"),u=D("button","nc-page-action lucy-take-action lucy-take-more",{type:"button","aria-haspopup":"menu","aria-expanded":"false","aria-label":"More actions","data-take-action":"more"},"⋯");U("take:more",u,u);const p=i("↶ Undo","undo");p.setAttribute("aria-label","Undo the last Start or End move"),p.hidden=!0;const f=D("button","lucy-take-menu-item",{type:"button",role:"menuitem","data-take-action":"download"},"Download WAV"),m=D("button","lucy-take-menu-item",{type:"button",role:"menuitem","data-take-action":"delete"},"Delete");U("take:download",f,f),U("take:delete",m,m);const g=D("div","lucy-take-menu",{role:"menu"},f,m);g.hidden=!0;const b=D("div","lucy-take-actions",{},d,p,D("span","lucy-take-more-wrap",{},u,g)),{svg:h,env:y}=Hd(),v=q=>{const de=D("div","lucy-take-marker",{role:"slider",tabindex:"0","data-marker":q,"aria-orientation":"horizontal"});return U(`take:${q}`,de,de),de},k={start:v("start"),end:v("end")},A=D("span","lucy-take-wave-empty"),L=D("div","lucy-take-barnums",{"aria-hidden":"true"}),x=D("div","lucy-take-wave",{role:"group"},L,h,D("div","lucy-take-dim",{"data-side":"start"}),D("div","lucy-take-dim",{"data-side":"end"}),D("div","lucy-take-playhead",{"aria-hidden":"true"},D("span","lucy-take-playhead-line")),k.start,k.end,A);x.style.setProperty("--lucy-at","-1"),x.tabIndex=0,x.dataset.lucyEdit="",U("take:wave",x);const w=q=>{const de=D("span","lucy-take-fact",{"data-fact":q});return U(`take:fact:${q}`,de),de},M={bars:w("bars"),secs:w("secs"),bpm:w("bpm"),chans:w("chans"),rate:w("rate"),when:w("when")},S=D("span","lucy-take-snap-label",{id:`lucy-snap-${n}`},"Snap"),F=D("span","nc-choice-row lucy-take-snap",{role:"radiogroup","aria-labelledby":`lucy-snap-${n}`});for(const q of vn){const de=D("button","nc-choice lucy-take-snap-opt",{type:"button",role:"radio","data-snap":q,"aria-checked":"false",tabindex:"-1"},To[q]);de.addEventListener("click",()=>this.on.setSnap(n,q)),F.append(de)}F.addEventListener("keydown",q=>{const de=q.key==="ArrowRight"||q.key==="ArrowDown"?1:q.key==="ArrowLeft"||q.key==="ArrowUp"?-1:0;if(!de)return;q.preventDefault();const dt=vn.indexOf(Ue(tt.meta)),Dt=vn[(dt+de+vn.length)%vn.length]??"beat";this.on.setSnap(n,Dt),F.querySelector(`[data-snap="${Dt}"]`)?.focus()}),U("take:snap",S,F);const R=D("span","lucy-take-snap-label",{id:`lucy-norm-${n}`},"Normalize"),X=jr({checked:t.normalize?.on===!0,labelledBy:`lucy-norm-${n}`,onChange:q=>this.on.setNormalize(n,q)});X.el.classList.add("lucy-take-norm");const B=D("span","lucy-take-norm-gain");U("take:normalize",R,X.el),U("take:normalize-gain",B);const P=D("span","lucy-take-snap-label",{id:`lucy-timing-${n}`},"Timing"),j=q=>{const de=D("button","lucy-take-timing-step",{type:"button","aria-label":q<0?"Earlier":"Later","aria-describedby":`lucy-timing-${n}`},q<0?"◀":"▶");return de.addEventListener("click",dt=>this.on.setShift(n,Vh(tt.meta.shiftMs??0,q,dt.shiftKey))),de},Z=j(-1),te=j(1),O=D("span","lucy-take-timing-value",{"aria-live":"polite"},"0 ms");O.addEventListener("dblclick",()=>this.on.setShift(n,0)),U("take:timing",P,Z,te,O);const H=D("span","lucy-take-timing-text"),se=D("button","lucy-take-timing-match",{type:"button"},"Match calibration");se.addEventListener("click",()=>this.on.matchTiming(n));const J=D("button","lucy-take-timing-quiet",{type:"button"},"Not now");J.addEventListener("click",()=>this.on.dismissTiming(n));const oe=D("button","lucy-take-timing-quiet",{type:"button"},"Undo");oe.addEventListener("click",()=>this.on.undoTiming(n));const Ze=D("div","lucy-take-timing-note",{role:"status"},H,D("span","lucy-take-timing-actions",{},se,J,oe));Ze.hidden=!0;const Je=D("div","lucy-take-facts nc-readout",{},...Object.values(M),D("span","lucy-take-norm-wrap",{},R,X.el,B),D("span","lucy-take-timing",{},P,Z,O,te),D("span","lucy-take-snap-wrap",{},S,F)),_i=D("div","lucy-take-picker");_i.hidden=!0;const Hi=D("p","lucy-take-note",{"aria-live":"polite"});Hi.hidden=!0;const io=D("article","lucy-take",{role:"listitem","data-take":String(n)},D("div","lucy-take-hd",{},r,D("div","lucy-take-title",{},a,l,c,o),b),x,Je,Ze,_i,Hi);U("take:card",null,io),U("take:name",a),U("take:region",o);const tt={id:n,root:io,name:a,region:o,play:r,sourcePill:l,rightsPill:c,barNums:L,send:d,more:u,undo:p,menu:g,download:f,remove:m,wave:x,env:y,empty:A,markers:k,facts:M,snap:F,normalize:X,normGain:B,timing:{earlier:Z,value:O,later:te},timingNote:{root:Ze,text:H,match:se,notNow:J,undo:oe},picker:_i,note:Hi,drawn:"none",gridKey:"",meta:t,draft:null,editing:!1};io.addEventListener("click",q=>{q.target.closest("button, select, input, label, [role=slider], .lucy-take-picker")||this.on.select(n)}),r.addEventListener("click",()=>this.on.play(n)),r.addEventListener("pointerdown",()=>this.on.preload?.(n));let ji=null;x.addEventListener("pointerdown",q=>{ji=q.target.closest(".lucy-take-marker")?null:{x:q.clientX,y:q.clientY}}),x.addEventListener("click",q=>{const de=ji;ji=null,!(!de||!this.on.openEditor||!tt.meta.frames)&&(Math.hypot(q.clientX-de.x,q.clientY-de.y)>4||this.on.openEditor(n))}),x.addEventListener("keydown",q=>{q.target!==x||q.key!=="Enter"&&q.key!==" "||(q.preventDefault(),this.on.openEditor?.(n))}),d.addEventListener("click",()=>this.on.openSend(n)),p.addEventListener("click",()=>this.on.undo?.(n)),io.addEventListener("keydown",q=>{!(q.metaKey||q.ctrlKey)||q.altKey||q.key.toLowerCase()!=="z"||q.target instanceof HTMLInputElement||q.target instanceof HTMLSelectElement||(q.preventDefault(),q.stopPropagation(),q.shiftKey?this.on.redo?.(n):this.on.undo?.(n))}),u.addEventListener("click",()=>this.openMenu===tt?this.closeMenu():this.showMenu(tt)),g.addEventListener("keydown",q=>{q.key==="Escape"&&(this.closeMenu(),u.focus())}),f.addEventListener("click",()=>{this.closeMenu(),this.on.download(n)}),m.addEventListener("click",()=>{this.closeMenu(),this.on.remove(n)});const Xl=()=>{if(tt.editing)return;tt.editing=!0;const q=D("input","lucy-take-rename",{type:"text",maxlength:"40","aria-label":`Rename ${we(tt.meta)}`,value:we(tt.meta)});a.replaceWith(q),q.focus(),q.select();let de=!1;const dt=Dt=>{de||(de=!0,tt.editing=!1,q.replaceWith(a),Dt&&this.on.rename(n,q.value),a.focus())};q.addEventListener("keydown",Dt=>{Dt.key==="Enter"?(Dt.preventDefault(),dt(!0)):Dt.key==="Escape"&&(Dt.preventDefault(),dt(!1))}),q.addEventListener("blur",()=>dt(!0))};a.addEventListener("dblclick",Xl),a.addEventListener("keydown",q=>{(q.key==="Enter"||q.key==="F2")&&(q.preventDefault(),Xl())});for(const q of["start","end"])this.bindMarker(tt,q);return tt}showMenu(t){this.closeMenu(),this.openMenu=t,t.menu.hidden=!1,t.more.setAttribute("aria-expanded","true"),t.menu.querySelector("button:not(:disabled)")?.focus()}closeMenu(){const t=this.openMenu;t&&(this.openMenu=null,t.menu.hidden=!0,t.more.setAttribute("aria-expanded","false"))}bindMarker(t,n){const a=t.markers[n],o=()=>({...t.meta,region:t.draft??t.meta.region}),i=l=>{const c=t.wave.getBoundingClientRect();return(l-c.left)/Math.max(1,c.width)*t.meta.frames},r=(l,c,d="move")=>{t.draft=c?null:l,this.paintRegion(t,l),this.on.setRegion(t.id,l,c,d)};a.addEventListener("pointerdown",l=>{if(l.button!==0)return;l.preventDefault(),a.setPointerCapture(l.pointerId),a.focus(),t.root.dataset.dragging="true";let c=null;const d=p=>{const f=o(),m=i(p.clientX),g=Ue(f),b=p.altKey?m:pl(f,m,g,g==="zero"?this.on.zeros?.(f.id)??null:null);c=nn(f,n,b,p.altKey?"off":g),r(c,!1)},u=p=>{a.removeEventListener("pointermove",d),a.removeEventListener("pointerup",u),a.removeEventListener("pointercancel",u),t.root.removeAttribute("data-dragging");try{a.releasePointerCapture(p.pointerId)}catch{}c&&r(c,!0)};a.addEventListener("pointermove",d),a.addEventListener("pointerup",u),a.addEventListener("pointercancel",u)}),a.addEventListener("dblclick",()=>{const l=o();r(nn(l,n,n==="start"?0:l.frames,Ue(l)),!0)}),a.addEventListener("keydown",l=>{const c=o();let d=null;const u=Ue(c),p=u==="zero"?this.on.zeros?.(c.id)??null:null;l.key==="ArrowLeft"||l.key==="ArrowDown"?d=oi(c,n,-1,u,l.shiftKey,p):l.key==="ArrowRight"||l.key==="ArrowUp"?d=oi(c,n,1,u,l.shiftKey,p):l.key==="Home"?d=nn(c,n,0,u):l.key==="End"&&(d=nn(c,n,c.frames,u)),d&&(l.preventDefault(),r(d,!0,l.repeat?"held":"key"))})}paintRegion(t,n){const a={...t.meta,region:n},o=Math.max(1,a.frames);t.wave.style.setProperty("--lucy-start",(n.start/o).toFixed(5)),t.wave.style.setProperty("--lucy-end",(n.end/o).toFixed(5)),he(t.region,dw(a,n).replace(/(?<![·→]) (?![·→])/g," "));const i=r=>(r/a.sampleRate).toFixed(2);for(const r of["start","end"]){const l=t.markers[r],c=n[r];Ne(l,"aria-label",`${r==="start"?"Start":"End"} of ${we(a)}`),Ne(l,"aria-valuemin","0"),Ne(l,"aria-valuemax",i(a.frames)),Ne(l,"aria-valuenow",i(c)),Ne(l,"aria-valuetext",uw(a,r,c))}}update(t,n,a){t.meta=n;const o=n.id,i=we(n);t.editing||he(t.name,i),Ne(t.root,"aria-label",i);const r=a.selected===o,l=a.playing===o;Hn(t.root,"selected",r),Hn(t.root,"playing",l),Ne(t.root,"aria-current",r?"true":null),Ne(t.play,"aria-label",`${l?"Stop":"Play"} ${i}`),Ne(t.play,"aria-pressed",l?"true":"false");const c=a.peaks(o),d=c===null;Hn(t.root,"missing",d),Hn(t.root,"loading",c===void 0),t.drawn!==c&&(t.drawn=c,t.env.setAttribute("d",c?fd(c):"")),he(t.empty,d?"Not in this browser":""),Ne(t.wave,"aria-label",d?`${i}: audio not in this browser`:`${i}: waveform`);const u=`${n.bpm}:${n.sampleRate}:${n.frames}`;if(t.gridKey!==u){t.gridKey=u;const v=mw(n),k=t.wave.querySelector(".lucy-wave-beats"),A=t.wave.querySelector(".lucy-wave-bars");k?.setAttribute("d",ws(v.beats)),A?.setAttribute("d",ws(v.bars)),t.barNums.replaceChildren(...[0,...v.bars].map((L,x)=>{const w=D("span","lucy-take-barnum",{},String(x+1));return w.style.setProperty("--lucy-x",L.toFixed(5)),w}))}for(const v of Object.values(t.markers))v.hidden=d;t.draft||this.paintRegion(t,V(n));const p=n.frames/n.sampleRate;he(t.sourcePill,Yk[Ci(n)]),he(t.rightsPill,Gh(n)?"Unknown rights":""),he(t.facts.bars,`${n.bars} bar${n.bars===1?"":"s"}`),he(t.facts.secs,`${p.toFixed(1)} s`),he(t.facts.bpm,`${Math.round(n.bpm*10)/10} BPM`),he(t.facts.chans,n.channels===2?"Stereo":"Mono"),he(t.facts.rate,`${Math.round(n.sampleRate/100)/10} kHz`),he(t.facts.when,Gw(n.created,a.now)),Ne(t.facts.when,"title",Kw(n.created)||null);const f=Ue(n);for(const v of t.snap.querySelectorAll("[data-snap]")){const k=v.dataset.snap===f;Ne(v,"aria-checked",k?"true":"false"),Ne(v,"tabindex",k?"0":"-1"),v.disabled=d}const m=n.normalize;t.normalize.checked!==(m?.on===!0)&&t.normalize.set(m?.on===!0),t.normalize.el.disabled=d,he(t.normGain,m?.on?ph(m.gainDb):""),Hn(t.root,"normalized",m?.on===!0);const g=n.shiftMs??0;he(t.timing.value,vl(g)),Ne(t.timing.value,"data-moved",g?"":null),Ne(t.timing.value,"title",g?"Double-click: back to 0 ms":null),t.timing.earlier.disabled=d||g<=-da,t.timing.later.disabled=d||g>=da;const b=a.timingDone?.take===o?a.timingDone.text:"",h=b?null:a.timing(n);t.timingNote.root.hidden=!b&&!h,t.timingNote.match.hidden=!h,t.timingNote.notNow.hidden=!h,t.timingNote.undo.hidden=!b,he(t.timingNote.text,b||(h?C1(h):"")),t.undo.hidden=!(a.undoSteps?.(o)??0),t.send.hidden=!a.canSend,he(t.send,`Send to ${a.sendName}`),t.send.disabled=d,t.download.disabled=d,t.play.disabled=d,this.renderPicker(t,a);const y=a.sendNote?.take===o?a.sendNote.text:"";t.note.hidden=!y,he(t.note,y)}renderPicker(t,n){const a=n.picker?.take===t.id&&n.canSend?n.picker:null;if(t.picker.hidden=!a,t.send.hidden=t.send.hidden||!!a,!a){t.picker.firstChild&&t.picker.replaceChildren();return}const o=a.receivers.find(u=>u.instance===a.to)??a.receivers[0],i=JSON.stringify([a.receivers.map(u=>[u.instance,u.targets.map(p=>p.id)]),a.to]);if(t.picker.dataset.key!==i){t.picker.dataset.key=i,t.picker.replaceChildren();const u=(h,y,v,k,A)=>{const L=`lucy-${h}-${t.id}`,x=D("select","nc-select lucy-take-pick",{id:L,"data-pick":h});for(const M of k)x.append(D("option","",{value:M.value},M.label));x.addEventListener("change",()=>A(x.value));const w=D("label","lucy-take-snap-label",{for:L},y);U(v,w,x),t.picker.append(D("span","lucy-take-pick-wrap",{},w,x))};a.receivers.length>1&&u("send-to","Sampler","send-to",a.receivers.map(h=>({value:h.instance,label:h.name})),h=>this.on.pickTo(h)),u("send-pad",o?.label??"Pad","send-pad",(o?.targets??[]).map(h=>({value:h.id,label:h.name})),h=>this.on.pickTarget(h));const p=`lucy-send-name-${t.id}`,f=D("input","lucy-take-pick-name",{id:p,type:"text","data-pick":"send-name",placeholder:a.defaultName,maxlength:"60",autocomplete:"off",spellcheck:"false"});f.addEventListener("input",()=>this.on.pickName(f.value)),f.addEventListener("keydown",h=>{h.key==="Enter"?(h.preventDefault(),this.on.send()):h.key==="Escape"&&(h.preventDefault(),this.on.cancelSend())});const m=D("label","lucy-take-snap-label",{for:p},"Name");U("send-name",m,f),t.picker.append(D("span","lucy-take-pick-wrap",{},m,f));const g=D("button","nc-page-action lucy-take-action",{type:"button","data-take-action":"send-go"},"Send");g.addEventListener("click",()=>this.on.send()),U("send-go",g,g);const b=D("button","nc-page-action lucy-take-action",{type:"button","data-take-action":"send-cancel"},"Cancel");b.addEventListener("click",()=>this.on.cancelSend()),U("send-cancel",b,b),t.picker.append(g,b)}const r=t.picker.querySelector('[data-pick="send-to"]');r&&r.value!==a.to&&(r.value=a.to);const l=t.picker.querySelector('[data-pick="send-pad"]');l&&l.value!==a.target&&(l.value=a.target);const c=t.picker.querySelector('[data-pick="send-name"]');c&&(c.value!==a.name&&document.activeElement!==c&&(c.value=a.name),c.placeholder=a.defaultName,c.disabled=a.sending);const d=t.picker.querySelector('[data-take-action="send-go"]');d&&(he(d,a.sending?"Sending…":"Send"),d.disabled=a.sending)}}const jd=(e,t)=>U(t,e),nt=(e,t={},...n)=>{const a=document.createElement(e);for(const[o,i]of Object.entries(t))a.setAttribute(o,i);return a.append(...n),a};class z1{constructor(t){this.host=t;const n=(i,r,l)=>{const c=nt("button",{type:"button",class:"lucy-ted-tick","aria-label":r,"data-lucy-osc":i<0?"down":"up"},l);return jd(c,i<0?"editor:osc-down":"editor:osc-up"),c.addEventListener("click",()=>t.octave(i)),c};this.down=n(-1,"Octave down","◀"),this.up=n(1,"Octave up","▶"),this.board=nt("div",{class:"lucy-osc-board",role:"group","aria-label":"Keyboard: plays the loop","data-lucy-osc":"board"});const a=Array.from({length:hs},(i,r)=>r).filter(i=>!pd(i)).length;let o=0;for(let i=0;i<hs;i++){const r=pd(i),l=nt("span",{class:"lucy-osc-key","data-semitone":String(i),...r?{"data-black":""}:{}},nt("span",{"aria-hidden":"true"},fh[i]??""));l.style.setProperty("--at",String((r?o:o+.5)/a)),r||o++,this.keys.push(l),this.board.append(l)}this.board.style.setProperty("--whites",String(a)),this.wire(),jd(this.sendButton,"editor:osc-send"),this.sendButton.addEventListener("click",()=>t.send(this.pick.value||null)),this.sendRow=nt("div",{class:"lucy-osc-send"},this.sendButton,this.pick,this.said),this.el=nt("div",{class:"lucy-osc","data-lucy-osc":"keys"},nt("div",{class:"lucy-osc-top"},this.down,this.range,this.up),this.board,this.sendRow)}el;keys=[];board;range=nt("span",{class:"lucy-osc-range","data-lucy-osc":"range"});down;up;sendButton=nt("button",{type:"button",class:"lucy-ted-btn","data-lucy-osc":"send"});pick=nt("select",{class:"nc-select lucy-osc-pick","aria-label":"Which ASTRID","data-lucy-osc":"to"});said=nt("span",{class:"lucy-osc-said",role:"status","data-lucy-osc":"said"});sendRow;base=0;wire(){const t=a=>{const o=document.elementsFromPoint(a.clientX,a.clientY).map(r=>r.closest(".lucy-osc-key")).find(r=>r&&this.board.contains(r));if(!o)return null;const i=o.getBoundingClientRect();return{midi:this.base+Number(o.dataset.semitone),velocity:Pw((a.clientY-i.top)/(i.height||1))}},n=a=>`p${a.pointerId}`;this.board.addEventListener("pointerdown",a=>{if(a.button)return;a.preventDefault();const o=t(a);if(o){try{this.board.setPointerCapture(a.pointerId)}catch{}this.host.press(n(a),o.midi,o.velocity)}}),this.board.addEventListener("pointermove",a=>{if(!this.board.hasPointerCapture(a.pointerId))return;const o=t(a);o?this.host.press(n(a),o.midi,o.velocity):this.host.release(n(a))});for(const a of["pointerup","pointercancel","lostpointercapture"])this.board.addEventListener(a,o=>this.host.release(n(o)))}update(t){this.base=wh(t.octave);const n=`${hd(this.base)} to ${hd(this.base+hs-1)}`;if(this.range.textContent!==n&&(this.range.textContent=n),this.down.disabled=t.octave<=bh,this.up.disabled=t.octave>=yh,this.keys.forEach((c,d)=>c.toggleAttribute("data-held",t.held.includes(this.base+d))),this.sendRow.hidden=!t.send,!t.send)return;const{to:a,busy:o,said:i}=t.send;this.sendButton.disabled=o;const r=a.length?"Send to ASTRID as a wave":"Add ASTRID and send as a wave";this.sendButton.textContent!==r&&(this.sendButton.textContent=r);const l=a.map(c=>`${c.id}
${c.name}`).join(`
`);if(this.pick.dataset.ids!==l){const c=this.pick.value;this.pick.dataset.ids=l,this.pick.replaceChildren(...a.map(d=>nt("option",{value:d.id},d.name))),a.some(d=>d.id===c)&&(this.pick.value=c)}this.pick.hidden=a.length<2,this.said.textContent!==i&&(this.said.textContent=i)}}const D1=24;function R1(e){const t=[];for(let n=0;n<at;n++){const a=e[n];a&&t.push({slot:n,key:an(n),region:{...a}})}return t}function nf(e,t,n){const a=R1(e),o=n==="over"?[...t]:t.filter(l=>!l.filled),i=[],r=[];return a.forEach((l,c)=>{const d=o[c];d?i.push({...l,pad:d.id,replaces:d.filled}):r.push(l.key)}),{landings:i,left:r,saved:a.length}}function kl(e,t,n=D1){const a=` · ${t}`,o=e.replace(/\s+/g," ").trim()||"Take";if(o.length+a.length<=n)return o+a;const i=Math.max(1,n-a.length-1);return`${o.slice(0,i).trimEnd()}…${a}`}function Da(e){return e.length<2?e.join(""):`${e.slice(0,-1).join(", ")} and ${e[e.length-1]}`}function Ar(e){if(e.length===1)return`Pad ${e[0]}`;const t=e.map(Number);return t.length>2&&t.every((a,o)=>o===0||a===(t[o-1]??0)+1)?`Pads ${t[0]}–${t[t.length-1]}`:`Pads ${Da(e)}`}function B1(e,t,n,a="NYX"){const o=e.landings.map(l=>l.key),i=e.landings.map(l=>l.pad);if(!e.saved)return[{text:"No snippets saved yet: + saves Start–End as one."}];if(e.left.length){const l=t.filter(d=>!d.filled).length;return[{text:l?`${l===1?"1 empty pad":`${l} empty pads`}: snippet${e.left.length===1?"":"s"} ${Da(e.left)} won't fit.`:`No empty pads on ${a}.`,bold:!0},{text:` Overwrite from Pad 1 fits all ${e.saved}.`}]}const r=[{text:e.saved===1?"Snippet ":"Snippets "},{text:Da(o),bold:!0},{text:i.length===1?" onto Pad ":" onto Pads "},{text:i.length===1?i[0]??"":Ar(i).replace(/^Pads /,""),bold:!0},{text:"."}];if(n==="empty"){const l=t.filter(c=>c.filled).map(c=>c.id);l.length&&r.push({text:` ${Ar(l)} ${l.length===1?"is":"are"} kept.`})}else{const l=e.landings.filter(c=>c.replaces).map(c=>`Pad ${c.pad}`);l.length&&r.push({text:" Replaces "},{text:Da(l),bold:!0},{text:`: ${a} asks once, and one Undo puts ${l.length===1?"it":"them"} back.`})}return r}function q1(e){return e.left.length?`Send ${e.landings.length} of ${e.saved}`:`Send ${e.landings.length}`}function P1(e,t,n,a){return t?`Pad ${e.id} ← snippet ${t.key} · “${kl(n,t.key)}”${t.replaces?` · replaces ${e.name||"its sound"}`:""}`:e.filled?a==="empty"?`Pad ${e.id} holds a sound: skipped`:`Pad ${e.id} holds a sound: kept`:`Pad ${e.id} stays empty`}function O1(e,t){const n=e.landings.slice(0,2).map(a=>kl(t,a.key));return n.length?`${n.length===1?"Pad":"Pads"} named ${n.join(", ")}${e.landings.length>2?" …":""}`:""}async function I1(e,t,n){const a=we(e),o=[];for(const i of t.landings){const{tune:r,...l}=i.region,c={...e,region:l,tune:r};o.push({audio:{...Qh(c,await n(c)),name:kl(a,i.key)},target:i.pad})}return o}function _1(e){return/\((.*)\)\s*$/.exec(e??"")?.[1]?.trim()??""}const H1=.01;function j1(e){const t=e.reduce((o,i)=>Math.max(o,i.length),0),n=[];let a=0;for(let o=0;o<t;o++){let i=0;for(const r of e)i+=r[o]??0;o>0&&a<0&&i>=0&&n.push(o),a=i}return Int32Array.from(n)}function ks(e,t){let n=0,a=e.length;for(;n<a;){const o=n+a>>1;(e[o]??0)<t?n=o+1:a=o}return n}function W1(e,t,n=Math.round(H1*t)){return{nearest(a){const o=ks(e,a);let i=null;for(const r of[o-1,o]){const l=e[r];if(l===void 0)continue;const c=Math.abs(l-a);c<=n&&(i===null||c<Math.abs(i-a))&&(i=l)}return i},next(a,o){const i=Math.round(a);return o>0?e[ks(e,i+1)]??null:e[ks(e,i)-1]??null}}}function af(e,t){return W1(j1(e),t)}const pi=typeof navigator<"u"&&/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent),U1=pi?"⌘Z":"Ctrl+Z",V1=pi?"⇧⌘Z":"Ctrl+Shift+Z";function E(e,t={},...n){const a=document.createElement(e);for(const[o,i]of Object.entries(t))a.setAttribute(o,i);return a.append(...n),a}const ce=(e,t)=>U(t,e),Mt=(e,t,n)=>e<t?t:e>n?n:e,G1=[1,2,4,8,16,32,64,128,256,512,1024,2048,4096,8192],K1=10,Y1=5,X1=1.5,Q1=e=>{if(e>=1024){const t=Math.round(e/1024*10)/10;return`${t%1?t.toFixed(1):t}k×`}return`${e%1?e.toFixed(1):Math.round(e)}×`},Z1=[.01,.02,.05,.1,.2,.5,1,2,5,10,20,50,100,200,500,1e3],J1=90,bo=9;class ex{constructor(t){this.host=t,this.wave=E("canvas",{class:"lucy-ted-wave","aria-hidden":"true"}),this.live=E("canvas",{class:"lucy-ted-live","aria-hidden":"true"}),this.labels=E("div",{class:"lucy-ted-labels","aria-hidden":"true"}),this.ghosts=E("div",{class:"lucy-ted-ghosts","data-lucy-ted":"ghosts","aria-hidden":"true"}),this.startTag=E("button",{type:"button",class:"lucy-ted-tag","data-lucy-ted":"start","aria-label":"Start"},"Start"),this.endTag=E("button",{type:"button",class:"lucy-ted-tag","data-lucy-ted":"end","aria-label":"End"},"End"),ce(this.startTag,"editor:start"),ce(this.endTag,"editor:end"),this.hint=E("span",{class:"lucy-ted-hint","data-lucy-ted":"hint"},""),this.stage=E("div",{class:"lucy-ted-stage","data-lucy-ted":"stage",role:"group","aria-label":"Waveform"},this.wave,this.live,this.labels,this.ghosts,this.startTag,this.endTag,this.hint),this.over=E("canvas",{class:"lucy-ted-over","aria-hidden":"true"}),this.frame=E("div",{class:"lucy-ted-frame","data-lucy-ted":"frame"});const n=E("div",{class:"lucy-ted-strip","data-lucy-ted":"strip"},this.over,this.frame);ce(n,"editor:overview"),this.zoomRow=E("div",{class:"lucy-ted-zoom",role:"group","aria-label":"Zoom"}),this.head=E("div",{class:"lucy-ted-head"}),this.controls=E("div",{class:"lucy-ted-ctl"}),this.foot=E("div",{class:"lucy-ted-foot"}),this.dialog=E("div",{class:"lucy-ted",role:"dialog","aria-modal":"true","aria-label":"Take","data-lucy-ted":"dialog",tabindex:"-1"},this.head,this.stage,E("div",{class:"lucy-ted-ov"},n,this.zoomRow),this.controls,this.foot),this.el=E("div",{class:"lucy-ted-scrim","data-lucy-ted":"scrim",hidden:""},this.dialog),this.el.addEventListener("pointerdown",a=>{a.target===this.el&&this.host.close()}),this.el.addEventListener("wheel",a=>{if(a.defaultPrevented)return;const o=this.dialog,i=o.contains(a.target),r=a.deltaY<0?o.scrollTop>0:o.scrollTop+o.clientHeight<o.scrollHeight-1;(!i||!r)&&a.preventDefault()},{passive:!1}),this.dialog.addEventListener("keydown",a=>this.key(a)),document.addEventListener("keydown",a=>{!this.isOpen||a.key!=="Escape"||this.dialog.contains(a.target)||(a.preventDefault(),a.stopPropagation(),this.host.close())},!0),this.wireStage(),this.wireStrip(n),this.wireTag(this.startTag,"start"),this.wireTag(this.endTag,"end");for(const a of[this.startTag,this.endTag])a.addEventListener("animationend",()=>a.removeAttribute("data-glow"));typeof ResizeObserver<"u"&&new ResizeObserver(()=>{this.waveKey="",this.paint()}).observe(this.stage)}el;isOpen=!1;dialog;stage;wave;live;over;frame;startTag;endTag;labels;ghosts;ghostOn=!1;glowAt=0;head;zoomRow;hint;controls;foot;zoom=1;view=0;drag=null;dragging=null;touches=new Map;raf=0;waveKey="";controlsKey="";colours=null;lastFocus=null;open(){if(!this.host.take())return!1;this.lastFocus=document.activeElement,this.isOpen=!0,this.el.hidden=!1,this.zoom=1,this.view=0,this.waveKey="",this.controlsKey="",this.sendMenu="closed",this.addMenu=!1,this.colours=null,this.drag=null,this.dragging=null,this.ghostOn=!1,this.glowAt=this.host.history?.()?.moved?.at??0,this.refresh(),document.documentElement.dataset.lucyTedOpen="",this.dialog.focus({preventScroll:!0}),this.intoView();const t=()=>{if(!this.isOpen)return;this.paintLive();const n=this.host.take();n&&this.host.snippets?.()?.queued!=null?this.updateSnippets(n.meta):n&&this.queuedShown&&this.updateSnippets(n.meta),this.queuedShown=this.host.snippets?.()?.queued!=null,this.raf=requestAnimationFrame(t)};return this.raf=requestAnimationFrame(t),!0}close(){this.isOpen&&(this.isOpen=!1,this.el.hidden=!0,delete document.documentElement.dataset.lucyTedOpen,cancelAnimationFrame(this.raf),this.lastFocus instanceof HTMLElement&&this.lastFocus.focus({preventScroll:!0}))}intoView(){const t=document.documentElement;if(!t.hasAttribute("data-nc-hosted"))return;const n=Number.parseFloat(getComputedStyle(t).getPropertyValue("--nc-host-height"));if(!Number.isFinite(n))return;let a=0;try{a=window.parent?.innerHeight??0}catch{a=0}const o=Number.parseFloat(getComputedStyle(this.el).paddingTop)*2||0,i=Math.min(this.dialog.scrollHeight+o,a||Number.POSITIVE_INFINITY);n+1>=i||t.scrollIntoView({block:"start",behavior:"instant"})}refresh(){if(!this.isOpen)return;const t=this.host.take();if(!t){this.host.close();return}this.renderHead(t.meta),this.renderZoom();const n=t.meta,a=JSON.stringify([n.id,Ue(n),n.normalize?.on??!1]);a!==this.controlsKey?(this.controlsKey=a,this.renderControls(n),this.renderFoot()):this.updateReadouts(n),this.updateUndo(),this.updateHint(n),this.paint()}updateHint(t){const n=Ue(t);this.hint.textContent=this.atSamples()?n==="off"?"One dot per sample · Drag Start or End to any sample":`One dot per sample · Start and End snap to the nearest ${n==="zero"?"zero crossing":To[n].toLowerCase()} · hold ⌘ to place freely`:n==="off"?"Drag Start or End anywhere · ⌘-scroll to zoom · ⌥-drag moves the region":n==="zero"?"Start and End snap to the nearest zero crossing · hold ⌘ to place freely · ⌥-drag moves the region":`Start and End snap to the ${To[n].toLowerCase()} · hold ⌘ to place freely · ⌥-drag moves the region`}queuedShown=!1;zeroCache=null;zeros(){const t=this.host.take();return t?.data.length?(this.zeroCache?.data!==t.data&&(this.zeroCache={data:t.data,finder:af(t.data,t.meta.sampleRate)}),this.zeroCache.finder):null}region(t){return this.dragging??V(t)}x(t,n){return(t-this.view)*this.zoom*n}f(t,n){return this.view+t/n/this.zoom}zoomMax(){const t=this.host.take(),n=this.stage.clientWidth||900;return Math.max(1,(t?.meta.frames??1)*K1/n)}zoomLevels(){const t=this.zoomMax();return[...G1.filter(n=>n<t*.999),t]}atSamples(){return this.zoom>=this.zoomMax()*.999}setView(t,n=this.zoom){this.zoom=Mt(n,1,this.zoomMax()),this.view=Mt(t,0,1-1/this.zoom),this.waveKey="";const a=this.zoomRow.contains(document.activeElement);this.renderZoom(),(a||document.activeElement===document.body)&&this.dialog.focus({preventScroll:!0});const o=this.host.take();o&&this.updateHint(o.meta),this.paint()}zoomAt(t,n){const a=this.stage.clientWidth||1,o=this.f(n,a),i=Mt(this.zoom*t,1,this.zoomMax());this.setView(o-n/a/i,i)}zoomStep(t){const n=this.zoomLevels();let a=n.findIndex(r=>r>=this.zoom*(1-1e-6));a<0&&(a=n.length-1);const o=(n[a]??1)<=this.zoom*(1+1e-6),i=t>0?n[Math.min(n.length-1,a+(o?1:0))]:n[Math.max(0,a-1)];this.zoomAt((i??this.zoom)/this.zoom,(this.stage.clientWidth||1)/2)}zoomToRegion(){const t=this.host.take();if(!t)return;const n=this.region(t.meta),a=n.start/t.meta.frames,o=n.end/t.meta.frames,i=Math.max(1/this.zoomMax(),(o-a)*1.25),r=Mt(1/i,1,this.zoomMax());this.setView((a+o)/2-.5/r,r)}wireStage(){const t=this.stage;t.addEventListener("pointerdown",a=>{if(a.target.closest(".lucy-ted-tag"))return;const o=this.host.take();if(!o)return;t.setPointerCapture(a.pointerId),this.touches.set(a.pointerId,a.clientX);const i=t.getBoundingClientRect(),r=i.width||1,l=a.clientX-i.left;if(this.touches.size===2){const[m,g]=[...this.touches.values()];this.drag={kind:"pinch",x0:((m??0)+(g??0))/2-i.left,start0:0,end0:0,view0:this.view,zoom0:this.zoom,dist0:Math.max(10,Math.abs((m??0)-(g??0)))};return}const c=this.region(o.meta),d=o.meta.frames,u=this.x(c.start/d,r),p=this.x(c.end/d,r),f={x0:a.clientX,start0:c.start,end0:c.end,view0:this.view};a.altKey&&l>u&&l<p?this.drag={kind:"move",...f}:Math.abs(l-u)<=bo?this.drag={kind:"start",...f}:Math.abs(l-p)<=bo?this.drag={kind:"end",...f}:this.drag={kind:"pan",...f},t.dataset.dragging=this.drag.kind}),t.addEventListener("pointermove",a=>{this.touches.has(a.pointerId)&&this.touches.set(a.pointerId,a.clientX);const o=this.drag,i=this.host.take();if(!o||!i){this.hover(a);return}const r=t.clientWidth||1;if(o.kind==="pinch"){const[c,d]=[...this.touches.values()],u=Math.max(10,Math.abs((c??0)-(d??0))),p=Mt((o.zoom0??1)*(u/(o.dist0??u)),1,this.zoomMax()),f=o.view0+o.x0/r/(o.zoom0??1);this.setView(f-o.x0/r/p,p);return}const l=(a.clientX-o.x0)/r/this.zoom*i.meta.frames;o.kind==="pan"?this.setView(o.view0-(a.clientX-o.x0)/r/this.zoom):o.kind!=="frame"&&this.dragRegion(o.kind,o.start0,o.end0,l,i.meta,a.metaKey||a.ctrlKey)});const n=a=>{this.touches.delete(a.pointerId),this.land(),delete t.dataset.dragging};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("wheel",a=>{const o=t.getBoundingClientRect();if(a.ctrlKey||a.metaKey)a.preventDefault(),this.zoomAt(Math.exp(-a.deltaY*.01),a.clientX-o.left);else if(this.zoom>1&&(Math.abs(a.deltaX)>Math.abs(a.deltaY)||a.shiftKey)){a.preventDefault();const i=a.shiftKey&&!a.deltaX?a.deltaY:a.deltaX;this.setView(this.view+i/(o.width||1)/this.zoom)}},{passive:!1})}land(){const t=this.dragging,n=this.drag?.kind;this.drag=null,this.dragging=null,t&&(n==="start"||n==="end"||n==="move")&&this.host.setRegion(t,!0)}hover(t){const n=this.host.take();if(!n)return;const a=this.stage.getBoundingClientRect(),o=a.width||1,i=t.clientX-a.left,r=this.region(n.meta),l=Math.abs(i-this.x(r.start/n.meta.frames,o))<=bo||Math.abs(i-this.x(r.end/n.meta.frames,o))<=bo;this.stage.dataset.near=l?"true":"false"}dragRegion(t,n,a,o,i,r){const l=r?"off":Ue(i),c=l==="zero"?this.zeros():null,d=p=>pl(i,p,l,c);let u;if(t==="move"&&c){const p=a-n,f=d(Mt(n+o,0,i.frames-p)),m=d(Mt(a+o,p,i.frames));if(m-f<Tn(i,l))return;u={start:Math.round(f),end:Math.round(m)}}else if(t==="move"){const p=a-n,f=Mt(d(n+o),0,i.frames-p);u={start:Math.round(f),end:Math.round(f+p)}}else{const p={...i,region:{start:n,end:a}};if(u=nn(p,t,d((t==="start"?n:a)+o),l),u.end-u.start<Tn(i,l))return}this.dragging=u,this.host.setRegion(u,!1),this.paint(),this.updateReadouts(i)}wireTag(t,n){t.addEventListener("pointerdown",o=>{const i=this.host.take();if(!i)return;o.stopPropagation(),t.setPointerCapture(o.pointerId);const r=this.region(i.meta);this.drag={kind:o.altKey?"move":n,x0:o.clientX,start0:r.start,end0:r.end,view0:this.view},this.stage.dataset.dragging=this.drag.kind}),t.addEventListener("pointermove",o=>{const i=this.drag,r=this.host.take();if(!i||!r||i.kind!==n&&i.kind!=="move")return;const l=this.stage.clientWidth||1;this.dragRegion(i.kind,i.start0,i.end0,(o.clientX-i.x0)/l/this.zoom*r.meta.frames,r.meta,o.metaKey||o.ctrlKey)});const a=()=>{this.land(),delete this.stage.dataset.dragging};t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a),t.addEventListener("keydown",o=>{const i=this.host.take();if(!i)return;const r=o.key==="ArrowLeft"?-1:o.key==="ArrowRight"?1:0;if(!r)return;o.preventDefault();const l=Ue(i.meta),c=l==="zero"?this.zeros():null;this.host.setRegion(oi(i.meta,n,r,l,o.shiftKey,c),!0,o.repeat?"held":"key")})}wireStrip(t){t.addEventListener("pointerdown",a=>{const o=t.getBoundingClientRect(),i=(a.clientX-o.left)/(o.width||1);t.setPointerCapture(a.pointerId),(i<this.view||i>this.view+1/this.zoom)&&this.setView(i-.5/this.zoom),this.drag={kind:"frame",x0:a.clientX,start0:0,end0:0,view0:this.view}}),t.addEventListener("pointermove",a=>{this.drag?.kind==="frame"&&this.setView(this.drag.view0+(a.clientX-this.drag.x0)/(t.clientWidth||1))});const n=()=>{this.drag?.kind==="frame"&&(this.drag=null)};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n)}key(t){if(t.target instanceof HTMLInputElement&&t.target.type==="text"&&t.key!=="Escape"){t.stopPropagation();return}t.key==="Escape"&&this.addMenu?(t.preventDefault(),this.addMenu=!1,this.renderFoot(),this.foot.querySelector('[data-lucy-ted="add"]')?.focus()):t.key==="Escape"&&this.sendMenu!=="closed"?(t.preventDefault(),this.sendMenu="closed",this.renderFoot(),this.foot.querySelector('[data-lucy-ted="send"]')?.focus()):t.key==="Escape"?(t.preventDefault(),this.host.close()):(t.metaKey||t.ctrlKey)&&!t.altKey&&t.key.toLowerCase()==="z"&&this.host.history&&!(t.target instanceof HTMLInputElement)?(t.preventDefault(),this.drag&&this.land(),t.shiftKey?this.host.redo?.():this.host.undo?.()):Bd(t.code)!==null&&!t.metaKey&&!t.ctrlKey&&this.host.snippets&&!(t.target instanceof HTMLInputElement)?(t.preventDefault(),this.snippetClick(Bd(t.code)??0,t)):(t.key==="="||t.key==="+")&&!t.metaKey&&!t.ctrlKey?(t.preventDefault(),this.zoomStep(1)):t.key==="-"&&!t.metaKey&&!t.ctrlKey&&(t.preventDefault(),this.zoomStep(-1)),t.stopPropagation()}renderHead(t){const n=E("button",{type:"button",class:"lucy-ted-x","aria-label":"Close"},"×");n.addEventListener("click",()=>this.host.close());const a=t.frames/t.sampleRate;this.head.replaceChildren(E("span",{class:"lucy-ted-brand"},"LUCY"),E("span",{class:"lucy-ted-take"},`Take ${t.id}`),E("span",{class:"lucy-ted-file","data-lucy-ted":"name"},we(t)===`Take ${t.id}`?"":we(t)),E("span",{class:"lucy-ted-meta"},`${t.bars} bar${t.bars===1?"":"s"} · ${a.toFixed(2)} s · ${Math.round(t.bpm)} BPM`),n)}renderZoom(){const t=(o,i,r,l="")=>{const c=E("button",{type:"button",class:`lucy-ted-zb ${l}`,"aria-label":i},o);return c.addEventListener("click",r),c},n=t("−","Zoom out",()=>this.zoomStep(-1),"lucy-ted-zsign"),a=t("+","Zoom in",()=>this.zoomStep(1),"lucy-ted-zsign");n.disabled=this.zoom<=1+1e-6,a.disabled=this.atSamples(),ce(a,"editor:zoom-in"),this.zoomRow.replaceChildren(n,E("span",{class:"lucy-ted-zlevel","data-lucy-ted":"zoom"},this.atSamples()?"Samples":Q1(this.zoom)),a,E("i",{class:"lucy-ted-sep"}),t("Fit","Show the whole take",()=>this.setView(0,1)),t("Region","Zoom to the part that plays",()=>this.zoomToRegion()))}renderControls(t){const n=[],a=(g,b,h,y,v)=>{const k=E("span",{class:"lucy-ted-k"},b);ce(k,g),n.push(k,E("div",{class:"lucy-ted-v","data-lucy-ted":v},h),E("div",{class:"lucy-ted-read","data-lucy-ted":`${v}-read`},y))},o=g=>E("div",{class:"lucy-ted-ticks",role:"radiogroup","aria-label":g}),i=(g,b,h,y)=>{const v=E("button",{type:"button",role:"radio",class:"lucy-ted-tick","aria-checked":String(b),"data-value":h},g);return v.addEventListener("click",y),v},r=Ue(t),l=o("Snap");for(const g of vn)l.append(i(To[g],g===r,g,()=>this.host.setSnap(g)));a("editor:snap","Snap",l,this.regionWords(t),"snap");const c=E("div",{class:"lucy-ted-ms",role:"group","aria-label":"Region in ms"});this.msFields={};for(const[g,b,h,y]of[["start","Start","Start earlier","Start later"],["end","End","End earlier","End later"],["length","Length","Shorter","Longer"]]){const v=xb({label:`${b} in ms`,unit:"ms",size:g==="length"?7:9,less:h,more:y,id:`lucy-ted-${g}-ms`,onCommit:A=>this.typeMs(g,A),onNudge:(A,L,x)=>this.nudgeMs(g,A,L,x)});v.el.dataset.lucyTed=`${g}-ms`,ce(v.less,`editor:${g}-less`),ce(v.more,`editor:${g}-more`),ce(v.input,`editor:${g}-ms`),this.msFields[g]=v;const k=E("span",{class:"lucy-ted-mk","aria-hidden":"true"},b);c.append(E("span",{class:"lucy-ted-msf"},k,v.el))}a("editor:region","Region",c,"","region");const d=E("input",{type:"range",class:"nc-range lucy-ted-xf",min:"0",max:String(pr*100),step:"1",value:String(Math.round(Ie(t.crossfade)*100)),"aria-label":"Crossfade","data-lucy-ted":"crossfade"});ce(d,"editor:crossfade"),d.addEventListener("input",()=>this.host.setCrossfade?.(Number(d.value)/100,!1)),d.addEventListener("change",()=>this.host.setCrossfade?.(Number(d.value)/100,!0)),this.xfInput=d;const u=E("div",{class:"lucy-ted-loop"},E("span",{class:"lucy-ted-mk","aria-hidden":"true"},"Crossfade"),d,E("span",{class:"lucy-ted-xfv","data-lucy-ted":"crossfade-pc"}),E("span",{class:"lucy-ted-xfms","data-lucy-ted":"crossfade-ms"}));if(this.host.setCrossfade&&a("editor:loop","Loop",u,"","loop"),this.host.snippets){const g=E("div",{class:"lucy-ted-snips",role:"group","aria-label":"Snippets"}),b=E("div",{class:"nc-snap-row lucy-ted-snip-row"});for(let y=0;y<at;y++){const v=E("button",{type:"button",class:"nc-snap","data-lucy-snip":String(y),"data-filled":"false"},an(y));ce(v,"editor:snippet"),v.addEventListener("click",k=>this.snippetClick(y,k)),b.append(E("div",{class:"nc-snap-wrap lucy-ted-snip"},v))}const h=E("button",{type:"button",class:"lucy-ted-snip-add","data-lucy-ted":"snip-add","aria-label":"Save Start–End as a snippet"},"+");ce(h,"editor:snip-add"),h.addEventListener("click",()=>this.host.saveSnippet?.()),g.append(b,h),a("editor:snippets","Snippets",g,"","snippets"),n.push(E("div",{class:"lucy-ted-snip-msg","data-lucy-ted":"snip-msg",role:"status"}))}this.host.tune?.()&&this.renderTune(a),this.host.oscKeys&&(this.osc??=new z1(this.host.oscKeys),a("editor:osc","Play it",this.osc.el,"","osc"),this.oscRow=n.slice(-3));const p=t.normalize?.on===!0,f=o("Normalize");f.append(i("On",p,"on",()=>this.host.setNormalize(!0)),i("Off",!p,"off",()=>this.host.setNormalize(!1))),a("editor:normalize","Normalize",f,this.normalizeWords(t),"normalize");const m=E("div",{class:"lucy-ted-ticks",role:"group","aria-label":"Timing"});for(const[g,b]of[[-1,"◀ Earlier"],[1,"Later ▶"]]){const h=E("button",{type:"button",class:"lucy-ted-tick","data-value":g<0?"earlier":"later"},b);h.addEventListener("click",y=>{const v=this.host.take();v&&this.host.setShift(Vh(v.meta.shiftMs??0,g,y.shiftKey))}),m.append(h)}a("editor:timing","Timing",m,this.host.timingWords(t),"timing"),this.controls.replaceChildren(...n),this.updateMicro(t),this.updateTune(),this.updateOsc()}osc=null;oscRow=[];updateOsc(){if(!this.osc)return;const t=this.host.osc?.()??null;for(const n of this.oscRow)n.hidden=!t;t&&this.osc.update(t)}tuneSliders={};tuneKey="";renderTune(t){const n=(d,u,p)=>E(d,{class:p,"data-lucy-ted":u}),a=E("button",{type:"button",class:"lucy-ted-btn lucy-ted-pri","data-lucy-ted":"match"},"Match song");a.addEventListener("click",()=>this.host.match?.());const o=(d,u,p)=>{const f=E("input",{type:"range",class:"nc-range lucy-ted-tune-range",min:String(-p),max:String(p),step:"1","aria-label":u,"data-lucy-ted":`tune-${d}`});return ce(f,`editor:tune-${d}`),f.addEventListener("input",()=>{const m=Number(this.tuneSliders.st?.value??0),g=Number(this.tuneSliders.ct?.value??0);this.host.setTune?.(m+g/100,!0)}),f.addEventListener("change",()=>this.host.tuneDone?.()),this.tuneSliders[d]=f,E("label",{class:"lucy-ted-tune-line"},E("span",{class:"lucy-ted-mk"},u),f,n("span",`tune-${d}-read`,"lucy-ted-xfv"))},i=E("button",{type:"button",class:"lucy-ted-quiet","data-lucy-ted":"tune-back"},"Back to as recorded");ce(i,"editor:tune-back"),i.addEventListener("click",()=>this.host.setTune?.(0,!1));const r=d=>{const u=E("button",{type:"button",role:"radio",class:"lucy-ted-tick","data-lucy-ted":`natural-${d?"on":"off"}`},d?"On":"Off");return u.addEventListener("click",()=>this.host.setNatural?.(d)),u},l=E("div",{class:"lucy-ted-natural","data-lucy-ted":"natural"},E("span",{class:"lucy-ted-mk"},"Keep voice natural"),E("div",{class:"lucy-ted-ticks",role:"radiogroup","aria-label":"Keep voice natural"},r(!0),r(!1)));this.tuneKey="";const c=E("div",{class:"lucy-ted-tune"},E("div",{class:"lucy-ted-tune-note"},n("b","tune-note","lucy-ted-tune-name"),n("span","tune-detail","lucy-ted-tune-detail")),n("div","tune-more","lucy-ted-tune-more"),E("div",{class:"lucy-ted-tune-match"},a,E("span",{class:"lucy-ted-keys-row",role:"group","aria-label":"The key's notes","data-lucy-ted":"tune-notes"})),E("div",{class:"lucy-ted-tune-said","data-lucy-ted":"tune-said",role:"status"}),o("st","Semitones",_a),o("ct","Fine",yr),l,E("div",{},i));t("editor:tune","Tune",c,"","tune")}updateTune(){const t=this.host.tune?.();if(!t)return;const n=u=>this.controls.querySelector(`[data-lucy-ted="${u}"]`),a=(u,p)=>{const f=n(u);f&&f.textContent!==p&&(f.textContent=p)};a("tune-note",t.words.note),a("tune-detail",t.words.detail),a("tune-more",t.words.more),a("tune-said",t.said),a("tune-read",t.key?`Song key ${t.key.name}${t.key.suggested?", suggested":""}`:""),a("tune-st-read",xr(t.semitones)),a("tune-ct-read",Hh(t.cents));const o=n("match");o&&(o.hidden=!t.song,o.disabled=!t.clear,ce(o,t.key?"editor:match":"editor:match-none"));const i=n("tune-back");i&&(i.disabled=!t.tuned);const r=n("natural");if(r){r.hidden=t.natural===null,ce(r,t.tuned?"editor:natural":"editor:natural-off");for(const u of[!0,!1]){const p=n(`natural-${u?"on":"off"}`);p?.setAttribute("aria-checked",String(t.natural===u)),p&&(p.disabled=!t.tuned)}}for(const[u,p,f]of[["st",t.semitones,_a],["ct",t.cents,yr]]){const m=this.tuneSliders[u];m&&(m.value!==String(p)&&(m.value=String(p)),m.style.setProperty("--lucy-ted-xf",`${(p+f)/(2*f)*100}%`),m.setAttribute("aria-valuetext",u==="st"?xr(p):`${p} cents`))}const l=JSON.stringify([t.notes,t.clear]),c=n("tune-notes");if(!c||l===this.tuneKey)return;this.tuneKey=l;const d=document.activeElement?.dataset?.note;c.replaceChildren(...t.notes.map(u=>{const p=E("button",{type:"button",class:"lucy-ted-btn lucy-ted-keynote","aria-pressed":String(u.on),"data-note":String(u.note)},u.name);return p.disabled=!t.clear,ce(p,"editor:tune-note"),p.addEventListener("click",()=>this.host.tuneTo?.(u.note)),p})),d&&c.querySelector(`[data-note="${d}"]`)?.focus()}regionWords(t){const n=this.region(t),a=De(t,n)?"under 1/16":ih(zn(t,n));return`Start ${Ge(t,n.start)} · End ${Ge(t,n.end)} · ${a}`}msFields={};xfInput=null;updateMicro(t){const n=this.region(t),a=t.sampleRate,o=f=>mo(Un(f,a));this.msFields.start?.set(o(n.start)),this.msFields.end?.set(o(n.end)),this.msFields.length?.set(o(n.end-n.start));const i=(f,m)=>{const g=this.controls.querySelector(`[data-lucy-ted="${f}"]`);g&&g.textContent!==m&&(g.textContent=m)},r=n.end-n.start,l=Un(r,a)<sh,c=Oa(r,a,l?this.host.cycles?.(n):1),d=this.controls.querySelector('[data-lucy-ted="region-read"]');if(d&&d.dataset.text!==(c?.text??""))if(d.dataset.text=c?.text??"",c){const f=(c.text.split(" · ")[1]??"").slice(c.note.length+1);d.replaceChildren(E("b",{},`${c.hz.toFixed(1)} Hz`)," · ",E("b",{},c.note),` ${f}`)}else d.replaceChildren();const u=Ie(t.crossfade);this.xfInput&&document.activeElement!==this.xfInput&&(this.xfInput.value=String(Math.round(u*100)));const p=Number(this.xfInput?.value??u*100);this.xfInput?.style.setProperty("--lucy-ted-xf",`${p/(pr*100)*100}%`),i("crossfade-pc",`${Math.round(p)}%`),i("crossfade-ms",`${mo(Un(hr(n,p/100),a))} ms`),this.xfInput?.setAttribute("aria-valuetext",`${Math.round(p)}%`),i("loop-read",yw(t,n))}typeMs(t,n){const a=this.host.take(),o=bw(n);if(!a||o===null){a&&this.updateMicro(a.meta);return}const i=Ue(a.meta);this.host.setRegion(kw(a.meta,t,o,i,i==="zero"?this.zeros():null),!0),this.updateMicro(this.host.take()?.meta??a.meta)}nudgeMs(t,n,a,o){const i=this.host.take();if(!i)return;const r=Ue(i.meta);this.host.setRegion(xw(i.meta,t,n,r,a,r==="zero"?this.zeros():null),!0,o?"held":"key")}normalizeWords(t){const n=t.normalize;return n?.on?`${ph(n.gainDb)} to LUCY's level`:"plays as recorded"}updateReadouts(t){const n=(a,o)=>{const i=this.controls.querySelector(`[data-lucy-ted="${a}-read"]`);i&&i.textContent!==o&&(i.textContent=o)};n("snap",this.regionWords(t)),this.updateMicro(t),this.updateTune(),this.updateOsc(),n("normalize",this.normalizeWords(t)),n("timing",this.host.timingWords(t)),this.updateSnippets(t)}updateSnippets(t){const n=this.host.snippets?.();if(!n)return;const a=this.region(t),o=ci(n.slots),i=(p,f,m)=>{const g=m?"true":null;p.getAttribute(f)!==g&&(g?p.setAttribute(f,g):p.removeAttribute(f))};for(const p of this.controls.querySelectorAll("[data-lucy-snip]")){const f=Number(p.dataset.lucySnip),m=n.slots[f]??null;p.dataset.filled=String(!!m),ce(p,m?"editor:snippet":"editor:snippet-empty");const g=n.recalled===f&&!!m;i(p,"data-active",g&&n.queued!==f),i(p,"data-edited",g&&n.queued!==f&&!Ha(m,a)),i(p,"data-queued",n.queued===f);const b=m?`${Ge(t,m.start)} to ${Ge(t,m.end)}`:"empty";p.setAttribute("aria-label",`Snippet ${an(f)}: ${b}`)}const r=n.recalled!==null?n.slots[n.recalled]??null:null;let l;if(!o)l="None yet · + saves Start–End";else if(n.recalled!==null&&r){const p=!Ha(r,a)&&n.queued!==n.recalled?" (moved)":"",f=n.queued===n.recalled?" · at the loop's end":"";l=`Snippet ${an(n.recalled)}${p}${f} · ${o} of ${at} saved`}else l=`${o} of ${at} saved`;const c=this.controls.querySelector('[data-lucy-ted="snippets-read"]');c&&c.textContent!==l&&(c.textContent=l);const d=this.controls.querySelector('[data-lucy-ted="snip-msg"]');d&&(d.textContent!==n.message&&(d.textContent=n.message),d.hidden=!n.message);const u=this.controls.querySelector('[data-lucy-ted="snip-add"]');u&&i(u,"data-full",o>=at)}snippetClick(t,n){const a=this.host.snippets?.();a&&(n.altKey?this.host.clearSnippet?.(t):n.shiftKey||!a.slots[t]?this.host.storeSnippet?.(t):this.host.recallSnippet?.(t,a.queued===t))}sendMenu="closed";sendWhat="take";sendWhere="empty";addMenu=!1;addAt=0;addControl(){const t=this.host.add?.();if(!t||!this.host.addToSong)return null;const n=E("span",{class:"lucy-ted-send","data-lucy-ted":"add-box"}),a=E("button",{type:"button",class:"lucy-ted-btn lucy-ted-pri","data-lucy-ted":"add","aria-haspopup":"menu","aria-expanded":String(this.addMenu)},"Add to song",E("span",{class:"lucy-ted-dd","aria-hidden":"true"},"▾"));if(ce(a,"editor:add"),a.disabled=t.busy,a.addEventListener("click",()=>{this.addMenu=!this.addMenu,this.sendMenu="closed",this.renderFoot()}),n.append(a),!this.addMenu)return n;this.addAt>=t.beats&&(this.addAt=0);const o=f=>{this.addMenu=!1,this.host.addToSong?.(f)},i=(f,m,g,b)=>{const h=E("button",{type:"button",role:"menuitem",class:"lucy-ted-add-item","data-lucy-ted":f},m,E("small",{"data-lucy-ted":`${f}-line`},g));return h.addEventListener("click",b),h},r=E("div",{class:"lucy-ted-menu",role:"menu","data-lucy-ted":"add-menu"});t.here||r.append(E("div",{class:"lucy-ted-mline","data-lucy-ted":"add-lupa"},"This adds LUPA too."));const l=i("add-loop",t.drone?"Hold it":"Loop it",t.drone?"One note, as long as the loop":t.loop??"Longer than LUPA's longest loop",()=>o({kind:"loop"}));l.disabled=!t.drone&&t.loop===null,r.append(l);const c=i("add-once","Play it once",t.once(this.addAt),()=>o({kind:"once",at:this.addAt})),d=(f,m,g,b,h)=>{const y=E("select",{class:"nc-select lucy-ted-add-at","aria-label":m,"data-lucy-ted":f});for(let v=0;v<g;v++)y.append(E("option",{value:String(v)},String(v+1)));return y.value=String(b),y.addEventListener("change",()=>{h(Number(y.value)),this.renderFoot()}),E("label",{},`${m} `,y)},u=Math.floor(this.addAt/t.beatsPerBar),p=this.addAt%t.beatsPerBar;return r.append(c,E("div",{class:"lucy-ted-add-where"},"From",d("add-bar","bar",Math.ceil(t.beats/t.beatsPerBar),u,f=>{this.addAt=f*t.beatsPerBar+p}),d("add-beat","beat",t.beatsPerBar,p,f=>{this.addAt=u*t.beatsPerBar+f}))),n.append(r),n}addSaid(){const t=this.host.add?.();if(!t?.said)return[];const n=(a,o,i)=>{const r=E("button",{type:"button",class:"lucy-ted-quiet","data-lucy-ted":a},o);return r.addEventListener("click",i),r};return[E("span",{class:"lucy-ted-added",role:"status"},E("span",{"data-lucy-ted":"added"},t.said),...t.undo?[n("add-undo","Undo",()=>this.host.undoAdd?.()),n("add-show","Show in LUPA",()=>this.host.showSong?.())]:[])]}sendChanged(){this.isOpen&&this.renderFoot()}sendControl(){const t=this.host.sendInfo?.();if(!t||!this.host.send)return null;const n=u=>{this.sendMenu="closed",this.host.send?.(u)},a=E("span",{class:"lucy-ted-send","data-lucy-ted":"send-box"});if(t.add){const u=E("button",{type:"button",class:"lucy-ted-quiet lucy-ted-sendbtn","data-lucy-ted":"send"},"Add a Sampler and send");return ce(u,"editor:send-add"),u.disabled=t.busy,u.addEventListener("click",()=>n(null)),a.append(u),a}const o=E("button",{type:"button",class:"lucy-ted-quiet lucy-ted-sendbtn","data-lucy-ted":"send","aria-haspopup":"menu","aria-expanded":String(this.sendMenu!=="closed")},`Send to ${t.name}`,E("span",{class:"lucy-ted-dd","aria-hidden":"true"},"▾"));if(ce(o,"editor:send"),o.disabled=t.busy,o.addEventListener("click",()=>{this.sendMenu=this.sendMenu==="closed"?"open":"closed",this.addMenu=!1,this.renderFoot()}),a.append(o),this.sendMenu==="closed")return a;const i=E("div",{class:"lucy-ted-menu",role:"menu","data-lucy-ted":"send-menu"});i.append(E("div",{class:"lucy-ted-mh"},`Sampler (${t.name})`));const r=this.host.snippets?.()?.slots??[],l=ci(r),c=!!t.batch&&!!this.host.sendSnippets&&l>0;this.sendWhat==="snips"&&!c&&(this.sendWhat="take");const d=(u,p,f,m,...g)=>{const b=E("button",{type:"button",role:"radio",class:"lucy-ted-tick","data-lucy-ted":u,"aria-checked":String(p)},f,...g);return b.addEventListener("click",()=>{m(),this.renderFoot()}),b};if(this.host.sendSnippets){const u=d("send-all",this.sendWhat==="snips","All snippets",()=>{this.sendWhat="snips"},E("span",{class:"lucy-ted-mcount"},String(l)));u.disabled=!c,t.batch?l?ce(u,"editor:send-all"):ce(u,"editor:send-all-none"):ce(u,"editor:send-all-old");const p=d("send-one",this.sendWhat==="take","This take",()=>{this.sendWhat="take"});ce(p,"editor:send-one"),i.append(E("div",{class:"lucy-ted-mticks",role:"radiogroup","aria-label":"What to send"},p,u),E("div",{class:"lucy-ted-mrule"}))}return this.sendWhat==="snips"?this.snippetsMenu(i,t,r):this.takeMenu(i,t,n),a.append(i),a}takeMenu(t,n,a){const o=E("button",{type:"button",role:"menuitem",class:"lucy-ted-mi","data-lucy-ted":"send-next"},"To the next empty pad",E("small",{},n.next?`Pad ${n.next}`:"none empty"));o.disabled=!n.next,o.addEventListener("click",()=>a(null));const i=E("button",{type:"button",role:"menuitem",class:"lucy-ted-mi","data-lucy-ted":"send-choose","aria-expanded":String(this.sendMenu==="pads")},"Choose a pad",E("small",{},this.sendMenu==="pads"?"▴":"▾"));if(i.addEventListener("click",()=>{this.sendMenu=this.sendMenu==="pads"?"open":"pads",this.renderFoot()}),t.append(o,i),this.sendMenu==="pads"){const r=E("div",{class:"lucy-ted-pads","data-lucy-ted":"send-pads"});for(const l of n.pads){const c=E("button",{type:"button",class:"lucy-ted-pad","data-lucy-ted":`send-pad-${l.id}`,"aria-label":`Pad ${l.id}${l.filled?", holds a sound (NYX asks before replacing it)":""}`,...l.filled?{"data-filled":""}:{},...l.id===n.next?{"data-next":""}:{}},l.id);c.addEventListener("click",()=>a(l.id)),r.append(c)}t.append(r)}}snippetsMenu(t,n,a){const o=this.host.take(),i=o?we(o.meta):"Take",r=this.sendWhere,l=nf(a,n.pads,r),c=(g,b)=>{const h=E("button",{type:"button",role:"radio",class:"lucy-ted-tick","data-lucy-ted":`send-${g}`,"aria-checked":String(r===g)},b);return ce(h,`editor:send-${g}`),h.addEventListener("click",()=>{this.sendWhere=g,this.renderFoot()}),h};t.append(E("div",{class:"lucy-ted-mticks lucy-ted-mticks-sub",role:"radiogroup","aria-label":"Where"},c("empty","Add to empty pads"),c("over","Overwrite from Pad 1")));const d=new Map(l.landings.map(g=>[g.pad,g])),u=E("div",{class:"lucy-ted-pv","data-lucy-ted":"send-preview"});for(const g of n.pads){const b=d.get(g.id),h=E("div",{class:"lucy-ted-pp","data-lucy-ted":`send-pv-${g.id}`,"data-nc-help":P1(g,b,i,r),...g.filled?{"data-filled":""}:{},...b?{"data-to":"","data-key":b.key}:{},...b?.replaces?{"data-replaced":""}:{}},E("span",{class:"lucy-ted-pp-n"},g.id),...b?[E("span",{class:"lucy-ted-pp-k"},b.key)]:[]);u.append(h)}const p=E("div",{class:"lucy-ted-pv-key","aria-hidden":"true"},E("span",{},E("i",{class:"lucy-ted-sw","data-to":""}),E("b",{},"4")," snippet 4 lands here"),E("span",{},E("i",{class:"lucy-ted-sw","data-filled":""}),"holds a sound"),...r==="over"?[E("span",{},E("i",{class:"lucy-ted-dot"}),"replaced")]:[]),f=E("div",{class:"lucy-ted-mline","data-lucy-ted":"send-summary"});for(const g of B1(l,n.pads,r,n.name))f.append(g.bold?E("b",{},g.text):g.text);if(t.append(u,p,f),l.left.length){const g=E("div",{class:"lucy-ted-leftover","data-lucy-ted":"send-left"},E("span",{class:"lucy-ted-mono"},"Not sent"));for(const b of l.left)g.append(E("span",{class:"lucy-ted-ko","data-nc-help":`Snippet ${b}: no empty pad left`},b));t.append(g)}const m=E("button",{type:"button",class:"lucy-ted-msend","data-lucy-ted":"send-go"},q1(l));m.disabled=!l.landings.length||n.busy,ce(m,"editor:send-go"),m.addEventListener("click",()=>{this.sendMenu="closed",this.host.sendSnippets?.(r)}),t.append(E("div",{class:"lucy-ted-mfoot"},E("span",{class:"lucy-ted-mono"},O1(l,i)),m))}renderFoot(){const t=document.activeElement?.dataset?.lucyTed,n=t&&this.foot.contains(document.activeElement)?t:null;this.drawFoot(),n&&this.foot.querySelector(`[data-lucy-ted="${n}"]`)?.focus()}drawFoot(){const t=E("button",{type:"button",class:"lucy-ted-quiet","data-lucy-ted":"reset"},"Reset region");ce(t,"editor:reset"),t.addEventListener("click",()=>{const c=this.host.take();c&&this.host.setRegion({start:0,end:c.meta.frames},!0)});const n=[];if(this.host.history){const c=(f,m,g,b)=>{const h=E("button",{type:"button",class:"lucy-ted-quiet lucy-ted-undo","data-lucy-ted":f,"aria-keyshortcuts":f==="undo"?pi?"Meta+Z":"Control+Z":pi?"Shift+Meta+Z":"Control+Shift+Z"},E("span",{class:"lucy-ted-glyph","aria-hidden":"true"},m),g,E("kbd",{class:"lucy-ted-keys","aria-hidden":"true"},b));return ce(h,`editor:${f}`),h},d=c("undo","↶","Undo",U1),u=c("redo","↷","Redo",V1);d.addEventListener("click",()=>this.host.undo?.()),u.addEventListener("click",()=>this.host.redo?.());const p=f=>{this.ghostOn=f,this.paintGhosts()};d.addEventListener("pointerenter",()=>p(!0)),d.addEventListener("pointerleave",()=>p(document.activeElement===d)),d.addEventListener("focus",()=>p(!0)),d.addEventListener("blur",()=>p(!1)),n.push(d,u,E("i",{class:"lucy-ted-sep"}))}const a=E("span",{class:"lucy-ted-steps","data-lucy-ted":"undo-read",role:"status"}),o=this.host.playPos()!==null,i=E("button",{type:"button",class:"lucy-ted-play","data-lucy-ted":"play","aria-pressed":String(o)},o?"Stop":"Play take");ce(i,"editor:play"),i.addEventListener("click",()=>this.host.play());const r=E("button",{type:"button",class:"lucy-ted-done","data-lucy-ted":"done"},"Done");r.addEventListener("click",()=>this.host.close());const l=this.host.sendWords?.()??"";this.foot.replaceChildren(...n,t,...this.host.history?[a]:[],E("span",{class:"lucy-ted-sp"}),...l?[E("span",{class:"lucy-ted-sent","data-lucy-ted":"sent"},l)]:[],...this.addSaid(),...[this.addControl(),this.sendControl()].filter(c=>c!==null),i,r),this.updateUndo()}updateUndo(){const t=this.host.history?.();if(!t)return;const n=this.foot.querySelector('[data-lucy-ted="undo"]'),a=this.foot.querySelector('[data-lucy-ted="redo"]');n&&n.setAttribute("aria-disabled",String(!t.undo)),a&&a.setAttribute("aria-disabled",String(!t.redo));const o=this.foot.querySelector('[data-lucy-ted="undo-read"]');if(o&&o.textContent!==t.words&&(o.textContent=t.words),t.moved&&t.moved.at!==this.glowAt){this.glowAt=t.moved.at;const i=t.moved.which==="both"?[this.startTag,this.endTag]:[t.moved.which==="start"?this.startTag:this.endTag];for(const r of[this.startTag,this.endTag])r.removeAttribute("data-glow");this.stage.offsetWidth;for(const r of i)r.setAttribute("data-glow","")}this.paintGhosts()}paintGhosts(){const t=this.host.take(),n=this.ghostOn?this.host.history?.()?.next??null:null;if(!t||!n){this.ghosts.firstChild&&this.ghosts.replaceChildren();return}const a=this.stage.clientWidth||1,o=Fi(n),i=[];o!=="end"&&i.push(["start","Start before"]),o!=="start"&&i.push(["end","End before"]),this.ghosts.replaceChildren(...i.map(([r,l])=>{const c=this.x(n.before[r]/t.meta.frames,a),d=E("div",{class:"lucy-ted-ghost","data-side":r==="start"?"l":"r","data-lucy-ghost":r,style:`left:${(c/a*100).toFixed(3)}%`},E("span",{class:"lucy-ted-ghost-tag"},l));return d.hidden=!(c>=-1&&c<=a+1),d}))}readColours(){if(this.colours)return this.colours;const t=getComputedStyle(this.dialog),n=a=>t.getPropertyValue(a).trim();return this.colours={top:n("--lucy-ted-stage-top"),mid:n("--lucy-ted-stage-mid"),bottom:n("--lucy-ted-stage-bottom"),slate:n("--lucy-ted-slate"),grid:n("--lucy-ted-grid"),bar:n("--lucy-ted-bar"),hi:n("--lucy-ted-violet-hi"),main:n("--lucy-ted-violet"),lo:n("--lucy-ted-violet-lo"),wash:n("--lucy-ted-wash"),marker:n("--lucy-ted-marker"),play:n("--lucy-ted-play"),label:n("--lucy-ted-label")},this.colours}fit(t){const n=t.clientWidth,a=t.clientHeight;if(!n||!a)return null;const o=Math.min(3,globalThis.devicePixelRatio||1);(t.width!==Math.round(n*o)||t.height!==Math.round(a*o))&&(t.width=Math.round(n*o),t.height=Math.round(a*o));const i=t.getContext("2d");return i?(i.setTransform(o,0,0,o,0,0),{ctx:i,w:n,h:a}):null}envelope(t,n,a,o){const i=new Float32Array(o),r=t.meta.frames;for(let l=0;l<o;l++){const c=Math.floor((n+(a-n)*l/o)*r),d=Math.max(c+1,Math.floor((n+(a-n)*(l+1)/o)*r)),u=Math.max(1,Math.floor((d-c)/48));let p=0;for(let f=Math.max(0,c);f<Math.min(r,d);f+=u)for(const m of t.data){const g=Math.abs(m[f]??0);g>p&&(p=g)}i[l]=p}return i}paint(){if(!this.isOpen)return;const t=this.host.take();if(!t)return;const n=this.region(t.meta),a=JSON.stringify([t.meta.id,t.meta.frames,t.meta.shiftMs??0,n.start,n.end,this.zoom,this.view,this.stage.clientWidth,this.stage.clientHeight,document.documentElement.dataset.theme??"",t.data.length,this.host.snippets?.()?.slots??null,this.host.snippets?.()?.recalled??null,t.meta.crossfade??0,Ue(t.meta)]);a!==this.waveKey&&(this.waveKey=a,this.colours=null,this.paintWave(t,n),this.paintStrip(t,n),this.ghostOn&&this.paintGhosts()),this.paintLive()}paintWave(t,n){const a=this.fit(this.wave);if(!a)return;const{ctx:o,w:i,h:r}=a,l=this.readColours(),c=t.meta,d=c.frames,u=c.sampleRate;o.clearRect(0,0,i,r);const p=o.createRadialGradient(i/2,0,0,i/2,0,Math.max(i,r)*1.1);p.addColorStop(0,l.top),p.addColorStop(.55,l.mid),p.addColorStop(1,l.bottom),o.fillStyle=p,o.fillRect(0,0,i,r);const f=Math.round(r*.14),m=f+(r-f)/2,g=(r-f)/2-6,b=this.view,h=1/this.zoom,y=this.zoom*i/d,v=st(c)/d,k=[],A=v*this.zoom*i>i/2;if(v*this.zoom*i>6){const B=Math.max(0,Math.ceil(b/v)),P=Math.floor((b+h)/v);let j=Number.NEGATIVE_INFINITY;for(let Z=B;Z<=P&&Z-B<4e3;Z++){const te=this.x(Z*v,i),O=Z%ne===0;o.strokeStyle=O?l.bar:l.grid,o.lineWidth=1,o.beginPath(),o.moveTo(Math.round(te)+.5,O?f:f+(r-f)*.08),o.lineTo(Math.round(te)+.5,r),o.stroke(),!A&&O&&te-j>64&&(j=te,k.push(E("span",{class:"lucy-ted-bar",style:`left:${(te/i*100).toFixed(3)}%`},`bar ${Z/ne+1}`)))}}if(A){const B=y*u/1e3,P=Z1.find(O=>O*B>=J1)??1e3,j=P<.1?2:P<1?1:0,Z=b*d*1e3/u,te=(b+h)*d*1e3/u;for(let O=Math.ceil(Z/P);O*P<=te&&O-Z/P<400;O++){const H=O*P,se=Math.round(this.x(H*u/1e3/d,i))+.5;o.strokeStyle=l.bar,o.lineWidth=1,o.beginPath(),o.moveTo(se,f),o.lineTo(se,r),o.stroke(),se<i-70&&k.push(E("span",{class:"lucy-ted-bar",style:`left:${(se/i*100).toFixed(3)}%`},`${H.toFixed(j)} ms`))}}const L=this.x(n.start/d,i),x=this.x(n.end/d,i),w=x>0&&L<i;if(w&&x>L){const B=o.createLinearGradient(0,f,0,r);B.addColorStop(0,l.wash),B.addColorStop(1,"transparent"),o.fillStyle=B,o.fillRect(Math.max(0,L),f,Math.min(i,x)-Math.max(0,L),r-f)}const M=o.createLinearGradient(0,m-g,0,m+g);M.addColorStop(0,l.hi),M.addColorStop(.5,l.main),M.addColorStop(1,l.lo);const S=()=>{o.beginPath(),o.rect(Math.max(0,L),0,Math.max(0,Math.min(i,x)-Math.max(0,L)),r),o.clip()},F=hr(n,Ie(c.crossfade));if(F>0&&(F*y>=8||x-L>=8)){const B=this.x((n.end-F)/d,i),P=this.x((n.start-F)/d,i);if(x-B>=3){o.fillStyle=l.marker,o.globalAlpha=.08,o.fillRect(B,f,x-B,r-f);const j=f+(r-f)*.15,Z=r-(r-f)*.3;o.strokeStyle=l.marker,o.lineWidth=1,o.globalAlpha=.7;for(const te of[Math.cos,Math.sin]){o.beginPath();for(let O=0;O<=40;O++){const H=te(O/40*Math.PI/2),se=B+O/40*(x-B),J=Z-H*(Z-j);O?o.lineTo(se,J):o.moveTo(se,J)}o.stroke()}if(o.setLineDash([3,3]),o.strokeStyle=l.label,o.globalAlpha=.6,o.strokeRect(Math.round(P)+.5,f+.5,Math.round(L-P),r-f-1),o.setLineDash([]),o.globalAlpha=1,x-B>=40){const te=Math.round(Ie(c.crossfade)*100);k.push(E("span",{class:"lucy-ted-bar lucy-ted-xf-tag","data-on":"true",style:`left:${((B+x)/2/i*100).toFixed(3)}%`},`Crossfade ${te}%`),E("span",{class:"lucy-ted-bar lucy-ted-xf-tag",style:`left:${((P+L)/2/i*100).toFixed(3)}%`},"fades in"))}}}if(d/(this.zoom*i)<=X1){const B=J=>{let oe=0;for(const Ze of t.data)oe+=Ze[J]??0;return t.data.length?oe/t.data.length:0},P=Math.max(0,Math.floor(b*d)-1),j=Math.min(d-1,Math.ceil((b+h)*d)+1);let Z=0;for(let J=P;J<=j;J++)Z=Math.max(Z,Math.abs(B(J)));const te=.92/Math.max(Z,.05),O=J=>this.x(J/d,i),H=J=>m-Math.max(-1,Math.min(1,B(J)*te))*g,se=new Path2D;for(let J=P;J<=j;J++)J===P?se.moveTo(O(J),H(J)):se.lineTo(O(J),H(J));if(o.strokeStyle=l.grid,o.lineWidth=1,o.beginPath(),o.moveTo(0,Math.round(m)+.5),o.lineTo(i,Math.round(m)+.5),o.stroke(),o.lineWidth=1.5,o.strokeStyle=l.slate,o.stroke(se),w&&(o.save(),S(),o.strokeStyle=M,o.lineWidth=2,o.shadowColor=l.main,o.shadowBlur=12,o.stroke(se),o.shadowBlur=0,o.stroke(se),o.restore()),y>=Y1){for(let oe=P;oe<=j;oe++){const Ze=oe>=n.start&&oe<n.end;o.beginPath(),o.arc(O(oe),H(oe),Ze?3:2.5,0,Math.PI*2),o.fillStyle=Ze?l.hi:l.slate,o.shadowColor=l.main,o.shadowBlur=Ze?8:0,o.fill()}o.shadowBlur=0;const J=Ue(c)==="zero"?this.zeros():null;for(const oe of[n.start,n.end])!J||J.nearest(oe)!==oe||oe<P||oe>j||(o.strokeStyle=l.marker,o.lineWidth=1.5,o.beginPath(),o.arc(O(oe),H(oe),7,0,Math.PI*2),o.stroke(),k.push(E("span",{class:"lucy-ted-bar lucy-ted-zc",style:`left:${(O(oe)/i*100).toFixed(3)}%; top:${((H(oe)+12)/r*100).toFixed(2)}%`},`rising zero crossing · ${mo(Un(oe,u))} ms`)))}}else{const B=Math.max(2,Math.round(i/2)),P=this.envelope(t,b,b+h,B);let j=0;for(const se of P)se>j&&(j=se);const Z=j>0?.92/Math.max(j,.05):1,te=(se,J)=>{const oe=new Path2D,Ze=Je=>Je/B*i;oe.moveTo(Ze(se),m);for(let Je=se;Je<=J;Je++)oe.lineTo(Ze(Je),m-Math.min(1,(P[Math.min(B-1,Je)]??0)*Z)*g);for(let Je=J;Je>=se;Je--)oe.lineTo(Ze(Je),m+Math.min(1,(P[Math.min(B-1,Je)]??0)*Z)*g);return oe.closePath(),oe};o.fillStyle=l.slate,o.fill(te(0,B-1));const O=Mt(Math.floor(L/i*B),0,B-1),H=Mt(Math.ceil(x/i*B),0,B-1);if(w&&H>=O){const se=te(Math.max(0,O-(H===O?1:0)),Math.min(B-1,H+(H===O?1:0)));o.save(),o.beginPath();const J=x-L<2,oe=J?(L+x)/2-1:Math.max(0,L);o.rect(oe,0,J?2:Math.min(i,x)-Math.max(0,L),r),o.clip(),o.shadowColor=l.main,o.shadowBlur=14,o.globalAlpha=.55,o.fillStyle=M,o.fill(se),o.shadowBlur=0,o.globalAlpha=1,o.fill(se),o.restore()}}o.strokeStyle=l.marker,o.lineWidth=1.5;for(const B of[L,x])B>=-2&&B<=i+2&&(o.beginPath(),o.moveTo(B,f-4),o.lineTo(B,r),o.stroke());if(w&&x-L<6){const B=Math.round((L+x)/2)-9.5,P=f+30.5,j=19,Z=r-f-58;o.strokeStyle=l.marker,o.globalAlpha=.85,o.lineWidth=1,o.setLineDash([3,3]),o.beginPath(),o.roundRect(B,P,j,Z,2),o.stroke(),o.setLineDash([]),o.globalAlpha=1;const te=B+j+14<i-260,O=te?B+j:B;o.beginPath(),o.moveTo(O,Math.round(m)+.5),o.lineTo(O+(te?14:-14),Math.round(m)+.5),o.stroke();const H=E("span",{class:"lucy-ted-callout","data-lucy-ted":"callout","data-side":te?"r":"l",style:`left:${((O+(te?14:-14))/i*100).toFixed(3)}%; top:${(m/r*100).toFixed(2)}%`},`Loop · ${mo(Un(n.end-n.start,u))} ms `,E("small",{},"· ⌘-scroll or Region to zoom in"));k.push(H)}const R=this.host.snippets?.();if(R){let B=0;for(const[P,j]of R.slots.entries()){if(!j)continue;const Z=this.x(j.start/d,i),te=this.x(j.end/d,i),O=B++%3,H=2+O*Math.max(4,Math.floor((f-4)/3));if(te<0||Z>i)continue;const se=R.recalled===P;o.strokeStyle=se?l.marker:l.label,o.lineWidth=1,o.beginPath(),o.moveTo(Math.round(Z)+.5,H+5),o.lineTo(Math.round(Z)+.5,H+.5),o.lineTo(Math.round(te)-.5,H+.5),o.lineTo(Math.round(te)-.5,H+5),o.stroke(),k.push(E("span",{class:"lucy-ted-snip-tag","data-lane":String(O),...se?{"data-on":"true"}:{},style:`left:${(Math.max(0,Z)/i*100).toFixed(3)}%`},an(P)))}}this.labels.replaceChildren(...k);const X=(B,P,j)=>{B.hidden=!(P>=-1&&P<=i+1),B.style.left=`${(P/i*100).toFixed(3)}%`,B.dataset.side=j};X(this.startTag,L,"l"),X(this.endTag,x,"r"),this.startTag.setAttribute("aria-valuetext",`${(n.start/c.sampleRate).toFixed(2)} s, ${Ge(c,n.start)}`),this.endTag.setAttribute("aria-valuetext",`${(n.end/c.sampleRate).toFixed(2)} s, ${Ge(c,n.end)}`)}paintStrip(t,n){const a=this.fit(this.over);if(!a)return;const{ctx:o,w:i,h:r}=a,l=this.readColours();o.clearRect(0,0,i,r),o.fillStyle=l.bottom,o.fillRect(0,0,i,r);const c=Math.max(2,Math.round(i/3)),d=this.envelope(t,0,1,c);let u=0;for(const h of d)h>u&&(u=h);const p=u>0?1/u:1,f=n.start/t.meta.frames,m=n.end/t.meta.frames;for(let h=0;h<c;h++){const y=(h+.5)/c,v=Math.max(.08,(d[h]??0)*p)*(r/2-2);o.fillStyle=y>=f&&y<=m?l.main:l.slate,o.fillRect(h/c*i,r/2-v,Math.max(1,i/c-1),v*2)}(m-f)*i<3&&(o.fillStyle=l.hi,o.fillRect(Math.round(f*i),3,1.5,r-6));const g=i/this.zoom<9;this.frame.toggleAttribute("data-thin",g);const b=(this.view+.5/this.zoom)*100;this.frame.style.left=g?`calc(${b.toFixed(4)}% - var(--nc-ui-space-4))`:`${(this.view*100).toFixed(3)}%`,this.frame.style.width=g?"var(--nc-ui-space-8)":`${(100/this.zoom).toFixed(3)}%`}paintLive(){const t=this.fit(this.live);if(!t)return;const{ctx:n,w:a,h:o}=t;n.clearRect(0,0,a,o);const i=this.host.playPos();if(i!==null){const c=this.readColours(),d=Math.round(o*.14),u=this.x(i,a);n.strokeStyle=c.play,n.globalAlpha=.85,n.lineWidth=1,n.beginPath(),n.moveTo(u,d),n.lineTo(u,o),n.stroke(),n.globalAlpha=1}const r=this.foot.querySelector('[data-lucy-ted="play"]'),l=i!==null;r&&r.getAttribute("aria-pressed")!==String(l)&&(r.setAttribute("aria-pressed",String(l)),r.textContent=l?"Stop":"Play take")}}const tx=6,Sr=1024;function nx(e,t,n){return Math.max(1,Math.round(e*ne*60/Math.max(1,t)*n))}function of(e,t,n,a=tx){const o=V(e),i=Math.max(1,o.end-o.start),r=De(e,o);if(r){const h=e.sampleRate,y=2**((e.tune?.st??0)/12),v=Math.max(1,Math.ceil(rh*h*y/i)),k=Math.round(v*i/y),A=e.tune?k:i,L=A*Math.max(1,Math.ceil(a*h/A));return{drone:r,sampleRate:h,rate:e.tune?v*i/k:1,period:A,frames:k,warm:L,offset:0,length:L+k+Sr,bpm:t}}const l=n,c=i/e.sampleRate,d=fw(e,o),u=t/e.bpm,p=d!==void 0?nx(d,t,l):Math.max(1,Math.round(c/u*l)),f=c/(p/l),m=Math.ceil(a*l),g=p>=m?Math.max(m,1):p*Math.ceil(m/p),b=(p-g%p)%p;return{drone:r,sampleRate:l,rate:f,period:p,frames:p,warm:g,offset:b/l*f%c,length:g+p+Sr,...d!==void 0?{bars:d}:{},bpm:t}}function ax(e,t){return e.map(n=>n.slice(t.warm,t.warm+t.frames))}function ox(e,t,n=Sr){let a=0;for(const o of e){const i=t.warm+t.frames,r=Math.min(n,o.length-i);for(let l=0;l<r;l++)a=Math.max(a,Math.abs((o[i+l]??0)-(o[t.warm+l]??0)))}return a}function ix(e,t){if(t!==1||e.length<2)return e.slice(0,Math.max(1,t));const[n,a]=e;if(!n||!a)return e;for(let o=0;o<n.length;o++)if(Math.abs((n[o]??0)-(a[o]??0))>1e-6)return e;return[n]}const xl={knee:.6,ceiling:.944,range:4,points:8193};function sx(e,{knee:t,ceiling:n}=xl){const a=Math.abs(e);if(a<=t)return e;const o=n-t;return Math.sign(e)*(t+o*Math.tanh((a-t)/o))}function rx({range:e,points:t}=xl){const n=new Float32Array(t);for(let a=0;a<t;a++)n[a]=sx((2*a/(t-1)-1)*e);return n}function lx(e){const t=e.createGain();t.gain.value=1/xl.range;const n=e.createWaveShaper();return n.curve=rx(),n.oversample="none",t.connect(n),{input:t,output:n}}const cx={main:null,notes:[]},dx=e=>69+12*Math.log2(e/440);function ux(e){const t=e.channels[0]?.length??0;return Number.isInteger(e.bars)&&e.bars>=1&&e.bars<=ni&&e.tempo>=20&&e.tempo<=300&&e.sampleRate>=8e3&&e.sampleRate<=192e3&&e.channels.length>=1&&e.channels.length<=2&&t>0&&e.channels.every(n=>n.length===t)}function px(e,t){const n=typeof e=="number"&&Number.isFinite(e)?e:0,a=t>0?Math.min(12,-20*Math.log10(t)):0;return Math.max(-di,Math.min(di,n+a))}function hx(e,t,n,a=0){const o=t.channels.map(i=>new Float32Array(i));return{channels:o,meta:{id:e,bars:t.bars,bpm:t.tempo,sampleRate:t.sampleRate,channels:o.length,frames:o[0]?.length??0,created:n,saved:!1,name:t.name.trim().slice(0,pa)||`Take ${e}`,source:"lupa",...a?{levelDb:a}:{},normalize:{on:!1,gainDb:Vt(o,t.sampleRate)}}}}function fx(e){return e.includes("unavailable")?"unavailable":e.includes("full")?"full":"saved"}const sf=e=>e.length<4?e.join(", "):`${e.slice(0,2).join(", ")} and ${e.length-2} more`;function mx(e,t){const n=t==="full"?". Kept until you reload: this browser's storage is full":t==="unavailable"?". Kept until you reload: this browser has no file storage here":"";return`From LUPA: ${sf(e)}${n}`}function gx(e){return`Took out ${sf(e)}`}async function $l(e,t,n){const a=of(e,n.bpm,n.contextRate),o=V(e),i=Ie(e.crossfade),r=De(e,o),l=n.tuned&&!r?n.tuned:i>0||De(e,o)?Dn(t,o,i,De(e,o)):t.map(h=>h.slice(o.start,o.end)),c=new OfflineAudioContext({numberOfChannels:2,length:a.length,sampleRate:a.sampleRate}),d=new AudioBuffer({length:Math.max(1,l[0]?.length??1),numberOfChannels:Math.max(1,l.length),sampleRate:n.tuned&&!r?a.sampleRate:e.sampleRate});l.forEach((h,y)=>d.copyToChannel(h,y));const u=new AudioBufferSourceNode(c,{buffer:d,loop:!0}),p=!!n.tuned&&!r;u.playbackRate.value=p?1:a.rate;const f=new GainNode(c,{gain:n.flat?1:Ct(e)});if(n.dry)return u.connect(f).connect(c.destination),u.start(0,p?a.offset/a.rate:a.offset),Wd(await c.startRendering(),a,e,!1);const m=Lu(c,{...n.fxModuleUrl?{moduleUrl:n.fxModuleUrl}:{},bpm:n.bpm,slots:kn.length,state:Ei(n.fx)});await m.ready;const g=m.status==="ready";u.connect(f).connect(g?m.input:c.destination),g&&m.output.connect(c.destination),u.start(0,p?a.offset/a.rate:a.offset);const b=await c.startRendering();return m.dispose(),Wd(b,a,e,g)}function Wd(e,t,n,a){const o=Array.from({length:e.numberOfChannels},(i,r)=>e.getChannelData(r));return{channels:ix(ax(o,t),n.channels),sampleRate:t.sampleRate,...t.bars!==void 0?{bars:t.bars}:{},bpm:t.bpm,seam:ox(o,t),hacks:a}}const bx=32,yx=1.075,vx=.005,wx=.03,kx=(e,t)=>`${e} ${t}${e===1?"":"s"}`,xx=(e,t)=>{const n=e/t;return Number.isInteger(n)?n===1?"bar":`${n} bars`:e===1?"beat":`${e} beats`};function $x(e,t){const n=new Set([1,2]);for(let o=1;o*t.beatsPerBar<=t.beats;o++)n.add(o*t.beatsPerBar);const a=[...n].filter(o=>o<=t.beats&&Math.abs(t.beats/o-Math.round(t.beats/o))<1e-9).sort((o,i)=>o-i);for(let o=t.beats*2;o<=bx*t.beatsPerBar;o*=2)a.push(o);return a.find(o=>e<=o*yx)??null}function rf(e,t){const n=$x(e,t);if(n===null)return null;const a=`Every ${xx(n,t.beatsPerBar)}, in time`;return{beats:n,line:n>t.beats?`${a}. The song's loop becomes ${kx(n/t.beatsPerBar,"bar")}.`:a}}function lf(e,t,n){const a=n.beats-t,o=e>a+.05;return{beats:o?a:e,line:o?"It stops where the loop comes around.":"Each time the loop comes around"}}function Mx(e,t,n){const a=e[0]?.length??0;return Math.abs(a-t)<=4?e.map(o=>{const i=new Float32Array(t);i.set(o.subarray(0,t));for(let r=a;r<t;r++)i[r]=o[a-1]??0;return i}):cf(e,t,n)}function cf(e,t,n){return e.map(a=>{const o=new Float32Array(t),i=Math.min(a.length,t);o.set(a.subarray(0,i));const r=Math.min(Math.round(vx*n),i>>1);for(let l=0;l<r;l++)o[l]=(o[l]??0)*(l/r),o[i-1-l]=(o[i-1-l]??0)*(l/r);return o})}function Ax(e,t,n){const a=n*t/e,o=Math.max(1,Math.round(a));return Math.abs(1200*Math.log2(o/a))<1?t*o/a:t}function Sx(e){const t=e[0]?.length??0,n=a=>e.reduce((o,i)=>o+(i[a%t]??0),0);for(let a=0;a<t;a++)if(n(a)<=0&&n(a+1)>0)return a;return 0}const Ex=(e,t)=>`${e} is in the song: pass ${t}.`;class Tx{worker=null;next=1;waiting=new Map;notes(t,n){return this.ask({kind:"notes",channels:t.map(a=>a.slice()),sampleRate:n},a=>a.kind==="notes"?a.channels:[])}render(t){return this.ask({kind:"render",render:t},()=>t.channels)}ask(t,n){this.worker??=this.start();const a=this.next++;return new Promise((o,i)=>{this.waiting.set(a,{ok:o,no:i}),this.worker?.postMessage({...t,id:a},n(t).map(r=>r.buffer))})}start(){const t=new Worker(new URL("/lucy/assets/tune-worker-COthFMsl.js",import.meta.url),{type:"module"});return t.onmessage=n=>{const a=this.waiting.get(n.data.id);this.waiting.delete(n.data.id),n.data.error!==void 0?a?.no(new Error(n.data.error)):a?.ok(n.data.got)},t.onerror=()=>{for(const n of this.waiting.values())n.no(new Error("Tune's worker stopped."));this.waiting.clear(),t.terminate(),this.worker===t&&(this.worker=null)},t}}const Lx="LUCY Audio",Gt="lucy",Ye=Qa(),ja=.15,W=Xv(Gt,Ye),eo=d1(W,Ye),Ud=u1(eo,Nx(),W?.legacyCopy!==!1),df=eo.state,$=e1(Jk(df)),Xe=new Jh(eo.files,{stamped:()=>K()});Ud&&Xe.adopt(eo.legacyFiles,Ud);const K=()=>{n1(df,$),Xh($)},Vd=new Jh(`${eo.files}-lupa`),ue=new gs({state:()=>$.lupa,save:K,sampleRate:()=>T?.sampleRate??48e3,now:()=>T?.currentTime??0,timeAt:e=>wt(_().timeAt(e)),beatSeconds:()=>Ae(_().bpm),roundTrip:()=>no(),micOpen:()=>!!Se&&!!be,openMic:async()=>{Te()!=="mic"&&ao("mic");const e=await Nt();return e&&ha(),e},inputChannels:()=>to,record:e=>be?.port.postMessage({type:"record",queue:!0,...e}),cancel:e=>be?.port.postMessage({type:"cancel",id:e}),storeVoice:(e,t)=>Vd.save(e,t),copyToTakes:(e,t,n)=>void l$(e,t,n),uncopyFromTakes:e=>void c$(e),loadVoice:async e=>{if(!await Le()||!T)return null;const t={id:e.id,channels:e.channels,frames:e.frames,...e.created?{created:e.created}:{},...e.print?{print:e.print}:{}},n=await Vd.load(t);if(n&&t.print&&e.print!==t.print&&(e.print=t.print,K()),!n?.length)return null;const a=new AudioBuffer({length:e.frames,numberOfChannels:n.length,sampleRate:e.sampleRate});return n.forEach((o,i)=>a.copyToChannel(o,i)),a},reversed:e=>{const t=new AudioBuffer({length:e.length,numberOfChannels:e.numberOfChannels,sampleRate:e.sampleRate});for(let n=0;n<e.numberOfChannels;n++){const a=t.getChannelData(n);a.set(e.getChannelData(n)),a.reverse()}return t},play:(e,t,n,a,o,i)=>{const r=T;if(!r||!ee)return{stop:()=>{}};const l=new GainNode(r,{gain:o}),c=new AudioBufferSourceNode(r,{buffer:e});if(i){const d=new GainNode(r,{gain:0});d.gain.setValueAtTime(i[0]?.gain??0,t);for(const u of i.slice(1))d.gain.linearRampToValueAtTime(u.gain,t+u.at);c.connect(d).connect(l).connect(ee.input)}else c.connect(l).connect(ee.input);return c.start(t,n,a),c.onended=()=>l.disconnect(),{stop:d=>{const u=Math.max(r.currentTime,d??r.currentTime);l.gain.setTargetAtTime(0,u,gs.fadeSeconds/3);try{c.stop(u+gs.fadeSeconds*3)}catch{}}}},report:e=>W?.notesOut?.(e)??!1,beatNow:()=>_().running?_().beatAt(xe()):null,changed:()=>z()});Mk(W,e=>ue.message(e));const Cx=Xe.highestOnDisk().then(e=>{e<$.nextId||($.nextId=e+1,K())});function Nx(){try{return globalThis.localStorage??null}catch{return null}}let ot=!1,I={kind:"idle"},aa=!1,ae="",hi="",Ut=0,Co=0;const Kt=new bm({bpm:120,minBpm:40,maxBpm:240,timebase:"shared"});let T=null,Mn=null;const Fx=new Em({...Qv(),app:Yv(Lx,Ye),version:"0.1.0",clock:Kt,capabilities:{prefersLeader:!1,canLead:!0,tempoRange:[40,240]},audio:()=>{const e=T?.state;return e==="running"?"running":e==="suspended"?"suspended":e?"none":"needs-gesture"},startGate:()=>Mn?.whenSettled?.()??null}),wt=e=>e+(Mn?.offset??0),_=()=>Kt.transport,Ln=()=>_().running,uf=()=>!!W&&typeof ul()?.record=="function",Ml=()=>typeof navigator.mediaDevices?.getDisplayMedia=="function",Te=()=>$.source==="master"&&uf()?"master":$.source==="computer"&&Ml()?"computer":"mic",kt=()=>Ln()&&!ot;let Ke=null,be=null,hn=null,ee=null,fi=null,Se=null,Er=null,xn="",_e=[],ze=null,to=1,pf=!1,mi=null;function Le(){return mi??=(async()=>{W?(T=W.ctx,Ke=W.output,Mn=W.mapper??new Jl(W.ctx)):(T=new AudioContext({latencyHint:"interactive"}),Ke=T.destination,Mn=new Jl(T)),Mn.start();const e=T;e.addEventListener("statechange",()=>{Al&&e.state!=="running"&&document.visibilityState==="visible"&&e.resume().catch(()=>{})});try{await T.audioWorklet.addModule(Sv)}catch{return ae="Audio could not start (the recorder's worklet did not load). Reload to try again.",z(),!1}be=new AudioWorkletNode(T,"lucy-capture",{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1],channelCount:2,channelCountMode:"explicit"}),be.port.onmessage=a=>Rx(a.data);const t=new GainNode(T,{gain:0});be.connect(t).connect(Ke),ee=Lu(T,{moduleUrl:nh()??Cu,bpm:_().bpm,slots:kn.length,state:Ei($.fx)}),fi=new GainNode(T,{gain:$.master});const n=lx(T);return ee.output.connect(fi).connect(n.input),n.output.connect(Ke),Ug(ee,Kt,{toAudioTime:wt,now:xe}),ee.onChange(()=>{$.fx=ee?.getState(),K()}),hn=new GainNode(T,{gain:0}),hn.connect(ee.input),fn($.monitor),!0})(),mi}let Al=!1;function hf(){Al=!0,Le().then(e=>{e&&T&&T.state!=="running"&&T.resume().catch(()=>{})})}for(const e of["pointerdown","touchstart","keydown"])addEventListener(e,hf,{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{Al&&document.visibilityState==="visible"&&hf()});const xs={echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1,channelCount:{ideal:2,min:1}};async function Nt(){if(Se)return!0;if(!await Le()||!T||!be||!hn)return!1;T.state!=="running"&&await T.resume().catch(()=>{});const e=$.input;let t=null,n=!1;try{if(e)try{t=await navigator.mediaDevices.getUserMedia({audio:{...xs,deviceId:{exact:e.id}}})}catch(i){if(i?.name==="NotAllowedError")throw i;n=!0}if(t??=await navigator.mediaDevices.getUserMedia({audio:{...xs}}),n&&e){await Lr();const i=_e.find(r=>r.label===e.label);if(i)try{const r=await navigator.mediaDevices.getUserMedia({audio:{...xs,deviceId:{exact:i.id}}});for(const l of t.getTracks())l.stop();t=r,$.input={...i},K(),n=!1}catch{}}}catch{return ae="No mic: allow the microphone for this site (and, in the Studio, for the page), then try again.",z(),!1}const o=t.getAudioTracks()[0]?.getSettings()??{};return to=Math.max(1,Math.min(2,o.channelCount??1)),pf=!!(o.echoCancellation||o.noiseSuppression||o.autoGainControl),Er=t,xn=o.deviceId??"",Se=T.createMediaStreamSource(t),Se.connect(hn),ha(),ae=n&&e?"Not connected: using the default.":"",await Lr(),z(),!0}function Tr(){if(Se){try{Se.disconnect()}catch{}for(const e of Er?.getTracks()??[])e.stop();Se=null,Er=null,xn=""}}async function Lr(){try{_e=(await navigator.mediaDevices?.enumerateDevices?.()??[]).filter(t=>t.kind==="audioinput"&&t.deviceId&&t.deviceId!=="default"&&t.label).map(t=>({id:t.deviceId,label:t.label.replace(/\s+/g," ").trim().slice(0,80)}))}catch{_e=[]}}async function zx(e){const t=_e.find(n=>n.id===e);$.input=t?{...t}:null,K(),I.kind!=="idle"&&Te()==="mic"&&ma(!1),Se?(Tr(),await Nt()):z()}navigator.mediaDevices?.addEventListener?.("devicechange",()=>{(async()=>{await Lr();const e=$.input,t=!!xn&&_e.some(n=>n.id===xn);Se&&_e.length&&!t?(_e.find(n=>n.id===xn)?.label??e?.label,Tr(),await Nt(),ae="Unplugged: using the default."):Se&&e&&xn!==e.id&&_e.some(n=>n.id===e.id)&&(Tr(),await Nt()),z()})()});async function ff(){if(!Ml()||!await Le()||!T||!be)return;T.state!=="running"&&await T.resume().catch(()=>{});let e;try{e=await navigator.mediaDevices.getDisplayMedia({video:!0,audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1,suppressLocalAudioPlayback:!1},systemAudio:"include",selfBrowserSurface:"exclude",surfaceSwitching:"include",preferCurrentTab:!1})}catch(l){ae=l?.name==="NotAllowedError"?"Nothing shared.":"Can't share a tab or screen here.",z();return}const t=e.getVideoTracks()[0],n=(t?.getSettings?.()??{}).displaySurface,a=t?.label??"";for(const l of e.getVideoTracks())l.stop(),e.removeTrack(l);const o=e.getAudioTracks()[0];if(!o){ae=n==="browser"?"No sound: tick Share tab audio.":"No sound: tick Share system audio.",z();return}gi(!1);const i=o.getSettings()??{},r=Dx(n,a);ze={node:T.createMediaStreamSource(e),stream:e,label:r,channels:Math.max(1,Math.min(2,i.channelCount??2))},o.addEventListener("ended",()=>{ze?.stream===e&&(gi(!1),ae="Sharing ended.",z())}),$.source!=="computer"&&ao("computer"),ha(),ae="",z()}function Dx(e,t){const n=t.replace(/^(web-contents-media-stream|window|screen):\/\/.*$/i,"").trim();return e==="monitor"?"Entire screen":e==="window"?n?`Window · ${n}`:"A window":e==="browser"?n?`Tab · ${n}`:"A tab":n||"Computer audio"}function gi(e=!0){if(ze){e&&I.kind!=="idle"&&Te()==="computer"&&ma(!1);try{ze.node.disconnect()}catch{}for(const t of ze.stream.getTracks())t.stop();ze=null}}function ha(){if(!be)return;for(const t of[Se,ze?.node])try{t?.disconnect(be)}catch{}(Te()==="computer"?ze?.node:Te()==="mic"?Se:null)?.connect(be),Ut=0}function fn(e){$.monitor=e,K(),hn&&T&&hn.gain.setTargetAtTime(e&&!aa&&Te()==="mic"?1:0,T.currentTime,.01),Co=0,z()}let It=null,Ra=null;function Rx(e){if(e.type!=="level"&&ue.owns(e.id)){ue.capture(e);return}if(e.type==="level"&&typeof e.peak=="number"){Ut=e.peak,ue.level(e.peak);const t=performance.now();$.monitor&&Se&&Ut>.97?(Co||=t,t-Co>1500&&(fn(!1),ae="Monitor off: the input was feeding back. Use headphones, then turn Monitor on again.")):Co=0,oM();return}if(e.type==="chunk"&&e.id!==void 0&&e.channels){(!It||It.id!==e.id)&&(It={id:e.id,parts:[]}),It.parts.push(e.channels),ve?.id===e.id&&(ve.builder.add(e.channels),qn());return}if(e.type==="done"&&e.id!==void 0){const t=It?.id===e.id?It.parts:[];It=null;const n=Bx(t);if(Ra&&e.id===Sf){Ra(n),Ra=null;return}Wx(e.id,n)}}function Bx(e){const t=e[0]?.length??0,n=e.reduce((a,o)=>a+(o[0]?.length??0),0);return Array.from({length:t},(a,o)=>{const i=new Float32Array(n);let r=0;for(const l of e){const c=l[o];c&&(i.set(c,r),r+=c.length)}return i})}function qx(){const e=T;return rn(((e?.baseLatency??0)+(e?.outputLatency??0)+.01)*1e3)}function mf(e){return Kk(e,{roundTripMs:$.roundTripMs,nudgeMs:$.nudgeMs,estimateMs:qx()})}let bt=null;const Px=8e3;async function zi(e,t){const n=$.takes.find(o=>o.id===e);if(!n)return;const a=yl(t);if((n.shiftMs??0)!==a){if(n.shiftMs=a||void 0,K(),Ve.delete(e),Qe.delete(e),ie?.id===e){const o=await Cl(n);ie?.id===e&&o&&(n.shiftMs??0)===a&&(ie={id:e,audio:o},xt(!0))}z()}}function Ox(e){const t=$.takes.find(i=>i.id===e),n=t&&mf(t);if(!t||!n)return;const a=t.shiftMs??0;bt&&window.clearTimeout(bt.timer);const o=rn(n.matchMs-a);bt={take:e,before:a,text:`Shifted ${vl(o).replace(/^[−+]/,"")} ${o<0?"earlier":"later"} to match this setup.`,timer:window.setTimeout(()=>{bt=null,z()},Px)},zi(e,n.matchMs)}function Ix(e){if(bt?.take!==e)return;const t=bt.before;window.clearTimeout(bt.timer),bt=null,zi(e,t)}function _x(e){const t=$.takes.find(n=>n.id===e);t&&(t.timingNoteOff=!0,K(),z())}function no(){const e=$.nudgeMs/1e3;if($.roundTripMs!==null)return $.roundTripMs/1e3+e;const t=T;return(t?.baseLatency??0)+(t?.outputLatency??0)+.01+e}async function Hx(e,t){const n=performance.now()+t;for(;!e();){if(performance.now()>n)return!1;await new Promise(a=>setTimeout(a,20))}return!0}function Bn(){return ue.busy||I.kind==="idle"&&!ye.busy&&ue.jammingNow()}async function jx(){if(ue.busy){ue.cancel();return}ue.voice.kind!=="saving"&&(Te()!=="mic"&&(ao("mic"),ae="A voice pass records from Input."),!(!await Nt()||!be)&&(ha(),ue.ask()||(ae="Lupa isn't playing now. Press Record again."),z()))}async function gf(){if(Bn()){await jx();return}if(ue.clear(),Te()==="master"||ye.busy){await Yx();return}if(I.kind!=="idle"){be?.port.postMessage({type:"cancel",id:I.id}),I={kind:"idle"},It=null,ve=null,Cn(),z();return}const e=Te()==="computer"?"computer":"mic";if(e==="computer"){if(!ze){ae="Choose a tab or screen first.",z();return}if(!await Le()||!T||!be)return}else if(!await Nt()||!T||!be)return;ha();const t=!_().running;if(_().running||(W&&En()?.claim(un(Gt,Ye)),Kt.play({at:xe()})),ot=!1,!await Hx(()=>_().running,2e3)){ae="The clock did not start.",z();return}const n=_(),a=ja/Ae(n.bpm),o=Math.max(0,n.beatAt(xe())),i=$.countIn?eh(o,t,$.countIn,a):null,r=i?i.startBeat:Ev(o,$.bars,a).startBeat,l=r+$.bars*ne,c=wt(n.timeAt(r)),d=wt(n.timeAt(l)),u=e==="computer"?0:no();No=e==="mic"?{ms:rn(u*1e3),estimate:$.roundTripMs===null}:null;const{startFrame:p,endFrame:f}=Tv(c,d,u,T.sampleRate),m=$.nextId++;K();const g=e==="computer"?ze?.channels??2:to;be.port.postMessage({type:"record",id:m,startFrame:p,endFrame:f,channels:g}),I={kind:"armed",id:m,from:e,startBeat:r,endBeat:l,...i?{countBeat:i.countBeat}:{}},ve={id:m,source:e,bars:$.bars,builder:new ii(f-p)},ae="",Cn(),z()}let No=null;async function Wx(e,t){if(I.kind==="idle"||I.id!==e||!T)return;const n=I.from;I={kind:"idle"},Cn(),ve?.id===e&&(ve=null);const a=t[0]?.length??0;if(a===0){ae="Nothing was recorded.",z();return}const o={id:e,bars:$.bars,bpm:_().bpm,sampleRate:T.sampleRate,channels:t.length,frames:a,created:new Date().toISOString(),saved:!1,source:n,normalize:{on:!0,gainDb:Vt(t,T.sampleRate)}};n==="mic"&&No&&(o.tripMs=No.ms,No.estimate&&(o.tripEstimate=!0)),Qe.set(e,Rn(t)),o.print=Lt(t),o.saved=await Xe.save(e,t),o.saved||(ae="This take is kept until you reload: this browser has no file storage here."),$.takes.push(o),$.selected=e,K(),await We(e)}const ye=new ow({grab:ul,running:()=>_().running,beatNow:()=>_().beatAt(xe()),bpm:()=>_().bpm,contextTime:e=>wt(_().timeAt(e)),sampleRate:()=>T?.sampleRate??48e3,leadBeats:()=>ja/Ae(_().bpm),bars:()=>$.bars,countIn:()=>$.countIn,now:()=>T?.currentTime??0,nextId:()=>{const e=$.nextId++;return K(),e},after:(e,t)=>{const n=setTimeout(t,e);return()=>clearTimeout(n)},done:e=>void Xx(e),failed:e=>{ae=Kx[e],ve=null,z()},changed:()=>{Cn(),z()}});let yt=null;function bf(){const e=ye.phase;return e.kind==="recording"&&e.countBeat<e.startBeat?e:I.kind!=="idle"&&I.countBeat!==void 0&&I.countBeat<I.startBeat?{id:I.id,countBeat:I.countBeat,startBeat:I.startBeat}:null}function Cn(){Vx();const e=bf();if(e&&yt?.id===e.id||(Sl(),!e||!T))return;const t=l=>wt(_().timeAt(l)),n=t(e.startBeat),a=Pv*Ae(_().bpm),o=Ov(e.countBeat,e.startBeat,t,T.currentTime,n,a),i=Rv($.cue)?o:[];yt={id:e.id,clicks:i.map(Gx),times:i.map(l=>l.time),badge:!1};const r=ah();if(r&&dl($.cue)){const l=Array.from({length:e.startBeat-e.countBeat},(c,d)=>e.countBeat+d);r.show(un(Gt,Ye),{beats:l.map(t),accents:l.map(c=>c%ne===0),until:n}),yt.badge=!0}}let Aa=null,yo=[];function Ux(){const e=ye.phase;return e.kind==="recording"?{id:e.id,startBeat:e.startBeat,endBeat:e.startBeat+e.bars*ne}:I.kind!=="idle"?{id:I.id,startBeat:I.startBeat,endBeat:I.endBeat}:null}function Vx(){const e=W?.metronome,t=$.click&&e?Ux():null;if(t&&Aa===t.id)return;for(const o of yo)clearTimeout(o);if(yo=[],Aa!==null&&e?.want(!1),Aa=null,!t||!e)return;Aa=t.id;const n=_(),a=o=>Math.max(0,(n.timeAt(o)-xe())*1e3);yo.push(setTimeout(()=>e.want(!0),a(t.startBeat-.5))),yo.push(setTimeout(()=>e.want(!1),a(t.endBeat)+50))}function Sl(){if(yt){for(const e of yt.clicks)try{e.stop()}catch{}yt.badge&&ah()?.clear(un(Gt,Ye)),yt=null}}const Gd={accent:.25,beat:.14};function Gx(e){const t=T,n=new OscillatorNode(t,{frequency:e.accent?1760:1175}),a=new GainNode(t,{gain:0}),o=e.accent?Gd.accent:Gd.beat;return a.gain.setValueAtTime(0,e.time),a.gain.linearRampToValueAtTime(o,e.time+.002),a.gain.exponentialRampToValueAtTime(5e-4,e.time+Eo-.002),a.gain.linearRampToValueAtTime(0,e.time+Eo),n.connect(a).connect(t.destination),n.start(e.time),n.stop(e.time+Eo),n.onended=()=>a.disconnect(),n}addEventListener("pagehide",()=>{Sl(),Aa!==null&&W?.metronome?.want(!1)});function Nn(){const e=bf();return e?qv(_().beatAt(xe()),e.countBeat,e.startBeat):null}const Kx={cancelled:"",stopped:"Music stopped: no take.",unavailable:"Reload the Studio to record its Master.",empty:"The Master take came back empty.",timeout:"Master take timed out: no take."};async function Yx(){if(ye.busy){ye.cancel(),ve=null,ae="",z();return}!await Le()||!T||(ae="",ye.arm())}async function Xx(e){if(!T)return;if(iw(e.channels)<1e-4){ae="The Master was silent: no take.",z();return}const t=e.channels.map(a=>new Float32Array(a)),n={id:e.id,bars:e.bars,bpm:e.bpm,sampleRate:T.sampleRate,channels:t.length,frames:t[0]?.length??0,created:new Date().toISOString(),saved:!1,name:`Master ${e.id}`,source:"master",normalize:{on:!0,gainDb:Vt(t,T.sampleRate)}};ve?.id===e.id&&(ve=null),Qe.set(e.id,Rn(t)),n.print=Lt(t),n.saved=await Xe.save(e.id,t),ae=n.saved?"":"This take is kept until you reload: this browser has no file storage here.",$.takes.push(n),$.selected=e.id,fa(),K(),await We(e.id)}function Qx(e){$.cue=e,K(),Sl(),Cn(),z()}function ao(e){ma(!1),e!=="mic"&&ue.cancel(),$.source=e,ae="",K(),fn($.monitor),ha(),e==="mic"&&!Se&&_e.length&&Nt(),z()}function zt(){try{return W?.sendAudio?W.audioReceivers?.()??[]:[]}catch{return[]}}let fe=null,ln=!1,Re=null;function yf(e){return(e?.targets.find(t=>!t.filled)??e?.targets[0])?.id??""}function vf(e=$.selected){const t=zt()[0];!t||e===null||!$.takes.some(n=>n.id===e)||(fe={take:e,to:t.instance,target:yf(t)},Re=null,z())}function fa(){fe=null}async function El(){const e=fe,t=$.takes.find(l=>l.id===e?.take);if(!e||!t||!W?.sendAudio||ln)return;const n=await rt(t),a=zt().find(l=>l.instance===e.to),o=a?.brand??a?.name??"Sampler",i=`${a?.label??"Pad"} ${e.target}`;if(!n){Re={take:t.id,text:`${we(t)} could not be read.`},z();return}ln=!0,z();let r;try{const l=await Tl(t,n);r=await W.sendAudio(e.to,{...Qh(t,l),name:a1(e.name,t)},e.target)}catch(l){r={ok:!1,reason:"error",message:l instanceof Error?l.message:String(l)}}ln=!1,fe=null,Re={take:t.id,text:r.ok?`Sent to ${o} · ${i}`:r.reason==="cancelled"?`Not sent: ${i} kept.`:`Not sent: ${r.message??r.reason}`},z()}let ie=null;const Ve=new Map,Zx=4;let Cr=null;async function Tl(e,t){if(!await Le()||!T)throw new Error("LUCY's audio didn't start");const n=_().bpm;return Cr=await $l(e,t,{bpm:n,contextRate:T.sampleRate,tuned:await oo(e,t,n,T.sampleRate),fx:ee?.getState()??$.fx,fxModuleUrl:nh()??Cu}),Cr}const Ll=new Tx,qt=new Map,Jx=60*48e3;function wf(e,t,n){const a=V(e);return JSON.stringify([e.id,e.print??e.created,e.shiftMs??0,a.start,a.end,Ie(e.crossfade),e.tune,t,n])}async function oo(e,t,n,a){if(!e.tune||De(e,V(e)))return null;const o=wf(e,n,a),i=qt.get(o);if(i)return qt.delete(o),qt.set(o,i),i;const r=Ll.render(qk(e,t,of(e,n,a).period,a));qt.set(o,r);try{const l=await r;qt.set(o,l);let c=0;for(const[d,u]of[...qt].reverse())c+=Array.isArray(u)?u[0]?.length??0:0,c>Jx&&d!==o&&qt.delete(d);return l}catch(l){throw qt.delete(o),l}}let Fo=null,Kd=null;function Yd(e,t){if(!T)return null;const n=_().bpm,a=wf(e,n,T.sampleRate),o=qt.get(a);if(Array.isArray(o))return o;if(Fo||a===Kd)return null;Fo=a;const i=Array.from({length:t.numberOfChannels},(r,l)=>t.getChannelData(l));return oo(e,i,n,T.sampleRate).catch(()=>{Kd=a,ae="Tuning couldn't be done here. The take plays as it was.",z()}).finally(()=>{Fo=null,xt(),Oi()}),null}async function e$(e){const t=T;if(!t||!je(e).some(a=>a?.tune))return;const n=await rt(e);if(n){for(const a of je(e))if(a?.tune){const{tune:o,...i}=a;await oo({...e,region:i,tune:o},n,_().bpm,t.sampleRate).catch(()=>null)}}}async function rt(e){const t=await Xe.load(e);return t&&e.shiftMs?Gk(t,e.shiftMs,e.sampleRate):t}function Cl(e){const t=Ve.get(e.id);if(t)return Ve.delete(e.id),Ve.set(e.id,t),t;const n=T,a=(async()=>{const o=await rt(e);if(!o||!n)return null;const i=new AudioBuffer({length:e.frames,numberOfChannels:e.channels,sampleRate:e.sampleRate});return o.forEach((r,l)=>i.copyToChannel(r,l)),i})();for(Ve.set(e.id,a),a.then(o=>{!o&&Ve.get(e.id)===a&&Ve.delete(e.id)});Ve.size>Zx;){const o=Ve.keys().next().value;if(o===void 0||o===ie?.id)break;Ve.delete(o)}return a}function t$(e){const t=$.takes.find(n=>n.id===e);t&&Le().then(n=>{n&&Cl(t)})}let Wa=null,Pe=null,Y=null;const $s=.02,n$=3e-4;let Xd=0;const Nr=.012,Fr=.02;async function We(e){e!==$.selected&&fa(),$.selected=e,K();const t=$.takes.find(a=>a.id===e);if(!t||!T){ie=null,xt(!0),z();return}const n=await Cl(t);$.selected===e&&(n?ie={id:t.id,audio:n}:(ae=`Take ${t.id} could not be read.`,ie=null),xt(!0),z())}let ya=null;function bi(e,t=!1){const n=e??0;if(ya&&T){if(ya.until>Math.max(n,T.currentTime))try{ya.node.stop(n)}catch{}ya=null}if(Y&&T&&(t||Y.drone)){const a=Math.max(n,T.currentTime),o=Y.gain.gain;o.cancelScheduledValues(a),o.setValueAtTime(Y.level??o.value,a),o.linearRampToValueAtTime(0,a+Nr);try{Y.node.stop(a+Nr)}catch{}Y=null;return}if(Y){try{Y.node.stop(n)}catch{}T&&e!==void 0&&e>T.currentTime&&(ya={node:Y.node,until:e}),Y=null}}let le=null,oa=null;function xt(e=!1){const t=$.takes.find(w=>w.id===ie?.id);if(t?.tune&&ie&&T&&!kt()&&!De(t,V(t))&&Yd(t,ie.audio),!T||!Ke||!ie||!t||!kt()){const w=_().stopTime;bi(w!==null&&T?Math.max(wt(w),T.currentTime):void 0),le=null,oa=null;return}const n=_(),a=V(t),o=ja/Ae(n.bpm),i=n.beatAt(xe()),r=De(t,a),l=t.tune&&!r?Yd(t,ie.audio):null;if(t.tune&&!r&&!l&&Fo)return;Wa===t.id&&(Wa=null,Pe={id:t.id,beat:ur(i,ne,o).startBeat}),Pe&&Pe.id!==t.id&&(Pe=null);const c=Pe?.beat??0,d=Ie(t.crossfade);if(r){a$(t,ie.audio,a,d,c,i,o);return}const u=JSON.stringify([ie.id,n.startTime,n.bpm,a.start,a.end,c]),p=JSON.stringify([ie.id,n.startTime,n.bpm,a.start,a.end,c,d,...l?[t.tune,t.shiftMs??0]:[]]);if(!e&&Y?.stamp===p)return;if(Y?.phase===u&&(l||Y.tuned)&&le&&le.when<=T.currentTime){$f(t,l,a,d,c,u,p);return}const f=c-i>o?{startBeat:0,offsetBeats:0}:ur(i-c,zn(t,a),o),m=f.startBeat+c,g=f.offsetBeats,b=ea(Math.max(wt(n.timeAt(m)),T.currentTime),T.sampleRate);if(bi(b,!!Y?.drone),l){const w=Ct(t),M=new GainNode(T,{gain:w}),S=kf(l,M);S.start(b,ea(g*Ae(n.bpm),T.sampleRate)%Nl(l)),Y={node:S,gain:M,stamp:p,phase:u,tuned:!0,level:w},(!le||le.when<=T.currentTime)&&(oa=le),le=xf(t,a,b,g*Ae(t.bpm),n.bpm),Mf(t,l);return}const h=d>0?Fl(t,ie.audio,a,d,!1):null,y=new AudioBufferSourceNode(T,{buffer:h??ie.audio,loop:!0}),v=a.start/t.sampleRate,k=a.end/t.sampleRate;h||(y.loopStart=v,y.loopEnd=k);const A=n.bpm/t.bpm;y.playbackRate.value=A;const L=new GainNode(T,{gain:Ct(t)});y.connect(L).connect(ee?.input??Ke);const x=Math.min(k-v,ea(g*Ae(t.bpm),t.sampleRate));y.start(b,(h?0:v)+x),Y={node:y,gain:L,stamp:p,phase:u},(!le||le.when<=T.currentTime)&&(oa=le),le={id:t.id,when:b,offset:x,start:v,length:k-v,duration:t.frames/t.sampleRate,rate:A}}const Nl=e=>(e[0]?.length??1)/(T?.sampleRate??48e3);function kf(e,t){const n=T,a=new AudioBuffer({length:e[0]?.length??1,numberOfChannels:e.length,sampleRate:n.sampleRate});e.forEach((i,r)=>a.copyToChannel(i,r));const o=new AudioBufferSourceNode(n,{buffer:a,loop:!0});return o.connect(t).connect(ee?.input??Ke),o}function xf(e,t,n,a,o){return{id:e.id,when:n,offset:a,start:t.start/e.sampleRate,length:(t.end-t.start)/e.sampleRate,duration:e.frames/e.sampleRate,rate:o/e.bpm}}function $f(e,t,n,a,o,i,r){if(!T||!ie||!Y)return;const l=_(),c=ea(T.currentTime+Fr,T.sampleRate),d=Math.max(1e-6,zn(e,n)),p=((l.beatAt(c-(Mn?.offset??0))-o)%d+d)%d,f=Y,m=f.level??f.gain.gain.value;f.gain.gain.cancelScheduledValues(c),f.gain.gain.setValueAtTime(m,c),f.gain.gain.linearRampToValueAtTime(0,c+$s);try{f.node.stop(c+$s)}catch{}const g=Ct(e),b=new GainNode(T,{gain:0});b.gain.setValueAtTime(0,c),b.gain.linearRampToValueAtTime(g,c+$s);let h;if(t)h=kf(t,b),h.start(c,ea(p*Ae(l.bpm),T.sampleRate)%Nl(t));else{const y=a>0?Fl(e,ie.audio,n,a,!1):null,v=y?0:n.start/e.sampleRate;h=new AudioBufferSourceNode(T,{buffer:y??ie.audio,loop:!0}),y||(h.loopStart=v,h.loopEnd=n.end/e.sampleRate),h.playbackRate.value=l.bpm/e.bpm,h.connect(b).connect(ee?.input??Ke),h.start(c,v+ea(p*Ae(e.bpm),e.sampleRate))}Y={node:h,gain:b,stamp:r,phase:i,level:g,...t?{tuned:!0}:{}},oa=le,le=xf(e,n,c,p*Ae(e.bpm),l.bpm),t&&Mf(e,t)}function Mf(e,t){window.clearTimeout(Xd);const n=V(e),a=Nl(t),o=Math.abs(a-zn(e,n)*Ae(_().bpm));if(!T||o*T.sampleRate<1e-4)return;const i=Y?.node;Xd=window.setTimeout(()=>{if(!Y||Y.node!==i||!Y.phase||!le)return;const r=Pe?.id===e.id?Pe.beat:0,{phase:l,stamp:c}=Y;$f(e,t,n,Ie(e.crossfade),r,l,c)},n$/o*a*1e3)}function Fl(e,t,n,a,o){const i=Array.from({length:t.numberOfChannels},(c,d)=>t.getChannelData(d));let r=Dn(i,n,a,o);o&&(r=hl(r,lh*e.sampleRate));const l=new AudioBuffer({length:Math.max(1,r[0]?.length??1),numberOfChannels:Math.max(1,r.length),sampleRate:t.sampleRate});return r.forEach((c,d)=>l.copyToChannel(c,d)),l}function a$(e,t,n,a,o,i,r){if(!T||!Ke)return;const l=JSON.stringify(["drone",e.id,n.start,n.end,a]),c=2**((e.tune?.st??0)/12);if(Y?.stamp===l){Y.node.playbackRate.setTargetAtTime(c,T.currentTime,.01);return}const d=!!Y&&!!le&&le.when<=T.currentTime+Fr;let u=T.currentTime+Fr;if(!d){const g=_(),b=o-i>r?{startBeat:0}:ur(i-o,ne,r);u=Math.max(wt(g.timeAt(b.startBeat+o)),u)}bi(u,!0);const p=new AudioBufferSourceNode(T,{buffer:Fl(e,t,n,a,!0),loop:!0,playbackRate:c}),f=Ct(e),m=new GainNode(T,{gain:0});m.gain.setValueAtTime(0,u),m.gain.linearRampToValueAtTime(f,u+Nr),p.connect(m).connect(ee?.input??Ke),p.start(u),Y={node:p,gain:m,stamp:l,drone:!0,level:f},(!le||le.when<=T.currentTime)&&(oa=le),le={id:e.id,when:u,offset:0,start:n.start/e.sampleRate,length:(n.end-n.start)/e.sampleRate,duration:e.frames/e.sampleRate,rate:1}}function Af(){return T?Cv(T,performance.timeOrigin+performance.now(),o$()):0}function o$(){try{if(W&&window.parent!==window)return window.parent.performance.timeOrigin}catch{}return performance.timeOrigin}function zl(e=Af()){const t=le&&e>=le.when?le:oa??null;if(!t||!Y||e<t.when||!t.length)return{id:null,at:-1};const n=(((e-t.when)*t.rate+t.offset)%t.length+t.length)%t.length;return{id:t.id,at:(t.start+n)/t.duration}}const Sf=0;async function i$(){if(aa||I.kind!=="idle"||ye.busy||!await Nt()||!T||!be||!Ke)return;aa=!0,fn($.monitor),ae="Calibrating: speakers on, keep quiet for two seconds…",z();const e=T.sampleRate,t=T.currentTime+.3,n=[0,.5,1,1.5].map(d=>t+d),a=Math.round((t-.05)*e),o=Math.round((t+2.2)*e),i=new Promise(d=>{Ra=d,setTimeout(()=>d(null),4e3)});be.port.postMessage({type:"record",id:Sf,startFrame:a,endFrame:o,channels:1});for(const d of n){const u=new OscillatorNode(T,{frequency:2e3}),p=new GainNode(T,{gain:0});p.gain.setValueAtTime(.8,d),p.gain.setValueAtTime(0,d+.004),u.connect(p).connect(Ke),u.start(d),u.stop(d+.01)}const r=await i;Ra=null,aa=!1;const l=r?.[0],c=l?Av(l,n.map(d=>Math.round(d*e)-a),Math.round(.4*e)):null;c===null?ae="Calibration didn't hear the clicks: turn the speakers up (no headphones), then try again.":($.roundTripMs=Math.round(c/e*1e4)/10,ae=`Round trip ${$.roundTripMs} ms: takes are shifted by it.`,K()),fn($.monitor)}async function yi(){if(Pe=null,await Le(),!kt()&&$.selected===null&&$.takes.length&&await We($.takes.at(-1)?.id??null),T&&T.state!=="running"&&await T.resume().catch(()=>{}),W&&Ln()){ot=!ot,xt(!0),z(),ot&&En()?.out?.(un(Gt,Ye));return}Ln()?Kt.stop({at:xe()}):(ot=!1,W&&En()?.claim(un(Gt,Ye)),Kt.play({at:xe()}))}let Qd=_().running;Kt.onChange(()=>{const e=_().running&&!Qd;e&&W&&(ot=!Zv(Gt,Ye)),Qd=_().running,_().running||(ot=!1,Pe=null,Wa=null,I.kind!=="idle"&&(be?.port.postMessage({type:"cancel"}),I={kind:"idle"})),ye.clockChanged(e),xt(),z()});En()?.member?.(un(Gt,Ye),kt);En()?.onAll(()=>{ot&&(ot=!1,Pe=null,xt(!0),z())});async function Dl(e=$.selected){const t=$.takes.find(r=>r.id===e);if(!t){ae="No take to save yet: record one, or Load an audio file.",z();return}const n=await rt(t);if(!n){ae=`${we(t)} is not in this browser: nothing to save.`,z();return}const a=t.tune?{channels:(await $l(t,n,{bpm:t.bpm,contextRate:t.sampleRate,fx:null,tuned:await oo(t,n,t.bpm,t.sampleRate),dry:!0,flat:!0})).channels,loops:!0}:ww(t,n),o=new Blob([i1(a.channels,t.sampleRate,a.loops)],{type:"audio/wav"}),i=document.createElement("a");i.href=URL.createObjectURL(o),i.download=`lucy${Ye>1?`-${Ye}`:""}-take-${t.id}-${Math.round(t.bpm)}bpm-${t.created.slice(0,10)}.wav`,i.hidden=!0,document.body.append(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(i.href),1e4)}async function zr(e){const t=e.slice(0,Gn);if(!t.length||!await Le()||!T)return;const n=[],a=[];for(const d of t){let u;try{u=await T.decodeAudioData(await d.arrayBuffer())}catch{a.push(d.name);continue}const p=x1(d.name),f=p??_().bpm,m=S1(u.length,u.sampleRate,f),g=[];for(let k=0;k<Math.min(2,u.numberOfChannels);k++){const A=new Float32Array(m.frames);A.set(u.getChannelData(k).subarray(0,m.frames)),g.push(A)}const b=$.nextId++,h={id:b,bars:m.bars,bpm:f,sampleRate:u.sampleRate,channels:g.length,frames:m.frames,created:new Date().toISOString(),saved:!1,name:k1(d.name),source:"file",snap:"bar",...m.region?{region:m.region}:{},normalize:{on:!0,gainDb:Vt(g,u.sampleRate)}};Qe.set(b,Rn(g)),h.print=Lt(g),h.saved=await Xe.save(b,g),$.takes.push(h),K();const y=E1(Math.min(u.length,m.frames),u.sampleRate),v=Zh({frames:m.frames,channels:g.length});n.push({id:b,bytes:v,line:T1({fileName:d.name,id:b,seconds:y,fit:m,bpm:f,fromName:p!==null,saved:h.saved,bytes:v})}),qn()}const o=e.length>Gn?` ${e.length-Gn} more not loaded: ${Gn} at a time.`:"",i=a.length===1?L1(a[0]):a.length?`Couldn't read ${a.join(", ")}: not audio files this browser can decode. A WAV or FLAC copy will load.`:"",r=n[0],l=n[n.length-1];hi=[n.length===1&&r?r.line:r&&l?[`${n.length} files are takes ${r.id} to ${l.id}.`,A1(n)].filter(Boolean).join(" "):"",i].filter(Boolean).join(" ")+o,l&&I.kind==="idle"?await We(l.id):z()}function s$(){ma(!1),Ln()&&(W?(ot=!0,En()?.out?.(un(Gt,Ye))):Kt.stop({at:xe()})),bi(),ee?.clear({fadeMs:20}),fn(!1)}function Ef(e){$.master=Math.min(1,Math.max(0,e)),K(),fi&&T&&fi.gain.setTargetAtTime($.master,T.currentTime,.01),Ua.value=String($.master),Wl.textContent=`${Math.round($.master*100)}%`}async function r$(e){const t=r1($,e);ma(!1),fa(),Object.assign($,t),Qe.clear(),Ve.clear(),Xe.forget(),He.clearAll(),Yt.clear(),Ba.clear(),_t?.toast.close("close"),ae="",K(),!(mi&&!await mi)&&(ee?.setState($.fx),Ef($.master),fn($.monitor),await We($.selected))}function ma(e=!0){ye.busy&&ye.cancel(),I.kind!=="idle"&&(be?.port.postMessage({type:"cancel"}),I={kind:"idle"},It=null),ve=null,Cn(),e&&z()}const cn=new o1($,e=>(Qe.delete(e),Xe.remove(e)));async function Tf(e=$.selected){if(e!==null&&ie?.id!==e&&Ve.delete(e),e===null)return;const t=$.takes.find(a=>a.id===e),n=$.selected===e;!t||!cn.delete(e)||(He.clear(e),Yt.delete(e),fe?.take===e&&fa(),Re?.take===e&&(Re=null),K(),n?await We($.takes.at(-1)?.id??null):z(),Hp({message:`Deleted ${we(t)}`,actionLabel:"Undo",onAction:()=>{cn.undo(e)&&(K(),$.selected===e?We(e):z())},onClose:a=>{a!=="action"&&cn.settle(e)}}))}async function l$(e,t,n){if($.takes.some(d=>d.fromVoice===e.id))return;const a=_().bpm,o=Lv(t[0]?.length??0,e.sampleRate,a),i=t.slice(0,2).map(d=>{const u=new Float32Array(o.frames);return u.set(d.subarray(0,o.frames)),u}),r=$.nextId++,l={id:r,bars:o.bars,bpm:a,sampleRate:e.sampleRate,channels:i.length,frames:o.frames,created:new Date().toISOString(),saved:!1,name:`Voice pass ${n}`.slice(0,pa),source:"mic",normalize:{on:!0,gainDb:e.normalizeDb??Vt(i,e.sampleRate)},fromVoice:e.id},c=no();c>0&&(l.tripMs=Math.round(c*1e3*10)/10),Qe.set(r,Rn(i)),l.print=Lt(i),l.saved=await Xe.save(r,i),$.takes.push(l),K(),z()}async function c$(e){const t=$.takes.find(a=>a.fromVoice===e);if(!t)return;const n=$.selected===t.id;$.takes.splice($.takes.indexOf(t),1),Qe.delete(t.id),Ve.delete(t.id),Xe.remove(t.id),K(),n?await We($.takes.at(-1)?.id??null):z()}const Ba=new Map;let _t=null;function Lf(e){const t=Hp({...e,duration:864e5}),n=["pointermove","pointerdown","keydown"],a=()=>{for(const i of n)removeEventListener(i,a,!0);const o=()=>{t.el.matches(":hover, :focus-within")?setTimeout(o,1e3):t.close("timeout")};setTimeout(o,d$)};for(const o of n)addEventListener(o,a,!0);return t}const d$=12e3;async function u$(e){if(!e.takes.length||!e.takes.every(ux))return{ok:!1,message:"LUCY can't keep a take like that."};await Cx;const t=new Date().toISOString(),n=px(e.levelDb,$.master),a=[...e.takes].reverse().map(l=>hx($.nextId++,l,t,n));K();const o=[];for(const{meta:l,channels:c}of a){Qe.set(l.id,Rn(c)),l.print=Lt(c);const d=await Xe.store(l.id,c);l.saved=d==="saved",o.push(d)}$.takes.push(...a.map(l=>l.meta)),K();const i=a.map(l=>({id:l.meta.id,name:we(l.meta)})).reverse();Ba.set(e.id,a.map(l=>l.meta.id));const r=fx(o);return _t?.toast.close("close"),_t={id:e.id,toast:Lf({message:mx(i.map(l=>l.name),r),actionLabel:"Undo",onAction:()=>void Rl(e.id),onClose:()=>{_t?.id===e.id&&(_t=null)}})},z(),{ok:!0,takes:i,storage:r}}async function Rl(e){const t=Ba.get(e);if(!t)return!1;Ba.delete(e),_t?.id===e&&_t.toast.close("close");const n=[],a=$.selected;for(const o of t){const i=$.takes.find(r=>r.id===o);!i||!cn.delete(o)||(n.push({id:o,name:we(i)}),He.clear(o),Yt.delete(o),Ve.delete(o),fe?.take===o&&fa(),Re?.take===o&&(Re=null))}return n.length?(K(),a!==null&&$.selected===null?await We(null):z(),Lf({message:gx(n.map(o=>o.name).reverse()),actionLabel:"Put back",onAction:()=>{[...n].reverse().filter(i=>cn.undo(i.id)).length&&(Ba.set(e,t),K(),a!==null&&$.selected===a?We(a):z())},onClose:o=>{if(o!=="action")for(const i of n)cn.settle(i.id)}}),!0):!1}addEventListener("keydown",e=>{!_t||e.defaultPrevented||e.shiftKey||e.altKey||!(e.metaKey||e.ctrlKey)||e.key.toLowerCase()!=="z"||e.target?.closest?.("input, textarea, select, [contenteditable]")||(e.preventDefault(),Rl(_t.id))});W?.print?.onTakes({keep:u$,undo:Rl});function Cf(e,t){const n=$.takes.find(a=>a.id===e);n&&(Xk(n,t),K(),z())}function Bl(e,t,n,a="move"){if(!n)return;const o=$.takes.find(i=>i.id===e);o&&(He.record(e,V(o),t,a),He.peek(e)&&Yt.delete(e),ql(o,t))}function ql(e,t){lw(e,t)?e.region=void 0:e.region={start:t.start,end:t.end},K(),ie?.id===e.id&&xt(),z()}const He=new h1,Yt=new Map;function Nf(e,t,n,a){n.tune&&(e.tune=n.tune[a],n.recall||Ff(e,t)),ql(e,t)}function Ff(e,t=V(e)){const n=lt.get(e.id),a=n===void 0?null:je(e)[n];n===void 0||!a||!Ha(a,t)||Di(e,bl(je(e),n,{...t,...e.tune?{tune:e.tune}:{}}))}function Pl(e,t,n=!1){vi=null;const a=$.takes.find(r=>r.id===e);if(!a)return;const o=a.tune,i=Tk(o,t,_().bpm,zf(a));kr(o,i)||(o&&!i&&(a.natural=o.natural===!0),Rf(a,o,i,n))}function zf(e){const t=N?.id===e.id?Ri(e,N.data):null;return e.natural??Lk(Ci(e),t)}function Df(e,t){const n=$.takes.find(r=>r.id===e),a=n?.tune;if(!n||!a||a.natural===!0===t)return;const{st:o,bpm:i}=a;Rf(n,a,{st:o,bpm:i,...t?{natural:!0}:{}},!1)}function Rf(e,t,n,a){const{id:o}=e,i=V(e);He.record(o,i,i,a?"held":"move",void 0,{before:t,after:n}),Yt.delete(o),Ft=null,e.tune=n,Ff(e),K(),ie?.id===o&&xt(),z()}function Ol(e){const t=$.takes.find(o=>o.id===e),n=t&&He.undo(e);if(!t||!n)return!1;let a=!1;return n.recall&&(Me&&f1(e,n,Me)&&(Pe=Me.before,Me=null,a=!0),n.recall.was===null?lt.delete(e):lt.set(e,n.recall.was)),Ft=null,Yt.set(e,{text:ef(t,n,"undo",a),which:Fi(n),at:performance.now()}),Nf(t,n.before,n,"before"),!0}function Il(e){const t=$.takes.find(o=>o.id===e),n=t&&He.redo(e);if(!t||!n)return!1;Yt.set(e,{text:ef(t,n,"redo"),which:Fi(n),at:performance.now()}),Ft=null;const a=n.recall?.slot;return a!==void 0&&Ha(je(t)[a],n.after)?If(e,a,!1,!1):(a!==void 0&&lt.set(e,a),Nf(t,n.after,n,"after")),!0}async function _l(e,t){const n=$.takes.find(a=>a.id===e);if(n){if(n.normalize)n.normalize.on=t;else{const a=t?await Xe.load(n):null;if(t&&!a)return;n.normalize={on:t,gainDb:a?Vt(a,n.sampleRate):0}}K(),T&&Y&&ie?.id===e&&(Y.gain.gain.setTargetAtTime(Ct(n),T.currentTime,.01),Y.level!==void 0&&(Y.level=Ct(n))),z()}}function Bf(e,t,n){const a=$.takes.find(i=>i.id===e);if(!a)return;const o=Ie(t);o?a.crossfade=o:a.crossfade=void 0,n&&K(),ie?.id===e&&xt(),z()}function Hl(e,t){const n=$.takes.find(a=>a.id===e);n&&(t==="beat"?n.snap=void 0:n.snap=t,K(),t==="zero"&&_f(n),z())}const lt=new Map;let Me=null,Ft=null;function Di(e,t){const n=jk(t);n?e.snippets=n:e.snippets=void 0,K()}let vi=null;const jn=new Map;function Ri(e,t){const n=V(e),a=n.end-n.start,o=Oa(a,e.sampleRate)&&Oa(a,e.sampleRate,Fn(e,t,n).cycles);if(o){const c=dx(o.hz);return{main:c,notes:[{pitch:c,seconds:1}]}}const i=JSON.stringify([e.id,e.print,e.shiftMs??0,n.start,n.end]),r=jn.get(i);if(r)return r==="reading"?null:r;for(jn.set(i,"reading");jn.size>60;)jn.delete(jn.keys().next().value);const l=t.map(c=>c.subarray(n.start,n.end));return Ll.notes(l,e.sampleRate).catch(()=>cx).then(c=>{jn.set(i,c),Oi()}),null}function qf(){const e=N&&$.takes.find(c=>c.id===N?.id);if(!e||!N)return null;const t=Ri(e,N.data),n=De(e,V(e)),a=Li(e,_().bpm,n),o=W?.song?.info()??null,i=o?.key??null,r=t?.main??null,l=r===null?null:r+a;return{words:t?Ck(t,a,i,n,n?j$(e,N.data):1):{note:"…",detail:"listening",more:""},...Ih(e.tune?.st??0),tuned:!!e.tune,natural:n?null:e.tune?e.tune.natural===!0:zf(e),clear:r!==null,song:!!W?.song,key:i?{name:ri(i),suggested:o?.suggested===!0}:null,notes:i?Dk(i).map(c=>({...c,on:l!==null&&(Math.round(l)%12+12)%12===c.note&&Math.abs(Wh(l))<=Ph})):[],said:vi?.id===e.id?vi.text:""}}function Pf(e,t){Pl(e.id,(e.tune?.st??0)+t)}function p$(){const e=N&&$.takes.find(i=>i.id===N?.id);if(!e||!N)return;const t=i=>{vi={id:e.id,text:i},z()},n=W?.song?.info()?.key??null;if(!n){t(W?.song?.here()?"Set the song's key first: Key, in LUPA's top bar.":"There's no song yet: add LUPA to the Studio, then set its key.");return}const a=Ri(e,N.data);if(!a)return;const o=Nk(a,Li(e,_().bpm,De(e,V(e))),n);if(!o){t("No clear note to match. Tune it by ear with the sliders.");return}Pf(e,o.move),t(zk(o,a,n))}const Of=e=>({...V(e),...e.tune?{tune:e.tune}:{}});function h$(e){const t=$.takes.find(a=>a.id===e);if(!t)return;const n=_k(je(t),Of(t));n?(Ft=null,Di(t,n.snippets),lt.set(e,n.slot)):Ft={id:e,text:Hk},z()}function f$(e,t){const n=$.takes.find(a=>a.id===e);n&&(Ft=null,Di(n,bl(je(n),t,Of(n))),lt.set(e,t),z())}function m$(e,t){const n=$.takes.find(a=>a.id===e);n&&(Ft=null,Di(n,Ik(je(n),t)),lt.get(e)===t&&lt.delete(e),Me?.id===e&&Me.slot===t&&(Me=null),z())}function If(e,t,n=!1,a=!0){const o=$.takes.find(c=>c.id===e),i=o?je(o)[t]:null;if(!o||!i)return;Ft=null,a&&(He.record(e,V(o),i,"move",{slot:t,was:lt.get(e)??null},{before:o.tune,after:i.tune}),He.peek(e)&&Yt.delete(e));const r=Me?.id===e?Me:null,l=!!T&&le?.id===e&&ie?.id===e&&!!Y;if(r&&(n||r.slot===t))if(Me=null,l){const c=_();Pe={id:e,beat:c.beatAt(xe())+1.5*ja/Ae(c.bpm)}}else Pe=r.before;else if(l&&T){const c=_(),d=c.beatAt(xe()),u=ja/Ae(c.bpm),p=r?r.before:Pe,f=p?.id===e?p.beat:0,m=Math.max(1e-6,zn(o,V(o))),g=f+Math.ceil((d+u-f)/m-1e-9)*m;Pe={id:e,beat:g},Me={id:e,slot:t,when:wt(c.timeAt(g)),before:p}}lt.set(e,t),o.tune=i.tune,ql(o,i)}function g$(e){return!Me||Me.id!==e?null:!T||T.currentTime>=Me.when?(Me=null,null):Me.slot}const Sa=new Map;async function _f(e){const t=e.shiftMs??0,n=Sa.get(e.id);if(n&&n.shiftMs===t)return;Sa.set(e.id,{shiftMs:t,finder:null});const a=await rt(e);Sa.get(e.id)?.shiftMs===t&&Sa.set(e.id,{shiftMs:t,finder:a?.length?af(a,e.sampleRate):null})}function b$(e){const t=$.takes.find(a=>a.id===e);if(!t)return null;const n=Sa.get(e);return!n||n.shiftMs!==(t.shiftMs??0)?(_f(t),null):n.finder}async function jl(e){if(ie?.id===e&&kt()){await yi();return}if(!await Le()||!T)return;const t=T;Wa=Ln()?e:null,await Promise.all([t.state==="running"?null:t.resume().catch(()=>{}),$.selected!==e||ie?.id!==e?We(e):null]),kt()?Wa===e&&xt(!0):await yi()}const Q=(e,t={},...n)=>{const a=document.createElement(e);for(const[o,i]of Object.entries(t))a.setAttribute(o,i);return a.append(...n),a},Hf=document.getElementById("app");Hf.classList.add("nc","nc-page");Zy();Hv();const Bi=Q("header",{class:"nc-page-hd"},Q("div",{},Q("h1",{class:"nc-page-title"},Q("span",{style:"color: var(--nc-ui-instrument-lucy)"},"LUCY")," ",Q("span",{class:"nc-page-sep"},"/")," AUDIO ",Q("span",{class:"nc-page-sep"},"/")," ",Q("span",{class:"nc-mono"},String(Ye).padStart(2,"0"))),Q("p",{class:"nc-page-sub"},"A TRIKI instrument."))),Ua=Q("input",{type:"range",class:"nc-range",id:"lucy-master",min:"0",max:"1",step:"0.01",value:String($.master),"data-nc-id":"lucy-master"});Ua.addEventListener("input",()=>Ef(Number(Ua.value)));const Wl=Q("span",{class:"nc-readout","data-nc-readout":""});Wl.textContent=`${Math.round($.master*100)}%`;const dn=Q("input",{type:"file",accept:g1});dn.multiple=!0;dn.hidden=!0;dn.addEventListener("change",()=>{const e=[...dn.files??[]];dn.value="",e.length&&zr(e)});const Dr=(e,t)=>{const n=Q("button",{type:"button",class:"nc-page-action","data-lucy-action":e.toLowerCase()},e);return n.addEventListener("click",t),U(`action:${e.toLowerCase()}`,n,n),n},Zd=av({panel:Q("div",{},Q("div",{class:"nc-field","data-nc-row":"","data-nc-slider":"",style:"width: calc(var(--nc-ui-space-64) * 3)"},Q("label",{class:"nc-label",for:"lucy-master"},"Master"),Ua,Wl),Dr("Save",()=>void Dl()),Dr("Load",()=>dn.click()))});Bi.append(Q("div",{class:"nc-page-actions"},Zd.panel,Dr("Panic",s$),Zd.button,dn));U("page:title",Bi.querySelector(".nc-page-title"));U("master",Bi.querySelector('label[for="lucy-master"]'),Ua);const Ul=Q("div",{class:"nc-stack","data-nc-layout":"adjacent"});Hf.append(Bi,Q("main",{class:"nc-page-body"},Ul));function y$(){const e=_(),t=ye.phase;if(t.kind==="waiting")return"Waiting for Master…";if(t.kind==="recording"){const a=e.beatAt(xe()),o=Nn();if(o!==null)return`Count-in: ${o}`;if(a<t.startBeat)return"Waiting for Master…";const i=Math.floor((a-t.startBeat)/4)+1;return`Recording Master bar ${Math.min(i,t.bars)} of ${t.bars}`}if(I.kind!=="idle"){const a=e.beatAt(xe()),o=Nn();if(o!==null)return`Count-in: ${o}`;if(a<I.startBeat){const r=Math.ceil((I.startBeat-a)/4);return`Armed: recording in ${r} bar${r===1?"":"s"}`}const i=Math.floor((a-I.startBeat)/4)+1;return`Recording bar ${Math.min(i,$.bars)} of ${$.bars}`}if(!Ln())return $.takes.length?"Stopped":Te()==="master"?"Record to take the Master":"Arm to record a take";if(ot)return"Sitting out";const n=ie?$.takes.find(a=>a.id===ie?.id):void 0;return n?`Playing ${we(n)}`:"Playing (no take yet)"}function jf(){if(Bn()){const e=ue.voice.kind;return ue.busy?"Cancel":e==="added"||e==="quiet"||e==="saving"?"Record another":"Record voice pass"}return v$()}function v$(){const e=ye.phase;return e.kind==="waiting"?"Armed":e.kind==="recording"?_().beatAt(xe())<e.startBeat?"Armed":"Recording":I.kind==="armed"?"Armed":I.kind==="recording"?"Recording":"Record"}function w$(){const e=Bn(),t=!e&&(I.kind!=="idle"||ye.busy),n=$.lupa.thresholdDb;return{id:"transport",title:"Transport",controls:[{type:"button",id:"play",label:kt()?"Stop":"Play",on:kt(),onPress:()=>void yi()},{type:"button",id:"arm",label:jf(),on:t,ariaLabel:e?ue.busy?"Cancel the voice pass":"Record a voice pass: Lupa's next whole loop from the mic":t?"Cancel the take":Te()==="master"?"Record the Master from the next bar line the music plays":"Record a take from the next bar",onPress:()=>void gf()},{type:"group",id:"mic",title:"Mic settings",collapse:"phone",controls:[{type:"slider",id:"mic-threshold",label:"Mic threshold",min:pn,max:Za,step:1,value:n,valueText:k$(n),onChange:a=>ue.setThreshold(a)}]},{type:"choice",id:"bars",label:"Length (bars)",value:String($.bars),options:So.map(a=>({value:String(a),label:`${a} bar${a===1?"":"s"}`})),onChange:a=>{$.bars=Number(a),K(),z()}},{type:"group",id:"count",title:"Count-in",collapse:"phone",summary:A$(),controls:[...E$(),...S$()]}]}}function k$(e){return`${e<0?"−":""}${Math.abs(e)} dB`}function Ms(){const e=[{value:"mic",label:"Input"},...Ml()?[{value:"computer",label:"Computer audio"}]:[],...uf()?[{value:"master",label:"Master"}]:[]];return e.length<2?[]:[{type:"choice",id:"record-from",label:"Record from",value:Te(),options:e,onChange:t=>ao(t==="master"?"master":t==="computer"?"computer":"mic")}]}function x$(){const e=$.input,t=_e.map(n=>({value:n.id,label:n.label}));return e&&!_e.some(n=>n.id===e.id)&&t.push({value:e.id,label:`${e.label} (not connected)`}),[{value:"default",label:"Default input"},...t]}const wi=()=>ae?[{type:"note",id:"notice",text:ae}]:[];function $$(){return ze?[{type:"readout",id:"computer-source",label:"From",value:ze.label},{type:"canvas",id:"meter",label:"Level",paint:"meter",level:Math.min(1,Ut)},{type:"button",id:"stop-sharing",label:"Stop sharing",on:!1,onPress:()=>{gi(),ae="",z()}},{type:"note",id:"rights-note",text:"Takes here: unknown rights."},...wi()]:[{type:"label",id:"capture-label",text:"What to capture"},{type:"button",id:"share",label:"Pick tab or screen",on:!0,onPress:()=>void ff()},{type:"note",id:"share-how",text:"Web page: pick its tab."},{type:"note",id:"share-how-app",text:"Another app: Entire screen."},{type:"note",id:"share-how-tick",text:"Then tick Share audio."},...wi()]}function M$(){return Te()==="master"?{id:"input",title:"Input",controls:[...Ms(),{type:"note",id:"master-note",text:"Internal: no monitor, no nudge."},...wi()]}:Te()==="computer"?{id:"input",title:"Input",controls:[...Ms(),...$$()]}:{id:"input",title:"Input",controls:[...Ms(),..._e.length?[{type:"select",id:"input-device",label:"Input",value:$.input?.id??"default",options:x$(),onChange:e=>void zx(e)}]:[],Se?{type:"readout",id:"source",label:_e.length?"Format":"Input",value:`${to===2?"Stereo":"Mono"} · ${Math.round((T?.sampleRate??48e3)/100)/10} kHz`}:{type:"button",id:"allow",label:"Allow the mic",on:!1,onPress:()=>void Nt()},...Se||_e.length?[]:[{type:"note",id:"inputs-after",text:"Then choose your input."}],{type:"canvas",id:"meter",label:"Level",paint:"meter",level:Math.min(1,Ut)},{type:"choice",id:"monitor",label:"Monitor",value:$.monitor?"on":"off",options:[{value:"off",label:"Monitor off"},{value:"on",label:"Monitor on"}],onChange:e=>fn(e==="on")},...pf?[{type:"note",id:"processing",text:"Voice processing is on: takes may sound squashed."}]:[],...wi(),{type:"group",id:"input-more",title:"Timing",collapse:"phone",summary:`Round trip ${Wf()} · Nudge ${Uf()}`,controls:[{type:"label",id:"timing-label",text:"Timing"},...G$().controls??[]]}]}}function A$(){const e=W?.metronome?` · click ${$.click?"on":"off"}`:"";if(!$.countIn)return`Count-in off${e}`;const t=$.cue==="sound"?"Click":$.cue==="visual"?"Number":"Both";return`Count-in ${$.countIn} · ${t}${e}`}function Wf(){return $.roundTripMs===null?`${Math.round(no()*1e3)} ms (estimate)`:`${$.roundTripMs} ms`}function Uf(){return`${$.nudgeMs>0?"+":""}${$.nudgeMs} ms`}function S$(){return W?.metronome?[{type:"label",id:"click-label",text:"Click while recording"},{type:"choice",id:"click",label:"Click while recording",value:$.click?"on":"off",options:[{value:"off",label:"Off"},{value:"on",label:"On"}],onChange:e=>{$.click=e==="on",K(),Cn(),z()}},{type:"note",id:"click-note",text:"Never in the take."}]:[]}function E$(){return[{type:"label",id:"count-in-label",text:"Count-in"},{type:"choice",id:"count-in",label:"Count-in",value:String($.countIn),options:[{value:"0",label:"Off"},{value:"4",label:"4 beats"},{value:"8",label:"8 beats"}],onChange:e=>{$.countIn=Number(e)===4?4:Number(e)===8?8:0,K(),z()}},...$.countIn?[{type:"label",id:"cue-label",text:"Count-in cue"},{type:"choice",id:"cue",label:"Cue",value:$.cue,options:[{value:"sound",label:"Click"},{value:"visual",label:"Number"},{value:"both",label:"Both"}],onChange:e=>Qx(e==="sound"||e==="visual"?e:"both")}]:[]]}function T$(){return{id:"takes",title:"Takes",summary:$.takes.length?`${$.takes.length} take${$.takes.length===1?"":"s"}`:"No takes",status:hi,controls:[]}}const Qe=new Map,As=new Set;let Jd=Promise.resolve();function L$(e){Qe.has(e.id)||As.has(e.id)||(As.add(e.id),Jd=Jd.then(async()=>{const t=await rt(e).catch(()=>null);As.delete(e.id),!(!$.takes.includes(e)&&!cn.held.includes(e.id))&&(Qe.set(e.id,t?Rn(t):null),qn())}))}let ve=null,Ss=!1;function Vf(){const e=_(),t=ye.phase;if(t.kind==="waiting")return"Waiting for Master…";if(t.kind==="recording"){const n=e.beatAt(xe()),a=Nn();if(a!==null)return`Count-in · ${a}`;if(n<t.startBeat)return"Waiting for Master…";const o=Math.floor((n-t.startBeat)/ne)+1;return`Recording · bar ${Math.min(o,t.bars)} of ${t.bars}`}if(I.kind!=="idle"){const n=e.beatAt(xe()),a=Nn();if(a!==null)return`Count-in · ${a}`;if(n<I.startBeat){const i=Math.ceil((I.startBeat-n)/ne);return`Armed · recording in ${i} bar${i===1?"":"s"}`}const o=Math.floor((n-I.startBeat)/ne)+1;return`Recording · bar ${Math.min(o,$.bars)} of ${$.bars}`}return""}function C$(){const e=ye.phase,t=ul();if(!T||!t)return;if(e.kind==="waiting"){ve??={id:-1,source:"master",bars:$.bars,builder:new ii(0)};return}if(e.kind!=="recording"||((!ve||ve.id!==e.id)&&(ve={id:e.id,source:"master",bars:e.bars,builder:new ii(e.to-e.from)}),Ss))return;const n=e.from+ve.builder.frames,a=Math.min(e.to,Math.floor(T.currentTime*T.sampleRate)-2048);if(a-n<4096)return;Ss=!0;const o=ve;t.take("master",n,a).then(i=>{i&&ve===o&&(o.builder.add(i),qn())}).catch(()=>{}).finally(()=>{Ss=!1})}function N$(){if(!(I.kind!=="idle"||ye.busy))return null;const t=ve?.bars??$.bars,n=ve?.builder;return{label:Vf(),count:dl($.cue)?Nn():null,source:ye.busy?"master":I.kind!=="idle"?I.from:"mic",peaks:n&&n.totalFrames>0?n.peaks:null,filled:n?.filled??0,bars:Array.from({length:Math.max(0,t-1)},(a,o)=>(o+1)/t)}}function F$(){const e=zt();for(const n of $.takes)L$(n);const t=e.find(n=>n.instance===fe?.to)??e[0];return{takes:[...$.takes].reverse(),selected:$.selected,playing:kt()&&ie?ie.id:null,peaks:n=>Qe.get(n),canSend:e.length>0,sendName:e.length===1?e[0]?.name??"Sampler":"Sampler",picker:fe&&t?{take:fe.take,receivers:e,to:t.instance,target:fe.target,name:fe.name??"",defaultName:(()=>{const n=$.takes.find(a=>a.id===fe?.take);return n?we(n):""})(),sending:ln}:null,sendNote:Re,timing:n=>mf(n),timingDone:bt?{take:bt.take,text:bt.text}:null,live:N$(),hint:Te()==="master"?"Record takes the Master on the next bar.":"Record takes the mic on the next bar.",tempo:W?"the Studio tempo":`${Math.round(_().bpm)} BPM`,drop:ia?{...ia,next:$.nextId,bpm:Math.round(_().bpm)}:null,undoSteps:n=>He.count(n).undo,now:Date.now()}}const Va=new F1({load:()=>dn.click(),select:e=>void We(e),play:e=>void jl(e),preload:e=>t$(e),rename:Cf,openSend:e=>vf(e),pickTo:e=>{const t=zt().find(n=>n.instance===e);t&&fe&&(fe={...fe,to:t.instance,target:yf(t)}),z()},pickTarget:e=>{fe&&(fe={...fe,target:e}),z()},pickName:e=>{fe&&(fe={...fe,name:e})},send:()=>void El(),cancelSend:()=>{ln||(fa(),z())},download:e=>void Dl(e),remove:e=>void Tf(e),setRegion:Bl,undo:e=>Ol(e),redo:e=>Il(e),setSnap:Hl,zeros:b$,setNormalize:(e,t)=>void _l(e,t),setShift:(e,t)=>void zi(e,t),matchTiming:Ox,dismissTiming:_x,undoTiming:Ix,cancelRecording:()=>ma(),openEditor:e=>void Qf(e)});function qn(){Va.render(F$())}let ia=null,Kn=0;function Gf(e){const t=[...e.dataTransfer?.items??[]].map(a=>({kind:a.kind,type:a.type})),n=w1(t);return n==="none"?null:{kind:n,count:t.filter(a=>a.kind==="file").length}}function qi(e){e?.kind===ia?.kind&&e?.count===ia?.count||(ia=e,qn())}document.addEventListener("dragenter",e=>{const t=Gf(e);t&&(e.preventDefault(),Kn++,qi(t))});document.addEventListener("dragover",e=>{const t=Gf(e);t&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=t.kind==="other"?"none":"copy"),qi(t))});document.addEventListener("dragleave",e=>{ia&&(Kn=Math.max(0,Kn-1),(Kn===0||!e.relatedTarget)&&(Kn=0,qi(null)))});document.addEventListener("drop",e=>{const t=[...e.dataTransfer?.files??[]];if(!t.length)return;e.preventDefault(),Kn=0,qi(null);const n=t.filter(_d),a=t.filter(o=>!_d(o));n.length?zr(n).then(()=>{a.length&&(hi=`${hi} Not audio, so not loaded: ${a.map(o=>o.name).join(", ")}.`.trim(),z())}):zr(t)});let N=null,Ga=0;const ke=new ex({take:()=>{const e=N&&$.takes.find(t=>t.id===N?.id);return e&&N?{meta:e,data:N.data}:null},setRegion:(e,t,n)=>{N&&Bl(N.id,e,t,n)},history:()=>{if(!N)return null;const e=He.count(N.id),t=Yt.get(N.id)??null;return{undo:e.undo,redo:e.redo,next:He.peek(N.id),words:t?.text??m1(e.undo),moved:t&&t.which!=="none"?{which:t.which,at:t.at}:null}},undo:()=>{N&&Ol(N.id)},redo:()=>{N&&Il(N.id)},setSnap:e=>{N&&Hl(N.id,e)},setCrossfade:(e,t)=>{N&&Bf(N.id,e,t)},setNormalize:e=>{N&&_l(N.id,e)},setShift:e=>{N&&zi(N.id,e)},play:()=>{N&&jl(N.id)},playPos:()=>{const e=zl();return N&&e.id===N.id&&e.at>=0?e.at:null},timingWords:e=>`${vl(e.shiftMs??0)}${e.tripMs?` · ${H$(e.tripMs)} round trip taken off when recorded`:""}`,close:()=>Zf(),sendInfo:()=>z$(),send:e=>void R$(e),sendSnippets:e=>void B$(e),sendWords:()=>N&&Re?.take===N.id?Re.text:"",snippets:()=>{const e=N&&$.takes.find(t=>t.id===N?.id);return e?{slots:je(e),recalled:lt.get(e.id)??null,queued:g$(e.id),message:Ft?.id===e.id?Ft.text:""}:null},saveSnippet:()=>{N&&h$(N.id)},storeSnippet:e=>{N&&f$(N.id,e)},clearSnippet:e=>{N&&m$(N.id,e)},recallSnippet:(e,t)=>{N&&If(N.id,e,t)},tune:()=>qf(),setTune:(e,t)=>{N&&Pl(N.id,e,t)},setNatural:e=>{N&&Df(N.id,e)},tuneDone:()=>{N&&He.close(N.id)},match:()=>p$(),tuneTo:e=>{const t=N&&$.takes.find(o=>o.id===N?.id),n=t&&N&&Ri(t,N.data);if(!t||!n)return;const a=Fk(n,Li(t,_().bpm,De(t,V(t))),e);a!==null&&Pf(t,a)},osc:()=>em(),oscKeys:{press:(e,t,n)=>ki(e,t,n),release:e=>gt.release(e),octave:e=>Jf(Ka+e),send:e=>void tm(e)},cycles:e=>{const t=N&&$.takes.find(n=>n.id===N?.id);return t&&N?Fn(t,N.data,e).cycles:1},add:()=>P$(),addToSong:e=>void Xf(e),undoAdd:()=>_$(),showSong:()=>W?.song?.show()});document.body.append(ke.el);let Ht=!1;function z$(){if(!W?.sendAudio)return null;const e=zt()[0];if(!e)return W.addInstrument?{name:"NYX",pads:[],next:"",add:!0,busy:Ht}:null;const t=e.targets.find(n=>!n.filled);return{name:e.brand??e.name,pads:e.targets.map(n=>({id:n.id,filled:!!n.filled,name:_1(n.name)})),next:t?.id??"",add:!1,busy:Ht||ln,batch:!!e.batch&&!!W.sendAudioBatch}}async function D$(e,t=2e4){const n=performance.now()+t;for(;performance.now()<n;){const a=zt().find(o=>o.instance===e);if(a)return a;await new Promise(o=>setTimeout(o,150))}return null}async function R$(e){const t=N?.id;if(!(t===void 0||Ht||ln||!W?.sendAudio)){Ht=!0,ke.sendChanged();try{let n=zt()[0];if(!n){const o=W.addInstrument?.({v:1,type:"nyx"})??null;Re={take:t,text:"Adding a Sampler…"},ke.sendChanged();const i=o?await D$(o):null;if(!i){Re={take:t,text:"Not sent: the Sampler didn't open in time. Try again."};return}n=i}const a=e??n.targets.find(o=>!o.filled)?.id??"";if(!a){Re={take:t,text:`Not sent: every pad on ${n.brand??n.name} holds a sound. Choose a pad.`};return}fe={take:t,to:n.instance,target:a},Ht=!1,await El()}finally{Ht=!1,ke.sendChanged()}}}async function B$(e){const t=N?.id,n=$.takes.find(r=>r.id===t),a=zt()[0];if(!n||Ht||ln||!a?.batch||!W?.sendAudioBatch)return;const o=nf(je(n),a.targets.map(r=>({id:r.id,filled:!!r.filled})),e);if(!o.landings.length)return;Ht=!0,ke.sendChanged();const i=a.brand??a.name;try{const r=await rt(n);if(!r){Re={take:n.id,text:`${we(n)} could not be read.`};return}let l;try{l=await W.sendAudioBatch(a.instance,await I1(n,o,p=>Tl(p,r)))}catch(p){l={ok:!1,reason:"error",message:p instanceof Error?p.message:String(p)}}const c=o.landings.length,d=Ar(o.landings.map(p=>p.pad)),u=o.left.length?` Not sent: ${Da(o.left)}.`:"";Re={take:n.id,text:l.ok?`Sent ${c===1?"1 snippet":`${c} snippets`} to ${i} · ${d}.${u}`:l.reason==="cancelled"?"Not sent: the pads were kept.":`Not sent: ${l.message??l.reason}`}}finally{Ht=!1,ke.sendChanged(),z()}}let zo=!1,jt=null;const q$={beatsPerBar:4,beats:32};function Kf(e){const t=V(e);return De(e,t)?(t.end-t.start)/e.sampleRate/Ae(_().bpm):zn(e,t)}function P$(){const e=W?.song,t=N&&$.takes.find(i=>i.id===N?.id);if(!e||!t)return null;const n=e.info()??q$,a=Kf(t),o=jt?.take===t.id?jt:null;return{here:e.here(),busy:zo,drone:De(t,V(t)),loop:rf(a,n)?.line??null,once:i=>lf(a,i,n).line,beats:Math.max(1,Math.round(n.beats)),beatsPerBar:n.beatsPerBar,said:o?.text??"",undo:!!o?.id}}async function O$(){const e=W?.song;if(!e||!e.open())return null;const t=e.info();return t||new Promise(n=>{const a=()=>{window.clearTimeout(i),o(),n(e.info())},o=e.onChange(()=>{e.info()&&a()}),i=window.setTimeout(a,2e4)})}async function I$(e,t,n){const a=T?.sampleRate??48e3,o=Dn(t,V(e),Ie(e.crossfade),!0),i=o[0]?.length??1,r=Sx(o),l=o.map(y=>Float32Array.from(y,(v,k)=>y[(k+r)%i]??0)),c=hl(l,lh*e.sampleRate),d=Ax(i/e.sampleRate,2**((e.tune?.st??0)/12),n),u=Math.round(n*a),p=Math.round(wx*a),f=new OfflineAudioContext(c.length,p+u,a),m=new AudioBuffer({length:c[0]?.length??1,numberOfChannels:c.length,sampleRate:e.sampleRate});c.forEach((y,v)=>m.copyToChannel(y,v));const g=new AudioBufferSourceNode(f,{buffer:m,loop:!0,playbackRate:d});g.connect(new GainNode(f,{gain:Ct(e)})).connect(f.destination);const b=m.duration;g.start(0,(-(p/a)*d%b+b)%b);const h=await f.startRendering();return Pk(Array.from({length:h.numberOfChannels},(y,v)=>h.getChannelData(v)),p)}function Yf(e){const t=lt.get(e.id),n=t===void 0?null:je(e)[t],o=n&&t!==void 0&&Ha(n,V(e))?` · ${an(t)}`:"";return`${we(e).slice(0,pa-o.length).trim()}${o}`}async function Xf(e){const t=N&&$.takes.find(o=>o.id===N?.id),n=W?.song;if(!t||!n||zo||!await Le()||!T)return;const a=(o,i=null)=>{jt={take:t.id,text:o,id:i}};zo=!0,jt=null,n.here()||a("Adding LUPA…"),ke.sendChanged();try{const o=structuredClone(t),i=Yf(t),r=await rt(o);if(!r)return a(`${we(t)} could not be read.`);const l=await O$();if(!l)return a("Not added: LUPA didn't open in time. Try again.");const c=_().bpm,d=T.sampleRate,u=De(o,V(o)),p=Kf(o),f=e.kind==="loop"?u?{beats:l.beats}:rf(p,l):lf(p,e.at,l);if(!f)return a("Not added: it is longer than LUPA's longest loop, 32 bars.");const m=Math.round(f.beats*Ae(c)*d);let g;if(u&&e.kind==="loop")g=await I$(o,r,f.beats*Ae(c));else{const y=await $l(o,r,{bpm:c,contextRate:d,fx:null,tuned:await oo(o,r,c,d),dry:!0});g=e.kind==="loop"?Mx(y.channels,m,d):cf(y.channels,m,d)}const b=await ue.store(g),h=await n.add({take:Rh(b.id),name:i,beats:f.beats,place:e.kind==="loop"?{kind:"loop"}:e,peaks:qh(g),...b.normalizeDb!==void 0?{normalizeDb:b.normalizeDb}:{}});h.ok?a(Ex(i,h.pass),h.id):a(`Not added: ${h.message}`)}catch(o){a(`Not added: ${o instanceof Error?o.message:String(o)}`)}finally{zo=!1,ke.sendChanged(),z()}}function _$(){if(!jt?.id)return;const e=W?.song?.undo(jt.id);jt={...jt,id:null,text:e?"Taken out of the song.":"It isn't in the song any more."},ke.sendChanged()}W?.song?.onChange(()=>{Oi(),ke.sendChanged()});const H$=e=>`${Number.isInteger(e)?e:e.toFixed(1)} ms`;async function Qf(e){const t=$.takes.find(o=>o.id===e);if(!t)return;const n=++Ga,a=await rt(t);if(n===Ga){if(!a?.length){ae=`${we(t)}'s audio isn't in this browser.`,z();return}N={id:e,data:a,shiftMs:t.shiftMs??0},Le().then(()=>e$(t)),ke.open()||(N=null),Pi()}}function Zf(){Ga++,ke.close(),N=null,Pi()}const va=new Map;function Fn(e,t,n){const a=Ie(e.crossfade),o=JSON.stringify([e.id,e.print??e.created,e.shiftMs??0,n.start,n.end,a]),i=va.get(o);if(i)return i;const r=Dn(t,n,a,!0).slice(0,2).map(Cw),l={key:o,parts:r,cycles:Dw(r)};return va.set(o,l),va.size>24&&va.delete(va.keys().next().value),l}const j$=(e,t)=>Oa(V(e).end-V(e).start,e.sampleRate)?Fn(e,t,V(e)).cycles:1;function ua(){const e=N&&ke.isOpen&&$.takes.find(n=>n.id===N?.id);if(!e)return null;const t=V(e);return De(e,t)&&Oa(t.end-t.start,e.sampleRate)?e:null}let An=null,Ka=Bw;const gt=new Iw((e,t)=>{Le().then(async n=>{!n||!T||(T.state!=="running"&&await T.resume().catch(()=>{}),gt.has(e)&&(An??=new kh(T,()=>ee?.input??Ke),Pi(),An.noteOn(e,t),ke.updateOsc()))})},e=>{An?.noteOff(e),ke.updateOsc()});function ki(e,t,n){const a=ua();a&&(ie?.id===a.id&&kt()&&yi(),gt.press(e,t,n))}function Jf(e){Ka=vh(e),ke.updateOsc()}function Pi(){const e=ua();if(!e||!N){gt.releaseAll(),An?.setWave(null),eu(!1);return}eu(!0),An&&An.setWave({...Fn(e,N.data,V(e)),level:Ct(e)})}let vo=null;function eu(e){if(e===!!vo)return;if(!e){vo?.(),vo=null;return}const t=c=>c instanceof HTMLInputElement&&["text","number","search"].includes(c.type)||c instanceof HTMLTextAreaElement||c instanceof HTMLSelectElement,n=c=>{const d=Ow(c);!d||t(c.target)||(c.preventDefault(),c.stopImmediatePropagation(),!c.repeat&&(d.kind==="octave"?Jf(Ka+d.by):ki(c.code,wh(Ka)+d.semitone,mr)))},a=c=>gt.release(c.code),o=()=>gt.releaseAll(c=>!c.startsWith("m")),i=()=>{document.visibilityState==="hidden"&&o()};addEventListener("keydown",n,!0),addEventListener("keyup",a,!0),addEventListener("blur",o),document.addEventListener("visibilitychange",i);const r=W?.playKeys?.(Rw),l=W?.midiIn?.(c=>{c.kind==="release-all"?gt.releaseAll(d=>d.startsWith("m")):c.kind==="note"&&typeof c.note=="number"&&(c.on?ki(`m${c.note}`,c.note,c.velocity??mr):gt.release(`m${c.note}`))},{keys:!0});vo=()=>{removeEventListener("keydown",n,!0),removeEventListener("keyup",a,!0),removeEventListener("blur",o),document.removeEventListener("visibilitychange",i),r?.(),l?.(),gt.releaseAll()}}let Do=!1,Rr=null;const Ro=()=>{try{return W?.waves?.receivers()??[]}catch{return[]}};function em(){const e=ua();return e?{octave:Ka,held:An?.sounding??[],send:W?.waves?{to:Ro().map(t=>({id:t.instance,name:t.brand??t.name})),busy:Do,said:Rr?.take===e.id?Rr.text:""}:null}:null}async function tm(e){const t=ua(),n=W?.waves;if(!t||!N||!n||Do)return;const a=r=>{Rr={take:t.id,text:r},ke.updateOsc()},o=V(t),i={name:Yf(t),sampleRate:t.sampleRate,channels:Dn(N.data,o,Ie(t.crossfade),!0).slice(0,2),cycles:Fn(t,N.data,o).cycles};Do=!0,gt.releaseAll();try{let r=Ro().find(c=>c.instance===e)??Ro()[0];if(!r){a("Adding ASTRID…");const c=W?.addInstrument?.({v:1,type:"astrid-synth"})??null,d=performance.now()+2e4;for(;c&&!r&&performance.now()<d;)await new Promise(u=>setTimeout(u,150)),r=Ro().find(u=>u.instance===c);if(!r)return a("Not sent: ASTRID didn't open in time. Try again.")}const l=await n.send(r.instance,i);a(l.ok?`${i.name} is on ${r.brand??r.name}'s ${l.targetName??"OSC 1"}. Undo is there.`:`Not sent: ${l.message??l.reason}`)}catch(r){a(`Not sent: ${r instanceof Error?r.message:String(r)}`)}finally{Do=!1,ke.updateOsc()}}function Oi(){if(!N||!ke.isOpen)return;const e=$.takes.find(n=>n.id===N?.id);if(!e){Zf();return}const t=e.shiftMs??0;if(t!==N.shiftMs){const n=N.id;N.shiftMs=t;const a=++Ga;rt(e).then(o=>{a!==Ga||!N||N.id!==n||!o?.length||(N.data=o,ke.refresh())})}ke.refresh(),Pi()}const Ii=new Map;function nm(e,t,n){ee?.setParam(e,t,n),z()}function W$(e,t){const n="hacks-eq-graph";return Ii.set(n,"hack:eq:graph"),qg(ee,e,{id:n,on:t,set:(a,o)=>nm(e,a,o),help:{graph:St["hack:eq:graph"],low:St["hack:eq:node:low"],lowmid:St["hack:eq:node:lowmid"],mid:St["hack:eq:node:mid"],highmid:St["hack:eq:node:highmid"],high:St["hack:eq:node:high"]}})}function tu(e,t,n){const a=Number(ee?.getParam(t,n.key)??n.default),o=`hacks-${t}-${n.key}`;Ii.set(o,`hack:${e}:${n.key}`);const i=r=>nm(t,n.key,r);return n.options?{type:"select",id:o,label:n.label,value:String(a),options:n.options.map(r=>({value:String(r.value),label:r.label})),onChange:r=>i(Number(r))}:{type:"slider",id:o,label:n.label,min:n.min,max:n.max,step:n.step??.001,taper:Db(n),value:a,valueText:yu(n,a,_().bpm),onChange:i}}function U$(e){const t=ee?.getChain().find(n=>n.type===e)?.id??e;return ee?ee.getParam(t,"bypass")===!1:!1}function nu(e,t){const n=ee?.getChain().find(r=>r.type===e)?.id??e,a=Oe(e),o=a?.dials??[],i=r=>!!a?.fold||!!r.more;return Ii.set(`hacks-${e}`,`hack:${e}`),{type:"fx",id:`hacks-${e}`,title:a?.label??e,depth:t,on:ee?ee.getParam(n,"bypass")===!1:!1,onToggle:r=>{ee?.setParam(n,"bypass",!r),z()},controls:[...e==="eq"?[W$(n,ee?ee.getParam(n,"bypass")===!1:!1)]:[],...o.filter(r=>!i(r)).map(r=>tu(e,n,r))],more:o.filter(r=>i(r)).map(r=>tu(e,n,r)),...a?.fold?{moreLabel:a.fold}:{},maxHelp:St["hack:max"],meter:Tu(ee,n)??void 0,meterHelp:St["hack:meter"]}}function V$(){return{id:"hacks",title:"Hacks",controls:[{type:"group",id:"hacks-cards",title:"EQ & Compressor",collapse:"phone",summary:kn.map(e=>`${Oe(e)?.label??e} ${U$(e)?"on":"off"}`).join(" · "),controls:[nu("eq",1),nu("compressor",2)]}]}}function G$(){return{id:"timing",title:"Timing",controls:[{type:"readout",id:"roundtrip",label:"Round trip",value:Wf()},{type:"button",id:"calibrate",label:aa?"Listening…":"Calibrate",on:aa,onPress:()=>void i$()},{type:"slider",id:"nudge",label:"Nudge",min:-10,max:10,step:.5,value:$.nudgeMs,valueText:Uf(),onChange:e=>{$.nudgeMs=e,K(),z()}}]}}const K$="http://www.w3.org/2000/svg",Wn=(e,t)=>{const n=document.createElementNS(K$,e);for(const[a,o]of Object.entries(t))n.setAttribute(a,o);return n},Br=Q("div",{class:"lucy-vp","data-lucy":"vp"}),am=Q("span",{class:"lucy-meter-fill"}),Vl=Q("span",{class:"lucy-meter-mark","aria-hidden":"true"}),Fe=Q("div",{class:"lucy-meter",role:"meter","aria-label":"Mic level","aria-valuemin":String(pn),"aria-valuemax":String(Za),"data-lucy":"meter"},am,Vl),om=Q("span",{class:"nc-label"},"Mic"),Y$=Q("div",{class:"lucy-mic"},om,Fe),Gl=Q("div",{class:"lucy-vp-body"});Br.append(Y$,Gl);U("mic-meter",om,Fe);U("mic-mark",Vl);let qr=Number.NEGATIVE_INFINITY;const au=1500,ou=e=>Math.max(0,Math.min(1,(e-pn)/(Za-pn)));Fe.addEventListener("pointerdown",e=>{const t=o=>{const i=Fe.getBoundingClientRect();if(i.width<=0)return;const r=Math.max(0,Math.min(1,(o-i.left)/i.width));ue.setThreshold(pn+r*(Za-pn))};Fe.setPointerCapture?.(e.pointerId),Fe.dataset.drag="",t(e.clientX);const n=o=>t(o.clientX),a=()=>{delete Fe.dataset.drag,Fe.removeEventListener("pointermove",n),Fe.removeEventListener("pointerup",a),Fe.removeEventListener("pointercancel",a)};Fe.addEventListener("pointermove",n),Fe.addEventListener("pointerup",a),Fe.addEventListener("pointercancel",a)});function X$(){const e=Te()==="mic"?!!Se:Te()==="computer"?!!ze:!1,t=Lo($.lupa.thresholdDb),n=Ut>0?20*Math.log10(Ut):-120,a=e&&Ut>=t;a&&(qr=performance.now()),am.style.width=`${e?ou(n)*100:0}%`,Vl.style.left=`${ou($.lupa.thresholdDb)*100}%`,Fe.toggleAttribute("data-loud",a),Fe.toggleAttribute("data-off",!e),Fe.setAttribute("aria-valuenow",String(Math.max(pn,Math.round(n)))),Fe.setAttribute("aria-valuetext",e?`${Math.round(n)} dB`:"Off")}function Q$(){const e=Te();return e==="master"?{text:"Recording the Master: no mic.",warn:!1,allow:!1}:e==="computer"?ze?performance.now()-qr<au?{text:"Computer audio on · loud enough",warn:!1,allow:!1}:{text:"Computer audio on · quiet",warn:!1,allow:!1}:{text:"Choose a tab or screen to record.",warn:!1,allow:!1}:Se?performance.now()-qr<au?{text:"Mic on · loud enough",warn:!1,allow:!1}:{text:"Mic on · too quiet — sing louder or lower the threshold",warn:!0,allow:!1}:{text:"Allow the mic to record.",warn:!1,allow:!0}}function wa(e,t,n={}){const r=Wn("svg",{viewBox:"0 0 400 40",preserveAspectRatio:"none","aria-hidden":"true"});r.append(Wn("line",{class:"base",x1:"0",x2:String(400),y1:String(20),y2:String(20)}));for(let d=1;d<e;d++){const u=String(d*400/e);r.append(Wn("line",{class:"bar",x1:u,x2:u,y1:"0",y2:String(40)}))}if(t.length>1){const d=Math.min(1,t.length/128),u=t.map((m,g)=>{const b=g/Math.max(1,t.length-1)*d*400,h=n.quiet?.6:Math.max(.6,m*(40/2-3));return[b,h]}),p=u.map(([m,g])=>`${m.toFixed(1)},${(20-g).toFixed(1)}`),f=[...u].reverse().map(([m,g])=>`${m.toFixed(1)},${(20+g).toFixed(1)}`);r.append(Wn("path",{class:"wave",d:`M${p.join(" L")} L${f.join(" L")} Z`}))}if(n.kept!==void 0&&n.kept<1){const d=String(n.kept*400);r.append(Wn("line",{class:"cut",x1:d,x2:d,y1:"0",y2:String(40)}))}const l=Wn("line",{class:"head",x1:"0",x2:"0",y1:"0",y2:String(40)});l.setAttribute("visibility",n.head===null||n.head===void 0?"hidden":"visible"),n.head!==null&&n.head!==void 0&&(l.setAttribute("x1",String(n.head*400)),l.setAttribute("x2",String(n.head*400))),r.append(l);const c=Q("div",{class:"lucy-strip","data-lucy":"strip"});return n.quiet&&(c.dataset.quiet=""),c.append(r),n.start&&c.append(Q("span",{class:"lucy-dot lucy-strip-start","data-hollow":""})),c}const ka=e=>Q("div",{class:"lucy-bars",style:`--lucy-bars:${e}`,"aria-hidden":"true"},...Array.from({length:e},(t,n)=>Q("span",{},String(n+1)))),xa=(e=!1)=>Q("span",{class:"lucy-dot","aria-hidden":"true",...e?{"data-hollow":""}:{}}),et=(e,...t)=>Q("p",{class:"lucy-line",...e},...t),At=e=>Q("span",{class:"lucy-sub"},e),$a=(...e)=>Q("p",{class:"lucy-help"},...e),im=(e,t,n)=>{const a=Q("button",{type:"button",class:"lucy-link","data-lucy":t},e);return a.addEventListener("click",n),a},sm=()=>Ln()?_().beatAt(xe()):null;function rm(e){if(e.kind!=="recording")return null;const t=sm();return t===null?null:Math.max(0,Math.min(1,(t-e.beat)/e.lengthBeats))}const Z$=e=>{const t=Math.max(1,Math.ceil(e/4-1e-6));return t===1?"bar 1":`bars 1–${t}`};function J$(){const e=ue.voice,t=ue.jammingNow(),n=[];if(!Bn()&&(I.kind!=="idle"||ye.busy)){const o=Nn(),r=_().beatAt(xe()),l=ye.phase;if(o!==null)return n.push(et({"data-lucy":"count"},Q("span",{class:"lucy-big"},String(o)),At(`Count-in · then ${$.bars} bar${$.bars===1?"":"s"}`))),{key:`count|${o}`,nodes:n};if(l.kind==="waiting"||l.kind==="recording"&&r<l.startBeat)return n.push(et({"data-lucy":"take-line"},xa(!0),"Waiting for the Master")),{key:"master-wait",nodes:n};if(l.kind==="recording"){const c=Math.min(l.bars,Math.floor((r-l.startBeat)/4)+1);return n.push(et({"data-lucy":"take-line"},xa(),"Recording the Master",At(`· bar ${c} of ${l.bars}`))),{key:`master|${c}`,nodes:n}}if(I.kind!=="idle"&&r<I.startBeat){const c=Math.ceil((I.startBeat-r)/4);return n.push(et({"data-lucy":"take-line"},xa(!0),"Armed",At(`· recording in ${c} bar${c===1?"":"s"}`))),{key:`armed|${c}`,nodes:n}}if(I.kind!=="idle"){const c=Math.min($.bars,Math.floor((r-I.startBeat)/4)+1);return n.push(et({"data-lucy":"take-line"},xa(),"Recording a take",At(`· bar ${c} of ${$.bars}`))),{key:`rec|${c}`,nodes:n}}}const a=o=>Math.max(1,Math.round(o/4));switch(e.kind){case"idle":return t&&n.push($a("Lupa is playing · records the next loop as a pass")),{key:`idle|${t}`,nodes:n};case"asking":return n.push(et({"data-lucy":"voice-line"},At("Asking Lupa for its next loop…"))),{key:"asking",nodes:n};case"armed":{const o=sm(),i=o===null?null:Math.max(1,Math.ceil(e.beat-o-1e-9)),r=o===null?null:ue.loopAt(o),l=e.started||!r?i!==null&&o!==null&&o>=e.beat-4?`Lupa is starting: count-in beat ${Math.min(4,Math.max(1,5-i))} of 4.`:"Lupa is starting.":`Lupa is on bar ${r.bar} of ${r.bars}, beat ${r.beat}. Records from bar 1.`;return n.push(Q("div",{class:"lucy-big","data-lucy":"starts-in"},i===null?"Starts soon…":`Starts in ${i}…`),et({},At(l)),wa(a(e.lengthBeats),[],{start:!0}),ka(a(e.lengthBeats))),{key:`armed|${i}|${l}`,nodes:n}}case"recording":{const o=a(e.lengthBeats),i=rm(e)??0,r=Math.min(o,Math.floor(i*o)+1);return n.push(et({"data-lucy":"voice-line"},xa(),`Recording voice pass ${e.pass}`,At(`· bar ${r} of ${o}`)),wa(o,e.peaks,{head:i}),ka(o),$a("Lupa records this one loop, then goes back to Play by itself. Cancel throws this loop away.")),{key:`rec|${r}|${e.peaks.length}`,nodes:n}}case"saving":{const o=a(e.lengthBeats);return n.push(et({"data-lucy":"voice-line"},At(`Keeping voice pass ${e.pass}…`)),wa(o,e.peaks),ka(o)),{key:`saving|${e.peaks.length}`,nodes:n}}case"added":{const o=a(e.lengthBeats),i=e.keptBeats<e.lengthBeats-.001;return n.push(et({"data-lucy":"voice-line","data-done":""},Q("span",{"aria-hidden":"true"},"✓"),`Voice pass ${e.pass} added`,At(i?`(${Z$(e.keptBeats)}, the jam stopped)`:t?"· Lupa is back in Play":"")),wa(o,e.peaks,{kept:e.keptBeats/e.lengthBeats}),ka(o),$a(im("Undo","undo",()=>ue.undo())," removes it from Lupa.")),{key:`added|${e.pass}|${i}|${t}`,nodes:n}}case"quiet":{const o=a(e.lengthBeats);return n.push(et({"data-lucy":"voice-line","data-warn":""},"Too quiet: this loop was not kept"),wa(o,e.peaks,{quiet:!0}),ka(o),$a("The mic never reached the mark. Sing closer or louder, or drag the mark left, then press Record another.")),{key:`quiet|${t}`,nodes:n}}case"undone":return n.push(et({"data-lucy":"voice-line"},At(`Voice pass ${e.pass} is out of Lupa.`))),t&&n.push($a("Lupa is playing · records the next loop as a pass")),{key:`undone|${t}`,nodes:n};case"failed":return n.push(et({"data-lucy":"voice-line","data-warn":""},e.text)),{key:`failed|${e.text}`,nodes:n}}}let iu="",su=Number.NEGATIVE_INFINITY;function Kl(e=!0){X$();const t=performance.now();(e||t-su>=100)&&(su=t,eM()),tM()}function eM(){const e=Q$(),{key:t,nodes:n}=J$(),a=`${e.text}|${e.allow}|${t}`;if(a!==iu){iu=a;const o=Q("p",{class:"lucy-status",role:"status","data-lucy":"mic-status"},e.text);e.warn&&(o.dataset.warn=""),e.allow&&o.append(" ",im("Allow the mic","allow-mic",()=>void Nt())),Gl.replaceChildren(o,...n)}}function tM(){const e=rm(ue.voice);if(e!==null){const t=Gl.querySelector(".lucy-strip .head");if(t){const n=String(e*400);t.setAttribute("x1",n),t.setAttribute("x2",n)}}}function nM(e){const t=e?.querySelector('[data-nc-id="arm"]');if(!t||!e)return;let n=t;for(;n.parentElement&&n.parentElement!==e&&!n.parentElement.matches(".nc-module-body, .nc-section, [role=group]");)n=n.parentElement;n.nextElementSibling!==Br&&n.after(Br);const a=t.matches("button")?t:t.querySelector("button");if(a){const o=Bn()?ue.busy?"stop":"rec":"";(a.getAttribute("data-lucy-mark")??"")!==o&&(o?a.setAttribute("data-lucy-mark",o):a.removeAttribute("data-lucy-mark"));const i=a.textContent??"";a.getAttribute("data-lucy-words")!==i&&(a.hasAttribute("data-lucy-words")&&(a.removeAttribute("data-lucy-fade"),a.offsetWidth,a.setAttribute("data-lucy-fade","")),a.setAttribute("data-lucy-words",i))}}function lm(e,t){if(e.update(t),t.id==="takes"){const a=e.el.querySelector(".nc-module-body");a&&Va.el.parentElement!==a&&a.append(Va.el)}const n=[...t.controls??[],...(t.sections??[]).flatMap(a=>a.controls)];jv(e.el,t.id,n,a=>Ii.get(a)??a),t.id==="transport"&&(nM(e.el.querySelector(".nc-module-body")),Kl())}const Yl=[w$,M$,T$,V$].map(e=>({def:e,handle:dv(e())}));uv(Ul,Yl.map(e=>e.handle),"adjacent");Ul.dataset.lucyLayout="";z();function z(){for(const e of Yl)lm(e.handle,e.def());qn(),Oi(),aM()}function aM(){const e=document.querySelector('[data-nc-id="hacks-compressor"]');if(!e)return;const t=ee?.getChain().find(a=>a.type==="compressor")?.id??"compressor",n=$v(e,{source:Tu(ee,t),color:"var(--nc-ui-instrument-lucy)",threshold:()=>{const a=ee?.getParam(t,"threshold_db");return typeof a=="number"?a:null},on:()=>ee?ee.getParam(t,"bypass")===!1:!1});U("comp-gauge",n)}function oM(){const e=Yl[1];e&&lm(e.handle,e.def()),Kl(!1)}let ru="";const iM=document.title;let lu="",cu=0;const sM=matchMedia("(prefers-reduced-motion: reduce)");let du="",uu=0,pu=!1;function cm(e){ue.tick();const t=Bn();if(t!==pu&&(pu=t,z()),Kl(!1),e-uu>1e3){uu=e;const d=JSON.stringify(zt().map(u=>[u.instance,u.name,u.targets.map(p=>p.name)]));d!==du&&(du=d,z())}if(I.kind!=="idle"){const d=_();I.kind==="armed"&&d.beatAt(xe())>=I.startBeat&&(I={...I,kind:"recording"})}const n=dl($.cue)?Nn():null,a=Iv(iM,n);document.title!==a&&(document.title=a);const o=y$(),i=Vf();(o!==ru||i!==lu)&&(ru=o,lu=i,z()),ye.busy&&C$(),e-cu>3e4&&(cu=e,qn());const r=zl(),l=r.id===null?void 0:$.takes.find(d=>d.id===r.id);let c=r.at;if(sM.matches&&l&&c>=0){const d=l.frames/l.sampleRate/Ae(l.bpm);c=Math.floor(c*d)/d}Va.setPlayhead(kt()?r.id:null,c),requestAnimationFrame(cm)}requestAnimationFrame(cm);Fx.start();if(W)Le().then(()=>We($.selected)),W.providePreset?.({format:wl,version:ui,get:()=>s1($),set:r$});else{const e=()=>{Le().then(()=>We($.selected))};document.addEventListener("pointerdown",e,{once:!0,capture:!0}),document.addEventListener("keydown",e,{once:!0,capture:!0})}window.__lucy={state:$,clock:Kt,get playing(){return le&&{id:le.id,when:le.when,start:le.start,length:le.length,rate:le.rate,drone:!!Y?.drone,loopFrames:Y&&Y.node.buffer!==ie?.audio?Y.node.buffer?.length??null:null}},get snippetQueue(){return Me&&{id:Me.id,slot:Me.slot,when:Me.when}},lupa:ue,get recordLabel(){return jf()},get voiceMode(){return Bn()},get ctx(){return T},get phase(){return I},get master(){return ye.phase},get count(){return yt&&{id:yt.id,times:yt.times,badge:yt.badge}},pressRecord:()=>gf(),setSource:ao,get inputs(){return _e},get inputDeviceId(){return xn},get computer(){return ze&&{label:ze.label,channels:ze.channels}},get notice(){return ae},shareComputer:ff,stopComputer:gi,receivers:zt,openSend:vf,cards:Va,trash:cn,playheadAt:zl,heardNow:Af,beatAtContext:e=>_().beatAt(e-(Mn?.offset??0)),get playStart(){return le?.when??null},get out(){return Ke},get peaks(){return Qe},get live(){return ve},removeTake:Tf,rename:Cf,setRegion:Bl,undoSteps:e=>He.count(e),undoRegion:Ol,redoRegion:Il,setSnap:Hl,setCrossfade:Bf,setNormalize:_l,get playGain(){return Y?Y.gain.gain.value:null},playTake:jl,download:Dl,get sendPick(){return fe},set sendPick(e){fe=e,z()},sendTake:El,notesOf:(e,t)=>Ll.notes(e,t),setTune:Pl,setNatural:Df,tuneView:qf,addToSong:Xf,osc:{press:ki,release:e=>gt.release(e),view:em,loop:()=>{const e=ua();return e&&N?Fn(e,N.data,V(e)):null},send:tm,async render(e,t,n=48e3){const a=ua();if(!a||!N)return[];const o=new OfflineAudioContext(2,Math.round((t+.2)*n),n),i=new kh(o,()=>o.destination);i.setWave({...Fn(a,N.data,V(a)),level:Ct(a)});for(const l of e)i.noteOn(l,mr);o.suspend(t).then(()=>{i.allOff(),o.resume()});const r=await o.startRendering();return[0,1].map(l=>r.getChannelData(l))}},get added(){return jt},get lastHeard(){return Cr},heard:async e=>{const t=$.takes.find(a=>a.id===e),n=t?await rt(t):null;return t&&n?Tl(t,n):null},get sendNote(){return Re},get level(){return Ut},get fx(){return ee},roundTrip:no,toContext:wt,takeAudio:e=>{const t=$.takes.find(n=>n.id===e);return t?Xe.load(t):null},takePlayed:e=>{const t=$.takes.find(n=>n.id===e);return t?rt(t):null},repaint:()=>z(),openEditor:e=>Qf(e),testTake:async(e=1)=>{if(!await Le()||!T)return null;const t=$.nextId++,n=T.sampleRate,a=Math.round(e*ne*60/_().bpm*n),o=new Float32Array(a);for(let l=0;l<a;l++)o[l]=.3*Math.sin(2*Math.PI*220*l/n);const i=[o],r={id:t,bars:e,bpm:_().bpm,sampleRate:n,channels:1,frames:a,created:new Date().toISOString(),saved:!1,source:"mic",normalize:{on:!0,gainDb:Vt(i,n)}};return Qe.set(t,Rn(i)),r.print=Lt(i),r.saved=await Xe.save(t,i),$.takes.push(r),$.selected=t,K(),await We(t),t},async testInput(e,t=1){if(!await Le()||!T||!be||!hn)return;const n=e(T);n.connect(be),n.connect(hn),Se=n,to=t,z()}};
