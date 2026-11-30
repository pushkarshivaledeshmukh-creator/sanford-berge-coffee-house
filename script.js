// Mobile navigation menu toggle
const menuToggleBtn = document.getElementById("menuToggleBtn");
const mainNav = document.getElementById("mainNav");

if (menuToggleBtn && mainNav) {
    menuToggleBtn.addEventListener("click", function () {
        mainNav.classList.toggle("open");
    });
}

// Gallery spotlight slider using modular arithmetic
const spotlightImage = document.getElementById("spotlightImage");
const spotlightTitle = document.getElementById("spotlightTitle");
const prevPhotoBtn = document.getElementById("prevPhotoBtn");
const nextPhotoBtn = document.getElementById("nextPhotoBtn");

const gallerySlides = [
    {
        src: "./images/hot-coffee.webp",
        alt: "Latte art served in a dark cup at Sanford Berge Coffee House",
        label: "Hot Coffee & Latte Art"
    },
    {
        src: "./images/cold-drink.webp",
        alt: "Chilled drink poured over ice with cookies beside it",
        label: "Chilled Drinks & Cookies"
    },
    {
        src: "./images/chocolate-cake.webp",
        alt: "Slice of rich chocolate layer cake",
        label: "Chocolate Cake Slice"
    },
    {
        src: "./images/snacks-burgers.webp",
        alt: "Gourmet veggie burger and crispy fries served on a wooden board",
        label: "Burgers & Crispy Fries"
    },
    {
        src: "./images/cafe-interior.webp",
        alt: "Warm coffee house table setup at Sanford Berge Coffee House",
        label: "Cafe Table Setup in Kothrud"
    }
];

let currentSlideIndex = 0;

function updateSpotlight(index) {
    const totalSlides = gallerySlides.length;
    currentSlideIndex = ((index % totalSlides) + totalSlides) % totalSlides;
    const activeSlide = gallerySlides[currentSlideIndex];

    spotlightImage.setAttribute("src", activeSlide.src);
    spotlightImage.setAttribute("alt", activeSlide.alt);
    spotlightTitle.textContent = activeSlide.label + " (" + (currentSlideIndex + 1) + " of " + totalSlides + ")";
}

if (spotlightImage && spotlightTitle && prevPhotoBtn && nextPhotoBtn) {
    nextPhotoBtn.addEventListener("click", function () {
        updateSpotlight(currentSlideIndex + 1);
    });

    prevPhotoBtn.addEventListener("click", function () {
        updateSpotlight(currentSlideIndex - 1);
    });
}

// Contact form validation helper
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", function (e) {
        const guestName = document.getElementById("guestName").value.trim();
        const guestEmail = document.getElementById("guestEmail").value.trim();
        const guestCount = parseInt(document.getElementById("guestCount").value, 10);
        const guestMessage = document.getElementById("guestMessage").value.trim();

        if (guestName.length < 2) {
            formFeedback.textContent = "Please enter your full name (at least 2 characters).";
            return;
        }

        if (guestEmail.indexOf("@") === -1) {
            formFeedback.textContent = "Please enter a valid email address.";
            return;
        }

        if (isNaN(guestCount) || guestCount < 1) {
            formFeedback.textContent = "Please enter at least 1 guest.";
            return;
        }

        if (guestMessage.length < 3) {
            formFeedback.textContent = "Please enter a short note or request.";
            return;
        }

        formFeedback.textContent = "Thank you, " + guestName + "! Your request is ready to send.";
    });
}
