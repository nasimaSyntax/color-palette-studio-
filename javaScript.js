const burgerBtn = document.getElementById("burger");
const navSlide = document.querySelector(".navbar");
const closeSide = document.getElementById("closeSide");

burgerBtn.addEventListener("click", function(e) {
    e.stopPropagation();
    navSlide.classList.add("active");
});

closeSide.addEventListener("click", function(e) {
    e.stopPropagation();
    navSlide.classList.remove("active");
});

// Close navbar when clicking outside of it (and outside the burger button)
document.addEventListener("click", function(e) {
    if (!e.target.closest(".navbar") && !e.target.closest("#burger")) {
        navSlide.classList.remove("active");
    }
});

