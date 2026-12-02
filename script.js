// Vaishnavi Educational Centre - script.js
// 1. Mobile menu toggle  2. Photo slider  3. Back-to-top button  4. Form button text
// 5. On phones, keep scrolling into the next page (Home > About > Courses > Gallery > Contact)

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

// ---------- 5. Keep scrolling to the next page (phones only) ----------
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

    const sectionWatcher = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                setActive(entry.target.dataset.page);
            }
        });
    }, { rootMargin: "-40% 0px -55% 0px" });

    // Mark the page we started on so the menu highlight can switch back to it
    const firstMain = document.querySelector("main");
    firstMain.dataset.page = pageOrder[currentIndex];
    sectionWatcher.observe(firstMain);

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
                sectionWatcher.observe(newMain);

                // If the contact form was just added, give it the same button text change
                const newForm = newMain.querySelector("form");
                if (newForm !== null) {
                    const newButton = newForm.querySelector("button[type=submit], button");
                    newForm.addEventListener("submit", function () {
                        if (newButton !== null) {
                            newButton.textContent = "Sending...";
                        }
                    });
                }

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

    const markerWatcher = new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting) {
            loadNextPage();
        }
    }, { rootMargin: "0px 0px 300px 0px" });

    markerWatcher.observe(marker);
}
