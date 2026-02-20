document.addEventListener("DOMContentLoaded", function () {
    const form = document.querySelector('.contact-form');
    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            alert('Mesajınız başarıyla gönderildi!');
            form.reset();
        });
    }

    const ScrollToTopBtn = document.getElementById('ScrollToTopBtn');
});


window.onscroll = function () {
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        ScrollToTopBtn.style.display = "block";
    }
    else {
        ScrollToTopBtn.style.display = "none";
    }
};

ScrollToTopBtn.addEventListener('click', function () {
    window.scrollTo({
        top: 0, behavior: 'smooth'
    });
});

const toggleButton = document.getElementById('darkModeToggle');
toggleButton.addEventListener('click', function () {
    document.body.classList.toggle('dark-mode');

    toggleButton.classList.toggle('dark');

    if (document.body.classList.contains('dark-mode')) {
        toggleButton.innerText = 'Açık Mod';
    } else {
        toggleButton.innerText = 'Karanlık Mod';
    }
});

const searchInput = document.getElementById('projectSearch');
const projectCards = document.querySelectorAll('.project-card');

searchInput.addEventListener('input', function () {
    const searchTerm = this.value.toLowerCase();
    projectCards.forEach(card => {
        const projectTitle = card.querySelector('h3').innerText.toLowerCase();
        if (projectTitle.includes(searchTerm)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    })
});

window.addEventListener('load', () => {
    const skills = document.querySelectorAll('.skill-fill');
    skills.forEach((bar) => {

        const targetWidth = bar.style.width;

        bar.style.width = '0';

        setTimeout(() => {
            bar.style.width = targetWidth;
        }, 500);
    });
});


const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector(".navbar nav");

menuToggle.addEventListener("click", function () {
    nav.classList.toggle("active");
});

