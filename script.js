// var loader = document.querySelector("#loader")

// setTimeout(function(){

//     loader.style.top="-100%"

// },5000)


// var tl = gsap.timeline()

// tl.from("nav h1, nav h4, nav button",{
//     y:-40,
//     opacity:0,
//     delay:1,
//     duration:1,
//     stagger:0.9

// })


var loader = document.querySelector("#loader");

setTimeout(function () {
    loader.style.top = "-100%";

    var tl = gsap.timeline();

    tl.from("nav h1, nav h4, nav button", {
        y: -40,
        opacity: 0,
        delay:1,
        duration: 0.7,
        stagger: 0.15
    });

    tl.from(".center-part1 h1",{
        x:-300,
        opacity:0,
        duration: 0.5,
    })

     tl.from(".center-part1 p",{
        x:-100,
        opacity: 0,
        duration: 0.4
    })

    tl.from(".center-part2 img",{
        opacity:0,
        duration:0.5
    },"-=0.5")



}, 4000);


var tl2 = gsap.timeline({
    scrollTrigger:{
        trigger:".about",
        scroller:"body",
        start:"top 50%",
        end:"top 0",
        scrub:2
    }
})

tl2.from(".about",{
    x:-300,
    opacity:0,
    duration:1
})

tl2.from(".elem.left.one",{
    x:-300,
    opacity:0,
    duration:1
},"line1")

tl2.from(".elem.right.one",{
    x:300,
    opacity:0,
    duration:1

},"line1")

tl2.from(".elem.left.two",{
    x:-300,
    opacity:0,
    duration:1
},"line2")

tl2.from(".elem.right.two",{
    x:300,
    opacity:0,
    duration:1

},"line2")



// gsap.from(".about h3, .about p",{
//     x:-100,
//     opacity:0,
//     duration:0.5,
//     scrollTrigger:{
//         trigger:".about h3",
//         scroller:"body",
//         markers:true,
//         start:"top 50%"
//     }

// })


// Initialize Lenis
const lenis = new Lenis({
  autoRaf: true,
});

// Listen for the scroll event and log the event data
lenis.on('scroll', (e) => {
  console.log(e);
});