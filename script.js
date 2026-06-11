/* =========================
   TYPING ANIMATION
========================= */

const textArray = [

    "Aspiring Web Developer",
    "UI/UX Designer",
    "React Enthusiast",
    "Continuos Learner",
    "Team Collaborator",
    "Creative Thinker",
    "Problem Solver"

];

let textIndex = 0;
let charIndex = 0;

const typingElement =
document.getElementById("typing");

function typeText(){

    if(charIndex < textArray[textIndex].length){

        typingElement.textContent +=
        textArray[textIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeText,100);

    }else{

        setTimeout(eraseText,1500);

    }
}

function eraseText(){

    if(charIndex > 0){

        typingElement.textContent =
        textArray[textIndex].substring(
            0,
            charIndex - 1
        );

        charIndex--;

        setTimeout(eraseText,50);

    }else{

        textIndex++;

        if(textIndex >= textArray.length){
            textIndex = 0;
        }

        setTimeout(typeText,500);
    }
}

document.addEventListener(
    "DOMContentLoaded",
    typeText
);

/* =========================
   PARTICLE BACKGROUND
========================= */

particlesJS("particles-js",{

    particles:{

        number:{
            value:80,
            density:{
                enable:true,
                value_area:800
            }
        },

        color:{
            value:"#00e5ff"
        },

        shape:{
            type:"circle"
        },

        opacity:{
            value:0.5,
            random:false
        },

        size:{
            value:3,
            random:true
        },

        line_linked:{

            enable:true,

            distance:150,

            color:"#00e5ff",

            opacity:0.3,

            width:1
        },

        move:{

            enable:true,

            speed:2,

            direction:"none",

            random:false,

            straight:false,

            out_mode:"out",

            bounce:false
        }
    },

    interactivity:{

        detect_on:"canvas",

        events:{

            onhover:{
                enable:true,
                mode:"grab"
            },

            onclick:{
                enable:true,
                mode:"push"
            },

            resize:true
        },

        modes:{

            grab:{

                distance:180,

                line_linked:{
                    opacity:0.8
                }
            },

            push:{
                particles_nb:4
            }
        }
    },

    retina_detect:true
});

/* =========================
   SCROLL REVEAL ANIMATION
========================= */

const revealElements = document.querySelectorAll(
    ".skill-card, .project-card, .about-text, .contact-info"
);

function revealOnScroll(){

    revealElements.forEach(element=>{

        const elementTop =
        element.getBoundingClientRect().top;

        const windowHeight =
        window.innerHeight;

        if(elementTop < windowHeight - 100){

            element.style.opacity = "1";

            element.style.transform =
            "translateY(0)";
        }
    });
}

revealElements.forEach(element=>{

    element.style.opacity = "0";

    element.style.transform =
    "translateY(50px)";

    element.style.transition =
    "all .8s ease";
});

window.addEventListener(
    "scroll",
    revealOnScroll
);

revealOnScroll();

/* =========================
   ACTIVE NAVIGATION
========================= */

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const sectionTop =
        section.offsetTop - 200;

        if(pageYOffset >= sectionTop){

            current =
            section.getAttribute("id");
        }
    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(
            link.getAttribute("href")
            === "#" + current
        ){

            link.classList.add("active");
        }
    });
});

/* =========================
   NAVBAR SHADOW ON SCROLL
========================= */

const navbar =
document.querySelector("nav");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 50){

        navbar.style.boxShadow =
        "0 0 20px rgba(0,229,255,0.3)";

    }else{

        navbar.style.boxShadow =
        "none";
    }
});

/* =========================
   CONTACT FORM
========================= */

const form =
document.querySelector(".contact-form");

form.addEventListener(
    "submit",
    function(e){

        e.preventDefault();

        alert(
            "Message sent successfully!"
        );

        form.reset();
    }
);

/* =========================
   SMOOTH BUTTON HOVER EFFECT
========================= */

const buttons =
document.querySelectorAll(".btn");

buttons.forEach(button=>{

    button.addEventListener(
        "mouseenter",
        ()=>{

            button.style.transform =
            "translateY(-5px) scale(1.03)";
        }
    );

    button.addEventListener(
        "mouseleave",
        ()=>{

            button.style.transform =
            "translateY(0) scale(1)";
        }
    );
});

/* =========================
   OPTIONAL CUSTOM CURSOR
========================= */

// Uncomment if needed

/*
const cursor =
document.createElement("div");

cursor.classList.add("cursor");

document.body.appendChild(cursor);

document.addEventListener(
"mousemove",
e=>{

cursor.style.left =
e.clientX + "px";

cursor.style.top =
e.clientY + "px";

});
*/