// NavBar Highlight Current Section of the Grid

// The Event Listener tells the browser: "run code when Scroll." 
window.addEventListener('scroll', () => {                                           // Arrow Function () => {}
    let current_state = "";                                                         // Variable Declare

    //Query Select, In HTML file, find every element that matches a specific CSS name. e.g. finds all the links in your menu
    const meal_sections = document.querySelectorAll('.section_header');    // Selects all your category banners
    const navLinks = document.querySelectorAll('nav ul li a');                      // Selects all your Nav Anchor Link

    // use For Each Loop to Extract Single meal_section from meal_sections, Use Arrow Function
    meal_sections.forEach(meal_section => {
        const sectionTop = meal_section.offsetTop;                                // Checks if the section is near the top of the viewport

        // IF Condition
         if (window.scrollY >= sectionTop - 100) {
            current_state = meal_section.getAttribute('id');                             //current_state variable Intialize
        }
    });

    navLinks.forEach(link =>{
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current_state)) {
            link.classList.add('active');
        }
    });
});