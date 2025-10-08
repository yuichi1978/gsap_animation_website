// GSAPとSplitTextのプラグインを登録
gsap.registerPlugin(SplitText, ScrollTrigger);

// 共通化するSplitの処理を関数化
function splitAndAnimate(selector, staggerDelay) {
  const split = new SplitText(selector, { type: "words, chars, lines" });
  const chars = split.chars;
  gsap.set(chars, { autoAlpha: 0, scale: 0, y: 30, rotationX: 10 });
  return gsap.to(chars, {
    autoAlpha: 1,
    scale: 1,
    y: 0,
    rotationX: 0,
    stagger: staggerDelay,
    TransformOrigin: "0% 50%",
    ease: "power2.out",
  });
}

const whatAnimation = gsap.timeline({
  scrollTrigger: {
    trigger: ".what",
    start: "top 55%",
  },
});

whatAnimation
  .from(".what .bg-image", { autoAlpha: 0, duration: 1.0 })
  .from(
    ".what .bg-color",
    { autoAlpha: 0, yPercent: 100, transformOrigin: "center bottom" },
    "<=1"
  )
  .from(".what .back", { autoAlpha: 0, y: -100 }, "<=0.1")
  .from(
    ".what .container .mark-wrapper ul li",
    {
      autoAlpha: 0,
      y: 100,
      stagger: 0.2,
    },
    "<"
  );

// start -----------------------------------------------------------------------------------//
//
//			.worksのアニメーション
//

const worksAnimation = gsap.timeline({
  scrollTrigger: {
    trigger: ".works",
    start: "top 45%",
  },
});

worksAnimation
  .from(".works .bg", {
    autoAlpha: 0,
    filter: "bulr(30px)",
    x: 100,
    y: 100,
    duration: 1.75,
  })
  .from(".works .title h3", { autoAlpha: 0, y: -50 }, "<=0.5")
  .from(".works .title h2", { autoAlpha: 0, y: 50 }, "<=0.1")
  .from(
    ".works .container .splide",
    { autoAlpha: 0, y: 100, duration: 1.5 },
    "<=1"
  );

// start -----------------------------------------------------------------------------------//
//
//			.featureのアニメーション
//

const featureTitleAnimation = gsap.timeline({
  defaults: {
    autoAlpha: 0,
    filter: "blur(30px)",
    x: -100,
    y: 100,
    duration: 0.75,
  },
  scrollTrigger: {
    trigger: ".feature",
    start: "top 45%",
  },
});

featureTitleAnimation
  .from(".feature .container .title .text h3", {
    duration: 1.0,
  })
  .from(".feature .container .title h2", {}, "<=0.25")
  .from(".feature .container .title .thumbnail", { x: 100 }, "<=0.5");

featureBoxes = gsap.utils.toArray(".feature .container .box-wrapper .box");

featureBoxes.forEach((target) => {
  const thumbnail = target.querySelector(".top .thumbnail");
  const textElement = target.querySelectorAll(".top .text .en, .top .text h3");
  const textList = target.querySelectorAll(".top ul li");
  const geometory = target.querySelector(".top .text .geometory");
  const sentence = target.querySelector(".bottom .sentence");

  const featureBoxAnimation = gsap.timeline({
    defaults: {
      autoAlpha: 0,
      filter: "blur(30px)",
      x: -100,
      y: 100,
      duration: 0.75,
    },
    scrollTrigger: {
      trigger: target,
      start: "top 45%",
    },
  });

  featureBoxAnimation
    .from(thumbnail, { duration: 1.0 })
    .from(textElement, {}, "<=0.25")
    .from(textList, { x: 100, stagger: 0.1 }, "-=0.5")
    .from(geometory, { x: 100 }, "<")
    .from(sentence, { x: 100 }, "<");
});

// start -----------------------------------------------------------------------------------//
//
//			.meritのアニメーション
//

const meritTitleAnimation = gsap.timeline({
  defaults: {
    autoAlpha: 0,
    filter: "blur(30px)",
    scale: 2,
    duration: 1.15,
  },
  scrollTrigger: {
    trigger: ".merit .title",
    start: "top 55%",
  },
});

meritTitleAnimation
  .from(".merit .container .title h3", {})
  .from(".merit .container .title h2", {}, "<");

meritBoxes = gsap.utils.toArray(".merit .container .box-wrapper .box");

meritBoxes.forEach((target) => {
  const thumbElements = target.querySelectorAll(".thumb-wrapper .thumb");
  const textElements = target.querySelectorAll(
    ".text .back, .text .inset .semi-title .number, .text .inset .semi-title h3, .text .inset .sentence"
  );

  const meritBoxAnimation = gsap.timeline({
    defaults: {
      autoAlpha: 0,
      filter: "blur(30px)",
      x: -100,
      y: 100,
      duration: 0.75,
    },
    scrollTrigger: {
      trigger: target,
      start: "top 45%",
    },
  });

  meritBoxAnimation
    .from(thumbElements, {
      x: (i) => (i % 2 === 0 ? -100 : 100),
      stagger: 0.1,
      duration: 1.0,
    })
    .from(
      textElements,
      {
        stagger: 0.1,
      },
      "<=0.25"
    );
});

// start -----------------------------------------------------------------------------------//
//
//			.flowのアニメーション
//

const flowTitleAnimation = gsap.timeline({
  defaults: {
    autoAlpha: 0,
    filter: "blur(30px)",
    scale: 2,
    duration: 1.15,
  },
  scrollTrigger: {
    trigger: ".flow .title",
    start: "top 55%",
  },
});

flowTitleAnimation
  .from(".flow .container .title h3", {})
  .from(".flow .container .title h2", {}, "<");

floeBoxes = gsap.utils.toArray(".flow .container .box-wrapper .box");

floeBoxes.forEach((target) => {
  const numberElement = target.querySelector(".box .inner .number");
  const titleElement = target.querySelector(".text h3");
  const sentenceElement = target.querySelectorAll(".text .sentence");

  const flowBoxAnimation = gsap.timeline({
    defaults: {
      ease: "power2.out",
    },
    scrollTrigger: {
      trigger: target,
      start: "top 80%",
    },
  });

  flowBoxAnimation
    .from(numberElement, {
      autoAlpha: 0,
      filter: "blur(30px)",
      y: -50,
      duration: 0.6,
    })
    .from(
      titleElement,
      { autoAlpha: 0, filter: "bulr(30px)", y: -50, duration: 0.6 },
      "-=0.3"
    )
    .from(
      sentenceElement,
      { autoAlpha: 0, filter: "blur(30px)", duration: 0.6, stagger: 0.1 },
      "-=0.4"
    );
});

// start -----------------------------------------------------------------------------------//
//
//			.ctaのアニメーション
//

const ctaElements = gsap.utils.toArray(".cta");

ctaElements.forEach((target) => {
  const ctaInnerElement = target.querySelector(".cta .container .inner");
  const ctaTitleElement = target.querySelector(".cta .container h2");
  const ctaSentence = target.querySelector(
    ".cat .container .inner .block .sentence"
  );
  const ctaBlockList = target.querySelectorAll(
    ".cta .container .inner .block ul li"
  );
  const ctaBlockForm = target.querySelectorAll(
    ".cta .container .inner .block .form "
  );

  const ctaAnimation = gsap.timeline({
    defaults: {
      autoAlpha: 0,
      filter: "blur(30px)",
      y: 100,
      duration: 0.75,
    },
    scrollTrigger: {
      trigger: target,
      start: "top 45%",
    },
  });

  ctaAnimation
    .from(ctaInnerElement, { filter: "blur(60px)", duration: 1.9 })
    .from(ctaTitleElement, { x: -100, duration: 1.0 }, "-=0.5")
    .from(ctaSentence, { x: -100 }, "<=0.25")
    .from(ctaBlockList, { x: 100, stagger: 0.1 }, "-=0.5")
    .from(ctaBlockForm, { x: 100 }, "<");
});

// start -----------------------------------------------------------------------------------//
//
//			.footerのアニメーション
//

// 初期設定
const footer = document.querySelector(".footer");
const footerLogoPlane = document.querySelector(".footer .logo .plane");
const footerWhite = document.querySelector(".footer .logo .white");
const footerLinks = footer.querySelectorAll(
  ".container .top nav ul li a, .container .privacy p a, .container .copyright small"
);

gsap.set(footer, {
  backgroundImage:
    "linear-gradient(90deg, rgba(210, 210, 210, 1) 0%, rgba(255, 255, 255, 1) 100%)",
});
gsap.set(footerLinks, {
  color: "#111",
});
gsap.set(footerWhite, {
  autoAlpha: 0,
});

// アニメーションの設定
const footerAnimation = gsap.timeline({
  scrollTrigger: {
    trigger: footer,
    start: "top 45%",
  },
});

footerAnimation
  .to(footer, {
    backgroundImage:
      "linear-gradient(90deg, rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 1) 100%",
    duration: 1.25,
  })
  .to(
    footerLogoPlane,
    {
      autoAlpha: 0,
    },
    "<"
  )
  .to(
    footerWhite,
    {
      autoAlpha: 1,
    },
    "<"
  )
  .to(
    footerLinks,
    {
      color: "#fff",
      stagger: 0.25,
    },
    "<=0.5"
  );
