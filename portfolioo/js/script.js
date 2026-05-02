window.addEventListener('load', () => {
    if (typeof gsap !== "undefined") {

        // تأكيد ظهور العناصر قبل البدء
        gsap.set(".social-icons a, .scroll-container", { opacity: 1, visibility: "visible" });

        const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

        tl.from(".navbar", { y: -50, opacity: 0, duration: 1 })
          .from(".startPortfolio", { scale: 0.8, opacity: 0, duration: 0.6 }, "-=0.5")
          .from(".secont-title", { y: 40, opacity: 0, duration: 0.8 }, "-=0.4")
          .from(".third-title", { y: 40, opacity: 0, duration: 0.8 }, "-=0.6")
          .from(".fourth-title", { y: 30, opacity: 0, duration: 0.8 }, "-=0.6")
          .from(".button-of-firstsec .btn", { y: 20, opacity: 0, duration: 0.6, stagger: 0.2 }, "-=0.5");

        // الجزء اللي كان فيه المشكلة - عملته بطريقة الـ Reveal
        tl.from(".social-icons a", {
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: "back.out(1.7)"
        }, "-=0.3")
        .from(".scroll-container", {
            y: 20,
            opacity: 0,
            duration: 0.8
        }, "-=0.4");

        // حركة الدائرة المستمرة
        gsap.to(".circle-of-scroll", {
            y: 25,
            duration: 1,
            repeat: -1,
            yoyo: true,
            ease: "power1.inOut"
        });
    }
});

// كود السكرول بتاعك
const scrollBtn = document.getElementById('scrollBtn'); 
if(scrollBtn) {
    scrollBtn.addEventListener('click', () => { 
        scrollBtn.classList.add('active'); 
        const aboutSection = document.getElementById('about');
        if(aboutSection) {
            aboutSection.scrollIntoView({ behavior: 'smooth' }); 
        }
    });
}
// function moveIndicator(el) { indicator.style.width = el.offsetWidth + 'px'; indicator.style.left = el.offsetLeft + 'px'; }

// links.forEach(link => { link.addEventListener('click', e => { e.preventDefault(); links.forEach(l => l.classList.remove('active')); link.classList.add('active'); moveIndicator(link); document.querySelector(link.getAttribute('href')) .scrollIntoView({ behavior: 'smooth' }); }); });

// moveIndicator(document.querySelector('.nav-link.active'));



// const counters = document.querySelectorAll('.counter');

// counters.forEach(counter => {
//   let start = 0;
//   const target = +counter.dataset.target;
//   const speed = 30;

//   const update = () => {
//     if (start < target) {
//       start++;
//       counter.textContent = start + "+";
//       setTimeout(update, speed);
//     } else {
//       counter.textContent = target + "+";
//     }
//   };

//   update();
// });


// جزء الداتا ويدث في سيكشن النسب المئويه
// document.addEventListener("DOMContentLoaded", function () {
//   const bars = document.querySelectorAll(".progress div");

//   const observer = new IntersectionObserver((entries) => {
//     entries.forEach(entry => {
//       if (entry.isIntersecting) {
//         const bar = entry.target;
//         const value = bar.dataset.width;
//         bar.style.width = value + "%";
//         observer.unobserve(bar);
//       }
//     });
//   }, { threshold: 0.5 });

//   bars.forEach(bar => {
//     bar.style.width = "0%";
//     observer.observe(bar);
//   });
// });

document.addEventListener("DOMContentLoaded", function () {
  const pills = document.querySelectorAll(".filter-skill");
  const skillItems = document.querySelectorAll(".skill-item");
  const cardContainers = document.querySelectorAll(".skill-group-card");

  function animateProgress() {
    const bars = document.querySelectorAll(".progress div");
    bars.forEach(bar => {
      const parent = bar.closest(".skill-item");
      if (!parent.classList.contains("skill-hidden")) {
        const value = bar.parentElement.parentElement.querySelector('.progress div').getAttribute('data-width');
        setTimeout(() => {
            bar.style.width = value + "%";
        }, 100);
      } else {
        bar.style.width = "0%";
      }
    });
  }

  pills.forEach(pill => {
    pill.addEventListener("click", function () {
      const filter = this.getAttribute("data-filter");

      pills.forEach(p => p.classList.remove("active"));
      this.classList.add("active");

      cardContainers.forEach(container => {
        let hasVisibleSkill = false;
        const items = container.querySelectorAll(".skill-item");

        items.forEach(item => {
          const skillName = item.getAttribute("data-skill");

          if (filter === "all" || skillName === filter) {
            item.classList.remove("skill-hidden");
            hasVisibleSkill = true;
          } else {
            item.classList.add("skill-hidden");
          }
        });

        if (!hasVisibleSkill) {
          container.classList.add("card-hidden");
        } else {
          container.classList.remove("card-hidden");
        }
      });

      animateProgress();
    });
  });

  animateProgress();
});



//////////
gsap.registerPlugin(ScrollTrigger);

gsap.to(".bg-circle", {
    duration: 15,
    x: "60vw",
    y: "30vh",
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
});

gsap.set(".main-card, .small-card, .career-card", { opacity: 0, y: 30 });

const aboutTl = gsap.timeline({
    scrollTrigger: {
        trigger: "#about",
        start: "top 80%", 
        toggleActions: "play none none none"
    }
});

aboutTl.from(".about-label, .main-title, .sub-text", {
    y: 20,
    opacity: 0,
    duration: 0.4,
    stagger: 0.08
})

.to(".main-card, .small-card, .career-card", {
    y: 0,
    opacity: 1,
    duration: 0.5,
    stagger: 0.1,
    ease: "power2.out"
}, "-=0.3")

.to(".blue-line, .purple-line", {
    scaleX: 1,            
    duration: 0.8,        
    ease: "power2.inOut"  
}, "-=0.6")

.from(".stats h3", {
    innerText: 0,
    duration: 1,
    snap: { innerText: 1 },
    stagger: 0.1,
    
    onUpdate: function() {
        this.targets().forEach(target => {
            if (target.innerText.indexOf('+') === -1) {
                target.innerText += "+";
            }
        });
    }
}, "-=0.5")

.from(".card-text, .timeline li, .small-card h6, .small-card p", {
    opacity: 0,
    x: -5,
    duration: 0.3,
    stagger: 0.01 
}, "-=0.4");








// document.addEventListener("DOMContentLoaded", function () {

//   const buttons = document.querySelectorAll(".filter-btn");
//   const cards = document.querySelectorAll(".project-card");

//   buttons.forEach(button => {

//     button.addEventListener("click", function () {

//       const filter = this.dataset.filter;

//       buttons.forEach(btn => btn.classList.remove("active"));
//       this.classList.add("active");

//       cards.forEach(card => {

//         if (filter === "all" || card.dataset.category === filter) {
//           card.classList.remove("hide");
//         } else {
//           card.classList.add("hide");
//         }

//       });

//     });

//   });

// });

gsap.registerPlugin(ScrollTrigger);
document.addEventListener("DOMContentLoaded", function () {
    gsap.registerPlugin(ScrollTrigger);

    function animateBarsAndNumbers() {
        document.querySelectorAll('.skill-item').forEach(item => {
            if (window.getComputedStyle(item).display !== 'none') {
                const bar = item.querySelector('.progress div');
                const percentText = item.querySelector('.percentage');
                const targetWidth = parseFloat(bar.getAttribute('data-width'));

                gsap.to(bar, {
                    width: targetWidth + "%",
                    duration: 1.2,
                    ease: "power2.out",
                    overwrite: true
                });

                gsap.fromTo(percentText, { innerText: 0 }, {
                    innerText: targetWidth,
                    duration: 1.2,
                    snap: { innerText: 1 },
                    onUpdate: function() {
                        percentText.innerText = Math.floor(percentText.innerText) + "%";
                    }
                });
            }
        });
    }

    const skillsTl = gsap.timeline({
        scrollTrigger: {
            trigger: ".section-3",
            start: "top 75%",
            onEnter: animateBarsAndNumbers 
        }
    });

    skillsTl.from(".header-of-skills", { y: 30, opacity: 0, duration: 0.6 })
    .to(".tech-pills .pill", {
        opacity: 1,
        y: 0,
        duration: 0.5,
        stagger: 0.05,
        ease: "back.out(2)"
    }, "-=0.3")
    .from(".skill-group-card", { y: 40, opacity: 0, duration: 0.6, stagger: 0.1 }, "-=0.4")
    .to(".line-next-txt, .line-next-txtdev", {
        scaleX: 1,
        duration: 0.6,
        ease: "power2.out",
        stagger: 0.1
    }, "-=0.5");

    const filterPills = document.querySelectorAll(".filter-skill");
    
    filterPills.forEach(pill => {
        pill.addEventListener("click", function() {
            const filter = this.getAttribute("data-filter").trim(); 
            
            filterPills.forEach(p => p.classList.remove("active"));
            this.classList.add("active");

            document.querySelectorAll(".skill-group-card").forEach(card => {
                let cardHasVisibleSkill = false;
                const itemsInCard = card.querySelectorAll(".skill-item");

                itemsInCard.forEach(item => {
                    const skillName = item.getAttribute("data-skill");
                    const bar = item.querySelector('.progress div');
                    
                    if (filter === "all" || skillName === filter) {
                        item.style.display = "block";
                        cardHasVisibleSkill = true;
                    } else {
                        item.style.display = "none";
                        gsap.set(bar, { width: 0 }); 
                    }
                });

                if (cardHasVisibleSkill) {
                    gsap.to(card, { opacity: 1, display: "flex", duration: 0.3 });
                } else {
                    gsap.to(card, { opacity: 0, display: "none", duration: 0.3 });
                }
            });

            setTimeout(animateBarsAndNumbers, 350);
        });
    });
});





////////
document.addEventListener("DOMContentLoaded", function () {
    gsap.registerPlugin(ScrollTrigger);

    const projectsTl = gsap.timeline({
        scrollTrigger: {
            trigger: ".section-4",
            start: "top 75%",
            // toggleActions: "play none none none"
        }
    });

    projectsTl.to(".section-4 .sub-title, .section-4 .main-title, .section-4 .description-ofProjects", { 
        autoAlpha: 1, 
        y: 0, 
        duration: 0.5,
        stagger: 0.1,
        ease: "power2.out",
        startAt: { y: 30, opacity: 0 } 
    })
    .to(".filter-btn", {
        autoAlpha: 1,
        y: 0,
        duration: 0.4,
        stagger: 0.05,
        ease: "back.out(2)" 
    }, "-=0.3")
  
    .to(".project-card", { 
        autoAlpha: 1,
        y: 0, 
        duration: 0.5, 
        stagger: 0.08,
        ease: "power2.out"
    }, "-=0.3");

    const filterBtns = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");
    
    filterBtns.forEach(btn => {
        btn.addEventListener("click", function() {
            const filter = this.getAttribute("data-filter").trim();
            
            filterBtns.forEach(b => b.classList.remove("active"));
            this.classList.add("active");

            projectCards.forEach(card => {
                const category = card.getAttribute("data-category");
                
                if (filter === "all" || category === filter) {
                    card.style.display = "block";
                    gsap.to(card, { 
                        autoAlpha: 1, 
                        scale: 1, 
                        duration: 0.3,
                        ease: "power2.out"
                    });
                } else {
                    gsap.to(card, { 
                        autoAlpha: 0, 
                        scale: 0.95, 
                        duration: 0.3,
                        onComplete: () => card.style.display = "none"
                    });
                }
            });
        });
    });
});

/////////
document.addEventListener("DOMContentLoaded", function () {
    gsap.registerPlugin(ScrollTrigger);

    const journeyTl = gsap.timeline({
        scrollTrigger: {
            trigger: ".section-5",
            start: "top 75%",
            toggleActions: "play none none none"
        }
    });

    journeyTl.to(".section-5 .section-header", {
        autoAlpha: 1,
        y: 0,
        duration: 0.6,
        ease: "power2.out",
        startAt: { y: 30 }
    })

    .from(".timeline::before", {
        scaleY: 0,
        transformOrigin: "top",
        duration: 1,
        ease: "none"
    }, "-=0.3")

    .to(".timeline-item", {
        autoAlpha: 1,
        x: 0,
        duration: 0.6,
        stagger: 0.2,
        ease: "power2.out",
        onStart: function() {
            gsap.from(this.targets(), {
                x: (i, target) => target.classList.contains('left') ? -30 : 30,
                overwrite: "auto"
            });
        }
    }, "-=0.8");
});





document.addEventListener("DOMContentLoaded", function () {
    gsap.registerPlugin(ScrollTrigger);

    const contactTl = gsap.timeline({
        scrollTrigger: {
            trigger: ".section-6",
            start: "top 75%", 
            toggleActions: "play none none none"
        }
    });

    contactTl.to(".section-6 .section-header", {
        autoAlpha: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
        startAt: { y: 50 }
    })

    .to(".section-6 .info-card, .section-6 .info-card-avilable", {
        autoAlpha: 1,
        x: 0,
        duration: 0.7,
        stagger: 0.2, 
        ease: "back.out(1.2)", 
        startAt: { x: -50 } 
    }, "-=0.4") 

    .to(".section-6 .form-card", {
        autoAlpha: 1,
        x: 0,
        duration: 0.8,
        ease: "power3.out",
        startAt: { x: 50 } 
    }, "-=0.6"); 
///مش شغال
    gsap.from(".send-btn", {
        scrollTrigger: {
            trigger: ".send-btn",
            start: "top 95%"
        },
        scale: 0.9,
        opacity: 0,
        duration: 0.5,
        delay: 0.5,
        ease: "elastic.out(1, 0.5)"
    });
});
document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    alert("Message Sent Successfully 🚀");
});


document.addEventListener("DOMContentLoaded", function () {
    gsap.registerPlugin(ScrollTrigger);

    const footerTl = gsap.timeline({
        scrollTrigger: {
            trigger: ".portfolio-footer",
            start: "top 90%", 
            toggleActions: "play none none none"
        }
    });

    footerTl.to(".footer-top > div", {
        autoAlpha: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
        startAt: { y: 40 }
    })

    .from(".social-icons a", {
        scale: 0,
        opacity: 0,
        duration: 0.5,
        stagger: 0.1,
        ease: "back.out(1.7)"
    }, "-=0.5")

    .to(".footer-line", {
        autoAlpha: 1,
        width: "100%", 
        duration: 1,
        ease: "expo.inOut"
    }, "-=0.3")

    .to(".footer-bottom", {
        autoAlpha: 1,
        y: 0,
        duration: 0.6,
        ease: "power2.out",
        startAt: { y: 20 }
    }, "-=0.4");

    const backBtn = document.getElementById("backToTop");
    backBtn.addEventListener("mouseenter", () => {
        gsap.to(".back-to-top i", { y: -5, repeat: -1, yoyo: true, duration: 0.4 });
    });
    backBtn.addEventListener("mouseleave", () => {
        gsap.to(".back-to-top i", { y: 0, duration: 0.3 });
    });
});