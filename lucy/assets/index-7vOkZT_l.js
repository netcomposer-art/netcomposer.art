(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&a(r)}).observe(document,{childList:!0,subtree:!0});function n(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(o){if(o.ep)return;o.ep=!0;const i=n(o);fetch(o.href,i)}})();const Hn=1e-9;function Zm(e,t,n,a=120){return Number.isFinite(e)?Math.min(n,Math.max(t,e)):Math.min(n,Math.max(t,a))}class tl{minBpm;maxBpm;maxPoints;segs;constructor(t={}){this.minBpm=t.minBpm??1,this.maxBpm=t.maxBpm??999,this.maxPoints=Math.max(2,t.maxPoints??4096);const n=t.anchor??{beat:0,time:0};this.segs=[{beat:n.beat,time:n.time,bpm:this.clamp(t.bpm??120)}]}get anchor(){return{beat:this.segs[0].beat,time:this.segs[0].time}}get points(){return this.segs.map(t=>({beat:t.beat,bpm:t.bpm}))}get bpm(){return this.segs[this.segs.length-1].bpm}clamp(t){return Zm(t,this.minBpm,this.maxBpm,this.segs?.[this.segs.length-1]?.bpm??120)}reset(t,n){const a=n.filter(r=>Number.isFinite(r.beat)&&Number.isFinite(r.bpm)).slice().sort((r,l)=>r.beat-l.beat);let o=a.length?a[0].bpm:this.bpm;for(const r of a)r.beat<=t.beat+Hn&&(o=r.bpm);const i=[{beat:t.beat,time:t.time,bpm:this.clamp(o)}];for(const r of a){if(r.beat<=t.beat+Hn)continue;const l=this.clamp(r.bpm);l!==i[i.length-1].bpm&&i.push({beat:r.beat,time:0,bpm:l})}this.segs=i,this.recompute(1)}restart(t,n=this.bpm){this.segs=[{beat:t.beat,time:t.time,bpm:this.clamp(n)}]}setTempoAt(t,n){if(t=this.clamp(t),!Number.isFinite(n)||n<=this.segs[0].beat+Hn){this.segs=[{...this.segs[0],bpm:t}];return}for(;this.segs.length>1&&this.segs[this.segs.length-1].beat>=n-Hn;)this.segs.pop();this.segs[this.segs.length-1].bpm!==t&&(this.segs.push({beat:n,time:0,bpm:t}),this.recompute(this.segs.length-1),this.segs.length>this.maxPoints&&this.prune(this.segs[this.segs.length-this.maxPoints].beat))}rampTempo(t,n,a,o=.25){const i=this.bpmAt(n);if(!(a>0)||!(o>0)){this.setTempoAt(t,n);return}const r=Math.max(1,Math.round(a/o));this.setTempoAt(i,n);for(let l=1;l<=r;l++)this.setTempoAt(i+(t-i)*l/r,n+a*(l-1)/r)}prune(t){let n=0;for(let a=1;a<this.segs.length;a++)this.segs[a].beat<=t&&(n=a);n>0&&(this.segs=this.segs.slice(n))}bpmAt(t){return this.segAtBeat(t).bpm}timeAt(t){const n=this.segAtBeat(t);return n.time+(t-n.beat)*60/n.bpm}beatAt(t){const n=this.segAtTime(t);return n.beat+(t-n.time)*n.bpm/60}clone(){const t=new tl({minBpm:this.minBpm,maxBpm:this.maxBpm,maxPoints:this.maxPoints});return t.segs=this.segs.map(n=>({...n})),t}shift(t){this.segs[0].time+=t,this.recompute(1)}recompute(t){for(let n=Math.max(1,t);n<this.segs.length;n++){const a=this.segs[n-1];this.segs[n].time=a.time+(this.segs[n].beat-a.beat)*60/a.bpm}}segAtBeat(t){const n=this.segs;for(let a=n.length-1;a>0;a--)if(n[a].beat<=t+Hn)return n[a];return n[0]}segAtTime(t){const n=this.segs;for(let a=n.length-1;a>0;a--)if(n[a].time<=t+Hn)return n[a];return n[0]}}const Jm=Object.freeze({beatsPerBar:4,beatUnit:4}),Jn=1e-9;function eg(e){return Math.floor(e+Jn)}function Uu(e,t,n=!1){if(!(t>0))return e;const o=Math.ceil(e/t-Jn)*t;return n&&o<=e+Jn?o+t:o}class tg{tempo;meter;startTime=null;stopTime=null;stoppedBeat=0;constructor(t={}){this.tempo=new tl({bpm:t.bpm,minBpm:t.minBpm,maxBpm:t.maxBpm}),this.meter={...t.meter??Jm}}get bpm(){return this.tempo.bpm}get running(){return this.startTime!==null&&this.stopTime===null}isPlayingAt(t){return this.startTime!==null&&t>=this.startTime-Jn&&(this.stopTime===null||t<this.stopTime-Jn)}start(t){const n=t.beat??0;this.tempo.restart({beat:n,time:t.at},t.bpm??this.tempo.bpm),this.startTime=t.at,this.stopTime=null,this.stoppedBeat=n}stop(t){if(this.startTime===null)return;const n=Math.max(t.at,this.startTime);this.stoppedBeat=this.tempo.beatAt(n),this.stopTime=n}reset(t=0){this.startTime=null,this.stopTime=null,this.stoppedBeat=t}setTempo(t,n){if(!this.running||n===void 0){const a=this.tempo.anchor;return this.tempo.setTempoAt(t,a.beat),a.beat}return this.tempo.setTempoAt(t,n),n}beatAt(t){return this.startTime===null?this.stoppedBeat:this.stopTime!==null&&t>=this.stopTime-Jn?this.stoppedBeat:this.tempo.beatAt(t)}timeAt(t){return this.tempo.timeAt(t)}position(t){const n=Math.max(1,this.meter.beatsPerBar),a=eg(t/n),o=Math.max(0,t-a*n);return{beat:t,bar:a,beatInBar:o,barPhase:o/n}}nextBar(t,n=!1){return Uu(t,Math.max(1,this.meter.beatsPerBar),n)}get anchor(){return this.tempo.anchor}get tempoPoints(){return this.tempo.points}}const Vu="nc-clock/snapshot",Gu=1;function ng(e,t="local"){return{format:Vu,version:Gu,timebase:t,anchor:e.tempo.anchor,tempo:e.tempo.points,meter:{...e.meter},playing:e.running,startTime:e.startTime,stopTime:e.stopTime,stoppedBeat:e.stoppedBeat}}function ag(e,t){const n=og(t);e.tempo.reset(n.anchor,n.tempo),e.meter={...n.meter},e.startTime=n.startTime,e.stopTime=n.stopTime,e.stoppedBeat=n.stoppedBeat}const qt=e=>typeof e=="number"&&Number.isFinite(e),Mc=e=>e===null||qt(e);function og(e){const t=e,n=a=>{throw new TypeError(`Invalid nc-clock snapshot: ${a}`)};return(!t||typeof t!="object")&&n("not an object"),t.format!==Vu&&n("format"),(!qt(t.version)||Math.floor(t.version)!==Gu)&&n(`unsupported version ${String(t.version)}`),(!t.anchor||!qt(t.anchor.beat)||!qt(t.anchor.time))&&n("anchor"),(!Array.isArray(t.tempo)||!t.tempo.length||!t.tempo.every(a=>a&&qt(a.beat)&&qt(a.bpm)&&a.bpm>0))&&n("tempo"),(!t.meter||!qt(t.meter.beatsPerBar)||t.meter.beatsPerBar<1||!qt(t.meter.beatUnit))&&n("meter"),(!Mc(t.startTime)||!Mc(t.stopTime)||!qt(t.stoppedBeat))&&n("transport times"),t}class ig{transport;timebase;authority=null;listeners=new Set;constructor(t={}){this.transport=new tg(t),this.timebase=t.timebase??"local"}get external(){return this.authority!==null}setAuthority(t){this.authority=t}onChange(t){return this.listeners.add(t),()=>{this.listeners.delete(t)}}subscribe(t){const n=this.onChange(t);return t({kind:"snapshot",snapshot:this.toSnapshot(),replay:!0}),n}play(t){return this.authority?(this.authority.requestStart(t),!1):(this.commitStart(t.at,t.beat??0,t.bpm),!0)}stop(t){return this.authority?(this.authority.requestStop(t),!1):(this.commitStop(t.at,t.all??!1),!0)}setTempo(t){return this.authority?(this.authority.requestTempo(t),!1):(this.commitTempo(t.bpm,t.atBeat),!0)}setMeter(t){this.transport.meter={...t}}commitStart(t,n=0,a){this.transport.start({at:t,beat:n,bpm:a}),this.emit({kind:"start",at:t,beat:n})}commitStop(t,n=!1){this.transport.stop({at:t}),this.emit({kind:"stop",at:t,all:n})}commitTempo(t,n){const a=this.transport.setTempo(t,n);this.emit({kind:"tempo",atBeat:a,bpm:this.transport.tempo.bpmAt(a)})}applySnapshot(t){ag(this.transport,t),this.emit({kind:"snapshot",snapshot:t})}toSnapshot(){return ng(this.transport,this.timebase)}emit(t){for(const n of[...this.listeners])n(t)}}const sg="nc-sync/1",rg=1,lg="nc-sync",cg="nc-sync-leader",dg=0,Eo=.5,To=.75;function Ku(e){return typeof e=="number"&&Number.isFinite(e)&&e>=Eo&&e<=To?e:null}const os=Object.freeze({tempoRange:[20,300],tempoRamps:!1,swing:!1,meter:!1,prefersLeader:!1,canLead:!0,sampleAccurate:!1}),wa=e=>typeof e=="number"&&Number.isFinite(e),fo=e=>typeof e=="string"&&e.length>0;function ug(e){const t=e;if(!t||typeof t!="object"||typeof t.proto!="string"||!t.proto.startsWith("nc-sync/")||parseInt(t.proto.slice(8),10)!==rg||!fo(t.type)||!fo(t.from)||!wa(t.term)||!wa(t.seq)||!wa(t.sentAt))return null;switch(t.type){case"hello":return fo(t.app)&&typeof t.capabilities=="object"&&t.capabilities?t:null;case"bye":return t;case"heartbeat":return t;case"state":return t.clock&&typeof t.clock=="object"?t:null;case"transport":return t.action==="start"||t.action==="stop"?t:null;case"tempo":return wa(t.bpm)&&t.bpm>0?t:null;case"swing":return Ku(t.swing)!==null?t:null;case"snapshot":return(t.op==="recall"||t.op==="stopSequence"||t.op==="store")&&wa(t.slot)?t:null;case"ping":case"pong":return fo(t.id)?t:null;case"notes":return Array.isArray(t.notes)?t:null;default:return null}}function pg(e,t,n,a,o){return{proto:sg,from:t,term:n,seq:a,sentAt:o,...e}}function he(){return(performance.timeOrigin+performance.now())/1e3}const is=.003,hg=3,ss=.002+1e-6,fg=.01,Ac=500;class Sc{ctx;keep;intervalMs;latencyIntervalMs;timeOrigin;perfNow;offsets=[];settled=!1;lastReal=!1;timer=null;warmIntervalMs;warmTimer=null;lastLatencyRead=-1/0;latency=null;onSink=()=>{this.held=null,this.offsets.length=0,this.settled=!1,this.revertUntil=-1/0,this.clearPending(),this.waitSince=null,this.readLatency(!0),this.sample(),this.warm()};pausedCtx=null;pausedWall=0;onState=()=>{const t=this.ctx;if(t.state!=="running"){this.clearPending(),this.coolDown(),this.pausedCtx===null&&(this.pausedCtx=t.currentTime,this.pausedWall=this.perfNow());return}if(this.pausedCtx===null){this.warm();return}const n=t.currentTime-this.pausedCtx-(this.perfNow()-this.pausedWall)/1e3;this.pausedCtx=null,Math.abs(n)<=(this.stepThreshold>0?fg:0)?this.warm():this.onSink()};waitSince=null;lastStampC=-1;lastStampP=-1;stampSince=0;stepThreshold;stepConfirmations;stepCheckMs;stepTimer=null;pendingStep=null;pendingCount=0;pendingBack=!1;stepConfirmMs;confirmTimer=null;pendingStamp=0;stepCount=0;revertCount=0;stepRevert;preStep=[];preStepBase=0;preStepCount=0;revertUntil=-1/0;scratch=[];stepListeners=new Set;holdWhile;held=null;userOffsetMs;constructor(t,n={}){this.ctx=t,this.keep=Math.max(1,n.samples??9),this.intervalMs=n.intervalMs??250,this.warmIntervalMs=Math.max(0,n.warmIntervalMs??5),this.latencyIntervalMs=n.latencyIntervalMs??5e3,this.userOffsetMs=n.userOffsetMs??0,this.timeOrigin=n.timeOrigin??performance.timeOrigin,this.perfNow=n.perfNow??(()=>performance.now()),this.stepThreshold=Math.max(0,n.stepThresholdMs??2)/1e3,this.stepConfirmations=Math.max(1,n.stepConfirmations??3),this.stepCheckMs=n.stepCheckMs??50,this.stepConfirmMs=Math.max(0,n.stepConfirmMs??10),this.stepRevert=Math.max(0,n.stepRevertMs??200)/1e3,this.holdWhile=n.hold??null}heldBase(){return!this.holdWhile||!this.holdWhile()?(this.held=null,null):(this.held===null&&this.settled&&this.offsets.length&&(this.held=this.median()),this.held)}get holding(){return this.heldBase()!==null}get reanchors(){return this.stepCount}get reverts(){return this.revertCount}onStep(t){return this.stepListeners.add(t),()=>{this.stepListeners.delete(t)}}checkStep(){if(this.stepThreshold===0||this.ctx.state!=="running"||!this.settled)return!1;const t=typeof this.ctx.getOutputTimestamp=="function"?this.ctx.getOutputTimestamp():null,n=t?.contextTime??0,a=t?.performanceTime??0;if(!(n>=is&&a>0)||!Number.isFinite(n)||!Number.isFinite(a))return!1;const o=n-(this.timeOrigin+a)/1e3,i=this.median(),r=o-i,l=Math.abs(o-this.preStepBase),c=this.ctx.currentTime<=this.revertUntil&&l<=this.stepThreshold&&l<Math.abs(r);return!c&&Math.abs(r)<=this.stepThreshold?(this.clearPending(),!1):this.pendingStep!==null&&c===this.pendingBack&&(c||Math.abs(r-this.pendingStep)<this.stepThreshold/2)?n===this.pendingStamp?(this.followUp(),!1):(this.pendingStamp=n,++this.pendingCount<this.stepConfirmations?(this.followUp(),!1):(this.clearPending(),this.reanchor(o,i,c))):(this.pendingStep=r,this.pendingBack=c,this.pendingCount=1,this.pendingStamp=n,this.stepConfirmations===1?this.checkStep():(this.followUp(),!1))}reanchor(t,n,a){const o=this.heldBase()!==null,i=this.ctx.currentTime,r=i<=this.revertUntil;let l;if(a&&r){const c=this.offsets,d=this.preStep;c.length=0;for(let u=0;u<d.length;u++)c.push(d[u]);this.stepCount=this.preStepCount,this.revertCount++,this.revertUntil=-1/0,l={stepSeconds:this.preStepBase-n,confirmedAt:i,reanchors:this.stepCount,revert:!0}}else{if(Math.abs(t-n)<=this.stepThreshold)return!1;if(!r){const u=this.offsets,p=this.preStep;p.length=0;for(let f=0;f<u.length;f++)p.push(u[f]);this.preStepBase=n,this.preStepCount=this.stepCount,this.revertUntil=this.stepRevert>0?i+this.stepRevert:-1/0}const c=this.offsets,d=t-n;for(let u=0;u<c.length;u++)c[u]+=d;this.stepCount++,l={stepSeconds:t-n,confirmedAt:i,reanchors:this.stepCount,revert:!1}}if(!o)for(const c of[...this.stepListeners])c(l);return!0}median(){const t=this.offsets,n=this.scratch,a=t.length;n.length=a;for(let i=0;i<a;i++){const r=t[i];let l=i-1;for(;l>=0&&n[l]>r;)n[l+1]=n[l],l--;n[l+1]=r}const o=a>>1;return a%2?n[o]:(n[o-1]+n[o])/2}followUp(){!this.stepTimer||this.stepConfirmMs===0||this.confirmTimer||(this.confirmTimer=setTimeout(()=>{this.confirmTimer=null,this.checkStep()},this.stepConfirmMs))}clearPending(){this.pendingStep=null,this.pendingBack=!1,this.pendingCount=0,this.pendingStamp=0,this.confirmTimer&&clearTimeout(this.confirmTimer),this.confirmTimer=null}sharedNow(){return(this.timeOrigin+this.perfNow())/1e3}sample(){const t=this.ctx;if(t.state!=="running")return!1;this.heldBase(),this.readLatency(!1);let n=null,a=!1;const o=typeof t.getOutputTimestamp=="function"?t.getOutputTimestamp():null;if(o&&Number.isFinite(o.contextTime)&&Number.isFinite(o.performanceTime)&&o.contextTime>=is&&o.performanceTime>0)if(this.waitSince=null,o.contextTime===this.lastStampC&&o.performanceTime===this.lastStampP&&this.offsets.length){if(this.ready||this.perfNow()-this.stampSince<Ac)return!0;t.currentTime>0&&(n=t.currentTime-(this.latency??0)-this.sharedNow()),a=!1}else this.lastStampC=o.contextTime,this.lastStampP=o.performanceTime,this.stampSince=this.perfNow(),n=o.contextTime-(this.timeOrigin+o.performanceTime)/1e3,a=!0;else if(!o||!(o.contextTime>=is)&&!(o.contextTime>0&&!(o.performanceTime>0))){if(o){const i=this.perfNow();if(this.waitSince===null&&(this.waitSince=i),i-this.waitSince<Ac)return!1}t.currentTime>0&&(n=t.currentTime-(this.latency??0)-this.sharedNow())}return n===null||!Number.isFinite(n)?!1:(this.offsets.push(n),this.offsets.length>this.keep&&this.offsets.shift(),this.lastReal=a,this.settled||this.settle(),!0)}settle(){const t=this.offsets,n=t.length,a=Math.min(hg,this.keep);if(n<a)return;if(!this.lastReal||n>=this.keep){this.settled=!0;return}let o=-1,i=0;for(let l=0;l<n;l++){let c=0;for(let d=0;d<n;d++)Math.abs(t[d]-t[l])<=ss&&c++;c>i&&(o=l,i=c)}if(i<a)return;const r=t[o];for(let l=n-1;l>=0;l--)Math.abs(t[l]-r)>ss&&t.splice(l,1);this.settled=!0}warm(){!this.timer||this.warmTimer||this.settled||this.warmIntervalMs===0||this.ctx.state!=="running"||(this.warmTimer=setInterval(()=>{this.settled||this.sample(),(this.settled||this.ctx.state!=="running")&&this.coolDown()},this.warmIntervalMs))}coolDown(){this.warmTimer&&clearInterval(this.warmTimer),this.warmTimer=null}get ready(){return this.settled}sampleIfNotReady(){return this.ready?!0:(this.sample(),this.ready)}settledNow(){if(this.ctx.state!=="running"||!this.sampleIfNotReady())return!1;const t=typeof this.ctx.getOutputTimestamp=="function"?this.ctx.getOutputTimestamp():null;if(!t||!t.contextTime||!t.performanceTime||!Number.isFinite(t.contextTime)||!Number.isFinite(t.performanceTime))return!0;const n=t.contextTime-(this.timeOrigin+t.performanceTime)/1e3;return Math.abs(n-this.estimate())<=ss}whenSettled(t=1500){if(this.settledNow())return null;const n=this.perfNow()+t;return new Promise(a=>{const o=()=>{this.settledNow()?a(!0):this.perfNow()>=n?a(!1):setTimeout(o,2)};setTimeout(o,2)})}get offset(){return this.offsets.length||this.sample(),(this.heldBase()??this.estimate())+this.userOffsetMs/1e3}estimate(){return this.offsets.length?this.median():this.ctx.currentTime-this.sharedNow()}toContextTime(t){return t+this.offset}toSharedTime(t){return t-this.offset}get outputLatencyMs(){return this.readLatency(!1),this.latency===null?null:this.latency*1e3}start(){this.timer||(this.sample(),this.timer=setInterval(()=>this.sample(),this.intervalMs),this.stepThreshold>0&&(this.stepTimer=setInterval(()=>this.checkStep(),this.stepCheckMs)),this.warm(),this.ctx.addEventListener?.("sinkchange",this.onSink),this.pausedCtx=null,this.ctx.state!=="running"&&this.onState(),this.ctx.addEventListener?.("statechange",this.onState))}stop(){this.timer&&clearInterval(this.timer),this.timer=null,this.coolDown(),this.stepTimer&&clearInterval(this.stepTimer),this.stepTimer=null,this.clearPending(),this.revertUntil=-1/0,this.pausedCtx=null,this.pausedWall=0,this.ctx.removeEventListener?.("sinkchange",this.onSink),this.ctx.removeEventListener?.("statechange",this.onState)}readLatency(t){const n=this.perfNow();if(!t&&n-this.lastLatencyRead<this.latencyIntervalMs)return;this.lastLatencyRead=n;const a=this.ctx.outputLatency,o=this.ctx.baseLatency;this.latency=Number.isFinite(a)&&a>0?a:Number.isFinite(o)&&o>0?o:null}}class mg{id;term=0;peers=new Map;o;startWaits=0;caps;clock;channel=null;channelOption;locks;seq=0;lastSeq=new Map;leader=!1;joinedAt=0;heartbeat=null;grace=null;releaseLock=null;lockAbort=null;yielding=!1;stopAll=!1;roleListeners=new Set;peerListeners=new Set;snapshotListeners=new Set;messageListeners=new Set;swingListeners=new Set;appliedSwing=null;constructor(t){const n=globalThis;this.clock=t.clock,this.caps={...os,...t.capabilities},t.setSwing&&(this.caps.swingRequests=!0),this.channelOption=t.channel??lg,this.locks=t.locks===void 0?n.navigator?.locks??null:t.locks,this.id=t.instanceId??n.crypto?.randomUUID?.()??`p-${Math.random().toString(36).slice(2)}`,this.o={app:t.app,version:t.version,clock:t.clock,now:t.now??(()=>(n.performance.timeOrigin+n.performance.now())/1e3),audio:t.audio??(()=>"none"),hidden:t.hidden??(()=>n.document?.visibilityState==="hidden"),outputLatencyMs:t.outputLatencyMs??(()=>null),swing:t.swing??(()=>null),setSwing:t.setSwing??null,heartbeatMs:t.heartbeatMs??1e3,peerTimeoutMs:t.peerTimeoutMs??3e3,hiddenPeerTimeoutMs:t.hiddenPeerTimeoutMs??65e3,startLeadSeconds:t.startLeadSeconds??.2,minLeadSeconds:t.minLeadSeconds??.1,joinGraceMs:t.joinGraceMs??300,startGate:t.startGate??(()=>null),gatedStartLeadSeconds:t.gatedStartLeadSeconds??.3}}get isLeader(){return this.leader}get capabilities(){return{...this.caps}}async start(){this.channel||(this.channel=typeof this.channelOption=="string"?new BroadcastChannel(this.channelOption):this.channelOption,this.channel.onmessage=t=>this.receive(t.data),this.joinedAt=this.o.now(),this.clock.setAuthority(this),this.send({type:"hello",app:this.o.app,version:this.o.version,capabilities:this.caps,audio:this.o.audio(),outputLatencyMs:this.o.outputLatencyMs(),joinedAt:this.joinedAt}),this.locks?this.elect():this.grace=setTimeout(()=>{this.grace=null,this.elect()},this.o.joinGraceMs))}stop(){this.channel&&(this.heartbeat&&clearInterval(this.heartbeat),this.heartbeat=null,this.grace&&clearTimeout(this.grace),this.grace=null,this.yielding=!0,this.lockAbort?.abort(),this.lockAbort=null,this.releaseLock?.(),this.releaseLock=null,this.setLeader(!1),this.send({type:"bye"}),this.channel.onmessage=null,typeof this.channelOption=="string"&&this.channel.close(),this.channel=null,this.clock.setAuthority(null),this.peers.clear(),this.lastSeq.clear())}onRole(t){return this.roleListeners.add(t),()=>this.roleListeners.delete(t)}onPeers(t){return this.peerListeners.add(t),()=>this.peerListeners.delete(t)}onSnapshot(t){return this.snapshotListeners.add(t),()=>this.snapshotListeners.delete(t)}onMessage(t){return this.messageListeners.add(t),()=>this.messageListeners.delete(t)}onSwing(t){return this.swingListeners.add(t),()=>this.swingListeners.delete(t)}get swing(){return this.appliedSwing}publishState(){return!this.leader||!this.channel?!1:(this.broadcastState(),!0)}swingSettable(){if(this.leader||!this.channel)return!0;for(const t of this.peers.values())if(t.leader)return t.capabilities.swingRequests===!0;return!1}requestSwing(t){if(!Number.isFinite(t))return;const n=Math.min(To,Math.max(Eo,t));if(this.leader){this.o.setSwing?.(n),this.channel&&this.broadcastState();return}this.send({type:"swing",swing:n})}sendSnapshot(t,n,a={}){this.send({type:"snapshot",op:t,slot:n,...a})}requestStart(t){this.gated(n=>this.startNow(t,n))||this.startNow(t)}startNow(t,n){if(!this.leader&&!this.knownLeader()&&this.becomeLeaderIfAlone(),this.leader){this.decideStart(n);return}this.send({type:"transport",action:"start",...t.beat!==void 0?{atBeat:t.beat}:{}})}gated(t){const n=++this.startWaits;if(this.clock.transport.running)return!1;let a=null;try{a=this.o.startGate()}catch{a=null}if(!a||typeof a.then!="function")return!1;const o=this.o.now(),i=()=>{n===this.startWaits&&t(o)};return a.then(i,i),!0}requestStop(t){if(this.startWaits++,!this.leader&&!this.knownLeader()&&this.becomeLeaderIfAlone(),this.leader){this.decideStop(t.all??!1);return}this.send({type:"transport",action:"stop",all:t.all??!1})}requestTempo(t){if(!this.leader&&!this.knownLeader()&&this.becomeLeaderIfAlone(),this.leader){this.decideTempo(t.bpm,t.atBeat,t.rampBeats);return}this.send({type:"tempo",bpm:t.bpm,...t.atBeat!==void 0?{atBeat:t.atBeat}:{},...t.rampBeats?{rampBeats:t.rampBeats}:{}})}decideStart(t){const n=this.clock.transport,a=this.o.now();if(n.isPlayingAt(a)&&n.stopTime===null){const o=n.nextBar(n.beatAt(a+this.o.minLeadSeconds));this.clock.commitStart(n.timeAt(o),0)}else{const o=a+this.o.startLeadSeconds;this.clock.commitStart(t===void 0?o:Math.max(t+this.o.gatedStartLeadSeconds,o),0)}this.broadcastState()}decideStop(t){this.stopAll=t,this.clock.commitStop(this.o.now()+this.o.minLeadSeconds,t),this.broadcastState(),this.stopAll=!1}decideTempo(t,n,a){const[o,i]=this.tempoRange();t=Math.min(i,Math.max(o,t));const r=this.clock.transport,l=this.o.now();if(!r.running){this.clock.commitTempo(t),this.broadcastState();return}const c=r.beatAt(l+this.o.minLeadSeconds),d=Math.max(n??Uu(c,1),c);a&&a>0?(r.tempo.rampTempo(t,d,a),this.clock.applySnapshot(this.clock.toSnapshot())):this.clock.commitTempo(t,d),this.broadcastState()}tempoRange(){let[t,n]=this.caps.tempoRange;for(const a of this.peers.values())t=Math.max(t,a.capabilities.tempoRange[0]),n=Math.min(n,a.capabilities.tempoRange[1]);return t<=n?[t,n]:this.caps.tempoRange}broadcastState(){if(!this.leader)return;const t=this.o.swing(),n=typeof t=="number"&&Number.isFinite(t)?Math.min(To,Math.max(Eo,t)):dg;this.send({type:"state",clock:this.clock.toSnapshot(),swing:n,leaderApp:this.o.app,...this.stopAll?{stopAll:!0}:{}}),this.noteSwing(n)}noteSwing(t){const n=Ku(t);if(!(n===null||n===this.appliedSwing)){this.appliedSwing=n;for(const a of[...this.swingListeners])a(n)}}receive(t){const n=ug(t);if(!n||n.from===this.id)return;const a=this.lastSeq.get(n.from);if(!(a!==void 0&&n.seq<=a)){switch(this.lastSeq.set(n.from,n.seq),n.term>this.term&&n.type!=="state"&&(this.term=Math.max(this.term,n.term)),n.type){case"hello":case"heartbeat":{const o=this.peers.has(n.from);this.peers.set(n.from,{id:n.from,app:n.app,capabilities:{...os,...n.capabilities},audio:n.audio,hidden:n.type==="heartbeat"?n.hidden:!1,leader:n.type==="heartbeat"?n.leader:!1,joinedAt:n.joinedAt,lastSeen:this.o.now(),outputLatencyMs:n.outputLatencyMs}),o||this.emitPeers(),n.type==="hello"&&(this.leader&&this.broadcastState(),this.sendHeartbeat()),this.elect();break}case"bye":this.peers.delete(n.from),this.lastSeq.delete(n.from),this.emitPeers(),this.elect();break;case"state":{if(n.term<this.term)return;if(this.leader){if(n.term===this.term&&this.outranks(n.from)){this.broadcastState();return}this.setLeader(!1)}this.term=n.term;for(const i of this.peers.values())i.leader=i.id===n.from;const o=this.peers.get(n.from);o?o.lastSeen=this.o.now():(this.peers.set(n.from,{id:n.from,app:n.leaderApp,capabilities:{...os},audio:"none",hidden:!1,leader:!0,joinedAt:n.sentAt,lastSeen:this.o.now(),outputLatencyMs:null}),this.emitPeers()),this.clock.applySnapshot(n.clock),this.noteSwing(n.swing),n.stopAll&&this.clock.commitStop(n.clock.stopTime??this.o.now(),!0);break}case"transport":this.leader&&(n.action==="start"?this.gated(o=>{this.leader&&this.decideStart(o)})||this.decideStart():(this.startWaits++,this.decideStop(n.all??!1)));break;case"tempo":this.leader&&this.decideTempo(n.bpm,n.atBeat,n.rampBeats);break;case"swing":this.leader&&this.o.setSwing&&(this.o.setSwing(Math.min(To,Math.max(Eo,n.swing))),this.broadcastState());break;case"snapshot":for(const o of[...this.snapshotListeners])o(n);break;case"ping":this.send({type:"pong",id:n.id,receivedAt:this.o.now()});break}for(const o of[...this.messageListeners])o(n)}}outranked(){if(!this.caps.canLead)return!0;for(const t of this.peers.values())if(t.capabilities.canLead&&t.capabilities.prefersLeader&&!this.caps.prefersLeader)return!0;return!1}elect(){if(!this.channel)return;const t=this.outranked();if(this.locks){if(t){if(this.yielding=!0,this.lockAbort?.abort(),this.lockAbort=null,this.releaseLock){const r=this.releaseLock;this.releaseLock=null,r()}return}if(this.yielding=!1,this.releaseLock||this.lockAbort)return;const i=new AbortController;this.lockAbort=i,this.locks.request(cg,{signal:i.signal},()=>(this.lockAbort=null,!this.channel||this.yielding?Promise.resolve():new Promise(r=>{this.releaseLock=()=>{this.setLeader(!1),r()},this.setLeader(!0)}))).catch(()=>{}).finally(()=>{this.lockAbort===i&&(this.lockAbort=null),this.channel&&!this.releaseLock&&!this.lockAbort&&!this.yielding&&queueMicrotask(()=>this.elect())});return}if(this.grace)return;const n=(i,r,l)=>[i?0:1,r,l];let a=n(this.caps.prefersLeader,this.joinedAt,this.id),o=this.caps.canLead?this.id:null;for(const i of this.peers.values()){if(!i.capabilities.canLead)continue;const r=n(i.capabilities.prefersLeader,i.joinedAt,i.id);(o===null||r[0]<a[0]||r[0]===a[0]&&(r[1]<a[1]||r[1]===a[1]&&r[2]<a[2]))&&(a=r,o=i.id)}this.setLeader(o===this.id)}outranks(t){const n=this.peers.get(t);if(!n)return this.id<t;const a=[this.caps.prefersLeader?0:1,this.joinedAt],o=[n.capabilities.prefersLeader?0:1,n.joinedAt];return a[0]!==o[0]?a[0]<o[0]:a[1]!==o[1]?a[1]<o[1]:this.id<t}knownLeader(){return[...this.peers.values()].some(t=>t.leader)}becomeLeaderIfAlone(){!this.peers.size&&!this.locks&&this.caps.canLead&&this.setLeader(!0)}setLeader(t){if(t!==this.leader){this.leader=t,t&&(this.term+=1,this.broadcastState());for(const n of[...this.roleListeners])n(t?"leader":"follower");this.beat()}}beat(){if(!this.channel)return;const t=this.o.now();let n=!1;for(const a of[...this.peers.values()]){const o=(a.hidden?this.o.hiddenPeerTimeoutMs:this.o.peerTimeoutMs)/1e3;t-a.lastSeen>o&&(this.peers.delete(a.id),this.lastSeq.delete(a.id),n=!0)}n&&(this.emitPeers(),this.elect()),this.sendHeartbeat()}sendHeartbeat(){this.send({type:"heartbeat",app:this.o.app,leader:this.leader,audio:this.o.audio(),hidden:this.o.hidden(),outputLatencyMs:this.o.outputLatencyMs(),joinedAt:this.joinedAt,capabilities:this.caps})}emitPeers(){this.syncHeartbeat();const t=[...this.peers.values()];for(const n of[...this.peerListeners])n(t)}syncHeartbeat(){const t=!!this.channel&&this.peers.size>0;t&&!this.heartbeat?this.heartbeat=setInterval(()=>this.beat(),this.o.heartbeatMs):!t&&this.heartbeat&&(clearInterval(this.heartbeat),this.heartbeat=null)}get beating(){return this.heartbeat!==null}send(t){this.channel&&this.channel.postMessage(pg(t,this.id,this.term,++this.seq,this.o.now()))}}const gg="modulepreload",bg=function(e){return"/lucy/"+e},Ec={},yg=function(t,n,a){let o=Promise.resolve();if(n&&n.length>0){let r=function(d){return Promise.all(d.map(u=>Promise.resolve(u).then(p=>({status:"fulfilled",value:p}),p=>({status:"rejected",reason:p}))))};document.getElementsByTagName("link");const l=document.querySelector("meta[property=csp-nonce]"),c=l?.nonce||l?.getAttribute("nonce");o=r(n.map(d=>{if(d=bg(d),d in Ec)return;Ec[d]=!0;const u=d.endsWith(".css"),p=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${d}"]${p}`))return;const f=document.createElement("link");if(f.rel=u?"stylesheet":gg,u||(f.as="script"),f.crossOrigin="",f.href=d,c&&f.setAttribute("nonce",c),document.head.appendChild(f),u)return new Promise((m,g)=>{f.addEventListener("load",m),f.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${d}`)))})}))}function i(r){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=r,window.dispatchEvent(l),!l.defaultPrevented)throw r}return o.then(r=>{for(const l of r||[])l.status==="rejected"&&i(l.reason);return t().catch(i)})};var vg=[[.125,"1/32"],[.25,"1/16"],[.5,"1/8"],[.75,"1/8 dotted"],[1,"1/4"],[1.5,"1/4 dotted"],[2,"1/2"]],_s=[.25,.5,.75,1,1.5,2],wg=4.9,oe={cutoff:{pow:[2e4,150/2e4],div:100,round:!0,zeroNull:!0},hpHz:{pow:[20,100],div:100,round:!0,zeroNull:!0},hpQ:{pow:[.7071,8/.7071],div:100,fixed:3},bpHz:{pow:[100,80],div:100,round:!0},bpQ:{pow:[.4,20],div:100,fixed:2},midHz:{pow:[200,25],div:100,round:!0},eqQ:{pow:[.3,20],div:100,fixed:2},ratio:{pow:[1,20],div:100,fixed:2},rate:{pow:[.05,200],div:100,fixed:3},driveTone:{exp2:[500,5],div:99,round:!0},delayTone:{exp2:[800,4],div:99,round:!0},hallTone:{exp2:[1500,3.7],div:100,round:!0},crunchRate:{pow:[4e3,44100/4e3],div:100,round:!0}},pt={fmt:"wet"},ue={fmt:"pct"},Qt={fmt:"db"},mo={fmt:"signedPct"},jn={fmt:"num",suffix:" ms"},X={div:100};function C(e,t,n,a,o,i,r,l){var c={key:e,label:t,min:n,max:a,default:o,step:1,k:i,unit:null,format:r};if(l)for(var d in l)c[d]=l[d];return c}function Ne(e){return e.map(function(t){return{value:t[0],label:t[1]}})}var Na=[{type:"lowpass",label:"Low-pass filter",hidden:!0,dials:[C("cutoff","Cutoff",0,100,0,1,{fmt:"hz",law:oe.cutoff,astrid:!0,zero:"open"})]},{type:"highpass",label:"High-pass filter",hidden:!0,dials:[C("cutoff","Cutoff",0,100,0,1,{fmt:"hz",law:oe.hpHz,astrid:!0,zero:"off"}),C("q","Resonance",0,100,0,2,{fmt:"q",law:oe.hpQ},{dsp:{law:oe.hpQ}})]},{type:"bandpass",label:"Band-pass filter",hidden:!0,dials:[C("centre_hz","Centre",0,100,53,1,{fmt:"hz",law:oe.bpHz,astrid:!0},{dsp:{law:oe.bpHz}}),C("q","Q",0,100,0,2,{fmt:"q",law:oe.bpQ},{dsp:{law:oe.bpQ}}),C("mix","Mix",0,100,100,3,pt,{dsp:X,unit:"%"})]},{type:"delay",label:"Delay",fixed:!0,tempoSynced:!0,dials:[C("delay_beats","Timing",.125,2,.75,1,{fmt:"tempoMs"},{step:null,unit:"beats",options:Ne(vg),overriddenBy:"beats_free",tempoSynced:!0}),C("feedback","Feedback",0,90,35,2,ue,{dsp:X,unit:"%"}),C("mix","Wet/dry",0,100,0,3,pt,{dsp:X,unit:"%",astridKey:"wet"}),C("tone","Tone",0,100,100,4,{fmt:"hz",law:oe.delayTone,offAt:100},{dsp:{div:99},more:!0}),C("low_cut","Low cut",0,1e3,0,5,{fmt:"hz",zero:"off"},{unit:"Hz",curve:"log",more:!0}),C("mode","Mode",0,1,0,6,{fmt:"option"},{step:null,options:Ne([[0,"Insert"],[1,"Send"]]),more:!0}),C("send","Send",0,100,100,7,ue,{dsp:X,unit:"%",more:!0}),C("mod_send","Accent → send",-100,100,0,8,mo,{dsp:X,unit:"%",more:!0}),C("beats_free","Free time",0,2,0,9,{fmt:"freeBeats"},{step:.001,exact:!0,minOn:.125,unit:"beats",tempoSynced:!0,more:!0}),C("pingpong","Ping-pong",0,1,0,10,{fmt:"option"},{step:null,options:Ne([[0,"Off"],[1,"On"]]),more:!0}),C("offset","Offset",0,100,0,11,{fmt:"offsetMs"},{dsp:X,unit:"%",tempoSynced:!0,more:!0}),C("width","Width",0,200,100,12,ue,{dsp:{div:100,add:-1},unit:"%",more:!0})]},{type:"plate",label:"Reverb",fixed:!0,dials:[C("predelay","Pre-delay",0,200,0,1,jn,{dsp:{div:1e3},unit:"ms"}),C("size","Size",0,100,50,2,{fmt:"fixed",div:100,add:.5,digits:2,suffix:"×"},{dsp:X,unit:"%"}),C("decay","Decay",0,100,50,3,ue,{dsp:X,unit:"%"}),C("damping","Damping",0,100,0,4,ue,{dsp:X,unit:"%"}),C("mix","Mix",0,100,0,5,pt,{dsp:X,unit:"%"})]},{type:"hall",label:"Hall",own:!0,dials:[C("size","Size",0,100,60,1,ue,{dsp:X,unit:"%"}),C("decay","Decay",5,120,35,2,{fmt:"fixed",div:10,add:0,digits:1,suffix:" s"},{dsp:{div:10},unit:"s"}),C("predelay","Pre-delay",0,250,20,3,jn,{dsp:{div:1e3},unit:"ms"}),C("tone","Tone",0,100,60,4,{fmt:"hz",law:oe.hallTone,astrid:!0},{dsp:{law:oe.hallTone}}),C("mix","Mix",0,100,25,5,pt,{dsp:X,unit:"%"}),C("low_cut","Low cut",0,1e3,120,6,{fmt:"hz",zero:"off"},{unit:"Hz",curve:"log",more:!0}),C("width","Width",0,100,100,7,ue,{dsp:X,unit:"%",more:!0}),C("motion","Motion",0,100,30,8,ue,{dsp:X,unit:"%",more:!0})]},{type:"ensemble",label:"Ensemble",own:!0,dials:[C("rate","Rate",0,100,35,1,{fmt:"rate",law:oe.rate},{dsp:{law:oe.rate}}),C("depth","Depth",0,100,60,2,ue,{dsp:X,unit:"%"}),C("width","Width",0,100,80,3,ue,{dsp:X,unit:"%"}),C("mix","Mix",0,100,50,4,pt,{dsp:X,unit:"%"}),C("voices","Voices",3,6,3,5,{fmt:"option"},{step:null,options:Ne([[3,"3"],[6,"6"]]),more:!0}),C("vibrato","Vibrato",0,100,20,6,ue,{dsp:X,unit:"%",more:!0})]},{type:"gate",label:"Gate",own:!0,tempoSynced:!0,pattern:!0,dials:[C("rate","Rate",4,16,4,1,{fmt:"option"},{step:null,options:Ne([[4,"1/4"],[8,"1/8"],[16,"1/16"],[12,"1/8T"]])}),C("swing","Swing",0,100,0,3,ue,{dsp:X,unit:"%"}),C("depth","Depth",0,100,90,4,ue,{dsp:X,unit:"%"}),C("mix","Mix",0,100,100,5,pt,{dsp:X,unit:"%"}),C("steps","Steps",8,16,8,2,{fmt:"option"},{step:null,options:Ne([[8,"8"],[16,"16"]]),more:!0}),C("mode","Mode",0,1,0,6,{fmt:"option"},{step:null,options:Ne([[0,"Volume"],[1,"Filter"]]),more:!0}),C("smooth","Smooth",1,20,4,7,jn,{unit:"ms",more:!0}),C("spread","Spread",0,100,0,8,ue,{dsp:X,unit:"%",more:!0}),C("res","Resonance",0,100,20,9,ue,{dsp:X,unit:"%",more:!0})]},{type:"crunch",label:"Crunch",own:!0,note:"Rate with no filter, then Bits: the S950 / SP-1200 grit.",dials:[C("rate","Rate",0,100,78,1,{fmt:"khz",law:oe.crunchRate},{step:.1,dsp:{law:oe.crunchRate}}),C("bits","Bits",4,16,12,2,{fmt:"num",suffix:"-bit"},{unit:"bits"}),C("hold","Steps",0,1,0,3,{fmt:"option"},{step:null,options:Ne([[0,"Hard"],[1,"Smooth"]]),more:!0})]},{type:"flanger",label:"Flanger",dials:[C("rate","Rate",0,100,26,1,{fmt:"rate",law:oe.rate},{dsp:{law:oe.rate}}),C("depth","Depth",0,100,70,2,ue,{dsp:X,unit:"%"}),C("feedback","Feedback",-90,90,50,3,mo,{dsp:X,unit:"%"}),C("mix","Mix",0,100,50,4,pt,{dsp:X,unit:"%"})]},{type:"chorus",label:"Chorus",dials:[C("rate","Rate",0,100,52,1,{fmt:"rate",law:oe.rate},{dsp:{law:oe.rate}}),C("depth","Depth",0,100,50,2,ue,{dsp:X,unit:"%"}),C("spread","Spread",0,100,70,3,ue,{dsp:X,unit:"%"}),C("mix","Mix",0,100,40,4,pt,{dsp:X,unit:"%"})]},{type:"phaser",label:"Phaser",dials:[C("rate","Rate",0,100,39,1,{fmt:"rate",law:oe.rate},{dsp:{law:oe.rate}}),C("depth","Depth",0,100,70,2,ue,{dsp:X,unit:"%"}),C("stages","Stages",4,8,6,3,{fmt:"stages"},{step:null,options:Ne([[4,"4"],[6,"6"],[8,"8"]])}),C("feedback","Feedback",0,90,30,4,ue,{dsp:X,unit:"%"}),C("mix","Mix",0,100,50,5,pt,{dsp:X,unit:"%"})]},{type:"eq",label:"EQ",note:"Drag a dot: up and down for gain, sideways for frequency, the wheel for Q.",fold:"Values",dials:[C("low_db","Low",-18,18,0,1,Qt,{unit:"dB"}),C("mid_db","Mid",-18,18,0,2,Qt,{unit:"dB"}),C("mid_hz","Mid at",0,100,50,3,{fmt:"hz",law:oe.midHz,astrid:!0},{dsp:{law:oe.midHz}}),C("mid_q","Mid Q",0,100,40,5,{fmt:"q",law:oe.eqQ},{dsp:{law:oe.eqQ}}),C("high_db","High",-18,18,0,4,Qt,{unit:"dB"}),C("low_hz","Low at",30,600,150,6,{fmt:"hz",astrid:!0},{unit:"Hz",curve:"log",more:!0}),C("lm_db","Low-mid",-18,18,0,8,Qt,{unit:"dB",more:!0}),C("lm_hz","Low-mid at",60,1500,400,9,{fmt:"hz",astrid:!0},{unit:"Hz",curve:"log",more:!0}),C("lm_q","Low-mid Q",0,100,40,10,{fmt:"q",law:oe.eqQ},{dsp:{law:oe.eqQ},more:!0}),C("hm_db","High-mid",-18,18,0,11,Qt,{unit:"dB",more:!0}),C("hm_hz","High-mid at",800,12e3,3500,12,{fmt:"hz",astrid:!0},{unit:"Hz",curve:"log",more:!0}),C("hm_q","High-mid Q",0,100,40,13,{fmt:"q",law:oe.eqQ},{dsp:{law:oe.eqQ},more:!0}),C("high_hz","High at",2e3,16e3,6e3,7,{fmt:"hz",astrid:!0},{unit:"Hz",curve:"log",more:!0})]},{type:"drive",label:"Drive",fixed:!0,dials:[C("drive_db","Drive",0,24,0,1,{fmt:"db",zero:"clean"},{unit:"dB",stepWhen:[{key:"curve",value:1,step:.1}]}),C("output_db","Output",-12,12,0,2,Qt,{unit:"dB"}),C("mix","Mix",0,100,100,3,pt,{dsp:X,unit:"%"}),C("curve","Curve",0,1,0,4,{fmt:"option"},{step:null,options:Ne([[0,"Smooth"],[1,"Acid"]]),more:!0}),C("tone","Tone",0,100,100,5,{fmt:"hz",law:oe.driveTone,offAt:100},{dsp:{div:99},more:!0}),C("bias","Bias",0,100,0,8,ue,{dsp:X,unit:"%",more:!0}),C("mod_drive","Accent → drive",-100,100,0,6,mo,{dsp:X,unit:"%",more:!0}),C("mod_tone","Accent → tone",-100,100,0,7,mo,{dsp:X,unit:"%",more:!0})]},{type:"compressor",label:"Compressor",dials:[C("threshold_db","Threshold",-60,0,0,1,Qt,{unit:"dB"}),C("ratio","Ratio",0,100,0,2,{fmt:"ratio",law:oe.ratio},{dsp:{law:oe.ratio}}),C("attack_ms","Attack",1,100,10,3,jn,{unit:"ms"}),C("release_ms","Release",10,1e3,150,4,jn,{unit:"ms"}),C("makeup_db","Makeup",0,24,0,5,Qt,{unit:"dB"})]},{type:"width",label:"Width",note:"A mono sound has no sides, so width leaves it as it is.",dials:[C("width","Width",0,200,100,1,ue,{dsp:X,unit:"%"}),C("balance","Balance",-100,100,0,2,{fmt:"balance"},{dsp:X})]},{type:"panner",label:"Panner",source:!0,note:"Moves the sound between left and right.",dials:[C("shape","Shape",0,3,0,2,{fmt:"option"},{step:null,options:Ne([[0,"Sine"],[1,"Triangle"],[2,"Square, smoothed"],[3,"Random, smooth"]])}),C("rate","Rate",10,1e4,100,3,{fmt:"panRate"},{dsp:{div:1e3},unit:"Hz",taper:"rate"}),C("sync","Sync",0,128,0,4,{fmt:"option"},{step:null,unit:"beats",tempoSynced:!0,options:Ne([[0,"Off"],[.25,"1/16"],[.5,"1/8"],[1,"1/4"],[2,"1/2"],[4,"1 bar"],[8,"2 bars"],[16,"4 bars"],[32,"8 bars"],[64,"16 bars"],[128,"32 bars"]])}),C("depth","Depth",0,100,60,5,ue,{dsp:X,unit:"%"}),C("centre","Centre",-100,100,0,6,{fmt:"balance"},{dsp:X}),C("phase","Phase",0,360,0,7,{fmt:"num",suffix:"°"},{dsp:{div:360},more:!0,astridMore:!0}),C("smooth","Smooth",1,500,20,8,jn,{dsp:{div:1e3},unit:"ms",more:!0,astridMore:!0}),C("stereo","Stereo in",0,1,0,9,{fmt:"option"},{step:null,options:Ne([[0,"Move"],[1,"Balance"]]),more:!0,astridMore:!0})]},{type:"filter",label:"Filter",source:!0,note:"The VCF's filters, on the whole sound.",dials:[C("type","Type",0,2,0,2,{fmt:"option"},{step:null,options:Ne([[0,"Low pass"],[1,"High pass"],[2,"Band pass"]])}),C("cutoff","Cutoff",20,2e4,2e3,4,{fmt:"filterHz"},{unit:"Hz",taper:"freq"}),C("resonance","Resonance",1,200,10,5,{fmt:"fixed",div:10,add:0,digits:1,suffix:""},{dsp:{div:10}}),C("model","Model",0,3,1,3,{fmt:"option"},{step:null,options:Ne([[0,"Clean"],[1,"Ladder"],[2,"SVF"],[3,"Punch"]])}),C("shape","Shape",0,3,0,9,{fmt:"option"},{step:null,options:Ne([[0,"Sine"],[1,"Triangle"],[2,"Square, smoothed"],[3,"Random, smooth"]])}),C("rate","Rate",10,1e4,100,10,{fmt:"panRate"},{dsp:{div:1e3},unit:"Hz",taper:"rate"}),C("sync","Sync",0,128,0,11,{fmt:"option"},{step:null,unit:"beats",tempoSynced:!0,options:Ne([[0,"Off"],[.25,"1/16"],[.5,"1/8"],[1,"1/4"],[2,"1/2"],[4,"1 bar"],[8,"2 bars"],[16,"4 bars"],[32,"8 bars"],[64,"16 bars"],[128,"32 bars"]])}),C("depth","Depth",0,40,10,12,{fmt:"octaves"},{dsp:{div:10},unit:"oct"}),C("drive","Drive",0,100,0,6,ue,{unit:"%",more:!0,astridMore:!0}),C("morph","Morph",0,100,0,7,ue,{dsp:X,unit:"%",more:!0,astridMore:!0}),C("mix","Mix",0,100,100,8,pt,{dsp:X,unit:"%",more:!0,astridMore:!0})]}],kg=Na.map(function(e){return e.type});Na.filter(function(e){return!e.hidden}).sort(function(e,t){return e.label.localeCompare(t.label,"en",{sensitivity:"base"})}).map(function(e){return e.type});var xg={reverb:"plate"},Hs={};function Yu(e){return typeof e=="string"&&/^plugin:[a-z0-9]+(?:[.-][a-z0-9]+)*$/.test(e)&&e.length<=71}function nl(e){var t=xg[e]||e;return kg.indexOf(t)>=0||typeof t=="string"&&Hs[t]?t:null}function Oe(e){for(var t=nl(e),n=0;n<Na.length;n++)if(Na[n].type===t)return Na[n];return t&&Hs[t]?Hs[t]:null}function $g(e,t){var n=Oe(e);if(!n)return null;for(var a=0;a<n.dials.length;a++)if(n.dials[a].key===t)return n.dials[a];return null}function kn(e,t){if(e.zeroNull&&t<=0)return null;var n=e.pow?e.pow[0]*Math.pow(e.pow[1],t/e.div):e.exp2[0]*Math.pow(2,e.exp2[1]*t/e.div);return e.fixed!==void 0?+n.toFixed(e.fixed):e.round?Math.round(n):n}function Ho(e,t){var n=e.dsp;if(!n)return t;if(n.div)return n.add?t/n.div+n.add:t/n.div;var a=kn(n.law,t);return a===null?0:a}function rs(e,t){return Math.min(wg,e*60/(t>0?t:120))}var Tc=function(e){return e>0?"+":e<0?"−":""};function Lc(e){return e==null?"open":e>=1e3?(e/1e3).toFixed(e>=1e4?0:1)+" kHz":e+" Hz"}function Xu(e,t,n){var a=e.format,o;switch(a.fmt){case"db":return t===0&&a.zero?a.zero:Tc(t)+Math.abs(t)+" dB";case"pct":return t+"%";case"wet":return t+"% wet";case"signedPct":return Tc(t)+Math.abs(t)+"%";case"num":return t+a.suffix;case"fixed":return(a.add+t/a.div).toFixed(a.digits)+a.suffix;case"hz":return a.offAt!==void 0&&t>=a.offAt?"off":a.law?(o=kn(a.law,t),o===null?a.zero||"open":a.astrid?Lc(o):o+" Hz"):t===0&&a.zero?a.zero:a.astrid?Lc(t):t+" Hz";case"khz":return(kn(a.law,t)/1e3).toFixed(1)+" kHz";case"q":return"Q "+kn(a.law,t).toFixed(1);case"ratio":return kn(a.law,t).toFixed(1)+":1";case"rate":return o=kn(a.law,t),(o<1?o.toFixed(2):o<10?o.toFixed(1):o.toFixed(0))+" Hz";case"balance":return t===0?"centre":t<0?"L "+-t:"R "+t;case"stages":return t+" stages";case"option":for(var i=0;i<e.options.length;i++)if(e.options[i].value===t)return e.options[i].label;return String(t);case"tempoMs":return Math.round(rs(t,n)*1e3)+" ms";case"offsetMs":return t===0?"off":"right +"+Math.round(rs(.125*t/100,n)*1e3)+" ms";case"freeBeats":return t===0?"off":"free "+ +t.toFixed(3)+" beats · "+Math.round(rs(t,n)*1e3)+" ms";case"filterHz":return t<1e3?Math.round(t)+" Hz":t<1e4?(t/1e3).toFixed(2)+" kHz":(t/1e3).toFixed(1)+" kHz";case"octaves":return"± "+(t/10).toFixed(1)+" oct";case"panRate":return o=t/1e3,(o<1?o.toFixed(2):o<10?o.toFixed(1):o.toFixed(0))+" Hz · "+(1/o<10?+(1/o).toFixed(1):Math.round(1/o))+" s"}return String(t)}var Mg=1,Li=["drive","delay","plate"];function Ag(e){var t={};for(var n in e)n!=="format"&&(t[n]=e[n]);return t.format=function(a,o){return Xu(e,a,o)},t}var Fa=Li.map(function(e){var t=Oe(e),n={type:e,label:t.label,dials:t.dials.map(Ag)};return t.tempoSynced&&(n.tempoSynced=!0),n}),Sg={reverb:"plate"};function jo(e){var t=Sg[e]||e;return Li.indexOf(t)>=0?t:null}function Ci(e){for(var t=jo(e),n=0;n<Fa.length;n++)if(Fa[n].type===t)return Fa[n];return null}function Qu(e,t){var n=Ci(e);if(!n)return null;for(var a=0;a<n.dials.length;a++)if(n.dials[a].key===t)return n.dials[a];return null}function da(e,t){if(e.stepWhen&&t){for(var n=0;n<e.stepWhen.length;n++)if(t[e.stepWhen[n].key]===e.stepWhen[n].value)return e.stepWhen[n].step}return e.step}function Vt(e,t,n){if(typeof t!="number"||!isFinite(t))return e.default;if(e.options){for(var a=e.options[0].value,o=1;o<e.options.length;o++)Math.abs(e.options[o].value-t)<Math.abs(a-t)&&(a=e.options[o].value);return a}if(e.exact)return t>0?t<e.minOn?e.minOn:t>e.max?e.max:t:0;var i=n>0&&n<1?Math.round(1/n):1;return Math.max(e.min,Math.min(e.max,Math.round(t*i)/i))+0}function Eg(){return{v:Mg,chain:Fa.map(function(e){var t={};return e.dials.forEach(function(n){t[n.key]=n.default}),{id:e.type,type:e.type,bypass:!0,dials:t}})}}function Tg(e){return _s.reduce(function(t,n){return Math.abs(n-e)<Math.abs(t-e)?n:t},_s[0])}function ls(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function Lg(e){for(var t=Array.isArray(e)?e:ls(e)&&Array.isArray(e.chain)?e.chain:[],n=Array.isArray(e),a=Eg(),o={},i=[],r=0;r<t.length;r++){var l=t[r];if(ls(l)){var c=jo(l.type);if(!c){typeof l.type=="string"&&i.push(l.type);continue}if(o[c]){i.push(c);continue}o[c]=!0;var d=a.chain[Li.indexOf(c)],u=ls(l.dials)?l.dials:{};c==="delay"&&u.mix===void 0&&u.wet!==void 0&&(u=Object.assign({},u,{mix:u.wet})),d.bypass=n?l.bypass===!0:l.bypass!==!1,Ci(c).dials.forEach(function(p){d.dials[p.key]=Vt(p,u[p.key])}),Cg(c,d.dials,u)}}return{state:a,dropped:i}}function Cg(e,t,n){for(var a=Ci(e),o=0;o<a.dials.length;o++){var i=a.dials[o];i.stepWhen&&(t[i.key]=Vt(i,n&&typeof n[i.key]=="number"?n[i.key]:t[i.key],da(i,t)))}}function js(e){return Lg(e).state}function Ng(e){return JSON.parse(JSON.stringify(e))}var Fg=28,Ws={drive:{bypass:0,drive_db:1,output_db:2,mix:3,curve:14,tone:15,mod_drive:16,mod_tone:17,bias:27},delay:{bypass:4,delay_beats:5,feedback:6,mix:7,tone:18,low_cut:19,mode:20,send:21,mod_send:22,beats_free:23,pingpong:24,offset:25,width:26},plate:{bypass:8,predelay:9,size:10,decay:11,damping:12,mix:13}};function Us(e,t,n){if(t==="bypass")return n?0:1;var a=Qu(e,t)||zg(e,t);return a?Ho(a,n):0}function zg(e,t){var n=Oe(e);if(!n)return null;for(var a=0;a<n.dials.length;a++)if(n.dials[a].key===t)return n.dials[a];return null}var Dg={};Fa.forEach(function(e){e.dials.forEach(function(t){Dg[e.type+"."+t.key]=t.format})});function cs(e,t){var n=new Float64Array(Fg),a=js(e);return a.chain.forEach(function(o){var i=Ws[o.type];n[i.bypass]=o.bypass?0:1,Object.keys(o.dials).forEach(function(r){n[i[r]]=Us(o.type,r,o.dials[r])})}),n}var Cc={1:"It failed to start.",2:"It crashed while playing.",3:"It made bad numbers (NaN, infinity or runaway level).",4:"It crashed when a dial moved.",5:"Its code is not loaded.",6:"It got stuck in a loop, so it was stopped."},Rg=["hard","pump","swell","blip","glide"],Zu=16;function Pt(e){for(var t=[],n=0;n<Zu;n++)t.push(e[n%e.length]);return t}var Vs=[{name:"Ducker",note:"The four-on-the-floor duck: every beat dips and comes back.",dials:{rate:4,steps:8,swing:0,depth:90,mode:0},levels:Pt([100]),shapes:Pt([1])},{name:"Tide",note:"One slow breath a bar.",dials:{rate:8,steps:16,swing:0,depth:85,mode:0},levels:Pt([15,35,60,85,100,85,60,35]),shapes:Pt([4])},{name:"Stutter",note:"A sixteenth gate with gaps.",dials:{rate:16,steps:16,swing:0,depth:100,mode:0},levels:[100,0,100,100,0,100,0,100,100,0,100,100,0,100,100,0],shapes:Pt([0])},{name:"Lope",note:"Swung eighths, short hits.",dials:{rate:8,steps:16,swing:50,depth:100,mode:0},levels:Pt([100,55,85,40,100,55,85,70]),shapes:Pt([3])},{name:"Embers",note:"Each eighth swells and cuts; the bar fades.",dials:{rate:8,steps:8,swing:0,depth:100,mode:0},levels:Pt([100,85,70,60,50,40,30,20]),shapes:Pt([2])},{name:"Sieve",note:"Filter mode: sixteenths open a low-pass, a climb at the end of the bar.",dials:{rate:16,steps:16,swing:0,depth:85,mode:1,res:35},levels:[100,20,55,25,95,25,60,35,100,20,55,25,70,80,90,100],shapes:[3,3,3,3,3,3,3,3,3,3,3,3,0,0,0,0]}],Bg="Ducker";function Ju(e){for(var t=String(e||"").toLowerCase(),n=0;n<Vs.length;n++){var a=Vs[n];if(a.name.toLowerCase()===t)return{name:a.name,dials:Object.assign({},a.dials),pattern:{levels:a.levels.slice(),shapes:a.shapes.slice()}}}return null}function Nc(e,t,n,a){return typeof e!="number"||!isFinite(e)?a:(e=Math.round(e),e<t?t:e>n?n:e)}function al(e){for(var t=Vs[0],n=e&&typeof e=="object"?e:{},a=Array.isArray(n.levels)?n.levels:[],o=Array.isArray(n.shapes)?n.shapes:[],i={levels:[],shapes:[]},r=0;r<Zu;r++)i.levels.push(Nc(a[r],0,100,t.levels[r])+0),i.shapes.push(Nc(o[r],0,Rg.length-1,t.shapes[r])+0);return i}function Pg(e){var t=al(e),n=[],a,o,i;for(a=0;a<4;a++){for(i=0,o=3;o>=0;o--)i=i*101+t.levels[a*4+o];n.push([10+a,i])}for(a=0;a<2;a++){for(i=0,o=7;o>=0;o--)i=i*5+t.shapes[a*8+o];n.push([14+a,i])}return n}var ea=[{id:"lfo",code:0,label:"Own LFO"},{id:"global:lfo1",code:1,label:"Global LFO 1",global:!0},{id:"global:lfo2",code:2,label:"Global LFO 2",global:!0},{id:"global:lfo3",code:3,label:"Global LFO 3",global:!0},{id:"global:lfo4",code:4,label:"Global LFO 4",global:!0}];(function(){for(var e=[],t=0;t<=48;t++)e.push((t?"L":"M")+(2+28*t/48).toFixed(2)+","+(9-6.5*Math.sin(2*Math.PI*t/48)).toFixed(2));return e.join(" ")})();var qg=/^[a-z][a-z0-9:_.-]{0,39}$/;function Og(e){return typeof e=="string"&&e!=="lfo"&&qg.test(e)?e:void 0}function Ig(e){if(e==null||e==="lfo")return 0;for(var t=0;t<ea.length;t++)if(ea[t].id===e)return ea[t].code;return-1}function _g(e){for(var t=1;t<ea.length;t++)if(ea[t].code===e)return ea[t].id}var Hg=["sine","triangle","saw-up","saw-down","square","random-hold","random-smooth"],jg={off:0,bar:4,"1/2":2,"1/4":1,"1/8":.5,"1/16":.25,"1/32":.125,"1/8T":1/3,"1/16T":1/6};function Wg(e){var t=e&&!Array.isArray(e)&&Array.isArray(e.lfos)?e.lfos:e;if(!Array.isArray(t))return null;for(var n=[],a=0;a<33;a++)n.push(0);n[0]=1;for(var o=0;o<4;o++){var i=t[o],r=1+8*o;!i||typeof i!="object"||(n[r]=Math.max(0,Hg.indexOf(i.wave)),n[r+1]=i.mode==="sync"?1:0,n[r+2]=i.hz,n[r+3]=i.syncBeats,n[r+4]=jg[i.grid]||0,n[r+5]=typeof i.amount=="number"?i.amount:1,n[r+6]=typeof i.offset=="number"?i.offset:0)}return n}var ta=[{id:"none",code:-1,label:"None"},{id:"lfo",code:0,label:"Own LFO"},{id:"global:lfo1",code:1,label:"Global LFO 1",global:!0},{id:"global:lfo2",code:2,label:"Global LFO 2",global:!0},{id:"global:lfo3",code:3,label:"Global LFO 3",global:!0},{id:"global:lfo4",code:4,label:"Global LFO 4",global:!0}],Ug=/^[a-z][a-z0-9:_.-]{0,39}$/;function Vg(e){return typeof e=="string"&&e!=="none"&&Ug.test(e)?e:void 0}function Gg(e){if(e==null)return-1;for(var t=0;t<ta.length;t++)if(ta[t].id===e)return ta[t].code;return-1}function Kg(e){for(var t=1;t<ta.length;t++)if(ta[t].code===e)return ta[t].id}var Fc={compressor:[{id:"default",name:"Default",note:"The Compressor as it comes.",dials:{threshold_db:-18,ratio:40,attack_ms:10,release_ms:150,makeup_db:3}},{id:"drums-punchy",name:"Punchy",group:"Drums",note:"Hits jump out, what follows is tucked in.",dials:{threshold_db:-20,ratio:60,attack_ms:20,release_ms:60,makeup_db:3}},{id:"drums-smashed",name:"Smashed",group:"Drums",note:"Flattened and pumping, the quiet parts come up loud.",dials:{threshold_db:-22,ratio:100,attack_ms:1,release_ms:50,makeup_db:8}}]};function ep(e){return Object.prototype.hasOwnProperty.call(Fc,e)?Fc[e]:[]}function Wo(e,t){for(var n=ep(e),a=0;a<n.length;a++)if(n[a].id===t)return n[a];return null}function zc(e,t){for(var n in e.dials)if(t[n]!==e.dials[n])return!1;return!0}function Dc(e){var t=e&&Wo(e.type,e.preset);if(t)return{id:t.id,name:t.name,note:t.note,edited:!zc(t,e.dials)};for(var n=e?ep(e.type):[],a=0;a<n.length;a++)if(zc(n[a],e.dials))return{id:n[a].id,name:n[a].name,note:n[a].note,edited:!1};return null}function tp(e,t){return e==="filter"?Vg(t):Og(t)}function Yg(e,t){return e==="filter"?Gg(t):Ig(t)}function Xg(e,t){return e==="filter"?Kg(t):_g(t)}var Qg=2,Uo=3,Rc=/^[A-Za-z0-9][A-Za-z0-9 _./:+-]{0,63}$/;function It(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}var Zg=/^local:[A-Za-z0-9._@-]{1,200}$/,Jg=/^\d+\.\d+\.\d+$/;function eb(e,t){var n=It(e)?e:{},a=t.slice(7),o={id:a,version:typeof n.version=="string"&&Jg.test(n.version)?n.version:"0.0.0",url:"",name:a};return typeof n.url=="string"&&n.url.length<=2048&&(/^https?:\/\//.test(n.url)||Zg.test(n.url))&&(o.url=n.url),typeof n.name=="string"&&n.name.trim()&&(o.name=n.name.trim().slice(0,40)),o}function np(e){var t=e.plugin;return{id:t.id,version:t.version,url:t.url,name:e.label}}function tb(e){var t={},n=0;if(It(e))for(var a in e)n<16&&/^[a-z][a-z0-9_]{0,31}$/.test(a)&&typeof e[a]=="number"&&isFinite(e[a])&&(t[a]=e[a],n++);return t}function nb(e){return e.plugin?e.plugin.idBase:e.type}function ol(e,t){var n=Oe(e);if(!n)return null;var a={};(t||[]).forEach(function(d){d&&d.id&&(a[d.id]=!0)});for(var o=1,i=nb(n);a[i+"-"+o];)o++;var r={};n.dials.forEach(function(d){r[d.key]=d.default});var l={id:i+"-"+o,type:n.type,bypass:!1,dials:r};if(n.plugin&&(l.plugin=np(n)),n.pattern){var c=Ju(Bg);Object.assign(l.dials,c.dials),l.pattern=c.pattern}return l}function ab(e){var t=Oe(e.type),n=/-(\d+)$/.exec(e.id||""),a=t?t.label:e.plugin&&e.plugin.name?e.plugin.name:e.type;return a+(n&&+n[1]>1?" "+n[1]:"")}function ob(e,t,n){var a=e.length-1,o=Math.max(0,Math.min(a,n));if(t<0||t>a||t===o)return e;var i=e.slice(),r=i.splice(t,1)[0];return i.splice(o,0,r),i}function ib(e){return typeof e=="number"&&isFinite(e)?Tg(e):e}function Bc(e,t,n){var a={};return e.dials.forEach(function(o){var i=t[o.key];i===void 0&&o.astridKey&&(i=t[o.astridKey]),n&&e.type==="delay"&&o.key==="delay_beats"&&(i=ib(i)),a[o.key]=e.plugin?Vt(o,i,o.step):Vt(o,i)}),e.dials.forEach(function(o){o.stepWhen&&(a[o.key]=Vt(o,typeof t[o.key]=="number"?t[o.key]:a[o.key],da(o,a)))}),a}function sb(e,t){if(!(typeof t!="number"||!isFinite(t))){var n=e.dsp;if(!n)return t;if(n.div)return Math.round((n.add?t-n.add:t)*n.div*1e6)/1e6;for(var a=e.min,o=1/0,i=e.min;i<=e.max;i++){var r=kn(n.law,i),l=r===null?1/0:Math.abs(r-t);l<o&&(o=l,a=i)}return a}}var rb={rate:"rate_hz"},lb={rate:"rate_hz",sync:"sync_beats",smooth:"smooth_s"},cb={cutoff:"cutoff_hz",rate:"rate_hz",sync:"sync_beats",depth:"depth_oct"};function db(e,t,n,a){var o={};return e.dials.forEach(function(i){if(!(i.more&&!i.astridMore)){var r=i.astridKey||(e.type==="panner"?lb[i.key]:e.type==="filter"?cb[i.key]:rb[i.key])||i.key;o[i.key]=sb(i,t[r])}}),e.type==="eq"&&t.low_hz==null&&t.high_hz==null&&t.mid_q==null&&n.push(a+": EQ from before 2026-10-21 (first voicing) loads as the current one"),o}function ub(e,t){var n=t>0?Math.floor(t):Uo,a=[],o=[],i=[],r=!1,l=!1;Array.isArray(e)?(i=e,l=!0):It(e)&&Array.isArray(e.chain)&&(i=e.chain,r=e.v===1,l=e.schema===2);for(var c=[],d=0;d<i.length;d++){var u=i[d];if(It(u)&&!(u.type==="limiter"||u.fixed===!0)){var p=nl(u.type),f=p&&Oe(p);if(!f&&!r&&Yu(u.type)){if(c.length>=n){a.push(u.id||u.type);continue}for(var m=eb(u.plugin,u.type),g=m.id.split(".").pop(),b=1;c.some(function(k){return k.id===g+"-"+b});)b++;var h=typeof u.id=="string"&&Rc.test(u.id)&&!c.some(function(k){return k.id===u.id})?u.id:g+"-"+b;c.push({id:h,type:u.type,bypass:u.bypass===!0,dials:tb(u.dials),plugin:m});continue}if(!f||r&&["drive","delay","plate"].indexOf(p)<0){typeof u.type=="string"&&a.push(u.type);continue}if(c.length>=n){a.push(u.id||p);continue}var y;It(u.params)&&!It(u.dials)?y=Bc(f,db(f,u.params,o,u.id||p),l):y=Bc(f,It(u.dials)?u.dials:{},l);var v=ol(p,c),w=typeof u.id=="string"&&Rc.test(u.id)&&!c.some(function(k){return k.id===u.id})?u.id:v.id,A=r?u.bypass!==!1:u.bypass===!0,L={id:r?v.id:w,type:p,bypass:A,dials:y};if(f.plugin&&(L.plugin=np(f)),f.pattern&&(L.pattern=al(u.pattern)),f.source){var x=It(u.params)&&!It(u.dials)?Xg(p,Math.round(+u.params.source)):tp(p,u.source);x&&(L.source=x)}!r&&Wo(p,u.preset)&&(L.preset=u.preset),c.push(L)}}return{state:{v:Qg,chain:c},dropped:a,notes:o}}function za(e,t){return ub(e,t).state}function xt(e){var t=Oe(e.type),n=[[0,e.bypass?0:1]];return t&&(t.dials.forEach(function(a){n.push([a.k,Ho(a,e.dials[a.key])])}),t.pattern&&(n=n.concat(Pg(e.pattern))),t.source&&n.push([1,Yg(t.type,e.source)])),n}function pb(e){var t=za(e,8),n=[],a=t.chain.filter(function(o){if(o.plugin)return n.push(o.id+": ASTRID has no plugins"),!1;var i=Oe(o.type);return i&&i.own?(n.push(o.id+": ASTRID has no "+i.label),!1):!0}).map(function(o,i){var r=Oe(o.type),l={};i>=Uo&&n.push(o.id+": ASTRID keeps three hacks"),r.dials.forEach(function(d){var u=o.dials[d.key];if(d.more&&!d.astridMore){u!==d.default&&n.push(o.id+"."+d.key);return}d.key==="delay_beats"&&_s.indexOf(u)<0&&n.push(o.id+".delay_beats"),l[d.astridKey||d.key]=u});var c={id:o.id,type:o.type,bypass:o.bypass,dials:l};return o.source&&(c.source=o.source),c});return{hacks:a,lossy:n}}var hb=18,ap=6.283185307179586;function Ni(e,t,n){return e<t?t:e>n?n:e}function fb(e,t,n,a,o){var i=Math.pow(10,n/40),r=ap*t/o,l=Math.cos(r),c=Math.sin(r),d,u,p,f,m,g,b,h;if(e===0||e===2){b=c/2*Math.SQRT2,h=2*Math.sqrt(i)*b;var y=e===0?1:-1;d=i*(i+1-y*(i-1)*l+h),u=y*2*i*(i-1-y*(i+1)*l),p=i*(i+1-y*(i-1)*l-h),f=i+1+y*(i-1)*l+h,m=-y*2*(i-1+y*(i+1)*l),g=i+1+y*(i-1)*l-h}else b=c/(2*a),d=1+b*i,u=-2*l,p=1-b*i,f=1+b/i,m=-2*l,g=1-b/i;return[d/f,u/f,p/f,m/f,g/f]}function mb(e,t,n){var a=ap*t/n,o=Math.cos(a),i=Math.sin(a),r=Math.cos(2*a),l=Math.sin(2*a),c=e[0]+e[1]*o+e[2]*r,d=-(e[1]*i+e[2]*l),u=1+e[3]*o+e[4]*r,p=-(e[3]*i+e[4]*l);return 10*Math.log10((c*c+d*d)/(u*u+p*p))}var Pc={};function St(e){return Pc[e]||(Pc[e]=$g("eq",e))}function nn(e,t){var n=St(t),a=e&&typeof e[t]=="number"&&isFinite(e[t])?e[t]:n.default;return Ni(a,n.min,n.max)}function op(e){var t=function(n,a){return{id:n,kind:1,hz:Ho(St(a+"_hz"),nn(e,a+"_hz")),db:nn(e,a+"_db"),q:Ho(St(a+"_q"),nn(e,a+"_q"))}};return[{id:"low",kind:0,hz:nn(e,"low_hz"),db:nn(e,"low_db"),q:Math.SQRT1_2},t("lowmid","lm"),t("mid","mid"),t("highmid","hm"),{id:"high",kind:2,hz:nn(e,"high_hz"),db:nn(e,"high_db"),q:Math.SQRT1_2}]}var Vo={low:{db:"low_db",hz:"low_hz"},lowmid:{db:"lm_db",hz:"lm_hz",q:"lm_q"},mid:{db:"mid_db",hz:"mid_hz",q:"mid_q"},highmid:{db:"hm_db",hz:"hm_hz",q:"hm_q"},high:{db:"high_db",hz:"high_hz"}},gb=["low_db","low_hz","lm_db","lm_hz","lm_q","mid_db","mid_hz","mid_q","hm_db","hm_hz","hm_q","high_db","high_hz"];function bb(e,t,n){for(var a=op(e),o=n.length,i=new Float64Array(o),r=[],l=t/2,c=0;c<a.length;c++){var d=a[c],u=new Float64Array(o);if(d.db!==0)for(var p=fb(d.kind,d.hz,d.db,d.q,t),f=0;f<o;f++){var m=n[f]<l?n[f]:l*.9999;u[f]=mb(p,m,t),i[f]+=u[f]}r.push(u)}return{total:i,bands:r}}function yb(e){var t=St("mid_hz").dsp.law;return Ni(t.div*Math.log(e/t.pow[0])/Math.log(t.pow[1]),0,100)}function vb(e){var t=St("mid_q").dsp.law;return Ni(t.div*Math.log(e/t.pow[0])/Math.log(t.pow[1]),0,100)}function wb(e,t){return e==="mid_hz"?yb(t):t}var kb={low:"Low",lowmid:"Low-mid",mid:"Mid",highmid:"High-mid",high:"High"};function xb(e,t,n){var a=[];function o(r,l){var c=St(r),d=c.step||1;l=Ni(Math.round(l/d)*d,c.min,c.max),l===0&&(l=0),l!==nn(e,r)&&a.push([r,l])}var i=Vo[t];return i&&(typeof n.db=="number"&&o(i.db,n.db),typeof n.hz=="number"&&n.hz>0&&o(i.hz,wb(i.hz,n.hz)),i.q&&typeof n.q=="number"&&n.q>0&&o(i.q,vb(n.q))),a}function $b(e){var t=Vo[e],n=t?[t.db,t.hz].concat(t.q?[t.q]:[]):[];return n.map(function(a){return[a,St(a).default]})}var go=typeof WeakMap=="function"?new WeakMap:null;function Mb(e){var t=e&&e.output;if(!t||!t.context||typeof t.context.createAnalyser!="function")return null;var n=go&&go.get(e);return n||(n={node:null,users:0,handle:null},n.handle={open:function(){return e.status==="disposed"?null:(n.node||(n.node=t.context.createAnalyser(),n.node.fftSize=4096,n.node.smoothingTimeConstant=.8,n.node.minDecibels=-110,n.node.maxDecibels=0),n.users++===0&&t.connect(n.node),n.node)},close:function(){if(n.users!==0&&--n.users===0&&n.node)try{t.disconnect(n.node)}catch{}}},go&&go.set(e,n)),n.handle}function Ab(e,t,n){var a=n||{},o={};gb.forEach(function(u){var p=e&&typeof e.getParam=="function"?e.getParam(t,u):void 0;o[u]=typeof p=="number"?p:St(u).default});var i=e&&e.output&&e.output.context,r=a.sampleRate||i&&i.sampleRate||48e3,l=a.help||{},c=op(o).map(function(u){var p=(u.db>0?"+":u.db<0?"−":"")+Math.abs(u.db)+" dB",f=u.hz>=1e3?(u.hz/1e3).toFixed(u.hz>=1e4?0:1)+" kHz":Math.round(u.hz)+" Hz";return{id:u.id,label:kb[u.id],kind:u.kind===0?"lowshelf":u.kind===1?"peak":"highshelf",hz:u.hz,db:u.db,q:u.q,moveHz:!0,moveQ:u.kind===1,minHz:u.id==="mid"?200:St(Vo[u.id].hz).min,maxHz:u.id==="mid"?5e3:St(Vo[u.id].hz).max,minQ:.3,maxQ:6,valueText:u.kind===1?p+" at "+f+", Q "+u.q.toFixed(1):p+(u.id==="low"?", shelf below ":", shelf above ")+f,help:l[u.id]}}),d=function(u){for(var p=0;p<u.length;p++)a.set(u[p][0],u[p][1])};return{type:"eqGraph",id:a.id,label:a.label||"EQ curve",range:hb,sampleRate:r,on:a.on!==!1,bands:c,help:l.graph,response:function(u){return bb(o,r,u)},spectrum:a.spectrum===!1?void 0:Mb(e)||void 0,onBand:function(u,p){d(xb(o,u,p))},onReset:function(u){d($b(u).filter(function(p){return p[1]!==o[p[0]]}))}}}var Sb="nc-fx@1",Eb=600,Tb=256,Lb=8,ka=typeof WeakMap=="function"?new WeakMap:null;function Cb(e,t){var n=ka&&ka.get(e);return n||(n=(async function(){if(!e||!e.audioWorklet)throw new Error("nc-fx: AudioWorklet is not available in this context");if(t){await e.audioWorklet.addModule(String(t));return}var a=(await yg(async()=>{const{default:i}=await import("./worklet-source-D0sWGa7z.js");return{default:i}},[])).default,o=URL.createObjectURL(new Blob([a],{type:"text/javascript"}));try{await e.audioWorklet.addModule(o)}finally{URL.revokeObjectURL(o)}})(),ka&&(ka.set(e,n),n.catch(function(){ka.delete(e)})),n)}function Zt(e,t){return typeof e=="number"&&isFinite(e)?e:t}function ip(e,t,n,a){var o=Math.min(400,Math.max(20,Zt(t.bpm,120))),i=[],r=t.limiter==="soft"||t.limiter==="lookahead"?t.limiter:"off",l=t.bypassMode==="hold"?"hold":"run",c=Zt(t.preGain,1),d=Math.max(0,Zt(t.crossfade,.012)),u=Zt(t.maxDelaySeconds,void 0),p=e.createGain(),f=e.createGain(),m=e.createGain(),g=e.createGain(),b=null;t.modInput===!0&&(b=e.createGain(),b.channelCount=1,b.channelCountMode="explicit",b.channelInterpretation="discrete"),g.gain.value=0,p.connect(m),m.connect(f),g.connect(f);var h={node:null,status:"loading",error:null,disposed:!1,listeners:[],bpm:o,mUsers:0,lv:null,lvAt:0,clk:null},y=n(o);h.post=function(x){h.node?h.node.port.postMessage(x):h.disposed||(i.length>=Tb&&(i=a().concat([{t:"tempo",bpm:h.bpm,when:0}]),h.mUsers>0&&i.push({t:"meter",on:!0})),i.push(x))};function v(x){var k=i.map(function(M){var S=Object.assign({},M);return S.when>x||(S.when=0,S.t!=="clear"&&(S.snap=!0)),S});return i=[],k}h.emit=function(x){for(var k=0;k<h.listeners.length;k++)try{h.listeners[k](x)}catch(M){typeof console<"u"&&console.error(M)}},h.whenOf=function(x){return typeof x=="number"&&isFinite(x)&&x>0?x:0};var w=!1;h.tooFar=function(x){return typeof x=="number"&&x>e.currentTime+Eb?(!w&&typeof console<"u"&&(w=!0,console.warn("nc-fx: ignoring a time "+Math.round(x-e.currentTime)+" s ahead of AudioContext time; convert clock times with toContextTime() (see followClock)")),!0):!1};var A=Cb(e,t.moduleUrl).then(function(){if(!h.disposed){var x=Object.assign({bpm:o,bypassMode:l,limiter:r,preGain:c,maxDelaySeconds:u},y);x.pending=v(e.currentTime),h.node=new AudioWorkletNode(e,Sb,{numberOfInputs:b?2:1,numberOfOutputs:1,outputChannelCount:[2],channelCount:2,channelCountMode:"explicit",channelInterpretation:"speakers",processorOptions:x}),h.node.port.onmessage=function(M){var S=M.data;if(S&&S.t==="lv"&&h.mUsers>0)h.lv=S.d,h.lvAt=qc();else if(S&&S.t==="clk"&&S.d)h.clk={beat:S.d[0],frame:S.d[1],perFrame:S.d[2],locked:S.d[3]===1,bar:S.d[4]||4};else if(S&&S.t==="perr"&&h.onPluginError&&S.d)for(var N=0;N<(S.n|0);N++)h.onPluginError(S.d[2*N],S.d[2*N+1])},p.connect(h.node),b&&b.connect(h.node,0,1),h.node.connect(g);var k=e.currentTime;k<=0||d===0?(m.gain.value=0,g.gain.value=1):(m.gain.setValueAtTime(1,k),m.gain.linearRampToValueAtTime(0,k+d),g.gain.setValueAtTime(0,k),g.gain.linearRampToValueAtTime(1,k+d)),h.status="ready"}},function(x){h.status="unavailable",i=[],h.error=x});h.meterOpen=function(){return h.disposed||h.status==="unavailable"?!1:(h.mUsers++===0&&h.post({t:"meter",on:!0}),!0)},h.meterClose=function(){h.mUsers!==0&&--h.mUsers===0&&(h.lv=null,h.disposed||h.post({t:"meter",on:!1}))},h.levels=function(){return h.lv&&qc()-h.lvAt<Nb?h.lv:null};var L={};return h.meter=function(x,k){if(L[x])return L[x];var M=0,S={in:0,out:0,gr:0,pos:null,hz:null},N={open:function(){return h.meterOpen()?(M++,!0):!1},close:function(){M!==0&&(M--,h.meterClose())},read:function(){var R=M>0?h.levels():null;return S.in=0,S.out=0,S.gr=0,S.pos=null,S.hz=null,R&&k(R,S),S}};return L[x]=N,N},h.core={input:p,output:f,modInput:b,ready:A,get status(){return h.status},get error(){return h.error},latencySamples:r==="lookahead"?Math.max(1,Math.round(.0015*e.sampleRate)):0,limiter:r,setTempo:function(x,k){var M=Zt(x,NaN);!(M>0)||h.disposed||h.tooFar(k)||(h.bpm=Math.min(400,Math.max(20,M)),h.post({t:"tempo",bpm:h.bpm,when:h.whenOf(k)}),h.emit({effect:null,key:"tempo",value:h.bpm}))},getTempo:function(){return h.bpm},setBeat:function(x,k){var M=Zt(x,NaN);M!==M||h.disposed||h.tooFar(k)||h.post({t:"beat",beat:M,when:h.whenOf(k)})},freeRun:function(x){h.disposed||h.tooFar(x)||h.post({t:"free",when:h.whenOf(x)})},setBar:function(x,k){var M=Math.round(Zt(x,NaN));!(M>=1&&M<=16)||h.disposed||h.tooFar(k)||h.post({t:"bar",beats:M,when:h.whenOf(k)})},beatAt:function(x){var k=h.clk;if(!k)return null;var M=typeof x=="number"&&isFinite(x)?x:e.currentTime;return{beat:k.beat+(M*e.sampleRate-k.frame)*k.perFrame,bpm:k.perFrame*60*e.sampleRate,locked:k.locked,beatsPerBar:k.bar}},clear:function(x){var k=x&&typeof x=="object"?x:{at:x};if(!(h.disposed||h.tooFar(k.at))){var M=Zt(k.fadeMs,0);h.post({t:"clear",when:h.whenOf(k.at),fadeMs:M>0?Math.min(1e3,M):0})}},onChange:function(x){return h.listeners.push(x),function(){var k=h.listeners.indexOf(x);k>=0&&h.listeners.splice(k,1)}},dispose:function(){if(!h.disposed){if(h.disposed=!0,h.status="disposed",i=[],h.listeners.length=0,h.node){h.node.port.postMessage({t:"dispose"}),h.node.port.close();try{h.node.disconnect()}catch{}}[p,m,g,f,b].forEach(function(x){try{x&&x.disconnect()}catch{}})}}},h}var Nb=250;function qc(){return typeof performance<"u"&&performance.now?performance.now():Date.now()}function sp(e,t){t.in=e[0],t.out=e[1]}function rp(e,t){return e&&typeof e.meter=="function"?e.meter(t):null}function lp(e,t){var n=t||{};if(n.slots)return Fb(e,n);var a=js(n.state),o=Array.from(cs(a)),i=ip(e,n,function(){return{program:o}},function(){return[{t:"load",program:Array.from(cs(a)),when:0}]}),r=i.core;function l(c){return a.chain[Li.indexOf(c)]}return r.setParam=function(c,d,u,p){var f=jo(c);if(!(!f||i.disposed||i.tooFar(p))){var m=l(f),g;if(d==="bypass")g=!!u;else{var b=Qu(f,d);if(!b)return;g=Vt(b,u,da(b,m.dials))}return d==="bypass"?m.bypass=g:m.dials[d]=g,i.post({t:"p",i:Ws[f][d],v:Us(f,d,g),when:i.whenOf(p)}),i.emit({effect:f,key:d,value:g}),Ci(f).dials.forEach(function(h){if(!(!h.stepWhen||!h.stepWhen.some(function(w){return w.key===d}))){var y=m.dials[h.key],v=Vt(h,y,da(h,m.dials));v!==y&&(m.dials[h.key]=v,i.post({t:"p",i:Ws[f][h.key],v:Us(f,h.key,v),when:i.whenOf(p)}),i.emit({effect:f,key:h.key,value:v}))}}),g}},r.meter=function(){return i.meter("",sp)},r.getParam=function(c,d){var u=jo(c);if(u){var p=l(u);return d==="bypass"?p.bypass:p.dials[d]}},r.getState=function(){return Ng(a)},r.setState=function(c,d){i.disposed||i.tooFar(d&&d.at)||(a=js(c),i.post({t:"load",program:Array.from(cs(a)),when:i.whenOf(d&&d.at)}),i.emit({effect:null,key:null,value:null}))},r}function Fb(e,t){var n=t.slots===!0?Uo:Math.max(1,Math.min(Lb,Math.floor(+t.slots)||Uo)),a=za(t.state,n),o=1,i={},r={};function l(x){return!Yu(x.type)||Oe(x.type)!==null}function c(x){var k=Oe(x.type);return k&&k.plugin?k.plugin.engine:x.type}function d(x){return i[x.id]||(i[x.id]=o++),i[x.id]}function u(x){return x.filter(l).map(function(k){return{uid:d(k),type:c(k),program:xt(k)}})}function p(){return a.chain.filter(l).map(function(x){return i[x.id]})}var f=u(a.chain),m=p(),g=null,b=ip(e,t,function(){return{slots:n,chain:f,order:m}},function(){return[{t:"sync",chain:u(a.chain),order:p(),when:0}].concat(g?[{t:"lfos",d:g,when:0}]:[])}),h=b.core;b.onPluginError=function(x,k){for(var M in i)i[M]===x&&(r[M]=k,b.emit({effect:M,key:"error",value:k}))};function y(x){var k;for(k=0;k<a.chain.length;k++)if(a.chain[k].id===x)return a.chain[k];var M=nl(x);if(M){for(k=0;k<a.chain.length;k++)if(a.chain[k].type===M)return a.chain[k]}return null}function v(x,k){var M=d(x);b.post({t:"add",uid:M,type:c(x),when:k}),xt(x).forEach(function(S){b.post({t:"ps",uid:M,k:S[0],v:S[1],when:k,snap:!0})})}function w(x){b.post({t:"order",uids:p(),when:x})}function A(x,k){var M={};a.chain.forEach(function(R){M[R.id]=R});var S=p().join();x.chain.forEach(function(R){var V=M[R.id];if(!l(R)){delete i[R.id];return}if(!V||V.type!==R.type||!i[R.id]){delete i[R.id],delete r[R.id],v(R,k);return}var B={};xt(V).forEach(function(O){B[O[0]]=O[1]}),xt(R).forEach(function(O){B[O[0]]!==O[1]&&b.post({t:"ps",uid:i[R.id],k:O[0],v:O[1],when:k})})});var N={};x.chain.forEach(function(R){N[R.id]=!0}),Object.keys(i).forEach(function(R){N[R]||delete i[R]}),Object.keys(r).forEach(function(R){N[R]||delete r[R]}),a=x,p().join()!==S&&w(k)}var L=h.dispose;return h.dispose=function(){L()},h.slots=n,h.meter=function(x){return x==null||x===""?b.meter("",sp):b.meter("#"+x,function(k,M){var S=y(x),N=S?i[S.id]:0,R=k[2];if(N){for(var V=3,B=0;B<R;B++,V+=4)if(k[V]===N){M.in=k[V+1],M.out=k[V+2],M.gr=k[V+3],S.type==="panner"?(M.pos=M.gr>=.5?M.gr-2:null,M.gr=0):S.type==="filter"&&(M.hz=M.gr>=1?M.gr:null,M.gr=0);return}}})},h.setParam=function(x,k,M,S){var N=y(x);if(!(!N||b.disposed||b.tooFar(S))){var R=Oe(N.type),V,B=null;if(!R)return k!=="bypass"?void 0:(N.bypass=!!M,b.emit({effect:N.id,key:k,value:N.bypass}),N.bypass);if(k==="bypass")V=!!M;else{for(var O=0;O<R.dials.length;O++)R.dials[O].key===k&&(B=R.dials[O]);if(!B)return;V=Vt(B,M,da(B,N.dials))}var I={},Q={};if(xt(N).forEach(function(H){I[H[0]]=H[1]}),R.dials.forEach(function(H){H.stepWhen&&(Q[H.key]=N.dials[H.key])}),B&&!N.preset&&N.dials[k]!==V){var K=Dc(N);K&&(N.preset=K.id)}k==="bypass"?N.bypass=V:N.dials[k]=V,R.dials.forEach(function(H){H.stepWhen&&(N.dials[H.key]=Vt(H,N.dials[H.key],da(H,N.dials)))});var W=b.whenOf(S),ie=i[N.id];return ie&&xt(N).forEach(function(H){(I[H[0]]!==H[1]||B&&H[0]===B.k)&&b.post({t:"ps",uid:ie,k:H[0],v:H[1],when:W})}),b.emit({effect:N.id,key:k,value:V}),Object.keys(Q).forEach(function(H){H!==k&&N.dials[H]!==Q[H]&&b.emit({effect:N.id,key:H,value:N.dials[H]})}),V}},h.getParam=function(x,k){var M=y(x);if(M)return k==="bypass"?M.bypass:M.dials[k]},h.setPattern=function(x,k,M){var S=y(x);if(!(!S||!S.pattern||b.disposed||b.tooFar(M))){var N=k&&typeof k=="object"?k:{},R=al({levels:Array.isArray(N.levels)?N.levels:S.pattern.levels,shapes:Array.isArray(N.shapes)?N.shapes:S.pattern.shapes}),V={};xt(S).forEach(function(I){V[I[0]]=I[1]}),S.pattern=R;var B=i[S.id],O=b.whenOf(M);return B&&xt(S).forEach(function(I){V[I[0]]!==I[1]&&b.post({t:"ps",uid:B,k:I[0],v:I[1],when:O})}),b.emit({effect:S.id,key:"pattern",value:JSON.parse(JSON.stringify(R))}),JSON.parse(JSON.stringify(R))}},h.getPattern=function(x){var k=y(x);return k&&k.pattern?JSON.parse(JSON.stringify(k.pattern)):void 0},h.setSource=function(x,k,M){var S=y(x),N=S&&Oe(S.type);if(!S||!N||!N.source||b.disposed||b.tooFar(M))return!1;var R=tp(S.type,k),V={};xt(S).forEach(function(I){V[I[0]]=I[1]}),R?S.source=R:delete S.source;var B=i[S.id],O=b.whenOf(M);return B&&xt(S).forEach(function(I){V[I[0]]!==I[1]&&b.post({t:"ps",uid:B,k:I[0],v:I[1],when:O})}),b.emit({effect:S.id,key:"source",value:R===void 0?null:R}),R},h.getSource=function(x){var k=y(x);return k?k.source:void 0},h.setGlobalLfos=function(x){b.disposed||(g=Wg(x),b.post({t:"lfos",d:g,when:0}))},h.setGatePattern=function(x,k,M){var S=y(x),N=Ju(k);return!S||!S.pattern||!N||b.disposed||b.tooFar(M)?!1:(Object.keys(N.dials).forEach(function(R){h.setParam(S.id,R,N.dials[R],M)}),h.setPattern(S.id,N.pattern,M),!0)},h.setPreset=function(x,k,M){var S=y(x),N=S&&Wo(S.type,k);if(!N||b.disposed||b.tooFar(M))return!1;var R=JSON.parse(JSON.stringify(a)),V=R.chain[a.chain.indexOf(S)];return Object.assign(V.dials,N.dials),V.preset=N.id,A(R,b.whenOf(M)),b.emit({effect:S.id,key:"preset",value:N.id}),!0},h.getPreset=function(x){return Dc(y(x))},h.getState=function(){return JSON.parse(JSON.stringify(a))},h.setState=function(x,k){b.disposed||b.tooFar(k&&k.at)||(A(za(x,n),b.whenOf(k&&k.at)),b.emit({effect:null,key:null,value:null}))},h.addEffect=function(x,k){var M=k||{},S=ol(x,a.chain);if(!(!S||a.chain.length>=n||b.disposed||b.tooFar(M.at))){if(M.dials){var N=za({v:2,chain:[{id:S.id,type:S.type,dials:M.dials}]},1).chain[0];S.dials=N.dials}var R=Wo(S.type,M.preset);R&&(M.dials||Object.assign(S.dials,R.dials),S.preset=R.id),M.bypass===!0&&(S.bypass=!0);var V=a.chain.slice(),B=typeof M.index=="number"?Math.max(0,Math.min(V.length,M.index)):V.length;return V.splice(B,0,S),A({v:2,chain:V},b.whenOf(M.at)),b.emit({effect:S.id,key:"chain",value:"add"}),S.id}},h.removeEffect=function(x,k){var M=y(x),S=k&&k.at;return!M||b.disposed||b.tooFar(S)?!1:(A({v:2,chain:a.chain.filter(function(N){return N!==M})},b.whenOf(S)),b.emit({effect:M.id,key:"chain",value:"remove"}),!0)},h.moveEffect=function(x,k,M){var S=y(x),N=M&&M.at;if(!S||b.disposed||b.tooFar(N))return!1;var R=ob(a.chain,a.chain.indexOf(S),k);return R===a.chain?!1:(A({v:2,chain:R},b.whenOf(N)),b.emit({effect:S.id,key:"chain",value:"move"}),!0)},h.getChain=function(){return a.chain.map(function(x){var k={id:x.id,type:x.type,name:ab(x),bypass:x.bypass};if(x.plugin){var M=r[x.id]||0,S=!l(x)||M===5;k.plugin={id:x.plugin.id,version:x.plugin.version,url:x.plugin.url,name:x.plugin.name,status:S?"missing":M?"failed":"ready"},M&&!S&&(k.plugin.error=Cc[M]||Cc[2])}return k})},h.toAstrid=function(){return pb(a)},h}function Oc(e,t){return typeof e=="number"?e:e?typeof e.bpmAt=="function"?+e.bpmAt(t||0):typeof e.bpm=="number"?e.bpm:NaN:NaN}function zb(e,t,n){var a=n||{},o=a.mapper&&typeof a.mapper.toContextTime=="function"?a.mapper:null,i=typeof a.toAudioTime=="function"?a.toAudioTime:o?function(h){return o.toContextTime(h)}:t&&t.timebase==="shared"?null:function(h){return h},r=typeof a.now=="function"?a.now:o&&typeof o.sharedNow=="function"?function(){return o.sharedNow()}:null,l=t&&t.transport?t.transport:t,c=l&&l.tempo?l.tempo:l,d=!1;function u(h){if(!i){!d&&typeof console<"u"&&(d=!0,console.warn("nc-fx followClock: a shared clock needs { mapper } (AudioClockMapper) or { toAudioTime }; applying tempo changes at once"));return}if(!(!l||typeof l.timeAt!="function"||typeof h!="number")){var y=i(l.timeAt(h));return typeof y=="number"&&isFinite(y)?y:void 0}}function p(){var h=r&&l&&typeof l.beatAt=="function"?l.beatAt(r()):NaN;if(!isFinite(h)){var y=l&&typeof l.bpm=="number"?l.bpm:Oc(c,0);y>0&&e.setTempo(y);return}var v=Oc(c,h);v>0&&e.setTempo(v);for(var w=c&&(c.points||c.tempoPoints)||[],A=0;A<w.length;A++){var L=w[A];if(L.beat>h&&L.bpm>0){var x=u(L.beat);x!==void 0&&e.setTempo(L.bpm,x)}}}var f=typeof e.setBeat=="function";function m(){var h=l&&l.meter,y=h&&typeof h.beatsPerBar=="number"?h.beatsPerBar:0;f&&y>=1&&typeof e.setBar=="function"&&e.setBar(y)}function g(h){if(!(!i||typeof h!="number"||!isFinite(h))){var y=i(h);return typeof y=="number"&&isFinite(y)?y:void 0}}function b(){if(f){if(m(),!l||!l.running){e.freeRun();return}var h=r&&typeof l.beatAt=="function"?l.beatAt(r()):NaN;isFinite(h)&&e.setBeat(h,u(h))}}return p(),b(),!t||typeof t.onChange!="function"?function(){}:t.onChange(function(h){h&&(h.kind==="tempo"&&h.bpm>0?e.setTempo(h.bpm,u(h.atBeat)):h.kind==="snapshot"?(p(),b()):h.kind==="start"?(p(),f&&typeof h.beat=="number"&&isFinite(h.beat)&&(m(),e.setBeat(h.beat,g(h.at)))):h.kind==="stop"&&f&&e.freeRun(g(h.at)))})}const cp="/lucy/assets/worklet-CWLpaBbc.js";var Db="nc-ui",Rb={color:{paper:"#F5F5F5",ink:"#242424","ink-label":"#242424",white:"#FFFFFF",ivory:"#FBFBFB",surf:"#EAEAEA",accent:"#003153","accent-wash":"rgba(0,49,83,0.07)","astrid-orange":"#EB512E","petra-blue":"#0A94D6","olive-green":"#8A9230","hacks-grey":"#8C8C8C","lucy-purple":"#9B30FF","calliope-pink":"#FC409F","aria-magma":"#FF2A3D","vane-indigo":"#3A2FB0","layers-slate":"#6282AD","layers-mauve":"#9A7096","layers-clay":"#A87062","layers-sand":"#987B4B","ramp-1":"#B5B5B5","ramp-2":"#9E9E9E","ramp-3":"#878787","ramp-4":"#707070","ramp-5":"#5A5A5A","ramp-6":"#434343","ramp-7":"#2C2C2C","looper-gray":"#3F4448","triki-charcoal":"#2E2E2E","nyx-amber":"#BF8001","paper-bright":"#FCFCFC","accent-pad":"#1A6193","accent-velocity-min":"#477399","strip-3":"#E9E9E9","strip-4":"#E4E4E4","strip-5":"#DFDFDF","strip-6":"#DADADA","strip-7":"#D5D5D5","strip-8":"#D0D0D0","shade-1":"#F3F3F3","shade-2":"#EEEEEE","shade-3":"#E9E9E9","shade-4":"#E4E4E4","shade-5":"#FAFAFA","shade-6":"#EDEDED","shade-7":"#E0E0E0","shade-8":"#D3D3D3","sub-0":"#595959","sub-1":"#575757","sub-2":"#555555","sub-3":"#535353","sub-4":"#515151","div-0":"#DDDDDD","div-1":"#F2F2F2","div-2":"#E5E5E5","div-3":"#D8D8D8","div-4":"#CCCCCC",drawer:"#F1F1F1","mf-1":"#F2F2F2","mf-2":"#EFEFEF","mf-3":"#ECECEC","mf-4":"#E8E8E8","skeleton-hi":"#F0F0F0","map-off":"#9F9F9F",red:"hsl(8 55% 44%)","red-soft":"hsl(8 55% 44% / .5)","red-tension":"#A04A3F",amber:"#9A6B34","amber-stale":"hsl(38 50% 38%)",slate:"#56688C",plum:"#774A84","filter-blue":"#3E6FB0","filter-accent":"#315873","filter-red":"#B8443A","eq-blue-gray":"#B3C2D2","tw-gray-50":"oklch(98.5% 0.002 247.839)","tw-gray-100":"oklch(96.7% 0.003 264.542)","tw-gray-600":"oklch(44.6% 0.03 256.802)","tw-gray-700":"oklch(37.3% 0.034 259.733)","tw-gray-800":"oklch(27.8% 0.033 256.848)","tw-gray-900":"oklch(21% 0.034 264.665)","tw-red-500":"oklch(63.7% 0.237 25.331)","tw-red-600":"oklch(57.7% 0.245 27.325)","tw-red-700":"oklch(50.5% 0.213 27.518)","tw-red-50":"oklch(97.1% 0.013 17.38)","tw-red-300":"oklch(80.8% 0.114 19.571)","tw-red-400":"oklch(70.4% 0.191 22.216)",black:"#000000"}},il={"surface-page":"#F5F5F5",text:"#242424","text-sub":"#595959","brand-ink":"#2E2E2E",divider:"#DDDDDD","surface-raised":"#EAEAEA",accent:"#003153","accent-tint":"#D8DDE2","accent-soft":"rgba(0,49,83,0.1)","accent-faint":"rgba(0,49,83,0.35)","on-accent":"#F5F5F5",danger:"hsl(8 55% 44%)","danger-soft":"hsl(8 55% 44% / .5)",warning:"#9A6B34","warning-text":"hsl(38 50% 38%)","module-bg-adjacent-1":"#F3F3F3","module-bg-adjacent-2":"#EEEEEE","module-bg-adjacent-3":"#E9E9E9","module-bg-adjacent-4":"#E4E4E4","module-bg-stack-1":"#FAFAFA","module-bg-stack-2":"#EDEDED","module-bg-stack-3":"#E0E0E0","module-bg-stack-4":"#D3D3D3","module-sub-stack-1":"#575757","module-sub-stack-2":"#555555","module-sub-stack-3":"#535353","module-sub-stack-4":"#515151","module-div-stack-1":"#F2F2F2","module-div-stack-2":"#E5E5E5","module-div-stack-3":"#D8D8D8","module-div-stack-4":"#CCCCCC","module-pad":"24px","module-pad-y-desktop":"28px","module-pad-x-desktop":"32px","module-pad-x-slim":"14px","module-slim-column":"120px","stack-card-pad-y":"20px","section-gap":"48px","section-rule-gap":"40px","font-ui":"'Inter', 'Geist', sans-serif","font-readout":"'IBM Plex Mono', monospace","title-size":"24px","title-size-slim":"18px","title-weight":"400","title-tracking":"-.01em","label-size":"11px","label-weight":"500","label-tracking":".14em","readout-size":"12px","readout-size-small":"11px","body-size":"13px","slider-track":"#DDDDDD","slider-progress":"#003153","slider-thumb":"#242424","slider-thumb-size":"11px","focus-ring":"#003153",playhead:"#003153","playhead-width":"2px","playhead-offset":"1px","slot-size":"14px","slot-span":"60px","slot-block":"48px","beat-gap":"8px","row-inset":"8px","marker-width":"4px","slot-radius":"2px","slot-gap":"2px","slot-font-size":"9px","slot-filled-bg":"#EAEAEA","slot-active-bg":"#003153","slot-active-ink":"#F5F5F5","slot-dot":"3px","slot-dot-playing":"5px","sparkle-size":"14px","sparkle-icon-size":"12px","label-on-fill-dark":"#242424","label-on-fill-light":"#FFFFFF","skeleton-highlight":"#F0F0F0","transition-feedback":".15s","motion-fade":".2s","motion-fade-easing":"ease","motion-fade-out":".25s","motion-fade-out-easing":"ease-out","motion-slide":".22s","motion-slide-easing":"ease-out","motion-press-easing":"ease-out","motion-thumb":".15s","motion-thumb-easing":"ease","motion-meter-rise":"0s","motion-meter-fall":".2s","motion-meter-easing":"linear","motion-meter-hold":"1.5s","meter-fill":"#1A6193","meter-peak":"rgba(26,97,147,0.4)","meter-hold-mark":"#003153","meter-clip":"hsl(8 55% 44%)","meter-track":"#DDDDDD","meter-width":"8px","clip-size":"6px","fx-level-bar":"3px","fx-level-height":"20px","fx-level-fold-length":"48px","fx-level-in":"#1A6193","fx-level-out":"#003153","fx-level-hot":"#EB512E","fader-height":"148px","fader-cap-width":"28px","fader-cap-height":"14px","fader-cap":"#242424","fader-cap-line":"#F5F5F5","fader-cap-master":"#003153","strip-bg":"#F3F3F3","strip-alt-bg":"#EEEEEE","strip-shade-1":"#F3F3F3","strip-shade-2":"#EEEEEE","strip-shade-3":"#E9E9E9","strip-shade-4":"#E4E4E4","strip-shade-5":"#DFDFDF","strip-shade-6":"#DADADA","strip-shade-7":"#D5D5D5","strip-shade-8":"#D0D0D0","strip-divider":"#DDDDDD","strip-hacks-text":"#8C8C8C","fader-track":"rgba(36,36,36,0.25)","strip-width":"88px","strip-width-master":"112px","fx-card-width":"232px","strip-fold-width":"40px","eq-graph-height":"168px","eq-graph-height-max":"248px","level-steps-height":"96px","level-steps-height-max":"192px","level-steps-curve":"#003153","level-steps-bar":"rgba(0,49,83,0.14)","level-steps-free":"#56688C","eq-node-size":"8px","eq-graph-bg":"#FCFCFC","eq-curve":"#003153","eq-fill":"#3E6FB0","eq-grid":"#DDDDDD","eq-spectrum":"#56688C","eq-band-1":"#8A9230","eq-band-2":"#EB512E","eq-band-3":"#0A94D6","eq-band-4":"#9B30FF","eq-band-5":"#BF8001","eq-panel-layer":"10","fx-fold-width":"120px","fx-fold-width-slim":"60px","head-margin-compact":"12px","scale-size":"9px","focus-width":"1px","focus-width-strong":"2px","target-min":"44px","target-min-coarse":"44px",hairline:"1px","rule-strong":"2px","trigger-dot":"6px","filter-lowpass":"#3E6FB0","filter-highpass":"#315873","filter-bandpass":"#B8443A","curve-stroke":"1.5","trace-stroke":"1.25","grid-stroke":"1","toast-bg":"#242424","toast-text":"#F5F5F5","toast-action":"#FFFFFF","toast-font-size":"12px","toast-pad-x":"16px","toast-gap":"8px","toast-radius":"2px","toast-offset":"16px","toast-anchor-gap":"8px","toast-target":"44px","move-size":"32px","move-icon":"16px","move-gap":"4px","move-row-gap":"8px","move-label-width":"64px","on-danger":"#F5F5F5","dialog-scrim":"rgba(36,36,36,0.35)","fill-rack":"#E2E2E2","fill-panel":"#FCFCFC","fill-cell":"#E4E4E4","fill-radius":"6px","fill-cell-radius":"3px","fill-gutter":"4px","dialog-width":"320px","dialog-pad":"16px","dialog-gap":"12px","dialog-button-gap":"8px","dialog-radius":"2px","dialog-leading":"1.35","module-gap":"8px","control-gap":"4px","header-gap":"12px","head-margin":"32px","name-width":"48px","slider-pitch":"20px","knob-size":"20px","display-height":"96px","button-tracking":".2em","button-pad-y":"12px","fx-name-weight":"700","label-leading":"1.35","motion-press":".1s","control-weight":"400","tab-size":"12px","tab-pad-y":"6px","tab-mark":"2px","select-pad-end":"18px","select-mark":"8px","select-mark-h":"4px","select-mark-inset":"3px","page-head-layer":"20","page-head-bg":"#FCFCFC","instrument-astrid":"#EB512E","instrument-petra":"#0A94D6","instrument-olive":"#8A9230","instrument-lucy":"#9B30FF","instrument-nyx":"#BF8001","instrument-calliope":"#FC409F","instrument-looper":"#3F4448","slider-ramp-1":"#B5B5B5","slider-ramp-2":"#9E9E9E","slider-ramp-3":"#878787","slider-ramp-4":"#707070","slider-ramp-5":"#5A5A5A","slider-ramp-6":"#434343","slider-ramp-7":"#2C2C2C","instrument-vane":"#3A2FB0","instrument-aria":"#FF2A3D","layer-1":"#6282AD","layer-2":"#9A7096","layer-3":"#A87062","layer-4":"#987B4B","page-title-size":"15px","page-title-tracking":".28em","page-sub-size":"14px","page-sub-gap":"8px","page-action-gap":"24px","page-pad-x":"24px","page-pad-x-md":"48px","page-pad-x-xl":"64px","page-pad-y":"32px","page-pad-y-md":"48px","page-head-gap":"32px","page-head-gap-md":"48px","page-body-gap":"16px","page-body-gap-lg":"48px"},Go={synth:{"key-white":"#FBFBFB","key-black":"#242424","key-hint-on-dark":"#F5F5F5","key-on":"#1A6193","key-held-base":"#FFFFFF","keybed-height":"64px","curve-label-font":"monospace","curve-label-size":"8px","slim-curve-width":"48px"},meaning:{"area-1":"#F2F2F2","area-2":"#EFEFEF","area-3":"#ECECEC","area-4":"#E8E8E8",intimacy:"#003153",energy:"#9A6B34",tension:"#A04A3F",ambiguity:"#56688C",movement:"#774A84",highlight:"rgba(0,49,83,0.07)"},situation:{"drawer-bg":"#F1F1F1","drawer-width":"600px","map-marker-off":"#9F9F9F","chart-tick-size":"10px","chart-tooltip-size":"11px"},rhythm:{"step-cell-off":"#F5F5F5","step-cell-on":"#1A6193","step-cell-ink":"#F5F5F5","step-cell-accent":"#242424","step-cell-size":"14px","step-gap":"2px",playhead:"#003153","track-mute":"#595959","track-solo":"#003153","velocity-bar":"#003153","velocity-min":"#477399","velocity-max":"#003153","accent-mark":"#F5F5F5","accent-mark-size":"3px","step-mark-size":"9px","step-mark-inset":"2px","bar-accent":"#242424","lane-1":"#242424","lane-2":"#003153","lane-3":"#9A6B34","lane-4":"#595959","sparkle-gap":"6px","morph-max":"40px","morph-min":"24px","morph-readout":"34px","brand-size":"15px","brand-tracking":".28em","brand-weight":"500","brand-sub-size":"14px","brand-sub-gap":"8px"}},Bb={"surprise-fill":"#EAEAEA","surprise-ink":"#242424","surprise-on":"#003153","surprise-on-ink":"#F5F5F5","velocity-fill":"#1A6193"},sn={"label-min-contrast":4.5,"surprise-saturation":[.85,1],"surprise-lightness":[.5,.6],"surprise-min-hue-gap":60,"surprise-on-lightness":.27,"surprise-on-max-saturation":.75,"velocity-range":[.05,1],"toast-duration":5500},Pb={light:{color:Rb.color,semantic:il,component:Go,runtime:Bb},dark:{color:{paper:"#1E1D1C",ink:"#E8E7E6","ink-label":"#242424",white:"#FFFFFF",ivory:"#CFCECD",surf:"#4C4B4A",accent:"#77B5E2","accent-wash":"rgba(119,181,226,0.07)","astrid-orange":"#EB512E","petra-blue":"#5AC4F7","olive-green":"#9CA536","hacks-grey":"#8C8C8C","lucy-purple":"#B566FF","calliope-pink":"#FD7CBD","aria-magma":"#FF2A3D","vane-indigo":"#8F86F0","layers-slate":"#87A7D0","layers-mauve":"#BE95BA","layers-clay":"#CC9587","layers-sand":"#BCA072","ramp-1":"#5C5C5C","ramp-2":"#707070","ramp-3":"#868686","ramp-4":"#9C9C9C","ramp-5":"#B3B3B3","ramp-6":"#C9C9C9","ramp-7":"#E0E0E0","looper-gray":"#A9AFB4","triki-charcoal":"#BFBEBD","nyx-amber":"#FEAA02","paper-bright":"#1A1918","accent-pad":"#4B91C3","accent-velocity-min":"#5A8FB5","strip-3":"#343332","strip-4":"#373635","strip-5":"#3A3938","strip-6":"#3D3C3B","strip-7":"#403F3E","strip-8":"#434241","shade-1":"#272625","shade-2":"#302F2E","shade-3":"#393837","shade-4":"#424140","shade-5":"#191817","shade-6":"#262524","shade-7":"#333231","shade-8":"#403F3E","sub-0":"#AFAEAD","sub-1":"#AFAEAD","sub-2":"#939291","sub-3":"#A1A09F","sub-4":"#B1B0AF","div-0":"#4F4E4D","div-1":"#242322","div-2":"#31302F","div-3":"#3E3D3C","div-4":"#4B4A49",drawer:"#222120","mf-1":"#21201F","mf-2":"#242322","mf-3":"#272625","mf-4":"#2B2A29","skeleton-hi":"#292827","map-off":"#6F6E6D",red:"#DD7D6E","red-soft":"rgba(221, 125, 110, 0.5)","red-tension":"#D18075",amber:"#CC985C","amber-stale":"#D3AC69",slate:"#90A0C1",plum:"#BB93C8","filter-blue":"#6E9CD8","filter-accent":"#6597BA","filter-red":"#DC746A","eq-blue-gray":"#B3C2D2","tw-gray-50":"#1B1A19","tw-gray-100":"#232221","tw-gray-600":"#A6A5A4","tw-gray-700":"#BFBEBD","tw-gray-800":"#D5D4D3","tw-gray-900":"#E8E7E6","tw-red-500":"#ED645A","tw-red-600":"#EB7870","tw-red-700":"#EA8C86","tw-red-50":"#351E1D","tw-red-300":"#853832","tw-red-400":"#CC3D33",black:"#000000"},semantic:{"surface-page":"#1E1D1C",text:"#E8E7E6","text-sub":"#AFAEAD","brand-ink":"#BFBEBD",divider:"#4F4E4D","surface-raised":"#4C4B4A",accent:"#77B5E2","accent-tint":"#292F34","accent-soft":"rgba(119,181,226,0.1)","accent-faint":"rgba(119,181,226,0.35)","on-accent":"#1E1D1C",danger:"#DD7D6E","danger-soft":"rgba(221, 125, 110, 0.5)",warning:"#CC985C","warning-text":"#D3AC69","module-bg-adjacent-1":"#272625","module-bg-adjacent-2":"#302F2E","module-bg-adjacent-3":"#393837","module-bg-adjacent-4":"#424140","module-bg-stack-1":"#191817","module-bg-stack-2":"#262524","module-bg-stack-3":"#333231","module-bg-stack-4":"#403F3E","module-sub-stack-1":"#AFAEAD","module-sub-stack-2":"#939291","module-sub-stack-3":"#A1A09F","module-sub-stack-4":"#B1B0AF","module-div-stack-1":"#242322","module-div-stack-2":"#31302F","module-div-stack-3":"#3E3D3C","module-div-stack-4":"#4B4A49","module-pad":"24px","module-pad-y-desktop":"28px","module-pad-x-desktop":"32px","module-pad-x-slim":"14px","module-slim-column":"120px","stack-card-pad-y":"20px","section-gap":"48px","section-rule-gap":"40px","font-ui":"'Inter', 'Geist', sans-serif","font-readout":"'IBM Plex Mono', monospace","title-size":"24px","title-size-slim":"18px","title-weight":"400","title-tracking":"-.01em","label-size":"11px","label-weight":"500","label-tracking":".14em","readout-size":"12px","readout-size-small":"11px","body-size":"13px","slider-track":"#4F4E4D","slider-progress":"#77B5E2","slider-thumb":"#E8E7E6","slider-thumb-size":"11px","focus-ring":"#77B5E2",playhead:"#77B5E2","playhead-width":"2px","playhead-offset":"1px","slot-size":"14px","slot-span":"60px","slot-block":"48px","beat-gap":"8px","row-inset":"8px","marker-width":"4px","slot-radius":"2px","slot-gap":"2px","slot-font-size":"9px","slot-filled-bg":"#4C4B4A","slot-active-bg":"#77B5E2","slot-active-ink":"#1E1D1C","slot-dot":"3px","slot-dot-playing":"5px","sparkle-size":"14px","sparkle-icon-size":"12px","label-on-fill-dark":"#242424","label-on-fill-light":"#FFFFFF","skeleton-highlight":"#292827","transition-feedback":".15s","motion-fade":".2s","motion-fade-easing":"ease","motion-fade-out":".25s","motion-fade-out-easing":"ease-out","motion-slide":".22s","motion-slide-easing":"ease-out","motion-press-easing":"ease-out","motion-thumb":".15s","motion-thumb-easing":"ease","motion-meter-rise":"0s","motion-meter-fall":".2s","motion-meter-easing":"linear","motion-meter-hold":"1.5s","meter-fill":"#77B5E2","meter-peak":"rgba(75,145,195,0.4)","meter-hold-mark":"#77B5E2","meter-clip":"#DD7D6E","meter-track":"#4F4E4D","meter-width":"8px","clip-size":"6px","fx-level-bar":"3px","fx-level-height":"20px","fx-level-fold-length":"48px","fx-level-in":"#4B91C3","fx-level-out":"#77B5E2","fx-level-hot":"#EB512E","fader-height":"148px","fader-cap-width":"28px","fader-cap-height":"14px","fader-cap":"#E8E7E6","fader-cap-line":"#1E1D1C","fader-cap-master":"#77B5E2","strip-bg":"#272625","strip-alt-bg":"#302F2E","strip-shade-1":"#272625","strip-shade-2":"#302F2E","strip-shade-3":"#343332","strip-shade-4":"#373635","strip-shade-5":"#3A3938","strip-shade-6":"#3D3C3B","strip-shade-7":"#403F3E","strip-shade-8":"#434241","strip-divider":"#4F4E4D","strip-hacks-text":"#8C8C8C","fader-track":"rgba(232,231,230,0.25)","strip-width":"88px","strip-width-master":"112px","fx-card-width":"232px","strip-fold-width":"40px","eq-graph-height":"168px","eq-graph-height-max":"248px","level-steps-height":"96px","level-steps-height-max":"192px","level-steps-curve":"#77B5E2","level-steps-bar":"rgba(119,181,226,0.14)","level-steps-free":"#90A0C1","eq-node-size":"8px","eq-graph-bg":"#1A1918","eq-curve":"#B3C2D2","eq-fill":"#B3C2D2","eq-grid":"#4F4E4D","eq-spectrum":"#90A0C1","eq-band-1":"#9CA536","eq-band-2":"#EB512E","eq-band-3":"#5AC4F7","eq-band-4":"#B566FF","eq-band-5":"#FEAA02","eq-panel-layer":"10","fx-fold-width":"120px","fx-fold-width-slim":"60px","head-margin-compact":"12px","scale-size":"9px","focus-width":"1px","focus-width-strong":"2px","target-min":"44px","target-min-coarse":"44px",hairline:"1px","rule-strong":"2px","trigger-dot":"6px","filter-lowpass":"#6E9CD8","filter-highpass":"#6597BA","filter-bandpass":"#DC746A","curve-stroke":"1.5","trace-stroke":"1.25","grid-stroke":"1","toast-bg":"#403F3E","toast-text":"#E8E7E6","toast-action":"#FFFFFF","toast-font-size":"12px","toast-pad-x":"16px","toast-gap":"8px","toast-radius":"2px","toast-offset":"16px","toast-anchor-gap":"8px","toast-target":"44px","move-size":"32px","move-icon":"16px","move-gap":"4px","move-row-gap":"8px","move-label-width":"64px","on-danger":"#1E1D1C","dialog-scrim":"rgba(0,0,0,0.55)","fill-rack":"#141312","fill-panel":"#2C2B2A","fill-cell":"#383736","fill-radius":"6px","fill-cell-radius":"3px","fill-gutter":"4px","dialog-width":"320px","dialog-pad":"16px","dialog-gap":"12px","dialog-button-gap":"8px","dialog-radius":"2px","dialog-leading":"1.35","module-gap":"8px","control-gap":"4px","header-gap":"12px","head-margin":"32px","name-width":"48px","slider-pitch":"20px","knob-size":"20px","display-height":"96px","button-tracking":".2em","button-pad-y":"12px","fx-name-weight":"700","label-leading":"1.35","motion-press":".1s","control-weight":"400","tab-size":"12px","tab-pad-y":"6px","tab-mark":"2px","select-pad-end":"18px","select-mark":"8px","select-mark-h":"4px","select-mark-inset":"3px","page-head-layer":"20","page-head-bg":"#1A1918","instrument-astrid":"#EB512E","instrument-petra":"#5AC4F7","instrument-olive":"#9CA536","instrument-lucy":"#B566FF","instrument-nyx":"#FEAA02","instrument-calliope":"#FD7CBD","instrument-looper":"#A9AFB4","slider-ramp-1":"#5C5C5C","slider-ramp-2":"#707070","slider-ramp-3":"#868686","slider-ramp-4":"#9C9C9C","slider-ramp-5":"#B3B3B3","slider-ramp-6":"#C9C9C9","slider-ramp-7":"#E0E0E0","instrument-vane":"#8F86F0","instrument-aria":"#FF2A3D","layer-1":"#87A7D0","layer-2":"#BE95BA","layer-3":"#CC9587","layer-4":"#BCA072","page-title-size":"15px","page-title-tracking":".28em","page-sub-size":"14px","page-sub-gap":"8px","page-action-gap":"24px","page-pad-x":"24px","page-pad-x-md":"48px","page-pad-x-xl":"64px","page-pad-y":"32px","page-pad-y-md":"48px","page-head-gap":"32px","page-head-gap-md":"48px","page-body-gap":"16px","page-body-gap-lg":"48px"},component:{synth:{"key-white":"#CFCECD","key-black":"#0F0E0D","key-hint-on-dark":"#E8E7E6","key-on":"#4B91C3","key-held-base":"#FFFFFF","keybed-height":"64px","curve-label-font":"monospace","curve-label-size":"8px","slim-curve-width":"48px"},meaning:{"area-1":"#21201F","area-2":"#242322","area-3":"#272625","area-4":"#2B2A29",intimacy:"#77B5E2",energy:"#CC985C",tension:"#D18075",ambiguity:"#90A0C1",movement:"#BB93C8",highlight:"rgba(119,181,226,0.07)"},situation:{"drawer-bg":"#222120","drawer-width":"600px","map-marker-off":"#6F6E6D","chart-tick-size":"10px","chart-tooltip-size":"11px"},rhythm:{"step-cell-off":"#1E1D1C","step-cell-on":"#4B91C3","step-cell-ink":"#1E1D1C","step-cell-accent":"#E8E7E6","step-cell-size":"14px","step-gap":"2px",playhead:"#77B5E2","track-mute":"#AFAEAD","track-solo":"#77B5E2","velocity-bar":"#77B5E2","velocity-min":"#5A8FB5","velocity-max":"#77B5E2","accent-mark":"#1E1D1C","accent-mark-size":"3px","step-mark-size":"9px","step-mark-inset":"2px","bar-accent":"#E8E7E6","lane-1":"#E8E7E6","lane-2":"#77B5E2","lane-3":"#CC985C","lane-4":"#AFAEAD","sparkle-gap":"6px","morph-max":"40px","morph-min":"24px","morph-readout":"34px","brand-size":"15px","brand-tracking":".28em","brand-weight":"500","brand-sub-size":"14px","brand-sub-gap":"8px"}},runtime:{"surprise-fill":"#4C4B4A","surprise-ink":"#E8E7E6","surprise-on":"#77B5E2","surprise-on-ink":"#1E1D1C","velocity-fill":"#4B91C3"}}},Ic=[{id:"prussian",name:"Prussian",about:"True greys and Prussian blue.",default:!0,swatch:{light:{paper:"#F5F5F5",surf:"#EAEAEA",accent:"#003153"},dark:{paper:"#1E1D1C",surf:"#4C4B4A",accent:"#77B5E2"}}},{id:"graphite",name:"Graphite",about:"Pure mono: only the instruments carry colour.",swatch:{light:{paper:"#F5F5F5",surf:"#EAEAEA",accent:"#2E2E2E"},dark:{paper:"#1D1D1D",surf:"#4B4B4B",accent:"#D9D9D9"}}},{id:"oxide",name:"Oxide",about:"Warm stone grey with a tape-oxide brown accent.",swatch:{light:{paper:"#F7F5F3",surf:"#ECE9E7",accent:"#5E3420"},dark:{paper:"#211C18",surf:"#504A45",accent:"#C9997A"}}},{id:"steel",name:"Steel",about:"Cool charcoal with a steel-blue accent.",swatch:{light:{paper:"#F3F5F8",surf:"#E8EAED",accent:"#2F5878"},dark:{paper:"#181E24",surf:"#454C54",accent:"#8FB4D6"}}},{id:"verdigris",name:"Verdigris",about:"Cool blue-grey like weathered copper, with a deep teal accent.",swatch:{light:{paper:"#F2F6F7",surf:"#E6EBEC",accent:"#0C4C56"},dark:{paper:"#161F21",surf:"#434E4F",accent:"#60B0BE"}}}],An=e=>`--${Db}-${e}`,dp="data-nc-theme",_c="nc-ui-theme-change",qb="(prefers-color-scheme: dark)",up=e=>e?.documentElement??null,pp=e=>e?.defaultView?.matchMedia?.(qb)??null,Ob=e=>e==="light"||e==="dark"?e:"system";function Ib(e=globalThis.document){return Ob(up(e)?.getAttribute(dp))}function Gs(e=globalThis.document){let t=Ib(e);return t!=="system"?t:pp(e)?.matches?"dark":"light"}var Hc="data-nc-skin";(Ic.find(e=>e.default)??Ic[0])?.id;function hp(e,t=globalThis.document){let n=up(t);if(!n)return()=>{};let a=()=>`${Gs(t)} ${n.getAttribute(Hc)??""}`,o=a(),i=()=>{let d=a();d!==o&&(o=d,e(Gs(t)))},r=t.defaultView?.MutationObserver,l=r?new r(i):null;l?.observe(n,{attributes:!0,attributeFilter:[dp,Hc]});let c=pp(t);return c?.addEventListener?.("change",i),t.addEventListener(_c,i),()=>{l?.disconnect(),c?.removeEventListener?.("change",i),t.removeEventListener(_c,i)}}var Ks=il["label-on-fill-dark"],jc=il["label-on-fill-light"],_b=sn["label-min-contrast"],Hb=/^#[0-9a-f]{6}$/i,jb=e=>typeof e=="string"&&Hb.test(e),Lo=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,"0");function Wc(e,t,n){e=(e%360+360)%360,t=Math.max(0,Math.min(1,t)),n=Math.max(0,Math.min(1,n));let a=t*Math.min(n,1-n),o=i=>{let r=(i+e/30)%12;return n-a*Math.max(-1,Math.min(r-3,9-r,1))};return`#${Lo(o(0)*255)}${Lo(o(8)*255)}${Lo(o(4)*255)}`}function fp(e){let[t,n,a]=[1,3,5].map(d=>parseInt(e.slice(d,d+2),16)/255),o=Math.max(t,n,a),i=Math.min(t,n,a),r=(o+i)/2,l=o-i;if(!l)return{h:0,s:0,l:r};let c=l/(1-Math.abs(2*r-1));return{h:((o===t?60*((n-a)/l%6):o===n?60*((a-t)/l+2):60*((t-n)/l+4))+360)%360,s:c,l:r}}function Uc(e){let[t,n,a]=[1,3,5].map(o=>{let i=parseInt(e.slice(o,o+2),16)/255;return i<=.03928?i/12.92:((i+.055)/1.055)**2.4});return .2126*t+.7152*n+.0722*a}function Ys(e,t){let[n,a]=[Uc(e),Uc(t)].sort((o,i)=>i-o);return(n+.05)/(a+.05)}var Ko=e=>Ys(e,Ks)>=Ys(e,jc)?Ks:jc;function mp(e,t,n,a=_b){let o=Wc(e,t,n),i=Ko(o)===Ks?1:-1;for(let r=0;r<40&&Ys(o,Ko(o))<a;r++)n+=i*.01,o=Wc(e,t,n);return o}function Wb(e){let{h:t,s:n}=fp(e),a=mp(t,Math.min(n,sn["surprise-on-max-saturation"]),sn["surprise-on-lightness"]);return{fill:e,ink:Ko(e),on:a,onInk:Ko(a)}}var Ub=(e,t)=>{let n=Math.abs(e-t)%360;return Math.min(n,360-n)};function Vb(e,t=Math.random){let[n,a]=sn["surprise-saturation"],[o,i]=sn["surprise-lightness"],r=sn["surprise-min-hue-gap"],l=jb(e)?fp(e).h:null,c=t()*360;return l!==null&&Ub(c,l)<r&&(c=(l+r+t()*(360-2*r))%360),mp(c,n+t()*(a-n),o+t()*(i-o))}function Gb(e){if(!e)return null;let t=Wb(e);return{[An("surprise-fill")]:t.fill,[An("surprise-ink")]:t.ink,[An("surprise-on")]:t.on,[An("surprise-on-ink")]:t.onInk}}var Kb=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,Yb=e=>e<=.0031308?12.92*e:1.055*e**(1/2.4)-.055;function Vc(e){let[t,n,a]=[1,3,5].map(l=>Kb(parseInt(e.slice(l,l+2),16)/255)),o=Math.cbrt(.4122214708*t+.5363325363*n+.0514459929*a),i=Math.cbrt(.2119034982*t+.6806995451*n+.1073969566*a),r=Math.cbrt(.0883024619*t+.2817188376*n+.6299787005*a);return[.2104542553*o+.793617785*i-.0040720468*r,1.9779984951*o-2.428592205*i+.4505937099*r,.0259040371*o+.7827717662*i-.808675766*r]}function Xb([e,t,n]){let a=(e+.3963377774*t+.2158037573*n)**3,o=(e-.1055613458*t-.0638541728*n)**3,i=(e-.0894841775*t-1.291485548*n)**3;return`#${[4.0767416621*a-3.3077115913*o+.2309699292*i,-1.2684380046*a+2.6097574011*o-.3413193965*i,-.0041960863*a-.7034186147*o+1.707614701*i].map(r=>Lo(Yb(Math.max(0,Math.min(1,r)))*255)).join("")}`.toUpperCase()}var Qb=sn["velocity-range"],gp={min:Go.rhythm["velocity-min"],max:Go.rhythm["velocity-max"]},Gc=Object.fromEntries(Object.entries(Pb).map(([e,t])=>[e,{min:t.component.rhythm["velocity-min"],max:t.component.rhythm["velocity-max"],ink:t.component.rhythm["step-cell-ink"]}]));function Zb(e,t=gp){let[n,a]=Qb,o=Number.isFinite(e)?Math.max(n,Math.min(a,e)):n,i=(o-n)/(a-n),r=t.ink??Go.rhythm["step-cell-ink"];if(i<=0)return{velocity:o,t:0,fill:t.min.toUpperCase(),ink:r};if(i>=1)return{velocity:o,t:1,fill:t.max.toUpperCase(),ink:r};let l=Vc(t.min),c=Vc(t.max);return{velocity:o,t:i,fill:Xb(l.map((d,u)=>d+(c[u]-d)*i)),ink:r}}function Kc(e,t=gp){return{[An("velocity-fill")]:Zb(e,t).fill}}var Jb={renames:[{old:"--nc-ui-key-white",new:"--nc-synth-key-white",js_old:"semantic['key-white']",js_new:"component.synth['key-white']"},{old:"--nc-ui-key-black",new:"--nc-synth-key-black",js_old:"semantic['key-black']",js_new:"component.synth['key-black']"},{old:"--nc-ui-key-hint-on-dark",new:"--nc-synth-key-hint-on-dark",js_old:"semantic['key-hint-on-dark']",js_new:"component.synth['key-hint-on-dark']"},{old:"--nc-ui-key-held-base",new:"--nc-synth-key-held-base",js_old:"semantic['key-held-base']",js_new:"component.synth['key-held-base']"},{old:"--nc-ui-keybed-height",new:"--nc-synth-keybed-height",js_old:"semantic['keybed-height']",js_new:"component.synth['keybed-height']"},{old:"--nc-ui-font-curve-label",new:"--nc-synth-curve-label-font",js_old:"semantic['font-curve-label']",js_new:"component.synth['curve-label-font']"},{old:"--nc-ui-curve-label-size",new:"--nc-synth-curve-label-size",js_old:"semantic['curve-label-size']",js_new:"component.synth['curve-label-size']"},{old:"--nc-ui-slim-curve-width",new:"--nc-synth-slim-curve-width",js_old:"semantic['slim-curve-width']",js_new:"component.synth['slim-curve-width']"},{old:"--nc-ui-meaning-area-1",new:"--nc-meaning-area-1",js_old:"semantic['meaning-area-1']",js_new:"component.meaning['area-1']"},{old:"--nc-ui-meaning-area-2",new:"--nc-meaning-area-2",js_old:"semantic['meaning-area-2']",js_new:"component.meaning['area-2']"},{old:"--nc-ui-meaning-area-3",new:"--nc-meaning-area-3",js_old:"semantic['meaning-area-3']",js_new:"component.meaning['area-3']"},{old:"--nc-ui-meaning-area-4",new:"--nc-meaning-area-4",js_old:"semantic['meaning-area-4']",js_new:"component.meaning['area-4']"},{old:"--nc-ui-meaning-intimacy",new:"--nc-meaning-intimacy",js_old:"semantic['meaning-intimacy']",js_new:"component.meaning['intimacy']"},{old:"--nc-ui-meaning-energy",new:"--nc-meaning-energy",js_old:"semantic['meaning-energy']",js_new:"component.meaning['energy']"},{old:"--nc-ui-meaning-tension",new:"--nc-meaning-tension",js_old:"semantic['meaning-tension']",js_new:"component.meaning['tension']"},{old:"--nc-ui-meaning-ambiguity",new:"--nc-meaning-ambiguity",js_old:"semantic['meaning-ambiguity']",js_new:"component.meaning['ambiguity']"},{old:"--nc-ui-meaning-movement",new:"--nc-meaning-movement",js_old:"semantic['meaning-movement']",js_new:"component.meaning['movement']"},{old:"--nc-ui-meaning-highlight",new:"--nc-meaning-highlight",js_old:"semantic['meaning-highlight']",js_new:"component.meaning['highlight']"},{old:"--nc-ui-drawer-bg",new:"--nc-situation-drawer-bg",js_old:"semantic['drawer-bg']",js_new:"component.situation['drawer-bg']"},{old:"--nc-ui-drawer-width",new:"--nc-situation-drawer-width",js_old:"semantic['drawer-width']",js_new:"component.situation['drawer-width']"},{old:"--nc-ui-map-marker-off",new:"--nc-situation-map-marker-off",js_old:"semantic['map-marker-off']",js_new:"component.situation['map-marker-off']"},{old:"--nc-ui-chart-tick-size",new:"--nc-situation-chart-tick-size",js_old:"semantic['chart-tick-size']",js_new:"component.situation['chart-tick-size']"},{old:"--nc-ui-chart-tooltip-size",new:"--nc-situation-chart-tooltip-size",js_old:"semantic['chart-tooltip-size']",js_new:"component.situation['chart-tooltip-size']"}]},e0={"surface-page":"color",text:"color","text-sub":"color",divider:"color","surface-raised":"color",accent:"color","on-accent":"color",danger:"color","module-bg-adjacent-1":"color","module-bg-adjacent-2":"color","module-bg-adjacent-3":"color","module-bg-adjacent-4":"color","module-bg-stack-1":"color","module-bg-stack-2":"color","module-bg-stack-3":"color","module-bg-stack-4":"color","module-sub-stack-1":"color","module-sub-stack-2":"color","module-sub-stack-3":"color","module-sub-stack-4":"color","module-div-stack-1":"color","module-div-stack-2":"color","module-div-stack-3":"color","module-div-stack-4":"color","module-pad":"length","module-pad-y-desktop":"length","module-pad-x-desktop":"length","module-pad-x-slim":"length","module-slim-column":"length","target-min":"length","target-min-coarse":"length","stack-card-pad-y":"length","font-ui":"family","font-readout":"family","title-size":"length","title-size-slim":"length","title-weight":"other","title-tracking":"other","label-size":"length","label-weight":"other","label-tracking":"other","readout-size":"length","readout-size-small":"length","body-size":"length","slot-font-size":"length","slider-track":"color","slider-progress":"color","slider-thumb":"color","slider-thumb-size":"length","focus-ring":"color","focus-width":"length","focus-width-strong":"length",playhead:"color","playhead-width":"length","playhead-offset":"length",hairline:"length","rule-strong":"length","slot-size":"length","slot-span":"length","slot-block":"length","accent-tint":"color","accent-soft":"color","accent-faint":"color","beat-gap":"length","row-inset":"length","marker-width":"length","slot-radius":"length","slot-gap":"length","slot-filled-bg":"color","slot-active-bg":"color","slot-active-ink":"color","sparkle-size":"length","sparkle-icon-size":"length","label-on-fill-dark":"color","label-on-fill-light":"color","curve-stroke":"length","trace-stroke":"length","grid-stroke":"length","transition-feedback":"duration","motion-fade":"duration","motion-fade-out":"duration","motion-slide":"duration","motion-fade-easing":"other","motion-fade-out-easing":"other","motion-slide-easing":"other","motion-press-easing":"other","motion-thumb":"duration","motion-thumb-easing":"other","motion-meter-rise":"duration","motion-meter-fall":"duration","motion-meter-easing":"other","motion-meter-hold":"duration","meter-fill":"color","meter-peak":"color","meter-hold-mark":"color","meter-clip":"color","meter-track":"color","meter-width":"length","clip-size":"length","fx-level-bar":"length","fx-level-height":"length","fx-level-fold-length":"length","fx-level-in":"color","fx-level-out":"color","fx-level-hot":"color","fader-height":"length","fader-cap-width":"length","fader-cap-height":"length","fader-cap":"color","fader-cap-line":"color","fader-track":"color","strip-width":"length","strip-width-master":"length","scale-size":"length","fx-card-width":"length","fx-fold-width":"length","fx-fold-width-slim":"length","eq-graph-height":"length","eq-graph-height-max":"length","level-steps-height":"length","level-steps-height-max":"length","level-steps-curve":"color","level-steps-bar":"color","level-steps-free":"color","eq-node-size":"length","eq-graph-bg":"color","eq-curve":"color","eq-fill":"color","eq-grid":"color","eq-spectrum":"color","eq-band-1":"color","eq-band-2":"color","eq-band-3":"color","eq-band-4":"color","eq-band-5":"color","eq-panel-layer":"other","strip-fold-width":"length","head-margin-compact":"length","motion-press":"duration","control-weight":"other","tab-size":"length","tab-pad-y":"length","tab-mark":"length","select-pad-end":"length","select-mark":"length","select-mark-h":"length","select-mark-inset":"length","page-head-layer":"other","page-head-bg":"color","instrument-astrid":"color","instrument-petra":"color","instrument-olive":"color","instrument-lucy":"color","instrument-nyx":"color","instrument-calliope":"color","fader-cap-master":"color","strip-hacks-text":"color","strip-alt-bg":"color","strip-shade-1":"color","strip-shade-2":"color","strip-shade-3":"color","strip-shade-4":"color","strip-shade-5":"color","strip-shade-6":"color","strip-shade-7":"color","strip-shade-8":"color","strip-bg":"color","strip-divider":"color","page-title-size":"length","page-title-tracking":"other","page-sub-size":"length","page-sub-gap":"length","page-action-gap":"length","page-pad-x":"length","page-pad-x-md":"length","page-pad-x-xl":"length","page-pad-y":"length","page-pad-y-md":"length","page-head-gap":"length","page-head-gap-md":"length","page-body-gap":"length","page-body-gap-lg":"length","filter-lowpass":"color","filter-highpass":"color","filter-bandpass":"color","toast-bg":"color","toast-text":"color","toast-action":"color","toast-font-size":"length","toast-pad-x":"length","toast-gap":"length","toast-radius":"length","toast-offset":"length","toast-anchor-gap":"length","toast-target":"length","move-size":"length","move-icon":"length","move-gap":"length","move-row-gap":"length","move-label-width":"length","on-danger":"color","dialog-scrim":"color","fill-rack":"color","fill-panel":"color","fill-cell":"color","fill-radius":"length","fill-cell-radius":"length","fill-gutter":"length","dialog-width":"length","dialog-pad":"length","dialog-gap":"length","dialog-button-gap":"length","dialog-radius":"length","dialog-leading":"other","module-gap":"length","control-gap":"length","header-gap":"length","head-margin":"length","name-width":"length","slider-pitch":"length","knob-size":"length","display-height":"length","button-tracking":"other","button-pad-y":"length","fx-name-weight":"other","label-leading":"other"},t0={"step-cell-off":"color","step-cell-on":"color","step-cell-ink":"color","step-cell-accent":"color","step-cell-size":"length","step-gap":"length",playhead:"color","track-mute":"color","track-solo":"color","velocity-bar":"color","velocity-min":"color","velocity-max":"color","accent-mark":"color","accent-mark-size":"length","step-mark-size":"length","step-mark-inset":"length","bar-accent":"color","lane-1":"color","lane-2":"color","lane-3":"color","lane-4":"color","sparkle-gap":"length","morph-max":"length","morph-min":"length","morph-readout":"length","brand-size":"length","brand-tracking":"other","brand-weight":"other","brand-sub-size":"length","brand-sub-gap":"length"},n0={"surprise-fill":"color","surprise-ink":"color","surprise-on":"color","surprise-on-ink":"color","velocity-fill":"color"},Fi={};for(let[e,t]of Object.entries(e0))Fi[e]={prop:`--nc-ui-${e}`,kind:t,tier:"semantic"};for(let[e,t]of Object.entries(n0))Fi[e]={prop:`--nc-ui-${e}`,kind:t,tier:"runtime"};for(let[e,t]of Object.entries(t0))Fi[`rhythm.${e}`]={prop:`--nc-rhythm-${e}`,kind:t,tier:"rhythm"};new Map(Jb.renames.map(e=>[e.old,e.new]));function bp(e){let t=Fi[e];if(!t)throw new Error(`Unknown token "${e}". Add it to src/alias.js.`);return t}function fe(e){return bp(e).prop}function s(e){return`var(${fe(e)})`}function a0(e,t){if(!(e instanceof Element))return 0;let n=Number.parseFloat(getComputedStyle(e).getPropertyValue(fe(t)));return Number.isFinite(n)?n:0}function xe(e,t){let n=bp(t),a=e.ownerDocument??document,o=a.createElement("span");o.dataset.ncLive=t,o.style.position="absolute",o.style.pointerEvents="none";let i=`var(${n.prop})`;n.kind==="family"?o.style.fontFamily=i:n.kind==="length"||n.kind==="other"||n.kind==="duration"?o.style.paddingLeft=i:o.style.color=i,(e instanceof Element?e:a.documentElement).append(o);let r=(a.defaultView??window).getComputedStyle(o),l=n.kind==="family"?r.fontFamily:n.kind==="color"?r.color:r.paddingLeft;return o.remove(),l}function yp(e){return e==="hp"?"filter-highpass":e==="bp"?"filter-bandpass":"filter-lowpass"}function o0(e){let t=e.ownerDocument??document,n=t.createElement("span");n.style.fontFamily=s("font-ui"),n.style.fontSize=s("label-size"),n.style.fontWeight=s("label-weight"),(e instanceof Element?e:t.documentElement).append(n);let a=(t.defaultView??window).getComputedStyle(n).font;return n.remove(),a}var i0="[data-modulated], [data-modulated] *";function ds(e){let t=`${e}.nc-group[data-nc-collapse="phone"]`;return`  ${t} { display: flex; }
  ${t} > .nc-group-toggle { display: grid; }
  ${t} > .nc-group-body { display: flex; }
  ${t}[data-nc-open="false"] > .nc-group-body { display: none; }`}function Yc(e){let t=`${e}.nc-stack[data-nc-layout="adjacent"]`;return`  ${t} {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, calc(${s("module-slim-column")} * 2)), 1fr));
    align-items: start;
  }
  ${t} > .nc-module { border-inline-end: ${s("hairline")} solid ${s("divider")}; }
  /* Two rows tall as well, so the modules after it fill the column beside it before a new row starts. */
  ${t} > .nc-module[data-nc-lead]:not([data-nc-slim]) { grid-column: span 2; grid-row: span 2; }`}function us(e){return`  background-image: conic-gradient(from -45deg at 50% 100%, ${s(e)} 90deg, transparent 0);`}function s0(){let e=a=>`
    .nc-module[data-nc-place="stack"][data-nc-shade="${a}"],
    .nc-ui-fx[data-nc-depth="${a}"] {
      background: ${s(`module-bg-stack-${a}`)};
      ${fe("text-sub")}: ${s(`module-sub-stack-${a}`)};
      ${fe("divider")}: ${s(`module-div-stack-${a}`)};
      ${fe("slider-track")}: ${s(`module-div-stack-${a}`)};
    }`,t=a=>`.nc-module[data-nc-place="adjacent"][data-nc-shade="${a}"] { background: ${s(`module-bg-adjacent-${a}`)}; }`,n=a=>a<4?`.nc-module[data-nc-shade="${a}"] .nc-section[data-nc-inset="true"] { background: ${s(`module-bg-adjacent-${a+1}`)}; }`:`.nc-module[data-nc-shade="${a}"] .nc-section[data-nc-inset="true"] {
      background: ${s("module-bg-stack-1")};
      ${fe("text-sub")}: ${s("module-sub-stack-1")};
      ${fe("divider")}: ${s("module-div-stack-1")};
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
${i0} { transition: none; }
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
${us("text-sub")}
  background-size: ${s("select-mark")} ${s("select-mark-h")};
  background-position: right ${s("select-mark-inset")} top 55%;
  background-repeat: no-repeat;
  background-origin: border-box;
}
.nc-dd { appearance: none; }
:is(.nc-select, .nc-dd):is(:hover, :focus):not(:disabled) {
${us("text")}
}
:is(.nc-select, .nc-dd):disabled {
${us("divider")}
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
/* Popover (popover.js; Peter, 2026-12-24, CALLIOPE): a panel under its button. Items are full-width rows. */
.nc-pop {
  position: absolute;
  z-index: 30;
  box-sizing: border-box;
  width: calc(var(--nc-ui-space-40) * 6);
  max-width: calc(100vw - var(--nc-ui-space-16));
  padding: ${s("control-gap")} 0;
  border: ${s("hairline")} solid ${s("text-sub")};
  border-radius: var(--nc-ui-radius-xs);
  background: ${s("surface-page")};
  color: ${s("text")};
}
.nc-pop[data-nc-tall] { width: calc(var(--nc-ui-space-40) * 8); max-height: calc(var(--nc-ui-space-48) * 8); overflow-y: auto; }
.nc-pop-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${s("module-gap")};
  width: 100%;
  min-height: var(--nc-ui-space-32);
  padding: var(--nc-ui-space-5) var(--nc-ui-space-12);
  border: 0;
  background: transparent;
  color: ${s("text")};
  font-size: ${s("body-size")};
  text-align: left;
  cursor: pointer;
}
.nc-pop-item > small { color: ${s("text-sub")}; font-size: ${s("label-size")}; }
.nc-pop-item[aria-current="true"] { font-weight: var(--nc-ui-font-weight-semibold); }
.nc-pop-item:is(:hover, :focus-visible) { background: ${s("surface-raised")}; outline: none; }
.nc-pop-item:focus-visible { box-shadow: inset ${s("rule-strong")} 0 0 ${s("focus-ring")}; }
@media (pointer: coarse) { .nc-pop-item { min-height: ${s("target-min")}; } }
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
  ${fe("text-sub")}: ${s("module-sub-stack-1")};
  ${fe("divider")}: ${s("module-div-stack-1")};
  ${fe("slider-track")}: ${s("module-div-stack-1")};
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
  ${fe("text-sub")}: ${s("module-sub-stack-1")};
  ${fe("divider")}: ${s("module-div-stack-1")};
  ${fe("slider-track")}: ${s("module-div-stack-1")};
}
.nc-module-body[data-nc-layout="console"] > [data-nc-area="master"] {
  grid-area: master;
  align-items: center;
  padding-inline: ${s("control-gap")} ${s("module-pad")};
  padding-bottom: ${s("module-pad")};
  background: ${s("module-bg-stack-1")};
  ${fe("text-sub")}: ${s("module-sub-stack-1")};
  ${fe("divider")}: ${s("module-div-stack-1")};
  ${fe("slider-track")}: ${s("module-div-stack-1")};
}
.nc-module-body[data-nc-layout="console"] .nc-ui-fx {
  margin: 0;
  padding: ${s("stack-card-pad-y")} ${s("module-pad")} ${s("module-pad")};
  ${fe("text-sub")}: inherit;
  ${fe("divider")}: inherit;
  ${fe("slider-track")}: inherit;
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
.nc-strip[data-nc-shade]:not([data-nc-shade="1"]):not([data-nc-shade="2"]):not([data-nc-master]) > .nc-strip-ms { ${fe("divider")}: color-mix(in oklab, ${s("text-sub")} 30%, var(--nc-strip-shade)); }
/* …and the knob rings' and the meter's unlit track, which (div-0) vanishes on the middle light greys. */
.nc-strip[data-nc-shade]:not([data-nc-shade="1"]):not([data-nc-shade="2"]):not([data-nc-master]) { ${fe("meter-track")}: color-mix(in oklab, ${s("text-sub")} 30%, var(--nc-strip-shade)); }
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
.nc-strip:not([data-nc-master]) > .nc-strip-ms { ${fe("divider")}: ${s("strip-divider")}; }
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
${Yc("")}
}
@media (max-width: 1023px) {
${Yc("html[data-nc-landscape] ")}
}
/* Phone-only groups fold on phones: portrait, a landscape phone, and a Studio frame on a landscape phone. */
@media (max-width: 768px) {
${ds("")}
}
@media (orientation: landscape) and (max-height: 500px) and (max-width: 1023px) {
${ds("")}
}
@media (max-width: 1023px) {
${ds("html[data-nc-landscape] ")}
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
`}var ps=null,r0="nc-ui-fallback";function vp(e=globalThis.document){if(!e?.documentElement||(e.documentElement,ps&&ps.ownerDocument===e))return;let t=e.createElement("style");t.dataset.ncKit="",t.textContent=`@layer ${r0} {
${s0()}
}
`,e.head.append(t),ps=t}var l0=new URL("/lucy/assets/confirm-DwyQU4Nn.css",import.meta.url).href,c0=e=>{let t=e.querySelector?.("link[data-nc-ui-confirm]");return!t&&e.head&&(t=e.createElement("link"),t.rel="stylesheet",t.href=l0,t.dataset.ncUiConfirm="",t.ncWait=new Promise(n=>{let a=()=>{t.ncWait=null,n()};t.onload=a,t.onerror=a}),e.head.append(t)),t?.ncWait};typeof document<"u"&&c0(document);function sl(e={}){let t=e.doc??globalThis.document,n=t.createElement("button");n.type="button",n.className="nc-ui-switch",n.setAttribute("role","switch"),e.id&&(n.id=e.id),e.labelledBy?n.setAttribute("aria-labelledby",e.labelledBy):e.label&&n.setAttribute("aria-label",e.label);let a=t.createElement("span");a.className="nc-ui-switch-text",a.setAttribute("aria-hidden","true");let o=t.createElement("span");o.dataset.ncOn="",o.textContent=e.onText??"On";let i=t.createElement("span");i.dataset.ncOff="",i.textContent=e.offText??"Off",a.append(o,i),n.append(a);let r=!1,l=d=>{r=d===!0,n.setAttribute("aria-checked",r?"true":"false")};l(e.checked);let c=()=>{l(!r),e.onChange?.(r)};return n.addEventListener("click",c),{el:n,get checked(){return r},set:l,destroy(){n.removeEventListener("click",c),n.remove()}}}function d0(e){let t=e.doc??globalThis.document,n=t.createElement("span");n.className="nc-nudge",e.id&&(n.dataset.ncId=e.id);let a=(p,f)=>{let m=t.createElement("button");return m.type="button",m.className="nc-nudge-step",m.dataset.dir=p>0?"more":"less",m.setAttribute("aria-label",f),m.textContent=p>0?"▶":"◀",m.addEventListener("click",g=>e.onNudge?.(p,g.shiftKey,!1)),m},o=a(-1,e.less??`${e.label}: less`),i=a(1,e.more??`${e.label}: more`),r=t.createElement("label");r.className="nc-nudge-field";let l=t.createElement("input");if(l.type="text",l.className="nc-nudge-input",l.inputMode="decimal",l.spellcheck=!1,l.autocomplete="off",l.size=e.size??7,l.setAttribute("aria-label",e.label),e.id&&(l.id=e.id),r.append(l),e.unit){let p=t.createElement("i");p.className="nc-nudge-unit",p.setAttribute("aria-hidden","true"),p.textContent=e.unit,r.append(p)}n.append(o,r,i);let c=e.value??"",d=!1;l.value=c;let u=()=>{if(!d)return;d=!1;let p=l.value;l.value=c,e.onCommit?.(p)};return l.addEventListener("input",()=>{d=!0}),l.addEventListener("keydown",p=>{if(p.key==="Enter")p.preventDefault(),u(),l.select?.();else if(p.key==="Escape"){if(!d)return;p.preventDefault(),p.stopPropagation(),d=!1,l.value=c}else(p.key==="ArrowUp"||p.key==="ArrowDown")&&(p.preventDefault(),u(),e.onNudge?.(p.key==="ArrowUp"?1:-1,p.shiftKey,p.repeat))}),l.addEventListener("blur",u),{el:n,input:l,less:o,more:i,set(p){c=p,!d&&l.value!==p&&(l.value=p)},setDisabled(p){l.disabled=p,o.disabled=p,i.disabled=p}}}var wp=new WeakMap,Xc=.25;function u0(e){let t=e.doc??globalThis.document,n=t.createElement("div");n.className="nc-fader",n.tabIndex=0,n.setAttribute("role","slider"),n.setAttribute("aria-orientation","vertical"),n.setAttribute("aria-valuemin","0"),n.setAttribute("aria-valuemax","1");let a=t.createElement("span");a.className="nc-fader-track",a.setAttribute("aria-hidden","true");let o=t.createElement("span");o.className="nc-fader-cap",o.setAttribute("aria-hidden","true"),n.append(a,o);let i=0,r=e.step??.005,l=e.onChange,c=e.onReset,d=h=>Math.min(1,Math.max(0,h)),u=()=>{n.style.setProperty("--fader-pos",String(i)),n.setAttribute("aria-valuenow",String(Math.round(i*1e3)/1e3))},p=h=>{let y=d(h);y!==i&&(i=y,u(),l?.(y))},f=0,m=!1;n.addEventListener("pointerdown",h=>{if(h.button!==0)return;h.preventDefault(),n.focus?.({preventScroll:!0});let y=n.getBoundingClientRect();h.target!==o&&y.height>0&&p(1-(h.clientY-y.top)/y.height),f=h.clientY,m=!0,n.dataset.dragging="true",n.setPointerCapture?.(h.pointerId)}),n.addEventListener("pointermove",h=>{if(!m)return;let y=n.getBoundingClientRect().height||1,v=(f-h.clientY)/y*(h.shiftKey?Xc:1);f=h.clientY,p(i+v)});let g=()=>{m=!1,delete n.dataset.dragging};n.addEventListener("pointerup",g),n.addEventListener("pointercancel",g),n.addEventListener("lostpointercapture",g),n.addEventListener("dblclick",h=>{h.preventDefault(),c?.()}),n.addEventListener("keydown",h=>{let y=h.shiftKey?r*Xc:r,v={ArrowUp:i+y,ArrowRight:i+y,ArrowDown:i-y,ArrowLeft:i-y,PageUp:i+r*10,PageDown:i-r*10,Home:0,End:1};h.key in v&&(h.preventDefault(),p(v[h.key]))});let b={el:n,get value(){return i},get dragging(){return m},set(h){m||(i=d(Number(h)||0),u())},setText(h){h?n.setAttribute("aria-valuetext",h):n.removeAttribute("aria-valuetext")},setLabel(h){n.setAttribute("aria-label",h)},configure(h){typeof h.step=="number"&&h.step>0&&(r=h.step),h.onChange&&(l=h.onChange),h.onReset&&(c=h.onReset)}};return b.setLabel(e.label),b.set(e.value??0),b.setText(e.valueText),wp.set(n,b),b}function p0(e){return wp.get(e)}var kp=new WeakMap,h0=.2,f0=1.5,m0=.5;function g0(e,t){let n=String(e??"").trim(),a=Number.parseFloat(n);return Number.isFinite(a)?n.endsWith("ms")?a/1e3:a:t}function Qc(e,t,n){let a=e.ownerDocument?.defaultView??globalThis;return typeof a.getComputedStyle!="function"?n:g0(a.getComputedStyle(e).getPropertyValue(fe(t)),n)}function b0(e){let t=e.doc??globalThis.document,n=e.channels===2?2:1,a=t.createElement("div");a.className="nc-meter",a.dataset.ncChannels=String(n);let o=t.createElement("button");o.type="button",o.className="nc-meter-clip",o.dataset.lit="false";let i=t.createElement("div");i.className="nc-meter-bars",i.setAttribute("aria-hidden","true");let r=[];for(let b=0;b<n;b++){let h=t.createElement("span");h.className="nc-meter-bar";let y=t.createElement("span");y.className="nc-meter-peak";let v=t.createElement("span");v.className="nc-meter-rms";let w=t.createElement("span");w.className="nc-meter-hold",h.append(y,v,w),i.append(h),r.push({peak:y,rms:v,hold:w,shown:{peak:-1,rms:-1,hold:-1},level:{peak:0,rms:0},holdAt:0,holdAge:0})}a.append(o,i);let l=e.label,c=e.onClear,d=!1,u=-1,p=-1,f=()=>{o.dataset.lit=d?"true":"false",o.setAttribute("aria-pressed",d?"true":"false"),o.setAttribute("aria-label",d?`${l} clipped: clear`:`${l} clip light`),o.title=d?"Clipped. Click to clear":"Clip light"},m=(b,h,y,v)=>{let w=Math.round(v*1e3)/1e3;y[h]!==w&&(y[h]=w,b.style.transform=h==="hold"?`translateY(${Math.round((1-w)*1e3)/10}%)`:`scaleY(${w})`)};o.addEventListener("click",()=>{g.clear(),c?.()});let g={el:a,get clipped(){return d},update(b,h){u<0&&(u=Qc(a,"motion-meter-fall",h0)),p<0&&(p=Qc(a,"motion-meter-hold",f0));let y=Math.max(0,Math.min(.25,Number(h)||0)),v=u>0?Math.exp(-y/u):0;r.forEach((w,A)=>{let L=b[A]??b[0]??{peak:0,rms:0},x=Math.min(1,Math.max(0,Number(L.peak)||0)),k=Math.min(x,Math.max(0,Number(L.rms)||0));L.over&&g.clip(),w.level.peak=x>=w.level.peak?x:x+(w.level.peak-x)*v,w.level.rms=k>=w.level.rms?k:k+(w.level.rms-k)*v,w.holdAge+=y,x>=w.holdAt?(w.holdAt=x,w.holdAge=0):w.holdAge>p&&(w.holdAt=Math.max(x,w.holdAt-m0*y)),m(w.peak,"peak",w.shown,w.level.peak),m(w.rms,"rms",w.shown,w.level.rms),m(w.hold,"hold",w.shown,w.holdAt),w.hold.dataset.off=w.holdAt<=.001?"true":"false"})},clip(){d||(d=!0,f())},clear(){d=!1,f()},reset(){for(let b of r)b.level.peak=0,b.level.rms=0,b.holdAt=0,b.holdAge=0,m(b.peak,"peak",b.shown,0),m(b.rms,"rms",b.shown,0),m(b.hold,"hold",b.shown,0),b.hold.dataset.off="true"},setLabel(b){l=b,f()},configure(b){b.onClear&&(c=b.onClear)}};return f(),g.reset(),kp.set(a,g),g}function y0(e){return e?kp.get(e):void 0}var v0=3,w0=new Set(["freq","q","rate","time","log"]);function rl(e,t,n){return!e||!w0.has(e)||!(n>t)?"linear":t>0?"log":"power"}function zi(e,t,n){return rl(e,t,n)!=="linear"}function Yo(e,t,n,a){let o=Number(a);if(!(n>t)||!Number.isFinite(o))return 0;let i=Math.min(n,Math.max(t,o)),r=rl(e,t,n);if(r==="log")return Math.log(i/t)/Math.log(n/t);let l=(i-t)/(n-t);return r==="power"?Math.cbrt(l):l}function xp(e,t,n,a){let o=Math.min(1,Math.max(0,Number(a)||0)),i=rl(e,t,n);return i==="log"?t*(n/t)**o:t+(n-t)*(i==="power"?o**v0:o)}function $p(e,t,n,a){let o=Math.min(n,Math.max(t,e));if(a>0){o=t+Math.round((o-t)/a)*a;let i=Math.min(12,Math.max(0,Math.ceil(-Math.log10(a))+1));o=Number(o.toFixed(i)),o=Math.min(n,Math.max(t,o))}return o}function ll(e,t,n,a){return Math.round(Yo(e,t,n,a)*1e3)}function Xs(e,t,n,a,o){return $p(xp(e,t,n,Number(a)/1e3),t,n,o)}function k0(e,t,n=!1){let a=Number(e)||0,o=n?1:1e3/100,i=null;return t==="ArrowRight"||t==="ArrowUp"?i=a+o:t==="ArrowLeft"||t==="ArrowDown"?i=a-o:t==="PageUp"?i=a+1e3/10:t==="PageDown"?i=a-1e3/10:t==="Home"?i=0:t==="End"&&(i=1e3),i===null?null:Math.min(1e3,Math.max(0,Math.round(i)))}function Mp(e,t,n,a,o,i=!1,r){let l=ll(e,t,n,a),c=k0(l,o,i);if(c===null)return null;let d=Xs(e,t,n,c,r),u=Math.sign(c-l),p=$p(Number(a),t,n,r);for(;u!==0&&d===p&&c>0&&c<1e3;)c+=u,d=Xs(e,t,n,c,r);return d}function x0(e){return!e||e.options?"linear":typeof e.taper=="string"?e.taper:e.curve==="log"?"freq":e.unit==="ms"||/_ms$/.test(String(e.key??""))||e.key==="predelay"?"time":"linear"}function Zc(e){let t=Number(e);return t>0&&Number.isFinite(t)?Math.log1p(t/.03):0}function $0(e,t,n,a=n/6){let o=e.some(u=>u===null),i=Math.max(0,n-(o?a:0)),r=e.reduce((u,p,f)=>p===null?u:u+Zc(t[f]),0),l=r>0?i/r:0,c=e.map(u=>u===null?0:Math.min(i,Zc(u)*l));if(o){let u=c.reduce((f,m)=>f+m,0),p=e.indexOf(null);c[p]=Math.max(a,n-u)}let d=[0];for(let u of c)d.push(Math.round((d[d.length-1]+u)*100)/100);return o&&(d[d.length-1]=n),d}function M0(e){let t=Math.max(1,e.clientWidth||0),n=Math.max(1,e.clientHeight||0),a=e.ownerDocument.defaultView?.devicePixelRatio||1,o=Math.max(1,Math.floor(t*a)),i=Math.max(1,Math.floor(n*a));(e.width!==o||e.height!==i)&&(e.width=o,e.height=i);let r=e.getContext("2d");return r?.setTransform(a,0,0,a,0,0),{ctx:r,w:t,h:n}}function Jt(e){return Math.max(0,Math.min(1,e))}function cl(e,t){let{ctx:n,w:a,h:o}=M0(e);if(!n)return;n.clearRect(0,0,a,o);let i=o0(e);if(t.paint==="swatch"){let c=xe(e,"accent"),d=xe(e,"rhythm.step-cell-on");e.dataset.ncAccent=c,e.dataset.ncStep=d,n.fillStyle=c,n.fillRect(0,0,a/2,o),n.fillStyle=d,n.fillRect(a/2,0,a/2,o);return}if(t.paint==="filter"&&typeof t.hz=="number"){S0(n,a,o,t,e,i);return}if(t.paint==="filter"){let c=t.mode??"lp",d=xe(e,yp(c)),u=xe(e,"divider"),p=Jt(t.cutoff??.5),f=.08+(1-Jt(t.resonance??.2))*.22;n.strokeStyle=u,n.beginPath(),n.moveTo(0,o*.72),n.lineTo(a,o*.72),n.stroke(),n.beginPath();for(let m=0;m<=a;m++){let g=m/Math.max(1,a),b=0;c==="lp"?b=g<p?1:Math.max(0,1-(g-p)/f):c==="hp"?b=g>p?1:Math.max(0,1-(p-g)/f):b=Math.max(0,1-Math.abs(g-p)/f);let h=o*.78-b*o*.62;m===0?n.moveTo(m,h):n.lineTo(m,h)}n.strokeStyle=d,n.stroke(),n.fillStyle=xe(e,"text-sub"),n.font=i,n.fillText(c.toUpperCase(),0,o),e.dataset.ncAccent=d;return}if(t.paint==="envelope"){n.strokeStyle=xe(e,"accent");let c=Math.max(0,t.attack??0),d=Math.max(0,t.decay??.4),[u,p,f]=$0([c,d],t.max??[1,4],a),m=2,g=o-1;n.beginPath(),n.moveTo(u,g),n.lineTo(p,m);let b=Math.max(1,Math.ceil(f-p));for(let h=1;h<=b;h++){let y=h/b;n.lineTo(p+(f-p)*y,g-(g-m)*Math.exp(-4.6*y)*(1-y*.01))}n.lineTo(f,g),n.lineTo(a,g),n.stroke(),e.dataset.ncAccent=n.strokeStyle;return}if(t.paint==="waveform"){let c=Array.isArray(t.peaks)?t.peaks:[],[d,u]=Array.isArray(t.region)?t.region:[0,1],p=xe(e,"accent"),f=xe(e,"text-sub"),m=o/2;n.fillStyle=xe(e,"accent-soft"),n.fillRect(Jt(d)*a,0,(Jt(u)-Jt(d))*a,o),n.strokeStyle=xe(e,"divider"),n.beginPath(),n.moveTo(0,m),n.lineTo(a,m),n.stroke();let g=Math.floor(c.length/2);for(let b=0;b<g;b++){let h=(b+.5)/g*a,y=Math.max(-1,Math.min(1,c[b*2]??0)),v=Math.max(-1,Math.min(1,c[b*2+1]??0)),w=(b+.5)/g;n.strokeStyle=w>=d&&w<=u?p:f,n.beginPath(),n.moveTo(h,m-v*(m-1)),n.lineTo(h,m-y*(m-1)+.5),n.stroke()}n.strokeStyle=p;for(let b of[d,u,...Array.isArray(t.markers)?t.markers:[]]){let h=Math.round(Jt(b)*(a-1))+.5;n.beginPath(),n.moveTo(h,0),n.lineTo(h,o),n.stroke()}typeof t.position=="number"&&t.position>=0&&(n.fillStyle=xe(e,"text"),n.fillRect(Math.round(Jt(t.position)*(a-1)),0,1,o)),g||(n.fillStyle=f,n.font=i,n.fillText(t.empty??"Empty",0,m+4)),e.dataset.ncAccent=p;return}if(t.paint==="meter"){let c=Jt(t.level??0);n.fillStyle=xe(e,"divider"),n.fillRect(0,o*.4,a,o*.2),n.fillStyle=xe(e,"accent"),n.fillRect(0,o*.4,a*c,o*.2),e.dataset.ncAccent=n.fillStyle;return}let r=Math.max(1,t.steps??16),l=((t.step??0)%r+r)%r;n.fillStyle=xe(e,"rhythm.step-cell-off"),n.fillRect(0,o*.45,a,o*.1),n.fillStyle=xe(e,"rhythm.playhead"),n.fillRect(l/r*a,o*.3,Math.max(1,a/r),o*.4),e.dataset.ncAccent=xe(e,"accent")}var Da=20,Qs=2e4,hs=24,Jc=-60;function A0(e,t,n,a,o=48e3){let i=2*Math.PI*Math.min(t,o*.49)/o,r=Math.cos(i),l=Math.sin(i)/(2*n),c,d,u;e==="hp"?[c,d,u]=[(1+r)/2,-(1+r),(1+r)/2]:e==="bp"?[c,d,u]=[l,0,-l]:[c,d,u]=[(1-r)/2,1-r,(1-r)/2];let p=1+l,f=-2*r,m=1-l,g=2*Math.PI*a/o,b=(w,A,L)=>w+A*Math.cos(g)+L*Math.cos(2*g),h=(w,A)=>-(w*Math.sin(g)+A*Math.sin(2*g)),y=Math.hypot(b(c,d,u),h(d,u)),v=Math.hypot(b(p,f,m),h(f,m));return v>0?y/v:0}function bo(e,t){return Math.log(Math.max(Da,Math.min(Qs,e))/Da)/Math.log(Qs/Da)*t}function ed(e,t,n){let a=Math.max(Jc,Math.min(hs,e));return t+(hs-a)/(hs-Jc)*(n-t)}function S0(e,t,n,a,o,i){let r=a.mode??"lp",l=xe(o,a.accent?"accent":yp(r)),c=xe(o,"divider"),d=xe(o,"text-sub"),u=Number.parseFloat(String(i).match(/(\d+(?:\.\d+)?)px/)?.[1]??"10"),p=1,f=Math.max(p+4,n-u-3),m=a.q??Math.SQRT1_2,g=Array.isArray(a.swing)&&!a.open?a.swing:null,b=(w,A)=>a.open?1:a.gain?a.gain(w,A):A0(r,A,m,w,a.sampleRate),h=(w,A)=>ed(20*Math.log10(Math.max(1e-5,b(w,A))),p,f),y=Math.round(ed(0,p,f))+.5;e.strokeStyle=c,e.lineWidth=1,e.beginPath(),e.moveTo(0,y),e.lineTo(t,y),e.stroke();let v=w=>{e.beginPath();for(let A=0;A<=t;A++){let L=h(Da*(Qs/Da)**(A/Math.max(1,t)),w);A===0?e.moveTo(A,L):e.lineTo(A,L)}e.stroke()};if(e.strokeStyle=l,g&&e.setLineDash?.([3,3]),v(a.hz),e.setLineDash?.([]),g){let w=a.live?.()??a.hz;e.lineWidth=1.5,v(w),e.lineWidth=1;let A=bo(Math.min(g[0],g[1]),t),L=bo(Math.max(g[0],g[1]),t);e.fillStyle=d,e.fillRect(A,f+1,Math.max(1,L-A),1.5);let x=bo(w,t),k=h(w,w);e.fillStyle=xe(o,"accent-faint"),e.beginPath(),e.arc(x,k,6,0,2*Math.PI),e.fill(),e.fillStyle=l,e.beginPath(),e.arc(x,k,3,0,2*Math.PI),e.fill(),o.dataset.ncFilterNow=String(Math.round(w))}else delete o.dataset.ncFilterNow;if(!a.open&&!g){let w=Math.round(bo(a.hz,t))+.5;e.strokeStyle=d,e.setLineDash?.([2,3]),e.beginPath(),e.moveTo(w,p),e.lineTo(w,f),e.stroke(),e.setLineDash?.([])}e.fillStyle=d,e.font=i,e.textAlign="left",e.fillText("20 Hz",0,n-1),e.textAlign="right",e.fillText("20 kHz",t,n-1),e.textAlign="left",o.dataset.ncAccent=l,o.dataset.ncFilterHz=String(Math.round(a.hz))}function en(e,t){let n=e.ownerDocument,a=n.createElement("span");a.style.position="absolute",a.style.color=`var(--nc-ui-${t})`,e.append(a);let o=n.defaultView.getComputedStyle(a).color;return a.remove(),o}function E0(e){let t=e.ownerDocument,n=t.createElement("span");n.style.fontFamily="var(--nc-ui-font-ui)",n.style.fontSize="var(--nc-ui-label-size)",n.style.fontWeight="var(--nc-ui-label-weight)",e.append(n);let a=t.defaultView.getComputedStyle(n).font;return n.remove(),a}var Nn=20,eo=2e4,dl=Math.log(eo/Nn),Zs=32,T0=250,L0=-100,C0=1200,N0=4.5,td=-6,xn=-96,F0=48,nd=[100,1e3,1e4],z0=[6,12];function na(e,t){return Math.log(Math.max(Nn,Math.min(eo,e))/Nn)/dl*t}function Co(e,t){return Nn*Math.exp(Math.max(0,Math.min(t,e))/Math.max(1,t)*dl)}function rn(e,t,n,a){let o=t/2-a;return t/2-Math.max(-n,Math.min(n,e))/n*o}function Ap(e){return e>=1e3?`${(e/1e3).toFixed(e>=1e4?0:1)} kHz`:`${Math.round(e)} Hz`}var Sp=e=>`${e>0?"+":e<0?"−":""}${Math.abs(Math.round(e*10)/10)} dB`;function D0(e,t,n,a){let o=n?3:1,i=c=>({db:Math.max(-a,Math.min(a,e.db+c*o))}),r=c=>({hz:Math.max(e.minHz??Nn,Math.min(e.maxHz??eo,e.hz*2**(c*o/6)))}),l=c=>({q:Math.max(e.minQ??.1,Math.min(e.maxQ??20,e.q*1.25**(c*o)))});switch(t){case"ArrowUp":return i(1);case"ArrowDown":return i(-1);case"ArrowRight":return e.moveHz?r(1):i(1);case"ArrowLeft":return e.moveHz?r(-1):i(-1);case"PageUp":return e.moveQ?l(1):null;case"PageDown":return e.moveQ?l(-1):null;case"Delete":case"Backspace":case"Home":return"reset";default:return null}}function ul(e){return e.kind==="lowshelf"||e.kind==="highshelf"?.5:1}var R0=60;function B0(e,t,n,a){let o=a?.25:1,i=t*2**(-n*o/R0);return{q:Math.max(e.minQ??.1,Math.min(e.maxQ??20,i))}}function P0(e,t,n,a,o,i,r,l,c){let d=c?.25:1,u={},p=Math.max(1,i/2-l);if(u.db=Math.max(-r,Math.min(r,t.db-a*d/p*r/ul(e))),e.moveHz){let f=t.hz*Math.exp(n*d/Math.max(1,o)*dl);u.hz=Math.max(e.minHz??Nn,Math.min(e.maxHz??eo,f))}return u}function q0(e,t,n,a,o){let i=Math.max(0,n.left)+1,r=Math.min(n.right,o)-1,l=Math.min(t.width*3+a*2,r-i),c=Math.max(i,Math.min(e.left,r-l));return{left:Math.round(c-t.left),top:Math.round(e.top-t.top),width:Math.round(l)}}var Ee=new WeakMap;function O0(e,t){let n=document.createElement("div");n.className="nc-eq",n.dataset.ncId=e.id,n.dataset.ncEq="",n.setAttribute("role","group");let a=document.createElement("div");a.className="nc-eq-plot";let o=document.createElement("canvas");o.className="nc-eq-spectrum",o.setAttribute("aria-hidden","true");let i=document.createElement("canvas");i.className="nc-eq-curve",i.setAttribute("aria-hidden","true");let r=document.createElement("span");r.className="nc-eq-tip",r.setAttribute("aria-hidden","true"),r.hidden=!0,a.append(o,i);for(let c of e.bands)a.append(I0(n,c,t));a.append(r),a.addEventListener("click",c=>{if(!Np(n)||c.button>0)return;let d=Cp(n)?.querySelector("[data-nc-max-toggle]");d instanceof HTMLElement&&d.click()}),n.append(a);let l=document.createElement("i");return l.className="nc-token-probe",l.dataset.ncProbe="",n.append(l),Ee.set(n,{control:e,cache:null,spec:null,active:null}),Ep(n,e),n}function pl(e,t){return[...e.querySelectorAll(".nc-eq-node")].find(n=>n.dataset.band===t)??null}function I0(e,t,n){let a=document.createElement("div");a.className="nc-eq-node",a.tabIndex=0,a.dataset.band=t.id,a.setAttribute("role","slider"),a.setAttribute("aria-orientation","vertical");let o=()=>{let d=n(e);return d?.type==="eqGraph"?d:null},i=()=>o()?.bands.find(d=>d.id===t.id)??null,r=null;a.addEventListener("pointerdown",d=>{if(d.button!==0)return;let u=i();if(!u)return;d.preventDefault(),a.focus({preventScroll:!0}),a.setPointerCapture?.(d.pointerId);let p=d.ctrlKey&&u.moveQ===!0;r={id:d.pointerId,x:d.clientX,y:d.clientY,start:{hz:u.hz,db:u.db,q:u.q},q:p},a.dataset.drag=p?"q":"true",tn(e,t.id),fs(e,t.id)}),a.addEventListener("pointermove",d=>{if(!r||d.pointerId!==r.id)return;let u=o(),p=i(),f=Ee.get(e);if(!u||!p)return;if(r.q)return u.onBand(p.id,B0(p,r.start.q,d.clientY-r.y,d.shiftKey));if(!f?.box)return;let{w:m,h:g,pad:b}=f.box;u.onBand(p.id,P0(p,r.start,d.clientX-r.x,d.clientY-r.y,m,g,u.range??18,b,d.shiftKey))});let l=d=>{!r||d.pointerId!==r.id||(r=null,delete a.dataset.drag,e.ownerDocument.activeElement!==a&&!a.matches(":hover")&&tn(e,null))};a.addEventListener("pointerup",l),a.addEventListener("pointercancel",l),a.addEventListener("contextmenu",d=>d.preventDefault()),a.addEventListener("dblclick",d=>{d.preventDefault(),o()?.onReset?.(t.id)}),a.addEventListener("keydown",d=>{let u=o(),p=i();if(!u||!p)return;let f=D0(p,d.key,d.shiftKey,u.range??18);f&&(d.preventDefault(),f==="reset"?u.onReset?.(p.id):u.onBand(p.id,f),tn(e,p.id))});let c=null;return a.addEventListener("wheel",d=>{let u=o(),p=i();if(!u||!p?.moveQ)return;d.preventDefault();let f=d.timeStamp;(!c||f-c.t>400)&&(c={q:p.q,t:f});let m=d.deltaMode===1?d.deltaY*16:d.deltaMode===2?d.deltaY*400:d.deltaY;c.q=Math.max(p.minQ??.1,Math.min(p.maxQ??20,c.q*2**(-m/240))),c.t=f,u.onBand(p.id,{q:c.q}),tn(e,p.id)},{passive:!1}),a.addEventListener("pointerenter",()=>tn(e,t.id)),a.addEventListener("focus",()=>{tn(e,t.id),fs(e,t.id)}),a.addEventListener("pointerleave",()=>{!r&&e.ownerDocument.activeElement!==a&&tn(e,null)}),a.addEventListener("blur",()=>{r||tn(e,null),Ee.get(e)?.linkedBand===t.id&&fs(e,null)}),a}function fs(e,t){let n=Ee.get(e);if(!n)return;for(let r of n.linked??[])delete r.dataset.ncEqLinked,r.style.removeProperty("--nc-eq-tone");n.linked=[],n.linkedBand=t;let a=t?n.control.bands.find(r=>r.id===t):null;if(!a?.targets?.length)return;let o=e.ownerDocument,i=pl(e,t)?.dataset.tone;for(let r of a.targets){let l=o.getElementById(r),c=l?.closest("[data-nc-slider], .nc-ctl")??l?.parentElement;!(c instanceof HTMLElement)||n.linked.includes(c)||(c.dataset.ncEqLinked="",i&&c.style.setProperty("--nc-eq-tone",`var(--nc-ui-eq-band-${i})`),n.linked.push(c))}}function tn(e,t){let n=Ee.get(e);if(!n)return;let a=n.active!==t;n.active=t,a?ua(e):hl(e)}function hl(e){let t=Ee.get(e),n=e.querySelector(".nc-eq-tip");if(!t||!(n instanceof HTMLElement))return;let a=t.active?t.control.bands.find(b=>b.id===t.active):null;for(let b of e.querySelectorAll(".nc-eq-node"))b instanceof HTMLElement&&(a&&b.dataset.band===a.id?b.dataset.active="true":delete b.dataset.active);if(!a||!t.box){n.hidden=!0;return}let o=[Ap(a.hz),Sp(a.db)];a.kind==="peak"?o.push(`Q ${a.q.toFixed(1)}`):o.push(a.kind==="lowshelf"?"shelf below":"shelf above");let i=n.ownerDocument.createElement("span");i.className="nc-eq-tip-name",i.textContent=a.label,n.replaceChildren(i,...o.map(b=>{let h=n.ownerDocument.createElement("span");return h.textContent=b,h})),n.dataset.tone=String(fl(t.control,a)),n.hidden=!1;let{w:r,h:l,pad:c}=t.box,d=na(a.hz,r),u=rn(a.db*ul(a),l,t.control.range??18,c),p=n.offsetWidth,f=n.offsetHeight,m=Math.max(0,Math.min(r-p,d-p/2)),g=u-f-c*1.5>=0?u-f-c*1.5:Math.min(l-f,u+c*1.5);n.style.left=`${Math.round(m)}px`,n.style.top=`${Math.round(g)}px`}var ad={low:1,mid:2,high:3,lowmid:4,highmid:5};function fl(e,t){return t&&ad[t.id]?ad[t.id]:Math.max(0,e.bands.indexOf(t))%5+1}function Ep(e,t){let n=Ee.get(e);if(!n)return;n.control=t,e.setAttribute("aria-label",t.label??"EQ curve"),t.help?e.setAttribute("data-nc-help",t.help):e.removeAttribute("data-nc-help"),e.dataset.on=t.on===!1?"false":"true",ml(e);let a=t.range??18;t.bands.forEach(o=>{let i=pl(e,o.id);i instanceof HTMLElement&&(i.dataset.tone=String(fl(t,o)),i.dataset.kind=o.kind,i.setAttribute("aria-label",`${o.label} band`),i.setAttribute("aria-valuemin",String(-a)),i.setAttribute("aria-valuemax",String(a)),i.setAttribute("aria-valuenow",String(o.db)),i.setAttribute("aria-valuetext",o.valueText??`${Sp(o.db)}, ${Ap(o.hz)}`),i.setAttribute("aria-keyshortcuts",o.moveQ?"ArrowUp ArrowDown ArrowLeft ArrowRight PageUp PageDown Delete":"ArrowUp ArrowDown Delete"),o.help?i.setAttribute("data-nc-help",o.help):i.removeAttribute("data-nc-help"))}),ua(e),G0(e)}function Tp(e){let t=Math.max(1,e.clientWidth||0),n=Math.max(1,e.clientHeight||0),a=e.ownerDocument.defaultView?.devicePixelRatio||1,o=Math.max(1,Math.round(t*a)),i=Math.max(1,Math.round(n*a));(e.width!==o||e.height!==i)&&(e.width=o,e.height=i);let r=e.getContext("2d");return r?.setTransform(a,0,0,a,0,0),{ctx:r,w:t,h:n}}function Lp(e){return{curve:en(e,"eq-curve"),fill:en(e,"eq-fill"),quiet:en(e,"text-sub"),grid:en(e,"eq-grid"),zero:en(e,"divider"),label:en(e,"text-sub"),spectrum:en(e,"eq-spectrum"),bands:[1,2,3,4,5].map(t=>en(e,`eq-band-${t}`))}}function _0(e,t){return`${t}|${e.sampleRate??""}|${e.bands.map(n=>`${n.id}:${n.hz}:${n.db}:${n.q}`).join(",")}`}function ua(e){Ee.has(e)&&ml(e);let t=Ee.get(e),n=e.querySelector(".nc-eq-curve");if(!t||!(n instanceof HTMLCanvasElement)||!e.isConnected)return;let a=t.control,{ctx:o,w:i,h:r}=Tp(n);if(!o)return;let l=Math.max(8,Math.round(r*.06)),c=a.range??18;t.box={w:i,h:r,pad:l},t.colours=Lp(e);let d=t.colours,u=_0(a,i);if(!t.cache||t.cache.key!==u){let A=Math.max(64,Math.ceil(i)+1),L=new Float64Array(A);for(let k=0;k<A;k++)L[k]=Co(k/(A-1)*i,i);let x=null;try{x=typeof a.response=="function"?a.response(L):null}catch{x=null}t.cache={key:u,freqs:L,total:x?.total??new Float64Array(A),bands:x?.bands??[]}}o.clearRect(0,0,i,r);let p=E0(e),f=a.on!==!1;H0(o,i,r,c,l,d,p);let{freqs:m,total:g,bands:b}=t.cache,h=Array.from(m,A=>na(A,i)),y=rn(0,r,c,l);b.forEach((A,L)=>{if(!A||!A.some(M=>Math.abs(M)>.05))return;let x=f?d.bands[fl(a,a.bands[L])-1]:d.quiet,k=Array.from(A,M=>rn(M,r,c,l));o.save(),t.active&&a.bands[L]?.id===t.active&&(o.globalAlpha=.14,o.fillStyle=x,od(o,h,k,y)),o.globalAlpha=f?.75:.4,o.strokeStyle=x,o.lineWidth=.75,ms(o,h,k),o.restore()});let v=Array.from(g,A=>rn(A,r,c,l)),w=f?d.curve:d.quiet;o.save(),o.fillStyle=f?d.fill:d.quiet,o.globalAlpha=f?.2:.08,od(o,h,v,y),o.restore(),o.save(),o.strokeStyle=f?d.fill:w,o.lineJoin="round",o.lineCap="round",f&&(o.globalAlpha=.16,o.lineWidth=4,ms(o,h,v)),o.globalAlpha=1,o.strokeStyle=w,o.lineWidth=1.25,ms(o,h,v),o.restore(),W0(e),hl(e)}function H0(e,t,n,a,o,i,r){e.save(),e.lineWidth=1;for(let c=10;c<=1e4;c*=10)for(let d=1;d<=9;d++){let u=c*d;if(u<Nn||u>eo)continue;let p=Math.round(na(u,t))+.5;e.globalAlpha=nd.includes(u)?.9:.35,e.strokeStyle=i.grid,e.beginPath(),e.moveTo(p,0),e.lineTo(p,n),e.stroke()}for(let c of z0)if(!(c>a))for(let d of[1,-1]){let u=Math.round(rn(c*d,n,a,o))+.5;e.globalAlpha=c===12?.75:.4,e.strokeStyle=i.grid,e.beginPath(),e.moveTo(0,u),e.lineTo(t,u),e.stroke()}e.globalAlpha=1,e.strokeStyle=i.zero;let l=Math.round(rn(0,n,a,o))+.5;e.beginPath(),e.moveTo(0,l),e.lineTo(t,l),e.stroke(),e.font=r,e.fillStyle=i.label,e.globalAlpha=.9,e.textBaseline="bottom",e.textAlign="left";for(let c of nd){let d=c>=1e3?`${c/1e3}k`:String(c),u=e.measureText(d).width,p=na(c,t)+3;e.fillText(d,p+u+2>t?na(c,t)-u-3:p,n-2)}e.textBaseline="bottom",e.textAlign="right";for(let c of[12,0,-12]){if(Math.abs(c)>a)continue;let d=rn(c,n,a,o);e.fillText(c>0?`+${c}`:c<0?`−${-c}`:"0",t-3,Math.round(d)-1)}e.restore()}function Xo(e,t,n){e.moveTo(t[0],n[0]);for(let a=1;a<t.length-1;a++){let o=(t[a]+t[a+1])/2,i=(n[a]+n[a+1])/2;e.quadraticCurveTo(t[a],n[a],o,i)}e.lineTo(t[t.length-1],n[n.length-1])}function ms(e,t,n){e.beginPath(),Xo(e,t,n),e.stroke()}function od(e,t,n,a){e.beginPath(),Xo(e,t,n),e.lineTo(t[t.length-1],a),e.lineTo(t[0],a),e.closePath(),e.fill()}function Cp(e){return e.closest("[data-nc-maxable]")}function j0(e){let t=e.ownerDocument?.defaultView;try{return!!t?.matchMedia?.("(hover: hover) and (pointer: fine)").matches}catch{return!1}}function Np(e){let t=Cp(e);return!!t&&!t.hasAttribute("data-nc-max")&&!j0(e)}function ml(e){let t=Np(e);t?e.dataset.locked="":delete e.dataset.locked;for(let n of e.querySelectorAll(".nc-eq-node"))n instanceof HTMLElement&&(n.setAttribute("tabindex",t?"-1":"0"),t?n.setAttribute("aria-hidden","true"):n.removeAttribute("aria-hidden"));if(t){let n=Ee.get(e);n?.active&&(n.active=null,hl(e))}return t}function W0(e){ml(e);let t=Ee.get(e);if(!t?.box)return;let{w:n,h:a,pad:o}=t.box,i=t.control.range??18;for(let r of t.control.bands){let l=pl(e,r.id);l instanceof HTMLElement&&(l.style.left=`${na(r.hz,n).toFixed(1)}px`,l.style.top=`${rn(r.db*ul(r),a,i,o).toFixed(1)}px`)}}function U0(e,t,n,a){let o=a/2/n,i=new Float32Array(e),r=new Float32Array(e),l=new Float32Array(e);for(let c=0;c<e;c++){let d=(c-.5)/(e-1)*t,u=(c+.5)/(e-1)*t,p=Co(d,t),f=Co(u,t),m=Co(c/(e-1)*t,t);i[c]=Math.min(n-1,p/o),r[c]=Math.min(n-1,f/o),l[c]=N0*Math.log2(m/1e3)}return{lo:i,hi:r,tilt:l}}function V0(e,t,n){let a=Math.floor(t),o=Math.ceil(n);if(o-a<=1){let r=t-a,l=e[a]??-1/0,c=e[Math.min(e.length-1,a+1)]??l;return l+(c-l)*r}let i=-1/0;for(let r=a;r<=o&&r<e.length;r++)e[r]>i&&(i=e[r]);return i}function G0(e){let t=Ee.get(e);if(t){if(!t.control.spectrum){zp(e);return}if(!t.spec){t.spec={analyser:null,buf:null,disp:null,map:null,raf:0,timer:0,last:0,loud:0,visible:!1,io:null};let n=e.ownerDocument.defaultView?.IntersectionObserver;n?(t.spec.io=new n(a=>{let o=Ee.get(e)?.spec;o&&(o.visible=a.some(i=>i.isIntersecting),Js(e))}),t.spec.io.observe(e)):t.spec.visible=!0}Js(e)}}function Js(e){let t=Ee.get(e),n=t?.spec;if(!n)return;let a=e.ownerDocument;if(!(e.isConnected&&n.visible&&a.visibilityState!=="hidden"&&t.control.spectrum)){Fp(e);return}if(!n.analyser){if(n.source=t.control.spectrum,n.analyser=n.source.open?.()??null,!n.analyser)return;n.buf=new Float32Array(n.analyser.frequencyBinCount),n.loud=er(e),n.onVis||(n.onVis=()=>Js(e),a.addEventListener("visibilitychange",n.onVis))}!n.raf&&!n.timer&&tr(e,!1)}function er(e){return e.ownerDocument.defaultView?.performance?.now()??Date.now()}function tr(e,t){let n=Ee.get(e)?.spec,a=e.ownerDocument.defaultView;!n||!a||(t?n.timer=a.setTimeout(()=>(n.timer=0,gs(e,er(e))),T0):typeof a.requestAnimationFrame=="function"?n.raf=a.requestAnimationFrame(o=>(n.raf=0,gs(e,o))):n.timer=a.setTimeout(()=>(n.timer=0,gs(e,er(e))),Zs))}function Fp(e){let t=Ee.get(e)?.spec;if(!t)return;let n=e.ownerDocument.defaultView;t.raf&&n?.cancelAnimationFrame?.(t.raf),t.timer&&n?.clearTimeout(t.timer),t.raf=0,t.timer=0,t.analyser&&(t.source?.close?.(),t.analyser=null,t.source=null),t.disp&&t.disp.fill(-1/0);let a=e.querySelector(".nc-eq-spectrum");a instanceof HTMLCanvasElement&&a.getContext("2d")?.clearRect(0,0,a.width,a.height)}function zp(e){let t=Ee.get(e)?.spec;if(!t)return;Fp(e),t.io?.disconnect(),t.onVis&&e.ownerDocument.removeEventListener("visibilitychange",t.onVis);let n=Ee.get(e);n&&(n.spec=null)}function gs(e,t){let n=Ee.get(e),a=n?.spec;if(!n||!a)return;if(!e.isConnected){zp(e);return}if(!a.analyser)return;if(t-a.last<Zs-4&&!a.idle){tr(e,!1);return}let o=a.last?Math.min(.25,(t-a.last)/1e3):Zs/1e3;a.last=t;let i=e.querySelector(".nc-eq-spectrum");if(!(i instanceof HTMLCanvasElement))return;let{ctx:r,w:l,h:c}=Tp(i);if(!r)return;let d=Math.max(16,Math.round(l/2)),u=a.analyser.context?.sampleRate??n.control.sampleRate??48e3;(!a.map||a.map.cols!==d||a.map.w!==l||a.map.sr!==u)&&(a.map={cols:d,w:l,sr:u,...U0(d,l,a.buf.length,u)},a.disp=new Float32Array(d).fill(-1/0)),a.analyser.getFloatFrequencyData(a.buf);let p=-1/0,f=F0*o,{lo:m,hi:g,tilt:b}=a.map;for(let y=0;y<d;y++){let v=V0(a.buf,m[y],g[y]);v>p&&(p=v);let w=v+b[y],A=a.disp[y]-f;a.disp[y]=w>A?w:A}p>L0&&(a.loud=t);let h=t-a.loud>C0;r.clearRect(0,0,l,c),(!h||a.disp.some(y=>y>xn))&&K0(r,l,c,a.disp,n.colours??Lp(e)),a.idle=h&&!a.disp.some(y=>y>xn),tr(e,a.idle)}function K0(e,t,n,a,o){let i=a.length,r=new Array(i),l=new Array(i),c=d=>{let u=a[Math.max(0,Math.min(i-1,d))];return Number.isFinite(u)?u:xn};for(let d=0;d<i;d++){let u=c(d)*.36+(c(d-1)+c(d+1))*.22+(c(d-2)+c(d+2))*.1,p=(Math.max(xn,Math.min(td,Number.isFinite(u)?u:xn))-xn)/(td-xn);r[d]=d/(i-1)*t,l[d]=n-p*n}e.save(),e.fillStyle=o.spectrum,e.globalAlpha=.13,e.beginPath(),Xo(e,r,l),e.lineTo(t,n),e.lineTo(0,n),e.closePath(),e.fill(),e.globalAlpha=.32,e.strokeStyle=o.spectrum,e.lineWidth=1,e.beginPath(),Xo(e,r,l),e.stroke(),e.restore()}var ut=new WeakMap,Y0=450,X0=6,Q0=33,bs=24,Z0="http://www.w3.org/2000/svg";function J0(e,t){let n=1-e/Math.max(1,t);return Math.round(Math.max(0,Math.min(1,n))*100)/100}function ey(e,t){for(let n=0;n<t.length;n++)if(e<t[n])return n;return t.length-1}function ty(e,t,n,a,o){let i=e.slice();if(t===a)return i[a]=o,i;let r=t<a?1:-1;for(let l=t;l!==a+r;l+=r){let c=(l-t)/(a-t);i[l]=Math.round((n+(o-n)*c)*100)/100}return i}function ny(e,t){let n=e.steps[t],a=(e.shapes??[]).find(i=>i.value===n.shape),o=e.played!==void 0&&t>=e.played?", not playing":"";return`Step ${t+1} of ${e.steps.length}: ${Math.round(n.level*100)}%${a?`, ${a.label}`:""}${o}`}function $n(e,t){let n=document.createElementNS(Z0,e);for(let[a,o]of Object.entries(t))n.setAttribute(a,String(o));return n}function Dp(e){let t=$n("svg",{class:"nc-lsteps-ico",viewBox:"0 0 20 10","aria-hidden":"true",focusable:"false"});return t.append($n("path",{d:e})),t}function ay(e,t){let n=document.createElement("div");n.className="nc-lsteps",n.dataset.ncId=e.id,n.dataset.ncLsteps="",n.setAttribute("role","group");let a=document.createElement("div");a.className="nc-lsteps-plot",a.tabIndex=0,a.setAttribute("role","slider"),a.setAttribute("aria-orientation","vertical"),a.setAttribute("aria-valuemin","0"),a.setAttribute("aria-valuemax","100"),a.setAttribute("aria-keyshortcuts","ArrowLeft ArrowRight ArrowUp ArrowDown PageUp PageDown Enter");let o=document.createElement("div");o.className="nc-lsteps-axis",o.setAttribute("aria-hidden","true");let i=document.createElement("div");i.className="nc-lsteps-shapes",i.setAttribute("role","tablist");let r=document.createElement("div");r.className="nc-lsteps-pick",r.setAttribute("role","menu"),r.hidden=!0,n.append(a,o,i,r);let l=document.createElement("i");l.className="nc-token-probe",l.dataset.ncProbe="",n.append(l);let c={control:e,lookup:t,focus:0,drag:null,timer:0,loop:0,last:-2,lastLocked:null,count:-1,shapeKey:"",outside:null};return ut.set(n,c),iy(n,a),sy(n,r),Rp(n,e),n}function gt(e){let t=ut.get(e),n=t?.lookup?.(e);return n?.type==="levelSteps"?n:t?.control}function oy(e){return[...e.querySelectorAll(".nc-lsteps-step")].map(t=>t.getBoundingClientRect().right)}function ys(e,t){let n=(e.querySelector(".nc-lsteps-step")??e).getBoundingClientRect(),a=oy(e);return{i:ey(t.clientX,a),level:J0(t.clientY-n.top,n.height)}}function iy(e,t){let n=ut.get(e),a=()=>{n.timer&&(clearTimeout(n.timer),n.timer=0)};t.addEventListener("pointerdown",i=>{let r=gt(e);if(!r||i.button>0||!r.steps.length)return;i.preventDefault(),Qo(e),t.setPointerCapture?.(i.pointerId);let l=ys(t,i),c=r.steps.map(d=>d.level);n.drag={id:i.pointerId,x:i.clientX,y:i.clientY,start:c,levels:c,i:l.i,level:l.level,moved:!1,long:!1},n.focus=l.i,id(e,l.i,l.level,l.i,l.level,!1),a(),n.timer=setTimeout(()=>{n.timer=0;let d=n.drag;!d||d.moved||(d.long=!0,gt(e)?.onLevels(d.start.slice(),!0),vs(e,d.i))},Y0)}),t.addEventListener("pointermove",i=>{let r=n.drag;if(!r||r.id!==i.pointerId||r.long||!r.moved&&Math.hypot(i.clientX-r.x,i.clientY-r.y)<X0)return;r.moved=!0,a();let l=ys(t,i);id(e,r.i,r.level,l.i,l.level,!1),r.i=l.i,r.level=l.level});let o=i=>{let r=n.drag;!r||r.id!==i.pointerId||(a(),n.drag=null,t.releasePointerCapture?.(i.pointerId),r.long||gt(e)?.onLevels(r.levels.slice(),!0),nr(e,-1))};t.addEventListener("pointerup",o),t.addEventListener("pointercancel",i=>{let r=n.drag;!r||r.id!==i.pointerId||(a(),n.drag=null,r.long||gt(e)?.onLevels(r.start.slice(),!0),nr(e,-1))}),t.addEventListener("contextmenu",i=>{gt(e)?.onShape&&(i.preventDefault(),vs(e,ys(t,i).i))}),t.addEventListener("keydown",i=>{let r=gt(e);if(!r||!r.steps.length)return;let l=r.steps.length,c=Math.min(n.focus,l-1),d=r.steps[c].level,u=p=>{let f=r.steps.map(m=>m.level);f[c]=Math.round(Math.max(0,Math.min(1,p))*100)/100,r.onLevels(f,!0)};switch(i.key){case"ArrowLeft":n.focus=(c-1+l)%l;break;case"ArrowRight":n.focus=(c+1)%l;break;case"ArrowUp":u(d+(i.shiftKey?.01:.05));break;case"ArrowDown":u(d-(i.shiftKey?.01:.05));break;case"PageUp":u(d+.25);break;case"PageDown":u(d-.25);break;case"Home":u(1);break;case"End":u(0);break;case"Enter":case" ":if(!r.onShape)return;vs(e,c);break;default:return}i.preventDefault(),ar(e)}),t.addEventListener("focus",()=>ar(e)),t.addEventListener("blur",()=>{for(let i of t.querySelectorAll("[data-focus]"))i.removeAttribute("data-focus")})}function id(e,t,n,a,o,i){let r=ut.get(e).drag;r&&(r.levels=ty(r.levels,t,n,a,o),nr(e,a,r.levels[a]),gt(e)?.onLevels(r.levels.slice(),i))}function nr(e,t,n){for(let a of e.querySelectorAll(".nc-lsteps-step"))Number(a.dataset.i)===t?(a.dataset.dragging="true",a.dataset.level=`${Math.round(n*100)}%`):a.removeAttribute("data-dragging")}function ar(e){let t=ut.get(e),n=e.querySelector(".nc-lsteps-plot"),a=gt(e);if(!n||!a)return;for(let i of n.querySelectorAll(".nc-lsteps-step"))Number(i.dataset.i)===t.focus?i.dataset.focus="true":i.removeAttribute("data-focus");let o=Math.min(t.focus,a.steps.length-1);n.setAttribute("aria-valuenow",String(Math.round((a.steps[o]?.level??0)*100))),n.setAttribute("aria-valuetext",ny(a,o))}function sy(e,t){t.addEventListener("keydown",n=>{if(n.key==="Escape"){n.preventDefault(),Qo(e,!0);return}let a=[...t.querySelectorAll("button")],o=a.indexOf(n.target);(n.key==="ArrowRight"||n.key==="ArrowDown")&&(n.preventDefault(),a[(o+1)%a.length]?.focus()),(n.key==="ArrowLeft"||n.key==="ArrowUp")&&(n.preventDefault(),a[(o-1+a.length)%a.length]?.focus())}),ut.get(e).outside=n=>{!t.hidden&&!t.contains(n.target)&&Qo(e)}}function vs(e,t){let n=gt(e),a=e.querySelector(".nc-lsteps-pick"),o=e.querySelector(".nc-lsteps-plot");if(!n?.onShape||!a||!o)return;let i=ut.get(e);i.focus=t,a.textContent="";let r=document.createElement("span");r.className="nc-lsteps-pick-head",r.textContent=`Step ${t+1}`,a.append(r);for(let m of n.shapes??[]){let g=document.createElement("button");g.type="button",g.setAttribute("role","menuitemradio"),g.setAttribute("aria-checked",n.steps[t]?.shape===m.value?"true":"false"),m.icon&&g.append(Dp(m.icon)),g.append(document.createTextNode(m.label)),g.addEventListener("click",()=>{gt(e)?.onShape?.(t,m.value),Qo(e,!0)}),a.append(g)}a.setAttribute("aria-label",`Shape of step ${t+1}`),a.hidden=!1,e.ownerDocument.addEventListener("pointerdown",i.outside,!0);let l=o.querySelector(`.nc-lsteps-step[data-i="${t}"]`),c=e.getBoundingClientRect(),d=l?.getBoundingClientRect(),u=a.getBoundingClientRect().width,p=d?d.left+d.width/2-c.left:0,f=Math.max(0,Math.min(c.width-u,p-u/2));a.style.setProperty("--nc-lsteps-pick-x",`${Math.round(f)}px`),a.querySelector('[aria-checked="true"]')?.focus?.()??a.querySelector("button")?.focus?.()}function Qo(e,t=!1){let n=e.querySelector(".nc-lsteps-pick");!n||n.hidden||(e.ownerDocument.removeEventListener("pointerdown",ut.get(e).outside,!0),n.hidden=!0,n.textContent="",t&&e.querySelector(".nc-lsteps-plot")?.focus?.())}function ry(e,t){let n=ut.get(e),a=e.querySelector(".nc-lsteps-plot"),o=e.querySelector(".nc-lsteps-axis");if(n.count!==t){n.count=t,a.textContent="",o.textContent="";for(let i=0;i<t;i++){let r=document.createElement("div");r.className="nc-lsteps-step",r.dataset.i=String(i),i%4===0&&i>0&&(r.dataset.beat="true");let l=$n("svg",{viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":"true",focusable:"false"});l.append($n("rect",{class:"nc-lsteps-level",x:0,y:100,width:100,height:0}),$n("path",{class:"nc-lsteps-env",d:""}),$n("path",{class:"nc-lsteps-top",d:""}),$n("line",{class:"nc-lsteps-floor",x1:0,y1:100,x2:100,y2:100})),r.append(l),a.append(r);let c=document.createElement("span");i%4===0&&(c.textContent=String(i+1)),i%4===0&&i>0&&(c.dataset.beat="true"),o.append(c)}}}function Rp(e,t){let n=ut.get(e);if(!n)return;n.control=t;let a=t.steps.length;ry(e,a),e.setAttribute("aria-label",t.label??"Steps"),t.help?e.setAttribute("data-nc-help",t.help):e.removeAttribute("data-nc-help"),e.dataset.on=t.on===!1?"false":"true";let o=e.querySelector(".nc-lsteps-plot");o.setAttribute("aria-label",t.label??"Steps");let i=Math.max(.5,Math.min(.75,t.swing??.5)),r=o.querySelectorAll(".nc-lsteps-step"),l=e.querySelectorAll(".nc-lsteps-axis > span");t.steps.forEach((m,g)=>{let b=r[g];if(!b)return;let h=String((g%2?1-i:i)*2);b.style.setProperty("--nc-lsteps-grow",h),l[g]?.style.setProperty("--nc-lsteps-grow",h),t.played!==void 0&&g>=t.played?b.dataset.out="true":b.removeAttribute("data-out"),b.dataset.zero=m.level<=0?"true":"false";let y=Math.max(0,Math.min(1,m.level)),v=b.querySelector(".nc-lsteps-level");v.setAttribute("y",String(100-y*100)),v.setAttribute("height",String(y*100));let w=t.curve?t.curve(g,bs):null,A="M0 100",L="";for(let x=0;x<=bs;x++){let k=w?Math.max(0,Math.min(1,w[x]??y)):y,M=x/bs*100,S=100-k*100;A+=` L${M.toFixed(2)} ${S.toFixed(2)}`,L+=`${x?" L":"M"}${M.toFixed(2)} ${S.toFixed(2)}`}b.querySelector(".nc-lsteps-env").setAttribute("d",`${A} L100 100 Z`),b.querySelector(".nc-lsteps-top").setAttribute("d",L)});let c=e.querySelector(".nc-lsteps-shapes"),d=(t.shapes??[]).map(m=>`${m.value}:${m.label}`).join();if(d!==n.shapeKey){n.shapeKey=d,c.textContent="";for(let m of t.shapes??[]){let g=document.createElement("button");g.type="button",g.className="nc-lsteps-shape",g.setAttribute("role","tab"),g.dataset.shape=String(m.value),m.icon&&g.append(Dp(m.icon)),g.append(document.createTextNode(m.label)),g.addEventListener("click",()=>gt(e)?.onShapeAll?.(m.value)),c.append(g)}}c.hidden=!(t.shapes?.length&&t.onShapeAll),c.setAttribute("aria-label",t.shapesLabel??"Shape of every step");let u=t.played??a,p=t.steps[0]?.shape,f=t.steps.slice(0,u).every(m=>m.shape===p);for(let m of c.querySelectorAll(".nc-lsteps-shape")){let g=f&&m.dataset.shape===String(p);m.setAttribute("aria-selected",g?"true":"false"),m.tabIndex=g||!f&&m===c.firstElementChild?0:-1}n.focus>=a&&(n.focus=0),ar(e),n.last=-2,ly(e)}function ly(e){let t=ut.get(e),n=e.ownerDocument?.defaultView;if(!t||t.loop||!t.control.playhead||!n?.requestAnimationFrame){t&&!t.control.playhead&&ws(e,null);return}let a=0,o=i=>{if(t.loop=0,!e.isConnected||!t.control.playhead){ws(e,null);return}i-a>=Q0&&(a=i,ws(e,t.control.playhead())),t.loop=n.requestAnimationFrame(o)};t.loop=n.requestAnimationFrame(o)}function ws(e,t){let n=ut.get(e),a=t&&Number.isInteger(t.step)?t.step:-1,o=!!t?.locked;if(!(n.last===a&&n.lastLocked===o)){n.last=a,n.lastLocked=o;for(let i of e.querySelectorAll(".nc-lsteps-step"))Number(i.dataset.i)===a?(i.dataset.playhead="true",i.dataset.locked=o?"true":"false"):(i.removeAttribute("data-playhead"),i.removeAttribute("data-locked"));e.dataset.free=t&&!o?"true":"false"}}var cy=.8912509381337456,or=32,dy=250,uy=1200,py=.2,Bp=1.5;function hy(e){let t=Number(e);if(!(t>0))return 0;let n=(20*Math.log10(t)- -48)/48;return n<=0?0:n>=1?1:n}function fy(e=globalThis.document){let t=e.createElement("span");t.className="nc-fx-level",t.setAttribute("aria-hidden","true"),t.dataset.ncRows="2";for(let n of["in","out"]){let a=e.createElement("span");a.className="nc-fx-level-bar",a.dataset.ncLevel=n;let o=e.createElement("span");o.className="nc-fx-level-fill",a.append(o),t.append(a)}return t}var Zo=new WeakMap,sd=new WeakMap;function rd(e,t,n){let a=e.ownerDocument?.defaultView;if(typeof a?.getComputedStyle!="function")return n;let o=String(a.getComputedStyle(e).getPropertyValue(`--nc-ui-${t}`)??"").trim(),i=Number.parseFloat(o);return Number.isFinite(i)?o.endsWith("ms")?i/1e3:i:n}function my(e){let t=sd.get(e);if(t)return t;let n=e.defaultView;t={doc:e,recs:new Set,io:null,raf:0,timer:0,last:0,loud:0,idle:!1,frames:0};let a=n?.IntersectionObserver;return a&&(t.io=new a(o=>{for(let i of o){let r=Zo.get(i.target);r&&(r.seen.set(i.target,i.isIntersecting),Ra(r))}Xn(t)})),e.addEventListener("visibilitychange",()=>{for(let o of t.recs)Ra(o);Xn(t)}),sd.set(e,t),t}var Pp=e=>e.els.some(t=>t.isConnected);function gy(e){if(!e.loop.io)return Pp(e);for(let t of e.els)if(e.seen.get(t)===!0&&t.isConnected)return!0;return!1}function Ra(e){let t=!e.dead&&!!e.source&&gy(e)&&e.loop.doc.visibilityState!=="hidden";if(t&&!e.open){let n=typeof e.source.open=="function"?e.source.open():!0;e.open=n!==!1,e.open&&(e.loop.loud=gl(e.loop))}else!t&&e.open&&(e.open=!1,e.source?.close?.(),rr(e))}function gl(e){return e.doc.defaultView?.performance?.now()??Date.now()}function Xn(e){let t=!1;for(let n of e.recs)n.open&&(t=!0);if(!t){qp(e);return}e.idle&&e.timer&&(e.doc.defaultView?.clearTimeout(e.timer),e.timer=0,e.idle=!1,e.loud=gl(e)),!e.raf&&!e.timer&&ir(e,!1)}function ir(e,t){let n=e.doc.defaultView;if(!n)return;let a=()=>ld(e,gl(e));t?e.timer=n.setTimeout(()=>(e.timer=0,a()),dy):typeof n.requestAnimationFrame=="function"?e.raf=n.requestAnimationFrame(o=>(e.raf=0,ld(e,o))):e.timer=n.setTimeout(()=>(e.timer=0,a()),or)}function qp(e){let t=e.doc.defaultView;e.raf&&t?.cancelAnimationFrame?.(e.raf),e.timer&&t?.clearTimeout(e.timer),e.raf=0,e.timer=0,e.idle=!1,e.last=0}function ld(e,t){if(t-e.last<or-4&&!e.idle&&e.last){ir(e,!1);return}let n=e.last?Math.min(.25,(t-e.last)/1e3):or/1e3;e.last=t,e.frames++;let a=!1,o=!1;for(let i of e.recs){if(!Pp(i)){(i.placed||e.frames-i.born>90)&&Op(i);continue}i.placed=!0,i.open&&(o=!0,by(i,n,t)&&(e.loud=t),(i.disp[0]>0||i.disp[1]>0)&&(a=!0))}if(!o){qp(e);return}e.idle=t-e.loud>uy&&!a,ir(e,e.idle)}function by(e,t,n){if(e.fall<0){let f=e.els[0];e.fall=rd(f,"motion-meter-fall",py),e.hold=rd(f,"motion-meter-hold",Bp)}let a=null;try{a=e.source.read()}catch{a=null}let o=typeof a=="number",i=o?a:Number(a?.in)||0,r=!o&&a!==null&&typeof a=="object"&&typeof a.out=="number",l=r&&Number(a.out)||0,c=r?"2":"1";if(e.rows!==c){e.rows=c;for(let f of e.els)f.dataset.ncRows=c}let d=e.fall>0?Math.exp(-t/e.fall):0,u=[i,l],p=!1;for(let f=0;f<2;f++){let m=hy(u[f]);m>0&&(p=!0),e.disp[f]=m>=e.disp[f]?m:m+(e.disp[f]-m)*d,e.disp[f]<.001&&(e.disp[f]=0),u[f]>=cy&&(e.clipAt[f]=n);let g=e.clipAt[f]>0&&n-e.clipAt[f]<e.hold*1e3;sr(e,f,e.disp[f],g)}return p}function sr(e,t,n,a){let o=Math.round(n*1e3)/1e3,i=a?"true":"false";if(!(e.shown[t]===o&&e.clipShown[t]===i)){e.shown[t]=o,e.clipShown[t]=i;for(let r of e.els){let l=r.children[t]?.firstElementChild;l&&(l.style.transform=`scaleY(${o})`,l.dataset.clip=i)}}}function rr(e){e.disp[0]=0,e.disp[1]=0,e.clipAt[0]=0,e.clipAt[1]=0,sr(e,0,0,!1),sr(e,1,0,!1)}function Op(e){e.open&&(e.open=!1,e.source?.close?.()),e.dead=!0,e.loop.recs.delete(e);for(let t of e.els)e.loop.io?.unobserve(t),Zo.get(t)===e&&Zo.delete(t)}function yy(e,t){let n=(Array.isArray(e)?e:[e]).filter(Boolean),a=n[0]?.ownerDocument??globalThis.document,o=my(a),i={els:n,source:t??null,loop:o,open:!1,dead:!1,seen:new Map,born:o.frames,placed:!1,disp:[0,0],shown:[-1,-1],clipShown:["",""],clipAt:[0,0],fall:-1,hold:Bp,rows:""};for(let r of n)Zo.set(r,i),o.io?.observe(r);if(o.recs.add(i),rr(i),!o.io){let r=a.defaultView,l=()=>{Ra(i),Xn(o)};typeof r?.requestAnimationFrame=="function"?r.requestAnimationFrame(l):setTimeout(l,0)}return{set(r){let l=r??null;if(!i.dead){if(l===i.source){Ra(i),Xn(o);return}i.open&&(i.open=!1,i.source?.close?.(),rr(i)),i.source=l,Ra(i),Xn(o)}},destroy(){i.dead||Op(i),Xn(o)}}}var vy=[-48,-24,-12,0],lr="−",cd=e=>e>0?20*Math.log10(e):-1/0;function Ha(e){return e>-48?e>=0?1:(e- -48)/48:0}function Ip(e){return e>0?e>=24?1:e/24:0}function cr(e,t=!1){if(t)return`${e>.05?lr:""}${Math.abs(e).toFixed(1)} dB`;if(!(e>-48))return"—";let n=Math.round(e*10)/10;return`${n<0?lr:n>0?"+":""}${Math.abs(n).toFixed(1)}`}function ht(e,t,n){let a=e.createElement("span");return a.className=t,n!==void 0&&(a.textContent=n),a}function wy(e=globalThis.document){xy(e);let t=e.createElement("div");t.className="nc-comp-gauge",t.setAttribute("aria-hidden","true");for(let[a,o]of[["in","In"],["gr","GR"],["out","Out"]]){t.append(ht(e,"nc-comp-gauge-label",o));let i=ht(e,"nc-comp-gauge-bar");i.dataset.ncGauge=a,i.append(ht(e,"nc-comp-gauge-fill"),ht(e,"nc-comp-gauge-peak")),a!=="gr"&&i.append(ht(e,"nc-comp-gauge-hot")),a==="in"&&i.append(ht(e,"nc-comp-gauge-th")),t.append(i,ht(e,"nc-comp-gauge-val",a==="gr"?cr(0,!0):cr(-1/0)))}let n=ht(e,"nc-comp-gauge-ticks");for(let a of vy){let o=ht(e,"",a===0?"0":`${lr}${-a}`);o.style.left=`${Ha(a)*100}%`,n.append(o)}return t.append(ht(e,""),n,ht(e,"")),t}var ky=`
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
`;function xy(e){if(!e?.head||e.head.querySelector("style[data-nc-comp-gauge]"))return;let t=e.createElement("style");t.dataset.ncCompGauge="",t.textContent=ky,e.head.append(t)}var Jo=new WeakMap,dd=new WeakMap;function ud(e,t,n){let a=e.ownerDocument?.defaultView;if(typeof a?.getComputedStyle!="function")return n;let o=String(a.getComputedStyle(e).getPropertyValue(`--nc-ui-${t}`)??"").trim(),i=Number.parseFloat(o);return Number.isFinite(i)?o.endsWith("ms")?i/1e3:i:n}var ei=e=>e.doc.defaultView?.performance?.now()??Date.now();function $y(e){let t=dd.get(e);if(t)return t;let n=e.defaultView;t={doc:e,recs:new Set,io:null,raf:0,timer:0,last:0,loud:0,idle:!1};let a=n?.IntersectionObserver;return a&&(t.io=new a(o=>{for(let i of o){let r=Jo.get(i.target);r&&(r.seen=i.isIntersecting,ti(r))}ni(t)})),e.addEventListener("visibilitychange",()=>{for(let o of t.recs)ti(o);ni(t)}),dd.set(e,t),t}function ti(e){let t=e.loop.io?e.seen&&e.el.isConnected:e.el.isConnected,n=!e.dead&&!!e.source&&t&&e.loop.doc.visibilityState!=="hidden";if(n&&!e.open){let a=typeof e.source.open=="function"?e.source.open():!0;e.open=a!==!1,e.open&&(e.loop.loud=ei(e.loop))}else!n&&e.open&&(e.open=!1,e.source?.close?.(),ur(e))}function ni(e){let t=!1;for(let n of e.recs)n.open&&(t=!0);if(!t)return _p(e);e.idle&&e.timer&&(e.doc.defaultView?.clearTimeout(e.timer),e.timer=0,e.idle=!1,e.loud=ei(e)),!e.raf&&!e.timer&&dr(e,!1)}function dr(e,t){let n=e.doc.defaultView;n&&(t?e.timer=n.setTimeout(()=>(e.timer=0,ks(e,ei(e))),250):typeof n.requestAnimationFrame=="function"?e.raf=n.requestAnimationFrame(a=>(e.raf=0,ks(e,a))):e.timer=n.setTimeout(()=>(e.timer=0,ks(e,ei(e))),32))}function _p(e){let t=e.doc.defaultView;e.raf&&t?.cancelAnimationFrame?.(e.raf),e.timer&&t?.clearTimeout(e.timer),e.raf=0,e.timer=0,e.idle=!1,e.last=0}function ks(e,t){if(e.last&&!e.idle&&t-e.last<28)return dr(e,!1);let n=e.last?Math.min(.25,(t-e.last)/1e3):32/1e3;e.last=t;let a=!1,o=!1;for(let i of e.recs){if(!i.el.isConnected){i.placed&&Hp(i);continue}i.placed=!0,i.open&&(a=!0,My(i,n,t)&&(e.loud=t),i.disp.some(r=>r>0)&&(o=!0))}if(!a)return _p(e);e.idle=t-e.loud>1200&&!o,dr(e,e.idle)}function My(e,t,n){e.fall<0&&(e.fall=ud(e.el,"motion-meter-fall",.2),e.hold=ud(e.el,"motion-meter-hold",1.5));let a=null;try{a=e.source.read()}catch{a=null}let o=e.on();!o&&e.wasOn&&(e.disp[1]=e.disp[2]=0,e.peakDb[1]=0,e.peakDb[2]=-1/0),e.wasOn=o;let i=cd(Number(a?.in)||0),r=o?cd(Number(a?.out)||0):-1/0,l=o?Math.max(0,Number(a?.gr)||0):0,c=[Ha(i),Ip(l),Ha(r)],d=[i,l,r],u=e.fall>0?Math.exp(-t/e.fall):0;for(let p=0;p<3;p++){let f=c[p];e.disp[p]=f>=e.disp[p]?f:f+(e.disp[p]-f)*u,e.disp[p]<.001&&(e.disp[p]=0);let m=d[p]>=e.peakDb[p];(m||n-e.peakAt[p]>e.hold*1e3)&&(m?(e.peakDb[p]=d[p],e.peakAt[p]=n):e.peakDb[p]=Math.max(p===1?l:d[p],e.peakDb[p]-t*20))}return bl(e,o),i>-48||l>0}function bl(e,t){let n=e.el.querySelectorAll(":scope > .nc-comp-gauge-bar"),a=e.el.querySelectorAll(":scope > .nc-comp-gauge-val"),o=t?"false":"true";e.el.dataset.ncOff!==o&&(e.el.dataset.ncOff=o);for(let c=0;c<3;c++){let d=n[c];if(!d)continue;let u=c===1,p=Math.round(e.disp[c]*1e3)/1e3,f=u?Ip(e.peakDb[c]):Ha(e.peakDb[c]),m=!u&&e.peakDb[c]>=-1?"true":"false",g=`${p}|${Math.round(f*1e3)}|${m}`;if(e.shown[c]!==g){e.shown[c]=g;let h=d.children[0],y=d.children[1];h.style.transform=`scaleX(${p})`,y.style.left=u?`${(1-f)*100}%`:`${f*100}%`,y.hidden=f<=0,d.dataset.hot=m}let b=cr(e.peakDb[c],u);a[c]&&a[c].textContent!==b&&(a[c].textContent=b)}let i=e.el.querySelector(".nc-comp-gauge-th"),r=e.threshold(),l=typeof r=="number"&&Number.isFinite(r)?`${Ha(r)*100}%`:"";i&&i.style.left!==l&&(i.style.left=l,i.hidden=!l)}function ur(e){e.disp=[0,0,0],e.peakDb=[-1/0,0,-1/0],e.peakAt=[0,0,0],e.shown=["","",""],bl(e,e.on())}function Hp(e){e.open&&(e.open=!1,e.source?.close?.()),e.dead=!0,e.loop.recs.delete(e),e.loop.io?.unobserve(e.el),Jo.get(e.el)===e&&Jo.delete(e.el)}function Ay(e,t){let n=e.ownerDocument??globalThis.document,a=$y(n),o={el:e,loop:a,open:!1,dead:!1,seen:!1,placed:!1,source:t?.source??null,threshold:t?.threshold??(()=>null),on:t?.on??(()=>!0),wasOn:!0,disp:[0,0,0],peakDb:[-1/0,0,-1/0],peakAt:[0,0,0],shown:["","",""],fall:-1,hold:1.5};if(Jo.set(e,o),a.recs.add(o),a.io?.observe(e),ur(o),!a.io){let i=n.defaultView,r=()=>{ti(o),ni(a)};typeof i?.requestAnimationFrame=="function"?i.requestAnimationFrame(r):setTimeout(r,0)}return{set(i){if(o.dead)return;o.threshold=i?.threshold??o.threshold,o.on=i?.on??o.on;let r=i?.source??null;r!==o.source&&(o.open&&(o.open=!1,o.source?.close?.()),o.source=r,ur(o)),bl(o,o.on()),ti(o),ni(a)},destroy(){Hp(o)}}}var jp={slop:8,longPressMs:500,pitchPx:16},Sy=class{constructor(e,t,n=jp){this.hit=e,this.emit=t,this.config=n,this.phase="idle",this.pointer=-1,this.pad=-1,this.x0=0,this.y0=0,this.t0=0,this.degrees=0,this.lastPad=-1}get state(){return this.phase}down(e,t,n,a){if(this.phase!=="idle")return!1;let o=this.hit(t,n);return o<0?!1:(this.phase="pending",this.pointer=e,this.pad=o,this.x0=t,this.y0=n,this.t0=a,this.degrees=0,!0)}tick(e){this.phase==="pending"&&e-this.t0>=this.config.longPressMs&&(this.phase="long",this.emit({kind:"long",pad:this.pad}))}move(e,t,n,a){if(e!==this.pointer)return;let o=t-this.x0,i=n-this.y0;if(this.phase==="pending"){if(this.tick(a),this.phase!=="pending"||Math.hypot(o,i)<this.config.slop)return;Math.abs(i)>=Math.abs(o)?this.phase="pitch":(this.phase="paint",this.lastPad=this.pad,this.emit({kind:"paint",pad:this.pad,phase:"start"}))}if(this.phase==="pitch"){let r=Math.trunc(-i/this.config.pitchPx);r!==this.degrees&&(this.degrees=r,this.emit({kind:"pitch",pad:this.pad,degrees:r,phase:"move"}))}else if(this.phase==="paint"){let r=this.hit(t,n);r>=0&&r!==this.lastPad&&(this.lastPad=r,this.emit({kind:"paint",pad:r,phase:"enter"}))}}up(e,t,n,a){e===this.pointer&&(this.phase==="pending"&&this.move(e,t,n,a),this.phase==="pending"?this.emit({kind:"tap",pad:this.pad}):this.phase==="pitch"?this.emit({kind:"pitch",pad:this.pad,degrees:this.degrees,phase:"commit"}):this.phase==="paint"&&this.emit({kind:"paint-end"}),this.reset())}cancel(e){e===this.pointer&&(this.phase==="pitch"?this.emit({kind:"pitch",pad:this.pad,degrees:0,phase:"cancel"}):this.phase==="paint"&&this.emit({kind:"paint-end"}),this.reset())}reset(){this.phase="idle",this.pointer=-1,this.pad=-1,this.lastPad=-1,this.degrees=0}};function Ey(e,t,n,a=jp){let o=!1,i=0,r=(d,u)=>{let p=e.ownerDocument.elementFromPoint?.(d,u),f=[...e.querySelectorAll(t)],m=p?f.findIndex(h=>h===p||h.contains(p)):-1;if(m>=0)return m;let g=-1,b=Number.POSITIVE_INFINITY;return f.forEach((h,y)=>{if(h.hidden)return;let v=h.getBoundingClientRect();if(u<v.top||u>v.bottom)return;let w=Math.abs(d-(v.left+v.width/2));w<b&&w<=v.width&&(g=y,b=w)}),g},l=new Sy(r,d=>{(d.kind==="paint"||d.kind==="long")&&(o=!0),n(d)},a),c=()=>{i&&clearTimeout(i),i=0};return e.addEventListener("pointerdown",d=>{d.button>0||(o=!1,l.down(d.pointerId,d.clientX,d.clientY,d.timeStamp)&&(c(),i=setTimeout(()=>l.tick(performance.now()),a.longPressMs)))}),e.addEventListener("pointermove",d=>{l.state!=="idle"&&(l.move(d.pointerId,d.clientX,d.clientY,d.timeStamp),l.state!=="pending"&&c())}),e.addEventListener("pointerup",d=>{c(),l.up(d.pointerId,d.clientX,d.clientY,d.timeStamp)}),e.addEventListener("pointercancel",d=>{c(),l.cancel(d.pointerId)}),e.addEventListener("click",d=>{o&&(o=!1,d.stopPropagation(),d.preventDefault())},!0),e.addEventListener("contextmenu",d=>d.preventDefault()),l}var Wp="netcomposer.groups.v1";function yl(){try{return globalThis.localStorage??null}catch{return null}}function Up(e=yl(),t=Wp){try{let n=JSON.parse(e?.getItem(t)??"{}"),a=new Map;if(n&&typeof n=="object"&&!Array.isArray(n))for(let[o,i]of Object.entries(n))typeof i=="boolean"&&a.set(o,i);return a}catch{return new Map}}function Ty(e,t,n,a=Wp){let o=Up(e,a);o.set(t,n);try{e?.setItem(a,JSON.stringify(Object.fromEntries(o)))}catch{}}function Ly(e,t=yl()){return Up(t).get(e.id)??e.open===!0}function Cy(e,t,n){let a=document.createElement("div");a.className="nc-group",a.dataset.ncId=e.id;let o=document.createElement("button");o.type="button",o.className="nc-group-toggle",o.id=`${e.id}-group-toggle`;let i=document.createElement("span");i.className="nc-group-title";let r=document.createElement("span");r.className="nc-group-summary";let l=document.createElement("span");l.className="nc-group-mark",l.setAttribute("aria-hidden","true"),o.append(i,r,l);let c=document.createElement("div");c.className="nc-group-body",c.id=`${e.id}-group-body`,c.setAttribute("role","group"),c.setAttribute("aria-labelledby",o.id),o.setAttribute("aria-controls",c.id);for(let d of e.controls)c.append(n(d,t));return o.addEventListener("click",()=>{let d=a.dataset.ncOpen!=="true";Ty(yl(),e.id,d),pr(a,d);let u=t(a);u?.type==="group"&&u.onToggle?.(d)}),a.append(o,c),Vp(a,e),pr(a,Ly(e)),Gp(a,e),a}function pr(e,t){e.dataset.ncOpen=t?"true":"false";let n=e.querySelector(":scope > .nc-group-toggle"),a=e.querySelector(":scope > .nc-group-body");n?.setAttribute("aria-expanded",t?"true":"false");let o=n?.querySelector(".nc-group-mark");o&&(o.textContent=t?"−":"+"),a instanceof HTMLElement&&(a.hidden=!t&&e.dataset.ncCollapse!=="phone")}function Vp(e,t){let n=t.collapse==="phone"?"phone":void 0;return e.dataset.ncCollapse===n?!1:(n?e.dataset.ncCollapse=n:delete e.dataset.ncCollapse,!0)}function Gp(e,t){Vp(e,t)&&pr(e,e.dataset.ncOpen==="true");let n=e.querySelector(":scope > .nc-group-toggle > .nc-group-title");n&&n.textContent!==t.title&&(n.textContent=t.title);let a=e.querySelector(":scope > .nc-group-toggle > .nc-group-summary"),o=t.summary??"";a&&a.textContent!==o&&(a.textContent=o)}var yo="application/x-nc-pad",pd="http://www.w3.org/2000/svg";function Ny(e){let t=Math.floor((e?.length??0)/2);if(!t)return"";let n=Math.min(48,t),a=[],o=[];for(let i=0;i<n;i++){let r=Math.floor(i*t/n),l=Math.max(r+1,Math.floor((i+1)*t/n)),c=0,d=0;for(let p=r;p<l;p++)c=Math.min(c,e[2*p]??0),d=Math.max(d,e[2*p+1]??0);let u=n===1?50:i/(n-1)*100;a.push(`${u.toFixed(1)} ${(10-Math.min(1,d)*10).toFixed(2)}`),o.push(`${u.toFixed(1)} ${(10-Math.max(-1,c)*10).toFixed(2)}`)}return`M${a.join("L")}L${o.reverse().join("L")}Z`}function Fy(e,t){let n=document.createElement("div");n.className="nc-padgrid",n.dataset.ncId=e.id,n.dataset.ncRow="",n.setAttribute("role","group"),n.setAttribute("aria-label",e.label??"Pads");let a=document.createElement("div");return a.className="nc-padgrid-pads",a.dataset.ncColumns=String(e.columns??2),e.pads.forEach((o,i)=>a.append(zy(n,i,t))),n.append(a),n.addEventListener("keydown",o=>{o.key==="Escape"&&No(n)}),Yp(n,e),n}function zy(e,t,n){let a=document.createElement("button");a.type="button",a.className="nc-padgrid-pad",a.dataset.ncPad=String(t);let o=document.createElement("span");o.className="nc-padgrid-pad-bar",o.setAttribute("aria-hidden","true");let i=document.createElement("span");i.className="nc-padgrid-pad-name";let r=document.createElement("span");r.className="nc-padgrid-pad-hint";let l=document.createElement("span");l.className="nc-padgrid-pad-badge";let c=document.createElementNS(pd,"svg");c.setAttribute("class","nc-padgrid-pad-wave"),c.setAttribute("viewBox","0 0 100 20"),c.setAttribute("preserveAspectRatio","none"),c.setAttribute("aria-hidden","true");let d=document.createElementNS(pd,"path");return c.append(d),a.append(o,i,r,l,c),Ry(e,a,t,n),i.addEventListener("dblclick",()=>{let u=n(e);u?.type==="padGrid"&&u.onRename&&a.dataset.empty!=="true"&&Kp(e,a,t,n)}),a.addEventListener("dragstart",u=>{if(a.dataset.empty==="true"||!u.dataTransfer){u.preventDefault();return}u.dataTransfer.setData(yo,String(t)),u.dataTransfer.effectAllowed="copyMove",a.dataset.dragging="true"}),a.addEventListener("dragend",()=>delete a.dataset.dragging),a.addEventListener("dragover",u=>{let p=u.dataTransfer?.types??[];!p.includes("Files")&&!p.includes(yo)||(u.preventDefault(),u.stopPropagation(),u.dataTransfer&&(u.dataTransfer.dropEffect=p.includes(yo)&&!u.altKey?"move":"copy"),a.dataset.drop="true")}),a.addEventListener("dragleave",()=>delete a.dataset.drop),a.addEventListener("drop",u=>{delete a.dataset.drop;let p=n(e);if(p?.type!=="padGrid")return;let f=u.dataTransfer?.getData(yo);if(f!==void 0&&f!==""){u.preventDefault(),u.stopPropagation();let g=Number(f);g!==t&&p.onMove?.(g,t,u.altKey);return}let m=u.dataTransfer?.files?.[0];m&&(u.preventDefault(),u.stopPropagation(),p.onFile?.(t,m))}),a}function Dy(e,t,n){let a=n(e);a?.type==="padGrid"&&a.onPress(t)}function Ry(e,t,n,a){let o=0,i=!1,r=0,l=0,c=()=>{window.clearTimeout(o),o=0};t.addEventListener("pointerdown",d=>{if(d.button!==0)return;i=!1,r=d.clientX,l=d.clientY,c();let u=a(e);u?.type==="padGrid"&&(u.onDown?.(n),!(u.onDown&&d.pointerType==="mouse")&&(o=window.setTimeout(()=>{o=0,i=hd(e,t,n,a)},450)))}),t.addEventListener("pointermove",d=>{o&&Math.hypot(d.clientX-r,d.clientY-l)>8&&c()});for(let d of["pointerup","pointercancel","pointerleave"])t.addEventListener(d,c);t.addEventListener("contextmenu",d=>{d.preventDefault(),c(),i=hd(e,t,n,a)}),t.addEventListener("click",()=>{if(i){i=!1;return}Dy(e,n,a)})}function hd(e,t,n,a){let o=a(e);if(o?.type!=="padGrid"||!o.menu)return!1;let i=o.menu(n);if(!i.length)return!1;No(e);let r=document.createElement("div");r.className="nc-slot-scrim",r.setAttribute("aria-hidden","true"),r.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation(),No(e)}),r.addEventListener("click",u=>u.stopPropagation());let l=document.createElement("div");l.className="nc-slot-menu nc-padgrid-pad-menu",l.setAttribute("role","menu"),l.setAttribute("aria-label",t.getAttribute("aria-label")??"Pad");for(let u of i){let p=document.createElement("button");p.type="button",p.className="nc-menu-btn",p.setAttribute("role","menuitem"),p.dataset.ncMenuItem=u.id,p.textContent=u.label,p.addEventListener("click",()=>{No(e);let f=a(e);f?.type==="padGrid"&&(u.id==="rename"&&f.onRename?Kp(e,t,n,a):f.onMenu?.(n,u.id))}),l.append(p)}e.append(r,l);let c=e.getBoundingClientRect(),d=t.getBoundingClientRect();return l.style.left=`${d.left-c.left}px`,l.style.top=`${d.bottom-c.top}px`,l.querySelector("button")?.focus(),!0}function Kp(e,t,n,a){e.querySelector(":scope > .nc-padgrid-rename")?.remove();let o=a(e);if(o?.type!=="padGrid")return;let i=document.createElement("input");i.type="text",i.className="nc-padgrid-rename",i.maxLength=o.nameMax??24,i.value=o.pads[n]?.label??"",i.setAttribute("aria-label",`Name of pad ${n+1}`);let r=e.getBoundingClientRect(),l=t.getBoundingClientRect();i.style.left=`${l.left-r.left}px`,i.style.top=`${l.top-r.top}px`,i.style.width=`${l.width}px`;let c=!1,d=u=>{if(c)return;c=!0;let p=i.value.trim();i.remove(),t.focus();let f=a(e);u&&p&&f?.type==="padGrid"&&f.onRename?.(n,p)};i.addEventListener("keydown",u=>{u.stopPropagation(),u.key==="Enter"?d(!0):u.key==="Escape"&&d(!1)}),i.addEventListener("blur",()=>d(!0));for(let u of["pointerdown","click","dblclick"])i.addEventListener(u,p=>p.stopPropagation());e.append(i),i.focus(),i.select()}function No(e){for(let t of e.querySelectorAll(":scope > .nc-slot-scrim, :scope > .nc-padgrid-pad-menu"))t.remove()}function Yp(e,t){let n=e.querySelectorAll(".nc-padgrid-pad");t.pads.forEach((a,o)=>{let i=n[o];if(!(i instanceof HTMLButtonElement))return;let r=i.querySelector(".nc-padgrid-pad-name"),l=i.querySelector(".nc-padgrid-pad-hint"),c=i.querySelector(".nc-padgrid-pad-wave path"),d=i.querySelector(".nc-padgrid-pad-badge");d&&(d.textContent=a.empty?"":a.badge??""),i.draggable=!a.empty,a.empty?(i.dataset.empty="true",r&&(r.textContent=t.emptyLabel??"Load"),l&&(l.textContent=t.emptyHint??"tap or drop"),c?.setAttribute("d","")):(delete i.dataset.empty,r&&(r.textContent=a.label),l&&(l.textContent=a.hint??""),c?.setAttribute("d",Ny(a.peaks))),!a.empty&&a.hint?i.dataset.hint="true":delete i.dataset.hint,a.lane?i.dataset.ncLane=String(a.lane):delete i.dataset.ncLane;let u=t.selected===o;u?i.dataset.selected="true":delete i.dataset.selected,i.setAttribute("aria-pressed",u?"true":"false"),a.playing?i.dataset.playing="true":delete i.dataset.playing,i.setAttribute("aria-label",a.empty?`Pad ${o+1}, empty: load a sample`:`Pad ${o+1}, ${a.label}${a.hint?`, ${a.hint}`:""}${a.badgeLabel?`, ${a.badgeLabel}`:""}${u?", selected":""}`)})}function Pe(){let e=document.createElement("i");return e.className="nc-token-probe",e.dataset.ncProbe="",e}function to(e,t){let n=document.createElement("div");n.className="nc-field",n.dataset.ncRow="",n.dataset.ncId=e;let a=document.createElement("label");a.className="nc-label",a.htmlFor=e,a.textContent=t;let o=document.createElement("span");return o.className="nc-readout",o.dataset.ncReadout="",n.append(a,o),n}function fd(e,t){let n=e.querySelector("[data-nc-probe]");e.textContent=t,n&&e.append(n)}function pa(e){if(!Number.isFinite(e))return"";let t=Math.round(e*100)/100;return String(t)}var By=450,md=8;function Et(){let e=document.createElement("span");return e.className="nc-hit",e.setAttribute("aria-hidden","true"),e}function Py(e){let t=a0(e,"target-min");return t>0?t:44}function qy(e){if(!(e instanceof HTMLElement))return;let t=[...e.querySelectorAll(".nc-hit")],n=Py(e),a=n/2,o=t.map(i=>i.parentElement?.getBoundingClientRect()??null);for(let i=0;i<t.length;i++){let r=t[i],l=o[i];if(!(r instanceof HTMLElement)||!l||l.width===0||l.height===0)continue;if(l.width>=n&&l.height>=n){r.style.display="none";continue}let c=l.left+l.width/2,d=l.top+l.height/2,u=c-a,p=c+a,f=d-a,m=d+a;for(let g=0;g<t.length;g++){if(i===g)continue;let b=o[g];if(!b||b.width===0)continue;let h=b.left+b.width/2,y=b.top+b.height/2;Math.abs(y-d)<a*2&&(h>c?p=Math.min(p,(c+h)/2):h<c&&(u=Math.max(u,(c+h)/2))),Math.abs(h-c)<a*2&&(y>d?m=Math.min(m,(d+y)/2):y<d&&(f=Math.max(f,(d+y)/2)))}u=Math.min(u,l.left),p=Math.max(p,l.right),f=Math.min(f,l.top),m=Math.max(m,l.bottom),r.style.left=`${u-l.left}px`,r.style.top=`${f-l.top}px`,r.style.width=`${Math.max(0,p-u)}px`,r.style.height=`${Math.max(0,m-f)}px`,r.style.transform="none"}}function Xp(){return'<svg viewBox="0 0 14 14" aria-hidden="true"><path fill="currentColor" d="M7 0 8.1 5.9 14 7 8.1 8.1 7 14 5.9 8.1 0 7 5.9 5.9Z"/></svg>'}function gd(){return'<svg viewBox="0 0 14 14" aria-hidden="true"><rect x="1" y="1" width="12" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="4.5" cy="4.5" r="1.1" fill="currentColor"/><circle cx="9.5" cy="4.5" r="1.1" fill="currentColor"/><circle cx="7" cy="7" r="1.1" fill="currentColor"/><circle cx="4.5" cy="9.5" r="1.1" fill="currentColor"/><circle cx="9.5" cy="9.5" r="1.1" fill="currentColor"/></svg>'}var Qp=new Set(["slider","select","choice","readout","position","canvas"]);function Tn(e,t){let n=Oy(e,t);return Qp.has(e.type)&&e.help&&n instanceof HTMLElement&&st(n,e.help),n}function Oy(e,t){switch(e.type){case"slider":return Iy(e,t);case"select":return Hy(e,t);case"toggle":return jy(e,t);case"button":return Wy(e,t);case"readout":return Uy(e);case"label":return Yy(e);case"note":return bd(e);case"knob":return Zy(e,t);case"choice":return Jy(e,t);case"slotRow":return nv(e,t);case"stepGrid":return sv(e,t);case"canvas":return dv(e);case"fx":return wv(e,t);case"eqGraph":return O0(e,t);case"levelSteps":return ay(e,t);case"group":return Cy(e,t,Tn);case"strip":return pv(e,t);case"stripAdd":return gv(e,t);case"padGrid":return Fy(e,t);case"moves":return Gy(e,t);case"position":return tv(e);default:return bd({id:"unknown",text:""})}}function wt(e,t){if(!(!(e instanceof Element)||e.dataset.ncId!==t.id)){if(Qp.has(t.type)&&e instanceof HTMLElement&&st(e,t.help),t.type==="position"){ah(e,t);return}if(t.type==="slider"&&e instanceof HTMLElement){let n=e.querySelector("input"),a=e.querySelector("label");a&&(a.textContent=t.label),n instanceof HTMLInputElement&&(n.disabled=t.disabled===!0,eh(n,t.modulated===!0),document.activeElement!==n&&(n.value=String(Zp(t))),t.valueText?n.setAttribute("aria-valuetext",t.valueText):n.removeAttribute("aria-valuetext"));let o=e.querySelector("[data-nc-readout]");o&&(o.textContent=t.valueText??pa(t.value))}else if(t.type==="select"){let n=e.querySelector("select");n instanceof HTMLSelectElement&&document.activeElement!==n&&(n.value=t.value)}else if(t.type==="toggle"&&e instanceof HTMLButtonElement)e.setAttribute("aria-pressed",t.pressed?"true":"false");else if(t.type==="button"&&e instanceof HTMLButtonElement)e.dataset.on=t.on?"true":"false",e.setAttribute("aria-pressed",t.on?"true":"false"),fd(e,t.label),t.ariaLabel?e.setAttribute("aria-label",t.ariaLabel):e.removeAttribute("aria-label");else if(t.type==="readout"){let n=e.querySelector("[data-nc-readout]");n&&(n.textContent=t.value)}else if(t.type==="label"||t.type==="note")fd(e,t.text),t.type==="note"&&e instanceof HTMLElement&&(t.tone?e.dataset.ncTone=t.tone:delete e.dataset.ncTone);else if(t.type==="knob"){e instanceof HTMLElement&&st(e,t.help);let n=e.querySelector(".nc-knob");n instanceof HTMLElement&&Xy(n,t);let a=e.querySelector("[data-nc-readout]");a&&(a.textContent=t.valueText??pa(t.value))}else if(t.type==="choice")th(e,t);else if(t.type==="slotRow")ih(e,t);else if(t.type==="stepGrid")fr(e,t);else if(t.type==="padGrid")Yp(e,t);else if(t.type==="moves")Jp(e,t);else if(t.type==="canvas"&&e instanceof HTMLElement){let n=e.querySelector("canvas");n instanceof HTMLCanvasElement&&(cl(n,t),rh(e,n,t))}else if(t.type==="eqGraph")Ep(e,t);else if(t.type==="levelSteps")Rp(e,t);else if(t.type==="strip"){dh(e,t);for(let n of t.sends??[]){let a=e.querySelector(`[data-nc-id="${aa(n.id)}"]`);a instanceof Element&&wt(a,{...n,type:"knob",compact:!0})}}else if(t.type==="stripAdd")lh(e,t);else if(t.type==="group"){Gp(e,t);for(let n of t.controls){let a=e.querySelector(`[data-nc-id="${aa(n.id)}"]`);a instanceof Element&&wt(a,n)}}else if(t.type==="fx"){wh(e,t);for(let n of[...t.controls,...t.more??[]]){let a=e.querySelector(`[data-nc-id="${aa(n.id)}"]`);a instanceof Element&&wt(a,n)}}}}function Iy(e,t){let n=to(e.id,e.label);n.dataset.ncSlider="";let a=document.createElement("input");a.type="range",a.className="nc-range",a.id=e.id;let o=zi(e.taper,e.min,e.max);a.min=String(o?0:e.min),a.max=String(o?1e3:e.max),a.step=String(o?1:e.step),o&&(a.dataset.ncTaper=e.taper),a.value=String(Zp(e)),a.disabled=e.disabled===!0,a.dataset.ncId=e.id;let i=l=>o?Xs(l.taper??e.taper,l.min,l.max,a.value,l.step):Number(a.value);a.addEventListener("input",()=>{let l=t(a);l?.type==="slider"&&l.onChange(i(l))}),a.addEventListener("change",()=>{let l=t(a);l?.type==="slider"&&l.onCommit?.(i(l))}),o&&a.addEventListener("keydown",l=>{let c=t(a);if(c?.type!=="slider"||a.disabled)return;let d=c.taper??e.taper,u=Mp(d,c.min,c.max,c.value,l.key,l.shiftKey,c.step);u!==null&&(l.preventDefault(),a.value=String(ll(d,c.min,c.max,u)),c.onChange(u),c.onCommit?.(u))});let r=n.querySelector("[data-nc-readout]");return n.insertBefore(a,r),e.onTap&&n.insertBefore(_y(e,a,t),r),n.append(Pe()),wt(n,e),n}function Zp(e){return zi(e.taper,e.min,e.max)?ll(e.taper,e.min,e.max,e.value):e.value}function _y(e,t,n){let a=document.createElement("button");a.type="button",a.className="nc-tap",a.dataset.ncTap=e.id,a.textContent="Tap",a.setAttribute("aria-label",`Tap ${e.label.toLowerCase()}`),a.title=`Tap ${e.label.toLowerCase()}: tap the beat, two taps or more`,a.append(Et());let o=i=>{let r=n(t);r?.type==="slider"&&r.onTap?.(i)};return a.addEventListener("pointerdown",i=>{i.button===0&&o(i.timeStamp)}),a.addEventListener("keydown",i=>{i.repeat||i.key!=="Enter"&&i.key!==" "||(i.preventDefault(),o(i.timeStamp))}),a}function Hy(e,t){let n=to(e.id,e.label),a=document.createElement("select");a.className="nc-select",a.id=e.id,a.dataset.ncId=e.id;let o=null;for(let i of e.options){let r=document.createElement("option");r.value=i.value,r.textContent=i.label,i.disabled&&(r.disabled=!0),i.group?o?.getAttribute("label")!==i.group&&(o=document.createElement("optgroup"),o.setAttribute("label",i.group),a.append(o)):o=null,(o??a).append(r)}return a.value=e.value,a.addEventListener("change",()=>{let i=t(a);i?.type==="select"&&i.onChange(a.value)}),n.append(a,Pe()),n}function jy(e,t){let n=document.createElement("button");return n.type="button",n.className="nc-toggle",n.id=e.id,n.dataset.ncId=e.id,n.dataset.ncRow="",e.role&&(n.dataset.ncRole=e.role),n.textContent=e.label,n.addEventListener("click",()=>{let a=t(n);a?.type==="toggle"&&a.onPress()}),n.append(Pe()),wt(n,e),n}function Wy(e,t){let n=document.createElement("button");if(n.type="button",n.className="nc-btn",n.id=e.id,n.dataset.ncId=e.id,n.addEventListener("click",()=>{let i=t(n);i?.type==="button"&&i.onPress()}),n.append(Pe()),wt(n,e),!e.onSparkle)return n;let a=document.createElement("div");a.className="nc-play-row";let o=document.createElement("button");return o.type="button",o.className="nc-sparkle-btn",o.dataset.ncSparkle=e.id,o.setAttribute("aria-label","Surprise me"),o.title=e.sparkleTitle??"Surprise me",o.innerHTML=Xp(),o.addEventListener("click",()=>{let i=n.closest(".nc-module")?.querySelector(".nc-slot-row");i instanceof HTMLElement&&sh(i);let r=t(n);r?.type==="button"&&r.onSparkle?.()}),a.append(n,o),a}function Uy(e){let t=to(e.id,e.label);return t.append(Pe()),wt(t,e),t}var Vy=450;function Gy(e,t){let n=document.createElement("div");n.className="nc-moves",n.dataset.ncId=e.id,n.dataset.ncRow="",n.setAttribute("role","group"),n.setAttribute("aria-label",e.label??"Moves");for(let a of e.groups){let o=document.createElement("div");o.className="nc-moves-row",o.setAttribute("role","group"),o.setAttribute("aria-label",a.label),a.title&&(o.title=a.title);let i=document.createElement("span");i.className="nc-moves-label",i.setAttribute("aria-hidden","true"),i.textContent=a.label;let r=document.createElement("div");r.className="nc-moves-btns";for(let l of a.moves){let c=document.createElement("button");c.type="button",c.className="nc-moves-btn",c.dataset.ncMove=l.id,c.title=l.title??l.text,c.setAttribute("aria-label",`${a.label} ${l.text}`),c.append(Ky(l.icon)),c.addEventListener("click",()=>{let d=t(n);d?.type==="moves"&&d.onMove(l.id)}),r.append(c)}o.append(i,r),n.append(o)}return Jp(n,e),n}function Jp(e,t){for(let n of t.groups)for(let a of n.moves){let o=e.querySelector(`[data-nc-move="${aa(a.id)}"]`);o instanceof HTMLButtonElement&&(o.disabled=a.disabled===!0)}}function Ky(e){let t="http://www.w3.org/2000/svg",n=document.createElementNS(t,"svg");if(n.setAttribute("viewBox","0 0 16 16"),n.setAttribute("aria-hidden","true"),n.setAttribute("class","nc-moves-icon"),e?.stroke){let a=document.createElementNS(t,"path");a.setAttribute("d",e.stroke),a.setAttribute("fill","none"),a.setAttribute("stroke","currentColor"),a.setAttribute("stroke-width","1.5"),a.setAttribute("stroke-linecap","round"),a.setAttribute("stroke-linejoin","round"),n.append(a)}if(e?.fill){let a=document.createElementNS(t,"path");a.setAttribute("d",e.fill),a.setAttribute("fill","currentColor"),n.append(a)}return n}function Yy(e){let t=document.createElement("span");return t.className="nc-label",t.dataset.ncId=e.id,t.dataset.ncText="",t.textContent=e.text,t.append(Pe()),t}function bd(e){let t=document.createElement("p");return t.className="nc-note",t.dataset.ncId=e.id,t.dataset.ncRow="",e.tone&&(t.dataset.ncTone=e.tone),t.textContent=e.text,t.append(Pe()),t}function yd(e){if(typeof e.valueText=="string")return e.valueText;let t=pa(e.value),n=typeof e.unit=="string"?e.unit:"";return n===""?t:n==="%"?`${t}%`:`${t} ${n}`}function eh(e,t){t?e.dataset.modulated="true":delete e.dataset.modulated}function Xy(e,t){let n=Yo(t.taper,t.min,t.max,t.value);eh(e,t.modulated===!0);let a=Math.round(n*270);if(e.style.setProperty("--knob-turn",String(a)),t.bipolar){let o=typeof t.origin=="number"&&Number.isFinite(t.origin)?Math.round(Yo(t.taper,t.min,t.max,t.origin)*270):135;e.style.setProperty("--knob-from",String(Math.min(a,o))),e.style.setProperty("--knob-to",String(Math.max(a,o)))}e.setAttribute("role","slider"),e.setAttribute("aria-valuemin",String(t.min)),e.setAttribute("aria-valuemax",String(t.max)),e.setAttribute("aria-valuenow",String(t.value)),e.setAttribute("aria-valuetext",yd(t)),e.setAttribute("aria-label",t.ariaLabel??t.label),e.title=`${t.ariaLabel??t.label}: ${yd(t)}`}function Qy(e,t){if(zi(e.taper,e.min,e.max))return Mp(e.taper,e.min,e.max,e.value,t.key,t.shiftKey,e.step);let n=e.max-e.min||1,a=typeof e.step=="number"&&e.step>0?e.step:n/100,o=t.shiftKey?a/10:a;return t.key==="Home"?e.min:t.key==="End"?e.max:t.key==="PageUp"?e.value+a*10:t.key==="PageDown"?e.value-a*10:t.key==="ArrowUp"||t.key==="ArrowRight"?e.value+o:t.key==="ArrowDown"||t.key==="ArrowLeft"?e.value-o:null}function Zy(e,t){let n=to(e.id,e.label);e.compact&&(n.dataset.ncCompact=""),e.bipolar&&(n.dataset.ncBipolar="");let a=document.createElement("button");a.type="button",a.className="nc-knob",a.dataset.ncId=e.id;let o=document.createElement("i");o.className="nc-knob-mark",a.append(o);let i=0,r=0;a.addEventListener("pointerdown",d=>{i=d.clientY;let u=t(a);r=u&&"value"in u?Number(u.value):0,a.setPointerCapture?.(d.pointerId),n.dataset.ncDragging="true"});let l=()=>delete n.dataset.ncDragging;a.addEventListener("pointerup",l),a.addEventListener("pointercancel",l),a.addEventListener("lostpointercapture",l),a.addEventListener("pointermove",d=>{if(a.hasPointerCapture&&!a.hasPointerCapture(d.pointerId))return;let u=t(a);if(u?.type!=="knob")return;if(zi(u.taper,u.min,u.max)){let m=Yo(u.taper,u.min,u.max,r)-(d.clientY-i)/120;u.onChange(xp(u.taper,u.min,u.max,m));return}let p=u.max-u.min||1,f=Math.min(u.max,Math.max(u.min,r-(d.clientY-i)*p/120));u.onChange(f)}),a.addEventListener("dblclick",()=>{let d=t(a);d?.type==="knob"&&typeof d.defaultValue=="number"&&d.onChange(d.defaultValue)}),a.addEventListener("keydown",d=>{let u=t(a);if(u?.type!=="knob")return;let p=Qy(u,d);p!==null&&(d.preventDefault(),u.onChange(Math.min(u.max,Math.max(u.min,p))))});let c=n.querySelector("[data-nc-readout]");return n.insertBefore(a,c),n.append(Pe()),wt(n,e),n}function Jy(e,t){let n=document.createElement("div"),a=e.options.length>0&&e.options.every(o=>typeof o.icon=="string");if(n.className=a?"nc-lsteps-shapes":"nc-choice-row",a&&(n.dataset.ncIcons=""),n.dataset.ncId=e.id,n.dataset.ncRow="",n.setAttribute("role","tablist"),n.setAttribute("aria-label",e.label),e.caption){let o=document.createElement("span");o.className="nc-label nc-choice-caption",o.setAttribute("aria-hidden","true"),o.textContent=e.caption,n.dataset.ncCaption="",n.append(o)}for(let o of e.options){let i=document.createElement("button");if(i.type="button",i.className=a?"nc-lsteps-shape":"nc-choice",i.dataset.ncChoice=o.value,i.setAttribute("role","tab"),a){let r=document.createElementNS(vd,"svg");r.setAttribute("class","nc-lsteps-ico"),r.setAttribute("viewBox",e.iconBox??"0 0 20 10"),r.setAttribute("aria-hidden","true"),r.setAttribute("focusable","false");let l=document.createElementNS(vd,"path");l.setAttribute("d",o.icon),r.append(l),i.append(r),i.setAttribute("aria-label",o.label),st(i,o.help)}else i.textContent=o.label;i.addEventListener("click",()=>{let r=t(n);r?.type==="choice"&&r.onChange(o.value)}),i.addEventListener("keydown",r=>{let l=[...n.querySelectorAll("[data-nc-choice]")],c=l.indexOf(i),d=c;if(r.key==="ArrowRight"||r.key==="ArrowDown")d=(c+1)%l.length;else if(r.key==="ArrowLeft"||r.key==="ArrowUp")d=(c-1+l.length)%l.length;else if(r.key==="Home")d=0;else if(r.key==="End")d=l.length-1;else return;let u=l[d];u instanceof HTMLButtonElement&&(r.preventDefault(),u.focus(),u.click())}),n.append(i)}return n.append(Pe()),th(n,e),n}function th(e,t){for(let n of e.querySelectorAll("[data-nc-choice]")){if(!(n instanceof HTMLButtonElement))continue;let a=n.dataset.ncChoice===t.value;n.setAttribute("aria-selected",a?"true":"false"),n.tabIndex=a?0:-1}}var vd="http://www.w3.org/2000/svg",ev=33,vl=new WeakMap,nh=e=>`${((Math.max(-1,Math.min(1,Number(e)||0))+1)*50).toFixed(2)}%`;function tv(e){let t=to(e.id,e.label);t.dataset.ncSlider="",t.dataset.ncPosition="",t.querySelector("label")?.removeAttribute("for");let n=document.createElement("div");n.setAttribute("role","img"),Object.assign(n.style,{gridArea:"range",position:"relative",height:"var(--nc-ui-slider-pitch)",display:"flex",alignItems:"center",gap:"var(--nc-ui-control-gap)"});let a=c=>{let d=document.createElement("span");return d.textContent=c,d.setAttribute("aria-hidden","true"),Object.assign(d.style,{fontFamily:"var(--nc-ui-font-readout)",fontSize:"var(--nc-ui-scale-size)",color:"var(--nc-ui-text-sub)"}),d},o=document.createElement("span");Object.assign(o.style,{position:"relative",flex:"1 1 auto",alignSelf:"stretch"});let i=c=>{let d=document.createElement("span");return Object.assign(d.style,{position:"absolute",top:"50%"},c),o.append(d),d};i({left:"0",right:"0",height:"var(--nc-ui-hairline)",background:"var(--nc-ui-slider-track)",transform:"translateY(-50%)"});let r=i({height:"var(--nc-ui-border-thick)",background:"var(--nc-ui-accent-tint)",transform:"translateY(-50%)"});i({left:"50%",width:"var(--nc-ui-hairline)",height:"var(--nc-ui-space-8)",background:"var(--nc-ui-text-sub)",transform:"translate(-50%, -50%)"});let l=i({width:"var(--nc-ui-space-8)",height:"var(--nc-ui-space-8)",borderRadius:"var(--nc-ui-radius-round)",background:"var(--nc-ui-accent)",boxShadow:"0 0 0 var(--nc-ui-space-3) var(--nc-ui-accent-faint)",transform:"translate(-50%, -50%)"});return l.dataset.ncDot="",n.append(a(e.ends?.[0]??"L"),o,a(e.ends?.[1]??"R")),t.insertBefore(n,t.querySelector("[data-nc-readout]")),t.append(Pe()),vl.set(t,{control:e,span:r,dot:l,shown:NaN,loop:0}),ah(t,e),t}function wd(e,t){let n=vl.get(e);if(!n||t===n.shown)return;n.shown=t,n.dot.style.left=nh(t);let a=e.querySelector("[data-nc-readout]"),o=n.control.text?n.control.text(t):pa(t);a&&(a.textContent=o),e.querySelector('[role="img"]')?.setAttribute("aria-label",`${n.control.label}: ${o}`)}function ah(e,t){let n=vl.get(e);if(!n)return;n.control=t;let[a,o]=t.range??[t.value,t.value];n.span.style.left=nh(Math.min(a,o)),n.span.style.width=`${((Math.min(1,Math.max(a,o))-Math.max(-1,Math.min(a,o)))*50).toFixed(2)}%`,n.shown=NaN,wd(e,t.read?.()??t.value);let i=e.ownerDocument?.defaultView;if(n.loop||!t.read||!i?.requestAnimationFrame)return;let r=0,l=c=>{n.loop=0,!(!e.isConnected||!n.control.read)&&(c-r>=ev&&(r=c,wd(e,n.control.read()??n.control.value)),n.loop=i.requestAnimationFrame(l))};n.loop=i.requestAnimationFrame(l)}function nv(e,t){let n=document.createElement("div");n.className="nc-slot-row",n.dataset.ncRow="",n.dataset.ncId=e.id;let a=document.createElement("div");a.className="nc-snap-row",a.setAttribute("role","group"),a.setAttribute("aria-label","Snapshots");for(let u=0;u<e.slots.length;u++){let p=e.slots[u],f=document.createElement("span");f.className="nc-snap-wrap";let m=document.createElement("button");m.type="button",m.className="nc-snap",m.dataset.ncSlot=String(u),m.textContent=p.label,m.title="Recall. Long-press to save or clear. Shift-click saves. Option-click clears.",f.append(m,Et()),av(f,m,n,u,t),a.append(f)}let o=e.onSparkle?document.createElement("button"):null;o&&(o.type="button",o.className="nc-sparkle",o.setAttribute("aria-label","Surprise me"),o.innerHTML=Xp(),o.append(Et()),o.addEventListener("click",()=>{sh(n);let u=t(n);u?.type==="slotRow"&&u.onSparkle?.()}));let i=document.createElement("div");i.className="nc-field nc-morph-field",i.dataset.ncSlider="";let r=document.createElement("span");r.className="nc-label",r.textContent="Morph";let l=document.createElement("input");l.type="range",l.className="nc-range nc-morph",l.min="0",l.max="4",l.step="0.01",l.setAttribute("aria-label","Morph time"),l.addEventListener("input",()=>{let u=t(n);u?.type==="slotRow"&&u.onMorph(Number(l.value))});let c=document.createElement("span");c.className="nc-readout nc-morph-readout",c.dataset.ncMorph="",i.append(r,c,l);let d=document.createElement("div");return d.className="nc-slot-line",d.append(a,...o?[o]:[]),n.append(d,i,Pe()),oh(n,t),ih(n,e),n}function kd(e,t,n,a){let o=n(e);if(o?.type!=="slotRow")return;Ta(e);let i=a.shiftKey?"store":a.altKey?"clear":"recall";o.onSlot(t,i)}function av(e,t,n,a,o){let i=0,r=0,l=0,c=!1,d=!1,u=!1,p=!1,f=()=>{window.clearTimeout(i),i=0},m=y=>{let v=y.clientX-r,w=y.clientY-l;v*v+w*w>md*md&&(c=!0,f())},g=()=>{p&&(p=!1,window.removeEventListener("pointermove",m),window.removeEventListener("pointerup",b),window.removeEventListener("pointercancel",h))},b=y=>{let v=i!==0&&!c&&!d;f(),g(),v&&(u=!0,kd(n,a,o,y))},h=()=>{c=!0,f(),g()};e.addEventListener("pointerdown",y=>{y.button===0&&(g(),d=!1,c=!1,u=!1,r=y.clientX,l=y.clientY,f(),i=window.setTimeout(()=>{i=0,!c&&(d=!0,ov(n,t,a,o))},By),p=!0,window.addEventListener("pointermove",m),window.addEventListener("pointerup",b),window.addEventListener("pointercancel",h))}),e.addEventListener("contextmenu",y=>y.preventDefault()),e.addEventListener("click",y=>{if(u||d||c){u=!1,d=!1,c=!1;return}kd(n,a,o,y)})}function oh(e,t){if(e.querySelector(".nc-slot-menu"))return;let n=document.createElement("div");n.className="nc-slot-menu",n.hidden=!0,n.setAttribute("role","menu"),n.setAttribute("aria-label","Slot");let a=xd("Save","store"),o=xd("Clear","clear");n.append(a,o);let i=document.createElement("div");i.className="nc-slot-scrim",i.hidden=!0,i.setAttribute("aria-hidden","true"),i.addEventListener("pointerdown",r=>{r.preventDefault(),r.stopPropagation(),Ta(e)}),i.addEventListener("click",r=>r.stopPropagation()),e.append(i,n),n.addEventListener("click",r=>{let l=r.target;if(!(l instanceof HTMLButtonElement))return;let c=t(e);if(c?.type!=="slotRow")return;let d=Number(n.dataset.ncIndex);l.dataset.ncSlotOp==="store"?(c.onSlot(d,"store"),Ta(e)):l.dataset.ncSlotOp==="clear"&&(c.onSlot(d,"clear"),Ta(e))}),e.addEventListener("keydown",r=>{r.key==="Escape"&&Ta(e)})}function xd(e,t){let n=document.createElement("button");return n.type="button",n.className="nc-menu-btn",n.dataset.ncSlotOp=t,n.setAttribute("role","menuitem"),n.textContent=e,n}function ov(e,t,n,a){oh(e,a);let o=e.querySelector(".nc-slot-menu");if(!(o instanceof HTMLElement))return;let i=e.querySelector(".nc-slot-scrim");i instanceof HTMLElement&&(i.hidden=!1),o.hidden=!1,o.dataset.ncIndex=String(n);let r=e.getBoundingClientRect(),l=t.getBoundingClientRect();o.style.left=`${l.left-r.left}px`,o.style.top=`${l.bottom-r.top}px`,o.querySelector("button")?.focus()}function Ta(e){let t=e.querySelector(".nc-slot-menu"),n=e.querySelector(".nc-slot-scrim");t instanceof HTMLElement&&(t.hidden=!0),n instanceof HTMLElement&&(n.hidden=!0)}function ih(e,t){for(let o of e.querySelectorAll("[data-nc-slot]")){if(!(o instanceof HTMLButtonElement))continue;let i=Number(o.dataset.ncSlot),r=t.slots[i];if(!r)continue;o.textContent=r.label,r.filled?o.dataset.filled="true":delete o.dataset.filled,r.active?o.dataset.active="true":delete o.dataset.active,r.edited?o.dataset.edited="true":delete o.dataset.edited,r.queued?o.dataset.queued="true":delete o.dataset.queued,r.queued&&r.pulse?o.dataset.pulse="true":delete o.dataset.pulse;let l=[r.filled?"saved":"empty",r.active?"playing":"",r.edited?"edited":"",r.queued?"queued, tap again to switch now":""];o.setAttribute("aria-label",[r.label,...l.filter(Boolean)].join(", "))}let n=e.querySelector(".nc-morph");n instanceof HTMLInputElement&&document.activeElement!==n&&(n.value=String(t.morph));let a=e.querySelector("[data-nc-morph]");a&&(a.textContent=t.morphText)}function sh(e){let t=e.dataset.ncLastFill||null,n=Vb(t);e.dataset.ncLastFill=n;let a=Gb(n);if(a)for(let[o,i]of Object.entries(a))e.style.setProperty(o,i)}function iv(e,t){let n=document.createElement("button");n.type="button",n.className="nc-fill",n.dataset.ncFill="",n.textContent="Fill",n.title="Hold for a fill",n.setAttribute("aria-pressed","false");let a=!1,o=i=>{if(a===i)return;a=i,n.setAttribute("aria-pressed",i?"true":"false");let r=t(e);r?.type==="stepGrid"&&r.onFill?.(i)};n.addEventListener("pointerdown",i=>{i.button===0&&(i.preventDefault(),n.setPointerCapture?.(i.pointerId),o(!0))});for(let i of["pointerup","pointercancel","lostpointercapture","blur"])n.addEventListener(i,()=>o(!1));return n.addEventListener("keydown",i=>{i.key!==" "&&i.key!=="Enter"||(i.preventDefault(),i.repeat||o(!0))}),n.addEventListener("keyup",i=>{i.key!==" "&&i.key!=="Enter"||(i.preventDefault(),o(!1))}),n.addEventListener("contextmenu",i=>i.preventDefault()),n}function sv(e,t){let n=document.createElement("div");n.className="nc-section",n.dataset.ncId=e.id;let a=document.createElement("div");a.className="nc-seg",a.setAttribute("role","radiogroup"),a.setAttribute("aria-label","Step tool");let o=h=>{let y=document.createElement("button");return y.type="button",y.setAttribute("role","radio"),y.textContent=h,a.append(y),y},i=o("Note"),r=o("Accent");r.dataset.ncAccentMode="";let l=h=>{for(let y of[i,r]){let v=y===h;y.setAttribute("aria-checked",v?"true":"false"),y.tabIndex=v?0:-1}};l(i);for(let h of[i,r])h.addEventListener("click",()=>l(h));a.addEventListener("keydown",h=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(h.key))return;h.preventDefault();let y=r.getAttribute("aria-checked")==="true"?i:r;l(y),y.focus()});let c=document.createElement("div");if(c.className="nc-step-tools",c.append(a),e.onFill&&c.append(iv(n,t)),e.onClear){let h=document.createElement("button");h.type="button",h.className="nc-fill nc-clear",h.dataset.ncClear="",h.textContent=e.clearLabel??"Clear",h.title="Clear every step (Undo takes it back)",h.addEventListener("click",()=>{let y=t(n);y?.type==="stepGrid"&&y.onClear?.()}),c.append(h)}n.append(c);for(let h of e.rows){let y=document.createElement("div");y.className="nc-row",y.dataset.ncRow="";let v=document.createElement("button");v.type="button",v.className="nc-name",v.textContent=h.label,v.setAttribute("aria-label",`Select ${h.label}`),h.lane&&(v.dataset.ncLane=String((h.lane-1)%4+1));let w=!1,A=0;v.addEventListener("pointerdown",k=>{w=!1,!(k.pointerType==="mouse"||k.button!==0)&&(A=window.setTimeout(()=>{let M=t(n);M?.type!=="stepGrid"||!M.selectedRows||(w=!0,M.onSelectRow?.(M.rows.findIndex(S=>S.id===h.id),!0))},Vy))});for(let k of["pointerup","pointercancel","pointerleave"])v.addEventListener(k,()=>window.clearTimeout(A));v.addEventListener("contextmenu",k=>{w&&k.preventDefault()}),v.addEventListener("click",k=>{let M=t(n);if(M?.type!=="stepGrid")return;if(w){w=!1;return}let S=M.rows.findIndex(R=>R.id===h.id),N=!!M.selectedRows&&(k.shiftKey||k.metaKey||k.ctrlKey);M.onSelectRow?.(S,N)}),v.addEventListener("keydown",k=>rv(n,v,k));let L=[];for(let k of["mute","solo"]){if(!(k==="mute"?e.onMute:e.onSolo))continue;let M=document.createElement("span");M.className="nc-ms-wrap";let S=document.createElement("button");S.type="button",S.className="nc-ms",S.dataset.ncMs=k,S.textContent=k==="mute"?"M":"S",S.setAttribute("aria-label",`${k==="mute"?"Mute":"Solo"} ${h.label}`),M.append(S,Et()),M.addEventListener("click",()=>{let N=t(n);if(N?.type!=="stepGrid")return;let R=N.rows.findIndex(V=>V.id===h.id);(k==="mute"?N.onMute:N.onSolo)?.(R)}),L.push(M)}let x=document.createElement("div");x.className="nc-steps";for(let k=0;k<h.steps.length;k++){let M=document.createElement("span");M.className="nc-step-wrap";let S=document.createElement("button");S.type="button",S.className="nc-step",S.dataset.ncStep=`${h.id}:${k}`,S.setAttribute("aria-label",`${h.label} step ${k+1}`),M.append(S,Et()),M.addEventListener("click",N=>{let R=t(n);if(R?.type!=="stepGrid")return;let V=R.rows.findIndex(O=>O.id===h.id),B=r.getAttribute("aria-checked")==="true";R.onToggle(V,k,N.shiftKey||B)}),x.append(M)}if(e.onLength&&x.append(lv(n,x,h,t)),y.append(...L,v,x),e.onDice){let k=document.createElement("button");k.type="button",k.className="nc-sparkle nc-row-dice",k.dataset.ncDice=h.id,k.setAttribute("aria-label",`Re-roll ${h.label}`),k.title=`Re-roll ${h.label}: new steps for this lane (Undo takes it back)`,k.innerHTML=gd(),k.append(Et()),k.addEventListener("click",()=>{let M=t(n);M?.type==="stepGrid"&&M.onDice?.(M.rows.findIndex(S=>S.id===h.id))}),y.append(k)}y.addEventListener("click",k=>{if(k.target!==y)return;let M=t(n);M?.type==="stepGrid"&&M.onSelectRow?.(M.rows.findIndex(S=>S.id===h.id))}),$d(n,x,".nc-step-wrap",t,r,()=>h.id),n.append(y)}let d=document.createElement("div");d.className="nc-pads-head";let u=(h,y,v)=>{let w=document.createElement("button");return w.type="button",w.className=h,w.textContent=y,v&&w.setAttribute("aria-label",v),w},p=u("nc-pads-step","‹","Previous lane"),f=u("nc-pads-step","›","Next lane"),m=document.createElement(e.onLength?"button":"span");m.className="nc-pads-label",m.setAttribute("aria-live","polite"),e.onLength&&(m.type="button",m.dataset.ncLenToggle="",m.addEventListener("click",()=>{let h=t(n);h?.type==="stepGrid"&&(n.dataset.ncLenMode==="true"?delete n.dataset.ncLenMode:n.dataset.ncLenMode="true",fr(n,h))}));for(let[h,y]of[[p,-1],[f,1]])h.addEventListener("click",()=>{let v=t(n);if(v?.type!=="stepGrid"||v.rows.length===0)return;let w=v.rows.length;v.onSelectRow?.(((vo(v)+y)%w+w)%w)});if(d.append(p,m,f),e.onDice){let h=u("nc-pads-step nc-pads-dice","","Re-roll lane");h.dataset.ncPadsDice="",h.innerHTML=gd(),h.addEventListener("click",()=>{let y=t(n);if(y?.type!=="stepGrid")return;let v=vo(y);v>=0&&y.onDice?.(v)}),d.append(h)}if(e.transport){let h=u("nc-pads-play","Play");h.dataset.ncPadsPlay="",h.addEventListener("click",()=>{let y=t(n);y?.type==="stepGrid"&&y.transport?.onToggle()}),d.append(h)}n.append(d);let g=document.createElement("div");g.className="nc-pads",g.setAttribute("role","group");let b=Math.max(0,...e.rows.map(h=>h.steps.length));for(let h=0;h<b;h++){let y=document.createElement("button");y.type="button",y.className="nc-pad",y.dataset.ncPad=String(h),y.textContent=String(h+1),y.addEventListener("click",v=>{let w=t(n);if(w?.type!=="stepGrid")return;let A=vo(w);if(A<0)return;if(n.dataset.ncLenMode==="true"){w.onLength?.(A,h+1);return}let L=r.getAttribute("aria-checked")==="true";w.onToggle(A,h,v.shiftKey||L)}),g.append(y)}return $d(n,g,".nc-pad",t,r,()=>{let h=t(n);return h?.type==="stepGrid"?h.rows[vo(h)]?.id:void 0}),n.append(g),n.append(Pe()),fr(n,e),n}function vo(e){let t=e.rows.findIndex(n=>n.id===e.selectedRow);return t>=0?t:e.rows.length>0?0:-1}function $d(e,t,n,a,o,i){let r="on",l=!0,c=-1,d=(u,p)=>{let f=u.rows[c]?.steps[p];!f||p>=u.rows[c].length||(u.onSet?u.onSet(c,p,r,l):!!f[r]!==l&&u.onToggle(c,p,r==="accent"))};Ey(t,n,u=>{let p=a(e);if(p?.type==="stepGrid"){if(e.dataset.ncLenMode==="true"&&t.classList.contains("nc-pads")){if(u.kind!=="paint")return;let f=p.rows.findIndex(m=>m.id===i());f>=0&&p.rows[f].length!==u.pad+1&&p.onLength?.(f,u.pad+1);return}if(u.kind==="paint"){if(u.phase==="start"){let f=i();c=p.rows.findIndex(g=>g.id===f);let m=p.rows[c]?.steps[u.pad];if(!m)return;r=o.getAttribute("aria-checked")==="true"?"accent":"on",l=!m[r]}d(p,u.pad)}else if(u.kind==="long"){let f=i(),m=p.rows.findIndex(b=>b.id===f),g=t.querySelectorAll(n)[u.pad];m>=0&&g instanceof HTMLElement&&p.onLongPress?.(m,u.pad,g)}}})}function rv(e,t,n){if(n.key!=="ArrowDown"&&n.key!=="ArrowUp"&&n.key!=="Home"&&n.key!=="End")return;let a=[...e.querySelectorAll(".nc-name")],o=a.indexOf(t),i=o;n.key==="ArrowDown"?i=o+1:n.key==="ArrowUp"?i=o-1:n.key==="Home"?i=0:i=a.length-1;let r=a[i];!(r instanceof HTMLElement)||r===t||(n.preventDefault(),r.focus(),r.click())}function lv(e,t,n,a){let o=document.createElement("button");o.type="button",o.className="nc-len-handle",o.dataset.ncLen=n.id,o.setAttribute("role","slider"),o.setAttribute("aria-valuemin","1"),o.setAttribute("aria-valuemax",String(n.steps.length)),o.append(Et());let i=d=>{let u=a(e);if(u?.type!=="stepGrid")return;let p=u.rows.findIndex(g=>g.id===n.id),f=u.rows[p];if(!f)return;let m=Math.max(1,Math.min(f.steps.length,d));m!==f.length&&u.onLength?.(p,m)},r=d=>{let u=[...t.querySelectorAll(".nc-step")],p=1;return u.forEach((f,m)=>{let g=f.getBoundingClientRect();g.width>0&&d>=g.left+g.width/2&&(p=m+1)}),p},l=d=>i(r(d.clientX)),c=()=>{window.removeEventListener("pointermove",l),window.removeEventListener("pointerup",c),window.removeEventListener("pointercancel",c),delete o.dataset.dragging};return o.addEventListener("pointerdown",d=>{d.button===0&&(d.preventDefault(),o.dataset.dragging="true",window.addEventListener("pointermove",l),window.addEventListener("pointerup",c),window.addEventListener("pointercancel",c))}),o.addEventListener("keydown",d=>{let u=a(e);if(u?.type!=="stepGrid")return;let p=u.rows.find(m=>m.id===n.id);if(!p)return;let f={ArrowLeft:p.length-1,ArrowDown:p.length-1,ArrowRight:p.length+1,ArrowUp:p.length+1,Home:1,End:p.steps.length};d.key in f&&(d.preventDefault(),i(f[d.key]))}),o}var xs=new WeakMap,wo=new WeakMap;function cv(e){return e?(wo.has(e)||(wo.set(e,Gs(e)),hp(t=>{wo.set(e,t);for(let n of e.querySelectorAll("[data-nc-velocity]"))hr(n,Number(n.getAttribute("data-nc-velocity")))},e)),wo.get(e)):"light"}function hr(e,t){let n=typeof t=="number"&&Number.isFinite(t)?t:null,a=n===null?null:cv(e.ownerDocument),o=n===null?null:`${a} ${n}`;if(!(xs.has(e)&&xs.get(e)===o)){if(xs.set(e,o),n===null){for(let i of Object.keys(Kc(1)))e.style.removeProperty(i);e.removeAttribute("data-nc-velocity");return}e.setAttribute("data-nc-velocity",String(n));for(let[i,r]of Object.entries(Kc(n,Gc[a]??Gc.light)))e.style.setProperty(i,r)}}function Md(e,t){let n=typeof t?.mark=="string"?t.mark.trim().slice(0,2):"";n?e.dataset.ncMark!==n&&(e.dataset.ncMark=n):"ncMark"in e.dataset&&delete e.dataset.ncMark}function fr(e,t){let n=t.rows.some(u=>u.solo),a=e.querySelector("[data-nc-clear]");a&&a.textContent!==(t.clearLabel??"Clear")&&(a.textContent=t.clearLabel??"Clear");let o=e.querySelector(".nc-pads"),i=t.rows.find(u=>u.id===t.selectedRow)??t.rows[0],r=e.querySelector(".nc-pads-label"),l=e.dataset.ncLenMode==="true"&&!!t.onLength;r instanceof HTMLElement&&i&&(r.textContent=l?`${i.label} · ${i.length}`:i.label,t.onLength&&(r.setAttribute("aria-pressed",l?"true":"false"),r.setAttribute("aria-label",l?`${i.label} length ${i.length} steps: tap or drag the pads to set the end, tap here when done`:`${i.label}, ${i.length} steps: tap to set the length`)));let c=e.querySelector("[data-nc-pads-dice]");c instanceof HTMLElement&&i&&(c.setAttribute("aria-label",`Re-roll ${i.label}`),c.title=`Re-roll ${i.label}: new steps for this lane (Undo takes it back)`);let d=e.querySelector("[data-nc-pads-play]");if(d instanceof HTMLElement){let u=!!t.transport?.playing,p=t.transport?.label??(u?"Stop":"Play");d.textContent!==p&&(d.textContent=p),d.setAttribute("aria-pressed",u?"true":"false");let f=t.transport?.ariaLabel;f?d.setAttribute("aria-label",f):d.removeAttribute("aria-label")}if(o instanceof HTMLElement&&i){o.setAttribute("aria-label",`${i.label} steps`),i.lane&&(o.dataset.ncLane=String((i.lane-1)%4+1)),i.mute||n&&!i.solo?o.dataset.silent="true":delete o.dataset.silent;let u=i.length>0?(t.playhead%i.length+i.length)%i.length:-1;for(let p of o.querySelectorAll("[data-nc-pad]")){let f=Number(p.getAttribute("data-nc-pad")),m=i.steps[f];p instanceof HTMLButtonElement&&(p.hidden=!m||!l&&f>=i.length,l&&f>=i.length?p.dataset.out="true":delete p.dataset.out,l&&f===i.length-1?p.dataset.end="true":delete p.dataset.end,p.setAttribute("aria-label",`${i.label} step ${f+1}${m?.markLabel?`, ${m.markLabel}`:""}`),Md(p,m),p.setAttribute("aria-pressed",m?.on?"true":"false"),m?.accent?p.dataset.accent="true":delete p.dataset.accent,m?.dim?p.dataset.dim="true":delete p.dataset.dim,hr(p,m?.velocity),t.playhead>=0&&f===u?p.dataset.playhead="true":delete p.dataset.playhead)}}for(let u of t.rows){for(let m=0;m<u.steps.length;m++){let g=u.steps[m],b=e.querySelector(`[data-nc-step="${u.id}:${m}"]`);if(!(b instanceof HTMLButtonElement))continue;let h=b.closest(".nc-row");if(h instanceof HTMLElement){t.selectedRow===u.id?h.dataset.selected="true":delete h.dataset.selected;let A=t.selectedRow!==u.id&&(t.selectedRows??[]).includes(u.id);A?h.dataset.picked="true":delete h.dataset.picked;let L=h.querySelector(".nc-name");L instanceof HTMLElement&&(L.setAttribute("aria-pressed",t.selectedRow===u.id||A?"true":"false"),L.textContent!==u.label&&(L.textContent=u.label,L.setAttribute("aria-label",`Select ${u.label}`))),u.mute||n&&!u.solo?h.dataset.silent="true":delete h.dataset.silent;for(let x of h.querySelectorAll("[data-nc-ms]")){let k=x.getAttribute("data-nc-ms")==="mute"?u.mute:u.solo;x.setAttribute("aria-pressed",k?"true":"false")}}b.setAttribute("aria-pressed",g.on?"true":"false");let y=`${u.label} step ${m+1}${g.markLabel?`, ${g.markLabel}`:""}`;b.getAttribute("aria-label")!==y&&b.setAttribute("aria-label",y),Md(b,g),g.accent?b.dataset.accent="true":delete b.dataset.accent,g.dim?b.dataset.dim="true":delete b.dataset.dim,m%4===0?b.dataset.bar="true":delete b.dataset.bar,typeof g.velocity=="number"?(b.dataset.velocity="true",b.style.setProperty("--level",`${Math.round(Math.max(0,Math.min(1,g.velocity))*100)}%`)):(delete b.dataset.velocity,b.style.removeProperty("--level")),hr(b,g.velocity);let v=t.playhead>=0&&u.length>0?(t.playhead%u.length+u.length)%u.length:-1;m===v?b.dataset.playhead="true":delete b.dataset.playhead;let w=!!t.onLength&&t.selectedRow===u.id;b.hidden=m>=u.length&&!w,m>=u.length&&w?b.dataset.out="true":delete b.dataset.out}let p=e.querySelector(`[data-nc-len="${u.id}"]`),f=e.querySelector(`[data-nc-step="${u.id}:${Math.max(0,u.length-1)}"]`)?.closest(".nc-step-wrap");if(p instanceof HTMLElement&&f&&f.nextElementSibling!==p){let m=document.activeElement===p;f.after(p),m&&p.focus()}p instanceof HTMLElement&&(p.setAttribute("aria-valuenow",String(u.length)),p.setAttribute("aria-label",`${u.label} length, ${u.length} steps`),p.title=`${u.label}: drag to set the length (${u.length} steps)`)}}function dv(e){let t=document.createElement("div");t.className="nc-field",t.dataset.ncId=e.id;let n=document.createElement("span");n.className="nc-label",n.textContent=e.label;let a=document.createElement("canvas");return a.className="nc-canvas",a.dataset.ncId=e.id,a.dataset.ncPaint=e.paint,e.bare&&(t.dataset.ncBare=""),t.append(n,a,Pe()),rh(t,a,e),t}var uv=33,Ad=new WeakMap;function rh(e,t,n){let a=Ad.get(e);a||(a={control:n,loop:0,shown:NaN},Ad.set(e,a)),a.control=n,a.shown=NaN;let o=e.ownerDocument?.defaultView;if(a.loop||n.paint!=="filter"||!n.live||!n.swing||!o?.requestAnimationFrame)return;let i=0,r=l=>{a.loop=0;let c=a.control;if(!(!e.isConnected||!c.live||!c.swing)){if(l-i>=uv){i=l;let d=c.live()??c.hz;d!==a.shown&&(a.shown=d,cl(t,c))}a.loop=o.requestAnimationFrame(r)}};a.loop=o.requestAnimationFrame(r)}function pv(e,t){let n=document.createElement("div");n.className="nc-strip",n.dataset.ncId=e.id,n.setAttribute("role","group"),n.setAttribute("aria-label",e.label),e.master&&(n.dataset.ncMaster="");let a=document.createElement("div");a.className="nc-strip-hd";let o=document.createElement("span");o.className="nc-strip-name",o.dataset.ncStripName="";let i=!e.master&&typeof e.onFold=="function",r=null;i&&(n.dataset.ncFoldable="",r=fh(),r.dataset.ncStripHide="",r.addEventListener("click",()=>{let w=t(n);w?.type==="strip"&&(w.onFold?.(w.folded!==!0),document.activeElement!==r&&r.focus())})),a.append(o);let l=null;if(!e.master&&typeof e.onMove=="function"){l=document.createElement("button"),l.type="button",l.className="nc-strip-grip",l.dataset.ncStripGrip="",l.setAttribute("aria-keyshortcuts","Alt+ArrowLeft Alt+ArrowRight");let w=document.createElement("span");w.className="nc-strip-grip-dots",w.setAttribute("aria-hidden","true"),l.append(w),l.addEventListener("keydown",A=>{if(A.key!=="ArrowLeft"&&A.key!=="ArrowRight"||A.ctrlKey||A.metaKey||A.shiftKey)return;let L=t(n);L?.type==="strip"&&(A.preventDefault(),L.onMove?.(A.key==="ArrowLeft"?-1:1))})}if(l&&typeof e.onShade=="function"&&(l.setAttribute("aria-haspopup","dialog"),l.addEventListener("click",()=>Td(n,l,t))),!e.master&&typeof e.onShade=="function"&&a.addEventListener("contextmenu",w=>{w.pointerType==="touch"||w.pointerType==="pen"||w.target instanceof Element&&w.target.closest("input, .nc-strip-remove")||(w.preventDefault(),Td(n,a,t,{x:w.clientX,y:w.clientY}))}),e.onRemove){let w=document.createElement("button");w.type="button",w.className="nc-strip-remove",w.dataset.ncStripRemove="",w.textContent="×",w.addEventListener("click",()=>{let A=t(n);A?.type==="strip"&&A.onRemove?.(w)}),a.append(w)}let c=document.createElement("div");if(c.className="nc-strip-hacks",e.onHacks){let w=document.createElement("span");w.className="nc-hacks-wrap";let A=document.createElement("button");A.type="button",A.className="nc-hacks",A.dataset.ncHacks="",w.append(A,Et()),w.addEventListener("click",()=>{let L=t(n);L?.type==="strip"&&L.onHacks?.()}),c.append(w)}let d=document.createElement("div");if(d.className="nc-strip-ms",e.onSendsView){let w=document.createElement("span");w.className="nc-hacks-wrap nc-sends-view-wrap";let A=document.createElement("button");A.type="button",A.className="nc-hacks nc-sends-view",A.dataset.ncSendsView="",w.append(A,Et()),w.addEventListener("click",()=>{let L=t(n);L?.type==="strip"&&L.onSendsView?.()}),d.append(w)}for(let w of["mute","solo"]){if(!(w==="mute"?e.onMute:e.onSolo))continue;let A=document.createElement("span");A.className="nc-ms-wrap";let L=document.createElement("button");L.type="button",L.className="nc-ms",L.dataset.ncMs=w,L.textContent=w==="mute"?"M":"S",A.append(L,Et()),A.addEventListener("click",()=>{let x=t(n);x?.type==="strip"&&(w==="mute"?x.onMute:x.onSolo)?.()}),d.append(A)}let u=document.createElement("div");u.className="nc-strip-sends";for(let w of e.sends??[])u.append(Tn({...w,type:"knob",compact:!0},t));let p=document.createElement("div");p.className="nc-strip-pan",e.pan&&p.append(Tn(wl(e),t));let f=document.createElement("div");f.className="nc-strip-body";let m=document.createElement("span");m.className="nc-scale",m.setAttribute("aria-hidden","true");for(let w of e.ticks??[]){let A=document.createElement("span");A.className="nc-scale-tick",A.style.setProperty("--tick-pos",String(w.value)),A.textContent=w.label,m.append(A)}let g=u0({label:`${e.label} level`,value:e.value,step:e.step,valueText:e.valueText,onChange:w=>{let A=t(n);A?.type==="strip"&&A.onChange(w)},onReset:()=>{let w=t(n);w?.type==="strip"&&Ed(w)}}),b=b0({channels:e.channels===2?2:1,label:e.label,onClear:()=>{let w=t(n);w?.type==="strip"&&w.onClipClear?.()}});if(f.append(m,g.el,b.el),i){let w=document.createElement("button");w.type="button",w.className="nc-ui-fx-fold nc-strip-fold",w.dataset.ncStripFold="",w.setAttribute("aria-expanded","false");let A=document.createElement("span");A.className="nc-strip-fold-cap",A.setAttribute("aria-hidden","true");let L=document.createElement("span");L.className="nc-ui-fx-fold-name",L.dataset.ncStripFoldName="";let x=document.createElement("span");x.className="nc-strip-fold-pan",x.setAttribute("aria-hidden","true"),x.hidden=!e.pan,w.append(A,x,L),w.addEventListener("click",()=>{let k=t(n);if(k?.type!=="strip")return;k.onFold?.(!1);let M=n.querySelector("[data-nc-strip-hide]");M instanceof HTMLElement&&M.focus()}),f.prepend(w)}let h=document.createElement("button");h.type="button",h.className="nc-strip-db",h.dataset.ncReadout="";let y=0;h.addEventListener("click",w=>{let A=t(n);A?.type!=="strip"||!A.onTypeIn||(window.clearTimeout(y),w.detail===0?Sd(n,h,t):w.detail===1&&(y=window.setTimeout(()=>Sd(n,h,t),mv)))}),h.addEventListener("dblclick",()=>{window.clearTimeout(y);let w=t(n);w?.type==="strip"&&Ed(w)});let v=document.createElement("div");return v.className="nc-strip-trim",e.trim&&v.append(Tn(kl(e),t)),r&&n.append(r),l&&n.append(l),n.append(a,v,c,d,u,p,f,h,Pe()),dh(n,e),n}function wl(e){let t=e.pan;return{type:"knob",id:t.id,label:t.label??"L R",ariaLabel:t.ariaLabel??`${e.label} pan`,min:-1,max:1,step:t.step??.05,value:t.value,valueText:t.valueText??fv(t.value),defaultValue:0,compact:!0,bipolar:!0,help:t.help,onChange:n=>t.onChange(n)}}function kl(e){let t=e.trim,n=t.min??-12,a=t.max??24;return{type:"knob",id:t.id,label:t.label??"Trim",ariaLabel:t.ariaLabel??`${e.label} trim`,min:n,max:a,step:t.step??.5,value:t.value,valueText:t.valueText??hv(t.value),defaultValue:t.defaultValue??0,origin:0,compact:!0,bipolar:!0,help:t.help,onChange:o=>t.onChange(o)}}function hv(e){let t=Math.round((Number(e)||0)*10)/10;if(t===0)return"0 dB";let n=Number.isInteger(t)?String(Math.abs(t)):Math.abs(t).toFixed(1);return`${t>0?"+":"−"}${n} dB`}function fv(e){let t=Math.round(Math.min(1,Math.max(-1,e))*100);return t===0?"C":t<0?`L ${-t}`:`R ${t}`}var mv=250;function Sd(e,t,n){let a=n(e);if(a?.type!=="strip"||!a.onTypeIn||e.querySelector(".nc-strip-db-input"))return;let o=document.createElement("input");o.type="text",o.className="nc-strip-db-input",o.inputMode="decimal",o.spellcheck=!1,o.autocomplete="off",o.value=a.valueText??pa(a.value),o.setAttribute("aria-label",`${a.label} level in dB: type a value, Enter to set, Escape to cancel`),t.hidden=!0,t.after(o),o.focus(),o.select?.();let i=!1,r=l=>{if(i)return;i=!0;let c=o.value;if(o.remove(),t.hidden=!1,l){let d=n(e);d?.type==="strip"&&d.onTypeIn?.(c)}t.focus?.()};o.addEventListener("keydown",l=>{l.key==="Enter"?(l.preventDefault(),r(!0)):l.key==="Escape"&&(l.preventDefault(),r(!1))}),o.addEventListener("blur",()=>r(!1))}function gv(e,t){let n=document.createElement("div");n.className="nc-strip-add",n.dataset.ncId=e.id;let a=document.createElement("span");a.className="nc-strip-add-face",a.setAttribute("aria-hidden","true");let o=document.createElement("span");o.className="nc-strip-add-plus",o.textContent="+";let i=document.createElement("span");i.className="nc-strip-add-label",a.append(o,i);let r=document.createElement("select");return r.className="nc-strip-add-select",r.addEventListener("change",()=>{let l=t(n),c=r.value;ch(r),l?.type==="stripAdd"&&c&&l.onAdd(c)}),n.append(a,r,Pe()),lh(n,e),n}function lh(e,t){let n=e.querySelector(".nc-strip-add-label");n&&(n.textContent=t.label);let a=e.querySelector("select");if(!(a instanceof HTMLSelectElement))return;a.setAttribute("aria-label",t.ariaLabel??t.label);let o=[{value:"",label:t.ariaLabel??t.label,disabled:!0},...t.options],i=u=>u.parentElement?.tagName==="OPTGROUP"?u.parentElement.getAttribute("label"):"",r=[...a.querySelectorAll("option")].map(u=>`${u.value}|${u.textContent}|${u.disabled}|${i(u)}`).join(","),l=o.map(u=>`${u.value}|${u.label}|${u.disabled===!0}|${u.group??""}`).join(",");if(r===l)return;let c=u=>{let p=document.createElement("option");return p.value=u.value,p.textContent=u.label,p.disabled=u.disabled===!0,p},d=new Map;for(let u of o)u.group&&d.set(u.group,[...d.get(u.group)??[],u]);a.replaceChildren(...o.filter(u=>!u.group).map(c),...[...d].map(([u,p])=>{let f=document.createElement("optgroup");return f.setAttribute("label",u),f.append(...p.map(c)),f})),ch(a)}function ch(e){let t=e.options[0];t&&(t.selected=!0)}function Ed(e){e.onReset?e.onReset():typeof e.defaultValue=="number"&&e.onChange(e.defaultValue)}function dh(e,t){let n=e.querySelector("[data-nc-strip-name]");n&&n.textContent!==t.label&&(n.textContent=t.label);let a=e.querySelector("[data-nc-strip-remove]");a&&(a.setAttribute("aria-label",`Remove ${t.label}`),a.title=`Remove ${t.label}`),e.setAttribute("aria-label",t.label),e.toggleAttribute("data-nc-sends-hidden",t.sendsHidden===!0);let o=e.querySelector(".nc-fader"),i=o?p0(o):void 0;i&&(i.configure({step:t.step}),i.set(t.value),i.setText(t.valueText),i.setLabel(`${t.label} level`)),y0(e.querySelector(".nc-meter")??void 0)?.setLabel(t.label);let r=e.querySelector(".nc-strip-db");if(r instanceof HTMLElement){let g=t.valueText??pa(t.value);r.textContent!==g&&(r.textContent=g),r.setAttribute("aria-label",`${t.label} level ${g}`);let b=t.resetText?`Double-click: back to ${t.resetText}`:"Double-click to reset";r.title=t.onTypeIn?`Click to type a value. ${b}`:b}for(let g of e.querySelectorAll("[data-nc-ms]")){let b=g.getAttribute("data-nc-ms"),h=b==="mute"?t.mute===!0:t.solo===!0;g.setAttribute("aria-pressed",h?"true":"false"),g.setAttribute("aria-label",`${b==="mute"?"Mute":"Solo"} ${t.label}`)}let l=e.querySelector("[data-nc-hacks]");if(l){let g=t.hacksLabel??"Hacks";l.textContent!==g&&(l.textContent=g),l.setAttribute("aria-pressed",t.hacks===!0?"true":"false"),l.setAttribute("aria-label",`${g}: ${t.label}`),l.toggleAttribute("data-nc-empty",t.hacksEmpty===!0)}let c=e.querySelector("[data-nc-sends-view]");if(c){let g=t.sendsViewLabel??"Sends";c.textContent!==g&&(c.textContent=g),c.setAttribute("aria-pressed",t.sendsView===!0?"true":"false"),c.setAttribute("aria-label",`${g}: ${t.sendsView===!0?"hide":"show"} the send effects`),c.toggleAttribute("data-nc-empty",t.sendsViewEmpty===!0),st(c,t.sendsViewHelp)}let d=e.querySelector("[data-nc-strip-grip]");d instanceof HTMLElement&&(d.setAttribute("aria-label",`Move ${t.label}`),d.title=t.moveHelp??"Drag to move this channel");let u=uh(t);if(u?e.dataset.ncShade=String(u):delete e.dataset.ncShade,t.silent?e.dataset.silent="true":delete e.dataset.silent,delete e.dataset.ncIdentity,(t.trim||t.trimRow)&&!t.trimHidden?e.dataset.ncTrim="":delete e.dataset.ncTrim,t.trim){let g=e.querySelector(`.nc-strip-trim [data-nc-id="${aa(t.trim.id)}"]`);g&&wt(g,kl(t))}if(t.pan){e.style.setProperty("--nc-strip-pan",String(t.pan.value));let g=e.querySelector(`.nc-strip-pan [data-nc-id="${aa(t.pan.id)}"]`);g&&wt(g,wl(t))}let p=!t.master&&typeof t.onFold=="function"&&t.folded===!0;p?e.dataset.ncFolded="true":delete e.dataset.ncFolded;let f=e.querySelector("[data-nc-strip-hide]");f instanceof HTMLElement&&(mh(f,p,t.label),st(f,t.foldHelp));let m=e.querySelector("[data-nc-strip-fold]");if(m instanceof HTMLElement){m.hidden=!p,m.setAttribute("aria-label",`Expand ${t.label}`);let g=m.querySelector("[data-nc-strip-fold-name]");g&&g.textContent!==t.label&&(g.textContent=t.label),st(m,t.foldedHelp??t.foldHelp)}}function uh(e){let t=e?.shade;return!e?.master&&Number.isInteger(t)&&t>=1&&t<=ph?t:0}var ph=8,ko=null;function Td(e,t,n,a){ko?.();let o=n(e);if(o?.type!=="strip")return null;let i=e.ownerDocument,r=i.defaultView??globalThis,l=i.createElement("div");l.className="nc-strip-menu",l.dataset.ncStripMenu="",l.setAttribute("role","dialog"),l.setAttribute("aria-label",`${o.label}: shade and place`);let c=i.createElement("div");c.className="nc-strip-menu-title",c.id=`nc-strip-menu-title-${String(o.id).replace(/[^\w-]/g,"")}`,c.textContent="Shade";let d=i.createElement("div");d.className="nc-strip-menu-shades",d.setAttribute("role","radiogroup"),d.setAttribute("aria-labelledby",c.id);let u=uh(o),p=e.querySelector("[data-nc-strip-grip]")??t,f=(y=!1)=>{if(ko!==f)return;ko=null;let v=l.contains(i.activeElement);l.remove(),i.removeEventListener("keydown",g,!0),i.removeEventListener("pointerdown",b,!0),r.removeEventListener("resize",h),(y||v)&&p?.isConnected&&p.focus?.({preventScroll:!0})},m=[0,...Array.from({length:ph},(y,v)=>v+1)].map(y=>{let v=i.createElement("button");return v.type="button",v.setAttribute("role","radio"),v.setAttribute("aria-checked",y===u?"true":"false"),v.setAttribute("tabindex",y===u?"0":"-1"),v.dataset.ncShadeChoice=String(y),y===0?(v.textContent="Auto",v.setAttribute("aria-label","Auto: alternate light and dark"),v.title="Auto: alternate light and dark"):(v.textContent=String(y),v.setAttribute("aria-label",`Shade ${y}`),v.style.setProperty("--nc-swatch",`var(--nc-ui-strip-shade-${y})`)),v.addEventListener("click",()=>{let w=n(e);f(!0),w?.type==="strip"&&w.onShade?.(y===0?null:y)}),v});if(d.append(...m),d.addEventListener("keydown",y=>{let v=m.indexOf(i.activeElement);if(v<0)return;let w=-1;y.key==="ArrowRight"||y.key==="ArrowDown"?w=(v+1)%m.length:y.key==="ArrowLeft"||y.key==="ArrowUp"?w=(v-1+m.length)%m.length:y.key==="Home"?w=0:y.key==="End"&&(w=m.length-1),!(w<0)&&(y.preventDefault(),m[v].setAttribute("tabindex","-1"),m[w].setAttribute("tabindex","0"),m[w].focus())}),l.append(c,d),typeof o.onMove=="function"){let y=[...e.parentElement?.children??[]].filter(w=>w.classList?.contains("nc-strip")&&!w.hasAttribute("data-nc-master")),v=y.indexOf(e);for(let[w,A,L]of[[-1,"Move left","Alt ←"],[1,"Move right","Alt →"]]){let x=i.createElement("button");x.type="button",x.className="nc-strip-menu-item",x.dataset.ncStripMove=w<0?"left":"right";let k=i.createElement("span");k.textContent=A;let M=i.createElement("kbd");M.textContent=L,M.setAttribute("aria-hidden","true"),x.append(k,M),x.disabled=w<0?v<=0:v<0||v>=y.length-1,x.addEventListener("click",()=>{let S=n(e);f(!0),S?.type==="strip"&&S.onMove?.(w)}),l.append(x)}}i.body.append(l),(()=>{let y=t.getBoundingClientRect?.()??{bottom:0,right:0},v=l.offsetWidth,w=l.offsetHeight,A=r.innerWidth||i.documentElement.clientWidth||v,L=r.innerHeight||i.documentElement.clientHeight||w,x=a?a.x:y.right-v,k=a?a.y:y.bottom+4;x=Math.max(4,Math.min(x,A-v-4)),k+w>L-4&&(k=Math.max(4,(a?a.y:y.top)-w-4)),l.style.left=`${Math.round(x)}px`,l.style.top=`${Math.round(k)}px`})();let g=y=>{if(y.key==="Escape")y.preventDefault(),y.stopPropagation(),f(!0);else if(y.key==="Tab"&&l.contains(i.activeElement)){let v=[...l.querySelectorAll("button:not([disabled])")].filter(A=>A.getAttribute("tabindex")!=="-1"),w=(v.indexOf(i.activeElement)+(y.shiftKey?-1:1)+v.length)%v.length;y.preventDefault(),v[w]?.focus()}},b=y=>{l.contains(y.target)||f(!1)},h=()=>f(!1);return i.addEventListener("keydown",g,!0),i.addEventListener("pointerdown",b,!0),r.addEventListener("resize",h),ko=f,(m.find(y=>y.getAttribute("tabindex")==="0")??m[0]).focus({preventScroll:!0}),{el:l,close:()=>f(!1)}}var mr=typeof ResizeObserver=="function"?new ResizeObserver(bv):null;function bv(e){for(let t of e){if(!t.target.isConnected){mr.unobserve(t.target);continue}let n=t.target.parentElement;n?.classList.contains("nc-ui-fx")&&yv(n)}}function yv(e){let t=e.querySelector(":scope > :is(.nc-ui-fx-hd, .nc-ui-fx-name)"),n=e.querySelector(":scope > .nc-eq"),a=t instanceof HTMLElement?t.offsetHeight:0,o=n instanceof HTMLElement?n.offsetHeight:0,i=Number.parseFloat(getComputedStyle(e).rowGap)||0;e.style.setProperty("--nc-fx-hd-h",`${a}px`),e.style.setProperty("--nc-fx-pin-h",`${a+o+i}px`)}function vv(e){if(mr)for(let t of e.querySelectorAll(":scope > :is(.nc-ui-fx-hd, .nc-ui-fx-name, .nc-eq)"))mr.observe(t)}function wv(e,t){let n=document.createElement("div");n.className="nc-ui-fx",n.dataset.ncId=e.id,n.dataset.ncDepth=String(e.depth);let a=document.createElement("h3");a.className="nc-ui-fx-name",a.id=`${e.id}-name`,a.textContent=e.title;let o=typeof e.onFold=="function",i=!!e.meter,r=typeof e.onRemove=="function";if(e.on===void 0&&!o&&!ai(e)&&!i&&!r)n.append(a);else{let l=document.createElement("div");if(l.className="nc-ui-fx-hd",l.append(a),i&&l.append(bh(n,"head")),e.on!==void 0){let c=sl({checked:e.on,labelledBy:a.id,onChange:d=>{let u=t(c.el);u?.type==="fx"&&u.onToggle?.(d)}});c.el.dataset.ncFxSwitch="",l.append(c.el)}o&&l.append(xv(n,t)),ai(e)&&l.append(Sv(n,t)),r&&l.append(Ev(t)),n.append(l)}if(o&&n.prepend($v(n,t)),i&&yh(n,e),i&&e.gauge){let l=wy(n.ownerDocument);st(l,e.gauge.help),n.append(l),vh(n,e,t)}for(let l of e.controls)n.append(Tn(l,t));if(e.more?.length){let l=document.createElement("details");l.className="nc-ui-more";let c=document.createElement("summary");c.textContent=e.moreLabel??"More",l.append(c);for(let d of e.more)l.append(Tn(d,t));n.append(l)}return n.append(Pe()),wh(n,e),vv(n),n}var kv=e=>typeof e.getClientRects=="function"?e.getClientRects().length>0:!e.hidden;function hh(e){let t=e.querySelector(":scope > [data-nc-fx-fold]"),n=e.querySelector("[data-nc-fx-hide]"),a=e.dataset.ncFolded==="true"&&t&&kv(t)?t:n;a instanceof HTMLElement&&document.activeElement!==a&&a.focus()}function xv(e,t){let n=fh();return n.dataset.ncFxHide="",n.addEventListener("click",()=>{let a=t(n);a?.type==="fx"&&(a.onFold?.(a.folded!==!0),hh(e))}),n}function fh(){let e=document.createElement("button");e.type="button",e.className="nc-fold-toggle";let t=document.createElement("span");return t.className="nc-fold-tri",t.setAttribute("aria-hidden","true"),e.append(t),e}function mh(e,t,n){e.setAttribute("aria-expanded",t?"false":"true"),e.setAttribute("aria-label",`${t?"Expand":"Minimize"} ${n}`),e.title=t?"Expand":"Minimize"}function $v(e,t){let n=document.createElement("button");n.type="button",n.className="nc-ui-fx-fold",n.dataset.ncFxFold="",n.setAttribute("aria-expanded","false");let a=document.createElement("span");a.className="nc-ui-fx-fold-state",a.dataset.ncFxFoldState="";let o=document.createElement("span");o.className="nc-ui-fx-fold-name",o.dataset.ncFxFoldName="";let i=document.createElement("span");return i.className="nc-fold-tri",i.setAttribute("aria-hidden","true"),n.append(i,a,o),e.querySelector(':scope > .nc-ui-fx-hd > [data-nc-fx-level="head"]')&&n.append(bh(e,"fold")),n.addEventListener("click",()=>{let r=t(n);if(r?.type==="fx"){if(r.folded!==!0){let l=e.parentElement?.querySelector(':scope > .nc-ui-fx[data-nc-max="row"]')?.querySelector(":scope > .nc-ui-fx-hd > [data-nc-fx-max]");if(l instanceof HTMLElement){l.click();return}}r.onFold?.(!1),hh(e)}}),n}var ha=new Set;function Fo(e,t){let n=e.defaultView;typeof n?.requestAnimationFrame=="function"?n.requestAnimationFrame(t):setTimeout(t,16)}var ai=e=>e.maximize===!0||e.maximize!==!1&&e.controls.some(t=>t.type==="eqGraph"||t.type==="levelSteps"),Mv="(max-width: 768px)";function Av(){let e=document.createElement("span");e.className="nc-fx-max-icon",e.setAttribute("aria-hidden","true");for(let t=0;t<4;t++)e.append(document.createElement("i"));return e}function Sv(e,t){let n=document.createElement("button");return n.type="button",n.className="nc-fx-max",n.dataset.ncFxMax="",n.dataset.ncMaxToggle="",n.append(Av()),n.addEventListener("click",()=>{let a=t(n);a?.type==="fx"&&(gh(e,a,!ha.has(a.id)),n.focus())}),n}function Ev(e){let t=document.createElement("button");return t.type="button",t.className="nc-fx-remove",t.dataset.ncFxRemove="",t.textContent="×",t.addEventListener("click",()=>{let n=e(t);n?.type==="fx"&&n.onRemove?.(t)}),t}function gh(e,t,n){n?ha.add(t.id):ha.delete(t.id),xl(e,t)}function Tv(e,t){t?.type==="fx"&&ha.has(t.id)&&gh(e,t,!1)}function Lv(e){return e.ownerDocument.defaultView?.matchMedia?.(Mv).matches?"tall":e.closest('[data-nc-layout="console"] [data-nc-area="fx"]')?"row":"over"}function xl(e,t){let n=e.querySelector(":scope > .nc-ui-fx-hd > [data-nc-fx-max]"),a=ai(t)&&ha.has(t.id)&&!(typeof t.onFold=="function"&&t.folded===!0);if(n instanceof HTMLElement&&(n.hidden=!ai(t)||typeof t.onFold=="function"&&t.folded===!0,e.hasAttribute("data-nc-maxable")===n.hidden&&(e.toggleAttribute("data-nc-maxable",!n.hidden),Fo(e.ownerDocument,()=>{for(let r of e.querySelectorAll(".nc-eq"))r instanceof HTMLElement&&ua(r)})),n.setAttribute("aria-pressed",a?"true":"false"),n.setAttribute("aria-label",`${a?"Restore":"Maximize"} ${t.title}`),n.title=a?"Restore (Esc)":"Maximize",st(n,t.maxHelp)),!a){e.dataset.ncMax&&Ld(e);return}if(!e.isConnected){let r=()=>e.isConnected&&ha.has(t.id)&&xl(e,t);queueMicrotask(()=>{e.isConnected?r():Fo(e.ownerDocument,r)});return}let o=Lv(e),i=[...e.children].filter(r=>r.matches?.(".nc-field, [data-nc-slider]")).length;i>0&&e.style.setProperty("--nc-fx-dials",String(i)),e.dataset.ncMax!==o&&(e.dataset.ncMax&&Ld(e),e.dataset.ncMax=o,o==="over"&&Cv(e,t)),Nv(e.ownerDocument),o==="over"&&$l(e),Fo(e.ownerDocument,()=>{for(let r of e.querySelectorAll(".nc-eq"))r instanceof HTMLElement&&ua(r)})}function Ld(e){let t=e.dataset.ncMax;delete e.dataset.ncMax,e.style.removeProperty("--nc-fx-dials"),t==="over"&&(e.previousElementSibling?.matches(".nc-fx-ghost")&&e.previousElementSibling.remove(),e.querySelector(":scope > .nc-ui-fx-hd > .nc-fx-close")?.remove(),e.style.removeProperty("left"),e.style.removeProperty("top"),e.style.removeProperty("width"),e.removeAttribute("role"),e.removeAttribute("aria-label")),Fo(e.ownerDocument,()=>{for(let n of e.querySelectorAll(".nc-eq"))n instanceof HTMLElement&&ua(n)})}function Cv(e,t){let n=document.createElement("div");n.className="nc-fx-ghost",n.setAttribute("aria-hidden","true"),n.style.height=`${e.offsetHeight}px`,e.before(n),e.setAttribute("role","region"),e.setAttribute("aria-label",`${t.title}, maximized`);let a=document.createElement("button");a.type="button",a.className="nc-fx-close",a.textContent="×",a.setAttribute("aria-label",`Close ${t.title}`),a.title="Close (Esc)",a.addEventListener("click",()=>{let o=e.querySelector("[data-nc-fx-max]");o instanceof HTMLElement&&o.click()}),e.querySelector(":scope > .nc-ui-fx-hd")?.append(a)}function $l(e){let t=e.previousElementSibling,n=e.closest(".nc-module");if(!(t instanceof HTMLElement)||!t.matches(".nc-fx-ghost")||!(n instanceof HTMLElement))return;let a=n.parentElement instanceof HTMLElement?n.parentElement:n,o=e.ownerDocument.defaultView,i=Number.parseFloat(o?.getComputedStyle(a).columnGap??"")||0,r=q0(t.getBoundingClientRect(),n.getBoundingClientRect(),a.getBoundingClientRect(),i,o?.innerWidth??Number.POSITIVE_INFINITY);e.style.left=`${r.left}px`,e.style.top=`${r.top}px`,e.style.width=`${r.width}px`}var Cd=new WeakSet;function Nv(e){Cd.has(e)||(Cd.add(e),e.addEventListener("keydown",t=>{if(t.key!=="Escape"||t.defaultPrevented)return;let n=[...e.querySelectorAll(".nc-ui-fx[data-nc-max]")],a=(n.find(o=>o.contains(e.activeElement))??n[n.length-1])?.querySelector("[data-nc-fx-max]");a instanceof HTMLElement&&(t.preventDefault(),a.click())}),e.defaultView?.addEventListener("resize",()=>{for(let t of e.querySelectorAll('.nc-ui-fx[data-nc-max="over"]'))t instanceof HTMLElement&&$l(t)}))}var gr=new WeakMap;function bh(e,t){let n=fy(e.ownerDocument);return n.dataset.ncFxLevel=t,n}function yh(e,t){let n=[...e.querySelectorAll("[data-nc-fx-level]")];if(!n.length)return;for(let o of n)st(o,t.meterHelp);let a=gr.get(e);a?a.set(t.meter):gr.set(e,yy(n,t.meter))}var br=new WeakMap;function vh(e,t,n){let a=e.querySelector(":scope > .nc-comp-gauge");if(!a)return;let o=()=>{let l=n?n(e):null;return l?.type==="fx"?l:t},i={source:t.meter??null,threshold:()=>o().gauge?.threshold?.()??null,on:()=>o().on!==!1},r=br.get(e);r?r.set(i):br.set(e,Ay(a,i))}function wh(e,t){(t.meter||gr.has(e))&&yh(e,t),br.has(e)&&vh(e,t,null);let n=e.querySelector(".nc-ui-fx-name");n&&(n.textContent=t.title);let a=e.querySelector("[data-nc-fx-switch]");a&&a.setAttribute("aria-checked",t.on?"true":"false"),t.on===!1?e.dataset.ncDim="true":delete e.dataset.ncDim;let o=typeof t.onFold=="function"&&t.folded===!0;o?e.dataset.ncFolded="true":delete e.dataset.ncFolded,t.foldSlim===!0?e.dataset.ncFoldSlim="":delete e.dataset.ncFoldSlim;let i=e.querySelector("[data-nc-fx-hide]");i instanceof HTMLElement&&(mh(i,o,t.title),st(i,t.foldHelp)),xl(e,t);let r=e.querySelector(":scope > .nc-ui-fx-hd > [data-nc-fx-remove]");if(r instanceof HTMLElement){let c=t.removeLabel??`Remove ${t.title}`;r.hidden=o,r.setAttribute("aria-label",c),r.title=c}let l=e.querySelector(":scope > [data-nc-fx-fold]");if(l instanceof HTMLElement){let c=t.on===void 0?"":t.on?"On":"Off";l.hidden=!o,l.setAttribute("aria-label",`Expand ${t.title}${c?`, ${c.toLowerCase()}`:""}`),l.dataset.on=t.on===!0?"true":"false";let d=l.querySelector("[data-nc-fx-fold-state]");d&&(d.textContent=c,d.hidden=c==="");let u=l.querySelector("[data-nc-fx-fold-name]");u&&(u.textContent=t.title),st(l,t.foldHelp)}}function st(e,t){t?e.setAttribute("data-nc-help",t):e.removeAttribute("data-nc-help")}function aa(e){return e.replace(/["\\]/g,"\\$&")}function Fv(e,t){for(let n of e.querySelectorAll("canvas")){if(!(n instanceof HTMLCanvasElement))continue;let a=t.find(o=>o.type==="canvas"&&o.id===n.dataset.ncId);a?.type==="canvas"&&cl(n,a)}for(let n of e.querySelectorAll(".nc-eq"))n instanceof HTMLElement&&ua(n);for(let n of e.querySelectorAll('.nc-ui-fx[data-nc-max="over"]'))n instanceof HTMLElement&&$l(n);qy(e)}var zv=sn["toast-duration"];function Dv({message:e,actionLabel:t}){return t?`${e}, ${t}`:String(e)}function Rv(e,t,n,a){let o=l=>({top:l,bottom:l+n}),i=l=>e.some(c=>c&&c.bottom>l.top&&c.top<l.bottom),r=o(t-a-n);return i(r)?i(o(a))?"bottom":"top":"bottom"}function Bv(e,t,n,a,o,i){let r=e.bottom+o,l=Math.max(i,Math.min(e.left,a-i-n.width));for(let c=!0,d=0;c&&d<8;d++){c=!1;for(let u of t)u&&u.bottom>r&&u.top<r+n.height&&u.right>l&&u.left<l+n.width&&(r=u.bottom+o,c=!0)}return{top:r,left:l}}var Nd="data-nc-ui-toast-live";function Pv(e,t){let n=t.querySelector(`[${Nd}]`);return n||(n=e.createElement("div"),n.setAttribute(Nd,""),n.setAttribute("aria-live","polite"),n.setAttribute("aria-atomic","true"),n.setAttribute("role","status"),n.className="nc-ui-toast-live",t.appendChild(n)),n}function kh({message:e,actionLabel:t,onAction:n,duration:a=zv,onClose:o,avoid:i=[],anchor:r,host:l,document:c=globalThis.document}={}){l=l??c.body;let d=c.defaultView??globalThis,u=c.createElement("div");u.className="nc-ui-toast",u.setAttribute("data-state","enter");let p=c.createElement("span");p.className="nc-ui-toast-message",p.textContent=e,u.appendChild(p);let f=null;t&&(f=c.createElement("button"),f.type="button",f.className="nc-ui-toast-action",f.textContent=t,u.appendChild(f)),l.appendChild(u);let m="open",g=W=>W&&typeof W.getBoundingClientRect=="function"?W.getBoundingClientRect():null,b=g(u),h=b?.height||44,y=d.getComputedStyle?.(u),v=Number.parseFloat(y?.getPropertyValue(An("toast-offset")))||16,w=Number.parseFloat(y?.getPropertyValue(An("toast-anchor-gap")))||8,A=g(r),L=d.innerHeight??0,x=i.map(g).filter(Boolean),k=A&&A.bottom>0&&A.top<L?Bv(A,x,{width:b?.width||0,height:h},d.innerWidth??0,w,v):null;k&&k.top+h<=L?(u.setAttribute("data-placement","anchor"),u.style.top=`${k.top+(d.scrollY??0)}px`,u.style.left=`${k.left+(d.scrollX??0)}px`):u.setAttribute("data-placement",Rv(x,L,h,v));let M=d.requestAnimationFrame?.bind(d)??(W=>setTimeout(W,16));M(()=>M(()=>{m==="open"&&u.setAttribute("data-state","open")})),Pv(c,l).textContent=Dv({message:e,actionLabel:t});let S,N,R=new Promise(W=>{N=W}),V=W=>{clearTimeout(S),S=setTimeout(()=>K("timeout"),W)},B=a,O=Date.now(),I=()=>{m==="open"&&(clearTimeout(S),B=Math.max(0,B-(Date.now()-O)))},Q=()=>{m==="open"&&(O=Date.now(),V(B))};u.addEventListener("pointerenter",I),u.addEventListener("pointerleave",Q),u.addEventListener("focusin",I),u.addEventListener("focusout",Q),f?.addEventListener("click",()=>{if(m==="open")try{n?.()}finally{K("action")}}),Number.isFinite(a)&&V(a);function K(W="close"){if(m!=="open")return;m="closing",clearTimeout(S),u.setAttribute("data-state","closing"),o?.(W);let ie=d.getComputedStyle?.(u),H=ie?Math.max(0,...String(ie.transitionDuration||"").split(",").map(ne=>Number.parseFloat(ne)*(ne.trim().endsWith("ms")?1:1e3)||0)):0,te=()=>{m!=="gone"&&(m="gone",u.remove(),N(W))};u.addEventListener("transitionend",te),setTimeout(te,H+50)}return{el:u,close:K,closed:R}}var oi="data-nc-help";function qv(e,t,n,a=0,o=6,i=8){let r=e.top-o-t.height,l=r>=a+i?"above":"below",c=l==="above"?r:e.bottom+o,d=Math.max(i,Math.min(e.left,n-i-t.width));return{top:Math.round(c),left:Math.round(d),side:l}}var $s=new WeakMap;function Ov(e){let t=parseFloat(e.defaultView?.getComputedStyle(e.documentElement).getPropertyValue("--nc-host-top")??"");return Number.isFinite(t)?t:0}function Iv({document:e=globalThis.document,delay:t=1e3}={}){if(!e)return{uninstall(){},hide(){}};let n=$s.get(e);if(n)return n;let a=e.defaultView,o=null,i=null,r,l=!1,c,d=null,u=!1,p=0,f=()=>{clearTimeout(r),u&&!l&&(p=Date.now()+1500),u=!1,o&&(o.hidden=!0,delete o.dataset.pinned)},m=()=>{f(),clearTimeout(c),i=null,d=null,l=!1},g=(k,M)=>{clearTimeout(r),d=M;let S=Date.now()<p?Math.min(t,300):t;r=setTimeout(()=>{i===k&&k.isConnected&&!l&&y(k)&&(u=!0)},S)},b=k=>({x:Number(k.clientX)||0,y:Number(k.clientY)||0}),h=(k,M,S)=>!k||Math.hypot(k.x-M.x,k.y-M.y)>S,y=(k,M)=>{let S=M??k.getAttribute(oi);if(!S)return!1;o||(o=e.createElement("div"),o.className="nc-ui-help",o.setAttribute("role","tooltip"),o.dataset.testid="nc-help",o.style.position="fixed",o.style.pointerEvents="none",o.style.zIndex="6",e.body.appendChild(o)),o.textContent=S,o.hidden=!1,o.style.visibility="hidden",o.style.top="0px",o.style.left="0px";let N=k.getBoundingClientRect(),R=qv(N,{width:o.offsetWidth,height:o.offsetHeight},a.innerWidth,Ov(e));return o.style.top=`${R.top}px`,o.style.left=`${R.left}px`,o.dataset.side=R.side,o.style.visibility="",!0},v=k=>{if(l||k.pointerType==="touch")return;let M=k.target&&k.target.closest?k.target.closest(`[${oi}]`):null;M!==i&&(m(),!(!M||k.buttons)&&(i=M,g(M,b(k))))},w=k=>{if(l||k.pointerType==="touch"||!i)return;if(k.buttons){f(),d=null;return}let M=b(k);u?h(d,M,8)&&(f(),g(i,M)):h(d,M,4)&&g(i,M)},A=k=>{!l&&!k.relatedTarget&&m()},L=k=>{(l||k.key==="Escape")&&m()};e.addEventListener("pointerover",v),e.addEventListener("pointermove",w,{passive:!0}),e.addEventListener("pointerout",A),e.addEventListener("pointerdown",m,!0),e.addEventListener("keydown",L),a.addEventListener("scroll",m,!0),a.addEventListener("blur",m);let x={hide:m,pin(k,M,{ms:S=0}={}){return m(),!k||!k.isConnected||!y(k,M)?!1:(l=!0,o.dataset.pinned="",S>0&&(c=setTimeout(m,S)),!0)},uninstall(){m(),e.removeEventListener("pointerover",v),e.removeEventListener("pointermove",w),e.removeEventListener("pointerout",A),e.removeEventListener("pointerdown",m,!0),e.removeEventListener("keydown",L),a.removeEventListener("scroll",m,!0),a.removeEventListener("blur",m),o?.remove(),o=null,$s.delete(e)}};return $s.set(e,x),x}var _v="(max-width: 768px)",Hv='<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M2 3.25h12v1.5H2zM2 7.25h12v1.5H2zM2 11.25h12v1.5H2z"/></svg>',jv='button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',Wv=0;function Uv({panel:e,button:t,label:n="Menu",media:a=_v}){let o=e.ownerDocument,i=o.defaultView??globalThis;e.classList.add("nc-page-menu"),e.id||(e.id=`nc-page-menu-${++Wv}`);let r=t??o.createElement("button");t||(r.type="button",r.innerHTML=Hv),r.classList.add("nc-page-menu-btn"),r.setAttribute("aria-label",n),r.setAttribute("aria-expanded","false"),r.setAttribute("aria-controls",e.id);let l=()=>e.hasAttribute("data-nc-open");function c(){l()||(e.setAttribute("data-nc-open",""),r.setAttribute("aria-expanded","true"),o.addEventListener("keydown",u,!0),o.addEventListener("pointerdown",p,!0),[...e.querySelectorAll(jv)].find(h=>!h.hidden&&h.getClientRects?.().length!==0)?.focus?.({preventScroll:!0}))}function d({focus:h}={}){if(!l())return;let y=e.contains(o.activeElement);e.removeAttribute("data-nc-open"),r.setAttribute("aria-expanded","false"),o.removeEventListener("keydown",u,!0),o.removeEventListener("pointerdown",p,!0),(h??y)&&r.focus?.({preventScroll:!0})}function u(h){h.key==="Escape"&&(h.preventDefault(),h.stopPropagation(),d({focus:!0}))}function p(h){let y=h.target;y instanceof i.Node&&(e.contains(y)||r.contains(y))||d({focus:!1})}let f=()=>l()?d({focus:!0}):c(),m=h=>{let y=h.target,v=y instanceof i.Element?y.closest("button"):null;!v||!e.contains(v)||v.closest("[data-nc-menu-stay]")||d({focus:!0})};r.addEventListener("click",f),e.addEventListener("click",m);let g=i.matchMedia?.(a),b=()=>{g?.matches||d({focus:!1})};return g?.addEventListener?.("change",b),{button:r,panel:e,open:c,close:d,isOpen:l,destroy(){d({focus:!1}),r.removeEventListener("click",f),e.removeEventListener("click",m),g?.removeEventListener?.("change",b)}}}var Ml="netcomposer.rhythm.hidden.v1",_t=new WeakMap;function Ms(){try{return globalThis.localStorage??null}catch{return null}}function xh(e,t=Ml){try{let n=JSON.parse(e?.getItem(t)??"[]");return new Set(Array.isArray(n)?n.filter(a=>typeof a=="string"):[])}catch{return new Set}}function Fd(e,t,n,a=Ml){let o=xh(e,a);n?o.add(t):o.delete(t);try{e?.setItem(a,JSON.stringify([...o]))}catch{}}function Al(e){let t=[...e.controls??[],...(e.sections??[]).flatMap(o=>o.controls)],n=[],a=o=>{if(n.push(o),o.type==="group")for(let i of o.controls)a(i);o.type==="fx"&&n.push(...o.controls,...o.more??[]),o.type==="strip"&&(n.push(...(o.sends??[]).map(i=>({...i,type:"knob",compact:!0}))),o.pan&&n.push(wl(o)),o.trim&&n.push(kl(o)))};for(let o of t)a(o);return n}function $h(e,t){if(!(!e||!t))return Al(e).find(n=>n.id===t)}function Vv(e){return`${`${e.layout??""}:${(e.sections??[]).map(t=>`${t.id}${t.panel?":panel":""}${t.area?`@${t.area}`:""}`).join(",")}`}#${Al(e).map(t=>t.type==="stepGrid"?`stepGrid:${t.id}:${t.rows.map(n=>`${n.id}/${n.steps.length}`).join(",")}${t.onMute?":m":""}${t.onSolo?":s":""}`:t.type==="moves"?`moves:${t.id}:${t.groups.map(n=>`${n.id}=${n.moves.map(a=>a.id).join("+")}`).join(",")}`:t.type==="padGrid"?`padGrid:${t.id}:${t.pads.length}:${t.columns??2}`:t.type==="slotRow"?`slotRow:${t.id}:${t.slots.length}${t.onSparkle?":spark":""}`:t.type==="button"?`button:${t.id}${t.onSparkle?":spark":""}`:t.type==="select"?`select:${t.id}:${t.options.map(n=>`${n.group?`${n.group}/`:""}${n.value}${n.disabled?"!":""}`).join(",")}`:t.type==="strip"?`strip:${t.id}:${t.channels??1}:${t.master?"master":""}:${t.onMute?"m":""}${t.onSolo?"s":""}${t.onRemove?"x":""}${t.onHacks?"h":""}${t.onFold?"f":""}${t.pan?`p=${t.pan.id}`:""}${t.trim?`t=${t.trim.id}`:""}:${(t.sends??[]).map(n=>n.id).join(",")}:${(t.ticks??[]).map(n=>`${n.label}@${n.value}`).join(",")}`:t.type==="group"?`group:${t.id}:${t.controls.map(n=>n.id).join(",")}`:t.type==="fx"?`fx:${t.id}:${t.depth}:${t.on===void 0?"":"sw"}${t.onFold?":fold":""}${t.onRemove?":x":""}:${t.controls.map(n=>n.id).join(",")}/${(t.more??[]).map(n=>n.id).join(",")}`:`${t.type}:${t.id}`).join("|")}`}function Gv(e,t){if(!t.title)return;if(!t.panel){let i=document.createElement("h3");i.className="nc-ui-fx-name",i.textContent=t.title,e.append(i);return}let n=document.createElement("div");n.className="nc-panel-hd";let a=document.createElement("h3");a.className="nc-panel-title",a.textContent=t.title;let o=document.createElement("span");o.className="nc-panel-subject",o.dataset.ncPanelSubject="",n.append(a,o),e.append(n),Mh(e,t)}function Mh(e,t){if(!t.panel)return;let n=[...e.children].find(i=>i.classList.contains("nc-panel-hd")),a=n?.querySelector(".nc-panel-title"),o=n?.querySelector(".nc-panel-subject");a&&(a.textContent=t.title??""),o&&(o.textContent=t.subject??""),t.lane?e.dataset.ncLane=String(t.lane):delete e.dataset.ncLane}function Kv(e){let t=e.closest?.(".nc-module");if(!(t instanceof HTMLElement))return;let n=_t.get(t),a=e.getAttribute?.("data-nc-id")??e.closest?.("[data-nc-id]")?.getAttribute("data-nc-id");return $h(n,a)}function Yv(e,t,n){let a=t.sections??[{id:"main",controls:t.controls??[]}],o=Vv(t);if(e.dataset.ncSignature===o){for(let i of a){let r=e.querySelector(`[data-nc-section="${Dd(i.id)}"]`);r&&Mh(r,i);for(let l of i.controls){let c=e.querySelector(`[data-nc-id="${Dd(l.id)}"]`);c instanceof Element&&wt(c,l)}r instanceof HTMLElement&&yr(r,i,n)}return}e.dataset.ncSignature=o,e.replaceChildren(),t.layout==="console"?e.dataset.ncLayout="console":delete e.dataset.ncLayout;for(let i of a){let r=document.createElement("div");r.className="nc-section",r.dataset.ncSection=i.id,i.inset&&(r.dataset.ncInset="true"),i.area&&(r.dataset.ncArea=i.area),i.label&&(r.setAttribute("role","group"),r.setAttribute("aria-label",i.label)),i.panel&&(r.dataset.ncPanel="true",r.setAttribute("role","region"),i.title&&r.setAttribute("aria-label",i.title)),Gv(r,i);let l=i.panel?document.createElement("div"):r;i.panel&&(l.className="nc-panel-body",r.append(l));for(let c of i.controls)l.append(Tn(c,Kv));e.append(r),yr(r,i,n)}}function Ah(e,t,n){let a=t>0?Math.max(1,Math.ceil(e/t)):1,o=Number.isFinite(n)?Math.trunc(n):0;return{pages:a,page:Math.min(a-1,Math.max(0,o))}}var Xv="(max-width: 768px)",Sh=new WeakMap;function zd(e){let t=document.createElement("button");t.type="button",t.className="nc-fx-page-btn",t.dataset.ncFxPage=e;let n=e==="prev"?"Previous effects page":"Next effects page";t.setAttribute("aria-label",n),t.title=e==="prev"?"Previous page":"Next page";let a=document.createElement("span");return a.className="nc-fx-page-icon",a.setAttribute("aria-hidden","true"),t.append(a),t}function Qv(e,t){let n=[...e.children].find(d=>d.classList.contains("nc-fx-pager"));if(n)return n;let a=document.createElement("div");a.className="nc-fx-pager",a.dataset.ncFxPager="",a.setAttribute("role","group"),a.setAttribute("aria-label","Effects pages");let o=zd("prev"),i=zd("next"),r=document.createElement("span");r.className="nc-fx-page-count",r.dataset.ncFxPageCount="",r.setAttribute("aria-hidden","true");let l=document.createElement("span");l.className="nc-ui-toast-live",l.dataset.ncFxPageLive="",l.setAttribute("aria-live","polite"),a.append(o,r,i,l);let c=(d,u)=>{let p=Sh.get(e);if(!p||u.getAttribute("aria-disabled")==="true")return;let f=e.querySelectorAll(":scope > .nc-ui-fx").length,{page:m}=Ah(f,p.pageSize,(t.pages.get(p.id)??0)+d);t.pages.set(p.id,m),p.onPage?.(m),yr(e,{...p,page:m},t),u.getAttribute("aria-disabled")==="true"&&e.ownerDocument.activeElement===u&&(u===o?i:o).focus(),t.redraw()};return o.addEventListener("click",()=>c(-1,o)),i.addEventListener("click",()=>c(1,i)),e.prepend(a),a}function yr(e,t,n){Sh.set(e,t);let a=[...e.querySelectorAll(":scope > .nc-ui-fx")],o=t.pageSize??0,{pages:i,page:r}=Ah(a.length,o,t.page??n.pages.get(t.id)??0);if(o>0&&n.pages.set(t.id,r),i<=1){for(let h of[...e.children])h.classList.contains("nc-fx-pager")&&h.remove();delete e.dataset.ncPaged;for(let h of a)delete h.dataset.ncOffPage;return}e.dataset.ncPaged="";let l=e.ownerDocument.defaultView?.matchMedia?.(Xv).matches===!0,c=e.closest(".nc-module");a.forEach((h,y)=>{let v=Math.floor(y/o)!==r;if(v?h.dataset.ncOffPage="":delete h.dataset.ncOffPage,v&&!l){let w=c instanceof HTMLElement?_t.get(c):void 0;Tv(h,$h(w,h.dataset.ncId))}});let d=Qv(e,n),u=d.querySelector('[data-nc-fx-page="prev"]'),p=d.querySelector('[data-nc-fx-page="next"]');u.setAttribute("aria-disabled",r===0?"true":"false"),p.setAttribute("aria-disabled",r===i-1?"true":"false");let f=d.querySelector("[data-nc-fx-page-count]"),m=`${r+1} / ${i}`;f.textContent!==m&&(f.textContent=m);let g=d.querySelector("[data-nc-fx-page-live]"),b=`Effects page ${r+1} of ${i}`;g.textContent!==b&&(g.textContent=b)}function Dd(e){return e.replace(/["\\]/g,"\\$&")}function Zv(e,t=Ml){vp();let n=document.createElement("section");n.className="nc nc-module",n.dataset.ncModule=e.id,n.dataset.ncOpen="true",n.dataset.ncPlace="adjacent",n.dataset.ncShade="1",e.lead&&(n.dataset.ncLead=""),e.compact&&(n.dataset.ncCompact="");let a=xh(Ms(),t).has(e.id),o=document.createElement("header");o.className="nc-module-hd",o.dataset.ncRow="";let i=document.createElement("h2");i.className="nc-title",i.id=`${e.id}-title`;let r=document.createElement("span");r.className="nc-module-end";let l=document.createElement("button");l.type="button",l.className="nc-hide",l.dataset.ncHide="";let c=document.createElement("span");c.className="nc-index",c.dataset.ncIndex="";let d=sl({labelledBy:i.id,onChange:v=>(_t.get(n)??e).onToggle?.(v)});d.el.dataset.ncModuleSwitch="",r.append(d.el,l,c);let u=document.createElement("span");u.className="nc-snap-msg",u.dataset.ncStatus="",o.append(i,u,r);let p=document.createElement("div");p.className="nc-module-body",p.id=`${e.id}-body`;let f=document.createElement("button");f.type="button",f.className="nc-slim";let m=document.createElement("span");m.className="nc-slim-lines",f.append(m);let g=document.createElement("i");g.className="nc-token-probe",g.dataset.ncProbe="",n.append(g,o,p,f),n.setAttribute("aria-labelledby",i.id);let b=v=>{let w=_t.get(n)??e;n.dataset.ncOpen=v?"false":"true",p.hidden=v,f.hidden=!v,l.textContent=v?"+":"−",l.setAttribute("aria-expanded",v?"false":"true"),l.setAttribute("aria-controls",p.id),l.setAttribute("aria-label",`${v?"Show":"Hide"} ${w.title}`),l.title=v?"Show":"Hide",v?n.dataset.ncSlim="":delete n.dataset.ncSlim};l.addEventListener("click",()=>{let v=n.dataset.ncOpen==="true";Fd(Ms(),(_t.get(n)??e).id,v,t),b(v),vr(n.parentElement)}),f.addEventListener("click",()=>{Fd(Ms(),(_t.get(n)??e).id,!1,t),b(!1),vr(n.parentElement)});let h={pages:new Map,redraw:()=>y.redraw()},y={el:n,update(v){_t.set(n,v),v.compact?n.dataset.ncCompact="":delete n.dataset.ncCompact,i.textContent=v.title,u.textContent=v.status??"",v.status!==void 0?u.setAttribute("aria-live","polite"):u.removeAttribute("aria-live"),m.textContent=v.summary??v.title,d.el.hidden=v.on===void 0,d.set(v.on===!0),v.on===!1?p.dataset.ncDim="true":delete p.dataset.ncDim,f.setAttribute("aria-label",`Show ${v.title}`),Yv(p,v,h),b(p.hidden),y.redraw()},redraw(){let v=_t.get(n);v&&Fv(n,Al(v))}};return _t.set(n,e),b(a),y.update(e),typeof ResizeObserver<"u"&&new ResizeObserver(()=>y.redraw()).observe(n),hp(()=>y.redraw(),n.ownerDocument),y}function Jv(e,t,n="adjacent"){vp(e.ownerDocument),e.classList.add("nc-stack"),e.dataset.ncLayout=n==="stack"?"stack":"adjacent",e.replaceChildren();let a=n==="stack"?"stack":"adjacent";t.forEach((o,i)=>{let r=i%4+1;o.el.dataset.ncShade=String(r),o.el.dataset.ncPlace=a;let l=o.el.querySelector("[data-nc-index]");l&&(l.textContent=String(r).padStart(2,"0")),e.append(o.el),o.redraw()}),vr(e)}function vr(e){if(!(e instanceof HTMLElement))return;if(e.dataset.ncLayout!=="adjacent"){e.style.removeProperty("--astrid-cols"),delete e.dataset.ncStackLast;return}let t=[...e.children].filter(i=>i instanceof HTMLElement&&i.classList.contains("nc-module")),n=t.some(i=>i.hasAttribute("data-nc-lead")),a=t.map(i=>i.hasAttribute("data-nc-slim")?s("module-slim-column"):n?i.hasAttribute("data-nc-lead")?"minmax(0, var(--astrid-lead-fr, 30fr))":"minmax(0, var(--astrid-rest-fr, 23.333fr))":"minmax(0, 1fr)");e.style.setProperty("--astrid-cols",a.join(" "));let o=t.filter(i=>!i.hasAttribute("data-nc-slim"));n&&t.length===4&&o.length===4?e.dataset.ncStackLast="true":delete e.dataset.ncStackLast}const Ba=-48,Rd=24,ew=-1,wr=32,tw=250,nw=1200,aw=.2,Eh=1.5,ow=[-48,-24,-12,0],kr="−",Bd=e=>e>0?20*Math.log10(e):-1/0;function ja(e){return e>Ba?e>=0?1:(e-Ba)/-Ba:0}function Th(e){return e>0?e>=Rd?1:e/Rd:0}function xr(e,t=!1){if(t)return`${e>.05?kr:""}${Math.abs(e).toFixed(1)} dB`;if(!(e>Ba))return"—";const n=Math.round(e*10)/10;return`${n<0?kr:n>0?"+":""}${Math.abs(n).toFixed(1)}`}function ft(e,t,n){const a=e.createElement("span");return a.className=t,n!==void 0&&(a.textContent=n),a}function iw(e=globalThis.document){rw(e);const t=e.createElement("div");t.className="nc-comp-gauge",t.setAttribute("aria-hidden","true");for(const[a,o]of[["in","In"],["gr","GR"],["out","Out"]]){t.append(ft(e,"nc-comp-gauge-label",o));const i=ft(e,"nc-comp-gauge-bar");i.dataset.ncGauge=a,i.append(ft(e,"nc-comp-gauge-fill"),ft(e,"nc-comp-gauge-peak")),a!=="gr"&&i.append(ft(e,"nc-comp-gauge-hot")),a==="in"&&i.append(ft(e,"nc-comp-gauge-th")),t.append(i,ft(e,"nc-comp-gauge-val",a==="gr"?xr(0,!0):xr(-1/0)))}const n=ft(e,"nc-comp-gauge-ticks");for(const a of ow){const o=ft(e,"",a===0?"0":`${kr}${-a}`);o.style.left=`${ja(a)*100}%`,n.append(o)}return t.append(ft(e,""),n,ft(e,"")),t}const sw=`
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
`;function rw(e){if(!e?.head||e.head.querySelector("style[data-nc-comp-gauge]"))return;const t=e.createElement("style");t.dataset.ncCompGauge="",t.textContent=sw,e.head.append(t)}const ii=new WeakMap,Pd=new WeakMap;function qd(e,t,n){const a=e.ownerDocument?.defaultView;if(typeof a?.getComputedStyle!="function")return n;const o=String(a.getComputedStyle(e).getPropertyValue(`--nc-ui-${t}`)??"").trim(),i=Number.parseFloat(o);return Number.isFinite(i)?o.endsWith("ms")?i/1e3:i:n}const si=e=>e.doc.defaultView?.performance?.now()??Date.now();function lw(e){let t=Pd.get(e);if(t)return t;const n=e.defaultView;t={doc:e,recs:new Set,io:null,raf:0,timer:0,last:0,loud:0,idle:!1};const a=n?.IntersectionObserver;return a&&(t.io=new a(o=>{for(const i of o){const r=ii.get(i.target);r&&(r.seen=i.isIntersecting,ri(r))}li(t)})),e.addEventListener("visibilitychange",()=>{for(const o of t.recs)ri(o);li(t)}),Pd.set(e,t),t}function ri(e){const t=e.loop.io?e.seen&&e.el.isConnected:e.el.isConnected,n=!e.dead&&!!e.source&&t&&e.loop.doc.visibilityState!=="hidden";if(n&&!e.open){const a=typeof e.source.open=="function"?e.source.open():!0;e.open=a!==!1,e.open&&(e.loop.loud=si(e.loop))}else!n&&e.open&&(e.open=!1,e.source?.close?.(),Mr(e))}function li(e){let t=!1;for(const n of e.recs)n.open&&(t=!0);if(!t)return Lh(e);e.idle&&e.timer&&(e.doc.defaultView?.clearTimeout(e.timer),e.timer=0,e.idle=!1,e.loud=si(e)),!e.raf&&!e.timer&&$r(e,!1)}function $r(e,t){const n=e.doc.defaultView;n&&(t?e.timer=n.setTimeout(()=>(e.timer=0,As(e,si(e))),tw):typeof n.requestAnimationFrame=="function"?e.raf=n.requestAnimationFrame(a=>(e.raf=0,As(e,a))):e.timer=n.setTimeout(()=>(e.timer=0,As(e,si(e))),wr))}function Lh(e){const t=e.doc.defaultView;e.raf&&t?.cancelAnimationFrame?.(e.raf),e.timer&&t?.clearTimeout(e.timer),e.raf=0,e.timer=0,e.idle=!1,e.last=0}function As(e,t){if(e.last&&!e.idle&&t-e.last<wr-4)return $r(e,!1);const n=e.last?Math.min(.25,(t-e.last)/1e3):wr/1e3;e.last=t;let a=!1,o=!1;for(const i of e.recs){if(!i.el.isConnected){i.placed&&Ch(i);continue}i.placed=!0,i.open&&(a=!0,cw(i,n,t)&&(e.loud=t),i.disp.some(r=>r>0)&&(o=!0))}if(!a)return Lh(e);e.idle=t-e.loud>nw&&!o,$r(e,e.idle)}function cw(e,t,n){e.fall<0&&(e.fall=qd(e.el,"motion-meter-fall",aw),e.hold=qd(e.el,"motion-meter-hold",Eh));let a=null;try{a=e.source.read()}catch{a=null}const o=e.on();!o&&e.wasOn&&(e.disp[1]=e.disp[2]=0,e.peakDb[1]=0,e.peakDb[2]=-1/0),e.wasOn=o;const i=Bd(Number(a?.in)||0),r=o?Bd(Number(a?.out)||0):-1/0,l=o?Math.max(0,Number(a?.gr)||0):0,c=[ja(i),Th(l),ja(r)],d=[i,l,r],u=e.fall>0?Math.exp(-t/e.fall):0;for(let p=0;p<3;p++){const f=c[p];e.disp[p]=f>=e.disp[p]?f:f+(e.disp[p]-f)*u,e.disp[p]<.001&&(e.disp[p]=0);const m=d[p]>=e.peakDb[p];(m||n-e.peakAt[p]>e.hold*1e3)&&(m?(e.peakDb[p]=d[p],e.peakAt[p]=n):e.peakDb[p]=Math.max(p===1?l:d[p],e.peakDb[p]-t*20))}return Sl(e,o),i>Ba||l>0}function Sl(e,t){const n=e.el.querySelectorAll(":scope > .nc-comp-gauge-bar"),a=e.el.querySelectorAll(":scope > .nc-comp-gauge-val"),o=t?"false":"true";e.el.dataset.ncOff!==o&&(e.el.dataset.ncOff=o);for(let c=0;c<3;c++){const d=n[c];if(!d)continue;const u=c===1,p=Math.round(e.disp[c]*1e3)/1e3,f=u?Th(e.peakDb[c]):ja(e.peakDb[c]),m=!u&&e.peakDb[c]>=ew?"true":"false",g=`${p}|${Math.round(f*1e3)}|${m}`;if(e.shown[c]!==g){e.shown[c]=g;const h=d.children[0],y=d.children[1];h.style.transform=`scaleX(${p})`,y.style.left=u?`${(1-f)*100}%`:`${f*100}%`,y.hidden=f<=0,d.dataset.hot=m}const b=xr(e.peakDb[c],u);a[c]&&a[c].textContent!==b&&(a[c].textContent=b)}const i=e.el.querySelector(".nc-comp-gauge-th"),r=e.threshold(),l=typeof r=="number"&&Number.isFinite(r)?`${ja(r)*100}%`:"";i&&i.style.left!==l&&(i.style.left=l,i.hidden=!l)}function Mr(e){e.disp=[0,0,0],e.peakDb=[-1/0,0,-1/0],e.peakAt=[0,0,0],e.shown=["","",""],Sl(e,e.on())}function Ch(e){e.open&&(e.open=!1,e.source?.close?.()),e.dead=!0,e.loop.recs.delete(e),e.loop.io?.unobserve(e.el),ii.get(e.el)===e&&ii.delete(e.el)}function dw(e,t){const n=e.ownerDocument??globalThis.document,a=lw(n),o={el:e,loop:a,open:!1,dead:!1,seen:!1,placed:!1,source:t?.source??null,threshold:t?.threshold??(()=>null),on:t?.on??(()=>!0),wasOn:!0,disp:[0,0,0],peakDb:[-1/0,0,-1/0],peakAt:[0,0,0],shown:["","",""],fall:-1,hold:Eh};if(ii.set(e,o),a.recs.add(o),a.io?.observe(e),Mr(o),!a.io){const i=n.defaultView,r=()=>{ri(o),li(a)};typeof i?.requestAnimationFrame=="function"?i.requestAnimationFrame(r):setTimeout(r,0)}return{set(i){if(o.dead)return;o.threshold=i?.threshold??o.threshold,o.on=i?.on??o.on;const r=i?.source??null;r!==o.source&&(o.open&&(o.open=!1,o.source?.close?.()),o.source=r,Mr(o)),Sl(o,o.on()),ri(o),li(a)},destroy(){Ch(o)}}}const Od=new WeakMap;function uw(e,t){if(!e)return null;let n=Od.get(e);if(!n||!n.el.isConnected||n.el.parentElement!==e){n?.binding.destroy();const a=iw(e.ownerDocument);t?.help&&(a.dataset.ncHelp=t.help);const o=t?.after??e.querySelector(":scope > .nc-ui-fx-hd");o&&o.parentElement===e?o.after(a):e.prepend(a),n={el:a,binding:dw(a,t)},Od.set(e,n)}else n.binding.set(t);return t?.color&&n.el.style.setProperty("--nc-gauge-gr",t.color),n.el}function pw(e,t,n,a){const o=Math.min(n,e.length);for(let i=Math.max(0,t);i<o;i++)if(Math.abs(e[i]??0)>=a)return i;return-1}function hw(e,t,n,a=.35){let o=0;for(let l=0;l<e.length;l++)o=Math.max(o,Math.abs(e[l]??0));if(o<.01)return null;const i=[];for(const l of t){const c=pw(e,l,l+n,o*a);c>=0&&i.push(c-l)}if(i.length*2<t.length||i.length===0)return null;i.sort((l,c)=>l-c);const r=Math.floor(i.length/2);return i.length%2?i[r]??0:((i[r-1]??0)+(i[r]??0))/2}const fw="/lucy/assets/capture-processor-CPwVoccb.js",ee=4,zo=[1,2,4,8],ci=64;function di(e){return Math.ceil(e/ee-1e-6)*ee+0}function mw(e,t,n=0){let a=di(e);return a-e<n&&(a+=ee),{startBeat:a,endBeat:a+t*ee}}function gw(e,t,n,a){const o=Math.round((e+n)*a);return{startFrame:o,endFrame:o+Math.round((t-e)*a)}}function oa(e,t){return Math.round(e*t)/t}function de(e){return 60/e}function bw(e,t,n){const a=i=>Math.round(i*4*de(n)*t),o=zo.find(i=>a(i)>=e)??zo[zo.length-1];return{bars:o,frames:a(o),trimmed:e>a(o)}}function yw(e,t,n=0){const a=e.currentTime;let o=null;try{o=typeof e.getOutputTimestamp=="function"?e.getOutputTimestamp():null}catch{o=null}if(o&&typeof o.contextTime=="number"&&typeof o.performanceTime=="number"){if(!(o.contextTime>0)||!(o.performanceTime>0))return Number.NEGATIVE_INFINITY;const r=o.contextTime+Math.max(0,t-(n+o.performanceTime))/1e3;if(Number.isFinite(r))return Math.min(a,r)}const i=(e.baseLatency??0)+(e.outputLatency??0);return a-(Number.isFinite(i)&&i>0?i:0)}function vw(e,t,n,a=-n){return e<=a?0:Math.ceil((e+n)/t-1e-9)*t}const ww=["now","beat","bar"],kw=e=>ww.includes(e),xw={now:.01,beat:.04,bar:.15};function $w(e,t,n){const a=t+xw[e]/n;if(e==="now")return a;const o=e==="beat"?1:ee;return Math.ceil(a/o-1e-6)*o+0}function Mw(e,t,n){return e>n?null:Math.max(0,e+t)}function Aw(e,t,n){return e<t?t:t+Math.floor((e-t)/n+1e-9)*n}const Sw=[0,4,8],Ew=["sound","visual","both"],Nh=4,Fh="both";function Tw(e){return Sw.includes(e)?e:Nh}function Lw(e){return Ew.includes(e)?e:Fh}const Cw=e=>e!=="visual",El=e=>e!=="sound",Nw=1;function zh(e,t,n,a=0,o=Nw){if(t){const r=Math.max(0,Math.floor(e/ee)*ee);if(e-r<=o){const l=r+Math.ceil(n/ee)*ee;return{countBeat:l-n,startBeat:l}}}const i=Math.max(0,di(e+a+n));return{countBeat:i-n,startBeat:i}}function Fw(e,t,n){if(e>=n)return null;const a=n-t,o=Math.max(0,Math.floor(e-t+1e-6));return Math.max(1,a-o)}const Do=.03,zw=.25;function Dw(e,t,n,a=Number.NEGATIVE_INFINITY,o=n(t),i=0){const r=[],l=t-e;for(let c=0;c<l;c++){const d=e+c,u=n(d);if(u<a-i)continue;const p=Math.max(u,a);p+Do>o||r.push({time:p,accent:d%ee===0,n:l-c})}return r}function Rw(e,t){return t===null?e:`${t} · ${e}`}const Id=.05,Bw=.3;class Pw{constructor(t){this.deps=t}now=null;lap=null;tick(t,n){const a=this.lap,o=this.deps.lap();if(this.lap=o,a&&(!o||Math.abs(o.beat-a.beat)>1e-6)){const i=o?Math.min(a.end,o.beat):Math.min(a.end,n);this.give(a,i,!!o)}if(this.now&&this.now.key!==t?.key){const i=this.now,r=t?.start??n,l=Math.min(i.last??Number.POSITIVE_INFINITY,i.over??Number.POSITIVE_INFINITY);i.end=Math.max(i.start,r>l-Bw?l:r),o&&this.closed(i,o,i.end),this.now=null}t&&!this.now&&(this.now={...t,end:null}),o&&n>=o.end-this.deps.lead()&&this.give(o,o.end,!0)}give(t,n,a){const o=this.now;if(!o||o.sent?.lap===t.beat||o.over!==void 0)return;const i=this.part(o,t,Math.min(n,o.last??n));if(!i||(o.sent={lap:t.beat,to:n,id:i},!a))return;const r=o.start<=t.beat+1e-6&&(o.last??n)>=n;i.then(l=>{!l||o.end!==null||(o.over=n,this.deps.quiet(o.key,n,r))})}closed(t,n,a){if(t.sent?.lap===n.beat){if(a>Math.min(t.sent.to,t.last??t.sent.to)-Id)return;t.sent.id.then(o=>{o&&(this.deps.undo(o),this.part(t,n,a))});return}this.part(t,n,a)}part(t,n,a){if(!n.recording)return null;const o=Math.max(t.start,n.beat),i=Math.min(a,n.end);if(i-o<Id)return null;const r=o<=n.beat+1e-6&&i>=n.end-1e-6;return this.deps.send({what:t.what,from:o,to:i,lap:n,full:r}).catch(()=>null)}}function qw(e,t,n,a,o){const i=Math.max(1,e[0]?.length??1),r=Math.round((t%1+1)%1*i)%i;return e.map(l=>{const c=new Float32Array(n);for(let u=0;u<n;u++)c[u]=l[(r+u)%i]??0;if(a)return c;const d=Math.min(o,n>>1);for(let u=0;u<d;u++)r&&(c[u]=(c[u]??0)*(u/d)),c[n-1-u]=(c[n-1-u]??0)*(u/d);return c})}const Sn=["eq","compressor"],Ow={eq:{},compressor:{threshold_db:-18,ratio:40,makeup_db:3}};function Di(e){if(e!==void 0){const n=za(e,Sn.length);if(n.chain.length===Sn.length&&n.chain.every((a,o)=>a.type===Sn[o]))return n}return{v:2,chain:Sn.flatMap(n=>{const a=ol(n);return a?[{...a,bypass:!0,dials:{...a.dials,...Ow[n]}}]:[]})}}const At={"page:title":"LUCY records a few bars from your mic, or the Studio's Master, and loops them in time with the clock. The number is this copy's, when the Studio holds more than one.",master:"LUCY's output level: the loop and the monitored mic together. Lower is quieter; 0% is silent.","action:save":"Downloads the selected take's region (between its markers) as a WAV file you can open in any audio app.","action:load":"Brings in audio files as takes, up to 8 at once, or drop them here. Each is kept whole up to 64 bars and loops whole bars, at a tempo in its name (Groove_96) if it has one.","action:load file":"Brings in WAV, AIFF, FLAC, MP3, M4A, AAC, OGG or WebM files as takes, up to 8 at once, each kept whole up to 64 bars. Or drop them anywhere on the page.","action:panic":"Stops it all at once: cancels a take, stops the loop, turns Monitor off and clears effect tails. Play brings the loop back.","module:transport":"Play the loop, record a take and choose how many bars it lasts.","module:input":"What Record records: an input (your mic, an audio interface or a virtual cable, with its level, monitor and timing correction), a tab's or the computer's sound, or in the Studio its Master.","module:takes":"Everything you have recorded or loaded, kept in this browser, newest first. The outlined take is the one that loops.","module:hacks":"Effects on everything LUCY plays, the takes and the monitored mic: EQ, then Compressor. Both start off.",play:"Starts or stops LUCY in time: the selected take, or every take you had playing Together. In the Studio, Stop sits LUCY out while the others play on, and Play brings it back on the next bar.",arm:"Records the chosen bars from the next bar line: the mic at once, the Master once the music plays. While Lupa jams: Record voice pass, its next loop as a pass.",mic:"The mic threshold: how loud the mic must get for a voice pass to be kept.","mic-threshold":"How loud the mic must get for a voice pass to be kept (default −45 dB): the mark on the meter. A loop quieter than this the whole way leaves nothing.","mic-meter":"What the mic hears now: past the mark it turns purple, loud enough for a voice pass. Drag the mark to change the threshold.","mic-mark":"The mic threshold. Drag it left if your voice doesn't reach it.",bars:"How many bars Record captures: 1, 2, 4 or 8. The new take loops at that length.","record-from":"Input: your mic, interface or a virtual cable (BlackHole); Computer audio: a tab's or the computer's sound; Master: the whole Studio mix, inside the page.","capture-label":"What Computer audio records: a browser tab's sound, or the whole computer's (another app or DAW).","input-device":"Which input LUCY records from, chosen here (your Mac's own setting is left alone; each LUCY remembers its own). Unplugged, it falls back to the default and says so.",share:"Opens the browser's picker: a tab with Also share tab audio, or Entire screen with Also share system audio for another app. Only the sound is kept.","share-how-app":"For another app or DAW, choose Entire screen in the picker: the whole computer's sound needs Chrome 141+ on macOS 14.2+.","share-how-tick":"In the picker, turn on Also share tab audio (a tab) or Also share system audio (the screen), or no sound comes.","share-how":"A tab's sound works in Chrome; the whole computer's sound needs Chrome 141+ on macOS 14.2+. Safari can't share sound.","computer-source":"What is being shared now: a tab, a window or the entire screen.","stop-sharing":"Stops sharing (the browser's own Stop sharing bar does the same). A take recording from it is cancelled.","rights-note":"Nobody here knows who owns a tab's or another app's sound, so takes from it are marked Unknown rights, and so is a Sampler pad they're sent to.","count-in":"Counts 4 or 8 beats before a take starts, mic or Master, so you come in on time. Off starts on the next bar line.",click:"The Studio's metronome while a take records, so you play to the beat. It never reaches the take.","count-in-label":"Counts 4 or 8 beats before a take starts, mic or Master, so you come in on time. Off starts on the next bar line.","cue-label":"How the count-in reaches you: a click on each beat, the number in big type here and over every Studio tab, or both.","click-label":"The Studio's metronome while a take records, so you play to the beat. It never reaches the take.",cue:"How the count-in reaches you: a click on each beat, the number in big type here and over every Studio tab, or both.",source:"The input LUCY records from: mono or stereo, and its sample rate (how many times a second it is measured).",allow:"Asks the browser for the microphone. LUCY needs it to record and to calibrate, and to show your inputs by name.","inputs-after":"The browser shows your inputs' names (mic, interface, BlackHole) only once the mic is allowed: then an Input menu appears here.",meter:"How loud your input is right now. Keep it below the top so takes don't distort.",monitor:"Lets you hear your input through LUCY as you play. Use headphones: on speakers it can feed back, and LUCY turns it off if it does.","input-more":"On a phone, timing correction folds away (round trip, Calibrate, Nudge): set it once. Tap to show or hide it.",count:"On a phone, the count-in, how it reaches you, and the click fold away. Tap to show or hide them.","hacks-cards":"On a phone, LUCY's effects fold away: the line says which are on. Tap to show the EQ and Compressor.","timing-label":"Allows for the delay between sound leaving and coming back in, so what you play on the beat lands on the beat.",roundtrip:"The delay from LUCY's output back to its input; takes are shifted by it. Until you Calibrate it is the browser's estimate.",calibrate:"Plays four clicks and listens for them to measure the round trip. Use speakers, not headphones, and keep quiet for two seconds.",nudge:"Fine-tunes the timing by up to 10 ms either way, on top of the round trip. Raise it if takes sound late, lower it if they sound early.","takes:empty":"Drop audio files here, or click to choose them. Takes you record or load appear here as cards, newest first.","take:card":"One take: click it to make it the one Record and Play act on. The outlined card is the selected one.","take:name":"The take's name. Double-click to rename it: Enter saves, Escape cancels.","take:region":"The part that plays, as bar.beat from Start to End, its length in bars and beats, and in seconds.","take:wave":"The take's sound with its bar lines and beats; outside the markers it is skipped. Click it to open the take large and edit it.","editor:start":"Where the take starts playing. Drag it (⌘ or Ctrl places it freely) or use the arrow keys; Shift moves a bar.","editor:end":"Where the take stops. Drag it (⌘ or Ctrl places it freely) or use the arrow keys; Shift moves a bar.","editor:overview":"The whole take. The frame is what the stage shows: drag it, or click to jump there.","editor:snap":"What Start and End snap to as you drag them: a zero crossing, or a bar, beat, eighth or sixteenth at the take's tempo. Zero makes loops join without a click.","editor:snippets":"Ten saved Start–End pairs to try before you send one. Click a number to jump there: while playing, it switches at the loop's end.","editor:snippet":"Saved: a click jumps Start and End here (again: at once); keys 1 to 0 do the same. Shift-click saves Start–End over it; Option-click clears it.","editor:snippet-empty":"Empty: click saves Start–End here; + saves in the first free slot.","editor:snip-add":"Saves Start and End in the first free slot. Nothing is overwritten.","editor:zoom-in":"Zooms in, past 128× to 8k×, then to Samples: one dot per sample. Pinch or ⌘-scroll zoom too.","editor:region":"Start, End and Length in milliseconds. Type a value or nudge it; under 50 ms the loop is heard as a tone and its pitch shows.","editor:start-ms":"Where the loop starts, in ms. Type a value and press Enter; with Zero it lands on the nearest rising zero crossing.","editor:end-ms":"Where the loop ends, in ms. Type a value and press Enter; with Zero it lands on the nearest rising zero crossing.","editor:length-ms":"How long the loop is, in ms (End moves); the shortest is 1 ms. A 4.54 ms loop plays as a 220 Hz tone.","editor:osc":"Under 50 ms the loop is an oscillator: play it here, on the computer keys or on a MIDI keyboard. Every key is its true note, whatever Tune is.","editor:osc-down":"An octave lower. Z does the same.","editor:osc-up":"An octave higher. X does the same.","editor:osc-send":"This loop becomes a table on ASTRID's OSC 1, with ASTRID's own filter, envelopes and Hacks. Undo is there.","editor:table-send":"The sound from Start to End, as recorded, becomes 64 waves on ASTRID's OSC 1, under its Position. Undo is there.","editor:tune":"The note heard from Start to End, and moving it: the speed stays. Tuned, a take keeps its pitch when the song's tempo changes.","editor:match":"Moves it as little as it takes to put every note heard into the song's key, on pitch. The song's key is set in LUPA.","editor:match-none":"Needs the song's key: set Key in LUPA's top bar. LUPA suggests one once enough notes are recorded.","editor:tune-note":"Tunes it to this note, the short way up or down. In a phrase, its longest note goes there.","editor:tune-st":"Up or down by whole semitones. The speed stays the same.","editor:tune-ct":"Up or down by cents, hundredths of a semitone, to bring it on pitch by ear.","editor:natural":"On: the same person, singing higher or lower. Off: the voice gets smaller or bigger with the notes.","editor:natural-off":"For a tuned take. On is the same person, singing higher or lower; Off, the voice gets smaller or bigger with the notes.","editor:tune-back":"Takes the tuning off: the take plays as it was recorded.","editor:add":"Start to End becomes a pass in LUPA's song, as you hear it now. What you do to the take later doesn't change the song.","editor:start-less":"Start earlier: one sample (Snap Off), one zero crossing (Zero) or one grid line. Shift moves ten.","editor:start-more":"Start later: one sample (Snap Off), one zero crossing (Zero) or one grid line. Shift moves ten.","editor:end-less":"End earlier: one sample (Snap Off), one zero crossing (Zero) or one grid line. Shift moves ten.","editor:end-more":"End later: one sample (Snap Off), one zero crossing (Zero) or one grid line. Shift moves ten.","editor:length-less":"Shorter: End moves one sample (Snap Off), one zero crossing (Zero) or one grid line. Shift moves ten.","editor:length-more":"Longer: End moves one sample (Snap Off), one zero crossing (Zero) or one grid line. Shift moves ten.","editor:loop":"How the loop goes round. Shorter than a 1/16 it is a drone, free of the tempo; longer, it stays locked to the bars.","editor:crossfade":"Fades the loop's end into the sound just before Start, 0 to 50% of the loop, so the seam is smooth. Send and Download keep it.","editor:normalize":"On, the take plays at LUCY's level standard; off, as it was recorded. The file is never changed.","editor:timing":"Plays the take a millisecond earlier or later (ten with Shift), to line it up with the music. The file is never changed.","editor:reset":"The whole take plays again: Start at its beginning, End at its end.","editor:undo":"Puts the last Start or End move back (⌘Z or Ctrl+Z). Each take remembers its last 50 moves until you reload.","editor:redo":"Puts the move you undid forward again (⇧⌘Z or Ctrl+Shift+Z). A new move clears it.","editor:play":"Loops the take from Start to End. Press again to stop.","editor:send":"Sends what you hear to the Sampler: Start to End at the Studio's tempo, through the Hacks, onto a pad, or all saved snippets at once. The take stays here.","editor:send-one":"The take as it plays now, onto the next empty pad or a pad you choose.","editor:send-all":"Every saved snippet, in key order 1 to 9, then 0, each on its own pad, named after the take and its key. One Undo in NYX puts the pads back.","editor:send-all-none":"Save a snippet first: + keeps Start–End in the next free slot.","editor:send-all-old":"This Sampler takes one sound at a time: an older NYX or Studio. Send the take, or one snippet at a time.","editor:send-empty":"Each snippet onto the next empty pad; pads that hold a sound are kept. Snippets that don't fit are listed and stay here.","editor:send-over":"Snippets onto Pads 1, 2, 3 and on, in key order, whatever they hold. NYX asks once before replacing, and one Undo puts them back.","editor:send-go":"Sends the snippets shown on the pads. No steps are turned on: tap a pad in NYX, or add its steps.","editor:send-add":"There's no Sampler in the Studio yet: adds one and puts the take as it plays on its Pad 1.","take:start":"Where the take starts playing. Drag it (Alt or Option skips the snap) or use the arrow keys; double-click to put it back at the start.","take:end":"Where the take stops and loops back to Start. Drag it or use the arrow keys; double-click to put it back at the end.","take:timing":"Shifts this take earlier (◀) or later (▶) by a millisecond, ten with Shift; double-click the value for 0. The recording itself is never changed.","take:plays":"Loop goes round until you stop it. Once plays Start to End one time, and a song playing goes on without it; a very short loop is a held tone, so it always loops.","take:level":"How loud this take is against the others, wherever it is played, sent or recorded. Double-click for 0 dB; all the way left is silent.","takes:starts":"When a take's Play comes in while music plays: the moment you click, on the next beat, or on the next bar. A loop started at once stays where you started it.","takes:how":"One at a time: a take's Play stops the one before it. Together: each take's Play is its own, and as many play as you like, in time with each other.","take:snap":"What the markers snap to: a zero crossing (a smooth join), or a bar, beat, eighth or sixteenth (whole beats, in time), or off.","take:normalize":"On, the take plays at the TRIKI level, so a quiet one fits the mix. Off, it plays as recorded; the audio itself is never changed.","take:normalize-gain":"How much Normalize turns this take up or down to sit at the TRIKI level. It never pushes a peak past −3 dBFS.","take:play":"Plays this take, looping its region in time with the clock; Stop stops it. Only the part between the markers plays.","take:send":"Puts this region on a Sampler pad as you hear it: at the Studio's tempo, through the Hacks. Whole bars loop on the Sampler's grid; any other length lands as it is.","take:more":"Download this take as a WAV file, or delete it.","take:undo":"Puts the last Start or End move back. ⌘Z or Ctrl+Z on the card does the same; ⇧ with it is Redo.","take:download":"Saves this take's region (between the markers) as a WAV file you can open in any audio app.","take:delete":"Deletes this take from this browser. Undo on the message that follows brings it back.","take:recording":"The take being recorded: it waits for the bar line (or for the Master's music), then fills in as the audio arrives.","take:cancel":"Stops this recording and drops it. Nothing is kept.","take:source":"Where the take came from: your Mic (or another input), the Studio's Master, Computer audio, a File you loaded, or LUPA's Print to LUCY.","take:rights":"A take of computer audio: nobody here knows who owns it, and a Sampler pad it's sent to says so too. Check the licence before you release anything with it.","take:fact:bars":"How many bars the whole take lasts at its tempo: 1, 2, 4 or 8 when recorded, up to 64 for a loaded file.","take:fact:secs":"How long the whole take lasts, in seconds.","take:fact:bpm":"The tempo it was recorded at. At another tempo it plays faster or slower, and its pitch follows.","take:fact:chans":"Mono (one channel) or stereo (two).","take:fact:rate":"Its sample rate: how many times a second the sound was measured.","take:fact:when":"When it was recorded or loaded. Rest on it for the full date and time.","send-to":"Which Sampler gets the take, when the Studio holds more than one.","send-pad":"The pad the take goes onto. A pad that has a sample is replaced only if you say so in the Sampler, and Undo there brings it back.","send-go":"Sends the region as you hear it to the chosen pad and opens the Sampler, where Undo puts the pad back. If that pad has a sample, the Sampler asks first.","send-name":"An optional name for the sample in the Sampler. Leave it empty to use the take's own name.","send-cancel":"Closes the picker without sending anything.","hack:switch":"Turns this effect on or off. Off, the sound passes through unchanged.","hack:eq":"Tone control: boost or cut the lows (below 150 Hz), the highs (above 6 kHz) and a middle band you can move.","hack:eq:low_db":"Boosts or cuts the lows, below about 150 Hz. Up is fuller and boomier, down is thinner.","hack:eq:mid_db":"Boosts or cuts the middle band set by Mid at. Up pushes that range forward, down scoops it out.","hack:eq:mid_hz":"Where the middle band sits, from 200 Hz (low) to 5 kHz (high). Move it to the range you want to boost or cut.","hack:eq:mid_q":"How wide the middle band is. Higher is narrower and more focused, lower is broader and gentler.","hack:eq:high_db":"Boosts or cuts the highs, above about 6 kHz. Up is brighter and airier, down is darker.","hack:eq:low_hz":"Where the low shelf starts: everything below it is boosted or cut.","hack:eq:lm_db":"Boosts or cuts the low-mid band.","hack:eq:lm_hz":"Where the low-mid band sits.","hack:eq:lm_q":"How narrow the low-mid band is. Higher is narrower.","hack:eq:hm_db":"Boosts or cuts the high-mid band.","hack:eq:hm_hz":"Where the high-mid band sits.","hack:eq:hm_q":"How narrow the high-mid band is. Higher is narrower.","hack:eq:high_hz":"Where the high shelf starts: everything above it is boosted or cut.","hack:eq:graph":"The EQ's curve over what LUCY plays right now: boosts rise above the middle line, cuts fall below it. Drag a dot to shape it (on a phone, tap to open it wide first).","hack:eq:node:low":"The low shelf: drag up or down to boost or cut, sideways to move where it starts. Double-click resets it.","hack:eq:node:lowmid":"The low-mid band: drag up or down to boost or cut, sideways to move it, and scroll for narrower or wider. Double-click resets it.","hack:eq:node:mid":"The middle band: drag up or down to boost or cut, sideways to move it, and scroll over it for narrower or wider. Double-click resets it.","hack:eq:node:highmid":"The high-mid band: drag up or down to boost or cut, sideways to move it, and scroll for narrower or wider. Double-click resets it.","hack:eq:node:high":"The high shelf: drag up or down to boost or cut, sideways to move where it starts. Double-click resets it.","comp-gauge":"What reaches the compressor (In, the threshold as a tick), how much it turns down (GR) and what comes out (Out).","hack:meter":"The level going into this effect (left bar) and coming out of it (right bar), from −48 dB up to full scale; orange near clipping. Off, it still shows the input, greyed.","hack:max":"Opens this effect wide, over the modules beside it, so its graph is easy to see. Click again, the ×, or Escape puts it back.","hack:compressor":"Evens out the volume: loud moments are turned down, so the take sounds tighter and more even.","hack:compressor:threshold_db":"The level where turning down starts. Lower catches more of the sound, for a stronger, flatter effect.","hack:compressor:ratio":"How hard loud parts are turned down above the threshold. 1:1 does nothing; higher squashes more.","hack:compressor:attack_ms":"How quickly it turns down once the sound gets loud. Slower lets the start of each note punch through.","hack:compressor:release_ms":"How quickly it lets go once the sound gets quieter. Short recovers fast; long is smoother and steadier.","hack:compressor:makeup_db":"Turns the result back up after compression, to win back the lost volume."};function Dh(e){return`lucy-help-${e.replace(/[^\w-]/g,"-")}`}function Iw(e=document){const t=e.querySelector("[data-lucy-help]");if(t)return t;const n=e.createElement("div");n.hidden=!0,n.dataset.lucyHelp="";for(const[a,o]of Object.entries(At)){const i=e.createElement("span");i.id=Dh(a),i.textContent=o,n.append(i)}return e.body.append(n),n}function Y(e,t,...n){const a=At[e];if(!a)return;t&&t.getAttribute(oi)!==a&&t.setAttribute(oi,a);const o=Dh(e);for(const i of n)i&&i.getAttribute("aria-describedby")!==o&&i.setAttribute("aria-describedby",o)}function _w(e,t,n,a=o=>o){const o=`module:${t}`;Y(o,e.querySelector(".nc-module-hd .nc-title")),Y(o,e.querySelector(".nc-slim"));const i=l=>e.querySelector(`[data-nc-id="${l.replace(/["\\]/g,"\\$&")}"]`),r=l=>{const c=i(l.id);if(!c)return;const d=a(l.id);switch(l.type){case"slider":case"select":Y(d,c.querySelector(".nc-label"),c.querySelector("input, select"));break;case"readout":case"canvas":Y(d,c.querySelector(".nc-label"));break;case"button":Y(d,c,c);break;case"choice":Y(d,c,...c.querySelectorAll("[data-nc-choice]"));break;case"label":Y(d,c);break;case"group":Y(d,c.querySelector(":scope > .nc-group-toggle"),c.querySelector(":scope > .nc-group-toggle"));for(const u of l.controls??[])r(u);break;case"fx":{Y(d,c.querySelector(".nc-ui-fx-name"),c.querySelector("[data-nc-fx-switch]")),Y("hack:switch",c.querySelector("[data-nc-fx-switch]")),Y("hack:meter",null,...c.querySelectorAll("[data-nc-fx-level]"));for(const u of[...l.controls??[],...l.more??[]])r(u);break}}};for(const l of n)r(l)}const Hw=48e3;function jw(e,t){try{const n=e?.latency?.(t);return typeof n=="number"&&Number.isFinite(n)&&n>0&&n<=Hw?Math.round(n):0}catch{return 0}}function Ww(e,t){return{from:e.from+t,to:e.to+t}}const Uw="instance",Vw=99;function no(e=typeof location>"u"?"":location.search){const t=new URLSearchParams(e).get(Uw)?.trim()??"";if(!/^\d+$/.test(t))return 1;const n=Number(t);return n>=2&&n<=Vw?n:1}function _d(e,t){return t===1?e:`${e}#${t}`}function Gw(e,t){return t===1?e:`${e} ${t}`}let Wn;function Kw(e,t=no()){if(Wn!==void 0)return Wn;Wn=null;try{if(typeof window>"u"||window.parent===window)return Wn;const n=window.parent.ncStudio;n&&n.version===1&&(Wn=n.attach(e,{instance:t}))}catch{}return Wn}function Yw(){let e;try{if(typeof window<"u"&&window.parent!==window){const a=window.parent.ncStudio;a&&a.version===1&&typeof a.syncScope=="string"&&a.syncScope&&(e=a.syncScope)}}catch{}if(!e)return{};const t=`/studio/${e}`,n=globalThis.navigator?.locks??null;return{channel:`nc-sync${t}`,locks:n?{request:(a,o,i)=>n.request(`${a}${t}`,o,i)}:null}}function Rh(){try{if(typeof window>"u"||window.parent===window)return null;const e=window.parent.ncStudio;return e&&e.version===1&&typeof e.fxWorklet=="string"&&e.fxWorklet?e.fxWorklet:null}catch{return null}}function Tl(){try{if(typeof window>"u"||window.parent===window)return null;const e=window.parent.ncStudio;return e?.version===1&&e.grab?e.grab:null}catch{return null}}function Bh(){try{if(typeof window>"u"||window.parent===window)return null;const e=window.parent.ncStudio;return e?.version===1&&e.countIn?e.countIn:null}catch{return null}}function hn(){try{if(typeof window>"u"||window.parent===window)return null;const e=window.parent.ncStudio;return e?.version===1&&e.play?e.play:null}catch{return null}}function Kt(e,t=no()){return t>1?`${e}#${t}`:e}function Xw(e,t=no()){const n=hn()?.owner()??null;return n===null||n==="studio"||n===Kt(e,t)}const Ss="master",Qw=1,Zw=6e3;function Jw(e,t,n=0,a=Qw){if(t){const i=Math.max(0,Math.floor(e/ee)*ee);return e-i<=a?i:di(e)}let o=Math.max(0,di(e));return o-e<n&&(o+=ee),o}function ek(e,t,n,a){const o=Math.round(e*a);return{from:o,to:o+tk(t,n,a)}}function tk(e,t,n){return Math.round(e*ee*60/t*n)}class nk{constructor(t){this.deps=t}current={kind:"idle"};rec=null;stopTimer=null;job=0;startSeconds=null;get phase(){return this.current}get busy(){return this.current.kind!=="idle"}press(){this.busy?this.cancel():this.arm()}arm(){if(this.busy)return!0;const t=this.deps.grab();return t?.record?(t.listen(Ss),this.set({kind:"waiting"}),this.deps.running()&&this.start(!1),!0):(this.deps.failed("unavailable"),!1)}cancel(){this.drop(),this.set({kind:"idle"})}clockChanged(t){if(this.current.kind==="waiting"&&this.deps.running())this.start(t);else if(this.current.kind==="recording"&&!this.deps.running()){const n=this.current,a=this.deps.now?.();if(n.countBeat<n.startBeat&&a!==void 0&&a<(this.startSeconds??0)){this.drop(),this.set({kind:"waiting"});return}this.drop(),this.set({kind:"idle"}),this.deps.failed("stopped")}}start(t){const n=this.deps.grab(),a=this.deps.beatNow(),o=Math.max(0,Math.round(this.deps.countIn?.()??0)),{countBeat:i,startBeat:r}=o>0?zh(a,t,o,this.deps.leadBeats()):(()=>{const y=Jw(a,t,this.deps.leadBeats());return{countBeat:y,startBeat:y}})(),l=this.deps.bars(),c=this.deps.bpm(),d=this.deps.sampleRate(),{from:u,to:p}=Ww(ek(this.deps.contextTime(r),l,c,d),jw(n??null,Ss)),f=n?.record?.(Ss,u)??null;if(!f){this.set({kind:"idle"}),this.deps.failed("unavailable");return}const m=++this.job,g=this.deps.nextId();this.rec=f,this.startSeconds=this.deps.contextTime(r),this.set({kind:"recording",id:g,countBeat:i,startBeat:r,endBeat:r+l*ee,bars:l,bpm:c,from:u,to:p});const b=(p-u)/d*1e3,h=Math.max(0,(this.deps.contextTime(r)-this.nowContext())*1e3);this.stopTimer=this.deps.after(h+b+Zw,()=>{m===this.job&&(this.drop(),this.set({kind:"idle"}),this.deps.failed("timeout"))}),f.stop(p).then(y=>this.finish(m,y),()=>this.finish(m,null))}nowContext(){return this.deps.contextTime(this.deps.beatNow())}finish(t,n){if(t!==this.job||this.current.kind!=="recording")return;const a=this.current;this.stopTimer?.(),this.stopTimer=null,this.rec=null,this.set({kind:"idle"});const o=n?.[0]?.length??0;if(!n||o===0){this.deps.failed("empty");return}this.deps.done({id:a.id,bars:a.bars,bpm:a.bpm,startBeat:a.startBeat,from:a.from,to:a.to,channels:n})}drop(){this.job++,this.stopTimer?.(),this.stopTimer=null,this.rec?.cancel(),this.rec=null,this.startSeconds=null}set(t){this.current=t,this.deps.changed()}}function ak(e){let t=0;for(const n of e)for(const a of n)t=Math.max(t,Math.abs(a));return t}const Mn=["off","zero","bar","beat","8","16"],ok="beat",Ro={off:"Off",zero:"Zero",bar:"Bar",beat:"Beat",8:"1/8",16:"1/16"};function rt(e){return 60/e.bpm*e.sampleRate}function Ph(e,t){const n=rt(e);switch(t){case"bar":return n*ee;case"beat":return n;case"8":return n/2;case"16":return n/4;default:return null}}function Fn(e,t){return t==="off"||t==="zero"?Math.min(e.frames,ik(e)):Math.min(e.frames,Math.max(1,Math.round(rt(e)/4)))}function ik(e){return Math.max(1,Math.round(e.sampleRate/1e3))}function G(e){return e.region??{start:0,end:e.frames}}function sk(e,t){return t.start<=0&&t.end>=e.frames}function Ll(e,t,n,a){const o=Ph(e,n),i=Math.max(0,Math.min(e.frames,t));if(n==="zero")return a?.nearest(i)??Math.round(i);if(o===null)return Math.round(i);const r=Math.round(Math.round(i/o)*o);return Math.abs(e.frames-i)<Math.abs(r-i)?e.frames:Math.max(0,Math.min(e.frames,r))}function an(e,t,n,a){const o=G(e),i=Fn(e,a),r=Math.round(n);return t==="start"?{start:Math.max(0,Math.min(r,o.end-i)),end:o.end}:{start:o.start,end:Math.min(e.frames,Math.max(r,o.start+i))}}function rk(e,t){if(!t||typeof t!="object")return;const n=t,a=n.start,o=n.end;if(typeof a!="number"||typeof o!="number"||!Number.isFinite(a)||!Number.isFinite(o))return;const i=Math.round(a),r=Math.round(o);if(!(i<0||r>e.frames||r-i<Fn(e,"off"))&&!(i===0&&r===e.frames))return{start:i,end:r}}function ui(e,t,n,a,o=!1,i){const r=G(e),l=t==="start"?r.start:r.end;if(a==="zero"&&!o){const g=i?.next(l,n)??Math.round(l+n*rt(e)/4);return an(e,t,Math.max(0,Math.min(e.frames,g)),a)}const c=o?rt(e)*ee:Ph(e,a)??rt(e)/4,d=l/c,p=Math.abs(d-Math.round(d))*c<.5?Math.round(d)+n:n>0?Math.ceil(d):Math.floor(d);let f=Math.round(p*c);return n>0&&f>e.frames&&(f=e.frames),n>0&&Math.abs(e.frames-f)<1&&(f=e.frames),an(e,t,f,a)}function Ke(e,t){const n=t/rt(e)*4,a=Math.round(n),o=Math.abs(n-a)*(rt(e)/4)<1,i=o?a:Math.floor(n),r=Math.floor(i/16)+1,l=Math.floor(i%16/4)+1,c=i%4+1;return`${o?"":"≈"}${r}.${l}${c===1?"":`.${c}`}`}function qh(e){const t=Math.round(e*1e3)/1e3,n=Math.floor((t+1e-9)/ee),a=Math.round((t-n*ee)*1e3)/1e3,o=[];if(n&&o.push(`${n} bar${n===1?"":"s"}`),a>0||!n){const i=Number.isInteger(a)?String(a):String(Math.round(a*100)/100);o.push(`${i} beat${a===1?"":"s"}`)}return o.join(" ")}function lt(e,t=G(e)){return(t.end-t.start)/rt(e)}function lk(e,t=G(e)){const n=(t.end-t.start)/e.sampleRate;return t.end-t.start<Fn(e)?`${Ke(e,t.start)} · ${(n*1e3).toFixed(2)} ms loop`:`${Ke(e,t.start)} → ${Ke(e,t.end)} · ${qh(lt(e,t))} · ${n.toFixed(2)} s`}function ck(e,t,n){const a=Math.round(n/rt(e)*4),o=Math.floor(a/16)+1,i=Math.floor(a%16/4)+1;return`${t==="start"?"Start":"End"}: ${(n/e.sampleRate).toFixed(2)} s, bar ${o} beat ${i}`}const dk=4,uk=256;function pk(e,t=G(e),n=dk){const a=rt(e)*ee,o=t.end-t.start,i=Math.round(o/a);if(!(i<1||i>uk))return Math.abs(o-i*a)<=n?i:void 0}function Oh(e,t,n=0){let a=Math.ceil(e/ee-1e-6)*ee+0;a-e<n&&(a+=ee);const o=Math.max(1e-6,t),i=(a%o+o)%o;return{startBeat:a,offsetBeats:Math.abs(i-o)<1e-6?0:i}}function hk(e){const t=rt(e),n=[],a=[],o=Math.floor(e.frames/t+1e-6);for(let i=1;i<=o;i++){const r=i*t/e.frames;if(r>=1-1e-6)break;(i%ee===0?n:a).push(r)}return{bars:n,beats:a}}const Ih=50,Ar=.5,_h=2,Hh=1,Yn=(e,t)=>e/t*1e3,fk=(e,t)=>Math.round(e*t/1e3);function xo(e){return(Math.round(e*100)/100).toFixed(2)}function mk(e){const t=e.trim().replace(/\s*ms$/i,"").replace(",",".").replace(/\s+/g,"");if(!/^\+?\d*\.?\d+$|^\+?\d+\.$/.test(t))return null;const n=Number(t);return Number.isFinite(n)&&n>=0?n:null}function $e(e,t=G(e)){return t.end-t.start<Fn(e)}function gk(e,t=G(e)){return $e(e,t)?"Drone (free-running)":"Tempo-locked"}const bk=["C","C♯","D","D♯","E","F","F♯","G","G♯","A","A♯","B"];function Wa(e,t,n=1){if(e<=0||Yn(e,t)>=Ih)return null;const a=t/e*n,o=69+12*Math.log2(a/440),i=Math.round(o),r=Math.round((o-i)*100),l=`${bk[(i%12+12)%12]}${Math.floor(i/12)-1}`,c=r===0?"±0":r>0?`+${r}`:`−${-r}`;return{hz:a,note:l,cents:r,text:`${a.toFixed(1)} Hz · ${l} ${c} c`}}function Ie(e){return typeof e=="number"&&Number.isFinite(e)?Math.min(Ar,Math.max(0,Math.round(e*100)/100)):0}function Sr(e,t){const n=e.end-e.start;return Math.max(0,Math.min(Math.round(n*Ie(t)),e.start,n))}function jh(e,t){const n=Math.min(1,Math.max(0,e))*Math.PI/2,a=Math.cos(n),o=Math.sin(n),i=1/Math.sqrt(1+Math.min(1,Math.max(0,t))*2*a*o);return{out:a*i,in:o*i}}function Wh(e,t,n,a){let o=0,i=0,r=0;for(const l of e)for(let c=0;c<a;c++){const d=l[t+c]??0,u=l[n+c]??0;o+=d*u,i+=d*d,r+=u*u}return i>0&&r>0?o/Math.sqrt(i*r):0}function Pn(e,t,n,a=!1){const o=Math.max(0,t.end-t.start),i=e.map(l=>l.slice(t.start,t.end)),r=Sr(t,n);if(r>0){const l=t.end-r,c=t.start-r,d=Wh(e,l,c,r);for(let u=0;u<r;u++){const p=jh((u+1)/r,d);for(const[f,m]of e.entries()){const g=i[f];g&&(g[o-r+u]=(m[l+u]??0)*p.out+(m[c+u]??0)*p.in)}}}if(a&&o>0)for(const l of i){let c=0;for(let u=0;u<o;u++)c+=l[u]??0;const d=c/o;if(d)for(let u=0;u<o;u++)l[u]=(l[u]??0)-d}return i}function Cl(e,t){const n=e[0]?.length??0;if(!n)return e.map(o=>o.slice());const a=Math.max(1,Math.ceil(t/n));return e.map(o=>{const i=new Float32Array(n*a);for(let r=0;r<a;r++)i.set(o,r*n);return i})}function yk(e,t){const n=G(e),a=$e(e,n),o=Ie(e.crossfade);if(!a&&!o)return{channels:t.map(r=>r.slice(n.start,n.end)),loops:!1};const i=Pn(t,n,o,a);return{channels:a?Cl(i,_h*e.sampleRate):i,loops:!0}}function Er(e,t,n,a){return an(e,t,Math.max(0,Math.min(e.frames,n)),a)}function vk(e,t,n,a,o){const i=G(e),r=fk(n,e.sampleRate),l=t==="start"?"start":"end",c=t==="length"?i.start+r:r;return Er(e,l,Ll(e,c,a,o),a)}function wk(e,t,n,a,o=!1,i){const r=t==="start"?"start":"end";let l=G(e);for(let c=o?10:1;c>0;c--){const d={...e,region:l},u=r==="start"?l.start:l.end;let p;if(a==="off"?p=Er(d,r,u+n,a):a==="zero"?p=Er(d,r,i?.next(u,n)??u+n,a):p=ui(d,r,n,a,!1),p.start===l.start&&p.end===l.end)break;l=p}return l}const kk=-16,xk=-3,Uh=24,$k=3,Mk=-80,Hd=e=>e>0?20*Math.log10(e):Number.NEGATIVE_INFINITY;function Ak(e,t,n=$k){const a=e[0]?.length??0;if(!a||!e.length)return{rmsDb:Number.NEGATIVE_INFINITY,peakDb:Number.NEGATIVE_INFINITY};const o=Math.max(1,Math.round(t*.01)),i=Math.ceil(a/o),r=new Float64Array(i);let l=0;for(const m of e)for(let g=0;g<a;g++){const b=m[g]??0;r[g/o|0]+=b*b;const h=b<0?-b:b;h>l&&(l=h)}const c=Math.min(i,Math.max(1,Math.round(n*t/o))),d=c===i?a:c*o;let u=0;for(let m=0;m<c;m++)u+=r[m];let p=u;for(let m=c;m<i;m++)u+=r[m]-r[m-c],u>p&&(p=u);const f=Math.max(0,p)/(d*e.length);return{rmsDb:Hd(Math.sqrt(f)),peakDb:Hd(l)}}function Sk(e){if(!Number.isFinite(e.rmsDb)||e.rmsDb<Mk)return 0;let t=Math.min(kk-e.rmsDb,Uh);return Number.isFinite(e.peakDb)&&(t=Math.min(t,xk-e.peakDb)),Math.round(t*10)/10}function Yt(e,t){return Sk(Ak(e,t))}const Ln=-48,Ri=6,Ek=e=>Number.isFinite(e)?Math.round(Math.min(Ri,Math.max(Ln,e))*2)/2:0;function Lt(e){const t=e.normalize,n=e.trimDb??0;return n<=Ln?0:10**(((t?.on?t.gainDb:e.levelDb??0)+n)/20)}function Tk(e){if(!e||typeof e!="object")return;const t=e;if(typeof t.on!="boolean")return;const n=t.gainDb;if(!(typeof n!="number"||!Number.isFinite(n)||n<-60||n>Uh))return{on:t.on,gainDb:n}}function Nl(e){const t=Math.round(e*10)/10;return t===0?"0.0 dB":`${t>0?"+":"−"}${Math.abs(t).toFixed(1)} dB`}function Lk(e){const t=e.length,n=Math.floor((t-1)/2),a=new Float32Array(n+1),o=new Float32Array(n+1);for(let i=1;i<=n;i++){const[r,l]=[Math.cos(2*Math.PI*i/t),Math.sin(2*Math.PI*i/t)];let[c,d,u,p]=[1,0,0,0];for(let f=0;f<t;f++){const m=e[f]??0;u+=m*c,p+=m*d;const g=c*r-d*l;d=c*l+d*r,c=g}a[i]=2*u/t,o[i]=2*p/t}return{cos:a,sin:o}}const Ck=.95,Nk=32,Fk=8;function zk(e){const t=(e[0]?.cos.length??1)-1,n=new Float64Array(t+1);let a=0;for(const o of e)for(let i=1;i<=t;i++){const r=(o.cos[i]??0)**2+(o.sin[i]??0)**2;n[i]=(n[i]??0)+r,a+=r}if(!(a>0))return 1;for(let o=Math.min(Nk,Math.floor(2*t/Fk));o>1;o--){let i=0;for(let r=o;r<=t;r+=o)i+=n[r]??0;if(i>=a*Ck)return o}return 1}const Vh={KeyA:0,KeyW:1,KeyS:2,KeyE:3,KeyD:4,KeyF:5,KeyT:6,KeyG:7,KeyY:8,KeyH:9,KeyU:10,KeyJ:11,KeyK:12,KeyO:13,KeyL:14,KeyP:15,Semicolon:16,Quote:17},Gh=[..."AWSEDFTGYHUJKOLP;'"],Kh="KeyZ",Yh="KeyX",Dk=[...Object.keys(Vh),Kh,Yh],Es=Gh.length,Xh=1,Qh=6,Rk=3,Tr=.8,Zh=e=>Math.min(Qh,Math.max(Xh,Math.round(e))),Jh=e=>(Zh(e)+1)*12,jd=e=>[1,3,6,8,10].includes(e%12),Bk=["C","C♯","D","D♯","E","F","F♯","G","G♯","A","A♯","B"],Wd=e=>`${Bk[(e%12+12)%12]}${Math.floor(e/12)-1}`,Pk=e=>.35+.65*Math.min(1,Math.max(0,e));function qk(e){if(e.ctrlKey||e.metaKey||e.altKey||e.isComposing)return null;if(e.code===Kh)return{kind:"octave",by:-1};if(e.code===Yh)return{kind:"octave",by:1};const t=Vh[e.code];return t===void 0?null:{kind:"note",semitone:t}}class Ok{constructor(t,n){this.on=t,this.off=n}holders=new Map;press(t,n,a){if(this.holders.get(t)===n)return;this.release(t);const o=this.has(n);this.holders.set(t,n),o||this.on(n,a)}release(t){const n=this.holders.get(t);n!==void 0&&(this.holders.delete(t),this.has(n)||this.off(n))}releaseAll(t=()=>!0){for(const n of[...this.holders.keys()])t(n)&&this.release(n)}has(t){return[...this.holders.values()].includes(t)}}const Ik=.004,_k=.013,Hk=.12,Ts=.015,jk=16,Wk=.5,Uk=e=>440*2**((e-69)/12);class ef{constructor(t,n){this.ctx=t,this.output=n}voices=new Map;wave=null;waves=[];order=0;get sounding(){return[...this.voices.keys()]}setWave(t){if(!t){this.wave=null,this.allOff();return}const n=this.wave;if(n?.key===t.key&&n.level===t.level)return;this.wave=t,n?.key!==t.key&&(this.waves=t.parts.map(o=>new PeriodicWave(this.ctx,{real:o.cos,imag:o.sin,disableNormalization:!0})));const a=this.ctx.currentTime;for(const o of this.voices.values()){const i=o.tone;i.gain.gain.cancelScheduledValues(a),i.gain.gain.setValueAtTime(i.gain.gain.value,a),i.gain.gain.linearRampToValueAtTime(0,a+Ts);for(const r of i.oscillators)r.stop(a+Ts+.01);o.tone=this.tone(o.midi,a,Ts,o.envelope)}}noteOn(t,n){const a=this.output();if(!this.wave||!a)return;if(this.noteOff(t),this.voices.size>=jk){const l=[...this.voices.values()].reduce((c,d)=>d.order<c.order?d:c);this.noteOff(l.midi)}const o=this.ctx.currentTime,i=new GainNode(this.ctx,{gain:0});i.gain.setValueAtTime(0,o),i.gain.linearRampToValueAtTime(n*Wk,o+Ik),i.connect(a);const r=this.tone(t,o,0,i);this.voices.set(t,{midi:t,velocity:n,envelope:i,tone:r,order:this.order++})}noteOff(t){const n=this.voices.get(t);if(!n)return;this.voices.delete(t);const a=this.ctx.currentTime,o=n.envelope.gain;typeof o.cancelAndHoldAtTime=="function"?o.cancelAndHoldAtTime(a):(o.cancelScheduledValues(a),o.setValueAtTime(o.value,a)),o.setTargetAtTime(0,a,_k);for(const r of n.tone.oscillators)r.stop(a+Hk);const i=n.tone.oscillators[0];i&&(i.onended=()=>n.envelope.disconnect())}allOff(){for(const t of[...this.voices.keys()])this.noteOff(t)}tone(t,n,a,o){const{level:i=1,cycles:r=1}=this.wave??{},l=new GainNode(this.ctx,{gain:a?0:i});a&&(l.gain.setValueAtTime(0,n),l.gain.linearRampToValueAtTime(i,n+a));const d=this.waves.length>1?new ChannelMergerNode(this.ctx,{numberOfInputs:2}):null;d?.connect(l);const u=Uk(t)/r,p=this.waves.slice(0,2).map((f,m)=>{const g=new OscillatorNode(this.ctx,{frequency:u,periodicWave:f});return d?g.connect(d,0,m):g.connect(l),g.start(n),g});return l.connect(o),{oscillators:p,gain:l}}}const Bi=600;class pi{constructor(t,n=Bi){this.totalFrames=t,this.columns=n,this.peaks=new Float32Array(n*2)}peaks;at=0;get filled(){return this.totalFrames<=0?0:Math.min(this.columns,Math.ceil(this.at/this.totalFrames*this.columns))}get frames(){return this.at}add(t){const n=t[0]?.length??0;if(!n||this.totalFrames<=0)return;const a=this.totalFrames/this.columns;let o=0;for(;o<n&&this.at<this.totalFrames;){const i=Math.min(this.columns-1,Math.floor(this.at/a)),r=Math.min(this.totalFrames,Math.ceil((i+1)*a)),l=Math.max(1,Math.min(n-o,r-this.at));let c=this.peaks[i*2]??0,d=this.peaks[i*2+1]??0;for(const u of t)for(let p=o;p<o+l;p++){const f=u[p]??0;f<c&&(c=f),f>d&&(d=f)}this.peaks[i*2]=Math.max(-1,c),this.peaks[i*2+1]=Math.min(1,d),o+=l,this.at+=l}}}function qn(e,t=Bi){const n=new pi(e[0]?.length??0,t);return n.add(e),n.peaks}function Ud(e,t=e.length/2,n=.01){const a=Math.min(e.length/2,Math.max(0,Math.floor(t)));if(!a)return"";const o=d=>Math.round(d*1e3)/1e3,i=[],r=[],l=d=>o(-Math.max(e[d*2+1]??0,n)),c=d=>o(-Math.min(e[d*2]??0,-n));i.push(`0 ${l(0)}`);for(let d=0;d<a;d++)i.push(`${d+.5} ${l(d)}`);i.push(`${a} ${l(a-1)}`),r.push(`${a} ${c(a-1)}`);for(let d=a-1;d>=0;d--)r.push(`${d+.5} ${c(d)}`);return r.push(`0 ${c(0)}`),`M${i.join("L")}L${r.join("L")}Z`}function Vk(e,t=Date.now()){const n=Date.parse(e);if(!Number.isFinite(n))return"";const a=Math.max(0,(t-n)/1e3);if(a<45)return"just now";const o=Math.round(a/60);if(o<60)return`${o} min ago`;const i=Math.round(o/60);if(i<24)return`${i} h ago`;const r=Math.round(i/24);return r===1?"yesterday":r<7?`${r} days ago`:new Date(n).toLocaleDateString(void 0,{day:"numeric",month:"short"})}function Gk(e){const t=Date.parse(e);return Number.isFinite(t)?new Date(t).toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short"}):""}const Fl=["C","C♯","D","D♯","E","F","F♯","G","G♯","A","A♯","B"],mt=1,hi=1024,Kk=48,tf=128,Vd=40,Gd=64,Kd=8,Yd=16,Xd=1024,nf=16,zl=48,Dl=255,Yk=["chord","root","top"],Xk=["chord","root","top","arp","note"];function Qk(e){const t=ia(e.fromBeat??0),n=Math.max(t,ia(e.toBeat??e.lengthBeats)),a=Math.min(ia(e.fadeBeats??0),(n-t)/2),o=e.reverse===!0;return!o&&t===0&&n>=e.lengthBeats&&!(e.fadeBeats&&e.fadeBeats>0)?null:{fromBeat:t,toBeat:n,fadeBeats:a,reverse:o}}const ia=e=>Math.max(0,Math.min(wn,e)),Qd=24,Zd=-60,Zk=["ask","armed","recording","cancel","quiet","added","undo","undone"],Jd=9999,wn=256,Lr=2,$o=128,af=64,Cr=24,eu=4,tu=64,Ua=e=>typeof e=="object"&&e!==null,qe=e=>typeof e=="string"&&e.length>0&&e.length<=tf,me=e=>typeof e=="number"&&Number.isFinite(e);function nu(e){return Ua(e)?qe(e.id)?qe(e.source)?!Number.isInteger(e.note)||e.note<0||e.note>127?"note must be a whole number 0–127":!me(e.velocity)||e.velocity<0||e.velocity>1?"velocity must be 0–1":me(e.startBeat)?!me(e.lengthBeats)||e.lengthBeats<0?"bad lengthBeats":!me(e.spanBeats)||e.spanBeats<=0?"bad spanBeats":!me(e.gate)||e.gate<=0||e.gate>1?"gate must be above 0, at most 1":!me(e.offsetSec)||Math.abs(e.offsetSec)>2?"bad offsetSec":typeof e.role!="string"||!Xk.includes(e.role)?"bad role":Number.isInteger(e.hit)?!Number.isInteger(e.root)||e.root<0||e.root>127?"bad root":e.slice!==void 0&&!sf(e.slice)?`slice must be a whole number 0–${Dl}`:e.gain!==void 0&&!Nr(e.gain)?"gain must be 0–1":e.how!==void 0&&!of(e.how)?`how must be 1–${zl} characters`:null:"bad hit":"bad startBeat":"bad source":"bad id":"not an object"}const of=e=>typeof e=="string"&&e.length>0&&e.length<=zl,sf=e=>Number.isInteger(e)&&e>=0&&e<=Dl,Jk=e=>Number.isInteger(e)&&e>=1&&e<=nf;function rf(e){if(!Ua(e))return"not an object";if(!qe(e.id))return"bad id";if(!me(e.beat))return"bad beat";if(e.type==="slot")return!Number.isInteger(e.slot)||e.slot<1||e.slot>Yd?`slot must be a whole number 1–${Yd}`:null;if(e.type==="chordPad")return e.pad!==null&&!Jk(e.pad)?`pad must be a whole number 1–${nf}, or null`:null;if(e.type==="take"){if(!qe(e.take))return"bad take";if(!me(e.lengthBeats)||e.lengthBeats<=0||e.lengthBeats>wn)return`lengthBeats must be above 0, at most ${wn}`;if(e.gain!==void 0&&(!me(e.gain)||e.gain<0||e.gain>Lr))return`gain must be 0–${Lr}`;if(e.offsetBeats!==void 0&&(!me(e.offsetBeats)||e.offsetBeats<0||e.offsetBeats>=e.lengthBeats))return"offsetBeats must be from 0, below lengthBeats";if(e.peaks!==void 0&&!(Array.isArray(e.peaks)&&e.peaks.length<=$o&&e.peaks.every(t=>me(t)&&t>=0&&t<=1)))return`peaks must be at most ${$o} values 0–1`;if(e.normalize!==void 0&&typeof e.normalize!="boolean")return"normalize must be true or false";if(e.normalizeDb!==void 0&&(!me(e.normalizeDb)||e.normalizeDb<Zd||e.normalizeDb>Qd))return`normalizeDb must be ${Zd}–${Qd}`;for(const t of["fromBeat","toBeat","fadeBeats"])if(e[t]!==void 0&&!me(e[t]))return`${t} must be a number`;return e.reverse!==void 0&&typeof e.reverse!="boolean"?"reverse must be true or false":null}return e.type==="lap"?!me(e.lengthBeats)||e.lengthBeats<=0||e.lengthBeats>wn?`lengthBeats must be above 0, at most ${wn}`:null:e.type==="voice"?typeof e.state!="string"||!Zk.includes(e.state)?"bad voice state":e.lengthBeats!==void 0&&(!me(e.lengthBeats)||e.lengthBeats<=0||e.lengthBeats>wn)?`lengthBeats must be above 0, at most ${wn}`:e.state==="armed"&&e.lengthBeats===void 0?"an armed voice pass needs lengthBeats":e.pass!==void 0&&!(Number.isInteger(e.pass)&&e.pass>=1&&e.pass<=Jd)?`pass must be a whole number 1–${Jd}`:e.take!==void 0&&!qe(e.take)?"bad take":(e.state==="undo"||e.state==="undone")&&e.take===void 0?"undo needs its take":e.peaks!==void 0&&!(Array.isArray(e.peaks)&&e.peaks.length<=$o&&e.peaks.every(t=>me(t)&&t>=0&&t<=1))?`peaks must be at most ${$o} values 0–1`:null:e.type==="param"?typeof e.param!="string"||!e1.test(e.param)?`param must be 1–${af} letters, digits, '.', '-' or '_'`:Nr(e.value)?e.label!==void 0&&!au(e.label)?`label must be 1–${Cr} characters`:e.text!==void 0&&!au(e.text)?`text must be 1–${Cr} characters`:e.from!==void 0&&!Nr(e.from)?"from must be 0–1":e.glide!==void 0&&(!me(e.glide)||e.glide<=0||e.glide>eu)?`glide must be above 0, at most ${eu} beats`:null:"value must be 0–1":"bad type"}const e1=new RegExp(`^[A-Za-z0-9._-]{1,${af}}$`),Nr=e=>me(e)&&e>=0&&e<=1,au=e=>typeof e=="string"&&e.length>0&&e.length<=Cr;function t1(e){if(!Ua(e))return"not an object";if(e.type==="sound")return qe(e.id)?me(e.beat)?e.stopped!==void 0&&e.stopped!==!0?"stopped must be true when present":null:"bad beat":"bad id";if(e.type!=="note")return rf(e);if(!qe(e.id))return"bad id";if(!me(e.beat))return"bad beat";if(typeof e.on!="boolean")return"on must be true or false";if(e.pattern!==void 0&&e.pattern!==!0)return"pattern must be true when present";if(e.stopped!==void 0&&e.stopped!==!0)return"stopped must be true when present";if(e.pattern===!0&&e.stopped===!0)return"a pattern note plays on a running clock";if(e.form!==void 0&&(e.pattern!==!0||typeof e.form!="string"||!e.form.length||e.form.length>tu))return`form is 1–${tu} characters, on a pattern note only`;if(!Number.isInteger(e.note)||e.note<0||e.note>127)return"note must be a whole number 0–127";if(e.on){if(!me(e.velocity)||e.velocity<=0||e.velocity>1)return"velocity must be above 0, at most 1";if(e.slice!==void 0&&!sf(e.slice))return`slice must be a whole number 0–${Dl}`;if(e.name!==void 0&&(typeof e.name!="string"||!e.name.length||e.name.length>Vd))return`name must be 1–${Vd} characters`;if(e.how!==void 0&&!of(e.how))return`how must be 1–${zl} characters`}else if(e.velocity!==void 0||e.slice!==void 0||e.name!==void 0||e.how!==void 0)return"an off has no velocity, slice, name or how";return null}function ou(e,t){if(!Array.isArray(e))return"events must be a list";if(e.length>hi)return`more than ${hi} events`;for(let n=0;n<e.length;n++){const a=t(e[n]);if(a)return`event ${n}: ${a}`}return null}function n1(e){if(!Ua(e))return"not an object";if(e.v!==mt)return`version ${String(e.v)} is not ${mt}`;if(e.kind==="notes"){if(!qe(e.source))return"bad source";if(!Array.isArray(e.events))return"events must be a list";if(e.events.length>hi)return`more than ${hi} events`;for(let t=0;t<e.events.length;t++){const n=nu(e.events[t]);if(n)return`event ${t}: ${n}`;if(e.events[t].source!==e.source)return`event ${t}: from another source`}return null}if(e.kind==="audition"){if(!qe(e.source))return"bad source";if(!Array.isArray(e.events))return"events must be a list";if(e.events.length>Gd)return`more than ${Gd} notes`;if(!me(e.holdSec)||e.holdSec<=0||e.holdSec>Kd)return`holdSec must be above 0, at most ${Kd}`;for(let t=0;t<e.events.length;t++){const n=nu(e.events[t]);if(n)return`event ${t}: ${n}`;if(e.events[t].source!==e.source)return`event ${t}: from another source`}return null}if(e.kind==="played")return qe(e.source)?ou(e.events,t1):"bad source";if(e.kind==="controls")return qe(e.source)?ou(e.events,rf):"bad source";if(e.kind==="off")return qe(e.source)?["stop","removed","off","restart"].includes(e.reason)?e.atBeat!==void 0&&!me(e.atBeat)?"bad atBeat":null:"bad reason":"bad source";if(e.kind==="release"){if(!qe(e.source))return"bad source";if(!Array.isArray(e.ids))return"ids must be a list";if(e.ids.length>Xd)return`more than ${Xd} ids`;for(let t=0;t<e.ids.length;t++)if(!qe(e.ids[t]))return`id ${t}: bad id`;return null}if(e.kind==="routes"){if(!Array.isArray(e.routes)||e.routes.length>64)return"routes must be a list (at most 64)";for(const t of e.routes){if(!Ua(t)||!qe(t.source)||typeof t.name!="string"||t.name.length>tf)return"bad route";if(!Yk.includes(t.role))return"bad route role";if(t.octave!==void 0&&!(Number.isInteger(t.octave)&&t.octave>=-1&&t.octave<=9))return"bad route octave";if(t.transpose!==void 0&&!(Number.isInteger(t.transpose)&&Math.abs(t.transpose)<=Kk))return"bad route transpose";if(t.layer!==void 0&&typeof t.layer!="boolean")return"bad route layer"}return null}return"unknown kind"}const iu=e=>({id:e.id,source:e.source,note:e.note,velocity:e.velocity,startBeat:e.startBeat,lengthBeats:e.lengthBeats,role:e.role,offsetSec:e.offsetSec,spanBeats:e.spanBeats,gate:e.gate,hit:e.hit,root:e.root,...e.slice===void 0?{}:{slice:e.slice},...e.gain===void 0?{}:{gain:e.gain},...e.how===void 0?{}:{how:e.how}}),lf=e=>e.type==="slot"?{type:"slot",id:e.id,beat:e.beat,slot:e.slot}:e.type==="take"?{type:"take",id:e.id,beat:e.beat,take:e.take,lengthBeats:e.lengthBeats,...e.gain===void 0?{}:{gain:e.gain},...e.offsetBeats===void 0?{}:{offsetBeats:e.offsetBeats},...e.peaks===void 0?{}:{peaks:[...e.peaks]},...e.normalize===void 0?{}:{normalize:e.normalize},...e.normalizeDb===void 0?{}:{normalizeDb:e.normalizeDb},...e.fromBeat===void 0?{}:{fromBeat:ia(e.fromBeat)},...e.toBeat===void 0?{}:{toBeat:ia(e.toBeat)},...e.fadeBeats===void 0?{}:{fadeBeats:ia(e.fadeBeats)},...e.reverse===void 0?{}:{reverse:e.reverse}}:e.type==="lap"?{type:"lap",id:e.id,beat:e.beat,lengthBeats:e.lengthBeats}:e.type==="voice"?{type:"voice",id:e.id,beat:e.beat,state:e.state,...e.lengthBeats===void 0?{}:{lengthBeats:e.lengthBeats},...e.pass===void 0?{}:{pass:e.pass},...e.take===void 0?{}:{take:e.take},...e.peaks===void 0?{}:{peaks:[...e.peaks]}}:e.type==="param"?{type:"param",id:e.id,beat:e.beat,param:e.param,value:e.value,...e.label===void 0?{}:{label:e.label},...e.text===void 0?{}:{text:e.text},...e.from===void 0?{}:{from:e.from},...e.glide===void 0?{}:{glide:e.glide}}:{type:"chordPad",id:e.id,beat:e.beat,pad:e.pad},a1=e=>e.type==="sound"?{type:"sound",id:e.id,beat:e.beat,...e.stopped===!0?{stopped:!0}:{}}:e.type!=="note"?lf(e):{type:"note",id:e.id,beat:e.beat,on:e.on,note:e.note,...e.on?{velocity:e.velocity}:{},...e.on&&e.slice!==void 0?{slice:e.slice}:{},...e.on&&e.name!==void 0?{name:e.name}:{},...e.on&&e.how!==void 0?{how:e.how}:{},...e.pattern===!0?{pattern:!0}:{},...e.pattern===!0&&e.form!==void 0?{form:e.form}:{},...e.stopped===!0?{stopped:!0}:{}};function o1(e){if(n1(e))return null;const t=e;return t.kind==="notes"?{v:mt,kind:"notes",source:t.source,events:t.events.map(iu)}:t.kind==="audition"?{v:mt,kind:"audition",source:t.source,events:t.events.map(iu),holdSec:t.holdSec}:t.kind==="played"?{v:mt,kind:"played",source:t.source,events:t.events.map(a1)}:t.kind==="controls"?{v:mt,kind:"controls",source:t.source,events:t.events.map(lf)}:t.kind==="off"?{v:mt,kind:"off",source:t.source,reason:t.reason,...t.atBeat===void 0?{}:{atBeat:t.atBeat}}:t.kind==="release"?{v:mt,kind:"release",source:t.source,ids:[...t.ids]}:{v:mt,kind:"routes",routes:t.routes.map(n=>({source:n.source,name:n.name,role:n.role,...n.octave===void 0?{}:{octave:n.octave},...n.transpose===void 0?{}:{transpose:n.transpose},...n.layer===void 0?{}:{layer:n.layer}}))}}const cf={major:[0,2,4,5,7,9,11],minor:[0,2,3,5,7,8,10]},df=e=>(Math.round(e)%12+12)%12,i1=e=>cf[e.mode].map(t=>df(e.root+t)),uf=(e,t)=>cf[t.mode].includes(df(e-t.root)),fi=e=>`${Fl[e.root]} ${e.mode}`,pf=/^[0-9a-f]{16}$/;function Tt(e){let t=0;for(const i of e)t+=i.length;let n=2166136261^t,a=2654435769^Math.imul(t,668265261);for(const i of e){const r=new Uint32Array(i.buffer,i.byteOffset,i.length);for(let l=0;l<r.length;l++){const c=r[l];n=Math.imul(n^c,16777619),a=Math.imul(a^c,1540483477),a^=a>>>15}}const o=i=>{let r=i^i>>>16;return r=Math.imul(r,2246822507),r^=r>>>13,r=Math.imul(r,3266489909),r^=r>>>16,(r>>>0).toString(16).padStart(8,"0")};return o(n)+o(a^n)}const s1=/^[a-z0-9]{1,16}$/,su=e=>e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");function r1(e){const t="@studio~",n=e.indexOf(t);if(n<0)return null;const a=e.slice(0,n+t.length),o=e.slice(n+t.length),i=o.indexOf("~"),r=i>=0&&s1.test(o.slice(0,i))?o.slice(i+1):o;if(!r||r.includes("~"))return null;const l=new RegExp(`^${su(a)}(?:[a-z0-9]{1,16}~)?${su(r)}-take-([1-9][0-9]{0,8})\\.f32$`);return c=>{const d=l.exec(c);return d?Number(d[1]):null}}const l1=5e3;function c1(e,t){const n=e.channels*e.frames*4,a=t.filter(c=>c.size===n),o=c=>Number.isFinite(c.modified)&&c.modified>0,i=(c,d)=>Number(d.current)-Number(c.current)||(o(d)?d.modified:0)-(o(c)?c.modified:0);if(e.print)return[...a].sort(i);const r=Date.parse(e.created??"");if(!Number.isFinite(r))return[...a].sort(i);const l=a.filter(c=>!o(c)||c.modified>=r-l1);return l.sort((c,d)=>{const u=o(c)?Math.abs(c.modified-r):Number.POSITIVE_INFINITY,p=o(d)?Math.abs(d.modified-r):Number.POSITIVE_INFINITY;return u-p||Number(d.current)-Number(c.current)}),l.length?l:a.filter(c=>c.current)}const d1=.005,u1=.02,p1=.002;function h1(e){const t=e.sampleRate,n=b=>Math.round(b*e.beatSeconds*t),a=n(e.region.fromBeat),o=n(e.region.toBeat);let i=Math.round(e.startTime*e.contextRate),r=n(e.offsetBeats);const l=e.region.reverse?a+o-e.frames:0,c=e.region.reverse?a+o:e.frames,d=Math.max(a,l);d>r&&(i+=Math.round((d-r)*e.contextRate/t),r=d);const u=Math.ceil((e.now+u1)*e.contextRate);i<u&&(r+=Math.round((u-i)*t/e.contextRate),i=u);const f=Math.min(o,c,n(e.lengthBeats))-r;if(f<p1*t)return null;const m=d1*t,g=Math.min(Math.max(m,e.region.fadeBeats*e.beatSeconds*t),(o-a)/2);return{when:i/e.contextRate,offset:(e.region.reverse?r-l:r)/t,duration:f/t,fade:f1(a-r,o-r,g,f,Math.min(m,f/2)).map(b=>({at:b.at/t,gain:b.gain}))}}function f1(e,t,n,a,o){const i=[{slope:0,base:1},{slope:1/n,base:-e/n},{slope:-1/n,base:t/n},{slope:1/o,base:0},{slope:-1/o,base:a/o}],r=[0,a];for(const[c,d]of i.entries())for(const u of i.slice(c+1)){if(d.slope===u.slope)continue;const p=(u.base-d.base)/(d.slope-u.slope);p>0&&p<a&&r.push(p)}r.sort((c,d)=>c-d);const l=[];for(const c of r){const d=l[l.length-1];if(d&&c-d.at<.001)continue;const u=Math.min(...i.map(p=>p.slope*c+p.base));l.push({at:c,gain:Math.max(0,Math.min(1,u))})}return l}const hf=-45,fn=-70,ao=-20,ru=.05,ff=128,m1=1e6,g1=3,b1=.25,y1=.05,v1=.01,w1=10,k1=.1,Bo=e=>10**(e/20),x1={takes:"layer"};function $1(e,t){return e?.notesIn?.(t,x1)??(()=>{})}function mf(e){return typeof e=="number"&&Number.isFinite(e)?Math.round(Math.max(fn,Math.min(ao,e))):hf}const M1={thresholdDb:hf,nextVoice:1,voices:[]};function mi(e){const t=e&&typeof e=="object"?e:{},n=Array.isArray(t.voices)?t.voices.filter(o=>!!o&&[o.id,o.frames,o.sampleRate,o.channels].every(i=>typeof i=="number"&&Number.isInteger(i)&&i>0)):[];for(const o of n)o.normalizeDb!==void 0&&!(Number.isFinite(o.normalizeDb)&&Math.abs(o.normalizeDb)<=60)&&Reflect.deleteProperty(o,"normalizeDb");for(const o of n)o.created!==void 0&&typeof o.created!="string"&&Reflect.deleteProperty(o,"created"),o.print!==void 0&&!(typeof o.print=="string"&&pf.test(o.print))&&Reflect.deleteProperty(o,"print");const a=n.reduce((o,i)=>Math.max(o,i.id),0);return{thresholdDb:mf(t.thresholdDb),nextVoice:Math.max(a+1,typeof t.nextVoice=="number"?Math.floor(t.nextVoice):1),voices:n}}const Rl=e=>`v${e}`;function Ls(e){const t=/^v(\d{1,9})$/.exec(e);return t?Number(t[1]):null}const gf=e=>{const t=e>0?20*Math.log10(e):-120;return Math.round(Math.max(0,Math.min(1,(t+60)/60))*100)/100};function Bl(e,t=ff){const n=e[0]?.length??0;if(!n)return[];const a=Math.min(t,n),o=[];for(let i=0;i<a;i++){const r=Math.floor(i*n/a),l=Math.max(r+1,Math.floor((i+1)*n/a));let c=0;for(const d of e)for(let u=r;u<l;u++){const p=Math.abs(d[u]??0);p>c&&(c=p)}o.push(gf(c))}return o}function A1(e,t){const n=e[0]?.length??0;let a=0;for(let o=0;o<n;o++)for(const i of e)if(Math.abs(i[o]??0)>=t){a++;break}return a}class lu{constructor(t,n=ff){this.total=t,this.points=n,this.max=new Float32Array(n)}max;frames=0;add(t){const n=t[0]?.length??0;for(let a=0;a<n;a++){const o=this.frames+a;if(o>=this.total)break;const i=Math.min(this.points-1,Math.floor(o*this.points/this.total));for(const r of t){const l=Math.abs(r[a]??0);l>(this.max[i]??0)&&(this.max[i]=l)}}this.frames=Math.min(this.total,this.frames+n)}values(){const t=this.total>0?Math.floor(this.frames*this.points/this.total):0;return Array.from(this.max.subarray(0,t),gf)}get fraction(){return this.total>0?this.frames/this.total:0}}class Cs{constructor(t){this.deps=t}serial=0;takes=[];jam=null;buffers=new Map;backwards=new Map;cuts=new Map;view={kind:"idle"};job=null;askedAt=0;confirmed=new Map;stats={asked:0,kept:0,quiet:0,played:0,cancelled:0};setThreshold(t){this.deps.state().thresholdDb=mf(t),this.deps.save(),this.deps.changed()}get voice(){return this.view}get busy(){const t=this.view.kind;return t==="asking"||t==="armed"||t==="recording"}clear(){this.busy||this.view.kind==="saving"||(this.view={kind:"idle"},this.deps.changed())}set(t){this.view=t,this.deps.changed()}message(t){const n=o1(t);n&&(n.kind==="controls"?this.controls(n.events):n.kind==="off"&&this.off(n.atBeat))}controls(t){for(const n of t)n.type==="lap"?this.heardLap(n.beat,n.lengthBeats):n.type==="take"?this.playTake(n):n.type==="voice"&&this.fromLupa(n)}heardLap(t,n){const a=this.jam,o=!!a;!a||t>a.to+n+1e-6||t<a.from-n?this.jam={from:t,to:t+n,lapBeat:t,lengthBeats:n}:(a.to=Math.max(a.to,t+n),t>=a.lapBeat&&(a.lapBeat=t,a.lengthBeats=n)),o||this.deps.changed()}jamming(t){const n=this.jam;return!!n&&t>=n.from-1e-6&&t<n.to-1e-6}jammingNow(){const t=this.beatNow();return t!==null&&this.jamming(t)}loopAt(t){const n=this.jam;if(!n||!this.jamming(t))return null;const a=n.lengthBeats,o=((t-n.lapBeat)%a+a)%a;return{bar:Math.floor(o/4)+1,beat:Math.floor(o%4)+1,bars:Math.max(1,Math.round(a/4))}}beatNow(){try{const t=this.deps.beatNow?.()??null;return t===null||!Number.isFinite(t)?null:t}catch{return null}}ask(){if(this.busy||!this.jammingNow())return!1;const t=this.beatNow()??0;return this.stats.asked++,this.askedAt=this.deps.now(),this.set({kind:"asking"}),this.tell({state:"ask",beat:t})?!0:(this.view.kind==="asking"&&this.set({kind:"failed",text:"Lupa didn't hear. Try again."}),!1)}cancel(){this.busy&&(this.drop(),this.stats.cancelled++,this.tell({state:"cancel",beat:this.beatNow()??0}),this.set({kind:"idle"}))}undo(){const t=this.view;return t.kind!=="added"?!1:this.tell({state:"undo",beat:this.beatNow()??0,take:t.take})}drop(){this.job&&this.deps.cancel(this.job.id),this.job=null}tell(t){try{return this.deps.report({v:mt,kind:"played",events:[{type:"voice",id:`vp-${++this.serial}`,...t}]})}catch{return!1}}fromLupa(t){if(t.state==="armed"&&t.lengthBeats!==void 0)this.armed(t.beat,t.lengthBeats,t.pass??1);else if(t.state==="cancel"){if(!this.busy)return;this.drop(),this.set({kind:"idle"})}else if(t.state==="added"){t.take&&this.confirmed.set(t.take,t.pass??0);const n=this.view;n.kind==="added"&&(!t.take||t.take===n.take)&&this.set({...n,confirmed:!0,...t.pass?{pass:t.pass}:{}})}else if(t.state==="undone"){const n=this.view;n.kind==="added"&&t.take===n.take&&this.set({kind:"undone",pass:n.pass});const a=t.take?Ls(t.take):null;if(a!==null)try{this.deps.uncopyFromTakes?.(a)}catch{}}}async armed(t,n,a){if(this.job){if(Math.abs(this.job.beat-t)<1e-6)return;this.drop()}const o=this.view.kind!=="asking"&&!this.jammingNow(),i=m1+ ++this.serial,r={id:i,beat:t,lengthBeats:n,pass:a,started:o,frames:0,parts:[],peaks:new lu(1),loud:!1,queued:!1,sentAt:0};if(this.job=r,this.set({kind:"armed",beat:t,lengthBeats:n,pass:a,started:o}),!this.deps.micOpen()){const f=await this.deps.openMic?.().catch(()=>!1)??!1;if(this.job!==r)return;if(!f||!this.deps.micOpen()){this.job=null,this.tell({state:"cancel",beat:t}),this.set({kind:"failed",text:"Allow the mic to record a voice pass."});return}}const l=this.deps.sampleRate(),c=this.deps.roundTrip(),d=this.deps.timeAt(t);if(d-this.deps.now()<y1){this.job=null,this.tell({state:"cancel",beat:t}),this.set({kind:"failed",text:"The mic opened too late for that loop. Try again."});return}const u=Math.round((d+c)*l),p=Math.round((this.deps.timeAt(t+n)+c)*l);p<=u||(r.frames=p-u,r.peaks=new lu(r.frames),r.queued=!0,this.deps.record({id:i,startFrame:u,endFrame:p,channels:this.deps.inputChannels(),gate:Bo(this.deps.state().thresholdDb)}))}tick(){this.dropUnused();const t=this.view,n=this.deps.now();if(t.kind==="asking"&&n-this.askedAt>g1){this.set({kind:"failed",text:"Lupa didn't answer. Try again."});return}const a=this.job;if(a){if(t.kind==="armed"&&a.queued&&n>=this.deps.timeAt(a.beat)){this.set({kind:"recording",beat:a.beat,lengthBeats:a.lengthBeats,pass:a.pass,peaks:[],loud:a.loud});return}t.kind==="recording"&&n-a.sentAt>=b1&&a.parts.length&&(a.sentAt=n,this.tell({state:"recording",beat:a.beat,peaks:t.peaks}))}}level(t){const n=this.job;!n||this.view.kind!=="recording"||n.loud||t>=Bo(this.deps.state().thresholdDb)&&(n.loud=!0,this.set({...this.view,loud:!0}))}owns(t){return t!==void 0&&this.job?.id===t}capture(t){const n=this.job;if(!n||t.id!==n.id)return;if(t.type==="chunk"&&t.channels){n.parts.push(t.channels),n.peaks.add(t.channels);const o=this.view;o.kind==="recording"&&this.set({...o,peaks:n.peaks.values()});return}if(t.type!=="done")return;this.job=null;const a=(t.loudFrames??0)/this.deps.sampleRate();this.finish(n,cu(n.parts),a>=ru,n.lengthBeats)}async finish(t,n,a,o){const i=Bl(n);if(!a||!n[0]?.length){this.stats.quiet++,this.tell({state:"quiet",beat:t.beat}),this.set({kind:"quiet",lengthBeats:t.lengthBeats,peaks:t.peaks.values()});return}this.set({kind:"saving",lengthBeats:t.lengthBeats,pass:t.pass,peaks:t.peaks.values()});const r=await this.keep(t.beat,o,n,i);if(!r){this.set({kind:"failed",text:"Lupa didn't take the voice pass."});return}const l=t.peaks.values(),c=this.confirmed.get(r);this.confirmed.clear();const d=Ls(r),u=d===null?void 0:this.deps.state().voices.find(p=>p.id===d);if(u)try{this.deps.copyToTakes?.(u,n,c||t.pass)}catch{}this.set({kind:"added",pass:c||t.pass,take:r,lengthBeats:t.lengthBeats,keptBeats:o,peaks:l,confirmed:c!==void 0})}async keep(t,n,a,o){if(!a[0]?.length)return null;const i=await this.store(a),r={type:"take",id:`lap-${i.id}`,beat:t,take:Rl(i.id),lengthBeats:n,peaks:o,...i.normalizeDb!==void 0?{normalizeDb:i.normalizeDb}:{}},l=this.deps.report({v:mt,kind:"played",events:[r]});return l&&this.stats.kept++,l?r.take:null}async store(t){const n=t[0]?.length??0,a=this.deps.state(),o={id:a.nextVoice++,frames:n,sampleRate:this.deps.sampleRate(),channels:t.length,normalizeDb:Yt(t,this.deps.sampleRate()),created:new Date().toISOString(),print:Tt(t)};a.voices.push(o),this.deps.save();const i=this.deps.storeVoice(o.id,t).catch(()=>!1);return this.buffers.set(o.id,i.then(()=>this.deps.loadVoice(o))),await i,o}async playTake(t){const n=Ls(t.take),a=n===null?void 0:this.deps.state().voices.find(y=>y.id===n);if(!a||n===null)return;this.dropUnused();const o=t.offsetBeats??0,i={beat:t.beat,endBeat:t.beat+t.lengthBeats-o,playing:null,cancelled:!1};this.takes.push(i);let r=this.buffers.get(n);r||(r=this.deps.loadVoice(a),this.buffers.set(n,r));const l=await r,c=this.deps.clockRuns?.()??null,d=c===null||await c;if(!l||!d||i.cancelled){this.takes=this.takes.filter(y=>y!==i);return}const u=this.deps.beatSeconds();let p=this.deps.timeAt(t.beat);const f=Qk(t)??this.carriesOn(n,p,t);if(f){const y=f.reverse?this.backwardsOf(n,l):l,v=this.levelOf(t,a,l),w=h1({region:f,lengthBeats:t.lengthBeats,offsetBeats:o,beatSeconds:u,startTime:p,now:this.deps.now(),contextRate:this.deps.sampleRate(),sampleRate:l.sampleRate,frames:l.length});if(!w){this.takes=this.takes.filter(L=>L!==i);return}i.edited=n;const A=this.backwards.get(n);A&&f.reverse&&(A.until=Math.max(A.until,w.when+w.duration)),i.playing=this.deps.play(y,w.when,w.offset,w.duration,v,w.fade),this.stats.played++;return}let m=o*u;const g=this.deps.timeAt(i.endBeat),b=this.deps.now();p<b&&(m+=b-p,p=b);const h=Math.min(g-p,l.duration-m);if(h<=.02){this.takes=this.takes.filter(y=>y!==i);return}i.playing=this.deps.play(l,p,m,h,this.levelOf(t,a,l)),this.stats.played++}levelOf(t,n,a){let o=Math.max(0,Math.min(Lr,t.gain??1));if(t.normalize){if(n.normalizeDb===void 0){const i=Array.from({length:a.numberOfChannels},(r,l)=>a.getChannelData(l));n.normalizeDb=Yt(i,a.sampleRate),this.deps.save()}o*=10**(n.normalizeDb/20)}return o}carriesOn(t,n,a){const o=this.cuts.get(t);return o===void 0||!a.offsetBeats||Math.abs(n-o)>k1?null:{fromBeat:0,toBeat:a.lengthBeats,fadeBeats:0,reverse:!1}}backwardsOf(t,n){const a=this.deps.now(),o=this.backwards.get(t)??{audio:this.deps.reversed(n),until:a};return o.until=Math.max(o.until,a),this.backwards.set(t,o),o.audio}dropUnused(){const t=this.deps.now();for(const[n,a]of this.backwards)a.until+w1<t&&this.backwards.delete(n);this.takes.some(n=>n.edited!==void 0)&&(this.takes=this.takes.filter(n=>n.edited===void 0||this.deps.timeAt(n.endBeat)+1>t))}off(t){if(t===void 0){const o=!!this.jam;this.jam=null;const i=this.deps.now();for(const r of this.backwards.values())r.until=Math.min(r.until,i);this.stopped(),o&&this.deps.changed()}const n=t===void 0?void 0:this.deps.timeAt(t),a=[];for(const o of this.takes){if(t!==void 0&&o.endBeat<=t){a.push(o);continue}o.cancelled=!0,o.edited!==void 0&&this.cuts.set(o.edited,n??this.deps.now()),o.playing?.stop(t!==void 0&&o.beat<t?n:void 0)}this.takes=a}stopped(){const t=this.view;if(t.kind==="asking"){this.set({kind:"idle"});return}const n=this.job;if(!n)return;const a=this.deps.now();if(t.kind==="armed"||a<this.deps.timeAt(n.beat)){this.drop(),this.set({kind:"idle"});return}this.drop();const o=cu(n.parts),i=o[0]?.length??0,r=this.deps.sampleRate(),l=Bo(this.deps.state().thresholdDb),c=A1(o,l)/r>=ru,d=this.deps.beatSeconds(),u=Math.max(.001,Math.min(n.lengthBeats,i/r/d));this.finish(n,o,c,u)}static fadeSeconds=v1}function cu(e){const t=e[0]?.length??0,n=e.reduce((a,o)=>a+(o[0]?.length??0),0);return Array.from({length:t},(a,o)=>{const i=new Float32Array(n);let r=0;for(const l of e){const c=l[o];c&&(i.set(c,r),r+=c.length)}return i})}const Va=24,Fr=100,zr=Va+Fr/100,bf=3,Dr=e=>Math.round(e*100)/100+0,S1=e=>Dr(Math.max(-zr,Math.min(zr,Number.isFinite(e)?e:0)));function Pl(e){if(!e||typeof e!="object")return;const{st:t,bpm:n,natural:a}=e;if(!(typeof t!="number"||!Number.isFinite(t)||Math.abs(t)>zr)&&!(typeof n!="number"||!Number.isFinite(n)||n<20||n>300))return Dr(t)?{st:Dr(t),bpm:n,...a===!0?{natural:a}:{}}:void 0}const Rr=(e,t)=>e?.st===t?.st&&e?.bpm===t?.bpm&&e?.natural===t?.natural;function yf(e){const t=Math.max(-Va,Math.min(Va,Math.round(e)));return{semitones:t+0,cents:Math.round((e-t)*100)+0}}function Pi(e,t,n){return n?e.tune?.st??0:e.tune?e.tune.st+12*Math.log2(e.tune.bpm/e.bpm):12*Math.log2(t/e.bpm)}function E1(e,t,n){return Pl({st:e+12*Math.log2(t/n),bpm:n})}function T1(e,t,n,a=!1){const o=S1(t);if(!o)return;const i=e?e.natural===!0:a;return{st:o,bpm:e?.bpm??n,...i?{natural:!0}:{}}}const du=[40,84];function L1(e,t){return e!=="mic"?!1:t?t.main!==null&&t.main>=du[0]&&t.main<=du[1]:!0}const vf=(e,t)=>`${e>0?"+":e<0?"−":""}${Math.abs(e)} ${t}`,Br=e=>vf(e,"st"),wf=e=>vf(e,"c");function uu(e){if(!e)return"as recorded";const{semitones:t,cents:n}=yf(e.st);return[t?Br(t):"",n?wf(n):""].filter(Boolean).join(" ")}const kf=e=>(Math.round(e)%12+12)%12,Ns=e=>Fl[kf(e)]??"",xf=e=>Math.round((e-Math.round(e))*100)+0;function C1(e,t,n,a,o=1){if(e.main===null)return{note:"No clear note",detail:"tune it by ear",more:"Chords, drums and noise have no one note. The sliders still work."};const i=e.main+t,r=xf(i),l=[Math.abs(r)<=bf?"in tune":`${Math.abs(r)} cents ${r>0?"sharp":"flat"}`];a&&l.push(`${(440*2**((i-69)/12)).toFixed(1)} Hz`),n&&!uf(Math.round(i),n)&&l.push(`not in ${fi(n)}`);const c=[...new Set(ql(e).map(d=>Ns(i+d)))];return{note:a?`${Ns(i)}${Math.floor(Math.round(i)/12)-1}`:Ns(i),detail:l.join(" · "),more:a?`Exact, from the loop's length${o>1?`: it holds ${o} cycles`:""}.`:c.length>1?`Notes heard: ${c.join(" ")}. Match song moves them all together.`:""}}const ql=e=>e.main===null?[]:e.notes.map(t=>Math.round(t.pitch-(e.main??0)));function N1(e,t,n){if(e.main===null)return null;const a=e.main+t,o=ql(e),i=e.notes.reduce((l,c)=>l+c.seconds,0)||1;let r=null;for(let l=-12;l<=12;l++){const c=Math.round(a)+l;let d=0;for(const[p,f]of o.entries())uf(c+f,n)&&(d+=(e.notes[p]?.seconds??0)/i);const u=c-a;(!r||d>r.inside+1e-9||d>r.inside-1e-9&&Math.abs(u)<Math.abs(r.move)-1e-9)&&(r={move:u,inside:d,all:d>1-1e-9})}return r&&{move:r.move,all:r.all}}function F1(e,t,n){if(e.main===null)return null;const a=e.main+t,o=((n-a)%12+12)%12;return o>6?o-12:o}function z1(e,t,n){const a=Math.round(Math.abs(e.move)*100),o=new Set(ql(t).map(kf)).size>1,i=Math.floor(a/100),r=a%100,l=[i?`${i} semitone${i===1?"":"s"}`:"",r?`${r} cent${r===1?"":"s"}`:""].filter(Boolean),c=a?`Moved ${e.move>0?"up":"down"} ${l.join(" and ")}.`:"Nothing to move.",d=e.all?`${o?"Every note is":"It's"} in ${fi(n)}${a?" now":""}.`:`Most of its notes are in ${fi(n)}: no move puts them all in.`;return`${c} ${d}`}const D1=e=>i1(e).map(t=>({note:t,name:Fl[t]??""})),R1=.03,B1=.35;function P1(e,t,n,a){const o=G(e),i=Pn(t,o,e.crossfade??0),r=Math.max(1,o.end-o.start),l=r/n,c=Math.min(Math.round(R1*a),Math.floor(n/4)),d=Math.ceil(B1*e.sampleRate),u=d+Math.ceil(c*l),p=u-Math.round(c*l),f=u+r+d,m=i.map(b=>{const h=new Float32Array(f);for(let y=0;y<f;y++)h[y]=b[((y-u)%r+r)%r]??0;return h}),g=12*Math.log2(a/e.sampleRate);return{...e.tune?.natural?{keepFormants:!0,formantSemitones:-g}:{},channels:m,sampleRate:a,from:p,to:u+r,frames:c+n,semitones:Pi(e,e.bpm,!1)-g,join:c}}function q1(e,t){const n=(e[0]?.length??0)-t,a=Wh(e,n,0,t);return e.map(o=>{const i=o.slice(t);for(let r=0;r<t;r++){const l=jh((r+1)/t,a);i[n-t+r]=(o[n+r]??0)*l.out+(o[r]??0)*l.in}return i})}const ot=10,$f=e=>({start:e.start,end:e.end,...e.tune?{tune:{...e.tune}}:{}}),on=e=>e===ot-1?"0":String(e+1);function pu(e){const t=/^(?:Digit|Numpad)([0-9])$/.exec(e);if(!t)return null;const n=Number(t[1]);return n===0?ot-1:n-1}function je(e){return Array.from({length:ot},(t,n)=>{const a=e.snippets?.[n];return a?$f(a):null})}const gi=e=>e.filter(Boolean).length;function O1(e){for(let t=0;t<ot;t++)if(!e[t])return t;return null}const Ga=(e,t)=>!!e&&!!t&&e.start===t.start&&e.end===t.end;function Ol(e,t,n){const a=je({snippets:e});return t>=0&&t<ot&&(a[t]=$f(n)),a}function I1(e,t){const n=je({snippets:e});return t>=0&&t<ot&&(n[t]=null),n}function _1(e,t){const n=O1(e);return n===null?null:{snippets:Ol(e,n,t),slot:n}}const H1="All 10 snippets are saved. ⇧-click a number to save Start–End over it, or ⌥-click one to clear it.";function j1(e){return gi(e)?je({snippets:e}):void 0}function W1(e,t){if(!Array.isArray(t))return;const n=Fn(e,"off"),a=Array.from({length:ot},(o,i)=>{const r=t[i];if(!r||typeof r!="object")return null;const l=r.start,c=r.end;if(typeof l!="number"||typeof c!="number"||!Number.isFinite(l)||!Number.isFinite(c))return null;const d=Math.round(l),u=Math.round(c);if(d<0||u>e.frames||u-d<n)return null;const p=Pl(r.tune);return{start:d,end:u,...p?{tune:p}:{}}});return gi(a)?a:void 0}const fa=500,U1=2;function ln(e){return Math.round(e*10)/10}function Il(e){return Number.isFinite(e)?ln(Math.max(-fa,Math.min(fa,e))):0}function Mf(e,t,n){return Il(e+t*(n?10:1))}function _l(e){const t=ln(e);if(t===0)return"0 ms";const n=Math.abs(t),a=Number.isInteger(n)?String(n):n.toFixed(1);return`${t<0?"−":"+"}${a} ms`}function V1(e,t){return Math.round(e/1e3*t)}function G1(e,t,n){const a=V1(t,n);return a===0?e:e.map(o=>{const i=new Float32Array(o.length);return a<0?i.set(o.subarray(Math.min(o.length,-a)),0):a<o.length&&i.set(o.subarray(0,o.length-a),a),i})}function K1(e,t){if(e.source!=="mic"||t.roundTripMs===null||e.timingNoteOff)return null;const n=ln(t.roundTripMs+t.nudgeMs),a=e.tripMs===void 0||e.tripEstimate===!0,o=ln(e.tripMs??t.estimateMs),i=e.shiftMs??0,r=ln(n-(o-i));return Math.abs(r)<=U1?null:{usedMs:o,estimate:a,nowMs:n,lateMs:r,matchMs:Il(i-r)}}const Y1={mic:"Mic",master:"Master",file:"File",computer:"Computer",lupa:"From LUPA"};function Af(e){return qi(e)==="computer"?"unknown":null}const bi=24,ga=40;function qi(e){return e.source??(e.name===`Master ${e.id}`?"master":"mic")}function Ve(e){return e.snap??ok}function X1(e,t){e.source??=qi(e);const n=t.replace(/\s+/g," ").trim().slice(0,ga);return!n||n===`Take ${e.id}`?e.name=void 0:e.name=n,e.name}const sa={bars:2,monitor:!1,roundTripMs:null,nudgeMs:0,takes:[],selected:null,nextId:1,master:1,source:"mic",input:null,countIn:Nh,cue:Fh,click:!0,lupa:M1,together:!1,starts:"bar",on:[]};function ye(e){return e.name??`Take ${e.id}`}const Sf=new Set([1,2,4,8]);function Q1(e,t){return typeof e!="number"||!Number.isFinite(e)?null:Sf.has(e)||(t==="file"||t==="lupa")&&Number.isInteger(e)&&e>=1&&e<=ci?e:null}function oo(e){const t=e&&typeof e=="object"?e:{},n=(l,c,d)=>typeof l=="number"&&Number.isFinite(l)&&l>=c&&l<=d?l:null,a=Array.isArray(t.takes)?t.takes.flatMap(l=>{const c=l&&typeof l=="object"?l:{},d=n(c.id,1,1e9),u=Q1(c.bars,c.source),p=n(c.bpm,20,300),f=n(c.sampleRate,8e3,192e3),m=n(c.channels,1,2),g=n(c.frames,0,1e9);if(d===null||u===null||p===null||f===null||m===null||g===null)return[];if(c.saved!==!0)return[];const b=typeof c.name=="string"&&c.name.trim()?c.name.trim().slice(0,ga):void 0,h={id:d,bars:u,bpm:p,sampleRate:f,channels:m,frames:g,created:String(c.created??""),saved:!0,...b?{name:b}:{}};(c.source==="mic"||c.source==="master"||c.source==="file"||c.source==="computer"||c.source==="lupa")&&(h.source=c.source);const y=rk(h,c.region);y&&(h.region=y),typeof c.snap=="string"&&Mn.includes(c.snap)&&(h.snap=c.snap);const v=W1(h,c.snippets);v&&(h.snippets=v);const w=Ie(c.crossfade);w&&(h.crossfade=w),c.once===!0&&(h.once=!0);const A=Tk(c.normalize);A&&(h.normalize=A);const L=Pl(c.tune);L&&(h.tune=L),typeof c.natural=="boolean"&&(h.natural=c.natural);const x=n(c.levelDb,-bi,bi);x&&(h.levelDb=x);const k=n(c.trimDb,Ln,Ri);k&&(h.trimDb=k);const M=n(c.shiftMs,-fa,fa);M&&(h.shiftMs=M);const S=n(c.fromVoice,1,1e9);S!==null&&(h.fromVoice=Math.floor(S));const N=n(c.tripMs,0,2e3);return N!==null&&(h.tripMs=N),c.tripEstimate===!0&&(h.tripEstimate=!0),c.timingNoteOff===!0&&(h.timingNoteOff=!0),typeof c.print=="string"&&pf.test(c.print)&&(h.print=c.print),[h]}):[],o=n(t.bars,1,8),i=n(t.selected,1,1e9),r=Math.max(n(t.nextId,1,1e9)??1,...a.map(l=>l.id+1));return{bars:o!==null&&Sf.has(o)?o:sa.bars,monitor:typeof t.monitor=="boolean"?t.monitor:sa.monitor,roundTripMs:n(t.roundTripMs,0,1e3),nudgeMs:n(t.nudgeMs,-10,10)??0,takes:a,selected:i!==null&&a.some(l=>l.id===i)?i:t.selected===null&&a.at(-1)?.source==="lupa"?null:a.at(-1)?.id??null,nextId:r,master:n(t.master,0,1)??sa.master,source:t.source==="master"||t.source==="computer"?t.source:"mic",input:Z1(t.input),countIn:Tw(t.countIn),cue:Lw(t.cue),click:t.click!==!1,lupa:mi(t.lupa),together:t.together===!0,starts:kw(t.starts)?t.starts:"bar",on:t.together===!0&&Array.isArray(t.on)?[...new Set(t.on)].filter(l=>a.some(c=>c.id===l)):[],...t.fx&&typeof t.fx=="object"?{fx:t.fx}:{}}}function Z1(e){if(!e||typeof e!="object"||Array.isArray(e))return null;const t=e,n=typeof t.id=="string"?t.id.slice(0,200):"",a=typeof t.label=="string"?t.label.replace(/\s+/g," ").trim().slice(0,80):"";return n&&n!=="default"?{id:n,label:a||"Input"}:null}function J1(e,t=Oi()){try{const n=t?.getItem(e);return n?oo(JSON.parse(n)):{...sa,takes:[],on:[],lupa:mi(null)}}catch{return{...sa,takes:[],on:[],lupa:mi(null)}}}const Ef="lucy.calibration.v1",Pr=e=>e.roundTripMs!==null||e.nudgeMs!==0;function ex(e,t=Oi()){try{const n=t?.getItem(Ef),a=n?oo(JSON.parse(n)):null;a&&Pr(a)?(e.roundTripMs=a.roundTripMs,e.nudgeMs=a.nudgeMs):Pr(e)&&Tf(e,t)}catch{}return e}function Tf(e,t=Oi()){if(Pr(e))try{t?.setItem(Ef,JSON.stringify({roundTripMs:e.roundTripMs,nudgeMs:e.nudgeMs}))}catch{}}function tx(e,t){const n=`${t}-take-`;let a=0;for(const o of e){if(!o.startsWith(n))continue;const i=/^([1-9][0-9]{0,8})\.f32$/.exec(o.slice(n.length));i&&(a=Math.max(a,Number(i[1])))}return a}function nx(e,t,n=Oi()){try{n?.setItem(e,JSON.stringify(t))}catch{}}function Oi(){try{return globalThis.localStorage??null}catch{return null}}function ax(e,t){return(e??"").replace(/\s+/g," ").trim().slice(0,60)||ye(t)}function Lf(e,t){return{name:ye(e),sampleRate:t.sampleRate,channels:t.channels,...t.bars!==void 0?{bars:t.bars}:{},bpm:t.bpm,...Af(e)?{rights:"unknown"}:{}}}class ox{constructor(t,n){this.state=t,this.removeFile=n}pending=new Map;delete(t){const n=this.state.takes.findIndex(o=>o.id===t),a=this.state.takes[n];return a?(this.pending.set(t,{meta:a,index:n,selected:this.state.selected===t}),this.state.takes.splice(n,1),this.state.selected===t&&(this.state.selected=null),!0):!1}undo(t){const n=this.pending.get(t);return n?(this.pending.delete(t),this.state.takes.some(a=>a.id===t)||this.state.takes.splice(Math.min(n.index,this.state.takes.length),0,n.meta),n.selected&&(this.state.selected=t),n.meta):null}async settle(t){this.pending.delete(t)&&await this.removeFile(t)}get held(){return[...this.pending.keys()]}}function Un(e,t){return`${e}-take-${t}.f32`}function Cf(e){return e.channels*e.frames*4}class Nf{constructor(t,n={}){this.prefix=t,this.options=n}memory=new Map;elsewhere=new Set;dir=null;epoch=0;ready=Promise.resolve();adopt(t,n){return t===this.prefix||!n.length?this.ready:(this.ready=(async()=>{const a=await this.folder();if(a)for(const o of n){try{await a.getFileHandle(Un(this.prefix,o));continue}catch{}try{const i=await(await a.getFileHandle(Un(t,o))).getFile();await Fs(a,Un(this.prefix,o),[await i.arrayBuffer()])}catch{}}})(),this.ready)}async highestOnDisk(){await this.ready;const t=await this.folder();if(!t)return 0;try{return tx(await hu(t),this.prefix)}catch{return 0}}folder(){return this.dir??=(async()=>{try{const t=await navigator.storage?.getDirectory?.();return t?await t.getDirectoryHandle("lucy",{create:!0}):null}catch{return null}})(),this.dir}forget(){this.epoch++,this.memory.clear(),this.elsewhere.clear()}async save(t,n){return await this.store(t,n)==="saved"}async store(t,n){this.memory.set(t,{channels:n}),this.elsewhere.delete(t),await this.ready;const a=await this.folder();if(!a)return"unavailable";try{return await Fs(a,Un(this.prefix,t),n)?"saved":"unavailable"}catch(o){return o?.name==="QuotaExceededError"?"full":"unavailable"}}async load(t){const n=r=>r.length===t.channels&&r.every(l=>l.length===t.frames),a=this.memory.get(t.id);if(a&&n(a.channels)){if(!t.print)return this.stamp(t,a);if(a.print??=Tt(a.channels),a.print===t.print)return a.channels}const o=this.epoch;await this.ready;const i=await this.folder();if(!i)return null;try{const r=await this.find(i,t);if(!r)return null;const l={channels:r.channels,print:r.print};return o===this.epoch&&this.memory.set(t.id,l),this.stamp(t,l)}catch{return null}}stamp(t,n){return t.print||(n.print??=Tt(n.channels),t.print=n.print,this.options.stamped?.(t)),n.channels}async find(t,n){const a=Un(this.prefix,n.id),o=Cf(n),i=await fu(t,a),r=async u=>{const p=await(await t.getFileHandle(u)).getFile();if(p.size!==o)return null;const f=new Float32Array(await p.arrayBuffer());return{channels:Array.from({length:n.channels},(g,b)=>f.slice(b*n.frames,(b+1)*n.frames)),print:Tt([f])}},l=r1(this.prefix);if(i&&i.size===o&&(n.print||!l)){const u=await r(a);if(u&&(!n.print||u.print===n.print))return this.elsewhere.delete(n.id),u}if(!l)return null;const c=i?[{...i,name:a,current:!0}]:[];for(const u of await hu(t).catch(()=>[])){if(u===a||l(u)!==n.id)continue;const p=await fu(t,u);p&&c.push({...p,name:u,current:!1})}const d=c1({channels:n.channels,frames:n.frames,created:n.created??"",print:n.print},c).filter(u=>!(n.print&&u.current));for(const u of d){const p=await r(u.name);if(!(!p||n.print&&p.print!==n.print)){if(u.current)return this.elsewhere.delete(n.id),p;if(i)this.elsewhere.add(n.id);else try{await Fs(t,a,p.channels)}catch{}return p}}return null}async remove(t){if(this.memory.delete(t),await this.ready,this.elsewhere.delete(t))return;const n=await this.folder();try{await n?.removeEntry(Un(this.prefix,t))}catch{}}}async function hu(e){const t=[];for await(const n of e.keys())t.push(n);return t}async function fu(e,t){try{const n=await(await e.getFileHandle(t)).getFile();return{size:n.size,modified:Number(n.lastModified)||0}}catch{return null}}async function Fs(e,t,n){const o=await(await e.getFileHandle(t,{create:!0})).createWritable?.();if(!o)return!1;for(const i of n)await o.write(i);return await o.close(),!0}function ix(e,t,n=!1){const a=e[0]?.length??0,o=e.length,i=a*o*4,r=n&&a>0?68:0,l=new DataView(new ArrayBuffer(44+i+r)),c=(u,p)=>{for(let f=0;f<p.length;f++)l.setUint8(u+f,p.charCodeAt(f))};c(0,"RIFF"),l.setUint32(4,36+i+r,!0),c(8,"WAVE"),c(12,"fmt "),l.setUint32(16,16,!0),l.setUint16(20,3,!0),l.setUint16(22,o,!0),l.setUint32(24,t,!0),l.setUint32(28,t*o*4,!0),l.setUint16(32,o*4,!0),l.setUint16(34,32,!0),c(36,"data"),l.setUint32(40,i,!0);let d=44;for(let u=0;u<a;u++)for(let p=0;p<o;p++)l.setFloat32(d,e[p]?.[u]??0,!0),d+=4;if(r){c(d,"smpl"),l.setUint32(d+4,r-8,!0);const u=d+8;l.setUint32(u+8,Math.round(1e9/t),!0),l.setUint32(u+12,60,!0),l.setUint32(u+28,1,!0),l.setUint32(u+36+12,a-1,!0),l.setUint32(u+36+8,0,!0)}return new Uint8Array(l.buffer)}const Hl="netcomposer.lucy",yi=1;function sx(e){const{roundTripMs:t,nudgeMs:n,...a}=oo(JSON.parse(JSON.stringify(e)));return{format:Hl,v:yi,...a,fx:Di(a.fx)}}function rx(e,t){const n=lx(t);return{...n,roundTripMs:e.roundTripMs,nudgeMs:e.nudgeMs,nextId:Math.max(n.nextId,e.nextId)}}function lx(e){if(!e||typeof e!="object"||Array.isArray(e))throw new Error("Not a LUCY preset: expected an object.");const t=e;if(t.format!==void 0&&t.format!==Hl)throw new Error(`Not a LUCY preset: format ${String(t.format)}.`);if(t.v!==void 0){if(typeof t.v!="number"||!Number.isInteger(t.v)||t.v<0)throw new Error("Not a LUCY preset: bad version.");if(t.v>yi)throw new Error(`LUCY preset v${t.v} is newer than this LUCY (v${yi}).`)}if(!Array.isArray(t.takes)||typeof t.bars!="number")throw new Error("Not a LUCY preset: no takes or length.");const n=oo(t);return{...n,fx:Di(n.fx)}}function cx(e){return e.replace(/[\\/]/g,"~")}function dx(e,t=no()){const n=_d("lucy.state",t),a=_d("lucy",t),o=typeof e?.storageKey=="function"?e.storageKey.bind(e):null;return o?{state:o("lucy.state"),files:cx(o("lucy")),legacyState:n,legacyFiles:a}:{state:n,files:a,legacyState:n,legacyFiles:a}}function ux(e,t,n=!0){if(!n||!t||e.state===e.legacyState)return null;try{if(t.getItem(e.state)!==null)return null;const a=t.getItem(e.legacyState);let o={...sa,takes:[],lupa:mi(null)};if(a)try{o=oo(JSON.parse(a))}catch{}return t.setItem(e.state,JSON.stringify(o)),a?o.takes.map(i=>i.id):null}catch{return null}}const px=50,mu=(e,t)=>e.start===t.start&&e.end===t.end,zs=e=>({start:e.start,end:e.end});class hx{constructor(t=px){this.depth=t}takes=new Map;of(t){let n=this.takes.get(t);return n||(n={undo:[],redo:[]},this.takes.set(t,n)),n}record(t,n,a,o="move",i,r){const l=!!r&&!Rr(r.before,r.after);if(mu(n,a)&&!l)return;const c=this.of(t);c.redo.length=0;const d=c.undo.at(-1);if(o==="held"&&d?.key&&!d.recall&&!!d.tune==!!r){d.after=zs(a),d.tune&&r&&(d.tune={before:d.tune.before,after:r.after}),mu(d.before,d.after)&&(!d.tune||Rr(d.tune.before,d.tune.after))&&c.undo.pop();return}const u={before:zs(n),after:zs(a)};o!=="move"&&(u.key=!0),i&&(u.recall={...i}),l&&r&&(u.tune={...r}),c.undo.push(u),c.undo.length>this.depth&&c.undo.splice(0,c.undo.length-this.depth)}close(t){const n=this.takes.get(t)?.undo.at(-1);n&&(n.key=!1)}peek(t){return this.takes.get(t)?.undo.at(-1)??null}undo(t){const n=this.takes.get(t),a=n?.undo.pop();return!n||!a?null:(a.key=!1,n.redo.push(a),a)}redo(t){const n=this.takes.get(t),a=n?.redo.pop();return!n||!a?null:(n.undo.push(a),a)}count(t){const n=this.takes.get(t);return{undo:n?.undo.length??0,redo:n?.redo.length??0}}clear(t){this.takes.delete(t)}clearAll(){this.takes.clear()}}function Ii(e){const t=e.before.start!==e.after.start,n=e.before.end!==e.after.end;return!t&&!n?"none":t&&n?"both":t?"start":"end"}function fx(e,t,n){return!!t.recall&&!!n&&n.id===e&&n.slot===t.recall.slot}function Ff(e,t,n,a=!1){const o=n==="undo"?t.before:t.after,i=n==="undo"?t.after:t.before,r=Ii(t),l=t.tune,[c,d]=n==="undo"?[l?.before,l?.after]:[l?.after,l?.before],[u,p]=[c,d].map(v=>v?.natural?"on":"off");if(c&&d&&c.st===d.st&&u!==p&&r==="none"&&!a)return`Keep voice natural ${n==="undo"?"back":"again"} ${u} · was ${p}`;const f=l?`Tune ${n==="undo"?"back to":"again at"} ${uu(c)}`:"";if(r==="none"){const v=`${f} · was ${uu(d)}`;return a&&t.recall?`Snippet ${on(t.recall.slot)} cancelled · ${v}`:v}const m=r!=="end"&&Ke(e,o.start)===Ke(e,i.start)||r!=="start"&&Ke(e,o.end)===Ke(e,i.end),g=v=>m?`${(v/e.sampleRate*1e3).toFixed(2)} ms`:Ke(e,v),b=n==="undo"?"back to":"again at",h=r==="both"?`Start and End ${b} ${g(o.start)}–${g(o.end)} · was ${g(i.start)}–${g(i.end)}`:r==="start"?`Start ${b} ${g(o.start)} · was ${g(i.start)}`:`End ${b} ${g(o.end)} · was ${g(i.end)}`,y=f?`${h} · ${f}`:h;return a&&t.recall?`Snippet ${on(t.recall.slot)} cancelled · ${y}`:y}function mx(e){return e?`${e} step${e===1?"":"s"} to undo`:""}const qr=(e,t)=>Y(t,e),Le=(e,t={},...n)=>{const a=document.createElement(e);for(const[o,i]of Object.entries(t))a.setAttribute(o,i);return a.append(...n),a};class gx{constructor(t){this.host=t;const n=(i,r,l)=>{const c=Le("button",{type:"button",class:"lucy-ted-tick","aria-label":r,"data-lucy-osc":i<0?"down":"up"},l);return qr(c,i<0?"editor:osc-down":"editor:osc-up"),c.addEventListener("click",()=>t.octave(i)),c};this.down=n(-1,"Octave down","◀"),this.up=n(1,"Octave up","▶"),this.board=Le("div",{class:"lucy-osc-board",role:"group","aria-label":"Keyboard: plays the loop","data-lucy-osc":"board"});const a=Array.from({length:Es},(i,r)=>r).filter(i=>!jd(i)).length;let o=0;for(let i=0;i<Es;i++){const r=jd(i),l=Le("span",{class:"lucy-osc-key","data-semitone":String(i),...r?{"data-black":""}:{}},Le("span",{"aria-hidden":"true"},Gh[i]??""));l.style.setProperty("--at",String((r?o:o+.5)/a)),r||o++,this.keys.push(l),this.board.append(l)}this.board.style.setProperty("--whites",String(a)),this.wire(),qr(this.sendButton,"editor:osc-send"),this.sendButton.addEventListener("click",()=>t.send(this.pick.value||null)),this.sendRow=Le("div",{class:"lucy-osc-send"},this.sendButton,this.pick,this.said),this.el=Le("div",{class:"lucy-osc","data-lucy-osc":"keys"},Le("div",{class:"lucy-osc-top"},this.down,this.range,this.up),this.board,this.sendRow)}el;keys=[];board;range=Le("span",{class:"lucy-osc-range","data-lucy-osc":"range"});down;up;sendButton=Le("button",{type:"button",class:"lucy-ted-btn","data-lucy-osc":"send"});pick=Le("select",{class:"nc-select lucy-osc-pick","aria-label":"Which ASTRID","data-lucy-osc":"to"});said=Le("span",{class:"lucy-osc-said",role:"status","data-lucy-osc":"said"});sendRow;base=0;wire(){const t=a=>{const o=document.elementsFromPoint(a.clientX,a.clientY).map(r=>r.closest(".lucy-osc-key")).find(r=>r&&this.board.contains(r));if(!o)return null;const i=o.getBoundingClientRect();return{midi:this.base+Number(o.dataset.semitone),velocity:Pk((a.clientY-i.top)/(i.height||1))}},n=a=>`p${a.pointerId}`;this.board.addEventListener("pointerdown",a=>{if(a.button)return;a.preventDefault();const o=t(a);if(o){try{this.board.setPointerCapture(a.pointerId)}catch{}this.host.press(n(a),o.midi,o.velocity)}}),this.board.addEventListener("pointermove",a=>{if(!this.board.hasPointerCapture(a.pointerId))return;const o=t(a);o?this.host.press(n(a),o.midi,o.velocity):this.host.release(n(a))});for(const a of["pointerup","pointercancel","lostpointercapture"])this.board.addEventListener(a,o=>this.host.release(n(o)))}update(t){this.base=Jh(t.octave);const n=`${Wd(this.base)} to ${Wd(this.base+Es-1)}`;if(this.range.textContent!==n&&(this.range.textContent=n),this.down.disabled=t.octave<=Xh,this.up.disabled=t.octave>=Qh,this.keys.forEach((c,d)=>c.toggleAttribute("data-held",t.held.includes(this.base+d))),this.sendRow.hidden=!t.send,!t.send)return;const{to:a,busy:o,said:i}=t.send;this.sendButton.disabled=o;const r=a.length?"Send to ASTRID as a wave":"Add ASTRID and send as a wave";this.sendButton.textContent!==r&&(this.sendButton.textContent=r);const l=a.map(c=>`${c.id}
${c.name}`).join(`
`);if(this.pick.dataset.ids!==l){const c=this.pick.value;this.pick.dataset.ids=l,this.pick.replaceChildren(...a.map(d=>Le("option",{value:d.id},d.name))),a.some(d=>d.id===c)&&(this.pick.value=c)}this.pick.hidden=a.length<2,this.said.textContent!==i&&(this.said.textContent=i)}}const Or=8;function bx(e,t){return[t===null?"No clear note here, so it may come out as a buzzing tone.":"",e>Or+.005?`Uses the first ${Or} seconds.`:""].filter(Boolean).join(" ")}class yx{el;button=Le("button",{type:"button",class:"lucy-ted-btn","data-lucy-table":"send"});pick=Le("select",{class:"nc-select lucy-osc-pick","aria-label":"Which ASTRID","data-lucy-table":"to"});note=Le("span",{class:"lucy-osc-said","data-lucy-table":"note"});said=Le("span",{class:"lucy-osc-said",role:"status","data-lucy-table":"said"});constructor(t){qr(this.button,"editor:table-send"),this.button.addEventListener("click",()=>t(this.pick.value||null)),this.el=Le("div",{class:"lucy-osc-send","data-lucy-table":"row"},this.button,this.pick,this.note,this.said)}update({to:t,busy:n,note:a,said:o}){this.button.disabled=n;const i=t.length?"Send to ASTRID as a moving table":"Add ASTRID and send as a moving table";this.button.textContent!==i&&(this.button.textContent=i);const r=t.map(l=>`${l.id}
${l.name}`).join(`
`);if(this.pick.dataset.ids!==r){const l=this.pick.value;this.pick.dataset.ids=r,this.pick.replaceChildren(...t.map(c=>Le("option",{value:c.id},c.name))),t.some(c=>c.id===l)&&(this.pick.value=l)}this.pick.hidden=t.length<2,this.note.textContent!==a&&(this.note.textContent=a),this.said.textContent!==o&&(this.said.textContent=o)}}const vx="audio/*,.wav,.mp3,.m4a,.aac,.ogg,.oga,.flac,.aif,.aiff,.webm",gu="WAV · AIFF · FLAC · MP3 · M4A · AAC · OGG · WebM",Qn=8,wx=40,kx=240,xx=/\.(wav|mp3|m4a|aac|ogg|oga|flac|aif|aiff|webm)$/i;function bu(e){return e.type.startsWith("audio/")||xx.test(e.name)}function $x(e){const t=e.filter(n=>n.kind==="file");return t.length?t.some(n=>n.type.startsWith("audio/"))?"audio":t.every(n=>n.type!=="")?"other":"unknown":"none"}function Mx(e){return e.replace(/\.[^./\\]{1,5}$/,"").replace(/\s+/g," ").trim().slice(0,ga).trim()||void 0}function Ax(e){const t=e.replace(/\.[^./\\]{1,5}$/,""),n=r=>Number.isFinite(r)&&r>=wx&&r<=kx,o=[...t.matchAll(/(\d{2,3}(?:\.\d+)?)\s*bpm\b/gi)].map(r=>Number(r[1])).find(n);if(o!==void 0)return o;const i=t.split(/[\s_\-.()[\]]+/).filter(r=>/^\d{2,3}$/.test(r)).map(Number);for(let r=i.length-1;r>=0;r--)if(n(i[r]))return i[r];return null}const zf=3e7,Sx=e=>Math.round(e/1e6),Ir=(e,t,n)=>`${e} ${t?"are":"is"} large: ${t?"they use":"it uses"} ${Sx(n)} MB of this browser's storage and memory.`;function Ex(e){return e>zf?Ir("This take",!1,e):""}function Tx(e){const t=e.filter(o=>o.bytes>zf);if(!t.length)return"";const n=t.reduce((o,i)=>o+i.bytes,0),a=t.map(o=>o.id).join(", ");return t.length===1?Ir(`Take ${a}`,!1,n):Ir(`Takes ${a}`,!0,n)}function Lx(e,t,n){const a=d=>Math.round(d*4*de(n)*t),o=a(1);let i=Math.min(ci,Math.max(1,Math.ceil(e/o)));for(;i>1&&a(i-1)>=e;)i--;for(;i<ci&&a(i)<e;)i++;const r=a(i),l=e>r;if(l)return{bars:i,frames:r,trimmed:l,loopBars:i};const c=Math.max(1,Math.round(e/o));return c>=i?{bars:i,frames:r,trimmed:l,loopBars:i}:{bars:i,frames:r,trimmed:l,region:{start:0,end:a(c)},loopBars:c}}function Cx(e,t){const n=e/t;if(n<60)return`${n.toFixed(1)} s`;const a=Math.floor(n/60);return`${a}:${String(Math.round(n-a*60)).padStart(2,"0")}`}function Nx(e){const t=`${e.fit.loopBars} bar${e.fit.loopBars===1?"":"s"}`,n=`${Math.round(e.bpm*10)/10} BPM${e.fromName?" (from its name)":""}`,a=e.fit.trimmed?`, cut at ${e.fit.bars} bars`:"",o=e.saved?"":" Kept until you reload: this browser has no file storage here.",i=Ex(e.bytes??0);return`${e.fileName} is take ${e.id}: ${e.seconds}, looped as ${t} at ${n}${a}.${i?` ${i}`:""}${o}`}function Fx(e){return`Couldn't read ${e}: not an audio file this browser can decode. A WAV or FLAC copy will load.`}const Pa="http://www.w3.org/2000/svg";function zx(e){const t=o=>`${Number.isInteger(o)?o:o.toFixed(1)} ms`,n=e.estimate?`the ${t(e.usedMs)} estimate`:t(e.usedMs),a=Math.abs(e.lateMs);return`Recorded with ${n}; this setup measures ${t(e.nowMs)}. It plays ${t(a)} ${e.lateMs>0?"late":"early"}.`}function D(e,t,n={},...a){const o=document.createElement(e);t&&(o.className=t);for(const[i,r]of Object.entries(n))o.setAttribute(i,r);return o.append(...a),o}function ce(e,t){e.textContent!==t&&(e.textContent=t)}function be(e,t,n){n===null?e.hasAttribute(t)&&e.removeAttribute(t):e.getAttribute(t)!==n&&e.setAttribute(t,n)}function Vn(e,t,n){be(e,`data-${t}`,n?"true":null)}function yu(){const e=document.createElementNS(Pa,"svg");e.setAttribute("class","lucy-wave-svg"),e.setAttribute("viewBox",`0 -1 ${Bi} 2`),e.setAttribute("preserveAspectRatio","none"),e.setAttribute("aria-hidden","true");const t=i=>{const r=document.createElementNS(Pa,"path");return r.setAttribute("class",i),e.append(r),r},n=t("lucy-wave-beats"),a=t("lucy-wave-bars"),o=t("lucy-wave-env");return{svg:e,beats:n,bars:a,env:o}}function Dx(){const e=document.createElementNS(Pa,"svg");e.setAttribute("class","lucy-take-play-icon"),e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("aria-hidden","true");const t=document.createElementNS(Pa,"path");t.setAttribute("class","lucy-icon-play"),t.setAttribute("d","M7 5 L19 12 L7 19 Z");const n=document.createElementNS(Pa,"path");return n.setAttribute("class","lucy-icon-stop"),n.setAttribute("d","M6 6 H18 V18 H6 Z"),e.append(t,n),e}function Ds(e){return e.map(t=>`M${Math.round(t*Bi*100)/100} -1V1`).join("")}function vu(e,t,n){const a=D("span","nc-choice-row lucy-take-snap",{role:"radiogroup","aria-label":e});for(const[o,i,r]of n){const l=D("button","nc-choice lucy-take-snap-opt",{type:"button",role:"radio",[`data-${t}`]:o},i);l.addEventListener("click",r),a.append(l)}return a.addEventListener("keydown",o=>{const i={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[o.key];if(!i)return;o.preventDefault();const r=[...a.querySelectorAll("button")],l=r.findIndex(d=>d.getAttribute("aria-checked")==="true"),c=r[(l+i+r.length)%r.length];c?.click(),c?.focus()}),a}function wu(e,t,n){for(const a of e.querySelectorAll("button")){const o=a.dataset[t]===n;be(a,"aria-checked",String(o)),be(a,"tabindex",o?"0":"-1")}}function ku(e,t,n){const o=`${((n-Ln)/(Ri-Ln)*100).toFixed(1)}%`;e.style.getPropertyValue("--lucy-level")!==o&&e.style.setProperty("--lucy-level",o);const i=n<=Ln?"Off":n===0?"0.0 dB":Nl(n);ce(t,i),be(e,"aria-valuetext",i)}class Rx{constructor(t){this.on=t,this.el=D("div","lucy-takes"),this.list=D("div","lucy-take-list",{role:"list"});const n=D("button","nc-page-action",{type:"button","data-lucy-action":"load file"},"Load file");n.addEventListener("click",()=>this.on.load()),Y("action:load file",n),this.loadCount=D("span","lucy-load-count");const a=D("div","lucy-load-row");a.append(n,this.loadCount),this.how=vu("Takes play","how",[["one","One at a time",()=>this.on.setTogether(!1)],["together","Together",()=>this.on.setTogether(!0)]]),Y("takes:how",this.how),this.starts=vu("Play starts","starts",[["now","At once",()=>this.on.setStarts("now")],["beat","Next beat",()=>this.on.setStarts("beat")],["bar","Next bar",()=>this.on.setStarts("bar")]]);const o=D("span","lucy-take-snap-label",{"aria-hidden":"true"},"Play starts");Y("takes:starts",this.starts,o);const i=D("div","lucy-takes-top");i.append(this.how,D("span","lucy-takes-starts",{},o,this.starts)),this.emptyLine=D("button","lucy-takes-empty",{type:"button"}),this.emptyLine.addEventListener("click",()=>this.on.load()),Y("takes:empty",this.emptyLine),this.emptyLine.append(D("span","lucy-takes-empty-line lucy-for-mouse",{},"Drop an audio file here, or click to choose one."),D("span","lucy-takes-empty-line lucy-for-touch",{},"Tap to choose an audio file."),D("span","lucy-takes-empty-sub"),D("span","lucy-takes-empty-hint",{},gu)),this.slot=D("div","lucy-drop-slot",{"aria-hidden":"true"}),this.slot.append(D("span","lucy-drop-title"),D("span","lucy-drop-sub")),this.slot.hidden=!0,this.el.append(i,a,this.slot,this.emptyLine,this.list),document.addEventListener("pointerdown",r=>{this.openMenu&&!this.openMenu.root.querySelector(".lucy-take-more-wrap")?.contains(r.target)&&this.closeMenu()})}el;list;emptyLine;loadCount;slot;how;starts;cards=new Map;live=null;openMenu=null;render(t){this.renderLive(t.live),wu(this.how,"how",t.together?"together":"one"),wu(this.starts,"starts",t.starts);const n=!t.takes.length&&!t.live,a=t.takes.length;if(ce(this.loadCount,a?`or drop audio here · ${a} take${a===1?"":"s"} in this browser`:"No takes yet"),this.renderSlot(t),this.emptyLine.hidden=!n||!!t.drop,n){const r=this.emptyLine.querySelector(".lucy-takes-empty-sub");r&&ce(r,`It becomes a take on the bar grid at ${t.tempo}, kept in this browser. ${t.hint}`)}const o=new Set;let i=this.live?.root??null;for(const r of t.takes){o.add(r.id);let l=this.cards.get(r.id);l||(l=this.create(r),this.cards.set(r.id,l)),this.update(l,r,t),(i?i.nextElementSibling:this.list.firstElementChild)!==l.root&&(i?i.after(l.root):this.list.prepend(l.root)),i=l.root}for(const[r,l]of this.cards)o.has(r)||(this.openMenu===l&&(this.openMenu=null),l.root.remove(),this.cards.delete(r))}renderSlot(t){const n=t.drop;if(this.slot.hidden=!n,!n)return;be(this.slot,"data-kind",n.kind==="other"?"other":"audio");const a=this.slot.querySelector(".lucy-drop-title"),o=this.slot.querySelector(".lucy-drop-sub");if(!a||!o)return;if(n.kind==="other"){ce(a,"Not an audio file"),ce(o,`LUCY loads ${gu.split(" · ").join(", ")}.`);return}const i=Math.min(n.count,Qn);ce(a,i<=1?`Drop to load it as Take ${n.next}`:`Drop to load ${n.count>Qn?`the first ${i}`:`all ${i}`} as Takes ${n.next} to ${n.next+i-1}`),ce(o,`${i<=1?"1 audio file. It lands":`${i} audio files. They land`} here, on the bar grid at ${n.bpm} BPM, kept in this browser.`)}setPlayheads(t){for(const n of this.cards.values()){const a=t.get(n.id),o=a!==void 0;if(o){const i=a.toFixed(4);n.wave.style.getPropertyValue("--lucy-at")!==i&&n.wave.style.setProperty("--lucy-at",i)}Vn(n.wave,"head",o)}}card(t){return this.cards.get(t)?.root}renderLive(t){if(!t){this.live?.root.remove(),this.live=null;return}if(!this.live){const i=D("span","lucy-take-live-label",{"aria-live":"polite"}),r=D("button","nc-page-action lucy-take-action",{type:"button"},"Cancel");r.addEventListener("click",()=>this.on.cancelRecording()),Y("take:cancel",r,r);const{svg:l,bars:c,env:d}=yu(),u=D("span","lucy-take-count",{"aria-hidden":"true",hidden:""}),p=D("div","lucy-take-wave",{"data-live":"true"},l,u),f=D("span","lucy-take-name lucy-take-name-live",{},"New take"),m=D("article","lucy-take",{"data-live":"true",role:"listitem","aria-label":"Recording"},D("div","lucy-take-hd",{},f,i,D("div","lucy-take-actions",{},r)),p);Y("take:recording",i),this.list.prepend(m),this.live={root:m,label:i,count:u,env:d,bars:c,drawn:""}}ce(this.live.label,t.label);const n=t.count??null;this.live.count.hidden=n===null,ce(this.live.count,n===null?"":String(n));const a=t.bars.join(",");this.live.bars.dataset.key!==a&&(this.live.bars.dataset.key=a,this.live.bars.setAttribute("d",Ds(t.bars)));const o=t.peaks?`${t.filled}`:"";o!==this.live.drawn&&(this.live.drawn=o,this.live.env.setAttribute("d",t.peaks?Ud(t.peaks,t.filled):"")),this.list.firstElementChild!==this.live.root&&this.list.prepend(this.live.root)}create(t){const n=t.id,a=D("h3","lucy-take-name",{tabindex:"0"}),o=D("span","lucy-take-region nc-readout"),i=(P,se)=>{const Ue=D("button","nc-page-action lucy-take-action",{type:"button","data-take-action":se},P);return Y(`take:${se}`,Ue,Ue),Ue},r=D("button","lucy-take-play",{type:"button","data-take-action":"play","aria-label":"Play","aria-pressed":"false"},Dx());Y("take:play",r,r);const l=D("span","lucy-take-source");Y("take:source",l);const c=D("span","lucy-take-source lucy-take-rights");Y("take:rights",c);const d=i("Send to Sampler","send"),u=D("button","nc-page-action lucy-take-action lucy-take-more",{type:"button","aria-haspopup":"menu","aria-expanded":"false","aria-label":"More actions","data-take-action":"more"},"⋯");Y("take:more",u,u);const p=i("↶ Undo","undo");p.setAttribute("aria-label","Undo the last Start or End move"),p.hidden=!0;const f=D("button","lucy-take-menu-item",{type:"button",role:"menuitem","data-take-action":"download"},"Download WAV"),m=D("button","lucy-take-menu-item",{type:"button",role:"menuitem","data-take-action":"delete"},"Delete");Y("take:download",f,f),Y("take:delete",m,m);const g=D("div","lucy-take-menu",{role:"menu"},f,m);g.hidden=!0;const b=D("div","lucy-take-actions",{},d,p,D("span","lucy-take-more-wrap",{},u,g)),{svg:h,env:y}=yu(),v=P=>{const se=D("div","lucy-take-marker",{role:"slider",tabindex:"0","data-marker":P,"aria-orientation":"horizontal"});return Y(`take:${P}`,se,se),se},w={start:v("start"),end:v("end")},A=D("span","lucy-take-wave-empty"),L=D("div","lucy-take-barnums",{"aria-hidden":"true"}),x=D("div","lucy-take-wave",{role:"group"},L,h,D("div","lucy-take-dim",{"data-side":"start"}),D("div","lucy-take-dim",{"data-side":"end"}),D("div","lucy-take-playhead",{"aria-hidden":"true"},D("span","lucy-take-playhead-line")),w.start,w.end,A);x.style.setProperty("--lucy-at","-1"),x.tabIndex=0,x.dataset.lucyEdit="",Y("take:wave",x);const k=P=>{const se=D("span","lucy-take-fact",{"data-fact":P});return Y(`take:fact:${P}`,se),se},M={bars:k("bars"),secs:k("secs"),bpm:k("bpm"),chans:k("chans"),rate:k("rate"),when:k("when")},S=D("span","lucy-take-snap-label",{id:`lucy-plays-${n}`},"Play"),N=D("span","nc-choice-row lucy-take-snap",{role:"radiogroup","aria-labelledby":`lucy-plays-${n}`});for(const[P,se]of[[!1,"Loop"],[!0,"Once"]]){const Ue=D("button","nc-choice lucy-take-snap-opt",{type:"button",role:"radio","data-plays":P?"once":"loop","aria-checked":"false",tabindex:"-1"},se);Ue.addEventListener("click",()=>this.on.setOnce(n,P)),N.append(Ue)}N.addEventListener("keydown",P=>{if(!["ArrowRight","ArrowLeft","ArrowUp","ArrowDown"].includes(P.key))return;P.preventDefault();const se=et.meta.once!==!0;this.on.setOnce(n,se),N.querySelector(`[data-plays="${se?"once":"loop"}"]`)?.focus()}),Y("take:plays",S,N);const R=D("span","lucy-take-snap-label",{id:`lucy-snap-${n}`},"Snap"),V=D("span","nc-choice-row lucy-take-snap",{role:"radiogroup","aria-labelledby":`lucy-snap-${n}`});for(const P of Mn){const se=D("button","nc-choice lucy-take-snap-opt",{type:"button",role:"radio","data-snap":P,"aria-checked":"false",tabindex:"-1"},Ro[P]);se.addEventListener("click",()=>this.on.setSnap(n,P)),V.append(se)}V.addEventListener("keydown",P=>{const se=P.key==="ArrowRight"||P.key==="ArrowDown"?1:P.key==="ArrowLeft"||P.key==="ArrowUp"?-1:0;if(!se)return;P.preventDefault();const Ue=Mn.indexOf(Ve(et.meta)),Bt=Mn[(Ue+se+Mn.length)%Mn.length]??"beat";this.on.setSnap(n,Bt),V.querySelector(`[data-snap="${Bt}"]`)?.focus()}),Y("take:snap",R,V);const B=D("span","lucy-take-snap-label",{id:`lucy-norm-${n}`},"Normalize"),O=sl({checked:t.normalize?.on===!0,labelledBy:`lucy-norm-${n}`,onChange:P=>this.on.setNormalize(n,P)});O.el.classList.add("lucy-take-norm");const I=D("span","lucy-take-norm-gain");Y("take:normalize",B,O.el),Y("take:normalize-gain",I);const Q=D("span","lucy-take-snap-label",{id:`lucy-level-${n}`},"Level"),K=D("input","nc-range lucy-take-level",{type:"range",min:String(Ln),max:String(Ri),step:"0.5",value:"0","aria-labelledby":`lucy-level-${n}`}),W=D("span","lucy-take-level-value"),ie=()=>ku(K,W,Number(K.value));K.addEventListener("input",()=>{ie(),this.on.setTrim(n,Number(K.value),!1)}),K.addEventListener("change",()=>this.on.setTrim(n,Number(K.value),!0)),K.addEventListener("dblclick",()=>{K.value="0",ie(),this.on.setTrim(n,0,!0)}),Y("take:level",Q,K,W);const H=D("span","lucy-take-snap-label",{id:`lucy-timing-${n}`},"Timing"),te=P=>{const se=D("button","lucy-take-timing-step",{type:"button","aria-label":P<0?"Earlier":"Later","aria-describedby":`lucy-timing-${n}`},P<0?"◀":"▶");return se.addEventListener("click",Ue=>this.on.setShift(n,Mf(et.meta.shiftMs??0,P,Ue.shiftKey))),se},ne=te(-1),Je=te(1),De=D("span","lucy-take-timing-value",{"aria-live":"polite"},"0 ms");De.addEventListener("dblclick",()=>this.on.setShift(n,0)),Y("take:timing",H,ne,Je,De);const xc=D("span","lucy-take-timing-text"),Qi=D("button","lucy-take-timing-match",{type:"button"},"Match calibration");Qi.addEventListener("click",()=>this.on.matchTiming(n));const Zi=D("button","lucy-take-timing-quiet",{type:"button"},"Not now");Zi.addEventListener("click",()=>this.on.dismissTiming(n));const Ji=D("button","lucy-take-timing-quiet",{type:"button"},"Undo");Ji.addEventListener("click",()=>this.on.undoTiming(n));const es=D("div","lucy-take-timing-note",{role:"status"},xc,D("span","lucy-take-timing-actions",{},Qi,Zi,Ji));es.hidden=!0;const Qm=D("div","lucy-take-facts nc-readout",{},...Object.values(M),D("span","lucy-take-plays",{},S,N),D("span","lucy-take-norm-wrap",{},B,O.el,I),D("span","lucy-take-timing",{},H,ne,De,Je),D("span","lucy-take-snap-wrap",{},R,V),D("span","lucy-take-level-wrap",{},Q,K,W)),ts=D("div","lucy-take-picker");ts.hidden=!0;const ns=D("p","lucy-take-note",{"aria-live":"polite"});ns.hidden=!0;const ho=D("article","lucy-take",{role:"listitem","data-take":String(n)},D("div","lucy-take-hd",{},r,D("div","lucy-take-title",{},a,l,c,o),b),x,Qm,es,ts,ns);Y("take:card",null,ho),Y("take:name",a),Y("take:region",o);const et={id:n,root:ho,name:a,region:o,play:r,sourcePill:l,rightsPill:c,barNums:L,send:d,more:u,undo:p,menu:g,download:f,remove:m,wave:x,env:y,empty:A,markers:w,facts:M,snap:V,plays:N,level:{input:K,value:W},normalize:O,normGain:I,timing:{earlier:ne,value:De,later:Je},timingNote:{root:es,text:xc,match:Qi,notNow:Zi,undo:Ji},picker:ts,note:ns,drawn:"none",gridKey:"",meta:t,draft:null,editing:!1};ho.addEventListener("click",P=>{P.target.closest("button, select, input, label, [role=slider], .lucy-take-picker")||this.on.select(n)}),r.addEventListener("click",()=>this.on.play(n)),r.addEventListener("pointerdown",()=>this.on.preload?.(n));let as=null;x.addEventListener("pointerdown",P=>{as=P.target.closest(".lucy-take-marker")?null:{x:P.clientX,y:P.clientY}}),x.addEventListener("click",P=>{const se=as;as=null,!(!se||!this.on.openEditor||!et.meta.frames)&&(Math.hypot(P.clientX-se.x,P.clientY-se.y)>4||this.on.openEditor(n))}),x.addEventListener("keydown",P=>{P.target!==x||P.key!=="Enter"&&P.key!==" "||(P.preventDefault(),this.on.openEditor?.(n))}),d.addEventListener("click",()=>this.on.openSend(n)),p.addEventListener("click",()=>this.on.undo?.(n)),ho.addEventListener("keydown",P=>{!(P.metaKey||P.ctrlKey)||P.altKey||P.key.toLowerCase()!=="z"||P.target instanceof HTMLInputElement||P.target instanceof HTMLSelectElement||(P.preventDefault(),P.stopPropagation(),P.shiftKey?this.on.redo?.(n):this.on.undo?.(n))}),u.addEventListener("click",()=>this.openMenu===et?this.closeMenu():this.showMenu(et)),g.addEventListener("keydown",P=>{P.key==="Escape"&&(this.closeMenu(),u.focus())}),f.addEventListener("click",()=>{this.closeMenu(),this.on.download(n)}),m.addEventListener("click",()=>{this.closeMenu(),this.on.remove(n)});const $c=()=>{if(et.editing)return;et.editing=!0;const P=D("input","lucy-take-rename",{type:"text",maxlength:"40","aria-label":`Rename ${ye(et.meta)}`,value:ye(et.meta)});a.replaceWith(P),P.focus(),P.select();let se=!1;const Ue=Bt=>{se||(se=!0,et.editing=!1,P.replaceWith(a),Bt&&this.on.rename(n,P.value),a.focus())};P.addEventListener("keydown",Bt=>{Bt.key==="Enter"?(Bt.preventDefault(),Ue(!0)):Bt.key==="Escape"&&(Bt.preventDefault(),Ue(!1))}),P.addEventListener("blur",()=>Ue(!0))};a.addEventListener("dblclick",$c),a.addEventListener("keydown",P=>{(P.key==="Enter"||P.key==="F2")&&(P.preventDefault(),$c())});for(const P of["start","end"])this.bindMarker(et,P);return et}showMenu(t){this.closeMenu(),this.openMenu=t,t.menu.hidden=!1,t.more.setAttribute("aria-expanded","true"),t.menu.querySelector("button:not(:disabled)")?.focus()}closeMenu(){const t=this.openMenu;t&&(this.openMenu=null,t.menu.hidden=!0,t.more.setAttribute("aria-expanded","false"))}bindMarker(t,n){const a=t.markers[n],o=()=>({...t.meta,region:t.draft??t.meta.region}),i=l=>{const c=t.wave.getBoundingClientRect();return(l-c.left)/Math.max(1,c.width)*t.meta.frames},r=(l,c,d="move")=>{t.draft=c?null:l,this.paintRegion(t,l),this.on.setRegion(t.id,l,c,d)};a.addEventListener("pointerdown",l=>{if(l.button!==0)return;l.preventDefault(),a.setPointerCapture(l.pointerId),a.focus(),t.root.dataset.dragging="true";let c=null;const d=p=>{const f=o(),m=i(p.clientX),g=Ve(f),b=p.altKey?m:Ll(f,m,g,g==="zero"?this.on.zeros?.(f.id)??null:null);c=an(f,n,b,p.altKey?"off":g),r(c,!1)},u=p=>{a.removeEventListener("pointermove",d),a.removeEventListener("pointerup",u),a.removeEventListener("pointercancel",u),t.root.removeAttribute("data-dragging");try{a.releasePointerCapture(p.pointerId)}catch{}c&&r(c,!0)};a.addEventListener("pointermove",d),a.addEventListener("pointerup",u),a.addEventListener("pointercancel",u)}),a.addEventListener("dblclick",()=>{const l=o();r(an(l,n,n==="start"?0:l.frames,Ve(l)),!0)}),a.addEventListener("keydown",l=>{const c=o();let d=null;const u=Ve(c),p=u==="zero"?this.on.zeros?.(c.id)??null:null;l.key==="ArrowLeft"||l.key==="ArrowDown"?d=ui(c,n,-1,u,l.shiftKey,p):l.key==="ArrowRight"||l.key==="ArrowUp"?d=ui(c,n,1,u,l.shiftKey,p):l.key==="Home"?d=an(c,n,0,u):l.key==="End"&&(d=an(c,n,c.frames,u)),d&&(l.preventDefault(),r(d,!0,l.repeat?"held":"key"))})}paintRegion(t,n){const a={...t.meta,region:n},o=Math.max(1,a.frames);t.wave.style.setProperty("--lucy-start",(n.start/o).toFixed(5)),t.wave.style.setProperty("--lucy-end",(n.end/o).toFixed(5)),ce(t.region,lk(a,n).replace(/(?<![·→]) (?![·→])/g," "));const i=r=>(r/a.sampleRate).toFixed(2);for(const r of["start","end"]){const l=t.markers[r],c=n[r];be(l,"aria-label",`${r==="start"?"Start":"End"} of ${ye(a)}`),be(l,"aria-valuemin","0"),be(l,"aria-valuemax",i(a.frames)),be(l,"aria-valuenow",i(c)),be(l,"aria-valuetext",ck(a,r,c))}}update(t,n,a){t.meta=n;const o=n.id,i=ye(n);t.editing||ce(t.name,i),be(t.root,"aria-label",i);const r=a.selected===o,l=a.playing.includes(o);Vn(t.root,"selected",r),Vn(t.root,"playing",l),be(t.root,"aria-current",r?"true":null),be(t.play,"aria-label",`${l?"Stop":"Play"} ${i}`),be(t.play,"aria-pressed",l?"true":"false");const c=a.peaks(o),d=c===null;Vn(t.root,"missing",d),Vn(t.root,"loading",c===void 0),t.drawn!==c&&(t.drawn=c,t.env.setAttribute("d",c?Ud(c):"")),ce(t.empty,d?"Not in this browser":""),be(t.wave,"aria-label",d?`${i}: audio not in this browser`:`${i}: waveform`);const u=`${n.bpm}:${n.sampleRate}:${n.frames}`;if(t.gridKey!==u){t.gridKey=u;const A=hk(n),L=t.wave.querySelector(".lucy-wave-beats"),x=t.wave.querySelector(".lucy-wave-bars");L?.setAttribute("d",Ds(A.beats)),x?.setAttribute("d",Ds(A.bars)),t.barNums.replaceChildren(...[0,...A.bars].map((k,M)=>{const S=D("span","lucy-take-barnum",{},String(M+1));return S.style.setProperty("--lucy-x",k.toFixed(5)),S}))}for(const A of Object.values(t.markers))A.hidden=d;t.draft||this.paintRegion(t,G(n));const p=n.frames/n.sampleRate;ce(t.sourcePill,Y1[qi(n)]),ce(t.rightsPill,Af(n)?"Unknown rights":""),ce(t.facts.bars,`${n.bars} bar${n.bars===1?"":"s"}`),ce(t.facts.secs,`${p.toFixed(1)} s`),ce(t.facts.bpm,`${Math.round(n.bpm*10)/10} BPM`),ce(t.facts.chans,n.channels===2?"Stereo":"Mono"),ce(t.facts.rate,`${Math.round(n.sampleRate/100)/10} kHz`),ce(t.facts.when,Vk(n.created,a.now)),be(t.facts.when,"title",Gk(n.created)||null);const f=$e(n,G(n));for(const A of t.plays.querySelectorAll("[data-plays]")){const L=A.dataset.plays==="once"==(n.once===!0&&!f);be(A,"aria-checked",String(L)),be(A,"tabindex",L?"0":"-1");const x=f&&A.dataset.plays==="once";A.disabled!==x&&(A.disabled=x)}const m=Ve(n);for(const A of t.snap.querySelectorAll("[data-snap]")){const L=A.dataset.snap===m;be(A,"aria-checked",L?"true":"false"),be(A,"tabindex",L?"0":"-1"),A.disabled=d}const g=n.normalize;t.normalize.checked!==(g?.on===!0)&&t.normalize.set(g?.on===!0),t.normalize.el.disabled=d,ce(t.normGain,g?.on?Nl(g.gainDb):""),Vn(t.root,"normalized",g?.on===!0);const b=n.trimDb??0;Number(t.level.input.value)!==b&&(t.level.input.value=String(b)),t.level.input.disabled=d,ku(t.level.input,t.level.value,b);const h=n.shiftMs??0;ce(t.timing.value,_l(h)),be(t.timing.value,"data-moved",h?"":null),be(t.timing.value,"title",h?"Double-click: back to 0 ms":null),t.timing.earlier.disabled=d||h<=-fa,t.timing.later.disabled=d||h>=fa;const y=a.timingDone?.take===o?a.timingDone.text:"",v=y?null:a.timing(n);t.timingNote.root.hidden=!y&&!v,t.timingNote.match.hidden=!v,t.timingNote.notNow.hidden=!v,t.timingNote.undo.hidden=!y,ce(t.timingNote.text,y||(v?zx(v):"")),t.undo.hidden=!(a.undoSteps?.(o)??0),t.send.hidden=!a.canSend,ce(t.send,`Send to ${a.sendName}`),t.send.disabled=d,t.download.disabled=d,t.play.disabled=d,this.renderPicker(t,a);const w=a.sendNote?.take===o?a.sendNote.text:"";t.note.hidden=!w,ce(t.note,w)}renderPicker(t,n){const a=n.picker?.take===t.id&&n.canSend?n.picker:null;if(t.picker.hidden=!a,t.send.hidden=t.send.hidden||!!a,!a){t.picker.firstChild&&t.picker.replaceChildren();return}const o=a.receivers.find(u=>u.instance===a.to)??a.receivers[0],i=JSON.stringify([a.receivers.map(u=>[u.instance,u.targets.map(p=>p.id)]),a.to]);if(t.picker.dataset.key!==i){t.picker.dataset.key=i,t.picker.replaceChildren();const u=(h,y,v,w,A)=>{const L=`lucy-${h}-${t.id}`,x=D("select","nc-select lucy-take-pick",{id:L,"data-pick":h});for(const M of w)x.append(D("option","",{value:M.value},M.label));x.addEventListener("change",()=>A(x.value));const k=D("label","lucy-take-snap-label",{for:L},y);Y(v,k,x),t.picker.append(D("span","lucy-take-pick-wrap",{},k,x))};a.receivers.length>1&&u("send-to","Sampler","send-to",a.receivers.map(h=>({value:h.instance,label:h.name})),h=>this.on.pickTo(h)),u("send-pad",o?.label??"Pad","send-pad",(o?.targets??[]).map(h=>({value:h.id,label:h.name})),h=>this.on.pickTarget(h));const p=`lucy-send-name-${t.id}`,f=D("input","lucy-take-pick-name",{id:p,type:"text","data-pick":"send-name",placeholder:a.defaultName,maxlength:"60",autocomplete:"off",spellcheck:"false"});f.addEventListener("input",()=>this.on.pickName(f.value)),f.addEventListener("keydown",h=>{h.key==="Enter"?(h.preventDefault(),this.on.send()):h.key==="Escape"&&(h.preventDefault(),this.on.cancelSend())});const m=D("label","lucy-take-snap-label",{for:p},"Name");Y("send-name",m,f),t.picker.append(D("span","lucy-take-pick-wrap",{},m,f));const g=D("button","nc-page-action lucy-take-action",{type:"button","data-take-action":"send-go"},"Send");g.addEventListener("click",()=>this.on.send()),Y("send-go",g,g);const b=D("button","nc-page-action lucy-take-action",{type:"button","data-take-action":"send-cancel"},"Cancel");b.addEventListener("click",()=>this.on.cancelSend()),Y("send-cancel",b,b),t.picker.append(g,b)}const r=t.picker.querySelector('[data-pick="send-to"]');r&&r.value!==a.to&&(r.value=a.to);const l=t.picker.querySelector('[data-pick="send-pad"]');l&&l.value!==a.target&&(l.value=a.target);const c=t.picker.querySelector('[data-pick="send-name"]');c&&(c.value!==a.name&&document.activeElement!==c&&(c.value=a.name),c.placeholder=a.defaultName,c.disabled=a.sending);const d=t.picker.querySelector('[data-take-action="send-go"]');d&&(ce(d,a.sending?"Sending…":"Send"),d.disabled=a.sending)}}const Bx=24;function Px(e){const t=[];for(let n=0;n<ot;n++){const a=e[n];a&&t.push({slot:n,key:on(n),region:{...a}})}return t}function Df(e,t,n){const a=Px(e),o=n==="over"?[...t]:t.filter(l=>!l.filled),i=[],r=[];return a.forEach((l,c)=>{const d=o[c];d?i.push({...l,pad:d.id,replaces:d.filled}):r.push(l.key)}),{landings:i,left:r,saved:a.length}}function jl(e,t,n=Bx){const a=` · ${t}`,o=e.replace(/\s+/g," ").trim()||"Take";if(o.length+a.length<=n)return o+a;const i=Math.max(1,n-a.length-1);return`${o.slice(0,i).trimEnd()}…${a}`}function qa(e){return e.length<2?e.join(""):`${e.slice(0,-1).join(", ")} and ${e[e.length-1]}`}function _r(e){if(e.length===1)return`Pad ${e[0]}`;const t=e.map(Number);return t.length>2&&t.every((a,o)=>o===0||a===(t[o-1]??0)+1)?`Pads ${t[0]}–${t[t.length-1]}`:`Pads ${qa(e)}`}function qx(e,t,n,a="NYX"){const o=e.landings.map(l=>l.key),i=e.landings.map(l=>l.pad);if(!e.saved)return[{text:"No snippets saved yet: + saves Start–End as one."}];if(e.left.length){const l=t.filter(d=>!d.filled).length;return[{text:l?`${l===1?"1 empty pad":`${l} empty pads`}: snippet${e.left.length===1?"":"s"} ${qa(e.left)} won't fit.`:`No empty pads on ${a}.`,bold:!0},{text:` Overwrite from Pad 1 fits all ${e.saved}.`}]}const r=[{text:e.saved===1?"Snippet ":"Snippets "},{text:qa(o),bold:!0},{text:i.length===1?" onto Pad ":" onto Pads "},{text:i.length===1?i[0]??"":_r(i).replace(/^Pads /,""),bold:!0},{text:"."}];if(n==="empty"){const l=t.filter(c=>c.filled).map(c=>c.id);l.length&&r.push({text:` ${_r(l)} ${l.length===1?"is":"are"} kept.`})}else{const l=e.landings.filter(c=>c.replaces).map(c=>`Pad ${c.pad}`);l.length&&r.push({text:" Replaces "},{text:qa(l),bold:!0},{text:`: ${a} asks once, and one Undo puts ${l.length===1?"it":"them"} back.`})}return r}function Ox(e){return e.left.length?`Send ${e.landings.length} of ${e.saved}`:`Send ${e.landings.length}`}function Ix(e,t,n,a){return t?`Pad ${e.id} ← snippet ${t.key} · “${jl(n,t.key)}”${t.replaces?` · replaces ${e.name||"its sound"}`:""}`:e.filled?a==="empty"?`Pad ${e.id} holds a sound: skipped`:`Pad ${e.id} holds a sound: kept`:`Pad ${e.id} stays empty`}function _x(e,t){const n=e.landings.slice(0,2).map(a=>jl(t,a.key));return n.length?`${n.length===1?"Pad":"Pads"} named ${n.join(", ")}${e.landings.length>2?" …":""}`:""}async function Hx(e,t,n){const a=ye(e),o=[];for(const i of t.landings){const{tune:r,...l}=i.region,c={...e,region:l,tune:r};o.push({audio:{...Lf(c,await n(c)),name:jl(a,i.key)},target:i.pad})}return o}function jx(e){return/\((.*)\)\s*$/.exec(e??"")?.[1]?.trim()??""}const Wx=.01;function Ux(e){const t=e.reduce((o,i)=>Math.max(o,i.length),0),n=[];let a=0;for(let o=0;o<t;o++){let i=0;for(const r of e)i+=r[o]??0;o>0&&a<0&&i>=0&&n.push(o),a=i}return Int32Array.from(n)}function Rs(e,t){let n=0,a=e.length;for(;n<a;){const o=n+a>>1;(e[o]??0)<t?n=o+1:a=o}return n}function Vx(e,t,n=Math.round(Wx*t)){return{nearest(a){const o=Rs(e,a);let i=null;for(const r of[o-1,o]){const l=e[r];if(l===void 0)continue;const c=Math.abs(l-a);c<=n&&(i===null||c<Math.abs(i-a))&&(i=l)}return i},next(a,o){const i=Math.round(a);return o>0?e[Rs(e,i+1)]??null:e[Rs(e,i)-1]??null}}}function Rf(e,t){return Vx(Ux(e),t)}const vi=typeof navigator<"u"&&/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent),Gx=vi?"⌘Z":"Ctrl+Z",Kx=vi?"⇧⌘Z":"Ctrl+Shift+Z";function T(e,t={},...n){const a=document.createElement(e);for(const[o,i]of Object.entries(t))a.setAttribute(o,i);return a.append(...n),a}const re=(e,t)=>Y(t,e),$t=(e,t,n)=>e<t?t:e>n?n:e,Yx=[1,2,4,8,16,32,64,128,256,512,1024,2048,4096,8192],Xx=10,Qx=5,Zx=1.5,Jx=e=>{if(e>=1024){const t=Math.round(e/1024*10)/10;return`${t%1?t.toFixed(1):t}k×`}return`${e%1?e.toFixed(1):Math.round(e)}×`},e$=[.01,.02,.05,.1,.2,.5,1,2,5,10,20,50,100,200,500,1e3],t$=90,Mo=9;class n${constructor(t){this.host=t,this.wave=T("canvas",{class:"lucy-ted-wave","aria-hidden":"true"}),this.live=T("canvas",{class:"lucy-ted-live","aria-hidden":"true"}),this.labels=T("div",{class:"lucy-ted-labels","aria-hidden":"true"}),this.ghosts=T("div",{class:"lucy-ted-ghosts","data-lucy-ted":"ghosts","aria-hidden":"true"}),this.startTag=T("button",{type:"button",class:"lucy-ted-tag","data-lucy-ted":"start","aria-label":"Start"},"Start"),this.endTag=T("button",{type:"button",class:"lucy-ted-tag","data-lucy-ted":"end","aria-label":"End"},"End"),re(this.startTag,"editor:start"),re(this.endTag,"editor:end"),this.hint=T("span",{class:"lucy-ted-hint","data-lucy-ted":"hint"},""),this.stage=T("div",{class:"lucy-ted-stage","data-lucy-ted":"stage",role:"group","aria-label":"Waveform"},this.wave,this.live,this.labels,this.ghosts,this.startTag,this.endTag,this.hint),this.over=T("canvas",{class:"lucy-ted-over","aria-hidden":"true"}),this.frame=T("div",{class:"lucy-ted-frame","data-lucy-ted":"frame"});const n=T("div",{class:"lucy-ted-strip","data-lucy-ted":"strip"},this.over,this.frame);re(n,"editor:overview"),this.zoomRow=T("div",{class:"lucy-ted-zoom",role:"group","aria-label":"Zoom"}),this.head=T("div",{class:"lucy-ted-head"}),this.controls=T("div",{class:"lucy-ted-ctl"}),this.foot=T("div",{class:"lucy-ted-foot"}),this.dialog=T("div",{class:"lucy-ted",role:"dialog","aria-modal":"true","aria-label":"Take","data-lucy-ted":"dialog",tabindex:"-1"},this.head,this.stage,T("div",{class:"lucy-ted-ov"},n,this.zoomRow),this.controls,this.foot),this.el=T("div",{class:"lucy-ted-scrim","data-lucy-ted":"scrim",hidden:""},this.dialog),this.el.addEventListener("pointerdown",a=>{a.target===this.el&&this.host.close()}),this.el.addEventListener("wheel",a=>{if(a.defaultPrevented)return;const o=this.dialog,i=o.contains(a.target),r=a.deltaY<0?o.scrollTop>0:o.scrollTop+o.clientHeight<o.scrollHeight-1;(!i||!r)&&a.preventDefault()},{passive:!1}),this.dialog.addEventListener("keydown",a=>this.key(a)),document.addEventListener("keydown",a=>{!this.isOpen||a.key!=="Escape"||this.dialog.contains(a.target)||(a.preventDefault(),a.stopPropagation(),this.host.close())},!0),this.wireStage(),this.wireStrip(n),this.wireTag(this.startTag,"start"),this.wireTag(this.endTag,"end");for(const a of[this.startTag,this.endTag])a.addEventListener("animationend",()=>a.removeAttribute("data-glow"));typeof ResizeObserver<"u"&&new ResizeObserver(()=>{this.waveKey="",this.paint()}).observe(this.stage)}el;isOpen=!1;dialog;stage;wave;live;over;frame;startTag;endTag;labels;ghosts;ghostOn=!1;glowAt=0;head;zoomRow;hint;controls;foot;zoom=1;view=0;drag=null;dragging=null;touches=new Map;raf=0;waveKey="";controlsKey="";colours=null;lastFocus=null;open(){if(!this.host.take())return!1;this.lastFocus=document.activeElement,this.isOpen=!0,this.el.hidden=!1,this.zoom=1,this.view=0,this.waveKey="",this.controlsKey="",this.sendMenu="closed",this.addMenu=!1,this.colours=null,this.drag=null,this.dragging=null,this.ghostOn=!1,this.glowAt=this.host.history?.()?.moved?.at??0,this.refresh(),document.documentElement.dataset.lucyTedOpen="",this.dialog.focus({preventScroll:!0}),this.intoView();const t=()=>{if(!this.isOpen)return;this.paintLive();const n=this.host.take();n&&this.host.snippets?.()?.queued!=null?this.updateSnippets(n.meta):n&&this.queuedShown&&this.updateSnippets(n.meta),this.queuedShown=this.host.snippets?.()?.queued!=null,this.raf=requestAnimationFrame(t)};return this.raf=requestAnimationFrame(t),!0}close(){this.isOpen&&(this.isOpen=!1,this.el.hidden=!0,delete document.documentElement.dataset.lucyTedOpen,cancelAnimationFrame(this.raf),this.lastFocus instanceof HTMLElement&&this.lastFocus.focus({preventScroll:!0}))}intoView(){const t=document.documentElement;if(!t.hasAttribute("data-nc-hosted"))return;const n=Number.parseFloat(getComputedStyle(t).getPropertyValue("--nc-host-height"));if(!Number.isFinite(n))return;let a=0;try{a=window.parent?.innerHeight??0}catch{a=0}const o=Number.parseFloat(getComputedStyle(this.el).paddingTop)*2||0,i=Math.min(this.dialog.scrollHeight+o,a||Number.POSITIVE_INFINITY);n+1>=i||t.scrollIntoView({block:"start",behavior:"instant"})}refresh(){if(!this.isOpen)return;const t=this.host.take();if(!t){this.host.close();return}this.renderHead(t.meta),this.renderZoom();const n=t.meta,a=JSON.stringify([n.id,Ve(n),n.normalize?.on??!1]);a!==this.controlsKey?(this.controlsKey=a,this.renderControls(n),this.renderFoot()):this.updateReadouts(n),this.updateUndo(),this.updateHint(n),this.paint()}updateHint(t){const n=Ve(t);this.hint.textContent=this.atSamples()?n==="off"?"One dot per sample · Drag Start or End to any sample":`One dot per sample · Start and End snap to the nearest ${n==="zero"?"zero crossing":Ro[n].toLowerCase()} · hold ⌘ to place freely`:n==="off"?"Drag Start or End anywhere · ⌘-scroll to zoom · ⌥-drag moves the region":n==="zero"?"Start and End snap to the nearest zero crossing · hold ⌘ to place freely · ⌥-drag moves the region":`Start and End snap to the ${Ro[n].toLowerCase()} · hold ⌘ to place freely · ⌥-drag moves the region`}queuedShown=!1;zeroCache=null;zeros(){const t=this.host.take();return t?.data.length?(this.zeroCache?.data!==t.data&&(this.zeroCache={data:t.data,finder:Rf(t.data,t.meta.sampleRate)}),this.zeroCache.finder):null}region(t){return this.dragging??G(t)}x(t,n){return(t-this.view)*this.zoom*n}f(t,n){return this.view+t/n/this.zoom}zoomMax(){const t=this.host.take(),n=this.stage.clientWidth||900;return Math.max(1,(t?.meta.frames??1)*Xx/n)}zoomLevels(){const t=this.zoomMax();return[...Yx.filter(n=>n<t*.999),t]}atSamples(){return this.zoom>=this.zoomMax()*.999}setView(t,n=this.zoom){this.zoom=$t(n,1,this.zoomMax()),this.view=$t(t,0,1-1/this.zoom),this.waveKey="";const a=this.zoomRow.contains(document.activeElement);this.renderZoom(),(a||document.activeElement===document.body)&&this.dialog.focus({preventScroll:!0});const o=this.host.take();o&&this.updateHint(o.meta),this.paint()}zoomAt(t,n){const a=this.stage.clientWidth||1,o=this.f(n,a),i=$t(this.zoom*t,1,this.zoomMax());this.setView(o-n/a/i,i)}zoomStep(t){const n=this.zoomLevels();let a=n.findIndex(r=>r>=this.zoom*(1-1e-6));a<0&&(a=n.length-1);const o=(n[a]??1)<=this.zoom*(1+1e-6),i=t>0?n[Math.min(n.length-1,a+(o?1:0))]:n[Math.max(0,a-1)];this.zoomAt((i??this.zoom)/this.zoom,(this.stage.clientWidth||1)/2)}zoomToRegion(){const t=this.host.take();if(!t)return;const n=this.region(t.meta),a=n.start/t.meta.frames,o=n.end/t.meta.frames,i=Math.max(1/this.zoomMax(),(o-a)*1.25),r=$t(1/i,1,this.zoomMax());this.setView((a+o)/2-.5/r,r)}wireStage(){const t=this.stage;t.addEventListener("pointerdown",a=>{if(a.target.closest(".lucy-ted-tag"))return;const o=this.host.take();if(!o)return;t.setPointerCapture(a.pointerId),this.touches.set(a.pointerId,a.clientX);const i=t.getBoundingClientRect(),r=i.width||1,l=a.clientX-i.left;if(this.touches.size===2){const[m,g]=[...this.touches.values()];this.drag={kind:"pinch",x0:((m??0)+(g??0))/2-i.left,start0:0,end0:0,view0:this.view,zoom0:this.zoom,dist0:Math.max(10,Math.abs((m??0)-(g??0)))};return}const c=this.region(o.meta),d=o.meta.frames,u=this.x(c.start/d,r),p=this.x(c.end/d,r),f={x0:a.clientX,start0:c.start,end0:c.end,view0:this.view};a.altKey&&l>u&&l<p?this.drag={kind:"move",...f}:Math.abs(l-u)<=Mo?this.drag={kind:"start",...f}:Math.abs(l-p)<=Mo?this.drag={kind:"end",...f}:this.drag={kind:"pan",...f},t.dataset.dragging=this.drag.kind}),t.addEventListener("pointermove",a=>{this.touches.has(a.pointerId)&&this.touches.set(a.pointerId,a.clientX);const o=this.drag,i=this.host.take();if(!o||!i){this.hover(a);return}const r=t.clientWidth||1;if(o.kind==="pinch"){const[c,d]=[...this.touches.values()],u=Math.max(10,Math.abs((c??0)-(d??0))),p=$t((o.zoom0??1)*(u/(o.dist0??u)),1,this.zoomMax()),f=o.view0+o.x0/r/(o.zoom0??1);this.setView(f-o.x0/r/p,p);return}const l=(a.clientX-o.x0)/r/this.zoom*i.meta.frames;o.kind==="pan"?this.setView(o.view0-(a.clientX-o.x0)/r/this.zoom):o.kind!=="frame"&&this.dragRegion(o.kind,o.start0,o.end0,l,i.meta,a.metaKey||a.ctrlKey)});const n=a=>{this.touches.delete(a.pointerId),this.land(),delete t.dataset.dragging};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("wheel",a=>{const o=t.getBoundingClientRect();if(a.ctrlKey||a.metaKey)a.preventDefault(),this.zoomAt(Math.exp(-a.deltaY*.01),a.clientX-o.left);else if(this.zoom>1&&(Math.abs(a.deltaX)>Math.abs(a.deltaY)||a.shiftKey)){a.preventDefault();const i=a.shiftKey&&!a.deltaX?a.deltaY:a.deltaX;this.setView(this.view+i/(o.width||1)/this.zoom)}},{passive:!1})}land(){const t=this.dragging,n=this.drag?.kind;this.drag=null,this.dragging=null,t&&(n==="start"||n==="end"||n==="move")&&this.host.setRegion(t,!0)}hover(t){const n=this.host.take();if(!n)return;const a=this.stage.getBoundingClientRect(),o=a.width||1,i=t.clientX-a.left,r=this.region(n.meta),l=Math.abs(i-this.x(r.start/n.meta.frames,o))<=Mo||Math.abs(i-this.x(r.end/n.meta.frames,o))<=Mo;this.stage.dataset.near=l?"true":"false"}dragRegion(t,n,a,o,i,r){const l=r?"off":Ve(i),c=l==="zero"?this.zeros():null,d=p=>Ll(i,p,l,c);let u;if(t==="move"&&c){const p=a-n,f=d($t(n+o,0,i.frames-p)),m=d($t(a+o,p,i.frames));if(m-f<Fn(i,l))return;u={start:Math.round(f),end:Math.round(m)}}else if(t==="move"){const p=a-n,f=$t(d(n+o),0,i.frames-p);u={start:Math.round(f),end:Math.round(f+p)}}else{const p={...i,region:{start:n,end:a}};if(u=an(p,t,d((t==="start"?n:a)+o),l),u.end-u.start<Fn(i,l))return}this.dragging=u,this.host.setRegion(u,!1),this.paint(),this.updateReadouts(i)}wireTag(t,n){t.addEventListener("pointerdown",o=>{const i=this.host.take();if(!i)return;o.stopPropagation(),t.setPointerCapture(o.pointerId);const r=this.region(i.meta);this.drag={kind:o.altKey?"move":n,x0:o.clientX,start0:r.start,end0:r.end,view0:this.view},this.stage.dataset.dragging=this.drag.kind}),t.addEventListener("pointermove",o=>{const i=this.drag,r=this.host.take();if(!i||!r||i.kind!==n&&i.kind!=="move")return;const l=this.stage.clientWidth||1;this.dragRegion(i.kind,i.start0,i.end0,(o.clientX-i.x0)/l/this.zoom*r.meta.frames,r.meta,o.metaKey||o.ctrlKey)});const a=()=>{this.land(),delete this.stage.dataset.dragging};t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a),t.addEventListener("keydown",o=>{const i=this.host.take();if(!i)return;const r=o.key==="ArrowLeft"?-1:o.key==="ArrowRight"?1:0;if(!r)return;o.preventDefault();const l=Ve(i.meta),c=l==="zero"?this.zeros():null;this.host.setRegion(ui(i.meta,n,r,l,o.shiftKey,c),!0,o.repeat?"held":"key")})}wireStrip(t){t.addEventListener("pointerdown",a=>{const o=t.getBoundingClientRect(),i=(a.clientX-o.left)/(o.width||1);t.setPointerCapture(a.pointerId),(i<this.view||i>this.view+1/this.zoom)&&this.setView(i-.5/this.zoom),this.drag={kind:"frame",x0:a.clientX,start0:0,end0:0,view0:this.view}}),t.addEventListener("pointermove",a=>{this.drag?.kind==="frame"&&this.setView(this.drag.view0+(a.clientX-this.drag.x0)/(t.clientWidth||1))});const n=()=>{this.drag?.kind==="frame"&&(this.drag=null)};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n)}key(t){if(t.target instanceof HTMLInputElement&&t.target.type==="text"&&t.key!=="Escape"){t.stopPropagation();return}t.key==="Escape"&&this.addMenu?(t.preventDefault(),this.addMenu=!1,this.renderFoot(),this.foot.querySelector('[data-lucy-ted="add"]')?.focus()):t.key==="Escape"&&this.sendMenu!=="closed"?(t.preventDefault(),this.sendMenu="closed",this.renderFoot(),this.foot.querySelector('[data-lucy-ted="send"]')?.focus()):t.key==="Escape"?(t.preventDefault(),this.host.close()):(t.metaKey||t.ctrlKey)&&!t.altKey&&t.key.toLowerCase()==="z"&&this.host.history&&!(t.target instanceof HTMLInputElement)?(t.preventDefault(),this.drag&&this.land(),t.shiftKey?this.host.redo?.():this.host.undo?.()):pu(t.code)!==null&&!t.metaKey&&!t.ctrlKey&&this.host.snippets&&!(t.target instanceof HTMLInputElement)?(t.preventDefault(),this.snippetClick(pu(t.code)??0,t)):(t.key==="="||t.key==="+")&&!t.metaKey&&!t.ctrlKey?(t.preventDefault(),this.zoomStep(1)):t.key==="-"&&!t.metaKey&&!t.ctrlKey&&(t.preventDefault(),this.zoomStep(-1)),t.stopPropagation()}renderHead(t){const n=T("button",{type:"button",class:"lucy-ted-x","aria-label":"Close"},"×");n.addEventListener("click",()=>this.host.close());const a=t.frames/t.sampleRate;this.head.replaceChildren(T("span",{class:"lucy-ted-brand"},"LUCY"),T("span",{class:"lucy-ted-take"},`Take ${t.id}`),T("span",{class:"lucy-ted-file","data-lucy-ted":"name"},ye(t)===`Take ${t.id}`?"":ye(t)),T("span",{class:"lucy-ted-meta"},`${t.bars} bar${t.bars===1?"":"s"} · ${a.toFixed(2)} s · ${Math.round(t.bpm)} BPM`),n)}renderZoom(){const t=(o,i,r,l="")=>{const c=T("button",{type:"button",class:`lucy-ted-zb ${l}`,"aria-label":i},o);return c.addEventListener("click",r),c},n=t("−","Zoom out",()=>this.zoomStep(-1),"lucy-ted-zsign"),a=t("+","Zoom in",()=>this.zoomStep(1),"lucy-ted-zsign");n.disabled=this.zoom<=1+1e-6,a.disabled=this.atSamples(),re(a,"editor:zoom-in"),this.zoomRow.replaceChildren(n,T("span",{class:"lucy-ted-zlevel","data-lucy-ted":"zoom"},this.atSamples()?"Samples":Jx(this.zoom)),a,T("i",{class:"lucy-ted-sep"}),t("Fit","Show the whole take",()=>this.setView(0,1)),t("Region","Zoom to the part that plays",()=>this.zoomToRegion()))}renderControls(t){const n=[],a=(g,b,h,y,v)=>{const w=T("span",{class:"lucy-ted-k"},b);re(w,g),n.push(w,T("div",{class:"lucy-ted-v","data-lucy-ted":v},h),T("div",{class:"lucy-ted-read","data-lucy-ted":`${v}-read`},y))},o=g=>T("div",{class:"lucy-ted-ticks",role:"radiogroup","aria-label":g}),i=(g,b,h,y)=>{const v=T("button",{type:"button",role:"radio",class:"lucy-ted-tick","aria-checked":String(b),"data-value":h},g);return v.addEventListener("click",y),v},r=Ve(t),l=o("Snap");for(const g of Mn)l.append(i(Ro[g],g===r,g,()=>this.host.setSnap(g)));a("editor:snap","Snap",l,this.regionWords(t),"snap");const c=T("div",{class:"lucy-ted-ms",role:"group","aria-label":"Region in ms"});this.msFields={};for(const[g,b,h,y]of[["start","Start","Start earlier","Start later"],["end","End","End earlier","End later"],["length","Length","Shorter","Longer"]]){const v=d0({label:`${b} in ms`,unit:"ms",size:g==="length"?7:9,less:h,more:y,id:`lucy-ted-${g}-ms`,onCommit:A=>this.typeMs(g,A),onNudge:(A,L,x)=>this.nudgeMs(g,A,L,x)});v.el.dataset.lucyTed=`${g}-ms`,re(v.less,`editor:${g}-less`),re(v.more,`editor:${g}-more`),re(v.input,`editor:${g}-ms`),this.msFields[g]=v;const w=T("span",{class:"lucy-ted-mk","aria-hidden":"true"},b);c.append(T("span",{class:"lucy-ted-msf"},w,v.el))}a("editor:region","Region",c,"","region");const d=T("input",{type:"range",class:"nc-range lucy-ted-xf",min:"0",max:String(Ar*100),step:"1",value:String(Math.round(Ie(t.crossfade)*100)),"aria-label":"Crossfade","data-lucy-ted":"crossfade"});re(d,"editor:crossfade"),d.addEventListener("input",()=>this.host.setCrossfade?.(Number(d.value)/100,!1)),d.addEventListener("change",()=>this.host.setCrossfade?.(Number(d.value)/100,!0)),this.xfInput=d;const u=T("div",{class:"lucy-ted-loop"},T("span",{class:"lucy-ted-mk","aria-hidden":"true"},"Crossfade"),d,T("span",{class:"lucy-ted-xfv","data-lucy-ted":"crossfade-pc"}),T("span",{class:"lucy-ted-xfms","data-lucy-ted":"crossfade-ms"}));if(this.host.setCrossfade&&a("editor:loop","Loop",u,"","loop"),this.host.snippets){const g=T("div",{class:"lucy-ted-snips",role:"group","aria-label":"Snippets"}),b=T("div",{class:"nc-snap-row lucy-ted-snip-row"});for(let y=0;y<ot;y++){const v=T("button",{type:"button",class:"nc-snap","data-lucy-snip":String(y),"data-filled":"false"},on(y));re(v,"editor:snippet"),v.addEventListener("click",w=>this.snippetClick(y,w)),b.append(T("div",{class:"nc-snap-wrap lucy-ted-snip"},v))}const h=T("button",{type:"button",class:"lucy-ted-snip-add","data-lucy-ted":"snip-add","aria-label":"Save Start–End as a snippet"},"+");re(h,"editor:snip-add"),h.addEventListener("click",()=>this.host.saveSnippet?.()),g.append(b,h),a("editor:snippets","Snippets",g,"","snippets"),n.push(T("div",{class:"lucy-ted-snip-msg","data-lucy-ted":"snip-msg",role:"status"}))}this.host.tune?.()&&this.renderTune(a),this.host.oscKeys&&(this.osc??=new gx(this.host.oscKeys),a("editor:osc","Play it",this.osc.el,"","osc"),this.oscRow=n.slice(-3)),this.host.sendTable&&(this.table??=new yx(g=>this.host.sendTable?.(g)),a("editor:table-send","Wavetable",this.table.el,"","table"),this.tableRow=n.slice(-3));const p=t.normalize?.on===!0,f=o("Normalize");f.append(i("On",p,"on",()=>this.host.setNormalize(!0)),i("Off",!p,"off",()=>this.host.setNormalize(!1))),a("editor:normalize","Normalize",f,this.normalizeWords(t),"normalize");const m=T("div",{class:"lucy-ted-ticks",role:"group","aria-label":"Timing"});for(const[g,b]of[[-1,"◀ Earlier"],[1,"Later ▶"]]){const h=T("button",{type:"button",class:"lucy-ted-tick","data-value":g<0?"earlier":"later"},b);h.addEventListener("click",y=>{const v=this.host.take();v&&this.host.setShift(Mf(v.meta.shiftMs??0,g,y.shiftKey))}),m.append(h)}a("editor:timing","Timing",m,this.host.timingWords(t),"timing"),this.controls.replaceChildren(...n),this.updateMicro(t),this.updateTune(),this.updateOsc()}osc=null;oscRow=[];table=null;tableRow=[];updateOsc(){const t=this.host.tableSend?.()??null;for(const a of this.tableRow)a.hidden=!t;if(t&&this.table?.update(t),!this.osc)return;const n=this.host.osc?.()??null;for(const a of this.oscRow)a.hidden=!n;n&&this.osc.update(n)}tuneSliders={};tuneKey="";renderTune(t){const n=(d,u,p)=>T(d,{class:p,"data-lucy-ted":u}),a=T("button",{type:"button",class:"lucy-ted-btn lucy-ted-pri","data-lucy-ted":"match"},"Match song");a.addEventListener("click",()=>this.host.match?.());const o=(d,u,p)=>{const f=T("input",{type:"range",class:"nc-range lucy-ted-tune-range",min:String(-p),max:String(p),step:"1","aria-label":u,"data-lucy-ted":`tune-${d}`});return re(f,`editor:tune-${d}`),f.addEventListener("input",()=>{const m=Number(this.tuneSliders.st?.value??0),g=Number(this.tuneSliders.ct?.value??0);this.host.setTune?.(m+g/100,!0)}),f.addEventListener("change",()=>this.host.tuneDone?.()),this.tuneSliders[d]=f,T("label",{class:"lucy-ted-tune-line"},T("span",{class:"lucy-ted-mk"},u),f,n("span",`tune-${d}-read`,"lucy-ted-xfv"))},i=T("button",{type:"button",class:"lucy-ted-quiet","data-lucy-ted":"tune-back"},"Back to as recorded");re(i,"editor:tune-back"),i.addEventListener("click",()=>this.host.setTune?.(0,!1));const r=d=>{const u=T("button",{type:"button",role:"radio",class:"lucy-ted-tick","data-lucy-ted":`natural-${d?"on":"off"}`},d?"On":"Off");return u.addEventListener("click",()=>this.host.setNatural?.(d)),u},l=T("div",{class:"lucy-ted-natural","data-lucy-ted":"natural"},T("span",{class:"lucy-ted-mk"},"Keep voice natural"),T("div",{class:"lucy-ted-ticks",role:"radiogroup","aria-label":"Keep voice natural"},r(!0),r(!1)));this.tuneKey="";const c=T("div",{class:"lucy-ted-tune"},T("div",{class:"lucy-ted-tune-note"},n("b","tune-note","lucy-ted-tune-name"),n("span","tune-detail","lucy-ted-tune-detail")),n("div","tune-more","lucy-ted-tune-more"),T("div",{class:"lucy-ted-tune-match"},a,T("span",{class:"lucy-ted-keys-row",role:"group","aria-label":"The key's notes","data-lucy-ted":"tune-notes"})),T("div",{class:"lucy-ted-tune-said","data-lucy-ted":"tune-said",role:"status"}),o("st","Semitones",Va),o("ct","Fine",Fr),l,T("div",{},i));t("editor:tune","Tune",c,"","tune")}updateTune(){const t=this.host.tune?.();if(!t)return;const n=u=>this.controls.querySelector(`[data-lucy-ted="${u}"]`),a=(u,p)=>{const f=n(u);f&&f.textContent!==p&&(f.textContent=p)};a("tune-note",t.words.note),a("tune-detail",t.words.detail),a("tune-more",t.words.more),a("tune-said",t.said),a("tune-read",t.key?`Song key ${t.key.name}${t.key.suggested?", suggested":""}`:""),a("tune-st-read",Br(t.semitones)),a("tune-ct-read",wf(t.cents));const o=n("match");o&&(o.hidden=!t.song,o.disabled=!t.clear,re(o,t.key?"editor:match":"editor:match-none"));const i=n("tune-back");i&&(i.disabled=!t.tuned);const r=n("natural");if(r){r.hidden=t.natural===null,re(r,t.tuned?"editor:natural":"editor:natural-off");for(const u of[!0,!1]){const p=n(`natural-${u?"on":"off"}`);p?.setAttribute("aria-checked",String(t.natural===u)),p&&(p.disabled=!t.tuned)}}for(const[u,p,f]of[["st",t.semitones,Va],["ct",t.cents,Fr]]){const m=this.tuneSliders[u];m&&(m.value!==String(p)&&(m.value=String(p)),m.style.setProperty("--lucy-ted-xf",`${(p+f)/(2*f)*100}%`),m.setAttribute("aria-valuetext",u==="st"?Br(p):`${p} cents`))}const l=JSON.stringify([t.notes,t.clear]),c=n("tune-notes");if(!c||l===this.tuneKey)return;this.tuneKey=l;const d=document.activeElement?.dataset?.note;c.replaceChildren(...t.notes.map(u=>{const p=T("button",{type:"button",class:"lucy-ted-btn lucy-ted-keynote","aria-pressed":String(u.on),"data-note":String(u.note)},u.name);return p.disabled=!t.clear,re(p,"editor:tune-note"),p.addEventListener("click",()=>this.host.tuneTo?.(u.note)),p})),d&&c.querySelector(`[data-note="${d}"]`)?.focus()}regionWords(t){const n=this.region(t),a=$e(t,n)?"under 1/16":qh(lt(t,n));return`Start ${Ke(t,n.start)} · End ${Ke(t,n.end)} · ${a}`}msFields={};xfInput=null;updateMicro(t){const n=this.region(t),a=t.sampleRate,o=f=>xo(Yn(f,a));this.msFields.start?.set(o(n.start)),this.msFields.end?.set(o(n.end)),this.msFields.length?.set(o(n.end-n.start));const i=(f,m)=>{const g=this.controls.querySelector(`[data-lucy-ted="${f}"]`);g&&g.textContent!==m&&(g.textContent=m)},r=n.end-n.start,l=Yn(r,a)<Ih,c=Wa(r,a,l?this.host.cycles?.(n):1),d=this.controls.querySelector('[data-lucy-ted="region-read"]');if(d&&d.dataset.text!==(c?.text??""))if(d.dataset.text=c?.text??"",c){const f=(c.text.split(" · ")[1]??"").slice(c.note.length+1);d.replaceChildren(T("b",{},`${c.hz.toFixed(1)} Hz`)," · ",T("b",{},c.note),` ${f}`)}else d.replaceChildren();const u=Ie(t.crossfade);this.xfInput&&document.activeElement!==this.xfInput&&(this.xfInput.value=String(Math.round(u*100)));const p=Number(this.xfInput?.value??u*100);this.xfInput?.style.setProperty("--lucy-ted-xf",`${p/(Ar*100)*100}%`),i("crossfade-pc",`${Math.round(p)}%`),i("crossfade-ms",`${xo(Yn(Sr(n,p/100),a))} ms`),this.xfInput?.setAttribute("aria-valuetext",`${Math.round(p)}%`),i("loop-read",gk(t,n))}typeMs(t,n){const a=this.host.take(),o=mk(n);if(!a||o===null){a&&this.updateMicro(a.meta);return}const i=Ve(a.meta);this.host.setRegion(vk(a.meta,t,o,i,i==="zero"?this.zeros():null),!0),this.updateMicro(this.host.take()?.meta??a.meta)}nudgeMs(t,n,a,o){const i=this.host.take();if(!i)return;const r=Ve(i.meta);this.host.setRegion(wk(i.meta,t,n,r,a,r==="zero"?this.zeros():null),!0,o?"held":"key")}normalizeWords(t){const n=t.normalize;return n?.on?`${Nl(n.gainDb)} to LUCY's level`:"plays as recorded"}updateReadouts(t){const n=(a,o)=>{const i=this.controls.querySelector(`[data-lucy-ted="${a}-read"]`);i&&i.textContent!==o&&(i.textContent=o)};n("snap",this.regionWords(t)),this.updateMicro(t),this.updateTune(),this.updateOsc(),n("normalize",this.normalizeWords(t)),n("timing",this.host.timingWords(t)),this.updateSnippets(t)}updateSnippets(t){const n=this.host.snippets?.();if(!n)return;const a=this.region(t),o=gi(n.slots),i=(p,f,m)=>{const g=m?"true":null;p.getAttribute(f)!==g&&(g?p.setAttribute(f,g):p.removeAttribute(f))};for(const p of this.controls.querySelectorAll("[data-lucy-snip]")){const f=Number(p.dataset.lucySnip),m=n.slots[f]??null;p.dataset.filled=String(!!m),re(p,m?"editor:snippet":"editor:snippet-empty");const g=n.recalled===f&&!!m;i(p,"data-active",g&&n.queued!==f),i(p,"data-edited",g&&n.queued!==f&&!Ga(m,a)),i(p,"data-queued",n.queued===f);const b=m?`${Ke(t,m.start)} to ${Ke(t,m.end)}`:"empty";p.setAttribute("aria-label",`Snippet ${on(f)}: ${b}`)}const r=n.recalled!==null?n.slots[n.recalled]??null:null;let l;if(!o)l="None yet · + saves Start–End";else if(n.recalled!==null&&r){const p=!Ga(r,a)&&n.queued!==n.recalled?" (moved)":"",f=n.queued===n.recalled?" · at the loop's end":"";l=`Snippet ${on(n.recalled)}${p}${f} · ${o} of ${ot} saved`}else l=`${o} of ${ot} saved`;const c=this.controls.querySelector('[data-lucy-ted="snippets-read"]');c&&c.textContent!==l&&(c.textContent=l);const d=this.controls.querySelector('[data-lucy-ted="snip-msg"]');d&&(d.textContent!==n.message&&(d.textContent=n.message),d.hidden=!n.message);const u=this.controls.querySelector('[data-lucy-ted="snip-add"]');u&&i(u,"data-full",o>=ot)}snippetClick(t,n){const a=this.host.snippets?.();a&&(n.altKey?this.host.clearSnippet?.(t):n.shiftKey||!a.slots[t]?this.host.storeSnippet?.(t):this.host.recallSnippet?.(t,a.queued===t))}sendMenu="closed";sendWhat="take";sendWhere="empty";addMenu=!1;addAt=0;addControl(){const t=this.host.add?.();if(!t||!this.host.addToSong)return null;const n=T("span",{class:"lucy-ted-send","data-lucy-ted":"add-box"}),a=T("button",{type:"button",class:"lucy-ted-btn lucy-ted-pri","data-lucy-ted":"add","aria-haspopup":"menu","aria-expanded":String(this.addMenu)},"Add to song",T("span",{class:"lucy-ted-dd","aria-hidden":"true"},"▾"));if(re(a,"editor:add"),a.disabled=t.busy,a.addEventListener("click",()=>{this.addMenu=!this.addMenu,this.sendMenu="closed",this.renderFoot()}),n.append(a),!this.addMenu)return n;this.addAt>=t.beats&&(this.addAt=0);const o=f=>{this.addMenu=!1,this.host.addToSong?.(f)},i=(f,m,g,b)=>{const h=T("button",{type:"button",role:"menuitem",class:"lucy-ted-add-item","data-lucy-ted":f},m,T("small",{"data-lucy-ted":`${f}-line`},g));return h.addEventListener("click",b),h},r=T("div",{class:"lucy-ted-menu",role:"menu","data-lucy-ted":"add-menu"});t.here||r.append(T("div",{class:"lucy-ted-mline","data-lucy-ted":"add-lupa"},"This adds LUPA too."));const l=i("add-loop",t.drone?"Hold it":"Loop it",t.drone?"One note, as long as the loop":t.loop??"Longer than LUPA's longest loop",()=>o({kind:"loop"}));l.disabled=!t.drone&&t.loop===null,r.append(l);const c=i("add-once","Play it once",t.once(this.addAt),()=>o({kind:"once",at:this.addAt})),d=(f,m,g,b,h)=>{const y=T("select",{class:"nc-select lucy-ted-add-at","aria-label":m,"data-lucy-ted":f});for(let v=0;v<g;v++)y.append(T("option",{value:String(v)},String(v+1)));return y.value=String(b),y.addEventListener("change",()=>{h(Number(y.value)),this.renderFoot()}),T("label",{},`${m} `,y)},u=Math.floor(this.addAt/t.beatsPerBar),p=this.addAt%t.beatsPerBar;return r.append(c,T("div",{class:"lucy-ted-add-where"},"From",d("add-bar","bar",Math.ceil(t.beats/t.beatsPerBar),u,f=>{this.addAt=f*t.beatsPerBar+p}),d("add-beat","beat",t.beatsPerBar,p,f=>{this.addAt=u*t.beatsPerBar+f}))),n.append(r),n}addSaid(){const t=this.host.add?.();if(!t?.said)return[];const n=(a,o,i)=>{const r=T("button",{type:"button",class:"lucy-ted-quiet","data-lucy-ted":a},o);return r.addEventListener("click",i),r};return[T("span",{class:"lucy-ted-added",role:"status"},T("span",{"data-lucy-ted":"added"},t.said),...t.undo?[n("add-undo","Undo",()=>this.host.undoAdd?.()),n("add-show","Show in LUPA",()=>this.host.showSong?.())]:[])]}sendChanged(){this.isOpen&&this.renderFoot()}sendControl(){const t=this.host.sendInfo?.();if(!t||!this.host.send)return null;const n=u=>{this.sendMenu="closed",this.host.send?.(u)},a=T("span",{class:"lucy-ted-send","data-lucy-ted":"send-box"});if(t.add){const u=T("button",{type:"button",class:"lucy-ted-quiet lucy-ted-sendbtn","data-lucy-ted":"send"},"Add a Sampler and send");return re(u,"editor:send-add"),u.disabled=t.busy,u.addEventListener("click",()=>n(null)),a.append(u),a}const o=T("button",{type:"button",class:"lucy-ted-quiet lucy-ted-sendbtn","data-lucy-ted":"send","aria-haspopup":"menu","aria-expanded":String(this.sendMenu!=="closed")},`Send to ${t.name}`,T("span",{class:"lucy-ted-dd","aria-hidden":"true"},"▾"));if(re(o,"editor:send"),o.disabled=t.busy,o.addEventListener("click",()=>{this.sendMenu=this.sendMenu==="closed"?"open":"closed",this.addMenu=!1,this.renderFoot()}),a.append(o),this.sendMenu==="closed")return a;const i=T("div",{class:"lucy-ted-menu",role:"menu","data-lucy-ted":"send-menu"});i.append(T("div",{class:"lucy-ted-mh"},`Sampler (${t.name})`));const r=this.host.snippets?.()?.slots??[],l=gi(r),c=!!t.batch&&!!this.host.sendSnippets&&l>0;this.sendWhat==="snips"&&!c&&(this.sendWhat="take");const d=(u,p,f,m,...g)=>{const b=T("button",{type:"button",role:"radio",class:"lucy-ted-tick","data-lucy-ted":u,"aria-checked":String(p)},f,...g);return b.addEventListener("click",()=>{m(),this.renderFoot()}),b};if(this.host.sendSnippets){const u=d("send-all",this.sendWhat==="snips","All snippets",()=>{this.sendWhat="snips"},T("span",{class:"lucy-ted-mcount"},String(l)));u.disabled=!c,t.batch?l?re(u,"editor:send-all"):re(u,"editor:send-all-none"):re(u,"editor:send-all-old");const p=d("send-one",this.sendWhat==="take","This take",()=>{this.sendWhat="take"});re(p,"editor:send-one"),i.append(T("div",{class:"lucy-ted-mticks",role:"radiogroup","aria-label":"What to send"},p,u),T("div",{class:"lucy-ted-mrule"}))}return this.sendWhat==="snips"?this.snippetsMenu(i,t,r):this.takeMenu(i,t,n),a.append(i),a}takeMenu(t,n,a){const o=T("button",{type:"button",role:"menuitem",class:"lucy-ted-mi","data-lucy-ted":"send-next"},"To the next empty pad",T("small",{},n.next?`Pad ${n.next}`:"none empty"));o.disabled=!n.next,o.addEventListener("click",()=>a(null));const i=T("button",{type:"button",role:"menuitem",class:"lucy-ted-mi","data-lucy-ted":"send-choose","aria-expanded":String(this.sendMenu==="pads")},"Choose a pad",T("small",{},this.sendMenu==="pads"?"▴":"▾"));if(i.addEventListener("click",()=>{this.sendMenu=this.sendMenu==="pads"?"open":"pads",this.renderFoot()}),t.append(o,i),this.sendMenu==="pads"){const r=T("div",{class:"lucy-ted-pads","data-lucy-ted":"send-pads"});for(const l of n.pads){const c=T("button",{type:"button",class:"lucy-ted-pad","data-lucy-ted":`send-pad-${l.id}`,"aria-label":`Pad ${l.id}${l.filled?", holds a sound (NYX asks before replacing it)":""}`,...l.filled?{"data-filled":""}:{},...l.id===n.next?{"data-next":""}:{}},l.id);c.addEventListener("click",()=>a(l.id)),r.append(c)}t.append(r)}}snippetsMenu(t,n,a){const o=this.host.take(),i=o?ye(o.meta):"Take",r=this.sendWhere,l=Df(a,n.pads,r),c=(g,b)=>{const h=T("button",{type:"button",role:"radio",class:"lucy-ted-tick","data-lucy-ted":`send-${g}`,"aria-checked":String(r===g)},b);return re(h,`editor:send-${g}`),h.addEventListener("click",()=>{this.sendWhere=g,this.renderFoot()}),h};t.append(T("div",{class:"lucy-ted-mticks lucy-ted-mticks-sub",role:"radiogroup","aria-label":"Where"},c("empty","Add to empty pads"),c("over","Overwrite from Pad 1")));const d=new Map(l.landings.map(g=>[g.pad,g])),u=T("div",{class:"lucy-ted-pv","data-lucy-ted":"send-preview"});for(const g of n.pads){const b=d.get(g.id),h=T("div",{class:"lucy-ted-pp","data-lucy-ted":`send-pv-${g.id}`,"data-nc-help":Ix(g,b,i,r),...g.filled?{"data-filled":""}:{},...b?{"data-to":"","data-key":b.key}:{},...b?.replaces?{"data-replaced":""}:{}},T("span",{class:"lucy-ted-pp-n"},g.id),...b?[T("span",{class:"lucy-ted-pp-k"},b.key)]:[]);u.append(h)}const p=T("div",{class:"lucy-ted-pv-key","aria-hidden":"true"},T("span",{},T("i",{class:"lucy-ted-sw","data-to":""}),T("b",{},"4")," snippet 4 lands here"),T("span",{},T("i",{class:"lucy-ted-sw","data-filled":""}),"holds a sound"),...r==="over"?[T("span",{},T("i",{class:"lucy-ted-dot"}),"replaced")]:[]),f=T("div",{class:"lucy-ted-mline","data-lucy-ted":"send-summary"});for(const g of qx(l,n.pads,r,n.name))f.append(g.bold?T("b",{},g.text):g.text);if(t.append(u,p,f),l.left.length){const g=T("div",{class:"lucy-ted-leftover","data-lucy-ted":"send-left"},T("span",{class:"lucy-ted-mono"},"Not sent"));for(const b of l.left)g.append(T("span",{class:"lucy-ted-ko","data-nc-help":`Snippet ${b}: no empty pad left`},b));t.append(g)}const m=T("button",{type:"button",class:"lucy-ted-msend","data-lucy-ted":"send-go"},Ox(l));m.disabled=!l.landings.length||n.busy,re(m,"editor:send-go"),m.addEventListener("click",()=>{this.sendMenu="closed",this.host.sendSnippets?.(r)}),t.append(T("div",{class:"lucy-ted-mfoot"},T("span",{class:"lucy-ted-mono"},_x(l,i)),m))}renderFoot(){const t=document.activeElement?.dataset?.lucyTed,n=t&&this.foot.contains(document.activeElement)?t:null;this.drawFoot(),n&&this.foot.querySelector(`[data-lucy-ted="${n}"]`)?.focus()}drawFoot(){const t=T("button",{type:"button",class:"lucy-ted-quiet","data-lucy-ted":"reset"},"Reset region");re(t,"editor:reset"),t.addEventListener("click",()=>{const c=this.host.take();c&&this.host.setRegion({start:0,end:c.meta.frames},!0)});const n=[];if(this.host.history){const c=(f,m,g,b)=>{const h=T("button",{type:"button",class:"lucy-ted-quiet lucy-ted-undo","data-lucy-ted":f,"aria-keyshortcuts":f==="undo"?vi?"Meta+Z":"Control+Z":vi?"Shift+Meta+Z":"Control+Shift+Z"},T("span",{class:"lucy-ted-glyph","aria-hidden":"true"},m),g,T("kbd",{class:"lucy-ted-keys","aria-hidden":"true"},b));return re(h,`editor:${f}`),h},d=c("undo","↶","Undo",Gx),u=c("redo","↷","Redo",Kx);d.addEventListener("click",()=>this.host.undo?.()),u.addEventListener("click",()=>this.host.redo?.());const p=f=>{this.ghostOn=f,this.paintGhosts()};d.addEventListener("pointerenter",()=>p(!0)),d.addEventListener("pointerleave",()=>p(document.activeElement===d)),d.addEventListener("focus",()=>p(!0)),d.addEventListener("blur",()=>p(!1)),n.push(d,u,T("i",{class:"lucy-ted-sep"}))}const a=T("span",{class:"lucy-ted-steps","data-lucy-ted":"undo-read",role:"status"}),o=this.host.playPos()!==null,i=T("button",{type:"button",class:"lucy-ted-play","data-lucy-ted":"play","aria-pressed":String(o)},o?"Stop":"Play take");re(i,"editor:play"),i.addEventListener("click",()=>this.host.play());const r=T("button",{type:"button",class:"lucy-ted-done","data-lucy-ted":"done"},"Done");r.addEventListener("click",()=>this.host.close());const l=this.host.sendWords?.()??"";this.foot.replaceChildren(...n,t,...this.host.history?[a]:[],T("span",{class:"lucy-ted-sp"}),...l?[T("span",{class:"lucy-ted-sent","data-lucy-ted":"sent"},l)]:[],...this.addSaid(),...[this.addControl(),this.sendControl()].filter(c=>c!==null),i,r),this.updateUndo()}updateUndo(){const t=this.host.history?.();if(!t)return;const n=this.foot.querySelector('[data-lucy-ted="undo"]'),a=this.foot.querySelector('[data-lucy-ted="redo"]');n&&n.setAttribute("aria-disabled",String(!t.undo)),a&&a.setAttribute("aria-disabled",String(!t.redo));const o=this.foot.querySelector('[data-lucy-ted="undo-read"]');if(o&&o.textContent!==t.words&&(o.textContent=t.words),t.moved&&t.moved.at!==this.glowAt){this.glowAt=t.moved.at;const i=t.moved.which==="both"?[this.startTag,this.endTag]:[t.moved.which==="start"?this.startTag:this.endTag];for(const r of[this.startTag,this.endTag])r.removeAttribute("data-glow");this.stage.offsetWidth;for(const r of i)r.setAttribute("data-glow","")}this.paintGhosts()}paintGhosts(){const t=this.host.take(),n=this.ghostOn?this.host.history?.()?.next??null:null;if(!t||!n){this.ghosts.firstChild&&this.ghosts.replaceChildren();return}const a=this.stage.clientWidth||1,o=Ii(n),i=[];o!=="end"&&i.push(["start","Start before"]),o!=="start"&&i.push(["end","End before"]),this.ghosts.replaceChildren(...i.map(([r,l])=>{const c=this.x(n.before[r]/t.meta.frames,a),d=T("div",{class:"lucy-ted-ghost","data-side":r==="start"?"l":"r","data-lucy-ghost":r,style:`left:${(c/a*100).toFixed(3)}%`},T("span",{class:"lucy-ted-ghost-tag"},l));return d.hidden=!(c>=-1&&c<=a+1),d}))}readColours(){if(this.colours)return this.colours;const t=getComputedStyle(this.dialog),n=a=>t.getPropertyValue(a).trim();return this.colours={top:n("--lucy-ted-stage-top"),mid:n("--lucy-ted-stage-mid"),bottom:n("--lucy-ted-stage-bottom"),slate:n("--lucy-ted-slate"),grid:n("--lucy-ted-grid"),bar:n("--lucy-ted-bar"),hi:n("--lucy-ted-violet-hi"),main:n("--lucy-ted-violet"),lo:n("--lucy-ted-violet-lo"),wash:n("--lucy-ted-wash"),marker:n("--lucy-ted-marker"),play:n("--lucy-ted-play"),label:n("--lucy-ted-label")},this.colours}fit(t){const n=t.clientWidth,a=t.clientHeight;if(!n||!a)return null;const o=Math.min(3,globalThis.devicePixelRatio||1);(t.width!==Math.round(n*o)||t.height!==Math.round(a*o))&&(t.width=Math.round(n*o),t.height=Math.round(a*o));const i=t.getContext("2d");return i?(i.setTransform(o,0,0,o,0,0),{ctx:i,w:n,h:a}):null}envelope(t,n,a,o){const i=new Float32Array(o),r=t.meta.frames;for(let l=0;l<o;l++){const c=Math.floor((n+(a-n)*l/o)*r),d=Math.max(c+1,Math.floor((n+(a-n)*(l+1)/o)*r)),u=Math.max(1,Math.floor((d-c)/48));let p=0;for(let f=Math.max(0,c);f<Math.min(r,d);f+=u)for(const m of t.data){const g=Math.abs(m[f]??0);g>p&&(p=g)}i[l]=p}return i}paint(){if(!this.isOpen)return;const t=this.host.take();if(!t)return;const n=this.region(t.meta),a=JSON.stringify([t.meta.id,t.meta.frames,t.meta.shiftMs??0,n.start,n.end,this.zoom,this.view,this.stage.clientWidth,this.stage.clientHeight,document.documentElement.dataset.theme??"",t.data.length,this.host.snippets?.()?.slots??null,this.host.snippets?.()?.recalled??null,t.meta.crossfade??0,Ve(t.meta)]);a!==this.waveKey&&(this.waveKey=a,this.colours=null,this.paintWave(t,n),this.paintStrip(t,n),this.ghostOn&&this.paintGhosts()),this.paintLive()}paintWave(t,n){const a=this.fit(this.wave);if(!a)return;const{ctx:o,w:i,h:r}=a,l=this.readColours(),c=t.meta,d=c.frames,u=c.sampleRate;o.clearRect(0,0,i,r);const p=o.createRadialGradient(i/2,0,0,i/2,0,Math.max(i,r)*1.1);p.addColorStop(0,l.top),p.addColorStop(.55,l.mid),p.addColorStop(1,l.bottom),o.fillStyle=p,o.fillRect(0,0,i,r);const f=Math.round(r*.14),m=f+(r-f)/2,g=(r-f)/2-6,b=this.view,h=1/this.zoom,y=this.zoom*i/d,v=rt(c)/d,w=[],A=v*this.zoom*i>i/2;if(v*this.zoom*i>6){const B=Math.max(0,Math.ceil(b/v)),O=Math.floor((b+h)/v);let I=Number.NEGATIVE_INFINITY;for(let Q=B;Q<=O&&Q-B<4e3;Q++){const K=this.x(Q*v,i),W=Q%ee===0;o.strokeStyle=W?l.bar:l.grid,o.lineWidth=1,o.beginPath(),o.moveTo(Math.round(K)+.5,W?f:f+(r-f)*.08),o.lineTo(Math.round(K)+.5,r),o.stroke(),!A&&W&&K-I>64&&(I=K,w.push(T("span",{class:"lucy-ted-bar",style:`left:${(K/i*100).toFixed(3)}%`},`bar ${Q/ee+1}`)))}}if(A){const B=y*u/1e3,O=e$.find(W=>W*B>=t$)??1e3,I=O<.1?2:O<1?1:0,Q=b*d*1e3/u,K=(b+h)*d*1e3/u;for(let W=Math.ceil(Q/O);W*O<=K&&W-Q/O<400;W++){const ie=W*O,H=Math.round(this.x(ie*u/1e3/d,i))+.5;o.strokeStyle=l.bar,o.lineWidth=1,o.beginPath(),o.moveTo(H,f),o.lineTo(H,r),o.stroke(),H<i-70&&w.push(T("span",{class:"lucy-ted-bar",style:`left:${(H/i*100).toFixed(3)}%`},`${ie.toFixed(I)} ms`))}}const L=this.x(n.start/d,i),x=this.x(n.end/d,i),k=x>0&&L<i;if(k&&x>L){const B=o.createLinearGradient(0,f,0,r);B.addColorStop(0,l.wash),B.addColorStop(1,"transparent"),o.fillStyle=B,o.fillRect(Math.max(0,L),f,Math.min(i,x)-Math.max(0,L),r-f)}const M=o.createLinearGradient(0,m-g,0,m+g);M.addColorStop(0,l.hi),M.addColorStop(.5,l.main),M.addColorStop(1,l.lo);const S=()=>{o.beginPath(),o.rect(Math.max(0,L),0,Math.max(0,Math.min(i,x)-Math.max(0,L)),r),o.clip()},N=Sr(n,Ie(c.crossfade));if(N>0&&(N*y>=8||x-L>=8)){const B=this.x((n.end-N)/d,i),O=this.x((n.start-N)/d,i);if(x-B>=3){o.fillStyle=l.marker,o.globalAlpha=.08,o.fillRect(B,f,x-B,r-f);const I=f+(r-f)*.15,Q=r-(r-f)*.3;o.strokeStyle=l.marker,o.lineWidth=1,o.globalAlpha=.7;for(const K of[Math.cos,Math.sin]){o.beginPath();for(let W=0;W<=40;W++){const ie=K(W/40*Math.PI/2),H=B+W/40*(x-B),te=Q-ie*(Q-I);W?o.lineTo(H,te):o.moveTo(H,te)}o.stroke()}if(o.setLineDash([3,3]),o.strokeStyle=l.label,o.globalAlpha=.6,o.strokeRect(Math.round(O)+.5,f+.5,Math.round(L-O),r-f-1),o.setLineDash([]),o.globalAlpha=1,x-B>=40){const K=Math.round(Ie(c.crossfade)*100);w.push(T("span",{class:"lucy-ted-bar lucy-ted-xf-tag","data-on":"true",style:`left:${((B+x)/2/i*100).toFixed(3)}%`},`Crossfade ${K}%`),T("span",{class:"lucy-ted-bar lucy-ted-xf-tag",style:`left:${((O+L)/2/i*100).toFixed(3)}%`},"fades in"))}}}if(d/(this.zoom*i)<=Zx){const B=te=>{let ne=0;for(const Je of t.data)ne+=Je[te]??0;return t.data.length?ne/t.data.length:0},O=Math.max(0,Math.floor(b*d)-1),I=Math.min(d-1,Math.ceil((b+h)*d)+1);let Q=0;for(let te=O;te<=I;te++)Q=Math.max(Q,Math.abs(B(te)));const K=.92/Math.max(Q,.05),W=te=>this.x(te/d,i),ie=te=>m-Math.max(-1,Math.min(1,B(te)*K))*g,H=new Path2D;for(let te=O;te<=I;te++)te===O?H.moveTo(W(te),ie(te)):H.lineTo(W(te),ie(te));if(o.strokeStyle=l.grid,o.lineWidth=1,o.beginPath(),o.moveTo(0,Math.round(m)+.5),o.lineTo(i,Math.round(m)+.5),o.stroke(),o.lineWidth=1.5,o.strokeStyle=l.slate,o.stroke(H),k&&(o.save(),S(),o.strokeStyle=M,o.lineWidth=2,o.shadowColor=l.main,o.shadowBlur=12,o.stroke(H),o.shadowBlur=0,o.stroke(H),o.restore()),y>=Qx){for(let ne=O;ne<=I;ne++){const Je=ne>=n.start&&ne<n.end;o.beginPath(),o.arc(W(ne),ie(ne),Je?3:2.5,0,Math.PI*2),o.fillStyle=Je?l.hi:l.slate,o.shadowColor=l.main,o.shadowBlur=Je?8:0,o.fill()}o.shadowBlur=0;const te=Ve(c)==="zero"?this.zeros():null;for(const ne of[n.start,n.end])!te||te.nearest(ne)!==ne||ne<O||ne>I||(o.strokeStyle=l.marker,o.lineWidth=1.5,o.beginPath(),o.arc(W(ne),ie(ne),7,0,Math.PI*2),o.stroke(),w.push(T("span",{class:"lucy-ted-bar lucy-ted-zc",style:`left:${(W(ne)/i*100).toFixed(3)}%; top:${((ie(ne)+12)/r*100).toFixed(2)}%`},`rising zero crossing · ${xo(Yn(ne,u))} ms`)))}}else{const B=Math.max(2,Math.round(i/2)),O=this.envelope(t,b,b+h,B);let I=0;for(const H of O)H>I&&(I=H);const Q=I>0?.92/Math.max(I,.05):1,K=(H,te)=>{const ne=new Path2D,Je=De=>De/B*i;ne.moveTo(Je(H),m);for(let De=H;De<=te;De++)ne.lineTo(Je(De),m-Math.min(1,(O[Math.min(B-1,De)]??0)*Q)*g);for(let De=te;De>=H;De--)ne.lineTo(Je(De),m+Math.min(1,(O[Math.min(B-1,De)]??0)*Q)*g);return ne.closePath(),ne};o.fillStyle=l.slate,o.fill(K(0,B-1));const W=$t(Math.floor(L/i*B),0,B-1),ie=$t(Math.ceil(x/i*B),0,B-1);if(k&&ie>=W){const H=K(Math.max(0,W-(ie===W?1:0)),Math.min(B-1,ie+(ie===W?1:0)));o.save(),o.beginPath();const te=x-L<2,ne=te?(L+x)/2-1:Math.max(0,L);o.rect(ne,0,te?2:Math.min(i,x)-Math.max(0,L),r),o.clip(),o.shadowColor=l.main,o.shadowBlur=14,o.globalAlpha=.55,o.fillStyle=M,o.fill(H),o.shadowBlur=0,o.globalAlpha=1,o.fill(H),o.restore()}}o.strokeStyle=l.marker,o.lineWidth=1.5;for(const B of[L,x])B>=-2&&B<=i+2&&(o.beginPath(),o.moveTo(B,f-4),o.lineTo(B,r),o.stroke());if(k&&x-L<6){const B=Math.round((L+x)/2)-9.5,O=f+30.5,I=19,Q=r-f-58;o.strokeStyle=l.marker,o.globalAlpha=.85,o.lineWidth=1,o.setLineDash([3,3]),o.beginPath(),o.roundRect(B,O,I,Q,2),o.stroke(),o.setLineDash([]),o.globalAlpha=1;const K=B+I+14<i-260,W=K?B+I:B;o.beginPath(),o.moveTo(W,Math.round(m)+.5),o.lineTo(W+(K?14:-14),Math.round(m)+.5),o.stroke();const ie=T("span",{class:"lucy-ted-callout","data-lucy-ted":"callout","data-side":K?"r":"l",style:`left:${((W+(K?14:-14))/i*100).toFixed(3)}%; top:${(m/r*100).toFixed(2)}%`},`Loop · ${xo(Yn(n.end-n.start,u))} ms `,T("small",{},"· ⌘-scroll or Region to zoom in"));w.push(ie)}const R=this.host.snippets?.();if(R){let B=0;for(const[O,I]of R.slots.entries()){if(!I)continue;const Q=this.x(I.start/d,i),K=this.x(I.end/d,i),W=B++%3,ie=2+W*Math.max(4,Math.floor((f-4)/3));if(K<0||Q>i)continue;const H=R.recalled===O;o.strokeStyle=H?l.marker:l.label,o.lineWidth=1,o.beginPath(),o.moveTo(Math.round(Q)+.5,ie+5),o.lineTo(Math.round(Q)+.5,ie+.5),o.lineTo(Math.round(K)-.5,ie+.5),o.lineTo(Math.round(K)-.5,ie+5),o.stroke(),w.push(T("span",{class:"lucy-ted-snip-tag","data-lane":String(W),...H?{"data-on":"true"}:{},style:`left:${(Math.max(0,Q)/i*100).toFixed(3)}%`},on(O)))}}this.labels.replaceChildren(...w);const V=(B,O,I)=>{B.hidden=!(O>=-1&&O<=i+1),B.style.left=`${(O/i*100).toFixed(3)}%`,B.dataset.side=I};V(this.startTag,L,"l"),V(this.endTag,x,"r"),this.startTag.setAttribute("aria-valuetext",`${(n.start/c.sampleRate).toFixed(2)} s, ${Ke(c,n.start)}`),this.endTag.setAttribute("aria-valuetext",`${(n.end/c.sampleRate).toFixed(2)} s, ${Ke(c,n.end)}`)}paintStrip(t,n){const a=this.fit(this.over);if(!a)return;const{ctx:o,w:i,h:r}=a,l=this.readColours();o.clearRect(0,0,i,r),o.fillStyle=l.bottom,o.fillRect(0,0,i,r);const c=Math.max(2,Math.round(i/3)),d=this.envelope(t,0,1,c);let u=0;for(const h of d)h>u&&(u=h);const p=u>0?1/u:1,f=n.start/t.meta.frames,m=n.end/t.meta.frames;for(let h=0;h<c;h++){const y=(h+.5)/c,v=Math.max(.08,(d[h]??0)*p)*(r/2-2);o.fillStyle=y>=f&&y<=m?l.main:l.slate,o.fillRect(h/c*i,r/2-v,Math.max(1,i/c-1),v*2)}(m-f)*i<3&&(o.fillStyle=l.hi,o.fillRect(Math.round(f*i),3,1.5,r-6));const g=i/this.zoom<9;this.frame.toggleAttribute("data-thin",g);const b=(this.view+.5/this.zoom)*100;this.frame.style.left=g?`calc(${b.toFixed(4)}% - var(--nc-ui-space-4))`:`${(this.view*100).toFixed(3)}%`,this.frame.style.width=g?"var(--nc-ui-space-8)":`${(100/this.zoom).toFixed(3)}%`}paintLive(){const t=this.fit(this.live);if(!t)return;const{ctx:n,w:a,h:o}=t;n.clearRect(0,0,a,o);const i=this.host.playPos();if(i!==null){const c=this.readColours(),d=Math.round(o*.14),u=this.x(i,a);n.strokeStyle=c.play,n.globalAlpha=.85,n.lineWidth=1,n.beginPath(),n.moveTo(u,d),n.lineTo(u,o),n.stroke(),n.globalAlpha=1}const r=this.foot.querySelector('[data-lucy-ted="play"]'),l=i!==null;r&&r.getAttribute("aria-pressed")!==String(l)&&(r.setAttribute("aria-pressed",String(l)),r.textContent=l?"Stop":"Play take")}}const a$=6,Hr=1024;function o$(e,t,n){return Math.max(1,Math.round(e*ee*60/Math.max(1,t)*n))}function Bf(e,t,n,a=a$){const o=G(e),i=Math.max(1,o.end-o.start),r=$e(e,o);if(r){const h=e.sampleRate,y=2**((e.tune?.st??0)/12),v=Math.max(1,Math.ceil(_h*h*y/i)),w=Math.round(v*i/y),A=e.tune?w:i,L=A*Math.max(1,Math.ceil(a*h/A));return{drone:r,sampleRate:h,rate:e.tune?v*i/w:1,period:A,frames:w,warm:L,offset:0,length:L+w+Hr,bpm:t}}const l=n,c=i/e.sampleRate,d=pk(e,o),u=t/e.bpm,p=d!==void 0?o$(d,t,l):Math.max(1,Math.round(c/u*l)),f=c/(p/l),m=Math.ceil(a*l),g=p>=m?Math.max(m,1):p*Math.ceil(m/p),b=(p-g%p)%p;return{drone:r,sampleRate:l,rate:f,period:p,frames:p,warm:g,offset:b/l*f%c,length:g+p+Hr,...d!==void 0?{bars:d}:{},bpm:t}}function i$(e,t){return e.map(n=>n.slice(t.warm,t.warm+t.frames))}function s$(e,t,n=Hr){let a=0;for(const o of e){const i=t.warm+t.frames,r=Math.min(n,o.length-i);for(let l=0;l<r;l++)a=Math.max(a,Math.abs((o[i+l]??0)-(o[t.warm+l]??0)))}return a}function r$(e,t){if(t!==1||e.length<2)return e.slice(0,Math.max(1,t));const[n,a]=e;if(!n||!a)return e;for(let o=0;o<n.length;o++)if(Math.abs((n[o]??0)-(a[o]??0))>1e-6)return e;return[n]}const Wl={knee:.6,ceiling:.944,range:4,points:8193};function l$(e,{knee:t,ceiling:n}=Wl){const a=Math.abs(e);if(a<=t)return e;const o=n-t;return Math.sign(e)*(t+o*Math.tanh((a-t)/o))}function c$({range:e,points:t}=Wl){const n=new Float32Array(t);for(let a=0;a<t;a++)n[a]=l$((2*a/(t-1)-1)*e);return n}function d$(e){const t=e.createGain();t.gain.value=1/Wl.range;const n=e.createWaveShaper();return n.curve=c$(),n.oversample="none",t.connect(n),{input:t,output:n}}const u$={main:null,notes:[]},p$=e=>69+12*Math.log2(e/440);function h$(e){const t=e.channels[0]?.length??0;return Number.isInteger(e.bars)&&e.bars>=1&&e.bars<=ci&&e.tempo>=20&&e.tempo<=300&&e.sampleRate>=8e3&&e.sampleRate<=192e3&&e.channels.length>=1&&e.channels.length<=2&&t>0&&e.channels.every(n=>n.length===t)}function f$(e,t){const n=typeof e=="number"&&Number.isFinite(e)?e:0,a=t>0?Math.min(12,-20*Math.log10(t)):0;return Math.max(-bi,Math.min(bi,n+a))}function m$(e,t,n,a=0){const o=t.channels.map(i=>new Float32Array(i));return{channels:o,meta:{id:e,bars:t.bars,bpm:t.tempo,sampleRate:t.sampleRate,channels:o.length,frames:o[0]?.length??0,created:n,saved:!1,name:t.name.trim().slice(0,ga)||`Take ${e}`,source:"lupa",...a?{levelDb:a}:{},normalize:{on:!1,gainDb:Yt(o,t.sampleRate)}}}}function g$(e){return e.includes("unavailable")?"unavailable":e.includes("full")?"full":"saved"}const Pf=e=>e.length<4?e.join(", "):`${e.slice(0,2).join(", ")} and ${e.length-2} more`;function b$(e,t){const n=t==="full"?". Kept until you reload: this browser's storage is full":t==="unavailable"?". Kept until you reload: this browser has no file storage here":"";return`From LUPA: ${Pf(e)}${n}`}function y$(e){return`Took out ${Pf(e)}`}async function _i(e,t,n){const a=Bf(e,n.bpm,n.contextRate),o=G(e),i=Ie(e.crossfade),r=$e(e,o),l=n.tuned&&!r?n.tuned:i>0||$e(e,o)?Pn(t,o,i,$e(e,o)):t.map(h=>h.slice(o.start,o.end)),c=new OfflineAudioContext({numberOfChannels:2,length:a.length,sampleRate:a.sampleRate}),d=new AudioBuffer({length:Math.max(1,l[0]?.length??1),numberOfChannels:Math.max(1,l.length),sampleRate:n.tuned&&!r?a.sampleRate:e.sampleRate});l.forEach((h,y)=>d.copyToChannel(h,y));const u=new AudioBufferSourceNode(c,{buffer:d,loop:!0}),p=!!n.tuned&&!r;u.playbackRate.value=p?1:a.rate;const f=new GainNode(c,{gain:n.flat?1:Lt(e)});if(n.dry)return u.connect(f).connect(c.destination),u.start(0,p?a.offset/a.rate:a.offset),xu(await c.startRendering(),a,e,!1);const m=lp(c,{...n.fxModuleUrl?{moduleUrl:n.fxModuleUrl}:{},bpm:n.bpm,slots:Sn.length,state:Di(n.fx)});await m.ready;const g=m.status==="ready";u.connect(f).connect(g?m.input:c.destination),g&&m.output.connect(c.destination),u.start(0,p?a.offset/a.rate:a.offset);const b=await c.startRendering();return m.dispose(),xu(b,a,e,g)}function xu(e,t,n,a){const o=Array.from({length:e.numberOfChannels},(i,r)=>e.getChannelData(r));return{channels:r$(i$(o,t),n.channels),sampleRate:t.sampleRate,...t.bars!==void 0?{bars:t.bars}:{},bpm:t.bpm,seam:s$(o,t),hacks:a}}const v$=32,w$=1.075,qf=.005,k$=.03,x$=(e,t)=>`${e} ${t}${e===1?"":"s"}`,$$=(e,t)=>{const n=e/t;return Number.isInteger(n)?n===1?"bar":`${n} bars`:e===1?"beat":`${e} beats`};function M$(e,t){const n=new Set([1,2]);for(let o=1;o*t.beatsPerBar<=t.beats;o++)n.add(o*t.beatsPerBar);const a=[...n].filter(o=>o<=t.beats&&Math.abs(t.beats/o-Math.round(t.beats/o))<1e-9).sort((o,i)=>o-i);for(let o=t.beats*2;o<=v$*t.beatsPerBar;o*=2)a.push(o);return a.find(o=>e<=o*w$)??null}function Of(e,t){const n=M$(e,t);if(n===null)return null;const a=`Every ${$$(n,t.beatsPerBar)}, in time`;return{beats:n,line:n>t.beats?`${a}. The song's loop becomes ${x$(n/t.beatsPerBar,"bar")}.`:a}}function If(e,t,n){const a=n.beats-t,o=e>a+.05;return{beats:o?a:e,line:o?"It stops where the loop comes around.":"Each time the loop comes around"}}function A$(e,t,n){const a=e[0]?.length??0;return Math.abs(a-t)<=4?e.map(o=>{const i=new Float32Array(t);i.set(o.subarray(0,t));for(let r=a;r<t;r++)i[r]=o[a-1]??0;return i}):_f(e,t,n)}function _f(e,t,n){return e.map(a=>{const o=new Float32Array(t),i=Math.min(a.length,t);o.set(a.subarray(0,i));const r=Math.min(Math.round(qf*n),i>>1);for(let l=0;l<r;l++)o[l]=(o[l]??0)*(l/r),o[i-1-l]=(o[i-1-l]??0)*(l/r);return o})}function S$(e,t,n){const a=n*t/e,o=Math.max(1,Math.round(a));return Math.abs(1200*Math.log2(o/a))<1?t*o/a:t}function E$(e){const t=e[0]?.length??0,n=a=>e.reduce((o,i)=>o+(i[a%t]??0),0);for(let a=0;a<t;a++)if(n(a)<=0&&n(a+1)>0)return a;return 0}const T$=(e,t)=>`${e} is in the song: pass ${t}.`;class L${worker=null;next=1;waiting=new Map;notes(t,n){return this.ask({kind:"notes",channels:t.map(a=>a.slice()),sampleRate:n},a=>a.kind==="notes"?a.channels:[])}render(t){return this.ask({kind:"render",render:t},()=>t.channels)}ask(t,n){this.worker??=this.start();const a=this.next++;return new Promise((o,i)=>{this.waiting.set(a,{ok:o,no:i}),this.worker?.postMessage({...t,id:a},n(t).map(r=>r.buffer))})}start(){const t=new Worker(new URL("/lucy/assets/tune-worker-COthFMsl.js",import.meta.url),{type:"module"});return t.onmessage=n=>{const a=this.waiting.get(n.data.id);this.waiting.delete(n.data.id),n.data.error!==void 0?a?.no(new Error(n.data.error)):a?.ok(n.data.got)},t.onerror=()=>{for(const n of this.waiting.values())n.no(new Error("Tune's worker stopped."));this.waiting.clear(),t.terminate(),this.worker===t&&(this.worker=null)},t}}const C$="LUCY Audio",Ct="lucy",We=no(),ma=.15,N$=.3,F$=.015,_=Kw(Ct,We),io=dx(_,We),$u=ux(io,D$(),_?.legacyCopy!==!1),Hf=io.state,$=ex(J1(Hf)),Ye=new Nf(io.files,{stamped:()=>U()});$u&&Ye.adopt(io.legacyFiles,$u);const U=()=>{nx(Hf,$),Tf($)},Mu=new Nf(`${io.files}-lupa`),le=new Cs({state:()=>$.lupa,save:U,sampleRate:()=>E?.sampleRate??48e3,now:()=>E?.currentTime??0,timeAt:e=>at(q().timeAt(e)),beatSeconds:()=>de(q().bpm),clockRuns:()=>q().running?null:dM(),roundTrip:()=>ro(),micOpen:()=>!!Se&&!!ve,openMic:async()=>{Ce()!=="mic"&&lo("mic");const e=await zt();return e&&ba(),e},inputChannels:()=>so,record:e=>ve?.port.postMessage({type:"record",queue:!0,...e}),cancel:e=>ve?.port.postMessage({type:"cancel",id:e}),storeVoice:(e,t)=>Mu.save(e,t),copyToTakes:(e,t,n)=>void hM(e,t,n),uncopyFromTakes:e=>void fM(e),loadVoice:async e=>{if(!await Te()||!E)return null;const t={id:e.id,channels:e.channels,frames:e.frames,...e.created?{created:e.created}:{},...e.print?{print:e.print}:{}},n=await Mu.load(t);if(n&&t.print&&e.print!==t.print&&(e.print=t.print,U()),!n?.length)return null;const a=new AudioBuffer({length:e.frames,numberOfChannels:n.length,sampleRate:e.sampleRate});return n.forEach((o,i)=>a.copyToChannel(o,i)),a},reversed:e=>{const t=new AudioBuffer({length:e.length,numberOfChannels:e.numberOfChannels,sampleRate:e.sampleRate});for(let n=0;n<e.numberOfChannels;n++){const a=t.getChannelData(n);a.set(e.getChannelData(n)),a.reverse()}return t},play:(e,t,n,a,o,i)=>{const r=E;if(!r||!ae)return{stop:()=>{}};const l=new GainNode(r,{gain:o}),c=new AudioBufferSourceNode(r,{buffer:e});if(i){const d=new GainNode(r,{gain:0});d.gain.setValueAtTime(i[0]?.gain??0,t);for(const u of i.slice(1))d.gain.linearRampToValueAtTime(u.gain,t+u.at);c.connect(d).connect(l).connect(ae.input)}else c.connect(l).connect(ae.input);return c.start(t,n,a),c.onended=()=>l.disconnect(),{stop:d=>{const u=Math.max(r.currentTime,d??r.currentTime);l.gain.setTargetAtTime(0,u,Cs.fadeSeconds/3);try{c.stop(u+Cs.fadeSeconds*3)}catch{}}}},report:e=>_?.notesOut?.(e)??!1,beatNow:()=>q().running?q().beatAt(he()):null,changed:()=>z()});$1(_,e=>le.message(e));const z$=Ye.highestOnDisk().then(e=>{e<$.nextId||($.nextId=e+1,U())});function D$(){try{return globalThis.localStorage??null}catch{return null}}let nt=!1,j={kind:"idle"},ra=!1,J="",Ka="",Gt=0,Po=0;const Nt=new ig({bpm:120,minBpm:40,maxBpm:240,timebase:"shared"});let E=null,cn=null;const R$=new mg({...Yw(),app:Gw(C$,We),version:"0.1.0",clock:Nt,capabilities:{prefersLeader:!1,canLead:!0,tempoRange:[40,240]},audio:()=>{const e=E?.state;return e==="running"?"running":e==="suspended"?"suspended":e?"none":"needs-gesture"},startGate:()=>cn?.whenSettled?.()??null}),at=e=>e+(cn?.offset??0),q=()=>Nt.transport,Ft=()=>q().running,jf=()=>!!_&&typeof Tl()?.record=="function",Ul=()=>typeof navigator.mediaDevices?.getDisplayMedia=="function",Ce=()=>$.source==="master"&&jf()?"master":$.source==="computer"&&Ul()?"computer":"mic",Xe=()=>Ft()&&!nt;let it=null,ve=null,mn=null,ae=null,wi=null,Se=null,jr=null,En="",_e=[],ze=null,so=1,Wf=!1,ki=null;function Te(){return ki??=(async()=>{_?(E=_.ctx,it=_.output,cn=_.mapper??new Sc(_.ctx)):(E=new AudioContext({latencyHint:"interactive"}),it=E.destination,cn=new Sc(E)),cn.start();const e=E;e.addEventListener("statechange",()=>{Vl&&e.state!=="running"&&document.visibilityState==="visible"&&e.resume().catch(()=>{})});try{await E.audioWorklet.addModule(fw)}catch{return J="Audio could not start (the recorder's worklet did not load). Reload to try again.",z(),!1}ve=new AudioWorkletNode(E,"lucy-capture",{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1],channelCount:2,channelCountMode:"explicit"}),ve.port.onmessage=a=>q$(a.data);const t=new GainNode(E,{gain:0});ve.connect(t).connect(it),ae=lp(E,{moduleUrl:Rh()??cp,bpm:q().bpm,slots:Sn.length,state:Di($.fx)}),wi=new GainNode(E,{gain:$.master});const n=d$(E);return ae.output.connect(wi).connect(n.input),n.output.connect(it),zb(ae,Nt,{toAudioTime:at,now:he}),ae.onChange(()=>{$.fx=ae?.getState(),U()}),mn=new GainNode(E,{gain:0}),mn.connect(ae.input),gn($.monitor),!0})(),ki}let Vl=!1;function Uf(){Vl=!0,Te().then(e=>{e&&E&&E.state!=="running"&&E.resume().catch(()=>{})})}for(const e of["pointerdown","touchstart","keydown"])addEventListener(e,Uf,{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{Vl&&document.visibilityState==="visible"&&Uf()});const Bs={echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1,channelCount:{ideal:2,min:1}};async function zt(){if(Se)return!0;if(!await Te()||!E||!ve||!mn)return!1;E.state!=="running"&&await E.resume().catch(()=>{});const e=$.input;let t=null,n=!1;try{if(e)try{t=await navigator.mediaDevices.getUserMedia({audio:{...Bs,deviceId:{exact:e.id}}})}catch(i){if(i?.name==="NotAllowedError")throw i;n=!0}if(t??=await navigator.mediaDevices.getUserMedia({audio:{...Bs}}),n&&e){await Ur();const i=_e.find(r=>r.label===e.label);if(i)try{const r=await navigator.mediaDevices.getUserMedia({audio:{...Bs,deviceId:{exact:i.id}}});for(const l of t.getTracks())l.stop();t=r,$.input={...i},U(),n=!1}catch{}}}catch{return J="No mic: allow the microphone for this site (and, in the Studio, for the page), then try again.",z(),!1}const o=t.getAudioTracks()[0]?.getSettings()??{};return so=Math.max(1,Math.min(2,o.channelCount??1)),Wf=!!(o.echoCancellation||o.noiseSuppression||o.autoGainControl),jr=t,En=o.deviceId??"",Se=E.createMediaStreamSource(t),Se.connect(mn),ba(),J=n&&e?"Not connected: using the default.":"",await Ur(),z(),!0}function Wr(){if(Se){try{Se.disconnect()}catch{}for(const e of jr?.getTracks()??[])e.stop();Se=null,jr=null,En=""}}async function Ur(){try{_e=(await navigator.mediaDevices?.enumerateDevices?.()??[]).filter(t=>t.kind==="audioinput"&&t.deviceId&&t.deviceId!=="default"&&t.label).map(t=>({id:t.deviceId,label:t.label.replace(/\s+/g," ").trim().slice(0,80)}))}catch{_e=[]}}async function B$(e){const t=_e.find(n=>n.id===e);$.input=t?{...t}:null,U(),j.kind!=="idle"&&Ce()==="mic"&&va(!1),Se?(Wr(),await zt()):z()}navigator.mediaDevices?.addEventListener?.("devicechange",()=>{(async()=>{await Ur();const e=$.input,t=!!En&&_e.some(n=>n.id===En);Se&&_e.length&&!t?(_e.find(n=>n.id===En)?.label??e?.label,Wr(),await zt(),J="Unplugged: using the default."):Se&&e&&En!==e.id&&_e.some(n=>n.id===e.id)&&(Wr(),await zt()),z()})()});async function Vf(){if(!Ul()||!await Te()||!E||!ve)return;E.state!=="running"&&await E.resume().catch(()=>{});let e;try{e=await navigator.mediaDevices.getDisplayMedia({video:!0,audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1,suppressLocalAudioPlayback:!1},systemAudio:"include",selfBrowserSurface:"exclude",surfaceSwitching:"include",preferCurrentTab:!1})}catch(l){J=l?.name==="NotAllowedError"?"Nothing shared.":"Can't share a tab or screen here.",z();return}const t=e.getVideoTracks()[0],n=(t?.getSettings?.()??{}).displaySurface,a=t?.label??"";for(const l of e.getVideoTracks())l.stop(),e.removeTrack(l);const o=e.getAudioTracks()[0];if(!o){J=n==="browser"?"No sound: tick Share tab audio.":"No sound: tick Share system audio.",z();return}xi(!1);const i=o.getSettings()??{},r=P$(n,a);ze={node:E.createMediaStreamSource(e),stream:e,label:r,channels:Math.max(1,Math.min(2,i.channelCount??2))},o.addEventListener("ended",()=>{ze?.stream===e&&(xi(!1),J="Sharing ended.",z())}),$.source!=="computer"&&lo("computer"),ba(),J="",z()}function P$(e,t){const n=t.replace(/^(web-contents-media-stream|window|screen):\/\/.*$/i,"").trim();return e==="monitor"?"Entire screen":e==="window"?n?`Window · ${n}`:"A window":e==="browser"?n?`Tab · ${n}`:"A tab":n||"Computer audio"}function xi(e=!0){if(ze){e&&j.kind!=="idle"&&Ce()==="computer"&&va(!1);try{ze.node.disconnect()}catch{}for(const t of ze.stream.getTracks())t.stop();ze=null}}function ba(){if(!ve)return;for(const t of[Se,ze?.node])try{t?.disconnect(ve)}catch{}(Ce()==="computer"?ze?.node:Ce()==="mic"?Se:null)?.connect(ve),Gt=0}function gn(e){$.monitor=e,U(),mn&&E&&mn.gain.setTargetAtTime(e&&!ra&&Ce()==="mic"?1:0,E.currentTime,.01),Po=0,z()}let Ht=null,Oa=null;function q$(e){if(e.type!=="level"&&le.owns(e.id)){le.capture(e);return}if(e.type==="level"&&typeof e.peak=="number"){Gt=e.peak,le.level(e.peak);const t=performance.now();$.monitor&&Se&&Gt>.97?(Po||=t,t-Po>1500&&(gn(!1),J="Monitor off: the input was feeding back. Use headphones, then turn Monitor on again.")):Po=0,pA();return}if(e.type==="chunk"&&e.id!==void 0&&e.channels){(!Ht||Ht.id!==e.id)&&(Ht={id:e.id,parts:[]}),Ht.parts.push(e.channels),ke?.id===e.id&&(ke.builder.add(e.channels),_n());return}if(e.type==="done"&&e.id!==void 0){const t=Ht?.id===e.id?Ht.parts:[];Ht=null;const n=O$(t);if(Oa&&e.id===lm){Oa(n),Oa=null;return}G$(e.id,n)}}function O$(e){const t=e[0]?.length??0,n=e.reduce((a,o)=>a+(o[0]?.length??0),0);return Array.from({length:t},(a,o)=>{const i=new Float32Array(n);let r=0;for(const l of e){const c=l[o];c&&(i.set(c,r),r+=c.length)}return i})}function I$(){const e=E;return ln(((e?.baseLatency??0)+(e?.outputLatency??0)+.01)*1e3)}function Gf(e){return K1(e,{roundTripMs:$.roundTripMs,nudgeMs:$.nudgeMs,estimateMs:I$()})}let yt=null;const _$=8e3;async function Hi(e,t){const n=$.takes.find(i=>i.id===e);if(!n)return;const a=Il(t);if((n.shiftMs??0)===a)return;n.shiftMs=a||void 0,U(),Ge.delete(e),Ze.delete(e);const o=kt(e);if(o){const i=await ji(n);kt(e)===o&&i&&(n.shiftMs??0)===a&&(o.buffer={id:e,audio:i},yn(o,!0))}z()}function H$(e){const t=$.takes.find(i=>i.id===e),n=t&&Gf(t);if(!t||!n)return;const a=t.shiftMs??0;yt&&window.clearTimeout(yt.timer);const o=ln(n.matchMs-a);yt={take:e,before:a,text:`Shifted ${_l(o).replace(/^[−+]/,"")} ${o<0?"earlier":"later"} to match this setup.`,timer:window.setTimeout(()=>{yt=null,z()},_$)},Hi(e,n.matchMs)}function j$(e){if(yt?.take!==e)return;const t=yt.before;window.clearTimeout(yt.timer),yt=null,Hi(e,t)}function W$(e){const t=$.takes.find(n=>n.id===e);t&&(t.timingNoteOff=!0,U(),z())}function ro(){const e=$.nudgeMs/1e3;if($.roundTripMs!==null)return $.roundTripMs/1e3+e;const t=E;return(t?.baseLatency??0)+(t?.outputLatency??0)+.01+e}async function U$(e,t){const n=performance.now()+t;for(;!e();){if(performance.now()>n)return!1;await new Promise(a=>setTimeout(a,20))}return!0}function On(){return le.busy||j.kind==="idle"&&!ge.busy&&le.jammingNow()}async function V$(){if(le.busy){le.cancel();return}le.voice.kind!=="saving"&&(Ce()!=="mic"&&(lo("mic"),J="A voice pass records from Input."),!(!await zt()||!ve)&&(ba(),le.ask()||(J="Lupa isn't playing now. Press Record again."),z()))}async function Kf(){if(On()){await V$();return}if(le.clear(),Ce()==="master"||ge.busy){await Z$();return}if(j.kind!=="idle"){ve?.port.postMessage({type:"cancel",id:j.id}),j={kind:"idle"},Ht=null,ke=null,zn(),z();return}const e=Ce()==="computer"?"computer":"mic";if(e==="computer"){if(!ze){J="Choose a tab or screen first.",z();return}if(!await Te()||!E||!ve)return}else if(!await zt()||!E||!ve)return;ba();const t=!q().running;if(q().running||(_&&hn()?.claim(Kt(Ct,We)),Nt.play({at:he()})),nt=!1,!await U$(()=>q().running,2e3)){J="The clock did not start.",z();return}const n=q(),a=ma/de(n.bpm),o=Math.max(0,n.beatAt(he())),i=$.countIn?zh(o,t,$.countIn,a):null,r=i?i.startBeat:mw(o,$.bars,a).startBeat,l=r+$.bars*ee,c=at(n.timeAt(r)),d=at(n.timeAt(l)),u=e==="computer"?0:ro();qo=e==="mic"?{ms:ln(u*1e3),estimate:$.roundTripMs===null}:null;const{startFrame:p,endFrame:f}=gw(c,d,u,E.sampleRate),m=$.nextId++;U();const g=e==="computer"?ze?.channels??2:so;ve.port.postMessage({type:"record",id:m,startFrame:p,endFrame:f,channels:g}),j={kind:"armed",id:m,from:e,startBeat:r,endBeat:l,...i?{countBeat:i.countBeat}:{}},ke={id:m,source:e,bars:$.bars,builder:new pi(f-p)},J="",zn(),z()}let qo=null;async function G$(e,t){if(j.kind==="idle"||j.id!==e||!E)return;const n=j.from;j={kind:"idle"},zn(),ke?.id===e&&(ke=null);const a=t[0]?.length??0;if(a===0){J="Nothing was recorded.",z();return}const o={id:e,bars:$.bars,bpm:q().bpm,sampleRate:E.sampleRate,channels:t.length,frames:a,created:new Date().toISOString(),saved:!1,source:n,normalize:{on:!0,gainDb:Yt(t,E.sampleRate)}};n==="mic"&&qo&&(o.tripMs=qo.ms,qo.estimate&&(o.tripEstimate=!0)),Ze.set(e,qn(t)),o.print=Tt(t),o.saved=await Ye.save(e,t),o.saved||(J="This take is kept until you reload: this browser has no file storage here."),$.takes.push(o),$.selected=e,nm(e,n),U(),await Be(e)}const ge=new nk({grab:Tl,running:()=>q().running,beatNow:()=>q().beatAt(he()),bpm:()=>q().bpm,contextTime:e=>at(q().timeAt(e)),sampleRate:()=>E?.sampleRate??48e3,leadBeats:()=>ma/de(q().bpm),bars:()=>$.bars,countIn:()=>$.countIn,now:()=>E?.currentTime??0,nextId:()=>{const e=$.nextId++;return U(),e},after:(e,t)=>{const n=setTimeout(t,e);return()=>clearTimeout(n)},done:e=>void J$(e),failed:e=>{J=Q$[e],ke=null,z()},changed:()=>{zn(),z()}});let vt=null;function Yf(){const e=ge.phase;return e.kind==="recording"&&e.countBeat<e.startBeat?e:j.kind!=="idle"&&j.countBeat!==void 0&&j.countBeat<j.startBeat?{id:j.id,countBeat:j.countBeat,startBeat:j.startBeat}:null}function zn(){Y$();const e=Yf();if(e&&vt?.id===e.id||(Gl(),!e||!E))return;const t=l=>at(q().timeAt(l)),n=t(e.startBeat),a=zw*de(q().bpm),o=Dw(e.countBeat,e.startBeat,t,E.currentTime,n,a),i=Cw($.cue)?o:[];vt={id:e.id,clicks:i.map(X$),times:i.map(l=>l.time),badge:!1};const r=Bh();if(r&&El($.cue)){const l=Array.from({length:e.startBeat-e.countBeat},(c,d)=>e.countBeat+d);r.show(Kt(Ct,We),{beats:l.map(t),accents:l.map(c=>c%ee===0),until:n}),vt.badge=!0}}let La=null,Ao=[];function K$(){const e=ge.phase;return e.kind==="recording"?{id:e.id,startBeat:e.startBeat,endBeat:e.startBeat+e.bars*ee}:j.kind!=="idle"?{id:j.id,startBeat:j.startBeat,endBeat:j.endBeat}:null}function Y$(){const e=_?.metronome,t=$.click&&e?K$():null;if(t&&La===t.id)return;for(const o of Ao)clearTimeout(o);if(Ao=[],La!==null&&e?.want(!1),La=null,!t||!e)return;La=t.id;const n=q(),a=o=>Math.max(0,(n.timeAt(o)-he())*1e3);Ao.push(setTimeout(()=>e.want(!0),a(t.startBeat-.5))),Ao.push(setTimeout(()=>e.want(!1),a(t.endBeat)+50))}function Gl(){if(vt){for(const e of vt.clicks)try{e.stop()}catch{}vt.badge&&Bh()?.clear(Kt(Ct,We)),vt=null}}const Au={accent:.25,beat:.14};function X$(e){const t=E,n=new OscillatorNode(t,{frequency:e.accent?1760:1175}),a=new GainNode(t,{gain:0}),o=e.accent?Au.accent:Au.beat;return a.gain.setValueAtTime(0,e.time),a.gain.linearRampToValueAtTime(o,e.time+.002),a.gain.exponentialRampToValueAtTime(5e-4,e.time+Do-.002),a.gain.linearRampToValueAtTime(0,e.time+Do),n.connect(a).connect(t.destination),n.start(e.time),n.stop(e.time+Do),n.onended=()=>a.disconnect(),n}addEventListener("pagehide",()=>{Gl(),La!==null&&_?.metronome?.want(!1)});function Dn(){const e=Yf();return e?Fw(q().beatAt(he()),e.countBeat,e.startBeat):null}const Q$={cancelled:"",stopped:"Music stopped: no take.",unavailable:"Reload the Studio to record its Master.",empty:"The Master take came back empty.",timeout:"Master take timed out: no take."};async function Z$(){if(ge.busy){ge.cancel(),ke=null,J="",z();return}!await Te()||!E||(J="",ge.arm())}async function J$(e){if(!E)return;if(ak(e.channels)<1e-4){J="The Master was silent: no take.",z();return}const t=e.channels.map(a=>new Float32Array(a)),n={id:e.id,bars:e.bars,bpm:e.bpm,sampleRate:E.sampleRate,channels:t.length,frames:t[0]?.length??0,created:new Date().toISOString(),saved:!1,name:`Master ${e.id}`,source:"master",normalize:{on:!0,gainDb:Yt(t,E.sampleRate)}};ke?.id===e.id&&(ke=null),Ze.set(e.id,qn(t)),n.print=Tt(t),n.saved=await Ye.save(e.id,t),J=n.saved?"":"This take is kept until you reload: this browser has no file storage here.",$.takes.push(n),$.selected=e.id,nm(e.id,"master"),In(),U(),await Be(e.id)}function eM(e){$.cue=e,U(),Gl(),zn(),z()}function lo(e){va(!1),e!=="mic"&&le.cancel(),$.source=e,J="",U(),gn($.monitor),ba(),e==="mic"&&!Se&&_e.length&&zt(),z()}function Rt(){try{return _?.sendAudio?_.audioReceivers?.()??[]:[]}catch{return[]}}let pe=null,dn=!1,Re=null;function Xf(e){return(e?.targets.find(t=>!t.filled)??e?.targets[0])?.id??""}function Qf(e=$.selected){const t=Rt()[0];!t||e===null||!$.takes.some(n=>n.id===e)||(pe={take:e,to:t.instance,target:Xf(t)},Re=null,z())}function In(){pe=null}async function Kl(){const e=pe,t=$.takes.find(l=>l.id===e?.take);if(!e||!t||!_?.sendAudio||dn)return;const n=await Qe(t),a=Rt().find(l=>l.instance===e.to),o=a?.brand??a?.name??"Sampler",i=`${a?.label??"Pad"} ${e.target}`;if(!n){Re={take:t.id,text:`${ye(t)} could not be read.`},z();return}dn=!0,z();let r;try{const l=await Yl(t,n);r=await _.sendAudio(e.to,{...Lf(t,l),name:ax(e.name,t)},e.target)}catch(l){r={ok:!1,reason:"error",message:l instanceof Error?l.message:String(l)}}dn=!1,pe=null,Re={take:t.id,text:r.ok?`Sent to ${o} · ${i}`:r.reason==="cancelled"?`Not sent: ${i} kept.`:`Not sent: ${r.message??r.reason}`},z()}const $i=()=>({buffer:null,source:null,handing:null,playing:null,playingFrom:0,playingBefore:null,fromStart:null,anchor:null,onceOver:null,snippetQueue:null,driftTimer:0,tuned:null,heard:null,playedIn:null});let Me=$i();const Ae=new Map,ct=()=>$.together?[...Ae.values()]:[Me],kt=e=>$.together?Ae.get(e)??null:Me.buffer?.id===e?Me:null,vn=()=>Xe()?ct().flatMap(e=>e.buffer&&e.onceOver!==e.buffer.id?e.buffer.id:[]):[],Ge=new Map,tM=4;let Vr=null;async function Yl(e,t){if(!await Te()||!E)throw new Error("LUCY's audio didn't start");const n=q().bpm;return Vr=await _i(e,t,{bpm:n,contextRate:E.sampleRate,tuned:await ya(e,t,n,E.sampleRate),fx:ae?.getState()??$.fx,fxModuleUrl:Rh()??cp}),Vr}const Xl=new L$,Ot=new Map,nM=60*48e3;function Zf(e,t,n){const a=G(e);return JSON.stringify([e.id,e.print??e.created,e.shiftMs??0,a.start,a.end,Ie(e.crossfade),e.tune,t,n])}async function ya(e,t,n,a){if(!e.tune||$e(e,G(e)))return null;const o=Zf(e,n,a),i=Ot.get(o);if(i)return Ot.delete(o),Ot.set(o,i),i;const r=Xl.render(P1(e,t,Bf(e,n,a).period,a));Ot.set(o,r);try{const l=await r;Ot.set(o,l);let c=0;for(const[d,u]of[...Ot].reverse())c+=Array.isArray(u)?u[0]?.length??0:0,c>nM&&d!==o&&Ot.delete(d);return l}catch(l){throw Ot.delete(o),l}}let Oo=null;const Su=new Set;function Eu(e,t,n){if(!E)return null;const a=q().bpm,o=Zf(t,a,E.sampleRate);if(e.tuned?.key===o)return e.tuned.loop;const i=Ot.get(o);if(Array.isArray(i))return e.tuned={key:o,loop:i},i;if(Oo||Su.has(o))return null;Oo=o;const r=Array.from({length:n.numberOfChannels},(l,c)=>n.getChannelData(c));return ya(t,r,a,E.sampleRate).then(l=>{l&&(e.tuned={key:o,loop:l})}).catch(()=>{Su.add(o),J="Tuning couldn't be done here. The take plays as it was.",z()}).finally(()=>{Oo=null,co(),Yi()}),null}async function aM(e){const t=E;if(!t||!je(e).some(a=>a?.tune))return;const n=await Qe(e);if(n){for(const a of je(e))if(a?.tune){const{tune:o,...i}=a;await ya({...e,region:i,tune:o},n,q().bpm,t.sampleRate).catch(()=>null)}}}async function Qe(e){const t=await Ye.load(e);return t&&e.shiftMs?G1(t,e.shiftMs,e.sampleRate):t}function ji(e){const t=Ge.get(e.id);if(t)return Ge.delete(e.id),Ge.set(e.id,t),t;const n=E,a=(async()=>{const o=await Qe(e);if(!o||!n)return null;const i=new AudioBuffer({length:e.frames,numberOfChannels:e.channels,sampleRate:e.sampleRate});return o.forEach((r,l)=>i.copyToChannel(r,l)),i})();for(Ge.set(e.id,a),a.then(o=>{!o&&Ge.get(e.id)===a&&Ge.delete(e.id)});Ge.size>tM;){const o=Ge.keys().next().value;if(o===void 0||o===Me.buffer?.id)break;Ge.delete(o)}return a}function oM(e){const t=$.takes.find(n=>n.id===e);t&&Te().then(n=>{n&&ji(t)})}const Jf=e=>e.once===!0&&!$e(e,G(e)),Io=.004;function Gr(e,t,n,a){const o=ae?.input??it;if(a===void 0||!E){n.connect(o);return}const i=new GainNode(E,{gain:1});i.gain.setValueAtTime(1,Math.max(E.currentTime,a-Io)),i.gain.linearRampToValueAtTime(0,Math.max(E.currentTime,a)),n.connect(i).connect(o),t.stop(a),t.addEventListener("ended",()=>{i.disconnect(),e.source?.node===t&&Ql(e)})}function Ql(e){const t=e.buffer?.id??null;e.source=null,e.playing=null,e.playingBefore=null,e.onceOver=t,Zl(),z()}function Zl(){if(!(!Xe()||j.kind!=="idle"||ge.busy)&&!ct().some(e=>!e.buffer||e.onceOver!==e.buffer.id)){for(const e of ct())e.anchor=null,e.onceOver=null;_?(nt=!0,hn()?.out?.(Kt(Ct,We))):Nt.stop({at:he()})}}const Ps=.02,iM=3e-4,Kr=.012,Yr=.02;async function Be(e){if(e!==$.selected&&In(),$.selected=e,U(),$.together){co(),z();return}const t=$.takes.find(o=>o.id===e),n=Me;if(!t||!E){n.buffer=null,yn(n,!0),z();return}const a=await ji(t);$.selected!==e||n!==Me||$.together||(a?n.buffer={id:t.id,audio:a}:(J=`Take ${t.id} could not be read.`,n.buffer=null),yn(n,!0),z())}function bn(){if(!$.together)return;const e=new Set($.takes.map(n=>n.id));$.on.some(n=>!e.has(n))&&($.on=$.on.filter(n=>e.has(n)),U());let t=!1;for(const n of[...Ae.keys()])$.on.includes(n)||(ec(n),t=!0);if(t&&Zl(),E)for(const n of $.on)Ae.has(n)||Jl(n)}const Tu=new WeakMap;function Jl(e){const t=Ae.get(e);if(t)return t.buffer?Promise.resolve(t):Tu.get(t)??Promise.resolve(null);const n=$i();Ae.set(e,n);const a=$.takes.find(i=>i.id===e),o=(async()=>{const i=a?await ji(a).catch(()=>null):null;return Ae.get(e)!==n?null:i?(n.buffer={id:e,audio:i},yn(n),z(),n):(a&&(J=`${ye(a)} could not be read.`),Ae.delete(e),$.on=$.on.filter(r=>r!==e),U(),Zl(),z(),null)})();return Tu.set(n,o),o}function ec(e){const t=Ae.get(e);t&&(Ae.delete(e),window.clearTimeout(t.driftTimer),E&&la(t,E.currentTime,!0),_?.song&&Bm(t).tick(null,Qr))}async function sM(e){if(vn().includes(e)){$.on=$.on.filter(i=>i!==e),U(),bn(),z();return}if(!await Te()||!E)return;const t=E;$.selected!==e&&In(),$.selected=e,Xe()?$.on.includes(e)||($.on=[...$.on,e]):$.on=[e],U(),bn();const n=Ft(),a=Ae.get(e);a&&(a.onceOver=null,a.fromStart=n?e:null),z();const[o]=await Promise.all([Jl(e),t.state==="running"?null:t.resume().catch(()=>{})]);!o||Ae.get(e)!==o||(Xe()?o.fromStart===e&&yn(o,!0):await Mi(),z())}function em(e){if($.together!==e){if(e){const t=Me.buffer?.id??null,n=t??$.selected;$.on=n===null?[]:[n],Ae.clear(),t!==null&&Ae.set(t,Me),Me=$i(),$.together=!0,U(),bn()}else{const t=vn(),n=$.selected!==null&&t.includes($.selected)?$.selected:t[0]??$.selected,a=n===null?void 0:Ae.get(n);n!==null&&Ae.delete(n);for(const o of[...Ae.keys()])ec(o);$.together=!1,$.on=[],$.selected=n,U(),a?.buffer?Me=a:(Me=$i(),Be(n))}z()}}function tm(e){$.starts!==e&&($.starts=e,U(),z())}function nm(e,t){!$.together||t==="master"&&vn().length||($.on=[...$.on.filter(n=>n!==e),e],U())}function la(e,t,n=!1){const a=Math.min(t??0,e.source?.ends??Number.POSITIVE_INFINITY);if(e.handing&&E){if(e.handing.until>Math.max(a,E.currentTime))try{e.handing.node.stop(a)}catch{}e.handing=null}if(e.source&&E&&(n||e.source.drone)){const o=Math.max(a,E.currentTime),i=e.source.gain.gain;i.cancelScheduledValues(o),i.setValueAtTime(e.source.level??i.value,o),i.linearRampToValueAtTime(0,o+Kr);try{e.source.node.stop(o+Kr)}catch{}e.source=null;return}if(e.source){try{e.source.node.stop(a)}catch{}E&&t!==void 0&&a>E.currentTime&&(e.handing={node:e.source.node,until:a}),e.source=null}}function co(e=!1){bn();for(const t of ct())yn(t,e)}function Wi(e,t=!1){const n=kt(e);n&&yn(n,t)}function yn(e,t=!1){const n=$.takes.find(I=>I.id===e.buffer?.id);if(n?.tune&&e.buffer&&E&&!Xe()&&!$e(n,G(n))&&Eu(e,n,e.buffer.audio),!E||!it||!e.buffer||!n||!Xe()){const I=q().stopTime;la(e,I!==null&&E?Math.max(at(I),E.currentTime):void 0),e.playing=null,e.playingBefore=null,e.onceOver=null;return}e.onceOver!==null&&e.onceOver!==n.id&&(e.onceOver=null);const a=q(),o=G(n),i=ma/de(a.bpm),r=a.beatAt(he()),l=$e(n,o),c=n.tune&&!l?Eu(e,n,e.buffer.audio):null;if(n.tune&&!l&&!c&&Oo)return;const d=e.fromStart===n.id;d&&(e.fromStart=null,e.anchor={id:n.id,beat:$w($.starts,r,de(a.bpm))}),e.anchor&&e.anchor.id!==n.id&&(e.anchor=null);const u=Jf(n),p=N$/de(a.bpm);if(u&&!e.anchor){if(e.onceOver===n.id)return;e.anchor={id:n.id,beat:vw(r,ee,i,p)}}const f=e.anchor?.beat??0;e.playingFrom=f;const m=u?f+lt(n,o):Number.POSITIVE_INFINITY;if(u&&!d&&r+i>=m){if(e.source&&r<m)return;la(e,E.currentTime,!0),Ql(e);return}const g=u?at(a.timeAt(m)):void 0,b=u?0:Ie(n.crossfade);if(l){rM(e,n,e.buffer.audio,o,b,f,r,d?0:i);return}const h=JSON.stringify([e.buffer.id,a.startTime,a.bpm,o.start,o.end,f,...u?["once"]:[]]),y=JSON.stringify([e.buffer.id,a.startTime,a.bpm,o.start,o.end,f,b,...u?["once"]:[],...c?[n.tune,n.shiftMs??0]:[]]);if(!t&&e.source?.stamp===y)return;if(e.source?.phase===h&&(c||e.source.tuned)&&e.playing&&e.playing.when<=E.currentTime){im(e,n,c,o,b,f,h,y,g);return}const v=!e.source||!!e.playing&&e.playing.when>E.currentTime,w=f===0&&v?Mw(r,F$/de(a.bpm),p):null,A=d||f-r>i?{startBeat:0,offsetBeats:0}:w!==null?{startBeat:w,offsetBeats:w%Math.max(1e-6,lt(n,o))}:Oh(r-f,lt(n,o),i),L=A.startBeat+f,x=A.offsetBeats,k=oa(Math.max(at(a.timeAt(L)),E.currentTime),E.sampleRate);if(la(e,k,!!e.source?.drone||d&&$.starts!=="bar"),c){const I=Lt(n),Q=new GainNode(E,{gain:I}),K=am(c,Q);K.start(k,oa(x*de(a.bpm),E.sampleRate)%tc(c)),Gr(e,K,Q,g),e.source={node:K,gain:Q,stamp:y,phase:h,tuned:!0,level:I,ends:g},(!e.playing||e.playing.when<=E.currentTime)&&(e.playingBefore=e.playing),e.playing=om(n,o,k,x*de(n.bpm),a.bpm),sm(e,n,c);return}const M=b>0?nc(n,e.buffer.audio,o,b,!1):null,S=new AudioBufferSourceNode(E,{buffer:M??e.buffer.audio,loop:!0}),N=o.start/n.sampleRate,R=o.end/n.sampleRate;M||(S.loopStart=N,S.loopEnd=R);const V=a.bpm/n.bpm;S.playbackRate.value=V;const B=new GainNode(E,{gain:Lt(n)});S.connect(B);const O=Math.min(R-N,oa(x*de(n.bpm),n.sampleRate));S.start(k,(M?0:N)+O),Gr(e,S,B,g),e.source={node:S,gain:B,stamp:y,phase:h,ends:g},(!e.playing||e.playing.when<=E.currentTime)&&(e.playingBefore=e.playing),e.playing={id:n.id,when:k,offset:O,start:N,length:R-N,duration:n.frames/n.sampleRate,rate:V}}const tc=e=>(e[0]?.length??1)/(E?.sampleRate??48e3);function am(e,t){const n=E,a=new AudioBuffer({length:e[0]?.length??1,numberOfChannels:e.length,sampleRate:n.sampleRate});e.forEach((i,r)=>a.copyToChannel(i,r));const o=new AudioBufferSourceNode(n,{buffer:a,loop:!0});return o.connect(t),o}function om(e,t,n,a,o){return{id:e.id,when:n,offset:a,start:t.start/e.sampleRate,length:(t.end-t.start)/e.sampleRate,duration:e.frames/e.sampleRate,rate:o/e.bpm}}function im(e,t,n,a,o,i,r,l,c){if(!E||!e.buffer||!e.source)return;const d=q(),u=oa(E.currentTime+Yr,E.sampleRate),p=Math.max(1e-6,lt(t,a)),m=((d.beatAt(u-(cn?.offset??0))-i)%p+p)%p,g=e.source,b=g.level??g.gain.gain.value;g.gain.gain.cancelScheduledValues(u),g.gain.gain.setValueAtTime(b,u),g.gain.gain.linearRampToValueAtTime(0,u+Ps);try{g.node.stop(u+Ps)}catch{}const h=Lt(t),y=new GainNode(E,{gain:0});y.gain.setValueAtTime(0,u),y.gain.linearRampToValueAtTime(h,u+Ps);let v;if(n)v=am(n,y),v.start(u,oa(m*de(d.bpm),E.sampleRate)%tc(n));else{const w=o>0?nc(t,e.buffer.audio,a,o,!1):null,A=w?0:a.start/t.sampleRate;v=new AudioBufferSourceNode(E,{buffer:w??e.buffer.audio,loop:!0}),w||(v.loopStart=A,v.loopEnd=a.end/t.sampleRate),v.playbackRate.value=d.bpm/t.bpm,v.connect(y),v.start(u,A+oa(m*de(t.bpm),t.sampleRate))}Gr(e,v,y,c),e.source={node:v,gain:y,stamp:l,phase:r,level:h,ends:c,...n?{tuned:!0}:{}},e.playingBefore=e.playing,e.playing=om(t,a,u,m*de(t.bpm),d.bpm),n&&sm(e,t,n)}function sm(e,t,n){window.clearTimeout(e.driftTimer);const a=G(t),o=tc(n),i=Math.abs(o-lt(t,a)*de(q().bpm));if(!E||i*E.sampleRate<1e-4)return;const r=e.source?.node;e.driftTimer=window.setTimeout(()=>{if(!e.source||e.source.node!==r||!e.source.phase||!e.playing)return;const l=e.anchor?.id===t.id?e.anchor.beat:0,{phase:c,stamp:d,ends:u}=e.source,p=u===void 0?Ie(t.crossfade):0;im(e,t,n,a,p,l,c,d,u)},iM/i*o*1e3)}function nc(e,t,n,a,o){const i=Array.from({length:t.numberOfChannels},(c,d)=>t.getChannelData(d));let r=Pn(i,n,a,o);o&&(r=Cl(r,Hh*e.sampleRate));const l=new AudioBuffer({length:Math.max(1,r[0]?.length??1),numberOfChannels:Math.max(1,r.length),sampleRate:t.sampleRate});return r.forEach((c,d)=>l.copyToChannel(c,d)),l}function rM(e,t,n,a,o,i,r,l){if(!E||!it)return;const c=JSON.stringify(["drone",t.id,a.start,a.end,o]),d=2**((t.tune?.st??0)/12);if(e.source?.stamp===c){e.source.node.playbackRate.setTargetAtTime(d,E.currentTime,.01);return}const u=!!e.source&&!!e.playing&&e.playing.when<=E.currentTime+Yr;let p=E.currentTime+Yr;if(!u){const b=q(),h=i-r>l?{startBeat:0}:Oh(r-i,ee,l);p=Math.max(at(b.timeAt(h.startBeat+i)),p)}la(e,p,!0);const f=new AudioBufferSourceNode(E,{buffer:nc(t,n,a,o,!0),loop:!0,playbackRate:d}),m=Lt(t),g=new GainNode(E,{gain:0});g.gain.setValueAtTime(0,p),g.gain.linearRampToValueAtTime(m,p+Kr),f.connect(g).connect(ae?.input??it),f.start(p),e.source={node:f,gain:g,stamp:c,drone:!0,level:m},(!e.playing||e.playing.when<=E.currentTime)&&(e.playingBefore=e.playing),e.playing={id:t.id,when:p,offset:0,start:a.start/t.sampleRate,length:(a.end-a.start)/t.sampleRate,duration:t.frames/t.sampleRate,rate:1}}function rm(){return E?yw(E,performance.timeOrigin+performance.now(),lM()):0}function lM(){try{if(_&&window.parent!==window)return window.parent.performance.timeOrigin}catch{}return performance.timeOrigin}function ac(e,t=rm()){const n=e.playing&&t>=e.playing.when?e.playing:e.playingBefore??null;if(!n||!e.source||t<n.when||!n.length)return{id:null,at:-1};const a=(((t-n.when)*n.rate+n.offset)%n.length+n.length)%n.length;return{id:n.id,at:(n.start+a)/n.duration}}const lm=0;async function cM(){if(ra||j.kind!=="idle"||ge.busy||!await zt()||!E||!ve||!it)return;ra=!0,gn($.monitor),J="Calibrating: speakers on, keep quiet for two seconds…",z();const e=E.sampleRate,t=E.currentTime+.3,n=[0,.5,1,1.5].map(d=>t+d),a=Math.round((t-.05)*e),o=Math.round((t+2.2)*e),i=new Promise(d=>{Oa=d,setTimeout(()=>d(null),4e3)});ve.port.postMessage({type:"record",id:lm,startFrame:a,endFrame:o,channels:1});for(const d of n){const u=new OscillatorNode(E,{frequency:2e3}),p=new GainNode(E,{gain:0});p.gain.setValueAtTime(.8,d),p.gain.setValueAtTime(0,d+.004),u.connect(p).connect(it),u.start(d),u.stop(d+.01)}const r=await i;Oa=null,ra=!1;const l=r?.[0],c=l?hw(l,n.map(d=>Math.round(d*e)-a),Math.round(.4*e)):null;c===null?J="Calibration didn't hear the clicks: turn the speakers up (no headphones), then try again.":($.roundTripMs=Math.round(c/e*1e4)/10,J=`Round trip ${$.roundTripMs} ms: takes are shifted by it.`,U()),gn($.monitor)}async function Mi(){for(const e of ct())e.anchor=null;if(await Te(),!Xe()&&$.selected===null&&$.takes.length&&await Be($.takes.at(-1)?.id??null),$.together&&!Xe()&&(!$.on.length&&$.selected!==null&&($.on=[$.selected],U()),bn(),await Promise.all($.on.map(Jl))),E&&E.state!=="running"&&await E.resume().catch(()=>{}),_&&Ft()){nt=!nt,co(!0),z(),nt&&hn()?.out?.(Kt(Ct,We));return}Ft()?Nt.stop({at:he()}):(nt=!1,_&&hn()?.claim(Kt(Ct,We)),Nt.play({at:he()}))}const cm=[];function dM(){return new Promise(e=>{cm.push(e),window.setTimeout(()=>e(q().running),2e3)})}let Lu=q().running;Nt.onChange(()=>{if(q().running)for(const t of cm.splice(0))t(!0);const e=q().running&&!Lu;if(e&&_&&(nt=!Xw(Ct,We)),Lu=q().running,!q().running){nt=!1;for(const t of ct())t.anchor=null,t.fromStart=null;j.kind!=="idle"&&(ve?.port.postMessage({type:"cancel"}),j={kind:"idle"})}Pm(),ge.clockChanged(e),co(),z()});hn()?.member?.(Kt(Ct,We),Xe);hn()?.onAll(()=>{if(nt){nt=!1;for(const e of ct())e.anchor=null;co(!0),z()}});async function oc(e=$.selected){const t=$.takes.find(r=>r.id===e);if(!t){J="No take to save yet: record one, or Load an audio file.",z();return}const n=await Qe(t);if(!n){J=`${ye(t)} is not in this browser: nothing to save.`,z();return}const a=t.tune?{channels:(await _i(t,n,{bpm:t.bpm,contextRate:t.sampleRate,fx:null,tuned:await ya(t,n,t.bpm,t.sampleRate),dry:!0,flat:!0})).channels,loops:!0}:yk(t,n),o=new Blob([ix(a.channels,t.sampleRate,a.loops)],{type:"audio/wav"}),i=document.createElement("a");i.href=URL.createObjectURL(o),i.download=`lucy${We>1?`-${We}`:""}-take-${t.id}-${Math.round(t.bpm)}bpm-${t.created.slice(0,10)}.wav`,i.hidden=!0,document.body.append(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(i.href),1e4)}async function Ai(e,t){const n=e.slice(0,Qn);if(!n.length||!await Te()||!E)return!1;const a=[],o=[];for(const u of n){let p;try{p=await E.decodeAudioData(await u.arrayBuffer())}catch{o.push(u.name);continue}const f=t?null:Ax(u.name),m=t?.bpm||(f??q().bpm),g=t&&E1(t.semitones,m,q().bpm),b=Lx(p.length,p.sampleRate,m),h=[];for(let L=0;L<Math.min(2,p.numberOfChannels);L++){const x=new Float32Array(b.frames);x.set(p.getChannelData(L).subarray(0,b.frames)),h.push(x)}const y=$.nextId++,v={id:y,bars:b.bars,bpm:m,sampleRate:p.sampleRate,channels:h.length,frames:b.frames,created:new Date().toISOString(),saved:!1,name:Mx(u.name),source:"file",snap:"bar",...b.region?{region:b.region}:{},...g?{tune:g}:{},normalize:{on:!0,gainDb:Yt(h,p.sampleRate)}};Ze.set(y,qn(h)),v.print=Tt(h),v.saved=await Ye.save(y,h),$.takes.push(v),U();const w=Cx(Math.min(p.length,b.frames),p.sampleRate),A=Cf({frames:b.frames,channels:h.length});a.push({id:y,bytes:A,line:Nx({fileName:u.name,id:y,seconds:w,fit:b,bpm:m,fromName:f!==null,saved:v.saved,bytes:A})}),_n()}const i=e.length>Qn?` ${e.length-Qn} more not loaded: ${Qn} at a time.`:"",r=o.length===1?Fx(o[0]):o.length?`Couldn't read ${o.join(", ")}: not audio files this browser can decode. A WAV or FLAC copy will load.`:"",l=a[0],c=a[a.length-1];return Ka=[a.length===1&&l?l.line:l&&c?[`${a.length} files are takes ${l.id} to ${c.id}.`,Tx(a)].filter(Boolean).join(" "):"",r].filter(Boolean).join(" ")+i,c&&j.kind==="idle"?await Be(c.id):z(),!!l&&!o.length}_?.pickerFiles?.({async file(e,t,n){return{ok:await Ai([new File([t],e)],n),message:Ka||`LUCY couldn't load ${e}.`}}});function uM(){va(!1),Ft()&&(_?(nt=!0,hn()?.out?.(Kt(Ct,We))):Nt.stop({at:he()}));for(const e of ct())la(e);ae?.clear({fadeMs:20}),gn(!1)}function dm(e){$.master=Math.min(1,Math.max(0,e)),U(),wi&&E&&wi.gain.setTargetAtTime($.master,E.currentTime,.01),Ya.value=String($.master),hc.textContent=`${Math.round($.master*100)}%`}async function pM(e){const t=rx($,e);va(!1),In();for(const n of[...Ae.keys()])ec(n);Object.assign($,t),Ze.clear(),Ge.clear(),Ye.forget(),He.clearAll(),Xt.clear(),Ia.clear(),jt?.toast.close("close"),J="",U(),!(ki&&!await ki)&&(ae?.setState($.fx),dm($.master),gn($.monitor),await Be($.selected))}function va(e=!0){ge.busy&&ge.cancel(),j.kind!=="idle"&&(ve?.port.postMessage({type:"cancel"}),j={kind:"idle"},Ht=null),ke=null,zn(),e&&z()}const un=new ox($,e=>(Ze.delete(e),Ye.remove(e)));async function um(e=$.selected){if(e!==null&&!kt(e)&&Ge.delete(e),e===null)return;const t=$.takes.find(a=>a.id===e),n=$.selected===e;!t||!un.delete(e)||(He.clear(e),Xt.delete(e),pe?.take===e&&In(),Re?.take===e&&(Re=null),U(),n?await Be($.takes.at(-1)?.id??null):(bn(),z()),kh({message:`Deleted ${ye(t)}`,actionLabel:"Undo",onAction:()=>{un.undo(e)&&(U(),$.selected===e?Be(e):z())},onClose:a=>{a!=="action"&&un.settle(e)}}))}async function hM(e,t,n){if($.takes.some(d=>d.fromVoice===e.id))return;const a=q().bpm,o=bw(t[0]?.length??0,e.sampleRate,a),i=t.slice(0,2).map(d=>{const u=new Float32Array(o.frames);return u.set(d.subarray(0,o.frames)),u}),r=$.nextId++,l={id:r,bars:o.bars,bpm:a,sampleRate:e.sampleRate,channels:i.length,frames:o.frames,created:new Date().toISOString(),saved:!1,name:`Voice pass ${n}`.slice(0,ga),source:"mic",normalize:{on:!0,gainDb:e.normalizeDb??Yt(i,e.sampleRate)},fromVoice:e.id},c=ro();c>0&&(l.tripMs=Math.round(c*1e3*10)/10),Ze.set(r,qn(i)),l.print=Tt(i),l.saved=await Ye.save(r,i),$.takes.push(l),U(),z()}async function fM(e){const t=$.takes.find(a=>a.fromVoice===e);if(!t)return;const n=$.selected===t.id;$.takes.splice($.takes.indexOf(t),1),Ze.delete(t.id),Ge.delete(t.id),Ye.remove(t.id),U(),n?await Be($.takes.at(-1)?.id??null):(bn(),z())}const Ia=new Map;let jt=null;function pm(e){const t=kh({...e,duration:864e5}),n=["pointermove","pointerdown","keydown"],a=()=>{for(const i of n)removeEventListener(i,a,!0);const o=()=>{t.el.matches(":hover, :focus-within")?setTimeout(o,1e3):t.close("timeout")};setTimeout(o,mM)};for(const o of n)addEventListener(o,a,!0);return t}const mM=12e3;async function gM(e){if(!e.takes.length||!e.takes.every(h$))return{ok:!1,message:"LUCY can't keep a take like that."};await z$;const t=new Date().toISOString(),n=f$(e.levelDb,$.master),a=[...e.takes].reverse().map(l=>m$($.nextId++,l,t,n));U();const o=[];for(const{meta:l,channels:c}of a){Ze.set(l.id,qn(c)),l.print=Tt(c);const d=await Ye.store(l.id,c);l.saved=d==="saved",o.push(d)}$.takes.push(...a.map(l=>l.meta)),U();const i=a.map(l=>({id:l.meta.id,name:ye(l.meta)})).reverse();Ia.set(e.id,a.map(l=>l.meta.id));const r=g$(o);return jt?.toast.close("close"),jt={id:e.id,toast:pm({message:b$(i.map(l=>l.name),r),actionLabel:"Undo",onAction:()=>void ic(e.id),onClose:()=>{jt?.id===e.id&&(jt=null)}})},z(),{ok:!0,takes:i,storage:r}}async function ic(e){const t=Ia.get(e);if(!t)return!1;Ia.delete(e),jt?.id===e&&jt.toast.close("close");const n=[],a=$.selected;for(const o of t){const i=$.takes.find(r=>r.id===o);!i||!un.delete(o)||(n.push({id:o,name:ye(i)}),He.clear(o),Xt.delete(o),Ge.delete(o),pe?.take===o&&In(),Re?.take===o&&(Re=null))}return n.length?(U(),a!==null&&$.selected===null?await Be(null):(bn(),z()),pm({message:y$(n.map(o=>o.name).reverse()),actionLabel:"Put back",onAction:()=>{[...n].reverse().filter(i=>un.undo(i.id)).length&&(Ia.set(e,t),U(),a!==null&&$.selected===a?Be(a):z())},onClose:o=>{if(o!=="action")for(const i of n)un.settle(i.id)}}),!0):!1}addEventListener("keydown",e=>{!jt||e.defaultPrevented||e.shiftKey||e.altKey||!(e.metaKey||e.ctrlKey)||e.key.toLowerCase()!=="z"||e.target?.closest?.("input, textarea, select, [contenteditable]")||(e.preventDefault(),ic(jt.id))});_?.print?.onTakes({keep:gM,undo:ic});function hm(e,t){const n=$.takes.find(a=>a.id===e);n&&(X1(n,t),U(),z())}function sc(e,t,n,a="move"){if(!n)return;const o=$.takes.find(i=>i.id===e);o&&(He.record(e,G(o),t,a),He.peek(e)&&Xt.delete(e),rc(o,t))}function rc(e,t){sk(e,t)?e.region=void 0:e.region={start:t.start,end:t.end},U(),Wi(e.id),z()}const He=new hx,Xt=new Map;function fm(e,t,n,a){n.tune&&(e.tune=n.tune[a],n.recall||mm(e,t)),rc(e,t)}function mm(e,t=G(e)){const n=dt.get(e.id),a=n===void 0?null:je(e)[n];n===void 0||!a||!Ga(a,t)||Ui(e,Ol(je(e),n,{...t,...e.tune?{tune:e.tune}:{}}))}function lc(e,t,n=!1){Si=null;const a=$.takes.find(r=>r.id===e);if(!a)return;const o=a.tune,i=T1(o,t,q().bpm,gm(a));Rr(o,i)||(o&&!i&&(a.natural=o.natural===!0),ym(a,o,i,n))}function gm(e){const t=F?.id===e.id?uo(e,F.data):null;return e.natural??L1(qi(e),t)}function bm(e,t){const n=$.takes.find(r=>r.id===e),a=n?.tune;if(!n||!a||a.natural===!0===t)return;const{st:o,bpm:i}=a;ym(n,a,{st:o,bpm:i,...t?{natural:!0}:{}},!1)}function ym(e,t,n,a){const{id:o}=e,i=G(e);He.record(o,i,i,a?"held":"move",void 0,{before:t,after:n}),Xt.delete(o),Dt=null,e.tune=n,mm(e),U(),Wi(o),z()}function cc(e){const t=$.takes.find(o=>o.id===e),n=t&&He.undo(e);if(!t||!n)return!1;let a=!1;if(n.recall){const o=kt(e);o?.snippetQueue&&fx(e,n,o.snippetQueue)&&(o.anchor=o.snippetQueue.before,o.snippetQueue=null,a=!0),n.recall.was===null?dt.delete(e):dt.set(e,n.recall.was)}return Dt=null,Xt.set(e,{text:Ff(t,n,"undo",a),which:Ii(n),at:performance.now()}),fm(t,n.before,n,"before"),!0}function dc(e){const t=$.takes.find(o=>o.id===e),n=t&&He.redo(e);if(!t||!n)return!1;Xt.set(e,{text:Ff(t,n,"redo"),which:Ii(n),at:performance.now()}),Dt=null;const a=n.recall?.slot;return a!==void 0&&Ga(je(t)[a],n.after)?Sm(e,a,!1,!1):(a!==void 0&&dt.set(e,a),fm(t,n.after,n,"after")),!0}async function uc(e,t){const n=$.takes.find(a=>a.id===e);if(n){if(n.normalize)n.normalize.on=t;else{const a=t?await Ye.load(n):null;if(t&&!a)return;n.normalize={on:t,gainDb:a?Yt(a,n.sampleRate):0}}U(),vm(n),z()}}function vm(e){const t=kt(e.id)?.source;!E||!t||(t.gain.gain.setTargetAtTime(Lt(e),E.currentTime,.01),t.level!==void 0&&(t.level=Lt(e)))}function wm(e,t,n){const a=$.takes.find(o=>o.id===e);a&&(a.trimDb=Ek(t)||void 0,vm(a),n&&(U(),po(),z()))}function km(e,t,n){const a=$.takes.find(i=>i.id===e);if(!a)return;const o=Ie(t);o?a.crossfade=o:a.crossfade=void 0,n&&U(),Wi(e),z()}function xm(e,t){const n=$.takes.find(o=>o.id===e);if(!n||n.once===!0===t)return;const a=kt(e);if(t&&a?.source&&!a.source.drone&&Xe()){const o=q(),i=a.anchor?.id===e?a.anchor.beat:0,r=Math.max(1e-6,lt(n,G(n))),l=ma/de(o.bpm);a.anchor={id:e,beat:Aw(o.beatAt(he())+l,i,r)}}n.once=t||void 0,U(),Wi(e),z()}function pc(e,t){const n=$.takes.find(a=>a.id===e);n&&(t==="beat"?n.snap=void 0:n.snap=t,U(),t==="zero"&&Em(n),z())}const dt=new Map;let Dt=null;function Ui(e,t){const n=j1(t);n?e.snippets=n:e.snippets=void 0,U()}let Si=null;const Gn=new Map;function uo(e,t){const n=G(e),a=n.end-n.start,o=Wa(a,e.sampleRate)&&Wa(a,e.sampleRate,Rn(e,t,n).cycles);if(o){const c=p$(o.hz);return{main:c,notes:[{pitch:c,seconds:1}]}}const i=JSON.stringify([e.id,e.print,e.shiftMs??0,n.start,n.end]),r=Gn.get(i);if(r)return r==="reading"?null:r;for(Gn.set(i,"reading");Gn.size>60;)Gn.delete(Gn.keys().next().value);const l=t.map(c=>c.subarray(n.start,n.end));return Xl.notes(l,e.sampleRate).catch(()=>u$).then(c=>{Gn.set(i,c),Yi()}),null}function $m(){const e=F&&$.takes.find(c=>c.id===F?.id);if(!e||!F)return null;const t=uo(e,F.data),n=$e(e,G(e)),a=Pi(e,q().bpm,n),o=_?.song?.info()??null,i=o?.key??null,r=t?.main??null,l=r===null?null:r+a;return{words:t?C1(t,a,i,n,n?QM(e,F.data):1):{note:"…",detail:"listening",more:""},...yf(e.tune?.st??0),tuned:!!e.tune,natural:n?null:e.tune?e.tune.natural===!0:gm(e),clear:r!==null,song:!!_?.song,key:i?{name:fi(i),suggested:o?.suggested===!0}:null,notes:i?D1(i).map(c=>({...c,on:l!==null&&(Math.round(l)%12+12)%12===c.note&&Math.abs(xf(l))<=bf})):[],said:Si?.id===e.id?Si.text:""}}function Mm(e,t){lc(e.id,(e.tune?.st??0)+t)}function bM(){const e=F&&$.takes.find(i=>i.id===F?.id);if(!e||!F)return;const t=i=>{Si={id:e.id,text:i},z()},n=_?.song?.info()?.key??null;if(!n){t(_?.song?.here()?"Set the song's key first: Key, in LUPA's top bar.":"There's no song yet: add LUPA to the Studio, then set its key.");return}const a=uo(e,F.data);if(!a)return;const o=N1(a,Pi(e,q().bpm,$e(e,G(e))),n);if(!o){t("No clear note to match. Tune it by ear with the sliders.");return}Mm(e,o.move),t(z1(o,a,n))}const Am=e=>({...G(e),...e.tune?{tune:e.tune}:{}});function yM(e){const t=$.takes.find(a=>a.id===e);if(!t)return;const n=_1(je(t),Am(t));n?(Dt=null,Ui(t,n.snippets),dt.set(e,n.slot)):Dt={id:e,text:H1},z()}function vM(e,t){const n=$.takes.find(a=>a.id===e);n&&(Dt=null,Ui(n,Ol(je(n),t,Am(n))),dt.set(e,t),z())}function wM(e,t){const n=$.takes.find(o=>o.id===e);if(!n)return;Dt=null,Ui(n,I1(je(n),t)),dt.get(e)===t&&dt.delete(e);const a=kt(e);a?.snippetQueue?.id===e&&a.snippetQueue.slot===t&&(a.snippetQueue=null),z()}function Sm(e,t,n=!1,a=!0){const o=$.takes.find(d=>d.id===e),i=o?je(o)[t]:null;if(!o||!i)return;Dt=null,a&&(He.record(e,G(o),i,"move",{slot:t,was:dt.get(e)??null},{before:o.tune,after:i.tune}),He.peek(e)&&Xt.delete(e));const r=kt(e),l=r?.snippetQueue?.id===e?r.snippetQueue:null,c=!!E&&r?.playing?.id===e&&!!r.source;if(r&&l&&(n||l.slot===t))if(r.snippetQueue=null,c){const d=q();r.anchor={id:e,beat:d.beatAt(he())+1.5*ma/de(d.bpm)}}else r.anchor=l.before;else if(r&&c&&E){const d=q(),u=d.beatAt(he()),p=ma/de(d.bpm),f=l?l.before:r.anchor,m=f?.id===e?f.beat:0,g=Math.max(1e-6,lt(o,G(o))),b=m+Math.ceil((u+p-m)/g-1e-9)*g;r.anchor={id:e,beat:b},r.snippetQueue={id:e,slot:t,when:at(d.timeAt(b)),before:f}}dt.set(e,t),o.tune=i.tune,rc(o,i)}function kM(e){const t=kt(e);return!t?.snippetQueue||t.snippetQueue.id!==e?null:!E||E.currentTime>=t.snippetQueue.when?(t.snippetQueue=null,null):t.snippetQueue.slot}const Ca=new Map;async function Em(e){const t=e.shiftMs??0,n=Ca.get(e.id);if(n&&n.shiftMs===t)return;Ca.set(e.id,{shiftMs:t,finder:null});const a=await Qe(e);Ca.get(e.id)?.shiftMs===t&&Ca.set(e.id,{shiftMs:t,finder:a?.length?Rf(a,e.sampleRate):null})}function xM(e){const t=$.takes.find(a=>a.id===e);if(!t)return null;const n=Ca.get(e);return!n||n.shiftMs!==(t.shiftMs??0)?(Em(t),null):n.finder}async function Vi(e){if($.together)return sM(e);if(vn().includes(e)){await Mi();return}if(!await Te()||!E)return;const t=E;Me.fromStart=Ft()?e:null,Me.onceOver=null,await Promise.all([t.state==="running"?null:t.resume().catch(()=>{}),$.selected!==e||Me.buffer?.id!==e?Be(e):null]),Xe()?Me.fromStart===e&&yn(Me,!0):await Mi()}const Z=(e,t={},...n)=>{const a=document.createElement(e);for(const[o,i]of Object.entries(t))a.setAttribute(o,i);return a.append(...n),a},Tm=document.getElementById("app");Tm.classList.add("nc","nc-page");Iv();Iw();const Gi=Z("header",{class:"nc-page-hd"},Z("div",{},Z("h1",{class:"nc-page-title"},Z("span",{style:"color: var(--nc-ui-instrument-lucy)"},"LUCY")," ",Z("span",{class:"nc-page-sep"},"/")," AUDIO ",Z("span",{class:"nc-page-sep"},"/")," ",Z("span",{class:"nc-mono"},String(We).padStart(2,"0"))),Z("p",{class:"nc-page-sub"},"A TRIKI instrument."))),Ya=Z("input",{type:"range",class:"nc-range",id:"lucy-master",min:"0",max:"1",step:"0.01",value:String($.master),"data-nc-id":"lucy-master"});Ya.addEventListener("input",()=>dm(Number(Ya.value)));const hc=Z("span",{class:"nc-readout","data-nc-readout":""});hc.textContent=`${Math.round($.master*100)}%`;const pn=Z("input",{type:"file",accept:vx});pn.multiple=!0;pn.hidden=!0;pn.addEventListener("change",()=>{const e=[...pn.files??[]];pn.value="",e.length&&Ai(e)});const Xr=(e,t)=>{const n=Z("button",{type:"button",class:"nc-page-action","data-lucy-action":e.toLowerCase()},e);return n.addEventListener("click",t),Y(`action:${e.toLowerCase()}`,n,n),n},Cu=Uv({panel:Z("div",{},Z("div",{class:"nc-field","data-nc-row":"","data-nc-slider":"",style:"width: calc(var(--nc-ui-space-64) * 3)"},Z("label",{class:"nc-label",for:"lucy-master"},"Master"),Ya,hc),Xr("Save",()=>void oc()),Xr("Load",()=>pn.click()))});Gi.append(Z("div",{class:"nc-page-actions"},Cu.panel,Xr("Panic",uM),Cu.button,pn));Y("page:title",Gi.querySelector(".nc-page-title"));Y("master",Gi.querySelector('label[for="lucy-master"]'),Ya);const fc=Z("div",{class:"nc-stack","data-nc-layout":"adjacent"});Tm.append(Gi,Z("main",{class:"nc-page-body"},fc));function $M(){const e=q(),t=ge.phase;if(t.kind==="waiting")return"Waiting for Master…";if(t.kind==="recording"){const o=e.beatAt(he()),i=Dn();if(i!==null)return`Count-in: ${i}`;if(o<t.startBeat)return"Waiting for Master…";const r=Math.floor((o-t.startBeat)/4)+1;return`Recording Master bar ${Math.min(r,t.bars)} of ${t.bars}`}if(j.kind!=="idle"){const o=e.beatAt(he()),i=Dn();if(i!==null)return`Count-in: ${i}`;if(o<j.startBeat){const l=Math.ceil((j.startBeat-o)/4);return`Armed: recording in ${l} bar${l===1?"":"s"}`}const r=Math.floor((o-j.startBeat)/4)+1;return`Recording bar ${Math.min(r,$.bars)} of ${$.bars}`}if(!Ft())return $.takes.length?$.together&&$.on.length>1?`Stopped · Play starts ${$.on.length} takes`:"Stopped":Ce()==="master"?"Record to take the Master":"Arm to record a take";if(nt)return"Sitting out";const n=vn();if(n.length>1)return`Playing ${n.length} takes`;const a=$.takes.find(o=>o.id===(n[0]??Me.buffer?.id));return a?`Playing ${ye(a)}`:"Playing (no take yet)"}function Lm(){if(On()){const e=le.voice.kind;return le.busy?"Cancel":e==="added"||e==="quiet"||e==="saving"?"Record another":"Record voice pass"}return MM()}function MM(){const e=ge.phase;return e.kind==="waiting"?"Armed":e.kind==="recording"?q().beatAt(he())<e.startBeat?"Armed":"Recording":j.kind==="armed"?"Armed":j.kind==="recording"?"Recording":"Record"}function AM(){const e=On(),t=!e&&(j.kind!=="idle"||ge.busy),n=$.lupa.thresholdDb;return{id:"transport",title:"Transport",controls:[{type:"button",id:"play",label:Xe()?"Stop":"Play",on:Xe(),onPress:()=>void Mi()},{type:"button",id:"arm",label:Lm(),on:t,ariaLabel:e?le.busy?"Cancel the voice pass":"Record a voice pass: Lupa's next whole loop from the mic":t?"Cancel the take":Ce()==="master"?"Record the Master from the next bar line the music plays":"Record a take from the next bar",onPress:()=>void Kf()},{type:"group",id:"mic",title:"Mic settings",collapse:"phone",controls:[{type:"slider",id:"mic-threshold",label:"Mic threshold",min:fn,max:ao,step:1,value:n,valueText:SM(n),onChange:a=>le.setThreshold(a)}]},{type:"choice",id:"bars",label:"Length (bars)",value:String($.bars),options:zo.map(a=>({value:String(a),label:`${a} bar${a===1?"":"s"}`})),onChange:a=>{$.bars=Number(a),U(),z()}},{type:"group",id:"count",title:"Count-in",collapse:"phone",summary:CM(),controls:[...FM(),...NM()]}]}}function SM(e){return`${e<0?"−":""}${Math.abs(e)} dB`}function qs(){const e=[{value:"mic",label:"Input"},...Ul()?[{value:"computer",label:"Computer audio"}]:[],...jf()?[{value:"master",label:"Master"}]:[]];return e.length<2?[]:[{type:"choice",id:"record-from",label:"Record from",value:Ce(),options:e,onChange:t=>lo(t==="master"?"master":t==="computer"?"computer":"mic")}]}function EM(){const e=$.input,t=_e.map(n=>({value:n.id,label:n.label}));return e&&!_e.some(n=>n.id===e.id)&&t.push({value:e.id,label:`${e.label} (not connected)`}),[{value:"default",label:"Default input"},...t]}const Ei=()=>J?[{type:"note",id:"notice",text:J}]:[];function TM(){return ze?[{type:"readout",id:"computer-source",label:"From",value:ze.label},{type:"canvas",id:"meter",label:"Level",paint:"meter",level:Math.min(1,Gt)},{type:"button",id:"stop-sharing",label:"Stop sharing",on:!1,onPress:()=>{xi(),J="",z()}},{type:"note",id:"rights-note",text:"Takes here: unknown rights."},...Ei()]:[{type:"label",id:"capture-label",text:"What to capture"},{type:"button",id:"share",label:"Pick tab or screen",on:!0,onPress:()=>void Vf()},{type:"note",id:"share-how",text:"Web page: pick its tab."},{type:"note",id:"share-how-app",text:"Another app: Entire screen."},{type:"note",id:"share-how-tick",text:"Then tick Share audio."},...Ei()]}function LM(){return Ce()==="master"?{id:"input",title:"Input",controls:[...qs(),{type:"note",id:"master-note",text:"Internal: no monitor, no nudge."},...Ei()]}:Ce()==="computer"?{id:"input",title:"Input",controls:[...qs(),...TM()]}:{id:"input",title:"Input",controls:[...qs(),..._e.length?[{type:"select",id:"input-device",label:"Input",value:$.input?.id??"default",options:EM(),onChange:e=>void B$(e)}]:[],Se?{type:"readout",id:"source",label:_e.length?"Format":"Input",value:`${so===2?"Stereo":"Mono"} · ${Math.round((E?.sampleRate??48e3)/100)/10} kHz`}:{type:"button",id:"allow",label:"Allow the mic",on:!1,onPress:()=>void zt()},...Se||_e.length?[]:[{type:"note",id:"inputs-after",text:"Then choose your input."}],{type:"canvas",id:"meter",label:"Level",paint:"meter",level:Math.min(1,Gt)},{type:"choice",id:"monitor",label:"Monitor",value:$.monitor?"on":"off",options:[{value:"off",label:"Monitor off"},{value:"on",label:"Monitor on"}],onChange:e=>gn(e==="on")},...Wf?[{type:"note",id:"processing",text:"Voice processing is on: takes may sound squashed."}]:[],...Ei(),{type:"group",id:"input-more",title:"Timing",collapse:"phone",summary:`Round trip ${Cm()} · Nudge ${Nm()}`,controls:[{type:"label",id:"timing-label",text:"Timing"},...tA().controls??[]]}]}}function CM(){const e=_?.metronome?` · click ${$.click?"on":"off"}`:"";if(!$.countIn)return`Count-in off${e}`;const t=$.cue==="sound"?"Click":$.cue==="visual"?"Number":"Both";return`Count-in ${$.countIn} · ${t}${e}`}function Cm(){return $.roundTripMs===null?`${Math.round(ro()*1e3)} ms (estimate)`:`${$.roundTripMs} ms`}function Nm(){return`${$.nudgeMs>0?"+":""}${$.nudgeMs} ms`}function NM(){return _?.metronome?[{type:"label",id:"click-label",text:"Click while recording"},{type:"choice",id:"click",label:"Click while recording",value:$.click?"on":"off",options:[{value:"off",label:"Off"},{value:"on",label:"On"}],onChange:e=>{$.click=e==="on",U(),zn(),z()}},{type:"note",id:"click-note",text:"Never in the take."}]:[]}function FM(){return[{type:"label",id:"count-in-label",text:"Count-in"},{type:"choice",id:"count-in",label:"Count-in",value:String($.countIn),options:[{value:"0",label:"Off"},{value:"4",label:"4 beats"},{value:"8",label:"8 beats"}],onChange:e=>{$.countIn=Number(e)===4?4:Number(e)===8?8:0,U(),z()}},...$.countIn?[{type:"label",id:"cue-label",text:"Count-in cue"},{type:"choice",id:"cue",label:"Cue",value:$.cue,options:[{value:"sound",label:"Click"},{value:"visual",label:"Number"},{value:"both",label:"Both"}],onChange:e=>eM(e==="sound"||e==="visual"?e:"both")}]:[]]}function zM(){return{id:"takes",title:"Takes",summary:$.takes.length?`${$.takes.length} take${$.takes.length===1?"":"s"}`:"No takes",status:Ka,controls:[]}}const Ze=new Map,Os=new Set;let Nu=Promise.resolve();function DM(e){Ze.has(e.id)||Os.has(e.id)||(Os.add(e.id),Nu=Nu.then(async()=>{const t=await Qe(e).catch(()=>null);Os.delete(e.id),!(!$.takes.includes(e)&&!un.held.includes(e.id))&&(Ze.set(e.id,t?qn(t):null),_n())}))}let ke=null,Is=!1;function Fm(){const e=q(),t=ge.phase;if(t.kind==="waiting")return"Waiting for Master…";if(t.kind==="recording"){const n=e.beatAt(he()),a=Dn();if(a!==null)return`Count-in · ${a}`;if(n<t.startBeat)return"Waiting for Master…";const o=Math.floor((n-t.startBeat)/ee)+1;return`Recording · bar ${Math.min(o,t.bars)} of ${t.bars}`}if(j.kind!=="idle"){const n=e.beatAt(he()),a=Dn();if(a!==null)return`Count-in · ${a}`;if(n<j.startBeat){const i=Math.ceil((j.startBeat-n)/ee);return`Armed · recording in ${i} bar${i===1?"":"s"}`}const o=Math.floor((n-j.startBeat)/ee)+1;return`Recording · bar ${Math.min(o,$.bars)} of ${$.bars}`}return""}function RM(){const e=ge.phase,t=Tl();if(!E||!t)return;if(e.kind==="waiting"){ke??={id:-1,source:"master",bars:$.bars,builder:new pi(0)};return}if(e.kind!=="recording"||((!ke||ke.id!==e.id)&&(ke={id:e.id,source:"master",bars:e.bars,builder:new pi(e.to-e.from)}),Is))return;const n=e.from+ke.builder.frames,a=Math.min(e.to,Math.floor(E.currentTime*E.sampleRate)-2048);if(a-n<4096)return;Is=!0;const o=ke;t.take("master",n,a).then(i=>{i&&ke===o&&(o.builder.add(i),_n())}).catch(()=>{}).finally(()=>{Is=!1})}function BM(){if(!(j.kind!=="idle"||ge.busy))return null;const t=ke?.bars??$.bars,n=ke?.builder;return{label:Fm(),count:El($.cue)?Dn():null,source:ge.busy?"master":j.kind!=="idle"?j.from:"mic",peaks:n&&n.totalFrames>0?n.peaks:null,filled:n?.filled??0,bars:Array.from({length:Math.max(0,t-1)},(a,o)=>(o+1)/t)}}function PM(){const e=Rt();for(const n of $.takes)DM(n);const t=e.find(n=>n.instance===pe?.to)??e[0];return{takes:[...$.takes].reverse(),selected:$.selected,playing:vn(),together:$.together,starts:$.starts,peaks:n=>Ze.get(n),canSend:e.length>0,sendName:e.length===1?e[0]?.name??"Sampler":"Sampler",picker:pe&&t?{take:pe.take,receivers:e,to:t.instance,target:pe.target,name:pe.name??"",defaultName:(()=>{const n=$.takes.find(a=>a.id===pe?.take);return n?ye(n):""})(),sending:dn}:null,sendNote:Re,timing:n=>Gf(n),timingDone:yt?{take:yt.take,text:yt.text}:null,live:BM(),hint:Ce()==="master"?"Record takes the Master on the next bar.":"Record takes the mic on the next bar.",tempo:_?"the Studio tempo":`${Math.round(q().bpm)} BPM`,drop:ca?{...ca,next:$.nextId,bpm:Math.round(q().bpm)}:null,undoSteps:n=>He.count(n).undo,now:Date.now()}}const Xa=new Rx({load:()=>pn.click(),select:e=>void Be(e),play:e=>void Vi(e),preload:e=>oM(e),rename:hm,openSend:e=>Qf(e),pickTo:e=>{const t=Rt().find(n=>n.instance===e);t&&pe&&(pe={...pe,to:t.instance,target:Xf(t)}),z()},pickTarget:e=>{pe&&(pe={...pe,target:e}),z()},pickName:e=>{pe&&(pe={...pe,name:e})},send:()=>void Kl(),cancelSend:()=>{dn||(In(),z())},download:e=>void oc(e),remove:e=>void um(e),setRegion:sc,undo:e=>cc(e),redo:e=>dc(e),setOnce:xm,setTogether:em,setStarts:tm,setTrim:wm,setSnap:pc,zeros:xM,setNormalize:(e,t)=>void uc(e,t),setShift:(e,t)=>void Hi(e,t),matchTiming:H$,dismissTiming:W$,undoTiming:j$,cancelRecording:()=>va(),openEditor:e=>void Om(e)});function _n(){Xa.render(PM())}let ca=null,Zn=0;function zm(e){const t=[...e.dataTransfer?.items??[]].map(a=>({kind:a.kind,type:a.type})),n=$x(t);return n==="none"?null:{kind:n,count:t.filter(a=>a.kind==="file").length}}function Ki(e){e?.kind===ca?.kind&&e?.count===ca?.count||(ca=e,_n())}document.addEventListener("dragenter",e=>{const t=zm(e);t&&(e.preventDefault(),Zn++,Ki(t))});document.addEventListener("dragover",e=>{const t=zm(e);t&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=t.kind==="other"?"none":"copy"),Ki(t))});document.addEventListener("dragleave",e=>{ca&&(Zn=Math.max(0,Zn-1),(Zn===0||!e.relatedTarget)&&(Zn=0,Ki(null)))});document.addEventListener("drop",e=>{const t=[...e.dataTransfer?.files??[]];if(!t.length)return;e.preventDefault(),Zn=0,Ki(null);const n=t.filter(bu),a=t.filter(o=>!bu(o));n.length?Ai(n).then(()=>{a.length&&(Ka=`${Ka} Not audio, so not loaded: ${a.map(o=>o.name).join(", ")}.`.trim(),z())}):Ai(t)});let F=null,Qa=0;const we=new n$({take:()=>{const e=F&&$.takes.find(t=>t.id===F?.id);return e&&F?{meta:e,data:F.data}:null},setRegion:(e,t,n)=>{F&&sc(F.id,e,t,n)},history:()=>{if(!F)return null;const e=He.count(F.id),t=Xt.get(F.id)??null;return{undo:e.undo,redo:e.redo,next:He.peek(F.id),words:t?.text??mx(e.undo),moved:t&&t.which!=="none"?{which:t.which,at:t.at}:null}},undo:()=>{F&&cc(F.id)},redo:()=>{F&&dc(F.id)},setSnap:e=>{F&&pc(F.id,e)},setCrossfade:(e,t)=>{F&&km(F.id,e,t)},setNormalize:e=>{F&&uc(F.id,e)},setShift:e=>{F&&Hi(F.id,e)},play:()=>{F&&Vi(F.id)},playPos:()=>{const e=F&&kt(F.id);if(!e)return null;const t=ac(e);return F&&t.id===F.id&&t.at>=0?t.at:null},timingWords:e=>`${_l(e.shiftMs??0)}${e.tripMs?` · ${XM(e.tripMs)} round trip taken off when recorded`:""}`,close:()=>Im(),sendInfo:()=>qM(),send:e=>void IM(e),sendSnippets:e=>void _M(e),sendWords:()=>F&&Re?.take===F.id?Re.text:"",snippets:()=>{const e=F&&$.takes.find(t=>t.id===F?.id);return e?{slots:je(e),recalled:dt.get(e.id)??null,queued:kM(e.id),message:Dt?.id===e.id?Dt.text:""}:null},saveSnippet:()=>{F&&yM(F.id)},storeSnippet:e=>{F&&vM(F.id,e)},clearSnippet:e=>{F&&wM(F.id,e)},recallSnippet:(e,t)=>{F&&Sm(F.id,e,t)},tune:()=>$m(),setTune:(e,t)=>{F&&lc(F.id,e,t)},setNatural:e=>{F&&bm(F.id,e)},tuneDone:()=>{F&&He.close(F.id)},match:()=>bM(),tuneTo:e=>{const t=F&&$.takes.find(o=>o.id===F?.id),n=t&&F&&uo(t,F.data);if(!t||!n)return;const a=F1(n,Pi(t,q().bpm,$e(t,G(t))),e);a!==null&&Mm(t,a)},osc:()=>Hm(),oscKeys:{press:(e,t,n)=>Ti(e,t,n),release:e=>bt.release(e),octave:e=>_m(Za+e),send:e=>void Zr(e)},tableSend:()=>bc(),sendTable:e=>void Zr(e,!0),cycles:e=>{const t=F&&$.takes.find(n=>n.id===F?.id);return t&&F?Rn(t,F.data,e).cycles:1},add:()=>jM(),addToSong:e=>void qm(e),undoAdd:()=>YM(),showSong:()=>_?.song?.show()});document.body.append(we.el);let Wt=!1;function qM(){if(!_?.sendAudio)return null;const e=Rt()[0];if(!e)return _.addInstrument?{name:"NYX",pads:[],next:"",add:!0,busy:Wt}:null;const t=e.targets.find(n=>!n.filled);return{name:e.brand??e.name,pads:e.targets.map(n=>({id:n.id,filled:!!n.filled,name:jx(n.name)})),next:t?.id??"",add:!1,busy:Wt||dn,batch:!!e.batch&&!!_.sendAudioBatch}}async function OM(e,t=2e4){const n=performance.now()+t;for(;performance.now()<n;){const a=Rt().find(o=>o.instance===e);if(a)return a;await new Promise(o=>setTimeout(o,150))}return null}async function IM(e){const t=F?.id;if(!(t===void 0||Wt||dn||!_?.sendAudio)){Wt=!0,we.sendChanged();try{let n=Rt()[0];if(!n){const o=_.addInstrument?.({v:1,type:"nyx"})??null;Re={take:t,text:"Adding a Sampler…"},we.sendChanged();const i=o?await OM(o):null;if(!i){Re={take:t,text:"Not sent: the Sampler didn't open in time. Try again."};return}n=i}const a=e??n.targets.find(o=>!o.filled)?.id??"";if(!a){Re={take:t,text:`Not sent: every pad on ${n.brand??n.name} holds a sound. Choose a pad.`};return}pe={take:t,to:n.instance,target:a},Wt=!1,await Kl()}finally{Wt=!1,we.sendChanged()}}}async function _M(e){const t=F?.id,n=$.takes.find(r=>r.id===t),a=Rt()[0];if(!n||Wt||dn||!a?.batch||!_?.sendAudioBatch)return;const o=Df(je(n),a.targets.map(r=>({id:r.id,filled:!!r.filled})),e);if(!o.landings.length)return;Wt=!0,we.sendChanged();const i=a.brand??a.name;try{const r=await Qe(n);if(!r){Re={take:n.id,text:`${ye(n)} could not be read.`};return}let l;try{l=await _.sendAudioBatch(a.instance,await Hx(n,o,p=>Yl(p,r)))}catch(p){l={ok:!1,reason:"error",message:p instanceof Error?p.message:String(p)}}const c=o.landings.length,d=_r(o.landings.map(p=>p.pad)),u=o.left.length?` Not sent: ${qa(o.left)}.`:"";Re={take:n.id,text:l.ok?`Sent ${c===1?"1 snippet":`${c} snippets`} to ${i} · ${d}.${u}`:l.reason==="cancelled"?"Not sent: the pads were kept.":`Not sent: ${l.message??l.reason}`}}finally{Wt=!1,we.sendChanged(),z()}}let _o=!1,Ut=null;const HM={beatsPerBar:4,beats:32};function Dm(e){const t=G(e);return $e(e,t)?(t.end-t.start)/e.sampleRate/de(q().bpm):lt(e,t)}function jM(){const e=_?.song,t=F&&$.takes.find(i=>i.id===F?.id);if(!e||!t)return null;const n=e.info()??HM,a=Dm(t),o=Ut?.take===t.id?Ut:null;return{here:e.here(),busy:_o,drone:$e(t,G(t)),loop:Of(a,n)?.line??null,once:i=>If(a,i,n).line,beats:Math.max(1,Math.round(n.beats)),beatsPerBar:n.beatsPerBar,said:o?.text??"",undo:!!o?.id}}async function WM(){const e=_?.song;if(!e||!e.open())return null;const t=e.info();return t||new Promise(n=>{const a=()=>{window.clearTimeout(i),o(),n(e.info())},o=e.onChange(()=>{e.info()&&a()}),i=window.setTimeout(a,2e4)})}async function Rm(e,t,n){const a=E?.sampleRate??48e3,o=Pn(t,G(e),Ie(e.crossfade),!0),i=o[0]?.length??1,r=E$(o),l=o.map(y=>Float32Array.from(y,(v,w)=>y[(w+r)%i]??0)),c=Cl(l,Hh*e.sampleRate),d=S$(i/e.sampleRate,2**((e.tune?.st??0)/12),n),u=Math.round(n*a),p=Math.round(k$*a),f=new OfflineAudioContext(c.length,p+u,a),m=new AudioBuffer({length:c[0]?.length??1,numberOfChannels:c.length,sampleRate:e.sampleRate});c.forEach((y,v)=>m.copyToChannel(y,v));const g=new AudioBufferSourceNode(f,{buffer:m,loop:!0,playbackRate:d});g.connect(new GainNode(f,{gain:Lt(e)})).connect(f.destination);const b=m.duration;g.start(0,(-(p/a)*d%b+b)%b);const h=await f.startRendering();return q1(Array.from({length:h.numberOfChannels},(y,v)=>h.getChannelData(v)),p)}function mc(e){const t=dt.get(e.id),n=t===void 0?null:je(e)[t],o=n&&t!==void 0&&Ga(n,G(e))?` · ${on(t)}`:"";return`${ye(e).slice(0,ga-o.length).trim()}${o}`}const UM=.9;function VM(e){const t=$.takes.find(r=>r.id===e.buffer?.id);if(!e.source||!e.playing||!t||e.playing.id!==t.id)return e.heard=null,null;const n=e.source.stamp;if(e.heard?.key===n)return e.heard;const a=structuredClone(t),o=Jf(a);o&&(a.crossfade=void 0);const i=q().bpm;return e.heard={key:n,start:q().beatAt(e.playing.when-(cn?.offset??0)),...o?{last:e.playingFrom+lt(a,G(a))}:{},what:{take:a,name:mc(t),from:e.playingFrom,bpm:i,loop:GM(a,i)}},e.heard}async function GM(e,t){if(!E||$e(e,G(e)))return null;const n=await Qe(e);if(!n||!E)return null;const a=E.sampleRate,o=await ya(e,n,t,a);return(await _i(e,n,{bpm:t,contextRate:a,fx:null,tuned:o,dry:!0})).channels}const KM=e=>new Pw({lap:()=>_?.song?.info()?.lap??null,lead:()=>UM/de(q().bpm),undo:t=>void _?.song?.undo(t),async send({what:t,from:n,to:a,lap:o,full:i}){const r=_?.song;if(!r||!E)return null;const{take:l,bpm:c}=t,d=E.sampleRate,u=(a-n)*de(c),p=Math.round(u*d),f=await t.loop;let m;if(f){const h=Math.max(1e-6,lt(l,G(l))),y=(a-n)/h,v=i&&Math.abs(y-Math.round(y))<1e-6;m=qw(f,(n-t.from)/h,p,v,Math.round(qf*d))}else{const h=await Qe(l);if(!h)return null;m=await Rm(l,h,u)}const g=await le.store(m),b=await r.add({take:Rl(g.id),name:t.name,beats:a-n,place:{kind:"once",at:n-o.beat},peaks:Bl(m),...g.normalizeDb!==void 0?{normalizeDb:g.normalizeDb}:{},played:{beat:n,...o.section?{section:o.section}:{}}});return J=b.ok?`LUPA recorded ${t.name}: pass ${b.pass}.`:`LUPA didn't record ${t.name}: ${b.message}`,z(),b.ok?b.id:null},quiet(t,n,a){if(!E||!e.source||e.source.stamp!==t)return;const{node:o,gain:i}=e.source,r=Math.max(E.currentTime,at(q().timeAt(n)));if(!(e.source.ends!==void 0&&e.source.ends<=r)){if(!a||r===E.currentTime){const l=Math.max(E.currentTime,r-Io);i.gain.setValueAtTime(e.source.level??i.gain.value,l),i.gain.linearRampToValueAtTime(0,l+Io),o.stop(l+Io)}else o.stop(r);e.source.ends===void 0&&o.addEventListener("ended",()=>{e.source?.node===o&&Ql(e)}),e.source.ends=r}}});function Bm(e){return e.playedIn??=KM(e),e.playedIn}let Qr=0;function Pm(){if(_?.song){Ft()&&(Qr=q().beatAt(he()));for(const e of ct())Bm(e).tick(Ft()&&!le.busy?VM(e):null,Qr)}}_?.song&&window.setInterval(Pm,50);async function qm(e){const t=F&&$.takes.find(o=>o.id===F?.id),n=_?.song;if(!t||!n||_o||!await Te()||!E)return;const a=(o,i=null)=>{Ut={take:t.id,text:o,id:i}};_o=!0,Ut=null,n.here()||a("Adding LUPA…"),we.sendChanged();try{const o=structuredClone(t),i=mc(t),r=await Qe(o);if(!r)return a(`${ye(t)} could not be read.`);const l=await WM();if(!l)return a("Not added: LUPA didn't open in time. Try again.");const c=q().bpm,d=E.sampleRate,u=$e(o,G(o)),p=Dm(o),f=e.kind==="loop"?u?{beats:l.beats}:Of(p,l):If(p,e.at,l);if(!f)return a("Not added: it is longer than LUPA's longest loop, 32 bars.");const m=Math.round(f.beats*de(c)*d);let g;if(u&&e.kind==="loop")g=await Rm(o,r,f.beats*de(c));else{const y=await _i(o,r,{bpm:c,contextRate:d,fx:null,tuned:await ya(o,r,c,d),dry:!0});g=e.kind==="loop"?A$(y.channels,m,d):_f(y.channels,m,d)}const b=await le.store(g),h=await n.add({take:Rl(b.id),name:i,beats:f.beats,place:e.kind==="loop"?{kind:"loop"}:e,peaks:Bl(g),...b.normalizeDb!==void 0?{normalizeDb:b.normalizeDb}:{}});h.ok?a(T$(i,h.pass),h.id):a(`Not added: ${h.message}`)}catch(o){a(`Not added: ${o instanceof Error?o.message:String(o)}`)}finally{_o=!1,we.sendChanged(),z()}}function YM(){if(!Ut?.id)return;const e=_?.song?.undo(Ut.id);Ut={...Ut,id:null,text:e?"Taken out of the song.":"It isn't in the song any more."},we.sendChanged()}_?.song?.onChange(()=>{Yi(),we.sendChanged()});const XM=e=>`${Number.isInteger(e)?e:e.toFixed(1)} ms`;async function Om(e){const t=$.takes.find(o=>o.id===e);if(!t)return;const n=++Qa,a=await Qe(t);if(n===Qa){if(!a?.length){J=`${ye(t)}'s audio isn't in this browser.`,z();return}F={id:e,data:a,shiftMs:t.shiftMs??0},Te().then(()=>aM(t)),we.open()||(F=null),po()}}function Im(){Qa++,we.close(),F=null,po()}const xa=new Map;function Rn(e,t,n){const a=Ie(e.crossfade),o=JSON.stringify([e.id,e.print??e.created,e.shiftMs??0,n.start,n.end,a]),i=xa.get(o);if(i)return i;const r=Pn(t,n,a,!0).slice(0,2).map(Lk),l={key:o,parts:r,cycles:zk(r)};return xa.set(o,l),xa.size>24&&xa.delete(xa.keys().next().value),l}const QM=(e,t)=>Wa(G(e).end-G(e).start,e.sampleRate)?Rn(e,t,G(e)).cycles:1;function Bn(){const e=F&&we.isOpen&&$.takes.find(n=>n.id===F?.id);if(!e)return null;const t=G(e);return $e(e,t)&&Wa(t.end-t.start,e.sampleRate)?e:null}let Cn=null,Za=Rk;const bt=new Ok((e,t)=>{Te().then(async n=>{!n||!E||(E.state!=="running"&&await E.resume().catch(()=>{}),bt.has(e)&&(Cn??=new ef(E,()=>ae?.input??it),po(),Cn.noteOn(e,t),we.updateOsc()))})},e=>{Cn?.noteOff(e),we.updateOsc()});function Ti(e,t,n){const a=Bn();a&&(vn().includes(a.id)&&Vi(a.id),bt.press(e,t,n))}function _m(e){Za=Zh(e),we.updateOsc()}function po(){const e=Bn();if(!e||!F){bt.releaseAll(),Cn?.setWave(null),Fu(!1);return}Fu(!0),Cn&&Cn.setWave({...Rn(e,F.data,G(e)),level:Lt(e)})}let So=null;function Fu(e){if(e===!!So)return;if(!e){So?.(),So=null;return}const t=c=>c instanceof HTMLInputElement&&["text","number","search"].includes(c.type)||c instanceof HTMLTextAreaElement||c instanceof HTMLSelectElement,n=c=>{const d=qk(c);!d||t(c.target)||(c.preventDefault(),c.stopImmediatePropagation(),!c.repeat&&(d.kind==="octave"?_m(Za+d.by):Ti(c.code,Jh(Za)+d.semitone,Tr)))},a=c=>bt.release(c.code),o=()=>bt.releaseAll(c=>!c.startsWith("m")),i=()=>{document.visibilityState==="hidden"&&o()};addEventListener("keydown",n,!0),addEventListener("keyup",a,!0),addEventListener("blur",o),document.addEventListener("visibilitychange",i);const r=_?.playKeys?.(Dk),l=_?.midiIn?.(c=>{c.kind==="release-all"?bt.releaseAll(d=>d.startsWith("m")):c.kind==="note"&&typeof c.note=="number"&&(c.on?Ti(`m${c.note}`,c.note,c.velocity??Tr):bt.release(`m${c.note}`))},{keys:!0});So=()=>{removeEventListener("keydown",n,!0),removeEventListener("keyup",a,!0),removeEventListener("blur",o),document.removeEventListener("visibilitychange",i),r?.(),l?.(),bt.releaseAll()}}let _a=!1,Ja=null;const gc=()=>{try{return _?.waves?.receivers()??[]}catch{return[]}};function Hm(){const e=Bn();return e?{octave:Za,held:Cn?.sounding??[],send:_?.waves?{to:gc().map(t=>({id:t.instance,name:t.brand??t.name})),busy:_a,said:Ja?.take===e.id?Ja.text:""}:null}:null}function bc(){const e=F&&we.isOpen&&$.takes.find(i=>i.id===F?.id);if(!e||!F||!_?.waves||Bn())return null;const t=gc(),n=t.filter(i=>i.moving);if(t.length&&!n.length)return null;const a=G(e),o=uo(e,F.data);return{to:n.map(i=>({id:i.instance,name:i.brand??i.name})),busy:_a,note:bx((a.end-a.start)/e.sampleRate,o?o.main:void 0),said:Ja?.take===e.id?Ja.text:""}}async function Zr(e,t=!1){const n=t?bc()&&$.takes.find(d=>d.id===F?.id):Bn(),a=_?.waves;if(!n||!F||!a||_a)return;const o=d=>{Ja={take:n.id,text:d},we.updateOsc()},i=G(n),r=Math.min(i.end,i.start+Or*n.sampleRate),l={name:mc(n),sampleRate:n.sampleRate,...t?{channels:F.data.slice(0,2).map(d=>d.slice(i.start,r)),cycles:1,moving:t}:{channels:Pn(F.data,i,Ie(n.crossfade),!0).slice(0,2),cycles:Rn(n,F.data,i).cycles}},c=()=>gc().filter(d=>!t||d.moving);_a=!0,bt.releaseAll();try{let d=c().find(p=>p.instance===e)??c()[0];if(!d){o("Adding ASTRID…");const p=_?.addInstrument?.({v:1,type:"astrid-synth"})??null,f=performance.now()+2e4;for(;p&&!d&&performance.now()<f;)await new Promise(m=>setTimeout(m,150)),d=c().find(m=>m.instance===p);if(!d)return o("Not sent: ASTRID didn't open in time. Try again.")}const u=await a.send(d.instance,l);o(u.ok?`${l.name} is on ${d.brand??d.name}'s ${u.targetName??"OSC 1"}. Undo is there.`:`Not sent: ${u.message??u.reason}`)}catch(d){o(`Not sent: ${d instanceof Error?d.message:String(d)}`)}finally{_a=!1,we.updateOsc()}}function Yi(){if(!F||!we.isOpen)return;const e=$.takes.find(n=>n.id===F?.id);if(!e){Im();return}const t=e.shiftMs??0;if(t!==F.shiftMs){const n=F.id;F.shiftMs=t;const a=++Qa;Qe(e).then(o=>{a!==Qa||!F||F.id!==n||!o?.length||(F.data=o,we.refresh())})}we.refresh(),po()}const Xi=new Map;function jm(e,t,n){ae?.setParam(e,t,n),z()}function ZM(e,t){const n="hacks-eq-graph";return Xi.set(n,"hack:eq:graph"),Ab(ae,e,{id:n,on:t,set:(a,o)=>jm(e,a,o),help:{graph:At["hack:eq:graph"],low:At["hack:eq:node:low"],lowmid:At["hack:eq:node:lowmid"],mid:At["hack:eq:node:mid"],highmid:At["hack:eq:node:highmid"],high:At["hack:eq:node:high"]}})}function zu(e,t,n){const a=Number(ae?.getParam(t,n.key)??n.default),o=`hacks-${t}-${n.key}`;Xi.set(o,`hack:${e}:${n.key}`);const i=r=>jm(t,n.key,r);return n.options?{type:"select",id:o,label:n.label,value:String(a),options:n.options.map(r=>({value:String(r.value),label:r.label})),onChange:r=>i(Number(r))}:{type:"slider",id:o,label:n.label,min:n.min,max:n.max,step:n.step??.001,taper:x0(n),value:a,valueText:Xu(n,a,q().bpm),onChange:i}}function JM(e){const t=ae?.getChain().find(n=>n.type===e)?.id??e;return ae?ae.getParam(t,"bypass")===!1:!1}function Du(e,t){const n=ae?.getChain().find(r=>r.type===e)?.id??e,a=Oe(e),o=a?.dials??[],i=r=>!!a?.fold||!!r.more;return Xi.set(`hacks-${e}`,`hack:${e}`),{type:"fx",id:`hacks-${e}`,title:a?.label??e,depth:t,on:ae?ae.getParam(n,"bypass")===!1:!1,onToggle:r=>{ae?.setParam(n,"bypass",!r),z()},controls:[...e==="eq"?[ZM(n,ae?ae.getParam(n,"bypass")===!1:!1)]:[],...o.filter(r=>!i(r)).map(r=>zu(e,n,r))],more:o.filter(r=>i(r)).map(r=>zu(e,n,r)),...a?.fold?{moreLabel:a.fold}:{},maxHelp:At["hack:max"],meter:rp(ae,n)??void 0,meterHelp:At["hack:meter"]}}function eA(){return{id:"hacks",title:"Hacks",controls:[{type:"group",id:"hacks-cards",title:"EQ & Compressor",collapse:"phone",summary:Sn.map(e=>`${Oe(e)?.label??e} ${JM(e)?"on":"off"}`).join(" · "),controls:[Du("eq",1),Du("compressor",2)]}]}}function tA(){return{id:"timing",title:"Timing",controls:[{type:"readout",id:"roundtrip",label:"Round trip",value:Cm()},{type:"button",id:"calibrate",label:ra?"Listening…":"Calibrate",on:ra,onPress:()=>void cM()},{type:"slider",id:"nudge",label:"Nudge",min:-10,max:10,step:.5,value:$.nudgeMs,valueText:Nm(),onChange:e=>{$.nudgeMs=e,U(),z()}}]}}const nA="http://www.w3.org/2000/svg",Kn=(e,t)=>{const n=document.createElementNS(nA,e);for(const[a,o]of Object.entries(t))n.setAttribute(a,o);return n},Jr=Z("div",{class:"lucy-vp","data-lucy":"vp"}),Wm=Z("span",{class:"lucy-meter-fill"}),yc=Z("span",{class:"lucy-meter-mark","aria-hidden":"true"}),Fe=Z("div",{class:"lucy-meter",role:"meter","aria-label":"Mic level","aria-valuemin":String(fn),"aria-valuemax":String(ao),"data-lucy":"meter"},Wm,yc),Um=Z("span",{class:"nc-label"},"Mic"),aA=Z("div",{class:"lucy-mic"},Um,Fe),vc=Z("div",{class:"lucy-vp-body"});Jr.append(aA,vc);Y("mic-meter",Um,Fe);Y("mic-mark",yc);let el=Number.NEGATIVE_INFINITY;const Ru=1500,Bu=e=>Math.max(0,Math.min(1,(e-fn)/(ao-fn)));Fe.addEventListener("pointerdown",e=>{const t=o=>{const i=Fe.getBoundingClientRect();if(i.width<=0)return;const r=Math.max(0,Math.min(1,(o-i.left)/i.width));le.setThreshold(fn+r*(ao-fn))};Fe.setPointerCapture?.(e.pointerId),Fe.dataset.drag="",t(e.clientX);const n=o=>t(o.clientX),a=()=>{delete Fe.dataset.drag,Fe.removeEventListener("pointermove",n),Fe.removeEventListener("pointerup",a),Fe.removeEventListener("pointercancel",a)};Fe.addEventListener("pointermove",n),Fe.addEventListener("pointerup",a),Fe.addEventListener("pointercancel",a)});function oA(){const e=Ce()==="mic"?!!Se:Ce()==="computer"?!!ze:!1,t=Bo($.lupa.thresholdDb),n=Gt>0?20*Math.log10(Gt):-120,a=e&&Gt>=t;a&&(el=performance.now()),Wm.style.width=`${e?Bu(n)*100:0}%`,yc.style.left=`${Bu($.lupa.thresholdDb)*100}%`,Fe.toggleAttribute("data-loud",a),Fe.toggleAttribute("data-off",!e),Fe.setAttribute("aria-valuenow",String(Math.max(fn,Math.round(n)))),Fe.setAttribute("aria-valuetext",e?`${Math.round(n)} dB`:"Off")}function iA(){const e=Ce();return e==="master"?{text:"Recording the Master: no mic.",warn:!1,allow:!1}:e==="computer"?ze?performance.now()-el<Ru?{text:"Computer audio on · loud enough",warn:!1,allow:!1}:{text:"Computer audio on · quiet",warn:!1,allow:!1}:{text:"Choose a tab or screen to record.",warn:!1,allow:!1}:Se?performance.now()-el<Ru?{text:"Mic on · loud enough",warn:!1,allow:!1}:{text:"Mic on · too quiet — sing louder or lower the threshold",warn:!0,allow:!1}:{text:"Allow the mic to record.",warn:!1,allow:!0}}function $a(e,t,n={}){const r=Kn("svg",{viewBox:"0 0 400 40",preserveAspectRatio:"none","aria-hidden":"true"});r.append(Kn("line",{class:"base",x1:"0",x2:String(400),y1:String(20),y2:String(20)}));for(let d=1;d<e;d++){const u=String(d*400/e);r.append(Kn("line",{class:"bar",x1:u,x2:u,y1:"0",y2:String(40)}))}if(t.length>1){const d=Math.min(1,t.length/128),u=t.map((m,g)=>{const b=g/Math.max(1,t.length-1)*d*400,h=n.quiet?.6:Math.max(.6,m*(40/2-3));return[b,h]}),p=u.map(([m,g])=>`${m.toFixed(1)},${(20-g).toFixed(1)}`),f=[...u].reverse().map(([m,g])=>`${m.toFixed(1)},${(20+g).toFixed(1)}`);r.append(Kn("path",{class:"wave",d:`M${p.join(" L")} L${f.join(" L")} Z`}))}if(n.kept!==void 0&&n.kept<1){const d=String(n.kept*400);r.append(Kn("line",{class:"cut",x1:d,x2:d,y1:"0",y2:String(40)}))}const l=Kn("line",{class:"head",x1:"0",x2:"0",y1:"0",y2:String(40)});l.setAttribute("visibility",n.head===null||n.head===void 0?"hidden":"visible"),n.head!==null&&n.head!==void 0&&(l.setAttribute("x1",String(n.head*400)),l.setAttribute("x2",String(n.head*400))),r.append(l);const c=Z("div",{class:"lucy-strip","data-lucy":"strip"});return n.quiet&&(c.dataset.quiet=""),c.append(r),n.start&&c.append(Z("span",{class:"lucy-dot lucy-strip-start","data-hollow":""})),c}const Ma=e=>Z("div",{class:"lucy-bars",style:`--lucy-bars:${e}`,"aria-hidden":"true"},...Array.from({length:e},(t,n)=>Z("span",{},String(n+1)))),Aa=(e=!1)=>Z("span",{class:"lucy-dot","aria-hidden":"true",...e?{"data-hollow":""}:{}}),tt=(e,...t)=>Z("p",{class:"lucy-line",...e},...t),Mt=e=>Z("span",{class:"lucy-sub"},e),Sa=(...e)=>Z("p",{class:"lucy-help"},...e),Vm=(e,t,n)=>{const a=Z("button",{type:"button",class:"lucy-link","data-lucy":t},e);return a.addEventListener("click",n),a},Gm=()=>Ft()?q().beatAt(he()):null;function Km(e){if(e.kind!=="recording")return null;const t=Gm();return t===null?null:Math.max(0,Math.min(1,(t-e.beat)/e.lengthBeats))}const sA=e=>{const t=Math.max(1,Math.ceil(e/4-1e-6));return t===1?"bar 1":`bars 1–${t}`};function rA(){const e=le.voice,t=le.jammingNow(),n=[];if(!On()&&(j.kind!=="idle"||ge.busy)){const o=Dn(),r=q().beatAt(he()),l=ge.phase;if(o!==null)return n.push(tt({"data-lucy":"count"},Z("span",{class:"lucy-big"},String(o)),Mt(`Count-in · then ${$.bars} bar${$.bars===1?"":"s"}`))),{key:`count|${o}`,nodes:n};if(l.kind==="waiting"||l.kind==="recording"&&r<l.startBeat)return n.push(tt({"data-lucy":"take-line"},Aa(!0),"Waiting for the Master")),{key:"master-wait",nodes:n};if(l.kind==="recording"){const c=Math.min(l.bars,Math.floor((r-l.startBeat)/4)+1);return n.push(tt({"data-lucy":"take-line"},Aa(),"Recording the Master",Mt(`· bar ${c} of ${l.bars}`))),{key:`master|${c}`,nodes:n}}if(j.kind!=="idle"&&r<j.startBeat){const c=Math.ceil((j.startBeat-r)/4);return n.push(tt({"data-lucy":"take-line"},Aa(!0),"Armed",Mt(`· recording in ${c} bar${c===1?"":"s"}`))),{key:`armed|${c}`,nodes:n}}if(j.kind!=="idle"){const c=Math.min($.bars,Math.floor((r-j.startBeat)/4)+1);return n.push(tt({"data-lucy":"take-line"},Aa(),"Recording a take",Mt(`· bar ${c} of ${$.bars}`))),{key:`rec|${c}`,nodes:n}}}const a=o=>Math.max(1,Math.round(o/4));switch(e.kind){case"idle":return t&&n.push(Sa("Lupa is playing · records the next loop as a pass")),{key:`idle|${t}`,nodes:n};case"asking":return n.push(tt({"data-lucy":"voice-line"},Mt("Asking Lupa for its next loop…"))),{key:"asking",nodes:n};case"armed":{const o=Gm(),i=o===null?null:Math.max(1,Math.ceil(e.beat-o-1e-9)),r=o===null?null:le.loopAt(o),l=e.started||!r?i!==null&&o!==null&&o>=e.beat-4?`Lupa is starting: count-in beat ${Math.min(4,Math.max(1,5-i))} of 4.`:"Lupa is starting.":`Lupa is on bar ${r.bar} of ${r.bars}, beat ${r.beat}. Records from bar 1.`;return n.push(Z("div",{class:"lucy-big","data-lucy":"starts-in"},i===null?"Starts soon…":`Starts in ${i}…`),tt({},Mt(l)),$a(a(e.lengthBeats),[],{start:!0}),Ma(a(e.lengthBeats))),{key:`armed|${i}|${l}`,nodes:n}}case"recording":{const o=a(e.lengthBeats),i=Km(e)??0,r=Math.min(o,Math.floor(i*o)+1);return n.push(tt({"data-lucy":"voice-line"},Aa(),`Recording voice pass ${e.pass}`,Mt(`· bar ${r} of ${o}`)),$a(o,e.peaks,{head:i}),Ma(o),Sa("Lupa records this one loop, then goes back to Play by itself. Cancel throws this loop away.")),{key:`rec|${r}|${e.peaks.length}`,nodes:n}}case"saving":{const o=a(e.lengthBeats);return n.push(tt({"data-lucy":"voice-line"},Mt(`Keeping voice pass ${e.pass}…`)),$a(o,e.peaks),Ma(o)),{key:`saving|${e.peaks.length}`,nodes:n}}case"added":{const o=a(e.lengthBeats),i=e.keptBeats<e.lengthBeats-.001;return n.push(tt({"data-lucy":"voice-line","data-done":""},Z("span",{"aria-hidden":"true"},"✓"),`Voice pass ${e.pass} added`,Mt(i?`(${sA(e.keptBeats)}, the jam stopped)`:t?"· Lupa is back in Play":"")),$a(o,e.peaks,{kept:e.keptBeats/e.lengthBeats}),Ma(o),Sa(Vm("Undo","undo",()=>le.undo())," removes it from Lupa.")),{key:`added|${e.pass}|${i}|${t}`,nodes:n}}case"quiet":{const o=a(e.lengthBeats);return n.push(tt({"data-lucy":"voice-line","data-warn":""},"Too quiet: this loop was not kept"),$a(o,e.peaks,{quiet:!0}),Ma(o),Sa("The mic never reached the mark. Sing closer or louder, or drag the mark left, then press Record another.")),{key:`quiet|${t}`,nodes:n}}case"undone":return n.push(tt({"data-lucy":"voice-line"},Mt(`Voice pass ${e.pass} is out of Lupa.`))),t&&n.push(Sa("Lupa is playing · records the next loop as a pass")),{key:`undone|${t}`,nodes:n};case"failed":return n.push(tt({"data-lucy":"voice-line","data-warn":""},e.text)),{key:`failed|${e.text}`,nodes:n}}}let Pu="",qu=Number.NEGATIVE_INFINITY;function wc(e=!0){oA();const t=performance.now();(e||t-qu>=100)&&(qu=t,lA()),cA()}function lA(){const e=iA(),{key:t,nodes:n}=rA(),a=`${e.text}|${e.allow}|${t}`;if(a!==Pu){Pu=a;const o=Z("p",{class:"lucy-status",role:"status","data-lucy":"mic-status"},e.text);e.warn&&(o.dataset.warn=""),e.allow&&o.append(" ",Vm("Allow the mic","allow-mic",()=>void zt())),vc.replaceChildren(o,...n)}}function cA(){const e=Km(le.voice);if(e!==null){const t=vc.querySelector(".lucy-strip .head");if(t){const n=String(e*400);t.setAttribute("x1",n),t.setAttribute("x2",n)}}}function dA(e){const t=e?.querySelector('[data-nc-id="arm"]');if(!t||!e)return;let n=t;for(;n.parentElement&&n.parentElement!==e&&!n.parentElement.matches(".nc-module-body, .nc-section, [role=group]");)n=n.parentElement;n.nextElementSibling!==Jr&&n.after(Jr);const a=t.matches("button")?t:t.querySelector("button");if(a){const o=On()?le.busy?"stop":"rec":"";(a.getAttribute("data-lucy-mark")??"")!==o&&(o?a.setAttribute("data-lucy-mark",o):a.removeAttribute("data-lucy-mark"));const i=a.textContent??"";a.getAttribute("data-lucy-words")!==i&&(a.hasAttribute("data-lucy-words")&&(a.removeAttribute("data-lucy-fade"),a.offsetWidth,a.setAttribute("data-lucy-fade","")),a.setAttribute("data-lucy-words",i))}}function Ym(e,t){if(e.update(t),t.id==="takes"){const a=e.el.querySelector(".nc-module-body");a&&Xa.el.parentElement!==a&&a.append(Xa.el)}const n=[...t.controls??[],...(t.sections??[]).flatMap(a=>a.controls)];_w(e.el,t.id,n,a=>Xi.get(a)??a),t.id==="transport"&&(dA(e.el.querySelector(".nc-module-body")),wc())}const kc=[AM,LM,zM,eA].map(e=>({def:e,handle:Zv(e())}));Jv(fc,kc.map(e=>e.handle),"adjacent");fc.dataset.lucyLayout="";z();function z(){for(const e of kc)Ym(e.handle,e.def());_n(),Yi(),uA()}function uA(){const e=document.querySelector('[data-nc-id="hacks-compressor"]');if(!e)return;const t=ae?.getChain().find(a=>a.type==="compressor")?.id??"compressor",n=uw(e,{source:rp(ae,t),color:"var(--nc-ui-instrument-lucy)",threshold:()=>{const a=ae?.getParam(t,"threshold_db");return typeof a=="number"?a:null},on:()=>ae?ae.getParam(t,"bypass")===!1:!1});Y("comp-gauge",n)}function pA(){const e=kc[1];e&&Ym(e.handle,e.def()),wc(!1)}let Ou="";const hA=document.title;let Iu="",_u=0;const fA=matchMedia("(prefers-reduced-motion: reduce)");let Hu="",ju=0,Wu=!1;function Xm(e){le.tick();const t=On();if(t!==Wu&&(Wu=t,z()),wc(!1),e-ju>1e3){ju=e;const l=JSON.stringify(Rt().map(c=>[c.instance,c.name,c.targets.map(d=>d.name)]));l!==Hu&&(Hu=l,z())}if(j.kind!=="idle"){const l=q();j.kind==="armed"&&l.beatAt(he())>=j.startBeat&&(j={...j,kind:"recording"})}const n=El($.cue)?Dn():null,a=Rw(hA,n);document.title!==a&&(document.title=a);const o=$M(),i=Fm();(o!==Ou||i!==Iu)&&(Ou=o,Iu=i,z()),ge.busy&&RM(),e-_u>3e4&&(_u=e,_n());const r=new Map;if(Xe())for(const l of ct()){const c=ac(l),d=c.id===null?void 0:$.takes.find(p=>p.id===c.id);if(!d||c.at<0)continue;const u=d.frames/d.sampleRate/de(d.bpm);r.set(d.id,fA.matches?Math.floor(c.at*u)/u:c.at)}Xa.setPlayheads(r),requestAnimationFrame(Xm)}requestAnimationFrame(Xm);R$.start();if(_)Te().then(()=>Be($.selected)),_.providePreset?.({format:Hl,version:yi,get:()=>sx($),set:pM});else{const e=()=>{Te().then(()=>Be($.selected))};document.addEventListener("pointerdown",e,{once:!0,capture:!0}),document.addEventListener("keydown",e,{once:!0,capture:!0})}const Ea=()=>$.together?Ae.get($.selected??-1)??ct()[0]??Me:Me;window.__lucy={state:$,clock:Nt,get playing(){const e=Ea();return e.playing&&{id:e.playing.id,when:e.playing.when,start:e.playing.start,length:e.playing.length,rate:e.playing.rate,drone:!!e.source?.drone,loopFrames:e.source&&e.source.node.buffer!==e.buffer?.audio?e.source.node.buffer?.length??null:null}},get playingTakes(){return vn()},get starts(){return Object.fromEntries(ct().flatMap(e=>e.playing?[[e.playing.id,e.playing.when]]:[]))},setTogether:em,setStarts:tm,setTrim:wm,get snippetQueue(){const e=Ea().snippetQueue;return e&&{id:e.id,slot:e.slot,when:e.when}},lupa:le,get recordLabel(){return Lm()},get voiceMode(){return On()},get ctx(){return E},get phase(){return j},get master(){return ge.phase},get count(){return vt&&{id:vt.id,times:vt.times,badge:vt.badge}},pressRecord:()=>Kf(),setSource:lo,get inputs(){return _e},get inputDeviceId(){return En},get computer(){return ze&&{label:ze.label,channels:ze.channels}},get notice(){return J},shareComputer:Vf,stopComputer:xi,receivers:Rt,openSend:Qf,cards:Xa,trash:un,playheadAt:e=>ac(Ea(),e),heardNow:rm,beatAtContext:e=>q().beatAt(e-(cn?.offset??0)),get playStart(){return Ea().playing?.when??null},get out(){return it},get peaks(){return Ze},get live(){return ke},removeTake:um,rename:hm,setRegion:sc,undoSteps:e=>He.count(e),undoRegion:cc,redoRegion:dc,setOnce:xm,setSnap:pc,setCrossfade:km,setNormalize:uc,get playGain(){return Ea().source?.gain.gain.value??null},playTake:Vi,download:oc,get sendPick(){return pe},set sendPick(e){pe=e,z()},sendTake:Kl,notesOf:(e,t)=>Xl.notes(e,t),setTune:lc,setNatural:bm,tuneView:$m,addToSong:qm,osc:{press:Ti,release:e=>bt.release(e),view:Hm,loop:()=>{const e=Bn();return e&&F?Rn(e,F.data,G(e)):null},send:Zr,table:bc,async render(e,t,n=48e3){const a=Bn();if(!a||!F)return[];const o=new OfflineAudioContext(2,Math.round((t+.2)*n),n),i=new ef(o,()=>o.destination);i.setWave({...Rn(a,F.data,G(a)),level:Lt(a)});for(const l of e)i.noteOn(l,Tr);o.suspend(t).then(()=>{i.allOff(),o.resume()});const r=await o.startRendering();return[0,1].map(l=>r.getChannelData(l))}},get added(){return Ut},get lastHeard(){return Vr},heard:async e=>{const t=$.takes.find(a=>a.id===e),n=t?await Qe(t):null;return t&&n?Yl(t,n):null},get sendNote(){return Re},get level(){return Gt},get fx(){return ae},roundTrip:ro,toContext:at,takeAudio:e=>{const t=$.takes.find(n=>n.id===e);return t?Ye.load(t):null},takePlayed:e=>{const t=$.takes.find(n=>n.id===e);return t?Qe(t):null},repaint:()=>z(),openEditor:e=>Om(e),testTake:async(e=1)=>{if(!await Te()||!E)return null;const t=$.nextId++,n=E.sampleRate,a=Math.round(e*ee*60/q().bpm*n),o=new Float32Array(a);for(let l=0;l<a;l++)o[l]=.3*Math.sin(2*Math.PI*220*l/n);const i=[o],r={id:t,bars:e,bpm:q().bpm,sampleRate:n,channels:1,frames:a,created:new Date().toISOString(),saved:!1,source:"mic",normalize:{on:!0,gainDb:Yt(i,n)}};return Ze.set(t,qn(i)),r.print=Tt(i),r.saved=await Ye.save(t,i),$.takes.push(r),$.selected=t,U(),await Be(t),t},async testInput(e,t=1){if(!await Te()||!E||!ve||!mn)return;const n=e(E);n.connect(ve),n.connect(mn),Se=n,so=t,z()}};
