// Welcome Message
window.onload = function () {
    console.log("Welcome to Job Portal");
};

// Search Button
const searchBtn = document.querySelector(".search-box button");

if (searchBtn) {
    searchBtn.addEventListener("click", function () {

        const job = document.querySelectorAll(".search-box input")[0].value;
        const location = document.querySelectorAll(".search-box input")[1].value;

        if (job === "" || location === "") {
            alert("Please enter Job Title and Location.");
        } else {
            alert(`Searching for "${job}" jobs in "${location}"...`);
        }
    });
}

// Navbar Scroll Effect
window.addEventListener("scroll", function () {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {
        navbar.style.background = "#2563eb";
        navbar.style.transition = "0.3s";
        navbar.style.boxShadow = "0 4px 15px rgba(0,0,0,0.2)";

        document.querySelectorAll(".navbar a").forEach(link => {
            link.style.color = "#fff";
        });

        document.querySelector(".logo h2").style.color = "#fff";

    } else {

        navbar.style.background = "#fff";

        document.querySelectorAll(".navbar a").forEach(link => {
            link.style.color = "#333";
        });

        document.querySelector(".logo h2").style.color = "#2563eb";
    }

});

// Apply Button
const applyButtons = document.querySelectorAll(".job-card button");

applyButtons.forEach(button => {

    button.addEventListener("click", function () {

        alert("Application submitted successfully!");

    });

});

// Card Hover Animation
const cards = document.querySelectorAll(".card, .job-card, .why-card, .testimonial");

cards.forEach(card => {

    card.addEventListener("mouseenter", function () {

        this.style.transform = "translateY(-10px)";
        this.style.transition = "0.3s";

    });

    card.addEventListener("mouseleave", function () {

        this.style.transform = "translateY(0px)";

    });

});

// Fade-in Animation
const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0px)";

        }

    });

});

cards.forEach(card => {

    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = "0.8s";

    observer.observe(card);

});

// Footer Year
const footer = document.querySelector(".copy");

if (footer) {
    footer.innerHTML = `© ${new Date().getFullYear()} Job Portal. All Rights Reserved.`;
}