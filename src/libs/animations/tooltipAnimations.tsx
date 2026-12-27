import gsap from "gsap";

export const tooltipAnimations = {

    fadeIn:  (el: HTMLElement) => {
         gsap.fromTo(
            el,
            { opacity: 0 },

            { opacity: 1,  duration: 0.15, ease: "power1.out" },
        );
    },

    scaleIn: (el: HTMLElement) => {
        gsap.fromTo( 
            
             el,
            { opacity: 0, scale: 0.85 },
            { opacity: 1, scale: 1, duration: 0.18, ease: "back.out(1.7)" },
        );
    },

    slideUp: (el: HTMLElement) => {
        gsap.fromTo(
            el,
                { opacity: 0, y: 8 },

            { opacity: 1, y: 0, duration: 0.18, ease: "power2.out" },
        );
    },

    slideDown: (el: HTMLElement) => {
        gsap.fromTo(
            el,
            // 
            {   opacity: 0, y: -8 },
            { opacity: 1, y: 0, duration: 0.18, ease: "power2.out" },
        );
    },

    popBounce: (el: HTMLElement) => {

        gsap.fromTo(

            el,
            { opacity: 0, scale: 0.5 },
            { opacity: 1, scale: 1, duration: 0.35, ease: "elastic.out(1, 0.6)" },
        );
    },
};