function pageOneAnimation() {
  let h1 = document.querySelector(".center-left h1");

  h1Text = h1.textContent;
  let splittedText = h1Text.split("");

  let clutter = "";

  splittedText.forEach(function (elem, idx) {
    clutter += `<span class="center-h1">${elem}</span>`;
  });

  h1.innerHTML = clutter;

  let tl = gsap.timeline();

  tl.from("nav h1, nav h4, nav button", {
    y: -35,
    opacity: 0,
    duration: 0.7,
    stagger: 0.2,
    delay: 0.7,
  });

  tl.from(
    ".center-left p",
    {
      y: -40,
      opacity: 0,
      stagger: 0.5,
      duration: 1,
    },
    "-=1.7"
  );

  tl.from(
    ".center-left .center-h1",
    {
      opacity: 0,
      y: -15,
      stagger: 0.1,
      duration: 1.4,
      repeat: -1,
    },
    "-=2"
  );

  gsap.from(".center-right img", {
    rotate: 45,
    scale: 0.5,
    duration: 0.7,
    delay: 0.7,
    opacity: 0,
  });

  tl.from(
    ".company-logo img",
    {
      y: 50,
      stagger: 0.2,
      duration: 0.3,
      opacity: 0,
    },
    "-=5"
  );

  tl.from(".center-left button", {
    scale: 0.5,
    opacity: 0,
    rotate: 360,
    duration: 1,
  });

  let navbtn = document.querySelector(".part2 button");

  navbtn.addEventListener("mouseover", function () {
    gsap.from(".part2 button", {
      backgroundColor: "black",
      color: "white",
      duration: 0.9,
    });
  });
}



// Section-2

function pageTwoAnimation(){
    
    gsap.from(".topText h1", {
  x: -200,
  scrollTrigger: {
      trigger: ".topText h1",
    scroller: "body",
    start: "top 50%",
  },
});




let tl2 = gsap.timeline({
    scrollTrigger:{
        trigger:".section2",
        scroller:"body",
        // markers:true,
        start:"top 60%",
        end:"top -50%",
        scrub:2
        
    }
});


tl2.from("#left1",{
    x:-200,
    duration:0.6,
    opacity:0,
    
},"anim1")
tl2.from("#right1",{
    x:200,
    duration:0.6,
    opacity:0
    
},"anim1")



tl2.from("#left2",{
    x:-200,
    duration:0.6,
    opacity:0
    
},"anim2")
tl2.from("#right2",{
    x:200,
    duration:0.6,
    opacity:0
    
},"anim2")
}

pageOneAnimation();
pageTwoAnimation();