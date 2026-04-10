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

window.addEventListener("load", () => {
    setTimeout(() => {
        const isMobile = window.matchMedia("(max-width: 768px)").matches;
        if (!isMobile){
            document.body.classList.add("body-hidden")
        }
        window.scrollTo({
            top: 0,
            left: 0
        })
    }, 100);

    setTimeout(() => {
        document.body.classList.remove("body-hidden")
    }, 5000);
})

const translationsEN = {
    header: {
        item1: "Home",
        item2: "About",
        item3: "Career",
        item4: "BMW",
        item5: "Machines",
    },
    about: {
        title: "About",
        description: "Valentina Piaz is a Brazilian drift driver who started racing at a very young age. Known for her aggressive style and passion for cars, she quickly became one of the most recognized young drivers in Brazilian drift.",
        box1: "Years old",
        box2: "Instagram Followers",
        box3: "YouTuber Subscribers",
        box4: "Views on YouTube"
    },
    career: {
        title: "Career",
        box1: "Started driving karts.",
        box2: "First contact with drift.",
        box3: "Champion – Drift Fight.",
        box4: "Started competing in national drift events.",
        box5Title: "2024 - Present",
        box5Description: "Growing presence in motorsport and social media."
    },
    bmw: {
        title: "BMW<br><a>Ambassador</a>",
        description: "Valentina Piaz is an official ambassador of BMW Agulhas Negras, one of the leading BMW dealerships in Brazil.<br><br>The partnership reflects her connection with performance, precision and innovation — values that define both her driving style and the BMW legacy."
    },
    machines: {
        title: "Machines"
    },
    footer: {
        description: "Driven by passion. Powered by speed.",
        box1: "Socials",
        box2: "Navigation",
        box2Item1: "Home",
        box2Item2: "About",
        box2Item3: "Career",
        box2Item4: "BMW",
        box2Item5: "Machines",
        box3: "Contact"
    }
}

const translationsPT = {
    header: {
        item1: "Home",
        item2: "Sobre",
        item3: "Carreira",
        item4: "BMW",
        item5: "Máquinas",
    },
    about: {
        title: "Sobre",
        description: "Valentina Piaz é uma piloto brasileira de drift que começou a competir muito jovem. Conhecida por seu estilo agressivo e paixão por carros, ela rapidamente se tornou uma das jovens pilotos mais reconhecidas no drift brasileiro.",
        box1: "Anos de idade",
        box2: "Seguidores no Instagram",
        box3: "Inscritos no YouTube",
        box4: "Views no YouTube"
    },
    career: {
        title: "Carreira",
        box1: "Começo pilotando karts.",
        box2: "Primeiro contato com o drift.",
        box3: "Campeã – Drift Fight.",
        box4: "Começou a competir em eventos nacionais de drift.",
        box5Title: "2024 - Presente",
        box5Description: "Presença crescente no automobilismo e nas redes sociais."
    },
    bmw: {
        title: "<a>Embaixadora</a><br>BMW",
        description: "Valentina Piaz é embaixadora oficial da BMW Agulhas Negras, uma das principais concessionárias BMW do Brasil. <br><br> A parceria reflete sua ligação com performance, precisão e inovação — valores que definem tanto seu estilo de direção quanto o legado da BMW."
    },
    machines: {
        title: "Máquinas"
    },
    footer: {
        description: "Movida pela paixão. Impulsionada pela velocidade.",
        box1: "Redes Sociais",
        box2: "Navegação",
        box2Item1: "Home",
        box2Item2: "Sobre",
        box2Item3: "Carreira",
        box2Item4: "BMW",
        box2Item5: "Máquinas",
        box3: "Contato"
    }
}

window.addEventListener("load", () => {
    const language = localStorage.getItem("language")
    if (language == "pt"){
        ptLanguage()
    }
})

function toggleLanguage(){
    const language = localStorage.getItem("language")
    if (language == "pt"){
        localStorage.setItem("language", "en")
        enLanguage()
    } else {
        localStorage.setItem("language", "pt")
        ptLanguage()
    }
}

function enLanguage(){
    for (const item in translationsEN){
        if (item == "footer" || item == "header"){
            var section = document.querySelector(`${item}`)
        } else {
            var section = document.querySelector(`#section-${item}`)
        }
        section.querySelectorAll("[data-i18n]").forEach(el => {
            const key = el.getAttribute("data-i18n");
            if (key == "title" || key == "description"){
                el.innerHTML = textoToSpan(translationsEN[item][key]);
            } else {
                el.innerHTML = translationsEN[item][key];
            }
        })
    }
}

function ptLanguage(){
    for (const item in translationsPT){
        if (item == "footer" || item == "header"){
            var section = document.querySelector(`${item}`)
        } else {
            var section = document.querySelector(`#section-${item}`)
        }
        section.querySelectorAll("[data-i18n]").forEach(el => {
            const key = el.getAttribute("data-i18n");
            el.innerHTML = translationsPT[item][key];
        })
    }
}

function textoToSpan(text){
    const   textArray = [...text]
    let     textSpan = ""

    for (let i = 0; i < textArray.length; i++) {
        if (textArray[i] == "<" && textArray[i + 1] == "b"){
            i += 3
            textSpan += "<br>"
        } else if (textArray[i] == "<" && textArray[i + 1] == "a") {
            i += 2
            textSpan += "<a>"
        } else if (textArray[i] == "<" && textArray[i + 1] == "/") {
            i += 3
            textSpan += "</a>"
        }else {
            textSpan += `<span style="position: relative">${textArray[i]}</span>`
        }
        // textSpan += `<span style="position: relative">${textArray[i]}</span>`
    }

    return textSpan
}

function scrollToSection(id_section){
    const section   = document.querySelector(`${id_section}`)

    window.scrollTo({
        top: section.offsetTop,
        left: 0,
        behavior: 'smooth'
    });
}

const isMobile = window.matchMedia("(max-width: 768px)").matches;
window.addEventListener("load", () => {
setTimeout(() => {
if (!isMobile){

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

    const sectionHome   = document.querySelector("#section-home")
    const bgTitleHome   = sectionHome.querySelector(".bg-title")
    const titleHome     = bgTitleHome.querySelector("h1")

    gsap.to("#section-home .bg-title h1 span", {
        opacity: 1,
        filter: "blur(0px)",
        duration: 2,
        ease: "power1.inOut",
        stagger: 0.2,
    })

    gsap.to(bgTitleHome, {
        backdropFilter: "blur(0px)",
        mixBlendMode: "difference",
        duration: 1,
        delay: 3.5,
        ease: "power1.inOut",
    })

    gsap.to(titleHome, {
        fontSize: "14vw",
        bottom: 10,
        duration: 1,
        delay: 3.5,
        ease: "power1.inOut",
    })

    gsap.to(titleHome, {
        filter: "blur(10px)",
        duration: 0.5,
        delay: 3.5,
        ease: "power1.inOut",
    })

    gsap.to(titleHome, {
        filter: "blur(0px)",
        duration: 0.5,
        delay: 4,
        ease: "power1.inOut",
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

    // gsap.to(titleHome, {
    //     y: 200,
    //     scrollTrigger: scrollAnimationHome
    // })

    const sectionAbout      = document.querySelector("#section-about")
    const bodyAbout         = sectionAbout.querySelector(".body") 
    const titleAbout        = bodyAbout.querySelector("h1")
    const descriptionAbout  = bodyAbout.querySelector("p")
    const contentBoxsAbout  = sectionAbout.querySelector(".content-boxs")

    titleAbout.innerHTML        = textoToSpan(titleAbout.innerHTML)
    descriptionAbout.innerHTML  = textoToSpan(descriptionAbout.innerHTML)

    const scrollAnimationAbout = {
        trigger: sectionAbout,
        start: `top+=${window.innerHeight * 0.1} bottom`,
        markers: false,
        // toggleActions: "play reverse play reverse"
        // toggleActions: "play none none reset"
    }

    gsap.from("#section-about h1 span", {
        opacity: 0,
        bottom: -10,
        filter: "blur(10px)",
        duration: 0.5,
        // duration: 1.5,
        ease: "power1.inOut",
        // ease: "elastic.out(1,0.3)",
        stagger: 0.1,
        scrollTrigger: scrollAnimationAbout
    })

    gsap.from("#section-about p span", {
        opacity: 0,
        bottom: -10,
        filter: "blur(10px)",
        duration: 0.5,
        // duration: 1.5,
        ease: "power1.inOut",
        // ease: "elastic.out(1,0.3)",
        stagger: 0.01,
        scrollTrigger: scrollAnimationAbout
    })

    gsap.to(contentBoxsAbout, {
        y: "-35vh",
        ease: "none",
        scrollTrigger: {
            trigger: sectionAbout,
            start: `bottom bottom`,
            end: `bottom+=${window.innerHeight} bottom`,
            scrub: 0.5,
            markers: false,
        }
    })

    gsap.registerPlugin(ScrollTrigger);

    const marquee = document.querySelector(".marquee");
    const ranges = gsap.utils.toArray(".marquee .range");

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
        trigger: document.body,
        start: "top",
        end: "bottom",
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

    const sectionCareer         = document.querySelector("#section-career")
    const bodyCareer            = sectionCareer.querySelector(".body") 
    const contentsCareer        = bodyCareer.querySelector(".contents")
    const contentTitleCareer    = contentsCareer.querySelector(".content-title")
    const titleCareer           = contentTitleCareer.querySelector("h1")
    const contentTimeLine       = contentsCareer.querySelector(".content-timeline")

    titleCareer.innerHTML = textoToSpan(titleCareer.innerHTML)

    gsap.from("#section-career .body .contents .content-title h1 span", {
        opacity: 0,
        bottom: -10,
        filter: "blur(10px)",
        duration: 0.5,
        // duration: 1.5,
        ease: "power1.inOut",
        // ease: "elastic.out(1,0.3)",
        stagger: 0.1,
        scrollTrigger: {
            trigger: sectionCareer,
            start: `top-=${window.innerHeight * 0.7} top`,
            markers: false,
            // toggleActions: "play reverse play reverse"
            // toggleActions: "play none none reset"
        }
    })

    gsap.to(titleCareer, {
        top: "30px",
        fontSize: "8vw",
        // ease: "none",
        scrollTrigger: {
            trigger: sectionCareer,
            start: `top top`,
            end: `top+=${window.innerHeight * 1.5} top`,
            scrub: 0,
            markers: false,
        }
    })

    gsap.to(titleCareer, {
        filter: "blur(50px)",
        scrollTrigger: {
            trigger: sectionCareer,
            start: `top+=${window.innerHeight * 0.7} top`,
            end: `top+=${window.innerHeight * 1.5} top`,
            scrub: 0,
            markers: false,
        }
    })

    gsap.to(contentTimeLine, {
        x: (contentTimeLine.clientWidth * -1) * 2.3,
        ease: "none",
        scrollTrigger: {
            trigger: sectionCareer,
            start: "top top",
            end: `bottom+=${sectionCareer.clientHeight} bottom`,
            scrub: 0,
            markers: false,
        }
    })

    gsap.to(contentTimeLine, {
        // filter: "blur(500px)",
        scrollTrigger: {
            trigger: sectionCareer,
            start: `bottom+=${window.innerHeight * 0.1} bottom`,
            end: `bottom+=${sectionCareer.clientHeight} bottom`,
            scrub: 0,
            markers: false,
        }
    })

    // gsap.to(contentTimeLine, {
    //     x: `+=${contentTimeLine.clientWidth * -1}`,
    //     ease: "none",
    //     scrollTrigger: {
    //         trigger: sectionCareer,
    //         start: "bottom bottom",
    //         end: `bottom+=${sectionCareer.clientHeight} bottom`,
    //         scrub: 0,
    //         markers: true,
    //     }
    // })

    const sectionBmw            = document.querySelector("#section-bmw")
    const titleBmw              = sectionBmw.querySelector("h1")
    const descriptionBmw        = sectionBmw.querySelector("p")
    const contentBoxsBmw        = sectionBmw.querySelector(".content-boxs")
    const column1Bmw            = contentBoxsBmw.querySelector(".column-1")
    const column2Bmw            = contentBoxsBmw.querySelector(".column-2")

    titleBmw.innerHTML        = textoToSpan(titleBmw.innerHTML)
    descriptionBmw.innerHTML  = textoToSpan(descriptionBmw.innerHTML)

    const scrollAnimationBmw = {
        trigger: sectionBmw,
        start: `top+=${window.innerHeight * 0.1} bottom`,
        markers: false,
        // toggleActions: "play reverse play reverse"
        // toggleActions: "play none none reset"
    }

    gsap.from("#section-bmw h1 span", {
        opacity: 0,
        bottom: -10,
        filter: "blur(10px)",
        duration: 0.5,
        // duration: 1.5,
        ease: "power1.inOut",
        // ease: "elastic.out(1,0.3)",
        stagger: 0.1,
        scrollTrigger: scrollAnimationBmw
    })

    gsap.from("#section-bmw p span", {
        opacity: 0,
        bottom: -10,
        filter: "blur(10px)",
        duration: 0.5,
        // duration: 1.5,
        ease: "power1.inOut",
        // ease: "elastic.out(1,0.3)",
        stagger: 0.01,
        scrollTrigger: scrollAnimationBmw
    })

    gsap.to(column1Bmw, {
        y: -100,
        // ease: "none",
        scrollTrigger: {
            trigger: column2Bmw,
            start: "top bottom",
            end: `bottom+=${window.innerHeight} bottom`,
            scrub: 0,
            markers: false,
        }
    })

    const scrollAnimationCareerEBMW = {
        trigger: sectionCareer,
        start: "bottom bottom",
        end: `bottom+=${window.innerHeight} bottom`,
        scrub: 0,
        markers: false,
    }

    gsap.set(sectionBmw, {
        marginTop: 200
    })

    gsap.to(sectionBmw, {
        marginTop: 14,
        scrollTrigger: scrollAnimationCareerEBMW
    })

    gsap.set(sectionCareer, {
        boxShadow: "0px 100px 0px var(--composition-2), 0px 200px 0px var(--secondary)",
    })

    gsap.to(sectionCareer, {
        boxShadow: "0px 7px 0px var(--composition-2), 0px 14px 0px var(--secondary)",
        scrollTrigger: scrollAnimationCareerEBMW
    })

    const sectionMachines       = document.querySelector("#section-machines")
    const phraseMachines        =  sectionMachines.querySelector("h1")
    // const titleMachines         =  sectionMachines.querySelector("h2")
    const contentBoxsMachines   = sectionMachines.querySelector(".content-boxs")
    const column1Machines       = contentBoxsMachines.querySelector(".column-1")
    const column2Machines       = contentBoxsMachines.querySelector(".column-2")

    phraseMachines.innerHTML  = textoToSpan(phraseMachines.innerHTML)
    // titleMachines.innerHTML   = textoToSpan(titleMachines.innerHTML)

    gsap.set(sectionMachines, {
        y: "-20vh"
    })

    gsap.to(sectionMachines, {
        y: 0,
        scrollTrigger: {
            trigger: sectionBmw,
            start: `bottom-=${window.innerHeight * 1.2} top`,
            end: `bottom top`,
            scrub: 0,
            markers: false,
        }
    })

    gsap.from("#section-machines h1 span", {
        opacity: 0,
        bottom: -10,
        filter: "blur(10px)",
        duration: 0.5,
        // duration: 1.5,
        ease: "power1.inOut",
        // ease: "elastic.out(1,0.3)",
        stagger: 0.03,
        scrollTrigger: {
            trigger: sectionMachines,
            start: `top-=${window.innerHeight * 0.7} top`,
            markers: false,
            // toggleActions: "play reverse play reverse"
            // toggleActions: "play none none reset"
        }
    })

    // gsap.from("#section-machines h2 span", {
    //     opacity: 0,
    //     bottom: -10,
    //     filter: "blur(10px)",
    //     duration: 0.5,
    //     // duration: 1.5,
    //     ease: "power1.inOut",
    //     // ease: "elastic.out(1,0.3)",
    //     stagger: 0.05,
    //     scrollTrigger: {
    //         trigger: sectionMachines,
    //         start: `top-=${window.innerHeight * 0.5} top`,
    //         markers: false,
    //         toggleActions: "play reverse play reverse"
    //     }
    // })

    gsap.to(column2Machines, {
        y: -100,
        // ease: "none",
        scrollTrigger: {
            trigger: column1Machines,
            start: "top bottom",
            end: `bottom+=${window.innerHeight} bottom`,
            scrub: 0,
            markers: false,
        }
    })

    const footer = document.querySelector("footer")

    const scrollAnimationMachinesEFooter = {
        trigger: footer,
        start: "top-=200 bottom",
        end: `top+=${window.innerHeight * 0.5} bottom`,
        scrub: 0,
        markers: false,
    }

    gsap.set(sectionMachines, {
        marginBottom: 200
    })

    gsap.to(sectionMachines, {
        marginBottom: 14,
        scrollTrigger: scrollAnimationMachinesEFooter
    })

    gsap.set(footer, {
        boxShadow: "0px -100px 0px var(--composition-2), 0px -200px 0px var(--secondary)",
    })

    gsap.to(footer, {
        boxShadow: "0px -7px 0px var(--composition-2), 0px -14px 0px var(--secondary)",
        scrollTrigger: scrollAnimationMachinesEFooter
    })

} else {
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

    // const sectionHome   = document.querySelector("#section-home")
    // const bgTitleHome   = sectionHome.querySelector(".bg-title")
    // const titleHome     = bgTitleHome.querySelector("h1")

    // const scrollAnimationHome = {
    //     trigger: sectionHome,
    //     start: "top+=10% top",
    //     end: "bottom-=20% top",
    //     scrub: 0,
    //     markers: false
    // }

    // gsap.to(sectionHome, {
    //     opacity: 0.5,
    //     y: "-20%",
    //     filter: "blur(50px) grayscale(1)",
    //     scrollTrigger: scrollAnimationHome
    // })

    const marquee = document.querySelector(".marquee");
    const ranges = gsap.utils.toArray(".marquee .range");

    let baseSpeed = 100; // velocidade base (px por segundo)
    let speedFactor = 5;

    const tween = gsap.to(ranges, {
        xPercent: -100,
        // x: "-100% - 70px",
        repeat: -1,
        ease: "none",
        duration: () => 100 / speedFactor
    });

    // ScrollTrigger.create({
    //     start: 0,
    //     end: "max",
    //     onUpdate: (self) => {
    //         // quanto mais rápido o scroll, maior o boost
    //         speedFactor = 1 + Math.abs(self.getVelocity()) / 150;

    //         gsap.to(tween, {
    //             // xPercent: 100 * self.direction,
    //             timeScale: speedFactor,
    //             duration: 0.1,
    //             ease: "power2.out"
    //         });
    //     }
    // });

    const sectionCareer = document.querySelector("#section-career")
    const sectionBmw    = document.querySelector("#section-bmw")

    const scrollAnimationCareerEBMW = {
        trigger: sectionCareer,
        start: "bottom bottom",
        end: `bottom+=${window.innerHeight} bottom`,
        scrub: 0,
        markers: false,
    }

    gsap.set(sectionBmw, {
        marginTop: 200
    })

    gsap.to(sectionBmw, {
        marginTop: 14,
        scrollTrigger: scrollAnimationCareerEBMW
    })

    gsap.set(sectionCareer, {
        boxShadow: "0px 100px 0px var(--composition-2), 0px 200px 0px var(--secondary)",
    })

    gsap.to(sectionCareer, {
        boxShadow: "0px 7px 0px var(--composition-2), 0px 14px 0px var(--secondary)",
        scrollTrigger: scrollAnimationCareerEBMW
    })

    const sectionMachines = document.querySelector("#section-machines")
    const footer = document.querySelector("footer")

    const scrollAnimationMachinesEFooter = {
        trigger: footer,
        start: "top-=200 bottom",
        end: `top+=${window.innerHeight * 0.5} bottom`,
        scrub: 0,
        markers: false,
    }

    gsap.set(sectionMachines, {
        marginBottom: 200
    })

    gsap.to(sectionMachines, {
        marginBottom: 14,
        scrollTrigger: scrollAnimationMachinesEFooter
    })

    gsap.set(footer, {
        boxShadow: "0px -100px 0px var(--composition-2), 0px -200px 0px var(--secondary)",
    })

    gsap.to(footer, {
        boxShadow: "0px -7px 0px var(--composition-2), 0px -14px 0px var(--secondary)",
        scrollTrigger: scrollAnimationMachinesEFooter
    })

}
}, 1000);
})

window.addEventListener("resize", () => {
    const isMobile = window.matchMedia("(max-width: 768px)").matches;
    if (!isMobile){
        window.location.reload()
    }
})