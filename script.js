const menu = document.getElementById("menuToggle");
const nav = document.getElementById("navMenu");

menu.onclick = () => {
    nav.classList.toggle("open");

    if (nav.classList.contains("open")) {
        menu.textContent = "✕";
    } else {
        menu.textContent = "☰";
    }
};


const navLinks = document.querySelectorAll("#navMenu a");

navLinks.forEach((link) => {

    link.onclick = () => {
        nav.classList.remove("open");
        menu.textContent = "☰";
    };

});


const topBtn = document.getElementById("top");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {
        topBtn.classList.add("show");
    } else {
        topBtn.classList.remove("show");
    }

});


topBtn.onclick = () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

};


const links = document.querySelectorAll("#navMenu a");
const sections = document.querySelectorAll("section[id]");


window.addEventListener("scroll", () => {

    let currentSection = "";

    sections.forEach((section) => {

        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 140) {
            currentSection = section.id;
        }

    });


    links.forEach((link) => {

        const linkTarget = link.getAttribute("href");

        if (linkTarget === "#" + currentSection) {
            link.classList.add("active");
        } else {
            link.classList.remove("active");
        }

    });

});