//index sidebar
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
document.addEventListener("click", function(e) {
    if (!e.target.closest(".navbar") && !e.target.closest("#burger")) {
        navSlide.classList.remove("active");
    }
});
//dashboard sidebar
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
            const dashSidebar = document.querySelector(".dashboard-sidebar");
        dashSidebar.classList.remove("active");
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
        // حذف active از تمام لینک‌های سایدبار
document.querySelectorAll("[data-side]").forEach(function(item) {
    item.classList.remove("active");
});
// پیدا کردن لینک سایدبار مطابق آدرس فایل
const sideLink = document.querySelector(`[data-file="${address}"]`);
// فعال کردن لینک مربوطه
if (sideLink) {
    sideLink.classList.add("active");
}

    } catch (err) {
        console.error(err);
        dashboardMain.innerHTML = "<p>Page not found!</p>";
    }

});
document.addEventListener("click", async function(e) {

    const clicked = e.target.closest("[data-side]");
    const home = e.target.closest("[data-home]");
if (home) {
    window.location.href = "index.html";
}
    if (!clicked) return;

    e.preventDefault();

    const dashboardMain = document.getElementById("dashboard-main");
    if (!dashboardMain) return;

    // گرفتن آدرس فایل
    const file = clicked.dataset.file;

    // Active کردن لینک انتخاب شده
    document.querySelectorAll("[data-side]").forEach(function(item) {
        item.classList.remove("active");
    });

    clicked.classList.add("active");

    // نمایش محتوای فایل
    try {
        const response = await fetch(file);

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
