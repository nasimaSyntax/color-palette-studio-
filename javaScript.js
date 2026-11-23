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
//dashboard side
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

    let formatBtn = "";
    let msg ="";
// HEX / RGB / HSL buttons
document.addEventListener("click", function(event) {
    const btn = event.target.closest("[data-btn]");

    if (btn) {
        document.querySelectorAll("[data-btn]").forEach(function(oneData) {
            oneData.classList.remove("active");
        });

        btn.classList.add("active");
        formatBtn = btn.dataset.btn;

        const generateInput = document.getElementById("generateSearch");
        if (!generateInput) return;

        switch (formatBtn) {
            case "hex":
                generateInput.placeholder = "#ff8000";
                break;

            case "rgb":
                generateInput.placeholder = "rgb(124, 211, 80)";
                break;

            case "hsl":
                generateInput.placeholder = "hsl(100, 50%, 23%)";
                break;
        }
    }

    // Generate button
    const generate = event.target.closest("#generateSearchBtn, #generateSubmit");
    if (!generate) return;
    const generateInput = document.getElementById("generateSearch");
    if (!generateInput) return;
    const message = document.getElementById("generate-msg"); 
    const colorValue = generateInput.value.trim();
    if(colorValue === "") {
        message.textContent = "input is empty";
        return;
    } else {
        if(formatBtn === "hex" && !/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(colorValue)) {
            message.textContent = "enter valid HEX !"
            message.style.color = "red";
            return;
        } else {
            message.textContent = "";
        }
        if(formatBtn === "rgb" && !/^rgb\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*\)$/.test(colorValue)) {
            message.textContent = "enter valid RGB !"
            message.style.color = "red";  
            return;  
        } else {
            message.textContent = "";
        }
          if(formatBtn === "hsl" && !/^\(\s*(\d{1,3})\s*,\s*(\d{1,3})%\s*,\s*(\d{1,3})%\s*\)$/.test(colorValue)) {
            message.textContent = "enter valid HSL !"
            message.style.color = "red";  
            return;  
        } else {
            message.textContent = "";
        }

    }
    message.textContent = "";
    generate.textContent = "generating ..";
    let colors;
    if(formatBtn === "hex") {
        colors = setTimeout(function() {
            hexToRgb(colorValue);
        }, 2000)
    }
});

const opcity = [0.1, 0.2, 0.3, 0.4, 0.5];
function hexToRgb(hex) {
   hex = hex.replace("#", "");
   let r = parseInt(hex.slice(0, 2), 16);
   let g = parseInt(hex.slice(2, 4), 16);
   let b = parseInt(hex.slice(4, 6), 16);
   const rgb = [r, g, b]
   hexResult(rgb);
}

function hexResult(r, g, b) {
    const dashboardMain = document.getElementById("dashboard-main");
    if (!dashboardMain) return;

    fetch("pages/details.html")
        .then(res => res.text())
        .then(data => {
            dashboardMain.innerHTML = data;
            const detailsBox = document.querySelector(".result-container");
            if(!detailsBox) return;
            detailsBox.innerHTML = r, g, b;
     });
}
