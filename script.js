// Vaishnavi Educational Centre - script.js
// 1. Mobile menu toggle  2. Photo slider  3. Back-to-top button
// 4. On phones, keep scrolling into the next page (Home > About > Courses > Gallery > Contact)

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

// ---------- 4. Keep scrolling to the next page (phones only) ----------
// When a phone user reaches the bottom of a page, the next page's content
// is loaded and added underneath, so they can scroll through the whole site.
const pageOrder = ["index.html", "about.html", "courses.html", "gallery.html", "contact.html"];

if (window.innerWidth <= 700) {
    // Work out which page we are on (an empty name means the home page)
    let currentFile = window.location.pathname.split("/").pop();
    let currentIndex = pageOrder.indexOf(currentFile);
    if (currentIndex === -1) {
        currentIndex = 0;
    }
    let nextIndex = currentIndex + 1;
    let loading = false;

    const footer = document.querySelector(".footer");
    const navLinks = document.querySelectorAll(".nav-links a");

    // An invisible marker just above the footer. When it comes into view, load the next page.
    const marker = document.createElement("div");
    footer.before(marker);

    // Highlights the menu link of the page section currently on screen
    function setActive(fileName) {
        navLinks.forEach(function (link) {
            if (link.getAttribute("href") === fileName) {
                link.classList.add("active");
            } else {
                link.classList.remove("active");
            }
        });
    }

    // Mark the page we started on
    document.querySelector("main").dataset.page = pageOrder[currentIndex];

    function loadNextPage() {
        if (loading || nextIndex >= pageOrder.length) {
            return;
        }
        loading = true;
        const fileName = pageOrder[nextIndex];

        fetch(fileName)
            .then(function (response) {
                return response.text();
            })
            .then(function (html) {
                // Turn the text into a page and take only its main content
                const page = new DOMParser().parseFromString(html, "text/html");
                const newMain = page.querySelector("main");
                if (newMain === null) {
                    return;
                }
                newMain.dataset.page = fileName;
                marker.before(newMain);

                nextIndex = nextIndex + 1;
            })
            .catch(function () {
                // If loading fails, stop trying so the page still works normally
                nextIndex = pageOrder.length;
            })
            .finally(function () {
                loading = false;
                // If the marker is still on screen (short page), load the next one too
                const box = marker.getBoundingClientRect();
                if (box.top < window.innerHeight + 300) {
                    loadNextPage();
                }
            });
    }

    // Each time the user scrolls, check if the marker is close to the bottom of the screen
    window.addEventListener("scroll", function () {
        const box = marker.getBoundingClientRect();
        if (box.top < window.innerHeight + 300) {
            loadNextPage();
        }

        // Highlight the menu link of the last page section that has reached the middle of the screen
        const sections = document.querySelectorAll("main");
        let current = sections[0].dataset.page;
        sections.forEach(function (section) {
            if (section.getBoundingClientRect().top < window.innerHeight / 2) {
                current = section.dataset.page;
            }
        });
        setActive(current);
    });
}
