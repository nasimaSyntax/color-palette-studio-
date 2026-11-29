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
    const dashSidebar = document.querySelector(".dashboard-sidebar");
    if (!dashSidebar) return;
    if (dashMenu) {
        dashSidebar.classList.add("active");
    }
    if (dashClose) {
        dashSidebar.classList.remove("active");
    }
    if (
        !dashMenu &&
        !dashClose &&
        !ev.target.closest(".dashboard-sidebar")
    ) {
        dashSidebar.classList.remove("active");
    }
});

const  accountBtn = document.querySelector(".user");
const  accountModalForms = document.querySelector(".formsModal");
const  closetModalForms = document.querySelector("#closeFormsModal");
const  formBtns = document.querySelectorAll(".formBtns");
const signBox = document.getElementById("signupBox");
const loginBox = document.getElementById("loginBox");

accountBtn.addEventListener("click", function() {
   accountModalForms.classList.add("show");
})
closetModalForms.addEventListener("click", function() {
    accountModalForms.classList.remove("show");
})
formBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        const clicked = btn.dataset.form;
        formBtns.forEach(formBtn => formBtn.classList.toggle("active", formBtn.dataset.form === clicked));
        btn.classList.add("active");
        document.querySelectorAll(".form-grid").forEach(box => box.classList.remove("active"));
        document.getElementById(clicked).classList.add("active");
    });
})
const originalPage = document.getElementById("original-page");
let imageUpload;
document.addEventListener("click", async function (e) {
    const link = e.target.closest("[data-link]");
    if (!link) return;
    e.preventDefault();
    const address = link.dataset.add;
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
  if(address === "pages/explore.html") {
            const exploreBox = document.querySelector(".explore-box");
            if(!exploreBox) return;
            const generateExploree = document.getElementById("explore-more");
            if(!generateExploree) return;
            generateExploree.addEventListener("click", function() {
                fetch("pages/generate.html")
                .then(res => res.text())
                .then(deta => {
                    dashboardMain.innerHTML = deta;
                })
            })
            fetch("./explore.json")
            .then(res => res.json())
.then(data => {

    exploreBox.innerHTML = data.map(palette => {
        return createExploreCart(palette).outerHTML;
    }).join("");
exploreBox.addEventListener("click", function(e) {

    const arrow = e.target.closest(".arrow-explore");
    if (!arrow) return;

    const id = arrow.dataset.id;

    const selected = data.find(palette => palette.id == id);
    if (!selected) return;

    const details = document.createElement("div");
    details.classList.add("palette-details");

    details.innerHTML = `
        <h2>${selected.name}</h2>

        <div class="exploreColors">
            ${selected.colors.map(color => `
                <div class="colorBox2" style="background-color: ${color}">
                    ${color}
                </div>
            `).join("")}
        </div>
    `;

    exploreBox.innerHTML = "";
    exploreBox.appendChild(details);

});
});

        }
        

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
let exploreDeta =[];
document.addEventListener("click", async function(e) {
    const clicked = e.target.closest("[data-side]");
    const home = e.target.closest("[data-home]");
    if (home) {
        window.location.href = "./index.html";
        return;
    }
    if (!clicked) return;
    e.preventDefault();
    const dashboardMain = document.getElementById("dashboard-main");
    if (!dashboardMain) return;
    const dataValue = clicked.dataset.side;
    const file = clicked.dataset.file;
    // Active link
    document.querySelectorAll("[data-side]").forEach(item => {
        item.classList.remove("active");
    });
    clicked.classList.add("active");

    try {
        const response = await fetch(file);
        if (!response.ok) {
            throw new Error("Page not found");
        }
        const html = await response.text();
        dashboardMain.innerHTML = html;
        if(file === "pages/explore.html") {
            const exploreBox = document.querySelector(".explore-box");
            if(!exploreBox) return;
            const generateExploree = document.getElementById("explore-more");
            if(!generateExploree) return;
            generateExploree.addEventListener("click", function() {
                fetch("pages/generate.html")
                .then(res => res.text())
                .then(deta => {
                    dashboardMain.innerHTML = deta;
                })
            })
            fetch("./explore.json")
            .then(res => res.json())
            .then(data => {
         exploreDeta = data;
       exploreBox.innerHTML = exploreDeta.map(palette => {
        return createExploreCart(palette).outerHTML;
         }).join("");
      exploreBox.addEventListener("click", function(e) {

    const arrow = e.target.closest(".arrow-explore");
    if (!arrow) return;

    const id = arrow.dataset.id;

    const selected = data.find(palette => palette.id == id);
    if (!selected) return;

    const details = document.createElement("div");
    details.classList.add("palette-details");

    details.innerHTML = `
        <h2>${selected.name}</h2>

        <div class="exploreColors">
            ${selected.colors.map(color => `
                <div class="colorBox2" style="background-color: ${color}">
                    ${color}
                </div>
            `).join("")}
        </div>
    `;
    details.addEventListener("click", (c) => {
        const boxColor = c.target.closest(".colorBox2");
        if(!boxColor) return;
        const hexCopy = boxColor.textContent.trim();
        navigator.clipboard.writeText(hexCopy)
        .then(() => {
            alert("copied");
        })
    })
    exploreBox.innerHTML = "";
    exploreBox.appendChild(details);

});
});

        }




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
        if(formatBtn === "rgb" && !/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(colorValue) && !/^rgb\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*\)$/.test(colorValue) && !/^(\d{1,3}),\s*(\d{1,3}),\s*(\d{1,3})$/) {
            message.textContent = "enter valid RGB !"
            message.style.color = "red";  
            return;  
        } else {
            message.textContent = "";
        }
          if(formatBtn === "hsl" && !/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(colorValue) && !/^rgb\(\s*(\d{1,3})\s*,\s*(\d{1,3})\s*,\s*(\d{1,3})\s*\)$/.test(colorValue) && !/^(\d{1,3}),\s*(\d{1,3}),\s*(\d{1,3})$/ && !/^\(\s*(\d{1,3})\s*,\s*(\d{1,3})%\s*,\s*(\d{1,3})%\s*\)$/.test(colorValue)) {
            message.textContent = "enter valid HSL !"
            message.style.color = "red";  
            return;  
        } else {
            message.textContent = "";
        }

    }
    message.textContent = "";
    generate.textContent = "..";
    let colors;
    if(formatBtn === "hex") {
        colors = setTimeout(function() {
            hexToRgb(colorValue);
        },1000)
    }
    if(formatBtn === "rgb") {
        let rgbNumber = colorValue.replace("rgb", "").replace("(", "").replace(")", "").split(",").map(Number);
       if(colorValue.startsWith("#")) {
        colors = hexToRgb(colorValue);
       }
       if(colorValue.startsWith("rgb")) {
        colors = hexResult(rgbNumber);
       }
    }
     if (formatBtn === "hsl") {
    let colors;

    if (colorValue.startsWith("#")) {
        colors = hexToRgb(colorValue);

    } else if (colorValue.startsWith("rgb")) {
        colors = colorValue
            .replace("rgb", "")
            .replace("(", "")
            .replace(")", "")
            .split(",")
            .map(Number);
    }
     hexResult(colors);
}
});
let rgb;
function hexToRgb(hex) {
   hex = hex.replace("#", "");
   let r = parseInt(hex.slice(0, 2), 16);
   let g = parseInt(hex.slice(2, 4), 16);
   let b = parseInt(hex.slice(4, 6), 16);
   rgb = [r, g, b];
   hexResult(rgb);
}
//light
function lighten(r, g, b, amount) {
    return[
        Math.round(r + (255-r) * amount),
        Math.round(g + (255-g) * amount),
        Math.round(b + (255-b) * amount)
    ];
}
//dark
function darken(r, g, b, amount) {
    return[
        Math.round(r * (1 - amount)),
        Math.round(g * (1 - amount)),
        Math.round(b * (1 - amount))
    ];
}
//hex result
function hexResult(RGB) {
    const amounts = [0.1, 0.2, 0.3, 0.4,0.5, 0.6];
    let darkShades = [];
    let lightShades = [];
    amounts.forEach(function(amount) {
        darkShades.push(darken(...RGB, amount));
        lightShades.push(lighten(...RGB, amount));
    });
    let shades = [
        ...darkShades.reverse(),
        RGB,
        ...lightShades
    ];
    createPalette(shades);
}
//create palette
function createPalette(shades) {
    const dashboardMain = document.getElementById("dashboard-main");
    if (!dashboardMain) return;
    fetch("pages/details.html")
        .then(res => res.text())
        .then(data => { 
            dashboardMain.innerHTML = data;
            const gen = document.querySelector(".gen-content");
            if (!gen) return;
            gen.textContent = "Your generated palette";
            shades.forEach(function(shade) {
                let colorCode;
               if(formatBtn === "hex") {
                  colorCode = "#" + shade.map(function(value) {
                    return value.toString(16).padStart(2, "0");
                }).join("");
               } else if (formatBtn === "rgb") {
                 colorCode = `rgb(${shade.join(",")})`;
               }
               else if(formatBtn === "hsl") {
                colorCode = rgbTohsl(shade);
               }
                 gen.innerHTML += `
                    <div class="shadeCart" style="background-color:rgb(${shade.join(",")})">
                        <span class="shadeHex">${colorCode}</span>
                    </div>
                `;
            });
            gen.addEventListener("click", function(e) {
                const cartHex = e.target.closest(".shadeCart");
                if(!cartHex) return;
                const copyHex = cartHex.querySelector(".shadeHex").textContent;
                navigator.clipboard.writeText(copyHex);
            })
        });
}
function rgbTohsl(rgb) {
    let r = rgb[0] / 255;
    let g = rgb[1] / 255;
    let b = rgb[2] / 255;
    
    let max = Math.max(r, g, b);
    let min = Math.min(r, g, b);

    let h, s, l;
    l = (max + min) / 2;
    if(max === min) {
        h = 0;
        s = 0;
    } else {
        let d = max-min;
        s = l > 0.5
              ? d / (2 - max - min)
              : d / (max + min);
        if(max === r) {
            h = (g - b)/d+ (g<b ? 6 : 0);
        } else if(max === g) {
            h = (b-r)/d+2;
        } else {
            h = (r-g)/d+4;
        }
        h/= 6
    }
    h = Math.round(h * 360);
    s = Math.round(s * 100);
    l = Math.round(l * 100);

    return `hsl(${h}, ${s}%, ${l}%)`;
}
function createExploreCart(palette) {
  let cart = document.createElement("div");
  cart.classList.add("explore-cart");
  cart.dataset.id = palette.id;

  cart.innerHTML = `
    <h4>${palette.name}</h4>
    <div class="explore-colors">
      ${palette.colors.map(color => `
        <div class="colorBox" style="background-color: ${color}">
        
        </div>
      `).join("")}
    </div>

    <div class="explore-icons">
      <i class="fa-regular fa-copy" data-id="${palette.id}"></i>
      <i class="fa-solid fa-angle-right arrow-explore" data-id="${palette.id}"></i>
    </div>
  `;

  return cart;
}
let palettesJson = [];
async function trendDeta() {
    try {
        const response = await fetch("./trending.json");

        if (!response.ok) {
            throw new Error("Trending JSON not found");
        }

        const deta = await response.json();

        palettesJson = deta;

        console.log("Trending palettes:", palettesJson);

        createTrend();
        slider();

    } catch (error) {
        console.log("Error:", error);
    }
}
trendDeta();
const track = document.querySelector(".track");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".preview");
currentIndex = 0;
function createTrend() {
    track.innerHTML = palettesJson.map(tren => {
        return `
            <div class="trend-cart">
                <div class="palette-colors">
                    ${tren.colors.map(color => `
                        <div class="color" style="background-color: ${color}">
                            
                        </div>
                    `).join("")}
                </div>
                <div class="palette-info">
                    <div class="trend-fav">
                        <i class="fa-regular fa-heart" data-id="${tren.id}"></i>
                        <span id="trend-fav-count-${tren.id}">${tren.like}</span>
                    </div>
                    <i class="fa-solid fa-arrow-right arrow" title="view palette" data-id="${tren.id}"></i>
                </div>
            </div>
        `;
    }).join("");
track.addEventListener("click", async function(a) {

    const arrow = a.target.closest(".arrow");
    if (!arrow) return;

    const id = Number(arrow.dataset.id);

    const selectTrend = palettesJson.find(
        palette => palette.id === id
    );
    if (!selectTrend) return;
    const response = await fetch("pages/dashboard.html");
    const dash = await response.text();
    originalPage.innerHTML = dash;
    const dashMain = document.querySelector("#dashboard-main");
    if (!dashMain) return;
    const detailResponse = await fetch("pages/details.html");
    const detail = await detailResponse.text();
    dashMain.innerHTML = detail;
    createTrndDetails(selectTrend);
});
}
function slider() {
    const trackCards = track.querySelectorAll(".trend-cart");
    if (!trackCards.length) return;
    const cardWidth = trackCards[0].offsetWidth;
    const gap = 13;
    const step = cardWidth + gap;
    const maxIndex = Math.ceil(
        (track.scrollWidth - track.clientWidth) / step
    );
    function updateButtons() {
        prevBtn.style.display = currentIndex === 0 ? "none" : "block";
        nextBtn.style.display = currentIndex >= maxIndex ? "none" : "block";
    }
    nextBtn.addEventListener("click", function() {
        if (currentIndex < maxIndex) {
            currentIndex++;
            track.style.transform = `translateX(-${currentIndex * step}px)`;
            updateButtons();
        }
    });
    prevBtn.addEventListener("click", function() {
        if (currentIndex > 0) {
            currentIndex--;
            track.style.transform = `translateX(-${currentIndex * step}px)`;
            updateButtons();
        }
    });
    updateButtons();
}
function createTrndDetails(palette) {
    const detailsContainer = document.querySelector(".gen-content");
    if (!detailsContainer || !palette) return;
    detailsContainer.innerHTML = `
        <h2 style="color:#7131e0">Palette Details</h2>
        <p style="color:#191919">See our Explore palette to find your favorite colors</p>
        <div class="details-colors">
           <div class="details-titles">
             <h3 style="margin-bottom: 4px">${palette.name} <span>Colors</span></h3>
             <i class="fa-regular fa-heart" data-id="${palette.id}"></i>
          </div>
            ${palette.colors.map(color => `
                <div class="details-color" style="background-color: ${color}">
                 <i class="fa-regular fa-copy" data-id="${palette.id}"></i>
                <span>${color}</span></div>
            `).join("")}
        </div>
    `;
}


let allPalette = [];
async function loadSearchJson() {
    const [trendRes, exploreRes] = await Promise.all([
        fetch("./trending.json"),
        fetch("./explore.json")
    ]);
    const trendData = await trendRes.json();
    const exploreData = await exploreRes.json();
    allPalette = [...trendData, ...exploreData];
}
const homeSearch = document.getElementById("searchInput");
const homeSearchIcon = document.getElementById("searchBtn");
const searchResultsBox = document.querySelector(".serachResultBox");
let resultHome;
homeSearch.addEventListener("input", () => {
    const searchValue = homeSearch.value.toLowerCase().trim();
    resultHome = allPalette.filter(palette => {
        const name = palette.name?.toLowerCase() || "";
        const category = palette.category?.toLowerCase() || "";

        const colorMatch = palette.colors?.some(color =>
            getColorGroup(color).toLowerCase() === searchValue
        );
        return (
            name.includes(searchValue) ||
            category.includes(searchValue) ||
            colorMatch
        );
    });
    searchResultsBox.innerHTML = resultHome.map((palette, index) => {
        return `
            <div class="one-result-search" data-index="${index}">
                ${palette.name}
            </div>
        `;
    }).join("");
    searchResultsBox.style.display =
        searchValue && resultHome.length ? "block" : "none";
});
homeSearchIcon.addEventListener("click", function() {
    if (!resultHome?.length) return;
    openPalette(resultHome[0]);
});
searchResultsBox.addEventListener("click", function(r) {
    const resultItem = r.target.closest(".one-result-search");
    if(!resultItem) return;
    const resultIndex = Number(resultItem.dataset.index);
    const selectedResult = resultHome[resultIndex];
    openPalette(selectedResult);
})
loadSearchJson();
function openPalette(palette) {
    fetch("pages/dashboard.html")
        .then(res => res.text())
        .then(dash => {
            originalPage.innerHTML = dash;

            const dashMain = document.querySelector("#dashboard-main");
            if (!dashMain) return;

            return fetch("pages/details.html")
                .then(res => res.text())
                .then(detail => {
                    dashMain.innerHTML = detail;
                    createTrndDetails(palette);
                });
        });
}
function hexToHsl(hex) {
    hex = hex.replace("#", "");
    const r = parseInt(hex.substring(0, 2), 16) / 255;
    const g = parseInt(hex.substring(2, 4), 16) / 255;
    const b = parseInt(hex.substring(4, 6), 16) / 255;
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h, s, l;
    l = (max + min) / 2;
    if (max === min) {
        h = s = 0;
    } else {
        const d = max - min;
        s = l > 0.5
            ? d / (2 - max - min)
            : d / (max + min);

        switch (max) {
            case r:
                h = (g - b) / d + (g < b ? 6 : 0);
                break;

            case g:
                h = (b - r) / d + 2;
                break;

            case b:
                h = (r - g) / d + 4;
                break;
        }
        h /= 6;
    }
    return {
        h: Math.round(h * 360),
        s: Math.round(s * 100),
        l: Math.round(l * 100)
    };
}
function getColorGroup(hex) {
    const hsl = hexToHsl(hex);

    const { h, s, l } = hsl;

    // Achromatic colors
    if (l <= 10) return "Black";
    if (l >= 95) return "White";
    if (s <= 10) return "Gray";

    // Chromatic colors
    if (h < 15 || h >= 345) return "Red";
    if (h < 40) return "Orange";
    if (h < 65) return "Yellow";
    if (h < 150) return "Green";
    if (h < 190) return "Cyan";
    if (h < 250) return "Blue";
    if (h < 290) return "Purple";
    if (h < 330) return "Pink";

    return "Red";
}

function extractColors(count) {

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    canvas.width = imageUpload.naturalWidth;
    canvas.height = imageUpload.naturalHeight;

    ctx.drawImage(imageUpload, 0, 0);

    const imageData = ctx.getImageData(
        0, 0,
        canvas.width,
        canvas.height
    );

    const pixels = imageData.data;
    const colors = {};

    for (let i = 0; i < pixels.length; i += 4) {

        const r = pixels[i];
        const g = pixels[i + 1];
        const b = pixels[i + 2];
        const a = pixels[i + 3];

        if (a < 128) continue;

        // گروه‌بندی رنگ‌ها
        const red = Math.round(r / 32) * 32;
        const green = Math.round(g / 32) * 32;
        const blue = Math.round(b / 32) * 32;

        const key = `rgb(${red}, ${green}, ${blue})`;

        colors[key] = (colors[key] || 0) + 1;
    }

   return Object.entries(colors)
    .sort((a, b) => b[1] - a[1])
    .slice(0, count)
    .map(color => {
        const [r, g, b] = color[0].match(/\d+/g).map(Number);

        return "#" + [r, g, b]
            .map(value => value.toString(16).padStart(2, "0"))
            .join("");
    });
}