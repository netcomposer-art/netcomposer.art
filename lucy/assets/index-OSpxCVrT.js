(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))a(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&a(s)}).observe(document,{childList:!0,subtree:!0});function n(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function a(i){if(i.ep)return;i.ep=!0;const o=n(i);fetch(i.href,o)}})();const bn=1e-9;function Pp(e,t,n,a=120){return Number.isFinite(e)?Math.min(n,Math.max(t,e)):Math.min(n,Math.max(t,a))}class zr{minBpm;maxBpm;maxPoints;segs;constructor(t={}){this.minBpm=t.minBpm??1,this.maxBpm=t.maxBpm??999,this.maxPoints=Math.max(2,t.maxPoints??4096);const n=t.anchor??{beat:0,time:0};this.segs=[{beat:n.beat,time:n.time,bpm:this.clamp(t.bpm??120)}]}get anchor(){return{beat:this.segs[0].beat,time:this.segs[0].time}}get points(){return this.segs.map(t=>({beat:t.beat,bpm:t.bpm}))}get bpm(){return this.segs[this.segs.length-1].bpm}clamp(t){return Pp(t,this.minBpm,this.maxBpm,this.segs?.[this.segs.length-1]?.bpm??120)}reset(t,n){const a=n.filter(s=>Number.isFinite(s.beat)&&Number.isFinite(s.bpm)).slice().sort((s,l)=>s.beat-l.beat);let i=a.length?a[0].bpm:this.bpm;for(const s of a)s.beat<=t.beat+bn&&(i=s.bpm);const o=[{beat:t.beat,time:t.time,bpm:this.clamp(i)}];for(const s of a){if(s.beat<=t.beat+bn)continue;const l=this.clamp(s.bpm);l!==o[o.length-1].bpm&&o.push({beat:s.beat,time:0,bpm:l})}this.segs=o,this.recompute(1)}restart(t,n=this.bpm){this.segs=[{beat:t.beat,time:t.time,bpm:this.clamp(n)}]}setTempoAt(t,n){if(t=this.clamp(t),!Number.isFinite(n)||n<=this.segs[0].beat+bn){this.segs=[{...this.segs[0],bpm:t}];return}for(;this.segs.length>1&&this.segs[this.segs.length-1].beat>=n-bn;)this.segs.pop();this.segs[this.segs.length-1].bpm!==t&&(this.segs.push({beat:n,time:0,bpm:t}),this.recompute(this.segs.length-1),this.segs.length>this.maxPoints&&this.prune(this.segs[this.segs.length-this.maxPoints].beat))}rampTempo(t,n,a,i=.25){const o=this.bpmAt(n);if(!(a>0)||!(i>0)){this.setTempoAt(t,n);return}const s=Math.max(1,Math.round(a/i));this.setTempoAt(o,n);for(let l=1;l<=s;l++)this.setTempoAt(o+(t-o)*l/s,n+a*(l-1)/s)}prune(t){let n=0;for(let a=1;a<this.segs.length;a++)this.segs[a].beat<=t&&(n=a);n>0&&(this.segs=this.segs.slice(n))}bpmAt(t){return this.segAtBeat(t).bpm}timeAt(t){const n=this.segAtBeat(t);return n.time+(t-n.beat)*60/n.bpm}beatAt(t){const n=this.segAtTime(t);return n.beat+(t-n.time)*n.bpm/60}clone(){const t=new zr({minBpm:this.minBpm,maxBpm:this.maxBpm,maxPoints:this.maxPoints});return t.segs=this.segs.map(n=>({...n})),t}shift(t){this.segs[0].time+=t,this.recompute(1)}recompute(t){for(let n=Math.max(1,t);n<this.segs.length;n++){const a=this.segs[n-1];this.segs[n].time=a.time+(this.segs[n].beat-a.beat)*60/a.bpm}}segAtBeat(t){const n=this.segs;for(let a=n.length-1;a>0;a--)if(n[a].beat<=t+bn)return n[a];return n[0]}segAtTime(t){const n=this.segs;for(let a=n.length-1;a>0;a--)if(n[a].time<=t+bn)return n[a];return n[0]}}const Op=Object.freeze({beatsPerBar:4,beatUnit:4}),Ln=1e-9;function _p(e){return Math.floor(e+Ln)}function Hc(e,t,n=!1){if(!(t>0))return e;const i=Math.ceil(e/t-Ln)*t;return n&&i<=e+Ln?i+t:i}class jp{tempo;meter;startTime=null;stopTime=null;stoppedBeat=0;constructor(t={}){this.tempo=new zr({bpm:t.bpm,minBpm:t.minBpm,maxBpm:t.maxBpm}),this.meter={...t.meter??Op}}get bpm(){return this.tempo.bpm}get running(){return this.startTime!==null&&this.stopTime===null}isPlayingAt(t){return this.startTime!==null&&t>=this.startTime-Ln&&(this.stopTime===null||t<this.stopTime-Ln)}start(t){const n=t.beat??0;this.tempo.restart({beat:n,time:t.at},t.bpm??this.tempo.bpm),this.startTime=t.at,this.stopTime=null,this.stoppedBeat=n}stop(t){if(this.startTime===null)return;const n=Math.max(t.at,this.startTime);this.stoppedBeat=this.tempo.beatAt(n),this.stopTime=n}reset(t=0){this.startTime=null,this.stopTime=null,this.stoppedBeat=t}setTempo(t,n){if(!this.running||n===void 0){const a=this.tempo.anchor;return this.tempo.setTempoAt(t,a.beat),a.beat}return this.tempo.setTempoAt(t,n),n}beatAt(t){return this.startTime===null?this.stoppedBeat:this.stopTime!==null&&t>=this.stopTime-Ln?this.stoppedBeat:this.tempo.beatAt(t)}timeAt(t){return this.tempo.timeAt(t)}position(t){const n=Math.max(1,this.meter.beatsPerBar),a=_p(t/n),i=Math.max(0,t-a*n);return{beat:t,bar:a,beatInBar:i,barPhase:i/n}}nextBar(t,n=!1){return Hc(t,Math.max(1,this.meter.beatsPerBar),n)}get anchor(){return this.tempo.anchor}get tempoPoints(){return this.tempo.points}}const Wc="nc-clock/snapshot",Uc=1;function Hp(e,t="local"){return{format:Wc,version:Uc,timebase:t,anchor:e.tempo.anchor,tempo:e.tempo.points,meter:{...e.meter},playing:e.running,startTime:e.startTime,stopTime:e.stopTime,stoppedBeat:e.stoppedBeat}}function Wp(e,t){const n=Up(t);e.tempo.reset(n.anchor,n.tempo),e.meter={...n.meter},e.startTime=n.startTime,e.stopTime=n.stopTime,e.stoppedBeat=n.stoppedBeat}const mt=e=>typeof e=="number"&&Number.isFinite(e),Bs=e=>e===null||mt(e);function Up(e){const t=e,n=a=>{throw new TypeError(`Invalid nc-clock snapshot: ${a}`)};return(!t||typeof t!="object")&&n("not an object"),t.format!==Wc&&n("format"),(!mt(t.version)||Math.floor(t.version)!==Uc)&&n(`unsupported version ${String(t.version)}`),(!t.anchor||!mt(t.anchor.beat)||!mt(t.anchor.time))&&n("anchor"),(!Array.isArray(t.tempo)||!t.tempo.length||!t.tempo.every(a=>a&&mt(a.beat)&&mt(a.bpm)&&a.bpm>0))&&n("tempo"),(!t.meter||!mt(t.meter.beatsPerBar)||t.meter.beatsPerBar<1||!mt(t.meter.beatUnit))&&n("meter"),(!Bs(t.startTime)||!Bs(t.stopTime)||!mt(t.stoppedBeat))&&n("transport times"),t}class Vp{transport;timebase;authority=null;listeners=new Set;constructor(t={}){this.transport=new jp(t),this.timebase=t.timebase??"local"}get external(){return this.authority!==null}setAuthority(t){this.authority=t}onChange(t){return this.listeners.add(t),()=>{this.listeners.delete(t)}}subscribe(t){const n=this.onChange(t);return t({kind:"snapshot",snapshot:this.toSnapshot(),replay:!0}),n}play(t){return this.authority?(this.authority.requestStart(t),!1):(this.commitStart(t.at,t.beat??0,t.bpm),!0)}stop(t){return this.authority?(this.authority.requestStop(t),!1):(this.commitStop(t.at,t.all??!1),!0)}setTempo(t){return this.authority?(this.authority.requestTempo(t),!1):(this.commitTempo(t.bpm,t.atBeat),!0)}setMeter(t){this.transport.meter={...t}}commitStart(t,n=0,a){this.transport.start({at:t,beat:n,bpm:a}),this.emit({kind:"start",at:t,beat:n})}commitStop(t,n=!1){this.transport.stop({at:t}),this.emit({kind:"stop",at:t,all:n})}commitTempo(t,n){const a=this.transport.setTempo(t,n);this.emit({kind:"tempo",atBeat:a,bpm:this.transport.tempo.bpmAt(a)})}applySnapshot(t){Wp(this.transport,t),this.emit({kind:"snapshot",snapshot:t})}toSnapshot(){return Hp(this.transport,this.timebase)}emit(t){for(const n of[...this.listeners])n(t)}}const Gp="nc-sync/1",Kp=1,Yp="nc-sync",Xp="nc-sync-leader",Qp=0,Ua=.5,Va=.75;function Vc(e){return typeof e=="number"&&Number.isFinite(e)&&e>=Ua&&e<=Va?e:null}const Qi=Object.freeze({tempoRange:[20,300],tempoRamps:!1,swing:!1,meter:!1,prefersLeader:!1,canLead:!0,sampleAccurate:!1}),Vn=e=>typeof e=="number"&&Number.isFinite(e),za=e=>typeof e=="string"&&e.length>0;function Zp(e){const t=e;if(!t||typeof t!="object"||typeof t.proto!="string"||!t.proto.startsWith("nc-sync/")||parseInt(t.proto.slice(8),10)!==Kp||!za(t.type)||!za(t.from)||!Vn(t.term)||!Vn(t.seq)||!Vn(t.sentAt))return null;switch(t.type){case"hello":return za(t.app)&&typeof t.capabilities=="object"&&t.capabilities?t:null;case"bye":return t;case"heartbeat":return t;case"state":return t.clock&&typeof t.clock=="object"?t:null;case"transport":return t.action==="start"||t.action==="stop"?t:null;case"tempo":return Vn(t.bpm)&&t.bpm>0?t:null;case"swing":return Vc(t.swing)!==null?t:null;case"snapshot":return(t.op==="recall"||t.op==="stopSequence"||t.op==="store")&&Vn(t.slot)?t:null;case"ping":case"pong":return za(t.id)?t:null;case"notes":return Array.isArray(t.notes)?t:null;default:return null}}function Jp(e,t,n,a,i){return{proto:Gp,from:t,term:n,seq:a,sentAt:i,...e}}function he(){return(performance.timeOrigin+performance.now())/1e3}const Zi=.003,eh=3,Ji=.002+1e-6,th=.01,Rs=500;class Is{ctx;keep;intervalMs;latencyIntervalMs;timeOrigin;perfNow;offsets=[];settled=!1;lastReal=!1;timer=null;warmIntervalMs;warmTimer=null;lastLatencyRead=-1/0;latency=null;onSink=()=>{this.held=null,this.offsets.length=0,this.settled=!1,this.revertUntil=-1/0,this.clearPending(),this.waitSince=null,this.readLatency(!0),this.sample(),this.warm()};pausedCtx=null;pausedWall=0;onState=()=>{const t=this.ctx;if(t.state!=="running"){this.clearPending(),this.coolDown(),this.pausedCtx===null&&(this.pausedCtx=t.currentTime,this.pausedWall=this.perfNow());return}if(this.pausedCtx===null){this.warm();return}const n=t.currentTime-this.pausedCtx-(this.perfNow()-this.pausedWall)/1e3;this.pausedCtx=null,Math.abs(n)<=(this.stepThreshold>0?th:0)?this.warm():this.onSink()};waitSince=null;lastStampC=-1;lastStampP=-1;stampSince=0;stepThreshold;stepConfirmations;stepCheckMs;stepTimer=null;pendingStep=null;pendingCount=0;pendingBack=!1;stepConfirmMs;confirmTimer=null;pendingStamp=0;stepCount=0;revertCount=0;stepRevert;preStep=[];preStepBase=0;preStepCount=0;revertUntil=-1/0;scratch=[];stepListeners=new Set;holdWhile;held=null;userOffsetMs;constructor(t,n={}){this.ctx=t,this.keep=Math.max(1,n.samples??9),this.intervalMs=n.intervalMs??250,this.warmIntervalMs=Math.max(0,n.warmIntervalMs??5),this.latencyIntervalMs=n.latencyIntervalMs??5e3,this.userOffsetMs=n.userOffsetMs??0,this.timeOrigin=n.timeOrigin??performance.timeOrigin,this.perfNow=n.perfNow??(()=>performance.now()),this.stepThreshold=Math.max(0,n.stepThresholdMs??2)/1e3,this.stepConfirmations=Math.max(1,n.stepConfirmations??3),this.stepCheckMs=n.stepCheckMs??50,this.stepConfirmMs=Math.max(0,n.stepConfirmMs??10),this.stepRevert=Math.max(0,n.stepRevertMs??200)/1e3,this.holdWhile=n.hold??null}heldBase(){return!this.holdWhile||!this.holdWhile()?(this.held=null,null):(this.held===null&&this.settled&&this.offsets.length&&(this.held=this.median()),this.held)}get holding(){return this.heldBase()!==null}get reanchors(){return this.stepCount}get reverts(){return this.revertCount}onStep(t){return this.stepListeners.add(t),()=>{this.stepListeners.delete(t)}}checkStep(){if(this.stepThreshold===0||this.ctx.state!=="running"||!this.settled)return!1;const t=typeof this.ctx.getOutputTimestamp=="function"?this.ctx.getOutputTimestamp():null,n=t?.contextTime??0,a=t?.performanceTime??0;if(!(n>=Zi&&a>0)||!Number.isFinite(n)||!Number.isFinite(a))return!1;const i=n-(this.timeOrigin+a)/1e3,o=this.median(),s=i-o,l=Math.abs(i-this.preStepBase),c=this.ctx.currentTime<=this.revertUntil&&l<=this.stepThreshold&&l<Math.abs(s);return!c&&Math.abs(s)<=this.stepThreshold?(this.clearPending(),!1):this.pendingStep!==null&&c===this.pendingBack&&(c||Math.abs(s-this.pendingStep)<this.stepThreshold/2)?n===this.pendingStamp?(this.followUp(),!1):(this.pendingStamp=n,++this.pendingCount<this.stepConfirmations?(this.followUp(),!1):(this.clearPending(),this.reanchor(i,o,c))):(this.pendingStep=s,this.pendingBack=c,this.pendingCount=1,this.pendingStamp=n,this.stepConfirmations===1?this.checkStep():(this.followUp(),!1))}reanchor(t,n,a){const i=this.heldBase()!==null,o=this.ctx.currentTime,s=o<=this.revertUntil;let l;if(a&&s){const c=this.offsets,d=this.preStep;c.length=0;for(let u=0;u<d.length;u++)c.push(d[u]);this.stepCount=this.preStepCount,this.revertCount++,this.revertUntil=-1/0,l={stepSeconds:this.preStepBase-n,confirmedAt:o,reanchors:this.stepCount,revert:!0}}else{if(Math.abs(t-n)<=this.stepThreshold)return!1;if(!s){const u=this.offsets,p=this.preStep;p.length=0;for(let f=0;f<u.length;f++)p.push(u[f]);this.preStepBase=n,this.preStepCount=this.stepCount,this.revertUntil=this.stepRevert>0?o+this.stepRevert:-1/0}const c=this.offsets,d=t-n;for(let u=0;u<c.length;u++)c[u]+=d;this.stepCount++,l={stepSeconds:t-n,confirmedAt:o,reanchors:this.stepCount,revert:!1}}if(!i)for(const c of[...this.stepListeners])c(l);return!0}median(){const t=this.offsets,n=this.scratch,a=t.length;n.length=a;for(let o=0;o<a;o++){const s=t[o];let l=o-1;for(;l>=0&&n[l]>s;)n[l+1]=n[l],l--;n[l+1]=s}const i=a>>1;return a%2?n[i]:(n[i-1]+n[i])/2}followUp(){!this.stepTimer||this.stepConfirmMs===0||this.confirmTimer||(this.confirmTimer=setTimeout(()=>{this.confirmTimer=null,this.checkStep()},this.stepConfirmMs))}clearPending(){this.pendingStep=null,this.pendingBack=!1,this.pendingCount=0,this.pendingStamp=0,this.confirmTimer&&clearTimeout(this.confirmTimer),this.confirmTimer=null}sharedNow(){return(this.timeOrigin+this.perfNow())/1e3}sample(){const t=this.ctx;if(t.state!=="running")return!1;this.heldBase(),this.readLatency(!1);let n=null,a=!1;const i=typeof t.getOutputTimestamp=="function"?t.getOutputTimestamp():null;if(i&&Number.isFinite(i.contextTime)&&Number.isFinite(i.performanceTime)&&i.contextTime>=Zi&&i.performanceTime>0)if(this.waitSince=null,i.contextTime===this.lastStampC&&i.performanceTime===this.lastStampP&&this.offsets.length){if(this.ready||this.perfNow()-this.stampSince<Rs)return!0;t.currentTime>0&&(n=t.currentTime-(this.latency??0)-this.sharedNow()),a=!1}else this.lastStampC=i.contextTime,this.lastStampP=i.performanceTime,this.stampSince=this.perfNow(),n=i.contextTime-(this.timeOrigin+i.performanceTime)/1e3,a=!0;else if(!i||!(i.contextTime>=Zi)&&!(i.contextTime>0&&!(i.performanceTime>0))){if(i){const o=this.perfNow();if(this.waitSince===null&&(this.waitSince=o),o-this.waitSince<Rs)return!1}t.currentTime>0&&(n=t.currentTime-(this.latency??0)-this.sharedNow())}return n===null||!Number.isFinite(n)?!1:(this.offsets.push(n),this.offsets.length>this.keep&&this.offsets.shift(),this.lastReal=a,this.settled||this.settle(),!0)}settle(){const t=this.offsets,n=t.length,a=Math.min(eh,this.keep);if(n<a)return;if(!this.lastReal||n>=this.keep){this.settled=!0;return}let i=-1,o=0;for(let l=0;l<n;l++){let c=0;for(let d=0;d<n;d++)Math.abs(t[d]-t[l])<=Ji&&c++;c>o&&(i=l,o=c)}if(o<a)return;const s=t[i];for(let l=n-1;l>=0;l--)Math.abs(t[l]-s)>Ji&&t.splice(l,1);this.settled=!0}warm(){!this.timer||this.warmTimer||this.settled||this.warmIntervalMs===0||this.ctx.state!=="running"||(this.warmTimer=setInterval(()=>{this.settled||this.sample(),(this.settled||this.ctx.state!=="running")&&this.coolDown()},this.warmIntervalMs))}coolDown(){this.warmTimer&&clearInterval(this.warmTimer),this.warmTimer=null}get ready(){return this.settled}sampleIfNotReady(){return this.ready?!0:(this.sample(),this.ready)}settledNow(){if(this.ctx.state!=="running"||!this.sampleIfNotReady())return!1;const t=typeof this.ctx.getOutputTimestamp=="function"?this.ctx.getOutputTimestamp():null;if(!t||!t.contextTime||!t.performanceTime||!Number.isFinite(t.contextTime)||!Number.isFinite(t.performanceTime))return!0;const n=t.contextTime-(this.timeOrigin+t.performanceTime)/1e3;return Math.abs(n-this.estimate())<=Ji}whenSettled(t=1500){if(this.settledNow())return null;const n=this.perfNow()+t;return new Promise(a=>{const i=()=>{this.settledNow()?a(!0):this.perfNow()>=n?a(!1):setTimeout(i,2)};setTimeout(i,2)})}get offset(){return this.offsets.length||this.sample(),(this.heldBase()??this.estimate())+this.userOffsetMs/1e3}estimate(){return this.offsets.length?this.median():this.ctx.currentTime-this.sharedNow()}toContextTime(t){return t+this.offset}toSharedTime(t){return t-this.offset}get outputLatencyMs(){return this.readLatency(!1),this.latency===null?null:this.latency*1e3}start(){this.timer||(this.sample(),this.timer=setInterval(()=>this.sample(),this.intervalMs),this.stepThreshold>0&&(this.stepTimer=setInterval(()=>this.checkStep(),this.stepCheckMs)),this.warm(),this.ctx.addEventListener?.("sinkchange",this.onSink),this.pausedCtx=null,this.ctx.state!=="running"&&this.onState(),this.ctx.addEventListener?.("statechange",this.onState))}stop(){this.timer&&clearInterval(this.timer),this.timer=null,this.coolDown(),this.stepTimer&&clearInterval(this.stepTimer),this.stepTimer=null,this.clearPending(),this.revertUntil=-1/0,this.pausedCtx=null,this.pausedWall=0,this.ctx.removeEventListener?.("sinkchange",this.onSink),this.ctx.removeEventListener?.("statechange",this.onState)}readLatency(t){const n=this.perfNow();if(!t&&n-this.lastLatencyRead<this.latencyIntervalMs)return;this.lastLatencyRead=n;const a=this.ctx.outputLatency,i=this.ctx.baseLatency;this.latency=Number.isFinite(a)&&a>0?a:Number.isFinite(i)&&i>0?i:null}}class nh{id;term=0;peers=new Map;o;startWaits=0;caps;clock;channel=null;channelOption;locks;seq=0;lastSeq=new Map;leader=!1;joinedAt=0;heartbeat=null;grace=null;releaseLock=null;lockAbort=null;yielding=!1;stopAll=!1;roleListeners=new Set;peerListeners=new Set;snapshotListeners=new Set;messageListeners=new Set;swingListeners=new Set;appliedSwing=null;constructor(t){const n=globalThis;this.clock=t.clock,this.caps={...Qi,...t.capabilities},t.setSwing&&(this.caps.swingRequests=!0),this.channelOption=t.channel??Yp,this.locks=t.locks===void 0?n.navigator?.locks??null:t.locks,this.id=t.instanceId??n.crypto?.randomUUID?.()??`p-${Math.random().toString(36).slice(2)}`,this.o={app:t.app,version:t.version,clock:t.clock,now:t.now??(()=>(n.performance.timeOrigin+n.performance.now())/1e3),audio:t.audio??(()=>"none"),hidden:t.hidden??(()=>n.document?.visibilityState==="hidden"),outputLatencyMs:t.outputLatencyMs??(()=>null),swing:t.swing??(()=>null),setSwing:t.setSwing??null,heartbeatMs:t.heartbeatMs??1e3,peerTimeoutMs:t.peerTimeoutMs??3e3,hiddenPeerTimeoutMs:t.hiddenPeerTimeoutMs??65e3,startLeadSeconds:t.startLeadSeconds??.2,minLeadSeconds:t.minLeadSeconds??.1,joinGraceMs:t.joinGraceMs??300,startGate:t.startGate??(()=>null),gatedStartLeadSeconds:t.gatedStartLeadSeconds??.3}}get isLeader(){return this.leader}get capabilities(){return{...this.caps}}async start(){this.channel||(this.channel=typeof this.channelOption=="string"?new BroadcastChannel(this.channelOption):this.channelOption,this.channel.onmessage=t=>this.receive(t.data),this.joinedAt=this.o.now(),this.clock.setAuthority(this),this.send({type:"hello",app:this.o.app,version:this.o.version,capabilities:this.caps,audio:this.o.audio(),outputLatencyMs:this.o.outputLatencyMs(),joinedAt:this.joinedAt}),this.locks?this.elect():this.grace=setTimeout(()=>{this.grace=null,this.elect()},this.o.joinGraceMs))}stop(){this.channel&&(this.heartbeat&&clearInterval(this.heartbeat),this.heartbeat=null,this.grace&&clearTimeout(this.grace),this.grace=null,this.yielding=!0,this.lockAbort?.abort(),this.lockAbort=null,this.releaseLock?.(),this.releaseLock=null,this.setLeader(!1),this.send({type:"bye"}),this.channel.onmessage=null,typeof this.channelOption=="string"&&this.channel.close(),this.channel=null,this.clock.setAuthority(null),this.peers.clear(),this.lastSeq.clear())}onRole(t){return this.roleListeners.add(t),()=>this.roleListeners.delete(t)}onPeers(t){return this.peerListeners.add(t),()=>this.peerListeners.delete(t)}onSnapshot(t){return this.snapshotListeners.add(t),()=>this.snapshotListeners.delete(t)}onMessage(t){return this.messageListeners.add(t),()=>this.messageListeners.delete(t)}onSwing(t){return this.swingListeners.add(t),()=>this.swingListeners.delete(t)}get swing(){return this.appliedSwing}publishState(){return!this.leader||!this.channel?!1:(this.broadcastState(),!0)}swingSettable(){if(this.leader||!this.channel)return!0;for(const t of this.peers.values())if(t.leader)return t.capabilities.swingRequests===!0;return!1}requestSwing(t){if(!Number.isFinite(t))return;const n=Math.min(Va,Math.max(Ua,t));if(this.leader){this.o.setSwing?.(n),this.channel&&this.broadcastState();return}this.send({type:"swing",swing:n})}sendSnapshot(t,n,a={}){this.send({type:"snapshot",op:t,slot:n,...a})}requestStart(t){this.gated(n=>this.startNow(t,n))||this.startNow(t)}startNow(t,n){if(!this.leader&&!this.knownLeader()&&this.becomeLeaderIfAlone(),this.leader){this.decideStart(n);return}this.send({type:"transport",action:"start",...t.beat!==void 0?{atBeat:t.beat}:{}})}gated(t){const n=++this.startWaits;if(this.clock.transport.running)return!1;let a=null;try{a=this.o.startGate()}catch{a=null}if(!a||typeof a.then!="function")return!1;const i=this.o.now(),o=()=>{n===this.startWaits&&t(i)};return a.then(o,o),!0}requestStop(t){if(this.startWaits++,!this.leader&&!this.knownLeader()&&this.becomeLeaderIfAlone(),this.leader){this.decideStop(t.all??!1);return}this.send({type:"transport",action:"stop",all:t.all??!1})}requestTempo(t){if(!this.leader&&!this.knownLeader()&&this.becomeLeaderIfAlone(),this.leader){this.decideTempo(t.bpm,t.atBeat,t.rampBeats);return}this.send({type:"tempo",bpm:t.bpm,...t.atBeat!==void 0?{atBeat:t.atBeat}:{},...t.rampBeats?{rampBeats:t.rampBeats}:{}})}decideStart(t){const n=this.clock.transport,a=this.o.now();if(n.isPlayingAt(a)&&n.stopTime===null){const i=n.nextBar(n.beatAt(a+this.o.minLeadSeconds));this.clock.commitStart(n.timeAt(i),0)}else{const i=a+this.o.startLeadSeconds;this.clock.commitStart(t===void 0?i:Math.max(t+this.o.gatedStartLeadSeconds,i),0)}this.broadcastState()}decideStop(t){this.stopAll=t,this.clock.commitStop(this.o.now()+this.o.minLeadSeconds,t),this.broadcastState(),this.stopAll=!1}decideTempo(t,n,a){const[i,o]=this.tempoRange();t=Math.min(o,Math.max(i,t));const s=this.clock.transport,l=this.o.now();if(!s.running){this.clock.commitTempo(t),this.broadcastState();return}const c=s.beatAt(l+this.o.minLeadSeconds),d=Math.max(n??Hc(c,1),c);a&&a>0?(s.tempo.rampTempo(t,d,a),this.clock.applySnapshot(this.clock.toSnapshot())):this.clock.commitTempo(t,d),this.broadcastState()}tempoRange(){let[t,n]=this.caps.tempoRange;for(const a of this.peers.values())t=Math.max(t,a.capabilities.tempoRange[0]),n=Math.min(n,a.capabilities.tempoRange[1]);return t<=n?[t,n]:this.caps.tempoRange}broadcastState(){if(!this.leader)return;const t=this.o.swing(),n=typeof t=="number"&&Number.isFinite(t)?Math.min(Va,Math.max(Ua,t)):Qp;this.send({type:"state",clock:this.clock.toSnapshot(),swing:n,leaderApp:this.o.app,...this.stopAll?{stopAll:!0}:{}}),this.noteSwing(n)}noteSwing(t){const n=Vc(t);if(!(n===null||n===this.appliedSwing)){this.appliedSwing=n;for(const a of[...this.swingListeners])a(n)}}receive(t){const n=Zp(t);if(!n||n.from===this.id)return;const a=this.lastSeq.get(n.from);if(!(a!==void 0&&n.seq<=a)){switch(this.lastSeq.set(n.from,n.seq),n.term>this.term&&n.type!=="state"&&(this.term=Math.max(this.term,n.term)),n.type){case"hello":case"heartbeat":{const i=this.peers.has(n.from);this.peers.set(n.from,{id:n.from,app:n.app,capabilities:{...Qi,...n.capabilities},audio:n.audio,hidden:n.type==="heartbeat"?n.hidden:!1,leader:n.type==="heartbeat"?n.leader:!1,joinedAt:n.joinedAt,lastSeen:this.o.now(),outputLatencyMs:n.outputLatencyMs}),i||this.emitPeers(),n.type==="hello"&&(this.leader&&this.broadcastState(),this.sendHeartbeat()),this.elect();break}case"bye":this.peers.delete(n.from),this.lastSeq.delete(n.from),this.emitPeers(),this.elect();break;case"state":{if(n.term<this.term)return;if(this.leader){if(n.term===this.term&&this.outranks(n.from)){this.broadcastState();return}this.setLeader(!1)}this.term=n.term;for(const o of this.peers.values())o.leader=o.id===n.from;const i=this.peers.get(n.from);i?i.lastSeen=this.o.now():(this.peers.set(n.from,{id:n.from,app:n.leaderApp,capabilities:{...Qi},audio:"none",hidden:!1,leader:!0,joinedAt:n.sentAt,lastSeen:this.o.now(),outputLatencyMs:null}),this.emitPeers()),this.clock.applySnapshot(n.clock),this.noteSwing(n.swing),n.stopAll&&this.clock.commitStop(n.clock.stopTime??this.o.now(),!0);break}case"transport":this.leader&&(n.action==="start"?this.gated(i=>{this.leader&&this.decideStart(i)})||this.decideStart():(this.startWaits++,this.decideStop(n.all??!1)));break;case"tempo":this.leader&&this.decideTempo(n.bpm,n.atBeat,n.rampBeats);break;case"swing":this.leader&&this.o.setSwing&&(this.o.setSwing(Math.min(Va,Math.max(Ua,n.swing))),this.broadcastState());break;case"snapshot":for(const i of[...this.snapshotListeners])i(n);break;case"ping":this.send({type:"pong",id:n.id,receivedAt:this.o.now()});break}for(const i of[...this.messageListeners])i(n)}}outranked(){if(!this.caps.canLead)return!0;for(const t of this.peers.values())if(t.capabilities.canLead&&t.capabilities.prefersLeader&&!this.caps.prefersLeader)return!0;return!1}elect(){if(!this.channel)return;const t=this.outranked();if(this.locks){if(t){if(this.yielding=!0,this.lockAbort?.abort(),this.lockAbort=null,this.releaseLock){const s=this.releaseLock;this.releaseLock=null,s()}return}if(this.yielding=!1,this.releaseLock||this.lockAbort)return;const o=new AbortController;this.lockAbort=o,this.locks.request(Xp,{signal:o.signal},()=>(this.lockAbort=null,!this.channel||this.yielding?Promise.resolve():new Promise(s=>{this.releaseLock=()=>{this.setLeader(!1),s()},this.setLeader(!0)}))).catch(()=>{}).finally(()=>{this.lockAbort===o&&(this.lockAbort=null),this.channel&&!this.releaseLock&&!this.lockAbort&&!this.yielding&&queueMicrotask(()=>this.elect())});return}if(this.grace)return;const n=(o,s,l)=>[o?0:1,s,l];let a=n(this.caps.prefersLeader,this.joinedAt,this.id),i=this.caps.canLead?this.id:null;for(const o of this.peers.values()){if(!o.capabilities.canLead)continue;const s=n(o.capabilities.prefersLeader,o.joinedAt,o.id);(i===null||s[0]<a[0]||s[0]===a[0]&&(s[1]<a[1]||s[1]===a[1]&&s[2]<a[2]))&&(a=s,i=o.id)}this.setLeader(i===this.id)}outranks(t){const n=this.peers.get(t);if(!n)return this.id<t;const a=[this.caps.prefersLeader?0:1,this.joinedAt],i=[n.capabilities.prefersLeader?0:1,n.joinedAt];return a[0]!==i[0]?a[0]<i[0]:a[1]!==i[1]?a[1]<i[1]:this.id<t}knownLeader(){return[...this.peers.values()].some(t=>t.leader)}becomeLeaderIfAlone(){!this.peers.size&&!this.locks&&this.caps.canLead&&this.setLeader(!0)}setLeader(t){if(t!==this.leader){this.leader=t,t&&(this.term+=1,this.broadcastState());for(const n of[...this.roleListeners])n(t?"leader":"follower");this.beat()}}beat(){if(!this.channel)return;const t=this.o.now();let n=!1;for(const a of[...this.peers.values()]){const i=(a.hidden?this.o.hiddenPeerTimeoutMs:this.o.peerTimeoutMs)/1e3;t-a.lastSeen>i&&(this.peers.delete(a.id),this.lastSeq.delete(a.id),n=!0)}n&&(this.emitPeers(),this.elect()),this.sendHeartbeat()}sendHeartbeat(){this.send({type:"heartbeat",app:this.o.app,leader:this.leader,audio:this.o.audio(),hidden:this.o.hidden(),outputLatencyMs:this.o.outputLatencyMs(),joinedAt:this.joinedAt,capabilities:this.caps})}emitPeers(){this.syncHeartbeat();const t=[...this.peers.values()];for(const n of[...this.peerListeners])n(t)}syncHeartbeat(){const t=!!this.channel&&this.peers.size>0;t&&!this.heartbeat?this.heartbeat=setInterval(()=>this.beat(),this.o.heartbeatMs):!t&&this.heartbeat&&(clearInterval(this.heartbeat),this.heartbeat=null)}get beating(){return this.heartbeat!==null}send(t){this.channel&&this.channel.postMessage(Jp(t,this.id,this.term,++this.seq,this.o.now()))}}const ah="modulepreload",ih=function(e){return"/lucy/"+e},Ps={},oh=function(t,n,a){let i=Promise.resolve();if(n&&n.length>0){let s=function(d){return Promise.all(d.map(u=>Promise.resolve(u).then(p=>({status:"fulfilled",value:p}),p=>({status:"rejected",reason:p}))))};document.getElementsByTagName("link");const l=document.querySelector("meta[property=csp-nonce]"),c=l?.nonce||l?.getAttribute("nonce");i=s(n.map(d=>{if(d=ih(d),d in Ps)return;Ps[d]=!0;const u=d.endsWith(".css"),p=u?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${d}"]${p}`))return;const f=document.createElement("link");if(f.rel=u?"stylesheet":ah,u||(f.as="script"),f.crossOrigin="",f.href=d,c&&f.setAttribute("nonce",c),document.head.appendChild(f),u)return new Promise((m,g)=>{f.addEventListener("load",m),f.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${d}`)))})}))}function o(s){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=s,window.dispatchEvent(l),!l.defaultPrevented)throw s}return i.then(s=>{for(const l of s||[])l.status==="rejected"&&o(l.reason);return t().catch(o)})};var rh=[[.125,"1/32"],[.25,"1/16"],[.5,"1/8"],[.75,"1/8 dotted"],[1,"1/4"],[1.5,"1/4 dotted"],[2,"1/2"]],Fo=[.25,.5,.75,1,1.5,2],sh=4.9,X={cutoff:{pow:[2e4,150/2e4],div:100,round:!0,zeroNull:!0},hpHz:{pow:[20,100],div:100,round:!0,zeroNull:!0},hpQ:{pow:[.7071,8/.7071],div:100,fixed:3},bpHz:{pow:[100,80],div:100,round:!0},bpQ:{pow:[.4,20],div:100,fixed:2},midHz:{pow:[200,25],div:100,round:!0},eqQ:{pow:[.3,20],div:100,fixed:2},ratio:{pow:[1,20],div:100,fixed:2},rate:{pow:[.05,200],div:100,fixed:3},driveTone:{exp2:[500,5],div:99,round:!0},delayTone:{exp2:[800,4],div:99,round:!0},hallTone:{exp2:[1500,3.7],div:100,round:!0},crunchRate:{pow:[4e3,44100/4e3],div:100,round:!0}},Ve={fmt:"wet"},ae={fmt:"pct"},Nt={fmt:"db"},Da={fmt:"signedPct"},yn={fmt:"num",suffix:" ms"},_={div:100};function S(e,t,n,a,i,o,s,l){var c={key:e,label:t,min:n,max:a,default:i,step:1,k:o,unit:null,format:s};if(l)for(var d in l)c[d]=l[d];return c}function ve(e){return e.map(function(t){return{value:t[0],label:t[1]}})}var aa=[{type:"lowpass",label:"Low-pass filter",hidden:!0,dials:[S("cutoff","Cutoff",0,100,0,1,{fmt:"hz",law:X.cutoff,astrid:!0,zero:"open"})]},{type:"highpass",label:"High-pass filter",hidden:!0,dials:[S("cutoff","Cutoff",0,100,0,1,{fmt:"hz",law:X.hpHz,astrid:!0,zero:"off"}),S("q","Resonance",0,100,0,2,{fmt:"q",law:X.hpQ},{dsp:{law:X.hpQ}})]},{type:"bandpass",label:"Band-pass filter",hidden:!0,dials:[S("centre_hz","Centre",0,100,53,1,{fmt:"hz",law:X.bpHz,astrid:!0},{dsp:{law:X.bpHz}}),S("q","Q",0,100,0,2,{fmt:"q",law:X.bpQ},{dsp:{law:X.bpQ}}),S("mix","Mix",0,100,100,3,Ve,{dsp:_,unit:"%"})]},{type:"delay",label:"Delay",fixed:!0,tempoSynced:!0,dials:[S("delay_beats","Timing",.125,2,.75,1,{fmt:"tempoMs"},{step:null,unit:"beats",options:ve(rh),overriddenBy:"beats_free",tempoSynced:!0}),S("feedback","Feedback",0,90,35,2,ae,{dsp:_,unit:"%"}),S("mix","Wet/dry",0,100,0,3,Ve,{dsp:_,unit:"%",astridKey:"wet"}),S("tone","Tone",0,100,100,4,{fmt:"hz",law:X.delayTone,offAt:100},{dsp:{div:99},more:!0}),S("low_cut","Low cut",0,1e3,0,5,{fmt:"hz",zero:"off"},{unit:"Hz",curve:"log",more:!0}),S("mode","Mode",0,1,0,6,{fmt:"option"},{step:null,options:ve([[0,"Insert"],[1,"Send"]]),more:!0}),S("send","Send",0,100,100,7,ae,{dsp:_,unit:"%",more:!0}),S("mod_send","Accent → send",-100,100,0,8,Da,{dsp:_,unit:"%",more:!0}),S("beats_free","Free time",0,2,0,9,{fmt:"freeBeats"},{step:.001,exact:!0,minOn:.125,unit:"beats",tempoSynced:!0,more:!0}),S("pingpong","Ping-pong",0,1,0,10,{fmt:"option"},{step:null,options:ve([[0,"Off"],[1,"On"]]),more:!0}),S("offset","Offset",0,100,0,11,{fmt:"offsetMs"},{dsp:_,unit:"%",tempoSynced:!0,more:!0}),S("width","Width",0,200,100,12,ae,{dsp:{div:100,add:-1},unit:"%",more:!0})]},{type:"plate",label:"Reverb",fixed:!0,dials:[S("predelay","Pre-delay",0,200,0,1,yn,{dsp:{div:1e3},unit:"ms"}),S("size","Size",0,100,50,2,{fmt:"fixed",div:100,add:.5,digits:2,suffix:"×"},{dsp:_,unit:"%"}),S("decay","Decay",0,100,50,3,ae,{dsp:_,unit:"%"}),S("damping","Damping",0,100,0,4,ae,{dsp:_,unit:"%"}),S("mix","Mix",0,100,0,5,Ve,{dsp:_,unit:"%"})]},{type:"hall",label:"Hall",own:!0,dials:[S("size","Size",0,100,60,1,ae,{dsp:_,unit:"%"}),S("decay","Decay",5,120,35,2,{fmt:"fixed",div:10,add:0,digits:1,suffix:" s"},{dsp:{div:10},unit:"s"}),S("predelay","Pre-delay",0,250,20,3,yn,{dsp:{div:1e3},unit:"ms"}),S("tone","Tone",0,100,60,4,{fmt:"hz",law:X.hallTone,astrid:!0},{dsp:{law:X.hallTone}}),S("mix","Mix",0,100,25,5,Ve,{dsp:_,unit:"%"}),S("low_cut","Low cut",0,1e3,120,6,{fmt:"hz",zero:"off"},{unit:"Hz",curve:"log",more:!0}),S("width","Width",0,100,100,7,ae,{dsp:_,unit:"%",more:!0}),S("motion","Motion",0,100,30,8,ae,{dsp:_,unit:"%",more:!0})]},{type:"ensemble",label:"Ensemble",own:!0,dials:[S("rate","Rate",0,100,35,1,{fmt:"rate",law:X.rate},{dsp:{law:X.rate}}),S("depth","Depth",0,100,60,2,ae,{dsp:_,unit:"%"}),S("width","Width",0,100,80,3,ae,{dsp:_,unit:"%"}),S("mix","Mix",0,100,50,4,Ve,{dsp:_,unit:"%"}),S("voices","Voices",3,6,3,5,{fmt:"option"},{step:null,options:ve([[3,"3"],[6,"6"]]),more:!0}),S("vibrato","Vibrato",0,100,20,6,ae,{dsp:_,unit:"%",more:!0})]},{type:"gate",label:"Gate",own:!0,tempoSynced:!0,pattern:!0,dials:[S("rate","Rate",4,16,4,1,{fmt:"option"},{step:null,options:ve([[4,"1/4"],[8,"1/8"],[16,"1/16"],[12,"1/8T"]])}),S("swing","Swing",0,100,0,3,ae,{dsp:_,unit:"%"}),S("depth","Depth",0,100,90,4,ae,{dsp:_,unit:"%"}),S("mix","Mix",0,100,100,5,Ve,{dsp:_,unit:"%"}),S("steps","Steps",8,16,8,2,{fmt:"option"},{step:null,options:ve([[8,"8"],[16,"16"]]),more:!0}),S("mode","Mode",0,1,0,6,{fmt:"option"},{step:null,options:ve([[0,"Volume"],[1,"Filter"]]),more:!0}),S("smooth","Smooth",1,20,4,7,yn,{unit:"ms",more:!0}),S("spread","Spread",0,100,0,8,ae,{dsp:_,unit:"%",more:!0}),S("res","Resonance",0,100,20,9,ae,{dsp:_,unit:"%",more:!0})]},{type:"crunch",label:"Crunch",own:!0,note:"Rate with no filter, then Bits: the S950 / SP-1200 grit.",dials:[S("rate","Rate",0,100,78,1,{fmt:"khz",law:X.crunchRate},{step:.1,dsp:{law:X.crunchRate}}),S("bits","Bits",4,16,12,2,{fmt:"num",suffix:"-bit"},{unit:"bits"}),S("hold","Steps",0,1,0,3,{fmt:"option"},{step:null,options:ve([[0,"Hard"],[1,"Smooth"]]),more:!0})]},{type:"flanger",label:"Flanger",dials:[S("rate","Rate",0,100,26,1,{fmt:"rate",law:X.rate},{dsp:{law:X.rate}}),S("depth","Depth",0,100,70,2,ae,{dsp:_,unit:"%"}),S("feedback","Feedback",-90,90,50,3,Da,{dsp:_,unit:"%"}),S("mix","Mix",0,100,50,4,Ve,{dsp:_,unit:"%"})]},{type:"chorus",label:"Chorus",dials:[S("rate","Rate",0,100,52,1,{fmt:"rate",law:X.rate},{dsp:{law:X.rate}}),S("depth","Depth",0,100,50,2,ae,{dsp:_,unit:"%"}),S("spread","Spread",0,100,70,3,ae,{dsp:_,unit:"%"}),S("mix","Mix",0,100,40,4,Ve,{dsp:_,unit:"%"})]},{type:"phaser",label:"Phaser",dials:[S("rate","Rate",0,100,39,1,{fmt:"rate",law:X.rate},{dsp:{law:X.rate}}),S("depth","Depth",0,100,70,2,ae,{dsp:_,unit:"%"}),S("stages","Stages",4,8,6,3,{fmt:"stages"},{step:null,options:ve([[4,"4"],[6,"6"],[8,"8"]])}),S("feedback","Feedback",0,90,30,4,ae,{dsp:_,unit:"%"}),S("mix","Mix",0,100,50,5,Ve,{dsp:_,unit:"%"})]},{type:"eq",label:"EQ",note:"Drag a dot: up and down for gain, sideways for frequency, the wheel for Q.",fold:"Values",dials:[S("low_db","Low",-18,18,0,1,Nt,{unit:"dB"}),S("mid_db","Mid",-18,18,0,2,Nt,{unit:"dB"}),S("mid_hz","Mid at",0,100,50,3,{fmt:"hz",law:X.midHz,astrid:!0},{dsp:{law:X.midHz}}),S("mid_q","Mid Q",0,100,40,5,{fmt:"q",law:X.eqQ},{dsp:{law:X.eqQ}}),S("high_db","High",-18,18,0,4,Nt,{unit:"dB"}),S("low_hz","Low at",30,600,150,6,{fmt:"hz",astrid:!0},{unit:"Hz",curve:"log",more:!0}),S("lm_db","Low-mid",-18,18,0,8,Nt,{unit:"dB",more:!0}),S("lm_hz","Low-mid at",60,1500,400,9,{fmt:"hz",astrid:!0},{unit:"Hz",curve:"log",more:!0}),S("lm_q","Low-mid Q",0,100,40,10,{fmt:"q",law:X.eqQ},{dsp:{law:X.eqQ},more:!0}),S("hm_db","High-mid",-18,18,0,11,Nt,{unit:"dB",more:!0}),S("hm_hz","High-mid at",800,12e3,3500,12,{fmt:"hz",astrid:!0},{unit:"Hz",curve:"log",more:!0}),S("hm_q","High-mid Q",0,100,40,13,{fmt:"q",law:X.eqQ},{dsp:{law:X.eqQ},more:!0}),S("high_hz","High at",2e3,16e3,6e3,7,{fmt:"hz",astrid:!0},{unit:"Hz",curve:"log",more:!0})]},{type:"drive",label:"Drive",fixed:!0,dials:[S("drive_db","Drive",0,24,0,1,{fmt:"db",zero:"clean"},{unit:"dB",stepWhen:[{key:"curve",value:1,step:.1}]}),S("output_db","Output",-12,12,0,2,Nt,{unit:"dB"}),S("mix","Mix",0,100,100,3,Ve,{dsp:_,unit:"%"}),S("curve","Curve",0,1,0,4,{fmt:"option"},{step:null,options:ve([[0,"Smooth"],[1,"Acid"]]),more:!0}),S("tone","Tone",0,100,100,5,{fmt:"hz",law:X.driveTone,offAt:100},{dsp:{div:99},more:!0}),S("bias","Bias",0,100,0,8,ae,{dsp:_,unit:"%",more:!0}),S("mod_drive","Accent → drive",-100,100,0,6,Da,{dsp:_,unit:"%",more:!0}),S("mod_tone","Accent → tone",-100,100,0,7,Da,{dsp:_,unit:"%",more:!0})]},{type:"compressor",label:"Compressor",dials:[S("threshold_db","Threshold",-60,0,0,1,Nt,{unit:"dB"}),S("ratio","Ratio",0,100,0,2,{fmt:"ratio",law:X.ratio},{dsp:{law:X.ratio}}),S("attack_ms","Attack",1,100,10,3,yn,{unit:"ms"}),S("release_ms","Release",10,1e3,150,4,yn,{unit:"ms"}),S("makeup_db","Makeup",0,24,0,5,Nt,{unit:"dB"})]},{type:"width",label:"Width",note:"A mono sound has no sides, so width leaves it as it is.",dials:[S("width","Width",0,200,100,1,ae,{dsp:_,unit:"%"}),S("balance","Balance",-100,100,0,2,{fmt:"balance"},{dsp:_})]},{type:"panner",label:"Panner",source:!0,note:"Moves the sound between left and right.",dials:[S("shape","Shape",0,3,0,2,{fmt:"option"},{step:null,options:ve([[0,"Sine"],[1,"Triangle"],[2,"Square, smoothed"],[3,"Random, smooth"]])}),S("rate","Rate",10,1e4,100,3,{fmt:"panRate"},{dsp:{div:1e3},unit:"Hz",taper:"rate"}),S("sync","Sync",0,128,0,4,{fmt:"option"},{step:null,unit:"beats",tempoSynced:!0,options:ve([[0,"Off"],[.25,"1/16"],[.5,"1/8"],[1,"1/4"],[2,"1/2"],[4,"1 bar"],[8,"2 bars"],[16,"4 bars"],[32,"8 bars"],[64,"16 bars"],[128,"32 bars"]])}),S("depth","Depth",0,100,60,5,ae,{dsp:_,unit:"%"}),S("centre","Centre",-100,100,0,6,{fmt:"balance"},{dsp:_}),S("phase","Phase",0,360,0,7,{fmt:"num",suffix:"°"},{dsp:{div:360},more:!0,astridMore:!0}),S("smooth","Smooth",1,500,20,8,yn,{dsp:{div:1e3},unit:"ms",more:!0,astridMore:!0}),S("stereo","Stereo in",0,1,0,9,{fmt:"option"},{step:null,options:ve([[0,"Move"],[1,"Balance"]]),more:!0,astridMore:!0})]},{type:"filter",label:"Filter",source:!0,note:"The VCF's filters, on the whole sound.",dials:[S("type","Type",0,2,0,2,{fmt:"option"},{step:null,options:ve([[0,"Low pass"],[1,"High pass"],[2,"Band pass"]])}),S("cutoff","Cutoff",20,2e4,2e3,4,{fmt:"filterHz"},{unit:"Hz",taper:"freq"}),S("resonance","Resonance",1,200,10,5,{fmt:"fixed",div:10,add:0,digits:1,suffix:""},{dsp:{div:10}}),S("model","Model",0,3,1,3,{fmt:"option"},{step:null,options:ve([[0,"Clean"],[1,"Ladder"],[2,"SVF"],[3,"Punch"]])}),S("shape","Shape",0,3,0,9,{fmt:"option"},{step:null,options:ve([[0,"Sine"],[1,"Triangle"],[2,"Square, smoothed"],[3,"Random, smooth"]])}),S("rate","Rate",10,1e4,100,10,{fmt:"panRate"},{dsp:{div:1e3},unit:"Hz",taper:"rate"}),S("sync","Sync",0,128,0,11,{fmt:"option"},{step:null,unit:"beats",tempoSynced:!0,options:ve([[0,"Off"],[.25,"1/16"],[.5,"1/8"],[1,"1/4"],[2,"1/2"],[4,"1 bar"],[8,"2 bars"],[16,"4 bars"],[32,"8 bars"],[64,"16 bars"],[128,"32 bars"]])}),S("depth","Depth",0,40,10,12,{fmt:"octaves"},{dsp:{div:10},unit:"oct"}),S("drive","Drive",0,100,0,6,ae,{unit:"%",more:!0,astridMore:!0}),S("morph","Morph",0,100,0,7,ae,{dsp:_,unit:"%",more:!0,astridMore:!0}),S("mix","Mix",0,100,100,8,Ve,{dsp:_,unit:"%",more:!0,astridMore:!0})]}],lh=aa.map(function(e){return e.type});aa.filter(function(e){return!e.hidden}).sort(function(e,t){return e.label.localeCompare(t.label,"en",{sensitivity:"base"})}).map(function(e){return e.type});var ch={reverb:"plate"},No={};function Gc(e){return typeof e=="string"&&/^plugin:[a-z0-9]+(?:[.-][a-z0-9]+)*$/.test(e)&&e.length<=71}function Dr(e){var t=ch[e]||e;return lh.indexOf(t)>=0||typeof t=="string"&&No[t]?t:null}function Ee(e){for(var t=Dr(e),n=0;n<aa.length;n++)if(aa[n].type===t)return aa[n];return t&&No[t]?No[t]:null}function dh(e,t){var n=Ee(e);if(!n)return null;for(var a=0;a<n.dials.length;a++)if(n.dials[a].key===t)return n.dials[a];return null}function Xt(e,t){if(e.zeroNull&&t<=0)return null;var n=e.pow?e.pow[0]*Math.pow(e.pow[1],t/e.div):e.exp2[0]*Math.pow(2,e.exp2[1]*t/e.div);return e.fixed!==void 0?+n.toFixed(e.fixed):e.round?Math.round(n):n}function ni(e,t){var n=e.dsp;if(!n)return t;if(n.div)return n.add?t/n.div+n.add:t/n.div;var a=Xt(n.law,t);return a===null?0:a}function eo(e,t){return Math.min(sh,e*60/(t>0?t:120))}var Os=function(e){return e>0?"+":e<0?"−":""};function _s(e){return e==null?"open":e>=1e3?(e/1e3).toFixed(e>=1e4?0:1)+" kHz":e+" Hz"}function Kc(e,t,n){var a=e.format,i;switch(a.fmt){case"db":return t===0&&a.zero?a.zero:Os(t)+Math.abs(t)+" dB";case"pct":return t+"%";case"wet":return t+"% wet";case"signedPct":return Os(t)+Math.abs(t)+"%";case"num":return t+a.suffix;case"fixed":return(a.add+t/a.div).toFixed(a.digits)+a.suffix;case"hz":return a.offAt!==void 0&&t>=a.offAt?"off":a.law?(i=Xt(a.law,t),i===null?a.zero||"open":a.astrid?_s(i):i+" Hz"):t===0&&a.zero?a.zero:a.astrid?_s(t):t+" Hz";case"khz":return(Xt(a.law,t)/1e3).toFixed(1)+" kHz";case"q":return"Q "+Xt(a.law,t).toFixed(1);case"ratio":return Xt(a.law,t).toFixed(1)+":1";case"rate":return i=Xt(a.law,t),(i<1?i.toFixed(2):i<10?i.toFixed(1):i.toFixed(0))+" Hz";case"balance":return t===0?"centre":t<0?"L "+-t:"R "+t;case"stages":return t+" stages";case"option":for(var o=0;o<e.options.length;o++)if(e.options[o].value===t)return e.options[o].label;return String(t);case"tempoMs":return Math.round(eo(t,n)*1e3)+" ms";case"offsetMs":return t===0?"off":"right +"+Math.round(eo(.125*t/100,n)*1e3)+" ms";case"freeBeats":return t===0?"off":"free "+ +t.toFixed(3)+" beats · "+Math.round(eo(t,n)*1e3)+" ms";case"filterHz":return t<1e3?Math.round(t)+" Hz":t<1e4?(t/1e3).toFixed(2)+" kHz":(t/1e3).toFixed(1)+" kHz";case"octaves":return"± "+(t/10).toFixed(1)+" oct";case"panRate":return i=t/1e3,(i<1?i.toFixed(2):i<10?i.toFixed(1):i.toFixed(0))+" Hz · "+(1/i<10?+(1/i).toFixed(1):Math.round(1/i))+" s"}return String(t)}var uh=1,zi=["drive","delay","plate"];function ph(e){var t={};for(var n in e)n!=="format"&&(t[n]=e[n]);return t.format=function(a,i){return Kc(e,a,i)},t}var ia=zi.map(function(e){var t=Ee(e),n={type:e,label:t.label,dials:t.dials.map(ph)};return t.tempoSynced&&(n.tempoSynced=!0),n}),hh={reverb:"plate"};function ai(e){var t=hh[e]||e;return zi.indexOf(t)>=0?t:null}function Di(e){for(var t=ai(e),n=0;n<ia.length;n++)if(ia[n].type===t)return ia[n];return null}function Yc(e,t){var n=Di(e);if(!n)return null;for(var a=0;a<n.dials.length;a++)if(n.dials[a].key===t)return n.dials[a];return null}function In(e,t){if(e.stepWhen&&t){for(var n=0;n<e.stepWhen.length;n++)if(t[e.stepWhen[n].key]===e.stepWhen[n].value)return e.stepWhen[n].step}return e.step}function xt(e,t,n){if(typeof t!="number"||!isFinite(t))return e.default;if(e.options){for(var a=e.options[0].value,i=1;i<e.options.length;i++)Math.abs(e.options[i].value-t)<Math.abs(a-t)&&(a=e.options[i].value);return a}if(e.exact)return t>0?t<e.minOn?e.minOn:t>e.max?e.max:t:0;var o=n>0&&n<1?Math.round(1/n):1;return Math.max(e.min,Math.min(e.max,Math.round(t*o)/o))+0}function fh(){return{v:uh,chain:ia.map(function(e){var t={};return e.dials.forEach(function(n){t[n.key]=n.default}),{id:e.type,type:e.type,bypass:!0,dials:t}})}}function mh(e){return Fo.reduce(function(t,n){return Math.abs(n-e)<Math.abs(t-e)?n:t},Fo[0])}function to(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function gh(e){for(var t=Array.isArray(e)?e:to(e)&&Array.isArray(e.chain)?e.chain:[],n=Array.isArray(e),a=fh(),i={},o=[],s=0;s<t.length;s++){var l=t[s];if(to(l)){var c=ai(l.type);if(!c){typeof l.type=="string"&&o.push(l.type);continue}if(i[c]){o.push(c);continue}i[c]=!0;var d=a.chain[zi.indexOf(c)],u=to(l.dials)?l.dials:{};c==="delay"&&u.mix===void 0&&u.wet!==void 0&&(u=Object.assign({},u,{mix:u.wet})),d.bypass=n?l.bypass===!0:l.bypass!==!1,Di(c).dials.forEach(function(p){d.dials[p.key]=xt(p,u[p.key])}),bh(c,d.dials,u)}}return{state:a,dropped:o}}function bh(e,t,n){for(var a=Di(e),i=0;i<a.dials.length;i++){var o=a.dials[i];o.stepWhen&&(t[o.key]=xt(o,n&&typeof n[o.key]=="number"?n[o.key]:t[o.key],In(o,t)))}}function zo(e){return gh(e).state}function yh(e){return JSON.parse(JSON.stringify(e))}var vh=28,Do={drive:{bypass:0,drive_db:1,output_db:2,mix:3,curve:14,tone:15,mod_drive:16,mod_tone:17,bias:27},delay:{bypass:4,delay_beats:5,feedback:6,mix:7,tone:18,low_cut:19,mode:20,send:21,mod_send:22,beats_free:23,pingpong:24,offset:25,width:26},plate:{bypass:8,predelay:9,size:10,decay:11,damping:12,mix:13}};function qo(e,t,n){if(t==="bypass")return n?0:1;var a=Yc(e,t)||wh(e,t);return a?ni(a,n):0}function wh(e,t){var n=Ee(e);if(!n)return null;for(var a=0;a<n.dials.length;a++)if(n.dials[a].key===t)return n.dials[a];return null}var kh={};ia.forEach(function(e){e.dials.forEach(function(t){kh[e.type+"."+t.key]=t.format})});function no(e,t){var n=new Float64Array(vh),a=zo(e);return a.chain.forEach(function(i){var o=Do[i.type];n[o.bypass]=i.bypass?0:1,Object.keys(i.dials).forEach(function(s){n[o[s]]=qo(i.type,s,i.dials[s])})}),n}var js={1:"It failed to start.",2:"It crashed while playing.",3:"It made bad numbers (NaN, infinity or runaway level).",4:"It crashed when a dial moved.",5:"Its code is not loaded.",6:"It got stuck in a loop, so it was stopped."},xh=["hard","pump","swell","blip","glide"],Xc=16;function ft(e){for(var t=[],n=0;n<Xc;n++)t.push(e[n%e.length]);return t}var Bo=[{name:"Ducker",note:"The four-on-the-floor duck: every beat dips and comes back.",dials:{rate:4,steps:8,swing:0,depth:90,mode:0},levels:ft([100]),shapes:ft([1])},{name:"Tide",note:"One slow breath a bar.",dials:{rate:8,steps:16,swing:0,depth:85,mode:0},levels:ft([15,35,60,85,100,85,60,35]),shapes:ft([4])},{name:"Stutter",note:"A sixteenth gate with gaps.",dials:{rate:16,steps:16,swing:0,depth:100,mode:0},levels:[100,0,100,100,0,100,0,100,100,0,100,100,0,100,100,0],shapes:ft([0])},{name:"Lope",note:"Swung eighths, short hits.",dials:{rate:8,steps:16,swing:50,depth:100,mode:0},levels:ft([100,55,85,40,100,55,85,70]),shapes:ft([3])},{name:"Embers",note:"Each eighth swells and cuts; the bar fades.",dials:{rate:8,steps:8,swing:0,depth:100,mode:0},levels:ft([100,85,70,60,50,40,30,20]),shapes:ft([2])},{name:"Sieve",note:"Filter mode: sixteenths open a low-pass, a climb at the end of the bar.",dials:{rate:16,steps:16,swing:0,depth:85,mode:1,res:35},levels:[100,20,55,25,95,25,60,35,100,20,55,25,70,80,90,100],shapes:[3,3,3,3,3,3,3,3,3,3,3,3,0,0,0,0]}],$h="Ducker";function Qc(e){for(var t=String(e||"").toLowerCase(),n=0;n<Bo.length;n++){var a=Bo[n];if(a.name.toLowerCase()===t)return{name:a.name,dials:Object.assign({},a.dials),pattern:{levels:a.levels.slice(),shapes:a.shapes.slice()}}}return null}function Hs(e,t,n,a){return typeof e!="number"||!isFinite(e)?a:(e=Math.round(e),e<t?t:e>n?n:e)}function qr(e){for(var t=Bo[0],n=e&&typeof e=="object"?e:{},a=Array.isArray(n.levels)?n.levels:[],i=Array.isArray(n.shapes)?n.shapes:[],o={levels:[],shapes:[]},s=0;s<Xc;s++)o.levels.push(Hs(a[s],0,100,t.levels[s])+0),o.shapes.push(Hs(i[s],0,xh.length-1,t.shapes[s])+0);return o}function Mh(e){var t=qr(e),n=[],a,i,o;for(a=0;a<4;a++){for(o=0,i=3;i>=0;i--)o=o*101+t.levels[a*4+i];n.push([10+a,o])}for(a=0;a<2;a++){for(o=0,i=7;i>=0;i--)o=o*5+t.shapes[a*8+i];n.push([14+a,o])}return n}var Cn=[{id:"lfo",code:0,label:"Own LFO"},{id:"global:lfo1",code:1,label:"Global LFO 1",global:!0},{id:"global:lfo2",code:2,label:"Global LFO 2",global:!0},{id:"global:lfo3",code:3,label:"Global LFO 3",global:!0},{id:"global:lfo4",code:4,label:"Global LFO 4",global:!0}];(function(){for(var e=[],t=0;t<=48;t++)e.push((t?"L":"M")+(2+28*t/48).toFixed(2)+","+(9-6.5*Math.sin(2*Math.PI*t/48)).toFixed(2));return e.join(" ")})();var Ah=/^[a-z][a-z0-9:_.-]{0,39}$/;function Eh(e){return typeof e=="string"&&e!=="lfo"&&Ah.test(e)?e:void 0}function Sh(e){if(e==null||e==="lfo")return 0;for(var t=0;t<Cn.length;t++)if(Cn[t].id===e)return Cn[t].code;return-1}function Th(e){for(var t=1;t<Cn.length;t++)if(Cn[t].code===e)return Cn[t].id}var Lh=["sine","triangle","saw-up","saw-down","square","random-hold","random-smooth"],Ch={off:0,bar:4,"1/2":2,"1/4":1,"1/8":.5,"1/16":.25,"1/32":.125,"1/8T":1/3,"1/16T":1/6};function Fh(e){var t=e&&!Array.isArray(e)&&Array.isArray(e.lfos)?e.lfos:e;if(!Array.isArray(t))return null;for(var n=[],a=0;a<33;a++)n.push(0);n[0]=1;for(var i=0;i<4;i++){var o=t[i],s=1+8*i;!o||typeof o!="object"||(n[s]=Math.max(0,Lh.indexOf(o.wave)),n[s+1]=o.mode==="sync"?1:0,n[s+2]=o.hz,n[s+3]=o.syncBeats,n[s+4]=Ch[o.grid]||0,n[s+5]=typeof o.amount=="number"?o.amount:1,n[s+6]=typeof o.offset=="number"?o.offset:0)}return n}var Fn=[{id:"none",code:-1,label:"None"},{id:"lfo",code:0,label:"Own LFO"},{id:"global:lfo1",code:1,label:"Global LFO 1",global:!0},{id:"global:lfo2",code:2,label:"Global LFO 2",global:!0},{id:"global:lfo3",code:3,label:"Global LFO 3",global:!0},{id:"global:lfo4",code:4,label:"Global LFO 4",global:!0}],Nh=/^[a-z][a-z0-9:_.-]{0,39}$/;function zh(e){return typeof e=="string"&&e!=="none"&&Nh.test(e)?e:void 0}function Dh(e){if(e==null)return-1;for(var t=0;t<Fn.length;t++)if(Fn[t].id===e)return Fn[t].code;return-1}function qh(e){for(var t=1;t<Fn.length;t++)if(Fn[t].code===e)return Fn[t].id}function Zc(e,t){return e==="filter"?zh(t):Eh(t)}function Bh(e,t){return e==="filter"?Dh(t):Sh(t)}function Rh(e,t){return e==="filter"?qh(t):Th(t)}var Ih=2,ii=3,Ws=/^[A-Za-z0-9][A-Za-z0-9 _./:+-]{0,63}$/;function gt(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}var Ph=/^local:[A-Za-z0-9._@-]{1,200}$/,Oh=/^\d+\.\d+\.\d+$/;function _h(e,t){var n=gt(e)?e:{},a=t.slice(7),i={id:a,version:typeof n.version=="string"&&Oh.test(n.version)?n.version:"0.0.0",url:"",name:a};return typeof n.url=="string"&&n.url.length<=2048&&(/^https?:\/\//.test(n.url)||Ph.test(n.url))&&(i.url=n.url),typeof n.name=="string"&&n.name.trim()&&(i.name=n.name.trim().slice(0,40)),i}function Jc(e){var t=e.plugin;return{id:t.id,version:t.version,url:t.url,name:e.label}}function jh(e){var t={},n=0;if(gt(e))for(var a in e)n<16&&/^[a-z][a-z0-9_]{0,31}$/.test(a)&&typeof e[a]=="number"&&isFinite(e[a])&&(t[a]=e[a],n++);return t}function Hh(e){return e.plugin?e.plugin.idBase:e.type}function Br(e,t){var n=Ee(e);if(!n)return null;var a={};(t||[]).forEach(function(d){d&&d.id&&(a[d.id]=!0)});for(var i=1,o=Hh(n);a[o+"-"+i];)i++;var s={};n.dials.forEach(function(d){s[d.key]=d.default});var l={id:o+"-"+i,type:n.type,bypass:!1,dials:s};if(n.plugin&&(l.plugin=Jc(n)),n.pattern){var c=Qc($h);Object.assign(l.dials,c.dials),l.pattern=c.pattern}return l}function Wh(e){var t=Ee(e.type),n=/-(\d+)$/.exec(e.id||""),a=t?t.label:e.plugin&&e.plugin.name?e.plugin.name:e.type;return a+(n&&+n[1]>1?" "+n[1]:"")}function Uh(e,t,n){var a=e.length-1,i=Math.max(0,Math.min(a,n));if(t<0||t>a||t===i)return e;var o=e.slice(),s=o.splice(t,1)[0];return o.splice(i,0,s),o}function Vh(e){return typeof e=="number"&&isFinite(e)?mh(e):e}function Us(e,t,n){var a={};return e.dials.forEach(function(i){var o=t[i.key];o===void 0&&i.astridKey&&(o=t[i.astridKey]),n&&e.type==="delay"&&i.key==="delay_beats"&&(o=Vh(o)),a[i.key]=e.plugin?xt(i,o,i.step):xt(i,o)}),e.dials.forEach(function(i){i.stepWhen&&(a[i.key]=xt(i,typeof t[i.key]=="number"?t[i.key]:a[i.key],In(i,a)))}),a}function Gh(e,t){if(!(typeof t!="number"||!isFinite(t))){var n=e.dsp;if(!n)return t;if(n.div)return Math.round((n.add?t-n.add:t)*n.div*1e6)/1e6;for(var a=e.min,i=1/0,o=e.min;o<=e.max;o++){var s=Xt(n.law,o),l=s===null?1/0:Math.abs(s-t);l<i&&(i=l,a=o)}return a}}var Kh={rate:"rate_hz"},Yh={rate:"rate_hz",sync:"sync_beats",smooth:"smooth_s"},Xh={cutoff:"cutoff_hz",rate:"rate_hz",sync:"sync_beats",depth:"depth_oct"};function Qh(e,t,n,a){var i={};return e.dials.forEach(function(o){if(!(o.more&&!o.astridMore)){var s=o.astridKey||(e.type==="panner"?Yh[o.key]:e.type==="filter"?Xh[o.key]:Kh[o.key])||o.key;i[o.key]=Gh(o,t[s])}}),e.type==="eq"&&t.low_hz==null&&t.high_hz==null&&t.mid_q==null&&n.push(a+": EQ from before 2026-10-21 (first voicing) loads as the current one"),i}function Zh(e,t){var n=t>0?Math.floor(t):ii,a=[],i=[],o=[],s=!1,l=!1;Array.isArray(e)?(o=e,l=!0):gt(e)&&Array.isArray(e.chain)&&(o=e.chain,s=e.v===1,l=e.schema===2);for(var c=[],d=0;d<o.length;d++){var u=o[d];if(gt(u)&&!(u.type==="limiter"||u.fixed===!0)){var p=Dr(u.type),f=p&&Ee(p);if(!f&&!s&&Gc(u.type)){if(c.length>=n){a.push(u.id||u.type);continue}for(var m=_h(u.plugin,u.type),g=m.id.split(".").pop(),b=1;c.some(function(v){return v.id===g+"-"+b});)b++;var h=typeof u.id=="string"&&Ws.test(u.id)&&!c.some(function(v){return v.id===u.id})?u.id:g+"-"+b;c.push({id:h,type:u.type,bypass:u.bypass===!0,dials:jh(u.dials),plugin:m});continue}if(!f||s&&["drive","delay","plate"].indexOf(p)<0){typeof u.type=="string"&&a.push(u.type);continue}if(c.length>=n){a.push(u.id||p);continue}var y;gt(u.params)&&!gt(u.dials)?y=Us(f,Qh(f,u.params,i,u.id||p),l):y=Us(f,gt(u.dials)?u.dials:{},l);var x=Br(p,c),w=typeof u.id=="string"&&Ws.test(u.id)&&!c.some(function(v){return v.id===u.id})?u.id:x.id,E=s?u.bypass!==!1:u.bypass===!0,T={id:s?x.id:w,type:p,bypass:E,dials:y};if(f.plugin&&(T.plugin=Jc(f)),f.pattern&&(T.pattern=qr(u.pattern)),f.source){var k=gt(u.params)&&!gt(u.dials)?Rh(p,Math.round(+u.params.source)):Zc(p,u.source);k&&(T.source=k)}c.push(T)}}return{state:{v:Ih,chain:c},dropped:a,notes:i}}function oa(e,t){return Zh(e,t).state}function at(e){var t=Ee(e.type),n=[[0,e.bypass?0:1]];return t&&(t.dials.forEach(function(a){n.push([a.k,ni(a,e.dials[a.key])])}),t.pattern&&(n=n.concat(Mh(e.pattern))),t.source&&n.push([1,Bh(t.type,e.source)])),n}function Jh(e){var t=oa(e,8),n=[],a=t.chain.filter(function(i){if(i.plugin)return n.push(i.id+": ASTRID has no plugins"),!1;var o=Ee(i.type);return o&&o.own?(n.push(i.id+": ASTRID has no "+o.label),!1):!0}).map(function(i,o){var s=Ee(i.type),l={};o>=ii&&n.push(i.id+": ASTRID keeps three hacks"),s.dials.forEach(function(d){var u=i.dials[d.key];if(d.more&&!d.astridMore){u!==d.default&&n.push(i.id+"."+d.key);return}d.key==="delay_beats"&&Fo.indexOf(u)<0&&n.push(i.id+".delay_beats"),l[d.astridKey||d.key]=u});var c={id:i.id,type:i.type,bypass:i.bypass,dials:l};return i.source&&(c.source=i.source),c});return{hacks:a,lossy:n}}var ef=18,ed=6.283185307179586;function qi(e,t,n){return e<t?t:e>n?n:e}function tf(e,t,n,a,i){var o=Math.pow(10,n/40),s=ed*t/i,l=Math.cos(s),c=Math.sin(s),d,u,p,f,m,g,b,h;if(e===0||e===2){b=c/2*Math.SQRT2,h=2*Math.sqrt(o)*b;var y=e===0?1:-1;d=o*(o+1-y*(o-1)*l+h),u=y*2*o*(o-1-y*(o+1)*l),p=o*(o+1-y*(o-1)*l-h),f=o+1+y*(o-1)*l+h,m=-y*2*(o-1+y*(o+1)*l),g=o+1+y*(o-1)*l-h}else b=c/(2*a),d=1+b*o,u=-2*l,p=1-b*o,f=1+b/o,m=-2*l,g=1-b/o;return[d/f,u/f,p/f,m/f,g/f]}function nf(e,t,n){var a=ed*t/n,i=Math.cos(a),o=Math.sin(a),s=Math.cos(2*a),l=Math.sin(2*a),c=e[0]+e[1]*i+e[2]*s,d=-(e[1]*o+e[2]*l),u=1+e[3]*i+e[4]*s,p=-(e[3]*o+e[4]*l);return 10*Math.log10((c*c+d*d)/(u*u+p*p))}var Vs={};function st(e){return Vs[e]||(Vs[e]=dh("eq",e))}function Rt(e,t){var n=st(t),a=e&&typeof e[t]=="number"&&isFinite(e[t])?e[t]:n.default;return qi(a,n.min,n.max)}function td(e){var t=function(n,a){return{id:n,kind:1,hz:ni(st(a+"_hz"),Rt(e,a+"_hz")),db:Rt(e,a+"_db"),q:ni(st(a+"_q"),Rt(e,a+"_q"))}};return[{id:"low",kind:0,hz:Rt(e,"low_hz"),db:Rt(e,"low_db"),q:Math.SQRT1_2},t("lowmid","lm"),t("mid","mid"),t("highmid","hm"),{id:"high",kind:2,hz:Rt(e,"high_hz"),db:Rt(e,"high_db"),q:Math.SQRT1_2}]}var oi={low:{db:"low_db",hz:"low_hz"},lowmid:{db:"lm_db",hz:"lm_hz",q:"lm_q"},mid:{db:"mid_db",hz:"mid_hz",q:"mid_q"},highmid:{db:"hm_db",hz:"hm_hz",q:"hm_q"},high:{db:"high_db",hz:"high_hz"}},af=["low_db","low_hz","lm_db","lm_hz","lm_q","mid_db","mid_hz","mid_q","hm_db","hm_hz","hm_q","high_db","high_hz"];function of(e,t,n){for(var a=td(e),i=n.length,o=new Float64Array(i),s=[],l=t/2,c=0;c<a.length;c++){var d=a[c],u=new Float64Array(i);if(d.db!==0)for(var p=tf(d.kind,d.hz,d.db,d.q,t),f=0;f<i;f++){var m=n[f]<l?n[f]:l*.9999;u[f]=nf(p,m,t),o[f]+=u[f]}s.push(u)}return{total:o,bands:s}}function rf(e){var t=st("mid_hz").dsp.law;return qi(t.div*Math.log(e/t.pow[0])/Math.log(t.pow[1]),0,100)}function sf(e){var t=st("mid_q").dsp.law;return qi(t.div*Math.log(e/t.pow[0])/Math.log(t.pow[1]),0,100)}function lf(e,t){return e==="mid_hz"?rf(t):t}var cf={low:"Low",lowmid:"Low-mid",mid:"Mid",highmid:"High-mid",high:"High"};function df(e,t,n){var a=[];function i(s,l){var c=st(s),d=c.step||1;l=qi(Math.round(l/d)*d,c.min,c.max),l===0&&(l=0),l!==Rt(e,s)&&a.push([s,l])}var o=oi[t];return o&&(typeof n.db=="number"&&i(o.db,n.db),typeof n.hz=="number"&&n.hz>0&&i(o.hz,lf(o.hz,n.hz)),o.q&&typeof n.q=="number"&&n.q>0&&i(o.q,sf(n.q))),a}function uf(e){var t=oi[e],n=t?[t.db,t.hz].concat(t.q?[t.q]:[]):[];return n.map(function(a){return[a,st(a).default]})}var qa=typeof WeakMap=="function"?new WeakMap:null;function pf(e){var t=e&&e.output;if(!t||!t.context||typeof t.context.createAnalyser!="function")return null;var n=qa&&qa.get(e);return n||(n={node:null,users:0,handle:null},n.handle={open:function(){return e.status==="disposed"?null:(n.node||(n.node=t.context.createAnalyser(),n.node.fftSize=4096,n.node.smoothingTimeConstant=.8,n.node.minDecibels=-110,n.node.maxDecibels=0),n.users++===0&&t.connect(n.node),n.node)},close:function(){if(n.users!==0&&--n.users===0&&n.node)try{t.disconnect(n.node)}catch{}}},qa&&qa.set(e,n)),n.handle}function hf(e,t,n){var a=n||{},i={};af.forEach(function(u){var p=e&&typeof e.getParam=="function"?e.getParam(t,u):void 0;i[u]=typeof p=="number"?p:st(u).default});var o=e&&e.output&&e.output.context,s=a.sampleRate||o&&o.sampleRate||48e3,l=a.help||{},c=td(i).map(function(u){var p=(u.db>0?"+":u.db<0?"−":"")+Math.abs(u.db)+" dB",f=u.hz>=1e3?(u.hz/1e3).toFixed(u.hz>=1e4?0:1)+" kHz":Math.round(u.hz)+" Hz";return{id:u.id,label:cf[u.id],kind:u.kind===0?"lowshelf":u.kind===1?"peak":"highshelf",hz:u.hz,db:u.db,q:u.q,moveHz:!0,moveQ:u.kind===1,minHz:u.id==="mid"?200:st(oi[u.id].hz).min,maxHz:u.id==="mid"?5e3:st(oi[u.id].hz).max,minQ:.3,maxQ:6,valueText:u.kind===1?p+" at "+f+", Q "+u.q.toFixed(1):p+(u.id==="low"?", shelf below ":", shelf above ")+f,help:l[u.id]}}),d=function(u){for(var p=0;p<u.length;p++)a.set(u[p][0],u[p][1])};return{type:"eqGraph",id:a.id,label:a.label||"EQ curve",range:ef,sampleRate:s,on:a.on!==!1,bands:c,help:l.graph,response:function(u){return of(i,s,u)},spectrum:a.spectrum===!1?void 0:pf(e)||void 0,onBand:function(u,p){d(df(i,u,p))},onReset:function(u){d(uf(u).filter(function(p){return p[1]!==i[p[0]]}))}}}var ff="nc-fx@1",mf=600,gf=256,bf=8,Gn=typeof WeakMap=="function"?new WeakMap:null;function yf(e,t){var n=Gn&&Gn.get(e);return n||(n=(async function(){if(!e||!e.audioWorklet)throw new Error("nc-fx: AudioWorklet is not available in this context");if(t){await e.audioWorklet.addModule(String(t));return}var a=(await oh(async()=>{const{default:o}=await import("./worklet-source-D0sWGa7z.js");return{default:o}},[])).default,i=URL.createObjectURL(new Blob([a],{type:"text/javascript"}));try{await e.audioWorklet.addModule(i)}finally{URL.revokeObjectURL(i)}})(),Gn&&(Gn.set(e,n),n.catch(function(){Gn.delete(e)})),n)}function zt(e,t){return typeof e=="number"&&isFinite(e)?e:t}function nd(e,t,n,a){var i=Math.min(400,Math.max(20,zt(t.bpm,120))),o=[],s=t.limiter==="soft"||t.limiter==="lookahead"?t.limiter:"off",l=t.bypassMode==="hold"?"hold":"run",c=zt(t.preGain,1),d=Math.max(0,zt(t.crossfade,.012)),u=zt(t.maxDelaySeconds,void 0),p=e.createGain(),f=e.createGain(),m=e.createGain(),g=e.createGain(),b=null;t.modInput===!0&&(b=e.createGain(),b.channelCount=1,b.channelCountMode="explicit",b.channelInterpretation="discrete"),g.gain.value=0,p.connect(m),m.connect(f),g.connect(f);var h={node:null,status:"loading",error:null,disposed:!1,listeners:[],bpm:i,mUsers:0,lv:null,lvAt:0,clk:null},y=n(i);h.post=function(k){h.node?h.node.port.postMessage(k):h.disposed||(o.length>=gf&&(o=a().concat([{t:"tempo",bpm:h.bpm,when:0}]),h.mUsers>0&&o.push({t:"meter",on:!0})),o.push(k))};function x(k){var v=o.map(function($){var A=Object.assign({},$);return A.when>k||(A.when=0,A.t!=="clear"&&(A.snap=!0)),A});return o=[],v}h.emit=function(k){for(var v=0;v<h.listeners.length;v++)try{h.listeners[v](k)}catch($){typeof console<"u"&&console.error($)}},h.whenOf=function(k){return typeof k=="number"&&isFinite(k)&&k>0?k:0};var w=!1;h.tooFar=function(k){return typeof k=="number"&&k>e.currentTime+mf?(!w&&typeof console<"u"&&(w=!0,console.warn("nc-fx: ignoring a time "+Math.round(k-e.currentTime)+" s ahead of AudioContext time; convert clock times with toContextTime() (see followClock)")),!0):!1};var E=yf(e,t.moduleUrl).then(function(){if(!h.disposed){var k=Object.assign({bpm:i,bypassMode:l,limiter:s,preGain:c,maxDelaySeconds:u},y);k.pending=x(e.currentTime),h.node=new AudioWorkletNode(e,ff,{numberOfInputs:b?2:1,numberOfOutputs:1,outputChannelCount:[2],channelCount:2,channelCountMode:"explicit",channelInterpretation:"speakers",processorOptions:k}),h.node.port.onmessage=function($){var A=$.data;if(A&&A.t==="lv"&&h.mUsers>0)h.lv=A.d,h.lvAt=Gs();else if(A&&A.t==="clk"&&A.d)h.clk={beat:A.d[0],frame:A.d[1],perFrame:A.d[2],locked:A.d[3]===1,bar:A.d[4]||4};else if(A&&A.t==="perr"&&h.onPluginError&&A.d)for(var C=0;C<(A.n|0);C++)h.onPluginError(A.d[2*C],A.d[2*C+1])},p.connect(h.node),b&&b.connect(h.node,0,1),h.node.connect(g);var v=e.currentTime;v<=0||d===0?(m.gain.value=0,g.gain.value=1):(m.gain.setValueAtTime(1,v),m.gain.linearRampToValueAtTime(0,v+d),g.gain.setValueAtTime(0,v),g.gain.linearRampToValueAtTime(1,v+d)),h.status="ready"}},function(k){h.status="unavailable",o=[],h.error=k});h.meterOpen=function(){return h.disposed||h.status==="unavailable"?!1:(h.mUsers++===0&&h.post({t:"meter",on:!0}),!0)},h.meterClose=function(){h.mUsers!==0&&--h.mUsers===0&&(h.lv=null,h.disposed||h.post({t:"meter",on:!1}))},h.levels=function(){return h.lv&&Gs()-h.lvAt<vf?h.lv:null};var T={};return h.meter=function(k,v){if(T[k])return T[k];var $=0,A={in:0,out:0,gr:0,pos:null,hz:null},C={open:function(){return h.meterOpen()?($++,!0):!1},close:function(){$!==0&&($--,h.meterClose())},read:function(){var N=$>0?h.levels():null;return A.in=0,A.out=0,A.gr=0,A.pos=null,A.hz=null,N&&v(N,A),A}};return T[k]=C,C},h.core={input:p,output:f,modInput:b,ready:E,get status(){return h.status},get error(){return h.error},latencySamples:s==="lookahead"?Math.max(1,Math.round(.0015*e.sampleRate)):0,limiter:s,setTempo:function(k,v){var $=zt(k,NaN);!($>0)||h.disposed||h.tooFar(v)||(h.bpm=Math.min(400,Math.max(20,$)),h.post({t:"tempo",bpm:h.bpm,when:h.whenOf(v)}),h.emit({effect:null,key:"tempo",value:h.bpm}))},getTempo:function(){return h.bpm},setBeat:function(k,v){var $=zt(k,NaN);$!==$||h.disposed||h.tooFar(v)||h.post({t:"beat",beat:$,when:h.whenOf(v)})},freeRun:function(k){h.disposed||h.tooFar(k)||h.post({t:"free",when:h.whenOf(k)})},setBar:function(k,v){var $=Math.round(zt(k,NaN));!($>=1&&$<=16)||h.disposed||h.tooFar(v)||h.post({t:"bar",beats:$,when:h.whenOf(v)})},beatAt:function(k){var v=h.clk;if(!v)return null;var $=typeof k=="number"&&isFinite(k)?k:e.currentTime;return{beat:v.beat+($*e.sampleRate-v.frame)*v.perFrame,bpm:v.perFrame*60*e.sampleRate,locked:v.locked,beatsPerBar:v.bar}},clear:function(k){var v=k&&typeof k=="object"?k:{at:k};if(!(h.disposed||h.tooFar(v.at))){var $=zt(v.fadeMs,0);h.post({t:"clear",when:h.whenOf(v.at),fadeMs:$>0?Math.min(1e3,$):0})}},onChange:function(k){return h.listeners.push(k),function(){var v=h.listeners.indexOf(k);v>=0&&h.listeners.splice(v,1)}},dispose:function(){if(!h.disposed){if(h.disposed=!0,h.status="disposed",o=[],h.listeners.length=0,h.node){h.node.port.postMessage({t:"dispose"}),h.node.port.close();try{h.node.disconnect()}catch{}}[p,m,g,f,b].forEach(function(k){try{k&&k.disconnect()}catch{}})}}},h}var vf=250;function Gs(){return typeof performance<"u"&&performance.now?performance.now():Date.now()}function ad(e,t){t.in=e[0],t.out=e[1]}function id(e,t){return e&&typeof e.meter=="function"?e.meter(t):null}function wf(e,t){var n=t||{};if(n.slots)return kf(e,n);var a=zo(n.state),i=Array.from(no(a)),o=nd(e,n,function(){return{program:i}},function(){return[{t:"load",program:Array.from(no(a)),when:0}]}),s=o.core;function l(c){return a.chain[zi.indexOf(c)]}return s.setParam=function(c,d,u,p){var f=ai(c);if(!(!f||o.disposed||o.tooFar(p))){var m=l(f),g;if(d==="bypass")g=!!u;else{var b=Yc(f,d);if(!b)return;g=xt(b,u,In(b,m.dials))}return d==="bypass"?m.bypass=g:m.dials[d]=g,o.post({t:"p",i:Do[f][d],v:qo(f,d,g),when:o.whenOf(p)}),o.emit({effect:f,key:d,value:g}),Di(f).dials.forEach(function(h){if(!(!h.stepWhen||!h.stepWhen.some(function(w){return w.key===d}))){var y=m.dials[h.key],x=xt(h,y,In(h,m.dials));x!==y&&(m.dials[h.key]=x,o.post({t:"p",i:Do[f][h.key],v:qo(f,h.key,x),when:o.whenOf(p)}),o.emit({effect:f,key:h.key,value:x}))}}),g}},s.meter=function(){return o.meter("",ad)},s.getParam=function(c,d){var u=ai(c);if(u){var p=l(u);return d==="bypass"?p.bypass:p.dials[d]}},s.getState=function(){return yh(a)},s.setState=function(c,d){o.disposed||o.tooFar(d&&d.at)||(a=zo(c),o.post({t:"load",program:Array.from(no(a)),when:o.whenOf(d&&d.at)}),o.emit({effect:null,key:null,value:null}))},s}function kf(e,t){var n=t.slots===!0?ii:Math.max(1,Math.min(bf,Math.floor(+t.slots)||ii)),a=oa(t.state,n),i=1,o={},s={};function l(k){return!Gc(k.type)||Ee(k.type)!==null}function c(k){var v=Ee(k.type);return v&&v.plugin?v.plugin.engine:k.type}function d(k){return o[k.id]||(o[k.id]=i++),o[k.id]}function u(k){return k.filter(l).map(function(v){return{uid:d(v),type:c(v),program:at(v)}})}function p(){return a.chain.filter(l).map(function(k){return o[k.id]})}var f=u(a.chain),m=p(),g=null,b=nd(e,t,function(){return{slots:n,chain:f,order:m}},function(){return[{t:"sync",chain:u(a.chain),order:p(),when:0}].concat(g?[{t:"lfos",d:g,when:0}]:[])}),h=b.core;b.onPluginError=function(k,v){for(var $ in o)o[$]===k&&(s[$]=v,b.emit({effect:$,key:"error",value:v}))};function y(k){var v;for(v=0;v<a.chain.length;v++)if(a.chain[v].id===k)return a.chain[v];var $=Dr(k);if($){for(v=0;v<a.chain.length;v++)if(a.chain[v].type===$)return a.chain[v]}return null}function x(k,v){var $=d(k);b.post({t:"add",uid:$,type:c(k),when:v}),at(k).forEach(function(A){b.post({t:"ps",uid:$,k:A[0],v:A[1],when:v,snap:!0})})}function w(k){b.post({t:"order",uids:p(),when:k})}function E(k,v){var $={};a.chain.forEach(function(N){$[N.id]=N});var A=p().join();k.chain.forEach(function(N){var W=$[N.id];if(!l(N)){delete o[N.id];return}if(!W||W.type!==N.type||!o[N.id]){delete o[N.id],delete s[N.id],x(N,v);return}var R={};at(W).forEach(function(j){R[j[0]]=j[1]}),at(N).forEach(function(j){R[j[0]]!==j[1]&&b.post({t:"ps",uid:o[N.id],k:j[0],v:j[1],when:v})})});var C={};k.chain.forEach(function(N){C[N.id]=!0}),Object.keys(o).forEach(function(N){C[N]||delete o[N]}),Object.keys(s).forEach(function(N){C[N]||delete s[N]}),a=k,p().join()!==A&&w(v)}var T=h.dispose;return h.dispose=function(){T()},h.slots=n,h.meter=function(k){return k==null||k===""?b.meter("",ad):b.meter("#"+k,function(v,$){var A=y(k),C=A?o[A.id]:0,N=v[2];if(C){for(var W=3,R=0;R<N;R++,W+=4)if(v[W]===C){$.in=v[W+1],$.out=v[W+2],$.gr=v[W+3],A.type==="panner"?($.pos=$.gr>=.5?$.gr-2:null,$.gr=0):A.type==="filter"&&($.hz=$.gr>=1?$.gr:null,$.gr=0);return}}})},h.setParam=function(k,v,$,A){var C=y(k);if(!(!C||b.disposed||b.tooFar(A))){var N=Ee(C.type),W,R=null;if(!N)return v!=="bypass"?void 0:(C.bypass=!!$,b.emit({effect:C.id,key:v,value:C.bypass}),C.bypass);if(v==="bypass")W=!!$;else{for(var j=0;j<N.dials.length;j++)N.dials[j].key===v&&(R=N.dials[j]);if(!R)return;W=xt(R,$,In(R,C.dials))}var O={},te={};at(C).forEach(function(V){O[V[0]]=V[1]}),N.dials.forEach(function(V){V.stepWhen&&(te[V.key]=C.dials[V.key])}),v==="bypass"?C.bypass=W:C.dials[v]=W,N.dials.forEach(function(V){V.stepWhen&&(C.dials[V.key]=xt(V,C.dials[V.key],In(V,C.dials)))});var Q=b.whenOf(A),ee=o[C.id];return ee&&at(C).forEach(function(V){(O[V[0]]!==V[1]||R&&V[0]===R.k)&&b.post({t:"ps",uid:ee,k:V[0],v:V[1],when:Q})}),b.emit({effect:C.id,key:v,value:W}),Object.keys(te).forEach(function(V){V!==v&&C.dials[V]!==te[V]&&b.emit({effect:C.id,key:V,value:C.dials[V]})}),W}},h.getParam=function(k,v){var $=y(k);if($)return v==="bypass"?$.bypass:$.dials[v]},h.setPattern=function(k,v,$){var A=y(k);if(!(!A||!A.pattern||b.disposed||b.tooFar($))){var C=v&&typeof v=="object"?v:{},N=qr({levels:Array.isArray(C.levels)?C.levels:A.pattern.levels,shapes:Array.isArray(C.shapes)?C.shapes:A.pattern.shapes}),W={};at(A).forEach(function(O){W[O[0]]=O[1]}),A.pattern=N;var R=o[A.id],j=b.whenOf($);return R&&at(A).forEach(function(O){W[O[0]]!==O[1]&&b.post({t:"ps",uid:R,k:O[0],v:O[1],when:j})}),b.emit({effect:A.id,key:"pattern",value:JSON.parse(JSON.stringify(N))}),JSON.parse(JSON.stringify(N))}},h.getPattern=function(k){var v=y(k);return v&&v.pattern?JSON.parse(JSON.stringify(v.pattern)):void 0},h.setSource=function(k,v,$){var A=y(k),C=A&&Ee(A.type);if(!A||!C||!C.source||b.disposed||b.tooFar($))return!1;var N=Zc(A.type,v),W={};at(A).forEach(function(O){W[O[0]]=O[1]}),N?A.source=N:delete A.source;var R=o[A.id],j=b.whenOf($);return R&&at(A).forEach(function(O){W[O[0]]!==O[1]&&b.post({t:"ps",uid:R,k:O[0],v:O[1],when:j})}),b.emit({effect:A.id,key:"source",value:N===void 0?null:N}),N},h.getSource=function(k){var v=y(k);return v?v.source:void 0},h.setGlobalLfos=function(k){b.disposed||(g=Fh(k),b.post({t:"lfos",d:g,when:0}))},h.setGatePattern=function(k,v,$){var A=y(k),C=Qc(v);return!A||!A.pattern||!C||b.disposed||b.tooFar($)?!1:(Object.keys(C.dials).forEach(function(N){h.setParam(A.id,N,C.dials[N],$)}),h.setPattern(A.id,C.pattern,$),!0)},h.getState=function(){return JSON.parse(JSON.stringify(a))},h.setState=function(k,v){b.disposed||b.tooFar(v&&v.at)||(E(oa(k,n),b.whenOf(v&&v.at)),b.emit({effect:null,key:null,value:null}))},h.addEffect=function(k,v){var $=v||{},A=Br(k,a.chain);if(!(!A||a.chain.length>=n||b.disposed||b.tooFar($.at))){if($.dials){var C=oa({v:2,chain:[{id:A.id,type:A.type,dials:$.dials}]},1).chain[0];A.dials=C.dials}$.bypass===!0&&(A.bypass=!0);var N=a.chain.slice(),W=typeof $.index=="number"?Math.max(0,Math.min(N.length,$.index)):N.length;return N.splice(W,0,A),E({v:2,chain:N},b.whenOf($.at)),b.emit({effect:A.id,key:"chain",value:"add"}),A.id}},h.removeEffect=function(k,v){var $=y(k),A=v&&v.at;return!$||b.disposed||b.tooFar(A)?!1:(E({v:2,chain:a.chain.filter(function(C){return C!==$})},b.whenOf(A)),b.emit({effect:$.id,key:"chain",value:"remove"}),!0)},h.moveEffect=function(k,v,$){var A=y(k),C=$&&$.at;if(!A||b.disposed||b.tooFar(C))return!1;var N=Uh(a.chain,a.chain.indexOf(A),v);return N===a.chain?!1:(E({v:2,chain:N},b.whenOf(C)),b.emit({effect:A.id,key:"chain",value:"move"}),!0)},h.getChain=function(){return a.chain.map(function(k){var v={id:k.id,type:k.type,name:Wh(k),bypass:k.bypass};if(k.plugin){var $=s[k.id]||0,A=!l(k)||$===5;v.plugin={id:k.plugin.id,version:k.plugin.version,url:k.plugin.url,name:k.plugin.name,status:A?"missing":$?"failed":"ready"},$&&!A&&(v.plugin.error=js[$]||js[2])}return v})},h.toAstrid=function(){return Jh(a)},h}function Ks(e,t){return typeof e=="number"?e:e?typeof e.bpmAt=="function"?+e.bpmAt(t||0):typeof e.bpm=="number"?e.bpm:NaN:NaN}function xf(e,t,n){var a=n||{},i=a.mapper&&typeof a.mapper.toContextTime=="function"?a.mapper:null,o=typeof a.toAudioTime=="function"?a.toAudioTime:i?function(h){return i.toContextTime(h)}:t&&t.timebase==="shared"?null:function(h){return h},s=typeof a.now=="function"?a.now:i&&typeof i.sharedNow=="function"?function(){return i.sharedNow()}:null,l=t&&t.transport?t.transport:t,c=l&&l.tempo?l.tempo:l,d=!1;function u(h){if(!o){!d&&typeof console<"u"&&(d=!0,console.warn("nc-fx followClock: a shared clock needs { mapper } (AudioClockMapper) or { toAudioTime }; applying tempo changes at once"));return}if(!(!l||typeof l.timeAt!="function"||typeof h!="number")){var y=o(l.timeAt(h));return typeof y=="number"&&isFinite(y)?y:void 0}}function p(){var h=s&&l&&typeof l.beatAt=="function"?l.beatAt(s()):NaN;if(!isFinite(h)){var y=l&&typeof l.bpm=="number"?l.bpm:Ks(c,0);y>0&&e.setTempo(y);return}var x=Ks(c,h);x>0&&e.setTempo(x);for(var w=c&&(c.points||c.tempoPoints)||[],E=0;E<w.length;E++){var T=w[E];if(T.beat>h&&T.bpm>0){var k=u(T.beat);k!==void 0&&e.setTempo(T.bpm,k)}}}var f=typeof e.setBeat=="function";function m(){var h=l&&l.meter,y=h&&typeof h.beatsPerBar=="number"?h.beatsPerBar:0;f&&y>=1&&typeof e.setBar=="function"&&e.setBar(y)}function g(h){if(!(!o||typeof h!="number"||!isFinite(h))){var y=o(h);return typeof y=="number"&&isFinite(y)?y:void 0}}function b(){if(f){if(m(),!l||!l.running){e.freeRun();return}var h=s&&typeof l.beatAt=="function"?l.beatAt(s()):NaN;isFinite(h)&&e.setBeat(h,u(h))}}return p(),b(),!t||typeof t.onChange!="function"?function(){}:t.onChange(function(h){h&&(h.kind==="tempo"&&h.bpm>0?e.setTempo(h.bpm,u(h.atBeat)):h.kind==="snapshot"?(p(),b()):h.kind==="start"?(p(),f&&typeof h.beat=="number"&&isFinite(h.beat)&&(m(),e.setBeat(h.beat,g(h.at)))):h.kind==="stop"&&f&&e.freeRun(g(h.at)))})}const $f="/lucy/assets/worklet-CWLpaBbc.js";var Mf="nc-ui",Af={color:{paper:"#F5F5F5",ink:"#242424","ink-label":"#242424",white:"#FFFFFF",ivory:"#FBFBFB",surf:"#EAEAEA",accent:"#003153","accent-wash":"rgba(0,49,83,0.07)","astrid-orange":"#EB512E","petra-blue":"#0A94D6","olive-green":"#8A9230","hacks-grey":"#8C8C8C","lucy-purple":"#9B30FF","calliope-pink":"#FC409F","aria-magma":"#FF2A3D","vane-indigo":"#3A2FB0","layers-slate":"#6282AD","layers-mauve":"#9A7096","layers-clay":"#A87062","layers-sand":"#987B4B","ramp-1":"#B5B5B5","ramp-2":"#9E9E9E","ramp-3":"#878787","ramp-4":"#707070","ramp-5":"#5A5A5A","ramp-6":"#434343","ramp-7":"#2C2C2C","looper-gray":"#3F4448","triki-charcoal":"#2E2E2E","nyx-amber":"#BF8001","paper-bright":"#FCFCFC","accent-pad":"#1A6193","accent-velocity-min":"#477399","strip-3":"#E9E9E9","strip-4":"#E4E4E4","strip-5":"#DFDFDF","strip-6":"#DADADA","strip-7":"#D5D5D5","strip-8":"#D0D0D0","shade-1":"#F3F3F3","shade-2":"#EEEEEE","shade-3":"#E9E9E9","shade-4":"#E4E4E4","shade-5":"#FAFAFA","shade-6":"#EDEDED","shade-7":"#E0E0E0","shade-8":"#D3D3D3","sub-0":"#595959","sub-1":"#575757","sub-2":"#555555","sub-3":"#535353","sub-4":"#515151","div-0":"#DDDDDD","div-1":"#F2F2F2","div-2":"#E5E5E5","div-3":"#D8D8D8","div-4":"#CCCCCC",drawer:"#F1F1F1","mf-1":"#F2F2F2","mf-2":"#EFEFEF","mf-3":"#ECECEC","mf-4":"#E8E8E8","skeleton-hi":"#F0F0F0","map-off":"#9F9F9F",red:"hsl(8 55% 44%)","red-soft":"hsl(8 55% 44% / .5)","red-tension":"#A04A3F",amber:"#9A6B34","amber-stale":"hsl(38 50% 38%)",slate:"#56688C",plum:"#774A84","filter-blue":"#3E6FB0","filter-accent":"#315873","filter-red":"#B8443A","eq-blue-gray":"#B3C2D2","tw-gray-50":"oklch(98.5% 0.002 247.839)","tw-gray-100":"oklch(96.7% 0.003 264.542)","tw-gray-600":"oklch(44.6% 0.03 256.802)","tw-gray-700":"oklch(37.3% 0.034 259.733)","tw-gray-800":"oklch(27.8% 0.033 256.848)","tw-gray-900":"oklch(21% 0.034 264.665)","tw-red-500":"oklch(63.7% 0.237 25.331)","tw-red-600":"oklch(57.7% 0.245 27.325)","tw-red-700":"oklch(50.5% 0.213 27.518)","tw-red-50":"oklch(97.1% 0.013 17.38)","tw-red-300":"oklch(80.8% 0.114 19.571)","tw-red-400":"oklch(70.4% 0.191 22.216)",black:"#000000"}},Rr={"surface-page":"#F5F5F5",text:"#242424","text-sub":"#595959","brand-ink":"#2E2E2E",divider:"#DDDDDD","surface-raised":"#EAEAEA",accent:"#003153","accent-tint":"#D8DDE2","accent-soft":"rgba(0,49,83,0.1)","accent-faint":"rgba(0,49,83,0.35)","on-accent":"#F5F5F5",danger:"hsl(8 55% 44%)","danger-soft":"hsl(8 55% 44% / .5)",warning:"#9A6B34","warning-text":"hsl(38 50% 38%)","module-bg-adjacent-1":"#F3F3F3","module-bg-adjacent-2":"#EEEEEE","module-bg-adjacent-3":"#E9E9E9","module-bg-adjacent-4":"#E4E4E4","module-bg-stack-1":"#FAFAFA","module-bg-stack-2":"#EDEDED","module-bg-stack-3":"#E0E0E0","module-bg-stack-4":"#D3D3D3","module-sub-stack-1":"#575757","module-sub-stack-2":"#555555","module-sub-stack-3":"#535353","module-sub-stack-4":"#515151","module-div-stack-1":"#F2F2F2","module-div-stack-2":"#E5E5E5","module-div-stack-3":"#D8D8D8","module-div-stack-4":"#CCCCCC","module-pad":"24px","module-pad-y-desktop":"28px","module-pad-x-desktop":"32px","module-pad-x-slim":"14px","module-slim-column":"120px","stack-card-pad-y":"20px","section-gap":"48px","section-rule-gap":"40px","font-ui":"'Inter', 'Geist', sans-serif","font-readout":"'IBM Plex Mono', monospace","title-size":"24px","title-size-slim":"18px","title-weight":"400","title-tracking":"-.01em","label-size":"11px","label-weight":"500","label-tracking":".14em","readout-size":"12px","readout-size-small":"11px","body-size":"13px","slider-track":"#DDDDDD","slider-progress":"#003153","slider-thumb":"#242424","slider-thumb-size":"11px","focus-ring":"#003153",playhead:"#003153","playhead-width":"2px","playhead-offset":"1px","slot-size":"14px","slot-span":"60px","slot-block":"48px","beat-gap":"8px","row-inset":"8px","marker-width":"4px","slot-radius":"2px","slot-gap":"2px","slot-font-size":"9px","slot-filled-bg":"#EAEAEA","slot-active-bg":"#003153","slot-active-ink":"#F5F5F5","slot-dot":"3px","slot-dot-playing":"5px","sparkle-size":"14px","sparkle-icon-size":"12px","label-on-fill-dark":"#242424","label-on-fill-light":"#FFFFFF","skeleton-highlight":"#F0F0F0","transition-feedback":".15s","motion-fade":".2s","motion-fade-easing":"ease","motion-fade-out":".25s","motion-fade-out-easing":"ease-out","motion-slide":".22s","motion-slide-easing":"ease-out","motion-press-easing":"ease-out","motion-thumb":".15s","motion-thumb-easing":"ease","motion-meter-rise":"0s","motion-meter-fall":".2s","motion-meter-easing":"linear","motion-meter-hold":"1.5s","meter-fill":"#1A6193","meter-peak":"rgba(26,97,147,0.4)","meter-hold-mark":"#003153","meter-clip":"hsl(8 55% 44%)","meter-track":"#DDDDDD","meter-width":"8px","clip-size":"6px","fx-level-bar":"3px","fx-level-height":"20px","fx-level-fold-length":"48px","fx-level-in":"#1A6193","fx-level-out":"#003153","fx-level-hot":"#EB512E","fader-height":"148px","fader-cap-width":"28px","fader-cap-height":"14px","fader-cap":"#242424","fader-cap-line":"#F5F5F5","fader-cap-master":"#003153","strip-bg":"#F3F3F3","strip-alt-bg":"#EEEEEE","strip-shade-1":"#F3F3F3","strip-shade-2":"#EEEEEE","strip-shade-3":"#E9E9E9","strip-shade-4":"#E4E4E4","strip-shade-5":"#DFDFDF","strip-shade-6":"#DADADA","strip-shade-7":"#D5D5D5","strip-shade-8":"#D0D0D0","strip-divider":"#DDDDDD","strip-hacks-text":"#8C8C8C","fader-track":"rgba(36,36,36,0.25)","strip-width":"88px","strip-width-master":"112px","fx-card-width":"232px","strip-fold-width":"40px","eq-graph-height":"168px","eq-graph-height-max":"248px","level-steps-height":"96px","level-steps-height-max":"192px","level-steps-curve":"#003153","level-steps-bar":"rgba(0,49,83,0.14)","level-steps-free":"#56688C","eq-node-size":"8px","eq-graph-bg":"#FCFCFC","eq-curve":"#003153","eq-fill":"#3E6FB0","eq-grid":"#DDDDDD","eq-spectrum":"#56688C","eq-band-1":"#8A9230","eq-band-2":"#EB512E","eq-band-3":"#0A94D6","eq-band-4":"#9B30FF","eq-band-5":"#BF8001","eq-panel-layer":"10","fx-fold-width":"120px","fx-fold-width-slim":"60px","head-margin-compact":"12px","scale-size":"9px","focus-width":"1px","focus-width-strong":"2px","target-min":"44px","target-min-coarse":"44px",hairline:"1px","rule-strong":"2px","trigger-dot":"6px","filter-lowpass":"#3E6FB0","filter-highpass":"#315873","filter-bandpass":"#B8443A","curve-stroke":"1.5","trace-stroke":"1.25","grid-stroke":"1","toast-bg":"#242424","toast-text":"#F5F5F5","toast-action":"#FFFFFF","toast-font-size":"12px","toast-pad-x":"16px","toast-gap":"8px","toast-radius":"2px","toast-offset":"16px","toast-anchor-gap":"8px","toast-target":"44px","move-size":"32px","move-icon":"16px","move-gap":"4px","move-row-gap":"8px","move-label-width":"64px","on-danger":"#F5F5F5","dialog-scrim":"rgba(36,36,36,0.35)","fill-rack":"#E2E2E2","fill-panel":"#FCFCFC","fill-cell":"#E4E4E4","fill-radius":"6px","fill-cell-radius":"3px","fill-gutter":"4px","dialog-width":"320px","dialog-pad":"16px","dialog-gap":"12px","dialog-button-gap":"8px","dialog-radius":"2px","dialog-leading":"1.35","module-gap":"8px","control-gap":"4px","header-gap":"12px","head-margin":"32px","name-width":"48px","slider-pitch":"20px","knob-size":"20px","display-height":"96px","button-tracking":".2em","button-pad-y":"12px","fx-name-weight":"700","label-leading":"1.35","motion-press":".1s","control-weight":"400","tab-size":"12px","tab-pad-y":"6px","tab-mark":"2px","select-pad-end":"18px","select-mark":"8px","select-mark-h":"4px","select-mark-inset":"3px","page-head-layer":"20","page-head-bg":"#FCFCFC","instrument-astrid":"#EB512E","instrument-petra":"#0A94D6","instrument-olive":"#8A9230","instrument-lucy":"#9B30FF","instrument-nyx":"#BF8001","instrument-calliope":"#FC409F","instrument-looper":"#3F4448","slider-ramp-1":"#B5B5B5","slider-ramp-2":"#9E9E9E","slider-ramp-3":"#878787","slider-ramp-4":"#707070","slider-ramp-5":"#5A5A5A","slider-ramp-6":"#434343","slider-ramp-7":"#2C2C2C","instrument-vane":"#3A2FB0","instrument-aria":"#FF2A3D","layer-1":"#6282AD","layer-2":"#9A7096","layer-3":"#A87062","layer-4":"#987B4B","page-title-size":"15px","page-title-tracking":".28em","page-sub-size":"14px","page-sub-gap":"8px","page-action-gap":"24px","page-pad-x":"24px","page-pad-x-md":"48px","page-pad-x-xl":"64px","page-pad-y":"32px","page-pad-y-md":"48px","page-head-gap":"32px","page-head-gap-md":"48px","page-body-gap":"16px","page-body-gap-lg":"48px"},ri={synth:{"key-white":"#FBFBFB","key-black":"#242424","key-hint-on-dark":"#F5F5F5","key-on":"#1A6193","key-held-base":"#FFFFFF","keybed-height":"64px","curve-label-font":"monospace","curve-label-size":"8px","slim-curve-width":"48px"},meaning:{"area-1":"#F2F2F2","area-2":"#EFEFEF","area-3":"#ECECEC","area-4":"#E8E8E8",intimacy:"#003153",energy:"#9A6B34",tension:"#A04A3F",ambiguity:"#56688C",movement:"#774A84",highlight:"rgba(0,49,83,0.07)"},situation:{"drawer-bg":"#F1F1F1","drawer-width":"600px","map-marker-off":"#9F9F9F","chart-tick-size":"10px","chart-tooltip-size":"11px"},rhythm:{"step-cell-off":"#F5F5F5","step-cell-on":"#1A6193","step-cell-ink":"#F5F5F5","step-cell-accent":"#242424","step-cell-size":"14px","step-gap":"2px",playhead:"#003153","track-mute":"#595959","track-solo":"#003153","velocity-bar":"#003153","velocity-min":"#477399","velocity-max":"#003153","accent-mark":"#F5F5F5","accent-mark-size":"3px","step-mark-size":"9px","step-mark-inset":"2px","bar-accent":"#242424","lane-1":"#242424","lane-2":"#003153","lane-3":"#9A6B34","lane-4":"#595959","sparkle-gap":"6px","morph-max":"40px","morph-min":"24px","morph-readout":"34px","brand-size":"15px","brand-tracking":".28em","brand-weight":"500","brand-sub-size":"14px","brand-sub-gap":"8px"}},Ef={"surprise-fill":"#EAEAEA","surprise-ink":"#242424","surprise-on":"#003153","surprise-on-ink":"#F5F5F5","velocity-fill":"#1A6193"},It={"label-min-contrast":4.5,"surprise-saturation":[.85,1],"surprise-lightness":[.5,.6],"surprise-min-hue-gap":60,"surprise-on-lightness":.27,"surprise-on-max-saturation":.75,"velocity-range":[.05,1],"toast-duration":5500},Sf={light:{color:Af.color,semantic:Rr,component:ri,runtime:Ef},dark:{color:{paper:"#1E1D1C",ink:"#E8E7E6","ink-label":"#242424",white:"#FFFFFF",ivory:"#CFCECD",surf:"#4C4B4A",accent:"#77B5E2","accent-wash":"rgba(119,181,226,0.07)","astrid-orange":"#EB512E","petra-blue":"#5AC4F7","olive-green":"#9CA536","hacks-grey":"#8C8C8C","lucy-purple":"#B566FF","calliope-pink":"#FD7CBD","aria-magma":"#FF2A3D","vane-indigo":"#8F86F0","layers-slate":"#87A7D0","layers-mauve":"#BE95BA","layers-clay":"#CC9587","layers-sand":"#BCA072","ramp-1":"#5C5C5C","ramp-2":"#707070","ramp-3":"#868686","ramp-4":"#9C9C9C","ramp-5":"#B3B3B3","ramp-6":"#C9C9C9","ramp-7":"#E0E0E0","looper-gray":"#A9AFB4","triki-charcoal":"#BFBEBD","nyx-amber":"#FEAA02","paper-bright":"#1A1918","accent-pad":"#4B91C3","accent-velocity-min":"#5A8FB5","strip-3":"#343332","strip-4":"#373635","strip-5":"#3A3938","strip-6":"#3D3C3B","strip-7":"#403F3E","strip-8":"#434241","shade-1":"#272625","shade-2":"#302F2E","shade-3":"#393837","shade-4":"#424140","shade-5":"#191817","shade-6":"#262524","shade-7":"#333231","shade-8":"#403F3E","sub-0":"#AFAEAD","sub-1":"#AFAEAD","sub-2":"#939291","sub-3":"#A1A09F","sub-4":"#B1B0AF","div-0":"#4F4E4D","div-1":"#242322","div-2":"#31302F","div-3":"#3E3D3C","div-4":"#4B4A49",drawer:"#222120","mf-1":"#21201F","mf-2":"#242322","mf-3":"#272625","mf-4":"#2B2A29","skeleton-hi":"#292827","map-off":"#6F6E6D",red:"#DD7D6E","red-soft":"rgba(221, 125, 110, 0.5)","red-tension":"#D18075",amber:"#CC985C","amber-stale":"#D3AC69",slate:"#90A0C1",plum:"#BB93C8","filter-blue":"#6E9CD8","filter-accent":"#6597BA","filter-red":"#DC746A","eq-blue-gray":"#B3C2D2","tw-gray-50":"#1B1A19","tw-gray-100":"#232221","tw-gray-600":"#A6A5A4","tw-gray-700":"#BFBEBD","tw-gray-800":"#D5D4D3","tw-gray-900":"#E8E7E6","tw-red-500":"#ED645A","tw-red-600":"#EB7870","tw-red-700":"#EA8C86","tw-red-50":"#351E1D","tw-red-300":"#853832","tw-red-400":"#CC3D33",black:"#000000"},semantic:{"surface-page":"#1E1D1C",text:"#E8E7E6","text-sub":"#AFAEAD","brand-ink":"#BFBEBD",divider:"#4F4E4D","surface-raised":"#4C4B4A",accent:"#77B5E2","accent-tint":"#292F34","accent-soft":"rgba(119,181,226,0.1)","accent-faint":"rgba(119,181,226,0.35)","on-accent":"#1E1D1C",danger:"#DD7D6E","danger-soft":"rgba(221, 125, 110, 0.5)",warning:"#CC985C","warning-text":"#D3AC69","module-bg-adjacent-1":"#272625","module-bg-adjacent-2":"#302F2E","module-bg-adjacent-3":"#393837","module-bg-adjacent-4":"#424140","module-bg-stack-1":"#191817","module-bg-stack-2":"#262524","module-bg-stack-3":"#333231","module-bg-stack-4":"#403F3E","module-sub-stack-1":"#AFAEAD","module-sub-stack-2":"#939291","module-sub-stack-3":"#A1A09F","module-sub-stack-4":"#B1B0AF","module-div-stack-1":"#242322","module-div-stack-2":"#31302F","module-div-stack-3":"#3E3D3C","module-div-stack-4":"#4B4A49","module-pad":"24px","module-pad-y-desktop":"28px","module-pad-x-desktop":"32px","module-pad-x-slim":"14px","module-slim-column":"120px","stack-card-pad-y":"20px","section-gap":"48px","section-rule-gap":"40px","font-ui":"'Inter', 'Geist', sans-serif","font-readout":"'IBM Plex Mono', monospace","title-size":"24px","title-size-slim":"18px","title-weight":"400","title-tracking":"-.01em","label-size":"11px","label-weight":"500","label-tracking":".14em","readout-size":"12px","readout-size-small":"11px","body-size":"13px","slider-track":"#4F4E4D","slider-progress":"#77B5E2","slider-thumb":"#E8E7E6","slider-thumb-size":"11px","focus-ring":"#77B5E2",playhead:"#77B5E2","playhead-width":"2px","playhead-offset":"1px","slot-size":"14px","slot-span":"60px","slot-block":"48px","beat-gap":"8px","row-inset":"8px","marker-width":"4px","slot-radius":"2px","slot-gap":"2px","slot-font-size":"9px","slot-filled-bg":"#4C4B4A","slot-active-bg":"#77B5E2","slot-active-ink":"#1E1D1C","slot-dot":"3px","slot-dot-playing":"5px","sparkle-size":"14px","sparkle-icon-size":"12px","label-on-fill-dark":"#242424","label-on-fill-light":"#FFFFFF","skeleton-highlight":"#292827","transition-feedback":".15s","motion-fade":".2s","motion-fade-easing":"ease","motion-fade-out":".25s","motion-fade-out-easing":"ease-out","motion-slide":".22s","motion-slide-easing":"ease-out","motion-press-easing":"ease-out","motion-thumb":".15s","motion-thumb-easing":"ease","motion-meter-rise":"0s","motion-meter-fall":".2s","motion-meter-easing":"linear","motion-meter-hold":"1.5s","meter-fill":"#77B5E2","meter-peak":"rgba(75,145,195,0.4)","meter-hold-mark":"#77B5E2","meter-clip":"#DD7D6E","meter-track":"#4F4E4D","meter-width":"8px","clip-size":"6px","fx-level-bar":"3px","fx-level-height":"20px","fx-level-fold-length":"48px","fx-level-in":"#4B91C3","fx-level-out":"#77B5E2","fx-level-hot":"#EB512E","fader-height":"148px","fader-cap-width":"28px","fader-cap-height":"14px","fader-cap":"#E8E7E6","fader-cap-line":"#1E1D1C","fader-cap-master":"#77B5E2","strip-bg":"#272625","strip-alt-bg":"#302F2E","strip-shade-1":"#272625","strip-shade-2":"#302F2E","strip-shade-3":"#343332","strip-shade-4":"#373635","strip-shade-5":"#3A3938","strip-shade-6":"#3D3C3B","strip-shade-7":"#403F3E","strip-shade-8":"#434241","strip-divider":"#4F4E4D","strip-hacks-text":"#8C8C8C","fader-track":"rgba(232,231,230,0.25)","strip-width":"88px","strip-width-master":"112px","fx-card-width":"232px","strip-fold-width":"40px","eq-graph-height":"168px","eq-graph-height-max":"248px","level-steps-height":"96px","level-steps-height-max":"192px","level-steps-curve":"#77B5E2","level-steps-bar":"rgba(119,181,226,0.14)","level-steps-free":"#90A0C1","eq-node-size":"8px","eq-graph-bg":"#1A1918","eq-curve":"#B3C2D2","eq-fill":"#B3C2D2","eq-grid":"#4F4E4D","eq-spectrum":"#90A0C1","eq-band-1":"#9CA536","eq-band-2":"#EB512E","eq-band-3":"#5AC4F7","eq-band-4":"#B566FF","eq-band-5":"#FEAA02","eq-panel-layer":"10","fx-fold-width":"120px","fx-fold-width-slim":"60px","head-margin-compact":"12px","scale-size":"9px","focus-width":"1px","focus-width-strong":"2px","target-min":"44px","target-min-coarse":"44px",hairline:"1px","rule-strong":"2px","trigger-dot":"6px","filter-lowpass":"#6E9CD8","filter-highpass":"#6597BA","filter-bandpass":"#DC746A","curve-stroke":"1.5","trace-stroke":"1.25","grid-stroke":"1","toast-bg":"#403F3E","toast-text":"#E8E7E6","toast-action":"#FFFFFF","toast-font-size":"12px","toast-pad-x":"16px","toast-gap":"8px","toast-radius":"2px","toast-offset":"16px","toast-anchor-gap":"8px","toast-target":"44px","move-size":"32px","move-icon":"16px","move-gap":"4px","move-row-gap":"8px","move-label-width":"64px","on-danger":"#1E1D1C","dialog-scrim":"rgba(0,0,0,0.55)","fill-rack":"#141312","fill-panel":"#2C2B2A","fill-cell":"#383736","fill-radius":"6px","fill-cell-radius":"3px","fill-gutter":"4px","dialog-width":"320px","dialog-pad":"16px","dialog-gap":"12px","dialog-button-gap":"8px","dialog-radius":"2px","dialog-leading":"1.35","module-gap":"8px","control-gap":"4px","header-gap":"12px","head-margin":"32px","name-width":"48px","slider-pitch":"20px","knob-size":"20px","display-height":"96px","button-tracking":".2em","button-pad-y":"12px","fx-name-weight":"700","label-leading":"1.35","motion-press":".1s","control-weight":"400","tab-size":"12px","tab-pad-y":"6px","tab-mark":"2px","select-pad-end":"18px","select-mark":"8px","select-mark-h":"4px","select-mark-inset":"3px","page-head-layer":"20","page-head-bg":"#1A1918","instrument-astrid":"#EB512E","instrument-petra":"#5AC4F7","instrument-olive":"#9CA536","instrument-lucy":"#B566FF","instrument-nyx":"#FEAA02","instrument-calliope":"#FD7CBD","instrument-looper":"#A9AFB4","slider-ramp-1":"#5C5C5C","slider-ramp-2":"#707070","slider-ramp-3":"#868686","slider-ramp-4":"#9C9C9C","slider-ramp-5":"#B3B3B3","slider-ramp-6":"#C9C9C9","slider-ramp-7":"#E0E0E0","instrument-vane":"#8F86F0","instrument-aria":"#FF2A3D","layer-1":"#87A7D0","layer-2":"#BE95BA","layer-3":"#CC9587","layer-4":"#BCA072","page-title-size":"15px","page-title-tracking":".28em","page-sub-size":"14px","page-sub-gap":"8px","page-action-gap":"24px","page-pad-x":"24px","page-pad-x-md":"48px","page-pad-x-xl":"64px","page-pad-y":"32px","page-pad-y-md":"48px","page-head-gap":"32px","page-head-gap-md":"48px","page-body-gap":"16px","page-body-gap-lg":"48px"},component:{synth:{"key-white":"#CFCECD","key-black":"#0F0E0D","key-hint-on-dark":"#E8E7E6","key-on":"#4B91C3","key-held-base":"#FFFFFF","keybed-height":"64px","curve-label-font":"monospace","curve-label-size":"8px","slim-curve-width":"48px"},meaning:{"area-1":"#21201F","area-2":"#242322","area-3":"#272625","area-4":"#2B2A29",intimacy:"#77B5E2",energy:"#CC985C",tension:"#D18075",ambiguity:"#90A0C1",movement:"#BB93C8",highlight:"rgba(119,181,226,0.07)"},situation:{"drawer-bg":"#222120","drawer-width":"600px","map-marker-off":"#6F6E6D","chart-tick-size":"10px","chart-tooltip-size":"11px"},rhythm:{"step-cell-off":"#1E1D1C","step-cell-on":"#4B91C3","step-cell-ink":"#1E1D1C","step-cell-accent":"#E8E7E6","step-cell-size":"14px","step-gap":"2px",playhead:"#77B5E2","track-mute":"#AFAEAD","track-solo":"#77B5E2","velocity-bar":"#77B5E2","velocity-min":"#5A8FB5","velocity-max":"#77B5E2","accent-mark":"#1E1D1C","accent-mark-size":"3px","step-mark-size":"9px","step-mark-inset":"2px","bar-accent":"#E8E7E6","lane-1":"#E8E7E6","lane-2":"#77B5E2","lane-3":"#CC985C","lane-4":"#AFAEAD","sparkle-gap":"6px","morph-max":"40px","morph-min":"24px","morph-readout":"34px","brand-size":"15px","brand-tracking":".28em","brand-weight":"500","brand-sub-size":"14px","brand-sub-gap":"8px"}},runtime:{"surprise-fill":"#4C4B4A","surprise-ink":"#E8E7E6","surprise-on":"#77B5E2","surprise-on-ink":"#1E1D1C","velocity-fill":"#4B91C3"}}},Ys=[{id:"prussian",name:"Prussian",about:"True greys and Prussian blue.",default:!0,swatch:{light:{paper:"#F5F5F5",surf:"#EAEAEA",accent:"#003153"},dark:{paper:"#1E1D1C",surf:"#4C4B4A",accent:"#77B5E2"}}},{id:"graphite",name:"Graphite",about:"Pure mono: only the instruments carry colour.",swatch:{light:{paper:"#F5F5F5",surf:"#EAEAEA",accent:"#2E2E2E"},dark:{paper:"#1D1D1D",surf:"#4B4B4B",accent:"#D9D9D9"}}},{id:"oxide",name:"Oxide",about:"Warm stone grey with a tape-oxide brown accent.",swatch:{light:{paper:"#F7F5F3",surf:"#ECE9E7",accent:"#5E3420"},dark:{paper:"#211C18",surf:"#504A45",accent:"#C9997A"}}},{id:"steel",name:"Steel",about:"Cool charcoal with a steel-blue accent.",swatch:{light:{paper:"#F3F5F8",surf:"#E8EAED",accent:"#2F5878"},dark:{paper:"#181E24",surf:"#454C54",accent:"#8FB4D6"}}},{id:"verdigris",name:"Verdigris",about:"Cool blue-grey like weathered copper, with a deep teal accent.",swatch:{light:{paper:"#F2F6F7",surf:"#E6EBEC",accent:"#0C4C56"},dark:{paper:"#161F21",surf:"#434E4F",accent:"#60B0BE"}}}],tn=e=>`--${Mf}-${e}`,od="data-nc-theme",Xs="nc-ui-theme-change",Tf="(prefers-color-scheme: dark)",rd=e=>e?.documentElement??null,sd=e=>e?.defaultView?.matchMedia?.(Tf)??null,Lf=e=>e==="light"||e==="dark"?e:"system";function Cf(e=globalThis.document){return Lf(rd(e)?.getAttribute(od))}function Ro(e=globalThis.document){let t=Cf(e);return t!=="system"?t:sd(e)?.matches?"dark":"light"}var Qs="data-nc-skin";(Ys.find(e=>e.default)??Ys[0])?.id;function ld(e,t=globalThis.document){let n=rd(t);if(!n)return()=>{};let a=()=>`${Ro(t)} ${n.getAttribute(Qs)??""}`,i=a(),o=()=>{let d=a();d!==i&&(i=d,e(Ro(t)))},s=t.defaultView?.MutationObserver,l=s?new s(o):null;l?.observe(n,{attributes:!0,attributeFilter:[od,Qs]});let c=sd(t);return c?.addEventListener?.("change",o),t.addEventListener(Xs,o),()=>{l?.disconnect(),c?.removeEventListener?.("change",o),t.removeEventListener(Xs,o)}}var Io=Rr["label-on-fill-dark"],Zs=Rr["label-on-fill-light"],Ff=It["label-min-contrast"],Nf=/^#[0-9a-f]{6}$/i,zf=e=>typeof e=="string"&&Nf.test(e),Ga=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,"0");function Js(e,t,n){e=(e%360+360)%360,t=Math.max(0,Math.min(1,t)),n=Math.max(0,Math.min(1,n));let a=t*Math.min(n,1-n),i=o=>{let s=(o+e/30)%12;return n-a*Math.max(-1,Math.min(s-3,9-s,1))};return`#${Ga(i(0)*255)}${Ga(i(8)*255)}${Ga(i(4)*255)}`}function cd(e){let[t,n,a]=[1,3,5].map(d=>parseInt(e.slice(d,d+2),16)/255),i=Math.max(t,n,a),o=Math.min(t,n,a),s=(i+o)/2,l=i-o;if(!l)return{h:0,s:0,l:s};let c=l/(1-Math.abs(2*s-1));return{h:((i===t?60*((n-a)/l%6):i===n?60*((a-t)/l+2):60*((t-n)/l+4))+360)%360,s:c,l:s}}function el(e){let[t,n,a]=[1,3,5].map(i=>{let o=parseInt(e.slice(i,i+2),16)/255;return o<=.03928?o/12.92:((o+.055)/1.055)**2.4});return .2126*t+.7152*n+.0722*a}function Po(e,t){let[n,a]=[el(e),el(t)].sort((i,o)=>o-i);return(n+.05)/(a+.05)}var si=e=>Po(e,Io)>=Po(e,Zs)?Io:Zs;function dd(e,t,n,a=Ff){let i=Js(e,t,n),o=si(i)===Io?1:-1;for(let s=0;s<40&&Po(i,si(i))<a;s++)n+=o*.01,i=Js(e,t,n);return i}function Df(e){let{h:t,s:n}=cd(e),a=dd(t,Math.min(n,It["surprise-on-max-saturation"]),It["surprise-on-lightness"]);return{fill:e,ink:si(e),on:a,onInk:si(a)}}var qf=(e,t)=>{let n=Math.abs(e-t)%360;return Math.min(n,360-n)};function Bf(e,t=Math.random){let[n,a]=It["surprise-saturation"],[i,o]=It["surprise-lightness"],s=It["surprise-min-hue-gap"],l=zf(e)?cd(e).h:null,c=t()*360;return l!==null&&qf(c,l)<s&&(c=(l+s+t()*(360-2*s))%360),dd(c,n+t()*(a-n),i+t()*(o-i))}function Rf(e){if(!e)return null;let t=Df(e);return{[tn("surprise-fill")]:t.fill,[tn("surprise-ink")]:t.ink,[tn("surprise-on")]:t.on,[tn("surprise-on-ink")]:t.onInk}}var If=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,Pf=e=>e<=.0031308?12.92*e:1.055*e**(1/2.4)-.055;function tl(e){let[t,n,a]=[1,3,5].map(l=>If(parseInt(e.slice(l,l+2),16)/255)),i=Math.cbrt(.4122214708*t+.5363325363*n+.0514459929*a),o=Math.cbrt(.2119034982*t+.6806995451*n+.1073969566*a),s=Math.cbrt(.0883024619*t+.2817188376*n+.6299787005*a);return[.2104542553*i+.793617785*o-.0040720468*s,1.9779984951*i-2.428592205*o+.4505937099*s,.0259040371*i+.7827717662*o-.808675766*s]}function Of([e,t,n]){let a=(e+.3963377774*t+.2158037573*n)**3,i=(e-.1055613458*t-.0638541728*n)**3,o=(e-.0894841775*t-1.291485548*n)**3;return`#${[4.0767416621*a-3.3077115913*i+.2309699292*o,-1.2684380046*a+2.6097574011*i-.3413193965*o,-.0041960863*a-.7034186147*i+1.707614701*o].map(s=>Ga(Pf(Math.max(0,Math.min(1,s)))*255)).join("")}`.toUpperCase()}var _f=It["velocity-range"],ud={min:ri.rhythm["velocity-min"],max:ri.rhythm["velocity-max"]},nl=Object.fromEntries(Object.entries(Sf).map(([e,t])=>[e,{min:t.component.rhythm["velocity-min"],max:t.component.rhythm["velocity-max"],ink:t.component.rhythm["step-cell-ink"]}]));function jf(e,t=ud){let[n,a]=_f,i=Number.isFinite(e)?Math.max(n,Math.min(a,e)):n,o=(i-n)/(a-n),s=t.ink??ri.rhythm["step-cell-ink"];if(o<=0)return{velocity:i,t:0,fill:t.min.toUpperCase(),ink:s};if(o>=1)return{velocity:i,t:1,fill:t.max.toUpperCase(),ink:s};let l=tl(t.min),c=tl(t.max);return{velocity:i,t:o,fill:Of(l.map((d,u)=>d+(c[u]-d)*o)),ink:s}}function al(e,t=ud){return{[tn("velocity-fill")]:jf(e,t).fill}}var Hf={renames:[{old:"--nc-ui-key-white",new:"--nc-synth-key-white",js_old:"semantic['key-white']",js_new:"component.synth['key-white']"},{old:"--nc-ui-key-black",new:"--nc-synth-key-black",js_old:"semantic['key-black']",js_new:"component.synth['key-black']"},{old:"--nc-ui-key-hint-on-dark",new:"--nc-synth-key-hint-on-dark",js_old:"semantic['key-hint-on-dark']",js_new:"component.synth['key-hint-on-dark']"},{old:"--nc-ui-key-held-base",new:"--nc-synth-key-held-base",js_old:"semantic['key-held-base']",js_new:"component.synth['key-held-base']"},{old:"--nc-ui-keybed-height",new:"--nc-synth-keybed-height",js_old:"semantic['keybed-height']",js_new:"component.synth['keybed-height']"},{old:"--nc-ui-font-curve-label",new:"--nc-synth-curve-label-font",js_old:"semantic['font-curve-label']",js_new:"component.synth['curve-label-font']"},{old:"--nc-ui-curve-label-size",new:"--nc-synth-curve-label-size",js_old:"semantic['curve-label-size']",js_new:"component.synth['curve-label-size']"},{old:"--nc-ui-slim-curve-width",new:"--nc-synth-slim-curve-width",js_old:"semantic['slim-curve-width']",js_new:"component.synth['slim-curve-width']"},{old:"--nc-ui-meaning-area-1",new:"--nc-meaning-area-1",js_old:"semantic['meaning-area-1']",js_new:"component.meaning['area-1']"},{old:"--nc-ui-meaning-area-2",new:"--nc-meaning-area-2",js_old:"semantic['meaning-area-2']",js_new:"component.meaning['area-2']"},{old:"--nc-ui-meaning-area-3",new:"--nc-meaning-area-3",js_old:"semantic['meaning-area-3']",js_new:"component.meaning['area-3']"},{old:"--nc-ui-meaning-area-4",new:"--nc-meaning-area-4",js_old:"semantic['meaning-area-4']",js_new:"component.meaning['area-4']"},{old:"--nc-ui-meaning-intimacy",new:"--nc-meaning-intimacy",js_old:"semantic['meaning-intimacy']",js_new:"component.meaning['intimacy']"},{old:"--nc-ui-meaning-energy",new:"--nc-meaning-energy",js_old:"semantic['meaning-energy']",js_new:"component.meaning['energy']"},{old:"--nc-ui-meaning-tension",new:"--nc-meaning-tension",js_old:"semantic['meaning-tension']",js_new:"component.meaning['tension']"},{old:"--nc-ui-meaning-ambiguity",new:"--nc-meaning-ambiguity",js_old:"semantic['meaning-ambiguity']",js_new:"component.meaning['ambiguity']"},{old:"--nc-ui-meaning-movement",new:"--nc-meaning-movement",js_old:"semantic['meaning-movement']",js_new:"component.meaning['movement']"},{old:"--nc-ui-meaning-highlight",new:"--nc-meaning-highlight",js_old:"semantic['meaning-highlight']",js_new:"component.meaning['highlight']"},{old:"--nc-ui-drawer-bg",new:"--nc-situation-drawer-bg",js_old:"semantic['drawer-bg']",js_new:"component.situation['drawer-bg']"},{old:"--nc-ui-drawer-width",new:"--nc-situation-drawer-width",js_old:"semantic['drawer-width']",js_new:"component.situation['drawer-width']"},{old:"--nc-ui-map-marker-off",new:"--nc-situation-map-marker-off",js_old:"semantic['map-marker-off']",js_new:"component.situation['map-marker-off']"},{old:"--nc-ui-chart-tick-size",new:"--nc-situation-chart-tick-size",js_old:"semantic['chart-tick-size']",js_new:"component.situation['chart-tick-size']"},{old:"--nc-ui-chart-tooltip-size",new:"--nc-situation-chart-tooltip-size",js_old:"semantic['chart-tooltip-size']",js_new:"component.situation['chart-tooltip-size']"}]},Wf={"surface-page":"color",text:"color","text-sub":"color",divider:"color","surface-raised":"color",accent:"color","on-accent":"color",danger:"color","module-bg-adjacent-1":"color","module-bg-adjacent-2":"color","module-bg-adjacent-3":"color","module-bg-adjacent-4":"color","module-bg-stack-1":"color","module-bg-stack-2":"color","module-bg-stack-3":"color","module-bg-stack-4":"color","module-sub-stack-1":"color","module-sub-stack-2":"color","module-sub-stack-3":"color","module-sub-stack-4":"color","module-div-stack-1":"color","module-div-stack-2":"color","module-div-stack-3":"color","module-div-stack-4":"color","module-pad":"length","module-pad-y-desktop":"length","module-pad-x-desktop":"length","module-pad-x-slim":"length","module-slim-column":"length","target-min":"length","target-min-coarse":"length","stack-card-pad-y":"length","font-ui":"family","font-readout":"family","title-size":"length","title-size-slim":"length","title-weight":"other","title-tracking":"other","label-size":"length","label-weight":"other","label-tracking":"other","readout-size":"length","readout-size-small":"length","body-size":"length","slot-font-size":"length","slider-track":"color","slider-progress":"color","slider-thumb":"color","slider-thumb-size":"length","focus-ring":"color","focus-width":"length","focus-width-strong":"length",playhead:"color","playhead-width":"length","playhead-offset":"length",hairline:"length","rule-strong":"length","slot-size":"length","slot-span":"length","slot-block":"length","accent-tint":"color","accent-soft":"color","accent-faint":"color","beat-gap":"length","row-inset":"length","marker-width":"length","slot-radius":"length","slot-gap":"length","slot-filled-bg":"color","slot-active-bg":"color","slot-active-ink":"color","sparkle-size":"length","sparkle-icon-size":"length","label-on-fill-dark":"color","label-on-fill-light":"color","curve-stroke":"length","trace-stroke":"length","grid-stroke":"length","transition-feedback":"duration","motion-fade":"duration","motion-fade-out":"duration","motion-slide":"duration","motion-fade-easing":"other","motion-fade-out-easing":"other","motion-slide-easing":"other","motion-press-easing":"other","motion-thumb":"duration","motion-thumb-easing":"other","motion-meter-rise":"duration","motion-meter-fall":"duration","motion-meter-easing":"other","motion-meter-hold":"duration","meter-fill":"color","meter-peak":"color","meter-hold-mark":"color","meter-clip":"color","meter-track":"color","meter-width":"length","clip-size":"length","fx-level-bar":"length","fx-level-height":"length","fx-level-fold-length":"length","fx-level-in":"color","fx-level-out":"color","fx-level-hot":"color","fader-height":"length","fader-cap-width":"length","fader-cap-height":"length","fader-cap":"color","fader-cap-line":"color","fader-track":"color","strip-width":"length","strip-width-master":"length","scale-size":"length","fx-card-width":"length","fx-fold-width":"length","fx-fold-width-slim":"length","eq-graph-height":"length","eq-graph-height-max":"length","level-steps-height":"length","level-steps-height-max":"length","level-steps-curve":"color","level-steps-bar":"color","level-steps-free":"color","eq-node-size":"length","eq-graph-bg":"color","eq-curve":"color","eq-fill":"color","eq-grid":"color","eq-spectrum":"color","eq-band-1":"color","eq-band-2":"color","eq-band-3":"color","eq-band-4":"color","eq-band-5":"color","eq-panel-layer":"other","strip-fold-width":"length","head-margin-compact":"length","motion-press":"duration","control-weight":"other","tab-size":"length","tab-pad-y":"length","tab-mark":"length","select-pad-end":"length","select-mark":"length","select-mark-h":"length","select-mark-inset":"length","page-head-layer":"other","page-head-bg":"color","instrument-astrid":"color","instrument-petra":"color","instrument-olive":"color","instrument-lucy":"color","instrument-nyx":"color","instrument-calliope":"color","fader-cap-master":"color","strip-hacks-text":"color","strip-alt-bg":"color","strip-shade-1":"color","strip-shade-2":"color","strip-shade-3":"color","strip-shade-4":"color","strip-shade-5":"color","strip-shade-6":"color","strip-shade-7":"color","strip-shade-8":"color","strip-bg":"color","strip-divider":"color","page-title-size":"length","page-title-tracking":"other","page-sub-size":"length","page-sub-gap":"length","page-action-gap":"length","page-pad-x":"length","page-pad-x-md":"length","page-pad-x-xl":"length","page-pad-y":"length","page-pad-y-md":"length","page-head-gap":"length","page-head-gap-md":"length","page-body-gap":"length","page-body-gap-lg":"length","filter-lowpass":"color","filter-highpass":"color","filter-bandpass":"color","toast-bg":"color","toast-text":"color","toast-action":"color","toast-font-size":"length","toast-pad-x":"length","toast-gap":"length","toast-radius":"length","toast-offset":"length","toast-anchor-gap":"length","toast-target":"length","move-size":"length","move-icon":"length","move-gap":"length","move-row-gap":"length","move-label-width":"length","on-danger":"color","dialog-scrim":"color","fill-rack":"color","fill-panel":"color","fill-cell":"color","fill-radius":"length","fill-cell-radius":"length","fill-gutter":"length","dialog-width":"length","dialog-pad":"length","dialog-gap":"length","dialog-button-gap":"length","dialog-radius":"length","dialog-leading":"other","module-gap":"length","control-gap":"length","header-gap":"length","head-margin":"length","name-width":"length","slider-pitch":"length","knob-size":"length","display-height":"length","button-tracking":"other","button-pad-y":"length","fx-name-weight":"other","label-leading":"other"},Uf={"step-cell-off":"color","step-cell-on":"color","step-cell-ink":"color","step-cell-accent":"color","step-cell-size":"length","step-gap":"length",playhead:"color","track-mute":"color","track-solo":"color","velocity-bar":"color","velocity-min":"color","velocity-max":"color","accent-mark":"color","accent-mark-size":"length","step-mark-size":"length","step-mark-inset":"length","bar-accent":"color","lane-1":"color","lane-2":"color","lane-3":"color","lane-4":"color","sparkle-gap":"length","morph-max":"length","morph-min":"length","morph-readout":"length","brand-size":"length","brand-tracking":"other","brand-weight":"other","brand-sub-size":"length","brand-sub-gap":"length"},Vf={"surprise-fill":"color","surprise-ink":"color","surprise-on":"color","surprise-on-ink":"color","velocity-fill":"color"},Bi={};for(let[e,t]of Object.entries(Wf))Bi[e]={prop:`--nc-ui-${e}`,kind:t,tier:"semantic"};for(let[e,t]of Object.entries(Vf))Bi[e]={prop:`--nc-ui-${e}`,kind:t,tier:"runtime"};for(let[e,t]of Object.entries(Uf))Bi[`rhythm.${e}`]={prop:`--nc-rhythm-${e}`,kind:t,tier:"rhythm"};new Map(Hf.renames.map(e=>[e.old,e.new]));function pd(e){let t=Bi[e];if(!t)throw new Error(`Unknown token "${e}". Add it to src/alias.js.`);return t}function re(e){return pd(e).prop}function r(e){return`var(${re(e)})`}function Gf(e,t){if(!(e instanceof Element))return 0;let n=Number.parseFloat(getComputedStyle(e).getPropertyValue(re(t)));return Number.isFinite(n)?n:0}function fe(e,t){let n=pd(t),a=e.ownerDocument??document,i=a.createElement("span");i.dataset.ncLive=t,i.style.position="absolute",i.style.pointerEvents="none";let o=`var(${n.prop})`;n.kind==="family"?i.style.fontFamily=o:n.kind==="length"||n.kind==="other"||n.kind==="duration"?i.style.paddingLeft=o:i.style.color=o,(e instanceof Element?e:a.documentElement).append(i);let s=(a.defaultView??window).getComputedStyle(i),l=n.kind==="family"?s.fontFamily:n.kind==="color"?s.color:s.paddingLeft;return i.remove(),l}function hd(e){return e==="hp"?"filter-highpass":e==="bp"?"filter-bandpass":"filter-lowpass"}function Kf(e){let t=e.ownerDocument??document,n=t.createElement("span");n.style.fontFamily=r("font-ui"),n.style.fontSize=r("label-size"),n.style.fontWeight=r("label-weight"),(e instanceof Element?e:t.documentElement).append(n);let a=(t.defaultView??window).getComputedStyle(n).font;return n.remove(),a}var Yf="[data-modulated], [data-modulated] *";function ao(e){let t=`${e}.nc-group[data-nc-collapse="phone"]`;return`  ${t} { display: flex; }
  ${t} > .nc-group-toggle { display: grid; }
  ${t} > .nc-group-body { display: flex; }
  ${t}[data-nc-open="false"] > .nc-group-body { display: none; }`}function il(e){let t=`${e}.nc-stack[data-nc-layout="adjacent"]`;return`  ${t} {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, calc(${r("module-slim-column")} * 2)), 1fr));
    align-items: start;
  }
  ${t} > .nc-module { border-inline-end: ${r("hairline")} solid ${r("divider")}; }
  /* Two rows tall as well, so the modules after it fill the column beside it before a new row starts. */
  ${t} > .nc-module[data-nc-lead]:not([data-nc-slim]) { grid-column: span 2; grid-row: span 2; }`}function io(e){return`  background-image: conic-gradient(from -45deg at 50% 100%, ${r(e)} 90deg, transparent 0);`}function Xf(){let e=a=>`
    .nc-module[data-nc-place="stack"][data-nc-shade="${a}"],
    .nc-ui-fx[data-nc-depth="${a}"] {
      background: ${r(`module-bg-stack-${a}`)};
      ${re("text-sub")}: ${r(`module-sub-stack-${a}`)};
      ${re("divider")}: ${r(`module-div-stack-${a}`)};
      ${re("slider-track")}: ${r(`module-div-stack-${a}`)};
    }`,t=a=>`.nc-module[data-nc-place="adjacent"][data-nc-shade="${a}"] { background: ${r(`module-bg-adjacent-${a}`)}; }`,n=a=>a<4?`.nc-module[data-nc-shade="${a}"] .nc-section[data-nc-inset="true"] { background: ${r(`module-bg-adjacent-${a+1}`)}; }`:`.nc-module[data-nc-shade="${a}"] .nc-section[data-nc-inset="true"] {
      background: ${r("module-bg-stack-1")};
      ${re("text-sub")}: ${r("module-sub-stack-1")};
      ${re("divider")}: ${r("module-div-stack-1")};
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
${Yf} { transition: none; }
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
${io("text-sub")}
  background-size: ${r("select-mark")} ${r("select-mark-h")};
  background-position: right ${r("select-mark-inset")} top 55%;
  background-repeat: no-repeat;
  background-origin: border-box;
}
.nc-dd { appearance: none; }
:is(.nc-select, .nc-dd):is(:hover, :focus):not(:disabled) {
${io("text")}
}
:is(.nc-select, .nc-dd):disabled {
${io("divider")}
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
  ${re("text-sub")}: ${r("module-sub-stack-1")};
  ${re("divider")}: ${r("module-div-stack-1")};
  ${re("slider-track")}: ${r("module-div-stack-1")};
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
  ${re("text-sub")}: ${r("module-sub-stack-1")};
  ${re("divider")}: ${r("module-div-stack-1")};
  ${re("slider-track")}: ${r("module-div-stack-1")};
}
.nc-module-body[data-nc-layout="console"] > [data-nc-area="master"] {
  grid-area: master;
  align-items: center;
  padding-inline: ${r("control-gap")} ${r("module-pad")};
  padding-bottom: ${r("module-pad")};
  background: ${r("module-bg-stack-1")};
  ${re("text-sub")}: ${r("module-sub-stack-1")};
  ${re("divider")}: ${r("module-div-stack-1")};
  ${re("slider-track")}: ${r("module-div-stack-1")};
}
.nc-module-body[data-nc-layout="console"] .nc-ui-fx {
  margin: 0;
  padding: ${r("stack-card-pad-y")} ${r("module-pad")} ${r("module-pad")};
  ${re("text-sub")}: inherit;
  ${re("divider")}: inherit;
  ${re("slider-track")}: inherit;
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
.nc-strip[data-nc-shade]:not([data-nc-shade="1"]):not([data-nc-shade="2"]):not([data-nc-master]) > .nc-strip-ms { ${re("divider")}: color-mix(in oklab, ${r("text-sub")} 30%, var(--nc-strip-shade)); }
/* …and the knob rings' and the meter's unlit track, which (div-0) vanishes on the middle light greys. */
.nc-strip[data-nc-shade]:not([data-nc-shade="1"]):not([data-nc-shade="2"]):not([data-nc-master]) { ${re("meter-track")}: color-mix(in oklab, ${r("text-sub")} 30%, var(--nc-strip-shade)); }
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
.nc-strip:not([data-nc-master]) > .nc-strip-ms { ${re("divider")}: ${r("strip-divider")}; }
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
${il("")}
}
@media (max-width: 1023px) {
${il("html[data-nc-landscape] ")}
}
/* Phone-only groups fold on phones: portrait, a landscape phone, and a Studio frame on a landscape phone. */
@media (max-width: 768px) {
${ao("")}
}
@media (orientation: landscape) and (max-height: 500px) and (max-width: 1023px) {
${ao("")}
}
@media (max-width: 1023px) {
${ao("html[data-nc-landscape] ")}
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
`}var oo=null,Qf="nc-ui-fallback";function fd(e=globalThis.document){if(!e?.documentElement||(e.documentElement,oo&&oo.ownerDocument===e))return;let t=e.createElement("style");t.dataset.ncKit="",t.textContent=`@layer ${Qf} {
${Xf()}
}
`,e.head.append(t),oo=t}var Zf=new URL("/lucy/assets/confirm-DwyQU4Nn.css",import.meta.url).href,Jf=e=>{let t=e.querySelector?.("link[data-nc-ui-confirm]");return!t&&e.head&&(t=e.createElement("link"),t.rel="stylesheet",t.href=Zf,t.dataset.ncUiConfirm="",t.ncWait=new Promise(n=>{let a=()=>{t.ncWait=null,n()};t.onload=a,t.onerror=a}),e.head.append(t)),t?.ncWait};typeof document<"u"&&Jf(document);function Ir(e={}){let t=e.doc??globalThis.document,n=t.createElement("button");n.type="button",n.className="nc-ui-switch",n.setAttribute("role","switch"),e.id&&(n.id=e.id),e.labelledBy?n.setAttribute("aria-labelledby",e.labelledBy):e.label&&n.setAttribute("aria-label",e.label);let a=t.createElement("span");a.className="nc-ui-switch-text",a.setAttribute("aria-hidden","true");let i=t.createElement("span");i.dataset.ncOn="",i.textContent=e.onText??"On";let o=t.createElement("span");o.dataset.ncOff="",o.textContent=e.offText??"Off",a.append(i,o),n.append(a);let s=!1,l=d=>{s=d===!0,n.setAttribute("aria-checked",s?"true":"false")};l(e.checked);let c=()=>{l(!s),e.onChange?.(s)};return n.addEventListener("click",c),{el:n,get checked(){return s},set:l,destroy(){n.removeEventListener("click",c),n.remove()}}}var md=new WeakMap,ol=.25;function em(e){let t=e.doc??globalThis.document,n=t.createElement("div");n.className="nc-fader",n.tabIndex=0,n.setAttribute("role","slider"),n.setAttribute("aria-orientation","vertical"),n.setAttribute("aria-valuemin","0"),n.setAttribute("aria-valuemax","1");let a=t.createElement("span");a.className="nc-fader-track",a.setAttribute("aria-hidden","true");let i=t.createElement("span");i.className="nc-fader-cap",i.setAttribute("aria-hidden","true"),n.append(a,i);let o=0,s=e.step??.005,l=e.onChange,c=e.onReset,d=h=>Math.min(1,Math.max(0,h)),u=()=>{n.style.setProperty("--fader-pos",String(o)),n.setAttribute("aria-valuenow",String(Math.round(o*1e3)/1e3))},p=h=>{let y=d(h);y!==o&&(o=y,u(),l?.(y))},f=0,m=!1;n.addEventListener("pointerdown",h=>{if(h.button!==0)return;h.preventDefault(),n.focus?.({preventScroll:!0});let y=n.getBoundingClientRect();h.target!==i&&y.height>0&&p(1-(h.clientY-y.top)/y.height),f=h.clientY,m=!0,n.dataset.dragging="true",n.setPointerCapture?.(h.pointerId)}),n.addEventListener("pointermove",h=>{if(!m)return;let y=n.getBoundingClientRect().height||1,x=(f-h.clientY)/y*(h.shiftKey?ol:1);f=h.clientY,p(o+x)});let g=()=>{m=!1,delete n.dataset.dragging};n.addEventListener("pointerup",g),n.addEventListener("pointercancel",g),n.addEventListener("lostpointercapture",g),n.addEventListener("dblclick",h=>{h.preventDefault(),c?.()}),n.addEventListener("keydown",h=>{let y=h.shiftKey?s*ol:s,x={ArrowUp:o+y,ArrowRight:o+y,ArrowDown:o-y,ArrowLeft:o-y,PageUp:o+s*10,PageDown:o-s*10,Home:0,End:1};h.key in x&&(h.preventDefault(),p(x[h.key]))});let b={el:n,get value(){return o},get dragging(){return m},set(h){m||(o=d(Number(h)||0),u())},setText(h){h?n.setAttribute("aria-valuetext",h):n.removeAttribute("aria-valuetext")},setLabel(h){n.setAttribute("aria-label",h)},configure(h){typeof h.step=="number"&&h.step>0&&(s=h.step),h.onChange&&(l=h.onChange),h.onReset&&(c=h.onReset)}};return b.setLabel(e.label),b.set(e.value??0),b.setText(e.valueText),md.set(n,b),b}function tm(e){return md.get(e)}var gd=new WeakMap,nm=.2,am=1.5,im=.5;function om(e,t){let n=String(e??"").trim(),a=Number.parseFloat(n);return Number.isFinite(a)?n.endsWith("ms")?a/1e3:a:t}function rl(e,t,n){let a=e.ownerDocument?.defaultView??globalThis;return typeof a.getComputedStyle!="function"?n:om(a.getComputedStyle(e).getPropertyValue(re(t)),n)}function rm(e){let t=e.doc??globalThis.document,n=e.channels===2?2:1,a=t.createElement("div");a.className="nc-meter",a.dataset.ncChannels=String(n);let i=t.createElement("button");i.type="button",i.className="nc-meter-clip",i.dataset.lit="false";let o=t.createElement("div");o.className="nc-meter-bars",o.setAttribute("aria-hidden","true");let s=[];for(let b=0;b<n;b++){let h=t.createElement("span");h.className="nc-meter-bar";let y=t.createElement("span");y.className="nc-meter-peak";let x=t.createElement("span");x.className="nc-meter-rms";let w=t.createElement("span");w.className="nc-meter-hold",h.append(y,x,w),o.append(h),s.push({peak:y,rms:x,hold:w,shown:{peak:-1,rms:-1,hold:-1},level:{peak:0,rms:0},holdAt:0,holdAge:0})}a.append(i,o);let l=e.label,c=e.onClear,d=!1,u=-1,p=-1,f=()=>{i.dataset.lit=d?"true":"false",i.setAttribute("aria-pressed",d?"true":"false"),i.setAttribute("aria-label",d?`${l} clipped: clear`:`${l} clip light`),i.title=d?"Clipped. Click to clear":"Clip light"},m=(b,h,y,x)=>{let w=Math.round(x*1e3)/1e3;y[h]!==w&&(y[h]=w,b.style.transform=h==="hold"?`translateY(${Math.round((1-w)*1e3)/10}%)`:`scaleY(${w})`)};i.addEventListener("click",()=>{g.clear(),c?.()});let g={el:a,get clipped(){return d},update(b,h){u<0&&(u=rl(a,"motion-meter-fall",nm)),p<0&&(p=rl(a,"motion-meter-hold",am));let y=Math.max(0,Math.min(.25,Number(h)||0)),x=u>0?Math.exp(-y/u):0;s.forEach((w,E)=>{let T=b[E]??b[0]??{peak:0,rms:0},k=Math.min(1,Math.max(0,Number(T.peak)||0)),v=Math.min(k,Math.max(0,Number(T.rms)||0));T.over&&g.clip(),w.level.peak=k>=w.level.peak?k:k+(w.level.peak-k)*x,w.level.rms=v>=w.level.rms?v:v+(w.level.rms-v)*x,w.holdAge+=y,k>=w.holdAt?(w.holdAt=k,w.holdAge=0):w.holdAge>p&&(w.holdAt=Math.max(k,w.holdAt-im*y)),m(w.peak,"peak",w.shown,w.level.peak),m(w.rms,"rms",w.shown,w.level.rms),m(w.hold,"hold",w.shown,w.holdAt),w.hold.dataset.off=w.holdAt<=.001?"true":"false"})},clip(){d||(d=!0,f())},clear(){d=!1,f()},reset(){for(let b of s)b.level.peak=0,b.level.rms=0,b.holdAt=0,b.holdAge=0,m(b.peak,"peak",b.shown,0),m(b.rms,"rms",b.shown,0),m(b.hold,"hold",b.shown,0),b.hold.dataset.off="true"},setLabel(b){l=b,f()},configure(b){b.onClear&&(c=b.onClear)}};return f(),g.reset(),gd.set(a,g),g}function sm(e){return e?gd.get(e):void 0}var lm=3,cm=new Set(["freq","q","rate","time","log"]);function Pr(e,t,n){return!e||!cm.has(e)||!(n>t)?"linear":t>0?"log":"power"}function Ri(e,t,n){return Pr(e,t,n)!=="linear"}function li(e,t,n,a){let i=Number(a);if(!(n>t)||!Number.isFinite(i))return 0;let o=Math.min(n,Math.max(t,i)),s=Pr(e,t,n);if(s==="log")return Math.log(o/t)/Math.log(n/t);let l=(o-t)/(n-t);return s==="power"?Math.cbrt(l):l}function bd(e,t,n,a){let i=Math.min(1,Math.max(0,Number(a)||0)),o=Pr(e,t,n);return o==="log"?t*(n/t)**i:t+(n-t)*(o==="power"?i**lm:i)}function yd(e,t,n,a){let i=Math.min(n,Math.max(t,e));if(a>0){i=t+Math.round((i-t)/a)*a;let o=Math.min(12,Math.max(0,Math.ceil(-Math.log10(a))+1));i=Number(i.toFixed(o)),i=Math.min(n,Math.max(t,i))}return i}function Or(e,t,n,a){return Math.round(li(e,t,n,a)*1e3)}function Oo(e,t,n,a,i){return yd(bd(e,t,n,Number(a)/1e3),t,n,i)}function dm(e,t,n=!1){let a=Number(e)||0,i=n?1:1e3/100,o=null;return t==="ArrowRight"||t==="ArrowUp"?o=a+i:t==="ArrowLeft"||t==="ArrowDown"?o=a-i:t==="PageUp"?o=a+1e3/10:t==="PageDown"?o=a-1e3/10:t==="Home"?o=0:t==="End"&&(o=1e3),o===null?null:Math.min(1e3,Math.max(0,Math.round(o)))}function vd(e,t,n,a,i,o=!1,s){let l=Or(e,t,n,a),c=dm(l,i,o);if(c===null)return null;let d=Oo(e,t,n,c,s),u=Math.sign(c-l),p=yd(Number(a),t,n,s);for(;u!==0&&d===p&&c>0&&c<1e3;)c+=u,d=Oo(e,t,n,c,s);return d}function um(e){return!e||e.options?"linear":typeof e.taper=="string"?e.taper:e.curve==="log"?"freq":e.unit==="ms"||/_ms$/.test(String(e.key??""))||e.key==="predelay"?"time":"linear"}function sl(e){let t=Number(e);return t>0&&Number.isFinite(t)?Math.log1p(t/.03):0}function pm(e,t,n,a=n/6){let i=e.some(u=>u===null),o=Math.max(0,n-(i?a:0)),s=e.reduce((u,p,f)=>p===null?u:u+sl(t[f]),0),l=s>0?o/s:0,c=e.map(u=>u===null?0:Math.min(o,sl(u)*l));if(i){let u=c.reduce((f,m)=>f+m,0),p=e.indexOf(null);c[p]=Math.max(a,n-u)}let d=[0];for(let u of c)d.push(Math.round((d[d.length-1]+u)*100)/100);return i&&(d[d.length-1]=n),d}function hm(e){let t=Math.max(1,e.clientWidth||0),n=Math.max(1,e.clientHeight||0),a=e.ownerDocument.defaultView?.devicePixelRatio||1,i=Math.max(1,Math.floor(t*a)),o=Math.max(1,Math.floor(n*a));(e.width!==i||e.height!==o)&&(e.width=i,e.height=o);let s=e.getContext("2d");return s?.setTransform(a,0,0,a,0,0),{ctx:s,w:t,h:n}}function Dt(e){return Math.max(0,Math.min(1,e))}function _r(e,t){let{ctx:n,w:a,h:i}=hm(e);if(!n)return;n.clearRect(0,0,a,i);let o=Kf(e);if(t.paint==="swatch"){let c=fe(e,"accent"),d=fe(e,"rhythm.step-cell-on");e.dataset.ncAccent=c,e.dataset.ncStep=d,n.fillStyle=c,n.fillRect(0,0,a/2,i),n.fillStyle=d,n.fillRect(a/2,0,a/2,i);return}if(t.paint==="filter"&&typeof t.hz=="number"){mm(n,a,i,t,e,o);return}if(t.paint==="filter"){let c=t.mode??"lp",d=fe(e,hd(c)),u=fe(e,"divider"),p=Dt(t.cutoff??.5),f=.08+(1-Dt(t.resonance??.2))*.22;n.strokeStyle=u,n.beginPath(),n.moveTo(0,i*.72),n.lineTo(a,i*.72),n.stroke(),n.beginPath();for(let m=0;m<=a;m++){let g=m/Math.max(1,a),b=0;c==="lp"?b=g<p?1:Math.max(0,1-(g-p)/f):c==="hp"?b=g>p?1:Math.max(0,1-(p-g)/f):b=Math.max(0,1-Math.abs(g-p)/f);let h=i*.78-b*i*.62;m===0?n.moveTo(m,h):n.lineTo(m,h)}n.strokeStyle=d,n.stroke(),n.fillStyle=fe(e,"text-sub"),n.font=o,n.fillText(c.toUpperCase(),0,i),e.dataset.ncAccent=d;return}if(t.paint==="envelope"){n.strokeStyle=fe(e,"accent");let c=Math.max(0,t.attack??0),d=Math.max(0,t.decay??.4),[u,p,f]=pm([c,d],t.max??[1,4],a),m=2,g=i-1;n.beginPath(),n.moveTo(u,g),n.lineTo(p,m);let b=Math.max(1,Math.ceil(f-p));for(let h=1;h<=b;h++){let y=h/b;n.lineTo(p+(f-p)*y,g-(g-m)*Math.exp(-4.6*y)*(1-y*.01))}n.lineTo(f,g),n.lineTo(a,g),n.stroke(),e.dataset.ncAccent=n.strokeStyle;return}if(t.paint==="waveform"){let c=Array.isArray(t.peaks)?t.peaks:[],[d,u]=Array.isArray(t.region)?t.region:[0,1],p=fe(e,"accent"),f=fe(e,"text-sub"),m=i/2;n.fillStyle=fe(e,"accent-soft"),n.fillRect(Dt(d)*a,0,(Dt(u)-Dt(d))*a,i),n.strokeStyle=fe(e,"divider"),n.beginPath(),n.moveTo(0,m),n.lineTo(a,m),n.stroke();let g=Math.floor(c.length/2);for(let b=0;b<g;b++){let h=(b+.5)/g*a,y=Math.max(-1,Math.min(1,c[b*2]??0)),x=Math.max(-1,Math.min(1,c[b*2+1]??0)),w=(b+.5)/g;n.strokeStyle=w>=d&&w<=u?p:f,n.beginPath(),n.moveTo(h,m-x*(m-1)),n.lineTo(h,m-y*(m-1)+.5),n.stroke()}n.strokeStyle=p;for(let b of[d,u,...Array.isArray(t.markers)?t.markers:[]]){let h=Math.round(Dt(b)*(a-1))+.5;n.beginPath(),n.moveTo(h,0),n.lineTo(h,i),n.stroke()}typeof t.position=="number"&&t.position>=0&&(n.fillStyle=fe(e,"text"),n.fillRect(Math.round(Dt(t.position)*(a-1)),0,1,i)),g||(n.fillStyle=f,n.font=o,n.fillText(t.empty??"Empty",0,m+4)),e.dataset.ncAccent=p;return}if(t.paint==="meter"){let c=Dt(t.level??0);n.fillStyle=fe(e,"divider"),n.fillRect(0,i*.4,a,i*.2),n.fillStyle=fe(e,"accent"),n.fillRect(0,i*.4,a*c,i*.2),e.dataset.ncAccent=n.fillStyle;return}let s=Math.max(1,t.steps??16),l=((t.step??0)%s+s)%s;n.fillStyle=fe(e,"rhythm.step-cell-off"),n.fillRect(0,i*.45,a,i*.1),n.fillStyle=fe(e,"rhythm.playhead"),n.fillRect(l/s*a,i*.3,Math.max(1,a/s),i*.4),e.dataset.ncAccent=fe(e,"accent")}var ra=20,_o=2e4,ro=24,ll=-60;function fm(e,t,n,a,i=48e3){let o=2*Math.PI*Math.min(t,i*.49)/i,s=Math.cos(o),l=Math.sin(o)/(2*n),c,d,u;e==="hp"?[c,d,u]=[(1+s)/2,-(1+s),(1+s)/2]:e==="bp"?[c,d,u]=[l,0,-l]:[c,d,u]=[(1-s)/2,1-s,(1-s)/2];let p=1+l,f=-2*s,m=1-l,g=2*Math.PI*a/i,b=(w,E,T)=>w+E*Math.cos(g)+T*Math.cos(2*g),h=(w,E)=>-(w*Math.sin(g)+E*Math.sin(2*g)),y=Math.hypot(b(c,d,u),h(d,u)),x=Math.hypot(b(p,f,m),h(f,m));return x>0?y/x:0}function Ba(e,t){return Math.log(Math.max(ra,Math.min(_o,e))/ra)/Math.log(_o/ra)*t}function cl(e,t,n){let a=Math.max(ll,Math.min(ro,e));return t+(ro-a)/(ro-ll)*(n-t)}function mm(e,t,n,a,i,o){let s=a.mode??"lp",l=fe(i,a.accent?"accent":hd(s)),c=fe(i,"divider"),d=fe(i,"text-sub"),u=Number.parseFloat(String(o).match(/(\d+(?:\.\d+)?)px/)?.[1]??"10"),p=1,f=Math.max(p+4,n-u-3),m=a.q??Math.SQRT1_2,g=Array.isArray(a.swing)&&!a.open?a.swing:null,b=(w,E)=>a.open?1:a.gain?a.gain(w,E):fm(s,E,m,w,a.sampleRate),h=(w,E)=>cl(20*Math.log10(Math.max(1e-5,b(w,E))),p,f),y=Math.round(cl(0,p,f))+.5;e.strokeStyle=c,e.lineWidth=1,e.beginPath(),e.moveTo(0,y),e.lineTo(t,y),e.stroke();let x=w=>{e.beginPath();for(let E=0;E<=t;E++){let T=h(ra*(_o/ra)**(E/Math.max(1,t)),w);E===0?e.moveTo(E,T):e.lineTo(E,T)}e.stroke()};if(e.strokeStyle=l,g&&e.setLineDash?.([3,3]),x(a.hz),e.setLineDash?.([]),g){let w=a.live?.()??a.hz;e.lineWidth=1.5,x(w),e.lineWidth=1;let E=Ba(Math.min(g[0],g[1]),t),T=Ba(Math.max(g[0],g[1]),t);e.fillStyle=d,e.fillRect(E,f+1,Math.max(1,T-E),1.5);let k=Ba(w,t),v=h(w,w);e.fillStyle=fe(i,"accent-faint"),e.beginPath(),e.arc(k,v,6,0,2*Math.PI),e.fill(),e.fillStyle=l,e.beginPath(),e.arc(k,v,3,0,2*Math.PI),e.fill(),i.dataset.ncFilterNow=String(Math.round(w))}else delete i.dataset.ncFilterNow;if(!a.open&&!g){let w=Math.round(Ba(a.hz,t))+.5;e.strokeStyle=d,e.setLineDash?.([2,3]),e.beginPath(),e.moveTo(w,p),e.lineTo(w,f),e.stroke(),e.setLineDash?.([])}e.fillStyle=d,e.font=o,e.textAlign="left",e.fillText("20 Hz",0,n-1),e.textAlign="right",e.fillText("20 kHz",t,n-1),e.textAlign="left",i.dataset.ncAccent=l,i.dataset.ncFilterHz=String(Math.round(a.hz))}function qt(e,t){let n=e.ownerDocument,a=n.createElement("span");a.style.position="absolute",a.style.color=`var(--nc-ui-${t})`,e.append(a);let i=n.defaultView.getComputedStyle(a).color;return a.remove(),i}function gm(e){let t=e.ownerDocument,n=t.createElement("span");n.style.fontFamily="var(--nc-ui-font-ui)",n.style.fontSize="var(--nc-ui-label-size)",n.style.fontWeight="var(--nc-ui-label-weight)",e.append(n);let a=t.defaultView.getComputedStyle(n).font;return n.remove(),a}var sn=20,ka=2e4,jr=Math.log(ka/sn),jo=32,bm=250,ym=-100,vm=1200,wm=4.5,dl=-6,Qt=-96,km=48,ul=[100,1e3,1e4],xm=[6,12];function Nn(e,t){return Math.log(Math.max(sn,Math.min(ka,e))/sn)/jr*t}function Ka(e,t){return sn*Math.exp(Math.max(0,Math.min(t,e))/Math.max(1,t)*jr)}function Pt(e,t,n,a){let i=t/2-a;return t/2-Math.max(-n,Math.min(n,e))/n*i}function wd(e){return e>=1e3?`${(e/1e3).toFixed(e>=1e4?0:1)} kHz`:`${Math.round(e)} Hz`}var kd=e=>`${e>0?"+":e<0?"−":""}${Math.abs(Math.round(e*10)/10)} dB`;function $m(e,t,n,a){let i=n?3:1,o=c=>({db:Math.max(-a,Math.min(a,e.db+c*i))}),s=c=>({hz:Math.max(e.minHz??sn,Math.min(e.maxHz??ka,e.hz*2**(c*i/6)))}),l=c=>({q:Math.max(e.minQ??.1,Math.min(e.maxQ??20,e.q*1.25**(c*i)))});switch(t){case"ArrowUp":return o(1);case"ArrowDown":return o(-1);case"ArrowRight":return e.moveHz?s(1):o(1);case"ArrowLeft":return e.moveHz?s(-1):o(-1);case"PageUp":return e.moveQ?l(1):null;case"PageDown":return e.moveQ?l(-1):null;case"Delete":case"Backspace":case"Home":return"reset";default:return null}}function Hr(e){return e.kind==="lowshelf"||e.kind==="highshelf"?.5:1}var Mm=60;function Am(e,t,n,a){let i=a?.25:1,o=t*2**(-n*i/Mm);return{q:Math.max(e.minQ??.1,Math.min(e.maxQ??20,o))}}function Em(e,t,n,a,i,o,s,l,c){let d=c?.25:1,u={},p=Math.max(1,o/2-l);if(u.db=Math.max(-s,Math.min(s,t.db-a*d/p*s/Hr(e))),e.moveHz){let f=t.hz*Math.exp(n*d/Math.max(1,i)*jr);u.hz=Math.max(e.minHz??sn,Math.min(e.maxHz??ka,f))}return u}function Sm(e,t,n,a,i){let o=Math.max(0,n.left)+1,s=Math.min(n.right,i)-1,l=Math.min(t.width*3+a*2,s-o),c=Math.max(o,Math.min(e.left,s-l));return{left:Math.round(c-t.left),top:Math.round(e.top-t.top),width:Math.round(l)}}var be=new WeakMap;function Tm(e,t){let n=document.createElement("div");n.className="nc-eq",n.dataset.ncId=e.id,n.dataset.ncEq="",n.setAttribute("role","group");let a=document.createElement("div");a.className="nc-eq-plot";let i=document.createElement("canvas");i.className="nc-eq-spectrum",i.setAttribute("aria-hidden","true");let o=document.createElement("canvas");o.className="nc-eq-curve",o.setAttribute("aria-hidden","true");let s=document.createElement("span");s.className="nc-eq-tip",s.setAttribute("aria-hidden","true"),s.hidden=!0,a.append(i,o);for(let c of e.bands)a.append(Lm(n,c,t));a.append(s),a.addEventListener("click",c=>{if(!Ed(n)||c.button>0)return;let d=Ad(n)?.querySelector("[data-nc-max-toggle]");d instanceof HTMLElement&&d.click()}),n.append(a);let l=document.createElement("i");return l.className="nc-token-probe",l.dataset.ncProbe="",n.append(l),be.set(n,{control:e,cache:null,spec:null,active:null}),xd(n,e),n}function Wr(e,t){return[...e.querySelectorAll(".nc-eq-node")].find(n=>n.dataset.band===t)??null}function Lm(e,t,n){let a=document.createElement("div");a.className="nc-eq-node",a.tabIndex=0,a.dataset.band=t.id,a.setAttribute("role","slider"),a.setAttribute("aria-orientation","vertical");let i=()=>{let d=n(e);return d?.type==="eqGraph"?d:null},o=()=>i()?.bands.find(d=>d.id===t.id)??null,s=null;a.addEventListener("pointerdown",d=>{if(d.button!==0)return;let u=o();if(!u)return;d.preventDefault(),a.focus({preventScroll:!0}),a.setPointerCapture?.(d.pointerId);let p=d.ctrlKey&&u.moveQ===!0;s={id:d.pointerId,x:d.clientX,y:d.clientY,start:{hz:u.hz,db:u.db,q:u.q},q:p},a.dataset.drag=p?"q":"true",Bt(e,t.id),so(e,t.id)}),a.addEventListener("pointermove",d=>{if(!s||d.pointerId!==s.id)return;let u=i(),p=o(),f=be.get(e);if(!u||!p)return;if(s.q)return u.onBand(p.id,Am(p,s.start.q,d.clientY-s.y,d.shiftKey));if(!f?.box)return;let{w:m,h:g,pad:b}=f.box;u.onBand(p.id,Em(p,s.start,d.clientX-s.x,d.clientY-s.y,m,g,u.range??18,b,d.shiftKey))});let l=d=>{!s||d.pointerId!==s.id||(s=null,delete a.dataset.drag,e.ownerDocument.activeElement!==a&&!a.matches(":hover")&&Bt(e,null))};a.addEventListener("pointerup",l),a.addEventListener("pointercancel",l),a.addEventListener("contextmenu",d=>d.preventDefault()),a.addEventListener("dblclick",d=>{d.preventDefault(),i()?.onReset?.(t.id)}),a.addEventListener("keydown",d=>{let u=i(),p=o();if(!u||!p)return;let f=$m(p,d.key,d.shiftKey,u.range??18);f&&(d.preventDefault(),f==="reset"?u.onReset?.(p.id):u.onBand(p.id,f),Bt(e,p.id))});let c=null;return a.addEventListener("wheel",d=>{let u=i(),p=o();if(!u||!p?.moveQ)return;d.preventDefault();let f=d.timeStamp;(!c||f-c.t>400)&&(c={q:p.q,t:f});let m=d.deltaMode===1?d.deltaY*16:d.deltaMode===2?d.deltaY*400:d.deltaY;c.q=Math.max(p.minQ??.1,Math.min(p.maxQ??20,c.q*2**(-m/240))),c.t=f,u.onBand(p.id,{q:c.q}),Bt(e,p.id)},{passive:!1}),a.addEventListener("pointerenter",()=>Bt(e,t.id)),a.addEventListener("focus",()=>{Bt(e,t.id),so(e,t.id)}),a.addEventListener("pointerleave",()=>{!s&&e.ownerDocument.activeElement!==a&&Bt(e,null)}),a.addEventListener("blur",()=>{s||Bt(e,null),be.get(e)?.linkedBand===t.id&&so(e,null)}),a}function so(e,t){let n=be.get(e);if(!n)return;for(let s of n.linked??[])delete s.dataset.ncEqLinked,s.style.removeProperty("--nc-eq-tone");n.linked=[],n.linkedBand=t;let a=t?n.control.bands.find(s=>s.id===t):null;if(!a?.targets?.length)return;let i=e.ownerDocument,o=Wr(e,t)?.dataset.tone;for(let s of a.targets){let l=i.getElementById(s),c=l?.closest("[data-nc-slider], .nc-ctl")??l?.parentElement;!(c instanceof HTMLElement)||n.linked.includes(c)||(c.dataset.ncEqLinked="",o&&c.style.setProperty("--nc-eq-tone",`var(--nc-ui-eq-band-${o})`),n.linked.push(c))}}function Bt(e,t){let n=be.get(e);if(!n)return;let a=n.active!==t;n.active=t,a?Pn(e):Ur(e)}function Ur(e){let t=be.get(e),n=e.querySelector(".nc-eq-tip");if(!t||!(n instanceof HTMLElement))return;let a=t.active?t.control.bands.find(b=>b.id===t.active):null;for(let b of e.querySelectorAll(".nc-eq-node"))b instanceof HTMLElement&&(a&&b.dataset.band===a.id?b.dataset.active="true":delete b.dataset.active);if(!a||!t.box){n.hidden=!0;return}let i=[wd(a.hz),kd(a.db)];a.kind==="peak"?i.push(`Q ${a.q.toFixed(1)}`):i.push(a.kind==="lowshelf"?"shelf below":"shelf above");let o=n.ownerDocument.createElement("span");o.className="nc-eq-tip-name",o.textContent=a.label,n.replaceChildren(o,...i.map(b=>{let h=n.ownerDocument.createElement("span");return h.textContent=b,h})),n.dataset.tone=String(Vr(t.control,a)),n.hidden=!1;let{w:s,h:l,pad:c}=t.box,d=Nn(a.hz,s),u=Pt(a.db*Hr(a),l,t.control.range??18,c),p=n.offsetWidth,f=n.offsetHeight,m=Math.max(0,Math.min(s-p,d-p/2)),g=u-f-c*1.5>=0?u-f-c*1.5:Math.min(l-f,u+c*1.5);n.style.left=`${Math.round(m)}px`,n.style.top=`${Math.round(g)}px`}var pl={low:1,mid:2,high:3,lowmid:4,highmid:5};function Vr(e,t){return t&&pl[t.id]?pl[t.id]:Math.max(0,e.bands.indexOf(t))%5+1}function xd(e,t){let n=be.get(e);if(!n)return;n.control=t,e.setAttribute("aria-label",t.label??"EQ curve"),t.help?e.setAttribute("data-nc-help",t.help):e.removeAttribute("data-nc-help"),e.dataset.on=t.on===!1?"false":"true",Gr(e);let a=t.range??18;t.bands.forEach(i=>{let o=Wr(e,i.id);o instanceof HTMLElement&&(o.dataset.tone=String(Vr(t,i)),o.dataset.kind=i.kind,o.setAttribute("aria-label",`${i.label} band`),o.setAttribute("aria-valuemin",String(-a)),o.setAttribute("aria-valuemax",String(a)),o.setAttribute("aria-valuenow",String(i.db)),o.setAttribute("aria-valuetext",i.valueText??`${kd(i.db)}, ${wd(i.hz)}`),o.setAttribute("aria-keyshortcuts",i.moveQ?"ArrowUp ArrowDown ArrowLeft ArrowRight PageUp PageDown Delete":"ArrowUp ArrowDown Delete"),i.help?o.setAttribute("data-nc-help",i.help):o.removeAttribute("data-nc-help"))}),Pn(e),Bm(e)}function $d(e){let t=Math.max(1,e.clientWidth||0),n=Math.max(1,e.clientHeight||0),a=e.ownerDocument.defaultView?.devicePixelRatio||1,i=Math.max(1,Math.round(t*a)),o=Math.max(1,Math.round(n*a));(e.width!==i||e.height!==o)&&(e.width=i,e.height=o);let s=e.getContext("2d");return s?.setTransform(a,0,0,a,0,0),{ctx:s,w:t,h:n}}function Md(e){return{curve:qt(e,"eq-curve"),fill:qt(e,"eq-fill"),quiet:qt(e,"text-sub"),grid:qt(e,"eq-grid"),zero:qt(e,"divider"),label:qt(e,"text-sub"),spectrum:qt(e,"eq-spectrum"),bands:[1,2,3,4,5].map(t=>qt(e,`eq-band-${t}`))}}function Cm(e,t){return`${t}|${e.sampleRate??""}|${e.bands.map(n=>`${n.id}:${n.hz}:${n.db}:${n.q}`).join(",")}`}function Pn(e){be.has(e)&&Gr(e);let t=be.get(e),n=e.querySelector(".nc-eq-curve");if(!t||!(n instanceof HTMLCanvasElement)||!e.isConnected)return;let a=t.control,{ctx:i,w:o,h:s}=$d(n);if(!i)return;let l=Math.max(8,Math.round(s*.06)),c=a.range??18;t.box={w:o,h:s,pad:l},t.colours=Md(e);let d=t.colours,u=Cm(a,o);if(!t.cache||t.cache.key!==u){let E=Math.max(64,Math.ceil(o)+1),T=new Float64Array(E);for(let v=0;v<E;v++)T[v]=Ka(v/(E-1)*o,o);let k=null;try{k=typeof a.response=="function"?a.response(T):null}catch{k=null}t.cache={key:u,freqs:T,total:k?.total??new Float64Array(E),bands:k?.bands??[]}}i.clearRect(0,0,o,s);let p=gm(e),f=a.on!==!1;Fm(i,o,s,c,l,d,p);let{freqs:m,total:g,bands:b}=t.cache,h=Array.from(m,E=>Nn(E,o)),y=Pt(0,s,c,l);b.forEach((E,T)=>{if(!E||!E.some($=>Math.abs($)>.05))return;let k=f?d.bands[Vr(a,a.bands[T])-1]:d.quiet,v=Array.from(E,$=>Pt($,s,c,l));i.save(),t.active&&a.bands[T]?.id===t.active&&(i.globalAlpha=.14,i.fillStyle=k,hl(i,h,v,y)),i.globalAlpha=f?.75:.4,i.strokeStyle=k,i.lineWidth=.75,lo(i,h,v),i.restore()});let x=Array.from(g,E=>Pt(E,s,c,l)),w=f?d.curve:d.quiet;i.save(),i.fillStyle=f?d.fill:d.quiet,i.globalAlpha=f?.2:.08,hl(i,h,x,y),i.restore(),i.save(),i.strokeStyle=f?d.fill:w,i.lineJoin="round",i.lineCap="round",f&&(i.globalAlpha=.16,i.lineWidth=4,lo(i,h,x)),i.globalAlpha=1,i.strokeStyle=w,i.lineWidth=1.25,lo(i,h,x),i.restore(),zm(e),Ur(e)}function Fm(e,t,n,a,i,o,s){e.save(),e.lineWidth=1;for(let c=10;c<=1e4;c*=10)for(let d=1;d<=9;d++){let u=c*d;if(u<sn||u>ka)continue;let p=Math.round(Nn(u,t))+.5;e.globalAlpha=ul.includes(u)?.9:.35,e.strokeStyle=o.grid,e.beginPath(),e.moveTo(p,0),e.lineTo(p,n),e.stroke()}for(let c of xm)if(!(c>a))for(let d of[1,-1]){let u=Math.round(Pt(c*d,n,a,i))+.5;e.globalAlpha=c===12?.75:.4,e.strokeStyle=o.grid,e.beginPath(),e.moveTo(0,u),e.lineTo(t,u),e.stroke()}e.globalAlpha=1,e.strokeStyle=o.zero;let l=Math.round(Pt(0,n,a,i))+.5;e.beginPath(),e.moveTo(0,l),e.lineTo(t,l),e.stroke(),e.font=s,e.fillStyle=o.label,e.globalAlpha=.9,e.textBaseline="bottom",e.textAlign="left";for(let c of ul){let d=c>=1e3?`${c/1e3}k`:String(c),u=e.measureText(d).width,p=Nn(c,t)+3;e.fillText(d,p+u+2>t?Nn(c,t)-u-3:p,n-2)}e.textBaseline="bottom",e.textAlign="right";for(let c of[12,0,-12]){if(Math.abs(c)>a)continue;let d=Pt(c,n,a,i);e.fillText(c>0?`+${c}`:c<0?`−${-c}`:"0",t-3,Math.round(d)-1)}e.restore()}function ci(e,t,n){e.moveTo(t[0],n[0]);for(let a=1;a<t.length-1;a++){let i=(t[a]+t[a+1])/2,o=(n[a]+n[a+1])/2;e.quadraticCurveTo(t[a],n[a],i,o)}e.lineTo(t[t.length-1],n[n.length-1])}function lo(e,t,n){e.beginPath(),ci(e,t,n),e.stroke()}function hl(e,t,n,a){e.beginPath(),ci(e,t,n),e.lineTo(t[t.length-1],a),e.lineTo(t[0],a),e.closePath(),e.fill()}function Ad(e){return e.closest("[data-nc-maxable]")}function Nm(e){let t=e.ownerDocument?.defaultView;try{return!!t?.matchMedia?.("(hover: hover) and (pointer: fine)").matches}catch{return!1}}function Ed(e){let t=Ad(e);return!!t&&!t.hasAttribute("data-nc-max")&&!Nm(e)}function Gr(e){let t=Ed(e);t?e.dataset.locked="":delete e.dataset.locked;for(let n of e.querySelectorAll(".nc-eq-node"))n instanceof HTMLElement&&(n.setAttribute("tabindex",t?"-1":"0"),t?n.setAttribute("aria-hidden","true"):n.removeAttribute("aria-hidden"));if(t){let n=be.get(e);n?.active&&(n.active=null,Ur(e))}return t}function zm(e){Gr(e);let t=be.get(e);if(!t?.box)return;let{w:n,h:a,pad:i}=t.box,o=t.control.range??18;for(let s of t.control.bands){let l=Wr(e,s.id);l instanceof HTMLElement&&(l.style.left=`${Nn(s.hz,n).toFixed(1)}px`,l.style.top=`${Pt(s.db*Hr(s),a,o,i).toFixed(1)}px`)}}function Dm(e,t,n,a){let i=a/2/n,o=new Float32Array(e),s=new Float32Array(e),l=new Float32Array(e);for(let c=0;c<e;c++){let d=(c-.5)/(e-1)*t,u=(c+.5)/(e-1)*t,p=Ka(d,t),f=Ka(u,t),m=Ka(c/(e-1)*t,t);o[c]=Math.min(n-1,p/i),s[c]=Math.min(n-1,f/i),l[c]=wm*Math.log2(m/1e3)}return{lo:o,hi:s,tilt:l}}function qm(e,t,n){let a=Math.floor(t),i=Math.ceil(n);if(i-a<=1){let s=t-a,l=e[a]??-1/0,c=e[Math.min(e.length-1,a+1)]??l;return l+(c-l)*s}let o=-1/0;for(let s=a;s<=i&&s<e.length;s++)e[s]>o&&(o=e[s]);return o}function Bm(e){let t=be.get(e);if(t){if(!t.control.spectrum){Td(e);return}if(!t.spec){t.spec={analyser:null,buf:null,disp:null,map:null,raf:0,timer:0,last:0,loud:0,visible:!1,io:null};let n=e.ownerDocument.defaultView?.IntersectionObserver;n?(t.spec.io=new n(a=>{let i=be.get(e)?.spec;i&&(i.visible=a.some(o=>o.isIntersecting),Ho(e))}),t.spec.io.observe(e)):t.spec.visible=!0}Ho(e)}}function Ho(e){let t=be.get(e),n=t?.spec;if(!n)return;let a=e.ownerDocument;if(!(e.isConnected&&n.visible&&a.visibilityState!=="hidden"&&t.control.spectrum)){Sd(e);return}if(!n.analyser){if(n.source=t.control.spectrum,n.analyser=n.source.open?.()??null,!n.analyser)return;n.buf=new Float32Array(n.analyser.frequencyBinCount),n.loud=Wo(e),n.onVis||(n.onVis=()=>Ho(e),a.addEventListener("visibilitychange",n.onVis))}!n.raf&&!n.timer&&Uo(e,!1)}function Wo(e){return e.ownerDocument.defaultView?.performance?.now()??Date.now()}function Uo(e,t){let n=be.get(e)?.spec,a=e.ownerDocument.defaultView;!n||!a||(t?n.timer=a.setTimeout(()=>(n.timer=0,co(e,Wo(e))),bm):typeof a.requestAnimationFrame=="function"?n.raf=a.requestAnimationFrame(i=>(n.raf=0,co(e,i))):n.timer=a.setTimeout(()=>(n.timer=0,co(e,Wo(e))),jo))}function Sd(e){let t=be.get(e)?.spec;if(!t)return;let n=e.ownerDocument.defaultView;t.raf&&n?.cancelAnimationFrame?.(t.raf),t.timer&&n?.clearTimeout(t.timer),t.raf=0,t.timer=0,t.analyser&&(t.source?.close?.(),t.analyser=null,t.source=null),t.disp&&t.disp.fill(-1/0);let a=e.querySelector(".nc-eq-spectrum");a instanceof HTMLCanvasElement&&a.getContext("2d")?.clearRect(0,0,a.width,a.height)}function Td(e){let t=be.get(e)?.spec;if(!t)return;Sd(e),t.io?.disconnect(),t.onVis&&e.ownerDocument.removeEventListener("visibilitychange",t.onVis);let n=be.get(e);n&&(n.spec=null)}function co(e,t){let n=be.get(e),a=n?.spec;if(!n||!a)return;if(!e.isConnected){Td(e);return}if(!a.analyser)return;if(t-a.last<jo-4&&!a.idle){Uo(e,!1);return}let i=a.last?Math.min(.25,(t-a.last)/1e3):jo/1e3;a.last=t;let o=e.querySelector(".nc-eq-spectrum");if(!(o instanceof HTMLCanvasElement))return;let{ctx:s,w:l,h:c}=$d(o);if(!s)return;let d=Math.max(16,Math.round(l/2)),u=a.analyser.context?.sampleRate??n.control.sampleRate??48e3;(!a.map||a.map.cols!==d||a.map.w!==l||a.map.sr!==u)&&(a.map={cols:d,w:l,sr:u,...Dm(d,l,a.buf.length,u)},a.disp=new Float32Array(d).fill(-1/0)),a.analyser.getFloatFrequencyData(a.buf);let p=-1/0,f=km*i,{lo:m,hi:g,tilt:b}=a.map;for(let y=0;y<d;y++){let x=qm(a.buf,m[y],g[y]);x>p&&(p=x);let w=x+b[y],E=a.disp[y]-f;a.disp[y]=w>E?w:E}p>ym&&(a.loud=t);let h=t-a.loud>vm;s.clearRect(0,0,l,c),(!h||a.disp.some(y=>y>Qt))&&Rm(s,l,c,a.disp,n.colours??Md(e)),a.idle=h&&!a.disp.some(y=>y>Qt),Uo(e,a.idle)}function Rm(e,t,n,a,i){let o=a.length,s=new Array(o),l=new Array(o),c=d=>{let u=a[Math.max(0,Math.min(o-1,d))];return Number.isFinite(u)?u:Qt};for(let d=0;d<o;d++){let u=c(d)*.36+(c(d-1)+c(d+1))*.22+(c(d-2)+c(d+2))*.1,p=(Math.max(Qt,Math.min(dl,Number.isFinite(u)?u:Qt))-Qt)/(dl-Qt);s[d]=d/(o-1)*t,l[d]=n-p*n}e.save(),e.fillStyle=i.spectrum,e.globalAlpha=.13,e.beginPath(),ci(e,s,l),e.lineTo(t,n),e.lineTo(0,n),e.closePath(),e.fill(),e.globalAlpha=.32,e.strokeStyle=i.spectrum,e.lineWidth=1,e.beginPath(),ci(e,s,l),e.stroke(),e.restore()}var We=new WeakMap,Im=450,Pm=6,Om=33,uo=24,_m="http://www.w3.org/2000/svg";function jm(e,t){let n=1-e/Math.max(1,t);return Math.round(Math.max(0,Math.min(1,n))*100)/100}function Hm(e,t){for(let n=0;n<t.length;n++)if(e<t[n])return n;return t.length-1}function Wm(e,t,n,a,i){let o=e.slice();if(t===a)return o[a]=i,o;let s=t<a?1:-1;for(let l=t;l!==a+s;l+=s){let c=(l-t)/(a-t);o[l]=Math.round((n+(i-n)*c)*100)/100}return o}function Um(e,t){let n=e.steps[t],a=(e.shapes??[]).find(o=>o.value===n.shape),i=e.played!==void 0&&t>=e.played?", not playing":"";return`Step ${t+1} of ${e.steps.length}: ${Math.round(n.level*100)}%${a?`, ${a.label}`:""}${i}`}function Zt(e,t){let n=document.createElementNS(_m,e);for(let[a,i]of Object.entries(t))n.setAttribute(a,String(i));return n}function Ld(e){let t=Zt("svg",{class:"nc-lsteps-ico",viewBox:"0 0 20 10","aria-hidden":"true",focusable:"false"});return t.append(Zt("path",{d:e})),t}function Vm(e,t){let n=document.createElement("div");n.className="nc-lsteps",n.dataset.ncId=e.id,n.dataset.ncLsteps="",n.setAttribute("role","group");let a=document.createElement("div");a.className="nc-lsteps-plot",a.tabIndex=0,a.setAttribute("role","slider"),a.setAttribute("aria-orientation","vertical"),a.setAttribute("aria-valuemin","0"),a.setAttribute("aria-valuemax","100"),a.setAttribute("aria-keyshortcuts","ArrowLeft ArrowRight ArrowUp ArrowDown PageUp PageDown Enter");let i=document.createElement("div");i.className="nc-lsteps-axis",i.setAttribute("aria-hidden","true");let o=document.createElement("div");o.className="nc-lsteps-shapes",o.setAttribute("role","tablist");let s=document.createElement("div");s.className="nc-lsteps-pick",s.setAttribute("role","menu"),s.hidden=!0,n.append(a,i,o,s);let l=document.createElement("i");l.className="nc-token-probe",l.dataset.ncProbe="",n.append(l);let c={control:e,lookup:t,focus:0,drag:null,timer:0,loop:0,last:-2,lastLocked:null,count:-1,shapeKey:"",outside:null};return We.set(n,c),Km(n,a),Ym(n,s),Cd(n,e),n}function Qe(e){let t=We.get(e),n=t?.lookup?.(e);return n?.type==="levelSteps"?n:t?.control}function Gm(e){return[...e.querySelectorAll(".nc-lsteps-step")].map(t=>t.getBoundingClientRect().right)}function po(e,t){let n=(e.querySelector(".nc-lsteps-step")??e).getBoundingClientRect(),a=Gm(e);return{i:Hm(t.clientX,a),level:jm(t.clientY-n.top,n.height)}}function Km(e,t){let n=We.get(e),a=()=>{n.timer&&(clearTimeout(n.timer),n.timer=0)};t.addEventListener("pointerdown",o=>{let s=Qe(e);if(!s||o.button>0||!s.steps.length)return;o.preventDefault(),di(e),t.setPointerCapture?.(o.pointerId);let l=po(t,o),c=s.steps.map(d=>d.level);n.drag={id:o.pointerId,x:o.clientX,y:o.clientY,start:c,levels:c,i:l.i,level:l.level,moved:!1,long:!1},n.focus=l.i,fl(e,l.i,l.level,l.i,l.level,!1),a(),n.timer=setTimeout(()=>{n.timer=0;let d=n.drag;!d||d.moved||(d.long=!0,Qe(e)?.onLevels(d.start.slice(),!0),ho(e,d.i))},Im)}),t.addEventListener("pointermove",o=>{let s=n.drag;if(!s||s.id!==o.pointerId||s.long||!s.moved&&Math.hypot(o.clientX-s.x,o.clientY-s.y)<Pm)return;s.moved=!0,a();let l=po(t,o);fl(e,s.i,s.level,l.i,l.level,!1),s.i=l.i,s.level=l.level});let i=o=>{let s=n.drag;!s||s.id!==o.pointerId||(a(),n.drag=null,t.releasePointerCapture?.(o.pointerId),s.long||Qe(e)?.onLevels(s.levels.slice(),!0),Vo(e,-1))};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",o=>{let s=n.drag;!s||s.id!==o.pointerId||(a(),n.drag=null,s.long||Qe(e)?.onLevels(s.start.slice(),!0),Vo(e,-1))}),t.addEventListener("contextmenu",o=>{Qe(e)?.onShape&&(o.preventDefault(),ho(e,po(t,o).i))}),t.addEventListener("keydown",o=>{let s=Qe(e);if(!s||!s.steps.length)return;let l=s.steps.length,c=Math.min(n.focus,l-1),d=s.steps[c].level,u=p=>{let f=s.steps.map(m=>m.level);f[c]=Math.round(Math.max(0,Math.min(1,p))*100)/100,s.onLevels(f,!0)};switch(o.key){case"ArrowLeft":n.focus=(c-1+l)%l;break;case"ArrowRight":n.focus=(c+1)%l;break;case"ArrowUp":u(d+(o.shiftKey?.01:.05));break;case"ArrowDown":u(d-(o.shiftKey?.01:.05));break;case"PageUp":u(d+.25);break;case"PageDown":u(d-.25);break;case"Home":u(1);break;case"End":u(0);break;case"Enter":case" ":if(!s.onShape)return;ho(e,c);break;default:return}o.preventDefault(),Go(e)}),t.addEventListener("focus",()=>Go(e)),t.addEventListener("blur",()=>{for(let o of t.querySelectorAll("[data-focus]"))o.removeAttribute("data-focus")})}function fl(e,t,n,a,i,o){let s=We.get(e).drag;s&&(s.levels=Wm(s.levels,t,n,a,i),Vo(e,a,s.levels[a]),Qe(e)?.onLevels(s.levels.slice(),o))}function Vo(e,t,n){for(let a of e.querySelectorAll(".nc-lsteps-step"))Number(a.dataset.i)===t?(a.dataset.dragging="true",a.dataset.level=`${Math.round(n*100)}%`):a.removeAttribute("data-dragging")}function Go(e){let t=We.get(e),n=e.querySelector(".nc-lsteps-plot"),a=Qe(e);if(!n||!a)return;for(let o of n.querySelectorAll(".nc-lsteps-step"))Number(o.dataset.i)===t.focus?o.dataset.focus="true":o.removeAttribute("data-focus");let i=Math.min(t.focus,a.steps.length-1);n.setAttribute("aria-valuenow",String(Math.round((a.steps[i]?.level??0)*100))),n.setAttribute("aria-valuetext",Um(a,i))}function Ym(e,t){t.addEventListener("keydown",n=>{if(n.key==="Escape"){n.preventDefault(),di(e,!0);return}let a=[...t.querySelectorAll("button")],i=a.indexOf(n.target);(n.key==="ArrowRight"||n.key==="ArrowDown")&&(n.preventDefault(),a[(i+1)%a.length]?.focus()),(n.key==="ArrowLeft"||n.key==="ArrowUp")&&(n.preventDefault(),a[(i-1+a.length)%a.length]?.focus())}),We.get(e).outside=n=>{!t.hidden&&!t.contains(n.target)&&di(e)}}function ho(e,t){let n=Qe(e),a=e.querySelector(".nc-lsteps-pick"),i=e.querySelector(".nc-lsteps-plot");if(!n?.onShape||!a||!i)return;let o=We.get(e);o.focus=t,a.textContent="";let s=document.createElement("span");s.className="nc-lsteps-pick-head",s.textContent=`Step ${t+1}`,a.append(s);for(let m of n.shapes??[]){let g=document.createElement("button");g.type="button",g.setAttribute("role","menuitemradio"),g.setAttribute("aria-checked",n.steps[t]?.shape===m.value?"true":"false"),m.icon&&g.append(Ld(m.icon)),g.append(document.createTextNode(m.label)),g.addEventListener("click",()=>{Qe(e)?.onShape?.(t,m.value),di(e,!0)}),a.append(g)}a.setAttribute("aria-label",`Shape of step ${t+1}`),a.hidden=!1,e.ownerDocument.addEventListener("pointerdown",o.outside,!0);let l=i.querySelector(`.nc-lsteps-step[data-i="${t}"]`),c=e.getBoundingClientRect(),d=l?.getBoundingClientRect(),u=a.getBoundingClientRect().width,p=d?d.left+d.width/2-c.left:0,f=Math.max(0,Math.min(c.width-u,p-u/2));a.style.setProperty("--nc-lsteps-pick-x",`${Math.round(f)}px`),a.querySelector('[aria-checked="true"]')?.focus?.()??a.querySelector("button")?.focus?.()}function di(e,t=!1){let n=e.querySelector(".nc-lsteps-pick");!n||n.hidden||(e.ownerDocument.removeEventListener("pointerdown",We.get(e).outside,!0),n.hidden=!0,n.textContent="",t&&e.querySelector(".nc-lsteps-plot")?.focus?.())}function Xm(e,t){let n=We.get(e),a=e.querySelector(".nc-lsteps-plot"),i=e.querySelector(".nc-lsteps-axis");if(n.count!==t){n.count=t,a.textContent="",i.textContent="";for(let o=0;o<t;o++){let s=document.createElement("div");s.className="nc-lsteps-step",s.dataset.i=String(o),o%4===0&&o>0&&(s.dataset.beat="true");let l=Zt("svg",{viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":"true",focusable:"false"});l.append(Zt("rect",{class:"nc-lsteps-level",x:0,y:100,width:100,height:0}),Zt("path",{class:"nc-lsteps-env",d:""}),Zt("path",{class:"nc-lsteps-top",d:""}),Zt("line",{class:"nc-lsteps-floor",x1:0,y1:100,x2:100,y2:100})),s.append(l),a.append(s);let c=document.createElement("span");o%4===0&&(c.textContent=String(o+1)),o%4===0&&o>0&&(c.dataset.beat="true"),i.append(c)}}}function Cd(e,t){let n=We.get(e);if(!n)return;n.control=t;let a=t.steps.length;Xm(e,a),e.setAttribute("aria-label",t.label??"Steps"),t.help?e.setAttribute("data-nc-help",t.help):e.removeAttribute("data-nc-help"),e.dataset.on=t.on===!1?"false":"true";let i=e.querySelector(".nc-lsteps-plot");i.setAttribute("aria-label",t.label??"Steps");let o=Math.max(.5,Math.min(.75,t.swing??.5)),s=i.querySelectorAll(".nc-lsteps-step"),l=e.querySelectorAll(".nc-lsteps-axis > span");t.steps.forEach((m,g)=>{let b=s[g];if(!b)return;let h=String((g%2?1-o:o)*2);b.style.setProperty("--nc-lsteps-grow",h),l[g]?.style.setProperty("--nc-lsteps-grow",h),t.played!==void 0&&g>=t.played?b.dataset.out="true":b.removeAttribute("data-out"),b.dataset.zero=m.level<=0?"true":"false";let y=Math.max(0,Math.min(1,m.level)),x=b.querySelector(".nc-lsteps-level");x.setAttribute("y",String(100-y*100)),x.setAttribute("height",String(y*100));let w=t.curve?t.curve(g,uo):null,E="M0 100",T="";for(let k=0;k<=uo;k++){let v=w?Math.max(0,Math.min(1,w[k]??y)):y,$=k/uo*100,A=100-v*100;E+=` L${$.toFixed(2)} ${A.toFixed(2)}`,T+=`${k?" L":"M"}${$.toFixed(2)} ${A.toFixed(2)}`}b.querySelector(".nc-lsteps-env").setAttribute("d",`${E} L100 100 Z`),b.querySelector(".nc-lsteps-top").setAttribute("d",T)});let c=e.querySelector(".nc-lsteps-shapes"),d=(t.shapes??[]).map(m=>`${m.value}:${m.label}`).join();if(d!==n.shapeKey){n.shapeKey=d,c.textContent="";for(let m of t.shapes??[]){let g=document.createElement("button");g.type="button",g.className="nc-lsteps-shape",g.setAttribute("role","tab"),g.dataset.shape=String(m.value),m.icon&&g.append(Ld(m.icon)),g.append(document.createTextNode(m.label)),g.addEventListener("click",()=>Qe(e)?.onShapeAll?.(m.value)),c.append(g)}}c.hidden=!(t.shapes?.length&&t.onShapeAll),c.setAttribute("aria-label",t.shapesLabel??"Shape of every step");let u=t.played??a,p=t.steps[0]?.shape,f=t.steps.slice(0,u).every(m=>m.shape===p);for(let m of c.querySelectorAll(".nc-lsteps-shape")){let g=f&&m.dataset.shape===String(p);m.setAttribute("aria-selected",g?"true":"false"),m.tabIndex=g||!f&&m===c.firstElementChild?0:-1}n.focus>=a&&(n.focus=0),Go(e),n.last=-2,Qm(e)}function Qm(e){let t=We.get(e),n=e.ownerDocument?.defaultView;if(!t||t.loop||!t.control.playhead||!n?.requestAnimationFrame){t&&!t.control.playhead&&fo(e,null);return}let a=0,i=o=>{if(t.loop=0,!e.isConnected||!t.control.playhead){fo(e,null);return}o-a>=Om&&(a=o,fo(e,t.control.playhead())),t.loop=n.requestAnimationFrame(i)};t.loop=n.requestAnimationFrame(i)}function fo(e,t){let n=We.get(e),a=t&&Number.isInteger(t.step)?t.step:-1,i=!!t?.locked;if(!(n.last===a&&n.lastLocked===i)){n.last=a,n.lastLocked=i;for(let o of e.querySelectorAll(".nc-lsteps-step"))Number(o.dataset.i)===a?(o.dataset.playhead="true",o.dataset.locked=i?"true":"false"):(o.removeAttribute("data-playhead"),o.removeAttribute("data-locked"));e.dataset.free=t&&!i?"true":"false"}}var Zm=.8912509381337456,Ko=32,Jm=250,eg=1200,tg=.2,Fd=1.5;function ng(e){let t=Number(e);if(!(t>0))return 0;let n=(20*Math.log10(t)- -48)/48;return n<=0?0:n>=1?1:n}function ag(e=globalThis.document){let t=e.createElement("span");t.className="nc-fx-level",t.setAttribute("aria-hidden","true"),t.dataset.ncRows="2";for(let n of["in","out"]){let a=e.createElement("span");a.className="nc-fx-level-bar",a.dataset.ncLevel=n;let i=e.createElement("span");i.className="nc-fx-level-fill",a.append(i),t.append(a)}return t}var ui=new WeakMap,ml=new WeakMap;function gl(e,t,n){let a=e.ownerDocument?.defaultView;if(typeof a?.getComputedStyle!="function")return n;let i=String(a.getComputedStyle(e).getPropertyValue(`--nc-ui-${t}`)??"").trim(),o=Number.parseFloat(i);return Number.isFinite(o)?i.endsWith("ms")?o/1e3:o:n}function ig(e){let t=ml.get(e);if(t)return t;let n=e.defaultView;t={doc:e,recs:new Set,io:null,raf:0,timer:0,last:0,loud:0,idle:!1,frames:0};let a=n?.IntersectionObserver;return a&&(t.io=new a(i=>{for(let o of i){let s=ui.get(o.target);s&&(s.seen.set(o.target,o.isIntersecting),sa(s))}Mn(t)})),e.addEventListener("visibilitychange",()=>{for(let i of t.recs)sa(i);Mn(t)}),ml.set(e,t),t}var Nd=e=>e.els.some(t=>t.isConnected);function og(e){if(!e.loop.io)return Nd(e);for(let t of e.els)if(e.seen.get(t)===!0&&t.isConnected)return!0;return!1}function sa(e){let t=!e.dead&&!!e.source&&og(e)&&e.loop.doc.visibilityState!=="hidden";if(t&&!e.open){let n=typeof e.source.open=="function"?e.source.open():!0;e.open=n!==!1,e.open&&(e.loop.loud=Kr(e.loop))}else!t&&e.open&&(e.open=!1,e.source?.close?.(),Qo(e))}function Kr(e){return e.doc.defaultView?.performance?.now()??Date.now()}function Mn(e){let t=!1;for(let n of e.recs)n.open&&(t=!0);if(!t){zd(e);return}e.idle&&e.timer&&(e.doc.defaultView?.clearTimeout(e.timer),e.timer=0,e.idle=!1,e.loud=Kr(e)),!e.raf&&!e.timer&&Yo(e,!1)}function Yo(e,t){let n=e.doc.defaultView;if(!n)return;let a=()=>bl(e,Kr(e));t?e.timer=n.setTimeout(()=>(e.timer=0,a()),Jm):typeof n.requestAnimationFrame=="function"?e.raf=n.requestAnimationFrame(i=>(e.raf=0,bl(e,i))):e.timer=n.setTimeout(()=>(e.timer=0,a()),Ko)}function zd(e){let t=e.doc.defaultView;e.raf&&t?.cancelAnimationFrame?.(e.raf),e.timer&&t?.clearTimeout(e.timer),e.raf=0,e.timer=0,e.idle=!1,e.last=0}function bl(e,t){if(t-e.last<Ko-4&&!e.idle&&e.last){Yo(e,!1);return}let n=e.last?Math.min(.25,(t-e.last)/1e3):Ko/1e3;e.last=t,e.frames++;let a=!1,i=!1;for(let o of e.recs){if(!Nd(o)){(o.placed||e.frames-o.born>90)&&Dd(o);continue}o.placed=!0,o.open&&(i=!0,rg(o,n,t)&&(e.loud=t),(o.disp[0]>0||o.disp[1]>0)&&(a=!0))}if(!i){zd(e);return}e.idle=t-e.loud>eg&&!a,Yo(e,e.idle)}function rg(e,t,n){if(e.fall<0){let f=e.els[0];e.fall=gl(f,"motion-meter-fall",tg),e.hold=gl(f,"motion-meter-hold",Fd)}let a=null;try{a=e.source.read()}catch{a=null}let i=typeof a=="number",o=i?a:Number(a?.in)||0,s=!i&&a!==null&&typeof a=="object"&&typeof a.out=="number",l=s&&Number(a.out)||0,c=s?"2":"1";if(e.rows!==c){e.rows=c;for(let f of e.els)f.dataset.ncRows=c}let d=e.fall>0?Math.exp(-t/e.fall):0,u=[o,l],p=!1;for(let f=0;f<2;f++){let m=ng(u[f]);m>0&&(p=!0),e.disp[f]=m>=e.disp[f]?m:m+(e.disp[f]-m)*d,e.disp[f]<.001&&(e.disp[f]=0),u[f]>=Zm&&(e.clipAt[f]=n);let g=e.clipAt[f]>0&&n-e.clipAt[f]<e.hold*1e3;Xo(e,f,e.disp[f],g)}return p}function Xo(e,t,n,a){let i=Math.round(n*1e3)/1e3,o=a?"true":"false";if(!(e.shown[t]===i&&e.clipShown[t]===o)){e.shown[t]=i,e.clipShown[t]=o;for(let s of e.els){let l=s.children[t]?.firstElementChild;l&&(l.style.transform=`scaleY(${i})`,l.dataset.clip=o)}}}function Qo(e){e.disp[0]=0,e.disp[1]=0,e.clipAt[0]=0,e.clipAt[1]=0,Xo(e,0,0,!1),Xo(e,1,0,!1)}function Dd(e){e.open&&(e.open=!1,e.source?.close?.()),e.dead=!0,e.loop.recs.delete(e);for(let t of e.els)e.loop.io?.unobserve(t),ui.get(t)===e&&ui.delete(t)}function sg(e,t){let n=(Array.isArray(e)?e:[e]).filter(Boolean),a=n[0]?.ownerDocument??globalThis.document,i=ig(a),o={els:n,source:t??null,loop:i,open:!1,dead:!1,seen:new Map,born:i.frames,placed:!1,disp:[0,0],shown:[-1,-1],clipShown:["",""],clipAt:[0,0],fall:-1,hold:Fd,rows:""};for(let s of n)ui.set(s,o),i.io?.observe(s);if(i.recs.add(o),Qo(o),!i.io){let s=a.defaultView,l=()=>{sa(o),Mn(i)};typeof s?.requestAnimationFrame=="function"?s.requestAnimationFrame(l):setTimeout(l,0)}return{set(s){let l=s??null;if(!o.dead){if(l===o.source){sa(o),Mn(i);return}o.open&&(o.open=!1,o.source?.close?.(),Qo(o)),o.source=l,sa(o),Mn(i)}},destroy(){o.dead||Dd(o),Mn(i)}}}var lg=[-48,-24,-12,0],Zo="−",yl=e=>e>0?20*Math.log10(e):-1/0;function pa(e){return e>-48?e>=0?1:(e- -48)/48:0}function qd(e){return e>0?e>=24?1:e/24:0}function Jo(e,t=!1){if(t)return`${e>.05?Zo:""}${Math.abs(e).toFixed(1)} dB`;if(!(e>-48))return"—";let n=Math.round(e*10)/10;return`${n<0?Zo:n>0?"+":""}${Math.abs(n).toFixed(1)}`}function Ge(e,t,n){let a=e.createElement("span");return a.className=t,n!==void 0&&(a.textContent=n),a}function cg(e=globalThis.document){ug(e);let t=e.createElement("div");t.className="nc-comp-gauge",t.setAttribute("aria-hidden","true");for(let[a,i]of[["in","In"],["gr","GR"],["out","Out"]]){t.append(Ge(e,"nc-comp-gauge-label",i));let o=Ge(e,"nc-comp-gauge-bar");o.dataset.ncGauge=a,o.append(Ge(e,"nc-comp-gauge-fill"),Ge(e,"nc-comp-gauge-peak")),a!=="gr"&&o.append(Ge(e,"nc-comp-gauge-hot")),a==="in"&&o.append(Ge(e,"nc-comp-gauge-th")),t.append(o,Ge(e,"nc-comp-gauge-val",a==="gr"?Jo(0,!0):Jo(-1/0)))}let n=Ge(e,"nc-comp-gauge-ticks");for(let a of lg){let i=Ge(e,"",a===0?"0":`${Zo}${-a}`);i.style.left=`${pa(a)*100}%`,n.append(i)}return t.append(Ge(e,""),n,Ge(e,"")),t}var dg=`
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
`;function ug(e){if(!e?.head||e.head.querySelector("style[data-nc-comp-gauge]"))return;let t=e.createElement("style");t.dataset.ncCompGauge="",t.textContent=dg,e.head.append(t)}var pi=new WeakMap,vl=new WeakMap;function wl(e,t,n){let a=e.ownerDocument?.defaultView;if(typeof a?.getComputedStyle!="function")return n;let i=String(a.getComputedStyle(e).getPropertyValue(`--nc-ui-${t}`)??"").trim(),o=Number.parseFloat(i);return Number.isFinite(o)?i.endsWith("ms")?o/1e3:o:n}var hi=e=>e.doc.defaultView?.performance?.now()??Date.now();function pg(e){let t=vl.get(e);if(t)return t;let n=e.defaultView;t={doc:e,recs:new Set,io:null,raf:0,timer:0,last:0,loud:0,idle:!1};let a=n?.IntersectionObserver;return a&&(t.io=new a(i=>{for(let o of i){let s=pi.get(o.target);s&&(s.seen=o.isIntersecting,fi(s))}mi(t)})),e.addEventListener("visibilitychange",()=>{for(let i of t.recs)fi(i);mi(t)}),vl.set(e,t),t}function fi(e){let t=e.loop.io?e.seen&&e.el.isConnected:e.el.isConnected,n=!e.dead&&!!e.source&&t&&e.loop.doc.visibilityState!=="hidden";if(n&&!e.open){let a=typeof e.source.open=="function"?e.source.open():!0;e.open=a!==!1,e.open&&(e.loop.loud=hi(e.loop))}else!n&&e.open&&(e.open=!1,e.source?.close?.(),tr(e))}function mi(e){let t=!1;for(let n of e.recs)n.open&&(t=!0);if(!t)return Bd(e);e.idle&&e.timer&&(e.doc.defaultView?.clearTimeout(e.timer),e.timer=0,e.idle=!1,e.loud=hi(e)),!e.raf&&!e.timer&&er(e,!1)}function er(e,t){let n=e.doc.defaultView;n&&(t?e.timer=n.setTimeout(()=>(e.timer=0,mo(e,hi(e))),250):typeof n.requestAnimationFrame=="function"?e.raf=n.requestAnimationFrame(a=>(e.raf=0,mo(e,a))):e.timer=n.setTimeout(()=>(e.timer=0,mo(e,hi(e))),32))}function Bd(e){let t=e.doc.defaultView;e.raf&&t?.cancelAnimationFrame?.(e.raf),e.timer&&t?.clearTimeout(e.timer),e.raf=0,e.timer=0,e.idle=!1,e.last=0}function mo(e,t){if(e.last&&!e.idle&&t-e.last<28)return er(e,!1);let n=e.last?Math.min(.25,(t-e.last)/1e3):32/1e3;e.last=t;let a=!1,i=!1;for(let o of e.recs){if(!o.el.isConnected){o.placed&&Rd(o);continue}o.placed=!0,o.open&&(a=!0,hg(o,n,t)&&(e.loud=t),o.disp.some(s=>s>0)&&(i=!0))}if(!a)return Bd(e);e.idle=t-e.loud>1200&&!i,er(e,e.idle)}function hg(e,t,n){e.fall<0&&(e.fall=wl(e.el,"motion-meter-fall",.2),e.hold=wl(e.el,"motion-meter-hold",1.5));let a=null;try{a=e.source.read()}catch{a=null}let i=e.on();!i&&e.wasOn&&(e.disp[1]=e.disp[2]=0,e.peakDb[1]=0,e.peakDb[2]=-1/0),e.wasOn=i;let o=yl(Number(a?.in)||0),s=i?yl(Number(a?.out)||0):-1/0,l=i?Math.max(0,Number(a?.gr)||0):0,c=[pa(o),qd(l),pa(s)],d=[o,l,s],u=e.fall>0?Math.exp(-t/e.fall):0;for(let p=0;p<3;p++){let f=c[p];e.disp[p]=f>=e.disp[p]?f:f+(e.disp[p]-f)*u,e.disp[p]<.001&&(e.disp[p]=0);let m=d[p]>=e.peakDb[p];(m||n-e.peakAt[p]>e.hold*1e3)&&(m?(e.peakDb[p]=d[p],e.peakAt[p]=n):e.peakDb[p]=Math.max(p===1?l:d[p],e.peakDb[p]-t*20))}return Yr(e,i),o>-48||l>0}function Yr(e,t){let n=e.el.querySelectorAll(":scope > .nc-comp-gauge-bar"),a=e.el.querySelectorAll(":scope > .nc-comp-gauge-val"),i=t?"false":"true";e.el.dataset.ncOff!==i&&(e.el.dataset.ncOff=i);for(let c=0;c<3;c++){let d=n[c];if(!d)continue;let u=c===1,p=Math.round(e.disp[c]*1e3)/1e3,f=u?qd(e.peakDb[c]):pa(e.peakDb[c]),m=!u&&e.peakDb[c]>=-1?"true":"false",g=`${p}|${Math.round(f*1e3)}|${m}`;if(e.shown[c]!==g){e.shown[c]=g;let h=d.children[0],y=d.children[1];h.style.transform=`scaleX(${p})`,y.style.left=u?`${(1-f)*100}%`:`${f*100}%`,y.hidden=f<=0,d.dataset.hot=m}let b=Jo(e.peakDb[c],u);a[c]&&a[c].textContent!==b&&(a[c].textContent=b)}let o=e.el.querySelector(".nc-comp-gauge-th"),s=e.threshold(),l=typeof s=="number"&&Number.isFinite(s)?`${pa(s)*100}%`:"";o&&o.style.left!==l&&(o.style.left=l,o.hidden=!l)}function tr(e){e.disp=[0,0,0],e.peakDb=[-1/0,0,-1/0],e.peakAt=[0,0,0],e.shown=["","",""],Yr(e,e.on())}function Rd(e){e.open&&(e.open=!1,e.source?.close?.()),e.dead=!0,e.loop.recs.delete(e),e.loop.io?.unobserve(e.el),pi.get(e.el)===e&&pi.delete(e.el)}function fg(e,t){let n=e.ownerDocument??globalThis.document,a=pg(n),i={el:e,loop:a,open:!1,dead:!1,seen:!1,placed:!1,source:t?.source??null,threshold:t?.threshold??(()=>null),on:t?.on??(()=>!0),wasOn:!0,disp:[0,0,0],peakDb:[-1/0,0,-1/0],peakAt:[0,0,0],shown:["","",""],fall:-1,hold:1.5};if(pi.set(e,i),a.recs.add(i),a.io?.observe(e),tr(i),!a.io){let o=n.defaultView,s=()=>{fi(i),mi(a)};typeof o?.requestAnimationFrame=="function"?o.requestAnimationFrame(s):setTimeout(s,0)}return{set(o){if(i.dead)return;i.threshold=o?.threshold??i.threshold,i.on=o?.on??i.on;let s=o?.source??null;s!==i.source&&(i.open&&(i.open=!1,i.source?.close?.()),i.source=s,tr(i)),Yr(i,i.on()),fi(i),mi(a)},destroy(){Rd(i)}}}var Id={slop:8,longPressMs:500,pitchPx:16},mg=class{constructor(e,t,n=Id){this.hit=e,this.emit=t,this.config=n,this.phase="idle",this.pointer=-1,this.pad=-1,this.x0=0,this.y0=0,this.t0=0,this.degrees=0,this.lastPad=-1}get state(){return this.phase}down(e,t,n,a){if(this.phase!=="idle")return!1;let i=this.hit(t,n);return i<0?!1:(this.phase="pending",this.pointer=e,this.pad=i,this.x0=t,this.y0=n,this.t0=a,this.degrees=0,!0)}tick(e){this.phase==="pending"&&e-this.t0>=this.config.longPressMs&&(this.phase="long",this.emit({kind:"long",pad:this.pad}))}move(e,t,n,a){if(e!==this.pointer)return;let i=t-this.x0,o=n-this.y0;if(this.phase==="pending"){if(this.tick(a),this.phase!=="pending"||Math.hypot(i,o)<this.config.slop)return;Math.abs(o)>=Math.abs(i)?this.phase="pitch":(this.phase="paint",this.lastPad=this.pad,this.emit({kind:"paint",pad:this.pad,phase:"start"}))}if(this.phase==="pitch"){let s=Math.trunc(-o/this.config.pitchPx);s!==this.degrees&&(this.degrees=s,this.emit({kind:"pitch",pad:this.pad,degrees:s,phase:"move"}))}else if(this.phase==="paint"){let s=this.hit(t,n);s>=0&&s!==this.lastPad&&(this.lastPad=s,this.emit({kind:"paint",pad:s,phase:"enter"}))}}up(e,t,n,a){e===this.pointer&&(this.phase==="pending"&&this.move(e,t,n,a),this.phase==="pending"?this.emit({kind:"tap",pad:this.pad}):this.phase==="pitch"?this.emit({kind:"pitch",pad:this.pad,degrees:this.degrees,phase:"commit"}):this.phase==="paint"&&this.emit({kind:"paint-end"}),this.reset())}cancel(e){e===this.pointer&&(this.phase==="pitch"?this.emit({kind:"pitch",pad:this.pad,degrees:0,phase:"cancel"}):this.phase==="paint"&&this.emit({kind:"paint-end"}),this.reset())}reset(){this.phase="idle",this.pointer=-1,this.pad=-1,this.lastPad=-1,this.degrees=0}};function gg(e,t,n,a=Id){let i=!1,o=0,s=(d,u)=>{let p=e.ownerDocument.elementFromPoint?.(d,u),f=[...e.querySelectorAll(t)],m=p?f.findIndex(h=>h===p||h.contains(p)):-1;if(m>=0)return m;let g=-1,b=Number.POSITIVE_INFINITY;return f.forEach((h,y)=>{if(h.hidden)return;let x=h.getBoundingClientRect();if(u<x.top||u>x.bottom)return;let w=Math.abs(d-(x.left+x.width/2));w<b&&w<=x.width&&(g=y,b=w)}),g},l=new mg(s,d=>{(d.kind==="paint"||d.kind==="long")&&(i=!0),n(d)},a),c=()=>{o&&clearTimeout(o),o=0};return e.addEventListener("pointerdown",d=>{d.button>0||(i=!1,l.down(d.pointerId,d.clientX,d.clientY,d.timeStamp)&&(c(),o=setTimeout(()=>l.tick(performance.now()),a.longPressMs)))}),e.addEventListener("pointermove",d=>{l.state!=="idle"&&(l.move(d.pointerId,d.clientX,d.clientY,d.timeStamp),l.state!=="pending"&&c())}),e.addEventListener("pointerup",d=>{c(),l.up(d.pointerId,d.clientX,d.clientY,d.timeStamp)}),e.addEventListener("pointercancel",d=>{c(),l.cancel(d.pointerId)}),e.addEventListener("click",d=>{i&&(i=!1,d.stopPropagation(),d.preventDefault())},!0),e.addEventListener("contextmenu",d=>d.preventDefault()),l}var Pd="netcomposer.groups.v1";function Xr(){try{return globalThis.localStorage??null}catch{return null}}function Od(e=Xr(),t=Pd){try{let n=JSON.parse(e?.getItem(t)??"{}"),a=new Map;if(n&&typeof n=="object"&&!Array.isArray(n))for(let[i,o]of Object.entries(n))typeof o=="boolean"&&a.set(i,o);return a}catch{return new Map}}function bg(e,t,n,a=Pd){let i=Od(e,a);i.set(t,n);try{e?.setItem(a,JSON.stringify(Object.fromEntries(i)))}catch{}}function yg(e,t=Xr()){return Od(t).get(e.id)??e.open===!0}function vg(e,t,n){let a=document.createElement("div");a.className="nc-group",a.dataset.ncId=e.id;let i=document.createElement("button");i.type="button",i.className="nc-group-toggle",i.id=`${e.id}-group-toggle`;let o=document.createElement("span");o.className="nc-group-title";let s=document.createElement("span");s.className="nc-group-summary";let l=document.createElement("span");l.className="nc-group-mark",l.setAttribute("aria-hidden","true"),i.append(o,s,l);let c=document.createElement("div");c.className="nc-group-body",c.id=`${e.id}-group-body`,c.setAttribute("role","group"),c.setAttribute("aria-labelledby",i.id),i.setAttribute("aria-controls",c.id);for(let d of e.controls)c.append(n(d,t));return i.addEventListener("click",()=>{let d=a.dataset.ncOpen!=="true";bg(Xr(),e.id,d),nr(a,d);let u=t(a);u?.type==="group"&&u.onToggle?.(d)}),a.append(i,c),_d(a,e),nr(a,yg(e)),jd(a,e),a}function nr(e,t){e.dataset.ncOpen=t?"true":"false";let n=e.querySelector(":scope > .nc-group-toggle"),a=e.querySelector(":scope > .nc-group-body");n?.setAttribute("aria-expanded",t?"true":"false");let i=n?.querySelector(".nc-group-mark");i&&(i.textContent=t?"−":"+"),a instanceof HTMLElement&&(a.hidden=!t&&e.dataset.ncCollapse!=="phone")}function _d(e,t){let n=t.collapse==="phone"?"phone":void 0;return e.dataset.ncCollapse===n?!1:(n?e.dataset.ncCollapse=n:delete e.dataset.ncCollapse,!0)}function jd(e,t){_d(e,t)&&nr(e,e.dataset.ncOpen==="true");let n=e.querySelector(":scope > .nc-group-toggle > .nc-group-title");n&&n.textContent!==t.title&&(n.textContent=t.title);let a=e.querySelector(":scope > .nc-group-toggle > .nc-group-summary"),i=t.summary??"";a&&a.textContent!==i&&(a.textContent=i)}var Ra="application/x-nc-pad",kl="http://www.w3.org/2000/svg";function wg(e){let t=Math.floor((e?.length??0)/2);if(!t)return"";let n=Math.min(48,t),a=[],i=[];for(let o=0;o<n;o++){let s=Math.floor(o*t/n),l=Math.max(s+1,Math.floor((o+1)*t/n)),c=0,d=0;for(let p=s;p<l;p++)c=Math.min(c,e[2*p]??0),d=Math.max(d,e[2*p+1]??0);let u=n===1?50:o/(n-1)*100;a.push(`${u.toFixed(1)} ${(10-Math.min(1,d)*10).toFixed(2)}`),i.push(`${u.toFixed(1)} ${(10-Math.max(-1,c)*10).toFixed(2)}`)}return`M${a.join("L")}L${i.reverse().join("L")}Z`}function kg(e,t){let n=document.createElement("div");n.className="nc-padgrid",n.dataset.ncId=e.id,n.dataset.ncRow="",n.setAttribute("role","group"),n.setAttribute("aria-label",e.label??"Pads");let a=document.createElement("div");return a.className="nc-padgrid-pads",a.dataset.ncColumns=String(e.columns??2),e.pads.forEach((i,o)=>a.append(xg(n,o,t))),n.append(a),n.addEventListener("keydown",i=>{i.key==="Escape"&&Ya(n)}),Wd(n,e),n}function xg(e,t,n){let a=document.createElement("button");a.type="button",a.className="nc-padgrid-pad",a.dataset.ncPad=String(t);let i=document.createElement("span");i.className="nc-padgrid-pad-bar",i.setAttribute("aria-hidden","true");let o=document.createElement("span");o.className="nc-padgrid-pad-name";let s=document.createElement("span");s.className="nc-padgrid-pad-hint";let l=document.createElement("span");l.className="nc-padgrid-pad-badge";let c=document.createElementNS(kl,"svg");c.setAttribute("class","nc-padgrid-pad-wave"),c.setAttribute("viewBox","0 0 100 20"),c.setAttribute("preserveAspectRatio","none"),c.setAttribute("aria-hidden","true");let d=document.createElementNS(kl,"path");return c.append(d),a.append(i,o,s,l,c),Mg(e,a,t,n),o.addEventListener("dblclick",()=>{let u=n(e);u?.type==="padGrid"&&u.onRename&&a.dataset.empty!=="true"&&Hd(e,a,t,n)}),a.addEventListener("dragstart",u=>{if(a.dataset.empty==="true"||!u.dataTransfer){u.preventDefault();return}u.dataTransfer.setData(Ra,String(t)),u.dataTransfer.effectAllowed="copyMove",a.dataset.dragging="true"}),a.addEventListener("dragend",()=>delete a.dataset.dragging),a.addEventListener("dragover",u=>{let p=u.dataTransfer?.types??[];!p.includes("Files")&&!p.includes(Ra)||(u.preventDefault(),u.stopPropagation(),u.dataTransfer&&(u.dataTransfer.dropEffect=p.includes(Ra)&&!u.altKey?"move":"copy"),a.dataset.drop="true")}),a.addEventListener("dragleave",()=>delete a.dataset.drop),a.addEventListener("drop",u=>{delete a.dataset.drop;let p=n(e);if(p?.type!=="padGrid")return;let f=u.dataTransfer?.getData(Ra);if(f!==void 0&&f!==""){u.preventDefault(),u.stopPropagation();let g=Number(f);g!==t&&p.onMove?.(g,t,u.altKey);return}let m=u.dataTransfer?.files?.[0];m&&(u.preventDefault(),u.stopPropagation(),p.onFile?.(t,m))}),a}function $g(e,t,n){let a=n(e);a?.type==="padGrid"&&a.onPress(t)}function Mg(e,t,n,a){let i=0,o=!1,s=0,l=0,c=()=>{window.clearTimeout(i),i=0};t.addEventListener("pointerdown",d=>{if(d.button!==0)return;o=!1,s=d.clientX,l=d.clientY,c();let u=a(e);u?.type==="padGrid"&&(u.onDown?.(n),!(u.onDown&&d.pointerType==="mouse")&&(i=window.setTimeout(()=>{i=0,o=xl(e,t,n,a)},450)))}),t.addEventListener("pointermove",d=>{i&&Math.hypot(d.clientX-s,d.clientY-l)>8&&c()});for(let d of["pointerup","pointercancel","pointerleave"])t.addEventListener(d,c);t.addEventListener("contextmenu",d=>{d.preventDefault(),c(),o=xl(e,t,n,a)}),t.addEventListener("click",()=>{if(o){o=!1;return}$g(e,n,a)})}function xl(e,t,n,a){let i=a(e);if(i?.type!=="padGrid"||!i.menu)return!1;let o=i.menu(n);if(!o.length)return!1;Ya(e);let s=document.createElement("div");s.className="nc-slot-scrim",s.setAttribute("aria-hidden","true"),s.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation(),Ya(e)}),s.addEventListener("click",u=>u.stopPropagation());let l=document.createElement("div");l.className="nc-slot-menu nc-padgrid-pad-menu",l.setAttribute("role","menu"),l.setAttribute("aria-label",t.getAttribute("aria-label")??"Pad");for(let u of o){let p=document.createElement("button");p.type="button",p.className="nc-menu-btn",p.setAttribute("role","menuitem"),p.dataset.ncMenuItem=u.id,p.textContent=u.label,p.addEventListener("click",()=>{Ya(e);let f=a(e);f?.type==="padGrid"&&(u.id==="rename"&&f.onRename?Hd(e,t,n,a):f.onMenu?.(n,u.id))}),l.append(p)}e.append(s,l);let c=e.getBoundingClientRect(),d=t.getBoundingClientRect();return l.style.left=`${d.left-c.left}px`,l.style.top=`${d.bottom-c.top}px`,l.querySelector("button")?.focus(),!0}function Hd(e,t,n,a){e.querySelector(":scope > .nc-padgrid-rename")?.remove();let i=a(e);if(i?.type!=="padGrid")return;let o=document.createElement("input");o.type="text",o.className="nc-padgrid-rename",o.maxLength=i.nameMax??24,o.value=i.pads[n]?.label??"",o.setAttribute("aria-label",`Name of pad ${n+1}`);let s=e.getBoundingClientRect(),l=t.getBoundingClientRect();o.style.left=`${l.left-s.left}px`,o.style.top=`${l.top-s.top}px`,o.style.width=`${l.width}px`;let c=!1,d=u=>{if(c)return;c=!0;let p=o.value.trim();o.remove(),t.focus();let f=a(e);u&&p&&f?.type==="padGrid"&&f.onRename?.(n,p)};o.addEventListener("keydown",u=>{u.stopPropagation(),u.key==="Enter"?d(!0):u.key==="Escape"&&d(!1)}),o.addEventListener("blur",()=>d(!0));for(let u of["pointerdown","click","dblclick"])o.addEventListener(u,p=>p.stopPropagation());e.append(o),o.focus(),o.select()}function Ya(e){for(let t of e.querySelectorAll(":scope > .nc-slot-scrim, :scope > .nc-padgrid-pad-menu"))t.remove()}function Wd(e,t){let n=e.querySelectorAll(".nc-padgrid-pad");t.pads.forEach((a,i)=>{let o=n[i];if(!(o instanceof HTMLButtonElement))return;let s=o.querySelector(".nc-padgrid-pad-name"),l=o.querySelector(".nc-padgrid-pad-hint"),c=o.querySelector(".nc-padgrid-pad-wave path"),d=o.querySelector(".nc-padgrid-pad-badge");d&&(d.textContent=a.empty?"":a.badge??""),o.draggable=!a.empty,a.empty?(o.dataset.empty="true",s&&(s.textContent=t.emptyLabel??"Load"),l&&(l.textContent=t.emptyHint??"tap or drop"),c?.setAttribute("d","")):(delete o.dataset.empty,s&&(s.textContent=a.label),l&&(l.textContent=a.hint??""),c?.setAttribute("d",wg(a.peaks))),!a.empty&&a.hint?o.dataset.hint="true":delete o.dataset.hint,a.lane?o.dataset.ncLane=String(a.lane):delete o.dataset.ncLane;let u=t.selected===i;u?o.dataset.selected="true":delete o.dataset.selected,o.setAttribute("aria-pressed",u?"true":"false"),a.playing?o.dataset.playing="true":delete o.dataset.playing,o.setAttribute("aria-label",a.empty?`Pad ${i+1}, empty: load a sample`:`Pad ${i+1}, ${a.label}${a.hint?`, ${a.hint}`:""}${a.badgeLabel?`, ${a.badgeLabel}`:""}${u?", selected":""}`)})}function $e(){let e=document.createElement("i");return e.className="nc-token-probe",e.dataset.ncProbe="",e}function xa(e,t){let n=document.createElement("div");n.className="nc-field",n.dataset.ncRow="",n.dataset.ncId=e;let a=document.createElement("label");a.className="nc-label",a.htmlFor=e,a.textContent=t;let i=document.createElement("span");return i.className="nc-readout",i.dataset.ncReadout="",n.append(a,i),n}function $l(e,t){let n=e.querySelector("[data-nc-probe]");e.textContent=t,n&&e.append(n)}function On(e){if(!Number.isFinite(e))return"";let t=Math.round(e*100)/100;return String(t)}var Ag=450,Ml=8;function lt(){let e=document.createElement("span");return e.className="nc-hit",e.setAttribute("aria-hidden","true"),e}function Eg(e){let t=Gf(e,"target-min");return t>0?t:44}function Sg(e){if(!(e instanceof HTMLElement))return;let t=[...e.querySelectorAll(".nc-hit")],n=Eg(e),a=n/2,i=t.map(o=>o.parentElement?.getBoundingClientRect()??null);for(let o=0;o<t.length;o++){let s=t[o],l=i[o];if(!(s instanceof HTMLElement)||!l||l.width===0||l.height===0)continue;if(l.width>=n&&l.height>=n){s.style.display="none";continue}let c=l.left+l.width/2,d=l.top+l.height/2,u=c-a,p=c+a,f=d-a,m=d+a;for(let g=0;g<t.length;g++){if(o===g)continue;let b=i[g];if(!b||b.width===0)continue;let h=b.left+b.width/2,y=b.top+b.height/2;Math.abs(y-d)<a*2&&(h>c?p=Math.min(p,(c+h)/2):h<c&&(u=Math.max(u,(c+h)/2))),Math.abs(h-c)<a*2&&(y>d?m=Math.min(m,(d+y)/2):y<d&&(f=Math.max(f,(d+y)/2)))}u=Math.min(u,l.left),p=Math.max(p,l.right),f=Math.min(f,l.top),m=Math.max(m,l.bottom),s.style.left=`${u-l.left}px`,s.style.top=`${f-l.top}px`,s.style.width=`${Math.max(0,p-u)}px`,s.style.height=`${Math.max(0,m-f)}px`,s.style.transform="none"}}function Ud(){return'<svg viewBox="0 0 14 14" aria-hidden="true"><path fill="currentColor" d="M7 0 8.1 5.9 14 7 8.1 8.1 7 14 5.9 8.1 0 7 5.9 5.9Z"/></svg>'}function Al(){return'<svg viewBox="0 0 14 14" aria-hidden="true"><rect x="1" y="1" width="12" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="4.5" cy="4.5" r="1.1" fill="currentColor"/><circle cx="9.5" cy="4.5" r="1.1" fill="currentColor"/><circle cx="7" cy="7" r="1.1" fill="currentColor"/><circle cx="4.5" cy="9.5" r="1.1" fill="currentColor"/><circle cx="9.5" cy="9.5" r="1.1" fill="currentColor"/></svg>'}var Vd=new Set(["slider","select","choice","readout","position","canvas"]);function on(e,t){let n=Tg(e,t);return Vd.has(e.type)&&e.help&&n instanceof HTMLElement&&Oe(n,e.help),n}function Tg(e,t){switch(e.type){case"slider":return Lg(e,t);case"select":return Fg(e,t);case"toggle":return Ng(e,t);case"button":return zg(e,t);case"readout":return Dg(e);case"label":return Ig(e);case"note":return El(e);case"knob":return _g(e,t);case"choice":return jg(e,t);case"slotRow":return Ug(e,t);case"stepGrid":return Yg(e,t);case"canvas":return Jg(e);case"fx":return cb(e,t);case"eqGraph":return Tm(e,t);case"levelSteps":return Vm(e,t);case"group":return vg(e,t,on);case"strip":return tb(e,t);case"stripAdd":return ob(e,t);case"padGrid":return kg(e,t);case"moves":return Bg(e,t);case"position":return Wg(e);default:return El({id:"unknown",text:""})}}function tt(e,t){if(!(!(e instanceof Element)||e.dataset.ncId!==t.id)){if(Vd.has(t.type)&&e instanceof HTMLElement&&Oe(e,t.help),t.type==="position"){Zd(e,t);return}if(t.type==="slider"&&e instanceof HTMLElement){let n=e.querySelector("input"),a=e.querySelector("label");a&&(a.textContent=t.label),n instanceof HTMLInputElement&&(n.disabled=t.disabled===!0,Yd(n,t.modulated===!0),document.activeElement!==n&&(n.value=String(Gd(t))),t.valueText?n.setAttribute("aria-valuetext",t.valueText):n.removeAttribute("aria-valuetext"));let i=e.querySelector("[data-nc-readout]");i&&(i.textContent=t.valueText??On(t.value))}else if(t.type==="select"){let n=e.querySelector("select");n instanceof HTMLSelectElement&&document.activeElement!==n&&(n.value=t.value)}else if(t.type==="toggle"&&e instanceof HTMLButtonElement)e.setAttribute("aria-pressed",t.pressed?"true":"false");else if(t.type==="button"&&e instanceof HTMLButtonElement)e.dataset.on=t.on?"true":"false",e.setAttribute("aria-pressed",t.on?"true":"false"),$l(e,t.label),t.ariaLabel?e.setAttribute("aria-label",t.ariaLabel):e.removeAttribute("aria-label");else if(t.type==="readout"){let n=e.querySelector("[data-nc-readout]");n&&(n.textContent=t.value)}else if(t.type==="label"||t.type==="note")$l(e,t.text),t.type==="note"&&e instanceof HTMLElement&&(t.tone?e.dataset.ncTone=t.tone:delete e.dataset.ncTone);else if(t.type==="knob"){e instanceof HTMLElement&&Oe(e,t.help);let n=e.querySelector(".nc-knob");n instanceof HTMLElement&&Pg(n,t);let a=e.querySelector("[data-nc-readout]");a&&(a.textContent=t.valueText??On(t.value))}else if(t.type==="choice")Xd(e,t);else if(t.type==="slotRow")eu(e,t);else if(t.type==="stepGrid")ir(e,t);else if(t.type==="padGrid")Wd(e,t);else if(t.type==="moves")Kd(e,t);else if(t.type==="canvas"&&e instanceof HTMLElement){let n=e.querySelector("canvas");n instanceof HTMLCanvasElement&&(_r(n,t),nu(e,n,t))}else if(t.type==="eqGraph")xd(e,t);else if(t.type==="levelSteps")Cd(e,t);else if(t.type==="strip"){ou(e,t);for(let n of t.sends??[]){let a=e.querySelector(`[data-nc-id="${zn(n.id)}"]`);a instanceof Element&&tt(a,{...n,type:"knob",compact:!0})}}else if(t.type==="stripAdd")au(e,t);else if(t.type==="group"){jd(e,t);for(let n of t.controls){let a=e.querySelector(`[data-nc-id="${zn(n.id)}"]`);a instanceof Element&&tt(a,n)}}else if(t.type==="fx"){mu(e,t);for(let n of[...t.controls,...t.more??[]]){let a=e.querySelector(`[data-nc-id="${zn(n.id)}"]`);a instanceof Element&&tt(a,n)}}}}function Lg(e,t){let n=xa(e.id,e.label);n.dataset.ncSlider="";let a=document.createElement("input");a.type="range",a.className="nc-range",a.id=e.id;let i=Ri(e.taper,e.min,e.max);a.min=String(i?0:e.min),a.max=String(i?1e3:e.max),a.step=String(i?1:e.step),i&&(a.dataset.ncTaper=e.taper),a.value=String(Gd(e)),a.disabled=e.disabled===!0,a.dataset.ncId=e.id;let o=l=>i?Oo(l.taper??e.taper,l.min,l.max,a.value,l.step):Number(a.value);a.addEventListener("input",()=>{let l=t(a);l?.type==="slider"&&l.onChange(o(l))}),a.addEventListener("change",()=>{let l=t(a);l?.type==="slider"&&l.onCommit?.(o(l))}),i&&a.addEventListener("keydown",l=>{let c=t(a);if(c?.type!=="slider"||a.disabled)return;let d=c.taper??e.taper,u=vd(d,c.min,c.max,c.value,l.key,l.shiftKey,c.step);u!==null&&(l.preventDefault(),a.value=String(Or(d,c.min,c.max,u)),c.onChange(u),c.onCommit?.(u))});let s=n.querySelector("[data-nc-readout]");return n.insertBefore(a,s),e.onTap&&n.insertBefore(Cg(e,a,t),s),n.append($e()),tt(n,e),n}function Gd(e){return Ri(e.taper,e.min,e.max)?Or(e.taper,e.min,e.max,e.value):e.value}function Cg(e,t,n){let a=document.createElement("button");a.type="button",a.className="nc-tap",a.dataset.ncTap=e.id,a.textContent="Tap",a.setAttribute("aria-label",`Tap ${e.label.toLowerCase()}`),a.title=`Tap ${e.label.toLowerCase()}: tap the beat, two taps or more`,a.append(lt());let i=o=>{let s=n(t);s?.type==="slider"&&s.onTap?.(o)};return a.addEventListener("pointerdown",o=>{o.button===0&&i(o.timeStamp)}),a.addEventListener("keydown",o=>{o.repeat||o.key!=="Enter"&&o.key!==" "||(o.preventDefault(),i(o.timeStamp))}),a}function Fg(e,t){let n=xa(e.id,e.label),a=document.createElement("select");a.className="nc-select",a.id=e.id,a.dataset.ncId=e.id;let i=null;for(let o of e.options){let s=document.createElement("option");s.value=o.value,s.textContent=o.label,o.disabled&&(s.disabled=!0),o.group?i?.getAttribute("label")!==o.group&&(i=document.createElement("optgroup"),i.setAttribute("label",o.group),a.append(i)):i=null,(i??a).append(s)}return a.value=e.value,a.addEventListener("change",()=>{let o=t(a);o?.type==="select"&&o.onChange(a.value)}),n.append(a,$e()),n}function Ng(e,t){let n=document.createElement("button");return n.type="button",n.className="nc-toggle",n.id=e.id,n.dataset.ncId=e.id,n.dataset.ncRow="",e.role&&(n.dataset.ncRole=e.role),n.textContent=e.label,n.addEventListener("click",()=>{let a=t(n);a?.type==="toggle"&&a.onPress()}),n.append($e()),tt(n,e),n}function zg(e,t){let n=document.createElement("button");if(n.type="button",n.className="nc-btn",n.id=e.id,n.dataset.ncId=e.id,n.addEventListener("click",()=>{let o=t(n);o?.type==="button"&&o.onPress()}),n.append($e()),tt(n,e),!e.onSparkle)return n;let a=document.createElement("div");a.className="nc-play-row";let i=document.createElement("button");return i.type="button",i.className="nc-sparkle-btn",i.dataset.ncSparkle=e.id,i.setAttribute("aria-label","Surprise me"),i.title=e.sparkleTitle??"Surprise me",i.innerHTML=Ud(),i.addEventListener("click",()=>{let o=n.closest(".nc-module")?.querySelector(".nc-slot-row");o instanceof HTMLElement&&tu(o);let s=t(n);s?.type==="button"&&s.onSparkle?.()}),a.append(n,i),a}function Dg(e){let t=xa(e.id,e.label);return t.append($e()),tt(t,e),t}var qg=450;function Bg(e,t){let n=document.createElement("div");n.className="nc-moves",n.dataset.ncId=e.id,n.dataset.ncRow="",n.setAttribute("role","group"),n.setAttribute("aria-label",e.label??"Moves");for(let a of e.groups){let i=document.createElement("div");i.className="nc-moves-row",i.setAttribute("role","group"),i.setAttribute("aria-label",a.label),a.title&&(i.title=a.title);let o=document.createElement("span");o.className="nc-moves-label",o.setAttribute("aria-hidden","true"),o.textContent=a.label;let s=document.createElement("div");s.className="nc-moves-btns";for(let l of a.moves){let c=document.createElement("button");c.type="button",c.className="nc-moves-btn",c.dataset.ncMove=l.id,c.title=l.title??l.text,c.setAttribute("aria-label",`${a.label} ${l.text}`),c.append(Rg(l.icon)),c.addEventListener("click",()=>{let d=t(n);d?.type==="moves"&&d.onMove(l.id)}),s.append(c)}i.append(o,s),n.append(i)}return Kd(n,e),n}function Kd(e,t){for(let n of t.groups)for(let a of n.moves){let i=e.querySelector(`[data-nc-move="${zn(a.id)}"]`);i instanceof HTMLButtonElement&&(i.disabled=a.disabled===!0)}}function Rg(e){let t="http://www.w3.org/2000/svg",n=document.createElementNS(t,"svg");if(n.setAttribute("viewBox","0 0 16 16"),n.setAttribute("aria-hidden","true"),n.setAttribute("class","nc-moves-icon"),e?.stroke){let a=document.createElementNS(t,"path");a.setAttribute("d",e.stroke),a.setAttribute("fill","none"),a.setAttribute("stroke","currentColor"),a.setAttribute("stroke-width","1.5"),a.setAttribute("stroke-linecap","round"),a.setAttribute("stroke-linejoin","round"),n.append(a)}if(e?.fill){let a=document.createElementNS(t,"path");a.setAttribute("d",e.fill),a.setAttribute("fill","currentColor"),n.append(a)}return n}function Ig(e){let t=document.createElement("span");return t.className="nc-label",t.dataset.ncId=e.id,t.dataset.ncText="",t.textContent=e.text,t.append($e()),t}function El(e){let t=document.createElement("p");return t.className="nc-note",t.dataset.ncId=e.id,t.dataset.ncRow="",e.tone&&(t.dataset.ncTone=e.tone),t.textContent=e.text,t.append($e()),t}function Sl(e){if(typeof e.valueText=="string")return e.valueText;let t=On(e.value),n=typeof e.unit=="string"?e.unit:"";return n===""?t:n==="%"?`${t}%`:`${t} ${n}`}function Yd(e,t){t?e.dataset.modulated="true":delete e.dataset.modulated}function Pg(e,t){let n=li(t.taper,t.min,t.max,t.value);Yd(e,t.modulated===!0);let a=Math.round(n*270);if(e.style.setProperty("--knob-turn",String(a)),t.bipolar){let i=typeof t.origin=="number"&&Number.isFinite(t.origin)?Math.round(li(t.taper,t.min,t.max,t.origin)*270):135;e.style.setProperty("--knob-from",String(Math.min(a,i))),e.style.setProperty("--knob-to",String(Math.max(a,i)))}e.setAttribute("role","slider"),e.setAttribute("aria-valuemin",String(t.min)),e.setAttribute("aria-valuemax",String(t.max)),e.setAttribute("aria-valuenow",String(t.value)),e.setAttribute("aria-valuetext",Sl(t)),e.setAttribute("aria-label",t.ariaLabel??t.label),e.title=`${t.ariaLabel??t.label}: ${Sl(t)}`}function Og(e,t){if(Ri(e.taper,e.min,e.max))return vd(e.taper,e.min,e.max,e.value,t.key,t.shiftKey,e.step);let n=e.max-e.min||1,a=typeof e.step=="number"&&e.step>0?e.step:n/100,i=t.shiftKey?a/10:a;return t.key==="Home"?e.min:t.key==="End"?e.max:t.key==="PageUp"?e.value+a*10:t.key==="PageDown"?e.value-a*10:t.key==="ArrowUp"||t.key==="ArrowRight"?e.value+i:t.key==="ArrowDown"||t.key==="ArrowLeft"?e.value-i:null}function _g(e,t){let n=xa(e.id,e.label);e.compact&&(n.dataset.ncCompact=""),e.bipolar&&(n.dataset.ncBipolar="");let a=document.createElement("button");a.type="button",a.className="nc-knob",a.dataset.ncId=e.id;let i=document.createElement("i");i.className="nc-knob-mark",a.append(i);let o=0,s=0;a.addEventListener("pointerdown",d=>{o=d.clientY;let u=t(a);s=u&&"value"in u?Number(u.value):0,a.setPointerCapture?.(d.pointerId),n.dataset.ncDragging="true"});let l=()=>delete n.dataset.ncDragging;a.addEventListener("pointerup",l),a.addEventListener("pointercancel",l),a.addEventListener("lostpointercapture",l),a.addEventListener("pointermove",d=>{if(a.hasPointerCapture&&!a.hasPointerCapture(d.pointerId))return;let u=t(a);if(u?.type!=="knob")return;if(Ri(u.taper,u.min,u.max)){let m=li(u.taper,u.min,u.max,s)-(d.clientY-o)/120;u.onChange(bd(u.taper,u.min,u.max,m));return}let p=u.max-u.min||1,f=Math.min(u.max,Math.max(u.min,s-(d.clientY-o)*p/120));u.onChange(f)}),a.addEventListener("dblclick",()=>{let d=t(a);d?.type==="knob"&&typeof d.defaultValue=="number"&&d.onChange(d.defaultValue)}),a.addEventListener("keydown",d=>{let u=t(a);if(u?.type!=="knob")return;let p=Og(u,d);p!==null&&(d.preventDefault(),u.onChange(Math.min(u.max,Math.max(u.min,p))))});let c=n.querySelector("[data-nc-readout]");return n.insertBefore(a,c),n.append($e()),tt(n,e),n}function jg(e,t){let n=document.createElement("div"),a=e.options.length>0&&e.options.every(i=>typeof i.icon=="string");if(n.className=a?"nc-lsteps-shapes":"nc-choice-row",a&&(n.dataset.ncIcons=""),n.dataset.ncId=e.id,n.dataset.ncRow="",n.setAttribute("role","tablist"),n.setAttribute("aria-label",e.label),e.caption){let i=document.createElement("span");i.className="nc-label nc-choice-caption",i.setAttribute("aria-hidden","true"),i.textContent=e.caption,n.dataset.ncCaption="",n.append(i)}for(let i of e.options){let o=document.createElement("button");if(o.type="button",o.className=a?"nc-lsteps-shape":"nc-choice",o.dataset.ncChoice=i.value,o.setAttribute("role","tab"),a){let s=document.createElementNS(Tl,"svg");s.setAttribute("class","nc-lsteps-ico"),s.setAttribute("viewBox",e.iconBox??"0 0 20 10"),s.setAttribute("aria-hidden","true"),s.setAttribute("focusable","false");let l=document.createElementNS(Tl,"path");l.setAttribute("d",i.icon),s.append(l),o.append(s),o.setAttribute("aria-label",i.label),Oe(o,i.help)}else o.textContent=i.label;o.addEventListener("click",()=>{let s=t(n);s?.type==="choice"&&s.onChange(i.value)}),o.addEventListener("keydown",s=>{let l=[...n.querySelectorAll("[data-nc-choice]")],c=l.indexOf(o),d=c;if(s.key==="ArrowRight"||s.key==="ArrowDown")d=(c+1)%l.length;else if(s.key==="ArrowLeft"||s.key==="ArrowUp")d=(c-1+l.length)%l.length;else if(s.key==="Home")d=0;else if(s.key==="End")d=l.length-1;else return;let u=l[d];u instanceof HTMLButtonElement&&(s.preventDefault(),u.focus(),u.click())}),n.append(o)}return n.append($e()),Xd(n,e),n}function Xd(e,t){for(let n of e.querySelectorAll("[data-nc-choice]")){if(!(n instanceof HTMLButtonElement))continue;let a=n.dataset.ncChoice===t.value;n.setAttribute("aria-selected",a?"true":"false"),n.tabIndex=a?0:-1}}var Tl="http://www.w3.org/2000/svg",Hg=33,Qr=new WeakMap,Qd=e=>`${((Math.max(-1,Math.min(1,Number(e)||0))+1)*50).toFixed(2)}%`;function Wg(e){let t=xa(e.id,e.label);t.dataset.ncSlider="",t.dataset.ncPosition="",t.querySelector("label")?.removeAttribute("for");let n=document.createElement("div");n.setAttribute("role","img"),Object.assign(n.style,{gridArea:"range",position:"relative",height:"var(--nc-ui-slider-pitch)",display:"flex",alignItems:"center",gap:"var(--nc-ui-control-gap)"});let a=c=>{let d=document.createElement("span");return d.textContent=c,d.setAttribute("aria-hidden","true"),Object.assign(d.style,{fontFamily:"var(--nc-ui-font-readout)",fontSize:"var(--nc-ui-scale-size)",color:"var(--nc-ui-text-sub)"}),d},i=document.createElement("span");Object.assign(i.style,{position:"relative",flex:"1 1 auto",alignSelf:"stretch"});let o=c=>{let d=document.createElement("span");return Object.assign(d.style,{position:"absolute",top:"50%"},c),i.append(d),d};o({left:"0",right:"0",height:"var(--nc-ui-hairline)",background:"var(--nc-ui-slider-track)",transform:"translateY(-50%)"});let s=o({height:"var(--nc-ui-border-thick)",background:"var(--nc-ui-accent-tint)",transform:"translateY(-50%)"});o({left:"50%",width:"var(--nc-ui-hairline)",height:"var(--nc-ui-space-8)",background:"var(--nc-ui-text-sub)",transform:"translate(-50%, -50%)"});let l=o({width:"var(--nc-ui-space-8)",height:"var(--nc-ui-space-8)",borderRadius:"var(--nc-ui-radius-round)",background:"var(--nc-ui-accent)",boxShadow:"0 0 0 var(--nc-ui-space-3) var(--nc-ui-accent-faint)",transform:"translate(-50%, -50%)"});return l.dataset.ncDot="",n.append(a(e.ends?.[0]??"L"),i,a(e.ends?.[1]??"R")),t.insertBefore(n,t.querySelector("[data-nc-readout]")),t.append($e()),Qr.set(t,{control:e,span:s,dot:l,shown:NaN,loop:0}),Zd(t,e),t}function Ll(e,t){let n=Qr.get(e);if(!n||t===n.shown)return;n.shown=t,n.dot.style.left=Qd(t);let a=e.querySelector("[data-nc-readout]"),i=n.control.text?n.control.text(t):On(t);a&&(a.textContent=i),e.querySelector('[role="img"]')?.setAttribute("aria-label",`${n.control.label}: ${i}`)}function Zd(e,t){let n=Qr.get(e);if(!n)return;n.control=t;let[a,i]=t.range??[t.value,t.value];n.span.style.left=Qd(Math.min(a,i)),n.span.style.width=`${((Math.min(1,Math.max(a,i))-Math.max(-1,Math.min(a,i)))*50).toFixed(2)}%`,n.shown=NaN,Ll(e,t.read?.()??t.value);let o=e.ownerDocument?.defaultView;if(n.loop||!t.read||!o?.requestAnimationFrame)return;let s=0,l=c=>{n.loop=0,!(!e.isConnected||!n.control.read)&&(c-s>=Hg&&(s=c,Ll(e,n.control.read()??n.control.value)),n.loop=o.requestAnimationFrame(l))};n.loop=o.requestAnimationFrame(l)}function Ug(e,t){let n=document.createElement("div");n.className="nc-slot-row",n.dataset.ncRow="",n.dataset.ncId=e.id;let a=document.createElement("div");a.className="nc-snap-row",a.setAttribute("role","group"),a.setAttribute("aria-label","Snapshots");for(let u=0;u<e.slots.length;u++){let p=e.slots[u],f=document.createElement("span");f.className="nc-snap-wrap";let m=document.createElement("button");m.type="button",m.className="nc-snap",m.dataset.ncSlot=String(u),m.textContent=p.label,m.title="Recall. Long-press to save or clear. Shift-click saves. Option-click clears.",f.append(m,lt()),Vg(f,m,n,u,t),a.append(f)}let i=e.onSparkle?document.createElement("button"):null;i&&(i.type="button",i.className="nc-sparkle",i.setAttribute("aria-label","Surprise me"),i.innerHTML=Ud(),i.append(lt()),i.addEventListener("click",()=>{tu(n);let u=t(n);u?.type==="slotRow"&&u.onSparkle?.()}));let o=document.createElement("div");o.className="nc-field nc-morph-field",o.dataset.ncSlider="";let s=document.createElement("span");s.className="nc-label",s.textContent="Morph";let l=document.createElement("input");l.type="range",l.className="nc-range nc-morph",l.min="0",l.max="4",l.step="0.01",l.setAttribute("aria-label","Morph time"),l.addEventListener("input",()=>{let u=t(n);u?.type==="slotRow"&&u.onMorph(Number(l.value))});let c=document.createElement("span");c.className="nc-readout nc-morph-readout",c.dataset.ncMorph="",o.append(s,c,l);let d=document.createElement("div");return d.className="nc-slot-line",d.append(a,...i?[i]:[]),n.append(d,o,$e()),Jd(n,t),eu(n,e),n}function Cl(e,t,n,a){let i=n(e);if(i?.type!=="slotRow")return;Jn(e);let o=a.shiftKey?"store":a.altKey?"clear":"recall";i.onSlot(t,o)}function Vg(e,t,n,a,i){let o=0,s=0,l=0,c=!1,d=!1,u=!1,p=!1,f=()=>{window.clearTimeout(o),o=0},m=y=>{let x=y.clientX-s,w=y.clientY-l;x*x+w*w>Ml*Ml&&(c=!0,f())},g=()=>{p&&(p=!1,window.removeEventListener("pointermove",m),window.removeEventListener("pointerup",b),window.removeEventListener("pointercancel",h))},b=y=>{let x=o!==0&&!c&&!d;f(),g(),x&&(u=!0,Cl(n,a,i,y))},h=()=>{c=!0,f(),g()};e.addEventListener("pointerdown",y=>{y.button===0&&(g(),d=!1,c=!1,u=!1,s=y.clientX,l=y.clientY,f(),o=window.setTimeout(()=>{o=0,!c&&(d=!0,Gg(n,t,a,i))},Ag),p=!0,window.addEventListener("pointermove",m),window.addEventListener("pointerup",b),window.addEventListener("pointercancel",h))}),e.addEventListener("contextmenu",y=>y.preventDefault()),e.addEventListener("click",y=>{if(u||d||c){u=!1,d=!1,c=!1;return}Cl(n,a,i,y)})}function Jd(e,t){if(e.querySelector(".nc-slot-menu"))return;let n=document.createElement("div");n.className="nc-slot-menu",n.hidden=!0,n.setAttribute("role","menu"),n.setAttribute("aria-label","Slot");let a=Fl("Save","store"),i=Fl("Clear","clear");n.append(a,i);let o=document.createElement("div");o.className="nc-slot-scrim",o.hidden=!0,o.setAttribute("aria-hidden","true"),o.addEventListener("pointerdown",s=>{s.preventDefault(),s.stopPropagation(),Jn(e)}),o.addEventListener("click",s=>s.stopPropagation()),e.append(o,n),n.addEventListener("click",s=>{let l=s.target;if(!(l instanceof HTMLButtonElement))return;let c=t(e);if(c?.type!=="slotRow")return;let d=Number(n.dataset.ncIndex);l.dataset.ncSlotOp==="store"?(c.onSlot(d,"store"),Jn(e)):l.dataset.ncSlotOp==="clear"&&(c.onSlot(d,"clear"),Jn(e))}),e.addEventListener("keydown",s=>{s.key==="Escape"&&Jn(e)})}function Fl(e,t){let n=document.createElement("button");return n.type="button",n.className="nc-menu-btn",n.dataset.ncSlotOp=t,n.setAttribute("role","menuitem"),n.textContent=e,n}function Gg(e,t,n,a){Jd(e,a);let i=e.querySelector(".nc-slot-menu");if(!(i instanceof HTMLElement))return;let o=e.querySelector(".nc-slot-scrim");o instanceof HTMLElement&&(o.hidden=!1),i.hidden=!1,i.dataset.ncIndex=String(n);let s=e.getBoundingClientRect(),l=t.getBoundingClientRect();i.style.left=`${l.left-s.left}px`,i.style.top=`${l.bottom-s.top}px`,i.querySelector("button")?.focus()}function Jn(e){let t=e.querySelector(".nc-slot-menu"),n=e.querySelector(".nc-slot-scrim");t instanceof HTMLElement&&(t.hidden=!0),n instanceof HTMLElement&&(n.hidden=!0)}function eu(e,t){for(let i of e.querySelectorAll("[data-nc-slot]")){if(!(i instanceof HTMLButtonElement))continue;let o=Number(i.dataset.ncSlot),s=t.slots[o];if(!s)continue;i.textContent=s.label,s.filled?i.dataset.filled="true":delete i.dataset.filled,s.active?i.dataset.active="true":delete i.dataset.active,s.edited?i.dataset.edited="true":delete i.dataset.edited,s.queued?i.dataset.queued="true":delete i.dataset.queued,s.queued&&s.pulse?i.dataset.pulse="true":delete i.dataset.pulse;let l=[s.filled?"saved":"empty",s.active?"playing":"",s.edited?"edited":"",s.queued?"queued, tap again to switch now":""];i.setAttribute("aria-label",[s.label,...l.filter(Boolean)].join(", "))}let n=e.querySelector(".nc-morph");n instanceof HTMLInputElement&&document.activeElement!==n&&(n.value=String(t.morph));let a=e.querySelector("[data-nc-morph]");a&&(a.textContent=t.morphText)}function tu(e){let t=e.dataset.ncLastFill||null,n=Bf(t);e.dataset.ncLastFill=n;let a=Rf(n);if(a)for(let[i,o]of Object.entries(a))e.style.setProperty(i,o)}function Kg(e,t){let n=document.createElement("button");n.type="button",n.className="nc-fill",n.dataset.ncFill="",n.textContent="Fill",n.title="Hold for a fill",n.setAttribute("aria-pressed","false");let a=!1,i=o=>{if(a===o)return;a=o,n.setAttribute("aria-pressed",o?"true":"false");let s=t(e);s?.type==="stepGrid"&&s.onFill?.(o)};n.addEventListener("pointerdown",o=>{o.button===0&&(o.preventDefault(),n.setPointerCapture?.(o.pointerId),i(!0))});for(let o of["pointerup","pointercancel","lostpointercapture","blur"])n.addEventListener(o,()=>i(!1));return n.addEventListener("keydown",o=>{o.key!==" "&&o.key!=="Enter"||(o.preventDefault(),o.repeat||i(!0))}),n.addEventListener("keyup",o=>{o.key!==" "&&o.key!=="Enter"||(o.preventDefault(),i(!1))}),n.addEventListener("contextmenu",o=>o.preventDefault()),n}function Yg(e,t){let n=document.createElement("div");n.className="nc-section",n.dataset.ncId=e.id;let a=document.createElement("div");a.className="nc-seg",a.setAttribute("role","radiogroup"),a.setAttribute("aria-label","Step tool");let i=h=>{let y=document.createElement("button");return y.type="button",y.setAttribute("role","radio"),y.textContent=h,a.append(y),y},o=i("Note"),s=i("Accent");s.dataset.ncAccentMode="";let l=h=>{for(let y of[o,s]){let x=y===h;y.setAttribute("aria-checked",x?"true":"false"),y.tabIndex=x?0:-1}};l(o);for(let h of[o,s])h.addEventListener("click",()=>l(h));a.addEventListener("keydown",h=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(h.key))return;h.preventDefault();let y=s.getAttribute("aria-checked")==="true"?o:s;l(y),y.focus()});let c=document.createElement("div");if(c.className="nc-step-tools",c.append(a),e.onFill&&c.append(Kg(n,t)),e.onClear){let h=document.createElement("button");h.type="button",h.className="nc-fill nc-clear",h.dataset.ncClear="",h.textContent=e.clearLabel??"Clear",h.title="Clear every step (Undo takes it back)",h.addEventListener("click",()=>{let y=t(n);y?.type==="stepGrid"&&y.onClear?.()}),c.append(h)}n.append(c);for(let h of e.rows){let y=document.createElement("div");y.className="nc-row",y.dataset.ncRow="";let x=document.createElement("button");x.type="button",x.className="nc-name",x.textContent=h.label,x.setAttribute("aria-label",`Select ${h.label}`),h.lane&&(x.dataset.ncLane=String((h.lane-1)%4+1));let w=!1,E=0;x.addEventListener("pointerdown",v=>{w=!1,!(v.pointerType==="mouse"||v.button!==0)&&(E=window.setTimeout(()=>{let $=t(n);$?.type!=="stepGrid"||!$.selectedRows||(w=!0,$.onSelectRow?.($.rows.findIndex(A=>A.id===h.id),!0))},qg))});for(let v of["pointerup","pointercancel","pointerleave"])x.addEventListener(v,()=>window.clearTimeout(E));x.addEventListener("contextmenu",v=>{w&&v.preventDefault()}),x.addEventListener("click",v=>{let $=t(n);if($?.type!=="stepGrid")return;if(w){w=!1;return}let A=$.rows.findIndex(N=>N.id===h.id),C=!!$.selectedRows&&(v.shiftKey||v.metaKey||v.ctrlKey);$.onSelectRow?.(A,C)}),x.addEventListener("keydown",v=>Xg(n,x,v));let T=[];for(let v of["mute","solo"]){if(!(v==="mute"?e.onMute:e.onSolo))continue;let $=document.createElement("span");$.className="nc-ms-wrap";let A=document.createElement("button");A.type="button",A.className="nc-ms",A.dataset.ncMs=v,A.textContent=v==="mute"?"M":"S",A.setAttribute("aria-label",`${v==="mute"?"Mute":"Solo"} ${h.label}`),$.append(A,lt()),$.addEventListener("click",()=>{let C=t(n);if(C?.type!=="stepGrid")return;let N=C.rows.findIndex(W=>W.id===h.id);(v==="mute"?C.onMute:C.onSolo)?.(N)}),T.push($)}let k=document.createElement("div");k.className="nc-steps";for(let v=0;v<h.steps.length;v++){let $=document.createElement("span");$.className="nc-step-wrap";let A=document.createElement("button");A.type="button",A.className="nc-step",A.dataset.ncStep=`${h.id}:${v}`,A.setAttribute("aria-label",`${h.label} step ${v+1}`),$.append(A,lt()),$.addEventListener("click",C=>{let N=t(n);if(N?.type!=="stepGrid")return;let W=N.rows.findIndex(j=>j.id===h.id),R=s.getAttribute("aria-checked")==="true";N.onToggle(W,v,C.shiftKey||R)}),k.append($)}if(e.onLength&&k.append(Qg(n,k,h,t)),y.append(...T,x,k),e.onDice){let v=document.createElement("button");v.type="button",v.className="nc-sparkle nc-row-dice",v.dataset.ncDice=h.id,v.setAttribute("aria-label",`Re-roll ${h.label}`),v.title=`Re-roll ${h.label}: new steps for this lane (Undo takes it back)`,v.innerHTML=Al(),v.append(lt()),v.addEventListener("click",()=>{let $=t(n);$?.type==="stepGrid"&&$.onDice?.($.rows.findIndex(A=>A.id===h.id))}),y.append(v)}y.addEventListener("click",v=>{if(v.target!==y)return;let $=t(n);$?.type==="stepGrid"&&$.onSelectRow?.($.rows.findIndex(A=>A.id===h.id))}),Nl(n,k,".nc-step-wrap",t,s,()=>h.id),n.append(y)}let d=document.createElement("div");d.className="nc-pads-head";let u=(h,y,x)=>{let w=document.createElement("button");return w.type="button",w.className=h,w.textContent=y,x&&w.setAttribute("aria-label",x),w},p=u("nc-pads-step","‹","Previous lane"),f=u("nc-pads-step","›","Next lane"),m=document.createElement(e.onLength?"button":"span");m.className="nc-pads-label",m.setAttribute("aria-live","polite"),e.onLength&&(m.type="button",m.dataset.ncLenToggle="",m.addEventListener("click",()=>{let h=t(n);h?.type==="stepGrid"&&(n.dataset.ncLenMode==="true"?delete n.dataset.ncLenMode:n.dataset.ncLenMode="true",ir(n,h))}));for(let[h,y]of[[p,-1],[f,1]])h.addEventListener("click",()=>{let x=t(n);if(x?.type!=="stepGrid"||x.rows.length===0)return;let w=x.rows.length;x.onSelectRow?.(((Ia(x)+y)%w+w)%w)});if(d.append(p,m,f),e.onDice){let h=u("nc-pads-step nc-pads-dice","","Re-roll lane");h.dataset.ncPadsDice="",h.innerHTML=Al(),h.addEventListener("click",()=>{let y=t(n);if(y?.type!=="stepGrid")return;let x=Ia(y);x>=0&&y.onDice?.(x)}),d.append(h)}if(e.transport){let h=u("nc-pads-play","Play");h.dataset.ncPadsPlay="",h.addEventListener("click",()=>{let y=t(n);y?.type==="stepGrid"&&y.transport?.onToggle()}),d.append(h)}n.append(d);let g=document.createElement("div");g.className="nc-pads",g.setAttribute("role","group");let b=Math.max(0,...e.rows.map(h=>h.steps.length));for(let h=0;h<b;h++){let y=document.createElement("button");y.type="button",y.className="nc-pad",y.dataset.ncPad=String(h),y.textContent=String(h+1),y.addEventListener("click",x=>{let w=t(n);if(w?.type!=="stepGrid")return;let E=Ia(w);if(E<0)return;if(n.dataset.ncLenMode==="true"){w.onLength?.(E,h+1);return}let T=s.getAttribute("aria-checked")==="true";w.onToggle(E,h,x.shiftKey||T)}),g.append(y)}return Nl(n,g,".nc-pad",t,s,()=>{let h=t(n);return h?.type==="stepGrid"?h.rows[Ia(h)]?.id:void 0}),n.append(g),n.append($e()),ir(n,e),n}function Ia(e){let t=e.rows.findIndex(n=>n.id===e.selectedRow);return t>=0?t:e.rows.length>0?0:-1}function Nl(e,t,n,a,i,o){let s="on",l=!0,c=-1,d=(u,p)=>{let f=u.rows[c]?.steps[p];!f||p>=u.rows[c].length||(u.onSet?u.onSet(c,p,s,l):!!f[s]!==l&&u.onToggle(c,p,s==="accent"))};gg(t,n,u=>{let p=a(e);if(p?.type==="stepGrid"){if(e.dataset.ncLenMode==="true"&&t.classList.contains("nc-pads")){if(u.kind!=="paint")return;let f=p.rows.findIndex(m=>m.id===o());f>=0&&p.rows[f].length!==u.pad+1&&p.onLength?.(f,u.pad+1);return}if(u.kind==="paint"){if(u.phase==="start"){let f=o();c=p.rows.findIndex(g=>g.id===f);let m=p.rows[c]?.steps[u.pad];if(!m)return;s=i.getAttribute("aria-checked")==="true"?"accent":"on",l=!m[s]}d(p,u.pad)}else if(u.kind==="long"){let f=o(),m=p.rows.findIndex(b=>b.id===f),g=t.querySelectorAll(n)[u.pad];m>=0&&g instanceof HTMLElement&&p.onLongPress?.(m,u.pad,g)}}})}function Xg(e,t,n){if(n.key!=="ArrowDown"&&n.key!=="ArrowUp"&&n.key!=="Home"&&n.key!=="End")return;let a=[...e.querySelectorAll(".nc-name")],i=a.indexOf(t),o=i;n.key==="ArrowDown"?o=i+1:n.key==="ArrowUp"?o=i-1:n.key==="Home"?o=0:o=a.length-1;let s=a[o];!(s instanceof HTMLElement)||s===t||(n.preventDefault(),s.focus(),s.click())}function Qg(e,t,n,a){let i=document.createElement("button");i.type="button",i.className="nc-len-handle",i.dataset.ncLen=n.id,i.setAttribute("role","slider"),i.setAttribute("aria-valuemin","1"),i.setAttribute("aria-valuemax",String(n.steps.length)),i.append(lt());let o=d=>{let u=a(e);if(u?.type!=="stepGrid")return;let p=u.rows.findIndex(g=>g.id===n.id),f=u.rows[p];if(!f)return;let m=Math.max(1,Math.min(f.steps.length,d));m!==f.length&&u.onLength?.(p,m)},s=d=>{let u=[...t.querySelectorAll(".nc-step")],p=1;return u.forEach((f,m)=>{let g=f.getBoundingClientRect();g.width>0&&d>=g.left+g.width/2&&(p=m+1)}),p},l=d=>o(s(d.clientX)),c=()=>{window.removeEventListener("pointermove",l),window.removeEventListener("pointerup",c),window.removeEventListener("pointercancel",c),delete i.dataset.dragging};return i.addEventListener("pointerdown",d=>{d.button===0&&(d.preventDefault(),i.dataset.dragging="true",window.addEventListener("pointermove",l),window.addEventListener("pointerup",c),window.addEventListener("pointercancel",c))}),i.addEventListener("keydown",d=>{let u=a(e);if(u?.type!=="stepGrid")return;let p=u.rows.find(m=>m.id===n.id);if(!p)return;let f={ArrowLeft:p.length-1,ArrowDown:p.length-1,ArrowRight:p.length+1,ArrowUp:p.length+1,Home:1,End:p.steps.length};d.key in f&&(d.preventDefault(),o(f[d.key]))}),i}var go=new WeakMap,Pa=new WeakMap;function Zg(e){return e?(Pa.has(e)||(Pa.set(e,Ro(e)),ld(t=>{Pa.set(e,t);for(let n of e.querySelectorAll("[data-nc-velocity]"))ar(n,Number(n.getAttribute("data-nc-velocity")))},e)),Pa.get(e)):"light"}function ar(e,t){let n=typeof t=="number"&&Number.isFinite(t)?t:null,a=n===null?null:Zg(e.ownerDocument),i=n===null?null:`${a} ${n}`;if(!(go.has(e)&&go.get(e)===i)){if(go.set(e,i),n===null){for(let o of Object.keys(al(1)))e.style.removeProperty(o);e.removeAttribute("data-nc-velocity");return}e.setAttribute("data-nc-velocity",String(n));for(let[o,s]of Object.entries(al(n,nl[a]??nl.light)))e.style.setProperty(o,s)}}function zl(e,t){let n=typeof t?.mark=="string"?t.mark.trim().slice(0,2):"";n?e.dataset.ncMark!==n&&(e.dataset.ncMark=n):"ncMark"in e.dataset&&delete e.dataset.ncMark}function ir(e,t){let n=t.rows.some(u=>u.solo),a=e.querySelector("[data-nc-clear]");a&&a.textContent!==(t.clearLabel??"Clear")&&(a.textContent=t.clearLabel??"Clear");let i=e.querySelector(".nc-pads"),o=t.rows.find(u=>u.id===t.selectedRow)??t.rows[0],s=e.querySelector(".nc-pads-label"),l=e.dataset.ncLenMode==="true"&&!!t.onLength;s instanceof HTMLElement&&o&&(s.textContent=l?`${o.label} · ${o.length}`:o.label,t.onLength&&(s.setAttribute("aria-pressed",l?"true":"false"),s.setAttribute("aria-label",l?`${o.label} length ${o.length} steps: tap or drag the pads to set the end, tap here when done`:`${o.label}, ${o.length} steps: tap to set the length`)));let c=e.querySelector("[data-nc-pads-dice]");c instanceof HTMLElement&&o&&(c.setAttribute("aria-label",`Re-roll ${o.label}`),c.title=`Re-roll ${o.label}: new steps for this lane (Undo takes it back)`);let d=e.querySelector("[data-nc-pads-play]");if(d instanceof HTMLElement){let u=!!t.transport?.playing,p=t.transport?.label??(u?"Stop":"Play");d.textContent!==p&&(d.textContent=p),d.setAttribute("aria-pressed",u?"true":"false");let f=t.transport?.ariaLabel;f?d.setAttribute("aria-label",f):d.removeAttribute("aria-label")}if(i instanceof HTMLElement&&o){i.setAttribute("aria-label",`${o.label} steps`),o.lane&&(i.dataset.ncLane=String((o.lane-1)%4+1)),o.mute||n&&!o.solo?i.dataset.silent="true":delete i.dataset.silent;let u=o.length>0?(t.playhead%o.length+o.length)%o.length:-1;for(let p of i.querySelectorAll("[data-nc-pad]")){let f=Number(p.getAttribute("data-nc-pad")),m=o.steps[f];p instanceof HTMLButtonElement&&(p.hidden=!m||!l&&f>=o.length,l&&f>=o.length?p.dataset.out="true":delete p.dataset.out,l&&f===o.length-1?p.dataset.end="true":delete p.dataset.end,p.setAttribute("aria-label",`${o.label} step ${f+1}${m?.markLabel?`, ${m.markLabel}`:""}`),zl(p,m),p.setAttribute("aria-pressed",m?.on?"true":"false"),m?.accent?p.dataset.accent="true":delete p.dataset.accent,m?.dim?p.dataset.dim="true":delete p.dataset.dim,ar(p,m?.velocity),t.playhead>=0&&f===u?p.dataset.playhead="true":delete p.dataset.playhead)}}for(let u of t.rows){for(let m=0;m<u.steps.length;m++){let g=u.steps[m],b=e.querySelector(`[data-nc-step="${u.id}:${m}"]`);if(!(b instanceof HTMLButtonElement))continue;let h=b.closest(".nc-row");if(h instanceof HTMLElement){t.selectedRow===u.id?h.dataset.selected="true":delete h.dataset.selected;let E=t.selectedRow!==u.id&&(t.selectedRows??[]).includes(u.id);E?h.dataset.picked="true":delete h.dataset.picked;let T=h.querySelector(".nc-name");T instanceof HTMLElement&&(T.setAttribute("aria-pressed",t.selectedRow===u.id||E?"true":"false"),T.textContent!==u.label&&(T.textContent=u.label,T.setAttribute("aria-label",`Select ${u.label}`))),u.mute||n&&!u.solo?h.dataset.silent="true":delete h.dataset.silent;for(let k of h.querySelectorAll("[data-nc-ms]")){let v=k.getAttribute("data-nc-ms")==="mute"?u.mute:u.solo;k.setAttribute("aria-pressed",v?"true":"false")}}b.setAttribute("aria-pressed",g.on?"true":"false");let y=`${u.label} step ${m+1}${g.markLabel?`, ${g.markLabel}`:""}`;b.getAttribute("aria-label")!==y&&b.setAttribute("aria-label",y),zl(b,g),g.accent?b.dataset.accent="true":delete b.dataset.accent,g.dim?b.dataset.dim="true":delete b.dataset.dim,m%4===0?b.dataset.bar="true":delete b.dataset.bar,typeof g.velocity=="number"?(b.dataset.velocity="true",b.style.setProperty("--level",`${Math.round(Math.max(0,Math.min(1,g.velocity))*100)}%`)):(delete b.dataset.velocity,b.style.removeProperty("--level")),ar(b,g.velocity);let x=t.playhead>=0&&u.length>0?(t.playhead%u.length+u.length)%u.length:-1;m===x?b.dataset.playhead="true":delete b.dataset.playhead;let w=!!t.onLength&&t.selectedRow===u.id;b.hidden=m>=u.length&&!w,m>=u.length&&w?b.dataset.out="true":delete b.dataset.out}let p=e.querySelector(`[data-nc-len="${u.id}"]`),f=e.querySelector(`[data-nc-step="${u.id}:${Math.max(0,u.length-1)}"]`)?.closest(".nc-step-wrap");if(p instanceof HTMLElement&&f&&f.nextElementSibling!==p){let m=document.activeElement===p;f.after(p),m&&p.focus()}p instanceof HTMLElement&&(p.setAttribute("aria-valuenow",String(u.length)),p.setAttribute("aria-label",`${u.label} length, ${u.length} steps`),p.title=`${u.label}: drag to set the length (${u.length} steps)`)}}function Jg(e){let t=document.createElement("div");t.className="nc-field",t.dataset.ncId=e.id;let n=document.createElement("span");n.className="nc-label",n.textContent=e.label;let a=document.createElement("canvas");return a.className="nc-canvas",a.dataset.ncId=e.id,a.dataset.ncPaint=e.paint,e.bare&&(t.dataset.ncBare=""),t.append(n,a,$e()),nu(t,a,e),t}var eb=33,Dl=new WeakMap;function nu(e,t,n){let a=Dl.get(e);a||(a={control:n,loop:0,shown:NaN},Dl.set(e,a)),a.control=n,a.shown=NaN;let i=e.ownerDocument?.defaultView;if(a.loop||n.paint!=="filter"||!n.live||!n.swing||!i?.requestAnimationFrame)return;let o=0,s=l=>{a.loop=0;let c=a.control;if(!(!e.isConnected||!c.live||!c.swing)){if(l-o>=eb){o=l;let d=c.live()??c.hz;d!==a.shown&&(a.shown=d,_r(t,c))}a.loop=i.requestAnimationFrame(s)}};a.loop=i.requestAnimationFrame(s)}function tb(e,t){let n=document.createElement("div");n.className="nc-strip",n.dataset.ncId=e.id,n.setAttribute("role","group"),n.setAttribute("aria-label",e.label),e.master&&(n.dataset.ncMaster="");let a=document.createElement("div");a.className="nc-strip-hd";let i=document.createElement("span");i.className="nc-strip-name",i.dataset.ncStripName="";let o=!e.master&&typeof e.onFold=="function",s=null;o&&(n.dataset.ncFoldable="",s=cu(),s.dataset.ncStripHide="",s.addEventListener("click",()=>{let w=t(n);w?.type==="strip"&&(w.onFold?.(w.folded!==!0),document.activeElement!==s&&s.focus())})),a.append(i);let l=null;if(!e.master&&typeof e.onMove=="function"){l=document.createElement("button"),l.type="button",l.className="nc-strip-grip",l.dataset.ncStripGrip="",l.setAttribute("aria-keyshortcuts","Alt+ArrowLeft Alt+ArrowRight");let w=document.createElement("span");w.className="nc-strip-grip-dots",w.setAttribute("aria-hidden","true"),l.append(w),l.addEventListener("keydown",E=>{if(E.key!=="ArrowLeft"&&E.key!=="ArrowRight"||E.ctrlKey||E.metaKey||E.shiftKey)return;let T=t(n);T?.type==="strip"&&(E.preventDefault(),T.onMove?.(E.key==="ArrowLeft"?-1:1))})}if(l&&typeof e.onShade=="function"&&(l.setAttribute("aria-haspopup","dialog"),l.addEventListener("click",()=>Rl(n,l,t))),!e.master&&typeof e.onShade=="function"&&a.addEventListener("contextmenu",w=>{w.pointerType==="touch"||w.pointerType==="pen"||w.target instanceof Element&&w.target.closest("input, .nc-strip-remove")||(w.preventDefault(),Rl(n,a,t,{x:w.clientX,y:w.clientY}))}),e.onRemove){let w=document.createElement("button");w.type="button",w.className="nc-strip-remove",w.dataset.ncStripRemove="",w.textContent="×",w.addEventListener("click",()=>{let E=t(n);E?.type==="strip"&&E.onRemove?.(w)}),a.append(w)}let c=document.createElement("div");if(c.className="nc-strip-hacks",e.onHacks){let w=document.createElement("span");w.className="nc-hacks-wrap";let E=document.createElement("button");E.type="button",E.className="nc-hacks",E.dataset.ncHacks="",w.append(E,lt()),w.addEventListener("click",()=>{let T=t(n);T?.type==="strip"&&T.onHacks?.()}),c.append(w)}let d=document.createElement("div");if(d.className="nc-strip-ms",e.onSendsView){let w=document.createElement("span");w.className="nc-hacks-wrap nc-sends-view-wrap";let E=document.createElement("button");E.type="button",E.className="nc-hacks nc-sends-view",E.dataset.ncSendsView="",w.append(E,lt()),w.addEventListener("click",()=>{let T=t(n);T?.type==="strip"&&T.onSendsView?.()}),d.append(w)}for(let w of["mute","solo"]){if(!(w==="mute"?e.onMute:e.onSolo))continue;let E=document.createElement("span");E.className="nc-ms-wrap";let T=document.createElement("button");T.type="button",T.className="nc-ms",T.dataset.ncMs=w,T.textContent=w==="mute"?"M":"S",E.append(T,lt()),E.addEventListener("click",()=>{let k=t(n);k?.type==="strip"&&(w==="mute"?k.onMute:k.onSolo)?.()}),d.append(E)}let u=document.createElement("div");u.className="nc-strip-sends";for(let w of e.sends??[])u.append(on({...w,type:"knob",compact:!0},t));let p=document.createElement("div");p.className="nc-strip-pan",e.pan&&p.append(on(Zr(e),t));let f=document.createElement("div");f.className="nc-strip-body";let m=document.createElement("span");m.className="nc-scale",m.setAttribute("aria-hidden","true");for(let w of e.ticks??[]){let E=document.createElement("span");E.className="nc-scale-tick",E.style.setProperty("--tick-pos",String(w.value)),E.textContent=w.label,m.append(E)}let g=em({label:`${e.label} level`,value:e.value,step:e.step,valueText:e.valueText,onChange:w=>{let E=t(n);E?.type==="strip"&&E.onChange(w)},onReset:()=>{let w=t(n);w?.type==="strip"&&Bl(w)}}),b=rm({channels:e.channels===2?2:1,label:e.label,onClear:()=>{let w=t(n);w?.type==="strip"&&w.onClipClear?.()}});if(f.append(m,g.el,b.el),o){let w=document.createElement("button");w.type="button",w.className="nc-ui-fx-fold nc-strip-fold",w.dataset.ncStripFold="",w.setAttribute("aria-expanded","false");let E=document.createElement("span");E.className="nc-strip-fold-cap",E.setAttribute("aria-hidden","true");let T=document.createElement("span");T.className="nc-ui-fx-fold-name",T.dataset.ncStripFoldName="";let k=document.createElement("span");k.className="nc-strip-fold-pan",k.setAttribute("aria-hidden","true"),k.hidden=!e.pan,w.append(E,k,T),w.addEventListener("click",()=>{let v=t(n);if(v?.type!=="strip")return;v.onFold?.(!1);let $=n.querySelector("[data-nc-strip-hide]");$ instanceof HTMLElement&&$.focus()}),f.prepend(w)}let h=document.createElement("button");h.type="button",h.className="nc-strip-db",h.dataset.ncReadout="";let y=0;h.addEventListener("click",w=>{let E=t(n);E?.type!=="strip"||!E.onTypeIn||(window.clearTimeout(y),w.detail===0?ql(n,h,t):w.detail===1&&(y=window.setTimeout(()=>ql(n,h,t),ib)))}),h.addEventListener("dblclick",()=>{window.clearTimeout(y);let w=t(n);w?.type==="strip"&&Bl(w)});let x=document.createElement("div");return x.className="nc-strip-trim",e.trim&&x.append(on(Jr(e),t)),s&&n.append(s),l&&n.append(l),n.append(a,x,c,d,u,p,f,h,$e()),ou(n,e),n}function Zr(e){let t=e.pan;return{type:"knob",id:t.id,label:t.label??"L R",ariaLabel:t.ariaLabel??`${e.label} pan`,min:-1,max:1,step:t.step??.05,value:t.value,valueText:t.valueText??ab(t.value),defaultValue:0,compact:!0,bipolar:!0,help:t.help,onChange:n=>t.onChange(n)}}function Jr(e){let t=e.trim,n=t.min??-12,a=t.max??24;return{type:"knob",id:t.id,label:t.label??"Trim",ariaLabel:t.ariaLabel??`${e.label} trim`,min:n,max:a,step:t.step??.5,value:t.value,valueText:t.valueText??nb(t.value),defaultValue:t.defaultValue??0,origin:0,compact:!0,bipolar:!0,help:t.help,onChange:i=>t.onChange(i)}}function nb(e){let t=Math.round((Number(e)||0)*10)/10;if(t===0)return"0 dB";let n=Number.isInteger(t)?String(Math.abs(t)):Math.abs(t).toFixed(1);return`${t>0?"+":"−"}${n} dB`}function ab(e){let t=Math.round(Math.min(1,Math.max(-1,e))*100);return t===0?"C":t<0?`L ${-t}`:`R ${t}`}var ib=250;function ql(e,t,n){let a=n(e);if(a?.type!=="strip"||!a.onTypeIn||e.querySelector(".nc-strip-db-input"))return;let i=document.createElement("input");i.type="text",i.className="nc-strip-db-input",i.inputMode="decimal",i.spellcheck=!1,i.autocomplete="off",i.value=a.valueText??On(a.value),i.setAttribute("aria-label",`${a.label} level in dB: type a value, Enter to set, Escape to cancel`),t.hidden=!0,t.after(i),i.focus(),i.select?.();let o=!1,s=l=>{if(o)return;o=!0;let c=i.value;if(i.remove(),t.hidden=!1,l){let d=n(e);d?.type==="strip"&&d.onTypeIn?.(c)}t.focus?.()};i.addEventListener("keydown",l=>{l.key==="Enter"?(l.preventDefault(),s(!0)):l.key==="Escape"&&(l.preventDefault(),s(!1))}),i.addEventListener("blur",()=>s(!1))}function ob(e,t){let n=document.createElement("div");n.className="nc-strip-add",n.dataset.ncId=e.id;let a=document.createElement("span");a.className="nc-strip-add-face",a.setAttribute("aria-hidden","true");let i=document.createElement("span");i.className="nc-strip-add-plus",i.textContent="+";let o=document.createElement("span");o.className="nc-strip-add-label",a.append(i,o);let s=document.createElement("select");return s.className="nc-strip-add-select",s.addEventListener("change",()=>{let l=t(n),c=s.value;iu(s),l?.type==="stripAdd"&&c&&l.onAdd(c)}),n.append(a,s,$e()),au(n,e),n}function au(e,t){let n=e.querySelector(".nc-strip-add-label");n&&(n.textContent=t.label);let a=e.querySelector("select");if(!(a instanceof HTMLSelectElement))return;a.setAttribute("aria-label",t.ariaLabel??t.label);let i=[{value:"",label:t.ariaLabel??t.label,disabled:!0},...t.options],o=u=>u.parentElement?.tagName==="OPTGROUP"?u.parentElement.getAttribute("label"):"",s=[...a.querySelectorAll("option")].map(u=>`${u.value}|${u.textContent}|${u.disabled}|${o(u)}`).join(","),l=i.map(u=>`${u.value}|${u.label}|${u.disabled===!0}|${u.group??""}`).join(",");if(s===l)return;let c=u=>{let p=document.createElement("option");return p.value=u.value,p.textContent=u.label,p.disabled=u.disabled===!0,p},d=new Map;for(let u of i)u.group&&d.set(u.group,[...d.get(u.group)??[],u]);a.replaceChildren(...i.filter(u=>!u.group).map(c),...[...d].map(([u,p])=>{let f=document.createElement("optgroup");return f.setAttribute("label",u),f.append(...p.map(c)),f})),iu(a)}function iu(e){let t=e.options[0];t&&(t.selected=!0)}function Bl(e){e.onReset?e.onReset():typeof e.defaultValue=="number"&&e.onChange(e.defaultValue)}function ou(e,t){let n=e.querySelector("[data-nc-strip-name]");n&&n.textContent!==t.label&&(n.textContent=t.label);let a=e.querySelector("[data-nc-strip-remove]");a&&(a.setAttribute("aria-label",`Remove ${t.label}`),a.title=`Remove ${t.label}`),e.setAttribute("aria-label",t.label),e.toggleAttribute("data-nc-sends-hidden",t.sendsHidden===!0);let i=e.querySelector(".nc-fader"),o=i?tm(i):void 0;o&&(o.configure({step:t.step}),o.set(t.value),o.setText(t.valueText),o.setLabel(`${t.label} level`)),sm(e.querySelector(".nc-meter")??void 0)?.setLabel(t.label);let s=e.querySelector(".nc-strip-db");if(s instanceof HTMLElement){let g=t.valueText??On(t.value);s.textContent!==g&&(s.textContent=g),s.setAttribute("aria-label",`${t.label} level ${g}`);let b=t.resetText?`Double-click: back to ${t.resetText}`:"Double-click to reset";s.title=t.onTypeIn?`Click to type a value. ${b}`:b}for(let g of e.querySelectorAll("[data-nc-ms]")){let b=g.getAttribute("data-nc-ms"),h=b==="mute"?t.mute===!0:t.solo===!0;g.setAttribute("aria-pressed",h?"true":"false"),g.setAttribute("aria-label",`${b==="mute"?"Mute":"Solo"} ${t.label}`)}let l=e.querySelector("[data-nc-hacks]");if(l){let g=t.hacksLabel??"Hacks";l.textContent!==g&&(l.textContent=g),l.setAttribute("aria-pressed",t.hacks===!0?"true":"false"),l.setAttribute("aria-label",`${g}: ${t.label}`),l.toggleAttribute("data-nc-empty",t.hacksEmpty===!0)}let c=e.querySelector("[data-nc-sends-view]");if(c){let g=t.sendsViewLabel??"Sends";c.textContent!==g&&(c.textContent=g),c.setAttribute("aria-pressed",t.sendsView===!0?"true":"false"),c.setAttribute("aria-label",`${g}: ${t.sendsView===!0?"hide":"show"} the send effects`),c.toggleAttribute("data-nc-empty",t.sendsViewEmpty===!0),Oe(c,t.sendsViewHelp)}let d=e.querySelector("[data-nc-strip-grip]");d instanceof HTMLElement&&(d.setAttribute("aria-label",`Move ${t.label}`),d.title=t.moveHelp??"Drag to move this channel");let u=ru(t);if(u?e.dataset.ncShade=String(u):delete e.dataset.ncShade,t.silent?e.dataset.silent="true":delete e.dataset.silent,delete e.dataset.ncIdentity,(t.trim||t.trimRow)&&!t.trimHidden?e.dataset.ncTrim="":delete e.dataset.ncTrim,t.trim){let g=e.querySelector(`.nc-strip-trim [data-nc-id="${zn(t.trim.id)}"]`);g&&tt(g,Jr(t))}if(t.pan){e.style.setProperty("--nc-strip-pan",String(t.pan.value));let g=e.querySelector(`.nc-strip-pan [data-nc-id="${zn(t.pan.id)}"]`);g&&tt(g,Zr(t))}let p=!t.master&&typeof t.onFold=="function"&&t.folded===!0;p?e.dataset.ncFolded="true":delete e.dataset.ncFolded;let f=e.querySelector("[data-nc-strip-hide]");f instanceof HTMLElement&&(du(f,p,t.label),Oe(f,t.foldHelp));let m=e.querySelector("[data-nc-strip-fold]");if(m instanceof HTMLElement){m.hidden=!p,m.setAttribute("aria-label",`Expand ${t.label}`);let g=m.querySelector("[data-nc-strip-fold-name]");g&&g.textContent!==t.label&&(g.textContent=t.label),Oe(m,t.foldedHelp??t.foldHelp)}}function ru(e){let t=e?.shade;return!e?.master&&Number.isInteger(t)&&t>=1&&t<=su?t:0}var su=8,Oa=null;function Rl(e,t,n,a){Oa?.();let i=n(e);if(i?.type!=="strip")return null;let o=e.ownerDocument,s=o.defaultView??globalThis,l=o.createElement("div");l.className="nc-strip-menu",l.dataset.ncStripMenu="",l.setAttribute("role","dialog"),l.setAttribute("aria-label",`${i.label}: shade and place`);let c=o.createElement("div");c.className="nc-strip-menu-title",c.id=`nc-strip-menu-title-${String(i.id).replace(/[^\w-]/g,"")}`,c.textContent="Shade";let d=o.createElement("div");d.className="nc-strip-menu-shades",d.setAttribute("role","radiogroup"),d.setAttribute("aria-labelledby",c.id);let u=ru(i),p=e.querySelector("[data-nc-strip-grip]")??t,f=(y=!1)=>{if(Oa!==f)return;Oa=null;let x=l.contains(o.activeElement);l.remove(),o.removeEventListener("keydown",g,!0),o.removeEventListener("pointerdown",b,!0),s.removeEventListener("resize",h),(y||x)&&p?.isConnected&&p.focus?.({preventScroll:!0})},m=[0,...Array.from({length:su},(y,x)=>x+1)].map(y=>{let x=o.createElement("button");return x.type="button",x.setAttribute("role","radio"),x.setAttribute("aria-checked",y===u?"true":"false"),x.setAttribute("tabindex",y===u?"0":"-1"),x.dataset.ncShadeChoice=String(y),y===0?(x.textContent="Auto",x.setAttribute("aria-label","Auto: alternate light and dark"),x.title="Auto: alternate light and dark"):(x.textContent=String(y),x.setAttribute("aria-label",`Shade ${y}`),x.style.setProperty("--nc-swatch",`var(--nc-ui-strip-shade-${y})`)),x.addEventListener("click",()=>{let w=n(e);f(!0),w?.type==="strip"&&w.onShade?.(y===0?null:y)}),x});if(d.append(...m),d.addEventListener("keydown",y=>{let x=m.indexOf(o.activeElement);if(x<0)return;let w=-1;y.key==="ArrowRight"||y.key==="ArrowDown"?w=(x+1)%m.length:y.key==="ArrowLeft"||y.key==="ArrowUp"?w=(x-1+m.length)%m.length:y.key==="Home"?w=0:y.key==="End"&&(w=m.length-1),!(w<0)&&(y.preventDefault(),m[x].setAttribute("tabindex","-1"),m[w].setAttribute("tabindex","0"),m[w].focus())}),l.append(c,d),typeof i.onMove=="function"){let y=[...e.parentElement?.children??[]].filter(w=>w.classList?.contains("nc-strip")&&!w.hasAttribute("data-nc-master")),x=y.indexOf(e);for(let[w,E,T]of[[-1,"Move left","Alt ←"],[1,"Move right","Alt →"]]){let k=o.createElement("button");k.type="button",k.className="nc-strip-menu-item",k.dataset.ncStripMove=w<0?"left":"right";let v=o.createElement("span");v.textContent=E;let $=o.createElement("kbd");$.textContent=T,$.setAttribute("aria-hidden","true"),k.append(v,$),k.disabled=w<0?x<=0:x<0||x>=y.length-1,k.addEventListener("click",()=>{let A=n(e);f(!0),A?.type==="strip"&&A.onMove?.(w)}),l.append(k)}}o.body.append(l),(()=>{let y=t.getBoundingClientRect?.()??{bottom:0,right:0},x=l.offsetWidth,w=l.offsetHeight,E=s.innerWidth||o.documentElement.clientWidth||x,T=s.innerHeight||o.documentElement.clientHeight||w,k=a?a.x:y.right-x,v=a?a.y:y.bottom+4;k=Math.max(4,Math.min(k,E-x-4)),v+w>T-4&&(v=Math.max(4,(a?a.y:y.top)-w-4)),l.style.left=`${Math.round(k)}px`,l.style.top=`${Math.round(v)}px`})();let g=y=>{if(y.key==="Escape")y.preventDefault(),y.stopPropagation(),f(!0);else if(y.key==="Tab"&&l.contains(o.activeElement)){let x=[...l.querySelectorAll("button:not([disabled])")].filter(E=>E.getAttribute("tabindex")!=="-1"),w=(x.indexOf(o.activeElement)+(y.shiftKey?-1:1)+x.length)%x.length;y.preventDefault(),x[w]?.focus()}},b=y=>{l.contains(y.target)||f(!1)},h=()=>f(!1);return o.addEventListener("keydown",g,!0),o.addEventListener("pointerdown",b,!0),s.addEventListener("resize",h),Oa=f,(m.find(y=>y.getAttribute("tabindex")==="0")??m[0]).focus({preventScroll:!0}),{el:l,close:()=>f(!1)}}var or=typeof ResizeObserver=="function"?new ResizeObserver(rb):null;function rb(e){for(let t of e){if(!t.target.isConnected){or.unobserve(t.target);continue}let n=t.target.parentElement;n?.classList.contains("nc-ui-fx")&&sb(n)}}function sb(e){let t=e.querySelector(":scope > :is(.nc-ui-fx-hd, .nc-ui-fx-name)"),n=e.querySelector(":scope > .nc-eq"),a=t instanceof HTMLElement?t.offsetHeight:0,i=n instanceof HTMLElement?n.offsetHeight:0,o=Number.parseFloat(getComputedStyle(e).rowGap)||0;e.style.setProperty("--nc-fx-hd-h",`${a}px`),e.style.setProperty("--nc-fx-pin-h",`${a+i+o}px`)}function lb(e){if(or)for(let t of e.querySelectorAll(":scope > :is(.nc-ui-fx-hd, .nc-ui-fx-name, .nc-eq)"))or.observe(t)}function cb(e,t){let n=document.createElement("div");n.className="nc-ui-fx",n.dataset.ncId=e.id,n.dataset.ncDepth=String(e.depth);let a=document.createElement("h3");a.className="nc-ui-fx-name",a.id=`${e.id}-name`,a.textContent=e.title;let i=typeof e.onFold=="function",o=!!e.meter,s=typeof e.onRemove=="function";if(e.on===void 0&&!i&&!gi(e)&&!o&&!s)n.append(a);else{let l=document.createElement("div");if(l.className="nc-ui-fx-hd",l.append(a),o&&l.append(pu(n,"head")),e.on!==void 0){let c=Ir({checked:e.on,labelledBy:a.id,onChange:d=>{let u=t(c.el);u?.type==="fx"&&u.onToggle?.(d)}});c.el.dataset.ncFxSwitch="",l.append(c.el)}i&&l.append(ub(n,t)),gi(e)&&l.append(mb(n,t)),s&&l.append(gb(t)),n.append(l)}if(i&&n.prepend(pb(n,t)),o&&hu(n,e),o&&e.gauge){let l=cg(n.ownerDocument);Oe(l,e.gauge.help),n.append(l),fu(n,e,t)}for(let l of e.controls)n.append(on(l,t));if(e.more?.length){let l=document.createElement("details");l.className="nc-ui-more";let c=document.createElement("summary");c.textContent=e.moreLabel??"More",l.append(c);for(let d of e.more)l.append(on(d,t));n.append(l)}return n.append($e()),mu(n,e),lb(n),n}var db=e=>typeof e.getClientRects=="function"?e.getClientRects().length>0:!e.hidden;function lu(e){let t=e.querySelector(":scope > [data-nc-fx-fold]"),n=e.querySelector("[data-nc-fx-hide]"),a=e.dataset.ncFolded==="true"&&t&&db(t)?t:n;a instanceof HTMLElement&&document.activeElement!==a&&a.focus()}function ub(e,t){let n=cu();return n.dataset.ncFxHide="",n.addEventListener("click",()=>{let a=t(n);a?.type==="fx"&&(a.onFold?.(a.folded!==!0),lu(e))}),n}function cu(){let e=document.createElement("button");e.type="button",e.className="nc-fold-toggle";let t=document.createElement("span");return t.className="nc-fold-tri",t.setAttribute("aria-hidden","true"),e.append(t),e}function du(e,t,n){e.setAttribute("aria-expanded",t?"false":"true"),e.setAttribute("aria-label",`${t?"Expand":"Minimize"} ${n}`),e.title=t?"Expand":"Minimize"}function pb(e,t){let n=document.createElement("button");n.type="button",n.className="nc-ui-fx-fold",n.dataset.ncFxFold="",n.setAttribute("aria-expanded","false");let a=document.createElement("span");a.className="nc-ui-fx-fold-state",a.dataset.ncFxFoldState="";let i=document.createElement("span");i.className="nc-ui-fx-fold-name",i.dataset.ncFxFoldName="";let o=document.createElement("span");return o.className="nc-fold-tri",o.setAttribute("aria-hidden","true"),n.append(o,a,i),e.querySelector(':scope > .nc-ui-fx-hd > [data-nc-fx-level="head"]')&&n.append(pu(e,"fold")),n.addEventListener("click",()=>{let s=t(n);if(s?.type==="fx"){if(s.folded!==!0){let l=e.parentElement?.querySelector(':scope > .nc-ui-fx[data-nc-max="row"]')?.querySelector(":scope > .nc-ui-fx-hd > [data-nc-fx-max]");if(l instanceof HTMLElement){l.click();return}}s.onFold?.(!1),lu(e)}}),n}var _n=new Set;function Xa(e,t){let n=e.defaultView;typeof n?.requestAnimationFrame=="function"?n.requestAnimationFrame(t):setTimeout(t,16)}var gi=e=>e.maximize===!0||e.maximize!==!1&&e.controls.some(t=>t.type==="eqGraph"||t.type==="levelSteps"),hb="(max-width: 768px)";function fb(){let e=document.createElement("span");e.className="nc-fx-max-icon",e.setAttribute("aria-hidden","true");for(let t=0;t<4;t++)e.append(document.createElement("i"));return e}function mb(e,t){let n=document.createElement("button");return n.type="button",n.className="nc-fx-max",n.dataset.ncFxMax="",n.dataset.ncMaxToggle="",n.append(fb()),n.addEventListener("click",()=>{let a=t(n);a?.type==="fx"&&(uu(e,a,!_n.has(a.id)),n.focus())}),n}function gb(e){let t=document.createElement("button");return t.type="button",t.className="nc-fx-remove",t.dataset.ncFxRemove="",t.textContent="×",t.addEventListener("click",()=>{let n=e(t);n?.type==="fx"&&n.onRemove?.(t)}),t}function uu(e,t,n){n?_n.add(t.id):_n.delete(t.id),es(e,t)}function bb(e,t){t?.type==="fx"&&_n.has(t.id)&&uu(e,t,!1)}function yb(e){return e.ownerDocument.defaultView?.matchMedia?.(hb).matches?"tall":e.closest('[data-nc-layout="console"] [data-nc-area="fx"]')?"row":"over"}function es(e,t){let n=e.querySelector(":scope > .nc-ui-fx-hd > [data-nc-fx-max]"),a=gi(t)&&_n.has(t.id)&&!(typeof t.onFold=="function"&&t.folded===!0);if(n instanceof HTMLElement&&(n.hidden=!gi(t)||typeof t.onFold=="function"&&t.folded===!0,e.hasAttribute("data-nc-maxable")===n.hidden&&(e.toggleAttribute("data-nc-maxable",!n.hidden),Xa(e.ownerDocument,()=>{for(let s of e.querySelectorAll(".nc-eq"))s instanceof HTMLElement&&Pn(s)})),n.setAttribute("aria-pressed",a?"true":"false"),n.setAttribute("aria-label",`${a?"Restore":"Maximize"} ${t.title}`),n.title=a?"Restore (Esc)":"Maximize",Oe(n,t.maxHelp)),!a){e.dataset.ncMax&&Il(e);return}if(!e.isConnected){let s=()=>e.isConnected&&_n.has(t.id)&&es(e,t);queueMicrotask(()=>{e.isConnected?s():Xa(e.ownerDocument,s)});return}let i=yb(e),o=[...e.children].filter(s=>s.matches?.(".nc-field, [data-nc-slider]")).length;o>0&&e.style.setProperty("--nc-fx-dials",String(o)),e.dataset.ncMax!==i&&(e.dataset.ncMax&&Il(e),e.dataset.ncMax=i,i==="over"&&vb(e,t)),wb(e.ownerDocument),i==="over"&&ts(e),Xa(e.ownerDocument,()=>{for(let s of e.querySelectorAll(".nc-eq"))s instanceof HTMLElement&&Pn(s)})}function Il(e){let t=e.dataset.ncMax;delete e.dataset.ncMax,e.style.removeProperty("--nc-fx-dials"),t==="over"&&(e.previousElementSibling?.matches(".nc-fx-ghost")&&e.previousElementSibling.remove(),e.querySelector(":scope > .nc-ui-fx-hd > .nc-fx-close")?.remove(),e.style.removeProperty("left"),e.style.removeProperty("top"),e.style.removeProperty("width"),e.removeAttribute("role"),e.removeAttribute("aria-label")),Xa(e.ownerDocument,()=>{for(let n of e.querySelectorAll(".nc-eq"))n instanceof HTMLElement&&Pn(n)})}function vb(e,t){let n=document.createElement("div");n.className="nc-fx-ghost",n.setAttribute("aria-hidden","true"),n.style.height=`${e.offsetHeight}px`,e.before(n),e.setAttribute("role","region"),e.setAttribute("aria-label",`${t.title}, maximized`);let a=document.createElement("button");a.type="button",a.className="nc-fx-close",a.textContent="×",a.setAttribute("aria-label",`Close ${t.title}`),a.title="Close (Esc)",a.addEventListener("click",()=>{let i=e.querySelector("[data-nc-fx-max]");i instanceof HTMLElement&&i.click()}),e.querySelector(":scope > .nc-ui-fx-hd")?.append(a)}function ts(e){let t=e.previousElementSibling,n=e.closest(".nc-module");if(!(t instanceof HTMLElement)||!t.matches(".nc-fx-ghost")||!(n instanceof HTMLElement))return;let a=n.parentElement instanceof HTMLElement?n.parentElement:n,i=e.ownerDocument.defaultView,o=Number.parseFloat(i?.getComputedStyle(a).columnGap??"")||0,s=Sm(t.getBoundingClientRect(),n.getBoundingClientRect(),a.getBoundingClientRect(),o,i?.innerWidth??Number.POSITIVE_INFINITY);e.style.left=`${s.left}px`,e.style.top=`${s.top}px`,e.style.width=`${s.width}px`}var Pl=new WeakSet;function wb(e){Pl.has(e)||(Pl.add(e),e.addEventListener("keydown",t=>{if(t.key!=="Escape"||t.defaultPrevented)return;let n=[...e.querySelectorAll(".nc-ui-fx[data-nc-max]")],a=(n.find(i=>i.contains(e.activeElement))??n[n.length-1])?.querySelector("[data-nc-fx-max]");a instanceof HTMLElement&&(t.preventDefault(),a.click())}),e.defaultView?.addEventListener("resize",()=>{for(let t of e.querySelectorAll('.nc-ui-fx[data-nc-max="over"]'))t instanceof HTMLElement&&ts(t)}))}var rr=new WeakMap;function pu(e,t){let n=ag(e.ownerDocument);return n.dataset.ncFxLevel=t,n}function hu(e,t){let n=[...e.querySelectorAll("[data-nc-fx-level]")];if(!n.length)return;for(let i of n)Oe(i,t.meterHelp);let a=rr.get(e);a?a.set(t.meter):rr.set(e,sg(n,t.meter))}var sr=new WeakMap;function fu(e,t,n){let a=e.querySelector(":scope > .nc-comp-gauge");if(!a)return;let i=()=>{let l=n?n(e):null;return l?.type==="fx"?l:t},o={source:t.meter??null,threshold:()=>i().gauge?.threshold?.()??null,on:()=>i().on!==!1},s=sr.get(e);s?s.set(o):sr.set(e,fg(a,o))}function mu(e,t){(t.meter||rr.has(e))&&hu(e,t),sr.has(e)&&fu(e,t,null);let n=e.querySelector(".nc-ui-fx-name");n&&(n.textContent=t.title);let a=e.querySelector("[data-nc-fx-switch]");a&&a.setAttribute("aria-checked",t.on?"true":"false"),t.on===!1?e.dataset.ncDim="true":delete e.dataset.ncDim;let i=typeof t.onFold=="function"&&t.folded===!0;i?e.dataset.ncFolded="true":delete e.dataset.ncFolded,t.foldSlim===!0?e.dataset.ncFoldSlim="":delete e.dataset.ncFoldSlim;let o=e.querySelector("[data-nc-fx-hide]");o instanceof HTMLElement&&(du(o,i,t.title),Oe(o,t.foldHelp)),es(e,t);let s=e.querySelector(":scope > .nc-ui-fx-hd > [data-nc-fx-remove]");if(s instanceof HTMLElement){let c=t.removeLabel??`Remove ${t.title}`;s.hidden=i,s.setAttribute("aria-label",c),s.title=c}let l=e.querySelector(":scope > [data-nc-fx-fold]");if(l instanceof HTMLElement){let c=t.on===void 0?"":t.on?"On":"Off";l.hidden=!i,l.setAttribute("aria-label",`Expand ${t.title}${c?`, ${c.toLowerCase()}`:""}`),l.dataset.on=t.on===!0?"true":"false";let d=l.querySelector("[data-nc-fx-fold-state]");d&&(d.textContent=c,d.hidden=c==="");let u=l.querySelector("[data-nc-fx-fold-name]");u&&(u.textContent=t.title),Oe(l,t.foldHelp)}}function Oe(e,t){t?e.setAttribute("data-nc-help",t):e.removeAttribute("data-nc-help")}function zn(e){return e.replace(/["\\]/g,"\\$&")}function kb(e,t){for(let n of e.querySelectorAll("canvas")){if(!(n instanceof HTMLCanvasElement))continue;let a=t.find(i=>i.type==="canvas"&&i.id===n.dataset.ncId);a?.type==="canvas"&&_r(n,a)}for(let n of e.querySelectorAll(".nc-eq"))n instanceof HTMLElement&&Pn(n);for(let n of e.querySelectorAll('.nc-ui-fx[data-nc-max="over"]'))n instanceof HTMLElement&&ts(n);Sg(e)}var xb=It["toast-duration"];function $b({message:e,actionLabel:t}){return t?`${e}, ${t}`:String(e)}function Mb(e,t,n,a){let i=l=>({top:l,bottom:l+n}),o=l=>e.some(c=>c&&c.bottom>l.top&&c.top<l.bottom),s=i(t-a-n);return o(s)?o(i(a))?"bottom":"top":"bottom"}function Ab(e,t,n,a,i,o){let s=e.bottom+i,l=Math.max(o,Math.min(e.left,a-o-n.width));for(let c=!0,d=0;c&&d<8;d++){c=!1;for(let u of t)u&&u.bottom>s&&u.top<s+n.height&&u.right>l&&u.left<l+n.width&&(s=u.bottom+i,c=!0)}return{top:s,left:l}}var Ol="data-nc-ui-toast-live";function Eb(e,t){let n=t.querySelector(`[${Ol}]`);return n||(n=e.createElement("div"),n.setAttribute(Ol,""),n.setAttribute("aria-live","polite"),n.setAttribute("aria-atomic","true"),n.setAttribute("role","status"),n.className="nc-ui-toast-live",t.appendChild(n)),n}function Sb({message:e,actionLabel:t,onAction:n,duration:a=xb,onClose:i,avoid:o=[],anchor:s,host:l,document:c=globalThis.document}={}){l=l??c.body;let d=c.defaultView??globalThis,u=c.createElement("div");u.className="nc-ui-toast",u.setAttribute("data-state","enter");let p=c.createElement("span");p.className="nc-ui-toast-message",p.textContent=e,u.appendChild(p);let f=null;t&&(f=c.createElement("button"),f.type="button",f.className="nc-ui-toast-action",f.textContent=t,u.appendChild(f)),l.appendChild(u);let m="open",g=ee=>ee&&typeof ee.getBoundingClientRect=="function"?ee.getBoundingClientRect():null,b=g(u),h=b?.height||44,y=d.getComputedStyle?.(u),x=Number.parseFloat(y?.getPropertyValue(tn("toast-offset")))||16,w=Number.parseFloat(y?.getPropertyValue(tn("toast-anchor-gap")))||8,E=g(s),T=d.innerHeight??0,k=o.map(g).filter(Boolean),v=E&&E.bottom>0&&E.top<T?Ab(E,k,{width:b?.width||0,height:h},d.innerWidth??0,w,x):null;v&&v.top+h<=T?(u.setAttribute("data-placement","anchor"),u.style.top=`${v.top+(d.scrollY??0)}px`,u.style.left=`${v.left+(d.scrollX??0)}px`):u.setAttribute("data-placement",Mb(k,T,h,x));let $=d.requestAnimationFrame?.bind(d)??(ee=>setTimeout(ee,16));$(()=>$(()=>{m==="open"&&u.setAttribute("data-state","open")})),Eb(c,l).textContent=$b({message:e,actionLabel:t});let A,C,N=new Promise(ee=>{C=ee}),W=ee=>{clearTimeout(A),A=setTimeout(()=>Q("timeout"),ee)},R=a,j=Date.now(),O=()=>{m==="open"&&(clearTimeout(A),R=Math.max(0,R-(Date.now()-j)))},te=()=>{m==="open"&&(j=Date.now(),W(R))};u.addEventListener("pointerenter",O),u.addEventListener("pointerleave",te),u.addEventListener("focusin",O),u.addEventListener("focusout",te),f?.addEventListener("click",()=>{if(m==="open")try{n?.()}finally{Q("action")}}),Number.isFinite(a)&&W(a);function Q(ee="close"){if(m!=="open")return;m="closing",clearTimeout(A),u.setAttribute("data-state","closing"),i?.(ee);let V=d.getComputedStyle?.(u),Ft=V?Math.max(0,...String(V.transitionDuration||"").split(",").map(gn=>Number.parseFloat(gn)*(gn.trim().endsWith("ms")?1:1e3)||0)):0,mn=()=>{m!=="gone"&&(m="gone",u.remove(),C(ee))};u.addEventListener("transitionend",mn),setTimeout(mn,Ft+50)}return{el:u,close:Q,closed:N}}var bi="data-nc-help";function Tb(e,t,n,a=0,i=6,o=8){let s=e.top-i-t.height,l=s>=a+o?"above":"below",c=l==="above"?s:e.bottom+i,d=Math.max(o,Math.min(e.left,n-o-t.width));return{top:Math.round(c),left:Math.round(d),side:l}}var bo=new WeakMap;function Lb(e){let t=parseFloat(e.defaultView?.getComputedStyle(e.documentElement).getPropertyValue("--nc-host-top")??"");return Number.isFinite(t)?t:0}function Cb({document:e=globalThis.document,delay:t=1e3}={}){if(!e)return{uninstall(){},hide(){}};let n=bo.get(e);if(n)return n;let a=e.defaultView,i=null,o=null,s,l=!1,c,d=null,u=!1,p=0,f=()=>{clearTimeout(s),u&&!l&&(p=Date.now()+1500),u=!1,i&&(i.hidden=!0,delete i.dataset.pinned)},m=()=>{f(),clearTimeout(c),o=null,d=null,l=!1},g=(v,$)=>{clearTimeout(s),d=$;let A=Date.now()<p?Math.min(t,300):t;s=setTimeout(()=>{o===v&&v.isConnected&&!l&&y(v)&&(u=!0)},A)},b=v=>({x:Number(v.clientX)||0,y:Number(v.clientY)||0}),h=(v,$,A)=>!v||Math.hypot(v.x-$.x,v.y-$.y)>A,y=(v,$)=>{let A=$??v.getAttribute(bi);if(!A)return!1;i||(i=e.createElement("div"),i.className="nc-ui-help",i.setAttribute("role","tooltip"),i.dataset.testid="nc-help",i.style.position="fixed",i.style.pointerEvents="none",i.style.zIndex="6",e.body.appendChild(i)),i.textContent=A,i.hidden=!1,i.style.visibility="hidden",i.style.top="0px",i.style.left="0px";let C=v.getBoundingClientRect(),N=Tb(C,{width:i.offsetWidth,height:i.offsetHeight},a.innerWidth,Lb(e));return i.style.top=`${N.top}px`,i.style.left=`${N.left}px`,i.dataset.side=N.side,i.style.visibility="",!0},x=v=>{if(l||v.pointerType==="touch")return;let $=v.target&&v.target.closest?v.target.closest(`[${bi}]`):null;$!==o&&(m(),!(!$||v.buttons)&&(o=$,g($,b(v))))},w=v=>{if(l||v.pointerType==="touch"||!o)return;if(v.buttons){f(),d=null;return}let $=b(v);u?h(d,$,8)&&(f(),g(o,$)):h(d,$,4)&&g(o,$)},E=v=>{!l&&!v.relatedTarget&&m()},T=v=>{(l||v.key==="Escape")&&m()};e.addEventListener("pointerover",x),e.addEventListener("pointermove",w,{passive:!0}),e.addEventListener("pointerout",E),e.addEventListener("pointerdown",m,!0),e.addEventListener("keydown",T),a.addEventListener("scroll",m,!0),a.addEventListener("blur",m);let k={hide:m,pin(v,$,{ms:A=0}={}){return m(),!v||!v.isConnected||!y(v,$)?!1:(l=!0,i.dataset.pinned="",A>0&&(c=setTimeout(m,A)),!0)},uninstall(){m(),e.removeEventListener("pointerover",x),e.removeEventListener("pointermove",w),e.removeEventListener("pointerout",E),e.removeEventListener("pointerdown",m,!0),e.removeEventListener("keydown",T),a.removeEventListener("scroll",m,!0),a.removeEventListener("blur",m),i?.remove(),i=null,bo.delete(e)}};return bo.set(e,k),k}var Fb="(max-width: 768px)",Nb='<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M2 3.25h12v1.5H2zM2 7.25h12v1.5H2zM2 11.25h12v1.5H2z"/></svg>',zb='button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',Db=0;function qb({panel:e,button:t,label:n="Menu",media:a=Fb}){let i=e.ownerDocument,o=i.defaultView??globalThis;e.classList.add("nc-page-menu"),e.id||(e.id=`nc-page-menu-${++Db}`);let s=t??i.createElement("button");t||(s.type="button",s.innerHTML=Nb),s.classList.add("nc-page-menu-btn"),s.setAttribute("aria-label",n),s.setAttribute("aria-expanded","false"),s.setAttribute("aria-controls",e.id);let l=()=>e.hasAttribute("data-nc-open");function c(){l()||(e.setAttribute("data-nc-open",""),s.setAttribute("aria-expanded","true"),i.addEventListener("keydown",u,!0),i.addEventListener("pointerdown",p,!0),[...e.querySelectorAll(zb)].find(h=>!h.hidden&&h.getClientRects?.().length!==0)?.focus?.({preventScroll:!0}))}function d({focus:h}={}){if(!l())return;let y=e.contains(i.activeElement);e.removeAttribute("data-nc-open"),s.setAttribute("aria-expanded","false"),i.removeEventListener("keydown",u,!0),i.removeEventListener("pointerdown",p,!0),(h??y)&&s.focus?.({preventScroll:!0})}function u(h){h.key==="Escape"&&(h.preventDefault(),h.stopPropagation(),d({focus:!0}))}function p(h){let y=h.target;y instanceof o.Node&&(e.contains(y)||s.contains(y))||d({focus:!1})}let f=()=>l()?d({focus:!0}):c(),m=h=>{let y=h.target,x=y instanceof o.Element?y.closest("button"):null;!x||!e.contains(x)||x.closest("[data-nc-menu-stay]")||d({focus:!0})};s.addEventListener("click",f),e.addEventListener("click",m);let g=o.matchMedia?.(a),b=()=>{g?.matches||d({focus:!1})};return g?.addEventListener?.("change",b),{button:s,panel:e,open:c,close:d,isOpen:l,destroy(){d({focus:!1}),s.removeEventListener("click",f),e.removeEventListener("click",m),g?.removeEventListener?.("change",b)}}}var ns="netcomposer.rhythm.hidden.v1",bt=new WeakMap;function yo(){try{return globalThis.localStorage??null}catch{return null}}function gu(e,t=ns){try{let n=JSON.parse(e?.getItem(t)??"[]");return new Set(Array.isArray(n)?n.filter(a=>typeof a=="string"):[])}catch{return new Set}}function _l(e,t,n,a=ns){let i=gu(e,a);n?i.add(t):i.delete(t);try{e?.setItem(a,JSON.stringify([...i]))}catch{}}function as(e){let t=[...e.controls??[],...(e.sections??[]).flatMap(i=>i.controls)],n=[],a=i=>{if(n.push(i),i.type==="group")for(let o of i.controls)a(o);i.type==="fx"&&n.push(...i.controls,...i.more??[]),i.type==="strip"&&(n.push(...(i.sends??[]).map(o=>({...o,type:"knob",compact:!0}))),i.pan&&n.push(Zr(i)),i.trim&&n.push(Jr(i)))};for(let i of t)a(i);return n}function bu(e,t){if(!(!e||!t))return as(e).find(n=>n.id===t)}function Bb(e){return`${`${e.layout??""}:${(e.sections??[]).map(t=>`${t.id}${t.panel?":panel":""}${t.area?`@${t.area}`:""}`).join(",")}`}#${as(e).map(t=>t.type==="stepGrid"?`stepGrid:${t.id}:${t.rows.map(n=>`${n.id}/${n.steps.length}`).join(",")}${t.onMute?":m":""}${t.onSolo?":s":""}`:t.type==="moves"?`moves:${t.id}:${t.groups.map(n=>`${n.id}=${n.moves.map(a=>a.id).join("+")}`).join(",")}`:t.type==="padGrid"?`padGrid:${t.id}:${t.pads.length}:${t.columns??2}`:t.type==="slotRow"?`slotRow:${t.id}:${t.slots.length}${t.onSparkle?":spark":""}`:t.type==="button"?`button:${t.id}${t.onSparkle?":spark":""}`:t.type==="select"?`select:${t.id}:${t.options.map(n=>`${n.group?`${n.group}/`:""}${n.value}${n.disabled?"!":""}`).join(",")}`:t.type==="strip"?`strip:${t.id}:${t.channels??1}:${t.master?"master":""}:${t.onMute?"m":""}${t.onSolo?"s":""}${t.onRemove?"x":""}${t.onHacks?"h":""}${t.onFold?"f":""}${t.pan?`p=${t.pan.id}`:""}${t.trim?`t=${t.trim.id}`:""}:${(t.sends??[]).map(n=>n.id).join(",")}:${(t.ticks??[]).map(n=>`${n.label}@${n.value}`).join(",")}`:t.type==="group"?`group:${t.id}:${t.controls.map(n=>n.id).join(",")}`:t.type==="fx"?`fx:${t.id}:${t.depth}:${t.on===void 0?"":"sw"}${t.onFold?":fold":""}${t.onRemove?":x":""}:${t.controls.map(n=>n.id).join(",")}/${(t.more??[]).map(n=>n.id).join(",")}`:`${t.type}:${t.id}`).join("|")}`}function Rb(e,t){if(!t.title)return;if(!t.panel){let o=document.createElement("h3");o.className="nc-ui-fx-name",o.textContent=t.title,e.append(o);return}let n=document.createElement("div");n.className="nc-panel-hd";let a=document.createElement("h3");a.className="nc-panel-title",a.textContent=t.title;let i=document.createElement("span");i.className="nc-panel-subject",i.dataset.ncPanelSubject="",n.append(a,i),e.append(n),yu(e,t)}function yu(e,t){if(!t.panel)return;let n=[...e.children].find(o=>o.classList.contains("nc-panel-hd")),a=n?.querySelector(".nc-panel-title"),i=n?.querySelector(".nc-panel-subject");a&&(a.textContent=t.title??""),i&&(i.textContent=t.subject??""),t.lane?e.dataset.ncLane=String(t.lane):delete e.dataset.ncLane}function Ib(e){let t=e.closest?.(".nc-module");if(!(t instanceof HTMLElement))return;let n=bt.get(t),a=e.getAttribute?.("data-nc-id")??e.closest?.("[data-nc-id]")?.getAttribute("data-nc-id");return bu(n,a)}function Pb(e,t,n){let a=t.sections??[{id:"main",controls:t.controls??[]}],i=Bb(t);if(e.dataset.ncSignature===i){for(let o of a){let s=e.querySelector(`[data-nc-section="${Hl(o.id)}"]`);s&&yu(s,o);for(let l of o.controls){let c=e.querySelector(`[data-nc-id="${Hl(l.id)}"]`);c instanceof Element&&tt(c,l)}s instanceof HTMLElement&&lr(s,o,n)}return}e.dataset.ncSignature=i,e.replaceChildren(),t.layout==="console"?e.dataset.ncLayout="console":delete e.dataset.ncLayout;for(let o of a){let s=document.createElement("div");s.className="nc-section",s.dataset.ncSection=o.id,o.inset&&(s.dataset.ncInset="true"),o.area&&(s.dataset.ncArea=o.area),o.label&&(s.setAttribute("role","group"),s.setAttribute("aria-label",o.label)),o.panel&&(s.dataset.ncPanel="true",s.setAttribute("role","region"),o.title&&s.setAttribute("aria-label",o.title)),Rb(s,o);let l=o.panel?document.createElement("div"):s;o.panel&&(l.className="nc-panel-body",s.append(l));for(let c of o.controls)l.append(on(c,Ib));e.append(s),lr(s,o,n)}}function vu(e,t,n){let a=t>0?Math.max(1,Math.ceil(e/t)):1,i=Number.isFinite(n)?Math.trunc(n):0;return{pages:a,page:Math.min(a-1,Math.max(0,i))}}var Ob="(max-width: 768px)",wu=new WeakMap;function jl(e){let t=document.createElement("button");t.type="button",t.className="nc-fx-page-btn",t.dataset.ncFxPage=e;let n=e==="prev"?"Previous effects page":"Next effects page";t.setAttribute("aria-label",n),t.title=e==="prev"?"Previous page":"Next page";let a=document.createElement("span");return a.className="nc-fx-page-icon",a.setAttribute("aria-hidden","true"),t.append(a),t}function _b(e,t){let n=[...e.children].find(d=>d.classList.contains("nc-fx-pager"));if(n)return n;let a=document.createElement("div");a.className="nc-fx-pager",a.dataset.ncFxPager="",a.setAttribute("role","group"),a.setAttribute("aria-label","Effects pages");let i=jl("prev"),o=jl("next"),s=document.createElement("span");s.className="nc-fx-page-count",s.dataset.ncFxPageCount="",s.setAttribute("aria-hidden","true");let l=document.createElement("span");l.className="nc-ui-toast-live",l.dataset.ncFxPageLive="",l.setAttribute("aria-live","polite"),a.append(i,s,o,l);let c=(d,u)=>{let p=wu.get(e);if(!p||u.getAttribute("aria-disabled")==="true")return;let f=e.querySelectorAll(":scope > .nc-ui-fx").length,{page:m}=vu(f,p.pageSize,(t.pages.get(p.id)??0)+d);t.pages.set(p.id,m),p.onPage?.(m),lr(e,{...p,page:m},t),u.getAttribute("aria-disabled")==="true"&&e.ownerDocument.activeElement===u&&(u===i?o:i).focus(),t.redraw()};return i.addEventListener("click",()=>c(-1,i)),o.addEventListener("click",()=>c(1,o)),e.prepend(a),a}function lr(e,t,n){wu.set(e,t);let a=[...e.querySelectorAll(":scope > .nc-ui-fx")],i=t.pageSize??0,{pages:o,page:s}=vu(a.length,i,t.page??n.pages.get(t.id)??0);if(i>0&&n.pages.set(t.id,s),o<=1){for(let h of[...e.children])h.classList.contains("nc-fx-pager")&&h.remove();delete e.dataset.ncPaged;for(let h of a)delete h.dataset.ncOffPage;return}e.dataset.ncPaged="";let l=e.ownerDocument.defaultView?.matchMedia?.(Ob).matches===!0,c=e.closest(".nc-module");a.forEach((h,y)=>{let x=Math.floor(y/i)!==s;if(x?h.dataset.ncOffPage="":delete h.dataset.ncOffPage,x&&!l){let w=c instanceof HTMLElement?bt.get(c):void 0;bb(h,bu(w,h.dataset.ncId))}});let d=_b(e,n),u=d.querySelector('[data-nc-fx-page="prev"]'),p=d.querySelector('[data-nc-fx-page="next"]');u.setAttribute("aria-disabled",s===0?"true":"false"),p.setAttribute("aria-disabled",s===o-1?"true":"false");let f=d.querySelector("[data-nc-fx-page-count]"),m=`${s+1} / ${o}`;f.textContent!==m&&(f.textContent=m);let g=d.querySelector("[data-nc-fx-page-live]"),b=`Effects page ${s+1} of ${o}`;g.textContent!==b&&(g.textContent=b)}function Hl(e){return e.replace(/["\\]/g,"\\$&")}function jb(e,t=ns){fd();let n=document.createElement("section");n.className="nc nc-module",n.dataset.ncModule=e.id,n.dataset.ncOpen="true",n.dataset.ncPlace="adjacent",n.dataset.ncShade="1",e.lead&&(n.dataset.ncLead=""),e.compact&&(n.dataset.ncCompact="");let a=gu(yo(),t).has(e.id),i=document.createElement("header");i.className="nc-module-hd",i.dataset.ncRow="";let o=document.createElement("h2");o.className="nc-title",o.id=`${e.id}-title`;let s=document.createElement("span");s.className="nc-module-end";let l=document.createElement("button");l.type="button",l.className="nc-hide",l.dataset.ncHide="";let c=document.createElement("span");c.className="nc-index",c.dataset.ncIndex="";let d=Ir({labelledBy:o.id,onChange:x=>(bt.get(n)??e).onToggle?.(x)});d.el.dataset.ncModuleSwitch="",s.append(d.el,l,c);let u=document.createElement("span");u.className="nc-snap-msg",u.dataset.ncStatus="",i.append(o,u,s);let p=document.createElement("div");p.className="nc-module-body",p.id=`${e.id}-body`;let f=document.createElement("button");f.type="button",f.className="nc-slim";let m=document.createElement("span");m.className="nc-slim-lines",f.append(m);let g=document.createElement("i");g.className="nc-token-probe",g.dataset.ncProbe="",n.append(g,i,p,f),n.setAttribute("aria-labelledby",o.id);let b=x=>{let w=bt.get(n)??e;n.dataset.ncOpen=x?"false":"true",p.hidden=x,f.hidden=!x,l.textContent=x?"+":"−",l.setAttribute("aria-expanded",x?"false":"true"),l.setAttribute("aria-controls",p.id),l.setAttribute("aria-label",`${x?"Show":"Hide"} ${w.title}`),l.title=x?"Show":"Hide",x?n.dataset.ncSlim="":delete n.dataset.ncSlim};l.addEventListener("click",()=>{let x=n.dataset.ncOpen==="true";_l(yo(),(bt.get(n)??e).id,x,t),b(x),cr(n.parentElement)}),f.addEventListener("click",()=>{_l(yo(),(bt.get(n)??e).id,!1,t),b(!1),cr(n.parentElement)});let h={pages:new Map,redraw:()=>y.redraw()},y={el:n,update(x){bt.set(n,x),x.compact?n.dataset.ncCompact="":delete n.dataset.ncCompact,o.textContent=x.title,u.textContent=x.status??"",x.status!==void 0?u.setAttribute("aria-live","polite"):u.removeAttribute("aria-live"),m.textContent=x.summary??x.title,d.el.hidden=x.on===void 0,d.set(x.on===!0),x.on===!1?p.dataset.ncDim="true":delete p.dataset.ncDim,f.setAttribute("aria-label",`Show ${x.title}`),Pb(p,x,h),b(p.hidden),y.redraw()},redraw(){let x=bt.get(n);x&&kb(n,as(x))}};return bt.set(n,e),b(a),y.update(e),typeof ResizeObserver<"u"&&new ResizeObserver(()=>y.redraw()).observe(n),ld(()=>y.redraw(),n.ownerDocument),y}function Hb(e,t,n="adjacent"){fd(e.ownerDocument),e.classList.add("nc-stack"),e.dataset.ncLayout=n==="stack"?"stack":"adjacent",e.replaceChildren();let a=n==="stack"?"stack":"adjacent";t.forEach((i,o)=>{let s=o%4+1;i.el.dataset.ncShade=String(s),i.el.dataset.ncPlace=a;let l=i.el.querySelector("[data-nc-index]");l&&(l.textContent=String(s).padStart(2,"0")),e.append(i.el),i.redraw()}),cr(e)}function cr(e){if(!(e instanceof HTMLElement))return;if(e.dataset.ncLayout!=="adjacent"){e.style.removeProperty("--astrid-cols"),delete e.dataset.ncStackLast;return}let t=[...e.children].filter(o=>o instanceof HTMLElement&&o.classList.contains("nc-module")),n=t.some(o=>o.hasAttribute("data-nc-lead")),a=t.map(o=>o.hasAttribute("data-nc-slim")?r("module-slim-column"):n?o.hasAttribute("data-nc-lead")?"minmax(0, var(--astrid-lead-fr, 30fr))":"minmax(0, var(--astrid-rest-fr, 23.333fr))":"minmax(0, 1fr)");e.style.setProperty("--astrid-cols",a.join(" "));let i=t.filter(o=>!o.hasAttribute("data-nc-slim"));n&&t.length===4&&i.length===4?e.dataset.ncStackLast="true":delete e.dataset.ncStackLast}const la=-48,Wl=24,Wb=-1,dr=32,Ub=250,Vb=1200,Gb=.2,ku=1.5,Kb=[-48,-24,-12,0],ur="−",Ul=e=>e>0?20*Math.log10(e):-1/0;function ha(e){return e>la?e>=0?1:(e-la)/-la:0}function xu(e){return e>0?e>=Wl?1:e/Wl:0}function pr(e,t=!1){if(t)return`${e>.05?ur:""}${Math.abs(e).toFixed(1)} dB`;if(!(e>la))return"—";const n=Math.round(e*10)/10;return`${n<0?ur:n>0?"+":""}${Math.abs(n).toFixed(1)}`}function Ke(e,t,n){const a=e.createElement("span");return a.className=t,n!==void 0&&(a.textContent=n),a}function Yb(e=globalThis.document){Qb(e);const t=e.createElement("div");t.className="nc-comp-gauge",t.setAttribute("aria-hidden","true");for(const[a,i]of[["in","In"],["gr","GR"],["out","Out"]]){t.append(Ke(e,"nc-comp-gauge-label",i));const o=Ke(e,"nc-comp-gauge-bar");o.dataset.ncGauge=a,o.append(Ke(e,"nc-comp-gauge-fill"),Ke(e,"nc-comp-gauge-peak")),a!=="gr"&&o.append(Ke(e,"nc-comp-gauge-hot")),a==="in"&&o.append(Ke(e,"nc-comp-gauge-th")),t.append(o,Ke(e,"nc-comp-gauge-val",a==="gr"?pr(0,!0):pr(-1/0)))}const n=Ke(e,"nc-comp-gauge-ticks");for(const a of Kb){const i=Ke(e,"",a===0?"0":`${ur}${-a}`);i.style.left=`${ha(a)*100}%`,n.append(i)}return t.append(Ke(e,""),n,Ke(e,"")),t}const Xb=`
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
`;function Qb(e){if(!e?.head||e.head.querySelector("style[data-nc-comp-gauge]"))return;const t=e.createElement("style");t.dataset.ncCompGauge="",t.textContent=Xb,e.head.append(t)}const yi=new WeakMap,Vl=new WeakMap;function Gl(e,t,n){const a=e.ownerDocument?.defaultView;if(typeof a?.getComputedStyle!="function")return n;const i=String(a.getComputedStyle(e).getPropertyValue(`--nc-ui-${t}`)??"").trim(),o=Number.parseFloat(i);return Number.isFinite(o)?i.endsWith("ms")?o/1e3:o:n}const vi=e=>e.doc.defaultView?.performance?.now()??Date.now();function Zb(e){let t=Vl.get(e);if(t)return t;const n=e.defaultView;t={doc:e,recs:new Set,io:null,raf:0,timer:0,last:0,loud:0,idle:!1};const a=n?.IntersectionObserver;return a&&(t.io=new a(i=>{for(const o of i){const s=yi.get(o.target);s&&(s.seen=o.isIntersecting,wi(s))}ki(t)})),e.addEventListener("visibilitychange",()=>{for(const i of t.recs)wi(i);ki(t)}),Vl.set(e,t),t}function wi(e){const t=e.loop.io?e.seen&&e.el.isConnected:e.el.isConnected,n=!e.dead&&!!e.source&&t&&e.loop.doc.visibilityState!=="hidden";if(n&&!e.open){const a=typeof e.source.open=="function"?e.source.open():!0;e.open=a!==!1,e.open&&(e.loop.loud=vi(e.loop))}else!n&&e.open&&(e.open=!1,e.source?.close?.(),fr(e))}function ki(e){let t=!1;for(const n of e.recs)n.open&&(t=!0);if(!t)return $u(e);e.idle&&e.timer&&(e.doc.defaultView?.clearTimeout(e.timer),e.timer=0,e.idle=!1,e.loud=vi(e)),!e.raf&&!e.timer&&hr(e,!1)}function hr(e,t){const n=e.doc.defaultView;n&&(t?e.timer=n.setTimeout(()=>(e.timer=0,vo(e,vi(e))),Ub):typeof n.requestAnimationFrame=="function"?e.raf=n.requestAnimationFrame(a=>(e.raf=0,vo(e,a))):e.timer=n.setTimeout(()=>(e.timer=0,vo(e,vi(e))),dr))}function $u(e){const t=e.doc.defaultView;e.raf&&t?.cancelAnimationFrame?.(e.raf),e.timer&&t?.clearTimeout(e.timer),e.raf=0,e.timer=0,e.idle=!1,e.last=0}function vo(e,t){if(e.last&&!e.idle&&t-e.last<dr-4)return hr(e,!1);const n=e.last?Math.min(.25,(t-e.last)/1e3):dr/1e3;e.last=t;let a=!1,i=!1;for(const o of e.recs){if(!o.el.isConnected){o.placed&&Mu(o);continue}o.placed=!0,o.open&&(a=!0,Jb(o,n,t)&&(e.loud=t),o.disp.some(s=>s>0)&&(i=!0))}if(!a)return $u(e);e.idle=t-e.loud>Vb&&!i,hr(e,e.idle)}function Jb(e,t,n){e.fall<0&&(e.fall=Gl(e.el,"motion-meter-fall",Gb),e.hold=Gl(e.el,"motion-meter-hold",ku));let a=null;try{a=e.source.read()}catch{a=null}const i=e.on();!i&&e.wasOn&&(e.disp[1]=e.disp[2]=0,e.peakDb[1]=0,e.peakDb[2]=-1/0),e.wasOn=i;const o=Ul(Number(a?.in)||0),s=i?Ul(Number(a?.out)||0):-1/0,l=i?Math.max(0,Number(a?.gr)||0):0,c=[ha(o),xu(l),ha(s)],d=[o,l,s],u=e.fall>0?Math.exp(-t/e.fall):0;for(let p=0;p<3;p++){const f=c[p];e.disp[p]=f>=e.disp[p]?f:f+(e.disp[p]-f)*u,e.disp[p]<.001&&(e.disp[p]=0);const m=d[p]>=e.peakDb[p];(m||n-e.peakAt[p]>e.hold*1e3)&&(m?(e.peakDb[p]=d[p],e.peakAt[p]=n):e.peakDb[p]=Math.max(p===1?l:d[p],e.peakDb[p]-t*20))}return is(e,i),o>la||l>0}function is(e,t){const n=e.el.querySelectorAll(":scope > .nc-comp-gauge-bar"),a=e.el.querySelectorAll(":scope > .nc-comp-gauge-val"),i=t?"false":"true";e.el.dataset.ncOff!==i&&(e.el.dataset.ncOff=i);for(let c=0;c<3;c++){const d=n[c];if(!d)continue;const u=c===1,p=Math.round(e.disp[c]*1e3)/1e3,f=u?xu(e.peakDb[c]):ha(e.peakDb[c]),m=!u&&e.peakDb[c]>=Wb?"true":"false",g=`${p}|${Math.round(f*1e3)}|${m}`;if(e.shown[c]!==g){e.shown[c]=g;const h=d.children[0],y=d.children[1];h.style.transform=`scaleX(${p})`,y.style.left=u?`${(1-f)*100}%`:`${f*100}%`,y.hidden=f<=0,d.dataset.hot=m}const b=pr(e.peakDb[c],u);a[c]&&a[c].textContent!==b&&(a[c].textContent=b)}const o=e.el.querySelector(".nc-comp-gauge-th"),s=e.threshold(),l=typeof s=="number"&&Number.isFinite(s)?`${ha(s)*100}%`:"";o&&o.style.left!==l&&(o.style.left=l,o.hidden=!l)}function fr(e){e.disp=[0,0,0],e.peakDb=[-1/0,0,-1/0],e.peakAt=[0,0,0],e.shown=["","",""],is(e,e.on())}function Mu(e){e.open&&(e.open=!1,e.source?.close?.()),e.dead=!0,e.loop.recs.delete(e),e.loop.io?.unobserve(e.el),yi.get(e.el)===e&&yi.delete(e.el)}function e0(e,t){const n=e.ownerDocument??globalThis.document,a=Zb(n),i={el:e,loop:a,open:!1,dead:!1,seen:!1,placed:!1,source:t?.source??null,threshold:t?.threshold??(()=>null),on:t?.on??(()=>!0),wasOn:!0,disp:[0,0,0],peakDb:[-1/0,0,-1/0],peakAt:[0,0,0],shown:["","",""],fall:-1,hold:ku};if(yi.set(e,i),a.recs.add(i),a.io?.observe(e),fr(i),!a.io){const o=n.defaultView,s=()=>{wi(i),ki(a)};typeof o?.requestAnimationFrame=="function"?o.requestAnimationFrame(s):setTimeout(s,0)}return{set(o){if(i.dead)return;i.threshold=o?.threshold??i.threshold,i.on=o?.on??i.on;const s=o?.source??null;s!==i.source&&(i.open&&(i.open=!1,i.source?.close?.()),i.source=s,fr(i)),is(i,i.on()),wi(i),ki(a)},destroy(){Mu(i)}}}const Kl=new WeakMap;function t0(e,t){if(!e)return null;let n=Kl.get(e);if(!n||!n.el.isConnected||n.el.parentElement!==e){n?.binding.destroy();const a=Yb(e.ownerDocument);t?.help&&(a.dataset.ncHelp=t.help);const i=t?.after??e.querySelector(":scope > .nc-ui-fx-hd");i&&i.parentElement===e?i.after(a):e.prepend(a),n={el:a,binding:e0(a,t)},Kl.set(e,n)}else n.binding.set(t);return t?.color&&n.el.style.setProperty("--nc-gauge-gr",t.color),n.el}function n0(e,t,n,a){const i=Math.min(n,e.length);for(let o=Math.max(0,t);o<i;o++)if(Math.abs(e[o]??0)>=a)return o;return-1}function a0(e,t,n,a=.35){let i=0;for(let l=0;l<e.length;l++)i=Math.max(i,Math.abs(e[l]??0));if(i<.01)return null;const o=[];for(const l of t){const c=n0(e,l,l+n,i*a);c>=0&&o.push(c-l)}if(o.length*2<t.length||o.length===0)return null;o.sort((l,c)=>l-c);const s=Math.floor(o.length/2);return o.length%2?o[s]??0:((o[s-1]??0)+(o[s]??0))/2}const i0="/lucy/assets/capture-processor-WFb8p4vo.js",Y=4,Qa=[1,2,4,8],mr=64;function xi(e){return Math.ceil(e/Y-1e-6)*Y+0}function o0(e,t,n=0){let a=xi(e);return a-e<n&&(a+=Y),{startBeat:a,endBeat:a+t*Y}}function r0(e,t,n,a){const i=Math.round((e+n)*a);return{startFrame:i,endFrame:i+Math.round((t-e)*a)}}function ct(e){return 60/e}function s0(e,t,n){const a=o=>Math.round(o*4*ct(n)*t),i=Qa.find(o=>a(o)>=e)??Qa[Qa.length-1];return{bars:i,frames:a(i),trimmed:e>a(i)}}function l0(e,t,n=0){const a=e.currentTime;let i=null;try{i=typeof e.getOutputTimestamp=="function"?e.getOutputTimestamp():null}catch{i=null}if(i&&typeof i.contextTime=="number"&&typeof i.performanceTime=="number"){if(!(i.contextTime>0)||!(i.performanceTime>0))return Number.NEGATIVE_INFINITY;const s=i.contextTime+Math.max(0,t-(n+i.performanceTime))/1e3;if(Number.isFinite(s))return Math.min(a,s)}const o=(e.baseLatency??0)+(e.outputLatency??0);return a-(Number.isFinite(o)&&o>0?o:0)}const c0=[0,4,8],d0=["sound","visual","both"],Au=4,Eu="both";function u0(e){return c0.includes(e)?e:Au}function p0(e){return d0.includes(e)?e:Eu}const h0=e=>e!=="visual",os=e=>e!=="sound",f0=1;function Su(e,t,n,a=0,i=f0){if(t){const s=Math.max(0,Math.floor(e/Y)*Y);if(e-s<=i){const l=s+Math.ceil(n/Y)*Y;return{countBeat:l-n,startBeat:l}}}const o=Math.max(0,xi(e+a+n));return{countBeat:o-n,startBeat:o}}function m0(e,t,n){if(e>=n)return null;const a=n-t,i=Math.max(0,Math.floor(e-t+1e-6));return Math.max(1,a-i)}const Za=.03;function g0(e,t,n,a=Number.NEGATIVE_INFINITY,i=n(t)){const o=[],s=t-e;for(let l=0;l<s;l++){const c=e+l,d=n(c);d<a||d+Za>i||o.push({time:d,accent:c%Y===0,n:s-l})}return o}function b0(e,t){return t===null?e:`${t} · ${e}`}const An=["eq","compressor"],y0={eq:{},compressor:{threshold_db:-18,ratio:40,makeup_db:3}};function rs(e){if(e!==void 0){const n=oa(e,An.length);if(n.chain.length===An.length&&n.chain.every((a,i)=>a.type===An[i]))return n}return{v:2,chain:An.flatMap(n=>{const a=Br(n);return a?[{...a,bypass:!0,dials:{...a.dials,...y0[n]}}]:[]})}}const rt={"page:title":"LUCY records a few bars from your mic, or the Studio's Master, and loops them in time with the clock. The number is this copy's, when the Studio holds more than one.",master:"LUCY's output level: the loop and the monitored mic together. Lower is quieter; 0% is silent.","action:save":"Downloads the selected take's region (between its markers) as a WAV file you can open in any audio app.","action:load":"Brings in audio files as takes, up to 8 at once, or drop them here. Each is kept whole up to 64 bars and loops whole bars, at a tempo in its name (Groove_96) if it has one.","action:load file":"Brings in WAV, AIFF, FLAC, MP3, M4A, AAC, OGG or WebM files as takes, up to 8 at once, each kept whole up to 64 bars. Or drop them anywhere on the page.","action:panic":"Stops it all at once: cancels a take, stops the loop, turns Monitor off and clears effect tails. Play brings the loop back.","module:transport":"Play the loop, record a take and choose how many bars it lasts.","module:input":"What Record records: an input (your mic, an audio interface or a virtual cable, with its level, monitor and timing correction), a tab's or the computer's sound, or in the Studio its Master.","module:takes":"Everything you have recorded or loaded, kept in this browser, newest first. The outlined take is the one that loops.","module:hacks":"Effects on everything LUCY plays, the takes and the monitored mic: EQ, then Compressor. Both start off.",play:"Starts or stops the selected take's region looping in time. In the Studio, Stop sits LUCY out while the others play on, and Play brings it back on the next bar.",arm:"Records the chosen bars from the next bar line: the mic at once, the Master once the music plays. While Lupa jams: Record voice pass, its next loop as a pass.",mic:"The mic threshold: how loud the mic must get for a voice pass to be kept.","mic-threshold":"How loud the mic must get for a voice pass to be kept (default −45 dB): the mark on the meter. A loop quieter than this the whole way leaves nothing.","mic-meter":"What the mic hears now: past the mark it turns purple, loud enough for a voice pass. Drag the mark to change the threshold.","mic-mark":"The mic threshold. Drag it left if your voice doesn't reach it.",bars:"How many bars Record captures: 1, 2, 4 or 8. The new take loops at that length.","record-from":"Input: your mic, interface or a virtual cable (BlackHole); Computer audio: a tab's or the computer's sound; Master: the whole Studio mix, inside the page.","capture-label":"What Computer audio records: a browser tab's sound, or the whole computer's (another app or DAW).","input-device":"Which input LUCY records from, chosen here (your Mac's own setting is left alone; each LUCY remembers its own). Unplugged, it falls back to the default and says so.",share:"Opens the browser's picker: a tab with Also share tab audio, or Entire screen with Also share system audio for another app. Only the sound is kept.","share-how-app":"For another app or DAW, choose Entire screen in the picker: the whole computer's sound needs Chrome 141+ on macOS 14.2+.","share-how-tick":"In the picker, turn on Also share tab audio (a tab) or Also share system audio (the screen), or no sound comes.","share-how":"A tab's sound works in Chrome; the whole computer's sound needs Chrome 141+ on macOS 14.2+. Safari can't share sound.","computer-source":"What is being shared now: a tab, a window or the entire screen.","stop-sharing":"Stops sharing (the browser's own Stop sharing bar does the same). A take recording from it is cancelled.","rights-note":"Nobody here knows who owns a tab's or another app's sound, so takes from it are marked Unknown rights, and so is a Sampler pad they're sent to.","count-in":"Counts 4 or 8 beats before a take starts, mic or Master, so you come in on time. Off starts on the next bar line.",click:"The Studio's metronome while a take records, so you play to the beat. It never reaches the take.","count-in-label":"Counts 4 or 8 beats before a take starts, mic or Master, so you come in on time. Off starts on the next bar line.","cue-label":"How the count-in reaches you: a click on each beat, the number in big type here and over every Studio tab, or both.","click-label":"The Studio's metronome while a take records, so you play to the beat. It never reaches the take.",cue:"How the count-in reaches you: a click on each beat, the number in big type here and over every Studio tab, or both.",source:"The input LUCY records from: mono or stereo, and its sample rate (how many times a second it is measured).",allow:"Asks the browser for the microphone. LUCY needs it to record and to calibrate, and to show your inputs by name.","inputs-after":"The browser shows your inputs' names (mic, interface, BlackHole) only once the mic is allowed: then an Input menu appears here.",meter:"How loud your input is right now. Keep it below the top so takes don't distort.",monitor:"Lets you hear your input through LUCY as you play. Use headphones: on speakers it can feed back, and LUCY turns it off if it does.","input-more":"On a phone, timing correction folds away (round trip, Calibrate, Nudge): set it once. Tap to show or hide it.",count:"On a phone, the count-in, how it reaches you, and the click fold away. Tap to show or hide them.","hacks-cards":"On a phone, LUCY's effects fold away: the line says which are on. Tap to show the EQ and Compressor.","timing-label":"Allows for the delay between sound leaving and coming back in, so what you play on the beat lands on the beat.",roundtrip:"The delay from LUCY's output back to its input; takes are shifted by it. Until you Calibrate it is the browser's estimate.",calibrate:"Plays four clicks and listens for them to measure the round trip. Use speakers, not headphones, and keep quiet for two seconds.",nudge:"Fine-tunes the timing by up to 10 ms either way, on top of the round trip. Raise it if takes sound late, lower it if they sound early.","takes:empty":"Drop audio files here, or click to choose them. Takes you record or load appear here as cards, newest first.","take:card":"One take: click it to make it the one Record and Play act on. The outlined card is the selected one.","take:name":"The take's name. Double-click to rename it: Enter saves, Escape cancels.","take:region":"The part that plays, as bar.beat from Start to End, its length in bars and beats, and in seconds.","take:wave":"The take's sound with its bar lines and beats; outside the markers it is skipped. Click it to open the take large and edit it.","editor:start":"Where the take starts playing. Drag it (⌘ or Ctrl places it freely) or use the arrow keys; Shift moves a bar.","editor:end":"Where the take stops. Drag it (⌘ or Ctrl places it freely) or use the arrow keys; Shift moves a bar.","editor:overview":"The whole take. The frame is what the stage shows: drag it, or click to jump there.","editor:snap":"What Start and End snap to as you drag them: a zero crossing, or a bar, beat, eighth or sixteenth at the take's tempo. Zero makes loops join without a click.","editor:snippets":"Ten saved Start–End pairs to try before you send one. Click a number to jump there: while playing, it switches at the loop's end.","editor:snippet":"Click: Start and End jump here (again: at once); keys 1 to 0 do the same. Shift-click saves Start–End over it; Option-click clears it.","editor:snip-add":"Saves Start and End in the first free slot. Nothing is overwritten.","editor:normalize":"On, the take plays at LUCY's level standard; off, as it was recorded. The file is never changed.","editor:timing":"Plays the take a millisecond earlier or later (ten with Shift), to line it up with the music. The file is never changed.","editor:reset":"The whole take plays again: Start at its beginning, End at its end.","editor:undo":"Puts the last Start or End move back (⌘Z or Ctrl+Z). Each take remembers its last 50 moves until you reload.","editor:redo":"Puts the move you undid forward again (⇧⌘Z or Ctrl+Shift+Z). A new move clears it.","editor:play":"Loops the take from Start to End. Press again to stop.","editor:send":"Sends the take as it plays (Start to End, Normalize, Timing) to the Sampler: the next empty pad, or a pad you choose. The take stays here.","editor:send-add":"There's no Sampler in the Studio yet: adds one and puts the take as it plays on its Pad 1.","take:start":"Where the take starts playing. Drag it (Alt or Option skips the snap) or use the arrow keys; double-click to put it back at the start.","take:end":"Where the take stops and loops back to Start. Drag it or use the arrow keys; double-click to put it back at the end.","take:timing":"Shifts this take earlier (◀) or later (▶) by a millisecond, ten with Shift; double-click the value for 0. The recording itself is never changed.","take:snap":"What the markers snap to: a zero crossing (a smooth join), or a bar, beat, eighth or sixteenth (whole beats, in time), or off.","take:normalize":"On, the take plays at the TRIKI level, so a quiet one fits the mix. Off, it plays as recorded; the audio itself is never changed.","take:normalize-gain":"How much Normalize turns this take up or down to sit at the TRIKI level. It never pushes a peak past −3 dBFS.","take:play":"Plays this take, looping its region in time with the clock; Stop stops it. Only the part between the markers plays.","take:send":"Copies this take's region onto a Sampler pad. A region of a bar or more is fitted to the nearest whole bars; a shorter one lands unfitted.","take:more":"Download this take as a WAV file, or delete it.","take:undo":"Puts the last Start or End move back. ⌘Z or Ctrl+Z on the card does the same; ⇧ with it is Redo.","take:download":"Saves this take's region (between the markers) as a WAV file you can open in any audio app.","take:delete":"Deletes this take from this browser. Undo on the message that follows brings it back.","take:recording":"The take being recorded: it waits for the bar line (or for the Master's music), then fills in as the audio arrives.","take:cancel":"Stops this recording and drops it. Nothing is kept.","take:source":"Where the take came from: your Mic (or another input), the Studio's Master, Computer audio, or a File you loaded.","take:rights":"A take of computer audio: nobody here knows who owns it, and a Sampler pad it's sent to says so too. Check the licence before you release anything with it.","take:fact:bars":"How many bars the whole take lasts at its tempo: 1, 2, 4 or 8 when recorded, up to 64 for a loaded file.","take:fact:secs":"How long the whole take lasts, in seconds.","take:fact:bpm":"The tempo it was recorded at. At another tempo it plays faster or slower, and its pitch follows.","take:fact:chans":"Mono (one channel) or stereo (two).","take:fact:rate":"Its sample rate: how many times a second the sound was measured.","take:fact:when":"When it was recorded or loaded. Rest on it for the full date and time.","send-to":"Which Sampler gets the take, when the Studio holds more than one.","send-pad":"The pad the take goes onto. A pad that has a sample is replaced only if you say so in the Sampler, and Undo there brings it back.","send-go":"Sends the region to the chosen pad and opens the Sampler, where Undo puts the pad back. If that pad has a sample, the Sampler asks first.","send-name":"An optional name for the sample in the Sampler. Leave it empty to use the take's own name.","send-cancel":"Closes the picker without sending anything.","hack:switch":"Turns this effect on or off. Off, the sound passes through unchanged.","hack:eq":"Tone control: boost or cut the lows (below 150 Hz), the highs (above 6 kHz) and a middle band you can move.","hack:eq:low_db":"Boosts or cuts the lows, below about 150 Hz. Up is fuller and boomier, down is thinner.","hack:eq:mid_db":"Boosts or cuts the middle band set by Mid at. Up pushes that range forward, down scoops it out.","hack:eq:mid_hz":"Where the middle band sits, from 200 Hz (low) to 5 kHz (high). Move it to the range you want to boost or cut.","hack:eq:mid_q":"How wide the middle band is. Higher is narrower and more focused, lower is broader and gentler.","hack:eq:high_db":"Boosts or cuts the highs, above about 6 kHz. Up is brighter and airier, down is darker.","hack:eq:low_hz":"Where the low shelf starts: everything below it is boosted or cut.","hack:eq:lm_db":"Boosts or cuts the low-mid band.","hack:eq:lm_hz":"Where the low-mid band sits.","hack:eq:lm_q":"How narrow the low-mid band is. Higher is narrower.","hack:eq:hm_db":"Boosts or cuts the high-mid band.","hack:eq:hm_hz":"Where the high-mid band sits.","hack:eq:hm_q":"How narrow the high-mid band is. Higher is narrower.","hack:eq:high_hz":"Where the high shelf starts: everything above it is boosted or cut.","hack:eq:graph":"The EQ's curve over what LUCY plays right now: boosts rise above the middle line, cuts fall below it. Drag a dot to shape it (on a phone, tap to open it wide first).","hack:eq:node:low":"The low shelf: drag up or down to boost or cut, sideways to move where it starts. Double-click resets it.","hack:eq:node:lowmid":"The low-mid band: drag up or down to boost or cut, sideways to move it, and scroll for narrower or wider. Double-click resets it.","hack:eq:node:mid":"The middle band: drag up or down to boost or cut, sideways to move it, and scroll over it for narrower or wider. Double-click resets it.","hack:eq:node:highmid":"The high-mid band: drag up or down to boost or cut, sideways to move it, and scroll for narrower or wider. Double-click resets it.","hack:eq:node:high":"The high shelf: drag up or down to boost or cut, sideways to move where it starts. Double-click resets it.","comp-gauge":"What reaches the compressor (In, the threshold as a tick), how much it turns down (GR) and what comes out (Out).","hack:meter":"The level going into this effect (left bar) and coming out of it (right bar), from −48 dB up to full scale; orange near clipping. Off, it still shows the input, greyed.","hack:max":"Opens this effect wide, over the modules beside it, so its graph is easy to see. Click again, the ×, or Escape puts it back.","hack:compressor":"Evens out the volume: loud moments are turned down, so the take sounds tighter and more even.","hack:compressor:threshold_db":"The level where turning down starts. Lower catches more of the sound, for a stronger, flatter effect.","hack:compressor:ratio":"How hard loud parts are turned down above the threshold. 1:1 does nothing; higher squashes more.","hack:compressor:attack_ms":"How quickly it turns down once the sound gets loud. Slower lets the start of each note punch through.","hack:compressor:release_ms":"How quickly it lets go once the sound gets quieter. Short recovers fast; long is smoother and steadier.","hack:compressor:makeup_db":"Turns the result back up after compression, to win back the lost volume."};function Tu(e){return`lucy-help-${e.replace(/[^\w-]/g,"-")}`}function v0(e=document){const t=e.querySelector("[data-lucy-help]");if(t)return t;const n=e.createElement("div");n.hidden=!0,n.dataset.lucyHelp="";for(const[a,i]of Object.entries(rt)){const o=e.createElement("span");o.id=Tu(a),o.textContent=i,n.append(o)}return e.body.append(n),n}function P(e,t,...n){const a=rt[e];if(!a)return;t&&t.getAttribute(bi)!==a&&t.setAttribute(bi,a);const i=Tu(e);for(const o of n)o&&o.getAttribute("aria-describedby")!==i&&o.setAttribute("aria-describedby",i)}function w0(e,t,n,a=i=>i){const i=`module:${t}`;P(i,e.querySelector(".nc-module-hd .nc-title")),P(i,e.querySelector(".nc-slim"));const o=l=>e.querySelector(`[data-nc-id="${l.replace(/["\\]/g,"\\$&")}"]`),s=l=>{const c=o(l.id);if(!c)return;const d=a(l.id);switch(l.type){case"slider":case"select":P(d,c.querySelector(".nc-label"),c.querySelector("input, select"));break;case"readout":case"canvas":P(d,c.querySelector(".nc-label"));break;case"button":P(d,c,c);break;case"choice":P(d,c,...c.querySelectorAll("[data-nc-choice]"));break;case"label":P(d,c);break;case"group":P(d,c.querySelector(":scope > .nc-group-toggle"),c.querySelector(":scope > .nc-group-toggle"));for(const u of l.controls??[])s(u);break;case"fx":{P(d,c.querySelector(".nc-ui-fx-name"),c.querySelector("[data-nc-fx-switch]")),P("hack:switch",c.querySelector("[data-nc-fx-switch]")),P("hack:meter",null,...c.querySelectorAll("[data-nc-fx-level]"));for(const u of[...l.controls??[],...l.more??[]])s(u);break}}};for(const l of n)s(l)}const k0=48e3;function x0(e,t){try{const n=e?.latency?.(t);return typeof n=="number"&&Number.isFinite(n)&&n>0&&n<=k0?Math.round(n):0}catch{return 0}}function $0(e,t){return{from:e.from+t,to:e.to+t}}const M0="instance",A0=99;function $a(e=typeof location>"u"?"":location.search){const t=new URLSearchParams(e).get(M0)?.trim()??"";if(!/^\d+$/.test(t))return 1;const n=Number(t);return n>=2&&n<=A0?n:1}function Yl(e,t){return t===1?e:`${e}#${t}`}function E0(e,t){return t===1?e:`${e} ${t}`}let vn;function S0(e,t=$a()){if(vn!==void 0)return vn;vn=null;try{if(typeof window>"u"||window.parent===window)return vn;const n=window.parent.ncStudio;n&&n.version===1&&(vn=n.attach(e,{instance:t}))}catch{}return vn}function T0(){let e;try{if(typeof window<"u"&&window.parent!==window){const a=window.parent.ncStudio;a&&a.version===1&&typeof a.syncScope=="string"&&a.syncScope&&(e=a.syncScope)}}catch{}if(!e)return{};const t=`/studio/${e}`,n=globalThis.navigator?.locks??null;return{channel:`nc-sync${t}`,locks:n?{request:(a,i,o)=>n.request(`${a}${t}`,i,o)}:null}}function L0(){try{if(typeof window>"u"||window.parent===window)return null;const e=window.parent.ncStudio;return e&&e.version===1&&typeof e.fxWorklet=="string"&&e.fxWorklet?e.fxWorklet:null}catch{return null}}function ss(){try{if(typeof window>"u"||window.parent===window)return null;const e=window.parent.ncStudio;return e?.version===1&&e.grab?e.grab:null}catch{return null}}function Lu(){try{if(typeof window>"u"||window.parent===window)return null;const e=window.parent.ncStudio;return e?.version===1&&e.countIn?e.countIn:null}catch{return null}}function ln(){try{if(typeof window>"u"||window.parent===window)return null;const e=window.parent.ncStudio;return e?.version===1&&e.play?e.play:null}catch{return null}}function jt(e,t=$a()){return t>1?`${e}#${t}`:e}function C0(e,t=$a()){const n=ln()?.owner()??null;return n===null||n==="studio"||n===jt(e,t)}const wo="master",F0=1,N0=6e3;function z0(e,t,n=0,a=F0){if(t){const o=Math.max(0,Math.floor(e/Y)*Y);return e-o<=a?o:xi(e)}let i=Math.max(0,xi(e));return i-e<n&&(i+=Y),i}function D0(e,t,n,a){const i=Math.round(e*a);return{from:i,to:i+q0(t,n,a)}}function q0(e,t,n){return Math.round(e*Y*60/t*n)}class B0{constructor(t){this.deps=t}current={kind:"idle"};rec=null;stopTimer=null;job=0;startSeconds=null;get phase(){return this.current}get busy(){return this.current.kind!=="idle"}press(){this.busy?this.cancel():this.arm()}arm(){if(this.busy)return!0;const t=this.deps.grab();return t?.record?(t.listen(wo),this.set({kind:"waiting"}),this.deps.running()&&this.start(!1),!0):(this.deps.failed("unavailable"),!1)}cancel(){this.drop(),this.set({kind:"idle"})}clockChanged(t){if(this.current.kind==="waiting"&&this.deps.running())this.start(t);else if(this.current.kind==="recording"&&!this.deps.running()){const n=this.current,a=this.deps.now?.();if(n.countBeat<n.startBeat&&a!==void 0&&a<(this.startSeconds??0)){this.drop(),this.set({kind:"waiting"});return}this.drop(),this.set({kind:"idle"}),this.deps.failed("stopped")}}start(t){const n=this.deps.grab(),a=this.deps.beatNow(),i=Math.max(0,Math.round(this.deps.countIn?.()??0)),{countBeat:o,startBeat:s}=i>0?Su(a,t,i,this.deps.leadBeats()):(()=>{const y=z0(a,t,this.deps.leadBeats());return{countBeat:y,startBeat:y}})(),l=this.deps.bars(),c=this.deps.bpm(),d=this.deps.sampleRate(),{from:u,to:p}=$0(D0(this.deps.contextTime(s),l,c,d),x0(n??null,wo)),f=n?.record?.(wo,u)??null;if(!f){this.set({kind:"idle"}),this.deps.failed("unavailable");return}const m=++this.job,g=this.deps.nextId();this.rec=f,this.startSeconds=this.deps.contextTime(s),this.set({kind:"recording",id:g,countBeat:o,startBeat:s,endBeat:s+l*Y,bars:l,bpm:c,from:u,to:p});const b=(p-u)/d*1e3,h=Math.max(0,(this.deps.contextTime(s)-this.nowContext())*1e3);this.stopTimer=this.deps.after(h+b+N0,()=>{m===this.job&&(this.drop(),this.set({kind:"idle"}),this.deps.failed("timeout"))}),f.stop(p).then(y=>this.finish(m,y),()=>this.finish(m,null))}nowContext(){return this.deps.contextTime(this.deps.beatNow())}finish(t,n){if(t!==this.job||this.current.kind!=="recording")return;const a=this.current;this.stopTimer?.(),this.stopTimer=null,this.rec=null,this.set({kind:"idle"});const i=n?.[0]?.length??0;if(!n||i===0){this.deps.failed("empty");return}this.deps.done({id:a.id,bars:a.bars,bpm:a.bpm,startBeat:a.startBeat,from:a.from,to:a.to,channels:n})}drop(){this.job++,this.stopTimer?.(),this.stopTimer=null,this.rec?.cancel(),this.rec=null,this.startSeconds=null}set(t){this.current=t,this.deps.changed()}}function R0(e){let t=0;for(const n of e)for(const a of n)t=Math.max(t,Math.abs(a));return t}const I0=-16,P0=-3,Cu=24,O0=3,_0=-80,Xl=e=>e>0?20*Math.log10(e):Number.NEGATIVE_INFINITY;function j0(e,t,n=O0){const a=e[0]?.length??0;if(!a||!e.length)return{rmsDb:Number.NEGATIVE_INFINITY,peakDb:Number.NEGATIVE_INFINITY};const i=Math.max(1,Math.round(t*.01)),o=Math.ceil(a/i),s=new Float64Array(o);let l=0;for(const m of e)for(let g=0;g<a;g++){const b=m[g]??0;s[g/i|0]+=b*b;const h=b<0?-b:b;h>l&&(l=h)}const c=Math.min(o,Math.max(1,Math.round(n*t/i))),d=c===o?a:c*i;let u=0;for(let m=0;m<c;m++)u+=s[m];let p=u;for(let m=c;m<o;m++)u+=s[m]-s[m-c],u>p&&(p=u);const f=Math.max(0,p)/(d*e.length);return{rmsDb:Xl(Math.sqrt(f)),peakDb:Xl(l)}}function H0(e){if(!Number.isFinite(e.rmsDb)||e.rmsDb<_0)return 0;let t=Math.min(I0-e.rmsDb,Cu);return Number.isFinite(e.peakDb)&&(t=Math.min(t,P0-e.peakDb)),Math.round(t*10)/10}function Ht(e,t){return H0(j0(e,t))}function Fu(e){const t=e.normalize;return t?.on?10**(t.gainDb/20):1}function W0(e){if(!e||typeof e!="object")return;const t=e;if(typeof t.on!="boolean")return;const n=t.gainDb;if(!(typeof n!="number"||!Number.isFinite(n)||n<-60||n>Cu))return{on:t.on,gainDb:n}}function Nu(e){const t=Math.round(e*10)/10;return t===0?"0.0 dB":`${t>0?"+":"−"}${Math.abs(t).toFixed(1)} dB`}const Ii=600;class $i{constructor(t,n=Ii){this.totalFrames=t,this.columns=n,this.peaks=new Float32Array(n*2)}peaks;at=0;get filled(){return this.totalFrames<=0?0:Math.min(this.columns,Math.ceil(this.at/this.totalFrames*this.columns))}get frames(){return this.at}add(t){const n=t[0]?.length??0;if(!n||this.totalFrames<=0)return;const a=this.totalFrames/this.columns;let i=0;for(;i<n&&this.at<this.totalFrames;){const o=Math.min(this.columns-1,Math.floor(this.at/a)),s=Math.min(this.totalFrames,Math.ceil((o+1)*a)),l=Math.max(1,Math.min(n-i,s-this.at));let c=this.peaks[o*2]??0,d=this.peaks[o*2+1]??0;for(const u of t)for(let p=i;p<i+l;p++){const f=u[p]??0;f<c&&(c=f),f>d&&(d=f)}this.peaks[o*2]=Math.max(-1,c),this.peaks[o*2+1]=Math.min(1,d),i+=l,this.at+=l}}}function Hn(e,t=Ii){const n=new $i(e[0]?.length??0,t);return n.add(e),n.peaks}function Ql(e,t=e.length/2,n=.01){const a=Math.min(e.length/2,Math.max(0,Math.floor(t)));if(!a)return"";const i=d=>Math.round(d*1e3)/1e3,o=[],s=[],l=d=>i(-Math.max(e[d*2+1]??0,n)),c=d=>i(-Math.min(e[d*2]??0,-n));o.push(`0 ${l(0)}`);for(let d=0;d<a;d++)o.push(`${d+.5} ${l(d)}`);o.push(`${a} ${l(a-1)}`),s.push(`${a} ${c(a-1)}`);for(let d=a-1;d>=0;d--)s.push(`${d+.5} ${c(d)}`);return s.push(`0 ${c(0)}`),`M${o.join("L")}L${s.join("L")}Z`}function U0(e,t=Date.now()){const n=Date.parse(e);if(!Number.isFinite(n))return"";const a=Math.max(0,(t-n)/1e3);if(a<45)return"just now";const i=Math.round(a/60);if(i<60)return`${i} min ago`;const o=Math.round(i/60);if(o<24)return`${o} h ago`;const s=Math.round(o/24);return s===1?"yesterday":s<7?`${s} days ago`:new Date(n).toLocaleDateString(void 0,{day:"numeric",month:"short"})}function V0(e){const t=Date.parse(e);return Number.isFinite(t)?new Date(t).toLocaleString(void 0,{dateStyle:"medium",timeStyle:"short"}):""}const Xe=1,Mi=1024,G0=48,zu=128,Zl=40,Jl=64,ec=8,tc=16,nc=1024,Du=16,ls=255,K0=["chord","root","top"],Y0=["chord","root","top","arp","note"],ac=24,ic=-60,X0=["ask","armed","recording","cancel","quiet","added","undo","undone"],oc=9999,wn=256,gr=2,_a=128,qu=64,br=24,rc=4,sc=64,fa=e=>typeof e=="object"&&e!==null,Me=e=>typeof e=="string"&&e.length>0&&e.length<=zu,le=e=>typeof e=="number"&&Number.isFinite(e);function lc(e){return fa(e)?Me(e.id)?Me(e.source)?!Number.isInteger(e.note)||e.note<0||e.note>127?"note must be a whole number 0–127":!le(e.velocity)||e.velocity<0||e.velocity>1?"velocity must be 0–1":le(e.startBeat)?!le(e.lengthBeats)||e.lengthBeats<0?"bad lengthBeats":!le(e.spanBeats)||e.spanBeats<=0?"bad spanBeats":!le(e.gate)||e.gate<=0||e.gate>1?"gate must be above 0, at most 1":!le(e.offsetSec)||Math.abs(e.offsetSec)>2?"bad offsetSec":typeof e.role!="string"||!Y0.includes(e.role)?"bad role":Number.isInteger(e.hit)?!Number.isInteger(e.root)||e.root<0||e.root>127?"bad root":e.slice!==void 0&&!Bu(e.slice)?`slice must be a whole number 0–${ls}`:null:"bad hit":"bad startBeat":"bad source":"bad id":"not an object"}const Bu=e=>Number.isInteger(e)&&e>=0&&e<=ls,Q0=e=>Number.isInteger(e)&&e>=1&&e<=Du;function Ru(e){return fa(e)?Me(e.id)?le(e.beat)?e.type==="slot"?!Number.isInteger(e.slot)||e.slot<1||e.slot>tc?`slot must be a whole number 1–${tc}`:null:e.type==="chordPad"?e.pad!==null&&!Q0(e.pad)?`pad must be a whole number 1–${Du}, or null`:null:e.type==="take"?Me(e.take)?!le(e.lengthBeats)||e.lengthBeats<=0||e.lengthBeats>wn?`lengthBeats must be above 0, at most ${wn}`:e.gain!==void 0&&(!le(e.gain)||e.gain<0||e.gain>gr)?`gain must be 0–${gr}`:e.offsetBeats!==void 0&&(!le(e.offsetBeats)||e.offsetBeats<0||e.offsetBeats>=e.lengthBeats)?"offsetBeats must be from 0, below lengthBeats":e.peaks!==void 0&&!(Array.isArray(e.peaks)&&e.peaks.length<=_a&&e.peaks.every(t=>le(t)&&t>=0&&t<=1))?`peaks must be at most ${_a} values 0–1`:e.normalize!==void 0&&typeof e.normalize!="boolean"?"normalize must be true or false":e.normalizeDb!==void 0&&(!le(e.normalizeDb)||e.normalizeDb<ic||e.normalizeDb>ac)?`normalizeDb must be ${ic}–${ac}`:null:"bad take":e.type==="lap"?!le(e.lengthBeats)||e.lengthBeats<=0||e.lengthBeats>wn?`lengthBeats must be above 0, at most ${wn}`:null:e.type==="voice"?typeof e.state!="string"||!X0.includes(e.state)?"bad voice state":e.lengthBeats!==void 0&&(!le(e.lengthBeats)||e.lengthBeats<=0||e.lengthBeats>wn)?`lengthBeats must be above 0, at most ${wn}`:e.state==="armed"&&e.lengthBeats===void 0?"an armed voice pass needs lengthBeats":e.pass!==void 0&&!(Number.isInteger(e.pass)&&e.pass>=1&&e.pass<=oc)?`pass must be a whole number 1–${oc}`:e.take!==void 0&&!Me(e.take)?"bad take":(e.state==="undo"||e.state==="undone")&&e.take===void 0?"undo needs its take":e.peaks!==void 0&&!(Array.isArray(e.peaks)&&e.peaks.length<=_a&&e.peaks.every(t=>le(t)&&t>=0&&t<=1))?`peaks must be at most ${_a} values 0–1`:null:e.type==="param"?typeof e.param!="string"||!Z0.test(e.param)?`param must be 1–${qu} letters, digits, '.', '-' or '_'`:cc(e.value)?e.label!==void 0&&!dc(e.label)?`label must be 1–${br} characters`:e.text!==void 0&&!dc(e.text)?`text must be 1–${br} characters`:e.from!==void 0&&!cc(e.from)?"from must be 0–1":e.glide!==void 0&&(!le(e.glide)||e.glide<=0||e.glide>rc)?`glide must be above 0, at most ${rc} beats`:null:"value must be 0–1":"bad type":"bad beat":"bad id":"not an object"}const Z0=new RegExp(`^[A-Za-z0-9._-]{1,${qu}}$`),cc=e=>le(e)&&e>=0&&e<=1,dc=e=>typeof e=="string"&&e.length>0&&e.length<=br;function J0(e){if(!fa(e))return"not an object";if(e.type==="sound")return Me(e.id)?le(e.beat)?e.stopped!==void 0&&e.stopped!==!0?"stopped must be true when present":null:"bad beat":"bad id";if(e.type!=="note")return Ru(e);if(!Me(e.id))return"bad id";if(!le(e.beat))return"bad beat";if(typeof e.on!="boolean")return"on must be true or false";if(e.pattern!==void 0&&e.pattern!==!0)return"pattern must be true when present";if(e.stopped!==void 0&&e.stopped!==!0)return"stopped must be true when present";if(e.pattern===!0&&e.stopped===!0)return"a pattern note plays on a running clock";if(e.form!==void 0&&(e.pattern!==!0||typeof e.form!="string"||!e.form.length||e.form.length>sc))return`form is 1–${sc} characters, on a pattern note only`;if(!Number.isInteger(e.note)||e.note<0||e.note>127)return"note must be a whole number 0–127";if(e.on){if(!le(e.velocity)||e.velocity<=0||e.velocity>1)return"velocity must be above 0, at most 1";if(e.slice!==void 0&&!Bu(e.slice))return`slice must be a whole number 0–${ls}`;if(e.name!==void 0&&(typeof e.name!="string"||!e.name.length||e.name.length>Zl))return`name must be 1–${Zl} characters`}else if(e.velocity!==void 0||e.slice!==void 0||e.name!==void 0)return"an off has no velocity, slice or name";return null}function uc(e,t){if(!Array.isArray(e))return"events must be a list";if(e.length>Mi)return`more than ${Mi} events`;for(let n=0;n<e.length;n++){const a=t(e[n]);if(a)return`event ${n}: ${a}`}return null}function ey(e){if(!fa(e))return"not an object";if(e.v!==Xe)return`version ${String(e.v)} is not ${Xe}`;if(e.kind==="notes"){if(!Me(e.source))return"bad source";if(!Array.isArray(e.events))return"events must be a list";if(e.events.length>Mi)return`more than ${Mi} events`;for(let t=0;t<e.events.length;t++){const n=lc(e.events[t]);if(n)return`event ${t}: ${n}`;if(e.events[t].source!==e.source)return`event ${t}: from another source`}return null}if(e.kind==="audition"){if(!Me(e.source))return"bad source";if(!Array.isArray(e.events))return"events must be a list";if(e.events.length>Jl)return`more than ${Jl} notes`;if(!le(e.holdSec)||e.holdSec<=0||e.holdSec>ec)return`holdSec must be above 0, at most ${ec}`;for(let t=0;t<e.events.length;t++){const n=lc(e.events[t]);if(n)return`event ${t}: ${n}`;if(e.events[t].source!==e.source)return`event ${t}: from another source`}return null}if(e.kind==="played")return Me(e.source)?uc(e.events,J0):"bad source";if(e.kind==="controls")return Me(e.source)?uc(e.events,Ru):"bad source";if(e.kind==="off")return Me(e.source)?["stop","removed","off","restart"].includes(e.reason)?e.atBeat!==void 0&&!le(e.atBeat)?"bad atBeat":null:"bad reason":"bad source";if(e.kind==="release"){if(!Me(e.source))return"bad source";if(!Array.isArray(e.ids))return"ids must be a list";if(e.ids.length>nc)return`more than ${nc} ids`;for(let t=0;t<e.ids.length;t++)if(!Me(e.ids[t]))return`id ${t}: bad id`;return null}if(e.kind==="routes"){if(!Array.isArray(e.routes)||e.routes.length>64)return"routes must be a list (at most 64)";for(const t of e.routes){if(!fa(t)||!Me(t.source)||typeof t.name!="string"||t.name.length>zu)return"bad route";if(!K0.includes(t.role))return"bad route role";if(t.octave!==void 0&&!(Number.isInteger(t.octave)&&t.octave>=-1&&t.octave<=9))return"bad route octave";if(t.transpose!==void 0&&!(Number.isInteger(t.transpose)&&Math.abs(t.transpose)<=G0))return"bad route transpose";if(t.layer!==void 0&&typeof t.layer!="boolean")return"bad route layer"}return null}return"unknown kind"}const pc=e=>({id:e.id,source:e.source,note:e.note,velocity:e.velocity,startBeat:e.startBeat,lengthBeats:e.lengthBeats,role:e.role,offsetSec:e.offsetSec,spanBeats:e.spanBeats,gate:e.gate,hit:e.hit,root:e.root,...e.slice===void 0?{}:{slice:e.slice}}),Iu=e=>e.type==="slot"?{type:"slot",id:e.id,beat:e.beat,slot:e.slot}:e.type==="take"?{type:"take",id:e.id,beat:e.beat,take:e.take,lengthBeats:e.lengthBeats,...e.gain===void 0?{}:{gain:e.gain},...e.offsetBeats===void 0?{}:{offsetBeats:e.offsetBeats},...e.peaks===void 0?{}:{peaks:[...e.peaks]},...e.normalize===void 0?{}:{normalize:e.normalize},...e.normalizeDb===void 0?{}:{normalizeDb:e.normalizeDb}}:e.type==="lap"?{type:"lap",id:e.id,beat:e.beat,lengthBeats:e.lengthBeats}:e.type==="voice"?{type:"voice",id:e.id,beat:e.beat,state:e.state,...e.lengthBeats===void 0?{}:{lengthBeats:e.lengthBeats},...e.pass===void 0?{}:{pass:e.pass},...e.take===void 0?{}:{take:e.take},...e.peaks===void 0?{}:{peaks:[...e.peaks]}}:e.type==="param"?{type:"param",id:e.id,beat:e.beat,param:e.param,value:e.value,...e.label===void 0?{}:{label:e.label},...e.text===void 0?{}:{text:e.text},...e.from===void 0?{}:{from:e.from},...e.glide===void 0?{}:{glide:e.glide}}:{type:"chordPad",id:e.id,beat:e.beat,pad:e.pad},ty=e=>e.type==="sound"?{type:"sound",id:e.id,beat:e.beat,...e.stopped===!0?{stopped:!0}:{}}:e.type!=="note"?Iu(e):{type:"note",id:e.id,beat:e.beat,on:e.on,note:e.note,...e.on?{velocity:e.velocity}:{},...e.on&&e.slice!==void 0?{slice:e.slice}:{},...e.on&&e.name!==void 0?{name:e.name}:{},...e.pattern===!0?{pattern:!0}:{},...e.pattern===!0&&e.form!==void 0?{form:e.form}:{},...e.stopped===!0?{stopped:!0}:{}};function ny(e){if(ey(e))return null;const t=e;return t.kind==="notes"?{v:Xe,kind:"notes",source:t.source,events:t.events.map(pc)}:t.kind==="audition"?{v:Xe,kind:"audition",source:t.source,events:t.events.map(pc),holdSec:t.holdSec}:t.kind==="played"?{v:Xe,kind:"played",source:t.source,events:t.events.map(ty)}:t.kind==="controls"?{v:Xe,kind:"controls",source:t.source,events:t.events.map(Iu)}:t.kind==="off"?{v:Xe,kind:"off",source:t.source,reason:t.reason,...t.atBeat===void 0?{}:{atBeat:t.atBeat}}:t.kind==="release"?{v:Xe,kind:"release",source:t.source,ids:[...t.ids]}:{v:Xe,kind:"routes",routes:t.routes.map(n=>({source:n.source,name:n.name,role:n.role,...n.octave===void 0?{}:{octave:n.octave},...n.transpose===void 0?{}:{transpose:n.transpose},...n.layer===void 0?{}:{layer:n.layer}}))}}const Pu=/^[0-9a-f]{16}$/;function $t(e){let t=0;for(const o of e)t+=o.length;let n=2166136261^t,a=2654435769^Math.imul(t,668265261);for(const o of e){const s=new Uint32Array(o.buffer,o.byteOffset,o.length);for(let l=0;l<s.length;l++){const c=s[l];n=Math.imul(n^c,16777619),a=Math.imul(a^c,1540483477),a^=a>>>15}}const i=o=>{let s=o^o>>>16;return s=Math.imul(s,2246822507),s^=s>>>13,s=Math.imul(s,3266489909),s^=s>>>16,(s>>>0).toString(16).padStart(8,"0")};return i(n)+i(a^n)}const ay=/^[a-z0-9]{1,16}$/,hc=e=>e.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");function iy(e){const t="@studio~",n=e.indexOf(t);if(n<0)return null;const a=e.slice(0,n+t.length),i=e.slice(n+t.length),o=i.indexOf("~"),s=o>=0&&ay.test(i.slice(0,o))?i.slice(o+1):i;if(!s||s.includes("~"))return null;const l=new RegExp(`^${hc(a)}(?:[a-z0-9]{1,16}~)?${hc(s)}-take-([1-9][0-9]{0,8})\\.f32$`);return c=>{const d=l.exec(c);return d?Number(d[1]):null}}const oy=5e3;function ry(e,t){const n=e.channels*e.frames*4,a=t.filter(c=>c.size===n),i=c=>Number.isFinite(c.modified)&&c.modified>0,o=(c,d)=>Number(d.current)-Number(c.current)||(i(d)?d.modified:0)-(i(c)?c.modified:0);if(e.print)return[...a].sort(o);const s=Date.parse(e.created??"");if(!Number.isFinite(s))return[...a].sort(o);const l=a.filter(c=>!i(c)||c.modified>=s-oy);return l.sort((c,d)=>{const u=i(c)?Math.abs(c.modified-s):Number.POSITIVE_INFINITY,p=i(d)?Math.abs(d.modified-s):Number.POSITIVE_INFINITY;return u-p||Number(d.current)-Number(c.current)}),l.length?l:a.filter(c=>c.current)}const Ou=-45,Wt=-70,Ma=-20,fc=.05,_u=128,sy=1e6,ly=3,cy=.25,dy=.05,uy=.01,Ja=e=>10**(e/20),py={takes:"layer"};function hy(e,t){return e?.notesIn?.(t,py)??(()=>{})}function ju(e){return typeof e=="number"&&Number.isFinite(e)?Math.round(Math.max(Wt,Math.min(Ma,e))):Ou}const fy={thresholdDb:Ou,nextVoice:1,voices:[]};function Ai(e){const t=e&&typeof e=="object"?e:{},n=Array.isArray(t.voices)?t.voices.filter(i=>!!i&&[i.id,i.frames,i.sampleRate,i.channels].every(o=>typeof o=="number"&&Number.isInteger(o)&&o>0)):[];for(const i of n)i.normalizeDb!==void 0&&!(Number.isFinite(i.normalizeDb)&&Math.abs(i.normalizeDb)<=60)&&Reflect.deleteProperty(i,"normalizeDb");for(const i of n)i.created!==void 0&&typeof i.created!="string"&&Reflect.deleteProperty(i,"created"),i.print!==void 0&&!(typeof i.print=="string"&&Pu.test(i.print))&&Reflect.deleteProperty(i,"print");const a=n.reduce((i,o)=>Math.max(i,o.id),0);return{thresholdDb:ju(t.thresholdDb),nextVoice:Math.max(a+1,typeof t.nextVoice=="number"?Math.floor(t.nextVoice):1),voices:n}}const my=e=>`v${e}`;function ko(e){const t=/^v(\d{1,9})$/.exec(e);return t?Number(t[1]):null}const Hu=e=>{const t=e>0?20*Math.log10(e):-120;return Math.round(Math.max(0,Math.min(1,(t+60)/60))*100)/100};function gy(e,t=_u){const n=e[0]?.length??0;if(!n)return[];const a=Math.min(t,n),i=[];for(let o=0;o<a;o++){const s=Math.floor(o*n/a),l=Math.max(s+1,Math.floor((o+1)*n/a));let c=0;for(const d of e)for(let u=s;u<l;u++){const p=Math.abs(d[u]??0);p>c&&(c=p)}i.push(Hu(c))}return i}function by(e,t){const n=e[0]?.length??0;let a=0;for(let i=0;i<n;i++)for(const o of e)if(Math.abs(o[i]??0)>=t){a++;break}return a}class mc{constructor(t,n=_u){this.total=t,this.points=n,this.max=new Float32Array(n)}max;frames=0;add(t){const n=t[0]?.length??0;for(let a=0;a<n;a++){const i=this.frames+a;if(i>=this.total)break;const o=Math.min(this.points-1,Math.floor(i*this.points/this.total));for(const s of t){const l=Math.abs(s[a]??0);l>(this.max[o]??0)&&(this.max[o]=l)}}this.frames=Math.min(this.total,this.frames+n)}values(){const t=this.total>0?Math.floor(this.frames*this.points/this.total):0;return Array.from(this.max.subarray(0,t),Hu)}get fraction(){return this.total>0?this.frames/this.total:0}}class xo{constructor(t){this.deps=t}serial=0;takes=[];jam=null;buffers=new Map;view={kind:"idle"};job=null;askedAt=0;confirmed=new Map;stats={asked:0,kept:0,quiet:0,played:0,cancelled:0};setThreshold(t){this.deps.state().thresholdDb=ju(t),this.deps.save(),this.deps.changed()}get voice(){return this.view}get busy(){const t=this.view.kind;return t==="asking"||t==="armed"||t==="recording"}clear(){this.busy||this.view.kind==="saving"||(this.view={kind:"idle"},this.deps.changed())}set(t){this.view=t,this.deps.changed()}message(t){const n=ny(t);n&&(n.kind==="controls"?this.controls(n.events):n.kind==="off"&&this.off(n.atBeat))}controls(t){for(const n of t)n.type==="lap"?this.heardLap(n.beat,n.lengthBeats):n.type==="take"?this.playTake(n):n.type==="voice"&&this.fromLupa(n)}heardLap(t,n){const a=this.jam,i=!!a;!a||t>a.to+n+1e-6||t<a.from-n?this.jam={from:t,to:t+n,lapBeat:t,lengthBeats:n}:(a.to=Math.max(a.to,t+n),t>=a.lapBeat&&(a.lapBeat=t,a.lengthBeats=n)),i||this.deps.changed()}jamming(t){const n=this.jam;return!!n&&t>=n.from-1e-6&&t<n.to-1e-6}jammingNow(){const t=this.beatNow();return t!==null&&this.jamming(t)}loopAt(t){const n=this.jam;if(!n||!this.jamming(t))return null;const a=n.lengthBeats,i=((t-n.lapBeat)%a+a)%a;return{bar:Math.floor(i/4)+1,beat:Math.floor(i%4)+1,bars:Math.max(1,Math.round(a/4))}}beatNow(){try{const t=this.deps.beatNow?.()??null;return t===null||!Number.isFinite(t)?null:t}catch{return null}}ask(){if(this.busy||!this.jammingNow())return!1;const t=this.beatNow()??0;return this.stats.asked++,this.askedAt=this.deps.now(),this.set({kind:"asking"}),this.tell({state:"ask",beat:t})?!0:(this.view.kind==="asking"&&this.set({kind:"failed",text:"Lupa didn't hear. Try again."}),!1)}cancel(){this.busy&&(this.drop(),this.stats.cancelled++,this.tell({state:"cancel",beat:this.beatNow()??0}),this.set({kind:"idle"}))}undo(){const t=this.view;return t.kind!=="added"?!1:this.tell({state:"undo",beat:this.beatNow()??0,take:t.take})}drop(){this.job&&this.deps.cancel(this.job.id),this.job=null}tell(t){try{return this.deps.report({v:Xe,kind:"played",events:[{type:"voice",id:`vp-${++this.serial}`,...t}]})}catch{return!1}}fromLupa(t){if(t.state==="armed"&&t.lengthBeats!==void 0)this.armed(t.beat,t.lengthBeats,t.pass??1);else if(t.state==="cancel"){if(!this.busy)return;this.drop(),this.set({kind:"idle"})}else if(t.state==="added"){t.take&&this.confirmed.set(t.take,t.pass??0);const n=this.view;n.kind==="added"&&(!t.take||t.take===n.take)&&this.set({...n,confirmed:!0,...t.pass?{pass:t.pass}:{}})}else if(t.state==="undone"){const n=this.view;n.kind==="added"&&t.take===n.take&&this.set({kind:"undone",pass:n.pass});const a=t.take?ko(t.take):null;if(a!==null)try{this.deps.uncopyFromTakes?.(a)}catch{}}}async armed(t,n,a){if(this.job){if(Math.abs(this.job.beat-t)<1e-6)return;this.drop()}const i=this.view.kind!=="asking"&&!this.jammingNow(),o=sy+ ++this.serial,s={id:o,beat:t,lengthBeats:n,pass:a,started:i,frames:0,parts:[],peaks:new mc(1),loud:!1,queued:!1,sentAt:0};if(this.job=s,this.set({kind:"armed",beat:t,lengthBeats:n,pass:a,started:i}),!this.deps.micOpen()){const f=await this.deps.openMic?.().catch(()=>!1)??!1;if(this.job!==s)return;if(!f||!this.deps.micOpen()){this.job=null,this.tell({state:"cancel",beat:t}),this.set({kind:"failed",text:"Allow the mic to record a voice pass."});return}}const l=this.deps.sampleRate(),c=this.deps.roundTrip(),d=this.deps.timeAt(t);if(d-this.deps.now()<dy){this.job=null,this.tell({state:"cancel",beat:t}),this.set({kind:"failed",text:"The mic opened too late for that loop. Try again."});return}const u=Math.round((d+c)*l),p=Math.round((this.deps.timeAt(t+n)+c)*l);p<=u||(s.frames=p-u,s.peaks=new mc(s.frames),s.queued=!0,this.deps.record({id:o,startFrame:u,endFrame:p,channels:this.deps.inputChannels(),gate:Ja(this.deps.state().thresholdDb)}))}tick(){const t=this.view,n=this.deps.now();if(t.kind==="asking"&&n-this.askedAt>ly){this.set({kind:"failed",text:"Lupa didn't answer. Try again."});return}const a=this.job;if(a){if(t.kind==="armed"&&a.queued&&n>=this.deps.timeAt(a.beat)){this.set({kind:"recording",beat:a.beat,lengthBeats:a.lengthBeats,pass:a.pass,peaks:[],loud:a.loud});return}t.kind==="recording"&&n-a.sentAt>=cy&&a.parts.length&&(a.sentAt=n,this.tell({state:"recording",beat:a.beat,peaks:t.peaks}))}}level(t){const n=this.job;!n||this.view.kind!=="recording"||n.loud||t>=Ja(this.deps.state().thresholdDb)&&(n.loud=!0,this.set({...this.view,loud:!0}))}owns(t){return t!==void 0&&this.job?.id===t}capture(t){const n=this.job;if(!n||t.id!==n.id)return;if(t.type==="chunk"&&t.channels){n.parts.push(t.channels),n.peaks.add(t.channels);const i=this.view;i.kind==="recording"&&this.set({...i,peaks:n.peaks.values()});return}if(t.type!=="done")return;this.job=null;const a=(t.loudFrames??0)/this.deps.sampleRate();this.finish(n,gc(n.parts),a>=fc,n.lengthBeats)}async finish(t,n,a,i){const o=gy(n);if(!a||!n[0]?.length){this.stats.quiet++,this.tell({state:"quiet",beat:t.beat}),this.set({kind:"quiet",lengthBeats:t.lengthBeats,peaks:t.peaks.values()});return}this.set({kind:"saving",lengthBeats:t.lengthBeats,pass:t.pass,peaks:t.peaks.values()});const s=await this.keep(t.beat,i,n,o);if(!s){this.set({kind:"failed",text:"Lupa didn't take the voice pass."});return}const l=t.peaks.values(),c=this.confirmed.get(s);this.confirmed.clear();const d=ko(s),u=d===null?void 0:this.deps.state().voices.find(p=>p.id===d);if(u)try{this.deps.copyToTakes?.(u,n,c||t.pass)}catch{}this.set({kind:"added",pass:c||t.pass,take:s,lengthBeats:t.lengthBeats,keptBeats:i,peaks:l,confirmed:c!==void 0})}async keep(t,n,a,i){const o=a[0]?.length??0;if(!o)return null;const s=this.deps.state(),l={id:s.nextVoice++,frames:o,sampleRate:this.deps.sampleRate(),channels:a.length,normalizeDb:Ht(a,this.deps.sampleRate()),created:new Date().toISOString(),print:$t(a)};s.voices.push(l),this.deps.save();const c=this.deps.storeVoice(l.id,a).catch(()=>!1);this.buffers.set(l.id,c.then(()=>this.deps.loadVoice(l))),await c;const d={type:"take",id:`lap-${l.id}`,beat:t,take:my(l.id),lengthBeats:n,peaks:i,...l.normalizeDb!==void 0?{normalizeDb:l.normalizeDb}:{}},u=this.deps.report({v:Xe,kind:"played",events:[d]});return u&&this.stats.kept++,u?d.take:null}async playTake(t){const n=ko(t.take),a=n===null?void 0:this.deps.state().voices.find(b=>b.id===n);if(!a||n===null)return;const i=t.offsetBeats??0,o={beat:t.beat,endBeat:t.beat+t.lengthBeats-i,playing:null,cancelled:!1};this.takes.push(o);let s=this.buffers.get(n);s||(s=this.deps.loadVoice(a),this.buffers.set(n,s));const l=await s;if(!l||o.cancelled){this.takes=this.takes.filter(b=>b!==o);return}const c=this.deps.beatSeconds();let d=this.deps.timeAt(t.beat),u=i*c;const p=this.deps.timeAt(o.endBeat),f=this.deps.now();d<f&&(u+=f-d,d=f);const m=Math.min(p-d,l.duration-u);if(m<=.02){this.takes=this.takes.filter(b=>b!==o);return}let g=Math.max(0,Math.min(gr,t.gain??1));if(t.normalize){if(a.normalizeDb===void 0){const b=Array.from({length:l.numberOfChannels},(h,y)=>l.getChannelData(y));a.normalizeDb=Ht(b,l.sampleRate),this.deps.save()}g*=10**(a.normalizeDb/20)}o.playing=this.deps.play(l,d,u,m,g),this.stats.played++}off(t){if(t===void 0){const i=!!this.jam;this.jam=null,this.stopped(),i&&this.deps.changed()}const n=t===void 0?void 0:this.deps.timeAt(t),a=[];for(const i of this.takes){if(t!==void 0&&i.endBeat<=t){a.push(i);continue}i.cancelled=!0,i.playing?.stop(t!==void 0&&i.beat<t?n:void 0)}this.takes=a}stopped(){const t=this.view;if(t.kind==="asking"){this.set({kind:"idle"});return}const n=this.job;if(!n)return;const a=this.deps.now();if(t.kind==="armed"||a<this.deps.timeAt(n.beat)){this.drop(),this.set({kind:"idle"});return}this.drop();const i=gc(n.parts),o=i[0]?.length??0,s=this.deps.sampleRate(),l=Ja(this.deps.state().thresholdDb),c=by(i,l)/s>=fc,d=this.deps.beatSeconds(),u=Math.max(.001,Math.min(n.lengthBeats,o/s/d));this.finish(n,i,c,u)}static fadeSeconds=uy}function gc(e){const t=e[0]?.length??0,n=e.reduce((a,i)=>a+(i[0]?.length??0),0);return Array.from({length:t},(a,i)=>{const o=new Float32Array(n);let s=0;for(const l of e){const c=l[i];c&&(o.set(c,s),s+=c.length)}return o})}const Jt=["off","zero","bar","beat","8","16"],yy="beat",yr={off:"Off",zero:"Zero",bar:"Bar",beat:"Beat",8:"1/8",16:"1/16"};function nt(e){return 60/e.bpm*e.sampleRate}function Wu(e,t){const n=nt(e);switch(t){case"bar":return n*Y;case"beat":return n;case"8":return n/2;case"16":return n/4;default:return null}}function ma(e){return Math.min(e.frames,Math.max(1,Math.round(nt(e)/4)))}function Te(e){return e.region??{start:0,end:e.frames}}function vy(e,t){return t.start<=0&&t.end>=e.frames}function Uu(e,t,n,a){const i=Wu(e,n),o=Math.max(0,Math.min(e.frames,t));if(n==="zero")return a?.nearest(o)??Math.round(o);if(i===null)return Math.round(o);const s=Math.round(Math.round(o/i)*i);return Math.abs(e.frames-o)<Math.abs(s-o)?e.frames:Math.max(0,Math.min(e.frames,s))}function nn(e,t,n){const a=Te(e),i=ma(e),o=Math.round(n);return t==="start"?{start:Math.max(0,Math.min(o,a.end-i)),end:a.end}:{start:a.start,end:Math.min(e.frames,Math.max(o,a.start+i))}}function wy(e,t){if(!t||typeof t!="object")return;const n=t,a=n.start,i=n.end;if(typeof a!="number"||typeof i!="number"||!Number.isFinite(a)||!Number.isFinite(i))return;const o=Math.round(a),s=Math.round(i);if(!(o<0||s>e.frames||s-o<ma(e))&&!(o===0&&s===e.frames))return{start:o,end:s}}function vr(e,t,n,a,i=!1,o){const s=Te(e),l=t==="start"?s.start:s.end;if(a==="zero"&&!i){const g=o?.next(l,n)??Math.round(l+n*nt(e)/4);return nn(e,t,Math.max(0,Math.min(e.frames,g)))}const c=i?nt(e)*Y:Wu(e,a)??nt(e)/4,d=l/c,p=Math.abs(d-Math.round(d))*c<.5?Math.round(d)+n:n>0?Math.ceil(d):Math.floor(d);let f=Math.round(p*c);return n>0&&f>e.frames&&(f=e.frames),n>0&&Math.abs(e.frames-f)<1&&(f=e.frames),nn(e,t,f)}function vt(e,t){const n=t/nt(e)*4,a=Math.round(n),i=Math.abs(n-a)*(nt(e)/4)<1,o=i?a:Math.floor(n),s=Math.floor(o/16)+1,l=Math.floor(o%16/4)+1,c=o%4+1;return`${i?"":"≈"}${s}.${l}${c===1?"":`.${c}`}`}function Vu(e){const t=Math.round(e*1e3)/1e3,n=Math.floor((t+1e-9)/Y),a=Math.round((t-n*Y)*1e3)/1e3,i=[];if(n&&i.push(`${n} bar${n===1?"":"s"}`),a>0||!n){const o=Number.isInteger(a)?String(a):String(Math.round(a*100)/100);i.push(`${o} beat${a===1?"":"s"}`)}return i.join(" ")}function Aa(e,t=Te(e)){return(t.end-t.start)/nt(e)}function ky(e,t=Te(e)){const n=(t.end-t.start)/e.sampleRate;return`${vt(e,t.start)} → ${vt(e,t.end)} · ${Vu(Aa(e,t))} · ${n.toFixed(2)} s`}function xy(e,t,n){const a=Math.round(n/nt(e)*4),i=Math.floor(a/16)+1,o=Math.floor(a%16/4)+1;return`${t==="start"?"Start":"End"}: ${(n/e.sampleRate).toFixed(2)} s, bar ${i} beat ${o}`}function $y(e,t=Te(e)){const n=Aa(e,t)/Y;return n>=1-1e-6?Math.max(1,Math.round(n)):void 0}function Gu(e,t){return e.map(n=>n.slice(t.start,t.end))}function bc(e,t,n=0){let a=Math.ceil(e/Y-1e-6)*Y+0;a-e<n&&(a+=Y);const i=Math.max(1e-6,t),o=(a%i+i)%i;return{startBeat:a,offsetBeats:Math.abs(o-i)<1e-6?0:o}}function My(e){const t=nt(e),n=[],a=[],i=Math.floor(e.frames/t+1e-6);for(let o=1;o<=i;o++){const s=o*t/e.frames;if(s>=1-1e-6)break;(o%Y===0?n:a).push(s)}return{bars:n,beats:a}}const Ze=10,ea=e=>e===Ze-1?"0":String(e+1);function yc(e){const t=/^(?:Digit|Numpad)([0-9])$/.exec(e);if(!t)return null;const n=Number(t[1]);return n===0?Ze-1:n-1}function Lt(e){return Array.from({length:Ze},(t,n)=>{const a=e.snippets?.[n];return a?{start:a.start,end:a.end}:null})}const cs=e=>e.filter(Boolean).length;function Ay(e){for(let t=0;t<Ze;t++)if(!e[t])return t;return null}const wr=(e,t)=>!!e&&!!t&&e.start===t.start&&e.end===t.end;function Ku(e,t,n){const a=Lt({snippets:e});return t>=0&&t<Ze&&(a[t]={start:n.start,end:n.end}),a}function Ey(e,t){const n=Lt({snippets:e});return t>=0&&t<Ze&&(n[t]=null),n}function Sy(e,t){const n=Ay(e);return n===null?null:{snippets:Ku(e,n,t),slot:n}}const Ty="All 10 snippets are saved. ⇧-click a number to save Start–End over it, or ⌥-click one to clear it.";function Ly(e){return cs(e)?Lt({snippets:e}):void 0}function Cy(e,t){if(!Array.isArray(t))return;const n=ma(e),a=Array.from({length:Ze},(i,o)=>{const s=t[o];if(!s||typeof s!="object")return null;const l=s.start,c=s.end;if(typeof l!="number"||typeof c!="number"||!Number.isFinite(l)||!Number.isFinite(c))return null;const d=Math.round(l),u=Math.round(c);return d<0||u>e.frames||u-d<n?null:{start:d,end:u}});return cs(a)?a:void 0}const jn=500,Fy=2;function Ot(e){return Math.round(e*10)/10}function ds(e){return Number.isFinite(e)?Ot(Math.max(-jn,Math.min(jn,e))):0}function Yu(e,t,n){return ds(e+t*(n?10:1))}function us(e){const t=Ot(e);if(t===0)return"0 ms";const n=Math.abs(t),a=Number.isInteger(n)?String(n):n.toFixed(1);return`${t<0?"−":"+"}${a} ms`}function Ny(e,t){return Math.round(e/1e3*t)}function zy(e,t,n){const a=Ny(t,n);return a===0?e:e.map(i=>{const o=new Float32Array(i.length);return a<0?o.set(i.subarray(Math.min(i.length,-a)),0):a<i.length&&o.set(i.subarray(0,i.length-a),a),o})}function Dy(e,t){if(e.source!=="mic"||t.roundTripMs===null||e.timingNoteOff)return null;const n=Ot(t.roundTripMs+t.nudgeMs),a=e.tripMs===void 0||e.tripEstimate===!0,i=Ot(e.tripMs??t.estimateMs),o=e.shiftMs??0,s=Ot(n-(i-o));return Math.abs(s)<=Fy?null:{usedMs:i,estimate:a,nowMs:n,lateMs:s,matchMs:ds(o-s)}}const qy={mic:"Mic",master:"Master",file:"File",computer:"Computer"};function Xu(e){return ps(e)==="computer"?"unknown":null}const Pi=40;function ps(e){return e.source??(e.name===`Master ${e.id}`?"master":"mic")}function wt(e){return e.snap??yy}function By(e,t){e.source??=ps(e);const n=t.replace(/\s+/g," ").trim().slice(0,Pi);return!n||n===`Take ${e.id}`?e.name=void 0:e.name=n,e.name}const Dn={bars:2,monitor:!1,roundTripMs:null,nudgeMs:0,takes:[],selected:null,nextId:1,master:1,source:"mic",input:null,countIn:Au,cue:Eu,click:!0,lupa:fy};function Le(e){return e.name??`Take ${e.id}`}const Qu=new Set([1,2,4,8]);function Ry(e,t){return typeof e!="number"||!Number.isFinite(e)?null:Qu.has(e)||t==="file"&&Number.isInteger(e)&&e>=1&&e<=mr?e:null}function Ea(e){const t=e&&typeof e=="object"?e:{},n=(l,c,d)=>typeof l=="number"&&Number.isFinite(l)&&l>=c&&l<=d?l:null,a=Array.isArray(t.takes)?t.takes.flatMap(l=>{const c=l&&typeof l=="object"?l:{},d=n(c.id,1,1e9),u=Ry(c.bars,c.source),p=n(c.bpm,20,300),f=n(c.sampleRate,8e3,192e3),m=n(c.channels,1,2),g=n(c.frames,0,1e9);if(d===null||u===null||p===null||f===null||m===null||g===null)return[];if(c.saved!==!0)return[];const b=typeof c.name=="string"&&c.name.trim()?c.name.trim().slice(0,Pi):void 0,h={id:d,bars:u,bpm:p,sampleRate:f,channels:m,frames:g,created:String(c.created??""),saved:!0,...b?{name:b}:{}};(c.source==="mic"||c.source==="master"||c.source==="file"||c.source==="computer")&&(h.source=c.source);const y=wy(h,c.region);y&&(h.region=y),typeof c.snap=="string"&&Jt.includes(c.snap)&&(h.snap=c.snap);const x=Cy(h,c.snippets);x&&(h.snippets=x);const w=W0(c.normalize);w&&(h.normalize=w);const E=n(c.shiftMs,-jn,jn);E&&(h.shiftMs=E);const T=n(c.fromVoice,1,1e9);T!==null&&(h.fromVoice=Math.floor(T));const k=n(c.tripMs,0,2e3);return k!==null&&(h.tripMs=k),c.tripEstimate===!0&&(h.tripEstimate=!0),c.timingNoteOff===!0&&(h.timingNoteOff=!0),typeof c.print=="string"&&Pu.test(c.print)&&(h.print=c.print),[h]}):[],i=n(t.bars,1,8),o=n(t.selected,1,1e9),s=Math.max(n(t.nextId,1,1e9)??1,...a.map(l=>l.id+1));return{bars:i!==null&&Qu.has(i)?i:Dn.bars,monitor:typeof t.monitor=="boolean"?t.monitor:Dn.monitor,roundTripMs:n(t.roundTripMs,0,1e3),nudgeMs:n(t.nudgeMs,-10,10)??0,takes:a,selected:o!==null&&a.some(l=>l.id===o)?o:a.at(-1)?.id??null,nextId:s,master:n(t.master,0,1)??Dn.master,source:t.source==="master"||t.source==="computer"?t.source:"mic",input:Iy(t.input),countIn:u0(t.countIn),cue:p0(t.cue),click:t.click!==!1,lupa:Ai(t.lupa),...t.fx&&typeof t.fx=="object"?{fx:t.fx}:{}}}function Iy(e){if(!e||typeof e!="object"||Array.isArray(e))return null;const t=e,n=typeof t.id=="string"?t.id.slice(0,200):"",a=typeof t.label=="string"?t.label.replace(/\s+/g," ").trim().slice(0,80):"";return n&&n!=="default"?{id:n,label:a||"Input"}:null}function Py(e,t=Oi()){try{const n=t?.getItem(e);return n?Ea(JSON.parse(n)):{...Dn,takes:[],lupa:Ai(null)}}catch{return{...Dn,takes:[],lupa:Ai(null)}}}const Zu="lucy.calibration.v1",kr=e=>e.roundTripMs!==null||e.nudgeMs!==0;function Oy(e,t=Oi()){try{const n=t?.getItem(Zu),a=n?Ea(JSON.parse(n)):null;a&&kr(a)?(e.roundTripMs=a.roundTripMs,e.nudgeMs=a.nudgeMs):kr(e)&&Ju(e,t)}catch{}return e}function Ju(e,t=Oi()){if(kr(e))try{t?.setItem(Zu,JSON.stringify({roundTripMs:e.roundTripMs,nudgeMs:e.nudgeMs}))}catch{}}function _y(e,t){const n=`${t}-take-`;let a=0;for(const i of e){if(!i.startsWith(n))continue;const o=/^([1-9][0-9]{0,8})\.f32$/.exec(i.slice(n.length));o&&(a=Math.max(a,Number(o[1])))}return a}function jy(e,t,n=Oi()){try{n?.setItem(e,JSON.stringify(t))}catch{}}function Oi(){try{return globalThis.localStorage??null}catch{return null}}function Hy(e,t){return(e??"").replace(/\s+/g," ").trim().slice(0,60)||Le(t)}function Wy(e,t){const n=Te(e),a=$y(e,n);return{name:Le(e),sampleRate:e.sampleRate,channels:Gu(t,n),...a!==void 0?{bars:a}:{},bpm:e.bpm,...Xu(e)?{rights:"unknown"}:{}}}class Uy{constructor(t,n){this.state=t,this.removeFile=n}pending=new Map;delete(t){const n=this.state.takes.findIndex(i=>i.id===t),a=this.state.takes[n];return a?(this.pending.set(t,{meta:a,index:n,selected:this.state.selected===t}),this.state.takes.splice(n,1),this.state.selected===t&&(this.state.selected=null),!0):!1}undo(t){const n=this.pending.get(t);return n?(this.pending.delete(t),this.state.takes.some(a=>a.id===t)||this.state.takes.splice(Math.min(n.index,this.state.takes.length),0,n.meta),n.selected&&(this.state.selected=t),n.meta):null}async settle(t){this.pending.delete(t)&&await this.removeFile(t)}get held(){return[...this.pending.keys()]}}function kn(e,t){return`${e}-take-${t}.f32`}function ep(e){return e.channels*e.frames*4}class tp{constructor(t,n={}){this.prefix=t,this.options=n}memory=new Map;elsewhere=new Set;dir=null;epoch=0;ready=Promise.resolve();adopt(t,n){return t===this.prefix||!n.length?this.ready:(this.ready=(async()=>{const a=await this.folder();if(a)for(const i of n){try{await a.getFileHandle(kn(this.prefix,i));continue}catch{}try{const o=await(await a.getFileHandle(kn(t,i))).getFile();await $o(a,kn(this.prefix,i),[await o.arrayBuffer()])}catch{}}})(),this.ready)}async highestOnDisk(){await this.ready;const t=await this.folder();if(!t)return 0;try{return _y(await vc(t),this.prefix)}catch{return 0}}folder(){return this.dir??=(async()=>{try{const t=await navigator.storage?.getDirectory?.();return t?await t.getDirectoryHandle("lucy",{create:!0}):null}catch{return null}})(),this.dir}forget(){this.epoch++,this.memory.clear(),this.elsewhere.clear()}async save(t,n){this.memory.set(t,{channels:n}),this.elsewhere.delete(t),await this.ready;const a=await this.folder();if(!a)return!1;try{return await $o(a,kn(this.prefix,t),n)}catch{return!1}}async load(t){const n=s=>s.length===t.channels&&s.every(l=>l.length===t.frames),a=this.memory.get(t.id);if(a&&n(a.channels)){if(!t.print)return this.stamp(t,a);if(a.print??=$t(a.channels),a.print===t.print)return a.channels}const i=this.epoch;await this.ready;const o=await this.folder();if(!o)return null;try{const s=await this.find(o,t);if(!s)return null;const l={channels:s.channels,print:s.print};return i===this.epoch&&this.memory.set(t.id,l),this.stamp(t,l)}catch{return null}}stamp(t,n){return t.print||(n.print??=$t(n.channels),t.print=n.print,this.options.stamped?.(t)),n.channels}async find(t,n){const a=kn(this.prefix,n.id),i=ep(n),o=await wc(t,a),s=async u=>{const p=await(await t.getFileHandle(u)).getFile();if(p.size!==i)return null;const f=new Float32Array(await p.arrayBuffer());return{channels:Array.from({length:n.channels},(g,b)=>f.slice(b*n.frames,(b+1)*n.frames)),print:$t([f])}},l=iy(this.prefix);if(o&&o.size===i&&(n.print||!l)){const u=await s(a);if(u&&(!n.print||u.print===n.print))return this.elsewhere.delete(n.id),u}if(!l)return null;const c=o?[{...o,name:a,current:!0}]:[];for(const u of await vc(t).catch(()=>[])){if(u===a||l(u)!==n.id)continue;const p=await wc(t,u);p&&c.push({...p,name:u,current:!1})}const d=ry({channels:n.channels,frames:n.frames,created:n.created??"",print:n.print},c).filter(u=>!(n.print&&u.current));for(const u of d){const p=await s(u.name);if(!(!p||n.print&&p.print!==n.print)){if(u.current)return this.elsewhere.delete(n.id),p;if(o)this.elsewhere.add(n.id);else try{await $o(t,a,p.channels)}catch{}return p}}return null}async remove(t){if(this.memory.delete(t),await this.ready,this.elsewhere.delete(t))return;const n=await this.folder();try{await n?.removeEntry(kn(this.prefix,t))}catch{}}}async function vc(e){const t=[];for await(const n of e.keys())t.push(n);return t}async function wc(e,t){try{const n=await(await e.getFileHandle(t)).getFile();return{size:n.size,modified:Number(n.lastModified)||0}}catch{return null}}async function $o(e,t,n){const i=await(await e.getFileHandle(t,{create:!0})).createWritable?.();if(!i)return!1;for(const o of n)await i.write(o);return await i.close(),!0}function Vy(e,t){const n=e[0]?.length??0,a=e.length,i=n*a*4,o=new DataView(new ArrayBuffer(44+i)),s=(c,d)=>{for(let u=0;u<d.length;u++)o.setUint8(c+u,d.charCodeAt(u))};s(0,"RIFF"),o.setUint32(4,36+i,!0),s(8,"WAVE"),s(12,"fmt "),o.setUint32(16,16,!0),o.setUint16(20,3,!0),o.setUint16(22,a,!0),o.setUint32(24,t,!0),o.setUint32(28,t*a*4,!0),o.setUint16(32,a*4,!0),o.setUint16(34,32,!0),s(36,"data"),o.setUint32(40,i,!0);let l=44;for(let c=0;c<n;c++)for(let d=0;d<a;d++)o.setFloat32(l,e[d]?.[c]??0,!0),l+=4;return new Uint8Array(o.buffer)}const hs="netcomposer.lucy",Ei=1;function Gy(e){const{roundTripMs:t,nudgeMs:n,...a}=Ea(JSON.parse(JSON.stringify(e)));return{format:hs,v:Ei,...a,fx:rs(a.fx)}}function Ky(e,t){const n=Yy(t);return{...n,roundTripMs:e.roundTripMs,nudgeMs:e.nudgeMs,nextId:Math.max(n.nextId,e.nextId)}}function Yy(e){if(!e||typeof e!="object"||Array.isArray(e))throw new Error("Not a LUCY preset: expected an object.");const t=e;if(t.format!==void 0&&t.format!==hs)throw new Error(`Not a LUCY preset: format ${String(t.format)}.`);if(t.v!==void 0){if(typeof t.v!="number"||!Number.isInteger(t.v)||t.v<0)throw new Error("Not a LUCY preset: bad version.");if(t.v>Ei)throw new Error(`LUCY preset v${t.v} is newer than this LUCY (v${Ei}).`)}if(!Array.isArray(t.takes)||typeof t.bars!="number")throw new Error("Not a LUCY preset: no takes or length.");const n=Ea(t);return{...n,fx:rs(n.fx)}}function Xy(e){return e.replace(/[\\/]/g,"~")}function Qy(e,t=$a()){const n=Yl("lucy.state",t),a=Yl("lucy",t),i=typeof e?.storageKey=="function"?e.storageKey.bind(e):null;return i?{state:i("lucy.state"),files:Xy(i("lucy")),legacyState:n,legacyFiles:a}:{state:n,files:a,legacyState:n,legacyFiles:a}}function Zy(e,t,n=!0){if(!n||!t||e.state===e.legacyState)return null;try{if(t.getItem(e.state)!==null)return null;const a=t.getItem(e.legacyState);let i={...Dn,takes:[],lupa:Ai(null)};if(a)try{i=Ea(JSON.parse(a))}catch{}return t.setItem(e.state,JSON.stringify(i)),a?i.takes.map(o=>o.id):null}catch{return null}}const Jy=50,kc=(e,t)=>e.start===t.start&&e.end===t.end,Mo=e=>({start:e.start,end:e.end});class ev{constructor(t=Jy){this.depth=t}takes=new Map;of(t){let n=this.takes.get(t);return n||(n={undo:[],redo:[]},this.takes.set(t,n)),n}record(t,n,a,i="move",o){if(kc(n,a))return;const s=this.of(t);s.redo.length=0;const l=s.undo.at(-1);if(i==="held"&&l?.key&&!l.recall){l.after=Mo(a),kc(l.before,l.after)&&s.undo.pop();return}const c={before:Mo(n),after:Mo(a)};i!=="move"&&(c.key=!0),o&&(c.recall={...o}),s.undo.push(c),s.undo.length>this.depth&&s.undo.splice(0,s.undo.length-this.depth)}peek(t){return this.takes.get(t)?.undo.at(-1)??null}undo(t){const n=this.takes.get(t),a=n?.undo.pop();return!n||!a?null:(a.key=!1,n.redo.push(a),a)}redo(t){const n=this.takes.get(t),a=n?.redo.pop();return!n||!a?null:(n.undo.push(a),a)}count(t){const n=this.takes.get(t);return{undo:n?.undo.length??0,redo:n?.redo.length??0}}clear(t){this.takes.delete(t)}clearAll(){this.takes.clear()}}function _i(e){const t=e.before.start!==e.after.start,n=e.before.end!==e.after.end;return t&&n?"both":t?"start":"end"}function tv(e,t,n){return!!t.recall&&!!n&&n.id===e&&n.slot===t.recall.slot}function np(e,t,n,a=!1){const i=n==="undo"?t.before:t.after,o=n==="undo"?t.after:t.before,s=u=>vt(e,u),l=_i(t),c=n==="undo"?"back to":"again at",d=l==="both"?`Start and End ${c} ${s(i.start)}–${s(i.end)} · was ${s(o.start)}–${s(o.end)}`:l==="start"?`Start ${c} ${s(i.start)} · was ${s(o.start)}`:`End ${c} ${s(i.end)} · was ${s(o.end)}`;return a&&t.recall?`Snippet ${ea(t.recall.slot)} cancelled · ${d}`:d}function nv(e){return e?`${e} step${e===1?"":"s"} to undo`:""}const av="audio/*,.wav,.mp3,.m4a,.aac,.ogg,.oga,.flac,.aif,.aiff,.webm",xc="WAV · AIFF · FLAC · MP3 · M4A · AAC · OGG · WebM",En=8,iv=40,ov=240,rv=/\.(wav|mp3|m4a|aac|ogg|oga|flac|aif|aiff|webm)$/i;function $c(e){return e.type.startsWith("audio/")||rv.test(e.name)}function sv(e){const t=e.filter(n=>n.kind==="file");return t.length?t.some(n=>n.type.startsWith("audio/"))?"audio":t.every(n=>n.type!=="")?"other":"unknown":"none"}function lv(e){return e.replace(/\.[^./\\]{1,5}$/,"").replace(/\s+/g," ").trim().slice(0,Pi).trim()||void 0}function cv(e){const t=e.replace(/\.[^./\\]{1,5}$/,""),n=s=>Number.isFinite(s)&&s>=iv&&s<=ov,i=[...t.matchAll(/(\d{2,3}(?:\.\d+)?)\s*bpm\b/gi)].map(s=>Number(s[1])).find(n);if(i!==void 0)return i;const o=t.split(/[\s_\-.()[\]]+/).filter(s=>/^\d{2,3}$/.test(s)).map(Number);for(let s=o.length-1;s>=0;s--)if(n(o[s]))return o[s];return null}const ap=3e7,dv=e=>Math.round(e/1e6),xr=(e,t,n)=>`${e} ${t?"are":"is"} large: ${t?"they use":"it uses"} ${dv(n)} MB of this browser's storage and memory.`;function uv(e){return e>ap?xr("This take",!1,e):""}function pv(e){const t=e.filter(i=>i.bytes>ap);if(!t.length)return"";const n=t.reduce((i,o)=>i+o.bytes,0),a=t.map(i=>i.id).join(", ");return t.length===1?xr(`Take ${a}`,!1,n):xr(`Takes ${a}`,!0,n)}function hv(e,t,n){const a=d=>Math.round(d*4*ct(n)*t),i=a(1);let o=Math.min(mr,Math.max(1,Math.ceil(e/i)));for(;o>1&&a(o-1)>=e;)o--;for(;o<mr&&a(o)<e;)o++;const s=a(o),l=e>s;if(l)return{bars:o,frames:s,trimmed:l,loopBars:o};const c=Math.max(1,Math.round(e/i));return c>=o?{bars:o,frames:s,trimmed:l,loopBars:o}:{bars:o,frames:s,trimmed:l,region:{start:0,end:a(c)},loopBars:c}}function fv(e,t){const n=e/t;if(n<60)return`${n.toFixed(1)} s`;const a=Math.floor(n/60);return`${a}:${String(Math.round(n-a*60)).padStart(2,"0")}`}function mv(e){const t=`${e.fit.loopBars} bar${e.fit.loopBars===1?"":"s"}`,n=`${Math.round(e.bpm*10)/10} BPM${e.fromName?" (from its name)":""}`,a=e.fit.trimmed?`, cut at ${e.fit.bars} bars`:"",i=e.saved?"":" Kept until you reload: this browser has no file storage here.",o=uv(e.bytes??0);return`${e.fileName} is take ${e.id}: ${e.seconds}, looped as ${t} at ${n}${a}.${o?` ${o}`:""}${i}`}function gv(e){return`Couldn't read ${e}: not an audio file this browser can decode. A WAV or FLAC copy will load.`}const ca="http://www.w3.org/2000/svg";function bv(e){const t=i=>`${Number.isInteger(i)?i:i.toFixed(1)} ms`,n=e.estimate?`the ${t(e.usedMs)} estimate`:t(e.usedMs),a=Math.abs(e.lateMs);return`Recorded with ${n}; this setup measures ${t(e.nowMs)}. It plays ${t(a)} ${e.lateMs>0?"late":"early"}.`}function F(e,t,n={},...a){const i=document.createElement(e);t&&(i.className=t);for(const[o,s]of Object.entries(n))i.setAttribute(o,s);return i.append(...a),i}function ie(e,t){e.textContent!==t&&(e.textContent=t)}function we(e,t,n){n===null?e.hasAttribute(t)&&e.removeAttribute(t):e.getAttribute(t)!==n&&e.setAttribute(t,n)}function xn(e,t,n){we(e,`data-${t}`,n?"true":null)}function Mc(){const e=document.createElementNS(ca,"svg");e.setAttribute("class","lucy-wave-svg"),e.setAttribute("viewBox",`0 -1 ${Ii} 2`),e.setAttribute("preserveAspectRatio","none"),e.setAttribute("aria-hidden","true");const t=o=>{const s=document.createElementNS(ca,"path");return s.setAttribute("class",o),e.append(s),s},n=t("lucy-wave-beats"),a=t("lucy-wave-bars"),i=t("lucy-wave-env");return{svg:e,beats:n,bars:a,env:i}}function yv(){const e=document.createElementNS(ca,"svg");e.setAttribute("class","lucy-take-play-icon"),e.setAttribute("viewBox","0 0 24 24"),e.setAttribute("aria-hidden","true");const t=document.createElementNS(ca,"path");t.setAttribute("class","lucy-icon-play"),t.setAttribute("d","M7 5 L19 12 L7 19 Z");const n=document.createElementNS(ca,"path");return n.setAttribute("class","lucy-icon-stop"),n.setAttribute("d","M6 6 H18 V18 H6 Z"),e.append(t,n),e}function Ao(e){return e.map(t=>`M${Math.round(t*Ii*100)/100} -1V1`).join("")}class vv{constructor(t){this.on=t,this.el=F("div","lucy-takes"),this.list=F("div","lucy-take-list",{role:"list"});const n=F("button","nc-page-action",{type:"button","data-lucy-action":"load file"},"Load file");n.addEventListener("click",()=>this.on.load()),P("action:load file",n),this.loadCount=F("span","lucy-load-count");const a=F("div","lucy-load-row");a.append(n,this.loadCount),this.emptyLine=F("button","lucy-takes-empty",{type:"button"}),this.emptyLine.addEventListener("click",()=>this.on.load()),P("takes:empty",this.emptyLine),this.emptyLine.append(F("span","lucy-takes-empty-line lucy-for-mouse",{},"Drop an audio file here, or click to choose one."),F("span","lucy-takes-empty-line lucy-for-touch",{},"Tap to choose an audio file."),F("span","lucy-takes-empty-sub"),F("span","lucy-takes-empty-hint",{},xc)),this.slot=F("div","lucy-drop-slot",{"aria-hidden":"true"}),this.slot.append(F("span","lucy-drop-title"),F("span","lucy-drop-sub")),this.slot.hidden=!0,this.el.append(a,this.slot,this.emptyLine,this.list),document.addEventListener("pointerdown",i=>{this.openMenu&&!this.openMenu.root.querySelector(".lucy-take-more-wrap")?.contains(i.target)&&this.closeMenu()})}el;list;emptyLine;loadCount;slot;cards=new Map;live=null;openMenu=null;render(t){this.renderLive(t.live);const n=!t.takes.length&&!t.live,a=t.takes.length;if(ie(this.loadCount,a?`or drop audio here · ${a} take${a===1?"":"s"} in this browser`:"No takes yet"),this.renderSlot(t),this.emptyLine.hidden=!n||!!t.drop,n){const s=this.emptyLine.querySelector(".lucy-takes-empty-sub");s&&ie(s,`It becomes a take on the bar grid at ${t.tempo}, kept in this browser. ${t.hint}`)}const i=new Set;let o=this.live?.root??null;for(const s of t.takes){i.add(s.id);let l=this.cards.get(s.id);l||(l=this.create(s),this.cards.set(s.id,l)),this.update(l,s,t),(o?o.nextElementSibling:this.list.firstElementChild)!==l.root&&(o?o.after(l.root):this.list.prepend(l.root)),o=l.root}for(const[s,l]of this.cards)i.has(s)||(this.openMenu===l&&(this.openMenu=null),l.root.remove(),this.cards.delete(s))}renderSlot(t){const n=t.drop;if(this.slot.hidden=!n,!n)return;we(this.slot,"data-kind",n.kind==="other"?"other":"audio");const a=this.slot.querySelector(".lucy-drop-title"),i=this.slot.querySelector(".lucy-drop-sub");if(!a||!i)return;if(n.kind==="other"){ie(a,"Not an audio file"),ie(i,`LUCY loads ${xc.split(" · ").join(", ")}.`);return}const o=Math.min(n.count,En);ie(a,o<=1?`Drop to load it as Take ${n.next}`:`Drop to load ${n.count>En?`the first ${o}`:`all ${o}`} as Takes ${n.next} to ${n.next+o-1}`),ie(i,`${o<=1?"1 audio file. It lands":`${o} audio files. They land`} here, on the bar grid at ${n.bpm} BPM, kept in this browser.`)}setPlayhead(t,n){for(const a of this.cards.values()){const i=a.id===t&&n>=0;if(i){const o=n.toFixed(4);a.wave.style.getPropertyValue("--lucy-at")!==o&&a.wave.style.setProperty("--lucy-at",o)}xn(a.wave,"head",i)}}card(t){return this.cards.get(t)?.root}renderLive(t){if(!t){this.live?.root.remove(),this.live=null;return}if(!this.live){const o=F("span","lucy-take-live-label",{"aria-live":"polite"}),s=F("button","nc-page-action lucy-take-action",{type:"button"},"Cancel");s.addEventListener("click",()=>this.on.cancelRecording()),P("take:cancel",s,s);const{svg:l,bars:c,env:d}=Mc(),u=F("span","lucy-take-count",{"aria-hidden":"true",hidden:""}),p=F("div","lucy-take-wave",{"data-live":"true"},l,u),f=F("span","lucy-take-name lucy-take-name-live",{},"New take"),m=F("article","lucy-take",{"data-live":"true",role:"listitem","aria-label":"Recording"},F("div","lucy-take-hd",{},f,o,F("div","lucy-take-actions",{},s)),p);P("take:recording",o),this.list.prepend(m),this.live={root:m,label:o,count:u,env:d,bars:c,drawn:""}}ie(this.live.label,t.label);const n=t.count??null;this.live.count.hidden=n===null,ie(this.live.count,n===null?"":String(n));const a=t.bars.join(",");this.live.bars.dataset.key!==a&&(this.live.bars.dataset.key=a,this.live.bars.setAttribute("d",Ao(t.bars)));const i=t.peaks?`${t.filled}`:"";i!==this.live.drawn&&(this.live.drawn=i,this.live.env.setAttribute("d",t.peaks?Ql(t.peaks,t.filled):"")),this.list.firstElementChild!==this.live.root&&this.list.prepend(this.live.root)}create(t){const n=t.id,a=F("h3","lucy-take-name",{tabindex:"0"}),i=F("span","lucy-take-region nc-readout"),o=(q,ne)=>{const Ue=F("button","nc-page-action lucy-take-action",{type:"button","data-take-action":ne},q);return P(`take:${ne}`,Ue,Ue),Ue},s=F("button","lucy-take-play",{type:"button","data-take-action":"play","aria-label":"Play","aria-pressed":"false"},yv());P("take:play",s,s);const l=F("span","lucy-take-source");P("take:source",l);const c=F("span","lucy-take-source lucy-take-rights");P("take:rights",c);const d=o("Send to Sampler","send"),u=F("button","nc-page-action lucy-take-action lucy-take-more",{type:"button","aria-haspopup":"menu","aria-expanded":"false","aria-label":"More actions","data-take-action":"more"},"⋯");P("take:more",u,u);const p=o("↶ Undo","undo");p.setAttribute("aria-label","Undo the last Start or End move"),p.hidden=!0;const f=F("button","lucy-take-menu-item",{type:"button",role:"menuitem","data-take-action":"download"},"Download WAV"),m=F("button","lucy-take-menu-item",{type:"button",role:"menuitem","data-take-action":"delete"},"Delete");P("take:download",f,f),P("take:delete",m,m);const g=F("div","lucy-take-menu",{role:"menu"},f,m);g.hidden=!0;const b=F("div","lucy-take-actions",{},d,p,F("span","lucy-take-more-wrap",{},u,g)),{svg:h,env:y}=Mc(),x=q=>{const ne=F("div","lucy-take-marker",{role:"slider",tabindex:"0","data-marker":q,"aria-orientation":"horizontal"});return P(`take:${q}`,ne,ne),ne},w={start:x("start"),end:x("end")},E=F("span","lucy-take-wave-empty"),T=F("div","lucy-take-barnums",{"aria-hidden":"true"}),k=F("div","lucy-take-wave",{role:"group"},T,h,F("div","lucy-take-dim",{"data-side":"start"}),F("div","lucy-take-dim",{"data-side":"end"}),F("div","lucy-take-playhead",{"aria-hidden":"true"},F("span","lucy-take-playhead-line")),w.start,w.end,E);k.style.setProperty("--lucy-at","-1"),k.tabIndex=0,k.dataset.lucyEdit="",P("take:wave",k);const v=q=>{const ne=F("span","lucy-take-fact",{"data-fact":q});return P(`take:fact:${q}`,ne),ne},$={bars:v("bars"),secs:v("secs"),bpm:v("bpm"),chans:v("chans"),rate:v("rate"),when:v("when")},A=F("span","lucy-take-snap-label",{id:`lucy-snap-${n}`},"Snap"),C=F("span","nc-choice-row lucy-take-snap",{role:"radiogroup","aria-labelledby":`lucy-snap-${n}`});for(const q of Jt){const ne=F("button","nc-choice lucy-take-snap-opt",{type:"button",role:"radio","data-snap":q,"aria-checked":"false",tabindex:"-1"},yr[q]);ne.addEventListener("click",()=>this.on.setSnap(n,q)),C.append(ne)}C.addEventListener("keydown",q=>{const ne=q.key==="ArrowRight"||q.key==="ArrowDown"?1:q.key==="ArrowLeft"||q.key==="ArrowUp"?-1:0;if(!ne)return;q.preventDefault();const Ue=Jt.indexOf(wt(Re.meta)),ht=Jt[(Ue+ne+Jt.length)%Jt.length]??"beat";this.on.setSnap(n,ht),C.querySelector(`[data-snap="${ht}"]`)?.focus()}),P("take:snap",A,C);const N=F("span","lucy-take-snap-label",{id:`lucy-norm-${n}`},"Normalize"),W=Ir({checked:t.normalize?.on===!0,labelledBy:`lucy-norm-${n}`,onChange:q=>this.on.setNormalize(n,q)});W.el.classList.add("lucy-take-norm");const R=F("span","lucy-take-norm-gain");P("take:normalize",N,W.el),P("take:normalize-gain",R);const j=F("span","lucy-take-snap-label",{id:`lucy-timing-${n}`},"Timing"),O=q=>{const ne=F("button","lucy-take-timing-step",{type:"button","aria-label":q<0?"Earlier":"Later","aria-describedby":`lucy-timing-${n}`},q<0?"◀":"▶");return ne.addEventListener("click",Ue=>this.on.setShift(n,Yu(Re.meta.shiftMs??0,q,Ue.shiftKey))),ne},te=O(-1),Q=O(1),ee=F("span","lucy-take-timing-value",{"aria-live":"polite"},"0 ms");ee.addEventListener("dblclick",()=>this.on.setShift(n,0)),P("take:timing",j,te,Q,ee);const V=F("span","lucy-take-timing-text"),Ft=F("button","lucy-take-timing-match",{type:"button"},"Match calibration");Ft.addEventListener("click",()=>this.on.matchTiming(n));const mn=F("button","lucy-take-timing-quiet",{type:"button"},"Not now");mn.addEventListener("click",()=>this.on.dismissTiming(n));const gn=F("button","lucy-take-timing-quiet",{type:"button"},"Undo");gn.addEventListener("click",()=>this.on.undoTiming(n));const Gi=F("div","lucy-take-timing-note",{role:"status"},V,F("span","lucy-take-timing-actions",{},Ft,mn,gn));Gi.hidden=!0;const Ip=F("div","lucy-take-facts nc-readout",{},...Object.values($),F("span","lucy-take-norm-wrap",{},N,W.el,R),F("span","lucy-take-timing",{},j,te,ee,Q),F("span","lucy-take-snap-wrap",{},A,C)),Ki=F("div","lucy-take-picker");Ki.hidden=!0;const Yi=F("p","lucy-take-note",{"aria-live":"polite"});Yi.hidden=!0;const Na=F("article","lucy-take",{role:"listitem","data-take":String(n)},F("div","lucy-take-hd",{},s,F("div","lucy-take-title",{},a,l,c,i),b),k,Ip,Gi,Ki,Yi);P("take:card",null,Na),P("take:name",a),P("take:region",i);const Re={id:n,root:Na,name:a,region:i,play:s,sourcePill:l,rightsPill:c,barNums:T,send:d,more:u,undo:p,menu:g,download:f,remove:m,wave:k,env:y,empty:E,markers:w,facts:$,snap:C,normalize:W,normGain:R,timing:{earlier:te,value:ee,later:Q},timingNote:{root:Gi,text:V,match:Ft,notNow:mn,undo:gn},picker:Ki,note:Yi,drawn:"none",gridKey:"",meta:t,draft:null,editing:!1};Na.addEventListener("click",q=>{q.target.closest("button, select, input, label, [role=slider], .lucy-take-picker")||this.on.select(n)}),s.addEventListener("click",()=>this.on.play(n)),s.addEventListener("pointerdown",()=>this.on.preload?.(n));let Xi=null;k.addEventListener("pointerdown",q=>{Xi=q.target.closest(".lucy-take-marker")?null:{x:q.clientX,y:q.clientY}}),k.addEventListener("click",q=>{const ne=Xi;Xi=null,!(!ne||!this.on.openEditor||!Re.meta.frames)&&(Math.hypot(q.clientX-ne.x,q.clientY-ne.y)>4||this.on.openEditor(n))}),k.addEventListener("keydown",q=>{q.target!==k||q.key!=="Enter"&&q.key!==" "||(q.preventDefault(),this.on.openEditor?.(n))}),d.addEventListener("click",()=>this.on.openSend(n)),p.addEventListener("click",()=>this.on.undo?.(n)),Na.addEventListener("keydown",q=>{!(q.metaKey||q.ctrlKey)||q.altKey||q.key.toLowerCase()!=="z"||q.target instanceof HTMLInputElement||q.target instanceof HTMLSelectElement||(q.preventDefault(),q.stopPropagation(),q.shiftKey?this.on.redo?.(n):this.on.undo?.(n))}),u.addEventListener("click",()=>this.openMenu===Re?this.closeMenu():this.showMenu(Re)),g.addEventListener("keydown",q=>{q.key==="Escape"&&(this.closeMenu(),u.focus())}),f.addEventListener("click",()=>{this.closeMenu(),this.on.download(n)}),m.addEventListener("click",()=>{this.closeMenu(),this.on.remove(n)});const qs=()=>{if(Re.editing)return;Re.editing=!0;const q=F("input","lucy-take-rename",{type:"text",maxlength:"40","aria-label":`Rename ${Le(Re.meta)}`,value:Le(Re.meta)});a.replaceWith(q),q.focus(),q.select();let ne=!1;const Ue=ht=>{ne||(ne=!0,Re.editing=!1,q.replaceWith(a),ht&&this.on.rename(n,q.value),a.focus())};q.addEventListener("keydown",ht=>{ht.key==="Enter"?(ht.preventDefault(),Ue(!0)):ht.key==="Escape"&&(ht.preventDefault(),Ue(!1))}),q.addEventListener("blur",()=>Ue(!0))};a.addEventListener("dblclick",qs),a.addEventListener("keydown",q=>{(q.key==="Enter"||q.key==="F2")&&(q.preventDefault(),qs())});for(const q of["start","end"])this.bindMarker(Re,q);return Re}showMenu(t){this.closeMenu(),this.openMenu=t,t.menu.hidden=!1,t.more.setAttribute("aria-expanded","true"),t.menu.querySelector("button:not(:disabled)")?.focus()}closeMenu(){const t=this.openMenu;t&&(this.openMenu=null,t.menu.hidden=!0,t.more.setAttribute("aria-expanded","false"))}bindMarker(t,n){const a=t.markers[n],i=()=>({...t.meta,region:t.draft??t.meta.region}),o=l=>{const c=t.wave.getBoundingClientRect();return(l-c.left)/Math.max(1,c.width)*t.meta.frames},s=(l,c,d="move")=>{t.draft=c?null:l,this.paintRegion(t,l),this.on.setRegion(t.id,l,c,d)};a.addEventListener("pointerdown",l=>{if(l.button!==0)return;l.preventDefault(),a.setPointerCapture(l.pointerId),a.focus(),t.root.dataset.dragging="true";let c=null;const d=p=>{const f=i(),m=o(p.clientX),g=wt(f),b=p.altKey?m:Uu(f,m,g,g==="zero"?this.on.zeros?.(f.id)??null:null);c=nn(f,n,b),s(c,!1)},u=p=>{a.removeEventListener("pointermove",d),a.removeEventListener("pointerup",u),a.removeEventListener("pointercancel",u),t.root.removeAttribute("data-dragging");try{a.releasePointerCapture(p.pointerId)}catch{}c&&s(c,!0)};a.addEventListener("pointermove",d),a.addEventListener("pointerup",u),a.addEventListener("pointercancel",u)}),a.addEventListener("dblclick",()=>{const l=i();s(nn(l,n,n==="start"?0:l.frames),!0)}),a.addEventListener("keydown",l=>{const c=i();let d=null;const u=wt(c),p=u==="zero"?this.on.zeros?.(c.id)??null:null;l.key==="ArrowLeft"||l.key==="ArrowDown"?d=vr(c,n,-1,u,l.shiftKey,p):l.key==="ArrowRight"||l.key==="ArrowUp"?d=vr(c,n,1,u,l.shiftKey,p):l.key==="Home"?d=nn(c,n,0):l.key==="End"&&(d=nn(c,n,c.frames)),d&&(l.preventDefault(),s(d,!0,l.repeat?"held":"key"))})}paintRegion(t,n){const a={...t.meta,region:n},i=Math.max(1,a.frames);t.wave.style.setProperty("--lucy-start",(n.start/i).toFixed(5)),t.wave.style.setProperty("--lucy-end",(n.end/i).toFixed(5)),ie(t.region,ky(a,n).replace(/(?<![·→]) (?![·→])/g," "));const o=s=>(s/a.sampleRate).toFixed(2);for(const s of["start","end"]){const l=t.markers[s],c=n[s];we(l,"aria-label",`${s==="start"?"Start":"End"} of ${Le(a)}`),we(l,"aria-valuemin","0"),we(l,"aria-valuemax",o(a.frames)),we(l,"aria-valuenow",o(c)),we(l,"aria-valuetext",xy(a,s,c))}}update(t,n,a){t.meta=n;const i=n.id,o=Le(n);t.editing||ie(t.name,o),we(t.root,"aria-label",o);const s=a.selected===i,l=a.playing===i;xn(t.root,"selected",s),xn(t.root,"playing",l),we(t.root,"aria-current",s?"true":null),we(t.play,"aria-label",`${l?"Stop":"Play"} ${o}`),we(t.play,"aria-pressed",l?"true":"false");const c=a.peaks(i),d=c===null;xn(t.root,"missing",d),xn(t.root,"loading",c===void 0),t.drawn!==c&&(t.drawn=c,t.env.setAttribute("d",c?Ql(c):"")),ie(t.empty,d?"Not in this browser":""),we(t.wave,"aria-label",d?`${o}: audio not in this browser`:`${o}: waveform`);const u=`${n.bpm}:${n.sampleRate}:${n.frames}`;if(t.gridKey!==u){t.gridKey=u;const x=My(n),w=t.wave.querySelector(".lucy-wave-beats"),E=t.wave.querySelector(".lucy-wave-bars");w?.setAttribute("d",Ao(x.beats)),E?.setAttribute("d",Ao(x.bars)),t.barNums.replaceChildren(...[0,...x.bars].map((T,k)=>{const v=F("span","lucy-take-barnum",{},String(k+1));return v.style.setProperty("--lucy-x",T.toFixed(5)),v}))}for(const x of Object.values(t.markers))x.hidden=d;t.draft||this.paintRegion(t,Te(n));const p=n.frames/n.sampleRate;ie(t.sourcePill,qy[ps(n)]),ie(t.rightsPill,Xu(n)?"Unknown rights":""),ie(t.facts.bars,`${n.bars} bar${n.bars===1?"":"s"}`),ie(t.facts.secs,`${p.toFixed(1)} s`),ie(t.facts.bpm,`${Math.round(n.bpm*10)/10} BPM`),ie(t.facts.chans,n.channels===2?"Stereo":"Mono"),ie(t.facts.rate,`${Math.round(n.sampleRate/100)/10} kHz`),ie(t.facts.when,U0(n.created,a.now)),we(t.facts.when,"title",V0(n.created)||null);const f=wt(n);for(const x of t.snap.querySelectorAll("[data-snap]")){const w=x.dataset.snap===f;we(x,"aria-checked",w?"true":"false"),we(x,"tabindex",w?"0":"-1"),x.disabled=d}const m=n.normalize;t.normalize.checked!==(m?.on===!0)&&t.normalize.set(m?.on===!0),t.normalize.el.disabled=d,ie(t.normGain,m?.on?Nu(m.gainDb):""),xn(t.root,"normalized",m?.on===!0);const g=n.shiftMs??0;ie(t.timing.value,us(g)),we(t.timing.value,"data-moved",g?"":null),we(t.timing.value,"title",g?"Double-click: back to 0 ms":null),t.timing.earlier.disabled=d||g<=-jn,t.timing.later.disabled=d||g>=jn;const b=a.timingDone?.take===i?a.timingDone.text:"",h=b?null:a.timing(n);t.timingNote.root.hidden=!b&&!h,t.timingNote.match.hidden=!h,t.timingNote.notNow.hidden=!h,t.timingNote.undo.hidden=!b,ie(t.timingNote.text,b||(h?bv(h):"")),t.undo.hidden=!(a.undoSteps?.(i)??0),t.send.hidden=!a.canSend,ie(t.send,`Send to ${a.sendName}`),t.send.disabled=d,t.download.disabled=d,t.play.disabled=d,this.renderPicker(t,a);const y=a.sendNote?.take===i?a.sendNote.text:"";t.note.hidden=!y,ie(t.note,y)}renderPicker(t,n){const a=n.picker?.take===t.id&&n.canSend?n.picker:null;if(t.picker.hidden=!a,t.send.hidden=t.send.hidden||!!a,!a){t.picker.firstChild&&t.picker.replaceChildren();return}const i=a.receivers.find(u=>u.instance===a.to)??a.receivers[0],o=JSON.stringify([a.receivers.map(u=>[u.instance,u.targets.map(p=>p.id)]),a.to]);if(t.picker.dataset.key!==o){t.picker.dataset.key=o,t.picker.replaceChildren();const u=(h,y,x,w,E)=>{const T=`lucy-${h}-${t.id}`,k=F("select","nc-select lucy-take-pick",{id:T,"data-pick":h});for(const $ of w)k.append(F("option","",{value:$.value},$.label));k.addEventListener("change",()=>E(k.value));const v=F("label","lucy-take-snap-label",{for:T},y);P(x,v,k),t.picker.append(F("span","lucy-take-pick-wrap",{},v,k))};a.receivers.length>1&&u("send-to","Sampler","send-to",a.receivers.map(h=>({value:h.instance,label:h.name})),h=>this.on.pickTo(h)),u("send-pad",i?.label??"Pad","send-pad",(i?.targets??[]).map(h=>({value:h.id,label:h.name})),h=>this.on.pickTarget(h));const p=`lucy-send-name-${t.id}`,f=F("input","lucy-take-pick-name",{id:p,type:"text","data-pick":"send-name",placeholder:a.defaultName,maxlength:"60",autocomplete:"off",spellcheck:"false"});f.addEventListener("input",()=>this.on.pickName(f.value)),f.addEventListener("keydown",h=>{h.key==="Enter"?(h.preventDefault(),this.on.send()):h.key==="Escape"&&(h.preventDefault(),this.on.cancelSend())});const m=F("label","lucy-take-snap-label",{for:p},"Name");P("send-name",m,f),t.picker.append(F("span","lucy-take-pick-wrap",{},m,f));const g=F("button","nc-page-action lucy-take-action",{type:"button","data-take-action":"send-go"},"Send");g.addEventListener("click",()=>this.on.send()),P("send-go",g,g);const b=F("button","nc-page-action lucy-take-action",{type:"button","data-take-action":"send-cancel"},"Cancel");b.addEventListener("click",()=>this.on.cancelSend()),P("send-cancel",b,b),t.picker.append(g,b)}const s=t.picker.querySelector('[data-pick="send-to"]');s&&s.value!==a.to&&(s.value=a.to);const l=t.picker.querySelector('[data-pick="send-pad"]');l&&l.value!==a.target&&(l.value=a.target);const c=t.picker.querySelector('[data-pick="send-name"]');c&&(c.value!==a.name&&document.activeElement!==c&&(c.value=a.name),c.placeholder=a.defaultName,c.disabled=a.sending);const d=t.picker.querySelector('[data-take-action="send-go"]');d&&(ie(d,a.sending?"Sending…":"Send"),d.disabled=a.sending)}}const wv=.01;function kv(e){const t=e.reduce((i,o)=>Math.max(i,o.length),0),n=[];let a=0;for(let i=0;i<t;i++){let o=0;for(const s of e)o+=s[i]??0;i>0&&a<0&&o>=0&&n.push(i),a=o}return Int32Array.from(n)}function Eo(e,t){let n=0,a=e.length;for(;n<a;){const i=n+a>>1;(e[i]??0)<t?n=i+1:a=i}return n}function xv(e,t,n=Math.round(wv*t)){return{nearest(a){const i=Eo(e,a);let o=null;for(const s of[i-1,i]){const l=e[s];if(l===void 0)continue;const c=Math.abs(l-a);c<=n&&(o===null||c<Math.abs(o-a))&&(o=l)}return o},next(a,i){const o=Math.round(a);return i>0?e[Eo(e,o+1)]??null:e[Eo(e,o)-1]??null}}}function ip(e,t){return xv(kv(e),t)}const Si=typeof navigator<"u"&&/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent),$v=Si?"⌘Z":"Ctrl+Z",Mv=Si?"⇧⌘Z":"Ctrl+Shift+Z";function D(e,t={},...n){const a=document.createElement(e);for(const[i,o]of Object.entries(t))a.setAttribute(i,o);return a.append(...n),a}const Ye=(e,t)=>P(t,e),it=(e,t,n)=>e<t?t:e>n?n:e,en=[1,2,4,8,16,32,64,128],ja=en[en.length-1],Av=e=>`${e%1?e.toFixed(1):e}×`,Ha=9;class Ev{constructor(t){this.host=t,this.wave=D("canvas",{class:"lucy-ted-wave","aria-hidden":"true"}),this.live=D("canvas",{class:"lucy-ted-live","aria-hidden":"true"}),this.labels=D("div",{class:"lucy-ted-labels","aria-hidden":"true"}),this.ghosts=D("div",{class:"lucy-ted-ghosts","data-lucy-ted":"ghosts","aria-hidden":"true"}),this.startTag=D("button",{type:"button",class:"lucy-ted-tag","data-lucy-ted":"start","aria-label":"Start"},"Start"),this.endTag=D("button",{type:"button",class:"lucy-ted-tag","data-lucy-ted":"end","aria-label":"End"},"End"),Ye(this.startTag,"editor:start"),Ye(this.endTag,"editor:end"),this.hint=D("span",{class:"lucy-ted-hint","data-lucy-ted":"hint"},""),this.stage=D("div",{class:"lucy-ted-stage","data-lucy-ted":"stage",role:"group","aria-label":"Waveform"},this.wave,this.live,this.labels,this.ghosts,this.startTag,this.endTag,this.hint),this.over=D("canvas",{class:"lucy-ted-over","aria-hidden":"true"}),this.frame=D("div",{class:"lucy-ted-frame","data-lucy-ted":"frame"});const n=D("div",{class:"lucy-ted-strip","data-lucy-ted":"strip"},this.over,this.frame);Ye(n,"editor:overview"),this.zoomRow=D("div",{class:"lucy-ted-zoom",role:"group","aria-label":"Zoom"}),this.head=D("div",{class:"lucy-ted-head"}),this.controls=D("div",{class:"lucy-ted-ctl"}),this.foot=D("div",{class:"lucy-ted-foot"}),this.dialog=D("div",{class:"lucy-ted",role:"dialog","aria-modal":"true","aria-label":"Take","data-lucy-ted":"dialog",tabindex:"-1"},this.head,this.stage,D("div",{class:"lucy-ted-ov"},n,this.zoomRow),this.controls,this.foot),this.el=D("div",{class:"lucy-ted-scrim","data-lucy-ted":"scrim",hidden:""},this.dialog),this.el.addEventListener("pointerdown",a=>{a.target===this.el&&this.host.close()}),this.el.addEventListener("wheel",a=>{if(a.defaultPrevented)return;const i=this.dialog,o=i.contains(a.target),s=a.deltaY<0?i.scrollTop>0:i.scrollTop+i.clientHeight<i.scrollHeight-1;(!o||!s)&&a.preventDefault()},{passive:!1}),this.dialog.addEventListener("keydown",a=>this.key(a)),document.addEventListener("keydown",a=>{!this.isOpen||a.key!=="Escape"||this.dialog.contains(a.target)||(a.preventDefault(),a.stopPropagation(),this.host.close())},!0),this.wireStage(),this.wireStrip(n),this.wireTag(this.startTag,"start"),this.wireTag(this.endTag,"end");for(const a of[this.startTag,this.endTag])a.addEventListener("animationend",()=>a.removeAttribute("data-glow"));typeof ResizeObserver<"u"&&new ResizeObserver(()=>{this.waveKey="",this.paint()}).observe(this.stage)}el;isOpen=!1;dialog;stage;wave;live;over;frame;startTag;endTag;labels;ghosts;ghostOn=!1;glowAt=0;head;zoomRow;hint;controls;foot;zoom=1;view=0;drag=null;dragging=null;touches=new Map;raf=0;waveKey="";controlsKey="";colours=null;lastFocus=null;open(){if(!this.host.take())return!1;this.lastFocus=document.activeElement,this.isOpen=!0,this.el.hidden=!1,this.zoom=1,this.view=0,this.waveKey="",this.controlsKey="",this.sendMenu="closed",this.colours=null,this.drag=null,this.dragging=null,this.ghostOn=!1,this.glowAt=this.host.history?.()?.moved?.at??0,this.refresh(),document.documentElement.dataset.lucyTedOpen="",this.dialog.focus({preventScroll:!0}),this.intoView();const t=()=>{if(!this.isOpen)return;this.paintLive();const n=this.host.take();n&&this.host.snippets?.()?.queued!=null?this.updateSnippets(n.meta):n&&this.queuedShown&&this.updateSnippets(n.meta),this.queuedShown=this.host.snippets?.()?.queued!=null,this.raf=requestAnimationFrame(t)};return this.raf=requestAnimationFrame(t),!0}close(){this.isOpen&&(this.isOpen=!1,this.el.hidden=!0,delete document.documentElement.dataset.lucyTedOpen,cancelAnimationFrame(this.raf),this.lastFocus instanceof HTMLElement&&this.lastFocus.focus({preventScroll:!0}))}intoView(){const t=document.documentElement;if(!t.hasAttribute("data-nc-hosted"))return;const n=Number.parseFloat(getComputedStyle(t).getPropertyValue("--nc-host-height"));if(!Number.isFinite(n))return;let a=0;try{a=window.parent?.innerHeight??0}catch{a=0}const i=Number.parseFloat(getComputedStyle(this.el).paddingTop)*2||0,o=Math.min(this.dialog.scrollHeight+i,a||Number.POSITIVE_INFINITY);n+1>=o||t.scrollIntoView({block:"start",behavior:"instant"})}refresh(){if(!this.isOpen)return;const t=this.host.take();if(!t){this.host.close();return}this.renderHead(t.meta),this.renderZoom();const n=t.meta,a=JSON.stringify([n.id,wt(n),n.normalize?.on??!1]);a!==this.controlsKey?(this.controlsKey=a,this.renderControls(n),this.renderFoot()):this.updateReadouts(n),this.updateUndo();const i=wt(n);this.hint.textContent=i==="off"?"Drag Start or End anywhere · ⌘-scroll to zoom · ⌥-drag moves the region":i==="zero"?"Start and End snap to the nearest zero crossing · hold ⌘ to place freely · ⌥-drag moves the region":`Start and End snap to the ${yr[i].toLowerCase()} · hold ⌘ to place freely · ⌥-drag moves the region`,this.paint()}queuedShown=!1;zeroCache=null;zeros(){const t=this.host.take();return t?.data.length?(this.zeroCache?.data!==t.data&&(this.zeroCache={data:t.data,finder:ip(t.data,t.meta.sampleRate)}),this.zeroCache.finder):null}region(t){return this.dragging??Te(t)}x(t,n){return(t-this.view)*this.zoom*n}f(t,n){return this.view+t/n/this.zoom}setView(t,n=this.zoom){this.zoom=it(n,1,ja),this.view=it(t,0,1-1/this.zoom),this.waveKey="";const a=this.zoomRow.contains(document.activeElement);this.renderZoom(),(a||document.activeElement===document.body)&&this.dialog.focus({preventScroll:!0}),this.paint()}zoomAt(t,n){const a=this.stage.clientWidth||1,i=this.f(n,a),o=it(this.zoom*t,1,ja);this.setView(i-n/a/o,o)}zoomStep(t){const n=en.findIndex(i=>i>=this.zoom-1e-6),a=t>0?en[Math.min(en.length-1,n+((en[n]??1)>this.zoom+1e-6?0:1))]:en[Math.max(0,n-1)];this.zoomAt((a??this.zoom)/this.zoom,(this.stage.clientWidth||1)/2)}zoomToRegion(){const t=this.host.take();if(!t)return;const n=this.region(t.meta),a=n.start/t.meta.frames,i=n.end/t.meta.frames,o=Math.max(.002,i-a)*1.25,s=it(1/o,1,ja);this.setView((a+i)/2-.5/s,s)}wireStage(){const t=this.stage;t.addEventListener("pointerdown",a=>{if(a.target.closest(".lucy-ted-tag"))return;const i=this.host.take();if(!i)return;t.setPointerCapture(a.pointerId),this.touches.set(a.pointerId,a.clientX);const o=t.getBoundingClientRect(),s=o.width||1,l=a.clientX-o.left;if(this.touches.size===2){const[m,g]=[...this.touches.values()];this.drag={kind:"pinch",x0:((m??0)+(g??0))/2-o.left,start0:0,end0:0,view0:this.view,zoom0:this.zoom,dist0:Math.max(10,Math.abs((m??0)-(g??0)))};return}const c=this.region(i.meta),d=i.meta.frames,u=this.x(c.start/d,s),p=this.x(c.end/d,s),f={x0:a.clientX,start0:c.start,end0:c.end,view0:this.view};a.altKey&&l>u&&l<p?this.drag={kind:"move",...f}:Math.abs(l-u)<=Ha?this.drag={kind:"start",...f}:Math.abs(l-p)<=Ha?this.drag={kind:"end",...f}:this.drag={kind:"pan",...f},t.dataset.dragging=this.drag.kind}),t.addEventListener("pointermove",a=>{this.touches.has(a.pointerId)&&this.touches.set(a.pointerId,a.clientX);const i=this.drag,o=this.host.take();if(!i||!o){this.hover(a);return}const s=t.clientWidth||1;if(i.kind==="pinch"){const[c,d]=[...this.touches.values()],u=Math.max(10,Math.abs((c??0)-(d??0))),p=it((i.zoom0??1)*(u/(i.dist0??u)),1,ja),f=i.view0+i.x0/s/(i.zoom0??1);this.setView(f-i.x0/s/p,p);return}const l=(a.clientX-i.x0)/s/this.zoom*o.meta.frames;i.kind==="pan"?this.setView(i.view0-(a.clientX-i.x0)/s/this.zoom):i.kind!=="frame"&&this.dragRegion(i.kind,i.start0,i.end0,l,o.meta,a.metaKey||a.ctrlKey)});const n=a=>{this.touches.delete(a.pointerId),this.land(),delete t.dataset.dragging};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("wheel",a=>{const i=t.getBoundingClientRect();if(a.ctrlKey||a.metaKey)a.preventDefault(),this.zoomAt(Math.exp(-a.deltaY*.01),a.clientX-i.left);else if(this.zoom>1&&(Math.abs(a.deltaX)>Math.abs(a.deltaY)||a.shiftKey)){a.preventDefault();const o=a.shiftKey&&!a.deltaX?a.deltaY:a.deltaX;this.setView(this.view+o/(i.width||1)/this.zoom)}},{passive:!1})}land(){const t=this.dragging,n=this.drag?.kind;this.drag=null,this.dragging=null,t&&(n==="start"||n==="end"||n==="move")&&this.host.setRegion(t,!0)}hover(t){const n=this.host.take();if(!n)return;const a=this.stage.getBoundingClientRect(),i=a.width||1,o=t.clientX-a.left,s=this.region(n.meta),l=Math.abs(o-this.x(s.start/n.meta.frames,i))<=Ha||Math.abs(o-this.x(s.end/n.meta.frames,i))<=Ha;this.stage.dataset.near=l?"true":"false"}dragRegion(t,n,a,i,o,s){const l=s?"off":wt(o),c=l==="zero"?this.zeros():null,d=p=>Uu(o,p,l,c);let u;if(t==="move"&&c){const p=a-n,f=d(it(n+i,0,o.frames-p)),m=d(it(a+i,p,o.frames));if(m-f<ma(o))return;u={start:Math.round(f),end:Math.round(m)}}else if(t==="move"){const p=a-n,f=it(d(n+i),0,o.frames-p);u={start:Math.round(f),end:Math.round(f+p)}}else{const p={...o,region:{start:n,end:a}};if(u=nn(p,t,d((t==="start"?n:a)+i)),u.end-u.start<ma(o))return}this.dragging=u,this.host.setRegion(u,!1),this.paint(),this.updateReadouts(o)}wireTag(t,n){t.addEventListener("pointerdown",i=>{const o=this.host.take();if(!o)return;i.stopPropagation(),t.setPointerCapture(i.pointerId);const s=this.region(o.meta);this.drag={kind:i.altKey?"move":n,x0:i.clientX,start0:s.start,end0:s.end,view0:this.view},this.stage.dataset.dragging=this.drag.kind}),t.addEventListener("pointermove",i=>{const o=this.drag,s=this.host.take();if(!o||!s||o.kind!==n&&o.kind!=="move")return;const l=this.stage.clientWidth||1;this.dragRegion(o.kind,o.start0,o.end0,(i.clientX-o.x0)/l/this.zoom*s.meta.frames,s.meta,i.metaKey||i.ctrlKey)});const a=()=>{this.land(),delete this.stage.dataset.dragging};t.addEventListener("pointerup",a),t.addEventListener("pointercancel",a),t.addEventListener("keydown",i=>{const o=this.host.take();if(!o)return;const s=i.key==="ArrowLeft"?-1:i.key==="ArrowRight"?1:0;if(!s)return;i.preventDefault();const l=wt(o.meta),c=l==="zero"?this.zeros():null;this.host.setRegion(vr(o.meta,n,s,l,i.shiftKey,c),!0,i.repeat?"held":"key")})}wireStrip(t){t.addEventListener("pointerdown",a=>{const i=t.getBoundingClientRect(),o=(a.clientX-i.left)/(i.width||1);t.setPointerCapture(a.pointerId),(o<this.view||o>this.view+1/this.zoom)&&this.setView(o-.5/this.zoom),this.drag={kind:"frame",x0:a.clientX,start0:0,end0:0,view0:this.view}}),t.addEventListener("pointermove",a=>{this.drag?.kind==="frame"&&this.setView(this.drag.view0+(a.clientX-this.drag.x0)/(t.clientWidth||1))});const n=()=>{this.drag?.kind==="frame"&&(this.drag=null)};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n)}key(t){t.key==="Escape"&&this.sendMenu!=="closed"?(t.preventDefault(),this.sendMenu="closed",this.renderFoot(),this.foot.querySelector('[data-lucy-ted="send"]')?.focus()):t.key==="Escape"?(t.preventDefault(),this.host.close()):(t.metaKey||t.ctrlKey)&&!t.altKey&&t.key.toLowerCase()==="z"&&this.host.history&&!(t.target instanceof HTMLInputElement)?(t.preventDefault(),this.drag&&this.land(),t.shiftKey?this.host.redo?.():this.host.undo?.()):yc(t.code)!==null&&!t.metaKey&&!t.ctrlKey&&this.host.snippets&&!(t.target instanceof HTMLInputElement)?(t.preventDefault(),this.snippetClick(yc(t.code)??0,t)):(t.key==="="||t.key==="+")&&!t.metaKey&&!t.ctrlKey?(t.preventDefault(),this.zoomStep(1)):t.key==="-"&&!t.metaKey&&!t.ctrlKey&&(t.preventDefault(),this.zoomStep(-1)),t.stopPropagation()}renderHead(t){const n=D("button",{type:"button",class:"lucy-ted-x","aria-label":"Close"},"×");n.addEventListener("click",()=>this.host.close());const a=t.frames/t.sampleRate;this.head.replaceChildren(D("span",{class:"lucy-ted-brand"},"LUCY"),D("span",{class:"lucy-ted-take"},`Take ${t.id}`),D("span",{class:"lucy-ted-file","data-lucy-ted":"name"},Le(t)===`Take ${t.id}`?"":Le(t)),D("span",{class:"lucy-ted-meta"},`${t.bars} bar${t.bars===1?"":"s"} · ${a.toFixed(2)} s · ${Math.round(t.bpm)} BPM`),n)}renderZoom(){const t=(n,a,i,o="")=>{const s=D("button",{type:"button",class:`lucy-ted-zb ${o}`,"aria-label":a},n);return s.addEventListener("click",i),s};this.zoomRow.replaceChildren(t("−","Zoom out",()=>this.zoomStep(-1),"lucy-ted-zsign"),D("span",{class:"lucy-ted-zlevel","data-lucy-ted":"zoom"},Av(this.zoom)),t("+","Zoom in",()=>this.zoomStep(1),"lucy-ted-zsign"),D("i",{class:"lucy-ted-sep"}),t("Fit","Show the whole take",()=>this.setView(0,1)),t("Region","Zoom to the part that plays",()=>this.zoomToRegion()))}renderControls(t){const n=[],a=(p,f,m,g,b)=>{const h=D("span",{class:"lucy-ted-k"},f);Ye(h,p),n.push(h,D("div",{class:"lucy-ted-v","data-lucy-ted":b},m),D("div",{class:"lucy-ted-read","data-lucy-ted":`${b}-read`},g))},i=p=>D("div",{class:"lucy-ted-ticks",role:"radiogroup","aria-label":p}),o=(p,f,m,g)=>{const b=D("button",{type:"button",role:"radio",class:"lucy-ted-tick","aria-checked":String(f),"data-value":m},p);return b.addEventListener("click",g),b},s=wt(t),l=i("Snap");for(const p of Jt)l.append(o(yr[p],p===s,p,()=>this.host.setSnap(p)));if(a("editor:snap","Snap",l,this.regionWords(t),"snap"),this.host.snippets){const p=D("div",{class:"lucy-ted-snips",role:"group","aria-label":"Snippets"}),f=D("div",{class:"nc-snap-row lucy-ted-snip-row"});for(let g=0;g<Ze;g++){const b=D("button",{type:"button",class:"nc-snap","data-lucy-snip":String(g),"data-filled":"false"},ea(g));Ye(b,"editor:snippet"),b.addEventListener("click",h=>this.snippetClick(g,h)),f.append(D("div",{class:"nc-snap-wrap lucy-ted-snip"},b))}const m=D("button",{type:"button",class:"lucy-ted-snip-add","data-lucy-ted":"snip-add","aria-label":"Save Start–End as a snippet"},"+");Ye(m,"editor:snip-add"),m.addEventListener("click",()=>this.host.saveSnippet?.()),p.append(f,m),a("editor:snippets","Snippets",p,"","snippets"),n.push(D("div",{class:"lucy-ted-snip-msg","data-lucy-ted":"snip-msg",role:"status"}))}const c=t.normalize?.on===!0,d=i("Normalize");d.append(o("On",c,"on",()=>this.host.setNormalize(!0)),o("Off",!c,"off",()=>this.host.setNormalize(!1))),a("editor:normalize","Normalize",d,this.normalizeWords(t),"normalize");const u=D("div",{class:"lucy-ted-ticks",role:"group","aria-label":"Timing"});for(const[p,f]of[[-1,"◀ Earlier"],[1,"Later ▶"]]){const m=D("button",{type:"button",class:"lucy-ted-tick","data-value":p<0?"earlier":"later"},f);m.addEventListener("click",g=>{const b=this.host.take();b&&this.host.setShift(Yu(b.meta.shiftMs??0,p,g.shiftKey))}),u.append(m)}a("editor:timing","Timing",u,this.host.timingWords(t),"timing"),this.controls.replaceChildren(...n)}regionWords(t){const n=this.region(t);return`Start ${vt(t,n.start)} · End ${vt(t,n.end)} · ${Vu(Aa(t,n))}`}normalizeWords(t){const n=t.normalize;return n?.on?`${Nu(n.gainDb)} to LUCY's level`:"plays as recorded"}updateReadouts(t){const n=(a,i)=>{const o=this.controls.querySelector(`[data-lucy-ted="${a}-read"]`);o&&o.textContent!==i&&(o.textContent=i)};n("snap",this.regionWords(t)),n("normalize",this.normalizeWords(t)),n("timing",this.host.timingWords(t)),this.updateSnippets(t)}updateSnippets(t){const n=this.host.snippets?.();if(!n)return;const a=this.region(t),i=cs(n.slots),o=(p,f,m)=>{const g=m?"true":null;p.getAttribute(f)!==g&&(g?p.setAttribute(f,g):p.removeAttribute(f))};for(const p of this.controls.querySelectorAll("[data-lucy-snip]")){const f=Number(p.dataset.lucySnip),m=n.slots[f]??null;p.dataset.filled=String(!!m);const g=n.recalled===f&&!!m;o(p,"data-active",g&&n.queued!==f),o(p,"data-edited",g&&n.queued!==f&&!wr(m,a)),o(p,"data-queued",n.queued===f);const b=m?`${vt(t,m.start)} to ${vt(t,m.end)}`:"empty";p.setAttribute("aria-label",`Snippet ${ea(f)}: ${b}`)}const s=n.recalled!==null?n.slots[n.recalled]??null:null;let l;if(!i)l="None yet · + saves Start–End";else if(n.recalled!==null&&s){const p=!wr(s,a)&&n.queued!==n.recalled?" (moved)":"",f=n.queued===n.recalled?" · at the loop's end":"";l=`Snippet ${ea(n.recalled)}${p}${f} · ${i} of ${Ze} saved`}else l=`${i} of ${Ze} saved`;const c=this.controls.querySelector('[data-lucy-ted="snippets-read"]');c&&c.textContent!==l&&(c.textContent=l);const d=this.controls.querySelector('[data-lucy-ted="snip-msg"]');d&&(d.textContent!==n.message&&(d.textContent=n.message),d.hidden=!n.message);const u=this.controls.querySelector('[data-lucy-ted="snip-add"]');u&&o(u,"data-full",i>=Ze)}snippetClick(t,n){const a=this.host.snippets?.();a&&(n.altKey?this.host.clearSnippet?.(t):n.shiftKey||!a.slots[t]?this.host.storeSnippet?.(t):this.host.recallSnippet?.(t,a.queued===t))}sendMenu="closed";sendChanged(){this.isOpen&&this.renderFoot()}sendControl(){const t=this.host.sendInfo?.();if(!t||!this.host.send)return null;const n=c=>{this.sendMenu="closed",this.host.send?.(c)},a=D("span",{class:"lucy-ted-send","data-lucy-ted":"send-box"});if(t.add){const c=D("button",{type:"button",class:"lucy-ted-quiet lucy-ted-sendbtn","data-lucy-ted":"send"},"Add a Sampler and send");return Ye(c,"editor:send-add"),c.disabled=t.busy,c.addEventListener("click",()=>n(null)),a.append(c),a}const i=D("button",{type:"button",class:"lucy-ted-quiet lucy-ted-sendbtn","data-lucy-ted":"send","aria-haspopup":"menu","aria-expanded":String(this.sendMenu!=="closed")},`Send to ${t.name}`,D("span",{class:"lucy-ted-dd","aria-hidden":"true"},"▾"));if(Ye(i,"editor:send"),i.disabled=t.busy,i.addEventListener("click",()=>{this.sendMenu=this.sendMenu==="closed"?"open":"closed",this.renderFoot()}),a.append(i),this.sendMenu==="closed")return a;const o=D("div",{class:"lucy-ted-menu",role:"menu","data-lucy-ted":"send-menu"});o.append(D("div",{class:"lucy-ted-mh"},`Sampler (${t.name})`));const s=D("button",{type:"button",role:"menuitem",class:"lucy-ted-mi","data-lucy-ted":"send-next"},"To the next empty pad",D("small",{},t.next?`Pad ${t.next}`:"none empty"));s.disabled=!t.next,s.addEventListener("click",()=>n(null));const l=D("button",{type:"button",role:"menuitem",class:"lucy-ted-mi","data-lucy-ted":"send-choose","aria-expanded":String(this.sendMenu==="pads")},"Choose a pad",D("small",{},this.sendMenu==="pads"?"▴":"▾"));if(l.addEventListener("click",()=>{this.sendMenu=this.sendMenu==="pads"?"open":"pads",this.renderFoot()}),o.append(s,l),this.sendMenu==="pads"){const c=D("div",{class:"lucy-ted-pads","data-lucy-ted":"send-pads"});for(const d of t.pads){const u=D("button",{type:"button",class:"lucy-ted-pad","data-lucy-ted":`send-pad-${d.id}`,"aria-label":`Pad ${d.id}${d.filled?", holds a sound (NYX asks before replacing it)":""}`,...d.filled?{"data-filled":""}:{},...d.id===t.next?{"data-next":""}:{}},d.id);u.addEventListener("click",()=>n(d.id)),c.append(u)}o.append(c)}return a.append(o),a}renderFoot(){const t=document.activeElement?.dataset?.lucyTed,n=t&&this.foot.contains(document.activeElement)?t:null;this.drawFoot(),n&&this.foot.querySelector(`[data-lucy-ted="${n}"]`)?.focus()}drawFoot(){const t=D("button",{type:"button",class:"lucy-ted-quiet","data-lucy-ted":"reset"},"Reset region");Ye(t,"editor:reset"),t.addEventListener("click",()=>{const c=this.host.take();c&&this.host.setRegion({start:0,end:c.meta.frames},!0)});const n=[];if(this.host.history){const c=(f,m,g,b)=>{const h=D("button",{type:"button",class:"lucy-ted-quiet lucy-ted-undo","data-lucy-ted":f,"aria-keyshortcuts":f==="undo"?Si?"Meta+Z":"Control+Z":Si?"Shift+Meta+Z":"Control+Shift+Z"},D("span",{class:"lucy-ted-glyph","aria-hidden":"true"},m),g,D("kbd",{class:"lucy-ted-keys","aria-hidden":"true"},b));return Ye(h,`editor:${f}`),h},d=c("undo","↶","Undo",$v),u=c("redo","↷","Redo",Mv);d.addEventListener("click",()=>this.host.undo?.()),u.addEventListener("click",()=>this.host.redo?.());const p=f=>{this.ghostOn=f,this.paintGhosts()};d.addEventListener("pointerenter",()=>p(!0)),d.addEventListener("pointerleave",()=>p(document.activeElement===d)),d.addEventListener("focus",()=>p(!0)),d.addEventListener("blur",()=>p(!1)),n.push(d,u,D("i",{class:"lucy-ted-sep"}))}const a=D("span",{class:"lucy-ted-steps","data-lucy-ted":"undo-read",role:"status"}),i=this.host.playPos()!==null,o=D("button",{type:"button",class:"lucy-ted-play","data-lucy-ted":"play","aria-pressed":String(i)},i?"Stop":"Play take");Ye(o,"editor:play"),o.addEventListener("click",()=>this.host.play());const s=D("button",{type:"button",class:"lucy-ted-done","data-lucy-ted":"done"},"Done");s.addEventListener("click",()=>this.host.close());const l=this.host.sendWords?.()??"";this.foot.replaceChildren(...n,t,...this.host.history?[a]:[],D("span",{class:"lucy-ted-sp"}),...l?[D("span",{class:"lucy-ted-sent","data-lucy-ted":"sent"},l)]:[],...[this.sendControl()].filter(c=>c!==null),o,s),this.updateUndo()}updateUndo(){const t=this.host.history?.();if(!t)return;const n=this.foot.querySelector('[data-lucy-ted="undo"]'),a=this.foot.querySelector('[data-lucy-ted="redo"]');n&&n.setAttribute("aria-disabled",String(!t.undo)),a&&a.setAttribute("aria-disabled",String(!t.redo));const i=this.foot.querySelector('[data-lucy-ted="undo-read"]');if(i&&i.textContent!==t.words&&(i.textContent=t.words),t.moved&&t.moved.at!==this.glowAt){this.glowAt=t.moved.at;const o=t.moved.which==="both"?[this.startTag,this.endTag]:[t.moved.which==="start"?this.startTag:this.endTag];for(const s of[this.startTag,this.endTag])s.removeAttribute("data-glow");this.stage.offsetWidth;for(const s of o)s.setAttribute("data-glow","")}this.paintGhosts()}paintGhosts(){const t=this.host.take(),n=this.ghostOn?this.host.history?.()?.next??null:null;if(!t||!n){this.ghosts.firstChild&&this.ghosts.replaceChildren();return}const a=this.stage.clientWidth||1,i=_i(n),o=[];i!=="end"&&o.push(["start","Start before"]),i!=="start"&&o.push(["end","End before"]),this.ghosts.replaceChildren(...o.map(([s,l])=>{const c=this.x(n.before[s]/t.meta.frames,a),d=D("div",{class:"lucy-ted-ghost","data-side":s==="start"?"l":"r","data-lucy-ghost":s,style:`left:${(c/a*100).toFixed(3)}%`},D("span",{class:"lucy-ted-ghost-tag"},l));return d.hidden=!(c>=-1&&c<=a+1),d}))}readColours(){if(this.colours)return this.colours;const t=getComputedStyle(this.dialog),n=a=>t.getPropertyValue(a).trim();return this.colours={top:n("--lucy-ted-stage-top"),mid:n("--lucy-ted-stage-mid"),bottom:n("--lucy-ted-stage-bottom"),slate:n("--lucy-ted-slate"),grid:n("--lucy-ted-grid"),bar:n("--lucy-ted-bar"),hi:n("--lucy-ted-violet-hi"),main:n("--lucy-ted-violet"),lo:n("--lucy-ted-violet-lo"),wash:n("--lucy-ted-wash"),marker:n("--lucy-ted-marker"),play:n("--lucy-ted-play"),label:n("--lucy-ted-label")},this.colours}fit(t){const n=t.clientWidth,a=t.clientHeight;if(!n||!a)return null;const i=Math.min(3,globalThis.devicePixelRatio||1);(t.width!==Math.round(n*i)||t.height!==Math.round(a*i))&&(t.width=Math.round(n*i),t.height=Math.round(a*i));const o=t.getContext("2d");return o?(o.setTransform(i,0,0,i,0,0),{ctx:o,w:n,h:a}):null}envelope(t,n,a,i){const o=new Float32Array(i),s=t.meta.frames;for(let l=0;l<i;l++){const c=Math.floor((n+(a-n)*l/i)*s),d=Math.max(c+1,Math.floor((n+(a-n)*(l+1)/i)*s)),u=Math.max(1,Math.floor((d-c)/48));let p=0;for(let f=Math.max(0,c);f<Math.min(s,d);f+=u)for(const m of t.data){const g=Math.abs(m[f]??0);g>p&&(p=g)}o[l]=p}return o}paint(){if(!this.isOpen)return;const t=this.host.take();if(!t)return;const n=this.region(t.meta),a=JSON.stringify([t.meta.id,t.meta.frames,t.meta.shiftMs??0,n.start,n.end,this.zoom,this.view,this.stage.clientWidth,this.stage.clientHeight,document.documentElement.dataset.theme??"",t.data.length,this.host.snippets?.()?.slots??null,this.host.snippets?.()?.recalled??null]);a!==this.waveKey&&(this.waveKey=a,this.colours=null,this.paintWave(t,n),this.paintStrip(t,n),this.ghostOn&&this.paintGhosts()),this.paintLive()}paintWave(t,n){const a=this.fit(this.wave);if(!a)return;const{ctx:i,w:o,h:s}=a,l=this.readColours(),c=t.meta,d=c.frames;i.clearRect(0,0,o,s);const u=i.createRadialGradient(o/2,0,0,o/2,0,Math.max(o,s)*1.1);u.addColorStop(0,l.top),u.addColorStop(.55,l.mid),u.addColorStop(1,l.bottom),i.fillStyle=u,i.fillRect(0,0,o,s);const p=Math.round(s*.14),f=p+(s-p)/2,m=(s-p)/2-6,g=this.view,b=1/this.zoom,h=nt(c)/d,y=[];if(h*this.zoom*o>6){const R=Math.max(0,Math.ceil(g/h)),j=Math.floor((g+b)/h);let O=Number.NEGATIVE_INFINITY;for(let te=R;te<=j&&te-R<4e3;te++){const Q=this.x(te*h,o),ee=te%Y===0;i.strokeStyle=ee?l.bar:l.grid,i.lineWidth=1,i.beginPath(),i.moveTo(Math.round(Q)+.5,ee?p:p+(s-p)*.08),i.lineTo(Math.round(Q)+.5,s),i.stroke(),ee&&Q-O>64&&(O=Q,y.push(D("span",{class:"lucy-ted-bar",style:`left:${(Q/o*100).toFixed(3)}%`},`bar ${te/Y+1}`)))}}const x=Math.max(2,Math.round(o/2)),w=this.envelope(t,g,g+b,x);let E=0;for(const R of w)R>E&&(E=R);const T=E>0?.92/Math.max(E,.05):1,k=(R,j)=>{const O=new Path2D,te=Q=>Q/x*o;O.moveTo(te(R),f);for(let Q=R;Q<=j;Q++)O.lineTo(te(Q),f-Math.min(1,(w[Math.min(x-1,Q)]??0)*T)*m);for(let Q=j;Q>=R;Q--)O.lineTo(te(Q),f+Math.min(1,(w[Math.min(x-1,Q)]??0)*T)*m);return O.closePath(),O};i.fillStyle=l.slate,i.fill(k(0,x-1));const v=this.x(n.start/d,o),$=this.x(n.end/d,o),A=it(Math.floor(v/o*x),0,x-1),C=it(Math.ceil($/o*x),0,x-1);if($>0&&v<o&&C>A){const R=i.createLinearGradient(0,p,0,s);R.addColorStop(0,l.wash),R.addColorStop(1,"transparent"),i.fillStyle=R,i.fillRect(Math.max(0,v),p,Math.min(o,$)-Math.max(0,v),s-p);const j=i.createLinearGradient(0,f-m,0,f+m);j.addColorStop(0,l.hi),j.addColorStop(.5,l.main),j.addColorStop(1,l.lo);const O=k(A,C);i.save(),i.beginPath(),i.rect(Math.max(0,v),0,Math.min(o,$)-Math.max(0,v),s),i.clip(),i.shadowColor=l.main,i.shadowBlur=14,i.globalAlpha=.55,i.fillStyle=j,i.fill(O),i.shadowBlur=0,i.globalAlpha=1,i.fill(O),i.restore()}i.strokeStyle=l.marker,i.lineWidth=1.5;for(const R of[v,$])R>=-2&&R<=o+2&&(i.beginPath(),i.moveTo(R,p-4),i.lineTo(R,s),i.stroke());const N=this.host.snippets?.();if(N){let R=0;for(const[j,O]of N.slots.entries()){if(!O)continue;const te=this.x(O.start/d,o),Q=this.x(O.end/d,o),ee=R++%3,V=2+ee*Math.max(4,Math.floor((p-4)/3));if(Q<0||te>o)continue;const Ft=N.recalled===j;i.strokeStyle=Ft?l.marker:l.label,i.lineWidth=1,i.beginPath(),i.moveTo(Math.round(te)+.5,V+5),i.lineTo(Math.round(te)+.5,V+.5),i.lineTo(Math.round(Q)-.5,V+.5),i.lineTo(Math.round(Q)-.5,V+5),i.stroke(),y.push(D("span",{class:"lucy-ted-snip-tag","data-lane":String(ee),...Ft?{"data-on":"true"}:{},style:`left:${(Math.max(0,te)/o*100).toFixed(3)}%`},ea(j)))}}this.labels.replaceChildren(...y);const W=(R,j,O)=>{R.hidden=!(j>=-1&&j<=o+1),R.style.left=`${(j/o*100).toFixed(3)}%`,R.dataset.side=O};W(this.startTag,v,"l"),W(this.endTag,$,"r"),this.startTag.setAttribute("aria-valuetext",`${(n.start/c.sampleRate).toFixed(2)} s, ${vt(c,n.start)}`),this.endTag.setAttribute("aria-valuetext",`${(n.end/c.sampleRate).toFixed(2)} s, ${vt(c,n.end)}`)}paintStrip(t,n){const a=this.fit(this.over);if(!a)return;const{ctx:i,w:o,h:s}=a,l=this.readColours();i.clearRect(0,0,o,s),i.fillStyle=l.bottom,i.fillRect(0,0,o,s);const c=Math.max(2,Math.round(o/3)),d=this.envelope(t,0,1,c);let u=0;for(const g of d)g>u&&(u=g);const p=u>0?1/u:1,f=n.start/t.meta.frames,m=n.end/t.meta.frames;for(let g=0;g<c;g++){const b=(g+.5)/c,h=Math.max(.08,(d[g]??0)*p)*(s/2-2);i.fillStyle=b>=f&&b<=m?l.main:l.slate,i.fillRect(g/c*o,s/2-h,Math.max(1,o/c-1),h*2)}this.frame.style.left=`${(this.view*100).toFixed(3)}%`,this.frame.style.width=`${(100/this.zoom).toFixed(3)}%`}paintLive(){const t=this.fit(this.live);if(!t)return;const{ctx:n,w:a,h:i}=t;n.clearRect(0,0,a,i);const o=this.host.playPos();if(o!==null){const c=this.readColours(),d=Math.round(i*.14),u=this.x(o,a);n.strokeStyle=c.play,n.globalAlpha=.85,n.lineWidth=1,n.beginPath(),n.moveTo(u,d),n.lineTo(u,i),n.stroke(),n.globalAlpha=1}const s=this.foot.querySelector('[data-lucy-ted="play"]'),l=o!==null;s&&s.getAttribute("aria-pressed")!==String(l)&&(s.setAttribute("aria-pressed",String(l)),s.textContent=l?"Stop":"Play take")}}const fs={knee:.6,ceiling:.944,range:4,points:8193};function Sv(e,{knee:t,ceiling:n}=fs){const a=Math.abs(e);if(a<=t)return e;const i=n-t;return Math.sign(e)*(t+i*Math.tanh((a-t)/i))}function Tv({range:e,points:t}=fs){const n=new Float32Array(t);for(let a=0;a<t;a++)n[a]=Sv((2*a/(t-1)-1)*e);return n}function Lv(e){const t=e.createGain();t.gain.value=1/fs.range;const n=e.createWaveShaper();return n.curve=Tv(),n.oversample="none",t.connect(n),{input:t,output:n}}const Cv="LUCY Audio",Et="lucy",Ce=$a(),ga=.15,Z=S0(Et,Ce),Sa=Qy(Z,Ce),Ac=Zy(Sa,Fv(),Z?.legacyCopy!==!1),op=Sa.state,M=Oy(Py(op)),qe=new tp(Sa.files,{stamped:()=>G()});Ac&&qe.adopt(Sa.legacyFiles,Ac);const G=()=>{jy(op,M),Ju(M)},Ec=new tp(`${Sa.files}-lupa`),oe=new xo({state:()=>M.lupa,save:G,sampleRate:()=>L?.sampleRate??48e3,now:()=>L?.currentTime??0,timeAt:e=>dt(H().timeAt(e)),beatSeconds:()=>ct(H().bpm),roundTrip:()=>La(),micOpen:()=>!!ge&&!!ce,openMic:async()=>{ye()!=="mic"&&Ca("mic");const e=await ut();return e&&Wn(),e},inputChannels:()=>Ta,record:e=>ce?.port.postMessage({type:"record",queue:!0,...e}),cancel:e=>ce?.port.postMessage({type:"cancel",id:e}),storeVoice:(e,t)=>Ec.save(e,t),copyToTakes:(e,t,n)=>void iw(e,t,n),uncopyFromTakes:e=>void ow(e),loadVoice:async e=>{if(!await Fe()||!L)return null;const t={id:e.id,channels:e.channels,frames:e.frames,...e.created?{created:e.created}:{},...e.print?{print:e.print}:{}},n=await Ec.load(t);if(n&&t.print&&e.print!==t.print&&(e.print=t.print,G()),!n?.length)return null;const a=new AudioBuffer({length:e.frames,numberOfChannels:n.length,sampleRate:e.sampleRate});return n.forEach((i,o)=>a.copyToChannel(i,o)),a},play:(e,t,n,a,i)=>{const o=L;if(!o||!J)return{stop:()=>{}};const s=new GainNode(o,{gain:i}),l=new AudioBufferSourceNode(o,{buffer:e});return l.connect(s).connect(J.input),l.start(t,n,a),l.onended=()=>s.disconnect(),{stop:c=>{const d=Math.max(o.currentTime,c??o.currentTime);s.gain.setTargetAtTime(0,d,xo.fadeSeconds/3);try{l.stop(d+xo.fadeSeconds*3)}catch{}}}},report:e=>Z?.notesOut?.(e)??!1,beatNow:()=>H().running?H().beatAt(he()):null,changed:()=>z()});hy(Z,e=>oe.message(e));qe.highestOnDisk().then(e=>{e<M.nextId||(M.nextId=e+1,G())});function Fv(){try{return globalThis.localStorage??null}catch{return null}}let Ie=!1,B={kind:"idle"},qn=!1,K="",Ti="",Mt=0,ei=0;const St=new Vp({bpm:120,minBpm:40,maxBpm:240,timebase:"shared"});let L=null,Bn=null;const Nv=new nh({...T0(),app:E0(Cv,Ce),version:"0.1.0",clock:St,capabilities:{prefersLeader:!1,canLead:!0,tempoRange:[40,240]},audio:()=>{const e=L?.state;return e==="running"?"running":e==="suspended"?"suspended":e?"none":"needs-gesture"},startGate:()=>Bn?.whenSettled?.()??null}),dt=e=>e+(Bn?.offset??0),H=()=>St.transport,cn=()=>H().running,rp=()=>!!Z&&typeof ss()?.record=="function",ms=()=>typeof navigator.mediaDevices?.getDisplayMedia=="function",ye=()=>M.source==="master"&&rp()?"master":M.source==="computer"&&ms()?"computer":"mic",Ut=()=>cn()&&!Ie;let kt=null,ce=null,Vt=null,J=null,Li=null,ge=null,$r=null,an="",Se=[],xe=null,Ta=1,sp=!1,Ci=null;function Fe(){return Ci??=(async()=>{Z?(L=Z.ctx,kt=Z.output,Bn=Z.mapper??new Is(Z.ctx)):(L=new AudioContext({latencyHint:"interactive"}),kt=L.destination,Bn=new Is(L)),Bn.start();const e=L;e.addEventListener("statechange",()=>{gs&&e.state!=="running"&&document.visibilityState==="visible"&&e.resume().catch(()=>{})});try{await L.audioWorklet.addModule(i0)}catch{return K="Audio could not start (the recorder's worklet did not load). Reload to try again.",z(),!1}ce=new AudioWorkletNode(L,"lucy-capture",{numberOfInputs:1,numberOfOutputs:1,outputChannelCount:[1],channelCount:2,channelCountMode:"explicit"}),ce.port.onmessage=a=>qv(a.data);const t=new GainNode(L,{gain:0});ce.connect(t).connect(kt),J=wf(L,{moduleUrl:L0()??$f,bpm:H().bpm,slots:An.length,state:rs(M.fx)}),Li=new GainNode(L,{gain:M.master});const n=Lv(L);return J.output.connect(Li).connect(n.input),n.output.connect(kt),xf(J,St,{toAudioTime:dt,now:he}),J.onChange(()=>{M.fx=J?.getState(),G()}),Vt=new GainNode(L,{gain:0}),Vt.connect(J.input),Gt(M.monitor),!0})(),Ci}let gs=!1;function lp(){gs=!0,Fe().then(e=>{e&&L&&L.state!=="running"&&L.resume().catch(()=>{})})}for(const e of["pointerdown","touchstart","keydown"])addEventListener(e,lp,{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{gs&&document.visibilityState==="visible"&&lp()});const So={echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1,channelCount:{ideal:2,min:1}};async function ut(){if(ge)return!0;if(!await Fe()||!L||!ce||!Vt)return!1;L.state!=="running"&&await L.resume().catch(()=>{});const e=M.input;let t=null,n=!1;try{if(e)try{t=await navigator.mediaDevices.getUserMedia({audio:{...So,deviceId:{exact:e.id}}})}catch(o){if(o?.name==="NotAllowedError")throw o;n=!0}if(t??=await navigator.mediaDevices.getUserMedia({audio:{...So}}),n&&e){await Ar();const o=Se.find(s=>s.label===e.label);if(o)try{const s=await navigator.mediaDevices.getUserMedia({audio:{...So,deviceId:{exact:o.id}}});for(const l of t.getTracks())l.stop();t=s,M.input={...o},G(),n=!1}catch{}}}catch{return K="No mic: allow the microphone for this site (and, in the Studio, for the page), then try again.",z(),!1}const i=t.getAudioTracks()[0]?.getSettings()??{};return Ta=Math.max(1,Math.min(2,i.channelCount??1)),sp=!!(i.echoCancellation||i.noiseSuppression||i.autoGainControl),$r=t,an=i.deviceId??"",ge=L.createMediaStreamSource(t),ge.connect(Vt),Wn(),K=n&&e?"Not connected: using the default.":"",await Ar(),z(),!0}function Mr(){if(ge){try{ge.disconnect()}catch{}for(const e of $r?.getTracks()??[])e.stop();ge=null,$r=null,an=""}}async function Ar(){try{Se=(await navigator.mediaDevices?.enumerateDevices?.()??[]).filter(t=>t.kind==="audioinput"&&t.deviceId&&t.deviceId!=="default"&&t.label).map(t=>({id:t.deviceId,label:t.label.replace(/\s+/g," ").trim().slice(0,80)}))}catch{Se=[]}}async function zv(e){const t=Se.find(n=>n.id===e);M.input=t?{...t}:null,G(),B.kind!=="idle"&&ye()==="mic"&&Un(!1),ge?(Mr(),await ut()):z()}navigator.mediaDevices?.addEventListener?.("devicechange",()=>{(async()=>{await Ar();const e=M.input,t=!!an&&Se.some(n=>n.id===an);ge&&Se.length&&!t?(Se.find(n=>n.id===an)?.label??e?.label,Mr(),await ut(),K="Unplugged: using the default."):ge&&e&&an!==e.id&&Se.some(n=>n.id===e.id)&&(Mr(),await ut()),z()})()});async function cp(){if(!ms()||!await Fe()||!L||!ce)return;L.state!=="running"&&await L.resume().catch(()=>{});let e;try{e=await navigator.mediaDevices.getDisplayMedia({video:!0,audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1,suppressLocalAudioPlayback:!1},systemAudio:"include",selfBrowserSurface:"exclude",surfaceSwitching:"include",preferCurrentTab:!1})}catch(l){K=l?.name==="NotAllowedError"?"Nothing shared.":"Can't share a tab or screen here.",z();return}const t=e.getVideoTracks()[0],n=(t?.getSettings?.()??{}).displaySurface,a=t?.label??"";for(const l of e.getVideoTracks())l.stop(),e.removeTrack(l);const i=e.getAudioTracks()[0];if(!i){K=n==="browser"?"No sound: tick Share tab audio.":"No sound: tick Share system audio.",z();return}Fi(!1);const o=i.getSettings()??{},s=Dv(n,a);xe={node:L.createMediaStreamSource(e),stream:e,label:s,channels:Math.max(1,Math.min(2,o.channelCount??2))},i.addEventListener("ended",()=>{xe?.stream===e&&(Fi(!1),K="Sharing ended.",z())}),M.source!=="computer"&&Ca("computer"),Wn(),K="",z()}function Dv(e,t){const n=t.replace(/^(web-contents-media-stream|window|screen):\/\/.*$/i,"").trim();return e==="monitor"?"Entire screen":e==="window"?n?`Window · ${n}`:"A window":e==="browser"?n?`Tab · ${n}`:"A tab":n||"Computer audio"}function Fi(e=!0){if(xe){e&&B.kind!=="idle"&&ye()==="computer"&&Un(!1);try{xe.node.disconnect()}catch{}for(const t of xe.stream.getTracks())t.stop();xe=null}}function Wn(){if(!ce)return;for(const t of[ge,xe?.node])try{t?.disconnect(ce)}catch{}(ye()==="computer"?xe?.node:ye()==="mic"?ge:null)?.connect(ce),Mt=0}function Gt(e){M.monitor=e,G(),Vt&&L&&Vt.gain.setTargetAtTime(e&&!qn&&ye()==="mic"?1:0,L.currentTime,.01),ei=0,z()}let yt=null,da=null;function qv(e){if(e.type!=="level"&&oe.owns(e.id)){oe.capture(e);return}if(e.type==="level"&&typeof e.peak=="number"){Mt=e.peak,oe.level(e.peak);const t=performance.now();M.monitor&&ge&&Mt>.97?(ei||=t,t-ei>1500&&(Gt(!1),K="Monitor off: the input was feeding back. Use headphones, then turn Monitor on again.")):ei=0,Uw();return}if(e.type==="chunk"&&e.id!==void 0&&e.channels){(!yt||yt.id!==e.id)&&(yt={id:e.id,parts:[]}),yt.parts.push(e.channels),ue?.id===e.id&&(ue.builder.add(e.channels),fn());return}if(e.type==="done"&&e.id!==void 0){const t=yt?.id===e.id?yt.parts:[];yt=null;const n=Bv(t);if(da&&e.id===gp){da(n),da=null;return}Wv(e.id,n)}}function Bv(e){const t=e[0]?.length??0,n=e.reduce((a,i)=>a+(i[0]?.length??0),0);return Array.from({length:t},(a,i)=>{const o=new Float32Array(n);let s=0;for(const l of e){const c=l[i];c&&(o.set(c,s),s+=c.length)}return o})}function Rv(){const e=L;return Ot(((e?.baseLatency??0)+(e?.outputLatency??0)+.01)*1e3)}function dp(e){return Dy(e,{roundTripMs:M.roundTripMs,nudgeMs:M.nudgeMs,estimateMs:Rv()})}let Je=null;const Iv=8e3;async function ji(e,t){const n=M.takes.find(i=>i.id===e);if(!n)return;const a=ds(t);if((n.shiftMs??0)!==a){if(n.shiftMs=a||void 0,G(),ze.delete(e),Be.delete(e),pe?.id===e){const i=await vs(n);pe?.id===e&&i&&(n.shiftMs??0)===a&&(pe={id:e,audio:i},Kt(!0))}z()}}function Pv(e){const t=M.takes.find(o=>o.id===e),n=t&&dp(t);if(!t||!n)return;const a=t.shiftMs??0;Je&&window.clearTimeout(Je.timer);const i=Ot(n.matchMs-a);Je={take:e,before:a,text:`Shifted ${us(i).replace(/^[−+]/,"")} ${i<0?"earlier":"later"} to match this setup.`,timer:window.setTimeout(()=>{Je=null,z()},Iv)},ji(e,n.matchMs)}function Ov(e){if(Je?.take!==e)return;const t=Je.before;window.clearTimeout(Je.timer),Je=null,ji(e,t)}function _v(e){const t=M.takes.find(n=>n.id===e);t&&(t.timingNoteOff=!0,G(),z())}function La(){const e=M.nudgeMs/1e3;if(M.roundTripMs!==null)return M.roundTripMs/1e3+e;const t=L;return(t?.baseLatency??0)+(t?.outputLatency??0)+.01+e}async function jv(e,t){const n=performance.now()+t;for(;!e();){if(performance.now()>n)return!1;await new Promise(a=>setTimeout(a,20))}return!0}function pn(){return oe.busy||B.kind==="idle"&&!de.busy&&oe.jammingNow()}async function Hv(){if(oe.busy){oe.cancel();return}oe.voice.kind!=="saving"&&(ye()!=="mic"&&(Ca("mic"),K="A voice pass records from Input."),!(!await ut()||!ce)&&(Wn(),oe.ask()||(K="Lupa isn't playing now. Press Record again."),z()))}async function up(){if(pn()){await Hv();return}if(oe.clear(),ye()==="master"||de.busy){await Yv();return}if(B.kind!=="idle"){ce?.port.postMessage({type:"cancel",id:B.id}),B={kind:"idle"},yt=null,ue=null,dn(),z();return}const e=ye()==="computer"?"computer":"mic";if(e==="computer"){if(!xe){K="Choose a tab or screen first.",z();return}if(!await Fe()||!L||!ce)return}else if(!await ut()||!L||!ce)return;Wn();const t=!H().running;if(H().running||(Z&&ln()?.claim(jt(Et,Ce)),St.play({at:he()})),Ie=!1,!await jv(()=>H().running,2e3)){K="The clock did not start.",z();return}const n=H(),a=ga/ct(n.bpm),i=Math.max(0,n.beatAt(he())),o=M.countIn?Su(i,t,M.countIn,a):null,s=o?o.startBeat:o0(i,M.bars,a).startBeat,l=s+M.bars*Y,c=dt(n.timeAt(s)),d=dt(n.timeAt(l)),u=e==="computer"?0:La();ti=e==="mic"?{ms:Ot(u*1e3),estimate:M.roundTripMs===null}:null;const{startFrame:p,endFrame:f}=r0(c,d,u,L.sampleRate),m=M.nextId++;G();const g=e==="computer"?xe?.channels??2:Ta;ce.port.postMessage({type:"record",id:m,startFrame:p,endFrame:f,channels:g}),B={kind:"armed",id:m,from:e,startBeat:s,endBeat:l,...o?{countBeat:o.countBeat}:{}},ue={id:m,source:e,bars:M.bars,builder:new $i(f-p)},K="",dn(),z()}let ti=null;async function Wv(e,t){if(B.kind==="idle"||B.id!==e||!L)return;const n=B.from;B={kind:"idle"},dn(),ue?.id===e&&(ue=null);const a=t[0]?.length??0;if(a===0){K="Nothing was recorded.",z();return}const i={id:e,bars:M.bars,bpm:H().bpm,sampleRate:L.sampleRate,channels:t.length,frames:a,created:new Date().toISOString(),saved:!1,source:n,normalize:{on:!0,gainDb:Ht(t,L.sampleRate)}};n==="mic"&&ti&&(i.tripMs=ti.ms,ti.estimate&&(i.tripEstimate=!0)),Be.set(e,Hn(t)),i.print=$t(t),i.saved=await qe.save(e,t),i.saved||(K="This take is kept until you reload: this browser has no file storage here."),M.takes.push(i),M.selected=e,G(),await je(e)}const de=new B0({grab:ss,running:()=>H().running,beatNow:()=>H().beatAt(he()),bpm:()=>H().bpm,contextTime:e=>dt(H().timeAt(e)),sampleRate:()=>L?.sampleRate??48e3,leadBeats:()=>ga/ct(H().bpm),bars:()=>M.bars,countIn:()=>M.countIn,now:()=>L?.currentTime??0,nextId:()=>{const e=M.nextId++;return G(),e},after:(e,t)=>{const n=setTimeout(t,e);return()=>clearTimeout(n)},done:e=>void Xv(e),failed:e=>{K=Kv[e],ue=null,z()},changed:()=>{dn(),z()}});let et=null;function pp(){const e=de.phase;return e.kind==="recording"&&e.countBeat<e.startBeat?e:B.kind!=="idle"&&B.countBeat!==void 0&&B.countBeat<B.startBeat?{id:B.id,countBeat:B.countBeat,startBeat:B.startBeat}:null}function dn(){Vv();const e=pp();if(e&&et?.id===e.id||(bs(),!e||!L))return;const t=s=>dt(H().timeAt(s)),n=t(e.startBeat),a=g0(e.countBeat,e.startBeat,t,L.currentTime,n),i=h0(M.cue)?a:[];et={id:e.id,clicks:i.map(Gv),times:i.map(s=>s.time),badge:!1};const o=Lu();if(o&&os(M.cue)){const s=Array.from({length:e.startBeat-e.countBeat},(l,c)=>e.countBeat+c);o.show(jt(Et,Ce),{beats:s.map(t),accents:s.map(l=>l%Y===0),until:n}),et.badge=!0}}let ta=null,Wa=[];function Uv(){const e=de.phase;return e.kind==="recording"?{id:e.id,startBeat:e.startBeat,endBeat:e.startBeat+e.bars*Y}:B.kind!=="idle"?{id:B.id,startBeat:B.startBeat,endBeat:B.endBeat}:null}function Vv(){const e=Z?.metronome,t=M.click&&e?Uv():null;if(t&&ta===t.id)return;for(const i of Wa)clearTimeout(i);if(Wa=[],ta!==null&&e?.want(!1),ta=null,!t||!e)return;ta=t.id;const n=H(),a=i=>Math.max(0,(n.timeAt(i)-he())*1e3);Wa.push(setTimeout(()=>e.want(!0),a(t.startBeat-.5))),Wa.push(setTimeout(()=>e.want(!1),a(t.endBeat)+50))}function bs(){if(et){for(const e of et.clicks)try{e.stop()}catch{}et.badge&&Lu()?.clear(jt(Et,Ce)),et=null}}const Sc={accent:.25,beat:.14};function Gv(e){const t=L,n=new OscillatorNode(t,{frequency:e.accent?1760:1175}),a=new GainNode(t,{gain:0}),i=e.accent?Sc.accent:Sc.beat;return a.gain.setValueAtTime(0,e.time),a.gain.linearRampToValueAtTime(i,e.time+.002),a.gain.exponentialRampToValueAtTime(5e-4,e.time+Za-.002),a.gain.linearRampToValueAtTime(0,e.time+Za),n.connect(a).connect(t.destination),n.start(e.time),n.stop(e.time+Za),n.onended=()=>a.disconnect(),n}addEventListener("pagehide",()=>{bs(),ta!==null&&Z?.metronome?.want(!1)});function un(){const e=pp();return e?m0(H().beatAt(he()),e.countBeat,e.startBeat):null}const Kv={cancelled:"",stopped:"Music stopped: no take.",unavailable:"Reload the Studio to record its Master.",empty:"The Master take came back empty.",timeout:"Master take timed out: no take."};async function Yv(){if(de.busy){de.cancel(),ue=null,K="",z();return}!await Fe()||!L||(K="",de.arm())}async function Xv(e){if(!L)return;if(R0(e.channels)<1e-4){K="The Master was silent: no take.",z();return}const t=e.channels.map(a=>new Float32Array(a)),n={id:e.id,bars:e.bars,bpm:e.bpm,sampleRate:L.sampleRate,channels:t.length,frames:t[0]?.length??0,created:new Date().toISOString(),saved:!1,name:`Master ${e.id}`,source:"master",normalize:{on:!0,gainDb:Ht(t,L.sampleRate)}};ue?.id===e.id&&(ue=null),Be.set(e.id,Hn(t)),n.print=$t(t),n.saved=await qe.save(e.id,t),K=n.saved?"":"This take is kept until you reload: this browser has no file storage here.",M.takes.push(n),M.selected=e.id,Fa(),G(),await je(e.id)}function Qv(e){M.cue=e,G(),bs(),dn(),z()}function Ca(e){Un(!1),e!=="mic"&&oe.cancel(),M.source=e,K="",G(),Gt(M.monitor),Wn(),e==="mic"&&!ge&&Se.length&&ut(),z()}function Ct(){try{return Z?.sendAudio?Z.audioReceivers?.()??[]:[]}catch{return[]}}let se=null,rn=!1,_e=null;function hp(e){return(e?.targets.find(t=>!t.filled)??e?.targets[0])?.id??""}function fp(e=M.selected){const t=Ct()[0];!t||e===null||!M.takes.some(n=>n.id===e)||(se={take:e,to:t.instance,target:hp(t)},_e=null,z())}function Fa(){se=null}async function ys(){const e=se,t=M.takes.find(l=>l.id===e?.take);if(!e||!t||!Z?.sendAudio||rn)return;const n=await Yt(t),a=Ct().find(l=>l.instance===e.to),i=a?.brand??a?.name??"Sampler",o=`${a?.label??"Pad"} ${e.target}`;if(!n){_e={take:t.id,text:`${Le(t)} could not be read.`},z();return}rn=!0,z();let s;try{s=await Z.sendAudio(e.to,{...Wy(t,n),name:Hy(e.name,t)},e.target)}catch(l){s={ok:!1,reason:"error",message:l instanceof Error?l.message:String(l)}}rn=!1,se=null,_e={take:t.id,text:s.ok?`Sent to ${i} · ${o}`:s.reason==="cancelled"?`Not sent: ${o} kept.`:`Not sent: ${s.message??s.reason}`},z()}let pe=null;const ze=new Map,Zv=4;async function Yt(e){const t=await qe.load(e);return t&&e.shiftMs?zy(t,e.shiftMs,e.sampleRate):t}function vs(e){const t=ze.get(e.id);if(t)return ze.delete(e.id),ze.set(e.id,t),t;const n=L,a=(async()=>{const i=await Yt(e);if(!i||!n)return null;const o=new AudioBuffer({length:e.frames,numberOfChannels:e.channels,sampleRate:e.sampleRate});return i.forEach((s,l)=>o.copyToChannel(s,l)),o})();for(ze.set(e.id,a),a.then(i=>{!i&&ze.get(e.id)===a&&ze.delete(e.id)});ze.size>Zv;){const i=ze.keys().next().value;if(i===void 0||i===pe?.id)break;ze.delete(i)}return a}function Jv(e){const t=M.takes.find(n=>n.id===e);t&&Fe().then(n=>{n&&vs(t)})}let ba=null,De=null,Pe=null;async function je(e){e!==M.selected&&Fa(),M.selected=e,G();const t=M.takes.find(a=>a.id===e);if(!t||!L){pe=null,Kt(!0),z();return}const n=await vs(t);M.selected===e&&(n?pe={id:t.id,audio:n}:(K=`Take ${t.id} could not be read.`,pe=null),Kt(!0),z())}let Kn=null;function Er(e){const t=e??0;if(Kn&&L){if(Kn.until>Math.max(t,L.currentTime))try{Kn.node.stop(t)}catch{}Kn=null}if(Pe){try{Pe.node.stop(t)}catch{}L&&e!==void 0&&e>L.currentTime&&(Kn={node:Pe.node,until:e}),Pe=null}}let Ae=null,Sr=null;function Kt(e=!1){const t=M.takes.find(x=>x.id===pe?.id);if(!L||!kt||!pe||!t||!Ut()){const x=H().stopTime;Er(x!==null&&L?Math.max(dt(x),L.currentTime):void 0),Ae=null,Sr=null;return}const n=H(),a=Te(t),i=ga/ct(n.bpm),o=n.beatAt(he());ba===t.id&&(ba=null,De={id:t.id,beat:bc(o,Y,i).startBeat}),De&&De.id!==t.id&&(De=null);const s=De?.beat??0,l=JSON.stringify([pe.id,n.startTime,n.bpm,a.start,a.end,s]);if(!e&&Pe?.stamp===l)return;const c=s-o>i?{startBeat:0,offsetBeats:0}:bc(o-s,Aa(t,a),i),d=c.startBeat+s,u=c.offsetBeats,p=Math.max(dt(n.timeAt(d)),L.currentTime);Er(p);const f=new AudioBufferSourceNode(L,{buffer:pe.audio,loop:!0}),m=a.start/t.sampleRate,g=a.end/t.sampleRate;f.loopStart=m,f.loopEnd=g;const b=n.bpm/t.bpm;f.playbackRate.value=b;const h=new GainNode(L,{gain:Fu(t)});f.connect(h).connect(J?.input??kt);const y=Math.min(g-m,u*ct(t.bpm));f.start(p,m+y),Pe={node:f,gain:h,stamp:l},(!Ae||Ae.when<=L.currentTime)&&(Sr=Ae),Ae={id:t.id,when:p,offset:y,start:m,length:g-m,duration:t.frames/t.sampleRate,rate:b}}function mp(){return L?l0(L,performance.timeOrigin+performance.now(),ew()):0}function ew(){try{if(Z&&window.parent!==window)return window.parent.performance.timeOrigin}catch{}return performance.timeOrigin}function ws(e=mp()){const t=Ae&&e>=Ae.when?Ae:Sr??null;if(!t||!Pe||e<t.when||!t.length)return{id:null,at:-1};const n=(((e-t.when)*t.rate+t.offset)%t.length+t.length)%t.length;return{id:t.id,at:(t.start+n)/t.duration}}const gp=0;async function tw(){if(qn||B.kind!=="idle"||de.busy||!await ut()||!L||!ce||!kt)return;qn=!0,Gt(M.monitor),K="Calibrating: speakers on, keep quiet for two seconds…",z();const e=L.sampleRate,t=L.currentTime+.3,n=[0,.5,1,1.5].map(d=>t+d),a=Math.round((t-.05)*e),i=Math.round((t+2.2)*e),o=new Promise(d=>{da=d,setTimeout(()=>d(null),4e3)});ce.port.postMessage({type:"record",id:gp,startFrame:a,endFrame:i,channels:1});for(const d of n){const u=new OscillatorNode(L,{frequency:2e3}),p=new GainNode(L,{gain:0});p.gain.setValueAtTime(.8,d),p.gain.setValueAtTime(0,d+.004),u.connect(p).connect(kt),u.start(d),u.stop(d+.01)}const s=await o;da=null,qn=!1;const l=s?.[0],c=l?a0(l,n.map(d=>Math.round(d*e)-a),Math.round(.4*e)):null;c===null?K="Calibration didn't hear the clicks: turn the speakers up (no headphones), then try again.":(M.roundTripMs=Math.round(c/e*1e4)/10,K=`Round trip ${M.roundTripMs} ms: takes are shifted by it.`,G()),Gt(M.monitor)}async function Tr(){if(De=null,await Fe(),L&&L.state!=="running"&&await L.resume().catch(()=>{}),Z&&cn()){Ie=!Ie,Kt(!0),z(),Ie&&ln()?.out?.(jt(Et,Ce));return}cn()?St.stop({at:he()}):(Ie=!1,Z&&ln()?.claim(jt(Et,Ce)),St.play({at:he()}))}let Tc=H().running;St.onChange(()=>{const e=H().running&&!Tc;e&&Z&&(Ie=!C0(Et,Ce)),Tc=H().running,H().running||(Ie=!1,De=null,ba=null,B.kind!=="idle"&&(ce?.port.postMessage({type:"cancel"}),B={kind:"idle"})),de.clockChanged(e),Kt(),z()});ln()?.member?.(jt(Et,Ce),Ut);ln()?.onAll(()=>{Ie&&(Ie=!1,De=null,Kt(!0),z())});async function ks(e=M.selected){const t=M.takes.find(o=>o.id===e);if(!t){K="No take to save yet: record one, or Load an audio file.",z();return}const n=await Yt(t);if(!n){K=`${Le(t)} is not in this browser: nothing to save.`,z();return}const a=new Blob([Vy(Gu(n,Te(t)),t.sampleRate)],{type:"audio/wav"}),i=document.createElement("a");i.href=URL.createObjectURL(a),i.download=`lucy${Ce>1?`-${Ce}`:""}-take-${t.id}-${Math.round(t.bpm)}bpm-${t.created.slice(0,10)}.wav`,i.hidden=!0,document.body.append(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(i.href),1e4)}async function Lr(e){const t=e.slice(0,En);if(!t.length||!await Fe()||!L)return;const n=[],a=[];for(const d of t){let u;try{u=await L.decodeAudioData(await d.arrayBuffer())}catch{a.push(d.name);continue}const p=cv(d.name),f=p??H().bpm,m=hv(u.length,u.sampleRate,f),g=[];for(let w=0;w<Math.min(2,u.numberOfChannels);w++){const E=new Float32Array(m.frames);E.set(u.getChannelData(w).subarray(0,m.frames)),g.push(E)}const b=M.nextId++,h={id:b,bars:m.bars,bpm:f,sampleRate:u.sampleRate,channels:g.length,frames:m.frames,created:new Date().toISOString(),saved:!1,name:lv(d.name),source:"file",snap:"bar",...m.region?{region:m.region}:{},normalize:{on:!0,gainDb:Ht(g,u.sampleRate)}};Be.set(b,Hn(g)),h.print=$t(g),h.saved=await qe.save(b,g),M.takes.push(h),G();const y=fv(Math.min(u.length,m.frames),u.sampleRate),x=ep({frames:m.frames,channels:g.length});n.push({id:b,bytes:x,line:mv({fileName:d.name,id:b,seconds:y,fit:m,bpm:f,fromName:p!==null,saved:h.saved,bytes:x})}),fn()}const i=e.length>En?` ${e.length-En} more not loaded: ${En} at a time.`:"",o=a.length===1?gv(a[0]):a.length?`Couldn't read ${a.join(", ")}: not audio files this browser can decode. A WAV or FLAC copy will load.`:"",s=n[0],l=n[n.length-1];Ti=[n.length===1&&s?s.line:s&&l?[`${n.length} files are takes ${s.id} to ${l.id}.`,pv(n)].filter(Boolean).join(" "):"",o].filter(Boolean).join(" ")+i,l&&B.kind==="idle"?await je(l.id):z()}function nw(){Un(!1),cn()&&(Z?(Ie=!0,ln()?.out?.(jt(Et,Ce))):St.stop({at:he()})),Er(),J?.clear({fadeMs:20}),Gt(!1)}function bp(e){M.master=Math.min(1,Math.max(0,e)),G(),Li&&L&&Li.gain.setTargetAtTime(M.master,L.currentTime,.01),ya.value=String(M.master),Ls.textContent=`${Math.round(M.master*100)}%`}async function aw(e){const t=Ky(M,e);Un(!1),Fa(),Object.assign(M,t),Be.clear(),ze.clear(),qe.forget(),He.clearAll(),hn.clear(),K="",G(),!(Ci&&!await Ci)&&(J?.setState(M.fx),bp(M.master),Gt(M.monitor),await je(M.selected))}function Un(e=!0){de.busy&&de.cancel(),B.kind!=="idle"&&(ce?.port.postMessage({type:"cancel"}),B={kind:"idle"},yt=null),ue=null,dn(),e&&z()}const ua=new Uy(M,e=>(Be.delete(e),qe.remove(e)));async function yp(e=M.selected){if(e!==null&&pe?.id!==e&&ze.delete(e),e===null)return;const t=M.takes.find(a=>a.id===e),n=M.selected===e;!t||!ua.delete(e)||(He.clear(e),hn.delete(e),se?.take===e&&Fa(),_e?.take===e&&(_e=null),G(),n?await je(M.takes.at(-1)?.id??null):z(),Sb({message:`Deleted ${Le(t)}`,actionLabel:"Undo",onAction:()=>{ua.undo(e)&&(G(),M.selected===e?je(e):z())},onClose:a=>{a!=="action"&&ua.settle(e)}}))}async function iw(e,t,n){if(M.takes.some(d=>d.fromVoice===e.id))return;const a=H().bpm,i=s0(t[0]?.length??0,e.sampleRate,a),o=t.slice(0,2).map(d=>{const u=new Float32Array(i.frames);return u.set(d.subarray(0,i.frames)),u}),s=M.nextId++,l={id:s,bars:i.bars,bpm:a,sampleRate:e.sampleRate,channels:o.length,frames:i.frames,created:new Date().toISOString(),saved:!1,name:`Voice pass ${n}`.slice(0,Pi),source:"mic",normalize:{on:!0,gainDb:e.normalizeDb??Ht(o,e.sampleRate)},fromVoice:e.id},c=La();c>0&&(l.tripMs=Math.round(c*1e3*10)/10),Be.set(s,Hn(o)),l.print=$t(o),l.saved=await qe.save(s,o),M.takes.push(l),G(),z()}async function ow(e){const t=M.takes.find(a=>a.fromVoice===e);if(!t)return;const n=M.selected===t.id;M.takes.splice(M.takes.indexOf(t),1),Be.delete(t.id),ze.delete(t.id),qe.remove(t.id),G(),n?await je(M.takes.at(-1)?.id??null):z()}function vp(e,t){const n=M.takes.find(a=>a.id===e);n&&(By(n,t),G(),z())}function xs(e,t,n,a="move"){if(!n)return;const i=M.takes.find(o=>o.id===e);i&&(He.record(e,Te(i),t,a),He.peek(e)&&hn.delete(e),Hi(i,t))}function Hi(e,t){vy(e,t)?e.region=void 0:e.region={start:t.start,end:t.end},G(),pe?.id===e.id&&Kt(),z()}const He=new ev,hn=new Map;function $s(e){const t=M.takes.find(i=>i.id===e),n=t&&He.undo(e);if(!t||!n)return!1;let a=!1;return n.recall&&(me&&tv(e,n,me)&&(De=me.before,me=null,a=!0),n.recall.was===null?pt.delete(e):pt.set(e,n.recall.was)),Tt=null,hn.set(e,{text:np(t,n,"undo",a),which:_i(n),at:performance.now()}),Hi(t,n.before),!0}function Ms(e){const t=M.takes.find(i=>i.id===e),n=t&&He.redo(e);if(!t||!n)return!1;hn.set(e,{text:np(t,n,"redo"),which:_i(n),at:performance.now()}),Tt=null;const a=n.recall?.slot;return a!==void 0&&wr(Lt(t)[a],n.after)?wp(e,a,!1,!1):(a!==void 0&&pt.set(e,a),Hi(t,n.after)),!0}async function As(e,t){const n=M.takes.find(a=>a.id===e);if(n){if(n.normalize)n.normalize.on=t;else{const a=t?await qe.load(n):null;if(t&&!a)return;n.normalize={on:t,gainDb:a?Ht(a,n.sampleRate):0}}G(),L&&Pe&&pe?.id===e&&Pe.gain.gain.setTargetAtTime(Fu(n),L.currentTime,.01),z()}}function Es(e,t){const n=M.takes.find(a=>a.id===e);n&&(t==="beat"?n.snap=void 0:n.snap=t,G(),t==="zero"&&kp(n),z())}const pt=new Map;let me=null,Tt=null;function Ss(e,t){const n=Ly(t);n?e.snippets=n:e.snippets=void 0,G()}function rw(e){const t=M.takes.find(a=>a.id===e);if(!t)return;const n=Sy(Lt(t),Te(t));n?(Tt=null,Ss(t,n.snippets),pt.set(e,n.slot)):Tt={id:e,text:Ty},z()}function sw(e,t){const n=M.takes.find(a=>a.id===e);n&&(Tt=null,Ss(n,Ku(Lt(n),t,Te(n))),pt.set(e,t),z())}function lw(e,t){const n=M.takes.find(a=>a.id===e);n&&(Tt=null,Ss(n,Ey(Lt(n),t)),pt.get(e)===t&&pt.delete(e),me?.id===e&&me.slot===t&&(me=null),z())}function wp(e,t,n=!1,a=!0){const i=M.takes.find(c=>c.id===e),o=i?Lt(i)[t]:null;if(!i||!o)return;Tt=null,a&&(He.record(e,Te(i),o,"move",{slot:t,was:pt.get(e)??null}),He.peek(e)&&hn.delete(e));const s=me?.id===e?me:null,l=!!L&&Ae?.id===e&&pe?.id===e&&!!Pe;if(s&&(n||s.slot===t))if(me=null,l){const c=H();De={id:e,beat:c.beatAt(he())+1.5*ga/ct(c.bpm)}}else De=s.before;else if(l&&L){const c=H(),d=c.beatAt(he()),u=ga/ct(c.bpm),p=s?s.before:De,f=p?.id===e?p.beat:0,m=Math.max(1e-6,Aa(i,Te(i))),g=f+Math.ceil((d+u-f)/m-1e-9)*m;De={id:e,beat:g},me={id:e,slot:t,when:dt(c.timeAt(g)),before:p}}pt.set(e,t),Hi(i,o)}function cw(e){return!me||me.id!==e?null:!L||L.currentTime>=me.when?(me=null,null):me.slot}const na=new Map;async function kp(e){const t=e.shiftMs??0,n=na.get(e.id);if(n&&n.shiftMs===t)return;na.set(e.id,{shiftMs:t,finder:null});const a=await Yt(e);na.get(e.id)?.shiftMs===t&&na.set(e.id,{shiftMs:t,finder:a?.length?ip(a,e.sampleRate):null})}function dw(e){const t=M.takes.find(a=>a.id===e);if(!t)return null;const n=na.get(e);return!n||n.shiftMs!==(t.shiftMs??0)?(kp(t),null):n.finder}async function Ts(e){if(pe?.id===e&&Ut()){await Tr();return}if(!await Fe()||!L)return;const t=L;ba=cn()?e:null,await Promise.all([t.state==="running"?null:t.resume().catch(()=>{}),M.selected!==e||pe?.id!==e?je(e):null]),Ut()?ba===e&&Kt(!0):await Tr()}const U=(e,t={},...n)=>{const a=document.createElement(e);for(const[i,o]of Object.entries(t))a.setAttribute(i,o);return a.append(...n),a},xp=document.getElementById("app");xp.classList.add("nc","nc-page");Cb();v0();const Wi=U("header",{class:"nc-page-hd"},U("div",{},U("h1",{class:"nc-page-title"},U("span",{style:"color: var(--nc-ui-instrument-lucy)"},"LUCY")," ",U("span",{class:"nc-page-sep"},"/")," AUDIO ",U("span",{class:"nc-page-sep"},"/")," ",U("span",{class:"nc-mono"},String(Ce).padStart(2,"0"))),U("p",{class:"nc-page-sub"},"A TRIKI instrument."))),ya=U("input",{type:"range",class:"nc-range",id:"lucy-master",min:"0",max:"1",step:"0.01",value:String(M.master),"data-nc-id":"lucy-master"});ya.addEventListener("input",()=>bp(Number(ya.value)));const Ls=U("span",{class:"nc-readout","data-nc-readout":""});Ls.textContent=`${Math.round(M.master*100)}%`;const _t=U("input",{type:"file",accept:av});_t.multiple=!0;_t.hidden=!0;_t.addEventListener("change",()=>{const e=[..._t.files??[]];_t.value="",e.length&&Lr(e)});const Cr=(e,t)=>{const n=U("button",{type:"button",class:"nc-page-action","data-lucy-action":e.toLowerCase()},e);return n.addEventListener("click",t),P(`action:${e.toLowerCase()}`,n,n),n},Lc=qb({panel:U("div",{},U("div",{class:"nc-field","data-nc-row":"","data-nc-slider":"",style:"width: calc(var(--nc-ui-space-64) * 3)"},U("label",{class:"nc-label",for:"lucy-master"},"Master"),ya,Ls),Cr("Save",()=>void ks()),Cr("Load",()=>_t.click()))});Wi.append(U("div",{class:"nc-page-actions"},Lc.panel,Cr("Panic",nw),Lc.button,_t));P("page:title",Wi.querySelector(".nc-page-title"));P("master",Wi.querySelector('label[for="lucy-master"]'),ya);const Cs=U("div",{class:"nc-stack","data-nc-layout":"adjacent"});xp.append(Wi,U("main",{class:"nc-page-body"},Cs));function uw(){const e=H(),t=de.phase;if(t.kind==="waiting")return"Waiting for Master…";if(t.kind==="recording"){const a=e.beatAt(he()),i=un();if(i!==null)return`Count-in: ${i}`;if(a<t.startBeat)return"Waiting for Master…";const o=Math.floor((a-t.startBeat)/4)+1;return`Recording Master bar ${Math.min(o,t.bars)} of ${t.bars}`}if(B.kind!=="idle"){const a=e.beatAt(he()),i=un();if(i!==null)return`Count-in: ${i}`;if(a<B.startBeat){const s=Math.ceil((B.startBeat-a)/4);return`Armed: recording in ${s} bar${s===1?"":"s"}`}const o=Math.floor((a-B.startBeat)/4)+1;return`Recording bar ${Math.min(o,M.bars)} of ${M.bars}`}if(!cn())return M.takes.length?"Stopped":ye()==="master"?"Record to take the Master":"Arm to record a take";if(Ie)return"Sitting out";const n=pe?M.takes.find(a=>a.id===pe?.id):void 0;return n?`Playing ${Le(n)}`:"Playing (no take yet)"}function $p(){if(pn()){const e=oe.voice.kind;return oe.busy?"Cancel":e==="added"||e==="quiet"||e==="saving"?"Record another":"Record voice pass"}return pw()}function pw(){const e=de.phase;return e.kind==="waiting"?"Armed":e.kind==="recording"?H().beatAt(he())<e.startBeat?"Armed":"Recording":B.kind==="armed"?"Armed":B.kind==="recording"?"Recording":"Record"}function hw(){const e=pn(),t=!e&&(B.kind!=="idle"||de.busy),n=M.lupa.thresholdDb;return{id:"transport",title:"Transport",controls:[{type:"button",id:"play",label:Ut()?"Stop":"Play",on:Ut(),onPress:()=>void Tr()},{type:"button",id:"arm",label:$p(),on:t,ariaLabel:e?oe.busy?"Cancel the voice pass":"Record a voice pass: Lupa's next whole loop from the mic":t?"Cancel the take":ye()==="master"?"Record the Master from the next bar line the music plays":"Record a take from the next bar",onPress:()=>void up()},{type:"group",id:"mic",title:"Mic settings",collapse:"phone",controls:[{type:"slider",id:"mic-threshold",label:"Mic threshold",min:Wt,max:Ma,step:1,value:n,valueText:fw(n),onChange:a=>oe.setThreshold(a)}]},{type:"choice",id:"bars",label:"Length (bars)",value:String(M.bars),options:Qa.map(a=>({value:String(a),label:`${a} bar${a===1?"":"s"}`})),onChange:a=>{M.bars=Number(a),G(),z()}},{type:"group",id:"count",title:"Count-in",collapse:"phone",summary:yw(),controls:[...ww(),...vw()]}]}}function fw(e){return`${e<0?"−":""}${Math.abs(e)} dB`}function To(){const e=[{value:"mic",label:"Input"},...ms()?[{value:"computer",label:"Computer audio"}]:[],...rp()?[{value:"master",label:"Master"}]:[]];return e.length<2?[]:[{type:"choice",id:"record-from",label:"Record from",value:ye(),options:e,onChange:t=>Ca(t==="master"?"master":t==="computer"?"computer":"mic")}]}function mw(){const e=M.input,t=Se.map(n=>({value:n.id,label:n.label}));return e&&!Se.some(n=>n.id===e.id)&&t.push({value:e.id,label:`${e.label} (not connected)`}),[{value:"default",label:"Default input"},...t]}const Ni=()=>K?[{type:"note",id:"notice",text:K}]:[];function gw(){return xe?[{type:"readout",id:"computer-source",label:"From",value:xe.label},{type:"canvas",id:"meter",label:"Level",paint:"meter",level:Math.min(1,Mt)},{type:"button",id:"stop-sharing",label:"Stop sharing",on:!1,onPress:()=>{Fi(),K="",z()}},{type:"note",id:"rights-note",text:"Takes here: unknown rights."},...Ni()]:[{type:"label",id:"capture-label",text:"What to capture"},{type:"button",id:"share",label:"Pick tab or screen",on:!0,onPress:()=>void cp()},{type:"note",id:"share-how",text:"Web page: pick its tab."},{type:"note",id:"share-how-app",text:"Another app: Entire screen."},{type:"note",id:"share-how-tick",text:"Then tick Share audio."},...Ni()]}function bw(){return ye()==="master"?{id:"input",title:"Input",controls:[...To(),{type:"note",id:"master-note",text:"Internal: no monitor, no nudge."},...Ni()]}:ye()==="computer"?{id:"input",title:"Input",controls:[...To(),...gw()]}:{id:"input",title:"Input",controls:[...To(),...Se.length?[{type:"select",id:"input-device",label:"Input",value:M.input?.id??"default",options:mw(),onChange:e=>void zv(e)}]:[],ge?{type:"readout",id:"source",label:Se.length?"Format":"Input",value:`${Ta===2?"Stereo":"Mono"} · ${Math.round((L?.sampleRate??48e3)/100)/10} kHz`}:{type:"button",id:"allow",label:"Allow the mic",on:!1,onPress:()=>void ut()},...ge||Se.length?[]:[{type:"note",id:"inputs-after",text:"Then choose your input."}],{type:"canvas",id:"meter",label:"Level",paint:"meter",level:Math.min(1,Mt)},{type:"choice",id:"monitor",label:"Monitor",value:M.monitor?"on":"off",options:[{value:"off",label:"Monitor off"},{value:"on",label:"Monitor on"}],onChange:e=>Gt(e==="on")},...sp?[{type:"note",id:"processing",text:"Voice processing is on: takes may sound squashed."}]:[],...Ni(),{type:"group",id:"input-more",title:"Timing",collapse:"phone",summary:`Round trip ${Mp()} · Nudge ${Ap()}`,controls:[{type:"label",id:"timing-label",text:"Timing"},...Dw().controls??[]]}]}}function yw(){const e=Z?.metronome?` · click ${M.click?"on":"off"}`:"";if(!M.countIn)return`Count-in off${e}`;const t=M.cue==="sound"?"Click":M.cue==="visual"?"Number":"Both";return`Count-in ${M.countIn} · ${t}${e}`}function Mp(){return M.roundTripMs===null?`${Math.round(La()*1e3)} ms (estimate)`:`${M.roundTripMs} ms`}function Ap(){return`${M.nudgeMs>0?"+":""}${M.nudgeMs} ms`}function vw(){return Z?.metronome?[{type:"label",id:"click-label",text:"Click while recording"},{type:"choice",id:"click",label:"Click while recording",value:M.click?"on":"off",options:[{value:"off",label:"Off"},{value:"on",label:"On"}],onChange:e=>{M.click=e==="on",G(),dn(),z()}},{type:"note",id:"click-note",text:"Never in the take."}]:[]}function ww(){return[{type:"label",id:"count-in-label",text:"Count-in"},{type:"choice",id:"count-in",label:"Count-in",value:String(M.countIn),options:[{value:"0",label:"Off"},{value:"4",label:"4 beats"},{value:"8",label:"8 beats"}],onChange:e=>{M.countIn=Number(e)===4?4:Number(e)===8?8:0,G(),z()}},...M.countIn?[{type:"label",id:"cue-label",text:"Count-in cue"},{type:"choice",id:"cue",label:"Cue",value:M.cue,options:[{value:"sound",label:"Click"},{value:"visual",label:"Number"},{value:"both",label:"Both"}],onChange:e=>Qv(e==="sound"||e==="visual"?e:"both")}]:[]]}function kw(){return{id:"takes",title:"Takes",summary:M.takes.length?`${M.takes.length} take${M.takes.length===1?"":"s"}`:"No takes",status:Ti,controls:[]}}const Be=new Map,Lo=new Set;let Cc=Promise.resolve();function xw(e){Be.has(e.id)||Lo.has(e.id)||(Lo.add(e.id),Cc=Cc.then(async()=>{const t=await Yt(e).catch(()=>null);Lo.delete(e.id),!(!M.takes.includes(e)&&!ua.held.includes(e.id))&&(Be.set(e.id,t?Hn(t):null),fn())}))}let ue=null,Co=!1;function Ep(){const e=H(),t=de.phase;if(t.kind==="waiting")return"Waiting for Master…";if(t.kind==="recording"){const n=e.beatAt(he()),a=un();if(a!==null)return`Count-in · ${a}`;if(n<t.startBeat)return"Waiting for Master…";const i=Math.floor((n-t.startBeat)/Y)+1;return`Recording · bar ${Math.min(i,t.bars)} of ${t.bars}`}if(B.kind!=="idle"){const n=e.beatAt(he()),a=un();if(a!==null)return`Count-in · ${a}`;if(n<B.startBeat){const o=Math.ceil((B.startBeat-n)/Y);return`Armed · recording in ${o} bar${o===1?"":"s"}`}const i=Math.floor((n-B.startBeat)/Y)+1;return`Recording · bar ${Math.min(i,M.bars)} of ${M.bars}`}return""}function $w(){const e=de.phase,t=ss();if(!L||!t)return;if(e.kind==="waiting"){ue??={id:-1,source:"master",bars:M.bars,builder:new $i(0)};return}if(e.kind!=="recording"||((!ue||ue.id!==e.id)&&(ue={id:e.id,source:"master",bars:e.bars,builder:new $i(e.to-e.from)}),Co))return;const n=e.from+ue.builder.frames,a=Math.min(e.to,Math.floor(L.currentTime*L.sampleRate)-2048);if(a-n<4096)return;Co=!0;const i=ue;t.take("master",n,a).then(o=>{o&&ue===i&&(i.builder.add(o),fn())}).catch(()=>{}).finally(()=>{Co=!1})}function Mw(){if(!(B.kind!=="idle"||de.busy))return null;const t=ue?.bars??M.bars,n=ue?.builder;return{label:Ep(),count:os(M.cue)?un():null,source:de.busy?"master":B.kind!=="idle"?B.from:"mic",peaks:n&&n.totalFrames>0?n.peaks:null,filled:n?.filled??0,bars:Array.from({length:Math.max(0,t-1)},(a,i)=>(i+1)/t)}}function Aw(){const e=Ct();for(const n of M.takes)xw(n);const t=e.find(n=>n.instance===se?.to)??e[0];return{takes:[...M.takes].reverse(),selected:M.selected,playing:Ut()&&pe?pe.id:null,peaks:n=>Be.get(n),canSend:e.length>0,sendName:e.length===1?e[0]?.name??"Sampler":"Sampler",picker:se&&t?{take:se.take,receivers:e,to:t.instance,target:se.target,name:se.name??"",defaultName:(()=>{const n=M.takes.find(a=>a.id===se?.take);return n?Le(n):""})(),sending:rn}:null,sendNote:_e,timing:n=>dp(n),timingDone:Je?{take:Je.take,text:Je.text}:null,live:Mw(),hint:ye()==="master"?"Record takes the Master on the next bar.":"Record takes the mic on the next bar.",tempo:Z?"the Studio tempo":`${Math.round(H().bpm)} BPM`,drop:Rn?{...Rn,next:M.nextId,bpm:Math.round(H().bpm)}:null,undoSteps:n=>He.count(n).undo,now:Date.now()}}const va=new vv({load:()=>_t.click(),select:e=>void je(e),play:e=>void Ts(e),preload:e=>Jv(e),rename:vp,openSend:e=>fp(e),pickTo:e=>{const t=Ct().find(n=>n.instance===e);t&&se&&(se={...se,to:t.instance,target:hp(t)}),z()},pickTarget:e=>{se&&(se={...se,target:e}),z()},pickName:e=>{se&&(se={...se,name:e})},send:()=>void ys(),cancelSend:()=>{rn||(Fa(),z())},download:e=>void ks(e),remove:e=>void yp(e),setRegion:xs,undo:e=>$s(e),redo:e=>Ms(e),setSnap:Es,zeros:dw,setNormalize:(e,t)=>void As(e,t),setShift:(e,t)=>void ji(e,t),matchTiming:Pv,dismissTiming:_v,undoTiming:Ov,cancelRecording:()=>Un(),openEditor:e=>void Tp(e)});function fn(){va.render(Aw())}let Rn=null,Sn=0;function Sp(e){const t=[...e.dataTransfer?.items??[]].map(a=>({kind:a.kind,type:a.type})),n=sv(t);return n==="none"?null:{kind:n,count:t.filter(a=>a.kind==="file").length}}function Ui(e){e?.kind===Rn?.kind&&e?.count===Rn?.count||(Rn=e,fn())}document.addEventListener("dragenter",e=>{const t=Sp(e);t&&(e.preventDefault(),Sn++,Ui(t))});document.addEventListener("dragover",e=>{const t=Sp(e);t&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=t.kind==="other"?"none":"copy"),Ui(t))});document.addEventListener("dragleave",e=>{Rn&&(Sn=Math.max(0,Sn-1),(Sn===0||!e.relatedTarget)&&(Sn=0,Ui(null)))});document.addEventListener("drop",e=>{const t=[...e.dataTransfer?.files??[]];if(!t.length)return;e.preventDefault(),Sn=0,Ui(null);const n=t.filter($c),a=t.filter(i=>!$c(i));n.length?Lr(n).then(()=>{a.length&&(Ti=`${Ti} Not audio, so not loaded: ${a.map(i=>i.name).join(", ")}.`.trim(),z())}):Lr(t)});let I=null,wa=0;const At=new Ev({take:()=>{const e=I&&M.takes.find(t=>t.id===I?.id);return e&&I?{meta:e,data:I.data}:null},setRegion:(e,t,n)=>{I&&xs(I.id,e,t,n)},history:()=>{if(!I)return null;const e=He.count(I.id),t=hn.get(I.id)??null;return{undo:e.undo,redo:e.redo,next:He.peek(I.id),words:t?.text??nv(e.undo),moved:t?{which:t.which,at:t.at}:null}},undo:()=>{I&&$s(I.id)},redo:()=>{I&&Ms(I.id)},setSnap:e=>{I&&Es(I.id,e)},setNormalize:e=>{I&&As(I.id,e)},setShift:e=>{I&&ji(I.id,e)},play:()=>{I&&Ts(I.id)},playPos:()=>{const e=ws();return I&&e.id===I.id&&e.at>=0?e.at:null},timingWords:e=>`${us(e.shiftMs??0)}${e.tripMs?` · ${Lw(e.tripMs)} round trip taken off when recorded`:""}`,close:()=>Lp(),sendInfo:()=>Ew(),send:e=>void Tw(e),sendWords:()=>I&&_e?.take===I.id?_e.text:"",snippets:()=>{const e=I&&M.takes.find(t=>t.id===I?.id);return e?{slots:Lt(e),recalled:pt.get(e.id)??null,queued:cw(e.id),message:Tt?.id===e.id?Tt.text:""}:null},saveSnippet:()=>{I&&rw(I.id)},storeSnippet:e=>{I&&sw(I.id,e)},clearSnippet:e=>{I&&lw(I.id,e)},recallSnippet:(e,t)=>{I&&wp(I.id,e,t)}});document.body.append(At.el);let Tn=!1;function Ew(){if(!Z?.sendAudio)return null;const e=Ct()[0];if(!e)return Z.addInstrument?{name:"NYX",pads:[],next:"",add:!0,busy:Tn}:null;const t=e.targets.find(n=>!n.filled);return{name:e.brand??e.name,pads:e.targets.map(n=>({id:n.id,filled:!!n.filled})),next:t?.id??"",add:!1,busy:Tn||rn}}async function Sw(e,t=2e4){const n=performance.now()+t;for(;performance.now()<n;){const a=Ct().find(i=>i.instance===e);if(a)return a;await new Promise(i=>setTimeout(i,150))}return null}async function Tw(e){const t=I?.id;if(!(t===void 0||Tn||rn||!Z?.sendAudio)){Tn=!0,At.sendChanged();try{let n=Ct()[0];if(!n){const i=Z.addInstrument?.({v:1,type:"nyx"})??null;_e={take:t,text:"Adding a Sampler…"},At.sendChanged();const o=i?await Sw(i):null;if(!o){_e={take:t,text:"Not sent: the Sampler didn't open in time. Try again."};return}n=o}const a=e??n.targets.find(i=>!i.filled)?.id??"";if(!a){_e={take:t,text:`Not sent: every pad on ${n.brand??n.name} holds a sound. Choose a pad.`};return}se={take:t,to:n.instance,target:a},Tn=!1,await ys()}finally{Tn=!1,At.sendChanged()}}}const Lw=e=>`${Number.isInteger(e)?e:e.toFixed(1)} ms`;async function Tp(e){const t=M.takes.find(i=>i.id===e);if(!t)return;const n=++wa,a=await Yt(t);if(n===wa){if(!a?.length){K=`${Le(t)}'s audio isn't in this browser.`,z();return}I={id:e,data:a,shiftMs:t.shiftMs??0},At.open()||(I=null)}}function Lp(){wa++,At.close(),I=null}function Cw(){if(!I||!At.isOpen)return;const e=M.takes.find(n=>n.id===I?.id);if(!e){Lp();return}const t=e.shiftMs??0;if(t!==I.shiftMs){const n=I.id;I.shiftMs=t;const a=++wa;Yt(e).then(i=>{a!==wa||!I||I.id!==n||!i?.length||(I.data=i,At.refresh())})}At.refresh()}const Vi=new Map;function Cp(e,t,n){J?.setParam(e,t,n),z()}function Fw(e,t){const n="hacks-eq-graph";return Vi.set(n,"hack:eq:graph"),hf(J,e,{id:n,on:t,set:(a,i)=>Cp(e,a,i),help:{graph:rt["hack:eq:graph"],low:rt["hack:eq:node:low"],lowmid:rt["hack:eq:node:lowmid"],mid:rt["hack:eq:node:mid"],highmid:rt["hack:eq:node:highmid"],high:rt["hack:eq:node:high"]}})}function Fc(e,t,n){const a=Number(J?.getParam(t,n.key)??n.default),i=`hacks-${t}-${n.key}`;Vi.set(i,`hack:${e}:${n.key}`);const o=s=>Cp(t,n.key,s);return n.options?{type:"select",id:i,label:n.label,value:String(a),options:n.options.map(s=>({value:String(s.value),label:s.label})),onChange:s=>o(Number(s))}:{type:"slider",id:i,label:n.label,min:n.min,max:n.max,step:n.step??.001,taper:um(n),value:a,valueText:Kc(n,a,H().bpm),onChange:o}}function Nw(e){const t=J?.getChain().find(n=>n.type===e)?.id??e;return J?J.getParam(t,"bypass")===!1:!1}function Nc(e,t){const n=J?.getChain().find(s=>s.type===e)?.id??e,a=Ee(e),i=a?.dials??[],o=s=>!!a?.fold||!!s.more;return Vi.set(`hacks-${e}`,`hack:${e}`),{type:"fx",id:`hacks-${e}`,title:a?.label??e,depth:t,on:J?J.getParam(n,"bypass")===!1:!1,onToggle:s=>{J?.setParam(n,"bypass",!s),z()},controls:[...e==="eq"?[Fw(n,J?J.getParam(n,"bypass")===!1:!1)]:[],...i.filter(s=>!o(s)).map(s=>Fc(e,n,s))],more:i.filter(s=>o(s)).map(s=>Fc(e,n,s)),...a?.fold?{moreLabel:a.fold}:{},maxHelp:rt["hack:max"],meter:id(J,n)??void 0,meterHelp:rt["hack:meter"]}}function zw(){return{id:"hacks",title:"Hacks",controls:[{type:"group",id:"hacks-cards",title:"EQ & Compressor",collapse:"phone",summary:An.map(e=>`${Ee(e)?.label??e} ${Nw(e)?"on":"off"}`).join(" · "),controls:[Nc("eq",1),Nc("compressor",2)]}]}}function Dw(){return{id:"timing",title:"Timing",controls:[{type:"readout",id:"roundtrip",label:"Round trip",value:Mp()},{type:"button",id:"calibrate",label:qn?"Listening…":"Calibrate",on:qn,onPress:()=>void tw()},{type:"slider",id:"nudge",label:"Nudge",min:-10,max:10,step:.5,value:M.nudgeMs,valueText:Ap(),onChange:e=>{M.nudgeMs=e,G(),z()}}]}}const qw="http://www.w3.org/2000/svg",$n=(e,t)=>{const n=document.createElementNS(qw,e);for(const[a,i]of Object.entries(t))n.setAttribute(a,i);return n},Fr=U("div",{class:"lucy-vp","data-lucy":"vp"}),Fp=U("span",{class:"lucy-meter-fill"}),Fs=U("span",{class:"lucy-meter-mark","aria-hidden":"true"}),ke=U("div",{class:"lucy-meter",role:"meter","aria-label":"Mic level","aria-valuemin":String(Wt),"aria-valuemax":String(Ma),"data-lucy":"meter"},Fp,Fs),Np=U("span",{class:"nc-label"},"Mic"),Bw=U("div",{class:"lucy-mic"},Np,ke),Ns=U("div",{class:"lucy-vp-body"});Fr.append(Bw,Ns);P("mic-meter",Np,ke);P("mic-mark",Fs);let Nr=Number.NEGATIVE_INFINITY;const zc=1500,Dc=e=>Math.max(0,Math.min(1,(e-Wt)/(Ma-Wt)));ke.addEventListener("pointerdown",e=>{const t=i=>{const o=ke.getBoundingClientRect();if(o.width<=0)return;const s=Math.max(0,Math.min(1,(i-o.left)/o.width));oe.setThreshold(Wt+s*(Ma-Wt))};ke.setPointerCapture?.(e.pointerId),ke.dataset.drag="",t(e.clientX);const n=i=>t(i.clientX),a=()=>{delete ke.dataset.drag,ke.removeEventListener("pointermove",n),ke.removeEventListener("pointerup",a),ke.removeEventListener("pointercancel",a)};ke.addEventListener("pointermove",n),ke.addEventListener("pointerup",a),ke.addEventListener("pointercancel",a)});function Rw(){const e=ye()==="mic"?!!ge:ye()==="computer"?!!xe:!1,t=Ja(M.lupa.thresholdDb),n=Mt>0?20*Math.log10(Mt):-120,a=e&&Mt>=t;a&&(Nr=performance.now()),Fp.style.width=`${e?Dc(n)*100:0}%`,Fs.style.left=`${Dc(M.lupa.thresholdDb)*100}%`,ke.toggleAttribute("data-loud",a),ke.toggleAttribute("data-off",!e),ke.setAttribute("aria-valuenow",String(Math.max(Wt,Math.round(n)))),ke.setAttribute("aria-valuetext",e?`${Math.round(n)} dB`:"Off")}function Iw(){const e=ye();return e==="master"?{text:"Recording the Master: no mic.",warn:!1,allow:!1}:e==="computer"?xe?performance.now()-Nr<zc?{text:"Computer audio on · loud enough",warn:!1,allow:!1}:{text:"Computer audio on · quiet",warn:!1,allow:!1}:{text:"Choose a tab or screen to record.",warn:!1,allow:!1}:ge?performance.now()-Nr<zc?{text:"Mic on · loud enough",warn:!1,allow:!1}:{text:"Mic on · too quiet — sing louder or lower the threshold",warn:!0,allow:!1}:{text:"Allow the mic to record.",warn:!1,allow:!0}}function Yn(e,t,n={}){const s=$n("svg",{viewBox:"0 0 400 40",preserveAspectRatio:"none","aria-hidden":"true"});s.append($n("line",{class:"base",x1:"0",x2:String(400),y1:String(20),y2:String(20)}));for(let d=1;d<e;d++){const u=String(d*400/e);s.append($n("line",{class:"bar",x1:u,x2:u,y1:"0",y2:String(40)}))}if(t.length>1){const d=Math.min(1,t.length/128),u=t.map((m,g)=>{const b=g/Math.max(1,t.length-1)*d*400,h=n.quiet?.6:Math.max(.6,m*(40/2-3));return[b,h]}),p=u.map(([m,g])=>`${m.toFixed(1)},${(20-g).toFixed(1)}`),f=[...u].reverse().map(([m,g])=>`${m.toFixed(1)},${(20+g).toFixed(1)}`);s.append($n("path",{class:"wave",d:`M${p.join(" L")} L${f.join(" L")} Z`}))}if(n.kept!==void 0&&n.kept<1){const d=String(n.kept*400);s.append($n("line",{class:"cut",x1:d,x2:d,y1:"0",y2:String(40)}))}const l=$n("line",{class:"head",x1:"0",x2:"0",y1:"0",y2:String(40)});l.setAttribute("visibility",n.head===null||n.head===void 0?"hidden":"visible"),n.head!==null&&n.head!==void 0&&(l.setAttribute("x1",String(n.head*400)),l.setAttribute("x2",String(n.head*400))),s.append(l);const c=U("div",{class:"lucy-strip","data-lucy":"strip"});return n.quiet&&(c.dataset.quiet=""),c.append(s),n.start&&c.append(U("span",{class:"lucy-dot lucy-strip-start","data-hollow":""})),c}const Xn=e=>U("div",{class:"lucy-bars",style:`--lucy-bars:${e}`,"aria-hidden":"true"},...Array.from({length:e},(t,n)=>U("span",{},String(n+1)))),Qn=(e=!1)=>U("span",{class:"lucy-dot","aria-hidden":"true",...e?{"data-hollow":""}:{}}),Ne=(e,...t)=>U("p",{class:"lucy-line",...e},...t),ot=e=>U("span",{class:"lucy-sub"},e),Zn=(...e)=>U("p",{class:"lucy-help"},...e),zp=(e,t,n)=>{const a=U("button",{type:"button",class:"lucy-link","data-lucy":t},e);return a.addEventListener("click",n),a},Dp=()=>cn()?H().beatAt(he()):null;function qp(e){if(e.kind!=="recording")return null;const t=Dp();return t===null?null:Math.max(0,Math.min(1,(t-e.beat)/e.lengthBeats))}const Pw=e=>{const t=Math.max(1,Math.ceil(e/4-1e-6));return t===1?"bar 1":`bars 1–${t}`};function Ow(){const e=oe.voice,t=oe.jammingNow(),n=[];if(!pn()&&(B.kind!=="idle"||de.busy)){const i=un(),s=H().beatAt(he()),l=de.phase;if(i!==null)return n.push(Ne({"data-lucy":"count"},U("span",{class:"lucy-big"},String(i)),ot(`Count-in · then ${M.bars} bar${M.bars===1?"":"s"}`))),{key:`count|${i}`,nodes:n};if(l.kind==="waiting"||l.kind==="recording"&&s<l.startBeat)return n.push(Ne({"data-lucy":"take-line"},Qn(!0),"Waiting for the Master")),{key:"master-wait",nodes:n};if(l.kind==="recording"){const c=Math.min(l.bars,Math.floor((s-l.startBeat)/4)+1);return n.push(Ne({"data-lucy":"take-line"},Qn(),"Recording the Master",ot(`· bar ${c} of ${l.bars}`))),{key:`master|${c}`,nodes:n}}if(B.kind!=="idle"&&s<B.startBeat){const c=Math.ceil((B.startBeat-s)/4);return n.push(Ne({"data-lucy":"take-line"},Qn(!0),"Armed",ot(`· recording in ${c} bar${c===1?"":"s"}`))),{key:`armed|${c}`,nodes:n}}if(B.kind!=="idle"){const c=Math.min(M.bars,Math.floor((s-B.startBeat)/4)+1);return n.push(Ne({"data-lucy":"take-line"},Qn(),"Recording a take",ot(`· bar ${c} of ${M.bars}`))),{key:`rec|${c}`,nodes:n}}}const a=i=>Math.max(1,Math.round(i/4));switch(e.kind){case"idle":return t&&n.push(Zn("Lupa is playing · records the next loop as a pass")),{key:`idle|${t}`,nodes:n};case"asking":return n.push(Ne({"data-lucy":"voice-line"},ot("Asking Lupa for its next loop…"))),{key:"asking",nodes:n};case"armed":{const i=Dp(),o=i===null?null:Math.max(1,Math.ceil(e.beat-i-1e-9)),s=i===null?null:oe.loopAt(i),l=e.started||!s?o!==null&&i!==null&&i>=e.beat-4?`Lupa is starting: count-in beat ${Math.min(4,Math.max(1,5-o))} of 4.`:"Lupa is starting.":`Lupa is on bar ${s.bar} of ${s.bars}, beat ${s.beat}. Records from bar 1.`;return n.push(U("div",{class:"lucy-big","data-lucy":"starts-in"},o===null?"Starts soon…":`Starts in ${o}…`),Ne({},ot(l)),Yn(a(e.lengthBeats),[],{start:!0}),Xn(a(e.lengthBeats))),{key:`armed|${o}|${l}`,nodes:n}}case"recording":{const i=a(e.lengthBeats),o=qp(e)??0,s=Math.min(i,Math.floor(o*i)+1);return n.push(Ne({"data-lucy":"voice-line"},Qn(),`Recording voice pass ${e.pass}`,ot(`· bar ${s} of ${i}`)),Yn(i,e.peaks,{head:o}),Xn(i),Zn("Lupa records this one loop, then goes back to Play by itself. Cancel throws this loop away.")),{key:`rec|${s}|${e.peaks.length}`,nodes:n}}case"saving":{const i=a(e.lengthBeats);return n.push(Ne({"data-lucy":"voice-line"},ot(`Keeping voice pass ${e.pass}…`)),Yn(i,e.peaks),Xn(i)),{key:`saving|${e.peaks.length}`,nodes:n}}case"added":{const i=a(e.lengthBeats),o=e.keptBeats<e.lengthBeats-.001;return n.push(Ne({"data-lucy":"voice-line","data-done":""},U("span",{"aria-hidden":"true"},"✓"),`Voice pass ${e.pass} added`,ot(o?`(${Pw(e.keptBeats)}, the jam stopped)`:t?"· Lupa is back in Play":"")),Yn(i,e.peaks,{kept:e.keptBeats/e.lengthBeats}),Xn(i),Zn(zp("Undo","undo",()=>oe.undo())," removes it from Lupa.")),{key:`added|${e.pass}|${o}|${t}`,nodes:n}}case"quiet":{const i=a(e.lengthBeats);return n.push(Ne({"data-lucy":"voice-line","data-warn":""},"Too quiet: this loop was not kept"),Yn(i,e.peaks,{quiet:!0}),Xn(i),Zn("The mic never reached the mark. Sing closer or louder, or drag the mark left, then press Record another.")),{key:`quiet|${t}`,nodes:n}}case"undone":return n.push(Ne({"data-lucy":"voice-line"},ot(`Voice pass ${e.pass} is out of Lupa.`))),t&&n.push(Zn("Lupa is playing · records the next loop as a pass")),{key:`undone|${t}`,nodes:n};case"failed":return n.push(Ne({"data-lucy":"voice-line","data-warn":""},e.text)),{key:`failed|${e.text}`,nodes:n}}}let qc="",Bc=Number.NEGATIVE_INFINITY;function zs(e=!0){Rw();const t=performance.now();(e||t-Bc>=100)&&(Bc=t,_w()),jw()}function _w(){const e=Iw(),{key:t,nodes:n}=Ow(),a=`${e.text}|${e.allow}|${t}`;if(a!==qc){qc=a;const i=U("p",{class:"lucy-status",role:"status","data-lucy":"mic-status"},e.text);e.warn&&(i.dataset.warn=""),e.allow&&i.append(" ",zp("Allow the mic","allow-mic",()=>void ut())),Ns.replaceChildren(i,...n)}}function jw(){const e=qp(oe.voice);if(e!==null){const t=Ns.querySelector(".lucy-strip .head");if(t){const n=String(e*400);t.setAttribute("x1",n),t.setAttribute("x2",n)}}}function Hw(e){const t=e?.querySelector('[data-nc-id="arm"]');if(!t||!e)return;let n=t;for(;n.parentElement&&n.parentElement!==e&&!n.parentElement.matches(".nc-module-body, .nc-section, [role=group]");)n=n.parentElement;n.nextElementSibling!==Fr&&n.after(Fr);const a=t.matches("button")?t:t.querySelector("button");if(a){const i=pn()?oe.busy?"stop":"rec":"";(a.getAttribute("data-lucy-mark")??"")!==i&&(i?a.setAttribute("data-lucy-mark",i):a.removeAttribute("data-lucy-mark"));const o=a.textContent??"";a.getAttribute("data-lucy-words")!==o&&(a.hasAttribute("data-lucy-words")&&(a.removeAttribute("data-lucy-fade"),a.offsetWidth,a.setAttribute("data-lucy-fade","")),a.setAttribute("data-lucy-words",o))}}function Bp(e,t){if(e.update(t),t.id==="takes"){const a=e.el.querySelector(".nc-module-body");a&&va.el.parentElement!==a&&a.append(va.el)}const n=[...t.controls??[],...(t.sections??[]).flatMap(a=>a.controls)];w0(e.el,t.id,n,a=>Vi.get(a)??a),t.id==="transport"&&(Hw(e.el.querySelector(".nc-module-body")),zs())}const Ds=[hw,bw,kw,zw].map(e=>({def:e,handle:jb(e())}));Hb(Cs,Ds.map(e=>e.handle),"adjacent");Cs.dataset.lucyLayout="";z();function z(){for(const e of Ds)Bp(e.handle,e.def());fn(),Cw(),Ww()}function Ww(){const e=document.querySelector('[data-nc-id="hacks-compressor"]');if(!e)return;const t=J?.getChain().find(a=>a.type==="compressor")?.id??"compressor",n=t0(e,{source:id(J,t),color:"var(--nc-ui-instrument-lucy)",threshold:()=>{const a=J?.getParam(t,"threshold_db");return typeof a=="number"?a:null},on:()=>J?J.getParam(t,"bypass")===!1:!1});P("comp-gauge",n)}function Uw(){const e=Ds[1];e&&Bp(e.handle,e.def()),zs(!1)}let Rc="";const Vw=document.title;let Ic="",Pc=0;const Gw=matchMedia("(prefers-reduced-motion: reduce)");let Oc="",_c=0,jc=!1;function Rp(e){oe.tick();const t=pn();if(t!==jc&&(jc=t,z()),zs(!1),e-_c>1e3){_c=e;const d=JSON.stringify(Ct().map(u=>[u.instance,u.name,u.targets.map(p=>p.name)]));d!==Oc&&(Oc=d,z())}if(B.kind!=="idle"){const d=H();B.kind==="armed"&&d.beatAt(he())>=B.startBeat&&(B={...B,kind:"recording"})}const n=os(M.cue)?un():null,a=b0(Vw,n);document.title!==a&&(document.title=a);const i=uw(),o=Ep();(i!==Rc||o!==Ic)&&(Rc=i,Ic=o,z()),de.busy&&$w(),e-Pc>3e4&&(Pc=e,fn());const s=ws(),l=s.id===null?void 0:M.takes.find(d=>d.id===s.id);let c=s.at;if(Gw.matches&&l&&c>=0){const d=l.frames/l.sampleRate/ct(l.bpm);c=Math.floor(c*d)/d}va.setPlayhead(Ut()?s.id:null,c),requestAnimationFrame(Rp)}requestAnimationFrame(Rp);Nv.start();if(Z)Fe().then(()=>je(M.selected)),Z.providePreset?.({format:hs,version:Ei,get:()=>Gy(M),set:aw});else{const e=()=>{Fe().then(()=>je(M.selected))};document.addEventListener("pointerdown",e,{once:!0,capture:!0}),document.addEventListener("keydown",e,{once:!0,capture:!0})}window.__lucy={state:M,clock:St,get playing(){return Ae&&{id:Ae.id,when:Ae.when,start:Ae.start,length:Ae.length}},get snippetQueue(){return me&&{id:me.id,slot:me.slot,when:me.when}},lupa:oe,get recordLabel(){return $p()},get voiceMode(){return pn()},get ctx(){return L},get phase(){return B},get master(){return de.phase},get count(){return et&&{id:et.id,times:et.times,badge:et.badge}},pressRecord:()=>up(),setSource:Ca,get inputs(){return Se},get inputDeviceId(){return an},get computer(){return xe&&{label:xe.label,channels:xe.channels}},get notice(){return K},shareComputer:cp,stopComputer:Fi,receivers:Ct,openSend:fp,cards:va,trash:ua,playheadAt:ws,heardNow:mp,beatAtContext:e=>H().beatAt(e-(Bn?.offset??0)),get playStart(){return Ae?.when??null},get out(){return kt},get peaks(){return Be},get live(){return ue},removeTake:yp,rename:vp,setRegion:xs,undoSteps:e=>He.count(e),undoRegion:$s,redoRegion:Ms,setSnap:Es,setNormalize:As,get playGain(){return Pe?Pe.gain.gain.value:null},playTake:Ts,download:ks,get sendPick(){return se},set sendPick(e){se=e,z()},sendTake:ys,get sendNote(){return _e},get level(){return Mt},get fx(){return J},roundTrip:La,toContext:dt,takeAudio:e=>{const t=M.takes.find(n=>n.id===e);return t?qe.load(t):null},takePlayed:e=>{const t=M.takes.find(n=>n.id===e);return t?Yt(t):null},repaint:()=>z(),openEditor:e=>Tp(e),testTake:async(e=1)=>{if(!await Fe()||!L)return null;const t=M.nextId++,n=L.sampleRate,a=Math.round(e*Y*60/H().bpm*n),i=new Float32Array(a);for(let l=0;l<a;l++)i[l]=.3*Math.sin(2*Math.PI*220*l/n);const o=[i],s={id:t,bars:e,bpm:H().bpm,sampleRate:n,channels:1,frames:a,created:new Date().toISOString(),saved:!1,source:"mic",normalize:{on:!0,gainDb:Ht(o,n)}};return Be.set(t,Hn(o)),s.print=$t(o),s.saved=await qe.save(t,o),M.takes.push(s),M.selected=t,G(),await je(t),t},async testInput(e,t=1){if(!await Fe()||!L||!ce||!Vt)return;const n=e(L);n.connect(ce),n.connect(Vt),ge=n,Ta=t,z()}};
