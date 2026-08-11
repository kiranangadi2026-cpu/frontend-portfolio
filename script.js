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
        transform: 'translateY(-80%)',
        scrollTrigger: {
            trigger: '.page-2',
            scroller: 'body',
            scrub: 3,
            start: 'top 100%',

        }
    }, 0)
    gsap.to('.left-box img', {
        transform: 'translateY(-60%)',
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

    // -----------projects-page------------------

    let tl2 = gsap.timeline()


    gsap.from('.pro-head h1', {
        y: 100,
        stagger: 0.1,
        scrollTrigger: {
            trigger: '.page-4',
            scroller: 'body',
            start: 'top 50%',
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
gsap.from(".skills-list h1", {
    opacity: 0,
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

gsap.from('.introduction-section p', {
    opacity: 0,
    duration: 1,
    stagger: 1,
    scrollTrigger: {
        trigger: '.introduction-section',
        scroller: 'body',
        start: 'top 50%',
        end: "top 20%",
        scrub: 1
    }
})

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
gsap.from('.info-head h1', {
    y: 100,
    stagger: 0.3,
    scrollTrigger: {
        trigger: '.info-head h1',
        scroller: "body",
        start: 'top 80%'
    }
})


