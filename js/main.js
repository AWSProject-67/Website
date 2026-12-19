const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.padding = "12px 24px";
        navbar.style.background= "rgba(8,17,32,.72)";
        navbar.style.boxShadow =
            "0 10px 35px rgba(0,0,0,.35)";
    } else {
        navbar.style.padding = "16px 30px";
        navbar.style.background =
            "rgba(255,255,255,.05)";
        navbar.style.boxShadow = "none";
    }
});

const orb = document.querySelector(".hero-orb");

document.addEventListener("mousemove",(e)=>{

    const x=(e.clientX/window.innerWidth-.5)*30;
    const y=(e.clientY/window.innerHeight-.5)*30;

    orb.style.transform=
    `translate(${x}px,${y}px)`;

});