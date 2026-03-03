// Select elements
let bg = document.getElementById("bg");
let moon = document.getElementById("moon");
let mountain = document.getElementById("mountain");
let road = document.getElementById("road");
let text = document.getElementById("text");


// Add scroll event listener
window.addEventListener('scroll', function(){
    var value = window.scrollY;        // get scroll position

    // Calculate new positions based on scroll value
    bg.style.top = value * 0.5 + 'px';      // moves at 50% speed
    moon.style.left = -value * 0.5 + 'px';  // moves left at 50% speed
    mountain.style.top = -value * 0.15 + 'px';  // moves up slowly (15% speed)
    road.style.top = value * 0.15 + 'px';       // moves down slowly (15% speed)
    text.style.top = value * 1 + 'px';          // moves at 100% speed
})




// DESKTOP: ACCORDION (Button)

const buttons = document.querySelectorAll(".faq-container button");

buttons.forEach( button => {
    button.addEventListener( 'click', () => {
        const faq = button.nextElementSibling;
        const icon = button.children[0];        // indeks selalu mulai dari 0 (karena button cuma punya 1 anak yaitu svg)
        // const icon = button.children['svg'];    // alternatif lain: lebih simple (langsung cari anak dari button yang namanya "svg")
        
        faq.classList.toggle('show');
        icon.classList.toggle('rotate');
    })
})