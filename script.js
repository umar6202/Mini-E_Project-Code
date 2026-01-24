// 1. SELECT ELEMENTS
const meal_sections = document.querySelectorAll('.section_header');
const navLinks = document.querySelectorAll('nav ul li a');
const navContainer = document.querySelector('nav'); // The container with overflow-x: auto

let last_active = "";

// 2. THE OBSERVER LOGIC (Detects sections without lag)
const observerOptions = {
    rootMargin: '-150px 0px -70% 0px', // Detects section when it's near the top
    threshold: 0
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            if (id !== last_active) {
                last_active = id;
                activateNav(id);
            }
        }
    });
}, observerOptions);

// 3. START WATCHING EACH SECTION
meal_sections.forEach(section => observer.observe(section));

// 4. ACTIVATE AND CENTER LINK (Horizontal Only)
function activateNav(id) {
    navLinks.forEach(link => {
        link.classList.remove('active');
        
        if (link.getAttribute('href').includes(id)) {
            link.classList.add('active');

            // Calculate horizontal center without affecting vertical page scroll
            const linkOffset = link.offsetLeft;
            const linkWidth = link.offsetWidth;
            const containerWidth = navContainer.offsetWidth;
            
            // Move the navbar scrollbar to center the active link
            navContainer.scrollTo({
                left: linkOffset - (containerWidth / 2) + (linkWidth / 2),
                behavior: 'smooth'
            });
        }
    });
}

// // Bootstrap Modal
// var myModal = document.getElementById('myModal')
// var myInput = document.getElementById('myInput')

// myModal.addEventListener('shown.bs.modal', function () {
//   myInput.focus()
// })