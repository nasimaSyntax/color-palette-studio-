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
document.addEventListener("click", function(ev) {
    const dashMenu = ev.target.closest("#dashMenu");
    const dashClose = ev.target.closest("#closeDashboard");
    if(dashMenu) {
     const dashSidebar = document.querySelector(".dashboard-sidebar");
     dashSidebar.classList.add("active");
    }
  
    if(dashClose) {
    const dashSidebar = document.querySelector(".dashboard-sidebar");
    dashSidebar.classList.remove("active");
    }
    if(!dashClose && !dashMenu) {
        document.querySelector(".dashboard-sidebar").classList.remove("active");
    }
})
const originalPage = document.getElementById("original-page");
document.addEventListener("click", async function (e) {

    // گرفتن لینک‌هایی که data-link دارند
    const link = e.target.closest("[data-link]");
    if (!link) return;

    e.preventDefault();

    // گرفتن آدرس فایل از data-address
    const address = link.dataset.add;

    // اول داشبورد را لود کن
    if (!document.getElementById("dashboard-main")) {

        try {
            const response = await fetch("pages/dashboard.html");

            if (!response.ok) {
                throw new Error("Dashboard not found");
            }

            const html = await response.text();

            originalPage.innerHTML = html;

        } catch (err) {
            console.error(err);
            originalPage.innerHTML = "<p>Dashboard not found!</p>";
            return;
        }
    }

    // گرفتن main داشبورد
    const dashboardMain = document.getElementById("dashboard-main");

    if (!dashboardMain) return;

    // لود کردن صفحه مورد نظر
    try {
        const response = await fetch(address);

        if (!response.ok) {
            throw new Error("Page not found");
        }

        const html = await response.text();

        dashboardMain.innerHTML = html;

    } catch (err) {
        console.error(err);
        dashboardMain.innerHTML = "<p>Page not found!</p>";
    }

});