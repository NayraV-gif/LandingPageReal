// ===============================
// MODO OSCURO FIJO
// ===============================

document.body.classList.add('dark');

// ===============================
// SCROLL REVEAL
// ===============================

const reveals = document.querySelectorAll('.reveal');

const revealOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.75;

    reveals.forEach((el, index) => {
        const elTop = el.getBoundingClientRect().top;

        if (elTop < triggerBottom && !el.classList.contains('active')) {
            el.style.transitionDelay = `${(index % 4) * 0.1}s`;
            el.classList.add('active');
        }
    });
};

window.addEventListener('scroll', revealOnScroll, { passive: true });
window.addEventListener('load', revealOnScroll);

// ===============================
// CARRUSEL PRO (SEGURO)
// ===============================

(function () {
    const carousel = document.querySelector('.tools-carousel');
    const track = document.querySelector('.tools-track');

    if (!carousel || !track) return;

    const originals = Array.from(track.children);

    let uid = 0;

    originals.forEach((item) => {
        const clone = item.cloneNode(true);

        const svgs = clone.querySelectorAll('svg');

        svgs.forEach((svg) => {
            const elementsWithId = svg.querySelectorAll('[id]');
            const idMap = {};

            elementsWithId.forEach((el) => {
                const oldId = el.id;
                const newId = `svg-${uid++}`;

                idMap[oldId] = newId;
                el.id = newId;
            });

            Object.entries(idMap).forEach(([oldId, newId]) => {
                svg.querySelectorAll('*').forEach((node) => {
                    if (node.getAttribute('fill')?.includes(`#${oldId}`)) {
                        node.setAttribute('fill', `url(#${newId})`);
                    }

                    if (node.getAttribute('filter')?.includes(`#${oldId}`)) {
                        node.setAttribute('filter', `url(#${newId})`);
                    }

                    if (node.getAttribute('href') === `#${oldId}`) {
                        node.setAttribute('href', `#${newId}`);
                    }

                    if (node.getAttribute('xlink:href') === `#${oldId}`) {
                        node.setAttribute('xlink:href', `#${newId}`);
                    }
                });
            });
        });

        track.appendChild(clone);
    });

    let speed = window.innerWidth < 768 ? 0.5 : 0.8;
    let pos = 0;
    let paused = false;

    function animate() {
        if (!paused) {
            pos -= speed;

            const resetPoint = track.scrollWidth / 2;

            if (Math.abs(pos) >= resetPoint) pos = 0;

            track.style.transform = `translateX(${pos}px)`;
        }

        requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);

    carousel.addEventListener('mouseenter', () => paused = true);
    carousel.addEventListener('mouseleave', () => paused = false);

    window.addEventListener('resize', () => {
        speed = window.innerWidth < 768 ? 0.5 : 0.8;
    });

})();

// ===============================
// NAVBAR SCROLL EFFECT
// ===============================

const navbarBg = document.querySelector('.navbar-bg');
const heroSection = document.querySelector('.hero') || document.querySelector('.page-projects .section');

const updateNavbarBg = () => {
    if (!navbarBg || !heroSection) return;

    const threshold = navbarBg.offsetHeight;
    const heroBottom = heroSection.getBoundingClientRect().bottom;

    if (heroBottom <= threshold) {
        navbarBg.classList.add('solid');
    } else {
        navbarBg.classList.remove('solid');
    }
};

window.addEventListener('scroll', updateNavbarBg, { passive: true });
window.addEventListener('load', updateNavbarBg);
window.addEventListener('resize', updateNavbarBg);

// ===============================
// CARRUSEL FOTOS (PROYECTOS)
// ===============================

(function () {
    const carousels = document.querySelectorAll('.project-carousel');

    carousels.forEach(carousel => {
        const images = carousel.querySelectorAll('.carousel-img');
        if (images.length <= 1) return;

        let currentIndex = 0;

        setInterval(() => {
            images[currentIndex].classList.remove('active');
            currentIndex = (currentIndex + 1) % images.length;
            images[currentIndex].classList.add('active');
        }, 3000); // Cambiar cada 3 segundos
    });
})();

/* ================================
   CONTACT FORM - EMAILJS
================================ */

emailjs.init("Ltn0JkxOnjxfCbdh-");

const form =
    document.getElementById("contact-form");

const formMessage =
    document.getElementById("form-message");

if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        emailjs.sendForm(
            "service_jp6l1rj",
            "template_mvtwik8",
            this
        )

        .then(() => {

            formMessage.innerText =
                "Gracias, en breve me pondré en contacto contigo.";

            formMessage.style.color =
                "#7dffb3";

            form.reset();

        })

        .catch((error) => {

            console.error(error);

            formMessage.innerText =
                "Hubo un error al enviar el mensaje.";

            formMessage.style.color =
                "#ff7a85";
        });

    });

}