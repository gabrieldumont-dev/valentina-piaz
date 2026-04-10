const lenis = new Lenis({
    smoothWheel: true,
    smoothTouch: false,
    lerp: 0.08,        // quanto menor, mais suave
    wheelMultiplier: 1
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

gsap.registerPlugin(ScrollTrigger);

window.addEventListener("DOMContentLoaded", () => {
    console.log("aqui")

    setTimeout(() => {
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: 'smooth'
        })
    }, 1000);

    // setTimeout(() => {
    //     document.body.classList.add("body-hidden")
    // }, 1);
})

const header = document.querySelector("header")

gsap.set(header, {
    y: "-200%",
    filter: "blur(100px)"
})

gsap.to(header, {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    duration: 0.7,
    ease: "power1.out",
    scrollTrigger: {
        trigger: document.body,
        start: "top top-=10",
        toggleActions: "play none none reverse",
    }
});

const sectionHome       = document.querySelector("#section-home")
const bgTitleHome       = sectionHome.querySelector(".bg-title")
const titleHome         = bgTitleHome.querySelector("h1")
const contentVideoHome  = sectionHome.querySelector(".content-video")
const videoHome         = contentVideoHome.querySelector("video")

gsap.to("#section-home h1 span", {
    // y: -50,
    opacity: 1,
    filter: "blur(0px)",
    duration: 2,
    ease: "power1.inOut",
    stagger: 0.2,
})

gsap.to(bgTitleHome, {
    // backgroundColor: "transparent",
    backdropFilter: "blur(0px)",
    delay: 5,
    duration: 1.5,
    ease: "power3.inOut"
})

gsap.to(bgTitleHome, {
    mixBlendMode: "difference",
    delay: 5.5,
    duration: 0.3,
    ease: "power3.inOut",
})

gsap.to(titleHome, {
    filter: "blur(10px)",
    delay: 5,
    duration: 0.7,
    ease: "power1.inOut"
})

gsap.to(titleHome, {
    filter: "blur(0px)",
    delay: 5.7,
    duration: 0.7,
    ease: "power1.inOut"
})

gsap.to(titleHome, {
    // gap: "55vw",
    y: 0,
    bottom: 20,
    fontSize: "14vw",
    fontWeight: 500,
    delay: 5,
    duration: 1.5,
    ease: "power3.inOut"
})

const scrollAnimationHome = {
    trigger: sectionHome,
    start: "top+=10% top",
    end: "bottom-=20% top",
    scrub: 0,
    markers: false
}

gsap.to(sectionHome, {
    opacity: 0.5,
    y: "-20%",
    filter: "blur(50px) grayscale(1)",
    scrollTrigger: scrollAnimationHome
})

gsap.to(bgTitleHome, {
    y: 200,
    scrollTrigger: scrollAnimationHome
})

const sectionAbout  = document.querySelector("#section-about")
const contentAbout  = sectionAbout.querySelector(".content")
const titleAbout    = contentAbout.querySelector(".title h1")

gsap.from("#section-about .title h1 span", {
    opacity: 0,
    bottom: -200,
    filter: "blur(100px)",
    y: -100,
    duration: 1,
    ease: "power1.inOut",
    stagger: 0.2,
    scrollTrigger: {
        trigger: sectionAbout,
        start: `top+=${window.innerHeight / 5} bottom`,
        markers: false,
        toggleActions: "play reverse play reverse"
    }
})

gsap.to(contentAbout, {
    x: contentAbout.clientWidth * -1,
    scrollTrigger: {
        trigger: sectionAbout,
        start: "top+=100 top",
        end: "bottom bottom",
        scrub: 0,
        markers: false,
    }
})

gsap.to(titleAbout, {
    x: -100,
    // y: 20,
    duration: 1,
    ease: "power1.inOut",
    scrollTrigger: {
        trigger: sectionAbout,
        start: `top+=${window.innerHeight} bottom`,
        end:  `top+=${window.innerHeight + (window.innerHeight / 2)} bottom`,
        scrub: 1.5,
        markers: false,
    }
})

generateStar()

function generateStar(){

    if (!document.hidden){
        for (let i = 0; i < 4; i++) {
            const star  = document.createElement("img")
            star.src    = "assets/svgs/star.svg"
            star.classList.add("star")

            star.style.height       = Math.floor(Math.random() * 19) + 10  + "px"
            star.style.top          = Math.floor(Math.random() * window.innerHeight) + "px"
            star.style.left         = (Math.floor(Math.random() * window.innerWidth) + (window.innerWidth * i)) + "px"

            contentAbout.appendChild(star)

            gsap.timeline()
                .to(star, {
                    opacity: 1,
                    scale: 1,
                    rotate: "90deg",
                    duration: 1,
                    ease: "power1.inOut",
                })
                .to(star, {
                    opacity: 0,
                    scale: 0,
                    rotate: "180deg",
                    duration: 1,
                    ease: "power1.inOut",
                    onComplete: () => {
                        star.remove();
                    }
                })
        }
    }
    setTimeout(() => {
        generateStar()
    }, 500);
}


const marquee = document.querySelector(".marquee");
const ranges = gsap.utils.toArray(".range");

let baseSpeed = 100; // velocidade base (px por segundo)
let speedFactor = 5;

const tween = gsap.to(ranges, {
    xPercent: -100,
    // x: "-100% - 70px",
    repeat: -1,
    ease: "none",
    duration: () => 100 / speedFactor
});

ScrollTrigger.create({
    start: 0,
    end: "max",
    onUpdate: (self) => {
        // quanto mais rápido o scroll, maior o boost
        speedFactor = 1 + Math.abs(self.getVelocity()) / 150;

        gsap.to(tween, {
            // xPercent: 100 * self.direction,
            timeScale: speedFactor,
            duration: 0.1,
            ease: "power2.out"
        });
    }
});