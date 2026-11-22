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
const originalPage = document.getElementById("original-page");
document.addEventListener("click", async function (e) {
    // fetch dashboard in index file
    const data = e.target.closest("[data-link]");
    if (data) {
        e.preventDefault();
        const dataPage = data.dataset.link;
        const response = await fetch("pages/dashboard.html");
        const content = await response.text();
        originalPage.innerHTML = content;
    }
    // Dashboard menu
    const dashMenu = e.target.closest("#dashMenu");
    if (dashMenu) {
        const dashboardSidebar = document.querySelector(".dashboard-sidebar");
        if (!dashboardSidebar) return;
        dashboardSidebar.classList.add("active");
    }
    const dashClose = e.target.closest("#closeDashboard");
    if(dashClose) {
        const dashboardSidebar = document.querySelector(".dashboard-sidebar");
        if (!dashboardSidebar) return;
        dashboardSidebar.classList.remove("active");
    }
 
});

//files
document.addEventListener("click", async function(e) {
    const home = e.target.closest("[data-home]");

if (home) {
    window.location.href = "../index.html";
    return;
}
    const dashboardMain = document.getElementById("dashboard-main");
    if (!dashboardMain) return; // Not on dashboard page, do nothing

    const clicked = e.target.closest("[data-side]");
    if (!clicked) return;

    e.preventDefault();

    // Update active state on sidebar links
    document.querySelectorAll(".dashboard-sidebar [data-side]").forEach(function(item) {
        item.classList.remove("active");
    });
    clicked.classList.add("active");
    const file = clicked.dataset.file; // fixed: was dataset.file
    const filePath = `${file}`; // fixed: added path prefix

    try {
        const response = await fetch(filePath);
        if (!response.ok) {
            throw new Error("file not found");
        }
        const html = await response.text();
        dashboardMain.innerHTML = html;
         document.querySelector(".dashboard-sidebar").classList.remove("active");
    } catch (err) {
        console.error(err);
        dashboardMain.innerHTML = "not found";
    }
});