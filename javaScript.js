//index sidebar
document.addEventListener("DOMContentLoaded", function() {
    alert("not work more");
})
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
//home links
const originalPage = document.getElementById("original-page");
let imageUpload;
document.addEventListener("click", async function (e) {
    const link = e.target.closest("[data-link]");
    if (!link) return;
    e.preventDefault();
    const linkData = link.dataset.link;
    const address = link.dataset.add;
    history.pushState(null, "", `?page=${address}`);
    if (!document.getElementById("dashboard-main")) {
        try {
            const response = await fetch("pages/dashboard.html");

            if (!response.ok) {
                throw new Error("Dashboard not found");
            }

            const html = await response.text();

            originalPage.innerHTML = html;
            window.scrollTo(0, 0);

        } catch (err) {
            console.error(err);
            originalPage.innerHTML = "<p>Dashboard not found!</p>";
            return;
        }
    }

    // گرفتن main داشبورد
    const dashboardMain = document.getElementById("dashboard-main");
    if (!dashboardMain) return;
    try {
        const response = await fetch(address);
        const html = await response.text();
        dashboardMain.innerHTML = html;

         
        const policy = document.querySelector(".policy");
        const contactUs = document.querySelector(".contact-us");
        if(linkData === "policy") {
           policy.style.display = "flex";
           contactUs.style.display = "none";

        }
        if(linkData === "contact") {
           policy.style.display = "none";
           contactUs.style.display = "flex";

        }
        const color1 = dashboardMain.querySelector("#gradientToolInput1");
        const color2 = dashboardMain.querySelector("#gradientToolInput2");
        const colorSpan1 = dashboardMain.querySelector("#gradientToolHex1");
        const colorSpan2 = dashboardMain.querySelector("#gradientToolHex2");
        const optionClassBtn = dashboardMain.querySelector(".custom-select");
        const selectOptionsBox = dashboardMain.querySelector(".select-options-box");
        const selectOption = dashboardMain.querySelectorAll(".select-option");
        const selectedOption = dashboardMain.querySelector("#sectedOption");
        const linearDirect = dashboardMain.querySelector(".linear-direc");
        const radialDirect = dashboardMain.querySelector(".radial-direc");
        const linearRange = dashboardMain.querySelector(".linear-range");
        const gradientPreview = dashboardMain.querySelector(".gradient-preview-box");
        const cssText = dashboardMain.querySelector(".css-text");
        const linearAngle = dashboardMain.querySelector("#linearAngle");
        const copyCssCode = dashboardMain.querySelector("#copyGradientCss");
        const radialCircleBtn = dashboardMain.querySelector("#radialCircle");
        const radialEllipseBtn = dashboardMain.querySelector("#radialEllipse");
        const radialShapeBtns = dashboardMain.querySelectorAll(".radial-shape-btn");
        const radialSelectedSpan = dashboardMain.querySelector("#radialsectedOption");
        const radialSelectIcon = dashboardMain.querySelector(".radialSelectIcon");
        const radialSelectOptionBox = dashboardMain.querySelector(".radial-select-options");
        const radialSelectOption = dashboardMain.querySelectorAll(".radial-select-option");


        const randomSection = dashboardMain.querySelector(".random-colors-section");
        const gradientSection = dashboardMain.querySelector(".gradient-maker");
        const pickerSection = dashboardMain.querySelector(".colorPickerContainer");
        const gradientChooseColor = dashboardMain.querySelector(".color-container");
        const randomText = dashboardMain.querySelector(".random-text");
        const randomPalette = dashboardMain.querySelector(".random-palette");
        const lockBtn = dashboardMain.querySelector(".lock-btn");
        const lockIcons = dashboardMain.querySelector(".fa-lock-open");
        const randomButton = dashboardMain.querySelector(".gradient-random");
        const randomColorsBox = dashboardMain.querySelector(".random-colors-box");

        const pickHEX = dashboardMain.querySelector("#pickHex");
        const pickRGB = dashboardMain.querySelector("#pickRgb");
        const pickHSL = dashboardMain.querySelector("#pickHsl");
        const pickerPreview = dashboardMain.querySelector(".show-color-pick");
        const pickerShades = dashboardMain.querySelector(".picker-shades");
    document.addEventListener("input", function(e) {
    const pickerColor = e.target.closest("#colorPickInput");
    if (!pickerColor) return;
    const hex = pickerColor.value;
    pickHEX.textContent = hex;
    const prgb = hexToRgbWithNotFun(hex);
    pickRGB.textContent = `${prgb[0]}, ${prgb[1]}, ${prgb[2]}`;
    const hsl = rgbTohsl(prgb);
    pickHSL.textContent = hsl;
    pickerPreview.style.backgroundColor = hex;
    pickerShades.innerHTML = generate5shades(hex).map(color => `
    <div class="shade-card">
        <div class="one-picker-shade" style="background-color: ${color}"><span>${color}</span></div>
    </div>
`).join("");
});
        if(address === "pages/color tools.html") {
            if(linkData === "convert") {
                 randomSection.style.display = "flex";
                 gradientSection.style.display = "none";
                 pickerSection.style.display = "none";
            }
            if(linkData === "gradient") {
                 randomSection.style.display = "none";
                 gradientSection.style.display = "flex";
                 pickerSection.style.display = "none";
            }
            if(linkData === "picker") {
                 randomSection.style.display = "none";
                 gradientSection.style.display = "none";
                 pickerSection.style.display = "flex";
            }
            randomButton.addEventListener("click", function() {
                randomText.style.display = "none";
                randomPalette.style.display = "flex";
                generateRandomColors();
            });
let currentGradient = "";
let selectedType = "linear";
let selectedAngle = 0;
let selectedShape = "circle";
let selectedPos = "center";
color1.addEventListener("input", function() {
    colorSpan1.textContent = color1.value;
    gradientShowPreview();
})
color2.addEventListener("input", function() {
    colorSpan2.textContent = color2.value;
    gradientShowPreview();
})
optionClassBtn.addEventListener("click", function(e) {
    const arrow = e.target.closest(".option-arrow");
    selectOptionsBox.classList.toggle("show");
    const isOpen = selectOptionsBox.style.display = "flex";
});
selectOption.forEach(function(option) {
    option.addEventListener("click", function() {
        selectedOption.textContent = option.textContent;
        selectedType = option.dataset.option;
        selectOptionsBox.style.display = "none";
        if(selectedType === "linear") {
           radialDirect.style.display ="none";
           linearDirect.style.display ="flex";
        }
        if(selectedType === "radial") {
           radialDirect.style.display ="flex";
           linearDirect.style.display ="none";
        }
        /*
        if(selectedType === "conic") {
           radialDirect.style.display = "none";
           linearDirect.style.display = "none";
        }*/
       gradientShowPreview();
    })
})
linearRange.addEventListener("input", function() {
    selectedAngle = linearRange.value;
    linearAngle.textContent = selectedAngle;
    gradientShowPreview();
})
radialCircleBtn.addEventListener("click", function() {
    selectedShape = "circle";
     radialShapeBtns.forEach(function(btn) {
        btn.classList.remove("active");
    });
    radialCircleBtn.classList.add("active");
    gradientShowPreview();
})
radialEllipseBtn.addEventListener("click", function() {
    selectedShape = "ellipse";
     radialShapeBtns.forEach(function(btn) {
        btn.classList.remove("active");
    });
    radialEllipseBtn.classList.add("active");
    gradientShowPreview();
})
radialSelectIcon.addEventListener("click", function(e) {
   const arrow = e.target.closest(".radialSelectIcon");
   if(arrow) {
    radialSelectOptionBox.classList.toggle("show");
   }
});
radialSelectOption.forEach(function(radial) {
    radial.addEventListener("click", function() {
        radialSelectedSpan.textContent = radial.textContent;
        selectedPos = radial.dataset.option;
        radialSelectOptionBox.classList.remove("show");
        gradientShowPreview();
    })
})

//show preview gradient
function gradientShowPreview() {
    let gradient;
    if(selectedType === "linear") {
        gradient = `linear-gradient(${selectedAngle}deg, ${color1.value}, ${color2.value})`;
    }
     else if (selectedType === "radial") {
        gradient = `radial-gradient(${selectedShape} at ${selectedPos}, ${color1.value}, ${color2.value})`;
    } 
    else if (selectedType === "conic") {
        gradient = `conic-gradient(from ${selectedAngle}deg, ${color1.value}, ${color2.value})`;
    }
    currentGradient = `background: ${gradient}`;
    gradientPreview.style.background = gradient;
    cssText.textContent = `background: ${gradient}`;
}
copyCssCode.addEventListener("click", function() {
    navigator.clipboard.writeText(currentGradient);
    copyCssCode.textContent = "Copied!";
    setTimeout(function() {
        copyCssCode.textContent = "Copy CSS"
    }, 4000);
})
lockBtn.addEventListener("click", function() {
    if (lockBtn.dataset.value === "off") {
        lockBtn.dataset.value = "on";
        lockBtn.textContent = "On";
        lockBtn.style.backgroundColor = "#7131e0";
        randomColorsBox.querySelectorAll(".random-color").forEach(function(card) {
            card.querySelector(".lock-second").style.display = "block";
        });

    } else {
        lockBtn.dataset.value = "off";
        lockBtn.textContent = "Off";
        lockBtn.style.backgroundColor = "#ffffff";
        randomColorsBox.querySelectorAll(".random-color").forEach(function(card) {
            card.querySelector(".lock-second").style.display = "none";
            // آزاد کردن کارت‌ها
            card.dataset.locked = "false";
            const icon = card.querySelector(".lock-second");
            icon.classList.remove("fa-lock");
            icon.classList.add("fa-lock-open");

        });

    }
});
randomColorsBox.addEventListener("click", function(e) {
    const lockIcon = e.target.closest(".lock-second");
    if(!lockIcon) return;

    const card = lockIcon.closest(".random-color");

    if(card.dataset.locked === "false") {

        card.dataset.locked = "true";
        lockIcon.style.color = "black";
        lockIcon.classList.remove("fa-lock-open");
        lockIcon.classList.add("fa-lock");

    } else {
        card.dataset.locked = "false";
        lockIcon.style.color = "";
        lockIcon.classList.remove("fa-lock");
         lockIcon.classList.add("fa-lock-open");
    }

});
randomColorsBox.addEventListener("click", function(e) {
    const copyIcon = e.target.closest(".fa-copy");
    if(!copyIcon) return;
    const card = copyIcon.closest(".random-color");
    const color = card.dataset.id;
    navigator.clipboard.writeText(color)
        .then(function() {
            copyIcon.classList.remove("fa-copy");
            copyIcon.classList.add("fa-circle-check");
            setTimeout(function() {
                copyIcon.classList.remove("fa-circle-check");
                copyIcon.classList.add("fa-copy");
            }, 5000);

        })
        .catch(function(err) {
            console.error("Copy failed:", err);
        });

});
//random colors functon
function generateRandomColors() {
    const cards = randomColorsBox.querySelectorAll(".random-color");
    if(cards.length === 0) {
        const isLocked = lockBtn.dataset.value === "on";
        for(let i = 0; i < 6; i++) {
            const color = "#" + Math.floor(Math.random() * 16777215)
                .toString(16)
                .padStart(6, "0");
            const card = document.createElement("div");
            card.classList.add("random-color");
            card.style.backgroundColor = color;
            card.dataset.id = color;
            card.dataset.locked = "false";
            card.innerHTML = `
                <i class="fa-solid fa-lock-open lock-second"
                   style="display: ${isLocked ? "block" : "none"}"></i>

                <i class="fa-regular fa-copy"></i>
            `;
            randomColorsBox.appendChild(card);
        }
        return;
    }
    // تغییر رنگ کارت‌های باز
    cards.forEach(function(card) {

        if(card.dataset.locked === "true") return;

        const color = "#" + Math.floor(Math.random() * 16777215)
            .toString(16)
            .padStart(6, "0");
        card.style.backgroundColor = color;
        card.dataset.id = color;
    });
}
generateRandomColors();

}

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

        let imageBox;
        const chooseImageInput = dashboardMain.querySelector("#fileInput");
        const chooseImageContainer = dashboardMain.querySelector(".upload-image-container");
        const extractContainer = dashboardMain.querySelector(".extract-upload");
        const extractResultContainer = dashboardMain.querySelector(".extract-result");
        const image = dashboardMain.querySelector("#previewImg");
        const extractBtn = dashboardMain.querySelector("#extract-colors-btn");
        const quantBtns = dashboardMain.querySelectorAll(".quant-btn");
        const extractColorsBox = dashboardMain.querySelector(".extraction-colors");
        if(extractColorsBox) {
            document.addEventListener("click", function(e) {
                const copy = e.target.closest(".fa-copy");
                if(!copy) return;
                const card = copy.closest(".extraction-one-palette");
                const cardId = card.dataset.id;
                navigator.clipboard.writeText(cardId)
                .then(function() {
                copy.classList.remove("fa-copy");
                copy.classList.add("fa-circle-check");
               setTimeout(function() {
                   copy.classList.remove("fa-circle-check");
                   copy.classList.add("fa-copy");
                }, 5000);

        })
        .catch(function(err) {
            console.error("Copy failed:", err);
        });

            })
        }
        imageBox = image;
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        let colorCount = 10;

        if(chooseImageInput) {
            chooseImageInput.addEventListener("change", function() {
            const file = chooseImageInput.files[0];
            if(!file) return;
            const imageUrl = URL.createObjectURL(file);
            imageBox.src = imageUrl;
            chooseImageContainer.style.display = "none";
            extractResultContainer.style.display = "none"
            extractContainer.style.display = "flex";
            })
        }
        if(quantBtns) {
            quantBtns.forEach(function(btn) {
            btn.addEventListener("click", function() {
            quantBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            const btnId = Number(btn.dataset.count);
            colorCount = btnId;
            console.log(colorCount);
             });
          });
        }
        if(extractBtn) {
            extractBtn.addEventListener("click", function() {
            extractContainer.style.display = "none";
            chooseImageContainer.style.display = "none";
            extractResultContainer.style.display = "flex"
            extractColors();
          });
        }
function extractColors() {
    if (!imageBox.src || !imageBox.complete || imageBox.naturalWidth === 0) return;
    canvas.width = 100;
    canvas.height = 100;

    // Draw the entire image
    ctx.drawImage(imageBox, 0, 0, 100, 100);

    const imageData = ctx.getImageData(
        0, 0, 100, 100
    );

    const pixels = imageData.data;

    // Extract colors using K-Means
    const finalColors = getKMeansColors(
        pixels,
        colorCount
    );
    createExtractedColorCards(finalColors);
}
function getKMeansColors(pixels, k) {

    const points = [];

    // Collect RGB pixels
    for (let i = 0; i < pixels.length; i += 4) {
        if (pixels[i + 3] < 128) continue;

        points.push([
            pixels[i],
            pixels[i + 1],
            pixels[i + 2]
        ]);
    }

    if (points.length === 0) return [];

    k = Math.min(k, points.length);

    // Initialize centroids using K-Means++
    const centroids = [
        [...points[Math.floor(Math.random() * points.length)]]
    ];

    while (centroids.length < k) {

        const distances = points.map(point => {
            let minDistance = Infinity;

            centroids.forEach(center => {
                const distance =
                    (point[0] - center[0]) ** 2 +
                    (point[1] - center[1]) ** 2 +
                    (point[2] - center[2]) ** 2;

                minDistance = Math.min(minDistance, distance);
            });

            return minDistance;
        });

        const total = distances.reduce((a, b) => a + b, 0);

        if (total === 0) break;

        let random = Math.random() * total;

        for (let i = 0; i < points.length; i++) {
            random -= distances[i];

            if (random <= 0) {
                centroids.push([...points[i]]);
                break;
            }
        }
    }

    // Run K-Means iterations
    let clusters = [];

    for (let iteration = 0; iteration < 15; iteration++) {

        clusters = Array.from(
            { length: centroids.length },
            () => []
        );

        points.forEach(point => {

            let nearest = 0;
            let minDistance = Infinity;

            centroids.forEach((center, index) => {

                const distance =
                    (point[0] - center[0]) ** 2 +
                    (point[1] - center[1]) ** 2 +
                    (point[2] - center[2]) ** 2;

                if (distance < minDistance) {
                    minDistance = distance;
                    nearest = index;
                }
            });

            clusters[nearest].push(point);
        });

        clusters.forEach((cluster, index) => {

            if (cluster.length === 0) return;

            const total = cluster.reduce(
                (sum, point) => [
                    sum[0] + point[0],
                    sum[1] + point[1],
                    sum[2] + point[2]
                ],
                [0, 0, 0]
            );

            centroids[index] = total.map(
                value => value / cluster.length
            );
        });
    }

    // Sort clusters by size
    return clusters
        .filter(cluster => cluster.length > 0)
        .sort((a, b) => b.length - a.length)
        .map(cluster => {

            const center = centroids[clusters.indexOf(cluster)];

            return "#" + center.map(value =>
                Math.round(value)
                    .toString(16)
                    .padStart(2, "0")
            ).join("");
        })
        .slice(0, k);
}
function createExtractedColorCards(colors) {
     const extractResultColorsSpan = dashboardMain.querySelector("#quantOfExtracted");
     const extractResultColorsBox = dashboardMain.querySelector(".extraction-colors");
     if(!extractResultColorsBox) return;
    extractResultColorsBox.innerHTML = "";
    colors.forEach(function(color) {
        const card = document.createElement("div");
        card.classList.add("extraction-one-palette");
        card.dataset.id = color;
        card.style.backgroundColor = color;

        card.innerHTML = `
            <span>${color}</span>
            <i class="fa-regular fa-copy"></i>
        `;
        extractResultColorsBox.appendChild(card);
    });
    extractResultColorsSpan.textContent = colors.length;
}
document.querySelectorAll("[data-side]").forEach(function(item) {
    item.classList.remove("active");
});
const sideLink = document.querySelector(`[data-file="${address}"]`);
if (sideLink) {
    sideLink.classList.add("active");
}
 } catch (err) {
        console.error(err);
        dashboardMain.innerHTML = "<p>Page not found!</p>";
 }
});
//dashboard links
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
        history.pushState(null, "", `?page=${file}`);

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
        
        window.scrollTo(0, 0);
         const policy = dashboardMain.querySelector(".policy");
        const contactUs = dashboardMain.querySelector(".contact-us");
        if(dataValue === "contact") {
           policy.style.display = "none";
           contactUs.style.display = "flex";

        }

        const pickHEX = dashboardMain.querySelector("#pickHex");
        const pickRGB = dashboardMain.querySelector("#pickRgb");
        const pickHSL = dashboardMain.querySelector("#pickHsl");
        const pickerPreview = dashboardMain.querySelector(".show-color-pick");
        const pickerShades = dashboardMain.querySelector(".picker-shades");
    document.addEventListener("input", function(e) {
    const pickerColor = e.target.closest("#colorPickInput");
    if (!pickerColor) return;
    const hex = pickerColor.value;
    pickHEX.textContent = hex;
    const prgb = hexToRgbWithNotFun(hex);
    pickRGB.textContent = `${prgb[0]}, ${prgb[1]}, ${prgb[2]}`;
    const hsl = rgbTohsl(prgb);
    pickHSL.textContent = hsl;
    pickerPreview.style.backgroundColor = hex;
    pickerShades.innerHTML = generate5shades(hex).map(color => `
    <div class="shade-card">
        <div class="one-picker-shade" style="background-color: ${color}"><span>${color}</span></div>
    </div>
`).join("");
});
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
        let imageBox;
        const chooseImageInput = dashboardMain.querySelector("#fileInput");
        const chooseImageContainer = dashboardMain.querySelector(".upload-image-container");
        const extractContainer = dashboardMain.querySelector(".extract-upload");
        const extractResultContainer = dashboardMain.querySelector(".extract-result");
        const image = dashboardMain.querySelector("#previewImg");
        const extractBtn = dashboardMain.querySelector("#extract-colors-btn");
        const extractColorsBox = dashboardMain.querySelector(".extraction-colors");
        const quantBtns = dashboardMain.querySelectorAll(".quant-btn");
        imageBox = image;
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        let colorCount = 10;
        if(extractColorsBox) {
            document.addEventListener("click", function(e) {
                const copy = e.target.closest(".fa-copy");
                if(!copy) return;
                const card = copy.closest(".extraction-one-palette");
                const cardId = card.dataset.id;
                navigator.clipboard.writeText(cardId)
                .then(function() {
                copy.classList.remove("fa-copy");
                copy.classList.add("fa-circle-check");
               setTimeout(function() {
                   copy.classList.remove("fa-circle-check");
                   copy.classList.add("fa-copy");
                }, 5000);

        })
        .catch(function(err) {
            console.error("Copy failed:", err);
        });

            })
        }

        if(chooseImageInput) {
            chooseImageInput.addEventListener("change", function() {
            const file = chooseImageInput.files[0];
            if(!file) return;
            const imageUrl = URL.createObjectURL(file);
            imageBox.src = imageUrl;
            chooseImageContainer.style.display = "none";
            extractResultContainer.style.display = "none"
            extractContainer.style.display = "flex";
            })
        }
        if(quantBtns) {
            quantBtns.forEach(function(btn) {
            btn.addEventListener("click", function() {
            quantBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            const btnId = Number(btn.dataset.count);
            colorCount = btnId;
            console.log(colorCount);
             });
          });
        }
        if(extractBtn) {
            extractBtn.addEventListener("click", function() {
            extractContainer.style.display = "none";
            chooseImageContainer.style.display = "none";
            extractResultContainer.style.display = "flex"
            extractColors();
          });
        }
function extractColors() {
    if (!imageBox.src || !imageBox.complete || imageBox.naturalWidth === 0) return;
    canvas.width = 100;
    canvas.height = 100;

    // Draw the entire image
    ctx.drawImage(imageBox, 0, 0, 100, 100);

    const imageData = ctx.getImageData(
        0, 0, 100, 100
    );

    const pixels = imageData.data;

    // Extract colors using K-Means
    const finalColors = getKMeansColors(
        pixels,
        colorCount
    );
    createExtractedColorCards(finalColors);
}
function getKMeansColors(pixels, k) {
    const points = [];

    // Collect RGB pixels
    for (let i = 0; i < pixels.length; i += 4) {
        if (pixels[i + 3] < 128) continue;

        points.push([
            pixels[i],
            pixels[i + 1],
            pixels[i + 2]
        ]);
    }

    if (points.length === 0) return [];

    k = Math.min(k, points.length);

    // Initialize centroids using K-Means++
    const centroids = [
        [...points[Math.floor(Math.random() * points.length)]]
    ];

    while (centroids.length < k) {

        const distances = points.map(point => {
            let minDistance = Infinity;

            centroids.forEach(center => {
                const distance =
                    (point[0] - center[0]) ** 2 +
                    (point[1] - center[1]) ** 2 +
                    (point[2] - center[2]) ** 2;

                minDistance = Math.min(minDistance, distance);
            });

            return minDistance;
        });

        const total = distances.reduce((a, b) => a + b, 0);

        if (total === 0) break;

        let random = Math.random() * total;

        for (let i = 0; i < points.length; i++) {
            random -= distances[i];

            if (random <= 0) {
                centroids.push([...points[i]]);
                break;
            }
        }
    }

    // Run K-Means iterations
    let clusters = [];

    for (let iteration = 0; iteration < 15; iteration++) {

        clusters = Array.from(
            { length: centroids.length },
            () => []
        );

        points.forEach(point => {

            let nearest = 0;
            let minDistance = Infinity;

            centroids.forEach((center, index) => {

                const distance =
                    (point[0] - center[0]) ** 2 +
                    (point[1] - center[1]) ** 2 +
                    (point[2] - center[2]) ** 2;

                if (distance < minDistance) {
                    minDistance = distance;
                    nearest = index;
                }
            });

            clusters[nearest].push(point);
        });

        clusters.forEach((cluster, index) => {

            if (cluster.length === 0) return;

            const total = cluster.reduce(
                (sum, point) => [
                    sum[0] + point[0],
                    sum[1] + point[1],
                    sum[2] + point[2]
                ],
                [0, 0, 0]
            );

            centroids[index] = total.map(
                value => value / cluster.length
            );
        });
    }

    // Sort clusters by size
    return clusters
        .filter(cluster => cluster.length > 0)
        .sort((a, b) => b.length - a.length)
        .map(cluster => {

            const center = centroids[clusters.indexOf(cluster)];

            return "#" + center.map(value =>
                Math.round(value)
                    .toString(16)
                    .padStart(2, "0")
            ).join("");
        })
        .slice(0, k);
}
function createExtractedColorCards(colors) {
     const extractResultColorsSpan = dashboardMain.querySelector("#quantOfExtracted");
     const extractResultColorsBox = dashboardMain.querySelector(".extraction-colors");
     if(!extractResultColorsBox) return;
    extractResultColorsBox.innerHTML = "";

    colors.forEach(function(color) {
        const card = document.createElement("div");
        card.classList.add("extraction-one-palette");
        card.dataset.id = color;
        card.style.backgroundColor = color;

        card.innerHTML = `
            <span>${color}</span>
            <i class="fa-regular fa-copy"></i>
        `;

        extractResultColorsBox.appendChild(card);
    });

    extractResultColorsSpan.textContent = colors.length;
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
                generateInput.placeholder = "Convert to #ff8000";
                break;

            case "rgb":
                generateInput.placeholder = "Convert to rgb(124, 211, 80)";
                break;

            case "hsl":
                generateInput.placeholder = "Convert to hsl(100, 50%, 23%)";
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
function hexToRgbWithNotFun(hex) {
   hex = hex.replace("#", "");
   let r = parseInt(hex.slice(0, 2), 16);
   let g = parseInt(hex.slice(2, 4), 16);
   let b = parseInt(hex.slice(4, 6), 16);
   rgb = [r, g, b];
   return rgb;
}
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
    window.scrollTo(0, 0);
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
function generate5shades(hex) {
    hex = hex.replace("#", "");

    let r = parseInt(hex.slice(0, 2), 16);
    let g = parseInt(hex.slice(2, 4), 16);
    let b = parseInt(hex.slice(4, 6), 16);

    let shades = [];

    for (let i = 0; i < 8; i++) {
        let factor = i * 0.12;

        let newR = Math.round(r + (255 - r) * factor);
        let newG = Math.round(g + (255 - g) * factor);
        let newB = Math.round(b + (255 - b) * factor);

        let newHex = "#" + [newR, newG, newB]
            .map(color => color.toString(16).padStart(2, "0"))
            .join("");

        shades.push(newHex);
    }

    return shades;
}
 