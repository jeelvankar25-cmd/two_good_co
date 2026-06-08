function loco() {
  gsap.registerPlugin(ScrollTrigger);

  const locoScroll = new LocomotiveScroll({
    el: document.querySelector("main"),
    smooth: true,
  });
  locoScroll.on("scroll", ScrollTrigger.update);

  ScrollTrigger.scrollerProxy("main", {
    scrollTop(value) {
      return arguments.length
        ? locoScroll.scrollTo(value, 0, 0)
        : locoScroll.scroll.instance.scroll.y;
    },
    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight,
      };
    },
    pinType: document.querySelector("main").style.transform
      ? "transform"
      : "fixed",
  });

  ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

  ScrollTrigger.refresh();
}
loco();

function scroll_anim() {
  gsap.to(".svg-container svg", {
    transform: "translateY(-100%)",
    scrollTrigger: {
      trigger: ".svg-container svg",
      scroller: "main",
      // markers: true,
      start: "top -10%",
      scrub: 1,
    },
  });

  gsap.to("nav .nav-links", {
    y: -25,
    opacity: 0,
    scrollTrigger: {
      trigger: "nav .nav-links",
      scroller: "main",
      // markers: true,
      start: "top -10%",
      scrub: 1,
    },
  });
}
scroll_anim();

function loading_animation() {
  let tl = gsap.timeline();
  tl.from(".svg-container", {
    y: -25,
    opacity: 0,
    delay: 0.1,
  });
  tl.from("nav .nav-links h4", {
    y: -25,
    opacity: 0,
    stagger: {
      amount: 0.1,
    },
  });
  tl.from("nav .nav-icons", {
    y: -25,
    opacity: 0,
  });
  tl.from("#page1 h1", {
    y: 100,
    opacity: 0,
    delay: 0.2,
    stagger: {
      amount: 0.1,
    },
  });
  tl.from(".video-container video", {
    opacity: 0,
    scale: 0,
    duration: 0.7,
  });
}
loading_animation();

function video_cont_animation() {
  let desktop = 1024;
  // console.log(window.innerWidth);
  if (desktop <= window.innerWidth) {
    let video_cont = document.querySelector(".video-container");
    let play = document.querySelector(".play");
    video_cont.addEventListener("mouseenter", function () {
      gsap.to(play, {
        opacity: 1,
        scale: 1,
      });
    });
    video_cont.addEventListener("mouseleave", function () {
      gsap.to(play, {
        opacity: 0,
        scale: 0,
      });
    });
    video_cont.addEventListener("mousemove", function (info) {
      gsap.to(play, {
        left: info.x - 70,
        top: info.y - 70,
      });
    });
  }
}
video_cont_animation();

function page3_circle() {
  let desktop = 1024;
  if (desktop <= window.innerWidth) {
    document.addEventListener("mousemove", function (info) {
      gsap.to(".circle", {
        left: info.x,
        top: info.y,
      });
    });

    document.querySelectorAll(".card").forEach(function (card) {
      card.addEventListener("mouseenter", function (info) {
        gsap.to(".circle", {
          transform: `translate(-50%,-50%) scale(1)`,
        });
      });
      card.addEventListener("mouseleave", function (info) {
        gsap.to(".circle", {
          transform: "translate(-50%,-50%) scale(0)",
        });
      });
    });
  }
}
page3_circle();
