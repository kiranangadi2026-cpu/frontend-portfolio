let main = document.querySelector('main')
let cursor = document.querySelector('.cursor')
let page4 = document.querySelector('.page-4')

main.addEventListener('mousemove', function (dets) {
    gsap.to(cursor, {
        x: dets.x,
        y: dets.y,
    })
})

page4.addEventListener('mouseenter', function () {
    cursor.style.backgroundColor = 'black'
})
page4.addEventListener('mouseleave', function () {
    cursor.style.backgroundColor = '#ED3901'
})

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

ScrollSmoother.create({
    wrapper: "#smooth-wrapper",
    content: "#smooth-content",
    smooth: 2,
    effects: true
});

document.querySelectorAll('.center-nav p').forEach((item) => {
    item.addEventListener('click', () => {
        const targetId = item.getAttribute('data-target');

        // "Home" just stays in place
        if (targetId === 'home') return;

        const targetEl = document.getElementById(targetId);
        if (!targetEl) return;

        const smoother = ScrollSmoother.get();

        if (smoother) {
            // Use ScrollSmoother's own scrollTo so it doesn't fight the smoothing
            smoother.scrollTo(targetEl, true, "top top");
        } else {
            targetEl.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

function gsapYo() {
    let tl = gsap.timeline()

    // tl.from('.page-1 img',{
    //     scale:1.4,
    //     duration:1
    // })

    tl.from('.loder h1', {
        y: 200,
        duration: 1
    })

    tl.to('.loder', {
        y: '-100%',
        duration: 1,
        delay: 1
    })

    tl.from('nav h1', {
        y: -20,
        // duration:0.5,
        opacity: 0
    })
    tl.from('.center-nav p', {
        y: -20,
        // duration:0.5,
        opacity: 0,
        stagger: 0.3
    })
    tl.from('.right-nav button', {
        y: -20,
        // duration:0.5,
        opacity: 0,
        stagger: 0.3
    })

    tl.from('.text-area p', {
        y: 20,
        // duration:0.5,
        opacity: 0,
        stagger: 0.3
    })
    tl.from('.text-area h3', {
        y: 20,
        // duration:0.5,
        opacity: 0,
        stagger: 0.3
    })
    tl.from('.text-h1 h1', {
        y: 100,
        // duration:0.1,
        // opacity:0,
        stagger: 0.2
    })

    gsap.to('.page-1 img', {
        scale: 1.5,
        scrollTrigger: {
            trigger: '.page-1',
            scroller: 'body',
            scrub: 1.5,
            start: 'top 0%'
        }
    })

    // ----------------page2-------------------

    gsap.to('.right-box', {
        y: '-80%',
        scrollTrigger: {
            trigger: '.page-2',
            scroller: 'body',
            scrub: 3,
            start: 'top 100%',
        }
    }, 0)

    gsap.to('.left-box img', {
        y: '-60%',
        scrollTrigger: {
            trigger: '.page-2 img',
            scroller: 'body',
            scrub: 5,
            start: 'top 100%',
        }
    })


    gsap.to('.scroll-text h1', {
        transform: 'translateX(-100%)',
        duration: 1,
        scrollTrigger: {
            trigger: '.scroll-text h1',
            scroller: 'body',
            scrub: 1,
            start: 'top 90%',
            end: 'top 10%'
        }
    })

    // LEFT BOX — image entrance
    gsap.from(".left-box img", {
        opacity: 0,
        scale: 0.85,
        x: -60,
        duration: 1.3,
        ease: "power3.out",
        scrollTrigger: {
            trigger: ".page-2",
            start: "top 65%",
        }
    });

    // RIGHT BOX — heading, then lines/paragraphs staggered
    gsap.from(".right-box h2", {
        opacity: 0,
        y: 40,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: {
            trigger: ".page-2",
            start: "top 65%",
        }
    });

    gsap.from(".right-box p", {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: "power2.out",
        stagger: 0.18,
        scrollTrigger: {
            trigger: ".right-box",
            start: "top 60%",
        }
    });

    gsap.to(".right-box .line-2", {
        scaleX: 1,
        transformOrigin: "left",
        duration: 0.8,
        ease: "power2.inOut",
        stagger: 0.18,
        scrollTrigger: {
            trigger: ".right-box",
            start: "top 60%",
        }
    });

    // -----------projects-page------------------

    let tl2 = gsap.timeline()


    gsap.from('.pro-head h1', {
        y: 200,
        stagger: 0.1,
        delay: 1,
        scrollTrigger: {
            trigger: '.pro-head',
            scroller: 'body',
            start: 'top 30%',
            // scrub:1
        }
    })

    gsap.to('.left-projects .pros', {
        transform: 'translateY(-100%)',
        scrollTrigger: {
            trigger: '.left-projects img',
            scroller: 'body',
            scrub: 3,
            start: 'top 30%',
        }
    })

    // Projects section dividers draw in
    gsap.to(".projects-section .line", {
        scaleX: 1,
        duration: 1,
        ease: "power2.inOut",
        stagger: 0.3,
        scrollTrigger: {
            trigger: ".projects-section",
            start: "top 70%",
        }
    });

    gsap.utils.toArray(".linee").forEach((line) => {
        gsap.to(line, {
            scaleX: 1,
            duration: 0.9,
            ease: "power2.inOut",
            scrollTrigger: {
                trigger: line,
                start: "top 80%",
            }
        });
    });

    // Project image hover scale (cursor-follow pairs with your existing page4 color-swap)
    document.querySelectorAll(".project-1 img").forEach((img) => {
        img.addEventListener("mouseenter", () => {
            gsap.to(img, { scale: 1.05, duration: 0.5, ease: "power3.out" });
        });
        img.addEventListener("mouseleave", () => {
            gsap.to(img, { scale: 1, duration: 0.5, ease: "power3.out" });
        });
    });

    tl2.from('.project-11 img', {
        y: 200,
        duration: 2,
        opacity: 0,
        scrollTrigger: {
            trigger: '.project-1',
            scroller: 'body',
            start: 'top 50%',
            scrub: 1,
            end: "top 20%"
        }
    }, "rock")
    tl2.from('.project-11 .text', {
        y: 200,
        duration: 2,
        opacity: 0,
        scrollTrigger: {
            trigger: '.project-1',
            scroller: 'body',
            start: 'top 50%',
            scrub: 0.3,
            end: "top 20%"
        }
    }, "rock")

    tl2.from('.project-12 img', {
        y: 200,
        duration: 2,
        opacity: 0,
        scrollTrigger: {
            trigger: '.project-12',
            scroller: 'body',
            start: 'top 50%',
            scrub: 1,
            end: "top 20%"
        }
    }, "rock")
    tl2.from('.project-12 .text', {
        y: 200,
        duration: 2,
        opacity: 0,
        scrollTrigger: {
            trigger: '.project-12',
            scroller: 'body',
            start: 'top 50%',
            scrub: 0.3,
            end: "top 20%"
        }
    }, "rock")

    tl2.from('.project-13 img', {
        y: 200,
        duration: 2,
        opacity: 0,
        scrollTrigger: {
            trigger: '.project-13',
            scroller: 'body',
            start: 'top 50%',
            scrub: 1,
            end: "top 20%"
        }
    }, "rock")
    tl2.from('.project-13 .text', {
        y: 200,
        duration: 2,
        opacity: 0,
        scrollTrigger: {
            trigger: '.project-13',
            scroller: 'body',
            start: 'top 50%',
            scrub: 0.3,
            end: "top 20%"
        }
    }, "rock")

    gsap.from('.text-h11 h1', {
        y: 200,
        duration: 1,
        stagger: 0.2,
        scrollTrigger: {
            trigger: '.text-h11',
            scroller: 'body',
            start: 'top 30%'
        }
    })


}

gsapYo()

gsap.to(".line-1", {
    scaleX: 1,
    duration: 1.5,
    ease: "power3.out",
    stagger: 1,

    scrollTrigger: {
        trigger: ".line-1",
        start: "top 60%",
        end: 'top 10%',
        toggleActions: "play none none reverse",
        scrub: 1,
    }
});

// skill-head reveal (SKILLS THAT / I HAVE LEARNT.)
gsap.from(".text-h11 h1", {
    y: 120,
    opacity: 0,
    duration: 1,
    ease: "power4.out",
    stagger: 0.12,
    scrollTrigger: {
        trigger: ".page-5",
        start: "top 75%",
    }
});
// divider lines draw in
gsap.to(".skills-list .sk-line", {
    scaleX: 1,
    duration: 0.8,
    ease: "power2.inOut",
    stagger: 0.15,
    scrollTrigger: {
        trigger: ".skills-list",
        start: "top 70%",
    }
});

// skill rows fade/slide up with stagger
gsap.from(".skills-list .skill-item", {
    y: 60,
    opacity: 0,
    duration: 0.9,
    ease: "power3.out",
    stagger: 0.15,
    scrollTrigger: {
        trigger: ".skills-list",
        start: "top 65%",
    }
});

// number pop-in per item
gsap.utils.toArray(".skills-list .skill-num").forEach((num) => {
    gsap.from(num, {
        scale: 0.5,
        opacity: 0,
        duration: 0.6,
        ease: "back.out(2)",
        scrollTrigger: {
            trigger: num,
            start: "top 85%",
        }
    });
});
gsap.to('.gun-1 h1', {
    transform: "translate(-40%)",
    duration: 5,
    scrollTrigger: {
        trigger: '.guns',
        scroller: 'body',
        start: 'top 50%',
        scrub: 1,
        end: "top 10%"
    }
})
gsap.to('.gun-2 h1', {
    transform: "translate(-50%)",
    scrollTrigger: {
        trigger: '.guns',
        scroller: 'body',
        start: 'top 50%',
        scrub: 1,
        end: "top 10%"
    }
})
gsap.to('.gun-3 h1', {
    transform: "translate(-20%)",
    scrollTrigger: {
        trigger: '.guns',
        scroller: 'body',
        start: 'top 50%',
        scrub: 1,
        end: "top 10%"
    }
})
gsap.to('.gun-4 h1', {
    transform: "translate(-20%)",
    scrollTrigger: {
        trigger: '.guns',
        scroller: 'body',
        start: 'top 50%',
        scrub: 1,
        end: "top 10%"
    }
})

// gsap.from('.introduction-section p', {
//     opacity: 0,
//     duration: 1,
//     stagger: 1,
//     scrollTrigger: {
//         trigger: '.introduction-section',
//         scroller: 'body',
//         start: 'top 50%',
//         end: "top 20%",
//         scrub: 1
//     }
// })

gsap.from('.page-1 img', {
    scale: 1.5,
    duration: 3,
    scrollTrigger: {
        trigger: '.page-7',
        scroller: 'body',
        scrub: 1.5,
        start: 'top 0%',
        start: 'top 50%',
        end: 'top 0%',
    }
})

// page-6 background scale/reveal as it enters
gsap.from(".page-6", {
    scale: 0.95,
    // opacity: 0,
    duration: 1.2,
    // ease: "power3.out",
    clearProps: "opacity,scale",
    scrollTrigger: {
        trigger: ".page-6",
        start: "top 85%",
        toggleActions: "play none none none",
        once: true,
    }
});

// info-head letters/words reveal (INFORMATION / ABOUT / ME)
gsap.from(".info-head h1", {
    y: 120,
    opacity: 0,
    duration: 1,
    ease: "power4.out",
    stagger: 0.15,
    scrollTrigger: {
        trigger: ".page-6",
        start: "top 75%",
    }
});

// subtle parallax drift on the heading as user scrolls through the page
gsap.to(".info-head", {
    y: -60,
    ease: "none",
    scrollTrigger: {
        trigger: ".page-6",
        start: "top bottom",
        end: "bottom top",
        // scrub: 1,
    }
});

// divider lines draw in
gsap.to(".introduction-section .line-1", {
    scaleX: 1,
    duration: 1,
    ease: "power2.inOut",
    stagger: 0.2,
    scrollTrigger: {
        trigger: ".introduction-section",
        start: "top 70%",
    }
});

// paragraphs fade/slide up with stagger
gsap.from(".introduction-section p", {
    y: 50,
    opacity: 0,
    duration: 0.9,
    ease: "power3.out",
    stagger: 0.25,
    scrollTrigger: {
        trigger: ".introduction-section",
        start: "top 65%",
    }
});

// soft color transition: wheat page-6 blending into black services-page below
gsap.to(".page-6", {
    // filter: "brightness(0.85)",
    ease: "none",
    scrollTrigger: {
        trigger: ".page-6",
        start: "bottom 60%",
        end: "bottom top",
        // scrub: 1,
    }
});


// Services header reveal (matches .over usage elsewhere)
gsap.from(".service-head h1", {
    y: 120,
    opacity: 0,
    duration: 1,
    ease: "power4.out",
    scrollTrigger: {
        trigger: ".services-page",
        start: "top 75%",
    }
});

// Divider lines draw in
gsap.to(".s-line", {
    scaleX: 1,
    duration: 1,
    ease: "power2.inOut",
    stagger: 0.15,
    scrollTrigger: {
        trigger: ".services-list",
        start: "top 70%",
    }
});

// Service rows fade/slide up with stagger
gsap.from(".service-item", {
    y: 60,
    opacity: 0,
    duration: 0.9,
    ease: "power3.out",
    stagger: 0.15,
    scrollTrigger: {
        trigger: ".services-list",
        start: "top 65%",
    }
});

// Subtle number counter-style pop on each item as it enters
gsap.utils.toArray(".service-num").forEach((num) => {
    gsap.from(num, {
        scale: 0.5,
        opacity: 0,
        duration: 0.6,
        ease: "back.out(2)",
        scrollTrigger: {
            trigger: num,
            start: "top 85%",
        }
    });
});

