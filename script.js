// Vaishnavi Educational Centre - script.js
// 1. Mobile menu toggle  2. Photo slider  3. Back-to-top button  4. Form button text

// ---------- 1. Mobile menu toggle ----------
const menuButton = document.getElementById("menu-button");
const navArea = document.getElementById("nav-area");

menuButton.addEventListener("click", function () {
    // Adds the "show" class if it is missing, removes it if it is there
    navArea.classList.toggle("show");

    if (navArea.classList.contains("show")) {
        menuButton.textContent = "Close";
    } else {
        menuButton.textContent = "Menu";
    }
});

// ---------- 2. Photo slider (only on the home page) ----------
const sliderImage = document.getElementById("slider-image");

if (sliderImage !== null) {
    const sliderCaption = document.getElementById("slider-caption");
    const prevButton = document.getElementById("prev-button");
    const nextButton = document.getElementById("next-button");

    // Each slide is an object with a picture and a caption
    const slides = [
        { src: "images/batch-recent.webp", text: "Students with the founder and teachers, recent batch" },
        { src: "images/batch-1990s.webp", text: "A large student batch from the early years" },
        { src: "images/classroom-old.webp", text: "In the classroom, early years" },
        { src: "images/gathering-1.webp", text: "A centre gathering at the old campus" }
    ];

    let currentSlide = 0;

    function showSlide(index) {
        sliderImage.setAttribute("src", slides[index].src);
        sliderImage.setAttribute("alt", slides[index].text);
        sliderCaption.textContent = slides[index].text;
    }

    function nextSlide() {
        // % makes the index go back to 0 after the last slide
        currentSlide = (currentSlide + 1) % slides.length;
        showSlide(currentSlide);
    }

    function prevSlide() {
        // Adding slides.length stops the index from becoming negative
        currentSlide = (currentSlide - 1 + slides.length) % slides.length;
        showSlide(currentSlide);
    }

    nextButton.addEventListener("click", nextSlide);
    prevButton.addEventListener("click", prevSlide);

    // Move to the next photo automatically every 4 seconds
    setInterval(nextSlide, 4000);
}

// ---------- 3. Back-to-top button ----------
const topButton = document.getElementById("top-button");

window.addEventListener("scroll", function () {
    // Show the button only after scrolling down 400 pixels
    if (window.scrollY > 400) {
        topButton.classList.add("visible");
    } else {
        topButton.classList.remove("visible");
    }
});

// ---------- 4. Contact form ----------
// The browser checks required, minlength and maxlength before submitting.
// When the form does submit, we change the button text so the user knows it is sending.
const contactForm = document.getElementById("contact-form");

if (contactForm !== null) {
    const submitButton = document.getElementById("submit-button");

    contactForm.addEventListener("submit", function () {
        submitButton.textContent = "Sending...";
    });
}
