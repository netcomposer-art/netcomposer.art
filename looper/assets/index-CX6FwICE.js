(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&a(r)}).observe(document,{childList:!0,subtree:!0});function n(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function a(s){if(s.ep)return;s.ep=!0;const i=n(s);fetch(s.href,i)}})();function Fl(){return(performance.timeOrigin+performance.now())/1e3}var zl="nc-ui",ql={color:{paper:"#F5F5F5",ink:"#242424","ink-label":"#242424",white:"#FFFFFF",ivory:"#FBFBFB",surf:"#EAEAEA",accent:"#003153","accent-wash":"rgba(0,49,83,0.07)","astrid-orange":"#EB512E","petra-blue":"#0A94D6","olive-green":"#8A9230","hacks-grey":"#8C8C8C","lucy-purple":"#9B30FF","calliope-pink":"#FC409F","aria-magma":"#FF2A3D","vane-indigo":"#3A2FB0","layers-slate":"#6282AD","layers-mauve":"#9A7096","layers-clay":"#A87062","layers-sand":"#987B4B","ramp-1":"#B5B5B5","ramp-2":"#9E9E9E","ramp-3":"#878787","ramp-4":"#707070","ramp-5":"#5A5A5A","ramp-6":"#434343","ramp-7":"#2C2C2C","looper-gray":"#3F4448","triki-charcoal":"#2E2E2E","nyx-amber":"#BF8001","paper-bright":"#FCFCFC","accent-pad":"#1A6193","accent-velocity-min":"#477399","strip-3":"#E9E9E9","strip-4":"#E4E4E4","strip-5":"#DFDFDF","strip-6":"#DADADA","strip-7":"#D5D5D5","strip-8":"#D0D0D0","shade-1":"#F3F3F3","shade-2":"#EEEEEE","shade-3":"#E9E9E9","shade-4":"#E4E4E4","shade-5":"#FAFAFA","shade-6":"#EDEDED","shade-7":"#E0E0E0","shade-8":"#D3D3D3","sub-0":"#595959","sub-1":"#575757","sub-2":"#555555","sub-3":"#535353","sub-4":"#515151","div-0":"#DDDDDD","div-1":"#F2F2F2","div-2":"#E5E5E5","div-3":"#D8D8D8","div-4":"#CCCCCC",drawer:"#F1F1F1","mf-1":"#F2F2F2","mf-2":"#EFEFEF","mf-3":"#ECECEC","mf-4":"#E8E8E8","skeleton-hi":"#F0F0F0","map-off":"#9F9F9F",red:"hsl(8 55% 44%)","red-soft":"hsl(8 55% 44% / .5)","red-tension":"#A04A3F",amber:"#9A6B34","amber-stale":"hsl(38 50% 38%)",slate:"#56688C",plum:"#774A84","filter-blue":"#3E6FB0","filter-accent":"#315873","filter-red":"#B8443A","eq-blue-gray":"#B3C2D2","tw-gray-50":"oklch(98.5% 0.002 247.839)","tw-gray-100":"oklch(96.7% 0.003 264.542)","tw-gray-600":"oklch(44.6% 0.03 256.802)","tw-gray-700":"oklch(37.3% 0.034 259.733)","tw-gray-800":"oklch(27.8% 0.033 256.848)","tw-gray-900":"oklch(21% 0.034 264.665)","tw-red-500":"oklch(63.7% 0.237 25.331)","tw-red-600":"oklch(57.7% 0.245 27.325)","tw-red-700":"oklch(50.5% 0.213 27.518)","tw-red-50":"oklch(97.1% 0.013 17.38)","tw-red-300":"oklch(80.8% 0.114 19.571)","tw-red-400":"oklch(70.4% 0.191 22.216)",black:"#000000"}},ks={"surface-page":"#F5F5F5",text:"#242424","text-sub":"#595959","brand-ink":"#2E2E2E",divider:"#DDDDDD","surface-raised":"#EAEAEA",accent:"#003153","accent-tint":"#D8DDE2","accent-soft":"rgba(0,49,83,0.1)","accent-faint":"rgba(0,49,83,0.35)","on-accent":"#F5F5F5",danger:"hsl(8 55% 44%)","danger-soft":"hsl(8 55% 44% / .5)",warning:"#9A6B34","warning-text":"hsl(38 50% 38%)","module-bg-adjacent-1":"#F3F3F3","module-bg-adjacent-2":"#EEEEEE","module-bg-adjacent-3":"#E9E9E9","module-bg-adjacent-4":"#E4E4E4","module-bg-stack-1":"#FAFAFA","module-bg-stack-2":"#EDEDED","module-bg-stack-3":"#E0E0E0","module-bg-stack-4":"#D3D3D3","module-sub-stack-1":"#575757","module-sub-stack-2":"#555555","module-sub-stack-3":"#535353","module-sub-stack-4":"#515151","module-div-stack-1":"#F2F2F2","module-div-stack-2":"#E5E5E5","module-div-stack-3":"#D8D8D8","module-div-stack-4":"#CCCCCC","module-pad":"24px","module-pad-y-desktop":"28px","module-pad-x-desktop":"32px","module-pad-x-slim":"14px","module-slim-column":"120px","stack-card-pad-y":"20px","section-gap":"48px","section-rule-gap":"40px","font-ui":"'Inter', 'Geist', sans-serif","font-readout":"'IBM Plex Mono', monospace","title-size":"24px","title-size-slim":"18px","title-weight":"400","title-tracking":"-.01em","label-size":"11px","label-weight":"500","label-tracking":".14em","readout-size":"12px","readout-size-small":"11px","body-size":"13px","slider-track":"#DDDDDD","slider-progress":"#003153","slider-thumb":"#242424","slider-thumb-size":"11px","focus-ring":"#003153",playhead:"#003153","playhead-width":"2px","playhead-offset":"1px","slot-size":"14px","slot-span":"60px","slot-block":"48px","beat-gap":"8px","row-inset":"8px","marker-width":"4px","slot-radius":"2px","slot-gap":"2px","slot-font-size":"9px","slot-filled-bg":"#EAEAEA","slot-active-bg":"#003153","slot-active-ink":"#F5F5F5","slot-dot":"3px","slot-dot-playing":"5px","sparkle-size":"14px","sparkle-icon-size":"12px","label-on-fill-dark":"#242424","label-on-fill-light":"#FFFFFF","skeleton-highlight":"#F0F0F0","transition-feedback":".15s","motion-fade":".2s","motion-fade-easing":"ease","motion-fade-out":".25s","motion-fade-out-easing":"ease-out","motion-slide":".22s","motion-slide-easing":"ease-out","motion-press-easing":"ease-out","motion-thumb":".15s","motion-thumb-easing":"ease","motion-meter-rise":"0s","motion-meter-fall":".2s","motion-meter-easing":"linear","motion-meter-hold":"1.5s","meter-fill":"#1A6193","meter-peak":"rgba(26,97,147,0.4)","meter-hold-mark":"#003153","meter-clip":"hsl(8 55% 44%)","meter-track":"#DDDDDD","meter-width":"8px","clip-size":"6px","fx-level-bar":"3px","fx-level-height":"20px","fx-level-fold-length":"48px","fx-level-in":"#1A6193","fx-level-out":"#003153","fx-level-hot":"#EB512E","fader-height":"148px","fader-cap-width":"28px","fader-cap-height":"14px","fader-cap":"#242424","fader-cap-line":"#F5F5F5","fader-cap-master":"#003153","strip-bg":"#F3F3F3","strip-alt-bg":"#EEEEEE","strip-shade-1":"#F3F3F3","strip-shade-2":"#EEEEEE","strip-shade-3":"#E9E9E9","strip-shade-4":"#E4E4E4","strip-shade-5":"#DFDFDF","strip-shade-6":"#DADADA","strip-shade-7":"#D5D5D5","strip-shade-8":"#D0D0D0","strip-divider":"#DDDDDD","strip-hacks-text":"#8C8C8C","fader-track":"rgba(36,36,36,0.25)","strip-width":"88px","strip-width-master":"112px","fx-card-width":"232px","strip-fold-width":"40px","eq-graph-height":"168px","eq-graph-height-max":"248px","level-steps-height":"96px","level-steps-height-max":"192px","level-steps-curve":"#003153","level-steps-bar":"rgba(0,49,83,0.14)","level-steps-free":"#56688C","eq-node-size":"8px","eq-graph-bg":"#FCFCFC","eq-curve":"#003153","eq-fill":"#3E6FB0","eq-grid":"#DDDDDD","eq-spectrum":"#56688C","eq-band-1":"#8A9230","eq-band-2":"#EB512E","eq-band-3":"#0A94D6","eq-band-4":"#9B30FF","eq-band-5":"#BF8001","eq-panel-layer":"10","fx-fold-width":"120px","fx-fold-width-slim":"60px","head-margin-compact":"12px","scale-size":"9px","focus-width":"1px","focus-width-strong":"2px","target-min":"44px","target-min-coarse":"44px",hairline:"1px","rule-strong":"2px","trigger-dot":"6px","filter-lowpass":"#3E6FB0","filter-highpass":"#315873","filter-bandpass":"#B8443A","curve-stroke":"1.5","trace-stroke":"1.25","grid-stroke":"1","toast-bg":"#242424","toast-text":"#F5F5F5","toast-action":"#FFFFFF","toast-font-size":"12px","toast-pad-x":"16px","toast-gap":"8px","toast-radius":"2px","toast-offset":"16px","toast-anchor-gap":"8px","toast-target":"44px","move-size":"32px","move-icon":"16px","move-gap":"4px","move-row-gap":"8px","move-label-width":"64px","on-danger":"#F5F5F5","dialog-scrim":"rgba(36,36,36,0.35)","fill-rack":"#E2E2E2","fill-panel":"#FCFCFC","fill-cell":"#E4E4E4","fill-radius":"6px","fill-cell-radius":"3px","fill-gutter":"4px","dialog-width":"320px","dialog-pad":"16px","dialog-gap":"12px","dialog-button-gap":"8px","dialog-radius":"2px","dialog-leading":"1.35","module-gap":"8px","control-gap":"4px","header-gap":"12px","head-margin":"32px","name-width":"48px","slider-pitch":"20px","knob-size":"20px","display-height":"96px","button-tracking":".2em","button-pad-y":"12px","fx-name-weight":"700","label-leading":"1.35","motion-press":".1s","control-weight":"400","tab-size":"12px","tab-pad-y":"6px","tab-mark":"2px","select-pad-end":"18px","select-mark":"8px","select-mark-h":"4px","select-mark-inset":"3px","page-head-layer":"20","page-head-bg":"#FCFCFC","instrument-astrid":"#EB512E","instrument-petra":"#0A94D6","instrument-olive":"#8A9230","instrument-lucy":"#9B30FF","instrument-nyx":"#BF8001","instrument-calliope":"#FC409F","instrument-looper":"#3F4448","slider-ramp-1":"#B5B5B5","slider-ramp-2":"#9E9E9E","slider-ramp-3":"#878787","slider-ramp-4":"#707070","slider-ramp-5":"#5A5A5A","slider-ramp-6":"#434343","slider-ramp-7":"#2C2C2C","instrument-vane":"#3A2FB0","instrument-aria":"#FF2A3D","layer-1":"#6282AD","layer-2":"#9A7096","layer-3":"#A87062","layer-4":"#987B4B","page-title-size":"15px","page-title-tracking":".28em","page-sub-size":"14px","page-sub-gap":"8px","page-action-gap":"24px","page-pad-x":"24px","page-pad-x-md":"48px","page-pad-x-xl":"64px","page-pad-y":"32px","page-pad-y-md":"48px","page-head-gap":"32px","page-head-gap-md":"48px","page-body-gap":"16px","page-body-gap-lg":"48px"},Ln={synth:{"key-white":"#FBFBFB","key-black":"#242424","key-hint-on-dark":"#F5F5F5","key-on":"#1A6193","key-held-base":"#FFFFFF","keybed-height":"64px","curve-label-font":"monospace","curve-label-size":"8px","slim-curve-width":"48px"},meaning:{"area-1":"#F2F2F2","area-2":"#EFEFEF","area-3":"#ECECEC","area-4":"#E8E8E8",intimacy:"#003153",energy:"#9A6B34",tension:"#A04A3F",ambiguity:"#56688C",movement:"#774A84",highlight:"rgba(0,49,83,0.07)"},situation:{"drawer-bg":"#F1F1F1","drawer-width":"600px","map-marker-off":"#9F9F9F","chart-tick-size":"10px","chart-tooltip-size":"11px"},rhythm:{"step-cell-off":"#F5F5F5","step-cell-on":"#1A6193","step-cell-ink":"#F5F5F5","step-cell-accent":"#242424","step-cell-size":"14px","step-gap":"2px",playhead:"#003153","track-mute":"#595959","track-solo":"#003153","velocity-bar":"#003153","velocity-min":"#477399","velocity-max":"#003153","accent-mark":"#F5F5F5","accent-mark-size":"3px","step-mark-size":"9px","step-mark-inset":"2px","bar-accent":"#242424","lane-1":"#242424","lane-2":"#003153","lane-3":"#9A6B34","lane-4":"#595959","sparkle-gap":"6px","morph-max":"40px","morph-min":"24px","morph-readout":"34px","brand-size":"15px","brand-tracking":".28em","brand-weight":"500","brand-sub-size":"14px","brand-sub-gap":"8px"}},Dl={"surprise-fill":"#EAEAEA","surprise-ink":"#242424","surprise-on":"#003153","surprise-on-ink":"#F5F5F5","velocity-fill":"#1A6193"},Ue={"label-min-contrast":4.5,"surprise-saturation":[.85,1],"surprise-lightness":[.5,.6],"surprise-min-hue-gap":60,"surprise-on-lightness":.27,"surprise-on-max-saturation":.75,"velocity-range":[.05,1],"toast-duration":5500},Bl={light:{color:ql.color,semantic:ks,component:Ln,runtime:Dl},dark:{color:{paper:"#1E1D1C",ink:"#E8E7E6","ink-label":"#242424",white:"#FFFFFF",ivory:"#CFCECD",surf:"#4C4B4A",accent:"#77B5E2","accent-wash":"rgba(119,181,226,0.07)","astrid-orange":"#EB512E","petra-blue":"#5AC4F7","olive-green":"#9CA536","hacks-grey":"#8C8C8C","lucy-purple":"#B566FF","calliope-pink":"#FD7CBD","aria-magma":"#FF2A3D","vane-indigo":"#8F86F0","layers-slate":"#87A7D0","layers-mauve":"#BE95BA","layers-clay":"#CC9587","layers-sand":"#BCA072","ramp-1":"#5C5C5C","ramp-2":"#707070","ramp-3":"#868686","ramp-4":"#9C9C9C","ramp-5":"#B3B3B3","ramp-6":"#C9C9C9","ramp-7":"#E0E0E0","looper-gray":"#A9AFB4","triki-charcoal":"#BFBEBD","nyx-amber":"#FEAA02","paper-bright":"#1A1918","accent-pad":"#4B91C3","accent-velocity-min":"#5A8FB5","strip-3":"#343332","strip-4":"#373635","strip-5":"#3A3938","strip-6":"#3D3C3B","strip-7":"#403F3E","strip-8":"#434241","shade-1":"#272625","shade-2":"#302F2E","shade-3":"#393837","shade-4":"#424140","shade-5":"#191817","shade-6":"#262524","shade-7":"#333231","shade-8":"#403F3E","sub-0":"#AFAEAD","sub-1":"#AFAEAD","sub-2":"#939291","sub-3":"#A1A09F","sub-4":"#B1B0AF","div-0":"#4F4E4D","div-1":"#242322","div-2":"#31302F","div-3":"#3E3D3C","div-4":"#4B4A49",drawer:"#222120","mf-1":"#21201F","mf-2":"#242322","mf-3":"#272625","mf-4":"#2B2A29","skeleton-hi":"#292827","map-off":"#6F6E6D",red:"#DD7D6E","red-soft":"rgba(221, 125, 110, 0.5)","red-tension":"#D18075",amber:"#CC985C","amber-stale":"#D3AC69",slate:"#90A0C1",plum:"#BB93C8","filter-blue":"#6E9CD8","filter-accent":"#6597BA","filter-red":"#DC746A","eq-blue-gray":"#B3C2D2","tw-gray-50":"#1B1A19","tw-gray-100":"#232221","tw-gray-600":"#A6A5A4","tw-gray-700":"#BFBEBD","tw-gray-800":"#D5D4D3","tw-gray-900":"#E8E7E6","tw-red-500":"#ED645A","tw-red-600":"#EB7870","tw-red-700":"#EA8C86","tw-red-50":"#351E1D","tw-red-300":"#853832","tw-red-400":"#CC3D33",black:"#000000"},semantic:{"surface-page":"#1E1D1C",text:"#E8E7E6","text-sub":"#AFAEAD","brand-ink":"#BFBEBD",divider:"#4F4E4D","surface-raised":"#4C4B4A",accent:"#77B5E2","accent-tint":"#292F34","accent-soft":"rgba(119,181,226,0.1)","accent-faint":"rgba(119,181,226,0.35)","on-accent":"#1E1D1C",danger:"#DD7D6E","danger-soft":"rgba(221, 125, 110, 0.5)",warning:"#CC985C","warning-text":"#D3AC69","module-bg-adjacent-1":"#272625","module-bg-adjacent-2":"#302F2E","module-bg-adjacent-3":"#393837","module-bg-adjacent-4":"#424140","module-bg-stack-1":"#191817","module-bg-stack-2":"#262524","module-bg-stack-3":"#333231","module-bg-stack-4":"#403F3E","module-sub-stack-1":"#AFAEAD","module-sub-stack-2":"#939291","module-sub-stack-3":"#A1A09F","module-sub-stack-4":"#B1B0AF","module-div-stack-1":"#242322","module-div-stack-2":"#31302F","module-div-stack-3":"#3E3D3C","module-div-stack-4":"#4B4A49","module-pad":"24px","module-pad-y-desktop":"28px","module-pad-x-desktop":"32px","module-pad-x-slim":"14px","module-slim-column":"120px","stack-card-pad-y":"20px","section-gap":"48px","section-rule-gap":"40px","font-ui":"'Inter', 'Geist', sans-serif","font-readout":"'IBM Plex Mono', monospace","title-size":"24px","title-size-slim":"18px","title-weight":"400","title-tracking":"-.01em","label-size":"11px","label-weight":"500","label-tracking":".14em","readout-size":"12px","readout-size-small":"11px","body-size":"13px","slider-track":"#4F4E4D","slider-progress":"#77B5E2","slider-thumb":"#E8E7E6","slider-thumb-size":"11px","focus-ring":"#77B5E2",playhead:"#77B5E2","playhead-width":"2px","playhead-offset":"1px","slot-size":"14px","slot-span":"60px","slot-block":"48px","beat-gap":"8px","row-inset":"8px","marker-width":"4px","slot-radius":"2px","slot-gap":"2px","slot-font-size":"9px","slot-filled-bg":"#4C4B4A","slot-active-bg":"#77B5E2","slot-active-ink":"#1E1D1C","slot-dot":"3px","slot-dot-playing":"5px","sparkle-size":"14px","sparkle-icon-size":"12px","label-on-fill-dark":"#242424","label-on-fill-light":"#FFFFFF","skeleton-highlight":"#292827","transition-feedback":".15s","motion-fade":".2s","motion-fade-easing":"ease","motion-fade-out":".25s","motion-fade-out-easing":"ease-out","motion-slide":".22s","motion-slide-easing":"ease-out","motion-press-easing":"ease-out","motion-thumb":".15s","motion-thumb-easing":"ease","motion-meter-rise":"0s","motion-meter-fall":".2s","motion-meter-easing":"linear","motion-meter-hold":"1.5s","meter-fill":"#77B5E2","meter-peak":"rgba(75,145,195,0.4)","meter-hold-mark":"#77B5E2","meter-clip":"#DD7D6E","meter-track":"#4F4E4D","meter-width":"8px","clip-size":"6px","fx-level-bar":"3px","fx-level-height":"20px","fx-level-fold-length":"48px","fx-level-in":"#4B91C3","fx-level-out":"#77B5E2","fx-level-hot":"#EB512E","fader-height":"148px","fader-cap-width":"28px","fader-cap-height":"14px","fader-cap":"#E8E7E6","fader-cap-line":"#1E1D1C","fader-cap-master":"#77B5E2","strip-bg":"#272625","strip-alt-bg":"#302F2E","strip-shade-1":"#272625","strip-shade-2":"#302F2E","strip-shade-3":"#343332","strip-shade-4":"#373635","strip-shade-5":"#3A3938","strip-shade-6":"#3D3C3B","strip-shade-7":"#403F3E","strip-shade-8":"#434241","strip-divider":"#4F4E4D","strip-hacks-text":"#8C8C8C","fader-track":"rgba(232,231,230,0.25)","strip-width":"88px","strip-width-master":"112px","fx-card-width":"232px","strip-fold-width":"40px","eq-graph-height":"168px","eq-graph-height-max":"248px","level-steps-height":"96px","level-steps-height-max":"192px","level-steps-curve":"#77B5E2","level-steps-bar":"rgba(119,181,226,0.14)","level-steps-free":"#90A0C1","eq-node-size":"8px","eq-graph-bg":"#1A1918","eq-curve":"#B3C2D2","eq-fill":"#B3C2D2","eq-grid":"#4F4E4D","eq-spectrum":"#90A0C1","eq-band-1":"#9CA536","eq-band-2":"#EB512E","eq-band-3":"#5AC4F7","eq-band-4":"#B566FF","eq-band-5":"#FEAA02","eq-panel-layer":"10","fx-fold-width":"120px","fx-fold-width-slim":"60px","head-margin-compact":"12px","scale-size":"9px","focus-width":"1px","focus-width-strong":"2px","target-min":"44px","target-min-coarse":"44px",hairline:"1px","rule-strong":"2px","trigger-dot":"6px","filter-lowpass":"#6E9CD8","filter-highpass":"#6597BA","filter-bandpass":"#DC746A","curve-stroke":"1.5","trace-stroke":"1.25","grid-stroke":"1","toast-bg":"#403F3E","toast-text":"#E8E7E6","toast-action":"#FFFFFF","toast-font-size":"12px","toast-pad-x":"16px","toast-gap":"8px","toast-radius":"2px","toast-offset":"16px","toast-anchor-gap":"8px","toast-target":"44px","move-size":"32px","move-icon":"16px","move-gap":"4px","move-row-gap":"8px","move-label-width":"64px","on-danger":"#1E1D1C","dialog-scrim":"rgba(0,0,0,0.55)","fill-rack":"#141312","fill-panel":"#2C2B2A","fill-cell":"#383736","fill-radius":"6px","fill-cell-radius":"3px","fill-gutter":"4px","dialog-width":"320px","dialog-pad":"16px","dialog-gap":"12px","dialog-button-gap":"8px","dialog-radius":"2px","dialog-leading":"1.35","module-gap":"8px","control-gap":"4px","header-gap":"12px","head-margin":"32px","name-width":"48px","slider-pitch":"20px","knob-size":"20px","display-height":"96px","button-tracking":".2em","button-pad-y":"12px","fx-name-weight":"700","label-leading":"1.35","motion-press":".1s","control-weight":"400","tab-size":"12px","tab-pad-y":"6px","tab-mark":"2px","select-pad-end":"18px","select-mark":"8px","select-mark-h":"4px","select-mark-inset":"3px","page-head-layer":"20","page-head-bg":"#1A1918","instrument-astrid":"#EB512E","instrument-petra":"#5AC4F7","instrument-olive":"#9CA536","instrument-lucy":"#B566FF","instrument-nyx":"#FEAA02","instrument-calliope":"#FD7CBD","instrument-looper":"#A9AFB4","slider-ramp-1":"#5C5C5C","slider-ramp-2":"#707070","slider-ramp-3":"#868686","slider-ramp-4":"#9C9C9C","slider-ramp-5":"#B3B3B3","slider-ramp-6":"#C9C9C9","slider-ramp-7":"#E0E0E0","instrument-vane":"#8F86F0","instrument-aria":"#FF2A3D","layer-1":"#87A7D0","layer-2":"#BE95BA","layer-3":"#CC9587","layer-4":"#BCA072","page-title-size":"15px","page-title-tracking":".28em","page-sub-size":"14px","page-sub-gap":"8px","page-action-gap":"24px","page-pad-x":"24px","page-pad-x-md":"48px","page-pad-x-xl":"64px","page-pad-y":"32px","page-pad-y-md":"48px","page-head-gap":"32px","page-head-gap-md":"48px","page-body-gap":"16px","page-body-gap-lg":"48px"},component:{synth:{"key-white":"#CFCECD","key-black":"#0F0E0D","key-hint-on-dark":"#E8E7E6","key-on":"#4B91C3","key-held-base":"#FFFFFF","keybed-height":"64px","curve-label-font":"monospace","curve-label-size":"8px","slim-curve-width":"48px"},meaning:{"area-1":"#21201F","area-2":"#242322","area-3":"#272625","area-4":"#2B2A29",intimacy:"#77B5E2",energy:"#CC985C",tension:"#D18075",ambiguity:"#90A0C1",movement:"#BB93C8",highlight:"rgba(119,181,226,0.07)"},situation:{"drawer-bg":"#222120","drawer-width":"600px","map-marker-off":"#6F6E6D","chart-tick-size":"10px","chart-tooltip-size":"11px"},rhythm:{"step-cell-off":"#1E1D1C","step-cell-on":"#4B91C3","step-cell-ink":"#1E1D1C","step-cell-accent":"#E8E7E6","step-cell-size":"14px","step-gap":"2px",playhead:"#77B5E2","track-mute":"#AFAEAD","track-solo":"#77B5E2","velocity-bar":"#77B5E2","velocity-min":"#5A8FB5","velocity-max":"#77B5E2","accent-mark":"#1E1D1C","accent-mark-size":"3px","step-mark-size":"9px","step-mark-inset":"2px","bar-accent":"#E8E7E6","lane-1":"#E8E7E6","lane-2":"#77B5E2","lane-3":"#CC985C","lane-4":"#AFAEAD","sparkle-gap":"6px","morph-max":"40px","morph-min":"24px","morph-readout":"34px","brand-size":"15px","brand-tracking":".28em","brand-weight":"500","brand-sub-size":"14px","brand-sub-gap":"8px"}},runtime:{"surprise-fill":"#4C4B4A","surprise-ink":"#E8E7E6","surprise-on":"#77B5E2","surprise-on-ink":"#1E1D1C","velocity-fill":"#4B91C3"}}},ao=[{id:"prussian",name:"Prussian",about:"True greys and Prussian blue.",default:!0,swatch:{light:{paper:"#F5F5F5",surf:"#EAEAEA",accent:"#003153"},dark:{paper:"#1E1D1C",surf:"#4C4B4A",accent:"#77B5E2"}}},{id:"graphite",name:"Graphite",about:"Pure mono: only the instruments carry colour.",swatch:{light:{paper:"#F5F5F5",surf:"#EAEAEA",accent:"#2E2E2E"},dark:{paper:"#1D1D1D",surf:"#4B4B4B",accent:"#D9D9D9"}}},{id:"oxide",name:"Oxide",about:"Warm stone grey with a tape-oxide brown accent.",swatch:{light:{paper:"#F7F5F3",surf:"#ECE9E7",accent:"#5E3420"},dark:{paper:"#211C18",surf:"#504A45",accent:"#C9997A"}}},{id:"steel",name:"Steel",about:"Cool charcoal with a steel-blue accent.",swatch:{light:{paper:"#F3F5F8",surf:"#E8EAED",accent:"#2F5878"},dark:{paper:"#181E24",surf:"#454C54",accent:"#8FB4D6"}}},{id:"verdigris",name:"Verdigris",about:"Cool blue-grey like weathered copper, with a deep teal accent.",swatch:{light:{paper:"#F2F6F7",surf:"#E6EBEC",accent:"#0C4C56"},dark:{paper:"#161F21",surf:"#434E4F",accent:"#60B0BE"}}}],it=e=>`--${zl}-${e}`,$i="data-nc-theme",so="nc-ui-theme-change",Il="(prefers-color-scheme: dark)",ki=e=>e?.documentElement??null,Ei=e=>e?.defaultView?.matchMedia?.(Il)??null,Rl=e=>e==="light"||e==="dark"?e:"system";function jl(e=globalThis.document){return Rl(ki(e)?.getAttribute($i))}function Pa(e=globalThis.document){let t=jl(e);return t!=="system"?t:Ei(e)?.matches?"dark":"light"}var oo="data-nc-skin";(ao.find(e=>e.default)??ao[0])?.id;function Ai(e,t=globalThis.document){let n=ki(t);if(!n)return()=>{};let a=()=>`${Pa(t)} ${n.getAttribute(oo)??""}`,s=a(),i=()=>{let d=a();d!==s&&(s=d,e(Pa(t)))},r=t.defaultView?.MutationObserver,l=r?new r(i):null;l?.observe(n,{attributes:!0,attributeFilter:[$i,oo]});let c=Ei(t);return c?.addEventListener?.("change",i),t.addEventListener(so,i),()=>{l?.disconnect(),c?.removeEventListener?.("change",i),t.removeEventListener(so,i)}}var Fa=ks["label-on-fill-dark"],io=ks["label-on-fill-light"],Ol=Ue["label-min-contrast"],Hl=/^#[0-9a-f]{6}$/i,_l=e=>typeof e=="string"&&Hl.test(e),$n=e=>Math.round(Math.max(0,Math.min(255,e))).toString(16).padStart(2,"0");function ro(e,t,n){e=(e%360+360)%360,t=Math.max(0,Math.min(1,t)),n=Math.max(0,Math.min(1,n));let a=t*Math.min(n,1-n),s=i=>{let r=(i+e/30)%12;return n-a*Math.max(-1,Math.min(r-3,9-r,1))};return`#${$n(s(0)*255)}${$n(s(8)*255)}${$n(s(4)*255)}`}function Si(e){let[t,n,a]=[1,3,5].map(d=>parseInt(e.slice(d,d+2),16)/255),s=Math.max(t,n,a),i=Math.min(t,n,a),r=(s+i)/2,l=s-i;if(!l)return{h:0,s:0,l:r};let c=l/(1-Math.abs(2*r-1));return{h:((s===t?60*((n-a)/l%6):s===n?60*((a-t)/l+2):60*((t-n)/l+4))+360)%360,s:c,l:r}}function lo(e){let[t,n,a]=[1,3,5].map(s=>{let i=parseInt(e.slice(s,s+2),16)/255;return i<=.03928?i/12.92:((i+.055)/1.055)**2.4});return .2126*t+.7152*n+.0722*a}function za(e,t){let[n,a]=[lo(e),lo(t)].sort((s,i)=>i-s);return(n+.05)/(a+.05)}var Nn=e=>za(e,Fa)>=za(e,io)?Fa:io;function Mi(e,t,n,a=Ol){let s=ro(e,t,n),i=Nn(s)===Fa?1:-1;for(let r=0;r<40&&za(s,Nn(s))<a;r++)n+=i*.01,s=ro(e,t,n);return s}function Ul(e){let{h:t,s:n}=Si(e),a=Mi(t,Math.min(n,Ue["surprise-on-max-saturation"]),Ue["surprise-on-lightness"]);return{fill:e,ink:Nn(e),on:a,onInk:Nn(a)}}var Vl=(e,t)=>{let n=Math.abs(e-t)%360;return Math.min(n,360-n)};function Gl(e,t=Math.random){let[n,a]=Ue["surprise-saturation"],[s,i]=Ue["surprise-lightness"],r=Ue["surprise-min-hue-gap"],l=_l(e)?Si(e).h:null,c=t()*360;return l!==null&&Vl(c,l)<r&&(c=(l+r+t()*(360-2*r))%360),Mi(c,n+t()*(a-n),s+t()*(i-s))}function Wl(e){if(!e)return null;let t=Ul(e);return{[it("surprise-fill")]:t.fill,[it("surprise-ink")]:t.ink,[it("surprise-on")]:t.on,[it("surprise-on-ink")]:t.onInk}}var Kl=e=>e<=.04045?e/12.92:((e+.055)/1.055)**2.4,Yl=e=>e<=.0031308?12.92*e:1.055*e**(1/2.4)-.055;function co(e){let[t,n,a]=[1,3,5].map(l=>Kl(parseInt(e.slice(l,l+2),16)/255)),s=Math.cbrt(.4122214708*t+.5363325363*n+.0514459929*a),i=Math.cbrt(.2119034982*t+.6806995451*n+.1073969566*a),r=Math.cbrt(.0883024619*t+.2817188376*n+.6299787005*a);return[.2104542553*s+.793617785*i-.0040720468*r,1.9779984951*s-2.428592205*i+.4505937099*r,.0259040371*s+.7827717662*i-.808675766*r]}function Jl([e,t,n]){let a=(e+.3963377774*t+.2158037573*n)**3,s=(e-.1055613458*t-.0638541728*n)**3,i=(e-.0894841775*t-1.291485548*n)**3;return`#${[4.0767416621*a-3.3077115913*s+.2309699292*i,-1.2684380046*a+2.6097574011*s-.3413193965*i,-.0041960863*a-.7034186147*s+1.707614701*i].map(r=>$n(Yl(Math.max(0,Math.min(1,r)))*255)).join("")}`.toUpperCase()}var Xl=Ue["velocity-range"],Ti={min:Ln.rhythm["velocity-min"],max:Ln.rhythm["velocity-max"]},po=Object.fromEntries(Object.entries(Bl).map(([e,t])=>[e,{min:t.component.rhythm["velocity-min"],max:t.component.rhythm["velocity-max"],ink:t.component.rhythm["step-cell-ink"]}]));function Ql(e,t=Ti){let[n,a]=Xl,s=Number.isFinite(e)?Math.max(n,Math.min(a,e)):n,i=(s-n)/(a-n),r=t.ink??Ln.rhythm["step-cell-ink"];if(i<=0)return{velocity:s,t:0,fill:t.min.toUpperCase(),ink:r};if(i>=1)return{velocity:s,t:1,fill:t.max.toUpperCase(),ink:r};let l=co(t.min),c=co(t.max);return{velocity:s,t:i,fill:Jl(l.map((d,p)=>d+(c[p]-d)*i)),ink:r}}function uo(e,t=Ti){return{[it("velocity-fill")]:Ql(e,t).fill}}var Zl={renames:[{old:"--nc-ui-key-white",new:"--nc-synth-key-white",js_old:"semantic['key-white']",js_new:"component.synth['key-white']"},{old:"--nc-ui-key-black",new:"--nc-synth-key-black",js_old:"semantic['key-black']",js_new:"component.synth['key-black']"},{old:"--nc-ui-key-hint-on-dark",new:"--nc-synth-key-hint-on-dark",js_old:"semantic['key-hint-on-dark']",js_new:"component.synth['key-hint-on-dark']"},{old:"--nc-ui-key-held-base",new:"--nc-synth-key-held-base",js_old:"semantic['key-held-base']",js_new:"component.synth['key-held-base']"},{old:"--nc-ui-keybed-height",new:"--nc-synth-keybed-height",js_old:"semantic['keybed-height']",js_new:"component.synth['keybed-height']"},{old:"--nc-ui-font-curve-label",new:"--nc-synth-curve-label-font",js_old:"semantic['font-curve-label']",js_new:"component.synth['curve-label-font']"},{old:"--nc-ui-curve-label-size",new:"--nc-synth-curve-label-size",js_old:"semantic['curve-label-size']",js_new:"component.synth['curve-label-size']"},{old:"--nc-ui-slim-curve-width",new:"--nc-synth-slim-curve-width",js_old:"semantic['slim-curve-width']",js_new:"component.synth['slim-curve-width']"},{old:"--nc-ui-meaning-area-1",new:"--nc-meaning-area-1",js_old:"semantic['meaning-area-1']",js_new:"component.meaning['area-1']"},{old:"--nc-ui-meaning-area-2",new:"--nc-meaning-area-2",js_old:"semantic['meaning-area-2']",js_new:"component.meaning['area-2']"},{old:"--nc-ui-meaning-area-3",new:"--nc-meaning-area-3",js_old:"semantic['meaning-area-3']",js_new:"component.meaning['area-3']"},{old:"--nc-ui-meaning-area-4",new:"--nc-meaning-area-4",js_old:"semantic['meaning-area-4']",js_new:"component.meaning['area-4']"},{old:"--nc-ui-meaning-intimacy",new:"--nc-meaning-intimacy",js_old:"semantic['meaning-intimacy']",js_new:"component.meaning['intimacy']"},{old:"--nc-ui-meaning-energy",new:"--nc-meaning-energy",js_old:"semantic['meaning-energy']",js_new:"component.meaning['energy']"},{old:"--nc-ui-meaning-tension",new:"--nc-meaning-tension",js_old:"semantic['meaning-tension']",js_new:"component.meaning['tension']"},{old:"--nc-ui-meaning-ambiguity",new:"--nc-meaning-ambiguity",js_old:"semantic['meaning-ambiguity']",js_new:"component.meaning['ambiguity']"},{old:"--nc-ui-meaning-movement",new:"--nc-meaning-movement",js_old:"semantic['meaning-movement']",js_new:"component.meaning['movement']"},{old:"--nc-ui-meaning-highlight",new:"--nc-meaning-highlight",js_old:"semantic['meaning-highlight']",js_new:"component.meaning['highlight']"},{old:"--nc-ui-drawer-bg",new:"--nc-situation-drawer-bg",js_old:"semantic['drawer-bg']",js_new:"component.situation['drawer-bg']"},{old:"--nc-ui-drawer-width",new:"--nc-situation-drawer-width",js_old:"semantic['drawer-width']",js_new:"component.situation['drawer-width']"},{old:"--nc-ui-map-marker-off",new:"--nc-situation-map-marker-off",js_old:"semantic['map-marker-off']",js_new:"component.situation['map-marker-off']"},{old:"--nc-ui-chart-tick-size",new:"--nc-situation-chart-tick-size",js_old:"semantic['chart-tick-size']",js_new:"component.situation['chart-tick-size']"},{old:"--nc-ui-chart-tooltip-size",new:"--nc-situation-chart-tooltip-size",js_old:"semantic['chart-tooltip-size']",js_new:"component.situation['chart-tooltip-size']"}]},ec={"surface-page":"color",text:"color","text-sub":"color",divider:"color","surface-raised":"color",accent:"color","on-accent":"color",danger:"color","module-bg-adjacent-1":"color","module-bg-adjacent-2":"color","module-bg-adjacent-3":"color","module-bg-adjacent-4":"color","module-bg-stack-1":"color","module-bg-stack-2":"color","module-bg-stack-3":"color","module-bg-stack-4":"color","module-sub-stack-1":"color","module-sub-stack-2":"color","module-sub-stack-3":"color","module-sub-stack-4":"color","module-div-stack-1":"color","module-div-stack-2":"color","module-div-stack-3":"color","module-div-stack-4":"color","module-pad":"length","module-pad-y-desktop":"length","module-pad-x-desktop":"length","module-pad-x-slim":"length","module-slim-column":"length","target-min":"length","target-min-coarse":"length","stack-card-pad-y":"length","font-ui":"family","font-readout":"family","title-size":"length","title-size-slim":"length","title-weight":"other","title-tracking":"other","label-size":"length","label-weight":"other","label-tracking":"other","readout-size":"length","readout-size-small":"length","body-size":"length","slot-font-size":"length","slider-track":"color","slider-progress":"color","slider-thumb":"color","slider-thumb-size":"length","focus-ring":"color","focus-width":"length","focus-width-strong":"length",playhead:"color","playhead-width":"length","playhead-offset":"length",hairline:"length","rule-strong":"length","slot-size":"length","slot-span":"length","slot-block":"length","accent-tint":"color","accent-soft":"color","accent-faint":"color","beat-gap":"length","row-inset":"length","marker-width":"length","slot-radius":"length","slot-gap":"length","slot-filled-bg":"color","slot-active-bg":"color","slot-active-ink":"color","sparkle-size":"length","sparkle-icon-size":"length","label-on-fill-dark":"color","label-on-fill-light":"color","curve-stroke":"length","trace-stroke":"length","grid-stroke":"length","transition-feedback":"duration","motion-fade":"duration","motion-fade-out":"duration","motion-slide":"duration","motion-fade-easing":"other","motion-fade-out-easing":"other","motion-slide-easing":"other","motion-press-easing":"other","motion-thumb":"duration","motion-thumb-easing":"other","motion-meter-rise":"duration","motion-meter-fall":"duration","motion-meter-easing":"other","motion-meter-hold":"duration","meter-fill":"color","meter-peak":"color","meter-hold-mark":"color","meter-clip":"color","meter-track":"color","meter-width":"length","clip-size":"length","fx-level-bar":"length","fx-level-height":"length","fx-level-fold-length":"length","fx-level-in":"color","fx-level-out":"color","fx-level-hot":"color","fader-height":"length","fader-cap-width":"length","fader-cap-height":"length","fader-cap":"color","fader-cap-line":"color","fader-track":"color","strip-width":"length","strip-width-master":"length","scale-size":"length","fx-card-width":"length","fx-fold-width":"length","fx-fold-width-slim":"length","eq-graph-height":"length","eq-graph-height-max":"length","level-steps-height":"length","level-steps-height-max":"length","level-steps-curve":"color","level-steps-bar":"color","level-steps-free":"color","eq-node-size":"length","eq-graph-bg":"color","eq-curve":"color","eq-fill":"color","eq-grid":"color","eq-spectrum":"color","eq-band-1":"color","eq-band-2":"color","eq-band-3":"color","eq-band-4":"color","eq-band-5":"color","eq-panel-layer":"other","strip-fold-width":"length","head-margin-compact":"length","motion-press":"duration","control-weight":"other","tab-size":"length","tab-pad-y":"length","tab-mark":"length","select-pad-end":"length","select-mark":"length","select-mark-h":"length","select-mark-inset":"length","page-head-layer":"other","page-head-bg":"color","instrument-astrid":"color","instrument-petra":"color","instrument-olive":"color","instrument-lucy":"color","instrument-nyx":"color","instrument-calliope":"color","fader-cap-master":"color","strip-hacks-text":"color","strip-alt-bg":"color","strip-shade-1":"color","strip-shade-2":"color","strip-shade-3":"color","strip-shade-4":"color","strip-shade-5":"color","strip-shade-6":"color","strip-shade-7":"color","strip-shade-8":"color","strip-bg":"color","strip-divider":"color","page-title-size":"length","page-title-tracking":"other","page-sub-size":"length","page-sub-gap":"length","page-action-gap":"length","page-pad-x":"length","page-pad-x-md":"length","page-pad-x-xl":"length","page-pad-y":"length","page-pad-y-md":"length","page-head-gap":"length","page-head-gap-md":"length","page-body-gap":"length","page-body-gap-lg":"length","filter-lowpass":"color","filter-highpass":"color","filter-bandpass":"color","toast-bg":"color","toast-text":"color","toast-action":"color","toast-font-size":"length","toast-pad-x":"length","toast-gap":"length","toast-radius":"length","toast-offset":"length","toast-anchor-gap":"length","toast-target":"length","move-size":"length","move-icon":"length","move-gap":"length","move-row-gap":"length","move-label-width":"length","on-danger":"color","dialog-scrim":"color","fill-rack":"color","fill-panel":"color","fill-cell":"color","fill-radius":"length","fill-cell-radius":"length","fill-gutter":"length","dialog-width":"length","dialog-pad":"length","dialog-gap":"length","dialog-button-gap":"length","dialog-radius":"length","dialog-leading":"other","module-gap":"length","control-gap":"length","header-gap":"length","head-margin":"length","name-width":"length","slider-pitch":"length","knob-size":"length","display-height":"length","button-tracking":"other","button-pad-y":"length","fx-name-weight":"other","label-leading":"other"},tc={"step-cell-off":"color","step-cell-on":"color","step-cell-ink":"color","step-cell-accent":"color","step-cell-size":"length","step-gap":"length",playhead:"color","track-mute":"color","track-solo":"color","velocity-bar":"color","velocity-min":"color","velocity-max":"color","accent-mark":"color","accent-mark-size":"length","step-mark-size":"length","step-mark-inset":"length","bar-accent":"color","lane-1":"color","lane-2":"color","lane-3":"color","lane-4":"color","sparkle-gap":"length","morph-max":"length","morph-min":"length","morph-readout":"length","brand-size":"length","brand-tracking":"other","brand-weight":"other","brand-sub-size":"length","brand-sub-gap":"length"},nc={"surprise-fill":"color","surprise-ink":"color","surprise-on":"color","surprise-on-ink":"color","velocity-fill":"color"},Qn={};for(let[e,t]of Object.entries(ec))Qn[e]={prop:`--nc-ui-${e}`,kind:t,tier:"semantic"};for(let[e,t]of Object.entries(nc))Qn[e]={prop:`--nc-ui-${e}`,kind:t,tier:"runtime"};for(let[e,t]of Object.entries(tc))Qn[`rhythm.${e}`]={prop:`--nc-rhythm-${e}`,kind:t,tier:"rhythm"};new Map(Zl.renames.map(e=>[e.old,e.new]));function Ci(e){let t=Qn[e];if(!t)throw new Error(`Unknown token "${e}". Add it to src/alias.js.`);return t}function G(e){return Ci(e).prop}function o(e){return`var(${G(e)})`}function ac(e,t){if(!(e instanceof Element))return 0;let n=Number.parseFloat(getComputedStyle(e).getPropertyValue(G(t)));return Number.isFinite(n)?n:0}function Z(e,t){let n=Ci(t),a=e.ownerDocument??document,s=a.createElement("span");s.dataset.ncLive=t,s.style.position="absolute",s.style.pointerEvents="none";let i=`var(${n.prop})`;n.kind==="family"?s.style.fontFamily=i:n.kind==="length"||n.kind==="other"||n.kind==="duration"?s.style.paddingLeft=i:s.style.color=i,(e instanceof Element?e:a.documentElement).append(s);let r=(a.defaultView??window).getComputedStyle(s),l=n.kind==="family"?r.fontFamily:n.kind==="color"?r.color:r.paddingLeft;return s.remove(),l}function Li(e){return e==="hp"?"filter-highpass":e==="bp"?"filter-bandpass":"filter-lowpass"}function sc(e){let t=e.ownerDocument??document,n=t.createElement("span");n.style.fontFamily=o("font-ui"),n.style.fontSize=o("label-size"),n.style.fontWeight=o("label-weight"),(e instanceof Element?e:t.documentElement).append(n);let a=(t.defaultView??window).getComputedStyle(n).font;return n.remove(),a}var oc="[data-modulated], [data-modulated] *";function ia(e){let t=`${e}.nc-group[data-nc-collapse="phone"]`;return`  ${t} { display: flex; }
  ${t} > .nc-group-toggle { display: grid; }
  ${t} > .nc-group-body { display: flex; }
  ${t}[data-nc-open="false"] > .nc-group-body { display: none; }`}function ho(e){let t=`${e}.nc-stack[data-nc-layout="adjacent"]`;return`  ${t} {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(min(100%, calc(${o("module-slim-column")} * 2)), 1fr));
    align-items: start;
  }
  ${t} > .nc-module { border-inline-end: ${o("hairline")} solid ${o("divider")}; }
  /* Two rows tall as well, so the modules after it fill the column beside it before a new row starts. */
  ${t} > .nc-module[data-nc-lead]:not([data-nc-slim]) { grid-column: span 2; grid-row: span 2; }`}function ra(e){return`  background-image: conic-gradient(from -45deg at 50% 100%, ${o(e)} 90deg, transparent 0);`}function ic(){let e=a=>`
    .nc-module[data-nc-place="stack"][data-nc-shade="${a}"],
    .nc-ui-fx[data-nc-depth="${a}"] {
      background: ${o(`module-bg-stack-${a}`)};
      ${G("text-sub")}: ${o(`module-sub-stack-${a}`)};
      ${G("divider")}: ${o(`module-div-stack-${a}`)};
      ${G("slider-track")}: ${o(`module-div-stack-${a}`)};
    }`,t=a=>`.nc-module[data-nc-place="adjacent"][data-nc-shade="${a}"] { background: ${o(`module-bg-adjacent-${a}`)}; }`,n=a=>a<4?`.nc-module[data-nc-shade="${a}"] .nc-section[data-nc-inset="true"] { background: ${o(`module-bg-adjacent-${a+1}`)}; }`:`.nc-module[data-nc-shade="${a}"] .nc-section[data-nc-inset="true"] {
      background: ${o("module-bg-stack-1")};
      ${G("text-sub")}: ${o("module-sub-stack-1")};
      ${G("divider")}: ${o("module-div-stack-1")};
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
${oc} { transition: none; }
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
${ra("text-sub")}
  background-size: ${o("select-mark")} ${o("select-mark-h")};
  background-position: right ${o("select-mark-inset")} top 55%;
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
  ${G("text-sub")}: ${o("module-sub-stack-1")};
  ${G("divider")}: ${o("module-div-stack-1")};
  ${G("slider-track")}: ${o("module-div-stack-1")};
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
  ${G("text-sub")}: ${o("module-sub-stack-1")};
  ${G("divider")}: ${o("module-div-stack-1")};
  ${G("slider-track")}: ${o("module-div-stack-1")};
}
.nc-module-body[data-nc-layout="console"] > [data-nc-area="master"] {
  grid-area: master;
  align-items: center;
  padding-inline: ${o("control-gap")} ${o("module-pad")};
  padding-bottom: ${o("module-pad")};
  background: ${o("module-bg-stack-1")};
  ${G("text-sub")}: ${o("module-sub-stack-1")};
  ${G("divider")}: ${o("module-div-stack-1")};
  ${G("slider-track")}: ${o("module-div-stack-1")};
}
.nc-module-body[data-nc-layout="console"] .nc-ui-fx {
  margin: 0;
  padding: ${o("stack-card-pad-y")} ${o("module-pad")} ${o("module-pad")};
  ${G("text-sub")}: inherit;
  ${G("divider")}: inherit;
  ${G("slider-track")}: inherit;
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
.nc-strip[data-nc-shade]:not([data-nc-shade="1"]):not([data-nc-shade="2"]):not([data-nc-master]) > .nc-strip-ms { ${G("divider")}: color-mix(in oklab, ${o("text-sub")} 30%, var(--nc-strip-shade)); }
/* …and the knob rings' and the meter's unlit track, which (div-0) vanishes on the middle light greys. */
.nc-strip[data-nc-shade]:not([data-nc-shade="1"]):not([data-nc-shade="2"]):not([data-nc-master]) { ${G("meter-track")}: color-mix(in oklab, ${o("text-sub")} 30%, var(--nc-strip-shade)); }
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
.nc-strip:not([data-nc-master]) > .nc-strip-ms { ${G("divider")}: ${o("strip-divider")}; }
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
${ho("")}
}
@media (max-width: 1023px) {
${ho("html[data-nc-landscape] ")}
}
/* Phone-only groups fold on phones: portrait, a landscape phone, and a Studio frame on a landscape phone. */
@media (max-width: 768px) {
${ia("")}
}
@media (orientation: landscape) and (max-height: 500px) and (max-width: 1023px) {
${ia("")}
}
@media (max-width: 1023px) {
${ia("html[data-nc-landscape] ")}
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
`}var la=null,rc="nc-ui-fallback";function Ni(e=globalThis.document){if(!e?.documentElement||(e.documentElement,la&&la.ownerDocument===e))return;let t=e.createElement("style");t.dataset.ncKit="",t.textContent=`@layer ${rc} {
${ic()}
}
`,e.head.append(t),la=t}var lc=new URL("/looper/assets/confirm-DwyQU4Nn.css",import.meta.url).href,cc=e=>{let t=e.querySelector?.("link[data-nc-ui-confirm]");return!t&&e.head&&(t=e.createElement("link"),t.rel="stylesheet",t.href=lc,t.dataset.ncUiConfirm="",t.ncWait=new Promise(n=>{let a=()=>{t.ncWait=null,n()};t.onload=a,t.onerror=a}),e.head.append(t)),t?.ncWait};typeof document<"u"&&cc(document);function Pi(e={}){let t=e.doc??globalThis.document,n=t.createElement("button");n.type="button",n.className="nc-ui-switch",n.setAttribute("role","switch"),e.id&&(n.id=e.id),e.labelledBy?n.setAttribute("aria-labelledby",e.labelledBy):e.label&&n.setAttribute("aria-label",e.label);let a=t.createElement("span");a.className="nc-ui-switch-text",a.setAttribute("aria-hidden","true");let s=t.createElement("span");s.dataset.ncOn="",s.textContent=e.onText??"On";let i=t.createElement("span");i.dataset.ncOff="",i.textContent=e.offText??"Off",a.append(s,i),n.append(a);let r=!1,l=d=>{r=d===!0,n.setAttribute("aria-checked",r?"true":"false")};l(e.checked);let c=()=>{l(!r),e.onChange?.(r)};return n.addEventListener("click",c),{el:n,get checked(){return r},set:l,destroy(){n.removeEventListener("click",c),n.remove()}}}var Fi=new WeakMap,mo=.25;function dc(e){let t=e.doc??globalThis.document,n=t.createElement("div");n.className="nc-fader",n.tabIndex=0,n.setAttribute("role","slider"),n.setAttribute("aria-orientation","vertical"),n.setAttribute("aria-valuemin","0"),n.setAttribute("aria-valuemax","1");let a=t.createElement("span");a.className="nc-fader-track",a.setAttribute("aria-hidden","true");let s=t.createElement("span");s.className="nc-fader-cap",s.setAttribute("aria-hidden","true"),n.append(a,s);let i=0,r=e.step??.005,l=e.onChange,c=e.onReset,d=b=>Math.min(1,Math.max(0,b)),p=()=>{n.style.setProperty("--fader-pos",String(i)),n.setAttribute("aria-valuenow",String(Math.round(i*1e3)/1e3))},u=b=>{let y=d(b);y!==i&&(i=y,p(),l?.(y))},h=0,g=!1;n.addEventListener("pointerdown",b=>{if(b.button!==0)return;b.preventDefault(),n.focus?.({preventScroll:!0});let y=n.getBoundingClientRect();b.target!==s&&y.height>0&&u(1-(b.clientY-y.top)/y.height),h=b.clientY,g=!0,n.dataset.dragging="true",n.setPointerCapture?.(b.pointerId)}),n.addEventListener("pointermove",b=>{if(!g)return;let y=n.getBoundingClientRect().height||1,f=(h-b.clientY)/y*(b.shiftKey?mo:1);h=b.clientY,u(i+f)});let v=()=>{g=!1,delete n.dataset.dragging};n.addEventListener("pointerup",v),n.addEventListener("pointercancel",v),n.addEventListener("lostpointercapture",v),n.addEventListener("dblclick",b=>{b.preventDefault(),c?.()}),n.addEventListener("keydown",b=>{let y=b.shiftKey?r*mo:r,f={ArrowUp:i+y,ArrowRight:i+y,ArrowDown:i-y,ArrowLeft:i-y,PageUp:i+r*10,PageDown:i-r*10,Home:0,End:1};b.key in f&&(b.preventDefault(),u(f[b.key]))});let w={el:n,get value(){return i},get dragging(){return g},set(b){g||(i=d(Number(b)||0),p())},setText(b){b?n.setAttribute("aria-valuetext",b):n.removeAttribute("aria-valuetext")},setLabel(b){n.setAttribute("aria-label",b)},configure(b){typeof b.step=="number"&&b.step>0&&(r=b.step),b.onChange&&(l=b.onChange),b.onReset&&(c=b.onReset)}};return w.setLabel(e.label),w.set(e.value??0),w.setText(e.valueText),Fi.set(n,w),w}function pc(e){return Fi.get(e)}var zi=new WeakMap,uc=.2,hc=1.5,mc=.5;function fc(e,t){let n=String(e??"").trim(),a=Number.parseFloat(n);return Number.isFinite(a)?n.endsWith("ms")?a/1e3:a:t}function fo(e,t,n){let a=e.ownerDocument?.defaultView??globalThis;return typeof a.getComputedStyle!="function"?n:fc(a.getComputedStyle(e).getPropertyValue(G(t)),n)}function gc(e){let t=e.doc??globalThis.document,n=e.channels===2?2:1,a=t.createElement("div");a.className="nc-meter",a.dataset.ncChannels=String(n);let s=t.createElement("button");s.type="button",s.className="nc-meter-clip",s.dataset.lit="false";let i=t.createElement("div");i.className="nc-meter-bars",i.setAttribute("aria-hidden","true");let r=[];for(let w=0;w<n;w++){let b=t.createElement("span");b.className="nc-meter-bar";let y=t.createElement("span");y.className="nc-meter-peak";let f=t.createElement("span");f.className="nc-meter-rms";let m=t.createElement("span");m.className="nc-meter-hold",b.append(y,f,m),i.append(b),r.push({peak:y,rms:f,hold:m,shown:{peak:-1,rms:-1,hold:-1},level:{peak:0,rms:0},holdAt:0,holdAge:0})}a.append(s,i);let l=e.label,c=e.onClear,d=!1,p=-1,u=-1,h=()=>{s.dataset.lit=d?"true":"false",s.setAttribute("aria-pressed",d?"true":"false"),s.setAttribute("aria-label",d?`${l} clipped: clear`:`${l} clip light`),s.title=d?"Clipped. Click to clear":"Clip light"},g=(w,b,y,f)=>{let m=Math.round(f*1e3)/1e3;y[b]!==m&&(y[b]=m,w.style.transform=b==="hold"?`translateY(${Math.round((1-m)*1e3)/10}%)`:`scaleY(${m})`)};s.addEventListener("click",()=>{v.clear(),c?.()});let v={el:a,get clipped(){return d},update(w,b){p<0&&(p=fo(a,"motion-meter-fall",uc)),u<0&&(u=fo(a,"motion-meter-hold",hc));let y=Math.max(0,Math.min(.25,Number(b)||0)),f=p>0?Math.exp(-y/p):0;r.forEach((m,E)=>{let S=w[E]??w[0]??{peak:0,rms:0},x=Math.min(1,Math.max(0,Number(S.peak)||0)),k=Math.min(x,Math.max(0,Number(S.rms)||0));S.over&&v.clip(),m.level.peak=x>=m.level.peak?x:x+(m.level.peak-x)*f,m.level.rms=k>=m.level.rms?k:k+(m.level.rms-k)*f,m.holdAge+=y,x>=m.holdAt?(m.holdAt=x,m.holdAge=0):m.holdAge>u&&(m.holdAt=Math.max(x,m.holdAt-mc*y)),g(m.peak,"peak",m.shown,m.level.peak),g(m.rms,"rms",m.shown,m.level.rms),g(m.hold,"hold",m.shown,m.holdAt),m.hold.dataset.off=m.holdAt<=.001?"true":"false"})},clip(){d||(d=!0,h())},clear(){d=!1,h()},reset(){for(let w of r)w.level.peak=0,w.level.rms=0,w.holdAt=0,w.holdAge=0,g(w.peak,"peak",w.shown,0),g(w.rms,"rms",w.shown,0),g(w.hold,"hold",w.shown,0),w.hold.dataset.off="true"},setLabel(w){l=w,h()},configure(w){w.onClear&&(c=w.onClear)}};return h(),v.reset(),zi.set(a,v),v}function bc(e){return e?zi.get(e):void 0}var yc=3,wc=new Set(["freq","q","rate","time","log"]);function Es(e,t,n){return!e||!wc.has(e)||!(n>t)?"linear":t>0?"log":"power"}function rn(e,t,n){return Es(e,t,n)!=="linear"}function Pn(e,t,n,a){let s=Number(a);if(!(n>t)||!Number.isFinite(s))return 0;let i=Math.min(n,Math.max(t,s)),r=Es(e,t,n);if(r==="log")return Math.log(i/t)/Math.log(n/t);let l=(i-t)/(n-t);return r==="power"?Math.cbrt(l):l}function qi(e,t,n,a){let s=Math.min(1,Math.max(0,Number(a)||0)),i=Es(e,t,n);return i==="log"?t*(n/t)**s:t+(n-t)*(i==="power"?s**yc:s)}function Di(e,t,n,a){let s=Math.min(n,Math.max(t,e));if(a>0){s=t+Math.round((s-t)/a)*a;let i=Math.min(12,Math.max(0,Math.ceil(-Math.log10(a))+1));s=Number(s.toFixed(i)),s=Math.min(n,Math.max(t,s))}return s}function Yt(e,t,n,a){return Math.round(Pn(e,t,n,a)*1e3)}function Fn(e,t,n,a,s){return Di(qi(e,t,n,Number(a)/1e3),t,n,s)}function vc(e,t,n=!1){let a=Number(e)||0,s=n?1:1e3/100,i=null;return t==="ArrowRight"||t==="ArrowUp"?i=a+s:t==="ArrowLeft"||t==="ArrowDown"?i=a-s:t==="PageUp"?i=a+1e3/10:t==="PageDown"?i=a-1e3/10:t==="Home"?i=0:t==="End"&&(i=1e3),i===null?null:Math.min(1e3,Math.max(0,Math.round(i)))}function As(e,t,n,a,s,i=!1,r){let l=Yt(e,t,n,a),c=vc(l,s,i);if(c===null)return null;let d=Fn(e,t,n,c,r),p=Math.sign(c-l),u=Di(Number(a),t,n,r);for(;p!==0&&d===u&&c>0&&c<1e3;)c+=p,d=Fn(e,t,n,c,r);return d}function go(e){let t=Number(e);return t>0&&Number.isFinite(t)?Math.log1p(t/.03):0}function xc(e,t,n,a=n/6){let s=e.some(p=>p===null),i=Math.max(0,n-(s?a:0)),r=e.reduce((p,u,h)=>u===null?p:p+go(t[h]),0),l=r>0?i/r:0,c=e.map(p=>p===null?0:Math.min(i,go(p)*l));if(s){let p=c.reduce((h,g)=>h+g,0),u=e.indexOf(null);c[u]=Math.max(a,n-p)}let d=[0];for(let p of c)d.push(Math.round((d[d.length-1]+p)*100)/100);return s&&(d[d.length-1]=n),d}function $c(e){let t=Math.max(1,e.clientWidth||0),n=Math.max(1,e.clientHeight||0),a=e.ownerDocument.defaultView?.devicePixelRatio||1,s=Math.max(1,Math.floor(t*a)),i=Math.max(1,Math.floor(n*a));(e.width!==s||e.height!==i)&&(e.width=s,e.height=i);let r=e.getContext("2d");return r?.setTransform(a,0,0,a,0,0),{ctx:r,w:t,h:n}}function Be(e){return Math.max(0,Math.min(1,e))}function Bi(e,t){let{ctx:n,w:a,h:s}=$c(e);if(!n)return;n.clearRect(0,0,a,s);let i=sc(e);if(t.paint==="swatch"){let c=Z(e,"accent"),d=Z(e,"rhythm.step-cell-on");e.dataset.ncAccent=c,e.dataset.ncStep=d,n.fillStyle=c,n.fillRect(0,0,a/2,s),n.fillStyle=d,n.fillRect(a/2,0,a/2,s);return}if(t.paint==="filter"&&typeof t.hz=="number"){Ac(n,a,s,t,e,i);return}if(t.paint==="filter"){let c=t.mode??"lp",d=Z(e,Li(c)),p=Z(e,"divider"),u=Be(t.cutoff??.5),h=.08+(1-Be(t.resonance??.2))*.22;n.strokeStyle=p,n.beginPath(),n.moveTo(0,s*.72),n.lineTo(a,s*.72),n.stroke(),n.beginPath();for(let g=0;g<=a;g++){let v=g/Math.max(1,a),w=0;c==="lp"?w=v<u?1:Math.max(0,1-(v-u)/h):c==="hp"?w=v>u?1:Math.max(0,1-(u-v)/h):w=Math.max(0,1-Math.abs(v-u)/h);let b=s*.78-w*s*.62;g===0?n.moveTo(g,b):n.lineTo(g,b)}n.strokeStyle=d,n.stroke(),n.fillStyle=Z(e,"text-sub"),n.font=i,n.fillText(c.toUpperCase(),0,s),e.dataset.ncAccent=d;return}if(t.paint==="envelope"){n.strokeStyle=Z(e,"accent");let c=Math.max(0,t.attack??0),d=Math.max(0,t.decay??.4),[p,u,h]=xc([c,d],t.max??[1,4],a),g=2,v=s-1;n.beginPath(),n.moveTo(p,v),n.lineTo(u,g);let w=Math.max(1,Math.ceil(h-u));for(let b=1;b<=w;b++){let y=b/w;n.lineTo(u+(h-u)*y,v-(v-g)*Math.exp(-4.6*y)*(1-y*.01))}n.lineTo(h,v),n.lineTo(a,v),n.stroke(),e.dataset.ncAccent=n.strokeStyle;return}if(t.paint==="waveform"){let c=Array.isArray(t.peaks)?t.peaks:[],[d,p]=Array.isArray(t.region)?t.region:[0,1],u=Z(e,"accent"),h=Z(e,"text-sub"),g=s/2;n.fillStyle=Z(e,"accent-soft"),n.fillRect(Be(d)*a,0,(Be(p)-Be(d))*a,s),n.strokeStyle=Z(e,"divider"),n.beginPath(),n.moveTo(0,g),n.lineTo(a,g),n.stroke();let v=Math.floor(c.length/2);for(let w=0;w<v;w++){let b=(w+.5)/v*a,y=Math.max(-1,Math.min(1,c[w*2]??0)),f=Math.max(-1,Math.min(1,c[w*2+1]??0)),m=(w+.5)/v;n.strokeStyle=m>=d&&m<=p?u:h,n.beginPath(),n.moveTo(b,g-f*(g-1)),n.lineTo(b,g-y*(g-1)+.5),n.stroke()}n.strokeStyle=u;for(let w of[d,p,...Array.isArray(t.markers)?t.markers:[]]){let b=Math.round(Be(w)*(a-1))+.5;n.beginPath(),n.moveTo(b,0),n.lineTo(b,s),n.stroke()}typeof t.position=="number"&&t.position>=0&&(n.fillStyle=Z(e,"text"),n.fillRect(Math.round(Be(t.position)*(a-1)),0,1,s)),v||(n.fillStyle=h,n.font=i,n.fillText(t.empty??"Empty",0,g+4)),e.dataset.ncAccent=u;return}if(t.paint==="meter"){let c=Be(t.level??0);n.fillStyle=Z(e,"divider"),n.fillRect(0,s*.4,a,s*.2),n.fillStyle=Z(e,"accent"),n.fillRect(0,s*.4,a*c,s*.2),e.dataset.ncAccent=n.fillStyle;return}let r=Math.max(1,t.steps??16),l=((t.step??0)%r+r)%r;n.fillStyle=Z(e,"rhythm.step-cell-off"),n.fillRect(0,s*.45,a,s*.1),n.fillStyle=Z(e,"rhythm.playhead"),n.fillRect(l/r*a,s*.3,Math.max(1,a/r),s*.4),e.dataset.ncAccent=Z(e,"accent")}var Gt=20,qa=2e4,ca=24,bo=-60;function kc(e,t,n,a,s=48e3){let i=2*Math.PI*Math.min(t,s*.49)/s,r=Math.cos(i),l=Math.sin(i)/(2*n),c,d,p;e==="hp"?[c,d,p]=[(1+r)/2,-(1+r),(1+r)/2]:e==="bp"?[c,d,p]=[l,0,-l]:[c,d,p]=[(1-r)/2,1-r,(1-r)/2];let u=1+l,h=-2*r,g=1-l,v=2*Math.PI*a/s,w=(m,E,S)=>m+E*Math.cos(v)+S*Math.cos(2*v),b=(m,E)=>-(m*Math.sin(v)+E*Math.sin(2*v)),y=Math.hypot(w(c,d,p),b(d,p)),f=Math.hypot(w(u,h,g),b(h,g));return f>0?y/f:0}function Ec(e,t){return Math.log(Math.max(Gt,Math.min(qa,e))/Gt)/Math.log(qa/Gt)*t}function yo(e,t,n){let a=Math.max(bo,Math.min(ca,e));return t+(ca-a)/(ca-bo)*(n-t)}function Ac(e,t,n,a,s,i){let r=a.mode??"lp",l=Z(s,Li(r)),c=Z(s,"divider"),d=Z(s,"text-sub"),p=Number.parseFloat(String(i).match(/(\d+(?:\.\d+)?)px/)?.[1]??"10"),u=1,h=Math.max(u+4,n-p-3),g=a.q??Math.SQRT1_2,v=Math.round(yo(0,u,h))+.5;e.strokeStyle=c,e.lineWidth=1,e.beginPath(),e.moveTo(0,v),e.lineTo(t,v),e.stroke(),e.beginPath();for(let w=0;w<=t;w++){let b=Gt*(qa/Gt)**(w/Math.max(1,t)),y=a.open?1:kc(r,a.hz,g,b,a.sampleRate),f=yo(20*Math.log10(Math.max(1e-5,y)),u,h);w===0?e.moveTo(w,f):e.lineTo(w,f)}if(e.strokeStyle=l,e.stroke(),!a.open){let w=Math.round(Ec(a.hz,t))+.5;e.strokeStyle=d,e.setLineDash?.([2,3]),e.beginPath(),e.moveTo(w,u),e.lineTo(w,h),e.stroke(),e.setLineDash?.([])}e.fillStyle=d,e.font=i,e.textAlign="left",e.fillText("20 Hz",0,n-1),e.textAlign="right",e.fillText("20 kHz",t,n-1),e.textAlign="left",s.dataset.ncAccent=l,s.dataset.ncFilterHz=String(Math.round(a.hz))}function Ie(e,t){let n=e.ownerDocument,a=n.createElement("span");a.style.position="absolute",a.style.color=`var(--nc-ui-${t})`,e.append(a);let s=n.defaultView.getComputedStyle(a).color;return a.remove(),s}function Sc(e){let t=e.ownerDocument,n=t.createElement("span");n.style.fontFamily="var(--nc-ui-font-ui)",n.style.fontSize="var(--nc-ui-label-size)",n.style.fontWeight="var(--nc-ui-label-weight)",e.append(n);let a=t.defaultView.getComputedStyle(n).font;return n.remove(),a}var pt=20,ln=2e4,Ss=Math.log(ln/pt),Da=32,Mc=250,Tc=-100,Cc=1200,Lc=4.5,wo=-6,at=-96,Nc=48,vo=[100,1e3,1e4],Pc=[6,12];function At(e,t){return Math.log(Math.max(pt,Math.min(ln,e))/pt)/Ss*t}function kn(e,t){return pt*Math.exp(Math.max(0,Math.min(t,e))/Math.max(1,t)*Ss)}function Ve(e,t,n,a){let s=t/2-a;return t/2-Math.max(-n,Math.min(n,e))/n*s}function Ii(e){return e>=1e3?`${(e/1e3).toFixed(e>=1e4?0:1)} kHz`:`${Math.round(e)} Hz`}var Ri=e=>`${e>0?"+":e<0?"−":""}${Math.abs(Math.round(e*10)/10)} dB`;function Fc(e,t,n,a){let s=n?3:1,i=c=>({db:Math.max(-a,Math.min(a,e.db+c*s))}),r=c=>({hz:Math.max(e.minHz??pt,Math.min(e.maxHz??ln,e.hz*2**(c*s/6)))}),l=c=>({q:Math.max(e.minQ??.1,Math.min(e.maxQ??20,e.q*1.25**(c*s)))});switch(t){case"ArrowUp":return i(1);case"ArrowDown":return i(-1);case"ArrowRight":return e.moveHz?r(1):i(1);case"ArrowLeft":return e.moveHz?r(-1):i(-1);case"PageUp":return e.moveQ?l(1):null;case"PageDown":return e.moveQ?l(-1):null;case"Delete":case"Backspace":case"Home":return"reset";default:return null}}function Ms(e){return e.kind==="lowshelf"||e.kind==="highshelf"?.5:1}var zc=60;function qc(e,t,n,a){let s=a?.25:1,i=t*2**(-n*s/zc);return{q:Math.max(e.minQ??.1,Math.min(e.maxQ??20,i))}}function Dc(e,t,n,a,s,i,r,l,c){let d=c?.25:1,p={},u=Math.max(1,i/2-l);if(p.db=Math.max(-r,Math.min(r,t.db-a*d/u*r/Ms(e))),e.moveHz){let h=t.hz*Math.exp(n*d/Math.max(1,s)*Ss);p.hz=Math.max(e.minHz??pt,Math.min(e.maxHz??ln,h))}return p}function Bc(e,t,n,a,s){let i=Math.max(0,n.left)+1,r=Math.min(n.right,s)-1,l=Math.min(t.width*3+a*2,r-i),c=Math.max(i,Math.min(e.left,r-l));return{left:Math.round(c-t.left),top:Math.round(e.top-t.top),width:Math.round(l)}}var ee=new WeakMap;function Ic(e,t){let n=document.createElement("div");n.className="nc-eq",n.dataset.ncId=e.id,n.dataset.ncEq="",n.setAttribute("role","group");let a=document.createElement("div");a.className="nc-eq-plot";let s=document.createElement("canvas");s.className="nc-eq-spectrum",s.setAttribute("aria-hidden","true");let i=document.createElement("canvas");i.className="nc-eq-curve",i.setAttribute("aria-hidden","true");let r=document.createElement("span");r.className="nc-eq-tip",r.setAttribute("aria-hidden","true"),r.hidden=!0,a.append(s,i);for(let c of e.bands)a.append(Rc(n,c,t));a.append(r),a.addEventListener("click",c=>{if(!Ui(n)||c.button>0)return;let d=_i(n)?.querySelector("[data-nc-max-toggle]");d instanceof HTMLElement&&d.click()}),n.append(a);let l=document.createElement("i");return l.className="nc-token-probe",l.dataset.ncProbe="",n.append(l),ee.set(n,{control:e,cache:null,spec:null,active:null}),ji(n,e),n}function Ts(e,t){return[...e.querySelectorAll(".nc-eq-node")].find(n=>n.dataset.band===t)??null}function Rc(e,t,n){let a=document.createElement("div");a.className="nc-eq-node",a.tabIndex=0,a.dataset.band=t.id,a.setAttribute("role","slider"),a.setAttribute("aria-orientation","vertical");let s=()=>{let d=n(e);return d?.type==="eqGraph"?d:null},i=()=>s()?.bands.find(d=>d.id===t.id)??null,r=null;a.addEventListener("pointerdown",d=>{if(d.button!==0)return;let p=i();if(!p)return;d.preventDefault(),a.focus({preventScroll:!0}),a.setPointerCapture?.(d.pointerId);let u=d.ctrlKey&&p.moveQ===!0;r={id:d.pointerId,x:d.clientX,y:d.clientY,start:{hz:p.hz,db:p.db,q:p.q},q:u},a.dataset.drag=u?"q":"true",Re(e,t.id),da(e,t.id)}),a.addEventListener("pointermove",d=>{if(!r||d.pointerId!==r.id)return;let p=s(),u=i(),h=ee.get(e);if(!p||!u)return;if(r.q)return p.onBand(u.id,qc(u,r.start.q,d.clientY-r.y,d.shiftKey));if(!h?.box)return;let{w:g,h:v,pad:w}=h.box;p.onBand(u.id,Dc(u,r.start,d.clientX-r.x,d.clientY-r.y,g,v,p.range??18,w,d.shiftKey))});let l=d=>{!r||d.pointerId!==r.id||(r=null,delete a.dataset.drag,e.ownerDocument.activeElement!==a&&!a.matches(":hover")&&Re(e,null))};a.addEventListener("pointerup",l),a.addEventListener("pointercancel",l),a.addEventListener("contextmenu",d=>d.preventDefault()),a.addEventListener("dblclick",d=>{d.preventDefault(),s()?.onReset?.(t.id)}),a.addEventListener("keydown",d=>{let p=s(),u=i();if(!p||!u)return;let h=Fc(u,d.key,d.shiftKey,p.range??18);h&&(d.preventDefault(),h==="reset"?p.onReset?.(u.id):p.onBand(u.id,h),Re(e,u.id))});let c=null;return a.addEventListener("wheel",d=>{let p=s(),u=i();if(!p||!u?.moveQ)return;d.preventDefault();let h=d.timeStamp;(!c||h-c.t>400)&&(c={q:u.q,t:h});let g=d.deltaMode===1?d.deltaY*16:d.deltaMode===2?d.deltaY*400:d.deltaY;c.q=Math.max(u.minQ??.1,Math.min(u.maxQ??20,c.q*2**(-g/240))),c.t=h,p.onBand(u.id,{q:c.q}),Re(e,u.id)},{passive:!1}),a.addEventListener("pointerenter",()=>Re(e,t.id)),a.addEventListener("focus",()=>{Re(e,t.id),da(e,t.id)}),a.addEventListener("pointerleave",()=>{!r&&e.ownerDocument.activeElement!==a&&Re(e,null)}),a.addEventListener("blur",()=>{r||Re(e,null),ee.get(e)?.linkedBand===t.id&&da(e,null)}),a}function da(e,t){let n=ee.get(e);if(!n)return;for(let r of n.linked??[])delete r.dataset.ncEqLinked,r.style.removeProperty("--nc-eq-tone");n.linked=[],n.linkedBand=t;let a=t?n.control.bands.find(r=>r.id===t):null;if(!a?.targets?.length)return;let s=e.ownerDocument,i=Ts(e,t)?.dataset.tone;for(let r of a.targets){let l=s.getElementById(r),c=l?.closest("[data-nc-slider], .nc-ctl")??l?.parentElement;!(c instanceof HTMLElement)||n.linked.includes(c)||(c.dataset.ncEqLinked="",i&&c.style.setProperty("--nc-eq-tone",`var(--nc-ui-eq-band-${i})`),n.linked.push(c))}}function Re(e,t){let n=ee.get(e);if(!n)return;let a=n.active!==t;n.active=t,a?Nt(e):Cs(e)}function Cs(e){let t=ee.get(e),n=e.querySelector(".nc-eq-tip");if(!t||!(n instanceof HTMLElement))return;let a=t.active?t.control.bands.find(w=>w.id===t.active):null;for(let w of e.querySelectorAll(".nc-eq-node"))w instanceof HTMLElement&&(a&&w.dataset.band===a.id?w.dataset.active="true":delete w.dataset.active);if(!a||!t.box){n.hidden=!0;return}let s=[Ii(a.hz),Ri(a.db)];a.kind==="peak"?s.push(`Q ${a.q.toFixed(1)}`):s.push(a.kind==="lowshelf"?"shelf below":"shelf above");let i=n.ownerDocument.createElement("span");i.className="nc-eq-tip-name",i.textContent=a.label,n.replaceChildren(i,...s.map(w=>{let b=n.ownerDocument.createElement("span");return b.textContent=w,b})),n.dataset.tone=String(Ls(t.control,a)),n.hidden=!1;let{w:r,h:l,pad:c}=t.box,d=At(a.hz,r),p=Ve(a.db*Ms(a),l,t.control.range??18,c),u=n.offsetWidth,h=n.offsetHeight,g=Math.max(0,Math.min(r-u,d-u/2)),v=p-h-c*1.5>=0?p-h-c*1.5:Math.min(l-h,p+c*1.5);n.style.left=`${Math.round(g)}px`,n.style.top=`${Math.round(v)}px`}var xo={low:1,mid:2,high:3,lowmid:4,highmid:5};function Ls(e,t){return t&&xo[t.id]?xo[t.id]:Math.max(0,e.bands.indexOf(t))%5+1}function ji(e,t){let n=ee.get(e);if(!n)return;n.control=t,e.setAttribute("aria-label",t.label??"EQ curve"),t.help?e.setAttribute("data-nc-help",t.help):e.removeAttribute("data-nc-help"),e.dataset.on=t.on===!1?"false":"true",Ns(e);let a=t.range??18;t.bands.forEach(s=>{let i=Ts(e,s.id);i instanceof HTMLElement&&(i.dataset.tone=String(Ls(t,s)),i.dataset.kind=s.kind,i.setAttribute("aria-label",`${s.label} band`),i.setAttribute("aria-valuemin",String(-a)),i.setAttribute("aria-valuemax",String(a)),i.setAttribute("aria-valuenow",String(s.db)),i.setAttribute("aria-valuetext",s.valueText??`${Ri(s.db)}, ${Ii(s.hz)}`),i.setAttribute("aria-keyshortcuts",s.moveQ?"ArrowUp ArrowDown ArrowLeft ArrowRight PageUp PageDown Delete":"ArrowUp ArrowDown Delete"),s.help?i.setAttribute("data-nc-help",s.help):i.removeAttribute("data-nc-help"))}),Nt(e),Gc(e)}function Oi(e){let t=Math.max(1,e.clientWidth||0),n=Math.max(1,e.clientHeight||0),a=e.ownerDocument.defaultView?.devicePixelRatio||1,s=Math.max(1,Math.round(t*a)),i=Math.max(1,Math.round(n*a));(e.width!==s||e.height!==i)&&(e.width=s,e.height=i);let r=e.getContext("2d");return r?.setTransform(a,0,0,a,0,0),{ctx:r,w:t,h:n}}function Hi(e){return{curve:Ie(e,"eq-curve"),fill:Ie(e,"eq-fill"),quiet:Ie(e,"text-sub"),grid:Ie(e,"eq-grid"),zero:Ie(e,"divider"),label:Ie(e,"text-sub"),spectrum:Ie(e,"eq-spectrum"),bands:[1,2,3,4,5].map(t=>Ie(e,`eq-band-${t}`))}}function jc(e,t){return`${t}|${e.sampleRate??""}|${e.bands.map(n=>`${n.id}:${n.hz}:${n.db}:${n.q}`).join(",")}`}function Nt(e){ee.has(e)&&Ns(e);let t=ee.get(e),n=e.querySelector(".nc-eq-curve");if(!t||!(n instanceof HTMLCanvasElement)||!e.isConnected)return;let a=t.control,{ctx:s,w:i,h:r}=Oi(n);if(!s)return;let l=Math.max(8,Math.round(r*.06)),c=a.range??18;t.box={w:i,h:r,pad:l},t.colours=Hi(e);let d=t.colours,p=jc(a,i);if(!t.cache||t.cache.key!==p){let E=Math.max(64,Math.ceil(i)+1),S=new Float64Array(E);for(let k=0;k<E;k++)S[k]=kn(k/(E-1)*i,i);let x=null;try{x=typeof a.response=="function"?a.response(S):null}catch{x=null}t.cache={key:p,freqs:S,total:x?.total??new Float64Array(E),bands:x?.bands??[]}}s.clearRect(0,0,i,r);let u=Sc(e),h=a.on!==!1;Oc(s,i,r,c,l,d,u);let{freqs:g,total:v,bands:w}=t.cache,b=Array.from(g,E=>At(E,i)),y=Ve(0,r,c,l);w.forEach((E,S)=>{if(!E||!E.some(M=>Math.abs(M)>.05))return;let x=h?d.bands[Ls(a,a.bands[S])-1]:d.quiet,k=Array.from(E,M=>Ve(M,r,c,l));s.save(),t.active&&a.bands[S]?.id===t.active&&(s.globalAlpha=.14,s.fillStyle=x,$o(s,b,k,y)),s.globalAlpha=h?.75:.4,s.strokeStyle=x,s.lineWidth=.75,pa(s,b,k),s.restore()});let f=Array.from(v,E=>Ve(E,r,c,l)),m=h?d.curve:d.quiet;s.save(),s.fillStyle=h?d.fill:d.quiet,s.globalAlpha=h?.2:.08,$o(s,b,f,y),s.restore(),s.save(),s.strokeStyle=h?d.fill:m,s.lineJoin="round",s.lineCap="round",h&&(s.globalAlpha=.16,s.lineWidth=4,pa(s,b,f)),s.globalAlpha=1,s.strokeStyle=m,s.lineWidth=1.25,pa(s,b,f),s.restore(),_c(e),Cs(e)}function Oc(e,t,n,a,s,i,r){e.save(),e.lineWidth=1;for(let c=10;c<=1e4;c*=10)for(let d=1;d<=9;d++){let p=c*d;if(p<pt||p>ln)continue;let u=Math.round(At(p,t))+.5;e.globalAlpha=vo.includes(p)?.9:.35,e.strokeStyle=i.grid,e.beginPath(),e.moveTo(u,0),e.lineTo(u,n),e.stroke()}for(let c of Pc)if(!(c>a))for(let d of[1,-1]){let p=Math.round(Ve(c*d,n,a,s))+.5;e.globalAlpha=c===12?.75:.4,e.strokeStyle=i.grid,e.beginPath(),e.moveTo(0,p),e.lineTo(t,p),e.stroke()}e.globalAlpha=1,e.strokeStyle=i.zero;let l=Math.round(Ve(0,n,a,s))+.5;e.beginPath(),e.moveTo(0,l),e.lineTo(t,l),e.stroke(),e.font=r,e.fillStyle=i.label,e.globalAlpha=.9,e.textBaseline="bottom",e.textAlign="left";for(let c of vo){let d=c>=1e3?`${c/1e3}k`:String(c),p=e.measureText(d).width,u=At(c,t)+3;e.fillText(d,u+p+2>t?At(c,t)-p-3:u,n-2)}e.textBaseline="bottom",e.textAlign="right";for(let c of[12,0,-12]){if(Math.abs(c)>a)continue;let d=Ve(c,n,a,s);e.fillText(c>0?`+${c}`:c<0?`−${-c}`:"0",t-3,Math.round(d)-1)}e.restore()}function zn(e,t,n){e.moveTo(t[0],n[0]);for(let a=1;a<t.length-1;a++){let s=(t[a]+t[a+1])/2,i=(n[a]+n[a+1])/2;e.quadraticCurveTo(t[a],n[a],s,i)}e.lineTo(t[t.length-1],n[n.length-1])}function pa(e,t,n){e.beginPath(),zn(e,t,n),e.stroke()}function $o(e,t,n,a){e.beginPath(),zn(e,t,n),e.lineTo(t[t.length-1],a),e.lineTo(t[0],a),e.closePath(),e.fill()}function _i(e){return e.closest("[data-nc-maxable]")}function Hc(e){let t=e.ownerDocument?.defaultView;try{return!!t?.matchMedia?.("(hover: hover) and (pointer: fine)").matches}catch{return!1}}function Ui(e){let t=_i(e);return!!t&&!t.hasAttribute("data-nc-max")&&!Hc(e)}function Ns(e){let t=Ui(e);t?e.dataset.locked="":delete e.dataset.locked;for(let n of e.querySelectorAll(".nc-eq-node"))n instanceof HTMLElement&&(n.setAttribute("tabindex",t?"-1":"0"),t?n.setAttribute("aria-hidden","true"):n.removeAttribute("aria-hidden"));if(t){let n=ee.get(e);n?.active&&(n.active=null,Cs(e))}return t}function _c(e){Ns(e);let t=ee.get(e);if(!t?.box)return;let{w:n,h:a,pad:s}=t.box,i=t.control.range??18;for(let r of t.control.bands){let l=Ts(e,r.id);l instanceof HTMLElement&&(l.style.left=`${At(r.hz,n).toFixed(1)}px`,l.style.top=`${Ve(r.db*Ms(r),a,i,s).toFixed(1)}px`)}}function Uc(e,t,n,a){let s=a/2/n,i=new Float32Array(e),r=new Float32Array(e),l=new Float32Array(e);for(let c=0;c<e;c++){let d=(c-.5)/(e-1)*t,p=(c+.5)/(e-1)*t,u=kn(d,t),h=kn(p,t),g=kn(c/(e-1)*t,t);i[c]=Math.min(n-1,u/s),r[c]=Math.min(n-1,h/s),l[c]=Lc*Math.log2(g/1e3)}return{lo:i,hi:r,tilt:l}}function Vc(e,t,n){let a=Math.floor(t),s=Math.ceil(n);if(s-a<=1){let r=t-a,l=e[a]??-1/0,c=e[Math.min(e.length-1,a+1)]??l;return l+(c-l)*r}let i=-1/0;for(let r=a;r<=s&&r<e.length;r++)e[r]>i&&(i=e[r]);return i}function Gc(e){let t=ee.get(e);if(t){if(!t.control.spectrum){Gi(e);return}if(!t.spec){t.spec={analyser:null,buf:null,disp:null,map:null,raf:0,timer:0,last:0,loud:0,visible:!1,io:null};let n=e.ownerDocument.defaultView?.IntersectionObserver;n?(t.spec.io=new n(a=>{let s=ee.get(e)?.spec;s&&(s.visible=a.some(i=>i.isIntersecting),Ba(e))}),t.spec.io.observe(e)):t.spec.visible=!0}Ba(e)}}function Ba(e){let t=ee.get(e),n=t?.spec;if(!n)return;let a=e.ownerDocument;if(!(e.isConnected&&n.visible&&a.visibilityState!=="hidden"&&t.control.spectrum)){Vi(e);return}if(!n.analyser){if(n.source=t.control.spectrum,n.analyser=n.source.open?.()??null,!n.analyser)return;n.buf=new Float32Array(n.analyser.frequencyBinCount),n.loud=Ia(e),n.onVis||(n.onVis=()=>Ba(e),a.addEventListener("visibilitychange",n.onVis))}!n.raf&&!n.timer&&Ra(e,!1)}function Ia(e){return e.ownerDocument.defaultView?.performance?.now()??Date.now()}function Ra(e,t){let n=ee.get(e)?.spec,a=e.ownerDocument.defaultView;!n||!a||(t?n.timer=a.setTimeout(()=>(n.timer=0,ua(e,Ia(e))),Mc):typeof a.requestAnimationFrame=="function"?n.raf=a.requestAnimationFrame(s=>(n.raf=0,ua(e,s))):n.timer=a.setTimeout(()=>(n.timer=0,ua(e,Ia(e))),Da))}function Vi(e){let t=ee.get(e)?.spec;if(!t)return;let n=e.ownerDocument.defaultView;t.raf&&n?.cancelAnimationFrame?.(t.raf),t.timer&&n?.clearTimeout(t.timer),t.raf=0,t.timer=0,t.analyser&&(t.source?.close?.(),t.analyser=null,t.source=null),t.disp&&t.disp.fill(-1/0);let a=e.querySelector(".nc-eq-spectrum");a instanceof HTMLCanvasElement&&a.getContext("2d")?.clearRect(0,0,a.width,a.height)}function Gi(e){let t=ee.get(e)?.spec;if(!t)return;Vi(e),t.io?.disconnect(),t.onVis&&e.ownerDocument.removeEventListener("visibilitychange",t.onVis);let n=ee.get(e);n&&(n.spec=null)}function ua(e,t){let n=ee.get(e),a=n?.spec;if(!n||!a)return;if(!e.isConnected){Gi(e);return}if(!a.analyser)return;if(t-a.last<Da-4&&!a.idle){Ra(e,!1);return}let s=a.last?Math.min(.25,(t-a.last)/1e3):Da/1e3;a.last=t;let i=e.querySelector(".nc-eq-spectrum");if(!(i instanceof HTMLCanvasElement))return;let{ctx:r,w:l,h:c}=Oi(i);if(!r)return;let d=Math.max(16,Math.round(l/2)),p=a.analyser.context?.sampleRate??n.control.sampleRate??48e3;(!a.map||a.map.cols!==d||a.map.w!==l||a.map.sr!==p)&&(a.map={cols:d,w:l,sr:p,...Uc(d,l,a.buf.length,p)},a.disp=new Float32Array(d).fill(-1/0)),a.analyser.getFloatFrequencyData(a.buf);let u=-1/0,h=Nc*s,{lo:g,hi:v,tilt:w}=a.map;for(let y=0;y<d;y++){let f=Vc(a.buf,g[y],v[y]);f>u&&(u=f);let m=f+w[y],E=a.disp[y]-h;a.disp[y]=m>E?m:E}u>Tc&&(a.loud=t);let b=t-a.loud>Cc;r.clearRect(0,0,l,c),(!b||a.disp.some(y=>y>at))&&Wc(r,l,c,a.disp,n.colours??Hi(e)),a.idle=b&&!a.disp.some(y=>y>at),Ra(e,a.idle)}function Wc(e,t,n,a,s){let i=a.length,r=new Array(i),l=new Array(i),c=d=>{let p=a[Math.max(0,Math.min(i-1,d))];return Number.isFinite(p)?p:at};for(let d=0;d<i;d++){let p=c(d)*.36+(c(d-1)+c(d+1))*.22+(c(d-2)+c(d+2))*.1,u=(Math.max(at,Math.min(wo,Number.isFinite(p)?p:at))-at)/(wo-at);r[d]=d/(i-1)*t,l[d]=n-u*n}e.save(),e.fillStyle=s.spectrum,e.globalAlpha=.13,e.beginPath(),zn(e,r,l),e.lineTo(t,n),e.lineTo(0,n),e.closePath(),e.fill(),e.globalAlpha=.32,e.strokeStyle=s.spectrum,e.lineWidth=1,e.beginPath(),zn(e,r,l),e.stroke(),e.restore()}var be=new WeakMap,Kc=450,Yc=6,Jc=33,ha=24,Xc="http://www.w3.org/2000/svg";function Qc(e,t){let n=1-e/Math.max(1,t);return Math.round(Math.max(0,Math.min(1,n))*100)/100}function Zc(e,t){for(let n=0;n<t.length;n++)if(e<t[n])return n;return t.length-1}function ed(e,t,n,a,s){let i=e.slice();if(t===a)return i[a]=s,i;let r=t<a?1:-1;for(let l=t;l!==a+r;l+=r){let c=(l-t)/(a-t);i[l]=Math.round((n+(s-n)*c)*100)/100}return i}function td(e,t){let n=e.steps[t],a=(e.shapes??[]).find(i=>i.value===n.shape),s=e.played!==void 0&&t>=e.played?", not playing":"";return`Step ${t+1} of ${e.steps.length}: ${Math.round(n.level*100)}%${a?`, ${a.label}`:""}${s}`}function st(e,t){let n=document.createElementNS(Xc,e);for(let[a,s]of Object.entries(t))n.setAttribute(a,String(s));return n}function Wi(e){let t=st("svg",{class:"nc-lsteps-ico",viewBox:"0 0 20 10","aria-hidden":"true",focusable:"false"});return t.append(st("path",{d:e})),t}function nd(e,t){let n=document.createElement("div");n.className="nc-lsteps",n.dataset.ncId=e.id,n.dataset.ncLsteps="",n.setAttribute("role","group");let a=document.createElement("div");a.className="nc-lsteps-plot",a.tabIndex=0,a.setAttribute("role","slider"),a.setAttribute("aria-orientation","vertical"),a.setAttribute("aria-valuemin","0"),a.setAttribute("aria-valuemax","100"),a.setAttribute("aria-keyshortcuts","ArrowLeft ArrowRight ArrowUp ArrowDown PageUp PageDown Enter");let s=document.createElement("div");s.className="nc-lsteps-axis",s.setAttribute("aria-hidden","true");let i=document.createElement("div");i.className="nc-lsteps-shapes",i.setAttribute("role","tablist");let r=document.createElement("div");r.className="nc-lsteps-pick",r.setAttribute("role","menu"),r.hidden=!0,n.append(a,s,i,r);let l=document.createElement("i");l.className="nc-token-probe",l.dataset.ncProbe="",n.append(l);let c={control:e,lookup:t,focus:0,drag:null,timer:0,loop:0,last:-2,lastLocked:null,count:-1,shapeKey:"",outside:null};return be.set(n,c),sd(n,a),od(n,r),Ki(n,e),n}function ve(e){let t=be.get(e),n=t?.lookup?.(e);return n?.type==="levelSteps"?n:t?.control}function ad(e){return[...e.querySelectorAll(".nc-lsteps-step")].map(t=>t.getBoundingClientRect().right)}function ma(e,t){let n=(e.querySelector(".nc-lsteps-step")??e).getBoundingClientRect(),a=ad(e);return{i:Zc(t.clientX,a),level:Qc(t.clientY-n.top,n.height)}}function sd(e,t){let n=be.get(e),a=()=>{n.timer&&(clearTimeout(n.timer),n.timer=0)};t.addEventListener("pointerdown",i=>{let r=ve(e);if(!r||i.button>0||!r.steps.length)return;i.preventDefault(),qn(e),t.setPointerCapture?.(i.pointerId);let l=ma(t,i),c=r.steps.map(d=>d.level);n.drag={id:i.pointerId,x:i.clientX,y:i.clientY,start:c,levels:c,i:l.i,level:l.level,moved:!1,long:!1},n.focus=l.i,ko(e,l.i,l.level,l.i,l.level,!1),a(),n.timer=setTimeout(()=>{n.timer=0;let d=n.drag;!d||d.moved||(d.long=!0,ve(e)?.onLevels(d.start.slice(),!0),fa(e,d.i))},Kc)}),t.addEventListener("pointermove",i=>{let r=n.drag;if(!r||r.id!==i.pointerId||r.long||!r.moved&&Math.hypot(i.clientX-r.x,i.clientY-r.y)<Yc)return;r.moved=!0,a();let l=ma(t,i);ko(e,r.i,r.level,l.i,l.level,!1),r.i=l.i,r.level=l.level});let s=i=>{let r=n.drag;!r||r.id!==i.pointerId||(a(),n.drag=null,t.releasePointerCapture?.(i.pointerId),r.long||ve(e)?.onLevels(r.levels.slice(),!0),ja(e,-1))};t.addEventListener("pointerup",s),t.addEventListener("pointercancel",i=>{let r=n.drag;!r||r.id!==i.pointerId||(a(),n.drag=null,r.long||ve(e)?.onLevels(r.start.slice(),!0),ja(e,-1))}),t.addEventListener("contextmenu",i=>{ve(e)?.onShape&&(i.preventDefault(),fa(e,ma(t,i).i))}),t.addEventListener("keydown",i=>{let r=ve(e);if(!r||!r.steps.length)return;let l=r.steps.length,c=Math.min(n.focus,l-1),d=r.steps[c].level,p=u=>{let h=r.steps.map(g=>g.level);h[c]=Math.round(Math.max(0,Math.min(1,u))*100)/100,r.onLevels(h,!0)};switch(i.key){case"ArrowLeft":n.focus=(c-1+l)%l;break;case"ArrowRight":n.focus=(c+1)%l;break;case"ArrowUp":p(d+(i.shiftKey?.01:.05));break;case"ArrowDown":p(d-(i.shiftKey?.01:.05));break;case"PageUp":p(d+.25);break;case"PageDown":p(d-.25);break;case"Home":p(1);break;case"End":p(0);break;case"Enter":case" ":if(!r.onShape)return;fa(e,c);break;default:return}i.preventDefault(),Oa(e)}),t.addEventListener("focus",()=>Oa(e)),t.addEventListener("blur",()=>{for(let i of t.querySelectorAll("[data-focus]"))i.removeAttribute("data-focus")})}function ko(e,t,n,a,s,i){let r=be.get(e).drag;r&&(r.levels=ed(r.levels,t,n,a,s),ja(e,a,r.levels[a]),ve(e)?.onLevels(r.levels.slice(),i))}function ja(e,t,n){for(let a of e.querySelectorAll(".nc-lsteps-step"))Number(a.dataset.i)===t?(a.dataset.dragging="true",a.dataset.level=`${Math.round(n*100)}%`):a.removeAttribute("data-dragging")}function Oa(e){let t=be.get(e),n=e.querySelector(".nc-lsteps-plot"),a=ve(e);if(!n||!a)return;for(let i of n.querySelectorAll(".nc-lsteps-step"))Number(i.dataset.i)===t.focus?i.dataset.focus="true":i.removeAttribute("data-focus");let s=Math.min(t.focus,a.steps.length-1);n.setAttribute("aria-valuenow",String(Math.round((a.steps[s]?.level??0)*100))),n.setAttribute("aria-valuetext",td(a,s))}function od(e,t){t.addEventListener("keydown",n=>{if(n.key==="Escape"){n.preventDefault(),qn(e,!0);return}let a=[...t.querySelectorAll("button")],s=a.indexOf(n.target);(n.key==="ArrowRight"||n.key==="ArrowDown")&&(n.preventDefault(),a[(s+1)%a.length]?.focus()),(n.key==="ArrowLeft"||n.key==="ArrowUp")&&(n.preventDefault(),a[(s-1+a.length)%a.length]?.focus())}),be.get(e).outside=n=>{!t.hidden&&!t.contains(n.target)&&qn(e)}}function fa(e,t){let n=ve(e),a=e.querySelector(".nc-lsteps-pick"),s=e.querySelector(".nc-lsteps-plot");if(!n?.onShape||!a||!s)return;let i=be.get(e);i.focus=t,a.textContent="";let r=document.createElement("span");r.className="nc-lsteps-pick-head",r.textContent=`Step ${t+1}`,a.append(r);for(let g of n.shapes??[]){let v=document.createElement("button");v.type="button",v.setAttribute("role","menuitemradio"),v.setAttribute("aria-checked",n.steps[t]?.shape===g.value?"true":"false"),g.icon&&v.append(Wi(g.icon)),v.append(document.createTextNode(g.label)),v.addEventListener("click",()=>{ve(e)?.onShape?.(t,g.value),qn(e,!0)}),a.append(v)}a.setAttribute("aria-label",`Shape of step ${t+1}`),a.hidden=!1,e.ownerDocument.addEventListener("pointerdown",i.outside,!0);let l=s.querySelector(`.nc-lsteps-step[data-i="${t}"]`),c=e.getBoundingClientRect(),d=l?.getBoundingClientRect(),p=a.getBoundingClientRect().width,u=d?d.left+d.width/2-c.left:0,h=Math.max(0,Math.min(c.width-p,u-p/2));a.style.setProperty("--nc-lsteps-pick-x",`${Math.round(h)}px`),a.querySelector('[aria-checked="true"]')?.focus?.()??a.querySelector("button")?.focus?.()}function qn(e,t=!1){let n=e.querySelector(".nc-lsteps-pick");!n||n.hidden||(e.ownerDocument.removeEventListener("pointerdown",be.get(e).outside,!0),n.hidden=!0,n.textContent="",t&&e.querySelector(".nc-lsteps-plot")?.focus?.())}function id(e,t){let n=be.get(e),a=e.querySelector(".nc-lsteps-plot"),s=e.querySelector(".nc-lsteps-axis");if(n.count!==t){n.count=t,a.textContent="",s.textContent="";for(let i=0;i<t;i++){let r=document.createElement("div");r.className="nc-lsteps-step",r.dataset.i=String(i),i%4===0&&i>0&&(r.dataset.beat="true");let l=st("svg",{viewBox:"0 0 100 100",preserveAspectRatio:"none","aria-hidden":"true",focusable:"false"});l.append(st("rect",{class:"nc-lsteps-level",x:0,y:100,width:100,height:0}),st("path",{class:"nc-lsteps-env",d:""}),st("path",{class:"nc-lsteps-top",d:""}),st("line",{class:"nc-lsteps-floor",x1:0,y1:100,x2:100,y2:100})),r.append(l),a.append(r);let c=document.createElement("span");i%4===0&&(c.textContent=String(i+1)),i%4===0&&i>0&&(c.dataset.beat="true"),s.append(c)}}}function Ki(e,t){let n=be.get(e);if(!n)return;n.control=t;let a=t.steps.length;id(e,a),e.setAttribute("aria-label",t.label??"Steps"),t.help?e.setAttribute("data-nc-help",t.help):e.removeAttribute("data-nc-help"),e.dataset.on=t.on===!1?"false":"true";let s=e.querySelector(".nc-lsteps-plot");s.setAttribute("aria-label",t.label??"Steps");let i=Math.max(.5,Math.min(.75,t.swing??.5)),r=s.querySelectorAll(".nc-lsteps-step"),l=e.querySelectorAll(".nc-lsteps-axis > span");t.steps.forEach((g,v)=>{let w=r[v];if(!w)return;let b=String((v%2?1-i:i)*2);w.style.setProperty("--nc-lsteps-grow",b),l[v]?.style.setProperty("--nc-lsteps-grow",b),t.played!==void 0&&v>=t.played?w.dataset.out="true":w.removeAttribute("data-out"),w.dataset.zero=g.level<=0?"true":"false";let y=Math.max(0,Math.min(1,g.level)),f=w.querySelector(".nc-lsteps-level");f.setAttribute("y",String(100-y*100)),f.setAttribute("height",String(y*100));let m=t.curve?t.curve(v,ha):null,E="M0 100",S="";for(let x=0;x<=ha;x++){let k=m?Math.max(0,Math.min(1,m[x]??y)):y,M=x/ha*100,C=100-k*100;E+=` L${M.toFixed(2)} ${C.toFixed(2)}`,S+=`${x?" L":"M"}${M.toFixed(2)} ${C.toFixed(2)}`}w.querySelector(".nc-lsteps-env").setAttribute("d",`${E} L100 100 Z`),w.querySelector(".nc-lsteps-top").setAttribute("d",S)});let c=e.querySelector(".nc-lsteps-shapes"),d=(t.shapes??[]).map(g=>`${g.value}:${g.label}`).join();if(d!==n.shapeKey){n.shapeKey=d,c.textContent="";for(let g of t.shapes??[]){let v=document.createElement("button");v.type="button",v.className="nc-lsteps-shape",v.setAttribute("role","tab"),v.dataset.shape=String(g.value),g.icon&&v.append(Wi(g.icon)),v.append(document.createTextNode(g.label)),v.addEventListener("click",()=>ve(e)?.onShapeAll?.(g.value)),c.append(v)}}c.hidden=!(t.shapes?.length&&t.onShapeAll),c.setAttribute("aria-label",t.shapesLabel??"Shape of every step");let p=t.played??a,u=t.steps[0]?.shape,h=t.steps.slice(0,p).every(g=>g.shape===u);for(let g of c.querySelectorAll(".nc-lsteps-shape")){let v=h&&g.dataset.shape===String(u);g.setAttribute("aria-selected",v?"true":"false"),g.tabIndex=v||!h&&g===c.firstElementChild?0:-1}n.focus>=a&&(n.focus=0),Oa(e),n.last=-2,rd(e)}function rd(e){let t=be.get(e),n=e.ownerDocument?.defaultView;if(!t||t.loop||!t.control.playhead||!n?.requestAnimationFrame){t&&!t.control.playhead&&ga(e,null);return}let a=0,s=i=>{if(t.loop=0,!e.isConnected||!t.control.playhead){ga(e,null);return}i-a>=Jc&&(a=i,ga(e,t.control.playhead())),t.loop=n.requestAnimationFrame(s)};t.loop=n.requestAnimationFrame(s)}function ga(e,t){let n=be.get(e),a=t&&Number.isInteger(t.step)?t.step:-1,s=!!t?.locked;if(!(n.last===a&&n.lastLocked===s)){n.last=a,n.lastLocked=s;for(let i of e.querySelectorAll(".nc-lsteps-step"))Number(i.dataset.i)===a?(i.dataset.playhead="true",i.dataset.locked=s?"true":"false"):(i.removeAttribute("data-playhead"),i.removeAttribute("data-locked"));e.dataset.free=t&&!s?"true":"false"}}var ld=.8912509381337456,Ha=32,cd=250,dd=1200,pd=.2,Yi=1.5;function ud(e){let t=Number(e);if(!(t>0))return 0;let n=(20*Math.log10(t)- -48)/48;return n<=0?0:n>=1?1:n}function hd(e=globalThis.document){let t=e.createElement("span");t.className="nc-fx-level",t.setAttribute("aria-hidden","true"),t.dataset.ncRows="2";for(let n of["in","out"]){let a=e.createElement("span");a.className="nc-fx-level-bar",a.dataset.ncLevel=n;let s=e.createElement("span");s.className="nc-fx-level-fill",a.append(s),t.append(a)}return t}var Dn=new WeakMap,Eo=new WeakMap;function Ao(e,t,n){let a=e.ownerDocument?.defaultView;if(typeof a?.getComputedStyle!="function")return n;let s=String(a.getComputedStyle(e).getPropertyValue(`--nc-ui-${t}`)??"").trim(),i=Number.parseFloat(s);return Number.isFinite(i)?s.endsWith("ms")?i/1e3:i:n}function md(e){let t=Eo.get(e);if(t)return t;let n=e.defaultView;t={doc:e,recs:new Set,io:null,raf:0,timer:0,last:0,loud:0,idle:!1,frames:0};let a=n?.IntersectionObserver;return a&&(t.io=new a(s=>{for(let i of s){let r=Dn.get(i.target);r&&(r.seen.set(i.target,i.isIntersecting),Wt(r))}kt(t)})),e.addEventListener("visibilitychange",()=>{for(let s of t.recs)Wt(s);kt(t)}),Eo.set(e,t),t}var Ji=e=>e.els.some(t=>t.isConnected);function fd(e){if(!e.loop.io)return Ji(e);for(let t of e.els)if(e.seen.get(t)===!0&&t.isConnected)return!0;return!1}function Wt(e){let t=!e.dead&&!!e.source&&fd(e)&&e.loop.doc.visibilityState!=="hidden";if(t&&!e.open){let n=typeof e.source.open=="function"?e.source.open():!0;e.open=n!==!1,e.open&&(e.loop.loud=Ps(e.loop))}else!t&&e.open&&(e.open=!1,e.source?.close?.(),Va(e))}function Ps(e){return e.doc.defaultView?.performance?.now()??Date.now()}function kt(e){let t=!1;for(let n of e.recs)n.open&&(t=!0);if(!t){Xi(e);return}e.idle&&e.timer&&(e.doc.defaultView?.clearTimeout(e.timer),e.timer=0,e.idle=!1,e.loud=Ps(e)),!e.raf&&!e.timer&&_a(e,!1)}function _a(e,t){let n=e.doc.defaultView;if(!n)return;let a=()=>So(e,Ps(e));t?e.timer=n.setTimeout(()=>(e.timer=0,a()),cd):typeof n.requestAnimationFrame=="function"?e.raf=n.requestAnimationFrame(s=>(e.raf=0,So(e,s))):e.timer=n.setTimeout(()=>(e.timer=0,a()),Ha)}function Xi(e){let t=e.doc.defaultView;e.raf&&t?.cancelAnimationFrame?.(e.raf),e.timer&&t?.clearTimeout(e.timer),e.raf=0,e.timer=0,e.idle=!1,e.last=0}function So(e,t){if(t-e.last<Ha-4&&!e.idle&&e.last){_a(e,!1);return}let n=e.last?Math.min(.25,(t-e.last)/1e3):Ha/1e3;e.last=t,e.frames++;let a=!1,s=!1;for(let i of e.recs){if(!Ji(i)){(i.placed||e.frames-i.born>90)&&Qi(i);continue}i.placed=!0,i.open&&(s=!0,gd(i,n,t)&&(e.loud=t),(i.disp[0]>0||i.disp[1]>0)&&(a=!0))}if(!s){Xi(e);return}e.idle=t-e.loud>dd&&!a,_a(e,e.idle)}function gd(e,t,n){if(e.fall<0){let h=e.els[0];e.fall=Ao(h,"motion-meter-fall",pd),e.hold=Ao(h,"motion-meter-hold",Yi)}let a=null;try{a=e.source.read()}catch{a=null}let s=typeof a=="number",i=s?a:Number(a?.in)||0,r=!s&&a!==null&&typeof a=="object"&&typeof a.out=="number",l=r&&Number(a.out)||0,c=r?"2":"1";if(e.rows!==c){e.rows=c;for(let h of e.els)h.dataset.ncRows=c}let d=e.fall>0?Math.exp(-t/e.fall):0,p=[i,l],u=!1;for(let h=0;h<2;h++){let g=ud(p[h]);g>0&&(u=!0),e.disp[h]=g>=e.disp[h]?g:g+(e.disp[h]-g)*d,e.disp[h]<.001&&(e.disp[h]=0),p[h]>=ld&&(e.clipAt[h]=n);let v=e.clipAt[h]>0&&n-e.clipAt[h]<e.hold*1e3;Ua(e,h,e.disp[h],v)}return u}function Ua(e,t,n,a){let s=Math.round(n*1e3)/1e3,i=a?"true":"false";if(!(e.shown[t]===s&&e.clipShown[t]===i)){e.shown[t]=s,e.clipShown[t]=i;for(let r of e.els){let l=r.children[t]?.firstElementChild;l&&(l.style.transform=`scaleY(${s})`,l.dataset.clip=i)}}}function Va(e){e.disp[0]=0,e.disp[1]=0,e.clipAt[0]=0,e.clipAt[1]=0,Ua(e,0,0,!1),Ua(e,1,0,!1)}function Qi(e){e.open&&(e.open=!1,e.source?.close?.()),e.dead=!0,e.loop.recs.delete(e);for(let t of e.els)e.loop.io?.unobserve(t),Dn.get(t)===e&&Dn.delete(t)}function bd(e,t){let n=(Array.isArray(e)?e:[e]).filter(Boolean),a=n[0]?.ownerDocument??globalThis.document,s=md(a),i={els:n,source:t??null,loop:s,open:!1,dead:!1,seen:new Map,born:s.frames,placed:!1,disp:[0,0],shown:[-1,-1],clipShown:["",""],clipAt:[0,0],fall:-1,hold:Yi,rows:""};for(let r of n)Dn.set(r,i),s.io?.observe(r);if(s.recs.add(i),Va(i),!s.io){let r=a.defaultView,l=()=>{Wt(i),kt(s)};typeof r?.requestAnimationFrame=="function"?r.requestAnimationFrame(l):setTimeout(l,0)}return{set(r){let l=r??null;if(!i.dead){if(l===i.source){Wt(i),kt(s);return}i.open&&(i.open=!1,i.source?.close?.(),Va(i)),i.source=l,Wt(i),kt(s)}},destroy(){i.dead||Qi(i),kt(s)}}}var yd=[-48,-24,-12,0],Ga="−",Mo=e=>e>0?20*Math.log10(e):-1/0;function Jt(e){return e>-48?e>=0?1:(e- -48)/48:0}function Zi(e){return e>0?e>=24?1:e/24:0}function Wa(e,t=!1){if(t)return`${e>.05?Ga:""}${Math.abs(e).toFixed(1)} dB`;if(!(e>-48))return"—";let n=Math.round(e*10)/10;return`${n<0?Ga:n>0?"+":""}${Math.abs(n).toFixed(1)}`}function ye(e,t,n){let a=e.createElement("span");return a.className=t,n!==void 0&&(a.textContent=n),a}function wd(e=globalThis.document){xd(e);let t=e.createElement("div");t.className="nc-comp-gauge",t.setAttribute("aria-hidden","true");for(let[a,s]of[["in","In"],["gr","GR"],["out","Out"]]){t.append(ye(e,"nc-comp-gauge-label",s));let i=ye(e,"nc-comp-gauge-bar");i.dataset.ncGauge=a,i.append(ye(e,"nc-comp-gauge-fill"),ye(e,"nc-comp-gauge-peak")),a!=="gr"&&i.append(ye(e,"nc-comp-gauge-hot")),a==="in"&&i.append(ye(e,"nc-comp-gauge-th")),t.append(i,ye(e,"nc-comp-gauge-val",a==="gr"?Wa(0,!0):Wa(-1/0)))}let n=ye(e,"nc-comp-gauge-ticks");for(let a of yd){let s=ye(e,"",a===0?"0":`${Ga}${-a}`);s.style.left=`${Jt(a)*100}%`,n.append(s)}return t.append(ye(e,""),n,ye(e,"")),t}var vd=`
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
`;function xd(e){if(!e?.head||e.head.querySelector("style[data-nc-comp-gauge]"))return;let t=e.createElement("style");t.dataset.ncCompGauge="",t.textContent=vd,e.head.append(t)}var Bn=new WeakMap,To=new WeakMap;function Co(e,t,n){let a=e.ownerDocument?.defaultView;if(typeof a?.getComputedStyle!="function")return n;let s=String(a.getComputedStyle(e).getPropertyValue(`--nc-ui-${t}`)??"").trim(),i=Number.parseFloat(s);return Number.isFinite(i)?s.endsWith("ms")?i/1e3:i:n}var In=e=>e.doc.defaultView?.performance?.now()??Date.now();function $d(e){let t=To.get(e);if(t)return t;let n=e.defaultView;t={doc:e,recs:new Set,io:null,raf:0,timer:0,last:0,loud:0,idle:!1};let a=n?.IntersectionObserver;return a&&(t.io=new a(s=>{for(let i of s){let r=Bn.get(i.target);r&&(r.seen=i.isIntersecting,Rn(r))}jn(t)})),e.addEventListener("visibilitychange",()=>{for(let s of t.recs)Rn(s);jn(t)}),To.set(e,t),t}function Rn(e){let t=e.loop.io?e.seen&&e.el.isConnected:e.el.isConnected,n=!e.dead&&!!e.source&&t&&e.loop.doc.visibilityState!=="hidden";if(n&&!e.open){let a=typeof e.source.open=="function"?e.source.open():!0;e.open=a!==!1,e.open&&(e.loop.loud=In(e.loop))}else!n&&e.open&&(e.open=!1,e.source?.close?.(),Ya(e))}function jn(e){let t=!1;for(let n of e.recs)n.open&&(t=!0);if(!t)return er(e);e.idle&&e.timer&&(e.doc.defaultView?.clearTimeout(e.timer),e.timer=0,e.idle=!1,e.loud=In(e)),!e.raf&&!e.timer&&Ka(e,!1)}function Ka(e,t){let n=e.doc.defaultView;n&&(t?e.timer=n.setTimeout(()=>(e.timer=0,ba(e,In(e))),250):typeof n.requestAnimationFrame=="function"?e.raf=n.requestAnimationFrame(a=>(e.raf=0,ba(e,a))):e.timer=n.setTimeout(()=>(e.timer=0,ba(e,In(e))),32))}function er(e){let t=e.doc.defaultView;e.raf&&t?.cancelAnimationFrame?.(e.raf),e.timer&&t?.clearTimeout(e.timer),e.raf=0,e.timer=0,e.idle=!1,e.last=0}function ba(e,t){if(e.last&&!e.idle&&t-e.last<28)return Ka(e,!1);let n=e.last?Math.min(.25,(t-e.last)/1e3):32/1e3;e.last=t;let a=!1,s=!1;for(let i of e.recs){if(!i.el.isConnected){i.placed&&tr(i);continue}i.placed=!0,i.open&&(a=!0,kd(i,n,t)&&(e.loud=t),i.disp.some(r=>r>0)&&(s=!0))}if(!a)return er(e);e.idle=t-e.loud>1200&&!s,Ka(e,e.idle)}function kd(e,t,n){e.fall<0&&(e.fall=Co(e.el,"motion-meter-fall",.2),e.hold=Co(e.el,"motion-meter-hold",1.5));let a=null;try{a=e.source.read()}catch{a=null}let s=e.on();!s&&e.wasOn&&(e.disp[1]=e.disp[2]=0,e.peakDb[1]=0,e.peakDb[2]=-1/0),e.wasOn=s;let i=Mo(Number(a?.in)||0),r=s?Mo(Number(a?.out)||0):-1/0,l=s?Math.max(0,Number(a?.gr)||0):0,c=[Jt(i),Zi(l),Jt(r)],d=[i,l,r],p=e.fall>0?Math.exp(-t/e.fall):0;for(let u=0;u<3;u++){let h=c[u];e.disp[u]=h>=e.disp[u]?h:h+(e.disp[u]-h)*p,e.disp[u]<.001&&(e.disp[u]=0);let g=d[u]>=e.peakDb[u];(g||n-e.peakAt[u]>e.hold*1e3)&&(g?(e.peakDb[u]=d[u],e.peakAt[u]=n):e.peakDb[u]=Math.max(u===1?l:d[u],e.peakDb[u]-t*20))}return Fs(e,s),i>-48||l>0}function Fs(e,t){let n=e.el.querySelectorAll(":scope > .nc-comp-gauge-bar"),a=e.el.querySelectorAll(":scope > .nc-comp-gauge-val"),s=t?"false":"true";e.el.dataset.ncOff!==s&&(e.el.dataset.ncOff=s);for(let c=0;c<3;c++){let d=n[c];if(!d)continue;let p=c===1,u=Math.round(e.disp[c]*1e3)/1e3,h=p?Zi(e.peakDb[c]):Jt(e.peakDb[c]),g=!p&&e.peakDb[c]>=-1?"true":"false",v=`${u}|${Math.round(h*1e3)}|${g}`;if(e.shown[c]!==v){e.shown[c]=v;let b=d.children[0],y=d.children[1];b.style.transform=`scaleX(${u})`,y.style.left=p?`${(1-h)*100}%`:`${h*100}%`,y.hidden=h<=0,d.dataset.hot=g}let w=Wa(e.peakDb[c],p);a[c]&&a[c].textContent!==w&&(a[c].textContent=w)}let i=e.el.querySelector(".nc-comp-gauge-th"),r=e.threshold(),l=typeof r=="number"&&Number.isFinite(r)?`${Jt(r)*100}%`:"";i&&i.style.left!==l&&(i.style.left=l,i.hidden=!l)}function Ya(e){e.disp=[0,0,0],e.peakDb=[-1/0,0,-1/0],e.peakAt=[0,0,0],e.shown=["","",""],Fs(e,e.on())}function tr(e){e.open&&(e.open=!1,e.source?.close?.()),e.dead=!0,e.loop.recs.delete(e),e.loop.io?.unobserve(e.el),Bn.get(e.el)===e&&Bn.delete(e.el)}function Ed(e,t){let n=e.ownerDocument??globalThis.document,a=$d(n),s={el:e,loop:a,open:!1,dead:!1,seen:!1,placed:!1,source:t?.source??null,threshold:t?.threshold??(()=>null),on:t?.on??(()=>!0),wasOn:!0,disp:[0,0,0],peakDb:[-1/0,0,-1/0],peakAt:[0,0,0],shown:["","",""],fall:-1,hold:1.5};if(Bn.set(e,s),a.recs.add(s),a.io?.observe(e),Ya(s),!a.io){let i=n.defaultView,r=()=>{Rn(s),jn(a)};typeof i?.requestAnimationFrame=="function"?i.requestAnimationFrame(r):setTimeout(r,0)}return{set(i){if(s.dead)return;s.threshold=i?.threshold??s.threshold,s.on=i?.on??s.on;let r=i?.source??null;r!==s.source&&(s.open&&(s.open=!1,s.source?.close?.()),s.source=r,Ya(s)),Fs(s,s.on()),Rn(s),jn(a)},destroy(){tr(s)}}}var nr={slop:8,longPressMs:500,pitchPx:16},Ad=class{constructor(e,t,n=nr){this.hit=e,this.emit=t,this.config=n,this.phase="idle",this.pointer=-1,this.pad=-1,this.x0=0,this.y0=0,this.t0=0,this.degrees=0,this.lastPad=-1}get state(){return this.phase}down(e,t,n,a){if(this.phase!=="idle")return!1;let s=this.hit(t,n);return s<0?!1:(this.phase="pending",this.pointer=e,this.pad=s,this.x0=t,this.y0=n,this.t0=a,this.degrees=0,!0)}tick(e){this.phase==="pending"&&e-this.t0>=this.config.longPressMs&&(this.phase="long",this.emit({kind:"long",pad:this.pad}))}move(e,t,n,a){if(e!==this.pointer)return;let s=t-this.x0,i=n-this.y0;if(this.phase==="pending"){if(this.tick(a),this.phase!=="pending"||Math.hypot(s,i)<this.config.slop)return;Math.abs(i)>=Math.abs(s)?this.phase="pitch":(this.phase="paint",this.lastPad=this.pad,this.emit({kind:"paint",pad:this.pad,phase:"start"}))}if(this.phase==="pitch"){let r=Math.trunc(-i/this.config.pitchPx);r!==this.degrees&&(this.degrees=r,this.emit({kind:"pitch",pad:this.pad,degrees:r,phase:"move"}))}else if(this.phase==="paint"){let r=this.hit(t,n);r>=0&&r!==this.lastPad&&(this.lastPad=r,this.emit({kind:"paint",pad:r,phase:"enter"}))}}up(e,t,n,a){e===this.pointer&&(this.phase==="pending"&&this.move(e,t,n,a),this.phase==="pending"?this.emit({kind:"tap",pad:this.pad}):this.phase==="pitch"?this.emit({kind:"pitch",pad:this.pad,degrees:this.degrees,phase:"commit"}):this.phase==="paint"&&this.emit({kind:"paint-end"}),this.reset())}cancel(e){e===this.pointer&&(this.phase==="pitch"?this.emit({kind:"pitch",pad:this.pad,degrees:0,phase:"cancel"}):this.phase==="paint"&&this.emit({kind:"paint-end"}),this.reset())}reset(){this.phase="idle",this.pointer=-1,this.pad=-1,this.lastPad=-1,this.degrees=0}};function Sd(e,t,n,a=nr){let s=!1,i=0,r=(d,p)=>{let u=e.ownerDocument.elementFromPoint?.(d,p),h=[...e.querySelectorAll(t)],g=u?h.findIndex(b=>b===u||b.contains(u)):-1;if(g>=0)return g;let v=-1,w=Number.POSITIVE_INFINITY;return h.forEach((b,y)=>{if(b.hidden)return;let f=b.getBoundingClientRect();if(p<f.top||p>f.bottom)return;let m=Math.abs(d-(f.left+f.width/2));m<w&&m<=f.width&&(v=y,w=m)}),v},l=new Ad(r,d=>{(d.kind==="paint"||d.kind==="long")&&(s=!0),n(d)},a),c=()=>{i&&clearTimeout(i),i=0};return e.addEventListener("pointerdown",d=>{d.button>0||(s=!1,l.down(d.pointerId,d.clientX,d.clientY,d.timeStamp)&&(c(),i=setTimeout(()=>l.tick(performance.now()),a.longPressMs)))}),e.addEventListener("pointermove",d=>{l.state!=="idle"&&(l.move(d.pointerId,d.clientX,d.clientY,d.timeStamp),l.state!=="pending"&&c())}),e.addEventListener("pointerup",d=>{c(),l.up(d.pointerId,d.clientX,d.clientY,d.timeStamp)}),e.addEventListener("pointercancel",d=>{c(),l.cancel(d.pointerId)}),e.addEventListener("click",d=>{s&&(s=!1,d.stopPropagation(),d.preventDefault())},!0),e.addEventListener("contextmenu",d=>d.preventDefault()),l}var ar="netcomposer.groups.v1";function zs(){try{return globalThis.localStorage??null}catch{return null}}function qs(e=zs(),t=ar){try{let n=JSON.parse(e?.getItem(t)??"{}"),a=new Map;if(n&&typeof n=="object"&&!Array.isArray(n))for(let[s,i]of Object.entries(n))typeof i=="boolean"&&a.set(s,i);return a}catch{return new Map}}function sr(e,t,n,a=ar){let s=qs(e,a);s.set(t,n);try{e?.setItem(a,JSON.stringify(Object.fromEntries(s)))}catch{}}function Md(e,t=zs()){return qs(t).get(e.id)??e.open===!0}function Td(e,t,n){let a=document.createElement("div");a.className="nc-group",a.dataset.ncId=e.id;let s=document.createElement("button");s.type="button",s.className="nc-group-toggle",s.id=`${e.id}-group-toggle`;let i=document.createElement("span");i.className="nc-group-title";let r=document.createElement("span");r.className="nc-group-summary";let l=document.createElement("span");l.className="nc-group-mark",l.setAttribute("aria-hidden","true"),s.append(i,r,l);let c=document.createElement("div");c.className="nc-group-body",c.id=`${e.id}-group-body`,c.setAttribute("role","group"),c.setAttribute("aria-labelledby",s.id),s.setAttribute("aria-controls",c.id);for(let d of e.controls)c.append(n(d,t));return s.addEventListener("click",()=>{let d=a.dataset.ncOpen!=="true";sr(zs(),e.id,d),Ja(a,d);let p=t(a);p?.type==="group"&&p.onToggle?.(d)}),a.append(s,c),or(a,e),Ja(a,Md(e)),ir(a,e),a}function Ja(e,t){e.dataset.ncOpen=t?"true":"false";let n=e.querySelector(":scope > .nc-group-toggle"),a=e.querySelector(":scope > .nc-group-body");n?.setAttribute("aria-expanded",t?"true":"false");let s=n?.querySelector(".nc-group-mark");s&&(s.textContent=t?"−":"+"),a instanceof HTMLElement&&(a.hidden=!t&&e.dataset.ncCollapse!=="phone")}function or(e,t){let n=t.collapse==="phone"?"phone":void 0;return e.dataset.ncCollapse===n?!1:(n?e.dataset.ncCollapse=n:delete e.dataset.ncCollapse,!0)}function ir(e,t){or(e,t)&&Ja(e,e.dataset.ncOpen==="true");let n=e.querySelector(":scope > .nc-group-toggle > .nc-group-title");n&&n.textContent!==t.title&&(n.textContent=t.title);let a=e.querySelector(":scope > .nc-group-toggle > .nc-group-summary"),s=t.summary??"";a&&a.textContent!==s&&(a.textContent=s)}var hn="application/x-nc-pad",Lo="http://www.w3.org/2000/svg";function Cd(e){let t=Math.floor((e?.length??0)/2);if(!t)return"";let n=Math.min(48,t),a=[],s=[];for(let i=0;i<n;i++){let r=Math.floor(i*t/n),l=Math.max(r+1,Math.floor((i+1)*t/n)),c=0,d=0;for(let u=r;u<l;u++)c=Math.min(c,e[2*u]??0),d=Math.max(d,e[2*u+1]??0);let p=n===1?50:i/(n-1)*100;a.push(`${p.toFixed(1)} ${(10-Math.min(1,d)*10).toFixed(2)}`),s.push(`${p.toFixed(1)} ${(10-Math.max(-1,c)*10).toFixed(2)}`)}return`M${a.join("L")}L${s.reverse().join("L")}Z`}function Ld(e,t){let n=document.createElement("div");n.className="nc-padgrid",n.dataset.ncId=e.id,n.dataset.ncRow="",n.setAttribute("role","group"),n.setAttribute("aria-label",e.label??"Pads");let a=document.createElement("div");return a.className="nc-padgrid-pads",a.dataset.ncColumns=String(e.columns??2),e.pads.forEach((s,i)=>a.append(Nd(n,i,t))),n.append(a),n.addEventListener("keydown",s=>{s.key==="Escape"&&En(n)}),lr(n,e),n}function Nd(e,t,n){let a=document.createElement("button");a.type="button",a.className="nc-padgrid-pad",a.dataset.ncPad=String(t);let s=document.createElement("span");s.className="nc-padgrid-pad-bar",s.setAttribute("aria-hidden","true");let i=document.createElement("span");i.className="nc-padgrid-pad-name";let r=document.createElement("span");r.className="nc-padgrid-pad-hint";let l=document.createElement("span");l.className="nc-padgrid-pad-badge";let c=document.createElementNS(Lo,"svg");c.setAttribute("class","nc-padgrid-pad-wave"),c.setAttribute("viewBox","0 0 100 20"),c.setAttribute("preserveAspectRatio","none"),c.setAttribute("aria-hidden","true");let d=document.createElementNS(Lo,"path");return c.append(d),a.append(s,i,r,l,c),Fd(e,a,t,n),i.addEventListener("dblclick",()=>{let p=n(e);p?.type==="padGrid"&&p.onRename&&a.dataset.empty!=="true"&&rr(e,a,t,n)}),a.addEventListener("dragstart",p=>{if(a.dataset.empty==="true"||!p.dataTransfer){p.preventDefault();return}p.dataTransfer.setData(hn,String(t)),p.dataTransfer.effectAllowed="copyMove",a.dataset.dragging="true"}),a.addEventListener("dragend",()=>delete a.dataset.dragging),a.addEventListener("dragover",p=>{let u=p.dataTransfer?.types??[];!u.includes("Files")&&!u.includes(hn)||(p.preventDefault(),p.stopPropagation(),p.dataTransfer&&(p.dataTransfer.dropEffect=u.includes(hn)&&!p.altKey?"move":"copy"),a.dataset.drop="true")}),a.addEventListener("dragleave",()=>delete a.dataset.drop),a.addEventListener("drop",p=>{delete a.dataset.drop;let u=n(e);if(u?.type!=="padGrid")return;let h=p.dataTransfer?.getData(hn);if(h!==void 0&&h!==""){p.preventDefault(),p.stopPropagation();let v=Number(h);v!==t&&u.onMove?.(v,t,p.altKey);return}let g=p.dataTransfer?.files?.[0];g&&(p.preventDefault(),p.stopPropagation(),u.onFile?.(t,g))}),a}function Pd(e,t,n){let a=n(e);a?.type==="padGrid"&&a.onPress(t)}function Fd(e,t,n,a){let s=0,i=!1,r=0,l=0,c=()=>{window.clearTimeout(s),s=0};t.addEventListener("pointerdown",d=>{if(d.button!==0)return;i=!1,r=d.clientX,l=d.clientY,c();let p=a(e);p?.type==="padGrid"&&(p.onDown?.(n),!(p.onDown&&d.pointerType==="mouse")&&(s=window.setTimeout(()=>{s=0,i=No(e,t,n,a)},450)))}),t.addEventListener("pointermove",d=>{s&&Math.hypot(d.clientX-r,d.clientY-l)>8&&c()});for(let d of["pointerup","pointercancel","pointerleave"])t.addEventListener(d,c);t.addEventListener("contextmenu",d=>{d.preventDefault(),c(),i=No(e,t,n,a)}),t.addEventListener("click",()=>{if(i){i=!1;return}Pd(e,n,a)})}function No(e,t,n,a){let s=a(e);if(s?.type!=="padGrid"||!s.menu)return!1;let i=s.menu(n);if(!i.length)return!1;En(e);let r=document.createElement("div");r.className="nc-slot-scrim",r.setAttribute("aria-hidden","true"),r.addEventListener("pointerdown",p=>{p.preventDefault(),p.stopPropagation(),En(e)}),r.addEventListener("click",p=>p.stopPropagation());let l=document.createElement("div");l.className="nc-slot-menu nc-padgrid-pad-menu",l.setAttribute("role","menu"),l.setAttribute("aria-label",t.getAttribute("aria-label")??"Pad");for(let p of i){let u=document.createElement("button");u.type="button",u.className="nc-menu-btn",u.setAttribute("role","menuitem"),u.dataset.ncMenuItem=p.id,u.textContent=p.label,u.addEventListener("click",()=>{En(e);let h=a(e);h?.type==="padGrid"&&(p.id==="rename"&&h.onRename?rr(e,t,n,a):h.onMenu?.(n,p.id))}),l.append(u)}e.append(r,l);let c=e.getBoundingClientRect(),d=t.getBoundingClientRect();return l.style.left=`${d.left-c.left}px`,l.style.top=`${d.bottom-c.top}px`,l.querySelector("button")?.focus(),!0}function rr(e,t,n,a){e.querySelector(":scope > .nc-padgrid-rename")?.remove();let s=a(e);if(s?.type!=="padGrid")return;let i=document.createElement("input");i.type="text",i.className="nc-padgrid-rename",i.maxLength=s.nameMax??24,i.value=s.pads[n]?.label??"",i.setAttribute("aria-label",`Name of pad ${n+1}`);let r=e.getBoundingClientRect(),l=t.getBoundingClientRect();i.style.left=`${l.left-r.left}px`,i.style.top=`${l.top-r.top}px`,i.style.width=`${l.width}px`;let c=!1,d=p=>{if(c)return;c=!0;let u=i.value.trim();i.remove(),t.focus();let h=a(e);p&&u&&h?.type==="padGrid"&&h.onRename?.(n,u)};i.addEventListener("keydown",p=>{p.stopPropagation(),p.key==="Enter"?d(!0):p.key==="Escape"&&d(!1)}),i.addEventListener("blur",()=>d(!0));for(let p of["pointerdown","click","dblclick"])i.addEventListener(p,u=>u.stopPropagation());e.append(i),i.focus(),i.select()}function En(e){for(let t of e.querySelectorAll(":scope > .nc-slot-scrim, :scope > .nc-padgrid-pad-menu"))t.remove()}function lr(e,t){let n=e.querySelectorAll(".nc-padgrid-pad");t.pads.forEach((a,s)=>{let i=n[s];if(!(i instanceof HTMLButtonElement))return;let r=i.querySelector(".nc-padgrid-pad-name"),l=i.querySelector(".nc-padgrid-pad-hint"),c=i.querySelector(".nc-padgrid-pad-wave path"),d=i.querySelector(".nc-padgrid-pad-badge");d&&(d.textContent=a.empty?"":a.badge??""),i.draggable=!a.empty,a.empty?(i.dataset.empty="true",r&&(r.textContent=t.emptyLabel??"Load"),l&&(l.textContent=t.emptyHint??"tap or drop"),c?.setAttribute("d","")):(delete i.dataset.empty,r&&(r.textContent=a.label),l&&(l.textContent=a.hint??""),c?.setAttribute("d",Cd(a.peaks))),!a.empty&&a.hint?i.dataset.hint="true":delete i.dataset.hint,a.lane?i.dataset.ncLane=String(a.lane):delete i.dataset.ncLane;let p=t.selected===s;p?i.dataset.selected="true":delete i.dataset.selected,i.setAttribute("aria-pressed",p?"true":"false"),a.playing?i.dataset.playing="true":delete i.dataset.playing,i.setAttribute("aria-label",a.empty?`Pad ${s+1}, empty: load a sample`:`Pad ${s+1}, ${a.label}${a.hint?`, ${a.hint}`:""}${a.badgeLabel?`, ${a.badgeLabel}`:""}${p?", selected":""}`)})}function he(){let e=document.createElement("i");return e.className="nc-token-probe",e.dataset.ncProbe="",e}function Zn(e,t){let n=document.createElement("div");n.className="nc-field",n.dataset.ncRow="",n.dataset.ncId=e;let a=document.createElement("label");a.className="nc-label",a.htmlFor=e,a.textContent=t;let s=document.createElement("span");return s.className="nc-readout",s.dataset.ncReadout="",n.append(a,s),n}function Po(e,t){let n=e.querySelector("[data-nc-probe]");e.textContent=t,n&&e.append(n)}function Xt(e){if(!Number.isFinite(e))return"";let t=Math.round(e*100)/100;return String(t)}var zd=450,Fo=8;function Te(){let e=document.createElement("span");return e.className="nc-hit",e.setAttribute("aria-hidden","true"),e}function qd(e){let t=ac(e,"target-min");return t>0?t:44}function Dd(e){if(!(e instanceof HTMLElement))return;let t=[...e.querySelectorAll(".nc-hit")],n=qd(e),a=n/2,s=t.map(i=>i.parentElement?.getBoundingClientRect()??null);for(let i=0;i<t.length;i++){let r=t[i],l=s[i];if(!(r instanceof HTMLElement)||!l||l.width===0||l.height===0)continue;if(l.width>=n&&l.height>=n){r.style.display="none";continue}let c=l.left+l.width/2,d=l.top+l.height/2,p=c-a,u=c+a,h=d-a,g=d+a;for(let v=0;v<t.length;v++){if(i===v)continue;let w=s[v];if(!w||w.width===0)continue;let b=w.left+w.width/2,y=w.top+w.height/2;Math.abs(y-d)<a*2&&(b>c?u=Math.min(u,(c+b)/2):b<c&&(p=Math.max(p,(c+b)/2))),Math.abs(b-c)<a*2&&(y>d?g=Math.min(g,(d+y)/2):y<d&&(h=Math.max(h,(d+y)/2)))}p=Math.min(p,l.left),u=Math.max(u,l.right),h=Math.min(h,l.top),g=Math.max(g,l.bottom),r.style.left=`${p-l.left}px`,r.style.top=`${h-l.top}px`,r.style.width=`${Math.max(0,u-p)}px`,r.style.height=`${Math.max(0,g-h)}px`,r.style.transform="none"}}function cr(){return'<svg viewBox="0 0 14 14" aria-hidden="true"><path fill="currentColor" d="M7 0 8.1 5.9 14 7 8.1 8.1 7 14 5.9 8.1 0 7 5.9 5.9Z"/></svg>'}function zo(){return'<svg viewBox="0 0 14 14" aria-hidden="true"><rect x="1" y="1" width="12" height="12" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.4"/><circle cx="4.5" cy="4.5" r="1.1" fill="currentColor"/><circle cx="9.5" cy="4.5" r="1.1" fill="currentColor"/><circle cx="7" cy="7" r="1.1" fill="currentColor"/><circle cx="4.5" cy="9.5" r="1.1" fill="currentColor"/><circle cx="9.5" cy="9.5" r="1.1" fill="currentColor"/></svg>'}function ct(e,t){switch(e.type){case"slider":return Bd(e,t);case"select":return Rd(e,t);case"toggle":return jd(e,t);case"button":return Od(e,t);case"readout":return Hd(e);case"label":return Gd(e);case"note":return qo(e);case"knob":return Yd(e,t);case"choice":return Jd(e,t);case"slotRow":return Xd(e,t);case"stepGrid":return tp(e,t);case"canvas":return op(e);case"fx":return mp(e,t);case"eqGraph":return Ic(e,t);case"levelSteps":return nd(e,t);case"group":return Td(e,t,ct);case"strip":return ip(e,t);case"stripAdd":return dp(e,t);case"padGrid":return Ld(e,t);case"moves":return Ud(e,t);default:return qo({id:"unknown",text:""})}}function ke(e,t){if(!(!(e instanceof Element)||e.dataset.ncId!==t.id)){if(t.type==="slider"&&e instanceof HTMLElement){let n=e.querySelector("input"),a=e.querySelector("label");a&&(a.textContent=t.label),n instanceof HTMLInputElement&&(n.disabled=t.disabled===!0,ur(n,t.modulated===!0),document.activeElement!==n&&(n.value=String(dr(t))),t.valueText?n.setAttribute("aria-valuetext",t.valueText):n.removeAttribute("aria-valuetext"));let s=e.querySelector("[data-nc-readout]");s&&(s.textContent=t.valueText??Xt(t.value))}else if(t.type==="select"){let n=e.querySelector("select");n instanceof HTMLSelectElement&&document.activeElement!==n&&(n.value=t.value)}else if(t.type==="toggle"&&e instanceof HTMLButtonElement)e.setAttribute("aria-pressed",t.pressed?"true":"false");else if(t.type==="button"&&e instanceof HTMLButtonElement)e.dataset.on=t.on?"true":"false",e.setAttribute("aria-pressed",t.on?"true":"false"),Po(e,t.label),t.ariaLabel?e.setAttribute("aria-label",t.ariaLabel):e.removeAttribute("aria-label");else if(t.type==="readout"){let n=e.querySelector("[data-nc-readout]");n&&(n.textContent=t.value)}else if(t.type==="label"||t.type==="note")Po(e,t.text),t.type==="note"&&e instanceof HTMLElement&&(t.tone?e.dataset.ncTone=t.tone:delete e.dataset.ncTone);else if(t.type==="knob"){e instanceof HTMLElement&&qe(e,t.help);let n=e.querySelector(".nc-knob");n instanceof HTMLElement&&Wd(n,t);let a=e.querySelector("[data-nc-readout]");a&&(a.textContent=t.valueText??Xt(t.value))}else if(t.type==="choice")hr(e,t);else if(t.type==="slotRow")fr(e,t);else if(t.type==="stepGrid")Qa(e,t);else if(t.type==="padGrid")lr(e,t);else if(t.type==="moves")pr(e,t);else if(t.type==="canvas"&&e instanceof HTMLElement){let n=e.querySelector("canvas");n instanceof HTMLCanvasElement&&Bi(n,t)}else if(t.type==="eqGraph")ji(e,t);else if(t.type==="levelSteps")Ki(e,t);else if(t.type==="strip"){wr(e,t);for(let n of t.sends??[]){let a=e.querySelector(`[data-nc-id="${St(n.id)}"]`);a instanceof Element&&ke(a,{...n,type:"knob",compact:!0})}}else if(t.type==="stripAdd")br(e,t);else if(t.type==="group"){ir(e,t);for(let n of t.controls){let a=e.querySelector(`[data-nc-id="${St(n.id)}"]`);a instanceof Element&&ke(a,n)}}else if(t.type==="fx"){Cr(e,t);for(let n of[...t.controls,...t.more??[]]){let a=e.querySelector(`[data-nc-id="${St(n.id)}"]`);a instanceof Element&&ke(a,n)}}}}function Bd(e,t){let n=Zn(e.id,e.label);n.dataset.ncSlider="";let a=document.createElement("input");a.type="range",a.className="nc-range",a.id=e.id;let s=rn(e.taper,e.min,e.max);a.min=String(s?0:e.min),a.max=String(s?1e3:e.max),a.step=String(s?1:e.step),s&&(a.dataset.ncTaper=e.taper),a.value=String(dr(e)),a.disabled=e.disabled===!0,a.dataset.ncId=e.id;let i=l=>s?Fn(l.taper??e.taper,l.min,l.max,a.value,l.step):Number(a.value);a.addEventListener("input",()=>{let l=t(a);l?.type==="slider"&&l.onChange(i(l))}),a.addEventListener("change",()=>{let l=t(a);l?.type==="slider"&&l.onCommit?.(i(l))}),s&&a.addEventListener("keydown",l=>{let c=t(a);if(c?.type!=="slider"||a.disabled)return;let d=c.taper??e.taper,p=As(d,c.min,c.max,c.value,l.key,l.shiftKey,c.step);p!==null&&(l.preventDefault(),a.value=String(Yt(d,c.min,c.max,p)),c.onChange(p),c.onCommit?.(p))});let r=n.querySelector("[data-nc-readout]");return n.insertBefore(a,r),e.onTap&&n.insertBefore(Id(e,a,t),r),n.append(he()),ke(n,e),n}function dr(e){return rn(e.taper,e.min,e.max)?Yt(e.taper,e.min,e.max,e.value):e.value}function Id(e,t,n){let a=document.createElement("button");a.type="button",a.className="nc-tap",a.dataset.ncTap=e.id,a.textContent="Tap",a.setAttribute("aria-label",`Tap ${e.label.toLowerCase()}`),a.title=`Tap ${e.label.toLowerCase()}: tap the beat, two taps or more`,a.append(Te());let s=i=>{let r=n(t);r?.type==="slider"&&r.onTap?.(i)};return a.addEventListener("pointerdown",i=>{i.button===0&&s(i.timeStamp)}),a.addEventListener("keydown",i=>{i.repeat||i.key!=="Enter"&&i.key!==" "||(i.preventDefault(),s(i.timeStamp))}),a}function Rd(e,t){let n=Zn(e.id,e.label),a=document.createElement("select");a.className="nc-select",a.id=e.id,a.dataset.ncId=e.id;let s=null;for(let i of e.options){let r=document.createElement("option");r.value=i.value,r.textContent=i.label,i.disabled&&(r.disabled=!0),i.group?s?.getAttribute("label")!==i.group&&(s=document.createElement("optgroup"),s.setAttribute("label",i.group),a.append(s)):s=null,(s??a).append(r)}return a.value=e.value,a.addEventListener("change",()=>{let i=t(a);i?.type==="select"&&i.onChange(a.value)}),n.append(a,he()),n}function jd(e,t){let n=document.createElement("button");return n.type="button",n.className="nc-toggle",n.id=e.id,n.dataset.ncId=e.id,n.dataset.ncRow="",e.role&&(n.dataset.ncRole=e.role),n.textContent=e.label,n.addEventListener("click",()=>{let a=t(n);a?.type==="toggle"&&a.onPress()}),n.append(he()),ke(n,e),n}function Od(e,t){let n=document.createElement("button");if(n.type="button",n.className="nc-btn",n.id=e.id,n.dataset.ncId=e.id,n.addEventListener("click",()=>{let i=t(n);i?.type==="button"&&i.onPress()}),n.append(he()),ke(n,e),!e.onSparkle)return n;let a=document.createElement("div");a.className="nc-play-row";let s=document.createElement("button");return s.type="button",s.className="nc-sparkle-btn",s.dataset.ncSparkle=e.id,s.setAttribute("aria-label","Surprise me"),s.title=e.sparkleTitle??"Surprise me",s.innerHTML=cr(),s.addEventListener("click",()=>{let i=n.closest(".nc-module")?.querySelector(".nc-slot-row");i instanceof HTMLElement&&gr(i);let r=t(n);r?.type==="button"&&r.onSparkle?.()}),a.append(n,s),a}function Hd(e){let t=Zn(e.id,e.label);return t.append(he()),ke(t,e),t}var _d=450;function Ud(e,t){let n=document.createElement("div");n.className="nc-moves",n.dataset.ncId=e.id,n.dataset.ncRow="",n.setAttribute("role","group"),n.setAttribute("aria-label",e.label??"Moves");for(let a of e.groups){let s=document.createElement("div");s.className="nc-moves-row",s.setAttribute("role","group"),s.setAttribute("aria-label",a.label),a.title&&(s.title=a.title);let i=document.createElement("span");i.className="nc-moves-label",i.setAttribute("aria-hidden","true"),i.textContent=a.label;let r=document.createElement("div");r.className="nc-moves-btns";for(let l of a.moves){let c=document.createElement("button");c.type="button",c.className="nc-moves-btn",c.dataset.ncMove=l.id,c.title=l.title??l.text,c.setAttribute("aria-label",`${a.label} ${l.text}`),c.append(Vd(l.icon)),c.addEventListener("click",()=>{let d=t(n);d?.type==="moves"&&d.onMove(l.id)}),r.append(c)}s.append(i,r),n.append(s)}return pr(n,e),n}function pr(e,t){for(let n of t.groups)for(let a of n.moves){let s=e.querySelector(`[data-nc-move="${St(a.id)}"]`);s instanceof HTMLButtonElement&&(s.disabled=a.disabled===!0)}}function Vd(e){let t="http://www.w3.org/2000/svg",n=document.createElementNS(t,"svg");if(n.setAttribute("viewBox","0 0 16 16"),n.setAttribute("aria-hidden","true"),n.setAttribute("class","nc-moves-icon"),e?.stroke){let a=document.createElementNS(t,"path");a.setAttribute("d",e.stroke),a.setAttribute("fill","none"),a.setAttribute("stroke","currentColor"),a.setAttribute("stroke-width","1.5"),a.setAttribute("stroke-linecap","round"),a.setAttribute("stroke-linejoin","round"),n.append(a)}if(e?.fill){let a=document.createElementNS(t,"path");a.setAttribute("d",e.fill),a.setAttribute("fill","currentColor"),n.append(a)}return n}function Gd(e){let t=document.createElement("span");return t.className="nc-label",t.dataset.ncId=e.id,t.dataset.ncText="",t.textContent=e.text,t.append(he()),t}function qo(e){let t=document.createElement("p");return t.className="nc-note",t.dataset.ncId=e.id,t.dataset.ncRow="",e.tone&&(t.dataset.ncTone=e.tone),t.textContent=e.text,t.append(he()),t}function Do(e){if(typeof e.valueText=="string")return e.valueText;let t=Xt(e.value),n=typeof e.unit=="string"?e.unit:"";return n===""?t:n==="%"?`${t}%`:`${t} ${n}`}function ur(e,t){t?e.dataset.modulated="true":delete e.dataset.modulated}function Wd(e,t){let n=Pn(t.taper,t.min,t.max,t.value);ur(e,t.modulated===!0);let a=Math.round(n*270);if(e.style.setProperty("--knob-turn",String(a)),t.bipolar){let s=typeof t.origin=="number"&&Number.isFinite(t.origin)?Math.round(Pn(t.taper,t.min,t.max,t.origin)*270):135;e.style.setProperty("--knob-from",String(Math.min(a,s))),e.style.setProperty("--knob-to",String(Math.max(a,s)))}e.setAttribute("role","slider"),e.setAttribute("aria-valuemin",String(t.min)),e.setAttribute("aria-valuemax",String(t.max)),e.setAttribute("aria-valuenow",String(t.value)),e.setAttribute("aria-valuetext",Do(t)),e.setAttribute("aria-label",t.ariaLabel??t.label),e.title=`${t.ariaLabel??t.label}: ${Do(t)}`}function Kd(e,t){if(rn(e.taper,e.min,e.max))return As(e.taper,e.min,e.max,e.value,t.key,t.shiftKey,e.step);let n=e.max-e.min||1,a=typeof e.step=="number"&&e.step>0?e.step:n/100,s=t.shiftKey?a/10:a;return t.key==="Home"?e.min:t.key==="End"?e.max:t.key==="PageUp"?e.value+a*10:t.key==="PageDown"?e.value-a*10:t.key==="ArrowUp"||t.key==="ArrowRight"?e.value+s:t.key==="ArrowDown"||t.key==="ArrowLeft"?e.value-s:null}function Yd(e,t){let n=Zn(e.id,e.label);e.compact&&(n.dataset.ncCompact=""),e.bipolar&&(n.dataset.ncBipolar="");let a=document.createElement("button");a.type="button",a.className="nc-knob",a.dataset.ncId=e.id;let s=document.createElement("i");s.className="nc-knob-mark",a.append(s);let i=0,r=0;a.addEventListener("pointerdown",d=>{i=d.clientY;let p=t(a);r=p&&"value"in p?Number(p.value):0,a.setPointerCapture?.(d.pointerId),n.dataset.ncDragging="true"});let l=()=>delete n.dataset.ncDragging;a.addEventListener("pointerup",l),a.addEventListener("pointercancel",l),a.addEventListener("lostpointercapture",l),a.addEventListener("pointermove",d=>{if(a.hasPointerCapture&&!a.hasPointerCapture(d.pointerId))return;let p=t(a);if(p?.type!=="knob")return;if(rn(p.taper,p.min,p.max)){let g=Pn(p.taper,p.min,p.max,r)-(d.clientY-i)/120;p.onChange(qi(p.taper,p.min,p.max,g));return}let u=p.max-p.min||1,h=Math.min(p.max,Math.max(p.min,r-(d.clientY-i)*u/120));p.onChange(h)}),a.addEventListener("dblclick",()=>{let d=t(a);d?.type==="knob"&&typeof d.defaultValue=="number"&&d.onChange(d.defaultValue)}),a.addEventListener("keydown",d=>{let p=t(a);if(p?.type!=="knob")return;let u=Kd(p,d);u!==null&&(d.preventDefault(),p.onChange(Math.min(p.max,Math.max(p.min,u))))});let c=n.querySelector("[data-nc-readout]");return n.insertBefore(a,c),n.append(he()),ke(n,e),n}function Jd(e,t){let n=document.createElement("div");if(n.className="nc-choice-row",n.dataset.ncId=e.id,n.dataset.ncRow="",n.setAttribute("role","tablist"),n.setAttribute("aria-label",e.label),e.caption){let a=document.createElement("span");a.className="nc-label nc-choice-caption",a.setAttribute("aria-hidden","true"),a.textContent=e.caption,n.dataset.ncCaption="",n.append(a)}for(let a of e.options){let s=document.createElement("button");s.type="button",s.className="nc-choice",s.dataset.ncChoice=a.value,s.setAttribute("role","tab"),s.textContent=a.label,s.addEventListener("click",()=>{let i=t(n);i?.type==="choice"&&i.onChange(a.value)}),s.addEventListener("keydown",i=>{let r=[...n.querySelectorAll("[data-nc-choice]")],l=r.indexOf(s),c=l;if(i.key==="ArrowRight"||i.key==="ArrowDown")c=(l+1)%r.length;else if(i.key==="ArrowLeft"||i.key==="ArrowUp")c=(l-1+r.length)%r.length;else if(i.key==="Home")c=0;else if(i.key==="End")c=r.length-1;else return;let d=r[c];d instanceof HTMLButtonElement&&(i.preventDefault(),d.focus(),d.click())}),n.append(s)}return n.append(he()),hr(n,e),n}function hr(e,t){for(let n of e.querySelectorAll("[data-nc-choice]")){if(!(n instanceof HTMLButtonElement))continue;let a=n.dataset.ncChoice===t.value;n.setAttribute("aria-selected",a?"true":"false"),n.tabIndex=a?0:-1}}function Xd(e,t){let n=document.createElement("div");n.className="nc-slot-row",n.dataset.ncRow="",n.dataset.ncId=e.id;let a=document.createElement("div");a.className="nc-snap-row",a.setAttribute("role","group"),a.setAttribute("aria-label","Snapshots");for(let p=0;p<e.slots.length;p++){let u=e.slots[p],h=document.createElement("span");h.className="nc-snap-wrap";let g=document.createElement("button");g.type="button",g.className="nc-snap",g.dataset.ncSlot=String(p),g.textContent=u.label,g.title="Recall. Long-press to save or clear. Shift-click saves. Option-click clears.",h.append(g,Te()),Qd(h,g,n,p,t),a.append(h)}let s=e.onSparkle?document.createElement("button"):null;s&&(s.type="button",s.className="nc-sparkle",s.setAttribute("aria-label","Surprise me"),s.innerHTML=cr(),s.append(Te()),s.addEventListener("click",()=>{gr(n);let p=t(n);p?.type==="slotRow"&&p.onSparkle?.()}));let i=document.createElement("div");i.className="nc-field nc-morph-field",i.dataset.ncSlider="";let r=document.createElement("span");r.className="nc-label",r.textContent="Morph";let l=document.createElement("input");l.type="range",l.className="nc-range nc-morph",l.min="0",l.max="4",l.step="0.01",l.setAttribute("aria-label","Morph time"),l.addEventListener("input",()=>{let p=t(n);p?.type==="slotRow"&&p.onMorph(Number(l.value))});let c=document.createElement("span");c.className="nc-readout nc-morph-readout",c.dataset.ncMorph="",i.append(r,c,l);let d=document.createElement("div");return d.className="nc-slot-line",d.append(a,...s?[s]:[]),n.append(d,i,he()),mr(n,t),fr(n,e),n}function Bo(e,t,n,a){let s=n(e);if(s?.type!=="slotRow")return;Ot(e);let i=a.shiftKey?"store":a.altKey?"clear":"recall";s.onSlot(t,i)}function Qd(e,t,n,a,s){let i=0,r=0,l=0,c=!1,d=!1,p=!1,u=!1,h=()=>{window.clearTimeout(i),i=0},g=y=>{let f=y.clientX-r,m=y.clientY-l;f*f+m*m>Fo*Fo&&(c=!0,h())},v=()=>{u&&(u=!1,window.removeEventListener("pointermove",g),window.removeEventListener("pointerup",w),window.removeEventListener("pointercancel",b))},w=y=>{let f=i!==0&&!c&&!d;h(),v(),f&&(p=!0,Bo(n,a,s,y))},b=()=>{c=!0,h(),v()};e.addEventListener("pointerdown",y=>{y.button===0&&(v(),d=!1,c=!1,p=!1,r=y.clientX,l=y.clientY,h(),i=window.setTimeout(()=>{i=0,!c&&(d=!0,Zd(n,t,a,s))},zd),u=!0,window.addEventListener("pointermove",g),window.addEventListener("pointerup",w),window.addEventListener("pointercancel",b))}),e.addEventListener("contextmenu",y=>y.preventDefault()),e.addEventListener("click",y=>{if(p||d||c){p=!1,d=!1,c=!1;return}Bo(n,a,s,y)})}function mr(e,t){if(e.querySelector(".nc-slot-menu"))return;let n=document.createElement("div");n.className="nc-slot-menu",n.hidden=!0,n.setAttribute("role","menu"),n.setAttribute("aria-label","Slot");let a=Io("Save","store"),s=Io("Clear","clear");n.append(a,s);let i=document.createElement("div");i.className="nc-slot-scrim",i.hidden=!0,i.setAttribute("aria-hidden","true"),i.addEventListener("pointerdown",r=>{r.preventDefault(),r.stopPropagation(),Ot(e)}),i.addEventListener("click",r=>r.stopPropagation()),e.append(i,n),n.addEventListener("click",r=>{let l=r.target;if(!(l instanceof HTMLButtonElement))return;let c=t(e);if(c?.type!=="slotRow")return;let d=Number(n.dataset.ncIndex);l.dataset.ncSlotOp==="store"?(c.onSlot(d,"store"),Ot(e)):l.dataset.ncSlotOp==="clear"&&(c.onSlot(d,"clear"),Ot(e))}),e.addEventListener("keydown",r=>{r.key==="Escape"&&Ot(e)})}function Io(e,t){let n=document.createElement("button");return n.type="button",n.className="nc-menu-btn",n.dataset.ncSlotOp=t,n.setAttribute("role","menuitem"),n.textContent=e,n}function Zd(e,t,n,a){mr(e,a);let s=e.querySelector(".nc-slot-menu");if(!(s instanceof HTMLElement))return;let i=e.querySelector(".nc-slot-scrim");i instanceof HTMLElement&&(i.hidden=!1),s.hidden=!1,s.dataset.ncIndex=String(n);let r=e.getBoundingClientRect(),l=t.getBoundingClientRect();s.style.left=`${l.left-r.left}px`,s.style.top=`${l.bottom-r.top}px`,s.querySelector("button")?.focus()}function Ot(e){let t=e.querySelector(".nc-slot-menu"),n=e.querySelector(".nc-slot-scrim");t instanceof HTMLElement&&(t.hidden=!0),n instanceof HTMLElement&&(n.hidden=!0)}function fr(e,t){for(let s of e.querySelectorAll("[data-nc-slot]")){if(!(s instanceof HTMLButtonElement))continue;let i=Number(s.dataset.ncSlot),r=t.slots[i];if(!r)continue;s.textContent=r.label,r.filled?s.dataset.filled="true":delete s.dataset.filled,r.active?s.dataset.active="true":delete s.dataset.active,r.edited?s.dataset.edited="true":delete s.dataset.edited,r.queued?s.dataset.queued="true":delete s.dataset.queued,r.queued&&r.pulse?s.dataset.pulse="true":delete s.dataset.pulse;let l=[r.filled?"saved":"empty",r.active?"playing":"",r.edited?"edited":"",r.queued?"queued, tap again to switch now":""];s.setAttribute("aria-label",[r.label,...l.filter(Boolean)].join(", "))}let n=e.querySelector(".nc-morph");n instanceof HTMLInputElement&&document.activeElement!==n&&(n.value=String(t.morph));let a=e.querySelector("[data-nc-morph]");a&&(a.textContent=t.morphText)}function gr(e){let t=e.dataset.ncLastFill||null,n=Gl(t);e.dataset.ncLastFill=n;let a=Wl(n);if(a)for(let[s,i]of Object.entries(a))e.style.setProperty(s,i)}function ep(e,t){let n=document.createElement("button");n.type="button",n.className="nc-fill",n.dataset.ncFill="",n.textContent="Fill",n.title="Hold for a fill",n.setAttribute("aria-pressed","false");let a=!1,s=i=>{if(a===i)return;a=i,n.setAttribute("aria-pressed",i?"true":"false");let r=t(e);r?.type==="stepGrid"&&r.onFill?.(i)};n.addEventListener("pointerdown",i=>{i.button===0&&(i.preventDefault(),n.setPointerCapture?.(i.pointerId),s(!0))});for(let i of["pointerup","pointercancel","lostpointercapture","blur"])n.addEventListener(i,()=>s(!1));return n.addEventListener("keydown",i=>{i.key!==" "&&i.key!=="Enter"||(i.preventDefault(),i.repeat||s(!0))}),n.addEventListener("keyup",i=>{i.key!==" "&&i.key!=="Enter"||(i.preventDefault(),s(!1))}),n.addEventListener("contextmenu",i=>i.preventDefault()),n}function tp(e,t){let n=document.createElement("div");n.className="nc-section",n.dataset.ncId=e.id;let a=document.createElement("div");a.className="nc-seg",a.setAttribute("role","radiogroup"),a.setAttribute("aria-label","Step tool");let s=b=>{let y=document.createElement("button");return y.type="button",y.setAttribute("role","radio"),y.textContent=b,a.append(y),y},i=s("Note"),r=s("Accent");r.dataset.ncAccentMode="";let l=b=>{for(let y of[i,r]){let f=y===b;y.setAttribute("aria-checked",f?"true":"false"),y.tabIndex=f?0:-1}};l(i);for(let b of[i,r])b.addEventListener("click",()=>l(b));a.addEventListener("keydown",b=>{if(!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown"].includes(b.key))return;b.preventDefault();let y=r.getAttribute("aria-checked")==="true"?i:r;l(y),y.focus()});let c=document.createElement("div");if(c.className="nc-step-tools",c.append(a),e.onFill&&c.append(ep(n,t)),e.onClear){let b=document.createElement("button");b.type="button",b.className="nc-fill nc-clear",b.dataset.ncClear="",b.textContent=e.clearLabel??"Clear",b.title="Clear every step (Undo takes it back)",b.addEventListener("click",()=>{let y=t(n);y?.type==="stepGrid"&&y.onClear?.()}),c.append(b)}n.append(c);for(let b of e.rows){let y=document.createElement("div");y.className="nc-row",y.dataset.ncRow="";let f=document.createElement("button");f.type="button",f.className="nc-name",f.textContent=b.label,f.setAttribute("aria-label",`Select ${b.label}`),b.lane&&(f.dataset.ncLane=String((b.lane-1)%4+1));let m=!1,E=0;f.addEventListener("pointerdown",k=>{m=!1,!(k.pointerType==="mouse"||k.button!==0)&&(E=window.setTimeout(()=>{let M=t(n);M?.type!=="stepGrid"||!M.selectedRows||(m=!0,M.onSelectRow?.(M.rows.findIndex(C=>C.id===b.id),!0))},_d))});for(let k of["pointerup","pointercancel","pointerleave"])f.addEventListener(k,()=>window.clearTimeout(E));f.addEventListener("contextmenu",k=>{m&&k.preventDefault()}),f.addEventListener("click",k=>{let M=t(n);if(M?.type!=="stepGrid")return;if(m){m=!1;return}let C=M.rows.findIndex(R=>R.id===b.id),P=!!M.selectedRows&&(k.shiftKey||k.metaKey||k.ctrlKey);M.onSelectRow?.(C,P)}),f.addEventListener("keydown",k=>np(n,f,k));let S=[];for(let k of["mute","solo"]){if(!(k==="mute"?e.onMute:e.onSolo))continue;let M=document.createElement("span");M.className="nc-ms-wrap";let C=document.createElement("button");C.type="button",C.className="nc-ms",C.dataset.ncMs=k,C.textContent=k==="mute"?"M":"S",C.setAttribute("aria-label",`${k==="mute"?"Mute":"Solo"} ${b.label}`),M.append(C,Te()),M.addEventListener("click",()=>{let P=t(n);if(P?.type!=="stepGrid")return;let R=P.rows.findIndex(L=>L.id===b.id);(k==="mute"?P.onMute:P.onSolo)?.(R)}),S.push(M)}let x=document.createElement("div");x.className="nc-steps";for(let k=0;k<b.steps.length;k++){let M=document.createElement("span");M.className="nc-step-wrap";let C=document.createElement("button");C.type="button",C.className="nc-step",C.dataset.ncStep=`${b.id}:${k}`,C.setAttribute("aria-label",`${b.label} step ${k+1}`),M.append(C,Te()),M.addEventListener("click",P=>{let R=t(n);if(R?.type!=="stepGrid")return;let L=R.rows.findIndex(T=>T.id===b.id),F=r.getAttribute("aria-checked")==="true";R.onToggle(L,k,P.shiftKey||F)}),x.append(M)}if(e.onLength&&x.append(ap(n,x,b,t)),y.append(...S,f,x),e.onDice){let k=document.createElement("button");k.type="button",k.className="nc-sparkle nc-row-dice",k.dataset.ncDice=b.id,k.setAttribute("aria-label",`Re-roll ${b.label}`),k.title=`Re-roll ${b.label}: new steps for this lane (Undo takes it back)`,k.innerHTML=zo(),k.append(Te()),k.addEventListener("click",()=>{let M=t(n);M?.type==="stepGrid"&&M.onDice?.(M.rows.findIndex(C=>C.id===b.id))}),y.append(k)}y.addEventListener("click",k=>{if(k.target!==y)return;let M=t(n);M?.type==="stepGrid"&&M.onSelectRow?.(M.rows.findIndex(C=>C.id===b.id))}),Ro(n,x,".nc-step-wrap",t,r,()=>b.id),n.append(y)}let d=document.createElement("div");d.className="nc-pads-head";let p=(b,y,f)=>{let m=document.createElement("button");return m.type="button",m.className=b,m.textContent=y,f&&m.setAttribute("aria-label",f),m},u=p("nc-pads-step","‹","Previous lane"),h=p("nc-pads-step","›","Next lane"),g=document.createElement(e.onLength?"button":"span");g.className="nc-pads-label",g.setAttribute("aria-live","polite"),e.onLength&&(g.type="button",g.dataset.ncLenToggle="",g.addEventListener("click",()=>{let b=t(n);b?.type==="stepGrid"&&(n.dataset.ncLenMode==="true"?delete n.dataset.ncLenMode:n.dataset.ncLenMode="true",Qa(n,b))}));for(let[b,y]of[[u,-1],[h,1]])b.addEventListener("click",()=>{let f=t(n);if(f?.type!=="stepGrid"||f.rows.length===0)return;let m=f.rows.length;f.onSelectRow?.(((mn(f)+y)%m+m)%m)});if(d.append(u,g,h),e.onDice){let b=p("nc-pads-step nc-pads-dice","","Re-roll lane");b.dataset.ncPadsDice="",b.innerHTML=zo(),b.addEventListener("click",()=>{let y=t(n);if(y?.type!=="stepGrid")return;let f=mn(y);f>=0&&y.onDice?.(f)}),d.append(b)}if(e.transport){let b=p("nc-pads-play","Play");b.dataset.ncPadsPlay="",b.addEventListener("click",()=>{let y=t(n);y?.type==="stepGrid"&&y.transport?.onToggle()}),d.append(b)}n.append(d);let v=document.createElement("div");v.className="nc-pads",v.setAttribute("role","group");let w=Math.max(0,...e.rows.map(b=>b.steps.length));for(let b=0;b<w;b++){let y=document.createElement("button");y.type="button",y.className="nc-pad",y.dataset.ncPad=String(b),y.textContent=String(b+1),y.addEventListener("click",f=>{let m=t(n);if(m?.type!=="stepGrid")return;let E=mn(m);if(E<0)return;if(n.dataset.ncLenMode==="true"){m.onLength?.(E,b+1);return}let S=r.getAttribute("aria-checked")==="true";m.onToggle(E,b,f.shiftKey||S)}),v.append(y)}return Ro(n,v,".nc-pad",t,r,()=>{let b=t(n);return b?.type==="stepGrid"?b.rows[mn(b)]?.id:void 0}),n.append(v),n.append(he()),Qa(n,e),n}function mn(e){let t=e.rows.findIndex(n=>n.id===e.selectedRow);return t>=0?t:e.rows.length>0?0:-1}function Ro(e,t,n,a,s,i){let r="on",l=!0,c=-1,d=(p,u)=>{let h=p.rows[c]?.steps[u];!h||u>=p.rows[c].length||(p.onSet?p.onSet(c,u,r,l):!!h[r]!==l&&p.onToggle(c,u,r==="accent"))};Sd(t,n,p=>{let u=a(e);if(u?.type==="stepGrid"){if(e.dataset.ncLenMode==="true"&&t.classList.contains("nc-pads")){if(p.kind!=="paint")return;let h=u.rows.findIndex(g=>g.id===i());h>=0&&u.rows[h].length!==p.pad+1&&u.onLength?.(h,p.pad+1);return}if(p.kind==="paint"){if(p.phase==="start"){let h=i();c=u.rows.findIndex(v=>v.id===h);let g=u.rows[c]?.steps[p.pad];if(!g)return;r=s.getAttribute("aria-checked")==="true"?"accent":"on",l=!g[r]}d(u,p.pad)}else if(p.kind==="long"){let h=i(),g=u.rows.findIndex(w=>w.id===h),v=t.querySelectorAll(n)[p.pad];g>=0&&v instanceof HTMLElement&&u.onLongPress?.(g,p.pad,v)}}})}function np(e,t,n){if(n.key!=="ArrowDown"&&n.key!=="ArrowUp"&&n.key!=="Home"&&n.key!=="End")return;let a=[...e.querySelectorAll(".nc-name")],s=a.indexOf(t),i=s;n.key==="ArrowDown"?i=s+1:n.key==="ArrowUp"?i=s-1:n.key==="Home"?i=0:i=a.length-1;let r=a[i];!(r instanceof HTMLElement)||r===t||(n.preventDefault(),r.focus(),r.click())}function ap(e,t,n,a){let s=document.createElement("button");s.type="button",s.className="nc-len-handle",s.dataset.ncLen=n.id,s.setAttribute("role","slider"),s.setAttribute("aria-valuemin","1"),s.setAttribute("aria-valuemax",String(n.steps.length)),s.append(Te());let i=d=>{let p=a(e);if(p?.type!=="stepGrid")return;let u=p.rows.findIndex(v=>v.id===n.id),h=p.rows[u];if(!h)return;let g=Math.max(1,Math.min(h.steps.length,d));g!==h.length&&p.onLength?.(u,g)},r=d=>{let p=[...t.querySelectorAll(".nc-step")],u=1;return p.forEach((h,g)=>{let v=h.getBoundingClientRect();v.width>0&&d>=v.left+v.width/2&&(u=g+1)}),u},l=d=>i(r(d.clientX)),c=()=>{window.removeEventListener("pointermove",l),window.removeEventListener("pointerup",c),window.removeEventListener("pointercancel",c),delete s.dataset.dragging};return s.addEventListener("pointerdown",d=>{d.button===0&&(d.preventDefault(),s.dataset.dragging="true",window.addEventListener("pointermove",l),window.addEventListener("pointerup",c),window.addEventListener("pointercancel",c))}),s.addEventListener("keydown",d=>{let p=a(e);if(p?.type!=="stepGrid")return;let u=p.rows.find(g=>g.id===n.id);if(!u)return;let h={ArrowLeft:u.length-1,ArrowDown:u.length-1,ArrowRight:u.length+1,ArrowUp:u.length+1,Home:1,End:u.steps.length};d.key in h&&(d.preventDefault(),i(h[d.key]))}),s}var ya=new WeakMap,fn=new WeakMap;function sp(e){return e?(fn.has(e)||(fn.set(e,Pa(e)),Ai(t=>{fn.set(e,t);for(let n of e.querySelectorAll("[data-nc-velocity]"))Xa(n,Number(n.getAttribute("data-nc-velocity")))},e)),fn.get(e)):"light"}function Xa(e,t){let n=typeof t=="number"&&Number.isFinite(t)?t:null,a=n===null?null:sp(e.ownerDocument),s=n===null?null:`${a} ${n}`;if(!(ya.has(e)&&ya.get(e)===s)){if(ya.set(e,s),n===null){for(let i of Object.keys(uo(1)))e.style.removeProperty(i);e.removeAttribute("data-nc-velocity");return}e.setAttribute("data-nc-velocity",String(n));for(let[i,r]of Object.entries(uo(n,po[a]??po.light)))e.style.setProperty(i,r)}}function jo(e,t){let n=typeof t?.mark=="string"?t.mark.trim().slice(0,2):"";n?e.dataset.ncMark!==n&&(e.dataset.ncMark=n):"ncMark"in e.dataset&&delete e.dataset.ncMark}function Qa(e,t){let n=t.rows.some(p=>p.solo),a=e.querySelector("[data-nc-clear]");a&&a.textContent!==(t.clearLabel??"Clear")&&(a.textContent=t.clearLabel??"Clear");let s=e.querySelector(".nc-pads"),i=t.rows.find(p=>p.id===t.selectedRow)??t.rows[0],r=e.querySelector(".nc-pads-label"),l=e.dataset.ncLenMode==="true"&&!!t.onLength;r instanceof HTMLElement&&i&&(r.textContent=l?`${i.label} · ${i.length}`:i.label,t.onLength&&(r.setAttribute("aria-pressed",l?"true":"false"),r.setAttribute("aria-label",l?`${i.label} length ${i.length} steps: tap or drag the pads to set the end, tap here when done`:`${i.label}, ${i.length} steps: tap to set the length`)));let c=e.querySelector("[data-nc-pads-dice]");c instanceof HTMLElement&&i&&(c.setAttribute("aria-label",`Re-roll ${i.label}`),c.title=`Re-roll ${i.label}: new steps for this lane (Undo takes it back)`);let d=e.querySelector("[data-nc-pads-play]");if(d instanceof HTMLElement){let p=!!t.transport?.playing,u=t.transport?.label??(p?"Stop":"Play");d.textContent!==u&&(d.textContent=u),d.setAttribute("aria-pressed",p?"true":"false");let h=t.transport?.ariaLabel;h?d.setAttribute("aria-label",h):d.removeAttribute("aria-label")}if(s instanceof HTMLElement&&i){s.setAttribute("aria-label",`${i.label} steps`),i.lane&&(s.dataset.ncLane=String((i.lane-1)%4+1)),i.mute||n&&!i.solo?s.dataset.silent="true":delete s.dataset.silent;let p=i.length>0?(t.playhead%i.length+i.length)%i.length:-1;for(let u of s.querySelectorAll("[data-nc-pad]")){let h=Number(u.getAttribute("data-nc-pad")),g=i.steps[h];u instanceof HTMLButtonElement&&(u.hidden=!g||!l&&h>=i.length,l&&h>=i.length?u.dataset.out="true":delete u.dataset.out,l&&h===i.length-1?u.dataset.end="true":delete u.dataset.end,u.setAttribute("aria-label",`${i.label} step ${h+1}${g?.markLabel?`, ${g.markLabel}`:""}`),jo(u,g),u.setAttribute("aria-pressed",g?.on?"true":"false"),g?.accent?u.dataset.accent="true":delete u.dataset.accent,g?.dim?u.dataset.dim="true":delete u.dataset.dim,Xa(u,g?.velocity),t.playhead>=0&&h===p?u.dataset.playhead="true":delete u.dataset.playhead)}}for(let p of t.rows){for(let g=0;g<p.steps.length;g++){let v=p.steps[g],w=e.querySelector(`[data-nc-step="${p.id}:${g}"]`);if(!(w instanceof HTMLButtonElement))continue;let b=w.closest(".nc-row");if(b instanceof HTMLElement){t.selectedRow===p.id?b.dataset.selected="true":delete b.dataset.selected;let E=t.selectedRow!==p.id&&(t.selectedRows??[]).includes(p.id);E?b.dataset.picked="true":delete b.dataset.picked;let S=b.querySelector(".nc-name");S instanceof HTMLElement&&(S.setAttribute("aria-pressed",t.selectedRow===p.id||E?"true":"false"),S.textContent!==p.label&&(S.textContent=p.label,S.setAttribute("aria-label",`Select ${p.label}`))),p.mute||n&&!p.solo?b.dataset.silent="true":delete b.dataset.silent;for(let x of b.querySelectorAll("[data-nc-ms]")){let k=x.getAttribute("data-nc-ms")==="mute"?p.mute:p.solo;x.setAttribute("aria-pressed",k?"true":"false")}}w.setAttribute("aria-pressed",v.on?"true":"false");let y=`${p.label} step ${g+1}${v.markLabel?`, ${v.markLabel}`:""}`;w.getAttribute("aria-label")!==y&&w.setAttribute("aria-label",y),jo(w,v),v.accent?w.dataset.accent="true":delete w.dataset.accent,v.dim?w.dataset.dim="true":delete w.dataset.dim,g%4===0?w.dataset.bar="true":delete w.dataset.bar,typeof v.velocity=="number"?(w.dataset.velocity="true",w.style.setProperty("--level",`${Math.round(Math.max(0,Math.min(1,v.velocity))*100)}%`)):(delete w.dataset.velocity,w.style.removeProperty("--level")),Xa(w,v.velocity);let f=t.playhead>=0&&p.length>0?(t.playhead%p.length+p.length)%p.length:-1;g===f?w.dataset.playhead="true":delete w.dataset.playhead;let m=!!t.onLength&&t.selectedRow===p.id;w.hidden=g>=p.length&&!m,g>=p.length&&m?w.dataset.out="true":delete w.dataset.out}let u=e.querySelector(`[data-nc-len="${p.id}"]`),h=e.querySelector(`[data-nc-step="${p.id}:${Math.max(0,p.length-1)}"]`)?.closest(".nc-step-wrap");if(u instanceof HTMLElement&&h&&h.nextElementSibling!==u){let g=document.activeElement===u;h.after(u),g&&u.focus()}u instanceof HTMLElement&&(u.setAttribute("aria-valuenow",String(p.length)),u.setAttribute("aria-label",`${p.label} length, ${p.length} steps`),u.title=`${p.label}: drag to set the length (${p.length} steps)`)}}function op(e){let t=document.createElement("div");t.className="nc-field",t.dataset.ncId=e.id;let n=document.createElement("span");n.className="nc-label",n.textContent=e.label;let a=document.createElement("canvas");return a.className="nc-canvas",a.dataset.ncId=e.id,a.dataset.ncPaint=e.paint,t.append(n,a,he()),t}function ip(e,t){let n=document.createElement("div");n.className="nc-strip",n.dataset.ncId=e.id,n.setAttribute("role","group"),n.setAttribute("aria-label",e.label),e.master&&(n.dataset.ncMaster="");let a=document.createElement("div");a.className="nc-strip-hd";let s=document.createElement("span");s.className="nc-strip-name",s.dataset.ncStripName="";let i=!e.master&&typeof e.onFold=="function",r=null;i&&(n.dataset.ncFoldable="",r=kr(),r.dataset.ncStripHide="",r.addEventListener("click",()=>{let m=t(n);m?.type==="strip"&&(m.onFold?.(m.folded!==!0),document.activeElement!==r&&r.focus())})),a.append(s);let l=null;if(!e.master&&typeof e.onMove=="function"){l=document.createElement("button"),l.type="button",l.className="nc-strip-grip",l.dataset.ncStripGrip="",l.setAttribute("aria-keyshortcuts","Alt+ArrowLeft Alt+ArrowRight");let m=document.createElement("span");m.className="nc-strip-grip-dots",m.setAttribute("aria-hidden","true"),l.append(m),l.addEventListener("keydown",E=>{if(E.key!=="ArrowLeft"&&E.key!=="ArrowRight"||E.ctrlKey||E.metaKey||E.shiftKey)return;let S=t(n);S?.type==="strip"&&(E.preventDefault(),S.onMove?.(E.key==="ArrowLeft"?-1:1))})}if(l&&typeof e.onShade=="function"&&(l.setAttribute("aria-haspopup","dialog"),l.addEventListener("click",()=>_o(n,l,t))),!e.master&&typeof e.onShade=="function"&&a.addEventListener("contextmenu",m=>{m.pointerType==="touch"||m.pointerType==="pen"||m.target instanceof Element&&m.target.closest("input, .nc-strip-remove")||(m.preventDefault(),_o(n,a,t,{x:m.clientX,y:m.clientY}))}),e.onRemove){let m=document.createElement("button");m.type="button",m.className="nc-strip-remove",m.dataset.ncStripRemove="",m.textContent="×",m.addEventListener("click",()=>{let E=t(n);E?.type==="strip"&&E.onRemove?.(m)}),a.append(m)}let c=document.createElement("div");if(c.className="nc-strip-hacks",e.onHacks){let m=document.createElement("span");m.className="nc-hacks-wrap";let E=document.createElement("button");E.type="button",E.className="nc-hacks",E.dataset.ncHacks="",m.append(E,Te()),m.addEventListener("click",()=>{let S=t(n);S?.type==="strip"&&S.onHacks?.()}),c.append(m)}let d=document.createElement("div");if(d.className="nc-strip-ms",e.onSendsView){let m=document.createElement("span");m.className="nc-hacks-wrap nc-sends-view-wrap";let E=document.createElement("button");E.type="button",E.className="nc-hacks nc-sends-view",E.dataset.ncSendsView="",m.append(E,Te()),m.addEventListener("click",()=>{let S=t(n);S?.type==="strip"&&S.onSendsView?.()}),d.append(m)}for(let m of["mute","solo"]){if(!(m==="mute"?e.onMute:e.onSolo))continue;let E=document.createElement("span");E.className="nc-ms-wrap";let S=document.createElement("button");S.type="button",S.className="nc-ms",S.dataset.ncMs=m,S.textContent=m==="mute"?"M":"S",E.append(S,Te()),E.addEventListener("click",()=>{let x=t(n);x?.type==="strip"&&(m==="mute"?x.onMute:x.onSolo)?.()}),d.append(E)}let p=document.createElement("div");p.className="nc-strip-sends";for(let m of e.sends??[])p.append(ct({...m,type:"knob",compact:!0},t));let u=document.createElement("div");u.className="nc-strip-pan",e.pan&&u.append(ct(Ds(e),t));let h=document.createElement("div");h.className="nc-strip-body";let g=document.createElement("span");g.className="nc-scale",g.setAttribute("aria-hidden","true");for(let m of e.ticks??[]){let E=document.createElement("span");E.className="nc-scale-tick",E.style.setProperty("--tick-pos",String(m.value)),E.textContent=m.label,g.append(E)}let v=dc({label:`${e.label} level`,value:e.value,step:e.step,valueText:e.valueText,onChange:m=>{let E=t(n);E?.type==="strip"&&E.onChange(m)},onReset:()=>{let m=t(n);m?.type==="strip"&&Ho(m)}}),w=gc({channels:e.channels===2?2:1,label:e.label,onClear:()=>{let m=t(n);m?.type==="strip"&&m.onClipClear?.()}});if(h.append(g,v.el,w.el),i){let m=document.createElement("button");m.type="button",m.className="nc-ui-fx-fold nc-strip-fold",m.dataset.ncStripFold="",m.setAttribute("aria-expanded","false");let E=document.createElement("span");E.className="nc-strip-fold-cap",E.setAttribute("aria-hidden","true");let S=document.createElement("span");S.className="nc-ui-fx-fold-name",S.dataset.ncStripFoldName="";let x=document.createElement("span");x.className="nc-strip-fold-pan",x.setAttribute("aria-hidden","true"),x.hidden=!e.pan,m.append(E,x,S),m.addEventListener("click",()=>{let k=t(n);if(k?.type!=="strip")return;k.onFold?.(!1);let M=n.querySelector("[data-nc-strip-hide]");M instanceof HTMLElement&&M.focus()}),h.prepend(m)}let b=document.createElement("button");b.type="button",b.className="nc-strip-db",b.dataset.ncReadout="";let y=0;b.addEventListener("click",m=>{let E=t(n);E?.type!=="strip"||!E.onTypeIn||(window.clearTimeout(y),m.detail===0?Oo(n,b,t):m.detail===1&&(y=window.setTimeout(()=>Oo(n,b,t),cp)))}),b.addEventListener("dblclick",()=>{window.clearTimeout(y);let m=t(n);m?.type==="strip"&&Ho(m)});let f=document.createElement("div");return f.className="nc-strip-trim",e.trim&&f.append(ct(Bs(e),t)),r&&n.append(r),l&&n.append(l),n.append(a,f,c,d,p,u,h,b,he()),wr(n,e),n}function Ds(e){let t=e.pan;return{type:"knob",id:t.id,label:t.label??"L R",ariaLabel:t.ariaLabel??`${e.label} pan`,min:-1,max:1,step:t.step??.05,value:t.value,valueText:t.valueText??lp(t.value),defaultValue:0,compact:!0,bipolar:!0,help:t.help,onChange:n=>t.onChange(n)}}function Bs(e){let t=e.trim,n=t.min??-12,a=t.max??24;return{type:"knob",id:t.id,label:t.label??"Trim",ariaLabel:t.ariaLabel??`${e.label} trim`,min:n,max:a,step:t.step??.5,value:t.value,valueText:t.valueText??rp(t.value),defaultValue:t.defaultValue??0,origin:0,compact:!0,bipolar:!0,help:t.help,onChange:s=>t.onChange(s)}}function rp(e){let t=Math.round((Number(e)||0)*10)/10;if(t===0)return"0 dB";let n=Number.isInteger(t)?String(Math.abs(t)):Math.abs(t).toFixed(1);return`${t>0?"+":"−"}${n} dB`}function lp(e){let t=Math.round(Math.min(1,Math.max(-1,e))*100);return t===0?"C":t<0?`L ${-t}`:`R ${t}`}var cp=250;function Oo(e,t,n){let a=n(e);if(a?.type!=="strip"||!a.onTypeIn||e.querySelector(".nc-strip-db-input"))return;let s=document.createElement("input");s.type="text",s.className="nc-strip-db-input",s.inputMode="decimal",s.spellcheck=!1,s.autocomplete="off",s.value=a.valueText??Xt(a.value),s.setAttribute("aria-label",`${a.label} level in dB: type a value, Enter to set, Escape to cancel`),t.hidden=!0,t.after(s),s.focus(),s.select?.();let i=!1,r=l=>{if(i)return;i=!0;let c=s.value;if(s.remove(),t.hidden=!1,l){let d=n(e);d?.type==="strip"&&d.onTypeIn?.(c)}t.focus?.()};s.addEventListener("keydown",l=>{l.key==="Enter"?(l.preventDefault(),r(!0)):l.key==="Escape"&&(l.preventDefault(),r(!1))}),s.addEventListener("blur",()=>r(!1))}function dp(e,t){let n=document.createElement("div");n.className="nc-strip-add",n.dataset.ncId=e.id;let a=document.createElement("span");a.className="nc-strip-add-face",a.setAttribute("aria-hidden","true");let s=document.createElement("span");s.className="nc-strip-add-plus",s.textContent="+";let i=document.createElement("span");i.className="nc-strip-add-label",a.append(s,i);let r=document.createElement("select");return r.className="nc-strip-add-select",r.addEventListener("change",()=>{let l=t(n),c=r.value;yr(r),l?.type==="stripAdd"&&c&&l.onAdd(c)}),n.append(a,r,he()),br(n,e),n}function br(e,t){let n=e.querySelector(".nc-strip-add-label");n&&(n.textContent=t.label);let a=e.querySelector("select");if(!(a instanceof HTMLSelectElement))return;a.setAttribute("aria-label",t.ariaLabel??t.label);let s=[{value:"",label:t.ariaLabel??t.label,disabled:!0},...t.options],i=p=>p.parentElement?.tagName==="OPTGROUP"?p.parentElement.getAttribute("label"):"",r=[...a.querySelectorAll("option")].map(p=>`${p.value}|${p.textContent}|${p.disabled}|${i(p)}`).join(","),l=s.map(p=>`${p.value}|${p.label}|${p.disabled===!0}|${p.group??""}`).join(",");if(r===l)return;let c=p=>{let u=document.createElement("option");return u.value=p.value,u.textContent=p.label,u.disabled=p.disabled===!0,u},d=new Map;for(let p of s)p.group&&d.set(p.group,[...d.get(p.group)??[],p]);a.replaceChildren(...s.filter(p=>!p.group).map(c),...[...d].map(([p,u])=>{let h=document.createElement("optgroup");return h.setAttribute("label",p),h.append(...u.map(c)),h})),yr(a)}function yr(e){let t=e.options[0];t&&(t.selected=!0)}function Ho(e){e.onReset?e.onReset():typeof e.defaultValue=="number"&&e.onChange(e.defaultValue)}function wr(e,t){let n=e.querySelector("[data-nc-strip-name]");n&&n.textContent!==t.label&&(n.textContent=t.label);let a=e.querySelector("[data-nc-strip-remove]");a&&(a.setAttribute("aria-label",`Remove ${t.label}`),a.title=`Remove ${t.label}`),e.setAttribute("aria-label",t.label),e.toggleAttribute("data-nc-sends-hidden",t.sendsHidden===!0);let s=e.querySelector(".nc-fader"),i=s?pc(s):void 0;i&&(i.configure({step:t.step}),i.set(t.value),i.setText(t.valueText),i.setLabel(`${t.label} level`)),bc(e.querySelector(".nc-meter")??void 0)?.setLabel(t.label);let r=e.querySelector(".nc-strip-db");if(r instanceof HTMLElement){let v=t.valueText??Xt(t.value);r.textContent!==v&&(r.textContent=v),r.setAttribute("aria-label",`${t.label} level ${v}`);let w=t.resetText?`Double-click: back to ${t.resetText}`:"Double-click to reset";r.title=t.onTypeIn?`Click to type a value. ${w}`:w}for(let v of e.querySelectorAll("[data-nc-ms]")){let w=v.getAttribute("data-nc-ms"),b=w==="mute"?t.mute===!0:t.solo===!0;v.setAttribute("aria-pressed",b?"true":"false"),v.setAttribute("aria-label",`${w==="mute"?"Mute":"Solo"} ${t.label}`)}let l=e.querySelector("[data-nc-hacks]");if(l){let v=t.hacksLabel??"Hacks";l.textContent!==v&&(l.textContent=v),l.setAttribute("aria-pressed",t.hacks===!0?"true":"false"),l.setAttribute("aria-label",`${v}: ${t.label}`),l.toggleAttribute("data-nc-empty",t.hacksEmpty===!0)}let c=e.querySelector("[data-nc-sends-view]");if(c){let v=t.sendsViewLabel??"Sends";c.textContent!==v&&(c.textContent=v),c.setAttribute("aria-pressed",t.sendsView===!0?"true":"false"),c.setAttribute("aria-label",`${v}: ${t.sendsView===!0?"hide":"show"} the send effects`),c.toggleAttribute("data-nc-empty",t.sendsViewEmpty===!0),qe(c,t.sendsViewHelp)}let d=e.querySelector("[data-nc-strip-grip]");d instanceof HTMLElement&&(d.setAttribute("aria-label",`Move ${t.label}`),d.title=t.moveHelp??"Drag to move this channel");let p=vr(t);if(p?e.dataset.ncShade=String(p):delete e.dataset.ncShade,t.silent?e.dataset.silent="true":delete e.dataset.silent,delete e.dataset.ncIdentity,(t.trim||t.trimRow)&&!t.trimHidden?e.dataset.ncTrim="":delete e.dataset.ncTrim,t.trim){let v=e.querySelector(`.nc-strip-trim [data-nc-id="${St(t.trim.id)}"]`);v&&ke(v,Bs(t))}if(t.pan){e.style.setProperty("--nc-strip-pan",String(t.pan.value));let v=e.querySelector(`.nc-strip-pan [data-nc-id="${St(t.pan.id)}"]`);v&&ke(v,Ds(t))}let u=!t.master&&typeof t.onFold=="function"&&t.folded===!0;u?e.dataset.ncFolded="true":delete e.dataset.ncFolded;let h=e.querySelector("[data-nc-strip-hide]");h instanceof HTMLElement&&(Er(h,u,t.label),qe(h,t.foldHelp));let g=e.querySelector("[data-nc-strip-fold]");if(g instanceof HTMLElement){g.hidden=!u,g.setAttribute("aria-label",`Expand ${t.label}`);let v=g.querySelector("[data-nc-strip-fold-name]");v&&v.textContent!==t.label&&(v.textContent=t.label),qe(g,t.foldedHelp??t.foldHelp)}}function vr(e){let t=e?.shade;return!e?.master&&Number.isInteger(t)&&t>=1&&t<=xr?t:0}var xr=8,gn=null;function _o(e,t,n,a){gn?.();let s=n(e);if(s?.type!=="strip")return null;let i=e.ownerDocument,r=i.defaultView??globalThis,l=i.createElement("div");l.className="nc-strip-menu",l.dataset.ncStripMenu="",l.setAttribute("role","dialog"),l.setAttribute("aria-label",`${s.label}: shade and place`);let c=i.createElement("div");c.className="nc-strip-menu-title",c.id=`nc-strip-menu-title-${String(s.id).replace(/[^\w-]/g,"")}`,c.textContent="Shade";let d=i.createElement("div");d.className="nc-strip-menu-shades",d.setAttribute("role","radiogroup"),d.setAttribute("aria-labelledby",c.id);let p=vr(s),u=e.querySelector("[data-nc-strip-grip]")??t,h=(y=!1)=>{if(gn!==h)return;gn=null;let f=l.contains(i.activeElement);l.remove(),i.removeEventListener("keydown",v,!0),i.removeEventListener("pointerdown",w,!0),r.removeEventListener("resize",b),(y||f)&&u?.isConnected&&u.focus?.({preventScroll:!0})},g=[0,...Array.from({length:xr},(y,f)=>f+1)].map(y=>{let f=i.createElement("button");return f.type="button",f.setAttribute("role","radio"),f.setAttribute("aria-checked",y===p?"true":"false"),f.setAttribute("tabindex",y===p?"0":"-1"),f.dataset.ncShadeChoice=String(y),y===0?(f.textContent="Auto",f.setAttribute("aria-label","Auto: alternate light and dark"),f.title="Auto: alternate light and dark"):(f.textContent=String(y),f.setAttribute("aria-label",`Shade ${y}`),f.style.setProperty("--nc-swatch",`var(--nc-ui-strip-shade-${y})`)),f.addEventListener("click",()=>{let m=n(e);h(!0),m?.type==="strip"&&m.onShade?.(y===0?null:y)}),f});if(d.append(...g),d.addEventListener("keydown",y=>{let f=g.indexOf(i.activeElement);if(f<0)return;let m=-1;y.key==="ArrowRight"||y.key==="ArrowDown"?m=(f+1)%g.length:y.key==="ArrowLeft"||y.key==="ArrowUp"?m=(f-1+g.length)%g.length:y.key==="Home"?m=0:y.key==="End"&&(m=g.length-1),!(m<0)&&(y.preventDefault(),g[f].setAttribute("tabindex","-1"),g[m].setAttribute("tabindex","0"),g[m].focus())}),l.append(c,d),typeof s.onMove=="function"){let y=[...e.parentElement?.children??[]].filter(m=>m.classList?.contains("nc-strip")&&!m.hasAttribute("data-nc-master")),f=y.indexOf(e);for(let[m,E,S]of[[-1,"Move left","Alt ←"],[1,"Move right","Alt →"]]){let x=i.createElement("button");x.type="button",x.className="nc-strip-menu-item",x.dataset.ncStripMove=m<0?"left":"right";let k=i.createElement("span");k.textContent=E;let M=i.createElement("kbd");M.textContent=S,M.setAttribute("aria-hidden","true"),x.append(k,M),x.disabled=m<0?f<=0:f<0||f>=y.length-1,x.addEventListener("click",()=>{let C=n(e);h(!0),C?.type==="strip"&&C.onMove?.(m)}),l.append(x)}}i.body.append(l),(()=>{let y=t.getBoundingClientRect?.()??{bottom:0,right:0},f=l.offsetWidth,m=l.offsetHeight,E=r.innerWidth||i.documentElement.clientWidth||f,S=r.innerHeight||i.documentElement.clientHeight||m,x=a?a.x:y.right-f,k=a?a.y:y.bottom+4;x=Math.max(4,Math.min(x,E-f-4)),k+m>S-4&&(k=Math.max(4,(a?a.y:y.top)-m-4)),l.style.left=`${Math.round(x)}px`,l.style.top=`${Math.round(k)}px`})();let v=y=>{if(y.key==="Escape")y.preventDefault(),y.stopPropagation(),h(!0);else if(y.key==="Tab"&&l.contains(i.activeElement)){let f=[...l.querySelectorAll("button:not([disabled])")].filter(E=>E.getAttribute("tabindex")!=="-1"),m=(f.indexOf(i.activeElement)+(y.shiftKey?-1:1)+f.length)%f.length;y.preventDefault(),f[m]?.focus()}},w=y=>{l.contains(y.target)||h(!1)},b=()=>h(!1);return i.addEventListener("keydown",v,!0),i.addEventListener("pointerdown",w,!0),r.addEventListener("resize",b),gn=h,(g.find(y=>y.getAttribute("tabindex")==="0")??g[0]).focus({preventScroll:!0}),{el:l,close:()=>h(!1)}}var Za=typeof ResizeObserver=="function"?new ResizeObserver(pp):null;function pp(e){for(let t of e){if(!t.target.isConnected){Za.unobserve(t.target);continue}let n=t.target.parentElement;n?.classList.contains("nc-ui-fx")&&up(n)}}function up(e){let t=e.querySelector(":scope > :is(.nc-ui-fx-hd, .nc-ui-fx-name)"),n=e.querySelector(":scope > .nc-eq"),a=t instanceof HTMLElement?t.offsetHeight:0,s=n instanceof HTMLElement?n.offsetHeight:0,i=Number.parseFloat(getComputedStyle(e).rowGap)||0;e.style.setProperty("--nc-fx-hd-h",`${a}px`),e.style.setProperty("--nc-fx-pin-h",`${a+s+i}px`)}function hp(e){if(Za)for(let t of e.querySelectorAll(":scope > :is(.nc-ui-fx-hd, .nc-ui-fx-name, .nc-eq)"))Za.observe(t)}function mp(e,t){let n=document.createElement("div");n.className="nc-ui-fx",n.dataset.ncId=e.id,n.dataset.ncDepth=String(e.depth);let a=document.createElement("h3");a.className="nc-ui-fx-name",a.id=`${e.id}-name`,a.textContent=e.title;let s=typeof e.onFold=="function",i=!!e.meter,r=typeof e.onRemove=="function";if(e.on===void 0&&!s&&!On(e)&&!i&&!r)n.append(a);else{let l=document.createElement("div");if(l.className="nc-ui-fx-hd",l.append(a),i&&l.append(Sr(n,"head")),e.on!==void 0){let c=Pi({checked:e.on,labelledBy:a.id,onChange:d=>{let p=t(c.el);p?.type==="fx"&&p.onToggle?.(d)}});c.el.dataset.ncFxSwitch="",l.append(c.el)}s&&l.append(gp(n,t)),On(e)&&l.append(vp(n,t)),r&&l.append(xp(t)),n.append(l)}if(s&&n.prepend(bp(n,t)),i&&Mr(n,e),i&&e.gauge){let l=wd(n.ownerDocument);qe(l,e.gauge.help),n.append(l),Tr(n,e,t)}for(let l of e.controls)n.append(ct(l,t));if(e.more?.length){let l=document.createElement("details");l.className="nc-ui-more";let c=document.createElement("summary");c.textContent=e.moreLabel??"More",l.append(c);for(let d of e.more)l.append(ct(d,t));n.append(l)}return n.append(he()),Cr(n,e),hp(n),n}var fp=e=>typeof e.getClientRects=="function"?e.getClientRects().length>0:!e.hidden;function $r(e){let t=e.querySelector(":scope > [data-nc-fx-fold]"),n=e.querySelector("[data-nc-fx-hide]"),a=e.dataset.ncFolded==="true"&&t&&fp(t)?t:n;a instanceof HTMLElement&&document.activeElement!==a&&a.focus()}function gp(e,t){let n=kr();return n.dataset.ncFxHide="",n.addEventListener("click",()=>{let a=t(n);a?.type==="fx"&&(a.onFold?.(a.folded!==!0),$r(e))}),n}function kr(){let e=document.createElement("button");e.type="button",e.className="nc-fold-toggle";let t=document.createElement("span");return t.className="nc-fold-tri",t.setAttribute("aria-hidden","true"),e.append(t),e}function Er(e,t,n){e.setAttribute("aria-expanded",t?"false":"true"),e.setAttribute("aria-label",`${t?"Expand":"Minimize"} ${n}`),e.title=t?"Expand":"Minimize"}function bp(e,t){let n=document.createElement("button");n.type="button",n.className="nc-ui-fx-fold",n.dataset.ncFxFold="",n.setAttribute("aria-expanded","false");let a=document.createElement("span");a.className="nc-ui-fx-fold-state",a.dataset.ncFxFoldState="";let s=document.createElement("span");s.className="nc-ui-fx-fold-name",s.dataset.ncFxFoldName="";let i=document.createElement("span");return i.className="nc-fold-tri",i.setAttribute("aria-hidden","true"),n.append(i,a,s),e.querySelector(':scope > .nc-ui-fx-hd > [data-nc-fx-level="head"]')&&n.append(Sr(e,"fold")),n.addEventListener("click",()=>{let r=t(n);if(r?.type==="fx"){if(r.folded!==!0){let l=e.parentElement?.querySelector(':scope > .nc-ui-fx[data-nc-max="row"]')?.querySelector(":scope > .nc-ui-fx-hd > [data-nc-fx-max]");if(l instanceof HTMLElement){l.click();return}}r.onFold?.(!1),$r(e)}}),n}var Pt=new Set;function An(e,t){let n=e.defaultView;typeof n?.requestAnimationFrame=="function"?n.requestAnimationFrame(t):setTimeout(t,16)}var On=e=>e.maximize===!0||e.maximize!==!1&&e.controls.some(t=>t.type==="eqGraph"||t.type==="levelSteps"),yp="(max-width: 768px)";function wp(){let e=document.createElement("span");e.className="nc-fx-max-icon",e.setAttribute("aria-hidden","true");for(let t=0;t<4;t++)e.append(document.createElement("i"));return e}function vp(e,t){let n=document.createElement("button");return n.type="button",n.className="nc-fx-max",n.dataset.ncFxMax="",n.dataset.ncMaxToggle="",n.append(wp()),n.addEventListener("click",()=>{let a=t(n);a?.type==="fx"&&(Ar(e,a,!Pt.has(a.id)),n.focus())}),n}function xp(e){let t=document.createElement("button");return t.type="button",t.className="nc-fx-remove",t.dataset.ncFxRemove="",t.textContent="×",t.addEventListener("click",()=>{let n=e(t);n?.type==="fx"&&n.onRemove?.(t)}),t}function Ar(e,t,n){n?Pt.add(t.id):Pt.delete(t.id),Is(e,t)}function $p(e,t){t?.type==="fx"&&Pt.has(t.id)&&Ar(e,t,!1)}function kp(e){return e.ownerDocument.defaultView?.matchMedia?.(yp).matches?"tall":e.closest('[data-nc-layout="console"] [data-nc-area="fx"]')?"row":"over"}function Is(e,t){let n=e.querySelector(":scope > .nc-ui-fx-hd > [data-nc-fx-max]"),a=On(t)&&Pt.has(t.id)&&!(typeof t.onFold=="function"&&t.folded===!0);if(n instanceof HTMLElement&&(n.hidden=!On(t)||typeof t.onFold=="function"&&t.folded===!0,e.hasAttribute("data-nc-maxable")===n.hidden&&(e.toggleAttribute("data-nc-maxable",!n.hidden),An(e.ownerDocument,()=>{for(let r of e.querySelectorAll(".nc-eq"))r instanceof HTMLElement&&Nt(r)})),n.setAttribute("aria-pressed",a?"true":"false"),n.setAttribute("aria-label",`${a?"Restore":"Maximize"} ${t.title}`),n.title=a?"Restore (Esc)":"Maximize",qe(n,t.maxHelp)),!a){e.dataset.ncMax&&Uo(e);return}if(!e.isConnected){let r=()=>e.isConnected&&Pt.has(t.id)&&Is(e,t);queueMicrotask(()=>{e.isConnected?r():An(e.ownerDocument,r)});return}let s=kp(e),i=[...e.children].filter(r=>r.matches?.(".nc-field, [data-nc-slider]")).length;i>0&&e.style.setProperty("--nc-fx-dials",String(i)),e.dataset.ncMax!==s&&(e.dataset.ncMax&&Uo(e),e.dataset.ncMax=s,s==="over"&&Ep(e,t)),Ap(e.ownerDocument),s==="over"&&Rs(e),An(e.ownerDocument,()=>{for(let r of e.querySelectorAll(".nc-eq"))r instanceof HTMLElement&&Nt(r)})}function Uo(e){let t=e.dataset.ncMax;delete e.dataset.ncMax,e.style.removeProperty("--nc-fx-dials"),t==="over"&&(e.previousElementSibling?.matches(".nc-fx-ghost")&&e.previousElementSibling.remove(),e.querySelector(":scope > .nc-ui-fx-hd > .nc-fx-close")?.remove(),e.style.removeProperty("left"),e.style.removeProperty("top"),e.style.removeProperty("width"),e.removeAttribute("role"),e.removeAttribute("aria-label")),An(e.ownerDocument,()=>{for(let n of e.querySelectorAll(".nc-eq"))n instanceof HTMLElement&&Nt(n)})}function Ep(e,t){let n=document.createElement("div");n.className="nc-fx-ghost",n.setAttribute("aria-hidden","true"),n.style.height=`${e.offsetHeight}px`,e.before(n),e.setAttribute("role","region"),e.setAttribute("aria-label",`${t.title}, maximized`);let a=document.createElement("button");a.type="button",a.className="nc-fx-close",a.textContent="×",a.setAttribute("aria-label",`Close ${t.title}`),a.title="Close (Esc)",a.addEventListener("click",()=>{let s=e.querySelector("[data-nc-fx-max]");s instanceof HTMLElement&&s.click()}),e.querySelector(":scope > .nc-ui-fx-hd")?.append(a)}function Rs(e){let t=e.previousElementSibling,n=e.closest(".nc-module");if(!(t instanceof HTMLElement)||!t.matches(".nc-fx-ghost")||!(n instanceof HTMLElement))return;let a=n.parentElement instanceof HTMLElement?n.parentElement:n,s=e.ownerDocument.defaultView,i=Number.parseFloat(s?.getComputedStyle(a).columnGap??"")||0,r=Bc(t.getBoundingClientRect(),n.getBoundingClientRect(),a.getBoundingClientRect(),i,s?.innerWidth??Number.POSITIVE_INFINITY);e.style.left=`${r.left}px`,e.style.top=`${r.top}px`,e.style.width=`${r.width}px`}var Vo=new WeakSet;function Ap(e){Vo.has(e)||(Vo.add(e),e.addEventListener("keydown",t=>{if(t.key!=="Escape"||t.defaultPrevented)return;let n=[...e.querySelectorAll(".nc-ui-fx[data-nc-max]")],a=(n.find(s=>s.contains(e.activeElement))??n[n.length-1])?.querySelector("[data-nc-fx-max]");a instanceof HTMLElement&&(t.preventDefault(),a.click())}),e.defaultView?.addEventListener("resize",()=>{for(let t of e.querySelectorAll('.nc-ui-fx[data-nc-max="over"]'))t instanceof HTMLElement&&Rs(t)}))}var es=new WeakMap;function Sr(e,t){let n=hd(e.ownerDocument);return n.dataset.ncFxLevel=t,n}function Mr(e,t){let n=[...e.querySelectorAll("[data-nc-fx-level]")];if(!n.length)return;for(let s of n)qe(s,t.meterHelp);let a=es.get(e);a?a.set(t.meter):es.set(e,bd(n,t.meter))}var ts=new WeakMap;function Tr(e,t,n){let a=e.querySelector(":scope > .nc-comp-gauge");if(!a)return;let s=()=>{let l=n?n(e):null;return l?.type==="fx"?l:t},i={source:t.meter??null,threshold:()=>s().gauge?.threshold?.()??null,on:()=>s().on!==!1},r=ts.get(e);r?r.set(i):ts.set(e,Ed(a,i))}function Cr(e,t){(t.meter||es.has(e))&&Mr(e,t),ts.has(e)&&Tr(e,t,null);let n=e.querySelector(".nc-ui-fx-name");n&&(n.textContent=t.title);let a=e.querySelector("[data-nc-fx-switch]");a&&a.setAttribute("aria-checked",t.on?"true":"false"),t.on===!1?e.dataset.ncDim="true":delete e.dataset.ncDim;let s=typeof t.onFold=="function"&&t.folded===!0;s?e.dataset.ncFolded="true":delete e.dataset.ncFolded,t.foldSlim===!0?e.dataset.ncFoldSlim="":delete e.dataset.ncFoldSlim;let i=e.querySelector("[data-nc-fx-hide]");i instanceof HTMLElement&&(Er(i,s,t.title),qe(i,t.foldHelp)),Is(e,t);let r=e.querySelector(":scope > .nc-ui-fx-hd > [data-nc-fx-remove]");if(r instanceof HTMLElement){let c=t.removeLabel??`Remove ${t.title}`;r.hidden=s,r.setAttribute("aria-label",c),r.title=c}let l=e.querySelector(":scope > [data-nc-fx-fold]");if(l instanceof HTMLElement){let c=t.on===void 0?"":t.on?"On":"Off";l.hidden=!s,l.setAttribute("aria-label",`Expand ${t.title}${c?`, ${c.toLowerCase()}`:""}`),l.dataset.on=t.on===!0?"true":"false";let d=l.querySelector("[data-nc-fx-fold-state]");d&&(d.textContent=c,d.hidden=c==="");let p=l.querySelector("[data-nc-fx-fold-name]");p&&(p.textContent=t.title),qe(l,t.foldHelp)}}function qe(e,t){t?e.setAttribute("data-nc-help",t):e.removeAttribute("data-nc-help")}function St(e){return e.replace(/["\\]/g,"\\$&")}function Sp(e,t){for(let n of e.querySelectorAll("canvas")){if(!(n instanceof HTMLCanvasElement))continue;let a=t.find(s=>s.type==="canvas"&&s.id===n.dataset.ncId);a?.type==="canvas"&&Bi(n,a)}for(let n of e.querySelectorAll(".nc-eq"))n instanceof HTMLElement&&Nt(n);for(let n of e.querySelectorAll('.nc-ui-fx[data-nc-max="over"]'))n instanceof HTMLElement&&Rs(n);Dd(e)}var Mp=1e3,Tp=e=>e===!0?"log":typeof e=="string"?e:"linear";function Cp(e,t={}){let n=t.doc??globalThis.document;if(e.log===!0&&!(e.min>0&&e.max>e.min))throw new RangeError(`log slider ${e.id} needs 0 < min < max`);let a=e.taper??Tp(e.log),s=rn(a,e.min,e.max),i=n.createElement("div");i.className="nc-field",i.dataset.ncRow="",i.dataset.ncSlider="",i.dataset.ncId=e.id;let r=n.createElement("label");r.className="nc-label",r.setAttribute("for",e.id),r.textContent=e.label;let l=n.createElement("input");l.type="range",l.className="nc-range",l.id=e.id,l.dataset.ncId=e.id,l.min=String(s?0:e.min),l.max=String(s?Mp:e.max),l.step=s?"1":String(e.step??"any");let c=n.createElement("span");c.className="nc-readout",c.dataset.ncReadout="";let d=n.createElement("i");d.className="nc-token-probe",d.dataset.ncProbe="",i.append(r,l,c,d);let p=e.value,u=()=>{let g=e.format(p);c.textContent=g,l.setAttribute("aria-valuetext",g)},h=g=>{p=g,n.activeElement!==l&&(l.value=String(s?Yt(a,e.min,e.max,p):p)),u()};return l.addEventListener("input",()=>{p=s?Fn(a,e.min,e.max,l.value,e.step):Number(l.value),u(),e.onInput(p)}),s&&l.addEventListener("keydown",g=>{let v=As(a,e.min,e.max,p,g.key,g.shiftKey,e.step);v===null||l.disabled||(g.preventDefault(),l.value=String(Yt(a,e.min,e.max,v)),p=v,u(),e.onInput(p))}),l.disabled=e.disabled===!0,h(e.value),{el:i,set:h,setDisabled(g){l.disabled=g===!0}}}var Lp=Ue["toast-duration"];function Np({message:e,actionLabel:t}){return t?`${e}, ${t}`:String(e)}function Pp(e,t,n,a){let s=l=>({top:l,bottom:l+n}),i=l=>e.some(c=>c&&c.bottom>l.top&&c.top<l.bottom),r=s(t-a-n);return i(r)?i(s(a))?"bottom":"top":"bottom"}function Fp(e,t,n,a,s,i){let r=e.bottom+s,l=Math.max(i,Math.min(e.left,a-i-n.width));for(let c=!0,d=0;c&&d<8;d++){c=!1;for(let p of t)p&&p.bottom>r&&p.top<r+n.height&&p.right>l&&p.left<l+n.width&&(r=p.bottom+s,c=!0)}return{top:r,left:l}}var Go="data-nc-ui-toast-live";function zp(e,t){let n=t.querySelector(`[${Go}]`);return n||(n=e.createElement("div"),n.setAttribute(Go,""),n.setAttribute("aria-live","polite"),n.setAttribute("aria-atomic","true"),n.setAttribute("role","status"),n.className="nc-ui-toast-live",t.appendChild(n)),n}function Ne({message:e,actionLabel:t,onAction:n,duration:a=Lp,onClose:s,avoid:i=[],anchor:r,host:l,document:c=globalThis.document}={}){l=l??c.body;let d=c.defaultView??globalThis,p=c.createElement("div");p.className="nc-ui-toast",p.setAttribute("data-state","enter");let u=c.createElement("span");u.className="nc-ui-toast-message",u.textContent=e,p.appendChild(u);let h=null;t&&(h=c.createElement("button"),h.type="button",h.className="nc-ui-toast-action",h.textContent=t,p.appendChild(h)),l.appendChild(p);let g="open",v=O=>O&&typeof O.getBoundingClientRect=="function"?O.getBoundingClientRect():null,w=v(p),b=w?.height||44,y=d.getComputedStyle?.(p),f=Number.parseFloat(y?.getPropertyValue(it("toast-offset")))||16,m=Number.parseFloat(y?.getPropertyValue(it("toast-anchor-gap")))||8,E=v(r),S=d.innerHeight??0,x=i.map(v).filter(Boolean),k=E&&E.bottom>0&&E.top<S?Fp(E,x,{width:w?.width||0,height:b},d.innerWidth??0,m,f):null;k&&k.top+b<=S?(p.setAttribute("data-placement","anchor"),p.style.top=`${k.top+(d.scrollY??0)}px`,p.style.left=`${k.left+(d.scrollX??0)}px`):p.setAttribute("data-placement",Pp(x,S,b,f));let M=d.requestAnimationFrame?.bind(d)??(O=>setTimeout(O,16));M(()=>M(()=>{g==="open"&&p.setAttribute("data-state","open")})),zp(c,l).textContent=Np({message:e,actionLabel:t});let C,P,R=new Promise(O=>{P=O}),L=O=>{clearTimeout(C),C=setTimeout(()=>j("timeout"),O)},F=a,T=Date.now(),N=()=>{g==="open"&&(clearTimeout(C),F=Math.max(0,F-(Date.now()-T)))},z=()=>{g==="open"&&(T=Date.now(),L(F))};p.addEventListener("pointerenter",N),p.addEventListener("pointerleave",z),p.addEventListener("focusin",N),p.addEventListener("focusout",z),h?.addEventListener("click",()=>{if(g==="open")try{n?.()}finally{j("action")}}),Number.isFinite(a)&&L(a);function j(O="close"){if(g!=="open")return;g="closing",clearTimeout(C),p.setAttribute("data-state","closing"),s?.(O);let oe=d.getComputedStyle?.(p),V=oe?Math.max(0,...String(oe.transitionDuration||"").split(",").map(le=>Number.parseFloat(le)*(le.trim().endsWith("ms")?1:1e3)||0)):0,te=()=>{g!=="gone"&&(g="gone",p.remove(),P(O))};p.addEventListener("transitionend",te),setTimeout(te,V+50)}return{el:p,close:j,closed:R}}var Qt="data-nc-help";function qp(e,t,n,a=0,s=6,i=8){let r=e.top-s-t.height,l=r>=a+i?"above":"below",c=l==="above"?r:e.bottom+s,d=Math.max(i,Math.min(e.left,n-i-t.width));return{top:Math.round(c),left:Math.round(d),side:l}}var wa=new WeakMap;function Dp(e){let t=parseFloat(e.defaultView?.getComputedStyle(e.documentElement).getPropertyValue("--nc-host-top")??"");return Number.isFinite(t)?t:0}function Bp({document:e=globalThis.document,delay:t=1e3}={}){if(!e)return{uninstall(){},hide(){}};let n=wa.get(e);if(n)return n;let a=e.defaultView,s=null,i=null,r,l=!1,c,d=null,p=!1,u=0,h=()=>{clearTimeout(r),p&&!l&&(u=Date.now()+1500),p=!1,s&&(s.hidden=!0,delete s.dataset.pinned)},g=()=>{h(),clearTimeout(c),i=null,d=null,l=!1},v=(k,M)=>{clearTimeout(r),d=M;let C=Date.now()<u?Math.min(t,300):t;r=setTimeout(()=>{i===k&&k.isConnected&&!l&&y(k)&&(p=!0)},C)},w=k=>({x:Number(k.clientX)||0,y:Number(k.clientY)||0}),b=(k,M,C)=>!k||Math.hypot(k.x-M.x,k.y-M.y)>C,y=(k,M)=>{let C=M??k.getAttribute(Qt);if(!C)return!1;s||(s=e.createElement("div"),s.className="nc-ui-help",s.setAttribute("role","tooltip"),s.dataset.testid="nc-help",s.style.position="fixed",s.style.pointerEvents="none",s.style.zIndex="6",e.body.appendChild(s)),s.textContent=C,s.hidden=!1,s.style.visibility="hidden",s.style.top="0px",s.style.left="0px";let P=k.getBoundingClientRect(),R=qp(P,{width:s.offsetWidth,height:s.offsetHeight},a.innerWidth,Dp(e));return s.style.top=`${R.top}px`,s.style.left=`${R.left}px`,s.dataset.side=R.side,s.style.visibility="",!0},f=k=>{if(l||k.pointerType==="touch")return;let M=k.target&&k.target.closest?k.target.closest(`[${Qt}]`):null;M!==i&&(g(),!(!M||k.buttons)&&(i=M,v(M,w(k))))},m=k=>{if(l||k.pointerType==="touch"||!i)return;if(k.buttons){h(),d=null;return}let M=w(k);p?b(d,M,8)&&(h(),v(i,M)):b(d,M,4)&&v(i,M)},E=k=>{!l&&!k.relatedTarget&&g()},S=k=>{(l||k.key==="Escape")&&g()};e.addEventListener("pointerover",f),e.addEventListener("pointermove",m,{passive:!0}),e.addEventListener("pointerout",E),e.addEventListener("pointerdown",g,!0),e.addEventListener("keydown",S),a.addEventListener("scroll",g,!0),a.addEventListener("blur",g);let x={hide:g,pin(k,M,{ms:C=0}={}){return g(),!k||!k.isConnected||!y(k,M)?!1:(l=!0,s.dataset.pinned="",C>0&&(c=setTimeout(g,C)),!0)},uninstall(){g(),e.removeEventListener("pointerover",f),e.removeEventListener("pointermove",m),e.removeEventListener("pointerout",E),e.removeEventListener("pointerdown",g,!0),e.removeEventListener("keydown",S),a.removeEventListener("scroll",g,!0),a.removeEventListener("blur",g),s?.remove(),s=null,wa.delete(e)}};return wa.set(e,x),x}var js="netcomposer.rhythm.hidden.v1",Fe=new WeakMap;function va(){try{return globalThis.localStorage??null}catch{return null}}function Lr(e,t=js){try{let n=JSON.parse(e?.getItem(t)??"[]");return new Set(Array.isArray(n)?n.filter(a=>typeof a=="string"):[])}catch{return new Set}}function Wo(e,t,n,a=js){let s=Lr(e,a);n?s.add(t):s.delete(t);try{e?.setItem(a,JSON.stringify([...s]))}catch{}}function Os(e){let t=[...e.controls??[],...(e.sections??[]).flatMap(s=>s.controls)],n=[],a=s=>{if(n.push(s),s.type==="group")for(let i of s.controls)a(i);s.type==="fx"&&n.push(...s.controls,...s.more??[]),s.type==="strip"&&(n.push(...(s.sends??[]).map(i=>({...i,type:"knob",compact:!0}))),s.pan&&n.push(Ds(s)),s.trim&&n.push(Bs(s)))};for(let s of t)a(s);return n}function Nr(e,t){if(!(!e||!t))return Os(e).find(n=>n.id===t)}function Ip(e){return`${`${e.layout??""}:${(e.sections??[]).map(t=>`${t.id}${t.panel?":panel":""}${t.area?`@${t.area}`:""}`).join(",")}`}#${Os(e).map(t=>t.type==="stepGrid"?`stepGrid:${t.id}:${t.rows.map(n=>`${n.id}/${n.steps.length}`).join(",")}${t.onMute?":m":""}${t.onSolo?":s":""}`:t.type==="moves"?`moves:${t.id}:${t.groups.map(n=>`${n.id}=${n.moves.map(a=>a.id).join("+")}`).join(",")}`:t.type==="padGrid"?`padGrid:${t.id}:${t.pads.length}:${t.columns??2}`:t.type==="slotRow"?`slotRow:${t.id}:${t.slots.length}${t.onSparkle?":spark":""}`:t.type==="button"?`button:${t.id}${t.onSparkle?":spark":""}`:t.type==="select"?`select:${t.id}:${t.options.map(n=>`${n.group?`${n.group}/`:""}${n.value}${n.disabled?"!":""}`).join(",")}`:t.type==="strip"?`strip:${t.id}:${t.channels??1}:${t.master?"master":""}:${t.onMute?"m":""}${t.onSolo?"s":""}${t.onRemove?"x":""}${t.onHacks?"h":""}${t.onFold?"f":""}${t.pan?`p=${t.pan.id}`:""}${t.trim?`t=${t.trim.id}`:""}:${(t.sends??[]).map(n=>n.id).join(",")}:${(t.ticks??[]).map(n=>`${n.label}@${n.value}`).join(",")}`:t.type==="group"?`group:${t.id}:${t.controls.map(n=>n.id).join(",")}`:t.type==="fx"?`fx:${t.id}:${t.depth}:${t.on===void 0?"":"sw"}${t.onFold?":fold":""}${t.onRemove?":x":""}:${t.controls.map(n=>n.id).join(",")}/${(t.more??[]).map(n=>n.id).join(",")}`:`${t.type}:${t.id}`).join("|")}`}function Rp(e,t){if(!t.title)return;if(!t.panel){let i=document.createElement("h3");i.className="nc-ui-fx-name",i.textContent=t.title,e.append(i);return}let n=document.createElement("div");n.className="nc-panel-hd";let a=document.createElement("h3");a.className="nc-panel-title",a.textContent=t.title;let s=document.createElement("span");s.className="nc-panel-subject",s.dataset.ncPanelSubject="",n.append(a,s),e.append(n),Pr(e,t)}function Pr(e,t){if(!t.panel)return;let n=[...e.children].find(i=>i.classList.contains("nc-panel-hd")),a=n?.querySelector(".nc-panel-title"),s=n?.querySelector(".nc-panel-subject");a&&(a.textContent=t.title??""),s&&(s.textContent=t.subject??""),t.lane?e.dataset.ncLane=String(t.lane):delete e.dataset.ncLane}function jp(e){let t=e.closest?.(".nc-module");if(!(t instanceof HTMLElement))return;let n=Fe.get(t),a=e.getAttribute?.("data-nc-id")??e.closest?.("[data-nc-id]")?.getAttribute("data-nc-id");return Nr(n,a)}function Op(e,t,n){let a=t.sections??[{id:"main",controls:t.controls??[]}],s=Ip(t);if(e.dataset.ncSignature===s){for(let i of a){let r=e.querySelector(`[data-nc-section="${Yo(i.id)}"]`);r&&Pr(r,i);for(let l of i.controls){let c=e.querySelector(`[data-nc-id="${Yo(l.id)}"]`);c instanceof Element&&ke(c,l)}r instanceof HTMLElement&&ns(r,i,n)}return}e.dataset.ncSignature=s,e.replaceChildren(),t.layout==="console"?e.dataset.ncLayout="console":delete e.dataset.ncLayout;for(let i of a){let r=document.createElement("div");r.className="nc-section",r.dataset.ncSection=i.id,i.inset&&(r.dataset.ncInset="true"),i.area&&(r.dataset.ncArea=i.area),i.label&&(r.setAttribute("role","group"),r.setAttribute("aria-label",i.label)),i.panel&&(r.dataset.ncPanel="true",r.setAttribute("role","region"),i.title&&r.setAttribute("aria-label",i.title)),Rp(r,i);let l=i.panel?document.createElement("div"):r;i.panel&&(l.className="nc-panel-body",r.append(l));for(let c of i.controls)l.append(ct(c,jp));e.append(r),ns(r,i,n)}}function Fr(e,t,n){let a=t>0?Math.max(1,Math.ceil(e/t)):1,s=Number.isFinite(n)?Math.trunc(n):0;return{pages:a,page:Math.min(a-1,Math.max(0,s))}}var Hp="(max-width: 768px)",zr=new WeakMap;function Ko(e){let t=document.createElement("button");t.type="button",t.className="nc-fx-page-btn",t.dataset.ncFxPage=e;let n=e==="prev"?"Previous effects page":"Next effects page";t.setAttribute("aria-label",n),t.title=e==="prev"?"Previous page":"Next page";let a=document.createElement("span");return a.className="nc-fx-page-icon",a.setAttribute("aria-hidden","true"),t.append(a),t}function _p(e,t){let n=[...e.children].find(d=>d.classList.contains("nc-fx-pager"));if(n)return n;let a=document.createElement("div");a.className="nc-fx-pager",a.dataset.ncFxPager="",a.setAttribute("role","group"),a.setAttribute("aria-label","Effects pages");let s=Ko("prev"),i=Ko("next"),r=document.createElement("span");r.className="nc-fx-page-count",r.dataset.ncFxPageCount="",r.setAttribute("aria-hidden","true");let l=document.createElement("span");l.className="nc-ui-toast-live",l.dataset.ncFxPageLive="",l.setAttribute("aria-live","polite"),a.append(s,r,i,l);let c=(d,p)=>{let u=zr.get(e);if(!u||p.getAttribute("aria-disabled")==="true")return;let h=e.querySelectorAll(":scope > .nc-ui-fx").length,{page:g}=Fr(h,u.pageSize,(t.pages.get(u.id)??0)+d);t.pages.set(u.id,g),u.onPage?.(g),ns(e,{...u,page:g},t),p.getAttribute("aria-disabled")==="true"&&e.ownerDocument.activeElement===p&&(p===s?i:s).focus(),t.redraw()};return s.addEventListener("click",()=>c(-1,s)),i.addEventListener("click",()=>c(1,i)),e.prepend(a),a}function ns(e,t,n){zr.set(e,t);let a=[...e.querySelectorAll(":scope > .nc-ui-fx")],s=t.pageSize??0,{pages:i,page:r}=Fr(a.length,s,t.page??n.pages.get(t.id)??0);if(s>0&&n.pages.set(t.id,r),i<=1){for(let b of[...e.children])b.classList.contains("nc-fx-pager")&&b.remove();delete e.dataset.ncPaged;for(let b of a)delete b.dataset.ncOffPage;return}e.dataset.ncPaged="";let l=e.ownerDocument.defaultView?.matchMedia?.(Hp).matches===!0,c=e.closest(".nc-module");a.forEach((b,y)=>{let f=Math.floor(y/s)!==r;if(f?b.dataset.ncOffPage="":delete b.dataset.ncOffPage,f&&!l){let m=c instanceof HTMLElement?Fe.get(c):void 0;$p(b,Nr(m,b.dataset.ncId))}});let d=_p(e,n),p=d.querySelector('[data-nc-fx-page="prev"]'),u=d.querySelector('[data-nc-fx-page="next"]');p.setAttribute("aria-disabled",r===0?"true":"false"),u.setAttribute("aria-disabled",r===i-1?"true":"false");let h=d.querySelector("[data-nc-fx-page-count]"),g=`${r+1} / ${i}`;h.textContent!==g&&(h.textContent=g);let v=d.querySelector("[data-nc-fx-page-live]"),w=`Effects page ${r+1} of ${i}`;v.textContent!==w&&(v.textContent=w)}function Yo(e){return e.replace(/["\\]/g,"\\$&")}function Up(e,t=js){Ni();let n=document.createElement("section");n.className="nc nc-module",n.dataset.ncModule=e.id,n.dataset.ncOpen="true",n.dataset.ncPlace="adjacent",n.dataset.ncShade="1",e.lead&&(n.dataset.ncLead=""),e.compact&&(n.dataset.ncCompact="");let a=Lr(va(),t).has(e.id),s=document.createElement("header");s.className="nc-module-hd",s.dataset.ncRow="";let i=document.createElement("h2");i.className="nc-title",i.id=`${e.id}-title`;let r=document.createElement("span");r.className="nc-module-end";let l=document.createElement("button");l.type="button",l.className="nc-hide",l.dataset.ncHide="";let c=document.createElement("span");c.className="nc-index",c.dataset.ncIndex="";let d=Pi({labelledBy:i.id,onChange:f=>(Fe.get(n)??e).onToggle?.(f)});d.el.dataset.ncModuleSwitch="",r.append(d.el,l,c);let p=document.createElement("span");p.className="nc-snap-msg",p.dataset.ncStatus="",s.append(i,p,r);let u=document.createElement("div");u.className="nc-module-body",u.id=`${e.id}-body`;let h=document.createElement("button");h.type="button",h.className="nc-slim";let g=document.createElement("span");g.className="nc-slim-lines",h.append(g);let v=document.createElement("i");v.className="nc-token-probe",v.dataset.ncProbe="",n.append(v,s,u,h),n.setAttribute("aria-labelledby",i.id);let w=f=>{let m=Fe.get(n)??e;n.dataset.ncOpen=f?"false":"true",u.hidden=f,h.hidden=!f,l.textContent=f?"+":"−",l.setAttribute("aria-expanded",f?"false":"true"),l.setAttribute("aria-controls",u.id),l.setAttribute("aria-label",`${f?"Show":"Hide"} ${m.title}`),l.title=f?"Show":"Hide",f?n.dataset.ncSlim="":delete n.dataset.ncSlim};l.addEventListener("click",()=>{let f=n.dataset.ncOpen==="true";Wo(va(),(Fe.get(n)??e).id,f,t),w(f),as(n.parentElement)}),h.addEventListener("click",()=>{Wo(va(),(Fe.get(n)??e).id,!1,t),w(!1),as(n.parentElement)});let b={pages:new Map,redraw:()=>y.redraw()},y={el:n,update(f){Fe.set(n,f),f.compact?n.dataset.ncCompact="":delete n.dataset.ncCompact,i.textContent=f.title,p.textContent=f.status??"",f.status!==void 0?p.setAttribute("aria-live","polite"):p.removeAttribute("aria-live"),g.textContent=f.summary??f.title,d.el.hidden=f.on===void 0,d.set(f.on===!0),f.on===!1?u.dataset.ncDim="true":delete u.dataset.ncDim,h.setAttribute("aria-label",`Show ${f.title}`),Op(u,f,b),w(u.hidden),y.redraw()},redraw(){let f=Fe.get(n);f&&Sp(n,Os(f))}};return Fe.set(n,e),w(a),y.update(e),typeof ResizeObserver<"u"&&new ResizeObserver(()=>y.redraw()).observe(n),Ai(()=>y.redraw(),n.ownerDocument),y}function Vp(e,t,n="adjacent"){Ni(e.ownerDocument),e.classList.add("nc-stack"),e.dataset.ncLayout=n==="stack"?"stack":"adjacent",e.replaceChildren();let a=n==="stack"?"stack":"adjacent";t.forEach((s,i)=>{let r=i%4+1;s.el.dataset.ncShade=String(r),s.el.dataset.ncPlace=a;let l=s.el.querySelector("[data-nc-index]");l&&(l.textContent=String(r).padStart(2,"0")),e.append(s.el),s.redraw()}),as(e)}function as(e){if(!(e instanceof HTMLElement))return;if(e.dataset.ncLayout!=="adjacent"){e.style.removeProperty("--astrid-cols"),delete e.dataset.ncStackLast;return}let t=[...e.children].filter(i=>i instanceof HTMLElement&&i.classList.contains("nc-module")),n=t.some(i=>i.hasAttribute("data-nc-lead")),a=t.map(i=>i.hasAttribute("data-nc-slim")?o("module-slim-column"):n?i.hasAttribute("data-nc-lead")?"minmax(0, var(--astrid-lead-fr, 30fr))":"minmax(0, var(--astrid-rest-fr, 23.333fr))":"minmax(0, 1fr)");e.style.setProperty("--astrid-cols",a.join(" "));let s=t.filter(i=>!i.hasAttribute("data-nc-slim"));n&&t.length===4&&s.length===4?e.dataset.ncStackLast="true":delete e.dataset.ncStackLast}const Gp={tempo:"The song's tempo: the Studio's. It locks once Pass 1 exists.",bars:"How long one lap is: 1 to 32 bars. Every lap you play into becomes a pass. Locked once Pass 1 exists.","count-in":"One bar before bar 1, counted over every tab with the metronome. Off: Pass 1 starts with the clock.",along:"Sit out: only your passes, the click and what you play. Play along: every instrument's own pattern plays under the song.",start:"How a recording begins after Start. Count-in: a bar of clicks, then the pass. Wait: it waits for the first sound, and the pass starts on its beat. Play begins at once.","start-off":"Play starts the loop at once, with the clock. Count-in and Wait apply when Record is on. Your choice is kept.","jam-wait":"Wait for the first sound from any instrument: the loop starts on that beat. With Record on, every lap from it becomes a pass. Space anywhere.",waiting:"Waiting for the first sound. Press again (or Space) to cancel. Nothing is recorded.","pattern-pass":"An instrument's own pattern, recorded once and again when it changes. It doesn't replay while that instrument plays its pattern itself.","mode-play":"Play: the loop plays and you can try things on any instrument. Nothing is recorded.","mode-record":"Record: every lap from the next bar 1 becomes a pass. Pressed in a lap's first beat, that lap. Shift+Space anywhere.","mode-full":"32 passes: delete one to record.",metronome:"A click on every beat while you jam. It's never in Rec, Keep or an export.",volume:"The click's volume. Kept in this browser.",quantize:"Moves notes onto the grid when they replay. Off plays them as you played them. Passes keep what you played.",strength:"How far notes move toward the grid.",jam:"Start the loop. Play: at once, nothing recorded. Record (an empty song always records): Count-in or Wait as set, then every lap is a pass. Space anywhere.",stop:"Stop the Studio. A lap you were in is kept if it has notes. Space anywhere.",undo:"Drop this lap if it has notes, else the last pass. Backspace anywhere.",redo:"Bring back what Undo took. Shift+Backspace anywhere.",mute:"Silence this pass at once.",solo:"Play only the soloed passes, at once. Mute wins over solo.",normalize:"Normalize: this voice pass at the voice level, the same loudness as the others. Off plays it as recorded. Heard from the next beat.","pass-normalize":"On: the voice pass plays at the voice level (−16 dB loudness, peaks under −3 dB, at most +24 dB). Off: as recorded. The audio itself never changes.","pass-normalize-gain":"What Normalize adds to this voice pass (or takes off a loud one), as LUCY measured it.","normalize-voice":"Turns Normalize on for every voice pass, so they all play at the same loudness.","normalize-undo":"Puts every voice pass's Normalize back as it was before.","pass-volume":"This pass's level. Notes play softer as it goes down.",star:"Star the passes you like. Clear unstarred deletes the rest.",repeat:"This pass is shorter than the song. ×N repeats it to fill the song; once plays it once and leaves the rest free.",sections:"Parts of your song (Intro, Verse, Chorus), each with its own bars and passes. Tap one, or press 1–9, to play it next.","section-tile":"Play this section next: it starts when the loop ends. Double-click to rename. Drag it into the song.","add-section":"A new section, copied from the one selected: its bars and the passes in it. Record into it, or uncheck passes.","in-section":"Checked: this pass plays in the section selected. A pass you record plays only in the section it was recorded in.","section-name":"The section's name. Enter keeps it.","delete-section":"Delete this section. Its passes stay, and its steps leave the song.","song-record":"Records which sections you play, lap by lap, from the next bar 1. Stop ends it and makes it the song.","song-play":"Plays the song from start to end, then stops. Click a block to go there next; tap a section to take over.","song-gap":"A deleted section was here. Drop a section on it to fill it, or click it to remove it.","step-dup":"The same section again, right after this one. Drag it elsewhere if you like.","step-own":"Make this block a section of its own, a copy you can change without changing the others.","step-rename":"Rename this section. The name changes everywhere it plays in the song.","section-to-song":"Put this section at the end of the song.","section-rerecord":"Clear this section's passes and keep its places in the song. Record it again from the next Start.","song-step":"A block of the song. Drag it to move it (Option-drag copies). Click it for times, Duplicate, Rename, Remove.","song-undo":"Bring back the song before this take.",ruler:"Drag across bar numbers to repeat just those bars; click one to repeat it. Drag an end to move it, double-click to clear. Jamming, it starts next lap.","loop-off":"Play the whole song again (from the next lap while jamming).",shift:"Move this pass a bar earlier or later. It wraps around at the song's end. What you played stays as it was.","clear-unkept":"Delete every pass without a star.",select:"Tick passes to merge them into one.","select-cancel":"Stop selecting. Nothing is merged.","merge-pick":"Tick to merge this pass.","merge-cant":"Only note passes of the first ticked pass's instrument, heard and in the same sections, can join.",merge:"The ticked passes become one pass that plays exactly as they did. Split brings them back.",split:"Bring back the passes this one was merged from, as they were.",group:"Put the selected passes under one name. Fold the group to save space; they play as before.","group-fold":"Fold this group into one row, or open it to show its passes.","group-name":"Click to rename this group.","group-mute":"Mute the whole group. Each pass keeps its own mute.","group-solo":"Play only soloed passes and groups, at once.","group-volume":"The whole group's level, on top of each pass's own.","group-ungroup":"Ungroup: the group goes; its passes stay where they are, as they were. Undo brings it back.","new-song":"Start a new song at the Studio's tempo. This one stays in Songs.",songs:"Your songs in this browser: open, rename or delete one. Open now: {name}.",delete:"Delete this pass. Undo brings it back.","pass-quantize":"Q: this pass's quantize. Q · Song follows the Setup; Q 1/16 is its own grid (1/8T: eighth-note triplets). Notes move on replay; the pass keeps what you played.","pass-strength":"How far this pass's notes move toward its own grid. Following the song, it uses the Setup's Strength.","knob-pass":"The knobs you moved in this lap. They move again on replay. Muted or deleted, each goes back to where it was.",voice:"Records the next whole loop from LUCY's mic as a voice pass, then Lupa is back in Play. Stopped, it starts the jam. No LUCY yet: it adds one.","voice-busy":"Cancel the voice pass. Nothing from this loop is kept.","you-have-it":"You moved this knob, so this pass lets go of it until the lap ends. Then it takes the knob again."};function Hs(e){return Gp[e]??""}const qr="nc-song-looper",_s=15,Wp=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],Kp=8,Hn=64,ss=32,Dr=-60,Br=24,rt=9,_n=32,os=24,Kt=24,we=64,is=16,Ir=4096,rs=8,Rr=/^[A-Za-z0-9._-]{1,64}$/,ls=24,cs=64,B=960,cn=4,Us=[2,3,4,5,6,7,8,9],pe=32,ze=4e3,Yp=120,Jp=120,Zt=200,Xp=e=>Math.max(Yp,Math.min(Zt,Math.round(Jp/1e3*(e/60)*B))),Un=40,Vn=240,Qp=8,dt=40,ea=["off","1/4","1/8","1/8T","1/16","1/32"],Zp=["1/4","1/8T"],eu={"1/4":B,"1/8":B/2,"1/8T":B/3,"1/16":B/4,"1/32":B/8},ta=[.5,.75,1],Ce=(e,t)=>e.groups?.find(n=>n.passes.includes(t)),dn=(e,t)=>e.mute||Ce(t,e.id)?.mute===!0,na=(e,t)=>e.solo||Ce(t,e.id)?.solo===!0,Gn=(e,t)=>e.volume*(Ce(t,e.id)?.volume??1),lt=(e,t)=>e.some(n=>na(n,t)&&!dn(n,t)),Et=e=>e.gap!==void 0,jr=128,Vs=e=>e.pattern===!0,Ye=e=>e.events.length>0&&e.events.every(t=>t.kind==="take");function Or(e){if(!e.normalize)return null;const t=e.events.find(n=>n.kind==="take");return t&&t.kind==="take"&&typeof t.normDb=="number"?t.normDb:null}const Wn=e=>!!e.knobs?.length,xe=e=>`${e.inst}|${e.param}`,Hr=32,Ge=e=>Math.max(Hr,Math.floor(e/cn)),U=e=>e.bars*e.beatsPerBar*B,Gs=e=>e.beatsPerBar*B;function ae(e){return e.sections?.length?e.sections.find(t=>t.id===e.section)??e.sections[0]??null:null}function Ht(e,t,n){if(!e.sections?.length)return!0;const a=n?e.sections.find(s=>s.id===n):ae(e);return!a||a.on.includes(t)}function $t(e,t){return e.from===1&&e.to===t?null:{from:e.from,to:e.to}}const Je=e=>e.to-e.from+1;function tu(e){let t=0;for(const n of e.arrangement??[]){const a=e.sections?.find(s=>s.id===n.section);a&&(t+=Je(a)*n.times)}return t}function _r(e,t,n=cn){const a=Math.round(e*n*60/t);return`${Math.floor(a/60)}:${String(a%60).padStart(2,"0")}`}function ds(e){const t=e.loop;if(!t)return{start:0,length:U(e)};const n=Gs(e);return{start:(t.from-1)*n,length:(t.to-t.from+1)*n}}function Mt(e,t){const n=U(t);if(!e.repeat||e.endTick>=n)return[0];const a=[];for(let s=0;s<n;s+=e.endTick)a.push(s);return a}function Tt(e,t){if(!e.shift)return 0;const n=U(t),a=e.repeat&&e.endTick<n?e.endTick:n,s=e.shift*Gs(t)%a;return s<0?s+a:s}function nu(e,t){const n=U(t),a=e.repeat&&e.endTick<n?e.endTick:n;return Math.max(0,Math.round(a/Gs(t))-1)}function au(e){const t=Math.round(e.bars*e.beatsPerBar*60/e.bpm);return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`}function Ur(e=new Date,t=Math.random){return`sl-${e.toISOString().replace(/[-:T]/g,"").slice(0,12)}-${Math.floor(t()*65535).toString(16).padStart(4,"0")}`}const Ws=dt*2;function Vr(e,t=new Date,n=Math.random){const a=Math.min(Vn,Math.max(Un,Math.round(Number.isFinite(e)?e:80))),s=t.toISOString();return{format:qr,version:_s,id:Ur(t,n),name:`Jam ${t.toLocaleDateString("en-US",{day:"numeric",month:"short"})} ${t.toTimeString().slice(0,5)}`,createdAt:s,updatedAt:s,song:{bpm:a,beatsPerBar:cn,bars:Math.min(Qp,Ge(a)),countInBars:1,ppq:B},passes:[],comps:[]}}const fe=e=>typeof e=="object"&&e!==null&&!Array.isArray(e),ne=e=>Number.isInteger(e),J=(e,t=128)=>typeof e=="string"&&e.length>0&&e.length<=t,bn=e=>typeof e=="string"&&!Number.isNaN(Date.parse(e)),re=(e,t)=>{for(const n of Object.keys(e))if(!t.includes(n))return n;return null};function Jo(e,t){if(e===void 0)return null;if(!fe(e))return"quantize must be an object";const n=re(e,["grid","strength"]);return n?`quantize has an unknown field (${n})`:!ea.includes(e.grid)||t<5&&Zp.includes(e.grid)?t<5?"quantize grid is not off, 1/8, 1/16 or 1/32":"quantize grid is not off, 1/4, 1/8, 1/8T, 1/16 or 1/32":ta.includes(e.strength)?null:"quantize strength is not 50, 75 or 100%"}let xa=0;function Gr(e){if(!fe(e)||e.format!==qr)return"it isn't a Lupa song";if(!Wp.includes(e.version))return`it's from another format (version ${String(e.version)})`;const t=re(e,["format","version","id","name","createdAt","updatedAt","song","passes","comps"]);if(t)return`it has an unknown field (${t})`;if(!J(e.id))return"its id is missing";if(!J(e.name,Ws))return"its name is missing";if(!bn(e.createdAt)||!bn(e.updatedAt))return"its dates are wrong";const n=e.song;if(!fe(n))return"its song is missing";const a=re(n,["bpm","beatsPerBar","bars","countInBars","ppq","quantize","loop","start","sections","section","arrangement","groups"]);if(a)return`its song has an unknown field (${a})`;const s=ou(n,e.version);if(s)return s;const i=su(n,e.version);if(i)return i;if(n.start!==void 0){if(e.version<7)return"its song has an unknown field (start)";if(n.start!=="wait")return"its start is not Count-in or Wait"}if(!ne(n.bpm)||n.bpm<Un||n.bpm>Vn)return`its tempo is not ${Un}–${Vn}`;if(e.version<14?n.beatsPerBar!==cn:!Us.includes(n.beatsPerBar))return e.version<14?"it isn't in 4/4":"its time signature is not 2/4 to 9/4";if(!ne(n.bars)||n.bars<1||n.bars>Ge(n.bpm))return`its bars are not 1–${Ge(n.bpm)}`;if(n.countInBars!==0&&n.countInBars!==1)return"its count-in is not 0 or 1 bar";if(n.ppq!==B)return`its ticks are not ${B} a beat`;const r=Jo(n.quantize,e.version);if(r)return`its song's ${r}`;if(n.loop!==void 0){if(e.version<3)return"its song has an unknown field (loop)";const p=n.loop;if(!fe(p)||re(p,["from","to"])||!ne(p.from)||!ne(p.to)||p.from<1||p.to<p.from||p.to>n.bars)return`its loop is not bars 1–${n.bars}`}const l=U(n);if(!Array.isArray(e.passes))return"its passes are missing";if(e.passes.length>pe)return`it has more than ${pe} passes`;if(!Array.isArray(e.comps)||e.comps.length)return"its comps are not empty (comps come in v1.1)";const c=new Set,d=new Set;for(let p=0;p<e.passes.length;p++){const u=e.passes[p],h=`Pass ${p+1}`;if(!fe(u))return`${h} is not an object`;const g=re(u,["id","n","name","recordedAt","endTick","kept","mute","solo","volume","instruments","events","quantize","repeat","shift","knobs","pattern","form","via","normalize","merged"]);if(g)return`${h} has an unknown field (${g})`;if(u.merged!==void 0){if(e.version<13)return`${h} has an unknown field (merged)`;const y=u.merged;if(!fe(y)||re(y,["at","from","sig"])||!bn(y.at)||!J(y.sig,32))return`${h}'s merge is wrong`;if(!Array.isArray(y.from)||y.from.length<2||y.from.length>pe)return`${h} is merged from fewer than 2 passes`;if(xa>=Kp)return`${h} is merged too many times over`;xa++;const f=Gr({...e,passes:y.from});if(xa--,f)return`${h}'s sources: ${f}`}if(u.normalize!==void 0){if(e.version<9)return`${h} has an unknown field (normalize)`;if(typeof u.normalize!="boolean")return`${h}'s normalize is not true or false`}if(u.pattern!==void 0){if(e.version<7)return`${h} has an unknown field (pattern)`;if(u.pattern!==!0)return`${h}'s pattern is not true`;if(u.knobs!==void 0)return`${h} is a pattern and moves knobs`}if(u.form!==void 0){if(e.version<10)return`${h} has an unknown field (form)`;if(u.pattern!==!0)return`${h} has a form but is not a pattern`;if(!J(u.form,Hn))return`${h}'s form is not 1–${Hn} characters`}if(u.via!==void 0){if(e.version<12)return`${h} has an unknown field (via)`;if(u.pattern!==!0)return`${h} names a source but is not a pattern`;if(!J(u.via,ss))return`${h}'s source is not 1–${ss} characters`}const v=new Map;if(u.knobs!==void 0){if(e.version<6)return`${h} has an unknown field (knobs)`;if(!Array.isArray(u.knobs)||!u.knobs.length||u.knobs.length>rs)return`${h}'s knobs are not 1–${rs}`;for(const y of u.knobs){if(!fe(y)||re(y,["inst","param","label","base"]))return`${h} has a knob that is wrong`;if(!J(y.inst,64)||!(Array.isArray(u.instruments)&&u.instruments.includes(y.inst)))return`${h} has a knob from an instrument not listed`;if(typeof y.param!="string"||!Rr.test(y.param))return`${h} has a knob with a bad id`;if(!J(y.label,ls))return`${h}'s knob ${y.param} has no name`;if(typeof y.base!="number"||!(y.base>=0&&y.base<=1))return`${h}'s knob ${y.param} does not start at 0–1`;const f=`${y.inst}|${y.param}`;if(v.has(f))return`${h} has knob ${y.param} twice`;v.set(f,y)}if(u.quantize!==void 0)return`${h} moves knobs and has a quantize`}if(u.repeat!==void 0&&(e.version<3||typeof u.repeat!="boolean"))return`${h}'s repeat is not true or false`;if(u.shift!==void 0&&(e.version<4||!ne(u.shift)||u.shift===0||Math.abs(u.shift)>cs))return`${h}'s shift is not a whole number of bars`;if(!J(u.id)||c.has(u.id))return`${h} has no id of its own`;if(c.add(u.id),!ne(u.n)||u.n<1||d.has(u.n))return`${h} has no number of its own`;if(d.add(u.n),!J(u.name,dt))return`${h}'s name is not 1–${dt} characters`;if(!bn(u.recordedAt))return`${h}'s date is wrong`;if(!ne(u.endTick)||u.endTick<=0||u.endTick>l)return`${h}'s end is not in the song`;for(const y of["kept","mute","solo"])if(typeof u[y]!="boolean")return`${h}'s ${y} is not true or false`;if(typeof u.volume!="number"||!(u.volume>=0&&u.volume<=1))return`${h}'s volume is not 0–1`;if(!Array.isArray(u.instruments)||!u.instruments.every(y=>J(y,64)))return`${h}'s instruments are wrong`;const w=Jo(u.quantize,e.version);if(w)return`${h}'s ${w}`;if(!Array.isArray(u.events))return`${h}'s events are missing`;if(u.events.length>ze)return`${h} has more than ${ze} events`;let b=Number.NEGATIVE_INFINITY;for(let y=0;y<u.events.length;y++){const f=u.events[y],m=`event ${y+1} in ${h}`;if(!fe(f))return`${m} is not an object`;if(!J(f.inst,64)||!u.instruments.includes(f.inst))return`${m} is from an instrument not listed`;if(!ne(f.at)||f.at<-Zt||f.at>=u.endTick)return`${m} is outside the pass`;if(f.at<b)return`${m} is out of order`;if(b=f.at,f.kind==="take"){if(e.version===1)return`${m} is of an unknown kind`;const S=re(f,["kind","inst","take","at","len","peaks","normDb"]);if(S)return`${m} has an unknown field (${S})`;if(f.normDb!==void 0&&(e.version<9||typeof f.normDb!="number"||!(f.normDb>=Dr&&f.normDb<=Br)))return`${m} has a bad normalize gain`;if(!J(f.take)||f.take.length>128)return`${m} has no take`;if(!ne(f.len)||f.len<1||f.at+f.len>l)return`${m} has a length outside the song`;if(f.peaks!==void 0&&!(Array.isArray(f.peaks)&&f.peaks.length<=jr&&f.peaks.every(x=>typeof x=="number"&&x>=0&&x<=1)))return`${m} has bad peaks`;continue}if(f.kind==="param"){if(e.version<6||!v.size)return`${m} is of an unknown kind`;const S=re(f,["kind","inst","param","at","value"]);if(S)return`${m} has an unknown field (${S})`;if(typeof f.param!="string"||!v.has(`${f.inst}|${f.param}`))return`${m} moves a knob the pass doesn't list`;if(typeof f.value!="number"||!(f.value>=0&&f.value<=1))return`${m} has a value outside 0–1`;continue}if(v.size)return`${m} is not a knob move in a knob pass`;if(u.pattern===!0&&f.kind!==void 0&&f.kind!=="note")return`${m} is not a note in a pattern pass`;if(f.kind==="slot"){const S=re(f,["kind","inst","slot","at"]);if(S)return`${m} has an unknown field (${S})`;if(!ne(f.slot)||f.slot<1||f.slot>16)return`${m} has slot ${String(f.slot)}`;continue}const E=re(f,["kind","inst","note","vel","at","len","slice","name"]);if(E)return`${m} has an unknown field (${E})`;if(f.kind!==void 0&&f.kind!=="note")return`${m} is of an unknown kind`;if(!ne(f.note)||f.note<0||f.note>127)return`${m} has note ${String(f.note)}`;if(typeof f.vel!="number"||!(f.vel>0&&f.vel<=1))return`${m} has velocity ${String(f.vel)}`;if(!ne(f.len)||f.len<1||f.len>l)return`${m} has a length outside the song`;if(f.slice!==void 0&&!(ne(f.slice)&&f.slice>=0&&f.slice<=255))return`${m} has slice ${String(f.slice)}`;if(f.name!==void 0&&!(typeof f.name=="string"&&f.name.length>0&&f.name.length<=dt))return`${m} has a bad sound name`}}return null}function su(e,t){if(e.groups===void 0)return null;if(t<15)return"its song has an unknown field (groups)";const n=e.groups;if(!Array.isArray(n)||n.length>_n)return`its groups are not 0–${_n}`;const a=new Set,s=new Set;for(const i of n){if(!fe(i)||re(i,["id","name","passes","open","mute","solo","volume"]))return"a group is wrong";if(!J(i.id,64)||a.has(i.id))return"a group has no id of its own";if(a.add(i.id),!J(i.name,os))return`a group's name is not 1–${os} characters`;if(!Array.isArray(i.passes)||i.passes.length>256||!i.passes.every(r=>J(r,64)))return`group ${i.name}'s passes are wrong`;for(const r of i.passes){if(s.has(r))return"a pass is in two groups";s.add(r)}if(typeof i.open!="boolean"||typeof i.mute!="boolean"||typeof i.solo!="boolean")return`group ${i.name} is wrong`;if(typeof i.volume!="number"||!(i.volume>=0&&i.volume<=1))return`group ${i.name}'s level is wrong`}return null}function ou(e,t){if(!(e.sections!==void 0||e.section!==void 0||e.arrangement!==void 0))return null;if(t<8)return"its song has an unknown field (sections)";const a=e.sections;if(!Array.isArray(a)||!a.length||a.length>rt)return`its sections are not 1–${rt}`;const s=e.bars,i=new Set;for(const r of a){if(!fe(r)||re(r,["id","name","from","to","on"]))return"a section is wrong";if(!J(r.id,64)||i.has(r.id))return"a section has no id of its own";if(i.add(r.id),!J(r.name,Kt))return`a section's name is not 1–${Kt} characters`;if(!ne(r.from)||!ne(r.to)||r.from<1||r.to<r.from||r.to>s)return`section ${r.name} is not inside bars 1–${s}`;if(!Array.isArray(r.on)||r.on.length>256||!r.on.every(l=>J(l)))return`section ${r.name}'s passes are wrong`}if(!J(e.section,64)||!i.has(e.section))return"the section playing is not one of its sections";if(e.arrangement!==void 0){const r=e.arrangement;if(!Array.isArray(r)||r.length>we)return`its song order is not 0–${we} steps`;for(const l of r){if(fe(l)&&l.gap!==void 0){const c=l.gap;if(t<11||re(l,["section","times","gap"])||l.section!==""||l.times!==1||!fe(c)||re(c,["name","bars"])||!J(c.name,Kt)||!ne(c.bars)||c.bars<1||c.bars>Ir)return"a gap in its song order is wrong";continue}if(!fe(l)||re(l,["section","times"])||!J(l.section,64)||!i.has(l.section)||!ne(l.times)||l.times<1||l.times>is)return"a step of its song order is wrong"}}return null}function Ks(e){const t=Gr(e);if(t)return{error:`This Lupa song can't be opened: ${t}.`};const n=structuredClone(e),a=ae(n.song);if(a){const s=$t(a,n.song.bars);s?n.song.loop=s:delete n.song.loop}return n.version=_s,{session:n}}const Xo=.5,iu=64,et="draft:",ru=12;function ps(e,t){const n=t&&t.grid!=="off"?eu[t.grid]:void 0;if(!t||!n)return e;const a=Math.round(e/n)*n;return Math.round(e+(a-e)*t.strength)}function ot(e,t,n){return dn(e,n)?!1:t?na(e,n):!0}const Qo=e=>e.kind==="slot",$a=e=>e.kind==="take",ka=e=>e.kind==="param",lu=.25,cu=4,du=.05;class yn{constructor(t,n){this.rec=t,this.sink=n}sentTo=Number.NEGATIVE_INFINITY;serial=0;sounding=new Map;waiting=[];rung=[];takesSent=new Map;announceLaps=!0;live=null;knobs=new Map;hands=new Map;resend=new Map;stats={sent:0,dropped:0,rewinds:0,slots:0,takes:0,laps:0,released:0,params:0,live:0,byInst:{}};get song(){return this.rec.song}start(){this.sentTo=Number.NEGATIVE_INFINITY,this.rung=[],this.sounding.clear(),this.waiting=[],this.takesSent.clear(),this.forgetKnobs(),this.sink.restart()}forgetKnobs(){this.knobs.clear(),this.hands.clear(),this.resend.clear()}rebase(t){for(const[n,a]of this.takesSent)a<=t+1e-9&&this.takesSent.delete(n);this.hands.clear();for(const n of this.knobs.values())n.fresh=!1;this.rung=this.rung.filter(n=>!n.pass.startsWith(et))}static LEAD_BEATS=Zt/B;stop(){this.sentTo=Number.NEGATIVE_INFINITY,this.rung=[],this.sounding.clear(),this.waiting=[],this.takesSent.clear(),this.forgetKnobs(),this.sink.off()}switched(t){const n=new Set(this.rec.passes.filter(s=>Ht(this.song,s.id)).map(s=>s.id));if([...this.takesSent.entries()].some(([s,i])=>i>t&&!n.has(s.split("|")[0]??""))){this.rewind(t);return}for(const s of this.knobs.values())s.fresh=!1;this.silence(t)}rewind(t){if(this.sentTo===Number.NEGATIVE_INFINITY)return;for(const a of this.knobs.values())a.fresh=!1;this.silence(t);const n=[...this.takesSent.values()].some(a=>a>t);if(!(t>=this.sentTo&&!n)){this.stats.rewinds++,this.sink.off(t),this.sentTo=Math.min(this.sentTo,t),this.waiting=this.waiting.filter(a=>a.beat<t);for(const[a,s]of this.takesSent)s>t&&this.takesSent.delete(a);for(const[a,s]of this.sounding)this.sounding.set(a,s.filter(i=>i.start<t))}}pump(t,n,a,s){const i=this.rec,r=[];if(this.waiting.length){const T=[];for(const N of this.waiting){if(i.isHeld(N.ev)){T.push(N);continue}if(N.beat>=t)r.push(N);else{const z=Math.min(N.ev.len,this.rec.lapTicks)/B-(t-N.beat);z>.05&&r.push({...N,beat:t,lenBeats:z})}}this.waiting=T}const l=Math.max(this.sentTo,t);if(!(n>l)&&!r.length&&!this.lateTakes(t))return 0;const c=a?.lapTicks??i.lapTicks,d=c/B,p=a?.lapStart??i.lapStart,u=p+c,h=a?.b0??i.b0,g=(T,N)=>h+T*d+(N-p)/B,v=T=>T>=p-Zt&&T<u,w=s?.lapsBefore,b=a!==void 0&&l<=h+1e-9,y=(T,N,z)=>{if(w!==void 0&&h+T*d>=w-1e-9)return!1;const j=b&&T===0&&N<p?s?.leadFrom??t:l;return z>=j&&z<n},f=Math.max(0,Math.floor((l-h)/d)-1),m=Math.floor((n-h)/d)+1,E=[],S=(T,N,z)=>{const j=z+T.at;if(!v(j))return;const O=g(N,j);y(N,j,O)&&E.push({inst:T.inst,beat:O,slot:T.slot})},x=[],k=(T,N,z,j,O=Number.NEGATIVE_INFINITY,oe=Number.POSITIVE_INFINITY)=>{const V=j,te=V+N.at,le=Math.min(te+N.len,V+T.endTick,oe),ce=Math.max(te,p,O),Q=Math.min(le,u);if(Q<=ce)return;const Y=g(z,ce),ft=g(z,Q),It=`${T.id}|${z}|${V}`;if(this.takesSent.has(It)||ft<=t||Y>=n)return;const gt=Math.max(Y,t);if(ft-gt<du)return;const bt=(ce-te)/B+(gt-Y),Rt={type:"take",id:`t${++this.serial}`,beat:gt,take:N.take,lengthBeats:bt+(ft-gt),gain:Math.max(0,Math.min(1,Gn(T,this.song)))};bt>1e-9&&(Rt.offsetBeats=bt),T.normalize&&(Rt.normalize=!0),this.takesSent.set(It,ft),x.push({inst:N.inst,ev:Rt})},M=T=>Ht(this.song,T.id,a?.section),C=i.passes.filter(M),P=lt(C,this.song),R=(T,N,z,j,O,oe,V,te=!1)=>{if(!v(O))return;const le=g(oe,O);if(y(oe,O,le)){if(te&&this.live?.(N,le)){this.stats.live++;return}i.isHeld(j)?this.waiting.push({inst:N,age:z,beat:le,ev:j,velocity:V,pass:T}):r.push({inst:N,age:z,beat:le,ev:j,velocity:V,pass:T})}};for(const T of C){if(!ot(T,P,this.song))continue;const N=Gn(T,this.song),z=a?void 0:i.lapOf(T),j=z===void 0?0:z+1,O=T.quantize??this.song.quantize,oe=Mt(T,this.song),V=Tt(T,this.song),te=oe.length>1?T.endTick:U(this.song),le=ce=>{const Q=ce+V;return V&&Q>=te?Q-te:Q};for(let ce=Math.max(j,f);ce<=m;ce++)for(const Q of oe)for(const Y of T.events)if(!(Y.at>=T.endTick)){if(Qo(Y)){S(Y,ce,Q+le(Y.at)-Y.at);continue}if(!ka(Y)){if($a(Y)){V?(k(T,Y,ce,Q+V,Q,Q+te),k(T,Y,ce,Q+V-te,Q,Q+te)):k(T,Y,ce,Q);continue}R(T.id,Y.inst,T.n,Y,Q+le(ps(Y.at,O)),ce,Y.vel*N,T.pattern===!0)}}}if(!P)for(const T of i.drafting())for(let N=Math.max(a?0:T.lap+1,f);N<=m;N++)for(const z of T.events){if(Qo(z)){S(z,N,0);continue}$a(z)||ka(z)||R(`${et}${T.lap}`,z.inst,Number.POSITIVE_INFINITY,z,ps(z.at,this.song.quantize),N,z.vel)}if(this.announceLaps){const T=[];for(let N=Math.max(0,Math.ceil((l-h)/d));h+N*d<n;N++)T.push({type:"lap",id:`l${++this.serial}`,beat:h+N*d,lengthBeats:d});T.length&&(this.sink.laps(T),this.stats.laps+=T.length)}if(this.pumpKnobs(t,l,n,{b0:h,L:d,cs:p,ce:u,beatAt:g,inCycle:v,lapLo:f,lapHi:m,loopChange:!!a}),this.sentTo=Math.max(this.sentTo,n),x.length){const T=new Map;for(const N of x)T.set(N.inst,[...T.get(N.inst)??[],N.ev]);for(const[N,z]of T)this.sink.controls(N,z);this.stats.takes+=x.length}if(E.length){E.sort((N,z)=>N.beat-z.beat);const T=new Map;for(const N of E){const z=T.get(N.inst)??[];z.push({type:"slot",id:`s${++this.serial}`,beat:N.beat,slot:N.slot}),T.set(N.inst,z)}for(const[N,z]of T)this.sink.controls(N,z);this.stats.slots+=E.length}if(!r.length)return 0;r.sort((T,N)=>T.beat-N.beat||N.age-T.age);const L=new Map;for(const T of r){const N=T.lenBeats??Math.max(1,Math.min(T.ev.len,c))/B;if(!this.voice(T.inst,T.beat,T.beat+N,T.age)){this.stats.dropped++;continue}const z={note:T.ev.note,velocity:Math.max(.01,Math.min(1,T.velocity)),startBeat:T.beat,lengthBeats:N,spanBeats:N,gate:1,role:"chord",offsetSec:0,hit:++this.serial,root:T.ev.note};T.ev.slice!==void 0&&(z.slice=T.ev.slice),this.rung.push({inst:T.inst,pass:T.pass,note:z});const j=L.get(T.inst)??[];j.push(z),L.set(T.inst,j)}let F=0;for(const[T,N]of L)this.sink.send(T,N),F+=N.length,this.stats.byInst[T]=(this.stats.byInst[T]??0)+N.length;return this.stats.sent+=F,F}knobSources(t){const n=this.rec,a=n.passes.filter(r=>Ht(this.song,r.id)),s=lt(a,this.song),i=[];for(const r of a){if(!Wn(r)||!ot(r,s,this.song))continue;const l=t?void 0:n.lapOf(r);i.push({id:r.id,age:r.n,first:l===void 0?0:l+1,endTick:r.endTick,...r.repeat?{repeat:!0}:{},...r.shift?{shift:r.shift}:{},knobs:r.knobs??[],events:r.events.filter(ka)})}if(!s)for(const r of n.knobDrafting())i.push({id:`${et}${r.lap}`,age:1e9+r.lap,first:t?0:r.lap+1,endTick:U(this.song),knobs:r.knobs,events:r.events});return i}driver(t,n,a){let s=null;for(const i of t)i.first<=a&&i.knobs.some(r=>xe(r)===n)&&(!s||i.age>s.age)&&(s=i);return s}curve(t,n){const a=t.knobs.find(l=>xe(l)===n),s=lu*this.song.bpm*B/60,i=[];let r=null;for(const l of t.events){if(xe(l)!==n||l.at>=t.endTick)continue;const c=r===null?Number.POSITIVE_INFINITY:l.at-r;i.push({at:l.at,value:l.value,...c>0&&c<=s?{glide:Math.min(cu,c/B)}:{}}),r=l.at}return{base:a?.base??i[0]?.value??0,points:i}}valueAt(t,n,a){const s=Tt(t,this.song),i=Mt(t,this.song).length>1,r=i?t.endTick:U(this.song);let l=i?a-Math.floor(a/r)*r:a;l-=s,l<0&&(l+=r);let c=n.base;for(const d of n.points){if(d.at>l)break;c=d.value}return c}knobMarks(t,n){const a=Mt(t,this.song),s=Tt(t,this.song),i=a.length>1?t.endTick:U(this.song),r=c=>{const d=c+s;return s&&d>=i?d-i:d},l=[];for(const c of a){l.push({t:c+r(0),value:n.base});for(const d of n.points)l.push({t:c+r(d.at),value:d.value,...d.glide?{glide:d.glide}:{}})}return l}pumpKnobs(t,n,a,s){for(const[c,d]of this.hands)d.until<=t&&this.hands.delete(c);const i=this.knobSources(s.loopChange),r=new Map;for(const c of this.knobs.values())r.set(xe(c),c);for(const c of i)for(const d of c.knobs)r.set(xe(d),d);if(!r.size)return;const l=new Map;for(const[c,d]of r){const p=this.resend.get(c);this.resend.delete(c);const u=p!==void 0?Math.min(n,Math.max(p,t)):n;if(!(a>u))continue;const h=this.hands.get(c),g=f=>!!h&&f>=h.from-1e-9&&f<h.until-1e-9;let v=this.knobs.get(c);const w=[],b=Math.max(0,Math.min(s.lapLo,Math.floor((u-s.b0)/s.L)-1));for(let f=b;f<=s.lapHi;f++){const m=s.beatAt(f,s.cs);if(s.beatAt(f,s.ce)<=u||m>=a)continue;const S=this.driver(i,c,f),x=Math.max(u,m);if(!S){v?.driver&&(g(x)||w.push({beat:x,value:v.base}),v.driver=null);continue}const k=this.curve(S,c);if(v||(v={inst:d.inst,param:d.param,driver:null,base:k.base,fresh:!1},this.knobs.set(c,v)),v.driver!==S.id||!v.fresh){const M=s.cs+(x-m)*B;g(x)||w.push({beat:x,value:this.valueAt(S,k,M)}),v.driver=S.id,v.base=k.base,v.fresh=!0}m>=u&&m<a&&!g(m)&&w.push({beat:m,value:this.valueAt(S,k,s.cs)});for(const M of this.knobMarks(S,k)){if(!s.inCycle(M.t)||M.t<s.cs)continue;const C=s.beatAt(f,M.t);C<u||C>=a||g(C)||w.push({beat:C,value:M.value,...M.glide?{glide:M.glide}:{}})}}if(!w.length)continue;w.sort((f,m)=>f.beat-m.beat);const y=l.get(d.inst)??[];for(let f=0;f<w.length;f++){const m=w[f],E=w[f+1];E&&Math.abs(E.beat-m.beat)<1e-9||y.push({type:"param",id:`k${++this.serial}`,beat:m.beat,param:d.param,value:m.value,...m.glide?{glide:m.glide}:{}})}l.set(d.inst,y)}for(const[c,d]of l)d.length&&(d.sort((p,u)=>p.beat-u.beat),this.sink.controls(c,d),this.stats.params+=d.length)}hand(t,n,a){if(this.sentTo===Number.NEGATIVE_INFINITY)return null;const s=xe({inst:t,param:n}),i=this.rec,{lap:r}=i.place(a),l=i.beatOf(r+1,0),c=this.hands.get(s);if(c&&Math.abs(c.until-l)<1e-9)return this.sentTo>l&&this.resend.set(s,l),c;const d=this.driver(this.knobSources(!1),s,r);if(!d)return null;const p={inst:t,param:n,driver:d.id,from:a,until:l};return this.hands.set(s,p),this.sentTo>l&&this.resend.set(s,l),p}handsAt(t){const n=[];for(const a of this.hands.values()){if(t<a.from-1e-9||t>=a.until)continue;let s=a.driver;if(s.startsWith(et)){const i=Number(s.slice(et.length));s=this.rec.passes.find(r=>Wn(r)&&this.rec.lapOf(r)===i)?.id??null}n.push({...a,pass:s})}return n}silence(t){if(this.rung=this.rung.filter(c=>c.note.startBeat>=t-iu),!this.rung.length||!this.sink.release)return;const n=this.rec.passes.filter(c=>Ht(this.song,c.id)),a=lt(n,this.song),s=new Map(n.map(c=>[c.id,c])),i=new Set(this.rec.drafting().map(c=>c.lap)),r=c=>{if(c.startsWith(et)){const p=Number(c.slice(et.length));if(i.has(p))return!a;const u=n.find(h=>this.rec.lapOf(h)===p);return!!u&&ot(u,a,this.song)}const d=s.get(c);return!!d&&ot(d,a,this.song)},l=new Map;this.rung=this.rung.filter(c=>c.note.startBeat>=t||r(c.pass)?!0:(l.set(c.inst,[...l.get(c.inst)??[],c.note]),!1));for(const[c,d]of l)this.sink.release(c,d);l.size&&(this.stats.released+=[...l.values()].reduce((c,d)=>c+d.length,0))}lateTakes(t){const n=this.rec,a=Math.floor((t-n.b0)/n.lapBeats),s=lt(n.passes,this.song);return n.passes.some(i=>{if(!ot(i,s,this.song)||!i.events.some($a))return!1;const r=n.lapOf(i);return r===void 0||a>r})}voice(t,n,a,s){const i=(this.sounding.get(t)??[]).filter(r=>r.end>n);if(i.length>=ru){let r=0;for(let l=1;l<i.length;l++)i[l].age<i[r].age&&(r=l);if(s<=i[r].age)return this.sounding.set(t,i),!1;i.splice(r,1)}return i.push({start:n,end:a,age:s}),this.sounding.set(t,i),!0}}function aa(e){return!e.knobs&&!Vs(e)&&!e.via&&!Ye(e)&&e.events.every(t=>t.kind===void 0||t.kind==="note"||t.kind==="slot")}function Zo(e,t){return(e.sections??[]).filter(n=>n.on.includes(t)).map(n=>n.id).sort().join("|")}function us(e,t,n,a){if(e.knobs)return"knobs";if(Ye(e))return"voice";if(!aa(e))return"pattern";const s=lt(n,a);return ot(e,s,a)?new Set(e.instruments).size!==1?"instrument":!t||t===e?null:t.instruments[0]!==e.instruments[0]?"instrument":Zo(a,t.id)!==Zo(a,e.id)?"sections":Ce(a,t.id)?.id!==Ce(a,e.id)?.id?"group":null:"muted"}function pu(e,t){switch(e){case"instrument":return t;case"muted":return"muted";case"knobs":return"knobs";case"voice":return"voice";case"pattern":return"pattern";case"sections":return"other sections";case"group":return"another group"}}function Le(e){const t=e.map(String);return t.length<2?t.join(""):`${t.slice(0,-1).join(", ")} and ${t.at(-1)}`}function Wr(e,t,n=e.volume){const a=e.quantize??t.quantize,s=Mt(e,t),i=Tt(e,t),r=s.length>1?e.endTick:U(t),l=p=>{const u=p+i;return i&&u>=r?u-r:u},c=[],d=s.length>1||i?U(t):e.endTick;for(const p of s)for(const u of e.events){if(u.at>=e.endTick)continue;if(u.kind==="slot"){c.push({...u,at:p+l(u.at)});continue}const h=u;c.push({...h,at:p+l(ps(h.at,a)),vel:Math.max(.01,Math.min(1,h.vel*n))})}return{events:c,end:d}}function Kr(e){const t=JSON.stringify([e.events,e.volume,e.quantize??null,e.shift??0,e.repeat??!1]);let n=2166136261;for(let a=0;a<t.length;a++)n=Math.imul(n^t.charCodeAt(a),16777619);return(n>>>0).toString(36)}function uu(e,t,n,a){if(e.length<2)throw new Error("Tick two or more passes.");const s=U(t),i=e.map(h=>Wr(h,t)),r=i.flatMap((h,g)=>h.events.map((v,w)=>({e:v,i:g,k:w}))).filter(h=>h.e.at<s).sort((h,g)=>h.e.at-g.e.at||h.i-g.i||h.k-g.k).map(h=>h.e);if(r.length>ze)throw new Error(`Together they have ${r.length} notes, more than one pass holds (${ze}).`);const l=r.reduce((h,g)=>Math.max(h,g.at),Number.NEGATIVE_INFINITY),c=Math.min(s,Math.max(...i.map(h=>h.end),l+1)),d=e[0],p=a.toISOString(),u={id:`p${n}-${a.getTime().toString(36)}`,n,name:`Pass ${n}`,recordedAt:p,endTick:c,kept:e.some(h=>h.kept),mute:!1,solo:e.some(h=>h.solo),volume:1,instruments:[d.instruments[0]],events:r,quantize:{grid:"off",strength:1},merged:{at:p,from:e.map(h=>structuredClone(h)),sig:""}};return u.merged.sig=Kr(u),u}const hu=e=>!!e.merged&&Kr(e)!==e.merged.sig,Ft=e=>`${e.note}|${e.at}|${e.slice??""}`,Ys=30,Ea=e=>(e?.events??[]).filter(t=>t.kind!=="slot"&&t.kind!=="take"&&t.kind!=="param"),Ct=new WeakMap,ei=new WeakMap;function ti(e){const t=Ct.get(e);if(!t?.size)return;const n=[...t].sort();if(n.length===1&&n[0].length<=Hn)return n[0];const a=n.join("+");let s=2166136261;for(let i=0;i<a.length;i++)s^=a.charCodeAt(i),s=Math.imul(s,16777619);return`m${(s>>>0).toString(36)}`}function mu(e,t){const n=Ct.get(e);if(n!==null){if(typeof t!="string"||!t.length||t.length>Hn){Ct.set(e,null);return}n?n.add(t):Ct.set(e,new Set([t]))}}function wn(e,t,n){if(e.length!==t.length)return!1;const a=new Map;for(const s of t)a.set(Ft(s),s);if(a.size!==t.length)return!1;for(const s of e){const i=a.get(Ft(s));if(!i||Math.abs(i.vel-s.vel)>.02||Math.abs(i.len-s.len)>Ys&&!n?.(s))return!1}return!0}function fu(e,t){if(!e.length||e.length>=t.length)return!1;const n=new Map;for(const a of t)n.set(Ft(a),a);for(const a of e){const s=n.get(Ft(a));if(!s||Math.abs(s.vel-a.vel)>.02||a.len>s.len+Ys)return!1}return!0}function gu(e,t,n){const a=new Map;for(const s of t)a.set(Ft(s),s);for(const s of e){const i=a.get(Ft(s));if(!i||Math.abs(i.vel-s.vel)>.02||Math.abs(i.len-s.len)>Ys&&!n?.(s))return!1}return!0}class bu{song;b0;passes;drafts=new Map;held=new Map;knobDrafts=new Map;knobValues=new Map;patternDrafts=new Map;settled=null;amended=!1;replaced=new WeakMap;redoStack=[];laps=new WeakMap;through=-1;paused=!1;recFrom=0;punched=null;voiceLap=null;voiceCut=null;now;stats={taken:0,ignored:0,overCap:0,empty:0,samePattern:0,late:0};constructor(t){this.song=t.song,this.b0=t.b0,this.passes=t.passes??[],this.now=t.now??(()=>new Date)}get lapBeats(){return this.lapTicks/B}get lapTicks(){return ds(this.song).length}get lapStart(){return ds(this.song).start}get full(){return this.passes.length>=pe}hasDraft(t){return t<this.recFrom?!1:(this.drafts.get(t)?.count??0)>0||(this.knobDrafts.get(t)?.events.length??0)>0}place(t){const n=t-this.b0,a=Math.floor(n/this.lapBeats+1e-12);return{lap:a,tick:Math.round((n-a*this.lapBeats)*B)}}get graceTicks(){return Xp(this.song.bpm)}placeOn(t){const n=this.place(t);return n.tick>=this.lapTicks-this.graceTicks?{lap:n.lap+1,tick:n.tick-this.lapTicks}:n}beatOf(t,n){return this.b0+t*this.lapBeats+n/B}played(t,n){const a=[];for(const s of n){if(s.type==="sound"||s.type==="note"&&s.stopped){this.stats.ignored++;continue}if(s.type==="note"&&!s.on){this.release(t,s.id,s.beat);continue}if(s.type==="note"&&s.pattern){const p=this.patternNote(t,s);p&&a.push(p);continue}if(s.type==="chordPad"||s.type==="lap"||s.type==="voice"){this.stats.ignored++;continue}if(s.type==="take"){const p=this.voicePass(t,s);p&&a.push({lap:this.laps.get(p)??0,ev:p.events[0]});continue}if(s.type==="param"){const p=this.knob(t,s);p&&a.push(p);continue}if(this.paused||this.full){this.stats.ignored++;continue}const{lap:i,tick:r}=this.placeOn(s.beat);if(i<0||i<=this.through||i===this.voiceLap){this.stats.ignored++;continue}const l=this.drafts.get(i)??{lap:i,events:[],count:0};if(l.events.length>=ze){this.stats.overCap++;continue}let c;const d=this.lapStart+r;if(s.type==="slot")c={kind:"slot",inst:t,slot:s.slot,at:d};else{const p={inst:t,note:s.note,vel:vn(s.velocity),at:d,len:1};s.slice!==void 0&&(p.slice=s.slice),typeof s.name=="string"&&s.name.trim()&&(p.name=s.name.trim().slice(0,dt)),this.held.set(`${t}|${s.id}`,{ev:p,onBeat:s.beat}),c=p}je(l.events,c),l.count++,this.drafts.set(i,l),this.stats.taken++,a.push({lap:i,ev:c})}return this.rejudge(),a}patternNote(t,n){if(this.paused||this.full)return this.stats.ignored++,null;const{lap:a,tick:s}=this.place(n.beat);if(a===this.voiceLap)return this.stats.ignored++,null;if(a>=0&&a===this.settled?.lap&&a<=this.through)return this.latePattern(t,n,s),null;if(a<0||a<=this.through)return this.stats.ignored++,null;const i=this.patternDrafts.get(a)??new Map,r=i.get(t)??[];if(r.length>=ze)return this.stats.overCap++,null;const l={inst:t,note:n.note,vel:vn(n.velocity),at:this.lapStart+s,len:1};return n.slice!==void 0&&(l.slice=n.slice),this.held.set(`${t}|${n.id}`,{ev:l,onBeat:n.beat}),je(r,l),mu(r,n.form),typeof n.via=="string"&&n.via.length&&n.via.length<=ss&&ei.set(r,n.via),i.set(t,r),this.patternDrafts.set(a,i),this.stats.taken++,{lap:a,ev:l}}latePattern(t,n,a){const s=this.settled;if(!s)return;const i={inst:t,note:n.note,vel:vn(n.velocity),at:this.lapStart+a,len:1};n.slice!==void 0&&(i.slice=n.slice);let r=s.byInst.get(t);if(!(r?.pass&&!this.passes.includes(r.pass))){if(r||(r={events:[],pass:null,completed:!1},s.byInst.set(t,r)),r.events.length>=ze){this.stats.overCap++;return}this.held.set(`${t}|${n.id}`,{ev:i,onBeat:n.beat}),je(r.events,i),r.form!==void 0&&n.form!==r.form&&(r.form=void 0),r.pass&&r.pass.events!==r.events&&je(r.pass.events,i),this.stats.late++,r.dirty=!0}}rejudge(){const t=this.settled;if(t)for(const[n,a]of t.byInst){if(!a.dirty)continue;a.dirty=!1;const s=this.lastPattern(n,a.pass??void 0),i=!!s&&(!!a.form&&s.form===a.form||wn(a.events,Ea(s),this.heldNote));if(a.pass){if(i&&!a.completed){const r=this.passes.indexOf(a.pass);r>=0&&this.passes.splice(r,1),a.pass=null,this.stats.samePattern++}this.amended=!0}else!i&&!this.full&&(a.pass=this.patternPass(n,a.events,t.lap,this.lapTicks,a.form),this.amended=!0)}}lastPattern(t,n){let a;for(const s of this.passes)s!==n&&s.pattern&&s.instruments.includes(t)&&(!a||s.n>a.n)&&(a=s);return a}patternLive(t){if(this.paused||this.full)return[];const{lap:n,tick:a}=this.place(t),s=n>this.through&&n>=this.recFrom?this.patternDrafts.get(n):void 0;if(!s)return[];const i=this.lapStart,r=[];for(const[l,c]of s){const d=c.filter(h=>h.at-i<=a);if(!d.length)continue;const p=this.lastPattern(l),u=ti(c);if(!(p&&u&&p.form===u)){if(p&&!(u&&p.form)){const h=a-B,g=d.filter(w=>w.at-i<=h),v=Ea(p).filter(w=>w.at-i<=h);if(wn(g,v,this.heldNote))continue}r.push({inst:l,events:d})}}return r}snapFirst(t,n,a,s=this.b0){if(!n.on||this.paused||this.full||this.through>=0||this.recFrom>0||this.voiceLap===0)return null;const i=Math.max(0,Math.min(this.lapTicks-1,Math.round((s-this.b0)*B))),r=this.drafts.get(0)??{lap:0,events:[],count:0};if(r.events.length>=ze)return this.stats.overCap++,null;const l={inst:t,note:n.note,vel:vn(n.velocity),at:this.lapStart+i,len:1};return n.slice!==void 0&&(l.slice=n.slice),typeof n.name=="string"&&n.name.trim()&&(l.name=n.name.trim().slice(0,dt)),this.held.set(`${t}|${n.id}`,{ev:l,onBeat:Math.min(a,s)}),je(r.events,l),r.count++,this.drafts.set(0,r),this.stats.taken++,{lap:0,ev:l}}knob(t,n){const a=xe({inst:t,param:n.param}),s=ni(n.value),i=this.knobValues.get(a);if(s!==null&&this.knobValues.set(a,s),s===null||!Rr.test(n.param)||this.paused||this.full)return this.stats.ignored++,null;const{lap:r,tick:l}=this.place(n.beat);if(r<0||r<=this.through||r===this.voiceLap)return this.stats.ignored++,null;const c=this.knobDrafts.get(r)??{lap:r,events:[],knobs:new Map};let d=c.knobs.get(a);if(!d){if(c.knobs.size>=rs)return this.stats.ignored++,null;const h=(n.label??"").trim().slice(0,ls)||n.param.slice(0,ls);d={inst:t,param:n.param,label:h,base:ni(n.from)??i??s},c.knobs.set(a,d)}let p;for(let h=c.events.length-1;h>=0&&!p;h--){const g=c.events[h];g.inst===t&&g.param===n.param&&(p=g)}if(p&&p.value===s)return null;if(c.events.length>=ze)return this.stats.overCap++,null;const u={kind:"param",inst:t,param:n.param,at:this.lapStart+l,value:s};return je(c.events,u),this.knobDrafts.set(r,c),this.stats.taken++,{lap:r,ev:u}}release(t,n,a){const s=`${t}|${n}`,i=this.held.get(s);i&&(this.held.delete(s),i.ev.len=Math.max(1,Math.min(this.lapTicks,Math.round((a-i.onBeat)*B))))}seam(t){const n=this.place(t).lap,a=[];for(let s=this.through+1;s<n;s++){if(this.through=s,s<this.recFrom){this.drop(s);continue}a.push(...this.commitPatterns(s,this.lapTicks));const i=this.commit(s,this.lapTicks);i&&a.push(i);const r=this.commitKnobs(s,this.lapTicks);r&&a.push(r)}return a}stop(t){for(const[a,s]of this.held)this.held.delete(a),this.cut.add(s.ev),s.ev.len=Math.max(1,Math.min(this.lapTicks,Math.round((t-s.onBeat)*B)));const n=this.seam(t);return this.settled=null,n.push(...this.part(t)),this.drafts.clear(),this.knobDrafts.clear(),this.patternDrafts.clear(),this.settled=null,this.cut.clear(),n}punchOut(t){for(const[r,l]of this.held)this.held.delete(r),this.cut.add(l.ev),l.ev.len=Math.max(1,Math.min(this.lapTicks,Math.round((t-l.onBeat)*B)));const n=this.seam(t);this.settled=null;const{lap:a,tick:s}=this.place(t),i=a>=this.recFrom;n.push(...this.part(t)),i&&(this.punched={lap:a,tick:s}),this.recFrom=Number.POSITIVE_INFINITY;for(const r of[...this.drafts.keys()])r>this.through&&this.drop(r);for(const r of[...this.knobDrafts.keys()])r>this.through&&this.drop(r);for(const r of[...this.patternDrafts.keys()])r>this.through&&this.drop(r);return this.cut.clear(),n}recordFrom(t){return this.recFrom=Math.max(t,this.through+1,0),this.recFrom}recordNone(){this.recFrom=Number.POSITIVE_INFINITY}records(t){return t>=this.recFrom}drop(t){const n=this.drafts.get(t);if(n)for(const[s,i]of this.held)n.events.includes(i.ev)&&this.held.delete(s);const a=this.patternDrafts.get(t);if(a)for(const s of a.values())for(const[i,r]of this.held)s.includes(r.ev)&&this.held.delete(i);this.drafts.delete(t),this.knobDrafts.delete(t),this.patternDrafts.delete(t)}part(t){const n=[],{lap:a,tick:s}=this.place(t);if(a>=0&&a>this.through){if(this.through=a,a<this.recFrom)return this.drop(a),n;const i=this.song.beatsPerBar*B,r=Math.min(this.lapTicks,Math.max(i,Math.ceil(Math.max(1,s)/i)*i)),l=this.patternDrafts.get(a);if(l)for(const[p,u]of l){const h=u.filter(v=>v.at-this.lapStart<=s),g=Ct.get(u);g!==void 0&&Ct.set(h,g&&new Set(g)),h.length?l.set(p,h):l.delete(p)}n.push(...this.commitPatterns(a,r,s));const c=this.commit(a,r);c&&n.push(c);const d=this.commitKnobs(a,r);d&&n.push(d)}return n}voicePass(t,n){if(this.paused||this.full)return this.stats.ignored++,null;const{lap:a,tick:s}=this.place(n.beat),i=a===this.voiceLap,r=i?this.voiceCut:this.punched?.lap===a?this.punched.tick:null;if(a<0||a<this.recFrom&&r===null&&!i||r!==null&&s>=r||!n.take||this.passes.some(u=>u.events.some(h=>h.kind==="take"&&h.take===n.take)))return this.stats.ignored++,null;const l=Math.max(0,Math.min(this.lapTicks-1,s)),c=Math.max(1,Math.min((r??this.lapTicks)-l,Math.round(n.lengthBeats*B))),d={kind:"take",inst:t,take:n.take.slice(0,128),at:this.lapStart+l,len:c};Array.isArray(n.peaks)&&n.peaks.length&&(d.peaks=n.peaks.slice(0,jr).map(u=>Number.isFinite(u)?Math.round(Math.max(0,Math.min(1,u))*100)/100:0)),typeof n.normalizeDb=="number"&&n.normalizeDb>=Dr&&n.normalizeDb<=Br&&(d.normDb=Math.round(n.normalizeDb*10)/10),this.drafts.set(-1-a,{lap:a,events:[d],count:1});const p=this.commitDraft(-1-a,a,this.lapTicks);return p&&(this.stats.taken++,p.normalize=!0),p}heldNote=t=>this.cut.has(t)||this.isHeld(t);cut=new Set;isHeld(t){for(const n of this.held.values())if(n.ev===t)return!0;return!1}lapOf(t){return this.laps.get(t)}rebase(t,n,a){const s=this.drafts.get(n),i=this.knobDrafts.get(n),r=this.patternDrafts.get(n),l=this.lapStart-a;if(Number.isFinite(this.recFrom)&&(this.recFrom=Math.max(0,this.recFrom-n)),this.punched=null,this.voiceLap=null,this.voiceCut=null,this.b0=t,this.laps=new WeakMap,this.through=-1,this.settled=null,this.drafts.clear(),this.knobDrafts.clear(),this.patternDrafts.clear(),r){for(const c of r.values())for(const d of c)d.at+=l;this.patternDrafts.set(0,r)}if(s){for(const c of s.events)c.at+=l;s.lap=0,this.drafts.set(0,s)}if(i){for(const c of i.events)c.at+=l;i.lap=0,this.knobDrafts.set(0,i)}}resume(t){this.b0=t,this.punched=null,this.voiceLap=null,this.voiceCut=null,this.laps=new WeakMap,this.through=-1,this.settled=null,this.drafts.clear(),this.knobDrafts.clear(),this.patternDrafts.clear(),this.held.clear()}commit(t,n){return this.commitDraft(t,t,n)}commitDraft(t,n,a){const s=this.drafts.get(t);if(this.drafts.delete(t),!s||s.count===0)return this.stats.empty++,null;if(this.full)return this.stats.ignored+=s.count,null;const i=this.passes.reduce((d,p)=>Math.max(d,p.n),0)+1,r=this.lapStart,l=s.events.filter(d=>d.at-r<a),c={id:`p${i}-${this.now().getTime().toString(36)}`,n:i,name:`Pass ${i}`,recordedAt:this.now().toISOString(),endTick:this.song.loop?U(this.song):a,kept:!1,mute:!1,solo:!1,volume:1,instruments:[...new Set(l.map(d=>d.inst))],events:l};return this.passes.push(c),this.laps.set(c,n),this.redoStack=[],c}commitPatterns(t,n,a){const s=this.patternDrafts.get(t);if(this.patternDrafts.delete(t),this.settled=a===void 0?{lap:t,byInst:new Map}:null,!s)return[];const i=[],r=this.lapStart;for(const[l,c]of s){const d=c.filter(y=>y.at-r<n);if(!d.length)continue;const p=ti(c),u=ei.get(c),h={events:d,pass:null,completed:!1};p&&(h.form=p),this.settled?.byInst.set(l,h);const g=this.lastPattern(l),v=Ea(g);if(g&&p&&g.form===p){if(!(a===void 0&&this.laps.get(g)===t-1&&(v[0]?.at??Number.NEGATIVE_INFINITY)>(d[0]?.at??0))){this.stats.samePattern++;continue}if(!this.full){const f=this.passes.indexOf(g);f>=0&&this.passes.splice(f,1),h.completed=!0,h.pass=this.patternPass(l,d,t,n,p,u),i.push(h.pass)}continue}if(u&&g?.via===u&&fu(d,v)){this.stats.samePattern++;continue}let w=v;if(a!==void 0){const y=d.reduce((m,E)=>Math.max(m,E.at-r),Number.NEGATIVE_INFINITY),f=Math.min(a,y);w=v.filter(m=>m.at-r<=f)}const b=a===void 0?wn(d,w,this.heldNote):gu(d,w,this.heldNote);if(g&&b){this.stats.samePattern++;continue}if(this.full){this.stats.ignored+=d.length;continue}if(g&&this.laps.get(g)===t-1&&v.length){const y=v[0]?.at??0;if(wn(d.filter(f=>f.at>=y),v)){const f=this.passes.indexOf(g);f>=0&&this.passes.splice(f,1),h.completed=!0}}h.pass=this.patternPass(l,d,t,n,p,u),i.push(h.pass)}return i}patternPass(t,n,a,s,i,r){const l=this.passes.reduce((d,p)=>Math.max(d,p.n),0)+1,c={id:`p${l}-${this.now().getTime().toString(36)}`,n:l,name:`Pass ${l}`,recordedAt:this.now().toISOString(),endTick:this.song.loop?U(this.song):s,kept:!1,mute:!1,solo:!1,volume:1,instruments:[t],events:n,pattern:!0};if(i&&(c.form=i),r){c.via=r;const d=[];for(const p of this.passes)p.pattern&&p.via===r&&p.instruments.includes(t)&&!p.mute&&(p.mute=!0,d.push(p));d.length&&this.replaced.set(c,d)}return this.passes.push(c),this.laps.set(c,a),this.redoStack=[],c}patternDrafting(){const t=[];for(const[n,a]of this.patternDrafts)if(n>=this.recFrom)for(const[s,i]of a)t.push({lap:n,inst:s,events:i});return t}commitKnobs(t,n){const a=this.knobDrafts.get(t);if(this.knobDrafts.delete(t),!a?.events.length)return null;if(this.full)return this.stats.ignored+=a.events.length,null;const s=this.lapStart,i=a.events.filter(p=>p.at-s<n);if(!i.length)return null;const r=new Set(i.map(p=>xe(p))),l=[...a.knobs.values()].filter(p=>r.has(xe(p))),c=this.passes.reduce((p,u)=>Math.max(p,u.n),0)+1,d={id:`p${c}-${this.now().getTime().toString(36)}`,n:c,name:`Pass ${c}`,recordedAt:this.now().toISOString(),endTick:this.song.loop?U(this.song):n,kept:!1,mute:!1,solo:!1,volume:1,instruments:[...new Set(l.map(p=>p.inst))],events:i,knobs:l.map(p=>({...p}))};return this.passes.push(d),this.laps.set(d,t),this.redoStack=[],d}knobDrafting(){return[...this.knobDrafts.values()].filter(t=>t.lap>=this.recFrom).map(t=>({lap:t.lap,events:t.events,knobs:[...t.knobs.values()]}))}drafting(){return[...this.drafts.values()].filter(t=>t.lap>=this.recFrom).map(t=>({lap:t.lap,events:t.events}))}undo(t){this.settled=null;const{lap:n}=this.place(t),a=n>=this.recFrom?this.drafts.get(n):void 0,s=n>=this.recFrom?this.knobDrafts.get(n):void 0;if(a&&a.count>0||s?.events.length){this.drafts.delete(n),this.knobDrafts.delete(n);const c=a??{lap:n,events:[],count:0};for(const[p,u]of this.held)c.events.includes(u.ev)&&this.held.delete(p);const d={kind:"lap",draft:c,...s?.events.length?{knobs:s}:{}};return this.redoStack.push(d),d}if(!this.passes.length)return null;let i=0;for(let c=1;c<this.passes.length;c++)this.passes[c].n>this.passes[i].n&&(i=c);const[r]=this.passes.splice(i,1),l={kind:"pass",pass:r,at:i};return this.redoStack.push(l),l}undoPass(t){const n=this.passes.indexOf(t);if(n<0)return null;this.passes.splice(n,1);for(const s of this.replaced.get(t)??[])s.mute=!1;const a={kind:"pass",pass:t,at:n};return this.redoStack.push(a),a}redo(t){const n=this.redoStack.pop();if(!n)return null;if(n.kind==="pass"){if(this.full)return this.redoStack.push(n),null;const l=n.at!==void 0&&n.at<=this.passes.length?n.at:this.passes.findIndex(c=>c.n>n.pass.n);l<0?this.passes.push(n.pass):this.passes.splice(l,0,n.pass);for(const c of this.replaced.get(n.pass)??[])c.mute=!0;return n}const{lap:a}=this.place(t);if(n.draft.lap===a||n.draft.lap>this.through){const l=this.drafts.get(n.draft.lap);if(l)for(const c of n.draft.events)je(l.events,c);else n.draft.count&&this.drafts.set(n.draft.lap,n.draft);if(l&&(l.count+=n.draft.count),n.knobs){const c=this.knobDrafts.get(n.knobs.lap);if(!c)this.knobDrafts.set(n.knobs.lap,n.knobs);else{for(const d of n.knobs.events)je(c.events,d);for(const[d,p]of n.knobs.knobs)c.knobs.has(d)||c.knobs.set(d,p)}}return n}n.draft.count&&this.drafts.set(n.draft.lap,n.draft),n.knobs&&this.knobDrafts.set(n.knobs.lap,n.knobs);const s=this.commit(n.draft.lap,this.lapTicks),i=this.commitKnobs(n.draft.lap,this.lapTicks),r=s??i;return r?{kind:"pass",pass:r}:null}forgetUndone(){this.redoStack=[]}get canRedo(){return this.redoStack.length>0}}function ni(e){return typeof e!="number"||!Number.isFinite(e)?null:Math.round(Math.max(0,Math.min(1,e))*1e4)/1e4}function vn(e){return typeof e=="number"&&e>0?Math.min(1,e):.8}function je(e,t){let n=e.length;for(;n>0&&e[n-1].at>t.at;)n--;e.splice(n,0,t)}const yu=.35,ai=8,si=.3,wu=2*cn,vu={running:!1,beatAt:()=>0,timeAt:()=>0};class xu{clickMeter(){try{this.deps.host?.metronome?.meter?.({beatsPerBar:this.bpb,from:this.jamming||this.wantJam?this.rec.b0:0})}catch{}}get bpb(){return this.session.song.beatsPerBar}static clickFromJam=!0;session;rec;replay;deps;wantJam=!1;along=!1;jamming=!1;lastBeat=0;lastLap=-1;notice="";listeners=new Set;offs=[];listening=!1;soundOff=null;recent=[];starting=null;snap=null;startedBy=null;countedIn=!0;countFrom=0;armedKey=-1;liveCount=0;recOn;patterns=new Map;voiceJob=null;voiceSerial=0;sourceJob=null;sourcePass=new Map;voiceKey="";constructor(t,n){this.session=t,this.deps=n,this.rec=new bu({song:t.song,b0:0,passes:t.passes,now:n.date}),this.recOn=t.passes.length===0,this.placed=new Set(t.passes.map(i=>i.id)),this.replay=n.sink?new yn(this.rec,n.sink):null,this.replay&&(this.replay.live=(i,r)=>this.live(i,r));const a=n.host;a?.clock&&this.offs.push(a.clock.onChange(i=>this.clockChanged(i))),a?.onPlayed&&this.offs.push(a.onPlayed((i,r)=>this.played(i,r))),n.recorder&&this.offs.push(n.recorder.handle({ask:i=>this.recordSource(i),cancel:i=>this.cancelSource(i),undo:i=>this.undoSource(i)})),a?.claimKeys&&this.offs.push(a.claimKeys(["Space","Backspace"],i=>(i.code==="Space"&&i.shiftKey?this.toggleRecord():i.code==="Space"?this.toggle():i.shiftKey?this.redo():this.undo(),!0)));const s=a?.studioTransport?.take;s&&this.offs.push(s(a.instance??"looper",{name:"Lupa",press:()=>this.toggle(),state:()=>this.listening?"waiting":this.jamming||this.wantJam||this.starting?"playing":"stopped",onChange:i=>this.onChange(i)})),this.along=n.along?.get()===!0,this.syncTempo()}setAlong(t){if(this.along!==t){this.along=t;try{this.deps.along?.set(t)}catch{}t&&(this.jamming||this.wantJam)&&this.deps.host?.studioTransport?.play(),this.changed(!1)}}startClock(){const t=this.deps.host,n=t?.studioTransport;n&&(this.along||!n.playOnly?n.play():n.playOnly(t.instance??"looper"))}get transport(){return this.deps.host?.clock?.transport??vu}get graceBeats(){return this.rec.graceTicks/B}beatNow(){return this.transport.beatAt(this.deps.now())}onChange(t){return this.listeners.add(t),()=>this.listeners.delete(t)}changed(t=!0){this.placeNewPasses(),t&&(this.session.updatedAt=(this.deps.date?.()??new Date).toISOString(),this.deps.save(this.session));for(const n of[...this.listeners])try{n()}catch{}}syncTempo(){if(this.session.passes.length)return;const t=this.deps.host?.studioTransport?.bpm();if(typeof t!="number"||!Number.isFinite(t))return;const n=Math.min(Vn,Math.max(Un,Math.round(t)));n!==this.session.song.bpm&&(this.session.song.bpm=n,this.session.song.bars=Math.min(this.session.song.bars,Ge(n)),this.clampSections(),this.changed())}toggle(){this.waiting?this.cancelWait():this.jamming||this.wantJam?this.stop():this.jam()}clockForWait=!1;get waiting(){return this.listening||this.starting!==null}jam(){const t=this.deps.host;if(!t?.studioTransport||!t.clock){this.notice="Jam works inside the Studio.",this.changed(!1);return}this.syncTempo(),this.notice="";const n=this.voiceJob?.phase==="starting"||this.sourceJob?.phase==="starting";if(!this.session.passes.length&&!n&&(this.recOn=!0),n){if(this.recOn=!1,this.transport.running){const i=Math.ceil(this.beatNow()/this.bpb+.05)*this.bpb;this.begin(i,!0)}else this.wantJam=!0,t.metronome?.want(!0),this.clickMeter(),this.startClock();this.changed(!1);return}if(this.recOn&&this.session.song.start==="wait"){if(t.onSound){t.metronome?.prefs().on&&!this.transport.running&&(this.clockForWait=!0,t.metronome.want(!0),this.clickMeter(),this.startClock()),this.wait();return}this.notice="Wait needs a newer Studio. Counting in."}if(this.transport.running){this.along&&t.studioTransport.play();const s=Math.ceil(this.beatNow()/this.bpb+.05)*this.bpb;this.begin(s,this.recOn)}else this.wantJam=!0,t.metronome?.want(!0),this.startClock();this.changed(!1)}wait(){const t=this.deps.host;if(!t?.onSound)return;this.recent=[],this.listening=!0;let n=null;try{n=t.onSound(a=>this.heard(a))}catch{n=null}this.listening?this.soundOff=n:n?.(),this.changed(!1)}stopListening(){this.listening=!1;const t=this.soundOff;this.soundOff=null;try{t?.()}catch{}}cancelWait(){const t=this.starting!==null||this.clockForWait;this.clockForWait=!1,t&&this.deps.host?.metronome?.want(!1),this.stopListening(),this.starting=null,this.recent=[],t&&this.transport.running&&this.deps.host?.studioTransport?.stop(),this.changed(!1)}heard(t){if(!this.listening||this.clockForWait&&t.kind==="start")return;this.clockForWait=!1,this.startedBy=t;const n=this.deps.host;if((t.kind==="start"||t.kind==="in")&&t.from!=="studio"&&t.beat!==null&&this.markLive(t.from,t.beat),t.stopped||t.beat===null||!this.transport.running){this.stopListening(),this.starting={at:t.at,from:t.from,lead:[]};for(const i of this.recent)i.at>=t.at-.1&&this.starting.lead.push(i);this.recent=[],this.startClock(),this.changed(!1);return}const a=t.kind==="start"||t.kind==="in"?t.beat:Math.floor((t.beat+this.graceBeats)/this.bpb)*this.bpb;this.stopListening();const s=this.recent;this.recent=[],this.along&&n?.studioTransport?.play(),this.begin(a,!1);for(const i of s){const r=i.events.filter(l=>!(l.type==="note"&&l.stopped)&&l.beat>=a-this.graceBeats);r.length&&this.record(i.source,r)}this.changed(!1)}startFromSound(t){const n=this.starting;if(this.starting=null,!n)return;this.begin(t,!1);const a=this.transport.timeAt(t),s=Math.max(1e-6,this.transport.beatAt(a+1)-t);this.snap={b0:t,first:null,t0:a,bps:s,until:a+.25};for(const i of n.lead)this.snapPlayed(i.source,i.events,i.at);this.changed(!1)}snapPlayed(t,n,a){const s=this.snap;if(!s)return[...n];const i=[],r=s.b0+(a-s.t0)*s.bps;for(const l of n){const c=l.type==="note"&&l.stopped||l.type==="note"&&l.beat<s.b0-1e-9;if(l.type!=="note"||!c){i.push(l);continue}if(!l.on){this.rec.played(t,[{...l,stopped:!1,beat:Math.max(r,s.b0)}]);continue}s.first===null&&(s.first=a);const d=s.b0+Math.max(0,a-s.first)*s.bps;this.rec.snapFirst(t,{...l,stopped:!1},Math.min(r,d),d)&&this.changed(!1)}return i}markLive(t,n){const a=this.patterns.get(t);!a||n>a.last+this.bpb+1e-6||n<a.from-this.bpb?this.patterns.set(t,{from:n,last:n}):(a.last=Math.max(a.last,n),a.from=Math.min(a.from,n))}live(t,n){const a=this.patterns.get(t);return!!a&&n>=a.from-1e-6&&n<=a.last+this.bpb+1e-6}begin(t,n=!0,a){this.wantJam=!1,this.jamming=!0,this.snap=null;const s=this.voiceJob?.phase==="starting"||this.sourceJob?.phase==="starting",i=s?Math.max(1,this.session.song.countInBars):n?this.session.song.countInBars:0,r=t+i*this.bpb;if(this.countFrom=t,this.countedIn=r>t,this.rec.resume(r),this.clickMeter(),this.recOn&&!this.rec.full?this.rec.recordFrom(0):this.rec.recordNone(),this.sourceJob?.phase==="starting"&&this.armSource(0),this.tapSources(!0),this.replay?.start(),this.transport.running){const l=a??Math.min(t,this.beatNow());this.replay?.pump(l,this.transport.beatAt(this.deps.now()+Xo))}this.lastLap=-1,this.deps.host?.metronome?.want(!0),this.clickMeter(),this.showCountIn(t,r),s&&this.armVoice(0)}showCountIn(t,n){const a=this.deps.host;if(!this.deps.countIn||!a?.mapper||n<=t)return;const s=this.transport,i=l=>a.mapper?.toContextTime(s.timeAt(l))??0,r=[];for(let l=t;l<n;l++)r.push(i(l));try{this.deps.countIn.show("looper",{beats:r,accents:r.map((l,c)=>c%this.bpb===0),until:i(n)})}catch{}}stop(){if(this.waiting){this.cancelWait();return}const t=this.deps.host,n=this.jamming;this.finish(this.transport.running?this.beatNow():this.lastBeat),(n||this.transport.running)&&t?.studioTransport?.stop()}finish(t){this.wantJam=!1,this.snap=null,this.pending&&((this.pending.section===void 0||this.pending.section===this.session.song.section)&&this.applyLoop(this.pending.loop),this.pending=null),this.stopAt=null,this.songPlay=null,this.songRec&&this.endSongRecord();const n=this.voiceJob;if(n&&(n.phase==="starting"||n.phase==="armed"))this.cancelVoice(!0);else if(n&&n.phase==="recording"){const s=Math.max(0,Math.min(n.lengthBeats,t-n.beat));this.rec.voiceCut=Math.round(s*B),n.cutAt=s/n.lengthBeats,n.phase="after",n.until=this.deps.now()+ai}const a=this.sourceJob;this.tapSources(!1),this.jamming&&(this.jamming=!1,this.rec.stop(t).length&&(this.notice="")),a&&(this.sourceJob=null,this.deps.recorder?.tap(a.source,!1),a.phase==="recording"||a.phase==="after"?this.sourceDone(a):this.tellSource(a.source,{state:"cancel"})),this.rec.paused=!1,this.recOn=this.session.passes.length===0,this.rec.recFrom=0,this.replay?.stop(),this.deps.host?.metronome?.want(!1);try{this.deps.countIn?.clear("looper")}catch{}this.changed()}clockChanged(t){const n=typeof t.beat=="number"?t.beat:0;t.kind==="start"&&this.starting?this.startFromSound(n):t.kind==="start"&&this.wantJam?this.begin(n,this.recOn||this.voiceJob?.phase==="starting"||this.sourceJob?.phase==="starting"):t.kind==="stop"&&(this.jamming||this.wantJam)?this.finish(this.lastBeat):t.kind==="snapshot"&&!this.transport.running&&this.jamming&&this.finish(this.lastBeat),(t.kind==="stop"||t.kind==="snapshot"&&!this.transport.running)&&(this.patterns.clear(),this.starting&&(this.starting=null,this.recent=[])),this.changed(!1)}get recording(){return this.recOn}get startApplies(){return this.recOn||!this.session.passes.length}toggleRecord(){this.setRecord(!this.recOn)}setRecord(t){if(!t&&this.voiceJob&&this.voiceJob.phase!=="after"&&(this.cancelVoice(!0),!this.recOn)||t===this.recOn)return;if(t&&this.rec.full){this.notice=`${pe} passes: delete one to record.`,this.changed(!1);return}if(this.recOn=t,this.notice="",!t&&this.listening&&this.session.passes.length){this.stopListening(),this.recent=[],this.jam();return}if(!(this.jamming&&this.transport.running)){this.changed(!1);return}const a=this.beatNow();if(!t&&this.countedIn&&a<this.rec.b0-1e-9){this.playNow(a);return}if(t){const{lap:i,tick:r}=this.rec.place(a);this.rec.recordFrom(a<this.rec.b0?0:r<B?i:i+1),this.changed(!1);return}if(!this.rec.records(this.rec.place(a).lap)){this.rec.recordNone(),this.changed(!1);return}const s=this.rec.punchOut(a);this.replayChanged(),this.changed(s.length>0)}playNow(t){try{this.deps.countIn?.clear("looper")}catch{}this.begin(this.countFrom,!1,t),this.changed(!1)}played(t,n){for(const l of n)l.type==="voice"&&this.voiceNews(t,l);const a=n.some(l=>l.type==="voice")?n.filter(l=>l.type!=="voice"):n;if(!a.length)return;const s=this.voiceJob;if(!this.jamming&&s&&s.lucy===t&&a.some(l=>l.type==="take")){this.voiceTake(t,a.filter(l=>l.type==="take"));return}for(const l of a)l.type==="note"&&l.on&&l.pattern&&!l.stopped&&this.markLive(t,l.beat);const i=this.deps.now();if(this.starting){this.starting.lead.push({source:t,events:a,at:i});return}if(this.listening){this.keepRecent(t,a,i);return}if(!this.jamming)return;const r=this.snap?this.snapPlayed(t,a,i):a;this.snap&&i>this.snap.until&&(this.snap=null),r.length&&this.record(t,r)}keepRecent(t,n,a){const s=this.transport.running?this.beatNow():null;this.recent.push({source:t,events:n,at:a}),s!==null&&(this.recent=this.recent.filter(i=>i.events.some(r=>r.beat>=s-wu))),this.recent.length>256&&this.recent.splice(0,this.recent.length-256)}record(t,n){let a=!1;if(this.replay)for(const i of n)i.type==="param"&&this.replay.hand(t,i.param,i.beat)&&(a=!0);const s=this.rec.played(t,n);if(this.rec.amended){this.rec.amended=!1,this.changed();return}a&&!s.length&&this.changed(!1),this.voiceAdded(t,s),s.length&&this.changed(s.some(i=>i.ev.kind==="take"))}voiceView(t){const n=this.voiceJob;if(!n)return null;const a=Math.max(1,Math.round(n.lengthBeats/this.bpb));let s=null,i=null;return n.phase==="recording"&&t!==null&&Number.isFinite(n.beat)?(s=Math.max(0,Math.min(1,(t-n.beat)/n.lengthBeats)),i=Math.min(a,Math.floor((t-n.beat)/this.bpb)+1)):n.phase==="after"&&(s=n.cutAt??1),{phase:n.phase,n:n.n,bar:i,bars:a,peaks:n.peaks,pos:s,lucy:n.lucy,from:this.rec.lapStart,ticks:this.rec.lapTicks}}get voicing(){return this.voiceJob!==null}recordSource(t){const n=this.deps.host,a=l=>(this.tellSource(t,{state:"busy",note:l}),!1);if(this.sourceJob)return a("LUPA is already recording a loop.");if(this.voiceJob)return a("LUPA is recording a voice pass.");if(!n?.studioTransport||!n.clock||!this.deps.recorder)return a("LUPA works inside the Studio.");if(this.rec.full)return a(`LUPA has ${pe} passes: delete one to record.`);if(this.waiting&&this.cancelWait(),this.sourceJob={source:t,phase:"starting",lap:-1,beat:Number.NaN,lengthBeats:this.rec.lapBeats,wasRec:this.recOn,before:new Set(this.session.passes.map(l=>l.id)),until:0,drop:!1},this.notice="",!this.jamming&&!this.wantJam)return this.sourceJob.wasRec=!1,this.jam(),!0;if(this.wantJam||!this.transport.running)return this.changed(!1),!0;const s=this.beatNow();let i=s<this.rec.b0?0:this.rec.place(s).lap+1;return this.transport.timeAt(this.rec.beatOf(i,0))-this.deps.now()<si&&i++,this.armSource(i),!0}armSource(t){const n=this.sourceJob;n&&(n.lap=t,n.beat=this.rec.beatOf(t,0),n.lengthBeats=this.rec.lapBeats,n.phase="armed",n.before=new Set(this.session.passes.map(a=>a.id)),n.wasRec||(this.recOn=!0,this.rec.recordFrom(t)),this.deps.recorder?.tap(n.source,!0),this.tellSource(n.source,{state:"armed",beat:n.beat,lengthBeats:n.lengthBeats}),this.changed(!1))}cancelSource(t){const n=this.sourceJob;if(!(!n||n.source!==t)){if(n.phase==="recording"||n.phase==="after"){n.drop=!0,this.endSourceLoop(n,this.jamming?this.beatNow():n.beat+n.lengthBeats);return}if(this.sourceJob=null,this.deps.recorder?.tap(t,!1),n.lap===0&&this.jamming&&this.countedIn&&this.beatNow()<this.rec.b0){this.tellSource(t,{state:"cancel"}),this.stop();return}!n.wasRec&&this.recOn&&(this.recOn=!1,this.rec.recordNone()),this.tellSource(t,{state:"cancel"}),this.changed(!1)}}undoSource(t){const n=this.sourcePass.get(t),a=n?this.session.passes.find(i=>i.id===n):void 0;!a||!this.rec.undoPass(a)||(this.sourcePass.delete(t),this.notice=`${a.name} undone.`,this.replayChanged(),this.changed(!0),this.tellSource(t,{state:"undone",pass:a.n}))}endSourceLoop(t,n){if(this.deps.recorder?.tap(t.source,!1),!t.wasRec&&this.recOn&&this.jamming&&this.transport.running){this.recOn=!1;const a=this.rec.punchOut(n);this.replayChanged(),a.length&&this.changed(!0)}else t.wasRec||(this.recOn=!1);t.phase="after",t.until=this.deps.now()+yu}sourceDone(t){const n=this.session.passes.filter(s=>!t.before.has(s.id));if(t.drop){for(const s of n)this.rec.undoPass(s);n.length&&(this.replayChanged(),this.changed(!0)),this.tellSource(t.source,{state:"cancel"});return}const a=n.at(-1);if(!a){this.tellSource(t.source,{state:"cancel",note:"Nothing played in that loop."});return}this.sourcePass.set(t.source,a.id),this.tellSource(t.source,{state:"added",pass:a.n})}sourceTick(t){const n=this.sourceJob;return n?n.phase==="armed"&&t!==null&&t>=n.beat?(n.phase="recording",this.tellSource(n.source,{state:"recording",beat:n.beat,lengthBeats:n.lengthBeats}),!0):n.phase==="recording"&&t!==null&&t>=n.beat+n.lengthBeats?(this.endSourceLoop(n,t),!0):n.phase==="after"&&this.deps.now()>=n.until?(this.sourceJob=null,this.sourceDone(n),!0):!1:!1}tapSources(t){try{this.deps.recorder?.tapAll?.(t,this.deps.host?.instance??"looper")}catch{}}tellSource(t,n){try{this.deps.recorder?.status(t,n)}catch{}}get sourceRecording(){const t=this.sourceJob;return t?{source:t.source,phase:t.phase}:null}voicePass(t){if(this.voiceJob)return!1;const n=this.deps.host;if(!n?.studioTransport||!n.clock)return this.notice="Jam works inside the Studio.",this.changed(!1),this.tellVoice(t,{state:"cancel",beat:0}),!1;if(this.rec.full)return this.notice=`${pe} passes: delete one to record.`,this.changed(!1),this.tellVoice(t,{state:"cancel",beat:0}),!1;if(this.waiting&&this.cancelWait(),this.voiceJob={lucy:t,phase:"starting",lap:-1,beat:Number.NaN,lengthBeats:this.rec.lapBeats,n:this.nextPassNumber(),peaks:[],until:0,cutAt:null},this.notice="",!this.jamming&&!this.wantJam)return this.jam(),!0;if(this.wantJam||!this.transport.running)return this.changed(!1),!0;const a=this.beatNow();let s=a<this.rec.b0?0:this.rec.place(a).lap+1;return this.transport.timeAt(this.rec.beatOf(s,0))-this.deps.now()<si&&s++,this.armVoice(s),!0}nextPassNumber(){return this.session.passes.reduce((t,n)=>Math.max(t,n.n),0)+1}armVoice(t){const n=this.voiceJob;n&&(n.lap=t,n.beat=this.rec.beatOf(t,0),n.lengthBeats=this.rec.lapBeats,n.n=this.nextPassNumber(),n.phase="armed",this.rec.voiceLap=t,this.rec.voiceCut=null,this.tellVoice(n.lucy,{state:"armed",beat:n.beat,lengthBeats:n.lengthBeats,pass:n.n}),this.changed(!1))}cancelVoice(t=!0){const n=this.voiceJob;n&&(this.voiceJob=null,this.rec.voiceLap=null,this.rec.voiceCut=null,t&&this.tellVoice(n.lucy,{state:"cancel",beat:Number.isFinite(n.beat)?n.beat:0}),this.changed(!1))}tellVoice(t,n){try{this.deps.sink?.controls(t,[{type:"voice",id:`vp${++this.voiceSerial}`,...n}])}catch{}}voiceNews(t,n){const a=this.voiceJob;if(n.state==="ask"){this.voicePass(t);return}if(n.state==="undo"){this.undoVoice(t,n.take);return}!a||a.lucy!==t||(n.state==="cancel"?this.cancelVoice(!1):n.state==="recording"&&Array.isArray(n.peaks)?(a.peaks=n.peaks.slice(0,128),this.changed(!1)):n.state==="quiet"&&(this.voiceJob=null,this.rec.voiceLap=null,this.rec.voiceCut=null,this.notice="Too quiet: the voice loop was not kept.",this.changed(!1)))}voiceTake(t,n){const a=this.rec.played(t,n);this.voiceAdded(t,a),a.length&&this.changed(!0)}voiceAdded(t,n){const a=this.voiceJob;if(!a||a.lucy!==t)return;const s=n.find(r=>r.ev.kind==="take")?.ev;if(!s||s.kind!=="take")return;const i=this.session.passes.find(r=>r.events.includes(s));this.voiceJob=null,this.rec.voiceLap=null,this.rec.voiceCut=null,this.notice="",this.tellVoice(t,{state:"added",beat:Number.isFinite(a.beat)?a.beat:0,take:s.take,...i?{pass:i.n}:{}})}undoVoice(t,n){const a=n?this.session.passes.find(i=>i.events.some(r=>r.kind==="take"&&r.take===n&&r.inst===t)):void 0;!a||!this.rec.undoPass(a)||(this.notice=`${a.name} undone.`,this.replayChanged(),this.changed(!0),this.tellVoice(t,{state:"undone",beat:0,take:n}))}voiceTick(t){const n=this.voiceJob;if(!n)return!1;if(n.phase==="armed"&&t!==null&&t>=n.beat&&(n.phase="recording"),n.phase==="recording"&&t!==null&&t>=n.beat+n.lengthBeats&&(n.phase="after",n.until=this.deps.now()+ai),n.phase==="after"&&this.deps.now()>n.until)return this.voiceJob=null,this.rec.voiceLap=null,this.rec.voiceCut=null,this.voiceKey="",!0;const a=t===null||!Number.isFinite(n.beat)?0:t-n.beat,s=`${n.phase}|${n.phase==="armed"?Math.ceil(-a-1e-9):n.phase==="recording"?Math.floor(a/this.bpb):""}`;return s===this.voiceKey?!1:(this.voiceKey=s,!0)}tick(){if(!this.jamming||!this.transport.running)return this.voiceJob?.phase==="after"&&this.voiceTick(null)?(this.changed(!1),!0):!1;const t=this.beatNow(),n=this.voiceTick(t);this.lastBeat=t;const{lap:a}=this.rec.place(t);let s=!1;const i=this.deps.load?.()==="over";i&&!this.rec.paused&&(this.rec.paused=!0,this.recOn&&(this.notice="Too busy to record. Playback carries on."),s=!0),a!==this.lastLap&&(this.lastLap=a,s=!0,!i&&this.rec.paused&&(this.rec.paused=!1,this.notice=""),a>=0&&!(this.pending&&t>=this.pending.seam)&&t>=this.rec.b0&&this.lapBegan());const r=this.rec.seam(t);r.length&&this.placeNewPasses();const l=this.rec.beatOf(this.rec.recFrom,0)-t,c=this.recOn&&Number.isFinite(l)&&l>0?l>this.bpb?Math.ceil(l/this.bpb-1e-9)*100:Math.ceil(l-1e-9):-1;c!==this.armedKey&&(this.armedKey=c,s=!0);const d=this.rec.patternLive(t).reduce((w,b)=>w+b.events.length,0);d!==this.liveCount&&(this.liveCount=d,s=!0);const p=this.pending;if(p&&t>=p.seam){this.pending=null,this.voiceJob&&this.voiceJob.phase!=="after"&&this.voiceJob.phase!=="recording"&&this.cancelVoice(!0);const w=this.rec.lapStart,b=this.rec.place(t).lap,y=p.section!==void 0&&p.section!==this.session.song.section;p.section!==void 0&&(this.session.song.section=p.section),this.applyLoop(p.loop),this.rec.rebase(p.seam,b,w),this.clickMeter(),this.replay?.rebase(p.seam),y&&this.replay&&this.transport.running&&this.replay.switched(this.beatNow()),this.lastLap=this.rec.place(t).lap,this.lapBegan(),this.changed()}if(this.stopAt!==null&&t>=this.stopAt-1e-6)return this.stopAt=null,this.songPlay=null,this.notice="The song is over.",this.stop(),!0;const u=this.transport.beatAt(this.deps.now()+Xo),h=this.stopAt!==null?Math.min(u,this.stopAt):u,g=this.pending;if(g&&h>g.seam){this.replay?.pump(t,g.seam,void 0,{lapsBefore:g.seam});const w=ds({bars:this.session.song.bars,beatsPerBar:this.session.song.beatsPerBar,...g.loop?{loop:g.loop}:{}});this.replay?.pump(Math.max(t,g.seam),h,{b0:g.seam,lapStart:w.start,lapTicks:w.length,...g.section!==void 0?{section:g.section}:{}},{leadFrom:t})}else this.replay?.pump(t,h,void 0,this.stopAt!==null?{lapsBefore:this.stopAt}:void 0);const v=this.sourceTick(t);return r.length?(this.changed(),!0):(v&&this.changed(!1),s||n||v)}view(){const t=this.session,n=this.transport,a=this.jamming&&n.running?this.beatNow():null,s=a!==null&&!this.countedIn?Math.max(a,this.rec.b0):a,i=s===null?null:this.rec.place(s),r=s!==null&&s<this.rec.b0,l=t.passes.reduce((m,E)=>Math.max(m,E.n),0)+1,c=i&&!r?i.lap:null,d=this.voiceJob,p=d?.phase==="recording"&&c===d.lap,u=d?.phase==="armed"&&!r,h=u||!p&&this.recOn&&c!==null&&!this.rec.records(c),g=!this.recOn&&!p&&!u,v=s!==null&&!r&&!g&&!h&&!this.rec.paused&&!this.rec.full,w=this.deps.host?.studioTransport?.bpm(),b=this.waiting?"waiting":this.jamming?r?"count-in":g?"playing":h?"armed":this.rec.full?"full":this.rec.paused?"paused":"recording":"idle";let y=null;const f=u&&d?d.beat:this.rec.beatOf(this.rec.recFrom,0);if(h&&s!==null&&Number.isFinite(f)){const m=Math.max(0,f-s);y=m>this.bpb?{bars:Math.ceil(m/this.bpb-1e-9),beats:Math.ceil(m-1e-9)}:{bars:0,beats:Math.max(1,Math.ceil(m-1e-9))}}return{session:t,phase:b,jamming:this.jamming||this.wantJam,along:this.along,bar:i&&!r?Math.floor((this.rec.lapStart+i.tick)/(this.bpb*960))+1:null,songPos:i&&!r?(this.rec.lapStart+i.tick)/U(t.song):null,pendingLoop:this.pending?.loop,queued:this.queuedView(s),songRec:this.songRec?this.songRec.items.map(m=>({...m})):null,songPlay:this.songPlay?{index:this.songPlay.index,lap:(this.session.song.arrangement?.[this.songPlay.index]?.times??1)-this.songPlay.left+1}:null,sectionAt:i&&!r&&t.song.sections?.length?{bar:Math.floor(i.tick/(this.bpb*B))+1,pos:i.tick/this.rec.lapTicks}:null,canUndoSong:this.songUndo!==null,nextPass:l,waiting:this.waiting,countIn:r&&s!==null?Math.max(1,Math.ceil(this.rec.b0-s)):null,lapPos:i&&!r?i.tick/this.rec.lapTicks:null,lapHasNotes:i?this.rec.hasDraft(i.lap):!1,voice:this.voiceView(s),livePatterns:v&&!p&&s!==null?this.rec.patternLive(s).map((m,E)=>({...m,n:l+E})):[],hands:s!==null&&i&&!r?this.handsAt(s):[],record:this.recOn||p||u,startOn:this.startApplies,recIn:y,recBar:Math.floor(this.rec.lapStart/(this.bpb*B))+1,canRedo:this.rec.canRedo,locked:t.passes.length>0,studioBpm:typeof w=="number"&&Math.round(w)!==t.song.bpm?Math.round(w):null,notice:this.notice}}handsAt(t){if(!this.replay)return[];const n=U(this.session.song),a=i=>{const{tick:r}=this.rec.place(i);return Math.max(0,Math.min(1,(this.rec.lapStart+r)/n))},s=[];for(const i of this.replay.handsAt(t)){if(!i.pass)continue;const r=(this.rec.lapStart+this.rec.lapTicks)/n;s.push({pass:i.pass,inst:i.inst,param:i.param,from:a(i.from),to:r})}return s}replayChanged(t=!0){if(!this.jamming||!this.replay||!this.transport.running)return;const n=this.beatNow();this.replay.rewind(t?n:Math.ceil(n+1e-6))}undo(){const t=this.session.passes.reduce((a,s)=>!a||s.n>a.n?s:a,void 0);if(t&&t.id===this.lastMerge&&!this.jamming){const a=this.splitPass(t.id);return a&&(this.notice=`Merge undone. Pass ${Le(a.map(s=>s.n))} are back.`),null}const n=this.rec.undo(this.jamming?this.beatNow():Number.NEGATIVE_INFINITY);return this.notice=n?n.kind==="lap"?"This lap is dropped.":`${n.pass.name} undone.`:"Nothing to undo.",n&&this.replayChanged(),this.changed(!!n),n}redo(){const t=this.rec.redo(this.jamming?this.beatNow():Number.NEGATIVE_INFINITY);return this.notice=t?t.kind==="lap"?"The lap is back.":`${t.pass.name} is back.`:"Nothing to redo.",t&&this.replayChanged(),this.changed(!!t),t}setSong(t){const n=this.session.song;if(t.beatsPerBar!==void 0&&Us.includes(t.beatsPerBar)&&!this.session.passes.length&&!this.jamming&&!this.wantJam&&(n.beatsPerBar=t.beatsPerBar),t.bars!==void 0&&!this.jamming&&!this.wantJam){const a=Math.max(1,Math.min(Ge(n.bpm),Math.round(t.bars)));if(!this.session.passes.length)n.bars=a,this.clampSections();else if(a>n.bars&&t.grow){n.bars=a;const s=U(n);for(const i of this.session.passes)i.endTick<s&&i.repeat===void 0&&(i.repeat=t.grow==="repeat")}}t.countInBars!==void 0&&(n.countInBars=t.countInBars),t.start==="wait"?n.start="wait":t.start==="count-in"&&delete n.start,t.quantize===null||t.quantize?.grid==="off"?delete n.quantize:t.quantize&&(n.quantize={...t.quantize}),t.quantize!==void 0&&this.replayChanged(!1),this.changed()}setLoop(t){const n=this.session.song;let a=null;if(t){const c=Math.max(1,Math.min(n.bars,Math.round(t.from))),d=Math.max(c,Math.min(n.bars,Math.round(t.to)));a=c===1&&d===n.bars?null:{from:c,to:d}}const s=ae(n);if(s&&(s.from=a?a.from:1,s.to=a?a.to:n.bars),!this.jamming||!this.transport.running){this.pending=null,this.applyLoop(a),this.changed();return}const i=this.beatNow(),{lap:r}=this.rec.place(i),l=this.rec.beatOf(Math.max(r+1,0),0);this.pending={loop:a,seam:l,...s?{section:s.id}:{}},this.replay?.rewind(l),this.changed(!1)}applyLoop(t){t?this.session.song.loop=t:delete this.session.song.loop}pending=null;songRec=null;songPlay=null;stopAt=null;songUndo=null;placed=new Set;get sections(){return this.session.song.sections??[]}queuedView(t){const n=this.pending;if(!n||n.section===void 0||n.section===this.session.song.section)return null;const a=t===null?0:Math.max(0,n.seam-t),s=Math.max(1e-6,n.seam-(n.queuedAt??n.seam-this.rec.lapTicks/B));return{section:n.section,inBars:Math.ceil(a/this.bpb-1e-9),inBeats:Math.ceil(a-1e-9),progress:Math.max(0,Math.min(1,1-a/s))}}ensureSections(){const t=this.session.song;if(t.sections?.length)return t.sections;const n=t.loop,a={id:"s1",name:"Section 1",from:n?n.from:1,to:n?n.to:t.bars,on:this.session.passes.map(s=>s.id)};t.sections=[a],t.section=a.id;for(const s of this.session.passes)this.placed.add(s.id);return t.sections}addSection(){const t=!!this.session.song.sections?.length,n=this.ensureSections();if(n.length>=rt)return this.notice=`${rt} sections is the most.`,this.changed(!1),null;const a=ae(this.session.song)??n[0];if(!a)return null;const s=this.copyOf(a,n);n.push(s);const i=this.session.song,r=i.arrangement??[];return!t&&!r.length&&n[0]&&r.push({section:n[0].id,times:1}),r.length<we&&r.push({section:s.id,times:1}),i.arrangement=r,!this.jamming&&!this.wantJam?this.selectSection(s.id):this.changed(),s}copyOf(t,n){let a=2;const s=t.name.replace(/\s+\d+$/,""),i=new Set(n.map(c=>c.name));for(;i.has(`${s} ${a}`);)a++;let r=n.length+1;const l=new Set(n.map(c=>c.id));for(;l.has(`s${r}`);)r++;return{id:`s${r}`,name:`${s} ${a}`.slice(0,Kt),from:t.from,to:t.to,on:[...t.on]}}renameSection(t,n){const a=this.sections.find(i=>i.id===t),s=n.replace(/\s+/g," ").trim().slice(0,Kt);return!a||!s||s===a.name?!1:(a.name=s,this.changed(),!0)}deleteSection(t){const n=this.session.song,a=n.sections;if(!a||a.length<2)return!1;const s=a.findIndex(r=>r.id===t);if(s<0)return!1;if(this.jamming&&n.section===t)return this.notice="Play another section first, or stop.",this.changed(!1),!1;this.pending?.section===t&&this.cancelQueued();const[i]=a.splice(s,1);if(n.arrangement&&i&&(n.arrangement=n.arrangement.map(r=>r.section===t?{section:"",times:1,gap:{name:i.name,bars:Math.min(Ir,Je(i)*r.times)}}:r)),n.section===t){const r=a[Math.min(s,a.length-1)];n.section=r.id,this.applyLoop($t(r,n.bars))}return this.changed(),!0}sectionsSnapshot(){const t=this.session.song;return structuredClone({sections:t.sections??[],...t.section?{section:t.section}:{},...t.arrangement?{arrangement:t.arrangement}:{}})}restoreSections(t){const n=this.session.song;if(n.sections=structuredClone(t.sections),t.arrangement?n.arrangement=structuredClone(t.arrangement):delete n.arrangement,!this.jamming&&t.section&&n.sections.some(a=>a.id===t.section)){n.section=t.section;const a=n.sections.find(s=>s.id===t.section);this.applyLoop($t(a,n.bars))}this.changed()}selectSection(t,n=!1){const a=this.session.song,s=a.sections?.find(d=>d.id===t);if(!s)return;!n&&this.songPlay&&(this.songPlay=null,this.stopAt!==null&&(this.stopAt=null,this.replayChanged(!0)),this.notice="You took over from the song.");const i=$t(s,a.bars);if(!this.jamming||!this.transport.running){this.pending=null,a.section=t,this.applyLoop(i),this.changed();return}if(this.pending?.section===t&&!n){this.cancelQueued();return}if(a.section===t&&(!this.pending||this.pending.section===void 0)){this.changed(!1);return}if(a.section===t){this.cancelQueued();return}const r=this.beatNow(),{lap:l}=this.rec.place(r),c=this.rec.beatOf(Math.max(l+1,0),0);this.pending={loop:i,seam:c,section:t,queuedAt:r},this.replay?.rewind(c-yn.LEAD_BEATS),this.changed(!1)}cancelQueued(){const t=this.pending;!t||t.section===void 0||(this.pending=null,this.replay?.rewind(t.seam-yn.LEAD_BEATS),this.changed(!1))}selectSectionAt(t){const n=this.sections[t];return n?(this.selectSection(n.id),!0):!1}setSectionBars(t,n="repeat"){const a=this.session.song,s=ae(a);if(!s||this.jamming||this.wantJam)return;const i=Math.max(1,Math.round(t)),r=Math.min(Ge(a.bpm),s.from-1+i);r>a.bars&&(this.session.passes.length?this.setSong({bars:r,grow:n}):a.bars=r,a.bars<r)||(s.to=Math.max(s.from,r),this.applyLoop($t(s,a.bars)),this.changed())}setInSection(t,n){const a=ae(this.session.song);if(!a)return;const s=a.on.includes(t);n!==s&&(n?a.on.push(t):a.on.splice(a.on.indexOf(t),1),this.replayChanged(!1),this.changed())}clampSections(){const t=this.session.song;if(!t.sections)return;for(const a of t.sections)a.to=Math.min(a.to,t.bars),a.from=Math.min(a.from,a.to);const n=ae(t);n&&this.applyLoop($t(n,t.bars))}placeNewPasses(){const t=this.session.song,n=ae(t);for(const a of this.session.passes)this.placed.has(a.id)||(this.placed.add(a.id),n&&(t.sections?.some(s=>s.on.includes(a.id))||n.on.push(a.id)))}get songRecording(){return this.songRec!==null}get songPlaying(){return this.songPlay!==null}toggleSongRecord(){if(this.songRec){this.endSongRecord(),this.changed();return}this.sections.length&&(this.songPlay=null,this.stopAt=null,this.songRec={items:[]},this.notice="",!this.jamming&&!this.wantJam?this.jam():this.changed(!1))}endSongRecord(){const t=this.songRec;if(this.songRec=null,!t?.items.length)return;const n=this.session.song;this.songUndo={arrangement:n.arrangement?n.arrangement.map(a=>({...a})):void 0},n.arrangement=t.items.slice(0,we),this.notice="The song is recorded."}undoSong(){const t=this.songUndo;if(!t)return;this.songUndo=null;const n=this.session.song;t.arrangement?n.arrangement=t.arrangement:delete n.arrangement,this.notice="The song before is back.",this.changed()}toggleSongPlay(){if(this.songPlay){this.stop();return}const t=this.session.song.arrangement,n=t?Aa(t,0):-1,a=t?.[n];if(!(!t||!a)){if(this.songRec&&this.endSongRecord(),this.recOn=!1,this.songPlay={index:n,left:a.times,fresh:!0},this.stopAt=null,this.jamming||this.wantJam){this.session.song.section!==a.section?this.selectSection(a.section,!0):this.songPlay.fresh=!0,this.changed(!1);return}this.selectSection(a.section,!0),this.jam()}}lapBegan(){const t=this.session.song,n=t.section;if(this.songRec&&n){const i=this.songRec.items.at(-1);i&&i.section===n&&i.times<is?i.times++:this.songRec.items.length<we&&this.songRec.items.push({section:n,times:1})}const a=this.songPlay,s=t.arrangement;if(!(!a||!s)){if(a.fresh)a.fresh=!1;else if(a.left--,a.left<=0){a.index=Aa(s,a.index+1);const i=s[a.index];if(!i){this.songPlay=null;return}a.left=i.times}if(a.left===1){const i=s[Aa(s,a.index+1)],r=this.beatNow(),l=this.rec.beatOf(Math.max(this.rec.place(r).lap+1,0),0);i?i.section!==n&&this.selectSection(i.section,!0):(this.stopAt=l,this.replay?.rewind(l-yn.LEAD_BEATS))}}}setStepTimes(t,n){const s=this.session.song.arrangement?.[t];!s||this.songPlay||(s.times=Math.max(1,Math.min(is,Math.round(n))),this.changed())}moveStep(t,n){const a=this.session.song.arrangement,s=t+n;!a||this.songPlay||!a[t]||!a[s]||([a[t],a[s]]=[a[s],a[t]],this.changed())}removeStep(t){const n=this.session.song,a=n.arrangement,s=a?.[t];return!a||!s||this.songPlay?null:(a.splice(t,1),a.length||delete n.arrangement,this.changed(),{step:s,index:t})}restoreStep(t,n){const a=this.session.song,s=a.arrangement??[];s.length>=we||!Et(t)&&!this.sections.some(i=>i.id===t.section)||(s.splice(Math.min(Math.max(0,n),s.length),0,{...t}),a.arrangement=s,this.changed())}insertStep(t,n){const a=this.session.song;if(this.songPlay||!this.sections.some(r=>r.id===t))return!1;const s=a.arrangement??[],i=s[n]&&Et(s[n]);return!i&&s.length>=we?(this.notice=`${we} steps is the most.`,this.changed(!1),!1):(i?s[n]={section:t,times:1}:s.splice(Math.min(Math.max(0,n),s.length),0,{section:t,times:1}),a.arrangement=s,this.changed(),!0)}moveStepTo(t,n){const a=this.session.song.arrangement,s=a?.[t];if(!a||!s||this.songPlay)return;const i=Math.min(Math.max(0,n),a.length);i===t||i===t+1||(a.splice(t,1),a.splice(i>t?i-1:i,0,s),this.changed())}duplicateStep(t){const n=this.session.song.arrangement,a=n?.[t];!n||!a||Et(a)||this.songPlay||n.length>=we||(n.splice(t+1,0,{section:a.section,times:a.times}),this.changed())}ownCopyStep(t){const a=this.session.song.arrangement,s=a?.[t],i=s&&this.sections.find(c=>c.id===s.section);if(!a||!s||!i||this.songPlay)return null;const r=this.ensureSections();if(r.length>=rt)return this.notice=`${rt} sections is the most.`,this.changed(!1),null;const l=this.copyOf(i,r);return r.push(l),s.section=l.id,this.changed(),l}jumpToStep(t){const n=this.session.song.arrangement,a=n?.[t];!n||!a||Et(a)||!this.songPlay||(this.songPlay={index:t,left:a.times,fresh:!0},this.stopAt=null,this.selectSection(a.section,!0),this.changed(!1))}clearSection(t){const n=this.sections.find(i=>i.id===t);if(!n)return null;const a=[...n.on],s=[];for(const i of a){if(this.sections.some(c=>c.id!==t&&c.on.includes(i)))continue;const l=this.deletePass(i);l&&s.push(l)}return n.on=[],this.replayChanged(),this.changed(),()=>{for(const r of[...s].reverse())this.restorePass(r.pass,r.index);const i=this.sections.find(r=>r.id===t);i&&(i.on=[...new Set([...a,...i.on])]),this.replayChanged(),this.changed()}}pass(t){return this.session.passes.find(n=>n.id===t)}editPass(t,n){const a=this.pass(t);if(a){if(n.name!==void 0){const s=n.name.replace(/\s+/g," ").trim().slice(0,dt);a.name=s||`Pass ${a.n}`}if(n.kept!==void 0&&(a.kept=n.kept),n.mute!==void 0&&(a.mute=n.mute),n.solo!==void 0&&(a.solo=n.solo),n.volume!==void 0&&(a.volume=Math.min(1,Math.max(0,n.volume))),n.repeat!==void 0&&a.endTick<U(this.session.song)&&(a.repeat=n.repeat),n.shift!==void 0){const s=Math.max(-cs,Math.min(cs,Math.round(n.shift)||0));s?a.shift=s:delete a.shift}n.normalize!==void 0&&Ye(a)&&(a.normalize=n.normalize,this.normalizeUndo=null),n.quantize===null?delete a.quantize:n.quantize&&(a.quantize={...n.quantize}),n.mute!==void 0||n.solo!==void 0||n.repeat!==void 0||n.shift!==void 0?this.replayChanged():(n.volume!==void 0||n.quantize!==void 0||n.normalize!==void 0)&&this.replayChanged(!1),this.changed()}}normalizeVoice(){const t=this.session.passes.filter(Ye),n=new Map(t.map(s=>[s.id,s.normalize]));let a=0;for(const s of t)s.normalize||(s.normalize=!0,a++);return this.normalizeUndo=a?n:null,this.notice=a?`${a} voice ${a===1?"pass":"passes"} normalized.`:"Every voice pass is normalized already.",a&&this.replayChanged(!1),this.changed(a>0),a}get canUndoNormalize(){return!!this.normalizeUndo}undoNormalize(){const t=this.normalizeUndo;if(t){this.normalizeUndo=null;for(const n of this.session.passes){if(!t.has(n.id))continue;const a=t.get(n.id);a===void 0?delete n.normalize:n.normalize=a}this.notice="Normalize undone.",this.replayChanged(!1),this.changed()}}normalizeUndo=null;leaveSection(t){const n=this.session.song,a=ae(n);return!a||!n.sections?.some(s=>s!==a&&s.on.includes(t))||!a.on.includes(t)?null:(a.on.splice(a.on.indexOf(t),1),this.notice="",this.replayChanged(!1),this.changed(),a.id)}returnToSection(t,n){const a=this.session.song.sections?.find(s=>s.id===n);!a||a.on.includes(t)||!this.session.passes.some(s=>s.id===t)||(a.on.push(t),this.replayChanged(!1),this.changed())}deletePass(t){const n=this.session.passes.findIndex(s=>s.id===t);if(n<0)return null;const[a]=this.session.passes.splice(n,1);return this.notice="",this.replayChanged(),this.changed(),a?{pass:a,index:n}:null}restorePass(t,n){const a=this.session.passes;return a.length>=pe||a.some(s=>s.id===t.id)?!1:(a.splice(Math.min(Math.max(0,n),a.length),0,t),this.replayChanged(),this.changed(),!0)}lastMerge=null;mergePasses(t){const n=this.session.passes,a=n.filter(c=>t.includes(c.id)).sort((c,d)=>c.n-d.n);if(a.length<2)return"Tick two or more passes.";const s=a[0];for(const c of a)if(us(c,s,n,this.session.song))return`Pass ${c.n} can't join.`;const i=n.reduce((c,d)=>Math.max(c,d.n),0)+1;let r;try{r=uu(a,this.session.song,i,this.deps.date?.()??new Date)}catch(c){return c instanceof Error?c.message:"These passes can't be merged."}for(const c of this.session.song.sections??[]){if(!c.on.includes(s.id)){c.on=c.on.filter(p=>!t.includes(p));continue}const d=c.on.indexOf(s.id);c.on=c.on.filter(p=>!t.includes(p)),c.on.splice(Math.min(d,c.on.length),0,r.id)}for(let c=n.length-1;c>=0;c--)t.includes(n[c].id)&&n.splice(c,1);n.push(r);const l=Ce(this.session.song,s.id);if(l){const c=l.passes.findIndex(d=>t.includes(d));l.passes=l.passes.filter(d=>!t.includes(d)),l.passes.splice(Math.max(0,c),0,r.id),this.keepTogether(l)}return this.placed.add(r.id),this.lastMerge=r.id,this.notice=`Merged Pass ${Le(a.map(c=>c.n))} into ${r.name}.`,this.replayChanged(),this.changed(),r}splitPass(t){const n=this.session.passes,a=n.findIndex(c=>c.id===t),s=n[a];if(!s?.merged)return null;const i=s.merged.from.map(c=>structuredClone(c));let r=n.reduce((c,d)=>Math.max(c,d.n),0);for(const c of i)n.some(d=>d!==s&&d.n===c.n)&&(c.n=++r),n.some(d=>d.id===c.id)&&(c.id=`${c.id}-s`);n.splice(a,1,...i.sort((c,d)=>c.n-d.n));for(const c of this.session.song.sections??[]){const d=c.on.indexOf(t);d>=0&&c.on.splice(d,1,...i.map(p=>p.id))}const l=Ce(this.session.song,t);l&&l.passes.splice(l.passes.indexOf(t),1,...i.map(c=>c.id));for(const c of i)this.placed.add(c.id);return this.lastMerge===t&&(this.lastMerge=null),this.notice=`${s.name} split back into Pass ${Le(i.map(c=>c.n))}.`,this.replayChanged(),this.changed(),i}retargetPass(t,n){const a=this.pass(t);if(!a||!aa(a)||new Set(a.instruments).size!==1||!n||a.instruments[0]===n)return!1;for(const s of a.events)s.inst=n;return a.instruments=[n],this.replayChanged(),this.changed(),!0}movePasses(t,n,a="after"){const s=this.session.passes;if(t.includes(n)||!s.some(d=>d.id===n))return!1;const i=s.map(d=>d.id).join("|"),r=s.filter(d=>t.includes(d.id));if(!r.length)return!1;const l=s.filter(d=>!t.includes(d.id)),c=l.findIndex(d=>d.id===n)+(a==="after"?1:0);return l.splice(c,0,...r),l.map(d=>d.id).join("|")===i?!1:(s.splice(0,s.length,...l),this.changed(),!0)}get groups(){return this.session.song.groups??[]}groupPasses(t,n){const a=this.session.song,i=this.session.passes.filter(d=>t.includes(d.id));if(!i.length||this.groups.length>=_n)return null;const r=new Set(this.groups.map(d=>d.name));let l=this.groups.length+1;for(;r.has(`Group ${l}`);)l++;const c={id:`g${Date.now().toString(36)}${(++this.groupSerial).toString(36)}`,name:oi(n)||`Group ${l}`,passes:i.map(d=>d.id),open:!0,mute:!1,solo:!1,volume:1};return this.leaveGroups(c.passes),a.groups=[...a.groups??[],c],this.keepTogether(c),this.replayChanged(),this.changed(),c}renameGroup(t,n){const a=this.groups.find(i=>i.id===t),s=oi(n);!a||!s||s===a.name||(a.name=s,this.changed())}setGroupOpen(t,n){const a=this.groups.find(s=>s.id===t);!a||a.open===n||(a.open=n,this.changed())}editGroup(t,n){const a=this.groups.find(s=>s.id===t);a&&(n.mute!==void 0&&(a.mute=n.mute),n.solo!==void 0&&(a.solo=n.solo),n.volume!==void 0&&(a.volume=Math.min(1,Math.max(0,n.volume))),n.mute!==void 0||n.solo!==void 0?this.replayChanged():n.volume!==void 0&&this.replayChanged(!1),this.changed())}ungroup(t){this.session.song;const n=this.groups.find(a=>a.id===t);return n?(this.dropGroup(t),(n.mute||n.solo||n.volume!==1)&&this.replayChanged(),this.changed(),!0):!1}restoreGroup(t){const n=t.passes.filter(s=>this.session.passes.some(i=>i.id===s));if(!n.length||this.groups.some(s=>s.id===t.id)||this.groups.length>=_n)return;this.leaveGroups(n);const a={...t,passes:n};this.session.song.groups=[...this.groups,a],this.keepTogether(a),this.replayChanged(),this.changed()}joinGroup(t,n){const a=this.groups.find(i=>i.id===n),s=t.filter(i=>this.session.passes.some(r=>r.id===i)&&!a?.passes.includes(i));!a||!s.length||(this.leaveGroups(s),a.passes.push(...s),this.replayChanged(),this.changed())}leaveGroup(t){t.some(n=>Ce(this.session.song,n))&&(this.leaveGroups(t),this.replayChanged(),this.changed())}groupSerial=0;leaveGroups(t){for(const n of[...this.groups])n.passes=n.passes.filter(a=>!t.includes(a)),n.passes.length||this.dropGroup(n.id)}dropGroup(t){const n=this.session.song,a=this.groups.filter(s=>s.id!==t);a.length?n.groups=a:delete n.groups}keepTogether(t){const n=this.session.passes,a=n.filter(l=>t.passes.includes(l.id));if(a.length<2)return;const s=n.lastIndexOf(a.at(-1)),i=n.filter((l,c)=>!t.passes.includes(l.id)||c===s),r=i.indexOf(n[s]);i.splice(r,1,...a),n.splice(0,n.length,...i)}splitLoses(t){const n=this.session.passes.find(a=>a.id===t);return!!n&&hu(n)}clearUnkept(){const t=this.session.passes.length,n=this.session.passes.filter(a=>a.kept);return this.session.passes.splice(0,t,...n),this.replayChanged(),this.changed(),t-n.length}newSong(){(this.jamming||this.waiting)&&this.stop();const t=Vr(this.deps.host?.studioTransport?.bpm()??this.session.song.bpm,this.deps.date?.());return t.song.countInBars=this.session.song.countInBars,this.session.song.start&&(t.song.start=this.session.song.start),this.use(t),this.changed(),t}openSession(t){(this.jamming||this.waiting)&&this.stop(),this.use(t),this.changed(!1)}rename(t){const n=t.replace(/\s+/g," ").trim().slice(0,Ws);return!n||n===this.session.name?!1:(this.session.name=n,this.changed(),!0)}use(t){this.session=t,this.rec.song=t.song,this.rec.passes=t.passes,this.rec.forgetUndone(),this.recOn=t.passes.length===0,this.notice="",this.placed=new Set(t.passes.map(n=>n.id)),this.songRec=null,this.songPlay=null,this.songUndo=null,this.stopAt=null}get passCount(){return this.session.passes.length}get maxPasses(){return pe}dispose(){this.stopListening();for(const t of this.offs.splice(0))t();this.deps.host?.metronome?.want(!1),this.listeners.clear()}}function Aa(e,t){let n=t;for(;n<e.length&&Et(e[n]);)n++;return n}function oi(e){return(e??"").replace(/\s+/g," ").trim().slice(0,os)}const hs=e=>{let t=Math.max(0,Math.round(e));const n=[t&127];for(t>>=7;t>0;)n.unshift(t&127|128),t>>=7;return n},$u=e=>[e>>>24&255,e>>>16&255,e>>>8&255,e&255],Sa=e=>[e>>>8&255,e&255],ms=e=>[...new TextEncoder().encode(e)],_t=(e,t)=>[255,e,...hs(t.length),...t];function Yr(e,t){return[...ms(e),...$u(t.length),...t]}function ii(e,t){const n=[];let a=0;for(const s of e)n.push(...hs(s.t-a),...s.b),a=s.t;return n.push(...hs(Math.max(0,t-a)),..._t(47,[])),Yr("MTrk",n)}function ku(e,t,n=0){const a=e.map(r=>({...r,at:Math.max(0,Math.round(r.at)),len:Math.max(1,Math.round(r.len))})).filter(r=>r.at<t).sort((r,l)=>r.at-l.at||r.note-l.note),s=[],i=[];for(let r=0;r<a.length;r++){const l=a[r];let c=Math.min(t,l.at+l.len);for(let p=r+1;p<a.length;p++){const u=a[p];if(u.at>=c)break;if(u.note===l.note){c=Math.max(l.at+1,u.at);break}}const d=Math.max(1,Math.min(127,Math.round(l.vel*127)));s.push({t:l.at,b:[144|n,l.note&127,d],off:!1}),i.push({t:c,note:l.note})}for(const r of i)s.push({t:r.t,b:[128|n,r.note&127,0],off:!0});return s.sort((r,l)=>r.t-l.t||(r.off===l.off?0:r.off?-1:1)).map(({t:r,b:l})=>({t:r,b:l}))}function ri(e,t,n){const a=Math.round(6e7/e.bpm),s=ii([{t:0,b:_t(3,ms(t))},{t:0,b:_t(81,[a>>>16&255,a>>>8&255,a&255])},{t:0,b:_t(88,[e.beatsPerBar,2,24,8])}],e.length),i=n.map((l,c)=>ii([{t:0,b:_t(3,ms(l.name))},...ku(l.notes,e.length,c%16)],e.length)),r=Yr("MThd",[...Sa(1),...Sa(1+n.length),...Sa(e.ppq)]);return Uint8Array.from([...r,...s,...i.flat()])}const Ma=e=>e.replace(/[\\/:*?"<>|]/g," ").replace(/\p{Cc}/gu," ").replace(/\s+/g," ").trim().slice(0,60)||"Untitled",Ut=e=>String(e).padStart(2,"0");function Eu(e){return`${e.getFullYear()}-${Ut(e.getMonth()+1)}-${Ut(e.getDate())} ${Ut(e.getHours())}${Ut(e.getMinutes())}`}function Au(e,t,n={}){return e.knobs?.length?"knob moves (not notes)":Ye(e)?"voice (audio, not notes)":!aa(e)&&!Vs(e)?"no notes":ot(e,t,n)?e.events.some(a=>a.kind===void 0||a.kind==="note")?null:"no notes":dn(e,n)?"muted":"not heard (another pass is soloed)"}const Su=(e,t)=>{const n=e.quantize??t.quantize,a=e.quantize?"":" (the song's)";return!n||n.grid==="off"?`off${a}`:`${n.grid} at ${Math.round(n.strength*100)}%${a}`};function Mu(e,t,n){const a=e.song,s=U(a),i=lt(e.passes,a),r=[...e.passes].sort((x,k)=>x.n-k.n),l=[],c=[];for(const x of r){const k=Au(x,i,a);k?c.push({pass:x,why:k}):l.push(x)}const d=Ma(e.name||"LUPA song"),p=`LUPA ${d} ${Eu(n)}`,u={bpm:a.bpm,beatsPerBar:a.beatsPerBar,ppq:a.ppq,length:s},h=x=>Wr(x,a,Gn(x,a)).events.filter(k=>k.kind===void 0||k.kind==="note"),g=x=>t(x.instruments[0]??""),v=x=>`Pass ${x.n} ${x.name!==`Pass ${x.n}`?`${x.name} `:""}(${g(x)})`,w=(x,k)=>`${Ut(k+1)} ${Ma(x.name===`Pass ${x.n}`?x.name:`Pass ${x.n} ${x.name}`)} (${Ma(g(x))}).mid`,b=[],y=`00 ${d} (all passes).mid`;b.push({name:y,data:ri(u,d,l.map(x=>({name:v(x),notes:h(x)})))}),l.forEach((x,k)=>{b.push({name:w(x,k),data:ri(u,d,[{name:v(x),notes:h(x)}])})});const f=x=>(a.sections??[]).filter(k=>k.on.includes(x.id)).map(k=>k.name).join(", "),m=a.bars,E=m*a.beatsPerBar*60/a.bpm,S=[`LUPA MIDI export: ${e.name||"Untitled song"}`,`Exported ${n.toLocaleString()} from netcomposer.art (LUPA, the Studio's song looper).`,"","THE SONG",`  Tempo        ${a.bpm} BPM`,`  Metre        ${a.beatsPerBar}/4`,`  Length       ${m} bar${m===1?"":"s"} (${E.toFixed(1)} s), one lap from bar 1`,`  Resolution   ${a.ppq} ticks per beat`,"","HOW THE NOTES WERE WRITTEN","  As heard: each pass's quantize, shift, repeats and volume are already applied, so every file plays exactly what","  LUPA plays. Volume is in the note velocities. Tempo and metre are in every file; drop a file at bar 1.","","THE FILES",`  ${y}`,"      Every pass below as its own track (named after the pass and its instrument), for a DAW in one go.",...l.flatMap((x,k)=>{const M=h(x).length,C=x.shift?`, shifted ${x.shift>0?"+":""}${x.shift} bar${Math.abs(x.shift)===1?"":"s"}`:"",P=x.repeat?", repeats to the song's end":"",R=Gn(x,a),L=R!==1?`, volume ${Math.round(R*100)}%`:"",F=f(x);return[`  ${w(x,k)}`,`      ${g(x)} · ${M} note${M===1?"":"s"} · quantize ${Su(x,a)}${C}${P}${L}${x.kept?" · starred":""}${Vs(x)?" · the instrument's own pattern":""}${x.merged?` · merged from Pass ${x.merged.from.map(T=>T.n).join(", ")}`:""}${F?` · sections: ${F}`:""}`]}),"",...c.length?["LEFT OUT",...c.map(({pass:x,why:k})=>`  Pass ${x.n}${x.name!==`Pass ${x.n}`?` (${x.name})`:""}, ${g(x)}: ${k}`),""]:[],"Notes on instruments: NYX and PETRA play pads by note number (as LUPA sent them); ASTRID, OLIVE and copies play pitches.",""];return b.push({name:"README.txt",data:new TextEncoder().encode(S.join(`
`))}),{folder:p,files:b,passes:l,skipped:c}}const Tu=(()=>{const e=new Uint32Array(256);for(let t=0;t<256;t++){let n=t;for(let a=0;a<8;a++)n=n&1?3988292384^n>>>1:n>>>1;e[t]=n>>>0}return e})();function Cu(e){let t=4294967295;for(const n of e)t=Tu[(t^n)&255]^t>>>8;return(t^4294967295)>>>0}function Lu(e,t,n){const a=p=>[p&255,p>>>8&255],s=p=>[p&255,p>>>8&255,p>>>16&255,p>>>24&255],i=n.getHours()<<11|n.getMinutes()<<5|Math.floor(n.getSeconds()/2),r=n.getFullYear()-1980<<9|n.getMonth()+1<<5|n.getDate(),l=[],c=[];for(const p of t){const u=new TextEncoder().encode(`${e}/${p.name}`),h=Cu(p.data),g=l.length,v=[...a(20),...a(2048),...a(0),...a(i),...a(r),...s(h),...s(p.data.length),...s(p.data.length),...a(u.length),...a(0)];l.push(...s(67324752),...v,...u,...p.data),c.push(...s(33639248),...a(20),...v,...a(0),...a(0),...a(0),...s(0),...s(g),...u)}const d=[...s(101010256),...a(0),...a(0),...a(t.length),...a(t.length),...s(c.length),...s(l.length),...a(0)];return Uint8Array.from([...l,...c,...d])}const Js=e=>e==="off"?"Off":e;function Nu(e){const t=e.quantize?.grid??"off";return`Song · ${t==="off"?"off":t}`}function li(e,t){if(e==="song"){const n=t.quantize?.grid??"off";return`Q · Song ${n==="off"?"off":n}`}return`Q ${Js(e)}`}function Jr(e,t=!1){return[{value:"song",label:t?li("song",e):Nu(e)},...ea.map(n=>({value:n,label:t?li(n,e):Js(n)}))]}const Xr=()=>ta.map(e=>({value:String(e),label:`${Math.round(e*100)}%`})),Qr=e=>e.quantize?.grid??"song",Zr=e=>!!e.quantize&&e.quantize.grid!=="off";function el(e,t,n){return n==="song"||!ea.includes(n)?null:{grid:n,strength:e.quantize?.strength??t.quantize?.strength??1}}function tl(e,t){const n=Number(t);return!e.quantize||!ta.includes(n)?null:{grid:e.quantize.grid,strength:n}}const Pu="netcomposer-looper",Se="sessions",Fu="netcomposer.looper.current.v1",zu=500;function qu(e){return new Promise((t,n)=>{const a=e.open(Pu,1);a.onupgradeneeded=()=>{a.result.objectStoreNames.contains(Se)||a.result.createObjectStore(Se,{keyPath:"id"})},a.onsuccess=()=>t(a.result),a.onerror=()=>n(a.error)})}function ci(e){return new Promise((t,n)=>{e.oncomplete=()=>t(),e.onerror=()=>n(e.error),e.onabort=()=>n(e.error)})}function Du(e={}){const t=e.idb===void 0?di(()=>globalThis.indexedDB):e.idb,n=e.local===void 0?di(()=>globalThis.localStorage):e.local,a=e.currentKey??Fu;let s=null;const i=()=>t?(s??=qu(t),s):Promise.reject(new Error("no IndexedDB"));let r=null,l=null,c=Promise.resolve(),d=0;const p=b=>{try{n?.setItem(a,b)}catch{}},u=async b=>{const m=(await i()).transaction(Se,"readonly").objectStore(Se).get(b);return new Promise((E,S)=>{m.onsuccess=()=>E(m.result),m.onerror=()=>S(m.error)})},h=b=>{const y=c.then(async()=>{const m=(await i()).transaction(Se,"readwrite");b(m.objectStore(Se)),await ci(m)});return c=y.catch(()=>{d++}),y.then(()=>!0,()=>!1)},g=async b=>{if(!t||!b)return null;try{const y=await u(b);return y===void 0?null:Ks(y)}catch{return null}},v=b=>{const y=structuredClone(b);c=c.then(async()=>{const m=(await i()).transaction(Se,"readwrite");m.objectStore(Se).put(y),await ci(m),p(y.id)}).catch(()=>{d++})},w=()=>{l&&clearTimeout(l),l=null;const b=r;r=null,b&&v(b)};return{async load(){let b=null;try{b=n?.getItem(a)??null}catch{b=null}return b?g(b):null},get:g,setCurrent:p,async list(){if(!t)return[];w(),await c;let b=[];try{const m=(await i()).transaction(Se,"readonly").objectStore(Se).getAll();b=await new Promise((E,S)=>{m.onsuccess=()=>E(m.result),m.onerror=()=>S(m.error)})}catch{return[]}return Iu(b)},async rename(b,y){const f=fs(y);if(!t||!f)return!1;w(),await c;let m;try{m=await u(b)}catch{return!1}return!m||typeof m!="object"?!1:h(E=>E.put({...m,name:f}))},async remove(b){return t?(r?.id===b&&(l&&clearTimeout(l),l=null,r=null),h(y=>y.delete(b))):!1},async adopt(b){const y=await g(b.id);if(y&&"session"in y&&Bu(y.session,b))return y.session;const f=y===null?structuredClone(b):{...structuredClone(b),id:Ur(),name:fs(`${b.name} (scene)`)||b.name};if(!await h(E=>E.put(f)))throw new Error("not saved");return f},save(b,y=!1){if(r=b,y){w();return}l||(l=setTimeout(w,zu))},async flush(){w(),await c},get failures(){return d}}}function fs(e){return typeof e=="string"?e.replace(/\s+/g," ").trim().slice(0,Ws):""}function Bu(e,t){return JSON.stringify({...e,updatedAt:""})===JSON.stringify({...t,updatedAt:""})}function Iu(e){const t=[];for(const a of e){if(!a||typeof a!="object")continue;const s=a;if(typeof s.id!="string"||!s.id)continue;const i=Ks(a);if("session"in i){const r=i.session;t.push({id:r.id,name:r.name,passes:r.passes.length,bars:r.song.bars,updatedAt:r.updatedAt})}else{const r=s.song;t.push({id:s.id,name:fs(s.name)||"Untitled song",passes:Array.isArray(s.passes)?s.passes.length:0,bars:typeof r?.bars=="number"?r.bars:0,updatedAt:typeof s.updatedAt=="string"?s.updatedAt:"",error:i.error})}}const n=a=>{const s=Date.parse(a.updatedAt);return Number.isNaN(s)?0:s};return t.sort((a,s)=>n(s)-n(a))}const Ru=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];function ju(e,t=new Date){const n=new Date(e),a=n.getTime();if(Number.isNaN(a))return"";const s=t.getTime()-a;if(s>=0&&s<6e4)return"just now";if(s>=0&&s<36e5)return`${Math.floor(s/6e4)} min ago`;const i=`${n.getHours()}:${String(n.getMinutes()).padStart(2,"0")}`,r=d=>new Date(d.getFullYear(),d.getMonth(),d.getDate()).getTime(),l=Math.round((r(t)-r(n))/864e5);if(l===0)return`today ${i}`;if(l===1)return`yesterday ${i}`;const c=`${Ru[n.getMonth()]} ${n.getDate()}`;return n.getFullYear()===t.getFullYear()?c:`${c}, ${n.getFullYear()}`}function Ou(e,t=new Date){const n=[`${e.passes} ${e.passes===1?"pass":"passes"}`,`${e.bars} ${e.bars===1?"bar":"bars"}`],a=ju(e.updatedAt,t);return a&&n.push(a),n.join(" · ")}function di(e){try{return e()??null}catch{return null}}const Hu=4e3;function ie(e,t={},...n){const a=document.createElement(e);for(const[s,i]of Object.entries(t))a.setAttribute(s,i);return a.append(...n),a}function _u(e){const t=ie("button",{type:"button",class:"nc-page-action lp-songs-btn","aria-haspopup":"menu","aria-expanded":"false","aria-controls":"lp-songs","data-lp-id":"songs"},"Songs"),n=ie("div",{class:"lp-songs-list",role:"none"}),a=ie("div",{class:"lp-songs-msg",role:"status"});a.hidden=!0;const s=ie("div",{id:"lp-songs",class:"lp-songs",role:"menu","aria-label":"Songs","data-lp-id":"songs-menu"},n,a,ie("div",{class:"lp-songs-sep",role:"separator"}),ie("div",{class:"lp-songs-note"},e.note)),i=ie("span",{class:"lp-songs-wrap"},t,s);let r=null,l=null;const c=()=>i.hasAttribute("data-open"),d=x=>{a.textContent=x,a.hidden=!x},p=()=>[...n.querySelectorAll(".lp-song-main")],u=x=>x?.closest(".lp-song")??null,h=x=>[...x.querySelectorAll('[role="menuitem"]')],g=(x,k="main")=>{((x?n.querySelector(`.lp-song[data-song="${CSS.escape(x)}"]`):null)?.querySelector(`.lp-song-${k}`)??p()[0]??t).focus({preventScroll:!0})},v=()=>{if(!r)return;clearTimeout(r.timer);const x=n.querySelector(`.lp-song[data-song="${CSS.escape(r.id)}"] .lp-song-delete`);x&&(x.textContent="Delete",x.removeAttribute("data-lp-ask")),r=null};async function w(x){const k=await e.list(),M=e.openId(),C=e.now?.()??new Date;v(),l=null,n.replaceChildren(...k.map(P=>{const R=P.id===M,L=`${Ou(P,C)}${R?" · open":""}${P.error?" · doesn't open":""}`,F=ie("button",{type:"button",role:"menuitem",tabindex:"-1",class:"lp-song-main","data-lp-id":`song-${P.id}`,"aria-label":`${P.name}, ${L}`},ie("span",{class:"lp-song-name"},P.name),ie("span",{class:"lp-song-sub"},L));R&&F.setAttribute("aria-current","true"),F.addEventListener("click",()=>void b(P));const T=ie("button",{type:"button",role:"menuitem",tabindex:"-1",class:"lp-song-act lp-song-rename","data-lp-id":`song-rename-${P.id}`,"aria-label":`Rename ${P.name}`},"Rename");T.addEventListener("click",()=>y(P)),P.error&&(T.disabled=!0);const N=ie("button",{type:"button",role:"menuitem",tabindex:"-1",class:"lp-song-act lp-song-delete","data-lp-id":`song-delete-${P.id}`,"aria-label":`Delete ${P.name}`},"Delete");N.addEventListener("click",()=>void f(P,N));const z=ie("div",{class:"lp-song",role:"none","data-song":P.id},F,ie("span",{class:"lp-song-acts",role:"none"},T,N));return R&&z.setAttribute("data-open",""),z})),k.length||n.append(ie("div",{class:"lp-songs-empty"},"No songs yet.")),x&&g(x.id,x.part)}async function b(x){if(x.id===e.openId()){E(!0);return}const k=await e.open(x.id);if(k){d(k);return}E(!0)}function y(x){const k=n.querySelector(`.lp-song[data-song="${CSS.escape(x.id)}"]`),M=k?.querySelector(".lp-song-main"),C=M?.querySelector(".lp-song-name");if(!k||!M||!C)return;v(),l=x.id;const P=ie("input",{class:"lp-name-input lp-song-input",value:x.name,maxlength:"80","aria-label":"Song name","data-lp-id":`song-name-${x.id}`});P.value=x.name;let R=!1;const L=async F=>{if(R)return;R=!0,l=null;const T=P.value.replace(/\s+/g," ").trim();F&&T&&T!==x.name&&await e.rename(x.id,T),await w({id:x.id,part:"rename"})};P.addEventListener("keydown",F=>{F.stopPropagation(),F.key==="Enter"?(F.preventDefault(),L(!0)):F.key==="Escape"&&(F.preventDefault(),L(!1))}),P.addEventListener("blur",()=>void L(!0)),k.setAttribute("data-renaming",""),k.insertBefore(P,M),P.focus(),P.select()}async function f(x,k){if(r?.id!==x.id){v(),k.textContent="Press again to delete",k.setAttribute("data-lp-ask",""),r={id:x.id,timer:setTimeout(v,Hu)};return}v();const M=p().findIndex(R=>u(R)?.dataset.song===x.id);await e.remove(x.id),await w();const C=p();(C[Math.min(Math.max(M,0),C.length-1)]??t).focus({preventScroll:!0})}async function m(){c()||(i.setAttribute("data-open",""),t.setAttribute("aria-expanded","true"),document.addEventListener("pointerdown",S,!0)),d(""),await w({id:e.openId()})}function E(x=!1){c()&&(v(),i.removeAttribute("data-open"),t.setAttribute("aria-expanded","false"),document.removeEventListener("pointerdown",S,!0),d(""),x&&t.focus({preventScroll:!0}))}function S(x){i.contains(x.target)||E()}return t.addEventListener("click",()=>c()?E():void m()),t.addEventListener("keydown",x=>{(x.key==="ArrowDown"||x.key==="ArrowUp")&&(x.preventDefault(),m().then(()=>{const k=p();(x.key==="ArrowUp"?k[k.length-1]:k[0])?.focus({preventScroll:!0})}))}),s.addEventListener("keydown",x=>{if(l)return;const k=p(),M=document.activeElement,C=u(M),P=k.findIndex(L=>u(L)===C);let R;if(x.key==="ArrowDown")R=k[(P+1)%k.length];else if(x.key==="ArrowUp")R=k[(P-1+k.length)%k.length];else if(x.key==="Home")R=k[0];else if(x.key==="End")R=k[k.length-1];else if(x.key==="ArrowRight"||x.key==="ArrowLeft"){if(!C)return;const L=h(C).filter(N=>!N.disabled),F=L.indexOf(M),T=x.key==="ArrowRight"?1:-1;R=L[Math.min(L.length-1,Math.max(0,F+T))]}else if(x.key==="Escape"){x.preventDefault(),x.stopPropagation(),E(!0);return}else if(x.key==="Tab"){E(!1);return}else return;x.preventDefault(),R?.focus({preventScroll:!0})}),{el:i,button:t,open:m,close:E,isOpen:c,async refresh(){c()&&!l&&await w()}}}const Xs=()=>{try{if(typeof window>"u"||window.parent===window)return null;const e=window.parent.ncStudio;return e&&e.version===1?e:null}catch{return null}};let yt;function Uu(){if(yt!==void 0)return yt;yt=null;try{yt=Xs()?.attach("looper",{instance:1})??null}catch{yt=null}return yt}function Vu(){return Xs()?.countIn??null}function Gu(){return Xs()?.recorder??null}function Wu(){try{const e=window.parent.__NC_LOAD__;return typeof e?.state=="string"?e.state:null}catch{return null}}const Ku="netcomposer.looper.hidden.v1",Yu=50;function $(e,t={},...n){const a=document.createElement(e);for(const[s,i]of Object.entries(t))i!==void 0&&a.setAttribute(s,i);for(const s of n)s!==null&&s!==!1&&a.append(s);return a}const D=e=>({[Qt]:Hs(e)||void 0});function q(e,t,n){const a=$("button",{type:"button",...t},e);return a.addEventListener("click",n),a}function $e(e,t){return $("span",{class:"nc-label",...t?D(t):{}},e)}function Qs(e,t,n,a,s,i=!1){const r=$("div",{class:"nc-seg",role:"radiogroup","aria-label":t,"data-lp-id":e});for(const l of n){const c=q(l.label,{role:"radio","aria-checked":String(l.value===a),"data-lp-id":`${e}-${l.value}`},()=>{l.value!==a&&s(l.value)});c.disabled=i,r.append(c)}return r}function Lt(e,t,n,a,s,i="lp-toggle"){return q(t,{class:i,"aria-pressed":String(n),"data-lp-id":e,...D(a)},s)}function Zs(e,...t){const n=document.activeElement,a=n instanceof HTMLElement&&e.contains(n)?n.dataset.lpId:void 0;e.replaceChildren(...t.filter(s=>!!s)),a&&e.querySelector(`[data-lp-id="${CSS.escape(a)}"]`)?.focus({preventScroll:!0})}function nl(e,t,n){const a=$("div",{class:"lp-body","data-lp-module":e}),s=()=>({id:e,title:t,summary:n(),controls:[{type:"label",id:`${e}-mount`,text:""}]}),i=Up(s(),Ku),r=()=>{const l=i.el.querySelector(`[data-nc-id="${e}-mount"]`);l&&l.nextSibling!==a&&l.after(a)};return r(),{handle:i,mount:a,update(){i.update(s()),r()}}}const W=Uu(),ue=Du({currentKey:W?.storageKey?.("netcomposer.looper.current.v1")}),wt=await ue.load();let al="",gs;wt&&"session"in wt?gs=wt.session:(wt&&"error"in wt&&(al=`Your last song didn't open: ${wt.error}. A new one is started.`),gs=Vr(W?.studioTransport?.bpm()??120));function Ju(){let e=null;try{e=W?.notesSource?.("Lupa")??null}catch{e=null}if(!e)return null;const t=e,n=new Set,a=s=>{n.has(s)||(n.add(s),t.setTarget(s,{role:"chord",on:!0,layer:!0}))};return{send(s,i){a(s),t.send(i,s)},controls(s,i){a(s),t.sendControls(i,s)},laps(s){let i=[];try{i=(W?.notesTargets?.()??[]).filter(r=>r.type==="lucy"&&r.takesNotes).map(r=>r.instance)}catch{i=[]}for(const r of i)a(r),t.sendControls(s,r)},off(s){t.off(s===void 0?"stop":"restart",s)},release(s,i){n.has(s)&&t.release?.(i,s)},restart(){t.restart()}}}const pi="netcomposer.looper.along.v1",A=new xu(gs,{host:W,countIn:Vu(),recorder:Gu(),load:Wu,now:Fl,save:e=>ue.save(e),sink:Ju(),along:{get:()=>{try{return localStorage.getItem(pi)==="1"}catch{return!1}},set:e=>{try{localStorage.setItem(pi,e?"1":"0")}catch{}}}});A.notice=al;addEventListener("pagehide",()=>ue.save(A.session,!0));let en=null;const sl=document.getElementById("app");sl.classList.add("nc","nc-page");Bp();const ol=$("header",{class:"nc-page-hd"},$("div",{},$("h1",{class:"nc-page-title"},$("span",{class:"lp-brand"},"LUPA")," ",$("span",{class:"nc-page-sep"},"/")," LOOPER ",$("span",{class:"nc-page-sep"},"/")," ",$("span",{class:"nc-mono"},"01")),$("p",{class:"nc-page-sub"},"A TRIKI instrument.")),$("div",{class:"nc-page-actions"},eh(),q("New song",{class:"nc-page-action","data-lp-id":"new-song",...D("new-song")},()=>Qu()))),il=$("div",{class:"nc-stack","data-nc-layout":"adjacent","data-lp-stack":""}),rl=$("footer",{class:"lp-foot lp-sub"},$("span",{class:"lp-notice",role:"status"}),$("span",{class:"lp-mono"},"netcomposer.looper.01"));sl.append(ol,$("main",{class:"nc-page-body"},il),rl);let vt=null;function Xu(){return ol.querySelector('[data-lp-id="new-song"]')}function Ta(e){const t=Xu();t&&(t.textContent=e?"Press again for a new song":"New song",t.toggleAttribute("data-lp-ask",e))}function Qu(){if(A.passCount&&!vt){Ta(!0),vt=setTimeout(()=>{vt=null,Ta(!1)},4e3);return}vt&&clearTimeout(vt),vt=null,Ta(!1),ll(),A.notice="New song started. The last one stays in Songs.",I()}function ll(){A.newSong(),Pe=null,de="all"}function Zu(){return/Mac|iPhone|iPad|iPod/i.test(navigator.platform)?"⌘S":"Ctrl+S"}function eh(){return en=_u({list:()=>ue.list(),openId:()=>A.session.id,open:ui,async rename(e,t){e===A.session.id?A.rename(t):await ue.rename(e,t)},async remove(e){if(e===A.session.id){A.jamming&&A.stop(),await ue.flush();const t=(await ue.list()).find(a=>a.id!==e&&!a.error);(t?await ui(t.id):"no song")&&ll(),A.notice="Song deleted."}await ue.remove(e),I()},note:W?`Songs save as you play, in this browser. Save the Studio’s scene (${Zu()}) to keep the open song in the scene file too.`:"Songs save as you play, in this browser."}),en.el}async function ui(e){if(A.jamming)return"Stop jamming to open another song.";await ue.flush();const t=await ue.get(e);return t?"error"in t?`That song doesn't open: ${t.error}.`:(A.openSession(t.session),ue.setCurrent(t.session.id),Pe=null,de="all",A.notice=`“${t.session.name}” is open.`,I(),null):"That song isn't in this browser any more."}function th(){en?.button.setAttribute(Qt,Hs("songs").replace("{name}",A.session.name))}const cl=$("section",{class:"lp-setup","aria-label":"Setup","data-lp-id":"setup"}),Oe=W?.metronome,dl=Cp({id:"click-volume",label:"Click",min:0,max:100,step:1,value:Math.round((Oe?.prefs().volume??.7)*100),format:e=>`${Math.round(e)}%`,onInput:e=>Oe?.set({volume:e/100})});dl.el.setAttribute(Qt,Hs("volume"));Oe?.onChange(()=>I());function He(e,t,n,a,s,i=!1,r){const l=$("select",{class:"nc-select lp-select","aria-label":t,"data-lp-id":e,...r?D(r):{}});for(const c of n){const d=$("option",{value:c.value},c.label);c.value===a&&(d.selected=!0),l.append(d)}return l.disabled=i,l.addEventListener("change",()=>s(l.value)),$("span",{class:"lp-dd"},l)}let Me=null;function nh(e){if(Me===null)return null;const t=e.session.song,n=ae(t),a=n?n.from-1+Me:Me,s=a*t.beatsPerBar*B,i=e.session.passes.filter(d=>d.endTick<s&&d.repeat===void 0),r=i.length?Math.max(...i.map(d=>Math.floor(s/d.endTick))):a/t.bars,l=d=>{const p=Me;Me=null,d&&p&&n?A.setSectionBars(p,d):d&&p&&A.setSong({bars:p,grow:d}),I()},c=i.length;return $("div",{class:"lp-ask",role:"alertdialog","aria-label":"Grow the song","data-lp-id":"grow-ask"},$("span",{class:"lp-ask-title"},n?`Make ${n.name} ${Me} bars? The song grows.`:`Grow to ${Me} bars?`),$("span",{class:"lp-sub"},c?`${c===1?"A pass is":`${c} passes are`} shorter. Repeat ${c===1?"it":"them"} to fill the song, or play ${c===1?"it":"them"} once so the rest is free. Each pass can change later.`:"Your passes keep their place."),q(`Repeat ×${Math.max(2,Math.round(r))}`,{class:"nc-btn lp-ask-main","data-lp-id":"grow-repeat"},()=>l("repeat")),q("Play once",{class:"nc-btn","data-lp-id":"grow-once"},()=>l("once")),q("Cancel",{class:"nc-btn lp-ask-cancel","data-lp-id":"grow-cancel"},()=>l(null)))}function ah(e){const t=e.session.song,n=t.start==="wait",a=!e.startOn,s=a?$("span",{class:"lp-sub","data-lp-id":"start-sub"},"Play starts at once. Count-in and Wait apply when recording."):n?$("span",{class:"lp-sub","data-lp-id":"start-sub"},"Start waits for the first sound from any instrument."):$("span",{class:"lp-sub lp-start-sub","data-lp-id":"start-sub"},t.countInBars?"One bar of clicks first. ":"No count-in: Pass 1 starts with the clock. ",q(t.countInBars?"Off":"On",{class:"lp-loop-off","data-lp-id":"count-in",...D("count-in")},()=>A.setSong({countInBars:t.countInBars?0:1})));return $("div",{class:"lp-field lp-start","data-lp-id":"start-field",...a?{"data-off":""}:{}},$e("Start",a?"start-off":"start"),Qs("start","Start",[{value:"count-in",label:"Count-in"},{value:"wait",label:"Wait"}],n?"wait":"count-in",i=>A.setSong({start:i==="wait"?"wait":"count-in"}),a||e.jamming||e.waiting),s)}function sh(e){return $("div",{class:"lp-field lp-start","data-lp-id":"instruments-field"},$e("Instruments","along"),Qs("instruments","Instruments",[{value:"out",label:"Sit out"},{value:"along",label:"Play along"}],e.along?"along":"out",t=>A.setAlong(t==="along"),!1),$("span",{class:"lp-sub","data-lp-id":"instruments-sub"},e.along?"Every instrument plays its own pattern under the song.":"Only your passes, the click and what you play."))}function oh(e){const t=e.session.song,n=ae(t),a=n?Je(n):0,s=Array.from({length:Hr},(r,l)=>l+1).filter(r=>n?n.from-1+r<=Ge(t.bpm):r<=Ge(t.bpm)&&(!e.locked||r>=t.bars)),i=t.quantize;Zs(cl,$("h3",{class:"lp-section-title"},"Setup"),$("div",{class:"lp-field"},$e("Tempo","tempo"),$("span",{class:"lp-value","data-lp-id":"tempo"},`${t.bpm} BPM`),e.studioBpm?$("span",{class:"lp-sub"},`Studio at ${e.studioBpm}: passes play at the Studio's tempo.`):e.locked?$("span",{class:"lp-sub"},"Locked: the song has passes."):$("span",{class:"lp-sub"},"Follows the Studio.")),$("div",{class:"lp-field"},$e("Length","bars"),He("bars","Bars",s.map(r=>({value:String(r),label:`${r} ${r===1?"bar":"bars"}`})),String(Me??(n?a:t.bars)),r=>{const l=Number(r);n?e.locked&&n.from-1+l>t.bars?(Me=l,I()):A.setSectionBars(l):e.locked&&l>t.bars?(Me=l,I()):A.setSong({bars:l})},e.jamming),nh(e)??$("span",{class:"lp-sub","data-lp-id":"length-text"},n?`${a} ${a===1?"bar":"bars"} · ${_r(a,t.bpm,t.beatsPerBar)} · ${n.name}`:`${t.bars} ${t.bars===1?"bar":"bars"} · ${au(t)}`)),$("div",{class:"lp-field"},$e("Time","metre"),He("metre","Time signature",Us.map(r=>({value:String(r),label:`${r}/4`})),String(t.beatsPerBar),r=>A.setSong({beatsPerBar:Number(r)}),e.jamming||e.locked),$("span",{class:"lp-sub","data-lp-id":"metre-text"},e.locked?"Locked: the song has passes.":`${t.beatsPerBar} beats a bar: Length, the click, Wait, shift and Export MIDI follow it.`)),ah(e),W?.studioTransport?.take?sh(e):null,Oe?$("div",{class:"lp-row lp-toggles"},Lt("metronome","Metronome",Oe.prefs().on,"metronome",()=>Oe.set({on:!Oe.prefs().on}))):null,Oe?dl.el:null,$("div",{class:"lp-pair"},$("label",{class:"lp-field"},$e("Quantize","quantize"),He("quantize","Quantize",ea.map(r=>({value:r,label:Js(r)})),i?.grid??"off",r=>A.setSong({quantize:r==="off"?null:{grid:r,strength:i?.strength??1}}))),$("label",{class:"lp-field"},$e("Strength","strength"),He("strength","Strength",ta.map(r=>({value:String(r),label:`${Math.round(r*100)}%`})),String(i?.strength??1),r=>i&&A.setSong({quantize:{grid:i.grid,strength:Number(r)}}),!i))))}const pl=nl("jam","Jam",()=>{const e=A.view(),t=e.session.song.loop,n=t?`loop ${zt(t)}`:`/ ${e.session.song.bars}`;return e.jamming?`Pass ${e.nextPass} · Bar ${e.bar??"–"} ${n}`:`${A.passCount} / ${pe} passes`});function zt(e){return e.from===e.to?`${e.from}`:`${e.from}–${e.to}`}const ih="http://www.w3.org/2000/svg",H=(e,t)=>{const n=document.createElementNS(ih,e);for(const[a,s]of Object.entries(t))n.setAttribute(a,s);return n},tn=44,bs=2*Math.PI*tn,ul=H("svg",{viewBox:"0 0 100 100","aria-hidden":"true"}),hl=H("circle",{class:"lp-ring-arc",cx:"50",cy:"50",r:String(tn),"stroke-width":"3","stroke-dasharray":`0 ${bs}`,transform:"rotate(-90 50 50)"}),Sn=H("circle",{class:"lp-ring-head",cx:"50",cy:"6",r:"3"}),ml=H("circle",{class:"lp-ring-mark",cx:"50",cy:"6",r:"3.2"});ul.append(H("circle",{class:"lp-ring-track",cx:"50",cy:"50",r:String(tn),"stroke-width":"1"}),hl,Sn,ml);function Xe(e=!1){return $("span",{class:"lp-dot","aria-hidden":"true",...e?{"data-armed":""}:{}})}function We(e){const t=e.recIn;return t?t.bars?`${t.bars} bar${t.bars===1?"":"s"}`:`${t.beats} beat${t.beats===1?"":"s"}`:""}const hi=e=>e.phase==="armed"||e.record&&(e.phase==="idle"||e.phase==="waiting"||e.phase==="count-in"),fl=$("span",{class:"lp-bar","data-lp-id":"bar"},"–"),Mn=$("span",{class:"lp-pass","data-lp-id":"pass"}),rh=$("div",{class:"lp-ring"},ul,$("div",{class:"lp-ring-mid"},fl,Mn));function gl(e){const t=e.lapPos??0;hl.setAttribute("stroke-dasharray",`${t*bs} ${bs}`);const n=t*2*Math.PI;Sn.setAttribute("cx",String(50+tn*Math.sin(n))),Sn.setAttribute("cy",String(50-tn*Math.cos(n))),Sn.style.visibility=e.lapPos===null?"hidden":"visible";const a=e.session.song.loop,s=ae(e.session.song);fl.textContent=e.countIn!==null?String(e.countIn):s?e.sectionAt?`${e.sectionAt.bar} / ${Je(s)}`:`– / ${Je(s)}`:a?e.bar!==null?`${e.bar} · ${zt(a)}`:zt(a):e.bar!==null?`${e.bar} / ${e.session.song.bars}`:`– / ${e.session.song.bars}`;const i=s?e.queued?`→ ${mt(e.session.song,e.queued.section).toUpperCase()}`:s.name.toUpperCase():null,r=i&&(e.phase==="playing"||e.phase==="idle"||e.queued)?i:e.phase==="waiting"?e.record?`WAITING · PASS ${e.nextPass}`:"WAITING":e.phase==="count-in"?"COUNT-IN":e.phase==="playing"?"PLAYING":e.phase==="armed"?e.recIn&&!e.recIn.bars?`IN ${e.recIn.beats}`:`IN ${We(e).toUpperCase()}`:e.phase==="full"?`FULL · ${pe} / ${pe}`:e.phase==="paused"?"PAUSED":e.phase==="recording"?`PASS ${e.nextPass}`:e.jamming?"STARTING":e.record?`PASS ${e.nextPass}`:"PLAY",l=hi(e)&&e.phase!=="count-in",c=`${r}|${e.phase}|${l}`;Mn.dataset.key!==c&&(Mn.dataset.key=c,Mn.replaceChildren(...e.phase==="recording"?[Xe()]:l?[Xe(!0)]:[],r)),ml.style.visibility=hi(e)?"visible":"hidden"}function lh(e){const t=$("div",{class:"nc-seg lp-mode",role:"radiogroup","aria-label":"Play or Record","data-lp-id":"mode"}),n=e.session.passes.length>=pe,a=e.phase==="recording"||e.phase==="paused"||e.phase==="full",s=(i,r,l)=>{const c=$("button",{type:"button",role:"radio","aria-checked":String(i),"data-lp-id":`mode-${r}`,...D(r==="record"&&n&&!i?"mode-full":`mode-${r}`)},...l);return c.addEventListener("click",()=>A.setRecord(r==="record")),r==="record"&&n&&!i&&(c.disabled=!0),c};return t.append(s(!e.record,"play",["Play"]),s(e.record,"record",[...a&&e.record?[Xe()]:e.record?[Xe(!0)]:[],"Record"])),e.voice&&(e.voice.phase==="armed"||e.voice.phase==="recording")?$("div",{class:"lp-mode-box"},t,$("p",{class:"lp-mode-note","data-lp-id":"mode-note"},"For this loop only")):t}function ch(e){const t=(i,r)=>$("p",{class:"lp-sub lp-hint","data-lp-id":"jam-hint"},$("b",{},i),r?` ${r}`:""),n=e.session.song.start==="wait",a=`bar ${e.recBar}`,s=e.voice;return s?.phase==="recording"?t("Recording a voice pass from LUCY.","Back to Play by itself after this loop."):s?.phase==="armed"?t(`A voice pass from LUCY, in ${We(e)||"a moment"}.`,"It records one loop, then Lupa is back in Play."):s?.phase==="starting"?t("A voice pass from LUCY.","Lupa counts in, then records one loop."):e.waiting?e.record?t("Play anything, on any instrument.",`Pass ${e.nextPass} starts on that beat. Press again to cancel.`):t("Play anything, on any instrument.","The loop starts on that beat. Press again to cancel."):e.jamming?e.phase==="playing"?t("Playing. Nothing is recorded.",`Shift+Space records from ${a}.`):e.phase==="armed"?t(`Recording from ${a}, in ${We(e)}.`,"Press Record again to cancel."):e.phase==="recording"?t("Recording every lap.","Play (Shift+Space) stops recording now. This lap is kept."):null:e.session.passes.length?e.record?n?t("Record is on.",`Start waits for the first sound from any instrument. Pass ${e.nextPass} starts on that beat.`):t("Record is on.",e.session.song.countInBars?`Start counts in, then Pass ${e.nextPass} records from ${a}.`:`Start, and Pass ${e.nextPass} records from ${a}.`):t("Play.","Start plays the loop at once. Nothing is recorded. Shift+Space turns Record on."):n?$("p",{class:"lp-sub lp-hint","data-lp-id":"jam-hint"},`Start waits for the first sound from any instrument. Pass ${e.nextPass} starts on that beat.`):null}function dh(e){const t=e.session.song.start==="wait",n=q(e.waiting?"WAITING":e.jamming?"STOP":"START",{class:e.waiting?"nc-btn lp-big lp-waiting":"nc-btn lp-big","data-lp-id":"jam",...D(e.waiting?"waiting":e.jamming?"stop":t&&e.startOn?"jam-wait":"jam"),...e.jamming||e.waiting?{}:{"data-jam":""},...e.waiting?{"aria-pressed":"true"}:{}},()=>A.toggle());n.disabled=!W;const a=q("UNDO",{class:"nc-btn","data-lp-id":"undo",...D("undo")},()=>A.undo());a.disabled=!e.lapHasNotes&&!A.passCount;const s=q("REDO",{class:"nc-btn","data-lp-id":"redo",...D("redo")},()=>A.redo());s.disabled=!e.canRedo,gl(e);const i=e.session.song.loop,r=e.pendingLoop,l=r!==void 0?$("p",{class:"lp-sub","data-lp-id":"loop-next"},r?`Loop ${zt(r)} from the next lap.`:"Loop off from the next lap."):null,c=i&&r===void 0?$("div",{class:"lp-loop-line"},$("span",{},`Loop ${zt(i)}`),q("Off",{class:"lp-loop-off","data-lp-id":"loop-off",...D("loop-off")},()=>A.setLoop(null))):null;Zs(pl.mount,$("div",{class:"lp-jam-stack"},rh,lh(e),n,$("div",{class:"lp-two"},a,s),c,l,W?ch(e):$("p",{class:"lp-sub"},"Open Lupa inside the Studio to jam.")),cl)}const K=nl("passes","Passes",()=>`${A.passCount} / ${pe}`);let Pe=null,de="all",tt=!1,_=[],se=[];const nn="button, input, select, textarea, a, label, [role='slider'], [role='checkbox'], .lp-sheet";let qt="";function ht(){_=[],se=[],qt=""}function ph(){return _.map(e=>A.session.passes.find(t=>t.id===e)).filter(e=>!!e)}function uh(e,t,n){const a=t.shiftKey||t.metaKey||t.ctrlKey||n&&_.length>0,s=_.includes(e.id);a?_=s?_.filter(i=>i!==e.id):[..._,e.id]:_=s&&_.length===1?[]:[e.id],a||(se=[]),se=se.filter(i=>bl(i).every(r=>_.includes(r))),qt="",I()}function bl(e){const t=(A.session.song.groups??[]).find(n=>n.id===e);return t?t.passes.filter(n=>A.session.passes.some(a=>a.id===n)):[]}function hh(e,t,n){const a=t.shiftKey||t.metaKey||t.ctrlKey||n&&(_.length>0||se.length>0),s=bl(e),i=se.includes(e);a?(se=i?se.filter(r=>r!==e):[...se,e],_=i?_.filter(r=>!s.includes(r)):[..._,...s.filter(r=>!_.includes(r))]):i&&se.length===1&&_.length===s.length?ht():(se=[e],_=[...s]),qt="",I()}function mh(){const e=(A.session.song.groups??[]).filter(a=>se.includes(a.id)).map(a=>structuredClone(a));if(!e.length)return;for(const a of e)A.ungroup(a.id);Ke&&e.some(a=>a.id===Ke)&&(Ke=null),ht(),X?.close();const t=e.map(a=>`“${a.name}”`),n=Ne({message:`Ungrouped ${Le(t)}.`,actionLabel:"Undo",onAction:()=>{for(const a of e)A.restoreGroup(a)},anchor:K.mount});n.el.setAttribute("data-lp-id","ungroup-toast"),X=n,I()}function fh(){const e=A.mergePasses(_);if(typeof e=="string"){qt=e,I();return}const t=e.merged?.from.map(a=>a.n)??[];ht(),X?.close();const n=Ne({message:`Merged Pass ${Le(t)} into ${e.name}.`,actionLabel:"Undo",onAction:()=>A.splitPass(e.id),anchor:K.mount});n.el.setAttribute("data-lp-id","merge-toast"),X=n}function gh(){const e=A.groupPasses(_);e&&(ht(),yl(e.id))}function yl(e){Ke=e,Tn=null,ys=!0,I()}let Ke=null,Tn=null,ys=!1,xn={at:0,bar:0};const wl={"astrid-synth":"ASTRID",nyx:"NYX",lucy:"LUCY","petra-rhythm":"PETRA","olive-bass":"OLIVE"},De={"astrid-synth":{token:"astrid",noun:["note","notes"]},nyx:{token:"nyx",noun:["hit","hits"]},lucy:{token:"lucy",noun:["take","takes"]},"petra-rhythm":{token:"petra",noun:["hit","hits"]},"olive-bass":{token:"olive",noun:["note","notes"]}},Ee=e=>e.split("#")[0]??e,bh=e=>De[Ee(e)]?.noun[0]==="hit",eo=e=>e.kind===void 0||e.kind==="note";function me(e){const[t=e,n]=e.split("#"),a=wl[t]??t.toUpperCase();return n?`${a} ${n}`:a}function sa(e,t){const[n=e,a]=e.split("#"),s=wl[n]??n.toUpperCase();if(!a||!t.has(n))return s;const i=(((Number(a)||2)-2)%4+4)%4;return $("span",{},s,$("span",{class:"lp-copy","data-copy":String(i+2)},` ${a}`))}function vl(e){const t=new Map;for(const n of e){const a=Ee(n);t.set(a,(t.get(a)??new Set).add(n))}return new Set([...t].filter(([,n])=>n.size>1).map(([n])=>n))}let oa=new Set;function yh(e,t){const n=new Map;for(const s of e.events)s.inst===t&&eo(s)&&s.name&&n.set(s.name,(n.get(s.name)??0)+1);const a=[...n].sort((s,i)=>i[1]-s[1]).map(([s])=>s);return a.length?a.length===1?a[0]:`${a[0]} +${a.length-1}`:""}function ws(e,t){let n=0,a=0,s=0;for(const d of e.events)d.inst===t&&(d.kind==="slot"?a++:d.kind==="take"?s++:eo(d)&&n++);const[i,r]=De[Ee(t)]?.noun??["note","notes"],l=[];s&&l.push(s===1?"voice":`${s} takes`);const c=s?Or(e):null;return s&&e.normalize&&l.push(c===null?"normalized":vs(c)),n&&l.push(`${n} ${n===1?i:r}`),a&&l.push(`${a} slot ${a===1?"change":"changes"}`),l.join(" · ")||"nothing"}const pn=new Map,wh=1;function un(e,t){const n=t.bars,a=B,s=U(t),i=Mt(e,t),r=Tt(e,t),l=i.length>1?e.endTick:s,c=L=>r&&L+r>=l?L+r-l:L+r,d=t.loop,p=t.beatsPerBar,u=d?(d.from-1)*p*B:0,h=d?d.to*p*B:s,g=(L,F)=>(F>0?.45:1)*(L>=u-Zt&&L<h?1:.35),v=1e3,w=34,b=H("svg",{class:"lp-strip",viewBox:`0 0 ${v} ${w}`,preserveAspectRatio:"none",role:"img","aria-label":`${e.name} across the loop`});d&&b.append(H("rect",{class:"lp-strip-loop",x:String(u/s*v),y:"0",width:String((h-u)/s*v),height:String(w)}));const y=n*p;for(let L=1;L<y;L++){const F=String(L*v/y);L%p!==0&&n>8||b.append(L%p===0?H("line",{class:n>8&&L%(4*p)===0?"lp-strip-bar lp-strip-bar4":"lp-strip-bar",x1:F,x2:F,y1:"0",y2:String(w)}):H("line",{class:"lp-strip-beat",x1:F,x2:F,y1:String(w/2-2),y2:String(w/2+2)}))}const f=e.events.filter(eo),m=[],E=a/4*wh,S=new Set(f.filter(L=>bh(L.inst)).map(L=>L.inst)),x=new Map,k=[...new Set(f.filter(L=>S.has(L.inst)).map(L=>L.note))].sort((L,F)=>F-L);k.length>=2&&k.length<=4&&k.forEach((L,F)=>x.set(L,F));const M=f.filter(L=>!S.has(L.inst)).map(L=>L.note);let C=Math.min(...M)-2,P=Math.max(...M)+2;if(P-C<12){const L=(P+C)/2;C=L-6,P=L+6}for(const L of i)for(const F of f){const T=L+c(F.at);if(T>=s||F.at>=e.endTick)continue;const N=T/s*v,z=((.35+.65*F.vel)*g(T,L)).toFixed(2);if(S.has(F.inst)){const j=x.get(F.note);let O,oe;if(j===void 0){const V=4+F.vel*9;O=w/2-V,oe=w/2+V}else{const V=6+j*(w-12)/Math.max(1,x.size-1);O=V-3,oe=V+3}b.append(H("line",{class:"lp-strip-hit",x1:N.toFixed(1),x2:N.toFixed(1),y1:O.toFixed(1),y2:oe.toFixed(1),"stroke-opacity":z})),m.push(T/s,Math.min(1,(T+E)/s))}else{const j=Math.min(s,T+Math.max(1,F.len))/s*v,O=(4+(1-(F.note-C)/(P-C))*(w-8)).toFixed(1);b.append(H("line",{class:"lp-strip-note",x1:N.toFixed(1),x2:Math.max(N+.1,j-2).toFixed(1),y1:O,y2:O,"stroke-opacity":z})),m.push(T/s,Math.min(1,(T+Math.max(E,F.len))/s))}}const R=L=>r?[{base:L+r,lo:L,hi:L+l},{base:L+r-l,lo:L,hi:L+l}]:[{base:L,lo:L,hi:s}];for(const L of i)for(const F of R(L))for(const T of e.events){if(T.kind!=="take")continue;const N=F.base+T.at,z=Math.min(s,N+T.len,F.base+e.endTick,F.hi),j=Math.max(N,F.lo);if(j>=s||z<=j)continue;const O=j/s*v,oe=z/s*v,V=e.normalize&&typeof T.normDb=="number"?T.normDb/60:0,te=(T.peaks?.length?T.peaks:[.35,.35]).map(Ae=>V?Math.max(0,Math.min(1,Ae+V)):Ae),le=Math.floor((j-N)/T.len*(te.length-1)),ce=Math.ceil((z-N)/T.len*(te.length-1)),Q=te.slice(Math.max(0,le),Math.max(le+2,ce+1)),Y=Q.length>=2?Q:[.35,.35],ft=Y.length,It=w/2,gt=Ae=>Math.max(.6,Ae*(w/2-2)),bt=Y.map((Ae,jt)=>[O+(oe-O)*jt/Math.max(1,ft-1),gt(Ae)]),Rt=bt.map(([Ae,jt])=>`${Ae.toFixed(1)},${(It-jt).toFixed(1)}`),Pl=[...bt].reverse().map(([Ae,jt])=>`${Ae.toFixed(1)},${(It+jt).toFixed(1)}`);b.append(H("path",{class:"lp-strip-voice",d:`M${Rt.join(" L")} L${Pl.join(" L")} Z`,opacity:g(j,L).toFixed(2)})),m.push(j/s,Math.min(1,(j+T.len)/s))}for(const L of i)for(const F of e.events){if(F.kind!=="slot"||L+c(F.at)>=s)continue;const T=((L+c(F.at))/s*v).toFixed(1);b.append(H("line",{class:"lp-strip-slot",x1:T,x2:T,y1:"0",y2:String(w)}))}if(e.endTick<s&&!e.repeat){const L=(c(e.endTick)/s*v).toFixed(1);b.append(H("line",{class:"lp-strip-end",x1:L,x2:L,y1:"8",y2:String(w-8)}))}return pn.set(e.id,Float32Array.from(m)),b}function Ca(e){if(e.length<=6)return e;const[t=e,n]=e.split(" ");return n?`${t.slice(0,6)} ${n.slice(0,3)}`:t.slice(0,3)}function xl(e){const[t,n]=e;return t?n?e.length===2?`${Ca(t.label)} + ${Ca(n.label)}`:`${Ca(t.label)} + ${e.length-1}`:t.label:""}function vh(e){const t=e.knobs??[],n=$("span",{class:"lp-knob-tag","aria-label":`Knobs: ${t.map(s=>s.label).join(", ")}`,...D("knob-pass")},xl(t)),a=H("svg",{viewBox:"0 0 10 10","aria-hidden":"true"});return a.append(H("circle",{cx:"5",cy:"5",r:"4",fill:"none",stroke:"currentColor"}),H("line",{x1:"5",y1:"5",x2:"5",y2:"1.5",stroke:"currentColor"})),n.prepend(a),n}function xh(e){const[t,n]=e.split("#");return`${(t??e).toUpperCase()}${n?` ${n}`:""}`}function $l(){const e=$("span",{class:"lp-knob-tag lp-pattern-tag","data-lp-pattern":"",...D("pattern-pass")},"Pattern"),t=H("svg",{viewBox:"0 0 10 10","aria-hidden":"true"});return t.append(H("rect",{x:"0.5",y:"0.5",width:"4",height:"4",fill:"currentColor"}),H("rect",{x:"5.5",y:"0.5",width:"4",height:"4",fill:"none",stroke:"currentColor"}),H("rect",{x:"0.5",y:"5.5",width:"4",height:"4",fill:"none",stroke:"currentColor"}),H("rect",{x:"5.5",y:"5.5",width:"4",height:"4",fill:"currentColor"})),e.prepend(t),e}function kl(e,t,n){const a=un({...e,events:[]},t),s=1e3,i=34,r=U(t),l=Mt(e,t),c=Tt(e,t),d=l.length>1?e.endTick:r,p=g=>((1-g)*(i-4)+2).toFixed(1),u=g=>(g/r*s).toFixed(1);a.setAttribute("aria-label",`${xl(e.knobs??[])} across the loop`),n&&a.append(H("rect",{class:"lp-strip-hand",x:(n.from*s).toFixed(1),y:"0",width:(Math.max(0,n.to-n.from)*s).toFixed(1),height:String(i)}));const h=[];if((e.knobs??[]).forEach((g,v)=>{const w=xe(g),b=e.events.filter(k=>k.kind==="param"&&xe(k)===w&&k.at<e.endTick),y=k=>c&&k+c>=d?k+c-d:k+c,f=k=>{let M=l.length>1?k-Math.floor(k/d)*d:k;if(M-=c,M<0&&(M+=d),M>=e.endTick)return null;let C=g.base;for(const P of b){if(P.at>M)break;C=P.value}return C},m=new Set([0,r]);for(const k of l){m.add(k),m.add(Math.min(r,k+d)),m.add(Math.min(r,k+e.endTick)),m.add(k+y(0));for(const M of b)m.add(k+y(M.at))}const E=[...m].filter(k=>k>=0&&k<=r).sort((k,M)=>k-M),S=[];let x=[];for(let k=0;k<E.length-1;k++){const M=E[k],C=E[k+1];if(C<=M)continue;const P=f(M);if(P===null){x.length&&S.push(x),x=[];continue}x.push([M,P],[C,P])}x.length&&S.push(x);for(const k of S){if(k.length<2)continue;const M=k.map(([C,P])=>`${u(C)},${p(P)}`).join(" ");v===0&&a.append(H("polygon",{class:"lp-strip-area",points:`${u(k[0][0])},${i} ${M} ${u(k.at(-1)[0])},${i}`})),a.append(H("polyline",{class:`lp-strip-curve${v?" lp-strip-curve-2":""}`,points:M}))}for(const k of b)for(const M of l){const C=M+(k.at+c)%d;h.push(C/r,Math.min(1,(C+B/4)/r))}}),e.endTick<r&&!e.repeat){const g=((c&&e.endTick+c>=d?e.endTick+c-d:e.endTick+c)/r*s).toFixed(1);a.append(H("line",{class:"lp-strip-end",x1:g,x2:g,y1:"8",y2:String(i-8)}))}return pn.set(e.id,Float32Array.from(h)),a}function _e(e){if(e<=0)return"−∞ dB";const t=20*Math.log10(e);return t>-.05?"0.0 dB":`−${Math.abs(t).toFixed(1)} dB`}function vs(e){const t=Math.round(e*10)/10;return`${t>0?"+":t<0?"−":""}${Math.abs(t).toFixed(1)} dB`}const Qe={loop:"M17 2l3 3-3 3M4 11V9a4 4 0 0 1 4-4h12M7 22l-3-3 3-3M20 13v2a4 4 0 0 1-4 4H4",star:"M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.8L12 16.8l-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z",trash:"M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13M10 11v6M14 11v6",earlier:"M15 6l-6 6 6 6",later:"M9 6l6 6-6 6",folder:"M3 6.5h6l2 2h10v10.5H3z",fold:"M6 9l6 6 6-6"};function an(e){const t=H("svg",{class:"lp-icon",viewBox:"0 0 24 24","aria-hidden":"true"});return t.append(H("path",{d:e})),t}function Kn(e,t,n,a,s){const i=q("",{class:"lp-icon-btn","aria-label":t,"data-lp-id":e,...a},s);return i.append(an(n)),i}let X=null;function $h(e){Pe===e.id&&(Pe=null);const t=A.leaveSection(e.id);if(t){const s=A.sections.find(r=>r.id===t)?.name??"this section";X?.close();const i=Ne({message:`${e.name} removed from ${s}`,actionLabel:"Undo",onAction:()=>A.returnToSection(e.id,t),anchor:K.mount});i.el.setAttribute("data-lp-id","delete-toast"),X=i;return}const n=A.deletePass(e.id);if(!n)return;X?.close();const a=Ne({message:`${n.pass.name} deleted`,actionLabel:"Undo",onAction:()=>A.restorePass(n.pass,n.index),anchor:K.mount});a.el.setAttribute("data-lp-id","delete-toast"),X=a}function kh(e){let t=[];try{t=(W?.notesTargets?.()??[]).filter(n=>n.takesNotes&&De[Ee(n.instance)]&&Ee(n.instance)!=="lucy").map(n=>n.instance)}catch{t=[]}return t.includes(e)||t.unshift(e),t}function Eh(e,t,n){const a=$("span",{class:"lp-inst lp-retarget",role:"button",tabindex:"0","aria-haspopup":"listbox","aria-label":`${e.name} plays on ${me(t)}. Change`,"data-inst":De[Ee(t)]?.token??"","data-lp-id":`target-${e.id}`,...D("retarget")},sa(t,oa),$("span",{class:"lp-retarget-dd","aria-hidden":"true"},"▾")),s=i=>{i.preventDefault(),i.stopPropagation();const r=a.closest(".lp-pass-row");if(!r)return;const l=$("select",{class:"lp-retarget-pick","data-lp-id":`target-pick-${e.id}`,"aria-label":"Plays on"});for(const u of n){const h=$("option",{value:u},me(u));u===t&&(h.selected=!0),l.append(h)}const c=a.getBoundingClientRect(),d=r.getBoundingClientRect();l.style.left=`${c.left-d.left}px`,l.style.top=`${c.bottom-d.top}px`,r.append(l);const p=()=>l.remove();l.addEventListener("change",()=>{const u=l.value;p(),u!==t&&Ah(e,t,u)}),l.addEventListener("blur",()=>setTimeout(p,250)),l.focus();try{l.showPicker?.()}catch{}};return a.addEventListener("click",s),a.addEventListener("keydown",i=>{(i.key==="Enter"||i.key===" ")&&s(i)}),a}function Ah(e,t,n){if(!A.retargetPass(e.id,n))return;X?.close();const a=Ne({message:`${e.name} plays on ${me(n)}`,actionLabel:"Undo",onAction:()=>A.retargetPass(e.id,t),anchor:K.mount});a.el.setAttribute("data-lp-id","target-toast"),X=a}function mi(e,t,n=null){const a=A.session.song,s=Wn(e),i=a.beatsPerBar*a.ppq,r=Pe===e.id,l=[...new Set(e.instruments)],c=q("",{class:"lp-pass-name","data-lp-id":`name-${e.id}`,"aria-expanded":String(r)},()=>{Pe=r?null:e.id,I()}),d=$("span",{class:"lp-pass-line"},$("span",{class:"lp-pass-title"},e.name)),p=l.length===1&&aa(e)?kh(l[0]):[];for(const S of l)d.append(p.length>1?Eh(e,S,p):$("span",{class:"lp-inst","data-inst":De[Ee(S)]?.token??"",title:me(S)},sa(S,oa)));const u=[];for(const S of l){const x=yh(e,S);u.push(x?`${x} · ${ws(e,S)}`:ws(e,S))}l.length||u.push("Empty"),e.merged&&u.push(`from ${e.merged.from.map(S=>S.n).join(", ")}`),e.mute&&u.push("muted");const h=s?$("span",{class:"lp-pass-sub lp-knob-sub"},vh(e),e.mute?$("span",{},"Muted"):null,n?$("span",{class:"lp-hand-note",...D("you-have-it")},"you have it"):null):e.pattern?$("span",{class:"lp-pass-sub lp-knob-sub"},$("span",{class:"lp-pass-sub-text"},[...e.via?[`from ${xh(e.via)}`]:[],...u].join(" · ")),$l()):$("span",{class:"lp-pass-sub"},u.join(" · "));c.append($("span",{class:"lp-now","aria-hidden":"true"}),$("span",{class:"lp-pass-text"},d,h));const g=$("input",{type:"range",class:"lp-fader",min:"0",max:"100",step:"1","aria-label":`${e.name} level`,"data-lp-id":`vol-${e.id}`,...D("pass-volume")});g.value=String(Math.round(e.volume*100));const v=$("span",{class:"lp-db","data-lp-id":`db-${e.id}`},_e(e.volume));g.style.setProperty("--lp-fill",`${g.value}%`),g.setAttribute("aria-valuetext",_e(e.volume)),g.addEventListener("input",()=>{const S=Number(g.value)/100;v.textContent=_e(S),g.style.setProperty("--lp-fill",`${g.value}%`),g.setAttribute("aria-valuetext",_e(S)),A.editPass(e.id,{volume:S})});const w=$("div",{class:"lp-ms-pair"},Lt(`mute-${e.id}`,"M",e.mute,"mute",()=>A.editPass(e.id,{mute:!e.mute}),"lp-ms lp-ms-m"),Lt(`solo-${e.id}`,"S",e.solo,"solo",()=>A.editPass(e.id,{solo:!e.solo}),"lp-ms lp-ms-s"));if(w.querySelector(".lp-ms-m")?.setAttribute("aria-label",`Mute ${e.name}`),w.querySelector(".lp-ms-s")?.setAttribute("aria-label",`Solo ${e.name}`),Ye(e)){const S=Lt(`normalize-${e.id}`,"N",!!e.normalize,"normalize",()=>A.editPass(e.id,{normalize:!e.normalize}),"lp-ms lp-ms-n");S.setAttribute("aria-label",`Normalize ${e.name}`),w.append(S)}const b=Kn(`star-${e.id}`,e.kept?`Unstar ${e.name}`:`Star ${e.name}`,Qe.star,{"aria-pressed":String(e.kept),...D("star")},()=>A.editPass(e.id,{kept:!e.kept})),y=Kn(`delete-${e.id}`,`Delete ${e.name}`,Qe.trash,D("delete"),()=>$h(e)),f=$("div",{class:"lp-pass-row","data-lp-pass":e.id,...dn(e,a)?{"data-muted":""}:{},...t&&!na(e,a)?{"data-quiet":""}:{},...r?{"data-open":""}:{}},c,$("div",{class:"lp-tools"},Lh(e,a),Nh(e,a),w,$("div",{class:"lp-acts"},b,y)),$("div",{class:"lp-strip-box"},s?kl(e,a,n):un(e,a),$("span",{class:"lp-head","aria-hidden":"true"})),s?$("div",{class:"lp-play"},$("div",{class:"lp-q","data-none":"","aria-hidden":"true"}),$("div",{class:"lp-vol","data-knob":"","aria-hidden":"true"})):$("div",{class:"lp-play"},Th(e,a),$("div",{class:"lp-vol"},g,v)));n&&f.setAttribute("data-hand",De[Ee(l[0]??"")]?.token??"");const m=ae(a);_.includes(e.id)&&f.setAttribute("data-picked","");let E=!1;if(f.addEventListener("pointerdown",S=>{E=S.pointerType==="touch"}),f.addEventListener("mousedown",S=>{(S.shiftKey||S.metaKey||S.ctrlKey)&&(S.target.closest(nn)||(S.preventDefault(),getSelection()?.removeAllRanges()))}),f.addEventListener("click",S=>{S.target.closest(nn)||uh(e,S,E)}),m){const S=m.on.includes(e.id);f.setAttribute("data-sec",""),S||f.setAttribute("data-sec-off",""),f.prepend(q("",{class:"lp-sec-in",role:"checkbox","aria-checked":String(S),"aria-label":`${e.name} in ${m.name}`,"data-lp-id":`in-${e.id}`,...D("in-section")},()=>A.setInSection(e.id,!S)))}if(r){const S=new Set;for(const M of e.events)S.add(Math.floor(M.at/i));const x=$("div",{class:"lp-bars",style:`--lp-bars: ${a.bars}`});for(let M=0;M<a.bars;M++)x.append($("span",S.has(M)?{"data-on":""}:{},String(M+1)));const k=$("input",{class:"lp-name-input",value:e.name,maxlength:"40","aria-label":"Pass name","data-lp-id":`rename-${e.id}`});k.addEventListener("change",()=>A.editPass(e.id,{name:k.value})),f.append($("div",{class:"lp-sheet"},k,$("span",{class:"lp-sub"},e.merged?`${e.events.length} events · merged ${new Date(e.merged.at).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})} from Pass ${Le(e.merged.from.map(M=>M.n))}`:`${e.events.length} events · recorded ${new Date(e.recordedAt).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"})}`),$("span",{class:"lp-sub"},s?`Moves ${l.map(me).join(" and ")}'s ${(e.knobs??[]).map(M=>M.label).join(", ")}. Muted, they go back where they were.`:`Plays through ${l.map(me).join(" and ")||"its instrument"}'s current sound.`),e.merged?Sh(e):null,s?null:Ch(e,a),Ye(e)?Mh(e):null,x))}return f}function Sh(e){const t=e.merged?.from??[],n=A.splitLoses(e.id),a=q(`SPLIT INTO ${t.length} PASSES`,{class:"nc-btn lp-clear","data-lp-id":`split-${e.id}`,...D("split")},()=>{Pe=null,A.splitPass(e.id)});return $("div",{class:"lp-row lp-split"},a,$("span",{class:"lp-sub","data-lp-id":`split-note-${e.id}`},`Brings back Pass ${Le(t.map(s=>s.n))} as they were. ${e.name} goes.${n?` Changes made to ${e.name} since the merge are lost.`:""}`))}function Mh(e){const t=Or(e),n=e.events.find(s=>s.kind==="take"),a=n&&n.kind==="take"&&typeof n.normDb=="number"?n.normDb:null;return $("div",{class:"lp-pair lp-sheet-norm","data-lp-id":`norm-${e.id}`},$("div",{class:"lp-field"},$e("Normalize","pass-normalize"),Qs(`pass-normalize-${e.id}`,"Normalize",[{value:"on",label:"On"},{value:"off",label:"Off"}],e.normalize?"on":"off",s=>A.editPass(e.id,{normalize:s==="on"}))),$("div",{class:"lp-field"},$e("Gain","pass-normalize-gain"),$("span",{class:"lp-value","data-lp-id":`norm-gain-${e.id}`},e.normalize?t!==null?vs(t):"LUCY's level":"As recorded"),$("span",{class:"lp-sub"},e.normalize?"To the voice level (−16 dB loudness); peaks stay under −3 dB.":a!==null?`On would add ${vs(a)}.`:"On plays it at the voice level.")))}function Th(e,t){const a=[He(`pq-${e.id}`,`${e.name} quantize`,Jr(t,!0),Qr(e),s=>A.editPass(e.id,{quantize:el(e,t,s)}),!1,"pass-quantize")];if(Zr(e)&&e.quantize){const s=He(`ps-${e.id}`,`${e.name} strength`,Xr(),String(e.quantize.strength),i=>{const r=tl(e,i);r&&A.editPass(e.id,{quantize:r})},!1,"pass-strength");a.push(s)}return $("div",{class:"lp-q",role:"group","aria-label":`${e.name} quantize`,...e.quantize?{"data-own":""}:{}},...a)}function Ch(e,t){const n=Zr(e)&&e.quantize?e.quantize:null;return $("div",{class:"lp-pair lp-sheet-q"},$("label",{class:"lp-field"},$e("Quantize","pass-quantize"),He(`sq-${e.id}`,`${e.name} quantize`,Jr(t),Qr(e),a=>A.editPass(e.id,{quantize:el(e,t,a)}))),$("label",{class:"lp-field"},$e("Strength","pass-strength"),He(`ss-${e.id}`,`${e.name} strength`,Xr(),String(e.quantize?.strength??t.quantize?.strength??1),a=>{const s=tl(e,a);s&&A.editPass(e.id,{quantize:s})},!n)))}function Lh(e,t){const n=e.shift??0,a=nu(e,t),s=d=>`${Math.abs(d)} ${Math.abs(d)===1?"bar":"bars"}`,i=d=>A.editPass(e.id,{shift:Math.max(-a,Math.min(a,n+d))}),r=Kn(`shift-earlier-${e.id}`,`Move ${e.name} a bar earlier`,Qe.earlier,n<=-a?{disabled:""}:{},()=>i(-1)),l=Kn(`shift-later-${e.id}`,`Move ${e.name} a bar later`,Qe.later,n>=a?{disabled:""}:{},()=>i(1)),c=n===0?"0":n>0?`+${n}`:`−${-n}`;return $("div",{class:"lp-shift",role:"group","aria-label":n===0?`${e.name}: where it was played`:`${e.name}: ${s(n)} ${n>0?"later":"earlier"}`,...n?{"data-moved":""}:{},...D("shift")},r,$("span",{class:"lp-shift-n","data-lp-id":`shift-${e.id}`,"aria-hidden":"true"},c),l)}function Nh(e,t){const n=U(t);if(e.endTick>=n)return $("span",{class:"lp-repeat-none","aria-hidden":"true"});const a=Math.ceil(n/e.endTick),s=!!e.repeat,i=Math.round(e.endTick/(t.beatsPerBar*B)),r=q(s?`×${a}`:"once",{class:"lp-repeat","aria-pressed":String(s),"aria-label":s?`${e.name} repeats every ${i} ${i===1?"bar":"bars"}; press to play it once`:`${e.name} plays once; press to repeat it`,"data-lp-id":`repeat-${e.id}`,...D("repeat")},()=>A.editPass(e.id,{repeat:!s}));return s&&r.prepend(an(Qe.loop)),r}const Ph=24;let La=null;function Fh(e,t){const n=()=>{const a=e.getBoundingClientRect().width;if(!a||!t.length)return;const s=a/t.length,i=[1,2,4,8].find(r=>s*r>=Ph)??8;t.forEach((r,l)=>{l%i?r.setAttribute("data-quiet",""):r.removeAttribute("data-quiet")})};La?.disconnect(),La=typeof ResizeObserver=="function"?new ResizeObserver(n):null,La?.observe(e),requestAnimationFrame(n)}function zh(e){const t=e.session.song,n=t.bars,a=e.pendingLoop===void 0?t.loop:e.pendingLoop??void 0,s=$("div",{class:"lp-ruler",role:"group","aria-label":"Bars, and the loop","data-lp-id":"ruler",style:`--lp-bars: ${n}`,...D("ruler")}),i=$("div",{class:"lp-ruler-nums","aria-hidden":"true"}),r=[];for(let f=1;f<=n;f++){const m=$("span",a&&f>=a.from&&f<=a.to?{"data-in":""}:{},String(f));r.push(m),i.append(m)}Fh(i,r);const l=$("div",{class:"lp-ruler-lane"});for(let f=1;f<n;f++)l.append($("span",{class:"lp-ruler-tick",style:`--lp-at: ${f}`}));const c=$("div",{class:"lp-loop-band",...e.pendingLoop!==void 0?{"data-pending":""}:{}}),d=f=>{c.hidden=!f,f&&(c.style.setProperty("--lp-from",String(f.from-1)),c.style.setProperty("--lp-to",String(f.to))),r.forEach((m,E)=>{f&&E+1>=f.from&&E+1<=f.to?m.setAttribute("data-in",""):m.removeAttribute("data-in")})};d(a);const p=$("span",{class:"lp-ruler-hint",role:"status"}),u=ae(t),h=u?`Drag across bars to set ${u.name}'s bars`:"Drag across bars to repeat them";let g;const v=f=>{p.textContent=f,p.hidden=!1,p.setAttribute("data-tell",""),clearTimeout(g),g=setTimeout(()=>{p.removeAttribute("data-tell"),p.textContent=h,p.hidden=!!t.loop},3e3)},w=f=>{const m=$("button",{type:"button",class:"lp-loop-handle","data-end":f,"aria-label":f==="from"?"Loop start":"Loop end","data-lp-id":`loop-${f}`});return m.addEventListener("keydown",E=>{const S=t.loop;if(!S||E.key!=="ArrowLeft"&&E.key!=="ArrowRight")return;E.preventDefault();const x=E.key==="ArrowLeft"?-1:1,k={...S};f==="from"?k.from=Math.max(1,Math.min(S.to,S.from+x)):k.to=Math.min(n,Math.max(S.from,S.to+x)),A.setLoop(k)}),m.addEventListener("pointerdown",E=>{const S=a;S&&(E.stopPropagation(),y(E,x=>f==="from"?{from:Math.min(x,S.to),to:S.to}:{from:S.from,to:Math.max(x,S.from)}))}),m};c.append(w("from"),w("to"));const b=f=>{const m=l.getBoundingClientRect();return Math.max(1,Math.min(n,Math.floor((f-m.left)/Math.max(1,m.width)*n)+1))},y=(f,m)=>{if(e.jamming&&!W){v("Stop jamming to change the loop");return}s.setPointerCapture?.(f.pointerId),s.setAttribute("data-dragging","");const E=b(f.clientX);let S=!1,x=m(E);d(x);const k=C=>{b(C.clientX)!==E&&(S=!0),x=m(b(C.clientX)),d(x)},M=()=>{s.removeEventListener("pointermove",k),s.removeEventListener("pointerup",M),s.removeEventListener("pointercancel",M),s.removeAttribute("data-dragging");for(const R of r)R.removeAttribute("data-hover");const C=performance.now();if(!S&&xn.bar===E&&C-xn.at<450){xn={at:0,bar:0},A.setLoop(null);return}if(xn=S?{at:0,bar:0}:{at:C,bar:E},x.from===1&&x.to===n&&!t.loop){d(void 0),v("That's the whole song. Pick fewer bars.");return}A.setLoop(x)};s.addEventListener("pointermove",k),s.addEventListener("pointerup",M),s.addEventListener("pointercancel",M)};return s.addEventListener("pointerdown",f=>{if(f.button!==0)return;const m=b(f.clientX);y(f,E=>({from:Math.min(m,E),to:Math.max(m,E)}))}),s.addEventListener("pointermove",f=>{if(s.hasAttribute("data-dragging"))return;const m=b(f.clientX);r.forEach((E,S)=>{S+1===m?E.setAttribute("data-hover",""):E.removeAttribute("data-hover")})}),s.addEventListener("pointerleave",()=>{for(const f of r)f.removeAttribute("data-hover")}),p.textContent=h,p.hidden=!!a||n<2,l.append(p,c),s.append(i,l),s}function qh(e){if(e.length<2)return null;const t=new Map;for(const r of e)for(const l of new Set(r.instruments))t.set(l,(t.get(l)??0)+1);const n=e.filter(r=>r.kept).length,a=vl(t.keys());de!=="all"&&de!=="starred"&&!t.has(de)&&(de="all"),de==="starred"&&!n&&(de="all");const s=(r,l,c,d={})=>{const p=q("",{class:"lp-chip","aria-pressed":String(de===r),"data-lp-id":`filter-${r}`,...d},()=>{de=de===r?"all":r,I()});return p.append(l,$("span",{class:"lp-chip-n"},String(c))),p},i=$("div",{class:"lp-chips",role:"group","aria-label":"Show passes"},s("all","All",e.length));for(const[r,l]of[...t].sort((c,d)=>me(c[0]).localeCompare(me(d[0]))))i.append(s(r,sa(r,a),l,{"data-inst":De[Ee(r)]?.token??""}));return n&&i.append(s("starred",an(Qe.star),n,{"aria-label":"Starred"})),i}function Dh(e,t){const n=`Pass ${e.n}`,a={id:`live-${e.inst}`,n:e.n,name:n,endTick:U(t),instruments:[e.inst],events:e.events};return $("div",{class:"lp-pass-row lp-live","data-live":"","data-live-pattern":e.inst},$("span",{class:"lp-pass-name"},$("span",{class:"lp-dot","aria-hidden":"true"}),$("span",{class:"lp-pass-text"},$("span",{class:"lp-pass-line"},$("span",{class:"lp-pass-title"},n),$("span",{class:"lp-inst","data-inst":De[Ee(e.inst)]?.token??""},me(e.inst))),$("span",{class:"lp-pass-sub lp-knob-sub"},$("span",{class:"lp-pass-sub-text"},`Recording · ${ws(a,e.inst)}`),$l()))),$("div",{class:"lp-strip-box"},un(a,t),$("span",{class:"lp-head","aria-hidden":"true"})))}function Bh(e,t){const n=t.session.song,a=`Pass ${e.n}`,s=U(n),i=e.peaks.length/128,r=Math.max(0,Math.min(1,e.pos??0)),l=Math.max(1,Math.round(e.ticks*Math.min(r||i,i||r))),c={id:"live-voice",n:e.n,name:a,endTick:s,instruments:[e.lucy],events:e.peaks.length>1?[{kind:"take",inst:e.lucy,take:"live",at:e.from,len:l,peaks:e.peaks}]:[]},d=un(c,n);if(pn.delete(c.id),e.pos!==null&&e.pos<1){const u=((e.from+e.ticks*e.pos)/s*1e3).toFixed(1);d.append(H("line",{class:"lp-strip-rec",x1:u,x2:u,y1:"0",y2:"34"}))}const p=e.phase==="armed"?`Next loop · in ${We(t)||"a moment"}`:e.phase==="after"?"Saving the take…":`Recording… bar ${e.bar??1} of ${e.bars}`;return $("div",{class:"lp-pass-row lp-live lp-live-voice","data-live":"","data-live-pattern":"lucy","data-lp-id":"voice-row"},$("span",{class:"lp-pass-name"},e.phase==="armed"?Xe(!0):$("span",{class:"lp-dot","aria-hidden":"true"}),$("span",{class:"lp-pass-text"},$("span",{class:"lp-pass-line"},$("span",{class:"lp-pass-title"},a),$("span",{class:"lp-inst","data-inst":"lucy"},me(e.lucy))),$("span",{class:"lp-pass-sub","data-lp-id":"voice-sub"},p))),$("div",{class:"lp-strip-box"},d))}function fi(){try{return(W?.notesTargets?.()??[]).filter(e=>e.type==="lucy"&&e.takesNotes).map(e=>e.instance)}catch{return[]}}let Cn=!1;async function Ih(){if(A.voicing){A.cancelVoice(!0);return}if(Cn||!W)return;let e=fi()[0];if(!e){let t=null;try{t=W.addInstrument?.({v:1,type:"lucy"})??null}catch{t=null}if(!t){A.notice="Add Audio (LUCY) to the Studio for a voice pass.",I();return}Cn=!0,A.notice="LUCY is added. Allow the mic when it asks.",I();try{W.showInstance?.(t)}catch{}const n=t,a=await new Promise(s=>{const i=Date.now()+2e4,r=()=>{fi().includes(n)?s(!0):Date.now()>i?s(!1):setTimeout(r,100)};r()});if(Cn=!1,!a){A.notice="LUCY didn't open in time. Press + Voice again.",I();return}e=n}A.voicePass(e)}function Rh(e){const t=e.session.passes.filter(Ye);if(!t.length)return null;const n=A.canUndoNormalize,a=t.filter(i=>!i.normalize).length,s=q(n?"Undo normalize":"Normalize voice",{class:"lp-voice lp-norm-all","data-lp-id":"normalize-voice",...D(n?"normalize-undo":"normalize-voice")},()=>n?A.undoNormalize():A.normalizeVoice());return!n&&!a&&(s.disabled=!0),$("div",{class:"lp-voice-box"},s)}function jh(e){if(!W)return null;const t=e.voice,n=!!t,a=t?.phase==="recording"?"Recording voice":t?.phase==="after"?"Saving voice":t?"Voice next loop":"Voice",s=q("",{class:"lp-voice","data-lp-id":"voice",...n?{"data-busy":""}:{},"aria-label":n?"Cancel the voice pass":"Record a voice pass: the next loop from LUCY's mic",...D(n?"voice-busy":"voice")},()=>void Ih());return s.append(...t?.phase==="recording"?[Xe()]:t&&t.phase!=="after"?[Xe(!0)]:["+ "],a),(t?.phase==="after"||Cn)&&(s.disabled=!0),$("div",{class:"lp-voice-box"},t&&t.phase!=="after"?$("span",{class:"lp-voice-help"},"Press to cancel"):null,s)}const El="lupa-sections";let nt=qs().get(El)??!1,ge=null;const mt=(e,t)=>e.sections?.find(n=>n.id===t)?.name??"",Ze=(e,t,n=`${t}s`)=>`${e} ${e===1?t:n}`;function Oh(e){const t=e.session.song,n=t.sections??[];if(!n.length)return"One section";const a=ae(t),s=[];return e.songRec?s.push("Recording song"):e.songPlay&&s.push("Playing song"),a&&s.push(a.name),e.queued?s.push(`next ${mt(t,e.queued.section)} in ${Al(e.queued)}`):!e.songRec&&!e.songPlay&&s.push(Ze(n.length,"section")),s.join(" · ")}function Al(e){return e.inBars>1?`${e.inBars} bars`:Ze(Math.max(1,e.inBeats),"beat")}function Hh(e,t,n){const s=e.session.song.section===t.id,i=e.queued?.section===t.id,r=Je(t),l=t.on.filter(u=>e.session.passes.some(h=>h.id===u)).length,c=i?`Next · in ${Al(e.queued)}`:s&&e.sectionAt?`Bar ${e.sectionAt.bar} of ${r} · ${l} on`:`${Ze(r,"bar")} · ${l} on`,d=q("",{class:"lp-sec-tile","data-lp-id":`section-${t.id}`,"aria-pressed":String(s),"aria-label":`${t.name}, ${c}${s&&!i?", now":""}`,...i?{"data-queued":""}:{},...D("section-tile")},()=>A.selectSection(t.id));d.append($("span",{class:"lp-sec-key","aria-hidden":"true"},String(n+1)),$("span",{class:"lp-sec-name"},t.name),$("span",{class:"lp-sec-meta","data-lp-id":`section-meta-${t.id}`},c,...s&&!i?[" · ",$("b",{class:"lp-sec-now"},"Now")]:[]));const p=i?e.queued?.progress:s&&e.sectionAt?e.sectionAt.pos:null;return p!=null&&d.append($("span",{class:"lp-sec-prog","aria-hidden":"true"},$("i",{style:`width: ${Math.round(p*100)}%`}))),d}let xs=null;function _h(e,t,n,a){if(xs===t.id)return Uh(e,t,n);const s=Hh(e,t,n);s.addEventListener("dblclick",d=>{d.preventDefault(),xs=t.id,I()});const i=$("div",{class:"lp-sec-cell"},s),r=e.jamming&&e.session.song.section===t.id;if(a<2||r)return i;const l=$("span",{class:"lp-sec-x",role:"button",tabindex:"0","data-lp-id":`section-x-${t.id}`,"aria-label":`Delete ${t.name}`,title:`Delete ${t.name}`});l.textContent="×";const c=d=>{d.stopPropagation(),Vh(t.id)};return l.addEventListener("click",c),l.addEventListener("keydown",d=>{(d.key==="Enter"||d.key===" ")&&(d.preventDefault(),c(d))}),i.append(l),i}function Uh(e,t,n){const a=$("input",{class:"lp-sec-input lp-sec-rename",type:"text",value:t.name,maxlength:"24","aria-label":"Section name","data-lp-id":"section-name",size:String(Math.max(6,t.name.length+1))});let s=!1;const i=l=>{s||(s=!0,xs=null,l&&A.renameSection(t.id,a.value),I())};a.addEventListener("keydown",l=>{l.stopPropagation(),l.key==="Enter"?i(!0):l.key==="Escape"&&i(!1)}),a.addEventListener("blur",()=>i(!0)),queueMicrotask(()=>{a.focus(),a.select()});const r=e.session.song.section===t.id;return $("div",{class:"lp-sec-cell"},$("div",{class:"lp-sec-tile","aria-pressed":String(r),"data-lp-id":`section-${t.id}`,"data-renaming":""},$("span",{class:"lp-sec-key","aria-hidden":"true"},String(n+1)),a,$("span",{class:"lp-sec-meta"},"Enter to keep")))}function Vh(e){const t=A.sections.find(s=>s.id===e)?.name??"Section",n=A.sectionsSnapshot();if(!A.deleteSection(e))return;X?.close();const a=Ne({message:`${t} deleted`,actionLabel:"Undo",onAction:()=>A.restoreSections(n),anchor:K.mount});a.el.setAttribute("data-lp-id","delete-toast"),X=a}function Gh(e){const t=A.clearSection(e.id);if(!t)return;A.setRecord(!0),X?.close();const n=Ne({message:`${e.name} is empty. Press Start to record it again`,actionLabel:"Undo",onAction:t,anchor:K.mount});n.el.setAttribute("data-lp-id","delete-toast"),X=n}function Wh(e){const t=e.session.song,n=t.arrangement??[],a=$("div",{class:"lp-perf-hd"},$("h4",{class:"lp-sec-title"},"Song")),s=$("div",{class:"lp-perf","data-lp-id":"song"},a),i=()=>$("span",{class:"lp-rec-dot","aria-hidden":"true"});if(e.songRec){a.append($("span",{class:"lp-perf-status","data-lp-id":"song-status"},i(),"Recording song"),$("span",{class:"lp-sub lp-perf-hint"},"Keep playing sections. Stop ends the song."),q("Stop",{class:"lp-perf-btn","data-solid":"","data-lp-id":"song-record",...D("song-record")},()=>A.toggleSongRecord()));const y=$("div",{class:"lp-tl","data-lp-id":"song-steps"});return e.songRec.forEach((f,m)=>y.append(gi(e,f,m,m===(e.songRec?.length??0)-1?{"data-live":""}:{},null))),e.songRec.length||y.append($("span",{class:"lp-sub"},"The first step starts at the next bar 1.")),s.append(y),s}const r=tu(t),l=n.length?`${Ze(r,"bar")} · ${_r(r,t.bpm,t.beatsPerBar)}`:"",c=e.songPlay,d=n.some(y=>!Et(y));if(a.append($("span",{class:"lp-perf-status","data-lp-id":"song-status"},c?`Step ${c.index+1} of ${n.length} · ${mt(t,n[c.index]?.section)}, ${c.lap} of ${n[c.index]?.times??1}`:n.length?`${Ze(n.length,"step")} · ${l}`:""),$("span",{class:"lp-sub lp-perf-hint"},c?"Plays to the end, then stops. Click a block to go there next.":n.length?"Drag sections in or around. Option-drag copies. Click a block for more.":"")),d){const y=q(c?"Stop song":"Play song",{class:"lp-perf-btn","data-solid":"","data-lp-id":"song-play",...D("song-play")},()=>A.toggleSongPlay());y.prepend($("span",{class:c?"lp-stop-mark":"lp-play-mark","aria-hidden":"true"})),a.append(y)}const p=q("Record song",{class:"lp-perf-btn",...n.length?{"data-quiet":""}:{},"data-lp-id":"song-record",...D("song-record")},()=>A.toggleSongRecord());p.prepend(i()),a.append(p),e.canUndoSong&&!c&&a.append(q("Undo",{class:"lp-link","data-lp-id":"song-undo",...D("song-undo")},()=>A.undoSong())),ge!==null&&(ge>=n.length||c)&&(ge=null);const u=$("div",{class:"lp-tl","data-lp-id":"song-steps"});n.length||u.append($("div",{class:"lp-tl-empty","data-lp-id":"song-empty"},bi?"Tap a section, then + below. Or Record song and play your sections.":"Drag a section here to start the song. Or Record song and play your sections."));const h=n.reduce((y,f)=>y+$s(t,f),0);u.style.setProperty("--lp-tl-total",String(Math.max(16,h)));let g=1;n.forEach((y,f)=>{const m=c?.index===f,E=!!c&&f<c.index,S=m&&e.sectionAt?((c?.lap??1)-1+e.sectionAt.pos)/y.times:null,x=m?{"data-now":""}:ge===f?{"data-open":""}:E?{"data-done":""}:{};u.append(gi(e,y,f,x,S,g)),g+=$s(t,y)});const v=ae(t);bi&&v&&!c&&n.length<we&&u.append(q(`+ ${v.name}`,{class:"lp-step-btn lp-tl-add","data-lp-id":"song-add-current"},()=>A.insertStep(v.id,n.length))),s.append(u);const w=ge,b=w!==null?n[w]:void 0;return w!==null&&b&&s.append(Kh(e,b,w)),s}function $s(e,t){if(t.gap)return t.gap.bars;const n=e.sections?.find(a=>a.id===t.section);return n?Je(n)*t.times:1}function gi(e,t,n,a,s,i){const r=e.session.song,l=$s(r,t),c=t.gap,d=q("",{class:"lp-perf-step lp-tl-block","data-lp-id":`step-${n}`,"data-step":String(n),...c?{"data-gap":""}:{},...D(c?"song-gap":"song-step"),...a},()=>{if(a["data-live"]===void 0){if(e.songPlay){A.jumpToStep(n);return}ge=ge===n?null:n,I()}});d.style.setProperty("--bars",String(l)),d.append($("span",{class:"lp-tl-name"},c?c.name:mt(r,t.section)),$("span",{class:"lp-tl-sub"},c?"Deleted":t.times>1?`×${t.times} · ${Ze(l,"bar")}`:Ze(l,"bar"))),s!==null&&d.append($("span",{class:"lp-tl-fill","aria-hidden":"true"},$("i",{style:`width: ${Math.round(s*100)}%`}))),d.addEventListener("keydown",u=>{(u.key==="Delete"||u.key==="Backspace")&&!e.songPlay&&a["data-live"]===void 0&&(u.preventDefault(),u.stopPropagation(),Sl(n))});const p=$("div",{class:"lp-tl-cell"},d);return p.style.setProperty("--bars",String(l)),i!==void 0&&p.append($("span",{class:"lp-tl-at","aria-hidden":"true"},String(i))),p}function Kh(e,t,n){const a=e.session.song,s=a.arrangement??[],i=$("div",{class:"lp-step-edit","data-lp-id":"step-edit"}),r=q("◀",{class:"lp-step-btn","aria-label":"Earlier","data-lp-id":"step-earlier"},()=>{A.moveStep(n,-1),ge=n-1,I()});r.disabled=n===0;const l=q("▶",{class:"lp-step-btn","aria-label":"Later","data-lp-id":"step-later"},()=>{A.moveStep(n,1),ge=n+1,I()});l.disabled=n===s.length-1;const c=q("Remove",{class:"lp-step-btn","data-lp-id":"step-remove"},()=>Sl(n));if(t.gap)return i.append($("span",{class:"lp-step-label"},`Step ${n+1} · ${t.gap.name} was here`),r,l,c,$("span",{class:"lp-sub"},"Drop a section on it to fill it.")),i;const d=a.sections?.find(b=>b.id===t.section),p=$("span",{class:"lp-step-label"},`Step ${n+1}`),u=$("span",{class:"lp-step-times"},q("−",{"aria-label":"Fewer times","data-lp-id":"step-fewer"},()=>A.setStepTimes(n,t.times-1)),$("span",{class:"lp-mono"},`×${t.times}`),q("+",{"aria-label":"More times","data-lp-id":"step-more"},()=>A.setStepTimes(n,t.times+1))),h=q("Duplicate",{class:"lp-step-btn","data-lp-id":"step-dup",...D("step-dup")},()=>{A.duplicateStep(n),ge=n+1,I()});h.disabled=s.length>=we;const g=q("Own copy",{class:"lp-step-btn","data-lp-id":"step-own",...D("step-own")},()=>{A.ownCopyStep(n)&&(xt=n),I()});g.disabled=(a.sections?.length??0)>=rt;let v;if(xt===n&&d){const b=$("input",{class:"lp-sec-input lp-step-name",type:"text",value:d.name,maxlength:"24","aria-label":"Section name","data-lp-id":"step-name"}),y=()=>{xt===n&&(xt=null,A.renameSection(d.id,b.value),I())};b.addEventListener("keydown",f=>{f.key==="Enter"?y():f.key==="Escape"&&(xt=null,I()),f.stopPropagation()}),b.addEventListener("blur",y),queueMicrotask(()=>{b.focus(),b.select()}),v=b}else v=q("Rename",{class:"lp-step-btn","data-lp-id":"step-rename",...D("step-rename")},()=>{xt=n,I()});const w=q("Re-record",{class:"lp-step-btn","data-lp-id":"step-rerecord",...D("section-rerecord")},()=>{d&&Gh(d)});return w.disabled=!d?.on.some(b=>A.session.passes.some(y=>y.id===b)),i.append(p,$("span",{class:"lp-step-sec"},d?.name??""),r,l,u,h,g,v,w,c),i}let xt=null;function Sl(e){const t=A.session.song,n=t.arrangement?.[e],a=n?.gap?`${n.gap.name}'s gap`:mt(t,n?.section),s=A.removeStep(e);if(!s)return;ge=null,X?.close();const i=Ne({message:`${a} removed from the song`,actionLabel:"Undo",onAction:()=>A.restoreStep(s.step,s.index),anchor:K.mount});i.el.setAttribute("data-lp-id","delete-toast"),X=i,I()}const bi=matchMedia("(pointer: coarse)").matches;let ut=null,sn=!1;K.mount.addEventListener("pointerdown",e=>{if(e.button!==0||e.pointerType==="touch")return;const t=e.target;if(t?.closest(".lp-sec-x"))return;const n=t?.closest(".lp-sec-tile[data-lp-id^='section-s']"),a=t?.closest(".lp-tl-block[data-step]"),s=A.view();if(!(s.songRec||s.songPlay)){if(n)ut={kind:"tile",id:(n.getAttribute("data-lp-id")??"").replace(/^section-/,""),index:-1,x0:e.clientX,y0:e.clientY,started:!1,src:n};else if(a&&a.getAttribute("data-live")===null){const i=Number(a.getAttribute("data-step")),r=A.session.song.arrangement?.[i];if(!r)return;ut={kind:"step",id:r.section,index:i,x0:e.clientX,y0:e.clientY,started:!1,src:a}}}});addEventListener("pointermove",e=>{const t=ut;if(t){if(!t.started){if(Math.hypot(e.clientX-t.x0,e.clientY-t.y0)<6)return;t.started=!0;const n=t.kind==="step"?A.session.song.arrangement?.[t.index]:void 0,a=n?.gap?n.gap.name:mt(A.session.song,t.id);t.ghost=$("div",{class:"lp-tl-ghost","aria-hidden":"true"},a),document.body.append(t.ghost),t.src.setAttribute("data-lifted",""),document.documentElement.setAttribute("data-lp-dragging","")}t.ghost&&(t.ghost.style.left=`${e.clientX+8}px`,t.ghost.style.top=`${e.clientY+8}px`,t.ghost.toggleAttribute("data-copy",t.kind==="step"&&e.altKey)),t.target=Yh(e.clientX,e.clientY,t),Jh(t)}});function Yh(e,t,n){const a=K.mount.querySelector("[data-lp-id='song-steps']");if(!a)return null;const s=a.getBoundingClientRect(),i=28;if(e<s.left-i||e>s.right+i||t<s.top-i||t>s.bottom+i)return null;const r=[...a.querySelectorAll(".lp-tl-block[data-step]")];for(const c of r){const d=c.getBoundingClientRect();if(c.hasAttribute("data-gap")&&e>=d.left&&e<=d.right&&(n.kind==="tile"||!c.hasAttribute("data-lifted")))return{at:Number(c.getAttribute("data-step")),gap:!0}}let l=r.length;for(const c of r){const d=c.getBoundingClientRect();if(e<d.left+d.width/2){l=Number(c.getAttribute("data-step"));break}}return{at:l,gap:!1}}function Jh(e){const t=K.mount.querySelector("[data-lp-id='song-steps']");for(const l of t?.querySelectorAll("[data-drop]")??[])l.removeAttribute("data-drop");if(!t||!e.target){e.mark?.remove(),e.mark=void 0,t?.removeAttribute("data-drop-here");return}t.setAttribute("data-drop-here","");const n=[...t.querySelectorAll(".lp-tl-block[data-step]")];if(e.target.gap){n.find(l=>Number(l.getAttribute("data-step"))===e.target?.at)?.setAttribute("data-drop",""),e.mark?.remove(),e.mark=void 0;return}e.mark||(e.mark=$("span",{class:"lp-tl-mark","aria-hidden":"true"}),t.append(e.mark));const a=t.getBoundingClientRect(),s=n.find(l=>Number(l.getAttribute("data-step"))===e.target?.at),i=n.at(-1),r=s?s.getBoundingClientRect().left-3:i?i.getBoundingClientRect().right+1:a.left+2;e.mark.style.left=`${r-a.left+t.scrollLeft}px`}const Ml=".lp-pass-row[data-lp-pass], .lp-group-row[data-lp-group]";function Yn(e){return[...A.session.passes].reverse().filter(t=>e.passes.includes(t.id))}function Xh(e){const t=e.target;if(!t)return;const n=A.session.song,a=l=>l.filter(c=>!e.ids.includes(c.id));let s,i=t.above?"after":"before",r=null;if(t.group){const l=(n.groups??[]).find(d=>d.id===t.ref);if(!l)return;const c=a(Yn(l));t.above?s=c[0]?.id:l.open&&!e.group?(s=c[0]?.id,i="after",r=l):(s=c.at(-1)?.id,i="before")}else{const l=Ce(n,t.ref);if(l&&e.group&&l.id!==e.group){const c=a(Yn(l));s=t.above?c[0]?.id:c.at(-1)?.id}else s=t.ref,l&&!e.group&&(r=l)}s&&A.movePasses(e.ids,s,i),!e.group&&(r?A.joinGroup(e.ids,r.id):A.leaveGroup(e.ids))}let Dt=null;K.mount.addEventListener("pointerdown",e=>{if(e.button!==0||e.pointerType==="touch"||e.shiftKey||e.metaKey||e.ctrlKey)return;const t=e.target,n=t?.closest(Ml),a=t?.closest(nn);if(!n||a&&!a.classList.contains("lp-pass-name"))return;const s=n.getAttribute("data-lp-group"),i=s?(A.session.song.groups??[]).find(l=>l.id===s):void 0;if(s&&!i)return;const r=i?Yn(i)[0]?.id??"":n.getAttribute("data-lp-pass")??"";r&&(Dt=i?{id:r,x0:e.clientX,y0:e.clientY,started:!1,ids:Yn(i).map(l=>l.id),group:i.id}:{id:r,x0:e.clientX,y0:e.clientY,started:!1,ids:[r]},on=!0,clearTimeout(Xn),Xn=setTimeout(Bt,Tl))});addEventListener("pointermove",e=>{const t=Dt;if(!t)return;const n=K.mount.querySelector('[data-lp-id="pass-list"]');if(!n)return;if(!t.started){if(Math.hypot(e.clientX-t.x0,e.clientY-t.y0)<6)return;t.started=!0;const c=[...n.querySelectorAll(".lp-pass-row[data-lp-pass]")].map(u=>u.getAttribute("data-lp-pass")??"");t.group||(t.ids=_.includes(t.id)&&_.length>1?c.filter(u=>_.includes(u)):[t.id]);const d=A.session.passes.find(u=>u.id===t.id),p=t.group?(A.session.song.groups??[]).find(u=>u.id===t.group):null;t.ghost=$("div",{class:"lp-tl-ghost","aria-hidden":"true","data-lp-id":"pass-ghost"},p?p.name:t.ids.length>1?`${t.ids.length} passes`:d?.name??"Pass"),document.body.append(t.ghost);for(const u of t.ids)n.querySelector(`.lp-pass-row[data-lp-pass="${CSS.escape(u)}"]`)?.setAttribute("data-lifted","");t.group&&n.querySelector(`.lp-group-row[data-lp-group="${CSS.escape(t.group)}"]`)?.setAttribute("data-lifted",""),t.mark=$("div",{class:"lp-pass-mark","aria-hidden":"true","data-lp-id":"pass-mark"}),document.documentElement.setAttribute("data-lp-dragging",""),getSelection()?.removeAllRanges()}e.preventDefault(),t.ghost&&(t.ghost.style.left=`${e.clientX+12}px`,t.ghost.style.top=`${e.clientY+8}px`);const a=[...n.querySelectorAll(Ml)].filter(c=>!t.ids.includes(c.getAttribute("data-lp-pass")??"")&&(!t.group||c.getAttribute("data-lp-group")!==t.group)),s=(c,d)=>{const p=c.getAttribute("data-lp-group");return p?{ref:p,above:d,group:!0}:{ref:c.getAttribute("data-lp-pass")??"",above:d}};let i=null,r;for(const c of a){const d=c.getBoundingClientRect();if(e.clientY<d.top+d.height/2){i=s(c,!0),r=c;break}}const l=a.at(-1);!i&&l&&(i=s(l,!1),r=l),t.target=i,t.mark&&i&&r&&(i.above?r.before(t.mark):r.after(t.mark))});function to(e){const t=Dt;Dt=null,t?.started&&(document.documentElement.removeAttribute("data-lp-dragging"),t.ghost?.remove(),t.mark?.remove(),sn=!0,setTimeout(()=>{sn=!1},0),e&&t.target&&Xh(t),Jn=!0,Bt())}addEventListener("pointerup",()=>to(!0));addEventListener("pointercancel",()=>to(!1));addEventListener("keydown",e=>{e.key==="Escape"&&Dt?.started&&(e.preventDefault(),to(!1))});function no(e,t){const n=ut;if(ut=null,!n||(document.documentElement.removeAttribute("data-lp-dragging"),n.ghost?.remove(),n.mark?.remove(),n.src.removeAttribute("data-lifted"),!n.started))return;sn=!0,setTimeout(()=>{sn=!1},0);const a=n.target;if(!e||!a){I();return}if(n.kind==="tile")A.insertStep(n.id,a.at);else if(t){const s=A.session.song.arrangement?.[n.index];s&&!s.gap&&A.insertStep(s.section,a.at)&&A.setStepTimes(a.at,s.times)}else if(a.gap){const s=A.session.song.arrangement?.[n.index];if(s&&!s.gap&&A.insertStep(s.section,a.at)){const i=s.times;A.setStepTimes(a.at,i),A.removeStep(n.index)}}else A.moveStepTo(n.index,a.at);ge=null,I()}addEventListener("pointerup",e=>no(!0,e.altKey),!0);addEventListener("pointercancel",()=>no(!1,!1),!0);addEventListener("keydown",e=>{if(e.key==="Escape"&&_.length&&!ut?.started&&!Dt?.started){ht(),I();return}e.key==="Escape"&&ut?.started&&(e.preventDefault(),no(!1,!1))});K.mount.addEventListener("click",e=>{sn&&(e.preventDefault(),e.stopPropagation())},!0);async function Qh(){const e=Mu(A.session,me,new Date),t=s=>{X?.close();const i=Ne({message:s,anchor:K.mount});i.el.setAttribute("data-lp-id","export-toast"),X=i};if(!e.passes.length){t("Nothing to export: no pass you hear has notes.");return}const n=`Exported ${e.passes.length} pass${e.passes.length===1?"":"es"} to “${e.folder}”. README.txt inside.`,a=globalThis.showDirectoryPicker;if(a){let s;try{s=await a({id:"lupa-midi",mode:"readwrite",startIn:"music"})}catch(i){if(i?.name==="AbortError")return;yi(e),t(`${n.replace(" to “"," as “").replace("”.",".zip”.")}`);return}try{const i=await s.getDirectoryHandle(e.folder,{create:!0});for(const r of e.files){const l=await(await i.getFileHandle(r.name,{create:!0})).createWritable();await l.write(r.data),await l.close()}t(n)}catch{t("That folder can't be written to. Pick another one.")}return}yi(e),t(`${n.replace(" to “"," as “").replace("”.",".zip”.")}`)}function yi(e){const t=Lu(e.folder,e.files,new Date),n=URL.createObjectURL(new Blob([t],{type:"application/zip"})),a=$("a",{href:n,download:`${e.folder}.zip`});document.body.append(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(n),1e4)}const wi=(e,t)=>e.every(n=>n[t]);function Zh(e){const t=[];let n=0;for(const s of[...e].sort((i,r)=>r.n-i.n)){Pe===s.id&&(Pe=null);const i=A.leaveSection(s.id);if(i){t.push(()=>A.returnToSection(s.id,i)),n++;continue}const r=A.deletePass(s.id);r&&(t.push(()=>A.restorePass(r.pass,r.index)),n++)}if(ht(),!n)return;X?.close();const a=Ne({message:`${n} passes deleted`,actionLabel:"Undo",onAction:()=>{for(const s of t.reverse())s()},anchor:K.mount});a.el.setAttribute("data-lp-id","delete-toast"),X=a,I()}function em(e){const t=ph(),n=t[0],a=t.slice(1).map(x=>({p:x,why:us(x,n,e,A.session.song)})),s=us(n,void 0,e,A.session.song),i=[...s?[{p:n,why:s}]:[],...a.filter(x=>x.why)],r=me(n.instruments[0]??""),l=q(`Merge ${t.length}`,{class:"lp-sel-act","data-lp-id":"merge","aria-label":`Merge ${t.length} passes`,...D("merge")},fh);l.disabled=i.length>0||t.length<2;const c=(A.session.song.groups??[]).filter(x=>se.includes(x.id)),d=c.length?q(c.length>1?`Ungroup ${c.length}`:"Ungroup",{class:"lp-sel-act","data-lp-id":"ungroup","aria-label":c.length>1?`Ungroup ${c.length} groups`:`Ungroup ${c[0]?.name}`,...D("group-ungroup")},mh):null,p=c.length===1&&t.every(x=>c[0]?.passes.includes(x.id)),u=q(`Group ${t.length}`,{class:"lp-sel-act","data-lp-id":"group","aria-label":`Group ${t.length} passes`,...D("group")},gh),h=wi(t,"mute"),g=q(h?"UNMUTE":"MUTE",{class:"lp-selecting","data-lp-id":"picked-mute",...D("picked-mute")},()=>{for(const x of t)A.editPass(x.id,{mute:!h})}),v=wi(t,"kept"),w=q(v?"UNSTAR":"STAR",{class:"lp-selecting","data-lp-id":"picked-star",...D("picked-star")},()=>{for(const x of t)A.editPass(x.id,{kept:!v})}),b=q("DELETE",{class:"lp-selecting","data-lp-id":"picked-delete",...D("picked-delete")},()=>Zh(t)),y=q("CLEAR",{class:"lp-selecting","data-lp-id":"picked-clear",...D("picked-clear")},()=>{ht(),I()}),f=x=>Le([...x].sort((k,M)=>k.n-M.n).map(k=>k.n)),m=i.sort((x,k)=>x.p.n-k.p.n).map(({p:x,why:k})=>`${x.n} (${pu(k,me(x.instruments[0]??""))})`),E=x=>`${x} pass${x===1?"":"es"}`,S=qt||(c.length?`Ungroup: ${Le(c.map(x=>`“${x.name}”`))} ${c.length>1?"go":"goes"}; ${c.length>1?"their":"its"} ${E(c.reduce((x,k)=>x+k.passes.length,0))} stay as they are.`:i.length?`Pass ${Le(m)} can't merge: only heard note passes of one instrument, in the same sections.`:`Merge: Pass ${f(t)} become one ${r} pass that plays exactly as now.`);return $("span",{class:"lp-row lp-merge-bar"},l,p?null:u,d,g,w,b,y,$("span",{class:"lp-sub","data-lp-id":"merge-text"},S))}function tm(e,t){const n=e.session.song,a=n.sections??[],s=$("div",{class:"nc-group lp-sections","data-lp-id":"sections","data-nc-open":String(nt)}),i=q("",{class:"nc-group-toggle",id:"lp-sections-toggle","aria-expanded":String(nt),"aria-controls":"lp-sections-body","data-lp-id":"sections-toggle",...D("sections")},()=>{nt=!nt,sr(globalThis.localStorage??null,El,nt),I()});i.append($("span",{class:"nc-group-title"},"Sections"),$("span",{class:"nc-group-summary","data-lp-id":"sections-summary"},Oh(e)),$("span",{class:"nc-group-mark","aria-hidden":"true"},nt?"−":"+"));const r=$("div",{class:"lp-top-head"},i);if(s.append(r),!nt)return r.append(t),s;const l=$("div",{class:"nc-group-body lp-sections-body",id:"lp-sections-body",role:"group","aria-labelledby":"lp-sections-toggle"}),c=$("p",{class:"lp-sub lp-sec-hint","data-lp-id":"sections-hint"});a.length?e.queued?c.append($("b",{},mt(n,e.queued.section)),` starts when ${ae(n)?.name??"this one"} ends. Tap it again to cancel.`):e.songPlay?c.append("The song is choosing sections. Tap one to take over."):c.append("Tap a section (or press 1–9) to play it next. It switches when the loop ends."):c.append("Tap a section (or press 1–9) to switch sections on the beat.");const d=$("div",{class:"lp-sec-tiles","data-lp-id":"section-tiles"});(a.length?a:[{id:"",name:"Section 1",from:n.loop?.from??1,to:n.loop?.to??n.bars,on:e.session.passes.map(h=>h.id)}]).forEach((h,g)=>{if(h.id)d.append(_h(e,h,g,a.length));else{const v=$("div",{class:"lp-sec-tile","aria-pressed":"true","data-lp-id":"section-implicit"},$("span",{class:"lp-sec-key","aria-hidden":"true"},"1"),$("span",{class:"lp-sec-name"},h.name),$("span",{class:"lp-sec-meta"},`${Ze(Je(h),"bar")} · all passes`));d.append(v)}});const u=q("+ Section",{class:"lp-sec-add","data-lp-id":"add-section",...D("add-section"),title:"Copies this loop into a new section"},()=>{A.addSection()});return u.disabled=a.length>=9,d.append(u,c),r.append(d,t),a.length&&(l.append(Wh(e)),s.append(l)),s}let on=!1,Jn=!1,Xn;const Tl=8e3;K.mount.addEventListener("pointerdown",e=>{e.target?.closest?.("button, input, select, [role='switch'], [role='slider']")&&(on=!0,clearTimeout(Xn),Xn=setTimeout(Bt,Tl))},!0);const Bt=()=>{on&&setTimeout(()=>{on=!1,Jn&&(Jn=!1,I())},0)};addEventListener("pointerup",Bt,!0);addEventListener("pointercancel",Bt,!0);addEventListener("blur",Bt);function nm(e,t,n){const a=A.session.song,s=q("",{class:"lp-group-fold","data-lp-id":`group-fold-${e.id}`,"aria-expanded":String(e.open),"aria-label":`${e.open?"Fold":"Open"} ${e.name}`,...D("group-fold")},()=>A.setGroupOpen(e.id,!e.open));s.append(an(Qe.fold));let i;if(Ke===e.id){const w=$("input",{class:"lp-group-input",type:"text",maxlength:"24","aria-label":"Group name","data-lp-id":`group-input-${e.id}`});w.value=Tn??e.name;let b=!1;const y=f=>{b||(b=!0,Ke=null,Tn=null,f&&A.renameGroup(e.id,w.value),I())};w.addEventListener("input",()=>{Tn=w.value}),w.addEventListener("keydown",f=>{f.stopPropagation(),f.key==="Enter"?y(!0):f.key==="Escape"&&y(!1)}),w.addEventListener("blur",()=>{w.isConnected&&y(!0)}),i=w}else i=q(e.name,{class:"lp-group-title","data-lp-id":`group-name-${e.id}`,...D("group-name")},()=>yl(e.id));const r=[...new Set(t.flatMap(w=>w.instruments.map(Ee)))],l=$("span",{class:"lp-pass-sub lp-group-sub"},`${t.length} pass${t.length===1?"":"es"}`,...r.map(w=>$("span",{class:"lp-inst","data-inst":De[w]?.token??"",title:me(w)},sa(w,oa)))),c=$("div",{class:"lp-pass-name lp-group-name"},s,$("span",{class:"lp-pass-text"},$("span",{class:"lp-pass-line"},an(Qe.folder),i),l)),d=$("input",{type:"range",class:"lp-fader",min:"0",max:"100",step:"1","aria-label":`${e.name} level`,"data-lp-id":`group-vol-${e.id}`,...D("group-volume")});d.value=String(Math.round(e.volume*100));const p=$("span",{class:"lp-db","data-lp-id":`group-db-${e.id}`},_e(e.volume));d.style.setProperty("--lp-fill",`${d.value}%`),d.setAttribute("aria-valuetext",_e(e.volume)),d.addEventListener("input",()=>{const w=Number(d.value)/100;p.textContent=_e(w),d.style.setProperty("--lp-fill",`${d.value}%`),d.setAttribute("aria-valuetext",_e(w)),A.editGroup(e.id,{volume:w})});const u=$("div",{class:"lp-ms-pair"},Lt(`group-mute-${e.id}`,"M",e.mute,"group-mute",()=>A.editGroup(e.id,{mute:!e.mute}),"lp-ms lp-ms-m"),Lt(`group-solo-${e.id}`,"S",e.solo,"group-solo",()=>A.editGroup(e.id,{solo:!e.solo}),"lp-ms lp-ms-s"));u.querySelector(".lp-ms-m")?.setAttribute("aria-label",`Mute ${e.name}`),u.querySelector(".lp-ms-s")?.setAttribute("aria-label",`Solo ${e.name}`);const h=n&&!e.solo&&!t.some(w=>na(w,a)&&!dn(w,a)),g=$("div",{class:"lp-pass-row lp-group-row","data-lp-group":e.id,...e.open?{}:{"data-folded":""},...e.mute?{"data-muted":""}:{},...h?{"data-quiet":""}:{},...se.includes(e.id)?{"data-picked":""}:{}},c,$("div",{class:"lp-tools"},u,$("div",{class:"lp-acts","aria-hidden":"true"})),e.open?null:$("div",{class:"lp-strip-box lp-group-stack","aria-hidden":"true"},...t.map(w=>Wn(w)?kl(w,a,null):un(w,a))),$("div",{class:"lp-play"},$("div",{class:"lp-vol"},d,p)));let v=!1;return g.addEventListener("pointerdown",w=>{v=w.pointerType==="touch"}),g.addEventListener("mousedown",w=>{(w.shiftKey||w.metaKey||w.ctrlKey)&&(w.target.closest(nn)||(w.preventDefault(),getSelection()?.removeAllRanges()))}),g.addEventListener("click",w=>{w.target.closest(nn)||hh(e.id,w,v)}),g}function am(e){if(on){Jn=!0;return}const t=document.activeElement;if(Ke&&t instanceof HTMLElement&&t.matches(".lp-group-input"))return;const n=e.session.passes,a=lt(n,e.session.song),s=n.filter(m=>de==="all"?!0:de==="starred"?m.kept:m.instruments.includes(de)),i=e.session.song,r=i.sections?.length?s.filter(m=>!Ht(i,m.id)):[],l=tt?s:s.filter(m=>!r.includes(m)),c=$("div",{class:"lp-passes","data-lp-id":"pass-list"});(n.length||e.session.song.loop)&&c.append($("div",{class:"lp-pass-head"},zh(e)));const d=e.voice;if(d&&(d.phase==="recording"||d.phase==="after"||d.phase==="armed")?c.append(Bh(d,e)):e.phase==="recording"&&(e.lapHasNotes||!e.livePatterns.length)&&c.append($("div",{class:"lp-pass-row lp-live","data-live":""},$("span",{class:"lp-pass-name"},$("span",{class:"lp-dot","aria-hidden":"true"}),$("span",{class:"lp-pass-text"},$("span",{class:"lp-pass-title"},`Pass ${e.nextPass+e.livePatterns.length}`),$("span",{class:"lp-pass-sub"},e.lapHasNotes?"Recording":"Waiting for notes"))))),e.phase==="recording")for(const m of[...e.livePatterns].reverse())c.append(Dh(m,e.session.song));const p=d?null:e.phase==="armed"?`Recording from bar ${e.recBar} · in ${We(e)}`:e.record&&n.length&&(e.phase==="idle"||e.phase==="waiting")?e.session.song.start==="wait"?"Records from the first sound":e.session.song.countInBars?`Records from bar ${e.recBar} after the count-in`:`Records from bar ${e.recBar}`:e.record&&n.length&&e.phase==="count-in"?`Records from bar ${e.recBar} after the count-in`:null;p&&c.append($("div",{class:"lp-pass-row lp-live","data-live":"","data-armed":""},$("span",{class:"lp-pass-name"},Xe(!0),$("span",{class:"lp-pass-text"},$("span",{class:"lp-pass-title"},`Pass ${e.nextPass}`),$("span",{class:"lp-pass-sub","data-lp-id":"armed-text"},p))))),pn.clear();const u=new Map;for(const m of e.hands){const E=u.get(m.pass);u.set(m.pass,E?{from:Math.min(E.from,m.from),to:Math.max(E.to,m.to)}:m)}oa=vl(n.flatMap(m=>m.instruments));const h=new Set,g=[...l].reverse();for(const m of g){const E=Ce(i,m.id);if(!E){c.append(mi(m,a,u.get(m.id)??null));continue}if(h.has(E.id))continue;h.add(E.id);const S=g.filter(x=>E.passes.includes(x.id));c.append(nm(E,S,a)),E.open&&S.forEach((x,k)=>{const M=mi(x,a,u.get(x.id)??null);M.setAttribute("data-in-group",E.id),k===S.length-1&&M.setAttribute("data-group-end",""),c.append(M)})}if(!n.length&&e.phase!=="recording"?c.append($("p",{class:"lp-sub","data-lp-id":"passes-empty"},e.waiting?"Waiting for the first sound.":"No passes yet. Press Start (or Space) and play.")):n.length&&!l.length&&c.append($("p",{class:"lp-sub"},"No passes here.")),r.length||tt){const m=r.length,E=q(tt?"Hide passes not in this section":`Show ${m} other pass${m===1?"":"es"}`,{class:"lp-link lp-outside","data-lp-id":"show-outside","aria-pressed":String(tt)},()=>{tt=!tt,I()});(m||tt)&&c.append($("div",{class:"lp-outside-row"},E))}_=_.filter(m=>n.some(E=>E.id===m)),se=se.filter(m=>(i.groups??[]).some(E=>E.id===m));const v=n.filter(m=>!m.kept).length,w=q(`CLEAR UNSTARRED${v?` (${v})`:""}`,{class:"nc-btn lp-clear","data-lp-id":"clear-unkept",...D("clear-unkept")},()=>A.clearUnkept());if(w.disabled=!v,Zs(K.mount,tm(e,$("div",{class:"lp-voice-acts"},Rh(e),jh(e))),c,qh(n),n.length?$("div",{class:"lp-between"},_.length>=2||se.length?em(n):$("span",{class:"lp-row"},w,$("span",{class:"lp-sub"},"Starred passes stay.")),$("span",{class:"lp-row lp-export-row"},q("EXPORT MIDI",{class:"lp-voice","data-lp-id":"export-midi",...D("export-midi")},()=>void Qh()),$("span",{class:"lp-mono lp-sub","data-lp-id":"count"},`${n.length} / ${pe}`))):null),Ke){const m=K.mount.querySelector(".lp-group-input");m&&document.activeElement!==m&&(m.focus({preventScroll:!0}),ys?m.select():m.setSelectionRange(m.value.length,m.value.length)),ys=!1}Vt="";const b=K.mount.querySelector('[data-lp-id="section-tiles"]'),y=b?.querySelector(".lp-sec-tile[data-queued]")??b?.querySelector('.lp-sec-tile[aria-pressed="true"]'),f=y?.dataset.lpId??"";b&&y&&b.scrollWidth>b.clientWidth&&(f!==vi&&(vi=f,Na=Math.max(0,y.offsetLeft+y.offsetWidth-b.clientWidth+8)),b.scrollLeft=Na,b.addEventListener("scroll",()=>{Na=b.scrollLeft}))}let vi="",Na=0,Vt="";function sm(e){const t=K.mount.querySelector(".lp-passes");if(!t)return;const n=e.jamming&&e.phase!=="count-in"?e.songPos:null;if(n===null){if(t.hasAttribute("data-playing")&&t.removeAttribute("data-playing"),Vt){for(const l of t.querySelectorAll("[data-now]"))l.removeAttribute("data-now");Vt=""}return}t.setAttribute("data-playing",""),t.style.setProperty("--lp-pos",n.toFixed(4));const a=e.session.passes.some(l=>l.solo),s=[];for(const l of e.session.passes){if(l.mute||a&&!l.solo)continue;const c=pn.get(l.id);if(c){for(let d=0;d<c.length;d+=2)if(c[d]<=n&&n<c[d+1]){s.push(l.id);break}}}const i=s.join("|");if(i===Vt)return;Vt=i;const r=new Set(s);for(const l of t.querySelectorAll("[data-lp-pass]")){const c=r.has(l.dataset.lpPass??"");c!==l.hasAttribute("data-now")&&l.toggleAttribute("data-now",c)}}const Cl=[pl,K];Vp(il,Cl.map(e=>e.handle),"adjacent");let xi="";function Ll(e){const t=e.session.song.loop,n=e.bar===null?"":t?`Bar ${e.bar} · loop ${zt(t)}`:`Bar ${e.bar} / ${e.session.song.bars}`,a=e.phase==="waiting"?"Lupa · waiting for the first sound":e.phase==="count-in"?`Lupa · count-in ${e.countIn}`:e.jamming&&e.bar!==null?e.phase==="playing"?`Lupa · Play · ${n}`:e.phase==="armed"?e.voice?`Lupa · voice pass in ${We(e)}`:`Lupa · Rec from bar ${e.recBar} · in ${We(e)}`:`Lupa · ${n} · Pass ${e.voice?.n??e.nextPass}`:null,s=a===null?null:e.phase==="armed"?"armed":e.phase==="recording"?"rec":null,i=`${a}|${e.phase}|${s}`;if(i!==xi){xi=i;try{W?.readout?.(a,s?{dot:s}:void 0),W?.chip?.(e.waiting?{text:"Waiting"}:e.jamming?e.phase==="playing"?{text:e.bar!==null?`Play · bar ${e.bar}`:"Play"}:e.phase==="armed"?{text:`Rec in ${We(e)}`,armed:!0}:{text:e.phase==="recording"?`Pass ${e.nextPass}`:e.phase==="count-in"?"Count-in":"Jam",recording:e.phase==="recording"}:A.passCount?{text:`${A.passCount} passes`}:null)}catch{}}}function I(){const e=A.view();oh(e),dh(e),am(e);for(const n of Cl)n.update();const t=rl.querySelector(".lp-notice");t&&(t.textContent=e.notice),th(),Ll(e)}A.onChange(I);W?.playKeys?.(Array.from({length:9},(e,t)=>`Digit${t+1}`));document.addEventListener("keydown",e=>{if(e.metaKey||e.ctrlKey||e.altKey||e.shiftKey||e.repeat)return;const t=/^Digit([1-9])$/.exec(e.code);if(!t||!A.sections.length)return;const n=e.target;n&&(n.tagName==="INPUT"||n.tagName==="TEXTAREA"||n.tagName==="SELECT"||n.isContentEditable)||A.selectSectionAt(Number(t[1])-1)&&e.preventDefault()});document.addEventListener("keydown",e=>{if(e.code!=="Space"||e.metaKey||e.ctrlKey||e.altKey)return;const t=e.target;t&&(t.tagName==="INPUT"||t.tagName==="TEXTAREA"||t.tagName==="SELECT"||t.isContentEditable)||(e.preventDefault(),!e.repeat&&(e.shiftKey?A.toggleRecord():A.toggle()))});setInterval(()=>{A.tick()&&I(),A.jamming||A.syncTempo()},Yu);function Nl(){const e=A.view();(e.jamming||e.waiting)&&(gl(e),Ll(e)),sm(e),requestAnimationFrame(Nl)}requestAnimationFrame(Nl);I();W?.providePreset?.({format:"nc-song-looper",version:_s,get:()=>structuredClone(A.session),async set(e){const t=Ks(e);if("error"in t)throw new Error(t.error);if(!t.session.passes.length)return;A.jamming&&A.stop(),await ue.flush();const n=await ue.adopt(t.session);A.openSession(n),ue.setCurrent(n.id),Pe=null,de="all",A.notice=`“${n.name}” is open, from the Studio’s scene.`,I(),en?.refresh()}});window.__looper={looper:A,store:ue,songs:()=>en,view:()=>A.view(),get hosted(){return!!W}};
