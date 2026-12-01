
// Display a welcome message when the website loads
window.addEventListener("load", function () {
    console.log("Welcome to Ramya's Portfolio!");
});

// Highlight the active navigation link
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {

        navLinks.forEach(function (item) {
            item.classList.remove("active");
        });

        link.classList.add("active");
    });
});

// Show a message when the Explore More button is clicked
const exploreButton = document.querySelector(".btn");

exploreButton.addEventListener("click", function () {
    console.log("Thanks for exploring my portfolio!");
});

// Contact section interaction
const githubLink = document.querySelector("#contact a");

githubLink.addEventListener("click", function () {
    console.log("Opening my GitHub profile!");
});
