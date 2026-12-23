(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const s of i.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&a(s)}).observe(document,{childList:!0,subtree:!0});function n(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(o){if(o.ep)return;o.ep=!0;const i=n(o);fetch(o.href,i)}})();const Sn=1e-9;function gh(e,t,n,a=120){return Number.isFinite(e)?Math.min(n,Math.max(t,e)):Math.min(n,Math.max(t,a))}class Zr{minBpm;maxBpm;maxPoints;segs;constructor(t={}){this.minBpm=t.minBpm??1,this.maxBpm=t.maxBpm??999,this.maxPoints=Math.max(2,t.maxPoints??4096);const n=t.anchor??{beat:0,time:0};this.segs=[{beat:n.beat,time:n.time,bpm:this.clamp(t.bpm??120)}]}get anchor(){return{beat:this.segs[0].beat,time:this.segs[0].time}}get points(){return this.segs.map(t=>({beat:t.beat,bpm:t.bpm}))}get bpm(){return this.segs[this.segs.length-1].bpm}clamp(t){return gh(t,this.minBpm,this.maxBpm,this.segs?.[this.segs.length-1]?.bpm??120)}reset(t,n){const a=n.filter(s=>Number.isFinite(s.beat)&&Number.isFinite(s.bpm)).slice().sort((s,l)=>s.beat-l.beat);let o=a.length?a[0].bpm:this.bpm;for(const s of a)s.beat<=t.beat+Sn&&(o=s.bpm);const i=[{beat:t.beat,time:t.time,bpm:this.clamp(o)}];for(const s of a){if(s.beat<=t.beat+Sn)continue;const l=this.clamp(s.bpm);l!==i[i.length-1].bpm&&i.push({beat:s.beat,time:0,bpm:l})}this.segs=i,this.recompute(1)}restart(t,n=this.bpm){this.segs=[{beat:t.beat,time:t.time,bpm:this.clamp(n)}]}setTempoAt(t,n){if(t=this.clamp(t),!Number.isFinite(n)||n<=this.segs[0].beat+Sn){this.segs=[{...this.segs[0],bpm:t}];return}for(;this.segs.length>1&&this.segs[this.segs.length-1].beat>=n-Sn;)this.segs.pop();this.segs[this.segs.length-1].bpm!==t&&(this.segs.push({beat:n,time:0,bpm:t}),this.recompute(this.segs.length-1),this.segs.length>this.maxPoints&&this.prune(this.segs[this.segs.length-this.maxPoints].beat))}rampTempo(t,n,a,o=.25){const i=this.bpmAt(n);if(!(a>0)||!(o>0)){this.setTempoAt(t,n);return}const s=Math.max(1,Math.round(a/o));this.setTempoAt(i,n);for(let l=1;l<=s;l++)this.setTempoAt(i+(t-i)*l/s,n+a*(l-1)/s)}prune(t){let n=0;for(let a=1;a<this.segs.length;a++)this.segs[a].beat<=t&&(n=a);n>0&&(this.segs=this.segs.slice(n))}bpmAt(t){return this.segAtBeat(t).bpm}timeAt(t){const n=this.segAtBeat(t);return n.time+(t-n.beat)*60/n.bpm}beatAt(t){const n=this.segAtTime(t);return n.beat+(t-n.time)*n.bpm/60}clone(){const t=new Zr({minBpm:this.minBpm,maxBpm:this.maxBpm,maxPoints:this.maxPoints});return t.segs=this.segs.map(n=>({...n})),t}shift(t){this.segs[0].time+=t,this.recompute(1)}recompute(t){for(let n=Math.max(1,t);n<this.segs.length;n++){const a=this.segs[n-1];this.segs[n].time=a.time+(this.segs[n].beat-a.beat)*60/a.bpm}}segAtBeat(t){const n=this.segs;for(let a=n.length-1;a>0;a--)if(n[a].beat<=t+Sn)return n[a];return n[0]}segAtTime(t){const n=this.segs;for(let a=n.length-1;a>0;a--)if(n[a].time<=t+Sn)return n[a];return n[0]}}const bh=Object.freeze({beatsPerBar:4,beatUnit:4}),Rn=1e-9;function yh(e){return Math.floor(e+Rn)}function pd(e,t,n=!1){if(!(t>0))return e;const o=Math.ceil(e/t-Rn)*t;return n&&o<=e+Rn?o+t:o}class vh{tempo;meter;startTime=null;stopTime=null;stoppedBeat=0;constructor(t={}){this.tempo=new Zr({bpm:t.bpm,minBpm:t.minBpm,maxBpm:t.maxBpm}),this.meter={...t.meter??bh}}get bpm(){return this.tempo.bpm}get running(){return this.startTime!==null&&this.stopTime===null}isPlayingAt(t){return this.startTime!==null&&t>=this.startTime-Rn&&(this.stopTime===null||t<this.stopTime-Rn)}start(t){const n=t.beat??0;this.tempo.restart({beat:n,time:t.at},t.bpm??this.tempo.bpm),this.startTime=t.at,this.stopTime=null,this.stoppedBeat=n}stop(t){if(this.startTime===null)return;const n=Math.max(t.at,this.startTime);this.stoppedBeat=this.tempo.beatAt(n),this.stopTime=n}reset(t=0){this.startTime=null,this.stopTime=null,this.stoppedBeat=t}setTempo(t,n){if(!this.running||n===void 0){const a=this.tempo.anchor;return this.tempo.setTempoAt(t,a.beat),a.beat}return this.tempo.setTempoAt(t,n),n}beatAt(t){return this.startTime===null?this.stoppedBeat:this.stopTime!==null&&t>=this.stopTime-Rn?this.stoppedBeat:this.tempo.beatAt(t)}timeAt(t){return this.tempo.timeAt(t)}position(t){const n=Math.max(1,this.meter.beatsPerBar),a=yh(t/n),o=Math.max(0,t-a*n);return{beat:t,bar:a,beatInBar:o,barPhase:o/n}}nextBar(t,n=!1){return pd(t,Math.max(1,this.meter.beatsPerBar),n)}get anchor(){return this.tempo.anchor}get tempoPoints(){return this.tempo.points}}const hd="nc-clock/snapshot",fd=1;function wh(e,t="local"){return{format:hd,version:fd,timebase:t,anchor:e.tempo.anchor,tempo:e.tempo.points,meter:{...e.meter},playing:e.running,startTime:e.startTime,stopTime:e.stopTime,stoppedBeat:e.stoppedBeat}}function kh(e,t){const n=xh(t);e.tempo.reset(n.anchor,n.tempo),e.meter={...n.meter},e.startTime=n.startTime,e.stopTime=n.stopTime,e.stoppedBeat=n.stoppedBeat}const Lt=e=>typeof e=="number"&&Number.isFinite(e),ol=e=>e===null||Lt(e);function xh(e){const t=e,n=a=>{throw new TypeError(`Invalid nc-clock snapshot: ${a}`)};return(!t||typeof t!="object")&&n("not an object"),t.format!==hd&&n("format"),(!Lt(t.version)||Math.floor(t.version)!==fd)&&n(`unsupported version ${String(t.version)}`),(!t.anchor||!Lt(t.anchor.beat)||!Lt(t.anchor.time))&&n("anchor"),(!Array.isArray(t.tempo)||!t.tempo.length||!t.tempo.every(a=>a&&Lt(a.beat)&&Lt(a.bpm)&&a.bpm>0))&&n("tempo"),(!t.meter||!Lt(t.meter.beatsPerBar)||t.meter.beatsPerBar<1||!Lt(t.meter.beatUnit))&&n("meter"),(!ol(t.startTime)||!ol(t.stopTime)||!Lt(t.stoppedBeat))&&n("transport times"),t}class $h{transport;timebase;authority=null;listeners=new Set;constructor(t={}){this.transport=new vh(t),this.timebase=t.timebase??"local"}get external(){return this.authority!==null}setAuthority(t){this.authority=t}onChange(t){return this.listeners.add(t),()=>{this.listeners.delete(t)}}subscribe(t){const n=this.onChange(t);return t({kind:"snapshot",snapshot:this.toSnapshot(),replay:!0}),n}play(t){return this.authority?(this.authority.requestStart(t),!1):(this.commitStart(t.at,t.beat??0,t.bpm),!0)}stop(t){return this.authority?(this.authority.requestStop(t),!1):(this.commitStop(t.at,t.all??!1),!0)}setTempo(t){return this.authority?(this.authority.requestTempo(t),!1):(this.commitTempo(t.bpm,t.atBeat),!0)}setMeter(t){this.transport.meter={...t}}commitStart(t,n=0,a){this.transport.start({at:t,beat:n,bpm:a}),this.emit({kind:"start",at:t,beat:n})}commitStop(t,n=!1){this.transport.stop({at:t}),this.emit({kind:"stop",at:t,all:n})}commitTempo(t,n){const a=this.transport.setTempo(t,n);this.emit({kind:"tempo",atBeat:a,bpm:this.transport.tempo.bpmAt(a)})}applySnapshot(t){kh(this.transport,t),this.emit({kind:"snapshot",snapshot:t})}toSnapshot(){return wh(this.transport,this.timebase)}emit(t){for(const n of[...this.listeners])n(t)}}const Mh="nc-sync/1",Ah=1,Eh="nc-sync",Sh="nc-sync-leader",Th=0,eo=.5,to=.75;function md(e){return typeof e=="number"&&Number.isFinite(e)&&e>=eo&&e<=to?e:null}const fi=Object.freeze({tempoRange:[20,300],tempoRamps:!1,swing:!1,meter:!1,prefersLeader:!1,canLead:!0,sampleAccurate:!1}),ta=e=>typeof e=="number"&&Number.isFinite(e),Ha=e=>typeof e=="string"&&e.length>0;function Lh(e){const t=e;if(!t||typeof t!="object"||typeof t.proto!="string"||!t.proto.startsWith("nc-sync/")||parseInt(t.proto.slice(8),10)!==Ah||!Ha(t.type)||!Ha(t.from)||!ta(t.term)||!ta(t.seq)||!ta(t.sentAt))return null;switch(t.type){case"hello":return Ha(t.app)&&typeof t.capabilities=="object"&&t.capabilities?t:null;case"bye":return t;case"heartbeat":return t;case"state":return t.clock&&typeof t.clock=="object"?t:null;case"transport":return t.action==="start"||t.action==="stop"?t:null;case"tempo":return ta(t.bpm)&&t.bpm>0?t:null;case"swing":return md(t.swing)!==null?t:null;case"snapshot":return(t.op==="recall"||t.op==="stopSequence"||t.op==="store")&&ta(t.slot)?t:null;case"ping":case"pong":return Ha(t.id)?t:null;case"notes":return Array.isArray(t.notes)?t:null;default:return null}}function Ch(e,t,n,a,o){return{proto:Mh,from:t,term:n,seq:a,sentAt:o,...e}}function ve(){return(performance.timeOrigin+performance.now())/1e3}const mi=.003,Fh=3,gi=.002+1e-6,Nh=.01,il=500;class rl{ctx;keep;intervalMs;latencyIntervalMs;timeOrigin;perfNow;offsets=[];settled=!1;lastReal=!1;timer=null;warmIntervalMs;warmTimer=null;lastLatencyRead=-1/0;latency=null;onSink=()=>{this.held=null,this.offsets.length=0,this.settled=!1,this.revertUntil=-1/0,this.clearPending(),this.waitSince=null,this.readLatency(!0),this.sample(),this.warm()};pausedCtx=null;pausedWall=0;onState=()=>{const t=this.ctx;if(t.state!=="running"){this.clearPending(),this.coolDown(),this.pausedCtx===null&&(this.pausedCtx=t.currentTime,this.pausedWall=this.perfNow());return}if(this.pausedCtx===null){this.warm();return}const n=t.currentTime-this.pausedCtx-(this.perfNow()-this.pausedWall)/1e3;this.pausedCtx=null,Math.abs(n)<=(this.stepThreshold>0?Nh:0)?this.warm():this.onSink()};waitSince=null;lastStampC=-1;lastStampP=-1;stampSince=0;stepThreshold;stepConfirmations;stepCheckMs;stepTimer=null;pendingStep=null;pendingCount=0;pendingBack=!1;stepConfirmMs;confirmTimer=null;pendingStamp=0;stepCount=0;revertCount=0;stepRevert;preStep=[];preStepBase=0;preStepCount=0;revertUntil=-1/0;scratch=[];stepListeners=new Set;holdWhile;held=null;userOffsetMs;constructor(t,n={}){this.ctx=t,this.keep=Math.max(1,n.samples??9),this.intervalMs=n.intervalMs??250,this.warmIntervalMs=Math.max(0,n.warmIntervalMs??5),this.latencyIntervalMs=n.latencyIntervalMs??5e3,this.userOffsetMs=n.userOffsetMs??0,this.timeOrigin=n.timeOrigin??performance.timeOrigin,this.perfNow=n.perfNow??(()=>performance.now()),this.stepThreshold=Math.max(0,n.stepThresholdMs??2)/1e3,this.stepConfirmations=Math.max(1,n.stepConfirmations??3),this.stepCheckMs=n.stepCheckMs??50,this.stepConfirmMs=Math.max(0,n.stepConfirmMs??10),this.stepRevert=Math.max(0,n.stepRevertMs??200)/1e3,this.holdWhile=n.hold??null}heldBase(){return!this.holdWhile||!this.holdWhile()?(this.held=null,null):(this.held===null&&this.settled&&this.offsets.length&&(this.held=this.median()),this.held)}get holding(){return this.heldBase()!==null}get reanchors(){return this.stepCount}get reverts(){return this.revertCount}onStep(t){return this.stepListeners.add(t),()=>{this.stepListeners.delete(t)}}checkStep(){if(this.stepThreshold===0||this.ctx.state!=="running"||!this.settled)return!1;const t=typeof this.ctx.getOutputTimestamp=="function"?this.ctx.getOutputTimestamp():null,n=t?.contextTime??0,a=t?.performanceTime??0;if(!(n>=mi&&a>0)||!Number.isFinite(n)||!Number.isFinite(a))return!1;const o=n-(this.timeOrigin+a)/1e3,i=this.median(),s=o-i,l=Math.abs(o-this.preStepBase),c=this.ctx.currentTime<=this.revertUntil&&l<=this.stepThreshold&&l<Math.abs(s);return!c&&Math.abs(s)<=this.stepThreshold?(this.clearPending(),!1):this.pendingStep!==null&&c===this.pendingBack&&(c||Math.abs(s-this.pendingStep)<this.stepThreshold/2)?n===this.pendingStamp?(this.followUp(),!1):(this.pendingStamp=n,++this.pendingCount<this.stepConfirmations?(this.followUp(),!1):(this.clearPending(),this.reanchor(o,i,c))):(this.pendingStep=s,this.pendingBack=c,this.pendingCount=1,this.pendingStamp=n,this.stepConfirmations===1?this.checkStep():(this.followUp(),!1))}reanchor(t,n,a){const o=this.heldBase()!==null,i=this.ctx.currentTime,s=i<=this.revertUntil;let l;if(a&&s){const c=this.offsets,d=this.preStep;c.length=0;for(let u=0;u<d.length;u++)c.push(d[u]);this.stepCount=this.preStepCount,this.revertCount++,this.revertUntil=-1/0,l={stepSeconds:this.preStepBase-n,confirmedAt:i,reanchors:this.stepCount,revert:!0}}else{if(Math.abs(t-n)<=this.stepThreshold)return!1;if(!s){const u=this.offsets,p=this.preStep;p.length=0;for(let f=0;f<u.length;f++)p.push(u[f]);this.preStepBase=n,this.preStepCount=this.stepCount,this.revertUntil=this.stepRevert>0?i+this.stepRevert:-1/0}const c=this.offsets,d=t-n;for(let u=0;u<c.length;u++)c[u]+=d;this.stepCount++,l={stepSeconds:t-n,confirmedAt:i,reanchors:this.stepCount,revert:!1}}if(!o)for(const c of[...this.stepListeners])c(l);return!0}median(){const t=this.offsets,n=this.scratch,a=t.length;n.length=a;for(let i=0;i<a;i++){const s=t[i];let l=i-1;for(;l>=0&&n[l]>s;)n[l+1]=n[l],l--;n[l+1]=s}const o=a>>1;return a%2?n[o]:(n[o-1]+n[o])/2}followUp(){!this.stepTimer||this.stepConfirmMs===0||this.confirmTimer||(this.confirmTimer=setTimeout(()=>{this.confirmTimer=null,this.checkStep()},this.stepConfirmMs))}clearPending(){this.pendingStep=null,this.pendingBack=!1,this.pendingCount=0,this.pendingStamp=0,this.confirmTimer&&clearTimeout(this.confirmTimer),this.confirmTimer=null}sharedNow(){return(this.timeOrigin+this.perfNow())/1e3}sample(){const t=this.ctx;if(t.state!=="running")return!1;this.heldBase(),this.readLatency(!1);let n=null,a=!1;const o=typeof t.getOutputTimestamp=="function"?t.getOutputTimestamp():null;if(o&&Number.isFinite(o.contextTime)&&Number.isFinite(o.performanceTime)&&o.contextTime>=mi&&o.performanceTime>0)if(this.waitSince=null,o.contextTime===this.lastStampC&&o.performanceTime===this.lastStampP&&this.offsets.length){if(this.ready||this.perfNow()-this.stampSince<il)return!0;t.currentTime>0&&(n=t.currentTime-(this.latency??0)-this.sharedNow()),a=!1}else this.lastStampC=o.contextTime,this.lastStampP=o.performanceTime,this.stampSince=this.perfNow(),n=o.contextTime-(this.timeOrigin+o.performanceTime)/1e3,a=!0;else if(!o||!(o.contextTime>=mi)&&!(o.contextTime>0&&!(o.performanceTime>0))){if(o){const i=this.perfNow();if(this.waitSince===null&&(this.waitSince=i),i-this.waitSince<il)return!1}t.currentTime>0&&(n=t.currentTime-(this.latency??0)-this.sharedNow())}return n===null||!Number.isFinite(n)?!1:(this.offsets.push(n),this.offsets.length>this.keep&&this.offsets.shift(),this.lastReal=a,this.settled||this.settle(),!0)}settle(){const t=this.offsets,n=t.length,a=Math.min(Fh,this.keep);if(n<a)return;if(!this.lastReal||n>=this.keep){this.settled=!0;return}let o=-1,i=0;for(let l=0;l<n;l++){let c=0;for(let d=0;d<n;d++)Math.abs(t[d]-t[l])<=gi&&c++;c>i&&(o=l,i=c)}if(i<a)return;const s=t[o];for(let l=n-1;l>=0;l--)Math.abs(t[l]-s)>gi&&t.splice(l,1);this.settled=!0}warm(){!this.timer||this.warmTimer||this.settled||this.warmIntervalMs===0||this.ctx.state!=="running"||(this.warmTimer=setInterval(()=>{this.settled||this.sample(),(this.settled||this.ctx.state!=="running")&&this.coolDown()},this.warmIntervalMs))}coolDown(){this.warmTimer&&clearInterval(this.warmTimer),this.warmTimer=null}get ready(){return this.settled}sampleIfNotReady(){return this.ready?!0:(this.sample(),this.ready)}settledNow(){if(this.ctx.state!=="running"||!this.sampleIfNotReady())return!1;const t=typeof this.ctx.getOutputTimestamp=="function"?this.ctx.getOutputTimestamp():null;if(!t||!t.contextTime||!t.performanceTime||!Number.isFinite(t.contextTime)||!Number.isFinite(t.performanceTime))return!0;const n=t.contextTime-(this.timeOrigin+t.performanceTime)/1e3;return Math.abs(n-this.estimate())<=gi}whenSettled(t=1500){if(this.settledNow())return null;const n=this.perfNow()+t;return new Promise(a=>{const o=()=>{this.settledNow()?a(!0):this.perfNow()>=n?a(!1):setTimeout(o,2)};setTimeout(o,2)})}get offset(){return this.offsets.length||this.sample(),(this.heldBase()??this.estimate())+this.userOffsetMs/1e3}estimate(){return this.offsets.length?this.median():this.ctx.currentTime-this.sharedNow()}toContextTime(t){return t+this.offset}toSharedTime(t){return t-this.offset}get outputLatencyMs(){return this.readLatency(!1),this.latency===null?null:this.latency*1e3}start(){this.timer||(this.sample(),this.timer=setInterval(()=>this.sample(),this.intervalMs),this.stepThreshold>0&&(this.stepTimer=setInterval(()=>this.checkStep(),this.stepCheckMs)),this.warm(),this.ctx.addEventListener?.("sinkchange",this.onSink),this.pausedCtx=null,this.ctx.state!=="running"&&this.onState(),this.ctx.addEventListener?.("statechange",this.onState))}stop(){this.timer&&clearInterval(this.timer),this.timer=null,this.coolDown(),this.stepTimer&&clearInterval(this.stepTimer),this.stepTimer=null,this.clearPending(),this.revertUntil=-1/0,this.pausedCtx=null,this.pausedWall=0,this.ctx.removeEventListener?.("sinkchange",this.onSink),this.ctx.removeEventListener?.("statechange",this.onState)}readLatency(t){const n=this.perfNow();if(!t&&n-this.lastLatencyRead<this.latencyIntervalMs)return;this.lastLatencyRead=n;const a=this.ctx.outputLatency,o=this.ctx.baseLatency;this.latency=Number.isFinite(a)&&a>0?a:Number.isFinite(o)&&o>0?o:null}}class zh{id;term=0;peers=new Map;o;startWaits=0;caps;clock;channel=null;channelOption;locks;seq=0;lastSeq=new Map;leader=!1;joinedAt=0;heartbeat=null;grace=null;releaseLock=null;lockAbort=null;yielding=!1;stopAll=!1;roleListeners=new Set;peerListeners=new Set;snapshotListeners=new Set;messageListeners=new Set;swingListeners=new Set;appliedSwing=null;constructor(t){const n=globalThis;this.clock=t.clock,this.caps={...fi,...t.capabilities},t.setSwing&&(this.caps.swingRequests=!0),this.channelOption=t.channel??Eh,this.locks=t.locks===void 0?n.navigator?.locks??null:t.locks,this.id=t.instanceId??n.crypto?.randomUUID?.()??`p-${Math.random().toString(36).slice(2)}`,this.o={app:t.app,version:t.version,clock:t.clock,now:t.now??(()=>(n.performance.timeOrigin+n.performance.now())/1e3),audio:t.audio??(()=>"none"),hidden:t.hidden??(()=>n.document?.visibilityState==="hidden"),outputLatencyMs:t.outputLatencyMs??(()=>null),swing:t.swing??(()=>null),setSwing:t.setSwing??null,heartbeatMs:t.heartbeatMs??1e3,peerTimeoutMs:t.peerTimeoutMs??3e3,hiddenPeerTimeoutMs:t.hiddenPeerTimeoutMs??65e3,startLeadSeconds:t.startLeadSeconds??.2,minLeadSeconds:t.minLeadSeconds??.1,joinGraceMs:t.joinGraceMs??300,startGate:t.startGate??(()=>null),gatedStartLeadSeconds:t.gatedStartLeadSeconds??.3}}get isLeader(){return this.leader}get capabilities(){return{...this.caps}}async start(){this.channel||(this.channel=typeof this.channelOption=="string"?new BroadcastChannel(this.channelOption):this.channelOption,this.channel.onmessage=t=>this.receive(t.data),this.joinedAt=this.o.now(),this.clock.setAuthority(this),this.send({type:"hello",app:this.o.app,version:this.o.version,capabilities:this.caps,audio:this.o.audio(),outputLatencyMs:this.o.outputLatencyMs(),joinedAt:this.joinedAt}),this.locks?this.elect():this.grace=setTimeout(()=>{this.grace=null,this.elect()},this.o.joinGraceMs))}stop(){this.channel&&(this.heartbeat&&clearInterval(this.heartbeat),this.heartbeat=null,this.grace&&clearTimeout(this.grace),this.grace=null,this.yielding=!0,this.lockAbort?.abort(),this.lockAbort=null,this.releaseLock?.(),this.releaseLock=null,this.setLeader(!1),this.send({type:"bye"}),this.channel.onmessage=null,typeof this.channelOption=="string"&&this.channel.close(),this.channel=null,this.clock.setAuthority(null),this.peers.clear(),this.lastSeq.clear())}onRole(t){return this.roleListeners.add(t),()=>this.roleListeners.delete(t)}onPeers(t){return this.peerListeners.add(t),()=>this.peerListeners.delete(t)}onSnapshot(t){return this.snapshotListeners.add(t),()=>this.snapshotListeners.delete(t)}onMessage(t){return this.messageListeners.add(t),()=>this.messageListeners.delete(t)}onSwing(t){return this.swingListeners.add(t),()=>this.swingListeners.delete(t)}get swing(){return this.appliedSwing}publishState(){return!this.leader||!this.channel?!1:(this.broadcastState(),!0)}swingSettable(){if(this.leader||!this.channel)return!0;for(const t of this.peers.values())if(t.leader)return t.capabilities.swingRequests===!0;return!1}requestSwing(t){if(!Number.isFinite(t))return;const n=Math.min(to,Math.max(eo,t));if(this.leader){this.o.setSwing?.(n),this.channel&&this.broadcastState();return}this.send({type:"swing",swing:n})}sendSnapshot(t,n,a={}){this.send({type:"snapshot",op:t,slot:n,...a})}requestStart(t){this.gated(n=>this.startNow(t,n))||this.startNow(t)}startNow(t,n){if(!this.leader&&!this.knownLeader()&&this.becomeLeaderIfAlone(),this.leader){this.decideStart(n);return}this.send({type:"transport",action:"start",...t.beat!==void 0?{atBeat:t.beat}:{}})}gated(t){const n=++this.startWaits;if(this.clock.transport.running)return!1;let a=null;try{a=this.o.startGate()}catch{a=null}if(!a||typeof a.then!="function")return!1;const o=this.o.now(),i=()=>{n===this.startWaits&&t(o)};return a.then(i,i),!0}requestStop(t){if(this.startWaits++,!this.leader&&!this.knownLeader()&&this.becomeLeaderIfAlone(),this.leader){this.decideStop(t.all??!1);return}this.send({type:"transport",action:"stop",all:t.all??!1})}requestTempo(t){if(!this.leader&&!this.knownLeader()&&this.becomeLeaderIfAlone(),this.leader){this.decideTempo(t.bpm,t.atBeat,t.rampBeats);return}this.send({type:"tempo",bpm:t.bpm,...t.atBeat!==void 0?{atBeat:t.atBeat}:{},...t.rampBeats?{rampBeats:t.rampBeats}:{}})}decideStart(t){const n=this.clock.transport,a=this.o.now();if(n.isPlayingAt(a)&&n.stopTime===null){const o=n.nextBar(n.beatAt(a+this.o.minLeadSeconds));this.clock.commitStart(n.timeAt(o),0)}else{const o=a+this.o.startLeadSeconds;this.clock.commitStart(t===void 0?o:Math.max(t+this.o.gatedStartLeadSeconds,o),0)}this.broadcastState()}decideStop(t){this.stopAll=t,this.clock.commitStop(this.o.now()+this.o.minLeadSeconds,t),this.broadcastState(),this.stopAll=!1}decideTempo(t,n,a){const[o,i]=this.tempoRange();t=Math.min(i,Math.max(o,t));const s=this.clock.transport,l=this.o.now();if(!s.running){this.clock.commitTempo(t),this.broadcastState();return}const c=s.beatAt(l+this.o.minLeadSeconds),d=Math.max(n??pd(c,1),c);a&&a>0?(s.tempo.rampTempo(t,d,a),this.clock.applySnapshot(this.clock.toSnapshot())):this.clock.commitTempo(t,d),this.broadcastState()}tempoRange(){let[t,n]=this.caps.tempoRange;for(const a of this.peers.values())t=Math.max(t,a.capabilities.tempoRange[0]),n=Math.min(n,a.capabilities.tempoRange[1]);return t<=n?[t,n]:this.caps.tempoRange}broadcastState(){if(!this.leader)return;const t=this.o.swing(),n=typeof t=="number"&&Number.isFinite(t)?Math.min(to,Math.max(eo,t)):Th;this.send({type:"state",clock:this.clock.toSnapshot(),swing:n,leaderApp:this.o.app,...this.stopAll?{stopAll:!0}:{}}),this.noteSwing(n)}noteSwing(t){const n=md(t);if(!(n===null||n===this.appliedSwing)){this.appliedSwing=n;for(const a of[...this.swingListeners])a(n)}}receive(t){const n=Lh(t);if(!n||n.from===this.id)return;const a=this.lastSeq.get(n.from);if(!(a!==void 0&&n.seq<=a)){switch(this.lastSeq.set(n.from,n.seq),n.term>this.term&&n.type!=="state"&&(this.term=Math.max(this.term,n.term)),n.type){case"hello":case"heartbeat":{const o=this.peers.has(n.from);this.peers.set(n.from,{id:n.from,app:n.app,capabilities:{...fi,...n.capabilities},audio:n.audio,hidden:n.type==="heartbeat"?n.hidden:!1,leader:n.type==="heartbeat"?n.leader:!1,joinedAt:n.joinedAt,lastSeen:this.o.now(),outputLatencyMs:n.outputLatencyMs}),o||this.emitPeers(),n.type==="hello"&&(this.leader&&this.broadcastState(),this.sendHeartbeat()),this.elect();break}case"bye":this.peers.delete(n.from),this.lastSeq.delete(n.from),this.emitPeers(),this.elect();break;case"state":{if(n.term<this.term)return;if(this.leader){if(n.term===this.term&&this.outranks(n.from)){this.broadcastState();return}this.setLeader(!1)}this.term=n.term;for(const i of this.peers.values())i.leader=i.id===n.from;const o=this.peers.get(n.from);o?o.lastSeen=this.o.now():(this.peers.set(n.from,{id:n.from,app:n.leaderApp,capabilities:{...fi},audio:"none",hidden:!1,leader:!0,joinedAt:n.sentAt,lastSeen:this.o.now(),outputLatencyMs:null}),this.emitPeers()),this.clock.applySnapshot(n.clock),this.noteSwing(n.swing),n.stopAll&&this.clock.commitStop(n.clock.stopTime??this.o.now(),!0);break}case"transport":this.leader&&(n.action==="start"?this.gated(o=>{this.leader&&this.decideStart(o)})||this.decideStart():(this.startWaits++,this.decideStop(n.all??!1)));break;case"tempo":this.leader&&this.decideTempo(n.bpm,n.atBeat,n.rampBeats);break;case"swing":this.leader&&this.o.setSwing&&(this.o.setSwing(Math.min(to,Math.max(eo,n.swing))),this.broadcastState());break;case"snapshot":for(const o of[...this.snapshotListeners])o(n);break;case"ping":this.send({type:"pong",id:n.id,receivedAt:this.o.now()});break}for(const o of[...this.messageListeners])o(n)}}outranked(){if(!this.caps.canLead)return!0;for(const t of this.peers.values())if(t.capabilities.canLead&&t.capabilities.prefersLeader&&!this.caps.prefersLeader)return!0;return!1}elect(){if(!this.channel)return;const t=this.outranked();if(this.locks){if(t){if(this.yielding=!0,this.lockAbort?.abort(),this.lockAbort=null,this.releaseLock){const s=this.releaseLock;this.releaseLock=null,s()}return}if(this.yielding=!1,this.releaseLock||this.lockAbort)return;const i=new AbortController;this.lockAbort=i,this.locks.request(Sh,{signal:i.signal},()=>(this.lockAbort=null,!this.channel||this.yielding?Promise.resolve():new Promise(s=>{this.releaseLock=()=>{this.setLeader(!1),s()},this.setLeader(!0)}))).catch(()=>{}).finally(()=>{this.lockAbort===i&&(this.lockAbort=null),this.channel&&!this.releaseLock&&!this.lockAbort&&!this.yielding&&queueMicrotask(()=>this.elect())});return}if(this.grace)return;const n=(i,s,l)=>[i?0:1,s,l];let a=n(this.caps.prefersLeader,this.joinedAt,this.id),o=this.caps.canLead?this.id:null;for(const i of this.peers.values()){if(!i.capabilities.canLead)continue;const s=n(i.capabilities.prefersLeader,i.joinedAt,i.id);(o===null||s[0]<a[0]||s[0]===a[0]&&(s[1]<a[1]||s[1]===a[1]&&s[2]<a[2]))&&(a=s,o=i.id)}this.setLeader(o===this.id)}outranks(t){const n=this.peers.get(t);if(!n)return this.id<t;const a=[this.caps.prefersLeader?0:1,this.joinedAt],o=[n.capabilities.prefersLeader?0:1,n.joinedAt];return a[0]!==o[0]?a[0]<o[0]:a[1]!==o[1]?a[1]<o[1]:this.id<t}knownLeader(){return[...this.peers.values()].some(t=>t.leader)}becomeLeaderIfAlone(){!this.peers.size&&!this.locks&&this.caps.canLead&&this.setLeader(!0)}setLeader(t){if(t!==this.leader){this.leader=t,t&&(this.term+=1,this.broadcastState());for(const n of[...this.roleListeners])n(t?"leader":"follower");this.beat()}}beat(){if(!this.channel)return;const t=this.o.now();let n=!1;for(const a of[...this.peers.values()]){const o=(a.hidden?this.o.hiddenPeerTimeoutMs:this.o.peerTimeoutMs)/1e3;t-a.lastSeen>o&&(this.peers.delete(a.id),this.lastSeq.delete(a.id),n=!0)}n&&(this.emitPeers(),this.elect()),this.sendHeartbeat()}sendHeartbeat(){this.send({type:"heartbeat",app:this.o.app,leader:this.leader,audio:this.o.audio(),hidden:this.o.hidden(),outputLatencyMs:this.o.outputLatencyMs(),joinedAt:this.joinedAt,capabilities:this.caps})}emitPeers(){this.syncHeartbeat();const t=[...this.peers.values()];for(const n of[...this.peerListeners])n(t)}syncHeartbeat(){const t=!!this.channel&&this.peers.size>0;t&&!this.heartbeat?this.heartbeat=setInterval(()=>this.beat(),this.o.heartbeatMs):!t&&this.heartbeat&&(clearInterval(this.heartbeat),this.heartbeat=null)}get beating(){return this.heartbeat!==null}send(t){this.channel&&this.channel.postMessage(Ch(t,this.id,this.term,++this.seq,this.o.now()))}}const Dh="modulepreload",Bh=function(e){return"/lucy/"+e},sl={},qh=function(t,n,a){let o=Promise.resolve();if(n&&n.length>0){let s=function(d){return Promise.all(d.map(u=>Promise.resolve(u).then(p=>({status:"fulfilled",value:p}),p=>({status:"rejected",reason:p}))))};document.getElementsByTagName("link");const l=document.querySelector("meta[property=csp-nonce]"),c=l?.nonce||l?.getAttribute("nonce");o=s(n.map(d=>{if(d=Bh(d),d in sl)return;sl[d]=!0;const u=d.endsWith(".css"),p=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${d}"]${p}`))return;const f=document.createElement("link");if(f.rel=u?"stylesheet":Dh,u||(f.as="script"),f.crossOrigin="",f.href=d,c&&f.setAttribute("nonce",c),document.head.appendChild(f),u)return new Promise((m,g)=>{f.addEventListener("load",m),f.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${d}`)))})}))}function i(s){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=s,window.dispatchEvent(l),!l.defaultPrevented)throw s}return o.then(s=>{for(const l of s||[])l.status==="rejected"&&i(l.reason);return t().catch(i)})};var Rh=[[.125,"1/32"],[.25,"1/16"],[.5,"1/8"],[.75,"1/8 dotted"],[1,"1/4"],[1.5,"1/4 dotted"],[2,"1/2"]],Gi=[.25,.5,.75,1,1.5,2],Ph=4.9,oe={cutoff:{pow:[2e4,150/2e4],div:100,round:!0,zeroNull:!0},hpHz:{pow:[20,100],div:100,round:!0,zeroNull:!0},hpQ:{pow:[.7071,8/.7071],div:100,fixed:3},bpHz:{pow:[100,80],div:100,round:!0},bpQ:{pow:[.4,20],div:100,fixed:2},midHz:{pow:[200,25],div:100,round:!0},eqQ:{pow:[.3,20],div:100,fixed:2},ratio:{pow:[1,20],div:100,fixed:2},rate:{pow:[.05,200],div:100,fixed:3},driveTone:{exp2:[500,5],div:99,round:!0},delayTone:{exp2:[800,4],div:99,round:!0},hallTone:{exp2:[1500,3.7],div:100,round:!0},crunchRate:{pow:[4e3,44100/4e3],div:100,round:!0}},nt={fmt:"wet"},se={fmt:"pct"},jt={fmt:"db"},ja={fmt:"signedPct"},Tn={fmt:"num",suffix:" ms"},U={div:100};function T(e,t,n,a,o,i,s,l){var c={key:e,label:t,min:n,max:a,default:o,step:1,k:i,unit:null,format:s};if(l)for(var d in l)c[d]=l[d];return c}function Se(e){return e.map(function(t){return{value:t[0],label:t[1]}})}var pa=[{type:"lowpass",label:"Low-pass filter",hidden:!0,dials:[T("cutoff","Cutoff",0,100,0,1,{fmt:"hz",law:oe.cutoff,astrid:!0,zero:"open"})]},{type:"highpass",label:"High-pass filter",hidden:!0,dials:[T("cutoff","Cutoff",0,100,0,1,{fmt:"hz",law:oe.hpHz,astrid:!0,zero:"off"}),T("q","Resonance",0,100,0,2,{fmt:"q",law:oe.hpQ},{dsp:{law:oe.hpQ}})]},{type:"bandpass",label:"Band-pass filter",hidden:!0,dials:[T("centre_hz","Centre",0,100,53,1,{fmt:"hz",law:oe.bpHz,astrid:!0},{dsp:{law:oe.bpHz}}),T("q","Q",0,100,0,2,{fmt:"q",law:oe.bpQ},{dsp:{law:oe.bpQ}}),T("mix","Mix",0,100,100,3,nt,{dsp:U,unit:"%"})]},{type:"delay",label:"Delay",fixed:!0,tempoSynced:!0,dials:[T("delay_beats","Timing",.125,2,.75,1,{fmt:"tempoMs"},{step:null,unit:"beats",options:Se(Rh),overriddenBy:"beats_free",tempoSynced:!0}),T("feedback","Feedback",0,90,35,2,se,{dsp:U,unit:"%"}),T("mix","Wet/dry",0,100,0,3,nt,{dsp:U,unit:"%",astridKey:"wet"}),T("tone","Tone",0,100,100,4,{fmt:"hz",law:oe.delayTone,offAt:100},{dsp:{div:99},more:!0}),T("low_cut","Low cut",0,1e3,0,5,{fmt:"hz",zero:"off"},{unit:"Hz",curve:"log",more:!0}),T("mode","Mode",0,1,0,6,{fmt:"option"},{step:null,options:Se([[0,"Insert"],[1,"Send"]]),more:!0}),T("send","Send",0,100,100,7,se,{dsp:U,unit:"%",more:!0}),T("mod_send","Accent → send",-100,100,0,8,ja,{dsp:U,unit:"%",more:!0}),T("beats_free","Free time",0,2,0,9,{fmt:"freeBeats"},{step:.001,exact:!0,minOn:.125,unit:"beats",tempoSynced:!0,more:!0}),T("pingpong","Ping-pong",0,1,0,10,{fmt:"option"},{step:null,options:Se([[0,"Off"],[1,"On"]]),more:!0}),T("offset","Offset",0,100,0,11,{fmt:"offsetMs"},{dsp:U,unit:"%",tempoSynced:!0,more:!0}),T("width","Width",0,200,100,12,se,{dsp:{div:100,add:-1},unit:"%",more:!0})]},{type:"plate",label:"Reverb",fixed:!0,dials:[T("predelay","Pre-delay",0,200,0,1,Tn,{dsp:{div:1e3},unit:"ms"}),T("size","Size",0,100,50,2,{fmt:"fixed",div:100,add:.5,digits:2,suffix:"×"},{dsp:U,unit:"%"}),T("decay","Decay",0,100,50,3,se,{dsp:U,unit:"%"}),T("damping","Damping",0,100,0,4,se,{dsp:U,unit:"%"}),T("mix","Mix",0,100,0,5,nt,{dsp:U,unit:"%"})]},{type:"hall",label:"Hall",own:!0,dials:[T("size","Size",0,100,60,1,se,{dsp:U,unit:"%"}),T("decay","Decay",5,120,35,2,{fmt:"fixed",div:10,add:0,digits:1,suffix:" s"},{dsp:{div:10},unit:"s"}),T("predelay","Pre-delay",0,250,20,3,Tn,{dsp:{div:1e3},unit:"ms"}),T("tone","Tone",0,100,60,4,{fmt:"hz",law:oe.hallTone,astrid:!0},{dsp:{law:oe.hallTone}}),T("mix","Mix",0,100,25,5,nt,{dsp:U,unit:"%"}),T("low_cut","Low cut",0,1e3,120,6,{fmt:"hz",zero:"off"},{unit:"Hz",curve:"log",more:!0}),T("width","Width",0,100,100,7,se,{dsp:U,unit:"%",more:!0}),T("motion","Motion",0,100,30,8,se,{dsp:U,unit:"%",more:!0})]},{type:"ensemble",label:"Ensemble",own:!0,dials:[T("rate","Rate",0,100,35,1,{fmt:"rate",law:oe.rate},{dsp:{law:oe.rate}}),T("depth","Depth",0,100,60,2,se,{dsp:U,unit:"%"}),T("width","Width",0,100,80,3,se,{dsp:U,unit:"%"}),T("mix","Mix",0,100,50,4,nt,{dsp:U,unit:"%"}),T("voices","Voices",3,6,3,5,{fmt:"option"},{step:null,options:Se([[3,"3"],[6,"6"]]),more:!0}),T("vibrato","Vibrato",0,100,20,6,se,{dsp:U,unit:"%",more:!0})]},{type:"gate",label:"Gate",own:!0,tempoSynced:!0,pattern:!0,dials:[T("rate","Rate",4,16,4,1,{fmt:"option"},{step:null,options:Se([[4,"1/4"],[8,"1/8"],[16,"1/16"],[12,"1/8T"]])}),T("swing","Swing",0,100,0,3,se,{dsp:U,unit:"%"}),T("depth","Depth",0,100,90,4,se,{dsp:U,unit:"%"}),T("mix","Mix",0,100,100,5,nt,{dsp:U,unit:"%"}),T("steps","Steps",8,16,8,2,{fmt:"option"},{step:null,options:Se([[8,"8"],[16,"16"]]),more:!0}),T("mode","Mode",0,1,0,6,{fmt:"option"},{step:null,options:Se([[0,"Volume"],[1,"Filter"]]),more:!0}),T("smooth","Smooth",1,20,4,7,Tn,{unit:"ms",more:!0}),T("spread","Spread",0,100,0,8,se,{dsp:U,unit:"%",more:!0}),T("res","Resonance",0,100,20,9,se,{dsp:U,unit:"%",more:!0})]},{type:"crunch",label:"Crunch",own:!0,note:"Rate with no filter, then Bits: the S950 / SP-1200 grit.",dials:[T("rate","Rate",0,100,78,1,{fmt:"khz",law:oe.crunchRate},{step:.1,dsp:{law:oe.crunchRate}}),T("bits","Bits",4,16,12,2,{fmt:"num",suffix:"-bit"},{unit:"bits"}),T("hold","Steps",0,1,0,3,{fmt:"option"},{step:null,options:Se([[0,"Hard"],[1,"Smooth"]]),more:!0})]},{type:"flanger",label:"Flanger",dials:[T("rate","Rate",0,100,26,1,{fmt:"rate",law:oe.rate},{dsp:{law:oe.rate}}),T("depth","Depth",0,100,70,2,se,{dsp:U,unit:"%"}),T("feedback","Feedback",-90,90,50,3,ja,{dsp:U,unit:"%"}),T("mix","Mix",0,100,50,4,nt,{dsp:U,unit:"%"})]},{type:"chorus",label:"Chorus",dials:[T("rate","Rate",0,100,52,1,{fmt:"rate",law:oe.rate},{dsp:{law:oe.rate}}),T("depth","Depth",0,100,50,2,se,{dsp:U,unit:"%"}),T("spread","Spread",0,100,70,3,se,{dsp:U,unit:"%"}),T("mix","Mix",0,100,40,4,nt,{dsp:U,unit:"%"})]},{type:"phaser",label:"Phaser",dials:[T("rate","Rate",0,100,39,1,{fmt:"rate",law:oe.rate},{dsp:{law:oe.rate}}),T("depth","Depth",0,100,70,2,se,{dsp:U,unit:"%"}),T("stages","Stages",4,8,6,3,{fmt:"stages"},{step:null,options:Se([[4,"4"],[6,"6"],[8,"8"]])}),T("feedback","Feedback",0,90,30,4,se,{dsp:U,unit:"%"}),T("mix","Mix",0,100,50,5,nt,{dsp:U,unit:"%"})]},{type:"eq",label:"EQ",note:"Drag a dot: up and down for gain, sideways for frequency, the wheel for Q.",fold:"Values",dials:[T("low_db","Low",-18,18,0,1,jt,{unit:"dB"}),T("mid_db","Mid",-18,18,0,2,jt,{unit:"dB"}),T("mid_hz","Mid at",0,100,50,3,{fmt:"hz",law:oe.midHz,astrid:!0},{dsp:{law:oe.midHz}}),T("mid_q","Mid Q",0,100,40,5,{fmt:"q",law:oe.eqQ},{dsp:{law:oe.eqQ}}),T("high_db","High",-18,18,0,4,jt,{unit:"dB"}),T("low_hz","Low at",30,600,150,6,{fmt:"hz",astrid:!0},{unit:"Hz",curve:"log",more:!0}),T("lm_db","Low-mid",-18,18,0,8,jt,{unit:"dB",more:!0}),T("lm_hz","Low-mid at",60,1500,400,9,{fmt:"hz",astrid:!0},{unit:"Hz",curve:"log",more:!0}),T("lm_q","Low-mid Q",0,100,40,10,{fmt:"q",law:oe.eqQ},{dsp:{law:oe.eqQ},more:!0}),T("hm_db","High-mid",-18,18,0,11,jt,{unit:"dB",more:!0}),T("hm_hz","High-mid at",800,12e3,3500,12,{fmt:"hz",astrid:!0},{unit:"Hz",curve:"log",more:!0}),T("hm_q","High-mid Q",0,100,40,13,{fmt:"q",law:oe.eqQ},{dsp:{law:oe.eqQ},more:!0}),T("high_hz","High at",2e3,16e3,6e3,7,{fmt:"hz",astrid:!0},{unit:"Hz",curve:"log",more:!0})]},{type:"drive",label:"Drive",fixed:!0,dials:[T("drive_db","Drive",0,24,0,1,{fmt:"db",zero:"clean"},{unit:"dB",stepWhen:[{key:"curve",value:1,step:.1}]}),T("output_db","Output",-12,12,0,2,jt,{unit:"dB"}),T("mix","Mix",0,100,100,3,nt,{dsp:U,unit:"%"}),T("curve","Curve",0,1,0,4,{fmt:"option"},{step:null,options:Se([[0,"Smooth"],[1,"Acid"]]),more:!0}),T("tone","Tone",0,100,100,5,{fmt:"hz",law:oe.driveTone,offAt:100},{dsp:{div:99},more:!0}),T("bias","Bias",0,100,0,8,se,{dsp:U,unit:"%",more:!0}),T("mod_drive","Accent → drive",-100,100,0,6,ja,{dsp:U,unit:"%",more:!0}),T("mod_tone","Accent → tone",-100,100,0,7,ja,{dsp:U,unit:"%",more:!0})]},{type:"compressor",label:"Compressor",dials:[T("threshold_db","Threshold",-60,0,0,1,jt,{unit:"dB"}),T("ratio","Ratio",0,100,0,2,{fmt:"ratio",law:oe.ratio},{dsp:{law:oe.ratio}}),T("attack_ms","Attack",1,100,10,3,Tn,{unit:"ms"}),T("release_ms","Release",10,1e3,150,4,Tn,{unit:"ms"}),T("makeup_db","Makeup",0,24,0,5,jt,{unit:"dB"})]},{type:"width",label:"Width",note:"A mono sound has no sides, so width leaves it as it is.",dials:[T("width","Width",0,200,100,1,se,{dsp:U,unit:"%"}),T("balance","Balance",-100,100,0,2,{fmt:"balance"},{dsp:U})]},{type:"panner",label:"Panner",source:!0,note:"Moves the sound between left and right.",dials:[T("shape","Shape",0,3,0,2,{fmt:"option"},{step:null,options:Se([[0,"Sine"],[1,"Triangle"],[2,"Square, smoothed"],[3,"Random, smooth"]])}),T("rate","Rate",10,1e4,100,3,{fmt:"panRate"},{dsp:{div:1e3},unit:"Hz",taper:"rate"}),T("sync","Sync",0,128,0,4,{fmt:"option"},{step:null,unit:"beats",tempoSynced:!0,options:Se([[0,"Off"],[.25,"1/16"],[.5,"1/8"],[1,"1/4"],[2,"1/2"],[4,"1 bar"],[8,"2 bars"],[16,"4 bars"],[32,"8 bars"],[64,"16 bars"],[128,"32 bars"]])}),T("depth","Depth",0,100,60,5,se,{dsp:U,unit:"%"}),T("centre","Centre",-100,100,0,6,{fmt:"balance"},{dsp:U}),T("phase","Phase",0,360,0,7,{fmt:"num",suffix:"°"},{dsp:{div:360},more:!0,astridMore:!0}),T("smooth","Smooth",1,500,20,8,Tn,{dsp:{div:1e3},unit:"ms",more:!0,astridMore:!0}),T("stereo","Stereo in",0,1,0,9,{fmt:"option"},{step:null,options:Se([[0,"Move"],[1,"Balance"]]),more:!0,astridMore:!0})]},{type:"filter",label:"Filter",source:!0,note:"The VCF's filters, on the whole sound.",dials:[T("type","Type",0,2,0,2,{fmt:"option"},{step:null,options:Se([[0,"Low pass"],[1,"High pass"],[2,"Band pass"]])}),T("cutoff","Cutoff",20,2e4,2e3,4,{fmt:"filterHz"},{unit:"Hz",taper:"freq"}),T("resonance","Resonance",1,200,10,5,{fmt:"fixed",div:10,add:0,digits:1,suffix:""},{dsp:{div:10}}),T("model","Model",0,3,1,3,{fmt:"option"},{step:null,options:Se([[0,"Clean"],[1,"Ladder"],[2,"SVF"],[3,"Punch"]])}),T("shape","Shape",0,3,0,9,{fmt:"option"},{step:null,options:Se([[0,"Sine"],[1,"Triangle"],[2,"Square, smoothed"],[3,"Random, smooth"]])}),T("rate","Rate",10,1e4,100,10,{fmt:"panRate"},{dsp:{div:1e3},unit:"Hz",taper:"rate"}),T("sync","Sync",0,128,0,11,{fmt:"option"},{step:null,unit:"beats",tempoSynced:!0,options:Se([[0,"Off"],[.25,"1/16"],[.5,"1/8"],[1,"1/4"],[2,"1/2"],[4,"1 bar"],[8,"2 bars"],[16,"4 bars"],[32,"8 bars"],[64,"16 bars"],[128,"32 bars"]])}),T("depth","Depth",0,40,10,12,{fmt:"octaves"},{dsp:{div:10},unit:"oct"}),T("drive","Drive",0,100,0,6,se,{unit:"%",more:!0,astridMore:!0}),T("morph","Morph",0,100,0,7,se,{dsp:U,unit:"%",more:!0,astridMore:!0}),T("mix","Mix",0,100,100,8,nt,{dsp:U,unit:"%",more:!0,astridMore:!0})]}],Ih=pa.map(function(e){return e.type});pa.filter(function(e){return!e.hidden}).sort(function(e,t){return e.label.localeCompare(t.label,"en",{sensitivity:"base"})}).map(function(e){return e.type});var Oh={reverb:"plate"},Ki={};function gd(e){return typeof e=="string"&&/^plugin:[a-z0-9]+(?:[.-][a-z0-9]+)*$/.test(e)&&e.length<=71}function Jr(e){var t=Oh[e]||e;return Ih.indexOf(t)>=0||typeof t=="string"&&Ki[t]?t:null}function De(e){for(var t=Jr(e),n=0;n<pa.length;n++)if(pa[n].type===t)return pa[n];return t&&Ki[t]?Ki[t]:null}function _h(e,t){var n=De(e);if(!n)return null;for(var a=0;a<n.dials.length;a++)if(n.dials[a].key===t)return n.dials[a];return null}function cn(e,t){if(e.zeroNull&&t<=0)return null;var n=e.pow?e.pow[0]*Math.pow(e.pow[1],t/e.div):e.exp2[0]*Math.pow(2,e.exp2[1]*t/e.div);return e.fixed!==void 0?+n.toFixed(e.fixed):e.round?Math.round(n):n}function ho(e,t){var n=e.dsp;if(!n)return t;if(n.div)return n.add?t/n.div+n.add:t/n.div;var a=cn(n.law,t);return a===null?0:a}function bi(e,t){return Math.min(Ph,e*60/(t>0?t:120))}var ll=function(e){return e>0?"+":e<0?"−":""};function cl(e){return e==null?"open":e>=1e3?(e/1e3).toFixed(e>=1e4?0:1)+" kHz":e+" Hz"}function bd(e,t,n){var a=e.format,o;switch(a.fmt){case"db":return t===0&&a.zero?a.zero:ll(t)+Math.abs(t)+" dB";case"pct":return t+"%";case"wet":return t+"% wet";case"signedPct":return ll(t)+Math.abs(t)+"%";case"num":return t+a.suffix;case"fixed":return(a.add+t/a.div).toFixed(a.digits)+a.suffix;case"hz":return a.offAt!==void 0&&t>=a.offAt?"off":a.law?(o=cn(a.law,t),o===null?a.zero||"open":a.astrid?cl(o):o+" Hz"):t===0&&a.zero?a.zero:a.astrid?cl(t):t+" Hz";case"khz":return(cn(a.law,t)/1e3).toFixed(1)+" kHz";case"q":return"Q "+cn(a.law,t).toFixed(1);case"ratio":return cn(a.law,t).toFixed(1)+":1";case"rate":return o=cn(a.law,t),(o<1?o.toFixed(2):o<10?o.toFixed(1):o.toFixed(0))+" Hz";case"balance":return t===0?"centre":t<0?"L "+-t:"R "+t;case"stages":return t+" stages";case"option":for(var i=0;i<e.options.length;i++)if(e.options[i].value===t)return e.options[i].label;return String(t);case"tempoMs":return Math.round(bi(t,n)*1e3)+" ms";case"offsetMs":return t===0?"off":"right +"+Math.round(bi(.125*t/100,n)*1e3)+" ms";case"freeBeats":return t===0?"off":"free "+ +t.toFixed(3)+" beats · "+Math.round(bi(t,n)*1e3)+" ms";case"filterHz":return t<1e3?Math.round(t)+" Hz":t<1e4?(t/1e3).toFixed(2)+" kHz":(t/1e3).toFixed(1)+" kHz";case"octaves":return"± "+(t/10).toFixed(1)+" oct";case"panRate":return o=t/1e3,(o<1?o.toFixed(2):o<10?o.toFixed(1):o.toFixed(0))+" Hz · "+(1/o<10?+(1/o).toFixed(1):Math.round(1/o))+" s"}return String(t)}var Hh=1,Xo=["drive","delay","plate"];function jh(e){var t={};for(var n in e)n!=="format"&&(t[n]=e[n]);return t.format=function(a,o){return bd(e,a,o)},t}var ha=Xo.map(function(e){var t=De(e),n={type:e,label:t.label,dials:t.dials.map(jh)};return t.tempoSynced&&(n.tempoSynced=!0),n}),Wh={reverb:"plate"};function fo(e){var t=Wh[e]||e;return Xo.indexOf(t)>=0?t:null}function Qo(e){for(var t=fo(e),n=0;n<ha.length;n++)if(ha[n].type===t)return ha[n];return null}function yd(e,t){var n=Qo(e);if(!n)return null;for(var a=0;a<n.dials.length;a++)if(n.dials[a].key===t)return n.dials[a];return null}function Gn(e,t){if(e.stepWhen&&t){for(var n=0;n<e.stepWhen.length;n++)if(t[e.stepWhen[n].key]===e.stepWhen[n].value)return e.stepWhen[n].step}return e.step}function Bt(e,t,n){if(typeof t!="number"||!isFinite(t))return e.default;if(e.options){for(var a=e.options[0].value,o=1;o<e.options.length;o++)Math.abs(e.options[o].value-t)<Math.abs(a-t)&&(a=e.options[o].value);return a}if(e.exact)return t>0?t<e.minOn?e.minOn:t>e.max?e.max:t:0;var i=n>0&&n<1?Math.round(1/n):1;return Math.max(e.min,Math.min(e.max,Math.round(t*i)/i))+0}function Uh(){return{v:Hh,chain:ha.map(function(e){var t={};return e.dials.forEach(function(n){t[n.key]=n.default}),{id:e.type,type:e.type,bypass:!0,dials:t}})}}function Vh(e){return Gi.reduce(function(t,n){return Math.abs(n-e)<Math.abs(t-e)?n:t},Gi[0])}function yi(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function Gh(e){for(var t=Array.isArray(e)?e:yi(e)&&Array.isArray(e.chain)?e.chain:[],n=Array.isArray(e),a=Uh(),o={},i=[],s=0;s<t.length;s++){var l=t[s];if(yi(l)){var c=fo(l.type);if(!c){typeof l.type=="string"&&i.push(l.type);continue}if(o[c]){i.push(c);continue}o[c]=!0;var d=a.chain[Xo.indexOf(c)],u=yi(l.dials)?l.dials:{};c==="delay"&&u.mix===void 0&&u.wet!==void 0&&(u=Object.assign({},u,{mix:u.wet})),d.bypass=n?l.bypass===!0:l.bypass!==!1,Qo(c).dials.forEach(function(p){d.dials[p.key]=Bt(p,u[p.key])}),Kh(c,d.dials,u)}}return{state:a,dropped:i}}function Kh(e,t,n){for(var a=Qo(e),o=0;o<a.dials.length;o++){var i=a.dials[o];i.stepWhen&&(t[i.key]=Bt(i,n&&typeof n[i.key]=="number"?n[i.key]:t[i.key],Gn(i,t)))}}function Yi(e){return Gh(e).state}function Yh(e){return JSON.parse(JSON.stringify(e))}var Xh=28,Xi={drive:{bypass:0,drive_db:1,output_db:2,mix:3,curve:14,tone:15,mod_drive:16,mod_tone:17,bias:27},delay:{bypass:4,delay_beats:5,feedback:6,mix:7,tone:18,low_cut:19,mode:20,send:21,mod_send:22,beats_free:23,pingpong:24,offset:25,width:26},plate:{bypass:8,predelay:9,size:10,decay:11,damping:12,mix:13}};function Qi(e,t,n){if(t==="bypass")return n?0:1;var a=yd(e,t)||Qh(e,t);return a?ho(a,n):0}function Qh(e,t){var n=De(e);if(!n)return null;for(var a=0;a<n.dials.length;a++)if(n.dials[a].key===t)return n.dials[a];return null}var Zh={};ha.forEach(function(e){e.dials.forEach(function(t){Zh[e.type+"."+t.key]=t.format})});function vi(e,t){var n=new Float64Array(Xh),a=Yi(e);return a.chain.forEach(function(o){var i=Xi[o.type];n[i.bypass]=o.bypass?0:1,Object.keys(o.dials).forEach(function(s){n[i[s]]=Qi(o.type,s,o.dials[s])})}),n}var dl={1:"It failed to start.",2:"It crashed while playing.",3:"It made bad numbers (NaN, infinity or runaway level).",4:"It crashed when a dial moved.",5:"Its code is not loaded.",6:"It got stuck in a loop, so it was stopped."},Jh=["hard","pump","swell","blip","glide"],vd=16;function Tt(e){for(var t=[],n=0;n<vd;n++)t.push(e[n%e.length]);return t}var Zi=[{name:"Ducker",note:"The four-on-the-floor duck: every beat dips and comes back.",dials:{rate:4,steps:8,swing:0,depth:90,mode:0},levels:Tt([100]),shapes:Tt([1])},{name:"Tide",note:"One slow breath a bar.",dials:{rate:8,steps:16,swing:0,depth:85,mode:0},levels:Tt([15,35,60,85,100,85,60,35]),shapes:Tt([4])},{name:"Stutter",note:"A sixteenth gate with gaps.",dials:{rate:16,steps:16,swing:0,depth:100,mode:0},levels:[100,0,100,100,0,100,0,100,100,0,100,100,0,100,100,0],shapes:Tt([0])},{name:"Lope",note:"Swung eighths, short hits.",dials:{rate:8,steps:16,swing:50,depth:100,mode:0},levels:Tt([100,55,85,40,100,55,85,70]),shapes:Tt([3])},{name:"Embers",note:"Each eighth swells and cuts; the bar fades.",dials:{rate:8,steps:8,swing:0,depth:100,mode:0},levels:Tt([100,85,70,60,50,40,30,20]),shapes:Tt([2])},{name:"Sieve",note:"Filter mode: sixteenths open a low-pass, a climb at the end of the bar.",dials:{rate:16,steps:16,swing:0,depth:85,mode:1,res:35},levels:[100,20,55,25,95,25,60,35,100,20,55,25,70,80,90,100],shapes:[3,3,3,3,3,3,3,3,3,3,3,3,0,0,0,0]}],ef="Ducker";function wd(e){for(var t=String(e||"").toLowerCase(),n=0;n<Zi.length;n++){var a=Zi[n];if(a.name.toLowerCase()===t)return{name:a.name,dials:Object.assign({},a.dials),pattern:{levels:a.levels.slice(),shapes:a.shapes.slice()}}}return null}function ul(e,t,n,a){return typeof e!="number"||!isFinite(e)?a:(e=Math.round(e),e<t?t:e>n?n:e)}function es(e){for(var t=Zi[0],n=e&&typeof e=="object"?e:{},a=Array.isArray(n.levels)?n.levels:[],o=Array.isArray(n.shapes)?n.shapes:[],i={levels:[],shapes:[]},s=0;s<vd;s++)i.levels.push(ul(a[s],0,100,t.levels[s])+0),i.shapes.push(ul(o[s],0,Jh.length-1,t.shapes[s])+0);return i}function tf(e){var t=es(e),n=[],a,o,i;for(a=0;a<4;a++){for(i=0,o=3;o>=0;o--)i=i*101+t.levels[a*4+o];n.push([10+a,i])}for(a=0;a<2;a++){for(i=0,o=7;o>=0;o--)i=i*5+t.shapes[a*8+o];n.push([14+a,i])}return n}var Pn=[{id:"lfo",code:0,label:"Own LFO"},{id:"global:lfo1",code:1,label:"Global LFO 1",global:!0},{id:"global:lfo2",code:2,label:"Global LFO 2",global:!0},{id:"global:lfo3",code:3,label:"Global LFO 3",global:!0},{id:"global:lfo4",code:4,label:"Global LFO 4",global:!0}];(function(){for(var e=[],t=0;t<=48;t++)e.push((t?"L":"M")+(2+28*t/48).toFixed(2)+","+(9-6.5*Math.sin(2*Math.PI*t/48)).toFixed(2));return e.join(" ")})();var nf=/^[a-z][a-z0-9:_.-]{0,39}$/;function af(e){return typeof e=="string"&&e!=="lfo"&&nf.test(e)?e:void 0}function of(e){if(e==null||e==="lfo")return 0;for(var t=0;t<Pn.length;t++)if(Pn[t].id===e)return Pn[t].code;return-1}function rf(e){for(var t=1;t<Pn.length;t++)if(Pn[t].code===e)return Pn[t].id}var sf=["sine","triangle","saw-up","saw-down","square","random-hold","random-smooth"],lf={off:0,bar:4,"1/2":2,"1/4":1,"1/8":.5,"1/16":.25,"1/32":.125,"1/8T":1/3,"1/16T":1/6};function cf(e){var t=e&&!Array.isArray(e)&&Array.isArray(e.lfos)?e.lfos:e;if(!Array.isArray(t))return null;for(var n=[],a=0;a<33;a++)n.push(0);n[0]=1;for(var o=0;o<4;o++){var i=t[o],s=1+8*o;!i||typeof i!="object"||(n[s]=Math.max(0,sf.indexOf(i.wave)),n[s+1]=i.mode==="sync"?1:0,n[s+2]=i.hz,n[s+3]=i.syncBeats,n[s+4]=lf[i.grid]||0,n[s+5]=typeof i.amount=="number"?i.amount:1,n[s+6]=typeof i.offset=="number"?i.offset:0)}return n}var In=[{id:"none",code:-1,label:"None"},{id:"lfo",code:0,label:"Own LFO"},{id:"global:lfo1",code:1,label:"Global LFO 1",global:!0},{id:"global:lfo2",code:2,label:"Global LFO 2",global:!0},{id:"global:lfo3",code:3,label:"Global LFO 3",global:!0},{id:"global:lfo4",code:4,label:"Global LFO 4",global:!0}],df=/^[a-z][a-z0-9:_.-]{0,39}$/;function uf(e){return typeof e=="string"&&e!=="none"&&df.test(e)?e:void 0}function pf(e){if(e==null)return-1;for(var t=0;t<In.length;t++)if(In[t].id===e)return In[t].code;return-1}function hf(e){for(var t=1;t<In.length;t++)if(In[t].code===e)return In[t].id}function kd(e,t){return e==="filter"?uf(t):af(t)}function ff(e,t){return e==="filter"?pf(t):of(t)}function mf(e,t){return e==="filter"?hf(t):rf(t)}var gf=2,mo=3,pl=/^[A-Za-z0-9][A-Za-z0-9 _./:+-]{0,63}$/;function Ct(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}var bf=/^local:[A-Za-z0-9._@-]{1,200}$/,yf=/^\d+\.\d+\.\d+$/;function vf(e,t){var n=Ct(e)?e:{},a=t.slice(7),o={id:a,version:typeof n.version=="string"&&yf.test(n.version)?n.version:"0.0.0",url:"",name:a};return typeof n.url=="string"&&n.url.length<=2048&&(/^https?:\/\//.test(n.url)||bf.test(n.url))&&(o.url=n.url),typeof n.name=="string"&&n.name.trim()&&(o.name=n.name.trim().slice(0,40)),o}function xd(e){var t=e.plugin;return{id:t.id,version:t.version,url:t.url,name:e.label}}function wf(e){var t={},n=0;if(Ct(e))for(var a in e)n<16&&/^[a-z][a-z0-9_]{0,31}$/.test(a)&&typeof e[a]=="number"&&isFinite(e[a])&&(t[a]=e[a],n++);return t}function kf(e){return e.plugin?e.plugin.idBase:e.type}function ts(e,t){var n=De(e);if(!n)return null;var a={};(t||[]).forEach(function(d){d&&d.id&&(a[d.id]=!0)});for(var o=1,i=kf(n);a[i+"-"+o];)o++;var s={};n.dials.forEach(function(d){s[d.key]=d.default});var l={id:i+"-"+o,type:n.type,bypass:!1,dials:s};if(n.plugin&&(l.plugin=xd(n)),n.pattern){var c=wd(ef);Object.assign(l.dials,c.dials),l.pattern=c.pattern}return l}function xf(e){var t=De(e.type),n=/-(\d+)$/.exec(e.id||""),a=t?t.label:e.plugin&&e.plugin.name?e.plugin.name:e.type;return a+(n&&+n[1]>1?" "+n[1]:"")}function $f(e,t,n){var a=e.length-1,o=Math.max(0,Math.min(a,n));if(t<0||t>a||t===o)return e;var i=e.slice(),s=i.splice(t,1)[0];return i.splice(o,0,s),i}function Mf(e){return typeof e=="number"&&isFinite(e)?Vh(e):e}function hl(e,t,n){var a={};return e.dials.forEach(function(o){var i=t[o.key];i===void 0&&o.astridKey&&(i=t[o.astridKey]),n&&e.type==="delay"&&o.key==="delay_beats"&&(i=Mf(i)),a[o.key]=e.plugin?Bt(o,i,o.step):Bt(o,i)}),e.dials.forEach(function(o){o.stepWhen&&(a[o.key]=Bt(o,typeof t[o.key]=="number"?t[o.key]:a[o.key],Gn(o,a)))}),a}function Af(e,t){if(!(typeof t!="number"||!isFinite(t))){var n=e.dsp;if(!n)return t;if(n.div)return Math.round((n.add?t-n.add:t)*n.div*1e6)/1e6;for(var a=e.min,o=1/0,i=e.min;i<=e.max;i++){var s=cn(n.law,i),l=s===null?1/0:Math.abs(s-t);l<o&&(o=l,a=i)}return a}}var Ef={rate:"rate_hz"},Sf={rate:"rate_hz",sync:"sync_beats",smooth:"smooth_s"},Tf={cutoff:"cutoff_hz",rate:"rate_hz",sync:"sync_beats",depth:"depth_oct"};function Lf(e,t,n,a){var o={};return e.dials.forEach(function(i){if(!(i.more&&!i.astridMore)){var s=i.astridKey||(e.type==="panner"?Sf[i.key]:e.type==="filter"?Tf[i.key]:Ef[i.key])||i.key;o[i.key]=Af(i,t[s])}}),e.type==="eq"&&t.low_hz==null&&t.high_hz==null&&t.mid_q==null&&n.push(a+": EQ from before 2026-10-21 (first voicing) loads as the current one"),o}function Cf(e,t){var n=t>0?Math.floor(t):mo,a=[],o=[],i=[],s=!1,l=!1;Array.isArray(e)?(i=e,l=!0):Ct(e)&&Array.isArray(e.chain)&&(i=e.chain,s=e.v===1,l=e.schema===2);for(var c=[],d=0;d<i.length;d++){var u=i[d];if(Ct(u)&&!(u.type==="limiter"||u.fixed===!0)){var p=Jr(u.type),f=p&&De(p);if(!f&&!s&&gd(u.type)){if(c.length>=n){a.push(u.id||u.type);continue}for(var m=vf(u.plugin,u.type),g=m.id.split(".").pop(),b=1;c.some(function(w){return w.id===g+"-"+b});)b++;var h=typeof u.id=="string"&&pl.test(u.id)&&!c.some(function(w){return w.id===u.id})?u.id:g+"-"+b;c.push({id:h,type:u.type,bypass:u.bypass===!0,dials:wf(u.dials),plugin:m});continue}if(!f||s&&["drive","delay","plate"].indexOf(p)<0){typeof u.type=="string"&&a.push(u.type);continue}if(c.length>=n){a.push(u.id||p);continue}var y;Ct(u.params)&&!Ct(u.dials)?y=hl(f,Lf(f,u.params,o,u.id||p),l):y=hl(f,Ct(u.dials)?u.dials:{},l);var k=ts(p,c),v=typeof u.id=="string"&&pl.test(u.id)&&!c.some(function(w){return w.id===u.id})?u.id:k.id,A=s?u.bypass!==!1:u.bypass===!0,S={id:s?k.id:v,type:p,bypass:A,dials:y};if(f.plugin&&(S.plugin=xd(f)),f.pattern&&(S.pattern=es(u.pattern)),f.source){var x=Ct(u.params)&&!Ct(u.dials)?mf(p,Math.round(+u.params.source)):kd(p,u.source);x&&(S.source=x)}c.push(S)}}return{state:{v:gf,chain:c},dropped:a,notes:o}}function fa(e,t){return Cf(e,t).state}function ft(e){var t=De(e.type),n=[[0,e.bypass?0:1]];return t&&(t.dials.forEach(function(a){n.push([a.k,ho(a,e.dials[a.key])])}),t.pattern&&(n=n.concat(tf(e.pattern))),t.source&&n.push([1,ff(t.type,e.source)])),n}function Ff(e){var t=fa(e,8),n=[],a=t.chain.filter(function(o){if(o.plugin)return n.push(o.id+": ASTRID has no plugins"),!1;var i=De(o.type);return i&&i.own?(n.push(o.id+": ASTRID has no "+i.label),!1):!0}).map(function(o,i){var s=De(o.type),l={};i>=mo&&n.push(o.id+": ASTRID keeps three hacks"),s.dials.forEach(function(d){var u=o.dials[d.key];if(d.more&&!d.astridMore){u!==d.default&&n.push(o.id+"."+d.key);return}d.key==="delay_beats"&&Gi.indexOf(u)<0&&n.push(o.id+".delay_beats"),l[d.astridKey||d.key]=u});var c={id:o.id,type:o.type,bypass:o.bypass,dials:l};return o.source&&(c.source=o.source),c});return{hacks:a,lossy:n}}var Nf=18,$d=6.283185307179586;function Zo(e,t,n){return e<t?t:e>n?n:e}function zf(e,t,n,a,o){var i=Math.pow(10,n/40),s=$d*t/o,l=Math.cos(s),c=Math.sin(s),d,u,p,f,m,g,b,h;if(e===0||e===2){b=c/2*Math.SQRT2,h=2*Math.sqrt(i)*b;var y=e===0?1:-1;d=i*(i+1-y*(i-1)*l+h),u=y*2*i*(i-1-y*(i+1)*l),p=i*(i+1-y*(i-1)*l-h),f=i+1+y*(i-1)*l+h,m=-y*2*(i-1+y*(i+1)*l),g=i+1+y*(i-1)*l-h}else b=c/(2*a),d=1+b*i,u=-2*l,p=1-b*i,f=1+b/i,m=-2*l,g=1-b/i;return[d/f,u/f,p/f,m/f,g/f]}function Df(e,t,n){var a=$d*t/n,o=Math.cos(a),i=Math.sin(a),s=Math.cos(2*a),l=Math.sin(2*a),c=e[0]+e[1]*o+e[2]*s,d=-(e[1]*i+e[2]*l),u=1+e[3]*o+e[4]*s,p=-(e[3]*i+e[4]*l);return 10*Math.log10((c*c+d*d)/(u*u+p*p))}var fl={};function vt(e){return fl[e]||(fl[e]=_h("eq",e))}function Kt(e,t){var n=vt(t),a=e&&typeof e[t]=="number"&&isFinite(e[t])?e[t]:n.default;return Zo(a,n.min,n.max)}function Md(e){var t=function(n,a){return{id:n,kind:1,hz:ho(vt(a+"_hz"),Kt(e,a+"_hz")),db:Kt(e,a+"_db"),q:ho(vt(a+"_q"),Kt(e,a+"_q"))}};return[{id:"low",kind:0,hz:Kt(e,"low_hz"),db:Kt(e,"low_db"),q:Math.SQRT1_2},t("lowmid","lm"),t("mid","mid"),t("highmid","hm"),{id:"high",kind:2,hz:Kt(e,"high_hz"),db:Kt(e,"high_db"),q:Math.SQRT1_2}]}var go={low:{db:"low_db",hz:"low_hz"},lowmid:{db:"lm_db",hz:"lm_hz",q:"lm_q"},mid:{db:"mid_db",hz:"mid_hz",q:"mid_q"},highmid:{db:"hm_db",hz:"hm_hz",q:"hm_q"},high:{db:"high_db",hz:"high_hz"}},Bf=["low_db","low_hz","lm_db","lm_hz","lm_q","mid_db","mid_hz","mid_q","hm_db","hm_hz","hm_q","high_db","high_hz"];function qf(e,t,n){for(var a=Md(e),o=n.length,i=new Float64Array(o),s=[],l=t/2,c=0;c<a.length;c++){var d=a[c],u=new Float64Array(o);if(d.db!==0)for(var p=zf(d.kind,d.hz,d.db,d.q,t),f=0;f<o;f++){var m=n[f]<l?n[f]:l*.9999;u[f]=Df(p,m,t),i[f]+=u[f]}s.push(u)}return{total:i,bands:s}}function Rf(e){var t=vt("mid_hz").dsp.law;return Zo(t.div*Math.log(e/t.pow[0])/Math.log(t.pow[1]),0,100)}function Pf(e){var t=vt("mid_q").dsp.law;return Zo(t.div*Math.log(e/t.pow[0])/Math.log(t.pow[1]),0,100)}function If(e,t){return e==="mid_hz"?Rf(t):t}var Of={low:"Low",lowmid:"Low-mid",mid:"Mid",highmid:"High-mid",high:"High"};function _f(e,t,n){var a=[];function o(s,l){var c=vt(s),d=c.step||1;l=Zo(Math.round(l/d)*d,c.min,c.max),l===0&&(l=0),l!==Kt(e,s)&&a.push([s,l])}var i=go[t];return i&&(typeof n.db=="number"&&o(i.db,n.db),typeof n.hz=="number"&&n.hz>0&&o(i.hz,If(i.hz,n.hz)),i.q&&typeof n.q=="number"&&n.q>0&&o(i.q,Pf(n.q))),a}function Hf(e){var t=go[e],n=t?[t.db,t.hz].concat(t.q?[t.q]:[]):[];return n.map(function(a){return[a,vt(a).default]})}var Wa=typeof WeakMap=="function"?new WeakMap:null;function jf(e){var t=e&&e.output;if(!t||!t.context||typeof t.context.createAnalyser!="function")return null;var n=Wa&&Wa.get(e);return n||(n={node:null,users:0,handle:null},n.handle={open:function(){return e.status==="disposed"?null:(n.node||(n.node=t.context.createAnalyser(),n.node.fftSize=4096,n.node.smoothingTimeConstant=.8,n.node.minDecibels=-110,n.node.maxDecibels=0),n.users++===0&&t.connect(n.node),n.node)},close:function(){if(n.users!==0&&--n.users===0&&n.node)try{t.disconnect(n.node)}catch{}}},Wa&&Wa.set(e,n)),n.handle}function Wf(e,t,n){var a=n||{},o={};Bf.forEach(function(u){var p=e&&typeof e.getParam=="function"?e.getParam(t,u):void 0;o[u]=typeof p=="number"?p:vt(u).default});var i=e&&e.output&&e.output.context,s=a.sampleRate||i&&i.sampleRate||48e3,l=a.help||{},c=Md(o).map(function(u){var p=(u.db>0?"+":u.db<0?"−":"")+Math.abs(u.db)+" dB",f=u.hz>=1e3?(u.hz/1e3).toFixed(u.hz>=1e4?0:1)+" kHz":Math.round(u.hz)+" Hz";return{id:u.id,label:Of[u.id],kind:u.kind===0?"lowshelf":u.kind===1?"peak":"highshelf",hz:u.hz,db:u.db,q:u.q,moveHz:!0,moveQ:u.kind===1,minHz:u.id==="mid"?200:vt(go[u.id].hz).min,maxHz:u.id==="mid"?5e3:vt(go[u.id].hz).max,minQ:.3,maxQ:6,valueText:u.kind===1?p+" at "+f+", Q "+u.q.toFixed(1):p+(u.id==="low"?", shelf below ":", shelf above ")+f,help:l[u.id]}}),d=function(u){for(var p=0;p<u.length;p++)a.set(u[p][0],u[p][1])};return{type:"eqGraph",id:a.id,label:a.label||"EQ curve",range:Nf,sampleRate:s,on:a.on!==!1,bands:c,help:l.graph,response:function(u){return qf(o,s,u)},spectrum:a.spectrum===!1?void 0:jf(e)||void 0,onBand:function(u,p){d(_f(o,u,p))},onReset:function(u){d(Hf(u).filter(function(p){return p[1]!==o[p[0]]}))}}}var Uf="nc-fx@1",Vf=600,Gf=256,Kf=8,na=typeof WeakMap=="function"?new WeakMap:null;function Yf(e,t){var n=na&&na.get(e);return n||(n=(async function(){if(!e||!e.audioWorklet)throw new Error("nc-fx: AudioWorklet is not available in this context");if(t){await e.audioWorklet.addModule(String(t));return}var a=(await qh(async()=>{const{default:i}=await import("./worklet-source-D0sWGa7z.js");return{default:i}},[])).default,o=URL.createObjectURL(new Blob([a],{type:"text/javascript"}));try{await e.audioWorklet.addModule(o)}finally{URL.revokeObjectURL(o)}})(),na&&(na.set(e,n),n.catch(function(){na.delete(e)})),n)}function Wt(e,t){return typeof e=="number"&&isFinite(e)?e:t}function Ad(e,t,n,a){var o=Math.min(400,Math.max(20,Wt(t.bpm,120))),i=[],s=t.limiter==="soft"||t.limiter==="lookahead"?t.limiter:"off",l=t.bypassMode==="hold"?"hold":"run",c=Wt(t.preGain,1),d=Math.max(0,Wt(t.crossfade,.012)),u=Wt(t.maxDelaySeconds,void 0),p=e.createGain(),f=e.createGain(),m=e.createGain(),g=e.createGain(),b=null;t.modInput===!0&&(b=e.createGain(),b.channelCount=1,b.channelCountMode="explicit",b.channelInterpretation="discrete"),g.gain.value=0,p.connect(m),m.connect(f),g.connect(f);var h={node:null,status:"loading",error:null,disposed:!1,listeners:[],bpm:o,mUsers:0,lv:null,lvAt:0,clk:null},y=n(o);h.post=function(x){h.node?h.node.port.postMessage(x):h.disposed||(i.length>=Gf&&(i=a().concat([{t:"tempo",bpm:h.bpm,when:0}]),h.mUsers>0&&i.push({t:"meter",on:!0})),i.push(x))};function k(x){var w=i.map(function(M){var E=Object.assign({},M);return E.when>x||(E.when=0,E.t!=="clear"&&(E.snap=!0)),E});return i=[],w}h.emit=function(x){for(var w=0;w<h.listeners.length;w++)try{h.listeners[w](x)}catch(M){typeof console<"u"&&console.error(M)}},h.whenOf=function(x){return typeof x=="number"&&isFinite(x)&&x>0?x:0};var v=!1;h.tooFar=function(x){return typeof x=="number"&&x>e.currentTime+Vf?(!v&&typeof console<"u"&&(v=!0,console.warn("nc-fx: ignoring a time "+Math.round(x-e.currentTime)+" s ahead of AudioContext time; convert clock times with toContextTime() (see followClock)")),!0):!1};var A=Yf(e,t.moduleUrl).then(function(){if(!h.disposed){var x=Object.assign({bpm:o,bypassMode:l,limiter:s,preGain:c,maxDelaySeconds:u},y);x.pending=k(e.currentTime),h.node=new AudioWorkletNode(e,Uf,{numberOfInputs:b?2:1,numberOfOutputs:1,outputChannelCount:[2],channelCount:2,channelCountMode:"explicit",channelInterpretation:"speakers",processorOptions:x}),h.node.port.onmessage=function(M){var E=M.data;if(E&&E.t==="lv"&&h.mUsers>0)h.lv=E.d,h.lvAt=ml();else if(E&&E.t==="clk"&&E.d)h.clk={beat:E.d[0],frame:E.d[1],perFrame:E.d[2],locked:E.d[3]===1,bar:E.d[4]||4};else if(E&&E.t==="perr"&&h.onPluginError&&E.d)for(var F=0;F<(E.n|0);F++)h.onPluginError(E.d[2*F],E.d[2*F+1])},p.connect(h.node),b&&b.connect(h.node,0,1),h.node.connect(g);var w=e.currentTime;w<=0||d===0?(m.gain.value=0,g.gain.value=1):(m.gain.setValueAtTime(1,w),m.gain.linearRampToValueAtTime(0,w+d),g.gain.setValueAtTime(0,w),g.gain.linearRampToValueAtTime(1,w+d)),h.status="ready"}},function(x){h.status="unavailable",i=[],h.error=x});h.meterOpen=function(){return h.disposed||h.status==="unavailable"?!1:(h.mUsers++===0&&h.post({t:"meter",on:!0}),!0)},h.meterClose=function(){h.mUsers!==0&&--h.mUsers===0&&(h.lv=null,h.disposed||h.post({t:"meter",on:!1}))},h.levels=function(){return h.lv&&ml()-h.lvAt<Xf?h.lv:null};var S={};return h.meter=function(x,w){if(S[x])return S[x];var M=0,E={in:0,out:0,gr:0,pos:null,hz:null},F={open:function(){return h.meterOpen()?(M++,!0):!1},close:function(){M!==0&&(M--,h.meterClose())},read:function(){var z=M>0?h.levels():null;return E.in=0,E.out=0,E.gr=0,E.pos=null,E.hz=null,z&&w(z,E),E}};return S[x]=F,F},h.core={input:p,output:f,modInput:b,ready:A,get status(){return h.status},get error(){return h.error},latencySamples:s==="lookahead"?Math.max(1,Math.round(.0015*e.sampleRate)):0,limiter:s,setTempo:function(x,w){var M=Wt(x,NaN);!(M>0)||h.disposed||h.tooFar(w)||(h.bpm=Math.min(400,Math.max(20,M)),h.post({t:"tempo",bpm:h.bpm,when:h.whenOf(w)}),h.emit({effect:null,key:"tempo",value:h.bpm}))},getTempo:function(){return h.bpm},setBeat:function(x,w){var M=Wt(x,NaN);M!==M||h.disposed||h.tooFar(w)||h.post({t:"beat",beat:M,when:h.whenOf(w)})},freeRun:function(x){h.disposed||h.tooFar(x)||h.post({t:"free",when:h.whenOf(x)})},setBar:function(x,w){var M=Math.round(Wt(x,NaN));!(M>=1&&M<=16)||h.disposed||h.tooFar(w)||h.post({t:"bar",beats:M,when:h.whenOf(w)})},beatAt:function(x){var w=h.clk;if(!w)return null;var M=typeof x=="number"&&isFinite(x)?x:e.currentTime;return{beat:w.beat+(M*e.sampleRate-w.frame)*w.perFrame,bpm:w.perFrame*60*e.sampleRate,locked:w.locked,beatsPerBar:w.bar}},clear:function(x){var w=x&&typeof x=="object"?x:{at:x};if(!(h.disposed||h.tooFar(w.at))){var M=Wt(w.fadeMs,0);h.post({t:"clear",when:h.whenOf(w.at),fadeMs:M>0?Math.min(1e3,M):0})}},onChange:function(x){return h.listeners.push(x),function(){var w=h.listeners.indexOf(x);w>=0&&h.listeners.splice(w,1)}},dispose:function(){if(!h.disposed){if(h.disposed=!0,h.status="disposed",i=[],h.listeners.length=0,h.node){h.node.port.postMessage({t:"dispose"}),h.node.port.close();try{h.node.disconnect()}catch{}}[p,m,g,f,b].forEach(function(x){try{x&&x.disconnect()}catch{}})}}},h}var Xf=250;function ml(){return typeof performance<"u"&&performance.now?performance.now():Date.now()}function Ed(e,t){t.in=e[0],t.out=e[1]}function Sd(e,t){return e&&typeof e.meter=="function"?e.meter(t):null}function Td(e,t){var n=t||{};if(n.slots)return Qf(e,n);var a=Yi(n.state),o=Array.from(vi(a)),i=Ad(e,n,function(){return{program:o}},function(){return[{t:"load",program:Array.from(vi(a)),when:0}]}),s=i.core;function l(c){return a.chain[Xo.indexOf(c)]}return s.setParam=function(c,d,u,p){var f=fo(c);if(!(!f||i.disposed||i.tooFar(p))){var m=l(f),g;if(d==="bypass")g=!!u;else{var b=yd(f,d);if(!b)return;g=Bt(b,u,Gn(b,m.dials))}return d==="bypass"?m.bypass=g:m.dials[d]=g,i.post({t:"p",i:Xi[f][d],v:Qi(f,d,g),when:i.whenOf(p)}),i.emit({effect:f,key:d,value:g}),Qo(f).dials.forEach(function(h){if(!(!h.stepWhen||!h.stepWhen.some(function(v){return v.key===d}))){var y=m.dials[h.key],k=Bt(h,y,Gn(h,m.dials));k!==y&&(m.dials[h.key]=k,i.post({t:"p",i:Xi[f][h.key],v:Qi(f,h.key,k),when:i.whenOf(p)}),i.emit({effect:f,key:h.key,value:k}))}}),g}},s.meter=function(){return i.meter("",Ed)},s.getParam=function(c,d){var u=fo(c);if(u){var p=l(u);return d==="bypass"?p.bypass:p.dials[d]}},s.getState=function(){return Yh(a)},s.setState=function(c,d){i.disposed||i.tooFar(d&&d.at)||(a=Yi(c),i.post({t:"load",program:Array.from(vi(a)),when:i.whenOf(d&&d.at)}),i.emit({effect:null,key:null,value:null}))},s}function Qf(e,t){var n=t.slots===!0?mo:Math.max(1,Math.min(Kf,Math.floor(+t.slots)||mo)),a=fa(t.state,n),o=1,i={},s={};function l(x){return!gd(x.type)||De(x.type)!==null}function c(x){var w=De(x.type);return w&&w.plugin?w.plugin.engine:x.type}function d(x){return i[x.id]||(i[x.id]=o++),i[x.id]}function u(x){return x.filter(l).map(function(w){return{uid:d(w),type:c(w),program:ft(w)}})}function p(){return a.chain.filter(l).map(function(x){return i[x.id]})}var f=u(a.chain),m=p(),g=null,b=Ad(e,t,function(){return{slots:n,chain:f,order:m}},function(){return[{t:"sync",chain:u(a.chain),order:p(),when:0}].concat(g?[{t:"lfos",d:g,when:0}]:[])}),h=b.core;b.onPluginError=function(x,w){for(var M in i)i[M]===x&&(s[M]=w,b.emit({effect:M,key:"error",value:w}))};function y(x){var w;for(w=0;w<a.chain.length;w++)if(a.chain[w].id===x)return a.chain[w];var M=Jr(x);if(M){for(w=0;w<a.chain.length;w++)if(a.chain[w].type===M)return a.chain[w]}return null}function k(x,w){var M=d(x);b.post({t:"add",uid:M,type:c(x),when:w}),ft(x).forEach(function(E){b.post({t:"ps",uid:M,k:E[0],v:E[1],when:w,snap:!0})})}function v(x){b.post({t:"order",uids:p(),when:x})}function A(x,w){var M={};a.chain.forEach(function(z){M[z.id]=z});var E=p().join();x.chain.forEach(function(z){var G=M[z.id];if(!l(z)){delete i[z.id];return}if(!G||G.type!==z.type||!i[z.id]){delete i[z.id],delete s[z.id],k(z,w);return}var D={};ft(G).forEach(function(R){D[R[0]]=R[1]}),ft(z).forEach(function(R){D[R[0]]!==R[1]&&b.post({t:"ps",uid:i[z.id],k:R[0],v:R[1],when:w})})});var F={};x.chain.forEach(function(z){F[z.id]=!0}),Object.keys(i).forEach(function(z){F[z]||delete i[z]}),Object.keys(s).forEach(function(z){F[z]||delete s[z]}),a=x,p().join()!==E&&v(w)}var S=h.dispose;return h.dispose=function(){S()},h.slots=n,h.meter=function(x){return x==null||x===""?b.meter("",Ed):b.meter("#"+x,function(w,M){var E=y(x),F=E?i[E.id]:0,z=w[2];if(F){for(var G=3,D=0;D<z;D++,G+=4)if(w[G]===F){M.in=w[G+1],M.out=w[G+2],M.gr=w[G+3],E.type==="panner"?(M.pos=M.gr>=.5?M.gr-2:null,M.gr=0):E.type==="filter"&&(M.hz=M.gr>=1?M.gr:null,M.gr=0);return}}})},h.setParam=function(x,w,M,E){var F=y(x);if(!(!F||b.disposed||b.tooFar(E))){var z=De(F.type),G,D=null;if(!z)return w!=="bypass"?void 0:(F.bypass=!!M,b.emit({effect:F.id,key:w,value:F.bypass}),F.bypass);if(w==="bypass")G=!!M;else{for(var R=0;R<z.dials.length;R++)z.dials[R].key===w&&(D=z.dials[R]);if(!D)return;G=Bt(D,M,Gn(D,F.dials))}var _={},Y={};ft(F).forEach(function(O){_[O[0]]=O[1]}),z.dials.forEach(function(O){O.stepWhen&&(Y[O.key]=F.dials[O.key])}),w==="bypass"?F.bypass=G:F.dials[w]=G,z.dials.forEach(function(O){O.stepWhen&&(F.dials[O.key]=Bt(O,F.dials[O.key],Gn(O,F.dials)))});var Q=b.whenOf(E),P=i[F.id];return P&&ft(F).forEach(function(O){(_[O[0]]!==O[1]||D&&O[0]===D.k)&&b.post({t:"ps",uid:P,k:O[0],v:O[1],when:Q})}),b.emit({effect:F.id,key:w,value:G}),Object.keys(Y).forEach(function(O){O!==w&&F.dials[O]!==Y[O]&&b.emit({effect:F.id,key:O,value:F.dials[O]})}),G}},h.getParam=function(x,w){var M=y(x);if(M)return w==="bypass"?M.bypass:M.dials[w]},h.setPattern=function(x,w,M){var E=y(x);if(!(!E||!E.pattern||b.disposed||b.tooFar(M))){var F=w&&typeof w=="object"?w:{},z=es({levels:Array.isArray(F.levels)?F.levels:E.pattern.levels,shapes:Array.isArray(F.shapes)?F.shapes:E.pattern.shapes}),G={};ft(E).forEach(function(_){G[_[0]]=_[1]}),E.pattern=z;var D=i[E.id],R=b.whenOf(M);return D&&ft(E).forEach(function(_){G[_[0]]!==_[1]&&b.post({t:"ps",uid:D,k:_[0],v:_[1],when:R})}),b.emit({effect:E.id,key:"pattern",value:JSON.parse(JSON.stringify(z))}),JSON.parse(JSON.stringify(z))}},h.getPattern=function(x){var w=y(x);return w&&w.pattern?JSON.parse(JSON.stringify(w.pattern)):void 0},h.setSource=function(x,w,M){var E=y(x),F=E&&De(E.type);if(!E||!F||!F.source||b.disposed||b.tooFar(M))return!1;var z=kd(E.type,w),G={};ft(E).forEach(function(_){G[_[0]]=_[1]}),z?E.source=z:delete E.source;var D=i[E.id],R=b.whenOf(M);return D&&ft(E).forEach(function(_){G[_[0]]!==_[1]&&b.post({t:"ps",uid:D,k:_[0],v:_[1],when:R})}),b.emit({effect:E.id,key:"source",value:z===void 0?null:z}),z},h.getSource=function(x){var w=y(x);return w?w.source:void 0},h.setGlobalLfos=function(x){b.disposed||(g=cf(x),b.post({t:"lfos",d:g,when:0}))},h.setGatePattern=function(x,w,M){var E=y(x),F=wd(w);return!E||!E.pattern||!F||b.disposed||b.tooFar(M)?!1:(Object.keys(F.dials).forEach(function(z){h.setParam(E.id,z,F.dials[z],M)}),h.setPattern(E.id,F.pattern,M),!0)},h.getState=function(){return JSON.parse(JSON.stringify(a))},h.setState=function(x,w){b.disposed||b.tooFar(w&&w.at)||(A(fa(x,n),b.whenOf(w&&w.at)),b.emit({effect:null,key:null,value:null}))},h.addEffect=function(x,w){var M=w||{},E=ts(x,a.chain);if(!(!E||a.chain.length>=n||b.disposed||b.tooFar(M.at))){if(M.dials){var F=fa({v:2,chain:[{id:E.id,type:E.type,dials:M.dials}]},1).chain[0];E.dials=F.dials}M.bypass===!0&&(E.bypass=!0);var z=a.chain.slice(),G=typeof M.index=="number"?Math.max(0,Math.min(z.length,M.index)):z.length;return z.splice(G,0,E),A({v:2,chain:z},b.whenOf(M.at)),b.emit({effect:E.id,key:"chain",value:"add"}),E.id}},h.removeEffect=function(x,w){var M=y(x),E=w&&w.at;return!M||b.disposed||b.tooFar(E)?!1:(A({v:2,chain:a.chain.filter(function(F){return F!==M})},b.whenOf(E)),b.emit({effect:M.id,key:"chain",value:"remove"}),!0)},h.moveEffect=function(x,w,M){var E=y(x),F=M&&M.at;if(!E||b.disposed||b.tooFar(F))return!1;var z=$f(a.chain,a.chain.indexOf(E),w);return z===a.chain?!1:(A({v:2,chain:z},b.whenOf(F)),b.emit({effect:E.id,key:"chain",value:"move"}),!0)},h.getChain=function(){return a.chain.map(function(x){var w={id:x.id,type:x.type,name:xf(x),bypass:x.bypass};if(x.plugin){var M=s[x.id]||0,E=!l(x)||M===5;w.plugin={id:x.plugin.id,version:x.plugin.version,url:x.plugin.url,name:x.plugin.name,status:E?"missing":M?"failed":"ready"},M&&!E&&(w.plugin.error=dl[M]||dl[2])}return w})},h.toAstrid=function(){return Ff(a)},h}function gl(e,t){return typeof e=="number"?e:e?typeof e.bpmAt=="function"?+e.bpmAt(t||0):typeof e.bpm=="number"?e.bpm:NaN:NaN}function Zf(e,t,n){var a=n||{},o=a.mapper&&typeof a.mapper.toContextTime=="function"?a.mapper:null,i=typeof a.toAudioTime=="function"?a.toAudioTime:o?function(h){return o.toContextTime(h)}:t&&t.timebase==="shared"?null:function(h){return h},s=typeof a.now=="function"?a.now:o&&typeof o.sharedNow=="function"?function(){return o.sharedNow()}:null,l=t&&t.transport?t.transport:t,c=l&&l.tempo?l.tempo:l,d=!1;function u(h){if(!i){!d&&typeof console<"u"&&(d=!0,console.warn("nc-fx followClock: a shared clock needs { mapper } (AudioClockMapper) or { toAudioTime }; applying tempo changes at once"));return}if(!(!l||typeof l.timeAt!="function"||typeof h!="number")){var y=i(l.timeAt(h));return typeof y=="number"&&isFinite(y)?y:void 0}}function p(){var h=s&&l&&typeof l.beatAt=="function"?l.beatAt(s()):NaN;if(!isFinite(h)){var y=l&&typeof l.bpm=="number"?l.bpm:gl(c,0);y>0&&e.setTempo(y);return}var k=gl(c,h);k>0&&e.setTempo(k);for(var v=c&&(c.points||c.tempoPoints)||[],A=0;A<v.length;A++){var S=v[A];if(S.beat>h&&S.bpm>0){var x=u(S.beat);x!==void 0&&e.setTempo(S.bpm,x)}}}var f=typeof e.setBeat=="function";function m(){var h=l&&l.meter,y=h&&typeof h.beatsPerBar=="number"?h.beatsPerBar:0;f&&y>=1&&typeof e.setBar=="function"&&e.setBar(y)}function g(h){if(!(!i||typeof h!="number"||!isFinite(h))){var y=i(h);return typeof y=="number"&&isFinite(y)?y:void 0}}function b(){if(f){if(m(),!l||!l.running){e.freeRun();return}var h=s&&typeof l.beatAt=="function"?l.beatAt(s()):NaN;isFinite(h)&&e.setBeat(h,u(h))}}return p(),b(),!t||typeof t.onChange!="function"?function(){}:t.onChange(function(h){h&&(h.kind==="tempo"&&h.bpm>0?e.setTempo(h.bpm,u(h.atBeat)):h.kind==="snapshot"?(p(),b()):h.kind==="start"?(p(),f&&typeof h.beat=="number"&&isFinite(h.beat)&&(m(),e.setBeat(h.beat,g(h.at)))):h.kind==="stop"&&f&&e.freeRun(g(h.at)))})}const Ld="/lucy/assets/worklet-CWLpaBbc.js";var Jf="nc-ui",em={color:{paper:"#F5F5F5",ink:"#242424","ink-label":"#242424",white:"#FFFFFF",ivory:"#FBFBFB",surf:"#EAEAEA",accent:"#003153","accent-wash":"rgba(0,49,83,0.07)","astrid-orange":"#EB512E","petra-blue":"#0A94D6","olive-green":"#8A9230","hacks-grey":"#8C8C8C","lucy-purple":"#9B30FF","calliope-pink":"#FC409F","aria-magma":"#FF2A3D","vane-indigo":"#3A2FB0","layers-slate":"#6282AD","layers-mauve":"#9A7096","layers-clay":"#A87062","layers-sand":"#987B4B","ramp-1":"#B5B5B5","ramp-2":"#9E9E9E","ramp-3":"#878787","ramp-4":"#707070","ramp-5":"#5A5A5A","ramp-6":"#434343","ramp-7":"#2C2C2C","looper-gray":"#3F4448","triki-charcoal":"#2E2E2E","nyx-amber":"#BF8001","paper-bright":"#FCFCFC","accent-pad":"#1A6193","accent-velocity-min":"#477399","strip-3":"#E9E9E9","strip-4":"#E4E4E4","strip-5":"#DFDFDF","strip-6":"#DADADA","strip-7":"#D5D5D5","strip-8":"#D0D0D0","shade-1":"#F3F3F3","shade-2":"#EEEEEE","shade-3":"#E9E9E9","shade-4":"#E4E4E4","shade-5":"#FAFAFA","shade-6":"#EDEDED","shade-7":"#E0E0E0","shade-8":"#D3D3D3","sub-0":"#595959","sub-1":"#575757","sub-2":"#555555","sub-3":"#535353","sub-4":"#515151","div-0":"#DDDDDD","div-1":"#F2F2F2","div-2":"#E5E5E5","div-3":"#D8D8D8","div-4":"#CCCCCC",drawer:"#F1F1F1","mf-1":"#F2F2F2","mf-2":"#EFEFEF","mf-3":"#ECECEC","mf-4":"#E8E8E8","skeleton-hi":"#F0F0F0","map-off":"#9F9F9F",red:"hsl(8 55% 44%)","red-soft":"hsl(8 55% 44% / .5)","red-tension":"#A04A3F",amber:"#9A6B34","amber-stale":"hsl(38 50% 38%)",slate:"#56688C",plum:"#774A84","filter-blue":"#3E6FB0","filter-accent":"#315873","filter-red":"#B8443A","eq-blue-gray":"#B3C2D2","tw-gray-50":"oklch(98.5% 0.002 247.839)","tw-gray-100":"oklch(96.7% 0.003 264.542)","tw-gray-600":"oklch(44.6% 0.03 256.802)","tw-gray-700":"oklch(37.3% 0.034 259.733)","tw-gray-800":"oklch(27.8% 0.033 256.848)","tw-gray-900":"oklch(21% 0.034 264.665)","tw-red-500":"oklch(63.7% 0.237 25.331)","tw-red-600":"oklch(57.7% 0.245 27.325)","tw-red-700":"oklch(50.5% 0.213 27.518)","tw-red-50":"oklch(97.1% 0.013 17.38)","tw-red-300":"oklch(80.8% 0.114 19.571)","tw-red-400":"oklch(70.4% 0.191 22.216)",black:"#000000"}},ns={"surface-page":"#F5F5F5",text:"#242424","text-sub":"#595959","brand-ink":"#2E2E2E",divider:"#DDDDDD","surface-raised":"#EAEAEA",accent:"#003153","accent-tint":"#D8DDE2","accent-soft":"rgba(0,49,83,0.1)","accent-faint":"rgba(0,49,83,0.35)","on-accent":"#F5F5F5",danger:"hsl(8 55% 44%)","danger-soft":"hsl(8 55% 44% / .5)",warning:"#9A6B34","warning-text":"hsl(38 50% 38%)","module-bg-adjacent-1":"#F3F3F3","module-bg-adjacent-2":"#EEEEEE","module-bg-adjacent-3":"#E9E9E9","module-bg-adjacent-4":"#E4E4E4","module-bg-stack-1":"#FAFAFA","module-bg-stack-2":"#EDEDED","module-bg-stack-3":"#E0E0E0","module-bg-stack-4":"#D3D3D3","module-sub-stack-1":"#575757","module-sub-stack-2":"#555555","module-sub-stack-3":"#535353","module-sub-stack-4":"#515151","module-div-stack-1":"#F2F2F2","module-div-stack-2":"#E5E5E5","module-div-stack-3":"#D8D8D8","module-div-stack-4":"#CCCCCC","module-pad":"24px","module-pad-y-desktop":"28px","module-pad-x-desktop":"32px","module-pad-x-slim":"14px","module-slim-column":"120px","stack-card-pad-y":"20px","section-gap":"48px","section-rule-gap":"40px","font-ui":"'Inter', 'Geist', sans-serif","font-readout":"'IBM Plex Mono', monospace","title-size":"24px","title-size-slim":"18px","title-weight":"400","title-tracking":"-.01em","label-size":"11px","label-weight":"500","label-tracking":".14em","readout-size":"12px","readout-size-small":"11px","body-size":"13px","slider-track":"#DDDDDD","slider-progress":"#003153","slider-thumb":"#242424","slider-thumb-size":"11px","focus-ring":"#003153",playhead:"#003153","playhead-width":"2px","playhead-offset":"1px","slot-size":"14px","slot-span":"60px","slot-block":"48px","beat-gap":"8px","row-inset":"8px","marker-width":"4px","slot-radius":"2px","slot-gap":"2px","slot-font-size":"9px","slot-filled-bg":"#EAEAEA","slot-active-bg":"#003153","slot-active-ink":"#F5F5F5","slot-dot":"3px","slot-dot-playing":"5px","sparkle-size":"14px","sparkle-icon-size":"12px","label-on-fill-dark":"#242424","label-on-fill-light":"#FFFFFF","skeleton-highlight":"#F0F0F0","transition-feedback":".15s","motion-fade":".2s","motion-fade-easing":"ease","motion-fade-out":".25s","motion-fade-out-easing":"ease-out","motion-slide":".22s","motion-slide-easing":"ease-out","motion-press-easing":"ease-out","motion-thumb":".15s","motion-thumb-easing":"ease","motion-meter-rise":"0s","motion-meter-fall":".2s","motion-meter-easing":"linear","motion-meter-hold":"1.5s","meter-fill":"#1A6193","meter-peak":"rgba(26,97,147,0.4)","meter-hold-mark":"#003153","meter-clip":"hsl(8 55% 44%)","meter-track":"#DDDDDD","meter-width":"8px","clip-size":"6px","fx-level-bar":"3px","fx-level-height":"20px","fx-level-fold-length":"48px","fx-level-in":"#1A6193","fx-level-out":"#003153","fx-level-hot":"#EB512E","fader-height":"148px","fader-cap-width":"28px","fader-cap-height":"14px","fader-cap":"#242424","fader-cap-line":"#F5F5F5","fader-cap-master":"#003153","strip-bg":"#F3F3F3","strip-alt-bg":"#EEEEEE","strip-shade-1":"#F3F3F3","strip-shade-2":"#EEEEEE","strip-shade-3":"#E9E9E9","strip-shade-4":"#E4E4E4","strip-shade-5":"#DFDFDF","strip-shade-6":"#DADADA","strip-shade-7":"#D5D5D5","strip-shade-8":"#D0D0D0","strip-divider":"#DDDDDD","strip-hacks-text":"#8C8C8C","fader-track":"rgba(36,36,36,0.25)","strip-width":"88px","strip-width-master":"112px","fx-card-width":"232px","strip-fold-width":"40px","eq-graph-height":"168px","eq-graph-height-max":"248px","level-steps-height":"96px","level-steps-height-max":"192px","level-steps-curve":"#003153","level-steps-bar":"rgba(0,49,83,0.14)","level-steps-free":"#56688C","eq-node-size":"8px","eq-graph-bg":"#FCFCFC","eq-curve":"#003153","eq-fill":"#3E6FB0","eq-grid":"#DDDDDD","eq-spectrum":"#56688C","eq-band-1":"#8A9230","eq-band-2":"#EB512E","eq-band-3":"#0A94D6","eq-band-4":"#9B30FF","eq-band-5":"#BF8001","eq-panel-layer":"10","fx-fold-width":"120px","fx-fold-width-slim":"60px","head-margin-compact":"12px","scale-size":"9px","focus-width":"1px","focus-width-strong":"2px","target-min":"44px","target-min-coarse":"44px",hairline:"1px","rule-strong":"2px","trigger-dot":"6px","filter-lowpass":"#3E6FB0","filter-highpass":"#315873","filter-bandpass":"#B8443A","curve-stroke":"1.5","trace-stroke":"1.25","grid-stroke":"1","toast-bg":"#242424","toast-text":"#F5F5F5","toast-action":"#FFFFFF","toast-font-size":"12px","toast-pad-x":"16px","toast-gap":"8px","toast-radius":"2px","toast-offset":"16px","toast-anchor-gap":"8px","toast-target":"44px","move-size":"32px","move-icon":"16px","move-gap":"4px","move-row-gap":"8px","move-label-width":"64px","on-danger":"#F5F5F5","dialog-scrim":"rgba(36,36,36,0.35)","fill-rack":"#E2E2E2","fill-panel":"#FCFCFC","fill-cell":"#E4E4E4","fill-radius":"6px","fill-cell-radius":"3px","fill-gutter":"4px","dialog-width":"320px","dialog-pad":"16px","dialog-gap":"12px","dialog-button-gap":"8px","dialog-radius":"2px","dialog-leading":"1.35","module-gap":"8px","control-gap":"4px","header-gap":"12px","head-margin":"32px","name-width":"48px","slider-pitch":"20px","knob-size":"20px","display-height":"96px","button-tracking":".2em","button-pad-y":"12px","fx-name-weight":"700","label-leading":"1.35","motion-press":".1s","control-weight":"400","tab-size":"12px","tab-pad-y":"6px","tab-mark":"2px","select-pad-end":"18px","select-mark":"8px","select-mark-h":"4px","select-mark-inset":"3px","page-head-layer":"20","page-head-bg":"#FCFCFC","instrument-astrid":"#EB512E","instrument-petra":"#0A94D6","instrument-olive":"#8A9230","instrument-lucy":"#9B30FF","instrument-nyx":"#BF8001","instrument-calliope":"#FC409F","instrument-looper":"#3F4448","slider-ramp-1":"#B5B5B5","slider-ramp-2":"#9E9E9E","slider-ramp-3":"#878787","slider-ramp-4":"#707070","slider-ramp-5":"#5A5A5A","slider-ramp-6":"#434343","slider-ramp-7":"#2C2C2C","instrument-vane":"#3A2FB0","instrument-aria":"#FF2A3D","layer-1":"#6282AD","layer-2":"#9A7096","layer-3":"#A87062","layer-4":"#987B4B","page-title-size":"15px","page-title-tracking":".28em","page-sub-size":"14px","page-sub-gap":"8px","page-action-gap":"24px","page-pad-x":"24px","page-pad-x-md":"48px","page-pad-x-xl":"64px","page-pad-y":"32px","page-pad-y-md":"48px","page-head-gap":"32px","page-head-gap-md":"48px","page-body-gap":"16px","page-body-gap-lg":"48px"},bo={synth:{"key-white":"#FBFBFB","key-black":"#242424","key-hint-on-dark":"#F5F5F5","key-on":"#1A6193","key-held-base":"#FFFFFF","keybed-height":"64px","curve-label-font":"monospace","curve-label-size":"8px","slim-curve-width":"48px"},meaning:{"area-1":"#F2F2F2","area-2":"#EFEFEF","area-3":"#ECECEC","area-4":"#E8E8E8",intimacy:"#003153",energy:"#9A6B34",tension:"#A04A3F",ambiguity:"#56688C",movement:"#774A84",highlight:"rgba(0,49,83,0.07)"},situation:{"drawer-bg":"#F1F1F1","drawer-width":"600px","map-marker-off":"#9F9F9F","chart-tick-size":"10px","chart-tooltip-size":"11px"},rhythm:{"step-cell-off":"#F5F5F5","step-cell-on":"#1A6193","step-cell-ink":"#F5F5F5","step-cell-accent":"#242424","step-cell-size":"14px","step-gap":"2px",playhead:"#003153","track-mute":"#595959","track-solo":"#003153","velocity-bar":"#003153","velocity-min":"#477399","velocity-max":"#003153","accent-mark":"#F5F5F5","accent-mark-size":"3px","step-mark-size":"9px","step-mark-inset":"2px","bar-accent":"#242424","lane-1":"#242424","lane-2":"#003153","lane-3":"#9A6B34","lane-4":"#595959","sparkle-gap":"6px","morph-max":"40px","morph-min":"24px","morph-readout":"34px","brand-size":"15px","brand-tracking":".28em","brand-weight":"500","brand-sub-size":"14px","brand-sub-gap":"8px"}},tm={"surprise-fill":"#EAEAEA","surprise-ink":"#242424","surprise-on":"#003153","surprise-on-ink":"#F5F5F5","velocity-fill":"#1A6193"},Xt={"label-min-contrast":4.5,"surprise-saturation":[.85,1],"surprise-lightness":[.5,.6],"surprise-min-hue-gap":60,"surprise-on-lightness":.27,"surprise-on-max-saturation":.75,"velocity-range":[.05,1],"toast-duration":5500},nm={light:{color:em.color,semantic:ns,component:bo,runtime:tm},dark:{color:{paper:"#1E1D1C",ink:"#E8E7E6","ink-label":"#242424",white:"#FFFFFF",ivory:"#CFCECD",surf:"#4C4B4A",accent:"#77B5E2","accent-wash":"rgba(119,181,226,0.07)","astrid-orange":"#EB512E","petra-blue":"#5AC4F7","olive-green":"#9CA536","hacks-grey":"#8C8C8C","lucy-purple":"#B566FF","calliope-pink":"#FD7CBD","aria-magma":"#FF2A3D","vane-indigo":"#8F86F0","layers-slate":"#87A7D0","layers-mauve":"#BE95BA","layers-clay":"#CC9587","layers-sand":"#BCA072","ramp-1":"#5C5C5C","ramp-2":"#707070","ramp-3":"#868686","ramp-4":"#9C9C9C","ramp-5":"#B3B3B3","ramp-6":"#C9C9C9","ramp-7":"#E0E0E0","looper-gray":"#A9AFB4","triki-charcoal":"#BFBEBD","nyx-amber":"#FEAA02","paper-bright":"#1A1918","accent-pad":"#4B91C3","accent-velocity-min":"#5A8FB5","strip-3":"#343332","strip-4":"#373635","strip-5":"#3A3938","strip-6":"#3D3C3B","strip-7":"#403F3E","strip-8":"#434241","shade-1":"#272625","shade-2":"#302F2E","shade-3":"#393837","shade-4":"#424140","shade-5":"#191817","shade-6":"#262524","shade-7":"#333231","shade-8":"#403F3E","sub-0":"#AFAEAD","sub-1":"#AFAEAD","sub-2":"#939291","sub-3":"#A1A09F","sub-4":"#B1B0AF","div-0":"#4F4E4D","div-1":"#242322","div-2":"#31302F","div-3":"#3E3D3C","div-4":"#4B4A49",drawer:"#222120","mf-1":"#21201F","mf-2":"#242322","mf-3":"#272625","mf-4":"#2B2A29","skeleton-hi":"#292827","map-off":"#6F6E6D",red:"#DD7D6E","red-soft":"rgba(221, 125, 110, 0.5)","red-tension":"#D18075",amber:"#CC985C","amber-stale":"#D3AC69",slate:"#90A0C1",plum:"#BB93C8","filter-blue":"#6E9CD8","filter-accent":"#6597BA","filter-red":"#DC746A","eq-blue-gray":"#B3C2D2","tw-gray-50":"#1B1A19","tw-gray-100":"#232221","tw-gray-600":"#A6A5A4","tw-gray-700":"#BFBEBD","tw-gray-800":"#D5D4D3","tw-gray-900":"#E8E7E6","tw-red-500":"#ED645A","tw-red-600":"#EB7870","tw-red-700":"#EA8C86","tw-red-50":"#351E1D","tw-red-300":"#853832","tw-red-400":"#CC3D33",black:"#000000"},semantic:{"surface-page":"#1E1D1C",text:"#E8E7E6","text-sub":"#AFAEAD","brand-ink":"#BFBEBD",divider:"#4F4E4D","surface-raised":"#4C4B4A",accent:"#77B5E2","accent-tint":"#292F34","accent-soft":"rgba(119,181,226,0.1)","accent-faint":"rgba(119,181,226,0.35)","on-accent":"#1E1D1C",danger:"#DD7D6E","danger-soft":"rgba(221, 125, 110, 0.5)",warning:"#CC985C","warning-text":"#D3AC69","module-bg-adjacent-1":"#272625","module-bg-adjacent-2":"#302F2E","module-bg-adjacent-3":"#393837","module-bg-adjacent-4":"#424140","module-bg-stack-1":"#191817","module-bg-stack-2":"#262524","module-bg-stack-3":"#333231","module-bg-stack-4":"#403F3E","module-sub-stack-1":"#AFAEAD","module-sub-stack-2":"#939291","module-sub-stack-3":"#A1A09F","module-sub-stack-4":"#B1B0AF","module-div-stack-1":"#242322","module-div-stack-2":"#31302F","module-div-stack-3":"#3E3D3C","module-div-stack-4":"#4B4A49","module-pad":"24px","module-pad-y-desktop":"28px","module-pad-x-desktop":"32px","module-pad-x-slim":"14px","module-slim-column":"120px","stack-card-pad-y":"20px","section-gap":"48px","section-rule-gap":"40px","font-ui":"'Inter', 'Geist', sans-serif","font-readout":"'IBM Plex Mono', monospace","title-size":"24px","title-size-slim":"18px","title-weight":"400","title-tracking":"-.01em","label-size":"11px","label-weight":"500","label-tracking":".14em","readout-size":"12px","readout-size-small":"11px","body-size":"13px","slider-track":"#4F4E4D","slider-progress":"#77B5E2","slider-thumb":"#E8E7E6","slider-thumb-size":"11px","focus-ring":"#77B5E2",playhead:"#77B5E2","playhead-width":"2px","playhead-offset":"1px","slot-size":"14px","slot-span":"60px","slot-block":"48px","beat-gap":"8px","row-inset":"8px","marker-width":"4px","slot-radius":"2px","slot-gap":"2px","slot-font-size":"9px","slot-filled-bg":"#4C4B4A","slot-active-bg":"#77B5E2","slot-active-ink":"#1E1D1C","slot-dot":"3px","slot-dot-playing":"5px","sparkle-size":"14px","sparkle-icon-size":"12px","label-on-fill-dark":"#242424","label-on-fill-light":"#FFFFFF","skeleton-highlight":"#292827","transition-feedback":".15s","motion-fade":".2s","motion-fade-easing":"ease","motion-fade-out":".25s","motion-fade-out-easing":"ease-out","motion-slide":".22s","motion-slide-easing":"ease-out","motion-press-easing":"ease-out","motion-thumb":".15s","motion-thumb-easing":"ease","motion-meter-rise":"0s","motion-meter-fall":".2s","motion-meter-easing":"linear","motion-meter-hold":"1.5s","meter-fill":"#77B5E2","meter-peak":"rgba(75,145,195,0.4)","meter-hold-mark":"#77B5E2","meter-clip":"#DD7D6E","meter-track":"#4F4E4D","meter-width":"8px","clip-size":"6px","fx-level-bar":"3px","fx-level-height":"20px","fx-level-fold-length":"48px","fx-level-in":"#4B91C3","fx-level-out":"#77B5E2","fx-level-hot":"#EB512E","fader-height":"148px","fader-cap-width":"28px","fader-cap-height":"14px","fader-cap":"#E8E7E6","fader-cap-line":"#1E1D1C","fader-cap-master":"#77B5E2","strip-bg":"#272625","strip-alt-bg":"#302F2E","strip-shade-1":"#272625","strip-shade-2":"#302F2E","strip-shade-3":"#343332","strip-shade-4":"#373635","strip-shade-5":"#3A3938","strip-shade-6":"#3D3C3B","strip-shade-7":"#403F3E","strip-shade-8":"#434241","strip-divider":"#4F4E4D","strip-hacks-text":"#8C8C8C","fader-track":"rgba(232,231,230,0.25)","strip-width":"88px","strip-width-master":"112px","fx-card-width":"232px","strip-fold-width":"40px","eq-graph-height":"168px","eq-graph-height-max":"248px","level-steps-height":"96px","level-steps-height-max":"192px","level-steps-curve":"#77B5E2","level-steps-bar":"rgba(119,181,226,0.14)","level-steps-free":"#90A0C1","eq-node-size":"8px","eq-graph-bg":"#1A1918","eq-curve":"#B3C2D2","eq-fill":"#B3C2D2","eq-grid":"#4F4E4D","eq-spectrum":"#90A0C1","eq-band-1":"#9CA536","eq-band-2":"#EB512E","eq-band-3":"#5AC4F7","eq-band-4":"#B566FF","eq-band-5":"#FEAA02","eq-panel-layer":"10","fx-fold-width":"120px","fx-fold-width-slim":"60px","head-margin-compact":"12px","scale-size":"9px","focus-width":"1px","focus-width-strong":"2px","target-min":"44px","target-min-coarse":"44px",hairline:"1px","rule-strong":"2px","trigger-dot":"6px","filter-lowpass":"#6E9CD8","filter-highpass":"#6597BA","filter-bandpass":"#DC746A","curve-stroke":"1.5","trace-stroke":"1.25","grid-stroke":"1","toast-bg":"#403F3E","toast-text":"#E8E7E6","toast-action":"#FFFFFF","toast-font-size":"12px","toast-pad-x":"16px","toast-gap":"8px","toast-radius":"2px","toast-offset":"16px","toast-anchor-gap":"8px","toast-target":"44px","move-size":"32px","move-icon":"16px","move-gap":"4px","move-row-gap":"8px","move-label-width":"64px","on-danger":"#1E1D1C","dialog-scrim":"rgba(0,0,0,0.55)","fill-rack":"#141312","fill-panel":"#2C2B2A","fill-cell":"#383736","fill-radius":"6px","fill-cell-radius":"3px","fill-gutter":"4px","dialog-width":"320px","dialog-pad":"16px","dialog-gap":"12px","dialog-button-gap":"8px","dialog-radius":"2px","dialog-leading":"1.35","module-gap":"8px","control-gap":"4px","header-gap":"12px","head-margin":"32px","name-width":"48px","slider-pitch":"20px","knob-size":"20px","display-height":"96px","button-tracking":".2em","button-pad-y":"12px","fx-name-weight":"700","label-leading":"1.35","motion-press":".1s","control-weight":"400","tab-size":"12px","tab-pad-y":"6px","tab-mark":"2px","select-pad-end":"18px","select-mark":"8px","select-mark-h":"4px","select-mark-inset":"3px","page-head-layer":"20","page-head-bg":"#1A1918","instrument-astrid":"#EB512E","instrument-petra":"#5AC4F7","instrument-olive":"#9CA536","instrument-lucy":"#B566FF","instrument-nyx":"#FEAA02","instrument-calliope":"#FD7CBD","instrument-looper":"#A9AFB4","slider-ramp-1":"#5C5C5C","slider-ramp-2":"#707070","slider-ramp-3":"#868686","slider-ramp-4":"#9C9C9C","slider-ramp-5":"#B3B3B3","slider-ramp-6":"#C9C9C9","slider-ramp-7":"#E0E0E0","instrument-vane":"#8F86F0","instrument-aria":"#FF2A3D","layer-1":"#87A7D0","layer-2":"#BE95BA","layer-3":"#CC9587","layer-4":"#BCA072","page-title-size":"15px","page-title-tracking":".28em","page-sub-size":"14px","page-sub-gap":"8px","page-action-gap":"24px","page-pad-x":"24px","page-pad-x-md":"48px","page-pad-x-xl":"64px","page-pad-y":"32px","page-pad-y-md":"48px","page-head-gap":"32px","page-head-gap-md":"48px","page-body-gap":"16px","page-body-gap-lg":"48px"},component:{synth:{"key-white":"#CFCECD","key-black":"#0F0E0D","key-hint-on-dark":"#E8E7E6","key-on":"#4B91C3","key-held-base":"#FFFFFF","keybed-height":"64px","curve-label-font":"monospace","curve-label-size":"8px","slim-curve-width":"48px"},meaning:{"area-1":"#21201F","area-2":"#242322","area-3":"#272625","area-4":"#2B2A29",intimacy:"#77B5E2",energy:"#CC985C",tension:"#D18075",ambiguity:"#90A0C1",movement:"#BB93C8",highlight:"rgba(119,181,226,0.07)"},situation:{"drawer-bg":"#222120","drawer-width":"600px","map-marker-off":"#6F6E6D","chart-tick-size":"10px","chart-tooltip-size":"11px"},rhythm:{"step-cell-off":"#1E1D1C","step-cell-on":"#4B91C3","step-cell-ink":"#1E1D1C","step-cell-accent":"#E8E7E6","step-cell-size":"14px","step-gap":"2px",playhead:"#77B5E2","track-mute":"#AFAEAD","track-solo":"#77B5E2","velocity-bar":"#77B5E2","velocity-min":"#5A8FB5","velocity-max":"#77B5E2","accent-mark":"#1E1D1C","accent-mark-size":"3px","step-mark-size":"9px","step-mark-inset":"2px","bar-accent":"#E8E7E6","lane-1":"#E8E7E6","lane-2":"#77B5E2","lane-3":"#CC985C","lane-4":"#AFAEAD","sparkle-gap":"6px","morph-max":"40px","morph-min":"24px","morph-readout":"34px","brand-size":"15px","brand-tracking":".28em","brand-weight":"500","brand-sub-size":"14px","brand-sub-gap":"8px"}},runtime:{"surprise-fill":"#4C4B4A","surprise-ink":"#E8E7E6","surprise-on":"#77B5E2","surprise-on-ink":"#1E1D1C","velocity-fill":"#4B91C3"}}},bl=[{id:"prussian",name:"Prussian",about:"True greys and Prussian blue.",default:!0,swatch:{light:{paper:"#F5F5F5",surf:"#EAEAEA",accent:"#003153"},dark:{paper:"#1E1D1C",surf:"#4C4B4A",accent:"#77B5E2"}}},{id:"graphite",name:"Graphite",about:"Pure mono: only the instruments carry colour.",swatch:{light:{paper:"#F5F5F5",surf:"#EAEAEA",accent:"#2E2E2E"},dark:{paper:"#1D1D1D",surf:"#4B4B4B",accent:"#D9D9D9"}}},{id:"oxide",name:"Oxide",about:"Warm stone grey with a tape-oxide brown accent.",swatch:{light:{paper:"#F7F5F3",surf:"#ECE9E7",accent:"#5E3420"},dark:{paper:"#211C18",surf:"#504A45",accent:"#C9997A"}}},{id:"steel",name:"Steel",about:"Cool charcoal with a steel-blue accent.",swatch:{light:{paper:"#F3F5F8",surf:"#E8EAED",accent:"#2F5878"},dark:{paper:"#181E24",surf:"#454C54",accent:"#8FB4D6"}}},{id:"verdigris",name:"Verdigris",about:"Cool blue-grey like weathered copper, with a deep teal accent.",swatch:{light:{paper:"#F2F6F7",surf:"#E6EBEC",accent:"#0C4C56"},dark:{paper:"#161F21",surf:"#434E4F",accent:"#60B0BE"}}}],hn=e=>`--${Jf}-${e}`,Cd="data-nc-theme",yl="nc-ui-theme-change",am="(prefers-color-scheme: dark)",Fd=e=>e?.documentElement??null,Nd=e=>e?.defaultView?.matchMedia?.(am)??null,om=e=>e==="light"||e==="dark"?e:"system";function im(e=globalThis.document){return om(Fd(e)?.getAttribute(Cd))}function Ji(e=globalThis.document){let t=im(e);return t!=="system"?t:Nd(e)?.matches?"dark":"light"}var vl="data-nc-skin";(bl.find(e=>e.default)??bl[0])?.id;function zd(e,t=globalThis.document){let n=Fd(t);if(!n)return()=>{};let a=()=>`${Ji(t)} ${n.getAttribute(vl)??""}`,o=a(),i=()=>{let d=a();d!==o&&(o=d,e(Ji(t)))},s=t.defaultView?.MutationObserver,l=s?new s(i):null;l?.observe(n,{attributes:!0,attributeFilter:[Cd,vl]});let c=Nd(t);return c?.addEventListener?.("change",i),t.addEventListener(yl,i),()=>{l?.disconnect(),c?.removeEventListener?.("change",i),t.removeEventListener(yl,i)}}var er=ns["label-on-fill-dark"],wl=ns["label-on-fill-light"],rm=Xt["label-min-contrast"],sm=/^#[0-9a-f]{6}$/i,lm=e=>typeof e=="string"&&sm.test(e),no=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,"0");function kl(e,t,n){e=(e%360+360)%360,t=Math.max(0,Math.min(1,t)),n=Math.max(0,Math.min(1,n));let a=t*Math.min(n,1-n),o=i=>{let s=(i+e/30)%12;return n-a*Math.max(-1,Math.min(s-3,9-s,1))};return`#${no(o(0)*255)}${no(o(8)*255)}${no(o(4)*255)}`}function Dd(e){let[t,n,a]=[1,3,5].map(d=>parseInt(e.slice(d,d+2),16)/255),o=Math.max(t,n,a),i=Math.min(t,n,a),s=(o+i)/2,l=o-i;if(!l)return{h:0,s:0,l:s};let c=l/(1-Math.abs(2*s-1));return{h:((o===t?60*((n-a)/l%6):o===n?60*((a-t)/l+2):60*((t-n)/l+4))+360)%360,s:c,l:s}}function xl(e){let[t,n,a]=[1,3,5].map(o=>{let i=parseInt(e.slice(o,o+2),16)/255;return i<=.03928?i/12.92:((i+.055)/1.055)**2.4});return .2126*t+.7152*n+.0722*a}function tr(e,t){let[n,a]=[xl(e),xl(t)].sort((o,i)=>i-o);return(n+.05)/(a+.05)}var yo=e=>tr(e,er)>=tr(e,wl)?er:wl;function Bd(e,t,n,a=rm){let o=kl(e,t,n),i=yo(o)===er?1:-1;for(let s=0;s<40&&tr(o,yo(o))<a;s++)n+=i*.01,o=kl(e,t,n);return o}function cm(e){let{h:t,s:n}=Dd(e),a=Bd(t,Math.min(n,Xt["surprise-on-max-saturation"]),Xt["surprise-on-lightness"]);return{fill:e,ink:yo(e),on:a,onInk:yo(a)}}var dm=(e,t)=>{let n=Math.abs(e-t)%360;return Math.min(n,360-n)};function um(e,t=Math.random){let[n,a]=Xt["surprise-saturation"],[o,i]=Xt["surprise-lightness"],s=Xt["surprise-min-hue-gap"],l=lm(e)?Dd(e).h:null,c=t()*360;return l!==null&&dm(c,l)<s&&(c=(l+s+t()*(360-2*s))%360),Bd(c,n+t()*(a-n),o+t()*(i-o))}function pm(e){if(!e)return null;let t=cm(e);return{[hn("surprise-fill")]:t.fill,[hn("surprise-ink")]:t.ink,[hn("surprise-on")]:t.on,[hn("surprise-on-ink")]:t.onInk}}var hm=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,fm=e=>e<=.0031308?12.92*e:1.055*e**(1/2.4)-.055;function $l(e){let[t,n,a]=[1,3,5].map(l=>hm(parseInt(e.slice(l,l+2),16)/255)),o=Math.cbrt(.4122214708*t+.5363325363*n+.0514459929*a),i=Math.cbrt(.2119034982*t+.6806995451*n+.1073969566*a),s=Math.cbrt(.0883024619*t+.2817188376*n+.6299787005*a);return[.2104542553*o+.793617785*i-.0040720468*s,1.9779984951*o-2.428592205*i+.4505937099*s,.0259040371*o+.7827717662*i-.808675766*s]}function mm([e,t,n]){let a=(e+.3963377774*t+.2158037573*n)**3,o=(e-.1055613458*t-.0638541728*n)**3,i=(e-.0894841775*t-1.291485548*n)**3;return`#${[4.0767416621*a-3.3077115913*o+.2309699292*i,-1.2684380046*a+2.6097574011*o-.3413193965*i,-.0041960863*a-.7034186147*o+1.707614701*i].map(s=>no(fm(Math.max(0,Math.min(1,s)))*255)).join("")}`.toUpperCase()}var gm=Xt["velocity-range"],qd={min:bo.rhythm["velocity-min"],max:bo.rhythm["velocity-max"]},Ml=Object.fromEntries(Object.entries(nm).map(([e,t])=>[e,{min:t.component.rhythm["velocity-min"],max:t.component.rhythm["velocity-max"],ink:t.component.rhythm["step-cell-ink"]}]));function bm(e,t=qd){let[n,a]=gm,o=Number.isFinite(e)?Math.max(n,Math.min(a,e)):n,i=(o-n)/(a-n),s=t.ink??bo.rhythm["step-cell-ink"];if(i<=0)return{velocity:o,t:0,fill:t.min.toUpperCase(),ink:s};if(i>=1)return{velocity:o,t:1,fill:t.max.toUpperCase(),ink:s};let l=$l(t.min),c=$l(t.max);return{velocity:o,t:i,fill:mm(l.map((d,u)=>d+(c[u]-d)*i)),ink:s}}function Al(e,t=qd){return{[hn("velocity-fill")]:bm(e,t).fill}}var ym={renames:[{old:"--nc-ui-key-white",new:"--nc-synth-key-white",js_old:"semantic['key-white']",js_new:"component.synth['key-white']"},{old:"--nc-ui-key-black",new:"--nc-synth-key-black",js_old:"semantic['key-black']",js_new:"component.synth['key-black']"},{old:"--nc-ui-key-hint-on-dark",new:"--nc-synth-key-hint-on-dark",js_old:"semantic['key-hint-on-dark']",js_new:"component.synth['key-hint-on-dark']"},{old:"--nc-ui-key-held-base",new:"--nc-synth-key-held-base",js_old:"semantic['key-held-base']",js_new:"component.synth['key-held-base']"},{old:"--nc-ui-keybed-height",new:"--nc-synth-keybed-height",js_old:"semantic['keybed-height']",js_new:"component.synth['keybed-height']"},{old:"--nc-ui-font-curve-label",new:"--nc-synth-curve-label-font",js_old:"semantic['font-curve-label']",js_new:"component.synth['curve-label-font']"},{old:"--nc-ui-curve-label-size",new:"--nc-synth-curve-label-size",js_old:"semantic['curve-label-size']",js_new:"component.synth['curve-label-size']"},{old:"--nc-ui-slim-curve-width",new:"--nc-synth-slim-curve-width",js_old:"semantic['slim-curve-width']",js_new:"component.synth['slim-curve-width']"},{old:"--nc-ui-meaning-area-1",new:"--nc-meaning-area-1",js_old:"semantic['meaning-area-1']",js_new:"component.meaning['area-1']"},{old:"--nc-ui-meaning-area-2",new:"--nc-meaning-area-2",js_old:"semantic['meaning-area-2']",js_new:"component.meaning['area-2']"},{old:"--nc-ui-meaning-area-3",new:"--nc-meaning-area-3",js_old:"semantic['meaning-area-3']",js_new:"component.meaning['area-3']"},{old:"--nc-ui-meaning-area-4",new:"--nc-meaning-area-4",js_old:"semantic['meaning-area-4']",js_new:"component.meaning['area-4']"},{old:"--nc-ui-meaning-intimacy",new:"--nc-meaning-intimacy",js_old:"semantic['meaning-intimacy']",js_new:"component.meaning['intimacy']"},{old:"--nc-ui-meaning-energy",new:"--nc-meaning-energy",js_old:"semantic['meaning-energy']",js_new:"component.meaning['energy']"},{old:"--nc-ui-meaning-tension",new:"--nc-meaning-tension",js_old:"semantic['meaning-tension']",js_new:"component.meaning['tension']"},{old:"--nc-ui-meaning-ambiguity",new:"--nc-meaning-ambiguity",js_old:"semantic['meaning-ambiguity']",js_new:"component.meaning['ambiguity']"},{old:"--nc-ui-meaning-movement",new:"--nc-meaning-movement",js_old:"semantic['meaning-movement']",js_new:"component.meaning['movement']"},{old:"--nc-ui-meaning-highlight",new:"--nc-meaning-highlight",js_old:"semantic['meaning-highlight']",js_new:"component.meaning['highlight']"},{old:"--nc-ui-drawer-bg",new:"--nc-situation-drawer-bg",js_old:"semantic['drawer-bg']",js_new:"component.situation['drawer-bg']"},{old:"--nc-ui-drawer-width",new:"--nc-situation-drawer-width",js_old:"semantic['drawer-width']",js_new:"component.situation['drawer-width']"},{old:"--nc-ui-map-marker-off",new:"--nc-situation-map-marker-off",js_old:"semantic['map-marker-off']",js_new:"component.situation['map-marker-off']"},{old:"--nc-ui-chart-tick-size",new:"--nc-situation-chart-tick-size",js_old:"semantic['chart-tick-size']",js_new:"component.situation['chart-tick-size']"},{old:"--nc-ui-chart-tooltip-size",new:"--nc-situation-chart-tooltip-size",js_old:"semantic['chart-tooltip-size']",js_new:"component.situation['chart-tooltip-size']"}]},vm={"surface-page":"color",text:"color","text-sub":"color",divider:"color","surface-raised":"color",accent:"color","on-accent":"color",danger:"color","module-bg-adjacent-1":"color","module-bg-adjacent-2":"color","module-bg-adjacent-3":"color","module-bg-adjacent-4":"color","module-bg-stack-1":"color","module-bg-stack-2":"color","module-bg-stack-3":"color","module-bg-stack-4":"color","module-sub-stack-1":"color","module-sub-stack-2":"color","module-sub-stack-3":"color","module-sub-stack-4":"color","module-div-stack-1":"color","module-div-stack-2":"color","module-div-stack-3":"color","module-div-stack-4":"color","module-pad":"length","module-pad-y-desktop":"length","module-pad-x-desktop":"length","module-pad-x-slim":"length","module-slim-column":"length","target-min":"length","target-min-coarse":"length","stack-card-pad-y":"length","font-ui":"family","font-readout":"family","title-size":"length","title-size-slim":"length","title-weight":"other","title-tracking":"other","label-size":"length","label-weight":"other","label-tracking":"other","readout-size":"length","readout-size-small":"length","body-size":"length","slot-font-size":"length","slider-track":"color","slider-progress":"color","slider-thumb":"color","slider-thumb-size":"length","focus-ring":"color","focus-width":"length","focus-width-strong":"length",playhead:"color","playhead-width":"length","playhead-offset":"length",hairline:"length","rule-strong":"length","slot-size":"length","slot-span":"length","slot-block":"length","accent-tint":"color","accent-soft":"color","accent-faint":"color","beat-gap":"length","row-inset":"length","marker-width":"length","slot-radius":"length","slot-gap":"length","slot-filled-bg":"color","slot-active-bg":"color","slot-active-ink":"color","sparkle-size":"length","sparkle-icon-size":"length","label-on-fill-dark":"color","label-on-fill-light":"color","curve-stroke":"length","trace-stroke":"length","grid-stroke":"length","transition-feedback":"duration","motion-fade":"duration","motion-fade-out":"duration","motion-slide":"duration","motion-fade-easing":"other","motion-fade-out-easing":"other","motion-slide-easing":"other","motion-press-easing":"other","motion-thumb":"duration","motion-thumb-easing":"other","motion-meter-rise":"duration","motion-meter-fall":"duration","motion-meter-easing":"other","motion-meter-hold":"duration","meter-fill":"color","meter-peak":"color","meter-hold-mark":"color","meter-clip":"color","meter-track":"color","meter-width":"length","clip-size":"length","fx-level-bar":"length","fx-level-height":"length","fx-level-fold-length":"length","fx-level-in":"color","fx-level-out":"color","fx-level-hot":"color","fader-height":"length","fader-cap-width":"length","fader-cap-height":"length","fader-cap":"color","fader-cap-line":"color","fader-track":"color","strip-width":"length","strip-width-master":"length","scale-size":"length","fx-card-width":"length","fx-fold-width":"length","fx-fold-width-slim":"length","eq-graph-height":"length","eq-graph-height-max":"length","level-steps-height":"length","level-steps-height-max":"length","level-steps-curve":"color","level-steps-bar":"color","level-steps-free":"color","eq-node-size":"length","eq-graph-bg":"color","eq-curve":"color","eq-fill":"color","eq-grid":"color","eq-spectrum":"color","eq-band-1":"color","eq-band-2":"color","eq-band-3":"color","eq-band-4":"color","eq-band-5":"color","eq-panel-layer":"other","strip-fold-width":"length","head-margin-compact":"length","motion-press":"duration","control-weight":"other","tab-size":"length","tab-pad-y":"length","tab-mark":"length","select-pad-end":"length","select-mark":"length","select-mark-h":"length","select-mark-inset":"length","page-head-layer":"other","page-head-bg":"color","instrument-astrid":"color","instrument-petra":"color","instrument-olive":"color","instrument-lucy":"color","instrument-nyx":"color","instrument-calliope":"color","fader-cap-master":"color","strip-hacks-text":"color","strip-alt-bg":"color","strip-shade-1":"color","strip-shade-2":"color","strip-shade-3":"color","strip-shade-4":"color","strip-shade-5":"color","strip-shade-6":"color","strip-shade-7":"color","strip-shade-8":"color","strip-bg":"color","strip-divider":"color","page-title-size":"length","page-title-tracking":"other","page-sub-size":"length","page-sub-gap":"length","page-action-gap":"length","page-pad-x":"length","page-pad-x-md":"length","page-pad-x-xl":"length","page-pad-y":"length","page-pad-y-md":"length","page-head-gap":"length","page-head-gap-md":"length","page-body-gap":"length","page-body-gap-lg":"length","filter-lowpass":"color","filter-highpass":"color","filter-bandpass":"color","toast-bg":"color","toast-text":"color","toast-action":"color","toast-font-size":"length","toast-pad-x":"length","toast-gap":"length","toast-radius":"length","toast-offset":"length","toast-anchor-gap":"length","toast-target":"length","move-size":"length","move-icon":"length","move-gap":"length","move-row-gap":"length","move-label-width":"length","on-danger":"color","dialog-scrim":"color","fill-rack":"color","fill-panel":"color","fill-cell":"color","fill-radius":"length","fill-cell-radius":"length","fill-gutter":"length","dialog-width":"length","dialog-pad":"length","dialog-gap":"length","dialog-button-gap":"length","dialog-radius":"length","dialog-leading":"other","module-gap":"length","control-gap":"length","header-gap":"length","head-margin":"length","name-width":"length","slider-pitch":"length","knob-size":"length","display-height":"length","button-tracking":"other","button-pad-y":"length","fx-name-weight":"other","label-leading":"other"},wm={"step-cell-off":"color","step-cell-on":"color","step-cell-ink":"color","step-cell-accent":"color","step-cell-size":"length","step-gap":"length",playhead:"color","track-mute":"color","track-solo":"color","velocity-bar":"color","velocity-min":"color","velocity-max":"color","accent-mark":"color","accent-mark-size":"length","step-mark-size":"length","step-mark-inset":"length","bar-accent":"color","lane-1":"color","lane-2":"color","lane-3":"color","lane-4":"color","sparkle-gap":"length","morph-max":"length","morph-min":"length","morph-readout":"length","brand-size":"length","brand-tracking":"other","brand-weight":"other","brand-sub-size":"length","brand-sub-gap":"length"},km={"surprise-fill":"color","surprise-ink":"color","surprise-on":"color","surprise-on-ink":"color","velocity-fill":"color"},Jo={};for(let[e,t]of Object.entries(vm))Jo[e]={prop:`--nc-ui-${e}`,kind:t,tier:"semantic"};for(let[e,t]of Object.entries(km))Jo[e]={prop:`--nc-ui-${e}`,kind:t,tier:"runtime"};for(let[e,t]of Object.entries(wm))Jo[`rhythm.${e}`]={prop:`--nc-rhythm-${e}`,kind:t,tier:"rhythm"};new Map(ym.renames.map(e=>[e.old,e.new]));function Rd(e){let t=Jo[e];if(!t)throw new Error(`Unknown token "${e}". Add it to src/alias.js.`);return t}function he(e){return Rd(e).prop}function r(e){return`var(${he(e)})`}function xm(e,t){if(!(e instanceof Element))return 0;let n=Number.parseFloat(getComputedStyle(e).getPropertyValue(he(t)));return Number.isFinite(n)?n:0}function we(e,t){let n=Rd(t),a=e.ownerDocument??document,o=a.createElement("span");o.dataset.ncLive=t,o.style.position="absolute",o.style.pointerEvents="none";let i=`var(${n.prop})`;n.kind==="family"?o.style.fontFamily=i:n.kind==="length"||n.kind==="other"||n.kind==="duration"?o.style.paddingLeft=i:o.style.color=i,(e instanceof Element?e:a.documentElement).append(o);let s=(a.defaultView??window).getComputedStyle(o),l=n.kind==="family"?s.fontFamily:n.kind==="color"?s.color:s.paddingLeft;return o.remove(),l}function Pd(e){return e==="hp"?"filter-highpass":e==="bp"?"filter-bandpass":"filter-lowpass"}function $m(e){let t=e.ownerDocument??document,n=t.createElement("span");n.style.fontFamily=r("font-ui"),n.style.fontSize=r("label-size"),n.style.fontWeight=r("label-weight"),(e instanceof Element?e:t.documentElement).append(n);let a=(t.defaultView??window).getComputedStyle(n).font;return n.remove(),a}var Mm="[data-modulated], [data-modulated] *";function wi(e){let t=`${e}.nc-group[data-nc-collapse="phone"]`;return`  ${t} { display: flex; }
  ${t} > .nc-group-toggle { display: grid; }
  ${t} > .nc-group-body { display: flex; }
  ${t}[data-nc-open="false"] > .nc-group-body { display: none; }`}function El(e){let t=`${e}.nc-stack[data-nc-layout="adjacent"]`;return`  ${t} {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, calc(${r("module-slim-column")} * 2)), 1fr));
    align-items: start;
  }
  ${t} > .nc-module { border-inline-end: ${r("hairline")} solid ${r("divider")}; }
  /* Two rows tall as well, so the modules after it fill the column beside it before a new row starts. */
  ${t} > .nc-module[data-nc-lead]:not([data-nc-slim]) { grid-column: span 2; grid-row: span 2; }`}function ki(e){return`  background-image: conic-gradient(from -45deg at 50% 100%, ${r(e)} 90deg, transparent 0);`}function Am(){let e=a=>`
    .nc-module[data-nc-place="stack"][data-nc-shade="${a}"],
    .nc-ui-fx[data-nc-depth="${a}"] {
      background: ${r(`module-bg-stack-${a}`)};
      ${he("text-sub")}: ${r(`module-sub-stack-${a}`)};
      ${he("divider")}: ${r(`module-div-stack-${a}`)};
      ${he("slider-track")}: ${r(`module-div-stack-${a}`)};
    }`,t=a=>`.nc-module[data-nc-place="adjacent"][data-nc-shade="${a}"] { background: ${r(`module-bg-adjacent-${a}`)}; }`,n=a=>a<4?`.nc-module[data-nc-shade="${a}"] .nc-section[data-nc-inset="true"] { background: ${r(`module-bg-adjacent-${a+1}`)}; }`:`.nc-module[data-nc-shade="${a}"] .nc-section[data-nc-inset="true"] {
      background: ${r("module-bg-stack-1")};
      ${he("text-sub")}: ${r("module-sub-stack-1")};
      ${he("divider")}: ${r("module-div-stack-1")};
    }`;return`
*, *::before, *::after { box-sizing: border-box; }
html, body {
  margin: 0;
  background: ${r("surface-page")};
  color: ${r("text")};
  font-family: ${r("font-ui")};
  font-size: ${r("body-size")};
  font-weight: ${r("title-weight")};
  line-height: ${r("label-leading")};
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
  padding: ${r("page-pad-y")} ${r("page-pad-x")};
}
.nc-page-hd {
  display: flex;
  flex-direction: column;
  gap: ${r("page-action-gap")};
  min-width: 0;
  padding-bottom: ${r("page-head-gap")};
  border-bottom: ${r("hairline")} solid ${r("divider")};
  position: relative;
  /* Its own layer above the page body: the band sits behind the header's content, and a menu that opens from the
     header (Bass's and Rhythm's phone menu) draws over the modules, not under them. */
  z-index: ${r("page-head-layer")};
}
/* The title band (Peter): page-head-bg from the top of the page down to the header's divider, edge to edge. It
   reaches into the page's padding, so it never widens the page; the divider keeps its inset. */
.nc-page-hd::before {
  content: "";
  position: absolute;
  z-index: -1;
  top: calc(${r("page-pad-y")} * -1);
  bottom: 0;
  left: calc(${r("page-pad-x")} * -1);
  right: calc(${r("page-pad-x")} * -1);
  background: ${r("page-head-bg")};
  pointer-events: none;
}
.nc-page-body { min-width: 0; padding-top: ${r("page-body-gap")}; }
/* Page title (ASTRID: "ASTRID / SYNTH / 01"), the line under it, and the header's text actions (Save, Load, Panic). */
.nc-page-title {
  margin: 0;
  font-size: ${r("page-title-size")};
  font-weight: ${r("label-weight")};
  letter-spacing: ${r("page-title-tracking")};
  text-transform: uppercase;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.nc-page-sub { margin: ${r("page-sub-gap")} 0 0; font-size: ${r("page-sub-size")}; color: ${r("text-sub")}; }
.nc-page-title .nc-page-sep { color: ${r("text-sub")}; }
.nc-page-actions { display: flex; flex-wrap: wrap; align-items: flex-end; gap: ${r("control-gap")} ${r("page-action-gap")}; min-width: 0; }
.nc-page-action {
  border: 0;
  border-bottom: ${r("hairline")} solid transparent;
  background: transparent;
  padding: 0 0 ${r("control-gap")};
  color: ${r("text-sub")};
  font-size: ${r("label-size")};
  font-weight: ${r("control-weight")};
  letter-spacing: ${r("label-tracking")};
  text-transform: uppercase;
  cursor: pointer;
  transition-property: color, border-color;
  transition-duration: ${r("transition-feedback")};
}
.nc-page-action:hover { color: ${r("text")}; border-bottom-color: ${r("text")}; }
.nc-page-action:focus-visible { outline: ${r("focus-width")} solid ${r("focus-ring")}; outline-offset: ${r("control-gap")}; }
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
    min-width: ${r("target-min")};
    min-height: ${r("target-min")};
    /* The bars' right edge on the page gutter, as the text actions' last word. */
    margin-inline-end: calc((${r("target-min")} - ${r("target-min")} / 2.75) / -2);
    padding: 0;
    border: 0;
    background: transparent;
    color: ${r("text")};
    cursor: pointer;
  }
  .nc-page-menu-btn > svg { width: calc(${r("target-min")} / 2.75); height: calc(${r("target-min")} / 2.75); fill: currentColor; }
  .nc-page-menu-btn:focus-visible { outline: ${r("focus-width")} solid ${r("focus-ring")}; outline-offset: calc(${r("focus-width")} * -1); }
  .nc-page-menu[data-nc-open] {
    position: absolute;
    top: calc(100% + ${r("hairline")});
    left: 0;
    right: 0;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    padding-block: ${r("control-gap")};
    background: ${r("surface-page")};
    color: ${r("text")};
    border-bottom: ${r("hairline")} solid ${r("divider")};
  }
  /* Under a kit header: edge to edge, the items on the page gutter. */
  .nc-page-hd .nc-page-menu[data-nc-open] {
    left: calc(${r("page-pad-x")} * -1);
    right: calc(${r("page-pad-x")} * -1);
    padding-inline: ${r("page-pad-x")};
  }
  .nc-page-menu[data-nc-open] button {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    width: 100%;
    min-height: ${r("target-min")};
    margin: 0;
    padding: 0;
    border: 0;
    text-align: left;
    color: ${r("text")};
  }
  .nc-page-menu[data-nc-open] button:focus-visible { outline-offset: calc(${r("focus-width")} * -1); }
  .nc-page-menu[data-nc-open] > .nc-field { width: auto !important; padding-block: ${r("control-gap")}; }
  /* The header with a menu keeps one row on a phone: the title at the left (cut only if it must be), the kept
     actions and the ☰ at the right. */
  .nc-page-hd:has(.nc-page-menu-btn) { flex-direction: row; align-items: center; justify-content: space-between; gap: ${r("header-gap")}; }
  .nc-page-hd:has(.nc-page-menu-btn) > :first-child { min-width: 0; }
  .nc-page-actions:has(> .nc-page-menu-btn) { flex: none; flex-wrap: nowrap; align-items: center; }
}
@media (min-width: 768px) and (max-width: 768px) {
  .nc-page-hd .nc-page-menu[data-nc-open] {
    left: calc(${r("page-pad-x-md")} * -1);
    right: calc(${r("page-pad-x-md")} * -1);
    padding-inline: ${r("page-pad-x-md")};
  }
}
.nc-module {
  background: ${r("module-bg-adjacent-1")};
  color: ${r("text")};
  padding: ${r("module-pad")};
  border: 0;
  border-bottom: ${r("hairline")} solid ${r("divider")};
  border-radius: 0;
  min-width: 0;
  position: relative;
  font-family: ${r("font-ui")};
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
  gap: ${r("header-gap")};
  min-width: 0;
}
.nc-module[data-nc-open="true"] .nc-module-hd { margin-bottom: ${r("head-margin")}; }
/* A compact header (defineModule compact): the title at the slim size and the index on one slim line, a small gap
   under it. For a module that sits over others (the Studio's Mix). */
.nc-module[data-nc-compact] .nc-title { font-size: ${r("title-size-slim")}; }
.nc-module[data-nc-compact][data-nc-open="true"] .nc-module-hd { margin-bottom: ${r("head-margin-compact")}; }
.nc-module[data-nc-compact]:not([data-nc-slim]) { padding-top: ${r("module-gap")}; }
.nc-module[data-nc-compact][data-nc-slim] { padding-block: ${r("module-gap")}; }
.nc-title {
  margin: 0;
  min-width: 0;
  font-size: ${r("title-size")};
  font-weight: ${r("title-weight")};
  letter-spacing: ${r("title-tracking")};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.nc-module[data-nc-slim] .nc-title { font-size: ${r("title-size-slim")}; }
.nc-module-end { display: flex; align-items: baseline; gap: ${r("header-gap")}; flex: none; }
.nc-index {
  font-family: ${r("font-readout")};
  font-size: ${r("readout-size-small")};
  color: ${r("text-sub")};
}
.nc-hide, .nc-slim {
  padding: 0 ${r("control-gap")};
  border: 0;
  background: transparent;
  color: ${r("text-sub")};
  font-family: ${r("font-readout")};
  font-size: ${r("body-size")};
  line-height: ${r("label-leading")};
  cursor: pointer;
  transition: none;
}
.nc-slim {
  display: flex;
  align-items: center;
  gap: ${r("module-gap")};
  flex: 1;
  min-width: 0;
  margin-top: ${r("module-gap")};
  text-align: left;
}
.nc-hide:hover, .nc-slim:hover { color: ${r("text")}; }
.nc-hide:focus-visible, .nc-slim:focus-visible {
  outline: ${r("focus-width")} solid ${r("focus-ring")};
  outline-offset: ${r("control-gap")};
}
.nc-slim-lines {
  font-family: ${r("font-readout")};
  font-size: ${r("readout-size-small")};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.nc-module-body {
  display: flex;
  flex-direction: column;
  gap: ${r("module-pad")};
  min-width: 0;
  transition: none;
}
.nc-section { display: flex; flex-direction: column; gap: ${r("module-gap")}; min-width: 0; }
.nc-row, .nc-field, .nc-controls, .nc-slot-row {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: ${r("module-gap")};
  min-width: 0;
}
.nc-label {
  flex: 0 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: ${r("label-size")};
  font-weight: ${r("label-weight")};
  letter-spacing: ${r("label-tracking")};
  text-transform: uppercase;
  color: ${r("text-sub")};
}
.nc-readout, .nc-mono {
  font-family: ${r("font-readout")};
  font-variant-numeric: tabular-nums;
  font-size: ${r("readout-size")};
  color: ${r("text")};
  white-space: nowrap;
}
/* One label column (the lane-name width), so the sliders in a module start together, as in ASTRID. A label is never
   cut below that column (TEMPO, SWING and DECAY stay whole), but longer text gives way on one line with an ellipsis
   instead of widening the page; the full text stays in the DOM, so the accessible name is never cut. */
.nc-field .nc-label { flex: 0 1 auto; min-width: min(${r("name-width")}, 100%); }
/* A value never gives way to its label: it keeps its width (flex: none), so a long label is cut first and 0.3 stays
   0.3. Only a value that is itself longer than the row beside a name-width label is cut, with an ellipsis. The control
   beside it (range, knob, canvas, select) keeps its size. */
.nc-field .nc-readout {
  flex: none;
  min-width: 0;
  max-width: calc(100% - ${r("name-width")} - ${r("module-gap")});
  overflow: hidden;
  text-overflow: ellipsis;
}
.nc-field .nc-range, .nc-field .nc-canvas { flex: 1 1 0; min-width: 0; }
/* A display beside a label keeps the width it has next to a column-wide label: a long label is cut, not the display. */
.nc-field > .nc-label + .nc-canvas { min-width: calc(100% - ${r("name-width")} - ${r("module-gap")}); }
/* ASTRID slider rows: label and value on one baseline, the slider full width under them. */
.nc-field[data-nc-slider] {
  display: grid;
  grid-template-columns: minmax(min(${r("name-width")}, 100%), 1fr) auto;
  grid-template-areas: "label value" "range range";
  align-items: baseline;
  column-gap: ${r("module-gap")};
  row-gap: ${r("control-gap")};
  padding-bottom: ${r("module-gap")};
}
.nc-field[data-nc-slider] .nc-label { grid-area: label; min-width: 0; }
/* In the slider grid the value column is auto (sized to the value), so the flex-row cap does not apply. */
.nc-field[data-nc-slider] .nc-readout { grid-area: value; max-width: none; text-align: right; }
.nc-field[data-nc-slider] .nc-range { grid-area: range; width: 100%; margin: 0; }
/* Tap tempo: a small outlined button on the label line, between the label and the value. */
.nc-field[data-nc-slider]:has(> .nc-tap) {
  grid-template-columns: minmax(min(${r("name-width")}, 100%), 1fr) auto auto;
  grid-template-areas: "label tap value" "range range range";
}
.nc-tap {
  grid-area: tap;
  position: relative;
  align-self: center;
  padding: 0 ${r("control-gap")};
  border: ${r("hairline")} solid ${r("divider")};
  border-radius: ${r("slot-radius")};
  background: transparent;
  color: ${r("text-sub")};
  font-family: ${r("font-ui")};
  font-size: ${r("label-size")};
  font-weight: ${r("label-weight")};
  letter-spacing: ${r("label-tracking")};
  line-height: ${r("label-leading")};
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
  bottom: calc(-1 * ${r("control-gap")});
  width: max(100%, ${r("target-min")});
  height: max(100%, ${r("target-min")});
  transform: translateX(-50%);
}
/* The chip's ::before is already its touch box and stops at the slider; a hit pad on top of it covered the top
   half of the tempo slider, so a drag there tapped instead (Rhythm #40). */
.nc-tap > .nc-hit { display: none; }
.nc-tap:hover { border-color: ${r("text-sub")}; color: ${r("text")}; }
.nc-tap:active { background: ${r("text")}; border-color: ${r("text")}; color: ${r("surface-page")}; }
.nc-tap:focus-visible { outline: ${r("focus-width")} solid ${r("focus-ring")}; outline-offset: ${r("hairline")}; }
/* ASTRID row spacing: a 48 px row every 72 px (measured on ASTRID's VCA at 1280 and 390). */
/* A flat phone-only group's sliders count as the section's own (group.js, collapse: "phone"). */
.nc-section:is(:has(> .nc-field[data-nc-slider]), :has(> .nc-group[data-nc-collapse="phone"] > .nc-group-body > .nc-field[data-nc-slider])) { row-gap: ${r("module-pad")}; }
.nc-section[data-nc-inset="true"] {
  margin-inline: calc(${r("module-pad")} * -1);
  margin-bottom: calc(${r("module-pad")} * -1);
  padding: ${r("module-pad")};
}
.nc-range {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: ${r("slider-pitch")};
  background: transparent;
  cursor: pointer;
  transition: none;
  accent-color: ${r("accent")};
}
/* Dimming is by colour, never opacity (plan 5.1): a disabled or bypassed control's label, value, track and thumb go
   to text-sub at full strength, so every pair keeps its contrast (Lucy's panel fix: 38 of 38 pairs pass). */
.nc-range:disabled { cursor: not-allowed; accent-color: ${r("text-sub")}; }
.nc-range:disabled::-webkit-slider-thumb { background: ${r("text-sub")}; }
.nc-range:disabled::-moz-range-thumb { background: ${r("text-sub")}; }
.nc-range:disabled::-moz-range-progress { background: ${r("text-sub")}; }
[data-nc-dim="true"] .nc-label, [data-nc-dim="true"] .nc-readout, [data-nc-dim="true"] .nc-ui-fx-name, [data-nc-dim="true"] .nc-ui-fx-fold-name,
[data-nc-dim="true"] .nc-select { color: ${r("text-sub")}; }
[data-nc-dim="true"] .nc-range { accent-color: ${r("text-sub")}; }
[data-nc-dim="true"] .nc-range::-webkit-slider-thumb { background: ${r("text-sub")}; }
[data-nc-dim="true"] .nc-range::-moz-range-thumb { background: ${r("text-sub")}; }
[data-nc-dim="true"] .nc-range::-moz-range-progress { background: ${r("text-sub")}; }
.nc-range::-webkit-slider-runnable-track {
  height: ${r("hairline")};
  background: ${r("slider-track")};
  transition: none;
}
.nc-range::-moz-range-track {
  height: ${r("hairline")};
  background: ${r("slider-track")};
  transition: none;
}
.nc-range::-moz-range-progress {
  height: ${r("hairline")};
  background: ${r("slider-progress")};
  transition: none;
}
.nc-range::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: ${r("slider-thumb-size")};
  height: ${r("slider-thumb-size")};
  margin-top: calc(${r("slider-thumb-size")} / -2);
  border: 0;
  border-radius: 50%;
  background: ${r("slider-thumb")};
  transition: none;
}
.nc-range::-moz-range-thumb {
  width: ${r("slider-thumb-size")};
  height: ${r("slider-thumb-size")};
  border: 0;
  border-radius: 50%;
  background: ${r("slider-thumb")};
  transition: none;
}
${Mm} { transition: none; }
.nc-range:focus-visible { outline: ${r("focus-width")} solid ${r("focus-ring")}; outline-offset: ${r("control-gap")}; }
.nc-btn {
  width: 100%;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  border: ${r("hairline")} solid ${r("text")};
  background: transparent;
  color: ${r("text")};
  min-height: ${r("target-min")};
  padding: ${r("button-pad-y")} 0;
  font-size: ${r("readout-size")};
  letter-spacing: ${r("button-tracking")};
  text-transform: uppercase;
  cursor: pointer;
  transition-property: color, background-color, border-color, transform;
  transition-duration: ${r("transition-feedback")};
}
.nc-btn:hover { background: ${r("surface-raised")}; }
.nc-btn:active { transform: scale(0.985); }
.nc-btn[data-on="true"] {
  background: ${r("accent")};
  border-color: ${r("accent")};
  color: ${r("on-accent")};
}
.nc-btn:focus-visible {
  outline: ${r("focus-width-strong")} solid ${r("focus-ring")};
  outline-offset: ${r("control-gap")};
}
.nc-btn:disabled { color: ${r("text-sub")}; border-color: ${r("divider")}; cursor: not-allowed; }
.nc-toggle {
  border: 0;
  border-bottom: ${r("hairline")} solid transparent;
  background: transparent;
  color: ${r("text-sub")};
  font-size: ${r("label-size")};
  font-weight: ${r("control-weight")};
  letter-spacing: ${r("label-tracking")};
  text-transform: uppercase;
  padding: 0 0 ${r("control-gap")};
  cursor: pointer;
  align-self: flex-start;
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition-property: color, border-color;
  transition-duration: ${r("transition-feedback")};
}
.nc-toggle:hover, .nc-toggle[aria-pressed="true"] { color: ${r("text")}; }
.nc-toggle:hover { border-bottom-color: ${r("text")}; }
.nc-toggle[aria-pressed="true"] { border-bottom-color: ${r("accent")}; }
.nc-toggle[data-nc-role="mute"][aria-pressed="true"] { color: ${r("rhythm.track-mute")}; }
.nc-toggle[data-nc-role="solo"][aria-pressed="true"] {
  color: ${r("rhythm.track-solo")};
  border-bottom-color: ${r("rhythm.track-solo")};
}
.nc-toggle:focus-visible {
  outline: ${r("focus-width")} solid ${r("focus-ring")};
  outline-offset: ${r("control-gap")};
}
/* Underline tabs (ASTRID .nc-seg): words on a hairline, the chosen one in text with a tab-mark accent bar on the
   line. Radio semantics stay (role="radio", aria-checked). */
.nc-seg {
  display: flex;
  border-bottom: ${r("hairline")} solid ${r("divider")};
  margin-bottom: ${r("module-gap")};
  min-width: 0;
}
.nc-seg > button {
  flex: 1 1 0;
  position: relative;
  min-width: 0;
  padding: ${r("tab-pad-y")} 0;
  border: 0;
  background: transparent;
  color: ${r("text-sub")};
  font-size: ${r("tab-size")};
  font-weight: ${r("control-weight")};
  white-space: nowrap;
  cursor: pointer;
  transition-property: color;
  transition-duration: ${r("transition-feedback")};
}
.nc-seg:has(> button:nth-child(4)) > button { font-size: ${r("label-size")}; padding-inline: ${r("control-gap")}; }
.nc-seg > button:hover { color: ${r("text")}; }
.nc-seg > button[aria-checked="true"] { color: ${r("text")}; }
.nc-seg > button[aria-checked="true"]::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: calc(${r("hairline")} * -1);
  height: ${r("tab-mark")};
  background: ${r("accent")};
}
.nc-seg > button:focus-visible {
  outline: ${r("focus-width")} solid ${r("focus-ring")};
  outline-offset: calc(${r("focus-width")} * -1);
}
.nc-select {
  flex: 1 1 auto;
  min-width: 0;
  appearance: none;
  background: transparent;
  border: 0;
  border-bottom: ${r("hairline")} solid ${r("divider")};
  border-radius: 0;
  color: ${r("text")};
  font-size: ${r("body-size")};
  padding: ${r("control-gap")} ${r("select-pad-end")} ${r("control-gap")} 0;
  cursor: pointer;
  transition: none;
}
.nc-select:hover:not(:disabled) { border-bottom-color: ${r("text-sub")}; }
.nc-select:focus-visible { outline: none; border-bottom-color: ${r("accent")}; }
/* The ▾ (Peter, 2026-11-23: "1/8" and "50%" didn't look like dropdowns; 2026-11-24: ASTRID's ▾, 8×4 px, 3 px in, on
   every instrument). A small solid
   triangle at the select's end, inside its end padding, so the words keep their room: quiet (text-sub), the text
   colour on hover and focus, the divider grey when the select is off. Drawn as a background (a <select> has no
   ::after), so it is the same on every platform and font. .nc-dd puts the same ▾ on an app's own select. */
:is(.nc-select, .nc-dd) {
${ki("text-sub")}
  background-size: ${r("select-mark")} ${r("select-mark-h")};
  background-position: right ${r("select-mark-inset")} top 55%;
  background-repeat: no-repeat;
  background-origin: border-box;
}
.nc-dd { appearance: none; }
:is(.nc-select, .nc-dd):is(:hover, :focus):not(:disabled) {
${ki("text")}
}
:is(.nc-select, .nc-dd):disabled {
${ki("divider")}
}
/* Slots on one line, Morph under them as a slider row (label and value, then the slider). */
.nc-slot-row { flex-direction: column; align-items: stretch; gap: ${r("module-gap")}; }
.nc-slot-line { display: flex; flex-wrap: nowrap; align-items: center; gap: ${r("slot-gap")}; min-width: 0; }
.nc-morph-field { padding-bottom: 0; }
.nc-snap-row {
  display: flex;
  flex-wrap: nowrap;
  gap: ${r("slot-gap")};
  min-width: 0;
  flex: 1 1 auto;
}
.nc-snap-wrap {
  position: relative;
  flex: 1 1 ${r("slot-size")};
  width: ${r("slot-size")};
  max-width: ${r("slot-size")};
  min-width: 0;
  height: ${r("slot-size")};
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
  border: ${r("hairline")} solid ${r("divider")};
  border-radius: ${r("slot-radius")};
  background: transparent;
  color: ${r("text-sub")};
  font-family: ${r("font-readout")};
  font-size: ${r("slot-font-size")};
  line-height: ${r("label-leading")};
  padding: 0;
  cursor: pointer;
  transition: none;
}
.nc-snap:hover { border-color: ${r("text-sub")}; }
/* Has saved content: an ink outline and ink digit, as in Bass (no grey fill). Empty: hairline, sub ink. */
.nc-snap[data-filled="true"] {
  border-color: ${r("text-sub")};
  color: ${r("text")};
}
/* Active (Bass): the accent outline, ink and underline, in every theme and surprise palette. */
.nc-snap[data-active="true"] {
  background: transparent;
  border-color: ${r("accent")};
  color: ${r("accent")};
  box-shadow: inset 0 calc(-1 * ${r("focus-width")} * 2) 0 ${r("accent")};
}
/* Queued for the end of the bar (Bass): a faint accent underline and outline that go full accent on each beat
   (audio-driven, from the playhead), steady under reduced motion. A second tap switches now. */
.nc-snap[data-queued="true"] {
  color: ${r("accent")};
  outline: ${r("focus-width")} solid ${r("accent-faint")};
  outline-offset: ${r("hairline")};
  box-shadow: inset 0 calc(-1 * ${r("focus-width")} * 2) 0 ${r("accent-faint")};
}
.nc-snap[data-queued="true"][data-pulse="true"] {
  outline-color: ${r("accent")};
  background: ${r("accent-soft")};
  box-shadow: inset 0 calc(-1 * ${r("focus-width")} * 2) 0 ${r("accent")};
}
/* Edited since it was stored or recalled: a small dot in the corner, in the slot's ink. */
.nc-snap[data-edited="true"] { position: relative; }
.nc-snap[data-edited="true"]::after {
  content: "";
  position: absolute;
  top: ${r("control-gap")};
  right: ${r("control-gap")};
  width: ${r("control-gap")};
  height: ${r("control-gap")};
  border-radius: 50%;
  background: currentColor;
}
.nc-snap:focus-visible {
  outline: ${r("focus-width")} solid ${r("focus-ring")};
  outline-offset: ${r("hairline")};
}
.nc-sparkle {
  position: relative;
  flex: 0 0 ${r("sparkle-size")};
  width: ${r("sparkle-size")};
  height: ${r("sparkle-size")};
  margin-inline: ${r("rhythm.sparkle-gap")};
  padding: 0;
  border: 0;
  background: transparent;
  color: ${r("text-sub")};
  display: grid;
  place-items: center;
  cursor: pointer;
  transition-property: color;
  transition-duration: ${r("transition-feedback")};
}
.nc-play-row {
  display: flex;
  align-items: stretch;
  gap: ${r("rhythm.sparkle-gap")};
}
.nc-play-row > .nc-btn { flex: 1 1 auto; width: auto; }
.nc-sparkle-btn {
  flex: 0 0 ${r("target-min")};
  width: ${r("target-min")};
  min-height: ${r("target-min")};
  padding: 0;
  border: ${r("hairline")} solid ${r("divider")};
  background: ${r("surprise-fill")};
  color: ${r("surprise-ink")};
  display: grid;
  place-items: center;
  cursor: pointer;
  transition-property: color, background-color, transform;
  transition-duration: ${r("transition-feedback")};
}
.nc-sparkle-btn svg { width: calc(${r("target-min")} / 2); height: calc(${r("target-min")} / 2); display: block; }
.nc-sparkle-btn:hover { background: ${r("surface-raised")}; }
.nc-sparkle-btn:active { transform: scale(0.985); }
.nc-sparkle-btn:focus-visible {
  outline: ${r("focus-width")} solid ${r("focus-ring")};
  outline-offset: ${r("hairline")};
}
.nc-sparkle svg { width: ${r("sparkle-icon-size")}; height: ${r("sparkle-icon-size")}; display: block; }
.nc-sparkle:hover { color: ${r("text")}; }
.nc-sparkle:focus-visible {
  outline: ${r("focus-width")} solid ${r("focus-ring")};
  outline-offset: ${r("hairline")};
}
.nc-module-hd:has(> .nc-snap-msg:not(:empty)) { flex-wrap: wrap; row-gap: 0; }
.nc-snap-msg:not(:empty) { order: 1; flex-basis: 100%; }
.nc-snap-msg {
  flex: 1 1 auto;
  min-width: 0;
  text-align: left;
  font-family: ${r("font-readout")};
  font-size: ${r("readout-size-small")};
  color: ${r("text-sub")};
  white-space: normal;
  overflow: hidden;
  transition: none;
}
.nc-module[data-nc-slim] {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: ${r("header-gap")};
}
.nc-module[data-nc-slim] .nc-module-hd { display: contents; }
.nc-module[data-nc-slim] .nc-title { order: 0; }
.nc-module[data-nc-slim] .nc-snap-msg { order: 1; }
.nc-module[data-nc-slim] .nc-slim { order: 2; margin-top: 0; }
.nc-module[data-nc-slim] .nc-module-end { order: 3; }
.nc-steps {
  display: flex;
  flex-wrap: nowrap;
  gap: ${r("rhythm.step-gap")};
  min-width: 0;
  flex: 1 1 auto;
}
.nc-name {
  flex: 0 1 ${r("name-width")};
  width: ${r("name-width")};
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: ${r("font-readout")};
  font-size: ${r("readout-size-small")};
  border: 0;
  background: transparent;
  padding: 0;
  text-align: left;
  cursor: pointer;
  user-select: none;
  -webkit-user-select: none;
}
.nc-name:focus-visible {
  outline: ${r("focus-width")} solid ${r("focus-ring")};
  outline-offset: ${r("hairline")};
}
/* Beats read at a glance: every 4 steps the gap widens from step-gap to beat-gap (one beat = one pad row on phones). */
/* Counted among the cells only ("of .nc-step-wrap"): the lane's end handle sits between cells when the lane is short,
   and must not push a beat gap onto the wrong cell. */
.nc-steps > .nc-step-wrap:nth-child(4n + 1 of .nc-step-wrap):not(:first-child) {
  margin-inline-start: calc(${r("beat-gap")} - ${r("rhythm.step-gap")});
}
/* Every lane row bleeds a little into the module padding, so the selected one can be tinted edge to edge (M, S,
   name, steps, menu) with its marker clear of the M button, without moving anything when the selection changes. */
.nc-row[data-nc-row] {
  margin-inline: calc(-1 * ${r("row-inset")});
  padding-inline: ${r("row-inset")};
}
/* The selected lane is lit, not just underlined: the whole row tinted, with a solid accent bar at its start. */
.nc-row[data-selected="true"] {
  background: ${r("accent-tint")};
  box-shadow: inset ${r("marker-width")} 0 0 ${r("accent")};
}
/* Also selected (multi-select): the same tint, no marker; the name underlined. */
.nc-row[data-picked="true"] { background: ${r("accent-tint")}; }
.nc-row[data-picked="true"] .nc-name,
.nc-row[data-selected="true"] .nc-name {
  color: ${r("text")};
  text-decoration: underline;
  text-decoration-color: ${r("accent")};
  text-decoration-thickness: ${r("hairline")};
  text-underline-offset: ${r("control-gap")};
}
/* On the tint, off steps and unlit M/S are paper squares (step-cell-off), as in the mockup, so their outlines stay
   crisp instead of melting into the tint. */
.nc-row[data-selected="true"] .nc-step:not([aria-pressed="true"]):not([data-accent="true"]):not([data-out="true"]),
.nc-row[data-selected="true"] .nc-ms:not([aria-pressed="true"]),
.nc-row[data-picked="true"] .nc-step:not([aria-pressed="true"]):not([data-accent="true"]):not([data-out="true"]),
.nc-row[data-picked="true"] .nc-ms:not([aria-pressed="true"]) { background: ${r("rhythm.step-cell-off")}; }
/* Moves (renderMoves): a label column, then quiet square icon buttons that darken on hover (Bass's look). */
.nc-moves { display: flex; flex-direction: column; gap: ${r("move-row-gap")}; margin-top: ${r("page-body-gap")}; }
.nc-moves-row { display: flex; align-items: center; gap: ${r("module-gap")}; }
.nc-moves-label {
  flex: none;
  width: ${r("move-label-width")};
  font-size: ${r("label-size")};
  font-weight: ${r("label-weight")};
  letter-spacing: ${r("label-tracking")};
  text-transform: uppercase;
  color: ${r("text-sub")};
}
.nc-moves-btns { display: flex; flex-wrap: wrap; gap: ${r("move-gap")}; min-width: 0; }
.nc-moves-btn {
  display: grid;
  place-items: center;
  width: ${r("move-size")};
  height: ${r("move-size")};
  padding: 0;
  border: ${r("hairline")} solid ${r("divider")};
  border-radius: ${r("slot-radius")};
  background: transparent;
  color: ${r("text-sub")};
  cursor: pointer;
}
.nc-moves-icon { width: ${r("move-icon")}; height: ${r("move-icon")}; }
.nc-moves-btn:hover:not(:disabled) { color: ${r("text")}; border-color: ${r("text-sub")}; }
.nc-moves-btn:focus-visible { outline: ${r("focus-width")} solid ${r("focus-ring")}; outline-offset: ${r("hairline")}; }
.nc-moves-btn:disabled { color: ${r("divider")}; cursor: default; }
@media (pointer: coarse) {
  .nc-moves-btn { width: ${r("target-min")}; height: ${r("target-min")}; }
}
/* Muted, or silenced by another lane's solo: the lane's steps dim by colour, not just its button. On steps fill with
   text-sub (the velocity shade is set aside while silent), off steps keep only a divider outline. */
.nc-row[data-silent="true"] .nc-step { border-color: ${r("divider")}; }
.nc-row[data-silent="true"] .nc-step[aria-pressed="true"] { background: ${r("text-sub")}; border-color: ${r("text-sub")}; }
.nc-name[data-nc-lane="1"] { color: ${r("rhythm.lane-1")}; }
.nc-name[data-nc-lane="2"] { color: ${r("rhythm.lane-2")}; }
.nc-name[data-nc-lane="3"] { color: ${r("rhythm.lane-3")}; }
.nc-name[data-nc-lane="4"] { color: ${r("rhythm.lane-4")}; }
.nc-ms-wrap {
  position: relative;
  flex: 0 0 ${r("slider-pitch")};
  height: ${r("slider-pitch")};
}
.nc-ms {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  padding: 0;
  border: ${r("hairline")} solid ${r("divider")};
  border-radius: ${r("slot-radius")};
  background: transparent;
  color: ${r("text-sub")};
  font-size: ${r("label-size")};
  font-weight: ${r("label-weight")};
  cursor: pointer;
  transition: none;
}
.nc-ms:hover { color: ${r("text")}; }
.nc-ms[data-nc-ms="mute"][aria-pressed="true"] {
  background: ${r("rhythm.track-mute")};
  border-color: ${r("rhythm.track-mute")};
  color: ${r("surface-page")};
}
.nc-ms[data-nc-ms="solo"][aria-pressed="true"] {
  background: ${r("rhythm.track-solo")};
  border-color: ${r("rhythm.track-solo")};
  color: ${r("surface-page")};
}
.nc-ms:focus-visible {
  outline: ${r("focus-width")} solid ${r("focus-ring")};
  outline-offset: ${r("hairline")};
}
.nc-step-wrap {
  position: relative;
  flex: 1 1 ${r("rhythm.step-cell-size")};
  min-width: 0;
  aspect-ratio: 1;
  max-height: ${r("slider-pitch")};
}
.nc-step {
  position: absolute;
  inset: 0;
  overflow: hidden;
  width: 100%;
  height: 100%;
  border: ${r("hairline")} solid ${r("text-sub")};
  border-radius: ${r("slot-radius")};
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
  background: ${r("velocity-fill")};
  border-color: ${r("velocity-fill")};
  color: ${r("rhythm.step-cell-ink")};
}
.nc-step[aria-pressed="true"][data-accent="true"] {
  box-shadow: inset 0 calc(-1 * ${r("rhythm.accent-mark-size")}) 0 0 ${r("rhythm.accent-mark")};
}
/* The playing step, Bass's method: an accent ring outside the step, one hairline clear of it, so it reads the same on an
   empty step or a filled one at any velocity, and every lane's ring at the playhead forms one column. It lifts
   above its neighbours (the ring is wider than step-gap). No transition: it follows the audio clock, step by step. */
.nc-step[data-playhead="true"] {
  z-index: 1;
  outline: ${r("playhead-width")} solid ${r("rhythm.playhead")};
  outline-offset: ${r("playhead-offset")};
}
.nc-step[data-bar="true"] { border-bottom-color: ${r("rhythm.bar-accent")}; }
/* A step's mark (StepCell.mark, data-nc-mark): a short tag in the lower right corner, e.g. NYX's bar number on a step
   that plays in one bar only. In the step's own ink: text-sub on an empty step, the accent mark's paper on a filled
   one (tested on every fill of the velocity ramp); above the accent bar when the step is accented. */
:is(.nc-step, .nc-pad)[data-nc-mark]::after {
  content: attr(data-nc-mark);
  position: absolute;
  right: ${r("rhythm.step-mark-inset")};
  bottom: ${r("rhythm.step-mark-inset")};
  font-family: ${r("font-readout")};
  font-size: ${r("rhythm.step-mark-size")};
  font-weight: ${r("control-weight")};
  line-height: 1;
  color: ${r("text-sub")};
  pointer-events: none;
}
:is(.nc-step, .nc-pad)[aria-pressed="true"][data-nc-mark]::after { color: ${r("rhythm.accent-mark")}; }
:is(.nc-step, .nc-pad)[aria-pressed="true"][data-accent="true"][data-nc-mark]::after {
  bottom: calc(${r("rhythm.step-mark-inset")} + ${r("rhythm.accent-mark-size")});
}
/* Chance below 100%: a dashed outline at the same width (style only, no opacity, since shade means velocity). The fill
   stops at the padding box, so the dashes are the step's own colour with the row showing between them. */
.nc-step[data-dim="true"] { border-style: dashed; background-clip: padding-box; }
/* Per-lane length: steps past the end are ghosted on the selected row; the end handle sits after the last step. */
.nc-step[data-out="true"] { border-color: ${r("divider")}; background: transparent; pointer-events: none; }
/* Every lane lays its handle out the same way, selected or not, and the handle takes no width in the row: its negative
   margins cancel its own width and the step gap it adds, so it sits centred in the gap after the last step and the
   cells never move when the selection changes. Unselected lanes keep it hidden (visibility, so it cannot be focused). */
.nc-len-handle {
  display: block;
  visibility: hidden;
  position: relative;
  flex: none;
  align-self: stretch;
  width: ${r("control-gap")};
  margin-inline: calc((${r("control-gap")} + ${r("rhythm.step-gap")}) / -2);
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
  width: ${r("hairline")};
  height: ${r("target-min")};
  max-height: calc(${r("target-min")} / 2);
  transform: translate(-50%, -50%);
  border-inline: ${r("hairline")} solid ${r("text-sub")};
  background: ${r("text-sub")};
}
.nc-row[data-selected="true"] .nc-len-handle { visibility: visible; z-index: 1; }
.nc-len-handle:hover::before, .nc-len-handle[data-dragging="true"]::before { background: ${r("text")}; border-color: ${r("text")}; }
.nc-len-handle:focus-visible { outline: ${r("focus-width")} solid ${r("focus-ring")}; outline-offset: ${r("hairline")}; }
button.nc-pads-label {
  border: 0;
  background: transparent;
  min-height: ${r("target-min")};
  padding: 0;
  font-family: inherit;
  cursor: pointer;
}
button.nc-pads-label[aria-pressed="true"] { color: ${r("accent")}; }
.nc-pad[data-out="true"] { border-color: ${r("divider")}; border-style: dashed; background: transparent; color: ${r("text-sub")}; }
.nc-pad[data-end="true"] { box-shadow: inset calc(-1 * ${r("focus-width")} * 2) 0 0 ${r("text")}; }
.nc-pad[data-end="true"][aria-pressed="true"][data-accent="true"] {
  box-shadow: inset calc(-1 * ${r("focus-width")} * 2) 0 0 ${r("text")}, inset 0 calc(-1 * ${r("rhythm.accent-mark-size")}) 0 0 ${r("rhythm.accent-mark")};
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
  font-size: ${r("label-size")};
  font-weight: ${r("label-weight")};
  letter-spacing: ${r("label-tracking")};
  text-transform: uppercase;
  color: ${r("text")};
}
.nc-step-tools {
  display: flex;
  align-items: stretch;
  gap: ${r("module-gap")};
  margin-bottom: ${r("module-gap")};
}
.nc-step-tools > .nc-seg { flex: 1 1 auto; align-self: flex-end; margin-bottom: 0; }
/* No margin (nor the sparkle's): the row gap already sets the dice off the length handle, and 1024 needs the
   width for 18 px cells now that beats are split by beat-gap. */
.nc-row-dice { flex: none; margin-inline: 0; }
.nc-pads-dice svg { width: calc(${r("target-min")} / 3); height: calc(${r("target-min")} / 3); display: block; margin: auto; }
.nc-fill { padding-inline: ${r("module-gap")}; touch-action: none; user-select: none; -webkit-user-select: none; }
/* Clear is a tap, not a hold: phones still scroll over it. */
.nc-clear { touch-action: manipulation; }
.nc-fill[aria-pressed="true"] { background: ${r("text")}; border-color: ${r("text")}; color: ${r("surface-page")}; }
.nc-pads-step, .nc-pads-play, .nc-fill {
  flex: none;
  min-width: ${r("target-min")};
  min-height: ${r("target-min")};
  border: ${r("hairline")} solid ${r("divider")};
  border-radius: ${r("slot-radius")};
  background: ${r("surface-page")};
  color: ${r("text")};
  font-family: ${r("font-ui")};
  font-size: ${r("label-size")};
  font-weight: ${r("title-weight")};
  letter-spacing: ${r("label-tracking")};
  text-transform: uppercase;
  cursor: pointer;
  transition: none;
}
.nc-pads-play { padding-inline: ${r("module-gap")}; }
.nc-pads-play[aria-pressed="true"] { background: ${r("text")}; border-color: ${r("text")}; color: ${r("surface-page")}; }
.nc-pads-step:focus-visible, .nc-pads-play:focus-visible, .nc-fill:focus-visible {
  outline: ${r("focus-width")} solid ${r("focus-ring")};
  outline-offset: ${r("hairline")};
}
/* Fill and Clear are text actions, like the page's Save and Load (Peter, 2026-10-31: the buttons took too much
   height). Fill held reads as pressed: ink with an ink underline. On a coarse pointer an invisible pad keeps each a
   full target (below). */
:is(.nc-step-tools .nc-fill, .nc-fill.nc-clear) {
  min-width: 0;
  min-height: 0;
  align-self: center;
  border: 0;
  border-bottom: ${r("hairline")} solid transparent;
  border-radius: 0;
  background: transparent;
  padding: 0 0 ${r("control-gap")};
  color: ${r("text-sub")};
  font-weight: ${r("control-weight")};
  transition-property: color, border-color;
  transition-duration: ${r("transition-feedback")};
}
:is(.nc-step-tools .nc-fill, .nc-fill.nc-clear):hover,
:is(.nc-step-tools .nc-fill, .nc-fill.nc-clear)[aria-pressed="true"] { background: transparent; color: ${r("text")}; border-bottom-color: ${r("text")}; }
:is(.nc-step-tools .nc-fill, .nc-fill.nc-clear):focus-visible { outline-offset: ${r("control-gap")}; }
/* Two text actions side by side (Fill, Clear) get the page actions' gap. */
.nc-step-tools .nc-fill + .nc-fill { margin-left: ${r("page-action-gap")}; }
.nc-pad {
  position: relative;
  overflow: hidden;
  min-height: calc(${r("target-min")} * 1.25);
  border: ${r("hairline")} solid ${r("text-sub")};
  border-radius: ${r("slot-radius")};
  background: transparent;
  color: ${r("text-sub")};
  font-family: ${r("font-readout")};
  font-size: ${r("readout-size-small")};
  text-align: start;
  vertical-align: top;
  padding: ${r("control-gap")} ${r("module-gap")};
  cursor: pointer;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  transition: none;
}
/* Pads show the selected lane's steps, so they follow the same rules: fill = velocity, accent = the paper mark,
   chance below 100% = dashed outline. */
.nc-pad[aria-pressed="true"] {
  background: ${r("velocity-fill")};
  border-color: ${r("velocity-fill")};
  color: ${r("rhythm.step-cell-ink")};
}
.nc-pad[aria-pressed="true"][data-accent="true"] {
  box-shadow: inset 0 calc(-1 * ${r("rhythm.accent-mark-size")}) 0 0 ${r("rhythm.accent-mark")};
}
.nc-pad[data-playhead="true"] {
  outline: ${r("playhead-width")} solid ${r("rhythm.playhead")};
  outline-offset: ${r("playhead-offset")};
}
.nc-pad[data-dim="true"] { border-style: dashed; background-clip: padding-box; }
.nc-pads[data-silent="true"] .nc-pad { border-color: ${r("divider")}; color: ${r("text-sub")}; }
.nc-pads[data-silent="true"] .nc-pad[aria-pressed="true"] { background: ${r("text-sub")}; border-color: ${r("text-sub")}; color: ${r("surface-page")}; }
.nc-pad:focus-visible {
  outline: ${r("focus-width")} solid ${r("focus-ring")};
  outline-offset: ${r("hairline")};
}
.nc-step:focus-visible {
  outline: ${r("focus-width")} solid ${r("focus-ring")};
  outline-offset: ${r("hairline")};
}
/* A focused step or pad that is also playing keeps the playhead ring (focus comes later at the same specificity and
   would thin it to focus-width; both are the accent). */
.nc-step[data-playhead="true"]:focus-visible, .nc-pad[data-playhead="true"]:focus-visible {
  outline-width: ${r("playhead-width")};
  outline-offset: ${r("playhead-offset")};
}
.nc-ui-fx {
  margin-inline: calc(${r("module-pad")} * -1);
  padding: ${r("stack-card-pad-y")} ${r("module-pad")};
  min-width: 0;
  transition: none;
}
.nc-ui-fx-name {
  margin: 0 0 ${r("module-gap")} 0;
  font-size: ${r("body-size")};
  font-weight: ${r("fx-name-weight")};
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
  gap: ${r("module-gap")};
  margin-bottom: ${r("module-gap")};
  min-width: 0;
}
.nc-ui-fx-hd > .nc-ui-fx-name { margin: 0 auto 0 0; }
/* A filter curve above the row it draws (Peter, 2026-11-07: "In Sampler, the filter slider belongs UNDER the
   graphic"): its 20 Hz and 20 kHz sit on the canvas's bottom edge, so the next row keeps a gap's distance. */
.nc-ui-fx > .nc-field:has(> .nc-canvas[data-nc-paint="filter"]) + .nc-field { margin-top: ${r("module-gap")}; }
/* Fold (onFold): a −/+ after the switch. Folded, the card keeps its header row only; in a console row from 769 px it
   is a narrow column instead (below). It folds and unfolds at once: no motion. */
.nc-ui-fx-hd > [data-nc-fx-hide] { flex: none; }
/* Like a channel strip's (Peter, 2026-11-01: "the minimize icon should be positioned in the same place as the
   instrument channels"): the fold triangle sits in the card's top-left corner, above the name. */
.nc-ui-fx:has(> .nc-ui-fx-hd > [data-nc-fx-hide]) { position: relative; }
.nc-ui-fx-hd > [data-nc-fx-hide] { position: absolute; top: ${r("control-gap")}; left: ${r("control-gap")}; z-index: 1; }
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
  padding: ${r("hairline")};
  border: 0;
  background: transparent;
  color: ${r("text-sub")};
  line-height: 1;
  cursor: pointer;
}
.nc-fold-toggle:hover { color: ${r("text")}; }
.nc-fold-toggle:focus-visible { outline: ${r("focus-width")} solid ${r("focus-ring")}; outline-offset: ${r("hairline")}; }
.nc-fold-tri {
  display: block;
  width: calc(${r("control-gap")} * 1.5);
  height: calc(${r("control-gap")} * 2);
  background: currentColor;
  clip-path: polygon(0 0, 100% 50%, 0 100%);
  transition: transform ${r("motion-press")} ${r("motion-press-easing")};
}
.nc-fold-toggle[aria-expanded="false"] .nc-fold-tri,
.nc-ui-fx-fold > .nc-fold-tri { transform: scaleX(-1); }
.nc-ui-fx-fold > .nc-fold-tri { flex: none; color: ${r("text-sub")}; }
.nc-ui-fx-fold:hover > .nc-fold-tri { color: ${r("text")}; }
.nc-ui-fx-fold { display: none; }
/* A folded card's column width: fx-fold-width, or fx-fold-width-slim for a card with foldSlim (the Studio's send
   returns; Peter, 2026-11-01: "make send effect minimized state 50% thinner"). */
.nc-ui-fx { --nc-fx-fold-w: ${r("fx-fold-width")}; }
.nc-ui-fx[data-nc-fold-slim] { --nc-fx-fold-w: ${r("fx-fold-width-slim")}; }
.nc-ui-fx[data-nc-folded] > :not(.nc-ui-fx-hd, .nc-token-probe) { display: none; }
.nc-ui-fx[data-nc-folded] > .nc-ui-fx-hd { margin-bottom: 0; }
.nc-ui-fx-fold {
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: ${r("module-gap")};
  flex: 1 1 auto;
  width: 100%;
  min-height: 0;
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: ${r("text-sub")};
  font: inherit;
  cursor: pointer;
  transition: none;
}
.nc-ui-fx-fold:focus-visible { outline: ${r("focus-width")} solid ${r("focus-ring")}; outline-offset: ${r("control-gap")}; }
/* The on/off word as the switch draws it: off text-sub, on text with the accent hairline. */
.nc-ui-fx-fold-state {
  padding-bottom: ${r("control-gap")};
  border-bottom: ${r("hairline")} solid transparent;
  font-size: ${r("label-size")};
  font-weight: ${r("control-weight")};
  letter-spacing: ${r("label-tracking")};
  text-transform: uppercase;
  line-height: ${r("label-leading")};
}
.nc-ui-fx-fold[data-on="true"] .nc-ui-fx-fold-state { color: ${r("text")}; border-bottom-color: ${r("accent")}; }
/* The name read bottom to top (the Studio's instrument spine). */
.nc-ui-fx-fold-name {
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  font-size: ${r("body-size")};
  font-weight: ${r("fx-name-weight")};
  color: ${r("text")};
  white-space: nowrap;
}
.nc-ui-fx-fold:hover .nc-ui-fx-fold-state { color: ${r("text")}; }
/* The slim column (fx-fold-width-slim): the same parts, the on/off word a step smaller so OFF fits with room. */
.nc-ui-fx[data-nc-fold-slim] .nc-ui-fx-fold-state { font-size: ${r("scale-size")}; letter-spacing: 0; }
.nc-ui-fx-visual { display: block; width: 100%; height: ${r("display-height")}; }
/* Level steps (level-steps.js, Gate's strip): a display like the EQ graph's, a column per step (beats a gap apart,
   swing widening the first of each pair), the level a soft bar, the shape's curve in the accent over it, the playing
   step ringed (the accent while locked to Play, quieter while it runs free). Under it the step numbers and the shape
   tabs. A long press opens the shape picker over the step. */
.nc-lsteps { position: relative; min-width: 0; margin-bottom: ${r("control-gap")}; }
.nc-lsteps-plot {
  position: relative;
  display: flex;
  align-items: stretch;
  gap: ${r("slot-gap")};
  height: ${r("level-steps-height")};
  padding: calc(${r("slot-gap")} * 2);
  background: ${r("eq-graph-bg")};
  border-radius: ${r("slot-radius")};
  box-shadow: inset 0 0 0 ${r("hairline")} ${r("divider")};
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  cursor: ns-resize;
}
.nc-lsteps-plot:focus-visible { outline: ${r("focus-width")} solid ${r("focus-ring")}; outline-offset: ${r("hairline")}; }
.nc-ui-fx[data-nc-max] .nc-lsteps-plot { height: ${r("level-steps-height-max")}; }
.nc-lsteps-step { position: relative; flex: var(--nc-lsteps-grow, 1) 1 0; min-width: 0; border-radius: ${r("slot-radius")}; }
.nc-lsteps-step[data-beat="true"], .nc-lsteps-axis > span[data-beat="true"] { margin-inline-start: calc(${r("beat-gap")} - ${r("slot-gap")}); }
.nc-lsteps-step > svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; overflow: visible; pointer-events: none; }
.nc-lsteps-level { fill: ${r("level-steps-bar")}; }
.nc-lsteps-env { fill: ${r("level-steps-curve")}; }
.nc-lsteps-top { fill: none; stroke: ${r("level-steps-curve")}; stroke-width: ${r("grid-stroke")}; vector-effect: non-scaling-stroke; }
.nc-lsteps-floor { stroke: ${r("divider")}; stroke-width: ${r("grid-stroke")}; vector-effect: non-scaling-stroke; }
.nc-lsteps-step[data-zero="true"] .nc-lsteps-floor { stroke: ${r("text-sub")}; stroke-dasharray: 2 2; }
/* 1/8T with 16 steps: 13-16 don't play. Dashed and empty, as a step grid's out-of-range steps. */
.nc-lsteps-step[data-out="true"] { box-shadow: inset 0 0 0 ${r("hairline")} ${r("divider")}; }
.nc-lsteps-step[data-out="true"] .nc-lsteps-level, .nc-lsteps-step[data-out="true"] .nc-lsteps-env { fill: transparent; }
.nc-lsteps-step[data-out="true"] .nc-lsteps-top { stroke: ${r("divider")}; }
.nc-lsteps-step[data-playhead="true"] { z-index: 1; outline: ${r("playhead-width")} solid ${r("playhead")}; outline-offset: ${r("playhead-offset")}; }
.nc-lsteps-step[data-playhead="true"][data-locked="false"] { outline-color: ${r("level-steps-free")}; outline-width: ${r("hairline")}; }
.nc-lsteps-step[data-focus="true"] { box-shadow: inset 0 calc(${r("playhead-width")} * -1) 0 0 ${r("focus-ring")}; }
.nc-lsteps-plot:not(:focus-visible) .nc-lsteps-step[data-focus="true"] { box-shadow: none; }
.nc-lsteps[data-on="false"] .nc-lsteps-env, .nc-lsteps[data-on="false"] .nc-lsteps-level { fill: ${r("divider")}; }
.nc-lsteps[data-on="false"] .nc-lsteps-top { stroke: ${r("text-sub")}; }
.nc-lsteps-step[data-dragging="true"]::after {
  content: attr(data-level);
  position: absolute;
  left: 50%;
  bottom: 100%;
  transform: translate(-50%, calc(calc(${r("slot-gap")} * 2) * -1));
  padding: calc(${r("slot-gap")} / 2) calc(${r("slot-gap")} * 2);
  border-radius: ${r("slot-radius")};
  background: ${r("accent")};
  color: ${r("on-accent")};
  font-family: ${r("font-readout")};
  font-size: ${r("readout-size-small")};
  white-space: nowrap;
  pointer-events: none;
}
.nc-lsteps-axis {
  display: flex;
  gap: ${r("slot-gap")};
  padding: ${r("slot-gap")} calc(${r("slot-gap")} * 2) 0;
  font-family: ${r("font-readout")};
  font-size: ${r("slot-font-size")};
  line-height: 1;
  color: ${r("text-sub")};
}
.nc-lsteps-axis > span { flex: var(--nc-lsteps-grow, 1) 1 0; min-width: 0; }
.nc-lsteps-shapes { display: flex; border-bottom: ${r("hairline")} solid ${r("divider")}; margin-top: ${r("control-gap")}; min-width: 0; }
.nc-lsteps-shapes[hidden] { display: none; }
.nc-lsteps-shape, .nc-lsteps-pick > button {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${r("slot-gap")};
  border: 0;
  background: transparent;
  color: ${r("text-sub")};
  font-family: ${r("font-ui")};
  font-size: ${r("label-size")};
  cursor: pointer;
  white-space: nowrap;
}
.nc-lsteps-shape { position: relative; flex: 1 1 0; min-width: 0; padding: ${r("slot-gap")} 0 ${r("control-gap")}; }
.nc-lsteps-shape:hover, .nc-lsteps-pick > button:hover { color: ${r("text")}; }
.nc-lsteps-shape[aria-selected="true"] { color: ${r("text")}; }
.nc-lsteps-shape[aria-selected="true"]::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: calc(${r("hairline")} * -1);
  height: ${r("tab-mark")};
  background: ${r("accent")};
}
.nc-lsteps-shape:focus-visible, .nc-lsteps-pick > button:focus-visible { outline: ${r("focus-width")} solid ${r("focus-ring")}; outline-offset: calc(${r("focus-width")} * -1); }
.nc-lsteps-ico { width: calc(${r("label-size")} * 1.8); height: calc(${r("label-size")} * 0.9); overflow: visible; }
.nc-lsteps-ico path { fill: none; stroke: currentColor; stroke-width: ${r("curve-stroke")}; vector-effect: non-scaling-stroke; }
.nc-lsteps-pick {
  position: absolute;
  z-index: 3;
  top: 0;
  left: var(--nc-lsteps-pick-x, 0);
  display: flex;
  align-items: stretch;
  gap: ${r("slot-gap")};
  padding: calc(${r("slot-gap")} * 2);
  background: ${r("surface-page")};
  border-radius: ${r("slot-radius")};
  box-shadow: 0 0 0 ${r("hairline")} ${r("divider")};
}
.nc-lsteps-pick[hidden] { display: none; }
.nc-lsteps-pick-head { align-self: center; padding: 0 calc(${r("slot-gap")} * 2); font-family: ${r("font-readout")}; font-size: ${r("readout-size-small")}; color: ${r("text-sub")}; white-space: nowrap; }
.nc-lsteps-pick > button { padding: calc(${r("slot-gap")} * 2); border-radius: ${r("slot-radius")}; }
.nc-lsteps-pick > button[aria-checked="true"] { color: ${r("on-accent")}; background: ${r("accent")}; }
@media (pointer: coarse) {
  .nc-lsteps-shape, .nc-lsteps-pick > button { min-height: ${r("target-min")}; justify-content: center; }
  .nc-lsteps-pick > button { min-width: ${r("target-min")}; }
}
/* EQ graph (eq-graph.js): a display at the top of an EQ card. A plot a touch off the card's shade, a hairline frame,
   the spectrum and curve canvases filling it, and one dot per band (its own colour) over them, each a 44 px target. */
.nc-eq { position: relative; min-width: 0; margin-bottom: ${r("control-gap")}; }
.nc-eq-plot {
  position: relative;
  height: ${r("eq-graph-height")};
  background: ${r("eq-graph-bg")};
  border-radius: ${r("slot-radius")};
  box-shadow: inset 0 0 0 ${r("hairline")} ${r("divider")};
}
.nc-eq-plot > canvas { position: absolute; inset: 0; display: block; width: 100%; height: 100%; pointer-events: none; }
.nc-eq-node {
  --nc-eq-tone: ${r("eq-curve")};
  position: absolute;
  width: ${r("eq-node-size")};
  height: ${r("eq-node-size")};
  margin: calc(${r("eq-node-size")} / -2) 0 0 calc(${r("eq-node-size")} / -2);
  border-radius: 50%;
  background: var(--nc-eq-tone);
  box-shadow: 0 0 0 ${r("hairline")} ${r("eq-graph-bg")};
  cursor: grab;
  touch-action: none;
  outline: none;
  z-index: 1;
}
.nc-eq-node[data-tone="1"] { --nc-eq-tone: ${r("eq-band-1")}; }
.nc-eq-node[data-tone="2"] { --nc-eq-tone: ${r("eq-band-2")}; }
.nc-eq-node[data-tone="3"] { --nc-eq-tone: ${r("eq-band-3")}; }
.nc-eq-node[data-tone="4"] { --nc-eq-tone: ${r("eq-band-4")}; }
.nc-eq-node[data-tone="5"] { --nc-eq-tone: ${r("eq-band-5")}; }
/* A selected dot's sliders (Peter, 2026-12-06): the selected-row tint, edge to edge into the module padding as a lane
   row's, with a marker in the dot's own colour. Nothing moves: the inset and the padding cancel. */
[data-nc-eq-linked] {
  margin-inline: calc(-1 * ${r("row-inset")});
  padding-inline: ${r("row-inset")};
  background: ${r("accent-tint")};
  box-shadow: inset ${r("marker-width")} 0 0 var(--nc-eq-tone, ${r("accent")});
}
/* The hit area (target-min), and a soft halo in the band's colour while it is hovered, focused or dragged. */
.nc-eq-node::before {
  content: "";
  position: absolute;
  left: 50%;
  top: 50%;
  width: ${r("target-min")};
  height: ${r("target-min")};
  transform: translate(-50%, -50%);
  border-radius: 50%;
}
.nc-eq-node::after {
  content: "";
  position: absolute;
  inset: calc(${r("control-gap")} * -1.5);
  border-radius: 50%;
  background: color-mix(in srgb, var(--nc-eq-tone) 24%, transparent);
  transform: scale(0);
  transition: transform ${r("motion-press")} ${r("motion-press-easing")};
  pointer-events: none;
}
/* With a mouse the hit area is a little wider than the dot, not the touch target: five bands sit close in a card, and
   a 44 px area let a neighbour's dot take the press (Peter, 2026-11-28). The dot in use comes to the front. */
@media (hover: hover) and (pointer: fine) {
  .nc-eq-node::before { width: calc(${r("eq-node-size")} + ${r("control-gap")} * 2); height: calc(${r("eq-node-size")} + ${r("control-gap")} * 2); }
}
.nc-eq-node:hover, .nc-eq-node[data-active="true"], .nc-eq-node[data-drag="true"] { z-index: 2; }
.nc-eq-node:hover::after, .nc-eq-node[data-active="true"]::after { transform: scale(1); }
.nc-eq-node[data-drag="true"] { cursor: grabbing; }
.nc-eq-node:focus-visible { box-shadow: 0 0 0 calc(${r("hairline")} * 2) ${r("eq-graph-bg")}, 0 0 0 calc(${r("hairline")} * 2 + ${r("focus-width")}) ${r("focus-ring")}; }
.nc-eq[data-on="false"] .nc-eq-node { --nc-eq-tone: ${r("text-sub")}; }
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
  padding: ${r("control-gap")} calc(${r("control-gap")} * 1.5);
  border-radius: ${r("slot-radius")};
  background: ${r("eq-graph-bg")};
  box-shadow: inset 0 0 0 ${r("hairline")} ${r("divider")};
  color: ${r("text")};
  font-size: ${r("label-size")};
  font-weight: ${r("label-weight")};
  letter-spacing: ${r("label-tracking")};
  line-height: ${r("label-leading")};
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
  pointer-events: none;
}
.nc-eq-tip[hidden] { display: none; }
.nc-eq-tip-name { display: inline-flex; align-items: center; gap: ${r("control-gap")}; font-weight: 600; }
.nc-eq-tip-name::before { content: ""; width: ${r("control-gap")}; height: ${r("control-gap")}; border-radius: 50%; background: var(--nc-eq-tone, ${r("eq-curve")}); }
.nc-eq-tip[data-tone="1"] { --nc-eq-tone: ${r("eq-band-1")}; }
.nc-eq-tip[data-tone="2"] { --nc-eq-tone: ${r("eq-band-2")}; }
.nc-eq-tip[data-tone="3"] { --nc-eq-tone: ${r("eq-band-3")}; }
.nc-eq-tip[data-tone="4"] { --nc-eq-tone: ${r("eq-band-4")}; }
.nc-eq-tip[data-tone="5"] { --nc-eq-tone: ${r("eq-band-5")}; }
/* Maximize (controls.js setMax): four corner ticks, out to maximize and in to restore, after the switch. */
.nc-fx-max, .nc-fx-close {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  margin: 0;
  padding: ${r("hairline")};
  border: 0;
  background: transparent;
  color: ${r("text-sub")};
  font: inherit;
  line-height: 1;
  cursor: pointer;
}
.nc-fx-max[hidden] { display: none; }
.nc-fx-max:hover, .nc-fx-close:hover { color: ${r("text")}; }
.nc-fx-max:focus-visible, .nc-fx-close:focus-visible { outline: ${r("focus-width")} solid ${r("focus-ring")}; outline-offset: ${r("hairline")}; }
.nc-fx-close { font-size: ${r("title-size")}; padding-inline: ${r("control-gap")}; }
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
  padding: 0 ${r("hairline")};
  border: 0;
  background: transparent;
  color: ${r("text-sub")};
  font-family: ${r("font-readout")};
  font-size: ${r("body-size")};
  line-height: 1;
  cursor: pointer;
}
.nc-fx-remove::before {
  content: "";
  position: absolute;
  top: 50%;
  left: calc(${r("control-gap")} * -1);
  right: calc(${r("control-gap")} * -1);
  height: max(100%, calc(${r("control-gap")} * 5));
  transform: translateY(-50%);
}
.nc-fx-remove:hover { color: ${r("text")}; }
.nc-fx-remove:focus-visible { outline: ${r("focus-width")} solid ${r("focus-ring")}; outline-offset: ${r("hairline")}; }
.nc-fx-remove[hidden],
.nc-ui-fx[data-nc-folded] > .nc-ui-fx-hd > .nc-fx-remove,
.nc-ui-fx[data-nc-max="over"] > .nc-ui-fx-hd > .nc-fx-remove { display: none; }
.nc-fx-max-icon { position: relative; display: block; width: calc(${r("control-gap")} * 2.5); height: calc(${r("control-gap")} * 2.5); }
.nc-fx-max-icon > i {
  position: absolute;
  width: calc(${r("control-gap")} * 1.1);
  height: calc(${r("control-gap")} * 1.1);
  border: 0 solid currentColor;
  transition: transform ${r("motion-press")} ${r("motion-press-easing")};
}
.nc-fx-max-icon > i:nth-child(1) { left: 0; top: 0; border-left-width: calc(${r("hairline")} * 1.5); border-top-width: calc(${r("hairline")} * 1.5); }
.nc-fx-max-icon > i:nth-child(2) { right: 0; top: 0; border-right-width: calc(${r("hairline")} * 1.5); border-top-width: calc(${r("hairline")} * 1.5); }
.nc-fx-max-icon > i:nth-child(3) { left: 0; bottom: 0; border-left-width: calc(${r("hairline")} * 1.5); border-bottom-width: calc(${r("hairline")} * 1.5); }
.nc-fx-max-icon > i:nth-child(4) { right: 0; bottom: 0; border-right-width: calc(${r("hairline")} * 1.5); border-bottom-width: calc(${r("hairline")} * 1.5); }
.nc-fx-max[aria-pressed="true"] .nc-fx-max-icon > i { transform: rotate(180deg); }
/* Maximized: a taller plot, and the dials in columns under it (row and over). */
.nc-ui-fx[data-nc-max] .nc-eq-plot { height: ${r("eq-graph-height-max")}; }
.nc-ui-fx[data-nc-max="over"],
.nc-module-body[data-nc-layout="console"] .nc-ui-fx[data-nc-max="row"] {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, calc(${r("fx-card-width")} * 0.6)), 1fr));
  column-gap: calc(${r("module-pad")} * 2);
  row-gap: ${r("module-gap")};
  align-content: start;
}
/* Maximized, the dials sit on one line (Peter, 2026-11-01): as many columns as the card has dials (--nc-fx-dials,
   set by controls.js), sharing the width. */
.nc-ui-fx[data-nc-max="over"][style*="--nc-fx-dials"],
.nc-module-body[data-nc-layout="console"] .nc-ui-fx[data-nc-max="row"][style*="--nc-fx-dials"] {
  grid-template-columns: repeat(var(--nc-fx-dials), minmax(0, 1fr));
  column-gap: ${r("module-pad")};
}
.nc-ui-fx[data-nc-max="row"] > :is(.nc-ui-fx-hd, .nc-eq, .nc-ui-more, .nc-ui-fx-fold, .nc-note),
.nc-ui-fx[data-nc-max="over"] > :is(.nc-ui-fx-hd, .nc-eq, .nc-ui-more, .nc-ui-fx-fold, .nc-note) { grid-column: 1 / -1; }
.nc-ui-fx[data-nc-max] > .nc-eq { margin-bottom: ${r("module-gap")}; }
/* Over the modules (an instrument's Hacks column): a panel three module widths wide, in its module, above the rest. */
.nc-module:has(.nc-ui-fx[data-nc-max="over"]) { position: relative; z-index: ${r("eq-panel-layer")}; }
.nc-ui-fx[data-nc-max="over"] {
  position: absolute;
  z-index: ${r("eq-panel-layer")};
  margin: 0;
  box-shadow: 0 0 0 ${r("hairline")} ${r("text-sub")};
}
.nc-fx-ghost { margin-inline: calc(${r("module-pad")} * -1); }
.nc-ui-more > summary {
  display: flex;
  align-items: center;
  padding-block: ${r("control-gap")};
  cursor: pointer;
  font-size: ${r("label-size")};
  font-weight: ${r("label-weight")};
  letter-spacing: ${r("label-tracking")};
  text-transform: uppercase;
  color: ${r("text-sub")};
}
.nc-ui-more > summary:hover { color: ${r("text")}; }
.nc-ui-more > summary:focus-visible { outline: ${r("focus-width")} solid ${r("focus-ring")}; outline-offset: calc(${r("focus-width")} * -1); }
/* Group (group.js): a collapsible run of a module's controls. Its header is the More toggle's look (label style,
   text-sub, hover to text) as a real button: the title with the -/+ mark at the end of its line, and while closed a
   quiet summary on its own line under them, wrapping rather than cut (a narrow column still shows all of it).
   Open or closed at once: no motion. Open, its controls space as the module's own do. */
.nc-group { display: flex; flex-direction: column; gap: ${r("module-pad")}; min-width: 0; }
.nc-group-toggle {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: baseline;
  column-gap: ${r("module-gap")};
  row-gap: ${r("control-gap")};
  width: 100%;
  min-width: 0;
  margin: 0;
  padding: ${r("control-gap")} 0;
  border: 0;
  background: transparent;
  cursor: pointer;
  font-family: ${r("font-ui")};
  font-size: ${r("label-size")};
  font-weight: ${r("label-weight")};
  letter-spacing: ${r("label-tracking")};
  text-transform: uppercase;
  text-align: start;
  color: ${r("text-sub")};
}
.nc-group-toggle:hover { color: ${r("text")}; }
.nc-group-toggle:focus-visible { outline: ${r("focus-width")} solid ${r("focus-ring")}; outline-offset: calc(${r("focus-width")} * -1); }
.nc-group-title { grid-area: 1 / 1; min-width: 0; }
.nc-group-summary {
  grid-area: 2 / 1 / 3 / -1;
  min-width: 0;
  overflow-wrap: anywhere;
  font-family: ${r("font-readout")};
  font-size: ${r("readout-size-small")};
  letter-spacing: normal;
  text-transform: none;
}
.nc-group-mark { grid-area: 1 / 2; font-family: ${r("font-readout")}; }
.nc-group-summary:empty, .nc-group[data-nc-open="true"] .nc-group-summary { display: none; }
.nc-group-body { display: flex; flex-direction: column; gap: ${r("module-pad")}; min-width: 0; }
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
  padding: 0 0 ${r("control-gap")};
  border: 0;
  border-bottom: ${r("hairline")} solid transparent;
  background: transparent;
  cursor: pointer;
  font: inherit;
  font-size: ${r("label-size")};
  font-weight: ${r("control-weight")};
  letter-spacing: ${r("label-tracking")};
  text-transform: uppercase;
  color: ${r("text-sub")};
  transition-property: color, border-color;
  transition-duration: ${r("transition-feedback")};
}
.nc-ui-switch[aria-checked="true"] { color: ${r("text")}; border-bottom-color: ${r("accent")}; }
.nc-ui-switch:hover { color: ${r("text")}; border-bottom-color: ${r("text")}; }
.nc-ui-switch:focus-visible { outline: ${r("focus-width")} solid ${r("focus-ring")}; outline-offset: ${r("control-gap")}; }
/* A number to type or nudge (nudge-field.js; LUCY's Start, End and Length in ms): ◀ [value unit] ▶. The arrows are
   quiet icons with small corners (no pills); the value sits on a hairline that takes the accent while it is typed in. */
.nc-nudge { display: inline-flex; align-items: center; gap: ${r("slot-gap")}; white-space: nowrap; }
.nc-nudge-step {
  width: calc(${r("control-gap")} * 4);
  height: calc(${r("control-gap")} * 6);
  padding: 0;
  border: 0;
  border-radius: ${r("slot-radius")};
  background: transparent;
  color: ${r("text-sub")};
  font-size: ${r("readout-size-small")};
  line-height: 1;
  cursor: pointer;
}
.nc-nudge-step:hover { color: ${r("text")}; background: ${r("divider")}; }
.nc-nudge-step:disabled { color: ${r("divider")}; background: transparent; cursor: default; }
.nc-nudge-step:focus-visible { outline: ${r("focus-width")} solid ${r("focus-ring")}; outline-offset: 0; }
.nc-nudge-field {
  display: inline-flex;
  align-items: baseline;
  gap: ${r("control-gap")};
  padding: ${r("slot-gap")} ${r("control-gap")};
  border-bottom: ${r("hairline")} solid ${r("divider")};
  font-family: ${r("font-readout")};
  font-size: ${r("readout-size")};
}
.nc-nudge-field:focus-within { border-bottom-color: ${r("accent")}; }
.nc-nudge-input {
  min-width: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: ${r("text")};
  font: inherit;
  text-align: right;
}
.nc-nudge-input:focus { outline: none; }
.nc-nudge-input:disabled { color: ${r("text-sub")}; }
.nc-nudge-unit { font-style: normal; color: ${r("text-sub")}; font-size: ${r("readout-size-small")}; }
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
    width: max(100%, ${r("target-min")});
    height: max(100%, ${r("target-min")});
    transform: translate(-50%, -50%);
  }
  .nc-toggle { overflow: visible; text-overflow: clip; }
  .nc-select { min-height: ${r("target-min")}; }
}
/* A panel (Rhythm's Parameters, under the grid): a page-coloured area, full bleed to the module's sides and
   bottom, a hairline above, a title and what it edits, and its controls in columns from 1024 px. */
.nc-section[data-nc-panel="true"] {
  flex: 1 0 auto;
  margin-inline: calc(${r("module-pad")} * -1);
  margin-bottom: calc(${r("module-pad")} * -1);
  padding: ${r("module-pad")};
  background: ${r("surface-page")};
  border-top: ${r("hairline")} solid ${r("divider")};
}
.nc-panel-hd {
  display: flex;
  align-items: baseline;
  gap: ${r("module-gap")};
  min-width: 0;
}
.nc-panel-title {
  margin: 0;
  font-size: ${r("title-size")};
  font-weight: ${r("title-weight")};
  letter-spacing: ${r("title-tracking")};
  white-space: nowrap;
}
.nc-panel-subject {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: ${r("font-readout")};
  font-size: ${r("readout-size-small")};
  color: ${r("text-sub")};
}
.nc-section[data-nc-lane="1"] .nc-panel-subject { color: ${r("rhythm.lane-1")}; }
.nc-section[data-nc-lane="2"] .nc-panel-subject { color: ${r("rhythm.lane-2")}; }
.nc-section[data-nc-lane="3"] .nc-panel-subject { color: ${r("rhythm.lane-3")}; }
.nc-section[data-nc-lane="4"] .nc-panel-subject { color: ${r("rhythm.lane-4")}; }
.nc-panel-body {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${r("module-pad")};
  min-width: 0;
}
.nc-canvas {
  width: 100%;
  height: ${r("display-height")};
  display: block;
  background: transparent;
}
.nc-note {
  /* The containing block for its absolute token probe, so overflow: hidden clips the probe after a long note. */
  position: relative;
  margin: 0;
  min-width: 0;
  color: ${r("text-sub")};
  font-family: ${r("font-readout")};
  font-size: ${r("readout-size-small")};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.nc-note[data-nc-tone="danger"] { color: ${r("danger")}; }
/* In an FX card that scrolls (a tall one, the Filter's on its own LFO), a note keeps its line instead of shrinking away. */
.nc-ui-fx > .nc-note { flex-shrink: 0; }
/* A curve that needs no name on screen (\`bare\`, the Filter's): the label stays for screen readers, the curve takes the row. */
.nc-field[data-nc-bare] > .nc-label {
  position: absolute;
  width: ${r("hairline")};
  height: ${r("hairline")};
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.nc-field[data-nc-bare] > .nc-label + .nc-canvas { min-width: 100%; }
.nc-knob {
  width: ${r("knob-size")};
  height: ${r("knob-size")};
  flex: none;
  border-radius: 50%;
  border: ${r("hairline")} solid ${r("divider")};
  background: ${r("surface-page")};
  position: relative;
  padding: 0;
  touch-action: none;
  cursor: pointer;
  transition: none;
}
.nc-knob-mark {
  position: absolute;
  left: 50%;
  top: ${r("control-gap")};
  width: ${r("hairline")};
  height: ${r("control-gap")};
  background: ${r("text")};
  transform-origin: center ${r("module-gap")};
  transform: rotate(calc(var(--knob-turn, 0) * 1deg));
  transition: none;
}
.nc-knob:focus-visible {
  outline: ${r("focus-width")} solid ${r("focus-ring")};
  outline-offset: ${r("hairline")};
}
/* Tabs stay on one line (no height jump); a tab that does not fit gives way with an ellipsis, and its full text stays
   its accessible name. */
.nc-choice-row {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: ${r("control-gap")} ${r("header-gap")};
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
  border-bottom: ${r("hairline")} solid transparent;
  background: transparent;
  color: ${r("text-sub")};
  font-family: ${r("font-readout")};
  font-size: ${r("readout-size-small")};
  padding: ${r("control-gap")} 0;
  cursor: pointer;
  transition: none;
}
/* On touch a tab cut to an ellipsis is still a full target: never narrower or shorter than target-min. */
@media (pointer: coarse) {
  .nc-choice { min-width: ${r("target-min")}; min-height: ${r("target-min")}; }
  /* Tabs that cannot shrink below target-min scroll within their row (no visible scrollbar), never the page. */
  .nc-choice-row { overflow-x: auto; scrollbar-width: none; }
  .nc-choice-row::-webkit-scrollbar { display: none; }
}
/* A captioned row (Gate's Rate in a narrow FX card): the label, then the tabs packed close so short ones never cut. */
.nc-choice-caption { flex: 0 0 auto; margin-inline-end: auto; }
.nc-choice-row[data-nc-caption] { gap: ${r("control-gap")}; margin-bottom: ${r("control-gap")}; }
.nc-choice-row[data-nc-caption] > .nc-choice { flex: 0 0 auto; overflow: visible; }
.nc-choice[aria-selected="true"] {
  color: ${r("text")};
  border-bottom-color: ${r("accent")};
}
.nc-choice:focus-visible {
  outline: ${r("focus-width")} solid ${r("focus-ring")};
  outline-offset: ${r("hairline")};
}
/* Pad grid (NYX): pads as the way in. Empty pads are shaded and say Load; filled pads carry a lane-coloured bar and
   a mini waveform; the selected pad is outlined in the accent. */
.nc-padgrid { position: relative; }
.nc-padgrid-pads { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: ${r("control-gap")}; }
.nc-padgrid-pads[data-nc-columns="4"] { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.nc-padgrid-pad {
  position: relative;
  display: grid;
  grid-template-rows: auto 1fr;
  align-content: start;
  min-width: 0;
  min-height: calc(${r("target-min")} * 1.5);
  padding: ${r("control-gap")} ${r("control-gap")} ${r("control-gap")} calc(${r("control-gap")} * 2);
  border: ${r("hairline")} solid ${r("text-sub")};
  border-radius: ${r("slot-radius")};
  background: transparent;
  color: ${r("text")};
  font-family: ${r("font-ui")};
  font-size: ${r("label-size")};
  text-align: left;
  cursor: pointer;
  -webkit-touch-callout: none;
  user-select: none;
  touch-action: manipulation;
}
.nc-padgrid-pad-bar {
  position: absolute;
  inset-block: ${r("control-gap")};
  inset-inline-start: ${r("hairline")};
  width: ${r("focus-width")};
  background: currentColor;
}
.nc-padgrid-pad-name { justify-self: start; align-self: flex-start; max-width: 100%; font-weight: ${r("control-weight")}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.nc-padgrid-pad-hint { display: none; color: ${r("text-sub")}; font-size: ${r("readout-size-small")}; }
.nc-padgrid-pad-badge {
  position: absolute;
  inset-block-start: ${r("control-gap")};
  inset-inline-end: ${r("control-gap")};
  color: ${r("text-sub")};
  font-family: ${r("font-readout")};
  font-size: ${r("readout-size-small")};
  line-height: 1;
}
.nc-padgrid-pad-badge:empty { display: none; }
.nc-padgrid-pad-wave { width: 100%; height: ${r("slider-pitch")}; align-self: end; }
.nc-padgrid-pad-wave path { fill: currentColor; fill-opacity: 0.35; stroke: currentColor; stroke-width: 0.6; vector-effect: non-scaling-stroke; }
.nc-padgrid-pad[data-nc-lane="1"] :is(.nc-padgrid-pad-bar, .nc-padgrid-pad-wave) { color: ${r("rhythm.lane-1")}; }
.nc-padgrid-pad[data-nc-lane="2"] :is(.nc-padgrid-pad-bar, .nc-padgrid-pad-wave) { color: ${r("rhythm.lane-2")}; }
.nc-padgrid-pad[data-nc-lane="3"] :is(.nc-padgrid-pad-bar, .nc-padgrid-pad-wave) { color: ${r("rhythm.lane-3")}; }
.nc-padgrid-pad[data-nc-lane="4"] :is(.nc-padgrid-pad-bar, .nc-padgrid-pad-wave) { color: ${r("rhythm.lane-4")}; }
.nc-padgrid-pad[data-empty="true"] {
  align-content: center;
  justify-items: center;
  text-align: center;
  padding-inline-start: ${r("control-gap")};
  border-color: ${r("divider")};
  background: ${r("divider")};
  color: ${r("text-sub")};
}
.nc-padgrid-pad[data-empty="true"] .nc-padgrid-pad-name { font-weight: inherit; font-size: ${r("body-size")}; }
.nc-padgrid-pad[data-empty="true"] .nc-padgrid-pad-hint { display: block; }
.nc-padgrid-pad[data-hint="true"] .nc-padgrid-pad-hint { display: block; justify-self: start; max-width: 100%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.nc-padgrid-pad[data-empty="true"] :is(.nc-padgrid-pad-bar, .nc-padgrid-pad-wave) { display: none; }
.nc-padgrid-pad:hover { border-color: ${r("text")}; }
.nc-padgrid-pad[data-selected="true"] { border-color: ${r("accent")}; box-shadow: inset 0 0 0 ${r("hairline")} ${r("accent")}; }
.nc-padgrid-rename {
  position: absolute;
  z-index: 3;
  min-height: ${r("target-min")};
  padding: 0 ${r("control-gap")};
  border: ${r("hairline")} solid ${r("accent")};
  border-radius: ${r("slot-radius")};
  background: ${r("surface-page")};
  color: ${r("text")};
  font-family: ${r("font-ui")};
  font-size: ${r("label-size")};
  font-weight: ${r("control-weight")};
}
.nc-padgrid-rename:focus-visible { outline: ${r("focus-width")} solid ${r("focus-ring")}; outline-offset: ${r("hairline")}; }
.nc-padgrid-pad[data-dragging="true"] { border-style: dashed; color: ${r("text-sub")}; }
.nc-padgrid-pad[data-drop="true"] { border-style: dashed; border-color: ${r("accent")}; }
.nc-padgrid-pad[data-playing="true"] .nc-padgrid-pad-wave path { fill-opacity: 0.7; }
.nc-padgrid-pad:focus-visible { outline: ${r("focus-width")} solid ${r("focus-ring")}; outline-offset: ${r("hairline")}; }
.nc-slot-row { position: relative; }
.nc-slot-menu {
  position: absolute;
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: ${r("control-gap")};
  min-width: ${r("name-width")};
  padding: ${r("control-gap")};
  background: ${r("surface-page")};
  border: ${r("hairline")} solid ${r("divider")};
  color: ${r("text")};
}
.nc-menu-btn {
  display: flex;
  align-items: center;
  min-height: ${r("target-min")};
  border: 0;
  background: transparent;
  color: ${r("text")};
  font-family: ${r("font-readout")};
  font-size: ${r("readout-size-small")};
  text-align: left;
  padding: 0;
  cursor: pointer;
  transition: none;
}
/* 44 px on every pointer (desktop too): a touch band drawn at the 20 px slider pitch; the extra height overlaps the
   gaps, not the rows. */
.nc-field[data-nc-slider] .nc-range {
  height: ${r("target-min")};
  margin-block: calc((${r("slider-pitch")} - ${r("target-min")}) / 2);
}
/* M and S on touch: each a full target-min box (the button paints smaller inside), touching, never overlapping.
   Only on a coarse pointer: on every pointer it made each lane target-min tall on desktop (Rhythm #40). */
@media (pointer: coarse) {
  .nc-ms-wrap { flex-basis: ${r("target-min")}; height: ${r("target-min")}; }
  .nc-ms-wrap + .nc-ms-wrap { margin-inline-start: calc(${r("module-gap")} * -1); }
  /* The ×'s touch target: target-min tall, out to the card's padding on the right; never over maximize. */
  .nc-fx-remove::before { height: max(100%, ${r("target-min")}); right: calc(${r("control-gap")} * -3); }
  .nc-fold-toggle::before {
    content: "";
    position: absolute;
    left: 50%;
    top: 50%;
    width: max(100%, ${r("target-min")});
    height: max(100%, ${r("target-min")});
    transform: translate(-50%, -50%);
  }
  .nc-ms {
    inset: calc((${r("target-min")} - ${r("slider-pitch")}) / 2);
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
  outline: ${r("focus-width")} solid ${r("focus-ring")};
  outline-offset: ${r("hairline")};
}
/* A hit pad grows a control that cannot grow its look to target-min, on every pointer. */
.nc-hit {
  display: block;
  position: absolute;
  pointer-events: auto;
  left: 50%;
  top: 50%;
  width: ${r("target-min")};
  height: ${r("target-min")};
  transform: translate(-50%, -50%);
}
@media (pointer: coarse) {
  .nc-hit { width: ${r("target-min-coarse")}; height: ${r("target-min-coarse")}; }
}
/* nc-ui step editor (openStepEditor): long-press a step for velocity and chance. Sits under the step;
   a bottom sheet at phone widths. Rows are 44 px so the sliders are thumb-sized. */
.nc-step-editor {
  position: fixed;
  z-index: 4;
  display: flex;
  flex-direction: column;
  gap: ${r("module-gap")};
  width: calc(${r("name-width")} * 6);
  max-width: calc(100vw - 2 * ${r("module-gap")});
  padding: ${r("module-gap")};
  background: ${r("surface-page")};
  border: ${r("hairline")} solid ${r("divider")};
  color: ${r("text")};
}
/* The step being edited: a dark ring (as Bass marks its selected pad), full strength, fill unchanged. */
.nc-pad[data-editing="true"], .nc-step-wrap[data-editing="true"] .nc-step {
  outline: ${r("focus-width")} solid ${r("text")};
  outline-offset: ${r("hairline")};
}
.nc-step-editor-scrim[data-placement="sheet"] { z-index: 4; background: ${r("dialog-scrim")}; }
.nc-step-editor[data-placement="sheet"] { z-index: 5; }
.nc-step-editor-head { display: flex; align-items: center; justify-content: space-between; gap: ${r("module-gap")}; }
.nc-step-editor-row {
  display: flex;
  align-items: center;
  gap: ${r("module-gap")};
  min-height: ${r("target-min")};
}
.nc-step-editor-row .nc-label { flex: none; min-width: ${r("name-width")}; }
.nc-step-editor-row .nc-range { flex: 1 1 0; min-width: 0; height: ${r("target-min")}; }
.nc-step-editor-row .nc-readout { flex: none; min-width: ${r("name-width")}; text-align: right; }
.nc-step-editor-done {
  min-width: ${r("target-min")};
  min-height: ${r("target-min")};
  border: 0;
  background: none;
  color: ${r("text")};
  font-family: ${r("font-ui")};
  font-size: ${r("label-size")};
  font-weight: ${r("title-weight")};
  letter-spacing: ${r("label-tracking")};
  text-transform: uppercase;
  cursor: pointer;
  transition: none;
}
.nc-step-editor-done:focus-visible { outline: ${r("focus-width")} solid ${r("focus-ring")}; outline-offset: ${r("hairline")}; }
.nc-step-editor[data-placement="sheet"] {
  left: 0;
  right: 0;
  bottom: 0;
  width: auto;
  max-width: none;
  padding-bottom: calc(${r("module-gap")} + env(safe-area-inset-bottom));
  border-width: ${r("hairline")} 0 0;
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
  gap: ${r("toast-gap")};
  max-width: calc(100vw - 2 * ${r("toast-offset")});
  min-height: ${r("toast-target")};
  padding: 0 0 0 ${r("toast-pad-x")};
  border-radius: ${r("toast-radius")};
  background: ${r("toast-bg")};
  color: ${r("toast-text")};
  font-family: ${r("font-ui")};
  font-size: ${r("toast-font-size")};
  line-height: ${r("label-leading")};
  white-space: nowrap;
  pointer-events: auto;
  opacity: 0;
  transition: opacity ${r("motion-fade")} ${r("motion-fade-easing")};
}
.nc-ui-toast[data-placement="bottom"] { bottom: calc(${r("toast-offset")} + env(safe-area-inset-bottom)); }
.nc-ui-toast[data-placement="top"] { top: calc(${r("toast-offset")} + env(safe-area-inset-top)); }
/* In the Studio (html[data-nc-hosted]) the frame is as tall as its page: toasts and sheets keep to the part you can
   see, which the Studio writes as --nc-host-top / --nc-host-bottom. */
html[data-nc-hosted] .nc-ui-toast[data-placement="bottom"] { bottom: calc(var(--nc-host-bottom, 0px) + ${r("toast-offset")}); }
html[data-nc-hosted] .nc-ui-toast[data-placement="top"] { top: calc(var(--nc-host-top, 0px) + ${r("toast-offset")}); }
html[data-nc-hosted] .nc-step-editor[data-placement="sheet"] { bottom: var(--nc-host-bottom, 0px); }
.nc-ui-toast[data-placement="anchor"] { position: absolute; transform: none; }
.nc-ui-toast[data-state="open"] { opacity: 1; }
.nc-ui-toast[data-state="closing"] {
  opacity: 0;
  pointer-events: none;
  transition: opacity ${r("motion-fade-out")} ${r("motion-fade-out-easing")};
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
  padding: calc(${r("toast-pad-x")} / 2) calc(${r("toast-pad-x")} * 0.75);
  border-radius: ${r("toast-radius")};
  background: ${r("toast-bg")};
  color: ${r("toast-text")};
  font-family: ${r("font-ui")};
  font-size: ${r("toast-font-size")};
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
  min-width: ${r("toast-target")};
  min-height: ${r("toast-target")};
  padding: 0 ${r("toast-pad-x")};
  border: 0;
  background: none;
  color: ${r("toast-action")};
  font: inherit;
  font-weight: ${r("title-weight")};
  letter-spacing: ${r("label-tracking")};
  text-transform: uppercase;
  cursor: pointer;
  transition: none;
}
.nc-ui-toast-action:focus-visible {
  outline: ${r("focus-width")} solid ${r("toast-action")};
  outline-offset: calc(-2 * ${r("focus-width")});
}
.nc-ui-toast-live {
  position: absolute;
  width: ${r("hairline")};
  height: ${r("hairline")};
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
  margin-inline: calc(${r("module-pad")} * -1);
  margin-bottom: calc(${r("module-pad")} * -1);
  border-top: ${r("hairline")} solid ${r("divider")};
}
.nc-module-body[data-nc-layout="console"] > .nc-section { gap: 0; padding-top: ${r("stack-card-pad-y")}; }
.nc-module-body[data-nc-layout="console"] > [data-nc-area="strips"] {
  grid-area: strips;
  flex-direction: row;
  align-items: flex-start;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scrollbar-width: thin;
  padding-inline: ${r("module-pad")} ${r("control-gap")};
  /* The strips run the full height (their own padding): no band above or below them. */
  padding-block: 0;
  /* The channel strips sit on the master's shade (Peter, 2026-10-30): the lightest step of the stack. */
  background: ${r("module-bg-stack-1")};
  ${he("text-sub")}: ${r("module-sub-stack-1")};
  ${he("divider")}: ${r("module-div-stack-1")};
  ${he("slider-track")}: ${r("module-div-stack-1")};
}
/* The fx area is as wide as the cards it shows (Peter, 2026-11-01: "Weird empty slot next to Master slider"): one
   column per shown card, none held empty, so the master sits right after the last card and the strips area (the
   flexible column) takes the rest. A paged area keeps three cards' width (below). */
.nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"] {
  grid-area: fx;
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: ${r("fx-card-width")};
  align-items: stretch;
  padding-top: 0;
}
/* An optional meters section (the Studio's VU meters): after the FX cards, just left of the master, on the master's
   shade with a hairline between them. Without one the column is empty. */
.nc-module-body[data-nc-layout="console"] > [data-nc-area="meters"] {
  grid-area: meters;
  padding: ${r("stack-card-pad-y")} ${r("module-pad")} ${r("module-pad")};
  border-inline-end: ${r("hairline")} solid ${r("module-div-stack-1")};
  background: ${r("module-bg-stack-1")};
  ${he("text-sub")}: ${r("module-sub-stack-1")};
  ${he("divider")}: ${r("module-div-stack-1")};
  ${he("slider-track")}: ${r("module-div-stack-1")};
}
.nc-module-body[data-nc-layout="console"] > [data-nc-area="master"] {
  grid-area: master;
  align-items: center;
  padding-inline: ${r("control-gap")} ${r("module-pad")};
  padding-bottom: ${r("module-pad")};
  background: ${r("module-bg-stack-1")};
  ${he("text-sub")}: ${r("module-sub-stack-1")};
  ${he("divider")}: ${r("module-div-stack-1")};
  ${he("slider-track")}: ${r("module-div-stack-1")};
}
.nc-module-body[data-nc-layout="console"] .nc-ui-fx {
  margin: 0;
  padding: ${r("stack-card-pad-y")} ${r("module-pad")} ${r("module-pad")};
  ${he("text-sub")}: inherit;
  ${he("divider")}: inherit;
  ${he("slider-track")}: inherit;
}
.nc-module-body[data-nc-layout="console"] .nc-ui-fx[data-nc-depth="1"] { --nc-fx-card-bg: ${r("module-bg-adjacent-2")}; background: var(--nc-fx-card-bg); }
.nc-module-body[data-nc-layout="console"] .nc-ui-fx[data-nc-depth="2"] { --nc-fx-card-bg: ${r("module-bg-adjacent-3")}; background: var(--nc-fx-card-bg); }
.nc-module-body[data-nc-layout="console"] .nc-ui-fx[data-nc-depth="3"] { --nc-fx-card-bg: ${r("module-bg-adjacent-4")}; background: var(--nc-fx-card-bg); }
/* In the console a card is a column: a select row gets the same space under it as a slider row. */
.nc-module-body[data-nc-layout="console"] .nc-ui-fx { display: flex; flex-direction: column; gap: ${r("module-gap")}; }
.nc-module-body[data-nc-layout="console"] .nc-ui-fx > .nc-field:not([data-nc-slider]) { padding-bottom: ${r("module-gap")}; }
/* More's rows keep the same leading as the card's own (Peter, 2026-12-11: "the MORE section ... is way too tightly
   designed. Put more vertical space between all the adjusters and dropdown"): a gap under its label and between every
   row, and a dropdown keeps the gap under it, as above. */
.nc-module-body[data-nc-layout="console"] .nc-ui-fx > .nc-ui-more > :not(summary) { margin-top: ${r("module-gap")}; }
.nc-module-body[data-nc-layout="console"] .nc-ui-fx > .nc-ui-more > .nc-field:not([data-nc-slider]) { padding-bottom: ${r("module-gap")}; }
/* Folded cards in a console row (769 px up): a narrow column, the whole column one button. Once any card is folded the
   fx area is a row of its cards' own widths, so the strips get the room back. */
@media (min-width: 769px) {
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"]:has(> .nc-ui-fx[data-nc-folded]) {
    display: flex;
    flex-direction: row;
    align-items: stretch;
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"]:has(> .nc-ui-fx[data-nc-folded]) > .nc-ui-fx { flex: none; width: ${r("fx-card-width")}; }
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
    width: calc(${r("fx-card-width")} * 3);
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"] > .nc-ui-fx[data-nc-max="row"] { grid-column: span 3; }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"]:has(> .nc-ui-fx[data-nc-folded]) > .nc-ui-fx[data-nc-max="row"][data-nc-max="row"] {
    width: calc(${r("fx-card-width")} * 3);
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
    scroll-padding-top: var(--nc-fx-pin-h, ${r("module-gap")});
    /* The foot shade (scroll) shows while there is more below; the card's own colour at the end of its content (local)
       covers it once scrolled to the end, or when nothing overflows. */
    background-image:
      linear-gradient(transparent, var(--nc-fx-card-bg) 70%),
      linear-gradient(transparent, ${r("divider")});
    background-position: bottom, bottom;
    background-size: 100% calc(${r("module-gap")} * 3), 100% ${r("module-gap")};
    background-repeat: no-repeat;
    background-attachment: local, scroll;
  }
  /* The pinned header (or bare name) holds the card's top padding, so nothing scrolls by above it; its fold triangle
     keeps its corner (the header is its containing block now, edge to edge). */
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"]:not(:has(> .nc-ui-fx[data-nc-max="row"])) > .nc-ui-fx:not([data-nc-folded]) > :is(.nc-ui-fx-hd, .nc-ui-fx-name) {
    position: sticky;
    top: 0;
    z-index: 2;
    margin: 0 calc(${r("module-pad")} * -1) calc(${r("module-gap")} * -1);
    padding: ${r("stack-card-pad-y")} ${r("module-pad")} calc(${r("module-gap")} * 2);
    background-color: var(--nc-fx-card-bg);
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"]:not(:has(> .nc-ui-fx[data-nc-max="row"])) > .nc-ui-fx:not([data-nc-folded]) > .nc-eq {
    position: sticky;
    top: var(--nc-fx-hd-h, 0);
    z-index: 1;
    margin-bottom: 0;
    padding-bottom: ${r("control-gap")};
    background-color: var(--nc-fx-card-bg);
    /* The card's colour out to its edges beside the graph (no spread: nothing below it is covered). */
    box-shadow: calc(${r("module-pad")} * -1) 0 0 var(--nc-fx-card-bg), ${r("module-pad")} 0 0 var(--nc-fx-card-bg);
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
    padding-top: ${r("target-min")};
  }
  /* No card folded on this page: three cards' width, a part-filled last page too, so the strips never shift. */
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"][data-nc-paged]:not(:has(> .nc-ui-fx[data-nc-folded]:not([data-nc-off-page]))) {
    min-width: calc(${r("fx-card-width")} * 3);
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"][data-nc-paged] > .nc-ui-fx { flex: none; width: ${r("fx-card-width")}; }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"][data-nc-paged] > .nc-ui-fx[data-nc-off-page][data-nc-off-page][data-nc-off-page] {
    order: -1;
    flex: none;
    width: ${r("fx-card-width")};
    margin-inline-end: calc(${r("fx-card-width")} * -1);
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
    gap: ${r("module-gap")};
    height: ${r("target-min")};
  }
}
/* A chevron button: a full target, a square outline like Moves' buttons, the chevron in ink so it reads at a glance.
   At an end it stays focusable (aria-disabled) and dims by colour. */
.nc-fx-page-btn {
  display: grid;
  place-items: center;
  flex: none;
  width: ${r("target-min")};
  height: ${r("target-min")};
  margin: 0;
  padding: 0;
  border: ${r("hairline")} solid ${r("text-sub")};
  border-radius: ${r("slot-radius")};
  background: transparent;
  color: ${r("text")};
  cursor: pointer;
}
.nc-fx-page-btn:hover:not([aria-disabled="true"]) { border-color: ${r("text")}; }
.nc-fx-page-btn:focus-visible { outline: ${r("focus-width")} solid ${r("focus-ring")}; outline-offset: ${r("hairline")}; }
.nc-fx-page-btn[aria-disabled="true"] { color: ${r("divider")}; border-color: ${r("divider")}; cursor: default; }
.nc-fx-page-icon {
  display: block;
  width: calc(${r("control-gap")} * 2.5);
  height: calc(${r("control-gap")} * 2.5);
  border-style: solid;
  border-color: currentColor;
  border-width: calc(${r("hairline")} * 2) calc(${r("hairline")} * 2) 0 0;
  transform: translateX(calc(${r("control-gap")} * -0.5)) rotate(45deg);
}
.nc-fx-page-btn[data-nc-fx-page="prev"] .nc-fx-page-icon { transform: translateX(calc(${r("control-gap")} * 0.5)) rotate(-135deg); }
.nc-fx-page-count {
  font-size: ${r("label-size")};
  font-weight: ${r("label-weight")};
  letter-spacing: ${r("label-tracking")};
  font-variant-numeric: tabular-nums;
  color: ${r("text")};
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
  --nc-strip-ms-row: ${r("slider-pitch")};
  --nc-strip-knob-row: calc(${r("knob-size")} + ${r("control-gap")} + ${r("label-size")} * ${r("label-leading")});
  position: relative;
  flex: none;
  width: ${r("strip-width")};
  display: grid;
  grid-template-columns: ${r("control-gap")} minmax(0, 1fr) ${r("control-gap")};
  /* Name, Inserts, M/S, sends, pan, the fader body, the readout. */
  grid-template-rows: auto ${r("slider-pitch")} var(--nc-strip-ms-row) var(--nc-strip-knob-row) var(--nc-strip-knob-row) auto auto;
  grid-template-areas: ". hd ." ". hacks ." "ms ms ms" ". sends ." ". pan ." ". body ." ". db .";
  justify-items: center;
  row-gap: ${r("module-gap")};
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
  .nc-strip { --nc-strip-ms-row: ${r("target-min")}; }
}
/* sendsHidden: no sends row (the host's "hide the sends"); give it to every strip so their rows still line up. */
.nc-strip[data-nc-sends-hidden] {
  grid-template-rows: auto ${r("slider-pitch")} var(--nc-strip-ms-row) var(--nc-strip-knob-row) auto auto;
  grid-template-areas: ". hd ." ". hacks ." "ms ms ms" ". pan ." ". body ." ". db .";
}
.nc-strip[data-nc-sends-hidden] > .nc-strip-sends { display: none; }
.nc-strip + .nc-strip { border-inline-start: ${r("hairline")} solid ${r("divider")}; }
/* Channel strips alternate light and dark grey, full height, so a row of identical strips reads apart (Peter,
   2026-10-30); the master keeps the module's shade. */
.nc-strip:not([data-nc-master]) { --nc-strip-ground: var(--nc-strip-shade, ${r("strip-bg")}); background: var(--nc-strip-ground); }
.nc-strip:not([data-nc-master]):nth-child(even of .nc-strip:not([data-nc-master])) { --nc-strip-ground: var(--nc-strip-shade, ${r("strip-alt-bg")}); }
/* A shade a player picked (shade, 1-8; Peter, 2026-11-04): one of eight neutral greys (strip-shade-1..8), in place of
   the alternation. 1 and 2 are the alternation's own greys. On the darker four (5-8) the Inserts word at rest takes
   text-sub, so it keeps its contrast (the lighter hacks grey falls to 2.2:1 there). */
${[1,2,3,4,5,6,7,8].map(a=>`.nc-strip[data-nc-shade="${a}"] { --nc-strip-shade: ${r(`strip-shade-${a}`)}; }`).join(`
`)}
/* A compact knob's centre is the strip's own grey (--nc-strip-ground), not the page's, so it never shows as a dot. On
   3-8 the M and S hairline is mixed from the strip's grey (strip-divider vanishes on the middle greys, and reads as a
   light box on the darkest). */
.nc-strip[data-nc-shade]:not([data-nc-shade="1"]):not([data-nc-shade="2"]):not([data-nc-master]) > .nc-strip-ms { ${he("divider")}: color-mix(in oklab, ${r("text-sub")} 30%, var(--nc-strip-shade)); }
/* …and the knob rings' and the meter's unlit track, which (div-0) vanishes on the middle light greys. */
.nc-strip[data-nc-shade]:not([data-nc-shade="1"]):not([data-nc-shade="2"]):not([data-nc-master]) { ${he("meter-track")}: color-mix(in oklab, ${r("text-sub")} 30%, var(--nc-strip-shade)); }
.nc-strip:is([data-nc-shade="5"], [data-nc-shade="6"], [data-nc-shade="7"], [data-nc-shade="8"]) .nc-hacks:not([aria-pressed="true"]) { color: ${r("text-sub")}; }
.nc-strip:is([data-nc-shade="5"], [data-nc-shade="6"], [data-nc-shade="7"], [data-nc-shade="8"]) .nc-hacks:not([aria-pressed="true"]):hover { color: ${r("text")}; }
/* The strip menu (onShade): a small sheet under the grip, or where the name was right-clicked: "Shade", a row of Auto
   and the eight swatches (the picked one ringed in ink), then Move left / Move right with their keys. Over the page,
   so it never shifts the layout; page ground and a hairline (the kit draws no shadows). */
.nc-strip-menu {
  position: fixed;
  z-index: 20;
  display: flex;
  flex-direction: column;
  gap: ${r("control-gap")};
  min-width: calc(${r("strip-width")} * 2.5);
  padding: calc(${r("control-gap")} * 2) calc(${r("control-gap")} * 2.5);
  border: ${r("hairline")} solid ${r("divider")};
  border-radius: ${r("slot-radius")};
  background: ${r("surface-page")};
  color: ${r("text")};
  font-size: ${r("label-size")};
}
.nc-strip-menu-title { color: ${r("text-sub")}; font-weight: ${r("label-weight")}; letter-spacing: ${r("label-tracking")}; text-transform: uppercase; }
.nc-strip-menu-shades { display: flex; gap: ${r("control-gap")}; margin-bottom: ${r("control-gap")}; }
.nc-strip-menu-shades > button {
  flex: none;
  min-width: calc(${r("control-gap")} * 4.5);
  height: calc(${r("control-gap")} * 4.5);
  margin: 0;
  padding: 0 ${r("hairline")};
  border: ${r("hairline")} solid ${r("divider")};
  border-radius: ${r("slot-radius")};
  background: var(--nc-swatch, transparent);
  color: ${r("text-sub")};
  font: inherit;
  font-size: ${r("scale-size")};
  cursor: pointer;
}
.nc-strip-menu-shades > button[aria-checked="true"] { outline: calc(${r("hairline")} * 2) solid ${r("text")}; outline-offset: ${r("hairline")}; color: ${r("text")}; }
.nc-strip-menu-shades > button:focus-visible { outline: ${r("focus-width")} solid ${r("focus-ring")}; outline-offset: ${r("hairline")}; }
.nc-strip-menu-item {
  display: flex;
  justify-content: space-between;
  gap: calc(${r("control-gap")} * 3);
  margin: 0;
  padding: ${r("control-gap")} 0;
  border: 0;
  border-top: ${r("hairline")} solid ${r("divider")};
  background: transparent;
  color: ${r("text")};
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.nc-strip-menu-item:disabled { color: ${r("text-sub")}; cursor: default; }
.nc-strip-menu-item > kbd { font: inherit; color: ${r("text-sub")}; }
.nc-strip-menu-item:focus-visible { outline: ${r("focus-width")} solid ${r("focus-ring")}; outline-offset: calc(${r("focus-width")} * -1); }
@media (pointer: coarse) {
  .nc-strip-menu-shades > button { min-width: calc(${r("target-min")} * 0.7); height: calc(${r("target-min")} * 0.7); }
  .nc-strip-menu-item { min-height: ${r("target-min")}; align-items: center; }
}
.nc-module-body[data-nc-layout="console"] > [data-nc-area="strips"] > .nc-strip {
  align-self: stretch;
  padding-block: ${r("stack-card-pad-y")} ${r("module-pad")};
}
.nc-module-body[data-nc-layout="console"] > [data-nc-area="strips"] > .nc-strip-add { margin-block: ${r("stack-card-pad-y")} ${r("module-pad")}; }
.nc-strip[data-nc-master] { width: ${r("strip-width-master")}; }
/* Name row: the name, and the remove × when the strip can be removed. */
.nc-strip-hd { display: flex; align-items: baseline; justify-content: center; gap: ${r("control-gap")}; max-width: 100%; min-width: 0; }
.nc-strip-remove {
  position: relative;
  flex: none;
  padding: 0;
  border: 0;
  background: transparent;
  color: ${r("text-sub")};
  font-family: ${r("font-readout")};
  font-size: ${r("label-size")};
  line-height: 1;
  cursor: pointer;
  transition-property: color;
  transition-duration: ${r("transition-feedback")};
}
.nc-strip-remove::before { content: ""; position: absolute; inset: calc(${r("control-gap")} * -1); }
.nc-strip-remove:hover { color: ${r("danger")}; }
.nc-strip-remove:focus-visible { outline: ${r("focus-width")} solid ${r("focus-ring")}; outline-offset: ${r("hairline")}; }
.nc-strip-name {
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: ${r("label-size")};
  font-weight: ${r("label-weight")};
  letter-spacing: ${r("label-tracking")};
  text-transform: uppercase;
  color: ${r("text")};
}
.nc-strip[data-silent="true"] .nc-strip-name, .nc-strip[data-silent="true"] .nc-strip-db { color: ${r("text-sub")}; }
/* Minimize (onFold): the fold triangle in the top-left corner, above the name; the name row and its × as before, so a
   minimize click can't land on remove. Folded, the strip is a narrow column on the same rows (meters still line up): the
   ◀ in the corner, the name row kept but unseen, M and S stacked over the Inserts and M/S rows, then the name read bottom to top under a small mark in the
   fader cap's colour (one button, the FX fold's look) beside a thin meter. At once: no motion. */
/* The triangle sits in the strip's top-left corner, above the name; folded, centred over the column. */
.nc-strip > [data-nc-strip-hide] { position: absolute; top: ${r("control-gap")}; left: ${r("control-gap")}; z-index: 1; }
.nc-strip[data-nc-folded] > [data-nc-strip-hide] { left: 50%; transform: translateX(-50%); }
/* Move (onMove): a grip of six dots in the top-right corner, across from the triangle, in text-sub (ink on hover), so a
   strip says it can be dragged. touch-action none: a drag from the grip moves the strip at once on touch, never the
   page. Not on a folded strip (its column is the handle there). */
.nc-strip > [data-nc-strip-grip] {
  position: absolute;
  top: ${r("control-gap")};
  right: ${r("control-gap")};
  /* Over the next strip's fold triangle, whose touch target reaches back across the strips' edge. */
  z-index: 2;
  display: inline-flex;
  margin: 0;
  padding: ${r("hairline")};
  border: 0;
  background: transparent;
  color: ${r("text-sub")};
  line-height: 1;
  cursor: grab;
  touch-action: none;
}
.nc-strip > [data-nc-strip-grip]:hover { color: ${r("text")}; }
.nc-strip > [data-nc-strip-grip]:active { cursor: grabbing; }
.nc-strip > [data-nc-strip-grip]:focus-visible { outline: ${r("focus-width")} solid ${r("focus-ring")}; outline-offset: ${r("hairline")}; }
.nc-strip-grip-dots {
  display: block;
  width: calc(${r("control-gap")} * 1.5);
  height: calc(${r("control-gap")} * 2.25);
  background: radial-gradient(circle, currentColor ${r("hairline")}, transparent calc(${r("hairline")} * 1.5)) 0 0 / calc(${r("control-gap")} * 0.75) calc(${r("control-gap")} * 0.75);
}
.nc-strip[data-nc-folded] > [data-nc-strip-grip] { display: none; }
@media (pointer: coarse) {
  .nc-strip > [data-nc-strip-grip]::before {
    content: "";
    position: absolute;
    right: calc(${r("control-gap")} * -1);
    top: calc(${r("control-gap")} * -1);
    width: calc(${r("target-min")} / 2);
    height: calc(${r("target-min")} / 2);
  }
}
/* Folded: no gutters, and M and S take the Inserts, M/S and sends rows (sends hidden: the pan row) as one area, so the
   two fit stacked at full size with the rows unchanged. */
.nc-strip[data-nc-folded] {
  width: ${r("strip-fold-width")};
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
  grid-template-rows: auto var(--nc-strip-knob-row) ${r("slider-pitch")} var(--nc-strip-ms-row) var(--nc-strip-knob-row) var(--nc-strip-knob-row) auto auto;
  grid-template-areas: ". hd ." ". trim ." ". hacks ." "ms ms ms" ". sends ." ". pan ." ". body ." ". db .";
}
.nc-strip[data-nc-trim][data-nc-sends-hidden] {
  grid-template-rows: auto var(--nc-strip-knob-row) ${r("slider-pitch")} var(--nc-strip-ms-row) var(--nc-strip-knob-row) auto auto;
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
  grid-auto-columns: ${r("slider-pitch")};
  grid-auto-rows: ${r("slider-pitch")};
  gap: ${r("module-gap")};
  align-self: start;
  justify-self: center;
}
/* Touch: each folded M and S as wide as the column and target-min tall, touching (after the rule above, so it wins). */
@media (pointer: coarse) {
  .nc-strip[data-nc-folded] > .nc-strip-ms { grid-auto-columns: minmax(0, 1fr); grid-auto-rows: ${r("target-min")}; gap: 0; justify-self: stretch; }
}
.nc-strip[data-nc-folded] > .nc-strip-body {
  grid-template-columns: auto auto;
  column-gap: ${r("control-gap")};
}
.nc-strip[data-nc-folded] .nc-strip-body > .nc-strip-fold { display: flex; grid-column: 1; grid-row: 1 / span 2; width: auto; }
.nc-strip[data-nc-folded] .nc-strip-body > .nc-meter { grid-column: 2; }
.nc-strip[data-nc-folded] .nc-meter-bar { width: ${r("control-gap")}; }
.nc-strip-fold { gap: ${r("control-gap")}; }
.nc-strip-fold > .nc-ui-fx-fold-name { font-size: ${r("label-size")}; font-weight: ${r("label-weight")}; letter-spacing: ${r("label-tracking")}; text-transform: uppercase; }
.nc-strip[data-silent="true"] .nc-strip-fold > .nc-ui-fx-fold-name { color: ${r("text-sub")}; }
/* Folded with a pan: a tiny track with a dot where the pan sits (--nc-strip-pan, −1..1). */
.nc-strip-fold-pan {
  position: relative;
  flex: none;
  width: ${r("fader-cap-height")};
  height: ${r("control-gap")};
  background: linear-gradient(${r("divider")}, ${r("divider")}) center / 100% ${r("hairline")} no-repeat;
}
.nc-strip-fold-pan[hidden] { display: none; }
.nc-strip-fold-pan::after {
  content: "";
  position: absolute;
  top: 0;
  left: calc((var(--nc-strip-pan, 0) + 1) / 2 * (100% - ${r("control-gap")}));
  width: ${r("control-gap")};
  height: ${r("control-gap")};
  border-radius: 50%;
  background: ${r("text-sub")};
}
.nc-strip-fold-cap {
  flex: none;
  width: ${r("fader-cap-height")};
  height: ${r("control-gap")};
  background: var(--nc-strip-cap, ${r("fader-cap")});
}
/* M and S: an explicit two-column grid (never flex with overlapping margins), centred at the slider pitch; on touch
   it fills the strip's full width (the gutters too), two target-min boxes side by side, touching, nothing past the
   strip's edges. The kit's hit pads take any width short of target-min (the divider hairline) outward. */
.nc-strip-ms {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: ${r("slider-pitch")};
  grid-template-rows: ${r("slider-pitch")};
  column-gap: ${r("control-gap")};
  justify-self: center;
  align-self: start;
}
.nc-strip > .nc-strip-ms > .nc-ms-wrap { margin: 0; width: auto; }
/* The master's Sends button (onSendsView): Inserts' twin in the M/S row, the strip's width, the slider pitch tall. */
.nc-strip > .nc-strip-ms:has(> .nc-sends-view-wrap) { grid-auto-columns: minmax(0, 1fr); justify-self: stretch; }
.nc-strip > .nc-strip-ms > .nc-sends-view-wrap { grid-column: 1 / -1; height: ${r("slider-pitch")}; }
.nc-strip > .nc-strip-ms > .nc-sends-view-wrap > .nc-sends-view { inset-inline: ${r("control-gap")}; width: auto; }
@media (pointer: coarse) {
  .nc-strip-ms { grid-auto-columns: minmax(0, 1fr); grid-template-rows: ${r("target-min")}; column-gap: 0; justify-self: stretch; }
}
/* M and S on a channel strip: the kit's outlined squares, their hairline the one for the strip's own shade
   (strip-divider). The console's body hands its stack-1 hairline down, a near match for the light strip (gone there)
   but lighter than the alternate one (a light box there), so M and S showed boxes on every other strip only. */
.nc-strip:not([data-nc-master]) > .nc-strip-ms { ${he("divider")}: ${r("strip-divider")}; }
/* Hacks: a full-width toggle above M and S, in mixed case and a lighter grey (Peter); pressed while the console's fx area shows this strip's stack. */
.nc-strip-hacks { display: flex; width: 100%; height: ${r("slider-pitch")}; }
.nc-hacks-wrap { position: relative; flex: 1 1 auto; height: ${r("slider-pitch")}; }
.nc-hacks {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  padding: 0;
  /* A light outline at rest, the same on every strip (Peter, 2026-11-01: the box only says the stack has effects):
     text-sub at 50% over the strip hairline; text-sub on hover, so it still reads as a button. */
  border: ${r("hairline")} solid color-mix(in oklab, ${r("text-sub")} 50%, ${r("strip-divider")});
  border-radius: ${r("slot-radius")};
  background: transparent;
  color: ${r("strip-hacks-text")};
  font-size: ${r("label-size")};
  font-weight: ${r("label-weight")};
  /* Stated, not left out: an older bundled copy of the kit (an app's fallback layer) set uppercase and tracking. */
  letter-spacing: normal;
  text-transform: none;
  cursor: pointer;
  transition: none;
}
.nc-hacks:hover { color: ${r("text")}; border-color: ${r("text-sub")}; }
/* hacksEmpty (no effects in the stack): the plain word, no box, hover too; still a button with its focus ring. */
.nc-hacks[data-nc-empty]:not([aria-pressed="true"]) { border-color: transparent; }
.nc-hacks[aria-pressed="true"] {
  background: ${r("fader-cap-master")};
  border-color: ${r("fader-cap-master")};
  color: ${r("surface-page")};
}
.nc-hacks:focus-visible { outline: ${r("focus-width")} solid ${r("focus-ring")}; outline-offset: ${r("hairline")}; }
.nc-strip-sends { display: flex; align-items: flex-start; gap: ${r("module-gap")}; }
/* Pan: one compact bipolar knob, centred, in its own row (empty on the master, so the faders line up). */
.nc-strip-pan { display: flex; justify-content: center; align-items: flex-start; }
.nc-field[data-nc-compact] {
  flex-direction: column-reverse;
  align-items: center;
  gap: ${r("control-gap")};
}
.nc-field[data-nc-compact] .nc-label { min-width: 0; line-height: ${r("label-leading")}; }
.nc-field[data-nc-compact] .nc-readout { display: none; }
/* A compact knob draws its amount: a ring over its 270° travel, filled in the meter blue up to the value. */
.nc-field[data-nc-compact] .nc-knob {
  border: 0;
  background:
    radial-gradient(closest-side, var(--nc-strip-ground, ${r("surface-page")}) 70%, transparent 72%),
    conic-gradient(from 225deg, ${r("meter-fill")} calc(var(--knob-turn, 0) * 1deg), ${r("meter-track")} 0 270deg, transparent 0);
}
/* A bipolar knob (pan) fills from the top of its travel (the centre) to the value, either way. */
.nc-field[data-nc-compact][data-nc-bipolar] .nc-knob {
  background:
    radial-gradient(closest-side, var(--nc-strip-ground, ${r("surface-page")}) 70%, transparent 72%),
    conic-gradient(from 225deg, ${r("meter-track")} calc(var(--knob-from, 135) * 1deg), ${r("meter-fill")} 0 calc(var(--knob-to, 135) * 1deg), ${r("meter-track")} 0 270deg, transparent 0);
}
/* Its value ("C", "L 30") shows in the label's place while hovered, focused or dragged; no motion. */
.nc-field[data-nc-compact][data-nc-bipolar] .nc-readout {
  order: -1;
  flex: none;
  width: auto;
  min-width: max-content;
  max-width: none;
  text-align: center;
  font-size: ${r("label-size")};
  line-height: ${r("label-leading")};
  white-space: nowrap;
}
.nc-field[data-nc-compact][data-nc-bipolar]:is(:hover, :focus-within, [data-nc-dragging]) .nc-label { display: none; }
.nc-field[data-nc-compact][data-nc-bipolar]:is(:hover, :focus-within, [data-nc-dragging]) .nc-readout { display: block; }
/* Its mark starts at the bottom of the travel (7:30) and turns 270° to 4:30, along the ring. */
.nc-field[data-nc-compact] .nc-knob-mark { transform: rotate(calc((var(--knob-turn, 0) - 135) * 1deg)); }
.nc-strip-body {
  display: grid;
  grid-template-columns: ${r("fader-cap-width")} auto auto;
  grid-template-rows: ${r("clip-size")} ${r("fader-height")};
  justify-content: center;
  column-gap: ${r("control-gap")};
  row-gap: ${r("control-gap")};
  padding-block: calc(${r("fader-cap-height")} / 2);
}
.nc-strip-body > .nc-fader { grid-column: 1; grid-row: 2; }
.nc-strip-body > .nc-scale { grid-column: 2; grid-row: 2; }
.nc-strip-body > .nc-meter { grid-column: 3; grid-row: 1 / span 2; }
/* The dB scale between fader and meter: faint mono labels, each centred on its level. */
.nc-scale {
  position: relative;
  width: 3ch;
  font-family: ${r("font-readout")};
  font-size: ${r("scale-size")};
  font-variant-numeric: tabular-nums;
  color: ${r("text-sub")};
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
  width: ${r("fader-cap-width")};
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
  width: ${r("rule-strong")};
  transform: translateX(-50%);
  background: ${r("fader-track")};
}
.nc-fader-cap {
  position: absolute;
  left: 0;
  width: 100%;
  height: ${r("fader-cap-height")};
  top: calc((1 - var(--fader-pos, 0)) * 100%);
  transform: translateY(-50%);
  background: ${r("fader-cap")};
  transition: none;
}
.nc-fader-cap::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: ${r("hairline")};
  transform: translateY(-50%);
  background: ${r("fader-cap-line")};
}
/* A host can colour a channel's fader cap with --nc-strip-cap (Peter, 2026-10-31: the Studio uses each instrument's
   own colour, muted). The kit names no instrument colours. Unset, the cap stays ink; the master stays accent. */
.nc-strip .nc-fader-cap { background: var(--nc-strip-cap, ${r("fader-cap")}); }
.nc-fader[data-dragging="true"] .nc-fader-cap { background: ${r("accent")}; }
/* The master's cap in Prussian blue (Peter, 2026-10-30): the master reads apart from the channels at a glance. */
.nc-module-body[data-nc-layout="console"] > [data-nc-area="master"] .nc-fader-cap { background: ${r("fader-cap-master")}; }
.nc-fader:focus-visible { outline: ${r("focus-width")} solid ${r("focus-ring")}; outline-offset: ${r("control-gap")}; }
/* The level meter: peak over RMS in the lighter Prussian blue, a hold line, a clip light on top. It follows the audio
   every frame (transforms written by the meter's own ballistics), so nothing here transitions. */
.nc-meter {
  display: grid;
  grid-template-rows: subgrid;
  row-gap: ${r("control-gap")};
  justify-items: stretch;
}
.nc-meter-clip {
  position: relative;
  display: block;
  height: ${r("clip-size")};
  padding: 0;
  border: 0;
  background: ${r("meter-track")};
  cursor: pointer;
  transition: none;
}
.nc-meter-clip::before {
  content: "";
  position: absolute;
  inset: calc(${r("control-gap")} * -1);
}
.nc-meter-clip[data-lit="true"] { background: ${r("meter-clip")}; }
.nc-meter-clip:focus-visible { outline: ${r("focus-width")} solid ${r("focus-ring")}; outline-offset: ${r("hairline")}; }
.nc-meter-bars { display: flex; gap: ${r("hairline")}; height: 100%; }
.nc-meter-bar {
  position: relative;
  width: ${r("meter-width")};
  height: 100%;
  overflow: hidden;
  background: ${r("meter-track")};
}
.nc-meter-peak, .nc-meter-rms {
  position: absolute;
  inset: 0;
  transform-origin: bottom;
  transform: scaleY(0);
  transition: none;
}
.nc-meter-peak { background: ${r("meter-peak")}; }
.nc-meter-rms { background: ${r("meter-fill")}; }
.nc-meter-hold {
  position: absolute;
  inset: 0;
  border-top: ${r("rule-strong")} solid ${r("meter-hold-mark")};
  transform: translateY(100%);
  transition: none;
}
.nc-meter-hold[data-off="true"] { visibility: hidden; }
/* An FX card's level meter (fx-level.js): two thin bars beside the switch, in (left) and out (right), on the card's own
   divider. Fixed size, so it never moves the header; the loop writes transforms, so nothing transitions. A bypassed
   card dims it by colour; the hot colour (ASTRID's title orange) shows only within 1 dB of full scale. Folded, it sits at the foot of the
   column and gives way when there is no room. */
.nc-fx-level { display: inline-flex; flex: none; align-items: stretch; gap: ${r("hairline")}; height: ${r("fx-level-height")}; }
.nc-fx-level-bar { position: relative; width: ${r("fx-level-bar")}; overflow: hidden; background: ${r("divider")}; }
.nc-fx-level[data-nc-rows="1"] > [data-nc-level="out"] { display: none; }
.nc-fx-level-fill {
  position: absolute;
  inset: 0;
  transform-origin: bottom;
  transform: scaleY(0);
  background: ${r("fx-level-in")};
  transition: none;
}
[data-nc-level="out"] > .nc-fx-level-fill { background: ${r("fx-level-out")}; }
[data-nc-dim="true"] .nc-fx-level-fill { background: ${r("text-sub")}; }
.nc-fx-level-fill[data-clip="true"], [data-nc-dim="true"] .nc-fx-level-fill[data-clip="true"] { background: ${r("fx-level-hot")}; }
.nc-ui-fx-fold > .nc-fx-level { margin-top: auto; height: auto; flex: 0 1 ${r("fx-level-fold-length")}; min-height: 0; }
.nc-strip-db {
  min-width: 0;
  max-width: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  font-family: ${r("font-readout")};
  font-size: ${r("readout-size")};
  font-variant-numeric: tabular-nums;
  color: ${r("text")};
  white-space: nowrap;
  cursor: default;
  transition: none;
}
.nc-strip-db:not(:disabled) { cursor: text; }
.nc-strip-db:hover { text-decoration: underline; text-decoration-color: ${r("divider")}; text-underline-offset: ${r("control-gap")}; }
/* The type-in: the readout opened as a field, the same size and font, an accent hairline under it. */
.nc-strip-db-input {
  width: 100%;
  min-width: 0;
  padding: 0;
  border: 0;
  border-bottom: ${r("hairline")} solid ${r("accent")};
  border-radius: 0;
  background: transparent;
  color: ${r("text")};
  font-family: ${r("font-readout")};
  font-size: ${r("readout-size")};
  font-variant-numeric: tabular-nums;
  text-align: center;
}
.nc-strip-db-input:focus-visible { outline: none; }
/* The add slot: a ghost strip after the last channel, "+ Add" over a select of what can be added. */
.nc-strip-add {
  position: relative;
  flex: none;
  align-self: stretch;
  width: ${r("strip-width")};
  margin-inline-start: ${r("module-gap")};
  border: ${r("hairline")} dashed ${r("divider")};
  color: ${r("text-sub")};
  transition-property: color, border-color;
  transition-duration: ${r("transition-feedback")};
}
.nc-strip-add:hover, .nc-strip-add:focus-within { color: ${r("text")}; border-color: ${r("text-sub")}; }
.nc-strip-add-face {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${r("control-gap")};
  pointer-events: none;
}
.nc-strip-add-plus { font-family: ${r("font-readout")}; font-size: ${r("title-size-slim")}; line-height: 1; }
.nc-strip-add-label {
  font-size: ${r("label-size")};
  font-weight: ${r("label-weight")};
  letter-spacing: ${r("label-tracking")};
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
  font-size: ${r("body-size")};
}
.nc-strip-add:has(.nc-strip-add-select:focus-visible) { outline: ${r("focus-width")} solid ${r("focus-ring")}; outline-offset: ${r("hairline")}; }
.nc-strip-db:focus-visible { outline: ${r("focus-width")} solid ${r("focus-ring")}; outline-offset: ${r("hairline")}; }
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
    border-top: ${r("hairline")} solid ${r("module-div-stack-1")};
  }
  /* Phones: the master as narrow as a channel strip, so the strips keep the room. */
  .nc-strip[data-nc-master] { width: ${r("strip-width")}; }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="master"] { padding-inline: 0; }
}
@media (min-width: 1024px) {
  .nc-module-body[data-nc-layout="console"] {
    margin-inline: calc(${r("module-pad-x-desktop")} * -1);
    margin-bottom: calc(${r("module-pad-y-desktop")} * -1);
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="strips"] {
    padding-inline-start: ${r("module-pad-x-desktop")};
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="strips"] > .nc-strip {
    padding-bottom: ${r("module-pad-y-desktop")};
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="strips"] > .nc-strip-add {
    margin-bottom: ${r("module-pad-y-desktop")};
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="master"] {
    padding-inline-end: ${r("module-pad-x-desktop")};
    padding-bottom: ${r("module-pad-y-desktop")};
  }
  .nc-module-body[data-nc-layout="console"] .nc-ui-fx {
    margin: 0;
    padding: ${r("stack-card-pad-y")} ${r("module-pad-x-desktop")} ${r("module-pad-y-desktop")};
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
  background: ${r("accent")};
  font-family: ${r("font-ui")};
  pointer-events: none;
}
@media (min-width: 768px) {
  .nc-page { padding: ${r("page-pad-y-md")} ${r("page-pad-x-md")}; }
  .nc-page-hd { flex-direction: row; align-items: flex-end; justify-content: space-between; padding-bottom: ${r("page-head-gap-md")}; }
  .nc-page-hd::before { top: calc(${r("page-pad-y-md")} * -1); left: calc(${r("page-pad-x-md")} * -1); right: calc(${r("page-pad-x-md")} * -1); }
}
/* A minimized full-width module (compact, e.g. the Studio's Mix): one slim bar at every width, title, then the summary
   on one line (cut with an ellipsis), then the index. Overrides the column-wise slim of side-by-side modules. */
.nc-module[data-nc-compact][data-nc-slim] {
  display: flex !important;
  flex-direction: row;
  align-items: center;
  gap: ${r("header-gap")};
  padding-inline: ${r("module-pad")};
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
html[data-nc-hosted] .nc-page { padding-top: ${r("module-gap")}; min-height: 0; }
html[data-nc-hosted] .nc-page-hd {
  flex-direction: row;
  align-items: center;
  justify-content: flex-end;
  padding-bottom: ${r("module-gap")};
}
html[data-nc-hosted] .nc-page-hd::before { display: none; }
html[data-nc-hosted] .nc-page-hd > :first-child { display: none; }
html[data-nc-hosted] .nc-page-body { padding-top: ${r("module-gap")}; }
/* Tablets (769-1023 px): the same 2 x 5 slot grid as phones and desktop; one row of 10 drew 14 px slots here. */
@media (min-width: 769px) and (max-width: 1023px) {
  .nc-slot-line { flex-wrap: wrap; }
  .nc-snap-row {
    flex: 1 0 100%;
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: ${r("control-gap")};
  }
  .nc-snap-wrap { width: 100%; max-width: none; height: ${r("target-min")}; }
  .nc-snap { font-size: ${r("readout-size")}; }
  .nc-snap-wrap > .nc-hit { display: none; }
}
@media (min-width: 1024px) {
  .nc-page-body { padding-top: ${r("page-body-gap-lg")}; }
}
@media (min-width: 1280px) {
  .nc-page { padding-inline: ${r("page-pad-x-xl")}; }
  .nc-page-hd::before { left: calc(${r("page-pad-x-xl")} * -1); right: calc(${r("page-pad-x-xl")} * -1); }
}
@media (min-width: 1024px) {
  .nc-stack[data-nc-layout="adjacent"] {
    display: grid;
    grid-template-columns: var(--astrid-cols);
    align-items: stretch;
  }
  .nc-stack[data-nc-layout="adjacent"] > .nc-module {
    border-bottom: 0;
    border-inline-end: ${r("hairline")} solid ${r("divider")};
  }
  .nc-stack[data-nc-layout="adjacent"] > .nc-module:last-child { border-inline-end: 0; }
  .nc-module { padding: ${r("module-pad-y-desktop")} ${r("module-pad-x-desktop")}; }
  /* Desktop slots (item C): Bass's 2 x 5 grid across the column, each slot as tall as the Pattern buttons
     (target-min). One row of 10 left each slot 19 px wide at 1280 and 16 px at 1024. */
  .nc-slot-line { flex-wrap: wrap; }
  .nc-snap-row {
    flex: 1 0 100%;
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: ${r("control-gap")};
  }
  .nc-snap-wrap {
    width: 100%;
    max-width: none;
    height: ${r("target-min")};
  }
  .nc-snap { font-size: ${r("readout-size")}; }
  .nc-snap-wrap > .nc-hit { display: none; }
  .nc-section[data-nc-inset="true"] {
    margin-inline: calc(${r("module-pad-x-desktop")} * -1);
    margin-bottom: calc(${r("module-pad-y-desktop")} * -1);
    padding: ${r("module-pad-y-desktop")} ${r("module-pad-x-desktop")};
  }
  .nc-section[data-nc-panel="true"] {
    margin-inline: calc(${r("module-pad-x-desktop")} * -1);
    margin-bottom: calc(${r("module-pad-y-desktop")} * -1);
    padding: ${r("module-pad-y-desktop")} ${r("module-pad-x-desktop")};
  }
  .nc-panel-body {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    column-gap: ${r("module-pad-x-desktop")};
  }
  .nc-module[data-nc-slim] {
    display: block;
    padding-inline: ${r("module-pad-x-slim")};
  }
  .nc-module[data-nc-slim] .nc-module-hd { display: flex; }
  .nc-module[data-nc-slim] .nc-module-hd,
  .nc-module[data-nc-slim] .nc-slim {
    flex-direction: column;
    align-items: flex-start;
  }
  .nc-module[data-nc-slim] .nc-slim { margin-top: ${r("module-gap")}; }
  .nc-module[data-nc-slim] .nc-slim-lines { white-space: normal; }
  .nc-ui-fx {
    margin-inline: calc(${r("module-pad-x-desktop")} * -1);
    padding-inline: ${r("module-pad-x-desktop")};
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
    border-bottom: ${r("hairline")} solid ${r("divider")};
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
    gap: ${r("module-gap")};
    padding-block: ${r("control-gap")};
    background: ${r("surface-page")};
    border-bottom: ${r("hairline")} solid ${r("divider")};
  }
  .nc-pads {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: ${r("module-gap")};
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
    max-width: ${r("slot-span")};
    height: ${r("slot-block")};
    justify-self: center;
  }
  .nc-snap { font-size: ${r("readout-size")}; }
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
${El("")}
}
@media (max-width: 1023px) {
${El("html[data-nc-landscape] ")}
}
/* Phone-only groups fold on phones: portrait, a landscape phone, and a Studio frame on a landscape phone. */
@media (max-width: 768px) {
${wi("")}
}
@media (orientation: landscape) and (max-height: 500px) and (max-width: 1023px) {
${wi("")}
}
@media (max-width: 1023px) {
${wi("html[data-nc-landscape] ")}
}
/* Filled panels (data-nc-fill on <html>, Peter 2026-11-19), an option over any skin: the page is a darker ground,
   each module a raised card (an inset ring of the ground makes the gutter, so nothing moves), empty steps are soft
   solid cells instead of outlines, and a host may wash each console strip in its instrument's colour (a custom
   property it sets on the strip; README, Filled panels). A strip with a shade the player picked keeps that shade. */
:root[data-nc-fill], :root[data-nc-fill] body { background: ${r("fill-rack")}; }
:root[data-nc-fill] .nc-module,
:root[data-nc-fill] .nc-module[data-nc-place][data-nc-shade] {
  background: ${r("fill-panel")};
  border-radius: ${r("fill-radius")};
  box-shadow: inset 0 0 0 ${r("fill-gutter")} ${r("fill-rack")};
}
:root[data-nc-fill] .nc-module[data-nc-place="stack"] > .nc-module-hd { border-radius: ${r("fill-radius")} ${r("fill-radius")} 0 0; }
:root[data-nc-fill] .nc-step:not([aria-pressed="true"]):not([data-out="true"]) {
  background: ${r("fill-cell")};
  border-color: ${r("fill-cell")};
  border-radius: ${r("fill-cell-radius")};
}
:root[data-nc-fill] .nc-step[aria-pressed="true"] { border-radius: ${r("fill-cell-radius")}; }
:root[data-nc-fill] .nc-step[data-bar="true"]:not([aria-pressed="true"]):not([data-out="true"]) { border-bottom-color: ${r("rhythm.bar-accent")}; }
:root[data-nc-fill] .nc-strip:not([data-nc-master]):not([data-nc-shade]),
:root[data-nc-fill] .nc-strip:not([data-nc-master]):not([data-nc-shade]):nth-child(even of .nc-strip:not([data-nc-master])) {
  --nc-strip-ground: color-mix(in srgb, var(--nc-strip-identity, ${r("fill-panel")}) 9%, ${r("fill-panel")});
  border-radius: ${r("fill-radius")};
}
:root[data-nc-fill][data-nc-theme="dark"] .nc-strip:not([data-nc-master]):not([data-nc-shade]),
:root[data-nc-fill][data-nc-theme="dark"] .nc-strip:not([data-nc-master]):not([data-nc-shade]):nth-child(even of .nc-strip:not([data-nc-master])) {
  --nc-strip-ground: color-mix(in srgb, var(--nc-strip-identity, ${r("fill-panel")}) 14%, ${r("fill-panel")});
}
@media (prefers-color-scheme: dark) {
  :root[data-nc-fill]:not([data-nc-theme="light"]) .nc-strip:not([data-nc-master]):not([data-nc-shade]),
  :root[data-nc-fill]:not([data-nc-theme="light"]) .nc-strip:not([data-nc-master]):not([data-nc-shade]):nth-child(even of .nc-strip:not([data-nc-master])) {
    --nc-strip-ground: color-mix(in srgb, var(--nc-strip-identity, ${r("fill-panel")}) 14%, ${r("fill-panel")});
  }
}
:root[data-nc-fill] .nc-strip + .nc-strip { border-inline-start-color: ${r("fill-panel")}; }
@media (prefers-reduced-motion: reduce) {
  .nc-btn, .nc-btn:active, .nc-toggle, .nc-seg > button, .nc-sparkle, .nc-sparkle-btn, .nc-sparkle-btn:active,
  .nc-ui-toast, .nc-ui-toast[data-state="closing"], .nc-ui-switch, .nc-select,
  .nc-meter, .nc-meter-fill, .nc-step[data-playhead="true"], .nc-fader-cap, .nc-meter-clip, .nc-ui-fx, .nc-ui-fx-fold, .nc-strip, .nc-eq-node::after, .nc-fx-max-icon > i, .nc-fold-tri {
    transition: none;
    animation: none;
  }
  .nc-snap[data-queued="true"][data-pulse="true"] {
    outline-color: ${r("accent-faint")};
    background: transparent;
    box-shadow: inset 0 calc(-1 * ${r("focus-width")} * 2) 0 ${r("accent-faint")};
  }
}
`}var xi=null,Em="nc-ui-fallback";function Id(e=globalThis.document){if(!e?.documentElement||(e.documentElement,xi&&xi.ownerDocument===e))return;let t=e.createElement("style");t.dataset.ncKit="",t.textContent=`@layer ${Em} {
${Am()}
}
`,e.head.append(t),xi=t}var Sm=new URL("/lucy/assets/confirm-DwyQU4Nn.css",import.meta.url).href,Tm=e=>{let t=e.querySelector?.("link[data-nc-ui-confirm]");return!t&&e.head&&(t=e.createElement("link"),t.rel="stylesheet",t.href=Sm,t.dataset.ncUiConfirm="",t.ncWait=new Promise(n=>{let a=()=>{t.ncWait=null,n()};t.onload=a,t.onerror=a}),e.head.append(t)),t?.ncWait};typeof document<"u"&&Tm(document);function as(e={}){let t=e.doc??globalThis.document,n=t.createElement("button");n.type="button",n.className="nc-ui-switch",n.setAttribute("role","switch"),e.id&&(n.id=e.id),e.labelledBy?n.setAttribute("aria-labelledby",e.labelledBy):e.label&&n.setAttribute("aria-label",e.label);let a=t.createElement("span");a.className="nc-ui-switch-text",a.setAttribute("aria-hidden","true");let o=t.createElement("span");o.dataset.ncOn="",o.textContent=e.onText??"On";let i=t.createElement("span");i.dataset.ncOff="",i.textContent=e.offText??"Off",a.append(o,i),n.append(a);let s=!1,l=d=>{s=d===!0,n.setAttribute("aria-checked",s?"true":"false")};l(e.checked);let c=()=>{l(!s),e.onChange?.(s)};return n.addEventListener("click",c),{el:n,get checked(){return s},set:l,destroy(){n.removeEventListener("click",c),n.remove()}}}function Lm(e){let t=e.doc??globalThis.document,n=t.createElement("span");n.className="nc-nudge",e.id&&(n.dataset.ncId=e.id);let a=(p,f)=>{let m=t.createElement("button");return m.type="button",m.className="nc-nudge-step",m.dataset.dir=p>0?"more":"less",m.setAttribute("aria-label",f),m.textContent=p>0?"▶":"◀",m.addEventListener("click",g=>e.onNudge?.(p,g.shiftKey,!1)),m},o=a(-1,e.less??`${e.label}: less`),i=a(1,e.more??`${e.label}: more`),s=t.createElement("label");s.className="nc-nudge-field";let l=t.createElement("input");if(l.type="text",l.className="nc-nudge-input",l.inputMode="decimal",l.spellcheck=!1,l.autocomplete="off",l.size=e.size??7,l.setAttribute("aria-label",e.label),e.id&&(l.id=e.id),s.append(l),e.unit){let p=t.createElement("i");p.className="nc-nudge-unit",p.setAttribute("aria-hidden","true"),p.textContent=e.unit,s.append(p)}n.append(o,s,i);let c=e.value??"",d=!1;l.value=c;let u=()=>{if(!d)return;d=!1;let p=l.value;l.value=c,e.onCommit?.(p)};return l.addEventListener("input",()=>{d=!0}),l.addEventListener("keydown",p=>{if(p.key==="Enter")p.preventDefault(),u(),l.select?.();else if(p.key==="Escape"){if(!d)return;p.preventDefault(),p.stopPropagation(),d=!1,l.value=c}else(p.key==="ArrowUp"||p.key==="ArrowDown")&&(p.preventDefault(),u(),e.onNudge?.(p.key==="ArrowUp"?1:-1,p.shiftKey,p.repeat))}),l.addEventListener("blur",u),{el:n,input:l,less:o,more:i,set(p){c=p,!d&&l.value!==p&&(l.value=p)},setDisabled(p){l.disabled=p,o.disabled=p,i.disabled=p}}}var Od=new WeakMap,Sl=.25;function Cm(e){let t=e.doc??globalThis.document,n=t.createElement("div");n.className="nc-fader",n.tabIndex=0,n.setAttribute("role","slider"),n.setAttribute("aria-orientation","vertical"),n.setAttribute("aria-valuemin","0"),n.setAttribute("aria-valuemax","1");let a=t.createElement("span");a.className="nc-fader-track",a.setAttribute("aria-hidden","true");let o=t.createElement("span");o.className="nc-fader-cap",o.setAttribute("aria-hidden","true"),n.append(a,o);let i=0,s=e.step??.005,l=e.onChange,c=e.onReset,d=h=>Math.min(1,Math.max(0,h)),u=()=>{n.style.setProperty("--fader-pos",String(i)),n.setAttribute("aria-valuenow",String(Math.round(i*1e3)/1e3))},p=h=>{let y=d(h);y!==i&&(i=y,u(),l?.(y))},f=0,m=!1;n.addEventListener("pointerdown",h=>{if(h.button!==0)return;h.preventDefault(),n.focus?.({preventScroll:!0});let y=n.getBoundingClientRect();h.target!==o&&y.height>0&&p(1-(h.clientY-y.top)/y.height),f=h.clientY,m=!0,n.dataset.dragging="true",n.setPointerCapture?.(h.pointerId)}),n.addEventListener("pointermove",h=>{if(!m)return;let y=n.getBoundingClientRect().height||1,k=(f-h.clientY)/y*(h.shiftKey?Sl:1);f=h.clientY,p(i+k)});let g=()=>{m=!1,delete n.dataset.dragging};n.addEventListener("pointerup",g),n.addEventListener("pointercancel",g),n.addEventListener("lostpointercapture",g),n.addEventListener("dblclick",h=>{h.preventDefault(),c?.()}),n.addEventListener("keydown",h=>{let y=h.shiftKey?s*Sl:s,k={ArrowUp:i+y,ArrowRight:i+y,ArrowDown:i-y,ArrowLeft:i-y,PageUp:i+s*10,PageDown:i-s*10,Home:0,End:1};h.key in k&&(h.preventDefault(),p(k[h.key]))});let b={el:n,get value(){return i},get dragging(){return m},set(h){m||(i=d(Number(h)||0),u())},setText(h){h?n.setAttribute("aria-valuetext",h):n.removeAttribute("aria-valuetext")},setLabel(h){n.setAttribute("aria-label",h)},configure(h){typeof h.step=="number"&&h.step>0&&(s=h.step),h.onChange&&(l=h.onChange),h.onReset&&(c=h.onReset)}};return b.setLabel(e.label),b.set(e.value??0),b.setText(e.valueText),Od.set(n,b),b}function Fm(e){return Od.get(e)}var _d=new WeakMap,Nm=.2,zm=1.5,Dm=.5;function Bm(e,t){let n=String(e??"").trim(),a=Number.parseFloat(n);return Number.isFinite(a)?n.endsWith("ms")?a/1e3:a:t}function Tl(e,t,n){let a=e.ownerDocument?.defaultView??globalThis;return typeof a.getComputedStyle!="function"?n:Bm(a.getComputedStyle(e).getPropertyValue(he(t)),n)}function qm(e){let t=e.doc??globalThis.document,n=e.channels===2?2:1,a=t.createElement("div");a.className="nc-meter",a.dataset.ncChannels=String(n);let o=t.createElement("button");o.type="button",o.className="nc-meter-clip",o.dataset.lit="false";let i=t.createElement("div");i.className="nc-meter-bars",i.setAttribute("aria-hidden","true");let s=[];for(let b=0;b<n;b++){let h=t.createElement("span");h.className="nc-meter-bar";let y=t.createElement("span");y.className="nc-meter-peak";let k=t.createElement("span");k.className="nc-meter-rms";let v=t.createElement("span");v.className="nc-meter-hold",h.append(y,k,v),i.append(h),s.push({peak:y,rms:k,hold:v,shown:{peak:-1,rms:-1,hold:-1},level:{peak:0,rms:0},holdAt:0,holdAge:0})}a.append(o,i);let l=e.label,c=e.onClear,d=!1,u=-1,p=-1,f=()=>{o.dataset.lit=d?"true":"false",o.setAttribute("aria-pressed",d?"true":"false"),o.setAttribute("aria-label",d?`${l} clipped: clear`:`${l} clip light`),o.title=d?"Clipped. Click to clear":"Clip light"},m=(b,h,y,k)=>{let v=Math.round(k*1e3)/1e3;y[h]!==v&&(y[h]=v,b.style.transform=h==="hold"?`translateY(${Math.round((1-v)*1e3)/10}%)`:`scaleY(${v})`)};o.addEventListener("click",()=>{g.clear(),c?.()});let g={el:a,get clipped(){return d},update(b,h){u<0&&(u=Tl(a,"motion-meter-fall",Nm)),p<0&&(p=Tl(a,"motion-meter-hold",zm));let y=Math.max(0,Math.min(.25,Number(h)||0)),k=u>0?Math.exp(-y/u):0;s.forEach((v,A)=>{let S=b[A]??b[0]??{peak:0,rms:0},x=Math.min(1,Math.max(0,Number(S.peak)||0)),w=Math.min(x,Math.max(0,Number(S.rms)||0));S.over&&g.clip(),v.level.peak=x>=v.level.peak?x:x+(v.level.peak-x)*k,v.level.rms=w>=v.level.rms?w:w+(v.level.rms-w)*k,v.holdAge+=y,x>=v.holdAt?(v.holdAt=x,v.holdAge=0):v.holdAge>p&&(v.holdAt=Math.max(x,v.holdAt-Dm*y)),m(v.peak,"peak",v.shown,v.level.peak),m(v.rms,"rms",v.shown,v.level.rms),m(v.hold,"hold",v.shown,v.holdAt),v.hold.dataset.off=v.holdAt<=.001?"true":"false"})},clip(){d||(d=!0,f())},clear(){d=!1,f()},reset(){for(let b of s)b.level.peak=0,b.level.rms=0,b.holdAt=0,b.holdAge=0,m(b.peak,"peak",b.shown,0),m(b.rms,"rms",b.shown,0),m(b.hold,"hold",b.shown,0),b.hold.dataset.off="true"},setLabel(b){l=b,f()},configure(b){b.onClear&&(c=b.onClear)}};return f(),g.reset(),_d.set(a,g),g}function Rm(e){return e?_d.get(e):void 0}var Pm=3,Im=new Set(["freq","q","rate","time","log"]);function os(e,t,n){return!e||!Im.has(e)||!(n>t)?"linear":t>0?"log":"power"}function ei(e,t,n){return os(e,t,n)!=="linear"}function vo(e,t,n,a){let o=Number(a);if(!(n>t)||!Number.isFinite(o))return 0;let i=Math.min(n,Math.max(t,o)),s=os(e,t,n);if(s==="log")return Math.log(i/t)/Math.log(n/t);let l=(i-t)/(n-t);return s==="power"?Math.cbrt(l):l}function Hd(e,t,n,a){let o=Math.min(1,Math.max(0,Number(a)||0)),i=os(e,t,n);return i==="log"?t*(n/t)**o:t+(n-t)*(i==="power"?o**Pm:o)}function jd(e,t,n,a){let o=Math.min(n,Math.max(t,e));if(a>0){o=t+Math.round((o-t)/a)*a;let i=Math.min(12,Math.max(0,Math.ceil(-Math.log10(a))+1));o=Number(o.toFixed(i)),o=Math.min(n,Math.max(t,o))}return o}function is(e,t,n,a){return Math.round(vo(e,t,n,a)*1e3)}function nr(e,t,n,a,o){return jd(Hd(e,t,n,Number(a)/1e3),t,n,o)}function Om(e,t,n=!1){let a=Number(e)||0,o=n?1:1e3/100,i=null;return t==="ArrowRight"||t==="ArrowUp"?i=a+o:t==="ArrowLeft"||t==="ArrowDown"?i=a-o:t==="PageUp"?i=a+1e3/10:t==="PageDown"?i=a-1e3/10:t==="Home"?i=0:t==="End"&&(i=1e3),i===null?null:Math.min(1e3,Math.max(0,Math.round(i)))}function Wd(e,t,n,a,o,i=!1,s){let l=is(e,t,n,a),c=Om(l,o,i);if(c===null)return null;let d=nr(e,t,n,c,s),u=Math.sign(c-l),p=jd(Number(a),t,n,s);for(;u!==0&&d===p&&c>0&&c<1e3;)c+=u,d=nr(e,t,n,c,s);return d}function _m(e){return!e||e.options?"linear":typeof e.taper=="string"?e.taper:e.curve==="log"?"freq":e.unit==="ms"||/_ms$/.test(String(e.key??""))||e.key==="predelay"?"time":"linear"}function Ll(e){let t=Number(e);return t>0&&Number.isFinite(t)?Math.log1p(t/.03):0}function Hm(e,t,n,a=n/6){let o=e.some(u=>u===null),i=Math.max(0,n-(o?a:0)),s=e.reduce((u,p,f)=>p===null?u:u+Ll(t[f]),0),l=s>0?i/s:0,c=e.map(u=>u===null?0:Math.min(i,Ll(u)*l));if(o){let u=c.reduce((f,m)=>f+m,0),p=e.indexOf(null);c[p]=Math.max(a,n-u)}let d=[0];for(let u of c)d.push(Math.round((d[d.length-1]+u)*100)/100);return o&&(d[d.length-1]=n),d}function jm(e){let t=Math.max(1,e.clientWidth||0),n=Math.max(1,e.clientHeight||0),a=e.ownerDocument.defaultView?.devicePixelRatio||1,o=Math.max(1,Math.floor(t*a)),i=Math.max(1,Math.floor(n*a));(e.width!==o||e.height!==i)&&(e.width=o,e.height=i);let s=e.getContext("2d");return s?.setTransform(a,0,0,a,0,0),{ctx:s,w:t,h:n}}function Ut(e){return Math.max(0,Math.min(1,e))}function rs(e,t){let{ctx:n,w:a,h:o}=jm(e);if(!n)return;n.clearRect(0,0,a,o);let i=$m(e);if(t.paint==="swatch"){let c=we(e,"accent"),d=we(e,"rhythm.step-cell-on");e.dataset.ncAccent=c,e.dataset.ncStep=d,n.fillStyle=c,n.fillRect(0,0,a/2,o),n.fillStyle=d,n.fillRect(a/2,0,a/2,o);return}if(t.paint==="filter"&&typeof t.hz=="number"){Um(n,a,o,t,e,i);return}if(t.paint==="filter"){let c=t.mode??"lp",d=we(e,Pd(c)),u=we(e,"divider"),p=Ut(t.cutoff??.5),f=.08+(1-Ut(t.resonance??.2))*.22;n.strokeStyle=u,n.beginPath(),n.moveTo(0,o*.72),n.lineTo(a,o*.72),n.stroke(),n.beginPath();for(let m=0;m<=a;m++){let g=m/Math.max(1,a),b=0;c==="lp"?b=g<p?1:Math.max(0,1-(g-p)/f):c==="hp"?b=g>p?1:Math.max(0,1-(p-g)/f):b=Math.max(0,1-Math.abs(g-p)/f);let h=o*.78-b*o*.62;m===0?n.moveTo(m,h):n.lineTo(m,h)}n.strokeStyle=d,n.stroke(),n.fillStyle=we(e,"text-sub"),n.font=i,n.fillText(c.toUpperCase(),0,o),e.dataset.ncAccent=d;return}if(t.paint==="envelope"){n.strokeStyle=we(e,"accent");let c=Math.max(0,t.attack??0),d=Math.max(0,t.decay??.4),[u,p,f]=Hm([c,d],t.max??[1,4],a),m=2,g=o-1;n.beginPath(),n.moveTo(u,g),n.lineTo(p,m);let b=Math.max(1,Math.ceil(f-p));for(let h=1;h<=b;h++){let y=h/b;n.lineTo(p+(f-p)*y,g-(g-m)*Math.exp(-4.6*y)*(1-y*.01))}n.lineTo(f,g),n.lineTo(a,g),n.stroke(),e.dataset.ncAccent=n.strokeStyle;return}if(t.paint==="waveform"){let c=Array.isArray(t.peaks)?t.peaks:[],[d,u]=Array.isArray(t.region)?t.region:[0,1],p=we(e,"accent"),f=we(e,"text-sub"),m=o/2;n.fillStyle=we(e,"accent-soft"),n.fillRect(Ut(d)*a,0,(Ut(u)-Ut(d))*a,o),n.strokeStyle=we(e,"divider"),n.beginPath(),n.moveTo(0,m),n.lineTo(a,m),n.stroke();let g=Math.floor(c.length/2);for(let b=0;b<g;b++){let h=(b+.5)/g*a,y=Math.max(-1,Math.min(1,c[b*2]??0)),k=Math.max(-1,Math.min(1,c[b*2+1]??0)),v=(b+.5)/g;n.strokeStyle=v>=d&&v<=u?p:f,n.beginPath(),n.moveTo(h,m-k*(m-1)),n.lineTo(h,m-y*(m-1)+.5),n.stroke()}n.strokeStyle=p;for(let b of[d,u,...Array.isArray(t.markers)?t.markers:[]]){let h=Math.round(Ut(b)*(a-1))+.5;n.beginPath(),n.moveTo(h,0),n.lineTo(h,o),n.stroke()}typeof t.position=="number"&&t.position>=0&&(n.fillStyle=we(e,"text"),n.fillRect(Math.round(Ut(t.position)*(a-1)),0,1,o)),g||(n.fillStyle=f,n.font=i,n.fillText(t.empty??"Empty",0,m+4)),e.dataset.ncAccent=p;return}if(t.paint==="meter"){let c=Ut(t.level??0);n.fillStyle=we(e,"divider"),n.fillRect(0,o*.4,a,o*.2),n.fillStyle=we(e,"accent"),n.fillRect(0,o*.4,a*c,o*.2),e.dataset.ncAccent=n.fillStyle;return}let s=Math.max(1,t.steps??16),l=((t.step??0)%s+s)%s;n.fillStyle=we(e,"rhythm.step-cell-off"),n.fillRect(0,o*.45,a,o*.1),n.fillStyle=we(e,"rhythm.playhead"),n.fillRect(l/s*a,o*.3,Math.max(1,a/s),o*.4),e.dataset.ncAccent=we(e,"accent")}var ma=20,ar=2e4,$i=24,Cl=-60;function Wm(e,t,n,a,o=48e3){let i=2*Math.PI*Math.min(t,o*.49)/o,s=Math.cos(i),l=Math.sin(i)/(2*n),c,d,u;e==="hp"?[c,d,u]=[(1+s)/2,-(1+s),(1+s)/2]:e==="bp"?[c,d,u]=[l,0,-l]:[c,d,u]=[(1-s)/2,1-s,(1-s)/2];let p=1+l,f=-2*s,m=1-l,g=2*Math.PI*a/o,b=(v,A,S)=>v+A*Math.cos(g)+S*Math.cos(2*g),h=(v,A)=>-(v*Math.sin(g)+A*Math.sin(2*g)),y=Math.hypot(b(c,d,u),h(d,u)),k=Math.hypot(b(p,f,m),h(f,m));return k>0?y/k:0}function Ua(e,t){return Math.log(Math.max(ma,Math.min(ar,e))/ma)/Math.log(ar/ma)*t}function Fl(e,t,n){let a=Math.max(Cl,Math.min($i,e));return t+($i-a)/($i-Cl)*(n-t)}function Um(e,t,n,a,o,i){let s=a.mode??"lp",l=we(o,a.accent?"accent":Pd(s)),c=we(o,"divider"),d=we(o,"text-sub"),u=Number.parseFloat(String(i).match(/(\d+(?:\.\d+)?)px/)?.[1]??"10"),p=1,f=Math.max(p+4,n-u-3),m=a.q??Math.SQRT1_2,g=Array.isArray(a.swing)&&!a.open?a.swing:null,b=(v,A)=>a.open?1:a.gain?a.gain(v,A):Wm(s,A,m,v,a.sampleRate),h=(v,A)=>Fl(20*Math.log10(Math.max(1e-5,b(v,A))),p,f),y=Math.round(Fl(0,p,f))+.5;e.strokeStyle=c,e.lineWidth=1,e.beginPath(),e.moveTo(0,y),e.lineTo(t,y),e.stroke();let k=v=>{e.beginPath();for(let A=0;A<=t;A++){let S=h(ma*(ar/ma)**(A/Math.max(1,t)),v);A===0?e.moveTo(A,S):e.lineTo(A,S)}e.stroke()};if(e.strokeStyle=l,g&&e.setLineDash?.([3,3]),k(a.hz),e.setLineDash?.([]),g){let v=a.live?.()??a.hz;e.lineWidth=1.5,k(v),e.lineWidth=1;let A=Ua(Math.min(g[0],g[1]),t),S=Ua(Math.max(g[0],g[1]),t);e.fillStyle=d,e.fillRect(A,f+1,Math.max(1,S-A),1.5);let x=Ua(v,t),w=h(v,v);e.fillStyle=we(o,"accent-faint"),e.beginPath(),e.arc(x,w,6,0,2*Math.PI),e.fill(),e.fillStyle=l,e.beginPath(),e.arc(x,w,3,0,2*Math.PI),e.fill(),o.dataset.ncFilterNow=String(Math.round(v))}else delete o.dataset.ncFilterNow;if(!a.open&&!g){let v=Math.round(Ua(a.hz,t))+.5;e.strokeStyle=d,e.setLineDash?.([2,3]),e.beginPath(),e.moveTo(v,p),e.lineTo(v,f),e.stroke(),e.setLineDash?.([])}e.fillStyle=d,e.font=i,e.textAlign="left",e.fillText("20 Hz",0,n-1),e.textAlign="right",e.fillText("20 kHz",t,n-1),e.textAlign="left",o.dataset.ncAccent=l,o.dataset.ncFilterHz=String(Math.round(a.hz))}function Vt(e,t){let n=e.ownerDocument,a=n.createElement("span");a.style.position="absolute",a.style.color=`var(--nc-ui-${t})`,e.append(a);let o=n.defaultView.getComputedStyle(a).color;return a.remove(),o}function Vm(e){let t=e.ownerDocument,n=t.createElement("span");n.style.fontFamily="var(--nc-ui-font-ui)",n.style.fontSize="var(--nc-ui-label-size)",n.style.fontWeight="var(--nc-ui-label-weight)",e.append(n);let a=t.defaultView.getComputedStyle(n).font;return n.remove(),a}var bn=20,Fa=2e4,ss=Math.log(Fa/bn),or=32,Gm=250,Km=-100,Ym=1200,Xm=4.5,Nl=-6,dn=-96,Qm=48,zl=[100,1e3,1e4],Zm=[6,12];function On(e,t){return Math.log(Math.max(bn,Math.min(Fa,e))/bn)/ss*t}function ao(e,t){return bn*Math.exp(Math.max(0,Math.min(t,e))/Math.max(1,t)*ss)}function Qt(e,t,n,a){let o=t/2-a;return t/2-Math.max(-n,Math.min(n,e))/n*o}function Ud(e){return e>=1e3?`${(e/1e3).toFixed(e>=1e4?0:1)} kHz`:`${Math.round(e)} Hz`}var Vd=e=>`${e>0?"+":e<0?"−":""}${Math.abs(Math.round(e*10)/10)} dB`;function Jm(e,t,n,a){let o=n?3:1,i=c=>({db:Math.max(-a,Math.min(a,e.db+c*o))}),s=c=>({hz:Math.max(e.minHz??bn,Math.min(e.maxHz??Fa,e.hz*2**(c*o/6)))}),l=c=>({q:Math.max(e.minQ??.1,Math.min(e.maxQ??20,e.q*1.25**(c*o)))});switch(t){case"ArrowUp":return i(1);case"ArrowDown":return i(-1);case"ArrowRight":return e.moveHz?s(1):i(1);case"ArrowLeft":return e.moveHz?s(-1):i(-1);case"PageUp":return e.moveQ?l(1):null;case"PageDown":return e.moveQ?l(-1):null;case"Delete":case"Backspace":case"Home":return"reset";default:return null}}function ls(e){return e.kind==="lowshelf"||e.kind==="highshelf"?.5:1}var eg=60;function tg(e,t,n,a){let o=a?.25:1,i=t*2**(-n*o/eg);return{q:Math.max(e.minQ??.1,Math.min(e.maxQ??20,i))}}function ng(e,t,n,a,o,i,s,l,c){let d=c?.25:1,u={},p=Math.max(1,i/2-l);if(u.db=Math.max(-s,Math.min(s,t.db-a*d/p*s/ls(e))),e.moveHz){let f=t.hz*Math.exp(n*d/Math.max(1,o)*ss);u.hz=Math.max(e.minHz??bn,Math.min(e.maxHz??Fa,f))}return u}function ag(e,t,n,a,o){let i=Math.max(0,n.left)+1,s=Math.min(n.right,o)-1,l=Math.min(t.width*3+a*2,s-i),c=Math.max(i,Math.min(e.left,s-l));return{left:Math.round(c-t.left),top:Math.round(e.top-t.top),width:Math.round(l)}}var Ae=new WeakMap;function og(e,t){let n=document.createElement("div");n.className="nc-eq",n.dataset.ncId=e.id,n.dataset.ncEq="",n.setAttribute("role","group");let a=document.createElement("div");a.className="nc-eq-plot";let o=document.createElement("canvas");o.className="nc-eq-spectrum",o.setAttribute("aria-hidden","true");let i=document.createElement("canvas");i.className="nc-eq-curve",i.setAttribute("aria-hidden","true");let s=document.createElement("span");s.className="nc-eq-tip",s.setAttribute("aria-hidden","true"),s.hidden=!0,a.append(o,i);for(let c of e.bands)a.append(ig(n,c,t));a.append(s),a.addEventListener("click",c=>{if(!Qd(n)||c.button>0)return;let d=Xd(n)?.querySelector("[data-nc-max-toggle]");d instanceof HTMLElement&&d.click()}),n.append(a);let l=document.createElement("i");return l.className="nc-token-probe",l.dataset.ncProbe="",n.append(l),Ae.set(n,{control:e,cache:null,spec:null,active:null}),Gd(n,e),n}function cs(e,t){return[...e.querySelectorAll(".nc-eq-node")].find(n=>n.dataset.band===t)??null}function ig(e,t,n){let a=document.createElement("div");a.className="nc-eq-node",a.tabIndex=0,a.dataset.band=t.id,a.setAttribute("role","slider"),a.setAttribute("aria-orientation","vertical");let o=()=>{let d=n(e);return d?.type==="eqGraph"?d:null},i=()=>o()?.bands.find(d=>d.id===t.id)??null,s=null;a.addEventListener("pointerdown",d=>{if(d.button!==0)return;let u=i();if(!u)return;d.preventDefault(),a.focus({preventScroll:!0}),a.setPointerCapture?.(d.pointerId);let p=d.ctrlKey&&u.moveQ===!0;s={id:d.pointerId,x:d.clientX,y:d.clientY,start:{hz:u.hz,db:u.db,q:u.q},q:p},a.dataset.drag=p?"q":"true",Gt(e,t.id),Mi(e,t.id)}),a.addEventListener("pointermove",d=>{if(!s||d.pointerId!==s.id)return;let u=o(),p=i(),f=Ae.get(e);if(!u||!p)return;if(s.q)return u.onBand(p.id,tg(p,s.start.q,d.clientY-s.y,d.shiftKey));if(!f?.box)return;let{w:m,h:g,pad:b}=f.box;u.onBand(p.id,ng(p,s.start,d.clientX-s.x,d.clientY-s.y,m,g,u.range??18,b,d.shiftKey))});let l=d=>{!s||d.pointerId!==s.id||(s=null,delete a.dataset.drag,e.ownerDocument.activeElement!==a&&!a.matches(":hover")&&Gt(e,null))};a.addEventListener("pointerup",l),a.addEventListener("pointercancel",l),a.addEventListener("contextmenu",d=>d.preventDefault()),a.addEventListener("dblclick",d=>{d.preventDefault(),o()?.onReset?.(t.id)}),a.addEventListener("keydown",d=>{let u=o(),p=i();if(!u||!p)return;let f=Jm(p,d.key,d.shiftKey,u.range??18);f&&(d.preventDefault(),f==="reset"?u.onReset?.(p.id):u.onBand(p.id,f),Gt(e,p.id))});let c=null;return a.addEventListener("wheel",d=>{let u=o(),p=i();if(!u||!p?.moveQ)return;d.preventDefault();let f=d.timeStamp;(!c||f-c.t>400)&&(c={q:p.q,t:f});let m=d.deltaMode===1?d.deltaY*16:d.deltaMode===2?d.deltaY*400:d.deltaY;c.q=Math.max(p.minQ??.1,Math.min(p.maxQ??20,c.q*2**(-m/240))),c.t=f,u.onBand(p.id,{q:c.q}),Gt(e,p.id)},{passive:!1}),a.addEventListener("pointerenter",()=>Gt(e,t.id)),a.addEventListener("focus",()=>{Gt(e,t.id),Mi(e,t.id)}),a.addEventListener("pointerleave",()=>{!s&&e.ownerDocument.activeElement!==a&&Gt(e,null)}),a.addEventListener("blur",()=>{s||Gt(e,null),Ae.get(e)?.linkedBand===t.id&&Mi(e,null)}),a}function Mi(e,t){let n=Ae.get(e);if(!n)return;for(let s of n.linked??[])delete s.dataset.ncEqLinked,s.style.removeProperty("--nc-eq-tone");n.linked=[],n.linkedBand=t;let a=t?n.control.bands.find(s=>s.id===t):null;if(!a?.targets?.length)return;let o=e.ownerDocument,i=cs(e,t)?.dataset.tone;for(let s of a.targets){let l=o.getElementById(s),c=l?.closest("[data-nc-slider], .nc-ctl")??l?.parentElement;!(c instanceof HTMLElement)||n.linked.includes(c)||(c.dataset.ncEqLinked="",i&&c.style.setProperty("--nc-eq-tone",`var(--nc-ui-eq-band-${i})`),n.linked.push(c))}}function Gt(e,t){let n=Ae.get(e);if(!n)return;let a=n.active!==t;n.active=t,a?Kn(e):ds(e)}function ds(e){let t=Ae.get(e),n=e.querySelector(".nc-eq-tip");if(!t||!(n instanceof HTMLElement))return;let a=t.active?t.control.bands.find(b=>b.id===t.active):null;for(let b of e.querySelectorAll(".nc-eq-node"))b instanceof HTMLElement&&(a&&b.dataset.band===a.id?b.dataset.active="true":delete b.dataset.active);if(!a||!t.box){n.hidden=!0;return}let o=[Ud(a.hz),Vd(a.db)];a.kind==="peak"?o.push(`Q ${a.q.toFixed(1)}`):o.push(a.kind==="lowshelf"?"shelf below":"shelf above");let i=n.ownerDocument.createElement("span");i.className="nc-eq-tip-name",i.textContent=a.label,n.replaceChildren(i,...o.map(b=>{let h=n.ownerDocument.createElement("span");return h.textContent=b,h})),n.dataset.tone=String(us(t.control,a)),n.hidden=!1;let{w:s,h:l,pad:c}=t.box,d=On(a.hz,s),u=Qt(a.db*ls(a),l,t.control.range??18,c),p=n.offsetWidth,f=n.offsetHeight,m=Math.max(0,Math.min(s-p,d-p/2)),g=u-f-c*1.5>=0?u-f-c*1.5:Math.min(l-f,u+c*1.5);n.style.left=`${Math.round(m)}px`,n.style.top=`${Math.round(g)}px`}var Dl={low:1,mid:2,high:3,lowmid:4,highmid:5};function us(e,t){return t&&Dl[t.id]?Dl[t.id]:Math.max(0,e.bands.indexOf(t))%5+1}function Gd(e,t){let n=Ae.get(e);if(!n)return;n.control=t,e.setAttribute("aria-label",t.label??"EQ curve"),t.help?e.setAttribute("data-nc-help",t.help):e.removeAttribute("data-nc-help"),e.dataset.on=t.on===!1?"false":"true",ps(e);let a=t.range??18;t.bands.forEach(o=>{let i=cs(e,o.id);i instanceof HTMLElement&&(i.dataset.tone=String(us(t,o)),i.dataset.kind=o.kind,i.setAttribute("aria-label",`${o.label} band`),i.setAttribute("aria-valuemin",String(-a)),i.setAttribute("aria-valuemax",String(a)),i.setAttribute("aria-valuenow",String(o.db)),i.setAttribute("aria-valuetext",o.valueText??`${Vd(o.db)}, ${Ud(o.hz)}`),i.setAttribute("aria-keyshortcuts",o.moveQ?"ArrowUp ArrowDown ArrowLeft ArrowRight PageUp PageDown Delete":"ArrowUp ArrowDown Delete"),o.help?i.setAttribute("data-nc-help",o.help):i.removeAttribute("data-nc-help"))}),Kn(e),pg(e)}function Kd(e){let t=Math.max(1,e.clientWidth||0),n=Math.max(1,e.clientHeight||0),a=e.ownerDocument.defaultView?.devicePixelRatio||1,o=Math.max(1,Math.round(t*a)),i=Math.max(1,Math.round(n*a));(e.width!==o||e.height!==i)&&(e.width=o,e.height=i);let s=e.getContext("2d");return s?.setTransform(a,0,0,a,0,0),{ctx:s,w:t,h:n}}function Yd(e){return{curve:Vt(e,"eq-curve"),fill:Vt(e,"eq-fill"),quiet:Vt(e,"text-sub"),grid:Vt(e,"eq-grid"),zero:Vt(e,"divider"),label:Vt(e,"text-sub"),spectrum:Vt(e,"eq-spectrum"),bands:[1,2,3,4,5].map(t=>Vt(e,`eq-band-${t}`))}}function rg(e,t){return`${t}|${e.sampleRate??""}|${e.bands.map(n=>`${n.id}:${n.hz}:${n.db}:${n.q}`).join(",")}`}function Kn(e){Ae.has(e)&&ps(e);let t=Ae.get(e),n=e.querySelector(".nc-eq-curve");if(!t||!(n instanceof HTMLCanvasElement)||!e.isConnected)return;let a=t.control,{ctx:o,w:i,h:s}=Kd(n);if(!o)return;let l=Math.max(8,Math.round(s*.06)),c=a.range??18;t.box={w:i,h:s,pad:l},t.colours=Yd(e);let d=t.colours,u=rg(a,i);if(!t.cache||t.cache.key!==u){let A=Math.max(64,Math.ceil(i)+1),S=new Float64Array(A);for(let w=0;w<A;w++)S[w]=ao(w/(A-1)*i,i);let x=null;try{x=typeof a.response=="function"?a.response(S):null}catch{x=null}t.cache={key:u,freqs:S,total:x?.total??new Float64Array(A),bands:x?.bands??[]}}o.clearRect(0,0,i,s);let p=Vm(e),f=a.on!==!1;sg(o,i,s,c,l,d,p);let{freqs:m,total:g,bands:b}=t.cache,h=Array.from(m,A=>On(A,i)),y=Qt(0,s,c,l);b.forEach((A,S)=>{if(!A||!A.some(M=>Math.abs(M)>.05))return;let x=f?d.bands[us(a,a.bands[S])-1]:d.quiet,w=Array.from(A,M=>Qt(M,s,c,l));o.save(),t.active&&a.bands[S]?.id===t.active&&(o.globalAlpha=.14,o.fillStyle=x,Bl(o,h,w,y)),o.globalAlpha=f?.75:.4,o.strokeStyle=x,o.lineWidth=.75,Ai(o,h,w),o.restore()});let k=Array.from(g,A=>Qt(A,s,c,l)),v=f?d.curve:d.quiet;o.save(),o.fillStyle=f?d.fill:d.quiet,o.globalAlpha=f?.2:.08,Bl(o,h,k,y),o.restore(),o.save(),o.strokeStyle=f?d.fill:v,o.lineJoin="round",o.lineCap="round",f&&(o.globalAlpha=.16,o.lineWidth=4,Ai(o,h,k)),o.globalAlpha=1,o.strokeStyle=v,o.lineWidth=1.25,Ai(o,h,k),o.restore(),cg(e),ds(e)}function sg(e,t,n,a,o,i,s){e.save(),e.lineWidth=1;for(let c=10;c<=1e4;c*=10)for(let d=1;d<=9;d++){let u=c*d;if(u<bn||u>Fa)continue;let p=Math.round(On(u,t))+.5;e.globalAlpha=zl.includes(u)?.9:.35,e.strokeStyle=i.grid,e.beginPath(),e.moveTo(p,0),e.lineTo(p,n),e.stroke()}for(let c of Zm)if(!(c>a))for(let d of[1,-1]){let u=Math.round(Qt(c*d,n,a,o))+.5;e.globalAlpha=c===12?.75:.4,e.strokeStyle=i.grid,e.beginPath(),e.moveTo(0,u),e.lineTo(t,u),e.stroke()}e.globalAlpha=1,e.strokeStyle=i.zero;let l=Math.round(Qt(0,n,a,o))+.5;e.beginPath(),e.moveTo(0,l),e.lineTo(t,l),e.stroke(),e.font=s,e.fillStyle=i.label,e.globalAlpha=.9,e.textBaseline="bottom",e.textAlign="left";for(let c of zl){let d=c>=1e3?`${c/1e3}k`:String(c),u=e.measureText(d).width,p=On(c,t)+3;e.fillText(d,p+u+2>t?On(c,t)-u-3:p,n-2)}e.textBaseline="bottom",e.textAlign="right";for(let c of[12,0,-12]){if(Math.abs(c)>a)continue;let d=Qt(c,n,a,o);e.fillText(c>0?`+${c}`:c<0?`−${-c}`:"0",t-3,Math.round(d)-1)}e.restore()}function wo(e,t,n){e.moveTo(t[0],n[0]);for(let a=1;a<t.length-1;a++){let o=(t[a]+t[a+1])/2,i=(n[a]+n[a+1])/2;e.quadraticCurveTo(t[a],n[a],o,i)}e.lineTo(t[t.length-1],n[n.length-1])}function Ai(e,t,n){e.beginPath(),wo(e,t,n),e.stroke()}function Bl(e,t,n,a){e.beginPath(),wo(e,t,n),e.lineTo(t[t.length-1],a),e.lineTo(t[0],a),e.closePath(),e.fill()}function Xd(e){return e.closest("[data-nc-maxable]")}function lg(e){let t=e.ownerDocument?.defaultView;try{return!!t?.matchMedia?.("(hover: hover) and (pointer: fine)").matches}catch{return!1}}function Qd(e){let t=Xd(e);return!!t&&!t.hasAttribute("data-nc-max")&&!lg(e)}function ps(e){let t=Qd(e);t?e.dataset.locked="":delete e.dataset.locked;for(let n of e.querySelectorAll(".nc-eq-node"))n instanceof HTMLElement&&(n.setAttribute("tabindex",t?"-1":"0"),t?n.setAttribute("aria-hidden","true"):n.removeAttribute("aria-hidden"));if(t){let n=Ae.get(e);n?.active&&(n.active=null,ds(e))}return t}function cg(e){ps(e);let t=Ae.get(e);if(!t?.box)return;let{w:n,h:a,pad:o}=t.box,i=t.control.range??18;for(let s of t.control.bands){let l=cs(e,s.id);l instanceof HTMLElement&&(l.style.left=`${On(s.hz,n).toFixed(1)}px`,l.style.top=`${Qt(s.db*ls(s),a,i,o).toFixed(1)}px`)}}function dg(e,t,n,a){let o=a/2/n,i=new Float32Array(e),s=new Float32Array(e),l=new Float32Array(e);for(let c=0;c<e;c++){let d=(c-.5)/(e-1)*t,u=(c+.5)/(e-1)*t,p=ao(d,t),f=ao(u,t),m=ao(c/(e-1)*t,t);i[c]=Math.min(n-1,p/o),s[c]=Math.min(n-1,f/o),l[c]=Xm*Math.log2(m/1e3)}return{lo:i,hi:s,tilt:l}}function ug(e,t,n){let a=Math.floor(t),o=Math.ceil(n);if(o-a<=1){let s=t-a,l=e[a]??-1/0,c=e[Math.min(e.length-1,a+1)]??l;return l+(c-l)*s}let i=-1/0;for(let s=a;s<=o&&s<e.length;s++)e[s]>i&&(i=e[s]);return i}function pg(e){let t=Ae.get(e);if(t){if(!t.control.spectrum){Jd(e);return}if(!t.spec){t.spec={analyser:null,buf:null,disp:null,map:null,raf:0,timer:0,last:0,loud:0,visible:!1,io:null};let n=e.ownerDocument.defaultView?.IntersectionObserver;n?(t.spec.io=new n(a=>{let o=Ae.get(e)?.spec;o&&(o.visible=a.some(i=>i.isIntersecting),ir(e))}),t.spec.io.observe(e)):t.spec.visible=!0}ir(e)}}function ir(e){let t=Ae.get(e),n=t?.spec;if(!n)return;let a=e.ownerDocument;if(!(e.isConnected&&n.visible&&a.visibilityState!=="hidden"&&t.control.spectrum)){Zd(e);return}if(!n.analyser){if(n.source=t.control.spectrum,n.analyser=n.source.open?.()??null,!n.analyser)return;n.buf=new Float32Array(n.analyser.frequencyBinCount),n.loud=rr(e),n.onVis||(n.onVis=()=>ir(e),a.addEventListener("visibilitychange",n.onVis))}!n.raf&&!n.timer&&sr(e,!1)}function rr(e){return e.ownerDocument.defaultView?.performance?.now()??Date.now()}function sr(e,t){let n=Ae.get(e)?.spec,a=e.ownerDocument.defaultView;!n||!a||(t?n.timer=a.setTimeout(()=>(n.timer=0,Ei(e,rr(e))),Gm):typeof a.requestAnimationFrame=="function"?n.raf=a.requestAnimationFrame(o=>(n.raf=0,Ei(e,o))):n.timer=a.setTimeout(()=>(n.timer=0,Ei(e,rr(e))),or))}function Zd(e){let t=Ae.get(e)?.spec;if(!t)return;let n=e.ownerDocument.defaultView;t.raf&&n?.cancelAnimationFrame?.(t.raf),t.timer&&n?.clearTimeout(t.timer),t.raf=0,t.timer=0,t.analyser&&(t.source?.close?.(),t.analyser=null,t.source=null),t.disp&&t.disp.fill(-1/0);let a=e.querySelector(".nc-eq-spectrum");a instanceof HTMLCanvasElement&&a.getContext("2d")?.clearRect(0,0,a.width,a.height)}function Jd(e){let t=Ae.get(e)?.spec;if(!t)return;Zd(e),t.io?.disconnect(),t.onVis&&e.ownerDocument.removeEventListener("visibilitychange",t.onVis);let n=Ae.get(e);n&&(n.spec=null)}function Ei(e,t){let n=Ae.get(e),a=n?.spec;if(!n||!a)return;if(!e.isConnected){Jd(e);return}if(!a.analyser)return;if(t-a.last<or-4&&!a.idle){sr(e,!1);return}let o=a.last?Math.min(.25,(t-a.last)/1e3):or/1e3;a.last=t;let i=e.querySelector(".nc-eq-spectrum");if(!(i instanceof HTMLCanvasElement))return;let{ctx:s,w:l,h:c}=Kd(i);if(!s)return;let d=Math.max(16,Math.round(l/2)),u=a.analyser.context?.sampleRate??n.control.sampleRate??48e3;(!a.map||a.map.cols!==d||a.map.w!==l||a.map.sr!==u)&&(a.map={cols:d,w:l,sr:u,...dg(d,l,a.buf.length,u)},a.disp=new Float32Array(d).fill(-1/0)),a.analyser.getFloatFrequencyData(a.buf);let p=-1/0,f=Qm*o,{lo:m,hi:g,tilt:b}=a.map;for(let y=0;y<d;y++){let k=ug(a.buf,m[y],g[y]);k>p&&(p=k);let v=k+b[y],A=a.disp[y]-f;a.disp[y]=v>A?v:A}p>Km&&(a.loud=t);let h=t-a.loud>Ym;s.clearRect(0,0,l,c),(!h||a.disp.some(y=>y>dn))&&hg(s,l,c,a.disp,n.colours??Yd(e)),a.idle=h&&!a.disp.some(y=>y>dn),sr(e,a.idle)}function hg(e,t,n,a,o){let i=a.length,s=new Array(i),l=new Array(i),c=d=>{let u=a[Math.max(0,Math.min(i-1,d))];return Number.isFinite(u)?u:dn};for(let d=0;d<i;d++){let u=c(d)*.36+(c(d-1)+c(d+1))*.22+(c(d-2)+c(d+2))*.1,p=(Math.max(dn,Math.min(Nl,Number.isFinite(u)?u:dn))-dn)/(Nl-dn);s[d]=d/(i-1)*t,l[d]=n-p*n}e.save(),e.fillStyle=o.spectrum,e.globalAlpha=.13,e.beginPath(),wo(e,s,l),e.lineTo(t,n),e.lineTo(0,n),e.closePath(),e.fill(),e.globalAlpha=.32,e.strokeStyle=o.spectrum,e.lineWidth=1,e.beginPath(),wo(e,s,l),e.stroke(),e.restore()}var et=new WeakMap,fg=450,mg=6,gg=33,Si=24,bg="http://www.w3.org/2000/svg";function yg(e,t){let n=1-e/Math.max(1,t);return Math.round(Math.max(0,Math.min(1,n))*100)/100}function vg(e,t){for(let n=0;n<t.length;n++)if(e<t[n])return n;return t.length-1}function wg(e,t,n,a,o){let i=e.slice();if(t===a)return i[a]=o,i;let s=t<a?1:-1;for(let l=t;l!==a+s;l+=s){let c=(l-t)/(a-t);i[l]=Math.round((n+(o-n)*c)*100)/100}return i}function kg(e,t){let n=e.steps[t],a=(e.shapes??[]).find(i=>i.value===n.shape),o=e.played!==void 0&&t>=e.played?", not playing":"";return`Step ${t+1} of ${e.steps.length}: ${Math.round(n.level*100)}%${a?`, ${a.label}`:""}${o}`}function un(e,t){let n=document.createElementNS(bg,e);for(let[a,o]of Object.entries(t))n.setAttribute(a,String(o));return n}function eu(e){let t=un("svg",{class:"nc-lsteps-ico",viewBox:"0 0 20 10","aria-hidden":"true",focusable:"false"});return t.append(un("path",{d:e})),t}function xg(e,t){let n=document.createElement("div");n.className="nc-lsteps",n.dataset.ncId=e.id,n.dataset.ncLsteps="",n.setAttribute("role","group");let a=document.createElement("div");a.className="nc-lsteps-plot",a.tabIndex=0,a.setAttribute("role","slider"),a.setAttribute("aria-orientation","vertical"),a.setAttribute("aria-valuemin","0"),a.setAttribute("aria-valuemax","100"),a.setAttribute("aria-keyshortcuts","ArrowLeft ArrowRight ArrowUp ArrowDown PageUp PageDown Enter");let o=document.createElement("div");o.className="nc-lsteps-axis",o.setAttribute("aria-hidden","true");let i=document.createElement("div");i.className="nc-lsteps-shapes",i.setAttribute("role","tablist");let s=document.createElement("div");s.className="nc-lsteps-pick",s.setAttribute("role","menu"),s.hidden=!0,n.append(a,o,i,s);let l=document.createElement("i");l.className="nc-token-probe",l.dataset.ncProbe="",n.append(l);let c={control:e,lookup:t,focus:0,drag:null,timer:0,loop:0,last:-2,lastLocked:null,count:-1,shapeKey:"",outside:null};return et.set(n,c),Mg(n,a),Ag(n,s),tu(n,e),n}function rt(e){let t=et.get(e),n=t?.lookup?.(e);return n?.type==="levelSteps"?n:t?.control}function $g(e){return[...e.querySelectorAll(".nc-lsteps-step")].map(t=>t.getBoundingClientRect().right)}function Ti(e,t){let n=(e.querySelector(".nc-lsteps-step")??e).getBoundingClientRect(),a=$g(e);return{i:vg(t.clientX,a),level:yg(t.clientY-n.top,n.height)}}function Mg(e,t){let n=et.get(e),a=()=>{n.timer&&(clearTimeout(n.timer),n.timer=0)};t.addEventListener("pointerdown",i=>{let s=rt(e);if(!s||i.button>0||!s.steps.length)return;i.preventDefault(),ko(e),t.setPointerCapture?.(i.pointerId);let l=Ti(t,i),c=s.steps.map(d=>d.level);n.drag={id:i.pointerId,x:i.clientX,y:i.clientY,start:c,levels:c,i:l.i,level:l.level,moved:!1,long:!1},n.focus=l.i,ql(e,l.i,l.level,l.i,l.level,!1),a(),n.timer=setTimeout(()=>{n.timer=0;let d=n.drag;!d||d.moved||(d.long=!0,rt(e)?.onLevels(d.start.slice(),!0),Li(e,d.i))},fg)}),t.addEventListener("pointermove",i=>{let s=n.drag;if(!s||s.id!==i.pointerId||s.long||!s.moved&&Math.hypot(i.clientX-s.x,i.clientY-s.y)<mg)return;s.moved=!0,a();let l=Ti(t,i);ql(e,s.i,s.level,l.i,l.level,!1),s.i=l.i,s.level=l.level});let o=i=>{let s=n.drag;!s||s.id!==i.pointerId||(a(),n.drag=null,t.releasePointerCapture?.(i.pointerId),s.long||rt(e)?.onLevels(s.levels.slice(),!0),lr(e,-1))};t.addEventListener("pointerup",o),t.addEventListener("pointercancel",i=>{let s=n.drag;!s||s.id!==i.pointerId||(a(),n.drag=null,s.long||rt(e)?.onLevels(s.start.slice(),!0),lr(e,-1))}),t.addEventListener("contextmenu",i=>{rt(e)?.onShape&&(i.preventDefault(),Li(e,Ti(t,i).i))}),t.addEventListener("keydown",i=>{let s=rt(e);if(!s||!s.steps.length)return;let l=s.steps.length,c=Math.min(n.focus,l-1),d=s.steps[c].level,u=p=>{let f=s.steps.map(m=>m.level);f[c]=Math.round(Math.max(0,Math.min(1,p))*100)/100,s.onLevels(f,!0)};switch(i.key){case"ArrowLeft":n.focus=(c-1+l)%l;break;case"ArrowRight":n.focus=(c+1)%l;break;case"ArrowUp":u(d+(i.shiftKey?.01:.05));break;case"ArrowDown":u(d-(i.shiftKey?.01:.05));break;case"PageUp":u(d+.25);break;case"PageDown":u(d-.25);break;case"Home":u(1);break;case"End":u(0);break;case"Enter":case" ":if(!s.onShape)return;Li(e,c);break;default:return}i.preventDefault(),cr(e)}),t.addEventListener("focus",()=>cr(e)),t.addEventListener("blur",()=>{for(let i of t.querySelectorAll("[data-focus]"))i.removeAttribute("data-focus")})}function ql(e,t,n,a,o,i){let s=et.get(e).drag;s&&(s.levels=wg(s.levels,t,n,a,o),lr(e,a,s.levels[a]),rt(e)?.onLevels(s.levels.slice(),i))}function lr(e,t,n){for(let a of e.querySelectorAll(".nc-lsteps-step"))Number(a.dataset.i)===t?(a.dataset.dragging="true",a.dataset.level=`${Math.round(n*100)}%`):a.removeAttribute("data-dragging")}function cr(e){let t=et.get(e),n=e.querySelector(".nc-lsteps-plot"),a=rt(e);if(!n||!a)return;for(let i of n.querySelectorAll(".nc-lsteps-step"))Number(i.dataset.i)===t.focus?i.dataset.focus="true":i.removeAttribute("data-focus");let o=Math.min(t.focus,a.steps.length-1);n.setAttribute("aria-valuenow",String(Math.round((a.steps[o]?.level??0)*100))),n.setAttribute("aria-valuetext",kg(a,o))}function Ag(e,t){t.addEventListener("keydown",n=>{if(n.key==="Escape"){n.preventDefault(),ko(e,!0);return}let a=[...t.querySelectorAll("button")],o=a.indexOf(n.target);(n.key==="ArrowRight"||n.key==="ArrowDown")&&(n.preventDefault(),a[(o+1)%a.length]?.focus()),(n.key==="ArrowLeft"||n.key==="ArrowUp")&&(n.preventDefault(),a[(o-1+a.length)%a.length]?.focus())}),et.get(e).outside=n=>{!t.hidden&&!t.contains(n.target)&&ko(e)}}function Li(e,t){let n=rt(e),a=e.querySelector(".nc-lsteps-pick"),o=e.querySelector(".nc-lsteps-plot");if(!n?.onShape||!a||!o)return;let i=et.get(e);i.focus=t,a.textContent="";let s=document.createElement("span");s.className="nc-lsteps-pick-head",s.textContent=`Step ${t+1}`,a.append(s);for(let m of n.shapes??[]){let g=document.createElement("button");g.type="button",g.setAttribute("role","menuitemradio"),g.setAttribute("aria-checked",n.steps[t]?.shape===m.value?"true":"false"),m.icon&&g.append(eu(m.icon)),g.append(document.createTextNode(m.label)),g.addEventListener("click",()=>{rt(e)?.onShape?.(t,m.value),ko(e,!0)}),a.append(g)}a.setAttribute("aria-label",`Shape of step ${t+1}`),a.hidden=!1,e.ownerDocument.addEventListener("pointerdown",i.outside,!0);let l=o.querySelector(`.nc-lsteps-step[data-i="${t}"]`),c=e.getBoundingClientRect(),d=l?.getBoundingClientRect(),u=a.getBoundingClientRect().width,p=d?d.left+d.width/2-c.left:0,f=Math.max(0,Math.min(c.width-u,p-u/2));a.style.setProperty("--nc-lsteps-pick-x",`${Math.round(f)}px`),a.querySelector('[aria-checked="true"]')?.focus?.()??a.querySelector("button")?.focus?.()}function ko(e,t=!1){let n=e.querySelector(".nc-lsteps-pick");!n||n.hidden||(e.ownerDocument.removeEventListener("pointerdown",et.get(e).outside,!0),n.hidden=!0,n.textContent="",t&&e.querySelector(".nc-lsteps-plot")?.focus?.())}function Eg(e,t){let n=et.get(e),a=e.querySelector(".nc-lsteps-plot"),o=e.querySelector(".nc-lsteps-axis");if(n.count!==t){n.count=t,a.textContent="",o.textContent="";for(let i=0;i<t;i++){let s=document.createElement("div");s.className="nc-lsteps-step",s.dataset.i=String(i),i%4===0&&i>0&&(s.dataset.beat="true");let l=un("svg",{viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":"true",focusable:"false"});l.append(un("rect",{class:"nc-lsteps-level",x:0,y:100,width:100,height:0}),un("path",{class:"nc-lsteps-env",d:""}),un("path",{class:"nc-lsteps-top",d:""}),un("line",{class:"nc-lsteps-floor",x1:0,y1:100,x2:100,y2:100})),s.append(l),a.append(s);let c=document.createElement("span");i%4===0&&(c.textContent=String(i+1)),i%4===0&&i>0&&(c.dataset.beat="true"),o.append(c)}}}function tu(e,t){let n=et.get(e);if(!n)return;n.control=t;let a=t.steps.length;Eg(e,a),e.setAttribute("aria-label",t.label??"Steps"),t.help?e.setAttribute("data-nc-help",t.help):e.removeAttribute("data-nc-help"),e.dataset.on=t.on===!1?"false":"true";let o=e.querySelector(".nc-lsteps-plot");o.setAttribute("aria-label",t.label??"Steps");let i=Math.max(.5,Math.min(.75,t.swing??.5)),s=o.querySelectorAll(".nc-lsteps-step"),l=e.querySelectorAll(".nc-lsteps-axis > span");t.steps.forEach((m,g)=>{let b=s[g];if(!b)return;let h=String((g%2?1-i:i)*2);b.style.setProperty("--nc-lsteps-grow",h),l[g]?.style.setProperty("--nc-lsteps-grow",h),t.played!==void 0&&g>=t.played?b.dataset.out="true":b.removeAttribute("data-out"),b.dataset.zero=m.level<=0?"true":"false";let y=Math.max(0,Math.min(1,m.level)),k=b.querySelector(".nc-lsteps-level");k.setAttribute("y",String(100-y*100)),k.setAttribute("height",String(y*100));let v=t.curve?t.curve(g,Si):null,A="M0 100",S="";for(let x=0;x<=Si;x++){let w=v?Math.max(0,Math.min(1,v[x]??y)):y,M=x/Si*100,E=100-w*100;A+=` L${M.toFixed(2)} ${E.toFixed(2)}`,S+=`${x?" L":"M"}${M.toFixed(2)} ${E.toFixed(2)}`}b.querySelector(".nc-lsteps-env").setAttribute("d",`${A} L100 100 Z`),b.querySelector(".nc-lsteps-top").setAttribute("d",S)});let c=e.querySelector(".nc-lsteps-shapes"),d=(t.shapes??[]).map(m=>`${m.value}:${m.label}`).join();if(d!==n.shapeKey){n.shapeKey=d,c.textContent="";for(let m of t.shapes??[]){let g=document.createElement("button");g.type="button",g.className="nc-lsteps-shape",g.setAttribute("role","tab"),g.dataset.shape=String(m.value),m.icon&&g.append(eu(m.icon)),g.append(document.createTextNode(m.label)),g.addEventListener("click",()=>rt(e)?.onShapeAll?.(m.value)),c.append(g)}}c.hidden=!(t.shapes?.length&&t.onShapeAll),c.setAttribute("aria-label",t.shapesLabel??"Shape of every step");let u=t.played??a,p=t.steps[0]?.shape,f=t.steps.slice(0,u).every(m=>m.shape===p);for(let m of c.querySelectorAll(".nc-lsteps-shape")){let g=f&&m.dataset.shape===String(p);m.setAttribute("aria-selected",g?"true":"false"),m.tabIndex=g||!f&&m===c.firstElementChild?0:-1}n.focus>=a&&(n.focus=0),cr(e),n.last=-2,Sg(e)}function Sg(e){let t=et.get(e),n=e.ownerDocument?.defaultView;if(!t||t.loop||!t.control.playhead||!n?.requestAnimationFrame){t&&!t.control.playhead&&Ci(e,null);return}let a=0,o=i=>{if(t.loop=0,!e.isConnected||!t.control.playhead){Ci(e,null);return}i-a>=gg&&(a=i,Ci(e,t.control.playhead())),t.loop=n.requestAnimationFrame(o)};t.loop=n.requestAnimationFrame(o)}function Ci(e,t){let n=et.get(e),a=t&&Number.isInteger(t.step)?t.step:-1,o=!!t?.locked;if(!(n.last===a&&n.lastLocked===o)){n.last=a,n.lastLocked=o;for(let i of e.querySelectorAll(".nc-lsteps-step"))Number(i.dataset.i)===a?(i.dataset.playhead="true",i.dataset.locked=o?"true":"false"):(i.removeAttribute("data-playhead"),i.removeAttribute("data-locked"));e.dataset.free=t&&!o?"true":"false"}}var Tg=.8912509381337456,dr=32,Lg=250,Cg=1200,Fg=.2,nu=1.5;function Ng(e){let t=Number(e);if(!(t>0))return 0;let n=(20*Math.log10(t)- -48)/48;return n<=0?0:n>=1?1:n}function zg(e=globalThis.document){let t=e.createElement("span");t.className="nc-fx-level",t.setAttribute("aria-hidden","true"),t.dataset.ncRows="2";for(let n of["in","out"]){let a=e.createElement("span");a.className="nc-fx-level-bar",a.dataset.ncLevel=n;let o=e.createElement("span");o.className="nc-fx-level-fill",a.append(o),t.append(a)}return t}var xo=new WeakMap,Rl=new WeakMap;function Pl(e,t,n){let a=e.ownerDocument?.defaultView;if(typeof a?.getComputedStyle!="function")return n;let o=String(a.getComputedStyle(e).getPropertyValue(`--nc-ui-${t}`)??"").trim(),i=Number.parseFloat(o);return Number.isFinite(i)?o.endsWith("ms")?i/1e3:i:n}function Dg(e){let t=Rl.get(e);if(t)return t;let n=e.defaultView;t={doc:e,recs:new Set,io:null,raf:0,timer:0,last:0,loud:0,idle:!1,frames:0};let a=n?.IntersectionObserver;return a&&(t.io=new a(o=>{for(let i of o){let s=xo.get(i.target);s&&(s.seen.set(i.target,i.isIntersecting),ga(s))}zn(t)})),e.addEventListener("visibilitychange",()=>{for(let o of t.recs)ga(o);zn(t)}),Rl.set(e,t),t}var au=e=>e.els.some(t=>t.isConnected);function Bg(e){if(!e.loop.io)return au(e);for(let t of e.els)if(e.seen.get(t)===!0&&t.isConnected)return!0;return!1}function ga(e){let t=!e.dead&&!!e.source&&Bg(e)&&e.loop.doc.visibilityState!=="hidden";if(t&&!e.open){let n=typeof e.source.open=="function"?e.source.open():!0;e.open=n!==!1,e.open&&(e.loop.loud=hs(e.loop))}else!t&&e.open&&(e.open=!1,e.source?.close?.(),hr(e))}function hs(e){return e.doc.defaultView?.performance?.now()??Date.now()}function zn(e){let t=!1;for(let n of e.recs)n.open&&(t=!0);if(!t){ou(e);return}e.idle&&e.timer&&(e.doc.defaultView?.clearTimeout(e.timer),e.timer=0,e.idle=!1,e.loud=hs(e)),!e.raf&&!e.timer&&ur(e,!1)}function ur(e,t){let n=e.doc.defaultView;if(!n)return;let a=()=>Il(e,hs(e));t?e.timer=n.setTimeout(()=>(e.timer=0,a()),Lg):typeof n.requestAnimationFrame=="function"?e.raf=n.requestAnimationFrame(o=>(e.raf=0,Il(e,o))):e.timer=n.setTimeout(()=>(e.timer=0,a()),dr)}function ou(e){let t=e.doc.defaultView;e.raf&&t?.cancelAnimationFrame?.(e.raf),e.timer&&t?.clearTimeout(e.timer),e.raf=0,e.timer=0,e.idle=!1,e.last=0}function Il(e,t){if(t-e.last<dr-4&&!e.idle&&e.last){ur(e,!1);return}let n=e.last?Math.min(.25,(t-e.last)/1e3):dr/1e3;e.last=t,e.frames++;let a=!1,o=!1;for(let i of e.recs){if(!au(i)){(i.placed||e.frames-i.born>90)&&iu(i);continue}i.placed=!0,i.open&&(o=!0,qg(i,n,t)&&(e.loud=t),(i.disp[0]>0||i.disp[1]>0)&&(a=!0))}if(!o){ou(e);return}e.idle=t-e.loud>Cg&&!a,ur(e,e.idle)}function qg(e,t,n){if(e.fall<0){let f=e.els[0];e.fall=Pl(f,"motion-meter-fall",Fg),e.hold=Pl(f,"motion-meter-hold",nu)}let a=null;try{a=e.source.read()}catch{a=null}let o=typeof a=="number",i=o?a:Number(a?.in)||0,s=!o&&a!==null&&typeof a=="object"&&typeof a.out=="number",l=s&&Number(a.out)||0,c=s?"2":"1";if(e.rows!==c){e.rows=c;for(let f of e.els)f.dataset.ncRows=c}let d=e.fall>0?Math.exp(-t/e.fall):0,u=[i,l],p=!1;for(let f=0;f<2;f++){let m=Ng(u[f]);m>0&&(p=!0),e.disp[f]=m>=e.disp[f]?m:m+(e.disp[f]-m)*d,e.disp[f]<.001&&(e.disp[f]=0),u[f]>=Tg&&(e.clipAt[f]=n);let g=e.clipAt[f]>0&&n-e.clipAt[f]<e.hold*1e3;pr(e,f,e.disp[f],g)}return p}function pr(e,t,n,a){let o=Math.round(n*1e3)/1e3,i=a?"true":"false";if(!(e.shown[t]===o&&e.clipShown[t]===i)){e.shown[t]=o,e.clipShown[t]=i;for(let s of e.els){let l=s.children[t]?.firstElementChild;l&&(l.style.transform=`scaleY(${o})`,l.dataset.clip=i)}}}function hr(e){e.disp[0]=0,e.disp[1]=0,e.clipAt[0]=0,e.clipAt[1]=0,pr(e,0,0,!1),pr(e,1,0,!1)}function iu(e){e.open&&(e.open=!1,e.source?.close?.()),e.dead=!0,e.loop.recs.delete(e);for(let t of e.els)e.loop.io?.unobserve(t),xo.get(t)===e&&xo.delete(t)}function Rg(e,t){let n=(Array.isArray(e)?e:[e]).filter(Boolean),a=n[0]?.ownerDocument??globalThis.document,o=Dg(a),i={els:n,source:t??null,loop:o,open:!1,dead:!1,seen:new Map,born:o.frames,placed:!1,disp:[0,0],shown:[-1,-1],clipShown:["",""],clipAt:[0,0],fall:-1,hold:nu,rows:""};for(let s of n)xo.set(s,i),o.io?.observe(s);if(o.recs.add(i),hr(i),!o.io){let s=a.defaultView,l=()=>{ga(i),zn(o)};typeof s?.requestAnimationFrame=="function"?s.requestAnimationFrame(l):setTimeout(l,0)}return{set(s){let l=s??null;if(!i.dead){if(l===i.source){ga(i),zn(o);return}i.open&&(i.open=!1,i.source?.close?.(),hr(i)),i.source=l,ga(i),zn(o)}},destroy(){i.dead||iu(i),zn(o)}}}var Pg=[-48,-24,-12,0],fr="−",Ol=e=>e>0?20*Math.log10(e):-1/0;function xa(e){return e>-48?e>=0?1:(e- -48)/48:0}function ru(e){return e>0?e>=24?1:e/24:0}function mr(e,t=!1){if(t)return`${e>.05?fr:""}${Math.abs(e).toFixed(1)} dB`;if(!(e>-48))return"—";let n=Math.round(e*10)/10;return`${n<0?fr:n>0?"+":""}${Math.abs(n).toFixed(1)}`}function at(e,t,n){let a=e.createElement("span");return a.className=t,n!==void 0&&(a.textContent=n),a}function Ig(e=globalThis.document){_g(e);let t=e.createElement("div");t.className="nc-comp-gauge",t.setAttribute("aria-hidden","true");for(let[a,o]of[["in","In"],["gr","GR"],["out","Out"]]){t.append(at(e,"nc-comp-gauge-label",o));let i=at(e,"nc-comp-gauge-bar");i.dataset.ncGauge=a,i.append(at(e,"nc-comp-gauge-fill"),at(e,"nc-comp-gauge-peak")),a!=="gr"&&i.append(at(e,"nc-comp-gauge-hot")),a==="in"&&i.append(at(e,"nc-comp-gauge-th")),t.append(i,at(e,"nc-comp-gauge-val",a==="gr"?mr(0,!0):mr(-1/0)))}let n=at(e,"nc-comp-gauge-ticks");for(let a of Pg){let o=at(e,"",a===0?"0":`${fr}${-a}`);o.style.left=`${xa(a)*100}%`,n.append(o)}return t.append(at(e,""),n,at(e,"")),t}var Og=`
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
`;function _g(e){if(!e?.head||e.head.querySelector("style[data-nc-comp-gauge]"))return;let t=e.createElement("style");t.dataset.ncCompGauge="",t.textContent=Og,e.head.append(t)}var $o=new WeakMap,_l=new WeakMap;function Hl(e,t,n){let a=e.ownerDocument?.defaultView;if(typeof a?.getComputedStyle!="function")return n;let o=String(a.getComputedStyle(e).getPropertyValue(`--nc-ui-${t}`)??"").trim(),i=Number.parseFloat(o);return Number.isFinite(i)?o.endsWith("ms")?i/1e3:i:n}var Mo=e=>e.doc.defaultView?.performance?.now()??Date.now();function Hg(e){let t=_l.get(e);if(t)return t;let n=e.defaultView;t={doc:e,recs:new Set,io:null,raf:0,timer:0,last:0,loud:0,idle:!1};let a=n?.IntersectionObserver;return a&&(t.io=new a(o=>{for(let i of o){let s=$o.get(i.target);s&&(s.seen=i.isIntersecting,Ao(s))}Eo(t)})),e.addEventListener("visibilitychange",()=>{for(let o of t.recs)Ao(o);Eo(t)}),_l.set(e,t),t}function Ao(e){let t=e.loop.io?e.seen&&e.el.isConnected:e.el.isConnected,n=!e.dead&&!!e.source&&t&&e.loop.doc.visibilityState!=="hidden";if(n&&!e.open){let a=typeof e.source.open=="function"?e.source.open():!0;e.open=a!==!1,e.open&&(e.loop.loud=Mo(e.loop))}else!n&&e.open&&(e.open=!1,e.source?.close?.(),br(e))}function Eo(e){let t=!1;for(let n of e.recs)n.open&&(t=!0);if(!t)return su(e);e.idle&&e.timer&&(e.doc.defaultView?.clearTimeout(e.timer),e.timer=0,e.idle=!1,e.loud=Mo(e)),!e.raf&&!e.timer&&gr(e,!1)}function gr(e,t){let n=e.doc.defaultView;n&&(t?e.timer=n.setTimeout(()=>(e.timer=0,Fi(e,Mo(e))),250):typeof n.requestAnimationFrame=="function"?e.raf=n.requestAnimationFrame(a=>(e.raf=0,Fi(e,a))):e.timer=n.setTimeout(()=>(e.timer=0,Fi(e,Mo(e))),32))}function su(e){let t=e.doc.defaultView;e.raf&&t?.cancelAnimationFrame?.(e.raf),e.timer&&t?.clearTimeout(e.timer),e.raf=0,e.timer=0,e.idle=!1,e.last=0}function Fi(e,t){if(e.last&&!e.idle&&t-e.last<28)return gr(e,!1);let n=e.last?Math.min(.25,(t-e.last)/1e3):32/1e3;e.last=t;let a=!1,o=!1;for(let i of e.recs){if(!i.el.isConnected){i.placed&&lu(i);continue}i.placed=!0,i.open&&(a=!0,jg(i,n,t)&&(e.loud=t),i.disp.some(s=>s>0)&&(o=!0))}if(!a)return su(e);e.idle=t-e.loud>1200&&!o,gr(e,e.idle)}function jg(e,t,n){e.fall<0&&(e.fall=Hl(e.el,"motion-meter-fall",.2),e.hold=Hl(e.el,"motion-meter-hold",1.5));let a=null;try{a=e.source.read()}catch{a=null}let o=e.on();!o&&e.wasOn&&(e.disp[1]=e.disp[2]=0,e.peakDb[1]=0,e.peakDb[2]=-1/0),e.wasOn=o;let i=Ol(Number(a?.in)||0),s=o?Ol(Number(a?.out)||0):-1/0,l=o?Math.max(0,Number(a?.gr)||0):0,c=[xa(i),ru(l),xa(s)],d=[i,l,s],u=e.fall>0?Math.exp(-t/e.fall):0;for(let p=0;p<3;p++){let f=c[p];e.disp[p]=f>=e.disp[p]?f:f+(e.disp[p]-f)*u,e.disp[p]<.001&&(e.disp[p]=0);let m=d[p]>=e.peakDb[p];(m||n-e.peakAt[p]>e.hold*1e3)&&(m?(e.peakDb[p]=d[p],e.peakAt[p]=n):e.peakDb[p]=Math.max(p===1?l:d[p],e.peakDb[p]-t*20))}return fs(e,o),i>-48||l>0}function fs(e,t){let n=e.el.querySelectorAll(":scope > .nc-comp-gauge-bar"),a=e.el.querySelectorAll(":scope > .nc-comp-gauge-val"),o=t?"false":"true";e.el.dataset.ncOff!==o&&(e.el.dataset.ncOff=o);for(let c=0;c<3;c++){let d=n[c];if(!d)continue;let u=c===1,p=Math.round(e.disp[c]*1e3)/1e3,f=u?ru(e.peakDb[c]):xa(e.peakDb[c]),m=!u&&e.peakDb[c]>=-1?"true":"false",g=`${p}|${Math.round(f*1e3)}|${m}`;if(e.shown[c]!==g){e.shown[c]=g;let h=d.children[0],y=d.children[1];h.style.transform=`scaleX(${p})`,y.style.left=u?`${(1-f)*100}%`:`${f*100}%`,y.hidden=f<=0,d.dataset.hot=m}let b=mr(e.peakDb[c],u);a[c]&&a[c].textContent!==b&&(a[c].textContent=b)}let i=e.el.querySelector(".nc-comp-gauge-th"),s=e.threshold(),l=typeof s=="number"&&Number.isFinite(s)?`${xa(s)*100}%`:"";i&&i.style.left!==l&&(i.style.left=l,i.hidden=!l)}function br(e){e.disp=[0,0,0],e.peakDb=[-1/0,0,-1/0],e.peakAt=[0,0,0],e.shown=["","",""],fs(e,e.on())}function lu(e){e.open&&(e.open=!1,e.source?.close?.()),e.dead=!0,e.loop.recs.delete(e),e.loop.io?.unobserve(e.el),$o.get(e.el)===e&&$o.delete(e.el)}function Wg(e,t){let n=e.ownerDocument??globalThis.document,a=Hg(n),o={el:e,loop:a,open:!1,dead:!1,seen:!1,placed:!1,source:t?.source??null,threshold:t?.threshold??(()=>null),on:t?.on??(()=>!0),wasOn:!0,disp:[0,0,0],peakDb:[-1/0,0,-1/0],peakAt:[0,0,0],shown:["","",""],fall:-1,hold:1.5};if($o.set(e,o),a.recs.add(o),a.io?.observe(e),br(o),!a.io){let i=n.defaultView,s=()=>{Ao(o),Eo(a)};typeof i?.requestAnimationFrame=="function"?i.requestAnimationFrame(s):setTimeout(s,0)}return{set(i){if(o.dead)return;o.threshold=i?.threshold??o.threshold,o.on=i?.on??o.on;let s=i?.source??null;s!==o.source&&(o.open&&(o.open=!1,o.source?.close?.()),o.source=s,br(o)),fs(o,o.on()),Ao(o),Eo(a)},destroy(){lu(o)}}}var cu={slop:8,longPressMs:500,pitchPx:16},Ug=class{constructor(e,t,n=cu){this.hit=e,this.emit=t,this.config=n,this.phase="idle",this.pointer=-1,this.pad=-1,this.x0=0,this.y0=0,this.t0=0,this.degrees=0,this.lastPad=-1}get state(){return this.phase}down(e,t,n,a){if(this.phase!=="idle")return!1;let o=this.hit(t,n);return o<0?!1:(this.phase="pending",this.pointer=e,this.pad=o,this.x0=t,this.y0=n,this.t0=a,this.degrees=0,!0)}tick(e){this.phase==="pending"&&e-this.t0>=this.config.longPressMs&&(this.phase="long",this.emit({kind:"long",pad:this.pad}))}move(e,t,n,a){if(e!==this.pointer)return;let o=t-this.x0,i=n-this.y0;if(this.phase==="pending"){if(this.tick(a),this.phase!=="pending"||Math.hypot(o,i)<this.config.slop)return;Math.abs(i)>=Math.abs(o)?this.phase="pitch":(this.phase="paint",this.lastPad=this.pad,this.emit({kind:"paint",pad:this.pad,phase:"start"}))}if(this.phase==="pitch"){let s=Math.trunc(-i/this.config.pitchPx);s!==this.degrees&&(this.degrees=s,this.emit({kind:"pitch",pad:this.pad,degrees:s,phase:"move"}))}else if(this.phase==="paint"){let s=this.hit(t,n);s>=0&&s!==this.lastPad&&(this.lastPad=s,this.emit({kind:"paint",pad:s,phase:"enter"}))}}up(e,t,n,a){e===this.pointer&&(this.phase==="pending"&&this.move(e,t,n,a),this.phase==="pending"?this.emit({kind:"tap",pad:this.pad}):this.phase==="pitch"?this.emit({kind:"pitch",pad:this.pad,degrees:this.degrees,phase:"commit"}):this.phase==="paint"&&this.emit({kind:"paint-end"}),this.reset())}cancel(e){e===this.pointer&&(this.phase==="pitch"?this.emit({kind:"pitch",pad:this.pad,degrees:0,phase:"cancel"}):this.phase==="paint"&&this.emit({kind:"paint-end"}),this.reset())}reset(){this.phase="idle",this.pointer=-1,this.pad=-1,this.lastPad=-1,this.degrees=0}};function Vg(e,t,n,a=cu){let o=!1,i=0,s=(d,u)=>{let p=e.ownerDocument.elementFromPoint?.(d,u),f=[...e.querySelectorAll(t)],m=p?f.findIndex(h=>h===p||h.contains(p)):-1;if(m>=0)return m;let g=-1,b=Number.POSITIVE_INFINITY;return f.forEach((h,y)=>{if(h.hidden)return;let k=h.getBoundingClientRect();if(u<k.top||u>k.bottom)return;let v=Math.abs(d-(k.left+k.width/2));v<b&&v<=k.width&&(g=y,b=v)}),g},l=new Ug(s,d=>{(d.kind==="paint"||d.kind==="long")&&(o=!0),n(d)},a),c=()=>{i&&clearTimeout(i),i=0};return e.addEventListener("pointerdown",d=>{d.button>0||(o=!1,l.down(d.pointerId,d.clientX,d.clientY,d.timeStamp)&&(c(),i=setTimeout(()=>l.tick(performance.now()),a.longPressMs)))}),e.addEventListener("pointermove",d=>{l.state!=="idle"&&(l.move(d.pointerId,d.clientX,d.clientY,d.timeStamp),l.state!=="pending"&&c())}),e.addEventListener("pointerup",d=>{c(),l.up(d.pointerId,d.clientX,d.clientY,d.timeStamp)}),e.addEventListener("pointercancel",d=>{c(),l.cancel(d.pointerId)}),e.addEventListener("click",d=>{o&&(o=!1,d.stopPropagation(),d.preventDefault())},!0),e.addEventListener("contextmenu",d=>d.preventDefault()),l}var du="netcomposer.groups.v1";function ms(){try{return globalThis.localStorage??null}catch{return null}}function uu(e=ms(),t=du){try{let n=JSON.parse(e?.getItem(t)??"{}"),a=new Map;if(n&&typeof n=="object"&&!Array.isArray(n))for(let[o,i]of Object.entries(n))typeof i=="boolean"&&a.set(o,i);return a}catch{return new Map}}function Gg(e,t,n,a=du){let o=uu(e,a);o.set(t,n);try{e?.setItem(a,JSON.stringify(Object.fromEntries(o)))}catch{}}function Kg(e,t=ms()){return uu(t).get(e.id)??e.open===!0}function Yg(e,t,n){let a=document.createElement("div");a.className="nc-group",a.dataset.ncId=e.id;let o=document.createElement("button");o.type="button",o.className="nc-group-toggle",o.id=`${e.id}-group-toggle`;let i=document.createElement("span");i.className="nc-group-title";let s=document.createElement("span");s.className="nc-group-summary";let l=document.createElement("span");l.className="nc-group-mark",l.setAttribute("aria-hidden","true"),o.append(i,s,l);let c=document.createElement("div");c.className="nc-group-body",c.id=`${e.id}-group-body`,c.setAttribute("role","group"),c.setAttribute("aria-labelledby",o.id),o.setAttribute("aria-controls",c.id);for(let d of e.controls)c.append(n(d,t));return o.addEventListener("click",()=>{let d=a.dataset.ncOpen!=="true";Gg(ms(),e.id,d),yr(a,d);let u=t(a);u?.type==="group"&&u.onToggle?.(d)}),a.append(o,c),pu(a,e),yr(a,Kg(e)),hu(a,e),a}function yr(e,t){e.dataset.ncOpen=t?"true":"false";let n=e.querySelector(":scope > .nc-group-toggle"),a=e.querySelector(":scope > .nc-group-body");n?.setAttribute("aria-expanded",t?"true":"false");let o=n?.querySelector(".nc-group-mark");o&&(o.textContent=t?"−":"+"),a instanceof HTMLElement&&(a.hidden=!t&&e.dataset.ncCollapse!=="phone")}function pu(e,t){let n=t.collapse==="phone"?"phone":void 0;return e.dataset.ncCollapse===n?!1:(n?e.dataset.ncCollapse=n:delete e.dataset.ncCollapse,!0)}function hu(e,t){pu(e,t)&&yr(e,e.dataset.ncOpen==="true");let n=e.querySelector(":scope > .nc-group-toggle > .nc-group-title");n&&n.textContent!==t.title&&(n.textContent=t.title);let a=e.querySelector(":scope > .nc-group-toggle > .nc-group-summary"),o=t.summary??"";a&&a.textContent!==o&&(a.textContent=o)}var Va="application/x-nc-pad",jl="http://www.w3.org/2000/svg";function Xg(e){let t=Math.floor((e?.length??0)/2);if(!t)return"";let n=Math.min(48,t),a=[],o=[];for(let i=0;i<n;i++){let s=Math.floor(i*t/n),l=Math.max(s+1,Math.floor((i+1)*t/n)),c=0,d=0;for(let p=s;p<l;p++)c=Math.min(c,e[2*p]??0),d=Math.max(d,e[2*p+1]??0);let u=n===1?50:i/(n-1)*100;a.push(`${u.toFixed(1)} ${(10-Math.min(1,d)*10).toFixed(2)}`),o.push(`${u.toFixed(1)} ${(10-Math.max(-1,c)*10).toFixed(2)}`)}return`M${a.join("L")}L${o.reverse().join("L")}Z`}function Qg(e,t){let n=document.createElement("div");n.className="nc-padgrid",n.dataset.ncId=e.id,n.dataset.ncRow="",n.setAttribute("role","group"),n.setAttribute("aria-label",e.label??"Pads");let a=document.createElement("div");return a.className="nc-padgrid-pads",a.dataset.ncColumns=String(e.columns??2),e.pads.forEach((o,i)=>a.append(Zg(n,i,t))),n.append(a),n.addEventListener("keydown",o=>{o.key==="Escape"&&oo(n)}),mu(n,e),n}function Zg(e,t,n){let a=document.createElement("button");a.type="button",a.className="nc-padgrid-pad",a.dataset.ncPad=String(t);let o=document.createElement("span");o.className="nc-padgrid-pad-bar",o.setAttribute("aria-hidden","true");let i=document.createElement("span");i.className="nc-padgrid-pad-name";let s=document.createElement("span");s.className="nc-padgrid-pad-hint";let l=document.createElement("span");l.className="nc-padgrid-pad-badge";let c=document.createElementNS(jl,"svg");c.setAttribute("class","nc-padgrid-pad-wave"),c.setAttribute("viewBox","0 0 100 20"),c.setAttribute("preserveAspectRatio","none"),c.setAttribute("aria-hidden","true");let d=document.createElementNS(jl,"path");return c.append(d),a.append(o,i,s,l,c),eb(e,a,t,n),i.addEventListener("dblclick",()=>{let u=n(e);u?.type==="padGrid"&&u.onRename&&a.dataset.empty!=="true"&&fu(e,a,t,n)}),a.addEventListener("dragstart",u=>{if(a.dataset.empty==="true"||!u.dataTransfer){u.preventDefault();return}u.dataTransfer.setData(Va,String(t)),u.dataTransfer.effectAllowed="copyMove",a.dataset.dragging="true"}),a.addEventListener("dragend",()=>delete a.dataset.dragging),a.addEventListener("dragover",u=>{let p=u.dataTransfer?.types??[];!p.includes("Files")&&!p.includes(Va)||(u.preventDefault(),u.stopPropagation(),u.dataTransfer&&(u.dataTransfer.dropEffect=p.includes(Va)&&!u.altKey?"move":"copy"),a.dataset.drop="true")}),a.addEventListener("dragleave",()=>delete a.dataset.drop),a.addEventListener("drop",u=>{delete a.dataset.drop;let p=n(e);if(p?.type!=="padGrid")return;let f=u.dataTransfer?.getData(Va);if(f!==void 0&&f!==""){u.preventDefault(),u.stopPropagation();let g=Number(f);g!==t&&p.onMove?.(g,t,u.altKey);return}let m=u.dataTransfer?.files?.[0];m&&(u.preventDefault(),u.stopPropagation(),p.onFile?.(t,m))}),a}function Jg(e,t,n){let a=n(e);a?.type==="padGrid"&&a.onPress(t)}function eb(e,t,n,a){let o=0,i=!1,s=0,l=0,c=()=>{window.clearTimeout(o),o=0};t.addEventListener("pointerdown",d=>{if(d.button!==0)return;i=!1,s=d.clientX,l=d.clientY,c();let u=a(e);u?.type==="padGrid"&&(u.onDown?.(n),!(u.onDown&&d.pointerType==="mouse")&&(o=window.setTimeout(()=>{o=0,i=Wl(e,t,n,a)},450)))}),t.addEventListener("pointermove",d=>{o&&Math.hypot(d.clientX-s,d.clientY-l)>8&&c()});for(let d of["pointerup","pointercancel","pointerleave"])t.addEventListener(d,c);t.addEventListener("contextmenu",d=>{d.preventDefault(),c(),i=Wl(e,t,n,a)}),t.addEventListener("click",()=>{if(i){i=!1;return}Jg(e,n,a)})}function Wl(e,t,n,a){let o=a(e);if(o?.type!=="padGrid"||!o.menu)return!1;let i=o.menu(n);if(!i.length)return!1;oo(e);let s=document.createElement("div");s.className="nc-slot-scrim",s.setAttribute("aria-hidden","true"),s.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation(),oo(e)}),s.addEventListener("click",u=>u.stopPropagation());let l=document.createElement("div");l.className="nc-slot-menu nc-padgrid-pad-menu",l.setAttribute("role","menu"),l.setAttribute("aria-label",t.getAttribute("aria-label")??"Pad");for(let u of i){let p=document.createElement("button");p.type="button",p.className="nc-menu-btn",p.setAttribute("role","menuitem"),p.dataset.ncMenuItem=u.id,p.textContent=u.label,p.addEventListener("click",()=>{oo(e);let f=a(e);f?.type==="padGrid"&&(u.id==="rename"&&f.onRename?fu(e,t,n,a):f.onMenu?.(n,u.id))}),l.append(p)}e.append(s,l);let c=e.getBoundingClientRect(),d=t.getBoundingClientRect();return l.style.left=`${d.left-c.left}px`,l.style.top=`${d.bottom-c.top}px`,l.querySelector("button")?.focus(),!0}function fu(e,t,n,a){e.querySelector(":scope > .nc-padgrid-rename")?.remove();let o=a(e);if(o?.type!=="padGrid")return;let i=document.createElement("input");i.type="text",i.className="nc-padgrid-rename",i.maxLength=o.nameMax??24,i.value=o.pads[n]?.label??"",i.setAttribute("aria-label",`Name of pad ${n+1}`);let s=e.getBoundingClientRect(),l=t.getBoundingClientRect();i.style.left=`${l.left-s.left}px`,i.style.top=`${l.top-s.top}px`,i.style.width=`${l.width}px`;let c=!1,d=u=>{if(c)return;c=!0;let p=i.value.trim();i.remove(),t.focus();let f=a(e);u&&p&&f?.type==="padGrid"&&f.onRename?.(n,p)};i.addEventListener("keydown",u=>{u.stopPropagation(),u.key==="Enter"?d(!0):u.key==="Escape"&&d(!1)}),i.addEventListener("blur",()=>d(!0));for(let u of["pointerdown","click","dblclick"])i.addEventListener(u,p=>p.stopPropagation());e.append(i),i.focus(),i.select()}function oo(e){for(let t of e.querySelectorAll(":scope > .nc-slot-scrim, :scope > .nc-padgrid-pad-menu"))t.remove()}function mu(e,t){let n=e.querySelectorAll(".nc-padgrid-pad");t.pads.forEach((a,o)=>{let i=n[o];if(!(i instanceof HTMLButtonElement))return;let s=i.querySelector(".nc-padgrid-pad-name"),l=i.querySelector(".nc-padgrid-pad-hint"),c=i.querySelector(".nc-padgrid-pad-wave path"),d=i.querySelector(".nc-padgrid-pad-badge");d&&(d.textContent=a.empty?"":a.badge??""),i.draggable=!a.empty,a.empty?(i.dataset.empty="true",s&&(s.textContent=t.emptyLabel??"Load"),l&&(l.textContent=t.emptyHint??"tap or drop"),c?.setAttribute("d","")):(delete i.dataset.empty,s&&(s.textContent=a.label),l&&(l.textContent=a.hint??""),c?.setAttribute("d",Xg(a.peaks))),!a.empty&&a.hint?i.dataset.hint="true":delete i.dataset.hint,a.lane?i.dataset.ncLane=String(a.lane):delete i.dataset.ncLane;let u=t.selected===o;u?i.dataset.selected="true":delete i.dataset.selected,i.setAttribute("aria-pressed",u?"true":"false"),a.playing?i.dataset.playing="true":delete i.dataset.playing,i.setAttribute("aria-label",a.empty?`Pad ${o+1}, empty: load a sample`:`Pad ${o+1}, ${a.label}${a.hint?`, ${a.hint}`:""}${a.badgeLabel?`, ${a.badgeLabel}`:""}${u?", selected":""}`)})}function Ne(){let e=document.createElement("i");return e.className="nc-token-probe",e.dataset.ncProbe="",e}function Na(e,t){let n=document.createElement("div");n.className="nc-field",n.dataset.ncRow="",n.dataset.ncId=e;let a=document.createElement("label");a.className="nc-label",a.htmlFor=e,a.textContent=t;let o=document.createElement("span");return o.className="nc-readout",o.dataset.ncReadout="",n.append(a,o),n}function Ul(e,t){let n=e.querySelector("[data-nc-probe]");e.textContent=t,n&&e.append(n)}function Yn(e){if(!Number.isFinite(e))return"";let t=Math.round(e*100)/100;return String(t)}var tb=450,Vl=8;function wt(){let e=document.createElement("span");return e.className="nc-hit",e.setAttribute("aria-hidden","true"),e}function nb(e){let t=xm(e,"target-min");return t>0?t:44}function ab(e){if(!(e instanceof HTMLElement))return;let t=[...e.querySelectorAll(".nc-hit")],n=nb(e),a=n/2,o=t.map(i=>i.parentElement?.getBoundingClientRect()??null);for(let i=0;i<t.length;i++){let s=t[i],l=o[i];if(!(s instanceof HTMLElement)||!l||l.width===0||l.height===0)continue;if(l.width>=n&&l.height>=n){s.style.display="none";continue}let c=l.left+l.width/2,d=l.top+l.height/2,u=c-a,p=c+a,f=d-a,m=d+a;for(let g=0;g<t.length;g++){if(i===g)continue;let b=o[g];if(!b||b.width===0)continue;let h=b.left+b.width/2,y=b.top+b.height/2;Math.abs(y-d)<a*2&&(h>c?p=Math.min(p,(c+h)/2):h<c&&(u=Math.max(u,(c+h)/2))),Math.abs(h-c)<a*2&&(y>d?m=Math.min(m,(d+y)/2):y<d&&(f=Math.max(f,(d+y)/2)))}u=Math.min(u,l.left),p=Math.max(p,l.right),f=Math.min(f,l.top),m=Math.max(m,l.bottom),s.style.left=`${u-l.left}px`,s.style.top=`${f-l.top}px`,s.style.width=`${Math.max(0,p-u)}px`,s.style.height=`${Math.max(0,m-f)}px`,s.style.transform="none"}}function gu(){return'<svg viewBox="0 0 14 14" aria-hidden="true"><path fill="currentColor" d="M7 0 8.1 5.9 14 7 8.1 8.1 7 14 5.9 8.1 0 7 5.9 5.9Z"/></svg>'}function Gl(){return'<svg viewBox="0 0 14 14" aria-hidden="true"><rect x="1" y="1" width="12" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="4.5" cy="4.5" r="1.1" fill="currentColor"/><circle cx="9.5" cy="4.5" r="1.1" fill="currentColor"/><circle cx="7" cy="7" r="1.1" fill="currentColor"/><circle cx="4.5" cy="9.5" r="1.1" fill="currentColor"/><circle cx="9.5" cy="9.5" r="1.1" fill="currentColor"/></svg>'}var bu=new Set(["slider","select","choice","readout","position","canvas"]);function gn(e,t){let n=ob(e,t);return bu.has(e.type)&&e.help&&n instanceof HTMLElement&&Ze(n,e.help),n}function ob(e,t){switch(e.type){case"slider":return ib(e,t);case"select":return sb(e,t);case"toggle":return lb(e,t);case"button":return cb(e,t);case"readout":return db(e);case"label":return fb(e);case"note":return Kl(e);case"knob":return bb(e,t);case"choice":return yb(e,t);case"slotRow":return kb(e,t);case"stepGrid":return Ab(e,t);case"canvas":return Lb(e);case"fx":return Ib(e,t);case"eqGraph":return og(e,t);case"levelSteps":return xg(e,t);case"group":return Yg(e,t,gn);case"strip":return Fb(e,t);case"stripAdd":return Bb(e,t);case"padGrid":return Qg(e,t);case"moves":return pb(e,t);case"position":return wb(e);default:return Kl({id:"unknown",text:""})}}function dt(e,t){if(!(!(e instanceof Element)||e.dataset.ncId!==t.id)){if(bu.has(t.type)&&e instanceof HTMLElement&&Ze(e,t.help),t.type==="position"){$u(e,t);return}if(t.type==="slider"&&e instanceof HTMLElement){let n=e.querySelector("input"),a=e.querySelector("label");a&&(a.textContent=t.label),n instanceof HTMLInputElement&&(n.disabled=t.disabled===!0,wu(n,t.modulated===!0),document.activeElement!==n&&(n.value=String(yu(t))),t.valueText?n.setAttribute("aria-valuetext",t.valueText):n.removeAttribute("aria-valuetext"));let o=e.querySelector("[data-nc-readout]");o&&(o.textContent=t.valueText??Yn(t.value))}else if(t.type==="select"){let n=e.querySelector("select");n instanceof HTMLSelectElement&&document.activeElement!==n&&(n.value=t.value)}else if(t.type==="toggle"&&e instanceof HTMLButtonElement)e.setAttribute("aria-pressed",t.pressed?"true":"false");else if(t.type==="button"&&e instanceof HTMLButtonElement)e.dataset.on=t.on?"true":"false",e.setAttribute("aria-pressed",t.on?"true":"false"),Ul(e,t.label),t.ariaLabel?e.setAttribute("aria-label",t.ariaLabel):e.removeAttribute("aria-label");else if(t.type==="readout"){let n=e.querySelector("[data-nc-readout]");n&&(n.textContent=t.value)}else if(t.type==="label"||t.type==="note")Ul(e,t.text),t.type==="note"&&e instanceof HTMLElement&&(t.tone?e.dataset.ncTone=t.tone:delete e.dataset.ncTone);else if(t.type==="knob"){e instanceof HTMLElement&&Ze(e,t.help);let n=e.querySelector(".nc-knob");n instanceof HTMLElement&&mb(n,t);let a=e.querySelector("[data-nc-readout]");a&&(a.textContent=t.valueText??Yn(t.value))}else if(t.type==="choice")ku(e,t);else if(t.type==="slotRow")Au(e,t);else if(t.type==="stepGrid")wr(e,t);else if(t.type==="padGrid")mu(e,t);else if(t.type==="moves")vu(e,t);else if(t.type==="canvas"&&e instanceof HTMLElement){let n=e.querySelector("canvas");n instanceof HTMLCanvasElement&&(rs(n,t),Su(e,n,t))}else if(t.type==="eqGraph")Gd(e,t);else if(t.type==="levelSteps")tu(e,t);else if(t.type==="strip"){Cu(e,t);for(let n of t.sends??[]){let a=e.querySelector(`[data-nc-id="${_n(n.id)}"]`);a instanceof Element&&dt(a,{...n,type:"knob",compact:!0})}}else if(t.type==="stripAdd")Tu(e,t);else if(t.type==="group"){hu(e,t);for(let n of t.controls){let a=e.querySelector(`[data-nc-id="${_n(n.id)}"]`);a instanceof Element&&dt(a,n)}}else if(t.type==="fx"){Ou(e,t);for(let n of[...t.controls,...t.more??[]]){let a=e.querySelector(`[data-nc-id="${_n(n.id)}"]`);a instanceof Element&&dt(a,n)}}}}function ib(e,t){let n=Na(e.id,e.label);n.dataset.ncSlider="";let a=document.createElement("input");a.type="range",a.className="nc-range",a.id=e.id;let o=ei(e.taper,e.min,e.max);a.min=String(o?0:e.min),a.max=String(o?1e3:e.max),a.step=String(o?1:e.step),o&&(a.dataset.ncTaper=e.taper),a.value=String(yu(e)),a.disabled=e.disabled===!0,a.dataset.ncId=e.id;let i=l=>o?nr(l.taper??e.taper,l.min,l.max,a.value,l.step):Number(a.value);a.addEventListener("input",()=>{let l=t(a);l?.type==="slider"&&l.onChange(i(l))}),a.addEventListener("change",()=>{let l=t(a);l?.type==="slider"&&l.onCommit?.(i(l))}),o&&a.addEventListener("keydown",l=>{let c=t(a);if(c?.type!=="slider"||a.disabled)return;let d=c.taper??e.taper,u=Wd(d,c.min,c.max,c.value,l.key,l.shiftKey,c.step);u!==null&&(l.preventDefault(),a.value=String(is(d,c.min,c.max,u)),c.onChange(u),c.onCommit?.(u))});let s=n.querySelector("[data-nc-readout]");return n.insertBefore(a,s),e.onTap&&n.insertBefore(rb(e,a,t),s),n.append(Ne()),dt(n,e),n}function yu(e){return ei(e.taper,e.min,e.max)?is(e.taper,e.min,e.max,e.value):e.value}function rb(e,t,n){let a=document.createElement("button");a.type="button",a.className="nc-tap",a.dataset.ncTap=e.id,a.textContent="Tap",a.setAttribute("aria-label",`Tap ${e.label.toLowerCase()}`),a.title=`Tap ${e.label.toLowerCase()}: tap the beat, two taps or more`,a.append(wt());let o=i=>{let s=n(t);s?.type==="slider"&&s.onTap?.(i)};return a.addEventListener("pointerdown",i=>{i.button===0&&o(i.timeStamp)}),a.addEventListener("keydown",i=>{i.repeat||i.key!=="Enter"&&i.key!==" "||(i.preventDefault(),o(i.timeStamp))}),a}function sb(e,t){let n=Na(e.id,e.label),a=document.createElement("select");a.className="nc-select",a.id=e.id,a.dataset.ncId=e.id;let o=null;for(let i of e.options){let s=document.createElement("option");s.value=i.value,s.textContent=i.label,i.disabled&&(s.disabled=!0),i.group?o?.getAttribute("label")!==i.group&&(o=document.createElement("optgroup"),o.setAttribute("label",i.group),a.append(o)):o=null,(o??a).append(s)}return a.value=e.value,a.addEventListener("change",()=>{let i=t(a);i?.type==="select"&&i.onChange(a.value)}),n.append(a,Ne()),n}function lb(e,t){let n=document.createElement("button");return n.type="button",n.className="nc-toggle",n.id=e.id,n.dataset.ncId=e.id,n.dataset.ncRow="",e.role&&(n.dataset.ncRole=e.role),n.textContent=e.label,n.addEventListener("click",()=>{let a=t(n);a?.type==="toggle"&&a.onPress()}),n.append(Ne()),dt(n,e),n}function cb(e,t){let n=document.createElement("button");if(n.type="button",n.className="nc-btn",n.id=e.id,n.dataset.ncId=e.id,n.addEventListener("click",()=>{let i=t(n);i?.type==="button"&&i.onPress()}),n.append(Ne()),dt(n,e),!e.onSparkle)return n;let a=document.createElement("div");a.className="nc-play-row";let o=document.createElement("button");return o.type="button",o.className="nc-sparkle-btn",o.dataset.ncSparkle=e.id,o.setAttribute("aria-label","Surprise me"),o.title=e.sparkleTitle??"Surprise me",o.innerHTML=gu(),o.addEventListener("click",()=>{let i=n.closest(".nc-module")?.querySelector(".nc-slot-row");i instanceof HTMLElement&&Eu(i);let s=t(n);s?.type==="button"&&s.onSparkle?.()}),a.append(n,o),a}function db(e){let t=Na(e.id,e.label);return t.append(Ne()),dt(t,e),t}var ub=450;function pb(e,t){let n=document.createElement("div");n.className="nc-moves",n.dataset.ncId=e.id,n.dataset.ncRow="",n.setAttribute("role","group"),n.setAttribute("aria-label",e.label??"Moves");for(let a of e.groups){let o=document.createElement("div");o.className="nc-moves-row",o.setAttribute("role","group"),o.setAttribute("aria-label",a.label),a.title&&(o.title=a.title);let i=document.createElement("span");i.className="nc-moves-label",i.setAttribute("aria-hidden","true"),i.textContent=a.label;let s=document.createElement("div");s.className="nc-moves-btns";for(let l of a.moves){let c=document.createElement("button");c.type="button",c.className="nc-moves-btn",c.dataset.ncMove=l.id,c.title=l.title??l.text,c.setAttribute("aria-label",`${a.label} ${l.text}`),c.append(hb(l.icon)),c.addEventListener("click",()=>{let d=t(n);d?.type==="moves"&&d.onMove(l.id)}),s.append(c)}o.append(i,s),n.append(o)}return vu(n,e),n}function vu(e,t){for(let n of t.groups)for(let a of n.moves){let o=e.querySelector(`[data-nc-move="${_n(a.id)}"]`);o instanceof HTMLButtonElement&&(o.disabled=a.disabled===!0)}}function hb(e){let t="http://www.w3.org/2000/svg",n=document.createElementNS(t,"svg");if(n.setAttribute("viewBox","0 0 16 16"),n.setAttribute("aria-hidden","true"),n.setAttribute("class","nc-moves-icon"),e?.stroke){let a=document.createElementNS(t,"path");a.setAttribute("d",e.stroke),a.setAttribute("fill","none"),a.setAttribute("stroke","currentColor"),a.setAttribute("stroke-width","1.5"),a.setAttribute("stroke-linecap","round"),a.setAttribute("stroke-linejoin","round"),n.append(a)}if(e?.fill){let a=document.createElementNS(t,"path");a.setAttribute("d",e.fill),a.setAttribute("fill","currentColor"),n.append(a)}return n}function fb(e){let t=document.createElement("span");return t.className="nc-label",t.dataset.ncId=e.id,t.dataset.ncText="",t.textContent=e.text,t.append(Ne()),t}function Kl(e){let t=document.createElement("p");return t.className="nc-note",t.dataset.ncId=e.id,t.dataset.ncRow="",e.tone&&(t.dataset.ncTone=e.tone),t.textContent=e.text,t.append(Ne()),t}function Yl(e){if(typeof e.valueText=="string")return e.valueText;let t=Yn(e.value),n=typeof e.unit=="string"?e.unit:"";return n===""?t:n==="%"?`${t}%`:`${t} ${n}`}function wu(e,t){t?e.dataset.modulated="true":delete e.dataset.modulated}function mb(e,t){let n=vo(t.taper,t.min,t.max,t.value);wu(e,t.modulated===!0);let a=Math.round(n*270);if(e.style.setProperty("--knob-turn",String(a)),t.bipolar){let o=typeof t.origin=="number"&&Number.isFinite(t.origin)?Math.round(vo(t.taper,t.min,t.max,t.origin)*270):135;e.style.setProperty("--knob-from",String(Math.min(a,o))),e.style.setProperty("--knob-to",String(Math.max(a,o)))}e.setAttribute("role","slider"),e.setAttribute("aria-valuemin",String(t.min)),e.setAttribute("aria-valuemax",String(t.max)),e.setAttribute("aria-valuenow",String(t.value)),e.setAttribute("aria-valuetext",Yl(t)),e.setAttribute("aria-label",t.ariaLabel??t.label),e.title=`${t.ariaLabel??t.label}: ${Yl(t)}`}function gb(e,t){if(ei(e.taper,e.min,e.max))return Wd(e.taper,e.min,e.max,e.value,t.key,t.shiftKey,e.step);let n=e.max-e.min||1,a=typeof e.step=="number"&&e.step>0?e.step:n/100,o=t.shiftKey?a/10:a;return t.key==="Home"?e.min:t.key==="End"?e.max:t.key==="PageUp"?e.value+a*10:t.key==="PageDown"?e.value-a*10:t.key==="ArrowUp"||t.key==="ArrowRight"?e.value+o:t.key==="ArrowDown"||t.key==="ArrowLeft"?e.value-o:null}function bb(e,t){let n=Na(e.id,e.label);e.compact&&(n.dataset.ncCompact=""),e.bipolar&&(n.dataset.ncBipolar="");let a=document.createElement("button");a.type="button",a.className="nc-knob",a.dataset.ncId=e.id;let o=document.createElement("i");o.className="nc-knob-mark",a.append(o);let i=0,s=0;a.addEventListener("pointerdown",d=>{i=d.clientY;let u=t(a);s=u&&"value"in u?Number(u.value):0,a.setPointerCapture?.(d.pointerId),n.dataset.ncDragging="true"});let l=()=>delete n.dataset.ncDragging;a.addEventListener("pointerup",l),a.addEventListener("pointercancel",l),a.addEventListener("lostpointercapture",l),a.addEventListener("pointermove",d=>{if(a.hasPointerCapture&&!a.hasPointerCapture(d.pointerId))return;let u=t(a);if(u?.type!=="knob")return;if(ei(u.taper,u.min,u.max)){let m=vo(u.taper,u.min,u.max,s)-(d.clientY-i)/120;u.onChange(Hd(u.taper,u.min,u.max,m));return}let p=u.max-u.min||1,f=Math.min(u.max,Math.max(u.min,s-(d.clientY-i)*p/120));u.onChange(f)}),a.addEventListener("dblclick",()=>{let d=t(a);d?.type==="knob"&&typeof d.defaultValue=="number"&&d.onChange(d.defaultValue)}),a.addEventListener("keydown",d=>{let u=t(a);if(u?.type!=="knob")return;let p=gb(u,d);p!==null&&(d.preventDefault(),u.onChange(Math.min(u.max,Math.max(u.min,p))))});let c=n.querySelector("[data-nc-readout]");return n.insertBefore(a,c),n.append(Ne()),dt(n,e),n}function yb(e,t){let n=document.createElement("div"),a=e.options.length>0&&e.options.every(o=>typeof o.icon=="string");if(n.className=a?"nc-lsteps-shapes":"nc-choice-row",a&&(n.dataset.ncIcons=""),n.dataset.ncId=e.id,n.dataset.ncRow="",n.setAttribute("role","tablist"),n.setAttribute("aria-label",e.label),e.caption){let o=document.createElement("span");o.className="nc-label nc-choice-caption",o.setAttribute("aria-hidden","true"),o.textContent=e.caption,n.dataset.ncCaption="",n.append(o)}for(let o of e.options){let i=document.createElement("button");if(i.type="button",i.className=a?"nc-lsteps-shape":"nc-choice",i.dataset.ncChoice=o.value,i.setAttribute("role","tab"),a){let s=document.createElementNS(Xl,"svg");s.setAttribute("class","nc-lsteps-ico"),s.setAttribute("viewBox",e.iconBox??"0 0 20 10"),s.setAttribute("aria-hidden","true"),s.setAttribute("focusable","false");let l=document.createElementNS(Xl,"path");l.setAttribute("d",o.icon),s.append(l),i.append(s),i.setAttribute("aria-label",o.label),Ze(i,o.help)}else i.textContent=o.label;i.addEventListener("click",()=>{let s=t(n);s?.type==="choice"&&s.onChange(o.value)}),i.addEventListener("keydown",s=>{let l=[...n.querySelectorAll("[data-nc-choice]")],c=l.indexOf(i),d=c;if(s.key==="ArrowRight"||s.key==="ArrowDown")d=(c+1)%l.length;else if(s.key==="ArrowLeft"||s.key==="ArrowUp")d=(c-1+l.length)%l.length;else if(s.key==="Home")d=0;else if(s.key==="End")d=l.length-1;else return;let u=l[d];u instanceof HTMLButtonElement&&(s.preventDefault(),u.focus(),u.click())}),n.append(i)}return n.append(Ne()),ku(n,e),n}function ku(e,t){for(let n of e.querySelectorAll("[data-nc-choice]")){if(!(n instanceof HTMLButtonElement))continue;let a=n.dataset.ncChoice===t.value;n.setAttribute("aria-selected",a?"true":"false"),n.tabIndex=a?0:-1}}var Xl="http://www.w3.org/2000/svg",vb=33,gs=new WeakMap,xu=e=>`${((Math.max(-1,Math.min(1,Number(e)||0))+1)*50).toFixed(2)}%`;function wb(e){let t=Na(e.id,e.label);t.dataset.ncSlider="",t.dataset.ncPosition="",t.querySelector("label")?.removeAttribute("for");let n=document.createElement("div");n.setAttribute("role","img"),Object.assign(n.style,{gridArea:"range",position:"relative",height:"var(--nc-ui-slider-pitch)",display:"flex",alignItems:"center",gap:"var(--nc-ui-control-gap)"});let a=c=>{let d=document.createElement("span");return d.textContent=c,d.setAttribute("aria-hidden","true"),Object.assign(d.style,{fontFamily:"var(--nc-ui-font-readout)",fontSize:"var(--nc-ui-scale-size)",color:"var(--nc-ui-text-sub)"}),d},o=document.createElement("span");Object.assign(o.style,{position:"relative",flex:"1 1 auto",alignSelf:"stretch"});let i=c=>{let d=document.createElement("span");return Object.assign(d.style,{position:"absolute",top:"50%"},c),o.append(d),d};i({left:"0",right:"0",height:"var(--nc-ui-hairline)",background:"var(--nc-ui-slider-track)",transform:"translateY(-50%)"});let s=i({height:"var(--nc-ui-border-thick)",background:"var(--nc-ui-accent-tint)",transform:"translateY(-50%)"});i({left:"50%",width:"var(--nc-ui-hairline)",height:"var(--nc-ui-space-8)",background:"var(--nc-ui-text-sub)",transform:"translate(-50%, -50%)"});let l=i({width:"var(--nc-ui-space-8)",height:"var(--nc-ui-space-8)",borderRadius:"var(--nc-ui-radius-round)",background:"var(--nc-ui-accent)",boxShadow:"0 0 0 var(--nc-ui-space-3) var(--nc-ui-accent-faint)",transform:"translate(-50%, -50%)"});return l.dataset.ncDot="",n.append(a(e.ends?.[0]??"L"),o,a(e.ends?.[1]??"R")),t.insertBefore(n,t.querySelector("[data-nc-readout]")),t.append(Ne()),gs.set(t,{control:e,span:s,dot:l,shown:NaN,loop:0}),$u(t,e),t}function Ql(e,t){let n=gs.get(e);if(!n||t===n.shown)return;n.shown=t,n.dot.style.left=xu(t);let a=e.querySelector("[data-nc-readout]"),o=n.control.text?n.control.text(t):Yn(t);a&&(a.textContent=o),e.querySelector('[role="img"]')?.setAttribute("aria-label",`${n.control.label}: ${o}`)}function $u(e,t){let n=gs.get(e);if(!n)return;n.control=t;let[a,o]=t.range??[t.value,t.value];n.span.style.left=xu(Math.min(a,o)),n.span.style.width=`${((Math.min(1,Math.max(a,o))-Math.max(-1,Math.min(a,o)))*50).toFixed(2)}%`,n.shown=NaN,Ql(e,t.read?.()??t.value);let i=e.ownerDocument?.defaultView;if(n.loop||!t.read||!i?.requestAnimationFrame)return;let s=0,l=c=>{n.loop=0,!(!e.isConnected||!n.control.read)&&(c-s>=vb&&(s=c,Ql(e,n.control.read()??n.control.value)),n.loop=i.requestAnimationFrame(l))};n.loop=i.requestAnimationFrame(l)}function kb(e,t){let n=document.createElement("div");n.className="nc-slot-row",n.dataset.ncRow="",n.dataset.ncId=e.id;let a=document.createElement("div");a.className="nc-snap-row",a.setAttribute("role","group"),a.setAttribute("aria-label","Snapshots");for(let u=0;u<e.slots.length;u++){let p=e.slots[u],f=document.createElement("span");f.className="nc-snap-wrap";let m=document.createElement("button");m.type="button",m.className="nc-snap",m.dataset.ncSlot=String(u),m.textContent=p.label,m.title="Recall. Long-press to save or clear. Shift-click saves. Option-click clears.",f.append(m,wt()),xb(f,m,n,u,t),a.append(f)}let o=e.onSparkle?document.createElement("button"):null;o&&(o.type="button",o.className="nc-sparkle",o.setAttribute("aria-label","Surprise me"),o.innerHTML=gu(),o.append(wt()),o.addEventListener("click",()=>{Eu(n);let u=t(n);u?.type==="slotRow"&&u.onSparkle?.()}));let i=document.createElement("div");i.className="nc-field nc-morph-field",i.dataset.ncSlider="";let s=document.createElement("span");s.className="nc-label",s.textContent="Morph";let l=document.createElement("input");l.type="range",l.className="nc-range nc-morph",l.min="0",l.max="4",l.step="0.01",l.setAttribute("aria-label","Morph time"),l.addEventListener("input",()=>{let u=t(n);u?.type==="slotRow"&&u.onMorph(Number(l.value))});let c=document.createElement("span");c.className="nc-readout nc-morph-readout",c.dataset.ncMorph="",i.append(s,c,l);let d=document.createElement("div");return d.className="nc-slot-line",d.append(a,...o?[o]:[]),n.append(d,i,Ne()),Mu(n,t),Au(n,e),n}function Zl(e,t,n,a){let o=n(e);if(o?.type!=="slotRow")return;la(e);let i=a.shiftKey?"store":a.altKey?"clear":"recall";o.onSlot(t,i)}function xb(e,t,n,a,o){let i=0,s=0,l=0,c=!1,d=!1,u=!1,p=!1,f=()=>{window.clearTimeout(i),i=0},m=y=>{let k=y.clientX-s,v=y.clientY-l;k*k+v*v>Vl*Vl&&(c=!0,f())},g=()=>{p&&(p=!1,window.removeEventListener("pointermove",m),window.removeEventListener("pointerup",b),window.removeEventListener("pointercancel",h))},b=y=>{let k=i!==0&&!c&&!d;f(),g(),k&&(u=!0,Zl(n,a,o,y))},h=()=>{c=!0,f(),g()};e.addEventListener("pointerdown",y=>{y.button===0&&(g(),d=!1,c=!1,u=!1,s=y.clientX,l=y.clientY,f(),i=window.setTimeout(()=>{i=0,!c&&(d=!0,$b(n,t,a,o))},tb),p=!0,window.addEventListener("pointermove",m),window.addEventListener("pointerup",b),window.addEventListener("pointercancel",h))}),e.addEventListener("contextmenu",y=>y.preventDefault()),e.addEventListener("click",y=>{if(u||d||c){u=!1,d=!1,c=!1;return}Zl(n,a,o,y)})}function Mu(e,t){if(e.querySelector(".nc-slot-menu"))return;let n=document.createElement("div");n.className="nc-slot-menu",n.hidden=!0,n.setAttribute("role","menu"),n.setAttribute("aria-label","Slot");let a=Jl("Save","store"),o=Jl("Clear","clear");n.append(a,o);let i=document.createElement("div");i.className="nc-slot-scrim",i.hidden=!0,i.setAttribute("aria-hidden","true"),i.addEventListener("pointerdown",s=>{s.preventDefault(),s.stopPropagation(),la(e)}),i.addEventListener("click",s=>s.stopPropagation()),e.append(i,n),n.addEventListener("click",s=>{let l=s.target;if(!(l instanceof HTMLButtonElement))return;let c=t(e);if(c?.type!=="slotRow")return;let d=Number(n.dataset.ncIndex);l.dataset.ncSlotOp==="store"?(c.onSlot(d,"store"),la(e)):l.dataset.ncSlotOp==="clear"&&(c.onSlot(d,"clear"),la(e))}),e.addEventListener("keydown",s=>{s.key==="Escape"&&la(e)})}function Jl(e,t){let n=document.createElement("button");return n.type="button",n.className="nc-menu-btn",n.dataset.ncSlotOp=t,n.setAttribute("role","menuitem"),n.textContent=e,n}function $b(e,t,n,a){Mu(e,a);let o=e.querySelector(".nc-slot-menu");if(!(o instanceof HTMLElement))return;let i=e.querySelector(".nc-slot-scrim");i instanceof HTMLElement&&(i.hidden=!1),o.hidden=!1,o.dataset.ncIndex=String(n);let s=e.getBoundingClientRect(),l=t.getBoundingClientRect();o.style.left=`${l.left-s.left}px`,o.style.top=`${l.bottom-s.top}px`,o.querySelector("button")?.focus()}function la(e){let t=e.querySelector(".nc-slot-menu"),n=e.querySelector(".nc-slot-scrim");t instanceof HTMLElement&&(t.hidden=!0),n instanceof HTMLElement&&(n.hidden=!0)}function Au(e,t){for(let o of e.querySelectorAll("[data-nc-slot]")){if(!(o instanceof HTMLButtonElement))continue;let i=Number(o.dataset.ncSlot),s=t.slots[i];if(!s)continue;o.textContent=s.label,s.filled?o.dataset.filled="true":delete o.dataset.filled,s.active?o.dataset.active="true":delete o.dataset.active,s.edited?o.dataset.edited="true":delete o.dataset.edited,s.queued?o.dataset.queued="true":delete o.dataset.queued,s.queued&&s.pulse?o.dataset.pulse="true":delete o.dataset.pulse;let l=[s.filled?"saved":"empty",s.active?"playing":"",s.edited?"edited":"",s.queued?"queued, tap again to switch now":""];o.setAttribute("aria-label",[s.label,...l.filter(Boolean)].join(", "))}let n=e.querySelector(".nc-morph");n instanceof HTMLInputElement&&document.activeElement!==n&&(n.value=String(t.morph));let a=e.querySelector("[data-nc-morph]");a&&(a.textContent=t.morphText)}function Eu(e){let t=e.dataset.ncLastFill||null,n=um(t);e.dataset.ncLastFill=n;let a=pm(n);if(a)for(let[o,i]of Object.entries(a))e.style.setProperty(o,i)}function Mb(e,t){let n=document.createElement("button");n.type="button",n.className="nc-fill",n.dataset.ncFill="",n.textContent="Fill",n.title="Hold for a fill",n.setAttribute("aria-pressed","false");let a=!1,o=i=>{if(a===i)return;a=i,n.setAttribute("aria-pressed",i?"true":"false");let s=t(e);s?.type==="stepGrid"&&s.onFill?.(i)};n.addEventListener("pointerdown",i=>{i.button===0&&(i.preventDefault(),n.setPointerCapture?.(i.pointerId),o(!0))});for(let i of["pointerup","pointercancel","lostpointercapture","blur"])n.addEventListener(i,()=>o(!1));return n.addEventListener("keydown",i=>{i.key!==" "&&i.key!=="Enter"||(i.preventDefault(),i.repeat||o(!0))}),n.addEventListener("keyup",i=>{i.key!==" "&&i.key!=="Enter"||(i.preventDefault(),o(!1))}),n.addEventListener("contextmenu",i=>i.preventDefault()),n}function Ab(e,t){let n=document.createElement("div");n.className="nc-section",n.dataset.ncId=e.id;let a=document.createElement("div");a.className="nc-seg",a.setAttribute("role","radiogroup"),a.setAttribute("aria-label","Step tool");let o=h=>{let y=document.createElement("button");return y.type="button",y.setAttribute("role","radio"),y.textContent=h,a.append(y),y},i=o("Note"),s=o("Accent");s.dataset.ncAccentMode="";let l=h=>{for(let y of[i,s]){let k=y===h;y.setAttribute("aria-checked",k?"true":"false"),y.tabIndex=k?0:-1}};l(i);for(let h of[i,s])h.addEventListener("click",()=>l(h));a.addEventListener("keydown",h=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(h.key))return;h.preventDefault();let y=s.getAttribute("aria-checked")==="true"?i:s;l(y),y.focus()});let c=document.createElement("div");if(c.className="nc-step-tools",c.append(a),e.onFill&&c.append(Mb(n,t)),e.onClear){let h=document.createElement("button");h.type="button",h.className="nc-fill nc-clear",h.dataset.ncClear="",h.textContent=e.clearLabel??"Clear",h.title="Clear every step (Undo takes it back)",h.addEventListener("click",()=>{let y=t(n);y?.type==="stepGrid"&&y.onClear?.()}),c.append(h)}n.append(c);for(let h of e.rows){let y=document.createElement("div");y.className="nc-row",y.dataset.ncRow="";let k=document.createElement("button");k.type="button",k.className="nc-name",k.textContent=h.label,k.setAttribute("aria-label",`Select ${h.label}`),h.lane&&(k.dataset.ncLane=String((h.lane-1)%4+1));let v=!1,A=0;k.addEventListener("pointerdown",w=>{v=!1,!(w.pointerType==="mouse"||w.button!==0)&&(A=window.setTimeout(()=>{let M=t(n);M?.type!=="stepGrid"||!M.selectedRows||(v=!0,M.onSelectRow?.(M.rows.findIndex(E=>E.id===h.id),!0))},ub))});for(let w of["pointerup","pointercancel","pointerleave"])k.addEventListener(w,()=>window.clearTimeout(A));k.addEventListener("contextmenu",w=>{v&&w.preventDefault()}),k.addEventListener("click",w=>{let M=t(n);if(M?.type!=="stepGrid")return;if(v){v=!1;return}let E=M.rows.findIndex(z=>z.id===h.id),F=!!M.selectedRows&&(w.shiftKey||w.metaKey||w.ctrlKey);M.onSelectRow?.(E,F)}),k.addEventListener("keydown",w=>Eb(n,k,w));let S=[];for(let w of["mute","solo"]){if(!(w==="mute"?e.onMute:e.onSolo))continue;let M=document.createElement("span");M.className="nc-ms-wrap";let E=document.createElement("button");E.type="button",E.className="nc-ms",E.dataset.ncMs=w,E.textContent=w==="mute"?"M":"S",E.setAttribute("aria-label",`${w==="mute"?"Mute":"Solo"} ${h.label}`),M.append(E,wt()),M.addEventListener("click",()=>{let F=t(n);if(F?.type!=="stepGrid")return;let z=F.rows.findIndex(G=>G.id===h.id);(w==="mute"?F.onMute:F.onSolo)?.(z)}),S.push(M)}let x=document.createElement("div");x.className="nc-steps";for(let w=0;w<h.steps.length;w++){let M=document.createElement("span");M.className="nc-step-wrap";let E=document.createElement("button");E.type="button",E.className="nc-step",E.dataset.ncStep=`${h.id}:${w}`,E.setAttribute("aria-label",`${h.label} step ${w+1}`),M.append(E,wt()),M.addEventListener("click",F=>{let z=t(n);if(z?.type!=="stepGrid")return;let G=z.rows.findIndex(R=>R.id===h.id),D=s.getAttribute("aria-checked")==="true";z.onToggle(G,w,F.shiftKey||D)}),x.append(M)}if(e.onLength&&x.append(Sb(n,x,h,t)),y.append(...S,k,x),e.onDice){let w=document.createElement("button");w.type="button",w.className="nc-sparkle nc-row-dice",w.dataset.ncDice=h.id,w.setAttribute("aria-label",`Re-roll ${h.label}`),w.title=`Re-roll ${h.label}: new steps for this lane (Undo takes it back)`,w.innerHTML=Gl(),w.append(wt()),w.addEventListener("click",()=>{let M=t(n);M?.type==="stepGrid"&&M.onDice?.(M.rows.findIndex(E=>E.id===h.id))}),y.append(w)}y.addEventListener("click",w=>{if(w.target!==y)return;let M=t(n);M?.type==="stepGrid"&&M.onSelectRow?.(M.rows.findIndex(E=>E.id===h.id))}),ec(n,x,".nc-step-wrap",t,s,()=>h.id),n.append(y)}let d=document.createElement("div");d.className="nc-pads-head";let u=(h,y,k)=>{let v=document.createElement("button");return v.type="button",v.className=h,v.textContent=y,k&&v.setAttribute("aria-label",k),v},p=u("nc-pads-step","‹","Previous lane"),f=u("nc-pads-step","›","Next lane"),m=document.createElement(e.onLength?"button":"span");m.className="nc-pads-label",m.setAttribute("aria-live","polite"),e.onLength&&(m.type="button",m.dataset.ncLenToggle="",m.addEventListener("click",()=>{let h=t(n);h?.type==="stepGrid"&&(n.dataset.ncLenMode==="true"?delete n.dataset.ncLenMode:n.dataset.ncLenMode="true",wr(n,h))}));for(let[h,y]of[[p,-1],[f,1]])h.addEventListener("click",()=>{let k=t(n);if(k?.type!=="stepGrid"||k.rows.length===0)return;let v=k.rows.length;k.onSelectRow?.(((Ga(k)+y)%v+v)%v)});if(d.append(p,m,f),e.onDice){let h=u("nc-pads-step nc-pads-dice","","Re-roll lane");h.dataset.ncPadsDice="",h.innerHTML=Gl(),h.addEventListener("click",()=>{let y=t(n);if(y?.type!=="stepGrid")return;let k=Ga(y);k>=0&&y.onDice?.(k)}),d.append(h)}if(e.transport){let h=u("nc-pads-play","Play");h.dataset.ncPadsPlay="",h.addEventListener("click",()=>{let y=t(n);y?.type==="stepGrid"&&y.transport?.onToggle()}),d.append(h)}n.append(d);let g=document.createElement("div");g.className="nc-pads",g.setAttribute("role","group");let b=Math.max(0,...e.rows.map(h=>h.steps.length));for(let h=0;h<b;h++){let y=document.createElement("button");y.type="button",y.className="nc-pad",y.dataset.ncPad=String(h),y.textContent=String(h+1),y.addEventListener("click",k=>{let v=t(n);if(v?.type!=="stepGrid")return;let A=Ga(v);if(A<0)return;if(n.dataset.ncLenMode==="true"){v.onLength?.(A,h+1);return}let S=s.getAttribute("aria-checked")==="true";v.onToggle(A,h,k.shiftKey||S)}),g.append(y)}return ec(n,g,".nc-pad",t,s,()=>{let h=t(n);return h?.type==="stepGrid"?h.rows[Ga(h)]?.id:void 0}),n.append(g),n.append(Ne()),wr(n,e),n}function Ga(e){let t=e.rows.findIndex(n=>n.id===e.selectedRow);return t>=0?t:e.rows.length>0?0:-1}function ec(e,t,n,a,o,i){let s="on",l=!0,c=-1,d=(u,p)=>{let f=u.rows[c]?.steps[p];!f||p>=u.rows[c].length||(u.onSet?u.onSet(c,p,s,l):!!f[s]!==l&&u.onToggle(c,p,s==="accent"))};Vg(t,n,u=>{let p=a(e);if(p?.type==="stepGrid"){if(e.dataset.ncLenMode==="true"&&t.classList.contains("nc-pads")){if(u.kind!=="paint")return;let f=p.rows.findIndex(m=>m.id===i());f>=0&&p.rows[f].length!==u.pad+1&&p.onLength?.(f,u.pad+1);return}if(u.kind==="paint"){if(u.phase==="start"){let f=i();c=p.rows.findIndex(g=>g.id===f);let m=p.rows[c]?.steps[u.pad];if(!m)return;s=o.getAttribute("aria-checked")==="true"?"accent":"on",l=!m[s]}d(p,u.pad)}else if(u.kind==="long"){let f=i(),m=p.rows.findIndex(b=>b.id===f),g=t.querySelectorAll(n)[u.pad];m>=0&&g instanceof HTMLElement&&p.onLongPress?.(m,u.pad,g)}}})}function Eb(e,t,n){if(n.key!=="ArrowDown"&&n.key!=="ArrowUp"&&n.key!=="Home"&&n.key!=="End")return;let a=[...e.querySelectorAll(".nc-name")],o=a.indexOf(t),i=o;n.key==="ArrowDown"?i=o+1:n.key==="ArrowUp"?i=o-1:n.key==="Home"?i=0:i=a.length-1;let s=a[i];!(s instanceof HTMLElement)||s===t||(n.preventDefault(),s.focus(),s.click())}function Sb(e,t,n,a){let o=document.createElement("button");o.type="button",o.className="nc-len-handle",o.dataset.ncLen=n.id,o.setAttribute("role","slider"),o.setAttribute("aria-valuemin","1"),o.setAttribute("aria-valuemax",String(n.steps.length)),o.append(wt());let i=d=>{let u=a(e);if(u?.type!=="stepGrid")return;let p=u.rows.findIndex(g=>g.id===n.id),f=u.rows[p];if(!f)return;let m=Math.max(1,Math.min(f.steps.length,d));m!==f.length&&u.onLength?.(p,m)},s=d=>{let u=[...t.querySelectorAll(".nc-step")],p=1;return u.forEach((f,m)=>{let g=f.getBoundingClientRect();g.width>0&&d>=g.left+g.width/2&&(p=m+1)}),p},l=d=>i(s(d.clientX)),c=()=>{window.removeEventListener("pointermove",l),window.removeEventListener("pointerup",c),window.removeEventListener("pointercancel",c),delete o.dataset.dragging};return o.addEventListener("pointerdown",d=>{d.button===0&&(d.preventDefault(),o.dataset.dragging="true",window.addEventListener("pointermove",l),window.addEventListener("pointerup",c),window.addEventListener("pointercancel",c))}),o.addEventListener("keydown",d=>{let u=a(e);if(u?.type!=="stepGrid")return;let p=u.rows.find(m=>m.id===n.id);if(!p)return;let f={ArrowLeft:p.length-1,ArrowDown:p.length-1,ArrowRight:p.length+1,ArrowUp:p.length+1,Home:1,End:p.steps.length};d.key in f&&(d.preventDefault(),i(f[d.key]))}),o}var Ni=new WeakMap,Ka=new WeakMap;function Tb(e){return e?(Ka.has(e)||(Ka.set(e,Ji(e)),zd(t=>{Ka.set(e,t);for(let n of e.querySelectorAll("[data-nc-velocity]"))vr(n,Number(n.getAttribute("data-nc-velocity")))},e)),Ka.get(e)):"light"}function vr(e,t){let n=typeof t=="number"&&Number.isFinite(t)?t:null,a=n===null?null:Tb(e.ownerDocument),o=n===null?null:`${a} ${n}`;if(!(Ni.has(e)&&Ni.get(e)===o)){if(Ni.set(e,o),n===null){for(let i of Object.keys(Al(1)))e.style.removeProperty(i);e.removeAttribute("data-nc-velocity");return}e.setAttribute("data-nc-velocity",String(n));for(let[i,s]of Object.entries(Al(n,Ml[a]??Ml.light)))e.style.setProperty(i,s)}}function tc(e,t){let n=typeof t?.mark=="string"?t.mark.trim().slice(0,2):"";n?e.dataset.ncMark!==n&&(e.dataset.ncMark=n):"ncMark"in e.dataset&&delete e.dataset.ncMark}function wr(e,t){let n=t.rows.some(u=>u.solo),a=e.querySelector("[data-nc-clear]");a&&a.textContent!==(t.clearLabel??"Clear")&&(a.textContent=t.clearLabel??"Clear");let o=e.querySelector(".nc-pads"),i=t.rows.find(u=>u.id===t.selectedRow)??t.rows[0],s=e.querySelector(".nc-pads-label"),l=e.dataset.ncLenMode==="true"&&!!t.onLength;s instanceof HTMLElement&&i&&(s.textContent=l?`${i.label} · ${i.length}`:i.label,t.onLength&&(s.setAttribute("aria-pressed",l?"true":"false"),s.setAttribute("aria-label",l?`${i.label} length ${i.length} steps: tap or drag the pads to set the end, tap here when done`:`${i.label}, ${i.length} steps: tap to set the length`)));let c=e.querySelector("[data-nc-pads-dice]");c instanceof HTMLElement&&i&&(c.setAttribute("aria-label",`Re-roll ${i.label}`),c.title=`Re-roll ${i.label}: new steps for this lane (Undo takes it back)`);let d=e.querySelector("[data-nc-pads-play]");if(d instanceof HTMLElement){let u=!!t.transport?.playing,p=t.transport?.label??(u?"Stop":"Play");d.textContent!==p&&(d.textContent=p),d.setAttribute("aria-pressed",u?"true":"false");let f=t.transport?.ariaLabel;f?d.setAttribute("aria-label",f):d.removeAttribute("aria-label")}if(o instanceof HTMLElement&&i){o.setAttribute("aria-label",`${i.label} steps`),i.lane&&(o.dataset.ncLane=String((i.lane-1)%4+1)),i.mute||n&&!i.solo?o.dataset.silent="true":delete o.dataset.silent;let u=i.length>0?(t.playhead%i.length+i.length)%i.length:-1;for(let p of o.querySelectorAll("[data-nc-pad]")){let f=Number(p.getAttribute("data-nc-pad")),m=i.steps[f];p instanceof HTMLButtonElement&&(p.hidden=!m||!l&&f>=i.length,l&&f>=i.length?p.dataset.out="true":delete p.dataset.out,l&&f===i.length-1?p.dataset.end="true":delete p.dataset.end,p.setAttribute("aria-label",`${i.label} step ${f+1}${m?.markLabel?`, ${m.markLabel}`:""}`),tc(p,m),p.setAttribute("aria-pressed",m?.on?"true":"false"),m?.accent?p.dataset.accent="true":delete p.dataset.accent,m?.dim?p.dataset.dim="true":delete p.dataset.dim,vr(p,m?.velocity),t.playhead>=0&&f===u?p.dataset.playhead="true":delete p.dataset.playhead)}}for(let u of t.rows){for(let m=0;m<u.steps.length;m++){let g=u.steps[m],b=e.querySelector(`[data-nc-step="${u.id}:${m}"]`);if(!(b instanceof HTMLButtonElement))continue;let h=b.closest(".nc-row");if(h instanceof HTMLElement){t.selectedRow===u.id?h.dataset.selected="true":delete h.dataset.selected;let A=t.selectedRow!==u.id&&(t.selectedRows??[]).includes(u.id);A?h.dataset.picked="true":delete h.dataset.picked;let S=h.querySelector(".nc-name");S instanceof HTMLElement&&(S.setAttribute("aria-pressed",t.selectedRow===u.id||A?"true":"false"),S.textContent!==u.label&&(S.textContent=u.label,S.setAttribute("aria-label",`Select ${u.label}`))),u.mute||n&&!u.solo?h.dataset.silent="true":delete h.dataset.silent;for(let x of h.querySelectorAll("[data-nc-ms]")){let w=x.getAttribute("data-nc-ms")==="mute"?u.mute:u.solo;x.setAttribute("aria-pressed",w?"true":"false")}}b.setAttribute("aria-pressed",g.on?"true":"false");let y=`${u.label} step ${m+1}${g.markLabel?`, ${g.markLabel}`:""}`;b.getAttribute("aria-label")!==y&&b.setAttribute("aria-label",y),tc(b,g),g.accent?b.dataset.accent="true":delete b.dataset.accent,g.dim?b.dataset.dim="true":delete b.dataset.dim,m%4===0?b.dataset.bar="true":delete b.dataset.bar,typeof g.velocity=="number"?(b.dataset.velocity="true",b.style.setProperty("--level",`${Math.round(Math.max(0,Math.min(1,g.velocity))*100)}%`)):(delete b.dataset.velocity,b.style.removeProperty("--level")),vr(b,g.velocity);let k=t.playhead>=0&&u.length>0?(t.playhead%u.length+u.length)%u.length:-1;m===k?b.dataset.playhead="true":delete b.dataset.playhead;let v=!!t.onLength&&t.selectedRow===u.id;b.hidden=m>=u.length&&!v,m>=u.length&&v?b.dataset.out="true":delete b.dataset.out}let p=e.querySelector(`[data-nc-len="${u.id}"]`),f=e.querySelector(`[data-nc-step="${u.id}:${Math.max(0,u.length-1)}"]`)?.closest(".nc-step-wrap");if(p instanceof HTMLElement&&f&&f.nextElementSibling!==p){let m=document.activeElement===p;f.after(p),m&&p.focus()}p instanceof HTMLElement&&(p.setAttribute("aria-valuenow",String(u.length)),p.setAttribute("aria-label",`${u.label} length, ${u.length} steps`),p.title=`${u.label}: drag to set the length (${u.length} steps)`)}}function Lb(e){let t=document.createElement("div");t.className="nc-field",t.dataset.ncId=e.id;let n=document.createElement("span");n.className="nc-label",n.textContent=e.label;let a=document.createElement("canvas");return a.className="nc-canvas",a.dataset.ncId=e.id,a.dataset.ncPaint=e.paint,e.bare&&(t.dataset.ncBare=""),t.append(n,a,Ne()),Su(t,a,e),t}var Cb=33,nc=new WeakMap;function Su(e,t,n){let a=nc.get(e);a||(a={control:n,loop:0,shown:NaN},nc.set(e,a)),a.control=n,a.shown=NaN;let o=e.ownerDocument?.defaultView;if(a.loop||n.paint!=="filter"||!n.live||!n.swing||!o?.requestAnimationFrame)return;let i=0,s=l=>{a.loop=0;let c=a.control;if(!(!e.isConnected||!c.live||!c.swing)){if(l-i>=Cb){i=l;let d=c.live()??c.hz;d!==a.shown&&(a.shown=d,rs(t,c))}a.loop=o.requestAnimationFrame(s)}};a.loop=o.requestAnimationFrame(s)}function Fb(e,t){let n=document.createElement("div");n.className="nc-strip",n.dataset.ncId=e.id,n.setAttribute("role","group"),n.setAttribute("aria-label",e.label),e.master&&(n.dataset.ncMaster="");let a=document.createElement("div");a.className="nc-strip-hd";let o=document.createElement("span");o.className="nc-strip-name",o.dataset.ncStripName="";let i=!e.master&&typeof e.onFold=="function",s=null;i&&(n.dataset.ncFoldable="",s=Du(),s.dataset.ncStripHide="",s.addEventListener("click",()=>{let v=t(n);v?.type==="strip"&&(v.onFold?.(v.folded!==!0),document.activeElement!==s&&s.focus())})),a.append(o);let l=null;if(!e.master&&typeof e.onMove=="function"){l=document.createElement("button"),l.type="button",l.className="nc-strip-grip",l.dataset.ncStripGrip="",l.setAttribute("aria-keyshortcuts","Alt+ArrowLeft Alt+ArrowRight");let v=document.createElement("span");v.className="nc-strip-grip-dots",v.setAttribute("aria-hidden","true"),l.append(v),l.addEventListener("keydown",A=>{if(A.key!=="ArrowLeft"&&A.key!=="ArrowRight"||A.ctrlKey||A.metaKey||A.shiftKey)return;let S=t(n);S?.type==="strip"&&(A.preventDefault(),S.onMove?.(A.key==="ArrowLeft"?-1:1))})}if(l&&typeof e.onShade=="function"&&(l.setAttribute("aria-haspopup","dialog"),l.addEventListener("click",()=>ic(n,l,t))),!e.master&&typeof e.onShade=="function"&&a.addEventListener("contextmenu",v=>{v.pointerType==="touch"||v.pointerType==="pen"||v.target instanceof Element&&v.target.closest("input, .nc-strip-remove")||(v.preventDefault(),ic(n,a,t,{x:v.clientX,y:v.clientY}))}),e.onRemove){let v=document.createElement("button");v.type="button",v.className="nc-strip-remove",v.dataset.ncStripRemove="",v.textContent="×",v.addEventListener("click",()=>{let A=t(n);A?.type==="strip"&&A.onRemove?.(v)}),a.append(v)}let c=document.createElement("div");if(c.className="nc-strip-hacks",e.onHacks){let v=document.createElement("span");v.className="nc-hacks-wrap";let A=document.createElement("button");A.type="button",A.className="nc-hacks",A.dataset.ncHacks="",v.append(A,wt()),v.addEventListener("click",()=>{let S=t(n);S?.type==="strip"&&S.onHacks?.()}),c.append(v)}let d=document.createElement("div");if(d.className="nc-strip-ms",e.onSendsView){let v=document.createElement("span");v.className="nc-hacks-wrap nc-sends-view-wrap";let A=document.createElement("button");A.type="button",A.className="nc-hacks nc-sends-view",A.dataset.ncSendsView="",v.append(A,wt()),v.addEventListener("click",()=>{let S=t(n);S?.type==="strip"&&S.onSendsView?.()}),d.append(v)}for(let v of["mute","solo"]){if(!(v==="mute"?e.onMute:e.onSolo))continue;let A=document.createElement("span");A.className="nc-ms-wrap";let S=document.createElement("button");S.type="button",S.className="nc-ms",S.dataset.ncMs=v,S.textContent=v==="mute"?"M":"S",A.append(S,wt()),A.addEventListener("click",()=>{let x=t(n);x?.type==="strip"&&(v==="mute"?x.onMute:x.onSolo)?.()}),d.append(A)}let u=document.createElement("div");u.className="nc-strip-sends";for(let v of e.sends??[])u.append(gn({...v,type:"knob",compact:!0},t));let p=document.createElement("div");p.className="nc-strip-pan",e.pan&&p.append(gn(bs(e),t));let f=document.createElement("div");f.className="nc-strip-body";let m=document.createElement("span");m.className="nc-scale",m.setAttribute("aria-hidden","true");for(let v of e.ticks??[]){let A=document.createElement("span");A.className="nc-scale-tick",A.style.setProperty("--tick-pos",String(v.value)),A.textContent=v.label,m.append(A)}let g=Cm({label:`${e.label} level`,value:e.value,step:e.step,valueText:e.valueText,onChange:v=>{let A=t(n);A?.type==="strip"&&A.onChange(v)},onReset:()=>{let v=t(n);v?.type==="strip"&&oc(v)}}),b=qm({channels:e.channels===2?2:1,label:e.label,onClear:()=>{let v=t(n);v?.type==="strip"&&v.onClipClear?.()}});if(f.append(m,g.el,b.el),i){let v=document.createElement("button");v.type="button",v.className="nc-ui-fx-fold nc-strip-fold",v.dataset.ncStripFold="",v.setAttribute("aria-expanded","false");let A=document.createElement("span");A.className="nc-strip-fold-cap",A.setAttribute("aria-hidden","true");let S=document.createElement("span");S.className="nc-ui-fx-fold-name",S.dataset.ncStripFoldName="";let x=document.createElement("span");x.className="nc-strip-fold-pan",x.setAttribute("aria-hidden","true"),x.hidden=!e.pan,v.append(A,x,S),v.addEventListener("click",()=>{let w=t(n);if(w?.type!=="strip")return;w.onFold?.(!1);let M=n.querySelector("[data-nc-strip-hide]");M instanceof HTMLElement&&M.focus()}),f.prepend(v)}let h=document.createElement("button");h.type="button",h.className="nc-strip-db",h.dataset.ncReadout="";let y=0;h.addEventListener("click",v=>{let A=t(n);A?.type!=="strip"||!A.onTypeIn||(window.clearTimeout(y),v.detail===0?ac(n,h,t):v.detail===1&&(y=window.setTimeout(()=>ac(n,h,t),Db)))}),h.addEventListener("dblclick",()=>{window.clearTimeout(y);let v=t(n);v?.type==="strip"&&oc(v)});let k=document.createElement("div");return k.className="nc-strip-trim",e.trim&&k.append(gn(ys(e),t)),s&&n.append(s),l&&n.append(l),n.append(a,k,c,d,u,p,f,h,Ne()),Cu(n,e),n}function bs(e){let t=e.pan;return{type:"knob",id:t.id,label:t.label??"L R",ariaLabel:t.ariaLabel??`${e.label} pan`,min:-1,max:1,step:t.step??.05,value:t.value,valueText:t.valueText??zb(t.value),defaultValue:0,compact:!0,bipolar:!0,help:t.help,onChange:n=>t.onChange(n)}}function ys(e){let t=e.trim,n=t.min??-12,a=t.max??24;return{type:"knob",id:t.id,label:t.label??"Trim",ariaLabel:t.ariaLabel??`${e.label} trim`,min:n,max:a,step:t.step??.5,value:t.value,valueText:t.valueText??Nb(t.value),defaultValue:t.defaultValue??0,origin:0,compact:!0,bipolar:!0,help:t.help,onChange:o=>t.onChange(o)}}function Nb(e){let t=Math.round((Number(e)||0)*10)/10;if(t===0)return"0 dB";let n=Number.isInteger(t)?String(Math.abs(t)):Math.abs(t).toFixed(1);return`${t>0?"+":"−"}${n} dB`}function zb(e){let t=Math.round(Math.min(1,Math.max(-1,e))*100);return t===0?"C":t<0?`L ${-t}`:`R ${t}`}var Db=250;function ac(e,t,n){let a=n(e);if(a?.type!=="strip"||!a.onTypeIn||e.querySelector(".nc-strip-db-input"))return;let o=document.createElement("input");o.type="text",o.className="nc-strip-db-input",o.inputMode="decimal",o.spellcheck=!1,o.autocomplete="off",o.value=a.valueText??Yn(a.value),o.setAttribute("aria-label",`${a.label} level in dB: type a value, Enter to set, Escape to cancel`),t.hidden=!0,t.after(o),o.focus(),o.select?.();let i=!1,s=l=>{if(i)return;i=!0;let c=o.value;if(o.remove(),t.hidden=!1,l){let d=n(e);d?.type==="strip"&&d.onTypeIn?.(c)}t.focus?.()};o.addEventListener("keydown",l=>{l.key==="Enter"?(l.preventDefault(),s(!0)):l.key==="Escape"&&(l.preventDefault(),s(!1))}),o.addEventListener("blur",()=>s(!1))}function Bb(e,t){let n=document.createElement("div");n.className="nc-strip-add",n.dataset.ncId=e.id;let a=document.createElement("span");a.className="nc-strip-add-face",a.setAttribute("aria-hidden","true");let o=document.createElement("span");o.className="nc-strip-add-plus",o.textContent="+";let i=document.createElement("span");i.className="nc-strip-add-label",a.append(o,i);let s=document.createElement("select");return s.className="nc-strip-add-select",s.addEventListener("change",()=>{let l=t(n),c=s.value;Lu(s),l?.type==="stripAdd"&&c&&l.onAdd(c)}),n.append(a,s,Ne()),Tu(n,e),n}function Tu(e,t){let n=e.querySelector(".nc-strip-add-label");n&&(n.textContent=t.label);let a=e.querySelector("select");if(!(a instanceof HTMLSelectElement))return;a.setAttribute("aria-label",t.ariaLabel??t.label);let o=[{value:"",label:t.ariaLabel??t.label,disabled:!0},...t.options],i=u=>u.parentElement?.tagName==="OPTGROUP"?u.parentElement.getAttribute("label"):"",s=[...a.querySelectorAll("option")].map(u=>`${u.value}|${u.textContent}|${u.disabled}|${i(u)}`).join(","),l=o.map(u=>`${u.value}|${u.label}|${u.disabled===!0}|${u.group??""}`).join(",");if(s===l)return;let c=u=>{let p=document.createElement("option");return p.value=u.value,p.textContent=u.label,p.disabled=u.disabled===!0,p},d=new Map;for(let u of o)u.group&&d.set(u.group,[...d.get(u.group)??[],u]);a.replaceChildren(...o.filter(u=>!u.group).map(c),...[...d].map(([u,p])=>{let f=document.createElement("optgroup");return f.setAttribute("label",u),f.append(...p.map(c)),f})),Lu(a)}function Lu(e){let t=e.options[0];t&&(t.selected=!0)}function oc(e){e.onReset?e.onReset():typeof e.defaultValue=="number"&&e.onChange(e.defaultValue)}function Cu(e,t){let n=e.querySelector("[data-nc-strip-name]");n&&n.textContent!==t.label&&(n.textContent=t.label);let a=e.querySelector("[data-nc-strip-remove]");a&&(a.setAttribute("aria-label",`Remove ${t.label}`),a.title=`Remove ${t.label}`),e.setAttribute("aria-label",t.label),e.toggleAttribute("data-nc-sends-hidden",t.sendsHidden===!0);let o=e.querySelector(".nc-fader"),i=o?Fm(o):void 0;i&&(i.configure({step:t.step}),i.set(t.value),i.setText(t.valueText),i.setLabel(`${t.label} level`)),Rm(e.querySelector(".nc-meter")??void 0)?.setLabel(t.label);let s=e.querySelector(".nc-strip-db");if(s instanceof HTMLElement){let g=t.valueText??Yn(t.value);s.textContent!==g&&(s.textContent=g),s.setAttribute("aria-label",`${t.label} level ${g}`);let b=t.resetText?`Double-click: back to ${t.resetText}`:"Double-click to reset";s.title=t.onTypeIn?`Click to type a value. ${b}`:b}for(let g of e.querySelectorAll("[data-nc-ms]")){let b=g.getAttribute("data-nc-ms"),h=b==="mute"?t.mute===!0:t.solo===!0;g.setAttribute("aria-pressed",h?"true":"false"),g.setAttribute("aria-label",`${b==="mute"?"Mute":"Solo"} ${t.label}`)}let l=e.querySelector("[data-nc-hacks]");if(l){let g=t.hacksLabel??"Hacks";l.textContent!==g&&(l.textContent=g),l.setAttribute("aria-pressed",t.hacks===!0?"true":"false"),l.setAttribute("aria-label",`${g}: ${t.label}`),l.toggleAttribute("data-nc-empty",t.hacksEmpty===!0)}let c=e.querySelector("[data-nc-sends-view]");if(c){let g=t.sendsViewLabel??"Sends";c.textContent!==g&&(c.textContent=g),c.setAttribute("aria-pressed",t.sendsView===!0?"true":"false"),c.setAttribute("aria-label",`${g}: ${t.sendsView===!0?"hide":"show"} the send effects`),c.toggleAttribute("data-nc-empty",t.sendsViewEmpty===!0),Ze(c,t.sendsViewHelp)}let d=e.querySelector("[data-nc-strip-grip]");d instanceof HTMLElement&&(d.setAttribute("aria-label",`Move ${t.label}`),d.title=t.moveHelp??"Drag to move this channel");let u=Fu(t);if(u?e.dataset.ncShade=String(u):delete e.dataset.ncShade,t.silent?e.dataset.silent="true":delete e.dataset.silent,delete e.dataset.ncIdentity,(t.trim||t.trimRow)&&!t.trimHidden?e.dataset.ncTrim="":delete e.dataset.ncTrim,t.trim){let g=e.querySelector(`.nc-strip-trim [data-nc-id="${_n(t.trim.id)}"]`);g&&dt(g,ys(t))}if(t.pan){e.style.setProperty("--nc-strip-pan",String(t.pan.value));let g=e.querySelector(`.nc-strip-pan [data-nc-id="${_n(t.pan.id)}"]`);g&&dt(g,bs(t))}let p=!t.master&&typeof t.onFold=="function"&&t.folded===!0;p?e.dataset.ncFolded="true":delete e.dataset.ncFolded;let f=e.querySelector("[data-nc-strip-hide]");f instanceof HTMLElement&&(Bu(f,p,t.label),Ze(f,t.foldHelp));let m=e.querySelector("[data-nc-strip-fold]");if(m instanceof HTMLElement){m.hidden=!p,m.setAttribute("aria-label",`Expand ${t.label}`);let g=m.querySelector("[data-nc-strip-fold-name]");g&&g.textContent!==t.label&&(g.textContent=t.label),Ze(m,t.foldedHelp??t.foldHelp)}}function Fu(e){let t=e?.shade;return!e?.master&&Number.isInteger(t)&&t>=1&&t<=Nu?t:0}var Nu=8,Ya=null;function ic(e,t,n,a){Ya?.();let o=n(e);if(o?.type!=="strip")return null;let i=e.ownerDocument,s=i.defaultView??globalThis,l=i.createElement("div");l.className="nc-strip-menu",l.dataset.ncStripMenu="",l.setAttribute("role","dialog"),l.setAttribute("aria-label",`${o.label}: shade and place`);let c=i.createElement("div");c.className="nc-strip-menu-title",c.id=`nc-strip-menu-title-${String(o.id).replace(/[^\w-]/g,"")}`,c.textContent="Shade";let d=i.createElement("div");d.className="nc-strip-menu-shades",d.setAttribute("role","radiogroup"),d.setAttribute("aria-labelledby",c.id);let u=Fu(o),p=e.querySelector("[data-nc-strip-grip]")??t,f=(y=!1)=>{if(Ya!==f)return;Ya=null;let k=l.contains(i.activeElement);l.remove(),i.removeEventListener("keydown",g,!0),i.removeEventListener("pointerdown",b,!0),s.removeEventListener("resize",h),(y||k)&&p?.isConnected&&p.focus?.({preventScroll:!0})},m=[0,...Array.from({length:Nu},(y,k)=>k+1)].map(y=>{let k=i.createElement("button");return k.type="button",k.setAttribute("role","radio"),k.setAttribute("aria-checked",y===u?"true":"false"),k.setAttribute("tabindex",y===u?"0":"-1"),k.dataset.ncShadeChoice=String(y),y===0?(k.textContent="Auto",k.setAttribute("aria-label","Auto: alternate light and dark"),k.title="Auto: alternate light and dark"):(k.textContent=String(y),k.setAttribute("aria-label",`Shade ${y}`),k.style.setProperty("--nc-swatch",`var(--nc-ui-strip-shade-${y})`)),k.addEventListener("click",()=>{let v=n(e);f(!0),v?.type==="strip"&&v.onShade?.(y===0?null:y)}),k});if(d.append(...m),d.addEventListener("keydown",y=>{let k=m.indexOf(i.activeElement);if(k<0)return;let v=-1;y.key==="ArrowRight"||y.key==="ArrowDown"?v=(k+1)%m.length:y.key==="ArrowLeft"||y.key==="ArrowUp"?v=(k-1+m.length)%m.length:y.key==="Home"?v=0:y.key==="End"&&(v=m.length-1),!(v<0)&&(y.preventDefault(),m[k].setAttribute("tabindex","-1"),m[v].setAttribute("tabindex","0"),m[v].focus())}),l.append(c,d),typeof o.onMove=="function"){let y=[...e.parentElement?.children??[]].filter(v=>v.classList?.contains("nc-strip")&&!v.hasAttribute("data-nc-master")),k=y.indexOf(e);for(let[v,A,S]of[[-1,"Move left","Alt ←"],[1,"Move right","Alt →"]]){let x=i.createElement("button");x.type="button",x.className="nc-strip-menu-item",x.dataset.ncStripMove=v<0?"left":"right";let w=i.createElement("span");w.textContent=A;let M=i.createElement("kbd");M.textContent=S,M.setAttribute("aria-hidden","true"),x.append(w,M),x.disabled=v<0?k<=0:k<0||k>=y.length-1,x.addEventListener("click",()=>{let E=n(e);f(!0),E?.type==="strip"&&E.onMove?.(v)}),l.append(x)}}i.body.append(l),(()=>{let y=t.getBoundingClientRect?.()??{bottom:0,right:0},k=l.offsetWidth,v=l.offsetHeight,A=s.innerWidth||i.documentElement.clientWidth||k,S=s.innerHeight||i.documentElement.clientHeight||v,x=a?a.x:y.right-k,w=a?a.y:y.bottom+4;x=Math.max(4,Math.min(x,A-k-4)),w+v>S-4&&(w=Math.max(4,(a?a.y:y.top)-v-4)),l.style.left=`${Math.round(x)}px`,l.style.top=`${Math.round(w)}px`})();let g=y=>{if(y.key==="Escape")y.preventDefault(),y.stopPropagation(),f(!0);else if(y.key==="Tab"&&l.contains(i.activeElement)){let k=[...l.querySelectorAll("button:not([disabled])")].filter(A=>A.getAttribute("tabindex")!=="-1"),v=(k.indexOf(i.activeElement)+(y.shiftKey?-1:1)+k.length)%k.length;y.preventDefault(),k[v]?.focus()}},b=y=>{l.contains(y.target)||f(!1)},h=()=>f(!1);return i.addEventListener("keydown",g,!0),i.addEventListener("pointerdown",b,!0),s.addEventListener("resize",h),Ya=f,(m.find(y=>y.getAttribute("tabindex")==="0")??m[0]).focus({preventScroll:!0}),{el:l,close:()=>f(!1)}}var kr=typeof ResizeObserver=="function"?new ResizeObserver(qb):null;function qb(e){for(let t of e){if(!t.target.isConnected){kr.unobserve(t.target);continue}let n=t.target.parentElement;n?.classList.contains("nc-ui-fx")&&Rb(n)}}function Rb(e){let t=e.querySelector(":scope > :is(.nc-ui-fx-hd, .nc-ui-fx-name)"),n=e.querySelector(":scope > .nc-eq"),a=t instanceof HTMLElement?t.offsetHeight:0,o=n instanceof HTMLElement?n.offsetHeight:0,i=Number.parseFloat(getComputedStyle(e).rowGap)||0;e.style.setProperty("--nc-fx-hd-h",`${a}px`),e.style.setProperty("--nc-fx-pin-h",`${a+o+i}px`)}function Pb(e){if(kr)for(let t of e.querySelectorAll(":scope > :is(.nc-ui-fx-hd, .nc-ui-fx-name, .nc-eq)"))kr.observe(t)}function Ib(e,t){let n=document.createElement("div");n.className="nc-ui-fx",n.dataset.ncId=e.id,n.dataset.ncDepth=String(e.depth);let a=document.createElement("h3");a.className="nc-ui-fx-name",a.id=`${e.id}-name`,a.textContent=e.title;let o=typeof e.onFold=="function",i=!!e.meter,s=typeof e.onRemove=="function";if(e.on===void 0&&!o&&!So(e)&&!i&&!s)n.append(a);else{let l=document.createElement("div");if(l.className="nc-ui-fx-hd",l.append(a),i&&l.append(Ru(n,"head")),e.on!==void 0){let c=as({checked:e.on,labelledBy:a.id,onChange:d=>{let u=t(c.el);u?.type==="fx"&&u.onToggle?.(d)}});c.el.dataset.ncFxSwitch="",l.append(c.el)}o&&l.append(_b(n,t)),So(e)&&l.append(Ub(n,t)),s&&l.append(Vb(t)),n.append(l)}if(o&&n.prepend(Hb(n,t)),i&&Pu(n,e),i&&e.gauge){let l=Ig(n.ownerDocument);Ze(l,e.gauge.help),n.append(l),Iu(n,e,t)}for(let l of e.controls)n.append(gn(l,t));if(e.more?.length){let l=document.createElement("details");l.className="nc-ui-more";let c=document.createElement("summary");c.textContent=e.moreLabel??"More",l.append(c);for(let d of e.more)l.append(gn(d,t));n.append(l)}return n.append(Ne()),Ou(n,e),Pb(n),n}var Ob=e=>typeof e.getClientRects=="function"?e.getClientRects().length>0:!e.hidden;function zu(e){let t=e.querySelector(":scope > [data-nc-fx-fold]"),n=e.querySelector("[data-nc-fx-hide]"),a=e.dataset.ncFolded==="true"&&t&&Ob(t)?t:n;a instanceof HTMLElement&&document.activeElement!==a&&a.focus()}function _b(e,t){let n=Du();return n.dataset.ncFxHide="",n.addEventListener("click",()=>{let a=t(n);a?.type==="fx"&&(a.onFold?.(a.folded!==!0),zu(e))}),n}function Du(){let e=document.createElement("button");e.type="button",e.className="nc-fold-toggle";let t=document.createElement("span");return t.className="nc-fold-tri",t.setAttribute("aria-hidden","true"),e.append(t),e}function Bu(e,t,n){e.setAttribute("aria-expanded",t?"false":"true"),e.setAttribute("aria-label",`${t?"Expand":"Minimize"} ${n}`),e.title=t?"Expand":"Minimize"}function Hb(e,t){let n=document.createElement("button");n.type="button",n.className="nc-ui-fx-fold",n.dataset.ncFxFold="",n.setAttribute("aria-expanded","false");let a=document.createElement("span");a.className="nc-ui-fx-fold-state",a.dataset.ncFxFoldState="";let o=document.createElement("span");o.className="nc-ui-fx-fold-name",o.dataset.ncFxFoldName="";let i=document.createElement("span");return i.className="nc-fold-tri",i.setAttribute("aria-hidden","true"),n.append(i,a,o),e.querySelector(':scope > .nc-ui-fx-hd > [data-nc-fx-level="head"]')&&n.append(Ru(e,"fold")),n.addEventListener("click",()=>{let s=t(n);if(s?.type==="fx"){if(s.folded!==!0){let l=e.parentElement?.querySelector(':scope > .nc-ui-fx[data-nc-max="row"]')?.querySelector(":scope > .nc-ui-fx-hd > [data-nc-fx-max]");if(l instanceof HTMLElement){l.click();return}}s.onFold?.(!1),zu(e)}}),n}var Xn=new Set;function io(e,t){let n=e.defaultView;typeof n?.requestAnimationFrame=="function"?n.requestAnimationFrame(t):setTimeout(t,16)}var So=e=>e.maximize===!0||e.maximize!==!1&&e.controls.some(t=>t.type==="eqGraph"||t.type==="levelSteps"),jb="(max-width: 768px)";function Wb(){let e=document.createElement("span");e.className="nc-fx-max-icon",e.setAttribute("aria-hidden","true");for(let t=0;t<4;t++)e.append(document.createElement("i"));return e}function Ub(e,t){let n=document.createElement("button");return n.type="button",n.className="nc-fx-max",n.dataset.ncFxMax="",n.dataset.ncMaxToggle="",n.append(Wb()),n.addEventListener("click",()=>{let a=t(n);a?.type==="fx"&&(qu(e,a,!Xn.has(a.id)),n.focus())}),n}function Vb(e){let t=document.createElement("button");return t.type="button",t.className="nc-fx-remove",t.dataset.ncFxRemove="",t.textContent="×",t.addEventListener("click",()=>{let n=e(t);n?.type==="fx"&&n.onRemove?.(t)}),t}function qu(e,t,n){n?Xn.add(t.id):Xn.delete(t.id),vs(e,t)}function Gb(e,t){t?.type==="fx"&&Xn.has(t.id)&&qu(e,t,!1)}function Kb(e){return e.ownerDocument.defaultView?.matchMedia?.(jb).matches?"tall":e.closest('[data-nc-layout="console"] [data-nc-area="fx"]')?"row":"over"}function vs(e,t){let n=e.querySelector(":scope > .nc-ui-fx-hd > [data-nc-fx-max]"),a=So(t)&&Xn.has(t.id)&&!(typeof t.onFold=="function"&&t.folded===!0);if(n instanceof HTMLElement&&(n.hidden=!So(t)||typeof t.onFold=="function"&&t.folded===!0,e.hasAttribute("data-nc-maxable")===n.hidden&&(e.toggleAttribute("data-nc-maxable",!n.hidden),io(e.ownerDocument,()=>{for(let s of e.querySelectorAll(".nc-eq"))s instanceof HTMLElement&&Kn(s)})),n.setAttribute("aria-pressed",a?"true":"false"),n.setAttribute("aria-label",`${a?"Restore":"Maximize"} ${t.title}`),n.title=a?"Restore (Esc)":"Maximize",Ze(n,t.maxHelp)),!a){e.dataset.ncMax&&rc(e);return}if(!e.isConnected){let s=()=>e.isConnected&&Xn.has(t.id)&&vs(e,t);queueMicrotask(()=>{e.isConnected?s():io(e.ownerDocument,s)});return}let o=Kb(e),i=[...e.children].filter(s=>s.matches?.(".nc-field, [data-nc-slider]")).length;i>0&&e.style.setProperty("--nc-fx-dials",String(i)),e.dataset.ncMax!==o&&(e.dataset.ncMax&&rc(e),e.dataset.ncMax=o,o==="over"&&Yb(e,t)),Xb(e.ownerDocument),o==="over"&&ws(e),io(e.ownerDocument,()=>{for(let s of e.querySelectorAll(".nc-eq"))s instanceof HTMLElement&&Kn(s)})}function rc(e){let t=e.dataset.ncMax;delete e.dataset.ncMax,e.style.removeProperty("--nc-fx-dials"),t==="over"&&(e.previousElementSibling?.matches(".nc-fx-ghost")&&e.previousElementSibling.remove(),e.querySelector(":scope > .nc-ui-fx-hd > .nc-fx-close")?.remove(),e.style.removeProperty("left"),e.style.removeProperty("top"),e.style.removeProperty("width"),e.removeAttribute("role"),e.removeAttribute("aria-label")),io(e.ownerDocument,()=>{for(let n of e.querySelectorAll(".nc-eq"))n instanceof HTMLElement&&Kn(n)})}function Yb(e,t){let n=document.createElement("div");n.className="nc-fx-ghost",n.setAttribute("aria-hidden","true"),n.style.height=`${e.offsetHeight}px`,e.before(n),e.setAttribute("role","region"),e.setAttribute("aria-label",`${t.title}, maximized`);let a=document.createElement("button");a.type="button",a.className="nc-fx-close",a.textContent="×",a.setAttribute("aria-label",`Close ${t.title}`),a.title="Close (Esc)",a.addEventListener("click",()=>{let o=e.querySelector("[data-nc-fx-max]");o instanceof HTMLElement&&o.click()}),e.querySelector(":scope > .nc-ui-fx-hd")?.append(a)}function ws(e){let t=e.previousElementSibling,n=e.closest(".nc-module");if(!(t instanceof HTMLElement)||!t.matches(".nc-fx-ghost")||!(n instanceof HTMLElement))return;let a=n.parentElement instanceof HTMLElement?n.parentElement:n,o=e.ownerDocument.defaultView,i=Number.parseFloat(o?.getComputedStyle(a).columnGap??"")||0,s=ag(t.getBoundingClientRect(),n.getBoundingClientRect(),a.getBoundingClientRect(),i,o?.innerWidth??Number.POSITIVE_INFINITY);e.style.left=`${s.left}px`,e.style.top=`${s.top}px`,e.style.width=`${s.width}px`}var sc=new WeakSet;function Xb(e){sc.has(e)||(sc.add(e),e.addEventListener("keydown",t=>{if(t.key!=="Escape"||t.defaultPrevented)return;let n=[...e.querySelectorAll(".nc-ui-fx[data-nc-max]")],a=(n.find(o=>o.contains(e.activeElement))??n[n.length-1])?.querySelector("[data-nc-fx-max]");a instanceof HTMLElement&&(t.preventDefault(),a.click())}),e.defaultView?.addEventListener("resize",()=>{for(let t of e.querySelectorAll('.nc-ui-fx[data-nc-max="over"]'))t instanceof HTMLElement&&ws(t)}))}var xr=new WeakMap;function Ru(e,t){let n=zg(e.ownerDocument);return n.dataset.ncFxLevel=t,n}function Pu(e,t){let n=[...e.querySelectorAll("[data-nc-fx-level]")];if(!n.length)return;for(let o of n)Ze(o,t.meterHelp);let a=xr.get(e);a?a.set(t.meter):xr.set(e,Rg(n,t.meter))}var $r=new WeakMap;function Iu(e,t,n){let a=e.querySelector(":scope > .nc-comp-gauge");if(!a)return;let o=()=>{let l=n?n(e):null;return l?.type==="fx"?l:t},i={source:t.meter??null,threshold:()=>o().gauge?.threshold?.()??null,on:()=>o().on!==!1},s=$r.get(e);s?s.set(i):$r.set(e,Wg(a,i))}function Ou(e,t){(t.meter||xr.has(e))&&Pu(e,t),$r.has(e)&&Iu(e,t,null);let n=e.querySelector(".nc-ui-fx-name");n&&(n.textContent=t.title);let a=e.querySelector("[data-nc-fx-switch]");a&&a.setAttribute("aria-checked",t.on?"true":"false"),t.on===!1?e.dataset.ncDim="true":delete e.dataset.ncDim;let o=typeof t.onFold=="function"&&t.folded===!0;o?e.dataset.ncFolded="true":delete e.dataset.ncFolded,t.foldSlim===!0?e.dataset.ncFoldSlim="":delete e.dataset.ncFoldSlim;let i=e.querySelector("[data-nc-fx-hide]");i instanceof HTMLElement&&(Bu(i,o,t.title),Ze(i,t.foldHelp)),vs(e,t);let s=e.querySelector(":scope > .nc-ui-fx-hd > [data-nc-fx-remove]");if(s instanceof HTMLElement){let c=t.removeLabel??`Remove ${t.title}`;s.hidden=o,s.setAttribute("aria-label",c),s.title=c}let l=e.querySelector(":scope > [data-nc-fx-fold]");if(l instanceof HTMLElement){let c=t.on===void 0?"":t.on?"On":"Off";l.hidden=!o,l.setAttribute("aria-label",`Expand ${t.title}${c?`, ${c.toLowerCase()}`:""}`),l.dataset.on=t.on===!0?"true":"false";let d=l.querySelector("[data-nc-fx-fold-state]");d&&(d.textContent=c,d.hidden=c==="");let u=l.querySelector("[data-nc-fx-fold-name]");u&&(u.textContent=t.title),Ze(l,t.foldHelp)}}function Ze(e,t){t?e.setAttribute("data-nc-help",t):e.removeAttribute("data-nc-help")}function _n(e){return e.replace(/["\\]/g,"\\$&")}function Qb(e,t){for(let n of e.querySelectorAll("canvas")){if(!(n instanceof HTMLCanvasElement))continue;let a=t.find(o=>o.type==="canvas"&&o.id===n.dataset.ncId);a?.type==="canvas"&&rs(n,a)}for(let n of e.querySelectorAll(".nc-eq"))n instanceof HTMLElement&&Kn(n);for(let n of e.querySelectorAll('.nc-ui-fx[data-nc-max="over"]'))n instanceof HTMLElement&&ws(n);ab(e)}var Zb=Xt["toast-duration"];function Jb({message:e,actionLabel:t}){return t?`${e}, ${t}`:String(e)}function e0(e,t,n,a){let o=l=>({top:l,bottom:l+n}),i=l=>e.some(c=>c&&c.bottom>l.top&&c.top<l.bottom),s=o(t-a-n);return i(s)?i(o(a))?"bottom":"top":"bottom"}function t0(e,t,n,a,o,i){let s=e.bottom+o,l=Math.max(i,Math.min(e.left,a-i-n.width));for(let c=!0,d=0;c&&d<8;d++){c=!1;for(let u of t)u&&u.bottom>s&&u.top<s+n.height&&u.right>l&&u.left<l+n.width&&(s=u.bottom+o,c=!0)}return{top:s,left:l}}var lc="data-nc-ui-toast-live";function n0(e,t){let n=t.querySelector(`[${lc}]`);return n||(n=e.createElement("div"),n.setAttribute(lc,""),n.setAttribute("aria-live","polite"),n.setAttribute("aria-atomic","true"),n.setAttribute("role","status"),n.className="nc-ui-toast-live",t.appendChild(n)),n}function _u({message:e,actionLabel:t,onAction:n,duration:a=Zb,onClose:o,avoid:i=[],anchor:s,host:l,document:c=globalThis.document}={}){l=l??c.body;let d=c.defaultView??globalThis,u=c.createElement("div");u.className="nc-ui-toast",u.setAttribute("data-state","enter");let p=c.createElement("span");p.className="nc-ui-toast-message",p.textContent=e,u.appendChild(p);let f=null;t&&(f=c.createElement("button"),f.type="button",f.className="nc-ui-toast-action",f.textContent=t,u.appendChild(f)),l.appendChild(u);let m="open",g=P=>P&&typeof P.getBoundingClientRect=="function"?P.getBoundingClientRect():null,b=g(u),h=b?.height||44,y=d.getComputedStyle?.(u),k=Number.parseFloat(y?.getPropertyValue(hn("toast-offset")))||16,v=Number.parseFloat(y?.getPropertyValue(hn("toast-anchor-gap")))||8,A=g(s),S=d.innerHeight??0,x=i.map(g).filter(Boolean),w=A&&A.bottom>0&&A.top<S?t0(A,x,{width:b?.width||0,height:h},d.innerWidth??0,v,k):null;w&&w.top+h<=S?(u.setAttribute("data-placement","anchor"),u.style.top=`${w.top+(d.scrollY??0)}px`,u.style.left=`${w.left+(d.scrollX??0)}px`):u.setAttribute("data-placement",e0(x,S,h,k));let M=d.requestAnimationFrame?.bind(d)??(P=>setTimeout(P,16));M(()=>M(()=>{m==="open"&&u.setAttribute("data-state","open")})),n0(c,l).textContent=Jb({message:e,actionLabel:t});let E,F,z=new Promise(P=>{F=P}),G=P=>{clearTimeout(E),E=setTimeout(()=>Q("timeout"),P)},D=a,R=Date.now(),_=()=>{m==="open"&&(clearTimeout(E),D=Math.max(0,D-(Date.now()-R)))},Y=()=>{m==="open"&&(R=Date.now(),G(D))};u.addEventListener("pointerenter",_),u.addEventListener("pointerleave",Y),u.addEventListener("focusin",_),u.addEventListener("focusout",Y),f?.addEventListener("click",()=>{if(m==="open")try{n?.()}finally{Q("action")}}),Number.isFinite(a)&&G(a);function Q(P="close"){if(m!=="open")return;m="closing",clearTimeout(E),u.setAttribute("data-state","closing"),o?.(P);let O=d.getComputedStyle?.(u),ae=O?Math.max(0,...String(O.transitionDuration||"").split(",").map(ee=>Number.parseFloat(ee)*(ee.trim().endsWith("ms")?1:1e3)||0)):0,X=()=>{m!=="gone"&&(m="gone",u.remove(),F(P))};u.addEventListener("transitionend",X),setTimeout(X,ae+50)}return{el:u,close:Q,closed:z}}var To="data-nc-help";function a0(e,t,n,a=0,o=6,i=8){let s=e.top-o-t.height,l=s>=a+i?"above":"below",c=l==="above"?s:e.bottom+o,d=Math.max(i,Math.min(e.left,n-i-t.width));return{top:Math.round(c),left:Math.round(d),side:l}}var zi=new WeakMap;function o0(e){let t=parseFloat(e.defaultView?.getComputedStyle(e.documentElement).getPropertyValue("--nc-host-top")??"");return Number.isFinite(t)?t:0}function i0({document:e=globalThis.document,delay:t=1e3}={}){if(!e)return{uninstall(){},hide(){}};let n=zi.get(e);if(n)return n;let a=e.defaultView,o=null,i=null,s,l=!1,c,d=null,u=!1,p=0,f=()=>{clearTimeout(s),u&&!l&&(p=Date.now()+1500),u=!1,o&&(o.hidden=!0,delete o.dataset.pinned)},m=()=>{f(),clearTimeout(c),i=null,d=null,l=!1},g=(w,M)=>{clearTimeout(s),d=M;let E=Date.now()<p?Math.min(t,300):t;s=setTimeout(()=>{i===w&&w.isConnected&&!l&&y(w)&&(u=!0)},E)},b=w=>({x:Number(w.clientX)||0,y:Number(w.clientY)||0}),h=(w,M,E)=>!w||Math.hypot(w.x-M.x,w.y-M.y)>E,y=(w,M)=>{let E=M??w.getAttribute(To);if(!E)return!1;o||(o=e.createElement("div"),o.className="nc-ui-help",o.setAttribute("role","tooltip"),o.dataset.testid="nc-help",o.style.position="fixed",o.style.pointerEvents="none",o.style.zIndex="6",e.body.appendChild(o)),o.textContent=E,o.hidden=!1,o.style.visibility="hidden",o.style.top="0px",o.style.left="0px";let F=w.getBoundingClientRect(),z=a0(F,{width:o.offsetWidth,height:o.offsetHeight},a.innerWidth,o0(e));return o.style.top=`${z.top}px`,o.style.left=`${z.left}px`,o.dataset.side=z.side,o.style.visibility="",!0},k=w=>{if(l||w.pointerType==="touch")return;let M=w.target&&w.target.closest?w.target.closest(`[${To}]`):null;M!==i&&(m(),!(!M||w.buttons)&&(i=M,g(M,b(w))))},v=w=>{if(l||w.pointerType==="touch"||!i)return;if(w.buttons){f(),d=null;return}let M=b(w);u?h(d,M,8)&&(f(),g(i,M)):h(d,M,4)&&g(i,M)},A=w=>{!l&&!w.relatedTarget&&m()},S=w=>{(l||w.key==="Escape")&&m()};e.addEventListener("pointerover",k),e.addEventListener("pointermove",v,{passive:!0}),e.addEventListener("pointerout",A),e.addEventListener("pointerdown",m,!0),e.addEventListener("keydown",S),a.addEventListener("scroll",m,!0),a.addEventListener("blur",m);let x={hide:m,pin(w,M,{ms:E=0}={}){return m(),!w||!w.isConnected||!y(w,M)?!1:(l=!0,o.dataset.pinned="",E>0&&(c=setTimeout(m,E)),!0)},uninstall(){m(),e.removeEventListener("pointerover",k),e.removeEventListener("pointermove",v),e.removeEventListener("pointerout",A),e.removeEventListener("pointerdown",m,!0),e.removeEventListener("keydown",S),a.removeEventListener("scroll",m,!0),a.removeEventListener("blur",m),o?.remove(),o=null,zi.delete(e)}};return zi.set(e,x),x}var r0="(max-width: 768px)",s0='<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M2 3.25h12v1.5H2zM2 7.25h12v1.5H2zM2 11.25h12v1.5H2z"/></svg>',l0='button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',c0=0;function d0({panel:e,button:t,label:n="Menu",media:a=r0}){let o=e.ownerDocument,i=o.defaultView??globalThis;e.classList.add("nc-page-menu"),e.id||(e.id=`nc-page-menu-${++c0}`);let s=t??o.createElement("button");t||(s.type="button",s.innerHTML=s0),s.classList.add("nc-page-menu-btn"),s.setAttribute("aria-label",n),s.setAttribute("aria-expanded","false"),s.setAttribute("aria-controls",e.id);let l=()=>e.hasAttribute("data-nc-open");function c(){l()||(e.setAttribute("data-nc-open",""),s.setAttribute("aria-expanded","true"),o.addEventListener("keydown",u,!0),o.addEventListener("pointerdown",p,!0),[...e.querySelectorAll(l0)].find(h=>!h.hidden&&h.getClientRects?.().length!==0)?.focus?.({preventScroll:!0}))}function d({focus:h}={}){if(!l())return;let y=e.contains(o.activeElement);e.removeAttribute("data-nc-open"),s.setAttribute("aria-expanded","false"),o.removeEventListener("keydown",u,!0),o.removeEventListener("pointerdown",p,!0),(h??y)&&s.focus?.({preventScroll:!0})}function u(h){h.key==="Escape"&&(h.preventDefault(),h.stopPropagation(),d({focus:!0}))}function p(h){let y=h.target;y instanceof i.Node&&(e.contains(y)||s.contains(y))||d({focus:!1})}let f=()=>l()?d({focus:!0}):c(),m=h=>{let y=h.target,k=y instanceof i.Element?y.closest("button"):null;!k||!e.contains(k)||k.closest("[data-nc-menu-stay]")||d({focus:!0})};s.addEventListener("click",f),e.addEventListener("click",m);let g=i.matchMedia?.(a),b=()=>{g?.matches||d({focus:!1})};return g?.addEventListener?.("change",b),{button:s,panel:e,open:c,close:d,isOpen:l,destroy(){d({focus:!1}),s.removeEventListener("click",f),e.removeEventListener("click",m),g?.removeEventListener?.("change",b)}}}var ks="netcomposer.rhythm.hidden.v1",Ft=new WeakMap;function Di(){try{return globalThis.localStorage??null}catch{return null}}function Hu(e,t=ks){try{let n=JSON.parse(e?.getItem(t)??"[]");return new Set(Array.isArray(n)?n.filter(a=>typeof a=="string"):[])}catch{return new Set}}function cc(e,t,n,a=ks){let o=Hu(e,a);n?o.add(t):o.delete(t);try{e?.setItem(a,JSON.stringify([...o]))}catch{}}function xs(e){let t=[...e.controls??[],...(e.sections??[]).flatMap(o=>o.controls)],n=[],a=o=>{if(n.push(o),o.type==="group")for(let i of o.controls)a(i);o.type==="fx"&&n.push(...o.controls,...o.more??[]),o.type==="strip"&&(n.push(...(o.sends??[]).map(i=>({...i,type:"knob",compact:!0}))),o.pan&&n.push(bs(o)),o.trim&&n.push(ys(o)))};for(let o of t)a(o);return n}function ju(e,t){if(!(!e||!t))return xs(e).find(n=>n.id===t)}function u0(e){return`${`${e.layout??""}:${(e.sections??[]).map(t=>`${t.id}${t.panel?":panel":""}${t.area?`@${t.area}`:""}`).join(",")}`}#${xs(e).map(t=>t.type==="stepGrid"?`stepGrid:${t.id}:${t.rows.map(n=>`${n.id}/${n.steps.length}`).join(",")}${t.onMute?":m":""}${t.onSolo?":s":""}`:t.type==="moves"?`moves:${t.id}:${t.groups.map(n=>`${n.id}=${n.moves.map(a=>a.id).join("+")}`).join(",")}`:t.type==="padGrid"?`padGrid:${t.id}:${t.pads.length}:${t.columns??2}`:t.type==="slotRow"?`slotRow:${t.id}:${t.slots.length}${t.onSparkle?":spark":""}`:t.type==="button"?`button:${t.id}${t.onSparkle?":spark":""}`:t.type==="select"?`select:${t.id}:${t.options.map(n=>`${n.group?`${n.group}/`:""}${n.value}${n.disabled?"!":""}`).join(",")}`:t.type==="strip"?`strip:${t.id}:${t.channels??1}:${t.master?"master":""}:${t.onMute?"m":""}${t.onSolo?"s":""}${t.onRemove?"x":""}${t.onHacks?"h":""}${t.onFold?"f":""}${t.pan?`p=${t.pan.id}`:""}${t.trim?`t=${t.trim.id}`:""}:${(t.sends??[]).map(n=>n.id).join(",")}:${(t.ticks??[]).map(n=>`${n.label}@${n.value}`).join(",")}`:t.type==="group"?`group:${t.id}:${t.controls.map(n=>n.id).join(",")}`:t.type==="fx"?`fx:${t.id}:${t.depth}:${t.on===void 0?"":"sw"}${t.onFold?":fold":""}${t.onRemove?":x":""}:${t.controls.map(n=>n.id).join(",")}/${(t.more??[]).map(n=>n.id).join(",")}`:`${t.type}:${t.id}`).join("|")}`}function p0(e,t){if(!t.title)return;if(!t.panel){let i=document.createElement("h3");i.className="nc-ui-fx-name",i.textContent=t.title,e.append(i);return}let n=document.createElement("div");n.className="nc-panel-hd";let a=document.createElement("h3");a.className="nc-panel-title",a.textContent=t.title;let o=document.createElement("span");o.className="nc-panel-subject",o.dataset.ncPanelSubject="",n.append(a,o),e.append(n),Wu(e,t)}function Wu(e,t){if(!t.panel)return;let n=[...e.children].find(i=>i.classList.contains("nc-panel-hd")),a=n?.querySelector(".nc-panel-title"),o=n?.querySelector(".nc-panel-subject");a&&(a.textContent=t.title??""),o&&(o.textContent=t.subject??""),t.lane?e.dataset.ncLane=String(t.lane):delete e.dataset.ncLane}function h0(e){let t=e.closest?.(".nc-module");if(!(t instanceof HTMLElement))return;let n=Ft.get(t),a=e.getAttribute?.("data-nc-id")??e.closest?.("[data-nc-id]")?.getAttribute("data-nc-id");return ju(n,a)}function f0(e,t,n){let a=t.sections??[{id:"main",controls:t.controls??[]}],o=u0(t);if(e.dataset.ncSignature===o){for(let i of a){let s=e.querySelector(`[data-nc-section="${uc(i.id)}"]`);s&&Wu(s,i);for(let l of i.controls){let c=e.querySelector(`[data-nc-id="${uc(l.id)}"]`);c instanceof Element&&dt(c,l)}s instanceof HTMLElement&&Mr(s,i,n)}return}e.dataset.ncSignature=o,e.replaceChildren(),t.layout==="console"?e.dataset.ncLayout="console":delete e.dataset.ncLayout;for(let i of a){let s=document.createElement("div");s.className="nc-section",s.dataset.ncSection=i.id,i.inset&&(s.dataset.ncInset="true"),i.area&&(s.dataset.ncArea=i.area),i.label&&(s.setAttribute("role","group"),s.setAttribute("aria-label",i.label)),i.panel&&(s.dataset.ncPanel="true",s.setAttribute("role","region"),i.title&&s.setAttribute("aria-label",i.title)),p0(s,i);let l=i.panel?document.createElement("div"):s;i.panel&&(l.className="nc-panel-body",s.append(l));for(let c of i.controls)l.append(gn(c,h0));e.append(s),Mr(s,i,n)}}function Uu(e,t,n){let a=t>0?Math.max(1,Math.ceil(e/t)):1,o=Number.isFinite(n)?Math.trunc(n):0;return{pages:a,page:Math.min(a-1,Math.max(0,o))}}var m0="(max-width: 768px)",Vu=new WeakMap;function dc(e){let t=document.createElement("button");t.type="button",t.className="nc-fx-page-btn",t.dataset.ncFxPage=e;let n=e==="prev"?"Previous effects page":"Next effects page";t.setAttribute("aria-label",n),t.title=e==="prev"?"Previous page":"Next page";let a=document.createElement("span");return a.className="nc-fx-page-icon",a.setAttribute("aria-hidden","true"),t.append(a),t}function g0(e,t){let n=[...e.children].find(d=>d.classList.contains("nc-fx-pager"));if(n)return n;let a=document.createElement("div");a.className="nc-fx-pager",a.dataset.ncFxPager="",a.setAttribute("role","group"),a.setAttribute("aria-label","Effects pages");let o=dc("prev"),i=dc("next"),s=document.createElement("span");s.className="nc-fx-page-count",s.dataset.ncFxPageCount="",s.setAttribute("aria-hidden","true");let l=document.createElement("span");l.className="nc-ui-toast-live",l.dataset.ncFxPageLive="",l.setAttribute("aria-live","polite"),a.append(o,s,i,l);let c=(d,u)=>{let p=Vu.get(e);if(!p||u.getAttribute("aria-disabled")==="true")return;let f=e.querySelectorAll(":scope > .nc-ui-fx").length,{page:m}=Uu(f,p.pageSize,(t.pages.get(p.id)??0)+d);t.pages.set(p.id,m),p.onPage?.(m),Mr(e,{...p,page:m},t),u.getAttribute("aria-disabled")==="true"&&e.ownerDocument.activeElement===u&&(u===o?i:o).focus(),t.redraw()};return o.addEventListener("click",()=>c(-1,o)),i.addEventListener("click",()=>c(1,i)),e.prepend(a),a}function Mr(e,t,n){Vu.set(e,t);let a=[...e.querySelectorAll(":scope > .nc-ui-fx")],o=t.pageSize??0,{pages:i,page:s}=Uu(a.length,o,t.page??n.pages.get(t.id)??0);if(o>0&&n.pages.set(t.id,s),i<=1){for(let h of[...e.children])h.classList.contains("nc-fx-pager")&&h.remove();delete e.dataset.ncPaged;for(let h of a)delete h.dataset.ncOffPage;return}e.dataset.ncPaged="";let l=e.ownerDocument.defaultView?.matchMedia?.(m0).matches===!0,c=e.closest(".nc-module");a.forEach((h,y)=>{let k=Math.floor(y/o)!==s;if(k?h.dataset.ncOffPage="":delete h.dataset.ncOffPage,k&&!l){let v=c instanceof HTMLElement?Ft.get(c):void 0;Gb(h,ju(v,h.dataset.ncId))}});let d=g0(e,n),u=d.querySelector('[data-nc-fx-page="prev"]'),p=d.querySelector('[data-nc-fx-page="next"]');u.setAttribute("aria-disabled",s===0?"true":"false"),p.setAttribute("aria-disabled",s===i-1?"true":"false");let f=d.querySelector("[data-nc-fx-page-count]"),m=`${s+1} / ${i}`;f.textContent!==m&&(f.textContent=m);let g=d.querySelector("[data-nc-fx-page-live]"),b=`Effects page ${s+1} of ${i}`;g.textContent!==b&&(g.textContent=b)}function uc(e){return e.replace(/["\\]/g,"\\$&")}function b0(e,t=ks){Id();let n=document.createElement("section");n.className="nc nc-module",n.dataset.ncModule=e.id,n.dataset.ncOpen="true",n.dataset.ncPlace="adjacent",n.dataset.ncShade="1",e.lead&&(n.dataset.ncLead=""),e.compact&&(n.dataset.ncCompact="");let a=Hu(Di(),t).has(e.id),o=document.createElement("header");o.className="nc-module-hd",o.dataset.ncRow="";let i=document.createElement("h2");i.className="nc-title",i.id=`${e.id}-title`;let s=document.createElement("span");s.className="nc-module-end";let l=document.createElement("button");l.type="button",l.className="nc-hide",l.dataset.ncHide="";let c=document.createElement("span");c.className="nc-index",c.dataset.ncIndex="";let d=as({labelledBy:i.id,onChange:k=>(Ft.get(n)??e).onToggle?.(k)});d.el.dataset.ncModuleSwitch="",s.append(d.el,l,c);let u=document.createElement("span");u.className="nc-snap-msg",u.dataset.ncStatus="",o.append(i,u,s);let p=document.createElement("div");p.className="nc-module-body",p.id=`${e.id}-body`;let f=document.createElement("button");f.type="button",f.className="nc-slim";let m=document.createElement("span");m.className="nc-slim-lines",f.append(m);let g=document.createElement("i");g.className="nc-token-probe",g.dataset.ncProbe="",n.append(g,o,p,f),n.setAttribute("aria-labelledby",i.id);let b=k=>{let v=Ft.get(n)??e;n.dataset.ncOpen=k?"false":"true",p.hidden=k,f.hidden=!k,l.textContent=k?"+":"−",l.setAttribute("aria-expanded",k?"false":"true"),l.setAttribute("aria-controls",p.id),l.setAttribute("aria-label",`${k?"Show":"Hide"} ${v.title}`),l.title=k?"Show":"Hide",k?n.dataset.ncSlim="":delete n.dataset.ncSlim};l.addEventListener("click",()=>{let k=n.dataset.ncOpen==="true";cc(Di(),(Ft.get(n)??e).id,k,t),b(k),Ar(n.parentElement)}),f.addEventListener("click",()=>{cc(Di(),(Ft.get(n)??e).id,!1,t),b(!1),Ar(n.parentElement)});let h={pages:new Map,redraw:()=>y.redraw()},y={el:n,update(k){Ft.set(n,k),k.compact?n.dataset.ncCompact="":delete n.dataset.ncCompact,i.textContent=k.title,u.textContent=k.status??"",k.status!==void 0?u.setAttribute("aria-live","polite"):u.removeAttribute("aria-live"),m.textContent=k.summary??k.title,d.el.hidden=k.on===void 0,d.set(k.on===!0),k.on===!1?p.dataset.ncDim="true":delete p.dataset.ncDim,f.setAttribute("aria-label",`Show ${k.title}`),f0(p,k,h),b(p.hidden),y.redraw()},redraw(){let k=Ft.get(n);k&&Qb(n,xs(k))}};return Ft.set(n,e),b(a),y.update(e),typeof ResizeObserver<"u"&&new ResizeObserver(()=>y.redraw()).observe(n),zd(()=>y.redraw(),n.ownerDocument),y}function y0(e,t,n="adjacent"){Id(e.ownerDocument),e.classList.add("nc-stack"),e.dataset.ncLayout=n==="stack"?"stack":"adjacent",e.replaceChildren();let a=n==="stack"?"stack":"adjacent";t.forEach((o,i)=>{let s=i%4+1;o.el.dataset.ncShade=String(s),o.el.dataset.ncPlace=a;let l=o.el.querySelector("[data-nc-index]");l&&(l.textContent=String(s).padStart(2,"0")),e.append(o.el),o.redraw()}),Ar(e)}function Ar(e){if(!(e instanceof HTMLElement))return;if(e.dataset.ncLayout!=="adjacent"){e.style.removeProperty("--astrid-cols"),delete e.dataset.ncStackLast;return}let t=[...e.children].filter(i=>i instanceof HTMLElement&&i.classList.contains("nc-module")),n=t.some(i=>i.hasAttribute("data-nc-lead")),a=t.map(i=>i.hasAttribute("data-nc-slim")?r("module-slim-column"):n?i.hasAttribute("data-nc-lead")?"minmax(0, var(--astrid-lead-fr, 30fr))":"minmax(0, var(--astrid-rest-fr, 23.333fr))":"minmax(0, 1fr)");e.style.setProperty("--astrid-cols",a.join(" "));let o=t.filter(i=>!i.hasAttribute("data-nc-slim"));n&&t.length===4&&o.length===4?e.dataset.ncStackLast="true":delete e.dataset.ncStackLast}const ba=-48,pc=24,v0=-1,Er=32,w0=250,k0=1200,x0=.2,Gu=1.5,$0=[-48,-24,-12,0],Sr="−",hc=e=>e>0?20*Math.log10(e):-1/0;function $a(e){return e>ba?e>=0?1:(e-ba)/-ba:0}function Ku(e){return e>0?e>=pc?1:e/pc:0}function Tr(e,t=!1){if(t)return`${e>.05?Sr:""}${Math.abs(e).toFixed(1)} dB`;if(!(e>ba))return"—";const n=Math.round(e*10)/10;return`${n<0?Sr:n>0?"+":""}${Math.abs(n).toFixed(1)}`}function ot(e,t,n){const a=e.createElement("span");return a.className=t,n!==void 0&&(a.textContent=n),a}function M0(e=globalThis.document){E0(e);const t=e.createElement("div");t.className="nc-comp-gauge",t.setAttribute("aria-hidden","true");for(const[a,o]of[["in","In"],["gr","GR"],["out","Out"]]){t.append(ot(e,"nc-comp-gauge-label",o));const i=ot(e,"nc-comp-gauge-bar");i.dataset.ncGauge=a,i.append(ot(e,"nc-comp-gauge-fill"),ot(e,"nc-comp-gauge-peak")),a!=="gr"&&i.append(ot(e,"nc-comp-gauge-hot")),a==="in"&&i.append(ot(e,"nc-comp-gauge-th")),t.append(i,ot(e,"nc-comp-gauge-val",a==="gr"?Tr(0,!0):Tr(-1/0)))}const n=ot(e,"nc-comp-gauge-ticks");for(const a of $0){const o=ot(e,"",a===0?"0":`${Sr}${-a}`);o.style.left=`${$a(a)*100}%`,n.append(o)}return t.append(ot(e,""),n,ot(e,"")),t}const A0=`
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
`;function E0(e){if(!e?.head||e.head.querySelector("style[data-nc-comp-gauge]"))return;const t=e.createElement("style");t.dataset.ncCompGauge="",t.textContent=A0,e.head.append(t)}const Lo=new WeakMap,fc=new WeakMap;function mc(e,t,n){const a=e.ownerDocument?.defaultView;if(typeof a?.getComputedStyle!="function")return n;const o=String(a.getComputedStyle(e).getPropertyValue(`--nc-ui-${t}`)??"").trim(),i=Number.parseFloat(o);return Number.isFinite(i)?o.endsWith("ms")?i/1e3:i:n}const Co=e=>e.doc.defaultView?.performance?.now()??Date.now();function S0(e){let t=fc.get(e);if(t)return t;const n=e.defaultView;t={doc:e,recs:new Set,io:null,raf:0,timer:0,last:0,loud:0,idle:!1};const a=n?.IntersectionObserver;return a&&(t.io=new a(o=>{for(const i of o){const s=Lo.get(i.target);s&&(s.seen=i.isIntersecting,Fo(s))}No(t)})),e.addEventListener("visibilitychange",()=>{for(const o of t.recs)Fo(o);No(t)}),fc.set(e,t),t}function Fo(e){const t=e.loop.io?e.seen&&e.el.isConnected:e.el.isConnected,n=!e.dead&&!!e.source&&t&&e.loop.doc.visibilityState!=="hidden";if(n&&!e.open){const a=typeof e.source.open=="function"?e.source.open():!0;e.open=a!==!1,e.open&&(e.loop.loud=Co(e.loop))}else!n&&e.open&&(e.open=!1,e.source?.close?.(),Cr(e))}function No(e){let t=!1;for(const n of e.recs)n.open&&(t=!0);if(!t)return Yu(e);e.idle&&e.timer&&(e.doc.defaultView?.clearTimeout(e.timer),e.timer=0,e.idle=!1,e.loud=Co(e)),!e.raf&&!e.timer&&Lr(e,!1)}function Lr(e,t){const n=e.doc.defaultView;n&&(t?e.timer=n.setTimeout(()=>(e.timer=0,Bi(e,Co(e))),w0):typeof n.requestAnimationFrame=="function"?e.raf=n.requestAnimationFrame(a=>(e.raf=0,Bi(e,a))):e.timer=n.setTimeout(()=>(e.timer=0,Bi(e,Co(e))),Er))}function Yu(e){const t=e.doc.defaultView;e.raf&&t?.cancelAnimationFrame?.(e.raf),e.timer&&t?.clearTimeout(e.timer),e.raf=0,e.timer=0,e.idle=!1,e.last=0}function Bi(e,t){if(e.last&&!e.idle&&t-e.last<Er-4)return Lr(e,!1);const n=e.last?Math.min(.25,(t-e.last)/1e3):Er/1e3;e.last=t;let a=!1,o=!1;for(const i of e.recs){if(!i.el.isConnected){i.placed&&Xu(i);continue}i.placed=!0,i.open&&(a=!0,T0(i,n,t)&&(e.loud=t),i.disp.some(s=>s>0)&&(o=!0))}if(!a)return Yu(e);e.idle=t-e.loud>k0&&!o,Lr(e,e.idle)}function T0(e,t,n){e.fall<0&&(e.fall=mc(e.el,"motion-meter-fall",x0),e.hold=mc(e.el,"motion-meter-hold",Gu));let a=null;try{a=e.source.read()}catch{a=null}const o=e.on();!o&&e.wasOn&&(e.disp[1]=e.disp[2]=0,e.peakDb[1]=0,e.peakDb[2]=-1/0),e.wasOn=o;const i=hc(Number(a?.in)||0),s=o?hc(Number(a?.out)||0):-1/0,l=o?Math.max(0,Number(a?.gr)||0):0,c=[$a(i),Ku(l),$a(s)],d=[i,l,s],u=e.fall>0?Math.exp(-t/e.fall):0;for(let p=0;p<3;p++){const f=c[p];e.disp[p]=f>=e.disp[p]?f:f+(e.disp[p]-f)*u,e.disp[p]<.001&&(e.disp[p]=0);const m=d[p]>=e.peakDb[p];(m||n-e.peakAt[p]>e.hold*1e3)&&(m?(e.peakDb[p]=d[p],e.peakAt[p]=n):e.peakDb[p]=Math.max(p===1?l:d[p],e.peakDb[p]-t*20))}return $s(e,o),i>ba||l>0}function $s(e,t){const n=e.el.querySelectorAll(":scope > .nc-comp-gauge-bar"),a=e.el.querySelectorAll(":scope > .nc-comp-gauge-val"),o=t?"false":"true";e.el.dataset.ncOff!==o&&(e.el.dataset.ncOff=o);for(let c=0;c<3;c++){const d=n[c];if(!d)continue;const u=c===1,p=Math.round(e.disp[c]*1e3)/1e3,f=u?Ku(e.peakDb[c]):$a(e.peakDb[c]),m=!u&&e.peakDb[c]>=v0?"true":"false",g=`${p}|${Math.round(f*1e3)}|${m}`;if(e.shown[c]!==g){e.shown[c]=g;const h=d.children[0],y=d.children[1];h.style.transform=`scaleX(${p})`,y.style.left=u?`${(1-f)*100}%`:`${f*100}%`,y.hidden=f<=0,d.dataset.hot=m}const b=Tr(e.peakDb[c],u);a[c]&&a[c].textContent!==b&&(a[c].textContent=b)}const i=e.el.querySelector(".nc-comp-gauge-th"),s=e.threshold(),l=typeof s=="number"&&Number.isFinite(s)?`${$a(s)*100}%`:"";i&&i.style.left!==l&&(i.style.left=l,i.hidden=!l)}function Cr(e){e.disp=[0,0,0],e.peakDb=[-1/0,0,-1/0],e.peakAt=[0,0,0],e.shown=["","",""],$s(e,e.on())}function Xu(e){e.open&&(e.open=!1,e.source?.close?.()),e.dead=!0,e.loop.recs.delete(e),e.loop.io?.unobserve(e.el),Lo.get(e.el)===e&&Lo.delete(e.el)}function L0(e,t){const n=e.ownerDocument??globalThis.document,a=S0(n),o={el:e,loop:a,open:!1,dead:!1,seen:!1,placed:!1,source:t?.source??null,threshold:t?.threshold??(()=>null),on:t?.on??(()=>!0),wasOn:!0,disp:[0,0,0],peakDb:[-1/0,0,-1/0],peakAt:[0,0,0],shown:["","",""],fall:-1,hold:Gu};if(Lo.set(e,o),a.recs.add(o),a.io?.observe(e),Cr(o),!a.io){const i=n.defaultView,s=()=>{Fo(o),No(a)};typeof i?.requestAnimationFrame=="function"?i.requestAnimationFrame(s):setTimeout(s,0)}return{set(i){if(o.dead)return;o.threshold=i?.threshold??o.threshold,o.on=i?.on??o.on;const s=i?.source??null;s!==o.source&&(o.open&&(o.open=!1,o.source?.close?.()),o.source=s,Cr(o)),$s(o,o.on()),Fo(o),No(a)},destroy(){Xu(o)}}}const gc=new WeakMap;function C0(e,t){if(!e)return null;let n=gc.get(e);if(!n||!n.el.isConnected||n.el.parentElement!==e){n?.binding.destroy();const a=M0(e.ownerDocument);t?.help&&(a.dataset.ncHelp=t.help);const o=t?.after??e.querySelector(":scope > .nc-ui-fx-hd");o&&o.parentElement===e?o.after(a):e.prepend(a),n={el:a,binding:L0(a,t)},gc.set(e,n)}else n.binding.set(t);return t?.color&&n.el.style.setProperty("--nc-gauge-gr",t.color),n.el}function F0(e,t,n,a){const o=Math.min(n,e.length);for(let i=Math.max(0,t);i<o;i++)if(Math.abs(e[i]??0)>=a)return i;return-1}function N0(e,t,n,a=.35){let o=0;for(let l=0;l<e.length;l++)o=Math.max(o,Math.abs(e[l]??0));if(o<.01)return null;const i=[];for(const l of t){const c=F0(e,l,l+n,o*a);c>=0&&i.push(c-l)}if(i.length*2<t.length||i.length===0)return null;i.sort((l,c)=>l-c);const s=Math.floor(i.length/2);return i.length%2?i[s]??0:((i[s-1]??0)+(i[s]??0))/2}const z0="/lucy/assets/capture-processor-WFb8p4vo.js",J=4,ro=[1,2,4,8],zo=64;function Do(e){return Math.ceil(e/J-1e-6)*J+0}function D0(e,t,n=0){let a=Do(e);return a-e<n&&(a+=J),{startBeat:a,endBeat:a+t*J}}function B0(e,t,n,a){const o=Math.round((e+n)*a);return{startFrame:o,endFrame:o+Math.round((t-e)*a)}}function bc(e,t){return Math.round(e*t)/t}function pt(e){return 60/e}function q0(e,t,n){const a=i=>Math.round(i*4*pt(n)*t),o=ro.find(i=>a(i)>=e)??ro[ro.length-1];return{bars:o,frames:a(o),trimmed:e>a(o)}}function R0(e,t,n=0){const a=e.currentTime;let o=null;try{o=typeof e.getOutputTimestamp=="function"?e.getOutputTimestamp():null}catch{o=null}if(o&&typeof o.contextTime=="number"&&typeof o.performanceTime=="number"){if(!(o.contextTime>0)||!(o.performanceTime>0))return Number.NEGATIVE_INFINITY;const s=o.contextTime+Math.max(0,t-(n+o.performanceTime))/1e3;if(Number.isFinite(s))return Math.min(a,s)}const i=(e.baseLatency??0)+(e.outputLatency??0);return a-(Number.isFinite(i)&&i>0?i:0)}const P0=[0,4,8],I0=["sound","visual","both"],Qu=4,Zu="both";function O0(e){return P0.includes(e)?e:Qu}function _0(e){return I0.includes(e)?e:Zu}const H0=e=>e!=="visual",Ms=e=>e!=="sound",j0=1;function Ju(e,t,n,a=0,o=j0){if(t){const s=Math.max(0,Math.floor(e/J)*J);if(e-s<=o){const l=s+Math.ceil(n/J)*J;return{countBeat:l-n,startBeat:l}}}const i=Math.max(0,Do(e+a+n));return{countBeat:i-n,startBeat:i}}function W0(e,t,n){if(e>=n)return null;const a=n-t,o=Math.max(0,Math.floor(e-t+1e-6));return Math.max(1,a-o)}const so=.03,U0=.25;function V0(e,t,n,a=Number.NEGATIVE_INFINITY,o=n(t),i=0){const s=[],l=t-e;for(let c=0;c<l;c++){const d=e+c,u=n(d);if(u<a-i)continue;const p=Math.max(u,a);p+so>o||s.push({time:p,accent:d%J===0,n:l-c})}return s}function G0(e,t){return t===null?e:`${t} · ${e}`}const fn=["eq","compressor"],K0={eq:{},compressor:{threshold_db:-18,ratio:40,makeup_db:3}};function ti(e){if(e!==void 0){const n=fa(e,fn.length);if(n.chain.length===fn.length&&n.chain.every((a,o)=>a.type===fn[o]))return n}return{v:2,chain:fn.flatMap(n=>{const a=ts(n);return a?[{...a,bypass:!0,dials:{...a.dials,...K0[n]}}]:[]})}}const bt={"page:title":"LUCY records a few bars from your mic, or the Studio's Master, and loops them in time with the clock. The number is this copy's, when the Studio holds more than one.",master:"LUCY's output level: the loop and the monitored mic together. Lower is quieter; 0% is silent.","action:save":"Downloads the selected take's region (between its markers) as a WAV file you can open in any audio app.","action:load":"Brings in audio files as takes, up to 8 at once, or drop them here. Each is kept whole up to 64 bars and loops whole bars, at a tempo in its name (Groove_96) if it has one.","action:load file":"Brings in WAV, AIFF, FLAC, MP3, M4A, AAC, OGG or WebM files as takes, up to 8 at once, each kept whole up to 64 bars. Or drop them anywhere on the page.","action:panic":"Stops it all at once: cancels a take, stops the loop, turns Monitor off and clears effect tails. Play brings the loop back.","module:transport":"Play the loop, record a take and choose how many bars it lasts.","module:input":"What Record records: an input (your mic, an audio interface or a virtual cable, with its level, monitor and timing correction), a tab's or the computer's sound, or in the Studio its Master.","module:takes":"Everything you have recorded or loaded, kept in this browser, newest first. The outlined take is the one that loops.","module:hacks":"Effects on everything LUCY plays, the takes and the monitored mic: EQ, then Compressor. Both start off.",play:"Starts or stops the selected take's region looping in time. In the Studio, Stop sits LUCY out while the others play on, and Play brings it back on the next bar.",arm:"Records the chosen bars from the next bar line: the mic at once, the Master once the music plays. While Lupa jams: Record voice pass, its next loop as a pass.",mic:"The mic threshold: how loud the mic must get for a voice pass to be kept.","mic-threshold":"How loud the mic must get for a voice pass to be kept (default −45 dB): the mark on the meter. A loop quieter than this the whole way leaves nothing.","mic-meter":"What the mic hears now: past the mark it turns purple, loud enough for a voice pass. Drag the mark to change the threshold.","mic-mark":"The mic threshold. Drag it left if your voice doesn't reach it.",bars:"How many bars Record captures: 1, 2, 4 or 8. The new take loops at that length.","record-from":"Input: your mic, interface or a virtual cable (BlackHole); Computer audio: a tab's or the computer's sound; Master: the whole Studio mix, inside the page.","capture-label":"What Computer audio records: a browser tab's sound, or the whole computer's (another app or DAW).","input-device":"Which input LUCY records from, chosen here (your Mac's own setting is left alone; each LUCY remembers its own). Unplugged, it falls back to the default and says so.",share:"Opens the browser's picker: a tab with Also share tab audio, or Entire screen with Also share system audio for another app. Only the sound is kept.","share-how-app":"For another app or DAW, choose Entire screen in the picker: the whole computer's sound needs Chrome 141+ on macOS 14.2+.","share-how-tick":"In the picker, turn on Also share tab audio (a tab) or Also share system audio (the screen), or no sound comes.","share-how":"A tab's sound works in Chrome; the whole computer's sound needs Chrome 141+ on macOS 14.2+. Safari can't share sound.","computer-source":"What is being shared now: a tab, a window or the entire screen.","stop-sharing":"Stops sharing (the browser's own Stop sharing bar does the same). A take recording from it is cancelled.","rights-note":"Nobody here knows who owns a tab's or another app's sound, so takes from it are marked Unknown rights, and so is a Sampler pad they're sent to.","count-in":"Counts 4 or 8 beats before a take starts, mic or Master, so you come in on time. Off starts on the next bar line.",click:"The Studio's metronome while a take records, so you play to the beat. It never reaches the take.","count-in-label":"Counts 4 or 8 beats before a take starts, mic or Master, so you come in on time. Off starts on the next bar line.","cue-label":"How the count-in reaches you: a click on each beat, the number in big type here and over every Studio tab, or both.","click-label":"The Studio's metronome while a take records, so you play to the beat. It never reaches the take.",cue:"How the count-in reaches you: a click on each beat, the number in big type here and over every Studio tab, or both.",source:"The input LUCY records from: mono or stereo, and its sample rate (how many times a second it is measured).",allow:"Asks the browser for the microphone. LUCY needs it to record and to calibrate, and to show your inputs by name.","inputs-after":"The browser shows your inputs' names (mic, interface, BlackHole) only once the mic is allowed: then an Input menu appears here.",meter:"How loud your input is right now. Keep it below the top so takes don't distort.",monitor:"Lets you hear your input through LUCY as you play. Use headphones: on speakers it can feed back, and LUCY turns it off if it does.","input-more":"On a phone, timing correction folds away (round trip, Calibrate, Nudge): set it once. Tap to show or hide it.",count:"On a phone, the count-in, how it reaches you, and the click fold away. Tap to show or hide them.","hacks-cards":"On a phone, LUCY's effects fold away: the line says which are on. Tap to show the EQ and Compressor.","timing-label":"Allows for the delay between sound leaving and coming back in, so what you play on the beat lands on the beat.",roundtrip:"The delay from LUCY's output back to its input; takes are shifted by it. Until you Calibrate it is the browser's estimate.",calibrate:"Plays four clicks and listens for them to measure the round trip. Use speakers, not headphones, and keep quiet for two seconds.",nudge:"Fine-tunes the timing by up to 10 ms either way, on top of the round trip. Raise it if takes sound late, lower it if they sound early.","takes:empty":"Drop audio files here, or click to choose them. Takes you record or load appear here as cards, newest first.","take:card":"One take: click it to make it the one Record and Play act on. The outlined card is the selected one.","take:name":"The take's name. Double-click to rename it: Enter saves, Escape cancels.","take:region":"The part that plays, as bar.beat from Start to End, its length in bars and beats, and in seconds.","take:wave":"The take's sound with its bar lines and beats; outside the markers it is skipped. Click it to open the take large and edit it.","editor:start":"Where the take starts playing. Drag it (⌘ or Ctrl places it freely) or use the arrow keys; Shift moves a bar.","editor:end":"Where the take stops. Drag it (⌘ or Ctrl places it freely) or use the arrow keys; Shift moves a bar.","editor:overview":"The whole take. The frame is what the stage shows: drag it, or click to jump there.","editor:snap":"What Start and End snap to as you drag them: a zero crossing, or a bar, beat, eighth or sixteenth at the take's tempo. Zero makes loops join without a click.","editor:snippets":"Ten saved Start–End pairs to try before you send one. Click a number to jump there: while playing, it switches at the loop's end.","editor:snippet":"Saved: a click jumps Start and End here (again: at once); keys 1 to 0 do the same. Shift-click saves Start–End over it; Option-click clears it.","editor:snippet-empty":"Empty: click saves Start–End here; + saves in the first free slot.","editor:snip-add":"Saves Start and End in the first free slot. Nothing is overwritten.","editor:zoom-in":"Zooms in, past 128× to 8k×, then to Samples: one dot per sample. Pinch or ⌘-scroll zoom too.","editor:region":"Start, End and Length in milliseconds. Type a value or nudge it; under 50 ms the loop is heard as a tone and its pitch shows.","editor:start-ms":"Where the loop starts, in ms. Type a value and press Enter; with Zero it lands on the nearest rising zero crossing.","editor:end-ms":"Where the loop ends, in ms. Type a value and press Enter; with Zero it lands on the nearest rising zero crossing.","editor:length-ms":"How long the loop is, in ms (End moves); the shortest is 1 ms. A 4.54 ms loop plays as a 220 Hz tone.","editor:start-less":"Start earlier: one sample (Snap Off), one zero crossing (Zero) or one grid line. Shift moves ten.","editor:start-more":"Start later: one sample (Snap Off), one zero crossing (Zero) or one grid line. Shift moves ten.","editor:end-less":"End earlier: one sample (Snap Off), one zero crossing (Zero) or one grid line. Shift moves ten.","editor:end-more":"End later: one sample (Snap Off), one zero crossing (Zero) or one grid line. Shift moves ten.","editor:length-less":"Shorter: End moves one sample (Snap Off), one zero crossing (Zero) or one grid line. Shift moves ten.","editor:length-more":"Longer: End moves one sample (Snap Off), one zero crossing (Zero) or one grid line. Shift moves ten.","editor:loop":"How the loop goes round. Shorter than a 1/16 it is a drone, free of the tempo; longer, it stays locked to the bars.","editor:crossfade":"Fades the loop's end into the sound just before Start, 0 to 50% of the loop, so the seam is smooth. Send and Download keep it.","editor:normalize":"On, the take plays at LUCY's level standard; off, as it was recorded. The file is never changed.","editor:timing":"Plays the take a millisecond earlier or later (ten with Shift), to line it up with the music. The file is never changed.","editor:reset":"The whole take plays again: Start at its beginning, End at its end.","editor:undo":"Puts the last Start or End move back (⌘Z or Ctrl+Z). Each take remembers its last 50 moves until you reload.","editor:redo":"Puts the move you undid forward again (⇧⌘Z or Ctrl+Shift+Z). A new move clears it.","editor:play":"Loops the take from Start to End. Press again to stop.","editor:send":"Sends what you hear to the Sampler: Start to End at the Studio's tempo, through the Hacks, onto a pad, or all saved snippets at once. The take stays here.","editor:send-one":"The take as it plays now, onto the next empty pad or a pad you choose.","editor:send-all":"Every saved snippet, in key order 1 to 9, then 0, each on its own pad, named after the take and its key. One Undo in NYX puts the pads back.","editor:send-all-none":"Save a snippet first: + keeps Start–End in the next free slot.","editor:send-all-old":"This Sampler takes one sound at a time: an older NYX or Studio. Send the take, or one snippet at a time.","editor:send-empty":"Each snippet onto the next empty pad; pads that hold a sound are kept. Snippets that don't fit are listed and stay here.","editor:send-over":"Snippets onto Pads 1, 2, 3 and on, in key order, whatever they hold. NYX asks once before replacing, and one Undo puts them back.","editor:send-go":"Sends the snippets shown on the pads. No steps are turned on: tap a pad in NYX, or add its steps.","editor:send-add":"There's no Sampler in the Studio yet: adds one and puts the take as it plays on its Pad 1.","take:start":"Where the take starts playing. Drag it (Alt or Option skips the snap) or use the arrow keys; double-click to put it back at the start.","take:end":"Where the take stops and loops back to Start. Drag it or use the arrow keys; double-click to put it back at the end.","take:timing":"Shifts this take earlier (◀) or later (▶) by a millisecond, ten with Shift; double-click the value for 0. The recording itself is never changed.","take:snap":"What the markers snap to: a zero crossing (a smooth join), or a bar, beat, eighth or sixteenth (whole beats, in time), or off.","take:normalize":"On, the take plays at the TRIKI level, so a quiet one fits the mix. Off, it plays as recorded; the audio itself is never changed.","take:normalize-gain":"How much Normalize turns this take up or down to sit at the TRIKI level. It never pushes a peak past −3 dBFS.","take:play":"Plays this take, looping its region in time with the clock; Stop stops it. Only the part between the markers plays.","take:send":"Puts this region on a Sampler pad as you hear it: at the Studio's tempo, through the Hacks. Whole bars loop on the Sampler's grid; any other length lands as it is.","take:more":"Download this take as a WAV file, or delete it.","take:undo":"Puts the last Start or End move back. ⌘Z or Ctrl+Z on the card does the same; ⇧ with it is Redo.","take:download":"Saves this take's region (between the markers) as a WAV file you can open in any audio app.","take:delete":"Deletes this take from this browser. Undo on the message that follows brings it back.","take:recording":"The take being recorded: it waits for the bar line (or for the Master's music), then fills in as the audio arrives.","take:cancel":"Stops this recording and drops it. Nothing is kept.","take:source":"Where the take came from: your Mic (or another input), the Studio's Master, Computer audio, a File you loaded, or LUPA's Print to LUCY.","take:rights":"A take of computer audio: nobody here knows who owns it, and a Sampler pad it's sent to says so too. Check the licence before you release anything with it.","take:fact:bars":"How many bars the whole take lasts at its tempo: 1, 2, 4 or 8 when recorded, up to 64 for a loaded file.","take:fact:secs":"How long the whole take lasts, in seconds.","take:fact:bpm":"The tempo it was recorded at. At another tempo it plays faster or slower, and its pitch follows.","take:fact:chans":"Mono (one channel) or stereo (two).","take:fact:rate":"Its sample rate: how many times a second the sound was measured.","take:fact:when":"When it was recorded or loaded. Rest on it for the full date and time.","send-to":"Which Sampler gets the take, when the Studio holds more than one.","send-pad":"The pad the take goes onto. A pad that has a sample is replaced only if you say so in the Sampler, and Undo there brings it back.","send-go":"Sends the region as you hear it to the chosen pad and opens the Sampler, where Undo puts the pad back. If that pad has a sample, the Sampler asks first.","send-name":"An optional name for the sample in the Sampler. Leave it empty to use the take's own name.","send-cancel":"Closes the picker without sending anything.","hack:switch":"Turns this effect on or off. Off, the sound passes through unchanged.","hack:eq":"Tone control: boost or cut the lows (below 150 Hz), the highs (above 6 kHz) and a middle band you can move.","hack:eq:low_db":"Boosts or cuts the lows, below about 150 Hz. Up is fuller and boomier, down is thinner.","hack:eq:mid_db":"Boosts or cuts the middle band set by Mid at. Up pushes that range forward, down scoops it out.","hack:eq:mid_hz":"Where the middle band sits, from 200 Hz (low) to 5 kHz (high). Move it to the range you want to boost or cut.","hack:eq:mid_q":"How wide the middle band is. Higher is narrower and more focused, lower is broader and gentler.","hack:eq:high_db":"Boosts or cuts the highs, above about 6 kHz. Up is brighter and airier, down is darker.","hack:eq:low_hz":"Where the low shelf starts: everything below it is boosted or cut.","hack:eq:lm_db":"Boosts or cuts the low-mid band.","hack:eq:lm_hz":"Where the low-mid band sits.","hack:eq:lm_q":"How narrow the low-mid band is. Higher is narrower.","hack:eq:hm_db":"Boosts or cuts the high-mid band.","hack:eq:hm_hz":"Where the high-mid band sits.","hack:eq:hm_q":"How narrow the high-mid band is. Higher is narrower.","hack:eq:high_hz":"Where the high shelf starts: everything above it is boosted or cut.","hack:eq:graph":"The EQ's curve over what LUCY plays right now: boosts rise above the middle line, cuts fall below it. Drag a dot to shape it (on a phone, tap to open it wide first).","hack:eq:node:low":"The low shelf: drag up or down to boost or cut, sideways to move where it starts. Double-click resets it.","hack:eq:node:lowmid":"The low-mid band: drag up or down to boost or cut, sideways to move it, and scroll for narrower or wider. Double-click resets it.","hack:eq:node:mid":"The middle band: drag up or down to boost or cut, sideways to move it, and scroll over it for narrower or wider. Double-click resets it.","hack:eq:node:highmid":"The high-mid band: drag up or down to boost or cut, sideways to move it, and scroll for narrower or wider. Double-click resets it.","hack:eq:node:high":"The high shelf: drag up or down to boost or cut, sideways to move where it starts. Double-click resets it.","comp-gauge":"What reaches the compressor (In, the threshold as a tick), how much it turns down (GR) and what comes out (Out).","hack:meter":"The level going into this effect (left bar) and coming out of it (right bar), from −48 dB up to full scale; orange near clipping. Off, it still shows the input, greyed.","hack:max":"Opens this effect wide, over the modules beside it, so its graph is easy to see. Click again, the ×, or Escape puts it back.","hack:compressor":"Evens out the volume: loud moments are turned down, so the take sounds tighter and more even.","hack:compressor:threshold_db":"The level where turning down starts. Lower catches more of the sound, for a stronger, flatter effect.","hack:compressor:ratio":"How hard loud parts are turned down above the threshold. 1:1 does nothing; higher squashes more.","hack:compressor:attack_ms":"How quickly it turns down once the sound gets loud. Slower lets the start of each note punch through.","hack:compressor:release_ms":"How quickly it lets go once the sound gets quieter. Short recovers fast; long is smoother and steadier.","hack:compressor:makeup_db":"Turns the result back up after compression, to win back the lost volume."};function ep(e){return`lucy-help-${e.replace(/[^\w-]/g,"-")}`}function Y0(e=document){const t=e.querySelector("[data-lucy-help]");if(t)return t;const n=e.createElement("div");n.hidden=!0,n.dataset.lucyHelp="";for(const[a,o]of Object.entries(bt)){const i=e.createElement("span");i.id=ep(a),i.textContent=o,n.append(i)}return e.body.append(n),n}function W(e,t,...n){const a=bt[e];if(!a)return;t&&t.getAttribute(To)!==a&&t.setAttribute(To,a);const o=ep(e);for(const i of n)i&&i.getAttribute("aria-describedby")!==o&&i.setAttribute("aria-describedby",o)}function X0(e,t,n,a=o=>o){const o=`module:${t}`;W(o,e.querySelector(".nc-module-hd .nc-title")),W(o,e.querySelector(".nc-slim"));const i=l=>e.querySelector(`[data-nc-id="${l.replace(/["\\]/g,"\\$&")}"]`),s=l=>{const c=i(l.id);if(!c)return;const d=a(l.id);switch(l.type){case"slider":case"select":W(d,c.querySelector(".nc-label"),c.querySelector("input, select"));break;case"readout":case"canvas":W(d,c.querySelector(".nc-label"));break;case"button":W(d,c,c);break;case"choice":W(d,c,...c.querySelectorAll("[data-nc-choice]"));break;case"label":W(d,c);break;case"group":W(d,c.querySelector(":scope > .nc-group-toggle"),c.querySelector(":scope > .nc-group-toggle"));for(const u of l.controls??[])s(u);break;case"fx":{W(d,c.querySelector(".nc-ui-fx-name"),c.querySelector("[data-nc-fx-switch]")),W("hack:switch",c.querySelector("[data-nc-fx-switch]")),W("hack:meter",null,...c.querySelectorAll("[data-nc-fx-level]"));for(const u of[...l.controls??[],...l.more??[]])s(u);break}}};for(const l of n)s(l)}const Q0=48e3;function Z0(e,t){try{const n=e?.latency?.(t);return typeof n=="number"&&Number.isFinite(n)&&n>0&&n<=Q0?Math.round(n):0}catch{return 0}}function J0(e,t){return{from:e.from+t,to:e.to+t}}const ey="instance",ty=99;function za(e=typeof location>"u"?"":location.search){const t=new URLSearchParams(e).get(ey)?.trim()??"";if(!/^\d+$/.test(t))return 1;const n=Number(t);return n>=2&&n<=ty?n:1}function yc(e,t){return t===1?e:`${e}#${t}`}function ny(e,t){return t===1?e:`${e} ${t}`}let Ln;function ay(e,t=za()){if(Ln!==void 0)return Ln;Ln=null;try{if(typeof window>"u"||window.parent===window)return Ln;const n=window.parent.ncStudio;n&&n.version===1&&(Ln=n.attach(e,{instance:t}))}catch{}return Ln}function oy(){let e;try{if(typeof window<"u"&&window.parent!==window){const a=window.parent.ncStudio;a&&a.version===1&&typeof a.syncScope=="string"&&a.syncScope&&(e=a.syncScope)}}catch{}if(!e)return{};const t=`/studio/${e}`,n=globalThis.navigator?.locks??null;return{channel:`nc-sync${t}`,locks:n?{request:(a,o,i)=>n.request(`${a}${t}`,o,i)}:null}}function tp(){try{if(typeof window>"u"||window.parent===window)return null;const e=window.parent.ncStudio;return e&&e.version===1&&typeof e.fxWorklet=="string"&&e.fxWorklet?e.fxWorklet:null}catch{return null}}function As(){try{if(typeof window>"u"||window.parent===window)return null;const e=window.parent.ncStudio;return e?.version===1&&e.grab?e.grab:null}catch{return null}}function np(){try{if(typeof window>"u"||window.parent===window)return null;const e=window.parent.ncStudio;return e?.version===1&&e.countIn?e.countIn:null}catch{return null}}function yn(){try{if(typeof window>"u"||window.parent===window)return null;const e=window.parent.ncStudio;return e?.version===1&&e.play?e.play:null}catch{return null}}function nn(e,t=za()){return t>1?`${e}#${t}`:e}function iy(e,t=za()){const n=yn()?.owner()??null;return n===null||n==="studio"||n===nn(e,t)}const qi="master",ry=1,sy=6e3;function ly(e,t,n=0,a=ry){if(t){const i=Math.max(0,Math.floor(e/J)*J);return e-i<=a?i:Do(e)}let o=Math.max(0,Do(e));return o-e<n&&(o+=J),o}function cy(e,t,n,a){const o=Math.round(e*a);return{from:o,to:o+dy(t,n,a)}}function dy(e,t,n){return Math.round(e*J*60/t*n)}class uy{constructor(t){this.deps=t}current={kind:"idle"};rec=null;stopTimer=null;job=0;startSeconds=null;get phase(){return this.current}get busy(){return this.current.kind!=="idle"}press(){this.busy?this.cancel():this.arm()}arm(){if(this.busy)return!0;const t=this.deps.grab();return t?.record?(t.listen(qi),this.set({kind:"waiting"}),this.deps.running()&&this.start(!1),!0):(this.deps.failed("unavailable"),!1)}cancel(){this.drop(),this.set({kind:"idle"})}clockChanged(t){if(this.current.kind==="waiting"&&this.deps.running())this.start(t);else if(this.current.kind==="recording"&&!this.deps.running()){const n=this.current,a=this.deps.now?.();if(n.countBeat<n.startBeat&&a!==void 0&&a<(this.startSeconds??0)){this.drop(),this.set({kind:"waiting"});return}this.drop(),this.set({kind:"idle"}),this.deps.failed("stopped")}}start(t){const n=this.deps.grab(),a=this.deps.beatNow(),o=Math.max(0,Math.round(this.deps.countIn?.()??0)),{countBeat:i,startBeat:s}=o>0?Ju(a,t,o,this.deps.leadBeats()):(()=>{const y=ly(a,t,this.deps.leadBeats());return{countBeat:y,startBeat:y}})(),l=this.deps.bars(),c=this.deps.bpm(),d=this.deps.sampleRate(),{from:u,to:p}=J0(cy(this.deps.contextTime(s),l,c,d),Z0(n??null,qi)),f=n?.record?.(qi,u)??null;if(!f){this.set({kind:"idle"}),this.deps.failed("unavailable");return}const m=++this.job,g=this.deps.nextId();this.rec=f,this.startSeconds=this.deps.contextTime(s),this.set({kind:"recording",id:g,countBeat:i,startBeat:s,endBeat:s+l*J,bars:l,bpm:c,from:u,to:p});const b=(p-u)/d*1e3,h=Math.max(0,(this.deps.contextTime(s)-this.nowContext())*1e3);this.stopTimer=this.deps.after(h+b+sy,()=>{m===this.job&&(this.drop(),this.set({kind:"idle"}),this.deps.failed("timeout"))}),f.stop(p).then(y=>this.finish(m,y),()=>this.finish(m,null))}nowContext(){return this.deps.contextTime(this.deps.beatNow())}finish(t,n){if(t!==this.job||this.current.kind!=="recording")return;const a=this.current;this.stopTimer?.(),this.stopTimer=null,this.rec=null,this.set({kind:"idle"});const o=n?.[0]?.length??0;if(!n||o===0){this.deps.failed("empty");return}this.deps.done({id:a.id,bars:a.bars,bpm:a.bpm,startBeat:a.startBeat,from:a.from,to:a.to,channels:n})}drop(){this.job++,this.stopTimer?.(),this.stopTimer=null,this.rec?.cancel(),this.rec=null,this.startSeconds=null}set(t){this.current=t,this.deps.changed()}}function py(e){let t=0;for(const n of e)for(const a of n)t=Math.max(t,Math.abs(a));return t}const pn=["off","zero","bar","beat","8","16"],hy="beat",lo={off:"Off",zero:"Zero",bar:"Bar",beat:"Beat",8:"1/8",16:"1/16"};function Je(e){return 60/e.bpm*e.sampleRate}function ap(e,t){const n=Je(e);switch(t){case"bar":return n*J;case"beat":return n;case"8":return n/2;case"16":return n/4;default:return null}}function vn(e,t){return t==="off"||t==="zero"?Math.min(e.frames,fy(e)):Math.min(e.frames,Math.max(1,Math.round(Je(e)/4)))}function fy(e){return Math.max(1,Math.round(e.sampleRate/1e3))}function xe(e){return e.region??{start:0,end:e.frames}}function my(e,t){return t.start<=0&&t.end>=e.frames}function Es(e,t,n,a){const o=ap(e,n),i=Math.max(0,Math.min(e.frames,t));if(n==="zero")return a?.nearest(i)??Math.round(i);if(o===null)return Math.round(i);const s=Math.round(Math.round(i/o)*o);return Math.abs(e.frames-i)<Math.abs(s-i)?e.frames:Math.max(0,Math.min(e.frames,s))}function Yt(e,t,n,a){const o=xe(e),i=vn(e,a),s=Math.round(n);return t==="start"?{start:Math.max(0,Math.min(s,o.end-i)),end:o.end}:{start:o.start,end:Math.min(e.frames,Math.max(s,o.start+i))}}function gy(e,t){if(!t||typeof t!="object")return;const n=t,a=n.start,o=n.end;if(typeof a!="number"||typeof o!="number"||!Number.isFinite(a)||!Number.isFinite(o))return;const i=Math.round(a),s=Math.round(o);if(!(i<0||s>e.frames||s-i<vn(e,"off"))&&!(i===0&&s===e.frames))return{start:i,end:s}}function Bo(e,t,n,a,o=!1,i){const s=xe(e),l=t==="start"?s.start:s.end;if(a==="zero"&&!o){const g=i?.next(l,n)??Math.round(l+n*Je(e)/4);return Yt(e,t,Math.max(0,Math.min(e.frames,g)),a)}const c=o?Je(e)*J:ap(e,a)??Je(e)/4,d=l/c,p=Math.abs(d-Math.round(d))*c<.5?Math.round(d)+n:n>0?Math.ceil(d):Math.floor(d);let f=Math.round(p*c);return n>0&&f>e.frames&&(f=e.frames),n>0&&Math.abs(e.frames-f)<1&&(f=e.frames),Yt(e,t,f,a)}function Oe(e,t){const n=t/Je(e)*4,a=Math.round(n),o=Math.abs(n-a)*(Je(e)/4)<1,i=o?a:Math.floor(n),s=Math.floor(i/16)+1,l=Math.floor(i%16/4)+1,c=i%4+1;return`${o?"":"≈"}${s}.${l}${c===1?"":`.${c}`}`}function op(e){const t=Math.round(e*1e3)/1e3,n=Math.floor((t+1e-9)/J),a=Math.round((t-n*J)*1e3)/1e3,o=[];if(n&&o.push(`${n} bar${n===1?"":"s"}`),a>0||!n){const i=Number.isInteger(a)?String(a):String(Math.round(a*100)/100);o.push(`${i} beat${a===1?"":"s"}`)}return o.join(" ")}function ni(e,t=xe(e)){return(t.end-t.start)/Je(e)}function by(e,t=xe(e)){const n=(t.end-t.start)/e.sampleRate;return t.end-t.start<vn(e)?`${Oe(e,t.start)} · ${(n*1e3).toFixed(2)} ms loop`:`${Oe(e,t.start)} → ${Oe(e,t.end)} · ${op(ni(e,t))} · ${n.toFixed(2)} s`}function yy(e,t,n){const a=Math.round(n/Je(e)*4),o=Math.floor(a/16)+1,i=Math.floor(a%16/4)+1;return`${t==="start"?"Start":"End"}: ${(n/e.sampleRate).toFixed(2)} s, bar ${o} beat ${i}`}const vy=4,wy=256;function ky(e,t=xe(e),n=vy){const a=Je(e)*J,o=t.end-t.start,i=Math.round(o/a);if(!(i<1||i>wy))return Math.abs(o-i*a)<=n?i:void 0}function Fr(e,t,n=0){let a=Math.ceil(e/J-1e-6)*J+0;a-e<n&&(a+=J);const o=Math.max(1e-6,t),i=(a%o+o)%o;return{startBeat:a,offsetBeats:Math.abs(i-o)<1e-6?0:i}}function xy(e){const t=Je(e),n=[],a=[],o=Math.floor(e.frames/t+1e-6);for(let i=1;i<=o;i++){const s=i*t/e.frames;if(s>=1-1e-6)break;(i%J===0?n:a).push(s)}return{bars:n,beats:a}}const $y=50,Nr=.5,ip=2,My=1,ca=(e,t)=>e/t*1e3,Ay=(e,t)=>Math.round(e*t/1e3);function Xa(e){return(Math.round(e*100)/100).toFixed(2)}function Ey(e){const t=e.trim().replace(/\s*ms$/i,"").replace(",",".").replace(/\s+/g,"");if(!/^\+?\d*\.?\d+$|^\+?\d+\.$/.test(t))return null;const n=Number(t);return Number.isFinite(n)&&n>=0?n:null}function wn(e,t=xe(e)){return t.end-t.start<vn(e)}function Sy(e,t=xe(e)){return wn(e,t)?"Drone (free-running)":"Tempo-locked"}const Ty=["C","C♯","D","D♯","E","F","F♯","G","G♯","A","A♯","B"];function Ly(e,t){if(e<=0||ca(e,t)>=$y)return null;const n=t/e,a=69+12*Math.log2(n/440),o=Math.round(a),i=Math.round((a-o)*100),s=`${Ty[(o%12+12)%12]}${Math.floor(o/12)-1}`,l=i===0?"±0":i>0?`+${i}`:`−${-i}`;return{hz:n,note:s,cents:i,text:`${n.toFixed(1)} Hz · ${s} ${l} c`}}function yt(e){return typeof e=="number"&&Number.isFinite(e)?Math.min(Nr,Math.max(0,Math.round(e*100)/100)):0}function zr(e,t){const n=e.end-e.start;return Math.max(0,Math.min(Math.round(n*yt(t)),e.start,n))}function Cy(e,t){const n=Math.min(1,Math.max(0,e))*Math.PI/2,a=Math.cos(n),o=Math.sin(n),i=1/Math.sqrt(1+Math.min(1,Math.max(0,t))*2*a*o);return{out:a*i,in:o*i}}function Fy(e,t,n,a){let o=0,i=0,s=0;for(const l of e)for(let c=0;c<a;c++){const d=l[t+c]??0,u=l[n+c]??0;o+=d*u,i+=d*d,s+=u*u}return i>0&&s>0?o/Math.sqrt(i*s):0}function Ss(e,t,n,a=!1){const o=Math.max(0,t.end-t.start),i=e.map(l=>l.slice(t.start,t.end)),s=zr(t,n);if(s>0){const l=t.end-s,c=t.start-s,d=Fy(e,l,c,s);for(let u=0;u<s;u++){const p=Cy((u+1)/s,d);for(const[f,m]of e.entries()){const g=i[f];g&&(g[o-s+u]=(m[l+u]??0)*p.out+(m[c+u]??0)*p.in)}}}if(a&&o>0)for(const l of i){let c=0;for(let u=0;u<o;u++)c+=l[u]??0;const d=c/o;if(d)for(let u=0;u<o;u++)l[u]=(l[u]??0)-d}return i}function rp(e,t){const n=e[0]?.length??0;if(!n)return e.map(o=>o.slice());const a=Math.max(1,Math.ceil(t/n));return e.map(o=>{const i=new Float32Array(n*a);for(let s=0;s<a;s++)i.set(o,s*n);return i})}function Ny(e,t){const n=xe(e),a=wn(e,n),o=yt(e.crossfade);if(!a&&!o)return{channels:t.map(s=>s.slice(n.start,n.end)),loops:!1};const i=Ss(t,n,o,a);return{channels:a?rp(i,ip*e.sampleRate):i,loops:!0}}function Dr(e,t,n,a){return Yt(e,t,Math.max(0,Math.min(e.frames,n)),a)}function zy(e,t,n,a,o){const i=xe(e),s=Ay(n,e.sampleRate),l=t==="start"?"start":"end",c=t==="length"?i.start+s:s;return Dr(e,l,Es(e,c,a,o),a)}function Dy(e,t,n,a,o=!1,i){const s=t==="start"?"start":"end";let l=xe(e);for(let c=o?10:1;c>0;c--){const d={...e,region:l},u=s==="start"?l.start:l.end;let p;if(a==="off"?p=Dr(d,s,u+n,a):a==="zero"?p=Dr(d,s,i?.next(u,n)??u+n,a):p=Bo(d,s,n,a,!1),p.start===l.start&&p.end===l.end)break;l=p}return l}const By=-16,qy=-3,sp=24,Ry=3,Py=-80,vc=e=>e>0?20*Math.log10(e):Number.NEGATIVE_INFINITY;function Iy(e,t,n=Ry){const a=e[0]?.length??0;if(!a||!e.length)return{rmsDb:Number.NEGATIVE_INFINITY,peakDb:Number.NEGATIVE_INFINITY};const o=Math.max(1,Math.round(t*.01)),i=Math.ceil(a/o),s=new Float64Array(i);let l=0;for(const m of e)for(let g=0;g<a;g++){const b=m[g]??0;s[g/o|0]+=b*b;const h=b<0?-b:b;h>l&&(l=h)}const c=Math.min(i,Math.max(1,Math.round(n*t/o))),d=c===i?a:c*o;let u=0;for(let m=0;m<c;m++)u+=s[m];let p=u;for(let m=c;m<i;m++)u+=s[m]-s[m-c],u>p&&(p=u);const f=Math.max(0,p)/(d*e.length);return{rmsDb:vc(Math.sqrt(f)),peakDb:vc(l)}}function Oy(e){if(!Number.isFinite(e.rmsDb)||e.rmsDb<Py)return 0;let t=Math.min(By-e.rmsDb,sp);return Number.isFinite(e.peakDb)&&(t=Math.min(t,qy-e.peakDb)),Math.round(t*10)/10}function Rt(e,t){return Oy(Iy(e,t))}function Ma(e){const t=e.normalize;return 10**((t?.on?t.gainDb:e.levelDb??0)/20)}function _y(e){if(!e||typeof e!="object")return;const t=e;if(typeof t.on!="boolean")return;const n=t.gainDb;if(!(typeof n!="number"||!Number.isFinite(n)||n<-60||n>sp))return{on:t.on,gainDb:n}}function lp(e){const t=Math.round(e*10)/10;return t===0?"0.0 dB":`${t>0?"+":"−"}${Math.abs(t).toFixed(1)} dB`}const ai=600;class qo{constructor(t,n=ai){this.totalFrames=t,this.columns=n,this.peaks=new Float32Array(n*2)}peaks;at=0;get filled(){return this.totalFrames<=0?0:Math.min(this.columns,Math.ceil(this.at/this.totalFrames*this.columns))}get frames(){return this.at}add(t){const n=t[0]?.length??0;if(!n||this.totalFrames<=0)return;const a=this.totalFrames/this.columns;let o=0;for(;o<n&&this.at<this.totalFrames;){const i=Math.min(this.columns-1,Math.floor(this.at/a)),s=Math.min(this.totalFrames,Math.ceil((i+1)*a)),l=Math.max(1,Math.min(n-o,s-this.at));let c=this.peaks[i*2]??0,d=this.peaks[i*2+1]??0;for(const u of t)for(let p=o;p<o+l;p++){const f=u[p]??0;f<c&&(c=f),f>d&&(d=f)}this.peaks[i*2]=Math.max(-1,c),this.peaks[i*2+1]=Math.min(1,d),o+=l,this.at+=l}}}function Mn(e,t=ai){const n=new qo(e[0]?.length??0,t);return n.add(e),n.peaks}function wc(e,t=e.length/2,n=.01){const a=Math.min(e.length/2,Math.max(0,Math.floor(t)));if(!a)return"";const o=d=>Math.round(d*1e3)/1e3,i=[],s=[],l=d=>o(-Math.max(e[d*2+1]??0,n)),c=d=>o(-Math.min(e[d*2]??0,-n));i.push(`0 ${l(0)}`);for(let d=0;d<a;d++)i.push(`${d+.5} ${l(d)}`);i.push(`${a} ${l(a-1)}`),s.push(`${a} ${c(a-1)}`);for(let d=a-1;d>=0;d--)s.push(`${d+.5} ${c(d)}`);return s.push(`0 ${c(0)}`),`M${i.join("L")}L${s.join("L")}Z`}function Hy(e,t=Date.now()){const n=Date.parse(e);if(!Number.isFinite(n))return"";const a=Math.max(0,(t-n)/1e3);if(a<45)return"just now";const o=Math.round(a/60);if(o<60)return`${o} min ago`;const i=Math.round(o/60);if(i<24)return`${i} h ago`;const s=Math.round(i/24);return s===1?"yesterday":s<7?`${s} days ago`:new Date(n).toLocaleDateString(void 0,{day:"numeric",month:"short"})}function jy(e){const t=Date.parse(e);return Number.isFinite(t)?new Date(t).toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short"}):""}const it=1,Ro=1024,Wy=48,cp=128,kc=40,xc=64,$c=8,Mc=16,Ac=1024,dp=16,Ts=255,Uy=["chord","root","top"],Vy=["chord","root","top","arp","note"];function Gy(e){const t=Hn(e.fromBeat??0),n=Math.max(t,Hn(e.toBeat??e.lengthBeats)),a=Math.min(Hn(e.fadeBeats??0),(n-t)/2),o=e.reverse===!0;return!o&&t===0&&n>=e.lengthBeats&&!(e.fadeBeats&&e.fadeBeats>0)?null:{fromBeat:t,toBeat:n,fadeBeats:a,reverse:o}}const Hn=e=>Math.max(0,Math.min(ln,e)),Ec=24,Sc=-60,Ky=["ask","armed","recording","cancel","quiet","added","undo","undone"],Tc=9999,ln=256,Br=2,Qa=128,up=64,qr=24,Lc=4,Cc=64,Aa=e=>typeof e=="object"&&e!==null,ze=e=>typeof e=="string"&&e.length>0&&e.length<=cp,fe=e=>typeof e=="number"&&Number.isFinite(e);function Fc(e){return Aa(e)?ze(e.id)?ze(e.source)?!Number.isInteger(e.note)||e.note<0||e.note>127?"note must be a whole number 0–127":!fe(e.velocity)||e.velocity<0||e.velocity>1?"velocity must be 0–1":fe(e.startBeat)?!fe(e.lengthBeats)||e.lengthBeats<0?"bad lengthBeats":!fe(e.spanBeats)||e.spanBeats<=0?"bad spanBeats":!fe(e.gate)||e.gate<=0||e.gate>1?"gate must be above 0, at most 1":!fe(e.offsetSec)||Math.abs(e.offsetSec)>2?"bad offsetSec":typeof e.role!="string"||!Vy.includes(e.role)?"bad role":Number.isInteger(e.hit)?!Number.isInteger(e.root)||e.root<0||e.root>127?"bad root":e.slice!==void 0&&!pp(e.slice)?`slice must be a whole number 0–${Ts}`:null:"bad hit":"bad startBeat":"bad source":"bad id":"not an object"}const pp=e=>Number.isInteger(e)&&e>=0&&e<=Ts,Yy=e=>Number.isInteger(e)&&e>=1&&e<=dp;function hp(e){if(!Aa(e))return"not an object";if(!ze(e.id))return"bad id";if(!fe(e.beat))return"bad beat";if(e.type==="slot")return!Number.isInteger(e.slot)||e.slot<1||e.slot>Mc?`slot must be a whole number 1–${Mc}`:null;if(e.type==="chordPad")return e.pad!==null&&!Yy(e.pad)?`pad must be a whole number 1–${dp}, or null`:null;if(e.type==="take"){if(!ze(e.take))return"bad take";if(!fe(e.lengthBeats)||e.lengthBeats<=0||e.lengthBeats>ln)return`lengthBeats must be above 0, at most ${ln}`;if(e.gain!==void 0&&(!fe(e.gain)||e.gain<0||e.gain>Br))return`gain must be 0–${Br}`;if(e.offsetBeats!==void 0&&(!fe(e.offsetBeats)||e.offsetBeats<0||e.offsetBeats>=e.lengthBeats))return"offsetBeats must be from 0, below lengthBeats";if(e.peaks!==void 0&&!(Array.isArray(e.peaks)&&e.peaks.length<=Qa&&e.peaks.every(t=>fe(t)&&t>=0&&t<=1)))return`peaks must be at most ${Qa} values 0–1`;if(e.normalize!==void 0&&typeof e.normalize!="boolean")return"normalize must be true or false";if(e.normalizeDb!==void 0&&(!fe(e.normalizeDb)||e.normalizeDb<Sc||e.normalizeDb>Ec))return`normalizeDb must be ${Sc}–${Ec}`;for(const t of["fromBeat","toBeat","fadeBeats"])if(e[t]!==void 0&&!fe(e[t]))return`${t} must be a number`;return e.reverse!==void 0&&typeof e.reverse!="boolean"?"reverse must be true or false":null}return e.type==="lap"?!fe(e.lengthBeats)||e.lengthBeats<=0||e.lengthBeats>ln?`lengthBeats must be above 0, at most ${ln}`:null:e.type==="voice"?typeof e.state!="string"||!Ky.includes(e.state)?"bad voice state":e.lengthBeats!==void 0&&(!fe(e.lengthBeats)||e.lengthBeats<=0||e.lengthBeats>ln)?`lengthBeats must be above 0, at most ${ln}`:e.state==="armed"&&e.lengthBeats===void 0?"an armed voice pass needs lengthBeats":e.pass!==void 0&&!(Number.isInteger(e.pass)&&e.pass>=1&&e.pass<=Tc)?`pass must be a whole number 1–${Tc}`:e.take!==void 0&&!ze(e.take)?"bad take":(e.state==="undo"||e.state==="undone")&&e.take===void 0?"undo needs its take":e.peaks!==void 0&&!(Array.isArray(e.peaks)&&e.peaks.length<=Qa&&e.peaks.every(t=>fe(t)&&t>=0&&t<=1))?`peaks must be at most ${Qa} values 0–1`:null:e.type==="param"?typeof e.param!="string"||!Xy.test(e.param)?`param must be 1–${up} letters, digits, '.', '-' or '_'`:Nc(e.value)?e.label!==void 0&&!zc(e.label)?`label must be 1–${qr} characters`:e.text!==void 0&&!zc(e.text)?`text must be 1–${qr} characters`:e.from!==void 0&&!Nc(e.from)?"from must be 0–1":e.glide!==void 0&&(!fe(e.glide)||e.glide<=0||e.glide>Lc)?`glide must be above 0, at most ${Lc} beats`:null:"value must be 0–1":"bad type"}const Xy=new RegExp(`^[A-Za-z0-9._-]{1,${up}}$`),Nc=e=>fe(e)&&e>=0&&e<=1,zc=e=>typeof e=="string"&&e.length>0&&e.length<=qr;function Qy(e){if(!Aa(e))return"not an object";if(e.type==="sound")return ze(e.id)?fe(e.beat)?e.stopped!==void 0&&e.stopped!==!0?"stopped must be true when present":null:"bad beat":"bad id";if(e.type!=="note")return hp(e);if(!ze(e.id))return"bad id";if(!fe(e.beat))return"bad beat";if(typeof e.on!="boolean")return"on must be true or false";if(e.pattern!==void 0&&e.pattern!==!0)return"pattern must be true when present";if(e.stopped!==void 0&&e.stopped!==!0)return"stopped must be true when present";if(e.pattern===!0&&e.stopped===!0)return"a pattern note plays on a running clock";if(e.form!==void 0&&(e.pattern!==!0||typeof e.form!="string"||!e.form.length||e.form.length>Cc))return`form is 1–${Cc} characters, on a pattern note only`;if(!Number.isInteger(e.note)||e.note<0||e.note>127)return"note must be a whole number 0–127";if(e.on){if(!fe(e.velocity)||e.velocity<=0||e.velocity>1)return"velocity must be above 0, at most 1";if(e.slice!==void 0&&!pp(e.slice))return`slice must be a whole number 0–${Ts}`;if(e.name!==void 0&&(typeof e.name!="string"||!e.name.length||e.name.length>kc))return`name must be 1–${kc} characters`}else if(e.velocity!==void 0||e.slice!==void 0||e.name!==void 0)return"an off has no velocity, slice or name";return null}function Dc(e,t){if(!Array.isArray(e))return"events must be a list";if(e.length>Ro)return`more than ${Ro} events`;for(let n=0;n<e.length;n++){const a=t(e[n]);if(a)return`event ${n}: ${a}`}return null}function Zy(e){if(!Aa(e))return"not an object";if(e.v!==it)return`version ${String(e.v)} is not ${it}`;if(e.kind==="notes"){if(!ze(e.source))return"bad source";if(!Array.isArray(e.events))return"events must be a list";if(e.events.length>Ro)return`more than ${Ro} events`;for(let t=0;t<e.events.length;t++){const n=Fc(e.events[t]);if(n)return`event ${t}: ${n}`;if(e.events[t].source!==e.source)return`event ${t}: from another source`}return null}if(e.kind==="audition"){if(!ze(e.source))return"bad source";if(!Array.isArray(e.events))return"events must be a list";if(e.events.length>xc)return`more than ${xc} notes`;if(!fe(e.holdSec)||e.holdSec<=0||e.holdSec>$c)return`holdSec must be above 0, at most ${$c}`;for(let t=0;t<e.events.length;t++){const n=Fc(e.events[t]);if(n)return`event ${t}: ${n}`;if(e.events[t].source!==e.source)return`event ${t}: from another source`}return null}if(e.kind==="played")return ze(e.source)?Dc(e.events,Qy):"bad source";if(e.kind==="controls")return ze(e.source)?Dc(e.events,hp):"bad source";if(e.kind==="off")return ze(e.source)?["stop","removed","off","restart"].includes(e.reason)?e.atBeat!==void 0&&!fe(e.atBeat)?"bad atBeat":null:"bad reason":"bad source";if(e.kind==="release"){if(!ze(e.source))return"bad source";if(!Array.isArray(e.ids))return"ids must be a list";if(e.ids.length>Ac)return`more than ${Ac} ids`;for(let t=0;t<e.ids.length;t++)if(!ze(e.ids[t]))return`id ${t}: bad id`;return null}if(e.kind==="routes"){if(!Array.isArray(e.routes)||e.routes.length>64)return"routes must be a list (at most 64)";for(const t of e.routes){if(!Aa(t)||!ze(t.source)||typeof t.name!="string"||t.name.length>cp)return"bad route";if(!Uy.includes(t.role))return"bad route role";if(t.octave!==void 0&&!(Number.isInteger(t.octave)&&t.octave>=-1&&t.octave<=9))return"bad route octave";if(t.transpose!==void 0&&!(Number.isInteger(t.transpose)&&Math.abs(t.transpose)<=Wy))return"bad route transpose";if(t.layer!==void 0&&typeof t.layer!="boolean")return"bad route layer"}return null}return"unknown kind"}const Bc=e=>({id:e.id,source:e.source,note:e.note,velocity:e.velocity,startBeat:e.startBeat,lengthBeats:e.lengthBeats,role:e.role,offsetSec:e.offsetSec,spanBeats:e.spanBeats,gate:e.gate,hit:e.hit,root:e.root,...e.slice===void 0?{}:{slice:e.slice}}),fp=e=>e.type==="slot"?{type:"slot",id:e.id,beat:e.beat,slot:e.slot}:e.type==="take"?{type:"take",id:e.id,beat:e.beat,take:e.take,lengthBeats:e.lengthBeats,...e.gain===void 0?{}:{gain:e.gain},...e.offsetBeats===void 0?{}:{offsetBeats:e.offsetBeats},...e.peaks===void 0?{}:{peaks:[...e.peaks]},...e.normalize===void 0?{}:{normalize:e.normalize},...e.normalizeDb===void 0?{}:{normalizeDb:e.normalizeDb},...e.fromBeat===void 0?{}:{fromBeat:Hn(e.fromBeat)},...e.toBeat===void 0?{}:{toBeat:Hn(e.toBeat)},...e.fadeBeats===void 0?{}:{fadeBeats:Hn(e.fadeBeats)},...e.reverse===void 0?{}:{reverse:e.reverse}}:e.type==="lap"?{type:"lap",id:e.id,beat:e.beat,lengthBeats:e.lengthBeats}:e.type==="voice"?{type:"voice",id:e.id,beat:e.beat,state:e.state,...e.lengthBeats===void 0?{}:{lengthBeats:e.lengthBeats},...e.pass===void 0?{}:{pass:e.pass},...e.take===void 0?{}:{take:e.take},...e.peaks===void 0?{}:{peaks:[...e.peaks]}}:e.type==="param"?{type:"param",id:e.id,beat:e.beat,param:e.param,value:e.value,...e.label===void 0?{}:{label:e.label},...e.text===void 0?{}:{text:e.text},...e.from===void 0?{}:{from:e.from},...e.glide===void 0?{}:{glide:e.glide}}:{type:"chordPad",id:e.id,beat:e.beat,pad:e.pad},Jy=e=>e.type==="sound"?{type:"sound",id:e.id,beat:e.beat,...e.stopped===!0?{stopped:!0}:{}}:e.type!=="note"?fp(e):{type:"note",id:e.id,beat:e.beat,on:e.on,note:e.note,...e.on?{velocity:e.velocity}:{},...e.on&&e.slice!==void 0?{slice:e.slice}:{},...e.on&&e.name!==void 0?{name:e.name}:{},...e.pattern===!0?{pattern:!0}:{},...e.pattern===!0&&e.form!==void 0?{form:e.form}:{},...e.stopped===!0?{stopped:!0}:{}};function ev(e){if(Zy(e))return null;const t=e;return t.kind==="notes"?{v:it,kind:"notes",source:t.source,events:t.events.map(Bc)}:t.kind==="audition"?{v:it,kind:"audition",source:t.source,events:t.events.map(Bc),holdSec:t.holdSec}:t.kind==="played"?{v:it,kind:"played",source:t.source,events:t.events.map(Jy)}:t.kind==="controls"?{v:it,kind:"controls",source:t.source,events:t.events.map(fp)}:t.kind==="off"?{v:it,kind:"off",source:t.source,reason:t.reason,...t.atBeat===void 0?{}:{atBeat:t.atBeat}}:t.kind==="release"?{v:it,kind:"release",source:t.source,ids:[...t.ids]}:{v:it,kind:"routes",routes:t.routes.map(n=>({source:n.source,name:n.name,role:n.role,...n.octave===void 0?{}:{octave:n.octave},...n.transpose===void 0?{}:{transpose:n.transpose},...n.layer===void 0?{}:{layer:n.layer}}))}}const mp=/^[0-9a-f]{16}$/;function kt(e){let t=0;for(const i of e)t+=i.length;let n=2166136261^t,a=2654435769^Math.imul(t,668265261);for(const i of e){const s=new Uint32Array(i.buffer,i.byteOffset,i.length);for(let l=0;l<s.length;l++){const c=s[l];n=Math.imul(n^c,16777619),a=Math.imul(a^c,1540483477),a^=a>>>15}}const o=i=>{let s=i^i>>>16;return s=Math.imul(s,2246822507),s^=s>>>13,s=Math.imul(s,3266489909),s^=s>>>16,(s>>>0).toString(16).padStart(8,"0")};return o(n)+o(a^n)}const tv=/^[a-z0-9]{1,16}$/,qc=e=>e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");function nv(e){const t="@studio~",n=e.indexOf(t);if(n<0)return null;const a=e.slice(0,n+t.length),o=e.slice(n+t.length),i=o.indexOf("~"),s=i>=0&&tv.test(o.slice(0,i))?o.slice(i+1):o;if(!s||s.includes("~"))return null;const l=new RegExp(`^${qc(a)}(?:[a-z0-9]{1,16}~)?${qc(s)}-take-([1-9][0-9]{0,8})\\.f32$`);return c=>{const d=l.exec(c);return d?Number(d[1]):null}}const av=5e3;function ov(e,t){const n=e.channels*e.frames*4,a=t.filter(c=>c.size===n),o=c=>Number.isFinite(c.modified)&&c.modified>0,i=(c,d)=>Number(d.current)-Number(c.current)||(o(d)?d.modified:0)-(o(c)?c.modified:0);if(e.print)return[...a].sort(i);const s=Date.parse(e.created??"");if(!Number.isFinite(s))return[...a].sort(i);const l=a.filter(c=>!o(c)||c.modified>=s-av);return l.sort((c,d)=>{const u=o(c)?Math.abs(c.modified-s):Number.POSITIVE_INFINITY,p=o(d)?Math.abs(d.modified-s):Number.POSITIVE_INFINITY;return u-p||Number(d.current)-Number(c.current)}),l.length?l:a.filter(c=>c.current)}const iv=.005,rv=.02,sv=.002;function lv(e){const t=e.sampleRate,n=b=>Math.round(b*e.beatSeconds*t),a=n(e.region.fromBeat),o=n(e.region.toBeat);let i=Math.round(e.startTime*e.contextRate),s=n(e.offsetBeats);const l=e.region.reverse?a+o-e.frames:0,c=e.region.reverse?a+o:e.frames,d=Math.max(a,l);d>s&&(i+=Math.round((d-s)*e.contextRate/t),s=d);const u=Math.ceil((e.now+rv)*e.contextRate);i<u&&(s+=Math.round((u-i)*t/e.contextRate),i=u);const f=Math.min(o,c,n(e.lengthBeats))-s;if(f<sv*t)return null;const m=iv*t,g=Math.min(Math.max(m,e.region.fadeBeats*e.beatSeconds*t),(o-a)/2);return{when:i/e.contextRate,offset:(e.region.reverse?s-l:s)/t,duration:f/t,fade:cv(a-s,o-s,g,f,Math.min(m,f/2)).map(b=>({at:b.at/t,gain:b.gain}))}}function cv(e,t,n,a,o){const i=[{slope:0,base:1},{slope:1/n,base:-e/n},{slope:-1/n,base:t/n},{slope:1/o,base:0},{slope:-1/o,base:a/o}],s=[0,a];for(const[c,d]of i.entries())for(const u of i.slice(c+1)){if(d.slope===u.slope)continue;const p=(u.base-d.base)/(d.slope-u.slope);p>0&&p<a&&s.push(p)}s.sort((c,d)=>c-d);const l=[];for(const c of s){const d=l[l.length-1];if(d&&c-d.at<.001)continue;const u=Math.min(...i.map(p=>p.slope*c+p.base));l.push({at:c,gain:Math.max(0,Math.min(1,u))})}return l}const gp=-45,an=-70,Da=-20,Rc=.05,bp=128,dv=1e6,uv=3,pv=.25,hv=.05,fv=.01,mv=10,gv=.1,co=e=>10**(e/20),bv={takes:"layer"};function yv(e,t){return e?.notesIn?.(t,bv)??(()=>{})}function yp(e){return typeof e=="number"&&Number.isFinite(e)?Math.round(Math.max(an,Math.min(Da,e))):gp}const vv={thresholdDb:gp,nextVoice:1,voices:[]};function Po(e){const t=e&&typeof e=="object"?e:{},n=Array.isArray(t.voices)?t.voices.filter(o=>!!o&&[o.id,o.frames,o.sampleRate,o.channels].every(i=>typeof i=="number"&&Number.isInteger(i)&&i>0)):[];for(const o of n)o.normalizeDb!==void 0&&!(Number.isFinite(o.normalizeDb)&&Math.abs(o.normalizeDb)<=60)&&Reflect.deleteProperty(o,"normalizeDb");for(const o of n)o.created!==void 0&&typeof o.created!="string"&&Reflect.deleteProperty(o,"created"),o.print!==void 0&&!(typeof o.print=="string"&&mp.test(o.print))&&Reflect.deleteProperty(o,"print");const a=n.reduce((o,i)=>Math.max(o,i.id),0);return{thresholdDb:yp(t.thresholdDb),nextVoice:Math.max(a+1,typeof t.nextVoice=="number"?Math.floor(t.nextVoice):1),voices:n}}const wv=e=>`v${e}`;function Ri(e){const t=/^v(\d{1,9})$/.exec(e);return t?Number(t[1]):null}const vp=e=>{const t=e>0?20*Math.log10(e):-120;return Math.round(Math.max(0,Math.min(1,(t+60)/60))*100)/100};function kv(e,t=bp){const n=e[0]?.length??0;if(!n)return[];const a=Math.min(t,n),o=[];for(let i=0;i<a;i++){const s=Math.floor(i*n/a),l=Math.max(s+1,Math.floor((i+1)*n/a));let c=0;for(const d of e)for(let u=s;u<l;u++){const p=Math.abs(d[u]??0);p>c&&(c=p)}o.push(vp(c))}return o}function xv(e,t){const n=e[0]?.length??0;let a=0;for(let o=0;o<n;o++)for(const i of e)if(Math.abs(i[o]??0)>=t){a++;break}return a}class Pc{constructor(t,n=bp){this.total=t,this.points=n,this.max=new Float32Array(n)}max;frames=0;add(t){const n=t[0]?.length??0;for(let a=0;a<n;a++){const o=this.frames+a;if(o>=this.total)break;const i=Math.min(this.points-1,Math.floor(o*this.points/this.total));for(const s of t){const l=Math.abs(s[a]??0);l>(this.max[i]??0)&&(this.max[i]=l)}}this.frames=Math.min(this.total,this.frames+n)}values(){const t=this.total>0?Math.floor(this.frames*this.points/this.total):0;return Array.from(this.max.subarray(0,t),vp)}get fraction(){return this.total>0?this.frames/this.total:0}}class Pi{constructor(t){this.deps=t}serial=0;takes=[];jam=null;buffers=new Map;backwards=new Map;cuts=new Map;view={kind:"idle"};job=null;askedAt=0;confirmed=new Map;stats={asked:0,kept:0,quiet:0,played:0,cancelled:0};setThreshold(t){this.deps.state().thresholdDb=yp(t),this.deps.save(),this.deps.changed()}get voice(){return this.view}get busy(){const t=this.view.kind;return t==="asking"||t==="armed"||t==="recording"}clear(){this.busy||this.view.kind==="saving"||(this.view={kind:"idle"},this.deps.changed())}set(t){this.view=t,this.deps.changed()}message(t){const n=ev(t);n&&(n.kind==="controls"?this.controls(n.events):n.kind==="off"&&this.off(n.atBeat))}controls(t){for(const n of t)n.type==="lap"?this.heardLap(n.beat,n.lengthBeats):n.type==="take"?this.playTake(n):n.type==="voice"&&this.fromLupa(n)}heardLap(t,n){const a=this.jam,o=!!a;!a||t>a.to+n+1e-6||t<a.from-n?this.jam={from:t,to:t+n,lapBeat:t,lengthBeats:n}:(a.to=Math.max(a.to,t+n),t>=a.lapBeat&&(a.lapBeat=t,a.lengthBeats=n)),o||this.deps.changed()}jamming(t){const n=this.jam;return!!n&&t>=n.from-1e-6&&t<n.to-1e-6}jammingNow(){const t=this.beatNow();return t!==null&&this.jamming(t)}loopAt(t){const n=this.jam;if(!n||!this.jamming(t))return null;const a=n.lengthBeats,o=((t-n.lapBeat)%a+a)%a;return{bar:Math.floor(o/4)+1,beat:Math.floor(o%4)+1,bars:Math.max(1,Math.round(a/4))}}beatNow(){try{const t=this.deps.beatNow?.()??null;return t===null||!Number.isFinite(t)?null:t}catch{return null}}ask(){if(this.busy||!this.jammingNow())return!1;const t=this.beatNow()??0;return this.stats.asked++,this.askedAt=this.deps.now(),this.set({kind:"asking"}),this.tell({state:"ask",beat:t})?!0:(this.view.kind==="asking"&&this.set({kind:"failed",text:"Lupa didn't hear. Try again."}),!1)}cancel(){this.busy&&(this.drop(),this.stats.cancelled++,this.tell({state:"cancel",beat:this.beatNow()??0}),this.set({kind:"idle"}))}undo(){const t=this.view;return t.kind!=="added"?!1:this.tell({state:"undo",beat:this.beatNow()??0,take:t.take})}drop(){this.job&&this.deps.cancel(this.job.id),this.job=null}tell(t){try{return this.deps.report({v:it,kind:"played",events:[{type:"voice",id:`vp-${++this.serial}`,...t}]})}catch{return!1}}fromLupa(t){if(t.state==="armed"&&t.lengthBeats!==void 0)this.armed(t.beat,t.lengthBeats,t.pass??1);else if(t.state==="cancel"){if(!this.busy)return;this.drop(),this.set({kind:"idle"})}else if(t.state==="added"){t.take&&this.confirmed.set(t.take,t.pass??0);const n=this.view;n.kind==="added"&&(!t.take||t.take===n.take)&&this.set({...n,confirmed:!0,...t.pass?{pass:t.pass}:{}})}else if(t.state==="undone"){const n=this.view;n.kind==="added"&&t.take===n.take&&this.set({kind:"undone",pass:n.pass});const a=t.take?Ri(t.take):null;if(a!==null)try{this.deps.uncopyFromTakes?.(a)}catch{}}}async armed(t,n,a){if(this.job){if(Math.abs(this.job.beat-t)<1e-6)return;this.drop()}const o=this.view.kind!=="asking"&&!this.jammingNow(),i=dv+ ++this.serial,s={id:i,beat:t,lengthBeats:n,pass:a,started:o,frames:0,parts:[],peaks:new Pc(1),loud:!1,queued:!1,sentAt:0};if(this.job=s,this.set({kind:"armed",beat:t,lengthBeats:n,pass:a,started:o}),!this.deps.micOpen()){const f=await this.deps.openMic?.().catch(()=>!1)??!1;if(this.job!==s)return;if(!f||!this.deps.micOpen()){this.job=null,this.tell({state:"cancel",beat:t}),this.set({kind:"failed",text:"Allow the mic to record a voice pass."});return}}const l=this.deps.sampleRate(),c=this.deps.roundTrip(),d=this.deps.timeAt(t);if(d-this.deps.now()<hv){this.job=null,this.tell({state:"cancel",beat:t}),this.set({kind:"failed",text:"The mic opened too late for that loop. Try again."});return}const u=Math.round((d+c)*l),p=Math.round((this.deps.timeAt(t+n)+c)*l);p<=u||(s.frames=p-u,s.peaks=new Pc(s.frames),s.queued=!0,this.deps.record({id:i,startFrame:u,endFrame:p,channels:this.deps.inputChannels(),gate:co(this.deps.state().thresholdDb)}))}tick(){this.dropUnused();const t=this.view,n=this.deps.now();if(t.kind==="asking"&&n-this.askedAt>uv){this.set({kind:"failed",text:"Lupa didn't answer. Try again."});return}const a=this.job;if(a){if(t.kind==="armed"&&a.queued&&n>=this.deps.timeAt(a.beat)){this.set({kind:"recording",beat:a.beat,lengthBeats:a.lengthBeats,pass:a.pass,peaks:[],loud:a.loud});return}t.kind==="recording"&&n-a.sentAt>=pv&&a.parts.length&&(a.sentAt=n,this.tell({state:"recording",beat:a.beat,peaks:t.peaks}))}}level(t){const n=this.job;!n||this.view.kind!=="recording"||n.loud||t>=co(this.deps.state().thresholdDb)&&(n.loud=!0,this.set({...this.view,loud:!0}))}owns(t){return t!==void 0&&this.job?.id===t}capture(t){const n=this.job;if(!n||t.id!==n.id)return;if(t.type==="chunk"&&t.channels){n.parts.push(t.channels),n.peaks.add(t.channels);const o=this.view;o.kind==="recording"&&this.set({...o,peaks:n.peaks.values()});return}if(t.type!=="done")return;this.job=null;const a=(t.loudFrames??0)/this.deps.sampleRate();this.finish(n,Ic(n.parts),a>=Rc,n.lengthBeats)}async finish(t,n,a,o){const i=kv(n);if(!a||!n[0]?.length){this.stats.quiet++,this.tell({state:"quiet",beat:t.beat}),this.set({kind:"quiet",lengthBeats:t.lengthBeats,peaks:t.peaks.values()});return}this.set({kind:"saving",lengthBeats:t.lengthBeats,pass:t.pass,peaks:t.peaks.values()});const s=await this.keep(t.beat,o,n,i);if(!s){this.set({kind:"failed",text:"Lupa didn't take the voice pass."});return}const l=t.peaks.values(),c=this.confirmed.get(s);this.confirmed.clear();const d=Ri(s),u=d===null?void 0:this.deps.state().voices.find(p=>p.id===d);if(u)try{this.deps.copyToTakes?.(u,n,c||t.pass)}catch{}this.set({kind:"added",pass:c||t.pass,take:s,lengthBeats:t.lengthBeats,keptBeats:o,peaks:l,confirmed:c!==void 0})}async keep(t,n,a,o){const i=a[0]?.length??0;if(!i)return null;const s=this.deps.state(),l={id:s.nextVoice++,frames:i,sampleRate:this.deps.sampleRate(),channels:a.length,normalizeDb:Rt(a,this.deps.sampleRate()),created:new Date().toISOString(),print:kt(a)};s.voices.push(l),this.deps.save();const c=this.deps.storeVoice(l.id,a).catch(()=>!1);this.buffers.set(l.id,c.then(()=>this.deps.loadVoice(l))),await c;const d={type:"take",id:`lap-${l.id}`,beat:t,take:wv(l.id),lengthBeats:n,peaks:o,...l.normalizeDb!==void 0?{normalizeDb:l.normalizeDb}:{}},u=this.deps.report({v:it,kind:"played",events:[d]});return u&&this.stats.kept++,u?d.take:null}async playTake(t){const n=Ri(t.take),a=n===null?void 0:this.deps.state().voices.find(b=>b.id===n);if(!a||n===null)return;this.dropUnused();const o=t.offsetBeats??0,i={beat:t.beat,endBeat:t.beat+t.lengthBeats-o,playing:null,cancelled:!1};this.takes.push(i);let s=this.buffers.get(n);s||(s=this.deps.loadVoice(a),this.buffers.set(n,s));const l=await s;if(!l||i.cancelled){this.takes=this.takes.filter(b=>b!==i);return}const c=this.deps.beatSeconds();let d=this.deps.timeAt(t.beat);const u=Gy(t)??this.carriesOn(n,d,t);if(u){const b=u.reverse?this.backwardsOf(n,l):l,h=this.levelOf(t,a,l),y=lv({region:u,lengthBeats:t.lengthBeats,offsetBeats:o,beatSeconds:c,startTime:d,now:this.deps.now(),contextRate:this.deps.sampleRate(),sampleRate:l.sampleRate,frames:l.length});if(!y){this.takes=this.takes.filter(v=>v!==i);return}i.edited=n;const k=this.backwards.get(n);k&&u.reverse&&(k.until=Math.max(k.until,y.when+y.duration)),i.playing=this.deps.play(b,y.when,y.offset,y.duration,h,y.fade),this.stats.played++;return}let p=o*c;const f=this.deps.timeAt(i.endBeat),m=this.deps.now();d<m&&(p+=m-d,d=m);const g=Math.min(f-d,l.duration-p);if(g<=.02){this.takes=this.takes.filter(b=>b!==i);return}i.playing=this.deps.play(l,d,p,g,this.levelOf(t,a,l)),this.stats.played++}levelOf(t,n,a){let o=Math.max(0,Math.min(Br,t.gain??1));if(t.normalize){if(n.normalizeDb===void 0){const i=Array.from({length:a.numberOfChannels},(s,l)=>a.getChannelData(l));n.normalizeDb=Rt(i,a.sampleRate),this.deps.save()}o*=10**(n.normalizeDb/20)}return o}carriesOn(t,n,a){const o=this.cuts.get(t);return o===void 0||!a.offsetBeats||Math.abs(n-o)>gv?null:{fromBeat:0,toBeat:a.lengthBeats,fadeBeats:0,reverse:!1}}backwardsOf(t,n){const a=this.deps.now(),o=this.backwards.get(t)??{audio:this.deps.reversed(n),until:a};return o.until=Math.max(o.until,a),this.backwards.set(t,o),o.audio}dropUnused(){const t=this.deps.now();for(const[n,a]of this.backwards)a.until+mv<t&&this.backwards.delete(n);this.takes.some(n=>n.edited!==void 0)&&(this.takes=this.takes.filter(n=>n.edited===void 0||this.deps.timeAt(n.endBeat)+1>t))}off(t){if(t===void 0){const o=!!this.jam;this.jam=null;const i=this.deps.now();for(const s of this.backwards.values())s.until=Math.min(s.until,i);this.stopped(),o&&this.deps.changed()}const n=t===void 0?void 0:this.deps.timeAt(t),a=[];for(const o of this.takes){if(t!==void 0&&o.endBeat<=t){a.push(o);continue}o.cancelled=!0,o.edited!==void 0&&this.cuts.set(o.edited,n??this.deps.now()),o.playing?.stop(t!==void 0&&o.beat<t?n:void 0)}this.takes=a}stopped(){const t=this.view;if(t.kind==="asking"){this.set({kind:"idle"});return}const n=this.job;if(!n)return;const a=this.deps.now();if(t.kind==="armed"||a<this.deps.timeAt(n.beat)){this.drop(),this.set({kind:"idle"});return}this.drop();const o=Ic(n.parts),i=o[0]?.length??0,s=this.deps.sampleRate(),l=co(this.deps.state().thresholdDb),c=xv(o,l)/s>=Rc,d=this.deps.beatSeconds(),u=Math.max(.001,Math.min(n.lengthBeats,i/s/d));this.finish(n,o,c,u)}static fadeSeconds=fv}function Ic(e){const t=e[0]?.length??0,n=e.reduce((a,o)=>a+(o[0]?.length??0),0);return Array.from({length:t},(a,o)=>{const i=new Float32Array(n);let s=0;for(const l of e){const c=l[o];c&&(i.set(c,s),s+=c.length)}return i})}const Xe=10,Dn=e=>e===Xe-1?"0":String(e+1);function Oc(e){const t=/^(?:Digit|Numpad)([0-9])$/.exec(e);if(!t)return null;const n=Number(t[1]);return n===0?Xe-1:n-1}function At(e){return Array.from({length:Xe},(t,n)=>{const a=e.snippets?.[n];return a?{start:a.start,end:a.end}:null})}const Io=e=>e.filter(Boolean).length;function $v(e){for(let t=0;t<Xe;t++)if(!e[t])return t;return null}const Rr=(e,t)=>!!e&&!!t&&e.start===t.start&&e.end===t.end;function wp(e,t,n){const a=At({snippets:e});return t>=0&&t<Xe&&(a[t]={start:n.start,end:n.end}),a}function Mv(e,t){const n=At({snippets:e});return t>=0&&t<Xe&&(n[t]=null),n}function Av(e,t){const n=$v(e);return n===null?null:{snippets:wp(e,n,t),slot:n}}const Ev="All 10 snippets are saved. ⇧-click a number to save Start–End over it, or ⌥-click one to clear it.";function Sv(e){return Io(e)?At({snippets:e}):void 0}function Tv(e,t){if(!Array.isArray(t))return;const n=vn(e,"off"),a=Array.from({length:Xe},(o,i)=>{const s=t[i];if(!s||typeof s!="object")return null;const l=s.start,c=s.end;if(typeof l!="number"||typeof c!="number"||!Number.isFinite(l)||!Number.isFinite(c))return null;const d=Math.round(l),u=Math.round(c);return d<0||u>e.frames||u-d<n?null:{start:d,end:u}});return Io(a)?a:void 0}const Qn=500,Lv=2;function Zt(e){return Math.round(e*10)/10}function Ls(e){return Number.isFinite(e)?Zt(Math.max(-Qn,Math.min(Qn,e))):0}function kp(e,t,n){return Ls(e+t*(n?10:1))}function Cs(e){const t=Zt(e);if(t===0)return"0 ms";const n=Math.abs(t),a=Number.isInteger(n)?String(n):n.toFixed(1);return`${t<0?"−":"+"}${a} ms`}function Cv(e,t){return Math.round(e/1e3*t)}function Fv(e,t,n){const a=Cv(t,n);return a===0?e:e.map(o=>{const i=new Float32Array(o.length);return a<0?i.set(o.subarray(Math.min(o.length,-a)),0):a<o.length&&i.set(o.subarray(0,o.length-a),a),i})}function Nv(e,t){if(e.source!=="mic"||t.roundTripMs===null||e.timingNoteOff)return null;const n=Zt(t.roundTripMs+t.nudgeMs),a=e.tripMs===void 0||e.tripEstimate===!0,o=Zt(e.tripMs??t.estimateMs),i=e.shiftMs??0,s=Zt(n-(o-i));return Math.abs(s)<=Lv?null:{usedMs:o,estimate:a,nowMs:n,lateMs:s,matchMs:Ls(i-s)}}const zv={mic:"Mic",master:"Master",file:"File",computer:"Computer",lupa:"From LUPA"};function xp(e){return Fs(e)==="computer"?"unknown":null}const Oo=24,Ba=40;function Fs(e){return e.source??(e.name===`Master ${e.id}`?"master":"mic")}function Pe(e){return e.snap??hy}function Dv(e,t){e.source??=Fs(e);const n=t.replace(/\s+/g," ").trim().slice(0,Ba);return!n||n===`Take ${e.id}`?e.name=void 0:e.name=n,e.name}const jn={bars:2,monitor:!1,roundTripMs:null,nudgeMs:0,takes:[],selected:null,nextId:1,master:1,source:"mic",input:null,countIn:Qu,cue:Zu,click:!0,lupa:vv};function $e(e){return e.name??`Take ${e.id}`}const $p=new Set([1,2,4,8]);function Bv(e,t){return typeof e!="number"||!Number.isFinite(e)?null:$p.has(e)||(t==="file"||t==="lupa")&&Number.isInteger(e)&&e>=1&&e<=zo?e:null}function qa(e){const t=e&&typeof e=="object"?e:{},n=(l,c,d)=>typeof l=="number"&&Number.isFinite(l)&&l>=c&&l<=d?l:null,a=Array.isArray(t.takes)?t.takes.flatMap(l=>{const c=l&&typeof l=="object"?l:{},d=n(c.id,1,1e9),u=Bv(c.bars,c.source),p=n(c.bpm,20,300),f=n(c.sampleRate,8e3,192e3),m=n(c.channels,1,2),g=n(c.frames,0,1e9);if(d===null||u===null||p===null||f===null||m===null||g===null)return[];if(c.saved!==!0)return[];const b=typeof c.name=="string"&&c.name.trim()?c.name.trim().slice(0,Ba):void 0,h={id:d,bars:u,bpm:p,sampleRate:f,channels:m,frames:g,created:String(c.created??""),saved:!0,...b?{name:b}:{}};(c.source==="mic"||c.source==="master"||c.source==="file"||c.source==="computer"||c.source==="lupa")&&(h.source=c.source);const y=gy(h,c.region);y&&(h.region=y),typeof c.snap=="string"&&pn.includes(c.snap)&&(h.snap=c.snap);const k=Tv(h,c.snippets);k&&(h.snippets=k);const v=yt(c.crossfade);v&&(h.crossfade=v);const A=_y(c.normalize);A&&(h.normalize=A);const S=n(c.levelDb,-Oo,Oo);S&&(h.levelDb=S);const x=n(c.shiftMs,-Qn,Qn);x&&(h.shiftMs=x);const w=n(c.fromVoice,1,1e9);w!==null&&(h.fromVoice=Math.floor(w));const M=n(c.tripMs,0,2e3);return M!==null&&(h.tripMs=M),c.tripEstimate===!0&&(h.tripEstimate=!0),c.timingNoteOff===!0&&(h.timingNoteOff=!0),typeof c.print=="string"&&mp.test(c.print)&&(h.print=c.print),[h]}):[],o=n(t.bars,1,8),i=n(t.selected,1,1e9),s=Math.max(n(t.nextId,1,1e9)??1,...a.map(l=>l.id+1));return{bars:o!==null&&$p.has(o)?o:jn.bars,monitor:typeof t.monitor=="boolean"?t.monitor:jn.monitor,roundTripMs:n(t.roundTripMs,0,1e3),nudgeMs:n(t.nudgeMs,-10,10)??0,takes:a,selected:i!==null&&a.some(l=>l.id===i)?i:t.selected===null&&a.at(-1)?.source==="lupa"?null:a.at(-1)?.id??null,nextId:s,master:n(t.master,0,1)??jn.master,source:t.source==="master"||t.source==="computer"?t.source:"mic",input:qv(t.input),countIn:O0(t.countIn),cue:_0(t.cue),click:t.click!==!1,lupa:Po(t.lupa),...t.fx&&typeof t.fx=="object"?{fx:t.fx}:{}}}function qv(e){if(!e||typeof e!="object"||Array.isArray(e))return null;const t=e,n=typeof t.id=="string"?t.id.slice(0,200):"",a=typeof t.label=="string"?t.label.replace(/\s+/g," ").trim().slice(0,80):"";return n&&n!=="default"?{id:n,label:a||"Input"}:null}function Rv(e,t=oi()){try{const n=t?.getItem(e);return n?qa(JSON.parse(n)):{...jn,takes:[],lupa:Po(null)}}catch{return{...jn,takes:[],lupa:Po(null)}}}const Mp="lucy.calibration.v1",Pr=e=>e.roundTripMs!==null||e.nudgeMs!==0;function Pv(e,t=oi()){try{const n=t?.getItem(Mp),a=n?qa(JSON.parse(n)):null;a&&Pr(a)?(e.roundTripMs=a.roundTripMs,e.nudgeMs=a.nudgeMs):Pr(e)&&Ap(e,t)}catch{}return e}function Ap(e,t=oi()){if(Pr(e))try{t?.setItem(Mp,JSON.stringify({roundTripMs:e.roundTripMs,nudgeMs:e.nudgeMs}))}catch{}}function Iv(e,t){const n=`${t}-take-`;let a=0;for(const o of e){if(!o.startsWith(n))continue;const i=/^([1-9][0-9]{0,8})\.f32$/.exec(o.slice(n.length));i&&(a=Math.max(a,Number(i[1])))}return a}function Ov(e,t,n=oi()){try{n?.setItem(e,JSON.stringify(t))}catch{}}function oi(){try{return globalThis.localStorage??null}catch{return null}}function _v(e,t){return(e??"").replace(/\s+/g," ").trim().slice(0,60)||$e(t)}function Ep(e,t){return{name:$e(e),sampleRate:t.sampleRate,channels:t.channels,...t.bars!==void 0?{bars:t.bars}:{},bpm:t.bpm,...xp(e)?{rights:"unknown"}:{}}}class Hv{constructor(t,n){this.state=t,this.removeFile=n}pending=new Map;delete(t){const n=this.state.takes.findIndex(o=>o.id===t),a=this.state.takes[n];return a?(this.pending.set(t,{meta:a,index:n,selected:this.state.selected===t}),this.state.takes.splice(n,1),this.state.selected===t&&(this.state.selected=null),!0):!1}undo(t){const n=this.pending.get(t);return n?(this.pending.delete(t),this.state.takes.some(a=>a.id===t)||this.state.takes.splice(Math.min(n.index,this.state.takes.length),0,n.meta),n.selected&&(this.state.selected=t),n.meta):null}async settle(t){this.pending.delete(t)&&await this.removeFile(t)}get held(){return[...this.pending.keys()]}}function Cn(e,t){return`${e}-take-${t}.f32`}function Sp(e){return e.channels*e.frames*4}class Tp{constructor(t,n={}){this.prefix=t,this.options=n}memory=new Map;elsewhere=new Set;dir=null;epoch=0;ready=Promise.resolve();adopt(t,n){return t===this.prefix||!n.length?this.ready:(this.ready=(async()=>{const a=await this.folder();if(a)for(const o of n){try{await a.getFileHandle(Cn(this.prefix,o));continue}catch{}try{const i=await(await a.getFileHandle(Cn(t,o))).getFile();await Ii(a,Cn(this.prefix,o),[await i.arrayBuffer()])}catch{}}})(),this.ready)}async highestOnDisk(){await this.ready;const t=await this.folder();if(!t)return 0;try{return Iv(await _c(t),this.prefix)}catch{return 0}}folder(){return this.dir??=(async()=>{try{const t=await navigator.storage?.getDirectory?.();return t?await t.getDirectoryHandle("lucy",{create:!0}):null}catch{return null}})(),this.dir}forget(){this.epoch++,this.memory.clear(),this.elsewhere.clear()}async save(t,n){return await this.store(t,n)==="saved"}async store(t,n){this.memory.set(t,{channels:n}),this.elsewhere.delete(t),await this.ready;const a=await this.folder();if(!a)return"unavailable";try{return await Ii(a,Cn(this.prefix,t),n)?"saved":"unavailable"}catch(o){return o?.name==="QuotaExceededError"?"full":"unavailable"}}async load(t){const n=s=>s.length===t.channels&&s.every(l=>l.length===t.frames),a=this.memory.get(t.id);if(a&&n(a.channels)){if(!t.print)return this.stamp(t,a);if(a.print??=kt(a.channels),a.print===t.print)return a.channels}const o=this.epoch;await this.ready;const i=await this.folder();if(!i)return null;try{const s=await this.find(i,t);if(!s)return null;const l={channels:s.channels,print:s.print};return o===this.epoch&&this.memory.set(t.id,l),this.stamp(t,l)}catch{return null}}stamp(t,n){return t.print||(n.print??=kt(n.channels),t.print=n.print,this.options.stamped?.(t)),n.channels}async find(t,n){const a=Cn(this.prefix,n.id),o=Sp(n),i=await Hc(t,a),s=async u=>{const p=await(await t.getFileHandle(u)).getFile();if(p.size!==o)return null;const f=new Float32Array(await p.arrayBuffer());return{channels:Array.from({length:n.channels},(g,b)=>f.slice(b*n.frames,(b+1)*n.frames)),print:kt([f])}},l=nv(this.prefix);if(i&&i.size===o&&(n.print||!l)){const u=await s(a);if(u&&(!n.print||u.print===n.print))return this.elsewhere.delete(n.id),u}if(!l)return null;const c=i?[{...i,name:a,current:!0}]:[];for(const u of await _c(t).catch(()=>[])){if(u===a||l(u)!==n.id)continue;const p=await Hc(t,u);p&&c.push({...p,name:u,current:!1})}const d=ov({channels:n.channels,frames:n.frames,created:n.created??"",print:n.print},c).filter(u=>!(n.print&&u.current));for(const u of d){const p=await s(u.name);if(!(!p||n.print&&p.print!==n.print)){if(u.current)return this.elsewhere.delete(n.id),p;if(i)this.elsewhere.add(n.id);else try{await Ii(t,a,p.channels)}catch{}return p}}return null}async remove(t){if(this.memory.delete(t),await this.ready,this.elsewhere.delete(t))return;const n=await this.folder();try{await n?.removeEntry(Cn(this.prefix,t))}catch{}}}async function _c(e){const t=[];for await(const n of e.keys())t.push(n);return t}async function Hc(e,t){try{const n=await(await e.getFileHandle(t)).getFile();return{size:n.size,modified:Number(n.lastModified)||0}}catch{return null}}async function Ii(e,t,n){const o=await(await e.getFileHandle(t,{create:!0})).createWritable?.();if(!o)return!1;for(const i of n)await o.write(i);return await o.close(),!0}function jv(e,t,n=!1){const a=e[0]?.length??0,o=e.length,i=a*o*4,s=n&&a>0?68:0,l=new DataView(new ArrayBuffer(44+i+s)),c=(u,p)=>{for(let f=0;f<p.length;f++)l.setUint8(u+f,p.charCodeAt(f))};c(0,"RIFF"),l.setUint32(4,36+i+s,!0),c(8,"WAVE"),c(12,"fmt "),l.setUint32(16,16,!0),l.setUint16(20,3,!0),l.setUint16(22,o,!0),l.setUint32(24,t,!0),l.setUint32(28,t*o*4,!0),l.setUint16(32,o*4,!0),l.setUint16(34,32,!0),c(36,"data"),l.setUint32(40,i,!0);let d=44;for(let u=0;u<a;u++)for(let p=0;p<o;p++)l.setFloat32(d,e[p]?.[u]??0,!0),d+=4;if(s){c(d,"smpl"),l.setUint32(d+4,s-8,!0);const u=d+8;l.setUint32(u+8,Math.round(1e9/t),!0),l.setUint32(u+12,60,!0),l.setUint32(u+28,1,!0),l.setUint32(u+36+12,a-1,!0),l.setUint32(u+36+8,0,!0)}return new Uint8Array(l.buffer)}const Ns="netcomposer.lucy",_o=1;function Wv(e){const{roundTripMs:t,nudgeMs:n,...a}=qa(JSON.parse(JSON.stringify(e)));return{format:Ns,v:_o,...a,fx:ti(a.fx)}}function Uv(e,t){const n=Vv(t);return{...n,roundTripMs:e.roundTripMs,nudgeMs:e.nudgeMs,nextId:Math.max(n.nextId,e.nextId)}}function Vv(e){if(!e||typeof e!="object"||Array.isArray(e))throw new Error("Not a LUCY preset: expected an object.");const t=e;if(t.format!==void 0&&t.format!==Ns)throw new Error(`Not a LUCY preset: format ${String(t.format)}.`);if(t.v!==void 0){if(typeof t.v!="number"||!Number.isInteger(t.v)||t.v<0)throw new Error("Not a LUCY preset: bad version.");if(t.v>_o)throw new Error(`LUCY preset v${t.v} is newer than this LUCY (v${_o}).`)}if(!Array.isArray(t.takes)||typeof t.bars!="number")throw new Error("Not a LUCY preset: no takes or length.");const n=qa(t);return{...n,fx:ti(n.fx)}}function Gv(e){return e.replace(/[\\/]/g,"~")}function Kv(e,t=za()){const n=yc("lucy.state",t),a=yc("lucy",t),o=typeof e?.storageKey=="function"?e.storageKey.bind(e):null;return o?{state:o("lucy.state"),files:Gv(o("lucy")),legacyState:n,legacyFiles:a}:{state:n,files:a,legacyState:n,legacyFiles:a}}function Yv(e,t,n=!0){if(!n||!t||e.state===e.legacyState)return null;try{if(t.getItem(e.state)!==null)return null;const a=t.getItem(e.legacyState);let o={...jn,takes:[],lupa:Po(null)};if(a)try{o=qa(JSON.parse(a))}catch{}return t.setItem(e.state,JSON.stringify(o)),a?o.takes.map(i=>i.id):null}catch{return null}}const Xv=50,jc=(e,t)=>e.start===t.start&&e.end===t.end,Oi=e=>({start:e.start,end:e.end});class Qv{constructor(t=Xv){this.depth=t}takes=new Map;of(t){let n=this.takes.get(t);return n||(n={undo:[],redo:[]},this.takes.set(t,n)),n}record(t,n,a,o="move",i){if(jc(n,a))return;const s=this.of(t);s.redo.length=0;const l=s.undo.at(-1);if(o==="held"&&l?.key&&!l.recall){l.after=Oi(a),jc(l.before,l.after)&&s.undo.pop();return}const c={before:Oi(n),after:Oi(a)};o!=="move"&&(c.key=!0),i&&(c.recall={...i}),s.undo.push(c),s.undo.length>this.depth&&s.undo.splice(0,s.undo.length-this.depth)}peek(t){return this.takes.get(t)?.undo.at(-1)??null}undo(t){const n=this.takes.get(t),a=n?.undo.pop();return!n||!a?null:(a.key=!1,n.redo.push(a),a)}redo(t){const n=this.takes.get(t),a=n?.redo.pop();return!n||!a?null:(n.undo.push(a),a)}count(t){const n=this.takes.get(t);return{undo:n?.undo.length??0,redo:n?.redo.length??0}}clear(t){this.takes.delete(t)}clearAll(){this.takes.clear()}}function ii(e){const t=e.before.start!==e.after.start,n=e.before.end!==e.after.end;return t&&n?"both":t?"start":"end"}function Zv(e,t,n){return!!t.recall&&!!n&&n.id===e&&n.slot===t.recall.slot}function Lp(e,t,n,a=!1){const o=n==="undo"?t.before:t.after,i=n==="undo"?t.after:t.before,s=ii(t),l=s!=="end"&&Oe(e,o.start)===Oe(e,i.start)||s!=="start"&&Oe(e,o.end)===Oe(e,i.end),c=p=>l?`${(p/e.sampleRate*1e3).toFixed(2)} ms`:Oe(e,p),d=n==="undo"?"back to":"again at",u=s==="both"?`Start and End ${d} ${c(o.start)}–${c(o.end)} · was ${c(i.start)}–${c(i.end)}`:s==="start"?`Start ${d} ${c(o.start)} · was ${c(i.start)}`:`End ${d} ${c(o.end)} · was ${c(i.end)}`;return a&&t.recall?`Snippet ${Dn(t.recall.slot)} cancelled · ${u}`:u}function Jv(e){return e?`${e} step${e===1?"":"s"} to undo`:""}const ew="audio/*,.wav,.mp3,.m4a,.aac,.ogg,.oga,.flac,.aif,.aiff,.webm",Wc="WAV · AIFF · FLAC · MP3 · M4A · AAC · OGG · WebM",Bn=8,tw=40,nw=240,aw=/\.(wav|mp3|m4a|aac|ogg|oga|flac|aif|aiff|webm)$/i;function Uc(e){return e.type.startsWith("audio/")||aw.test(e.name)}function ow(e){const t=e.filter(n=>n.kind==="file");return t.length?t.some(n=>n.type.startsWith("audio/"))?"audio":t.every(n=>n.type!=="")?"other":"unknown":"none"}function iw(e){return e.replace(/\.[^./\\]{1,5}$/,"").replace(/\s+/g," ").trim().slice(0,Ba).trim()||void 0}function rw(e){const t=e.replace(/\.[^./\\]{1,5}$/,""),n=s=>Number.isFinite(s)&&s>=tw&&s<=nw,o=[...t.matchAll(/(\d{2,3}(?:\.\d+)?)\s*bpm\b/gi)].map(s=>Number(s[1])).find(n);if(o!==void 0)return o;const i=t.split(/[\s_\-.()[\]]+/).filter(s=>/^\d{2,3}$/.test(s)).map(Number);for(let s=i.length-1;s>=0;s--)if(n(i[s]))return i[s];return null}const Cp=3e7,sw=e=>Math.round(e/1e6),Ir=(e,t,n)=>`${e} ${t?"are":"is"} large: ${t?"they use":"it uses"} ${sw(n)} MB of this browser's storage and memory.`;function lw(e){return e>Cp?Ir("This take",!1,e):""}function cw(e){const t=e.filter(o=>o.bytes>Cp);if(!t.length)return"";const n=t.reduce((o,i)=>o+i.bytes,0),a=t.map(o=>o.id).join(", ");return t.length===1?Ir(`Take ${a}`,!1,n):Ir(`Takes ${a}`,!0,n)}function dw(e,t,n){const a=d=>Math.round(d*4*pt(n)*t),o=a(1);let i=Math.min(zo,Math.max(1,Math.ceil(e/o)));for(;i>1&&a(i-1)>=e;)i--;for(;i<zo&&a(i)<e;)i++;const s=a(i),l=e>s;if(l)return{bars:i,frames:s,trimmed:l,loopBars:i};const c=Math.max(1,Math.round(e/o));return c>=i?{bars:i,frames:s,trimmed:l,loopBars:i}:{bars:i,frames:s,trimmed:l,region:{start:0,end:a(c)},loopBars:c}}function uw(e,t){const n=e/t;if(n<60)return`${n.toFixed(1)} s`;const a=Math.floor(n/60);return`${a}:${String(Math.round(n-a*60)).padStart(2,"0")}`}function pw(e){const t=`${e.fit.loopBars} bar${e.fit.loopBars===1?"":"s"}`,n=`${Math.round(e.bpm*10)/10} BPM${e.fromName?" (from its name)":""}`,a=e.fit.trimmed?`, cut at ${e.fit.bars} bars`:"",o=e.saved?"":" Kept until you reload: this browser has no file storage here.",i=lw(e.bytes??0);return`${e.fileName} is take ${e.id}: ${e.seconds}, looped as ${t} at ${n}${a}.${i?` ${i}`:""}${o}`}function hw(e){return`Couldn't read ${e}: not an audio file this browser can decode. A WAV or FLAC copy will load.`}const ya="http://www.w3.org/2000/svg";function fw(e){const t=o=>`${Number.isInteger(o)?o:o.toFixed(1)} ms`,n=e.estimate?`the ${t(e.usedMs)} estimate`:t(e.usedMs),a=Math.abs(e.lateMs);return`Recorded with ${n}; this setup measures ${t(e.nowMs)}. It plays ${t(a)} ${e.lateMs>0?"late":"early"}.`}function N(e,t,n={},...a){const o=document.createElement(e);t&&(o.className=t);for(const[i,s]of Object.entries(n))o.setAttribute(i,s);return o.append(...a),o}function le(e,t){e.textContent!==t&&(e.textContent=t)}function Te(e,t,n){n===null?e.hasAttribute(t)&&e.removeAttribute(t):e.getAttribute(t)!==n&&e.setAttribute(t,n)}function Fn(e,t,n){Te(e,`data-${t}`,n?"true":null)}function Vc(){const e=document.createElementNS(ya,"svg");e.setAttribute("class","lucy-wave-svg"),e.setAttribute("viewBox",`0 -1 ${ai} 2`),e.setAttribute("preserveAspectRatio","none"),e.setAttribute("aria-hidden","true");const t=i=>{const s=document.createElementNS(ya,"path");return s.setAttribute("class",i),e.append(s),s},n=t("lucy-wave-beats"),a=t("lucy-wave-bars"),o=t("lucy-wave-env");return{svg:e,beats:n,bars:a,env:o}}function mw(){const e=document.createElementNS(ya,"svg");e.setAttribute("class","lucy-take-play-icon"),e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("aria-hidden","true");const t=document.createElementNS(ya,"path");t.setAttribute("class","lucy-icon-play"),t.setAttribute("d","M7 5 L19 12 L7 19 Z");const n=document.createElementNS(ya,"path");return n.setAttribute("class","lucy-icon-stop"),n.setAttribute("d","M6 6 H18 V18 H6 Z"),e.append(t,n),e}function _i(e){return e.map(t=>`M${Math.round(t*ai*100)/100} -1V1`).join("")}class gw{constructor(t){this.on=t,this.el=N("div","lucy-takes"),this.list=N("div","lucy-take-list",{role:"list"});const n=N("button","nc-page-action",{type:"button","data-lucy-action":"load file"},"Load file");n.addEventListener("click",()=>this.on.load()),W("action:load file",n),this.loadCount=N("span","lucy-load-count");const a=N("div","lucy-load-row");a.append(n,this.loadCount),this.emptyLine=N("button","lucy-takes-empty",{type:"button"}),this.emptyLine.addEventListener("click",()=>this.on.load()),W("takes:empty",this.emptyLine),this.emptyLine.append(N("span","lucy-takes-empty-line lucy-for-mouse",{},"Drop an audio file here, or click to choose one."),N("span","lucy-takes-empty-line lucy-for-touch",{},"Tap to choose an audio file."),N("span","lucy-takes-empty-sub"),N("span","lucy-takes-empty-hint",{},Wc)),this.slot=N("div","lucy-drop-slot",{"aria-hidden":"true"}),this.slot.append(N("span","lucy-drop-title"),N("span","lucy-drop-sub")),this.slot.hidden=!0,this.el.append(a,this.slot,this.emptyLine,this.list),document.addEventListener("pointerdown",o=>{this.openMenu&&!this.openMenu.root.querySelector(".lucy-take-more-wrap")?.contains(o.target)&&this.closeMenu()})}el;list;emptyLine;loadCount;slot;cards=new Map;live=null;openMenu=null;render(t){this.renderLive(t.live);const n=!t.takes.length&&!t.live,a=t.takes.length;if(le(this.loadCount,a?`or drop audio here · ${a} take${a===1?"":"s"} in this browser`:"No takes yet"),this.renderSlot(t),this.emptyLine.hidden=!n||!!t.drop,n){const s=this.emptyLine.querySelector(".lucy-takes-empty-sub");s&&le(s,`It becomes a take on the bar grid at ${t.tempo}, kept in this browser. ${t.hint}`)}const o=new Set;let i=this.live?.root??null;for(const s of t.takes){o.add(s.id);let l=this.cards.get(s.id);l||(l=this.create(s),this.cards.set(s.id,l)),this.update(l,s,t),(i?i.nextElementSibling:this.list.firstElementChild)!==l.root&&(i?i.after(l.root):this.list.prepend(l.root)),i=l.root}for(const[s,l]of this.cards)o.has(s)||(this.openMenu===l&&(this.openMenu=null),l.root.remove(),this.cards.delete(s))}renderSlot(t){const n=t.drop;if(this.slot.hidden=!n,!n)return;Te(this.slot,"data-kind",n.kind==="other"?"other":"audio");const a=this.slot.querySelector(".lucy-drop-title"),o=this.slot.querySelector(".lucy-drop-sub");if(!a||!o)return;if(n.kind==="other"){le(a,"Not an audio file"),le(o,`LUCY loads ${Wc.split(" · ").join(", ")}.`);return}const i=Math.min(n.count,Bn);le(a,i<=1?`Drop to load it as Take ${n.next}`:`Drop to load ${n.count>Bn?`the first ${i}`:`all ${i}`} as Takes ${n.next} to ${n.next+i-1}`),le(o,`${i<=1?"1 audio file. It lands":`${i} audio files. They land`} here, on the bar grid at ${n.bpm} BPM, kept in this browser.`)}setPlayhead(t,n){for(const a of this.cards.values()){const o=a.id===t&&n>=0;if(o){const i=n.toFixed(4);a.wave.style.getPropertyValue("--lucy-at")!==i&&a.wave.style.setProperty("--lucy-at",i)}Fn(a.wave,"head",o)}}card(t){return this.cards.get(t)?.root}renderLive(t){if(!t){this.live?.root.remove(),this.live=null;return}if(!this.live){const i=N("span","lucy-take-live-label",{"aria-live":"polite"}),s=N("button","nc-page-action lucy-take-action",{type:"button"},"Cancel");s.addEventListener("click",()=>this.on.cancelRecording()),W("take:cancel",s,s);const{svg:l,bars:c,env:d}=Vc(),u=N("span","lucy-take-count",{"aria-hidden":"true",hidden:""}),p=N("div","lucy-take-wave",{"data-live":"true"},l,u),f=N("span","lucy-take-name lucy-take-name-live",{},"New take"),m=N("article","lucy-take",{"data-live":"true",role:"listitem","aria-label":"Recording"},N("div","lucy-take-hd",{},f,i,N("div","lucy-take-actions",{},s)),p);W("take:recording",i),this.list.prepend(m),this.live={root:m,label:i,count:u,env:d,bars:c,drawn:""}}le(this.live.label,t.label);const n=t.count??null;this.live.count.hidden=n===null,le(this.live.count,n===null?"":String(n));const a=t.bars.join(",");this.live.bars.dataset.key!==a&&(this.live.bars.dataset.key=a,this.live.bars.setAttribute("d",_i(t.bars)));const o=t.peaks?`${t.filled}`:"";o!==this.live.drawn&&(this.live.drawn=o,this.live.env.setAttribute("d",t.peaks?wc(t.peaks,t.filled):"")),this.list.firstElementChild!==this.live.root&&this.list.prepend(this.live.root)}create(t){const n=t.id,a=N("h3","lucy-take-name",{tabindex:"0"}),o=N("span","lucy-take-region nc-readout"),i=(q,re)=>{const tt=N("button","nc-page-action lucy-take-action",{type:"button","data-take-action":re},q);return W(`take:${re}`,tt,tt),tt},s=N("button","lucy-take-play",{type:"button","data-take-action":"play","aria-label":"Play","aria-pressed":"false"},mw());W("take:play",s,s);const l=N("span","lucy-take-source");W("take:source",l);const c=N("span","lucy-take-source lucy-take-rights");W("take:rights",c);const d=i("Send to Sampler","send"),u=N("button","nc-page-action lucy-take-action lucy-take-more",{type:"button","aria-haspopup":"menu","aria-expanded":"false","aria-label":"More actions","data-take-action":"more"},"⋯");W("take:more",u,u);const p=i("↶ Undo","undo");p.setAttribute("aria-label","Undo the last Start or End move"),p.hidden=!0;const f=N("button","lucy-take-menu-item",{type:"button",role:"menuitem","data-take-action":"download"},"Download WAV"),m=N("button","lucy-take-menu-item",{type:"button",role:"menuitem","data-take-action":"delete"},"Delete");W("take:download",f,f),W("take:delete",m,m);const g=N("div","lucy-take-menu",{role:"menu"},f,m);g.hidden=!0;const b=N("div","lucy-take-actions",{},d,p,N("span","lucy-take-more-wrap",{},u,g)),{svg:h,env:y}=Vc(),k=q=>{const re=N("div","lucy-take-marker",{role:"slider",tabindex:"0","data-marker":q,"aria-orientation":"horizontal"});return W(`take:${q}`,re,re),re},v={start:k("start"),end:k("end")},A=N("span","lucy-take-wave-empty"),S=N("div","lucy-take-barnums",{"aria-hidden":"true"}),x=N("div","lucy-take-wave",{role:"group"},S,h,N("div","lucy-take-dim",{"data-side":"start"}),N("div","lucy-take-dim",{"data-side":"end"}),N("div","lucy-take-playhead",{"aria-hidden":"true"},N("span","lucy-take-playhead-line")),v.start,v.end,A);x.style.setProperty("--lucy-at","-1"),x.tabIndex=0,x.dataset.lucyEdit="",W("take:wave",x);const w=q=>{const re=N("span","lucy-take-fact",{"data-fact":q});return W(`take:fact:${q}`,re),re},M={bars:w("bars"),secs:w("secs"),bpm:w("bpm"),chans:w("chans"),rate:w("rate"),when:w("when")},E=N("span","lucy-take-snap-label",{id:`lucy-snap-${n}`},"Snap"),F=N("span","nc-choice-row lucy-take-snap",{role:"radiogroup","aria-labelledby":`lucy-snap-${n}`});for(const q of pn){const re=N("button","nc-choice lucy-take-snap-opt",{type:"button",role:"radio","data-snap":q,"aria-checked":"false",tabindex:"-1"},lo[q]);re.addEventListener("click",()=>this.on.setSnap(n,q)),F.append(re)}F.addEventListener("keydown",q=>{const re=q.key==="ArrowRight"||q.key==="ArrowDown"?1:q.key==="ArrowLeft"||q.key==="ArrowUp"?-1:0;if(!re)return;q.preventDefault();const tt=pn.indexOf(Pe(Ye.meta)),St=pn[(tt+re+pn.length)%pn.length]??"beat";this.on.setSnap(n,St),F.querySelector(`[data-snap="${St}"]`)?.focus()}),W("take:snap",E,F);const z=N("span","lucy-take-snap-label",{id:`lucy-norm-${n}`},"Normalize"),G=as({checked:t.normalize?.on===!0,labelledBy:`lucy-norm-${n}`,onChange:q=>this.on.setNormalize(n,q)});G.el.classList.add("lucy-take-norm");const D=N("span","lucy-take-norm-gain");W("take:normalize",z,G.el),W("take:normalize-gain",D);const R=N("span","lucy-take-snap-label",{id:`lucy-timing-${n}`},"Timing"),_=q=>{const re=N("button","lucy-take-timing-step",{type:"button","aria-label":q<0?"Earlier":"Later","aria-describedby":`lucy-timing-${n}`},q<0?"◀":"▶");return re.addEventListener("click",tt=>this.on.setShift(n,kp(Ye.meta.shiftMs??0,q,tt.shiftKey))),re},Y=_(-1),Q=_(1),P=N("span","lucy-take-timing-value",{"aria-live":"polite"},"0 ms");P.addEventListener("dblclick",()=>this.on.setShift(n,0)),W("take:timing",R,Y,Q,P);const O=N("span","lucy-take-timing-text"),ae=N("button","lucy-take-timing-match",{type:"button"},"Match calibration");ae.addEventListener("click",()=>this.on.matchTiming(n));const X=N("button","lucy-take-timing-quiet",{type:"button"},"Not now");X.addEventListener("click",()=>this.on.dismissTiming(n));const ee=N("button","lucy-take-timing-quiet",{type:"button"},"Undo");ee.addEventListener("click",()=>this.on.undoTiming(n));const We=N("div","lucy-take-timing-note",{role:"status"},O,N("span","lucy-take-timing-actions",{},ae,X,ee));We.hidden=!0;const Ue=N("div","lucy-take-facts nc-readout",{},...Object.values(M),N("span","lucy-take-norm-wrap",{},z,G.el,D),N("span","lucy-take-timing",{},R,Y,P,Q),N("span","lucy-take-snap-wrap",{},E,F)),ui=N("div","lucy-take-picker");ui.hidden=!0;const pi=N("p","lucy-take-note",{"aria-live":"polite"});pi.hidden=!0;const _a=N("article","lucy-take",{role:"listitem","data-take":String(n)},N("div","lucy-take-hd",{},s,N("div","lucy-take-title",{},a,l,c,o),b),x,Ue,We,ui,pi);W("take:card",null,_a),W("take:name",a),W("take:region",o);const Ye={id:n,root:_a,name:a,region:o,play:s,sourcePill:l,rightsPill:c,barNums:S,send:d,more:u,undo:p,menu:g,download:f,remove:m,wave:x,env:y,empty:A,markers:v,facts:M,snap:F,normalize:G,normGain:D,timing:{earlier:Y,value:P,later:Q},timingNote:{root:We,text:O,match:ae,notNow:X,undo:ee},picker:ui,note:pi,drawn:"none",gridKey:"",meta:t,draft:null,editing:!1};_a.addEventListener("click",q=>{q.target.closest("button, select, input, label, [role=slider], .lucy-take-picker")||this.on.select(n)}),s.addEventListener("click",()=>this.on.play(n)),s.addEventListener("pointerdown",()=>this.on.preload?.(n));let hi=null;x.addEventListener("pointerdown",q=>{hi=q.target.closest(".lucy-take-marker")?null:{x:q.clientX,y:q.clientY}}),x.addEventListener("click",q=>{const re=hi;hi=null,!(!re||!this.on.openEditor||!Ye.meta.frames)&&(Math.hypot(q.clientX-re.x,q.clientY-re.y)>4||this.on.openEditor(n))}),x.addEventListener("keydown",q=>{q.target!==x||q.key!=="Enter"&&q.key!==" "||(q.preventDefault(),this.on.openEditor?.(n))}),d.addEventListener("click",()=>this.on.openSend(n)),p.addEventListener("click",()=>this.on.undo?.(n)),_a.addEventListener("keydown",q=>{!(q.metaKey||q.ctrlKey)||q.altKey||q.key.toLowerCase()!=="z"||q.target instanceof HTMLInputElement||q.target instanceof HTMLSelectElement||(q.preventDefault(),q.stopPropagation(),q.shiftKey?this.on.redo?.(n):this.on.undo?.(n))}),u.addEventListener("click",()=>this.openMenu===Ye?this.closeMenu():this.showMenu(Ye)),g.addEventListener("keydown",q=>{q.key==="Escape"&&(this.closeMenu(),u.focus())}),f.addEventListener("click",()=>{this.closeMenu(),this.on.download(n)}),m.addEventListener("click",()=>{this.closeMenu(),this.on.remove(n)});const al=()=>{if(Ye.editing)return;Ye.editing=!0;const q=N("input","lucy-take-rename",{type:"text",maxlength:"40","aria-label":`Rename ${$e(Ye.meta)}`,value:$e(Ye.meta)});a.replaceWith(q),q.focus(),q.select();let re=!1;const tt=St=>{re||(re=!0,Ye.editing=!1,q.replaceWith(a),St&&this.on.rename(n,q.value),a.focus())};q.addEventListener("keydown",St=>{St.key==="Enter"?(St.preventDefault(),tt(!0)):St.key==="Escape"&&(St.preventDefault(),tt(!1))}),q.addEventListener("blur",()=>tt(!0))};a.addEventListener("dblclick",al),a.addEventListener("keydown",q=>{(q.key==="Enter"||q.key==="F2")&&(q.preventDefault(),al())});for(const q of["start","end"])this.bindMarker(Ye,q);return Ye}showMenu(t){this.closeMenu(),this.openMenu=t,t.menu.hidden=!1,t.more.setAttribute("aria-expanded","true"),t.menu.querySelector("button:not(:disabled)")?.focus()}closeMenu(){const t=this.openMenu;t&&(this.openMenu=null,t.menu.hidden=!0,t.more.setAttribute("aria-expanded","false"))}bindMarker(t,n){const a=t.markers[n],o=()=>({...t.meta,region:t.draft??t.meta.region}),i=l=>{const c=t.wave.getBoundingClientRect();return(l-c.left)/Math.max(1,c.width)*t.meta.frames},s=(l,c,d="move")=>{t.draft=c?null:l,this.paintRegion(t,l),this.on.setRegion(t.id,l,c,d)};a.addEventListener("pointerdown",l=>{if(l.button!==0)return;l.preventDefault(),a.setPointerCapture(l.pointerId),a.focus(),t.root.dataset.dragging="true";let c=null;const d=p=>{const f=o(),m=i(p.clientX),g=Pe(f),b=p.altKey?m:Es(f,m,g,g==="zero"?this.on.zeros?.(f.id)??null:null);c=Yt(f,n,b,p.altKey?"off":g),s(c,!1)},u=p=>{a.removeEventListener("pointermove",d),a.removeEventListener("pointerup",u),a.removeEventListener("pointercancel",u),t.root.removeAttribute("data-dragging");try{a.releasePointerCapture(p.pointerId)}catch{}c&&s(c,!0)};a.addEventListener("pointermove",d),a.addEventListener("pointerup",u),a.addEventListener("pointercancel",u)}),a.addEventListener("dblclick",()=>{const l=o();s(Yt(l,n,n==="start"?0:l.frames,Pe(l)),!0)}),a.addEventListener("keydown",l=>{const c=o();let d=null;const u=Pe(c),p=u==="zero"?this.on.zeros?.(c.id)??null:null;l.key==="ArrowLeft"||l.key==="ArrowDown"?d=Bo(c,n,-1,u,l.shiftKey,p):l.key==="ArrowRight"||l.key==="ArrowUp"?d=Bo(c,n,1,u,l.shiftKey,p):l.key==="Home"?d=Yt(c,n,0,u):l.key==="End"&&(d=Yt(c,n,c.frames,u)),d&&(l.preventDefault(),s(d,!0,l.repeat?"held":"key"))})}paintRegion(t,n){const a={...t.meta,region:n},o=Math.max(1,a.frames);t.wave.style.setProperty("--lucy-start",(n.start/o).toFixed(5)),t.wave.style.setProperty("--lucy-end",(n.end/o).toFixed(5)),le(t.region,by(a,n).replace(/(?<![·→]) (?![·→])/g," "));const i=s=>(s/a.sampleRate).toFixed(2);for(const s of["start","end"]){const l=t.markers[s],c=n[s];Te(l,"aria-label",`${s==="start"?"Start":"End"} of ${$e(a)}`),Te(l,"aria-valuemin","0"),Te(l,"aria-valuemax",i(a.frames)),Te(l,"aria-valuenow",i(c)),Te(l,"aria-valuetext",yy(a,s,c))}}update(t,n,a){t.meta=n;const o=n.id,i=$e(n);t.editing||le(t.name,i),Te(t.root,"aria-label",i);const s=a.selected===o,l=a.playing===o;Fn(t.root,"selected",s),Fn(t.root,"playing",l),Te(t.root,"aria-current",s?"true":null),Te(t.play,"aria-label",`${l?"Stop":"Play"} ${i}`),Te(t.play,"aria-pressed",l?"true":"false");const c=a.peaks(o),d=c===null;Fn(t.root,"missing",d),Fn(t.root,"loading",c===void 0),t.drawn!==c&&(t.drawn=c,t.env.setAttribute("d",c?wc(c):"")),le(t.empty,d?"Not in this browser":""),Te(t.wave,"aria-label",d?`${i}: audio not in this browser`:`${i}: waveform`);const u=`${n.bpm}:${n.sampleRate}:${n.frames}`;if(t.gridKey!==u){t.gridKey=u;const k=xy(n),v=t.wave.querySelector(".lucy-wave-beats"),A=t.wave.querySelector(".lucy-wave-bars");v?.setAttribute("d",_i(k.beats)),A?.setAttribute("d",_i(k.bars)),t.barNums.replaceChildren(...[0,...k.bars].map((S,x)=>{const w=N("span","lucy-take-barnum",{},String(x+1));return w.style.setProperty("--lucy-x",S.toFixed(5)),w}))}for(const k of Object.values(t.markers))k.hidden=d;t.draft||this.paintRegion(t,xe(n));const p=n.frames/n.sampleRate;le(t.sourcePill,zv[Fs(n)]),le(t.rightsPill,xp(n)?"Unknown rights":""),le(t.facts.bars,`${n.bars} bar${n.bars===1?"":"s"}`),le(t.facts.secs,`${p.toFixed(1)} s`),le(t.facts.bpm,`${Math.round(n.bpm*10)/10} BPM`),le(t.facts.chans,n.channels===2?"Stereo":"Mono"),le(t.facts.rate,`${Math.round(n.sampleRate/100)/10} kHz`),le(t.facts.when,Hy(n.created,a.now)),Te(t.facts.when,"title",jy(n.created)||null);const f=Pe(n);for(const k of t.snap.querySelectorAll("[data-snap]")){const v=k.dataset.snap===f;Te(k,"aria-checked",v?"true":"false"),Te(k,"tabindex",v?"0":"-1"),k.disabled=d}const m=n.normalize;t.normalize.checked!==(m?.on===!0)&&t.normalize.set(m?.on===!0),t.normalize.el.disabled=d,le(t.normGain,m?.on?lp(m.gainDb):""),Fn(t.root,"normalized",m?.on===!0);const g=n.shiftMs??0;le(t.timing.value,Cs(g)),Te(t.timing.value,"data-moved",g?"":null),Te(t.timing.value,"title",g?"Double-click: back to 0 ms":null),t.timing.earlier.disabled=d||g<=-Qn,t.timing.later.disabled=d||g>=Qn;const b=a.timingDone?.take===o?a.timingDone.text:"",h=b?null:a.timing(n);t.timingNote.root.hidden=!b&&!h,t.timingNote.match.hidden=!h,t.timingNote.notNow.hidden=!h,t.timingNote.undo.hidden=!b,le(t.timingNote.text,b||(h?fw(h):"")),t.undo.hidden=!(a.undoSteps?.(o)??0),t.send.hidden=!a.canSend,le(t.send,`Send to ${a.sendName}`),t.send.disabled=d,t.download.disabled=d,t.play.disabled=d,this.renderPicker(t,a);const y=a.sendNote?.take===o?a.sendNote.text:"";t.note.hidden=!y,le(t.note,y)}renderPicker(t,n){const a=n.picker?.take===t.id&&n.canSend?n.picker:null;if(t.picker.hidden=!a,t.send.hidden=t.send.hidden||!!a,!a){t.picker.firstChild&&t.picker.replaceChildren();return}const o=a.receivers.find(u=>u.instance===a.to)??a.receivers[0],i=JSON.stringify([a.receivers.map(u=>[u.instance,u.targets.map(p=>p.id)]),a.to]);if(t.picker.dataset.key!==i){t.picker.dataset.key=i,t.picker.replaceChildren();const u=(h,y,k,v,A)=>{const S=`lucy-${h}-${t.id}`,x=N("select","nc-select lucy-take-pick",{id:S,"data-pick":h});for(const M of v)x.append(N("option","",{value:M.value},M.label));x.addEventListener("change",()=>A(x.value));const w=N("label","lucy-take-snap-label",{for:S},y);W(k,w,x),t.picker.append(N("span","lucy-take-pick-wrap",{},w,x))};a.receivers.length>1&&u("send-to","Sampler","send-to",a.receivers.map(h=>({value:h.instance,label:h.name})),h=>this.on.pickTo(h)),u("send-pad",o?.label??"Pad","send-pad",(o?.targets??[]).map(h=>({value:h.id,label:h.name})),h=>this.on.pickTarget(h));const p=`lucy-send-name-${t.id}`,f=N("input","lucy-take-pick-name",{id:p,type:"text","data-pick":"send-name",placeholder:a.defaultName,maxlength:"60",autocomplete:"off",spellcheck:"false"});f.addEventListener("input",()=>this.on.pickName(f.value)),f.addEventListener("keydown",h=>{h.key==="Enter"?(h.preventDefault(),this.on.send()):h.key==="Escape"&&(h.preventDefault(),this.on.cancelSend())});const m=N("label","lucy-take-snap-label",{for:p},"Name");W("send-name",m,f),t.picker.append(N("span","lucy-take-pick-wrap",{},m,f));const g=N("button","nc-page-action lucy-take-action",{type:"button","data-take-action":"send-go"},"Send");g.addEventListener("click",()=>this.on.send()),W("send-go",g,g);const b=N("button","nc-page-action lucy-take-action",{type:"button","data-take-action":"send-cancel"},"Cancel");b.addEventListener("click",()=>this.on.cancelSend()),W("send-cancel",b,b),t.picker.append(g,b)}const s=t.picker.querySelector('[data-pick="send-to"]');s&&s.value!==a.to&&(s.value=a.to);const l=t.picker.querySelector('[data-pick="send-pad"]');l&&l.value!==a.target&&(l.value=a.target);const c=t.picker.querySelector('[data-pick="send-name"]');c&&(c.value!==a.name&&document.activeElement!==c&&(c.value=a.name),c.placeholder=a.defaultName,c.disabled=a.sending);const d=t.picker.querySelector('[data-take-action="send-go"]');d&&(le(d,a.sending?"Sending…":"Send"),d.disabled=a.sending)}}const bw=24;function yw(e){const t=[];for(let n=0;n<Xe;n++){const a=e[n];a&&t.push({slot:n,key:Dn(n),region:{start:a.start,end:a.end}})}return t}function Fp(e,t,n){const a=yw(e),o=n==="over"?[...t]:t.filter(l=>!l.filled),i=[],s=[];return a.forEach((l,c)=>{const d=o[c];d?i.push({...l,pad:d.id,replaces:d.filled}):s.push(l.key)}),{landings:i,left:s,saved:a.length}}function zs(e,t,n=bw){const a=` · ${t}`,o=e.replace(/\s+/g," ").trim()||"Take";if(o.length+a.length<=n)return o+a;const i=Math.max(1,n-a.length-1);return`${o.slice(0,i).trimEnd()}…${a}`}function va(e){return e.length<2?e.join(""):`${e.slice(0,-1).join(", ")} and ${e[e.length-1]}`}function Or(e){if(e.length===1)return`Pad ${e[0]}`;const t=e.map(Number);return t.length>2&&t.every((a,o)=>o===0||a===(t[o-1]??0)+1)?`Pads ${t[0]}–${t[t.length-1]}`:`Pads ${va(e)}`}function vw(e,t,n,a="NYX"){const o=e.landings.map(l=>l.key),i=e.landings.map(l=>l.pad);if(!e.saved)return[{text:"No snippets saved yet: + saves Start–End as one."}];if(e.left.length){const l=t.filter(d=>!d.filled).length;return[{text:l?`${l===1?"1 empty pad":`${l} empty pads`}: snippet${e.left.length===1?"":"s"} ${va(e.left)} won't fit.`:`No empty pads on ${a}.`,bold:!0},{text:` Overwrite from Pad 1 fits all ${e.saved}.`}]}const s=[{text:e.saved===1?"Snippet ":"Snippets "},{text:va(o),bold:!0},{text:i.length===1?" onto Pad ":" onto Pads "},{text:i.length===1?i[0]??"":Or(i).replace(/^Pads /,""),bold:!0},{text:"."}];if(n==="empty"){const l=t.filter(c=>c.filled).map(c=>c.id);l.length&&s.push({text:` ${Or(l)} ${l.length===1?"is":"are"} kept.`})}else{const l=e.landings.filter(c=>c.replaces).map(c=>`Pad ${c.pad}`);l.length&&s.push({text:" Replaces "},{text:va(l),bold:!0},{text:`: ${a} asks once, and one Undo puts ${l.length===1?"it":"them"} back.`})}return s}function ww(e){return e.left.length?`Send ${e.landings.length} of ${e.saved}`:`Send ${e.landings.length}`}function kw(e,t,n,a){return t?`Pad ${e.id} ← snippet ${t.key} · “${zs(n,t.key)}”${t.replaces?` · replaces ${e.name||"its sound"}`:""}`:e.filled?a==="empty"?`Pad ${e.id} holds a sound: skipped`:`Pad ${e.id} holds a sound: kept`:`Pad ${e.id} stays empty`}function xw(e,t){const n=e.landings.slice(0,2).map(a=>zs(t,a.key));return n.length?`${n.length===1?"Pad":"Pads"} named ${n.join(", ")}${e.landings.length>2?" …":""}`:""}async function $w(e,t,n){const a=$e(e),o=[];for(const i of t.landings){const s={...e,region:i.region};o.push({audio:{...Ep(s,await n(s)),name:zs(a,i.key)},target:i.pad})}return o}function Mw(e){return/\((.*)\)\s*$/.exec(e??"")?.[1]?.trim()??""}const Aw=.01;function Ew(e){const t=e.reduce((o,i)=>Math.max(o,i.length),0),n=[];let a=0;for(let o=0;o<t;o++){let i=0;for(const s of e)i+=s[o]??0;o>0&&a<0&&i>=0&&n.push(o),a=i}return Int32Array.from(n)}function Hi(e,t){let n=0,a=e.length;for(;n<a;){const o=n+a>>1;(e[o]??0)<t?n=o+1:a=o}return n}function Sw(e,t,n=Math.round(Aw*t)){return{nearest(a){const o=Hi(e,a);let i=null;for(const s of[o-1,o]){const l=e[s];if(l===void 0)continue;const c=Math.abs(l-a);c<=n&&(i===null||c<Math.abs(i-a))&&(i=l)}return i},next(a,o){const i=Math.round(a);return o>0?e[Hi(e,i+1)]??null:e[Hi(e,i)-1]??null}}}function Np(e,t){return Sw(Ew(e),t)}const Ho=typeof navigator<"u"&&/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent),Tw=Ho?"⌘Z":"Ctrl+Z",Lw=Ho?"⇧⌘Z":"Ctrl+Shift+Z";function L(e,t={},...n){const a=document.createElement(e);for(const[o,i]of Object.entries(t))a.setAttribute(o,i);return a.append(...n),a}const pe=(e,t)=>W(t,e),mt=(e,t,n)=>e<t?t:e>n?n:e,Cw=[1,2,4,8,16,32,64,128,256,512,1024,2048,4096,8192],Fw=10,Nw=5,zw=1.5,Dw=e=>{if(e>=1024){const t=Math.round(e/1024*10)/10;return`${t%1?t.toFixed(1):t}k×`}return`${e%1?e.toFixed(1):Math.round(e)}×`},Bw=[.01,.02,.05,.1,.2,.5,1,2,5,10,20,50,100,200,500,1e3],qw=90,Za=9;class Rw{constructor(t){this.host=t,this.wave=L("canvas",{class:"lucy-ted-wave","aria-hidden":"true"}),this.live=L("canvas",{class:"lucy-ted-live","aria-hidden":"true"}),this.labels=L("div",{class:"lucy-ted-labels","aria-hidden":"true"}),this.ghosts=L("div",{class:"lucy-ted-ghosts","data-lucy-ted":"ghosts","aria-hidden":"true"}),this.startTag=L("button",{type:"button",class:"lucy-ted-tag","data-lucy-ted":"start","aria-label":"Start"},"Start"),this.endTag=L("button",{type:"button",class:"lucy-ted-tag","data-lucy-ted":"end","aria-label":"End"},"End"),pe(this.startTag,"editor:start"),pe(this.endTag,"editor:end"),this.hint=L("span",{class:"lucy-ted-hint","data-lucy-ted":"hint"},""),this.stage=L("div",{class:"lucy-ted-stage","data-lucy-ted":"stage",role:"group","aria-label":"Waveform"},this.wave,this.live,this.labels,this.ghosts,this.startTag,this.endTag,this.hint),this.over=L("canvas",{class:"lucy-ted-over","aria-hidden":"true"}),this.frame=L("div",{class:"lucy-ted-frame","data-lucy-ted":"frame"});const n=L("div",{class:"lucy-ted-strip","data-lucy-ted":"strip"},this.over,this.frame);pe(n,"editor:overview"),this.zoomRow=L("div",{class:"lucy-ted-zoom",role:"group","aria-label":"Zoom"}),this.head=L("div",{class:"lucy-ted-head"}),this.controls=L("div",{class:"lucy-ted-ctl"}),this.foot=L("div",{class:"lucy-ted-foot"}),this.dialog=L("div",{class:"lucy-ted",role:"dialog","aria-modal":"true","aria-label":"Take","data-lucy-ted":"dialog",tabindex:"-1"},this.head,this.stage,L("div",{class:"lucy-ted-ov"},n,this.zoomRow),this.controls,this.foot),this.el=L("div",{class:"lucy-ted-scrim","data-lucy-ted":"scrim",hidden:""},this.dialog),this.el.addEventListener("pointerdown",a=>{a.target===this.el&&this.host.close()}),this.el.addEventListener("wheel",a=>{if(a.defaultPrevented)return;const o=this.dialog,i=o.contains(a.target),s=a.deltaY<0?o.scrollTop>0:o.scrollTop+o.clientHeight<o.scrollHeight-1;(!i||!s)&&a.preventDefault()},{passive:!1}),this.dialog.addEventListener("keydown",a=>this.key(a)),document.addEventListener("keydown",a=>{!this.isOpen||a.key!=="Escape"||this.dialog.contains(a.target)||(a.preventDefault(),a.stopPropagation(),this.host.close())},!0),this.wireStage(),this.wireStrip(n),this.wireTag(this.startTag,"start"),this.wireTag(this.endTag,"end");for(const a of[this.startTag,this.endTag])a.addEventListener("animationend",()=>a.removeAttribute("data-glow"));typeof ResizeObserver<"u"&&new ResizeObserver(()=>{this.waveKey="",this.paint()}).observe(this.stage)}el;isOpen=!1;dialog;stage;wave;live;over;frame;startTag;endTag;labels;ghosts;ghostOn=!1;glowAt=0;head;zoomRow;hint;controls;foot;zoom=1;view=0;drag=null;dragging=null;touches=new Map;raf=0;waveKey="";controlsKey="";colours=null;lastFocus=null;open(){if(!this.host.take())return!1;this.lastFocus=document.activeElement,this.isOpen=!0,this.el.hidden=!1,this.zoom=1,this.view=0,this.waveKey="",this.controlsKey="",this.sendMenu="closed",this.colours=null,this.drag=null,this.dragging=null,this.ghostOn=!1,this.glowAt=this.host.history?.()?.moved?.at??0,this.refresh(),document.documentElement.dataset.lucyTedOpen="",this.dialog.focus({preventScroll:!0}),this.intoView();const t=()=>{if(!this.isOpen)return;this.paintLive();const n=this.host.take();n&&this.host.snippets?.()?.queued!=null?this.updateSnippets(n.meta):n&&this.queuedShown&&this.updateSnippets(n.meta),this.queuedShown=this.host.snippets?.()?.queued!=null,this.raf=requestAnimationFrame(t)};return this.raf=requestAnimationFrame(t),!0}close(){this.isOpen&&(this.isOpen=!1,this.el.hidden=!0,delete document.documentElement.dataset.lucyTedOpen,cancelAnimationFrame(this.raf),this.lastFocus instanceof HTMLElement&&this.lastFocus.focus({preventScroll:!0}))}intoView(){const t=document.documentElement;if(!t.hasAttribute("data-nc-hosted"))return;const n=Number.parseFloat(getComputedStyle(t).getPropertyValue("--nc-host-height"));if(!Number.isFinite(n))return;let a=0;try{a=window.parent?.innerHeight??0}catch{a=0}const o=Number.parseFloat(getComputedStyle(this.el).paddingTop)*2||0,i=Math.min(this.dialog.scrollHeight+o,a||Number.POSITIVE_INFINITY);n+1>=i||t.scrollIntoView({block:"start",behavior:"instant"})}refresh(){if(!this.isOpen)return;const t=this.host.take();if(!t){this.host.close();return}this.renderHead(t.meta),this.renderZoom();const n=t.meta,a=JSON.stringify([n.id,Pe(n),n.normalize?.on??!1]);a!==this.controlsKey?(this.controlsKey=a,this.renderControls(n),this.renderFoot()):this.updateReadouts(n),this.updateUndo(),this.updateHint(n),this.paint()}updateHint(t){const n=Pe(t);this.hint.textContent=this.atSamples()?n==="off"?"One dot per sample · Drag Start or End to any sample":`One dot per sample · Start and End snap to the nearest ${n==="zero"?"zero crossing":lo[n].toLowerCase()} · hold ⌘ to place freely`:n==="off"?"Drag Start or End anywhere · ⌘-scroll to zoom · ⌥-drag moves the region":n==="zero"?"Start and End snap to the nearest zero crossing · hold ⌘ to place freely · ⌥-drag moves the region":`Start and End snap to the ${lo[n].toLowerCase()} · hold ⌘ to place freely · ⌥-drag moves the region`}queuedShown=!1;zeroCache=null;zeros(){const t=this.host.take();return t?.data.length?(this.zeroCache?.data!==t.data&&(this.zeroCache={data:t.data,finder:Np(t.data,t.meta.sampleRate)}),this.zeroCache.finder):null}region(t){return this.dragging??xe(t)}x(t,n){return(t-this.view)*this.zoom*n}f(t,n){return this.view+t/n/this.zoom}zoomMax(){const t=this.host.take(),n=this.stage.clientWidth||900;return Math.max(1,(t?.meta.frames??1)*Fw/n)}zoomLevels(){const t=this.zoomMax();return[...Cw.filter(n=>n<t*.999),t]}atSamples(){return this.zoom>=this.zoomMax()*.999}setView(t,n=this.zoom){this.zoom=mt(n,1,this.zoomMax()),this.view=mt(t,0,1-1/this.zoom),this.waveKey="";const a=this.zoomRow.contains(document.activeElement);this.renderZoom(),(a||document.activeElement===document.body)&&this.dialog.focus({preventScroll:!0});const o=this.host.take();o&&this.updateHint(o.meta),this.paint()}zoomAt(t,n){const a=this.stage.clientWidth||1,o=this.f(n,a),i=mt(this.zoom*t,1,this.zoomMax());this.setView(o-n/a/i,i)}zoomStep(t){const n=this.zoomLevels();let a=n.findIndex(s=>s>=this.zoom*(1-1e-6));a<0&&(a=n.length-1);const o=(n[a]??1)<=this.zoom*(1+1e-6),i=t>0?n[Math.min(n.length-1,a+(o?1:0))]:n[Math.max(0,a-1)];this.zoomAt((i??this.zoom)/this.zoom,(this.stage.clientWidth||1)/2)}zoomToRegion(){const t=this.host.take();if(!t)return;const n=this.region(t.meta),a=n.start/t.meta.frames,o=n.end/t.meta.frames,i=Math.max(1/this.zoomMax(),(o-a)*1.25),s=mt(1/i,1,this.zoomMax());this.setView((a+o)/2-.5/s,s)}wireStage(){const t=this.stage;t.addEventListener("pointerdown",a=>{if(a.target.closest(".lucy-ted-tag"))return;const o=this.host.take();if(!o)return;t.setPointerCapture(a.pointerId),this.touches.set(a.pointerId,a.clientX);const i=t.getBoundingClientRect(),s=i.width||1,l=a.clientX-i.left;if(this.touches.size===2){const[m,g]=[...this.touches.values()];this.drag={kind:"pinch",x0:((m??0)+(g??0))/2-i.left,start0:0,end0:0,view0:this.view,zoom0:this.zoom,dist0:Math.max(10,Math.abs((m??0)-(g??0)))};return}const c=this.region(o.meta),d=o.meta.frames,u=this.x(c.start/d,s),p=this.x(c.end/d,s),f={x0:a.clientX,start0:c.start,end0:c.end,view0:this.view};a.altKey&&l>u&&l<p?this.drag={kind:"move",...f}:Math.abs(l-u)<=Za?this.drag={kind:"start",...f}:Math.abs(l-p)<=Za?this.drag={kind:"end",...f}:this.drag={kind:"pan",...f},t.dataset.dragging=this.drag.kind}),t.addEventListener("pointermove",a=>{this.touches.has(a.pointerId)&&this.touches.set(a.pointerId,a.clientX);const o=this.drag,i=this.host.take();if(!o||!i){this.hover(a);return}const s=t.clientWidth||1;if(o.kind==="pinch"){const[c,d]=[...this.touches.values()],u=Math.max(10,Math.abs((c??0)-(d??0))),p=mt((o.zoom0??1)*(u/(o.dist0??u)),1,this.zoomMax()),f=o.view0+o.x0/s/(o.zoom0??1);this.setView(f-o.x0/s/p,p);return}const l=(a.clientX-o.x0)/s/this.zoom*i.meta.frames;o.kind==="pan"?this.setView(o.view0-(a.clientX-o.x0)/s/this.zoom):o.kind!=="frame"&&this.dragRegion(o.kind,o.start0,o.end0,l,i.meta,a.metaKey||a.ctrlKey)});const n=a=>{this.touches.delete(a.pointerId),this.land(),delete t.dataset.dragging};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("wheel",a=>{const o=t.getBoundingClientRect();if(a.ctrlKey||a.metaKey)a.preventDefault(),this.zoomAt(Math.exp(-a.deltaY*.01),a.clientX-o.left);else if(this.zoom>1&&(Math.abs(a.deltaX)>Math.abs(a.deltaY)||a.shiftKey)){a.preventDefault();const i=a.shiftKey&&!a.deltaX?a.deltaY:a.deltaX;this.setView(this.view+i/(o.width||1)/this.zoom)}},{passive:!1})}land(){const t=this.dragging,n=this.drag?.kind;this.drag=null,this.dragging=null,t&&(n==="start"||n==="end"||n==="move")&&this.host.setRegion(t,!0)}hover(t){const n=this.host.take();if(!n)return;const a=this.stage.getBoundingClientRect(),o=a.width||1,i=t.clientX-a.left,s=this.region(n.meta),l=Math.abs(i-this.x(s.start/n.meta.frames,o))<=Za||Math.abs(i-this.x(s.end/n.meta.frames,o))<=Za;this.stage.dataset.near=l?"true":"false"}dragRegion(t,n,a,o,i,s){const l=s?"off":Pe(i),c=l==="zero"?this.zeros():null,d=p=>Es(i,p,l,c);let u;if(t==="move"&&c){const p=a-n,f=d(mt(n+o,0,i.frames-p)),m=d(mt(a+o,p,i.frames));if(m-f<vn(i,l))return;u={start:Math.round(f),end:Math.round(m)}}else if(t==="move"){const p=a-n,f=mt(d(n+o),0,i.frames-p);u={start:Math.round(f),end:Math.round(f+p)}}else{const p={...i,region:{start:n,end:a}};if(u=Yt(p,t,d((t==="start"?n:a)+o),l),u.end-u.start<vn(i,l))return}this.dragging=u,this.host.setRegion(u,!1),this.paint(),this.updateReadouts(i)}wireTag(t,n){t.addEventListener("pointerdown",o=>{const i=this.host.take();if(!i)return;o.stopPropagation(),t.setPointerCapture(o.pointerId);const s=this.region(i.meta);this.drag={kind:o.altKey?"move":n,x0:o.clientX,start0:s.start,end0:s.end,view0:this.view},this.stage.dataset.dragging=this.drag.kind}),t.addEventListener("pointermove",o=>{const i=this.drag,s=this.host.take();if(!i||!s||i.kind!==n&&i.kind!=="move")return;const l=this.stage.clientWidth||1;this.dragRegion(i.kind,i.start0,i.end0,(o.clientX-i.x0)/l/this.zoom*s.meta.frames,s.meta,o.metaKey||o.ctrlKey)});const a=()=>{this.land(),delete this.stage.dataset.dragging};t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a),t.addEventListener("keydown",o=>{const i=this.host.take();if(!i)return;const s=o.key==="ArrowLeft"?-1:o.key==="ArrowRight"?1:0;if(!s)return;o.preventDefault();const l=Pe(i.meta),c=l==="zero"?this.zeros():null;this.host.setRegion(Bo(i.meta,n,s,l,o.shiftKey,c),!0,o.repeat?"held":"key")})}wireStrip(t){t.addEventListener("pointerdown",a=>{const o=t.getBoundingClientRect(),i=(a.clientX-o.left)/(o.width||1);t.setPointerCapture(a.pointerId),(i<this.view||i>this.view+1/this.zoom)&&this.setView(i-.5/this.zoom),this.drag={kind:"frame",x0:a.clientX,start0:0,end0:0,view0:this.view}}),t.addEventListener("pointermove",a=>{this.drag?.kind==="frame"&&this.setView(this.drag.view0+(a.clientX-this.drag.x0)/(t.clientWidth||1))});const n=()=>{this.drag?.kind==="frame"&&(this.drag=null)};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n)}key(t){if(t.target instanceof HTMLInputElement&&t.target.type==="text"&&t.key!=="Escape"){t.stopPropagation();return}t.key==="Escape"&&this.sendMenu!=="closed"?(t.preventDefault(),this.sendMenu="closed",this.renderFoot(),this.foot.querySelector('[data-lucy-ted="send"]')?.focus()):t.key==="Escape"?(t.preventDefault(),this.host.close()):(t.metaKey||t.ctrlKey)&&!t.altKey&&t.key.toLowerCase()==="z"&&this.host.history&&!(t.target instanceof HTMLInputElement)?(t.preventDefault(),this.drag&&this.land(),t.shiftKey?this.host.redo?.():this.host.undo?.()):Oc(t.code)!==null&&!t.metaKey&&!t.ctrlKey&&this.host.snippets&&!(t.target instanceof HTMLInputElement)?(t.preventDefault(),this.snippetClick(Oc(t.code)??0,t)):(t.key==="="||t.key==="+")&&!t.metaKey&&!t.ctrlKey?(t.preventDefault(),this.zoomStep(1)):t.key==="-"&&!t.metaKey&&!t.ctrlKey&&(t.preventDefault(),this.zoomStep(-1)),t.stopPropagation()}renderHead(t){const n=L("button",{type:"button",class:"lucy-ted-x","aria-label":"Close"},"×");n.addEventListener("click",()=>this.host.close());const a=t.frames/t.sampleRate;this.head.replaceChildren(L("span",{class:"lucy-ted-brand"},"LUCY"),L("span",{class:"lucy-ted-take"},`Take ${t.id}`),L("span",{class:"lucy-ted-file","data-lucy-ted":"name"},$e(t)===`Take ${t.id}`?"":$e(t)),L("span",{class:"lucy-ted-meta"},`${t.bars} bar${t.bars===1?"":"s"} · ${a.toFixed(2)} s · ${Math.round(t.bpm)} BPM`),n)}renderZoom(){const t=(o,i,s,l="")=>{const c=L("button",{type:"button",class:`lucy-ted-zb ${l}`,"aria-label":i},o);return c.addEventListener("click",s),c},n=t("−","Zoom out",()=>this.zoomStep(-1),"lucy-ted-zsign"),a=t("+","Zoom in",()=>this.zoomStep(1),"lucy-ted-zsign");n.disabled=this.zoom<=1+1e-6,a.disabled=this.atSamples(),pe(a,"editor:zoom-in"),this.zoomRow.replaceChildren(n,L("span",{class:"lucy-ted-zlevel","data-lucy-ted":"zoom"},this.atSamples()?"Samples":Dw(this.zoom)),a,L("i",{class:"lucy-ted-sep"}),t("Fit","Show the whole take",()=>this.setView(0,1)),t("Region","Zoom to the part that plays",()=>this.zoomToRegion()))}renderControls(t){const n=[],a=(g,b,h,y,k)=>{const v=L("span",{class:"lucy-ted-k"},b);pe(v,g),n.push(v,L("div",{class:"lucy-ted-v","data-lucy-ted":k},h),L("div",{class:"lucy-ted-read","data-lucy-ted":`${k}-read`},y))},o=g=>L("div",{class:"lucy-ted-ticks",role:"radiogroup","aria-label":g}),i=(g,b,h,y)=>{const k=L("button",{type:"button",role:"radio",class:"lucy-ted-tick","aria-checked":String(b),"data-value":h},g);return k.addEventListener("click",y),k},s=Pe(t),l=o("Snap");for(const g of pn)l.append(i(lo[g],g===s,g,()=>this.host.setSnap(g)));a("editor:snap","Snap",l,this.regionWords(t),"snap");const c=L("div",{class:"lucy-ted-ms",role:"group","aria-label":"Region in ms"});this.msFields={};for(const[g,b,h,y]of[["start","Start","Start earlier","Start later"],["end","End","End earlier","End later"],["length","Length","Shorter","Longer"]]){const k=Lm({label:`${b} in ms`,unit:"ms",size:g==="length"?7:9,less:h,more:y,id:`lucy-ted-${g}-ms`,onCommit:A=>this.typeMs(g,A),onNudge:(A,S,x)=>this.nudgeMs(g,A,S,x)});k.el.dataset.lucyTed=`${g}-ms`,pe(k.less,`editor:${g}-less`),pe(k.more,`editor:${g}-more`),pe(k.input,`editor:${g}-ms`),this.msFields[g]=k;const v=L("span",{class:"lucy-ted-mk","aria-hidden":"true"},b);c.append(L("span",{class:"lucy-ted-msf"},v,k.el))}a("editor:region","Region",c,"","region");const d=L("input",{type:"range",class:"nc-range lucy-ted-xf",min:"0",max:String(Nr*100),step:"1",value:String(Math.round(yt(t.crossfade)*100)),"aria-label":"Crossfade","data-lucy-ted":"crossfade"});pe(d,"editor:crossfade"),d.addEventListener("input",()=>this.host.setCrossfade?.(Number(d.value)/100,!1)),d.addEventListener("change",()=>this.host.setCrossfade?.(Number(d.value)/100,!0)),this.xfInput=d;const u=L("div",{class:"lucy-ted-loop"},L("span",{class:"lucy-ted-mk","aria-hidden":"true"},"Crossfade"),d,L("span",{class:"lucy-ted-xfv","data-lucy-ted":"crossfade-pc"}),L("span",{class:"lucy-ted-xfms","data-lucy-ted":"crossfade-ms"}));if(this.host.setCrossfade&&a("editor:loop","Loop",u,"","loop"),this.host.snippets){const g=L("div",{class:"lucy-ted-snips",role:"group","aria-label":"Snippets"}),b=L("div",{class:"nc-snap-row lucy-ted-snip-row"});for(let y=0;y<Xe;y++){const k=L("button",{type:"button",class:"nc-snap","data-lucy-snip":String(y),"data-filled":"false"},Dn(y));pe(k,"editor:snippet"),k.addEventListener("click",v=>this.snippetClick(y,v)),b.append(L("div",{class:"nc-snap-wrap lucy-ted-snip"},k))}const h=L("button",{type:"button",class:"lucy-ted-snip-add","data-lucy-ted":"snip-add","aria-label":"Save Start–End as a snippet"},"+");pe(h,"editor:snip-add"),h.addEventListener("click",()=>this.host.saveSnippet?.()),g.append(b,h),a("editor:snippets","Snippets",g,"","snippets"),n.push(L("div",{class:"lucy-ted-snip-msg","data-lucy-ted":"snip-msg",role:"status"}))}const p=t.normalize?.on===!0,f=o("Normalize");f.append(i("On",p,"on",()=>this.host.setNormalize(!0)),i("Off",!p,"off",()=>this.host.setNormalize(!1))),a("editor:normalize","Normalize",f,this.normalizeWords(t),"normalize");const m=L("div",{class:"lucy-ted-ticks",role:"group","aria-label":"Timing"});for(const[g,b]of[[-1,"◀ Earlier"],[1,"Later ▶"]]){const h=L("button",{type:"button",class:"lucy-ted-tick","data-value":g<0?"earlier":"later"},b);h.addEventListener("click",y=>{const k=this.host.take();k&&this.host.setShift(kp(k.meta.shiftMs??0,g,y.shiftKey))}),m.append(h)}a("editor:timing","Timing",m,this.host.timingWords(t),"timing"),this.controls.replaceChildren(...n),this.updateMicro(t)}regionWords(t){const n=this.region(t),a=wn(t,n)?"under 1/16":op(ni(t,n));return`Start ${Oe(t,n.start)} · End ${Oe(t,n.end)} · ${a}`}msFields={};xfInput=null;updateMicro(t){const n=this.region(t),a=t.sampleRate,o=u=>Xa(ca(u,a));this.msFields.start?.set(o(n.start)),this.msFields.end?.set(o(n.end)),this.msFields.length?.set(o(n.end-n.start));const i=(u,p)=>{const f=this.controls.querySelector(`[data-lucy-ted="${u}"]`);f&&f.textContent!==p&&(f.textContent=p)},s=Ly(n.end-n.start,a),l=this.controls.querySelector('[data-lucy-ted="region-read"]');if(l&&l.dataset.text!==(s?.text??""))if(l.dataset.text=s?.text??"",s){const u=(s.text.split(" · ")[1]??"").slice(s.note.length+1);l.replaceChildren(L("b",{},`${s.hz.toFixed(1)} Hz`)," · ",L("b",{},s.note),` ${u}`)}else l.replaceChildren();const c=yt(t.crossfade);this.xfInput&&document.activeElement!==this.xfInput&&(this.xfInput.value=String(Math.round(c*100)));const d=Number(this.xfInput?.value??c*100);this.xfInput?.style.setProperty("--lucy-ted-xf",`${d/(Nr*100)*100}%`),i("crossfade-pc",`${Math.round(d)}%`),i("crossfade-ms",`${Xa(ca(zr(n,d/100),a))} ms`),this.xfInput?.setAttribute("aria-valuetext",`${Math.round(d)}%`),i("loop-read",Sy(t,n))}typeMs(t,n){const a=this.host.take(),o=Ey(n);if(!a||o===null){a&&this.updateMicro(a.meta);return}const i=Pe(a.meta);this.host.setRegion(zy(a.meta,t,o,i,i==="zero"?this.zeros():null),!0),this.updateMicro(this.host.take()?.meta??a.meta)}nudgeMs(t,n,a,o){const i=this.host.take();if(!i)return;const s=Pe(i.meta);this.host.setRegion(Dy(i.meta,t,n,s,a,s==="zero"?this.zeros():null),!0,o?"held":"key")}normalizeWords(t){const n=t.normalize;return n?.on?`${lp(n.gainDb)} to LUCY's level`:"plays as recorded"}updateReadouts(t){const n=(a,o)=>{const i=this.controls.querySelector(`[data-lucy-ted="${a}-read"]`);i&&i.textContent!==o&&(i.textContent=o)};n("snap",this.regionWords(t)),this.updateMicro(t),n("normalize",this.normalizeWords(t)),n("timing",this.host.timingWords(t)),this.updateSnippets(t)}updateSnippets(t){const n=this.host.snippets?.();if(!n)return;const a=this.region(t),o=Io(n.slots),i=(p,f,m)=>{const g=m?"true":null;p.getAttribute(f)!==g&&(g?p.setAttribute(f,g):p.removeAttribute(f))};for(const p of this.controls.querySelectorAll("[data-lucy-snip]")){const f=Number(p.dataset.lucySnip),m=n.slots[f]??null;p.dataset.filled=String(!!m),pe(p,m?"editor:snippet":"editor:snippet-empty");const g=n.recalled===f&&!!m;i(p,"data-active",g&&n.queued!==f),i(p,"data-edited",g&&n.queued!==f&&!Rr(m,a)),i(p,"data-queued",n.queued===f);const b=m?`${Oe(t,m.start)} to ${Oe(t,m.end)}`:"empty";p.setAttribute("aria-label",`Snippet ${Dn(f)}: ${b}`)}const s=n.recalled!==null?n.slots[n.recalled]??null:null;let l;if(!o)l="None yet · + saves Start–End";else if(n.recalled!==null&&s){const p=!Rr(s,a)&&n.queued!==n.recalled?" (moved)":"",f=n.queued===n.recalled?" · at the loop's end":"";l=`Snippet ${Dn(n.recalled)}${p}${f} · ${o} of ${Xe} saved`}else l=`${o} of ${Xe} saved`;const c=this.controls.querySelector('[data-lucy-ted="snippets-read"]');c&&c.textContent!==l&&(c.textContent=l);const d=this.controls.querySelector('[data-lucy-ted="snip-msg"]');d&&(d.textContent!==n.message&&(d.textContent=n.message),d.hidden=!n.message);const u=this.controls.querySelector('[data-lucy-ted="snip-add"]');u&&i(u,"data-full",o>=Xe)}snippetClick(t,n){const a=this.host.snippets?.();a&&(n.altKey?this.host.clearSnippet?.(t):n.shiftKey||!a.slots[t]?this.host.storeSnippet?.(t):this.host.recallSnippet?.(t,a.queued===t))}sendMenu="closed";sendWhat="take";sendWhere="empty";sendChanged(){this.isOpen&&this.renderFoot()}sendControl(){const t=this.host.sendInfo?.();if(!t||!this.host.send)return null;const n=u=>{this.sendMenu="closed",this.host.send?.(u)},a=L("span",{class:"lucy-ted-send","data-lucy-ted":"send-box"});if(t.add){const u=L("button",{type:"button",class:"lucy-ted-quiet lucy-ted-sendbtn","data-lucy-ted":"send"},"Add a Sampler and send");return pe(u,"editor:send-add"),u.disabled=t.busy,u.addEventListener("click",()=>n(null)),a.append(u),a}const o=L("button",{type:"button",class:"lucy-ted-quiet lucy-ted-sendbtn","data-lucy-ted":"send","aria-haspopup":"menu","aria-expanded":String(this.sendMenu!=="closed")},`Send to ${t.name}`,L("span",{class:"lucy-ted-dd","aria-hidden":"true"},"▾"));if(pe(o,"editor:send"),o.disabled=t.busy,o.addEventListener("click",()=>{this.sendMenu=this.sendMenu==="closed"?"open":"closed",this.renderFoot()}),a.append(o),this.sendMenu==="closed")return a;const i=L("div",{class:"lucy-ted-menu",role:"menu","data-lucy-ted":"send-menu"});i.append(L("div",{class:"lucy-ted-mh"},`Sampler (${t.name})`));const s=this.host.snippets?.()?.slots??[],l=Io(s),c=!!t.batch&&!!this.host.sendSnippets&&l>0;this.sendWhat==="snips"&&!c&&(this.sendWhat="take");const d=(u,p,f,m,...g)=>{const b=L("button",{type:"button",role:"radio",class:"lucy-ted-tick","data-lucy-ted":u,"aria-checked":String(p)},f,...g);return b.addEventListener("click",()=>{m(),this.renderFoot()}),b};if(this.host.sendSnippets){const u=d("send-all",this.sendWhat==="snips","All snippets",()=>{this.sendWhat="snips"},L("span",{class:"lucy-ted-mcount"},String(l)));u.disabled=!c,t.batch?l?pe(u,"editor:send-all"):pe(u,"editor:send-all-none"):pe(u,"editor:send-all-old");const p=d("send-one",this.sendWhat==="take","This take",()=>{this.sendWhat="take"});pe(p,"editor:send-one"),i.append(L("div",{class:"lucy-ted-mticks",role:"radiogroup","aria-label":"What to send"},p,u),L("div",{class:"lucy-ted-mrule"}))}return this.sendWhat==="snips"?this.snippetsMenu(i,t,s):this.takeMenu(i,t,n),a.append(i),a}takeMenu(t,n,a){const o=L("button",{type:"button",role:"menuitem",class:"lucy-ted-mi","data-lucy-ted":"send-next"},"To the next empty pad",L("small",{},n.next?`Pad ${n.next}`:"none empty"));o.disabled=!n.next,o.addEventListener("click",()=>a(null));const i=L("button",{type:"button",role:"menuitem",class:"lucy-ted-mi","data-lucy-ted":"send-choose","aria-expanded":String(this.sendMenu==="pads")},"Choose a pad",L("small",{},this.sendMenu==="pads"?"▴":"▾"));if(i.addEventListener("click",()=>{this.sendMenu=this.sendMenu==="pads"?"open":"pads",this.renderFoot()}),t.append(o,i),this.sendMenu==="pads"){const s=L("div",{class:"lucy-ted-pads","data-lucy-ted":"send-pads"});for(const l of n.pads){const c=L("button",{type:"button",class:"lucy-ted-pad","data-lucy-ted":`send-pad-${l.id}`,"aria-label":`Pad ${l.id}${l.filled?", holds a sound (NYX asks before replacing it)":""}`,...l.filled?{"data-filled":""}:{},...l.id===n.next?{"data-next":""}:{}},l.id);c.addEventListener("click",()=>a(l.id)),s.append(c)}t.append(s)}}snippetsMenu(t,n,a){const o=this.host.take(),i=o?$e(o.meta):"Take",s=this.sendWhere,l=Fp(a,n.pads,s),c=(g,b)=>{const h=L("button",{type:"button",role:"radio",class:"lucy-ted-tick","data-lucy-ted":`send-${g}`,"aria-checked":String(s===g)},b);return pe(h,`editor:send-${g}`),h.addEventListener("click",()=>{this.sendWhere=g,this.renderFoot()}),h};t.append(L("div",{class:"lucy-ted-mticks lucy-ted-mticks-sub",role:"radiogroup","aria-label":"Where"},c("empty","Add to empty pads"),c("over","Overwrite from Pad 1")));const d=new Map(l.landings.map(g=>[g.pad,g])),u=L("div",{class:"lucy-ted-pv","data-lucy-ted":"send-preview"});for(const g of n.pads){const b=d.get(g.id),h=L("div",{class:"lucy-ted-pp","data-lucy-ted":`send-pv-${g.id}`,"data-nc-help":kw(g,b,i,s),...g.filled?{"data-filled":""}:{},...b?{"data-to":"","data-key":b.key}:{},...b?.replaces?{"data-replaced":""}:{}},L("span",{class:"lucy-ted-pp-n"},g.id),...b?[L("span",{class:"lucy-ted-pp-k"},b.key)]:[]);u.append(h)}const p=L("div",{class:"lucy-ted-pv-key","aria-hidden":"true"},L("span",{},L("i",{class:"lucy-ted-sw","data-to":""}),L("b",{},"4")," snippet 4 lands here"),L("span",{},L("i",{class:"lucy-ted-sw","data-filled":""}),"holds a sound"),...s==="over"?[L("span",{},L("i",{class:"lucy-ted-dot"}),"replaced")]:[]),f=L("div",{class:"lucy-ted-mline","data-lucy-ted":"send-summary"});for(const g of vw(l,n.pads,s,n.name))f.append(g.bold?L("b",{},g.text):g.text);if(t.append(u,p,f),l.left.length){const g=L("div",{class:"lucy-ted-leftover","data-lucy-ted":"send-left"},L("span",{class:"lucy-ted-mono"},"Not sent"));for(const b of l.left)g.append(L("span",{class:"lucy-ted-ko","data-nc-help":`Snippet ${b}: no empty pad left`},b));t.append(g)}const m=L("button",{type:"button",class:"lucy-ted-msend","data-lucy-ted":"send-go"},ww(l));m.disabled=!l.landings.length||n.busy,pe(m,"editor:send-go"),m.addEventListener("click",()=>{this.sendMenu="closed",this.host.sendSnippets?.(s)}),t.append(L("div",{class:"lucy-ted-mfoot"},L("span",{class:"lucy-ted-mono"},xw(l,i)),m))}renderFoot(){const t=document.activeElement?.dataset?.lucyTed,n=t&&this.foot.contains(document.activeElement)?t:null;this.drawFoot(),n&&this.foot.querySelector(`[data-lucy-ted="${n}"]`)?.focus()}drawFoot(){const t=L("button",{type:"button",class:"lucy-ted-quiet","data-lucy-ted":"reset"},"Reset region");pe(t,"editor:reset"),t.addEventListener("click",()=>{const c=this.host.take();c&&this.host.setRegion({start:0,end:c.meta.frames},!0)});const n=[];if(this.host.history){const c=(f,m,g,b)=>{const h=L("button",{type:"button",class:"lucy-ted-quiet lucy-ted-undo","data-lucy-ted":f,"aria-keyshortcuts":f==="undo"?Ho?"Meta+Z":"Control+Z":Ho?"Shift+Meta+Z":"Control+Shift+Z"},L("span",{class:"lucy-ted-glyph","aria-hidden":"true"},m),g,L("kbd",{class:"lucy-ted-keys","aria-hidden":"true"},b));return pe(h,`editor:${f}`),h},d=c("undo","↶","Undo",Tw),u=c("redo","↷","Redo",Lw);d.addEventListener("click",()=>this.host.undo?.()),u.addEventListener("click",()=>this.host.redo?.());const p=f=>{this.ghostOn=f,this.paintGhosts()};d.addEventListener("pointerenter",()=>p(!0)),d.addEventListener("pointerleave",()=>p(document.activeElement===d)),d.addEventListener("focus",()=>p(!0)),d.addEventListener("blur",()=>p(!1)),n.push(d,u,L("i",{class:"lucy-ted-sep"}))}const a=L("span",{class:"lucy-ted-steps","data-lucy-ted":"undo-read",role:"status"}),o=this.host.playPos()!==null,i=L("button",{type:"button",class:"lucy-ted-play","data-lucy-ted":"play","aria-pressed":String(o)},o?"Stop":"Play take");pe(i,"editor:play"),i.addEventListener("click",()=>this.host.play());const s=L("button",{type:"button",class:"lucy-ted-done","data-lucy-ted":"done"},"Done");s.addEventListener("click",()=>this.host.close());const l=this.host.sendWords?.()??"";this.foot.replaceChildren(...n,t,...this.host.history?[a]:[],L("span",{class:"lucy-ted-sp"}),...l?[L("span",{class:"lucy-ted-sent","data-lucy-ted":"sent"},l)]:[],...[this.sendControl()].filter(c=>c!==null),i,s),this.updateUndo()}updateUndo(){const t=this.host.history?.();if(!t)return;const n=this.foot.querySelector('[data-lucy-ted="undo"]'),a=this.foot.querySelector('[data-lucy-ted="redo"]');n&&n.setAttribute("aria-disabled",String(!t.undo)),a&&a.setAttribute("aria-disabled",String(!t.redo));const o=this.foot.querySelector('[data-lucy-ted="undo-read"]');if(o&&o.textContent!==t.words&&(o.textContent=t.words),t.moved&&t.moved.at!==this.glowAt){this.glowAt=t.moved.at;const i=t.moved.which==="both"?[this.startTag,this.endTag]:[t.moved.which==="start"?this.startTag:this.endTag];for(const s of[this.startTag,this.endTag])s.removeAttribute("data-glow");this.stage.offsetWidth;for(const s of i)s.setAttribute("data-glow","")}this.paintGhosts()}paintGhosts(){const t=this.host.take(),n=this.ghostOn?this.host.history?.()?.next??null:null;if(!t||!n){this.ghosts.firstChild&&this.ghosts.replaceChildren();return}const a=this.stage.clientWidth||1,o=ii(n),i=[];o!=="end"&&i.push(["start","Start before"]),o!=="start"&&i.push(["end","End before"]),this.ghosts.replaceChildren(...i.map(([s,l])=>{const c=this.x(n.before[s]/t.meta.frames,a),d=L("div",{class:"lucy-ted-ghost","data-side":s==="start"?"l":"r","data-lucy-ghost":s,style:`left:${(c/a*100).toFixed(3)}%`},L("span",{class:"lucy-ted-ghost-tag"},l));return d.hidden=!(c>=-1&&c<=a+1),d}))}readColours(){if(this.colours)return this.colours;const t=getComputedStyle(this.dialog),n=a=>t.getPropertyValue(a).trim();return this.colours={top:n("--lucy-ted-stage-top"),mid:n("--lucy-ted-stage-mid"),bottom:n("--lucy-ted-stage-bottom"),slate:n("--lucy-ted-slate"),grid:n("--lucy-ted-grid"),bar:n("--lucy-ted-bar"),hi:n("--lucy-ted-violet-hi"),main:n("--lucy-ted-violet"),lo:n("--lucy-ted-violet-lo"),wash:n("--lucy-ted-wash"),marker:n("--lucy-ted-marker"),play:n("--lucy-ted-play"),label:n("--lucy-ted-label")},this.colours}fit(t){const n=t.clientWidth,a=t.clientHeight;if(!n||!a)return null;const o=Math.min(3,globalThis.devicePixelRatio||1);(t.width!==Math.round(n*o)||t.height!==Math.round(a*o))&&(t.width=Math.round(n*o),t.height=Math.round(a*o));const i=t.getContext("2d");return i?(i.setTransform(o,0,0,o,0,0),{ctx:i,w:n,h:a}):null}envelope(t,n,a,o){const i=new Float32Array(o),s=t.meta.frames;for(let l=0;l<o;l++){const c=Math.floor((n+(a-n)*l/o)*s),d=Math.max(c+1,Math.floor((n+(a-n)*(l+1)/o)*s)),u=Math.max(1,Math.floor((d-c)/48));let p=0;for(let f=Math.max(0,c);f<Math.min(s,d);f+=u)for(const m of t.data){const g=Math.abs(m[f]??0);g>p&&(p=g)}i[l]=p}return i}paint(){if(!this.isOpen)return;const t=this.host.take();if(!t)return;const n=this.region(t.meta),a=JSON.stringify([t.meta.id,t.meta.frames,t.meta.shiftMs??0,n.start,n.end,this.zoom,this.view,this.stage.clientWidth,this.stage.clientHeight,document.documentElement.dataset.theme??"",t.data.length,this.host.snippets?.()?.slots??null,this.host.snippets?.()?.recalled??null,t.meta.crossfade??0,Pe(t.meta)]);a!==this.waveKey&&(this.waveKey=a,this.colours=null,this.paintWave(t,n),this.paintStrip(t,n),this.ghostOn&&this.paintGhosts()),this.paintLive()}paintWave(t,n){const a=this.fit(this.wave);if(!a)return;const{ctx:o,w:i,h:s}=a,l=this.readColours(),c=t.meta,d=c.frames,u=c.sampleRate;o.clearRect(0,0,i,s);const p=o.createRadialGradient(i/2,0,0,i/2,0,Math.max(i,s)*1.1);p.addColorStop(0,l.top),p.addColorStop(.55,l.mid),p.addColorStop(1,l.bottom),o.fillStyle=p,o.fillRect(0,0,i,s);const f=Math.round(s*.14),m=f+(s-f)/2,g=(s-f)/2-6,b=this.view,h=1/this.zoom,y=this.zoom*i/d,k=Je(c)/d,v=[],A=k*this.zoom*i>i/2;if(k*this.zoom*i>6){const D=Math.max(0,Math.ceil(b/k)),R=Math.floor((b+h)/k);let _=Number.NEGATIVE_INFINITY;for(let Y=D;Y<=R&&Y-D<4e3;Y++){const Q=this.x(Y*k,i),P=Y%J===0;o.strokeStyle=P?l.bar:l.grid,o.lineWidth=1,o.beginPath(),o.moveTo(Math.round(Q)+.5,P?f:f+(s-f)*.08),o.lineTo(Math.round(Q)+.5,s),o.stroke(),!A&&P&&Q-_>64&&(_=Q,v.push(L("span",{class:"lucy-ted-bar",style:`left:${(Q/i*100).toFixed(3)}%`},`bar ${Y/J+1}`)))}}if(A){const D=y*u/1e3,R=Bw.find(P=>P*D>=qw)??1e3,_=R<.1?2:R<1?1:0,Y=b*d*1e3/u,Q=(b+h)*d*1e3/u;for(let P=Math.ceil(Y/R);P*R<=Q&&P-Y/R<400;P++){const O=P*R,ae=Math.round(this.x(O*u/1e3/d,i))+.5;o.strokeStyle=l.bar,o.lineWidth=1,o.beginPath(),o.moveTo(ae,f),o.lineTo(ae,s),o.stroke(),ae<i-70&&v.push(L("span",{class:"lucy-ted-bar",style:`left:${(ae/i*100).toFixed(3)}%`},`${O.toFixed(_)} ms`))}}const S=this.x(n.start/d,i),x=this.x(n.end/d,i),w=x>0&&S<i;if(w&&x>S){const D=o.createLinearGradient(0,f,0,s);D.addColorStop(0,l.wash),D.addColorStop(1,"transparent"),o.fillStyle=D,o.fillRect(Math.max(0,S),f,Math.min(i,x)-Math.max(0,S),s-f)}const M=o.createLinearGradient(0,m-g,0,m+g);M.addColorStop(0,l.hi),M.addColorStop(.5,l.main),M.addColorStop(1,l.lo);const E=()=>{o.beginPath(),o.rect(Math.max(0,S),0,Math.max(0,Math.min(i,x)-Math.max(0,S)),s),o.clip()},F=zr(n,yt(c.crossfade));if(F>0&&(F*y>=8||x-S>=8)){const D=this.x((n.end-F)/d,i),R=this.x((n.start-F)/d,i);if(x-D>=3){o.fillStyle=l.marker,o.globalAlpha=.08,o.fillRect(D,f,x-D,s-f);const _=f+(s-f)*.15,Y=s-(s-f)*.3;o.strokeStyle=l.marker,o.lineWidth=1,o.globalAlpha=.7;for(const Q of[Math.cos,Math.sin]){o.beginPath();for(let P=0;P<=40;P++){const O=Q(P/40*Math.PI/2),ae=D+P/40*(x-D),X=Y-O*(Y-_);P?o.lineTo(ae,X):o.moveTo(ae,X)}o.stroke()}if(o.setLineDash([3,3]),o.strokeStyle=l.label,o.globalAlpha=.6,o.strokeRect(Math.round(R)+.5,f+.5,Math.round(S-R),s-f-1),o.setLineDash([]),o.globalAlpha=1,x-D>=40){const Q=Math.round(yt(c.crossfade)*100);v.push(L("span",{class:"lucy-ted-bar lucy-ted-xf-tag","data-on":"true",style:`left:${((D+x)/2/i*100).toFixed(3)}%`},`Crossfade ${Q}%`),L("span",{class:"lucy-ted-bar lucy-ted-xf-tag",style:`left:${((R+S)/2/i*100).toFixed(3)}%`},"fades in"))}}}if(d/(this.zoom*i)<=zw){const D=X=>{let ee=0;for(const We of t.data)ee+=We[X]??0;return t.data.length?ee/t.data.length:0},R=Math.max(0,Math.floor(b*d)-1),_=Math.min(d-1,Math.ceil((b+h)*d)+1);let Y=0;for(let X=R;X<=_;X++)Y=Math.max(Y,Math.abs(D(X)));const Q=.92/Math.max(Y,.05),P=X=>this.x(X/d,i),O=X=>m-Math.max(-1,Math.min(1,D(X)*Q))*g,ae=new Path2D;for(let X=R;X<=_;X++)X===R?ae.moveTo(P(X),O(X)):ae.lineTo(P(X),O(X));if(o.strokeStyle=l.grid,o.lineWidth=1,o.beginPath(),o.moveTo(0,Math.round(m)+.5),o.lineTo(i,Math.round(m)+.5),o.stroke(),o.lineWidth=1.5,o.strokeStyle=l.slate,o.stroke(ae),w&&(o.save(),E(),o.strokeStyle=M,o.lineWidth=2,o.shadowColor=l.main,o.shadowBlur=12,o.stroke(ae),o.shadowBlur=0,o.stroke(ae),o.restore()),y>=Nw){for(let ee=R;ee<=_;ee++){const We=ee>=n.start&&ee<n.end;o.beginPath(),o.arc(P(ee),O(ee),We?3:2.5,0,Math.PI*2),o.fillStyle=We?l.hi:l.slate,o.shadowColor=l.main,o.shadowBlur=We?8:0,o.fill()}o.shadowBlur=0;const X=Pe(c)==="zero"?this.zeros():null;for(const ee of[n.start,n.end])!X||X.nearest(ee)!==ee||ee<R||ee>_||(o.strokeStyle=l.marker,o.lineWidth=1.5,o.beginPath(),o.arc(P(ee),O(ee),7,0,Math.PI*2),o.stroke(),v.push(L("span",{class:"lucy-ted-bar lucy-ted-zc",style:`left:${(P(ee)/i*100).toFixed(3)}%; top:${((O(ee)+12)/s*100).toFixed(2)}%`},`rising zero crossing · ${Xa(ca(ee,u))} ms`)))}}else{const D=Math.max(2,Math.round(i/2)),R=this.envelope(t,b,b+h,D);let _=0;for(const ae of R)ae>_&&(_=ae);const Y=_>0?.92/Math.max(_,.05):1,Q=(ae,X)=>{const ee=new Path2D,We=Ue=>Ue/D*i;ee.moveTo(We(ae),m);for(let Ue=ae;Ue<=X;Ue++)ee.lineTo(We(Ue),m-Math.min(1,(R[Math.min(D-1,Ue)]??0)*Y)*g);for(let Ue=X;Ue>=ae;Ue--)ee.lineTo(We(Ue),m+Math.min(1,(R[Math.min(D-1,Ue)]??0)*Y)*g);return ee.closePath(),ee};o.fillStyle=l.slate,o.fill(Q(0,D-1));const P=mt(Math.floor(S/i*D),0,D-1),O=mt(Math.ceil(x/i*D),0,D-1);if(w&&O>=P){const ae=Q(Math.max(0,P-(O===P?1:0)),Math.min(D-1,O+(O===P?1:0)));o.save(),o.beginPath();const X=x-S<2,ee=X?(S+x)/2-1:Math.max(0,S);o.rect(ee,0,X?2:Math.min(i,x)-Math.max(0,S),s),o.clip(),o.shadowColor=l.main,o.shadowBlur=14,o.globalAlpha=.55,o.fillStyle=M,o.fill(ae),o.shadowBlur=0,o.globalAlpha=1,o.fill(ae),o.restore()}}o.strokeStyle=l.marker,o.lineWidth=1.5;for(const D of[S,x])D>=-2&&D<=i+2&&(o.beginPath(),o.moveTo(D,f-4),o.lineTo(D,s),o.stroke());if(w&&x-S<6){const D=Math.round((S+x)/2)-9.5,R=f+30.5,_=19,Y=s-f-58;o.strokeStyle=l.marker,o.globalAlpha=.85,o.lineWidth=1,o.setLineDash([3,3]),o.beginPath(),o.roundRect(D,R,_,Y,2),o.stroke(),o.setLineDash([]),o.globalAlpha=1;const Q=D+_+14<i-260,P=Q?D+_:D;o.beginPath(),o.moveTo(P,Math.round(m)+.5),o.lineTo(P+(Q?14:-14),Math.round(m)+.5),o.stroke();const O=L("span",{class:"lucy-ted-callout","data-lucy-ted":"callout","data-side":Q?"r":"l",style:`left:${((P+(Q?14:-14))/i*100).toFixed(3)}%; top:${(m/s*100).toFixed(2)}%`},`Loop · ${Xa(ca(n.end-n.start,u))} ms `,L("small",{},"· ⌘-scroll or Region to zoom in"));v.push(O)}const z=this.host.snippets?.();if(z){let D=0;for(const[R,_]of z.slots.entries()){if(!_)continue;const Y=this.x(_.start/d,i),Q=this.x(_.end/d,i),P=D++%3,O=2+P*Math.max(4,Math.floor((f-4)/3));if(Q<0||Y>i)continue;const ae=z.recalled===R;o.strokeStyle=ae?l.marker:l.label,o.lineWidth=1,o.beginPath(),o.moveTo(Math.round(Y)+.5,O+5),o.lineTo(Math.round(Y)+.5,O+.5),o.lineTo(Math.round(Q)-.5,O+.5),o.lineTo(Math.round(Q)-.5,O+5),o.stroke(),v.push(L("span",{class:"lucy-ted-snip-tag","data-lane":String(P),...ae?{"data-on":"true"}:{},style:`left:${(Math.max(0,Y)/i*100).toFixed(3)}%`},Dn(R)))}}this.labels.replaceChildren(...v);const G=(D,R,_)=>{D.hidden=!(R>=-1&&R<=i+1),D.style.left=`${(R/i*100).toFixed(3)}%`,D.dataset.side=_};G(this.startTag,S,"l"),G(this.endTag,x,"r"),this.startTag.setAttribute("aria-valuetext",`${(n.start/c.sampleRate).toFixed(2)} s, ${Oe(c,n.start)}`),this.endTag.setAttribute("aria-valuetext",`${(n.end/c.sampleRate).toFixed(2)} s, ${Oe(c,n.end)}`)}paintStrip(t,n){const a=this.fit(this.over);if(!a)return;const{ctx:o,w:i,h:s}=a,l=this.readColours();o.clearRect(0,0,i,s),o.fillStyle=l.bottom,o.fillRect(0,0,i,s);const c=Math.max(2,Math.round(i/3)),d=this.envelope(t,0,1,c);let u=0;for(const h of d)h>u&&(u=h);const p=u>0?1/u:1,f=n.start/t.meta.frames,m=n.end/t.meta.frames;for(let h=0;h<c;h++){const y=(h+.5)/c,k=Math.max(.08,(d[h]??0)*p)*(s/2-2);o.fillStyle=y>=f&&y<=m?l.main:l.slate,o.fillRect(h/c*i,s/2-k,Math.max(1,i/c-1),k*2)}(m-f)*i<3&&(o.fillStyle=l.hi,o.fillRect(Math.round(f*i),3,1.5,s-6));const g=i/this.zoom<9;this.frame.toggleAttribute("data-thin",g);const b=(this.view+.5/this.zoom)*100;this.frame.style.left=g?`calc(${b.toFixed(4)}% - var(--nc-ui-space-4))`:`${(this.view*100).toFixed(3)}%`,this.frame.style.width=g?"var(--nc-ui-space-8)":`${(100/this.zoom).toFixed(3)}%`}paintLive(){const t=this.fit(this.live);if(!t)return;const{ctx:n,w:a,h:o}=t;n.clearRect(0,0,a,o);const i=this.host.playPos();if(i!==null){const c=this.readColours(),d=Math.round(o*.14),u=this.x(i,a);n.strokeStyle=c.play,n.globalAlpha=.85,n.lineWidth=1,n.beginPath(),n.moveTo(u,d),n.lineTo(u,o),n.stroke(),n.globalAlpha=1}const s=this.foot.querySelector('[data-lucy-ted="play"]'),l=i!==null;s&&s.getAttribute("aria-pressed")!==String(l)&&(s.setAttribute("aria-pressed",String(l)),s.textContent=l?"Stop":"Play take")}}const Ds={knee:.6,ceiling:.944,range:4,points:8193};function Pw(e,{knee:t,ceiling:n}=Ds){const a=Math.abs(e);if(a<=t)return e;const o=n-t;return Math.sign(e)*(t+o*Math.tanh((a-t)/o))}function Iw({range:e,points:t}=Ds){const n=new Float32Array(t);for(let a=0;a<t;a++)n[a]=Pw((2*a/(t-1)-1)*e);return n}function Ow(e){const t=e.createGain();t.gain.value=1/Ds.range;const n=e.createWaveShaper();return n.curve=Iw(),n.oversample="none",t.connect(n),{input:t,output:n}}function _w(e){const t=e.channels[0]?.length??0;return Number.isInteger(e.bars)&&e.bars>=1&&e.bars<=zo&&e.tempo>=20&&e.tempo<=300&&e.sampleRate>=8e3&&e.sampleRate<=192e3&&e.channels.length>=1&&e.channels.length<=2&&t>0&&e.channels.every(n=>n.length===t)}function Hw(e,t){const n=typeof e=="number"&&Number.isFinite(e)?e:0,a=t>0?Math.min(12,-20*Math.log10(t)):0;return Math.max(-Oo,Math.min(Oo,n+a))}function jw(e,t,n,a=0){const o=t.channels.map(i=>new Float32Array(i));return{channels:o,meta:{id:e,bars:t.bars,bpm:t.tempo,sampleRate:t.sampleRate,channels:o.length,frames:o[0]?.length??0,created:n,saved:!1,name:t.name.trim().slice(0,Ba)||`Take ${e}`,source:"lupa",...a?{levelDb:a}:{},normalize:{on:!1,gainDb:Rt(o,t.sampleRate)}}}}function Ww(e){return e.includes("unavailable")?"unavailable":e.includes("full")?"full":"saved"}const zp=e=>e.length<4?e.join(", "):`${e.slice(0,2).join(", ")} and ${e.length-2} more`;function Uw(e,t){const n=t==="full"?". Kept until you reload: this browser's storage is full":t==="unavailable"?". Kept until you reload: this browser has no file storage here":"";return`From LUPA: ${zp(e)}${n}`}function Vw(e){return`Took out ${zp(e)}`}const Gw=6,_r=1024;function Kw(e,t,n){return Math.max(1,Math.round(e*J*60/Math.max(1,t)*n))}function Yw(e,t,n,a=Gw){const o=xe(e),i=Math.max(1,o.end-o.start),s=wn(e,o);if(s){const h=e.sampleRate,y=i,k=y*Math.max(1,Math.ceil(ip*h/y)),v=y*Math.max(1,Math.ceil(a*h/y));return{drone:s,sampleRate:h,rate:1,period:y,frames:k,warm:v,offset:0,length:v+k+_r,bpm:t}}const l=n,c=i/e.sampleRate,d=ky(e,o),u=t/e.bpm,p=d!==void 0?Kw(d,t,l):Math.max(1,Math.round(c/u*l)),f=c/(p/l),m=Math.ceil(a*l),g=p>=m?Math.max(m,1):p*Math.ceil(m/p),b=(p-g%p)%p;return{drone:s,sampleRate:l,rate:f,period:p,frames:p,warm:g,offset:b/l*f%c,length:g+p+_r,...d!==void 0?{bars:d}:{},bpm:t}}function Xw(e,t){return e.map(n=>n.slice(t.warm,t.warm+t.frames))}function Qw(e,t,n=_r){let a=0;for(const o of e){const i=t.warm+t.frames,s=Math.min(n,o.length-i);for(let l=0;l<s;l++)a=Math.max(a,Math.abs((o[i+l]??0)-(o[t.warm+l]??0)))}return a}function Zw(e,t){if(t!==1||e.length<2)return e.slice(0,Math.max(1,t));const[n,a]=e;if(!n||!a)return e;for(let o=0;o<n.length;o++)if(Math.abs((n[o]??0)-(a[o]??0))>1e-6)return e;return[n]}async function Jw(e,t,n){const a=Yw(e,n.bpm,n.contextRate),o=xe(e),i=yt(e.crossfade),s=i>0||wn(e,o)?Ss(t,o,i,wn(e,o)):t.map(b=>b.slice(o.start,o.end)),l=new OfflineAudioContext({numberOfChannels:2,length:a.length,sampleRate:a.sampleRate}),c=new AudioBuffer({length:Math.max(1,s[0]?.length??1),numberOfChannels:Math.max(1,s.length),sampleRate:e.sampleRate});s.forEach((b,h)=>c.copyToChannel(b,h));const d=new AudioBufferSourceNode(l,{buffer:c,loop:!0});d.playbackRate.value=a.rate;const u=new GainNode(l,{gain:Ma(e)}),p=Td(l,{...n.fxModuleUrl?{moduleUrl:n.fxModuleUrl}:{},bpm:n.bpm,slots:fn.length,state:ti(n.fx)});await p.ready;const f=p.status==="ready";d.connect(u).connect(f?p.input:l.destination),f&&p.output.connect(l.destination),d.start(0,a.offset);const m=await l.startRendering();p.dispose();const g=Array.from({length:m.numberOfChannels},(b,h)=>m.getChannelData(h));return{channels:Zw(Xw(g,a),e.channels),sampleRate:a.sampleRate,...a.bars!==void 0?{bars:a.bars}:{},bpm:a.bpm,seam:Qw(g,a),hacks:f}}const ek="LUCY Audio",Pt="lucy",_e=za(),Ea=.15,Z=ay(Pt,_e),Ra=Kv(Z,_e),Gc=Yv(Ra,nk(),Z?.legacyCopy!==!1),Dp=Ra.state,$=Pv(Rv(Dp)),He=new Tp(Ra.files,{stamped:()=>V()});Gc&&He.adopt(Ra.legacyFiles,Gc);const V=()=>{Ov(Dp,$),Ap($)},Kc=new Tp(`${Ra.files}-lupa`),de=new Pi({state:()=>$.lupa,save:V,sampleRate:()=>C?.sampleRate??48e3,now:()=>C?.currentTime??0,timeAt:e=>ht(j().timeAt(e)),beatSeconds:()=>pt(j().bpm),roundTrip:()=>Ia(),micOpen:()=>!!Me&&!!ge,openMic:async()=>{Ee()!=="mic"&&Oa("mic");const e=await xt();return e&&Zn(),e},inputChannels:()=>Pa,record:e=>ge?.port.postMessage({type:"record",queue:!0,...e}),cancel:e=>ge?.port.postMessage({type:"cancel",id:e}),storeVoice:(e,t)=>Kc.save(e,t),copyToTakes:(e,t,n)=>void Ck(e,t,n),uncopyFromTakes:e=>void Fk(e),loadVoice:async e=>{if(!await qe()||!C)return null;const t={id:e.id,channels:e.channels,frames:e.frames,...e.created?{created:e.created}:{},...e.print?{print:e.print}:{}},n=await Kc.load(t);if(n&&t.print&&e.print!==t.print&&(e.print=t.print,V()),!n?.length)return null;const a=new AudioBuffer({length:e.frames,numberOfChannels:n.length,sampleRate:e.sampleRate});return n.forEach((o,i)=>a.copyToChannel(o,i)),a},reversed:e=>{const t=new AudioBuffer({length:e.length,numberOfChannels:e.numberOfChannels,sampleRate:e.sampleRate});for(let n=0;n<e.numberOfChannels;n++){const a=t.getChannelData(n);a.set(e.getChannelData(n)),a.reverse()}return t},play:(e,t,n,a,o,i)=>{const s=C;if(!s||!ne)return{stop:()=>{}};const l=new GainNode(s,{gain:o}),c=new AudioBufferSourceNode(s,{buffer:e});if(i){const d=new GainNode(s,{gain:0});d.gain.setValueAtTime(i[0]?.gain??0,t);for(const u of i.slice(1))d.gain.linearRampToValueAtTime(u.gain,t+u.at);c.connect(d).connect(l).connect(ne.input)}else c.connect(l).connect(ne.input);return c.start(t,n,a),c.onended=()=>l.disconnect(),{stop:d=>{const u=Math.max(s.currentTime,d??s.currentTime);l.gain.setTargetAtTime(0,u,Pi.fadeSeconds/3);try{c.stop(u+Pi.fadeSeconds*3)}catch{}}}},report:e=>Z?.notesOut?.(e)??!1,beatNow:()=>j().running?j().beatAt(ve()):null,changed:()=>B()});yv(Z,e=>de.message(e));const tk=He.highestOnDisk().then(e=>{e<$.nextId||($.nextId=e+1,V())});function nk(){try{return globalThis.localStorage??null}catch{return null}}let Qe=!1,I={kind:"idle"},Wn=!1,te="",jo="",qt=0,uo=0;const It=new $h({bpm:120,minBpm:40,maxBpm:240,timebase:"shared"});let C=null,Un=null;const ak=new zh({...oy(),app:ny(ek,_e),version:"0.1.0",clock:It,capabilities:{prefersLeader:!1,canLead:!0,tempoRange:[40,240]},audio:()=>{const e=C?.state;return e==="running"?"running":e==="suspended"?"suspended":e?"none":"needs-gesture"},startGate:()=>Un?.whenSettled?.()??null}),ht=e=>e+(Un?.offset??0),j=()=>It.transport,kn=()=>j().running,Bp=()=>!!Z&&typeof As()?.record=="function",Bs=()=>typeof navigator.mediaDevices?.getDisplayMedia=="function",Ee=()=>$.source==="master"&&Bp()?"master":$.source==="computer"&&Bs()?"computer":"mic",Ot=()=>kn()&&!Qe;let st=null,ge=null,on=null,ne=null,Wo=null,Me=null,Hr=null,mn="",Be=[],Ce=null,Pa=1,qp=!1,Uo=null;function qe(){return Uo??=(async()=>{Z?(C=Z.ctx,st=Z.output,Un=Z.mapper??new rl(Z.ctx)):(C=new AudioContext({latencyHint:"interactive"}),st=C.destination,Un=new rl(C)),Un.start();const e=C;e.addEventListener("statechange",()=>{qs&&e.state!=="running"&&document.visibilityState==="visible"&&e.resume().catch(()=>{})});try{await C.audioWorklet.addModule(z0)}catch{return te="Audio could not start (the recorder's worklet did not load). Reload to try again.",B(),!1}ge=new AudioWorkletNode(C,"lucy-capture",{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1],channelCount:2,channelCountMode:"explicit"}),ge.port.onmessage=a=>rk(a.data);const t=new GainNode(C,{gain:0});ge.connect(t).connect(st),ne=Td(C,{moduleUrl:tp()??Ld,bpm:j().bpm,slots:fn.length,state:ti($.fx)}),Wo=new GainNode(C,{gain:$.master});const n=Ow(C);return ne.output.connect(Wo).connect(n.input),n.output.connect(st),Zf(ne,It,{toAudioTime:ht,now:ve}),ne.onChange(()=>{$.fx=ne?.getState(),V()}),on=new GainNode(C,{gain:0}),on.connect(ne.input),rn($.monitor),!0})(),Uo}let qs=!1;function Rp(){qs=!0,qe().then(e=>{e&&C&&C.state!=="running"&&C.resume().catch(()=>{})})}for(const e of["pointerdown","touchstart","keydown"])addEventListener(e,Rp,{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{qs&&document.visibilityState==="visible"&&Rp()});const ji={echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1,channelCount:{ideal:2,min:1}};async function xt(){if(Me)return!0;if(!await qe()||!C||!ge||!on)return!1;C.state!=="running"&&await C.resume().catch(()=>{});const e=$.input;let t=null,n=!1;try{if(e)try{t=await navigator.mediaDevices.getUserMedia({audio:{...ji,deviceId:{exact:e.id}}})}catch(i){if(i?.name==="NotAllowedError")throw i;n=!0}if(t??=await navigator.mediaDevices.getUserMedia({audio:{...ji}}),n&&e){await Wr();const i=Be.find(s=>s.label===e.label);if(i)try{const s=await navigator.mediaDevices.getUserMedia({audio:{...ji,deviceId:{exact:i.id}}});for(const l of t.getTracks())l.stop();t=s,$.input={...i},V(),n=!1}catch{}}}catch{return te="No mic: allow the microphone for this site (and, in the Studio, for the page), then try again.",B(),!1}const o=t.getAudioTracks()[0]?.getSettings()??{};return Pa=Math.max(1,Math.min(2,o.channelCount??1)),qp=!!(o.echoCancellation||o.noiseSuppression||o.autoGainControl),Hr=t,mn=o.deviceId??"",Me=C.createMediaStreamSource(t),Me.connect(on),Zn(),te=n&&e?"Not connected: using the default.":"",await Wr(),B(),!0}function jr(){if(Me){try{Me.disconnect()}catch{}for(const e of Hr?.getTracks()??[])e.stop();Me=null,Hr=null,mn=""}}async function Wr(){try{Be=(await navigator.mediaDevices?.enumerateDevices?.()??[]).filter(t=>t.kind==="audioinput"&&t.deviceId&&t.deviceId!=="default"&&t.label).map(t=>({id:t.deviceId,label:t.label.replace(/\s+/g," ").trim().slice(0,80)}))}catch{Be=[]}}async function ok(e){const t=Be.find(n=>n.id===e);$.input=t?{...t}:null,V(),I.kind!=="idle"&&Ee()==="mic"&&ea(!1),Me?(jr(),await xt()):B()}navigator.mediaDevices?.addEventListener?.("devicechange",()=>{(async()=>{await Wr();const e=$.input,t=!!mn&&Be.some(n=>n.id===mn);Me&&Be.length&&!t?(Be.find(n=>n.id===mn)?.label??e?.label,jr(),await xt(),te="Unplugged: using the default."):Me&&e&&mn!==e.id&&Be.some(n=>n.id===e.id)&&(jr(),await xt()),B()})()});async function Pp(){if(!Bs()||!await qe()||!C||!ge)return;C.state!=="running"&&await C.resume().catch(()=>{});let e;try{e=await navigator.mediaDevices.getDisplayMedia({video:!0,audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1,suppressLocalAudioPlayback:!1},systemAudio:"include",selfBrowserSurface:"exclude",surfaceSwitching:"include",preferCurrentTab:!1})}catch(l){te=l?.name==="NotAllowedError"?"Nothing shared.":"Can't share a tab or screen here.",B();return}const t=e.getVideoTracks()[0],n=(t?.getSettings?.()??{}).displaySurface,a=t?.label??"";for(const l of e.getVideoTracks())l.stop(),e.removeTrack(l);const o=e.getAudioTracks()[0];if(!o){te=n==="browser"?"No sound: tick Share tab audio.":"No sound: tick Share system audio.",B();return}Vo(!1);const i=o.getSettings()??{},s=ik(n,a);Ce={node:C.createMediaStreamSource(e),stream:e,label:s,channels:Math.max(1,Math.min(2,i.channelCount??2))},o.addEventListener("ended",()=>{Ce?.stream===e&&(Vo(!1),te="Sharing ended.",B())}),$.source!=="computer"&&Oa("computer"),Zn(),te="",B()}function ik(e,t){const n=t.replace(/^(web-contents-media-stream|window|screen):\/\/.*$/i,"").trim();return e==="monitor"?"Entire screen":e==="window"?n?`Window · ${n}`:"A window":e==="browser"?n?`Tab · ${n}`:"A tab":n||"Computer audio"}function Vo(e=!0){if(Ce){e&&I.kind!=="idle"&&Ee()==="computer"&&ea(!1);try{Ce.node.disconnect()}catch{}for(const t of Ce.stream.getTracks())t.stop();Ce=null}}function Zn(){if(!ge)return;for(const t of[Me,Ce?.node])try{t?.disconnect(ge)}catch{}(Ee()==="computer"?Ce?.node:Ee()==="mic"?Me:null)?.connect(ge),qt=0}function rn(e){$.monitor=e,V(),on&&C&&on.gain.setTargetAtTime(e&&!Wn&&Ee()==="mic"?1:0,C.currentTime,.01),uo=0,B()}let Nt=null,wa=null;function rk(e){if(e.type!=="level"&&de.owns(e.id)){de.capture(e);return}if(e.type==="level"&&typeof e.peak=="number"){qt=e.peak,de.level(e.peak);const t=performance.now();$.monitor&&Me&&qt>.97?(uo||=t,t-uo>1500&&(rn(!1),te="Monitor off: the input was feeding back. Use headphones, then turn Monitor on again.")):uo=0,w1();return}if(e.type==="chunk"&&e.id!==void 0&&e.channels){(!Nt||Nt.id!==e.id)&&(Nt={id:e.id,parts:[]}),Nt.parts.push(e.channels),ye?.id===e.id&&(ye.builder.add(e.channels),En());return}if(e.type==="done"&&e.id!==void 0){const t=Nt?.id===e.id?Nt.parts:[];Nt=null;const n=sk(t);if(wa&&e.id===Vp){wa(n),wa=null;return}mk(e.id,n)}}function sk(e){const t=e[0]?.length??0,n=e.reduce((a,o)=>a+(o[0]?.length??0),0);return Array.from({length:t},(a,o)=>{const i=new Float32Array(n);let s=0;for(const l of e){const c=l[o];c&&(i.set(c,s),s+=c.length)}return i})}function lk(){const e=C;return Zt(((e?.baseLatency??0)+(e?.outputLatency??0)+.01)*1e3)}function Ip(e){return Nv(e,{roundTripMs:$.roundTripMs,nudgeMs:$.nudgeMs,estimateMs:lk()})}let lt=null;const ck=8e3;async function ri(e,t){const n=$.takes.find(o=>o.id===e);if(!n)return;const a=Ls(t);if((n.shiftMs??0)!==a){if(n.shiftMs=a||void 0,V(),Ie.delete(e),je.delete(e),ce?.id===e){const o=await Os(n);ce?.id===e&&o&&(n.shiftMs??0)===a&&(ce={id:e,audio:o},_t(!0))}B()}}function dk(e){const t=$.takes.find(i=>i.id===e),n=t&&Ip(t);if(!t||!n)return;const a=t.shiftMs??0;lt&&window.clearTimeout(lt.timer);const o=Zt(n.matchMs-a);lt={take:e,before:a,text:`Shifted ${Cs(o).replace(/^[−+]/,"")} ${o<0?"earlier":"later"} to match this setup.`,timer:window.setTimeout(()=>{lt=null,B()},ck)},ri(e,n.matchMs)}function uk(e){if(lt?.take!==e)return;const t=lt.before;window.clearTimeout(lt.timer),lt=null,ri(e,t)}function pk(e){const t=$.takes.find(n=>n.id===e);t&&(t.timingNoteOff=!0,V(),B())}function Ia(){const e=$.nudgeMs/1e3;if($.roundTripMs!==null)return $.roundTripMs/1e3+e;const t=C;return(t?.baseLatency??0)+(t?.outputLatency??0)+.01+e}async function hk(e,t){const n=performance.now()+t;for(;!e();){if(performance.now()>n)return!1;await new Promise(a=>setTimeout(a,20))}return!0}function An(){return de.busy||I.kind==="idle"&&!be.busy&&de.jammingNow()}async function fk(){if(de.busy){de.cancel();return}de.voice.kind!=="saving"&&(Ee()!=="mic"&&(Oa("mic"),te="A voice pass records from Input."),!(!await xt()||!ge)&&(Zn(),de.ask()||(te="Lupa isn't playing now. Press Record again."),B()))}async function Op(){if(An()){await fk();return}if(de.clear(),Ee()==="master"||be.busy){await wk();return}if(I.kind!=="idle"){ge?.port.postMessage({type:"cancel",id:I.id}),I={kind:"idle"},Nt=null,ye=null,xn(),B();return}const e=Ee()==="computer"?"computer":"mic";if(e==="computer"){if(!Ce){te="Choose a tab or screen first.",B();return}if(!await qe()||!C||!ge)return}else if(!await xt()||!C||!ge)return;Zn();const t=!j().running;if(j().running||(Z&&yn()?.claim(nn(Pt,_e)),It.play({at:ve()})),Qe=!1,!await hk(()=>j().running,2e3)){te="The clock did not start.",B();return}const n=j(),a=Ea/pt(n.bpm),o=Math.max(0,n.beatAt(ve())),i=$.countIn?Ju(o,t,$.countIn,a):null,s=i?i.startBeat:D0(o,$.bars,a).startBeat,l=s+$.bars*J,c=ht(n.timeAt(s)),d=ht(n.timeAt(l)),u=e==="computer"?0:Ia();po=e==="mic"?{ms:Zt(u*1e3),estimate:$.roundTripMs===null}:null;const{startFrame:p,endFrame:f}=B0(c,d,u,C.sampleRate),m=$.nextId++;V();const g=e==="computer"?Ce?.channels??2:Pa;ge.port.postMessage({type:"record",id:m,startFrame:p,endFrame:f,channels:g}),I={kind:"armed",id:m,from:e,startBeat:s,endBeat:l,...i?{countBeat:i.countBeat}:{}},ye={id:m,source:e,bars:$.bars,builder:new qo(f-p)},te="",xn(),B()}let po=null;async function mk(e,t){if(I.kind==="idle"||I.id!==e||!C)return;const n=I.from;I={kind:"idle"},xn(),ye?.id===e&&(ye=null);const a=t[0]?.length??0;if(a===0){te="Nothing was recorded.",B();return}const o={id:e,bars:$.bars,bpm:j().bpm,sampleRate:C.sampleRate,channels:t.length,frames:a,created:new Date().toISOString(),saved:!1,source:n,normalize:{on:!0,gainDb:Rt(t,C.sampleRate)}};n==="mic"&&po&&(o.tripMs=po.ms,po.estimate&&(o.tripEstimate=!0)),je.set(e,Mn(t)),o.print=kt(t),o.saved=await He.save(e,t),o.saved||(te="This take is kept until you reload: this browser has no file storage here."),$.takes.push(o),$.selected=e,V(),await Re(e)}const be=new uy({grab:As,running:()=>j().running,beatNow:()=>j().beatAt(ve()),bpm:()=>j().bpm,contextTime:e=>ht(j().timeAt(e)),sampleRate:()=>C?.sampleRate??48e3,leadBeats:()=>Ea/pt(j().bpm),bars:()=>$.bars,countIn:()=>$.countIn,now:()=>C?.currentTime??0,nextId:()=>{const e=$.nextId++;return V(),e},after:(e,t)=>{const n=setTimeout(t,e);return()=>clearTimeout(n)},done:e=>void kk(e),failed:e=>{te=vk[e],ye=null,B()},changed:()=>{xn(),B()}});let ct=null;function _p(){const e=be.phase;return e.kind==="recording"&&e.countBeat<e.startBeat?e:I.kind!=="idle"&&I.countBeat!==void 0&&I.countBeat<I.startBeat?{id:I.id,countBeat:I.countBeat,startBeat:I.startBeat}:null}function xn(){bk();const e=_p();if(e&&ct?.id===e.id||(Rs(),!e||!C))return;const t=l=>ht(j().timeAt(l)),n=t(e.startBeat),a=U0*pt(j().bpm),o=V0(e.countBeat,e.startBeat,t,C.currentTime,n,a),i=H0($.cue)?o:[];ct={id:e.id,clicks:i.map(yk),times:i.map(l=>l.time),badge:!1};const s=np();if(s&&Ms($.cue)){const l=Array.from({length:e.startBeat-e.countBeat},(c,d)=>e.countBeat+d);s.show(nn(Pt,_e),{beats:l.map(t),accents:l.map(c=>c%J===0),until:n}),ct.badge=!0}}let da=null,Ja=[];function gk(){const e=be.phase;return e.kind==="recording"?{id:e.id,startBeat:e.startBeat,endBeat:e.startBeat+e.bars*J}:I.kind!=="idle"?{id:I.id,startBeat:I.startBeat,endBeat:I.endBeat}:null}function bk(){const e=Z?.metronome,t=$.click&&e?gk():null;if(t&&da===t.id)return;for(const o of Ja)clearTimeout(o);if(Ja=[],da!==null&&e?.want(!1),da=null,!t||!e)return;da=t.id;const n=j(),a=o=>Math.max(0,(n.timeAt(o)-ve())*1e3);Ja.push(setTimeout(()=>e.want(!0),a(t.startBeat-.5))),Ja.push(setTimeout(()=>e.want(!1),a(t.endBeat)+50))}function Rs(){if(ct){for(const e of ct.clicks)try{e.stop()}catch{}ct.badge&&np()?.clear(nn(Pt,_e)),ct=null}}const Yc={accent:.25,beat:.14};function yk(e){const t=C,n=new OscillatorNode(t,{frequency:e.accent?1760:1175}),a=new GainNode(t,{gain:0}),o=e.accent?Yc.accent:Yc.beat;return a.gain.setValueAtTime(0,e.time),a.gain.linearRampToValueAtTime(o,e.time+.002),a.gain.exponentialRampToValueAtTime(5e-4,e.time+so-.002),a.gain.linearRampToValueAtTime(0,e.time+so),n.connect(a).connect(t.destination),n.start(e.time),n.stop(e.time+so),n.onended=()=>a.disconnect(),n}addEventListener("pagehide",()=>{Rs(),da!==null&&Z?.metronome?.want(!1)});function $n(){const e=_p();return e?W0(j().beatAt(ve()),e.countBeat,e.startBeat):null}const vk={cancelled:"",stopped:"Music stopped: no take.",unavailable:"Reload the Studio to record its Master.",empty:"The Master take came back empty.",timeout:"Master take timed out: no take."};async function wk(){if(be.busy){be.cancel(),ye=null,te="",B();return}!await qe()||!C||(te="",be.arm())}async function kk(e){if(!C)return;if(py(e.channels)<1e-4){te="The Master was silent: no take.",B();return}const t=e.channels.map(a=>new Float32Array(a)),n={id:e.id,bars:e.bars,bpm:e.bpm,sampleRate:C.sampleRate,channels:t.length,frames:t[0]?.length??0,created:new Date().toISOString(),saved:!1,name:`Master ${e.id}`,source:"master",normalize:{on:!0,gainDb:Rt(t,C.sampleRate)}};ye?.id===e.id&&(ye=null),je.set(e.id,Mn(t)),n.print=kt(t),n.saved=await He.save(e.id,t),te=n.saved?"":"This take is kept until you reload: this browser has no file storage here.",$.takes.push(n),$.selected=e.id,Jn(),V(),await Re(e.id)}function xk(e){$.cue=e,V(),Rs(),xn(),B()}function Oa(e){ea(!1),e!=="mic"&&de.cancel(),$.source=e,te="",V(),rn($.monitor),Zn(),e==="mic"&&!Me&&Be.length&&xt(),B()}function Et(){try{return Z?.sendAudio?Z.audioReceivers?.()??[]:[]}catch{return[]}}let ue=null,Jt=!1,Fe=null;function Hp(e){return(e?.targets.find(t=>!t.filled)??e?.targets[0])?.id??""}function jp(e=$.selected){const t=Et()[0];!t||e===null||!$.takes.some(n=>n.id===e)||(ue={take:e,to:t.instance,target:Hp(t)},Fe=null,B())}function Jn(){ue=null}async function Ps(){const e=ue,t=$.takes.find(l=>l.id===e?.take);if(!e||!t||!Z?.sendAudio||Jt)return;const n=await $t(t),a=Et().find(l=>l.instance===e.to),o=a?.brand??a?.name??"Sampler",i=`${a?.label??"Pad"} ${e.target}`;if(!n){Fe={take:t.id,text:`${$e(t)} could not be read.`},B();return}Jt=!0,B();let s;try{const l=await Is(t,n);s=await Z.sendAudio(e.to,{...Ep(t,l),name:_v(e.name,t)},e.target)}catch(l){s={ok:!1,reason:"error",message:l instanceof Error?l.message:String(l)}}Jt=!1,ue=null,Fe={take:t.id,text:s.ok?`Sent to ${o} · ${i}`:s.reason==="cancelled"?`Not sent: ${i} kept.`:`Not sent: ${s.message??s.reason}`},B()}let ce=null;const Ie=new Map,$k=4;let Ur=null;async function Is(e,t){if(!await qe()||!C)throw new Error("LUCY's audio didn't start");return Ur=await Jw(e,t,{bpm:j().bpm,contextRate:C.sampleRate,fx:ne?.getState()??$.fx,fxModuleUrl:tp()??Ld}),Ur}async function $t(e){const t=await He.load(e);return t&&e.shiftMs?Fv(t,e.shiftMs,e.sampleRate):t}function Os(e){const t=Ie.get(e.id);if(t)return Ie.delete(e.id),Ie.set(e.id,t),t;const n=C,a=(async()=>{const o=await $t(e);if(!o||!n)return null;const i=new AudioBuffer({length:e.frames,numberOfChannels:e.channels,sampleRate:e.sampleRate});return o.forEach((s,l)=>i.copyToChannel(s,l)),i})();for(Ie.set(e.id,a),a.then(o=>{!o&&Ie.get(e.id)===a&&Ie.delete(e.id)});Ie.size>$k;){const o=Ie.keys().next().value;if(o===void 0||o===ce?.id)break;Ie.delete(o)}return a}function Mk(e){const t=$.takes.find(n=>n.id===e);t&&qe().then(n=>{n&&Os(t)})}let Sa=null,Ge=null,ie=null;const Vr=.012,Xc=.02;async function Re(e){e!==$.selected&&Jn(),$.selected=e,V();const t=$.takes.find(a=>a.id===e);if(!t||!C){ce=null,_t(!0),B();return}const n=await Os(t);$.selected===e&&(n?ce={id:t.id,audio:n}:(te=`Take ${t.id} could not be read.`,ce=null),_t(!0),B())}let aa=null;function Go(e,t=!1){const n=e??0;if(aa&&C){if(aa.until>Math.max(n,C.currentTime))try{aa.node.stop(n)}catch{}aa=null}if(ie&&C&&(t||ie.drone)){const a=Math.max(n,C.currentTime),o=ie.gain.gain;o.cancelScheduledValues(a),o.setValueAtTime(ie.level??o.value,a),o.linearRampToValueAtTime(0,a+Vr);try{ie.node.stop(a+Vr)}catch{}ie=null;return}if(ie){try{ie.node.stop(n)}catch{}C&&e!==void 0&&e>C.currentTime&&(aa={node:ie.node,until:e}),ie=null}}let me=null,Ko=null;function _t(e=!1){const t=$.takes.find(A=>A.id===ce?.id);if(!C||!st||!ce||!t||!Ot()){const A=j().stopTime;Go(A!==null&&C?Math.max(ht(A),C.currentTime):void 0),me=null,Ko=null;return}const n=j(),a=xe(t),o=Ea/pt(n.bpm),i=n.beatAt(ve());Sa===t.id&&(Sa=null,Ge={id:t.id,beat:Fr(i,J,o).startBeat}),Ge&&Ge.id!==t.id&&(Ge=null);const s=Ge?.beat??0,l=yt(t.crossfade);if(wn(t,a)){Ak(t,ce.audio,a,l,s,i,o);return}const c=JSON.stringify([ce.id,n.startTime,n.bpm,a.start,a.end,s,l]);if(!e&&ie?.stamp===c)return;const d=s-i>o?{startBeat:0,offsetBeats:0}:Fr(i-s,ni(t,a),o),u=d.startBeat+s,p=d.offsetBeats,f=bc(Math.max(ht(n.timeAt(u)),C.currentTime),C.sampleRate);Go(f,!!ie?.drone);const m=l>0?Wp(t,ce.audio,a,l,!1):null,g=new AudioBufferSourceNode(C,{buffer:m??ce.audio,loop:!0}),b=a.start/t.sampleRate,h=a.end/t.sampleRate;m||(g.loopStart=b,g.loopEnd=h);const y=n.bpm/t.bpm;g.playbackRate.value=y;const k=new GainNode(C,{gain:Ma(t)});g.connect(k).connect(ne?.input??st);const v=Math.min(h-b,bc(p*pt(t.bpm),t.sampleRate));g.start(f,(m?0:b)+v),ie={node:g,gain:k,stamp:c},(!me||me.when<=C.currentTime)&&(Ko=me),me={id:t.id,when:f,offset:v,start:b,length:h-b,duration:t.frames/t.sampleRate,rate:y}}function Wp(e,t,n,a,o){const i=Array.from({length:t.numberOfChannels},(c,d)=>t.getChannelData(d));let s=Ss(i,n,a,o);o&&(s=rp(s,My*e.sampleRate));const l=new AudioBuffer({length:Math.max(1,s[0]?.length??1),numberOfChannels:Math.max(1,s.length),sampleRate:t.sampleRate});return s.forEach((c,d)=>l.copyToChannel(c,d)),l}function Ak(e,t,n,a,o,i,s){if(!C||!st)return;const l=JSON.stringify(["drone",e.id,n.start,n.end,a]);if(ie?.stamp===l)return;const c=!!ie&&!!me&&me.when<=C.currentTime+Xc;let d=C.currentTime+Xc;if(!c){const m=j(),g=o-i>s?{startBeat:0}:Fr(i-o,J,s);d=Math.max(ht(m.timeAt(g.startBeat+o)),d)}Go(d,!0);const u=new AudioBufferSourceNode(C,{buffer:Wp(e,t,n,a,!0),loop:!0}),p=Ma(e),f=new GainNode(C,{gain:0});f.gain.setValueAtTime(0,d),f.gain.linearRampToValueAtTime(p,d+Vr),u.connect(f).connect(ne?.input??st),u.start(d),ie={node:u,gain:f,stamp:l,drone:!0,level:p},(!me||me.when<=C.currentTime)&&(Ko=me),me={id:e.id,when:d,offset:0,start:n.start/e.sampleRate,length:(n.end-n.start)/e.sampleRate,duration:e.frames/e.sampleRate,rate:1}}function Up(){return C?R0(C,performance.timeOrigin+performance.now(),Ek()):0}function Ek(){try{if(Z&&window.parent!==window)return window.parent.performance.timeOrigin}catch{}return performance.timeOrigin}function _s(e=Up()){const t=me&&e>=me.when?me:Ko??null;if(!t||!ie||e<t.when||!t.length)return{id:null,at:-1};const n=(((e-t.when)*t.rate+t.offset)%t.length+t.length)%t.length;return{id:t.id,at:(t.start+n)/t.duration}}const Vp=0;async function Sk(){if(Wn||I.kind!=="idle"||be.busy||!await xt()||!C||!ge||!st)return;Wn=!0,rn($.monitor),te="Calibrating: speakers on, keep quiet for two seconds…",B();const e=C.sampleRate,t=C.currentTime+.3,n=[0,.5,1,1.5].map(d=>t+d),a=Math.round((t-.05)*e),o=Math.round((t+2.2)*e),i=new Promise(d=>{wa=d,setTimeout(()=>d(null),4e3)});ge.port.postMessage({type:"record",id:Vp,startFrame:a,endFrame:o,channels:1});for(const d of n){const u=new OscillatorNode(C,{frequency:2e3}),p=new GainNode(C,{gain:0});p.gain.setValueAtTime(.8,d),p.gain.setValueAtTime(0,d+.004),u.connect(p).connect(st),u.start(d),u.stop(d+.01)}const s=await i;wa=null,Wn=!1;const l=s?.[0],c=l?N0(l,n.map(d=>Math.round(d*e)-a),Math.round(.4*e)):null;c===null?te="Calibration didn't hear the clicks: turn the speakers up (no headphones), then try again.":($.roundTripMs=Math.round(c/e*1e4)/10,te=`Round trip ${$.roundTripMs} ms: takes are shifted by it.`,V()),rn($.monitor)}async function Gr(){if(Ge=null,await qe(),!Ot()&&$.selected===null&&$.takes.length&&await Re($.takes.at(-1)?.id??null),C&&C.state!=="running"&&await C.resume().catch(()=>{}),Z&&kn()){Qe=!Qe,_t(!0),B(),Qe&&yn()?.out?.(nn(Pt,_e));return}kn()?It.stop({at:ve()}):(Qe=!1,Z&&yn()?.claim(nn(Pt,_e)),It.play({at:ve()}))}let Qc=j().running;It.onChange(()=>{const e=j().running&&!Qc;e&&Z&&(Qe=!iy(Pt,_e)),Qc=j().running,j().running||(Qe=!1,Ge=null,Sa=null,I.kind!=="idle"&&(ge?.port.postMessage({type:"cancel"}),I={kind:"idle"})),be.clockChanged(e),_t(),B()});yn()?.member?.(nn(Pt,_e),Ot);yn()?.onAll(()=>{Qe&&(Qe=!1,Ge=null,_t(!0),B())});async function Hs(e=$.selected){const t=$.takes.find(s=>s.id===e);if(!t){te="No take to save yet: record one, or Load an audio file.",B();return}const n=await $t(t);if(!n){te=`${$e(t)} is not in this browser: nothing to save.`,B();return}const a=Ny(t,n),o=new Blob([jv(a.channels,t.sampleRate,a.loops)],{type:"audio/wav"}),i=document.createElement("a");i.href=URL.createObjectURL(o),i.download=`lucy${_e>1?`-${_e}`:""}-take-${t.id}-${Math.round(t.bpm)}bpm-${t.created.slice(0,10)}.wav`,i.hidden=!0,document.body.append(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(i.href),1e4)}async function Kr(e){const t=e.slice(0,Bn);if(!t.length||!await qe()||!C)return;const n=[],a=[];for(const d of t){let u;try{u=await C.decodeAudioData(await d.arrayBuffer())}catch{a.push(d.name);continue}const p=rw(d.name),f=p??j().bpm,m=dw(u.length,u.sampleRate,f),g=[];for(let v=0;v<Math.min(2,u.numberOfChannels);v++){const A=new Float32Array(m.frames);A.set(u.getChannelData(v).subarray(0,m.frames)),g.push(A)}const b=$.nextId++,h={id:b,bars:m.bars,bpm:f,sampleRate:u.sampleRate,channels:g.length,frames:m.frames,created:new Date().toISOString(),saved:!1,name:iw(d.name),source:"file",snap:"bar",...m.region?{region:m.region}:{},normalize:{on:!0,gainDb:Rt(g,u.sampleRate)}};je.set(b,Mn(g)),h.print=kt(g),h.saved=await He.save(b,g),$.takes.push(h),V();const y=uw(Math.min(u.length,m.frames),u.sampleRate),k=Sp({frames:m.frames,channels:g.length});n.push({id:b,bytes:k,line:pw({fileName:d.name,id:b,seconds:y,fit:m,bpm:f,fromName:p!==null,saved:h.saved,bytes:k})}),En()}const o=e.length>Bn?` ${e.length-Bn} more not loaded: ${Bn} at a time.`:"",i=a.length===1?hw(a[0]):a.length?`Couldn't read ${a.join(", ")}: not audio files this browser can decode. A WAV or FLAC copy will load.`:"",s=n[0],l=n[n.length-1];jo=[n.length===1&&s?s.line:s&&l?[`${n.length} files are takes ${s.id} to ${l.id}.`,cw(n)].filter(Boolean).join(" "):"",i].filter(Boolean).join(" ")+o,l&&I.kind==="idle"?await Re(l.id):B()}function Tk(){ea(!1),kn()&&(Z?(Qe=!0,yn()?.out?.(nn(Pt,_e))):It.stop({at:ve()})),Go(),ne?.clear({fadeMs:20}),rn(!1)}function Gp(e){$.master=Math.min(1,Math.max(0,e)),V(),Wo&&C&&Wo.gain.setTargetAtTime($.master,C.currentTime,.01),Ta.value=String($.master),Qs.textContent=`${Math.round($.master*100)}%`}async function Lk(e){const t=Uv($,e);ea(!1),Jn(),Object.assign($,t),je.clear(),Ie.clear(),He.forget(),Ke.clearAll(),sn.clear(),ka.clear(),zt?.toast.close("close"),te="",V(),!(Uo&&!await Uo)&&(ne?.setState($.fx),Gp($.master),rn($.monitor),await Re($.selected))}function ea(e=!0){be.busy&&be.cancel(),I.kind!=="idle"&&(ge?.port.postMessage({type:"cancel"}),I={kind:"idle"},Nt=null),ye=null,xn(),e&&B()}const en=new Hv($,e=>(je.delete(e),He.remove(e)));async function Kp(e=$.selected){if(e!==null&&ce?.id!==e&&Ie.delete(e),e===null)return;const t=$.takes.find(a=>a.id===e),n=$.selected===e;!t||!en.delete(e)||(Ke.clear(e),sn.delete(e),ue?.take===e&&Jn(),Fe?.take===e&&(Fe=null),V(),n?await Re($.takes.at(-1)?.id??null):B(),_u({message:`Deleted ${$e(t)}`,actionLabel:"Undo",onAction:()=>{en.undo(e)&&(V(),$.selected===e?Re(e):B())},onClose:a=>{a!=="action"&&en.settle(e)}}))}async function Ck(e,t,n){if($.takes.some(d=>d.fromVoice===e.id))return;const a=j().bpm,o=q0(t[0]?.length??0,e.sampleRate,a),i=t.slice(0,2).map(d=>{const u=new Float32Array(o.frames);return u.set(d.subarray(0,o.frames)),u}),s=$.nextId++,l={id:s,bars:o.bars,bpm:a,sampleRate:e.sampleRate,channels:i.length,frames:o.frames,created:new Date().toISOString(),saved:!1,name:`Voice pass ${n}`.slice(0,Ba),source:"mic",normalize:{on:!0,gainDb:e.normalizeDb??Rt(i,e.sampleRate)},fromVoice:e.id},c=Ia();c>0&&(l.tripMs=Math.round(c*1e3*10)/10),je.set(s,Mn(i)),l.print=kt(i),l.saved=await He.save(s,i),$.takes.push(l),V(),B()}async function Fk(e){const t=$.takes.find(a=>a.fromVoice===e);if(!t)return;const n=$.selected===t.id;$.takes.splice($.takes.indexOf(t),1),je.delete(t.id),Ie.delete(t.id),He.remove(t.id),V(),n?await Re($.takes.at(-1)?.id??null):B()}const ka=new Map;let zt=null;function Yp(e){const t=_u({...e,duration:864e5}),n=["pointermove","pointerdown","keydown"],a=()=>{for(const i of n)removeEventListener(i,a,!0);const o=()=>{t.el.matches(":hover, :focus-within")?setTimeout(o,1e3):t.close("timeout")};setTimeout(o,Nk)};for(const o of n)addEventListener(o,a,!0);return t}const Nk=12e3;async function zk(e){if(!e.takes.length||!e.takes.every(_w))return{ok:!1,message:"LUCY can't keep a take like that."};await tk;const t=new Date().toISOString(),n=Hw(e.levelDb,$.master),a=[...e.takes].reverse().map(l=>jw($.nextId++,l,t,n));V();const o=[];for(const{meta:l,channels:c}of a){je.set(l.id,Mn(c)),l.print=kt(c);const d=await He.store(l.id,c);l.saved=d==="saved",o.push(d)}$.takes.push(...a.map(l=>l.meta)),V();const i=a.map(l=>({id:l.meta.id,name:$e(l.meta)})).reverse();ka.set(e.id,a.map(l=>l.meta.id));const s=Ww(o);return zt?.toast.close("close"),zt={id:e.id,toast:Yp({message:Uw(i.map(l=>l.name),s),actionLabel:"Undo",onAction:()=>void js(e.id),onClose:()=>{zt?.id===e.id&&(zt=null)}})},B(),{ok:!0,takes:i,storage:s}}async function js(e){const t=ka.get(e);if(!t)return!1;ka.delete(e),zt?.id===e&&zt.toast.close("close");const n=[],a=$.selected;for(const o of t){const i=$.takes.find(s=>s.id===o);!i||!en.delete(o)||(n.push({id:o,name:$e(i)}),Ke.clear(o),sn.delete(o),Ie.delete(o),ue?.take===o&&Jn(),Fe?.take===o&&(Fe=null))}return n.length?(V(),a!==null&&$.selected===null?await Re(null):B(),Yp({message:Vw(n.map(o=>o.name).reverse()),actionLabel:"Put back",onAction:()=>{[...n].reverse().filter(i=>en.undo(i.id)).length&&(ka.set(e,t),V(),a!==null&&$.selected===a?Re(a):B())},onClose:o=>{if(o!=="action")for(const i of n)en.settle(i.id)}}),!0):!1}addEventListener("keydown",e=>{!zt||e.defaultPrevented||e.shiftKey||e.altKey||!(e.metaKey||e.ctrlKey)||e.key.toLowerCase()!=="z"||e.target?.closest?.("input, textarea, select, [contenteditable]")||(e.preventDefault(),js(zt.id))});Z?.print?.onTakes({keep:zk,undo:js});function Xp(e,t){const n=$.takes.find(a=>a.id===e);n&&(Dv(n,t),V(),B())}function Ws(e,t,n,a="move"){if(!n)return;const o=$.takes.find(i=>i.id===e);o&&(Ke.record(e,xe(o),t,a),Ke.peek(e)&&sn.delete(e),si(o,t))}function si(e,t){my(e,t)?e.region=void 0:e.region={start:t.start,end:t.end},V(),ce?.id===e.id&&_t(),B()}const Ke=new Qv,sn=new Map;function Us(e){const t=$.takes.find(o=>o.id===e),n=t&&Ke.undo(e);if(!t||!n)return!1;let a=!1;return n.recall&&(ke&&Zv(e,n,ke)&&(Ge=ke.before,ke=null,a=!0),n.recall.was===null?Mt.delete(e):Mt.set(e,n.recall.was)),Ht=null,sn.set(e,{text:Lp(t,n,"undo",a),which:ii(n),at:performance.now()}),si(t,n.before),!0}function Vs(e){const t=$.takes.find(o=>o.id===e),n=t&&Ke.redo(e);if(!t||!n)return!1;sn.set(e,{text:Lp(t,n,"redo"),which:ii(n),at:performance.now()}),Ht=null;const a=n.recall?.slot;return a!==void 0&&Rr(At(t)[a],n.after)?Zp(e,a,!1,!1):(a!==void 0&&Mt.set(e,a),si(t,n.after)),!0}async function Gs(e,t){const n=$.takes.find(a=>a.id===e);if(n){if(n.normalize)n.normalize.on=t;else{const a=t?await He.load(n):null;if(t&&!a)return;n.normalize={on:t,gainDb:a?Rt(a,n.sampleRate):0}}V(),C&&ie&&ce?.id===e&&(ie.gain.gain.setTargetAtTime(Ma(n),C.currentTime,.01),ie.drone&&(ie.level=Ma(n))),B()}}function Qp(e,t,n){const a=$.takes.find(i=>i.id===e);if(!a)return;const o=yt(t);o?a.crossfade=o:a.crossfade=void 0,n&&V(),ce?.id===e&&_t(),B()}function Ks(e,t){const n=$.takes.find(a=>a.id===e);n&&(t==="beat"?n.snap=void 0:n.snap=t,V(),t==="zero"&&Jp(n),B())}const Mt=new Map;let ke=null,Ht=null;function Ys(e,t){const n=Sv(t);n?e.snippets=n:e.snippets=void 0,V()}function Dk(e){const t=$.takes.find(a=>a.id===e);if(!t)return;const n=Av(At(t),xe(t));n?(Ht=null,Ys(t,n.snippets),Mt.set(e,n.slot)):Ht={id:e,text:Ev},B()}function Bk(e,t){const n=$.takes.find(a=>a.id===e);n&&(Ht=null,Ys(n,wp(At(n),t,xe(n))),Mt.set(e,t),B())}function qk(e,t){const n=$.takes.find(a=>a.id===e);n&&(Ht=null,Ys(n,Mv(At(n),t)),Mt.get(e)===t&&Mt.delete(e),ke?.id===e&&ke.slot===t&&(ke=null),B())}function Zp(e,t,n=!1,a=!0){const o=$.takes.find(c=>c.id===e),i=o?At(o)[t]:null;if(!o||!i)return;Ht=null,a&&(Ke.record(e,xe(o),i,"move",{slot:t,was:Mt.get(e)??null}),Ke.peek(e)&&sn.delete(e));const s=ke?.id===e?ke:null,l=!!C&&me?.id===e&&ce?.id===e&&!!ie;if(s&&(n||s.slot===t))if(ke=null,l){const c=j();Ge={id:e,beat:c.beatAt(ve())+1.5*Ea/pt(c.bpm)}}else Ge=s.before;else if(l&&C){const c=j(),d=c.beatAt(ve()),u=Ea/pt(c.bpm),p=s?s.before:Ge,f=p?.id===e?p.beat:0,m=Math.max(1e-6,ni(o,xe(o))),g=f+Math.ceil((d+u-f)/m-1e-9)*m;Ge={id:e,beat:g},ke={id:e,slot:t,when:ht(c.timeAt(g)),before:p}}Mt.set(e,t),si(o,i)}function Rk(e){return!ke||ke.id!==e?null:!C||C.currentTime>=ke.when?(ke=null,null):ke.slot}const ua=new Map;async function Jp(e){const t=e.shiftMs??0,n=ua.get(e.id);if(n&&n.shiftMs===t)return;ua.set(e.id,{shiftMs:t,finder:null});const a=await $t(e);ua.get(e.id)?.shiftMs===t&&ua.set(e.id,{shiftMs:t,finder:a?.length?Np(a,e.sampleRate):null})}function Pk(e){const t=$.takes.find(a=>a.id===e);if(!t)return null;const n=ua.get(e);return!n||n.shiftMs!==(t.shiftMs??0)?(Jp(t),null):n.finder}async function Xs(e){if(ce?.id===e&&Ot()){await Gr();return}if(!await qe()||!C)return;const t=C;Sa=kn()?e:null,await Promise.all([t.state==="running"?null:t.resume().catch(()=>{}),$.selected!==e||ce?.id!==e?Re(e):null]),Ot()?Sa===e&&_t(!0):await Gr()}const K=(e,t={},...n)=>{const a=document.createElement(e);for(const[o,i]of Object.entries(t))a.setAttribute(o,i);return a.append(...n),a},eh=document.getElementById("app");eh.classList.add("nc","nc-page");i0();Y0();const li=K("header",{class:"nc-page-hd"},K("div",{},K("h1",{class:"nc-page-title"},K("span",{style:"color: var(--nc-ui-instrument-lucy)"},"LUCY")," ",K("span",{class:"nc-page-sep"},"/")," AUDIO ",K("span",{class:"nc-page-sep"},"/")," ",K("span",{class:"nc-mono"},String(_e).padStart(2,"0"))),K("p",{class:"nc-page-sub"},"A TRIKI instrument."))),Ta=K("input",{type:"range",class:"nc-range",id:"lucy-master",min:"0",max:"1",step:"0.01",value:String($.master),"data-nc-id":"lucy-master"});Ta.addEventListener("input",()=>Gp(Number(Ta.value)));const Qs=K("span",{class:"nc-readout","data-nc-readout":""});Qs.textContent=`${Math.round($.master*100)}%`;const tn=K("input",{type:"file",accept:ew});tn.multiple=!0;tn.hidden=!0;tn.addEventListener("change",()=>{const e=[...tn.files??[]];tn.value="",e.length&&Kr(e)});const Yr=(e,t)=>{const n=K("button",{type:"button",class:"nc-page-action","data-lucy-action":e.toLowerCase()},e);return n.addEventListener("click",t),W(`action:${e.toLowerCase()}`,n,n),n},Zc=d0({panel:K("div",{},K("div",{class:"nc-field","data-nc-row":"","data-nc-slider":"",style:"width: calc(var(--nc-ui-space-64) * 3)"},K("label",{class:"nc-label",for:"lucy-master"},"Master"),Ta,Qs),Yr("Save",()=>void Hs()),Yr("Load",()=>tn.click()))});li.append(K("div",{class:"nc-page-actions"},Zc.panel,Yr("Panic",Tk),Zc.button,tn));W("page:title",li.querySelector(".nc-page-title"));W("master",li.querySelector('label[for="lucy-master"]'),Ta);const Zs=K("div",{class:"nc-stack","data-nc-layout":"adjacent"});eh.append(li,K("main",{class:"nc-page-body"},Zs));function Ik(){const e=j(),t=be.phase;if(t.kind==="waiting")return"Waiting for Master…";if(t.kind==="recording"){const a=e.beatAt(ve()),o=$n();if(o!==null)return`Count-in: ${o}`;if(a<t.startBeat)return"Waiting for Master…";const i=Math.floor((a-t.startBeat)/4)+1;return`Recording Master bar ${Math.min(i,t.bars)} of ${t.bars}`}if(I.kind!=="idle"){const a=e.beatAt(ve()),o=$n();if(o!==null)return`Count-in: ${o}`;if(a<I.startBeat){const s=Math.ceil((I.startBeat-a)/4);return`Armed: recording in ${s} bar${s===1?"":"s"}`}const i=Math.floor((a-I.startBeat)/4)+1;return`Recording bar ${Math.min(i,$.bars)} of ${$.bars}`}if(!kn())return $.takes.length?"Stopped":Ee()==="master"?"Record to take the Master":"Arm to record a take";if(Qe)return"Sitting out";const n=ce?$.takes.find(a=>a.id===ce?.id):void 0;return n?`Playing ${$e(n)}`:"Playing (no take yet)"}function th(){if(An()){const e=de.voice.kind;return de.busy?"Cancel":e==="added"||e==="quiet"||e==="saving"?"Record another":"Record voice pass"}return Ok()}function Ok(){const e=be.phase;return e.kind==="waiting"?"Armed":e.kind==="recording"?j().beatAt(ve())<e.startBeat?"Armed":"Recording":I.kind==="armed"?"Armed":I.kind==="recording"?"Recording":"Record"}function _k(){const e=An(),t=!e&&(I.kind!=="idle"||be.busy),n=$.lupa.thresholdDb;return{id:"transport",title:"Transport",controls:[{type:"button",id:"play",label:Ot()?"Stop":"Play",on:Ot(),onPress:()=>void Gr()},{type:"button",id:"arm",label:th(),on:t,ariaLabel:e?de.busy?"Cancel the voice pass":"Record a voice pass: Lupa's next whole loop from the mic":t?"Cancel the take":Ee()==="master"?"Record the Master from the next bar line the music plays":"Record a take from the next bar",onPress:()=>void Op()},{type:"group",id:"mic",title:"Mic settings",collapse:"phone",controls:[{type:"slider",id:"mic-threshold",label:"Mic threshold",min:an,max:Da,step:1,value:n,valueText:Hk(n),onChange:a=>de.setThreshold(a)}]},{type:"choice",id:"bars",label:"Length (bars)",value:String($.bars),options:ro.map(a=>({value:String(a),label:`${a} bar${a===1?"":"s"}`})),onChange:a=>{$.bars=Number(a),V(),B()}},{type:"group",id:"count",title:"Count-in",collapse:"phone",summary:Vk(),controls:[...Kk(),...Gk()]}]}}function Hk(e){return`${e<0?"−":""}${Math.abs(e)} dB`}function Wi(){const e=[{value:"mic",label:"Input"},...Bs()?[{value:"computer",label:"Computer audio"}]:[],...Bp()?[{value:"master",label:"Master"}]:[]];return e.length<2?[]:[{type:"choice",id:"record-from",label:"Record from",value:Ee(),options:e,onChange:t=>Oa(t==="master"?"master":t==="computer"?"computer":"mic")}]}function jk(){const e=$.input,t=Be.map(n=>({value:n.id,label:n.label}));return e&&!Be.some(n=>n.id===e.id)&&t.push({value:e.id,label:`${e.label} (not connected)`}),[{value:"default",label:"Default input"},...t]}const Yo=()=>te?[{type:"note",id:"notice",text:te}]:[];function Wk(){return Ce?[{type:"readout",id:"computer-source",label:"From",value:Ce.label},{type:"canvas",id:"meter",label:"Level",paint:"meter",level:Math.min(1,qt)},{type:"button",id:"stop-sharing",label:"Stop sharing",on:!1,onPress:()=>{Vo(),te="",B()}},{type:"note",id:"rights-note",text:"Takes here: unknown rights."},...Yo()]:[{type:"label",id:"capture-label",text:"What to capture"},{type:"button",id:"share",label:"Pick tab or screen",on:!0,onPress:()=>void Pp()},{type:"note",id:"share-how",text:"Web page: pick its tab."},{type:"note",id:"share-how-app",text:"Another app: Entire screen."},{type:"note",id:"share-how-tick",text:"Then tick Share audio."},...Yo()]}function Uk(){return Ee()==="master"?{id:"input",title:"Input",controls:[...Wi(),{type:"note",id:"master-note",text:"Internal: no monitor, no nudge."},...Yo()]}:Ee()==="computer"?{id:"input",title:"Input",controls:[...Wi(),...Wk()]}:{id:"input",title:"Input",controls:[...Wi(),...Be.length?[{type:"select",id:"input-device",label:"Input",value:$.input?.id??"default",options:jk(),onChange:e=>void ok(e)}]:[],Me?{type:"readout",id:"source",label:Be.length?"Format":"Input",value:`${Pa===2?"Stereo":"Mono"} · ${Math.round((C?.sampleRate??48e3)/100)/10} kHz`}:{type:"button",id:"allow",label:"Allow the mic",on:!1,onPress:()=>void xt()},...Me||Be.length?[]:[{type:"note",id:"inputs-after",text:"Then choose your input."}],{type:"canvas",id:"meter",label:"Level",paint:"meter",level:Math.min(1,qt)},{type:"choice",id:"monitor",label:"Monitor",value:$.monitor?"on":"off",options:[{value:"off",label:"Monitor off"},{value:"on",label:"Monitor on"}],onChange:e=>rn(e==="on")},...qp?[{type:"note",id:"processing",text:"Voice processing is on: takes may sound squashed."}]:[],...Yo(),{type:"group",id:"input-more",title:"Timing",collapse:"phone",summary:`Round trip ${nh()} · Nudge ${ah()}`,controls:[{type:"label",id:"timing-label",text:"Timing"},...c1().controls??[]]}]}}function Vk(){const e=Z?.metronome?` · click ${$.click?"on":"off"}`:"";if(!$.countIn)return`Count-in off${e}`;const t=$.cue==="sound"?"Click":$.cue==="visual"?"Number":"Both";return`Count-in ${$.countIn} · ${t}${e}`}function nh(){return $.roundTripMs===null?`${Math.round(Ia()*1e3)} ms (estimate)`:`${$.roundTripMs} ms`}function ah(){return`${$.nudgeMs>0?"+":""}${$.nudgeMs} ms`}function Gk(){return Z?.metronome?[{type:"label",id:"click-label",text:"Click while recording"},{type:"choice",id:"click",label:"Click while recording",value:$.click?"on":"off",options:[{value:"off",label:"Off"},{value:"on",label:"On"}],onChange:e=>{$.click=e==="on",V(),xn(),B()}},{type:"note",id:"click-note",text:"Never in the take."}]:[]}function Kk(){return[{type:"label",id:"count-in-label",text:"Count-in"},{type:"choice",id:"count-in",label:"Count-in",value:String($.countIn),options:[{value:"0",label:"Off"},{value:"4",label:"4 beats"},{value:"8",label:"8 beats"}],onChange:e=>{$.countIn=Number(e)===4?4:Number(e)===8?8:0,V(),B()}},...$.countIn?[{type:"label",id:"cue-label",text:"Count-in cue"},{type:"choice",id:"cue",label:"Cue",value:$.cue,options:[{value:"sound",label:"Click"},{value:"visual",label:"Number"},{value:"both",label:"Both"}],onChange:e=>xk(e==="sound"||e==="visual"?e:"both")}]:[]]}function Yk(){return{id:"takes",title:"Takes",summary:$.takes.length?`${$.takes.length} take${$.takes.length===1?"":"s"}`:"No takes",status:jo,controls:[]}}const je=new Map,Ui=new Set;let Jc=Promise.resolve();function Xk(e){je.has(e.id)||Ui.has(e.id)||(Ui.add(e.id),Jc=Jc.then(async()=>{const t=await $t(e).catch(()=>null);Ui.delete(e.id),!(!$.takes.includes(e)&&!en.held.includes(e.id))&&(je.set(e.id,t?Mn(t):null),En())}))}let ye=null,Vi=!1;function oh(){const e=j(),t=be.phase;if(t.kind==="waiting")return"Waiting for Master…";if(t.kind==="recording"){const n=e.beatAt(ve()),a=$n();if(a!==null)return`Count-in · ${a}`;if(n<t.startBeat)return"Waiting for Master…";const o=Math.floor((n-t.startBeat)/J)+1;return`Recording · bar ${Math.min(o,t.bars)} of ${t.bars}`}if(I.kind!=="idle"){const n=e.beatAt(ve()),a=$n();if(a!==null)return`Count-in · ${a}`;if(n<I.startBeat){const i=Math.ceil((I.startBeat-n)/J);return`Armed · recording in ${i} bar${i===1?"":"s"}`}const o=Math.floor((n-I.startBeat)/J)+1;return`Recording · bar ${Math.min(o,$.bars)} of ${$.bars}`}return""}function Qk(){const e=be.phase,t=As();if(!C||!t)return;if(e.kind==="waiting"){ye??={id:-1,source:"master",bars:$.bars,builder:new qo(0)};return}if(e.kind!=="recording"||((!ye||ye.id!==e.id)&&(ye={id:e.id,source:"master",bars:e.bars,builder:new qo(e.to-e.from)}),Vi))return;const n=e.from+ye.builder.frames,a=Math.min(e.to,Math.floor(C.currentTime*C.sampleRate)-2048);if(a-n<4096)return;Vi=!0;const o=ye;t.take("master",n,a).then(i=>{i&&ye===o&&(o.builder.add(i),En())}).catch(()=>{}).finally(()=>{Vi=!1})}function Zk(){if(!(I.kind!=="idle"||be.busy))return null;const t=ye?.bars??$.bars,n=ye?.builder;return{label:oh(),count:Ms($.cue)?$n():null,source:be.busy?"master":I.kind!=="idle"?I.from:"mic",peaks:n&&n.totalFrames>0?n.peaks:null,filled:n?.filled??0,bars:Array.from({length:Math.max(0,t-1)},(a,o)=>(o+1)/t)}}function Jk(){const e=Et();for(const n of $.takes)Xk(n);const t=e.find(n=>n.instance===ue?.to)??e[0];return{takes:[...$.takes].reverse(),selected:$.selected,playing:Ot()&&ce?ce.id:null,peaks:n=>je.get(n),canSend:e.length>0,sendName:e.length===1?e[0]?.name??"Sampler":"Sampler",picker:ue&&t?{take:ue.take,receivers:e,to:t.instance,target:ue.target,name:ue.name??"",defaultName:(()=>{const n=$.takes.find(a=>a.id===ue?.take);return n?$e(n):""})(),sending:Jt}:null,sendNote:Fe,timing:n=>Ip(n),timingDone:lt?{take:lt.take,text:lt.text}:null,live:Zk(),hint:Ee()==="master"?"Record takes the Master on the next bar.":"Record takes the mic on the next bar.",tempo:Z?"the Studio tempo":`${Math.round(j().bpm)} BPM`,drop:Vn?{...Vn,next:$.nextId,bpm:Math.round(j().bpm)}:null,undoSteps:n=>Ke.count(n).undo,now:Date.now()}}const La=new gw({load:()=>tn.click(),select:e=>void Re(e),play:e=>void Xs(e),preload:e=>Mk(e),rename:Xp,openSend:e=>jp(e),pickTo:e=>{const t=Et().find(n=>n.instance===e);t&&ue&&(ue={...ue,to:t.instance,target:Hp(t)}),B()},pickTarget:e=>{ue&&(ue={...ue,target:e}),B()},pickName:e=>{ue&&(ue={...ue,name:e})},send:()=>void Ps(),cancelSend:()=>{Jt||(Jn(),B())},download:e=>void Hs(e),remove:e=>void Kp(e),setRegion:Ws,undo:e=>Us(e),redo:e=>Vs(e),setSnap:Ks,zeros:Pk,setNormalize:(e,t)=>void Gs(e,t),setShift:(e,t)=>void ri(e,t),matchTiming:dk,dismissTiming:pk,undoTiming:uk,cancelRecording:()=>ea(),openEditor:e=>void rh(e)});function En(){La.render(Jk())}let Vn=null,qn=0;function ih(e){const t=[...e.dataTransfer?.items??[]].map(a=>({kind:a.kind,type:a.type})),n=ow(t);return n==="none"?null:{kind:n,count:t.filter(a=>a.kind==="file").length}}function ci(e){e?.kind===Vn?.kind&&e?.count===Vn?.count||(Vn=e,En())}document.addEventListener("dragenter",e=>{const t=ih(e);t&&(e.preventDefault(),qn++,ci(t))});document.addEventListener("dragover",e=>{const t=ih(e);t&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=t.kind==="other"?"none":"copy"),ci(t))});document.addEventListener("dragleave",e=>{Vn&&(qn=Math.max(0,qn-1),(qn===0||!e.relatedTarget)&&(qn=0,ci(null)))});document.addEventListener("drop",e=>{const t=[...e.dataTransfer?.files??[]];if(!t.length)return;e.preventDefault(),qn=0,ci(null);const n=t.filter(Uc),a=t.filter(o=>!Uc(o));n.length?Kr(n).then(()=>{a.length&&(jo=`${jo} Not audio, so not loaded: ${a.map(o=>o.name).join(", ")}.`.trim(),B())}):Kr(t)});let H=null,Ca=0;const ut=new Rw({take:()=>{const e=H&&$.takes.find(t=>t.id===H?.id);return e&&H?{meta:e,data:H.data}:null},setRegion:(e,t,n)=>{H&&Ws(H.id,e,t,n)},history:()=>{if(!H)return null;const e=Ke.count(H.id),t=sn.get(H.id)??null;return{undo:e.undo,redo:e.redo,next:Ke.peek(H.id),words:t?.text??Jv(e.undo),moved:t?{which:t.which,at:t.at}:null}},undo:()=>{H&&Us(H.id)},redo:()=>{H&&Vs(H.id)},setSnap:e=>{H&&Ks(H.id,e)},setCrossfade:(e,t)=>{H&&Qp(H.id,e,t)},setNormalize:e=>{H&&Gs(H.id,e)},setShift:e=>{H&&ri(H.id,e)},play:()=>{H&&Xs(H.id)},playPos:()=>{const e=_s();return H&&e.id===H.id&&e.at>=0?e.at:null},timingWords:e=>`${Cs(e.shiftMs??0)}${e.tripMs?` · ${o1(e.tripMs)} round trip taken off when recorded`:""}`,close:()=>sh(),sendInfo:()=>e1(),send:e=>void n1(e),sendSnippets:e=>void a1(e),sendWords:()=>H&&Fe?.take===H.id?Fe.text:"",snippets:()=>{const e=H&&$.takes.find(t=>t.id===H?.id);return e?{slots:At(e),recalled:Mt.get(e.id)??null,queued:Rk(e.id),message:Ht?.id===e.id?Ht.text:""}:null},saveSnippet:()=>{H&&Dk(H.id)},storeSnippet:e=>{H&&Bk(H.id,e)},clearSnippet:e=>{H&&qk(H.id,e)},recallSnippet:(e,t)=>{H&&Zp(H.id,e,t)}});document.body.append(ut.el);let Dt=!1;function e1(){if(!Z?.sendAudio)return null;const e=Et()[0];if(!e)return Z.addInstrument?{name:"NYX",pads:[],next:"",add:!0,busy:Dt}:null;const t=e.targets.find(n=>!n.filled);return{name:e.brand??e.name,pads:e.targets.map(n=>({id:n.id,filled:!!n.filled,name:Mw(n.name)})),next:t?.id??"",add:!1,busy:Dt||Jt,batch:!!e.batch&&!!Z.sendAudioBatch}}async function t1(e,t=2e4){const n=performance.now()+t;for(;performance.now()<n;){const a=Et().find(o=>o.instance===e);if(a)return a;await new Promise(o=>setTimeout(o,150))}return null}async function n1(e){const t=H?.id;if(!(t===void 0||Dt||Jt||!Z?.sendAudio)){Dt=!0,ut.sendChanged();try{let n=Et()[0];if(!n){const o=Z.addInstrument?.({v:1,type:"nyx"})??null;Fe={take:t,text:"Adding a Sampler…"},ut.sendChanged();const i=o?await t1(o):null;if(!i){Fe={take:t,text:"Not sent: the Sampler didn't open in time. Try again."};return}n=i}const a=e??n.targets.find(o=>!o.filled)?.id??"";if(!a){Fe={take:t,text:`Not sent: every pad on ${n.brand??n.name} holds a sound. Choose a pad.`};return}ue={take:t,to:n.instance,target:a},Dt=!1,await Ps()}finally{Dt=!1,ut.sendChanged()}}}async function a1(e){const t=H?.id,n=$.takes.find(s=>s.id===t),a=Et()[0];if(!n||Dt||Jt||!a?.batch||!Z?.sendAudioBatch)return;const o=Fp(At(n),a.targets.map(s=>({id:s.id,filled:!!s.filled})),e);if(!o.landings.length)return;Dt=!0,ut.sendChanged();const i=a.brand??a.name;try{const s=await $t(n);if(!s){Fe={take:n.id,text:`${$e(n)} could not be read.`};return}let l;try{l=await Z.sendAudioBatch(a.instance,await $w(n,o,p=>Is(p,s)))}catch(p){l={ok:!1,reason:"error",message:p instanceof Error?p.message:String(p)}}const c=o.landings.length,d=Or(o.landings.map(p=>p.pad)),u=o.left.length?` Not sent: ${va(o.left)}.`:"";Fe={take:n.id,text:l.ok?`Sent ${c===1?"1 snippet":`${c} snippets`} to ${i} · ${d}.${u}`:l.reason==="cancelled"?"Not sent: the pads were kept.":`Not sent: ${l.message??l.reason}`}}finally{Dt=!1,ut.sendChanged(),B()}}const o1=e=>`${Number.isInteger(e)?e:e.toFixed(1)} ms`;async function rh(e){const t=$.takes.find(o=>o.id===e);if(!t)return;const n=++Ca,a=await $t(t);if(n===Ca){if(!a?.length){te=`${$e(t)}'s audio isn't in this browser.`,B();return}H={id:e,data:a,shiftMs:t.shiftMs??0},ut.open()||(H=null)}}function sh(){Ca++,ut.close(),H=null}function i1(){if(!H||!ut.isOpen)return;const e=$.takes.find(n=>n.id===H?.id);if(!e){sh();return}const t=e.shiftMs??0;if(t!==H.shiftMs){const n=H.id;H.shiftMs=t;const a=++Ca;$t(e).then(o=>{a!==Ca||!H||H.id!==n||!o?.length||(H.data=o,ut.refresh())})}ut.refresh()}const di=new Map;function lh(e,t,n){ne?.setParam(e,t,n),B()}function r1(e,t){const n="hacks-eq-graph";return di.set(n,"hack:eq:graph"),Wf(ne,e,{id:n,on:t,set:(a,o)=>lh(e,a,o),help:{graph:bt["hack:eq:graph"],low:bt["hack:eq:node:low"],lowmid:bt["hack:eq:node:lowmid"],mid:bt["hack:eq:node:mid"],highmid:bt["hack:eq:node:highmid"],high:bt["hack:eq:node:high"]}})}function ed(e,t,n){const a=Number(ne?.getParam(t,n.key)??n.default),o=`hacks-${t}-${n.key}`;di.set(o,`hack:${e}:${n.key}`);const i=s=>lh(t,n.key,s);return n.options?{type:"select",id:o,label:n.label,value:String(a),options:n.options.map(s=>({value:String(s.value),label:s.label})),onChange:s=>i(Number(s))}:{type:"slider",id:o,label:n.label,min:n.min,max:n.max,step:n.step??.001,taper:_m(n),value:a,valueText:bd(n,a,j().bpm),onChange:i}}function s1(e){const t=ne?.getChain().find(n=>n.type===e)?.id??e;return ne?ne.getParam(t,"bypass")===!1:!1}function td(e,t){const n=ne?.getChain().find(s=>s.type===e)?.id??e,a=De(e),o=a?.dials??[],i=s=>!!a?.fold||!!s.more;return di.set(`hacks-${e}`,`hack:${e}`),{type:"fx",id:`hacks-${e}`,title:a?.label??e,depth:t,on:ne?ne.getParam(n,"bypass")===!1:!1,onToggle:s=>{ne?.setParam(n,"bypass",!s),B()},controls:[...e==="eq"?[r1(n,ne?ne.getParam(n,"bypass")===!1:!1)]:[],...o.filter(s=>!i(s)).map(s=>ed(e,n,s))],more:o.filter(s=>i(s)).map(s=>ed(e,n,s)),...a?.fold?{moreLabel:a.fold}:{},maxHelp:bt["hack:max"],meter:Sd(ne,n)??void 0,meterHelp:bt["hack:meter"]}}function l1(){return{id:"hacks",title:"Hacks",controls:[{type:"group",id:"hacks-cards",title:"EQ & Compressor",collapse:"phone",summary:fn.map(e=>`${De(e)?.label??e} ${s1(e)?"on":"off"}`).join(" · "),controls:[td("eq",1),td("compressor",2)]}]}}function c1(){return{id:"timing",title:"Timing",controls:[{type:"readout",id:"roundtrip",label:"Round trip",value:nh()},{type:"button",id:"calibrate",label:Wn?"Listening…":"Calibrate",on:Wn,onPress:()=>void Sk()},{type:"slider",id:"nudge",label:"Nudge",min:-10,max:10,step:.5,value:$.nudgeMs,valueText:ah(),onChange:e=>{$.nudgeMs=e,V(),B()}}]}}const d1="http://www.w3.org/2000/svg",Nn=(e,t)=>{const n=document.createElementNS(d1,e);for(const[a,o]of Object.entries(t))n.setAttribute(a,o);return n},Xr=K("div",{class:"lucy-vp","data-lucy":"vp"}),ch=K("span",{class:"lucy-meter-fill"}),Js=K("span",{class:"lucy-meter-mark","aria-hidden":"true"}),Le=K("div",{class:"lucy-meter",role:"meter","aria-label":"Mic level","aria-valuemin":String(an),"aria-valuemax":String(Da),"data-lucy":"meter"},ch,Js),dh=K("span",{class:"nc-label"},"Mic"),u1=K("div",{class:"lucy-mic"},dh,Le),el=K("div",{class:"lucy-vp-body"});Xr.append(u1,el);W("mic-meter",dh,Le);W("mic-mark",Js);let Qr=Number.NEGATIVE_INFINITY;const nd=1500,ad=e=>Math.max(0,Math.min(1,(e-an)/(Da-an)));Le.addEventListener("pointerdown",e=>{const t=o=>{const i=Le.getBoundingClientRect();if(i.width<=0)return;const s=Math.max(0,Math.min(1,(o-i.left)/i.width));de.setThreshold(an+s*(Da-an))};Le.setPointerCapture?.(e.pointerId),Le.dataset.drag="",t(e.clientX);const n=o=>t(o.clientX),a=()=>{delete Le.dataset.drag,Le.removeEventListener("pointermove",n),Le.removeEventListener("pointerup",a),Le.removeEventListener("pointercancel",a)};Le.addEventListener("pointermove",n),Le.addEventListener("pointerup",a),Le.addEventListener("pointercancel",a)});function p1(){const e=Ee()==="mic"?!!Me:Ee()==="computer"?!!Ce:!1,t=co($.lupa.thresholdDb),n=qt>0?20*Math.log10(qt):-120,a=e&&qt>=t;a&&(Qr=performance.now()),ch.style.width=`${e?ad(n)*100:0}%`,Js.style.left=`${ad($.lupa.thresholdDb)*100}%`,Le.toggleAttribute("data-loud",a),Le.toggleAttribute("data-off",!e),Le.setAttribute("aria-valuenow",String(Math.max(an,Math.round(n)))),Le.setAttribute("aria-valuetext",e?`${Math.round(n)} dB`:"Off")}function h1(){const e=Ee();return e==="master"?{text:"Recording the Master: no mic.",warn:!1,allow:!1}:e==="computer"?Ce?performance.now()-Qr<nd?{text:"Computer audio on · loud enough",warn:!1,allow:!1}:{text:"Computer audio on · quiet",warn:!1,allow:!1}:{text:"Choose a tab or screen to record.",warn:!1,allow:!1}:Me?performance.now()-Qr<nd?{text:"Mic on · loud enough",warn:!1,allow:!1}:{text:"Mic on · too quiet — sing louder or lower the threshold",warn:!0,allow:!1}:{text:"Allow the mic to record.",warn:!1,allow:!0}}function oa(e,t,n={}){const s=Nn("svg",{viewBox:"0 0 400 40",preserveAspectRatio:"none","aria-hidden":"true"});s.append(Nn("line",{class:"base",x1:"0",x2:String(400),y1:String(20),y2:String(20)}));for(let d=1;d<e;d++){const u=String(d*400/e);s.append(Nn("line",{class:"bar",x1:u,x2:u,y1:"0",y2:String(40)}))}if(t.length>1){const d=Math.min(1,t.length/128),u=t.map((m,g)=>{const b=g/Math.max(1,t.length-1)*d*400,h=n.quiet?.6:Math.max(.6,m*(40/2-3));return[b,h]}),p=u.map(([m,g])=>`${m.toFixed(1)},${(20-g).toFixed(1)}`),f=[...u].reverse().map(([m,g])=>`${m.toFixed(1)},${(20+g).toFixed(1)}`);s.append(Nn("path",{class:"wave",d:`M${p.join(" L")} L${f.join(" L")} Z`}))}if(n.kept!==void 0&&n.kept<1){const d=String(n.kept*400);s.append(Nn("line",{class:"cut",x1:d,x2:d,y1:"0",y2:String(40)}))}const l=Nn("line",{class:"head",x1:"0",x2:"0",y1:"0",y2:String(40)});l.setAttribute("visibility",n.head===null||n.head===void 0?"hidden":"visible"),n.head!==null&&n.head!==void 0&&(l.setAttribute("x1",String(n.head*400)),l.setAttribute("x2",String(n.head*400))),s.append(l);const c=K("div",{class:"lucy-strip","data-lucy":"strip"});return n.quiet&&(c.dataset.quiet=""),c.append(s),n.start&&c.append(K("span",{class:"lucy-dot lucy-strip-start","data-hollow":""})),c}const ia=e=>K("div",{class:"lucy-bars",style:`--lucy-bars:${e}`,"aria-hidden":"true"},...Array.from({length:e},(t,n)=>K("span",{},String(n+1)))),ra=(e=!1)=>K("span",{class:"lucy-dot","aria-hidden":"true",...e?{"data-hollow":""}:{}}),Ve=(e,...t)=>K("p",{class:"lucy-line",...e},...t),gt=e=>K("span",{class:"lucy-sub"},e),sa=(...e)=>K("p",{class:"lucy-help"},...e),uh=(e,t,n)=>{const a=K("button",{type:"button",class:"lucy-link","data-lucy":t},e);return a.addEventListener("click",n),a},ph=()=>kn()?j().beatAt(ve()):null;function hh(e){if(e.kind!=="recording")return null;const t=ph();return t===null?null:Math.max(0,Math.min(1,(t-e.beat)/e.lengthBeats))}const f1=e=>{const t=Math.max(1,Math.ceil(e/4-1e-6));return t===1?"bar 1":`bars 1–${t}`};function m1(){const e=de.voice,t=de.jammingNow(),n=[];if(!An()&&(I.kind!=="idle"||be.busy)){const o=$n(),s=j().beatAt(ve()),l=be.phase;if(o!==null)return n.push(Ve({"data-lucy":"count"},K("span",{class:"lucy-big"},String(o)),gt(`Count-in · then ${$.bars} bar${$.bars===1?"":"s"}`))),{key:`count|${o}`,nodes:n};if(l.kind==="waiting"||l.kind==="recording"&&s<l.startBeat)return n.push(Ve({"data-lucy":"take-line"},ra(!0),"Waiting for the Master")),{key:"master-wait",nodes:n};if(l.kind==="recording"){const c=Math.min(l.bars,Math.floor((s-l.startBeat)/4)+1);return n.push(Ve({"data-lucy":"take-line"},ra(),"Recording the Master",gt(`· bar ${c} of ${l.bars}`))),{key:`master|${c}`,nodes:n}}if(I.kind!=="idle"&&s<I.startBeat){const c=Math.ceil((I.startBeat-s)/4);return n.push(Ve({"data-lucy":"take-line"},ra(!0),"Armed",gt(`· recording in ${c} bar${c===1?"":"s"}`))),{key:`armed|${c}`,nodes:n}}if(I.kind!=="idle"){const c=Math.min($.bars,Math.floor((s-I.startBeat)/4)+1);return n.push(Ve({"data-lucy":"take-line"},ra(),"Recording a take",gt(`· bar ${c} of ${$.bars}`))),{key:`rec|${c}`,nodes:n}}}const a=o=>Math.max(1,Math.round(o/4));switch(e.kind){case"idle":return t&&n.push(sa("Lupa is playing · records the next loop as a pass")),{key:`idle|${t}`,nodes:n};case"asking":return n.push(Ve({"data-lucy":"voice-line"},gt("Asking Lupa for its next loop…"))),{key:"asking",nodes:n};case"armed":{const o=ph(),i=o===null?null:Math.max(1,Math.ceil(e.beat-o-1e-9)),s=o===null?null:de.loopAt(o),l=e.started||!s?i!==null&&o!==null&&o>=e.beat-4?`Lupa is starting: count-in beat ${Math.min(4,Math.max(1,5-i))} of 4.`:"Lupa is starting.":`Lupa is on bar ${s.bar} of ${s.bars}, beat ${s.beat}. Records from bar 1.`;return n.push(K("div",{class:"lucy-big","data-lucy":"starts-in"},i===null?"Starts soon…":`Starts in ${i}…`),Ve({},gt(l)),oa(a(e.lengthBeats),[],{start:!0}),ia(a(e.lengthBeats))),{key:`armed|${i}|${l}`,nodes:n}}case"recording":{const o=a(e.lengthBeats),i=hh(e)??0,s=Math.min(o,Math.floor(i*o)+1);return n.push(Ve({"data-lucy":"voice-line"},ra(),`Recording voice pass ${e.pass}`,gt(`· bar ${s} of ${o}`)),oa(o,e.peaks,{head:i}),ia(o),sa("Lupa records this one loop, then goes back to Play by itself. Cancel throws this loop away.")),{key:`rec|${s}|${e.peaks.length}`,nodes:n}}case"saving":{const o=a(e.lengthBeats);return n.push(Ve({"data-lucy":"voice-line"},gt(`Keeping voice pass ${e.pass}…`)),oa(o,e.peaks),ia(o)),{key:`saving|${e.peaks.length}`,nodes:n}}case"added":{const o=a(e.lengthBeats),i=e.keptBeats<e.lengthBeats-.001;return n.push(Ve({"data-lucy":"voice-line","data-done":""},K("span",{"aria-hidden":"true"},"✓"),`Voice pass ${e.pass} added`,gt(i?`(${f1(e.keptBeats)}, the jam stopped)`:t?"· Lupa is back in Play":"")),oa(o,e.peaks,{kept:e.keptBeats/e.lengthBeats}),ia(o),sa(uh("Undo","undo",()=>de.undo())," removes it from Lupa.")),{key:`added|${e.pass}|${i}|${t}`,nodes:n}}case"quiet":{const o=a(e.lengthBeats);return n.push(Ve({"data-lucy":"voice-line","data-warn":""},"Too quiet: this loop was not kept"),oa(o,e.peaks,{quiet:!0}),ia(o),sa("The mic never reached the mark. Sing closer or louder, or drag the mark left, then press Record another.")),{key:`quiet|${t}`,nodes:n}}case"undone":return n.push(Ve({"data-lucy":"voice-line"},gt(`Voice pass ${e.pass} is out of Lupa.`))),t&&n.push(sa("Lupa is playing · records the next loop as a pass")),{key:`undone|${t}`,nodes:n};case"failed":return n.push(Ve({"data-lucy":"voice-line","data-warn":""},e.text)),{key:`failed|${e.text}`,nodes:n}}}let od="",id=Number.NEGATIVE_INFINITY;function tl(e=!0){p1();const t=performance.now();(e||t-id>=100)&&(id=t,g1()),b1()}function g1(){const e=h1(),{key:t,nodes:n}=m1(),a=`${e.text}|${e.allow}|${t}`;if(a!==od){od=a;const o=K("p",{class:"lucy-status",role:"status","data-lucy":"mic-status"},e.text);e.warn&&(o.dataset.warn=""),e.allow&&o.append(" ",uh("Allow the mic","allow-mic",()=>void xt())),el.replaceChildren(o,...n)}}function b1(){const e=hh(de.voice);if(e!==null){const t=el.querySelector(".lucy-strip .head");if(t){const n=String(e*400);t.setAttribute("x1",n),t.setAttribute("x2",n)}}}function y1(e){const t=e?.querySelector('[data-nc-id="arm"]');if(!t||!e)return;let n=t;for(;n.parentElement&&n.parentElement!==e&&!n.parentElement.matches(".nc-module-body, .nc-section, [role=group]");)n=n.parentElement;n.nextElementSibling!==Xr&&n.after(Xr);const a=t.matches("button")?t:t.querySelector("button");if(a){const o=An()?de.busy?"stop":"rec":"";(a.getAttribute("data-lucy-mark")??"")!==o&&(o?a.setAttribute("data-lucy-mark",o):a.removeAttribute("data-lucy-mark"));const i=a.textContent??"";a.getAttribute("data-lucy-words")!==i&&(a.hasAttribute("data-lucy-words")&&(a.removeAttribute("data-lucy-fade"),a.offsetWidth,a.setAttribute("data-lucy-fade","")),a.setAttribute("data-lucy-words",i))}}function fh(e,t){if(e.update(t),t.id==="takes"){const a=e.el.querySelector(".nc-module-body");a&&La.el.parentElement!==a&&a.append(La.el)}const n=[...t.controls??[],...(t.sections??[]).flatMap(a=>a.controls)];X0(e.el,t.id,n,a=>di.get(a)??a),t.id==="transport"&&(y1(e.el.querySelector(".nc-module-body")),tl())}const nl=[_k,Uk,Yk,l1].map(e=>({def:e,handle:b0(e())}));y0(Zs,nl.map(e=>e.handle),"adjacent");Zs.dataset.lucyLayout="";B();function B(){for(const e of nl)fh(e.handle,e.def());En(),i1(),v1()}function v1(){const e=document.querySelector('[data-nc-id="hacks-compressor"]');if(!e)return;const t=ne?.getChain().find(a=>a.type==="compressor")?.id??"compressor",n=C0(e,{source:Sd(ne,t),color:"var(--nc-ui-instrument-lucy)",threshold:()=>{const a=ne?.getParam(t,"threshold_db");return typeof a=="number"?a:null},on:()=>ne?ne.getParam(t,"bypass")===!1:!1});W("comp-gauge",n)}function w1(){const e=nl[1];e&&fh(e.handle,e.def()),tl(!1)}let rd="";const k1=document.title;let sd="",ld=0;const x1=matchMedia("(prefers-reduced-motion: reduce)");let cd="",dd=0,ud=!1;function mh(e){de.tick();const t=An();if(t!==ud&&(ud=t,B()),tl(!1),e-dd>1e3){dd=e;const d=JSON.stringify(Et().map(u=>[u.instance,u.name,u.targets.map(p=>p.name)]));d!==cd&&(cd=d,B())}if(I.kind!=="idle"){const d=j();I.kind==="armed"&&d.beatAt(ve())>=I.startBeat&&(I={...I,kind:"recording"})}const n=Ms($.cue)?$n():null,a=G0(k1,n);document.title!==a&&(document.title=a);const o=Ik(),i=oh();(o!==rd||i!==sd)&&(rd=o,sd=i,B()),be.busy&&Qk(),e-ld>3e4&&(ld=e,En());const s=_s(),l=s.id===null?void 0:$.takes.find(d=>d.id===s.id);let c=s.at;if(x1.matches&&l&&c>=0){const d=l.frames/l.sampleRate/pt(l.bpm);c=Math.floor(c*d)/d}La.setPlayhead(Ot()?s.id:null,c),requestAnimationFrame(mh)}requestAnimationFrame(mh);ak.start();if(Z)qe().then(()=>Re($.selected)),Z.providePreset?.({format:Ns,version:_o,get:()=>Wv($),set:Lk});else{const e=()=>{qe().then(()=>Re($.selected))};document.addEventListener("pointerdown",e,{once:!0,capture:!0}),document.addEventListener("keydown",e,{once:!0,capture:!0})}window.__lucy={state:$,clock:It,get playing(){return me&&{id:me.id,when:me.when,start:me.start,length:me.length,rate:me.rate,drone:!!ie?.drone,loopFrames:ie&&ie.node.buffer!==ce?.audio?ie.node.buffer?.length??null:null}},get snippetQueue(){return ke&&{id:ke.id,slot:ke.slot,when:ke.when}},lupa:de,get recordLabel(){return th()},get voiceMode(){return An()},get ctx(){return C},get phase(){return I},get master(){return be.phase},get count(){return ct&&{id:ct.id,times:ct.times,badge:ct.badge}},pressRecord:()=>Op(),setSource:Oa,get inputs(){return Be},get inputDeviceId(){return mn},get computer(){return Ce&&{label:Ce.label,channels:Ce.channels}},get notice(){return te},shareComputer:Pp,stopComputer:Vo,receivers:Et,openSend:jp,cards:La,trash:en,playheadAt:_s,heardNow:Up,beatAtContext:e=>j().beatAt(e-(Un?.offset??0)),get playStart(){return me?.when??null},get out(){return st},get peaks(){return je},get live(){return ye},removeTake:Kp,rename:Xp,setRegion:Ws,undoSteps:e=>Ke.count(e),undoRegion:Us,redoRegion:Vs,setSnap:Ks,setCrossfade:Qp,setNormalize:Gs,get playGain(){return ie?ie.gain.gain.value:null},playTake:Xs,download:Hs,get sendPick(){return ue},set sendPick(e){ue=e,B()},sendTake:Ps,get lastHeard(){return Ur},heard:async e=>{const t=$.takes.find(a=>a.id===e),n=t?await $t(t):null;return t&&n?Is(t,n):null},get sendNote(){return Fe},get level(){return qt},get fx(){return ne},roundTrip:Ia,toContext:ht,takeAudio:e=>{const t=$.takes.find(n=>n.id===e);return t?He.load(t):null},takePlayed:e=>{const t=$.takes.find(n=>n.id===e);return t?$t(t):null},repaint:()=>B(),openEditor:e=>rh(e),testTake:async(e=1)=>{if(!await qe()||!C)return null;const t=$.nextId++,n=C.sampleRate,a=Math.round(e*J*60/j().bpm*n),o=new Float32Array(a);for(let l=0;l<a;l++)o[l]=.3*Math.sin(2*Math.PI*220*l/n);const i=[o],s={id:t,bars:e,bpm:j().bpm,sampleRate:n,channels:1,frames:a,created:new Date().toISOString(),saved:!1,source:"mic",normalize:{on:!0,gainDb:Rt(i,n)}};return je.set(t,Mn(i)),s.print=kt(i),s.saved=await He.save(t,i),$.takes.push(s),$.selected=t,V(),await Re(t),t},async testInput(e,t=1){if(!await qe()||!C||!ge||!on)return;const n=e(C);n.connect(ge),n.connect(on),Me=n,Pa=t,B()}};
