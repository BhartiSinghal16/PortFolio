// Typed.js animations
var typed = new Typed(".text", {
    strings: ["Frontend Developer", "Backend Developer", "Web Developer"],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
});

var typed = new Typed(".text1", {
    strings: ["Singhal"],
    typeSpeed: 100,
    backSpeed: 100,
    backDelay: 1000,
    loop: true
});

// Project image toggle
document.querySelectorAll('.row img').forEach(image => {
    image.addEventListener('click', function () {
        this.classList.toggle('clicked');
        const layer = this.nextElementSibling;
        if (this.classList.contains('clicked')) {
            layer.style.height = '100%';
        } else {
            layer.style.height = '0';
        }
    });
});

// Skill circle animation on scroll
const skillSection = document.querySelector('.skills');
const skillCircles = document.querySelectorAll('.circle');

const observer = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
        skillCircles.forEach(circle => {
            circle.classList.add('animate');
        });
        observer.disconnect(); // only run once
    }
}, {
    threshold: 0.5
});

if (skillSection) {
    observer.observe(skillSection);
}

