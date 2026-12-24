const R='<svg viewBox="0 0 10 10" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M0.5 3.5v-3h3M9.5 3.5v-3h-3M0.5 6.5v3h3M9.5 6.5v3h-3"/></svg>',S='<svg viewBox="0 0 10 10" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.2"><path d="M3.5 0.5v3h-3M6.5 0.5v3h3M3.5 9.5v-3h-3M6.5 9.5v-3h3"/></svg>',L=(o,r,e)=>`
.nc-pmax-btn {
  position: absolute;
  top: ${e("control-gap")};
  right: calc(${e("module-gap")} * 2.5);
  display: inline-grid;
  place-items: center;
  margin: 0;
  padding: ${e("hairline")};
  border: 0;
  background: transparent;
  color: ${e("text-sub")};
  cursor: pointer;
}
.nc-pmax-btn:hover { color: ${e("text")}; }
.nc-pmax-btn:focus-visible { outline: ${e("focus-width")} solid ${e("focus-ring")}; outline-offset: ${e("hairline")}; }
.nc-pmax-btn.nc-pmax-inline { position: static; }
.nc-pmax-btn svg { inline-size: calc(${e("control-gap")} * 2.5); block-size: calc(${e("control-gap")} * 2.5); }
.nc-pmax { position: relative; }
.nc-pmax[data-nc-open="false"] > .nc-pmax-btn { display: none; }
/* Phones have no maximize: the column is the whole width there. */
@media (max-width: 768px) { .nc-pmax-btn { display: none; } }
html[data-nc-landscape] .nc-pmax-btn { display: none; }
/* Above the next modules, under the page header and sheets, as EQ's panel. */
.nc-module:has(.nc-pmax[data-nc-max]) { position: relative; z-index: 10; }
.nc-pmax[data-nc-max] {
  position: absolute;
  z-index: 10;
  padding: ${e("module-pad")};
  background: ${e("module-bg-adjacent-1")};
  box-shadow: 0 0 0 ${e("hairline")} ${e("text-sub")};
  box-sizing: border-box;
}
${r?`.nc-pmax[data-nc-max] > ${o} {
  display: grid;
  /* The sound now, Save and the Favs keep a narrow column, the library the rest (Peter, 2026-12-21: "make the preset
     matrix much smaller to give more space for the preset descriptions"). */
  grid-template-columns: minmax(0, clamp(calc(${e("target-min")} * 4.5), 26%, calc(${e("target-min")} * 7))) minmax(0, 1fr);
  grid-auto-flow: dense;
  column-gap: calc(${e("module-pad")} * 2);
  /* No row gap: the library spans the rows the left column's pieces make, and spare ones collapse to nothing. */
  row-gap: 0;
  align-items: start;
}
.nc-pmax[data-nc-max] > ${o} > :not(${r}) { grid-column: 1; margin-bottom: ${e("module-pad")}; }
.nc-pmax[data-nc-max] > ${o} > ${r} { grid-column: 2; grid-row: 1 / span 12; margin-top: 0; }`:""}
.nc-pmax[data-nc-max] .nc-pl-list { max-height: calc(${e("target-min")} * 12); }
/* The Favs as small squares (two rows of five), the name wrapping rather than cut. */
.nc-pmax[data-nc-max] .nc-snap-row { grid-template-columns: repeat(5, minmax(0, ${e("target-min")})); justify-content: start; }
.nc-pmax[data-nc-max] .nc-snap { height: auto; aspect-ratio: 1; }
.nc-pmax[data-nc-max] .nc-pl-now-name { white-space: normal; overflow-wrap: anywhere; }
`;function N(o){const r=o.body??".nc-group-body";let e=!1,t=null,i=null,p=0;const a=document.createElement("button");if(a.type="button",a.className="nc-pmax-btn",a.dataset.testid="presets-max",o.help?.(a),a.addEventListener("click",()=>l(!e)),!document.head.querySelector("style[data-nc-pmax]")){const n=document.createElement("style");n.dataset.ncPmax="",n.textContent=L(r,o.lib,o.v),document.head.append(n)}const u=()=>{a.innerHTML=e?S:R,a.setAttribute("aria-pressed",String(e)),a.setAttribute("aria-label",`${e?"Restore":"Maximize"} ${o.title}`),a.title=e?"Restore (Esc)":"Maximize"},C=()=>{if(!t||!i)return;const n=t.closest(".nc-module");if(!(n instanceof HTMLElement))return;const s=n.parentElement??n,c=Number.parseFloat(getComputedStyle(s).columnGap)||0,m=i.getBoundingClientRect(),b=n.getBoundingClientRect(),w=s.getBoundingClientRect(),y=Math.max(0,w.left)+1,$=Math.min(w.right,innerWidth)-1,v=Math.min(b.width*3+c*2,$-y),B=Math.max(y,Math.min(b.left,$-v)),M=(t.offsetParent??n).getBoundingClientRect();t.style.left=`${Math.round(B-M.left)}px`,t.style.top=`${Math.round(m.top-M.top)}px`,t.style.width=`${Math.round(v)}px`},h=()=>{if(!t||o.mount)return;const n=t.querySelector(":scope > .nc-group-toggle .nc-group-mark");if(!(n instanceof HTMLElement))return;const s=t.getBoundingClientRect(),c=n.getBoundingClientRect(),m=a.getBoundingClientRect();a.style.top=`${Math.round(c.top-s.top+(c.height-m.height)/2)}px`,a.style.right=`${Math.round(s.right-c.left+c.width)}px`},g=new ResizeObserver(()=>h()),d=()=>{if(!t)return;const n=e&&t.dataset.ncOpen!=="false"&&getComputedStyle(a).display!=="none";n&&(!t.hasAttribute("data-nc-max")||!i?.isConnected)?(t.hasAttribute("data-nc-max")||(p=t.offsetHeight),i?.remove(),i=document.createElement("div"),i.className="nc-pmax-ghost",i.setAttribute("aria-hidden","true"),i.style.height=`${p}px`,t.before(i),t.setAttribute("data-nc-max","")):!n&&t.hasAttribute("data-nc-max")&&(t.removeAttribute("data-nc-max"),t.style.left=t.style.top=t.style.width="",i?.remove(),i=null),n?C():e&&(e=!1),u(),h();const s=!!t?.hasAttribute("data-nc-max");s!==x&&(x=s,o.onChange?.(s))};let x=!1;function l(n){e=n,d()}function k(n){n!==t&&(i?.remove(),i=null,t?.removeAttribute("data-nc-max"),t=n),t&&(t.classList.add("nc-pmax"),g.disconnect(),g.observe(t),t.contains(a)||(o.mount?(a.classList.add("nc-pmax-inline"),o.mount(t,a)):t.append(a)),d())}const f=new MutationObserver(()=>{t&&e&&t.dataset.ncOpen==="false"&&l(!1)}),A=()=>t&&f.observe(t,{attributes:!0,attributeFilter:["data-nc-open"]}),E=k,z=n=>{f.disconnect(),E(n),A()};return addEventListener("resize",()=>{e&&d()}),document.addEventListener("keydown",n=>{n.key!=="Escape"||n.defaultPrevented||!e||(n.preventDefault(),l(!1),a.focus())}),u(),{sync:z,set:l,get on(){return e}}}export{N as c};
