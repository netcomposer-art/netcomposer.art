import{m as gl,i as bl,M as vl,w as wl,h as L,D as xl,c as yl,t as $l,r as kl,a as ko,b as El,l as Al,d as Ml,p as Sl,f as Cl,S as Tl,u as Ll,s as yr}from"./sensors-G6N6u5RL.js";const $t=1,Fl=32,Dl=32;function ql(e,t){return{v:$t,kind:"energy",source:e,frames:t.slice(0,Fl)}}function Nl(e,t){return{v:$t,kind:"table",source:e,...t}}function $r(e,t){return{v:$t,kind:"off",source:e,reason:t}}function zl(e,t){return{v:$t,kind:"motion",source:e,frames:t.slice(0,Dl)}}function Bl(e,t,a){return{v:$t,kind:"shake",source:e,at:t,strength:a}}var Pl="nc-ui",Rl={color:{paper:"#F5F5F5",ink:"#242424","ink-label":"#242424",white:"#FFFFFF",ivory:"#FBFBFB",surf:"#EAEAEA",accent:"#003153","accent-wash":"rgba(0,49,83,0.07)","astrid-orange":"#EB512E","petra-blue":"#0A94D6","olive-green":"#8A9230","hacks-grey":"#8C8C8C","lucy-purple":"#9B30FF","calliope-pink":"#FC409F","aria-magma":"#FF2A3D","vane-indigo":"#3A2FB0","layers-slate":"#6282AD","layers-mauve":"#9A7096","layers-clay":"#A87062","layers-sand":"#987B4B","ramp-1":"#B5B5B5","ramp-2":"#9E9E9E","ramp-3":"#878787","ramp-4":"#707070","ramp-5":"#5A5A5A","ramp-6":"#434343","ramp-7":"#2C2C2C","looper-gray":"#3F4448","triki-charcoal":"#2E2E2E","nyx-amber":"#BF8001","paper-bright":"#FCFCFC","accent-pad":"#1A6193","accent-velocity-min":"#477399","strip-3":"#E9E9E9","strip-4":"#E4E4E4","strip-5":"#DFDFDF","strip-6":"#DADADA","strip-7":"#D5D5D5","strip-8":"#D0D0D0","shade-1":"#F3F3F3","shade-2":"#EEEEEE","shade-3":"#E9E9E9","shade-4":"#E4E4E4","shade-5":"#FAFAFA","shade-6":"#EDEDED","shade-7":"#E0E0E0","shade-8":"#D3D3D3","sub-0":"#595959","sub-1":"#575757","sub-2":"#555555","sub-3":"#535353","sub-4":"#515151","div-0":"#DDDDDD","div-1":"#F2F2F2","div-2":"#E5E5E5","div-3":"#D8D8D8","div-4":"#CCCCCC",drawer:"#F1F1F1","mf-1":"#F2F2F2","mf-2":"#EFEFEF","mf-3":"#ECECEC","mf-4":"#E8E8E8","skeleton-hi":"#F0F0F0","map-off":"#9F9F9F",red:"hsl(8 55% 44%)","red-soft":"hsl(8 55% 44% / .5)","red-tension":"#A04A3F",amber:"#9A6B34","amber-stale":"hsl(38 50% 38%)",slate:"#56688C",plum:"#774A84","filter-blue":"#3E6FB0","filter-accent":"#315873","filter-red":"#B8443A","eq-blue-gray":"#B3C2D2","tw-gray-50":"oklch(98.5% 0.002 247.839)","tw-gray-100":"oklch(96.7% 0.003 264.542)","tw-gray-600":"oklch(44.6% 0.03 256.802)","tw-gray-700":"oklch(37.3% 0.034 259.733)","tw-gray-800":"oklch(27.8% 0.033 256.848)","tw-gray-900":"oklch(21% 0.034 264.665)","tw-red-500":"oklch(63.7% 0.237 25.331)","tw-red-600":"oklch(57.7% 0.245 27.325)","tw-red-700":"oklch(50.5% 0.213 27.518)","tw-red-50":"oklch(97.1% 0.013 17.38)","tw-red-300":"oklch(80.8% 0.114 19.571)","tw-red-400":"oklch(70.4% 0.191 22.216)",black:"#000000"}},ca={"surface-page":"#F5F5F5",text:"#242424","text-sub":"#595959","brand-ink":"#2E2E2E",divider:"#DDDDDD","surface-raised":"#EAEAEA",accent:"#003153","accent-tint":"#D8DDE2","accent-soft":"rgba(0,49,83,0.1)","accent-faint":"rgba(0,49,83,0.35)","on-accent":"#F5F5F5",danger:"hsl(8 55% 44%)","danger-soft":"hsl(8 55% 44% / .5)",warning:"#9A6B34","warning-text":"hsl(38 50% 38%)","module-bg-adjacent-1":"#F3F3F3","module-bg-adjacent-2":"#EEEEEE","module-bg-adjacent-3":"#E9E9E9","module-bg-adjacent-4":"#E4E4E4","module-bg-stack-1":"#FAFAFA","module-bg-stack-2":"#EDEDED","module-bg-stack-3":"#E0E0E0","module-bg-stack-4":"#D3D3D3","module-sub-stack-1":"#575757","module-sub-stack-2":"#555555","module-sub-stack-3":"#535353","module-sub-stack-4":"#515151","module-div-stack-1":"#F2F2F2","module-div-stack-2":"#E5E5E5","module-div-stack-3":"#D8D8D8","module-div-stack-4":"#CCCCCC","module-pad":"24px","module-pad-y-desktop":"28px","module-pad-x-desktop":"32px","module-pad-x-slim":"14px","module-slim-column":"120px","stack-card-pad-y":"20px","section-gap":"48px","section-rule-gap":"40px","font-ui":"'Inter', 'Geist', sans-serif","font-readout":"'IBM Plex Mono', monospace","title-size":"24px","title-size-slim":"18px","title-weight":"400","title-tracking":"-.01em","label-size":"11px","label-weight":"500","label-tracking":".14em","readout-size":"12px","readout-size-small":"11px","body-size":"13px","slider-track":"#DDDDDD","slider-progress":"#003153","slider-thumb":"#242424","slider-thumb-size":"11px","focus-ring":"#003153",playhead:"#003153","playhead-width":"2px","playhead-offset":"1px","slot-size":"14px","slot-span":"60px","slot-block":"48px","beat-gap":"8px","row-inset":"8px","marker-width":"4px","slot-radius":"2px","slot-gap":"2px","slot-font-size":"9px","slot-filled-bg":"#EAEAEA","slot-active-bg":"#003153","slot-active-ink":"#F5F5F5","slot-dot":"3px","slot-dot-playing":"5px","sparkle-size":"14px","sparkle-icon-size":"12px","label-on-fill-dark":"#242424","label-on-fill-light":"#FFFFFF","skeleton-highlight":"#F0F0F0","transition-feedback":".15s","motion-fade":".2s","motion-fade-easing":"ease","motion-fade-out":".25s","motion-fade-out-easing":"ease-out","motion-slide":".22s","motion-slide-easing":"ease-out","motion-press-easing":"ease-out","motion-thumb":".15s","motion-thumb-easing":"ease","motion-meter-rise":"0s","motion-meter-fall":".2s","motion-meter-easing":"linear","motion-meter-hold":"1.5s","meter-fill":"#1A6193","meter-peak":"rgba(26,97,147,0.4)","meter-hold-mark":"#003153","meter-clip":"hsl(8 55% 44%)","meter-track":"#DDDDDD","meter-width":"8px","clip-size":"6px","fx-level-bar":"3px","fx-level-height":"20px","fx-level-fold-length":"48px","fx-level-in":"#1A6193","fx-level-out":"#003153","fx-level-hot":"#EB512E","fader-height":"148px","fader-cap-width":"28px","fader-cap-height":"14px","fader-cap":"#242424","fader-cap-line":"#F5F5F5","fader-cap-master":"#003153","strip-bg":"#F3F3F3","strip-alt-bg":"#EEEEEE","strip-shade-1":"#F3F3F3","strip-shade-2":"#EEEEEE","strip-shade-3":"#E9E9E9","strip-shade-4":"#E4E4E4","strip-shade-5":"#DFDFDF","strip-shade-6":"#DADADA","strip-shade-7":"#D5D5D5","strip-shade-8":"#D0D0D0","strip-divider":"#DDDDDD","strip-hacks-text":"#8C8C8C","fader-track":"rgba(36,36,36,0.25)","strip-width":"88px","strip-width-master":"112px","fx-card-width":"232px","strip-fold-width":"40px","eq-graph-height":"168px","eq-graph-height-max":"248px","level-steps-height":"96px","level-steps-height-max":"192px","level-steps-curve":"#003153","level-steps-bar":"rgba(0,49,83,0.14)","level-steps-free":"#56688C","eq-node-size":"8px","eq-graph-bg":"#FCFCFC","eq-curve":"#003153","eq-fill":"#3E6FB0","eq-grid":"#DDDDDD","eq-spectrum":"#56688C","eq-band-1":"#8A9230","eq-band-2":"#EB512E","eq-band-3":"#0A94D6","eq-band-4":"#9B30FF","eq-band-5":"#BF8001","eq-panel-layer":"10","fx-fold-width":"120px","fx-fold-width-slim":"60px","head-margin-compact":"12px","scale-size":"9px","focus-width":"1px","focus-width-strong":"2px","target-min":"44px","target-min-coarse":"44px",hairline:"1px","rule-strong":"2px","trigger-dot":"6px","filter-lowpass":"#3E6FB0","filter-highpass":"#315873","filter-bandpass":"#B8443A","curve-stroke":"1.5","trace-stroke":"1.25","grid-stroke":"1","toast-bg":"#242424","toast-text":"#F5F5F5","toast-action":"#FFFFFF","toast-font-size":"12px","toast-pad-x":"16px","toast-gap":"8px","toast-radius":"2px","toast-offset":"16px","toast-anchor-gap":"8px","toast-target":"44px","move-size":"32px","move-icon":"16px","move-gap":"4px","move-row-gap":"8px","move-label-width":"64px","on-danger":"#F5F5F5","dialog-scrim":"rgba(36,36,36,0.35)","fill-rack":"#E2E2E2","fill-panel":"#FCFCFC","fill-cell":"#E4E4E4","fill-radius":"6px","fill-cell-radius":"3px","fill-gutter":"4px","dialog-width":"320px","dialog-pad":"16px","dialog-gap":"12px","dialog-button-gap":"8px","dialog-radius":"2px","dialog-leading":"1.35","module-gap":"8px","control-gap":"4px","header-gap":"12px","head-margin":"32px","name-width":"48px","slider-pitch":"20px","knob-size":"20px","display-height":"96px","button-tracking":".2em","button-pad-y":"12px","fx-name-weight":"700","label-leading":"1.35","motion-press":".1s","control-weight":"400","tab-size":"12px","tab-pad-y":"6px","tab-mark":"2px","select-pad-end":"18px","select-mark":"8px","select-mark-h":"4px","select-mark-inset":"3px","page-head-layer":"20","page-head-bg":"#FCFCFC","instrument-astrid":"#EB512E","instrument-petra":"#0A94D6","instrument-olive":"#8A9230","instrument-lucy":"#9B30FF","instrument-nyx":"#BF8001","instrument-calliope":"#FC409F","instrument-looper":"#3F4448","slider-ramp-1":"#B5B5B5","slider-ramp-2":"#9E9E9E","slider-ramp-3":"#878787","slider-ramp-4":"#707070","slider-ramp-5":"#5A5A5A","slider-ramp-6":"#434343","slider-ramp-7":"#2C2C2C","instrument-vane":"#3A2FB0","instrument-aria":"#FF2A3D","layer-1":"#6282AD","layer-2":"#9A7096","layer-3":"#A87062","layer-4":"#987B4B","page-title-size":"15px","page-title-tracking":".28em","page-sub-size":"14px","page-sub-gap":"8px","page-action-gap":"24px","page-pad-x":"24px","page-pad-x-md":"48px","page-pad-x-xl":"64px","page-pad-y":"32px","page-pad-y-md":"48px","page-head-gap":"32px","page-head-gap-md":"48px","page-body-gap":"16px","page-body-gap-lg":"48px"},Bt={synth:{"key-white":"#FBFBFB","key-black":"#242424","key-hint-on-dark":"#F5F5F5","key-on":"#1A6193","key-held-base":"#FFFFFF","keybed-height":"64px","curve-label-font":"monospace","curve-label-size":"8px","slim-curve-width":"48px"},meaning:{"area-1":"#F2F2F2","area-2":"#EFEFEF","area-3":"#ECECEC","area-4":"#E8E8E8",intimacy:"#003153",energy:"#9A6B34",tension:"#A04A3F",ambiguity:"#56688C",movement:"#774A84",highlight:"rgba(0,49,83,0.07)"},situation:{"drawer-bg":"#F1F1F1","drawer-width":"600px","map-marker-off":"#9F9F9F","chart-tick-size":"10px","chart-tooltip-size":"11px"},rhythm:{"step-cell-off":"#F5F5F5","step-cell-on":"#1A6193","step-cell-ink":"#F5F5F5","step-cell-accent":"#242424","step-cell-size":"14px","step-gap":"2px",playhead:"#003153","track-mute":"#595959","track-solo":"#003153","velocity-bar":"#003153","velocity-min":"#477399","velocity-max":"#003153","accent-mark":"#F5F5F5","accent-mark-size":"3px","step-mark-size":"9px","step-mark-inset":"2px","bar-accent":"#242424","lane-1":"#242424","lane-2":"#003153","lane-3":"#9A6B34","lane-4":"#595959","sparkle-gap":"6px","morph-max":"40px","morph-min":"24px","morph-readout":"34px","brand-size":"15px","brand-tracking":".28em","brand-weight":"500","brand-sub-size":"14px","brand-sub-gap":"8px"}},Il={"surprise-fill":"#EAEAEA","surprise-ink":"#242424","surprise-on":"#003153","surprise-on-ink":"#F5F5F5","velocity-fill":"#1A6193"},He={"label-min-contrast":4.5,"surprise-saturation":[.85,1],"surprise-lightness":[.5,.6],"surprise-min-hue-gap":60,"surprise-on-lightness":.27,"surprise-on-max-saturation":.75,"velocity-range":[.05,1]},Hl={light:{color:Rl.color,semantic:ca,component:Bt,runtime:Il},dark:{color:{paper:"#1E1D1C",ink:"#E8E7E6","ink-label":"#242424",white:"#FFFFFF",ivory:"#CFCECD",surf:"#4C4B4A",accent:"#77B5E2","accent-wash":"rgba(119,181,226,0.07)","astrid-orange":"#EB512E","petra-blue":"#5AC4F7","olive-green":"#9CA536","hacks-grey":"#8C8C8C","lucy-purple":"#B566FF","calliope-pink":"#FD7CBD","aria-magma":"#FF2A3D","vane-indigo":"#8F86F0","layers-slate":"#87A7D0","layers-mauve":"#BE95BA","layers-clay":"#CC9587","layers-sand":"#BCA072","ramp-1":"#5C5C5C","ramp-2":"#707070","ramp-3":"#868686","ramp-4":"#9C9C9C","ramp-5":"#B3B3B3","ramp-6":"#C9C9C9","ramp-7":"#E0E0E0","looper-gray":"#A9AFB4","triki-charcoal":"#BFBEBD","nyx-amber":"#FEAA02","paper-bright":"#1A1918","accent-pad":"#4B91C3","accent-velocity-min":"#5A8FB5","strip-3":"#343332","strip-4":"#373635","strip-5":"#3A3938","strip-6":"#3D3C3B","strip-7":"#403F3E","strip-8":"#434241","shade-1":"#272625","shade-2":"#302F2E","shade-3":"#393837","shade-4":"#424140","shade-5":"#191817","shade-6":"#262524","shade-7":"#333231","shade-8":"#403F3E","sub-0":"#AFAEAD","sub-1":"#AFAEAD","sub-2":"#939291","sub-3":"#A1A09F","sub-4":"#B1B0AF","div-0":"#4F4E4D","div-1":"#242322","div-2":"#31302F","div-3":"#3E3D3C","div-4":"#4B4A49",drawer:"#222120","mf-1":"#21201F","mf-2":"#242322","mf-3":"#272625","mf-4":"#2B2A29","skeleton-hi":"#292827","map-off":"#6F6E6D",red:"#DD7D6E","red-soft":"rgba(221, 125, 110, 0.5)","red-tension":"#D18075",amber:"#CC985C","amber-stale":"#D3AC69",slate:"#90A0C1",plum:"#BB93C8","filter-blue":"#6E9CD8","filter-accent":"#6597BA","filter-red":"#DC746A","eq-blue-gray":"#B3C2D2","tw-gray-50":"#1B1A19","tw-gray-100":"#232221","tw-gray-600":"#A6A5A4","tw-gray-700":"#BFBEBD","tw-gray-800":"#D5D4D3","tw-gray-900":"#E8E7E6","tw-red-500":"#ED645A","tw-red-600":"#EB7870","tw-red-700":"#EA8C86","tw-red-50":"#351E1D","tw-red-300":"#853832","tw-red-400":"#CC3D33",black:"#000000"},semantic:{"surface-page":"#1E1D1C",text:"#E8E7E6","text-sub":"#AFAEAD","brand-ink":"#BFBEBD",divider:"#4F4E4D","surface-raised":"#4C4B4A",accent:"#77B5E2","accent-tint":"#292F34","accent-soft":"rgba(119,181,226,0.1)","accent-faint":"rgba(119,181,226,0.35)","on-accent":"#1E1D1C",danger:"#DD7D6E","danger-soft":"rgba(221, 125, 110, 0.5)",warning:"#CC985C","warning-text":"#D3AC69","module-bg-adjacent-1":"#272625","module-bg-adjacent-2":"#302F2E","module-bg-adjacent-3":"#393837","module-bg-adjacent-4":"#424140","module-bg-stack-1":"#191817","module-bg-stack-2":"#262524","module-bg-stack-3":"#333231","module-bg-stack-4":"#403F3E","module-sub-stack-1":"#AFAEAD","module-sub-stack-2":"#939291","module-sub-stack-3":"#A1A09F","module-sub-stack-4":"#B1B0AF","module-div-stack-1":"#242322","module-div-stack-2":"#31302F","module-div-stack-3":"#3E3D3C","module-div-stack-4":"#4B4A49","module-pad":"24px","module-pad-y-desktop":"28px","module-pad-x-desktop":"32px","module-pad-x-slim":"14px","module-slim-column":"120px","stack-card-pad-y":"20px","section-gap":"48px","section-rule-gap":"40px","font-ui":"'Inter', 'Geist', sans-serif","font-readout":"'IBM Plex Mono', monospace","title-size":"24px","title-size-slim":"18px","title-weight":"400","title-tracking":"-.01em","label-size":"11px","label-weight":"500","label-tracking":".14em","readout-size":"12px","readout-size-small":"11px","body-size":"13px","slider-track":"#4F4E4D","slider-progress":"#77B5E2","slider-thumb":"#E8E7E6","slider-thumb-size":"11px","focus-ring":"#77B5E2",playhead:"#77B5E2","playhead-width":"2px","playhead-offset":"1px","slot-size":"14px","slot-span":"60px","slot-block":"48px","beat-gap":"8px","row-inset":"8px","marker-width":"4px","slot-radius":"2px","slot-gap":"2px","slot-font-size":"9px","slot-filled-bg":"#4C4B4A","slot-active-bg":"#77B5E2","slot-active-ink":"#1E1D1C","slot-dot":"3px","slot-dot-playing":"5px","sparkle-size":"14px","sparkle-icon-size":"12px","label-on-fill-dark":"#242424","label-on-fill-light":"#FFFFFF","skeleton-highlight":"#292827","transition-feedback":".15s","motion-fade":".2s","motion-fade-easing":"ease","motion-fade-out":".25s","motion-fade-out-easing":"ease-out","motion-slide":".22s","motion-slide-easing":"ease-out","motion-press-easing":"ease-out","motion-thumb":".15s","motion-thumb-easing":"ease","motion-meter-rise":"0s","motion-meter-fall":".2s","motion-meter-easing":"linear","motion-meter-hold":"1.5s","meter-fill":"#77B5E2","meter-peak":"rgba(75,145,195,0.4)","meter-hold-mark":"#77B5E2","meter-clip":"#DD7D6E","meter-track":"#4F4E4D","meter-width":"8px","clip-size":"6px","fx-level-bar":"3px","fx-level-height":"20px","fx-level-fold-length":"48px","fx-level-in":"#4B91C3","fx-level-out":"#77B5E2","fx-level-hot":"#EB512E","fader-height":"148px","fader-cap-width":"28px","fader-cap-height":"14px","fader-cap":"#E8E7E6","fader-cap-line":"#1E1D1C","fader-cap-master":"#77B5E2","strip-bg":"#272625","strip-alt-bg":"#302F2E","strip-shade-1":"#272625","strip-shade-2":"#302F2E","strip-shade-3":"#343332","strip-shade-4":"#373635","strip-shade-5":"#3A3938","strip-shade-6":"#3D3C3B","strip-shade-7":"#403F3E","strip-shade-8":"#434241","strip-divider":"#4F4E4D","strip-hacks-text":"#8C8C8C","fader-track":"rgba(232,231,230,0.25)","strip-width":"88px","strip-width-master":"112px","fx-card-width":"232px","strip-fold-width":"40px","eq-graph-height":"168px","eq-graph-height-max":"248px","level-steps-height":"96px","level-steps-height-max":"192px","level-steps-curve":"#77B5E2","level-steps-bar":"rgba(119,181,226,0.14)","level-steps-free":"#90A0C1","eq-node-size":"8px","eq-graph-bg":"#1A1918","eq-curve":"#B3C2D2","eq-fill":"#B3C2D2","eq-grid":"#4F4E4D","eq-spectrum":"#90A0C1","eq-band-1":"#9CA536","eq-band-2":"#EB512E","eq-band-3":"#5AC4F7","eq-band-4":"#B566FF","eq-band-5":"#FEAA02","eq-panel-layer":"10","fx-fold-width":"120px","fx-fold-width-slim":"60px","head-margin-compact":"12px","scale-size":"9px","focus-width":"1px","focus-width-strong":"2px","target-min":"44px","target-min-coarse":"44px",hairline:"1px","rule-strong":"2px","trigger-dot":"6px","filter-lowpass":"#6E9CD8","filter-highpass":"#6597BA","filter-bandpass":"#DC746A","curve-stroke":"1.5","trace-stroke":"1.25","grid-stroke":"1","toast-bg":"#403F3E","toast-text":"#E8E7E6","toast-action":"#FFFFFF","toast-font-size":"12px","toast-pad-x":"16px","toast-gap":"8px","toast-radius":"2px","toast-offset":"16px","toast-anchor-gap":"8px","toast-target":"44px","move-size":"32px","move-icon":"16px","move-gap":"4px","move-row-gap":"8px","move-label-width":"64px","on-danger":"#1E1D1C","dialog-scrim":"rgba(0,0,0,0.55)","fill-rack":"#141312","fill-panel":"#2C2B2A","fill-cell":"#383736","fill-radius":"6px","fill-cell-radius":"3px","fill-gutter":"4px","dialog-width":"320px","dialog-pad":"16px","dialog-gap":"12px","dialog-button-gap":"8px","dialog-radius":"2px","dialog-leading":"1.35","module-gap":"8px","control-gap":"4px","header-gap":"12px","head-margin":"32px","name-width":"48px","slider-pitch":"20px","knob-size":"20px","display-height":"96px","button-tracking":".2em","button-pad-y":"12px","fx-name-weight":"700","label-leading":"1.35","motion-press":".1s","control-weight":"400","tab-size":"12px","tab-pad-y":"6px","tab-mark":"2px","select-pad-end":"18px","select-mark":"8px","select-mark-h":"4px","select-mark-inset":"3px","page-head-layer":"20","page-head-bg":"#1A1918","instrument-astrid":"#EB512E","instrument-petra":"#5AC4F7","instrument-olive":"#9CA536","instrument-lucy":"#B566FF","instrument-nyx":"#FEAA02","instrument-calliope":"#FD7CBD","instrument-looper":"#A9AFB4","slider-ramp-1":"#5C5C5C","slider-ramp-2":"#707070","slider-ramp-3":"#868686","slider-ramp-4":"#9C9C9C","slider-ramp-5":"#B3B3B3","slider-ramp-6":"#C9C9C9","slider-ramp-7":"#E0E0E0","instrument-vane":"#8F86F0","instrument-aria":"#FF2A3D","layer-1":"#87A7D0","layer-2":"#BE95BA","layer-3":"#CC9587","layer-4":"#BCA072","page-title-size":"15px","page-title-tracking":".28em","page-sub-size":"14px","page-sub-gap":"8px","page-action-gap":"24px","page-pad-x":"24px","page-pad-x-md":"48px","page-pad-x-xl":"64px","page-pad-y":"32px","page-pad-y-md":"48px","page-head-gap":"32px","page-head-gap-md":"48px","page-body-gap":"16px","page-body-gap-lg":"48px"},component:{synth:{"key-white":"#CFCECD","key-black":"#0F0E0D","key-hint-on-dark":"#E8E7E6","key-on":"#4B91C3","key-held-base":"#FFFFFF","keybed-height":"64px","curve-label-font":"monospace","curve-label-size":"8px","slim-curve-width":"48px"},meaning:{"area-1":"#21201F","area-2":"#242322","area-3":"#272625","area-4":"#2B2A29",intimacy:"#77B5E2",energy:"#CC985C",tension:"#D18075",ambiguity:"#90A0C1",movement:"#BB93C8",highlight:"rgba(119,181,226,0.07)"},situation:{"drawer-bg":"#222120","drawer-width":"600px","map-marker-off":"#6F6E6D","chart-tick-size":"10px","chart-tooltip-size":"11px"},rhythm:{"step-cell-off":"#1E1D1C","step-cell-on":"#4B91C3","step-cell-ink":"#1E1D1C","step-cell-accent":"#E8E7E6","step-cell-size":"14px","step-gap":"2px",playhead:"#77B5E2","track-mute":"#AFAEAD","track-solo":"#77B5E2","velocity-bar":"#77B5E2","velocity-min":"#5A8FB5","velocity-max":"#77B5E2","accent-mark":"#1E1D1C","accent-mark-size":"3px","step-mark-size":"9px","step-mark-inset":"2px","bar-accent":"#E8E7E6","lane-1":"#E8E7E6","lane-2":"#77B5E2","lane-3":"#CC985C","lane-4":"#AFAEAD","sparkle-gap":"6px","morph-max":"40px","morph-min":"24px","morph-readout":"34px","brand-size":"15px","brand-tracking":".28em","brand-weight":"500","brand-sub-size":"14px","brand-sub-gap":"8px"}},runtime:{"surprise-fill":"#4C4B4A","surprise-ink":"#E8E7E6","surprise-on":"#77B5E2","surprise-on-ink":"#1E1D1C","velocity-fill":"#4B91C3"}}},Eo=[{id:"prussian",name:"Prussian",about:"True greys and Prussian blue.",default:!0,swatch:{light:{paper:"#F5F5F5",surf:"#EAEAEA",accent:"#003153"},dark:{paper:"#1E1D1C",surf:"#4C4B4A",accent:"#77B5E2"}}},{id:"graphite",name:"Graphite",about:"Pure mono: only the instruments carry colour.",swatch:{light:{paper:"#F5F5F5",surf:"#EAEAEA",accent:"#2E2E2E"},dark:{paper:"#1D1D1D",surf:"#4B4B4B",accent:"#D9D9D9"}}},{id:"oxide",name:"Oxide",about:"Warm stone grey with a tape-oxide brown accent.",swatch:{light:{paper:"#F7F5F3",surf:"#ECE9E7",accent:"#5E3420"},dark:{paper:"#211C18",surf:"#504A45",accent:"#C9997A"}}},{id:"steel",name:"Steel",about:"Cool charcoal with a steel-blue accent.",swatch:{light:{paper:"#F3F5F8",surf:"#E8EAED",accent:"#2F5878"},dark:{paper:"#181E24",surf:"#454C54",accent:"#8FB4D6"}}},{id:"verdigris",name:"Verdigris",about:"Cool blue-grey like weathered copper, with a deep teal accent.",swatch:{light:{paper:"#F2F6F7",surf:"#E6EBEC",accent:"#0C4C56"},dark:{paper:"#161F21",surf:"#434E4F",accent:"#60B0BE"}}}],dt=e=>`--${Pl}-${e}`,kr="data-nc-theme",Ao="nc-ui-theme-change",Ol="(prefers-color-scheme: dark)",Er=e=>e?.documentElement??null,Ar=e=>e?.defaultView?.matchMedia?.(Ol)??null,jl=e=>e==="light"||e==="dark"?e:"system";function _l(e=globalThis.document){return jl(Er(e)?.getAttribute(kr))}function Sn(e=globalThis.document){let t=_l(e);return t!=="system"?t:Ar(e)?.matches?"dark":"light"}var Mo="data-nc-skin";(Eo.find(e=>e.default)??Eo[0])?.id;function Mr(e,t=globalThis.document){let a=Er(t);if(!a)return()=>{};let o=()=>`${Sn(t)} ${a.getAttribute(Mo)??""}`,r=o(),i=()=>{let u=o();u!==r&&(r=u,e(Sn(t)))},l=t.defaultView?.MutationObserver,s=l?new l(i):null;s?.observe(a,{attributes:!0,attributeFilter:[kr,Mo]});let d=Ar(t);return d?.addEventListener?.("change",i),t.addEventListener(Ao,i),()=>{s?.disconnect(),d?.removeEventListener?.("change",i),t.removeEventListener(Ao,i)}}var Cn=ca["label-on-fill-dark"],So=ca["label-on-fill-light"],Ul=He["label-min-contrast"],Vl=/^#[0-9a-f]{6}$/i,Gl=e=>typeof e=="string"&&Vl.test(e),Ft=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,"0");function Co(e,t,a){e=(e%360+360)%360,t=Math.max(0,Math.min(1,t)),a=Math.max(0,Math.min(1,a));let o=t*Math.min(a,1-a),r=i=>{let l=(i+e/30)%12;return a-o*Math.max(-1,Math.min(l-3,9-l,1))};return`#${Ft(r(0)*255)}${Ft(r(8)*255)}${Ft(r(4)*255)}`}function Sr(e){let[t,a,o]=[1,3,5].map(u=>parseInt(e.slice(u,u+2),16)/255),r=Math.max(t,a,o),i=Math.min(t,a,o),l=(r+i)/2,s=r-i;if(!s)return{h:0,s:0,l};let d=s/(1-Math.abs(2*l-1));return{h:((r===t?60*((a-o)/s%6):r===a?60*((o-t)/s+2):60*((t-a)/s+4))+360)%360,s:d,l}}function To(e){let[t,a,o]=[1,3,5].map(r=>{let i=parseInt(e.slice(r,r+2),16)/255;return i<=.03928?i/12.92:((i+.055)/1.055)**2.4});return .2126*t+.7152*a+.0722*o}function Tn(e,t){let[a,o]=[To(e),To(t)].sort((r,i)=>i-r);return(a+.05)/(o+.05)}var Pt=e=>Tn(e,Cn)>=Tn(e,So)?Cn:So;function Cr(e,t,a,o=Ul){let r=Co(e,t,a),i=Pt(r)===Cn?1:-1;for(let l=0;l<40&&Tn(r,Pt(r))<o;l++)a+=i*.01,r=Co(e,t,a);return r}function Yl(e){let{h:t,s:a}=Sr(e),o=Cr(t,Math.min(a,He["surprise-on-max-saturation"]),He["surprise-on-lightness"]);return{fill:e,ink:Pt(e),on:o,onInk:Pt(o)}}var Wl=(e,t)=>{let a=Math.abs(e-t)%360;return Math.min(a,360-a)};function Xl(e,t=Math.random){let[a,o]=He["surprise-saturation"],[r,i]=He["surprise-lightness"],l=He["surprise-min-hue-gap"],s=Gl(e)?Sr(e).h:null,d=t()*360;return s!==null&&Wl(d,s)<l&&(d=(s+l+t()*(360-2*l))%360),Cr(d,a+t()*(o-a),r+t()*(i-r))}function Kl(e){if(!e)return null;let t=Yl(e);return{[dt("surprise-fill")]:t.fill,[dt("surprise-ink")]:t.ink,[dt("surprise-on")]:t.on,[dt("surprise-on-ink")]:t.onInk}}var Ql=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,Zl=e=>e<=.0031308?12.92*e:1.055*e**(1/2.4)-.055;function Lo(e){let[t,a,o]=[1,3,5].map(s=>Ql(parseInt(e.slice(s,s+2),16)/255)),r=Math.cbrt(.4122214708*t+.5363325363*a+.0514459929*o),i=Math.cbrt(.2119034982*t+.6806995451*a+.1073969566*o),l=Math.cbrt(.0883024619*t+.2817188376*a+.6299787005*o);return[.2104542553*r+.793617785*i-.0040720468*l,1.9779984951*r-2.428592205*i+.4505937099*l,.0259040371*r+.7827717662*i-.808675766*l]}function Jl([e,t,a]){let o=(e+.3963377774*t+.2158037573*a)**3,r=(e-.1055613458*t-.0638541728*a)**3,i=(e-.0894841775*t-1.291485548*a)**3;return`#${[4.0767416621*o-3.3077115913*r+.2309699292*i,-1.2684380046*o+2.6097574011*r-.3413193965*i,-.0041960863*o-.7034186147*r+1.707614701*i].map(l=>Ft(Zl(Math.max(0,Math.min(1,l)))*255)).join("")}`.toUpperCase()}var es=He["velocity-range"],Tr={min:Bt.rhythm["velocity-min"],max:Bt.rhythm["velocity-max"]},Fo=Object.fromEntries(Object.entries(Hl).map(([e,t])=>[e,{min:t.component.rhythm["velocity-min"],max:t.component.rhythm["velocity-max"],ink:t.component.rhythm["step-cell-ink"]}]));function ts(e,t=Tr){let[a,o]=es,r=Number.isFinite(e)?Math.max(a,Math.min(o,e)):a,i=(r-a)/(o-a),l=t.ink??Bt.rhythm["step-cell-ink"];if(i<=0)return{velocity:r,t:0,fill:t.min.toUpperCase(),ink:l};if(i>=1)return{velocity:r,t:1,fill:t.max.toUpperCase(),ink:l};let s=Lo(t.min),d=Lo(t.max);return{velocity:r,t:i,fill:Jl(s.map((u,c)=>u+(d[c]-u)*i)),ink:l}}function Do(e,t=Tr){return{[dt("velocity-fill")]:ts(e,t).fill}}var ns={renames:[{old:"--nc-ui-key-white",new:"--nc-synth-key-white",js_old:"semantic['key-white']",js_new:"component.synth['key-white']"},{old:"--nc-ui-key-black",new:"--nc-synth-key-black",js_old:"semantic['key-black']",js_new:"component.synth['key-black']"},{old:"--nc-ui-key-hint-on-dark",new:"--nc-synth-key-hint-on-dark",js_old:"semantic['key-hint-on-dark']",js_new:"component.synth['key-hint-on-dark']"},{old:"--nc-ui-key-held-base",new:"--nc-synth-key-held-base",js_old:"semantic['key-held-base']",js_new:"component.synth['key-held-base']"},{old:"--nc-ui-keybed-height",new:"--nc-synth-keybed-height",js_old:"semantic['keybed-height']",js_new:"component.synth['keybed-height']"},{old:"--nc-ui-font-curve-label",new:"--nc-synth-curve-label-font",js_old:"semantic['font-curve-label']",js_new:"component.synth['curve-label-font']"},{old:"--nc-ui-curve-label-size",new:"--nc-synth-curve-label-size",js_old:"semantic['curve-label-size']",js_new:"component.synth['curve-label-size']"},{old:"--nc-ui-slim-curve-width",new:"--nc-synth-slim-curve-width",js_old:"semantic['slim-curve-width']",js_new:"component.synth['slim-curve-width']"},{old:"--nc-ui-meaning-area-1",new:"--nc-meaning-area-1",js_old:"semantic['meaning-area-1']",js_new:"component.meaning['area-1']"},{old:"--nc-ui-meaning-area-2",new:"--nc-meaning-area-2",js_old:"semantic['meaning-area-2']",js_new:"component.meaning['area-2']"},{old:"--nc-ui-meaning-area-3",new:"--nc-meaning-area-3",js_old:"semantic['meaning-area-3']",js_new:"component.meaning['area-3']"},{old:"--nc-ui-meaning-area-4",new:"--nc-meaning-area-4",js_old:"semantic['meaning-area-4']",js_new:"component.meaning['area-4']"},{old:"--nc-ui-meaning-intimacy",new:"--nc-meaning-intimacy",js_old:"semantic['meaning-intimacy']",js_new:"component.meaning['intimacy']"},{old:"--nc-ui-meaning-energy",new:"--nc-meaning-energy",js_old:"semantic['meaning-energy']",js_new:"component.meaning['energy']"},{old:"--nc-ui-meaning-tension",new:"--nc-meaning-tension",js_old:"semantic['meaning-tension']",js_new:"component.meaning['tension']"},{old:"--nc-ui-meaning-ambiguity",new:"--nc-meaning-ambiguity",js_old:"semantic['meaning-ambiguity']",js_new:"component.meaning['ambiguity']"},{old:"--nc-ui-meaning-movement",new:"--nc-meaning-movement",js_old:"semantic['meaning-movement']",js_new:"component.meaning['movement']"},{old:"--nc-ui-meaning-highlight",new:"--nc-meaning-highlight",js_old:"semantic['meaning-highlight']",js_new:"component.meaning['highlight']"},{old:"--nc-ui-drawer-bg",new:"--nc-situation-drawer-bg",js_old:"semantic['drawer-bg']",js_new:"component.situation['drawer-bg']"},{old:"--nc-ui-drawer-width",new:"--nc-situation-drawer-width",js_old:"semantic['drawer-width']",js_new:"component.situation['drawer-width']"},{old:"--nc-ui-map-marker-off",new:"--nc-situation-map-marker-off",js_old:"semantic['map-marker-off']",js_new:"component.situation['map-marker-off']"},{old:"--nc-ui-chart-tick-size",new:"--nc-situation-chart-tick-size",js_old:"semantic['chart-tick-size']",js_new:"component.situation['chart-tick-size']"},{old:"--nc-ui-chart-tooltip-size",new:"--nc-situation-chart-tooltip-size",js_old:"semantic['chart-tooltip-size']",js_new:"component.situation['chart-tooltip-size']"}]},as={"surface-page":"color",text:"color","text-sub":"color",divider:"color","surface-raised":"color",accent:"color","on-accent":"color",danger:"color","module-bg-adjacent-1":"color","module-bg-adjacent-2":"color","module-bg-adjacent-3":"color","module-bg-adjacent-4":"color","module-bg-stack-1":"color","module-bg-stack-2":"color","module-bg-stack-3":"color","module-bg-stack-4":"color","module-sub-stack-1":"color","module-sub-stack-2":"color","module-sub-stack-3":"color","module-sub-stack-4":"color","module-div-stack-1":"color","module-div-stack-2":"color","module-div-stack-3":"color","module-div-stack-4":"color","module-pad":"length","module-pad-y-desktop":"length","module-pad-x-desktop":"length","module-pad-x-slim":"length","module-slim-column":"length","target-min":"length","target-min-coarse":"length","stack-card-pad-y":"length","font-ui":"family","font-readout":"family","title-size":"length","title-size-slim":"length","title-weight":"other","title-tracking":"other","label-size":"length","label-weight":"other","label-tracking":"other","readout-size":"length","readout-size-small":"length","body-size":"length","slot-font-size":"length","slider-track":"color","slider-progress":"color","slider-thumb":"color","slider-thumb-size":"length","focus-ring":"color","focus-width":"length","focus-width-strong":"length",playhead:"color","playhead-width":"length","playhead-offset":"length",hairline:"length","rule-strong":"length","slot-size":"length","slot-span":"length","slot-block":"length","accent-tint":"color","accent-soft":"color","accent-faint":"color","beat-gap":"length","row-inset":"length","marker-width":"length","slot-radius":"length","slot-gap":"length","slot-filled-bg":"color","slot-active-bg":"color","slot-active-ink":"color","sparkle-size":"length","sparkle-icon-size":"length","label-on-fill-dark":"color","label-on-fill-light":"color","curve-stroke":"length","trace-stroke":"length","grid-stroke":"length","transition-feedback":"duration","motion-fade":"duration","motion-fade-out":"duration","motion-slide":"duration","motion-fade-easing":"other","motion-fade-out-easing":"other","motion-slide-easing":"other","motion-press-easing":"other","motion-thumb":"duration","motion-thumb-easing":"other","motion-meter-rise":"duration","motion-meter-fall":"duration","motion-meter-easing":"other","motion-meter-hold":"duration","meter-fill":"color","meter-peak":"color","meter-hold-mark":"color","meter-clip":"color","meter-track":"color","meter-width":"length","clip-size":"length","fx-level-bar":"length","fx-level-height":"length","fx-level-fold-length":"length","fx-level-in":"color","fx-level-out":"color","fx-level-hot":"color","fader-height":"length","fader-cap-width":"length","fader-cap-height":"length","fader-cap":"color","fader-cap-line":"color","fader-track":"color","strip-width":"length","strip-width-master":"length","scale-size":"length","fx-card-width":"length","fx-fold-width":"length","fx-fold-width-slim":"length","eq-graph-height":"length","eq-graph-height-max":"length","level-steps-height":"length","level-steps-height-max":"length","level-steps-curve":"color","level-steps-bar":"color","level-steps-free":"color","eq-node-size":"length","eq-graph-bg":"color","eq-curve":"color","eq-fill":"color","eq-grid":"color","eq-spectrum":"color","eq-band-1":"color","eq-band-2":"color","eq-band-3":"color","eq-band-4":"color","eq-band-5":"color","eq-panel-layer":"other","strip-fold-width":"length","head-margin-compact":"length","motion-press":"duration","control-weight":"other","tab-size":"length","tab-pad-y":"length","tab-mark":"length","select-pad-end":"length","select-mark":"length","select-mark-h":"length","select-mark-inset":"length","page-head-layer":"other","page-head-bg":"color","instrument-astrid":"color","instrument-petra":"color","instrument-olive":"color","instrument-lucy":"color","instrument-nyx":"color","instrument-calliope":"color","fader-cap-master":"color","strip-hacks-text":"color","strip-alt-bg":"color","strip-shade-1":"color","strip-shade-2":"color","strip-shade-3":"color","strip-shade-4":"color","strip-shade-5":"color","strip-shade-6":"color","strip-shade-7":"color","strip-shade-8":"color","strip-bg":"color","strip-divider":"color","page-title-size":"length","page-title-tracking":"other","page-sub-size":"length","page-sub-gap":"length","page-action-gap":"length","page-pad-x":"length","page-pad-x-md":"length","page-pad-x-xl":"length","page-pad-y":"length","page-pad-y-md":"length","page-head-gap":"length","page-head-gap-md":"length","page-body-gap":"length","page-body-gap-lg":"length","filter-lowpass":"color","filter-highpass":"color","filter-bandpass":"color","toast-bg":"color","toast-text":"color","toast-action":"color","toast-font-size":"length","toast-pad-x":"length","toast-gap":"length","toast-radius":"length","toast-offset":"length","toast-anchor-gap":"length","toast-target":"length","move-size":"length","move-icon":"length","move-gap":"length","move-row-gap":"length","move-label-width":"length","on-danger":"color","dialog-scrim":"color","fill-rack":"color","fill-panel":"color","fill-cell":"color","fill-radius":"length","fill-cell-radius":"length","fill-gutter":"length","dialog-width":"length","dialog-pad":"length","dialog-gap":"length","dialog-button-gap":"length","dialog-radius":"length","dialog-leading":"other","module-gap":"length","control-gap":"length","header-gap":"length","head-margin":"length","name-width":"length","slider-pitch":"length","knob-size":"length","display-height":"length","button-tracking":"other","button-pad-y":"length","fx-name-weight":"other","label-leading":"other"},os={"step-cell-off":"color","step-cell-on":"color","step-cell-ink":"color","step-cell-accent":"color","step-cell-size":"length","step-gap":"length",playhead:"color","track-mute":"color","track-solo":"color","velocity-bar":"color","velocity-min":"color","velocity-max":"color","accent-mark":"color","accent-mark-size":"length","step-mark-size":"length","step-mark-inset":"length","bar-accent":"color","lane-1":"color","lane-2":"color","lane-3":"color","lane-4":"color","sparkle-gap":"length","morph-max":"length","morph-min":"length","morph-readout":"length","brand-size":"length","brand-tracking":"other","brand-weight":"other","brand-sub-size":"length","brand-sub-gap":"length"},rs={"surprise-fill":"color","surprise-ink":"color","surprise-on":"color","surprise-on-ink":"color","velocity-fill":"color"},Xt={};for(let[e,t]of Object.entries(as))Xt[e]={prop:`--nc-ui-${e}`,kind:t,tier:"semantic"};for(let[e,t]of Object.entries(rs))Xt[e]={prop:`--nc-ui-${e}`,kind:t,tier:"runtime"};for(let[e,t]of Object.entries(os))Xt[`rhythm.${e}`]={prop:`--nc-rhythm-${e}`,kind:t,tier:"rhythm"};new Map(ns.renames.map(e=>[e.old,e.new]));function Lr(e){let t=Xt[e];if(!t)throw new Error(`Unknown token "${e}". Add it to src/alias.js.`);return t}function te(e){return Lr(e).prop}function n(e){return`var(${te(e)})`}function is(e,t){if(!(e instanceof Element))return 0;let a=Number.parseFloat(getComputedStyle(e).getPropertyValue(te(t)));return Number.isFinite(a)?a:0}function ae(e,t){let a=Lr(t),o=e.ownerDocument??document,r=o.createElement("span");r.dataset.ncLive=t,r.style.position="absolute",r.style.pointerEvents="none";let i=`var(${a.prop})`;a.kind==="family"?r.style.fontFamily=i:a.kind==="length"||a.kind==="other"||a.kind==="duration"?r.style.paddingLeft=i:r.style.color=i,(e instanceof Element?e:o.documentElement).append(r);let l=(o.defaultView??window).getComputedStyle(r),s=a.kind==="family"?l.fontFamily:a.kind==="color"?l.color:l.paddingLeft;return r.remove(),s}function Fr(e){return e==="hp"?"filter-highpass":e==="bp"?"filter-bandpass":"filter-lowpass"}function ls(e){let t=e.ownerDocument??document,a=t.createElement("span");a.style.fontFamily=n("font-ui"),a.style.fontSize=n("label-size"),a.style.fontWeight=n("label-weight"),(e instanceof Element?e:t.documentElement).append(a);let o=(t.defaultView??window).getComputedStyle(a).font;return a.remove(),o}var ss="[data-modulated], [data-modulated] *";function cn(e){let t=`${e}.nc-group[data-nc-collapse="phone"]`;return`  ${t} { display: flex; }
  ${t} > .nc-group-toggle { display: grid; }
  ${t} > .nc-group-body { display: flex; }
  ${t}[data-nc-open="false"] > .nc-group-body { display: none; }`}function qo(e){let t=`${e}.nc-stack[data-nc-layout="adjacent"]`;return`  ${t} {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, calc(${n("module-slim-column")} * 2)), 1fr));
    align-items: start;
  }
  ${t} > .nc-module { border-inline-end: ${n("hairline")} solid ${n("divider")}; }
  /* Two rows tall as well, so the modules after it fill the column beside it before a new row starts. */
  ${t} > .nc-module[data-nc-lead]:not([data-nc-slim]) { grid-column: span 2; grid-row: span 2; }`}function dn(e){return`  background-image: conic-gradient(from -45deg at 50% 100%, ${n(e)} 90deg, transparent 0);`}function cs(){let e=o=>`
    .nc-module[data-nc-place="stack"][data-nc-shade="${o}"],
    .nc-ui-fx[data-nc-depth="${o}"] {
      background: ${n(`module-bg-stack-${o}`)};
      ${te("text-sub")}: ${n(`module-sub-stack-${o}`)};
      ${te("divider")}: ${n(`module-div-stack-${o}`)};
      ${te("slider-track")}: ${n(`module-div-stack-${o}`)};
    }`,t=o=>`.nc-module[data-nc-place="adjacent"][data-nc-shade="${o}"] { background: ${n(`module-bg-adjacent-${o}`)}; }`,a=o=>o<4?`.nc-module[data-nc-shade="${o}"] .nc-section[data-nc-inset="true"] { background: ${n(`module-bg-adjacent-${o+1}`)}; }`:`.nc-module[data-nc-shade="${o}"] .nc-section[data-nc-inset="true"] {
      background: ${n("module-bg-stack-1")};
      ${te("text-sub")}: ${n("module-sub-stack-1")};
      ${te("divider")}: ${n("module-div-stack-1")};
    }`;return`
*, *::before, *::after { box-sizing: border-box; }
html, body {
  margin: 0;
  background: ${n("surface-page")};
  color: ${n("text")};
  font-family: ${n("font-ui")};
  font-size: ${n("body-size")};
  font-weight: ${n("title-weight")};
  line-height: ${n("label-leading")};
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
  padding: ${n("page-pad-y")} ${n("page-pad-x")};
}
.nc-page-hd {
  display: flex;
  flex-direction: column;
  gap: ${n("page-action-gap")};
  min-width: 0;
  padding-bottom: ${n("page-head-gap")};
  border-bottom: ${n("hairline")} solid ${n("divider")};
  position: relative;
  /* Its own layer above the page body: the band sits behind the header's content, and a menu that opens from the
     header (Bass's and Rhythm's phone menu) draws over the modules, not under them. */
  z-index: ${n("page-head-layer")};
}
/* The title band (Peter): page-head-bg from the top of the page down to the header's divider, edge to edge. It
   reaches into the page's padding, so it never widens the page; the divider keeps its inset. */
.nc-page-hd::before {
  content: "";
  position: absolute;
  z-index: -1;
  top: calc(${n("page-pad-y")} * -1);
  bottom: 0;
  left: calc(${n("page-pad-x")} * -1);
  right: calc(${n("page-pad-x")} * -1);
  background: ${n("page-head-bg")};
  pointer-events: none;
}
.nc-page-body { min-width: 0; padding-top: ${n("page-body-gap")}; }
/* Page title (ASTRID: "ASTRID / SYNTH / 01"), the line under it, and the header's text actions (Save, Load, Panic). */
.nc-page-title {
  margin: 0;
  font-size: ${n("page-title-size")};
  font-weight: ${n("label-weight")};
  letter-spacing: ${n("page-title-tracking")};
  text-transform: uppercase;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.nc-page-sub { margin: ${n("page-sub-gap")} 0 0; font-size: ${n("page-sub-size")}; color: ${n("text-sub")}; }
.nc-page-title .nc-page-sep { color: ${n("text-sub")}; }
.nc-page-actions { display: flex; flex-wrap: wrap; align-items: flex-end; gap: ${n("control-gap")} ${n("page-action-gap")}; min-width: 0; }
.nc-page-action {
  border: 0;
  border-bottom: ${n("hairline")} solid transparent;
  background: transparent;
  padding: 0 0 ${n("control-gap")};
  color: ${n("text-sub")};
  font-size: ${n("label-size")};
  font-weight: ${n("control-weight")};
  letter-spacing: ${n("label-tracking")};
  text-transform: uppercase;
  cursor: pointer;
  transition-property: color, border-color;
  transition-duration: ${n("transition-feedback")};
}
.nc-page-action:hover { color: ${n("text")}; border-bottom-color: ${n("text")}; }
.nc-page-action:focus-visible { outline: ${n("focus-width")} solid ${n("focus-ring")}; outline-offset: ${n("control-gap")}; }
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
    min-width: ${n("target-min")};
    min-height: ${n("target-min")};
    /* The bars' right edge on the page gutter, as the text actions' last word. */
    margin-inline-end: calc((${n("target-min")} - ${n("target-min")} / 2.75) / -2);
    padding: 0;
    border: 0;
    background: transparent;
    color: ${n("text")};
    cursor: pointer;
  }
  .nc-page-menu-btn > svg { width: calc(${n("target-min")} / 2.75); height: calc(${n("target-min")} / 2.75); fill: currentColor; }
  .nc-page-menu-btn:focus-visible { outline: ${n("focus-width")} solid ${n("focus-ring")}; outline-offset: calc(${n("focus-width")} * -1); }
  .nc-page-menu[data-nc-open] {
    position: absolute;
    top: calc(100% + ${n("hairline")});
    left: 0;
    right: 0;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    padding-block: ${n("control-gap")};
    background: ${n("surface-page")};
    color: ${n("text")};
    border-bottom: ${n("hairline")} solid ${n("divider")};
  }
  /* Under a kit header: edge to edge, the items on the page gutter. */
  .nc-page-hd .nc-page-menu[data-nc-open] {
    left: calc(${n("page-pad-x")} * -1);
    right: calc(${n("page-pad-x")} * -1);
    padding-inline: ${n("page-pad-x")};
  }
  .nc-page-menu[data-nc-open] button {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    width: 100%;
    min-height: ${n("target-min")};
    margin: 0;
    padding: 0;
    border: 0;
    text-align: left;
    color: ${n("text")};
  }
  .nc-page-menu[data-nc-open] button:focus-visible { outline-offset: calc(${n("focus-width")} * -1); }
  .nc-page-menu[data-nc-open] > .nc-field { width: auto !important; padding-block: ${n("control-gap")}; }
  /* The header with a menu keeps one row on a phone: the title at the left (cut only if it must be), the kept
     actions and the ☰ at the right. */
  .nc-page-hd:has(.nc-page-menu-btn) { flex-direction: row; align-items: center; justify-content: space-between; gap: ${n("header-gap")}; }
  .nc-page-hd:has(.nc-page-menu-btn) > :first-child { min-width: 0; }
  .nc-page-actions:has(> .nc-page-menu-btn) { flex: none; flex-wrap: nowrap; align-items: center; }
}
@media (min-width: 768px) and (max-width: 768px) {
  .nc-page-hd .nc-page-menu[data-nc-open] {
    left: calc(${n("page-pad-x-md")} * -1);
    right: calc(${n("page-pad-x-md")} * -1);
    padding-inline: ${n("page-pad-x-md")};
  }
}
.nc-module {
  background: ${n("module-bg-adjacent-1")};
  color: ${n("text")};
  padding: ${n("module-pad")};
  border: 0;
  border-bottom: ${n("hairline")} solid ${n("divider")};
  border-radius: 0;
  min-width: 0;
  position: relative;
  font-family: ${n("font-ui")};
  transition: none;
}
${[1,2,3,4].map(t).join(`
`)}
${[1,2,3,4].map(e).join(`
`)}
${[1,2,3,4].map(a).join(`
`)}
.nc-module-hd {
  display: flex;
  flex-wrap: nowrap;
  align-items: baseline;
  justify-content: space-between;
  gap: ${n("header-gap")};
  min-width: 0;
}
.nc-module[data-nc-open="true"] .nc-module-hd { margin-bottom: ${n("head-margin")}; }
/* A compact header (defineModule compact): the title at the slim size and the index on one slim line, a small gap
   under it. For a module that sits over others (the Studio's Mix). */
.nc-module[data-nc-compact] .nc-title { font-size: ${n("title-size-slim")}; }
.nc-module[data-nc-compact][data-nc-open="true"] .nc-module-hd { margin-bottom: ${n("head-margin-compact")}; }
.nc-module[data-nc-compact]:not([data-nc-slim]) { padding-top: ${n("module-gap")}; }
.nc-module[data-nc-compact][data-nc-slim] { padding-block: ${n("module-gap")}; }
.nc-title {
  margin: 0;
  min-width: 0;
  font-size: ${n("title-size")};
  font-weight: ${n("title-weight")};
  letter-spacing: ${n("title-tracking")};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.nc-module[data-nc-slim] .nc-title { font-size: ${n("title-size-slim")}; }
.nc-module-end { display: flex; align-items: baseline; gap: ${n("header-gap")}; flex: none; }
.nc-index {
  font-family: ${n("font-readout")};
  font-size: ${n("readout-size-small")};
  color: ${n("text-sub")};
}
.nc-hide, .nc-slim {
  padding: 0 ${n("control-gap")};
  border: 0;
  background: transparent;
  color: ${n("text-sub")};
  font-family: ${n("font-readout")};
  font-size: ${n("body-size")};
  line-height: ${n("label-leading")};
  cursor: pointer;
  transition: none;
}
.nc-slim {
  display: flex;
  align-items: center;
  gap: ${n("module-gap")};
  flex: 1;
  min-width: 0;
  margin-top: ${n("module-gap")};
  text-align: left;
}
.nc-hide:hover, .nc-slim:hover { color: ${n("text")}; }
.nc-hide:focus-visible, .nc-slim:focus-visible {
  outline: ${n("focus-width")} solid ${n("focus-ring")};
  outline-offset: ${n("control-gap")};
}
.nc-slim-lines {
  font-family: ${n("font-readout")};
  font-size: ${n("readout-size-small")};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.nc-module-body {
  display: flex;
  flex-direction: column;
  gap: ${n("module-pad")};
  min-width: 0;
  transition: none;
}
.nc-section { display: flex; flex-direction: column; gap: ${n("module-gap")}; min-width: 0; }
.nc-row, .nc-field, .nc-controls, .nc-slot-row {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: ${n("module-gap")};
  min-width: 0;
}
.nc-label {
  flex: 0 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: ${n("label-size")};
  font-weight: ${n("label-weight")};
  letter-spacing: ${n("label-tracking")};
  text-transform: uppercase;
  color: ${n("text-sub")};
}
.nc-readout, .nc-mono {
  font-family: ${n("font-readout")};
  font-variant-numeric: tabular-nums;
  font-size: ${n("readout-size")};
  color: ${n("text")};
  white-space: nowrap;
}
/* One label column (the lane-name width), so the sliders in a module start together, as in ASTRID. A label is never
   cut below that column (TEMPO, SWING and DECAY stay whole), but longer text gives way on one line with an ellipsis
   instead of widening the page; the full text stays in the DOM, so the accessible name is never cut. */
.nc-field .nc-label { flex: 0 1 auto; min-width: min(${n("name-width")}, 100%); }
/* A value never gives way to its label: it keeps its width (flex: none), so a long label is cut first and 0.3 stays
   0.3. Only a value that is itself longer than the row beside a name-width label is cut, with an ellipsis. The control
   beside it (range, knob, canvas, select) keeps its size. */
.nc-field .nc-readout {
  flex: none;
  min-width: 0;
  max-width: calc(100% - ${n("name-width")} - ${n("module-gap")});
  overflow: hidden;
  text-overflow: ellipsis;
}
.nc-field .nc-range, .nc-field .nc-canvas { flex: 1 1 0; min-width: 0; }
/* A display beside a label keeps the width it has next to a column-wide label: a long label is cut, not the display. */
.nc-field > .nc-label + .nc-canvas { min-width: calc(100% - ${n("name-width")} - ${n("module-gap")}); }
/* ASTRID slider rows: label and value on one baseline, the slider full width under them. */
.nc-field[data-nc-slider] {
  display: grid;
  grid-template-columns: minmax(min(${n("name-width")}, 100%), 1fr) auto;
  grid-template-areas: "label value" "range range";
  align-items: baseline;
  column-gap: ${n("module-gap")};
  row-gap: ${n("control-gap")};
  padding-bottom: ${n("module-gap")};
}
.nc-field[data-nc-slider] .nc-label { grid-area: label; min-width: 0; }
/* In the slider grid the value column is auto (sized to the value), so the flex-row cap does not apply. */
.nc-field[data-nc-slider] .nc-readout { grid-area: value; max-width: none; text-align: right; }
.nc-field[data-nc-slider] .nc-range { grid-area: range; width: 100%; margin: 0; }
/* Tap tempo: a small outlined button on the label line, between the label and the value. */
.nc-field[data-nc-slider]:has(> .nc-tap) {
  grid-template-columns: minmax(min(${n("name-width")}, 100%), 1fr) auto auto;
  grid-template-areas: "label tap value" "range range range";
}
.nc-tap {
  grid-area: tap;
  position: relative;
  align-self: center;
  padding: 0 ${n("control-gap")};
  border: ${n("hairline")} solid ${n("divider")};
  border-radius: ${n("slot-radius")};
  background: transparent;
  color: ${n("text-sub")};
  font-family: ${n("font-ui")};
  font-size: ${n("label-size")};
  font-weight: ${n("label-weight")};
  letter-spacing: ${n("label-tracking")};
  line-height: ${n("label-leading")};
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
  bottom: calc(-1 * ${n("control-gap")});
  width: max(100%, ${n("target-min")});
  height: max(100%, ${n("target-min")});
  transform: translateX(-50%);
}
/* The chip's ::before is already its touch box and stops at the slider; a hit pad on top of it covered the top
   half of the tempo slider, so a drag there tapped instead (Rhythm #40). */
.nc-tap > .nc-hit { display: none; }
.nc-tap:hover { border-color: ${n("text-sub")}; color: ${n("text")}; }
.nc-tap:active { background: ${n("text")}; border-color: ${n("text")}; color: ${n("surface-page")}; }
.nc-tap:focus-visible { outline: ${n("focus-width")} solid ${n("focus-ring")}; outline-offset: ${n("hairline")}; }
/* ASTRID row spacing: a 48 px row every 72 px (measured on ASTRID's VCA at 1280 and 390). */
/* A flat phone-only group's sliders count as the section's own (group.js, collapse: "phone"). */
.nc-section:is(:has(> .nc-field[data-nc-slider]), :has(> .nc-group[data-nc-collapse="phone"] > .nc-group-body > .nc-field[data-nc-slider])) { row-gap: ${n("module-pad")}; }
.nc-section[data-nc-inset="true"] {
  margin-inline: calc(${n("module-pad")} * -1);
  margin-bottom: calc(${n("module-pad")} * -1);
  padding: ${n("module-pad")};
}
.nc-range {
  -webkit-appearance: none;
  appearance: none;
  width: 100%;
  height: ${n("slider-pitch")};
  background: transparent;
  cursor: pointer;
  transition: none;
  accent-color: ${n("accent")};
}
/* Dimming is by colour, never opacity (plan 5.1): a disabled or bypassed control's label, value, track and thumb go
   to text-sub at full strength, so every pair keeps its contrast (Lucy's panel fix: 38 of 38 pairs pass). */
.nc-range:disabled { cursor: not-allowed; accent-color: ${n("text-sub")}; }
.nc-range:disabled::-webkit-slider-thumb { background: ${n("text-sub")}; }
.nc-range:disabled::-moz-range-thumb { background: ${n("text-sub")}; }
.nc-range:disabled::-moz-range-progress { background: ${n("text-sub")}; }
[data-nc-dim="true"] .nc-label, [data-nc-dim="true"] .nc-readout, [data-nc-dim="true"] .nc-ui-fx-name, [data-nc-dim="true"] .nc-ui-fx-fold-name,
[data-nc-dim="true"] .nc-select { color: ${n("text-sub")}; }
[data-nc-dim="true"] .nc-range { accent-color: ${n("text-sub")}; }
[data-nc-dim="true"] .nc-range::-webkit-slider-thumb { background: ${n("text-sub")}; }
[data-nc-dim="true"] .nc-range::-moz-range-thumb { background: ${n("text-sub")}; }
[data-nc-dim="true"] .nc-range::-moz-range-progress { background: ${n("text-sub")}; }
.nc-range::-webkit-slider-runnable-track {
  height: ${n("hairline")};
  background: ${n("slider-track")};
  transition: none;
}
.nc-range::-moz-range-track {
  height: ${n("hairline")};
  background: ${n("slider-track")};
  transition: none;
}
.nc-range::-moz-range-progress {
  height: ${n("hairline")};
  background: ${n("slider-progress")};
  transition: none;
}
.nc-range::-webkit-slider-thumb {
  -webkit-appearance: none;
  width: ${n("slider-thumb-size")};
  height: ${n("slider-thumb-size")};
  margin-top: calc(${n("slider-thumb-size")} / -2);
  border: 0;
  border-radius: 50%;
  background: ${n("slider-thumb")};
  transition: none;
}
.nc-range::-moz-range-thumb {
  width: ${n("slider-thumb-size")};
  height: ${n("slider-thumb-size")};
  border: 0;
  border-radius: 50%;
  background: ${n("slider-thumb")};
  transition: none;
}
${ss} { transition: none; }
.nc-range:focus-visible { outline: ${n("focus-width")} solid ${n("focus-ring")}; outline-offset: ${n("control-gap")}; }
.nc-btn {
  width: 100%;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  border: ${n("hairline")} solid ${n("text")};
  background: transparent;
  color: ${n("text")};
  min-height: ${n("target-min")};
  padding: ${n("button-pad-y")} 0;
  font-size: ${n("readout-size")};
  letter-spacing: ${n("button-tracking")};
  text-transform: uppercase;
  cursor: pointer;
  transition-property: color, background-color, border-color, transform;
  transition-duration: ${n("transition-feedback")};
}
.nc-btn:hover { background: ${n("surface-raised")}; }
.nc-btn:active { transform: scale(0.985); }
.nc-btn[data-on="true"] {
  background: ${n("accent")};
  border-color: ${n("accent")};
  color: ${n("on-accent")};
}
.nc-btn:focus-visible {
  outline: ${n("focus-width-strong")} solid ${n("focus-ring")};
  outline-offset: ${n("control-gap")};
}
.nc-btn:disabled { color: ${n("text-sub")}; border-color: ${n("divider")}; cursor: not-allowed; }
.nc-toggle {
  border: 0;
  border-bottom: ${n("hairline")} solid transparent;
  background: transparent;
  color: ${n("text-sub")};
  font-size: ${n("label-size")};
  font-weight: ${n("control-weight")};
  letter-spacing: ${n("label-tracking")};
  text-transform: uppercase;
  padding: 0 0 ${n("control-gap")};
  cursor: pointer;
  align-self: flex-start;
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  transition-property: color, border-color;
  transition-duration: ${n("transition-feedback")};
}
.nc-toggle:hover, .nc-toggle[aria-pressed="true"] { color: ${n("text")}; }
.nc-toggle:hover { border-bottom-color: ${n("text")}; }
.nc-toggle[aria-pressed="true"] { border-bottom-color: ${n("accent")}; }
.nc-toggle[data-nc-role="mute"][aria-pressed="true"] { color: ${n("rhythm.track-mute")}; }
.nc-toggle[data-nc-role="solo"][aria-pressed="true"] {
  color: ${n("rhythm.track-solo")};
  border-bottom-color: ${n("rhythm.track-solo")};
}
.nc-toggle:focus-visible {
  outline: ${n("focus-width")} solid ${n("focus-ring")};
  outline-offset: ${n("control-gap")};
}
/* Underline tabs (ASTRID .nc-seg): words on a hairline, the chosen one in text with a tab-mark accent bar on the
   line. Radio semantics stay (role="radio", aria-checked). */
.nc-seg {
  display: flex;
  border-bottom: ${n("hairline")} solid ${n("divider")};
  margin-bottom: ${n("module-gap")};
  min-width: 0;
}
.nc-seg > button {
  flex: 1 1 0;
  position: relative;
  min-width: 0;
  padding: ${n("tab-pad-y")} 0;
  border: 0;
  background: transparent;
  color: ${n("text-sub")};
  font-size: ${n("tab-size")};
  font-weight: ${n("control-weight")};
  white-space: nowrap;
  cursor: pointer;
  transition-property: color;
  transition-duration: ${n("transition-feedback")};
}
.nc-seg:has(> button:nth-child(4)) > button { font-size: ${n("label-size")}; padding-inline: ${n("control-gap")}; }
.nc-seg > button:hover { color: ${n("text")}; }
.nc-seg > button[aria-checked="true"] { color: ${n("text")}; }
.nc-seg > button[aria-checked="true"]::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: calc(${n("hairline")} * -1);
  height: ${n("tab-mark")};
  background: ${n("accent")};
}
.nc-seg > button:focus-visible {
  outline: ${n("focus-width")} solid ${n("focus-ring")};
  outline-offset: calc(${n("focus-width")} * -1);
}
.nc-select {
  flex: 1 1 auto;
  min-width: 0;
  appearance: none;
  background: transparent;
  border: 0;
  border-bottom: ${n("hairline")} solid ${n("divider")};
  border-radius: 0;
  color: ${n("text")};
  font-size: ${n("body-size")};
  padding: ${n("control-gap")} ${n("select-pad-end")} ${n("control-gap")} 0;
  cursor: pointer;
  transition: none;
}
.nc-select:hover:not(:disabled) { border-bottom-color: ${n("text-sub")}; }
.nc-select:focus-visible { outline: none; border-bottom-color: ${n("accent")}; }
/* The ▾ (Peter, 2026-11-23: "1/8" and "50%" didn't look like dropdowns; 2026-11-24: ASTRID's ▾, 8×4 px, 3 px in, on
   every instrument). A small solid
   triangle at the select's end, inside its end padding, so the words keep their room: quiet (text-sub), the text
   colour on hover and focus, the divider grey when the select is off. Drawn as a background (a <select> has no
   ::after), so it is the same on every platform and font. .nc-dd puts the same ▾ on an app's own select. */
:is(.nc-select, .nc-dd) {
${dn("text-sub")}
  background-size: ${n("select-mark")} ${n("select-mark-h")};
  background-position: right ${n("select-mark-inset")} top 55%;
  background-repeat: no-repeat;
  background-origin: border-box;
}
.nc-dd { appearance: none; }
:is(.nc-select, .nc-dd):is(:hover, :focus):not(:disabled) {
${dn("text")}
}
:is(.nc-select, .nc-dd):disabled {
${dn("divider")}
}
/* Slots on one line, Morph under them as a slider row (label and value, then the slider). */
.nc-slot-row { flex-direction: column; align-items: stretch; gap: ${n("module-gap")}; }
.nc-slot-line { display: flex; flex-wrap: nowrap; align-items: center; gap: ${n("slot-gap")}; min-width: 0; }
.nc-morph-field { padding-bottom: 0; }
.nc-snap-row {
  display: flex;
  flex-wrap: nowrap;
  gap: ${n("slot-gap")};
  min-width: 0;
  flex: 1 1 auto;
}
.nc-snap-wrap {
  position: relative;
  flex: 1 1 ${n("slot-size")};
  width: ${n("slot-size")};
  max-width: ${n("slot-size")};
  min-width: 0;
  height: ${n("slot-size")};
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
  border: ${n("hairline")} solid ${n("divider")};
  border-radius: ${n("slot-radius")};
  background: transparent;
  color: ${n("text-sub")};
  font-family: ${n("font-readout")};
  font-size: ${n("slot-font-size")};
  line-height: ${n("label-leading")};
  padding: 0;
  cursor: pointer;
  transition: none;
}
.nc-snap:hover { border-color: ${n("text-sub")}; }
/* Has saved content: an ink outline and ink digit, as in Bass (no grey fill). Empty: hairline, sub ink. */
.nc-snap[data-filled="true"] {
  border-color: ${n("text-sub")};
  color: ${n("text")};
}
/* Active (Bass): the accent outline, ink and underline, in every theme and surprise palette. */
.nc-snap[data-active="true"] {
  background: transparent;
  border-color: ${n("accent")};
  color: ${n("accent")};
  box-shadow: inset 0 calc(-1 * ${n("focus-width")} * 2) 0 ${n("accent")};
}
/* Queued for the end of the bar (Bass): a faint accent underline and outline that go full accent on each beat
   (audio-driven, from the playhead), steady under reduced motion. A second tap switches now. */
.nc-snap[data-queued="true"] {
  color: ${n("accent")};
  outline: ${n("focus-width")} solid ${n("accent-faint")};
  outline-offset: ${n("hairline")};
  box-shadow: inset 0 calc(-1 * ${n("focus-width")} * 2) 0 ${n("accent-faint")};
}
.nc-snap[data-queued="true"][data-pulse="true"] {
  outline-color: ${n("accent")};
  background: ${n("accent-soft")};
  box-shadow: inset 0 calc(-1 * ${n("focus-width")} * 2) 0 ${n("accent")};
}
/* Edited since it was stored or recalled: a small dot in the corner, in the slot's ink. */
.nc-snap[data-edited="true"] { position: relative; }
.nc-snap[data-edited="true"]::after {
  content: "";
  position: absolute;
  top: ${n("control-gap")};
  right: ${n("control-gap")};
  width: ${n("control-gap")};
  height: ${n("control-gap")};
  border-radius: 50%;
  background: currentColor;
}
.nc-snap:focus-visible {
  outline: ${n("focus-width")} solid ${n("focus-ring")};
  outline-offset: ${n("hairline")};
}
.nc-sparkle {
  position: relative;
  flex: 0 0 ${n("sparkle-size")};
  width: ${n("sparkle-size")};
  height: ${n("sparkle-size")};
  margin-inline: ${n("rhythm.sparkle-gap")};
  padding: 0;
  border: 0;
  background: transparent;
  color: ${n("text-sub")};
  display: grid;
  place-items: center;
  cursor: pointer;
  transition-property: color;
  transition-duration: ${n("transition-feedback")};
}
.nc-play-row {
  display: flex;
  align-items: stretch;
  gap: ${n("rhythm.sparkle-gap")};
}
.nc-play-row > .nc-btn { flex: 1 1 auto; width: auto; }
.nc-sparkle-btn {
  flex: 0 0 ${n("target-min")};
  width: ${n("target-min")};
  min-height: ${n("target-min")};
  padding: 0;
  border: ${n("hairline")} solid ${n("divider")};
  background: ${n("surprise-fill")};
  color: ${n("surprise-ink")};
  display: grid;
  place-items: center;
  cursor: pointer;
  transition-property: color, background-color, transform;
  transition-duration: ${n("transition-feedback")};
}
.nc-sparkle-btn svg { width: calc(${n("target-min")} / 2); height: calc(${n("target-min")} / 2); display: block; }
.nc-sparkle-btn:hover { background: ${n("surface-raised")}; }
.nc-sparkle-btn:active { transform: scale(0.985); }
.nc-sparkle-btn:focus-visible {
  outline: ${n("focus-width")} solid ${n("focus-ring")};
  outline-offset: ${n("hairline")};
}
.nc-sparkle svg { width: ${n("sparkle-icon-size")}; height: ${n("sparkle-icon-size")}; display: block; }
.nc-sparkle:hover { color: ${n("text")}; }
.nc-sparkle:focus-visible {
  outline: ${n("focus-width")} solid ${n("focus-ring")};
  outline-offset: ${n("hairline")};
}
.nc-module-hd:has(> .nc-snap-msg:not(:empty)) { flex-wrap: wrap; row-gap: 0; }
.nc-snap-msg:not(:empty) { order: 1; flex-basis: 100%; }
.nc-snap-msg {
  flex: 1 1 auto;
  min-width: 0;
  text-align: left;
  font-family: ${n("font-readout")};
  font-size: ${n("readout-size-small")};
  color: ${n("text-sub")};
  white-space: normal;
  overflow: hidden;
  transition: none;
}
.nc-module[data-nc-slim] {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: ${n("header-gap")};
}
.nc-module[data-nc-slim] .nc-module-hd { display: contents; }
.nc-module[data-nc-slim] .nc-title { order: 0; }
.nc-module[data-nc-slim] .nc-snap-msg { order: 1; }
.nc-module[data-nc-slim] .nc-slim { order: 2; margin-top: 0; }
.nc-module[data-nc-slim] .nc-module-end { order: 3; }
.nc-steps {
  display: flex;
  flex-wrap: nowrap;
  gap: ${n("rhythm.step-gap")};
  min-width: 0;
  flex: 1 1 auto;
}
.nc-name {
  flex: 0 1 ${n("name-width")};
  width: ${n("name-width")};
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: ${n("font-readout")};
  font-size: ${n("readout-size-small")};
  border: 0;
  background: transparent;
  padding: 0;
  text-align: left;
  cursor: pointer;
  user-select: none;
  -webkit-user-select: none;
}
.nc-name:focus-visible {
  outline: ${n("focus-width")} solid ${n("focus-ring")};
  outline-offset: ${n("hairline")};
}
/* Beats read at a glance: every 4 steps the gap widens from step-gap to beat-gap (one beat = one pad row on phones). */
/* Counted among the cells only ("of .nc-step-wrap"): the lane's end handle sits between cells when the lane is short,
   and must not push a beat gap onto the wrong cell. */
.nc-steps > .nc-step-wrap:nth-child(4n + 1 of .nc-step-wrap):not(:first-child) {
  margin-inline-start: calc(${n("beat-gap")} - ${n("rhythm.step-gap")});
}
/* Every lane row bleeds a little into the module padding, so the selected one can be tinted edge to edge (M, S,
   name, steps, menu) with its marker clear of the M button, without moving anything when the selection changes. */
.nc-row[data-nc-row] {
  margin-inline: calc(-1 * ${n("row-inset")});
  padding-inline: ${n("row-inset")};
}
/* The selected lane is lit, not just underlined: the whole row tinted, with a solid accent bar at its start. */
.nc-row[data-selected="true"] {
  background: ${n("accent-tint")};
  box-shadow: inset ${n("marker-width")} 0 0 ${n("accent")};
}
/* Also selected (multi-select): the same tint, no marker; the name underlined. */
.nc-row[data-picked="true"] { background: ${n("accent-tint")}; }
.nc-row[data-picked="true"] .nc-name,
.nc-row[data-selected="true"] .nc-name {
  color: ${n("text")};
  text-decoration: underline;
  text-decoration-color: ${n("accent")};
  text-decoration-thickness: ${n("hairline")};
  text-underline-offset: ${n("control-gap")};
}
/* On the tint, off steps and unlit M/S are paper squares (step-cell-off), as in the mockup, so their outlines stay
   crisp instead of melting into the tint. */
.nc-row[data-selected="true"] .nc-step:not([aria-pressed="true"]):not([data-accent="true"]):not([data-out="true"]),
.nc-row[data-selected="true"] .nc-ms:not([aria-pressed="true"]),
.nc-row[data-picked="true"] .nc-step:not([aria-pressed="true"]):not([data-accent="true"]):not([data-out="true"]),
.nc-row[data-picked="true"] .nc-ms:not([aria-pressed="true"]) { background: ${n("rhythm.step-cell-off")}; }
/* Moves (renderMoves): a label column, then quiet square icon buttons that darken on hover (Bass's look). */
.nc-moves { display: flex; flex-direction: column; gap: ${n("move-row-gap")}; margin-top: ${n("page-body-gap")}; }
.nc-moves-row { display: flex; align-items: center; gap: ${n("module-gap")}; }
.nc-moves-label {
  flex: none;
  width: ${n("move-label-width")};
  font-size: ${n("label-size")};
  font-weight: ${n("label-weight")};
  letter-spacing: ${n("label-tracking")};
  text-transform: uppercase;
  color: ${n("text-sub")};
}
.nc-moves-btns { display: flex; flex-wrap: wrap; gap: ${n("move-gap")}; min-width: 0; }
.nc-moves-btn {
  display: grid;
  place-items: center;
  width: ${n("move-size")};
  height: ${n("move-size")};
  padding: 0;
  border: ${n("hairline")} solid ${n("divider")};
  border-radius: ${n("slot-radius")};
  background: transparent;
  color: ${n("text-sub")};
  cursor: pointer;
}
.nc-moves-icon { width: ${n("move-icon")}; height: ${n("move-icon")}; }
.nc-moves-btn:hover:not(:disabled) { color: ${n("text")}; border-color: ${n("text-sub")}; }
.nc-moves-btn:focus-visible { outline: ${n("focus-width")} solid ${n("focus-ring")}; outline-offset: ${n("hairline")}; }
.nc-moves-btn:disabled { color: ${n("divider")}; cursor: default; }
@media (pointer: coarse) {
  .nc-moves-btn { width: ${n("target-min")}; height: ${n("target-min")}; }
}
/* Muted, or silenced by another lane's solo: the lane's steps dim by colour, not just its button. On steps fill with
   text-sub (the velocity shade is set aside while silent), off steps keep only a divider outline. */
.nc-row[data-silent="true"] .nc-step { border-color: ${n("divider")}; }
.nc-row[data-silent="true"] .nc-step[aria-pressed="true"] { background: ${n("text-sub")}; border-color: ${n("text-sub")}; }
.nc-name[data-nc-lane="1"] { color: ${n("rhythm.lane-1")}; }
.nc-name[data-nc-lane="2"] { color: ${n("rhythm.lane-2")}; }
.nc-name[data-nc-lane="3"] { color: ${n("rhythm.lane-3")}; }
.nc-name[data-nc-lane="4"] { color: ${n("rhythm.lane-4")}; }
.nc-ms-wrap {
  position: relative;
  flex: 0 0 ${n("slider-pitch")};
  height: ${n("slider-pitch")};
}
.nc-ms {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  padding: 0;
  border: ${n("hairline")} solid ${n("divider")};
  border-radius: ${n("slot-radius")};
  background: transparent;
  color: ${n("text-sub")};
  font-size: ${n("label-size")};
  font-weight: ${n("label-weight")};
  cursor: pointer;
  transition: none;
}
.nc-ms:hover { color: ${n("text")}; }
.nc-ms[data-nc-ms="mute"][aria-pressed="true"] {
  background: ${n("rhythm.track-mute")};
  border-color: ${n("rhythm.track-mute")};
  color: ${n("surface-page")};
}
.nc-ms[data-nc-ms="solo"][aria-pressed="true"] {
  background: ${n("rhythm.track-solo")};
  border-color: ${n("rhythm.track-solo")};
  color: ${n("surface-page")};
}
.nc-ms:focus-visible {
  outline: ${n("focus-width")} solid ${n("focus-ring")};
  outline-offset: ${n("hairline")};
}
.nc-step-wrap {
  position: relative;
  flex: 1 1 ${n("rhythm.step-cell-size")};
  min-width: 0;
  aspect-ratio: 1;
  max-height: ${n("slider-pitch")};
}
.nc-step {
  position: absolute;
  inset: 0;
  overflow: hidden;
  width: 100%;
  height: 100%;
  border: ${n("hairline")} solid ${n("text-sub")};
  border-radius: ${n("slot-radius")};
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
  background: ${n("velocity-fill")};
  border-color: ${n("velocity-fill")};
  color: ${n("rhythm.step-cell-ink")};
}
.nc-step[aria-pressed="true"][data-accent="true"] {
  box-shadow: inset 0 calc(-1 * ${n("rhythm.accent-mark-size")}) 0 0 ${n("rhythm.accent-mark")};
}
/* The playing step, Bass's method: an accent ring outside the step, one hairline clear of it, so it reads the same on an
   empty step or a filled one at any velocity, and every lane's ring at the playhead forms one column. It lifts
   above its neighbours (the ring is wider than step-gap). No transition: it follows the audio clock, step by step. */
.nc-step[data-playhead="true"] {
  z-index: 1;
  outline: ${n("playhead-width")} solid ${n("rhythm.playhead")};
  outline-offset: ${n("playhead-offset")};
}
.nc-step[data-bar="true"] { border-bottom-color: ${n("rhythm.bar-accent")}; }
/* A step's mark (StepCell.mark, data-nc-mark): a short tag in the lower right corner, e.g. NYX's bar number on a step
   that plays in one bar only. In the step's own ink: text-sub on an empty step, the accent mark's paper on a filled
   one (tested on every fill of the velocity ramp); above the accent bar when the step is accented. */
:is(.nc-step, .nc-pad)[data-nc-mark]::after {
  content: attr(data-nc-mark);
  position: absolute;
  right: ${n("rhythm.step-mark-inset")};
  bottom: ${n("rhythm.step-mark-inset")};
  font-family: ${n("font-readout")};
  font-size: ${n("rhythm.step-mark-size")};
  font-weight: ${n("control-weight")};
  line-height: 1;
  color: ${n("text-sub")};
  pointer-events: none;
}
:is(.nc-step, .nc-pad)[aria-pressed="true"][data-nc-mark]::after { color: ${n("rhythm.accent-mark")}; }
:is(.nc-step, .nc-pad)[aria-pressed="true"][data-accent="true"][data-nc-mark]::after {
  bottom: calc(${n("rhythm.step-mark-inset")} + ${n("rhythm.accent-mark-size")});
}
/* Chance below 100%: a dashed outline at the same width (style only, no opacity, since shade means velocity). The fill
   stops at the padding box, so the dashes are the step's own colour with the row showing between them. */
.nc-step[data-dim="true"] { border-style: dashed; background-clip: padding-box; }
/* Per-lane length: steps past the end are ghosted on the selected row; the end handle sits after the last step. */
.nc-step[data-out="true"] { border-color: ${n("divider")}; background: transparent; pointer-events: none; }
/* Every lane lays its handle out the same way, selected or not, and the handle takes no width in the row: its negative
   margins cancel its own width and the step gap it adds, so it sits centred in the gap after the last step and the
   cells never move when the selection changes. Unselected lanes keep it hidden (visibility, so it cannot be focused). */
.nc-len-handle {
  display: block;
  visibility: hidden;
  position: relative;
  flex: none;
  align-self: stretch;
  width: ${n("control-gap")};
  margin-inline: calc((${n("control-gap")} + ${n("rhythm.step-gap")}) / -2);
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
  width: ${n("hairline")};
  height: ${n("target-min")};
  max-height: calc(${n("target-min")} / 2);
  transform: translate(-50%, -50%);
  border-inline: ${n("hairline")} solid ${n("text-sub")};
  background: ${n("text-sub")};
}
.nc-row[data-selected="true"] .nc-len-handle { visibility: visible; z-index: 1; }
.nc-len-handle:hover::before, .nc-len-handle[data-dragging="true"]::before { background: ${n("text")}; border-color: ${n("text")}; }
.nc-len-handle:focus-visible { outline: ${n("focus-width")} solid ${n("focus-ring")}; outline-offset: ${n("hairline")}; }
button.nc-pads-label {
  border: 0;
  background: transparent;
  min-height: ${n("target-min")};
  padding: 0;
  font-family: inherit;
  cursor: pointer;
}
button.nc-pads-label[aria-pressed="true"] { color: ${n("accent")}; }
.nc-pad[data-out="true"] { border-color: ${n("divider")}; border-style: dashed; background: transparent; color: ${n("text-sub")}; }
.nc-pad[data-end="true"] { box-shadow: inset calc(-1 * ${n("focus-width")} * 2) 0 0 ${n("text")}; }
.nc-pad[data-end="true"][aria-pressed="true"][data-accent="true"] {
  box-shadow: inset calc(-1 * ${n("focus-width")} * 2) 0 0 ${n("text")}, inset 0 calc(-1 * ${n("rhythm.accent-mark-size")}) 0 0 ${n("rhythm.accent-mark")};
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
  font-size: ${n("label-size")};
  font-weight: ${n("label-weight")};
  letter-spacing: ${n("label-tracking")};
  text-transform: uppercase;
  color: ${n("text")};
}
.nc-step-tools {
  display: flex;
  align-items: stretch;
  gap: ${n("module-gap")};
  margin-bottom: ${n("module-gap")};
}
.nc-step-tools > .nc-seg { flex: 1 1 auto; align-self: flex-end; margin-bottom: 0; }
/* No margin (nor the sparkle's): the row gap already sets the dice off the length handle, and 1024 needs the
   width for 18 px cells now that beats are split by beat-gap. */
.nc-row-dice { flex: none; margin-inline: 0; }
.nc-pads-dice svg { width: calc(${n("target-min")} / 3); height: calc(${n("target-min")} / 3); display: block; margin: auto; }
.nc-fill { padding-inline: ${n("module-gap")}; touch-action: none; user-select: none; -webkit-user-select: none; }
/* Clear is a tap, not a hold: phones still scroll over it. */
.nc-clear { touch-action: manipulation; }
.nc-fill[aria-pressed="true"] { background: ${n("text")}; border-color: ${n("text")}; color: ${n("surface-page")}; }
.nc-pads-step, .nc-pads-play, .nc-fill {
  flex: none;
  min-width: ${n("target-min")};
  min-height: ${n("target-min")};
  border: ${n("hairline")} solid ${n("divider")};
  border-radius: ${n("slot-radius")};
  background: ${n("surface-page")};
  color: ${n("text")};
  font-family: ${n("font-ui")};
  font-size: ${n("label-size")};
  font-weight: ${n("title-weight")};
  letter-spacing: ${n("label-tracking")};
  text-transform: uppercase;
  cursor: pointer;
  transition: none;
}
.nc-pads-play { padding-inline: ${n("module-gap")}; }
.nc-pads-play[aria-pressed="true"] { background: ${n("text")}; border-color: ${n("text")}; color: ${n("surface-page")}; }
.nc-pads-step:focus-visible, .nc-pads-play:focus-visible, .nc-fill:focus-visible {
  outline: ${n("focus-width")} solid ${n("focus-ring")};
  outline-offset: ${n("hairline")};
}
/* Fill and Clear are text actions, like the page's Save and Load (Peter, 2026-10-31: the buttons took too much
   height). Fill held reads as pressed: ink with an ink underline. On a coarse pointer an invisible pad keeps each a
   full target (below). */
:is(.nc-step-tools .nc-fill, .nc-fill.nc-clear) {
  min-width: 0;
  min-height: 0;
  align-self: center;
  border: 0;
  border-bottom: ${n("hairline")} solid transparent;
  border-radius: 0;
  background: transparent;
  padding: 0 0 ${n("control-gap")};
  color: ${n("text-sub")};
  font-weight: ${n("control-weight")};
  transition-property: color, border-color;
  transition-duration: ${n("transition-feedback")};
}
:is(.nc-step-tools .nc-fill, .nc-fill.nc-clear):hover,
:is(.nc-step-tools .nc-fill, .nc-fill.nc-clear)[aria-pressed="true"] { background: transparent; color: ${n("text")}; border-bottom-color: ${n("text")}; }
:is(.nc-step-tools .nc-fill, .nc-fill.nc-clear):focus-visible { outline-offset: ${n("control-gap")}; }
/* Two text actions side by side (Fill, Clear) get the page actions' gap. */
.nc-step-tools .nc-fill + .nc-fill { margin-left: ${n("page-action-gap")}; }
.nc-pad {
  position: relative;
  overflow: hidden;
  min-height: calc(${n("target-min")} * 1.25);
  border: ${n("hairline")} solid ${n("text-sub")};
  border-radius: ${n("slot-radius")};
  background: transparent;
  color: ${n("text-sub")};
  font-family: ${n("font-readout")};
  font-size: ${n("readout-size-small")};
  text-align: start;
  vertical-align: top;
  padding: ${n("control-gap")} ${n("module-gap")};
  cursor: pointer;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  transition: none;
}
/* Pads show the selected lane's steps, so they follow the same rules: fill = velocity, accent = the paper mark,
   chance below 100% = dashed outline. */
.nc-pad[aria-pressed="true"] {
  background: ${n("velocity-fill")};
  border-color: ${n("velocity-fill")};
  color: ${n("rhythm.step-cell-ink")};
}
.nc-pad[aria-pressed="true"][data-accent="true"] {
  box-shadow: inset 0 calc(-1 * ${n("rhythm.accent-mark-size")}) 0 0 ${n("rhythm.accent-mark")};
}
.nc-pad[data-playhead="true"] {
  outline: ${n("playhead-width")} solid ${n("rhythm.playhead")};
  outline-offset: ${n("playhead-offset")};
}
.nc-pad[data-dim="true"] { border-style: dashed; background-clip: padding-box; }
.nc-pads[data-silent="true"] .nc-pad { border-color: ${n("divider")}; color: ${n("text-sub")}; }
.nc-pads[data-silent="true"] .nc-pad[aria-pressed="true"] { background: ${n("text-sub")}; border-color: ${n("text-sub")}; color: ${n("surface-page")}; }
.nc-pad:focus-visible {
  outline: ${n("focus-width")} solid ${n("focus-ring")};
  outline-offset: ${n("hairline")};
}
.nc-step:focus-visible {
  outline: ${n("focus-width")} solid ${n("focus-ring")};
  outline-offset: ${n("hairline")};
}
/* A focused step or pad that is also playing keeps the playhead ring (focus comes later at the same specificity and
   would thin it to focus-width; both are the accent). */
.nc-step[data-playhead="true"]:focus-visible, .nc-pad[data-playhead="true"]:focus-visible {
  outline-width: ${n("playhead-width")};
  outline-offset: ${n("playhead-offset")};
}
.nc-ui-fx {
  margin-inline: calc(${n("module-pad")} * -1);
  padding: ${n("stack-card-pad-y")} ${n("module-pad")};
  min-width: 0;
  transition: none;
}
.nc-ui-fx-name {
  margin: 0 0 ${n("module-gap")} 0;
  font-size: ${n("body-size")};
  font-weight: ${n("fx-name-weight")};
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
  gap: ${n("module-gap")};
  margin-bottom: ${n("module-gap")};
  min-width: 0;
}
.nc-ui-fx-hd > .nc-ui-fx-name { margin: 0 auto 0 0; }
/* A filter curve above the row it draws (Peter, 2026-11-07: "In Sampler, the filter slider belongs UNDER the
   graphic"): its 20 Hz and 20 kHz sit on the canvas's bottom edge, so the next row keeps a gap's distance. */
.nc-ui-fx > .nc-field:has(> .nc-canvas[data-nc-paint="filter"]) + .nc-field { margin-top: ${n("module-gap")}; }
/* Fold (onFold): a −/+ after the switch. Folded, the card keeps its header row only; in a console row from 769 px it
   is a narrow column instead (below). It folds and unfolds at once: no motion. */
.nc-ui-fx-hd > [data-nc-fx-hide] { flex: none; }
/* Like a channel strip's (Peter, 2026-11-01: "the minimize icon should be positioned in the same place as the
   instrument channels"): the fold triangle sits in the card's top-left corner, above the name. */
.nc-ui-fx:has(> .nc-ui-fx-hd > [data-nc-fx-hide]) { position: relative; }
.nc-ui-fx-hd > [data-nc-fx-hide] { position: absolute; top: ${n("control-gap")}; left: ${n("control-gap")}; z-index: 1; }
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
  padding: ${n("hairline")};
  border: 0;
  background: transparent;
  color: ${n("text-sub")};
  line-height: 1;
  cursor: pointer;
}
.nc-fold-toggle:hover { color: ${n("text")}; }
.nc-fold-toggle:focus-visible { outline: ${n("focus-width")} solid ${n("focus-ring")}; outline-offset: ${n("hairline")}; }
.nc-fold-tri {
  display: block;
  width: calc(${n("control-gap")} * 1.5);
  height: calc(${n("control-gap")} * 2);
  background: currentColor;
  clip-path: polygon(0 0, 100% 50%, 0 100%);
  transition: transform ${n("motion-press")} ${n("motion-press-easing")};
}
.nc-fold-toggle[aria-expanded="false"] .nc-fold-tri,
.nc-ui-fx-fold > .nc-fold-tri { transform: scaleX(-1); }
.nc-ui-fx-fold > .nc-fold-tri { flex: none; color: ${n("text-sub")}; }
.nc-ui-fx-fold:hover > .nc-fold-tri { color: ${n("text")}; }
.nc-ui-fx-fold { display: none; }
/* A folded card's column width: fx-fold-width, or fx-fold-width-slim for a card with foldSlim (the Studio's send
   returns; Peter, 2026-11-01: "make send effect minimized state 50% thinner"). */
.nc-ui-fx { --nc-fx-fold-w: ${n("fx-fold-width")}; }
.nc-ui-fx[data-nc-fold-slim] { --nc-fx-fold-w: ${n("fx-fold-width-slim")}; }
.nc-ui-fx[data-nc-folded] > :not(.nc-ui-fx-hd, .nc-token-probe) { display: none; }
.nc-ui-fx[data-nc-folded] > .nc-ui-fx-hd { margin-bottom: 0; }
.nc-ui-fx-fold {
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  gap: ${n("module-gap")};
  flex: 1 1 auto;
  width: 100%;
  min-height: 0;
  margin: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: ${n("text-sub")};
  font: inherit;
  cursor: pointer;
  transition: none;
}
.nc-ui-fx-fold:focus-visible { outline: ${n("focus-width")} solid ${n("focus-ring")}; outline-offset: ${n("control-gap")}; }
/* The on/off word as the switch draws it: off text-sub, on text with the accent hairline. */
.nc-ui-fx-fold-state {
  padding-bottom: ${n("control-gap")};
  border-bottom: ${n("hairline")} solid transparent;
  font-size: ${n("label-size")};
  font-weight: ${n("control-weight")};
  letter-spacing: ${n("label-tracking")};
  text-transform: uppercase;
  line-height: ${n("label-leading")};
}
.nc-ui-fx-fold[data-on="true"] .nc-ui-fx-fold-state { color: ${n("text")}; border-bottom-color: ${n("accent")}; }
/* The name read bottom to top (the Studio's instrument spine). */
.nc-ui-fx-fold-name {
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  font-size: ${n("body-size")};
  font-weight: ${n("fx-name-weight")};
  color: ${n("text")};
  white-space: nowrap;
}
.nc-ui-fx-fold:hover .nc-ui-fx-fold-state { color: ${n("text")}; }
/* The slim column (fx-fold-width-slim): the same parts, the on/off word a step smaller so OFF fits with room. */
.nc-ui-fx[data-nc-fold-slim] .nc-ui-fx-fold-state { font-size: ${n("scale-size")}; letter-spacing: 0; }
.nc-ui-fx-visual { display: block; width: 100%; height: ${n("display-height")}; }
/* Level steps (level-steps.js, Gate's strip): a display like the EQ graph's, a column per step (beats a gap apart,
   swing widening the first of each pair), the level a soft bar, the shape's curve in the accent over it, the playing
   step ringed (the accent while locked to Play, quieter while it runs free). Under it the step numbers and the shape
   tabs. A long press opens the shape picker over the step. */
.nc-lsteps { position: relative; min-width: 0; margin-bottom: ${n("control-gap")}; }
.nc-lsteps-plot {
  position: relative;
  display: flex;
  align-items: stretch;
  gap: ${n("slot-gap")};
  height: ${n("level-steps-height")};
  padding: calc(${n("slot-gap")} * 2);
  background: ${n("eq-graph-bg")};
  border-radius: ${n("slot-radius")};
  box-shadow: inset 0 0 0 ${n("hairline")} ${n("divider")};
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
  -webkit-touch-callout: none;
  cursor: ns-resize;
}
.nc-lsteps-plot:focus-visible { outline: ${n("focus-width")} solid ${n("focus-ring")}; outline-offset: ${n("hairline")}; }
.nc-ui-fx[data-nc-max] .nc-lsteps-plot { height: ${n("level-steps-height-max")}; }
.nc-lsteps-step { position: relative; flex: var(--nc-lsteps-grow, 1) 1 0; min-width: 0; border-radius: ${n("slot-radius")}; }
.nc-lsteps-step[data-beat="true"], .nc-lsteps-axis > span[data-beat="true"] { margin-inline-start: calc(${n("beat-gap")} - ${n("slot-gap")}); }
.nc-lsteps-step > svg { position: absolute; inset: 0; width: 100%; height: 100%; display: block; overflow: visible; pointer-events: none; }
.nc-lsteps-level { fill: ${n("level-steps-bar")}; }
.nc-lsteps-env { fill: ${n("level-steps-curve")}; }
.nc-lsteps-top { fill: none; stroke: ${n("level-steps-curve")}; stroke-width: ${n("grid-stroke")}; vector-effect: non-scaling-stroke; }
.nc-lsteps-floor { stroke: ${n("divider")}; stroke-width: ${n("grid-stroke")}; vector-effect: non-scaling-stroke; }
.nc-lsteps-step[data-zero="true"] .nc-lsteps-floor { stroke: ${n("text-sub")}; stroke-dasharray: 2 2; }
/* 1/8T with 16 steps: 13-16 don't play. Dashed and empty, as a step grid's out-of-range steps. */
.nc-lsteps-step[data-out="true"] { box-shadow: inset 0 0 0 ${n("hairline")} ${n("divider")}; }
.nc-lsteps-step[data-out="true"] .nc-lsteps-level, .nc-lsteps-step[data-out="true"] .nc-lsteps-env { fill: transparent; }
.nc-lsteps-step[data-out="true"] .nc-lsteps-top { stroke: ${n("divider")}; }
.nc-lsteps-step[data-playhead="true"] { z-index: 1; outline: ${n("playhead-width")} solid ${n("playhead")}; outline-offset: ${n("playhead-offset")}; }
.nc-lsteps-step[data-playhead="true"][data-locked="false"] { outline-color: ${n("level-steps-free")}; outline-width: ${n("hairline")}; }
.nc-lsteps-step[data-focus="true"] { box-shadow: inset 0 calc(${n("playhead-width")} * -1) 0 0 ${n("focus-ring")}; }
.nc-lsteps-plot:not(:focus-visible) .nc-lsteps-step[data-focus="true"] { box-shadow: none; }
.nc-lsteps[data-on="false"] .nc-lsteps-env, .nc-lsteps[data-on="false"] .nc-lsteps-level { fill: ${n("divider")}; }
.nc-lsteps[data-on="false"] .nc-lsteps-top { stroke: ${n("text-sub")}; }
.nc-lsteps-step[data-dragging="true"]::after {
  content: attr(data-level);
  position: absolute;
  left: 50%;
  bottom: 100%;
  transform: translate(-50%, calc(calc(${n("slot-gap")} * 2) * -1));
  padding: calc(${n("slot-gap")} / 2) calc(${n("slot-gap")} * 2);
  border-radius: ${n("slot-radius")};
  background: ${n("accent")};
  color: ${n("on-accent")};
  font-family: ${n("font-readout")};
  font-size: ${n("readout-size-small")};
  white-space: nowrap;
  pointer-events: none;
}
.nc-lsteps-axis {
  display: flex;
  gap: ${n("slot-gap")};
  padding: ${n("slot-gap")} calc(${n("slot-gap")} * 2) 0;
  font-family: ${n("font-readout")};
  font-size: ${n("slot-font-size")};
  line-height: 1;
  color: ${n("text-sub")};
}
.nc-lsteps-axis > span { flex: var(--nc-lsteps-grow, 1) 1 0; min-width: 0; }
.nc-lsteps-shapes { display: flex; border-bottom: ${n("hairline")} solid ${n("divider")}; margin-top: ${n("control-gap")}; min-width: 0; }
.nc-lsteps-shapes[hidden] { display: none; }
.nc-lsteps-shape, .nc-lsteps-pick > button {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: ${n("slot-gap")};
  border: 0;
  background: transparent;
  color: ${n("text-sub")};
  font-family: ${n("font-ui")};
  font-size: ${n("label-size")};
  cursor: pointer;
  white-space: nowrap;
}
.nc-lsteps-shape { position: relative; flex: 1 1 0; min-width: 0; padding: ${n("slot-gap")} 0 ${n("control-gap")}; }
.nc-lsteps-shape:hover, .nc-lsteps-pick > button:hover { color: ${n("text")}; }
.nc-lsteps-shape[aria-selected="true"] { color: ${n("text")}; }
.nc-lsteps-shape[aria-selected="true"]::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  bottom: calc(${n("hairline")} * -1);
  height: ${n("tab-mark")};
  background: ${n("accent")};
}
.nc-lsteps-shape:focus-visible, .nc-lsteps-pick > button:focus-visible { outline: ${n("focus-width")} solid ${n("focus-ring")}; outline-offset: calc(${n("focus-width")} * -1); }
.nc-lsteps-ico { width: calc(${n("label-size")} * 1.8); height: calc(${n("label-size")} * 0.9); overflow: visible; }
.nc-lsteps-ico path { fill: none; stroke: currentColor; stroke-width: ${n("curve-stroke")}; vector-effect: non-scaling-stroke; }
.nc-lsteps-pick {
  position: absolute;
  z-index: 3;
  top: 0;
  left: var(--nc-lsteps-pick-x, 0);
  display: flex;
  align-items: stretch;
  gap: ${n("slot-gap")};
  padding: calc(${n("slot-gap")} * 2);
  background: ${n("surface-page")};
  border-radius: ${n("slot-radius")};
  box-shadow: 0 0 0 ${n("hairline")} ${n("divider")};
}
.nc-lsteps-pick[hidden] { display: none; }
.nc-lsteps-pick-head { align-self: center; padding: 0 calc(${n("slot-gap")} * 2); font-family: ${n("font-readout")}; font-size: ${n("readout-size-small")}; color: ${n("text-sub")}; white-space: nowrap; }
.nc-lsteps-pick > button { padding: calc(${n("slot-gap")} * 2); border-radius: ${n("slot-radius")}; }
.nc-lsteps-pick > button[aria-checked="true"] { color: ${n("on-accent")}; background: ${n("accent")}; }
@media (pointer: coarse) {
  .nc-lsteps-shape, .nc-lsteps-pick > button { min-height: ${n("target-min")}; justify-content: center; }
  .nc-lsteps-pick > button { min-width: ${n("target-min")}; }
}
/* EQ graph (eq-graph.js): a display at the top of an EQ card. A plot a touch off the card's shade, a hairline frame,
   the spectrum and curve canvases filling it, and one dot per band (its own colour) over them, each a 44 px target. */
.nc-eq { position: relative; min-width: 0; margin-bottom: ${n("control-gap")}; }
.nc-eq-plot {
  position: relative;
  height: ${n("eq-graph-height")};
  background: ${n("eq-graph-bg")};
  border-radius: ${n("slot-radius")};
  box-shadow: inset 0 0 0 ${n("hairline")} ${n("divider")};
}
.nc-eq-plot > canvas { position: absolute; inset: 0; display: block; width: 100%; height: 100%; pointer-events: none; }
.nc-eq-node {
  --nc-eq-tone: ${n("eq-curve")};
  position: absolute;
  width: ${n("eq-node-size")};
  height: ${n("eq-node-size")};
  margin: calc(${n("eq-node-size")} / -2) 0 0 calc(${n("eq-node-size")} / -2);
  border-radius: 50%;
  background: var(--nc-eq-tone);
  box-shadow: 0 0 0 ${n("hairline")} ${n("eq-graph-bg")};
  cursor: grab;
  touch-action: none;
  outline: none;
  z-index: 1;
}
.nc-eq-node[data-tone="1"] { --nc-eq-tone: ${n("eq-band-1")}; }
.nc-eq-node[data-tone="2"] { --nc-eq-tone: ${n("eq-band-2")}; }
.nc-eq-node[data-tone="3"] { --nc-eq-tone: ${n("eq-band-3")}; }
.nc-eq-node[data-tone="4"] { --nc-eq-tone: ${n("eq-band-4")}; }
.nc-eq-node[data-tone="5"] { --nc-eq-tone: ${n("eq-band-5")}; }
/* A selected dot's sliders (Peter, 2026-12-06): the selected-row tint, edge to edge into the module padding as a lane
   row's, with a marker in the dot's own colour. Nothing moves: the inset and the padding cancel. */
[data-nc-eq-linked] {
  margin-inline: calc(-1 * ${n("row-inset")});
  padding-inline: ${n("row-inset")};
  background: ${n("accent-tint")};
  box-shadow: inset ${n("marker-width")} 0 0 var(--nc-eq-tone, ${n("accent")});
}
/* The hit area (target-min), and a soft halo in the band's colour while it is hovered, focused or dragged. */
.nc-eq-node::before {
  content: "";
  position: absolute;
  left: 50%;
  top: 50%;
  width: ${n("target-min")};
  height: ${n("target-min")};
  transform: translate(-50%, -50%);
  border-radius: 50%;
}
.nc-eq-node::after {
  content: "";
  position: absolute;
  inset: calc(${n("control-gap")} * -1.5);
  border-radius: 50%;
  background: color-mix(in srgb, var(--nc-eq-tone) 24%, transparent);
  transform: scale(0);
  transition: transform ${n("motion-press")} ${n("motion-press-easing")};
  pointer-events: none;
}
/* With a mouse the hit area is a little wider than the dot, not the touch target: five bands sit close in a card, and
   a 44 px area let a neighbour's dot take the press (Peter, 2026-11-28). The dot in use comes to the front. */
@media (hover: hover) and (pointer: fine) {
  .nc-eq-node::before { width: calc(${n("eq-node-size")} + ${n("control-gap")} * 2); height: calc(${n("eq-node-size")} + ${n("control-gap")} * 2); }
}
.nc-eq-node:hover, .nc-eq-node[data-active="true"], .nc-eq-node[data-drag="true"] { z-index: 2; }
.nc-eq-node:hover::after, .nc-eq-node[data-active="true"]::after { transform: scale(1); }
.nc-eq-node[data-drag="true"] { cursor: grabbing; }
.nc-eq-node:focus-visible { box-shadow: 0 0 0 calc(${n("hairline")} * 2) ${n("eq-graph-bg")}, 0 0 0 calc(${n("hairline")} * 2 + ${n("focus-width")}) ${n("focus-ring")}; }
.nc-eq[data-on="false"] .nc-eq-node { --nc-eq-tone: ${n("text-sub")}; }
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
  padding: ${n("control-gap")} calc(${n("control-gap")} * 1.5);
  border-radius: ${n("slot-radius")};
  background: ${n("eq-graph-bg")};
  box-shadow: inset 0 0 0 ${n("hairline")} ${n("divider")};
  color: ${n("text")};
  font-size: ${n("label-size")};
  font-weight: ${n("label-weight")};
  letter-spacing: ${n("label-tracking")};
  line-height: ${n("label-leading")};
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
  pointer-events: none;
}
.nc-eq-tip[hidden] { display: none; }
.nc-eq-tip-name { display: inline-flex; align-items: center; gap: ${n("control-gap")}; font-weight: 600; }
.nc-eq-tip-name::before { content: ""; width: ${n("control-gap")}; height: ${n("control-gap")}; border-radius: 50%; background: var(--nc-eq-tone, ${n("eq-curve")}); }
.nc-eq-tip[data-tone="1"] { --nc-eq-tone: ${n("eq-band-1")}; }
.nc-eq-tip[data-tone="2"] { --nc-eq-tone: ${n("eq-band-2")}; }
.nc-eq-tip[data-tone="3"] { --nc-eq-tone: ${n("eq-band-3")}; }
.nc-eq-tip[data-tone="4"] { --nc-eq-tone: ${n("eq-band-4")}; }
.nc-eq-tip[data-tone="5"] { --nc-eq-tone: ${n("eq-band-5")}; }
/* Maximize (controls.js setMax): four corner ticks, out to maximize and in to restore, after the switch. */
.nc-fx-max, .nc-fx-close {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  margin: 0;
  padding: ${n("hairline")};
  border: 0;
  background: transparent;
  color: ${n("text-sub")};
  font: inherit;
  line-height: 1;
  cursor: pointer;
}
.nc-fx-max[hidden] { display: none; }
.nc-fx-max:hover, .nc-fx-close:hover { color: ${n("text")}; }
.nc-fx-max:focus-visible, .nc-fx-close:focus-visible { outline: ${n("focus-width")} solid ${n("focus-ring")}; outline-offset: ${n("hairline")}; }
.nc-fx-close { font-size: ${n("title-size")}; padding-inline: ${n("control-gap")}; }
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
  padding: 0 ${n("hairline")};
  border: 0;
  background: transparent;
  color: ${n("text-sub")};
  font-family: ${n("font-readout")};
  font-size: ${n("body-size")};
  line-height: 1;
  cursor: pointer;
}
.nc-fx-remove::before {
  content: "";
  position: absolute;
  top: 50%;
  left: calc(${n("control-gap")} * -1);
  right: calc(${n("control-gap")} * -1);
  height: max(100%, calc(${n("control-gap")} * 5));
  transform: translateY(-50%);
}
.nc-fx-remove:hover { color: ${n("text")}; }
.nc-fx-remove:focus-visible { outline: ${n("focus-width")} solid ${n("focus-ring")}; outline-offset: ${n("hairline")}; }
.nc-fx-remove[hidden],
.nc-ui-fx[data-nc-folded] > .nc-ui-fx-hd > .nc-fx-remove,
.nc-ui-fx[data-nc-max="over"] > .nc-ui-fx-hd > .nc-fx-remove { display: none; }
.nc-fx-max-icon { position: relative; display: block; width: calc(${n("control-gap")} * 2.5); height: calc(${n("control-gap")} * 2.5); }
.nc-fx-max-icon > i {
  position: absolute;
  width: calc(${n("control-gap")} * 1.1);
  height: calc(${n("control-gap")} * 1.1);
  border: 0 solid currentColor;
  transition: transform ${n("motion-press")} ${n("motion-press-easing")};
}
.nc-fx-max-icon > i:nth-child(1) { left: 0; top: 0; border-left-width: calc(${n("hairline")} * 1.5); border-top-width: calc(${n("hairline")} * 1.5); }
.nc-fx-max-icon > i:nth-child(2) { right: 0; top: 0; border-right-width: calc(${n("hairline")} * 1.5); border-top-width: calc(${n("hairline")} * 1.5); }
.nc-fx-max-icon > i:nth-child(3) { left: 0; bottom: 0; border-left-width: calc(${n("hairline")} * 1.5); border-bottom-width: calc(${n("hairline")} * 1.5); }
.nc-fx-max-icon > i:nth-child(4) { right: 0; bottom: 0; border-right-width: calc(${n("hairline")} * 1.5); border-bottom-width: calc(${n("hairline")} * 1.5); }
.nc-fx-max[aria-pressed="true"] .nc-fx-max-icon > i { transform: rotate(180deg); }
/* Maximized: a taller plot, and the dials in columns under it (row and over). */
.nc-ui-fx[data-nc-max] .nc-eq-plot { height: ${n("eq-graph-height-max")}; }
.nc-ui-fx[data-nc-max="over"],
.nc-module-body[data-nc-layout="console"] .nc-ui-fx[data-nc-max="row"] {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, calc(${n("fx-card-width")} * 0.6)), 1fr));
  column-gap: calc(${n("module-pad")} * 2);
  row-gap: ${n("module-gap")};
  align-content: start;
}
/* Maximized, the dials sit on one line (Peter, 2026-11-01): as many columns as the card has dials (--nc-fx-dials,
   set by controls.js), sharing the width. */
.nc-ui-fx[data-nc-max="over"][style*="--nc-fx-dials"],
.nc-module-body[data-nc-layout="console"] .nc-ui-fx[data-nc-max="row"][style*="--nc-fx-dials"] {
  grid-template-columns: repeat(var(--nc-fx-dials), minmax(0, 1fr));
  column-gap: ${n("module-pad")};
}
.nc-ui-fx[data-nc-max="row"] > :is(.nc-ui-fx-hd, .nc-eq, .nc-ui-more, .nc-ui-fx-fold, .nc-note),
.nc-ui-fx[data-nc-max="over"] > :is(.nc-ui-fx-hd, .nc-eq, .nc-ui-more, .nc-ui-fx-fold, .nc-note) { grid-column: 1 / -1; }
.nc-ui-fx[data-nc-max] > .nc-eq { margin-bottom: ${n("module-gap")}; }
/* Over the modules (an instrument's Hacks column): a panel three module widths wide, in its module, above the rest. */
.nc-module:has(.nc-ui-fx[data-nc-max="over"]) { position: relative; z-index: ${n("eq-panel-layer")}; }
.nc-ui-fx[data-nc-max="over"] {
  position: absolute;
  z-index: ${n("eq-panel-layer")};
  margin: 0;
  box-shadow: 0 0 0 ${n("hairline")} ${n("text-sub")};
}
.nc-fx-ghost { margin-inline: calc(${n("module-pad")} * -1); }
.nc-ui-more > summary {
  display: flex;
  align-items: center;
  padding-block: ${n("control-gap")};
  cursor: pointer;
  font-size: ${n("label-size")};
  font-weight: ${n("label-weight")};
  letter-spacing: ${n("label-tracking")};
  text-transform: uppercase;
  color: ${n("text-sub")};
}
.nc-ui-more > summary:hover { color: ${n("text")}; }
.nc-ui-more > summary:focus-visible { outline: ${n("focus-width")} solid ${n("focus-ring")}; outline-offset: calc(${n("focus-width")} * -1); }
/* Group (group.js): a collapsible run of a module's controls. Its header is the More toggle's look (label style,
   text-sub, hover to text) as a real button: the title with the -/+ mark at the end of its line, and while closed a
   quiet summary on its own line under them, wrapping rather than cut (a narrow column still shows all of it).
   Open or closed at once: no motion. Open, its controls space as the module's own do. */
.nc-group { display: flex; flex-direction: column; gap: ${n("module-pad")}; min-width: 0; }
.nc-group-toggle {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: baseline;
  column-gap: ${n("module-gap")};
  row-gap: ${n("control-gap")};
  width: 100%;
  min-width: 0;
  margin: 0;
  padding: ${n("control-gap")} 0;
  border: 0;
  background: transparent;
  cursor: pointer;
  font-family: ${n("font-ui")};
  font-size: ${n("label-size")};
  font-weight: ${n("label-weight")};
  letter-spacing: ${n("label-tracking")};
  text-transform: uppercase;
  text-align: start;
  color: ${n("text-sub")};
}
.nc-group-toggle:hover { color: ${n("text")}; }
.nc-group-toggle:focus-visible { outline: ${n("focus-width")} solid ${n("focus-ring")}; outline-offset: calc(${n("focus-width")} * -1); }
.nc-group-title { grid-area: 1 / 1; min-width: 0; }
.nc-group-summary {
  grid-area: 2 / 1 / 3 / -1;
  min-width: 0;
  overflow-wrap: anywhere;
  font-family: ${n("font-readout")};
  font-size: ${n("readout-size-small")};
  letter-spacing: normal;
  text-transform: none;
}
.nc-group-mark { grid-area: 1 / 2; font-family: ${n("font-readout")}; }
.nc-group-summary:empty, .nc-group[data-nc-open="true"] .nc-group-summary { display: none; }
.nc-group-body { display: flex; flex-direction: column; gap: ${n("module-pad")}; min-width: 0; }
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
  padding: 0 0 ${n("control-gap")};
  border: 0;
  border-bottom: ${n("hairline")} solid transparent;
  background: transparent;
  cursor: pointer;
  font: inherit;
  font-size: ${n("label-size")};
  font-weight: ${n("control-weight")};
  letter-spacing: ${n("label-tracking")};
  text-transform: uppercase;
  color: ${n("text-sub")};
  transition-property: color, border-color;
  transition-duration: ${n("transition-feedback")};
}
.nc-ui-switch[aria-checked="true"] { color: ${n("text")}; border-bottom-color: ${n("accent")}; }
.nc-ui-switch:hover { color: ${n("text")}; border-bottom-color: ${n("text")}; }
.nc-ui-switch:focus-visible { outline: ${n("focus-width")} solid ${n("focus-ring")}; outline-offset: ${n("control-gap")}; }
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
    width: max(100%, ${n("target-min")});
    height: max(100%, ${n("target-min")});
    transform: translate(-50%, -50%);
  }
  .nc-toggle { overflow: visible; text-overflow: clip; }
  .nc-select { min-height: ${n("target-min")}; }
}
/* A panel (Rhythm's Parameters, under the grid): a page-coloured area, full bleed to the module's sides and
   bottom, a hairline above, a title and what it edits, and its controls in columns from 1024 px. */
.nc-section[data-nc-panel="true"] {
  flex: 1 0 auto;
  margin-inline: calc(${n("module-pad")} * -1);
  margin-bottom: calc(${n("module-pad")} * -1);
  padding: ${n("module-pad")};
  background: ${n("surface-page")};
  border-top: ${n("hairline")} solid ${n("divider")};
}
.nc-panel-hd {
  display: flex;
  align-items: baseline;
  gap: ${n("module-gap")};
  min-width: 0;
}
.nc-panel-title {
  margin: 0;
  font-size: ${n("title-size")};
  font-weight: ${n("title-weight")};
  letter-spacing: ${n("title-tracking")};
  white-space: nowrap;
}
.nc-panel-subject {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-family: ${n("font-readout")};
  font-size: ${n("readout-size-small")};
  color: ${n("text-sub")};
}
.nc-section[data-nc-lane="1"] .nc-panel-subject { color: ${n("rhythm.lane-1")}; }
.nc-section[data-nc-lane="2"] .nc-panel-subject { color: ${n("rhythm.lane-2")}; }
.nc-section[data-nc-lane="3"] .nc-panel-subject { color: ${n("rhythm.lane-3")}; }
.nc-section[data-nc-lane="4"] .nc-panel-subject { color: ${n("rhythm.lane-4")}; }
.nc-panel-body {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: ${n("module-pad")};
  min-width: 0;
}
.nc-canvas {
  width: 100%;
  height: ${n("display-height")};
  display: block;
  background: transparent;
}
.nc-note {
  /* The containing block for its absolute token probe, so overflow: hidden clips the probe after a long note. */
  position: relative;
  margin: 0;
  min-width: 0;
  color: ${n("text-sub")};
  font-family: ${n("font-readout")};
  font-size: ${n("readout-size-small")};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.nc-note[data-nc-tone="danger"] { color: ${n("danger")}; }
.nc-knob {
  width: ${n("knob-size")};
  height: ${n("knob-size")};
  flex: none;
  border-radius: 50%;
  border: ${n("hairline")} solid ${n("divider")};
  background: ${n("surface-page")};
  position: relative;
  padding: 0;
  touch-action: none;
  cursor: pointer;
  transition: none;
}
.nc-knob-mark {
  position: absolute;
  left: 50%;
  top: ${n("control-gap")};
  width: ${n("hairline")};
  height: ${n("control-gap")};
  background: ${n("text")};
  transform-origin: center ${n("module-gap")};
  transform: rotate(calc(var(--knob-turn, 0) * 1deg));
  transition: none;
}
.nc-knob:focus-visible {
  outline: ${n("focus-width")} solid ${n("focus-ring")};
  outline-offset: ${n("hairline")};
}
/* Tabs stay on one line (no height jump); a tab that does not fit gives way with an ellipsis, and its full text stays
   its accessible name. */
.nc-choice-row {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: ${n("control-gap")} ${n("header-gap")};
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
  border-bottom: ${n("hairline")} solid transparent;
  background: transparent;
  color: ${n("text-sub")};
  font-family: ${n("font-readout")};
  font-size: ${n("readout-size-small")};
  padding: ${n("control-gap")} 0;
  cursor: pointer;
  transition: none;
}
/* On touch a tab cut to an ellipsis is still a full target: never narrower or shorter than target-min. */
@media (pointer: coarse) {
  .nc-choice { min-width: ${n("target-min")}; min-height: ${n("target-min")}; }
  /* Tabs that cannot shrink below target-min scroll within their row (no visible scrollbar), never the page. */
  .nc-choice-row { overflow-x: auto; scrollbar-width: none; }
  .nc-choice-row::-webkit-scrollbar { display: none; }
}
/* A captioned row (Gate's Rate in a narrow FX card): the label, then the tabs packed close so short ones never cut. */
.nc-choice-caption { flex: 0 0 auto; margin-inline-end: auto; }
.nc-choice-row[data-nc-caption] { gap: ${n("control-gap")}; margin-bottom: ${n("control-gap")}; }
.nc-choice-row[data-nc-caption] > .nc-choice { flex: 0 0 auto; overflow: visible; }
.nc-choice[aria-selected="true"] {
  color: ${n("text")};
  border-bottom-color: ${n("accent")};
}
.nc-choice:focus-visible {
  outline: ${n("focus-width")} solid ${n("focus-ring")};
  outline-offset: ${n("hairline")};
}
/* Pad grid (NYX): pads as the way in. Empty pads are shaded and say Load; filled pads carry a lane-coloured bar and
   a mini waveform; the selected pad is outlined in the accent. */
.nc-padgrid { position: relative; }
.nc-padgrid-pads { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: ${n("control-gap")}; }
.nc-padgrid-pads[data-nc-columns="4"] { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.nc-padgrid-pad {
  position: relative;
  display: grid;
  grid-template-rows: auto 1fr;
  align-content: start;
  min-width: 0;
  min-height: calc(${n("target-min")} * 1.5);
  padding: ${n("control-gap")} ${n("control-gap")} ${n("control-gap")} calc(${n("control-gap")} * 2);
  border: ${n("hairline")} solid ${n("text-sub")};
  border-radius: ${n("slot-radius")};
  background: transparent;
  color: ${n("text")};
  font-family: ${n("font-ui")};
  font-size: ${n("label-size")};
  text-align: left;
  cursor: pointer;
  -webkit-touch-callout: none;
  user-select: none;
  touch-action: manipulation;
}
.nc-padgrid-pad-bar {
  position: absolute;
  inset-block: ${n("control-gap")};
  inset-inline-start: ${n("hairline")};
  width: ${n("focus-width")};
  background: currentColor;
}
.nc-padgrid-pad-name { justify-self: start; align-self: flex-start; max-width: 100%; font-weight: ${n("control-weight")}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.nc-padgrid-pad-hint { display: none; color: ${n("text-sub")}; font-size: ${n("readout-size-small")}; }
.nc-padgrid-pad-badge {
  position: absolute;
  inset-block-start: ${n("control-gap")};
  inset-inline-end: ${n("control-gap")};
  color: ${n("text-sub")};
  font-family: ${n("font-readout")};
  font-size: ${n("readout-size-small")};
  line-height: 1;
}
.nc-padgrid-pad-badge:empty { display: none; }
.nc-padgrid-pad-wave { width: 100%; height: ${n("slider-pitch")}; align-self: end; }
.nc-padgrid-pad-wave path { fill: currentColor; fill-opacity: 0.35; stroke: currentColor; stroke-width: 0.6; vector-effect: non-scaling-stroke; }
.nc-padgrid-pad[data-nc-lane="1"] :is(.nc-padgrid-pad-bar, .nc-padgrid-pad-wave) { color: ${n("rhythm.lane-1")}; }
.nc-padgrid-pad[data-nc-lane="2"] :is(.nc-padgrid-pad-bar, .nc-padgrid-pad-wave) { color: ${n("rhythm.lane-2")}; }
.nc-padgrid-pad[data-nc-lane="3"] :is(.nc-padgrid-pad-bar, .nc-padgrid-pad-wave) { color: ${n("rhythm.lane-3")}; }
.nc-padgrid-pad[data-nc-lane="4"] :is(.nc-padgrid-pad-bar, .nc-padgrid-pad-wave) { color: ${n("rhythm.lane-4")}; }
.nc-padgrid-pad[data-empty="true"] {
  align-content: center;
  justify-items: center;
  text-align: center;
  padding-inline-start: ${n("control-gap")};
  border-color: ${n("divider")};
  background: ${n("divider")};
  color: ${n("text-sub")};
}
.nc-padgrid-pad[data-empty="true"] .nc-padgrid-pad-name { font-weight: inherit; font-size: ${n("body-size")}; }
.nc-padgrid-pad[data-empty="true"] .nc-padgrid-pad-hint { display: block; }
.nc-padgrid-pad[data-hint="true"] .nc-padgrid-pad-hint { display: block; justify-self: start; max-width: 100%; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.nc-padgrid-pad[data-empty="true"] :is(.nc-padgrid-pad-bar, .nc-padgrid-pad-wave) { display: none; }
.nc-padgrid-pad:hover { border-color: ${n("text")}; }
.nc-padgrid-pad[data-selected="true"] { border-color: ${n("accent")}; box-shadow: inset 0 0 0 ${n("hairline")} ${n("accent")}; }
.nc-padgrid-rename {
  position: absolute;
  z-index: 3;
  min-height: ${n("target-min")};
  padding: 0 ${n("control-gap")};
  border: ${n("hairline")} solid ${n("accent")};
  border-radius: ${n("slot-radius")};
  background: ${n("surface-page")};
  color: ${n("text")};
  font-family: ${n("font-ui")};
  font-size: ${n("label-size")};
  font-weight: ${n("control-weight")};
}
.nc-padgrid-rename:focus-visible { outline: ${n("focus-width")} solid ${n("focus-ring")}; outline-offset: ${n("hairline")}; }
.nc-padgrid-pad[data-dragging="true"] { border-style: dashed; color: ${n("text-sub")}; }
.nc-padgrid-pad[data-drop="true"] { border-style: dashed; border-color: ${n("accent")}; }
.nc-padgrid-pad[data-playing="true"] .nc-padgrid-pad-wave path { fill-opacity: 0.7; }
.nc-padgrid-pad:focus-visible { outline: ${n("focus-width")} solid ${n("focus-ring")}; outline-offset: ${n("hairline")}; }
.nc-slot-row { position: relative; }
.nc-slot-menu {
  position: absolute;
  z-index: 3;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: ${n("control-gap")};
  min-width: ${n("name-width")};
  padding: ${n("control-gap")};
  background: ${n("surface-page")};
  border: ${n("hairline")} solid ${n("divider")};
  color: ${n("text")};
}
.nc-menu-btn {
  display: flex;
  align-items: center;
  min-height: ${n("target-min")};
  border: 0;
  background: transparent;
  color: ${n("text")};
  font-family: ${n("font-readout")};
  font-size: ${n("readout-size-small")};
  text-align: left;
  padding: 0;
  cursor: pointer;
  transition: none;
}
/* 44 px on every pointer (desktop too): a touch band drawn at the 20 px slider pitch; the extra height overlaps the
   gaps, not the rows. */
.nc-field[data-nc-slider] .nc-range {
  height: ${n("target-min")};
  margin-block: calc((${n("slider-pitch")} - ${n("target-min")}) / 2);
}
/* M and S on touch: each a full target-min box (the button paints smaller inside), touching, never overlapping.
   Only on a coarse pointer: on every pointer it made each lane target-min tall on desktop (Rhythm #40). */
@media (pointer: coarse) {
  .nc-ms-wrap { flex-basis: ${n("target-min")}; height: ${n("target-min")}; }
  .nc-ms-wrap + .nc-ms-wrap { margin-inline-start: calc(${n("module-gap")} * -1); }
  /* The ×'s touch target: target-min tall, out to the card's padding on the right; never over maximize. */
  .nc-fx-remove::before { height: max(100%, ${n("target-min")}); right: calc(${n("control-gap")} * -3); }
  .nc-fold-toggle::before {
    content: "";
    position: absolute;
    left: 50%;
    top: 50%;
    width: max(100%, ${n("target-min")});
    height: max(100%, ${n("target-min")});
    transform: translate(-50%, -50%);
  }
  .nc-ms {
    inset: calc((${n("target-min")} - ${n("slider-pitch")}) / 2);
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
  outline: ${n("focus-width")} solid ${n("focus-ring")};
  outline-offset: ${n("hairline")};
}
/* A hit pad grows a control that cannot grow its look to target-min, on every pointer. */
.nc-hit {
  display: block;
  position: absolute;
  pointer-events: auto;
  left: 50%;
  top: 50%;
  width: ${n("target-min")};
  height: ${n("target-min")};
  transform: translate(-50%, -50%);
}
@media (pointer: coarse) {
  .nc-hit { width: ${n("target-min-coarse")}; height: ${n("target-min-coarse")}; }
}
/* nc-ui step editor (openStepEditor): long-press a step for velocity and chance. Sits under the step;
   a bottom sheet at phone widths. Rows are 44 px so the sliders are thumb-sized. */
.nc-step-editor {
  position: fixed;
  z-index: 4;
  display: flex;
  flex-direction: column;
  gap: ${n("module-gap")};
  width: calc(${n("name-width")} * 6);
  max-width: calc(100vw - 2 * ${n("module-gap")});
  padding: ${n("module-gap")};
  background: ${n("surface-page")};
  border: ${n("hairline")} solid ${n("divider")};
  color: ${n("text")};
}
/* The step being edited: a dark ring (as Bass marks its selected pad), full strength, fill unchanged. */
.nc-pad[data-editing="true"], .nc-step-wrap[data-editing="true"] .nc-step {
  outline: ${n("focus-width")} solid ${n("text")};
  outline-offset: ${n("hairline")};
}
.nc-step-editor-scrim[data-placement="sheet"] { z-index: 4; background: ${n("dialog-scrim")}; }
.nc-step-editor[data-placement="sheet"] { z-index: 5; }
.nc-step-editor-head { display: flex; align-items: center; justify-content: space-between; gap: ${n("module-gap")}; }
.nc-step-editor-row {
  display: flex;
  align-items: center;
  gap: ${n("module-gap")};
  min-height: ${n("target-min")};
}
.nc-step-editor-row .nc-label { flex: none; min-width: ${n("name-width")}; }
.nc-step-editor-row .nc-range { flex: 1 1 0; min-width: 0; height: ${n("target-min")}; }
.nc-step-editor-row .nc-readout { flex: none; min-width: ${n("name-width")}; text-align: right; }
.nc-step-editor-done {
  min-width: ${n("target-min")};
  min-height: ${n("target-min")};
  border: 0;
  background: none;
  color: ${n("text")};
  font-family: ${n("font-ui")};
  font-size: ${n("label-size")};
  font-weight: ${n("title-weight")};
  letter-spacing: ${n("label-tracking")};
  text-transform: uppercase;
  cursor: pointer;
  transition: none;
}
.nc-step-editor-done:focus-visible { outline: ${n("focus-width")} solid ${n("focus-ring")}; outline-offset: ${n("hairline")}; }
.nc-step-editor[data-placement="sheet"] {
  left: 0;
  right: 0;
  bottom: 0;
  width: auto;
  max-width: none;
  padding-bottom: calc(${n("module-gap")} + env(safe-area-inset-bottom));
  border-width: ${n("hairline")} 0 0;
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
  gap: ${n("toast-gap")};
  max-width: calc(100vw - 2 * ${n("toast-offset")});
  min-height: ${n("toast-target")};
  padding: 0 0 0 ${n("toast-pad-x")};
  border-radius: ${n("toast-radius")};
  background: ${n("toast-bg")};
  color: ${n("toast-text")};
  font-family: ${n("font-ui")};
  font-size: ${n("toast-font-size")};
  line-height: ${n("label-leading")};
  white-space: nowrap;
  pointer-events: auto;
  opacity: 0;
  transition: opacity ${n("motion-fade")} ${n("motion-fade-easing")};
}
.nc-ui-toast[data-placement="bottom"] { bottom: calc(${n("toast-offset")} + env(safe-area-inset-bottom)); }
.nc-ui-toast[data-placement="top"] { top: calc(${n("toast-offset")} + env(safe-area-inset-top)); }
/* In the Studio (html[data-nc-hosted]) the frame is as tall as its page: toasts and sheets keep to the part you can
   see, which the Studio writes as --nc-host-top / --nc-host-bottom. */
html[data-nc-hosted] .nc-ui-toast[data-placement="bottom"] { bottom: calc(var(--nc-host-bottom, 0px) + ${n("toast-offset")}); }
html[data-nc-hosted] .nc-ui-toast[data-placement="top"] { top: calc(var(--nc-host-top, 0px) + ${n("toast-offset")}); }
html[data-nc-hosted] .nc-step-editor[data-placement="sheet"] { bottom: var(--nc-host-bottom, 0px); }
.nc-ui-toast[data-placement="anchor"] { position: absolute; transform: none; }
.nc-ui-toast[data-state="open"] { opacity: 1; }
.nc-ui-toast[data-state="closing"] {
  opacity: 0;
  pointer-events: none;
  transition: opacity ${n("motion-fade-out")} ${n("motion-fade-out-easing")};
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
  padding: calc(${n("toast-pad-x")} / 2) calc(${n("toast-pad-x")} * 0.75);
  border-radius: ${n("toast-radius")};
  background: ${n("toast-bg")};
  color: ${n("toast-text")};
  font-family: ${n("font-ui")};
  font-size: ${n("toast-font-size")};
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
  min-width: ${n("toast-target")};
  min-height: ${n("toast-target")};
  padding: 0 ${n("toast-pad-x")};
  border: 0;
  background: none;
  color: ${n("toast-action")};
  font: inherit;
  font-weight: ${n("title-weight")};
  letter-spacing: ${n("label-tracking")};
  text-transform: uppercase;
  cursor: pointer;
  transition: none;
}
.nc-ui-toast-action:focus-visible {
  outline: ${n("focus-width")} solid ${n("toast-action")};
  outline-offset: calc(-2 * ${n("focus-width")});
}
.nc-ui-toast-live {
  position: absolute;
  width: ${n("hairline")};
  height: ${n("hairline")};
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
  margin-inline: calc(${n("module-pad")} * -1);
  margin-bottom: calc(${n("module-pad")} * -1);
  border-top: ${n("hairline")} solid ${n("divider")};
}
.nc-module-body[data-nc-layout="console"] > .nc-section { gap: 0; padding-top: ${n("stack-card-pad-y")}; }
.nc-module-body[data-nc-layout="console"] > [data-nc-area="strips"] {
  grid-area: strips;
  flex-direction: row;
  align-items: flex-start;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scrollbar-width: thin;
  padding-inline: ${n("module-pad")} ${n("control-gap")};
  /* The strips run the full height (their own padding): no band above or below them. */
  padding-block: 0;
  /* The channel strips sit on the master's shade (Peter, 2026-10-30): the lightest step of the stack. */
  background: ${n("module-bg-stack-1")};
  ${te("text-sub")}: ${n("module-sub-stack-1")};
  ${te("divider")}: ${n("module-div-stack-1")};
  ${te("slider-track")}: ${n("module-div-stack-1")};
}
/* The fx area is as wide as the cards it shows (Peter, 2026-11-01: "Weird empty slot next to Master slider"): one
   column per shown card, none held empty, so the master sits right after the last card and the strips area (the
   flexible column) takes the rest. A paged area keeps three cards' width (below). */
.nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"] {
  grid-area: fx;
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: ${n("fx-card-width")};
  align-items: stretch;
  padding-top: 0;
}
/* An optional meters section (the Studio's VU meters): after the FX cards, just left of the master, on the master's
   shade with a hairline between them. Without one the column is empty. */
.nc-module-body[data-nc-layout="console"] > [data-nc-area="meters"] {
  grid-area: meters;
  padding: ${n("stack-card-pad-y")} ${n("module-pad")} ${n("module-pad")};
  border-inline-end: ${n("hairline")} solid ${n("module-div-stack-1")};
  background: ${n("module-bg-stack-1")};
  ${te("text-sub")}: ${n("module-sub-stack-1")};
  ${te("divider")}: ${n("module-div-stack-1")};
  ${te("slider-track")}: ${n("module-div-stack-1")};
}
.nc-module-body[data-nc-layout="console"] > [data-nc-area="master"] {
  grid-area: master;
  align-items: center;
  padding-inline: ${n("control-gap")} ${n("module-pad")};
  padding-bottom: ${n("module-pad")};
  background: ${n("module-bg-stack-1")};
  ${te("text-sub")}: ${n("module-sub-stack-1")};
  ${te("divider")}: ${n("module-div-stack-1")};
  ${te("slider-track")}: ${n("module-div-stack-1")};
}
.nc-module-body[data-nc-layout="console"] .nc-ui-fx {
  margin: 0;
  padding: ${n("stack-card-pad-y")} ${n("module-pad")} ${n("module-pad")};
  ${te("text-sub")}: inherit;
  ${te("divider")}: inherit;
  ${te("slider-track")}: inherit;
}
.nc-module-body[data-nc-layout="console"] .nc-ui-fx[data-nc-depth="1"] { --nc-fx-card-bg: ${n("module-bg-adjacent-2")}; background: var(--nc-fx-card-bg); }
.nc-module-body[data-nc-layout="console"] .nc-ui-fx[data-nc-depth="2"] { --nc-fx-card-bg: ${n("module-bg-adjacent-3")}; background: var(--nc-fx-card-bg); }
.nc-module-body[data-nc-layout="console"] .nc-ui-fx[data-nc-depth="3"] { --nc-fx-card-bg: ${n("module-bg-adjacent-4")}; background: var(--nc-fx-card-bg); }
/* In the console a card is a column: a select row gets the same space under it as a slider row. */
.nc-module-body[data-nc-layout="console"] .nc-ui-fx { display: flex; flex-direction: column; gap: ${n("module-gap")}; }
.nc-module-body[data-nc-layout="console"] .nc-ui-fx > .nc-field:not([data-nc-slider]) { padding-bottom: ${n("module-gap")}; }
/* More's rows keep the same leading as the card's own (Peter, 2026-12-11: "the MORE section ... is way too tightly
   designed. Put more vertical space between all the adjusters and dropdown"): a gap under its label and between every
   row, and a dropdown keeps the gap under it, as above. */
.nc-module-body[data-nc-layout="console"] .nc-ui-fx > .nc-ui-more > :not(summary) { margin-top: ${n("module-gap")}; }
.nc-module-body[data-nc-layout="console"] .nc-ui-fx > .nc-ui-more > .nc-field:not([data-nc-slider]) { padding-bottom: ${n("module-gap")}; }
/* Folded cards in a console row (769 px up): a narrow column, the whole column one button. Once any card is folded the
   fx area is a row of its cards' own widths, so the strips get the room back. */
@media (min-width: 769px) {
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"]:has(> .nc-ui-fx[data-nc-folded]) {
    display: flex;
    flex-direction: row;
    align-items: stretch;
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"]:has(> .nc-ui-fx[data-nc-folded]) > .nc-ui-fx { flex: none; width: ${n("fx-card-width")}; }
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
    width: calc(${n("fx-card-width")} * 3);
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"] > .nc-ui-fx[data-nc-max="row"] { grid-column: span 3; }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"]:has(> .nc-ui-fx[data-nc-folded]) > .nc-ui-fx[data-nc-max="row"][data-nc-max="row"] {
    width: calc(${n("fx-card-width")} * 3);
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
    scroll-padding-top: var(--nc-fx-pin-h, ${n("module-gap")});
    /* The foot shade (scroll) shows while there is more below; the card's own colour at the end of its content (local)
       covers it once scrolled to the end, or when nothing overflows. */
    background-image:
      linear-gradient(transparent, var(--nc-fx-card-bg) 70%),
      linear-gradient(transparent, ${n("divider")});
    background-position: bottom, bottom;
    background-size: 100% calc(${n("module-gap")} * 3), 100% ${n("module-gap")};
    background-repeat: no-repeat;
    background-attachment: local, scroll;
  }
  /* The pinned header (or bare name) holds the card's top padding, so nothing scrolls by above it; its fold triangle
     keeps its corner (the header is its containing block now, edge to edge). */
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"]:not(:has(> .nc-ui-fx[data-nc-max="row"])) > .nc-ui-fx:not([data-nc-folded]) > :is(.nc-ui-fx-hd, .nc-ui-fx-name) {
    position: sticky;
    top: 0;
    z-index: 2;
    margin: 0 calc(${n("module-pad")} * -1) calc(${n("module-gap")} * -1);
    padding: ${n("stack-card-pad-y")} ${n("module-pad")} calc(${n("module-gap")} * 2);
    background-color: var(--nc-fx-card-bg);
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"]:not(:has(> .nc-ui-fx[data-nc-max="row"])) > .nc-ui-fx:not([data-nc-folded]) > .nc-eq {
    position: sticky;
    top: var(--nc-fx-hd-h, 0);
    z-index: 1;
    margin-bottom: 0;
    padding-bottom: ${n("control-gap")};
    background-color: var(--nc-fx-card-bg);
    /* The card's colour out to its edges beside the graph (no spread: nothing below it is covered). */
    box-shadow: calc(${n("module-pad")} * -1) 0 0 var(--nc-fx-card-bg), ${n("module-pad")} 0 0 var(--nc-fx-card-bg);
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
    padding-top: ${n("target-min")};
  }
  /* No card folded on this page: three cards' width, a part-filled last page too, so the strips never shift. */
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"][data-nc-paged]:not(:has(> .nc-ui-fx[data-nc-folded]:not([data-nc-off-page]))) {
    min-width: calc(${n("fx-card-width")} * 3);
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"][data-nc-paged] > .nc-ui-fx { flex: none; width: ${n("fx-card-width")}; }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="fx"][data-nc-paged] > .nc-ui-fx[data-nc-off-page][data-nc-off-page][data-nc-off-page] {
    order: -1;
    flex: none;
    width: ${n("fx-card-width")};
    margin-inline-end: calc(${n("fx-card-width")} * -1);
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
    gap: ${n("module-gap")};
    height: ${n("target-min")};
  }
}
/* A chevron button: a full target, a square outline like Moves' buttons, the chevron in ink so it reads at a glance.
   At an end it stays focusable (aria-disabled) and dims by colour. */
.nc-fx-page-btn {
  display: grid;
  place-items: center;
  flex: none;
  width: ${n("target-min")};
  height: ${n("target-min")};
  margin: 0;
  padding: 0;
  border: ${n("hairline")} solid ${n("text-sub")};
  border-radius: ${n("slot-radius")};
  background: transparent;
  color: ${n("text")};
  cursor: pointer;
}
.nc-fx-page-btn:hover:not([aria-disabled="true"]) { border-color: ${n("text")}; }
.nc-fx-page-btn:focus-visible { outline: ${n("focus-width")} solid ${n("focus-ring")}; outline-offset: ${n("hairline")}; }
.nc-fx-page-btn[aria-disabled="true"] { color: ${n("divider")}; border-color: ${n("divider")}; cursor: default; }
.nc-fx-page-icon {
  display: block;
  width: calc(${n("control-gap")} * 2.5);
  height: calc(${n("control-gap")} * 2.5);
  border-style: solid;
  border-color: currentColor;
  border-width: calc(${n("hairline")} * 2) calc(${n("hairline")} * 2) 0 0;
  transform: translateX(calc(${n("control-gap")} * -0.5)) rotate(45deg);
}
.nc-fx-page-btn[data-nc-fx-page="prev"] .nc-fx-page-icon { transform: translateX(calc(${n("control-gap")} * 0.5)) rotate(-135deg); }
.nc-fx-page-count {
  font-size: ${n("label-size")};
  font-weight: ${n("label-weight")};
  letter-spacing: ${n("label-tracking")};
  font-variant-numeric: tabular-nums;
  color: ${n("text")};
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
  --nc-strip-ms-row: ${n("slider-pitch")};
  --nc-strip-knob-row: calc(${n("knob-size")} + ${n("control-gap")} + ${n("label-size")} * ${n("label-leading")});
  position: relative;
  flex: none;
  width: ${n("strip-width")};
  display: grid;
  grid-template-columns: ${n("control-gap")} minmax(0, 1fr) ${n("control-gap")};
  /* Name, Inserts, M/S, sends, pan, the fader body, the readout. */
  grid-template-rows: auto ${n("slider-pitch")} var(--nc-strip-ms-row) var(--nc-strip-knob-row) var(--nc-strip-knob-row) auto auto;
  grid-template-areas: ". hd ." ". hacks ." "ms ms ms" ". sends ." ". pan ." ". body ." ". db .";
  justify-items: center;
  row-gap: ${n("module-gap")};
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
  .nc-strip { --nc-strip-ms-row: ${n("target-min")}; }
}
/* sendsHidden: no sends row (the host's "hide the sends"); give it to every strip so their rows still line up. */
.nc-strip[data-nc-sends-hidden] {
  grid-template-rows: auto ${n("slider-pitch")} var(--nc-strip-ms-row) var(--nc-strip-knob-row) auto auto;
  grid-template-areas: ". hd ." ". hacks ." "ms ms ms" ". pan ." ". body ." ". db .";
}
.nc-strip[data-nc-sends-hidden] > .nc-strip-sends { display: none; }
.nc-strip + .nc-strip { border-inline-start: ${n("hairline")} solid ${n("divider")}; }
/* Channel strips alternate light and dark grey, full height, so a row of identical strips reads apart (Peter,
   2026-10-30); the master keeps the module's shade. */
.nc-strip:not([data-nc-master]) { --nc-strip-ground: var(--nc-strip-shade, ${n("strip-bg")}); background: var(--nc-strip-ground); }
.nc-strip:not([data-nc-master]):nth-child(even of .nc-strip:not([data-nc-master])) { --nc-strip-ground: var(--nc-strip-shade, ${n("strip-alt-bg")}); }
/* A shade a player picked (shade, 1-8; Peter, 2026-11-04): one of eight neutral greys (strip-shade-1..8), in place of
   the alternation. 1 and 2 are the alternation's own greys. On the darker four (5-8) the Inserts word at rest takes
   text-sub, so it keeps its contrast (the lighter hacks grey falls to 2.2:1 there). */
${[1,2,3,4,5,6,7,8].map(o=>`.nc-strip[data-nc-shade="${o}"] { --nc-strip-shade: ${n(`strip-shade-${o}`)}; }`).join(`
`)}
/* A compact knob's centre is the strip's own grey (--nc-strip-ground), not the page's, so it never shows as a dot. On
   3-8 the M and S hairline is mixed from the strip's grey (strip-divider vanishes on the middle greys, and reads as a
   light box on the darkest). */
.nc-strip[data-nc-shade]:not([data-nc-shade="1"]):not([data-nc-shade="2"]):not([data-nc-master]) > .nc-strip-ms { ${te("divider")}: color-mix(in oklab, ${n("text-sub")} 30%, var(--nc-strip-shade)); }
/* …and the knob rings' and the meter's unlit track, which (div-0) vanishes on the middle light greys. */
.nc-strip[data-nc-shade]:not([data-nc-shade="1"]):not([data-nc-shade="2"]):not([data-nc-master]) { ${te("meter-track")}: color-mix(in oklab, ${n("text-sub")} 30%, var(--nc-strip-shade)); }
.nc-strip:is([data-nc-shade="5"], [data-nc-shade="6"], [data-nc-shade="7"], [data-nc-shade="8"]) .nc-hacks:not([aria-pressed="true"]) { color: ${n("text-sub")}; }
.nc-strip:is([data-nc-shade="5"], [data-nc-shade="6"], [data-nc-shade="7"], [data-nc-shade="8"]) .nc-hacks:not([aria-pressed="true"]):hover { color: ${n("text")}; }
/* The strip menu (onShade): a small sheet under the grip, or where the name was right-clicked: "Shade", a row of Auto
   and the eight swatches (the picked one ringed in ink), then Move left / Move right with their keys. Over the page,
   so it never shifts the layout; page ground and a hairline (the kit draws no shadows). */
.nc-strip-menu {
  position: fixed;
  z-index: 20;
  display: flex;
  flex-direction: column;
  gap: ${n("control-gap")};
  min-width: calc(${n("strip-width")} * 2.5);
  padding: calc(${n("control-gap")} * 2) calc(${n("control-gap")} * 2.5);
  border: ${n("hairline")} solid ${n("divider")};
  border-radius: ${n("slot-radius")};
  background: ${n("surface-page")};
  color: ${n("text")};
  font-size: ${n("label-size")};
}
.nc-strip-menu-title { color: ${n("text-sub")}; font-weight: ${n("label-weight")}; letter-spacing: ${n("label-tracking")}; text-transform: uppercase; }
.nc-strip-menu-shades { display: flex; gap: ${n("control-gap")}; margin-bottom: ${n("control-gap")}; }
.nc-strip-menu-shades > button {
  flex: none;
  min-width: calc(${n("control-gap")} * 4.5);
  height: calc(${n("control-gap")} * 4.5);
  margin: 0;
  padding: 0 ${n("hairline")};
  border: ${n("hairline")} solid ${n("divider")};
  border-radius: ${n("slot-radius")};
  background: var(--nc-swatch, transparent);
  color: ${n("text-sub")};
  font: inherit;
  font-size: ${n("scale-size")};
  cursor: pointer;
}
.nc-strip-menu-shades > button[aria-checked="true"] { outline: calc(${n("hairline")} * 2) solid ${n("text")}; outline-offset: ${n("hairline")}; color: ${n("text")}; }
.nc-strip-menu-shades > button:focus-visible { outline: ${n("focus-width")} solid ${n("focus-ring")}; outline-offset: ${n("hairline")}; }
.nc-strip-menu-item {
  display: flex;
  justify-content: space-between;
  gap: calc(${n("control-gap")} * 3);
  margin: 0;
  padding: ${n("control-gap")} 0;
  border: 0;
  border-top: ${n("hairline")} solid ${n("divider")};
  background: transparent;
  color: ${n("text")};
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.nc-strip-menu-item:disabled { color: ${n("text-sub")}; cursor: default; }
.nc-strip-menu-item > kbd { font: inherit; color: ${n("text-sub")}; }
.nc-strip-menu-item:focus-visible { outline: ${n("focus-width")} solid ${n("focus-ring")}; outline-offset: calc(${n("focus-width")} * -1); }
@media (pointer: coarse) {
  .nc-strip-menu-shades > button { min-width: calc(${n("target-min")} * 0.7); height: calc(${n("target-min")} * 0.7); }
  .nc-strip-menu-item { min-height: ${n("target-min")}; align-items: center; }
}
.nc-module-body[data-nc-layout="console"] > [data-nc-area="strips"] > .nc-strip {
  align-self: stretch;
  padding-block: ${n("stack-card-pad-y")} ${n("module-pad")};
}
.nc-module-body[data-nc-layout="console"] > [data-nc-area="strips"] > .nc-strip-add { margin-block: ${n("stack-card-pad-y")} ${n("module-pad")}; }
.nc-strip[data-nc-master] { width: ${n("strip-width-master")}; }
/* Name row: the name, and the remove × when the strip can be removed. */
.nc-strip-hd { display: flex; align-items: baseline; justify-content: center; gap: ${n("control-gap")}; max-width: 100%; min-width: 0; }
.nc-strip-remove {
  position: relative;
  flex: none;
  padding: 0;
  border: 0;
  background: transparent;
  color: ${n("text-sub")};
  font-family: ${n("font-readout")};
  font-size: ${n("label-size")};
  line-height: 1;
  cursor: pointer;
  transition-property: color;
  transition-duration: ${n("transition-feedback")};
}
.nc-strip-remove::before { content: ""; position: absolute; inset: calc(${n("control-gap")} * -1); }
.nc-strip-remove:hover { color: ${n("danger")}; }
.nc-strip-remove:focus-visible { outline: ${n("focus-width")} solid ${n("focus-ring")}; outline-offset: ${n("hairline")}; }
.nc-strip-name {
  min-width: 0;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: ${n("label-size")};
  font-weight: ${n("label-weight")};
  letter-spacing: ${n("label-tracking")};
  text-transform: uppercase;
  color: ${n("text")};
}
.nc-strip[data-silent="true"] .nc-strip-name, .nc-strip[data-silent="true"] .nc-strip-db { color: ${n("text-sub")}; }
/* Minimize (onFold): the fold triangle in the top-left corner, above the name; the name row and its × as before, so a
   minimize click can't land on remove. Folded, the strip is a narrow column on the same rows (meters still line up): the
   ◀ in the corner, the name row kept but unseen, M and S stacked over the Inserts and M/S rows, then the name read bottom to top under a small mark in the
   fader cap's colour (one button, the FX fold's look) beside a thin meter. At once: no motion. */
/* The triangle sits in the strip's top-left corner, above the name; folded, centred over the column. */
.nc-strip > [data-nc-strip-hide] { position: absolute; top: ${n("control-gap")}; left: ${n("control-gap")}; z-index: 1; }
.nc-strip[data-nc-folded] > [data-nc-strip-hide] { left: 50%; transform: translateX(-50%); }
/* Move (onMove): a grip of six dots in the top-right corner, across from the triangle, in text-sub (ink on hover), so a
   strip says it can be dragged. touch-action none: a drag from the grip moves the strip at once on touch, never the
   page. Not on a folded strip (its column is the handle there). */
.nc-strip > [data-nc-strip-grip] {
  position: absolute;
  top: ${n("control-gap")};
  right: ${n("control-gap")};
  /* Over the next strip's fold triangle, whose touch target reaches back across the strips' edge. */
  z-index: 2;
  display: inline-flex;
  margin: 0;
  padding: ${n("hairline")};
  border: 0;
  background: transparent;
  color: ${n("text-sub")};
  line-height: 1;
  cursor: grab;
  touch-action: none;
}
.nc-strip > [data-nc-strip-grip]:hover { color: ${n("text")}; }
.nc-strip > [data-nc-strip-grip]:active { cursor: grabbing; }
.nc-strip > [data-nc-strip-grip]:focus-visible { outline: ${n("focus-width")} solid ${n("focus-ring")}; outline-offset: ${n("hairline")}; }
.nc-strip-grip-dots {
  display: block;
  width: calc(${n("control-gap")} * 1.5);
  height: calc(${n("control-gap")} * 2.25);
  background: radial-gradient(circle, currentColor ${n("hairline")}, transparent calc(${n("hairline")} * 1.5)) 0 0 / calc(${n("control-gap")} * 0.75) calc(${n("control-gap")} * 0.75);
}
.nc-strip[data-nc-folded] > [data-nc-strip-grip] { display: none; }
@media (pointer: coarse) {
  .nc-strip > [data-nc-strip-grip]::before {
    content: "";
    position: absolute;
    right: calc(${n("control-gap")} * -1);
    top: calc(${n("control-gap")} * -1);
    width: calc(${n("target-min")} / 2);
    height: calc(${n("target-min")} / 2);
  }
}
/* Folded: no gutters, and M and S take the Inserts, M/S and sends rows (sends hidden: the pan row) as one area, so the
   two fit stacked at full size with the rows unchanged. */
.nc-strip[data-nc-folded] {
  width: ${n("strip-fold-width")};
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
  grid-template-rows: auto var(--nc-strip-knob-row) ${n("slider-pitch")} var(--nc-strip-ms-row) var(--nc-strip-knob-row) var(--nc-strip-knob-row) auto auto;
  grid-template-areas: ". hd ." ". trim ." ". hacks ." "ms ms ms" ". sends ." ". pan ." ". body ." ". db .";
}
.nc-strip[data-nc-trim][data-nc-sends-hidden] {
  grid-template-rows: auto var(--nc-strip-knob-row) ${n("slider-pitch")} var(--nc-strip-ms-row) var(--nc-strip-knob-row) auto auto;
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
  grid-auto-columns: ${n("slider-pitch")};
  grid-auto-rows: ${n("slider-pitch")};
  gap: ${n("module-gap")};
  align-self: start;
  justify-self: center;
}
/* Touch: each folded M and S as wide as the column and target-min tall, touching (after the rule above, so it wins). */
@media (pointer: coarse) {
  .nc-strip[data-nc-folded] > .nc-strip-ms { grid-auto-columns: minmax(0, 1fr); grid-auto-rows: ${n("target-min")}; gap: 0; justify-self: stretch; }
}
.nc-strip[data-nc-folded] > .nc-strip-body {
  grid-template-columns: auto auto;
  column-gap: ${n("control-gap")};
}
.nc-strip[data-nc-folded] .nc-strip-body > .nc-strip-fold { display: flex; grid-column: 1; grid-row: 1 / span 2; width: auto; }
.nc-strip[data-nc-folded] .nc-strip-body > .nc-meter { grid-column: 2; }
.nc-strip[data-nc-folded] .nc-meter-bar { width: ${n("control-gap")}; }
.nc-strip-fold { gap: ${n("control-gap")}; }
.nc-strip-fold > .nc-ui-fx-fold-name { font-size: ${n("label-size")}; font-weight: ${n("label-weight")}; letter-spacing: ${n("label-tracking")}; text-transform: uppercase; }
.nc-strip[data-silent="true"] .nc-strip-fold > .nc-ui-fx-fold-name { color: ${n("text-sub")}; }
/* Folded with a pan: a tiny track with a dot where the pan sits (--nc-strip-pan, −1..1). */
.nc-strip-fold-pan {
  position: relative;
  flex: none;
  width: ${n("fader-cap-height")};
  height: ${n("control-gap")};
  background: linear-gradient(${n("divider")}, ${n("divider")}) center / 100% ${n("hairline")} no-repeat;
}
.nc-strip-fold-pan[hidden] { display: none; }
.nc-strip-fold-pan::after {
  content: "";
  position: absolute;
  top: 0;
  left: calc((var(--nc-strip-pan, 0) + 1) / 2 * (100% - ${n("control-gap")}));
  width: ${n("control-gap")};
  height: ${n("control-gap")};
  border-radius: 50%;
  background: ${n("text-sub")};
}
.nc-strip-fold-cap {
  flex: none;
  width: ${n("fader-cap-height")};
  height: ${n("control-gap")};
  background: var(--nc-strip-cap, ${n("fader-cap")});
}
/* M and S: an explicit two-column grid (never flex with overlapping margins), centred at the slider pitch; on touch
   it fills the strip's full width (the gutters too), two target-min boxes side by side, touching, nothing past the
   strip's edges. The kit's hit pads take any width short of target-min (the divider hairline) outward. */
.nc-strip-ms {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: ${n("slider-pitch")};
  grid-template-rows: ${n("slider-pitch")};
  column-gap: ${n("control-gap")};
  justify-self: center;
  align-self: start;
}
.nc-strip > .nc-strip-ms > .nc-ms-wrap { margin: 0; width: auto; }
/* The master's Sends button (onSendsView): Inserts' twin in the M/S row, the strip's width, the slider pitch tall. */
.nc-strip > .nc-strip-ms:has(> .nc-sends-view-wrap) { grid-auto-columns: minmax(0, 1fr); justify-self: stretch; }
.nc-strip > .nc-strip-ms > .nc-sends-view-wrap { grid-column: 1 / -1; height: ${n("slider-pitch")}; }
.nc-strip > .nc-strip-ms > .nc-sends-view-wrap > .nc-sends-view { inset-inline: ${n("control-gap")}; width: auto; }
@media (pointer: coarse) {
  .nc-strip-ms { grid-auto-columns: minmax(0, 1fr); grid-template-rows: ${n("target-min")}; column-gap: 0; justify-self: stretch; }
}
/* M and S on a channel strip: the kit's outlined squares, their hairline the one for the strip's own shade
   (strip-divider). The console's body hands its stack-1 hairline down, a near match for the light strip (gone there)
   but lighter than the alternate one (a light box there), so M and S showed boxes on every other strip only. */
.nc-strip:not([data-nc-master]) > .nc-strip-ms { ${te("divider")}: ${n("strip-divider")}; }
/* Hacks: a full-width toggle above M and S, in mixed case and a lighter grey (Peter); pressed while the console's fx area shows this strip's stack. */
.nc-strip-hacks { display: flex; width: 100%; height: ${n("slider-pitch")}; }
.nc-hacks-wrap { position: relative; flex: 1 1 auto; height: ${n("slider-pitch")}; }
.nc-hacks {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  padding: 0;
  /* A light outline at rest, the same on every strip (Peter, 2026-11-01: the box only says the stack has effects):
     text-sub at 50% over the strip hairline; text-sub on hover, so it still reads as a button. */
  border: ${n("hairline")} solid color-mix(in oklab, ${n("text-sub")} 50%, ${n("strip-divider")});
  border-radius: ${n("slot-radius")};
  background: transparent;
  color: ${n("strip-hacks-text")};
  font-size: ${n("label-size")};
  font-weight: ${n("label-weight")};
  /* Stated, not left out: an older bundled copy of the kit (an app's fallback layer) set uppercase and tracking. */
  letter-spacing: normal;
  text-transform: none;
  cursor: pointer;
  transition: none;
}
.nc-hacks:hover { color: ${n("text")}; border-color: ${n("text-sub")}; }
/* hacksEmpty (no effects in the stack): the plain word, no box, hover too; still a button with its focus ring. */
.nc-hacks[data-nc-empty]:not([aria-pressed="true"]) { border-color: transparent; }
.nc-hacks[aria-pressed="true"] {
  background: ${n("fader-cap-master")};
  border-color: ${n("fader-cap-master")};
  color: ${n("surface-page")};
}
.nc-hacks:focus-visible { outline: ${n("focus-width")} solid ${n("focus-ring")}; outline-offset: ${n("hairline")}; }
.nc-strip-sends { display: flex; align-items: flex-start; gap: ${n("module-gap")}; }
/* Pan: one compact bipolar knob, centred, in its own row (empty on the master, so the faders line up). */
.nc-strip-pan { display: flex; justify-content: center; align-items: flex-start; }
.nc-field[data-nc-compact] {
  flex-direction: column-reverse;
  align-items: center;
  gap: ${n("control-gap")};
}
.nc-field[data-nc-compact] .nc-label { min-width: 0; line-height: ${n("label-leading")}; }
.nc-field[data-nc-compact] .nc-readout { display: none; }
/* A compact knob draws its amount: a ring over its 270° travel, filled in the meter blue up to the value. */
.nc-field[data-nc-compact] .nc-knob {
  border: 0;
  background:
    radial-gradient(closest-side, var(--nc-strip-ground, ${n("surface-page")}) 70%, transparent 72%),
    conic-gradient(from 225deg, ${n("meter-fill")} calc(var(--knob-turn, 0) * 1deg), ${n("meter-track")} 0 270deg, transparent 0);
}
/* A bipolar knob (pan) fills from the top of its travel (the centre) to the value, either way. */
.nc-field[data-nc-compact][data-nc-bipolar] .nc-knob {
  background:
    radial-gradient(closest-side, var(--nc-strip-ground, ${n("surface-page")}) 70%, transparent 72%),
    conic-gradient(from 225deg, ${n("meter-track")} calc(var(--knob-from, 135) * 1deg), ${n("meter-fill")} 0 calc(var(--knob-to, 135) * 1deg), ${n("meter-track")} 0 270deg, transparent 0);
}
/* Its value ("C", "L 30") shows in the label's place while hovered, focused or dragged; no motion. */
.nc-field[data-nc-compact][data-nc-bipolar] .nc-readout {
  order: -1;
  flex: none;
  width: auto;
  min-width: max-content;
  max-width: none;
  text-align: center;
  font-size: ${n("label-size")};
  line-height: ${n("label-leading")};
  white-space: nowrap;
}
.nc-field[data-nc-compact][data-nc-bipolar]:is(:hover, :focus-within, [data-nc-dragging]) .nc-label { display: none; }
.nc-field[data-nc-compact][data-nc-bipolar]:is(:hover, :focus-within, [data-nc-dragging]) .nc-readout { display: block; }
/* Its mark starts at the bottom of the travel (7:30) and turns 270° to 4:30, along the ring. */
.nc-field[data-nc-compact] .nc-knob-mark { transform: rotate(calc((var(--knob-turn, 0) - 135) * 1deg)); }
.nc-strip-body {
  display: grid;
  grid-template-columns: ${n("fader-cap-width")} auto auto;
  grid-template-rows: ${n("clip-size")} ${n("fader-height")};
  justify-content: center;
  column-gap: ${n("control-gap")};
  row-gap: ${n("control-gap")};
  padding-block: calc(${n("fader-cap-height")} / 2);
}
.nc-strip-body > .nc-fader { grid-column: 1; grid-row: 2; }
.nc-strip-body > .nc-scale { grid-column: 2; grid-row: 2; }
.nc-strip-body > .nc-meter { grid-column: 3; grid-row: 1 / span 2; }
/* The dB scale between fader and meter: faint mono labels, each centred on its level. */
.nc-scale {
  position: relative;
  width: 3ch;
  font-family: ${n("font-readout")};
  font-size: ${n("scale-size")};
  font-variant-numeric: tabular-nums;
  color: ${n("text-sub")};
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
  width: ${n("fader-cap-width")};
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
  width: ${n("rule-strong")};
  transform: translateX(-50%);
  background: ${n("fader-track")};
}
.nc-fader-cap {
  position: absolute;
  left: 0;
  width: 100%;
  height: ${n("fader-cap-height")};
  top: calc((1 - var(--fader-pos, 0)) * 100%);
  transform: translateY(-50%);
  background: ${n("fader-cap")};
  transition: none;
}
.nc-fader-cap::after {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  top: 50%;
  height: ${n("hairline")};
  transform: translateY(-50%);
  background: ${n("fader-cap-line")};
}
/* A host can colour a channel's fader cap with --nc-strip-cap (Peter, 2026-10-31: the Studio uses each instrument's
   own colour, muted). The kit names no instrument colours. Unset, the cap stays ink; the master stays accent. */
.nc-strip .nc-fader-cap { background: var(--nc-strip-cap, ${n("fader-cap")}); }
.nc-fader[data-dragging="true"] .nc-fader-cap { background: ${n("accent")}; }
/* The master's cap in Prussian blue (Peter, 2026-10-30): the master reads apart from the channels at a glance. */
.nc-module-body[data-nc-layout="console"] > [data-nc-area="master"] .nc-fader-cap { background: ${n("fader-cap-master")}; }
.nc-fader:focus-visible { outline: ${n("focus-width")} solid ${n("focus-ring")}; outline-offset: ${n("control-gap")}; }
/* The level meter: peak over RMS in the lighter Prussian blue, a hold line, a clip light on top. It follows the audio
   every frame (transforms written by the meter's own ballistics), so nothing here transitions. */
.nc-meter {
  display: grid;
  grid-template-rows: subgrid;
  row-gap: ${n("control-gap")};
  justify-items: stretch;
}
.nc-meter-clip {
  position: relative;
  display: block;
  height: ${n("clip-size")};
  padding: 0;
  border: 0;
  background: ${n("meter-track")};
  cursor: pointer;
  transition: none;
}
.nc-meter-clip::before {
  content: "";
  position: absolute;
  inset: calc(${n("control-gap")} * -1);
}
.nc-meter-clip[data-lit="true"] { background: ${n("meter-clip")}; }
.nc-meter-clip:focus-visible { outline: ${n("focus-width")} solid ${n("focus-ring")}; outline-offset: ${n("hairline")}; }
.nc-meter-bars { display: flex; gap: ${n("hairline")}; height: 100%; }
.nc-meter-bar {
  position: relative;
  width: ${n("meter-width")};
  height: 100%;
  overflow: hidden;
  background: ${n("meter-track")};
}
.nc-meter-peak, .nc-meter-rms {
  position: absolute;
  inset: 0;
  transform-origin: bottom;
  transform: scaleY(0);
  transition: none;
}
.nc-meter-peak { background: ${n("meter-peak")}; }
.nc-meter-rms { background: ${n("meter-fill")}; }
.nc-meter-hold {
  position: absolute;
  inset: 0;
  border-top: ${n("rule-strong")} solid ${n("meter-hold-mark")};
  transform: translateY(100%);
  transition: none;
}
.nc-meter-hold[data-off="true"] { visibility: hidden; }
/* An FX card's level meter (fx-level.js): two thin bars beside the switch, in (left) and out (right), on the card's own
   divider. Fixed size, so it never moves the header; the loop writes transforms, so nothing transitions. A bypassed
   card dims it by colour; the hot colour (ASTRID's title orange) shows only within 1 dB of full scale. Folded, it sits at the foot of the
   column and gives way when there is no room. */
.nc-fx-level { display: inline-flex; flex: none; align-items: stretch; gap: ${n("hairline")}; height: ${n("fx-level-height")}; }
.nc-fx-level-bar { position: relative; width: ${n("fx-level-bar")}; overflow: hidden; background: ${n("divider")}; }
.nc-fx-level[data-nc-rows="1"] > [data-nc-level="out"] { display: none; }
.nc-fx-level-fill {
  position: absolute;
  inset: 0;
  transform-origin: bottom;
  transform: scaleY(0);
  background: ${n("fx-level-in")};
  transition: none;
}
[data-nc-level="out"] > .nc-fx-level-fill { background: ${n("fx-level-out")}; }
[data-nc-dim="true"] .nc-fx-level-fill { background: ${n("text-sub")}; }
.nc-fx-level-fill[data-clip="true"], [data-nc-dim="true"] .nc-fx-level-fill[data-clip="true"] { background: ${n("fx-level-hot")}; }
.nc-ui-fx-fold > .nc-fx-level { margin-top: auto; height: auto; flex: 0 1 ${n("fx-level-fold-length")}; min-height: 0; }
.nc-strip-db {
  min-width: 0;
  max-width: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  font-family: ${n("font-readout")};
  font-size: ${n("readout-size")};
  font-variant-numeric: tabular-nums;
  color: ${n("text")};
  white-space: nowrap;
  cursor: default;
  transition: none;
}
.nc-strip-db:not(:disabled) { cursor: text; }
.nc-strip-db:hover { text-decoration: underline; text-decoration-color: ${n("divider")}; text-underline-offset: ${n("control-gap")}; }
/* The type-in: the readout opened as a field, the same size and font, an accent hairline under it. */
.nc-strip-db-input {
  width: 100%;
  min-width: 0;
  padding: 0;
  border: 0;
  border-bottom: ${n("hairline")} solid ${n("accent")};
  border-radius: 0;
  background: transparent;
  color: ${n("text")};
  font-family: ${n("font-readout")};
  font-size: ${n("readout-size")};
  font-variant-numeric: tabular-nums;
  text-align: center;
}
.nc-strip-db-input:focus-visible { outline: none; }
/* The add slot: a ghost strip after the last channel, "+ Add" over a select of what can be added. */
.nc-strip-add {
  position: relative;
  flex: none;
  align-self: stretch;
  width: ${n("strip-width")};
  margin-inline-start: ${n("module-gap")};
  border: ${n("hairline")} dashed ${n("divider")};
  color: ${n("text-sub")};
  transition-property: color, border-color;
  transition-duration: ${n("transition-feedback")};
}
.nc-strip-add:hover, .nc-strip-add:focus-within { color: ${n("text")}; border-color: ${n("text-sub")}; }
.nc-strip-add-face {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: ${n("control-gap")};
  pointer-events: none;
}
.nc-strip-add-plus { font-family: ${n("font-readout")}; font-size: ${n("title-size-slim")}; line-height: 1; }
.nc-strip-add-label {
  font-size: ${n("label-size")};
  font-weight: ${n("label-weight")};
  letter-spacing: ${n("label-tracking")};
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
  font-size: ${n("body-size")};
}
.nc-strip-add:has(.nc-strip-add-select:focus-visible) { outline: ${n("focus-width")} solid ${n("focus-ring")}; outline-offset: ${n("hairline")}; }
.nc-strip-db:focus-visible { outline: ${n("focus-width")} solid ${n("focus-ring")}; outline-offset: ${n("hairline")}; }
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
    border-top: ${n("hairline")} solid ${n("module-div-stack-1")};
  }
  /* Phones: the master as narrow as a channel strip, so the strips keep the room. */
  .nc-strip[data-nc-master] { width: ${n("strip-width")}; }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="master"] { padding-inline: 0; }
}
@media (min-width: 1024px) {
  .nc-module-body[data-nc-layout="console"] {
    margin-inline: calc(${n("module-pad-x-desktop")} * -1);
    margin-bottom: calc(${n("module-pad-y-desktop")} * -1);
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="strips"] {
    padding-inline-start: ${n("module-pad-x-desktop")};
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="strips"] > .nc-strip {
    padding-bottom: ${n("module-pad-y-desktop")};
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="strips"] > .nc-strip-add {
    margin-bottom: ${n("module-pad-y-desktop")};
  }
  .nc-module-body[data-nc-layout="console"] > [data-nc-area="master"] {
    padding-inline-end: ${n("module-pad-x-desktop")};
    padding-bottom: ${n("module-pad-y-desktop")};
  }
  .nc-module-body[data-nc-layout="console"] .nc-ui-fx {
    margin: 0;
    padding: ${n("stack-card-pad-y")} ${n("module-pad-x-desktop")} ${n("module-pad-y-desktop")};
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
  background: ${n("accent")};
  font-family: ${n("font-ui")};
  pointer-events: none;
}
@media (min-width: 768px) {
  .nc-page { padding: ${n("page-pad-y-md")} ${n("page-pad-x-md")}; }
  .nc-page-hd { flex-direction: row; align-items: flex-end; justify-content: space-between; padding-bottom: ${n("page-head-gap-md")}; }
  .nc-page-hd::before { top: calc(${n("page-pad-y-md")} * -1); left: calc(${n("page-pad-x-md")} * -1); right: calc(${n("page-pad-x-md")} * -1); }
}
/* A minimized full-width module (compact, e.g. the Studio's Mix): one slim bar at every width, title, then the summary
   on one line (cut with an ellipsis), then the index. Overrides the column-wise slim of side-by-side modules. */
.nc-module[data-nc-compact][data-nc-slim] {
  display: flex !important;
  flex-direction: row;
  align-items: center;
  gap: ${n("header-gap")};
  padding-inline: ${n("module-pad")};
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
html[data-nc-hosted] .nc-page { padding-top: ${n("module-gap")}; min-height: 0; }
html[data-nc-hosted] .nc-page-hd {
  flex-direction: row;
  align-items: center;
  justify-content: flex-end;
  padding-bottom: ${n("module-gap")};
}
html[data-nc-hosted] .nc-page-hd::before { display: none; }
html[data-nc-hosted] .nc-page-hd > :first-child { display: none; }
html[data-nc-hosted] .nc-page-body { padding-top: ${n("module-gap")}; }
/* Tablets (769-1023 px): the same 2 x 5 slot grid as phones and desktop; one row of 10 drew 14 px slots here. */
@media (min-width: 769px) and (max-width: 1023px) {
  .nc-slot-line { flex-wrap: wrap; }
  .nc-snap-row {
    flex: 1 0 100%;
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: ${n("control-gap")};
  }
  .nc-snap-wrap { width: 100%; max-width: none; height: ${n("target-min")}; }
  .nc-snap { font-size: ${n("readout-size")}; }
  .nc-snap-wrap > .nc-hit { display: none; }
}
@media (min-width: 1024px) {
  .nc-page-body { padding-top: ${n("page-body-gap-lg")}; }
}
@media (min-width: 1280px) {
  .nc-page { padding-inline: ${n("page-pad-x-xl")}; }
  .nc-page-hd::before { left: calc(${n("page-pad-x-xl")} * -1); right: calc(${n("page-pad-x-xl")} * -1); }
}
@media (min-width: 1024px) {
  .nc-stack[data-nc-layout="adjacent"] {
    display: grid;
    grid-template-columns: var(--astrid-cols);
    align-items: stretch;
  }
  .nc-stack[data-nc-layout="adjacent"] > .nc-module {
    border-bottom: 0;
    border-inline-end: ${n("hairline")} solid ${n("divider")};
  }
  .nc-stack[data-nc-layout="adjacent"] > .nc-module:last-child { border-inline-end: 0; }
  .nc-module { padding: ${n("module-pad-y-desktop")} ${n("module-pad-x-desktop")}; }
  /* Desktop slots (item C): Bass's 2 x 5 grid across the column, each slot as tall as the Pattern buttons
     (target-min). One row of 10 left each slot 19 px wide at 1280 and 16 px at 1024. */
  .nc-slot-line { flex-wrap: wrap; }
  .nc-snap-row {
    flex: 1 0 100%;
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: ${n("control-gap")};
  }
  .nc-snap-wrap {
    width: 100%;
    max-width: none;
    height: ${n("target-min")};
  }
  .nc-snap { font-size: ${n("readout-size")}; }
  .nc-snap-wrap > .nc-hit { display: none; }
  .nc-section[data-nc-inset="true"] {
    margin-inline: calc(${n("module-pad-x-desktop")} * -1);
    margin-bottom: calc(${n("module-pad-y-desktop")} * -1);
    padding: ${n("module-pad-y-desktop")} ${n("module-pad-x-desktop")};
  }
  .nc-section[data-nc-panel="true"] {
    margin-inline: calc(${n("module-pad-x-desktop")} * -1);
    margin-bottom: calc(${n("module-pad-y-desktop")} * -1);
    padding: ${n("module-pad-y-desktop")} ${n("module-pad-x-desktop")};
  }
  .nc-panel-body {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    column-gap: ${n("module-pad-x-desktop")};
  }
  .nc-module[data-nc-slim] {
    display: block;
    padding-inline: ${n("module-pad-x-slim")};
  }
  .nc-module[data-nc-slim] .nc-module-hd { display: flex; }
  .nc-module[data-nc-slim] .nc-module-hd,
  .nc-module[data-nc-slim] .nc-slim {
    flex-direction: column;
    align-items: flex-start;
  }
  .nc-module[data-nc-slim] .nc-slim { margin-top: ${n("module-gap")}; }
  .nc-module[data-nc-slim] .nc-slim-lines { white-space: normal; }
  .nc-ui-fx {
    margin-inline: calc(${n("module-pad-x-desktop")} * -1);
    padding-inline: ${n("module-pad-x-desktop")};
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
    border-bottom: ${n("hairline")} solid ${n("divider")};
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
    gap: ${n("module-gap")};
    padding-block: ${n("control-gap")};
    background: ${n("surface-page")};
    border-bottom: ${n("hairline")} solid ${n("divider")};
  }
  .nc-pads {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: ${n("module-gap")};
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
    max-width: ${n("slot-span")};
    height: ${n("slot-block")};
    justify-self: center;
  }
  .nc-snap { font-size: ${n("readout-size")}; }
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
${qo("")}
}
@media (max-width: 1023px) {
${qo("html[data-nc-landscape] ")}
}
/* Phone-only groups fold on phones: portrait, a landscape phone, and a Studio frame on a landscape phone. */
@media (max-width: 768px) {
${cn("")}
}
@media (orientation: landscape) and (max-height: 500px) and (max-width: 1023px) {
${cn("")}
}
@media (max-width: 1023px) {
${cn("html[data-nc-landscape] ")}
}
/* Filled panels (data-nc-fill on <html>, Peter 2026-11-19), an option over any skin: the page is a darker ground,
   each module a raised card (an inset ring of the ground makes the gutter, so nothing moves), empty steps are soft
   solid cells instead of outlines, and a host may wash each console strip in its instrument's colour (a custom
   property it sets on the strip; README, Filled panels). A strip with a shade the player picked keeps that shade. */
:root[data-nc-fill], :root[data-nc-fill] body { background: ${n("fill-rack")}; }
:root[data-nc-fill] .nc-module,
:root[data-nc-fill] .nc-module[data-nc-place][data-nc-shade] {
  background: ${n("fill-panel")};
  border-radius: ${n("fill-radius")};
  box-shadow: inset 0 0 0 ${n("fill-gutter")} ${n("fill-rack")};
}
:root[data-nc-fill] .nc-module[data-nc-place="stack"] > .nc-module-hd { border-radius: ${n("fill-radius")} ${n("fill-radius")} 0 0; }
:root[data-nc-fill] .nc-step:not([aria-pressed="true"]):not([data-out="true"]) {
  background: ${n("fill-cell")};
  border-color: ${n("fill-cell")};
  border-radius: ${n("fill-cell-radius")};
}
:root[data-nc-fill] .nc-step[aria-pressed="true"] { border-radius: ${n("fill-cell-radius")}; }
:root[data-nc-fill] .nc-step[data-bar="true"]:not([aria-pressed="true"]):not([data-out="true"]) { border-bottom-color: ${n("rhythm.bar-accent")}; }
:root[data-nc-fill] .nc-strip:not([data-nc-master]):not([data-nc-shade]),
:root[data-nc-fill] .nc-strip:not([data-nc-master]):not([data-nc-shade]):nth-child(even of .nc-strip:not([data-nc-master])) {
  --nc-strip-ground: color-mix(in srgb, var(--nc-strip-identity, ${n("fill-panel")}) 9%, ${n("fill-panel")});
  border-radius: ${n("fill-radius")};
}
:root[data-nc-fill][data-nc-theme="dark"] .nc-strip:not([data-nc-master]):not([data-nc-shade]),
:root[data-nc-fill][data-nc-theme="dark"] .nc-strip:not([data-nc-master]):not([data-nc-shade]):nth-child(even of .nc-strip:not([data-nc-master])) {
  --nc-strip-ground: color-mix(in srgb, var(--nc-strip-identity, ${n("fill-panel")}) 14%, ${n("fill-panel")});
}
@media (prefers-color-scheme: dark) {
  :root[data-nc-fill]:not([data-nc-theme="light"]) .nc-strip:not([data-nc-master]):not([data-nc-shade]),
  :root[data-nc-fill]:not([data-nc-theme="light"]) .nc-strip:not([data-nc-master]):not([data-nc-shade]):nth-child(even of .nc-strip:not([data-nc-master])) {
    --nc-strip-ground: color-mix(in srgb, var(--nc-strip-identity, ${n("fill-panel")}) 14%, ${n("fill-panel")});
  }
}
:root[data-nc-fill] .nc-strip + .nc-strip { border-inline-start-color: ${n("fill-panel")}; }
@media (prefers-reduced-motion: reduce) {
  .nc-btn, .nc-btn:active, .nc-toggle, .nc-seg > button, .nc-sparkle, .nc-sparkle-btn, .nc-sparkle-btn:active,
  .nc-ui-toast, .nc-ui-toast[data-state="closing"], .nc-ui-switch, .nc-select,
  .nc-meter, .nc-meter-fill, .nc-step[data-playhead="true"], .nc-fader-cap, .nc-meter-clip, .nc-ui-fx, .nc-ui-fx-fold, .nc-strip, .nc-eq-node::after, .nc-fx-max-icon > i, .nc-fold-tri {
    transition: none;
    animation: none;
  }
  .nc-snap[data-queued="true"][data-pulse="true"] {
    outline-color: ${n("accent-faint")};
    background: transparent;
    box-shadow: inset 0 calc(-1 * ${n("focus-width")} * 2) 0 ${n("accent-faint")};
  }
}
`}var un=null,ds="nc-ui-fallback";function Dr(e=globalThis.document){if(!e?.documentElement||(e.documentElement,un&&un.ownerDocument===e))return;let t=e.createElement("style");t.dataset.ncKit="",t.textContent=`@layer ${ds} {
${cs()}
}
`,e.head.append(t),un=t}var us=new URL("/aria/assets/confirm-DwyQU4Nn.css",import.meta.url).href,ps=e=>{let t=e.querySelector?.("link[data-nc-ui-confirm]");return!t&&e.head&&(t=e.createElement("link"),t.rel="stylesheet",t.href=us,t.dataset.ncUiConfirm="",t.ncWait=new Promise(a=>{let o=()=>{t.ncWait=null,a()};t.onload=o,t.onerror=o}),e.head.append(t)),t?.ncWait};typeof document<"u"&&ps(document);function da(e={}){let t=e.doc??globalThis.document,a=t.createElement("button");a.type="button",a.className="nc-ui-switch",a.setAttribute("role","switch"),e.id&&(a.id=e.id),e.labelledBy?a.setAttribute("aria-labelledby",e.labelledBy):e.label&&a.setAttribute("aria-label",e.label);let o=t.createElement("span");o.className="nc-ui-switch-text",o.setAttribute("aria-hidden","true");let r=t.createElement("span");r.dataset.ncOn="",r.textContent=e.onText??"On";let i=t.createElement("span");i.dataset.ncOff="",i.textContent=e.offText??"Off",o.append(r,i),a.append(o);let l=!1,s=u=>{l=u===!0,a.setAttribute("aria-checked",l?"true":"false")};s(e.checked);let d=()=>{s(!l),e.onChange?.(l)};return a.addEventListener("click",d),{el:a,get checked(){return l},set:s,destroy(){a.removeEventListener("click",d),a.remove()}}}var qr=new WeakMap,No=.25;function hs(e){let t=e.doc??globalThis.document,a=t.createElement("div");a.className="nc-fader",a.tabIndex=0,a.setAttribute("role","slider"),a.setAttribute("aria-orientation","vertical"),a.setAttribute("aria-valuemin","0"),a.setAttribute("aria-valuemax","1");let o=t.createElement("span");o.className="nc-fader-track",o.setAttribute("aria-hidden","true");let r=t.createElement("span");r.className="nc-fader-cap",r.setAttribute("aria-hidden","true"),a.append(o,r);let i=0,l=e.step??.005,s=e.onChange,d=e.onReset,u=f=>Math.min(1,Math.max(0,f)),c=()=>{a.style.setProperty("--fader-pos",String(i)),a.setAttribute("aria-valuenow",String(Math.round(i*1e3)/1e3))},p=f=>{let b=u(f);b!==i&&(i=b,c(),s?.(b))},m=0,h=!1;a.addEventListener("pointerdown",f=>{if(f.button!==0)return;f.preventDefault(),a.focus?.({preventScroll:!0});let b=a.getBoundingClientRect();f.target!==r&&b.height>0&&p(1-(f.clientY-b.top)/b.height),m=f.clientY,h=!0,a.dataset.dragging="true",a.setPointerCapture?.(f.pointerId)}),a.addEventListener("pointermove",f=>{if(!h)return;let b=a.getBoundingClientRect().height||1,$=(m-f.clientY)/b*(f.shiftKey?No:1);m=f.clientY,p(i+$)});let x=()=>{h=!1,delete a.dataset.dragging};a.addEventListener("pointerup",x),a.addEventListener("pointercancel",x),a.addEventListener("lostpointercapture",x),a.addEventListener("dblclick",f=>{f.preventDefault(),d?.()}),a.addEventListener("keydown",f=>{let b=f.shiftKey?l*No:l,$={ArrowUp:i+b,ArrowRight:i+b,ArrowDown:i-b,ArrowLeft:i-b,PageUp:i+l*10,PageDown:i-l*10,Home:0,End:1};f.key in $&&(f.preventDefault(),p($[f.key]))});let y={el:a,get value(){return i},get dragging(){return h},set(f){h||(i=u(Number(f)||0),c())},setText(f){f?a.setAttribute("aria-valuetext",f):a.removeAttribute("aria-valuetext")},setLabel(f){a.setAttribute("aria-label",f)},configure(f){typeof f.step=="number"&&f.step>0&&(l=f.step),f.onChange&&(s=f.onChange),f.onReset&&(d=f.onReset)}};return y.setLabel(e.label),y.set(e.value??0),y.setText(e.valueText),qr.set(a,y),y}function ms(e){return qr.get(e)}var Nr=new WeakMap,fs=.2,gs=1.5,bs=.5;function vs(e,t){let a=String(e??"").trim(),o=Number.parseFloat(a);return Number.isFinite(o)?a.endsWith("ms")?o/1e3:o:t}function zo(e,t,a){let o=e.ownerDocument?.defaultView??globalThis;return typeof o.getComputedStyle!="function"?a:vs(o.getComputedStyle(e).getPropertyValue(te(t)),a)}function ws(e){let t=e.doc??globalThis.document,a=e.channels===2?2:1,o=t.createElement("div");o.className="nc-meter",o.dataset.ncChannels=String(a);let r=t.createElement("button");r.type="button",r.className="nc-meter-clip",r.dataset.lit="false";let i=t.createElement("div");i.className="nc-meter-bars",i.setAttribute("aria-hidden","true");let l=[];for(let y=0;y<a;y++){let f=t.createElement("span");f.className="nc-meter-bar";let b=t.createElement("span");b.className="nc-meter-peak";let $=t.createElement("span");$.className="nc-meter-rms";let g=t.createElement("span");g.className="nc-meter-hold",f.append(b,$,g),i.append(f),l.push({peak:b,rms:$,hold:g,shown:{peak:-1,rms:-1,hold:-1},level:{peak:0,rms:0},holdAt:0,holdAge:0})}o.append(r,i);let s=e.label,d=e.onClear,u=!1,c=-1,p=-1,m=()=>{r.dataset.lit=u?"true":"false",r.setAttribute("aria-pressed",u?"true":"false"),r.setAttribute("aria-label",u?`${s} clipped: clear`:`${s} clip light`),r.title=u?"Clipped. Click to clear":"Clip light"},h=(y,f,b,$)=>{let g=Math.round($*1e3)/1e3;b[f]!==g&&(b[f]=g,y.style.transform=f==="hold"?`translateY(${Math.round((1-g)*1e3)/10}%)`:`scaleY(${g})`)};r.addEventListener("click",()=>{x.clear(),d?.()});let x={el:o,get clipped(){return u},update(y,f){c<0&&(c=zo(o,"motion-meter-fall",fs)),p<0&&(p=zo(o,"motion-meter-hold",gs));let b=Math.max(0,Math.min(.25,Number(f)||0)),$=c>0?Math.exp(-b/c):0;l.forEach((g,R)=>{let M=y[R]??y[0]??{peak:0,rms:0},C=Math.min(1,Math.max(0,Number(M.peak)||0)),v=Math.min(C,Math.max(0,Number(M.rms)||0));M.over&&x.clip(),g.level.peak=C>=g.level.peak?C:C+(g.level.peak-C)*$,g.level.rms=v>=g.level.rms?v:v+(g.level.rms-v)*$,g.holdAge+=b,C>=g.holdAt?(g.holdAt=C,g.holdAge=0):g.holdAge>p&&(g.holdAt=Math.max(C,g.holdAt-bs*b)),h(g.peak,"peak",g.shown,g.level.peak),h(g.rms,"rms",g.shown,g.level.rms),h(g.hold,"hold",g.shown,g.holdAt),g.hold.dataset.off=g.holdAt<=.001?"true":"false"})},clip(){u||(u=!0,m())},clear(){u=!1,m()},reset(){for(let y of l)y.level.peak=0,y.level.rms=0,y.holdAt=0,y.holdAge=0,h(y.peak,"peak",y.shown,0),h(y.rms,"rms",y.shown,0),h(y.hold,"hold",y.shown,0),y.hold.dataset.off="true"},setLabel(y){s=y,m()},configure(y){y.onClear&&(d=y.onClear)}};return m(),x.reset(),Nr.set(o,x),x}function xs(e){return e?Nr.get(e):void 0}var ys=3,$s=new Set(["freq","q","rate","time","log"]);function ua(e,t,a){return!e||!$s.has(e)||!(a>t)?"linear":t>0?"log":"power"}function kt(e,t,a){return ua(e,t,a)!=="linear"}function Rt(e,t,a,o){let r=Number(o);if(!(a>t)||!Number.isFinite(r))return 0;let i=Math.min(a,Math.max(t,r)),l=ua(e,t,a);if(l==="log")return Math.log(i/t)/Math.log(a/t);let s=(i-t)/(a-t);return l==="power"?Math.cbrt(s):s}function zr(e,t,a,o){let r=Math.min(1,Math.max(0,Number(o)||0)),i=ua(e,t,a);return i==="log"?t*(a/t)**r:t+(a-t)*(i==="power"?r**ys:r)}function Br(e,t,a,o){let r=Math.min(a,Math.max(t,e));if(o>0){r=t+Math.round((r-t)/o)*o;let i=Math.min(12,Math.max(0,Math.ceil(-Math.log10(o))+1));r=Number(r.toFixed(i)),r=Math.min(a,Math.max(t,r))}return r}function bt(e,t,a,o){return Math.round(Rt(e,t,a,o)*1e3)}function It(e,t,a,o,r){return Br(zr(e,t,a,Number(o)/1e3),t,a,r)}function ks(e,t,a=!1){let o=Number(e)||0,r=a?1:1e3/100,i=null;return t==="ArrowRight"||t==="ArrowUp"?i=o+r:t==="ArrowLeft"||t==="ArrowDown"?i=o-r:t==="PageUp"?i=o+1e3/10:t==="PageDown"?i=o-1e3/10:t==="Home"?i=0:t==="End"&&(i=1e3),i===null?null:Math.min(1e3,Math.max(0,Math.round(i)))}function pa(e,t,a,o,r,i=!1,l){let s=bt(e,t,a,o),d=ks(s,r,i);if(d===null)return null;let u=It(e,t,a,d,l),c=Math.sign(d-s),p=Br(Number(o),t,a,l);for(;c!==0&&u===p&&d>0&&d<1e3;)d+=c,u=It(e,t,a,d,l);return u}function Bo(e){let t=Number(e);return t>0&&Number.isFinite(t)?Math.log1p(t/.03):0}function Es(e,t,a,o=a/6){let r=e.some(c=>c===null),i=Math.max(0,a-(r?o:0)),l=e.reduce((c,p,m)=>p===null?c:c+Bo(t[m]),0),s=l>0?i/l:0,d=e.map(c=>c===null?0:Math.min(i,Bo(c)*s));if(r){let c=d.reduce((m,h)=>m+h,0),p=e.indexOf(null);d[p]=Math.max(o,a-c)}let u=[0];for(let c of d)u.push(Math.round((u[u.length-1]+c)*100)/100);return r&&(u[u.length-1]=a),u}function As(e){let t=Math.max(1,e.clientWidth||0),a=Math.max(1,e.clientHeight||0),o=e.ownerDocument.defaultView?.devicePixelRatio||1,r=Math.max(1,Math.floor(t*o)),i=Math.max(1,Math.floor(a*o));(e.width!==r||e.height!==i)&&(e.width=r,e.height=i);let l=e.getContext("2d");return l?.setTransform(o,0,0,o,0,0),{ctx:l,w:t,h:a}}function Te(e){return Math.max(0,Math.min(1,e))}function Pr(e,t){let{ctx:a,w:o,h:r}=As(e);if(!a)return;a.clearRect(0,0,o,r);let i=ls(e);if(t.paint==="swatch"){let d=ae(e,"accent"),u=ae(e,"rhythm.step-cell-on");e.dataset.ncAccent=d,e.dataset.ncStep=u,a.fillStyle=d,a.fillRect(0,0,o/2,r),a.fillStyle=u,a.fillRect(o/2,0,o/2,r);return}if(t.paint==="filter"&&typeof t.hz=="number"){Cs(a,o,r,t,e,i);return}if(t.paint==="filter"){let d=t.mode??"lp",u=ae(e,Fr(d)),c=ae(e,"divider"),p=Te(t.cutoff??.5),m=.08+(1-Te(t.resonance??.2))*.22;a.strokeStyle=c,a.beginPath(),a.moveTo(0,r*.72),a.lineTo(o,r*.72),a.stroke(),a.beginPath();for(let h=0;h<=o;h++){let x=h/Math.max(1,o),y=0;d==="lp"?y=x<p?1:Math.max(0,1-(x-p)/m):d==="hp"?y=x>p?1:Math.max(0,1-(p-x)/m):y=Math.max(0,1-Math.abs(x-p)/m);let f=r*.78-y*r*.62;h===0?a.moveTo(h,f):a.lineTo(h,f)}a.strokeStyle=u,a.stroke(),a.fillStyle=ae(e,"text-sub"),a.font=i,a.fillText(d.toUpperCase(),0,r),e.dataset.ncAccent=u;return}if(t.paint==="envelope"){a.strokeStyle=ae(e,"accent");let d=Math.max(0,t.attack??0),u=Math.max(0,t.decay??.4),[c,p,m]=Es([d,u],t.max??[1,4],o),h=2,x=r-1;a.beginPath(),a.moveTo(c,x),a.lineTo(p,h);let y=Math.max(1,Math.ceil(m-p));for(let f=1;f<=y;f++){let b=f/y;a.lineTo(p+(m-p)*b,x-(x-h)*Math.exp(-4.6*b)*(1-b*.01))}a.lineTo(m,x),a.lineTo(o,x),a.stroke(),e.dataset.ncAccent=a.strokeStyle;return}if(t.paint==="waveform"){let d=Array.isArray(t.peaks)?t.peaks:[],[u,c]=Array.isArray(t.region)?t.region:[0,1],p=ae(e,"accent"),m=ae(e,"text-sub"),h=r/2;a.fillStyle=ae(e,"accent-soft"),a.fillRect(Te(u)*o,0,(Te(c)-Te(u))*o,r),a.strokeStyle=ae(e,"divider"),a.beginPath(),a.moveTo(0,h),a.lineTo(o,h),a.stroke();let x=Math.floor(d.length/2);for(let y=0;y<x;y++){let f=(y+.5)/x*o,b=Math.max(-1,Math.min(1,d[y*2]??0)),$=Math.max(-1,Math.min(1,d[y*2+1]??0)),g=(y+.5)/x;a.strokeStyle=g>=u&&g<=c?p:m,a.beginPath(),a.moveTo(f,h-$*(h-1)),a.lineTo(f,h-b*(h-1)+.5),a.stroke()}a.strokeStyle=p;for(let y of[u,c,...Array.isArray(t.markers)?t.markers:[]]){let f=Math.round(Te(y)*(o-1))+.5;a.beginPath(),a.moveTo(f,0),a.lineTo(f,r),a.stroke()}typeof t.position=="number"&&t.position>=0&&(a.fillStyle=ae(e,"text"),a.fillRect(Math.round(Te(t.position)*(o-1)),0,1,r)),x||(a.fillStyle=m,a.font=i,a.fillText(t.empty??"Empty",0,h+4)),e.dataset.ncAccent=p;return}if(t.paint==="meter"){let d=Te(t.level??0);a.fillStyle=ae(e,"divider"),a.fillRect(0,r*.4,o,r*.2),a.fillStyle=ae(e,"accent"),a.fillRect(0,r*.4,o*d,r*.2),e.dataset.ncAccent=a.fillStyle;return}let l=Math.max(1,t.steps??16),s=((t.step??0)%l+l)%l;a.fillStyle=ae(e,"rhythm.step-cell-off"),a.fillRect(0,r*.45,o,r*.1),a.fillStyle=ae(e,"rhythm.playhead"),a.fillRect(s/l*o,r*.3,Math.max(1,o/l),r*.4),e.dataset.ncAccent=ae(e,"accent")}var ht=20,Ln=2e4,pn=24,Po=-60;function Ms(e,t,a,o,r=48e3){let i=2*Math.PI*Math.min(t,r*.49)/r,l=Math.cos(i),s=Math.sin(i)/(2*a),d,u,c;e==="hp"?[d,u,c]=[(1+l)/2,-(1+l),(1+l)/2]:e==="bp"?[d,u,c]=[s,0,-s]:[d,u,c]=[(1-l)/2,1-l,(1-l)/2];let p=1+s,m=-2*l,h=1-s,x=2*Math.PI*o/r,y=(g,R,M)=>g+R*Math.cos(x)+M*Math.cos(2*x),f=(g,R)=>-(g*Math.sin(x)+R*Math.sin(2*x)),b=Math.hypot(y(d,u,c),f(u,c)),$=Math.hypot(y(p,m,h),f(m,h));return $>0?b/$:0}function Ss(e,t){return Math.log(Math.max(ht,Math.min(Ln,e))/ht)/Math.log(Ln/ht)*t}function Ro(e,t,a){let o=Math.max(Po,Math.min(pn,e));return t+(pn-o)/(pn-Po)*(a-t)}function Cs(e,t,a,o,r,i){let l=o.mode??"lp",s=ae(r,Fr(l)),d=ae(r,"divider"),u=ae(r,"text-sub"),c=Number.parseFloat(String(i).match(/(\d+(?:\.\d+)?)px/)?.[1]??"10"),p=1,m=Math.max(p+4,a-c-3),h=o.q??Math.SQRT1_2,x=Math.round(Ro(0,p,m))+.5;e.strokeStyle=d,e.lineWidth=1,e.beginPath(),e.moveTo(0,x),e.lineTo(t,x),e.stroke(),e.beginPath();for(let y=0;y<=t;y++){let f=ht*(Ln/ht)**(y/Math.max(1,t)),b=o.open?1:Ms(l,o.hz,h,f,o.sampleRate),$=Ro(20*Math.log10(Math.max(1e-5,b)),p,m);y===0?e.moveTo(y,$):e.lineTo(y,$)}if(e.strokeStyle=s,e.stroke(),!o.open){let y=Math.round(Ss(o.hz,t))+.5;e.strokeStyle=u,e.setLineDash?.([2,3]),e.beginPath(),e.moveTo(y,p),e.lineTo(y,m),e.stroke(),e.setLineDash?.([])}e.fillStyle=u,e.font=i,e.textAlign="left",e.fillText("20 Hz",0,a-1),e.textAlign="right",e.fillText("20 kHz",t,a-1),e.textAlign="left",r.dataset.ncAccent=s,r.dataset.ncFilterHz=String(Math.round(o.hz))}function Le(e,t){let a=e.ownerDocument,o=a.createElement("span");o.style.position="absolute",o.style.color=`var(--nc-ui-${t})`,e.append(o);let r=a.defaultView.getComputedStyle(o).color;return o.remove(),r}function Ts(e){let t=e.ownerDocument,a=t.createElement("span");a.style.fontFamily="var(--nc-ui-font-ui)",a.style.fontSize="var(--nc-ui-label-size)",a.style.fontWeight="var(--nc-ui-label-weight)",e.append(a);let o=t.defaultView.getComputedStyle(a).font;return a.remove(),o}var _e=20,Et=2e4,ha=Math.log(Et/_e),Fn=32,Ls=250,Fs=-100,Ds=1200,qs=4.5,Io=-6,Re=-96,Ns=48,Ho=[100,1e3,1e4],zs=[6,12];function Qe(e,t){return Math.log(Math.max(_e,Math.min(Et,e))/_e)/ha*t}function Dt(e,t){return _e*Math.exp(Math.max(0,Math.min(t,e))/Math.max(1,t)*ha)}function qe(e,t,a,o){let r=t/2-o;return t/2-Math.max(-a,Math.min(a,e))/a*r}function Rr(e){return e>=1e3?`${(e/1e3).toFixed(e>=1e4?0:1)} kHz`:`${Math.round(e)} Hz`}var Ir=e=>`${e>0?"+":e<0?"−":""}${Math.abs(Math.round(e*10)/10)} dB`;function Bs(e,t,a,o){let r=a?3:1,i=d=>({db:Math.max(-o,Math.min(o,e.db+d*r))}),l=d=>({hz:Math.max(e.minHz??_e,Math.min(e.maxHz??Et,e.hz*2**(d*r/6)))}),s=d=>({q:Math.max(e.minQ??.1,Math.min(e.maxQ??20,e.q*1.25**(d*r)))});switch(t){case"ArrowUp":return i(1);case"ArrowDown":return i(-1);case"ArrowRight":return e.moveHz?l(1):i(1);case"ArrowLeft":return e.moveHz?l(-1):i(-1);case"PageUp":return e.moveQ?s(1):null;case"PageDown":return e.moveQ?s(-1):null;case"Delete":case"Backspace":case"Home":return"reset";default:return null}}function ma(e){return e.kind==="lowshelf"||e.kind==="highshelf"?.5:1}var Ps=60;function Rs(e,t,a,o){let r=o?.25:1,i=t*2**(-a*r/Ps);return{q:Math.max(e.minQ??.1,Math.min(e.maxQ??20,i))}}function Is(e,t,a,o,r,i,l,s,d){let u=d?.25:1,c={},p=Math.max(1,i/2-s);if(c.db=Math.max(-l,Math.min(l,t.db-o*u/p*l/ma(e))),e.moveHz){let m=t.hz*Math.exp(a*u/Math.max(1,r)*ha);c.hz=Math.max(e.minHz??_e,Math.min(e.maxHz??Et,m))}return c}function Hs(e,t,a,o,r){let i=Math.max(0,a.left)+1,l=Math.min(a.right,r)-1,s=Math.min(t.width*3+o*2,l-i),d=Math.max(i,Math.min(e.left,l-s));return{left:Math.round(d-t.left),top:Math.round(e.top-t.top),width:Math.round(s)}}var oe=new WeakMap;function Os(e,t){let a=document.createElement("div");a.className="nc-eq",a.dataset.ncId=e.id,a.dataset.ncEq="",a.setAttribute("role","group");let o=document.createElement("div");o.className="nc-eq-plot";let r=document.createElement("canvas");r.className="nc-eq-spectrum",r.setAttribute("aria-hidden","true");let i=document.createElement("canvas");i.className="nc-eq-curve",i.setAttribute("aria-hidden","true");let l=document.createElement("span");l.className="nc-eq-tip",l.setAttribute("aria-hidden","true"),l.hidden=!0,o.append(r,i);for(let d of e.bands)o.append(js(a,d,t));o.append(l),o.addEventListener("click",d=>{if(!Ur(a)||d.button>0)return;let u=_r(a)?.querySelector("[data-nc-max-toggle]");u instanceof HTMLElement&&u.click()}),a.append(o);let s=document.createElement("i");return s.className="nc-token-probe",s.dataset.ncProbe="",a.append(s),oe.set(a,{control:e,cache:null,spec:null,active:null}),Hr(a,e),a}function fa(e,t){return[...e.querySelectorAll(".nc-eq-node")].find(a=>a.dataset.band===t)??null}function js(e,t,a){let o=document.createElement("div");o.className="nc-eq-node",o.tabIndex=0,o.dataset.band=t.id,o.setAttribute("role","slider"),o.setAttribute("aria-orientation","vertical");let r=()=>{let u=a(e);return u?.type==="eqGraph"?u:null},i=()=>r()?.bands.find(u=>u.id===t.id)??null,l=null;o.addEventListener("pointerdown",u=>{if(u.button!==0)return;let c=i();if(!c)return;u.preventDefault(),o.focus({preventScroll:!0}),o.setPointerCapture?.(u.pointerId);let p=u.ctrlKey&&c.moveQ===!0;l={id:u.pointerId,x:u.clientX,y:u.clientY,start:{hz:c.hz,db:c.db,q:c.q},q:p},o.dataset.drag=p?"q":"true",Fe(e,t.id),hn(e,t.id)}),o.addEventListener("pointermove",u=>{if(!l||u.pointerId!==l.id)return;let c=r(),p=i(),m=oe.get(e);if(!c||!p)return;if(l.q)return c.onBand(p.id,Rs(p,l.start.q,u.clientY-l.y,u.shiftKey));if(!m?.box)return;let{w:h,h:x,pad:y}=m.box;c.onBand(p.id,Is(p,l.start,u.clientX-l.x,u.clientY-l.y,h,x,c.range??18,y,u.shiftKey))});let s=u=>{!l||u.pointerId!==l.id||(l=null,delete o.dataset.drag,e.ownerDocument.activeElement!==o&&!o.matches(":hover")&&Fe(e,null))};o.addEventListener("pointerup",s),o.addEventListener("pointercancel",s),o.addEventListener("contextmenu",u=>u.preventDefault()),o.addEventListener("dblclick",u=>{u.preventDefault(),r()?.onReset?.(t.id)}),o.addEventListener("keydown",u=>{let c=r(),p=i();if(!c||!p)return;let m=Bs(p,u.key,u.shiftKey,c.range??18);m&&(u.preventDefault(),m==="reset"?c.onReset?.(p.id):c.onBand(p.id,m),Fe(e,p.id))});let d=null;return o.addEventListener("wheel",u=>{let c=r(),p=i();if(!c||!p?.moveQ)return;u.preventDefault();let m=u.timeStamp;(!d||m-d.t>400)&&(d={q:p.q,t:m});let h=u.deltaMode===1?u.deltaY*16:u.deltaMode===2?u.deltaY*400:u.deltaY;d.q=Math.max(p.minQ??.1,Math.min(p.maxQ??20,d.q*2**(-h/240))),d.t=m,c.onBand(p.id,{q:d.q}),Fe(e,p.id)},{passive:!1}),o.addEventListener("pointerenter",()=>Fe(e,t.id)),o.addEventListener("focus",()=>{Fe(e,t.id),hn(e,t.id)}),o.addEventListener("pointerleave",()=>{!l&&e.ownerDocument.activeElement!==o&&Fe(e,null)}),o.addEventListener("blur",()=>{l||Fe(e,null),oe.get(e)?.linkedBand===t.id&&hn(e,null)}),o}function hn(e,t){let a=oe.get(e);if(!a)return;for(let l of a.linked??[])delete l.dataset.ncEqLinked,l.style.removeProperty("--nc-eq-tone");a.linked=[],a.linkedBand=t;let o=t?a.control.bands.find(l=>l.id===t):null;if(!o?.targets?.length)return;let r=e.ownerDocument,i=fa(e,t)?.dataset.tone;for(let l of o.targets){let s=r.getElementById(l),d=s?.closest("[data-nc-slider], .nc-ctl")??s?.parentElement;!(d instanceof HTMLElement)||a.linked.includes(d)||(d.dataset.ncEqLinked="",i&&d.style.setProperty("--nc-eq-tone",`var(--nc-ui-eq-band-${i})`),a.linked.push(d))}}function Fe(e,t){let a=oe.get(e);if(!a)return;let o=a.active!==t;a.active=t,o?tt(e):ga(e)}function ga(e){let t=oe.get(e),a=e.querySelector(".nc-eq-tip");if(!t||!(a instanceof HTMLElement))return;let o=t.active?t.control.bands.find(y=>y.id===t.active):null;for(let y of e.querySelectorAll(".nc-eq-node"))y instanceof HTMLElement&&(o&&y.dataset.band===o.id?y.dataset.active="true":delete y.dataset.active);if(!o||!t.box){a.hidden=!0;return}let r=[Rr(o.hz),Ir(o.db)];o.kind==="peak"?r.push(`Q ${o.q.toFixed(1)}`):r.push(o.kind==="lowshelf"?"shelf below":"shelf above");let i=a.ownerDocument.createElement("span");i.className="nc-eq-tip-name",i.textContent=o.label,a.replaceChildren(i,...r.map(y=>{let f=a.ownerDocument.createElement("span");return f.textContent=y,f})),a.dataset.tone=String(ba(t.control,o)),a.hidden=!1;let{w:l,h:s,pad:d}=t.box,u=Qe(o.hz,l),c=qe(o.db*ma(o),s,t.control.range??18,d),p=a.offsetWidth,m=a.offsetHeight,h=Math.max(0,Math.min(l-p,u-p/2)),x=c-m-d*1.5>=0?c-m-d*1.5:Math.min(s-m,c+d*1.5);a.style.left=`${Math.round(h)}px`,a.style.top=`${Math.round(x)}px`}var Oo={low:1,mid:2,high:3,lowmid:4,highmid:5};function ba(e,t){return t&&Oo[t.id]?Oo[t.id]:Math.max(0,e.bands.indexOf(t))%5+1}function Hr(e,t){let a=oe.get(e);if(!a)return;a.control=t,e.setAttribute("aria-label",t.label??"EQ curve"),t.help?e.setAttribute("data-nc-help",t.help):e.removeAttribute("data-nc-help"),e.dataset.on=t.on===!1?"false":"true",va(e);let o=t.range??18;t.bands.forEach(r=>{let i=fa(e,r.id);i instanceof HTMLElement&&(i.dataset.tone=String(ba(t,r)),i.dataset.kind=r.kind,i.setAttribute("aria-label",`${r.label} band`),i.setAttribute("aria-valuemin",String(-o)),i.setAttribute("aria-valuemax",String(o)),i.setAttribute("aria-valuenow",String(r.db)),i.setAttribute("aria-valuetext",r.valueText??`${Ir(r.db)}, ${Rr(r.hz)}`),i.setAttribute("aria-keyshortcuts",r.moveQ?"ArrowUp ArrowDown ArrowLeft ArrowRight PageUp PageDown Delete":"ArrowUp ArrowDown Delete"),r.help?i.setAttribute("data-nc-help",r.help):i.removeAttribute("data-nc-help"))}),tt(e),Xs(e)}function Or(e){let t=Math.max(1,e.clientWidth||0),a=Math.max(1,e.clientHeight||0),o=e.ownerDocument.defaultView?.devicePixelRatio||1,r=Math.max(1,Math.round(t*o)),i=Math.max(1,Math.round(a*o));(e.width!==r||e.height!==i)&&(e.width=r,e.height=i);let l=e.getContext("2d");return l?.setTransform(o,0,0,o,0,0),{ctx:l,w:t,h:a}}function jr(e){return{curve:Le(e,"eq-curve"),fill:Le(e,"eq-fill"),quiet:Le(e,"text-sub"),grid:Le(e,"eq-grid"),zero:Le(e,"divider"),label:Le(e,"text-sub"),spectrum:Le(e,"eq-spectrum"),bands:[1,2,3,4,5].map(t=>Le(e,`eq-band-${t}`))}}function _s(e,t){return`${t}|${e.sampleRate??""}|${e.bands.map(a=>`${a.id}:${a.hz}:${a.db}:${a.q}`).join(",")}`}function tt(e){oe.has(e)&&va(e);let t=oe.get(e),a=e.querySelector(".nc-eq-curve");if(!t||!(a instanceof HTMLCanvasElement)||!e.isConnected)return;let o=t.control,{ctx:r,w:i,h:l}=Or(a);if(!r)return;let s=Math.max(8,Math.round(l*.06)),d=o.range??18;t.box={w:i,h:l,pad:s},t.colours=jr(e);let u=t.colours,c=_s(o,i);if(!t.cache||t.cache.key!==c){let R=Math.max(64,Math.ceil(i)+1),M=new Float64Array(R);for(let v=0;v<R;v++)M[v]=Dt(v/(R-1)*i,i);let C=null;try{C=typeof o.response=="function"?o.response(M):null}catch{C=null}t.cache={key:c,freqs:M,total:C?.total??new Float64Array(R),bands:C?.bands??[]}}r.clearRect(0,0,i,l);let p=Ts(e),m=o.on!==!1;Us(r,i,l,d,s,u,p);let{freqs:h,total:x,bands:y}=t.cache,f=Array.from(h,R=>Qe(R,i)),b=qe(0,l,d,s);y.forEach((R,M)=>{if(!R||!R.some(A=>Math.abs(A)>.05))return;let C=m?u.bands[ba(o,o.bands[M])-1]:u.quiet,v=Array.from(R,A=>qe(A,l,d,s));r.save(),t.active&&o.bands[M]?.id===t.active&&(r.globalAlpha=.14,r.fillStyle=C,jo(r,f,v,b)),r.globalAlpha=m?.75:.4,r.strokeStyle=C,r.lineWidth=.75,mn(r,f,v),r.restore()});let $=Array.from(x,R=>qe(R,l,d,s)),g=m?u.curve:u.quiet;r.save(),r.fillStyle=m?u.fill:u.quiet,r.globalAlpha=m?.2:.08,jo(r,f,$,b),r.restore(),r.save(),r.strokeStyle=m?u.fill:g,r.lineJoin="round",r.lineCap="round",m&&(r.globalAlpha=.16,r.lineWidth=4,mn(r,f,$)),r.globalAlpha=1,r.strokeStyle=g,r.lineWidth=1.25,mn(r,f,$),r.restore(),Gs(e),ga(e)}function Us(e,t,a,o,r,i,l){e.save(),e.lineWidth=1;for(let d=10;d<=1e4;d*=10)for(let u=1;u<=9;u++){let c=d*u;if(c<_e||c>Et)continue;let p=Math.round(Qe(c,t))+.5;e.globalAlpha=Ho.includes(c)?.9:.35,e.strokeStyle=i.grid,e.beginPath(),e.moveTo(p,0),e.lineTo(p,a),e.stroke()}for(let d of zs)if(!(d>o))for(let u of[1,-1]){let c=Math.round(qe(d*u,a,o,r))+.5;e.globalAlpha=d===12?.75:.4,e.strokeStyle=i.grid,e.beginPath(),e.moveTo(0,c),e.lineTo(t,c),e.stroke()}e.globalAlpha=1,e.strokeStyle=i.zero;let s=Math.round(qe(0,a,o,r))+.5;e.beginPath(),e.moveTo(0,s),e.lineTo(t,s),e.stroke(),e.font=l,e.fillStyle=i.label,e.globalAlpha=.9,e.textBaseline="bottom",e.textAlign="left";for(let d of Ho){let u=d>=1e3?`${d/1e3}k`:String(d),c=e.measureText(u).width,p=Qe(d,t)+3;e.fillText(u,p+c+2>t?Qe(d,t)-c-3:p,a-2)}e.textBaseline="bottom",e.textAlign="right";for(let d of[12,0,-12]){if(Math.abs(d)>o)continue;let u=qe(d,a,o,r);e.fillText(d>0?`+${d}`:d<0?`−${-d}`:"0",t-3,Math.round(u)-1)}e.restore()}function Ht(e,t,a){e.moveTo(t[0],a[0]);for(let o=1;o<t.length-1;o++){let r=(t[o]+t[o+1])/2,i=(a[o]+a[o+1])/2;e.quadraticCurveTo(t[o],a[o],r,i)}e.lineTo(t[t.length-1],a[a.length-1])}function mn(e,t,a){e.beginPath(),Ht(e,t,a),e.stroke()}function jo(e,t,a,o){e.beginPath(),Ht(e,t,a),e.lineTo(t[t.length-1],o),e.lineTo(t[0],o),e.closePath(),e.fill()}function _r(e){return e.closest("[data-nc-maxable]")}function Vs(e){let t=e.ownerDocument?.defaultView;try{return!!t?.matchMedia?.("(hover: hover) and (pointer: fine)").matches}catch{return!1}}function Ur(e){let t=_r(e);return!!t&&!t.hasAttribute("data-nc-max")&&!Vs(e)}function va(e){let t=Ur(e);t?e.dataset.locked="":delete e.dataset.locked;for(let a of e.querySelectorAll(".nc-eq-node"))a instanceof HTMLElement&&(a.setAttribute("tabindex",t?"-1":"0"),t?a.setAttribute("aria-hidden","true"):a.removeAttribute("aria-hidden"));if(t){let a=oe.get(e);a?.active&&(a.active=null,ga(e))}return t}function Gs(e){va(e);let t=oe.get(e);if(!t?.box)return;let{w:a,h:o,pad:r}=t.box,i=t.control.range??18;for(let l of t.control.bands){let s=fa(e,l.id);s instanceof HTMLElement&&(s.style.left=`${Qe(l.hz,a).toFixed(1)}px`,s.style.top=`${qe(l.db*ma(l),o,i,r).toFixed(1)}px`)}}function Ys(e,t,a,o){let r=o/2/a,i=new Float32Array(e),l=new Float32Array(e),s=new Float32Array(e);for(let d=0;d<e;d++){let u=(d-.5)/(e-1)*t,c=(d+.5)/(e-1)*t,p=Dt(u,t),m=Dt(c,t),h=Dt(d/(e-1)*t,t);i[d]=Math.min(a-1,p/r),l[d]=Math.min(a-1,m/r),s[d]=qs*Math.log2(h/1e3)}return{lo:i,hi:l,tilt:s}}function Ws(e,t,a){let o=Math.floor(t),r=Math.ceil(a);if(r-o<=1){let l=t-o,s=e[o]??-1/0,d=e[Math.min(e.length-1,o+1)]??s;return s+(d-s)*l}let i=-1/0;for(let l=o;l<=r&&l<e.length;l++)e[l]>i&&(i=e[l]);return i}function Xs(e){let t=oe.get(e);if(t){if(!t.control.spectrum){Gr(e);return}if(!t.spec){t.spec={analyser:null,buf:null,disp:null,map:null,raf:0,timer:0,last:0,loud:0,visible:!1,io:null};let a=e.ownerDocument.defaultView?.IntersectionObserver;a?(t.spec.io=new a(o=>{let r=oe.get(e)?.spec;r&&(r.visible=o.some(i=>i.isIntersecting),Dn(e))}),t.spec.io.observe(e)):t.spec.visible=!0}Dn(e)}}function Dn(e){let t=oe.get(e),a=t?.spec;if(!a)return;let o=e.ownerDocument;if(!(e.isConnected&&a.visible&&o.visibilityState!=="hidden"&&t.control.spectrum)){Vr(e);return}if(!a.analyser){if(a.source=t.control.spectrum,a.analyser=a.source.open?.()??null,!a.analyser)return;a.buf=new Float32Array(a.analyser.frequencyBinCount),a.loud=qn(e),a.onVis||(a.onVis=()=>Dn(e),o.addEventListener("visibilitychange",a.onVis))}!a.raf&&!a.timer&&Nn(e,!1)}function qn(e){return e.ownerDocument.defaultView?.performance?.now()??Date.now()}function Nn(e,t){let a=oe.get(e)?.spec,o=e.ownerDocument.defaultView;!a||!o||(t?a.timer=o.setTimeout(()=>(a.timer=0,fn(e,qn(e))),Ls):typeof o.requestAnimationFrame=="function"?a.raf=o.requestAnimationFrame(r=>(a.raf=0,fn(e,r))):a.timer=o.setTimeout(()=>(a.timer=0,fn(e,qn(e))),Fn))}function Vr(e){let t=oe.get(e)?.spec;if(!t)return;let a=e.ownerDocument.defaultView;t.raf&&a?.cancelAnimationFrame?.(t.raf),t.timer&&a?.clearTimeout(t.timer),t.raf=0,t.timer=0,t.analyser&&(t.source?.close?.(),t.analyser=null,t.source=null),t.disp&&t.disp.fill(-1/0);let o=e.querySelector(".nc-eq-spectrum");o instanceof HTMLCanvasElement&&o.getContext("2d")?.clearRect(0,0,o.width,o.height)}function Gr(e){let t=oe.get(e)?.spec;if(!t)return;Vr(e),t.io?.disconnect(),t.onVis&&e.ownerDocument.removeEventListener("visibilitychange",t.onVis);let a=oe.get(e);a&&(a.spec=null)}function fn(e,t){let a=oe.get(e),o=a?.spec;if(!a||!o)return;if(!e.isConnected){Gr(e);return}if(!o.analyser)return;if(t-o.last<Fn-4&&!o.idle){Nn(e,!1);return}let r=o.last?Math.min(.25,(t-o.last)/1e3):Fn/1e3;o.last=t;let i=e.querySelector(".nc-eq-spectrum");if(!(i instanceof HTMLCanvasElement))return;let{ctx:l,w:s,h:d}=Or(i);if(!l)return;let u=Math.max(16,Math.round(s/2)),c=o.analyser.context?.sampleRate??a.control.sampleRate??48e3;(!o.map||o.map.cols!==u||o.map.w!==s||o.map.sr!==c)&&(o.map={cols:u,w:s,sr:c,...Ys(u,s,o.buf.length,c)},o.disp=new Float32Array(u).fill(-1/0)),o.analyser.getFloatFrequencyData(o.buf);let p=-1/0,m=Ns*r,{lo:h,hi:x,tilt:y}=o.map;for(let b=0;b<u;b++){let $=Ws(o.buf,h[b],x[b]);$>p&&(p=$);let g=$+y[b],R=o.disp[b]-m;o.disp[b]=g>R?g:R}p>Fs&&(o.loud=t);let f=t-o.loud>Ds;l.clearRect(0,0,s,d),(!f||o.disp.some(b=>b>Re))&&Ks(l,s,d,o.disp,a.colours??jr(e)),o.idle=f&&!o.disp.some(b=>b>Re),Nn(e,o.idle)}function Ks(e,t,a,o,r){let i=o.length,l=new Array(i),s=new Array(i),d=u=>{let c=o[Math.max(0,Math.min(i-1,u))];return Number.isFinite(c)?c:Re};for(let u=0;u<i;u++){let c=d(u)*.36+(d(u-1)+d(u+1))*.22+(d(u-2)+d(u+2))*.1,p=(Math.max(Re,Math.min(Io,Number.isFinite(c)?c:Re))-Re)/(Io-Re);l[u]=u/(i-1)*t,s[u]=a-p*a}e.save(),e.fillStyle=r.spectrum,e.globalAlpha=.13,e.beginPath(),Ht(e,l,s),e.lineTo(t,a),e.lineTo(0,a),e.closePath(),e.fill(),e.globalAlpha=.32,e.strokeStyle=r.spectrum,e.lineWidth=1,e.beginPath(),Ht(e,l,s),e.stroke(),e.restore()}var fe=new WeakMap,Qs=450,Zs=6,Js=33,gn=24,ec="http://www.w3.org/2000/svg";function tc(e,t){let a=1-e/Math.max(1,t);return Math.round(Math.max(0,Math.min(1,a))*100)/100}function nc(e,t){for(let a=0;a<t.length;a++)if(e<t[a])return a;return t.length-1}function ac(e,t,a,o,r){let i=e.slice();if(t===o)return i[o]=r,i;let l=t<o?1:-1;for(let s=t;s!==o+l;s+=l){let d=(s-t)/(o-t);i[s]=Math.round((a+(r-a)*d)*100)/100}return i}function oc(e,t){let a=e.steps[t],o=(e.shapes??[]).find(i=>i.value===a.shape),r=e.played!==void 0&&t>=e.played?", not playing":"";return`Step ${t+1} of ${e.steps.length}: ${Math.round(a.level*100)}%${o?`, ${o.label}`:""}${r}`}function Ie(e,t){let a=document.createElementNS(ec,e);for(let[o,r]of Object.entries(t))a.setAttribute(o,String(r));return a}function Yr(e){let t=Ie("svg",{class:"nc-lsteps-ico",viewBox:"0 0 20 10","aria-hidden":"true",focusable:"false"});return t.append(Ie("path",{d:e})),t}function rc(e,t){let a=document.createElement("div");a.className="nc-lsteps",a.dataset.ncId=e.id,a.dataset.ncLsteps="",a.setAttribute("role","group");let o=document.createElement("div");o.className="nc-lsteps-plot",o.tabIndex=0,o.setAttribute("role","slider"),o.setAttribute("aria-orientation","vertical"),o.setAttribute("aria-valuemin","0"),o.setAttribute("aria-valuemax","100"),o.setAttribute("aria-keyshortcuts","ArrowLeft ArrowRight ArrowUp ArrowDown PageUp PageDown Enter");let r=document.createElement("div");r.className="nc-lsteps-axis",r.setAttribute("aria-hidden","true");let i=document.createElement("div");i.className="nc-lsteps-shapes",i.setAttribute("role","tablist");let l=document.createElement("div");l.className="nc-lsteps-pick",l.setAttribute("role","menu"),l.hidden=!0,a.append(o,r,i,l);let s=document.createElement("i");s.className="nc-token-probe",s.dataset.ncProbe="",a.append(s);let d={control:e,lookup:t,focus:0,drag:null,timer:0,loop:0,last:-2,lastLocked:null,count:-1,shapeKey:"",outside:null};return fe.set(a,d),lc(a,o),sc(a,l),Wr(a,e),a}function ve(e){let t=fe.get(e),a=t?.lookup?.(e);return a?.type==="levelSteps"?a:t?.control}function ic(e){return[...e.querySelectorAll(".nc-lsteps-step")].map(t=>t.getBoundingClientRect().right)}function bn(e,t){let a=(e.querySelector(".nc-lsteps-step")??e).getBoundingClientRect(),o=ic(e);return{i:nc(t.clientX,o),level:tc(t.clientY-a.top,a.height)}}function lc(e,t){let a=fe.get(e),o=()=>{a.timer&&(clearTimeout(a.timer),a.timer=0)};t.addEventListener("pointerdown",i=>{let l=ve(e);if(!l||i.button>0||!l.steps.length)return;i.preventDefault(),Ot(e),t.setPointerCapture?.(i.pointerId);let s=bn(t,i),d=l.steps.map(u=>u.level);a.drag={id:i.pointerId,x:i.clientX,y:i.clientY,start:d,levels:d,i:s.i,level:s.level,moved:!1,long:!1},a.focus=s.i,_o(e,s.i,s.level,s.i,s.level,!1),o(),a.timer=setTimeout(()=>{a.timer=0;let u=a.drag;!u||u.moved||(u.long=!0,ve(e)?.onLevels(u.start.slice(),!0),vn(e,u.i))},Qs)}),t.addEventListener("pointermove",i=>{let l=a.drag;if(!l||l.id!==i.pointerId||l.long||!l.moved&&Math.hypot(i.clientX-l.x,i.clientY-l.y)<Zs)return;l.moved=!0,o();let s=bn(t,i);_o(e,l.i,l.level,s.i,s.level,!1),l.i=s.i,l.level=s.level});let r=i=>{let l=a.drag;!l||l.id!==i.pointerId||(o(),a.drag=null,t.releasePointerCapture?.(i.pointerId),l.long||ve(e)?.onLevels(l.levels.slice(),!0),zn(e,-1))};t.addEventListener("pointerup",r),t.addEventListener("pointercancel",i=>{let l=a.drag;!l||l.id!==i.pointerId||(o(),a.drag=null,l.long||ve(e)?.onLevels(l.start.slice(),!0),zn(e,-1))}),t.addEventListener("contextmenu",i=>{ve(e)?.onShape&&(i.preventDefault(),vn(e,bn(t,i).i))}),t.addEventListener("keydown",i=>{let l=ve(e);if(!l||!l.steps.length)return;let s=l.steps.length,d=Math.min(a.focus,s-1),u=l.steps[d].level,c=p=>{let m=l.steps.map(h=>h.level);m[d]=Math.round(Math.max(0,Math.min(1,p))*100)/100,l.onLevels(m,!0)};switch(i.key){case"ArrowLeft":a.focus=(d-1+s)%s;break;case"ArrowRight":a.focus=(d+1)%s;break;case"ArrowUp":c(u+(i.shiftKey?.01:.05));break;case"ArrowDown":c(u-(i.shiftKey?.01:.05));break;case"PageUp":c(u+.25);break;case"PageDown":c(u-.25);break;case"Home":c(1);break;case"End":c(0);break;case"Enter":case" ":if(!l.onShape)return;vn(e,d);break;default:return}i.preventDefault(),Bn(e)}),t.addEventListener("focus",()=>Bn(e)),t.addEventListener("blur",()=>{for(let i of t.querySelectorAll("[data-focus]"))i.removeAttribute("data-focus")})}function _o(e,t,a,o,r,i){let l=fe.get(e).drag;l&&(l.levels=ac(l.levels,t,a,o,r),zn(e,o,l.levels[o]),ve(e)?.onLevels(l.levels.slice(),i))}function zn(e,t,a){for(let o of e.querySelectorAll(".nc-lsteps-step"))Number(o.dataset.i)===t?(o.dataset.dragging="true",o.dataset.level=`${Math.round(a*100)}%`):o.removeAttribute("data-dragging")}function Bn(e){let t=fe.get(e),a=e.querySelector(".nc-lsteps-plot"),o=ve(e);if(!a||!o)return;for(let i of a.querySelectorAll(".nc-lsteps-step"))Number(i.dataset.i)===t.focus?i.dataset.focus="true":i.removeAttribute("data-focus");let r=Math.min(t.focus,o.steps.length-1);a.setAttribute("aria-valuenow",String(Math.round((o.steps[r]?.level??0)*100))),a.setAttribute("aria-valuetext",oc(o,r))}function sc(e,t){t.addEventListener("keydown",a=>{if(a.key==="Escape"){a.preventDefault(),Ot(e,!0);return}let o=[...t.querySelectorAll("button")],r=o.indexOf(a.target);(a.key==="ArrowRight"||a.key==="ArrowDown")&&(a.preventDefault(),o[(r+1)%o.length]?.focus()),(a.key==="ArrowLeft"||a.key==="ArrowUp")&&(a.preventDefault(),o[(r-1+o.length)%o.length]?.focus())}),fe.get(e).outside=a=>{!t.hidden&&!t.contains(a.target)&&Ot(e)}}function vn(e,t){let a=ve(e),o=e.querySelector(".nc-lsteps-pick"),r=e.querySelector(".nc-lsteps-plot");if(!a?.onShape||!o||!r)return;let i=fe.get(e);i.focus=t,o.textContent="";let l=document.createElement("span");l.className="nc-lsteps-pick-head",l.textContent=`Step ${t+1}`,o.append(l);for(let h of a.shapes??[]){let x=document.createElement("button");x.type="button",x.setAttribute("role","menuitemradio"),x.setAttribute("aria-checked",a.steps[t]?.shape===h.value?"true":"false"),h.icon&&x.append(Yr(h.icon)),x.append(document.createTextNode(h.label)),x.addEventListener("click",()=>{ve(e)?.onShape?.(t,h.value),Ot(e,!0)}),o.append(x)}o.setAttribute("aria-label",`Shape of step ${t+1}`),o.hidden=!1,e.ownerDocument.addEventListener("pointerdown",i.outside,!0);let s=r.querySelector(`.nc-lsteps-step[data-i="${t}"]`),d=e.getBoundingClientRect(),u=s?.getBoundingClientRect(),c=o.getBoundingClientRect().width,p=u?u.left+u.width/2-d.left:0,m=Math.max(0,Math.min(d.width-c,p-c/2));o.style.setProperty("--nc-lsteps-pick-x",`${Math.round(m)}px`),o.querySelector('[aria-checked="true"]')?.focus?.()??o.querySelector("button")?.focus?.()}function Ot(e,t=!1){let a=e.querySelector(".nc-lsteps-pick");!a||a.hidden||(e.ownerDocument.removeEventListener("pointerdown",fe.get(e).outside,!0),a.hidden=!0,a.textContent="",t&&e.querySelector(".nc-lsteps-plot")?.focus?.())}function cc(e,t){let a=fe.get(e),o=e.querySelector(".nc-lsteps-plot"),r=e.querySelector(".nc-lsteps-axis");if(a.count!==t){a.count=t,o.textContent="",r.textContent="";for(let i=0;i<t;i++){let l=document.createElement("div");l.className="nc-lsteps-step",l.dataset.i=String(i),i%4===0&&i>0&&(l.dataset.beat="true");let s=Ie("svg",{viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":"true",focusable:"false"});s.append(Ie("rect",{class:"nc-lsteps-level",x:0,y:100,width:100,height:0}),Ie("path",{class:"nc-lsteps-env",d:""}),Ie("path",{class:"nc-lsteps-top",d:""}),Ie("line",{class:"nc-lsteps-floor",x1:0,y1:100,x2:100,y2:100})),l.append(s),o.append(l);let d=document.createElement("span");i%4===0&&(d.textContent=String(i+1)),i%4===0&&i>0&&(d.dataset.beat="true"),r.append(d)}}}function Wr(e,t){let a=fe.get(e);if(!a)return;a.control=t;let o=t.steps.length;cc(e,o),e.setAttribute("aria-label",t.label??"Steps"),t.help?e.setAttribute("data-nc-help",t.help):e.removeAttribute("data-nc-help"),e.dataset.on=t.on===!1?"false":"true";let r=e.querySelector(".nc-lsteps-plot");r.setAttribute("aria-label",t.label??"Steps");let i=Math.max(.5,Math.min(.75,t.swing??.5)),l=r.querySelectorAll(".nc-lsteps-step"),s=e.querySelectorAll(".nc-lsteps-axis > span");t.steps.forEach((h,x)=>{let y=l[x];if(!y)return;let f=String((x%2?1-i:i)*2);y.style.setProperty("--nc-lsteps-grow",f),s[x]?.style.setProperty("--nc-lsteps-grow",f),t.played!==void 0&&x>=t.played?y.dataset.out="true":y.removeAttribute("data-out"),y.dataset.zero=h.level<=0?"true":"false";let b=Math.max(0,Math.min(1,h.level)),$=y.querySelector(".nc-lsteps-level");$.setAttribute("y",String(100-b*100)),$.setAttribute("height",String(b*100));let g=t.curve?t.curve(x,gn):null,R="M0 100",M="";for(let C=0;C<=gn;C++){let v=g?Math.max(0,Math.min(1,g[C]??b)):b,A=C/gn*100,E=100-v*100;R+=` L${A.toFixed(2)} ${E.toFixed(2)}`,M+=`${C?" L":"M"}${A.toFixed(2)} ${E.toFixed(2)}`}y.querySelector(".nc-lsteps-env").setAttribute("d",`${R} L100 100 Z`),y.querySelector(".nc-lsteps-top").setAttribute("d",M)});let d=e.querySelector(".nc-lsteps-shapes"),u=(t.shapes??[]).map(h=>`${h.value}:${h.label}`).join();if(u!==a.shapeKey){a.shapeKey=u,d.textContent="";for(let h of t.shapes??[]){let x=document.createElement("button");x.type="button",x.className="nc-lsteps-shape",x.setAttribute("role","tab"),x.dataset.shape=String(h.value),h.icon&&x.append(Yr(h.icon)),x.append(document.createTextNode(h.label)),x.addEventListener("click",()=>ve(e)?.onShapeAll?.(h.value)),d.append(x)}}d.hidden=!(t.shapes?.length&&t.onShapeAll),d.setAttribute("aria-label",t.shapesLabel??"Shape of every step");let c=t.played??o,p=t.steps[0]?.shape,m=t.steps.slice(0,c).every(h=>h.shape===p);for(let h of d.querySelectorAll(".nc-lsteps-shape")){let x=m&&h.dataset.shape===String(p);h.setAttribute("aria-selected",x?"true":"false"),h.tabIndex=x||!m&&h===d.firstElementChild?0:-1}a.focus>=o&&(a.focus=0),Bn(e),a.last=-2,dc(e)}function dc(e){let t=fe.get(e),a=e.ownerDocument?.defaultView;if(!t||t.loop||!t.control.playhead||!a?.requestAnimationFrame){t&&!t.control.playhead&&wn(e,null);return}let o=0,r=i=>{if(t.loop=0,!e.isConnected||!t.control.playhead){wn(e,null);return}i-o>=Js&&(o=i,wn(e,t.control.playhead())),t.loop=a.requestAnimationFrame(r)};t.loop=a.requestAnimationFrame(r)}function wn(e,t){let a=fe.get(e),o=t&&Number.isInteger(t.step)?t.step:-1,r=!!t?.locked;if(!(a.last===o&&a.lastLocked===r)){a.last=o,a.lastLocked=r;for(let i of e.querySelectorAll(".nc-lsteps-step"))Number(i.dataset.i)===o?(i.dataset.playhead="true",i.dataset.locked=r?"true":"false"):(i.removeAttribute("data-playhead"),i.removeAttribute("data-locked"));e.dataset.free=t&&!r?"true":"false"}}var uc=.8912509381337456,Pn=32,pc=250,hc=1200,mc=.2,Xr=1.5;function fc(e){let t=Number(e);if(!(t>0))return 0;let a=(20*Math.log10(t)- -48)/48;return a<=0?0:a>=1?1:a}function gc(e=globalThis.document){let t=e.createElement("span");t.className="nc-fx-level",t.setAttribute("aria-hidden","true"),t.dataset.ncRows="2";for(let a of["in","out"]){let o=e.createElement("span");o.className="nc-fx-level-bar",o.dataset.ncLevel=a;let r=e.createElement("span");r.className="nc-fx-level-fill",o.append(r),t.append(o)}return t}var jt=new WeakMap,Uo=new WeakMap;function Vo(e,t,a){let o=e.ownerDocument?.defaultView;if(typeof o?.getComputedStyle!="function")return a;let r=String(o.getComputedStyle(e).getPropertyValue(`--nc-ui-${t}`)??"").trim(),i=Number.parseFloat(r);return Number.isFinite(i)?r.endsWith("ms")?i/1e3:i:a}function bc(e){let t=Uo.get(e);if(t)return t;let a=e.defaultView;t={doc:e,recs:new Set,io:null,raf:0,timer:0,last:0,loud:0,idle:!1,frames:0};let o=a?.IntersectionObserver;return o&&(t.io=new o(r=>{for(let i of r){let l=jt.get(i.target);l&&(l.seen.set(i.target,i.isIntersecting),mt(l))}Ke(t)})),e.addEventListener("visibilitychange",()=>{for(let r of t.recs)mt(r);Ke(t)}),Uo.set(e,t),t}var Kr=e=>e.els.some(t=>t.isConnected);function vc(e){if(!e.loop.io)return Kr(e);for(let t of e.els)if(e.seen.get(t)===!0&&t.isConnected)return!0;return!1}function mt(e){let t=!e.dead&&!!e.source&&vc(e)&&e.loop.doc.visibilityState!=="hidden";if(t&&!e.open){let a=typeof e.source.open=="function"?e.source.open():!0;e.open=a!==!1,e.open&&(e.loop.loud=wa(e.loop))}else!t&&e.open&&(e.open=!1,e.source?.close?.(),Hn(e))}function wa(e){return e.doc.defaultView?.performance?.now()??Date.now()}function Ke(e){let t=!1;for(let a of e.recs)a.open&&(t=!0);if(!t){Qr(e);return}e.idle&&e.timer&&(e.doc.defaultView?.clearTimeout(e.timer),e.timer=0,e.idle=!1,e.loud=wa(e)),!e.raf&&!e.timer&&Rn(e,!1)}function Rn(e,t){let a=e.doc.defaultView;if(!a)return;let o=()=>Go(e,wa(e));t?e.timer=a.setTimeout(()=>(e.timer=0,o()),pc):typeof a.requestAnimationFrame=="function"?e.raf=a.requestAnimationFrame(r=>(e.raf=0,Go(e,r))):e.timer=a.setTimeout(()=>(e.timer=0,o()),Pn)}function Qr(e){let t=e.doc.defaultView;e.raf&&t?.cancelAnimationFrame?.(e.raf),e.timer&&t?.clearTimeout(e.timer),e.raf=0,e.timer=0,e.idle=!1,e.last=0}function Go(e,t){if(t-e.last<Pn-4&&!e.idle&&e.last){Rn(e,!1);return}let a=e.last?Math.min(.25,(t-e.last)/1e3):Pn/1e3;e.last=t,e.frames++;let o=!1,r=!1;for(let i of e.recs){if(!Kr(i)){(i.placed||e.frames-i.born>90)&&Zr(i);continue}i.placed=!0,i.open&&(r=!0,wc(i,a,t)&&(e.loud=t),(i.disp[0]>0||i.disp[1]>0)&&(o=!0))}if(!r){Qr(e);return}e.idle=t-e.loud>hc&&!o,Rn(e,e.idle)}function wc(e,t,a){if(e.fall<0){let m=e.els[0];e.fall=Vo(m,"motion-meter-fall",mc),e.hold=Vo(m,"motion-meter-hold",Xr)}let o=null;try{o=e.source.read()}catch{o=null}let r=typeof o=="number",i=r?o:Number(o?.in)||0,l=!r&&o!==null&&typeof o=="object"&&typeof o.out=="number",s=l&&Number(o.out)||0,d=l?"2":"1";if(e.rows!==d){e.rows=d;for(let m of e.els)m.dataset.ncRows=d}let u=e.fall>0?Math.exp(-t/e.fall):0,c=[i,s],p=!1;for(let m=0;m<2;m++){let h=fc(c[m]);h>0&&(p=!0),e.disp[m]=h>=e.disp[m]?h:h+(e.disp[m]-h)*u,e.disp[m]<.001&&(e.disp[m]=0),c[m]>=uc&&(e.clipAt[m]=a);let x=e.clipAt[m]>0&&a-e.clipAt[m]<e.hold*1e3;In(e,m,e.disp[m],x)}return p}function In(e,t,a,o){let r=Math.round(a*1e3)/1e3,i=o?"true":"false";if(!(e.shown[t]===r&&e.clipShown[t]===i)){e.shown[t]=r,e.clipShown[t]=i;for(let l of e.els){let s=l.children[t]?.firstElementChild;s&&(s.style.transform=`scaleY(${r})`,s.dataset.clip=i)}}}function Hn(e){e.disp[0]=0,e.disp[1]=0,e.clipAt[0]=0,e.clipAt[1]=0,In(e,0,0,!1),In(e,1,0,!1)}function Zr(e){e.open&&(e.open=!1,e.source?.close?.()),e.dead=!0,e.loop.recs.delete(e);for(let t of e.els)e.loop.io?.unobserve(t),jt.get(t)===e&&jt.delete(t)}function xc(e,t){let a=(Array.isArray(e)?e:[e]).filter(Boolean),o=a[0]?.ownerDocument??globalThis.document,r=bc(o),i={els:a,source:t??null,loop:r,open:!1,dead:!1,seen:new Map,born:r.frames,placed:!1,disp:[0,0],shown:[-1,-1],clipShown:["",""],clipAt:[0,0],fall:-1,hold:Xr,rows:""};for(let l of a)jt.set(l,i),r.io?.observe(l);if(r.recs.add(i),Hn(i),!r.io){let l=o.defaultView,s=()=>{mt(i),Ke(r)};typeof l?.requestAnimationFrame=="function"?l.requestAnimationFrame(s):setTimeout(s,0)}return{set(l){let s=l??null;if(!i.dead){if(s===i.source){mt(i),Ke(r);return}i.open&&(i.open=!1,i.source?.close?.(),Hn(i)),i.source=s,mt(i),Ke(r)}},destroy(){i.dead||Zr(i),Ke(r)}}}var yc=[-48,-24,-12,0],On="−",Yo=e=>e>0?20*Math.log10(e):-1/0;function vt(e){return e>-48?e>=0?1:(e- -48)/48:0}function Jr(e){return e>0?e>=24?1:e/24:0}function jn(e,t=!1){if(t)return`${e>.05?On:""}${Math.abs(e).toFixed(1)} dB`;if(!(e>-48))return"—";let a=Math.round(e*10)/10;return`${a<0?On:a>0?"+":""}${Math.abs(a).toFixed(1)}`}function ge(e,t,a){let o=e.createElement("span");return o.className=t,a!==void 0&&(o.textContent=a),o}function $c(e=globalThis.document){Ec(e);let t=e.createElement("div");t.className="nc-comp-gauge",t.setAttribute("aria-hidden","true");for(let[o,r]of[["in","In"],["gr","GR"],["out","Out"]]){t.append(ge(e,"nc-comp-gauge-label",r));let i=ge(e,"nc-comp-gauge-bar");i.dataset.ncGauge=o,i.append(ge(e,"nc-comp-gauge-fill"),ge(e,"nc-comp-gauge-peak")),o!=="gr"&&i.append(ge(e,"nc-comp-gauge-hot")),o==="in"&&i.append(ge(e,"nc-comp-gauge-th")),t.append(i,ge(e,"nc-comp-gauge-val",o==="gr"?jn(0,!0):jn(-1/0)))}let a=ge(e,"nc-comp-gauge-ticks");for(let o of yc){let r=ge(e,"",o===0?"0":`${On}${-o}`);r.style.left=`${vt(o)*100}%`,a.append(r)}return t.append(ge(e,""),a,ge(e,"")),t}var kc=`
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
`;function Ec(e){if(!e?.head||e.head.querySelector("style[data-nc-comp-gauge]"))return;let t=e.createElement("style");t.dataset.ncCompGauge="",t.textContent=kc,e.head.append(t)}var _t=new WeakMap,Wo=new WeakMap;function Xo(e,t,a){let o=e.ownerDocument?.defaultView;if(typeof o?.getComputedStyle!="function")return a;let r=String(o.getComputedStyle(e).getPropertyValue(`--nc-ui-${t}`)??"").trim(),i=Number.parseFloat(r);return Number.isFinite(i)?r.endsWith("ms")?i/1e3:i:a}var Ut=e=>e.doc.defaultView?.performance?.now()??Date.now();function Ac(e){let t=Wo.get(e);if(t)return t;let a=e.defaultView;t={doc:e,recs:new Set,io:null,raf:0,timer:0,last:0,loud:0,idle:!1};let o=a?.IntersectionObserver;return o&&(t.io=new o(r=>{for(let i of r){let l=_t.get(i.target);l&&(l.seen=i.isIntersecting,Vt(l))}Gt(t)})),e.addEventListener("visibilitychange",()=>{for(let r of t.recs)Vt(r);Gt(t)}),Wo.set(e,t),t}function Vt(e){let t=e.loop.io?e.seen&&e.el.isConnected:e.el.isConnected,a=!e.dead&&!!e.source&&t&&e.loop.doc.visibilityState!=="hidden";if(a&&!e.open){let o=typeof e.source.open=="function"?e.source.open():!0;e.open=o!==!1,e.open&&(e.loop.loud=Ut(e.loop))}else!a&&e.open&&(e.open=!1,e.source?.close?.(),Un(e))}function Gt(e){let t=!1;for(let a of e.recs)a.open&&(t=!0);if(!t)return ei(e);e.idle&&e.timer&&(e.doc.defaultView?.clearTimeout(e.timer),e.timer=0,e.idle=!1,e.loud=Ut(e)),!e.raf&&!e.timer&&_n(e,!1)}function _n(e,t){let a=e.doc.defaultView;a&&(t?e.timer=a.setTimeout(()=>(e.timer=0,xn(e,Ut(e))),250):typeof a.requestAnimationFrame=="function"?e.raf=a.requestAnimationFrame(o=>(e.raf=0,xn(e,o))):e.timer=a.setTimeout(()=>(e.timer=0,xn(e,Ut(e))),32))}function ei(e){let t=e.doc.defaultView;e.raf&&t?.cancelAnimationFrame?.(e.raf),e.timer&&t?.clearTimeout(e.timer),e.raf=0,e.timer=0,e.idle=!1,e.last=0}function xn(e,t){if(e.last&&!e.idle&&t-e.last<28)return _n(e,!1);let a=e.last?Math.min(.25,(t-e.last)/1e3):32/1e3;e.last=t;let o=!1,r=!1;for(let i of e.recs){if(!i.el.isConnected){i.placed&&ti(i);continue}i.placed=!0,i.open&&(o=!0,Mc(i,a,t)&&(e.loud=t),i.disp.some(l=>l>0)&&(r=!0))}if(!o)return ei(e);e.idle=t-e.loud>1200&&!r,_n(e,e.idle)}function Mc(e,t,a){e.fall<0&&(e.fall=Xo(e.el,"motion-meter-fall",.2),e.hold=Xo(e.el,"motion-meter-hold",1.5));let o=null;try{o=e.source.read()}catch{o=null}let r=e.on();!r&&e.wasOn&&(e.disp[1]=e.disp[2]=0,e.peakDb[1]=0,e.peakDb[2]=-1/0),e.wasOn=r;let i=Yo(Number(o?.in)||0),l=r?Yo(Number(o?.out)||0):-1/0,s=r?Math.max(0,Number(o?.gr)||0):0,d=[vt(i),Jr(s),vt(l)],u=[i,s,l],c=e.fall>0?Math.exp(-t/e.fall):0;for(let p=0;p<3;p++){let m=d[p];e.disp[p]=m>=e.disp[p]?m:m+(e.disp[p]-m)*c,e.disp[p]<.001&&(e.disp[p]=0);let h=u[p]>=e.peakDb[p];(h||a-e.peakAt[p]>e.hold*1e3)&&(h?(e.peakDb[p]=u[p],e.peakAt[p]=a):e.peakDb[p]=Math.max(p===1?s:u[p],e.peakDb[p]-t*20))}return xa(e,r),i>-48||s>0}function xa(e,t){let a=e.el.querySelectorAll(":scope > .nc-comp-gauge-bar"),o=e.el.querySelectorAll(":scope > .nc-comp-gauge-val"),r=t?"false":"true";e.el.dataset.ncOff!==r&&(e.el.dataset.ncOff=r);for(let d=0;d<3;d++){let u=a[d];if(!u)continue;let c=d===1,p=Math.round(e.disp[d]*1e3)/1e3,m=c?Jr(e.peakDb[d]):vt(e.peakDb[d]),h=!c&&e.peakDb[d]>=-1?"true":"false",x=`${p}|${Math.round(m*1e3)}|${h}`;if(e.shown[d]!==x){e.shown[d]=x;let f=u.children[0],b=u.children[1];f.style.transform=`scaleX(${p})`,b.style.left=c?`${(1-m)*100}%`:`${m*100}%`,b.hidden=m<=0,u.dataset.hot=h}let y=jn(e.peakDb[d],c);o[d]&&o[d].textContent!==y&&(o[d].textContent=y)}let i=e.el.querySelector(".nc-comp-gauge-th"),l=e.threshold(),s=typeof l=="number"&&Number.isFinite(l)?`${vt(l)*100}%`:"";i&&i.style.left!==s&&(i.style.left=s,i.hidden=!s)}function Un(e){e.disp=[0,0,0],e.peakDb=[-1/0,0,-1/0],e.peakAt=[0,0,0],e.shown=["","",""],xa(e,e.on())}function ti(e){e.open&&(e.open=!1,e.source?.close?.()),e.dead=!0,e.loop.recs.delete(e),e.loop.io?.unobserve(e.el),_t.get(e.el)===e&&_t.delete(e.el)}function Sc(e,t){let a=e.ownerDocument??globalThis.document,o=Ac(a),r={el:e,loop:o,open:!1,dead:!1,seen:!1,placed:!1,source:t?.source??null,threshold:t?.threshold??(()=>null),on:t?.on??(()=>!0),wasOn:!0,disp:[0,0,0],peakDb:[-1/0,0,-1/0],peakAt:[0,0,0],shown:["","",""],fall:-1,hold:1.5};if(_t.set(e,r),o.recs.add(r),o.io?.observe(e),Un(r),!o.io){let i=a.defaultView,l=()=>{Vt(r),Gt(o)};typeof i?.requestAnimationFrame=="function"?i.requestAnimationFrame(l):setTimeout(l,0)}return{set(i){if(r.dead)return;r.threshold=i?.threshold??r.threshold,r.on=i?.on??r.on;let l=i?.source??null;l!==r.source&&(r.open&&(r.open=!1,r.source?.close?.()),r.source=l,Un(r)),xa(r,r.on()),Vt(r),Gt(o)},destroy(){ti(r)}}}var ni={slop:8,longPressMs:500,pitchPx:16},Cc=class{constructor(e,t,a=ni){this.hit=e,this.emit=t,this.config=a,this.phase="idle",this.pointer=-1,this.pad=-1,this.x0=0,this.y0=0,this.t0=0,this.degrees=0,this.lastPad=-1}get state(){return this.phase}down(e,t,a,o){if(this.phase!=="idle")return!1;let r=this.hit(t,a);return r<0?!1:(this.phase="pending",this.pointer=e,this.pad=r,this.x0=t,this.y0=a,this.t0=o,this.degrees=0,!0)}tick(e){this.phase==="pending"&&e-this.t0>=this.config.longPressMs&&(this.phase="long",this.emit({kind:"long",pad:this.pad}))}move(e,t,a,o){if(e!==this.pointer)return;let r=t-this.x0,i=a-this.y0;if(this.phase==="pending"){if(this.tick(o),this.phase!=="pending"||Math.hypot(r,i)<this.config.slop)return;Math.abs(i)>=Math.abs(r)?this.phase="pitch":(this.phase="paint",this.lastPad=this.pad,this.emit({kind:"paint",pad:this.pad,phase:"start"}))}if(this.phase==="pitch"){let l=Math.trunc(-i/this.config.pitchPx);l!==this.degrees&&(this.degrees=l,this.emit({kind:"pitch",pad:this.pad,degrees:l,phase:"move"}))}else if(this.phase==="paint"){let l=this.hit(t,a);l>=0&&l!==this.lastPad&&(this.lastPad=l,this.emit({kind:"paint",pad:l,phase:"enter"}))}}up(e,t,a,o){e===this.pointer&&(this.phase==="pending"&&this.move(e,t,a,o),this.phase==="pending"?this.emit({kind:"tap",pad:this.pad}):this.phase==="pitch"?this.emit({kind:"pitch",pad:this.pad,degrees:this.degrees,phase:"commit"}):this.phase==="paint"&&this.emit({kind:"paint-end"}),this.reset())}cancel(e){e===this.pointer&&(this.phase==="pitch"?this.emit({kind:"pitch",pad:this.pad,degrees:0,phase:"cancel"}):this.phase==="paint"&&this.emit({kind:"paint-end"}),this.reset())}reset(){this.phase="idle",this.pointer=-1,this.pad=-1,this.lastPad=-1,this.degrees=0}};function Tc(e,t,a,o=ni){let r=!1,i=0,l=(u,c)=>{let p=e.ownerDocument.elementFromPoint?.(u,c),m=[...e.querySelectorAll(t)],h=p?m.findIndex(f=>f===p||f.contains(p)):-1;if(h>=0)return h;let x=-1,y=Number.POSITIVE_INFINITY;return m.forEach((f,b)=>{if(f.hidden)return;let $=f.getBoundingClientRect();if(c<$.top||c>$.bottom)return;let g=Math.abs(u-($.left+$.width/2));g<y&&g<=$.width&&(x=b,y=g)}),x},s=new Cc(l,u=>{(u.kind==="paint"||u.kind==="long")&&(r=!0),a(u)},o),d=()=>{i&&clearTimeout(i),i=0};return e.addEventListener("pointerdown",u=>{u.button>0||(r=!1,s.down(u.pointerId,u.clientX,u.clientY,u.timeStamp)&&(d(),i=setTimeout(()=>s.tick(performance.now()),o.longPressMs)))}),e.addEventListener("pointermove",u=>{s.state!=="idle"&&(s.move(u.pointerId,u.clientX,u.clientY,u.timeStamp),s.state!=="pending"&&d())}),e.addEventListener("pointerup",u=>{d(),s.up(u.pointerId,u.clientX,u.clientY,u.timeStamp)}),e.addEventListener("pointercancel",u=>{d(),s.cancel(u.pointerId)}),e.addEventListener("click",u=>{r&&(r=!1,u.stopPropagation(),u.preventDefault())},!0),e.addEventListener("contextmenu",u=>u.preventDefault()),s}var ai="netcomposer.groups.v1";function ya(){try{return globalThis.localStorage??null}catch{return null}}function oi(e=ya(),t=ai){try{let a=JSON.parse(e?.getItem(t)??"{}"),o=new Map;if(a&&typeof a=="object"&&!Array.isArray(a))for(let[r,i]of Object.entries(a))typeof i=="boolean"&&o.set(r,i);return o}catch{return new Map}}function Lc(e,t,a,o=ai){let r=oi(e,o);r.set(t,a);try{e?.setItem(o,JSON.stringify(Object.fromEntries(r)))}catch{}}function Fc(e,t=ya()){return oi(t).get(e.id)??e.open===!0}function Dc(e,t,a){let o=document.createElement("div");o.className="nc-group",o.dataset.ncId=e.id;let r=document.createElement("button");r.type="button",r.className="nc-group-toggle",r.id=`${e.id}-group-toggle`;let i=document.createElement("span");i.className="nc-group-title";let l=document.createElement("span");l.className="nc-group-summary";let s=document.createElement("span");s.className="nc-group-mark",s.setAttribute("aria-hidden","true"),r.append(i,l,s);let d=document.createElement("div");d.className="nc-group-body",d.id=`${e.id}-group-body`,d.setAttribute("role","group"),d.setAttribute("aria-labelledby",r.id),r.setAttribute("aria-controls",d.id);for(let u of e.controls)d.append(a(u,t));return r.addEventListener("click",()=>{let u=o.dataset.ncOpen!=="true";Lc(ya(),e.id,u),Vn(o,u);let c=t(o);c?.type==="group"&&c.onToggle?.(u)}),o.append(r,d),ri(o,e),Vn(o,Fc(e)),ii(o,e),o}function Vn(e,t){e.dataset.ncOpen=t?"true":"false";let a=e.querySelector(":scope > .nc-group-toggle"),o=e.querySelector(":scope > .nc-group-body");a?.setAttribute("aria-expanded",t?"true":"false");let r=a?.querySelector(".nc-group-mark");r&&(r.textContent=t?"−":"+"),o instanceof HTMLElement&&(o.hidden=!t&&e.dataset.ncCollapse!=="phone")}function ri(e,t){let a=t.collapse==="phone"?"phone":void 0;return e.dataset.ncCollapse===a?!1:(a?e.dataset.ncCollapse=a:delete e.dataset.ncCollapse,!0)}function ii(e,t){ri(e,t)&&Vn(e,e.dataset.ncOpen==="true");let a=e.querySelector(":scope > .nc-group-toggle > .nc-group-title");a&&a.textContent!==t.title&&(a.textContent=t.title);let o=e.querySelector(":scope > .nc-group-toggle > .nc-group-summary"),r=t.summary??"";o&&o.textContent!==r&&(o.textContent=r)}var St="application/x-nc-pad",Ko="http://www.w3.org/2000/svg";function qc(e){let t=Math.floor((e?.length??0)/2);if(!t)return"";let a=Math.min(48,t),o=[],r=[];for(let i=0;i<a;i++){let l=Math.floor(i*t/a),s=Math.max(l+1,Math.floor((i+1)*t/a)),d=0,u=0;for(let p=l;p<s;p++)d=Math.min(d,e[2*p]??0),u=Math.max(u,e[2*p+1]??0);let c=a===1?50:i/(a-1)*100;o.push(`${c.toFixed(1)} ${(10-Math.min(1,u)*10).toFixed(2)}`),r.push(`${c.toFixed(1)} ${(10-Math.max(-1,d)*10).toFixed(2)}`)}return`M${o.join("L")}L${r.reverse().join("L")}Z`}function Nc(e,t){let a=document.createElement("div");a.className="nc-padgrid",a.dataset.ncId=e.id,a.dataset.ncRow="",a.setAttribute("role","group"),a.setAttribute("aria-label",e.label??"Pads");let o=document.createElement("div");return o.className="nc-padgrid-pads",o.dataset.ncColumns=String(e.columns??2),e.pads.forEach((r,i)=>o.append(zc(a,i,t))),a.append(o),a.addEventListener("keydown",r=>{r.key==="Escape"&&qt(a)}),si(a,e),a}function zc(e,t,a){let o=document.createElement("button");o.type="button",o.className="nc-padgrid-pad",o.dataset.ncPad=String(t);let r=document.createElement("span");r.className="nc-padgrid-pad-bar",r.setAttribute("aria-hidden","true");let i=document.createElement("span");i.className="nc-padgrid-pad-name";let l=document.createElement("span");l.className="nc-padgrid-pad-hint";let s=document.createElement("span");s.className="nc-padgrid-pad-badge";let d=document.createElementNS(Ko,"svg");d.setAttribute("class","nc-padgrid-pad-wave"),d.setAttribute("viewBox","0 0 100 20"),d.setAttribute("preserveAspectRatio","none"),d.setAttribute("aria-hidden","true");let u=document.createElementNS(Ko,"path");return d.append(u),o.append(r,i,l,s,d),Pc(e,o,t,a),i.addEventListener("dblclick",()=>{let c=a(e);c?.type==="padGrid"&&c.onRename&&o.dataset.empty!=="true"&&li(e,o,t,a)}),o.addEventListener("dragstart",c=>{if(o.dataset.empty==="true"||!c.dataTransfer){c.preventDefault();return}c.dataTransfer.setData(St,String(t)),c.dataTransfer.effectAllowed="copyMove",o.dataset.dragging="true"}),o.addEventListener("dragend",()=>delete o.dataset.dragging),o.addEventListener("dragover",c=>{let p=c.dataTransfer?.types??[];!p.includes("Files")&&!p.includes(St)||(c.preventDefault(),c.stopPropagation(),c.dataTransfer&&(c.dataTransfer.dropEffect=p.includes(St)&&!c.altKey?"move":"copy"),o.dataset.drop="true")}),o.addEventListener("dragleave",()=>delete o.dataset.drop),o.addEventListener("drop",c=>{delete o.dataset.drop;let p=a(e);if(p?.type!=="padGrid")return;let m=c.dataTransfer?.getData(St);if(m!==void 0&&m!==""){c.preventDefault(),c.stopPropagation();let x=Number(m);x!==t&&p.onMove?.(x,t,c.altKey);return}let h=c.dataTransfer?.files?.[0];h&&(c.preventDefault(),c.stopPropagation(),p.onFile?.(t,h))}),o}function Bc(e,t,a){let o=a(e);o?.type==="padGrid"&&o.onPress(t)}function Pc(e,t,a,o){let r=0,i=!1,l=0,s=0,d=()=>{window.clearTimeout(r),r=0};t.addEventListener("pointerdown",u=>{if(u.button!==0)return;i=!1,l=u.clientX,s=u.clientY,d();let c=o(e);c?.type==="padGrid"&&(c.onDown?.(a),!(c.onDown&&u.pointerType==="mouse")&&(r=window.setTimeout(()=>{r=0,i=Qo(e,t,a,o)},450)))}),t.addEventListener("pointermove",u=>{r&&Math.hypot(u.clientX-l,u.clientY-s)>8&&d()});for(let u of["pointerup","pointercancel","pointerleave"])t.addEventListener(u,d);t.addEventListener("contextmenu",u=>{u.preventDefault(),d(),i=Qo(e,t,a,o)}),t.addEventListener("click",()=>{if(i){i=!1;return}Bc(e,a,o)})}function Qo(e,t,a,o){let r=o(e);if(r?.type!=="padGrid"||!r.menu)return!1;let i=r.menu(a);if(!i.length)return!1;qt(e);let l=document.createElement("div");l.className="nc-slot-scrim",l.setAttribute("aria-hidden","true"),l.addEventListener("pointerdown",c=>{c.preventDefault(),c.stopPropagation(),qt(e)}),l.addEventListener("click",c=>c.stopPropagation());let s=document.createElement("div");s.className="nc-slot-menu nc-padgrid-pad-menu",s.setAttribute("role","menu"),s.setAttribute("aria-label",t.getAttribute("aria-label")??"Pad");for(let c of i){let p=document.createElement("button");p.type="button",p.className="nc-menu-btn",p.setAttribute("role","menuitem"),p.dataset.ncMenuItem=c.id,p.textContent=c.label,p.addEventListener("click",()=>{qt(e);let m=o(e);m?.type==="padGrid"&&(c.id==="rename"&&m.onRename?li(e,t,a,o):m.onMenu?.(a,c.id))}),s.append(p)}e.append(l,s);let d=e.getBoundingClientRect(),u=t.getBoundingClientRect();return s.style.left=`${u.left-d.left}px`,s.style.top=`${u.bottom-d.top}px`,s.querySelector("button")?.focus(),!0}function li(e,t,a,o){e.querySelector(":scope > .nc-padgrid-rename")?.remove();let r=o(e);if(r?.type!=="padGrid")return;let i=document.createElement("input");i.type="text",i.className="nc-padgrid-rename",i.maxLength=r.nameMax??24,i.value=r.pads[a]?.label??"",i.setAttribute("aria-label",`Name of pad ${a+1}`);let l=e.getBoundingClientRect(),s=t.getBoundingClientRect();i.style.left=`${s.left-l.left}px`,i.style.top=`${s.top-l.top}px`,i.style.width=`${s.width}px`;let d=!1,u=c=>{if(d)return;d=!0;let p=i.value.trim();i.remove(),t.focus();let m=o(e);c&&p&&m?.type==="padGrid"&&m.onRename?.(a,p)};i.addEventListener("keydown",c=>{c.stopPropagation(),c.key==="Enter"?u(!0):c.key==="Escape"&&u(!1)}),i.addEventListener("blur",()=>u(!0));for(let c of["pointerdown","click","dblclick"])i.addEventListener(c,p=>p.stopPropagation());e.append(i),i.focus(),i.select()}function qt(e){for(let t of e.querySelectorAll(":scope > .nc-slot-scrim, :scope > .nc-padgrid-pad-menu"))t.remove()}function si(e,t){let a=e.querySelectorAll(".nc-padgrid-pad");t.pads.forEach((o,r)=>{let i=a[r];if(!(i instanceof HTMLButtonElement))return;let l=i.querySelector(".nc-padgrid-pad-name"),s=i.querySelector(".nc-padgrid-pad-hint"),d=i.querySelector(".nc-padgrid-pad-wave path"),u=i.querySelector(".nc-padgrid-pad-badge");u&&(u.textContent=o.empty?"":o.badge??""),i.draggable=!o.empty,o.empty?(i.dataset.empty="true",l&&(l.textContent=t.emptyLabel??"Load"),s&&(s.textContent=t.emptyHint??"tap or drop"),d?.setAttribute("d","")):(delete i.dataset.empty,l&&(l.textContent=o.label),s&&(s.textContent=o.hint??""),d?.setAttribute("d",qc(o.peaks))),!o.empty&&o.hint?i.dataset.hint="true":delete i.dataset.hint,o.lane?i.dataset.ncLane=String(o.lane):delete i.dataset.ncLane;let c=t.selected===r;c?i.dataset.selected="true":delete i.dataset.selected,i.setAttribute("aria-pressed",c?"true":"false"),o.playing?i.dataset.playing="true":delete i.dataset.playing,i.setAttribute("aria-label",o.empty?`Pad ${r+1}, empty: load a sample`:`Pad ${r+1}, ${o.label}${o.hint?`, ${o.hint}`:""}${o.badgeLabel?`, ${o.badgeLabel}`:""}${c?", selected":""}`)})}function se(){let e=document.createElement("i");return e.className="nc-token-probe",e.dataset.ncProbe="",e}function Kt(e,t){let a=document.createElement("div");a.className="nc-field",a.dataset.ncRow="",a.dataset.ncId=e;let o=document.createElement("label");o.className="nc-label",o.htmlFor=e,o.textContent=t;let r=document.createElement("span");return r.className="nc-readout",r.dataset.ncReadout="",a.append(o,r),a}function Zo(e,t){let a=e.querySelector("[data-nc-probe]");e.textContent=t,a&&e.append(a)}function wt(e){if(!Number.isFinite(e))return"";let t=Math.round(e*100)/100;return String(t)}var Rc=450,Jo=8;function ke(){let e=document.createElement("span");return e.className="nc-hit",e.setAttribute("aria-hidden","true"),e}function Ic(e){let t=is(e,"target-min");return t>0?t:44}function Hc(e){if(!(e instanceof HTMLElement))return;let t=[...e.querySelectorAll(".nc-hit")],a=Ic(e),o=a/2,r=t.map(i=>i.parentElement?.getBoundingClientRect()??null);for(let i=0;i<t.length;i++){let l=t[i],s=r[i];if(!(l instanceof HTMLElement)||!s||s.width===0||s.height===0)continue;if(s.width>=a&&s.height>=a){l.style.display="none";continue}let d=s.left+s.width/2,u=s.top+s.height/2,c=d-o,p=d+o,m=u-o,h=u+o;for(let x=0;x<t.length;x++){if(i===x)continue;let y=r[x];if(!y||y.width===0)continue;let f=y.left+y.width/2,b=y.top+y.height/2;Math.abs(b-u)<o*2&&(f>d?p=Math.min(p,(d+f)/2):f<d&&(c=Math.max(c,(d+f)/2))),Math.abs(f-d)<o*2&&(b>u?h=Math.min(h,(u+b)/2):b<u&&(m=Math.max(m,(u+b)/2)))}c=Math.min(c,s.left),p=Math.max(p,s.right),m=Math.min(m,s.top),h=Math.max(h,s.bottom),l.style.left=`${c-s.left}px`,l.style.top=`${m-s.top}px`,l.style.width=`${Math.max(0,p-c)}px`,l.style.height=`${Math.max(0,h-m)}px`,l.style.transform="none"}}function ci(){return'<svg viewBox="0 0 14 14" aria-hidden="true"><path fill="currentColor" d="M7 0 8.1 5.9 14 7 8.1 8.1 7 14 5.9 8.1 0 7 5.9 5.9Z"/></svg>'}function er(){return'<svg viewBox="0 0 14 14" aria-hidden="true"><rect x="1" y="1" width="12" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="4.5" cy="4.5" r="1.1" fill="currentColor"/><circle cx="9.5" cy="4.5" r="1.1" fill="currentColor"/><circle cx="7" cy="7" r="1.1" fill="currentColor"/><circle cx="4.5" cy="9.5" r="1.1" fill="currentColor"/><circle cx="9.5" cy="9.5" r="1.1" fill="currentColor"/></svg>'}function Oe(e,t){switch(e.type){case"slider":return Oc(e,t);case"select":return _c(e,t);case"toggle":return Uc(e,t);case"button":return Vc(e,t);case"readout":return Gc(e);case"label":return Kc(e);case"note":return tr(e);case"knob":return Jc(e,t);case"choice":return ed(e,t);case"slotRow":return td(e,t);case"stepGrid":return rd(e,t);case"canvas":return cd(e);case"fx":return vd(e,t);case"eqGraph":return Os(e,t);case"levelSteps":return rc(e,t);case"group":return Dc(e,t,Oe);case"strip":return dd(e,t);case"stripAdd":return md(e,t);case"padGrid":return Nc(e,t);case"moves":return Wc(e,t);default:return tr({id:"unknown",text:""})}}function we(e,t){if(!(!(e instanceof Element)||e.dataset.ncId!==t.id)){if(t.type==="slider"&&e instanceof HTMLElement){let a=e.querySelector("input"),o=e.querySelector("label");o&&(o.textContent=t.label),a instanceof HTMLInputElement&&(a.disabled=t.disabled===!0,pi(a,t.modulated===!0),document.activeElement!==a&&(a.value=String(di(t))),t.valueText?a.setAttribute("aria-valuetext",t.valueText):a.removeAttribute("aria-valuetext"));let r=e.querySelector("[data-nc-readout]");r&&(r.textContent=t.valueText??wt(t.value))}else if(t.type==="select"){let a=e.querySelector("select");a instanceof HTMLSelectElement&&document.activeElement!==a&&(a.value=t.value)}else if(t.type==="toggle"&&e instanceof HTMLButtonElement)e.setAttribute("aria-pressed",t.pressed?"true":"false");else if(t.type==="button"&&e instanceof HTMLButtonElement)e.dataset.on=t.on?"true":"false",e.setAttribute("aria-pressed",t.on?"true":"false"),Zo(e,t.label),t.ariaLabel?e.setAttribute("aria-label",t.ariaLabel):e.removeAttribute("aria-label");else if(t.type==="readout"){let a=e.querySelector("[data-nc-readout]");a&&(a.textContent=t.value)}else if(t.type==="label"||t.type==="note")Zo(e,t.text),t.type==="note"&&e instanceof HTMLElement&&(t.tone?e.dataset.ncTone=t.tone:delete e.dataset.ncTone);else if(t.type==="knob"){e instanceof HTMLElement&&Se(e,t.help);let a=e.querySelector(".nc-knob");a instanceof HTMLElement&&Qc(a,t);let o=e.querySelector("[data-nc-readout]");o&&(o.textContent=t.valueText??wt(t.value))}else if(t.type==="choice")hi(e,t);else if(t.type==="slotRow")fi(e,t);else if(t.type==="stepGrid")Yn(e,t);else if(t.type==="padGrid")si(e,t);else if(t.type==="moves")ui(e,t);else if(t.type==="canvas"&&e instanceof HTMLElement){let a=e.querySelector("canvas");a instanceof HTMLCanvasElement&&Pr(a,t)}else if(t.type==="eqGraph")Hr(e,t);else if(t.type==="levelSteps")Wr(e,t);else if(t.type==="strip"){wi(e,t);for(let a of t.sends??[]){let o=e.querySelector(`[data-nc-id="${Ze(a.id)}"]`);o instanceof Element&&we(o,{...a,type:"knob",compact:!0})}}else if(t.type==="stripAdd")bi(e,t);else if(t.type==="group"){ii(e,t);for(let a of t.controls){let o=e.querySelector(`[data-nc-id="${Ze(a.id)}"]`);o instanceof Element&&we(o,a)}}else if(t.type==="fx"){Ti(e,t);for(let a of[...t.controls,...t.more??[]]){let o=e.querySelector(`[data-nc-id="${Ze(a.id)}"]`);o instanceof Element&&we(o,a)}}}}function Oc(e,t){let a=Kt(e.id,e.label);a.dataset.ncSlider="";let o=document.createElement("input");o.type="range",o.className="nc-range",o.id=e.id;let r=kt(e.taper,e.min,e.max);o.min=String(r?0:e.min),o.max=String(r?1e3:e.max),o.step=String(r?1:e.step),r&&(o.dataset.ncTaper=e.taper),o.value=String(di(e)),o.disabled=e.disabled===!0,o.dataset.ncId=e.id;let i=s=>r?It(s.taper??e.taper,s.min,s.max,o.value,s.step):Number(o.value);o.addEventListener("input",()=>{let s=t(o);s?.type==="slider"&&s.onChange(i(s))}),o.addEventListener("change",()=>{let s=t(o);s?.type==="slider"&&s.onCommit?.(i(s))}),r&&o.addEventListener("keydown",s=>{let d=t(o);if(d?.type!=="slider"||o.disabled)return;let u=d.taper??e.taper,c=pa(u,d.min,d.max,d.value,s.key,s.shiftKey,d.step);c!==null&&(s.preventDefault(),o.value=String(bt(u,d.min,d.max,c)),d.onChange(c),d.onCommit?.(c))});let l=a.querySelector("[data-nc-readout]");return a.insertBefore(o,l),e.onTap&&a.insertBefore(jc(e,o,t),l),a.append(se()),we(a,e),a}function di(e){return kt(e.taper,e.min,e.max)?bt(e.taper,e.min,e.max,e.value):e.value}function jc(e,t,a){let o=document.createElement("button");o.type="button",o.className="nc-tap",o.dataset.ncTap=e.id,o.textContent="Tap",o.setAttribute("aria-label",`Tap ${e.label.toLowerCase()}`),o.title=`Tap ${e.label.toLowerCase()}: tap the beat, two taps or more`,o.append(ke());let r=i=>{let l=a(t);l?.type==="slider"&&l.onTap?.(i)};return o.addEventListener("pointerdown",i=>{i.button===0&&r(i.timeStamp)}),o.addEventListener("keydown",i=>{i.repeat||i.key!=="Enter"&&i.key!==" "||(i.preventDefault(),r(i.timeStamp))}),o}function _c(e,t){let a=Kt(e.id,e.label),o=document.createElement("select");o.className="nc-select",o.id=e.id,o.dataset.ncId=e.id;let r=null;for(let i of e.options){let l=document.createElement("option");l.value=i.value,l.textContent=i.label,i.disabled&&(l.disabled=!0),i.group?r?.getAttribute("label")!==i.group&&(r=document.createElement("optgroup"),r.setAttribute("label",i.group),o.append(r)):r=null,(r??o).append(l)}return o.value=e.value,o.addEventListener("change",()=>{let i=t(o);i?.type==="select"&&i.onChange(o.value)}),a.append(o,se()),a}function Uc(e,t){let a=document.createElement("button");return a.type="button",a.className="nc-toggle",a.id=e.id,a.dataset.ncId=e.id,a.dataset.ncRow="",e.role&&(a.dataset.ncRole=e.role),a.textContent=e.label,a.addEventListener("click",()=>{let o=t(a);o?.type==="toggle"&&o.onPress()}),a.append(se()),we(a,e),a}function Vc(e,t){let a=document.createElement("button");if(a.type="button",a.className="nc-btn",a.id=e.id,a.dataset.ncId=e.id,a.addEventListener("click",()=>{let i=t(a);i?.type==="button"&&i.onPress()}),a.append(se()),we(a,e),!e.onSparkle)return a;let o=document.createElement("div");o.className="nc-play-row";let r=document.createElement("button");return r.type="button",r.className="nc-sparkle-btn",r.dataset.ncSparkle=e.id,r.setAttribute("aria-label","Surprise me"),r.title=e.sparkleTitle??"Surprise me",r.innerHTML=ci(),r.addEventListener("click",()=>{let i=a.closest(".nc-module")?.querySelector(".nc-slot-row");i instanceof HTMLElement&&gi(i);let l=t(a);l?.type==="button"&&l.onSparkle?.()}),o.append(a,r),o}function Gc(e){let t=Kt(e.id,e.label);return t.append(se()),we(t,e),t}var Yc=450;function Wc(e,t){let a=document.createElement("div");a.className="nc-moves",a.dataset.ncId=e.id,a.dataset.ncRow="",a.setAttribute("role","group"),a.setAttribute("aria-label",e.label??"Moves");for(let o of e.groups){let r=document.createElement("div");r.className="nc-moves-row",r.setAttribute("role","group"),r.setAttribute("aria-label",o.label),o.title&&(r.title=o.title);let i=document.createElement("span");i.className="nc-moves-label",i.setAttribute("aria-hidden","true"),i.textContent=o.label;let l=document.createElement("div");l.className="nc-moves-btns";for(let s of o.moves){let d=document.createElement("button");d.type="button",d.className="nc-moves-btn",d.dataset.ncMove=s.id,d.title=s.title??s.text,d.setAttribute("aria-label",`${o.label} ${s.text}`),d.append(Xc(s.icon)),d.addEventListener("click",()=>{let u=t(a);u?.type==="moves"&&u.onMove(s.id)}),l.append(d)}r.append(i,l),a.append(r)}return ui(a,e),a}function ui(e,t){for(let a of t.groups)for(let o of a.moves){let r=e.querySelector(`[data-nc-move="${Ze(o.id)}"]`);r instanceof HTMLButtonElement&&(r.disabled=o.disabled===!0)}}function Xc(e){let t="http://www.w3.org/2000/svg",a=document.createElementNS(t,"svg");if(a.setAttribute("viewBox","0 0 16 16"),a.setAttribute("aria-hidden","true"),a.setAttribute("class","nc-moves-icon"),e?.stroke){let o=document.createElementNS(t,"path");o.setAttribute("d",e.stroke),o.setAttribute("fill","none"),o.setAttribute("stroke","currentColor"),o.setAttribute("stroke-width","1.5"),o.setAttribute("stroke-linecap","round"),o.setAttribute("stroke-linejoin","round"),a.append(o)}if(e?.fill){let o=document.createElementNS(t,"path");o.setAttribute("d",e.fill),o.setAttribute("fill","currentColor"),a.append(o)}return a}function Kc(e){let t=document.createElement("span");return t.className="nc-label",t.dataset.ncId=e.id,t.dataset.ncText="",t.textContent=e.text,t.append(se()),t}function tr(e){let t=document.createElement("p");return t.className="nc-note",t.dataset.ncId=e.id,t.dataset.ncRow="",e.tone&&(t.dataset.ncTone=e.tone),t.textContent=e.text,t.append(se()),t}function nr(e){if(typeof e.valueText=="string")return e.valueText;let t=wt(e.value),a=typeof e.unit=="string"?e.unit:"";return a===""?t:a==="%"?`${t}%`:`${t} ${a}`}function pi(e,t){t?e.dataset.modulated="true":delete e.dataset.modulated}function Qc(e,t){let a=Rt(t.taper,t.min,t.max,t.value);pi(e,t.modulated===!0);let o=Math.round(a*270);if(e.style.setProperty("--knob-turn",String(o)),t.bipolar){let r=typeof t.origin=="number"&&Number.isFinite(t.origin)?Math.round(Rt(t.taper,t.min,t.max,t.origin)*270):135;e.style.setProperty("--knob-from",String(Math.min(o,r))),e.style.setProperty("--knob-to",String(Math.max(o,r)))}e.setAttribute("role","slider"),e.setAttribute("aria-valuemin",String(t.min)),e.setAttribute("aria-valuemax",String(t.max)),e.setAttribute("aria-valuenow",String(t.value)),e.setAttribute("aria-valuetext",nr(t)),e.setAttribute("aria-label",t.ariaLabel??t.label),e.title=`${t.ariaLabel??t.label}: ${nr(t)}`}function Zc(e,t){if(kt(e.taper,e.min,e.max))return pa(e.taper,e.min,e.max,e.value,t.key,t.shiftKey,e.step);let a=e.max-e.min||1,o=typeof e.step=="number"&&e.step>0?e.step:a/100,r=t.shiftKey?o/10:o;return t.key==="Home"?e.min:t.key==="End"?e.max:t.key==="PageUp"?e.value+o*10:t.key==="PageDown"?e.value-o*10:t.key==="ArrowUp"||t.key==="ArrowRight"?e.value+r:t.key==="ArrowDown"||t.key==="ArrowLeft"?e.value-r:null}function Jc(e,t){let a=Kt(e.id,e.label);e.compact&&(a.dataset.ncCompact=""),e.bipolar&&(a.dataset.ncBipolar="");let o=document.createElement("button");o.type="button",o.className="nc-knob",o.dataset.ncId=e.id;let r=document.createElement("i");r.className="nc-knob-mark",o.append(r);let i=0,l=0;o.addEventListener("pointerdown",u=>{i=u.clientY;let c=t(o);l=c&&"value"in c?Number(c.value):0,o.setPointerCapture?.(u.pointerId),a.dataset.ncDragging="true"});let s=()=>delete a.dataset.ncDragging;o.addEventListener("pointerup",s),o.addEventListener("pointercancel",s),o.addEventListener("lostpointercapture",s),o.addEventListener("pointermove",u=>{if(o.hasPointerCapture&&!o.hasPointerCapture(u.pointerId))return;let c=t(o);if(c?.type!=="knob")return;if(kt(c.taper,c.min,c.max)){let h=Rt(c.taper,c.min,c.max,l)-(u.clientY-i)/120;c.onChange(zr(c.taper,c.min,c.max,h));return}let p=c.max-c.min||1,m=Math.min(c.max,Math.max(c.min,l-(u.clientY-i)*p/120));c.onChange(m)}),o.addEventListener("dblclick",()=>{let u=t(o);u?.type==="knob"&&typeof u.defaultValue=="number"&&u.onChange(u.defaultValue)}),o.addEventListener("keydown",u=>{let c=t(o);if(c?.type!=="knob")return;let p=Zc(c,u);p!==null&&(u.preventDefault(),c.onChange(Math.min(c.max,Math.max(c.min,p))))});let d=a.querySelector("[data-nc-readout]");return a.insertBefore(o,d),a.append(se()),we(a,e),a}function ed(e,t){let a=document.createElement("div");if(a.className="nc-choice-row",a.dataset.ncId=e.id,a.dataset.ncRow="",a.setAttribute("role","tablist"),a.setAttribute("aria-label",e.label),e.caption){let o=document.createElement("span");o.className="nc-label nc-choice-caption",o.setAttribute("aria-hidden","true"),o.textContent=e.caption,a.dataset.ncCaption="",a.append(o)}for(let o of e.options){let r=document.createElement("button");r.type="button",r.className="nc-choice",r.dataset.ncChoice=o.value,r.setAttribute("role","tab"),r.textContent=o.label,r.addEventListener("click",()=>{let i=t(a);i?.type==="choice"&&i.onChange(o.value)}),r.addEventListener("keydown",i=>{let l=[...a.querySelectorAll("[data-nc-choice]")],s=l.indexOf(r),d=s;if(i.key==="ArrowRight"||i.key==="ArrowDown")d=(s+1)%l.length;else if(i.key==="ArrowLeft"||i.key==="ArrowUp")d=(s-1+l.length)%l.length;else if(i.key==="Home")d=0;else if(i.key==="End")d=l.length-1;else return;let u=l[d];u instanceof HTMLButtonElement&&(i.preventDefault(),u.focus(),u.click())}),a.append(r)}return a.append(se()),hi(a,e),a}function hi(e,t){for(let a of e.querySelectorAll("[data-nc-choice]")){if(!(a instanceof HTMLButtonElement))continue;let o=a.dataset.ncChoice===t.value;a.setAttribute("aria-selected",o?"true":"false"),a.tabIndex=o?0:-1}}function td(e,t){let a=document.createElement("div");a.className="nc-slot-row",a.dataset.ncRow="",a.dataset.ncId=e.id;let o=document.createElement("div");o.className="nc-snap-row",o.setAttribute("role","group"),o.setAttribute("aria-label","Snapshots");for(let c=0;c<e.slots.length;c++){let p=e.slots[c],m=document.createElement("span");m.className="nc-snap-wrap";let h=document.createElement("button");h.type="button",h.className="nc-snap",h.dataset.ncSlot=String(c),h.textContent=p.label,h.title="Recall. Long-press to save or clear. Shift-click saves. Option-click clears.",m.append(h,ke()),nd(m,h,a,c,t),o.append(m)}let r=e.onSparkle?document.createElement("button"):null;r&&(r.type="button",r.className="nc-sparkle",r.setAttribute("aria-label","Surprise me"),r.innerHTML=ci(),r.append(ke()),r.addEventListener("click",()=>{gi(a);let c=t(a);c?.type==="slotRow"&&c.onSparkle?.()}));let i=document.createElement("div");i.className="nc-field nc-morph-field",i.dataset.ncSlider="";let l=document.createElement("span");l.className="nc-label",l.textContent="Morph";let s=document.createElement("input");s.type="range",s.className="nc-range nc-morph",s.min="0",s.max="4",s.step="0.01",s.setAttribute("aria-label","Morph time"),s.addEventListener("input",()=>{let c=t(a);c?.type==="slotRow"&&c.onMorph(Number(s.value))});let d=document.createElement("span");d.className="nc-readout nc-morph-readout",d.dataset.ncMorph="",i.append(l,d,s);let u=document.createElement("div");return u.className="nc-slot-line",u.append(o,...r?[r]:[]),a.append(u,i,se()),mi(a,t),fi(a,e),a}function ar(e,t,a,o){let r=a(e);if(r?.type!=="slotRow")return;ut(e);let i=o.shiftKey?"store":o.altKey?"clear":"recall";r.onSlot(t,i)}function nd(e,t,a,o,r){let i=0,l=0,s=0,d=!1,u=!1,c=!1,p=!1,m=()=>{window.clearTimeout(i),i=0},h=b=>{let $=b.clientX-l,g=b.clientY-s;$*$+g*g>Jo*Jo&&(d=!0,m())},x=()=>{p&&(p=!1,window.removeEventListener("pointermove",h),window.removeEventListener("pointerup",y),window.removeEventListener("pointercancel",f))},y=b=>{let $=i!==0&&!d&&!u;m(),x(),$&&(c=!0,ar(a,o,r,b))},f=()=>{d=!0,m(),x()};e.addEventListener("pointerdown",b=>{b.button===0&&(x(),u=!1,d=!1,c=!1,l=b.clientX,s=b.clientY,m(),i=window.setTimeout(()=>{i=0,!d&&(u=!0,ad(a,t,o,r))},Rc),p=!0,window.addEventListener("pointermove",h),window.addEventListener("pointerup",y),window.addEventListener("pointercancel",f))}),e.addEventListener("contextmenu",b=>b.preventDefault()),e.addEventListener("click",b=>{if(c||u||d){c=!1,u=!1,d=!1;return}ar(a,o,r,b)})}function mi(e,t){if(e.querySelector(".nc-slot-menu"))return;let a=document.createElement("div");a.className="nc-slot-menu",a.hidden=!0,a.setAttribute("role","menu"),a.setAttribute("aria-label","Slot");let o=or("Save","store"),r=or("Clear","clear");a.append(o,r);let i=document.createElement("div");i.className="nc-slot-scrim",i.hidden=!0,i.setAttribute("aria-hidden","true"),i.addEventListener("pointerdown",l=>{l.preventDefault(),l.stopPropagation(),ut(e)}),i.addEventListener("click",l=>l.stopPropagation()),e.append(i,a),a.addEventListener("click",l=>{let s=l.target;if(!(s instanceof HTMLButtonElement))return;let d=t(e);if(d?.type!=="slotRow")return;let u=Number(a.dataset.ncIndex);s.dataset.ncSlotOp==="store"?(d.onSlot(u,"store"),ut(e)):s.dataset.ncSlotOp==="clear"&&(d.onSlot(u,"clear"),ut(e))}),e.addEventListener("keydown",l=>{l.key==="Escape"&&ut(e)})}function or(e,t){let a=document.createElement("button");return a.type="button",a.className="nc-menu-btn",a.dataset.ncSlotOp=t,a.setAttribute("role","menuitem"),a.textContent=e,a}function ad(e,t,a,o){mi(e,o);let r=e.querySelector(".nc-slot-menu");if(!(r instanceof HTMLElement))return;let i=e.querySelector(".nc-slot-scrim");i instanceof HTMLElement&&(i.hidden=!1),r.hidden=!1,r.dataset.ncIndex=String(a);let l=e.getBoundingClientRect(),s=t.getBoundingClientRect();r.style.left=`${s.left-l.left}px`,r.style.top=`${s.bottom-l.top}px`,r.querySelector("button")?.focus()}function ut(e){let t=e.querySelector(".nc-slot-menu"),a=e.querySelector(".nc-slot-scrim");t instanceof HTMLElement&&(t.hidden=!0),a instanceof HTMLElement&&(a.hidden=!0)}function fi(e,t){for(let r of e.querySelectorAll("[data-nc-slot]")){if(!(r instanceof HTMLButtonElement))continue;let i=Number(r.dataset.ncSlot),l=t.slots[i];if(!l)continue;r.textContent=l.label,l.filled?r.dataset.filled="true":delete r.dataset.filled,l.active?r.dataset.active="true":delete r.dataset.active,l.edited?r.dataset.edited="true":delete r.dataset.edited,l.queued?r.dataset.queued="true":delete r.dataset.queued,l.queued&&l.pulse?r.dataset.pulse="true":delete r.dataset.pulse;let s=[l.filled?"saved":"empty",l.active?"playing":"",l.edited?"edited":"",l.queued?"queued, tap again to switch now":""];r.setAttribute("aria-label",[l.label,...s.filter(Boolean)].join(", "))}let a=e.querySelector(".nc-morph");a instanceof HTMLInputElement&&document.activeElement!==a&&(a.value=String(t.morph));let o=e.querySelector("[data-nc-morph]");o&&(o.textContent=t.morphText)}function gi(e){let t=e.dataset.ncLastFill||null,a=Xl(t);e.dataset.ncLastFill=a;let o=Kl(a);if(o)for(let[r,i]of Object.entries(o))e.style.setProperty(r,i)}function od(e,t){let a=document.createElement("button");a.type="button",a.className="nc-fill",a.dataset.ncFill="",a.textContent="Fill",a.title="Hold for a fill",a.setAttribute("aria-pressed","false");let o=!1,r=i=>{if(o===i)return;o=i,a.setAttribute("aria-pressed",i?"true":"false");let l=t(e);l?.type==="stepGrid"&&l.onFill?.(i)};a.addEventListener("pointerdown",i=>{i.button===0&&(i.preventDefault(),a.setPointerCapture?.(i.pointerId),r(!0))});for(let i of["pointerup","pointercancel","lostpointercapture","blur"])a.addEventListener(i,()=>r(!1));return a.addEventListener("keydown",i=>{i.key!==" "&&i.key!=="Enter"||(i.preventDefault(),i.repeat||r(!0))}),a.addEventListener("keyup",i=>{i.key!==" "&&i.key!=="Enter"||(i.preventDefault(),r(!1))}),a.addEventListener("contextmenu",i=>i.preventDefault()),a}function rd(e,t){let a=document.createElement("div");a.className="nc-section",a.dataset.ncId=e.id;let o=document.createElement("div");o.className="nc-seg",o.setAttribute("role","radiogroup"),o.setAttribute("aria-label","Step tool");let r=f=>{let b=document.createElement("button");return b.type="button",b.setAttribute("role","radio"),b.textContent=f,o.append(b),b},i=r("Note"),l=r("Accent");l.dataset.ncAccentMode="";let s=f=>{for(let b of[i,l]){let $=b===f;b.setAttribute("aria-checked",$?"true":"false"),b.tabIndex=$?0:-1}};s(i);for(let f of[i,l])f.addEventListener("click",()=>s(f));o.addEventListener("keydown",f=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(f.key))return;f.preventDefault();let b=l.getAttribute("aria-checked")==="true"?i:l;s(b),b.focus()});let d=document.createElement("div");if(d.className="nc-step-tools",d.append(o),e.onFill&&d.append(od(a,t)),e.onClear){let f=document.createElement("button");f.type="button",f.className="nc-fill nc-clear",f.dataset.ncClear="",f.textContent=e.clearLabel??"Clear",f.title="Clear every step (Undo takes it back)",f.addEventListener("click",()=>{let b=t(a);b?.type==="stepGrid"&&b.onClear?.()}),d.append(f)}a.append(d);for(let f of e.rows){let b=document.createElement("div");b.className="nc-row",b.dataset.ncRow="";let $=document.createElement("button");$.type="button",$.className="nc-name",$.textContent=f.label,$.setAttribute("aria-label",`Select ${f.label}`),f.lane&&($.dataset.ncLane=String((f.lane-1)%4+1));let g=!1,R=0;$.addEventListener("pointerdown",v=>{g=!1,!(v.pointerType==="mouse"||v.button!==0)&&(R=window.setTimeout(()=>{let A=t(a);A?.type!=="stepGrid"||!A.selectedRows||(g=!0,A.onSelectRow?.(A.rows.findIndex(E=>E.id===f.id),!0))},Yc))});for(let v of["pointerup","pointercancel","pointerleave"])$.addEventListener(v,()=>window.clearTimeout(R));$.addEventListener("contextmenu",v=>{g&&v.preventDefault()}),$.addEventListener("click",v=>{let A=t(a);if(A?.type!=="stepGrid")return;if(g){g=!1;return}let E=A.rows.findIndex(k=>k.id===f.id),z=!!A.selectedRows&&(v.shiftKey||v.metaKey||v.ctrlKey);A.onSelectRow?.(E,z)}),$.addEventListener("keydown",v=>id(a,$,v));let M=[];for(let v of["mute","solo"]){if(!(v==="mute"?e.onMute:e.onSolo))continue;let A=document.createElement("span");A.className="nc-ms-wrap";let E=document.createElement("button");E.type="button",E.className="nc-ms",E.dataset.ncMs=v,E.textContent=v==="mute"?"M":"S",E.setAttribute("aria-label",`${v==="mute"?"Mute":"Solo"} ${f.label}`),A.append(E,ke()),A.addEventListener("click",()=>{let z=t(a);if(z?.type!=="stepGrid")return;let k=z.rows.findIndex(w=>w.id===f.id);(v==="mute"?z.onMute:z.onSolo)?.(k)}),M.push(A)}let C=document.createElement("div");C.className="nc-steps";for(let v=0;v<f.steps.length;v++){let A=document.createElement("span");A.className="nc-step-wrap";let E=document.createElement("button");E.type="button",E.className="nc-step",E.dataset.ncStep=`${f.id}:${v}`,E.setAttribute("aria-label",`${f.label} step ${v+1}`),A.append(E,ke()),A.addEventListener("click",z=>{let k=t(a);if(k?.type!=="stepGrid")return;let w=k.rows.findIndex(B=>B.id===f.id),P=l.getAttribute("aria-checked")==="true";k.onToggle(w,v,z.shiftKey||P)}),C.append(A)}if(e.onLength&&C.append(ld(a,C,f,t)),b.append(...M,$,C),e.onDice){let v=document.createElement("button");v.type="button",v.className="nc-sparkle nc-row-dice",v.dataset.ncDice=f.id,v.setAttribute("aria-label",`Re-roll ${f.label}`),v.title=`Re-roll ${f.label}: new steps for this lane (Undo takes it back)`,v.innerHTML=er(),v.append(ke()),v.addEventListener("click",()=>{let A=t(a);A?.type==="stepGrid"&&A.onDice?.(A.rows.findIndex(E=>E.id===f.id))}),b.append(v)}b.addEventListener("click",v=>{if(v.target!==b)return;let A=t(a);A?.type==="stepGrid"&&A.onSelectRow?.(A.rows.findIndex(E=>E.id===f.id))}),rr(a,C,".nc-step-wrap",t,l,()=>f.id),a.append(b)}let u=document.createElement("div");u.className="nc-pads-head";let c=(f,b,$)=>{let g=document.createElement("button");return g.type="button",g.className=f,g.textContent=b,$&&g.setAttribute("aria-label",$),g},p=c("nc-pads-step","‹","Previous lane"),m=c("nc-pads-step","›","Next lane"),h=document.createElement(e.onLength?"button":"span");h.className="nc-pads-label",h.setAttribute("aria-live","polite"),e.onLength&&(h.type="button",h.dataset.ncLenToggle="",h.addEventListener("click",()=>{let f=t(a);f?.type==="stepGrid"&&(a.dataset.ncLenMode==="true"?delete a.dataset.ncLenMode:a.dataset.ncLenMode="true",Yn(a,f))}));for(let[f,b]of[[p,-1],[m,1]])f.addEventListener("click",()=>{let $=t(a);if($?.type!=="stepGrid"||$.rows.length===0)return;let g=$.rows.length;$.onSelectRow?.(((Ct($)+b)%g+g)%g)});if(u.append(p,h,m),e.onDice){let f=c("nc-pads-step nc-pads-dice","","Re-roll lane");f.dataset.ncPadsDice="",f.innerHTML=er(),f.addEventListener("click",()=>{let b=t(a);if(b?.type!=="stepGrid")return;let $=Ct(b);$>=0&&b.onDice?.($)}),u.append(f)}if(e.transport){let f=c("nc-pads-play","Play");f.dataset.ncPadsPlay="",f.addEventListener("click",()=>{let b=t(a);b?.type==="stepGrid"&&b.transport?.onToggle()}),u.append(f)}a.append(u);let x=document.createElement("div");x.className="nc-pads",x.setAttribute("role","group");let y=Math.max(0,...e.rows.map(f=>f.steps.length));for(let f=0;f<y;f++){let b=document.createElement("button");b.type="button",b.className="nc-pad",b.dataset.ncPad=String(f),b.textContent=String(f+1),b.addEventListener("click",$=>{let g=t(a);if(g?.type!=="stepGrid")return;let R=Ct(g);if(R<0)return;if(a.dataset.ncLenMode==="true"){g.onLength?.(R,f+1);return}let M=l.getAttribute("aria-checked")==="true";g.onToggle(R,f,$.shiftKey||M)}),x.append(b)}return rr(a,x,".nc-pad",t,l,()=>{let f=t(a);return f?.type==="stepGrid"?f.rows[Ct(f)]?.id:void 0}),a.append(x),a.append(se()),Yn(a,e),a}function Ct(e){let t=e.rows.findIndex(a=>a.id===e.selectedRow);return t>=0?t:e.rows.length>0?0:-1}function rr(e,t,a,o,r,i){let l="on",s=!0,d=-1,u=(c,p)=>{let m=c.rows[d]?.steps[p];!m||p>=c.rows[d].length||(c.onSet?c.onSet(d,p,l,s):!!m[l]!==s&&c.onToggle(d,p,l==="accent"))};Tc(t,a,c=>{let p=o(e);if(p?.type==="stepGrid"){if(e.dataset.ncLenMode==="true"&&t.classList.contains("nc-pads")){if(c.kind!=="paint")return;let m=p.rows.findIndex(h=>h.id===i());m>=0&&p.rows[m].length!==c.pad+1&&p.onLength?.(m,c.pad+1);return}if(c.kind==="paint"){if(c.phase==="start"){let m=i();d=p.rows.findIndex(x=>x.id===m);let h=p.rows[d]?.steps[c.pad];if(!h)return;l=r.getAttribute("aria-checked")==="true"?"accent":"on",s=!h[l]}u(p,c.pad)}else if(c.kind==="long"){let m=i(),h=p.rows.findIndex(y=>y.id===m),x=t.querySelectorAll(a)[c.pad];h>=0&&x instanceof HTMLElement&&p.onLongPress?.(h,c.pad,x)}}})}function id(e,t,a){if(a.key!=="ArrowDown"&&a.key!=="ArrowUp"&&a.key!=="Home"&&a.key!=="End")return;let o=[...e.querySelectorAll(".nc-name")],r=o.indexOf(t),i=r;a.key==="ArrowDown"?i=r+1:a.key==="ArrowUp"?i=r-1:a.key==="Home"?i=0:i=o.length-1;let l=o[i];!(l instanceof HTMLElement)||l===t||(a.preventDefault(),l.focus(),l.click())}function ld(e,t,a,o){let r=document.createElement("button");r.type="button",r.className="nc-len-handle",r.dataset.ncLen=a.id,r.setAttribute("role","slider"),r.setAttribute("aria-valuemin","1"),r.setAttribute("aria-valuemax",String(a.steps.length)),r.append(ke());let i=u=>{let c=o(e);if(c?.type!=="stepGrid")return;let p=c.rows.findIndex(x=>x.id===a.id),m=c.rows[p];if(!m)return;let h=Math.max(1,Math.min(m.steps.length,u));h!==m.length&&c.onLength?.(p,h)},l=u=>{let c=[...t.querySelectorAll(".nc-step")],p=1;return c.forEach((m,h)=>{let x=m.getBoundingClientRect();x.width>0&&u>=x.left+x.width/2&&(p=h+1)}),p},s=u=>i(l(u.clientX)),d=()=>{window.removeEventListener("pointermove",s),window.removeEventListener("pointerup",d),window.removeEventListener("pointercancel",d),delete r.dataset.dragging};return r.addEventListener("pointerdown",u=>{u.button===0&&(u.preventDefault(),r.dataset.dragging="true",window.addEventListener("pointermove",s),window.addEventListener("pointerup",d),window.addEventListener("pointercancel",d))}),r.addEventListener("keydown",u=>{let c=o(e);if(c?.type!=="stepGrid")return;let p=c.rows.find(h=>h.id===a.id);if(!p)return;let m={ArrowLeft:p.length-1,ArrowDown:p.length-1,ArrowRight:p.length+1,ArrowUp:p.length+1,Home:1,End:p.steps.length};u.key in m&&(u.preventDefault(),i(m[u.key]))}),r}var yn=new WeakMap,Tt=new WeakMap;function sd(e){return e?(Tt.has(e)||(Tt.set(e,Sn(e)),Mr(t=>{Tt.set(e,t);for(let a of e.querySelectorAll("[data-nc-velocity]"))Gn(a,Number(a.getAttribute("data-nc-velocity")))},e)),Tt.get(e)):"light"}function Gn(e,t){let a=typeof t=="number"&&Number.isFinite(t)?t:null,o=a===null?null:sd(e.ownerDocument),r=a===null?null:`${o} ${a}`;if(!(yn.has(e)&&yn.get(e)===r)){if(yn.set(e,r),a===null){for(let i of Object.keys(Do(1)))e.style.removeProperty(i);e.removeAttribute("data-nc-velocity");return}e.setAttribute("data-nc-velocity",String(a));for(let[i,l]of Object.entries(Do(a,Fo[o]??Fo.light)))e.style.setProperty(i,l)}}function ir(e,t){let a=typeof t?.mark=="string"?t.mark.trim().slice(0,2):"";a?e.dataset.ncMark!==a&&(e.dataset.ncMark=a):"ncMark"in e.dataset&&delete e.dataset.ncMark}function Yn(e,t){let a=t.rows.some(c=>c.solo),o=e.querySelector("[data-nc-clear]");o&&o.textContent!==(t.clearLabel??"Clear")&&(o.textContent=t.clearLabel??"Clear");let r=e.querySelector(".nc-pads"),i=t.rows.find(c=>c.id===t.selectedRow)??t.rows[0],l=e.querySelector(".nc-pads-label"),s=e.dataset.ncLenMode==="true"&&!!t.onLength;l instanceof HTMLElement&&i&&(l.textContent=s?`${i.label} · ${i.length}`:i.label,t.onLength&&(l.setAttribute("aria-pressed",s?"true":"false"),l.setAttribute("aria-label",s?`${i.label} length ${i.length} steps: tap or drag the pads to set the end, tap here when done`:`${i.label}, ${i.length} steps: tap to set the length`)));let d=e.querySelector("[data-nc-pads-dice]");d instanceof HTMLElement&&i&&(d.setAttribute("aria-label",`Re-roll ${i.label}`),d.title=`Re-roll ${i.label}: new steps for this lane (Undo takes it back)`);let u=e.querySelector("[data-nc-pads-play]");if(u instanceof HTMLElement){let c=!!t.transport?.playing,p=t.transport?.label??(c?"Stop":"Play");u.textContent!==p&&(u.textContent=p),u.setAttribute("aria-pressed",c?"true":"false");let m=t.transport?.ariaLabel;m?u.setAttribute("aria-label",m):u.removeAttribute("aria-label")}if(r instanceof HTMLElement&&i){r.setAttribute("aria-label",`${i.label} steps`),i.lane&&(r.dataset.ncLane=String((i.lane-1)%4+1)),i.mute||a&&!i.solo?r.dataset.silent="true":delete r.dataset.silent;let c=i.length>0?(t.playhead%i.length+i.length)%i.length:-1;for(let p of r.querySelectorAll("[data-nc-pad]")){let m=Number(p.getAttribute("data-nc-pad")),h=i.steps[m];p instanceof HTMLButtonElement&&(p.hidden=!h||!s&&m>=i.length,s&&m>=i.length?p.dataset.out="true":delete p.dataset.out,s&&m===i.length-1?p.dataset.end="true":delete p.dataset.end,p.setAttribute("aria-label",`${i.label} step ${m+1}${h?.markLabel?`, ${h.markLabel}`:""}`),ir(p,h),p.setAttribute("aria-pressed",h?.on?"true":"false"),h?.accent?p.dataset.accent="true":delete p.dataset.accent,h?.dim?p.dataset.dim="true":delete p.dataset.dim,Gn(p,h?.velocity),t.playhead>=0&&m===c?p.dataset.playhead="true":delete p.dataset.playhead)}}for(let c of t.rows){for(let h=0;h<c.steps.length;h++){let x=c.steps[h],y=e.querySelector(`[data-nc-step="${c.id}:${h}"]`);if(!(y instanceof HTMLButtonElement))continue;let f=y.closest(".nc-row");if(f instanceof HTMLElement){t.selectedRow===c.id?f.dataset.selected="true":delete f.dataset.selected;let R=t.selectedRow!==c.id&&(t.selectedRows??[]).includes(c.id);R?f.dataset.picked="true":delete f.dataset.picked;let M=f.querySelector(".nc-name");M instanceof HTMLElement&&(M.setAttribute("aria-pressed",t.selectedRow===c.id||R?"true":"false"),M.textContent!==c.label&&(M.textContent=c.label,M.setAttribute("aria-label",`Select ${c.label}`))),c.mute||a&&!c.solo?f.dataset.silent="true":delete f.dataset.silent;for(let C of f.querySelectorAll("[data-nc-ms]")){let v=C.getAttribute("data-nc-ms")==="mute"?c.mute:c.solo;C.setAttribute("aria-pressed",v?"true":"false")}}y.setAttribute("aria-pressed",x.on?"true":"false");let b=`${c.label} step ${h+1}${x.markLabel?`, ${x.markLabel}`:""}`;y.getAttribute("aria-label")!==b&&y.setAttribute("aria-label",b),ir(y,x),x.accent?y.dataset.accent="true":delete y.dataset.accent,x.dim?y.dataset.dim="true":delete y.dataset.dim,h%4===0?y.dataset.bar="true":delete y.dataset.bar,typeof x.velocity=="number"?(y.dataset.velocity="true",y.style.setProperty("--level",`${Math.round(Math.max(0,Math.min(1,x.velocity))*100)}%`)):(delete y.dataset.velocity,y.style.removeProperty("--level")),Gn(y,x.velocity);let $=t.playhead>=0&&c.length>0?(t.playhead%c.length+c.length)%c.length:-1;h===$?y.dataset.playhead="true":delete y.dataset.playhead;let g=!!t.onLength&&t.selectedRow===c.id;y.hidden=h>=c.length&&!g,h>=c.length&&g?y.dataset.out="true":delete y.dataset.out}let p=e.querySelector(`[data-nc-len="${c.id}"]`),m=e.querySelector(`[data-nc-step="${c.id}:${Math.max(0,c.length-1)}"]`)?.closest(".nc-step-wrap");if(p instanceof HTMLElement&&m&&m.nextElementSibling!==p){let h=document.activeElement===p;m.after(p),h&&p.focus()}p instanceof HTMLElement&&(p.setAttribute("aria-valuenow",String(c.length)),p.setAttribute("aria-label",`${c.label} length, ${c.length} steps`),p.title=`${c.label}: drag to set the length (${c.length} steps)`)}}function cd(e){let t=document.createElement("div");t.className="nc-field",t.dataset.ncId=e.id;let a=document.createElement("span");a.className="nc-label",a.textContent=e.label;let o=document.createElement("canvas");return o.className="nc-canvas",o.dataset.ncId=e.id,o.dataset.ncPaint=e.paint,t.append(a,o,se()),t}function dd(e,t){let a=document.createElement("div");a.className="nc-strip",a.dataset.ncId=e.id,a.setAttribute("role","group"),a.setAttribute("aria-label",e.label),e.master&&(a.dataset.ncMaster="");let o=document.createElement("div");o.className="nc-strip-hd";let r=document.createElement("span");r.className="nc-strip-name",r.dataset.ncStripName="";let i=!e.master&&typeof e.onFold=="function",l=null;i&&(a.dataset.ncFoldable="",l=ki(),l.dataset.ncStripHide="",l.addEventListener("click",()=>{let g=t(a);g?.type==="strip"&&(g.onFold?.(g.folded!==!0),document.activeElement!==l&&l.focus())})),o.append(r);let s=null;if(!e.master&&typeof e.onMove=="function"){s=document.createElement("button"),s.type="button",s.className="nc-strip-grip",s.dataset.ncStripGrip="",s.setAttribute("aria-keyshortcuts","Alt+ArrowLeft Alt+ArrowRight");let g=document.createElement("span");g.className="nc-strip-grip-dots",g.setAttribute("aria-hidden","true"),s.append(g),s.addEventListener("keydown",R=>{if(R.key!=="ArrowLeft"&&R.key!=="ArrowRight"||R.ctrlKey||R.metaKey||R.shiftKey)return;let M=t(a);M?.type==="strip"&&(R.preventDefault(),M.onMove?.(R.key==="ArrowLeft"?-1:1))})}if(s&&typeof e.onShade=="function"&&(s.setAttribute("aria-haspopup","dialog"),s.addEventListener("click",()=>cr(a,s,t))),!e.master&&typeof e.onShade=="function"&&o.addEventListener("contextmenu",g=>{g.pointerType==="touch"||g.pointerType==="pen"||g.target instanceof Element&&g.target.closest("input, .nc-strip-remove")||(g.preventDefault(),cr(a,o,t,{x:g.clientX,y:g.clientY}))}),e.onRemove){let g=document.createElement("button");g.type="button",g.className="nc-strip-remove",g.dataset.ncStripRemove="",g.textContent="×",g.addEventListener("click",()=>{let R=t(a);R?.type==="strip"&&R.onRemove?.(g)}),o.append(g)}let d=document.createElement("div");if(d.className="nc-strip-hacks",e.onHacks){let g=document.createElement("span");g.className="nc-hacks-wrap";let R=document.createElement("button");R.type="button",R.className="nc-hacks",R.dataset.ncHacks="",g.append(R,ke()),g.addEventListener("click",()=>{let M=t(a);M?.type==="strip"&&M.onHacks?.()}),d.append(g)}let u=document.createElement("div");if(u.className="nc-strip-ms",e.onSendsView){let g=document.createElement("span");g.className="nc-hacks-wrap nc-sends-view-wrap";let R=document.createElement("button");R.type="button",R.className="nc-hacks nc-sends-view",R.dataset.ncSendsView="",g.append(R,ke()),g.addEventListener("click",()=>{let M=t(a);M?.type==="strip"&&M.onSendsView?.()}),u.append(g)}for(let g of["mute","solo"]){if(!(g==="mute"?e.onMute:e.onSolo))continue;let R=document.createElement("span");R.className="nc-ms-wrap";let M=document.createElement("button");M.type="button",M.className="nc-ms",M.dataset.ncMs=g,M.textContent=g==="mute"?"M":"S",R.append(M,ke()),R.addEventListener("click",()=>{let C=t(a);C?.type==="strip"&&(g==="mute"?C.onMute:C.onSolo)?.()}),u.append(R)}let c=document.createElement("div");c.className="nc-strip-sends";for(let g of e.sends??[])c.append(Oe({...g,type:"knob",compact:!0},t));let p=document.createElement("div");p.className="nc-strip-pan",e.pan&&p.append(Oe($a(e),t));let m=document.createElement("div");m.className="nc-strip-body";let h=document.createElement("span");h.className="nc-scale",h.setAttribute("aria-hidden","true");for(let g of e.ticks??[]){let R=document.createElement("span");R.className="nc-scale-tick",R.style.setProperty("--tick-pos",String(g.value)),R.textContent=g.label,h.append(R)}let x=hs({label:`${e.label} level`,value:e.value,step:e.step,valueText:e.valueText,onChange:g=>{let R=t(a);R?.type==="strip"&&R.onChange(g)},onReset:()=>{let g=t(a);g?.type==="strip"&&sr(g)}}),y=ws({channels:e.channels===2?2:1,label:e.label,onClear:()=>{let g=t(a);g?.type==="strip"&&g.onClipClear?.()}});if(m.append(h,x.el,y.el),i){let g=document.createElement("button");g.type="button",g.className="nc-ui-fx-fold nc-strip-fold",g.dataset.ncStripFold="",g.setAttribute("aria-expanded","false");let R=document.createElement("span");R.className="nc-strip-fold-cap",R.setAttribute("aria-hidden","true");let M=document.createElement("span");M.className="nc-ui-fx-fold-name",M.dataset.ncStripFoldName="";let C=document.createElement("span");C.className="nc-strip-fold-pan",C.setAttribute("aria-hidden","true"),C.hidden=!e.pan,g.append(R,C,M),g.addEventListener("click",()=>{let v=t(a);if(v?.type!=="strip")return;v.onFold?.(!1);let A=a.querySelector("[data-nc-strip-hide]");A instanceof HTMLElement&&A.focus()}),m.prepend(g)}let f=document.createElement("button");f.type="button",f.className="nc-strip-db",f.dataset.ncReadout="";let b=0;f.addEventListener("click",g=>{let R=t(a);R?.type!=="strip"||!R.onTypeIn||(window.clearTimeout(b),g.detail===0?lr(a,f,t):g.detail===1&&(b=window.setTimeout(()=>lr(a,f,t),hd)))}),f.addEventListener("dblclick",()=>{window.clearTimeout(b);let g=t(a);g?.type==="strip"&&sr(g)});let $=document.createElement("div");return $.className="nc-strip-trim",e.trim&&$.append(Oe(ka(e),t)),l&&a.append(l),s&&a.append(s),a.append(o,$,d,u,c,p,m,f,se()),wi(a,e),a}function $a(e){let t=e.pan;return{type:"knob",id:t.id,label:t.label??"L R",ariaLabel:t.ariaLabel??`${e.label} pan`,min:-1,max:1,step:t.step??.05,value:t.value,valueText:t.valueText??pd(t.value),defaultValue:0,compact:!0,bipolar:!0,help:t.help,onChange:a=>t.onChange(a)}}function ka(e){let t=e.trim,a=t.min??-12,o=t.max??24;return{type:"knob",id:t.id,label:t.label??"Trim",ariaLabel:t.ariaLabel??`${e.label} trim`,min:a,max:o,step:t.step??.5,value:t.value,valueText:t.valueText??ud(t.value),defaultValue:t.defaultValue??0,origin:0,compact:!0,bipolar:!0,help:t.help,onChange:r=>t.onChange(r)}}function ud(e){let t=Math.round((Number(e)||0)*10)/10;if(t===0)return"0 dB";let a=Number.isInteger(t)?String(Math.abs(t)):Math.abs(t).toFixed(1);return`${t>0?"+":"−"}${a} dB`}function pd(e){let t=Math.round(Math.min(1,Math.max(-1,e))*100);return t===0?"C":t<0?`L ${-t}`:`R ${t}`}var hd=250;function lr(e,t,a){let o=a(e);if(o?.type!=="strip"||!o.onTypeIn||e.querySelector(".nc-strip-db-input"))return;let r=document.createElement("input");r.type="text",r.className="nc-strip-db-input",r.inputMode="decimal",r.spellcheck=!1,r.autocomplete="off",r.value=o.valueText??wt(o.value),r.setAttribute("aria-label",`${o.label} level in dB: type a value, Enter to set, Escape to cancel`),t.hidden=!0,t.after(r),r.focus(),r.select?.();let i=!1,l=s=>{if(i)return;i=!0;let d=r.value;if(r.remove(),t.hidden=!1,s){let u=a(e);u?.type==="strip"&&u.onTypeIn?.(d)}t.focus?.()};r.addEventListener("keydown",s=>{s.key==="Enter"?(s.preventDefault(),l(!0)):s.key==="Escape"&&(s.preventDefault(),l(!1))}),r.addEventListener("blur",()=>l(!1))}function md(e,t){let a=document.createElement("div");a.className="nc-strip-add",a.dataset.ncId=e.id;let o=document.createElement("span");o.className="nc-strip-add-face",o.setAttribute("aria-hidden","true");let r=document.createElement("span");r.className="nc-strip-add-plus",r.textContent="+";let i=document.createElement("span");i.className="nc-strip-add-label",o.append(r,i);let l=document.createElement("select");return l.className="nc-strip-add-select",l.addEventListener("change",()=>{let s=t(a),d=l.value;vi(l),s?.type==="stripAdd"&&d&&s.onAdd(d)}),a.append(o,l,se()),bi(a,e),a}function bi(e,t){let a=e.querySelector(".nc-strip-add-label");a&&(a.textContent=t.label);let o=e.querySelector("select");if(!(o instanceof HTMLSelectElement))return;o.setAttribute("aria-label",t.ariaLabel??t.label);let r=[{value:"",label:t.ariaLabel??t.label,disabled:!0},...t.options],i=c=>c.parentElement?.tagName==="OPTGROUP"?c.parentElement.getAttribute("label"):"",l=[...o.querySelectorAll("option")].map(c=>`${c.value}|${c.textContent}|${c.disabled}|${i(c)}`).join(","),s=r.map(c=>`${c.value}|${c.label}|${c.disabled===!0}|${c.group??""}`).join(",");if(l===s)return;let d=c=>{let p=document.createElement("option");return p.value=c.value,p.textContent=c.label,p.disabled=c.disabled===!0,p},u=new Map;for(let c of r)c.group&&u.set(c.group,[...u.get(c.group)??[],c]);o.replaceChildren(...r.filter(c=>!c.group).map(d),...[...u].map(([c,p])=>{let m=document.createElement("optgroup");return m.setAttribute("label",c),m.append(...p.map(d)),m})),vi(o)}function vi(e){let t=e.options[0];t&&(t.selected=!0)}function sr(e){e.onReset?e.onReset():typeof e.defaultValue=="number"&&e.onChange(e.defaultValue)}function wi(e,t){let a=e.querySelector("[data-nc-strip-name]");a&&a.textContent!==t.label&&(a.textContent=t.label);let o=e.querySelector("[data-nc-strip-remove]");o&&(o.setAttribute("aria-label",`Remove ${t.label}`),o.title=`Remove ${t.label}`),e.setAttribute("aria-label",t.label),e.toggleAttribute("data-nc-sends-hidden",t.sendsHidden===!0);let r=e.querySelector(".nc-fader"),i=r?ms(r):void 0;i&&(i.configure({step:t.step}),i.set(t.value),i.setText(t.valueText),i.setLabel(`${t.label} level`)),xs(e.querySelector(".nc-meter")??void 0)?.setLabel(t.label);let l=e.querySelector(".nc-strip-db");if(l instanceof HTMLElement){let x=t.valueText??wt(t.value);l.textContent!==x&&(l.textContent=x),l.setAttribute("aria-label",`${t.label} level ${x}`);let y=t.resetText?`Double-click: back to ${t.resetText}`:"Double-click to reset";l.title=t.onTypeIn?`Click to type a value. ${y}`:y}for(let x of e.querySelectorAll("[data-nc-ms]")){let y=x.getAttribute("data-nc-ms"),f=y==="mute"?t.mute===!0:t.solo===!0;x.setAttribute("aria-pressed",f?"true":"false"),x.setAttribute("aria-label",`${y==="mute"?"Mute":"Solo"} ${t.label}`)}let s=e.querySelector("[data-nc-hacks]");if(s){let x=t.hacksLabel??"Hacks";s.textContent!==x&&(s.textContent=x),s.setAttribute("aria-pressed",t.hacks===!0?"true":"false"),s.setAttribute("aria-label",`${x}: ${t.label}`),s.toggleAttribute("data-nc-empty",t.hacksEmpty===!0)}let d=e.querySelector("[data-nc-sends-view]");if(d){let x=t.sendsViewLabel??"Sends";d.textContent!==x&&(d.textContent=x),d.setAttribute("aria-pressed",t.sendsView===!0?"true":"false"),d.setAttribute("aria-label",`${x}: ${t.sendsView===!0?"hide":"show"} the send effects`),d.toggleAttribute("data-nc-empty",t.sendsViewEmpty===!0),Se(d,t.sendsViewHelp)}let u=e.querySelector("[data-nc-strip-grip]");u instanceof HTMLElement&&(u.setAttribute("aria-label",`Move ${t.label}`),u.title=t.moveHelp??"Drag to move this channel");let c=xi(t);if(c?e.dataset.ncShade=String(c):delete e.dataset.ncShade,t.silent?e.dataset.silent="true":delete e.dataset.silent,delete e.dataset.ncIdentity,(t.trim||t.trimRow)&&!t.trimHidden?e.dataset.ncTrim="":delete e.dataset.ncTrim,t.trim){let x=e.querySelector(`.nc-strip-trim [data-nc-id="${Ze(t.trim.id)}"]`);x&&we(x,ka(t))}if(t.pan){e.style.setProperty("--nc-strip-pan",String(t.pan.value));let x=e.querySelector(`.nc-strip-pan [data-nc-id="${Ze(t.pan.id)}"]`);x&&we(x,$a(t))}let p=!t.master&&typeof t.onFold=="function"&&t.folded===!0;p?e.dataset.ncFolded="true":delete e.dataset.ncFolded;let m=e.querySelector("[data-nc-strip-hide]");m instanceof HTMLElement&&(Ei(m,p,t.label),Se(m,t.foldHelp));let h=e.querySelector("[data-nc-strip-fold]");if(h instanceof HTMLElement){h.hidden=!p,h.setAttribute("aria-label",`Expand ${t.label}`);let x=h.querySelector("[data-nc-strip-fold-name]");x&&x.textContent!==t.label&&(x.textContent=t.label),Se(h,t.foldedHelp??t.foldHelp)}}function xi(e){let t=e?.shade;return!e?.master&&Number.isInteger(t)&&t>=1&&t<=yi?t:0}var yi=8,Lt=null;function cr(e,t,a,o){Lt?.();let r=a(e);if(r?.type!=="strip")return null;let i=e.ownerDocument,l=i.defaultView??globalThis,s=i.createElement("div");s.className="nc-strip-menu",s.dataset.ncStripMenu="",s.setAttribute("role","dialog"),s.setAttribute("aria-label",`${r.label}: shade and place`);let d=i.createElement("div");d.className="nc-strip-menu-title",d.id=`nc-strip-menu-title-${String(r.id).replace(/[^\w-]/g,"")}`,d.textContent="Shade";let u=i.createElement("div");u.className="nc-strip-menu-shades",u.setAttribute("role","radiogroup"),u.setAttribute("aria-labelledby",d.id);let c=xi(r),p=e.querySelector("[data-nc-strip-grip]")??t,m=(b=!1)=>{if(Lt!==m)return;Lt=null;let $=s.contains(i.activeElement);s.remove(),i.removeEventListener("keydown",x,!0),i.removeEventListener("pointerdown",y,!0),l.removeEventListener("resize",f),(b||$)&&p?.isConnected&&p.focus?.({preventScroll:!0})},h=[0,...Array.from({length:yi},(b,$)=>$+1)].map(b=>{let $=i.createElement("button");return $.type="button",$.setAttribute("role","radio"),$.setAttribute("aria-checked",b===c?"true":"false"),$.setAttribute("tabindex",b===c?"0":"-1"),$.dataset.ncShadeChoice=String(b),b===0?($.textContent="Auto",$.setAttribute("aria-label","Auto: alternate light and dark"),$.title="Auto: alternate light and dark"):($.textContent=String(b),$.setAttribute("aria-label",`Shade ${b}`),$.style.setProperty("--nc-swatch",`var(--nc-ui-strip-shade-${b})`)),$.addEventListener("click",()=>{let g=a(e);m(!0),g?.type==="strip"&&g.onShade?.(b===0?null:b)}),$});if(u.append(...h),u.addEventListener("keydown",b=>{let $=h.indexOf(i.activeElement);if($<0)return;let g=-1;b.key==="ArrowRight"||b.key==="ArrowDown"?g=($+1)%h.length:b.key==="ArrowLeft"||b.key==="ArrowUp"?g=($-1+h.length)%h.length:b.key==="Home"?g=0:b.key==="End"&&(g=h.length-1),!(g<0)&&(b.preventDefault(),h[$].setAttribute("tabindex","-1"),h[g].setAttribute("tabindex","0"),h[g].focus())}),s.append(d,u),typeof r.onMove=="function"){let b=[...e.parentElement?.children??[]].filter(g=>g.classList?.contains("nc-strip")&&!g.hasAttribute("data-nc-master")),$=b.indexOf(e);for(let[g,R,M]of[[-1,"Move left","Alt ←"],[1,"Move right","Alt →"]]){let C=i.createElement("button");C.type="button",C.className="nc-strip-menu-item",C.dataset.ncStripMove=g<0?"left":"right";let v=i.createElement("span");v.textContent=R;let A=i.createElement("kbd");A.textContent=M,A.setAttribute("aria-hidden","true"),C.append(v,A),C.disabled=g<0?$<=0:$<0||$>=b.length-1,C.addEventListener("click",()=>{let E=a(e);m(!0),E?.type==="strip"&&E.onMove?.(g)}),s.append(C)}}i.body.append(s),(()=>{let b=t.getBoundingClientRect?.()??{bottom:0,right:0},$=s.offsetWidth,g=s.offsetHeight,R=l.innerWidth||i.documentElement.clientWidth||$,M=l.innerHeight||i.documentElement.clientHeight||g,C=o?o.x:b.right-$,v=o?o.y:b.bottom+4;C=Math.max(4,Math.min(C,R-$-4)),v+g>M-4&&(v=Math.max(4,(o?o.y:b.top)-g-4)),s.style.left=`${Math.round(C)}px`,s.style.top=`${Math.round(v)}px`})();let x=b=>{if(b.key==="Escape")b.preventDefault(),b.stopPropagation(),m(!0);else if(b.key==="Tab"&&s.contains(i.activeElement)){let $=[...s.querySelectorAll("button:not([disabled])")].filter(R=>R.getAttribute("tabindex")!=="-1"),g=($.indexOf(i.activeElement)+(b.shiftKey?-1:1)+$.length)%$.length;b.preventDefault(),$[g]?.focus()}},y=b=>{s.contains(b.target)||m(!1)},f=()=>m(!1);return i.addEventListener("keydown",x,!0),i.addEventListener("pointerdown",y,!0),l.addEventListener("resize",f),Lt=m,(h.find(b=>b.getAttribute("tabindex")==="0")??h[0]).focus({preventScroll:!0}),{el:s,close:()=>m(!1)}}var Wn=typeof ResizeObserver=="function"?new ResizeObserver(fd):null;function fd(e){for(let t of e){if(!t.target.isConnected){Wn.unobserve(t.target);continue}let a=t.target.parentElement;a?.classList.contains("nc-ui-fx")&&gd(a)}}function gd(e){let t=e.querySelector(":scope > :is(.nc-ui-fx-hd, .nc-ui-fx-name)"),a=e.querySelector(":scope > .nc-eq"),o=t instanceof HTMLElement?t.offsetHeight:0,r=a instanceof HTMLElement?a.offsetHeight:0,i=Number.parseFloat(getComputedStyle(e).rowGap)||0;e.style.setProperty("--nc-fx-hd-h",`${o}px`),e.style.setProperty("--nc-fx-pin-h",`${o+r+i}px`)}function bd(e){if(Wn)for(let t of e.querySelectorAll(":scope > :is(.nc-ui-fx-hd, .nc-ui-fx-name, .nc-eq)"))Wn.observe(t)}function vd(e,t){let a=document.createElement("div");a.className="nc-ui-fx",a.dataset.ncId=e.id,a.dataset.ncDepth=String(e.depth);let o=document.createElement("h3");o.className="nc-ui-fx-name",o.id=`${e.id}-name`,o.textContent=e.title;let r=typeof e.onFold=="function",i=!!e.meter,l=typeof e.onRemove=="function";if(e.on===void 0&&!r&&!Yt(e)&&!i&&!l)a.append(o);else{let s=document.createElement("div");if(s.className="nc-ui-fx-hd",s.append(o),i&&s.append(Mi(a,"head")),e.on!==void 0){let d=da({checked:e.on,labelledBy:o.id,onChange:u=>{let c=t(d.el);c?.type==="fx"&&c.onToggle?.(u)}});d.el.dataset.ncFxSwitch="",s.append(d.el)}r&&s.append(xd(a,t)),Yt(e)&&s.append(Ed(a,t)),l&&s.append(Ad(t)),a.append(s)}if(r&&a.prepend(yd(a,t)),i&&Si(a,e),i&&e.gauge){let s=$c(a.ownerDocument);Se(s,e.gauge.help),a.append(s),Ci(a,e,t)}for(let s of e.controls)a.append(Oe(s,t));if(e.more?.length){let s=document.createElement("details");s.className="nc-ui-more";let d=document.createElement("summary");d.textContent=e.moreLabel??"More",s.append(d);for(let u of e.more)s.append(Oe(u,t));a.append(s)}return a.append(se()),Ti(a,e),bd(a),a}var wd=e=>typeof e.getClientRects=="function"?e.getClientRects().length>0:!e.hidden;function $i(e){let t=e.querySelector(":scope > [data-nc-fx-fold]"),a=e.querySelector("[data-nc-fx-hide]"),o=e.dataset.ncFolded==="true"&&t&&wd(t)?t:a;o instanceof HTMLElement&&document.activeElement!==o&&o.focus()}function xd(e,t){let a=ki();return a.dataset.ncFxHide="",a.addEventListener("click",()=>{let o=t(a);o?.type==="fx"&&(o.onFold?.(o.folded!==!0),$i(e))}),a}function ki(){let e=document.createElement("button");e.type="button",e.className="nc-fold-toggle";let t=document.createElement("span");return t.className="nc-fold-tri",t.setAttribute("aria-hidden","true"),e.append(t),e}function Ei(e,t,a){e.setAttribute("aria-expanded",t?"false":"true"),e.setAttribute("aria-label",`${t?"Expand":"Minimize"} ${a}`),e.title=t?"Expand":"Minimize"}function yd(e,t){let a=document.createElement("button");a.type="button",a.className="nc-ui-fx-fold",a.dataset.ncFxFold="",a.setAttribute("aria-expanded","false");let o=document.createElement("span");o.className="nc-ui-fx-fold-state",o.dataset.ncFxFoldState="";let r=document.createElement("span");r.className="nc-ui-fx-fold-name",r.dataset.ncFxFoldName="";let i=document.createElement("span");return i.className="nc-fold-tri",i.setAttribute("aria-hidden","true"),a.append(i,o,r),e.querySelector(':scope > .nc-ui-fx-hd > [data-nc-fx-level="head"]')&&a.append(Mi(e,"fold")),a.addEventListener("click",()=>{let l=t(a);if(l?.type==="fx"){if(l.folded!==!0){let s=e.parentElement?.querySelector(':scope > .nc-ui-fx[data-nc-max="row"]')?.querySelector(":scope > .nc-ui-fx-hd > [data-nc-fx-max]");if(s instanceof HTMLElement){s.click();return}}l.onFold?.(!1),$i(e)}}),a}var nt=new Set;function Nt(e,t){let a=e.defaultView;typeof a?.requestAnimationFrame=="function"?a.requestAnimationFrame(t):setTimeout(t,16)}var Yt=e=>e.maximize===!0||e.maximize!==!1&&e.controls.some(t=>t.type==="eqGraph"||t.type==="levelSteps"),$d="(max-width: 768px)";function kd(){let e=document.createElement("span");e.className="nc-fx-max-icon",e.setAttribute("aria-hidden","true");for(let t=0;t<4;t++)e.append(document.createElement("i"));return e}function Ed(e,t){let a=document.createElement("button");return a.type="button",a.className="nc-fx-max",a.dataset.ncFxMax="",a.dataset.ncMaxToggle="",a.append(kd()),a.addEventListener("click",()=>{let o=t(a);o?.type==="fx"&&(Ai(e,o,!nt.has(o.id)),a.focus())}),a}function Ad(e){let t=document.createElement("button");return t.type="button",t.className="nc-fx-remove",t.dataset.ncFxRemove="",t.textContent="×",t.addEventListener("click",()=>{let a=e(t);a?.type==="fx"&&a.onRemove?.(t)}),t}function Ai(e,t,a){a?nt.add(t.id):nt.delete(t.id),Ea(e,t)}function Md(e,t){t?.type==="fx"&&nt.has(t.id)&&Ai(e,t,!1)}function Sd(e){return e.ownerDocument.defaultView?.matchMedia?.($d).matches?"tall":e.closest('[data-nc-layout="console"] [data-nc-area="fx"]')?"row":"over"}function Ea(e,t){let a=e.querySelector(":scope > .nc-ui-fx-hd > [data-nc-fx-max]"),o=Yt(t)&&nt.has(t.id)&&!(typeof t.onFold=="function"&&t.folded===!0);if(a instanceof HTMLElement&&(a.hidden=!Yt(t)||typeof t.onFold=="function"&&t.folded===!0,e.hasAttribute("data-nc-maxable")===a.hidden&&(e.toggleAttribute("data-nc-maxable",!a.hidden),Nt(e.ownerDocument,()=>{for(let l of e.querySelectorAll(".nc-eq"))l instanceof HTMLElement&&tt(l)})),a.setAttribute("aria-pressed",o?"true":"false"),a.setAttribute("aria-label",`${o?"Restore":"Maximize"} ${t.title}`),a.title=o?"Restore (Esc)":"Maximize",Se(a,t.maxHelp)),!o){e.dataset.ncMax&&dr(e);return}if(!e.isConnected){let l=()=>e.isConnected&&nt.has(t.id)&&Ea(e,t);queueMicrotask(()=>{e.isConnected?l():Nt(e.ownerDocument,l)});return}let r=Sd(e),i=[...e.children].filter(l=>l.matches?.(".nc-field, [data-nc-slider]")).length;i>0&&e.style.setProperty("--nc-fx-dials",String(i)),e.dataset.ncMax!==r&&(e.dataset.ncMax&&dr(e),e.dataset.ncMax=r,r==="over"&&Cd(e,t)),Td(e.ownerDocument),r==="over"&&Aa(e),Nt(e.ownerDocument,()=>{for(let l of e.querySelectorAll(".nc-eq"))l instanceof HTMLElement&&tt(l)})}function dr(e){let t=e.dataset.ncMax;delete e.dataset.ncMax,e.style.removeProperty("--nc-fx-dials"),t==="over"&&(e.previousElementSibling?.matches(".nc-fx-ghost")&&e.previousElementSibling.remove(),e.querySelector(":scope > .nc-ui-fx-hd > .nc-fx-close")?.remove(),e.style.removeProperty("left"),e.style.removeProperty("top"),e.style.removeProperty("width"),e.removeAttribute("role"),e.removeAttribute("aria-label")),Nt(e.ownerDocument,()=>{for(let a of e.querySelectorAll(".nc-eq"))a instanceof HTMLElement&&tt(a)})}function Cd(e,t){let a=document.createElement("div");a.className="nc-fx-ghost",a.setAttribute("aria-hidden","true"),a.style.height=`${e.offsetHeight}px`,e.before(a),e.setAttribute("role","region"),e.setAttribute("aria-label",`${t.title}, maximized`);let o=document.createElement("button");o.type="button",o.className="nc-fx-close",o.textContent="×",o.setAttribute("aria-label",`Close ${t.title}`),o.title="Close (Esc)",o.addEventListener("click",()=>{let r=e.querySelector("[data-nc-fx-max]");r instanceof HTMLElement&&r.click()}),e.querySelector(":scope > .nc-ui-fx-hd")?.append(o)}function Aa(e){let t=e.previousElementSibling,a=e.closest(".nc-module");if(!(t instanceof HTMLElement)||!t.matches(".nc-fx-ghost")||!(a instanceof HTMLElement))return;let o=a.parentElement instanceof HTMLElement?a.parentElement:a,r=e.ownerDocument.defaultView,i=Number.parseFloat(r?.getComputedStyle(o).columnGap??"")||0,l=Hs(t.getBoundingClientRect(),a.getBoundingClientRect(),o.getBoundingClientRect(),i,r?.innerWidth??Number.POSITIVE_INFINITY);e.style.left=`${l.left}px`,e.style.top=`${l.top}px`,e.style.width=`${l.width}px`}var ur=new WeakSet;function Td(e){ur.has(e)||(ur.add(e),e.addEventListener("keydown",t=>{if(t.key!=="Escape"||t.defaultPrevented)return;let a=[...e.querySelectorAll(".nc-ui-fx[data-nc-max]")],o=(a.find(r=>r.contains(e.activeElement))??a[a.length-1])?.querySelector("[data-nc-fx-max]");o instanceof HTMLElement&&(t.preventDefault(),o.click())}),e.defaultView?.addEventListener("resize",()=>{for(let t of e.querySelectorAll('.nc-ui-fx[data-nc-max="over"]'))t instanceof HTMLElement&&Aa(t)}))}var Xn=new WeakMap;function Mi(e,t){let a=gc(e.ownerDocument);return a.dataset.ncFxLevel=t,a}function Si(e,t){let a=[...e.querySelectorAll("[data-nc-fx-level]")];if(!a.length)return;for(let r of a)Se(r,t.meterHelp);let o=Xn.get(e);o?o.set(t.meter):Xn.set(e,xc(a,t.meter))}var Kn=new WeakMap;function Ci(e,t,a){let o=e.querySelector(":scope > .nc-comp-gauge");if(!o)return;let r=()=>{let s=a?a(e):null;return s?.type==="fx"?s:t},i={source:t.meter??null,threshold:()=>r().gauge?.threshold?.()??null,on:()=>r().on!==!1},l=Kn.get(e);l?l.set(i):Kn.set(e,Sc(o,i))}function Ti(e,t){(t.meter||Xn.has(e))&&Si(e,t),Kn.has(e)&&Ci(e,t,null);let a=e.querySelector(".nc-ui-fx-name");a&&(a.textContent=t.title);let o=e.querySelector("[data-nc-fx-switch]");o&&o.setAttribute("aria-checked",t.on?"true":"false"),t.on===!1?e.dataset.ncDim="true":delete e.dataset.ncDim;let r=typeof t.onFold=="function"&&t.folded===!0;r?e.dataset.ncFolded="true":delete e.dataset.ncFolded,t.foldSlim===!0?e.dataset.ncFoldSlim="":delete e.dataset.ncFoldSlim;let i=e.querySelector("[data-nc-fx-hide]");i instanceof HTMLElement&&(Ei(i,r,t.title),Se(i,t.foldHelp)),Ea(e,t);let l=e.querySelector(":scope > .nc-ui-fx-hd > [data-nc-fx-remove]");if(l instanceof HTMLElement){let d=t.removeLabel??`Remove ${t.title}`;l.hidden=r,l.setAttribute("aria-label",d),l.title=d}let s=e.querySelector(":scope > [data-nc-fx-fold]");if(s instanceof HTMLElement){let d=t.on===void 0?"":t.on?"On":"Off";s.hidden=!r,s.setAttribute("aria-label",`Expand ${t.title}${d?`, ${d.toLowerCase()}`:""}`),s.dataset.on=t.on===!0?"true":"false";let u=s.querySelector("[data-nc-fx-fold-state]");u&&(u.textContent=d,u.hidden=d==="");let c=s.querySelector("[data-nc-fx-fold-name]");c&&(c.textContent=t.title),Se(s,t.foldHelp)}}function Se(e,t){t?e.setAttribute("data-nc-help",t):e.removeAttribute("data-nc-help")}function Ze(e){return e.replace(/["\\]/g,"\\$&")}function Ld(e,t){for(let a of e.querySelectorAll("canvas")){if(!(a instanceof HTMLCanvasElement))continue;let o=t.find(r=>r.type==="canvas"&&r.id===a.dataset.ncId);o?.type==="canvas"&&Pr(a,o)}for(let a of e.querySelectorAll(".nc-eq"))a instanceof HTMLElement&&tt(a);for(let a of e.querySelectorAll('.nc-ui-fx[data-nc-max="over"]'))a instanceof HTMLElement&&Aa(a);Hc(e)}var Fd=1e3,Dd=e=>e===!0?"log":typeof e=="string"?e:"linear";function qd(e,t={}){let a=t.doc??globalThis.document;if(e.log===!0&&!(e.min>0&&e.max>e.min))throw new RangeError(`log slider ${e.id} needs 0 < min < max`);let o=e.taper??Dd(e.log),r=kt(o,e.min,e.max),i=a.createElement("div");i.className="nc-field",i.dataset.ncRow="",i.dataset.ncSlider="",i.dataset.ncId=e.id;let l=a.createElement("label");l.className="nc-label",l.setAttribute("for",e.id),l.textContent=e.label;let s=a.createElement("input");s.type="range",s.className="nc-range",s.id=e.id,s.dataset.ncId=e.id,s.min=String(r?0:e.min),s.max=String(r?Fd:e.max),s.step=r?"1":String(e.step??"any");let d=a.createElement("span");d.className="nc-readout",d.dataset.ncReadout="";let u=a.createElement("i");u.className="nc-token-probe",u.dataset.ncProbe="",i.append(l,s,d,u);let c=e.value,p=()=>{let h=e.format(c);d.textContent=h,s.setAttribute("aria-valuetext",h)},m=h=>{c=h,a.activeElement!==s&&(s.value=String(r?bt(o,e.min,e.max,c):c)),p()};return s.addEventListener("input",()=>{c=r?It(o,e.min,e.max,s.value,e.step):Number(s.value),p(),e.onInput(c)}),r&&s.addEventListener("keydown",h=>{let x=pa(o,e.min,e.max,c,h.key,h.shiftKey,e.step);x===null||s.disabled||(h.preventDefault(),s.value=String(bt(o,e.min,e.max,x)),c=x,p(),e.onInput(c))}),s.disabled=e.disabled===!0,m(e.value),{el:i,set:m,setDisabled(h){s.disabled=h===!0}}}var xt="data-nc-help";function Nd(e,t,a,o=0,r=6,i=8){let l=e.top-r-t.height,s=l>=o+i?"above":"below",d=s==="above"?l:e.bottom+r,u=Math.max(i,Math.min(e.left,a-i-t.width));return{top:Math.round(d),left:Math.round(u),side:s}}var $n=new WeakMap;function zd(e){let t=parseFloat(e.defaultView?.getComputedStyle(e.documentElement).getPropertyValue("--nc-host-top")??"");return Number.isFinite(t)?t:0}function Bd({document:e=globalThis.document,delay:t=1e3}={}){if(!e)return{uninstall(){},hide(){}};let a=$n.get(e);if(a)return a;let o=e.defaultView,r=null,i=null,l,s=!1,d,u=null,c=!1,p=0,m=()=>{clearTimeout(l),c&&!s&&(p=Date.now()+1500),c=!1,r&&(r.hidden=!0,delete r.dataset.pinned)},h=()=>{m(),clearTimeout(d),i=null,u=null,s=!1},x=(v,A)=>{clearTimeout(l),u=A;let E=Date.now()<p?Math.min(t,300):t;l=setTimeout(()=>{i===v&&v.isConnected&&!s&&b(v)&&(c=!0)},E)},y=v=>({x:Number(v.clientX)||0,y:Number(v.clientY)||0}),f=(v,A,E)=>!v||Math.hypot(v.x-A.x,v.y-A.y)>E,b=(v,A)=>{let E=A??v.getAttribute(xt);if(!E)return!1;r||(r=e.createElement("div"),r.className="nc-ui-help",r.setAttribute("role","tooltip"),r.dataset.testid="nc-help",r.style.position="fixed",r.style.pointerEvents="none",r.style.zIndex="6",e.body.appendChild(r)),r.textContent=E,r.hidden=!1,r.style.visibility="hidden",r.style.top="0px",r.style.left="0px";let z=v.getBoundingClientRect(),k=Nd(z,{width:r.offsetWidth,height:r.offsetHeight},o.innerWidth,zd(e));return r.style.top=`${k.top}px`,r.style.left=`${k.left}px`,r.dataset.side=k.side,r.style.visibility="",!0},$=v=>{if(s||v.pointerType==="touch")return;let A=v.target&&v.target.closest?v.target.closest(`[${xt}]`):null;A!==i&&(h(),!(!A||v.buttons)&&(i=A,x(A,y(v))))},g=v=>{if(s||v.pointerType==="touch"||!i)return;if(v.buttons){m(),u=null;return}let A=y(v);c?f(u,A,8)&&(m(),x(i,A)):f(u,A,4)&&x(i,A)},R=v=>{!s&&!v.relatedTarget&&h()},M=v=>{(s||v.key==="Escape")&&h()};e.addEventListener("pointerover",$),e.addEventListener("pointermove",g,{passive:!0}),e.addEventListener("pointerout",R),e.addEventListener("pointerdown",h,!0),e.addEventListener("keydown",M),o.addEventListener("scroll",h,!0),o.addEventListener("blur",h);let C={hide:h,pin(v,A,{ms:E=0}={}){return h(),!v||!v.isConnected||!b(v,A)?!1:(s=!0,r.dataset.pinned="",E>0&&(d=setTimeout(h,E)),!0)},uninstall(){h(),e.removeEventListener("pointerover",$),e.removeEventListener("pointermove",g),e.removeEventListener("pointerout",R),e.removeEventListener("pointerdown",h,!0),e.removeEventListener("keydown",M),o.removeEventListener("scroll",h,!0),o.removeEventListener("blur",h),r?.remove(),r=null,$n.delete(e)}};return $n.set(e,C),C}var Pd="(max-width: 768px)",Rd='<svg viewBox="0 0 16 16" aria-hidden="true" focusable="false"><path d="M2 3.25h12v1.5H2zM2 7.25h12v1.5H2zM2 11.25h12v1.5H2z"/></svg>',Id='button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',Hd=0;function Od({panel:e,button:t,label:a="Menu",media:o=Pd}){let r=e.ownerDocument,i=r.defaultView??globalThis;e.classList.add("nc-page-menu"),e.id||(e.id=`nc-page-menu-${++Hd}`);let l=t??r.createElement("button");t||(l.type="button",l.innerHTML=Rd),l.classList.add("nc-page-menu-btn"),l.setAttribute("aria-label",a),l.setAttribute("aria-expanded","false"),l.setAttribute("aria-controls",e.id);let s=()=>e.hasAttribute("data-nc-open");function d(){s()||(e.setAttribute("data-nc-open",""),l.setAttribute("aria-expanded","true"),r.addEventListener("keydown",c,!0),r.addEventListener("pointerdown",p,!0),[...e.querySelectorAll(Id)].find(f=>!f.hidden&&f.getClientRects?.().length!==0)?.focus?.({preventScroll:!0}))}function u({focus:f}={}){if(!s())return;let b=e.contains(r.activeElement);e.removeAttribute("data-nc-open"),l.setAttribute("aria-expanded","false"),r.removeEventListener("keydown",c,!0),r.removeEventListener("pointerdown",p,!0),(f??b)&&l.focus?.({preventScroll:!0})}function c(f){f.key==="Escape"&&(f.preventDefault(),f.stopPropagation(),u({focus:!0}))}function p(f){let b=f.target;b instanceof i.Node&&(e.contains(b)||l.contains(b))||u({focus:!1})}let m=()=>s()?u({focus:!0}):d(),h=f=>{let b=f.target,$=b instanceof i.Element?b.closest("button"):null;!$||!e.contains($)||$.closest("[data-nc-menu-stay]")||u({focus:!0})};l.addEventListener("click",m),e.addEventListener("click",h);let x=i.matchMedia?.(o),y=()=>{x?.matches||u({focus:!1})};return x?.addEventListener?.("change",y),{button:l,panel:e,open:d,close:u,isOpen:s,destroy(){u({focus:!1}),l.removeEventListener("click",m),e.removeEventListener("click",h),x?.removeEventListener?.("change",y)}}}var Qt="netcomposer.rhythm.hidden.v1",Me=new WeakMap;function zt(){try{return globalThis.localStorage??null}catch{return null}}function Li(e,t=Qt){try{let a=JSON.parse(e?.getItem(t)??"[]");return new Set(Array.isArray(a)?a.filter(o=>typeof o=="string"):[])}catch{return new Set}}function Qn(e,t,a,o=Qt){let r=Li(e,o);a?r.add(t):r.delete(t);try{e?.setItem(o,JSON.stringify([...r]))}catch{}}function jd(e,t=Qt){let a=zt();if(!(!a||a.getItem(`${t}:seeded`))){for(let o of e)Qn(a,o,!0,t);a.setItem(`${t}:seeded`,"1")}}function Ma(e){let t=[...e.controls??[],...(e.sections??[]).flatMap(r=>r.controls)],a=[],o=r=>{if(a.push(r),r.type==="group")for(let i of r.controls)o(i);r.type==="fx"&&a.push(...r.controls,...r.more??[]),r.type==="strip"&&(a.push(...(r.sends??[]).map(i=>({...i,type:"knob",compact:!0}))),r.pan&&a.push($a(r)),r.trim&&a.push(ka(r)))};for(let r of t)o(r);return a}function Fi(e,t){if(!(!e||!t))return Ma(e).find(a=>a.id===t)}function _d(e){return`${`${e.layout??""}:${(e.sections??[]).map(t=>`${t.id}${t.panel?":panel":""}${t.area?`@${t.area}`:""}`).join(",")}`}#${Ma(e).map(t=>t.type==="stepGrid"?`stepGrid:${t.id}:${t.rows.map(a=>`${a.id}/${a.steps.length}`).join(",")}${t.onMute?":m":""}${t.onSolo?":s":""}`:t.type==="moves"?`moves:${t.id}:${t.groups.map(a=>`${a.id}=${a.moves.map(o=>o.id).join("+")}`).join(",")}`:t.type==="padGrid"?`padGrid:${t.id}:${t.pads.length}:${t.columns??2}`:t.type==="slotRow"?`slotRow:${t.id}:${t.slots.length}${t.onSparkle?":spark":""}`:t.type==="button"?`button:${t.id}${t.onSparkle?":spark":""}`:t.type==="select"?`select:${t.id}:${t.options.map(a=>`${a.group?`${a.group}/`:""}${a.value}${a.disabled?"!":""}`).join(",")}`:t.type==="strip"?`strip:${t.id}:${t.channels??1}:${t.master?"master":""}:${t.onMute?"m":""}${t.onSolo?"s":""}${t.onRemove?"x":""}${t.onHacks?"h":""}${t.onFold?"f":""}${t.pan?`p=${t.pan.id}`:""}${t.trim?`t=${t.trim.id}`:""}:${(t.sends??[]).map(a=>a.id).join(",")}:${(t.ticks??[]).map(a=>`${a.label}@${a.value}`).join(",")}`:t.type==="group"?`group:${t.id}:${t.controls.map(a=>a.id).join(",")}`:t.type==="fx"?`fx:${t.id}:${t.depth}:${t.on===void 0?"":"sw"}${t.onFold?":fold":""}${t.onRemove?":x":""}:${t.controls.map(a=>a.id).join(",")}/${(t.more??[]).map(a=>a.id).join(",")}`:`${t.type}:${t.id}`).join("|")}`}function Ud(e,t){if(!t.title)return;if(!t.panel){let i=document.createElement("h3");i.className="nc-ui-fx-name",i.textContent=t.title,e.append(i);return}let a=document.createElement("div");a.className="nc-panel-hd";let o=document.createElement("h3");o.className="nc-panel-title",o.textContent=t.title;let r=document.createElement("span");r.className="nc-panel-subject",r.dataset.ncPanelSubject="",a.append(o,r),e.append(a),Di(e,t)}function Di(e,t){if(!t.panel)return;let a=[...e.children].find(i=>i.classList.contains("nc-panel-hd")),o=a?.querySelector(".nc-panel-title"),r=a?.querySelector(".nc-panel-subject");o&&(o.textContent=t.title??""),r&&(r.textContent=t.subject??""),t.lane?e.dataset.ncLane=String(t.lane):delete e.dataset.ncLane}function Vd(e){let t=e.closest?.(".nc-module");if(!(t instanceof HTMLElement))return;let a=Me.get(t),o=e.getAttribute?.("data-nc-id")??e.closest?.("[data-nc-id]")?.getAttribute("data-nc-id");return Fi(a,o)}function Gd(e,t,a){let o=t.sections??[{id:"main",controls:t.controls??[]}],r=_d(t);if(e.dataset.ncSignature===r){for(let i of o){let l=e.querySelector(`[data-nc-section="${hr(i.id)}"]`);l&&Di(l,i);for(let s of i.controls){let d=e.querySelector(`[data-nc-id="${hr(s.id)}"]`);d instanceof Element&&we(d,s)}l instanceof HTMLElement&&Zn(l,i,a)}return}e.dataset.ncSignature=r,e.replaceChildren(),t.layout==="console"?e.dataset.ncLayout="console":delete e.dataset.ncLayout;for(let i of o){let l=document.createElement("div");l.className="nc-section",l.dataset.ncSection=i.id,i.inset&&(l.dataset.ncInset="true"),i.area&&(l.dataset.ncArea=i.area),i.label&&(l.setAttribute("role","group"),l.setAttribute("aria-label",i.label)),i.panel&&(l.dataset.ncPanel="true",l.setAttribute("role","region"),i.title&&l.setAttribute("aria-label",i.title)),Ud(l,i);let s=i.panel?document.createElement("div"):l;i.panel&&(s.className="nc-panel-body",l.append(s));for(let d of i.controls)s.append(Oe(d,Vd));e.append(l),Zn(l,i,a)}}function qi(e,t,a){let o=t>0?Math.max(1,Math.ceil(e/t)):1,r=Number.isFinite(a)?Math.trunc(a):0;return{pages:o,page:Math.min(o-1,Math.max(0,r))}}var Yd="(max-width: 768px)",Ni=new WeakMap;function pr(e){let t=document.createElement("button");t.type="button",t.className="nc-fx-page-btn",t.dataset.ncFxPage=e;let a=e==="prev"?"Previous effects page":"Next effects page";t.setAttribute("aria-label",a),t.title=e==="prev"?"Previous page":"Next page";let o=document.createElement("span");return o.className="nc-fx-page-icon",o.setAttribute("aria-hidden","true"),t.append(o),t}function Wd(e,t){let a=[...e.children].find(u=>u.classList.contains("nc-fx-pager"));if(a)return a;let o=document.createElement("div");o.className="nc-fx-pager",o.dataset.ncFxPager="",o.setAttribute("role","group"),o.setAttribute("aria-label","Effects pages");let r=pr("prev"),i=pr("next"),l=document.createElement("span");l.className="nc-fx-page-count",l.dataset.ncFxPageCount="",l.setAttribute("aria-hidden","true");let s=document.createElement("span");s.className="nc-ui-toast-live",s.dataset.ncFxPageLive="",s.setAttribute("aria-live","polite"),o.append(r,l,i,s);let d=(u,c)=>{let p=Ni.get(e);if(!p||c.getAttribute("aria-disabled")==="true")return;let m=e.querySelectorAll(":scope > .nc-ui-fx").length,{page:h}=qi(m,p.pageSize,(t.pages.get(p.id)??0)+u);t.pages.set(p.id,h),p.onPage?.(h),Zn(e,{...p,page:h},t),c.getAttribute("aria-disabled")==="true"&&e.ownerDocument.activeElement===c&&(c===r?i:r).focus(),t.redraw()};return r.addEventListener("click",()=>d(-1,r)),i.addEventListener("click",()=>d(1,i)),e.prepend(o),o}function Zn(e,t,a){Ni.set(e,t);let o=[...e.querySelectorAll(":scope > .nc-ui-fx")],r=t.pageSize??0,{pages:i,page:l}=qi(o.length,r,t.page??a.pages.get(t.id)??0);if(r>0&&a.pages.set(t.id,l),i<=1){for(let f of[...e.children])f.classList.contains("nc-fx-pager")&&f.remove();delete e.dataset.ncPaged;for(let f of o)delete f.dataset.ncOffPage;return}e.dataset.ncPaged="";let s=e.ownerDocument.defaultView?.matchMedia?.(Yd).matches===!0,d=e.closest(".nc-module");o.forEach((f,b)=>{let $=Math.floor(b/r)!==l;if($?f.dataset.ncOffPage="":delete f.dataset.ncOffPage,$&&!s){let g=d instanceof HTMLElement?Me.get(d):void 0;Md(f,Fi(g,f.dataset.ncId))}});let u=Wd(e,a),c=u.querySelector('[data-nc-fx-page="prev"]'),p=u.querySelector('[data-nc-fx-page="next"]');c.setAttribute("aria-disabled",l===0?"true":"false"),p.setAttribute("aria-disabled",l===i-1?"true":"false");let m=u.querySelector("[data-nc-fx-page-count]"),h=`${l+1} / ${i}`;m.textContent!==h&&(m.textContent=h);let x=u.querySelector("[data-nc-fx-page-live]"),y=`Effects page ${l+1} of ${i}`;x.textContent!==y&&(x.textContent=y)}function hr(e){return e.replace(/["\\]/g,"\\$&")}function Xd(e,t=Qt){Dr();let a=document.createElement("section");a.className="nc nc-module",a.dataset.ncModule=e.id,a.dataset.ncOpen="true",a.dataset.ncPlace="adjacent",a.dataset.ncShade="1",e.lead&&(a.dataset.ncLead=""),e.compact&&(a.dataset.ncCompact="");let o=Li(zt(),t).has(e.id),r=document.createElement("header");r.className="nc-module-hd",r.dataset.ncRow="";let i=document.createElement("h2");i.className="nc-title",i.id=`${e.id}-title`;let l=document.createElement("span");l.className="nc-module-end";let s=document.createElement("button");s.type="button",s.className="nc-hide",s.dataset.ncHide="";let d=document.createElement("span");d.className="nc-index",d.dataset.ncIndex="";let u=da({labelledBy:i.id,onChange:$=>(Me.get(a)??e).onToggle?.($)});u.el.dataset.ncModuleSwitch="",l.append(u.el,s,d);let c=document.createElement("span");c.className="nc-snap-msg",c.dataset.ncStatus="",r.append(i,c,l);let p=document.createElement("div");p.className="nc-module-body",p.id=`${e.id}-body`;let m=document.createElement("button");m.type="button",m.className="nc-slim";let h=document.createElement("span");h.className="nc-slim-lines",m.append(h);let x=document.createElement("i");x.className="nc-token-probe",x.dataset.ncProbe="",a.append(x,r,p,m),a.setAttribute("aria-labelledby",i.id);let y=$=>{let g=Me.get(a)??e;a.dataset.ncOpen=$?"false":"true",p.hidden=$,m.hidden=!$,s.textContent=$?"+":"−",s.setAttribute("aria-expanded",$?"false":"true"),s.setAttribute("aria-controls",p.id),s.setAttribute("aria-label",`${$?"Show":"Hide"} ${g.title}`),s.title=$?"Show":"Hide",$?a.dataset.ncSlim="":delete a.dataset.ncSlim};s.addEventListener("click",()=>{let $=a.dataset.ncOpen==="true";Qn(zt(),(Me.get(a)??e).id,$,t),y($),Jn(a.parentElement)}),m.addEventListener("click",()=>{Qn(zt(),(Me.get(a)??e).id,!1,t),y(!1),Jn(a.parentElement)});let f={pages:new Map,redraw:()=>b.redraw()},b={el:a,update($){Me.set(a,$),$.compact?a.dataset.ncCompact="":delete a.dataset.ncCompact,i.textContent=$.title,c.textContent=$.status??"",$.status!==void 0?c.setAttribute("aria-live","polite"):c.removeAttribute("aria-live"),h.textContent=$.summary??$.title,u.el.hidden=$.on===void 0,u.set($.on===!0),$.on===!1?p.dataset.ncDim="true":delete p.dataset.ncDim,m.setAttribute("aria-label",`Show ${$.title}`),Gd(p,$,f),y(p.hidden),b.redraw()},redraw(){let $=Me.get(a);$&&Ld(a,Ma($))}};return Me.set(a,e),y(o),b.update(e),typeof ResizeObserver<"u"&&new ResizeObserver(()=>b.redraw()).observe(a),Mr(()=>b.redraw(),a.ownerDocument),b}function Kd(e,t,a="adjacent"){Dr(e.ownerDocument),e.classList.add("nc-stack"),e.dataset.ncLayout=a==="stack"?"stack":"adjacent",e.replaceChildren();let o=a==="stack"?"stack":"adjacent";t.forEach((r,i)=>{let l=i%4+1;r.el.dataset.ncShade=String(l),r.el.dataset.ncPlace=o;let s=r.el.querySelector("[data-nc-index]");s&&(s.textContent=String(l).padStart(2,"0")),e.append(r.el),r.redraw()}),Jn(e)}function Jn(e){if(!(e instanceof HTMLElement))return;if(e.dataset.ncLayout!=="adjacent"){e.style.removeProperty("--astrid-cols"),delete e.dataset.ncStackLast;return}let t=[...e.children].filter(i=>i instanceof HTMLElement&&i.classList.contains("nc-module")),a=t.some(i=>i.hasAttribute("data-nc-lead")),o=t.map(i=>i.hasAttribute("data-nc-slim")?n("module-slim-column"):a?i.hasAttribute("data-nc-lead")?"minmax(0, var(--astrid-lead-fr, 30fr))":"minmax(0, var(--astrid-rest-fr, 23.333fr))":"minmax(0, 1fr)");e.style.setProperty("--astrid-cols",o.join(" "));let r=t.filter(i=>!i.hasAttribute("data-nc-slim"));a&&t.length===4&&r.length===4?e.dataset.ncStackLast="true":delete e.dataset.ncStackLast}const Qd={"page:hold":"Freeze what ARIA sends: the Ground table, Energy and your phone's motion stay where they are until you release Hold.","page:save":"Download ARIA's settings (station, Smoothing) as a file.","page:load":"Load an ARIA file.",station:"The seismometer ARIA listens to, live from EarthScope. Its ground motion becomes the Ground table and Energy.",custom:"Any station EarthScope streams, as NET STA LOC CHA (for example IU ANMO 00 BHZ).",status:"Live: data is arriving. Quiet: connected, nothing for two minutes. Offline: reconnecting; the 2010 recording plays meanwhile.",wave:"The last ten minutes at this station. The line is where ARIA is playing; the shaded slice is the table.",table:"One cycle of ground motion, mirrored so it loops. ASTRID plays it as its Ground table.",energy:"How much the ground moves against this station's last 30 minutes: its normal reads 0.5. ASTRID can use it as Ground Energy.",smoothing:"How slowly Energy follows the ground, in seconds.","motion:allow-motion":"Your phone asks once. Motion stays on this phone: ARIA turns it into signals for the Studio's instruments.","motion:via":"This device: the sensors of the device ARIA runs on. A phone with this Studio: pair a phone and its motion comes here.","remote:end":"End the pairing on both sides. The phone stops sending and the instruments hold their last value.","motion:status":"Live: motion is arriving. Paused: the screen locked or the page was hidden. Blocked: the phone said no.","motion:tilt-x":"Tip the phone left or right. Centre is 0; full tilt is −1 or +1. Instruments see it as Phone Tilt X.","motion:tilt-y":"Tip the top of the phone away from you or toward you. Centre is 0. Instruments see it as Phone Tilt Y.","motion:shake":"Jumps on a shake, then falls away. Each shake is also an event, e.g. a new phrase in the Generator.","motion:heading":"Which way the phone points, 0–360°. It changes slowly. Instruments see it as Phone Heading.","motion:smooth":"How gently the signals follow your hand. 0% is instant and jittery; 100% glides.","motion:centre":"Hold the phone the way you'll play it and keep it still for two seconds. That angle becomes 0.","motion:invert":"Flip the direction, so tipping the other way raises the value.","motion:off":"Stop reading motion. Instruments hold their last value."},Sa=e=>Qd[e]??"";function Zd(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var kn={exports:{}},mr;function Jd(){return mr||(mr=1,(function(e,t){var a=(function(){var o=function(M,C){var v=236,A=17,E=M,z=i[C],k=null,w=0,P=null,B=[],I={},V=function(F,D){w=E*4+17,k=(function(S){for(var q=new Array(S),N=0;N<S;N+=1){q[N]=new Array(S);for(var H=0;H<S;H+=1)q[N][H]=null}return q})(w),Y(0,0),Y(w-7,0),Y(0,w-7),Q(),ee(),ce(F,D),E>=7&&he(F),P==null&&(P=Mt(E,z,B)),de(P,D)},Y=function(F,D){for(var S=-1;S<=7;S+=1)if(!(F+S<=-1||w<=F+S))for(var q=-1;q<=7;q+=1)D+q<=-1||w<=D+q||(0<=S&&S<=6&&(q==0||q==6)||0<=q&&q<=6&&(S==0||S==6)||2<=S&&S<=4&&2<=q&&q<=4?k[F+S][D+q]=!0:k[F+S][D+q]=!1)},K=function(){for(var F=0,D=0,S=0;S<8;S+=1){V(!0,S);var q=s.getLostPoint(I);(S==0||F>q)&&(F=q,D=S)}return D},ee=function(){for(var F=8;F<w-8;F+=1)k[F][6]==null&&(k[F][6]=F%2==0);for(var D=8;D<w-8;D+=1)k[6][D]==null&&(k[6][D]=D%2==0)},Q=function(){for(var F=s.getPatternPosition(E),D=0;D<F.length;D+=1)for(var S=0;S<F.length;S+=1){var q=F[D],N=F[S];if(k[q][N]==null)for(var H=-2;H<=2;H+=1)for(var _=-2;_<=2;_+=1)H==-2||H==2||_==-2||_==2||H==0&&_==0?k[q+H][N+_]=!0:k[q+H][N+_]=!1}},he=function(F){for(var D=s.getBCHTypeNumber(E),S=0;S<18;S+=1){var q=!F&&(D>>S&1)==1;k[Math.floor(S/3)][S%3+w-8-3]=q}for(var S=0;S<18;S+=1){var q=!F&&(D>>S&1)==1;k[S%3+w-8-3][Math.floor(S/3)]=q}},ce=function(F,D){for(var S=z<<3|D,q=s.getBCHTypeInfo(S),N=0;N<15;N+=1){var H=!F&&(q>>N&1)==1;N<6?k[N][8]=H:N<8?k[N+1][8]=H:k[w-15+N][8]=H}for(var N=0;N<15;N+=1){var H=!F&&(q>>N&1)==1;N<8?k[8][w-N-1]=H:N<9?k[8][15-N-1+1]=H:k[8][15-N-1]=H}k[w-8][8]=!F},de=function(F,D){for(var S=-1,q=w-1,N=7,H=0,_=s.getMaskFunction(D),j=w-1;j>0;j-=2)for(j==6&&(j-=1);;){for(var J=0;J<2;J+=1)if(k[q][j-J]==null){var ne=!1;H<F.length&&(ne=(F[H]>>>N&1)==1);var U=_(q,j-J);U&&(ne=!ne),k[q][j-J]=ne,N-=1,N==-1&&(H+=1,N=7)}if(q+=S,q<0||w<=q){q-=S,S=-S;break}}},xe=function(F,D){for(var S=0,q=0,N=0,H=new Array(D.length),_=new Array(D.length),j=0;j<D.length;j+=1){var J=D[j].dataCount,ne=D[j].totalCount-J;q=Math.max(q,J),N=Math.max(N,ne),H[j]=new Array(J);for(var U=0;U<H[j].length;U+=1)H[j][U]=255&F.getBuffer()[U+S];S+=J;var re=s.getErrorCorrectPolynomial(ne),ie=u(H[j],re.getLength()-1),Ve=ie.mod(re);_[j]=new Array(re.getLength()-1);for(var U=0;U<_[j].length;U+=1){var it=U+Ve.getLength()-_[j].length;_[j][U]=it>=0?Ve.getAt(it):0}}for(var lt=0,U=0;U<D.length;U+=1)lt+=D[U].totalCount;for(var Ge=new Array(lt),Be=0,U=0;U<q;U+=1)for(var j=0;j<D.length;j+=1)U<H[j].length&&(Ge[Be]=H[j][U],Be+=1);for(var U=0;U<N;U+=1)for(var j=0;j<D.length;j+=1)U<_[j].length&&(Ge[Be]=_[j][U],Be+=1);return Ge},Mt=function(F,D,S){for(var q=c.getRSBlocks(F,D),N=p(),H=0;H<S.length;H+=1){var _=S[H];N.put(_.getMode(),4),N.put(_.getLength(),s.getLengthInBits(_.getMode(),F)),_.write(N)}for(var j=0,H=0;H<q.length;H+=1)j+=q[H].dataCount;if(N.getLengthInBits()>j*8)throw"code length overflow. ("+N.getLengthInBits()+">"+j*8+")";for(N.getLengthInBits()+4<=j*8&&N.put(0,4);N.getLengthInBits()%8!=0;)N.putBit(!1);for(;!(N.getLengthInBits()>=j*8||(N.put(v,8),N.getLengthInBits()>=j*8));)N.put(A,8);return xe(N,q)};I.addData=function(F,D){D=D||"Byte";var S=null;switch(D){case"Numeric":S=m(F);break;case"Alphanumeric":S=h(F);break;case"Byte":S=x(F);break;case"Kanji":S=y(F);break;default:throw"mode:"+D}B.push(S),P=null},I.isDark=function(F,D){if(F<0||w<=F||D<0||w<=D)throw F+","+D;return k[F][D]},I.getModuleCount=function(){return w},I.make=function(){if(E<1){for(var F=1;F<40;F++){for(var D=c.getRSBlocks(F,z),S=p(),q=0;q<B.length;q++){var N=B[q];S.put(N.getMode(),4),S.put(N.getLength(),s.getLengthInBits(N.getMode(),F)),N.write(S)}for(var H=0,q=0;q<D.length;q++)H+=D[q].dataCount;if(S.getLengthInBits()<=H*8)break}E=F}V(!1,K())},I.createTableTag=function(F,D){F=F||2,D=typeof D>"u"?F*4:D;var S="";S+='<table style="',S+=" border-width: 0px; border-style: none;",S+=" border-collapse: collapse;",S+=" padding: 0px; margin: "+D+"px;",S+='">',S+="<tbody>";for(var q=0;q<I.getModuleCount();q+=1){S+="<tr>";for(var N=0;N<I.getModuleCount();N+=1)S+='<td style="',S+=" border-width: 0px; border-style: none;",S+=" border-collapse: collapse;",S+=" padding: 0px; margin: 0px;",S+=" width: "+F+"px;",S+=" height: "+F+"px;",S+=" background-color: ",S+=I.isDark(q,N)?"#000000":"#ffffff",S+=";",S+='"/>';S+="</tr>"}return S+="</tbody>",S+="</table>",S},I.createSvgTag=function(F,D,S,q){var N={};typeof arguments[0]=="object"&&(N=arguments[0],F=N.cellSize,D=N.margin,S=N.alt,q=N.title),F=F||2,D=typeof D>"u"?F*4:D,S=typeof S=="string"?{text:S}:S||{},S.text=S.text||null,S.id=S.text?S.id||"qrcode-description":null,q=typeof q=="string"?{text:q}:q||{},q.text=q.text||null,q.id=q.text?q.id||"qrcode-title":null;var H=I.getModuleCount()*F+D*2,_,j,J,ne,U="",re;for(re="l"+F+",0 0,"+F+" -"+F+",0 0,-"+F+"z ",U+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',U+=N.scalable?"":' width="'+H+'px" height="'+H+'px"',U+=' viewBox="0 0 '+H+" "+H+'" ',U+=' preserveAspectRatio="xMinYMin meet"',U+=q.text||S.text?' role="img" aria-labelledby="'+Ae([q.id,S.id].join(" ").trim())+'"':"",U+=">",U+=q.text?'<title id="'+Ae(q.id)+'">'+Ae(q.text)+"</title>":"",U+=S.text?'<description id="'+Ae(S.id)+'">'+Ae(S.text)+"</description>":"",U+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',U+='<path d="',J=0;J<I.getModuleCount();J+=1)for(ne=J*F+D,_=0;_<I.getModuleCount();_+=1)I.isDark(J,_)&&(j=_*F+D,U+="M"+j+","+ne+re);return U+='" stroke="transparent" fill="black"/>',U+="</svg>",U},I.createDataURL=function(F,D){F=F||2,D=typeof D>"u"?F*4:D;var S=I.getModuleCount()*F+D*2,q=D,N=S-D;return R(S,S,function(H,_){if(q<=H&&H<N&&q<=_&&_<N){var j=Math.floor((H-q)/F),J=Math.floor((_-q)/F);return I.isDark(J,j)?0:1}else return 1})},I.createImgTag=function(F,D,S){F=F||2,D=typeof D>"u"?F*4:D;var q=I.getModuleCount()*F+D*2,N="";return N+="<img",N+=' src="',N+=I.createDataURL(F,D),N+='"',N+=' width="',N+=q,N+='"',N+=' height="',N+=q,N+='"',S&&(N+=' alt="',N+=Ae(S),N+='"'),N+="/>",N};var Ae=function(F){for(var D="",S=0;S<F.length;S+=1){var q=F.charAt(S);switch(q){case"<":D+="&lt;";break;case">":D+="&gt;";break;case"&":D+="&amp;";break;case'"':D+="&quot;";break;default:D+=q;break}}return D},rt=function(F){var D=1;F=typeof F>"u"?D*2:F;var S=I.getModuleCount()*D+F*2,q=F,N=S-F,H,_,j,J,ne,U={"██":"█","█ ":"▀"," █":"▄","  ":" "},re={"██":"▀","█ ":"▀"," █":" ","  ":" "},ie="";for(H=0;H<S;H+=2){for(j=Math.floor((H-q)/D),J=Math.floor((H+1-q)/D),_=0;_<S;_+=1)ne="█",q<=_&&_<N&&q<=H&&H<N&&I.isDark(j,Math.floor((_-q)/D))&&(ne=" "),q<=_&&_<N&&q<=H+1&&H+1<N&&I.isDark(J,Math.floor((_-q)/D))?ne+=" ":ne+="█",ie+=F<1&&H+1>=N?re[ne]:U[ne];ie+=`
`}return S%2&&F>0?ie.substring(0,ie.length-S-1)+Array(S+1).join("▀"):ie.substring(0,ie.length-1)};return I.createASCII=function(F,D){if(F=F||1,F<2)return rt(D);F-=1,D=typeof D>"u"?F*2:D;var S=I.getModuleCount()*F+D*2,q=D,N=S-D,H,_,j,J,ne=Array(F+1).join("██"),U=Array(F+1).join("  "),re="",ie="";for(H=0;H<S;H+=1){for(j=Math.floor((H-q)/F),ie="",_=0;_<S;_+=1)J=1,q<=_&&_<N&&q<=H&&H<N&&I.isDark(j,Math.floor((_-q)/F))&&(J=0),ie+=J?ne:U;for(j=0;j<F;j+=1)re+=ie+`
`}return re.substring(0,re.length-1)},I.renderTo2dContext=function(F,D){D=D||2;for(var S=I.getModuleCount(),q=0;q<S;q++)for(var N=0;N<S;N++)F.fillStyle=I.isDark(q,N)?"black":"white",F.fillRect(q*D,N*D,D,D)},I};o.stringToBytesFuncs={default:function(M){for(var C=[],v=0;v<M.length;v+=1){var A=M.charCodeAt(v);C.push(A&255)}return C}},o.stringToBytes=o.stringToBytesFuncs.default,o.createStringToBytes=function(M,C){var v=(function(){for(var E=$(M),z=function(){var ee=E.read();if(ee==-1)throw"eof";return ee},k=0,w={};;){var P=E.read();if(P==-1)break;var B=z(),I=z(),V=z(),Y=String.fromCharCode(P<<8|B),K=I<<8|V;w[Y]=K,k+=1}if(k!=C)throw k+" != "+C;return w})(),A=63;return function(E){for(var z=[],k=0;k<E.length;k+=1){var w=E.charCodeAt(k);if(w<128)z.push(w);else{var P=v[E.charAt(k)];typeof P=="number"?(P&255)==P?z.push(P):(z.push(P>>>8),z.push(P&255)):z.push(A)}}return z}};var r={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},i={L:1,M:0,Q:3,H:2},l={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7},s=(function(){var M=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],C=1335,v=7973,A=21522,E={},z=function(k){for(var w=0;k!=0;)w+=1,k>>>=1;return w};return E.getBCHTypeInfo=function(k){for(var w=k<<10;z(w)-z(C)>=0;)w^=C<<z(w)-z(C);return(k<<10|w)^A},E.getBCHTypeNumber=function(k){for(var w=k<<12;z(w)-z(v)>=0;)w^=v<<z(w)-z(v);return k<<12|w},E.getPatternPosition=function(k){return M[k-1]},E.getMaskFunction=function(k){switch(k){case l.PATTERN000:return function(w,P){return(w+P)%2==0};case l.PATTERN001:return function(w,P){return w%2==0};case l.PATTERN010:return function(w,P){return P%3==0};case l.PATTERN011:return function(w,P){return(w+P)%3==0};case l.PATTERN100:return function(w,P){return(Math.floor(w/2)+Math.floor(P/3))%2==0};case l.PATTERN101:return function(w,P){return w*P%2+w*P%3==0};case l.PATTERN110:return function(w,P){return(w*P%2+w*P%3)%2==0};case l.PATTERN111:return function(w,P){return(w*P%3+(w+P)%2)%2==0};default:throw"bad maskPattern:"+k}},E.getErrorCorrectPolynomial=function(k){for(var w=u([1],0),P=0;P<k;P+=1)w=w.multiply(u([1,d.gexp(P)],0));return w},E.getLengthInBits=function(k,w){if(1<=w&&w<10)switch(k){case r.MODE_NUMBER:return 10;case r.MODE_ALPHA_NUM:return 9;case r.MODE_8BIT_BYTE:return 8;case r.MODE_KANJI:return 8;default:throw"mode:"+k}else if(w<27)switch(k){case r.MODE_NUMBER:return 12;case r.MODE_ALPHA_NUM:return 11;case r.MODE_8BIT_BYTE:return 16;case r.MODE_KANJI:return 10;default:throw"mode:"+k}else if(w<41)switch(k){case r.MODE_NUMBER:return 14;case r.MODE_ALPHA_NUM:return 13;case r.MODE_8BIT_BYTE:return 16;case r.MODE_KANJI:return 12;default:throw"mode:"+k}else throw"type:"+w},E.getLostPoint=function(k){for(var w=k.getModuleCount(),P=0,B=0;B<w;B+=1)for(var I=0;I<w;I+=1){for(var V=0,Y=k.isDark(B,I),K=-1;K<=1;K+=1)if(!(B+K<0||w<=B+K))for(var ee=-1;ee<=1;ee+=1)I+ee<0||w<=I+ee||K==0&&ee==0||Y==k.isDark(B+K,I+ee)&&(V+=1);V>5&&(P+=3+V-5)}for(var B=0;B<w-1;B+=1)for(var I=0;I<w-1;I+=1){var Q=0;k.isDark(B,I)&&(Q+=1),k.isDark(B+1,I)&&(Q+=1),k.isDark(B,I+1)&&(Q+=1),k.isDark(B+1,I+1)&&(Q+=1),(Q==0||Q==4)&&(P+=3)}for(var B=0;B<w;B+=1)for(var I=0;I<w-6;I+=1)k.isDark(B,I)&&!k.isDark(B,I+1)&&k.isDark(B,I+2)&&k.isDark(B,I+3)&&k.isDark(B,I+4)&&!k.isDark(B,I+5)&&k.isDark(B,I+6)&&(P+=40);for(var I=0;I<w;I+=1)for(var B=0;B<w-6;B+=1)k.isDark(B,I)&&!k.isDark(B+1,I)&&k.isDark(B+2,I)&&k.isDark(B+3,I)&&k.isDark(B+4,I)&&!k.isDark(B+5,I)&&k.isDark(B+6,I)&&(P+=40);for(var he=0,I=0;I<w;I+=1)for(var B=0;B<w;B+=1)k.isDark(B,I)&&(he+=1);var ce=Math.abs(100*he/w/w-50)/5;return P+=ce*10,P},E})(),d=(function(){for(var M=new Array(256),C=new Array(256),v=0;v<8;v+=1)M[v]=1<<v;for(var v=8;v<256;v+=1)M[v]=M[v-4]^M[v-5]^M[v-6]^M[v-8];for(var v=0;v<255;v+=1)C[M[v]]=v;var A={};return A.glog=function(E){if(E<1)throw"glog("+E+")";return C[E]},A.gexp=function(E){for(;E<0;)E+=255;for(;E>=256;)E-=255;return M[E]},A})();function u(M,C){if(typeof M.length>"u")throw M.length+"/"+C;var v=(function(){for(var E=0;E<M.length&&M[E]==0;)E+=1;for(var z=new Array(M.length-E+C),k=0;k<M.length-E;k+=1)z[k]=M[k+E];return z})(),A={};return A.getAt=function(E){return v[E]},A.getLength=function(){return v.length},A.multiply=function(E){for(var z=new Array(A.getLength()+E.getLength()-1),k=0;k<A.getLength();k+=1)for(var w=0;w<E.getLength();w+=1)z[k+w]^=d.gexp(d.glog(A.getAt(k))+d.glog(E.getAt(w)));return u(z,0)},A.mod=function(E){if(A.getLength()-E.getLength()<0)return A;for(var z=d.glog(A.getAt(0))-d.glog(E.getAt(0)),k=new Array(A.getLength()),w=0;w<A.getLength();w+=1)k[w]=A.getAt(w);for(var w=0;w<E.getLength();w+=1)k[w]^=d.gexp(d.glog(E.getAt(w))+z);return u(k,0).mod(E)},A}var c=(function(){var M=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],C=function(E,z){var k={};return k.totalCount=E,k.dataCount=z,k},v={},A=function(E,z){switch(z){case i.L:return M[(E-1)*4+0];case i.M:return M[(E-1)*4+1];case i.Q:return M[(E-1)*4+2];case i.H:return M[(E-1)*4+3];default:return}};return v.getRSBlocks=function(E,z){var k=A(E,z);if(typeof k>"u")throw"bad rs block @ typeNumber:"+E+"/errorCorrectionLevel:"+z;for(var w=k.length/3,P=[],B=0;B<w;B+=1)for(var I=k[B*3+0],V=k[B*3+1],Y=k[B*3+2],K=0;K<I;K+=1)P.push(C(V,Y));return P},v})(),p=function(){var M=[],C=0,v={};return v.getBuffer=function(){return M},v.getAt=function(A){var E=Math.floor(A/8);return(M[E]>>>7-A%8&1)==1},v.put=function(A,E){for(var z=0;z<E;z+=1)v.putBit((A>>>E-z-1&1)==1)},v.getLengthInBits=function(){return C},v.putBit=function(A){var E=Math.floor(C/8);M.length<=E&&M.push(0),A&&(M[E]|=128>>>C%8),C+=1},v},m=function(M){var C=r.MODE_NUMBER,v=M,A={};A.getMode=function(){return C},A.getLength=function(k){return v.length},A.write=function(k){for(var w=v,P=0;P+2<w.length;)k.put(E(w.substring(P,P+3)),10),P+=3;P<w.length&&(w.length-P==1?k.put(E(w.substring(P,P+1)),4):w.length-P==2&&k.put(E(w.substring(P,P+2)),7))};var E=function(k){for(var w=0,P=0;P<k.length;P+=1)w=w*10+z(k.charAt(P));return w},z=function(k){if("0"<=k&&k<="9")return k.charCodeAt(0)-48;throw"illegal char :"+k};return A},h=function(M){var C=r.MODE_ALPHA_NUM,v=M,A={};A.getMode=function(){return C},A.getLength=function(z){return v.length},A.write=function(z){for(var k=v,w=0;w+1<k.length;)z.put(E(k.charAt(w))*45+E(k.charAt(w+1)),11),w+=2;w<k.length&&z.put(E(k.charAt(w)),6)};var E=function(z){if("0"<=z&&z<="9")return z.charCodeAt(0)-48;if("A"<=z&&z<="Z")return z.charCodeAt(0)-65+10;switch(z){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+z}};return A},x=function(M){var C=r.MODE_8BIT_BYTE,v=o.stringToBytes(M),A={};return A.getMode=function(){return C},A.getLength=function(E){return v.length},A.write=function(E){for(var z=0;z<v.length;z+=1)E.put(v[z],8)},A},y=function(M){var C=r.MODE_KANJI,v=o.stringToBytesFuncs.SJIS;if(!v)throw"sjis not supported.";(function(z,k){var w=v(z);if(w.length!=2||(w[0]<<8|w[1])!=k)throw"sjis not supported."})("友",38726);var A=v(M),E={};return E.getMode=function(){return C},E.getLength=function(z){return~~(A.length/2)},E.write=function(z){for(var k=A,w=0;w+1<k.length;){var P=(255&k[w])<<8|255&k[w+1];if(33088<=P&&P<=40956)P-=33088;else if(57408<=P&&P<=60351)P-=49472;else throw"illegal char at "+(w+1)+"/"+P;P=(P>>>8&255)*192+(P&255),z.put(P,13),w+=2}if(w<k.length)throw"illegal char at "+(w+1)},E},f=function(){var M=[],C={};return C.writeByte=function(v){M.push(v&255)},C.writeShort=function(v){C.writeByte(v),C.writeByte(v>>>8)},C.writeBytes=function(v,A,E){A=A||0,E=E||v.length;for(var z=0;z<E;z+=1)C.writeByte(v[z+A])},C.writeString=function(v){for(var A=0;A<v.length;A+=1)C.writeByte(v.charCodeAt(A))},C.toByteArray=function(){return M},C.toString=function(){var v="";v+="[";for(var A=0;A<M.length;A+=1)A>0&&(v+=","),v+=M[A];return v+="]",v},C},b=function(){var M=0,C=0,v=0,A="",E={},z=function(w){A+=String.fromCharCode(k(w&63))},k=function(w){if(!(w<0)){if(w<26)return 65+w;if(w<52)return 97+(w-26);if(w<62)return 48+(w-52);if(w==62)return 43;if(w==63)return 47}throw"n:"+w};return E.writeByte=function(w){for(M=M<<8|w&255,C+=8,v+=1;C>=6;)z(M>>>C-6),C-=6},E.flush=function(){if(C>0&&(z(M<<6-C),M=0,C=0),v%3!=0)for(var w=3-v%3,P=0;P<w;P+=1)A+="="},E.toString=function(){return A},E},$=function(M){var C=M,v=0,A=0,E=0,z={};z.read=function(){for(;E<8;){if(v>=C.length){if(E==0)return-1;throw"unexpected end of file./"+E}var w=C.charAt(v);if(v+=1,w=="=")return E=0,-1;if(w.match(/^\s$/))continue;A=A<<6|k(w.charCodeAt(0)),E+=6}var P=A>>>E-8&255;return E-=8,P};var k=function(w){if(65<=w&&w<=90)return w-65;if(97<=w&&w<=122)return w-97+26;if(48<=w&&w<=57)return w-48+52;if(w==43)return 62;if(w==47)return 63;throw"c:"+w};return z},g=function(M,C){var v=M,A=C,E=new Array(M*C),z={};z.setPixel=function(B,I,V){E[I*v+B]=V},z.write=function(B){B.writeString("GIF87a"),B.writeShort(v),B.writeShort(A),B.writeByte(128),B.writeByte(0),B.writeByte(0),B.writeByte(0),B.writeByte(0),B.writeByte(0),B.writeByte(255),B.writeByte(255),B.writeByte(255),B.writeString(","),B.writeShort(0),B.writeShort(0),B.writeShort(v),B.writeShort(A),B.writeByte(0);var I=2,V=w(I);B.writeByte(I);for(var Y=0;V.length-Y>255;)B.writeByte(255),B.writeBytes(V,Y,255),Y+=255;B.writeByte(V.length-Y),B.writeBytes(V,Y,V.length-Y),B.writeByte(0),B.writeString(";")};var k=function(B){var I=B,V=0,Y=0,K={};return K.write=function(ee,Q){if(ee>>>Q)throw"length over";for(;V+Q>=8;)I.writeByte(255&(ee<<V|Y)),Q-=8-V,ee>>>=8-V,Y=0,V=0;Y=ee<<V|Y,V=V+Q},K.flush=function(){V>0&&I.writeByte(Y)},K},w=function(B){for(var I=1<<B,V=(1<<B)+1,Y=B+1,K=P(),ee=0;ee<I;ee+=1)K.add(String.fromCharCode(ee));K.add(String.fromCharCode(I)),K.add(String.fromCharCode(V));var Q=f(),he=k(Q);he.write(I,Y);var ce=0,de=String.fromCharCode(E[ce]);for(ce+=1;ce<E.length;){var xe=String.fromCharCode(E[ce]);ce+=1,K.contains(de+xe)?de=de+xe:(he.write(K.indexOf(de),Y),K.size()<4095&&(K.size()==1<<Y&&(Y+=1),K.add(de+xe)),de=xe)}return he.write(K.indexOf(de),Y),he.write(V,Y),he.flush(),Q.toByteArray()},P=function(){var B={},I=0,V={};return V.add=function(Y){if(V.contains(Y))throw"dup key:"+Y;B[Y]=I,I+=1},V.size=function(){return I},V.indexOf=function(Y){return B[Y]},V.contains=function(Y){return typeof B[Y]<"u"},V};return z},R=function(M,C,v){for(var A=g(M,C),E=0;E<C;E+=1)for(var z=0;z<M;z+=1)A.setPixel(z,E,v(z,E));var k=f();A.write(k);for(var w=b(),P=k.toByteArray(),B=0;B<P.length;B+=1)w.writeByte(P[B]);return w.flush(),"data:image/gif;base64,"+w};return o})();(function(){a.stringToBytesFuncs["UTF-8"]=function(o){function r(i){for(var l=[],s=0;s<i.length;s++){var d=i.charCodeAt(s);d<128?l.push(d):d<2048?l.push(192|d>>6,128|d&63):d<55296||d>=57344?l.push(224|d>>12,128|d>>6&63,128|d&63):(s++,d=65536+((d&1023)<<10|i.charCodeAt(s)&1023),l.push(240|d>>18,128|d>>12&63,128|d>>6&63,128|d&63))}return l}return r(o)}})(),(function(o){e.exports=o()})(function(){return a})})(kn)),kn.exports}var eu=Jd();const tu=Zd(eu),nu="#fff",au="#000";function ou(e){const t=tu(0,"M");t.addData(e),t.make();const a=t.getModuleCount(),o=4,r=a+o*2;let i="";for(let l=0;l<a;l++)for(let s=0;s<a;s++)t.isDark(l,s)&&(i+=`M${s+o} ${l+o}h1v1h-1z`);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${r} ${r}" shape-rendering="crispEdges" role="img" aria-label="Pairing code as a QR code"><rect width="${r}" height="${r}" fill="${nu}"/><path d="${i}" fill="${au}"/></svg>`}const fr="aria-motion-via",gr="aria-remote-code",ru=2e3,iu=1e3,En=10,lu=1.5,su=3,cu=1/60,zi=["N","NE","E","SE","S","SW","W","NW"];function du(e){const t=Math.round((e%1+1)%1*360)%360;return`${zi[Math.round(t/45)%8]} ${t}°`}function br(e){const t=Math.round(e*100)/100;return Math.abs(t)<.005?"0.00":`${t>0?"+":"−"}${Math.abs(t).toFixed(2)}`}function uu(e){const t=Math.max(0,e/1e3);if(t<60)return"just now";if(t<5400)return`${Math.round(t/60)} min ago`;if(t<129600)return`${Math.round(t/3600)} h ago`;const a=Math.round(t/86400);return`${a} day${a===1?"":"s"} ago`}function pu(e){const t=gl(e.win),a=bl(e.win),o=new vl(e.settings()),r=wl(e.win);let i=null,l=0,s=!1,d=t==="none",u=!1,c=o.values(),p=0,m=0,h=Number.NEGATIVE_INFINITY;const x=[];let y=null,f="",b=0;const $=(()=>{try{return e.win.sessionStorage}catch{return null}})();let g=$?.getItem(fr)==="remote"?"remote":"device",R=null,M="idle",C="",v=null,A="",E=!0,z=!1,k=0,w=[];const P=new xl;let B=0,I=0;const V=()=>e.win.performance.now(),Y=()=>k>0&&V()-k<ru;function K(){return g==="remote"?!R||M!=="paired"||!k?"off":E&&!z&&Y()?"live":"paused":d?"none":s?"blocked":i?u?"paused":"live":u&&e.settings().on?"paused":"off"}let ee=K();function Q(){const T=K();r.set(g==="device"&&T==="live"),T!==ee&&(ee=T,e.onState()),Ce()}function he(T){const O=o.step(T);c=O.values;const X=m?Math.max(0,T.t-m):0;for(m=T.t,p=Math.max(c.shake,p*Math.exp(-X/lu)),O.shake!==null&&(x.push({t:T.t,s:O.shake}),e.held()||e.send(Bl(e.sourceId(),e.ctxNow(),O.shake)));x.length&&x[0].t<T.t-En;)x.shift();if(y&&o.angle)if(y.step(o.angle,T.t),y.centre){const W=y.centre;y=null,e.save({...e.settings(),centre:W,centredAt:Date.now()}),o.set(e.settings()),f=""}else y.gaveUp&&(y=null,f="It kept moving. Rest your hands and try again.");!e.held()&&T.t-h>=cu-1e-4&&(h=T.t,e.send(zl(e.sourceId(),[{at:e.ctxNow(),...c}]))),fl()}function ce(){i||(s=!1,i=Al(e.win,he),l=e.win.performance.now(),e.win.clearTimeout(b),b=e.win.setTimeout(()=>{!i||i.gotData||u||(de(),t==="open"?s=!0:d=!0,Q())},su*1e3),Q())}function de(){i?.stop(),i=null,y=null,e.win.clearTimeout(b)}let xe=!1;function Mt(){const T=ko(e.win);xe=!0,e.save({...e.settings(),on:!0}),T.then(O=>{xe=!1,O==="granted"?ce():(s=O==="denied",Q())})}function Ae(){de(),s=!1,e.save({...e.settings(),on:!1}),o.reset(),c=o.values(),p=0,x.length=0,Q()}function rt(){if(g!=="remote"&&!(!e.settings().on||i||d||u||xe)){if(t==="open"){ce();return}ko(e.win).then(T=>{T==="granted"&&e.settings().on?ce():T==="denied"&&(s=!0,Q())})}}function F(){if(o.set(e.settings()),g==="remote"){Ce();return}!e.settings().on&&i?Ae():e.settings().on&&!i&&rt(),Ce()}function D(){return e.sceneName?.().trim()||"TRIKI Studio"}function S(T){if(T.k==="m"){const O=Ll(T);if(!O)return;const X=V();for(P.reading(O.t*1e3,X),w.push(X);w.length&&w[0]<X-1e3;)w.shift();const W=Y()&&k>0;if(k=X,z||!E)return;he(O),W||Q()}else if(T.k==="pong")typeof T.t0=="number"&&typeof T.tp=="number"&&P.pong(T.t0,T.tp,V());else if(T.k==="vis"){const O=T.v==="visible";O!==E&&(E=O,O&&o.reset(),Q())}else T.k==="hold"?(z=T.on===!0,Q()):T.k==="hi"&&(typeof T.name=="string"&&(A=T.name),Ce())}function q(){const T=El();try{$?.setItem(gr,T)}catch{}return T}function N(T=!1){H(!1);const O=$?.getItem(gr);v=!T&&O&&/^[A-Z2-9]{4}$/.test(O)?O:q(),M="connecting",C="",A="",E=!0,z=!1,k=0,w=[],P.reset(),o.reset(),c=o.values();const X=v;R=yl({win:e.win,relay:kl(e.win),code:X,role:"studio",token:$l(e.win,"aria-remote-token"),name:D,onMessage:S,onState:(Z,le)=>{if(Z==="refused"&&le.why==="taken"){N(!0);return}M=Z,C=le.text??"",Z==="paired"?le.peer&&(A=le.peer):(A=Z==="waiting"?"":A,k=0,E=!0,z=!1,P.reset(),o.reset(),c=o.values()),Q()}}),e.win.clearInterval(B),B=e.win.setInterval(()=>{!R||M!=="paired"||R.send({k:"ping",t0:V(),d:P.ms,j:P.jitter,n:D()})},iu),e.win.clearInterval(I);let W=!1;I=e.win.setInterval(()=>{const Z=K()==="live";Z!==W?(W=Z,Q()):Ce()},500),Q()}function H(T){e.win.clearInterval(B),e.win.clearInterval(I),R&&(T?R.end():R.stop()),R=null,M=T?"ended":"idle",k=0,o.reset(),c=o.values()}function _(T){if(T!==g){g=T;try{$?.setItem(fr,g)}catch{}g==="remote"?(de(),u=!1,N()):(H(!1),M="idle",o.reset(),c=o.values(),rt()),Q()}}function j(){H(!0),Q()}e.win.document.addEventListener("visibilitychange",()=>{if(e.win.document.visibilityState==="hidden"){if(!i)return;de(),u=!0}else{if(!u)return;u=!1,o.reset(),ce();return}Q()});const J=L("div",{class:"aria-status",role:"status","data-aria":"motion-status",...e.help("motion:status")}),ne=L("span",{class:"aria-small aria-sub aria-mono","data-aria":"motion-to"}),U=L("div",{class:"aria-row-between aria-motion-head"},J,ne),re=T=>L("span",{class:"aria-mo-val","data-aria":`motion-${T}`},"—"),ie=(T,O,X,W,...Z)=>L("div",{class:"aria-field"},L("div",{class:"aria-row-between"},L("span",{},L("span",{class:"nc-label",...e.help(`motion:${X}`)},T),O?L("span",{class:"aria-small aria-sub aria-mono aria-mo-sub"},O):null),W),...Z),Ve=(...T)=>L("div",{class:"aria-row-between aria-small aria-sub aria-mono aria-ends"},...T.map(O=>typeof O=="string"?L("span",{},O):O)),it=T=>{const O=L("i",{}),X=L("div",{class:"aria-meter aria-mo-meter","data-bi":"",role:"meter","aria-label":T,"aria-valuemin":"-1","aria-valuemax":"1"},O);return{el:X,set(W){const Z=50+Math.min(0,W)*50,le=50+Math.max(0,W)*50;O.style.left=`${Z}%`,O.style.width=`${le-Z}%`,X.setAttribute("aria-valuenow",W.toFixed(2))}}},lt=it("Tilt X"),Ge=it("Tilt Y"),Be=re("tilt-x"),Oa=re("tilt-y"),ja=L("i",{}),_a=L("b",{}),Ua=L("div",{class:"aria-meter aria-mo-meter",role:"meter","aria-label":"Shake","aria-valuemin":"0","aria-valuemax":"1"},_a,ja),Va=re("shake"),Ga=L("span",{"data-aria":"motion-shakes"},"no shakes"),en=L("canvas",{class:"aria-mo-strip","data-aria":"motion-strip"}),tn=L("canvas",{class:"aria-mo-tape","data-aria":"motion-tape"}),Ya=re("heading"),Wa=L("div",{class:"aria-body aria-mo-live","data-aria":"motion-live"},ie("Tilt X",null,"tilt-x",Be,lt.el,Ve("left","0","right")),ie("Tilt Y",null,"tilt-y",Oa,Ge.el,Ve("back","0","forward")),ie("Shake",null,"shake",Va,Ua,en,Ve("−10 s",Ga,"now")),ie("Heading","slow","heading",Ya,tn)),nn=(T,O,X)=>{const W=L("button",{type:"button",class:"nc-btn aria-mo-btn","data-aria-action":O,...e.help(`motion:${O}`)},T);return W.addEventListener("click",X),W},an=T=>L("p",{class:"aria-mo-text"},T),ye=(T,O)=>L("p",{class:"aria-small aria-sub aria-mono",...O?{"data-aria":O}:{}},T),Xa=T=>L("div",{class:"aria-field"},L("span",{class:"nc-label"},T),L("div",{class:"aria-mo-names"},...["Tilt X","Tilt Y","Shake","Heading"].map(O=>L("span",{},L("span",{},O),L("span",{class:"aria-mono"},"—"))))),Ka=L("div",{class:"aria-body","data-aria":"motion-allow"},an("Tilt and shake this phone to move sounds in the Studio."),nn("Allow motion","allow-motion",Mt),ye("Your phone asks once. Nothing leaves this phone."),Xa("Signals it gives")),Qa=L("ol",{class:"aria-mo-steps","data-aria":"motion-steps"}),Za=L("div",{class:"aria-body","data-aria":"motion-blocked"},an("Motion is blocked for this site, so ARIA can't read the phone."),L("div",{class:"aria-field"},L("span",{class:"nc-label"},"To allow it"),Qa),nn("Try again","allow-motion",Mt),ye(a?"Safari remembers No until it is closed. Your Studio and saves stay as they are.":"Your Studio and saves stay as they are.")),cl=a?["Close Safari fully: swipe up from the bottom edge, pause, then swipe Safari away.",`Open ${e.studioUrl} again.`,"Tap Allow motion, then Allow."]:["Open this site's settings in your browser (the icon left of the address).","Set Motion sensors to Allow.","Come back and tap Try again."];Qa.append(...cl.map(T=>L("li",{},T)));const Ja=L("div",{class:"aria-body","data-aria":"motion-none"},an("Open the Studio on your phone to use its motion."),ye(`This computer has no motion sensor. On your phone: ${e.studioUrl}`),ye("Or pair a phone with this Studio: choose A phone with this Studio above."),Xa("Signals it gives")),eo=ye("Paused while this page is hidden. It resumes when the page is back.","motion-paused"),on=L("div",{class:"aria-qr","data-aria":"remote-qr","aria-hidden":"true"}),to=L("span",{class:"aria-code","data-aria":"remote-code"},""),no=L("p",{class:"aria-small aria-sub aria-mono","data-aria":"remote-status"}),dl=L("div",{class:"aria-pair-text"},L("p",{class:"aria-mo-text"},"Scan with your iPhone camera."),L("p",{class:"aria-small aria-sub aria-mono"},"Or open ",L("b",{},"netcomposer.art/remote")," and type"),to),ao=L("div",{class:"aria-body","data-aria":"remote-pair"},L("div",{class:"aria-pair"},on,dl),no,ye("Only the phone's motion passes through. Nothing is stored. A Scene never keeps a pairing.")),oo=ye("","remote-note"),ro=L("button",{type:"button",class:"nc-btn aria-mo-btn","data-aria-action":"remote-end",...e.help("remote:end")},"End pairing");ro.addEventListener("click",j);const io=L("div",{class:"aria-field"},oo,ro),lo=ye("Pairing ended.","remote-ended-text"),so=L("button",{type:"button",class:"nc-btn aria-mo-btn","data-aria-action":"remote-again"},"Pair a phone again");so.addEventListener("click",()=>{N(!0)});const co=L("div",{class:"aria-body","data-aria":"remote-ended"},lo,so);let uo="";function ul(){if(!v)return;const T=Sl(e.win.location.origin,v);uo!==T&&(uo=T,on.innerHTML=ou(T),on.dataset.link=T),to.textContent=Cl(v),no.replaceChildren(L("i",{class:`aria-dot-inline${M==="offline"?" aria-off":""}`}),M==="connecting"?"Opening a pairing code…":M==="offline"?"Can't reach the pairing relay. Trying again…":M==="refused"?C||"The relay refused this code.":"Waiting for a phone…")}const st=L("div",{class:"aria-body","data-aria-module":"phone"},U,ao,Wa,eo,io,co,Ka,Za,Ja),rn=nn("Hold still to centre","centre",()=>{i&&(y=new Tl,f="",Ce())}),po=ye("","motion-centre"),ho=T=>{const O=da({checked:e.settings()[`invert${T}`],label:`Invert Tilt ${T}`,onChange:W=>e.save({...e.settings(),[`invert${T}`]:W})});return O.el.dataset.aria=`motion-invert-${T.toLowerCase()}`,{row:L("div",{class:"aria-mo-row",...e.help("motion:invert")},L("span",{class:"nc-label"},`Invert Tilt ${T}`),O.el),sw:O}},mo=ho("X"),fo=ho("Y"),go=L("button",{type:"button",class:"nc-page-action aria-mo-off","data-aria-action":"motion-off",...e.help("motion:off")},"Turn motion off");go.addEventListener("click",Ae);const pl=L("div",{class:"aria-body aria-mo-more"},L("div",{class:"aria-field"},rn,po),mo.row,fo.row,go),bo=ye(r.supported?"Screen stays on while motion is live.":"This browser can't keep the screen on: it may sleep while you play.","motion-foot");function hl(T){const O={off:"OFF",blocked:"BLOCKED",live:"LIVE",paused:"PAUSED",none:"NO SENSOR"}[T],W=[L("span",{class:`aria-word ${T==="live"?"aria-live":T==="paused"?"aria-quiet":"aria-off"}`,"data-state":T},L("i",{class:"aria-dot"}),O)];g==="remote"&&M==="paired"?W.push(L("b",{"data-aria":"remote-phone"},A||"Phone"),L("span",{class:"aria-sub","data-aria":"remote-delay"},`delay ${Ml(P.ms,P.jitter)}`)):T==="live"&&W.push(L("span",{class:"aria-sub","data-aria":"motion-rate"},`${i?.rate()??0} readings/s`)),J.replaceChildren(...W);const Z=e.listeners();ne.textContent=T!=="live"&&T!=="paused"?"":Z===null?"standalone":Z.length?`to ${Z.join(", ")}`:"no listeners yet"}function Ce(){const T=K();st.dataset.motionState=T,st.dataset.via=g,st.dataset.link=g==="remote"?M:"",hl(T);const O=g==="remote",X=O&&M==="paired";Wa.hidden=O?!X||!k:T!=="live"&&T!=="paused",eo.hidden=O||T!=="paused",Ka.hidden=O||T!=="off",Za.hidden=O||T!=="blocked",Ja.hidden=O||T!=="none",bo.hidden=O||T!=="live"&&T!=="paused",U.hidden=O&&!X,ao.hidden=!O||X||M==="ended"||M==="idle",co.hidden=!O||M!=="ended"&&M!=="idle",io.hidden=!X,O&&(ul(),lo.textContent=C||"Pairing ended.",oo.textContent=X?k?z?"Held on the phone: motion stays where it is.":E?T==="paused"?"Paused: nothing from the phone for a moment.":`${w.length} readings/s from the phone.`:"Paused: the phone's screen is off or the Remote page is hidden.":"Paired. Allow motion on the phone to start.":""),vo();const W=e.settings();mo.sw.set(W.invertX),fo.sw.set(W.invertY);const Z=y?Math.max(1,Math.ceil(y.remaining(m))):0;rn.textContent=y?`Hold still… ${Z}`:"Hold still to centre",rn.toggleAttribute("data-holding",!!y),po.textContent=y?`Keep it still. Centring in ${Z} s.`:f||(W.centredAt?`Centred ${uu(Date.now()-W.centredAt)}, at the angle you held then.`:"Not centred yet: 0 is a phone held at a reading angle.")}function vo(){lt.set(c.tiltX),Ge.set(c.tiltY),Be.textContent=br(c.tiltX),Oa.textContent=br(c.tiltY),Va.textContent=c.shake.toFixed(2),ja.style.width=`${Math.round(c.shake*1e3)/10}%`,_a.style.width=`${Math.round(p*1e3)/10}%`,Ua.setAttribute("aria-valuenow",c.shake.toFixed(2)),Ya.textContent=m?du(c.heading):"—";const T=x.length;Ga.textContent=T?`${T} shake${T===1?"":"s"}`:"no shakes";const O=J.querySelector('[data-aria="motion-rate"]');O&&(O.textContent=`${i?.rate()??0} readings/s`),ml()}const ct=T=>getComputedStyle(st).getPropertyValue(T).trim();function wo(T){if(e.win.document.visibilityState==="hidden")return null;const O=T.getBoundingClientRect();if(!O.width||!O.height)return null;const X=e.win.devicePixelRatio||1,W=Math.round(O.width*X),Z=Math.round(O.height*X);(T.width!==W||T.height!==Z)&&(T.width=W,T.height=Z);const le=T.getContext("2d");return le?.clearRect(0,0,W,Z),le}function ml(){const T=e.win.devicePixelRatio||1,O=wo(en);if(O){const{width:W,height:Z}=en;O.fillStyle=ct("--nc-ui-divider"),O.fillRect(0,Math.round(Z/2),W,Math.max(1,Math.round(T/2))),O.fillStyle=ct("--aria-magma");for(const le of x){const ln=Math.max(0,m-le.t),sn=(1-ln/En)*W,Pe=Math.max(4*T,le.s*(Z-6*T));O.globalAlpha=.35+.65*(1-ln/En),O.fillRect(Math.round(sn-T),Math.round((Z-Pe)/2),Math.round(2*T),Math.round(Pe))}O.globalAlpha=1}const X=wo(tn);if(X&&m){const{width:W,height:Z}=tn,le=c.heading*360,sn=W/180;X.fillStyle=ct("--nc-ui-text-sub"),X.font=`${10*T}px ${ct("--nc-ui-font-readout")||"monospace"}`,X.textAlign="center",X.textBaseline="top";for(let Pe=Math.floor((le-90)/15)*15;Pe<=le+90;Pe+=15){const We=W/2+(Pe-le)*sn;if(We<0||We>W)continue;const xo=(Pe%360+360)%360,yo=xo%45===0,$o=(yo?12:6)*T;X.fillRect(Math.round(We),Z-$o,Math.max(1,Math.round(T)),$o),yo&&We>14*T&&We<W-14*T&&X.fillText(zi[xo/45],We,3*T)}X.fillStyle=ct("--aria-magma"),X.fillRect(Math.round(W/2-T),18*T,Math.round(2*T),Z-18*T)}}let Ye=0;function fl(){Ye||(Ye=e.win.requestAnimationFrame(()=>{Ye=0,Ce()}),e.win.setTimeout(()=>{Ye&&(e.win.cancelAnimationFrame(Ye),Ye=0,vo())},250))}return{state:K,via:()=>g,setVia:_,start(){g==="remote"&&!R&&N()},body:st,more:pl,foot:bo,paint:Ce,settingsChanged:F,resume:rt,debug:()=>({state:K(),values:c,support:t,shakes:x.length,listenStart:l,wake:r.held,via:g,link:M,code:v,phone:A,delay:P.ms,jitter:P.jitter,remoteRate:w.length})}}function Bi(e){const t=e.trim().toUpperCase().split(/[\s.]+/).filter(Boolean),[a,o,r="00",i="BHZ"]=t;if(!a||!o||t.length>4)return null;const l=(s,d)=>d.test(s);return!l(a,/^[A-Z0-9]{1,2}$/)||!l(o,/^[A-Z0-9]{1,5}$/)||!l(r,/^([A-Z0-9]{0,2}|--)$/)||!l(i,/^[A-Z0-9]{3}$/)?null:{net:a,sta:o,loc:r,cha:i}}const Zt=[{id:"anmo",net:"IU",sta:"ANMO",loc:"00",cha:"BHZ",name:"Albuquerque, New Mexico"},{id:"hrv",net:"IU",sta:"HRV",loc:"00",cha:"BHZ",name:"Harvard, Massachusetts"},{id:"poha",net:"IU",sta:"POHA",loc:"00",cha:"BHZ",name:"Between Mauna Loa and Mauna Kea",note:"volcanic",fallback:{net:"IU",sta:"RAO",loc:"00",cha:"BHZ",name:"Raoul Island, an active volcano"}},{id:"axial",net:"OO",sta:"AXCC1",loc:"",cha:"HHZ",name:"Axial Seamount, sea floor",note:"1.5 km down",fallback:{net:"IU",sta:"PTCN",loc:"00",cha:"BHZ",name:"Pitcairn Island, Pacific"}},{id:"qspa",net:"IU",sta:"QSPA",loc:"00",cha:"BHZ",name:"South Pole",note:"the quietest site",fallback:{net:"IU",sta:"CASY",loc:"00",cha:"BHZ",name:"Casey, Antarctica"}},{id:"tato",net:"IU",sta:"TATO",loc:"00",cha:"BHZ",name:"Taipei, Taiwan",note:"a busy city",fallback:{net:"IU",sta:"MAJO",loc:"00",cha:"BHZ",name:"Matsushiro, Japan"}}],hu="anmo",Ca={file:"anmo-2010-02-27.mseed",name:"Recorded: Albuquerque, 27 Feb 2010"},mu={IU:{name:"Global Seismograph Network (IU)",operator:"Albuquerque Seismological Laboratory / USGS",doi:"10.7914/SN/IU"},OO:{name:"Ocean Observatories Initiative (OO)",operator:"OOI",doi:"10.7914/SN/OO"}};function Ta(e){const t=mu[e],a="real time via EarthScope Consortium (NSF SAGE)";return t?`Data: ${t.name}, ${t.operator}, doi:${t.doi} · ${a}`:`Data: network ${e} (see fdsn.org/networks/detail/${e}) · ${a}`}const fu="The facilities of EarthScope Consortium were used for access to waveforms, related metadata, and/or derived products. These services are funded through the National Science Foundation's Seismological Facility for the Advancement of Geoscience (SAGE) Award under Cooperative Agreement EAR-1724509.",Pi="netcomposer.aria",Ri=1,ft={station:hu,custom:"IU ANMO 00 BHZ",smoothing:5,hold:!1,motion:{...yr(null),on:!1,centredAt:null}},Ii=.5,Hi=30;function Oi(e){const t=e&&typeof e=="object"?e:{},a=typeof t.station=="string"&&(t.station==="custom"||t.station==="recording"||Zt.some(i=>i.id===t.station))?t.station:ft.station,o=typeof t.custom=="string"&&t.custom.length<=40?t.custom:ft.custom,r=typeof t.smoothing=="number"&&Number.isFinite(t.smoothing)?t.smoothing:ft.smoothing;return{station:a,custom:o,smoothing:Math.min(Hi,Math.max(Ii,r)),hold:t.hold===!0,motion:gu(t.motion)}}function ji(e){return{format:Pi,version:Ri,settings:{...e}}}function _i(e){if(!e||typeof e!="object")return null;const t=e;return t.format!==Pi||typeof t.version!="number"||t.version>Ri?null:Oi(t.settings)}function gu(e){const t=e&&typeof e=="object"?e:{},a=t.centredAt;return{...yr(e),on:t.on===!0,centredAt:typeof a=="number"&&Number.isFinite(a)&&a>0?a:null}}function Ui(){try{const e=Number(new URLSearchParams(window.location.search).get("instance"));return Number.isInteger(e)&&e>=1&&e<=99?e:1}catch{return 1}}let Xe;function bu(e,t=Ui()){if(Xe!==void 0)return Xe;Xe=null;try{if(typeof window>"u"||window.parent===window)return Xe;const a=window.parent.ncStudio;a&&a.version===1&&(Xe=a.attach(e,{instance:t}))}catch{}return Xe}function vu(e){return new Worker("/aria/assets/worker-q9eWHHNw.js",{type:"module",name:e?.name})}const Jt=Ui(),La=String(Jt).padStart(2,"0"),Ne=bu("aria",Jt),vr="netcomposer.aria.v1",Fa=Ne?.storageKey?.(vr)??vr,Vi=`${Fa}.hidden`,wu="(max-width: 768px)";function Da(){try{return window.localStorage}catch{return null}}function xu(){try{const e=Da()?.getItem(Fa);return e?Oi(JSON.parse(e)):{...ft}}catch{return{...ft}}}let G=xu();function yu(){try{Da()?.setItem(Fa,JSON.stringify(G))}catch{}}function $u(){try{const e=new URLSearchParams(location.search).get("sl");if(e&&/^wss?:\/\//.test(e))return e;const t=Da()?.getItem("netcomposer.aria.sl");if(t&&/^wss?:\/\//.test(t))return t}catch{}return"wss://rtserve.earthscope.org/seedlink"}const An=new URL(`/aria/${Ca.file}`,location.href).href,Ue=e=>({[xt]:Sa(e)||void 0});function ku(e,t,a){const o=L("button",{type:"button",...t},e);return o.addEventListener("click",a),o}const Wt=(e,t,a)=>L(a?"label":"span",{class:"nc-label",...a?{for:a}:{},...t?Ue(t):{}},e),Mn=e=>e===null?"":e<90?`${Math.round(e)} s`:e<5400?`${Math.round(e/60)} min`:`${(e/3600).toFixed(1)} h`,Gi=new vu,Ee=e=>Gi.postMessage(e);let ue={state:"off",station:null,newestAgeSec:null,behindSec:null,recorded:!1,note:""},$e=null;const Je=[];let be=null,pt=null,ea=!1;function ta(){ea||(ea=!0,Yi())}function Yi(){if(!ea)return;if(G.station==="recording"){Ee({type:"recording",recordingUrl:An});return}const t=Zt.find(a=>a.id===G.station)??(()=>{const a=Bi(G.custom);return a?{...a,name:`${a.net}.${a.sta}`}:null})();if(!t){Ee({type:"recording",recordingUrl:An});return}Ee({type:"start",station:{...t,name:t.name},url:$u(),recordingUrl:An})}const At=Ne?.instance??`aria#${Jt}`,me=Ne?.situationSource?.(`ARIA ${Jt}`)??null,na=()=>Ne?.ctx?Ne.ctx.currentTime:performance.now()/1e3;function je(e){try{me?.send(e)}catch{}}function Wi(){return me?.demand().speeds??[]}me?.onDemand(()=>{Ee({type:"speeds",speeds:Wi()}),(me?.demand().receivers??0)>0&&ta(),ol(),pe?.paint()});function qa(){const e=ue.station;return{v:1,kind:"status",source:me?.id??At,state:ue.state,station:e?{net:e.net,sta:e.sta,loc:e.loc,cha:e.cha,name:e.name,rate:e.rate}:null,newestAgeSec:ue.newestAgeSec,behindSec:ue.behindSec,...ue.retryAt?{retryAt:ue.retryAt}:{},hold:G.hold,credit:Ta(e?.net??"IU"),...ue.recorded?{recorded:!0}:{},motion:pe.state()}}let wr=0;Gi.onmessage=e=>{const t=e.data,a=me?.id??At;if(t.type==="tables"){for(const o of t.tables)o.speed===1&&(pt=o.samples),G.hold||je(Nl(a,{seq:o.seq,at:na(),speed:o.speed,station:Eu(),behindSec:o.behindSec,samples:o.samples,rms:o.rms}));ll()}else if(t.type==="energy"){$e=t.value;const o=performance.now();!G.hold&&o-wr>=100&&(wr=o,je(ql(a,[{at:na()+.1,value:t.value}])))}else t.type==="overview"?(be=t,$e!==null&&(Je.push($e),Je.length>600&&Je.shift()),il(),sl()):t.type==="status"&&(ue=t,je(qa()),al())};function Eu(){const e=ue.station;return e?{net:e.net,sta:e.sta,loc:e.loc,cha:e.cha,name:e.name,rate:e.rate}:null}const ot=document.getElementById("app");ot.classList.add("nc","nc-page");Bd();function ze(e,t){const a=e.hold!==G.hold;G=e,yu(),Ee({type:"smoothing",sec:G.smoothing}),Ee({type:"hold",on:G.hold}),a&&je(G.hold?$r(me?.id??At,"hold"):qa()),t&&Yi(),pe.settingsChanged(),rl()}function Au(){const e=new Blob([JSON.stringify(ji(G),null,2)],{type:"application/json"}),t=L("a",{href:URL.createObjectURL(e),download:`aria-${La}.json`});t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),1e3)}const et=L("input",{type:"file",accept:".json,application/json"});et.hidden=!0;et.addEventListener("change",async()=>{const e=et.files?.[0];if(et.value="",!(!e||e.size>64*1024))try{const t=_i(JSON.parse(await e.text()));t&&ze(t,!0)}catch{}});const aa=(e,t,a)=>ku(e,{class:"nc-page-action","data-aria-action":a,...Ue(`page:${a}`)},t),oa=aa("Hold",()=>ze({...G,hold:!G.hold},!1),"hold"),xr=Od({panel:L("div",{},aa("Save",Au,"save"),aa("Load",()=>et.click(),"load"))}),Mu=L("header",{class:"nc-page-hd"},L("div",{},L("h1",{class:"nc-page-title"},L("span",{class:"aria-brand"},"ARIA")," ",L("span",{class:"nc-page-sep"},"/")," SITUATION ",L("span",{class:"nc-page-sep"},"/")," ",L("span",{class:"nc-mono"},La)),L("p",{class:"nc-page-sub"},"A TRIKI instrument.")),L("div",{class:"nc-page-actions"},oa,xr.panel,xr.button,et)),Xi=L("div",{class:"nc-stack aria-stack","data-nc-layout":"adjacent"}),Ki=L("span",{class:"aria-credit","data-aria":"credit",title:fu},Ta("IU")),Su=L("footer",{class:"aria-foot"},Ki,L("span",{},`netcomposer.situation.${La}`));ot.append(Mu,L("main",{class:"nc-page-body"},Xi),Su);function Na(e,t,a,o=()=>[],r={},i,l=()=>[]){const s=i??L("div",{class:"aria-body","data-aria-module":e}),d={[`${e}-mount`]:s,...r},u=()=>({id:e,title:t,summary:a(),controls:[...l(),{type:"label",id:`${e}-mount`,text:""},...o()]}),c=Xd(u(),Vi),p=()=>{for(const[m,h]of Object.entries(d)){const x=c.el.querySelector(`[data-nc-id="${m}"]`);x&&x.nextSibling!==h&&x.after(h)}};return p(),{handle:c,mount:s,update(){c.update(u()),p()}}}const Cu=()=>G.station==="recording"?Ca.name:Zt.find(e=>e.id===G.station)?.name??G.custom.toUpperCase(),za=window.matchMedia(wu).matches;za&&jd(["station","signals"],Vi);const Ba=Na("station","Station",()=>ue.state==="live"?`${ue.station?.sta??Cu()} · live`:ue.recorded?"recorded":ue.state),Pa=Na("signals","Signals",()=>$e===null?"Energy —":`Energy ${$e.toFixed(2)}`),at=L("select",{class:"nc-select",id:"aria-station","data-aria-id":"station"});for(const e of Zt)at.append(L("option",{value:e.id},e.note?`${e.name} · ${e.note}`:e.name));at.append(L("option",{value:"custom"},"Other station…"),L("option",{value:"recording"},Ca.name));at.addEventListener("change",()=>ze({...G,station:at.value},!0));const gt=L("input",{class:"nc-field-input aria-custom",id:"aria-custom",type:"text",spellcheck:"false",autocomplete:"off",placeholder:"NET STA LOC CHA","data-aria-id":"custom",...Ue("custom")});gt.addEventListener("change",()=>{Bi(gt.value)&&ze({...G,custom:gt.value.trim().toUpperCase()},!0)});const Qi=L("span",{class:"nc-mono aria-small aria-sub","data-aria":"code"}),Zi=L("div",{class:"aria-status",role:"status","data-aria":"status",...Ue("status")}),ra=L("p",{class:"aria-small aria-sub aria-mono","data-aria":"note"}),ia=L("canvas",{class:"aria-wave","data-aria":"wave",...Ue("wave")});Ba.mount.append(L("div",{class:"aria-field"},L("div",{class:"aria-row-between"},Wt("Station","station","aria-station"),Qi),at),L("div",{class:"aria-field","data-aria":"custom-row"},Wt("Network station location channel","custom","aria-custom"),gt),Zi,ra,L("div",{class:"aria-field"},ia,L("div",{class:"aria-row-between aria-small aria-sub aria-mono aria-ends"},L("span",{},"−10 min"),L("span",{},"the line is where ARIA plays · the shaded slice is the table"),L("span",{},"now"))));const la=L("canvas",{class:"aria-cycle","data-aria":"table",...Ue("table")}),Ji=L("span",{class:"aria-small aria-sub aria-mono","data-aria":"to"}),el=L("span",{class:"aria-energy-val","data-aria":"energy"},"—"),tl=L("i",{}),nl=L("div",{class:"aria-meter",role:"meter","aria-label":"Energy","aria-valuemin":"0","aria-valuemax":"1","data-aria":"meter"},tl),sa=L("canvas",{class:"aria-history","data-aria":"history"}),Ra=qd({id:"aria-smoothing",label:"Smoothing",min:Ii,max:Hi,step:.1,value:G.smoothing,taper:"time",format:e=>`${e.toFixed(1)} s`,onInput:e=>ze({...G,smoothing:Math.round(e*10)/10},!1)});Ra.el.setAttribute(xt,Sa("smoothing"));Pa.mount.append(L("div",{class:"aria-field"},L("div",{class:"aria-row-between"},Wt("Ground table","table"),Ji),la,L("div",{class:"aria-row-between aria-small aria-sub aria-mono"},L("span",{},"256 samples · mirrored"),L("span",{},"5 shapes a second"))),L("div",{class:"aria-field"},L("div",{class:"aria-row-between"},Wt("Energy","energy"),el),nl,sa,L("div",{class:"aria-row-between aria-small aria-sub aria-mono"},L("span",{},"−10 min"),L("span",{},"now"))),Ra.el,L("p",{class:"aria-small aria-sub aria-mono"},"Runs whether the Studio is playing or stopped."));const Tu=()=>G.motion,pe=pu({win:window,settings:Tu,save:e=>ze({...G,motion:e},!1),send:je,sourceId:()=>me?.id??At,ctxNow:na,listeners:()=>me?me.demand().motionNames??[]:null,held:()=>G.hold,onState:()=>{je(qa()),Ia()},help:Ue,studioUrl:"netcomposer.art/studio",sceneName:()=>{try{const e=window.parent!==window?window.parent.document.querySelector("input.scene-name"):null;return e&&"value"in e?String(e.value??""):""}catch{return""}}}),Lu={off:"off",blocked:"blocked",live:"live",paused:"paused",none:"no sensor"},yt=Na("phone","My phone",()=>Lu[pe.state()]??"",()=>[{type:"group",id:"aria-motion-more",title:"More",summary:Fu(),controls:[{type:"slider",id:"aria-motion-smooth",label:"Smooth",min:0,max:100,step:1,value:Math.round(G.motion.smooth*100),valueText:`${Math.round(G.motion.smooth*100)}%`,onChange:e=>ze({...G,motion:{...G.motion,smooth:e/100}},!1)},{type:"label",id:"phone-more-mount",text:""}]},{type:"label",id:"phone-foot-mount",text:""}],{"phone-more-mount":pe.more,"phone-foot-mount":pe.foot},pe.body,()=>[{type:"choice",id:"aria-motion-via",label:"Motion from",value:pe.via(),options:[{value:"device",label:"This device"},{value:"remote",label:"A phone with this Studio"}],onChange:e=>{pe.setVia(e==="remote"?"remote":"device"),Ia()}}]);function Fu(){const e=G.motion;return`Smooth ${Math.round(e.smooth*100)}% · ${e.centredAt?"centred":"not centred"} · ${e.invertX&&e.invertY?"invert X and Y":e.invertX?"invert X":e.invertY?"invert Y":"invert off"}`}yt.handle.el.querySelector('[data-nc-id="aria-motion-smooth"]')?.setAttribute(xt,Sa("motion:smooth"));Kd(Xi,[Ba.handle,Pa.handle,yt.handle],"adjacent");za&&(yt.handle.el.dataset.ncShade="1");function al(){const e=ue,t=e.recorded&&e.state!=="live"?"RECORDED":e.state.toUpperCase(),a=[L("span",{class:`aria-word aria-${e.state}`,"data-state":e.state},L("i",{class:"aria-dot"}),t)];e.station?.rate&&a.push(L("span",{class:"aria-sub"},`${e.station.rate} samples/s`)),e.newestAgeSec!==null&&a.push(L("span",{},`newest ${Mn(e.newestAgeSec)} ago`)),e.behindSec!==null&&a.push(L("span",{"data-aria":"behind"},`playing ${Mn(e.behindSec)} behind now`)),e.state==="offline"&&e.retryAt&&a.push(L("span",{class:"aria-sub"},`retry ${Mn(Math.max(0,(e.retryAt-Date.now())/1e3))}`)),Zi.replaceChildren(...a),ra.textContent=e.note,ra.hidden=!e.note,Qi.textContent=e.station?[e.station.net,e.station.sta,e.station.loc,e.station.cha].join("."):"",Ki.textContent=Ta(e.station?.net??"IU"),Ba.update()}function ol(){const e=me?.demand();Ji.textContent=e?.names.length?`to ${e.names.join(", ")}`:Ne?"no instrument listens yet":"standalone"}function rl(){at.value=G.station,gt.value=G.custom,ot.querySelector('[data-aria="custom-row"]').hidden=G.station!=="custom",oa.setAttribute("aria-pressed",String(G.hold)),oa.classList.toggle("aria-held",G.hold),Ra.set(G.smoothing),al(),ol(),Ia()}function Ia(){yt.update();const e=yt.handle.el.querySelector('[data-nc-id="aria-motion-more"]'),t=pe.state();e&&(e.hidden=t!=="live"&&t!=="paused"),pe.paint()}const De=e=>getComputedStyle(ot).getPropertyValue(e).trim();function Ha(e){if(document.visibilityState==="hidden")return null;const t=e.getBoundingClientRect();if(!t.width||!t.height)return null;const a=window.devicePixelRatio||1,o=Math.round(t.width*a),r=Math.round(t.height*a);(e.width!==o||e.height!==r)&&(e.width=o,e.height=r);const i=e.getContext("2d");return i?.clearRect(0,0,o,r),i}function il(){const e=Ha(ia);if(!e||!be)return;const{width:t,height:a}=ia,o=be.min.length;e.fillStyle=De("--nc-ui-divider");for(let r=1;r<5;r++)e.fillRect(Math.round(r*t/5),0,1,a);if(Number.isFinite(be.playhead)){const r=be.playhead*t;e.globalAlpha=.14,e.fillStyle=De("--aria-magma"),e.fillRect(r-be.window*t,0,Math.max(1,be.window*t),a),e.globalAlpha=1}e.fillStyle=De("--aria-magma");for(let r=0;r<o;r++){const i=Math.floor(r/o*t),l=a/2-be.max[r]*(a/2-2),s=a/2-be.min[r]*(a/2-2);e.fillRect(i,l,Math.max(1,Math.ceil(t/o)),Math.max(1,s-l))}Number.isFinite(be.playhead)&&(e.fillStyle=De("--nc-ui-accent"),e.fillRect(Math.round(be.playhead*t)-1,0,2,a))}function ll(){const e=Ha(la);if(!e||!pt)return;const{width:t,height:a}=la;e.fillStyle=De("--nc-ui-divider"),e.fillRect(0,Math.round(a/2),t,1),e.strokeStyle=De("--aria-magma"),e.lineWidth=1.5*(window.devicePixelRatio||1),e.beginPath();for(let o=0;o<pt.length;o+=4){const r=o/pt.length*t,i=a/2-pt[o]*(a/2-3);o?e.lineTo(r,i):e.moveTo(r,i)}e.stroke()}function sl(){el.textContent=$e===null?"—":$e.toFixed(2),tl.style.width=`${Math.round(($e??0)*100)}%`,nl.setAttribute("aria-valuenow",$e===null?"0":$e.toFixed(2)),Pa.update();const e=Ha(sa);if(!e)return;const{width:t,height:a}=sa;e.fillStyle=De("--nc-ui-divider"),e.fillRect(0,Math.round(a/2),t,1),Je.length&&(e.beginPath(),Je.forEach((o,r)=>{const i=(600-Je.length+r)/599*t,l=a-o*a;r?e.lineTo(i,l):e.moveTo(i,l)}),e.strokeStyle=De("--aria-magma"),e.lineWidth=1.5*(window.devicePixelRatio||1),e.stroke())}window.addEventListener("resize",()=>{il(),ll(),sl()});Ne?.providePreset?.({format:"netcomposer.aria",version:1,get:()=>ji(G),set:e=>{const t=_i(e);t&&ze(t,t.station!==G.station||t.custom!==G.custom)}});window.addEventListener("pagehide",()=>{je($r(me?.id??At,"removed")),Ee({type:"stop"})});za&&(ot.dataset.ariaPhone="");Ee({type:"smoothing",sec:G.smoothing});Ee({type:"hold",on:G.hold});Ee({type:"speeds",speeds:Wi()});rl();pe.resume();pe.start();window.__ARIA_MOTION__=pe.debug;if(!Ne||(me?.demand().receivers??0)>0)ta();else{const e=setInterval(()=>{document.visibilityState==="visible"&&ot.getBoundingClientRect().width>0&&(clearInterval(e),ta())},1e3)}
