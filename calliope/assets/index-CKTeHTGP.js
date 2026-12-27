(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))a(r);new MutationObserver(r=>{for(const i of r)if(i.type==="childList")for(const s of i.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&a(s)}).observe(document,{childList:!0,subtree:!0});function n(r){const i={};return r.integrity&&(i.integrity=r.integrity),r.referrerPolicy&&(i.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?i.credentials="include":r.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(r){if(r.ep)return;r.ep=!0;const i=n(r);fetch(r.href,i)}})();function je(){return(performance.timeOrigin+performance.now())/1e3}const ce=["C","C♯","D","D♯","E","F","F♯","G","G♯","A","A♯","B"],$s=["Essential","Seventh","Extended","Altered","Experimental"],Mt=(e,t)=>t.map(([n,a,r,i])=>({id:n,name:a,intervals:r,category:e,symbol:i})),Xe=[...Mt("Essential",[["major","Major",[0,4,7],""],["minor","Minor",[0,3,7],"m"],["diminished","Diminished",[0,3,6],"dim"],["augmented","Augmented",[0,4,8],"aug"],["sus2","Sus2",[0,2,7],"sus2"],["sus4","Sus4",[0,5,7],"sus4"],["power","Power Chord",[0,7,12],"5"],["major-6","Major 6",[0,4,7,9],"6"],["minor-6","Minor 6",[0,3,7,9],"m6"]]),...Mt("Seventh",[["major-7","Major 7",[0,4,7,11],"maj7"],["minor-7","Minor 7",[0,3,7,10],"m7"],["dominant-7","Dominant 7",[0,4,7,10],"7"],["minor-major-7","Minor-Major 7",[0,3,7,11],"m(maj7)"],["half-diminished-7","Half-Diminished 7",[0,3,6,10],"m7b5"],["diminished-7","Diminished 7",[0,3,6,9],"dim7"],["augmented-major-7","Augmented Major 7",[0,4,8,11],"aug(maj7)"],["augmented-7","Augmented 7",[0,4,8,10],"aug7"],["7sus4","7sus4",[0,5,7,10],"7sus4"]]),...Mt("Extended",[["add9","Add9",[0,4,7,14],"add9"],["minor-add9","Minor Add9",[0,3,7,14],"m(add9)"],["major-9","Major 9",[0,4,7,11,14],"maj9"],["minor-9","Minor 9",[0,3,7,10,14],"m9"],["dominant-9","Dominant 9",[0,4,7,10,14],"9"],["6-9","6/9",[0,4,7,9,14],"6/9"],["minor-6-9","Minor 6/9",[0,3,7,9,14],"m6/9"],["major-7-sharp11","Major 7#11",[0,4,7,11,18],"maj7#11"],["minor-11","Minor 11",[0,3,7,10,14,17],"m11"],["dominant-11","Dominant 11",[0,4,7,10,14,17],"11"],["9sus4","9sus4",[0,5,7,10,14],"9sus4"],["major-13","Major 13",[0,4,7,11,14,21],"maj13"],["minor-13","Minor 13",[0,3,7,10,14,17,21],"m13"],["dominant-13","Dominant 13",[0,4,7,10,14,21],"13"]]),...Mt("Altered",[["7b9","7b9",[0,4,7,10,13],"7b9"],["7-sharp9","7#9",[0,4,7,10,15],"7#9"],["7b5","7b5",[0,4,6,10],"7b5"],["7-sharp5","7#5",[0,4,8,10],"7#5"],["7b9-sharp5","7b9#5",[0,4,8,10,13],"7b9#5"],["7-sharp9-b5","7#9b5",[0,4,6,10,15],"7#9b5"],["7alt","7alt",[0,4,10,13,15,18,20],"7alt"],["major-7b5","Major 7b5",[0,4,6,11],"maj7b5"],["minor-7b9","Minor 7b9",[0,3,7,10,13],"m7b9"]]),...Mt("Experimental",[["quartal-3","Quartal 3",[0,5,10]," Quartal 3"],["quartal-4","Quartal 4",[0,5,10,15]," Quartal 4"],["quartal-5","Quartal 5",[0,5,10,15,20]," Quartal 5"],["quintal-3","Quintal 3",[0,7,14]," Quintal 3"],["quintal-4","Quintal 4",[0,7,14,21]," Quintal 4"],["chromatic-cluster","Chromatic Cluster",[0,1,2]," Chromatic Cluster"],["whole-tone-cluster","Whole-Tone Cluster",[0,2,4,6]," Whole-Tone Cluster"],["minor-second-cluster","Minor-Second Cluster",[0,1,5,7]," Minor-Second Cluster"],["major-second-stack","Major-Second Stack",[0,2,4,7,9]," Major-Second Stack"],["lydian-stack","Lydian Stack",[0,2,4,6,7,11]," Lydian Stack"],["major-pentatonic","Major Pentatonic",[0,2,4,7,9]," Major Pentatonic"],["minor-pentatonic","Minor Pentatonic",[0,3,5,7,10]," Minor Pentatonic"],["in-sen","In-sen",[0,1,5,7,10]," In-sen"],["whole-tone","Whole-Tone Collection",[0,2,4,6,8,10]," Whole-Tone"]])],ks=new Map(Xe.map(e=>[e.id,e])),la={Major:"major",Minor:"minor",Diminished:"diminished",Augmented:"augmented",Sus2:"sus2",Sus4:"sus4","Major 7th":"major-7","Minor 7th":"minor-7","Dominant 7th":"dominant-7"};function Re(e){if(typeof e!="string")return"major";if(ks.has(e))return e;if(la[e])return la[e];const t=a=>a.trim().toLowerCase().replace(/[\s_-]+/g,""),n=t(e);return Object.entries(la).find(([a])=>t(a)===n)?.[1]??Xe.find(a=>t(a.name)===n||t(a.id)===n)?.id??"major"}function R(e){return ks.get(Re(e))}const Ha=(e,t,n)=>Math.max(t,Math.min(n,Math.round(Number.isFinite(e)?e:t)));function Es(e){if(!e.length)return[];const t=Math.min(...e),n=Math.max(...e),a=Math.ceil(-t/12),r=Math.floor((127-n)/12);if(a>r)throw new RangeError("Voicing spans more than the supported MIDI range.");const i=Math.max(a,Math.min(r,0))*12;return e.map(s=>s+i)}function ft(e,t,n=0,a="compact"){const i=R(t).intervals.map(l=>Ha(e,0,127)+l);for(let l=0;l<Ha(n,0,i.length-1);l++){const c=i.shift(),d=i[i.length-1];i.push(c+Math.ceil((d-c+1)/12)*12)}const s={compact:0,wide:1,wider:2,maximum:4}[a]??0;return Es(i.map((l,c)=>l+12*Math.floor(c*s/Math.max(1,i.length-1))))}function kd(e,t=1){return[...new Set(Array.from({length:Ha(t,1,4)},(n,a)=>e.map(r=>r+a*12)).flat().filter(n=>n>=0&&n<=127))]}function Ed(e,t){const n=[...new Set(e)].sort((i,s)=>i-s),a=n.length;if(a<2)return n;const r=[...n,...n.slice(1,-1).reverse()];switch(t){case"down":return n.reverse();case"up-down":return r;case"down-up":return r.map(i=>n[a-1-n.indexOf(i)]);case"up-down-repeat":return[...n,...[...n].reverse()];case"as-played":return[...new Set(e)];case"outside-in":{const i=[];for(let s=0,l=a-1;s<=l;s++,l--)i.push(n[s]),s!==l&&i.push(n[l]);return i}case"inside-out":return n.map((i,s)=>({note:i,i:s})).sort((i,s)=>Math.abs(i.i-(a-1)/2)-Math.abs(s.i-(a-1)/2)||i.i-s.i).map(i=>i.note);case"pendulum":{const i=Math.floor((a-1)/2);return[...r.slice(i),...r.slice(0,i)]}case"blossom-up":case"blossom-down":{const i=Math.floor((a-1)/2),s=t==="blossom-up"?1:-1,l=[n[i]];for(let c=1;l.length<a;c++)for(const d of[i+s*c,i-s*c])d>=0&&d<a&&l.push(n[d]);return l}case"low-and-up":case"low-and-down":case"hi-and-up":case"hi-and-down":{const i=t.startsWith("low"),s=i?n[0]:n[a-1],l=i?n.slice(1):n.slice(0,-1);return t.endsWith("down")&&l.reverse(),l.flatMap(c=>[s,c])}default:return n}}const Ad=16,Va={hits:5,steps:8,rotate:0};function No(e){const t=(a,r)=>typeof a=="number"&&Number.isFinite(a)?Math.round(a):r,n=Math.max(1,Math.min(Ad,t(e?.arpSteps,Va.steps)));return{steps:n,hits:Math.max(0,Math.min(n,t(e?.arpHits,Va.hits))),rotate:(t(e?.arpRotate,0)%n+n)%n}}function zo(e,t){return((Math.floor(t)+e.rotate)%e.steps+e.steps)%e.steps*e.hits%e.steps<e.hits}const Nr=e=>Array.from({length:e.steps},(t,n)=>zo(e,n)?"x":".").join("");function Sd(e,t){let n=Math.floor(t/e.steps)*e.hits;for(let a=t-t%e.steps;a<t;a++)zo(e,a)&&n++;return n}const Md=1592598566;function Cd(e){let t=(Math.imul(e^Md,2654435761)^2246822507)>>>0;return t=Math.imul(t^t>>>16,2146121005),t=Math.imul(t^t>>>15,2221713035),((t^t>>>16)>>>0)/2**32}const zr=new Map;function Ld(e,t){if(e<2)return 0;const n=Math.max(0,Math.floor(t));let a=zr.get(e);(!a||a.step>n)&&(a={step:0,pos:0});let{step:r,pos:i}=a;for(;r<n;r++){const s=Cd(r+1);i=(i+(s<.5?1:s<.75?0:e-1))%e}return zr.set(e,{step:r,pos:i}),i}function Td(e,t,n,a=Va,r=Math.random){if(t<1)return null;const i=s=>(Math.floor(s)%t+t)%t;if(e==="random")return Math.min(t-1,Math.max(0,Math.floor(r()*t)));if(e==="walk")return Ld(t,n);if(e==="euclidean"){const s=No({arpHits:a.hits,arpSteps:a.steps,arpRotate:a.rotate}),l=Math.max(0,Math.floor(n));return zo(s,l)?i(Sd(s,l)):null}return i(n)}const _e=[{id:"off",num:0,name:"Off — chord",description:"No arp: the chord plays together"},{id:"up",num:1,name:"Up",description:"Low to high, then again"},{id:"down",num:2,name:"Down",description:"High to low, then again"},{id:"up-down",num:3,name:"Up/Down",description:"Up then down, ends not repeated"},{id:"up-down-repeat",num:4,name:"Up/Down Repeat",description:"Up then down, ends repeated"},{id:"random",num:5,name:"Random",description:"Any note each step"},{id:"as-played",num:6,name:"As Played",description:"The order the keys were pressed"},{id:"outside-in",num:7,name:"Outside-In",description:"Lowest, highest, then inward"},{id:"inside-out",num:8,name:"Inside-Out",description:"From the middle outward, lower first"},{id:"pendulum",num:9,name:"Pendulum",description:"From the lower middle, swing between the ends"},{id:"blossom-up",num:10,name:"Blossom Up",description:"From center, spiral up"},{id:"blossom-down",num:11,name:"Blossom Down",description:"From center, spiral down"},{id:"low-and-up",num:12,name:"Low&Up",description:"Low pedal, others ascending"},{id:"low-and-down",num:13,name:"Low&Down",description:"Low pedal, others descending"},{id:"hi-and-up",num:14,name:"Hi&Up",description:"High pedal, others ascending"},{id:"hi-and-down",num:15,name:"Hi&Down",description:"High pedal, others descending"},{id:"walk",num:16,name:"Walk",description:"Next 50%, repeat 25%, back 25%"},{id:"euclidean",num:17,name:"Euclidean",description:"Hits spread evenly over Steps, rests between"},{id:"down-up",num:18,name:"Down/Up (legacy)",description:"Down then up, ends not repeated",legacy:!0}],Dr={none:"off",chord:"off",updown:"up-down","up-and-down":"up-down",downup:"down-up","down-and-up":"down-up","down-up-legacy":"down-up","off-chord":"off",rand:"random",played:"as-played",order:"as-played",converge:"outside-in",diverge:"inside-out","thumb-up":"low-and-up","thumb-down":"low-and-down","pinky-up":"hi-and-up","pinky-down":"hi-and-down","high-and-up":"hi-and-up","high-and-down":"hi-and-down",euclid:"euclidean",drunk:"walk"},qr=new Set(_e.map(e=>e.id)),Br=new Map(_e.map(e=>[e.num,e.id]));function As(e){if(typeof e=="number")return Number.isInteger(e)?Br.get(e)??null:null;if(typeof e!="string")return null;if(/^\s*\d+\s*$/.test(e))return Br.get(Number(e))??null;if(qr.has(e))return e;const t=e.trim().toLowerCase().replace(/\(legacy\)/g,"").replace(/&/g,"-and-").replace(/[\s_/]+/g,"-").replace(/[^a-z0-9-]/g,"").replace(/-+/g,"-").replace(/^-|-$/g,"");return qr.has(t)?t:Dr[t]?Dr[t]:_e.find(a=>a.name.toLowerCase().replace(/\s*\(legacy\)/,"")===e.trim().toLowerCase())?.id??null}_e.map(e=>({value:e.id,label:e.name}));const Ke=[{id:"block",label:"Block",kind:"repeat"},{id:"walk-up",label:"Inversion walk · up",kind:"repeat"},{id:"walk-down",label:"Inversion walk · down",kind:"repeat"},{id:"walk-up-down",label:"Inversion walk · up-down",kind:"repeat"},{id:"walk-random",label:"Inversion walk · random",kind:"repeat"},{id:"oom-pah",label:"Oom-pah",kind:"bar"},{id:"alberti",label:"Alberti",kind:"repeat"},{id:"pulse",label:"Pulse + accents",kind:"repeat"},{id:"charleston",label:"Charleston",kind:"bar"},{id:"skank",label:"Skank",kind:"bar"},{id:"house",label:"House stab",kind:"bar"},{id:"montuno",label:"Montuno",kind:"bar"},{id:"push",label:"Push",kind:"bar"},{id:"strum",label:"Strum",kind:"bar"},{id:"drift",label:"Voicing drift",kind:"repeat"}],Id=Ke.map(e=>e.id),Ss="held",ca=256,_a=e=>e===Ss?"bar":Ke.find(t=>t.id===e)?.kind??"repeat",Pd=15,Ms=40,oe=e=>[...e].sort((t,n)=>t-n);function Cs(e,t){const n=oe(e);for(let a=0;a<t;a++){const r=n.shift(),i=n[n.length-1]??r;n.push(r+Math.ceil((i-r+1)/12)*12)}return n}const cn=e=>Cs(e,1);function Fd(e,t){const n=e[0];return n-((n-t)%12+12)%12}function Nd(e,t){const n=oe(e);if(n.length<3)return n;switch((t%4+4)%4){case 1:return oe([n[0],...n.slice(2),n[1]+12]);case 2:return oe([n[0],...n.slice(3),n[1]+12,n[2]+12]);case 3:return oe([n[0]-12,n[2],n[1]+12,...n.slice(3).map(r=>r+12)]);default:return n}}function zd(e,t,n,a=Math.random){const r=Math.max(1,Math.min(t,3)),i=Math.max(0,Math.floor(n));switch(e){case"walk-down":return(r-i%r)%r;case"walk-up-down":{if(r<2)return 0;const s=2*r-2,l=i%s;return l<r?l:s-l}case"walk-random":return Math.min(r-1,Math.floor(a()*r));default:return i%r}}function Ls(e,t,n,a,r=Math.random){const i=oe(t);if(!i.length)return{notes:[],velocity:1};switch(e){case"block":return{notes:i,velocity:1};case"walk-up":case"walk-down":case"walk-up-down":case"walk-random":return{notes:Cs(i,zd(e,i.length,n,r)),velocity:.9};case"alberti":return{notes:[[i[0],i[2]??i[i.length-1],i[1]??i[0],i[2]??i[i.length-1]][(Math.floor(n)%4+4)%4]],velocity:.85};case"pulse":{const s=Math.abs(a/2-Math.round(a/2))<1e-6;return{notes:i,velocity:s?1:.45}}case"drift":return{notes:Nd(i,n),velocity:.9};default:return null}}function Do(e,t,n,a,r=t){const i=oe(t);if(!i.length)return[];const s=(c,d,u,p)=>c.map(m=>({step:m,len:d,notes:u,velocity:p})),l=Fd(i,n);switch(e){case"oom-pah":return[...s([0],3,[l-12],1),...s([4],2,cn(i),.75),...s([8],3,[l-12],1),...s([12],2,cn(i),.75)];case"charleston":return s([0,6],2,i,.9);case"skank":return s([4,12],1,cn(i),.9);case"house":return s([2,6,10,14],1,cn(i),.9);case"montuno":{const c=l+(a[1]??4),d=l+(a[2]??7),u=a[3]!==void 0&&a[3]<12?l+a[3]:l+12,p=[l,l+12],m=[c,d];return[[0,p],[3,m],[5,p],[6,m],[8,[d,u]],[10,p],[13,m],[14,[d,l+12]]].map(([h,f])=>({step:h,len:1,notes:oe(f),velocity:.85}))}case"push":return[...s([0],6,i,.9),...s([6],2,i,.9),{step:14,len:2,notes:oe(r),velocity:.9,next:!0}];case"strum":{const c=[...i,i[0]+12];return[{step:0,len:3.5,notes:c,velocity:.95,strum:"down"},{step:8,len:3.5,notes:c,velocity:.75,strum:"up"}]}default:return[]}}function Dd(e,t,n,a,r,i,s=()=>0){const l=Math.max(.1,Math.min(1,i/100));if(_a(e)==="bar")return Do(e,t,n,a).map(u=>({...u,len:u.len*l}));const c=16/r,d=[];for(let u=0;u*c<16-1e-9;u++){const p=Ls(e,t,u,u*c/4,s);p&&p.notes.length&&d.push({step:u*c,len:c*l,notes:p.notes,velocity:p.velocity})}return d}function qd(e,t,n){const a=n==="down"?oe(e):oe(e).reverse(),r=Math.max(0,Math.min(Ms,t))/1e3;return a.map((i,s)=>({midi:i,offset:s*r}))}const Ua=e=>Math.abs(e-Math.round(e))<1e-6?"down":"up";function Bd(e){const t=new Set(e.map(i=>(i%12+12)%12)),n=i=>t.has(i);let a;const r=n(3)&&!n(4);return r&&n(6)&&n(9)?a=[14]:r&&n(6)?a=[17]:n(4)&&n(8)&&!n(7)?a=[14]:n(4)&&n(10)?a=[14,21]:n(4)?a=[14,18,21]:n(3)?a=[14,17]:n(5)||n(2)?a=[14,21]:a=[14],a.filter(i=>!n(i%12))}function jd(e,t,n,a=Math.random){const r=Bd(n);if(!r.length||!e.length)return null;const i=(t+r[Math.min(r.length-1,Math.floor(a()*r.length))])%12,s=Math.max(...e),l=s+1+((i-(s+1))%12+12)%12;return l<=127?l:null}function _t(e,t,n=0,a="compact"){const r=t.map(l=>Math.max(0,Math.min(127,Math.round(e)))+l),i=Math.max(0,Math.min(r.length-1,Math.round(n)||0));for(let l=0;l<i;l++){const c=r.shift(),d=r[r.length-1];r.push(c+Math.ceil((d-c+1)/12)*12)}const s={compact:0,wide:1,wider:2,maximum:4}[a]??0;return Es(r.map((l,c)=>l+12*Math.floor(c*s/Math.max(1,r.length-1))))}function Rd(e,t){const n=oe(e),a=oe(t);if(n.length===a.length)return n.reduce((i,s,l)=>i+Math.abs(s-a[l]),0);const r=(i,s)=>Math.min(...s.map(l=>Math.abs(l-i)));return n.reduce((i,s)=>i+r(s,a),0)+a.reduce((i,s)=>i+r(s,n),0)}function Ts(e,t,n,a,r,i="compact",s){const l=_t(t,n,s??r,i);if(!e||!e.length)return l;let c=l,d=1/0,u=1/0;const p=s!==void 0?[s]:n.map((m,h)=>h);for(const m of p)for(const h of[-24,-12,0,12]){const f=_t(t,n,m,i).map(v=>v+h);if(f[0]<a-7||f[0]>a+12||f[0]<0||f[f.length-1]>127)continue;const b=Rd(f,e),g=Math.abs(f.reduce((v,$)=>v+$,0)/f.length-e.reduce((v,$)=>v+$,0)/e.length);(b<d-1e-9||Math.abs(b-d)<1e-9&&g<u-1e-9)&&(c=f,d=b,u=g)}return c}const Is=["Pop / Rock","Blues","Jazz","Soul / R&B / Neo-soul","Gospel","EDM / House / Trance","Cinematic / Ambient","Latin / Flamenco","Lo-fi / Chill","Modal"],Od={"Pop / Rock":"Pop",Blues:"Blues",Jazz:"Jazz","Soul / R&B / Neo-soul":"Soul",Gospel:"Gospel","EDM / House / Trance":"EDM","Cinematic / Ambient":"Cinematic","Latin / Flamenco":"Latin","Lo-fi / Chill":"Lo-fi",Modal:"Modal"},x=(e,t,n,a=1,r={})=>({degree:e,chord:t,numeral:n,bars:a,...r}),T="major",X="minor",I="dominant-7",D="minor-7",Q="major-7",da="half-diminished-7",ua="diminished-7",F=(e,t,n,a,r,i)=>({id:e,group:t,name:n,level:a,tonality:r,chords:i,short:Od[t]}),jr=e=>[x(0,I,"I7"),x(e==="IV7"?5:0,I,e),x(0,I,"I7"),x(0,I,"I7"),x(5,I,"IV7"),x(5,I,"IV7"),x(0,I,"I7"),x(0,I,"I7"),x(7,I,"V7"),x(5,I,"IV7"),x(0,I,"I7"),x(7,I,"V7")],Zn=[F("pop-1-5-6-4","Pop / Rock","I–V–vi–IV",1,"major",[x(0,T,"I"),x(7,T,"V"),x(9,X,"vi"),x(5,T,"IV")]),F("pop-6-4-1-5","Pop / Rock","vi–IV–I–V",1,"major",[x(9,X,"vi"),x(5,T,"IV"),x(0,T,"I"),x(7,T,"V")]),F("pop-50s","Pop / Rock","I–vi–IV–V · 50s",1,"major",[x(0,T,"I"),x(9,X,"vi"),x(5,T,"IV"),x(7,T,"V")]),F("rock-1-b7-4","Pop / Rock","I–♭VII–IV",2,"mixolydian",[x(0,T,"I"),x(10,T,"♭VII"),x(5,T,"IV",2)]),F("pop-canon","Pop / Rock","Canon · 8 chords",2,"major",[x(0,T,"I",.5),x(7,T,"V",.5),x(9,X,"vi",.5),x(4,X,"iii",.5),x(5,T,"IV",.5),x(0,T,"I",.5),x(5,T,"IV",.5),x(7,T,"V",.5)]),F("blues-12","Blues","12-bar",1,"blues",jr("I7")),F("blues-12-quick","Blues","12-bar quick change",2,"blues",jr("IV7")),F("blues-minor","Blues","Minor blues",2,"minor",[x(0,D,"i7"),x(0,D,"i7"),x(0,D,"i7"),x(0,D,"i7"),x(5,D,"iv7"),x(5,D,"iv7"),x(0,D,"i7"),x(0,D,"i7"),x(8,I,"♭VI7"),x(7,I,"V7"),x(0,D,"i7"),x(7,I,"V7")]),F("blues-jazz","Blues","Jazz blues",3,"blues",[x(0,I,"I7"),x(5,I,"IV7"),x(0,I,"I7"),x(7,D,"v7",.5),x(0,I,"I7",.5),x(5,I,"IV7"),x(6,ua,"♯iv°7"),x(0,I,"I7"),x(9,I,"VI7"),x(2,D,"ii7"),x(7,I,"V7"),x(0,I,"I7",.5),x(9,I,"VI7",.5),x(2,D,"ii7",.5),x(7,I,"V7",.5)]),F("jazz-2-5-1","Jazz","ii–V–I",1,"major",[x(2,D,"ii7"),x(7,I,"V7"),x(0,Q,"Imaj7",2)]),F("jazz-2-5-1-minor","Jazz","ii–V–i minor",2,"minor",[x(2,da,"iiø7"),x(7,"7b9","V7♭9"),x(0,"minor-6","i6",2)]),F("jazz-rhythm","Jazz","I–vi–ii–V · rhythm changes",2,"major",[x(0,Q,"Imaj7",.5),x(9,D,"vi7",.5),x(2,D,"ii7",.5),x(7,I,"V7",.5)]),F("jazz-turnaround","Jazz","iii–VI–ii–V turnaround",2,"major",[x(4,D,"iii7",.5),x(9,I,"VI7",.5),x(2,D,"ii7",.5),x(7,I,"V7",.5)]),F("jazz-autumn","Jazz","Autumn cycle",3,"minor",[x(5,D,"iv7"),x(10,I,"♭VII7"),x(3,Q,"♭IIImaj7"),x(8,Q,"♭VImaj7"),x(2,da,"iiø7"),x(7,"7b9","V7♭9"),x(0,D,"i7",2)]),F("jazz-giant-steps","Jazz","Giant Steps cycle",3,"major",[x(0,Q,"Imaj7",.5),x(3,I,"♭III7",.5),x(8,Q,"♭VImaj7",.5),x(11,I,"VII7",.5),x(4,Q,"IIImaj7"),x(10,D,"♭vii7",.5),x(3,I,"♭III7",.5),x(8,Q,"♭VImaj7",.5),x(11,I,"VII7",.5),x(4,Q,"IIImaj7",.5),x(7,I,"V7",.5),x(0,Q,"Imaj7"),x(6,D,"♯iv7",.5),x(11,I,"VII7",.5)]),F("soul-dorian-vamp","Soul / R&B / Neo-soul","Dorian vamp i7–IV7",1,"dorian",[x(0,D,"i7"),x(5,I,"IV7")]),F("soul-4-3-2-1","Soul / R&B / Neo-soul","IVmaj7–iii7–ii7–Imaj7",2,"major",[x(5,Q,"IVmaj7"),x(4,D,"iii7"),x(2,D,"ii7"),x(0,Q,"Imaj7")]),F("soul-two-of-us","Soul / R&B / Neo-soul","Just the Two of Us",3,"major",[x(5,Q,"IVmaj7"),x(4,I,"III7"),x(9,D,"vi7"),x(7,D,"v7",.5),x(0,I,"I7",.5)]),F("soul-2-5-1-ext","Soul / R&B / Neo-soul","ii9–V13sus–Imaj9",3,"major",[x(2,"minor-9","ii9"),x(7,"9sus4","V13sus",1,{intervals:[0,5,7,10,14,21],symbol:"13sus4"}),x(0,"major-9","Imaj9",2)]),F("gospel-1-4-1-dim","Gospel","1–4–1 passing dim",2,"major",[x(0,T,"I"),x(5,T,"IV",.5),x(6,ua,"♯iv°7",.5)]),F("gospel-7-3-6","Gospel","7–3–6",3,"major",[x(11,da,"viiø7"),x(4,I,"III7"),x(9,D,"vi7",2)]),F("gospel-1-17-4-dim","Gospel","I–I7–IV–♯iv°–I/V",3,"major",[x(0,T,"I",.5),x(0,I,"I7",.5),x(5,T,"IV",.5),x(6,ua,"♯iv°7",.5),x(0,T,"I/V",2,{inversion:2})]),F("edm-epic","EDM / House / Trance","i–VI–III–VII · epic",1,"minor",[x(0,X,"i"),x(8,T,"VI"),x(3,T,"III"),x(10,T,"VII")]),F("edm-1-7-6-7","EDM / House / Trance","i–VII–VI–VII",1,"minor",[x(0,X,"i"),x(10,T,"VII"),x(8,T,"VI"),x(10,T,"VII")]),F("house-organ","EDM / House / Trance","House organ i7–iv7",1,"minor",[x(0,D,"i7"),x(5,D,"iv7")]),F("trance-1-6-7-5","EDM / House / Trance","Trance i–VI–VII–v",2,"minor",[x(0,X,"i"),x(8,T,"VI"),x(10,T,"VII"),x(7,X,"v")]),F("cine-minor-plagal","Cinematic / Ambient","Minor plagal iv–i",1,"minor",[x(5,X,"iv"),x(0,X,"i")]),F("cine-hero","Cinematic / Ambient","Hero I–♭VI–♭VII–I",2,"major",[x(0,T,"I"),x(8,T,"♭VI"),x(10,T,"♭VII"),x(0,T,"I")]),F("cine-mediant","Cinematic / Ambient","Mediant I–III",2,"major",[x(0,T,"I"),x(4,T,"III")]),F("cine-lydian","Cinematic / Ambient","Lydian I–II",2,"lydian",[x(0,T,"I"),x(2,T,"II")]),F("latin-andalusian","Latin / Flamenco","Andalusian i–♭VII–♭VI–V",1,"minor",[x(0,X,"i"),x(10,T,"♭VII"),x(8,T,"♭VI"),x(7,T,"V")]),F("latin-montuno","Latin / Flamenco","Montuno i–iv–V7",1,"minor",[x(0,X,"i"),x(5,X,"iv"),x(7,I,"V7",2)]),F("latin-bossa","Latin / Flamenco","Bossa Imaj7–II7–ii7–V7",2,"major",[x(0,Q,"Imaj7",2),x(2,I,"II7",2),x(2,D,"ii7"),x(7,I,"V7")]),F("lofi-2-5-1-6","Lo-fi / Chill","ii9–V9–Imaj9–vi9",2,"major",[x(2,"minor-9","ii9"),x(7,"dominant-9","V9"),x(0,"major-9","Imaj9"),x(9,"minor-9","vi9")]),F("lofi-4-3-6","Lo-fi / Chill","IVmaj7–iii7–vi7",2,"major",[x(5,Q,"IVmaj7"),x(4,D,"iii7"),x(9,D,"vi7",2)]),F("modal-dorian","Modal","Dorian i–IV",1,"dorian",[x(0,X,"i"),x(5,T,"IV")]),F("modal-mixolydian","Modal","Mixolydian I–♭VII",1,"mixolydian",[x(0,T,"I"),x(10,T,"♭VII")]),F("modal-phrygian","Modal","Phrygian i–♭II",1,"phrygian",[x(0,X,"i"),x(1,T,"♭II")])],Hd=Zn.map(e=>e.id),Ps=e=>Zn.find(t=>t.id===e)??null,Rr=e=>"●".repeat(e)+"○".repeat(3-e),Fs=[.5,1,2,4,0],Ns=e=>e===.5?"½":String(e),Or=e=>`${Ns(e)} bar${e>1?"s":""}`;function fe(e,t,n,a=0){const r=Ps(e);if(!r)return null;const i=(n+1)*12+t;return r.chords.map((s,l)=>{const c=R(s.chord),d=s.intervals??c.intervals,u=(t+s.degree)%12;return{index:l,root:i+s.degree,rootPc:u,chord:c.id,intervals:d,numeral:s.numeral,name:`${ce[u]}${s.symbol??c.symbol}`,bars:a>0?a:s.bars,...s.inversion!==void 0?{inversion:s.inversion}:{}}})}const gt=e=>e.reduce((t,n)=>t+n.bars,0),Ae=(e,t)=>e.slice(0,t).reduce((n,a)=>n+a.bars,0);function qt(e,t){const n=gt(e),a=(t%n+n)%n;let r=0;for(let i=0;i<e.length;i++){if(a<r+e[i].bars-1e-9)return{chord:e[i],index:i,position:a,total:n};r+=e[i].bars}return{chord:e[e.length-1],index:e.length-1,position:a,total:n}}const rt=e=>({value:e,label:`1/${e}`,short:`1/${e}`,kind:"straight"}),dn=e=>({value:e*2/3,label:`1/${e} dotted`,short:`1/${e}.`,kind:"dotted"}),Ct=e=>({value:e*3/2,label:`1/${e} triplet`,short:`1/${e}T`,kind:"triplet"}),et=[rt(1),dn(2),rt(2),Ct(2),dn(4),rt(4),Ct(4),dn(8),rt(8),Ct(8),dn(16),rt(16),Ct(16),rt(32),Ct(32)].sort((e,t)=>e.value-t.value);et.filter(e=>e.kind==="straight").map(e=>e.value);function qo(e){return typeof e!="number"||!Number.isFinite(e)?null:et.find(t=>Math.abs(t.value-e)<1e-6)??null}const Vd=(e,t=4)=>qo(e)?.value??t,zs=e=>qo(e)?.short??`1/${Math.round(e)}`,bt=16,Ds=e=>typeof e=="string"&&Xe.some(t=>t.id===Re(e))&&(Re(e)!=="major"||e==="major"||e==="Major"),Nn=(e,t)=>typeof e=="number"&&Number.isFinite(e)?(Math.round(e)%12+12)%12:t,Bo=(e,t)=>{const n=R(t).intervals.length-1;return typeof e=="number"&&Number.isFinite(e)?Math.max(0,Math.min(n,Math.round(e))):0},jo=()=>Array.from({length:bt},()=>null);function _d(e,t=0){const n=jo();return Array.isArray(e)&&e.slice(0,bt).forEach((a,r)=>{if(!a||typeof a!="object")return;const i=a;if(!Ds(i.chord))return;const s=Re(i.chord);n[r]={chord:s,root:Nn(i.root,Nn(t,0)),inversion:Bo(i.inversion,s)}}),n}function Ud(e,t,n){const a=e.length;if(t===n||t<0||n<0||t>=a||n>=a)return e;const r=[...e],[i]=r.splice(t,1);return r.splice(n,0,i),r}function Gd(e,t,n){if(e.some(i=>i?.chord===t))return e;const a=e.indexOf(null);if(a<0)return e;const r=[...e];return r[a]={chord:t,root:Nn(n,0),inversion:0},r}function Yd(e,t,n){if(t<0||t>=e.length)return e;const a=[...e];return a[t]=n&&Ds(n.chord)?{chord:Re(n.chord),root:Nn(n.root,0),inversion:Bo(n.inversion,n.chord)}:null,a}function qs(e,t,n){return{chord:e.chord,inversion:Bo(e.inversion,e.chord),...t==="pad"?{note:e.root}:{},...n&&n!=="off"?{chordProgression:"off"}:{}}}const Wd=["st","nd","rd"];function Xd(e,t,n){const a=R(e.chord);return t==="pad"?`${n[e.root]}${a.symbol}`:a.symbol.trim()||"maj"}const Hr=e=>e.inversion>0?`${e.inversion}${Wd[e.inversion-1]??"th"} inv`:"",Kd=["off","single","chord","random"],Bs=e=>Kd.includes(e),Jd={mode:"single",note:0,octave:3,octaveRange:2,chord:"minor-7",inversion:0,interval:4,gate:75,arp:"off",arpOctaves:1,arpSpread:"compact",arpHits:5,arpSteps:8,arpRotate:0,chordStyle:"block",voiceLeading:"fixed",strum:0,tension:0,chordProgression:"off",progressionBars:0,favoriteChords:[],chordPads:jo(),chordPadMode:"pad"};function Vr(e,t,n=Math.random){if(e.mode==="off")return[];const a=Math.min(127,Math.max(0,(e.octave+1)*12+e.note));if(e.mode==="single")return[a];if(e.mode==="random"){const i=Math.min(127,(e.octave+1)*12),s=Math.min(127,i+e.octaveRange*12-1);return[i+Math.floor(n()*(s-i+1))]}const r=ft(a,e.chord,e.inversion,e.arpSpread);return e.arp==="off"?r:js(e,r,t,n)}function js(e,t,n,a=Math.random){const r=kd(t,e.arpOctaves),i=Ed(r,e.arp),s=Td(e.arp,i.length,n,No(e),a);return s===null?[]:[i[s]]}function Oe(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let n=t;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function Qd(e,t,{octave:n}={}){if(t==="chord")return e.map(i=>({...i,role:"chord"}));const a=new Map;for(const i of e)a.set(i.hit,[...a.get(i.hit)??[],i]);const r=[];for(const i of a.values()){const s=i[0],l=Math.max(...i.map(c=>c.velocity));if(t==="top"){const c=i.reduce((d,u)=>u.note>d.note?u:d);r.push({...c,role:"top",offsetSec:0,velocity:l})}else{const c=n===void 0?s.root:Math.min(127,Math.max(0,(n+1)*12+(s.root%12+12)%12));r.push({...s,note:c,role:"root",offsetSec:0,velocity:l})}}return r}function Zd(e,t){return t.direction&&t.strumMs>0&&e.length>1?qd(e,t.strumMs,t.direction):e.map(n=>({midi:n,offset:0}))}function eu(e,t=0){return Zd(e.notes,e).map(({midi:n,offset:a})=>({note:n,velocity:e.velocity,startBeat:e.beat,lengthBeats:e.spanBeats*e.gate,role:e.role,offsetSec:a,spanBeats:e.spanBeats,gate:e.gate,hit:t,root:e.root}))}const tu=16,nu=8,pa=e=>(Math.round(e)%12+12)%12,ha=(e,t,n)=>typeof e=="number"&&Number.isInteger(e)&&e>=t&&e<=n;function au(e){return typeof e!="number"||!Number.isFinite(e)?1:e<.75?.5:Math.min(nu,Math.round(e))}const Rs=e=>e.intervals??R(e.chord).intervals;function Ga(e){if(!Array.isArray(e))return null;const t=new Set,n=[];for(const a of e){if(n.length>=tu)break;if(!a||typeof a!="object")continue;const r=a;if(typeof r.chord!="string"||!ha(r.root,0,11))continue;const i=Re(r.chord);if(i==="major"&&r.chord.toLowerCase()!=="major")continue;const s=Array.isArray(r.intervals)&&r.intervals.length>0&&r.intervals.length<=8&&r.intervals.every(d=>ha(d,0,36))?[...r.intervals]:void 0,l=(s??R(i).intervals).length;let c=typeof r.id=="string"&&r.id.length>0&&r.id.length<=32?r.id:"";(!c||t.has(c))&&(c=Os(t)),t.add(c),n.push({id:c,root:r.root,chord:i,bars:au(r.bars),...ha(r.inversion,0,l-1)?{inversion:r.inversion}:{},...s?{intervals:s}:{},...s&&typeof r.symbol=="string"&&r.symbol.length<=16?{symbol:r.symbol}:{}})}return n}function Os(e){for(let t=e.size+1;;t++)if(!e.has(`c${t}`))return`c${t}`}function Ro(e,t,n){const a=Rs(e),r=n+pa(e.root-n);return{index:t,root:r,rootPc:pa(e.root),chord:e.chord,intervals:a,numeral:"",bars:e.bars,name:`${ce[pa(e.root)]}${e.symbol??R(e.chord).symbol}`,...e.inversion!==void 0?{inversion:e.inversion}:{}}}const Hs=(e,t)=>e.map((n,a)=>Ro(n,a,t)),ma=(e,t)=>e.root===t.root&&e.inversion===t.inversion&&e.intervals.length===t.intervals.length&&e.intervals.every((n,a)=>n===t.intervals[a]);function Oo(e,t,n){const a=t.inversion??Math.min(Math.max(0,n.inversion|0),t.intervals.length-1);return n.voiceLeading==="smooth"?Ts(e,t.root,t.intervals,n.anchor,a,n.spread,t.inversion):_t(t.root,t.intervals,a,n.spread)}function Vs(e,t){let n=null,a=[];for(let r=0;r<2;r++)a=e.map(i=>n=Oo(n,i,t));return a}const _r=(e,t,n)=>Math.min(n,Math.max(t,e)),ou=1e-9;function ru(e,t){return t>0?Math.ceil(e/t-ou)*t:e}const Ur=(e,t)=>({from:e,origin:t,jump:null,last:null,lastKey:"",pushedTo:-1,bar:{bar:NaN,settings:null,hits:[]}});class ea{step=0;grid={origin:0,index:0,interval:16};comp=Ur(0,0);read;random;chordRandom;bpb;serial=0;constructor(t,n={}){this.read=typeof t=="function"?t:()=>t,this.random=n.random??Math.random,this.chordRandom=n.chordRandom??Math.random,this.bpb=n.beatsPerBar??(()=>4)}get settings(){return this.read()}beatsPerBar(){return Math.max(1,this.bpb())}beatInBar(t){const n=this.beatsPerBar();return(t%n+n)%n}start(t,{join:n=!1}={}){const a=this.settings.interval,r=4/a,i=n?ru(t,r):t;this.grid={origin:i,index:0,interval:a},this.step=Math.max(0,Math.round(i/r));const s=this.beatsPerBar();return this.comp=Ur(i,n?0:Math.floor(t/s+1e-9)*s),i}fresh(t,n){return new ea(t,n)}clone(t={}){const n=this.fresh(t.settings??this.read,{random:t.random??this.random,chordRandom:t.chordRandom??this.chordRandom,beatsPerBar:t.beatsPerBar??this.bpb});n.step=this.step,n.grid={...this.grid},n.serial=this.serial;const a=this.comp;return n.comp={...a,jump:a.jump?{...a.jump}:null,last:a.last?[...a.last]:null,bar:{...a.bar}},n}resetGrid(){this.grid={origin:0,index:0,interval:this.settings.interval}}nextBeat(){return this.grid.origin+this.grid.index*4/this.grid.interval}stepBeats(){return 4/this.grid.interval}followInterval(){const t=this.settings.interval;t!==this.grid.interval&&(this.grid={origin:this.nextBeat(),index:0,interval:t})}skipTo(t){const n=Math.max(0,Math.ceil((t-this.nextBeat())/this.stepBeats()-1e-9));return this.grid.index+=n,this.step+=n,n}advance(){this.grid.index++}advanceStep(){this.step++}applyJump(t){const n=this.comp.jump;n&&t>=n.at-1e-9&&(this.comp.origin=n.origin,this.comp.jump=null)}plainChord(){const t=this.settings;return t.chordStyle==="block"&&t.chordProgression==="off"&&!(t.strum>0)&&!(t.tension>0)}barStyleActive(){const t=this.settings;return t.mode==="chord"&&t.arp==="off"&&!this.plainChord()&&_a(t.chordStyle)==="bar"}stepHit(t){const n=this.settings,a=this.stepBeats();if(n.mode==="chord"&&!this.plainChord()){if(n.arp!=="off"){const u=this.chordAt(t),p={...n,chord:u.chord,note:u.rootPc,octave:Math.floor(u.root/12)-1,...u.inversion!==void 0?{inversion:u.inversion}:{}},m=this.arpStep(p,u);return this.step++,m.length?this.hit(t,a,m,1,null,u,!1,"arp"):null}if(_a(n.chordStyle)==="bar")return this.step++,null;const l=this.chordAt(t),c=this.voicingFor(l),d=Ls(n.chordStyle,c,this.step,this.beatInBar(t),this.chordRandom);return this.step++,!d||!d.notes.length?null:this.hit(t,a,d.notes,d.velocity,Ua(this.beatInBar(t)),l,!0,"chord")}if(!Bs(n.mode))return this.step++,null;const r=Vr(n,this.step,this.random);if(this.step++,!r.length)return null;const i=n.mode==="chord",s=i?Math.min(127,Math.max(0,(n.octave+1)*12+n.note)):r[0];return{beat:t,spanBeats:a,gate:_r(n.gate/100,.1,1),velocity:1,notes:r,kind:"plain",direction:null,strumMs:0,chord:i?this.plainChordAt():null,root:s,role:i?n.arp==="off"?"chord":"arp":"note"}}arpStep(t,n){return Vr(t,this.step,this.random)}hit(t,n,a,r,i,s,l,c){const d=this.settings,u=[...a];if(l&&d.tension>0&&this.chordRandom()*100<d.tension){const m=jd(u,s.rootPc,s.intervals,this.chordRandom);m!==null&&u.push(m)}const p=d.chordStyle==="strum"&&i?d.strum>0?d.strum:Pd:d.strum;return{beat:t,spanBeats:n,gate:_r(d.gate/100,.1,1),velocity:r,notes:u,kind:"comp",direction:i,strumMs:p,chord:s,root:s.root,role:c}}progressionOrigin(t){const n=this.comp.jump;return n&&t>=n.at-1e-9?n.origin:this.comp.origin}plainChordAt(){const t=this.settings,n=R(t.chord);return{index:0,root:(t.octave+1)*12+t.note,rootPc:t.note,chord:n.id,intervals:n.intervals,name:"",numeral:"",bars:1}}chordAt(t){const n=this.settings,a=fe(n.chordProgression,n.note,n.octave,n.progressionBars);return a?.length?qt(a,(t+1e-6-this.progressionOrigin(t))/this.beatsPerBar()).chord:this.plainChordAt()}voicingFor(t){const n=this.settings,a=t.inversion??Math.min(Math.max(0,n.inversion|0),t.intervals.length-1),r=`${t.root}|${t.intervals.join(",")}|${a}|${n.voiceLeading}|${n.arpSpread}`;if(this.comp.last&&r===this.comp.lastKey)return this.comp.last;const i=n.voiceLeading==="smooth"?Ts(this.comp.last,t.root,t.intervals,(n.octave+1)*12+n.note,a,n.arpSpread,t.inversion):_t(t.root,t.intervals,a,n.arpSpread);return this.comp.last=i,this.comp.lastKey=r,i}compBar(t){const n=this.comp.bar,a=this.settings;if(n.bar===t&&n.settings===a)return n.hits;const r=a,i=this.beatsPerBar(),s=r.chordStyle,l=this.chordAt(t*i),c=this.voicingFor(l);let d=c;if(s==="push"){const p=this.chordAt((t+1)*i);if(`${p.root}|${p.intervals.join(",")}`!=`${l.root}|${l.intervals.join(",")}`){const m={last:this.comp.last,key:this.comp.lastKey};d=this.voicingFor(p),this.comp.last=m.last,this.comp.lastKey=m.key}}let u=Do(s,c,l.rootPc,l.intervals,d).filter(p=>p.step/4<i-1e-9);return s==="push"&&this.comp.pushedTo===t&&(u=u.filter(p=>p.step!==0)),this.comp.bar={bar:t,settings:a,hits:u},u}barFrom(){return this.comp.from}catchUpBars(t){this.comp.from=t}syncBars(){this.comp.from=this.nextBeat()}barHits(t,n=()=>!1){const a=this.settings,r=this.beatsPerBar(),i=[];for(let s=0;s<128;s++){const l=Math.floor(this.comp.from/r+1e-9),d=this.compBar(l).find(h=>l*r+h.step/4>=this.comp.from-1e-9);if(!d){this.comp.from=(l+1)*r;continue}const u=l*r+d.step/4;if(!t(u))break;if(this.comp.from=u+1e-6,n())continue;const p=d.next&&a.chordStyle==="push"?d.len+6:d.len;d.next&&(this.comp.pushedTo=l+1);const m=this.chordAt(d.next?(l+1)*r:u);i.push(this.hit(u,p/4,d.notes,d.velocity,d.strum??Ua(this.beatInBar(u)),m,!0,"chord"))}return i}chordPosition(t){const n=this.settings;if(n.mode!=="chord")return null;const a=fe(n.chordProgression,n.note,n.octave,n.progressionBars);if(!a?.length)return null;const r=qt(a,(t+1e-6-this.progressionOrigin(t))/this.beatsPerBar());return{index:r.index,bar:Math.floor(r.position+1e-9)+1,bars:r.total}}jumpToChord(t,n){const a=this.settings,r=fe(a.chordProgression,a.note,a.octave,a.progressionBars);if(!r?.length||t<0||t>=r.length)return!1;const i=this.beatsPerBar(),s=Math.max(n,this.nextBeat(),this.comp.from),l=Math.ceil(s/i-1e-9)*i;return this.comp.jump={at:l,origin:l-Ae(r,t)*i},!0}windowFrom(){}barsTo(t,n){return this.barHits(a=>a<t,n)}window(t,{muted:n=()=>!1}={}){const a=[];this.followInterval(),this.windowFrom(),this.applyJump(this.nextBeat());for(let i=0;i<4096;i++){const s=this.nextBeat();if(!(s<t))break;if(n())this.advanceStep();else{const l=this.stepHit(s);l&&a.push(l)}this.advance()}this.barStyleActive()?a.push(...this.barsTo(t,n)):this.syncBars();const r=[];for(const i of a)r.push(...eu(i,++this.serial));return r.sort((i,s)=>i.startBeat-s.startBeat)}}const fa=(e,t,n)=>Math.min(n,Math.max(t,e)),iu=e=>Math.round(e*1e6)/1e6,ue=1e-9,su=32;class kt extends ea{places=[{at:-1/0,origin:0,stay:null,chain:null}];held=null;fresh(t,n){return new kt(t,n)}clone(t={}){const n=super.clone(t);return n.places=this.places,n.held=this.held,n}start(t,{join:n=!1,chord:a=0}={}){const r=super.start(t,{join:n}),i=this.beatsPerBar(),s=this.settings.chain??null,l=s?.length?fa(a,0,s.length-1):0,c=Math.floor(t/i+1e-9)*i;return this.held=null,this.places=[{at:-1/0,origin:l>0?c-Ae(s,l)*i:n?0:c,stay:s?.length&&this.settings.chainWaits?l:null,chain:s}],r}applyJump(t){const{places:n}=this;let a=0;for(;a+1<n.length&&n[a+1].at<t-su;)a++;a&&(this.places=n.slice(a))}countFrom(t,n){this.places=[...this.places.filter(a=>a.at<t-ue),{at:t,origin:n,stay:null,chain:this.settings.chain??null}],this.ringing()?this.comp.from=t:this.held=null,!(Math.abs(t-n)>ue)&&(this.grid={origin:t,index:0,interval:this.settings.interval},this.step=0,this.comp.from=t,this.comp.pushedTo=-1,this.comp.bar={bar:NaN,settings:null,hits:[]})}settingsChanged(t){const n=this.settings,a=this.beatsPerBar(),r=n.chain??null,i=!!r?.length&&n.chainWaits===!0,s=this.placeAt(t);if(this.ringing()?this.comp.from=t:this.held=null,s.chain===r&&s.stay!==null===i)return;const l=this.places.filter(h=>h.at>t+ue&&h.to!==void 0),c=(h,f)=>{const b=f?.[h]?.id,g=b===void 0||!r?-1:r.findIndex($=>$.id===b);return g>=0?{index:g,same:!0}:{index:!f?.some($=>r?.some(y=>y.id===$.id))?0:fa(h,0,Math.max(0,(r?.length??1)-1)),same:!1}},d=(h,f,b,g)=>({at:h,origin:r?.length?b-Ae(r,f)*a:s.origin,stay:i?f:null,chain:r,...g===void 0?{}:{to:g}}),u=Math.floor(t/a+1e-9)*a;let p;if(!r?.length||!s.chain?.length)p=d(t,0,s.origin);else{const h=this.chainPlace(s,t),f=c(h.index,s.chain);let b=f.same&&s.stay===null?h.began:u;const g=r[f.index].bars*a,v=iu(t-b-g);!i&&v>=0&&f.same&&(b=Math.ceil(t/a-1e-9)*a-g),p=d(t,f.index,b)}const m=this.places.filter(h=>h.at<t-ue);this.places=[...m,{...p,...m.length?{}:{at:-1/0}},...r?.length?l.map(h=>{const f=c(h.to,h.chain).index;return d(h.at,f,h.at,f)}):[]]}plainChord(){return super.plainChord()&&!this.chained()}stepHit(t){const n=this.settings;if(n.mode!=="single"||!this.chained())return super.stepHit(t);const a=this.chordAt(t),r=Math.min(127,a.root);return this.step++,a.intervals.length?{beat:t,spanBeats:this.stepBeats(),gate:fa(n.gate/100,.1,1),velocity:1,notes:[r],kind:"plain",direction:null,strumMs:0,chord:null,root:r,role:"note"}:null}arpStep(t,n){return this.led()?js(this.settings,this.voicingFor(n),this.step,this.random):super.arpStep(t,n)}ringing(){return this.settings.chordStyle===Ss&&this.barStyleActive()}chained(){const t=this.settings;return!!t.chain||!!t.chainOver}led(){return this.chained()&&this.settings.chainAsBefore!==!0}anchor(){const t=this.settings;return(t.octave+1)*12+t.note}voicing(){const t=this.settings;return{voiceLeading:t.voiceLeading,spread:t.arpSpread,anchor:this.anchor(),inversion:t.inversion}}placeAt(t){const{places:n}=this;let a=n[0];for(const r of n)r.at<=t+1e-9&&(a=r);return a}chainPlace(t,n,a=t.chain){const r=this.beatsPerBar();if(t.stay!==null)return{index:Math.min(t.stay,a.length-1),began:Math.floor(n/r+1e-9)*r};const i=gt(a)*r,s=Math.floor((n+1e-6-t.origin)/i),{index:l}=qt(a,(n+1e-6-t.origin)/r);return{index:l,began:t.origin+s*i+Ae(a,l)*r}}placed=null;chords(){const t=this.settings;if(!t.chain)return fe(t.chordProgression,t.note,t.octave,t.progressionBars);const n=this.anchor();return(this.placed?.chain!==t.chain||this.placed.anchor!==n)&&(this.placed={chain:t.chain,anchor:n,chords:Hs(t.chain,n)}),this.placed.chords}chordAt(t){const n=this.settings;if(n.chainOver)return{...Ro(n.chainOver,-1,this.anchor())};const a=this.chords();if(a?.length){const r=this.placeAt(t);return r.stay!==null?a[Math.min(r.stay,a.length-1)]:qt(a,(t+1e-6-r.origin)/this.beatsPerBar()).chord}return n.chain?{...this.plainChordAt(),intervals:[]}:this.plainChordAt()}voiced=null;ledVoicings(){const t=this.settings.chainVoiced;if(t&&t.length===this.settings.chain?.length)return t;const n=this.chords()??[],a=this.voicing(),r=`${a.voiceLeading}|${a.spread}|${a.anchor}|${a.inversion}`;return(this.voiced?.chords!==n||this.voiced.key!==r)&&(this.voiced={chords:n,key:r,all:Vs(n,a)}),this.voiced.all}voicingFor(t){if(!t.intervals.length)return[];if(this.led()){const n=this.ledVoicings();if(t.index>=0)return n[t.index];const a=this.placeAt(this.comp.from);return Oo(a.chain?.length?n[this.chainPlace(a,this.comp.from).index]??null:null,t,this.voicing())}return super.voicingFor(t)}compBar(t){if(!this.led())return super.compBar(t);const n=this.comp.bar,a=this.settings;return(n.bar!==t||n.settings!==a)&&(this.comp.bar={bar:t,settings:a,hits:this.chainBar(t,a.chordStyle)}),this.comp.bar.hits}chainBar(t,n){const a=this.beatsPerBar(),r=a*4,i=[];for(let s=0;s<r-ue;){const l=this.chordAt(t*a+s/4),c=this.voicingFor(l);let d=s+1;for(;d<r-ue&&this.chordAt(t*a+d/4).index===l.index;)d++;const u=this.chordAt((t+1)*a);for(const p of Do(n,c,l.rootPc,l.intervals,ma(u,l)?c:this.voicingFor(u))){const m=p.next?p.step:s+p.step;m<s||m>=d-ue||m===0&&this.comp.pushedTo===t||i.push({...p,step:m,len:p.next?p.len:Math.min(p.len,d-m)})}s=d}return i}heldHits(t,n){const a=[];for(let r=0;r<128&&this.comp.from<t-ue;r++){const i=Math.round(this.comp.from*1e9)/1e9,s=this.chordAt(i),l=this.voicingFor(s),c=`${s.root}|${l.join(",")}`,d=this.held,u=this.nextChordBeat(i);if(!l.length||n())this.held=null;else if(d?.key!==c||i>=d.until-ue){let p=u;for(;p-i<ca&&ma(this.chordAt(p),s)&&this.placeAt(p).stay===null;)p=this.nextChordBeat(p);this.placeAt(p).stay!==null&&ma(this.chordAt(p),s)&&(p=1/0);const m=Math.min(ca,p-i);a.push({...this.hit(i,m,l,.9,Ua(this.beatInBar(i)),s,!0,"chord"),gate:1}),this.held={key:c,until:i+ca}}this.comp.from=Math.min(t,u,this.held?.until??1/0)}return a}heldUntil(t){const{held:n}=this;n&&(this.held={...n,until:Math.min(n.until,t)})}nextChordBeat(t){const n=this.settings,a=this.placeAt(t),r=this.places.find(c=>c.at>t+ue)?.at??1/0,i=a.chain??this.chords();if(n.chainOver||a.stay!==null||!i?.length)return r;const{index:s,began:l}=this.chainPlace(a,t,i);return Math.min(r,l+i[s].bars*this.beatsPerBar())}chordPosition(t){const n=this.settings,a=this.placeAt(t),r=this.beatsPerBar();if(a.chain?.length){const{index:l,began:c}=this.chainPlace(a,t),d=gt(a.chain);return{index:l,bar:Math.floor(Ae(a.chain,l)+(t-c)/r+1e-6)+1,bars:d,chord:a.chain[l],began:c}}if(n.mode!=="chord"||n.chain)return null;const i=this.chords();if(!i?.length)return null;const s=qt(i,(t+1e-6-a.origin)/r);return{index:s.index,bar:Math.floor(s.position+1e-9)+1,bars:s.total}}coming(t){const n=this.places.find(a=>a.at>t+ue&&a.to!==void 0);return n?{index:n.to,at:n.at}:null}jumpToChord(t,n){const a=this.chords();if(!a?.length||t<0||t>=a.length)return!1;const r=this.beatsPerBar(),i=Math.max(n,this.nextBeat(),this.comp.from),s=Math.ceil(i/r-1e-9)*r,l=this.settings.chain??null;return this.places=[...this.places.filter(c=>c.at<=i),{at:s,origin:s-Ae(a,t)*r,stay:l&&this.settings.chainWaits?t:null,chain:l,to:t}],!0}windowFrom(){this.settingsChanged(this.ringing()?this.comp.from:this.nextBeat())}barsTo(t,n){return this.ringing()?this.heldHits(t,n):super.barsTo(t,n)}}const lu=8,cu=1.5;function du(e,t=0){const n={...e,mode:"chord",arp:"off",chordStyle:"block",chordProgression:"off",strum:0,tension:0},a=new ea(n,{random:Oe(1),chordRandom:Oe(2)});a.start(0);const r=a.window(4);if(!r.length)return[];const i=r[0];return r.filter(s=>s.hit===i.hit&&s.startBeat===i.startBeat).map(s=>({...s,startBeat:0,offsetSec:0,hit:t}))}const uu={major:[0,2,4,5,7,9,11],minor:[0,2,3,5,7,8,10]},Ya=e=>(Math.round(e)%12+12)%12,Ho=(e,t)=>uu[t.mode].includes(Ya(e-t.root)),pu=["C","C♯","D","E♭","E","F","F♯","G","A♭","A","B♭","B"],hu=["C","D♭","D","E♭","E","F","G♭","G","A♭","A","B♭","B"];function zn(e,t){const n=Ya(e),a=t.mode==="major"?t.root:Ya(t.root+3);return Ho(n,t)?([5,10,3,8,1].includes(a)?hu:ce)[n]??"":pu[n]??""}const Gr=e=>`${ce[e.root]} ${e.mode}`,Yr=e=>`${e.root}-${e.mode}`;function mu(e){const t=/^(\d{1,2})-(major|minor)$/.exec(e);return t?_s({root:Number(t[1]),mode:t[2]}):null}const fu=ce.flatMap((e,t)=>["major","minor"].map(n=>({root:t,mode:n})));function _s(e){if(typeof e!="object"||e===null)return null;const{root:t,mode:n}=e;return!Number.isInteger(t)||t<0||t>11?null:n==="major"||n==="minor"?{root:t,mode:n}:null}const gu=e=>(e%12+12)%12;function Wr(e,t){return new Set(Rs(e).map(n=>gu(e.root+n)).filter(n=>!Ho(n,t))).size}const Ue=1,ga=1024,bu=[1,10,100],vu=32,wu=32,Us=128,yu=400,xu=["off","blocked","live","paused","none"],Lt=[{id:"aria:energy",key:"energy",label:"Ground Energy",group:"ground",bipolar:!1},{id:"aria:phone-tilt-x",key:"tiltX",label:"Phone Tilt X",group:"phone",bipolar:!0},{id:"aria:phone-tilt-y",key:"tiltY",label:"Phone Tilt Y",group:"phone",bipolar:!0},{id:"aria:phone-shake",key:"shake",label:"Phone Shake",group:"phone",bipolar:!1},{id:"aria:phone-heading",key:"heading",label:"Phone Heading",group:"phone",bipolar:!1}],$n=e=>typeof e=="object"&&e!==null,K=e=>typeof e=="number"&&Number.isFinite(e),$u=(e,t=Us)=>typeof e=="string"&&e.length>0&&e.length<=t,ba=e=>e<0?0:e>1?1:e,ku=["live","quiet","offline","off"],Eu=["removed","hold"],Xr=e=>e<-1?-1:e>1?1:e,Au=/^[A-Z0-9?*-]{0,8}$/i;function Kr(e){if(!$n(e))return null;const{net:t,sta:n,loc:a,cha:r,name:i,rate:s}=e;return typeof t!="string"||typeof n!="string"||typeof a!="string"||typeof r!="string"||![t,n,a,r].every(l=>Au.test(l))||!t||!n||typeof i!="string"||i.length>Us||!K(s)||s<0||s>1e4?null:{net:t,sta:n,loc:a,cha:r,name:i,rate:s}}function Su(e){const t=e?.length;if(!(e instanceof Float32Array)&&!Array.isArray(e)&&!ArrayBuffer.isView(e)||t!==ga)return null;const n=new Float32Array(ga),a=e;for(let r=0;r<ga;r++){const i=Number(a[r]);if(!Number.isFinite(i))return null;n[r]=i<-1?-1:i>1?1:i}return n}function Mu(e){if(!$n(e))return null;const t=e.v;if(typeof t!="number"||Math.floor(t)!==Ue||!$u(e.source))return null;const n=e.source;switch(e.kind){case"energy":{if(!Array.isArray(e.frames))return null;const a=[];for(const r of e.frames.slice(0,vu)){if(!$n(r)||!K(r.at)||!K(r.value))return null;a.push({at:r.at,value:ba(r.value)})}return{v:Ue,kind:"energy",source:n,frames:a}}case"table":{if(!K(e.seq)||e.seq<0||!K(e.at)||!K(e.rms)||e.rms<0||!bu.includes(e.speed))return null;const a=Su(e.samples);if(!a)return null;const r=e.station===null?null:Kr(e.station);if(e.station!==null&&!r)return null;const i=e.behindSec===null?null:K(e.behindSec)?e.behindSec:void 0;return i===void 0?null:{v:Ue,kind:"table",source:n,seq:Math.floor(e.seq),at:e.at,speed:e.speed,station:r,behindSec:i,samples:a,rms:Math.min(1,e.rms)}}case"status":{if(!ku.includes(e.state))return null;const a=e.station===null?null:Kr(e.station);if(e.station!==null&&!a)return null;const r=c=>c===null?null:K(c)?c:void 0,i=r(e.newestAgeSec),s=r(e.behindSec);if(i===void 0||s===void 0||typeof e.hold!="boolean"||typeof e.credit!="string"||e.credit.length>yu)return null;const l={v:Ue,kind:"status",source:n,state:e.state,station:a,newestAgeSec:i,behindSec:s,hold:e.hold,credit:e.credit};return K(e.retryAt)&&(l.retryAt=e.retryAt),e.recorded===!0&&(l.recorded=!0),xu.includes(e.motion)&&(l.motion=e.motion),l}case"motion":{if(!Array.isArray(e.frames))return null;const a=[];for(const r of e.frames.slice(0,wu)){if(!$n(r)||!K(r.at)||!K(r.tiltX)||!K(r.tiltY)||!K(r.heading)||!K(r.shake))return null;const i=r.heading%1;a.push({at:r.at,tiltX:Xr(r.tiltX),tiltY:Xr(r.tiltY),heading:i<0?i+1:i,shake:ba(r.shake)})}return{v:Ue,kind:"motion",source:n,frames:a}}case"shake":return!K(e.at)||!K(e.strength)?null:{v:Ue,kind:"shake",source:n,at:e.at,strength:ba(e.strength)};case"off":return Eu.includes(e.reason)?{v:Ue,kind:"off",source:n,reason:e.reason}:null;default:return null}}var Cu="nc-ui",Lu={color:{paper:"#F5F5F5",ink:"#242424","ink-label":"#242424",white:"#FFFFFF",ivory:"#FBFBFB",surf:"#EAEAEA",accent:"#003153","accent-wash":"rgba(0,49,83,0.07)","astrid-orange":"#EB512E","petra-blue":"#0A94D6","olive-green":"#8A9230","hacks-grey":"#8C8C8C","lucy-purple":"#9B30FF","calliope-pink":"#FC409F","aria-magma":"#FF2A3D","vane-indigo":"#3A2FB0","layers-slate":"#6282AD","layers-mauve":"#9A7096","layers-clay":"#A87062","layers-sand":"#987B4B","ramp-1":"#B5B5B5","ramp-2":"#9E9E9E","ramp-3":"#878787","ramp-4":"#707070","ramp-5":"#5A5A5A","ramp-6":"#434343","ramp-7":"#2C2C2C","looper-gray":"#3F4448","triki-charcoal":"#2E2E2E","nyx-amber":"#BF8001","paper-bright":"#FCFCFC","accent-pad":"#1A6193","accent-velocity-min":"#477399","strip-3":"#E9E9E9","strip-4":"#E4E4E4","strip-5":"#DFDFDF","strip-6":"#DADADA","strip-7":"#D5D5D5","strip-8":"#D0D0D0","shade-1":"#F3F3F3","shade-2":"#EEEEEE","shade-3":"#E9E9E9","shade-4":"#E4E4E4","shade-5":"#FAFAFA","shade-6":"#EDEDED","shade-7":"#E0E0E0","shade-8":"#D3D3D3","sub-0":"#595959","sub-1":"#575757","sub-2":"#555555","sub-3":"#535353","sub-4":"#515151","div-0":"#DDDDDD","div-1":"#F2F2F2","div-2":"#E5E5E5","div-3":"#D8D8D8","div-4":"#CCCCCC",drawer:"#F1F1F1","mf-1":"#F2F2F2","mf-2":"#EFEFEF","mf-3":"#ECECEC","mf-4":"#E8E8E8","skeleton-hi":"#F0F0F0","map-off":"#9F9F9F",red:"hsl(8 55% 44%)","red-soft":"hsl(8 55% 44% / .5)","red-tension":"#A04A3F",amber:"#9A6B34","amber-stale":"hsl(38 50% 38%)",slate:"#56688C",plum:"#774A84","filter-blue":"#3E6FB0","filter-accent":"#315873","filter-red":"#B8443A","eq-blue-gray":"#B3C2D2","tw-gray-50":"oklch(98.5% 0.002 247.839)","tw-gray-100":"oklch(96.7% 0.003 264.542)","tw-gray-600":"oklch(44.6% 0.03 256.802)","tw-gray-700":"oklch(37.3% 0.034 259.733)","tw-gray-800":"oklch(27.8% 0.033 256.848)","tw-gray-900":"oklch(21% 0.034 264.665)","tw-red-500":"oklch(63.7% 0.237 25.331)","tw-red-600":"oklch(57.7% 0.245 27.325)","tw-red-700":"oklch(50.5% 0.213 27.518)","tw-red-50":"oklch(97.1% 0.013 17.38)","tw-red-300":"oklch(80.8% 0.114 19.571)","tw-red-400":"oklch(70.4% 0.191 22.216)",black:"#000000"}},Vo={"surface-page":"#F5F5F5",text:"#242424","text-sub":"#595959","brand-ink":"#2E2E2E",divider:"#DDDDDD","surface-raised":"#EAEAEA",accent:"#003153","accent-tint":"#D8DDE2","accent-soft":"rgba(0,49,83,0.1)","accent-faint":"rgba(0,49,83,0.35)","on-accent":"#F5F5F5",danger:"hsl(8 55% 44%)","danger-soft":"hsl(8 55% 44% / .5)",warning:"#9A6B34","warning-text":"hsl(38 50% 38%)","module-bg-adjacent-1":"#F3F3F3","module-bg-adjacent-2":"#EEEEEE","module-bg-adjacent-3":"#E9E9E9","module-bg-adjacent-4":"#E4E4E4","module-bg-stack-1":"#FAFAFA","module-bg-stack-2":"#EDEDED","module-bg-stack-3":"#E0E0E0","module-bg-stack-4":"#D3D3D3","module-sub-stack-1":"#575757","module-sub-stack-2":"#555555","module-sub-stack-3":"#535353","module-sub-stack-4":"#515151","module-div-stack-1":"#F2F2F2","module-div-stack-2":"#E5E5E5","module-div-stack-3":"#D8D8D8","module-div-stack-4":"#CCCCCC","module-pad":"24px","module-pad-y-desktop":"28px","module-pad-x-desktop":"32px","module-pad-x-slim":"14px","module-slim-column":"120px","stack-card-pad-y":"20px","section-gap":"48px","section-rule-gap":"40px","font-ui":"'Inter', 'Geist', sans-serif","font-readout":"'IBM Plex Mono', monospace","title-size":"24px","title-size-slim":"18px","title-weight":"400","title-tracking":"-.01em","label-size":"11px","label-weight":"500","label-tracking":".14em","readout-size":"12px","readout-size-small":"11px","body-size":"13px","slider-track":"#DDDDDD","slider-progress":"#003153","slider-thumb":"#242424","slider-thumb-size":"11px","focus-ring":"#003153",playhead:"#003153","playhead-width":"2px","playhead-offset":"1px","slot-size":"14px","slot-span":"60px","slot-block":"48px","beat-gap":"8px","row-inset":"8px","marker-width":"4px","slot-radius":"2px","slot-gap":"2px","slot-font-size":"9px","slot-filled-bg":"#EAEAEA","slot-active-bg":"#003153","slot-active-ink":"#F5F5F5","slot-dot":"3px","slot-dot-playing":"5px","sparkle-size":"14px","sparkle-icon-size":"12px","label-on-fill-dark":"#242424","label-on-fill-light":"#FFFFFF","skeleton-highlight":"#F0F0F0","transition-feedback":".15s","motion-fade":".2s","motion-fade-easing":"ease","motion-fade-out":".25s","motion-fade-out-easing":"ease-out","motion-slide":".22s","motion-slide-easing":"ease-out","motion-press-easing":"ease-out","motion-thumb":".15s","motion-thumb-easing":"ease","motion-meter-rise":"0s","motion-meter-fall":".2s","motion-meter-easing":"linear","motion-meter-hold":"1.5s","meter-fill":"#1A6193","meter-peak":"rgba(26,97,147,0.4)","meter-hold-mark":"#003153","meter-clip":"hsl(8 55% 44%)","meter-track":"#DDDDDD","meter-width":"8px","clip-size":"6px","fx-level-bar":"3px","fx-level-height":"20px","fx-level-fold-length":"48px","fx-level-in":"#1A6193","fx-level-out":"#003153","fx-level-hot":"#EB512E","fader-height":"148px","fader-cap-width":"28px","fader-cap-height":"14px","fader-cap":"#242424","fader-cap-line":"#F5F5F5","fader-cap-master":"#003153","strip-bg":"#F3F3F3","strip-alt-bg":"#EEEEEE","strip-shade-1":"#F3F3F3","strip-shade-2":"#EEEEEE","strip-shade-3":"#E9E9E9","strip-shade-4":"#E4E4E4","strip-shade-5":"#DFDFDF","strip-shade-6":"#DADADA","strip-shade-7":"#D5D5D5","strip-shade-8":"#D0D0D0","strip-divider":"#DDDDDD","strip-hacks-text":"#8C8C8C","fader-track":"rgba(36,36,36,0.25)","strip-width":"88px","strip-width-master":"112px","fx-card-width":"232px","strip-fold-width":"40px","eq-graph-height":"168px","eq-graph-height-max":"248px","level-steps-height":"96px","level-steps-height-max":"192px","level-steps-curve":"#003153","level-steps-bar":"rgba(0,49,83,0.14)","level-steps-free":"#56688C","eq-node-size":"8px","eq-graph-bg":"#FCFCFC","eq-curve":"#003153","eq-fill":"#3E6FB0","eq-grid":"#DDDDDD","eq-spectrum":"#56688C","eq-band-1":"#8A9230","eq-band-2":"#EB512E","eq-band-3":"#0A94D6","eq-band-4":"#9B30FF","eq-band-5":"#BF8001","eq-panel-layer":"10","fx-fold-width":"120px","fx-fold-width-slim":"60px","head-margin-compact":"12px","scale-size":"9px","focus-width":"1px","focus-width-strong":"2px","target-min":"44px","target-min-coarse":"44px",hairline:"1px","rule-strong":"2px","trigger-dot":"6px","filter-lowpass":"#3E6FB0","filter-highpass":"#315873","filter-bandpass":"#B8443A","curve-stroke":"1.5","trace-stroke":"1.25","grid-stroke":"1","toast-bg":"#242424","toast-text":"#F5F5F5","toast-action":"#FFFFFF","toast-font-size":"12px","toast-pad-x":"16px","toast-gap":"8px","toast-radius":"2px","toast-offset":"16px","toast-anchor-gap":"8px","toast-target":"44px","move-size":"32px","move-icon":"16px","move-gap":"4px","move-row-gap":"8px","move-label-width":"64px","on-danger":"#F5F5F5","dialog-scrim":"rgba(36,36,36,0.35)","fill-rack":"#E2E2E2","fill-panel":"#FCFCFC","fill-cell":"#E4E4E4","fill-radius":"6px","fill-cell-radius":"3px","fill-gutter":"4px","dialog-width":"320px","dialog-pad":"16px","dialog-gap":"12px","dialog-button-gap":"8px","dialog-radius":"2px","dialog-leading":"1.35","module-gap":"8px","control-gap":"4px","header-gap":"12px","head-margin":"32px","name-width":"48px","slider-pitch":"20px","knob-size":"20px","display-height":"96px","button-tracking":".2em","button-pad-y":"12px","fx-name-weight":"700","label-leading":"1.35","motion-press":".1s","control-weight":"400","tab-size":"12px","tab-pad-y":"6px","tab-mark":"2px","select-pad-end":"18px","select-mark":"8px","select-mark-h":"4px","select-mark-inset":"3px","page-head-layer":"20","page-head-bg":"#FCFCFC","instrument-astrid":"#EB512E","instrument-petra":"#0A94D6","instrument-olive":"#8A9230","instrument-lucy":"#9B30FF","instrument-nyx":"#BF8001","instrument-calliope":"#FC409F","instrument-looper":"#3F4448","slider-ramp-1":"#B5B5B5","slider-ramp-2":"#9E9E9E","slider-ramp-3":"#878787","slider-ramp-4":"#707070","slider-ramp-5":"#5A5A5A","slider-ramp-6":"#434343","slider-ramp-7":"#2C2C2C","instrument-vane":"#3A2FB0","instrument-aria":"#FF2A3D","layer-1":"#6282AD","layer-2":"#9A7096","layer-3":"#A87062","layer-4":"#987B4B","page-title-size":"15px","page-title-tracking":".28em","page-sub-size":"14px","page-sub-gap":"8px","page-action-gap":"24px","page-pad-x":"24px","page-pad-x-md":"48px","page-pad-x-xl":"64px","page-pad-y":"32px","page-pad-y-md":"48px","page-head-gap":"32px","page-head-gap-md":"48px","page-body-gap":"16px","page-body-gap-lg":"48px"},Dn={synth:{"key-white":"#FBFBFB","key-black":"#242424","key-hint-on-dark":"#F5F5F5","key-on":"#1A6193","key-held-base":"#FFFFFF","keybed-height":"64px","curve-label-font":"monospace","curve-label-size":"8px","slim-curve-width":"48px"},meaning:{"area-1":"#F2F2F2","area-2":"#EFEFEF","area-3":"#ECECEC","area-4":"#E8E8E8",intimacy:"#003153",energy:"#9A6B34",tension:"#A04A3F",ambiguity:"#56688C",movement:"#774A84",highlight:"rgba(0,49,83,0.07)"},situation:{"drawer-bg":"#F1F1F1","drawer-width":"600px","map-marker-off":"#9F9F9F","chart-tick-size":"10px","chart-tooltip-size":"11px"},rhythm:{"step-cell-off":"#F5F5F5","step-cell-on":"#1A6193","step-cell-ink":"#F5F5F5","step-cell-accent":"#242424","step-cell-size":"14px","step-gap":"2px",playhead:"#003153","track-mute":"#595959","track-solo":"#003153","velocity-bar":"#003153","velocity-min":"#477399","velocity-max":"#003153","accent-mark":"#F5F5F5","accent-mark-size":"3px","step-mark-size":"9px","step-mark-inset":"2px","bar-accent":"#242424","lane-1":"#242424","lane-2":"#003153","lane-3":"#9A6B34","lane-4":"#595959","sparkle-gap":"6px","morph-max":"40px","morph-min":"24px","morph-readout":"34px","brand-size":"15px","brand-tracking":".28em","brand-weight":"500","brand-sub-size":"14px","brand-sub-gap":"8px"}},Tu={"surprise-fill":"#EAEAEA","surprise-ink":"#242424","surprise-on":"#003153","surprise-on-ink":"#F5F5F5","velocity-fill":"#1A6193"},Je={"label-min-contrast":4.5,"surprise-saturation":[.85,1],"surprise-lightness":[.5,.6],"surprise-min-hue-gap":60,"surprise-on-lightness":.27,"surprise-on-max-saturation":.75,"velocity-range":[.05,1]},Iu={light:{color:Lu.color,semantic:Vo,component:Dn,runtime:Tu},dark:{color:{paper:"#1E1D1C",ink:"#E8E7E6","ink-label":"#242424",white:"#FFFFFF",ivory:"#CFCECD",surf:"#4C4B4A",accent:"#77B5E2","accent-wash":"rgba(119,181,226,0.07)","astrid-orange":"#EB512E","petra-blue":"#5AC4F7","olive-green":"#9CA536","hacks-grey":"#8C8C8C","lucy-purple":"#B566FF","calliope-pink":"#FD7CBD","aria-magma":"#FF2A3D","vane-indigo":"#8F86F0","layers-slate":"#87A7D0","layers-mauve":"#BE95BA","layers-clay":"#CC9587","layers-sand":"#BCA072","ramp-1":"#5C5C5C","ramp-2":"#707070","ramp-3":"#868686","ramp-4":"#9C9C9C","ramp-5":"#B3B3B3","ramp-6":"#C9C9C9","ramp-7":"#E0E0E0","looper-gray":"#A9AFB4","triki-charcoal":"#BFBEBD","nyx-amber":"#FEAA02","paper-bright":"#1A1918","accent-pad":"#4B91C3","accent-velocity-min":"#5A8FB5","strip-3":"#343332","strip-4":"#373635","strip-5":"#3A3938","strip-6":"#3D3C3B","strip-7":"#403F3E","strip-8":"#434241","shade-1":"#272625","shade-2":"#302F2E","shade-3":"#393837","shade-4":"#424140","shade-5":"#191817","shade-6":"#262524","shade-7":"#333231","shade-8":"#403F3E","sub-0":"#AFAEAD","sub-1":"#AFAEAD","sub-2":"#939291","sub-3":"#A1A09F","sub-4":"#B1B0AF","div-0":"#4F4E4D","div-1":"#242322","div-2":"#31302F","div-3":"#3E3D3C","div-4":"#4B4A49",drawer:"#222120","mf-1":"#21201F","mf-2":"#242322","mf-3":"#272625","mf-4":"#2B2A29","skeleton-hi":"#292827","map-off":"#6F6E6D",red:"#DD7D6E","red-soft":"rgba(221, 125, 110, 0.5)","red-tension":"#D18075",amber:"#CC985C","amber-stale":"#D3AC69",slate:"#90A0C1",plum:"#BB93C8","filter-blue":"#6E9CD8","filter-accent":"#6597BA","filter-red":"#DC746A","eq-blue-gray":"#B3C2D2","tw-gray-50":"#1B1A19","tw-gray-100":"#232221","tw-gray-600":"#A6A5A4","tw-gray-700":"#BFBEBD","tw-gray-800":"#D5D4D3","tw-gray-900":"#E8E7E6","tw-red-500":"#ED645A","tw-red-600":"#EB7870","tw-red-700":"#EA8C86","tw-red-50":"#351E1D","tw-red-300":"#853832","tw-red-400":"#CC3D33",black:"#000000"},semantic:{"surface-page":"#1E1D1C",text:"#E8E7E6","text-sub":"#AFAEAD","brand-ink":"#BFBEBD",divider:"#4F4E4D","surface-raised":"#4C4B4A",accent:"#77B5E2","accent-tint":"#292F34","accent-soft":"rgba(119,181,226,0.1)","accent-faint":"rgba(119,181,226,0.35)","on-accent":"#1E1D1C",danger:"#DD7D6E","danger-soft":"rgba(221, 125, 110, 0.5)",warning:"#CC985C","warning-text":"#D3AC69","module-bg-adjacent-1":"#272625","module-bg-adjacent-2":"#302F2E","module-bg-adjacent-3":"#393837","module-bg-adjacent-4":"#424140","module-bg-stack-1":"#191817","module-bg-stack-2":"#262524","module-bg-stack-3":"#333231","module-bg-stack-4":"#403F3E","module-sub-stack-1":"#AFAEAD","module-sub-stack-2":"#939291","module-sub-stack-3":"#A1A09F","module-sub-stack-4":"#B1B0AF","module-div-stack-1":"#242322","module-div-stack-2":"#31302F","module-div-stack-3":"#3E3D3C","module-div-stack-4":"#4B4A49","module-pad":"24px","module-pad-y-desktop":"28px","module-pad-x-desktop":"32px","module-pad-x-slim":"14px","module-slim-column":"120px","stack-card-pad-y":"20px","section-gap":"48px","section-rule-gap":"40px","font-ui":"'Inter', 'Geist', sans-serif","font-readout":"'IBM Plex Mono', monospace","title-size":"24px","title-size-slim":"18px","title-weight":"400","title-tracking":"-.01em","label-size":"11px","label-weight":"500","label-tracking":".14em","readout-size":"12px","readout-size-small":"11px","body-size":"13px","slider-track":"#4F4E4D","slider-progress":"#77B5E2","slider-thumb":"#E8E7E6","slider-thumb-size":"11px","focus-ring":"#77B5E2",playhead:"#77B5E2","playhead-width":"2px","playhead-offset":"1px","slot-size":"14px","slot-span":"60px","slot-block":"48px","beat-gap":"8px","row-inset":"8px","marker-width":"4px","slot-radius":"2px","slot-gap":"2px","slot-font-size":"9px","slot-filled-bg":"#4C4B4A","slot-active-bg":"#77B5E2","slot-active-ink":"#1E1D1C","slot-dot":"3px","slot-dot-playing":"5px","sparkle-size":"14px","sparkle-icon-size":"12px","label-on-fill-dark":"#242424","label-on-fill-light":"#FFFFFF","skeleton-highlight":"#292827","transition-feedback":".15s","motion-fade":".2s","motion-fade-easing":"ease","motion-fade-out":".25s","motion-fade-out-easing":"ease-out","motion-slide":".22s","motion-slide-easing":"ease-out","motion-press-easing":"ease-out","motion-thumb":".15s","motion-thumb-easing":"ease","motion-meter-rise":"0s","motion-meter-fall":".2s","motion-meter-easing":"linear","motion-meter-hold":"1.5s","meter-fill":"#77B5E2","meter-peak":"rgba(75,145,195,0.4)","meter-hold-mark":"#77B5E2","meter-clip":"#DD7D6E","meter-track":"#4F4E4D","meter-width":"8px","clip-size":"6px","fx-level-bar":"3px","fx-level-height":"20px","fx-level-fold-length":"48px","fx-level-in":"#4B91C3","fx-level-out":"#77B5E2","fx-level-hot":"#EB512E","fader-height":"148px","fader-cap-width":"28px","fader-cap-height":"14px","fader-cap":"#E8E7E6","fader-cap-line":"#1E1D1C","fader-cap-master":"#77B5E2","strip-bg":"#272625","strip-alt-bg":"#302F2E","strip-shade-1":"#272625","strip-shade-2":"#302F2E","strip-shade-3":"#343332","strip-shade-4":"#373635","strip-shade-5":"#3A3938","strip-shade-6":"#3D3C3B","strip-shade-7":"#403F3E","strip-shade-8":"#434241","strip-divider":"#4F4E4D","strip-hacks-text":"#8C8C8C","fader-track":"rgba(232,231,230,0.25)","strip-width":"88px","strip-width-master":"112px","fx-card-width":"232px","strip-fold-width":"40px","eq-graph-height":"168px","eq-graph-height-max":"248px","level-steps-height":"96px","level-steps-height-max":"192px","level-steps-curve":"#77B5E2","level-steps-bar":"rgba(119,181,226,0.14)","level-steps-free":"#90A0C1","eq-node-size":"8px","eq-graph-bg":"#1A1918","eq-curve":"#B3C2D2","eq-fill":"#B3C2D2","eq-grid":"#4F4E4D","eq-spectrum":"#90A0C1","eq-band-1":"#9CA536","eq-band-2":"#EB512E","eq-band-3":"#5AC4F7","eq-band-4":"#B566FF","eq-band-5":"#FEAA02","eq-panel-layer":"10","fx-fold-width":"120px","fx-fold-width-slim":"60px","head-margin-compact":"12px","scale-size":"9px","focus-width":"1px","focus-width-strong":"2px","target-min":"44px","target-min-coarse":"44px",hairline:"1px","rule-strong":"2px","trigger-dot":"6px","filter-lowpass":"#6E9CD8","filter-highpass":"#6597BA","filter-bandpass":"#DC746A","curve-stroke":"1.5","trace-stroke":"1.25","grid-stroke":"1","toast-bg":"#403F3E","toast-text":"#E8E7E6","toast-action":"#FFFFFF","toast-font-size":"12px","toast-pad-x":"16px","toast-gap":"8px","toast-radius":"2px","toast-offset":"16px","toast-anchor-gap":"8px","toast-target":"44px","move-size":"32px","move-icon":"16px","move-gap":"4px","move-row-gap":"8px","move-label-width":"64px","on-danger":"#1E1D1C","dialog-scrim":"rgba(0,0,0,0.55)","fill-rack":"#141312","fill-panel":"#2C2B2A","fill-cell":"#383736","fill-radius":"6px","fill-cell-radius":"3px","fill-gutter":"4px","dialog-width":"320px","dialog-pad":"16px","dialog-gap":"12px","dialog-button-gap":"8px","dialog-radius":"2px","dialog-leading":"1.35","module-gap":"8px","control-gap":"4px","header-gap":"12px","head-margin":"32px","name-width":"48px","slider-pitch":"20px","knob-size":"20px","display-height":"96px","button-tracking":".2em","button-pad-y":"12px","fx-name-weight":"700","label-leading":"1.35","motion-press":".1s","control-weight":"400","tab-size":"12px","tab-pad-y":"6px","tab-mark":"2px","select-pad-end":"18px","select-mark":"8px","select-mark-h":"4px","select-mark-inset":"3px","page-head-layer":"20","page-head-bg":"#1A1918","instrument-astrid":"#EB512E","instrument-petra":"#5AC4F7","instrument-olive":"#9CA536","instrument-lucy":"#B566FF","instrument-nyx":"#FEAA02","instrument-calliope":"#FD7CBD","instrument-looper":"#A9AFB4","slider-ramp-1":"#5C5C5C","slider-ramp-2":"#707070","slider-ramp-3":"#868686","slider-ramp-4":"#9C9C9C","slider-ramp-5":"#B3B3B3","slider-ramp-6":"#C9C9C9","slider-ramp-7":"#E0E0E0","instrument-vane":"#8F86F0","instrument-aria":"#FF2A3D","layer-1":"#87A7D0","layer-2":"#BE95BA","layer-3":"#CC9587","layer-4":"#BCA072","page-title-size":"15px","page-title-tracking":".28em","page-sub-size":"14px","page-sub-gap":"8px","page-action-gap":"24px","page-pad-x":"24px","page-pad-x-md":"48px","page-pad-x-xl":"64px","page-pad-y":"32px","page-pad-y-md":"48px","page-head-gap":"32px","page-head-gap-md":"48px","page-body-gap":"16px","page-body-gap-lg":"48px"},component:{synth:{"key-white":"#CFCECD","key-black":"#0F0E0D","key-hint-on-dark":"#E8E7E6","key-on":"#4B91C3","key-held-base":"#FFFFFF","keybed-height":"64px","curve-label-font":"monospace","curve-label-size":"8px","slim-curve-width":"48px"},meaning:{"area-1":"#21201F","area-2":"#242322","area-3":"#272625","area-4":"#2B2A29",intimacy:"#77B5E2",energy:"#CC985C",tension:"#D18075",ambiguity:"#90A0C1",movement:"#BB93C8",highlight:"rgba(119,181,226,0.07)"},situation:{"drawer-bg":"#222120","drawer-width":"600px","map-marker-off":"#6F6E6D","chart-tick-size":"10px","chart-tooltip-size":"11px"},rhythm:{"step-cell-off":"#1E1D1C","step-cell-on":"#4B91C3","step-cell-ink":"#1E1D1C","step-cell-accent":"#E8E7E6","step-cell-size":"14px","step-gap":"2px",playhead:"#77B5E2","track-mute":"#AFAEAD","track-solo":"#77B5E2","velocity-bar":"#77B5E2","velocity-min":"#5A8FB5","velocity-max":"#77B5E2","accent-mark":"#1E1D1C","accent-mark-size":"3px","step-mark-size":"9px","step-mark-inset":"2px","bar-accent":"#E8E7E6","lane-1":"#E8E7E6","lane-2":"#77B5E2","lane-3":"#CC985C","lane-4":"#AFAEAD","sparkle-gap":"6px","morph-max":"40px","morph-min":"24px","morph-readout":"34px","brand-size":"15px","brand-tracking":".28em","brand-weight":"500","brand-sub-size":"14px","brand-sub-gap":"8px"}},runtime:{"surprise-fill":"#4C4B4A","surprise-ink":"#E8E7E6","surprise-on":"#77B5E2","surprise-on-ink":"#1E1D1C","velocity-fill":"#4B91C3"}}},Jr=[{id:"prussian",name:"Prussian",about:"True greys and Prussian blue.",default:!0,swatch:{light:{paper:"#F5F5F5",surf:"#EAEAEA",accent:"#003153"},dark:{paper:"#1E1D1C",surf:"#4C4B4A",accent:"#77B5E2"}}},{id:"graphite",name:"Graphite",about:"Pure mono: only the instruments carry colour.",swatch:{light:{paper:"#F5F5F5",surf:"#EAEAEA",accent:"#2E2E2E"},dark:{paper:"#1D1D1D",surf:"#4B4B4B",accent:"#D9D9D9"}}},{id:"oxide",name:"Oxide",about:"Warm stone grey with a tape-oxide brown accent.",swatch:{light:{paper:"#F7F5F3",surf:"#ECE9E7",accent:"#5E3420"},dark:{paper:"#211C18",surf:"#504A45",accent:"#C9997A"}}},{id:"steel",name:"Steel",about:"Cool charcoal with a steel-blue accent.",swatch:{light:{paper:"#F3F5F8",surf:"#E8EAED",accent:"#2F5878"},dark:{paper:"#181E24",surf:"#454C54",accent:"#8FB4D6"}}},{id:"verdigris",name:"Verdigris",about:"Cool blue-grey like weathered copper, with a deep teal accent.",swatch:{light:{paper:"#F2F6F7",surf:"#E6EBEC",accent:"#0C4C56"},dark:{paper:"#161F21",surf:"#434E4F",accent:"#60B0BE"}}}],Pt=e=>`--${Cu}-${e}`,Gs="data-nc-theme",Qr="nc-ui-theme-change",Pu="(prefers-color-scheme: dark)",Ys=e=>e?.documentElement??null,Ws=e=>e?.defaultView?.matchMedia?.(Pu)??null,Fu=e=>e==="light"||e==="dark"?e:"system";function Nu(e=globalThis.document){return Fu(Ys(e)?.getAttribute(Gs))}function Wa(e=globalThis.document){let t=Nu(e);return t!=="system"?t:Ws(e)?.matches?"dark":"light"}var Zr="data-nc-skin";(Jr.find(e=>e.default)??Jr[0])?.id;function Xs(e,t=globalThis.document){let n=Ys(t);if(!n)return()=>{};let a=()=>`${Wa(t)} ${n.getAttribute(Zr)??""}`,r=a(),i=()=>{let d=a();d!==r&&(r=d,e(Wa(t)))},s=t.defaultView?.MutationObserver,l=s?new s(i):null;l?.observe(n,{attributes:!0,attributeFilter:[Gs,Zr]});let c=Ws(t);return c?.addEventListener?.("change",i),t.addEventListener(Qr,i),()=>{l?.disconnect(),c?.removeEventListener?.("change",i),t.removeEventListener(Qr,i)}}var Xa=Vo["label-on-fill-dark"],ei=Vo["label-on-fill-light"],zu=Je["label-min-contrast"],Du=/^#[0-9a-f]{6}$/i,qu=e=>typeof e=="string"&&Du.test(e),kn=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,"0");function ti(e,t,n){e=(e%360+360)%360,t=Math.max(0,Math.min(1,t)),n=Math.max(0,Math.min(1,n));let a=t*Math.min(n,1-n),r=i=>{let s=(i+e/30)%12;return n-a*Math.max(-1,Math.min(s-3,9-s,1))};return`#${kn(r(0)*255)}${kn(r(8)*255)}${kn(r(4)*255)}`}function Ks(e){let[t,n,a]=[1,3,5].map(d=>parseInt(e.slice(d,d+2),16)/255),r=Math.max(t,n,a),i=Math.min(t,n,a),s=(r+i)/2,l=r-i;if(!l)return{h:0,s:0,l:s};let c=l/(1-Math.abs(2*s-1));return{h:((r===t?60*((n-a)/l%6):r===n?60*((a-t)/l+2):60*((t-n)/l+4))+360)%360,s:c,l:s}}function ni(e){let[t,n,a]=[1,3,5].map(r=>{let i=parseInt(e.slice(r,r+2),16)/255;return i<=.03928?i/12.92:((i+.055)/1.055)**2.4});return .2126*t+.7152*n+.0722*a}function Ka(e,t){let[n,a]=[ni(e),ni(t)].sort((r,i)=>i-r);return(n+.05)/(a+.05)}var qn=e=>Ka(e,Xa)>=Ka(e,ei)?Xa:ei;function Js(e,t,n,a=zu){let r=ti(e,t,n),i=qn(r)===Xa?1:-1;for(let s=0;s<40&&Ka(r,qn(r))<a;s++)n+=i*.01,r=ti(e,t,n);return r}function Bu(e){let{h:t,s:n}=Ks(e),a=Js(t,Math.min(n,Je["surprise-on-max-saturation"]),Je["surprise-on-lightness"]);return{fill:e,ink:qn(e),on:a,onInk:qn(a)}}var ju=(e,t)=>{let n=Math.abs(e-t)%360;return Math.min(n,360-n)};function Ru(e,t=Math.random){let[n,a]=Je["surprise-saturation"],[r,i]=Je["surprise-lightness"],s=Je["surprise-min-hue-gap"],l=qu(e)?Ks(e).h:null,c=t()*360;return l!==null&&ju(c,l)<s&&(c=(l+s+t()*(360-2*s))%360),Js(c,n+t()*(a-n),r+t()*(i-r))}function Ou(e){if(!e)return null;let t=Bu(e);return{[Pt("surprise-fill")]:t.fill,[Pt("surprise-ink")]:t.ink,[Pt("surprise-on")]:t.on,[Pt("surprise-on-ink")]:t.onInk}}var Hu=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,Vu=e=>e<=.0031308?12.92*e:1.055*e**(1/2.4)-.055;function ai(e){let[t,n,a]=[1,3,5].map(l=>Hu(parseInt(e.slice(l,l+2),16)/255)),r=Math.cbrt(.4122214708*t+.5363325363*n+.0514459929*a),i=Math.cbrt(.2119034982*t+.6806995451*n+.1073969566*a),s=Math.cbrt(.0883024619*t+.2817188376*n+.6299787005*a);return[.2104542553*r+.793617785*i-.0040720468*s,1.9779984951*r-2.428592205*i+.4505937099*s,.0259040371*r+.7827717662*i-.808675766*s]}function _u([e,t,n]){let a=(e+.3963377774*t+.2158037573*n)**3,r=(e-.1055613458*t-.0638541728*n)**3,i=(e-.0894841775*t-1.291485548*n)**3;return`#${[4.0767416621*a-3.3077115913*r+.2309699292*i,-1.2684380046*a+2.6097574011*r-.3413193965*i,-.0041960863*a-.7034186147*r+1.707614701*i].map(s=>kn(Vu(Math.max(0,Math.min(1,s)))*255)).join("")}`.toUpperCase()}var Uu=Je["velocity-range"],Qs={min:Dn.rhythm["velocity-min"],max:Dn.rhythm["velocity-max"]},oi=Object.fromEntries(Object.entries(Iu).map(([e,t])=>[e,{min:t.component.rhythm["velocity-min"],max:t.component.rhythm["velocity-max"],ink:t.component.rhythm["step-cell-ink"]}]));function Gu(e,t=Qs){let[n,a]=Uu,r=Number.isFinite(e)?Math.max(n,Math.min(a,e)):n,i=(r-n)/(a-n),s=t.ink??Dn.rhythm["step-cell-ink"];if(i<=0)return{velocity:r,t:0,fill:t.min.toUpperCase(),ink:s};if(i>=1)return{velocity:r,t:1,fill:t.max.toUpperCase(),ink:s};let l=ai(t.min),c=ai(t.max);return{velocity:r,t:i,fill:_u(l.map((d,u)=>d+(c[u]-d)*i)),ink:s}}function ri(e,t=Qs){return{[Pt("velocity-fill")]:Gu(e,t).fill}}var Yu={renames:[{old:"--nc-ui-key-white",new:"--nc-synth-key-white",js_old:"semantic['key-white']",js_new:"component.synth['key-white']"},{old:"--nc-ui-key-black",new:"--nc-synth-key-black",js_old:"semantic['key-black']",js_new:"component.synth['key-black']"},{old:"--nc-ui-key-hint-on-dark",new:"--nc-synth-key-hint-on-dark",js_old:"semantic['key-hint-on-dark']",js_new:"component.synth['key-hint-on-dark']"},{old:"--nc-ui-key-held-base",new:"--nc-synth-key-held-base",js_old:"semantic['key-held-base']",js_new:"component.synth['key-held-base']"},{old:"--nc-ui-keybed-height",new:"--nc-synth-keybed-height",js_old:"semantic['keybed-height']",js_new:"component.synth['keybed-height']"},{old:"--nc-ui-font-curve-label",new:"--nc-synth-curve-label-font",js_old:"semantic['font-curve-label']",js_new:"component.synth['curve-label-font']"},{old:"--nc-ui-curve-label-size",new:"--nc-synth-curve-label-size",js_old:"semantic['curve-label-size']",js_new:"component.synth['curve-label-size']"},{old:"--nc-ui-slim-curve-width",new:"--nc-synth-slim-curve-width",js_old:"semantic['slim-curve-width']",js_new:"component.synth['slim-curve-width']"},{old:"--nc-ui-meaning-area-1",new:"--nc-meaning-area-1",js_old:"semantic['meaning-area-1']",js_new:"component.meaning['area-1']"},{old:"--nc-ui-meaning-area-2",new:"--nc-meaning-area-2",js_old:"semantic['meaning-area-2']",js_new:"component.meaning['area-2']"},{old:"--nc-ui-meaning-area-3",new:"--nc-meaning-area-3",js_old:"semantic['meaning-area-3']",js_new:"component.meaning['area-3']"},{old:"--nc-ui-meaning-area-4",new:"--nc-meaning-area-4",js_old:"semantic['meaning-area-4']",js_new:"component.meaning['area-4']"},{old:"--nc-ui-meaning-intimacy",new:"--nc-meaning-intimacy",js_old:"semantic['meaning-intimacy']",js_new:"component.meaning['intimacy']"},{old:"--nc-ui-meaning-energy",new:"--nc-meaning-energy",js_old:"semantic['meaning-energy']",js_new:"component.meaning['energy']"},{old:"--nc-ui-meaning-tension",new:"--nc-meaning-tension",js_old:"semantic['meaning-tension']",js_new:"component.meaning['tension']"},{old:"--nc-ui-meaning-ambiguity",new:"--nc-meaning-ambiguity",js_old:"semantic['meaning-ambiguity']",js_new:"component.meaning['ambiguity']"},{old:"--nc-ui-meaning-movement",new:"--nc-meaning-movement",js_old:"semantic['meaning-movement']",js_new:"component.meaning['movement']"},{old:"--nc-ui-meaning-highlight",new:"--nc-meaning-highlight",js_old:"semantic['meaning-highlight']",js_new:"component.meaning['highlight']"},{old:"--nc-ui-drawer-bg",new:"--nc-situation-drawer-bg",js_old:"semantic['drawer-bg']",js_new:"component.situation['drawer-bg']"},{old:"--nc-ui-drawer-width",new:"--nc-situation-drawer-width",js_old:"semantic['drawer-width']",js_new:"component.situation['drawer-width']"},{old:"--nc-ui-map-marker-off",new:"--nc-situation-map-marker-off",js_old:"semantic['map-marker-off']",js_new:"component.situation['map-marker-off']"},{old:"--nc-ui-chart-tick-size",new:"--nc-situation-chart-tick-size",js_old:"semantic['chart-tick-size']",js_new:"component.situation['chart-tick-size']"},{old:"--nc-ui-chart-tooltip-size",new:"--nc-situation-chart-tooltip-size",js_old:"semantic['chart-tooltip-size']",js_new:"component.situation['chart-tooltip-size']"}]},Wu={"surface-page":"color",text:"color","text-sub":"color",divider:"color","surface-raised":"color",accent:"color","on-accent":"color",danger:"color","module-bg-adjacent-1":"color","module-bg-adjacent-2":"color","module-bg-adjacent-3":"color","module-bg-adjacent-4":"color","module-bg-stack-1":"color","module-bg-stack-2":"color","module-bg-stack-3":"color","module-bg-stack-4":"color","module-sub-stack-1":"color","module-sub-stack-2":"color","module-sub-stack-3":"color","module-sub-stack-4":"color","module-div-stack-1":"color","module-div-stack-2":"color","module-div-stack-3":"color","module-div-stack-4":"color","module-pad":"length","module-pad-y-desktop":"length","module-pad-x-desktop":"length","module-pad-x-slim":"length","module-slim-column":"length","target-min":"length","target-min-coarse":"length","stack-card-pad-y":"length","font-ui":"family","font-readout":"family","title-size":"length","title-size-slim":"length","title-weight":"other","title-tracking":"other","label-size":"length","label-weight":"other","label-tracking":"other","readout-size":"length","readout-size-small":"length","body-size":"length","slot-font-size":"length","slider-track":"color","slider-progress":"color","slider-thumb":"color","slider-thumb-size":"length","focus-ring":"color","focus-width":"length","focus-width-strong":"length",playhead:"color","playhead-width":"length","playhead-offset":"length",hairline:"length","rule-strong":"length","slot-size":"length","slot-span":"length","slot-block":"length","accent-tint":"color","accent-soft":"color","accent-faint":"color","beat-gap":"length","row-inset":"length","marker-width":"length","slot-radius":"length","slot-gap":"length","slot-filled-bg":"color","slot-active-bg":"color","slot-active-ink":"color","sparkle-size":"length","sparkle-icon-size":"length","label-on-fill-dark":"color","label-on-fill-light":"color","curve-stroke":"length","trace-stroke":"length","grid-stroke":"length","transition-feedback":"duration","motion-fade":"duration","motion-fade-out":"duration","motion-slide":"duration","motion-fade-easing":"other","motion-fade-out-easing":"other","motion-slide-easing":"other","motion-press-easing":"other","motion-thumb":"duration","motion-thumb-easing":"other","motion-meter-rise":"duration","motion-meter-fall":"duration","motion-meter-easing":"other","motion-meter-hold":"duration","meter-fill":"color","meter-peak":"color","meter-hold-mark":"color","meter-clip":"color","meter-track":"color","meter-width":"length","clip-size":"length","fx-level-bar":"length","fx-level-height":"length","fx-level-fold-length":"length","fx-level-in":"color","fx-level-out":"color","fx-level-hot":"color","fader-height":"length","fader-cap-width":"length","fader-cap-height":"length","fader-cap":"color","fader-cap-line":"color","fader-track":"color","strip-width":"length","strip-width-master":"length","scale-size":"length","fx-card-width":"length","fx-fold-width":"length","fx-fold-width-slim":"length","eq-graph-height":"length","eq-graph-height-max":"length","level-steps-height":"length","level-steps-height-max":"length","level-steps-curve":"color","level-steps-bar":"color","level-steps-free":"color","eq-node-size":"length","eq-graph-bg":"color","eq-curve":"color","eq-fill":"color","eq-grid":"color","eq-spectrum":"color","eq-band-1":"color","eq-band-2":"color","eq-band-3":"color","eq-band-4":"color","eq-band-5":"color","eq-panel-layer":"other","strip-fold-width":"length","head-margin-compact":"length","motion-press":"duration","control-weight":"other","tab-size":"length","tab-pad-y":"length","tab-mark":"length","select-pad-end":"length","select-mark":"length","select-mark-h":"length","select-mark-inset":"length","page-head-layer":"other","page-head-bg":"color","instrument-astrid":"color","instrument-petra":"color","instrument-olive":"color","instrument-lucy":"color","instrument-nyx":"color","instrument-calliope":"color","fader-cap-master":"color","strip-hacks-text":"color","strip-alt-bg":"color","strip-shade-1":"color","strip-shade-2":"color","strip-shade-3":"color","strip-shade-4":"color","strip-shade-5":"color","strip-shade-6":"color","strip-shade-7":"color","strip-shade-8":"color","strip-bg":"color","strip-divider":"color","page-title-size":"length","page-title-tracking":"other","page-sub-size":"length","page-sub-gap":"length","page-action-gap":"length","page-pad-x":"length","page-pad-x-md":"length","page-pad-x-xl":"length","page-pad-y":"length","page-pad-y-md":"length","page-head-gap":"length","page-head-gap-md":"length","page-body-gap":"length","page-body-gap-lg":"length","filter-lowpass":"color","filter-highpass":"color","filter-bandpass":"color","toast-bg":"color","toast-text":"color","toast-action":"color","toast-font-size":"length","toast-pad-x":"length","toast-gap":"length","toast-radius":"length","toast-offset":"length","toast-anchor-gap":"length","toast-target":"length","move-size":"length","move-icon":"length","move-gap":"length","move-row-gap":"length","move-label-width":"length","on-danger":"color","dialog-scrim":"color","fill-rack":"color","fill-panel":"color","fill-cell":"color","fill-radius":"length","fill-cell-radius":"length","fill-gutter":"length","dialog-width":"length","dialog-pad":"length","dialog-gap":"length","dialog-button-gap":"length","dialog-radius":"length","dialog-leading":"other","module-gap":"length","control-gap":"length","header-gap":"length","head-margin":"length","name-width":"length","slider-pitch":"length","knob-size":"length","display-height":"length","button-tracking":"other","button-pad-y":"length","fx-name-weight":"other","label-leading":"other"},Xu={"step-cell-off":"color","step-cell-on":"color","step-cell-ink":"color","step-cell-accent":"color","step-cell-size":"length","step-gap":"length",playhead:"color","track-mute":"color","track-solo":"color","velocity-bar":"color","velocity-min":"color","velocity-max":"color","accent-mark":"color","accent-mark-size":"length","step-mark-size":"length","step-mark-inset":"length","bar-accent":"color","lane-1":"color","lane-2":"color","lane-3":"color","lane-4":"color","sparkle-gap":"length","morph-max":"length","morph-min":"length","morph-readout":"length","brand-size":"length","brand-tracking":"other","brand-weight":"other","brand-sub-size":"length","brand-sub-gap":"length"},Ku={"surprise-fill":"color","surprise-ink":"color","surprise-on":"color","surprise-on-ink":"color","velocity-fill":"color"},ta={};for(let[e,t]of Object.entries(Wu))ta[e]={prop:`--nc-ui-${e}`,kind:t,tier:"semantic"};for(let[e,t]of Object.entries(Ku))ta[e]={prop:`--nc-ui-${e}`,kind:t,tier:"runtime"};for(let[e,t]of Object.entries(Xu))ta[`rhythm.${e}`]={prop:`--nc-rhythm-${e}`,kind:t,tier:"rhythm"};new Map(Yu.renames.map(e=>[e.old,e.new]));function Zs(e){let t=ta[e];if(!t)throw new Error(`Unknown token "${e}". Add it to src/alias.js.`);return t}function H(e){return Zs(e).prop}function o(e){return`var(${H(e)})`}function Ju(e,t){if(!(e instanceof Element))return 0;let n=Number.parseFloat(getComputedStyle(e).getPropertyValue(H(t)));return Number.isFinite(n)?n:0}function U(e,t){let n=Zs(t),a=e.ownerDocument??document,r=a.createElement("span");r.dataset.ncLive=t,r.style.position="absolute",r.style.pointerEvents="none";let i=`var(${n.prop})`;n.kind==="family"?r.style.fontFamily=i:n.kind==="length"||n.kind==="other"||n.kind==="duration"?r.style.paddingLeft=i:r.style.color=i,(e instanceof Element?e:a.documentElement).append(r);let s=(a.defaultView??window).getComputedStyle(r),l=n.kind==="family"?s.fontFamily:n.kind==="color"?s.color:s.paddingLeft;return r.remove(),l}function el(e){return e==="hp"?"filter-highpass":e==="bp"?"filter-bandpass":"filter-lowpass"}function Qu(e){let t=e.ownerDocument??document,n=t.createElement("span");n.style.fontFamily=o("font-ui"),n.style.fontSize=o("label-size"),n.style.fontWeight=o("label-weight"),(e instanceof Element?e:t.documentElement).append(n);let a=(t.defaultView??window).getComputedStyle(n).font;return n.remove(),a}var Zu="[data-modulated], [data-modulated] *";function va(e){let t=`${e}.nc-group[data-nc-collapse="phone"]`;return`  ${t} { display: flex; }
  ${t} > .nc-group-toggle { display: grid; }
  ${t} > .nc-group-body { display: flex; }
  ${t}[data-nc-open="false"] > .nc-group-body { display: none; }`}function ii(e){let t=`${e}.nc-stack[data-nc-layout="adjacent"]`;return`  ${t} {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, calc(${o("module-slim-column")} * 2)), 1fr));
    align-items: start;
  }
  ${t} > .nc-module { border-inline-end: ${o("hairline")} solid ${o("divider")}; }
  /* Two rows tall as well, so the modules after it fill the column beside it before a new row starts. */
  ${t} > .nc-module[data-nc-lead]:not([data-nc-slim]) { grid-column: span 2; grid-row: span 2; }`}function wa(e){return`  background-image: conic-gradient(from -45deg at 50% 100%, ${o(e)} 90deg, transparent 0);`}function ep(){let e=a=>`
    .nc-module[data-nc-place="stack"][data-nc-shade="${a}"],
    .nc-ui-fx[data-nc-depth="${a}"] {
      background: ${o(`module-bg-stack-${a}`)};
      ${H("text-sub")}: ${o(`module-sub-stack-${a}`)};
      ${H("divider")}: ${o(`module-div-stack-${a}`)};
      ${H("slider-track")}: ${o(`module-div-stack-${a}`)};
    }`,t=a=>`.nc-module[data-nc-place="adjacent"][data-nc-shade="${a}"] { background: ${o(`module-bg-adjacent-${a}`)}; }`,n=a=>a<4?`.nc-module[data-nc-shade="${a}"] .nc-section[data-nc-inset="true"] { background: ${o(`module-bg-adjacent-${a+1}`)}; }`:`.nc-module[data-nc-shade="${a}"] .nc-section[data-nc-inset="true"] {
      background: ${o("module-bg-stack-1")};
      ${H("text-sub")}: ${o("module-sub-stack-1")};
      ${H("divider")}: ${o("module-div-stack-1")};
    }`;return`
*, *::before, *::after { box-sizing: border-box; }
html, body {
  margin: 0;
  background: ${o("surface-page")};
  color: ${o("text")};
  font-family: ${o("font-ui")};
  font-size: ${o("body-size")};
  font-weight: ${o("title-weight")};
  line-height: ${o("label-leading")};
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
  padding: ${o("page-pad-y")} ${o("page-pad-x")};
}
.nc-page-hd {
  display: flex;
  flex-direction: column;
  gap: ${o("page-action-gap")};
  min-width: 0;
  padding-bottom: ${o("page-head-gap")};
  border-bottom: ${o("hairline")} solid ${o("divider")};
  position: relative;
  /* Its own layer above the page body: the band sits behind the header's content, and a menu that opens from the
     header (Bass's and Rhythm's phone menu) draws over the modules, not under them. */
  z-index: ${o("page-head-layer")};
}
/* The title band (Peter): page-head-bg from the top of the page down to the header's divider, edge to edge. It
   reaches into the page's padding, so it never widens the page; the divider keeps its inset. */
.nc-page-hd::before {
  content: "";
  position: absolute;
  z-index: -1;
  top: calc(${o("page-pad-y")} * -1);
  bottom: 0;
  left: calc(${o("page-pad-x")} * -1);
  right: calc(${o("page-pad-x")} * -1);
  background: ${o("page-head-bg")};
  pointer-events: none;
}
.nc-page-body { min-width: 0; padding-top: ${o("page-body-gap")}; }
/* Page title (ASTRID: "ASTRID / SYNTH / 01"), the line under it, and the header's text actions (Save, Load, Panic). */
.nc-page-title {
  margin: 0;
  font-size: ${o("page-title-size")};
  font-weight: ${o("label-weight")};
  letter-spacing: ${o("page-title-tracking")};
  text-transform: uppercase;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.nc-page-sub { margin: ${o("page-sub-gap")} 0 0; font-size: ${o("page-sub-size")}; color: ${o("text-sub")}; }
.nc-page-title .nc-page-sep { color: ${o("text-sub")}; }
.nc-page-actions { display: flex; flex-wrap: wrap; align-items: flex-end; gap: ${o("control-gap")} ${o("page-action-gap")}; min-width: 0; }
.nc-page-action {
  border: 0;
  border-bottom: ${o("hairline")} solid transparent;
  background: transparent;
  padding: 0 0 ${o("control-gap")};
  color: ${o("text-sub")};
  font-size: ${o("label-size")};
  font-weight: ${o("control-weight")};
  letter-spacing: ${o("label-tracking")};
  text-transform: uppercase;
  cursor: pointer;
  transition-property: color, border-color;
  transition-duration: ${o("transition-feedback")};
}
.nc-page-action:hover { color: ${o("text")}; border-bottom-color: ${o("text")}; }
.nc-page-action:focus-visible { outline: ${o("focus-width")} solid ${o("focus-ring")}; outline-offset: ${o("control-gap")}; }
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
    min-width: ${o("target-min")};
    min-height: ${o("target-min")};
    /* The bars' right edge on the page gutter, as the text actions' last word. */
    margin-inline-end: calc((${o("target-min")} - ${o("target-min")} / 2.75) / -2);
    padding: 0;
    border: 0;
    background: transparent;
    color: ${o("text")};
    cursor: pointer;
  }
  .nc-page-menu-btn > svg { width: calc(${o("target-min")} / 2.75); height: calc(${o("target-min")} / 2.75); fill: currentColor; }
  .nc-page-menu-btn:focus-visible { outline: ${o("focus-width")} solid ${o("focus-ring")}; outline-offset: calc(${o("focus-width")} * -1); }
  .nc-page-menu[data-nc-open] {
    position: absolute;
    top: calc(100% + ${o("hairline")});
    left: 0;
    right: 0;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    padding-block: ${o("control-gap")};
    background: ${o("surface-page")};
    color: ${o("text")};
    border-bottom: ${o("hairline")} solid ${o("divider")};
  }
  /* Under a kit header: edge to edge, the items on the page gutter. */
  .nc-page-hd .nc-page-menu[data-nc-open] {
    left: calc(${o("page-pad-x")} * -1);
    right: calc(${o("page-pad-x")} * -1);
    padding-inline: ${o("page-pad-x")};
  }
  .nc-page-menu[data-nc-open] button {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    width: 100%;
    min-height: ${o("target-min")};
    margin: 0;
    padding: 0;
    border: 0;
    text-align: left;
    color: ${o("text")};
  }
  .nc-page-menu[data-nc-open] button:focus-visible { outline-offset: calc(${o("focus-width")} * -1); }
  .nc-page-menu[data-nc-open] > .nc-field { width: auto !important; padding-block: ${o("control-gap")}; }
  /* The header with a menu keeps one row on a phone: the title at the left (cut only if it must be), the kept
     actions and the ☰ at the right. */
  .nc-page-hd:has(.nc-page-menu-btn) { flex-direction: row; align-items: center; justify-content: space-between; gap: ${o("header-gap")}; }
  .nc-page-hd:has(.nc-page-menu-btn) > :first-child { min-width: 0; }
  .nc-page-actions:has(> .nc-page-menu-btn) { flex: none; flex-wrap: nowrap; align-items: center; }
}
@media (min-width: 768px) and (max-width: 768px) {
  .nc-page-hd .nc-page-menu[data-nc-open] {
    left: calc(${o("page-pad-x-md")} * -1);
    right: calc(${o("page-pad-x-md")} * -1);
    padding-inline: ${o("page-pad-x-md")};
  }
}
.nc-module {
  background: ${o("module-bg-adjacent-1")};
  color: ${o("text")};
  padding: ${o("module-pad")};
  border: 0;
  border-bottom: ${o("hairline")} solid ${o("divider")};
  border-radius: 0;
  min-width: 0;
  position: relative;
  font-family: ${o("font-ui")};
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
  gap: ${o("header-gap")};
  min-width: 0;
}
.nc-module[data-nc-open="true"] .nc-module-hd { margin-bottom: ${o("head-margin")}; }
/* A compact header (defineModule compact): the title at the slim size and the index on one slim line, a small gap
   under it. For a module that sits over others (the Studio's Mix). */
.nc-module[data-nc-compact] .nc-title { font-size: ${o("title-size-slim")}; }
.nc-module[data-nc-compact][data-nc-open="true"] .nc-module-hd { margin-bottom: ${o("head-margin-compact")}; }
.nc-module[data-nc-compact]:not([data-nc-slim]) { padding-top: ${o("module-gap")}; }
.nc-module[data-nc-compact][data-nc-slim] { padding-block: ${o("module-gap")}; }
.nc-title {
  margin: 0;
  min-width: 0;
  font-size: ${o("title-size")};
  font-weight: ${o("title-weight")};
  letter-spacing: ${o("title-tracking")};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.nc-module[data-nc-slim] .nc-title { font-size: ${o("title-size-slim")}; }
.nc-module-end { display: flex; align-items: baseline; gap: ${o("header-gap")}; flex: none; }
.nc-index {
  font-family: ${o("font-readout")};
  font-size: ${o("readout-size-small")};
  color: ${o("text-sub")};
}
.nc-hide, .nc-slim {
  padding: 0 ${o("control-gap")};
  border: 0;
  background: transparent;
  color: ${o("text-sub")};
  font-family: ${o("font-readout")};
  font-size: ${o("body-size")};
  line-height: ${o("label-leading")};
  cursor: pointer;
  transition: none;
}
.nc-slim {
  display: flex;
  align-items: center;
  gap: ${o("module-gap")};
  flex: 1;
  min-width: 0;
  margin-top: ${o("module-gap")};
  text-align: left;
}
.nc-hide:hover, .nc-slim:hover { color: ${o("text")}; }
.nc-hide:focus-visible, .nc-slim:focus-visible {
  outline: ${o("focus-width")} solid ${o("focus-ring")};
  outline-offset: ${o("control-gap")};
}
.nc-slim-lines {
  font-family: ${o("font-readout")};
  font-size: ${o("readout-size-small")};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.nc-module-body {
  display: flex;
  flex-direction: column;
  gap: ${o("module-pad")};
  min-width: 0;
  transition: none;
}
.nc-section { display: flex; flex-direction: column; gap: ${o("module-gap")}; min-width: 0; }
.nc-row, .nc-field, .nc-controls, .nc-slot-row {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: ${o("module-gap")};
  min-width: 0;
}
.nc-label {
  flex: 0 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: ${o("label-size")};
  font-weight: ${o("label-weight")};
  letter-spacing: ${o("label-tracking")};
  text-transform: uppercase;
  color: ${o("text-sub")};
}
.nc-readout, .nc-mono {
  font-family: ${o("font-readout")};
  font-variant-numeric: tabular-nums;
  font-size: ${o("readout-size")};
  color: ${o("text")};
  white-space: nowrap;
}
/* One label column (the lane-name width), so the sliders in a module start together, as in ASTRID. A label is never
   cut below that column (TEMPO, SWING and DECAY stay whole), but longer text gives way on one line with an ellipsis
   instead of widening the page; the full text stays in the DOM, so the accessible name is never cut. */
.nc-field .nc-label { flex: 0 1 auto; min-width: min(${o("name-width")}, 100%); }
/* A value never gives way to its label: it keeps its width (flex: none), so a long label is cut first and 0.3 stays
   0.3. Only a value that is itself longer than the row beside a name-width label is cut, with an ellipsis. The control
   beside it (range, knob, canvas, select) keeps its size. */
.nc-field .nc-readout {
  flex: none;
  min-width: 0;
  max-width: calc(100% - ${o("name-width")} - ${o("module-gap")});
  overflow: hidden;
  text-overflow: ellipsis;
}
.nc-field .nc-range, .nc-field .nc-canvas { flex: 1 1 0; min-width: 0; }
/* A display beside a label keeps the width it has next to a column-wide label: a long label is cut, not the display. */
.nc-field > .nc-label + .nc-canvas { min-width: calc(100% - ${o("name-width")} - ${o("module-gap")}); }
/* ASTRID slider rows: label and value on one baseline, the slider full width under them. */
.nc-field[data-nc-slider] {
  display: grid;
  grid-template-columns: minmax(min(${o("name-width")}, 100%), 1fr) auto;
  grid-template-areas: "label value" "range range";
  align-items: baseline;
  column-gap: ${o("module-gap")};
  row-gap: ${o("control-gap")};
  padding-bottom: ${o("module-gap")};
}
.nc-field[data-nc-slider] .nc-label { grid-area: label; min-width: 0; }
/* In the slider grid the value column is auto (sized to the value), so the flex-row cap does not apply. */
.nc-field[data-nc-slider] .nc-readout { grid-area: value; max-width: none; text-align: right; }
.nc-field[data-nc-slider] .nc-range { grid-area: range; width: 100%; margin: 0; }
/* Tap tempo: a small outlined button on the label line, between the label and the value. */
.nc-field[data-nc-slider]:has(> .nc-tap) {
  grid-template-columns: minmax(min(${o("name-width")}, 100%), 1fr) auto auto;
  grid-template-areas: "label tap value" "range range range";
}
.nc-tap {
  grid-area: tap;
  position: relative;
  align-self: center;
  padding: 0 ${o("control-gap")};
  border: ${o("hairline")} solid ${o("divider")};
  border-radius: ${o("slot-radius")};
  background: transparent;
  color: ${o("text-sub")};
  font-family: ${o("font-ui")};
  font-size: ${o("label-size")};
  font-weight: ${o("label-weight")};
  letter-spacing: ${o("label-tracking")};
  line-height: ${o("label-leading")};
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
  bottom: calc(-1 * ${o("control-gap")});
  width: max(100%, ${o("target-min")});
  height: max(100%, ${o("target-min")});
  transform: translateX(-50%);
}
/* The chip's ::before is already its touch box and stops at the slider; a hit pad on top of it covered the top
   half of the tempo slider, so a drag there tapped instead (Rhythm #40). */
.nc-tap > .nc-hit { display: none; }
.nc-tap:hover { border-color: ${o("text-sub")}; color: ${o("text")}; }
.nc-tap:active { background: ${o("text")}; border-color: ${o("text")}; color: ${o("surface-page")}; }
.nc-tap:focus-visible { outline: ${o("focus-width")} solid ${o("focus-ring")}; outline-offset: ${o("hairline")}; }
/* ASTRID row spacing: a 48 px row every 72 px (measured on ASTRID's VCA at 1280 and 390). */
/* A flat phone-only group's sliders count as the section's own (group.js, collapse: "phone"). */
.nc-section:is(:has(> .nc-field[data-nc-slider]), :has(> .nc-group[data-nc-collapse="phone"] > .nc-group-body > .nc-field[data-nc-slider])) { row-gap: ${o("module-pad")}; }
.nc-section[data-nc-inset="true"] {
  margin-inline: calc(${o("module-pad")} * -1);
  margin-bottom: calc(${o("module-pad")} * -1);
  padding: ${o("module-pad")};
}
.nc-range {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: ${o("slider-pitch")};
  background: transparent;
  cursor: pointer;
  transition: none;
  accent-color: ${o("accent")};
}
/* Dimming is by colour, never opacity (plan 5.1): a disabled or bypassed control's label, value, track and thumb go
   to text-sub at full strength, so every pair keeps its contrast (Lucy's panel fix: 38 of 38 pairs pass). */
.nc-range:disabled { cursor: not-allowed; accent-color: ${o("text-sub")}; }
.nc-range:disabled::-webkit-slider-thumb { background: ${o("text-sub")}; }
.nc-range:disabled::-moz-range-thumb { background: ${o("text-sub")}; }
.nc-range:disabled::-moz-range-progress { background: ${o("text-sub")}; }
[data-nc-dim="true"] .nc-label, [data-nc-dim="true"] .nc-readout, [data-nc-dim="true"] .nc-ui-fx-name, [data-nc-dim="true"] .nc-ui-fx-fold-name,
[data-nc-dim="true"] .nc-select { color: ${o("text-sub")}; }
[data-nc-dim="true"] .nc-range { accent-color: ${o("text-sub")}; }
[data-nc-dim="true"] .nc-range::-webkit-slider-thumb { background: ${o("text-sub")}; }
[data-nc-dim="true"] .nc-range::-moz-range-thumb { background: ${o("text-sub")}; }
[data-nc-dim="true"] .nc-range::-moz-range-progress { background: ${o("text-sub")}; }
.nc-range::-webkit-slider-runnable-track {
  height: ${o("hairline")};
  background: ${o("slider-track")};
  transition: none;
}
.nc-range::-moz-range-track {
  height: ${o("hairline")};
  background: ${o("slider-track")};
  transition: none;
}
.nc-range::-moz-range-progress {
  height: ${o("hairline")};
  background: ${o("slider-progress")};
  transition: none;
}
.nc-range::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: ${o("slider-thumb-size")};
  height: ${o("slider-thumb-size")};
  margin-top: calc(${o("slider-thumb-size")} / -2);
  border: 0;
  border-radius: 50%;
  background: ${o("slider-thumb")};
  transition: none;
}
.nc-range::-moz-range-thumb {
  width: ${o("slider-thumb-size")};
  height: ${o("slider-thumb-size")};
  border: 0;
  border-radius: 50%;
  background: ${o("slider-thumb")};
  transition: none;
}
${Zu} { transition: none; }
.nc-range:focus-visible { outline: ${o("focus-width")} solid ${o("focus-ring")}; outline-offset: ${o("control-gap")}; }
.nc-btn {
  width: 100%;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  border: ${o("hairline")} solid ${o("text")};
  background: transparent;
  color: ${o("text")};
  min-height: ${o("target-min")};
  padding: ${o("button-pad-y")} 0;
  font-size: ${o("readout-size")};
  letter-spacing: ${o("button-tracking")};
  text-transform: uppercase;
  cursor: pointer;
  transition-property: color, background-color, border-color, transform;
  transition-duration: ${o("transition-feedback")};
}
.nc-btn:hover { background: ${o("surface-raised")}; }
.nc-btn:active { transform: scale(0.985); }
.nc-btn[data-on="true"] {
  background: ${o("accent")};
  border-color: ${o("accent")};
  color: ${o("on-accent")};
}
.nc-btn:focus-visible {
  outline: ${o("focus-width-strong")} solid ${o("focus-ring")};
  outline-offset: ${o("control-gap")};
}
.nc-btn:disabled { color: ${o("text-sub")}; border-color: ${o("divider")}; cursor: not-allowed; }
.nc-toggle {
  border: 0;
  border-bottom: ${o("hairline")} solid transparent;
  background: transparent;
  color: ${o("text-sub")};
  font-size: ${o("label-size")};
  font-weight: ${o("control-weight")};
  letter-spacing: ${o("label-tracking")};
  text-transform: uppercase;
  padding: 0 0 ${o("control-gap")};
  cursor: pointer;
  align-self: flex-start;
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition-property: color, border-color;
  transition-duration: ${o("transition-feedback")};
}
.nc-toggle:hover, .nc-toggle[aria-pressed="true"] { color: ${o("text")}; }
.nc-toggle:hover { border-bottom-color: ${o("text")}; }
.nc-toggle[aria-pressed="true"] { border-bottom-color: ${o("accent")}; }
.nc-toggle[data-nc-role="mute"][aria-pressed="true"] { color: ${o("rhythm.track-mute")}; }
.nc-toggle[data-nc-role="solo"][aria-pressed="true"] {
  color: ${o("rhythm.track-solo")};
  border-bottom-color: ${o("rhythm.track-solo")};
}
.nc-toggle:focus-visible {
  outline: ${o("focus-width")} solid ${o("focus-ring")};
  outline-offset: ${o("control-gap")};
}
/* Underline tabs (ASTRID .nc-seg): words on a hairline, the chosen one in text with a tab-mark accent bar on the
   line. Radio semantics stay (role="radio", aria-checked). */
.nc-seg {
  display: flex;
  border-bottom: ${o("hairline")} solid ${o("divider")};
  margin-bottom: ${o("module-gap")};
  min-width: 0;
}
.nc-seg > button {
  flex: 1 1 0;
  position: relative;
  min-width: 0;
  padding: ${o("tab-pad-y")} 0;
  border: 0;
  background: transparent;
  color: ${o("text-sub")};
  font-size: ${o("tab-size")};
  font-weight: ${o("control-weight")};
  white-space: nowrap;
  cursor: pointer;
  transition-property: color;
  transition-duration: ${o("transition-feedback")};
}
.nc-seg:has(> button:nth-child(4)) > button { font-size: ${o("label-size")}; padding-inline: ${o("control-gap")}; }
.nc-seg > button:hover { color: ${o("text")}; }
.nc-seg > button[aria-checked="true"] { color: ${o("text")}; }
.nc-seg > button[aria-checked="true"]::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: calc(${o("hairline")} * -1);
  height: ${o("tab-mark")};
  background: ${o("accent")};
}
.nc-seg > button:focus-visible {
  outline: ${o("focus-width")} solid ${o("focus-ring")};
  outline-offset: calc(${o("focus-width")} * -1);
}
.nc-select {
  flex: 1 1 auto;
  min-width: 0;
  appearance: none;
  background: transparent;
  border: 0;
  border-bottom: ${o("hairline")} solid ${o("divider")};
  border-radius: 0;
  color: ${o("text")};
  font-size: ${o("body-size")};
  padding: ${o("control-gap")} ${o("select-pad-end")} ${o("control-gap")} 0;
  cursor: pointer;
  transition: none;
}
.nc-select:hover:not(:disabled) { border-bottom-color: ${o("text-sub")}; }
.nc-select:focus-visible { outline: none; border-bottom-color: ${o("accent")}; }
/* The ▾ (Peter, 2026-11-23: "1/8" and "50%" didn't look like dropdowns; 2026-11-24: ASTRID's ▾, 8×4 px, 3 px in, on
   every instrument). A small solid
   triangle at the select's end, inside its end padding, so the words keep their room: quiet (text-sub), the text
   colour on hover and focus, the divider grey when the select is off. Drawn as a background (a <select> has no
   ::after), so it is the same on every platform and font. .nc-dd puts the same ▾ on an app's own select. */
:is(.nc-select, .nc-dd) {
${wa("text-sub")}
  background-size: ${o("select-mark")} ${o("select-mark-h")};
  background-position: right ${o("select-mark-inset")} top 55%;
  background-repeat: no-repeat;
  background-origin: border-box;
}
.nc-dd { appearance: none; }
:is(.nc-select, .nc-dd):is(:hover, :focus):not(:disabled) {
${wa("text")}
}
:is(.nc-select, .nc-dd):disabled {
${wa("divider")}
}
/* Slots on one line, Morph under them as a slider row (label and value, then the slider). */
.nc-slot-row { flex-direction: column; align-items: stretch; gap: ${o("module-gap")}; }
.nc-slot-line { display: flex; flex-wrap: nowrap; align-items: center; gap: ${o("slot-gap")}; min-width: 0; }
.nc-morph-field { padding-bottom: 0; }
.nc-snap-row {
  display: flex;
  flex-wrap: nowrap;
  gap: ${o("slot-gap")};
  min-width: 0;
  flex: 1 1 auto;
}
.nc-snap-wrap {
  position: relative;
  flex: 1 1 ${o("slot-size")};
  width: ${o("slot-size")};
  max-width: ${o("slot-size")};
  min-width: 0;
  height: ${o("slot-size")};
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
  border: ${o("hairline")} solid ${o("divider")};
  border-radius: ${o("slot-radius")};
  background: transparent;
  color: ${o("text-sub")};
  font-family: ${o("font-readout")};
  font-size: ${o("slot-font-size")};
  line-height: ${o("label-leading")};
  padding: 0;
  cursor: pointer;
  transition: none;
}
.nc-snap:hover { border-color: ${o("text-sub")}; }
/* Has saved content: an ink outline and ink digit, as in Bass (no grey fill). Empty: hairline, sub ink. */
.nc-snap[data-filled="true"] {
  border-color: ${o("text-sub")};
  color: ${o("text")};
}
/* Active (Bass): the accent outline, ink and underline, in every theme and surprise palette. */
.nc-snap[data-active="true"] {
  background: transparent;
  border-color: ${o("accent")};
  color: ${o("accent")};
  box-shadow: inset 0 calc(-1 * ${o("focus-width")} * 2) 0 ${o("accent")};
}
/* Queued for the end of the bar (Bass): a faint accent underline and outline that go full accent on each beat
   (audio-driven, from the playhead), steady under reduced motion. A second tap switches now. */
.nc-snap[data-queued="true"] {
  color: ${o("accent")};
  outline: ${o("focus-width")} solid ${o("accent-faint")};
  outline-offset: ${o("hairline")};
  box-shadow: inset 0 calc(-1 * ${o("focus-width")} * 2) 0 ${o("accent-faint")};
}
.nc-snap[data-queued="true"][data-pulse="true"] {
  outline-color: ${o("accent")};
  background: ${o("accent-soft")};
  box-shadow: inset 0 calc(-1 * ${o("focus-width")} * 2) 0 ${o("accent")};
}
/* Edited since it was stored or recalled: a small dot in the corner, in the slot's ink. */
.nc-snap[data-edited="true"] { position: relative; }
.nc-snap[data-edited="true"]::after {
  content: "";
  position: absolute;
  top: ${o("control-gap")};
  right: ${o("control-gap")};
  width: ${o("control-gap")};
  height: ${o("control-gap")};
  border-radius: 50%;
  background: currentColor;
}
.nc-snap:focus-visible {
  outline: ${o("focus-width")} solid ${o("focus-ring")};
  outline-offset: ${o("hairline")};
}
.nc-sparkle {
  position: relative;
  flex: 0 0 ${o("sparkle-size")};
  width: ${o("sparkle-size")};
  height: ${o("sparkle-size")};
  margin-inline: ${o("rhythm.sparkle-gap")};
  padding: 0;
  border: 0;
  background: transparent;
  color: ${o("text-sub")};
  display: grid;
  place-items: center;
  cursor: pointer;
  transition-property: color;
  transition-duration: ${o("transition-feedback")};
}
.nc-play-row {
  display: flex;
  align-items: stretch;
  gap: ${o("rhythm.sparkle-gap")};
}
.nc-play-row > .nc-btn { flex: 1 1 auto; width: auto; }
.nc-sparkle-btn {
  flex: 0 0 ${o("target-min")};
  width: ${o("target-min")};
  min-height: ${o("target-min")};
  padding: 0;
  border: ${o("hairline")} solid ${o("divider")};
  background: ${o("surprise-fill")};
  color: ${o("surprise-ink")};
  display: grid;
  place-items: center;
  cursor: pointer;
  transition-property: color, background-color, transform;
  transition-duration: ${o("transition-feedback")};
}
.nc-sparkle-btn svg { width: calc(${o("target-min")} / 2); height: calc(${o("target-min")} / 2); display: block; }
.nc-sparkle-btn:hover { background: ${o("surface-raised")}; }
.nc-sparkle-btn:active { transform: scale(0.985); }
.nc-sparkle-btn:focus-visible {
  outline: ${o("focus-width")} solid ${o("focus-ring")};
  outline-offset: ${o("hairline")};
}
.nc-sparkle svg { width: ${o("sparkle-icon-size")}; height: ${o("sparkle-icon-size")}; display: block; }
.nc-sparkle:hover { color: ${o("text")}; }
.nc-sparkle:focus-visible {
  outline: ${o("focus-width")} solid ${o("focus-ring")};
  outline-offset: ${o("hairline")};
}
.nc-module-hd:has(> .nc-snap-msg:not(:empty)) { flex-wrap: wrap; row-gap: 0; }
.nc-snap-msg:not(:empty) { order: 1; flex-basis: 100%; }
.nc-snap-msg {
  flex: 1 1 auto;
  min-width: 0;
  text-align: left;
  font-family: ${o("font-readout")};
  font-size: ${o("readout-size-small")};
  color: ${o("text-sub")};
  white-space: normal;
  overflow: hidden;
  transition: none;
}
.nc-module[data-nc-slim] {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: ${o("header-gap")};
}
.nc-module[data-nc-slim] .nc-module-hd { display: contents; }
.nc-module[data-nc-slim] .nc-title { order: 0; }
.nc-module[data-nc-slim] .nc-snap-msg { order: 1; }
.nc-module[data-nc-slim] .nc-slim { order: 2; margin-top: 0; }
.nc-module[data-nc-slim] .nc-module-end { order: 3; }
.nc-steps {
  display: flex;
  flex-wrap: nowrap;
  gap: ${o("rhythm.step-gap")};
  min-width: 0;
  flex: 1 1 auto;
}
.nc-name {
  flex: 0 1 ${o("name-width")};
  width: ${o("name-width")};
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: ${o("font-readout")};
  font-size: ${o("readout-size-small")};
  border: 0;
  background: transparent;
  padding: 0;
  text-align: left;
  cursor: pointer;
  user-select: none;
  -webkit-user-select: none;
}
.nc-name:focus-visible {
  outline: ${o("focus-width")} solid ${o("focus-ring")};
  outline-offset: ${o("hairline")};
}
/* Beats read at a glance: every 4 steps the gap widens from step-gap to beat-gap (one beat = one pad row on phones). */
/* Counted among the cells only ("of .nc-step-wrap"): the lane's end handle sits between cells when the lane is short,
   and must not push a beat gap onto the wrong cell. */
.nc-steps > .nc-step-wrap:nth-child(4n + 1 of .nc-step-wrap):not(:first-child) {
  margin-inline-start: calc(${o("beat-gap")} - ${o("rhythm.step-gap")});
}
/* Every lane row bleeds a little into the module padding, so the selected one can be tinted edge to edge (M, S,
   name, steps, menu) with its marker clear of the M button, without moving anything when the selection changes. */
.nc-row[data-nc-row] {
  margin-inline: calc(-1 * ${o("row-inset")});
  padding-inline: ${o("row-inset")};
}
/* The selected lane is lit, not just underlined: the whole row tinted, with a solid accent bar at its start. */
.nc-row[data-selected="true"] {
  background: ${o("accent-tint")};
  box-shadow: inset ${o("marker-width")} 0 0 ${o("accent")};
}
/* Also selected (multi-select): the same tint, no marker; the name underlined. */
.nc-row[data-picked="true"] { background: ${o("accent-tint")}; }
.nc-row[data-picked="true"] .nc-name,
.nc-row[data-selected="true"] .nc-name {
  color: ${o("text")};
  text-decoration: underline;
  text-decoration-color: ${o("accent")};
  text-decoration-thickness: ${o("hairline")};
  text-underline-offset: ${o("control-gap")};
}
/* On the tint, off steps and unlit M/S are paper squares (step-cell-off), as in the mockup, so their outlines stay
   crisp instead of melting into the tint. */
.nc-row[data-selected="true"] .nc-step:not([aria-pressed="true"]):not([data-accent="true"]):not([data-out="true"]),
.nc-row[data-selected="true"] .nc-ms:not([aria-pressed="true"]),
.nc-row[data-picked="true"] .nc-step:not([aria-pressed="true"]):not([data-accent="true"]):not([data-out="true"]),
.nc-row[data-picked="true"] .nc-ms:not([aria-pressed="true"]) { background: ${o("rhythm.step-cell-off")}; }
/* Moves (renderMoves): a label column, then quiet square icon buttons that darken on hover (Bass's look). */
.nc-moves { display: flex; flex-direction: column; gap: ${o("move-row-gap")}; margin-top: ${o("page-body-gap")}; }
.nc-moves-row { display: flex; align-items: center; gap: ${o("module-gap")}; }
.nc-moves-label {
  flex: none;
  width: ${o("move-label-width")};
  font-size: ${o("label-size")};
  font-weight: ${o("label-weight")};
  letter-spacing: ${o("label-tracking")};
  text-transform: uppercase;
  color: ${o("text-sub")};
}
.nc-moves-btns { display: flex; flex-wrap: wrap; gap: ${o("move-gap")}; min-width: 0; }
.nc-moves-btn {
  display: grid;
  place-items: center;
  width: ${o("move-size")};
  height: ${o("move-size")};
  padding: 0;
  border: ${o("hairline")} solid ${o("divider")};
  border-radius: ${o("slot-radius")};
  background: transparent;
  color: ${o("text-sub")};
  cursor: pointer;
}
.nc-moves-icon { width: ${o("move-icon")}; height: ${o("move-icon")}; }
.nc-moves-btn:hover:not(:disabled) { color: ${o("text")}; border-color: ${o("text-sub")}; }
.nc-moves-btn:focus-visible { outline: ${o("focus-width")} solid ${o("focus-ring")}; outline-offset: ${o("hairline")}; }
.nc-moves-btn:disabled { color: ${o("divider")}; cursor: default; }
@media (pointer: coarse) {
  .nc-moves-btn { width: ${o("target-min")}; height: ${o("target-min")}; }
}
/* Muted, or silenced by another lane's solo: the lane's steps dim by colour, not just its button. On steps fill with
   text-sub (the velocity shade is set aside while silent), off steps keep only a divider outline. */
.nc-row[data-silent="true"] .nc-step { border-color: ${o("divider")}; }
.nc-row[data-silent="true"] .nc-step[aria-pressed="true"] { background: ${o("text-sub")}; border-color: ${o("text-sub")}; }
.nc-name[data-nc-lane="1"] { color: ${o("rhythm.lane-1")}; }
.nc-name[data-nc-lane="2"] { color: ${o("rhythm.lane-2")}; }
.nc-name[data-nc-lane="3"] { color: ${o("rhythm.lane-3")}; }
.nc-name[data-nc-lane="4"] { color: ${o("rhythm.lane-4")}; }
.nc-ms-wrap {
  position: relative;
  flex: 0 0 ${o("slider-pitch")};
  height: ${o("slider-pitch")};
}
.nc-ms {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  padding: 0;
  border: ${o("hairline")} solid ${o("divider")};
  border-radius: ${o("slot-radius")};
  background: transparent;
  color: ${o("text-sub")};
  font-size: ${o("label-size")};
  font-weight: ${o("label-weight")};
  cursor: pointer;
  transition: none;
}
.nc-ms:hover { color: ${o("text")}; }
.nc-ms[data-nc-ms="mute"][aria-pressed="true"] {
  background: ${o("rhythm.track-mute")};
  border-color: ${o("rhythm.track-mute")};
  color: ${o("surface-page")};
}
.nc-ms[data-nc-ms="solo"][aria-pressed="true"] {
  background: ${o("rhythm.track-solo")};
  border-color: ${o("rhythm.track-solo")};
  color: ${o("surface-page")};
}
.nc-ms:focus-visible {
  outline: ${o("focus-width")} solid ${o("focus-ring")};
  outline-offset: ${o("hairline")};
}
.nc-step-wrap {
  position: relative;
  flex: 1 1 ${o("rhythm.step-cell-size")};
  min-width: 0;
  aspect-ratio: 1;
  max-height: ${o("slider-pitch")};
}
.nc-step {
  position: absolute;
  inset: 0;
  overflow: hidden;
  width: 100%;
  height: 100%;
  border: ${o("hairline")} solid ${o("text-sub")};
  border-radius: ${o("slot-radius")};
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
  background: ${o("velocity-fill")};
  border-color: ${o("velocity-fill")};
  color: ${o("rhythm.step-cell-ink")};
}
.nc-step[aria-pressed="true"][data-accent="true"] {
  box-shadow: inset 0 calc(-1 * ${o("rhythm.accent-mark-size")}) 0 0 ${o("rhythm.accent-mark")};
}
/* The playing step, Bass's method: an accent ring outside the step, one hairline clear of it, so it reads the same on an
   empty step or a filled one at any velocity, and every lane's ring at the playhead forms one column. It lifts
   above its neighbours (the ring is wider than step-gap). No transition: it follows the audio clock, step by step. */
.nc-step[data-playhead="true"] {
  z-index: 1;
  outline: ${o("playhead-width")} solid ${o("rhythm.playhead")};
  outline-offset: ${o("playhead-offset")};
}
.nc-step[data-bar="true"] { border-bottom-color: ${o("rhythm.bar-accent")}; }
/* A step's mark (StepCell.mark, data-nc-mark): a short tag in the lower right corner, e.g. NYX's bar number on a step
   that plays in one bar only. In the step's own ink: text-sub on an empty step, the accent mark's paper on a filled
   one (tested on every fill of the velocity ramp); above the accent bar when the step is accented. */
:is(.nc-step, .nc-pad)[data-nc-mark]::after {
  content: attr(data-nc-mark);
  position: absolute;
  right: ${o("rhythm.step-mark-inset")};
  bottom: ${o("rhythm.step-mark-inset")};
  font-family: ${o("font-readout")};
  font-size: ${o("rhythm.step-mark-size")};
  font-weight: ${o("control-weight")};
  line-height: 1;
  color: ${o("text-sub")};
  pointer-events: none;
}
:is(.nc-step, .nc-pad)[aria-pressed="true"][data-nc-mark]::after { color: ${o("rhythm.accent-mark")}; }
:is(.nc-step, .nc-pad)[aria-pressed="true"][data-accent="true"][data-nc-mark]::after {
  bottom: calc(${o("rhythm.step-mark-inset")} + ${o("rhythm.accent-mark-size")});
}
/* Chance below 100%: a dashed outline at the same width (style only, no opacity, since shade means velocity). The fill
   stops at the padding box, so the dashes are the step's own colour with the row showing between them. */
.nc-step[data-dim="true"] { border-style: dashed; background-clip: padding-box; }
/* Per-lane length: steps past the end are ghosted on the selected row; the end handle sits after the last step. */
.nc-step[data-out="true"] { border-color: ${o("divider")}; background: transparent; pointer-events: none; }
/* Every lane lays its handle out the same way, selected or not, and the handle takes no width in the row: its negative
   margins cancel its own width and the step gap it adds, so it sits centred in the gap after the last step and the
   cells never move when the selection changes. Unselected lanes keep it hidden (visibility, so it cannot be focused). */
.nc-len-handle {
  display: block;
  visibility: hidden;
  position: relative;
  flex: none;
  align-self: stretch;
  width: ${o("control-gap")};
  margin-inline: calc((${o("control-gap")} + ${o("rhythm.step-gap")}) / -2);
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
  width: ${o("hairline")};
  height: ${o("target-min")};
  max-height: calc(${o("target-min")} / 2);
  transform: translate(-50%, -50%);
  border-inline: ${o("hairline")} solid ${o("text-sub")};
  background: ${o("text-sub")};
}
.nc-row[data-selected="true"] .nc-len-handle { visibility: visible; z-index: 1; }
.nc-len-handle:hover::before, .nc-len-handle[data-dragging="true"]::before { background: ${o("text")}; border-color: ${o("text")}; }
.nc-len-handle:focus-visible { outline: ${o("focus-width")} solid ${o("focus-ring")}; outline-offset: ${o("hairline")}; }
button.nc-pads-label {
  border: 0;
  background: transparent;
  min-height: ${o("target-min")};
  padding: 0;
  font-family: inherit;
  cursor: pointer;
}
button.nc-pads-label[aria-pressed="true"] { color: ${o("accent")}; }
.nc-pad[data-out="true"] { border-color: ${o("divider")}; border-style: dashed; background: transparent; color: ${o("text-sub")}; }
.nc-pad[data-end="true"] { box-shadow: inset calc(-1 * ${o("focus-width")} * 2) 0 0 ${o("text")}; }
.nc-pad[data-end="true"][aria-pressed="true"][data-accent="true"] {
  box-shadow: inset calc(-1 * ${o("focus-width")} * 2) 0 0 ${o("text")}, inset 0 calc(-1 * ${o("rhythm.accent-mark-size")}) 0 0 ${o("rhythm.accent-mark")};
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
  font-size: ${o("label-size")};
  font-weight: ${o("label-weight")};
  letter-spacing: ${o("label-tracking")};
  text-transform: uppercase;
  color: ${o("text")};
}
.nc-step-tools {
  display: flex;
  align-items: stretch;
  gap: ${o("module-gap")};
  margin-bottom: ${o("module-gap")};
}
.nc-step-tools > .nc-seg { flex: 1 1 auto; align-self: flex-end; margin-bottom: 0; }
/* No margin (nor the sparkle's): the row gap already sets the dice off the length handle, and 1024 needs the
   width for 18 px cells now that beats are split by beat-gap. */
.nc-row-dice { flex: none; margin-inline: 0; }
.nc-pads-dice svg { width: calc(${o("target-min")} / 3); height: calc(${o("target-min")} / 3); display: block; margin: auto; }
.nc-fill { padding-inline: ${o("module-gap")}; touch-action: none; user-select: none; -webkit-user-select: none; }
/* Clear is a tap, not a hold: phones still scroll over it. */
.nc-clear { touch-action: manipulation; }
.nc-fill[aria-pressed="true"] { background: ${o("text")}; border-color: ${o("text")}; color: ${o("surface-page")}; }
.nc-pads-step, .nc-pads-play, .nc-fill {
  flex: none;
  min-width: ${o("target-min")};
  min-height: ${o("target-min")};
  border: ${o("hairline")} solid ${o("divider")};
  border-radius: ${o("slot-radius")};
  background: ${o("surface-page")};
  color: ${o("text")};
  font-family: ${o("font-ui")};
  font-size: ${o("label-size")};
  font-weight: ${o("title-weight")};
  letter-spacing: ${o("label-tracking")};
  text-transform: uppercase;
  cursor: pointer;
  transition: none;
}
.nc-pads-play { padding-inline: ${o("module-gap")}; }
.nc-pads-play[aria-pressed="true"] { background: ${o("text")}; border-color: ${o("text")}; color: ${o("surface-page")}; }
.nc-pads-step:focus-visible, .nc-pads-play:focus-visible, .nc-fill:focus-visible {
  outline: ${o("focus-width")} solid ${o("focus-ring")};
  outline-offset: ${o("hairline")};
}
/* Fill and Clear are text actions, like the page's Save and Load (Peter, 2026-10-31: the buttons took too much
   height). Fill held reads as pressed: ink with an ink underline. On a coarse pointer an invisible pad keeps each a
   full target (below). */
:is(.nc-step-tools .nc-fill, .nc-fill.nc-clear) {
  min-width: 0;
  min-height: 0;
  align-self: center;
  border: 0;
  border-bottom: ${o("hairline")} solid transparent;
  border-radius: 0;
  background: transparent;
  padding: 0 0 ${o("control-gap")};
  color: ${o("text-sub")};
  font-weight: ${o("control-weight")};
  transition-property: color, border-color;
  transition-duration: ${o("transition-feedback")};
}
:is(.nc-step-tools .nc-fill, .nc-fill.nc-clear):hover,
:is(.nc-step-tools .nc-fill, .nc-fill.nc-clear)[aria-pressed="true"] { background: transparent; color: ${o("text")}; border-bottom-color: ${o("text")}; }
:is(.nc-step-tools .nc-fill, .nc-fill.nc-clear):focus-visible { outline-offset: ${o("control-gap")}; }
/* Two text actions side by side (Fill, Clear) get the page actions' gap. */
.nc-step-tools .nc-fill + .nc-fill { margin-left: ${o("page-action-gap")}; }
.nc-pad {
  position: relative;
  overflow: hidden;
  min-height: calc(${o("target-min")} * 1.25);
  border: ${o("hairline")} solid ${o("text-sub")};
  border-radius: ${o("slot-radius")};
  background: transparent;
  color: ${o("text-sub")};
  font-family: ${o("font-readout")};
  font-size: ${o("readout-size-small")};
  text-align: start;
  vertical-align: top;
  padding: ${o("control-gap")} ${o("module-gap")};
  cursor: pointer;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  transition: none;
}
/* Pads show the selected lane's steps, so they follow the same rules: fill = velocity, accent = the paper mark,
   chance below 100% = dashed outline. */
.nc-pad[aria-pressed="true"] {
  background: ${o("velocity-fill")};
  border-color: ${o("velocity-fill")};
  color: ${o("rhythm.step-cell-ink")};
}
.nc-pad[aria-pressed="true"][data-accent="true"] {
  box-shadow: inset 0 calc(-1 * ${o("rhythm.accent-mark-size")}) 0 0 ${o("rhythm.accent-mark")};
}
.nc-pad[data-playhead="true"] {
  outline: ${o("playhead-width")} solid ${o("rhythm.playhead")};
  outline-offset: ${o("playhead-offset")};
}
.nc-pad[data-dim="true"] { border-style: dashed; background-clip: padding-box; }
.nc-pads[data-silent="true"] .nc-pad { border-color: ${o("divider")}; color: ${o("text-sub")}; }
.nc-pads[data-silent="true"] .nc-pad[aria-pressed="true"] { background: ${o("text-sub")}; border-color: ${o("text-sub")}; color: ${o("surface-page")}; }
.nc-pad:focus-visible {
  outline: ${o("focus-width")} solid ${o("focus-ring")};
  outline-offset: ${o("hairline")};
}
.nc-step:focus-visible {
  outline: ${o("focus-width")} solid ${o("focus-ring")};
  outline-offset: ${o("hairline")};
}
/* A focused step or pad that is also playing keeps the playhead ring (focus comes later at the same specificity and
   would thin it to focus-width; both are the accent). */
.nc-step[data-playhead="true"]:focus-visible, .nc-pad[data-playhead="true"]:focus-visible {
  outline-width: ${o("playhead-width")};
  outline-offset: ${o("playhead-offset")};
}
.nc-ui-fx {
  margin-inline: calc(${o("module-pad")} * -1);
  padding: ${o("stack-card-pad-y")} ${o("module-pad")};
  min-width: 0;
  transition: none;
}
.nc-ui-fx-name {
  margin: 0 0 ${o("module-gap")} 0;
  font-size: ${o("body-size")};
  font-weight: ${o("fx-name-weight")};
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
  gap: ${o("module-gap")};
  margin-bottom: ${o("module-gap")};
  min-width: 0;
}
.nc-ui-fx-hd > .nc-ui-fx-name { margin: 0 auto 0 0; }
/* A filter curve above the row it draws (Peter, 2026-11-07: "In Sampler, the filter slider belongs UNDER the
   graphic"): its 20 Hz and 20 kHz sit on the canvas's bottom edge, so the next row keeps a gap's distance. */
.nc-ui-fx > .nc-field:has(> .nc-canvas[data-nc-paint="filter"]) + .nc-field { margin-top: ${o("module-gap")}; }
/* Fold (onFold): a −/+ after the switch. Folded, the card keeps its header row only; in a console row from 769 px it
   is a narrow column instead (below). It folds and unfolds at once: no motion. */
.nc-ui-fx-hd > [data-nc-fx-hide] { flex: none; }
/* Like a channel strip's (Peter, 2026-11-01: "the minimize icon should be positioned in the same place as the
   instrument channels"): the fold triangle sits in the card's top-left corner, above the name. */
.nc-ui-fx:has(> .nc-ui-fx-hd > [data-nc-fx-hide]) { position: relative; }
.nc-ui-fx-hd > [data-nc-fx-hide] { position: absolute; top: ${o("control-gap")}; left: ${o("control-gap")}; z-index: 1; }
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
  padding: ${o("hairline")};
  border: 0;
  background: transparent;
  color: ${o("text-sub")};
  line-height: 1;
  cursor: pointer;
}
.nc-fold-toggle:hover { color: ${o("text")}; }
.nc-fold-toggle:focus-visible { outline: ${o("focus-width")} solid ${o("focus-ring")}; outline-offset: ${o("hairline")}; }
.nc-fold-tri {
  display: block;
  width: calc(${o("control-gap")} * 1.5);
  height: calc(${o("control-gap")} * 2);
  background: currentColor;
  clip-path: polygon(0 0, 100% 50%, 0 100%);
  transition: transform ${o("motion-press")} ${o("motion-press-easing")};
}
.nc-fold-toggle[aria-expanded="false"] .nc-fold-tri,
.nc-ui-fx-fold > .nc-fold-tri { transform: scaleX(-1); }
.nc-ui-fx-fold > .nc-fold-tri { flex: none; color: ${o("text-sub")}; }
.nc-ui-fx-fold:hover > .nc-fold-tri { color: ${o("text")}; }
.nc-ui-fx-fold { display: none; }
/* A folded card's column width: fx-fold-width, or fx-fold-width-slim for a card with foldSlim (the Studio's send
   returns; Peter, 2026-11-01: "make send effect minimized state 50% thinner"). */
.nc-ui-fx { --nc-fx-fold-w: ${o("fx-fold-width")}; }
.nc-ui-fx[data-nc-fold-slim] { --nc-fx-fold-w: ${o("fx-fold-width-slim")}; }
.nc-ui-fx[data-nc-folded] > :not(.nc-ui-fx-hd, .nc-token-probe) { display: none; }
.nc-ui-fx[data-nc-folded] > .nc-ui-fx-hd { margin-bottom: 0; }
.nc-ui-fx-fold {
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: ${o("module-gap")};
  flex: 1 1 auto;
  width: 100%;
  min-height: 0;
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: ${o("text-sub")};
  font: inherit;
  cursor: pointer;
  transition: none;
}
.nc-ui-fx-fold:focus-visible { outline: ${o("focus-width")} solid ${o("focus-ring")}; outline-offset: ${o("control-gap")}; }
/* The on/off word as the switch draws it: off text-sub, on text with the accent hairline. */
.nc-ui-fx-fold-state {
  padding-bottom: ${o("control-gap")};
  border-bottom: ${o("hairline")} solid transparent;
  font-size: ${o("label-size")};
  font-weight: ${o("control-weight")};
  letter-spacing: ${o("label-tracking")};
  text-transform: uppercase;
  line-height: ${o("label-leading")};
}
.nc-ui-fx-fold[data-on="true"] .nc-ui-fx-fold-state { color: ${o("text")}; border-bottom-color: ${o("accent")}; }
/* The name read bottom to top (the Studio's instrument spine). */
.nc-ui-fx-fold-name {
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  font-size: ${o("body-size")};
  font-weight: ${o("fx-name-weight")};
  color: ${o("text")};
  white-space: nowrap;
}
.nc-ui-fx-fold:hover .nc-ui-fx-fold-state { color: ${o("text")}; }
/* The slim column (fx-fold-width-slim): the same parts, the on/off word a step smaller so OFF fits with room. */
.nc-ui-fx[data-nc-fold-slim] .nc-ui-fx-fold-state { font-size: ${o("scale-size")}; letter-spacing: 0; }
.nc-ui-fx-visual { display: block; width: 100%; height: ${o("display-height")}; }
/* Level steps (level-steps.js, Gate's strip): a display like the EQ graph's, a column per step (beats a gap apart,
   swing widening the first of each pair), the level a soft bar, the shape's curve in the accent over it, the playing
   step ringed (the accent while locked to Play, quieter while it runs free). Under it the step numbers and the shape
   tabs. A long press opens the shape picker over the step. */
.nc-lsteps { position: relative; min-width: 0; margin-bottom: ${o("control-gap")}; }
.nc-lsteps-plot {
  position: relative;
  display: flex;
  align-items: stretch;
  gap: ${o("slot-gap")};
  height: ${o("level-steps-height")};
  padding: calc(${o("slot-gap")} * 2);
  background: ${o("eq-graph-bg")};
  border-radius: ${o("slot-radius")};
  box-shadow: inset 0 0 0 ${o("hairline")} ${o("divider")};
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  cursor: ns-resize;
}
.nc-lsteps-plot:focus-visible { outline: ${o("focus-width")} solid ${o("focus-ring")}; outline-offset: ${o("hairline")}; }
.nc-ui-fx[data-nc-max] .nc-lsteps-plot { height: ${o("level-steps-height-max")}; }
.nc-lsteps-step { position: relative; flex: var(--nc-lsteps-grow, 1) 1 0; min-width: 0; border-radius: ${o("slot-radius")}; }
.nc-lsteps-step[data-beat="true"], .nc-lsteps-axis > span[data-beat="true"] { margin-inline-start: calc(${o("beat-gap")} - ${o("slot-gap")}); }
.nc-lsteps-step > svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; overflow: visible; pointer-events: none; }
.nc-lsteps-level { fill: ${o("level-steps-bar")}; }
.nc-lsteps-env { fill: ${o("level-steps-curve")}; }
.nc-lsteps-top { fill: none; stroke: ${o("level-steps-curve")}; stroke-width: ${o("grid-stroke")}; vector-effect: non-scaling-stroke; }
.nc-lsteps-floor { stroke: ${o("divider")}; stroke-width: ${o("grid-stroke")}; vector-effect: non-scaling-stroke; }
.nc-lsteps-step[data-zero="true"] .nc-lsteps-floor { stroke: ${o("text-sub")}; stroke-dasharray: 2 2; }
/* 1/8T with 16 steps: 13-16 don't play. Dashed and empty, as a step grid's out-of-range steps. */
.nc-lsteps-step[data-out="true"] { box-shadow: inset 0 0 0 ${o("hairline")} ${o("divider")}; }
.nc-lsteps-step[data-out="true"] .nc-lsteps-level, .nc-lsteps-step[data-out="true"] .nc-lsteps-env { fill: transparent; }
.nc-lsteps-step[data-out="true"] .nc-lsteps-top { stroke: ${o("divider")}; }
.nc-lsteps-step[data-playhead="true"] { z-index: 1; outline: ${o("playhead-width")} solid ${o("playhead")}; outline-offset: ${o("playhead-offset")}; }
.nc-lsteps-step[data-playhead="true"][data-locked="false"] { outline-color: ${o("level-steps-free")}; outline-width: ${o("hairline")}; }
.nc-lsteps-step[data-focus="true"] { box-shadow: inset 0 calc(${o("playhead-width")} * -1) 0 0 ${o("focus-ring")}; }
.nc-lsteps-plot:not(:focus-visible) .nc-lsteps-step[data-focus="true"] { box-shadow: none; }
.nc-lsteps[data-on="false"] .nc-lsteps-env, .nc-lsteps[data-on="false"] .nc-lsteps-level { fill: ${o("divider")}; }
.nc-lsteps[data-on="false"] .nc-lsteps-top { stroke: ${o("text-sub")}; }
.nc-lsteps-step[data-dragging="true"]::after {
  content: attr(data-level);
  position: absolute;
  left: 50%;
  bottom: 100%;
  transform: translate(-50%, calc(calc(${o("slot-gap")} * 2) * -1));
  padding: calc(${o("slot-gap")} / 2) calc(${o("slot-gap")} * 2);
  border-radius: ${o("slot-radius")};
  background: ${o("accent")};
  color: ${o("on-accent")};
  font-family: ${o("font-readout")};
  font-size: ${o("readout-size-small")};
  white-space: nowrap;
  pointer-events: none;
}
.nc-lsteps-axis {
  display: flex;
  gap: ${o("slot-gap")};
  padding: ${o("slot-gap")} calc(${o("slot-gap")} * 2) 0;
  font-family: ${o("font-readout")};
  font-size: ${o("slot-font-size")};
  line-height: 1;
  color: ${o("text-sub")};
}
.nc-lsteps-axis > span { flex: var(--nc-lsteps-grow, 1) 1 0; min-width: 0; }
.nc-lsteps-shapes { display: flex; border-bottom: ${o("hairline")} solid ${o("divider")}; margin-top: ${o("control-gap")}; min-width: 0; }
.nc-lsteps-shapes[hidden] { display: none; }
.nc-lsteps-shape, .nc-lsteps-pick > button {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${o("slot-gap")};
  border: 0;
  background: transparent;
  color: ${o("text-sub")};
  font-family: ${o("font-ui")};
  font-size: ${o("label-size")};
  cursor: pointer;
  white-space: nowrap;
}
.nc-lsteps-shape { position: relative; flex: 1 1 0; min-width: 0; padding: ${o("slot-gap")} 0 ${o("control-gap")}; }
.nc-lsteps-shape:hover, .nc-lsteps-pick > button:hover { color: ${o("text")}; }
.nc-lsteps-shape[aria-selected="true"] { color: ${o("text")}; }
.nc-lsteps-shape[aria-selected="true"]::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: calc(${o("hairline")} * -1);
  height: ${o("tab-mark")};
  background: ${o("accent")};
}
.nc-lsteps-shape:focus-visible, .nc-lsteps-pick > button:focus-visible { outline: ${o("focus-width")} solid ${o("focus-ring")}; outline-offset: calc(${o("focus-width")} * -1); }
.nc-lsteps-ico { width: calc(${o("label-size")} * 1.8); height: calc(${o("label-size")} * 0.9); overflow: visible; }
.nc-lsteps-ico path { fill: none; stroke: currentColor; stroke-width: ${o("curve-stroke")}; vector-effect: non-scaling-stroke; }
.nc-lsteps-pick {
  position: absolute;
  z-index: 3;
  top: 0;
  left: var(--nc-lsteps-pick-x, 0);
  display: flex;
  align-items: stretch;
  gap: ${o("slot-gap")};
  padding: calc(${o("slot-gap")} * 2);
  background: ${o("surface-page")};
  border-radius: ${o("slot-radius")};
  box-shadow: 0 0 0 ${o("hairline")} ${o("divider")};
}
.nc-lsteps-pick[hidden] { display: none; }
.nc-lsteps-pick-head { align-self: center; padding: 0 calc(${o("slot-gap")} * 2); font-family: ${o("font-readout")}; font-size: ${o("readout-size-small")}; color: ${o("text-sub")}; white-space: nowrap; }
.nc-lsteps-pick > button { padding: calc(${o("slot-gap")} * 2); border-radius: ${o("slot-radius")}; }
.nc-lsteps-pick > button[aria-checked="true"] { color: ${o("on-accent")}; background: ${o("accent")}; }
@media (pointer: coarse) {
  .nc-lsteps-shape, .nc-lsteps-pick > button { min-height: ${o("target-min")}; justify-content: center; }
  .nc-lsteps-pick > button { min-width: ${o("target-min")}; }
}
/* EQ graph (eq-graph.js): a display at the top of an EQ card. A plot a touch off the card's shade, a hairline frame,
   the spectrum and curve canvases filling it, and one dot per band (its own colour) over them, each a 44 px target. */
.nc-eq { position: relative; min-width: 0; margin-bottom: ${o("control-gap")}; }
.nc-eq-plot {
  position: relative;
  height: ${o("eq-graph-height")};
  background: ${o("eq-graph-bg")};
  border-radius: ${o("slot-radius")};
  box-shadow: inset 0 0 0 ${o("hairline")} ${o("divider")};
}
.nc-eq-plot > canvas { position: absolute; inset: 0; display: block; width: 100%; height: 100%; pointer-events: none; }
.nc-eq-node {
  --nc-eq-tone: ${o("eq-curve")};
  position: absolute;
  width: ${o("eq-node-size")};
  height: ${o("eq-node-size")};
  margin: calc(${o("eq-node-size")} / -2) 0 0 calc(${o("eq-node-size")} / -2);
  border-radius: 50%;
  background: var(--nc-eq-tone);
  box-shadow: 0 0 0 ${o("hairline")} ${o("eq-graph-bg")};
  cursor: grab;
  touch-action: none;
  outline: none;
  z-index: 1;
}
.nc-eq-node[data-tone="1"] { --nc-eq-tone: ${o("eq-band-1")}; }
.nc-eq-node[data-tone="2"] { --nc-eq-tone: ${o("eq-band-2")}; }
.nc-eq-node[data-tone="3"] { --nc-eq-tone: ${o("eq-band-3")}; }
.nc-eq-node[data-tone="4"] { --nc-eq-tone: ${o("eq-band-4")}; }
.nc-eq-node[data-tone="5"] { --nc-eq-tone: ${o("eq-band-5")}; }
/* A selected dot's sliders (Peter, 2026-12-06): the selected-row tint, edge to edge into the module padding as a lane
   row's, with a marker in the dot's own colour. Nothing moves: the inset and the padding cancel. */
[data-nc-eq-linked] {
  margin-inline: calc(-1 * ${o("row-inset")});
  padding-inline: ${o("row-inset")};
  background: ${o("accent-tint")};
  box-shadow: inset ${o("marker-width")} 0 0 var(--nc-eq-tone, ${o("accent")});
}
/* The hit area (target-min), and a soft halo in the band's colour while it is hovered, focused or dragged. */
.nc-eq-node::before {
  content: "";
  position: absolute;
  left: 50%;
  top: 50%;
  width: ${o("target-min")};
  height: ${o("target-min")};
  transform: translate(-50%, -50%);
  border-radius: 50%;
}
.nc-eq-node::after {
  content: "";
  position: absolute;
  inset: calc(${o("control-gap")} * -1.5);
  border-radius: 50%;
  background: color-mix(in srgb, var(--nc-eq-tone) 24%, transparent);
  transform: scale(0);
  transition: transform ${o("motion-press")} ${o("motion-press-easing")};
  pointer-events: none;
}
/* With a mouse the hit area is a little wider than the dot, not the touch target: five bands sit close in a card, and
   a 44 px area let a neighbour's dot take the press (Peter, 2026-11-28). The dot in use comes to the front. */
@media (hover: hover) and (pointer: fine) {
  .nc-eq-node::before { width: calc(${o("eq-node-size")} + ${o("control-gap")} * 2); height: calc(${o("eq-node-size")} + ${o("control-gap")} * 2); }
}
.nc-eq-node:hover, .nc-eq-node[data-active="true"], .nc-eq-node[data-drag="true"] { z-index: 2; }
.nc-eq-node:hover::after, .nc-eq-node[data-active="true"]::after { transform: scale(1); }
.nc-eq-node[data-drag="true"] { cursor: grabbing; }
.nc-eq-node:focus-visible { box-shadow: 0 0 0 calc(${o("hairline")} * 2) ${o("eq-graph-bg")}, 0 0 0 calc(${o("hairline")} * 2 + ${o("focus-width")}) ${o("focus-ring")}; }
.nc-eq[data-on="false"] .nc-eq-node { --nc-eq-tone: ${o("text-sub")}; }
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
  padding: ${o("control-gap")} calc(${o("control-gap")} * 1.5);
  border-radius: ${o("slot-radius")};
  background: ${o("eq-graph-bg")};
  box-shadow: inset 0 0 0 ${o("hairline")} ${o("divider")};
  color: ${o("text")};
  font-size: ${o("label-size")};
  font-weight: ${o("label-weight")};
  letter-spacing: ${o("label-tracking")};
  line-height: ${o("label-leading")};
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
  pointer-events: none;
}
.nc-eq-tip[hidden] { display: none; }
.nc-eq-tip-name { display: inline-flex; align-items: center; gap: ${o("control-gap")}; font-weight: 600; }
.nc-eq-tip-name::before { content: ""; width: ${o("control-gap")}; height: ${o("control-gap")}; border-radius: 50%; background: var(--nc-eq-tone, ${o("eq-curve")}); }
.nc-eq-tip[data-tone="1"] { --nc-eq-tone: ${o("eq-band-1")}; }
.nc-eq-tip[data-tone="2"] { --nc-eq-tone: ${o("eq-band-2")}; }
.nc-eq-tip[data-tone="3"] { --nc-eq-tone: ${o("eq-band-3")}; }
.nc-eq-tip[data-tone="4"] { --nc-eq-tone: ${o("eq-band-4")}; }
.nc-eq-tip[data-tone="5"] { --nc-eq-tone: ${o("eq-band-5")}; }
/* Maximize (controls.js setMax): four corner ticks, out to maximize and in to restore, after the switch. */
.nc-fx-max, .nc-fx-close {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  margin: 0;
  padding: ${o("hairline")};
  border: 0;
  background: transparent;
  color: ${o("text-sub")};
  font: inherit;
  line-height: 1;
  cursor: pointer;
}
.nc-fx-max[hidden] { display: none; }
.nc-fx-max:hover, .nc-fx-close:hover { color: ${o("text")}; }
.nc-fx-max:focus-visible, .nc-fx-close:focus-visible { outline: ${o("focus-width")} solid ${o("focus-ring")}; outline-offset: ${o("hairline")}; }
.nc-fx-close { font-size: ${o("title-size")}; padding-inline: ${o("control-gap")}; }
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
  padding: 0 ${o("hairline")};
  border: 0;
  background: transparent;
  color: ${o("text-sub")};
  font-family: ${o("font-readout")};
  font-size: ${o("body-size")};
  line-height: 1;
  cursor: pointer;
}
.nc-fx-remove::before {
  content: "";
  position: absolute;
  top: 50%;
  left: calc(${o("control-gap")} * -1);
  right: calc(${o("control-gap")} * -1);
  height: max(100%, calc(${o("control-gap")} * 5));
  transform: translateY(-50%);
}
.nc-fx-remove:hover { color: ${o("text")}; }
.nc-fx-remove:focus-visible { outline: ${o("focus-width")} solid ${o("focus-ring")}; outline-offset: ${o("hairline")}; }
.nc-fx-remove[hidden],
.nc-ui-fx[data-nc-folded] > .nc-ui-fx-hd > .nc-fx-remove,
.nc-ui-fx[data-nc-max="over"] > .nc-ui-fx-hd > .nc-fx-remove { display: none; }
.nc-fx-max-icon { position: relative; display: block; width: calc(${o("control-gap")} * 2.5); height: calc(${o("control-gap")} * 2.5); }
.nc-fx-max-icon > i {
  position: absolute;
  width: calc(${o("control-gap")} * 1.1);
  height: calc(${o("control-gap")} * 1.1);
  border: 0 solid currentColor;
  transition: transform ${o("motion-press")} ${o("motion-press-easing")};
}
.nc-fx-max-icon > i:nth-child(1) { left: 0; top: 0; border-left-width: calc(${o("hairline")} * 1.5); border-top-width: calc(${o("hairline")} * 1.5); }
.nc-fx-max-icon > i:nth-child(2) { right: 0; top: 0; border-right-width: calc(${o("hairline")} * 1.5); border-top-width: calc(${o("hairline")} * 1.5); }
.nc-fx-max-icon > i:nth-child(3) { left: 0; bottom: 0; border-left-width: calc(${o("hairline")} * 1.5); border-bottom-width: calc(${o("hairline")} * 1.5); }
.nc-fx-max-icon > i:nth-child(4) { right: 0; bottom: 0; border-right-width: calc(${o("hairline")} * 1.5); border-bottom-width: calc(${o("hairline")} * 1.5); }
.nc-fx-max[aria-pressed="true"] .nc-fx-max-icon > i { transform: rotate(180deg); }
/* Maximized: a taller plot, and the dials in columns under it (row and over). */
.nc-ui-fx[data-nc-max] .nc-eq-plot { height: ${o("eq-graph-height-max")}; }
.nc-ui-fx[data-nc-max="over"],
.nc-module-body[data-nc-layout="console"] .nc-ui-fx[data-nc-max="row"] {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, calc(${o("fx-card-width")} * 0.6)), 1fr));
  column-gap: calc(${o("module-pad")} * 2);
  row-gap: ${o("module-gap")};
  align-content: start;
}
/* Maximized, the dials sit on one line (Peter, 2026-11-01): as many columns as the card has dials (--nc-fx-dials,
   set by controls.js), sharing the width. */
.nc-ui-fx[data-nc-max="over"][style*="--nc-fx-dials"],
.nc-module-body[data-nc-layout="console"] .nc-ui-fx[data-nc-max="row"][style*="--nc-fx-dials"] {
  grid-template-columns: repeat(var(--nc-fx-dials), minmax(0, 1fr));
  column-gap: ${o("module-pad")};
}
.nc-ui-fx[data-nc-max="row"] > :is(.nc-ui-fx-hd, .nc-eq, .nc-ui-more, .nc-ui-fx-fold, .nc-note),
.nc-ui-fx[data-nc-max="over"] > :is(.nc-ui-fx-hd, .nc-eq, .nc-ui-more, .nc-ui-fx-fold, .nc-note) { grid-column: 1 / -1; }
.nc-ui-fx[data-nc-max] > .nc-eq { margin-bottom: ${o("module-gap")}; }
/* Over the modules (an instrument's Hacks column): a panel three module widths wide, in its module, above the rest. */
.nc-module:has(.nc-ui-fx[data-nc-max="over"]) { position: relative; z-index: ${o("eq-panel-layer")}; }
.nc-ui-fx[data-nc-max="over"] {
  position: absolute;
  z-index: ${o("eq-panel-layer")};
  margin: 0;
  box-shadow: 0 0 0 ${o("hairline")} ${o("text-sub")};
}
.nc-fx-ghost { margin-inline: calc(${o("module-pad")} * -1); }
.nc-ui-more > summary {
  display: flex;
  align-items: center;
  padding-block: ${o("control-gap")};
  cursor: pointer;
  font-size: ${o("label-size")};
  font-weight: ${o("label-weight")};
  letter-spacing: ${o("label-tracking")};
  text-transform: uppercase;
  color: ${o("text-sub")};
}
.nc-ui-more > summary:hover { color: ${o("text")}; }
.nc-ui-more > summary:focus-visible { outline: ${o("focus-width")} solid ${o("focus-ring")}; outline-offset: calc(${o("focus-width")} * -1); }
/* Group (group.js): a collapsible run of a module's controls. Its header is the More toggle's look (label style,
   text-sub, hover to text) as a real button: the title with the -/+ mark at the end of its line, and while closed a
   quiet summary on its own line under them, wrapping rather than cut (a narrow column still shows all of it).
   Open or closed at once: no motion. Open, its controls space as the module's own do. */
.nc-group { display: flex; flex-direction: column; gap: ${o("module-pad")}; min-width: 0; }
.nc-group-toggle {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: baseline;
  column-gap: ${o("module-gap")};
  row-gap: ${o("control-gap")};
  width: 100%;
  min-width: 0;
  margin: 0;
  padding: ${o("control-gap")} 0;
  border: 0;
  background: transparent;
  cursor: pointer;
  font-family: ${o("font-ui")};
  font-size: ${o("label-size")};
  font-weight: ${o("label-weight")};
  letter-spacing: ${o("label-tracking")};
  text-transform: uppercase;
  text-align: start;
  color: ${o("text-sub")};
}
.nc-group-toggle:hover { color: ${o("text")}; }
.nc-group-toggle:focus-visible { outline: ${o("focus-width")} solid ${o("focus-ring")}; outline-offset: calc(${o("focus-width")} * -1); }
.nc-group-title { grid-area: 1 / 1; min-width: 0; }
.nc-group-summary {
  grid-area: 2 / 1 / 3 / -1;
  min-width: 0;
  overflow-wrap: anywhere;
  font-family: ${o("font-readout")};
  font-size: ${o("readout-size-small")};
  letter-spacing: normal;
  text-transform: none;
}
.nc-group-mark { grid-area: 1 / 2; font-family: ${o("font-readout")}; }
.nc-group-summary:empty, .nc-group[data-nc-open="true"] .nc-group-summary { display: none; }
.nc-group-body { display: flex; flex-direction: column; gap: ${o("module-pad")}; min-width: 0; }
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
  padding: 0 0 ${o("control-gap")};
  border: 0;
  border-bottom: ${o("hairline")} solid transparent;
  background: transparent;
  cursor: pointer;
  font: inherit;
  font-size: ${o("label-size")};
  font-weight: ${o("control-weight")};
  letter-spacing: ${o("label-tracking")};
  text-transform: uppercase;
  color: ${o("text-sub")};
  transition-property: color, border-color;
  transition-duration: ${o("transition-feedback")};
}
.nc-ui-switch[aria-checked="true"] { color: ${o("text")}; border-bottom-color: ${o("accent")}; }
.nc-ui-switch:hover { color: ${o("text")}; border-bottom-color: ${o("text")}; }
.nc-ui-switch:focus-visible { outline: ${o("focus-width")} solid ${o("focus-ring")}; outline-offset: ${o("control-gap")}; }
/* A number to type or nudge (nudge-field.js; LUCY's Start, End and Length in ms): ◀ [value unit] ▶. The arrows are
   quiet icons with small corners (no pills); the value sits on a hairline that takes the accent while it is typed in. */
.nc-nudge { display: inline-flex; align-items: center; gap: ${o("slot-gap")}; white-space: nowrap; }
.nc-nudge-step {
  width: calc(${o("control-gap")} * 4);
  height: calc(${o("control-gap")} * 6);
  padding: 0;
  border: 0;
  border-radius: ${o("slot-radius")};
  background: transparent;
  color: ${o("text-sub")};
  font-size: ${o("readout-size-small")};
  line-height: 1;
  cursor: pointer;
}
.nc-nudge-step:hover { color: ${o("text")}; background: ${o("divider")}; }
.nc-nudge-step:disabled { color: ${o("divider")}; background: transparent; cursor: default; }
.nc-nudge-step:focus-visible { outline: ${o("focus-width")} solid ${o("focus-ring")}; outline-offset: 0; }
.nc-nudge-field {
  display: inline-flex;
  align-items: baseline;
  gap: ${o("control-gap")};
  padding: ${o("slot-gap")} ${o("control-gap")};
  border-bottom: ${o("hairline")} solid ${o("divider")};
  font-family: ${o("font-readout")};
  font-size: ${o("readout-size")};
}
.nc-nudge-field:focus-within { border-bottom-color: ${o("accent")}; }
.nc-nudge-input {
  min-width: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: ${o("text")};
  font: inherit;
  text-align: right;
}
.nc-nudge-input:focus { outline: none; }
.nc-nudge-input:disabled { color: ${o("text-sub")}; }
.nc-nudge-unit { font-style: normal; color: ${o("text-sub")}; font-size: ${o("readout-size-small")}; }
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
    width: max(100%, ${o("target-min")});
    height: max(100%, ${o("target-min")});
    transform: translate(-50%, -50%);
  }
  .nc-toggle { overflow: visible; text-overflow: clip; }
  .nc-select { min-height: ${o("target-min")}; }
}
/* A panel (Rhythm's Parameters, under the grid): a page-coloured area, full bleed to the module's sides and
   bottom, a hairline above, a title and what it edits, and its controls in columns from 1024 px. */
.nc-section[data-nc-panel="true"] {
  flex: 1 0 auto;
  margin-inline: calc(${o("module-pad")} * -1);
  margin-bottom: calc(${o("module-pad")} * -1);
  padding: ${o("module-pad")};
  background: ${o("surface-page")};
  border-top: ${o("hairline")} solid ${o("divider")};
}
.nc-panel-hd {
  display: flex;
  align-items: baseline;
  gap: ${o("module-gap")};
  min-width: 0;
}
.nc-panel-title {
  margin: 0;
  font-size: ${o("title-size")};
  font-weight: ${o("title-weight")};
  letter-spacing: ${o("title-tracking")};
  white-space: nowrap;
}
.nc-panel-subject {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: ${o("font-readout")};
  font-size: ${o("readout-size-small")};
  color: ${o("text-sub")};
}
.nc-section[data-nc-lane="1"] .nc-panel-subject { color: ${o("rhythm.lane-1")}; }
.nc-section[data-nc-lane="2"] .nc-panel-subject { color: ${o("rhythm.lane-2")}; }
.nc-section[data-nc-lane="3"] .nc-panel-subject { color: ${o("rhythm.lane-3")}; }
.nc-section[data-nc-lane="4"] .nc-panel-subject { color: ${o("rhythm.lane-4")}; }
.nc-panel-body {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${o("module-pad")};
  min-width: 0;
}
.nc-canvas {
  width: 100%;
  height: ${o("display-height")};
  display: block;
  background: transparent;
}
.nc-note {
  /* The containing block for its absolute token probe, so overflow: hidden clips the probe after a long note. */
  position: relative;
  margin: 0;
  min-width: 0;
  color: ${o("text-sub")};
  font-family: ${o("font-readout")};
  font-size: ${o("readout-size-small")};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.nc-note[data-nc-tone="danger"] { color: ${o("danger")}; }
/* In an FX card that scrolls (a tall one, the Filter's on its own LFO), a note keeps its line instead of shrinking away. */
.nc-ui-fx > .nc-note { flex-shrink: 0; }
/* A curve that needs no name on screen (\`bare\`, the Filter's): the label stays for screen readers, the curve takes the row. */
.nc-field[data-nc-bare] > .nc-label {
  position: absolute;
  width: ${o("hairline")};
  height: ${o("hairline")};
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.nc-field[data-nc-bare] > .nc-label + .nc-canvas { min-width: 100%; }
.nc-knob {
  width: ${o("knob-size")};
  height: ${o("knob-size")};
  flex: none;
  border-radius: 50%;
  border: ${o("hairline")} solid ${o("divider")};
  background: ${o("surface-page")};
  position: relative;
  padding: 0;
  touch-action: none;
  cursor: pointer;
  transition: none;
}
.nc-knob-mark {
  position: absolute;
  left: 50%;
  top: ${o("control-gap")};
  width: ${o("hairline")};
  height: ${o("control-gap")};
  background: ${o("text")};
  transform-origin: center ${o("module-gap")};
  transform: rotate(calc(var(--knob-turn, 0) * 1deg));
  transition: none;
}
.nc-knob:focus-visible {
  outline: ${o("focus-width")} solid ${o("focus-ring")};
  outline-offset: ${o("hairline")};
}
/* Tabs stay on one line (no height jump); a tab that does not fit gives way with an ellipsis, and its full text stays
   its accessible name. */
.nc-choice-row {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: ${o("control-gap")} ${o("header-gap")};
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
  border-bottom: ${o("hairline")} solid transparent;
  background: transparent;
  color: ${o("text-sub")};
  font-family: ${o("font-readout")};
  font-size: ${o("readout-size-small")};
  padding: ${o("control-gap")} 0;
  cursor: pointer;
  transition: none;
}
/* On touch a tab cut to an ellipsis is still a full target: never narrower or shorter than target-min. */
@media (pointer: coarse) {
  .nc-choice { min-width: ${o("target-min")}; min-height: ${o("target-min")}; }
  /* Tabs that cannot shrink below target-min scroll within their row (no visible scrollbar), never the page. */
  .nc-choice-row { overflow-x: auto; scrollbar-width: none; }
  .nc-choice-row::-webkit-scrollbar { display: none; }
}
/* A captioned row (Gate's Rate in a narrow FX card): the label, then the tabs packed close so short ones never cut. */
.nc-choice-caption { flex: 0 0 auto; margin-inline-end: auto; }
.nc-choice-row[data-nc-caption] { gap: ${o("control-gap")}; margin-bottom: ${o("control-gap")}; }
.nc-choice-row[data-nc-caption] > .nc-choice { flex: 0 0 auto; overflow: visible; }
.nc-choice[aria-selected="true"] {
  color: ${o("text")};
  border-bottom-color: ${o("accent")};
}
.nc-choice:focus-visible {
  outline: ${o("focus-width")} solid ${o("focus-ring")};
  outline-offset: ${o("hairline")};
}
/* Pad grid (NYX): pads as the way in. Empty pads are shaded and say Load; filled pads carry a lane-coloured bar and
   a mini waveform; the selected pad is outlined in the accent. */
.nc-padgrid { position: relative; }
.nc-padgrid-pads { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: ${o("control-gap")}; }
.nc-padgrid-pads[data-nc-columns="4"] { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.nc-padgrid-pad {
  position: relative;
  display: grid;
  grid-template-rows: auto 1fr;
  align-content: start;
  min-width: 0;
  min-height: calc(${o("target-min")} * 1.5);
  padding: ${o("control-gap")} ${o("control-gap")} ${o("control-gap")} calc(${o("control-gap")} * 2);
  border: ${o("hairline")} solid ${o("text-sub")};
  border-radius: ${o("slot-radius")};
  background: transparent;
  color: ${o("text")};
  font-family: ${o("font-ui")};
  font-size: ${o("label-size")};
  text-align: left;
  cursor: pointer;
  -webkit-touch-callout: none;
  user-select: none;
  touch-action: manipulation;
}
.nc-padgrid-pad-bar {
  position: absolute;
  inset-block: ${o("control-gap")};
  inset-inline-start: ${o("hairline")};
  width: ${o("focus-width")};
  background: currentColor;
}
.nc-padgrid-pad-name { justify-self: start; align-self: flex-start; max-width: 100%; font-weight: ${o("control-weight")}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.nc-padgrid-pad-hint { display: none; color: ${o("text-sub")}; font-size: ${o("readout-size-small")}; }
.nc-padgrid-pad-badge {
  position: absolute;
  inset-block-start: ${o("control-gap")};
  inset-inline-end: ${o("control-gap")};
  color: ${o("text-sub")};
  font-family: ${o("font-readout")};
  font-size: ${o("readout-size-small")};
  line-height: 1;
}
.nc-padgrid-pad-badge:empty { display: none; }
.nc-padgrid-pad-wave { width: 100%; height: ${o("slider-pitch")}; align-self: end; }
.nc-padgrid-pad-wave path { fill: currentColor; fill-opacity: 0.35; stroke: currentColor; stroke-width: 0.6; vector-effect: non-scaling-stroke; }
.nc-padgrid-pad[data-nc-lane="1"] :is(.nc-padgrid-pad-bar, .nc-padgrid-pad-wave) { color: ${o("rhythm.lane-1")}; }
.nc-padgrid-pad[data-nc-lane="2"] :is(.nc-padgrid-pad-bar, .nc-padgrid-pad-wave) { color: ${o("rhythm.lane-2")}; }
.nc-padgrid-pad[data-nc-lane="3"] :is(.nc-padgrid-pad-bar, .nc-padgrid-pad-wave) { color: ${o("rhythm.lane-3")}; }
.nc-padgrid-pad[data-nc-lane="4"] :is(.nc-padgrid-pad-bar, .nc-padgrid-pad-wave) { color: ${o("rhythm.lane-4")}; }
.nc-padgrid-pad[data-empty="true"] {
  align-content: center;
  justify-items: center;
  text-align: center;
  padding-inline-start: ${o("control-gap")};
  border-color: ${o("divider")};
  background: ${o("divider")};
  color: ${o("text-sub")};
}
.nc-padgrid-pad[data-empty="true"] .nc-padgrid-pad-name { font-weight: inherit; font-size: ${o("body-size")}; }
.nc-padgrid-pad[data-empty="true"] .nc-padgrid-pad-hint { display: block; }
.nc-padgrid-pad[data-hint="true"] .nc-padgrid-pad-hint { display: block; justify-self: start; max-width: 100%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.nc-padgrid-pad[data-empty="true"] :is(.nc-padgrid-pad-bar, .nc-padgrid-pad-wave) { display: none; }
.nc-padgrid-pad:hover { border-color: ${o("text")}; }
.nc-padgrid-pad[data-selected="true"] { border-color: ${o("accent")}; box-shadow: inset 0 0 0 ${o("hairline")} ${o("accent")}; }
.nc-padgrid-rename {
  position: absolute;
  z-index: 3;
  min-height: ${o("target-min")};
  padding: 0 ${o("control-gap")};
  border: ${o("hairline")} solid ${o("accent")};
  border-radius: ${o("slot-radius")};
  background: ${o("surface-page")};
  color: ${o("text")};
  font-family: ${o("font-ui")};
  font-size: ${o("label-size")};
  font-weight: ${o("control-weight")};
}
.nc-padgrid-rename:focus-visible { outline: ${o("focus-width")} solid ${o("focus-ring")}; outline-offset: ${o("hairline")}; }
.nc-padgrid-pad[data-dragging="true"] { border-style: dashed; color: ${o("text-sub")}; }
.nc-padgrid-pad[data-drop="true"] { border-style: dashed; border-color: ${o("accent")}; }
.nc-padgrid-pad[data-playing="true"] .nc-padgrid-pad-wave path { fill-opacity: 0.7; }
.nc-padgrid-pad:focus-visible { outline: ${o("focus-width")} solid ${o("focus-ring")}; outline-offset: ${o("hairline")}; }
.nc-slot-row { position: relative; }
.nc-slot-menu {
  position: absolute;
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: ${o("control-gap")};
  min-width: ${o("name-width")};
  padding: ${o("control-gap")};
  background: ${o("surface-page")};
  border: ${o("hairline")} solid ${o("divider")};
  color: ${o("text")};
}
.nc-menu-btn {
  display: flex;
  align-items: center;
  min-height: ${o("target-min")};
  border: 0;
  background: transparent;
  color: ${o("text")};
  font-family: ${o("font-readout")};
  font-size: ${o("readout-size-small")};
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
  padding: ${o("control-gap")} 0;
  border: ${o("hairline")} solid ${o("text-sub")};
  border-radius: var(--nc-ui-radius-xs);
  background: ${o("surface-page")};
  color: ${o("text")};
}
.nc-pop[data-nc-tall] { width: calc(var(--nc-ui-space-40) * 8); max-height: calc(var(--nc-ui-space-48) * 8); overflow-y: auto; }
.nc-pop-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: ${o("module-gap")};
  width: 100%;
  min-height: var(--nc-ui-space-32);
  padding: var(--nc-ui-space-5) var(--nc-ui-space-12);
  border: 0;
  background: transparent;
  color: ${o("text")};
  font-size: ${o("body-size")};
  text-align: left;
  cursor: pointer;
}
.nc-pop-item > small { color: ${o("text-sub")}; font-size: ${o("label-size")}; }
.nc-pop-item[aria-current="true"] { font-weight: var(--nc-ui-font-weight-semibold); }
.nc-pop-item:is(:hover, :focus-visible) { background: ${o("surface-raised")}; outline: none; }
.nc-pop-item:focus-visible { box-shadow: inset ${o("rule-strong")} 0 0 ${o("focus-ring")}; }
@media (pointer: coarse) { .nc-pop-item { min-height: ${o("target-min")}; } }
/* 44 px on every pointer (desktop too): a touch band drawn at the 20 px slider pitch; the extra height overlaps the
   gaps, not the rows. */
.nc-field[data-nc-slider] .nc-range {
  height: ${o("target-min")};
  margin-block: calc((${o("slider-pitch")} - ${o("target-min")}) / 2);
}
/* M and S on touch: each a full target-min box (the button paints smaller inside), touching, never overlapping.
   Only on a coarse pointer: on every pointer it made each lane target-min tall on desktop (Rhythm #40). */
@media (pointer: coarse) {
  .nc-ms-wrap { flex-basis: ${o("target-min")}; height: ${o("target-min")}; }
  .nc-ms-wrap + .nc-ms-wrap { margin-inline-start: calc(${o("module-gap")} * -1); }
  /* The ×'s touch target: target-min tall, out to the card's padding on the right; never over maximize. */
  .nc-fx-remove::before { height: max(100%, ${o("target-min")}); right: calc(${o("control-gap")} * -3); }
  .nc-fold-toggle::before {
    content: "";
    position: absolute;
    left: 50%;
    top: 50%;
    width: max(100%, ${o("target-min")});
    height: max(100%, ${o("target-min")});
    transform: translate(-50%, -50%);
  }
  .nc-ms {
    inset: calc((${o("target-min")} - ${o("slider-pitch")}) / 2);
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
  outline: ${o("focus-width")} solid ${o("focus-ring")};
  outline-offset: ${o("hairline")};
}
/* A hit pad grows a control that cannot grow its look to target-min, on every pointer. */
.nc-hit {
  display: block;
  position: absolute;
  pointer-events: auto;
  left: 50%;
  top: 50%;
  width: ${o("target-min")};
  height: ${o("target-min")};
  transform: translate(-50%, -50%);
}
@media (pointer: coarse) {
  .nc-hit { width: ${o("target-min-coarse")}; height: ${o("target-min-coarse")}; }
}
/* nc-ui step editor (openStepEditor): long-press a step for velocity and chance. Sits under the step;
   a bottom sheet at phone widths. Rows are 44 px so the sliders are thumb-sized. */
.nc-step-editor {
  position: fixed;
  z-index: 4;
  display: flex;
  flex-direction: column;
  gap: ${o("module-gap")};
  width: calc(${o("name-width")} * 6);
  max-width: calc(100vw - 2 * ${o("module-gap")});
  padding: ${o("module-gap")};
  background: ${o("surface-page")};
  border: ${o("hairline")} solid ${o("divider")};
  color: ${o("text")};
}
/* The step being edited: a dark ring (as Bass marks its selected pad), full strength, fill unchanged. */
.nc-pad[data-editing="true"], .nc-step-wrap[data-editing="true"] .nc-step {
  outline: ${o("focus-width")} solid ${o("text")};
  outline-offset: ${o("hairline")};
}
.nc-step-editor-scrim[data-placement="sheet"] { z-index: 4; background: ${o("dialog-scrim")}; }
.nc-step-editor[data-placement="sheet"] { z-index: 5; }
.nc-step-editor-head { display: flex; align-items: center; justify-content: space-between; gap: ${o("module-gap")}; }
.nc-step-editor-row {
  display: flex;
  align-items: center;
  gap: ${o("module-gap")};
  min-height: ${o("target-min")};
}
.nc-step-editor-row .nc-label { flex: none; min-width: ${o("name-width")}; }
.nc-step-editor-row .nc-range { flex: 1 1 0; min-width: 0; height: ${o("target-min")}; }
.nc-step-editor-row .nc-readout { flex: none; min-width: ${o("name-width")}; text-align: right; }
.nc-step-editor-done {
  min-width: ${o("target-min")};
  min-height: ${o("target-min")};
  border: 0;
  background: none;
  color: ${o("text")};
  font-family: ${o("font-ui")};
  font-size: ${o("label-size")};
  font-weight: ${o("title-weight")};
  letter-spacing: ${o("label-tracking")};
  text-transform: uppercase;
  cursor: pointer;
  transition: none;
}
.nc-step-editor-done:focus-visible { outline: ${o("focus-width")} solid ${o("focus-ring")}; outline-offset: ${o("hairline")}; }
.nc-step-editor[data-placement="sheet"] {
  left: 0;
  right: 0;
  bottom: 0;
  width: auto;
  max-width: none;
  padding-bottom: calc(${o("module-gap")} + env(safe-area-inset-bottom));
  border-width: ${o("hairline")} 0 0;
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
  gap: ${o("toast-gap")};
  max-width: calc(100vw - 2 * ${o("toast-offset")});
  min-height: ${o("toast-target")};
  padding: 0 0 0 ${o("toast-pad-x")};
  border-radius: ${o("toast-radius")};
  background: ${o("toast-bg")};
  color: ${o("toast-text")};
  font-family: ${o("font-ui")};
  font-size: ${o("toast-font-size")};
  line-height: ${o("label-leading")};
  white-space: nowrap;
  pointer-events: auto;
  opacity: 0;
  transition: opacity ${o("motion-fade")} ${o("motion-fade-easing")};
}
.nc-ui-toast[data-placement="bottom"] { bottom: calc(${o("toast-offset")} + env(safe-area-inset-bottom)); }
.nc-ui-toast[data-placement="top"] { top: calc(${o("toast-offset")} + env(safe-area-inset-top)); }
/* In the Studio (html[data-nc-hosted]) the frame is as tall as its page: toasts and sheets keep to the part you can
   see, which the Studio writes as --nc-host-top / --nc-host-bottom. */
html[data-nc-hosted] .nc-ui-toast[data-placement="bottom"] { bottom: calc(var(--nc-host-bottom, 0px) + ${o("toast-offset")}); }
html[data-nc-hosted] .nc-ui-toast[data-placement="top"] { top: calc(var(--nc-host-top, 0px) + ${o("toast-offset")}); }
html[data-nc-hosted] .nc-step-editor[data-placement="sheet"] { bottom: var(--nc-host-bottom, 0px); }
.nc-ui-toast[data-placement="anchor"] { position: absolute; transform: none; }
.nc-ui-toast[data-state="open"] { opacity: 1; }
.nc-ui-toast[data-state="closing"] {
  opacity: 0;
  pointer-events: none;
  transition: opacity ${o("motion-fade-out")} ${o("motion-fade-out-easing")};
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
  padding: calc(${o("toast-pad-x")} / 2) calc(${o("toast-pad-x")} * 0.75);
  border-radius: ${o("toast-radius")};
  background: ${o("toast-bg")};
  color: ${o("toast-text")};
  font-family: ${o("font-ui")};
  font-size: ${o("toast-font-size")};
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
  min-width: ${o("toast-target")};
  min-height: ${o("toast-target")};
  padding: 0 ${o("toast-pad-x")};
  border: 0;
  background: none;
  color: ${o("toast-action")};
  font: inherit;
  font-weight: ${o("title-weight")};
  letter-spacing: ${o("label-tracking")};
  text-transform: uppercase;
  cursor: pointer;
  transition: none;
}
.nc-ui-toast-action:focus-visible {
  outline: ${o("focus-width")} solid ${o("toast-action")};
  outline-offset: calc(-2 * ${o("focus-width")});
}
.nc-ui-toast-live {
  position: absolute;
  width: ${o("hairline")};
  height: ${o("hairline")};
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
  margin-inline: calc(${o("module-pad")} * -1);
  margin-bottom: calc(${o("module-pad")} * -1);
  border-top: ${o("hairline")} solid ${o("divider")};
}
.nc-module-body[data-nc-layout="console"] > .nc-section { gap: 0; padding-top: ${o("stack-card-pad-y")}; }
.nc-module-body[data-nc-layout="console"] > [data-nc-area="strips"] {
  grid-area: strips;
  flex-direction: row;
  align-items: flex-start;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scrollbar-width: thin;
  padding-inline: ${o("module-pad")} ${o("control-gap")};
  /* The strips run the full height (their own padding): no band above or below them. */
  padding-block: 0;
  /* The channel strips sit on the master's shade (Peter, 2026-10-30): the lightest step of the stack. */
  background: ${o("module-bg-stack-1")};
  ${H("text-sub")}: ${o("module-sub-stack-1")};
  ${H("divider")}: ${o("module-div-stack-1")};
  ${H("slider-track")}: ${o("module-div-stack-1")};
}
/* The fx area is as wide as the cards it shows (Peter, 2026-11-01: "Weird empty slot next to Master slider"): one
   column per shown card, none held empty, so the master sits right after the last card and the strips area (the
   flexible column) takes the rest. A paged area keeps three cards' width (below). */
.nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"] {
  grid-area: fx;
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: ${o("fx-card-width")};
  align-items: stretch;
  padding-top: 0;
}
/* An optional meters section (the Studio's VU meters): after the FX cards, just left of the master, on the master's
   shade with a hairline between them. Without one the column is empty. */
.nc-module-body[data-nc-layout="console"] > [data-nc-area="meters"] {
  grid-area: meters;
  padding: ${o("stack-card-pad-y")} ${o("module-pad")} ${o("module-pad")};
  border-inline-end: ${o("hairline")} solid ${o("module-div-stack-1")};
  background: ${o("module-bg-stack-1")};
  ${H("text-sub")}: ${o("module-sub-stack-1")};
  ${H("divider")}: ${o("module-div-stack-1")};
  ${H("slider-track")}: ${o("module-div-stack-1")};
}
.nc-module-body[data-nc-layout="console"] > [data-nc-area="master"] {
  grid-area: master;
  align-items: center;
  padding-inline: ${o("control-gap")} ${o("module-pad")};
  padding-bottom: ${o("module-pad")};
  background: ${o("module-bg-stack-1")};
  ${H("text-sub")}: ${o("module-sub-stack-1")};
  ${H("divider")}: ${o("module-div-stack-1")};
  ${H("slider-track")}: ${o("module-div-stack-1")};
}
.nc-module-body[data-nc-layout="console"] .nc-ui-fx {
  margin: 0;
  padding: ${o("stack-card-pad-y")} ${o("module-pad")} ${o("module-pad")};
  ${H("text-sub")}: inherit;
  ${H("divider")}: inherit;
  ${H("slider-track")}: inherit;
}
.nc-module-body[data-nc-layout="console"] .nc-ui-fx[data-nc-depth="1"] { --nc-fx-card-bg: ${o("module-bg-adjacent-2")}; background: var(--nc-fx-card-bg); }
.nc-module-body[data-nc-layout="console"] .nc-ui-fx[data-nc-depth="2"] { --nc-fx-card-bg: ${o("module-bg-adjacent-3")}; background: var(--nc-fx-card-bg); }
.nc-module-body[data-nc-layout="console"] .nc-ui-fx[data-nc-depth="3"] { --nc-fx-card-bg: ${o("module-bg-adjacent-4")}; background: var(--nc-fx-card-bg); }
/* In the console a card is a column: a select row gets the same space under it as a slider row. */
.nc-module-body[data-nc-layout="console"] .nc-ui-fx { display: flex; flex-direction: column; gap: ${o("module-gap")}; }
.nc-module-body[data-nc-layout="console"] .nc-ui-fx > .nc-field:not([data-nc-slider]) { padding-bottom: ${o("module-gap")}; }
/* More's rows keep the same leading as the card's own (Peter, 2026-12-11: "the MORE section ... is way too tightly
   designed. Put more vertical space between all the adjusters and dropdown"): a gap under its label and between every
   row, and a dropdown keeps the gap under it, as above. */
.nc-module-body[data-nc-layout="console"] .nc-ui-fx > .nc-ui-more > :not(summary) { margin-top: ${o("module-gap")}; }
.nc-module-body[data-nc-layout="console"] .nc-ui-fx > .nc-ui-more > .nc-field:not([data-nc-slider]) { padding-bottom: ${o("module-gap")}; }
/* Folded cards in a console row (769 px up): a narrow column, the whole column one button. Once any card is folded the
   fx area is a row of its cards' own widths, so the strips get the room back. */
@media (min-width: 769px) {
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"]:has(> .nc-ui-fx[data-nc-folded]) {
    display: flex;
    flex-direction: row;
    align-items: stretch;
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"]:has(> .nc-ui-fx[data-nc-folded]) > .nc-ui-fx { flex: none; width: ${o("fx-card-width")}; }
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
    width: calc(${o("fx-card-width")} * 3);
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"] > .nc-ui-fx[data-nc-max="row"] { grid-column: span 3; }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"]:has(> .nc-ui-fx[data-nc-folded]) > .nc-ui-fx[data-nc-max="row"][data-nc-max="row"] {
    width: calc(${o("fx-card-width")} * 3);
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
    scroll-padding-top: var(--nc-fx-pin-h, ${o("module-gap")});
    /* The foot shade (scroll) shows while there is more below; the card's own colour at the end of its content (local)
       covers it once scrolled to the end, or when nothing overflows. */
    background-image:
      linear-gradient(transparent, var(--nc-fx-card-bg) 70%),
      linear-gradient(transparent, ${o("divider")});
    background-position: bottom, bottom;
    background-size: 100% calc(${o("module-gap")} * 3), 100% ${o("module-gap")};
    background-repeat: no-repeat;
    background-attachment: local, scroll;
  }
  /* The pinned header (or bare name) holds the card's top padding, so nothing scrolls by above it; its fold triangle
     keeps its corner (the header is its containing block now, edge to edge). */
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"]:not(:has(> .nc-ui-fx[data-nc-max="row"])) > .nc-ui-fx:not([data-nc-folded]) > :is(.nc-ui-fx-hd, .nc-ui-fx-name) {
    position: sticky;
    top: 0;
    z-index: 2;
    margin: 0 calc(${o("module-pad")} * -1) calc(${o("module-gap")} * -1);
    padding: ${o("stack-card-pad-y")} ${o("module-pad")} calc(${o("module-gap")} * 2);
    background-color: var(--nc-fx-card-bg);
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"]:not(:has(> .nc-ui-fx[data-nc-max="row"])) > .nc-ui-fx:not([data-nc-folded]) > .nc-eq {
    position: sticky;
    top: var(--nc-fx-hd-h, 0);
    z-index: 1;
    margin-bottom: 0;
    padding-bottom: ${o("control-gap")};
    background-color: var(--nc-fx-card-bg);
    /* The card's colour out to its edges beside the graph (no spread: nothing below it is covered). */
    box-shadow: calc(${o("module-pad")} * -1) 0 0 var(--nc-fx-card-bg), ${o("module-pad")} 0 0 var(--nc-fx-card-bg);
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
    padding-top: ${o("target-min")};
  }
  /* No card folded on this page: three cards' width, a part-filled last page too, so the strips never shift. */
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"][data-nc-paged]:not(:has(> .nc-ui-fx[data-nc-folded]:not([data-nc-off-page]))) {
    min-width: calc(${o("fx-card-width")} * 3);
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"][data-nc-paged] > .nc-ui-fx { flex: none; width: ${o("fx-card-width")}; }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"][data-nc-paged] > .nc-ui-fx[data-nc-off-page][data-nc-off-page][data-nc-off-page] {
    order: -1;
    flex: none;
    width: ${o("fx-card-width")};
    margin-inline-end: calc(${o("fx-card-width")} * -1);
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
    gap: ${o("module-gap")};
    height: ${o("target-min")};
  }
}
/* A chevron button: a full target, a square outline like Moves' buttons, the chevron in ink so it reads at a glance.
   At an end it stays focusable (aria-disabled) and dims by colour. */
.nc-fx-page-btn {
  display: grid;
  place-items: center;
  flex: none;
  width: ${o("target-min")};
  height: ${o("target-min")};
  margin: 0;
  padding: 0;
  border: ${o("hairline")} solid ${o("text-sub")};
  border-radius: ${o("slot-radius")};
  background: transparent;
  color: ${o("text")};
  cursor: pointer;
}
.nc-fx-page-btn:hover:not([aria-disabled="true"]) { border-color: ${o("text")}; }
.nc-fx-page-btn:focus-visible { outline: ${o("focus-width")} solid ${o("focus-ring")}; outline-offset: ${o("hairline")}; }
.nc-fx-page-btn[aria-disabled="true"] { color: ${o("divider")}; border-color: ${o("divider")}; cursor: default; }
.nc-fx-page-icon {
  display: block;
  width: calc(${o("control-gap")} * 2.5);
  height: calc(${o("control-gap")} * 2.5);
  border-style: solid;
  border-color: currentColor;
  border-width: calc(${o("hairline")} * 2) calc(${o("hairline")} * 2) 0 0;
  transform: translateX(calc(${o("control-gap")} * -0.5)) rotate(45deg);
}
.nc-fx-page-btn[data-nc-fx-page="prev"] .nc-fx-page-icon { transform: translateX(calc(${o("control-gap")} * 0.5)) rotate(-135deg); }
.nc-fx-page-count {
  font-size: ${o("label-size")};
  font-weight: ${o("label-weight")};
  letter-spacing: ${o("label-tracking")};
  font-variant-numeric: tabular-nums;
  color: ${o("text")};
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
  --nc-strip-ms-row: ${o("slider-pitch")};
  --nc-strip-knob-row: calc(${o("knob-size")} + ${o("control-gap")} + ${o("label-size")} * ${o("label-leading")});
  position: relative;
  flex: none;
  width: ${o("strip-width")};
  display: grid;
  grid-template-columns: ${o("control-gap")} minmax(0, 1fr) ${o("control-gap")};
  /* Name, Inserts, M/S, sends, pan, the fader body, the readout. */
  grid-template-rows: auto ${o("slider-pitch")} var(--nc-strip-ms-row) var(--nc-strip-knob-row) var(--nc-strip-knob-row) auto auto;
  grid-template-areas: ". hd ." ". hacks ." "ms ms ms" ". sends ." ". pan ." ". body ." ". db .";
  justify-items: center;
  row-gap: ${o("module-gap")};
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
  .nc-strip { --nc-strip-ms-row: ${o("target-min")}; }
}
/* sendsHidden: no sends row (the host's "hide the sends"); give it to every strip so their rows still line up. */
.nc-strip[data-nc-sends-hidden] {
  grid-template-rows: auto ${o("slider-pitch")} var(--nc-strip-ms-row) var(--nc-strip-knob-row) auto auto;
  grid-template-areas: ". hd ." ". hacks ." "ms ms ms" ". pan ." ". body ." ". db .";
}
.nc-strip[data-nc-sends-hidden] > .nc-strip-sends { display: none; }
.nc-strip + .nc-strip { border-inline-start: ${o("hairline")} solid ${o("divider")}; }
/* Channel strips alternate light and dark grey, full height, so a row of identical strips reads apart (Peter,
   2026-10-30); the master keeps the module's shade. */
.nc-strip:not([data-nc-master]) { --nc-strip-ground: var(--nc-strip-shade, ${o("strip-bg")}); background: var(--nc-strip-ground); }
.nc-strip:not([data-nc-master]):nth-child(even of .nc-strip:not([data-nc-master])) { --nc-strip-ground: var(--nc-strip-shade, ${o("strip-alt-bg")}); }
/* A shade a player picked (shade, 1-8; Peter, 2026-11-04): one of eight neutral greys (strip-shade-1..8), in place of
   the alternation. 1 and 2 are the alternation's own greys. On the darker four (5-8) the Inserts word at rest takes
   text-sub, so it keeps its contrast (the lighter hacks grey falls to 2.2:1 there). */
${[1,2,3,4,5,6,7,8].map(a=>`.nc-strip[data-nc-shade="${a}"] { --nc-strip-shade: ${o(`strip-shade-${a}`)}; }`).join(`
`)}
/* A compact knob's centre is the strip's own grey (--nc-strip-ground), not the page's, so it never shows as a dot. On
   3-8 the M and S hairline is mixed from the strip's grey (strip-divider vanishes on the middle greys, and reads as a
   light box on the darkest). */
.nc-strip[data-nc-shade]:not([data-nc-shade="1"]):not([data-nc-shade="2"]):not([data-nc-master]) > .nc-strip-ms { ${H("divider")}: color-mix(in oklab, ${o("text-sub")} 30%, var(--nc-strip-shade)); }
/* …and the knob rings' and the meter's unlit track, which (div-0) vanishes on the middle light greys. */
.nc-strip[data-nc-shade]:not([data-nc-shade="1"]):not([data-nc-shade="2"]):not([data-nc-master]) { ${H("meter-track")}: color-mix(in oklab, ${o("text-sub")} 30%, var(--nc-strip-shade)); }
.nc-strip:is([data-nc-shade="5"], [data-nc-shade="6"], [data-nc-shade="7"], [data-nc-shade="8"]) .nc-hacks:not([aria-pressed="true"]) { color: ${o("text-sub")}; }
.nc-strip:is([data-nc-shade="5"], [data-nc-shade="6"], [data-nc-shade="7"], [data-nc-shade="8"]) .nc-hacks:not([aria-pressed="true"]):hover { color: ${o("text")}; }
/* The strip menu (onShade): a small sheet under the grip, or where the name was right-clicked: "Shade", a row of Auto
   and the eight swatches (the picked one ringed in ink), then Move left / Move right with their keys. Over the page,
   so it never shifts the layout; page ground and a hairline (the kit draws no shadows). */
.nc-strip-menu {
  position: fixed;
  z-index: 20;
  display: flex;
  flex-direction: column;
  gap: ${o("control-gap")};
  min-width: calc(${o("strip-width")} * 2.5);
  padding: calc(${o("control-gap")} * 2) calc(${o("control-gap")} * 2.5);
  border: ${o("hairline")} solid ${o("divider")};
  border-radius: ${o("slot-radius")};
  background: ${o("surface-page")};
  color: ${o("text")};
  font-size: ${o("label-size")};
}
.nc-strip-menu-title { color: ${o("text-sub")}; font-weight: ${o("label-weight")}; letter-spacing: ${o("label-tracking")}; text-transform: uppercase; }
.nc-strip-menu-shades { display: flex; gap: ${o("control-gap")}; margin-bottom: ${o("control-gap")}; }
.nc-strip-menu-shades > button {
  flex: none;
  min-width: calc(${o("control-gap")} * 4.5);
  height: calc(${o("control-gap")} * 4.5);
  margin: 0;
  padding: 0 ${o("hairline")};
  border: ${o("hairline")} solid ${o("divider")};
  border-radius: ${o("slot-radius")};
  background: var(--nc-swatch, transparent);
  color: ${o("text-sub")};
  font: inherit;
  font-size: ${o("scale-size")};
  cursor: pointer;
}
.nc-strip-menu-shades > button[aria-checked="true"] { outline: calc(${o("hairline")} * 2) solid ${o("text")}; outline-offset: ${o("hairline")}; color: ${o("text")}; }
.nc-strip-menu-shades > button:focus-visible { outline: ${o("focus-width")} solid ${o("focus-ring")}; outline-offset: ${o("hairline")}; }
.nc-strip-menu-item {
  display: flex;
  justify-content: space-between;
  gap: calc(${o("control-gap")} * 3);
  margin: 0;
  padding: ${o("control-gap")} 0;
  border: 0;
  border-top: ${o("hairline")} solid ${o("divider")};
  background: transparent;
  color: ${o("text")};
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.nc-strip-menu-item:disabled { color: ${o("text-sub")}; cursor: default; }
.nc-strip-menu-item > kbd { font: inherit; color: ${o("text-sub")}; }
.nc-strip-menu-item:focus-visible { outline: ${o("focus-width")} solid ${o("focus-ring")}; outline-offset: calc(${o("focus-width")} * -1); }
@media (pointer: coarse) {
  .nc-strip-menu-shades > button { min-width: calc(${o("target-min")} * 0.7); height: calc(${o("target-min")} * 0.7); }
  .nc-strip-menu-item { min-height: ${o("target-min")}; align-items: center; }
}
.nc-module-body[data-nc-layout="console"] > [data-nc-area="strips"] > .nc-strip {
  align-self: stretch;
  padding-block: ${o("stack-card-pad-y")} ${o("module-pad")};
}
.nc-module-body[data-nc-layout="console"] > [data-nc-area="strips"] > .nc-strip-add { margin-block: ${o("stack-card-pad-y")} ${o("module-pad")}; }
.nc-strip[data-nc-master] { width: ${o("strip-width-master")}; }
/* Name row: the name, and the remove × when the strip can be removed. */
.nc-strip-hd { display: flex; align-items: baseline; justify-content: center; gap: ${o("control-gap")}; max-width: 100%; min-width: 0; }
.nc-strip-remove {
  position: relative;
  flex: none;
  padding: 0;
  border: 0;
  background: transparent;
  color: ${o("text-sub")};
  font-family: ${o("font-readout")};
  font-size: ${o("label-size")};
  line-height: 1;
  cursor: pointer;
  transition-property: color;
  transition-duration: ${o("transition-feedback")};
}
.nc-strip-remove::before { content: ""; position: absolute; inset: calc(${o("control-gap")} * -1); }
.nc-strip-remove:hover { color: ${o("danger")}; }
.nc-strip-remove:focus-visible { outline: ${o("focus-width")} solid ${o("focus-ring")}; outline-offset: ${o("hairline")}; }
.nc-strip-name {
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: ${o("label-size")};
  font-weight: ${o("label-weight")};
  letter-spacing: ${o("label-tracking")};
  text-transform: uppercase;
  color: ${o("text")};
}
.nc-strip[data-silent="true"] .nc-strip-name, .nc-strip[data-silent="true"] .nc-strip-db { color: ${o("text-sub")}; }
/* Minimize (onFold): the fold triangle in the top-left corner, above the name; the name row and its × as before, so a
   minimize click can't land on remove. Folded, the strip is a narrow column on the same rows (meters still line up): the
   ◀ in the corner, the name row kept but unseen, M and S stacked over the Inserts and M/S rows, then the name read bottom to top under a small mark in the
   fader cap's colour (one button, the FX fold's look) beside a thin meter. At once: no motion. */
/* The triangle sits in the strip's top-left corner, above the name; folded, centred over the column. */
.nc-strip > [data-nc-strip-hide] { position: absolute; top: ${o("control-gap")}; left: ${o("control-gap")}; z-index: 1; }
.nc-strip[data-nc-folded] > [data-nc-strip-hide] { left: 50%; transform: translateX(-50%); }
/* Move (onMove): a grip of six dots in the top-right corner, across from the triangle, in text-sub (ink on hover), so a
   strip says it can be dragged. touch-action none: a drag from the grip moves the strip at once on touch, never the
   page. Not on a folded strip (its column is the handle there). */
.nc-strip > [data-nc-strip-grip] {
  position: absolute;
  top: ${o("control-gap")};
  right: ${o("control-gap")};
  /* Over the next strip's fold triangle, whose touch target reaches back across the strips' edge. */
  z-index: 2;
  display: inline-flex;
  margin: 0;
  padding: ${o("hairline")};
  border: 0;
  background: transparent;
  color: ${o("text-sub")};
  line-height: 1;
  cursor: grab;
  touch-action: none;
}
.nc-strip > [data-nc-strip-grip]:hover { color: ${o("text")}; }
.nc-strip > [data-nc-strip-grip]:active { cursor: grabbing; }
.nc-strip > [data-nc-strip-grip]:focus-visible { outline: ${o("focus-width")} solid ${o("focus-ring")}; outline-offset: ${o("hairline")}; }
.nc-strip-grip-dots {
  display: block;
  width: calc(${o("control-gap")} * 1.5);
  height: calc(${o("control-gap")} * 2.25);
  background: radial-gradient(circle, currentColor ${o("hairline")}, transparent calc(${o("hairline")} * 1.5)) 0 0 / calc(${o("control-gap")} * 0.75) calc(${o("control-gap")} * 0.75);
}
.nc-strip[data-nc-folded] > [data-nc-strip-grip] { display: none; }
@media (pointer: coarse) {
  .nc-strip > [data-nc-strip-grip]::before {
    content: "";
    position: absolute;
    right: calc(${o("control-gap")} * -1);
    top: calc(${o("control-gap")} * -1);
    width: calc(${o("target-min")} / 2);
    height: calc(${o("target-min")} / 2);
  }
}
/* Folded: no gutters, and M and S take the Inserts, M/S and sends rows (sends hidden: the pan row) as one area, so the
   two fit stacked at full size with the rows unchanged. */
.nc-strip[data-nc-folded] {
  width: ${o("strip-fold-width")};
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
  grid-template-rows: auto var(--nc-strip-knob-row) ${o("slider-pitch")} var(--nc-strip-ms-row) var(--nc-strip-knob-row) var(--nc-strip-knob-row) auto auto;
  grid-template-areas: ". hd ." ". trim ." ". hacks ." "ms ms ms" ". sends ." ". pan ." ". body ." ". db .";
}
.nc-strip[data-nc-trim][data-nc-sends-hidden] {
  grid-template-rows: auto var(--nc-strip-knob-row) ${o("slider-pitch")} var(--nc-strip-ms-row) var(--nc-strip-knob-row) auto auto;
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
  grid-auto-columns: ${o("slider-pitch")};
  grid-auto-rows: ${o("slider-pitch")};
  gap: ${o("module-gap")};
  align-self: start;
  justify-self: center;
}
/* Touch: each folded M and S as wide as the column and target-min tall, touching (after the rule above, so it wins). */
@media (pointer: coarse) {
  .nc-strip[data-nc-folded] > .nc-strip-ms { grid-auto-columns: minmax(0, 1fr); grid-auto-rows: ${o("target-min")}; gap: 0; justify-self: stretch; }
}
.nc-strip[data-nc-folded] > .nc-strip-body {
  grid-template-columns: auto auto;
  column-gap: ${o("control-gap")};
}
.nc-strip[data-nc-folded] .nc-strip-body > .nc-strip-fold { display: flex; grid-column: 1; grid-row: 1 / span 2; width: auto; }
.nc-strip[data-nc-folded] .nc-strip-body > .nc-meter { grid-column: 2; }
.nc-strip[data-nc-folded] .nc-meter-bar { width: ${o("control-gap")}; }
.nc-strip-fold { gap: ${o("control-gap")}; }
.nc-strip-fold > .nc-ui-fx-fold-name { font-size: ${o("label-size")}; font-weight: ${o("label-weight")}; letter-spacing: ${o("label-tracking")}; text-transform: uppercase; }
.nc-strip[data-silent="true"] .nc-strip-fold > .nc-ui-fx-fold-name { color: ${o("text-sub")}; }
/* Folded with a pan: a tiny track with a dot where the pan sits (--nc-strip-pan, −1..1). */
.nc-strip-fold-pan {
  position: relative;
  flex: none;
  width: ${o("fader-cap-height")};
  height: ${o("control-gap")};
  background: linear-gradient(${o("divider")}, ${o("divider")}) center / 100% ${o("hairline")} no-repeat;
}
.nc-strip-fold-pan[hidden] { display: none; }
.nc-strip-fold-pan::after {
  content: "";
  position: absolute;
  top: 0;
  left: calc((var(--nc-strip-pan, 0) + 1) / 2 * (100% - ${o("control-gap")}));
  width: ${o("control-gap")};
  height: ${o("control-gap")};
  border-radius: 50%;
  background: ${o("text-sub")};
}
.nc-strip-fold-cap {
  flex: none;
  width: ${o("fader-cap-height")};
  height: ${o("control-gap")};
  background: var(--nc-strip-cap, ${o("fader-cap")});
}
/* M and S: an explicit two-column grid (never flex with overlapping margins), centred at the slider pitch; on touch
   it fills the strip's full width (the gutters too), two target-min boxes side by side, touching, nothing past the
   strip's edges. The kit's hit pads take any width short of target-min (the divider hairline) outward. */
.nc-strip-ms {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: ${o("slider-pitch")};
  grid-template-rows: ${o("slider-pitch")};
  column-gap: ${o("control-gap")};
  justify-self: center;
  align-self: start;
}
.nc-strip > .nc-strip-ms > .nc-ms-wrap { margin: 0; width: auto; }
/* The master's Sends button (onSendsView): Inserts' twin in the M/S row, the strip's width, the slider pitch tall. */
.nc-strip > .nc-strip-ms:has(> .nc-sends-view-wrap) { grid-auto-columns: minmax(0, 1fr); justify-self: stretch; }
.nc-strip > .nc-strip-ms > .nc-sends-view-wrap { grid-column: 1 / -1; height: ${o("slider-pitch")}; }
.nc-strip > .nc-strip-ms > .nc-sends-view-wrap > .nc-sends-view { inset-inline: ${o("control-gap")}; width: auto; }
@media (pointer: coarse) {
  .nc-strip-ms { grid-auto-columns: minmax(0, 1fr); grid-template-rows: ${o("target-min")}; column-gap: 0; justify-self: stretch; }
}
/* M and S on a channel strip: the kit's outlined squares, their hairline the one for the strip's own shade
   (strip-divider). The console's body hands its stack-1 hairline down, a near match for the light strip (gone there)
   but lighter than the alternate one (a light box there), so M and S showed boxes on every other strip only. */
.nc-strip:not([data-nc-master]) > .nc-strip-ms { ${H("divider")}: ${o("strip-divider")}; }
/* Hacks: a full-width toggle above M and S, in mixed case and a lighter grey (Peter); pressed while the console's fx area shows this strip's stack. */
.nc-strip-hacks { display: flex; width: 100%; height: ${o("slider-pitch")}; }
.nc-hacks-wrap { position: relative; flex: 1 1 auto; height: ${o("slider-pitch")}; }
.nc-hacks {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  padding: 0;
  /* A light outline at rest, the same on every strip (Peter, 2026-11-01: the box only says the stack has effects):
     text-sub at 50% over the strip hairline; text-sub on hover, so it still reads as a button. */
  border: ${o("hairline")} solid color-mix(in oklab, ${o("text-sub")} 50%, ${o("strip-divider")});
  border-radius: ${o("slot-radius")};
  background: transparent;
  color: ${o("strip-hacks-text")};
  font-size: ${o("label-size")};
  font-weight: ${o("label-weight")};
  /* Stated, not left out: an older bundled copy of the kit (an app's fallback layer) set uppercase and tracking. */
  letter-spacing: normal;
  text-transform: none;
  cursor: pointer;
  transition: none;
}
.nc-hacks:hover { color: ${o("text")}; border-color: ${o("text-sub")}; }
/* hacksEmpty (no effects in the stack): the plain word, no box, hover too; still a button with its focus ring. */
.nc-hacks[data-nc-empty]:not([aria-pressed="true"]) { border-color: transparent; }
.nc-hacks[aria-pressed="true"] {
  background: ${o("fader-cap-master")};
  border-color: ${o("fader-cap-master")};
  color: ${o("surface-page")};
}
.nc-hacks:focus-visible { outline: ${o("focus-width")} solid ${o("focus-ring")}; outline-offset: ${o("hairline")}; }
.nc-strip-sends { display: flex; align-items: flex-start; gap: ${o("module-gap")}; }
/* Pan: one compact bipolar knob, centred, in its own row (empty on the master, so the faders line up). */
.nc-strip-pan { display: flex; justify-content: center; align-items: flex-start; }
.nc-field[data-nc-compact] {
  flex-direction: column-reverse;
  align-items: center;
  gap: ${o("control-gap")};
}
.nc-field[data-nc-compact] .nc-label { min-width: 0; line-height: ${o("label-leading")}; }
.nc-field[data-nc-compact] .nc-readout { display: none; }
/* A compact knob draws its amount: a ring over its 270° travel, filled in the meter blue up to the value. */
.nc-field[data-nc-compact] .nc-knob {
  border: 0;
  background:
    radial-gradient(closest-side, var(--nc-strip-ground, ${o("surface-page")}) 70%, transparent 72%),
    conic-gradient(from 225deg, ${o("meter-fill")} calc(var(--knob-turn, 0) * 1deg), ${o("meter-track")} 0 270deg, transparent 0);
}
/* A bipolar knob (pan) fills from the top of its travel (the centre) to the value, either way. */
.nc-field[data-nc-compact][data-nc-bipolar] .nc-knob {
  background:
    radial-gradient(closest-side, var(--nc-strip-ground, ${o("surface-page")}) 70%, transparent 72%),
    conic-gradient(from 225deg, ${o("meter-track")} calc(var(--knob-from, 135) * 1deg), ${o("meter-fill")} 0 calc(var(--knob-to, 135) * 1deg), ${o("meter-track")} 0 270deg, transparent 0);
}
/* Its value ("C", "L 30") shows in the label's place while hovered, focused or dragged; no motion. */
.nc-field[data-nc-compact][data-nc-bipolar] .nc-readout {
  order: -1;
  flex: none;
  width: auto;
  min-width: max-content;
  max-width: none;
  text-align: center;
  font-size: ${o("label-size")};
  line-height: ${o("label-leading")};
  white-space: nowrap;
}
.nc-field[data-nc-compact][data-nc-bipolar]:is(:hover, :focus-within, [data-nc-dragging]) .nc-label { display: none; }
.nc-field[data-nc-compact][data-nc-bipolar]:is(:hover, :focus-within, [data-nc-dragging]) .nc-readout { display: block; }
/* Its mark starts at the bottom of the travel (7:30) and turns 270° to 4:30, along the ring. */
.nc-field[data-nc-compact] .nc-knob-mark { transform: rotate(calc((var(--knob-turn, 0) - 135) * 1deg)); }
.nc-strip-body {
  display: grid;
  grid-template-columns: ${o("fader-cap-width")} auto auto;
  grid-template-rows: ${o("clip-size")} ${o("fader-height")};
  justify-content: center;
  column-gap: ${o("control-gap")};
  row-gap: ${o("control-gap")};
  padding-block: calc(${o("fader-cap-height")} / 2);
}
.nc-strip-body > .nc-fader { grid-column: 1; grid-row: 2; }
.nc-strip-body > .nc-scale { grid-column: 2; grid-row: 2; }
.nc-strip-body > .nc-meter { grid-column: 3; grid-row: 1 / span 2; }
/* The dB scale between fader and meter: faint mono labels, each centred on its level. */
.nc-scale {
  position: relative;
  width: 3ch;
  font-family: ${o("font-readout")};
  font-size: ${o("scale-size")};
  font-variant-numeric: tabular-nums;
  color: ${o("text-sub")};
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
  width: ${o("fader-cap-width")};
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
  width: ${o("rule-strong")};
  transform: translateX(-50%);
  background: ${o("fader-track")};
}
.nc-fader-cap {
  position: absolute;
  left: 0;
  width: 100%;
  height: ${o("fader-cap-height")};
  top: calc((1 - var(--fader-pos, 0)) * 100%);
  transform: translateY(-50%);
  background: ${o("fader-cap")};
  transition: none;
}
.nc-fader-cap::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: ${o("hairline")};
  transform: translateY(-50%);
  background: ${o("fader-cap-line")};
}
/* A host can colour a channel's fader cap with --nc-strip-cap (Peter, 2026-10-31: the Studio uses each instrument's
   own colour, muted). The kit names no instrument colours. Unset, the cap stays ink; the master stays accent. */
.nc-strip .nc-fader-cap { background: var(--nc-strip-cap, ${o("fader-cap")}); }
.nc-fader[data-dragging="true"] .nc-fader-cap { background: ${o("accent")}; }
/* The master's cap in Prussian blue (Peter, 2026-10-30): the master reads apart from the channels at a glance. */
.nc-module-body[data-nc-layout="console"] > [data-nc-area="master"] .nc-fader-cap { background: ${o("fader-cap-master")}; }
.nc-fader:focus-visible { outline: ${o("focus-width")} solid ${o("focus-ring")}; outline-offset: ${o("control-gap")}; }
/* The level meter: peak over RMS in the lighter Prussian blue, a hold line, a clip light on top. It follows the audio
   every frame (transforms written by the meter's own ballistics), so nothing here transitions. */
.nc-meter {
  display: grid;
  grid-template-rows: subgrid;
  row-gap: ${o("control-gap")};
  justify-items: stretch;
}
.nc-meter-clip {
  position: relative;
  display: block;
  height: ${o("clip-size")};
  padding: 0;
  border: 0;
  background: ${o("meter-track")};
  cursor: pointer;
  transition: none;
}
.nc-meter-clip::before {
  content: "";
  position: absolute;
  inset: calc(${o("control-gap")} * -1);
}
.nc-meter-clip[data-lit="true"] { background: ${o("meter-clip")}; }
.nc-meter-clip:focus-visible { outline: ${o("focus-width")} solid ${o("focus-ring")}; outline-offset: ${o("hairline")}; }
.nc-meter-bars { display: flex; gap: ${o("hairline")}; height: 100%; }
.nc-meter-bar {
  position: relative;
  width: ${o("meter-width")};
  height: 100%;
  overflow: hidden;
  background: ${o("meter-track")};
}
.nc-meter-peak, .nc-meter-rms {
  position: absolute;
  inset: 0;
  transform-origin: bottom;
  transform: scaleY(0);
  transition: none;
}
.nc-meter-peak { background: ${o("meter-peak")}; }
.nc-meter-rms { background: ${o("meter-fill")}; }
.nc-meter-hold {
  position: absolute;
  inset: 0;
  border-top: ${o("rule-strong")} solid ${o("meter-hold-mark")};
  transform: translateY(100%);
  transition: none;
}
.nc-meter-hold[data-off="true"] { visibility: hidden; }
/* An FX card's level meter (fx-level.js): two thin bars beside the switch, in (left) and out (right), on the card's own
   divider. Fixed size, so it never moves the header; the loop writes transforms, so nothing transitions. A bypassed
   card dims it by colour; the hot colour (ASTRID's title orange) shows only within 1 dB of full scale. Folded, it sits at the foot of the
   column and gives way when there is no room. */
.nc-fx-level { display: inline-flex; flex: none; align-items: stretch; gap: ${o("hairline")}; height: ${o("fx-level-height")}; }
.nc-fx-level-bar { position: relative; width: ${o("fx-level-bar")}; overflow: hidden; background: ${o("divider")}; }
.nc-fx-level[data-nc-rows="1"] > [data-nc-level="out"] { display: none; }
.nc-fx-level-fill {
  position: absolute;
  inset: 0;
  transform-origin: bottom;
  transform: scaleY(0);
  background: ${o("fx-level-in")};
  transition: none;
}
[data-nc-level="out"] > .nc-fx-level-fill { background: ${o("fx-level-out")}; }
[data-nc-dim="true"] .nc-fx-level-fill { background: ${o("text-sub")}; }
.nc-fx-level-fill[data-clip="true"], [data-nc-dim="true"] .nc-fx-level-fill[data-clip="true"] { background: ${o("fx-level-hot")}; }
.nc-ui-fx-fold > .nc-fx-level { margin-top: auto; height: auto; flex: 0 1 ${o("fx-level-fold-length")}; min-height: 0; }
.nc-strip-db {
  min-width: 0;
  max-width: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  font-family: ${o("font-readout")};
  font-size: ${o("readout-size")};
  font-variant-numeric: tabular-nums;
  color: ${o("text")};
  white-space: nowrap;
  cursor: default;
  transition: none;
}
.nc-strip-db:not(:disabled) { cursor: text; }
.nc-strip-db:hover { text-decoration: underline; text-decoration-color: ${o("divider")}; text-underline-offset: ${o("control-gap")}; }
/* The type-in: the readout opened as a field, the same size and font, an accent hairline under it. */
.nc-strip-db-input {
  width: 100%;
  min-width: 0;
  padding: 0;
  border: 0;
  border-bottom: ${o("hairline")} solid ${o("accent")};
  border-radius: 0;
  background: transparent;
  color: ${o("text")};
  font-family: ${o("font-readout")};
  font-size: ${o("readout-size")};
  font-variant-numeric: tabular-nums;
  text-align: center;
}
.nc-strip-db-input:focus-visible { outline: none; }
/* The add slot: a ghost strip after the last channel, "+ Add" over a select of what can be added. */
.nc-strip-add {
  position: relative;
  flex: none;
  align-self: stretch;
  width: ${o("strip-width")};
  margin-inline-start: ${o("module-gap")};
  border: ${o("hairline")} dashed ${o("divider")};
  color: ${o("text-sub")};
  transition-property: color, border-color;
  transition-duration: ${o("transition-feedback")};
}
.nc-strip-add:hover, .nc-strip-add:focus-within { color: ${o("text")}; border-color: ${o("text-sub")}; }
.nc-strip-add-face {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${o("control-gap")};
  pointer-events: none;
}
.nc-strip-add-plus { font-family: ${o("font-readout")}; font-size: ${o("title-size-slim")}; line-height: 1; }
.nc-strip-add-label {
  font-size: ${o("label-size")};
  font-weight: ${o("label-weight")};
  letter-spacing: ${o("label-tracking")};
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
  font-size: ${o("body-size")};
}
.nc-strip-add:has(.nc-strip-add-select:focus-visible) { outline: ${o("focus-width")} solid ${o("focus-ring")}; outline-offset: ${o("hairline")}; }
.nc-strip-db:focus-visible { outline: ${o("focus-width")} solid ${o("focus-ring")}; outline-offset: ${o("hairline")}; }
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
    border-top: ${o("hairline")} solid ${o("module-div-stack-1")};
  }
  /* Phones: the master as narrow as a channel strip, so the strips keep the room. */
  .nc-strip[data-nc-master] { width: ${o("strip-width")}; }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="master"] { padding-inline: 0; }
}
@media (min-width: 1024px) {
  .nc-module-body[data-nc-layout="console"] {
    margin-inline: calc(${o("module-pad-x-desktop")} * -1);
    margin-bottom: calc(${o("module-pad-y-desktop")} * -1);
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="strips"] {
    padding-inline-start: ${o("module-pad-x-desktop")};
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="strips"] > .nc-strip {
    padding-bottom: ${o("module-pad-y-desktop")};
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="strips"] > .nc-strip-add {
    margin-bottom: ${o("module-pad-y-desktop")};
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="master"] {
    padding-inline-end: ${o("module-pad-x-desktop")};
    padding-bottom: ${o("module-pad-y-desktop")};
  }
  .nc-module-body[data-nc-layout="console"] .nc-ui-fx {
    margin: 0;
    padding: ${o("stack-card-pad-y")} ${o("module-pad-x-desktop")} ${o("module-pad-y-desktop")};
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
  background: ${o("accent")};
  font-family: ${o("font-ui")};
  pointer-events: none;
}
@media (min-width: 768px) {
  .nc-page { padding: ${o("page-pad-y-md")} ${o("page-pad-x-md")}; }
  .nc-page-hd { flex-direction: row; align-items: flex-end; justify-content: space-between; padding-bottom: ${o("page-head-gap-md")}; }
  .nc-page-hd::before { top: calc(${o("page-pad-y-md")} * -1); left: calc(${o("page-pad-x-md")} * -1); right: calc(${o("page-pad-x-md")} * -1); }
}
/* A minimized full-width module (compact, e.g. the Studio's Mix): one slim bar at every width, title, then the summary
   on one line (cut with an ellipsis), then the index. Overrides the column-wise slim of side-by-side modules. */
.nc-module[data-nc-compact][data-nc-slim] {
  display: flex !important;
  flex-direction: row;
  align-items: center;
  gap: ${o("header-gap")};
  padding-inline: ${o("module-pad")};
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
html[data-nc-hosted] .nc-page { padding-top: ${o("module-gap")}; min-height: 0; }
html[data-nc-hosted] .nc-page-hd {
  flex-direction: row;
  align-items: center;
  justify-content: flex-end;
  padding-bottom: ${o("module-gap")};
}
html[data-nc-hosted] .nc-page-hd::before { display: none; }
html[data-nc-hosted] .nc-page-hd > :first-child { display: none; }
html[data-nc-hosted] .nc-page-body { padding-top: ${o("module-gap")}; }
/* Tablets (769-1023 px): the same 2 x 5 slot grid as phones and desktop; one row of 10 drew 14 px slots here. */
@media (min-width: 769px) and (max-width: 1023px) {
  .nc-slot-line { flex-wrap: wrap; }
  .nc-snap-row {
    flex: 1 0 100%;
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: ${o("control-gap")};
  }
  .nc-snap-wrap { width: 100%; max-width: none; height: ${o("target-min")}; }
  .nc-snap { font-size: ${o("readout-size")}; }
  .nc-snap-wrap > .nc-hit { display: none; }
}
@media (min-width: 1024px) {
  .nc-page-body { padding-top: ${o("page-body-gap-lg")}; }
}
@media (min-width: 1280px) {
  .nc-page { padding-inline: ${o("page-pad-x-xl")}; }
  .nc-page-hd::before { left: calc(${o("page-pad-x-xl")} * -1); right: calc(${o("page-pad-x-xl")} * -1); }
}
@media (min-width: 1024px) {
  .nc-stack[data-nc-layout="adjacent"] {
    display: grid;
    grid-template-columns: var(--astrid-cols);
    align-items: stretch;
  }
  .nc-stack[data-nc-layout="adjacent"] > .nc-module {
    border-bottom: 0;
    border-inline-end: ${o("hairline")} solid ${o("divider")};
  }
  .nc-stack[data-nc-layout="adjacent"] > .nc-module:last-child { border-inline-end: 0; }
  .nc-module { padding: ${o("module-pad-y-desktop")} ${o("module-pad-x-desktop")}; }
  /* Desktop slots (item C): Bass's 2 x 5 grid across the column, each slot as tall as the Pattern buttons
     (target-min). One row of 10 left each slot 19 px wide at 1280 and 16 px at 1024. */
  .nc-slot-line { flex-wrap: wrap; }
  .nc-snap-row {
    flex: 1 0 100%;
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: ${o("control-gap")};
  }
  .nc-snap-wrap {
    width: 100%;
    max-width: none;
    height: ${o("target-min")};
  }
  .nc-snap { font-size: ${o("readout-size")}; }
  .nc-snap-wrap > .nc-hit { display: none; }
  .nc-section[data-nc-inset="true"] {
    margin-inline: calc(${o("module-pad-x-desktop")} * -1);
    margin-bottom: calc(${o("module-pad-y-desktop")} * -1);
    padding: ${o("module-pad-y-desktop")} ${o("module-pad-x-desktop")};
  }
  .nc-section[data-nc-panel="true"] {
    margin-inline: calc(${o("module-pad-x-desktop")} * -1);
    margin-bottom: calc(${o("module-pad-y-desktop")} * -1);
    padding: ${o("module-pad-y-desktop")} ${o("module-pad-x-desktop")};
  }
  .nc-panel-body {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    column-gap: ${o("module-pad-x-desktop")};
  }
  .nc-module[data-nc-slim] {
    display: block;
    padding-inline: ${o("module-pad-x-slim")};
  }
  .nc-module[data-nc-slim] .nc-module-hd { display: flex; }
  .nc-module[data-nc-slim] .nc-module-hd,
  .nc-module[data-nc-slim] .nc-slim {
    flex-direction: column;
    align-items: flex-start;
  }
  .nc-module[data-nc-slim] .nc-slim { margin-top: ${o("module-gap")}; }
  .nc-module[data-nc-slim] .nc-slim-lines { white-space: normal; }
  .nc-ui-fx {
    margin-inline: calc(${o("module-pad-x-desktop")} * -1);
    padding-inline: ${o("module-pad-x-desktop")};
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
    border-bottom: ${o("hairline")} solid ${o("divider")};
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
    gap: ${o("module-gap")};
    padding-block: ${o("control-gap")};
    background: ${o("surface-page")};
    border-bottom: ${o("hairline")} solid ${o("divider")};
  }
  .nc-pads {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: ${o("module-gap")};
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
    max-width: ${o("slot-span")};
    height: ${o("slot-block")};
    justify-self: center;
  }
  .nc-snap { font-size: ${o("readout-size")}; }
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
${ii("")}
}
@media (max-width: 1023px) {
${ii("html[data-nc-landscape] ")}
}
/* Phone-only groups fold on phones: portrait, a landscape phone, and a Studio frame on a landscape phone. */
@media (max-width: 768px) {
${va("")}
}
@media (orientation: landscape) and (max-height: 500px) and (max-width: 1023px) {
${va("")}
}
@media (max-width: 1023px) {
${va("html[data-nc-landscape] ")}
}
/* Filled panels (data-nc-fill on <html>, Peter 2026-11-19), an option over any skin: the page is a darker ground,
   each module a raised card (an inset ring of the ground makes the gutter, so nothing moves), empty steps are soft
   solid cells instead of outlines, and a host may wash each console strip in its instrument's colour (a custom
   property it sets on the strip; README, Filled panels). A strip with a shade the player picked keeps that shade. */
:root[data-nc-fill], :root[data-nc-fill] body { background: ${o("fill-rack")}; }
:root[data-nc-fill] .nc-module,
:root[data-nc-fill] .nc-module[data-nc-place][data-nc-shade] {
  background: ${o("fill-panel")};
  border-radius: ${o("fill-radius")};
  box-shadow: inset 0 0 0 ${o("fill-gutter")} ${o("fill-rack")};
}
:root[data-nc-fill] .nc-module[data-nc-place="stack"] > .nc-module-hd { border-radius: ${o("fill-radius")} ${o("fill-radius")} 0 0; }
:root[data-nc-fill] .nc-step:not([aria-pressed="true"]):not([data-out="true"]) {
  background: ${o("fill-cell")};
  border-color: ${o("fill-cell")};
  border-radius: ${o("fill-cell-radius")};
}
:root[data-nc-fill] .nc-step[aria-pressed="true"] { border-radius: ${o("fill-cell-radius")}; }
:root[data-nc-fill] .nc-step[data-bar="true"]:not([aria-pressed="true"]):not([data-out="true"]) { border-bottom-color: ${o("rhythm.bar-accent")}; }
:root[data-nc-fill] .nc-strip:not([data-nc-master]):not([data-nc-shade]),
:root[data-nc-fill] .nc-strip:not([data-nc-master]):not([data-nc-shade]):nth-child(even of .nc-strip:not([data-nc-master])) {
  --nc-strip-ground: color-mix(in srgb, var(--nc-strip-identity, ${o("fill-panel")}) 9%, ${o("fill-panel")});
  border-radius: ${o("fill-radius")};
}
:root[data-nc-fill][data-nc-theme="dark"] .nc-strip:not([data-nc-master]):not([data-nc-shade]),
:root[data-nc-fill][data-nc-theme="dark"] .nc-strip:not([data-nc-master]):not([data-nc-shade]):nth-child(even of .nc-strip:not([data-nc-master])) {
  --nc-strip-ground: color-mix(in srgb, var(--nc-strip-identity, ${o("fill-panel")}) 14%, ${o("fill-panel")});
}
@media (prefers-color-scheme: dark) {
  :root[data-nc-fill]:not([data-nc-theme="light"]) .nc-strip:not([data-nc-master]):not([data-nc-shade]),
  :root[data-nc-fill]:not([data-nc-theme="light"]) .nc-strip:not([data-nc-master]):not([data-nc-shade]):nth-child(even of .nc-strip:not([data-nc-master])) {
    --nc-strip-ground: color-mix(in srgb, var(--nc-strip-identity, ${o("fill-panel")}) 14%, ${o("fill-panel")});
  }
}
:root[data-nc-fill] .nc-strip + .nc-strip { border-inline-start-color: ${o("fill-panel")}; }
@media (prefers-reduced-motion: reduce) {
  .nc-btn, .nc-btn:active, .nc-toggle, .nc-seg > button, .nc-sparkle, .nc-sparkle-btn, .nc-sparkle-btn:active,
  .nc-ui-toast, .nc-ui-toast[data-state="closing"], .nc-ui-switch, .nc-select,
  .nc-meter, .nc-meter-fill, .nc-step[data-playhead="true"], .nc-fader-cap, .nc-meter-clip, .nc-ui-fx, .nc-ui-fx-fold, .nc-strip, .nc-eq-node::after, .nc-fx-max-icon > i, .nc-fold-tri {
    transition: none;
    animation: none;
  }
  .nc-snap[data-queued="true"][data-pulse="true"] {
    outline-color: ${o("accent-faint")};
    background: transparent;
    box-shadow: inset 0 calc(-1 * ${o("focus-width")} * 2) 0 ${o("accent-faint")};
  }
}
`}var ya=null,tp="nc-ui-fallback";function tl(e=globalThis.document){if(!e?.documentElement||(e.documentElement,ya&&ya.ownerDocument===e))return;let t=e.createElement("style");t.dataset.ncKit="",t.textContent=`@layer ${tp} {
${ep()}
}
`,e.head.append(t),ya=t}var np=new URL("/calliope/assets/confirm-DwyQU4Nn.css",import.meta.url).href,ap=e=>{let t=e.querySelector?.("link[data-nc-ui-confirm]");return!t&&e.head&&(t=e.createElement("link"),t.rel="stylesheet",t.href=np,t.dataset.ncUiConfirm="",t.ncWait=new Promise(n=>{let a=()=>{t.ncWait=null,n()};t.onload=a,t.onerror=a}),e.head.append(t)),t?.ncWait};typeof document<"u"&&ap(document);function nl(e={}){let t=e.doc??globalThis.document,n=t.createElement("button");n.type="button",n.className="nc-ui-switch",n.setAttribute("role","switch"),e.id&&(n.id=e.id),e.labelledBy?n.setAttribute("aria-labelledby",e.labelledBy):e.label&&n.setAttribute("aria-label",e.label);let a=t.createElement("span");a.className="nc-ui-switch-text",a.setAttribute("aria-hidden","true");let r=t.createElement("span");r.dataset.ncOn="",r.textContent=e.onText??"On";let i=t.createElement("span");i.dataset.ncOff="",i.textContent=e.offText??"Off",a.append(r,i),n.append(a);let s=!1,l=d=>{s=d===!0,n.setAttribute("aria-checked",s?"true":"false")};l(e.checked);let c=()=>{l(!s),e.onChange?.(s)};return n.addEventListener("click",c),{el:n,get checked(){return s},set:l,destroy(){n.removeEventListener("click",c),n.remove()}}}var al=new WeakMap,si=.25;function op(e){let t=e.doc??globalThis.document,n=t.createElement("div");n.className="nc-fader",n.tabIndex=0,n.setAttribute("role","slider"),n.setAttribute("aria-orientation","vertical"),n.setAttribute("aria-valuemin","0"),n.setAttribute("aria-valuemax","1");let a=t.createElement("span");a.className="nc-fader-track",a.setAttribute("aria-hidden","true");let r=t.createElement("span");r.className="nc-fader-cap",r.setAttribute("aria-hidden","true"),n.append(a,r);let i=0,s=e.step??.005,l=e.onChange,c=e.onReset,d=g=>Math.min(1,Math.max(0,g)),u=()=>{n.style.setProperty("--fader-pos",String(i)),n.setAttribute("aria-valuenow",String(Math.round(i*1e3)/1e3))},p=g=>{let v=d(g);v!==i&&(i=v,u(),l?.(v))},m=0,h=!1;n.addEventListener("pointerdown",g=>{if(g.button!==0)return;g.preventDefault(),n.focus?.({preventScroll:!0});let v=n.getBoundingClientRect();g.target!==r&&v.height>0&&p(1-(g.clientY-v.top)/v.height),m=g.clientY,h=!0,n.dataset.dragging="true",n.setPointerCapture?.(g.pointerId)}),n.addEventListener("pointermove",g=>{if(!h)return;let v=n.getBoundingClientRect().height||1,$=(m-g.clientY)/v*(g.shiftKey?si:1);m=g.clientY,p(i+$)});let f=()=>{h=!1,delete n.dataset.dragging};n.addEventListener("pointerup",f),n.addEventListener("pointercancel",f),n.addEventListener("lostpointercapture",f),n.addEventListener("dblclick",g=>{g.preventDefault(),c?.()}),n.addEventListener("keydown",g=>{let v=g.shiftKey?s*si:s,$={ArrowUp:i+v,ArrowRight:i+v,ArrowDown:i-v,ArrowLeft:i-v,PageUp:i+s*10,PageDown:i-s*10,Home:0,End:1};g.key in $&&(g.preventDefault(),p($[g.key]))});let b={el:n,get value(){return i},get dragging(){return h},set(g){h||(i=d(Number(g)||0),u())},setText(g){g?n.setAttribute("aria-valuetext",g):n.removeAttribute("aria-valuetext")},setLabel(g){n.setAttribute("aria-label",g)},configure(g){typeof g.step=="number"&&g.step>0&&(s=g.step),g.onChange&&(l=g.onChange),g.onReset&&(c=g.onReset)}};return b.setLabel(e.label),b.set(e.value??0),b.setText(e.valueText),al.set(n,b),b}function rp(e){return al.get(e)}var ol=new WeakMap,ip=.2,sp=1.5,lp=.5;function cp(e,t){let n=String(e??"").trim(),a=Number.parseFloat(n);return Number.isFinite(a)?n.endsWith("ms")?a/1e3:a:t}function li(e,t,n){let a=e.ownerDocument?.defaultView??globalThis;return typeof a.getComputedStyle!="function"?n:cp(a.getComputedStyle(e).getPropertyValue(H(t)),n)}function dp(e){let t=e.doc??globalThis.document,n=e.channels===2?2:1,a=t.createElement("div");a.className="nc-meter",a.dataset.ncChannels=String(n);let r=t.createElement("button");r.type="button",r.className="nc-meter-clip",r.dataset.lit="false";let i=t.createElement("div");i.className="nc-meter-bars",i.setAttribute("aria-hidden","true");let s=[];for(let b=0;b<n;b++){let g=t.createElement("span");g.className="nc-meter-bar";let v=t.createElement("span");v.className="nc-meter-peak";let $=t.createElement("span");$.className="nc-meter-rms";let y=t.createElement("span");y.className="nc-meter-hold",g.append(v,$,y),i.append(g),s.push({peak:v,rms:$,hold:y,shown:{peak:-1,rms:-1,hold:-1},level:{peak:0,rms:0},holdAt:0,holdAge:0})}a.append(r,i);let l=e.label,c=e.onClear,d=!1,u=-1,p=-1,m=()=>{r.dataset.lit=d?"true":"false",r.setAttribute("aria-pressed",d?"true":"false"),r.setAttribute("aria-label",d?`${l} clipped: clear`:`${l} clip light`),r.title=d?"Clipped. Click to clear":"Clip light"},h=(b,g,v,$)=>{let y=Math.round($*1e3)/1e3;v[g]!==y&&(v[g]=y,b.style.transform=g==="hold"?`translateY(${Math.round((1-y)*1e3)/10}%)`:`scaleY(${y})`)};r.addEventListener("click",()=>{f.clear(),c?.()});let f={el:a,get clipped(){return d},update(b,g){u<0&&(u=li(a,"motion-meter-fall",ip)),p<0&&(p=li(a,"motion-meter-hold",sp));let v=Math.max(0,Math.min(.25,Number(g)||0)),$=u>0?Math.exp(-v/u):0;s.forEach((y,A)=>{let C=b[A]??b[0]??{peak:0,rms:0},S=Math.min(1,Math.max(0,Number(C.peak)||0)),E=Math.min(S,Math.max(0,Number(C.rms)||0));C.over&&f.clip(),y.level.peak=S>=y.level.peak?S:S+(y.level.peak-S)*$,y.level.rms=E>=y.level.rms?E:E+(y.level.rms-E)*$,y.holdAge+=v,S>=y.holdAt?(y.holdAt=S,y.holdAge=0):y.holdAge>p&&(y.holdAt=Math.max(S,y.holdAt-lp*v)),h(y.peak,"peak",y.shown,y.level.peak),h(y.rms,"rms",y.shown,y.level.rms),h(y.hold,"hold",y.shown,y.holdAt),y.hold.dataset.off=y.holdAt<=.001?"true":"false"})},clip(){d||(d=!0,m())},clear(){d=!1,m()},reset(){for(let b of s)b.level.peak=0,b.level.rms=0,b.holdAt=0,b.holdAge=0,h(b.peak,"peak",b.shown,0),h(b.rms,"rms",b.shown,0),h(b.hold,"hold",b.shown,0),b.hold.dataset.off="true"},setLabel(b){l=b,m()},configure(b){b.onClear&&(c=b.onClear)}};return m(),f.reset(),ol.set(a,f),f}function up(e){return e?ol.get(e):void 0}var pp=3,hp=new Set(["freq","q","rate","time","log"]);function _o(e,t,n){return!e||!hp.has(e)||!(n>t)?"linear":t>0?"log":"power"}function an(e,t,n){return _o(e,t,n)!=="linear"}function Bn(e,t,n,a){let r=Number(a);if(!(n>t)||!Number.isFinite(r))return 0;let i=Math.min(n,Math.max(t,r)),s=_o(e,t,n);if(s==="log")return Math.log(i/t)/Math.log(n/t);let l=(i-t)/(n-t);return s==="power"?Math.cbrt(l):l}function rl(e,t,n,a){let r=Math.min(1,Math.max(0,Number(a)||0)),i=_o(e,t,n);return i==="log"?t*(n/t)**r:t+(n-t)*(i==="power"?r**pp:r)}function il(e,t,n,a){let r=Math.min(n,Math.max(t,e));if(a>0){r=t+Math.round((r-t)/a)*a;let i=Math.min(12,Math.max(0,Math.ceil(-Math.log10(a))+1));r=Number(r.toFixed(i)),r=Math.min(n,Math.max(t,r))}return r}function Ut(e,t,n,a){return Math.round(Bn(e,t,n,a)*1e3)}function jn(e,t,n,a,r){return il(rl(e,t,n,Number(a)/1e3),t,n,r)}function mp(e,t,n=!1){let a=Number(e)||0,r=n?1:1e3/100,i=null;return t==="ArrowRight"||t==="ArrowUp"?i=a+r:t==="ArrowLeft"||t==="ArrowDown"?i=a-r:t==="PageUp"?i=a+1e3/10:t==="PageDown"?i=a-1e3/10:t==="Home"?i=0:t==="End"&&(i=1e3),i===null?null:Math.min(1e3,Math.max(0,Math.round(i)))}function Uo(e,t,n,a,r,i=!1,s){let l=Ut(e,t,n,a),c=mp(l,r,i);if(c===null)return null;let d=jn(e,t,n,c,s),u=Math.sign(c-l),p=il(Number(a),t,n,s);for(;u!==0&&d===p&&c>0&&c<1e3;)c+=u,d=jn(e,t,n,c,s);return d}function ci(e){let t=Number(e);return t>0&&Number.isFinite(t)?Math.log1p(t/.03):0}function fp(e,t,n,a=n/6){let r=e.some(u=>u===null),i=Math.max(0,n-(r?a:0)),s=e.reduce((u,p,m)=>p===null?u:u+ci(t[m]),0),l=s>0?i/s:0,c=e.map(u=>u===null?0:Math.min(i,ci(u)*l));if(r){let u=c.reduce((m,h)=>m+h,0),p=e.indexOf(null);c[p]=Math.max(a,n-u)}let d=[0];for(let u of c)d.push(Math.round((d[d.length-1]+u)*100)/100);return r&&(d[d.length-1]=n),d}function gp(e){let t=Math.max(1,e.clientWidth||0),n=Math.max(1,e.clientHeight||0),a=e.ownerDocument.defaultView?.devicePixelRatio||1,r=Math.max(1,Math.floor(t*a)),i=Math.max(1,Math.floor(n*a));(e.width!==r||e.height!==i)&&(e.width=r,e.height=i);let s=e.getContext("2d");return s?.setTransform(a,0,0,a,0,0),{ctx:s,w:t,h:n}}function Te(e){return Math.max(0,Math.min(1,e))}function Go(e,t){let{ctx:n,w:a,h:r}=gp(e);if(!n)return;n.clearRect(0,0,a,r);let i=Qu(e);if(t.paint==="swatch"){let c=U(e,"accent"),d=U(e,"rhythm.step-cell-on");e.dataset.ncAccent=c,e.dataset.ncStep=d,n.fillStyle=c,n.fillRect(0,0,a/2,r),n.fillStyle=d,n.fillRect(a/2,0,a/2,r);return}if(t.paint==="filter"&&typeof t.hz=="number"){vp(n,a,r,t,e,i);return}if(t.paint==="filter"){let c=t.mode??"lp",d=U(e,el(c)),u=U(e,"divider"),p=Te(t.cutoff??.5),m=.08+(1-Te(t.resonance??.2))*.22;n.strokeStyle=u,n.beginPath(),n.moveTo(0,r*.72),n.lineTo(a,r*.72),n.stroke(),n.beginPath();for(let h=0;h<=a;h++){let f=h/Math.max(1,a),b=0;c==="lp"?b=f<p?1:Math.max(0,1-(f-p)/m):c==="hp"?b=f>p?1:Math.max(0,1-(p-f)/m):b=Math.max(0,1-Math.abs(f-p)/m);let g=r*.78-b*r*.62;h===0?n.moveTo(h,g):n.lineTo(h,g)}n.strokeStyle=d,n.stroke(),n.fillStyle=U(e,"text-sub"),n.font=i,n.fillText(c.toUpperCase(),0,r),e.dataset.ncAccent=d;return}if(t.paint==="envelope"){n.strokeStyle=U(e,"accent");let c=Math.max(0,t.attack??0),d=Math.max(0,t.decay??.4),[u,p,m]=fp([c,d],t.max??[1,4],a),h=2,f=r-1;n.beginPath(),n.moveTo(u,f),n.lineTo(p,h);let b=Math.max(1,Math.ceil(m-p));for(let g=1;g<=b;g++){let v=g/b;n.lineTo(p+(m-p)*v,f-(f-h)*Math.exp(-4.6*v)*(1-v*.01))}n.lineTo(m,f),n.lineTo(a,f),n.stroke(),e.dataset.ncAccent=n.strokeStyle;return}if(t.paint==="waveform"){let c=Array.isArray(t.peaks)?t.peaks:[],[d,u]=Array.isArray(t.region)?t.region:[0,1],p=U(e,"accent"),m=U(e,"text-sub"),h=r/2;n.fillStyle=U(e,"accent-soft"),n.fillRect(Te(d)*a,0,(Te(u)-Te(d))*a,r),n.strokeStyle=U(e,"divider"),n.beginPath(),n.moveTo(0,h),n.lineTo(a,h),n.stroke();let f=Math.floor(c.length/2);for(let b=0;b<f;b++){let g=(b+.5)/f*a,v=Math.max(-1,Math.min(1,c[b*2]??0)),$=Math.max(-1,Math.min(1,c[b*2+1]??0)),y=(b+.5)/f;n.strokeStyle=y>=d&&y<=u?p:m,n.beginPath(),n.moveTo(g,h-$*(h-1)),n.lineTo(g,h-v*(h-1)+.5),n.stroke()}n.strokeStyle=p;for(let b of[d,u,...Array.isArray(t.markers)?t.markers:[]]){let g=Math.round(Te(b)*(a-1))+.5;n.beginPath(),n.moveTo(g,0),n.lineTo(g,r),n.stroke()}typeof t.position=="number"&&t.position>=0&&(n.fillStyle=U(e,"text"),n.fillRect(Math.round(Te(t.position)*(a-1)),0,1,r)),f||(n.fillStyle=m,n.font=i,n.fillText(t.empty??"Empty",0,h+4)),e.dataset.ncAccent=p;return}if(t.paint==="meter"){let c=Te(t.level??0);n.fillStyle=U(e,"divider"),n.fillRect(0,r*.4,a,r*.2),n.fillStyle=U(e,"accent"),n.fillRect(0,r*.4,a*c,r*.2),e.dataset.ncAccent=n.fillStyle;return}let s=Math.max(1,t.steps??16),l=((t.step??0)%s+s)%s;n.fillStyle=U(e,"rhythm.step-cell-off"),n.fillRect(0,r*.45,a,r*.1),n.fillStyle=U(e,"rhythm.playhead"),n.fillRect(l/s*a,r*.3,Math.max(1,a/s),r*.4),e.dataset.ncAccent=U(e,"accent")}var Bt=20,Ja=2e4,xa=24,di=-60;function bp(e,t,n,a,r=48e3){let i=2*Math.PI*Math.min(t,r*.49)/r,s=Math.cos(i),l=Math.sin(i)/(2*n),c,d,u;e==="hp"?[c,d,u]=[(1+s)/2,-(1+s),(1+s)/2]:e==="bp"?[c,d,u]=[l,0,-l]:[c,d,u]=[(1-s)/2,1-s,(1-s)/2];let p=1+l,m=-2*s,h=1-l,f=2*Math.PI*a/r,b=(y,A,C)=>y+A*Math.cos(f)+C*Math.cos(2*f),g=(y,A)=>-(y*Math.sin(f)+A*Math.sin(2*f)),v=Math.hypot(b(c,d,u),g(d,u)),$=Math.hypot(b(p,m,h),g(m,h));return $>0?v/$:0}function un(e,t){return Math.log(Math.max(Bt,Math.min(Ja,e))/Bt)/Math.log(Ja/Bt)*t}function ui(e,t,n){let a=Math.max(di,Math.min(xa,e));return t+(xa-a)/(xa-di)*(n-t)}function vp(e,t,n,a,r,i){let s=a.mode??"lp",l=U(r,a.accent?"accent":el(s)),c=U(r,"divider"),d=U(r,"text-sub"),u=Number.parseFloat(String(i).match(/(\d+(?:\.\d+)?)px/)?.[1]??"10"),p=1,m=Math.max(p+4,n-u-3),h=a.q??Math.SQRT1_2,f=Array.isArray(a.swing)&&!a.open?a.swing:null,b=(y,A)=>a.open?1:a.gain?a.gain(y,A):bp(s,A,h,y,a.sampleRate),g=(y,A)=>ui(20*Math.log10(Math.max(1e-5,b(y,A))),p,m),v=Math.round(ui(0,p,m))+.5;e.strokeStyle=c,e.lineWidth=1,e.beginPath(),e.moveTo(0,v),e.lineTo(t,v),e.stroke();let $=y=>{e.beginPath();for(let A=0;A<=t;A++){let C=g(Bt*(Ja/Bt)**(A/Math.max(1,t)),y);A===0?e.moveTo(A,C):e.lineTo(A,C)}e.stroke()};if(e.strokeStyle=l,f&&e.setLineDash?.([3,3]),$(a.hz),e.setLineDash?.([]),f){let y=a.live?.()??a.hz;e.lineWidth=1.5,$(y),e.lineWidth=1;let A=un(Math.min(f[0],f[1]),t),C=un(Math.max(f[0],f[1]),t);e.fillStyle=d,e.fillRect(A,m+1,Math.max(1,C-A),1.5);let S=un(y,t),E=g(y,y);e.fillStyle=U(r,"accent-faint"),e.beginPath(),e.arc(S,E,6,0,2*Math.PI),e.fill(),e.fillStyle=l,e.beginPath(),e.arc(S,E,3,0,2*Math.PI),e.fill(),r.dataset.ncFilterNow=String(Math.round(y))}else delete r.dataset.ncFilterNow;if(!a.open&&!f){let y=Math.round(un(a.hz,t))+.5;e.strokeStyle=d,e.setLineDash?.([2,3]),e.beginPath(),e.moveTo(y,p),e.lineTo(y,m),e.stroke(),e.setLineDash?.([])}e.fillStyle=d,e.font=i,e.textAlign="left",e.fillText("20 Hz",0,n-1),e.textAlign="right",e.fillText("20 kHz",t,n-1),e.textAlign="left",r.dataset.ncAccent=l,r.dataset.ncFilterHz=String(Math.round(a.hz))}function Ie(e,t){let n=e.ownerDocument,a=n.createElement("span");a.style.position="absolute",a.style.color=`var(--nc-ui-${t})`,e.append(a);let r=n.defaultView.getComputedStyle(a).color;return a.remove(),r}function wp(e){let t=e.ownerDocument,n=t.createElement("span");n.style.fontFamily="var(--nc-ui-font-ui)",n.style.fontSize="var(--nc-ui-label-size)",n.style.fontWeight="var(--nc-ui-label-weight)",e.append(n);let a=t.defaultView.getComputedStyle(n).font;return n.remove(),a}var tt=20,on=2e4,Yo=Math.log(on/tt),Qa=32,yp=250,xp=-100,$p=1200,kp=4.5,pi=-6,Ge=-96,Ep=48,hi=[100,1e3,1e4],Ap=[6,12];function dt(e,t){return Math.log(Math.max(tt,Math.min(on,e))/tt)/Yo*t}function En(e,t){return tt*Math.exp(Math.max(0,Math.min(t,e))/Math.max(1,t)*Yo)}function qe(e,t,n,a){let r=t/2-a;return t/2-Math.max(-n,Math.min(n,e))/n*r}function sl(e){return e>=1e3?`${(e/1e3).toFixed(e>=1e4?0:1)} kHz`:`${Math.round(e)} Hz`}var ll=e=>`${e>0?"+":e<0?"−":""}${Math.abs(Math.round(e*10)/10)} dB`;function Sp(e,t,n,a){let r=n?3:1,i=c=>({db:Math.max(-a,Math.min(a,e.db+c*r))}),s=c=>({hz:Math.max(e.minHz??tt,Math.min(e.maxHz??on,e.hz*2**(c*r/6)))}),l=c=>({q:Math.max(e.minQ??.1,Math.min(e.maxQ??20,e.q*1.25**(c*r)))});switch(t){case"ArrowUp":return i(1);case"ArrowDown":return i(-1);case"ArrowRight":return e.moveHz?s(1):i(1);case"ArrowLeft":return e.moveHz?s(-1):i(-1);case"PageUp":return e.moveQ?l(1):null;case"PageDown":return e.moveQ?l(-1):null;case"Delete":case"Backspace":case"Home":return"reset";default:return null}}function Wo(e){return e.kind==="lowshelf"||e.kind==="highshelf"?.5:1}var Mp=60;function Cp(e,t,n,a){let r=a?.25:1,i=t*2**(-n*r/Mp);return{q:Math.max(e.minQ??.1,Math.min(e.maxQ??20,i))}}function Lp(e,t,n,a,r,i,s,l,c){let d=c?.25:1,u={},p=Math.max(1,i/2-l);if(u.db=Math.max(-s,Math.min(s,t.db-a*d/p*s/Wo(e))),e.moveHz){let m=t.hz*Math.exp(n*d/Math.max(1,r)*Yo);u.hz=Math.max(e.minHz??tt,Math.min(e.maxHz??on,m))}return u}function Tp(e,t,n,a,r){let i=Math.max(0,n.left)+1,s=Math.min(n.right,r)-1,l=Math.min(t.width*3+a*2,s-i),c=Math.max(i,Math.min(e.left,s-l));return{left:Math.round(c-t.left),top:Math.round(e.top-t.top),width:Math.round(l)}}var Y=new WeakMap;function Ip(e,t){let n=document.createElement("div");n.className="nc-eq",n.dataset.ncId=e.id,n.dataset.ncEq="",n.setAttribute("role","group");let a=document.createElement("div");a.className="nc-eq-plot";let r=document.createElement("canvas");r.className="nc-eq-spectrum",r.setAttribute("aria-hidden","true");let i=document.createElement("canvas");i.className="nc-eq-curve",i.setAttribute("aria-hidden","true");let s=document.createElement("span");s.className="nc-eq-tip",s.setAttribute("aria-hidden","true"),s.hidden=!0,a.append(r,i);for(let c of e.bands)a.append(Pp(n,c,t));a.append(s),a.addEventListener("click",c=>{if(!hl(n)||c.button>0)return;let d=pl(n)?.querySelector("[data-nc-max-toggle]");d instanceof HTMLElement&&d.click()}),n.append(a);let l=document.createElement("i");return l.className="nc-token-probe",l.dataset.ncProbe="",n.append(l),Y.set(n,{control:e,cache:null,spec:null,active:null}),cl(n,e),n}function Xo(e,t){return[...e.querySelectorAll(".nc-eq-node")].find(n=>n.dataset.band===t)??null}function Pp(e,t,n){let a=document.createElement("div");a.className="nc-eq-node",a.tabIndex=0,a.dataset.band=t.id,a.setAttribute("role","slider"),a.setAttribute("aria-orientation","vertical");let r=()=>{let d=n(e);return d?.type==="eqGraph"?d:null},i=()=>r()?.bands.find(d=>d.id===t.id)??null,s=null;a.addEventListener("pointerdown",d=>{if(d.button!==0)return;let u=i();if(!u)return;d.preventDefault(),a.focus({preventScroll:!0}),a.setPointerCapture?.(d.pointerId);let p=d.ctrlKey&&u.moveQ===!0;s={id:d.pointerId,x:d.clientX,y:d.clientY,start:{hz:u.hz,db:u.db,q:u.q},q:p},a.dataset.drag=p?"q":"true",Pe(e,t.id),$a(e,t.id)}),a.addEventListener("pointermove",d=>{if(!s||d.pointerId!==s.id)return;let u=r(),p=i(),m=Y.get(e);if(!u||!p)return;if(s.q)return u.onBand(p.id,Cp(p,s.start.q,d.clientY-s.y,d.shiftKey));if(!m?.box)return;let{w:h,h:f,pad:b}=m.box;u.onBand(p.id,Lp(p,s.start,d.clientX-s.x,d.clientY-s.y,h,f,u.range??18,b,d.shiftKey))});let l=d=>{!s||d.pointerId!==s.id||(s=null,delete a.dataset.drag,e.ownerDocument.activeElement!==a&&!a.matches(":hover")&&Pe(e,null))};a.addEventListener("pointerup",l),a.addEventListener("pointercancel",l),a.addEventListener("contextmenu",d=>d.preventDefault()),a.addEventListener("dblclick",d=>{d.preventDefault(),r()?.onReset?.(t.id)}),a.addEventListener("keydown",d=>{let u=r(),p=i();if(!u||!p)return;let m=Sp(p,d.key,d.shiftKey,u.range??18);m&&(d.preventDefault(),m==="reset"?u.onReset?.(p.id):u.onBand(p.id,m),Pe(e,p.id))});let c=null;return a.addEventListener("wheel",d=>{let u=r(),p=i();if(!u||!p?.moveQ)return;d.preventDefault();let m=d.timeStamp;(!c||m-c.t>400)&&(c={q:p.q,t:m});let h=d.deltaMode===1?d.deltaY*16:d.deltaMode===2?d.deltaY*400:d.deltaY;c.q=Math.max(p.minQ??.1,Math.min(p.maxQ??20,c.q*2**(-h/240))),c.t=m,u.onBand(p.id,{q:c.q}),Pe(e,p.id)},{passive:!1}),a.addEventListener("pointerenter",()=>Pe(e,t.id)),a.addEventListener("focus",()=>{Pe(e,t.id),$a(e,t.id)}),a.addEventListener("pointerleave",()=>{!s&&e.ownerDocument.activeElement!==a&&Pe(e,null)}),a.addEventListener("blur",()=>{s||Pe(e,null),Y.get(e)?.linkedBand===t.id&&$a(e,null)}),a}function $a(e,t){let n=Y.get(e);if(!n)return;for(let s of n.linked??[])delete s.dataset.ncEqLinked,s.style.removeProperty("--nc-eq-tone");n.linked=[],n.linkedBand=t;let a=t?n.control.bands.find(s=>s.id===t):null;if(!a?.targets?.length)return;let r=e.ownerDocument,i=Xo(e,t)?.dataset.tone;for(let s of a.targets){let l=r.getElementById(s),c=l?.closest("[data-nc-slider], .nc-ctl")??l?.parentElement;!(c instanceof HTMLElement)||n.linked.includes(c)||(c.dataset.ncEqLinked="",i&&c.style.setProperty("--nc-eq-tone",`var(--nc-ui-eq-band-${i})`),n.linked.push(c))}}function Pe(e,t){let n=Y.get(e);if(!n)return;let a=n.active!==t;n.active=t,a?vt(e):Ko(e)}function Ko(e){let t=Y.get(e),n=e.querySelector(".nc-eq-tip");if(!t||!(n instanceof HTMLElement))return;let a=t.active?t.control.bands.find(b=>b.id===t.active):null;for(let b of e.querySelectorAll(".nc-eq-node"))b instanceof HTMLElement&&(a&&b.dataset.band===a.id?b.dataset.active="true":delete b.dataset.active);if(!a||!t.box){n.hidden=!0;return}let r=[sl(a.hz),ll(a.db)];a.kind==="peak"?r.push(`Q ${a.q.toFixed(1)}`):r.push(a.kind==="lowshelf"?"shelf below":"shelf above");let i=n.ownerDocument.createElement("span");i.className="nc-eq-tip-name",i.textContent=a.label,n.replaceChildren(i,...r.map(b=>{let g=n.ownerDocument.createElement("span");return g.textContent=b,g})),n.dataset.tone=String(Jo(t.control,a)),n.hidden=!1;let{w:s,h:l,pad:c}=t.box,d=dt(a.hz,s),u=qe(a.db*Wo(a),l,t.control.range??18,c),p=n.offsetWidth,m=n.offsetHeight,h=Math.max(0,Math.min(s-p,d-p/2)),f=u-m-c*1.5>=0?u-m-c*1.5:Math.min(l-m,u+c*1.5);n.style.left=`${Math.round(h)}px`,n.style.top=`${Math.round(f)}px`}var mi={low:1,mid:2,high:3,lowmid:4,highmid:5};function Jo(e,t){return t&&mi[t.id]?mi[t.id]:Math.max(0,e.bands.indexOf(t))%5+1}function cl(e,t){let n=Y.get(e);if(!n)return;n.control=t,e.setAttribute("aria-label",t.label??"EQ curve"),t.help?e.setAttribute("data-nc-help",t.help):e.removeAttribute("data-nc-help"),e.dataset.on=t.on===!1?"false":"true",Qo(e);let a=t.range??18;t.bands.forEach(r=>{let i=Xo(e,r.id);i instanceof HTMLElement&&(i.dataset.tone=String(Jo(t,r)),i.dataset.kind=r.kind,i.setAttribute("aria-label",`${r.label} band`),i.setAttribute("aria-valuemin",String(-a)),i.setAttribute("aria-valuemax",String(a)),i.setAttribute("aria-valuenow",String(r.db)),i.setAttribute("aria-valuetext",r.valueText??`${ll(r.db)}, ${sl(r.hz)}`),i.setAttribute("aria-keyshortcuts",r.moveQ?"ArrowUp ArrowDown ArrowLeft ArrowRight PageUp PageDown Delete":"ArrowUp ArrowDown Delete"),r.help?i.setAttribute("data-nc-help",r.help):i.removeAttribute("data-nc-help"))}),vt(e),jp(e)}function dl(e){let t=Math.max(1,e.clientWidth||0),n=Math.max(1,e.clientHeight||0),a=e.ownerDocument.defaultView?.devicePixelRatio||1,r=Math.max(1,Math.round(t*a)),i=Math.max(1,Math.round(n*a));(e.width!==r||e.height!==i)&&(e.width=r,e.height=i);let s=e.getContext("2d");return s?.setTransform(a,0,0,a,0,0),{ctx:s,w:t,h:n}}function ul(e){return{curve:Ie(e,"eq-curve"),fill:Ie(e,"eq-fill"),quiet:Ie(e,"text-sub"),grid:Ie(e,"eq-grid"),zero:Ie(e,"divider"),label:Ie(e,"text-sub"),spectrum:Ie(e,"eq-spectrum"),bands:[1,2,3,4,5].map(t=>Ie(e,`eq-band-${t}`))}}function Fp(e,t){return`${t}|${e.sampleRate??""}|${e.bands.map(n=>`${n.id}:${n.hz}:${n.db}:${n.q}`).join(",")}`}function vt(e){Y.has(e)&&Qo(e);let t=Y.get(e),n=e.querySelector(".nc-eq-curve");if(!t||!(n instanceof HTMLCanvasElement)||!e.isConnected)return;let a=t.control,{ctx:r,w:i,h:s}=dl(n);if(!r)return;let l=Math.max(8,Math.round(s*.06)),c=a.range??18;t.box={w:i,h:s,pad:l},t.colours=ul(e);let d=t.colours,u=Fp(a,i);if(!t.cache||t.cache.key!==u){let A=Math.max(64,Math.ceil(i)+1),C=new Float64Array(A);for(let E=0;E<A;E++)C[E]=En(E/(A-1)*i,i);let S=null;try{S=typeof a.response=="function"?a.response(C):null}catch{S=null}t.cache={key:u,freqs:C,total:S?.total??new Float64Array(A),bands:S?.bands??[]}}r.clearRect(0,0,i,s);let p=wp(e),m=a.on!==!1;Np(r,i,s,c,l,d,p);let{freqs:h,total:f,bands:b}=t.cache,g=Array.from(h,A=>dt(A,i)),v=qe(0,s,c,l);b.forEach((A,C)=>{if(!A||!A.some(M=>Math.abs(M)>.05))return;let S=m?d.bands[Jo(a,a.bands[C])-1]:d.quiet,E=Array.from(A,M=>qe(M,s,c,l));r.save(),t.active&&a.bands[C]?.id===t.active&&(r.globalAlpha=.14,r.fillStyle=S,fi(r,g,E,v)),r.globalAlpha=m?.75:.4,r.strokeStyle=S,r.lineWidth=.75,ka(r,g,E),r.restore()});let $=Array.from(f,A=>qe(A,s,c,l)),y=m?d.curve:d.quiet;r.save(),r.fillStyle=m?d.fill:d.quiet,r.globalAlpha=m?.2:.08,fi(r,g,$,v),r.restore(),r.save(),r.strokeStyle=m?d.fill:y,r.lineJoin="round",r.lineCap="round",m&&(r.globalAlpha=.16,r.lineWidth=4,ka(r,g,$)),r.globalAlpha=1,r.strokeStyle=y,r.lineWidth=1.25,ka(r,g,$),r.restore(),Dp(e),Ko(e)}function Np(e,t,n,a,r,i,s){e.save(),e.lineWidth=1;for(let c=10;c<=1e4;c*=10)for(let d=1;d<=9;d++){let u=c*d;if(u<tt||u>on)continue;let p=Math.round(dt(u,t))+.5;e.globalAlpha=hi.includes(u)?.9:.35,e.strokeStyle=i.grid,e.beginPath(),e.moveTo(p,0),e.lineTo(p,n),e.stroke()}for(let c of Ap)if(!(c>a))for(let d of[1,-1]){let u=Math.round(qe(c*d,n,a,r))+.5;e.globalAlpha=c===12?.75:.4,e.strokeStyle=i.grid,e.beginPath(),e.moveTo(0,u),e.lineTo(t,u),e.stroke()}e.globalAlpha=1,e.strokeStyle=i.zero;let l=Math.round(qe(0,n,a,r))+.5;e.beginPath(),e.moveTo(0,l),e.lineTo(t,l),e.stroke(),e.font=s,e.fillStyle=i.label,e.globalAlpha=.9,e.textBaseline="bottom",e.textAlign="left";for(let c of hi){let d=c>=1e3?`${c/1e3}k`:String(c),u=e.measureText(d).width,p=dt(c,t)+3;e.fillText(d,p+u+2>t?dt(c,t)-u-3:p,n-2)}e.textBaseline="bottom",e.textAlign="right";for(let c of[12,0,-12]){if(Math.abs(c)>a)continue;let d=qe(c,n,a,r);e.fillText(c>0?`+${c}`:c<0?`−${-c}`:"0",t-3,Math.round(d)-1)}e.restore()}function Rn(e,t,n){e.moveTo(t[0],n[0]);for(let a=1;a<t.length-1;a++){let r=(t[a]+t[a+1])/2,i=(n[a]+n[a+1])/2;e.quadraticCurveTo(t[a],n[a],r,i)}e.lineTo(t[t.length-1],n[n.length-1])}function ka(e,t,n){e.beginPath(),Rn(e,t,n),e.stroke()}function fi(e,t,n,a){e.beginPath(),Rn(e,t,n),e.lineTo(t[t.length-1],a),e.lineTo(t[0],a),e.closePath(),e.fill()}function pl(e){return e.closest("[data-nc-maxable]")}function zp(e){let t=e.ownerDocument?.defaultView;try{return!!t?.matchMedia?.("(hover: hover) and (pointer: fine)").matches}catch{return!1}}function hl(e){let t=pl(e);return!!t&&!t.hasAttribute("data-nc-max")&&!zp(e)}function Qo(e){let t=hl(e);t?e.dataset.locked="":delete e.dataset.locked;for(let n of e.querySelectorAll(".nc-eq-node"))n instanceof HTMLElement&&(n.setAttribute("tabindex",t?"-1":"0"),t?n.setAttribute("aria-hidden","true"):n.removeAttribute("aria-hidden"));if(t){let n=Y.get(e);n?.active&&(n.active=null,Ko(e))}return t}function Dp(e){Qo(e);let t=Y.get(e);if(!t?.box)return;let{w:n,h:a,pad:r}=t.box,i=t.control.range??18;for(let s of t.control.bands){let l=Xo(e,s.id);l instanceof HTMLElement&&(l.style.left=`${dt(s.hz,n).toFixed(1)}px`,l.style.top=`${qe(s.db*Wo(s),a,i,r).toFixed(1)}px`)}}function qp(e,t,n,a){let r=a/2/n,i=new Float32Array(e),s=new Float32Array(e),l=new Float32Array(e);for(let c=0;c<e;c++){let d=(c-.5)/(e-1)*t,u=(c+.5)/(e-1)*t,p=En(d,t),m=En(u,t),h=En(c/(e-1)*t,t);i[c]=Math.min(n-1,p/r),s[c]=Math.min(n-1,m/r),l[c]=kp*Math.log2(h/1e3)}return{lo:i,hi:s,tilt:l}}function Bp(e,t,n){let a=Math.floor(t),r=Math.ceil(n);if(r-a<=1){let s=t-a,l=e[a]??-1/0,c=e[Math.min(e.length-1,a+1)]??l;return l+(c-l)*s}let i=-1/0;for(let s=a;s<=r&&s<e.length;s++)e[s]>i&&(i=e[s]);return i}function jp(e){let t=Y.get(e);if(t){if(!t.control.spectrum){fl(e);return}if(!t.spec){t.spec={analyser:null,buf:null,disp:null,map:null,raf:0,timer:0,last:0,loud:0,visible:!1,io:null};let n=e.ownerDocument.defaultView?.IntersectionObserver;n?(t.spec.io=new n(a=>{let r=Y.get(e)?.spec;r&&(r.visible=a.some(i=>i.isIntersecting),Za(e))}),t.spec.io.observe(e)):t.spec.visible=!0}Za(e)}}function Za(e){let t=Y.get(e),n=t?.spec;if(!n)return;let a=e.ownerDocument;if(!(e.isConnected&&n.visible&&a.visibilityState!=="hidden"&&t.control.spectrum)){ml(e);return}if(!n.analyser){if(n.source=t.control.spectrum,n.analyser=n.source.open?.()??null,!n.analyser)return;n.buf=new Float32Array(n.analyser.frequencyBinCount),n.loud=eo(e),n.onVis||(n.onVis=()=>Za(e),a.addEventListener("visibilitychange",n.onVis))}!n.raf&&!n.timer&&to(e,!1)}function eo(e){return e.ownerDocument.defaultView?.performance?.now()??Date.now()}function to(e,t){let n=Y.get(e)?.spec,a=e.ownerDocument.defaultView;!n||!a||(t?n.timer=a.setTimeout(()=>(n.timer=0,Ea(e,eo(e))),yp):typeof a.requestAnimationFrame=="function"?n.raf=a.requestAnimationFrame(r=>(n.raf=0,Ea(e,r))):n.timer=a.setTimeout(()=>(n.timer=0,Ea(e,eo(e))),Qa))}function ml(e){let t=Y.get(e)?.spec;if(!t)return;let n=e.ownerDocument.defaultView;t.raf&&n?.cancelAnimationFrame?.(t.raf),t.timer&&n?.clearTimeout(t.timer),t.raf=0,t.timer=0,t.analyser&&(t.source?.close?.(),t.analyser=null,t.source=null),t.disp&&t.disp.fill(-1/0);let a=e.querySelector(".nc-eq-spectrum");a instanceof HTMLCanvasElement&&a.getContext("2d")?.clearRect(0,0,a.width,a.height)}function fl(e){let t=Y.get(e)?.spec;if(!t)return;ml(e),t.io?.disconnect(),t.onVis&&e.ownerDocument.removeEventListener("visibilitychange",t.onVis);let n=Y.get(e);n&&(n.spec=null)}function Ea(e,t){let n=Y.get(e),a=n?.spec;if(!n||!a)return;if(!e.isConnected){fl(e);return}if(!a.analyser)return;if(t-a.last<Qa-4&&!a.idle){to(e,!1);return}let r=a.last?Math.min(.25,(t-a.last)/1e3):Qa/1e3;a.last=t;let i=e.querySelector(".nc-eq-spectrum");if(!(i instanceof HTMLCanvasElement))return;let{ctx:s,w:l,h:c}=dl(i);if(!s)return;let d=Math.max(16,Math.round(l/2)),u=a.analyser.context?.sampleRate??n.control.sampleRate??48e3;(!a.map||a.map.cols!==d||a.map.w!==l||a.map.sr!==u)&&(a.map={cols:d,w:l,sr:u,...qp(d,l,a.buf.length,u)},a.disp=new Float32Array(d).fill(-1/0)),a.analyser.getFloatFrequencyData(a.buf);let p=-1/0,m=Ep*r,{lo:h,hi:f,tilt:b}=a.map;for(let v=0;v<d;v++){let $=Bp(a.buf,h[v],f[v]);$>p&&(p=$);let y=$+b[v],A=a.disp[v]-m;a.disp[v]=y>A?y:A}p>xp&&(a.loud=t);let g=t-a.loud>$p;s.clearRect(0,0,l,c),(!g||a.disp.some(v=>v>Ge))&&Rp(s,l,c,a.disp,n.colours??ul(e)),a.idle=g&&!a.disp.some(v=>v>Ge),to(e,a.idle)}function Rp(e,t,n,a,r){let i=a.length,s=new Array(i),l=new Array(i),c=d=>{let u=a[Math.max(0,Math.min(i-1,d))];return Number.isFinite(u)?u:Ge};for(let d=0;d<i;d++){let u=c(d)*.36+(c(d-1)+c(d+1))*.22+(c(d-2)+c(d+2))*.1,p=(Math.max(Ge,Math.min(pi,Number.isFinite(u)?u:Ge))-Ge)/(pi-Ge);s[d]=d/(i-1)*t,l[d]=n-p*n}e.save(),e.fillStyle=r.spectrum,e.globalAlpha=.13,e.beginPath(),Rn(e,s,l),e.lineTo(t,n),e.lineTo(0,n),e.closePath(),e.fill(),e.globalAlpha=.32,e.strokeStyle=r.spectrum,e.lineWidth=1,e.beginPath(),Rn(e,s,l),e.stroke(),e.restore()}var de=new WeakMap,Op=450,Hp=6,Vp=33,Aa=24,_p="http://www.w3.org/2000/svg";function Up(e,t){let n=1-e/Math.max(1,t);return Math.round(Math.max(0,Math.min(1,n))*100)/100}function Gp(e,t){for(let n=0;n<t.length;n++)if(e<t[n])return n;return t.length-1}function Yp(e,t,n,a,r){let i=e.slice();if(t===a)return i[a]=r,i;let s=t<a?1:-1;for(let l=t;l!==a+s;l+=s){let c=(l-t)/(a-t);i[l]=Math.round((n+(r-n)*c)*100)/100}return i}function Wp(e,t){let n=e.steps[t],a=(e.shapes??[]).find(i=>i.value===n.shape),r=e.played!==void 0&&t>=e.played?", not playing":"";return`Step ${t+1} of ${e.steps.length}: ${Math.round(n.level*100)}%${a?`, ${a.label}`:""}${r}`}function Ye(e,t){let n=document.createElementNS(_p,e);for(let[a,r]of Object.entries(t))n.setAttribute(a,String(r));return n}function gl(e){let t=Ye("svg",{class:"nc-lsteps-ico",viewBox:"0 0 20 10","aria-hidden":"true",focusable:"false"});return t.append(Ye("path",{d:e})),t}function Xp(e,t){let n=document.createElement("div");n.className="nc-lsteps",n.dataset.ncId=e.id,n.dataset.ncLsteps="",n.setAttribute("role","group");let a=document.createElement("div");a.className="nc-lsteps-plot",a.tabIndex=0,a.setAttribute("role","slider"),a.setAttribute("aria-orientation","vertical"),a.setAttribute("aria-valuemin","0"),a.setAttribute("aria-valuemax","100"),a.setAttribute("aria-keyshortcuts","ArrowLeft ArrowRight ArrowUp ArrowDown PageUp PageDown Enter");let r=document.createElement("div");r.className="nc-lsteps-axis",r.setAttribute("aria-hidden","true");let i=document.createElement("div");i.className="nc-lsteps-shapes",i.setAttribute("role","tablist");let s=document.createElement("div");s.className="nc-lsteps-pick",s.setAttribute("role","menu"),s.hidden=!0,n.append(a,r,i,s);let l=document.createElement("i");l.className="nc-token-probe",l.dataset.ncProbe="",n.append(l);let c={control:e,lookup:t,focus:0,drag:null,timer:0,loop:0,last:-2,lastLocked:null,count:-1,shapeKey:"",outside:null};return de.set(n,c),Jp(n,a),Qp(n,s),bl(n,e),n}function he(e){let t=de.get(e),n=t?.lookup?.(e);return n?.type==="levelSteps"?n:t?.control}function Kp(e){return[...e.querySelectorAll(".nc-lsteps-step")].map(t=>t.getBoundingClientRect().right)}function Sa(e,t){let n=(e.querySelector(".nc-lsteps-step")??e).getBoundingClientRect(),a=Kp(e);return{i:Gp(t.clientX,a),level:Up(t.clientY-n.top,n.height)}}function Jp(e,t){let n=de.get(e),a=()=>{n.timer&&(clearTimeout(n.timer),n.timer=0)};t.addEventListener("pointerdown",i=>{let s=he(e);if(!s||i.button>0||!s.steps.length)return;i.preventDefault(),On(e),t.setPointerCapture?.(i.pointerId);let l=Sa(t,i),c=s.steps.map(d=>d.level);n.drag={id:i.pointerId,x:i.clientX,y:i.clientY,start:c,levels:c,i:l.i,level:l.level,moved:!1,long:!1},n.focus=l.i,gi(e,l.i,l.level,l.i,l.level,!1),a(),n.timer=setTimeout(()=>{n.timer=0;let d=n.drag;!d||d.moved||(d.long=!0,he(e)?.onLevels(d.start.slice(),!0),Ma(e,d.i))},Op)}),t.addEventListener("pointermove",i=>{let s=n.drag;if(!s||s.id!==i.pointerId||s.long||!s.moved&&Math.hypot(i.clientX-s.x,i.clientY-s.y)<Hp)return;s.moved=!0,a();let l=Sa(t,i);gi(e,s.i,s.level,l.i,l.level,!1),s.i=l.i,s.level=l.level});let r=i=>{let s=n.drag;!s||s.id!==i.pointerId||(a(),n.drag=null,t.releasePointerCapture?.(i.pointerId),s.long||he(e)?.onLevels(s.levels.slice(),!0),no(e,-1))};t.addEventListener("pointerup",r),t.addEventListener("pointercancel",i=>{let s=n.drag;!s||s.id!==i.pointerId||(a(),n.drag=null,s.long||he(e)?.onLevels(s.start.slice(),!0),no(e,-1))}),t.addEventListener("contextmenu",i=>{he(e)?.onShape&&(i.preventDefault(),Ma(e,Sa(t,i).i))}),t.addEventListener("keydown",i=>{let s=he(e);if(!s||!s.steps.length)return;let l=s.steps.length,c=Math.min(n.focus,l-1),d=s.steps[c].level,u=p=>{let m=s.steps.map(h=>h.level);m[c]=Math.round(Math.max(0,Math.min(1,p))*100)/100,s.onLevels(m,!0)};switch(i.key){case"ArrowLeft":n.focus=(c-1+l)%l;break;case"ArrowRight":n.focus=(c+1)%l;break;case"ArrowUp":u(d+(i.shiftKey?.01:.05));break;case"ArrowDown":u(d-(i.shiftKey?.01:.05));break;case"PageUp":u(d+.25);break;case"PageDown":u(d-.25);break;case"Home":u(1);break;case"End":u(0);break;case"Enter":case" ":if(!s.onShape)return;Ma(e,c);break;default:return}i.preventDefault(),ao(e)}),t.addEventListener("focus",()=>ao(e)),t.addEventListener("blur",()=>{for(let i of t.querySelectorAll("[data-focus]"))i.removeAttribute("data-focus")})}function gi(e,t,n,a,r,i){let s=de.get(e).drag;s&&(s.levels=Yp(s.levels,t,n,a,r),no(e,a,s.levels[a]),he(e)?.onLevels(s.levels.slice(),i))}function no(e,t,n){for(let a of e.querySelectorAll(".nc-lsteps-step"))Number(a.dataset.i)===t?(a.dataset.dragging="true",a.dataset.level=`${Math.round(n*100)}%`):a.removeAttribute("data-dragging")}function ao(e){let t=de.get(e),n=e.querySelector(".nc-lsteps-plot"),a=he(e);if(!n||!a)return;for(let i of n.querySelectorAll(".nc-lsteps-step"))Number(i.dataset.i)===t.focus?i.dataset.focus="true":i.removeAttribute("data-focus");let r=Math.min(t.focus,a.steps.length-1);n.setAttribute("aria-valuenow",String(Math.round((a.steps[r]?.level??0)*100))),n.setAttribute("aria-valuetext",Wp(a,r))}function Qp(e,t){t.addEventListener("keydown",n=>{if(n.key==="Escape"){n.preventDefault(),On(e,!0);return}let a=[...t.querySelectorAll("button")],r=a.indexOf(n.target);(n.key==="ArrowRight"||n.key==="ArrowDown")&&(n.preventDefault(),a[(r+1)%a.length]?.focus()),(n.key==="ArrowLeft"||n.key==="ArrowUp")&&(n.preventDefault(),a[(r-1+a.length)%a.length]?.focus())}),de.get(e).outside=n=>{!t.hidden&&!t.contains(n.target)&&On(e)}}function Ma(e,t){let n=he(e),a=e.querySelector(".nc-lsteps-pick"),r=e.querySelector(".nc-lsteps-plot");if(!n?.onShape||!a||!r)return;let i=de.get(e);i.focus=t,a.textContent="";let s=document.createElement("span");s.className="nc-lsteps-pick-head",s.textContent=`Step ${t+1}`,a.append(s);for(let h of n.shapes??[]){let f=document.createElement("button");f.type="button",f.setAttribute("role","menuitemradio"),f.setAttribute("aria-checked",n.steps[t]?.shape===h.value?"true":"false"),h.icon&&f.append(gl(h.icon)),f.append(document.createTextNode(h.label)),f.addEventListener("click",()=>{he(e)?.onShape?.(t,h.value),On(e,!0)}),a.append(f)}a.setAttribute("aria-label",`Shape of step ${t+1}`),a.hidden=!1,e.ownerDocument.addEventListener("pointerdown",i.outside,!0);let l=r.querySelector(`.nc-lsteps-step[data-i="${t}"]`),c=e.getBoundingClientRect(),d=l?.getBoundingClientRect(),u=a.getBoundingClientRect().width,p=d?d.left+d.width/2-c.left:0,m=Math.max(0,Math.min(c.width-u,p-u/2));a.style.setProperty("--nc-lsteps-pick-x",`${Math.round(m)}px`),a.querySelector('[aria-checked="true"]')?.focus?.()??a.querySelector("button")?.focus?.()}function On(e,t=!1){let n=e.querySelector(".nc-lsteps-pick");!n||n.hidden||(e.ownerDocument.removeEventListener("pointerdown",de.get(e).outside,!0),n.hidden=!0,n.textContent="",t&&e.querySelector(".nc-lsteps-plot")?.focus?.())}function Zp(e,t){let n=de.get(e),a=e.querySelector(".nc-lsteps-plot"),r=e.querySelector(".nc-lsteps-axis");if(n.count!==t){n.count=t,a.textContent="",r.textContent="";for(let i=0;i<t;i++){let s=document.createElement("div");s.className="nc-lsteps-step",s.dataset.i=String(i),i%4===0&&i>0&&(s.dataset.beat="true");let l=Ye("svg",{viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":"true",focusable:"false"});l.append(Ye("rect",{class:"nc-lsteps-level",x:0,y:100,width:100,height:0}),Ye("path",{class:"nc-lsteps-env",d:""}),Ye("path",{class:"nc-lsteps-top",d:""}),Ye("line",{class:"nc-lsteps-floor",x1:0,y1:100,x2:100,y2:100})),s.append(l),a.append(s);let c=document.createElement("span");i%4===0&&(c.textContent=String(i+1)),i%4===0&&i>0&&(c.dataset.beat="true"),r.append(c)}}}function bl(e,t){let n=de.get(e);if(!n)return;n.control=t;let a=t.steps.length;Zp(e,a),e.setAttribute("aria-label",t.label??"Steps"),t.help?e.setAttribute("data-nc-help",t.help):e.removeAttribute("data-nc-help"),e.dataset.on=t.on===!1?"false":"true";let r=e.querySelector(".nc-lsteps-plot");r.setAttribute("aria-label",t.label??"Steps");let i=Math.max(.5,Math.min(.75,t.swing??.5)),s=r.querySelectorAll(".nc-lsteps-step"),l=e.querySelectorAll(".nc-lsteps-axis > span");t.steps.forEach((h,f)=>{let b=s[f];if(!b)return;let g=String((f%2?1-i:i)*2);b.style.setProperty("--nc-lsteps-grow",g),l[f]?.style.setProperty("--nc-lsteps-grow",g),t.played!==void 0&&f>=t.played?b.dataset.out="true":b.removeAttribute("data-out"),b.dataset.zero=h.level<=0?"true":"false";let v=Math.max(0,Math.min(1,h.level)),$=b.querySelector(".nc-lsteps-level");$.setAttribute("y",String(100-v*100)),$.setAttribute("height",String(v*100));let y=t.curve?t.curve(f,Aa):null,A="M0 100",C="";for(let S=0;S<=Aa;S++){let E=y?Math.max(0,Math.min(1,y[S]??v)):v,M=S/Aa*100,P=100-E*100;A+=` L${M.toFixed(2)} ${P.toFixed(2)}`,C+=`${S?" L":"M"}${M.toFixed(2)} ${P.toFixed(2)}`}b.querySelector(".nc-lsteps-env").setAttribute("d",`${A} L100 100 Z`),b.querySelector(".nc-lsteps-top").setAttribute("d",C)});let c=e.querySelector(".nc-lsteps-shapes"),d=(t.shapes??[]).map(h=>`${h.value}:${h.label}`).join();if(d!==n.shapeKey){n.shapeKey=d,c.textContent="";for(let h of t.shapes??[]){let f=document.createElement("button");f.type="button",f.className="nc-lsteps-shape",f.setAttribute("role","tab"),f.dataset.shape=String(h.value),h.icon&&f.append(gl(h.icon)),f.append(document.createTextNode(h.label)),f.addEventListener("click",()=>he(e)?.onShapeAll?.(h.value)),c.append(f)}}c.hidden=!(t.shapes?.length&&t.onShapeAll),c.setAttribute("aria-label",t.shapesLabel??"Shape of every step");let u=t.played??a,p=t.steps[0]?.shape,m=t.steps.slice(0,u).every(h=>h.shape===p);for(let h of c.querySelectorAll(".nc-lsteps-shape")){let f=m&&h.dataset.shape===String(p);h.setAttribute("aria-selected",f?"true":"false"),h.tabIndex=f||!m&&h===c.firstElementChild?0:-1}n.focus>=a&&(n.focus=0),ao(e),n.last=-2,eh(e)}function eh(e){let t=de.get(e),n=e.ownerDocument?.defaultView;if(!t||t.loop||!t.control.playhead||!n?.requestAnimationFrame){t&&!t.control.playhead&&Ca(e,null);return}let a=0,r=i=>{if(t.loop=0,!e.isConnected||!t.control.playhead){Ca(e,null);return}i-a>=Vp&&(a=i,Ca(e,t.control.playhead())),t.loop=n.requestAnimationFrame(r)};t.loop=n.requestAnimationFrame(r)}function Ca(e,t){let n=de.get(e),a=t&&Number.isInteger(t.step)?t.step:-1,r=!!t?.locked;if(!(n.last===a&&n.lastLocked===r)){n.last=a,n.lastLocked=r;for(let i of e.querySelectorAll(".nc-lsteps-step"))Number(i.dataset.i)===a?(i.dataset.playhead="true",i.dataset.locked=r?"true":"false"):(i.removeAttribute("data-playhead"),i.removeAttribute("data-locked"));e.dataset.free=t&&!r?"true":"false"}}var th=.8912509381337456,oo=32,nh=250,ah=1200,oh=.2,vl=1.5;function rh(e){let t=Number(e);if(!(t>0))return 0;let n=(20*Math.log10(t)- -48)/48;return n<=0?0:n>=1?1:n}function ih(e=globalThis.document){let t=e.createElement("span");t.className="nc-fx-level",t.setAttribute("aria-hidden","true"),t.dataset.ncRows="2";for(let n of["in","out"]){let a=e.createElement("span");a.className="nc-fx-level-bar",a.dataset.ncLevel=n;let r=e.createElement("span");r.className="nc-fx-level-fill",a.append(r),t.append(a)}return t}var Hn=new WeakMap,bi=new WeakMap;function vi(e,t,n){let a=e.ownerDocument?.defaultView;if(typeof a?.getComputedStyle!="function")return n;let r=String(a.getComputedStyle(e).getPropertyValue(`--nc-ui-${t}`)??"").trim(),i=Number.parseFloat(r);return Number.isFinite(i)?r.endsWith("ms")?i/1e3:i:n}function sh(e){let t=bi.get(e);if(t)return t;let n=e.defaultView;t={doc:e,recs:new Set,io:null,raf:0,timer:0,last:0,loud:0,idle:!1,frames:0};let a=n?.IntersectionObserver;return a&&(t.io=new a(r=>{for(let i of r){let s=Hn.get(i.target);s&&(s.seen.set(i.target,i.isIntersecting),jt(s))}lt(t)})),e.addEventListener("visibilitychange",()=>{for(let r of t.recs)jt(r);lt(t)}),bi.set(e,t),t}var wl=e=>e.els.some(t=>t.isConnected);function lh(e){if(!e.loop.io)return wl(e);for(let t of e.els)if(e.seen.get(t)===!0&&t.isConnected)return!0;return!1}function jt(e){let t=!e.dead&&!!e.source&&lh(e)&&e.loop.doc.visibilityState!=="hidden";if(t&&!e.open){let n=typeof e.source.open=="function"?e.source.open():!0;e.open=n!==!1,e.open&&(e.loop.loud=Zo(e.loop))}else!t&&e.open&&(e.open=!1,e.source?.close?.(),so(e))}function Zo(e){return e.doc.defaultView?.performance?.now()??Date.now()}function lt(e){let t=!1;for(let n of e.recs)n.open&&(t=!0);if(!t){yl(e);return}e.idle&&e.timer&&(e.doc.defaultView?.clearTimeout(e.timer),e.timer=0,e.idle=!1,e.loud=Zo(e)),!e.raf&&!e.timer&&ro(e,!1)}function ro(e,t){let n=e.doc.defaultView;if(!n)return;let a=()=>wi(e,Zo(e));t?e.timer=n.setTimeout(()=>(e.timer=0,a()),nh):typeof n.requestAnimationFrame=="function"?e.raf=n.requestAnimationFrame(r=>(e.raf=0,wi(e,r))):e.timer=n.setTimeout(()=>(e.timer=0,a()),oo)}function yl(e){let t=e.doc.defaultView;e.raf&&t?.cancelAnimationFrame?.(e.raf),e.timer&&t?.clearTimeout(e.timer),e.raf=0,e.timer=0,e.idle=!1,e.last=0}function wi(e,t){if(t-e.last<oo-4&&!e.idle&&e.last){ro(e,!1);return}let n=e.last?Math.min(.25,(t-e.last)/1e3):oo/1e3;e.last=t,e.frames++;let a=!1,r=!1;for(let i of e.recs){if(!wl(i)){(i.placed||e.frames-i.born>90)&&xl(i);continue}i.placed=!0,i.open&&(r=!0,ch(i,n,t)&&(e.loud=t),(i.disp[0]>0||i.disp[1]>0)&&(a=!0))}if(!r){yl(e);return}e.idle=t-e.loud>ah&&!a,ro(e,e.idle)}function ch(e,t,n){if(e.fall<0){let m=e.els[0];e.fall=vi(m,"motion-meter-fall",oh),e.hold=vi(m,"motion-meter-hold",vl)}let a=null;try{a=e.source.read()}catch{a=null}let r=typeof a=="number",i=r?a:Number(a?.in)||0,s=!r&&a!==null&&typeof a=="object"&&typeof a.out=="number",l=s&&Number(a.out)||0,c=s?"2":"1";if(e.rows!==c){e.rows=c;for(let m of e.els)m.dataset.ncRows=c}let d=e.fall>0?Math.exp(-t/e.fall):0,u=[i,l],p=!1;for(let m=0;m<2;m++){let h=rh(u[m]);h>0&&(p=!0),e.disp[m]=h>=e.disp[m]?h:h+(e.disp[m]-h)*d,e.disp[m]<.001&&(e.disp[m]=0),u[m]>=th&&(e.clipAt[m]=n);let f=e.clipAt[m]>0&&n-e.clipAt[m]<e.hold*1e3;io(e,m,e.disp[m],f)}return p}function io(e,t,n,a){let r=Math.round(n*1e3)/1e3,i=a?"true":"false";if(!(e.shown[t]===r&&e.clipShown[t]===i)){e.shown[t]=r,e.clipShown[t]=i;for(let s of e.els){let l=s.children[t]?.firstElementChild;l&&(l.style.transform=`scaleY(${r})`,l.dataset.clip=i)}}}function so(e){e.disp[0]=0,e.disp[1]=0,e.clipAt[0]=0,e.clipAt[1]=0,io(e,0,0,!1),io(e,1,0,!1)}function xl(e){e.open&&(e.open=!1,e.source?.close?.()),e.dead=!0,e.loop.recs.delete(e);for(let t of e.els)e.loop.io?.unobserve(t),Hn.get(t)===e&&Hn.delete(t)}function dh(e,t){let n=(Array.isArray(e)?e:[e]).filter(Boolean),a=n[0]?.ownerDocument??globalThis.document,r=sh(a),i={els:n,source:t??null,loop:r,open:!1,dead:!1,seen:new Map,born:r.frames,placed:!1,disp:[0,0],shown:[-1,-1],clipShown:["",""],clipAt:[0,0],fall:-1,hold:vl,rows:""};for(let s of n)Hn.set(s,i),r.io?.observe(s);if(r.recs.add(i),so(i),!r.io){let s=a.defaultView,l=()=>{jt(i),lt(r)};typeof s?.requestAnimationFrame=="function"?s.requestAnimationFrame(l):setTimeout(l,0)}return{set(s){let l=s??null;if(!i.dead){if(l===i.source){jt(i),lt(r);return}i.open&&(i.open=!1,i.source?.close?.(),so(i)),i.source=l,jt(i),lt(r)}},destroy(){i.dead||xl(i),lt(r)}}}var uh=[-48,-24,-12,0],lo="−",yi=e=>e>0?20*Math.log10(e):-1/0;function Gt(e){return e>-48?e>=0?1:(e- -48)/48:0}function $l(e){return e>0?e>=24?1:e/24:0}function co(e,t=!1){if(t)return`${e>.05?lo:""}${Math.abs(e).toFixed(1)} dB`;if(!(e>-48))return"—";let n=Math.round(e*10)/10;return`${n<0?lo:n>0?"+":""}${Math.abs(n).toFixed(1)}`}function pe(e,t,n){let a=e.createElement("span");return a.className=t,n!==void 0&&(a.textContent=n),a}function ph(e=globalThis.document){mh(e);let t=e.createElement("div");t.className="nc-comp-gauge",t.setAttribute("aria-hidden","true");for(let[a,r]of[["in","In"],["gr","GR"],["out","Out"]]){t.append(pe(e,"nc-comp-gauge-label",r));let i=pe(e,"nc-comp-gauge-bar");i.dataset.ncGauge=a,i.append(pe(e,"nc-comp-gauge-fill"),pe(e,"nc-comp-gauge-peak")),a!=="gr"&&i.append(pe(e,"nc-comp-gauge-hot")),a==="in"&&i.append(pe(e,"nc-comp-gauge-th")),t.append(i,pe(e,"nc-comp-gauge-val",a==="gr"?co(0,!0):co(-1/0)))}let n=pe(e,"nc-comp-gauge-ticks");for(let a of uh){let r=pe(e,"",a===0?"0":`${lo}${-a}`);r.style.left=`${Gt(a)*100}%`,n.append(r)}return t.append(pe(e,""),n,pe(e,"")),t}var hh=`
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
`;function mh(e){if(!e?.head||e.head.querySelector("style[data-nc-comp-gauge]"))return;let t=e.createElement("style");t.dataset.ncCompGauge="",t.textContent=hh,e.head.append(t)}var Vn=new WeakMap,xi=new WeakMap;function $i(e,t,n){let a=e.ownerDocument?.defaultView;if(typeof a?.getComputedStyle!="function")return n;let r=String(a.getComputedStyle(e).getPropertyValue(`--nc-ui-${t}`)??"").trim(),i=Number.parseFloat(r);return Number.isFinite(i)?r.endsWith("ms")?i/1e3:i:n}var _n=e=>e.doc.defaultView?.performance?.now()??Date.now();function fh(e){let t=xi.get(e);if(t)return t;let n=e.defaultView;t={doc:e,recs:new Set,io:null,raf:0,timer:0,last:0,loud:0,idle:!1};let a=n?.IntersectionObserver;return a&&(t.io=new a(r=>{for(let i of r){let s=Vn.get(i.target);s&&(s.seen=i.isIntersecting,Un(s))}Gn(t)})),e.addEventListener("visibilitychange",()=>{for(let r of t.recs)Un(r);Gn(t)}),xi.set(e,t),t}function Un(e){let t=e.loop.io?e.seen&&e.el.isConnected:e.el.isConnected,n=!e.dead&&!!e.source&&t&&e.loop.doc.visibilityState!=="hidden";if(n&&!e.open){let a=typeof e.source.open=="function"?e.source.open():!0;e.open=a!==!1,e.open&&(e.loop.loud=_n(e.loop))}else!n&&e.open&&(e.open=!1,e.source?.close?.(),po(e))}function Gn(e){let t=!1;for(let n of e.recs)n.open&&(t=!0);if(!t)return kl(e);e.idle&&e.timer&&(e.doc.defaultView?.clearTimeout(e.timer),e.timer=0,e.idle=!1,e.loud=_n(e)),!e.raf&&!e.timer&&uo(e,!1)}function uo(e,t){let n=e.doc.defaultView;n&&(t?e.timer=n.setTimeout(()=>(e.timer=0,La(e,_n(e))),250):typeof n.requestAnimationFrame=="function"?e.raf=n.requestAnimationFrame(a=>(e.raf=0,La(e,a))):e.timer=n.setTimeout(()=>(e.timer=0,La(e,_n(e))),32))}function kl(e){let t=e.doc.defaultView;e.raf&&t?.cancelAnimationFrame?.(e.raf),e.timer&&t?.clearTimeout(e.timer),e.raf=0,e.timer=0,e.idle=!1,e.last=0}function La(e,t){if(e.last&&!e.idle&&t-e.last<28)return uo(e,!1);let n=e.last?Math.min(.25,(t-e.last)/1e3):32/1e3;e.last=t;let a=!1,r=!1;for(let i of e.recs){if(!i.el.isConnected){i.placed&&El(i);continue}i.placed=!0,i.open&&(a=!0,gh(i,n,t)&&(e.loud=t),i.disp.some(s=>s>0)&&(r=!0))}if(!a)return kl(e);e.idle=t-e.loud>1200&&!r,uo(e,e.idle)}function gh(e,t,n){e.fall<0&&(e.fall=$i(e.el,"motion-meter-fall",.2),e.hold=$i(e.el,"motion-meter-hold",1.5));let a=null;try{a=e.source.read()}catch{a=null}let r=e.on();!r&&e.wasOn&&(e.disp[1]=e.disp[2]=0,e.peakDb[1]=0,e.peakDb[2]=-1/0),e.wasOn=r;let i=yi(Number(a?.in)||0),s=r?yi(Number(a?.out)||0):-1/0,l=r?Math.max(0,Number(a?.gr)||0):0,c=[Gt(i),$l(l),Gt(s)],d=[i,l,s],u=e.fall>0?Math.exp(-t/e.fall):0;for(let p=0;p<3;p++){let m=c[p];e.disp[p]=m>=e.disp[p]?m:m+(e.disp[p]-m)*u,e.disp[p]<.001&&(e.disp[p]=0);let h=d[p]>=e.peakDb[p];(h||n-e.peakAt[p]>e.hold*1e3)&&(h?(e.peakDb[p]=d[p],e.peakAt[p]=n):e.peakDb[p]=Math.max(p===1?l:d[p],e.peakDb[p]-t*20))}return er(e,r),i>-48||l>0}function er(e,t){let n=e.el.querySelectorAll(":scope > .nc-comp-gauge-bar"),a=e.el.querySelectorAll(":scope > .nc-comp-gauge-val"),r=t?"false":"true";e.el.dataset.ncOff!==r&&(e.el.dataset.ncOff=r);for(let c=0;c<3;c++){let d=n[c];if(!d)continue;let u=c===1,p=Math.round(e.disp[c]*1e3)/1e3,m=u?$l(e.peakDb[c]):Gt(e.peakDb[c]),h=!u&&e.peakDb[c]>=-1?"true":"false",f=`${p}|${Math.round(m*1e3)}|${h}`;if(e.shown[c]!==f){e.shown[c]=f;let g=d.children[0],v=d.children[1];g.style.transform=`scaleX(${p})`,v.style.left=u?`${(1-m)*100}%`:`${m*100}%`,v.hidden=m<=0,d.dataset.hot=h}let b=co(e.peakDb[c],u);a[c]&&a[c].textContent!==b&&(a[c].textContent=b)}let i=e.el.querySelector(".nc-comp-gauge-th"),s=e.threshold(),l=typeof s=="number"&&Number.isFinite(s)?`${Gt(s)*100}%`:"";i&&i.style.left!==l&&(i.style.left=l,i.hidden=!l)}function po(e){e.disp=[0,0,0],e.peakDb=[-1/0,0,-1/0],e.peakAt=[0,0,0],e.shown=["","",""],er(e,e.on())}function El(e){e.open&&(e.open=!1,e.source?.close?.()),e.dead=!0,e.loop.recs.delete(e),e.loop.io?.unobserve(e.el),Vn.get(e.el)===e&&Vn.delete(e.el)}function bh(e,t){let n=e.ownerDocument??globalThis.document,a=fh(n),r={el:e,loop:a,open:!1,dead:!1,seen:!1,placed:!1,source:t?.source??null,threshold:t?.threshold??(()=>null),on:t?.on??(()=>!0),wasOn:!0,disp:[0,0,0],peakDb:[-1/0,0,-1/0],peakAt:[0,0,0],shown:["","",""],fall:-1,hold:1.5};if(Vn.set(e,r),a.recs.add(r),a.io?.observe(e),po(r),!a.io){let i=n.defaultView,s=()=>{Un(r),Gn(a)};typeof i?.requestAnimationFrame=="function"?i.requestAnimationFrame(s):setTimeout(s,0)}return{set(i){if(r.dead)return;r.threshold=i?.threshold??r.threshold,r.on=i?.on??r.on;let s=i?.source??null;s!==r.source&&(r.open&&(r.open=!1,r.source?.close?.()),r.source=s,po(r)),er(r,r.on()),Un(r),Gn(a)},destroy(){El(r)}}}var Al={slop:8,longPressMs:500,pitchPx:16},vh=class{constructor(e,t,n=Al){this.hit=e,this.emit=t,this.config=n,this.phase="idle",this.pointer=-1,this.pad=-1,this.x0=0,this.y0=0,this.t0=0,this.degrees=0,this.lastPad=-1}get state(){return this.phase}down(e,t,n,a){if(this.phase!=="idle")return!1;let r=this.hit(t,n);return r<0?!1:(this.phase="pending",this.pointer=e,this.pad=r,this.x0=t,this.y0=n,this.t0=a,this.degrees=0,!0)}tick(e){this.phase==="pending"&&e-this.t0>=this.config.longPressMs&&(this.phase="long",this.emit({kind:"long",pad:this.pad}))}move(e,t,n,a){if(e!==this.pointer)return;let r=t-this.x0,i=n-this.y0;if(this.phase==="pending"){if(this.tick(a),this.phase!=="pending"||Math.hypot(r,i)<this.config.slop)return;Math.abs(i)>=Math.abs(r)?this.phase="pitch":(this.phase="paint",this.lastPad=this.pad,this.emit({kind:"paint",pad:this.pad,phase:"start"}))}if(this.phase==="pitch"){let s=Math.trunc(-i/this.config.pitchPx);s!==this.degrees&&(this.degrees=s,this.emit({kind:"pitch",pad:this.pad,degrees:s,phase:"move"}))}else if(this.phase==="paint"){let s=this.hit(t,n);s>=0&&s!==this.lastPad&&(this.lastPad=s,this.emit({kind:"paint",pad:s,phase:"enter"}))}}up(e,t,n,a){e===this.pointer&&(this.phase==="pending"&&this.move(e,t,n,a),this.phase==="pending"?this.emit({kind:"tap",pad:this.pad}):this.phase==="pitch"?this.emit({kind:"pitch",pad:this.pad,degrees:this.degrees,phase:"commit"}):this.phase==="paint"&&this.emit({kind:"paint-end"}),this.reset())}cancel(e){e===this.pointer&&(this.phase==="pitch"?this.emit({kind:"pitch",pad:this.pad,degrees:0,phase:"cancel"}):this.phase==="paint"&&this.emit({kind:"paint-end"}),this.reset())}reset(){this.phase="idle",this.pointer=-1,this.pad=-1,this.lastPad=-1,this.degrees=0}};function wh(e,t,n,a=Al){let r=!1,i=0,s=(d,u)=>{let p=e.ownerDocument.elementFromPoint?.(d,u),m=[...e.querySelectorAll(t)],h=p?m.findIndex(g=>g===p||g.contains(p)):-1;if(h>=0)return h;let f=-1,b=Number.POSITIVE_INFINITY;return m.forEach((g,v)=>{if(g.hidden)return;let $=g.getBoundingClientRect();if(u<$.top||u>$.bottom)return;let y=Math.abs(d-($.left+$.width/2));y<b&&y<=$.width&&(f=v,b=y)}),f},l=new vh(s,d=>{(d.kind==="paint"||d.kind==="long")&&(r=!0),n(d)},a),c=()=>{i&&clearTimeout(i),i=0};return e.addEventListener("pointerdown",d=>{d.button>0||(r=!1,l.down(d.pointerId,d.clientX,d.clientY,d.timeStamp)&&(c(),i=setTimeout(()=>l.tick(performance.now()),a.longPressMs)))}),e.addEventListener("pointermove",d=>{l.state!=="idle"&&(l.move(d.pointerId,d.clientX,d.clientY,d.timeStamp),l.state!=="pending"&&c())}),e.addEventListener("pointerup",d=>{c(),l.up(d.pointerId,d.clientX,d.clientY,d.timeStamp)}),e.addEventListener("pointercancel",d=>{c(),l.cancel(d.pointerId)}),e.addEventListener("click",d=>{r&&(r=!1,d.stopPropagation(),d.preventDefault())},!0),e.addEventListener("contextmenu",d=>d.preventDefault()),l}var Sl="netcomposer.groups.v1";function tr(){try{return globalThis.localStorage??null}catch{return null}}function Ml(e=tr(),t=Sl){try{let n=JSON.parse(e?.getItem(t)??"{}"),a=new Map;if(n&&typeof n=="object"&&!Array.isArray(n))for(let[r,i]of Object.entries(n))typeof i=="boolean"&&a.set(r,i);return a}catch{return new Map}}function yh(e,t,n,a=Sl){let r=Ml(e,a);r.set(t,n);try{e?.setItem(a,JSON.stringify(Object.fromEntries(r)))}catch{}}function xh(e,t=tr()){return Ml(t).get(e.id)??e.open===!0}function $h(e,t,n){let a=document.createElement("div");a.className="nc-group",a.dataset.ncId=e.id;let r=document.createElement("button");r.type="button",r.className="nc-group-toggle",r.id=`${e.id}-group-toggle`;let i=document.createElement("span");i.className="nc-group-title";let s=document.createElement("span");s.className="nc-group-summary";let l=document.createElement("span");l.className="nc-group-mark",l.setAttribute("aria-hidden","true"),r.append(i,s,l);let c=document.createElement("div");c.className="nc-group-body",c.id=`${e.id}-group-body`,c.setAttribute("role","group"),c.setAttribute("aria-labelledby",r.id),r.setAttribute("aria-controls",c.id);for(let d of e.controls)c.append(n(d,t));return r.addEventListener("click",()=>{let d=a.dataset.ncOpen!=="true";yh(tr(),e.id,d),ho(a,d);let u=t(a);u?.type==="group"&&u.onToggle?.(d)}),a.append(r,c),Cl(a,e),ho(a,xh(e)),Ll(a,e),a}function ho(e,t){e.dataset.ncOpen=t?"true":"false";let n=e.querySelector(":scope > .nc-group-toggle"),a=e.querySelector(":scope > .nc-group-body");n?.setAttribute("aria-expanded",t?"true":"false");let r=n?.querySelector(".nc-group-mark");r&&(r.textContent=t?"−":"+"),a instanceof HTMLElement&&(a.hidden=!t&&e.dataset.ncCollapse!=="phone")}function Cl(e,t){let n=t.collapse==="phone"?"phone":void 0;return e.dataset.ncCollapse===n?!1:(n?e.dataset.ncCollapse=n:delete e.dataset.ncCollapse,!0)}function Ll(e,t){Cl(e,t)&&ho(e,e.dataset.ncOpen==="true");let n=e.querySelector(":scope > .nc-group-toggle > .nc-group-title");n&&n.textContent!==t.title&&(n.textContent=t.title);let a=e.querySelector(":scope > .nc-group-toggle > .nc-group-summary"),r=t.summary??"";a&&a.textContent!==r&&(a.textContent=r)}var pn="application/x-nc-pad",ki="http://www.w3.org/2000/svg";function kh(e){let t=Math.floor((e?.length??0)/2);if(!t)return"";let n=Math.min(48,t),a=[],r=[];for(let i=0;i<n;i++){let s=Math.floor(i*t/n),l=Math.max(s+1,Math.floor((i+1)*t/n)),c=0,d=0;for(let p=s;p<l;p++)c=Math.min(c,e[2*p]??0),d=Math.max(d,e[2*p+1]??0);let u=n===1?50:i/(n-1)*100;a.push(`${u.toFixed(1)} ${(10-Math.min(1,d)*10).toFixed(2)}`),r.push(`${u.toFixed(1)} ${(10-Math.max(-1,c)*10).toFixed(2)}`)}return`M${a.join("L")}L${r.reverse().join("L")}Z`}function Eh(e,t){let n=document.createElement("div");n.className="nc-padgrid",n.dataset.ncId=e.id,n.dataset.ncRow="",n.setAttribute("role","group"),n.setAttribute("aria-label",e.label??"Pads");let a=document.createElement("div");return a.className="nc-padgrid-pads",a.dataset.ncColumns=String(e.columns??2),e.pads.forEach((r,i)=>a.append(Ah(n,i,t))),n.append(a),n.addEventListener("keydown",r=>{r.key==="Escape"&&An(n)}),Il(n,e),n}function Ah(e,t,n){let a=document.createElement("button");a.type="button",a.className="nc-padgrid-pad",a.dataset.ncPad=String(t);let r=document.createElement("span");r.className="nc-padgrid-pad-bar",r.setAttribute("aria-hidden","true");let i=document.createElement("span");i.className="nc-padgrid-pad-name";let s=document.createElement("span");s.className="nc-padgrid-pad-hint";let l=document.createElement("span");l.className="nc-padgrid-pad-badge";let c=document.createElementNS(ki,"svg");c.setAttribute("class","nc-padgrid-pad-wave"),c.setAttribute("viewBox","0 0 100 20"),c.setAttribute("preserveAspectRatio","none"),c.setAttribute("aria-hidden","true");let d=document.createElementNS(ki,"path");return c.append(d),a.append(r,i,s,l,c),Mh(e,a,t,n),i.addEventListener("dblclick",()=>{let u=n(e);u?.type==="padGrid"&&u.onRename&&a.dataset.empty!=="true"&&Tl(e,a,t,n)}),a.addEventListener("dragstart",u=>{if(a.dataset.empty==="true"||!u.dataTransfer){u.preventDefault();return}u.dataTransfer.setData(pn,String(t)),u.dataTransfer.effectAllowed="copyMove",a.dataset.dragging="true"}),a.addEventListener("dragend",()=>delete a.dataset.dragging),a.addEventListener("dragover",u=>{let p=u.dataTransfer?.types??[];!p.includes("Files")&&!p.includes(pn)||(u.preventDefault(),u.stopPropagation(),u.dataTransfer&&(u.dataTransfer.dropEffect=p.includes(pn)&&!u.altKey?"move":"copy"),a.dataset.drop="true")}),a.addEventListener("dragleave",()=>delete a.dataset.drop),a.addEventListener("drop",u=>{delete a.dataset.drop;let p=n(e);if(p?.type!=="padGrid")return;let m=u.dataTransfer?.getData(pn);if(m!==void 0&&m!==""){u.preventDefault(),u.stopPropagation();let f=Number(m);f!==t&&p.onMove?.(f,t,u.altKey);return}let h=u.dataTransfer?.files?.[0];h&&(u.preventDefault(),u.stopPropagation(),p.onFile?.(t,h))}),a}function Sh(e,t,n){let a=n(e);a?.type==="padGrid"&&a.onPress(t)}function Mh(e,t,n,a){let r=0,i=!1,s=0,l=0,c=()=>{window.clearTimeout(r),r=0};t.addEventListener("pointerdown",d=>{if(d.button!==0)return;i=!1,s=d.clientX,l=d.clientY,c();let u=a(e);u?.type==="padGrid"&&(u.onDown?.(n),!(u.onDown&&d.pointerType==="mouse")&&(r=window.setTimeout(()=>{r=0,i=Ei(e,t,n,a)},450)))}),t.addEventListener("pointermove",d=>{r&&Math.hypot(d.clientX-s,d.clientY-l)>8&&c()});for(let d of["pointerup","pointercancel","pointerleave"])t.addEventListener(d,c);t.addEventListener("contextmenu",d=>{d.preventDefault(),c(),i=Ei(e,t,n,a)}),t.addEventListener("click",()=>{if(i){i=!1;return}Sh(e,n,a)})}function Ei(e,t,n,a){let r=a(e);if(r?.type!=="padGrid"||!r.menu)return!1;let i=r.menu(n);if(!i.length)return!1;An(e);let s=document.createElement("div");s.className="nc-slot-scrim",s.setAttribute("aria-hidden","true"),s.addEventListener("pointerdown",u=>{u.preventDefault(),u.stopPropagation(),An(e)}),s.addEventListener("click",u=>u.stopPropagation());let l=document.createElement("div");l.className="nc-slot-menu nc-padgrid-pad-menu",l.setAttribute("role","menu"),l.setAttribute("aria-label",t.getAttribute("aria-label")??"Pad");for(let u of i){let p=document.createElement("button");p.type="button",p.className="nc-menu-btn",p.setAttribute("role","menuitem"),p.dataset.ncMenuItem=u.id,p.textContent=u.label,p.addEventListener("click",()=>{An(e);let m=a(e);m?.type==="padGrid"&&(u.id==="rename"&&m.onRename?Tl(e,t,n,a):m.onMenu?.(n,u.id))}),l.append(p)}e.append(s,l);let c=e.getBoundingClientRect(),d=t.getBoundingClientRect();return l.style.left=`${d.left-c.left}px`,l.style.top=`${d.bottom-c.top}px`,l.querySelector("button")?.focus(),!0}function Tl(e,t,n,a){e.querySelector(":scope > .nc-padgrid-rename")?.remove();let r=a(e);if(r?.type!=="padGrid")return;let i=document.createElement("input");i.type="text",i.className="nc-padgrid-rename",i.maxLength=r.nameMax??24,i.value=r.pads[n]?.label??"",i.setAttribute("aria-label",`Name of pad ${n+1}`);let s=e.getBoundingClientRect(),l=t.getBoundingClientRect();i.style.left=`${l.left-s.left}px`,i.style.top=`${l.top-s.top}px`,i.style.width=`${l.width}px`;let c=!1,d=u=>{if(c)return;c=!0;let p=i.value.trim();i.remove(),t.focus();let m=a(e);u&&p&&m?.type==="padGrid"&&m.onRename?.(n,p)};i.addEventListener("keydown",u=>{u.stopPropagation(),u.key==="Enter"?d(!0):u.key==="Escape"&&d(!1)}),i.addEventListener("blur",()=>d(!0));for(let u of["pointerdown","click","dblclick"])i.addEventListener(u,p=>p.stopPropagation());e.append(i),i.focus(),i.select()}function An(e){for(let t of e.querySelectorAll(":scope > .nc-slot-scrim, :scope > .nc-padgrid-pad-menu"))t.remove()}function Il(e,t){let n=e.querySelectorAll(".nc-padgrid-pad");t.pads.forEach((a,r)=>{let i=n[r];if(!(i instanceof HTMLButtonElement))return;let s=i.querySelector(".nc-padgrid-pad-name"),l=i.querySelector(".nc-padgrid-pad-hint"),c=i.querySelector(".nc-padgrid-pad-wave path"),d=i.querySelector(".nc-padgrid-pad-badge");d&&(d.textContent=a.empty?"":a.badge??""),i.draggable=!a.empty,a.empty?(i.dataset.empty="true",s&&(s.textContent=t.emptyLabel??"Load"),l&&(l.textContent=t.emptyHint??"tap or drop"),c?.setAttribute("d","")):(delete i.dataset.empty,s&&(s.textContent=a.label),l&&(l.textContent=a.hint??""),c?.setAttribute("d",kh(a.peaks))),!a.empty&&a.hint?i.dataset.hint="true":delete i.dataset.hint,a.lane?i.dataset.ncLane=String(a.lane):delete i.dataset.ncLane;let u=t.selected===r;u?i.dataset.selected="true":delete i.dataset.selected,i.setAttribute("aria-pressed",u?"true":"false"),a.playing?i.dataset.playing="true":delete i.dataset.playing,i.setAttribute("aria-label",a.empty?`Pad ${r+1}, empty: load a sample`:`Pad ${r+1}, ${a.label}${a.hint?`, ${a.hint}`:""}${a.badgeLabel?`, ${a.badgeLabel}`:""}${u?", selected":""}`)})}function J(){let e=document.createElement("i");return e.className="nc-token-probe",e.dataset.ncProbe="",e}function rn(e,t){let n=document.createElement("div");n.className="nc-field",n.dataset.ncRow="",n.dataset.ncId=e;let a=document.createElement("label");a.className="nc-label",a.htmlFor=e,a.textContent=t;let r=document.createElement("span");return r.className="nc-readout",r.dataset.ncReadout="",n.append(a,r),n}function Ai(e,t){let n=e.querySelector("[data-nc-probe]");e.textContent=t,n&&e.append(n)}function wt(e){if(!Number.isFinite(e))return"";let t=Math.round(e*100)/100;return String(t)}var Ch=450,Si=8;function we(){let e=document.createElement("span");return e.className="nc-hit",e.setAttribute("aria-hidden","true"),e}function Lh(e){let t=Ju(e,"target-min");return t>0?t:44}function Th(e){if(!(e instanceof HTMLElement))return;let t=[...e.querySelectorAll(".nc-hit")],n=Lh(e),a=n/2,r=t.map(i=>i.parentElement?.getBoundingClientRect()??null);for(let i=0;i<t.length;i++){let s=t[i],l=r[i];if(!(s instanceof HTMLElement)||!l||l.width===0||l.height===0)continue;if(l.width>=n&&l.height>=n){s.style.display="none";continue}let c=l.left+l.width/2,d=l.top+l.height/2,u=c-a,p=c+a,m=d-a,h=d+a;for(let f=0;f<t.length;f++){if(i===f)continue;let b=r[f];if(!b||b.width===0)continue;let g=b.left+b.width/2,v=b.top+b.height/2;Math.abs(v-d)<a*2&&(g>c?p=Math.min(p,(c+g)/2):g<c&&(u=Math.max(u,(c+g)/2))),Math.abs(g-c)<a*2&&(v>d?h=Math.min(h,(d+v)/2):v<d&&(m=Math.max(m,(d+v)/2)))}u=Math.min(u,l.left),p=Math.max(p,l.right),m=Math.min(m,l.top),h=Math.max(h,l.bottom),s.style.left=`${u-l.left}px`,s.style.top=`${m-l.top}px`,s.style.width=`${Math.max(0,p-u)}px`,s.style.height=`${Math.max(0,h-m)}px`,s.style.transform="none"}}function Pl(){return'<svg viewBox="0 0 14 14" aria-hidden="true"><path fill="currentColor" d="M7 0 8.1 5.9 14 7 8.1 8.1 7 14 5.9 8.1 0 7 5.9 5.9Z"/></svg>'}function Mi(){return'<svg viewBox="0 0 14 14" aria-hidden="true"><rect x="1" y="1" width="12" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="4.5" cy="4.5" r="1.1" fill="currentColor"/><circle cx="9.5" cy="4.5" r="1.1" fill="currentColor"/><circle cx="7" cy="7" r="1.1" fill="currentColor"/><circle cx="4.5" cy="9.5" r="1.1" fill="currentColor"/><circle cx="9.5" cy="9.5" r="1.1" fill="currentColor"/></svg>'}var Fl=new Set(["slider","select","choice","readout","position","canvas"]);function Qe(e,t){let n=Ih(e,t);return Fl.has(e.type)&&e.help&&n instanceof HTMLElement&&se(n,e.help),n}function Ih(e,t){switch(e.type){case"slider":return Ph(e,t);case"select":return Nh(e,t);case"toggle":return zh(e,t);case"button":return Dh(e,t);case"readout":return qh(e);case"label":return Oh(e);case"note":return Ci(e);case"knob":return _h(e,t);case"choice":return Uh(e,t);case"slotRow":return Wh(e,t);case"stepGrid":return Qh(e,t);case"canvas":return nm(e);case"fx":return pm(e,t);case"eqGraph":return Ip(e,t);case"levelSteps":return Xp(e,t);case"group":return $h(e,t,Qe);case"strip":return om(e,t);case"stripAdd":return lm(e,t);case"padGrid":return Eh(e,t);case"moves":return jh(e,t);case"position":return Yh(e);default:return Ci({id:"unknown",text:""})}}function ge(e,t){if(!(!(e instanceof Element)||e.dataset.ncId!==t.id)){if(Fl.has(t.type)&&e instanceof HTMLElement&&se(e,t.help),t.type==="position"){jl(e,t);return}if(t.type==="slider"&&e instanceof HTMLElement){let n=e.querySelector("input"),a=e.querySelector("label");a&&(a.textContent=t.label),n instanceof HTMLInputElement&&(n.disabled=t.disabled===!0,Dl(n,t.modulated===!0),document.activeElement!==n&&(n.value=String(Nl(t))),t.valueText?n.setAttribute("aria-valuetext",t.valueText):n.removeAttribute("aria-valuetext"));let r=e.querySelector("[data-nc-readout]");r&&(r.textContent=t.valueText??wt(t.value))}else if(t.type==="select"){let n=e.querySelector("select");n instanceof HTMLSelectElement&&document.activeElement!==n&&(n.value=t.value)}else if(t.type==="toggle"&&e instanceof HTMLButtonElement)e.setAttribute("aria-pressed",t.pressed?"true":"false");else if(t.type==="button"&&e instanceof HTMLButtonElement)e.dataset.on=t.on?"true":"false",e.setAttribute("aria-pressed",t.on?"true":"false"),Ai(e,t.label),t.ariaLabel?e.setAttribute("aria-label",t.ariaLabel):e.removeAttribute("aria-label");else if(t.type==="readout"){let n=e.querySelector("[data-nc-readout]");n&&(n.textContent=t.value)}else if(t.type==="label"||t.type==="note")Ai(e,t.text),t.type==="note"&&e instanceof HTMLElement&&(t.tone?e.dataset.ncTone=t.tone:delete e.dataset.ncTone);else if(t.type==="knob"){e instanceof HTMLElement&&se(e,t.help);let n=e.querySelector(".nc-knob");n instanceof HTMLElement&&Hh(n,t);let a=e.querySelector("[data-nc-readout]");a&&(a.textContent=t.valueText??wt(t.value))}else if(t.type==="choice")ql(e,t);else if(t.type==="slotRow")Ol(e,t);else if(t.type==="stepGrid")fo(e,t);else if(t.type==="padGrid")Il(e,t);else if(t.type==="moves")zl(e,t);else if(t.type==="canvas"&&e instanceof HTMLElement){let n=e.querySelector("canvas");n instanceof HTMLCanvasElement&&(Go(n,t),Vl(e,n,t))}else if(t.type==="eqGraph")cl(e,t);else if(t.type==="levelSteps")bl(e,t);else if(t.type==="strip"){Gl(e,t);for(let n of t.sends??[]){let a=e.querySelector(`[data-nc-id="${ut(n.id)}"]`);a instanceof Element&&ge(a,{...n,type:"knob",compact:!0})}}else if(t.type==="stripAdd")_l(e,t);else if(t.type==="group"){Ll(e,t);for(let n of t.controls){let a=e.querySelector(`[data-nc-id="${ut(n.id)}"]`);a instanceof Element&&ge(a,n)}}else if(t.type==="fx"){nc(e,t);for(let n of[...t.controls,...t.more??[]]){let a=e.querySelector(`[data-nc-id="${ut(n.id)}"]`);a instanceof Element&&ge(a,n)}}}}function Ph(e,t){let n=rn(e.id,e.label);n.dataset.ncSlider="";let a=document.createElement("input");a.type="range",a.className="nc-range",a.id=e.id;let r=an(e.taper,e.min,e.max);a.min=String(r?0:e.min),a.max=String(r?1e3:e.max),a.step=String(r?1:e.step),r&&(a.dataset.ncTaper=e.taper),a.value=String(Nl(e)),a.disabled=e.disabled===!0,a.dataset.ncId=e.id;let i=l=>r?jn(l.taper??e.taper,l.min,l.max,a.value,l.step):Number(a.value);a.addEventListener("input",()=>{let l=t(a);l?.type==="slider"&&l.onChange(i(l))}),a.addEventListener("change",()=>{let l=t(a);l?.type==="slider"&&l.onCommit?.(i(l))}),r&&a.addEventListener("keydown",l=>{let c=t(a);if(c?.type!=="slider"||a.disabled)return;let d=c.taper??e.taper,u=Uo(d,c.min,c.max,c.value,l.key,l.shiftKey,c.step);u!==null&&(l.preventDefault(),a.value=String(Ut(d,c.min,c.max,u)),c.onChange(u),c.onCommit?.(u))});let s=n.querySelector("[data-nc-readout]");return n.insertBefore(a,s),e.onTap&&n.insertBefore(Fh(e,a,t),s),n.append(J()),ge(n,e),n}function Nl(e){return an(e.taper,e.min,e.max)?Ut(e.taper,e.min,e.max,e.value):e.value}function Fh(e,t,n){let a=document.createElement("button");a.type="button",a.className="nc-tap",a.dataset.ncTap=e.id,a.textContent="Tap",a.setAttribute("aria-label",`Tap ${e.label.toLowerCase()}`),a.title=`Tap ${e.label.toLowerCase()}: tap the beat, two taps or more`,a.append(we());let r=i=>{let s=n(t);s?.type==="slider"&&s.onTap?.(i)};return a.addEventListener("pointerdown",i=>{i.button===0&&r(i.timeStamp)}),a.addEventListener("keydown",i=>{i.repeat||i.key!=="Enter"&&i.key!==" "||(i.preventDefault(),r(i.timeStamp))}),a}function Nh(e,t){let n=rn(e.id,e.label),a=document.createElement("select");a.className="nc-select",a.id=e.id,a.dataset.ncId=e.id;let r=null;for(let i of e.options){let s=document.createElement("option");s.value=i.value,s.textContent=i.label,i.disabled&&(s.disabled=!0),i.group?r?.getAttribute("label")!==i.group&&(r=document.createElement("optgroup"),r.setAttribute("label",i.group),a.append(r)):r=null,(r??a).append(s)}return a.value=e.value,a.addEventListener("change",()=>{let i=t(a);i?.type==="select"&&i.onChange(a.value)}),n.append(a,J()),n}function zh(e,t){let n=document.createElement("button");return n.type="button",n.className="nc-toggle",n.id=e.id,n.dataset.ncId=e.id,n.dataset.ncRow="",e.role&&(n.dataset.ncRole=e.role),n.textContent=e.label,n.addEventListener("click",()=>{let a=t(n);a?.type==="toggle"&&a.onPress()}),n.append(J()),ge(n,e),n}function Dh(e,t){let n=document.createElement("button");if(n.type="button",n.className="nc-btn",n.id=e.id,n.dataset.ncId=e.id,n.addEventListener("click",()=>{let i=t(n);i?.type==="button"&&i.onPress()}),n.append(J()),ge(n,e),!e.onSparkle)return n;let a=document.createElement("div");a.className="nc-play-row";let r=document.createElement("button");return r.type="button",r.className="nc-sparkle-btn",r.dataset.ncSparkle=e.id,r.setAttribute("aria-label","Surprise me"),r.title=e.sparkleTitle??"Surprise me",r.innerHTML=Pl(),r.addEventListener("click",()=>{let i=n.closest(".nc-module")?.querySelector(".nc-slot-row");i instanceof HTMLElement&&Hl(i);let s=t(n);s?.type==="button"&&s.onSparkle?.()}),a.append(n,r),a}function qh(e){let t=rn(e.id,e.label);return t.append(J()),ge(t,e),t}var Bh=450;function jh(e,t){let n=document.createElement("div");n.className="nc-moves",n.dataset.ncId=e.id,n.dataset.ncRow="",n.setAttribute("role","group"),n.setAttribute("aria-label",e.label??"Moves");for(let a of e.groups){let r=document.createElement("div");r.className="nc-moves-row",r.setAttribute("role","group"),r.setAttribute("aria-label",a.label),a.title&&(r.title=a.title);let i=document.createElement("span");i.className="nc-moves-label",i.setAttribute("aria-hidden","true"),i.textContent=a.label;let s=document.createElement("div");s.className="nc-moves-btns";for(let l of a.moves){let c=document.createElement("button");c.type="button",c.className="nc-moves-btn",c.dataset.ncMove=l.id,c.title=l.title??l.text,c.setAttribute("aria-label",`${a.label} ${l.text}`),c.append(Rh(l.icon)),c.addEventListener("click",()=>{let d=t(n);d?.type==="moves"&&d.onMove(l.id)}),s.append(c)}r.append(i,s),n.append(r)}return zl(n,e),n}function zl(e,t){for(let n of t.groups)for(let a of n.moves){let r=e.querySelector(`[data-nc-move="${ut(a.id)}"]`);r instanceof HTMLButtonElement&&(r.disabled=a.disabled===!0)}}function Rh(e){let t="http://www.w3.org/2000/svg",n=document.createElementNS(t,"svg");if(n.setAttribute("viewBox","0 0 16 16"),n.setAttribute("aria-hidden","true"),n.setAttribute("class","nc-moves-icon"),e?.stroke){let a=document.createElementNS(t,"path");a.setAttribute("d",e.stroke),a.setAttribute("fill","none"),a.setAttribute("stroke","currentColor"),a.setAttribute("stroke-width","1.5"),a.setAttribute("stroke-linecap","round"),a.setAttribute("stroke-linejoin","round"),n.append(a)}if(e?.fill){let a=document.createElementNS(t,"path");a.setAttribute("d",e.fill),a.setAttribute("fill","currentColor"),n.append(a)}return n}function Oh(e){let t=document.createElement("span");return t.className="nc-label",t.dataset.ncId=e.id,t.dataset.ncText="",t.textContent=e.text,t.append(J()),t}function Ci(e){let t=document.createElement("p");return t.className="nc-note",t.dataset.ncId=e.id,t.dataset.ncRow="",e.tone&&(t.dataset.ncTone=e.tone),t.textContent=e.text,t.append(J()),t}function Li(e){if(typeof e.valueText=="string")return e.valueText;let t=wt(e.value),n=typeof e.unit=="string"?e.unit:"";return n===""?t:n==="%"?`${t}%`:`${t} ${n}`}function Dl(e,t){t?e.dataset.modulated="true":delete e.dataset.modulated}function Hh(e,t){let n=Bn(t.taper,t.min,t.max,t.value);Dl(e,t.modulated===!0);let a=Math.round(n*270);if(e.style.setProperty("--knob-turn",String(a)),t.bipolar){let r=typeof t.origin=="number"&&Number.isFinite(t.origin)?Math.round(Bn(t.taper,t.min,t.max,t.origin)*270):135;e.style.setProperty("--knob-from",String(Math.min(a,r))),e.style.setProperty("--knob-to",String(Math.max(a,r)))}e.setAttribute("role","slider"),e.setAttribute("aria-valuemin",String(t.min)),e.setAttribute("aria-valuemax",String(t.max)),e.setAttribute("aria-valuenow",String(t.value)),e.setAttribute("aria-valuetext",Li(t)),e.setAttribute("aria-label",t.ariaLabel??t.label),e.title=`${t.ariaLabel??t.label}: ${Li(t)}`}function Vh(e,t){if(an(e.taper,e.min,e.max))return Uo(e.taper,e.min,e.max,e.value,t.key,t.shiftKey,e.step);let n=e.max-e.min||1,a=typeof e.step=="number"&&e.step>0?e.step:n/100,r=t.shiftKey?a/10:a;return t.key==="Home"?e.min:t.key==="End"?e.max:t.key==="PageUp"?e.value+a*10:t.key==="PageDown"?e.value-a*10:t.key==="ArrowUp"||t.key==="ArrowRight"?e.value+r:t.key==="ArrowDown"||t.key==="ArrowLeft"?e.value-r:null}function _h(e,t){let n=rn(e.id,e.label);e.compact&&(n.dataset.ncCompact=""),e.bipolar&&(n.dataset.ncBipolar="");let a=document.createElement("button");a.type="button",a.className="nc-knob",a.dataset.ncId=e.id;let r=document.createElement("i");r.className="nc-knob-mark",a.append(r);let i=0,s=0;a.addEventListener("pointerdown",d=>{i=d.clientY;let u=t(a);s=u&&"value"in u?Number(u.value):0,a.setPointerCapture?.(d.pointerId),n.dataset.ncDragging="true"});let l=()=>delete n.dataset.ncDragging;a.addEventListener("pointerup",l),a.addEventListener("pointercancel",l),a.addEventListener("lostpointercapture",l),a.addEventListener("pointermove",d=>{if(a.hasPointerCapture&&!a.hasPointerCapture(d.pointerId))return;let u=t(a);if(u?.type!=="knob")return;if(an(u.taper,u.min,u.max)){let h=Bn(u.taper,u.min,u.max,s)-(d.clientY-i)/120;u.onChange(rl(u.taper,u.min,u.max,h));return}let p=u.max-u.min||1,m=Math.min(u.max,Math.max(u.min,s-(d.clientY-i)*p/120));u.onChange(m)}),a.addEventListener("dblclick",()=>{let d=t(a);d?.type==="knob"&&typeof d.defaultValue=="number"&&d.onChange(d.defaultValue)}),a.addEventListener("keydown",d=>{let u=t(a);if(u?.type!=="knob")return;let p=Vh(u,d);p!==null&&(d.preventDefault(),u.onChange(Math.min(u.max,Math.max(u.min,p))))});let c=n.querySelector("[data-nc-readout]");return n.insertBefore(a,c),n.append(J()),ge(n,e),n}function Uh(e,t){let n=document.createElement("div"),a=e.options.length>0&&e.options.every(r=>typeof r.icon=="string");if(n.className=a?"nc-lsteps-shapes":"nc-choice-row",a&&(n.dataset.ncIcons=""),n.dataset.ncId=e.id,n.dataset.ncRow="",n.setAttribute("role","tablist"),n.setAttribute("aria-label",e.label),e.caption){let r=document.createElement("span");r.className="nc-label nc-choice-caption",r.setAttribute("aria-hidden","true"),r.textContent=e.caption,n.dataset.ncCaption="",n.append(r)}for(let r of e.options){let i=document.createElement("button");if(i.type="button",i.className=a?"nc-lsteps-shape":"nc-choice",i.dataset.ncChoice=r.value,i.setAttribute("role","tab"),a){let s=document.createElementNS(Ti,"svg");s.setAttribute("class","nc-lsteps-ico"),s.setAttribute("viewBox",e.iconBox??"0 0 20 10"),s.setAttribute("aria-hidden","true"),s.setAttribute("focusable","false");let l=document.createElementNS(Ti,"path");l.setAttribute("d",r.icon),s.append(l),i.append(s),i.setAttribute("aria-label",r.label),se(i,r.help)}else i.textContent=r.label;i.addEventListener("click",()=>{let s=t(n);s?.type==="choice"&&s.onChange(r.value)}),i.addEventListener("keydown",s=>{let l=[...n.querySelectorAll("[data-nc-choice]")],c=l.indexOf(i),d=c;if(s.key==="ArrowRight"||s.key==="ArrowDown")d=(c+1)%l.length;else if(s.key==="ArrowLeft"||s.key==="ArrowUp")d=(c-1+l.length)%l.length;else if(s.key==="Home")d=0;else if(s.key==="End")d=l.length-1;else return;let u=l[d];u instanceof HTMLButtonElement&&(s.preventDefault(),u.focus(),u.click())}),n.append(i)}return n.append(J()),ql(n,e),n}function ql(e,t){for(let n of e.querySelectorAll("[data-nc-choice]")){if(!(n instanceof HTMLButtonElement))continue;let a=n.dataset.ncChoice===t.value;n.setAttribute("aria-selected",a?"true":"false"),n.tabIndex=a?0:-1}}var Ti="http://www.w3.org/2000/svg",Gh=33,nr=new WeakMap,Bl=e=>`${((Math.max(-1,Math.min(1,Number(e)||0))+1)*50).toFixed(2)}%`;function Yh(e){let t=rn(e.id,e.label);t.dataset.ncSlider="",t.dataset.ncPosition="",t.querySelector("label")?.removeAttribute("for");let n=document.createElement("div");n.setAttribute("role","img"),Object.assign(n.style,{gridArea:"range",position:"relative",height:"var(--nc-ui-slider-pitch)",display:"flex",alignItems:"center",gap:"var(--nc-ui-control-gap)"});let a=c=>{let d=document.createElement("span");return d.textContent=c,d.setAttribute("aria-hidden","true"),Object.assign(d.style,{fontFamily:"var(--nc-ui-font-readout)",fontSize:"var(--nc-ui-scale-size)",color:"var(--nc-ui-text-sub)"}),d},r=document.createElement("span");Object.assign(r.style,{position:"relative",flex:"1 1 auto",alignSelf:"stretch"});let i=c=>{let d=document.createElement("span");return Object.assign(d.style,{position:"absolute",top:"50%"},c),r.append(d),d};i({left:"0",right:"0",height:"var(--nc-ui-hairline)",background:"var(--nc-ui-slider-track)",transform:"translateY(-50%)"});let s=i({height:"var(--nc-ui-border-thick)",background:"var(--nc-ui-accent-tint)",transform:"translateY(-50%)"});i({left:"50%",width:"var(--nc-ui-hairline)",height:"var(--nc-ui-space-8)",background:"var(--nc-ui-text-sub)",transform:"translate(-50%, -50%)"});let l=i({width:"var(--nc-ui-space-8)",height:"var(--nc-ui-space-8)",borderRadius:"var(--nc-ui-radius-round)",background:"var(--nc-ui-accent)",boxShadow:"0 0 0 var(--nc-ui-space-3) var(--nc-ui-accent-faint)",transform:"translate(-50%, -50%)"});return l.dataset.ncDot="",n.append(a(e.ends?.[0]??"L"),r,a(e.ends?.[1]??"R")),t.insertBefore(n,t.querySelector("[data-nc-readout]")),t.append(J()),nr.set(t,{control:e,span:s,dot:l,shown:NaN,loop:0}),jl(t,e),t}function Ii(e,t){let n=nr.get(e);if(!n||t===n.shown)return;n.shown=t,n.dot.style.left=Bl(t);let a=e.querySelector("[data-nc-readout]"),r=n.control.text?n.control.text(t):wt(t);a&&(a.textContent=r),e.querySelector('[role="img"]')?.setAttribute("aria-label",`${n.control.label}: ${r}`)}function jl(e,t){let n=nr.get(e);if(!n)return;n.control=t;let[a,r]=t.range??[t.value,t.value];n.span.style.left=Bl(Math.min(a,r)),n.span.style.width=`${((Math.min(1,Math.max(a,r))-Math.max(-1,Math.min(a,r)))*50).toFixed(2)}%`,n.shown=NaN,Ii(e,t.read?.()??t.value);let i=e.ownerDocument?.defaultView;if(n.loop||!t.read||!i?.requestAnimationFrame)return;let s=0,l=c=>{n.loop=0,!(!e.isConnected||!n.control.read)&&(c-s>=Gh&&(s=c,Ii(e,n.control.read()??n.control.value)),n.loop=i.requestAnimationFrame(l))};n.loop=i.requestAnimationFrame(l)}function Wh(e,t){let n=document.createElement("div");n.className="nc-slot-row",n.dataset.ncRow="",n.dataset.ncId=e.id;let a=document.createElement("div");a.className="nc-snap-row",a.setAttribute("role","group"),a.setAttribute("aria-label","Snapshots");for(let u=0;u<e.slots.length;u++){let p=e.slots[u],m=document.createElement("span");m.className="nc-snap-wrap";let h=document.createElement("button");h.type="button",h.className="nc-snap",h.dataset.ncSlot=String(u),h.textContent=p.label,h.title="Recall. Long-press to save or clear. Shift-click saves. Option-click clears.",m.append(h,we()),Xh(m,h,n,u,t),a.append(m)}let r=e.onSparkle?document.createElement("button"):null;r&&(r.type="button",r.className="nc-sparkle",r.setAttribute("aria-label","Surprise me"),r.innerHTML=Pl(),r.append(we()),r.addEventListener("click",()=>{Hl(n);let u=t(n);u?.type==="slotRow"&&u.onSparkle?.()}));let i=document.createElement("div");i.className="nc-field nc-morph-field",i.dataset.ncSlider="";let s=document.createElement("span");s.className="nc-label",s.textContent="Morph";let l=document.createElement("input");l.type="range",l.className="nc-range nc-morph",l.min="0",l.max="4",l.step="0.01",l.setAttribute("aria-label","Morph time"),l.addEventListener("input",()=>{let u=t(n);u?.type==="slotRow"&&u.onMorph(Number(l.value))});let c=document.createElement("span");c.className="nc-readout nc-morph-readout",c.dataset.ncMorph="",i.append(s,c,l);let d=document.createElement("div");return d.className="nc-slot-line",d.append(a,...r?[r]:[]),n.append(d,i,J()),Rl(n,t),Ol(n,e),n}function Pi(e,t,n,a){let r=n(e);if(r?.type!=="slotRow")return;Ft(e);let i=a.shiftKey?"store":a.altKey?"clear":"recall";r.onSlot(t,i)}function Xh(e,t,n,a,r){let i=0,s=0,l=0,c=!1,d=!1,u=!1,p=!1,m=()=>{window.clearTimeout(i),i=0},h=v=>{let $=v.clientX-s,y=v.clientY-l;$*$+y*y>Si*Si&&(c=!0,m())},f=()=>{p&&(p=!1,window.removeEventListener("pointermove",h),window.removeEventListener("pointerup",b),window.removeEventListener("pointercancel",g))},b=v=>{let $=i!==0&&!c&&!d;m(),f(),$&&(u=!0,Pi(n,a,r,v))},g=()=>{c=!0,m(),f()};e.addEventListener("pointerdown",v=>{v.button===0&&(f(),d=!1,c=!1,u=!1,s=v.clientX,l=v.clientY,m(),i=window.setTimeout(()=>{i=0,!c&&(d=!0,Kh(n,t,a,r))},Ch),p=!0,window.addEventListener("pointermove",h),window.addEventListener("pointerup",b),window.addEventListener("pointercancel",g))}),e.addEventListener("contextmenu",v=>v.preventDefault()),e.addEventListener("click",v=>{if(u||d||c){u=!1,d=!1,c=!1;return}Pi(n,a,r,v)})}function Rl(e,t){if(e.querySelector(".nc-slot-menu"))return;let n=document.createElement("div");n.className="nc-slot-menu",n.hidden=!0,n.setAttribute("role","menu"),n.setAttribute("aria-label","Slot");let a=Fi("Save","store"),r=Fi("Clear","clear");n.append(a,r);let i=document.createElement("div");i.className="nc-slot-scrim",i.hidden=!0,i.setAttribute("aria-hidden","true"),i.addEventListener("pointerdown",s=>{s.preventDefault(),s.stopPropagation(),Ft(e)}),i.addEventListener("click",s=>s.stopPropagation()),e.append(i,n),n.addEventListener("click",s=>{let l=s.target;if(!(l instanceof HTMLButtonElement))return;let c=t(e);if(c?.type!=="slotRow")return;let d=Number(n.dataset.ncIndex);l.dataset.ncSlotOp==="store"?(c.onSlot(d,"store"),Ft(e)):l.dataset.ncSlotOp==="clear"&&(c.onSlot(d,"clear"),Ft(e))}),e.addEventListener("keydown",s=>{s.key==="Escape"&&Ft(e)})}function Fi(e,t){let n=document.createElement("button");return n.type="button",n.className="nc-menu-btn",n.dataset.ncSlotOp=t,n.setAttribute("role","menuitem"),n.textContent=e,n}function Kh(e,t,n,a){Rl(e,a);let r=e.querySelector(".nc-slot-menu");if(!(r instanceof HTMLElement))return;let i=e.querySelector(".nc-slot-scrim");i instanceof HTMLElement&&(i.hidden=!1),r.hidden=!1,r.dataset.ncIndex=String(n);let s=e.getBoundingClientRect(),l=t.getBoundingClientRect();r.style.left=`${l.left-s.left}px`,r.style.top=`${l.bottom-s.top}px`,r.querySelector("button")?.focus()}function Ft(e){let t=e.querySelector(".nc-slot-menu"),n=e.querySelector(".nc-slot-scrim");t instanceof HTMLElement&&(t.hidden=!0),n instanceof HTMLElement&&(n.hidden=!0)}function Ol(e,t){for(let r of e.querySelectorAll("[data-nc-slot]")){if(!(r instanceof HTMLButtonElement))continue;let i=Number(r.dataset.ncSlot),s=t.slots[i];if(!s)continue;r.textContent=s.label,s.filled?r.dataset.filled="true":delete r.dataset.filled,s.active?r.dataset.active="true":delete r.dataset.active,s.edited?r.dataset.edited="true":delete r.dataset.edited,s.queued?r.dataset.queued="true":delete r.dataset.queued,s.queued&&s.pulse?r.dataset.pulse="true":delete r.dataset.pulse;let l=[s.filled?"saved":"empty",s.active?"playing":"",s.edited?"edited":"",s.queued?"queued, tap again to switch now":""];r.setAttribute("aria-label",[s.label,...l.filter(Boolean)].join(", "))}let n=e.querySelector(".nc-morph");n instanceof HTMLInputElement&&document.activeElement!==n&&(n.value=String(t.morph));let a=e.querySelector("[data-nc-morph]");a&&(a.textContent=t.morphText)}function Hl(e){let t=e.dataset.ncLastFill||null,n=Ru(t);e.dataset.ncLastFill=n;let a=Ou(n);if(a)for(let[r,i]of Object.entries(a))e.style.setProperty(r,i)}function Jh(e,t){let n=document.createElement("button");n.type="button",n.className="nc-fill",n.dataset.ncFill="",n.textContent="Fill",n.title="Hold for a fill",n.setAttribute("aria-pressed","false");let a=!1,r=i=>{if(a===i)return;a=i,n.setAttribute("aria-pressed",i?"true":"false");let s=t(e);s?.type==="stepGrid"&&s.onFill?.(i)};n.addEventListener("pointerdown",i=>{i.button===0&&(i.preventDefault(),n.setPointerCapture?.(i.pointerId),r(!0))});for(let i of["pointerup","pointercancel","lostpointercapture","blur"])n.addEventListener(i,()=>r(!1));return n.addEventListener("keydown",i=>{i.key!==" "&&i.key!=="Enter"||(i.preventDefault(),i.repeat||r(!0))}),n.addEventListener("keyup",i=>{i.key!==" "&&i.key!=="Enter"||(i.preventDefault(),r(!1))}),n.addEventListener("contextmenu",i=>i.preventDefault()),n}function Qh(e,t){let n=document.createElement("div");n.className="nc-section",n.dataset.ncId=e.id;let a=document.createElement("div");a.className="nc-seg",a.setAttribute("role","radiogroup"),a.setAttribute("aria-label","Step tool");let r=g=>{let v=document.createElement("button");return v.type="button",v.setAttribute("role","radio"),v.textContent=g,a.append(v),v},i=r("Note"),s=r("Accent");s.dataset.ncAccentMode="";let l=g=>{for(let v of[i,s]){let $=v===g;v.setAttribute("aria-checked",$?"true":"false"),v.tabIndex=$?0:-1}};l(i);for(let g of[i,s])g.addEventListener("click",()=>l(g));a.addEventListener("keydown",g=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(g.key))return;g.preventDefault();let v=s.getAttribute("aria-checked")==="true"?i:s;l(v),v.focus()});let c=document.createElement("div");if(c.className="nc-step-tools",c.append(a),e.onFill&&c.append(Jh(n,t)),e.onClear){let g=document.createElement("button");g.type="button",g.className="nc-fill nc-clear",g.dataset.ncClear="",g.textContent=e.clearLabel??"Clear",g.title="Clear every step (Undo takes it back)",g.addEventListener("click",()=>{let v=t(n);v?.type==="stepGrid"&&v.onClear?.()}),c.append(g)}n.append(c);for(let g of e.rows){let v=document.createElement("div");v.className="nc-row",v.dataset.ncRow="";let $=document.createElement("button");$.type="button",$.className="nc-name",$.textContent=g.label,$.setAttribute("aria-label",`Select ${g.label}`),g.lane&&($.dataset.ncLane=String((g.lane-1)%4+1));let y=!1,A=0;$.addEventListener("pointerdown",E=>{y=!1,!(E.pointerType==="mouse"||E.button!==0)&&(A=window.setTimeout(()=>{let M=t(n);M?.type!=="stepGrid"||!M.selectedRows||(y=!0,M.onSelectRow?.(M.rows.findIndex(P=>P.id===g.id),!0))},Bh))});for(let E of["pointerup","pointercancel","pointerleave"])$.addEventListener(E,()=>window.clearTimeout(A));$.addEventListener("contextmenu",E=>{y&&E.preventDefault()}),$.addEventListener("click",E=>{let M=t(n);if(M?.type!=="stepGrid")return;if(y){y=!1;return}let P=M.rows.findIndex(ne=>ne.id===g.id),re=!!M.selectedRows&&(E.shiftKey||E.metaKey||E.ctrlKey);M.onSelectRow?.(P,re)}),$.addEventListener("keydown",E=>Zh(n,$,E));let C=[];for(let E of["mute","solo"]){if(!(E==="mute"?e.onMute:e.onSolo))continue;let M=document.createElement("span");M.className="nc-ms-wrap";let P=document.createElement("button");P.type="button",P.className="nc-ms",P.dataset.ncMs=E,P.textContent=E==="mute"?"M":"S",P.setAttribute("aria-label",`${E==="mute"?"Mute":"Solo"} ${g.label}`),M.append(P,we()),M.addEventListener("click",()=>{let re=t(n);if(re?.type!=="stepGrid")return;let ne=re.rows.findIndex(sa=>sa.id===g.id);(E==="mute"?re.onMute:re.onSolo)?.(ne)}),C.push(M)}let S=document.createElement("div");S.className="nc-steps";for(let E=0;E<g.steps.length;E++){let M=document.createElement("span");M.className="nc-step-wrap";let P=document.createElement("button");P.type="button",P.className="nc-step",P.dataset.ncStep=`${g.id}:${E}`,P.setAttribute("aria-label",`${g.label} step ${E+1}`),M.append(P,we()),M.addEventListener("click",re=>{let ne=t(n);if(ne?.type!=="stepGrid")return;let sa=ne.rows.findIndex($d=>$d.id===g.id),xd=s.getAttribute("aria-checked")==="true";ne.onToggle(sa,E,re.shiftKey||xd)}),S.append(M)}if(e.onLength&&S.append(em(n,S,g,t)),v.append(...C,$,S),e.onDice){let E=document.createElement("button");E.type="button",E.className="nc-sparkle nc-row-dice",E.dataset.ncDice=g.id,E.setAttribute("aria-label",`Re-roll ${g.label}`),E.title=`Re-roll ${g.label}: new steps for this lane (Undo takes it back)`,E.innerHTML=Mi(),E.append(we()),E.addEventListener("click",()=>{let M=t(n);M?.type==="stepGrid"&&M.onDice?.(M.rows.findIndex(P=>P.id===g.id))}),v.append(E)}v.addEventListener("click",E=>{if(E.target!==v)return;let M=t(n);M?.type==="stepGrid"&&M.onSelectRow?.(M.rows.findIndex(P=>P.id===g.id))}),Ni(n,S,".nc-step-wrap",t,s,()=>g.id),n.append(v)}let d=document.createElement("div");d.className="nc-pads-head";let u=(g,v,$)=>{let y=document.createElement("button");return y.type="button",y.className=g,y.textContent=v,$&&y.setAttribute("aria-label",$),y},p=u("nc-pads-step","‹","Previous lane"),m=u("nc-pads-step","›","Next lane"),h=document.createElement(e.onLength?"button":"span");h.className="nc-pads-label",h.setAttribute("aria-live","polite"),e.onLength&&(h.type="button",h.dataset.ncLenToggle="",h.addEventListener("click",()=>{let g=t(n);g?.type==="stepGrid"&&(n.dataset.ncLenMode==="true"?delete n.dataset.ncLenMode:n.dataset.ncLenMode="true",fo(n,g))}));for(let[g,v]of[[p,-1],[m,1]])g.addEventListener("click",()=>{let $=t(n);if($?.type!=="stepGrid"||$.rows.length===0)return;let y=$.rows.length;$.onSelectRow?.(((hn($)+v)%y+y)%y)});if(d.append(p,h,m),e.onDice){let g=u("nc-pads-step nc-pads-dice","","Re-roll lane");g.dataset.ncPadsDice="",g.innerHTML=Mi(),g.addEventListener("click",()=>{let v=t(n);if(v?.type!=="stepGrid")return;let $=hn(v);$>=0&&v.onDice?.($)}),d.append(g)}if(e.transport){let g=u("nc-pads-play","Play");g.dataset.ncPadsPlay="",g.addEventListener("click",()=>{let v=t(n);v?.type==="stepGrid"&&v.transport?.onToggle()}),d.append(g)}n.append(d);let f=document.createElement("div");f.className="nc-pads",f.setAttribute("role","group");let b=Math.max(0,...e.rows.map(g=>g.steps.length));for(let g=0;g<b;g++){let v=document.createElement("button");v.type="button",v.className="nc-pad",v.dataset.ncPad=String(g),v.textContent=String(g+1),v.addEventListener("click",$=>{let y=t(n);if(y?.type!=="stepGrid")return;let A=hn(y);if(A<0)return;if(n.dataset.ncLenMode==="true"){y.onLength?.(A,g+1);return}let C=s.getAttribute("aria-checked")==="true";y.onToggle(A,g,$.shiftKey||C)}),f.append(v)}return Ni(n,f,".nc-pad",t,s,()=>{let g=t(n);return g?.type==="stepGrid"?g.rows[hn(g)]?.id:void 0}),n.append(f),n.append(J()),fo(n,e),n}function hn(e){let t=e.rows.findIndex(n=>n.id===e.selectedRow);return t>=0?t:e.rows.length>0?0:-1}function Ni(e,t,n,a,r,i){let s="on",l=!0,c=-1,d=(u,p)=>{let m=u.rows[c]?.steps[p];!m||p>=u.rows[c].length||(u.onSet?u.onSet(c,p,s,l):!!m[s]!==l&&u.onToggle(c,p,s==="accent"))};wh(t,n,u=>{let p=a(e);if(p?.type==="stepGrid"){if(e.dataset.ncLenMode==="true"&&t.classList.contains("nc-pads")){if(u.kind!=="paint")return;let m=p.rows.findIndex(h=>h.id===i());m>=0&&p.rows[m].length!==u.pad+1&&p.onLength?.(m,u.pad+1);return}if(u.kind==="paint"){if(u.phase==="start"){let m=i();c=p.rows.findIndex(f=>f.id===m);let h=p.rows[c]?.steps[u.pad];if(!h)return;s=r.getAttribute("aria-checked")==="true"?"accent":"on",l=!h[s]}d(p,u.pad)}else if(u.kind==="long"){let m=i(),h=p.rows.findIndex(b=>b.id===m),f=t.querySelectorAll(n)[u.pad];h>=0&&f instanceof HTMLElement&&p.onLongPress?.(h,u.pad,f)}}})}function Zh(e,t,n){if(n.key!=="ArrowDown"&&n.key!=="ArrowUp"&&n.key!=="Home"&&n.key!=="End")return;let a=[...e.querySelectorAll(".nc-name")],r=a.indexOf(t),i=r;n.key==="ArrowDown"?i=r+1:n.key==="ArrowUp"?i=r-1:n.key==="Home"?i=0:i=a.length-1;let s=a[i];!(s instanceof HTMLElement)||s===t||(n.preventDefault(),s.focus(),s.click())}function em(e,t,n,a){let r=document.createElement("button");r.type="button",r.className="nc-len-handle",r.dataset.ncLen=n.id,r.setAttribute("role","slider"),r.setAttribute("aria-valuemin","1"),r.setAttribute("aria-valuemax",String(n.steps.length)),r.append(we());let i=d=>{let u=a(e);if(u?.type!=="stepGrid")return;let p=u.rows.findIndex(f=>f.id===n.id),m=u.rows[p];if(!m)return;let h=Math.max(1,Math.min(m.steps.length,d));h!==m.length&&u.onLength?.(p,h)},s=d=>{let u=[...t.querySelectorAll(".nc-step")],p=1;return u.forEach((m,h)=>{let f=m.getBoundingClientRect();f.width>0&&d>=f.left+f.width/2&&(p=h+1)}),p},l=d=>i(s(d.clientX)),c=()=>{window.removeEventListener("pointermove",l),window.removeEventListener("pointerup",c),window.removeEventListener("pointercancel",c),delete r.dataset.dragging};return r.addEventListener("pointerdown",d=>{d.button===0&&(d.preventDefault(),r.dataset.dragging="true",window.addEventListener("pointermove",l),window.addEventListener("pointerup",c),window.addEventListener("pointercancel",c))}),r.addEventListener("keydown",d=>{let u=a(e);if(u?.type!=="stepGrid")return;let p=u.rows.find(h=>h.id===n.id);if(!p)return;let m={ArrowLeft:p.length-1,ArrowDown:p.length-1,ArrowRight:p.length+1,ArrowUp:p.length+1,Home:1,End:p.steps.length};d.key in m&&(d.preventDefault(),i(m[d.key]))}),r}var Ta=new WeakMap,mn=new WeakMap;function tm(e){return e?(mn.has(e)||(mn.set(e,Wa(e)),Xs(t=>{mn.set(e,t);for(let n of e.querySelectorAll("[data-nc-velocity]"))mo(n,Number(n.getAttribute("data-nc-velocity")))},e)),mn.get(e)):"light"}function mo(e,t){let n=typeof t=="number"&&Number.isFinite(t)?t:null,a=n===null?null:tm(e.ownerDocument),r=n===null?null:`${a} ${n}`;if(!(Ta.has(e)&&Ta.get(e)===r)){if(Ta.set(e,r),n===null){for(let i of Object.keys(ri(1)))e.style.removeProperty(i);e.removeAttribute("data-nc-velocity");return}e.setAttribute("data-nc-velocity",String(n));for(let[i,s]of Object.entries(ri(n,oi[a]??oi.light)))e.style.setProperty(i,s)}}function zi(e,t){let n=typeof t?.mark=="string"?t.mark.trim().slice(0,2):"";n?e.dataset.ncMark!==n&&(e.dataset.ncMark=n):"ncMark"in e.dataset&&delete e.dataset.ncMark}function fo(e,t){let n=t.rows.some(u=>u.solo),a=e.querySelector("[data-nc-clear]");a&&a.textContent!==(t.clearLabel??"Clear")&&(a.textContent=t.clearLabel??"Clear");let r=e.querySelector(".nc-pads"),i=t.rows.find(u=>u.id===t.selectedRow)??t.rows[0],s=e.querySelector(".nc-pads-label"),l=e.dataset.ncLenMode==="true"&&!!t.onLength;s instanceof HTMLElement&&i&&(s.textContent=l?`${i.label} · ${i.length}`:i.label,t.onLength&&(s.setAttribute("aria-pressed",l?"true":"false"),s.setAttribute("aria-label",l?`${i.label} length ${i.length} steps: tap or drag the pads to set the end, tap here when done`:`${i.label}, ${i.length} steps: tap to set the length`)));let c=e.querySelector("[data-nc-pads-dice]");c instanceof HTMLElement&&i&&(c.setAttribute("aria-label",`Re-roll ${i.label}`),c.title=`Re-roll ${i.label}: new steps for this lane (Undo takes it back)`);let d=e.querySelector("[data-nc-pads-play]");if(d instanceof HTMLElement){let u=!!t.transport?.playing,p=t.transport?.label??(u?"Stop":"Play");d.textContent!==p&&(d.textContent=p),d.setAttribute("aria-pressed",u?"true":"false");let m=t.transport?.ariaLabel;m?d.setAttribute("aria-label",m):d.removeAttribute("aria-label")}if(r instanceof HTMLElement&&i){r.setAttribute("aria-label",`${i.label} steps`),i.lane&&(r.dataset.ncLane=String((i.lane-1)%4+1)),i.mute||n&&!i.solo?r.dataset.silent="true":delete r.dataset.silent;let u=i.length>0?(t.playhead%i.length+i.length)%i.length:-1;for(let p of r.querySelectorAll("[data-nc-pad]")){let m=Number(p.getAttribute("data-nc-pad")),h=i.steps[m];p instanceof HTMLButtonElement&&(p.hidden=!h||!l&&m>=i.length,l&&m>=i.length?p.dataset.out="true":delete p.dataset.out,l&&m===i.length-1?p.dataset.end="true":delete p.dataset.end,p.setAttribute("aria-label",`${i.label} step ${m+1}${h?.markLabel?`, ${h.markLabel}`:""}`),zi(p,h),p.setAttribute("aria-pressed",h?.on?"true":"false"),h?.accent?p.dataset.accent="true":delete p.dataset.accent,h?.dim?p.dataset.dim="true":delete p.dataset.dim,mo(p,h?.velocity),t.playhead>=0&&m===u?p.dataset.playhead="true":delete p.dataset.playhead)}}for(let u of t.rows){for(let h=0;h<u.steps.length;h++){let f=u.steps[h],b=e.querySelector(`[data-nc-step="${u.id}:${h}"]`);if(!(b instanceof HTMLButtonElement))continue;let g=b.closest(".nc-row");if(g instanceof HTMLElement){t.selectedRow===u.id?g.dataset.selected="true":delete g.dataset.selected;let A=t.selectedRow!==u.id&&(t.selectedRows??[]).includes(u.id);A?g.dataset.picked="true":delete g.dataset.picked;let C=g.querySelector(".nc-name");C instanceof HTMLElement&&(C.setAttribute("aria-pressed",t.selectedRow===u.id||A?"true":"false"),C.textContent!==u.label&&(C.textContent=u.label,C.setAttribute("aria-label",`Select ${u.label}`))),u.mute||n&&!u.solo?g.dataset.silent="true":delete g.dataset.silent;for(let S of g.querySelectorAll("[data-nc-ms]")){let E=S.getAttribute("data-nc-ms")==="mute"?u.mute:u.solo;S.setAttribute("aria-pressed",E?"true":"false")}}b.setAttribute("aria-pressed",f.on?"true":"false");let v=`${u.label} step ${h+1}${f.markLabel?`, ${f.markLabel}`:""}`;b.getAttribute("aria-label")!==v&&b.setAttribute("aria-label",v),zi(b,f),f.accent?b.dataset.accent="true":delete b.dataset.accent,f.dim?b.dataset.dim="true":delete b.dataset.dim,h%4===0?b.dataset.bar="true":delete b.dataset.bar,typeof f.velocity=="number"?(b.dataset.velocity="true",b.style.setProperty("--level",`${Math.round(Math.max(0,Math.min(1,f.velocity))*100)}%`)):(delete b.dataset.velocity,b.style.removeProperty("--level")),mo(b,f.velocity);let $=t.playhead>=0&&u.length>0?(t.playhead%u.length+u.length)%u.length:-1;h===$?b.dataset.playhead="true":delete b.dataset.playhead;let y=!!t.onLength&&t.selectedRow===u.id;b.hidden=h>=u.length&&!y,h>=u.length&&y?b.dataset.out="true":delete b.dataset.out}let p=e.querySelector(`[data-nc-len="${u.id}"]`),m=e.querySelector(`[data-nc-step="${u.id}:${Math.max(0,u.length-1)}"]`)?.closest(".nc-step-wrap");if(p instanceof HTMLElement&&m&&m.nextElementSibling!==p){let h=document.activeElement===p;m.after(p),h&&p.focus()}p instanceof HTMLElement&&(p.setAttribute("aria-valuenow",String(u.length)),p.setAttribute("aria-label",`${u.label} length, ${u.length} steps`),p.title=`${u.label}: drag to set the length (${u.length} steps)`)}}function nm(e){let t=document.createElement("div");t.className="nc-field",t.dataset.ncId=e.id;let n=document.createElement("span");n.className="nc-label",n.textContent=e.label;let a=document.createElement("canvas");return a.className="nc-canvas",a.dataset.ncId=e.id,a.dataset.ncPaint=e.paint,e.bare&&(t.dataset.ncBare=""),t.append(n,a,J()),Vl(t,a,e),t}var am=33,Di=new WeakMap;function Vl(e,t,n){let a=Di.get(e);a||(a={control:n,loop:0,shown:NaN},Di.set(e,a)),a.control=n,a.shown=NaN;let r=e.ownerDocument?.defaultView;if(a.loop||n.paint!=="filter"||!n.live||!n.swing||!r?.requestAnimationFrame)return;let i=0,s=l=>{a.loop=0;let c=a.control;if(!(!e.isConnected||!c.live||!c.swing)){if(l-i>=am){i=l;let d=c.live()??c.hz;d!==a.shown&&(a.shown=d,Go(t,c))}a.loop=r.requestAnimationFrame(s)}};a.loop=r.requestAnimationFrame(s)}function om(e,t){let n=document.createElement("div");n.className="nc-strip",n.dataset.ncId=e.id,n.setAttribute("role","group"),n.setAttribute("aria-label",e.label),e.master&&(n.dataset.ncMaster="");let a=document.createElement("div");a.className="nc-strip-hd";let r=document.createElement("span");r.className="nc-strip-name",r.dataset.ncStripName="";let i=!e.master&&typeof e.onFold=="function",s=null;i&&(n.dataset.ncFoldable="",s=Kl(),s.dataset.ncStripHide="",s.addEventListener("click",()=>{let y=t(n);y?.type==="strip"&&(y.onFold?.(y.folded!==!0),document.activeElement!==s&&s.focus())})),a.append(r);let l=null;if(!e.master&&typeof e.onMove=="function"){l=document.createElement("button"),l.type="button",l.className="nc-strip-grip",l.dataset.ncStripGrip="",l.setAttribute("aria-keyshortcuts","Alt+ArrowLeft Alt+ArrowRight");let y=document.createElement("span");y.className="nc-strip-grip-dots",y.setAttribute("aria-hidden","true"),l.append(y),l.addEventListener("keydown",A=>{if(A.key!=="ArrowLeft"&&A.key!=="ArrowRight"||A.ctrlKey||A.metaKey||A.shiftKey)return;let C=t(n);C?.type==="strip"&&(A.preventDefault(),C.onMove?.(A.key==="ArrowLeft"?-1:1))})}if(l&&typeof e.onShade=="function"&&(l.setAttribute("aria-haspopup","dialog"),l.addEventListener("click",()=>ji(n,l,t))),!e.master&&typeof e.onShade=="function"&&a.addEventListener("contextmenu",y=>{y.pointerType==="touch"||y.pointerType==="pen"||y.target instanceof Element&&y.target.closest("input, .nc-strip-remove")||(y.preventDefault(),ji(n,a,t,{x:y.clientX,y:y.clientY}))}),e.onRemove){let y=document.createElement("button");y.type="button",y.className="nc-strip-remove",y.dataset.ncStripRemove="",y.textContent="×",y.addEventListener("click",()=>{let A=t(n);A?.type==="strip"&&A.onRemove?.(y)}),a.append(y)}let c=document.createElement("div");if(c.className="nc-strip-hacks",e.onHacks){let y=document.createElement("span");y.className="nc-hacks-wrap";let A=document.createElement("button");A.type="button",A.className="nc-hacks",A.dataset.ncHacks="",y.append(A,we()),y.addEventListener("click",()=>{let C=t(n);C?.type==="strip"&&C.onHacks?.()}),c.append(y)}let d=document.createElement("div");if(d.className="nc-strip-ms",e.onSendsView){let y=document.createElement("span");y.className="nc-hacks-wrap nc-sends-view-wrap";let A=document.createElement("button");A.type="button",A.className="nc-hacks nc-sends-view",A.dataset.ncSendsView="",y.append(A,we()),y.addEventListener("click",()=>{let C=t(n);C?.type==="strip"&&C.onSendsView?.()}),d.append(y)}for(let y of["mute","solo"]){if(!(y==="mute"?e.onMute:e.onSolo))continue;let A=document.createElement("span");A.className="nc-ms-wrap";let C=document.createElement("button");C.type="button",C.className="nc-ms",C.dataset.ncMs=y,C.textContent=y==="mute"?"M":"S",A.append(C,we()),A.addEventListener("click",()=>{let S=t(n);S?.type==="strip"&&(y==="mute"?S.onMute:S.onSolo)?.()}),d.append(A)}let u=document.createElement("div");u.className="nc-strip-sends";for(let y of e.sends??[])u.append(Qe({...y,type:"knob",compact:!0},t));let p=document.createElement("div");p.className="nc-strip-pan",e.pan&&p.append(Qe(ar(e),t));let m=document.createElement("div");m.className="nc-strip-body";let h=document.createElement("span");h.className="nc-scale",h.setAttribute("aria-hidden","true");for(let y of e.ticks??[]){let A=document.createElement("span");A.className="nc-scale-tick",A.style.setProperty("--tick-pos",String(y.value)),A.textContent=y.label,h.append(A)}let f=op({label:`${e.label} level`,value:e.value,step:e.step,valueText:e.valueText,onChange:y=>{let A=t(n);A?.type==="strip"&&A.onChange(y)},onReset:()=>{let y=t(n);y?.type==="strip"&&Bi(y)}}),b=dp({channels:e.channels===2?2:1,label:e.label,onClear:()=>{let y=t(n);y?.type==="strip"&&y.onClipClear?.()}});if(m.append(h,f.el,b.el),i){let y=document.createElement("button");y.type="button",y.className="nc-ui-fx-fold nc-strip-fold",y.dataset.ncStripFold="",y.setAttribute("aria-expanded","false");let A=document.createElement("span");A.className="nc-strip-fold-cap",A.setAttribute("aria-hidden","true");let C=document.createElement("span");C.className="nc-ui-fx-fold-name",C.dataset.ncStripFoldName="";let S=document.createElement("span");S.className="nc-strip-fold-pan",S.setAttribute("aria-hidden","true"),S.hidden=!e.pan,y.append(A,S,C),y.addEventListener("click",()=>{let E=t(n);if(E?.type!=="strip")return;E.onFold?.(!1);let M=n.querySelector("[data-nc-strip-hide]");M instanceof HTMLElement&&M.focus()}),m.prepend(y)}let g=document.createElement("button");g.type="button",g.className="nc-strip-db",g.dataset.ncReadout="";let v=0;g.addEventListener("click",y=>{let A=t(n);A?.type!=="strip"||!A.onTypeIn||(window.clearTimeout(v),y.detail===0?qi(n,g,t):y.detail===1&&(v=window.setTimeout(()=>qi(n,g,t),sm)))}),g.addEventListener("dblclick",()=>{window.clearTimeout(v);let y=t(n);y?.type==="strip"&&Bi(y)});let $=document.createElement("div");return $.className="nc-strip-trim",e.trim&&$.append(Qe(or(e),t)),s&&n.append(s),l&&n.append(l),n.append(a,$,c,d,u,p,m,g,J()),Gl(n,e),n}function ar(e){let t=e.pan;return{type:"knob",id:t.id,label:t.label??"L R",ariaLabel:t.ariaLabel??`${e.label} pan`,min:-1,max:1,step:t.step??.05,value:t.value,valueText:t.valueText??im(t.value),defaultValue:0,compact:!0,bipolar:!0,help:t.help,onChange:n=>t.onChange(n)}}function or(e){let t=e.trim,n=t.min??-12,a=t.max??24;return{type:"knob",id:t.id,label:t.label??"Trim",ariaLabel:t.ariaLabel??`${e.label} trim`,min:n,max:a,step:t.step??.5,value:t.value,valueText:t.valueText??rm(t.value),defaultValue:t.defaultValue??0,origin:0,compact:!0,bipolar:!0,help:t.help,onChange:r=>t.onChange(r)}}function rm(e){let t=Math.round((Number(e)||0)*10)/10;if(t===0)return"0 dB";let n=Number.isInteger(t)?String(Math.abs(t)):Math.abs(t).toFixed(1);return`${t>0?"+":"−"}${n} dB`}function im(e){let t=Math.round(Math.min(1,Math.max(-1,e))*100);return t===0?"C":t<0?`L ${-t}`:`R ${t}`}var sm=250;function qi(e,t,n){let a=n(e);if(a?.type!=="strip"||!a.onTypeIn||e.querySelector(".nc-strip-db-input"))return;let r=document.createElement("input");r.type="text",r.className="nc-strip-db-input",r.inputMode="decimal",r.spellcheck=!1,r.autocomplete="off",r.value=a.valueText??wt(a.value),r.setAttribute("aria-label",`${a.label} level in dB: type a value, Enter to set, Escape to cancel`),t.hidden=!0,t.after(r),r.focus(),r.select?.();let i=!1,s=l=>{if(i)return;i=!0;let c=r.value;if(r.remove(),t.hidden=!1,l){let d=n(e);d?.type==="strip"&&d.onTypeIn?.(c)}t.focus?.()};r.addEventListener("keydown",l=>{l.key==="Enter"?(l.preventDefault(),s(!0)):l.key==="Escape"&&(l.preventDefault(),s(!1))}),r.addEventListener("blur",()=>s(!1))}function lm(e,t){let n=document.createElement("div");n.className="nc-strip-add",n.dataset.ncId=e.id;let a=document.createElement("span");a.className="nc-strip-add-face",a.setAttribute("aria-hidden","true");let r=document.createElement("span");r.className="nc-strip-add-plus",r.textContent="+";let i=document.createElement("span");i.className="nc-strip-add-label",a.append(r,i);let s=document.createElement("select");return s.className="nc-strip-add-select",s.addEventListener("change",()=>{let l=t(n),c=s.value;Ul(s),l?.type==="stripAdd"&&c&&l.onAdd(c)}),n.append(a,s,J()),_l(n,e),n}function _l(e,t){let n=e.querySelector(".nc-strip-add-label");n&&(n.textContent=t.label);let a=e.querySelector("select");if(!(a instanceof HTMLSelectElement))return;a.setAttribute("aria-label",t.ariaLabel??t.label);let r=[{value:"",label:t.ariaLabel??t.label,disabled:!0},...t.options],i=u=>u.parentElement?.tagName==="OPTGROUP"?u.parentElement.getAttribute("label"):"",s=[...a.querySelectorAll("option")].map(u=>`${u.value}|${u.textContent}|${u.disabled}|${i(u)}`).join(","),l=r.map(u=>`${u.value}|${u.label}|${u.disabled===!0}|${u.group??""}`).join(",");if(s===l)return;let c=u=>{let p=document.createElement("option");return p.value=u.value,p.textContent=u.label,p.disabled=u.disabled===!0,p},d=new Map;for(let u of r)u.group&&d.set(u.group,[...d.get(u.group)??[],u]);a.replaceChildren(...r.filter(u=>!u.group).map(c),...[...d].map(([u,p])=>{let m=document.createElement("optgroup");return m.setAttribute("label",u),m.append(...p.map(c)),m})),Ul(a)}function Ul(e){let t=e.options[0];t&&(t.selected=!0)}function Bi(e){e.onReset?e.onReset():typeof e.defaultValue=="number"&&e.onChange(e.defaultValue)}function Gl(e,t){let n=e.querySelector("[data-nc-strip-name]");n&&n.textContent!==t.label&&(n.textContent=t.label);let a=e.querySelector("[data-nc-strip-remove]");a&&(a.setAttribute("aria-label",`Remove ${t.label}`),a.title=`Remove ${t.label}`),e.setAttribute("aria-label",t.label),e.toggleAttribute("data-nc-sends-hidden",t.sendsHidden===!0);let r=e.querySelector(".nc-fader"),i=r?rp(r):void 0;i&&(i.configure({step:t.step}),i.set(t.value),i.setText(t.valueText),i.setLabel(`${t.label} level`)),up(e.querySelector(".nc-meter")??void 0)?.setLabel(t.label);let s=e.querySelector(".nc-strip-db");if(s instanceof HTMLElement){let f=t.valueText??wt(t.value);s.textContent!==f&&(s.textContent=f),s.setAttribute("aria-label",`${t.label} level ${f}`);let b=t.resetText?`Double-click: back to ${t.resetText}`:"Double-click to reset";s.title=t.onTypeIn?`Click to type a value. ${b}`:b}for(let f of e.querySelectorAll("[data-nc-ms]")){let b=f.getAttribute("data-nc-ms"),g=b==="mute"?t.mute===!0:t.solo===!0;f.setAttribute("aria-pressed",g?"true":"false"),f.setAttribute("aria-label",`${b==="mute"?"Mute":"Solo"} ${t.label}`)}let l=e.querySelector("[data-nc-hacks]");if(l){let f=t.hacksLabel??"Hacks";l.textContent!==f&&(l.textContent=f),l.setAttribute("aria-pressed",t.hacks===!0?"true":"false"),l.setAttribute("aria-label",`${f}: ${t.label}`),l.toggleAttribute("data-nc-empty",t.hacksEmpty===!0)}let c=e.querySelector("[data-nc-sends-view]");if(c){let f=t.sendsViewLabel??"Sends";c.textContent!==f&&(c.textContent=f),c.setAttribute("aria-pressed",t.sendsView===!0?"true":"false"),c.setAttribute("aria-label",`${f}: ${t.sendsView===!0?"hide":"show"} the send effects`),c.toggleAttribute("data-nc-empty",t.sendsViewEmpty===!0),se(c,t.sendsViewHelp)}let d=e.querySelector("[data-nc-strip-grip]");d instanceof HTMLElement&&(d.setAttribute("aria-label",`Move ${t.label}`),d.title=t.moveHelp??"Drag to move this channel");let u=Yl(t);if(u?e.dataset.ncShade=String(u):delete e.dataset.ncShade,t.silent?e.dataset.silent="true":delete e.dataset.silent,delete e.dataset.ncIdentity,(t.trim||t.trimRow)&&!t.trimHidden?e.dataset.ncTrim="":delete e.dataset.ncTrim,t.trim){let f=e.querySelector(`.nc-strip-trim [data-nc-id="${ut(t.trim.id)}"]`);f&&ge(f,or(t))}if(t.pan){e.style.setProperty("--nc-strip-pan",String(t.pan.value));let f=e.querySelector(`.nc-strip-pan [data-nc-id="${ut(t.pan.id)}"]`);f&&ge(f,ar(t))}let p=!t.master&&typeof t.onFold=="function"&&t.folded===!0;p?e.dataset.ncFolded="true":delete e.dataset.ncFolded;let m=e.querySelector("[data-nc-strip-hide]");m instanceof HTMLElement&&(Jl(m,p,t.label),se(m,t.foldHelp));let h=e.querySelector("[data-nc-strip-fold]");if(h instanceof HTMLElement){h.hidden=!p,h.setAttribute("aria-label",`Expand ${t.label}`);let f=h.querySelector("[data-nc-strip-fold-name]");f&&f.textContent!==t.label&&(f.textContent=t.label),se(h,t.foldedHelp??t.foldHelp)}}function Yl(e){let t=e?.shade;return!e?.master&&Number.isInteger(t)&&t>=1&&t<=Wl?t:0}var Wl=8,fn=null;function ji(e,t,n,a){fn?.();let r=n(e);if(r?.type!=="strip")return null;let i=e.ownerDocument,s=i.defaultView??globalThis,l=i.createElement("div");l.className="nc-strip-menu",l.dataset.ncStripMenu="",l.setAttribute("role","dialog"),l.setAttribute("aria-label",`${r.label}: shade and place`);let c=i.createElement("div");c.className="nc-strip-menu-title",c.id=`nc-strip-menu-title-${String(r.id).replace(/[^\w-]/g,"")}`,c.textContent="Shade";let d=i.createElement("div");d.className="nc-strip-menu-shades",d.setAttribute("role","radiogroup"),d.setAttribute("aria-labelledby",c.id);let u=Yl(r),p=e.querySelector("[data-nc-strip-grip]")??t,m=(v=!1)=>{if(fn!==m)return;fn=null;let $=l.contains(i.activeElement);l.remove(),i.removeEventListener("keydown",f,!0),i.removeEventListener("pointerdown",b,!0),s.removeEventListener("resize",g),(v||$)&&p?.isConnected&&p.focus?.({preventScroll:!0})},h=[0,...Array.from({length:Wl},(v,$)=>$+1)].map(v=>{let $=i.createElement("button");return $.type="button",$.setAttribute("role","radio"),$.setAttribute("aria-checked",v===u?"true":"false"),$.setAttribute("tabindex",v===u?"0":"-1"),$.dataset.ncShadeChoice=String(v),v===0?($.textContent="Auto",$.setAttribute("aria-label","Auto: alternate light and dark"),$.title="Auto: alternate light and dark"):($.textContent=String(v),$.setAttribute("aria-label",`Shade ${v}`),$.style.setProperty("--nc-swatch",`var(--nc-ui-strip-shade-${v})`)),$.addEventListener("click",()=>{let y=n(e);m(!0),y?.type==="strip"&&y.onShade?.(v===0?null:v)}),$});if(d.append(...h),d.addEventListener("keydown",v=>{let $=h.indexOf(i.activeElement);if($<0)return;let y=-1;v.key==="ArrowRight"||v.key==="ArrowDown"?y=($+1)%h.length:v.key==="ArrowLeft"||v.key==="ArrowUp"?y=($-1+h.length)%h.length:v.key==="Home"?y=0:v.key==="End"&&(y=h.length-1),!(y<0)&&(v.preventDefault(),h[$].setAttribute("tabindex","-1"),h[y].setAttribute("tabindex","0"),h[y].focus())}),l.append(c,d),typeof r.onMove=="function"){let v=[...e.parentElement?.children??[]].filter(y=>y.classList?.contains("nc-strip")&&!y.hasAttribute("data-nc-master")),$=v.indexOf(e);for(let[y,A,C]of[[-1,"Move left","Alt ←"],[1,"Move right","Alt →"]]){let S=i.createElement("button");S.type="button",S.className="nc-strip-menu-item",S.dataset.ncStripMove=y<0?"left":"right";let E=i.createElement("span");E.textContent=A;let M=i.createElement("kbd");M.textContent=C,M.setAttribute("aria-hidden","true"),S.append(E,M),S.disabled=y<0?$<=0:$<0||$>=v.length-1,S.addEventListener("click",()=>{let P=n(e);m(!0),P?.type==="strip"&&P.onMove?.(y)}),l.append(S)}}i.body.append(l),(()=>{let v=t.getBoundingClientRect?.()??{bottom:0,right:0},$=l.offsetWidth,y=l.offsetHeight,A=s.innerWidth||i.documentElement.clientWidth||$,C=s.innerHeight||i.documentElement.clientHeight||y,S=a?a.x:v.right-$,E=a?a.y:v.bottom+4;S=Math.max(4,Math.min(S,A-$-4)),E+y>C-4&&(E=Math.max(4,(a?a.y:v.top)-y-4)),l.style.left=`${Math.round(S)}px`,l.style.top=`${Math.round(E)}px`})();let f=v=>{if(v.key==="Escape")v.preventDefault(),v.stopPropagation(),m(!0);else if(v.key==="Tab"&&l.contains(i.activeElement)){let $=[...l.querySelectorAll("button:not([disabled])")].filter(A=>A.getAttribute("tabindex")!=="-1"),y=($.indexOf(i.activeElement)+(v.shiftKey?-1:1)+$.length)%$.length;v.preventDefault(),$[y]?.focus()}},b=v=>{l.contains(v.target)||m(!1)},g=()=>m(!1);return i.addEventListener("keydown",f,!0),i.addEventListener("pointerdown",b,!0),s.addEventListener("resize",g),fn=m,(h.find(v=>v.getAttribute("tabindex")==="0")??h[0]).focus({preventScroll:!0}),{el:l,close:()=>m(!1)}}var go=typeof ResizeObserver=="function"?new ResizeObserver(cm):null;function cm(e){for(let t of e){if(!t.target.isConnected){go.unobserve(t.target);continue}let n=t.target.parentElement;n?.classList.contains("nc-ui-fx")&&dm(n)}}function dm(e){let t=e.querySelector(":scope > :is(.nc-ui-fx-hd, .nc-ui-fx-name)"),n=e.querySelector(":scope > .nc-eq"),a=t instanceof HTMLElement?t.offsetHeight:0,r=n instanceof HTMLElement?n.offsetHeight:0,i=Number.parseFloat(getComputedStyle(e).rowGap)||0;e.style.setProperty("--nc-fx-hd-h",`${a}px`),e.style.setProperty("--nc-fx-pin-h",`${a+r+i}px`)}function um(e){if(go)for(let t of e.querySelectorAll(":scope > :is(.nc-ui-fx-hd, .nc-ui-fx-name, .nc-eq)"))go.observe(t)}function pm(e,t){let n=document.createElement("div");n.className="nc-ui-fx",n.dataset.ncId=e.id,n.dataset.ncDepth=String(e.depth);let a=document.createElement("h3");a.className="nc-ui-fx-name",a.id=`${e.id}-name`,a.textContent=e.title;let r=typeof e.onFold=="function",i=!!e.meter,s=typeof e.onRemove=="function";if(e.on===void 0&&!r&&!Yn(e)&&!i&&!s)n.append(a);else{let l=document.createElement("div");if(l.className="nc-ui-fx-hd",l.append(a),i&&l.append(Zl(n,"head")),e.on!==void 0){let c=nl({checked:e.on,labelledBy:a.id,onChange:d=>{let u=t(c.el);u?.type==="fx"&&u.onToggle?.(d)}});c.el.dataset.ncFxSwitch="",l.append(c.el)}r&&l.append(mm(n,t)),Yn(e)&&l.append(vm(n,t)),s&&l.append(wm(t)),n.append(l)}if(r&&n.prepend(fm(n,t)),i&&ec(n,e),i&&e.gauge){let l=ph(n.ownerDocument);se(l,e.gauge.help),n.append(l),tc(n,e,t)}for(let l of e.controls)n.append(Qe(l,t));if(e.more?.length){let l=document.createElement("details");l.className="nc-ui-more";let c=document.createElement("summary");c.textContent=e.moreLabel??"More",l.append(c);for(let d of e.more)l.append(Qe(d,t));n.append(l)}return n.append(J()),nc(n,e),um(n),n}var hm=e=>typeof e.getClientRects=="function"?e.getClientRects().length>0:!e.hidden;function Xl(e){let t=e.querySelector(":scope > [data-nc-fx-fold]"),n=e.querySelector("[data-nc-fx-hide]"),a=e.dataset.ncFolded==="true"&&t&&hm(t)?t:n;a instanceof HTMLElement&&document.activeElement!==a&&a.focus()}function mm(e,t){let n=Kl();return n.dataset.ncFxHide="",n.addEventListener("click",()=>{let a=t(n);a?.type==="fx"&&(a.onFold?.(a.folded!==!0),Xl(e))}),n}function Kl(){let e=document.createElement("button");e.type="button",e.className="nc-fold-toggle";let t=document.createElement("span");return t.className="nc-fold-tri",t.setAttribute("aria-hidden","true"),e.append(t),e}function Jl(e,t,n){e.setAttribute("aria-expanded",t?"false":"true"),e.setAttribute("aria-label",`${t?"Expand":"Minimize"} ${n}`),e.title=t?"Expand":"Minimize"}function fm(e,t){let n=document.createElement("button");n.type="button",n.className="nc-ui-fx-fold",n.dataset.ncFxFold="",n.setAttribute("aria-expanded","false");let a=document.createElement("span");a.className="nc-ui-fx-fold-state",a.dataset.ncFxFoldState="";let r=document.createElement("span");r.className="nc-ui-fx-fold-name",r.dataset.ncFxFoldName="";let i=document.createElement("span");return i.className="nc-fold-tri",i.setAttribute("aria-hidden","true"),n.append(i,a,r),e.querySelector(':scope > .nc-ui-fx-hd > [data-nc-fx-level="head"]')&&n.append(Zl(e,"fold")),n.addEventListener("click",()=>{let s=t(n);if(s?.type==="fx"){if(s.folded!==!0){let l=e.parentElement?.querySelector(':scope > .nc-ui-fx[data-nc-max="row"]')?.querySelector(":scope > .nc-ui-fx-hd > [data-nc-fx-max]");if(l instanceof HTMLElement){l.click();return}}s.onFold?.(!1),Xl(e)}}),n}var yt=new Set;function Sn(e,t){let n=e.defaultView;typeof n?.requestAnimationFrame=="function"?n.requestAnimationFrame(t):setTimeout(t,16)}var Yn=e=>e.maximize===!0||e.maximize!==!1&&e.controls.some(t=>t.type==="eqGraph"||t.type==="levelSteps"),gm="(max-width: 768px)";function bm(){let e=document.createElement("span");e.className="nc-fx-max-icon",e.setAttribute("aria-hidden","true");for(let t=0;t<4;t++)e.append(document.createElement("i"));return e}function vm(e,t){let n=document.createElement("button");return n.type="button",n.className="nc-fx-max",n.dataset.ncFxMax="",n.dataset.ncMaxToggle="",n.append(bm()),n.addEventListener("click",()=>{let a=t(n);a?.type==="fx"&&(Ql(e,a,!yt.has(a.id)),n.focus())}),n}function wm(e){let t=document.createElement("button");return t.type="button",t.className="nc-fx-remove",t.dataset.ncFxRemove="",t.textContent="×",t.addEventListener("click",()=>{let n=e(t);n?.type==="fx"&&n.onRemove?.(t)}),t}function Ql(e,t,n){n?yt.add(t.id):yt.delete(t.id),rr(e,t)}function ym(e,t){t?.type==="fx"&&yt.has(t.id)&&Ql(e,t,!1)}function xm(e){return e.ownerDocument.defaultView?.matchMedia?.(gm).matches?"tall":e.closest('[data-nc-layout="console"] [data-nc-area="fx"]')?"row":"over"}function rr(e,t){let n=e.querySelector(":scope > .nc-ui-fx-hd > [data-nc-fx-max]"),a=Yn(t)&&yt.has(t.id)&&!(typeof t.onFold=="function"&&t.folded===!0);if(n instanceof HTMLElement&&(n.hidden=!Yn(t)||typeof t.onFold=="function"&&t.folded===!0,e.hasAttribute("data-nc-maxable")===n.hidden&&(e.toggleAttribute("data-nc-maxable",!n.hidden),Sn(e.ownerDocument,()=>{for(let s of e.querySelectorAll(".nc-eq"))s instanceof HTMLElement&&vt(s)})),n.setAttribute("aria-pressed",a?"true":"false"),n.setAttribute("aria-label",`${a?"Restore":"Maximize"} ${t.title}`),n.title=a?"Restore (Esc)":"Maximize",se(n,t.maxHelp)),!a){e.dataset.ncMax&&Ri(e);return}if(!e.isConnected){let s=()=>e.isConnected&&yt.has(t.id)&&rr(e,t);queueMicrotask(()=>{e.isConnected?s():Sn(e.ownerDocument,s)});return}let r=xm(e),i=[...e.children].filter(s=>s.matches?.(".nc-field, [data-nc-slider]")).length;i>0&&e.style.setProperty("--nc-fx-dials",String(i)),e.dataset.ncMax!==r&&(e.dataset.ncMax&&Ri(e),e.dataset.ncMax=r,r==="over"&&$m(e,t)),km(e.ownerDocument),r==="over"&&ir(e),Sn(e.ownerDocument,()=>{for(let s of e.querySelectorAll(".nc-eq"))s instanceof HTMLElement&&vt(s)})}function Ri(e){let t=e.dataset.ncMax;delete e.dataset.ncMax,e.style.removeProperty("--nc-fx-dials"),t==="over"&&(e.previousElementSibling?.matches(".nc-fx-ghost")&&e.previousElementSibling.remove(),e.querySelector(":scope > .nc-ui-fx-hd > .nc-fx-close")?.remove(),e.style.removeProperty("left"),e.style.removeProperty("top"),e.style.removeProperty("width"),e.removeAttribute("role"),e.removeAttribute("aria-label")),Sn(e.ownerDocument,()=>{for(let n of e.querySelectorAll(".nc-eq"))n instanceof HTMLElement&&vt(n)})}function $m(e,t){let n=document.createElement("div");n.className="nc-fx-ghost",n.setAttribute("aria-hidden","true"),n.style.height=`${e.offsetHeight}px`,e.before(n),e.setAttribute("role","region"),e.setAttribute("aria-label",`${t.title}, maximized`);let a=document.createElement("button");a.type="button",a.className="nc-fx-close",a.textContent="×",a.setAttribute("aria-label",`Close ${t.title}`),a.title="Close (Esc)",a.addEventListener("click",()=>{let r=e.querySelector("[data-nc-fx-max]");r instanceof HTMLElement&&r.click()}),e.querySelector(":scope > .nc-ui-fx-hd")?.append(a)}function ir(e){let t=e.previousElementSibling,n=e.closest(".nc-module");if(!(t instanceof HTMLElement)||!t.matches(".nc-fx-ghost")||!(n instanceof HTMLElement))return;let a=n.parentElement instanceof HTMLElement?n.parentElement:n,r=e.ownerDocument.defaultView,i=Number.parseFloat(r?.getComputedStyle(a).columnGap??"")||0,s=Tp(t.getBoundingClientRect(),n.getBoundingClientRect(),a.getBoundingClientRect(),i,r?.innerWidth??Number.POSITIVE_INFINITY);e.style.left=`${s.left}px`,e.style.top=`${s.top}px`,e.style.width=`${s.width}px`}var Oi=new WeakSet;function km(e){Oi.has(e)||(Oi.add(e),e.addEventListener("keydown",t=>{if(t.key!=="Escape"||t.defaultPrevented)return;let n=[...e.querySelectorAll(".nc-ui-fx[data-nc-max]")],a=(n.find(r=>r.contains(e.activeElement))??n[n.length-1])?.querySelector("[data-nc-fx-max]");a instanceof HTMLElement&&(t.preventDefault(),a.click())}),e.defaultView?.addEventListener("resize",()=>{for(let t of e.querySelectorAll('.nc-ui-fx[data-nc-max="over"]'))t instanceof HTMLElement&&ir(t)}))}var bo=new WeakMap;function Zl(e,t){let n=ih(e.ownerDocument);return n.dataset.ncFxLevel=t,n}function ec(e,t){let n=[...e.querySelectorAll("[data-nc-fx-level]")];if(!n.length)return;for(let r of n)se(r,t.meterHelp);let a=bo.get(e);a?a.set(t.meter):bo.set(e,dh(n,t.meter))}var vo=new WeakMap;function tc(e,t,n){let a=e.querySelector(":scope > .nc-comp-gauge");if(!a)return;let r=()=>{let l=n?n(e):null;return l?.type==="fx"?l:t},i={source:t.meter??null,threshold:()=>r().gauge?.threshold?.()??null,on:()=>r().on!==!1},s=vo.get(e);s?s.set(i):vo.set(e,bh(a,i))}function nc(e,t){(t.meter||bo.has(e))&&ec(e,t),vo.has(e)&&tc(e,t,null);let n=e.querySelector(".nc-ui-fx-name");n&&(n.textContent=t.title);let a=e.querySelector("[data-nc-fx-switch]");a&&a.setAttribute("aria-checked",t.on?"true":"false"),t.on===!1?e.dataset.ncDim="true":delete e.dataset.ncDim;let r=typeof t.onFold=="function"&&t.folded===!0;r?e.dataset.ncFolded="true":delete e.dataset.ncFolded,t.foldSlim===!0?e.dataset.ncFoldSlim="":delete e.dataset.ncFoldSlim;let i=e.querySelector("[data-nc-fx-hide]");i instanceof HTMLElement&&(Jl(i,r,t.title),se(i,t.foldHelp)),rr(e,t);let s=e.querySelector(":scope > .nc-ui-fx-hd > [data-nc-fx-remove]");if(s instanceof HTMLElement){let c=t.removeLabel??`Remove ${t.title}`;s.hidden=r,s.setAttribute("aria-label",c),s.title=c}let l=e.querySelector(":scope > [data-nc-fx-fold]");if(l instanceof HTMLElement){let c=t.on===void 0?"":t.on?"On":"Off";l.hidden=!r,l.setAttribute("aria-label",`Expand ${t.title}${c?`, ${c.toLowerCase()}`:""}`),l.dataset.on=t.on===!0?"true":"false";let d=l.querySelector("[data-nc-fx-fold-state]");d&&(d.textContent=c,d.hidden=c==="");let u=l.querySelector("[data-nc-fx-fold-name]");u&&(u.textContent=t.title),se(l,t.foldHelp)}}function se(e,t){t?e.setAttribute("data-nc-help",t):e.removeAttribute("data-nc-help")}function ut(e){return e.replace(/["\\]/g,"\\$&")}function Em(e,t){for(let n of e.querySelectorAll("canvas")){if(!(n instanceof HTMLCanvasElement))continue;let a=t.find(r=>r.type==="canvas"&&r.id===n.dataset.ncId);a?.type==="canvas"&&Go(n,a)}for(let n of e.querySelectorAll(".nc-eq"))n instanceof HTMLElement&&vt(n);for(let n of e.querySelectorAll('.nc-ui-fx[data-nc-max="over"]'))n instanceof HTMLElement&&ir(n);Th(e)}var Am=1e3,Sm=e=>e===!0?"log":typeof e=="string"?e:"linear";function sr(e,t={}){let n=t.doc??globalThis.document;if(e.log===!0&&!(e.min>0&&e.max>e.min))throw new RangeError(`log slider ${e.id} needs 0 < min < max`);let a=e.taper??Sm(e.log),r=an(a,e.min,e.max),i=n.createElement("div");i.className="nc-field",i.dataset.ncRow="",i.dataset.ncSlider="",i.dataset.ncId=e.id;let s=n.createElement("label");s.className="nc-label",s.setAttribute("for",e.id),s.textContent=e.label;let l=n.createElement("input");l.type="range",l.className="nc-range",l.id=e.id,l.dataset.ncId=e.id,l.min=String(r?0:e.min),l.max=String(r?Am:e.max),l.step=r?"1":String(e.step??"any");let c=n.createElement("span");c.className="nc-readout",c.dataset.ncReadout="";let d=n.createElement("i");d.className="nc-token-probe",d.dataset.ncProbe="",i.append(s,l,c,d);let u=e.value,p=()=>{let h=e.format(u);c.textContent=h,l.setAttribute("aria-valuetext",h)},m=h=>{u=h,n.activeElement!==l&&(l.value=String(r?Ut(a,e.min,e.max,u):u)),p()};return l.addEventListener("input",()=>{u=r?jn(a,e.min,e.max,l.value,e.step):Number(l.value),p(),e.onInput(u)}),r&&l.addEventListener("keydown",h=>{let f=Uo(a,e.min,e.max,u,h.key,h.shiftKey,e.step);f===null||l.disabled||(h.preventDefault(),l.value=String(Ut(a,e.min,e.max,f)),u=f,p(),e.onInput(u))}),l.disabled=e.disabled===!0,m(e.value),{el:i,set:m,setDisabled(h){l.disabled=h===!0}}}var Yt="data-nc-help";function Mm(e,t,n,a=0,r=6,i=8){let s=e.top-r-t.height,l=s>=a+i?"above":"below",c=l==="above"?s:e.bottom+r,d=Math.max(i,Math.min(e.left,n-i-t.width));return{top:Math.round(c),left:Math.round(d),side:l}}var Ia=new WeakMap;function Cm(e){let t=parseFloat(e.defaultView?.getComputedStyle(e.documentElement).getPropertyValue("--nc-host-top")??"");return Number.isFinite(t)?t:0}function Lm({document:e=globalThis.document,delay:t=1e3}={}){if(!e)return{uninstall(){},hide(){}};let n=Ia.get(e);if(n)return n;let a=e.defaultView,r=null,i=null,s,l=!1,c,d=null,u=!1,p=0,m=()=>{clearTimeout(s),u&&!l&&(p=Date.now()+1500),u=!1,r&&(r.hidden=!0,delete r.dataset.pinned)},h=()=>{m(),clearTimeout(c),i=null,d=null,l=!1},f=(E,M)=>{clearTimeout(s),d=M;let P=Date.now()<p?Math.min(t,300):t;s=setTimeout(()=>{i===E&&E.isConnected&&!l&&v(E)&&(u=!0)},P)},b=E=>({x:Number(E.clientX)||0,y:Number(E.clientY)||0}),g=(E,M,P)=>!E||Math.hypot(E.x-M.x,E.y-M.y)>P,v=(E,M)=>{let P=M??E.getAttribute(Yt);if(!P)return!1;r||(r=e.createElement("div"),r.className="nc-ui-help",r.setAttribute("role","tooltip"),r.dataset.testid="nc-help",r.style.position="fixed",r.style.pointerEvents="none",r.style.zIndex="6",e.body.appendChild(r)),r.textContent=P,r.hidden=!1,r.style.visibility="hidden",r.style.top="0px",r.style.left="0px";let re=E.getBoundingClientRect(),ne=Mm(re,{width:r.offsetWidth,height:r.offsetHeight},a.innerWidth,Cm(e));return r.style.top=`${ne.top}px`,r.style.left=`${ne.left}px`,r.dataset.side=ne.side,r.style.visibility="",!0},$=E=>{if(l||E.pointerType==="touch")return;let M=E.target&&E.target.closest?E.target.closest(`[${Yt}]`):null;M!==i&&(h(),!(!M||E.buttons)&&(i=M,f(M,b(E))))},y=E=>{if(l||E.pointerType==="touch"||!i)return;if(E.buttons){m(),d=null;return}let M=b(E);u?g(d,M,8)&&(m(),f(i,M)):g(d,M,4)&&f(i,M)},A=E=>{!l&&!E.relatedTarget&&h()},C=E=>{(l||E.key==="Escape")&&h()};e.addEventListener("pointerover",$),e.addEventListener("pointermove",y,{passive:!0}),e.addEventListener("pointerout",A),e.addEventListener("pointerdown",h,!0),e.addEventListener("keydown",C),a.addEventListener("scroll",h,!0),a.addEventListener("blur",h);let S={hide:h,pin(E,M,{ms:P=0}={}){return h(),!E||!E.isConnected||!v(E,M)?!1:(l=!0,r.dataset.pinned="",P>0&&(c=setTimeout(h,P)),!0)},uninstall(){h(),e.removeEventListener("pointerover",$),e.removeEventListener("pointermove",y),e.removeEventListener("pointerout",A),e.removeEventListener("pointerdown",h,!0),e.removeEventListener("keydown",C),a.removeEventListener("scroll",h,!0),a.removeEventListener("blur",h),r?.remove(),r=null,Ia.delete(e)}};return Ia.set(e,S),S}var Tm="(max-width: 768px)",Im='<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M2 3.25h12v1.5H2zM2 7.25h12v1.5H2zM2 11.25h12v1.5H2z"/></svg>',Pm='button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',Fm=0;function Nm({panel:e,button:t,label:n="Menu",media:a=Tm}){let r=e.ownerDocument,i=r.defaultView??globalThis;e.classList.add("nc-page-menu"),e.id||(e.id=`nc-page-menu-${++Fm}`);let s=t??r.createElement("button");t||(s.type="button",s.innerHTML=Im),s.classList.add("nc-page-menu-btn"),s.setAttribute("aria-label",n),s.setAttribute("aria-expanded","false"),s.setAttribute("aria-controls",e.id);let l=()=>e.hasAttribute("data-nc-open");function c(){l()||(e.setAttribute("data-nc-open",""),s.setAttribute("aria-expanded","true"),r.addEventListener("keydown",u,!0),r.addEventListener("pointerdown",p,!0),[...e.querySelectorAll(Pm)].find(g=>!g.hidden&&g.getClientRects?.().length!==0)?.focus?.({preventScroll:!0}))}function d({focus:g}={}){if(!l())return;let v=e.contains(r.activeElement);e.removeAttribute("data-nc-open"),s.setAttribute("aria-expanded","false"),r.removeEventListener("keydown",u,!0),r.removeEventListener("pointerdown",p,!0),(g??v)&&s.focus?.({preventScroll:!0})}function u(g){g.key==="Escape"&&(g.preventDefault(),g.stopPropagation(),d({focus:!0}))}function p(g){let v=g.target;v instanceof i.Node&&(e.contains(v)||s.contains(v))||d({focus:!1})}let m=()=>l()?d({focus:!0}):c(),h=g=>{let v=g.target,$=v instanceof i.Element?v.closest("button"):null;!$||!e.contains($)||$.closest("[data-nc-menu-stay]")||d({focus:!0})};s.addEventListener("click",m),e.addEventListener("click",h);let f=i.matchMedia?.(a),b=()=>{f?.matches||d({focus:!1})};return f?.addEventListener?.("change",b),{button:s,panel:e,open:c,close:d,isOpen:l,destroy(){d({focus:!1}),s.removeEventListener("click",m),e.removeEventListener("click",h),f?.removeEventListener?.("change",b)}}}var lr="netcomposer.rhythm.hidden.v1",Ee=new WeakMap;function Pa(){try{return globalThis.localStorage??null}catch{return null}}function ac(e,t=lr){try{let n=JSON.parse(e?.getItem(t)??"[]");return new Set(Array.isArray(n)?n.filter(a=>typeof a=="string"):[])}catch{return new Set}}function wo(e,t,n,a=lr){let r=ac(e,a);n?r.add(t):r.delete(t);try{e?.setItem(a,JSON.stringify([...r]))}catch{}}function cr(e){let t=[...e.controls??[],...(e.sections??[]).flatMap(r=>r.controls)],n=[],a=r=>{if(n.push(r),r.type==="group")for(let i of r.controls)a(i);r.type==="fx"&&n.push(...r.controls,...r.more??[]),r.type==="strip"&&(n.push(...(r.sends??[]).map(i=>({...i,type:"knob",compact:!0}))),r.pan&&n.push(ar(r)),r.trim&&n.push(or(r)))};for(let r of t)a(r);return n}function oc(e,t){if(!(!e||!t))return cr(e).find(n=>n.id===t)}function zm(e){return`${`${e.layout??""}:${(e.sections??[]).map(t=>`${t.id}${t.panel?":panel":""}${t.area?`@${t.area}`:""}`).join(",")}`}#${cr(e).map(t=>t.type==="stepGrid"?`stepGrid:${t.id}:${t.rows.map(n=>`${n.id}/${n.steps.length}`).join(",")}${t.onMute?":m":""}${t.onSolo?":s":""}`:t.type==="moves"?`moves:${t.id}:${t.groups.map(n=>`${n.id}=${n.moves.map(a=>a.id).join("+")}`).join(",")}`:t.type==="padGrid"?`padGrid:${t.id}:${t.pads.length}:${t.columns??2}`:t.type==="slotRow"?`slotRow:${t.id}:${t.slots.length}${t.onSparkle?":spark":""}`:t.type==="button"?`button:${t.id}${t.onSparkle?":spark":""}`:t.type==="select"?`select:${t.id}:${t.options.map(n=>`${n.group?`${n.group}/`:""}${n.value}${n.disabled?"!":""}`).join(",")}`:t.type==="strip"?`strip:${t.id}:${t.channels??1}:${t.master?"master":""}:${t.onMute?"m":""}${t.onSolo?"s":""}${t.onRemove?"x":""}${t.onHacks?"h":""}${t.onFold?"f":""}${t.pan?`p=${t.pan.id}`:""}${t.trim?`t=${t.trim.id}`:""}:${(t.sends??[]).map(n=>n.id).join(",")}:${(t.ticks??[]).map(n=>`${n.label}@${n.value}`).join(",")}`:t.type==="group"?`group:${t.id}:${t.controls.map(n=>n.id).join(",")}`:t.type==="fx"?`fx:${t.id}:${t.depth}:${t.on===void 0?"":"sw"}${t.onFold?":fold":""}${t.onRemove?":x":""}:${t.controls.map(n=>n.id).join(",")}/${(t.more??[]).map(n=>n.id).join(",")}`:`${t.type}:${t.id}`).join("|")}`}function Dm(e,t){if(!t.title)return;if(!t.panel){let i=document.createElement("h3");i.className="nc-ui-fx-name",i.textContent=t.title,e.append(i);return}let n=document.createElement("div");n.className="nc-panel-hd";let a=document.createElement("h3");a.className="nc-panel-title",a.textContent=t.title;let r=document.createElement("span");r.className="nc-panel-subject",r.dataset.ncPanelSubject="",n.append(a,r),e.append(n),rc(e,t)}function rc(e,t){if(!t.panel)return;let n=[...e.children].find(i=>i.classList.contains("nc-panel-hd")),a=n?.querySelector(".nc-panel-title"),r=n?.querySelector(".nc-panel-subject");a&&(a.textContent=t.title??""),r&&(r.textContent=t.subject??""),t.lane?e.dataset.ncLane=String(t.lane):delete e.dataset.ncLane}function qm(e){let t=e.closest?.(".nc-module");if(!(t instanceof HTMLElement))return;let n=Ee.get(t),a=e.getAttribute?.("data-nc-id")??e.closest?.("[data-nc-id]")?.getAttribute("data-nc-id");return oc(n,a)}function Bm(e,t,n){let a=t.sections??[{id:"main",controls:t.controls??[]}],r=zm(t);if(e.dataset.ncSignature===r){for(let i of a){let s=e.querySelector(`[data-nc-section="${Vi(i.id)}"]`);s&&rc(s,i);for(let l of i.controls){let c=e.querySelector(`[data-nc-id="${Vi(l.id)}"]`);c instanceof Element&&ge(c,l)}s instanceof HTMLElement&&yo(s,i,n)}return}e.dataset.ncSignature=r,e.replaceChildren(),t.layout==="console"?e.dataset.ncLayout="console":delete e.dataset.ncLayout;for(let i of a){let s=document.createElement("div");s.className="nc-section",s.dataset.ncSection=i.id,i.inset&&(s.dataset.ncInset="true"),i.area&&(s.dataset.ncArea=i.area),i.label&&(s.setAttribute("role","group"),s.setAttribute("aria-label",i.label)),i.panel&&(s.dataset.ncPanel="true",s.setAttribute("role","region"),i.title&&s.setAttribute("aria-label",i.title)),Dm(s,i);let l=i.panel?document.createElement("div"):s;i.panel&&(l.className="nc-panel-body",s.append(l));for(let c of i.controls)l.append(Qe(c,qm));e.append(s),yo(s,i,n)}}function ic(e,t,n){let a=t>0?Math.max(1,Math.ceil(e/t)):1,r=Number.isFinite(n)?Math.trunc(n):0;return{pages:a,page:Math.min(a-1,Math.max(0,r))}}var jm="(max-width: 768px)",sc=new WeakMap;function Hi(e){let t=document.createElement("button");t.type="button",t.className="nc-fx-page-btn",t.dataset.ncFxPage=e;let n=e==="prev"?"Previous effects page":"Next effects page";t.setAttribute("aria-label",n),t.title=e==="prev"?"Previous page":"Next page";let a=document.createElement("span");return a.className="nc-fx-page-icon",a.setAttribute("aria-hidden","true"),t.append(a),t}function Rm(e,t){let n=[...e.children].find(d=>d.classList.contains("nc-fx-pager"));if(n)return n;let a=document.createElement("div");a.className="nc-fx-pager",a.dataset.ncFxPager="",a.setAttribute("role","group"),a.setAttribute("aria-label","Effects pages");let r=Hi("prev"),i=Hi("next"),s=document.createElement("span");s.className="nc-fx-page-count",s.dataset.ncFxPageCount="",s.setAttribute("aria-hidden","true");let l=document.createElement("span");l.className="nc-ui-toast-live",l.dataset.ncFxPageLive="",l.setAttribute("aria-live","polite"),a.append(r,s,i,l);let c=(d,u)=>{let p=sc.get(e);if(!p||u.getAttribute("aria-disabled")==="true")return;let m=e.querySelectorAll(":scope > .nc-ui-fx").length,{page:h}=ic(m,p.pageSize,(t.pages.get(p.id)??0)+d);t.pages.set(p.id,h),p.onPage?.(h),yo(e,{...p,page:h},t),u.getAttribute("aria-disabled")==="true"&&e.ownerDocument.activeElement===u&&(u===r?i:r).focus(),t.redraw()};return r.addEventListener("click",()=>c(-1,r)),i.addEventListener("click",()=>c(1,i)),e.prepend(a),a}function yo(e,t,n){sc.set(e,t);let a=[...e.querySelectorAll(":scope > .nc-ui-fx")],r=t.pageSize??0,{pages:i,page:s}=ic(a.length,r,t.page??n.pages.get(t.id)??0);if(r>0&&n.pages.set(t.id,s),i<=1){for(let g of[...e.children])g.classList.contains("nc-fx-pager")&&g.remove();delete e.dataset.ncPaged;for(let g of a)delete g.dataset.ncOffPage;return}e.dataset.ncPaged="";let l=e.ownerDocument.defaultView?.matchMedia?.(jm).matches===!0,c=e.closest(".nc-module");a.forEach((g,v)=>{let $=Math.floor(v/r)!==s;if($?g.dataset.ncOffPage="":delete g.dataset.ncOffPage,$&&!l){let y=c instanceof HTMLElement?Ee.get(c):void 0;ym(g,oc(y,g.dataset.ncId))}});let d=Rm(e,n),u=d.querySelector('[data-nc-fx-page="prev"]'),p=d.querySelector('[data-nc-fx-page="next"]');u.setAttribute("aria-disabled",s===0?"true":"false"),p.setAttribute("aria-disabled",s===i-1?"true":"false");let m=d.querySelector("[data-nc-fx-page-count]"),h=`${s+1} / ${i}`;m.textContent!==h&&(m.textContent=h);let f=d.querySelector("[data-nc-fx-page-live]"),b=`Effects page ${s+1} of ${i}`;f.textContent!==b&&(f.textContent=b)}function Vi(e){return e.replace(/["\\]/g,"\\$&")}function Om(e,t=lr){tl();let n=document.createElement("section");n.className="nc nc-module",n.dataset.ncModule=e.id,n.dataset.ncOpen="true",n.dataset.ncPlace="adjacent",n.dataset.ncShade="1",e.lead&&(n.dataset.ncLead=""),e.compact&&(n.dataset.ncCompact="");let a=ac(Pa(),t).has(e.id),r=document.createElement("header");r.className="nc-module-hd",r.dataset.ncRow="";let i=document.createElement("h2");i.className="nc-title",i.id=`${e.id}-title`;let s=document.createElement("span");s.className="nc-module-end";let l=document.createElement("button");l.type="button",l.className="nc-hide",l.dataset.ncHide="";let c=document.createElement("span");c.className="nc-index",c.dataset.ncIndex="";let d=nl({labelledBy:i.id,onChange:$=>(Ee.get(n)??e).onToggle?.($)});d.el.dataset.ncModuleSwitch="",s.append(d.el,l,c);let u=document.createElement("span");u.className="nc-snap-msg",u.dataset.ncStatus="",r.append(i,u,s);let p=document.createElement("div");p.className="nc-module-body",p.id=`${e.id}-body`;let m=document.createElement("button");m.type="button",m.className="nc-slim";let h=document.createElement("span");h.className="nc-slim-lines",m.append(h);let f=document.createElement("i");f.className="nc-token-probe",f.dataset.ncProbe="",n.append(f,r,p,m),n.setAttribute("aria-labelledby",i.id);let b=$=>{let y=Ee.get(n)??e;n.dataset.ncOpen=$?"false":"true",p.hidden=$,m.hidden=!$,l.textContent=$?"+":"−",l.setAttribute("aria-expanded",$?"false":"true"),l.setAttribute("aria-controls",p.id),l.setAttribute("aria-label",`${$?"Show":"Hide"} ${y.title}`),l.title=$?"Show":"Hide",$?n.dataset.ncSlim="":delete n.dataset.ncSlim};l.addEventListener("click",()=>{let $=n.dataset.ncOpen==="true";wo(Pa(),(Ee.get(n)??e).id,$,t),b($),xo(n.parentElement)}),m.addEventListener("click",()=>{wo(Pa(),(Ee.get(n)??e).id,!1,t),b(!1),xo(n.parentElement)});let g={pages:new Map,redraw:()=>v.redraw()},v={el:n,update($){Ee.set(n,$),$.compact?n.dataset.ncCompact="":delete n.dataset.ncCompact,i.textContent=$.title,u.textContent=$.status??"",$.status!==void 0?u.setAttribute("aria-live","polite"):u.removeAttribute("aria-live"),h.textContent=$.summary??$.title,d.el.hidden=$.on===void 0,d.set($.on===!0),$.on===!1?p.dataset.ncDim="true":delete p.dataset.ncDim,m.setAttribute("aria-label",`Show ${$.title}`),Bm(p,$,g),b(p.hidden),v.redraw()},redraw(){let $=Ee.get(n);$&&Em(n,cr($))}};return Ee.set(n,e),b(a),v.update(e),typeof ResizeObserver<"u"&&new ResizeObserver(()=>v.redraw()).observe(n),Xs(()=>v.redraw(),n.ownerDocument),v}function Hm(e,t,n="adjacent"){tl(e.ownerDocument),e.classList.add("nc-stack"),e.dataset.ncLayout=n==="stack"?"stack":"adjacent",e.replaceChildren();let a=n==="stack"?"stack":"adjacent";t.forEach((r,i)=>{let s=i%4+1;r.el.dataset.ncShade=String(s),r.el.dataset.ncPlace=a;let l=r.el.querySelector("[data-nc-index]");l&&(l.textContent=String(s).padStart(2,"0")),e.append(r.el),r.redraw()}),xo(e)}function xo(e){if(!(e instanceof HTMLElement))return;if(e.dataset.ncLayout!=="adjacent"){e.style.removeProperty("--astrid-cols"),delete e.dataset.ncStackLast;return}let t=[...e.children].filter(i=>i instanceof HTMLElement&&i.classList.contains("nc-module")),n=t.some(i=>i.hasAttribute("data-nc-lead")),a=t.map(i=>i.hasAttribute("data-nc-slim")?o("module-slim-column"):n?i.hasAttribute("data-nc-lead")?"minmax(0, var(--astrid-lead-fr, 30fr))":"minmax(0, var(--astrid-rest-fr, 23.333fr))":"minmax(0, 1fr)");e.style.setProperty("--astrid-cols",a.join(" "));let r=t.filter(i=>!i.hasAttribute("data-nc-slim"));n&&t.length===4&&r.length===4?e.dataset.ncStackLast="true":delete e.dataset.ncStackLast}function Wn(e,t){if(!(typeof e!="number"||!Number.isFinite(e)||e<=0)&&Number.isFinite(t))return(t+e)/1e3}function Vm(e){if(!e.chain)return du(e);if(e.mode!=="chord")return[];const t=new kt({...e,arp:"off",chordStyle:"block",strum:0,tension:0},{random:Oe(1),chordRandom:Oe(2)});t.start(0);const n=t.window(1);return n.filter(a=>a.hit===n[0]?.hit).map(a=>({...a,offsetSec:0}))}class _m{constructor(t,n,a=cu){this.sink=t,this.now=n,this.holdSec=a}seq=0;until=Number.NEGATIVE_INFINITY;stats={sent:0,offs:0};get sounding(){return this.now()<this.until}get available(){return!!this.sink()?.audition}play(t,n){return this.send(Vm(t),this.holdSec,n)}send(t,n,a){const r=this.sink();if(!r?.audition||!t.length)return!1;const i=this.seq++,s=t.map(l=>({...l,startBeat:0,offsetSec:0,hit:i}));return typeof a=="number"&&Number.isFinite(a)?r.audition(s,n,{at:a}):r.audition(s,n),this.stats.sent++,this.until=this.now()+n+4,!0}release(t="off"){this.sounding&&(this.until=Number.NEGATIVE_INFINITY,this.sink()?.off(t),this.stats.offs++)}}const lc=1,Um=.03;function Gm(e,{bpm:t,beatsPerBar:n=4,bars:a=lc,chord:r,seed:i}){if(!(t>0))return[];const s=60/t;return cc(e,{beatsPerBar:n,bars:a,...r===void 0?{}:{chord:r},...i===void 0?{}:{seed:i}}).map(({beat:l,events:c})=>({atSec:l*s,events:c,holdSec:Math.min(lu,Math.max(Um,Math.max(...c.map(d=>d.lengthBeats))*s))}))}function cc(e,{beatsPerBar:t=4,bars:n=lc,chord:a,seed:r=1}={}){if(!e.arp||e.arp==="off")return[];const i=Math.max(1,t),s=new kt(e,{random:Oe(r),chordRandom:Oe(2),beatsPerBar:()=>i});s.start(0),a!==void 0&&a>0&&s.jumpToChord(a,0);const l=new Map;for(const c of s.window(n*i))l.set(c.startBeat,[...l.get(c.startBeat)??[],c]);return[...l.entries()].sort((c,d)=>c[0]-d[0]).map(([c,d])=>({beat:c,events:d}))}class Ym{constructor(t){this.audition=t}timers=[];stats={runs:0};get running(){return this.timers.length>0}play(t,n){if(this.cancel(),!t.length||!this.audition.available)return!1;this.stats.runs++;const a=r=>typeof n=="number"&&Number.isFinite(n)?n+Math.max(0,r.atSec):void 0;for(const r of t){if(r.atSec<=0){this.audition.send(r.events,r.holdSec,a(r));continue}const i=setTimeout(()=>{this.timers=this.timers.filter(s=>s!==i),this.audition.send(r.events,r.holdSec,a(r))},r.atSec*1e3);this.timers.push(i)}return!0}cancel(){for(const t of this.timers)clearTimeout(t);this.timers=[]}}function Wm(e,t,n,a={}){const r=()=>a.include?.()??!0,i=()=>{const l=e.transport;t.start(l.beatAt(Math.max(l.startTime??n(),n())),!0),a.started?.()},s=e.onChange(l=>{const c=e.transport;if(l.kind==="start"&&typeof l.beat=="number"){if(!r())return;t.start(l.beat,!1),a.started?.()}else l.kind==="stop"?(t.stop(),a.stopped?.()):l.kind==="snapshot"&&(!c.running&&t.playing?(t.stop(),a.stopped?.()):c.running&&!t.playing&&r()&&i())});return e.transport.running&&r()&&i(),s}const Xm={"page:save":"Download CALLIOPE's settings, pads and targets as a file.","page:load":"Load a CALLIOPE file. What plays changes on the next beat.","page:panic":"Stop every note CALLIOPE is playing. It plays on from the next step.","cal:play":"Play CALLIOPE: its targets play what you set here. While LUPA loops (Record), it keeps what CALLIOPE plays; Stop leaves the loop playing it.",mode:"Off rests. Single plays the Note. Chord plays the chord, pads and progression. Random picks notes in the Octave and up.",note:"The root note (and the key of a progression).",octave:"The octave the notes start from (C3 is middle C's octave below).","octave-range":"Random: how many octaves up from Octave it may pick.",chord:"The chord that plays when no pad holds and no progression runs.",browse:"Open the chord library: categories, search and favorites (stars).",category:"Which chords the list shows. Favorites are the starred ones.",search:"Find a chord by name or symbol in every category.",root:"Pad root: each pad plays its own root. Follow root: pads keep only the chord type and play on the Note.",pads:"Click a pad: its chord plays from the next beat and holds. A held pad pauses the Progression. Drag or Alt+arrows to reorder; ⋯ for more.","pads-view":"Pads: your sixteen chords. Rings: every chord near the one in the middle.","rings-large":"Make the rings larger, across the whole Generator. Esc brings them back.","rings-small":"Bring back the rest of the Generator.","rings-key":"The key the rings are drawn in. Song follows LUPA's.","rings-middle":"Stays: double-click a chord to put it in the middle. Moves: every chord you play goes there and the rings form around it.","rings-row":"The chords you play, in order. Drag a chord's right edge to make it last 1, 2 or 4 bars.","rings-length":"Drag to make this chord last 1, 2 or 4 bars.","rings-play":"Play these chords round and round, with the Rhythm, into the Targets.","rings-send":"Add these chords to LUPA's song as a pass, as the Targets that are on play them.","rings-pads":"Put these chords on your empty pads.","rings-clear":"Take every chord out of the row.","rings-show":"Show LUPA.","rings-unsend":"Take that pass out of LUPA again.","all-pads":"Show all sixteen pads.",progression:"A chord progression in the Note's key. A held pad pauses it; click a step to go back to it.","progression-off":"Turn the progression off: the Chord plays.","progression-step":"Play the progression from this chord, on the next bar line.",bars:"How long each chord of the progression lasts.",inversion:"Which chord tone is lowest.","voice-leading":"Smooth moves each chord to the nearest voicing. Fixed keeps the inversion.","rings-voicing":"Smooth: each chord moves as little as it can from the one before, so the same chord can sound different each time. Fixed: always from its root up. The chords already in Played stay as you heard them.","rings-notes":"Together: all of a chord's notes at once. One by one: an arp, in the order you choose. The same Arp as in Rhythm.","rings-order":"The order the notes play in. Random picks any note each time.","rings-speed":"How fast the notes follow each other. The same as Grid in Rhythm.",style:"How the chord is played: held, walked, or in a groove. The arp plays instead when it is on.",strum:"Spread the chord's notes, down on the beat and up off it.",tension:"How often a colour tone joins the chord.",arp:"Play the chord one note at a time, in the Note order. Stopped, a bar of it plays at once; Play runs it in time.",latch:"On: a pad click holds the pad. Off: a pad plays while you press it.","note-order":"The order the arp plays the chord's notes in.",octaves:"How many octaves the arp climbs.",spread:"How wide the chord is voiced.",rate:"The arp's step (the Grid) and the tempo.",hits:"Euclidean: notes spread as evenly as they fit in the Steps.",steps:"Euclidean: the length of the pattern.",rotate:"Euclidean: where the pattern starts.",pattern:"The Euclidean pattern: x plays, . rests.",grid:"How often a step plays: quarters, eighths, triplets…",gate:"How long each note lasts, as a share of its step.","now-playing":"What CALLIOPE plays now, and what comes next.",targets:"The instruments CALLIOPE plays, each as a chord, its root or its top note.","target-on":"Play this instrument from CALLIOPE. Off, it plays its own part again.","add-synth":"Add a Synth to the Studio. CALLIOPE turns it on and plays it at once.",role:"Chord: every note. Root: the chord's root only. Top: the top note only.","target-octave":"Move what this instrument gets up or down by whole octaves.",inputs:"Signals from ARIA that steer CALLIOPE. Each one can set one thing; Ignore leaves it out.","input:energy":"How much the ground moves (ARIA's Ground Energy). Its normal keeps the Rhythm as set.","input:tiltX":"Tip the phone left or right. Right raises the setting; centre keeps the Rhythm as set.","input:tiltY":"Tilt forward for more, back for less. Centre keeps the Rhythm as set.","input:heading":"Which way the phone points. Turning it clockwise raises the setting; south keeps it as set.","input:shake:ignore":"Shake the phone to start a new phrase, move to the next chord or play the next pad.","input:shake:phrase":"Each shake starts a new phrase on the next bar.","input:shake:chord":"Each shake moves the progression to its next chord, on the next bar.","input:shake:pad":"Each shake plays the next pad, as a click on it."},sn=e=>Xm[e]??"";function k(e,t={},...n){const a=document.createElement(e);for(const[r,i]of Object.entries(t))i!==void 0&&a.setAttribute(r,i);for(const r of n)r!==null&&r!==!1&&a.append(r);return a}const W=e=>({[Yt]:sn(e)||void 0});function O(e,t,n){const a=k("button",{type:"button",...t},e);return a.addEventListener("click",n),a}function G(e,t,n){return k(n?"label":"span",{class:"nc-label",...n?{for:n}:{},...t?W(t):{}},e)}function Be(e,t,n,a,r,i=!1){const s=k("div",{class:"nc-seg",role:"radiogroup","aria-label":t,"data-cal-id":e});for(const l of n){const c=O(l.label,{role:"radio","aria-checked":String(l.value===a),"data-value":l.value,"data-cal-id":`${e}-${l.value}`},()=>{l.value!==a&&r(l.value)});c.disabled=i||l.disabled===!0,s.append(c)}return s}function V(e,t,n,a,r,i,s=!1){const l=k("select",{class:"nc-select",id:`cal-${e}`,"data-cal-id":e});let c=null;for(const d of a){const u=k("option",{value:d.value},d.label);d.group&&c?.label!==d.group?(c=k("optgroup",{label:d.group}),l.append(c)):d.group||(c=null),(c??l).append(u)}return l.value=r,l.disabled=s,l.addEventListener("change",()=>i(l.value)),k("div",{class:"cal-field"},G(t,n,`cal-${e}`),l)}function Me(e,...t){const n=document.activeElement,a=n instanceof HTMLElement&&e.contains(n)?n.dataset.calId:void 0;e.replaceChildren(...t.filter(r=>!!r)),a&&e.querySelector(`[data-cal-id="${CSS.escape(a)}"]`)?.focus()}const Km=.5,Jm=20,Qm=.2;class it{constructor(t){this.state=t}next=()=>{this.state=this.state+1831565813>>>0;let t=this.state;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}const _=1e-9;class Zm{constructor(t){this.o=t,this.cur=this.latest=t.settings,this.ahead=t.aheadSec??Km,this.lead=t.leadSec??Qm}gen=null;random=new it(1);chordRandom=new it(2);cur;latest;genTo=0;runStart=0;snaps=[];history=[];pending=[];ahead;lead;stats={sent:0,resends:0,runs:0,phrases:0};get playing(){return this.gen!==null}get settings(){return this.latest}get sentTo(){return this.genTo}get startBeat(){return this.runStart}get queued(){return this.pending}beatsPerBar(){return Math.max(1,this.o.transport().meter?.beatsPerBar??4)}make(){return new kt(()=>this.cur,{random:this.random.next,chordRandom:this.chordRandom.next,beatsPerBar:()=>this.beatsPerBar()})}start(t,n=!1){const a=this.o.seed?.()??Math.floor(Math.random()*2147483648);this.random=new it(a>>>0),this.chordRandom=new it(a+1e3>>>0),this.cur=this.latest,this.pending=[],this.history=[],this.snaps=[],this.gen=this.make(),this.o.sink.restart(),this.gen.start(t,{join:n}),this.genTo=this.runStart=t,this.stats.runs++,this.pump()}stopAt(t){this.gen&&(this.gen=null,this.pending=[],this.history=[],this.snaps=[],this.cur=this.latest,this.o.sink.off("stop",t))}stop(){this.gen&&(this.gen=null,this.pending=[],this.history=[],this.snaps=[],this.cur=this.latest,this.o.sink.off("stop"))}pump(){const t=this.o.transport();if(!this.gen||!t.running)return;const n=t.beatAt(this.o.now()+this.ahead);n>this.genTo+_&&this.advance(n,Number.NEGATIVE_INFINITY),this.prune(t.beatAt(this.o.now()))}changeBeat(){const t=this.o.transport();if(!this.gen||!t.running)return null;const n=Math.ceil(t.beatAt(this.o.now()+this.lead)-_);return Math.max(n,Math.ceil(this.runStart-_))}set(t,n={}){const a={...t};this.latest=a;const r=this.changeBeat();if(r===null)return this.gen||(this.cur=a),null;const i={beat:r,settings:a,...n.jump===void 0?{}:{jump:n.jump}},s=this.pending.filter(l=>l.beat>=r-_&&l.phrase!==void 0).map(l=>({...l,settings:a}));return this.pending=this.pending.filter(l=>l.beat<r-_),r>=this.genTo-_?(this.pending.push(i),this.queue(...s),r):(this.rewind(i),this.queue(...s),r)}phrase(t=this.o.seed?.()??Math.floor(Math.random()*2**31)){const n=this.changeBeat();if(n===null)return null;const a=this.beatsPerBar(),r=Math.ceil(n/a-_)*a;if(this.pending.some(s=>s.phrase!==void 0&&Math.abs(s.beat-r)<_))return r;const i={beat:r,settings:this.latest,jump:0,phrase:t>>>0};return this.stats.phrases++,r>=this.genTo-_?this.queue(i):this.rewind(i),r}queue(...t){t.length&&(this.pending.push(...t),this.pending.sort((n,a)=>n.beat-a.beat))}rewind(t){const n=t.beat,a=this.genTo;let r=this.snaps.length-1;for(;r>0&&this.snaps[r].from>n+_;)r--;const i=this.snaps[r];if(!i||i.from>n+_){this.pending.push(t);return}this.random=new it(i.random),this.chordRandom=new it(i.chordRandom),this.cur=i.settings,this.gen=i.gen.clone({settings:()=>this.cur,random:this.random.next,chordRandom:this.chordRandom.next}),this.genTo=i.from,this.snaps=this.snaps.slice(0,r);const s=this.history.filter(l=>l.beat>i.from+_&&l.beat<n-_);this.history=this.history.filter(l=>l.beat<=i.from+_),this.pending=[...s,t,...this.pending.filter(l=>l.beat>n+_)],this.o.sink.off("restart",n),this.stats.resends++,this.advance(a,n)}advance(t,n){const a=[];for(;this.pending.length&&this.pending[0].beat<t-_;){const i=this.pending.shift();a.push(...this.play(i.beat)),this.cur=i.settings,this.gen.barFrom()<i.beat&&this.gen.catchUpBars(i.beat),i.phrase!==void 0&&(this.random.state=i.phrase,this.chordRandom.state=i.phrase+1e3>>>0,this.gen.step=0),i.jump!==void 0&&this.gen.jumpToChord(i.jump,i.beat),this.history.push(i)}a.push(...this.play(t));const r=a.filter(i=>i.startBeat>=n-_);r.length&&(this.stats.sent+=r.length,this.o.sink.send(r))}play(t){const n=this.gen;if(t<=this.genTo+_)return[];this.snaps.push({from:this.genTo,gen:n.clone({settings:()=>this.cur}),random:this.random.state,chordRandom:this.chordRandom.state,settings:this.cur});const a=n.window(t);return this.genTo=t,a}prune(t){for(;this.snaps.length>1&&this.snaps[1].from<=t-_;)this.snaps.shift();const n=this.snaps[0]?.from??this.genTo;this.history=this.history.filter(a=>a.beat>n+_)}chordPosition(t){return this.gen?.chordPosition(t)??null}}const ef={energy:"ignore",tiltX:"ignore",tiltY:"ignore",heading:"ignore",shake:"ignore"},tf=["energy","tiltX","tiltY","heading"],dc=[{value:"ignore",label:"Ignore"},{value:"density",label:"Density"},{value:"gate",label:"Gate"},{value:"tension",label:"Tension"},{value:"octave",label:"Octave"},{value:"strum",label:"Strum"}],uc=[{value:"ignore",label:"Ignore"},{value:"phrase",label:"New phrase"},{value:"chord",label:"Next chord"},{value:"pad",label:"Next pad"}],dr={energy:null,tiltX:null,tiltY:null,heading:null};function pc(e,t){if(t===null||!Number.isFinite(t))return 0;const n=e==="tiltX"||e==="tiltY"?t:t*2-1;return n<-1?-1:n>1?1:n}const hc=(e,t)=>(pc(e,t)+1)/2,Mn={density:{n:2,size:1},gate:{n:4,size:10},tension:{n:5,size:20},octave:{n:1,size:1},strum:{n:4,size:10}},nf=.15;function af(e,t,n=0){const a=e*t;return Math.abs(a-n)<.5+nf?n:Math.max(-t,Math.min(t,Math.round(a)))}class of{last=new Map;steps(t,n){const a=new Map;for(const r of tf){const i=t[r];if(i==="ignore"){this.last.delete(r);continue}const s=af(pc(r,n[r]),Mn[i].n,this.last.get(r)??0);this.last.set(r,s),a.set(r,{target:i,step:s})}return a}}function rf(e,t){const n=qo(e);if(!n||!t)return e;const a=et.filter(i=>i.kind===n.kind).map(i=>i.value),r=a.indexOf(n.value);return a[Math.max(0,Math.min(a.length-1,r+t))]??e}function sf(e,t){const n={};for(const{target:i,step:s}of t.values())s&&(n[i]=(n[i]??0)+s);if(!Object.keys(n).length)return e;const a=(i,s,l)=>Math.min(l,Math.max(s,i)),r={...e};if(n.density&&(r.interval=rf(e.interval,n.density)),n.gate&&(r.gate=a(e.gate+n.gate*Mn.gate.size,10,100)),n.tension&&(r.tension=a(e.tension+n.tension*Mn.tension.size,0,100)),n.octave){r.octave=a(e.octave+n.octave,0,7);const i=(r.octave-e.octave)*12;r.chainVoiced&&(r.chainVoiced=r.chainVoiced.map(s=>s.map(l=>l+i)))}return n.strum&&(r.strum=a(e.strum+n.strum*Mn.strum.size,0,40)),r}const lf={energy:"more energy",tiltX:"right",tiltY:"forward",heading:"clockwise"},cf={density:"more notes",gate:"longer notes",tension:"more colour",octave:"higher",strum:"slower strum"};function df(e,t,n){if(t==="ignore")return"";const a=Math.round(hc(e,n)*100);return`${lf[e]} = ${cf[t]} · ${n===null?"—":`${a}%`}`}function uf(e,t){const n={ignore:"",phrase:"next bar",chord:"next chord",pad:"next pad"}[e];if(!n)return"";if(t===null)return`${n} · no shake yet`;const a=t<90?`${Math.max(0,Math.round(t))} s`:`${Math.round(t/60)} min`;return`${n} · ${a} ago`}function pf(e,t){const n=e.length;for(let a=1;a<=n;a++){const r=(((t??-1)+a)%n+n)%n;if(e[r])return r}return null}function hf(e){const t=e&&typeof e=="object"?e:{},n=a=>dc.some(r=>r.value===a)?a:"ignore";return{energy:n(t.energy),tiltX:n(t.tiltX),tiltY:n(t.tiltY),heading:n(t.heading),shake:uc.some(a=>a.value===t.shake)?t.shake:"ignore"}}function mf(e){const t=e.energy!=="ignore",n=e.tiltX!=="ignore"||e.tiltY!=="ignore"||e.heading!=="ignore"||e.shake!=="ignore";return!t&&!n?null:{...t?{energy:!0}:{},...n?{motion:!0}:{}}}const ff=Xe.filter(e=>e.category==="Essential"||e.category==="Seventh"||e.category==="Extended"),_i=e=>[...new Set(e.map(t=>(t%12+12)%12))],gf=(e,t)=>e.length===t.length&&e.every(n=>t.includes(n));function bf(e,t){const n=e.filter(s=>Number.isInteger(s)&&s>=0&&s<=127);if(!n.length)return null;const a=[...n].sort((s,l)=>s-l),r=(a[0]%12+12)%12,i=_i(a);if(i.length>=2){const s=[r,...i.filter(l=>l!==r)];for(const l of s)for(const c of ff){const d=c.intervals.map(m=>(l+m)%12);if(!gf(_i(d),i))continue;const u=[...new Set(d)],p=Math.max(0,u.indexOf(r));return{chord:c.id,root:l,inversion:p}}}return{chord:t,root:r,inversion:0}}const ur=[{name:"step up",words:"up a step from",roots:[2,1]},{name:"brighter",words:"the root of",brighter:!0},{name:"darker",words:"the root of",brighter:!1},{name:"falls a fifth",words:"falls a fifth from",roots:[5,6]},{name:"rises a fifth",words:"rises a fifth from",roots:[7,6]},{name:"third down",words:"down a third from",roots:[8,9]},{name:"third up",words:"up a third from",roots:[3,4]},{name:"step down",words:"down a step from",roots:[10,11]}],Ui=3,Wt=e=>(e%12+12)%12,Cn=(e,t)=>!!e&&!!t&&e.root===t.root&&e.chord===t.chord,$o=e=>[...new Set(R(e.chord).intervals.map(t=>Wt(e.root+t)))],mc=e=>R(e).intervals.includes(3),vf=e=>({root:e.root,chord:e.mode==="minor"?"minor-7":"major-7"}),wf=["minor-7","major-7","dominant-7","half-diminished-7"];function yf(e,t){const n=mc(e);return t?[n?"minor-9":e==="dominant-7"?"dominant-9":"major-9","dominant-7","major-7","major-7-sharp11","dominant-9","augmented-7"]:[e==="major-7"?"sus4":"7sus4","minor-6","minor-7","half-diminished-7","diminished-7","minor-major-7"]}function xf(e,t){const n=new Set([`${e.root}|${e.chord}`]),a=new Set($o(e)),r=[{...e,ring:0,spoke:0,outside:Wr(e,t)}];return ur.forEach((i,s)=>{const c=(i.roots?i.roots.flatMap((u,p)=>wf.map((m,h)=>({root:Wt(e.root+u),chord:m,late:h*.1+p*.25}))):yf(e.chord,i.brighter===!0).map((u,p)=>({root:e.root,chord:u,late:p*.3}))).map(u=>({...u,outside:Wr(u,t),shared:$o(u).filter(p=>a.has(p)).length}));let d=0;for(let u=1;u<=Ui;u++){const p=u===Ui,m=f=>(f.outside<d?50:0)+Math.abs(f.outside-(u-1))*4+(p?0:f.late)-f.shared*(p?.8:.1),h=c.filter(f=>!n.has(`${f.root}|${f.chord}`)).reduce((f,b)=>f&&m(f)<=m(b)?f:b,null);h&&(n.add(`${h.root}|${h.chord}`),d=h.outside,r.push({root:h.root,chord:h.chord,ring:u,spoke:s,outside:h.outside}))}}),r}const Gi="CDEFGAB",$f=[0,2,4,5,7,9,11],kf={1:"D♭",3:"E♭",6:"F♯",8:"A♭",10:"B♭"},Ef={1:"C♯",3:"E♭",6:"F♯",8:"G♯",10:"B♭"};function pr(e,t){return Ho(e.root,t)?zn(e.root,t):(mc(e.chord)?Ef:kf)[e.root]??zn(e.root,t)}const fc=e=>R(e).symbol.replace(/(\d|m|j)b(\d)/g,"$1♭$2").replace(/#/g,"♯"),Rt=(e,t)=>`${pr(e,t)}${fc(e.chord)}`,Af={0:0,1:1,2:1,3:2,4:2,5:3,6:4,7:4,8:4,9:5,10:6,11:6,13:1,14:1,15:1,17:3,18:3,20:5,21:5};function gc(e,t){const n=Gi.indexOf(pr(e,t)[0]??"C");return R(e.chord).intervals.map(a=>{const r=Wt(e.root+a),i=e.chord==="diminished-7"&&a===9?6:Af[a]??0,s=(n+i)%7,l=Wt(r-($f[s]??0)+6)-6;return Math.abs(l)>1?zn(r,t):`${Gi[s]}${l>0?"♯":l<0?"♭":""}`})}function Yi(e,t,n){const a=ur[e.spoke],r=e.ring===0?"the middle":`${a?.words??""} ${Rt(t,n)}`,i=e.outside===0?"in the key":`${e.outside} note${e.outside>1?"s":""} outside the key`,s=new Set($o(t)),l=gc(e,n),c=e.ring===0?"":R(e.chord).intervals.flatMap((d,u)=>s.has(Wt(e.root+d))?[l[u]]:[]).join(" ");return{line:`${r} · ${i}`,shares:c}}const Nt=[1,2,4],Ln=16,Wi=e=>Nt.reduce((t,n)=>Math.abs(n-e)<Math.abs(t-e)?n:t);function Sf(e,t,n){const a=e.at(-1),r=n?{notes:[...n]}:{};if(a&&Cn(a,t))return[...e.slice(0,-1),{...a,...r}];if(e.length>=Ln)return[...e];const i=Os(new Set(e.map(s=>s.id)));return[...e,{id:i,root:t.root,chord:t.chord,bars:1,...r}]}function bc(e,t){if(!e.some(a=>a.notes))return null;let n=null;return e.map(a=>(n=a.notes?[...a.notes]:wc(a,t,n),n))}const vc=e=>e.reduce((t,n)=>t+n.bars,0);function wc(e,t,n){const a=(t.octave+1)*12+t.note;return Oo(n,Ro({...e,bars:1},0,a),{voiceLeading:t.voiceLeading,spread:t.arpSpread,anchor:a,inversion:0})}function Mf(e,t,n=1){const a=vc(e.chain??[])*t,r=new kt(e,{random:Oe(n),chordRandom:Oe(2),beatsPerBar:()=>t});r.start(0);const i=[];for(let s=t;s<=a+1e-9;s+=t)i.push(...r.window(s));return i.filter(s=>s.startBeat<a-1e-9)}function Cf(e){const t=vc(e.settings.chain??[])*e.beatsPerBar,n=Mf(e.settings,e.beatsPerBar,e.seed);return{name:e.name,beats:t,notes:e.targets.flatMap(a=>Qd(n,a.role).flatMap(r=>{const i=r.startBeat+r.offsetSec*e.bpm/60,s=r.note+a.octave*12;return i>=t||s<0||s>127?[]:[{inst:a.inst,note:s,vel:r.velocity,at:i,len:Math.min(r.lengthBeats,t-i)}]}))}}const yc="netcomposer.calliope",Lf=1,Tf=2,Xi="netcomposer.calliope.v1",If=["chord","root","top"],Tn=-3,xc=3,Pf=["sus2","major-7","minor-7","dominant-7","7sus4","add9","major-9","minor-9","minor-11","dominant-13"],ie=(e,t)=>({chord:e,root:t,inversion:0});function Ff(){const e=jo();return[ie("major-7",0),ie("minor-7",9),ie("minor-9",2),ie("7sus4",7),ie("major-7",5),ie("minor-7",4),ie("minor-9",9),ie("dominant-13",7),ie("add9",0),ie("major-9",5),ie("minor-11",2),ie("sus2",4)].forEach((t,n)=>{e[n]=t}),e}function $c(){return{...Jd,mode:"chord",note:9,octave:3,chord:"minor-7",interval:8,gate:75,voiceLeading:"smooth",favoriteChords:[...Pf],chordPads:Ff(),chordPadMode:"pad"}}function kc(){return{gen:$c(),rings:{mid:null,key:null,moves:!1,row:[]},ring:null,rowOn:!1,chordCategory:"Favorites",held:null,latch:!0,lastArp:"up",targets:{},inputs:{...ef},targetsTouched:!1}}function Xt(e){if(e.ring){const{root:n,chord:a,notes:r}=e.ring;return{...e.gen,chordProgression:"off",chain:[{id:`${n}|${a}|${r.join()}`,root:n,chord:a,bars:1}],chainVoiced:[r]}}if(e.rowOn&&e.rings.row.length)return Ec(e);const t=e.held===null?null:e.gen.chordPads[e.held];return t?{...e.gen,...qs(t,e.gen.chordPadMode,e.gen.chordProgression)}:e.gen}const Ec=e=>{const t=bc(e.rings.row,e.gen);return{...e.gen,inversion:0,chordProgression:"off",chain:e.rings.row,...t?{chainVoiced:t}:{}}},Nf=e=>e.held===null?null:e.gen.chordPads[e.held]??null,Ac=e=>e.gen.chordProgression!=="off"&&Nf(e)!==null;function hr(e,t){return t<0||t>=bt||!e.gen.chordPads[t]?e:{...e,held:t,ring:null,rowOn:!1}}const zf=(e,t)=>({...e,ring:t,held:null,rowOn:!1}),Df=e=>({...e,ring:null}),qf=e=>e.rings.row.length?{...e,rowOn:!0,held:null,ring:null}:e;function Kt(e,t){const n={...e.rings,...t};return{...e,rings:n,rowOn:e.rowOn&&n.row.length>0}}const Jt=e=>({...e,held:null});function mr(e){return{...e,held:null,ring:null,rowOn:!1}}function q(e,t){const n={...e.gen,...t};let a=e.held;a!==null&&!n.chordPads[a]&&(a=null);const r=("chord"in t||"note"in t)&&!("chordPads"in t);r&&(a=null);const i=(n.octave-e.gen.octave)*12,s=d=>d.map(u=>u+i),l=e.ring&&i?{...e.ring,notes:s(e.ring.notes)}:e.ring,c=i&&e.rings.row.some(d=>d.notes)?{...e.rings,row:e.rings.row.map(d=>d.notes?{...d,notes:s(d.notes)}:d)}:e.rings;return{...e,gen:n,rings:c,held:a,ring:r?null:l,rowOn:r?!1:e.rowOn}}function Fa(e,t){const n=e.gen.chordProgression==="off",a=q(e,n&&t!=="off"?{chordProgression:t,voiceLeading:"smooth"}:{chordProgression:t});return t!=="off"?{...a,held:null,ring:null,rowOn:!1}:a}function Sc(e){return e.gen.arp!=="off"?{...q(e,{arp:"off"}),lastArp:e.gen.arp}:q(e,{arp:e.lastArp==="off"?"up":e.lastArp})}function na(e,t,n){return{...Qt(e,t,n),targetsTouched:!0}}function Qt(e,t,n){const a=e.targets[t]??{on:!1,role:"chord",octave:0},r=Mc({...a,...n});return{...e,targets:{...e.targets,[t]:r}}}const In=(e,t,n,a)=>typeof e=="number"&&Number.isFinite(e)?Math.min(n,Math.max(t,e)):a,$e=(e,t,n,a)=>Math.round(In(e,t,n,a)),Ne=(e,t,n)=>t.includes(e)?e:n;function Mc(e){const t=e&&typeof e=="object"?e:{};return{on:t.on===!0,role:Ne(t.role,If,"chord"),octave:$e(t.octave,Tn,xc,0)}}function Bf(e){const t=$c(),n=e&&typeof e=="object"?e:{},a=$e(n.note,0,11,t.note),r=Array.isArray(n.favoriteChords)?[...new Set(n.favoriteChords.filter(l=>typeof l=="string").map(Re))]:t.favoriteChords,i=typeof n.chord=="string"?Re(n.chord):t.chord,s=As(n.arp)??t.arp;return{mode:Bs(n.mode)?n.mode:t.mode,note:a,octave:$e(n.octave,0,7,t.octave),octaveRange:$e(n.octaveRange,1,3,t.octaveRange),chord:i,inversion:$e(n.inversion,0,R(i).intervals.length-1,0),interval:Vd(n.interval,t.interval),gate:In(n.gate,10,100,t.gate),arp:s,arpOctaves:$e(n.arpOctaves,1,4,t.arpOctaves),arpSpread:Ne(n.arpSpread,["compact","wide","wider","maximum"],t.arpSpread),arpHits:$e(n.arpHits,1,16,t.arpHits),arpSteps:$e(n.arpSteps,1,16,t.arpSteps),arpRotate:$e(n.arpRotate,0,15,t.arpRotate),chordStyle:Ne(n.chordStyle,Id,t.chordStyle),voiceLeading:Ne(n.voiceLeading,["fixed","smooth"],t.voiceLeading),strum:In(n.strum,0,40,0),tension:In(n.tension,0,100,0),chordProgression:Ne(n.chordProgression,["off",...Hd],"off"),progressionBars:Ne(n.progressionBars,Fs,0),favoriteChords:r,chordPads:Array.isArray(n.chordPads)?_d(n.chordPads,a):t.chordPads,chordPadMode:Ne(n.chordPadMode,["pad","follow"],"pad")}}function jf(e){const t=Array.isArray(e.chain)?e.chain[0]:null;if(!t||typeof t!="object"||e.asBefore===!0)return e.gen;const{root:n,chord:a}=t;return{...e.gen&&typeof e.gen=="object"?e.gen:{},note:n,chord:a,inversion:0,chordProgression:"off"}}function Cc(e){const t=kc(),n=e&&typeof e=="object"?e:{},a=Bf(jf(n)),r=typeof n.held=="number"&&Number.isInteger(n.held)&&a.chordPads[n.held]?n.held:null,i={};if(n.targets&&typeof n.targets=="object")for(const[d,u]of Object.entries(n.targets))d&&d.length<=64&&(i[d]=Mc(u));const s=As(n.lastArp),l=Hf(n.rings),c=r===null?Rf(n.ring):null;return{gen:a,rings:l,ring:c,rowOn:n.rowOn===!0&&r===null&&!c&&l.row.length>0,chordCategory:Ne(n.chordCategory,["Favorites",...$s],t.chordCategory),held:r,latch:n.latch!==!1,lastArp:s&&s!=="off"?s:t.lastArp,targets:i,inputs:hf(n.inputs),targetsTouched:typeof n.targetsTouched=="boolean"?n.targetsTouched:Object.keys(i).length>0}}function Lc(e){const[t]=Ga([e])??[];return t?{root:t.root,chord:t.chord}:null}function Rf(e){const t=Lc(e),n=Tc(e);return t&&n?{...t,notes:n}:null}function Tc(e){const t=e?.notes;return!Array.isArray(t)||!t.length||t.length>12?null:t.every(n=>Number.isInteger(n)&&n>=0&&n<=127)?[...t]:null}function Of(e){const t=Array.isArray(e)?e.filter(n=>Ga([n])?.length):[];return(Ga(t)??[]).map((n,a)=>{const r=Tc(t[a]);return r?{...n,notes:r}:n})}function Hf(e){const t=e&&typeof e=="object"?e:{};return{mid:Lc(t.mid),key:_s(t.key),moves:t.moves===!0,row:Of(t.row)}}function Ic(e){return{format:yc,version:Lf,state:e}}function Pc(e){if(!e||typeof e!="object")return null;const t=e;return t.format!==yc||typeof t.version!="number"||t.version>Tf?null:{...Cc(t.state),targetsTouched:!0}}function Vf(e){const{chain:t,chainVoiced:n,...a}=Xt(e),r=t?.[0];return{...a,...r?{note:r.root,chord:r.chord,inversion:0}:{},chordPads:e.gen.chordPads,favoriteChords:e.gen.favoriteChords}}_e.filter(e=>!e.legacy).map(e=>e.id);function _f(e){return e.filled?e.detail>0?!1:e.latch:!0}function Uf(e,t,n){return e.held!==t?null:n===null?Jt(e):hr(e,n)}const Gf="netcomposer.calliope.pads-hint.v1",Fc=8e3,Yf="netcomposer.calliope.press-play-note.v1";function Nc(e,t){let n=!1;return{seen(){if(n)return!0;try{return t()?.getItem(e)==="1"}catch{return!1}},mark(){n=!0;try{t()?.setItem(e,"1")}catch{}}}}function Wf(e){const t=Nc(Gf,e.storage);return{seen:t.seen,show(n,a){return!a||t.seen()||!e.pin(n,a,{ms:Fc})?!1:(t.mark(),!0)},skip:()=>t.mark()}}const Xf="http://www.w3.org/2000/svg",gn=160,Zt=[28,74,109,141],Kf=380,zc=(e,t)=>[e*Math.sin(t),-e*Math.cos(t)],We=(e,t)=>zc(e,t).map(n=>n.toFixed(2)).join(" "),fr=e=>(e+.5)*Math.PI/4,Na=e=>e.ring?zc(((Zt[e.ring-1]??0)+(Zt[e.ring]??0))/2,fr(e.spoke)):[0,0];function ve(e,t,...n){const a=document.createElementNS(Xf,e);for(const[r,i]of Object.entries(t))a.setAttribute(r,i);return a.append(...n),a}function Jf(e){const t=fr(e.spoke)-Math.PI/8,n=t+Math.PI/4,a=Zt[e.ring-1]??0,r=Zt[e.ring]??0;return`M${We(a,t)}L${We(r,t)}A${r} ${r} 0 0 1 ${We(r,n)}L${We(a,n)}A${a} ${a} 0 0 0 ${We(a,t)}Z`}function Ki(e,t,n,a){const r=Math.cos(n)>-.01,i=r?146:152,[s,l]=r?[n-a,n+a]:[n+a,n-a];return[ve("path",{id:e,fill:"none",d:`M${We(i,s)}A${i} ${i} 0 0 ${r?1:0} ${We(i,l)}`}),ve("text",{class:"cal-ring-dir"},ve("textPath",{href:`#${e}`,startOffset:"50%"},t))]}class Qf{constructor(t){this.ask=t,this.el.append(this.svg,k("div",{class:"cal-ring-side"},k("div",{class:"cal-ring-about"},this.say,this.keys),this.setup,k("div",{class:"cal-field"},G("Played","rings-row"),this.rowEl,this.acts,this.said))),this.svg.addEventListener("pointerdown",a=>this.down(a));const n=a=>{this.pressed===a.pointerId&&(this.pressed=null,this.ask.release())};this.svg.addEventListener("pointerup",n),this.svg.addEventListener("pointercancel",n),this.svg.addEventListener("keydown",a=>this.key(a)),this.svg.addEventListener("click",a=>{const r=this.cellOf(a.target);r&&a.detail===0&&this.play(r,a.timeStamp)}),this.svg.addEventListener("focusin",a=>{const r=this.cellOf(a.target);r&&this.pressed===null&&this.tell(r)})}el=k("div",{class:"cal-rings","data-cal-id":"rings"});svg=ve("svg",{class:"cal-wheel",viewBox:`${-gn} ${-gn} ${gn*2} ${gn*2}`,role:"group","aria-label":"Chord rings. Arrow keys move, Enter plays, M puts a chord in the middle."});keys=ve("svg",{class:"cal-ring-keys",viewBox:"0 0 252 44","aria-hidden":"true"});say=k("div",{class:"cal-ring-say",role:"status"});setup=k("div",{class:"cal-grid2"});rowEl=k("div",{class:"cal-row-chords",role:"group","aria-label":"Chords played"});acts=k("div",{class:"cal-row-acts"});said=k("p",{class:"cal-ring-said",role:"status"});cells=[];m=null;about=null;tapped=null;pressed=null;drawn={wheel:"",setup:"",row:"",acts:"",keys:"",live:"",say:"",said:""};cellOf(t){const n=t instanceof Element?t.closest("[data-ring-cell]"):null;return n&&this.cells[Number(n.getAttribute("data-ring-cell"))]||null}down(t){if(t.button!==0)return;const n=this.cellOf(t.target);if(!n)return;const a=this.tapped;if(a&&Cn(a.c,n)&&t.timeStamp-a.t<Kf&&n.ring){this.tapped=null,this.tell(n),this.ask.middle(n);return}this.tapped={c:n,t:t.timeStamp},this.pressed=t.pointerId;try{this.svg.setPointerCapture(t.pointerId)}catch{}this.play(n,t.timeStamp)}play(t,n){this.tell(t),this.ask.press({root:t.root,chord:t.chord},n)}key(t){const n=this.cellOf(t.target);if(!n||t.altKey||t.ctrlKey||t.metaKey)return;if(t.key==="Enter"||t.key===" "){t.preventDefault(),t.repeat||(this.play(n,t.timeStamp),this.ask.release());return}if(t.key==="m"||t.key==="M"){t.preventDefault(),this.ask.middle(n);return}const a={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[t.key];if(!a)return;t.preventDefault();const[r,i]=Na(n);let s=-1,l=Number.POSITIVE_INFINITY;this.cells.forEach((c,d)=>{const[u,p]=Na(c),m=(u-r)*a[0]+(p-i)*a[1];if(c===n||m<4)return;const h=Math.abs((u-r)*a[1])+Math.abs((p-i)*a[0]),f=m+1.5*h**2/m;f<l&&(l=f,s=d)}),!(s<0)&&this.focusCell(s)}focusCell(t){this.svg.querySelectorAll("[data-ring-cell]").forEach((n,a)=>{n.setAttribute("tabindex",a===t?"0":"-1"),a===t&&n.focus()})}tell(t){this.about={root:t.root,chord:t.chord},this.paintSay()}paintSay(){const t=this.m;if(!t)return;const[n]=this.cells;if(!n)return;const a=this.cells.find(c=>Cn(c,this.about))??(this.about?null:n),r=a??this.about??n,i=a?Yi(a,t.mid,t.key):{line:" ",shares:""},s=Rt(r,t.key),l=`${s}|${i.line}|${i.shares}`;l!==this.drawn.say&&(this.drawn.say=l,this.say.replaceChildren(k("div",{class:"cal-ring-head"},k("span",{class:"cal-chord-name"},s),k("span",{class:"cal-sub cal-small"},i.shares?`Shares ${i.shares}`:"")),k("span",{class:"cal-sub cal-small cal-ring-line",title:i.line.trim()},i.line)))}update(t){this.m=t,this.paintWheel(t),this.paintSay(),this.paintSetup(t),this.paintRow(t),this.paintActs(t);const n=JSON.stringify(t.said);n!==this.drawn.said&&(this.drawn.said=n,this.said.hidden=!t.said,this.said.replaceChildren(t.said?.words??""),t.said?.sent&&this.said.append(" ",this.act("Show","row-show","rings-show",()=>this.ask.show())," ",this.act("Undo","row-unsend","rings-unsend",()=>this.ask.unsend()))),this.drawn.live=""}paintWheel(t){const n=JSON.stringify([t.key,t.mid,t.big]);if(n===this.drawn.wheel)return;this.drawn.wheel=n;const a=this.svg.contains(document.activeElement);this.cells=xf(t.mid,t.key);const r=t.big?ur.flatMap((i,s)=>Ki(`cal-spoke-${s}`,i.name,fr(s),.38)):[["melodic",0],["color",Math.PI/2],["harmonic",Math.PI],["close",-Math.PI/2]].flatMap(([i,s])=>Ki(`cal-way-${i}`,i,s,.5));this.svg.replaceChildren(...r,...this.cells.map((i,s)=>{const[l,c]=Na(i),d=l.toFixed(1),u=(b,g,v="")=>ve("text",{class:`cal-ring-name ${v}`,x:d,y:(c+g).toFixed(1)},b),p=Rt(i,t.key),m=Yi(i,t.mid,t.key),h=!t.big&&p.length>4&&(i.ring===1||[1,2,5,6].includes(i.spoke)),f=`${pr(i,t.key)}${/^m(?!aj)/.test(fc(i.chord))?"m":""}`;return ve("g",{class:"cal-ring-cell","data-ring-cell":String(s),"data-ring":String(i.ring),"data-ring-name":p,role:"button",tabindex:s?"-1":"0","aria-label":`${p}, ${m.line}`},i.ring?ve("path",{d:Jf(i)}):ve("circle",{r:String(Zt[0])}),...t.big?[u(p,-3),u(gc(i,t.key).join(" "),5,"cal-ring-notes")]:h&&i.ring?[u(f,-6),u(p.slice(f.length),6,"cal-ring-more")]:[u(p,0)])})),a&&this.focusCell(0)}paintSetup(t){const n=JSON.stringify([t.key,t.follows,t.songKey,t.moves,t.fixed,t.arp,t.speed]);if(n===this.drawn.setup)return;this.drawn.setup=n;const a=document.activeElement instanceof HTMLElement&&this.setup.contains(document.activeElement)?document.activeElement.dataset.calId:void 0;this.setup.replaceChildren(V("rings-key","Key","rings-key",[...t.songKey?[{value:"song",label:`Song: ${Gr(t.songKey)}`}]:[],...fu.map(r=>({value:Yr(r),label:Gr(r)}))],t.follows?"song":Yr(t.key),r=>this.ask.key(r)),k("div",{class:"cal-field"},G("Middle","rings-middle"),Be("rings-middle","Middle",[{value:"stays",label:"Stays"},{value:"moves",label:"Moves"}],t.moves?"moves":"stays",r=>this.ask.moves(r==="moves"))),k("div",{class:"cal-field"},G("Voicing","rings-voicing"),Be("rings-voicing","Voicing",[{value:"smooth",label:"Smooth"},{value:"fixed",label:"Fixed"}],t.fixed?"fixed":"smooth",r=>this.ask.voicing(r==="fixed"?"fixed":"smooth"))),k("div",{class:"cal-field"},G("Notes","rings-notes"),Be("rings-notes","Notes",[{value:"together",label:"Together"},{value:"one",label:"One by one"}],t.arp?"one":"together",r=>this.ask.arp(r==="one"))),...t.arp?[V("rings-order","Order","rings-order",_e.filter(r=>r.id!=="off"&&!r.legacy).map(r=>({value:r.id,label:r.name})),t.arp,r=>this.ask.order(r)),V("rings-speed","Speed","rings-speed",et.map(r=>({value:String(r.value),label:r.short})),String(et.find(r=>Math.abs(r.value-t.speed)<1e-6)?.value??t.speed),r=>this.ask.speed(Number(r)))]:[]),a&&this.setup.querySelector(`[data-cal-id="${a}"]`)?.focus()}paintRow(t){const n=JSON.stringify([t.row,t.key]);if(n===this.drawn.row)return;this.drawn.row=n;const a=document.activeElement,r=a instanceof HTMLElement&&this.rowEl.contains(a)?a.dataset.calId:void 0;this.rowEl.replaceChildren(...t.row.length?t.row.map((i,s)=>this.step(i,s,t)):[k("p",{class:"cal-row-none cal-sub cal-small"},"The chords you play collect here.")]),r&&this.rowEl.querySelector(`[data-cal-id="${CSS.escape(r)}"]`)?.focus()}step(t,n,a){const r=Rt(t,a.key),i=`${t.bars} bar${t.bars===1?"":"s"}`,s=k("div",{class:"cal-row-chord","data-row-chord":String(n),"data-bars":String(t.bars)}),l=O(r,{class:"cal-row-play","data-cal-id":`row-${t.id}`,"aria-label":`${r}, ${i}`},u=>{this.tell(t),this.ask.hearRow(t,u.timeStamp)});l.addEventListener("keydown",u=>{u.key!=="Delete"&&u.key!=="Backspace"||(u.preventDefault(),this.ask.remove(t.id))});const c=O("×",{class:"cal-row-off","aria-label":`Remove ${r}`,"data-cal-id":`row-off-${t.id}`},()=>this.ask.remove(t.id)),d=k("div",{class:"cal-row-edge",role:"slider",tabindex:"0","aria-label":`${r}: length`,"aria-valuemin":String(Nt[0]),"aria-valuemax":String(Nt.at(-1)),"aria-valuenow":String(t.bars),"aria-valuetext":i,"data-cal-id":`row-edge-${t.id}`,...W("rings-length")});return d.addEventListener("keydown",u=>{const p={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1}[u.key];if(!p)return;u.preventDefault();const m=Nt.indexOf(Wi(t.bars))+p,h=Nt[m];h!==void 0&&this.ask.bars(t.id,h)}),d.addEventListener("pointerdown",u=>{if(u.button!==0)return;u.preventDefault(),d.setPointerCapture(u.pointerId);const p=s.getBoundingClientRect().left,m=this.barWidth();let h=t.bars;const f=g=>{g.pointerId===u.pointerId&&(h=Wi((g.clientX-p)/m),s.dataset.bars=String(h))},b=g=>{g.pointerId===u.pointerId&&(d.removeEventListener("pointermove",f),d.removeEventListener("pointerup",b),d.removeEventListener("pointercancel",b),g.type==="pointercancel"&&(h=t.bars),s.dataset.bars=String(t.bars),h!==t.bars&&this.ask.bars(t.id,h))};d.addEventListener("pointermove",f),d.addEventListener("pointerup",b),d.addEventListener("pointercancel",b)}),s.append(l,c,d),s}barWidth(){const t=Number.parseFloat(getComputedStyle(this.rowEl).columnGap)||0;return(this.rowEl.getBoundingClientRect().width+t)/4}act(t,n,a,r){return O(t,{class:"nc-page-action cal-ghost","data-cal-id":n,...W(a)},r)}paintActs(t){const n=t.row.length>0,a=JSON.stringify([n,t.rowPlays,t.canUndo,t.canSend,t.row.length>=Ln]);if(a===this.drawn.acts)return;this.drawn.acts=a;const r=document.activeElement instanceof HTMLElement&&this.acts.contains(document.activeElement)?document.activeElement.dataset.calId:void 0,i=[this.act(t.rowPlays?"Stop":"Play these","row-play","rings-play",()=>this.ask.playRow())];t.canSend&&i.push(this.act("Send to LUPA","row-send","rings-send",()=>this.ask.send())),i.push(this.act("Put on pads","row-pads","rings-pads",()=>this.ask.toPads()));for(const s of i)s.disabled=!n;if(n||!t.canUndo){const s=this.act("Clear","row-clear","rings-clear",()=>this.ask.clear());s.disabled=!n,i.push(s)}else i.push(this.act("Undo clear","row-clear","rings-clear",()=>this.ask.undoClear()));this.acts.replaceChildren(...i),t.row.length>=Ln&&this.acts.append(k("span",{class:"cal-sub cal-small"},`Full: ${Ln} chords.`)),r&&this.acts.querySelector(`[data-cal-id="${r}"]`)?.focus()}live(t){const n=JSON.stringify(t);if(n===this.drawn.live)return;this.drawn.live=n,t.playing&&t.chord&&this.tell(t.chord),this.cells.forEach((r,i)=>{this.svg.querySelector(`[data-ring-cell="${i}"]`)?.toggleAttribute("data-on",Cn(r,t.chord))}),this.rowEl.querySelectorAll("[data-row-chord]").forEach((r,i)=>r.toggleAttribute("data-on",i===t.row));const a=t.notes.join();a===this.drawn.keys&&this.keys.childNodes.length||(this.drawn.keys=a,this.paintKeys(t.notes))}paintKeys(t){const n=[],a=[],r=8.689655172413794;let i=0;for(let s=36;s<=84;s++){const l=[1,3,6,8,10].includes(s%12),c=ve("rect",{class:l?"cal-key-black":"cal-key-white",x:String((l?i-r*.3:i).toFixed(2)),y:"0",width:String((l?r*.6:r).toFixed(2)),height:l?"27":"44"});c.toggleAttribute("data-on",t.includes(s)),l?a.push(c):(n.push(c),i+=r)}this.keys.replaceChildren(...n,...a)}}const Zf=()=>{try{if(typeof window>"u"||window.parent===window)return null;const e=window.parent.ncStudio;return e&&e.version===1?e:null}catch{return null}};function eg(){return Zf()?.play??null}function Dc(){try{const e=Number(new URLSearchParams(window.location.search).get("instance"));return Number.isInteger(e)&&e>=1&&e<=99?e:1}catch{return 1}}let st;function tg(){try{if(typeof window<"u"&&window.parent!==window)return window.parent.performance.timeOrigin}catch{}return typeof performance>"u"?0:performance.timeOrigin}function ng(e,t=Dc()){if(st!==void 0)return st;st=null;try{if(typeof window>"u"||window.parent===window)return st;const n=window.parent.ncStudio;n&&n.version===1&&(st=n.attach(e,{instance:t}))}catch{}return st}const Ji={"olive-bass":"keeps its rhythm · takes the root",nyx:"keeps its hits · pads that follow take the root"},Qi={"olive-bass":"not ready yet · takes the root once loaded",nyx:"not ready yet · takes the root once loaded"},qc=["calliope"];function Et(e,t,n){const a=[],r=[],i=[];for(const s of e){if(s.instance===n||qc.includes(s.type))continue;const l=s.n>1&&s.name.endsWith(` ${s.n}`)?s.name.slice(0,-` ${s.n}`.length):s.name,c={instance:s.instance,name:s.name,label:l,n:s.n},d=s.takesPitch??Ji[s.type]!==void 0;s.layerOnly?i.includes(l)||i.push(l):s.takesNotes?a.push({...c,playable:!0,pitch:d,note:d?Ji[s.type]??"takes the root":""}):Qi[s.type]?r.push({...c,playable:!1,pitch:d,note:Qi[s.type]}):i.includes(l)||i.push(l)}return{playable:a,coming:r,none:i}}function ag(e,t){const n=[];for(const a of e){if(!a.takesNotes||a.layerOnly)continue;const r=t[a.instance],i=Et([a],{},"").playable[0]?.pitch===!0;n.push({instance:a.instance,setting:{role:i?"root":r?.role??"chord",on:r?.on===!0,transpose:(r?.octave??0)*12}})}return n}function og(e,t,n){return Et(e,t,n).playable.some(a=>{const r=t[a.instance];return!a.pitch&&r?.on===!0&&r.role!=="root"})}const gr="astrid-synth";function rg(e,t,n){if(e.some(c=>c.instance!==n&&qc.includes(c.type)))return null;const a=Et(e,t,n).playable,r=e.some(c=>c.type===gr&&!c.takesNotes&&!c.layerOnly),s=a.find(c=>!c.pitch)??(r?void 0:a.find(c=>c.pitch));if(!s&&r)return null;let l=null;for(const c of a){const d=t[c.instance],u=c.instance===s?.instance;u!==(d?.on===!0)&&(l??={...t},l[c.instance]=u?{on:!0,role:c.pitch?"root":"chord",octave:d?.octave??0}:{role:d?.role??"chord",octave:d?.octave??0,on:!1})}for(const[c,d]of Object.entries(t))d.on&&!e.some(u=>u.instance===c)&&(l??={...t},l[c]={...d,on:!1});return l}function Bc(e,t){return e.some(n=>n.type===gr&&!n.layerOnly)||Et(e,{},t).playable.some(n=>!n.pitch)}function ig(e,t,n){return Bc(e,n)?og(e,t,n)?null:"turn-on":"add-synth"}const ct=e=>`${ce[(e%12+12)%12]}${Math.floor(e/12)-1}`;function pt(e,t){return`${ce[(e%12+12)%12]}${R(t).symbol}`}function jc(e,t){return pt(t.chordPadMode==="follow"?t.note:e.root,e.chord)}class sg{marks=[];reset(t,n){this.marks=[{beat:Number.NEGATIVE_INFINITY,settings:t,pad:n}]}mark(t){this.marks=this.marks.filter(n=>n.beat<t.beat-1e-9),this.marks.push(t)}at(t){let n=this.marks[0];for(const a of this.marks)a.beat<=t+1e-9&&(n=a);return n}after(t){return this.marks.find(n=>n.beat>t+1e-9)??null}prune(t){for(;this.marks.length>1&&this.marks[1].beat<=t+1e-9;)this.marks.shift()}get size(){return this.marks.length}}function Pn(e,t,n=r=>pt(r.root,r.chord),a=ct){const r=e.settings,i=r.chordPads??[],s=e.pad===null?null:i[e.pad]??null;if(r.mode!=="chord")return{name:r.mode==="off"?"—":r.mode==="random"?"Random":ct((r.octave+1)*12+r.note),detail:r.mode==="off"?"Mode is Off":`${r.mode==="random"?"Random notes":"Single note"}`,voicing:"",pad:null,step:null};if(r.chain?.length){const h=Math.min(t?.index??0,r.chain.length-1),f=r.chain[h],b=(r.octave+1)*12+r.note,g=r.chain[0]?.id.includes("|")===!0,v=(r.chainVoiced??Vs(Hs(r.chain,b),{voiceLeading:r.voiceLeading,spread:r.arpSpread,anchor:b,inversion:r.inversion}))[h];return{name:n(f),detail:g?"Rings · held":`${h+1} of ${r.chain.length} · Played`,voicing:(v??[]).map($=>a($)).join(" "),chord:{root:f.root,chord:f.chord},notes:v??[],pad:null,step:null,...g?{}:{row:h}}}const l=fe(r.chordProgression,r.note,r.octave,r.progressionBars);if(l?.length&&!s){const h=Math.min(t?.index??0,l.length-1),f=l[h],b=ft(f.root,f.chord,f.inversion??Math.min(r.inversion,f.intervals.length-1),r.arpSpread);return{name:f.name,detail:`${f.numeral} · from the progression`,voicing:b.map(ct).join(" "),chord:{root:f.rootPc,chord:f.chord},notes:b,pad:null,step:h}}const c=(r.octave+1)*12+r.note,d=R(r.chord),u=ft(c,d.id,r.inversion,r.arpSpread),p=u.map(ct).join(" "),m={root:r.note,chord:r.chord};return s&&e.pad!==null?{name:pt(r.note,r.chord),detail:`Pad ${e.pad+1} · held`,voicing:p,chord:m,notes:u,pad:e.pad,step:null}:{name:pt(r.note,r.chord),detail:`${d.name} · ${d.category}`,voicing:p,chord:m,notes:u,pad:null,step:null}}function Zi(e,t){const n=fe(e.chordProgression,e.note,e.octave,e.progressionBars);if(!n||n.length<2)return null;const a=(t+1)%n.length;return{name:n[a].name,bar:Math.floor(Ae(n,a))%Math.max(1,gt(n))+1}}function Rc(e,t=4){const n=Math.max(0,e);return{bar:Math.floor(n/t+1e-9)+1,beat:Math.floor(n%t+1e-9)+1}}const en=Dc(),br=String(en).padStart(2,"0"),N=ng("calliope",en),Oc=N?.storageKey?.(Xi)??Xi,ko="netcomposer.calliope.hidden.v1",Hc="netcomposer.calliope.ui.v1",lg=`CALLIOPE ${en}`,tn="(max-width: 768px)";function He(){try{return globalThis.localStorage??null}catch{return null}}function cg(){try{const e=He()?.getItem(Oc);return e?Cc(JSON.parse(e)):es()}catch{return es()}}function es(){return kc()}let za=null;function dg(){za===null&&(za=window.setTimeout(()=>{za=null;try{He()?.setItem(Oc,JSON.stringify(w))}catch{}},200))}const z=(()=>{try{const e=JSON.parse(He()?.getItem(Hc)??"null");return{library:e?.library??!window.matchMedia(tn).matches,tab:e?.tab==="rings"?"rings":"pads",large:!1,allPads:!1,progression:!1}}catch{return{library:!window.matchMedia(tn).matches,tab:"pads",large:!1,allPads:!1,progression:!1}}})();function Vc(){try{He()?.setItem(Hc,JSON.stringify({library:z.library,tab:z.tab}))}catch{}}let w=cg();const xt=N?.clock??null,ee=N?.notesSource?.(lg)??null,ug={running:!1,startTime:null,beatAt:()=>0,timeAt:()=>0},be=()=>xt?.transport??ug;let De=[];const At=new _m(()=>ee,()=>performance.now()/1e3),vr=new Ym(At),Xn=k("p",{class:"cal-play-note","data-cal":"press-play",role:"status",hidden:""},"Press Play to run it in time."),ts=Nc(Yf,He);let ze={...dr},Eo=0,Ao=null;const pg=new of;let me=null;const aa=()=>sf(me?{...Xt(w),...qs(me,"pad",w.gen.chordProgression)}:Xt(w),pg.steps(w.inputs,ze));let le=aa();const j=new Zm({transport:be,now:je,settings:le,sink:{send(e){for(const t of e)De.push({start:t.startBeat,end:t.startBeat+t.lengthBeats});ee?.send(e)},off(e,t){De=t===void 0?[]:De.filter(n=>n.start<t),ee?.off(e,t)},restart(){De=[],vr.cancel(),At.release(),Xn.hidden=!0,ee?.restart()}}}),te=new sg;te.reset(le,w.held);let $t=0;const ns=e=>JSON.stringify({...e,favoriteChords:0,chordPads:0});function L(e,t={}){w=e,dg(),wr(t),_c(),yr(),B()}function wr(e={}){const t=aa();if(ns(le)===ns(t)&&e.jump===void 0)return;le=t;const n=j.set(t,e);n===null?(te.reset(t,w.held),e.jump!==void 0&&($t=e.jump)):te.mark({beat:n,settings:t,pad:w.held,...e})}function hg(){try{return N?.situationSources?.()[0]?.name??null}catch{return null}}let bn=null,as="";function _c(){const e=mf(w.inputs),t=JSON.stringify(e);if(t!==as){if(as=t,bn?.(),bn=null,!e){ze={...dr};return}try{bn=N?.situationIn?.(mg,e)??null}catch{bn=null}}}function mg(e){const t=Mu(e);if(t){if(t.kind==="energy"){const n=t.frames.at(-1);n&&(ze={...ze,energy:n.value})}else if(t.kind==="motion"){const n=t.frames.at(-1);n&&(ze={...ze,tiltX:n.tiltX,tiltY:n.tiltY,heading:n.heading},Eo=n.shake)}else if(t.kind==="shake")fg();else if(t.kind==="off"&&t.reason==="removed")ze={...dr},Eo=0;else return;wr(),_g()}}function fg(){Ao=performance.now();const e=w.inputs.shake;if(e==="phrase"){const t=j.phrase();t!==null&&te.mark({beat:t,settings:le,pad:w.held,jump:0})}else if(e==="chord"){const t=w.gen,n=fe(t.chordProgression,t.note,t.octave,t.progressionBars);if(!n?.length)return;const a=$r(),r=a===null?$t:j.chordPosition(a)?.index??$t;L(mr(w),{jump:(r+1)%n.length})}else if(e==="pad"){const t=pf(w.gen.chordPads,w.held);t!==null&&Jn(t)}}let ye=[];function Uc(){try{ye=N?.notesTargets?.()??[]}catch{ye=[]}}const So=new Map;function Gc(){if(!N||!ee||w.targetsTouched)return;const e=rg(ye,w.targets,N.instance??"");e&&L({...w,targets:e})}let Ze=null,ht=null;const gg=3e4,Yc=()=>typeof N?.addInstrument=="function"&&!!ee;function Wc(){if(Ze||!Yc())return;let e=null;try{e=N?.addInstrument?.({v:1,type:gr})??null}catch{e=null}typeof e=="string"&&(Ze=e,ht!==null&&window.clearTimeout(ht),ht=window.setTimeout(()=>{Ze=null,B()},gg),B())}function bg(){const e=Ze;return!e||!ye.some(t=>t.instance===e&&t.takesNotes)?!1:(Ze=null,ht!==null&&window.clearTimeout(ht),ht=null,L(Qt(w,e,{on:!0,role:"chord"})),!0)}function Xc(e){if(!Yc())return null;const t=O(Ze?"Adding…":"Add Synth",{class:"nc-btn cal-add-btn","data-cal-id":`add-synth-${e}`,...W("add-synth")},()=>Wc());return t.disabled=Ze!==null,t}function yr(){if(ee)for(const{instance:e,setting:t}of ag(ye,w.targets)){const n=JSON.stringify(t);So.get(e)!==n&&(So.set(e,n),ee.setTarget(e,t))}}const vg=e=>e>0?`+${e}`:e<0?`−${-e}`:"0",Kc=e=>e===0?"Root":`${e}${["st","nd","rd"][e-1]??"th"}`,Jc=document.getElementById("app");Jc.classList.add("nc","nc-page");const Qc=Lm();function wg(){const e=new Blob([JSON.stringify(Ic(w),null,2)],{type:"application/json"}),t=k("a",{href:URL.createObjectURL(e),download:`calliope-${br}.json`});t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),1e3)}const mt=k("input",{type:"file",accept:".json,application/json"});mt.hidden=!0;let Kn="";mt.addEventListener("change",async()=>{const e=mt.files?.[0];if(mt.value="",!(!e||e.size>256*1024)){try{const t=Pc(JSON.parse(await e.text()));if(!t)throw new Error("not a CALLIOPE file");L(t),Kn=`Loaded ${e.name}.`}catch(t){Kn=`Couldn't load ${e.name}: ${t.message}.`}B()}});function yg(){j.stop();const e=be();e.running&&j.start(e.beatAt(Math.max(e.startTime??je(),je())),!0),te.reset(le,w.held)}const Mo=(e,t)=>O(e,{class:"nc-page-action","data-cal-action":e.toLowerCase(),...W(`page:${e.toLowerCase()}`)},t),os=Nm({panel:k("div",{},Mo("Save",wg),Mo("Load",()=>mt.click()))}),xg=k("header",{class:"nc-page-hd"},k("div",{},k("h1",{class:"nc-page-title"},k("span",{class:"cal-brand"},"CALLIOPE")," ",k("span",{class:"nc-page-sep"},"/")," GENERATOR ",k("span",{class:"nc-page-sep"},"/")," ",k("span",{class:"nc-mono"},br)),k("p",{class:"nc-page-sub"},"A TRIKI instrument.")),k("div",{class:"nc-page-actions"},os.panel,Mo("Panic",yg),os.button,mt)),xr=k("div",{class:"nc-stack cal-stack","data-nc-layout":"adjacent"}),Zc=k("footer",{class:"cal-foot"},k("span",{},"double-click any slider to reset"),k("span",{},`netcomposer.generator.${br}`)),Fn=k("div",{class:"cal-transport","data-cal-id":"transport"});Jc.append(xg,k("main",{class:"nc-page-body"},Fn,xr),Zc);window.matchMedia(tn).matches&&!He()?.getItem(ko)&&wo(He(),"rhythm",!0,ko);function ln(e,t,n){const a=k("div",{class:"cal-body","data-cal-module":e}),r=()=>({id:e,title:t,summary:n(),controls:[{type:"label",id:`${e}-mount`,text:""}]}),i=Om(r(),ko),s=()=>{const l=i.el.querySelector(`[data-nc-id="${e}-mount"]`);l&&l.nextSibling!==a&&l.after(a)};return s(),{handle:i,mount:a,update(){i.update(r()),s()}}}function $r(){const e=be();return j.playing&&e.running?e.beatAt(je()):null}function nt(){return Math.max(1,be().meter?.beatsPerBar??4)}const $g={root:9,mode:"minor"};function ed(){try{return N?.songChords?.song()?.view().key??null}catch{return null}}const oa=()=>w.rings.key??ed()??$g,kg=()=>w.rings.mid??vf(oa()),Ot=e=>Rt(e,oa()),rs=e=>`${zn(e,oa())}${Math.floor(e/12)-1}`;function is(e,t){const{row:n}=w.rings;if(e.row===void 0||n.length<2)return null;const a=(e.row+1)%n.length,r=n[a];return r?{name:Ot(r),detail:"",when:`${t}bar ${Ae(n,a)+1}`}:null}function ra(){const e=$r();if(e===null){const s={settings:le,pad:w.held},l=fe(w.gen.chordProgression,w.gen.note,w.gen.octave,w.gen.progressionBars),c=le.chain?.length??l?.length??1,d=Pn(s,{index:Math.min($t,c-1)},Ot,rs),u=w.held===null&&d.step!==null?Zi(s.settings,d.step):null;return{playing:!1,beat:0,now:d,activePad:w.held,queuedPad:null,queuedBeat:null,next:u?{name:u.name,detail:"",when:`bar ${u.bar}`}:is(d,""),step:d.step}}const t=te.at(e),n=t.pad===null?j.chordPosition(Math.max(e,j.startBeat)):null,a=Pn(t,n,Ot,rs),r=te.after(e);let i=null;if(r){const s=Pn(r,r.jump!==void 0?{index:r.jump}:j.chordPosition(r.beat),Ot),l=Rc(r.beat,nt()),c=r.beat-e<=1+1e-6;i={name:s.name,detail:s.pad!==null?`Pad ${s.pad+1}`:s.step!==null?"progression":"",when:`on ${l.beat===1?`bar ${l.bar}`:`beat ${l.beat}`}${c?" (next beat)":""}`}}else if(a.step!==null&&n){const s=Zi(t.settings,a.step);s&&(i={name:s.name,detail:"",when:`on bar ${s.bar}`})}else i=is(a,"on ");return{playing:!0,beat:e,now:a,activePad:t.pad,queuedPad:r?.pad??null,queuedBeat:r?.beat??null,next:i,step:a.step}}function td(e){const t=k("div",{class:"cal-now","data-cal-now":e,role:"status"}),n=k("div",{class:"cal-now-hd"},G("Now playing","now-playing"),k("span",{class:"cal-mono cal-sub","data-cal":"pos"})),a=k("div",{class:"cal-now-name","data-cal":"name"}),r=k("span",{class:"cal-mono cal-sub","data-cal":"detail"}),i=k("div",{class:"cal-mono cal-sub cal-small","data-cal":"voicing"}),s=k("span",{class:"cal-meter","aria-hidden":"true"});for(let u=0;u<4;u++)s.append(k("i",{}));const l=k("div",{class:"cal-next"},G("Next"),k("span",{class:"cal-next-name","data-cal":"next"}),s),c=k("div",{class:"cal-mono cal-sub cal-small","data-cal":"when"});t.append(n,k("div",{class:"cal-now-row"},a,r),i,l,c);let d="";return{el:t,tick(u){const p=Rc(u.beat,nt()),m=JSON.stringify([u.playing,p,u.now,u.next]);m!==d&&(d=m,n.lastChild.textContent=u.playing?`bar ${p.bar} · beat ${p.beat}`:"stopped",a.textContent=u.now.name,r.textContent=u.now.detail,i.textContent=u.now.voicing,l.children[1].textContent=u.next?`${u.next.name}${u.next.detail?` · ${u.next.detail}`:""}`:"—",c.textContent=u.next?.when??"",[...s.children].forEach((h,f)=>h.toggleAttribute("data-on",u.playing&&f<p.beat)),s.style.setProperty("--cal-beats",String(nt())))}}}const nd=td("targets"),Co=td("pads"),ad=ln("mode","Mode",()=>`${w.gen.mode} · ${ce[w.gen.note]}${w.gen.octave}`),St=ln("chord","Chord",()=>Pn({settings:w.gen,pad:null},null).name);St.handle.el.dataset.ncPlace="stack";St.handle.el.dataset.ncShade="1";function Eg(){const e=w.gen,t=[k("div",{class:"cal-field"},G("Mode","mode"),Be("mode","Mode",[{value:"off",label:"Off"},{value:"single",label:"Single"},{value:"chord",label:"Chord"},{value:"random",label:"Random"}],e.mode,n=>L(q(w,{mode:n})))),k("div",{class:"cal-grid2"},V("note","Note","note",ce.map((n,a)=>({value:String(a),label:n})),String(e.note),n=>L(q(w,{note:Number(n)}))),V("octave","Octave","octave",[1,2,3,4,5,6].map(n=>({value:String(n),label:String(n)})),String(e.octave),n=>L(q(w,{octave:Number(n)}))))];e.mode==="random"&&t.push(V("octave-range","Octave range","octave-range",[1,2,3].map(n=>({value:String(n),label:`${n} oct`})),String(e.octaveRange),n=>L(q(w,{octaveRange:Number(n)})))),Me(ad.mount,...t,St.handle.el)}let zt="";const Ht=k("input",{type:"search",class:"cal-input",id:"cal-search",placeholder:"all categories","data-cal-id":"search"});Ht.addEventListener("input",()=>{zt=Ht.value,kr()});function kr(){const e=w.gen,t=R(e.chord),n=e.favoriteChords,a=ft((e.octave+1)*12+e.note,t.id,e.inversion,e.arpSpread).map(ct).join(" "),r=k("div",{class:"cal-row-between"},G("Chord","chord"),O(z.library?"Close library":"Browse chords",{class:"nc-page-action cal-ghost","aria-expanded":String(z.library),"data-cal-id":"browse",...W("browse")},()=>{z.library=!z.library,Vc(),kr()})),i=k("div",{},k("div",{class:"cal-chord-name","data-cal":"chord-name"},pt(e.note,e.chord)),k("div",{class:"cal-sub cal-small"},`${t.name} · ${t.category}`),k("div",{class:"cal-mono cal-sub cal-small cal-voicing"},a));let s=null;if(z.library){const l=zt.trim().toLowerCase(),c=l?Xe.filter(u=>u.name.toLowerCase().includes(l)||u.symbol.trim().toLowerCase().includes(l)||u.id.includes(l)):w.chordCategory==="Favorites"?Xe.filter(u=>n.includes(u.id)):Xe.filter(u=>u.category===w.chordCategory),d=k("ul",{class:"cal-library","aria-label":"Chord library"});for(const u of c){const p=u.id===e.chord,m=n.includes(u.id),h=O("",{class:"cal-lib-pick","aria-current":String(p),"data-cal-id":`chord-${u.id}`},()=>L(q(w,{chord:u.id,inversion:Math.min(e.inversion,u.intervals.length-1)})));h.append(k("span",{class:"cal-ellipsis"},u.name),k("span",{class:"cal-mono cal-sub cal-small"},`${l?`${u.category} · `:""}${u.intervals.length}n`));const f=O(m?"★":"☆",{class:"cal-star","aria-pressed":String(m),"aria-label":`${m?"Unfavorite":"Favorite"} ${u.name}`,"data-cal-id":`star-${u.id}`},()=>L(q(w,m?{favoriteChords:n.filter(b=>b!==u.id)}:{favoriteChords:[...n,u.id],chordPads:Gd(e.chordPads,u.id,e.note)})));d.append(k("li",{class:"cal-lib-row","data-on":String(p)},h,f))}c.length||d.append(k("li",{class:"cal-sub cal-small"},l?`No chord named “${zt.trim()}”.`:"No favorites yet. Star chords to collect them here.")),Ht.value!==zt&&(Ht.value=zt),s=k("div",{class:"cal-browser",id:"cal-browser"},k("div",{class:"cal-grid2"},V("category","Category","category",[{value:"Favorites",label:`Favorites (${n.length})`},...$s.map(u=>({value:u,label:u}))],w.chordCategory,u=>L({...w,chordCategory:u})),k("div",{class:"cal-field"},G("Search","search","cal-search"),Ht)),k("div",{class:"cal-mono cal-sub cal-small","aria-live":"polite"},l?`${c.length} match${c.length===1?"":"es"} across all categories`:`${c.length} in ${w.chordCategory}`),d)}Me(St.mount,r,i,s)}const at=ln("pads","Chord pads",()=>`${w.gen.chordPads.filter(Boolean).length} pads${w.held!==null?` · Pad ${w.held+1} held`:""}`),ss=k("span",{id:"cal-pads-help",class:"cal-sr"},sn("pads")),ae=k("div",{class:"cal-pads",role:"group","aria-label":"Chord pads","aria-describedby":"cal-pads-help"}),vn=Wf({storage:He,pin:(e,t,n)=>Qc.pin(e,t,n)});function Ag(){if(document.visibilityState==="hidden")return!1;try{const e=window.frameElement;return e?getComputedStyle(e).visibility!=="hidden"&&e.getClientRects().length>0:!0}catch{return!0}}const Da=k("p",{class:"cal-mono cal-sub cal-small","data-cal":"keys",hidden:""}),Dt=new Set;function ls(e){const t=me;me=bf([...Dt],w.gen.chord),wr(),j.playing||(me?At.play(aa(),e):t&&Ve()),B()}N?.midiIn?.(e=>{if(!(!e||typeof e!="object"))try{if(e.kind==="release-all"){Dt.size&&(Dt.clear(),ls()),!w.latch&&Tt!==null&&w.held===Tt&&(L(Jt(w)),Ve()),Tt=null;return}const t=Wn(e.at,tg());if(e.kind==="note"&&Number.isInteger(e.note)){const n=e.note;if(e.on===!0)Dt.add(n);else if(!Dt.delete(n))return;ls(e.on===!0?t:void 0);return}if(e.kind==="pad"&&Number.isInteger(e.pad)){const n=e.pad-1;if(n<0||n>=bt||!w.gen.chordPads[n])return;e.on===!0?(Tt=n,w.latch?Jn(n,t):Er(n,t)):!w.latch&&w.held===n&&(Tt=null,L(Jt(w)),Ve())}}catch{}},{keys:!0,pads:!0});let Tt=null;function Sg(){if(vn.seen()||typeof IntersectionObserver>"u")return;let e=!1,t=0;const n=()=>{r.disconnect(),clearInterval(t)},a=()=>{if(vn.seen())return n();if(!(!e||!Ag())&&vn.show(ae,sn("pads"))){n();try{const s=window.parent!==window?window.parent.document:null;if(!s)return;const l=()=>{s.removeEventListener("pointerdown",c,!0),s.removeEventListener("keydown",c,!0)},c=()=>{Qc.hide(),l()};s.addEventListener("pointerdown",c,!0),s.addEventListener("keydown",c,!0),setTimeout(l,Fc)}catch{}}},r=new IntersectionObserver(s=>{e=s.some(l=>l.isIntersecting&&l.intersectionRatio>0),a()},{threshold:[0,.25]});r.observe(ae);const i=()=>{vn.skip(),n(),ae.removeEventListener("pointerdown",i,!0),ae.removeEventListener("keydown",i,!0)};ae.addEventListener("pointerdown",i,!0),ae.addEventListener("keydown",i,!0),t=window.setInterval(a,400),document.addEventListener("visibilitychange",a)}let Z=null,Fe=null,It=!1;function wn(e){if(!e.played)return;const{before:t}=e.played;e.played=null;const n=Uf(w,e.i,t);n&&(L(n),Ve())}function cs(e,t){try{ae.querySelector(`[data-pad-index="${e}"]`)?.setPointerCapture?.(t)}catch{}}function Mg(e,t){const n=document.elementFromPoint(e,t)?.closest("[data-pad-index]"),a=n?Number(n.getAttribute("data-pad-index")):Number.NaN;return Number.isInteger(a)?a:null}function Jn(e,t){if(!w.gen.chordPads[e]){Z=Z===e?null:e,B();return}w.held===e&&te.after($r()??Number.POSITIVE_INFINITY)===null&&j.playing||Er(e,t)}function Er(e,t){const n=hr(w,e);w=n,od(t),L(n)}function od(e){if(N&&be().running&&!ot()){ds(!1,e);return}j.playing||ds(!0,e)}function ds(e=!0,t){(w.gen.arp!=="off"?Ar(t):At.play(Xt(w),t))&&(!e||ts.seen()||(ts.mark(),Xn.hidden=!1))}function Ar(e){return j.playing||w.gen.arp==="off"?!1:vr.play(Gm(aa(),{bpm:Ir(),beatsPerBar:nt(),seed:rd(),...w.held===null?{chord:$t}:{}}),e)}const rd=()=>1+Math.floor(Math.random()*1e6);function ke(e){L(e),Ar()}function Ve(){vr.cancel(),At.release()}function us(e,t){if(e===t)return;const n=r=>r===null?r:r===e?t:e<t&&r>e&&r<=t?r-1:e>t&&r>=t&&r<e?r+1:r;Z=n(Z);const a=n(w.held);w={...w,held:a},L({...q(w,{chordPads:Ud(w.gen.chordPads,e,t)}),held:a})}let Lo=null,Vt=null,Ce=null,qa=null;const Cg=260;function ps(e,t,n,a){const r=Wn(t,performance.timeOrigin),i=a?[...a]:wc(e,w.gen,Lo);Lo=i;let s=zf(w,{...e,notes:i});n&&(s=Kt(s,{row:Sf(w.rings.row,e,i)}),Vt=null,Ce=null),w=s,od(r),L(s)}function hs(e){L(Kt(w,{mid:{root:e.root,chord:e.chord}}))}const yn=e=>{Ce=null,L(Kt(w,{row:e}))},Qn=()=>w.rowOn&&ot();function Ba(e){w.ring||w.rowOn?ke(e):L(e)}const Se=new Qf({press(e,t){ps(e,t,!0),w.rings.moves&&(qa!==null&&clearTimeout(qa),qa=window.setTimeout(()=>hs(e),Cg))},release(){w.latch||!w.ring||(L(Df(w)),Ve())},middle:hs,key:e=>L(Kt(w,{key:mu(e),mid:null})),moves:e=>L(Kt(w,{moves:e})),voicing:e=>L(q(w,{voiceLeading:e})),arp:e=>{e!==(w.gen.arp!=="off")&&Ba(Sc(w))},order:e=>Ba({...q(w,{arp:e}),lastArp:e}),speed:e=>Ba(q(w,{interval:e})),bars:(e,t)=>yn(w.rings.row.map(n=>n.id===e?{...n,bars:t}:n)),hearRow(e,t){if(Qn())L(w,{jump:w.rings.row.findIndex(n=>n.id===e.id)});else{const n=w.rings.row.findIndex(r=>r.id===e.id),a=bc(w.rings.row,w.gen)?.[n];ps({root:e.root,chord:e.chord},t,!1,a)}},remove:e=>yn(w.rings.row.filter(t=>t.id!==e)),playRow(){if(Qn()){Fo();return}Ve(),L(qf(w),{jump:0}),ot()||Fo()},send:()=>void Tg(),show:()=>N?.song?.show(),unsend(){const e=Ce?.id;Ce={words:!!e&&N?.songChords?.song()?.undoNotes?.(e)===!0?"Taken out of LUPA.":"It's not in LUPA any more.",id:null},B()},toPads(){const e=[...w.gen.chordPads];let t=0;for(const{root:n,chord:a}of w.rings.row){if(e.some(i=>i?.root===n&&i.chord===a&&!i.inversion))continue;const r=e.indexOf(null);r<0?t++:e[r]={root:n,chord:a,inversion:0}}L({...w,gen:{...w.gen,chordPads:e}}),t?(Ce={words:`Your pads are full: ${t} chord${t>1?"s":""} didn't fit.`,id:null},B()):Sr("pads")},clear(){Vt=w.rings.row,Lo=null,yn([])},undoClear(){const e=Vt;Vt=null,e&&yn(e)}});async function Lg(){for(let e=0;e<200;e++){const t=N?.songChords?.song();if(t)return t;await new Promise(n=>setTimeout(n,100))}return null}let ja=!1;async function Tg(){if(ja||!w.rings.row.length)return;const e=(a,r=null)=>{Ce={words:a,id:r},B()},t=Et(ye,w.targets,N?.instance??"").playable.filter(a=>!a.pitch&&w.targets[a.instance]?.on).map(a=>{const r=w.targets[a.instance];return{inst:a.instance,role:r?.role??"chord",octave:r?.octave??0}});if(!t.length)return e("Turn on a Synth in Targets first: it plays the pass.");const n=Cf({settings:Ec(w),name:w.rings.row.map(Ot).join(" "),beatsPerBar:nt(),bpm:Ir(),targets:t,seed:rd()});if(!n.notes.length)return e("Nothing would play: Mode is Off.");ja=!0;try{if(N?.song&&!N.song.here()){if(!N.song.open())return e("LUPA can't be added here.");e("Adding LUPA…")}const a=await Lg();if(!a?.addNotes)return e("LUPA didn't answer. Try again in a moment.");const r=a.addNotes(n);if(!r.ok)return e(r.message);Qn()&&xe?.owner()==="looper"&&(wd(),xe?.out?.(nn)),e(r.words||`Pass ${r.pass} in LUPA.`,r.id)}finally{ja=!1}}function Sr(e){z.tab=e==="rings"?"rings":"pads",z.tab!=="rings"&&(z.large=!1),Vc(),B()}const id="(min-width: 1024px)";function ia(e){z.large=e&&window.matchMedia(id).matches,z.large&&(z.tab="rings"),B(),at.mount.querySelector('[data-cal-id="rings-size"]')?.focus()}document.addEventListener("keydown",e=>{e.key!=="Escape"||!z.large||e.defaultPrevented||(e.preventDefault(),ia(!1))});window.matchMedia(id).addEventListener("change",()=>{z.large&&ia(!0)});try{N?.songChords?.onChange(()=>Mr())}catch{}let ms="",Ra=k("div");function fs(){const e=`${z.tab}|${z.large}`;if(e===ms)return Ra;ms=e;const t=O("",{class:"cal-rings-size","aria-label":z.large?"Make smaller":"Enlarge","data-cal-id":"rings-size",...W(z.large?"rings-small":"rings-large")},()=>ia(!z.large)),n=document.createElementNS("http://www.w3.org/2000/svg","svg");n.setAttribute("viewBox","0 0 16 16"),n.setAttribute("aria-hidden","true");const a=document.createElementNS("http://www.w3.org/2000/svg","path");return a.setAttribute("d",z.large?"M6.5 2v4.5H2M9.5 14V9.5H14M6.5 6.5L2 2M9.5 9.5L14 14":"M9.5 2H14v4.5M6.5 14H2V9.5M14 2L9.5 6.5M2 14l4.5-4.5"),n.append(a),t.append(n),Ra=k("div",{class:"cal-pads-tabs"},Be("pads-view","Pads or rings",[{value:"pads",label:"Pads"},{value:"rings",label:"Rings"}],z.tab,Sr),z.tab==="rings"&&t),Ra}function Mr(e=ra()){if(z.tab!=="rings")return;const t=ed();Se.update({key:oa(),follows:!w.rings.key&&!!t,songKey:t,mid:kg(),moves:w.rings.moves,fixed:w.gen.voiceLeading==="fixed",arp:w.gen.arp==="off"?null:w.gen.arp,speed:w.gen.interval,row:w.rings.row,big:z.large,rowPlays:Qn(),canUndo:!!Vt?.length,canSend:!!N?.songChords&&!!N.song,said:Ce&&{words:Ce.words,sent:Ce.id!==null}}),sd(e)}function sd(e){if(z.tab!=="rings")return;const t=e.playing||!!w.ring;Se.live({chord:t?e.now.chord??null:null,playing:e.playing,row:e.playing?e.now.row??null:null,notes:t?e.now.notes??[]:[]})}function Ig(e){const t=e.filter(r=>!!r),n=[...at.mount.children];if(n.length===t.length&&t.every((r,i)=>n[i]===r))return;if(!n.includes(Se.el)){Me(at.mount,...t);return}for(const r of n)t.includes(r)||r.remove();const a=t.indexOf(Se.el);for(const r of t.slice(0,a))r.nextSibling!==Se.el&&Se.el.before(r);Se.el.after(...t.slice(a+1))}function Pg(e){if(xr.toggleAttribute("data-cal-large",z.large),z.tab==="rings"){ss.remove(),Mr(e),Ig([Co.el,fs(),Se.el,Xn]);return}const t=w.gen,n=window.matchMedia(tn).matches,a=t.chordPads.filter(Boolean).length,r=!n||z.allPads||[e.activePad,e.queuedPad,Z].some(l=>l!==null&&l>=8),i=[];t.chordPads.slice(0,r?bt:8).forEach((l,c)=>{const d=l?jc(l,t):"",u=!!l&&!t.favoriteChords.includes(l.chord),p=O("",{class:"cal-pad","data-pad-index":String(c),"data-cal-id":`pad-${c}`,"data-filled":l?"":void 0,"aria-label":l?`Pad ${c+1}: ${d}`:`Pad ${c+1}: empty, choose a chord`},f=>{if(It){It=!1;return}_f({latch:w.latch,filled:!!l,detail:f.detail})&&Jn(c,Wn(f.timeStamp,performance.timeOrigin))});p.append(k("span",{class:"cal-pad-name"},l?d:"+"),k("span",{class:"cal-pad-meta"},l?Hr(l)||" ":"empty"),k("span",{class:"cal-pad-meta"},u?"not ★":" ")),p.addEventListener("pointerdown",f=>{if(f.button!==0)return;const b=f.pointerType!=="mouse";It=!1,Fe={i:c,id:f.pointerId,x:f.clientX,y:f.clientY,dragging:!1,over:c,timer:null,held:!1,touch:b,played:null};const g=Fe;if(g.timer=window.setTimeout(()=>{g.held=!0,g.timer=null},450),l){const v=Wn(f.timeStamp,performance.timeOrigin);w.latch?(g.played={before:w.held},Jn(c,v)):Er(c,v)}b||cs(c,f.pointerId)}),p.addEventListener("pointermove",f=>{const b=Fe;if(!b||b.id!==f.pointerId)return;const g=Math.hypot(f.clientX-b.x,f.clientY-b.y)>8;if(!b.dragging){if(!g||!t.chordPads[b.i])return;if(b.touch&&!b.held){b.timer&&clearTimeout(b.timer),wn(b),!w.latch&&w.held===b.i&&(L(Jt(w)),Ve()),Fe=null;return}b.played&&(wn(b),b.touch||cs(b.i,b.id)),b.dragging=!0}b.over=Mg(f.clientX,f.clientY)??b.over;for(const v of ae.querySelectorAll("[data-drop]"))v.removeAttribute("data-drop");b.over!==b.i&&ae.querySelector(`[data-pad-index="${b.over}"]`)?.setAttribute("data-drop",b.over>b.i?"after":"before")});const m=f=>{const b=Fe;!b||b.id!==f.pointerId||(Fe=null,b.timer&&clearTimeout(b.timer),(f.type==="pointercancel"||b.held&&b.touch&&!b.dragging)&&wn(b),!w.latch&&l&&w.held===c&&(L(Jt(w)),Ve()),b.dragging?(It=!0,us(b.i,b.over)):b.held&&b.touch&&(It=!0,Z=c,B()))};p.addEventListener("pointerup",m),p.addEventListener("pointercancel",m),p.addEventListener("contextmenu",f=>{f.preventDefault(),Fe?.i===c&&wn(Fe),Z=c,B()}),p.addEventListener("keydown",f=>{if(!f.altKey)return;const b={ArrowLeft:-1,ArrowRight:1,ArrowUp:-4,ArrowDown:4}[f.key];if(!b)return;f.preventDefault();const g=Math.max(0,Math.min(bt-1,c+b));us(c,g),ae.querySelector(`[data-pad-index="${g}"]`)?.focus()});const h=O("⋯",{class:"cal-pad-more","aria-label":`Pad ${c+1} menu`,"aria-expanded":String(Z===c),"data-cal-id":`pad-menu-${c}`},()=>{Z=Z===c?null:c,B()});i.push(k("div",{class:"cal-pad-wrap"},p,h))}),Me(ae,...i),ld(e),Da.hidden=!me,Da.textContent=me?`MIDI keys hold ${Xd(me,"pad",ce)}${me.inversion?` · ${Hr(me)}`:""}${w.gen.chordProgression!=="off"?" · Progression paused":""}`:"";const s=[Co.el,fs(),k("div",{class:"cal-field"},G("Root","root"),Be("pad-mode","Root",[{value:"pad",label:"Pad root"},{value:"follow",label:"Follow root"}],t.chordPadMode,l=>L(q(w,{chordPadMode:l})))),ae,Da,Xn,ss];n&&s.push(O(r?"Fewer pads":`All 16 pads · ${a} filled`,{class:"nc-page-action cal-ghost cal-left","aria-expanded":String(r),"data-cal-id":"all-pads",...W("all-pads")},()=>{z.allPads=!r,B()})),Z!==null&&s.push(Fg(Z)),s.push(zg(e,n)),s.push(k("div",{class:"cal-grid2"},V("inversion","Inversion","inversion",Array.from({length:R(t.chord).intervals.length},(l,c)=>({value:String(c),label:Kc(c)})),String(t.inversion),l=>L(q(w,{inversion:Number(l)}))),V("voice-leading","Voice leading","voice-leading",[{value:"smooth",label:"Smooth"},{value:"fixed",label:"Fixed"}],t.voiceLeading,l=>L(q(w,{voiceLeading:l}))))),Me(at.mount,...s)}function Fg(e){const t=w.gen,n=t.chordPads[e]??null,a=i=>{const s=Yd(t.chordPads,e,i);L({...q(w,{chordPads:s}),held:i||w.held!==e?w.held:null})},r=[{value:"",label:"Empty"},...n&&!t.favoriteChords.includes(n.chord)?[{value:n.chord,label:`${R(n.chord).name} (not starred)`}]:[],...t.favoriteChords.map(i=>({value:i,label:R(i).name})),...!n||t.favoriteChords.includes(t.chord)||n.chord===t.chord?[]:[{value:t.chord,label:`${R(t.chord).name} (the Chord)`}]];return k("div",{class:"cal-browser cal-pad-panel",role:"group","aria-label":`Pad ${e+1}`},k("div",{class:"cal-row-between"},G(`Pad ${e+1}${n?` · ${jc(n,t)}`:""}`),O("Done",{class:"nc-page-action cal-ghost","data-cal-id":"pad-done"},()=>{Z=null,B()})),k("div",{class:"cal-grid2"},V("pad-chord","Chord","pads",n?r:[{value:"",label:"Empty"},{value:`cur:${t.chord}`,label:`${pt(t.note,t.chord)} (the Chord)`},...t.favoriteChords.map(i=>({value:i,label:R(i).name}))],n?.chord??"",i=>{if(!i)return a(null);if(i.startsWith("cur:"))return a({chord:t.chord,root:t.note,inversion:t.inversion});a({chord:i,root:n?.root??t.note,inversion:i===n?.chord?n.inversion:0})}),t.chordPadMode==="pad"?V("pad-root","Root","root",ce.map((i,s)=>({value:String(s),label:i})),String(n?.root??t.note),i=>n&&a({...n,root:Number(i)}),!n):null,V("pad-inversion","Inversion","inversion",Array.from({length:n?R(n.chord).intervals.length:1},(i,s)=>({value:String(s),label:Kc(s)})),String(n?.inversion??0),i=>n&&a({...n,inversion:Number(i)}),!n)),O("Clear pad",{class:"nc-page-action cal-ghost cal-left","data-cal-id":"pad-clear"},()=>{a(null),Z=null,B()}))}const xn=Is.flatMap(e=>Zn.filter(t=>t.group===e).map(t=>t.id));function Ng(e,t){const n=xn.length,a=xn.indexOf(e);return a<0?xn[t>0?0:n-1]:xn[((a+t)%n+n)%n]}function zg(e,t){const n=w.gen,a=Ps(n.chordProgression),r=fe(n.chordProgression,n.note,n.octave,n.progressionBars),i=Ac(w),s=k("div",{class:"cal-prog","data-paused":i?"":void 0}),l=t&&!z.progression,c=k("div",{class:"cal-row-between"},t?O("",{class:"cal-fold","aria-expanded":String(!l),"data-cal-id":"prog-fold",...W("progression")},()=>{z.progression=!z.progression,B()}):G("Progression","progression","cal-progression"),t&&l?k("span",{class:"cal-mono cal-sub cal-small"},a?`${a.short}${i?" · paused":""}`:"off"):O("Off",{class:"nc-page-action cal-ghost","data-cal-id":"prog-off",...W("progression-off")},()=>L(Fa(w,"off"))));if(t&&c.firstChild.append(G("Progression")),t||(c.lastChild.disabled=!a),s.append(c),l)return s;const d=k("select",{class:"nc-select cal-prog-select",id:"cal-progression","data-cal-id":"progression","aria-label":"Progression"});d.append(k("option",{value:"off"},"Off · single chord"));for(const m of Is){const h=k("optgroup",{label:m});for(const f of Zn.filter(b=>b.group===m))h.append(k("option",{value:f.id},`${f.name}   ${Rr(f.level)}`));d.append(h)}d.value=a?a.id:"off",d.addEventListener("change",()=>L(Fa(w,d.value)));const u=k("div",{class:"cal-prog-pick"},k("div",{class:"nc-select cal-prog-face","data-on":a?"":void 0,"aria-hidden":"true"},k("span",{class:"cal-ellipsis"},a?`${a.short} · ${a.name}`:"Off · single chord"),a?k("span",{class:"cal-mono cal-sub cal-small"},Rr(a.level)):null),d),p=[-1,1].map(m=>O(m<0?"◀":"▶",{class:"cal-step-btn","aria-label":m<0?"Previous progression":"Next progression","data-cal-id":`prog-${m}`},()=>L(Fa(w,Ng(n.chordProgression,m)))));if(s.append(k("div",{class:"cal-row"},u,...p)),r&&a){const m=k("div",{class:"cal-strip","aria-label":"Progression chords","data-cal":"strip"});for(const g of r){const v=O("",{class:"cal-step","data-step":String(g.index),"data-cal-id":`step-${g.index}`,"aria-label":`Play from ${g.name}, ${g.numeral}`,...W("progression-step")},()=>L(mr(w),{jump:g.index}));v.append(k("span",{class:"cal-pad-name"},g.name),k("span",{class:"cal-pad-meta"},g.numeral),k("span",{class:"cal-pad-meta"},Or(g.bars))),m.append(v)}const h=gt(r),f=e.step??Math.min($t,r.length-1),b=e.playing&&!i&&e.step!==null?Math.floor((e.beat-j.startBeat)/nt()%h)+1:Math.floor(Ae(r,f))+1;s.append(m,k("div",{class:"cal-row-between cal-mono cal-small"},k("span",{class:"cal-sub"},`in ${ce[n.note]} · ${n.progressionBars>0?`${Or(n.progressionBars)} per chord`:"as written"} · loops`),k("span",{"data-cal":"bar"},`bar ${b} of ${h}`)),k("div",{class:"cal-field"},G("Bars per chord","bars"),Be("bars","Bars per chord",Fs.map(g=>({value:String(g),label:g===0?"as written":Ns(g)})),String(n.progressionBars),g=>L(q(w,{progressionBars:Number(g)}))))),i&&s.append(k("p",{class:"cal-mono cal-sub cal-small","data-cal":"paused"},`paused while Pad ${(w.held??0)+1} holds · click a step to go back`))}return s}function ld(e){sd(e);for(const n of ae.querySelectorAll("[data-pad-index]")){const a=Number(n.dataset.padIndex),r=e.activePad===a,i=e.queuedPad===a&&!r;n.hasAttribute("data-active")!==r&&n.toggleAttribute("data-active",r),n.hasAttribute("data-queued")!==i&&n.toggleAttribute("data-queued",i),n.setAttribute("aria-current",String(r))}const t=Ac(w)&&e.activePad!==null;for(const n of at.mount.querySelectorAll("[data-step]")){const a=!t&&e.step===Number(n.dataset.step);n.setAttribute("aria-current",String(a))}}const cd=ln("rhythm","Rhythm",()=>{const e=w.gen,t=Ke.find(a=>a.id===e.chordStyle)?.label??e.chordStyle,n=e.arp==="off"?"arp off":`arp ${_e.find(a=>a.id===e.arp)?.name??e.arp}${e.arp==="euclidean"?` ${e.arpHits}/${e.arpSteps}`:""}`;return`${t} · ${n} · grid ${zs(e.interval)} · gate ${Math.round(e.gate)}%`}),Cr=sr({id:"strum",label:"Strum",min:0,max:Ms,step:1,value:w.gen.strum,taper:"time",format:e=>e>0?`${Math.round(e)} ms ↓↑`:"off",onInput:e=>L(q(w,{strum:e}))}),Lr=sr({id:"tension",label:"Tension",min:0,max:100,step:1,value:w.gen.tension,format:e=>`${Math.round(e)}%`,onInput:e=>L(q(w,{tension:e}))}),Tr=sr({id:"gate",label:"Gate",min:10,max:100,step:1,value:w.gen.gate,format:e=>`${Math.round(e)}%`,onInput:e=>L(q(w,{gate:e}))});for(const[e,t,n]of[[Cr,"strum",0],[Lr,"tension",0],[Tr,"gate",75]])e.el.setAttribute(Yt,sn(t)),e.el.addEventListener("dblclick",()=>{e.set(n),L(q(w,{[t]:n}))});const dd=k("div",{class:"cal-col"}),ud=k("div",{class:"cal-col"}),pd=k("div",{class:"cal-col"});cd.mount.append(dd,pd,k("hr",{class:"cal-rule"}),ud,k("hr",{class:"cal-rule"}),k("div",{class:"cal-grid2"},Cr.el,Lr.el),Tr.el);const Dg=()=>{let e=7;return()=>(e=e*48271%2147483647,e/2147483647)};function qg(){const e=Xt(w),n=fe(e.chordProgression,e.note,e.octave,e.progressionBars)?.[0],a=R(e.chord),r=n?_t(n.root,n.intervals,n.inversion??Math.min(e.inversion,n.intervals.length-1),e.arpSpread):ft((e.octave+1)*12+e.note,a.id,e.inversion,e.arpSpread),i=cc(e,{beatsPerBar:4,bars:1}).map(({beat:S,events:E})=>({step:S*4,len:Math.max(...E.map(M=>M.lengthBeats))*4,notes:E.map(M=>M.note),velocity:Math.max(...E.map(M=>M.velocity))})),s=e.arp!=="off"?i:Dd(e.chordStyle,r,n?.rootPc??e.note,n?.intervals??a.intervals,e.interval,e.gate,Dg()),l="http://www.w3.org/2000/svg",c=470,d=30,u=14,p=128,m=4,h=document.createElementNS(l,"svg");h.setAttribute("class","cal-roll"),h.setAttribute("viewBox",`0 0 ${c} ${p}`),h.setAttribute("role","img"),h.setAttribute("aria-label",`One bar: ${s.length} hit${s.length===1?"":"s"}`);const f=(S,E,M)=>{const P=document.createElementNS(l,S);for(const[re,ne]of Object.entries(E))P.setAttribute(re,String(ne));M&&(P.textContent=M),h.append(P)},b=[...new Set(s.flatMap(S=>S.notes))].sort((S,E)=>S-E),g=Math.max(b.length,8),v=(p-u)/g,$=m*4,y=(c-d)/$,A=S=>p-u-(b.indexOf(S)+1)*v;for(const S of b)S%12===0&&f("rect",{class:"cal-roll-c",x:d,y:A(S),width:c-d,height:v});for(let S=0;S<=$;S++)f("line",{class:S%4===0?"cal-roll-beat":"cal-roll-line",x1:d+S*y,x2:d+S*y,y1:0,y2:p-u});const C=b.filter(S=>S%12===0);!C.length&&b.length&&C.push(b[0]);for(const S of C)f("text",{class:"cal-roll-label",x:0,y:A(S)+v*.8},ct(S));for(let S=0;S<m;S++)f("text",{class:"cal-roll-label",x:d+S*4*y+2,y:p-2},String(S+1));for(const S of s)for(const E of S.notes)f("rect",{class:"cal-roll-note",x:d+S.step*y+1,y:A(E)+1.5,width:Math.max(3,S.len*y-2),height:Math.max(1,v-3),rx:1.5,"fill-opacity":.25+.75*S.velocity});return h}function Bg(e,t){const n=Ke.findIndex(r=>r.id===e),a=Ke.length;return Ke[((n<0?0:n+t)%a+a)%a].id}function jg(){const e=w.gen;Me(dd,k("div",{class:"cal-row cal-end"},k("div",{class:"cal-grow"},V("style","Style","style",Ke.map(i=>({value:i.id,label:i.label})),e.chordStyle,i=>L(q(w,{chordStyle:i})))),...[-1,1].map(i=>O(i<0?"◀":"▶",{class:"cal-step-btn","aria-label":i<0?"Previous style":"Next style","data-cal-id":`style-${i}`},()=>L(q(w,{chordStyle:Bg(e.chordStyle,i)}))))),k("div",{class:"cal-roll-box","data-arp":e.arp!=="off"?"":void 0},qg())),Cr.set(e.strum),Lr.set(e.tension),Tr.set(e.gate);const t=e.arp!=="off",n=No(e),a=t?new Set(ft((e.octave+1)*12+e.note,e.chord,e.inversion,e.arpSpread).flatMap(i=>Array.from({length:e.arpOctaves},(s,l)=>i+12*l)).filter(i=>i<=127)).size:0,r=(i,s=1)=>Array.from({length:i},(l,c)=>({value:String(c+s),label:String(c+s)}));Me(ud,k("div",{class:"cal-row-between"},G("Arp","arp"),k("span",{class:"cal-row"},O("arp",{class:"cal-toggle","aria-pressed":String(t),"data-cal-id":"arp",...W("arp")},()=>ke(Sc(w))),O("latch",{class:"cal-toggle","aria-pressed":String(w.latch),"data-cal-id":"latch",...W("latch")},()=>L({...w,latch:!w.latch,held:(w.latch,w.held)})))),k("div",{class:"cal-grid2"},V("note-order","Note order","note-order",_e.filter(i=>i.id!=="off"&&!i.legacy).map(i=>({value:i.id,label:i.name})),t?e.arp:w.lastArp,i=>ke({...q(w,{arp:i}),lastArp:i}),!t),V("octaves","Octaves","octaves",[1,2,3,4].map(i=>({value:String(i),label:`${i} oct`})),String(e.arpOctaves),i=>ke(q(w,{arpOctaves:Number(i)})),!t),V("spread","Spread","spread",["compact","wide","wider","maximum"].map(i=>({value:i,label:i[0].toUpperCase()+i.slice(1)})),e.arpSpread,i=>ke(q(w,{arpSpread:i}))),k("div",{class:"cal-field",...W("rate")},G("Rate","rate"),k("span",{class:"cal-mono cal-readout","data-cal":"rate"},`${zs(e.interval)} · ${Math.round(Ir())}`))),e.arp==="euclidean"?k("div",{class:"cal-grid2"},V("hits","Hits","hits",r(n.steps),String(n.hits),i=>ke(q(w,{arpHits:Number(i)}))),V("steps","Steps","steps",r(16),String(n.steps),i=>ke(q(w,{arpSteps:Number(i)}))),V("rotate","Rotate","rotate",r(n.steps,0),String(n.rotate),i=>ke(q(w,{arpRotate:Number(i)}))),k("div",{class:"cal-field",...W("pattern")},G("Pattern","pattern"),k("span",{class:"cal-mono cal-readout"},n.steps<=8?Nr(n).split("").join(" "):Nr(n)))):null,t?k("p",{class:"cal-mono cal-sub cal-small"},`${a} notes in arpeggio`):null,Rg(t)),Me(pd,V("grid","Grid","grid",et.map(i=>({value:String(i.value),label:i.short})),String(et.find(i=>Math.abs(i.value-e.interval)<1e-6)?.value??e.interval),i=>ke(q(w,{interval:Number(i)}))))}function Rg(e){if(!N||!ee)return null;const t=ig(ye,w.targets,N.instance??"");return t==="add-synth"?k("div",{class:"cal-add","data-cal":"arp-hint"},k("p",{class:"cal-small",role:"status"},"Add a Synth to hear the arp."),Xc("arp")):t==="turn-on"&&e?k("p",{class:"cal-small","data-cal":"arp-hint",role:"status"},"Turn on a Synth in Targets to hear the arp."):null}function Ir(){const e=be();return typeof e.bpm=="number"?e.bpm:120}const Pr=ln("targets","Targets",()=>{const e=Object.values(w.targets).filter(t=>t.on).length;return e?`${e} on`:"none on"}),gs=[{value:"chord",label:"Chord"},{value:"root",label:"Root"},{value:"top",label:"Top"}];function Og(){const e=Et(ye,w.targets,N?.instance??""),t=[nd.el];N?ee||t.push(k("p",{class:"cal-sub"},"This Studio has no notes bus yet: update it to play instruments from CALLIOPE.")):t.push(k("p",{class:"cal-sub"},"CALLIOPE plays instruments in TRIKI Studio. Open it there: ",k("a",{href:"/studio/"},"Studio"),"."));for(const n of e.playable)t.push(vs(n));for(const n of e.coming)t.push(vs(n));N&&!e.playable.length&&!e.coming.length&&t.push(k("div",{class:"cal-add","data-cal":"targets-empty"},k("p",{class:"cal-sub cal-small"},"Add a Synth, Bass or Sampler to play it from CALLIOPE."),Bc(ye,N.instance??"")?null:Xc("targets"))),e.none.length&&t.push(k("p",{class:"cal-small","data-cal":"no-notes"},`${Ug(e.none)} take${e.none.length===1?"s":""} no notes.`)),t.push(Vg),Fr(),Me(Pr.mount,...t)}const bs={energy:Lt.find(e=>e.key==="energy")?.label??"Ground Energy",tiltX:Lt.find(e=>e.key==="tiltX")?.label??"Phone Tilt X",tiltY:Lt.find(e=>e.key==="tiltY")?.label??"Phone Tilt Y",shake:Lt.find(e=>e.key==="shake")?.label??"Phone Shake",heading:Lt.find(e=>e.key==="heading")?.label??"Phone Heading"},hd=k("span",{class:"cal-mono cal-small","data-cal":"inputs-from"});function Hg(e){const t=`cal-in-${e}`,n=k("select",{class:"nc-select",id:t,"data-cal-input":e,"aria-label":`${bs[e]} sets`},...(e==="shake"?uc:dc).map(l=>k("option",{value:l.value},l.label)));n.addEventListener("change",()=>{const l=n.value;L({...w,inputs:e==="shake"?{...w.inputs,shake:l}:{...w.inputs,[e]:l}})});const a=k("i",{}),r=k("span",{}),i=k("span",{class:"cal-in-note","data-cal":`input-note-${e}`},k("span",{class:"cal-in-meter","aria-hidden":"true"},a),r);return{row:k("div",{class:"cal-in-row","data-cal":`input-${e}`},k("label",{class:"cal-in-name",for:t},bs[e]),n,i),select:n,note:i,fill:a,text:r}}const md=new Map(["energy","tiltX","tiltY","shake","heading"].map(e=>[e,Hg(e)])),Vg=k("div",{class:"cal-inputs","data-cal":"inputs"},k("div",{class:"cal-row-between"},G("Inputs","inputs"),hd),...[...md.values()].map(e=>e.row));function Fr(){const e=hg();hd.textContent=e?`from ${e}`:N?"add Situation to use them":"in the Studio";for(const[t,n]of md){const a=t==="shake"?w.inputs.shake:w.inputs[t];n.select.value!==a&&document.activeElement!==n.select&&(n.select.value=a);const r=a==="ignore";if(n.row.classList.toggle("cal-in-off",r),n.row.querySelector(".cal-in-name")?.setAttribute(Yt,sn(t==="shake"?`input:shake:${a}`:`input:${t}`)),n.note.hidden=r,!r)if(t==="shake")n.fill.style.width=`${Math.round(Eo*100)}%`,n.text.textContent=uf(a,Ao===null?null:(performance.now()-Ao)/1e3);else{const i=ze[t];n.fill.style.width=i===null?"0%":`${Math.round(hc(t,i)*100)}%`,n.text.textContent=df(t,a,i)}}}let Oa=0;function _g(){Oa||(Oa=window.setTimeout(()=>{Oa=0,Fr()},100))}N?.onSituationSources?.(()=>Fr());_c();function Ug(e){return e.length<2?e[0]??"":`${e.slice(0,-1).join(", ")} and ${e.at(-1)}`}function vs(e){const t=w.targets[e.instance]??{on:!1,role:"chord",octave:0},n=e.pitch?{...t,role:"root"}:t,a=!e.playable,r=n.on&&!a,i=e.instance.replace(/[^a-z0-9]/gi,"-"),s=k("div",{class:"cal-row-between"},k("span",{class:"cal-row cal-target-name"},k("i",{class:"cal-dot","data-cal-dot":e.instance,"aria-hidden":"true"}),k("span",{},e.label),k("span",{class:"cal-mono cal-sub cal-small"},String(e.n).padStart(2,"0"))),O(r?"On":"Off",{class:"cal-onoff",role:"switch","aria-checked":String(r),"aria-label":`Play ${e.name} from CALLIOPE`,"data-cal-id":`on-${i}`,...W("target-on")},()=>{L(na(w,e.instance,{on:!n.on,...e.pitch?{role:"root"}:{}}))}));s.lastChild.disabled=a;const l=k("div",{class:"cal-target-body"},k("div",{class:"cal-field cal-grow"},G("Role","role"),Be(`role-${i}`,`${e.name} role`,e.pitch?gs.map(c=>({...c,disabled:c.value!=="root"})):gs,n.role,c=>L(Qt(w,e.instance,{role:c})),a)),k("div",{class:"cal-oct"},V(`oct-${i}`,"Octave","target-octave",Array.from({length:xc-Tn+1},(c,d)=>({value:String(d+Tn),label:vg(d+Tn)})),String(n.octave),c=>L(Qt(w,e.instance,{octave:Number(c)})),a)));return k("div",{class:"cal-target","data-target":e.instance,"data-on":r?"":void 0,"data-disabled":a?"":void 0},s,l,e.note?k("p",{class:"cal-mono cal-sub cal-small"},e.note):null)}const fd=[ad,at,cd,Pr];Hm(xr,fd.map(e=>e.handle),"adjacent");const ws=St.handle.el.querySelector("[data-nc-index]");ws&&(ws.textContent="01a");function B(){const e=ra();yd(),kr(),Eg(),Pg(e),jg(),Og();for(const n of[...fd,St])n.update();const t=k("p",{class:"cal-mono cal-sub cal-small",role:"status"},Kn);Kn&&Zc.firstChild?.replaceWith(t),To="",gd()}let To="",ys="";function gd(){const e=ra();nd.tick(e),Co.tick(e);const t=JSON.stringify([e.activePad,e.queuedPad,e.step,e.playing&&[e.now.name,e.now.row,Math.floor(e.beat)]]);if(t!==To){To=t,ld(e);const i=at.mount.querySelector('[data-cal="bar"]'),s=w.gen,l=fe(s.chordProgression,s.note,s.octave,s.progressionBars);if(i&&l&&e.playing){const c=gt(l);i.textContent=`bar ${Math.floor(Math.max(0,e.beat-j.startBeat)/nt()%c+1e-9)+1} of ${c}`}}const n=e.playing?e.beat:null;n!==null&&De.length>256&&(De=De.filter(i=>i.end>n-1));const a=n!==null&&De.some(i=>i.start<=n&&i.end>n);for(const i of Pr.mount.querySelectorAll("[data-cal-dot]")){const s=a&&!!w.targets[i.dataset.calDot??""]?.on;i.hasAttribute("data-on")!==s&&i.toggleAttribute("data-on",s)}const r=e.playing?JSON.stringify({now:e.now.name,next:e.next?.name??""}):"";if(r!==ys){ys=r;try{ee?.status?.(r?JSON.parse(r):null)}catch{}}e.playing&&te.prune(e.beat-1)}Uc();N?.onNotesTargets?.(()=>{Uc(),So.clear(),yr();const e=bg();Gc(),B(),e&&Ar()});ee?.onTakeBack?.(e=>{const t=JSON.parse(JSON.stringify(Vf(w)));return queueMicrotask(()=>L(na(w,e,{on:!1}))),t});ee?.onSwitch?.((e,t)=>w.targets[e]?(L(na(w,e,{on:t})),!0):!1);function Gg(){try{const e=window.frameElement;return!e||e.classList.contains("shown")}catch{return!0}}let Io=!1;function Po(){if(gd(),!j.playing){Io=!1;return}Gg()?requestAnimationFrame(Po):window.setTimeout(Po,200)}function bd(){Io||(Io=!0,requestAnimationFrame(Po))}const nn=N?.instance??(en===1?"calliope":`calliope#${en}`),xe=N?eg():null;let Le=!1;function Yg(){if(!N||!xe)return!0;const e=xe.owner();return e===null||e==="studio"||e===nn}function ot(){return be().running&&j.playing&&!Le}function vd(){Le=!1;const e=be();!e.running||j.playing||(j.start(e.beatAt(Math.max(e.startTime??je(),je())),!0),te.reset(le,w.held),bd())}function wd(){Le=!0,j.playing&&j.stop(),te.reset(le,w.held)}function Fo(){if(be().running){ot()?(wd(),xe?.out?.(nn)):vd(),B();return}xe?.claim(nn),Le=!1,xt?.play?.({at:je()}),B()}xe?.member?.(nn,()=>ot());xe?.onAll(()=>{(Le||!j.playing)&&vd(),B()});xt?.onChange(e=>{e.kind==="start"&&(Le=!Yg())});function yd(){if(!N||!xt){Fn.hidden=!0;return}Fn.hidden=!1;const e=be(),t=e.running&&xe?.owner()==="looper",n=ot(),a=O("",{class:"nc-btn cal-own-play","data-cal-id":"own-play","data-on":String(n),"aria-pressed":String(n),...W("cal:play")},()=>Fo());a.append(k("span",{class:n?"cal-stop-mark":"cal-play-mark","aria-hidden":"true"}),n?"Stop":e.running&&(t||Le)?"Play along":"Play");const r=k("span",{class:"cal-mono cal-sub cal-transport-line","data-cal-id":"transport-line"});n?r.textContent=t?"In LUPA's loop":"Playing":e.running?r.textContent=t?"LUPA is looping. Play along, or press a pad, to come in.":"":r.textContent="Play tries chords and patterns.",Fn.replaceChildren(a,r)}let xs="";function Wg(){const e=be(),t=`${ot()}|${Le}|${e.running}|${xe?.owner()??""}`;t!==xs&&(xs=t,yd(),Mr())}window.setInterval(Wg,100);xt&&Wm(xt,j,je,{include:()=>!Le,started:()=>{te.reset(le,w.held),bd()},stopped:()=>{te.reset(le,w.held),B()}});yr();N?.providePreset?.({format:"netcomposer.calliope",version:1,get:()=>Ic(w),set:e=>{const t=Pc(e);t&&L(t)}});Gc();window.setInterval(()=>j.pump(),Jm);B();Sg();window.matchMedia(tn).addEventListener("change",()=>B());window.__calliope={get auditions(){return At.stats.sent},get state(){return w},get keysChord(){return me},driver:j,timeline:te,live:ra,apply:L,holdPad:e=>L(hr(w,e)),rings:{view:Se,setTab:Sr,setLarge:ia},resume:e=>L(mr(w),{jump:e}),setTarget:(e,t)=>L("on"in t?na(w,e,t):Qt(w,e,t)),addSynth:Wc,patch:e=>L(q(w,e)),get targets(){return ye},get hosted(){return!!N},get source(){return ee?.id??null}};
