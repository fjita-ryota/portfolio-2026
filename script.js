
// ========================================
// スマートフォン用ナビゲーション
// ========================================

const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {

    function closeMenu() {

        navigation.classList.remove("open");

        menuToggle.setAttribute(
            "aria-expanded", "false"
        );

        menuToggle.setAttribute(
            "aria-label", "メニューを開く"
        );
    }

    menuToggle.addEventListener("click", () => {

        const isOpen = navigation.classList.toggle("open");

        menuToggle.setAttribute(
            "aria-expanded", String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "メニューを閉じる" : "メニューを開く"
        );

    });

    navigation.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeMenu);

    });

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeMenu();
        }

    });

}


// ========================================
// スクロールアニメーション
// ========================================

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if ("IntersectionObserver" in window && !reducedMotion) {

    const revealElements = document.querySelectorAll(
        ".section-heading, " +
        ".about-description, " +
        ".strength-card, " +
        ".work-card, " +
        ".skill-card, " +
        ".detail-card, " +
        ".phase, " +
        ".result-figure, " +
        ".category-card, " +
        ".final-result"
    );

    const revealObserver = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    revealObserver.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.05
        }

    );

    revealElements.forEach(element => {

        element.classList.add("reveal");

        revealObserver.observe(element);

    });

}


// ========================================
// 閲覧中のセクションを表示
// ========================================

const sections = document.querySelectorAll(
    "main section[id]"
);

const navLinks = document.querySelectorAll(
    '.navigation a[href^="#"], ' +
    '.project-navigation a[href^="#"]'
);

if (sections.length && navLinks.length) {

    function updateNavigation() {

        let currentSection = sections[0].id;

        sections.forEach(section => {

            const position =
                section.getBoundingClientRect().top;

            if (position <= 180) {

                currentSection = section.id;

            }

        });

        navLinks.forEach(link => {

            const isActive =
                link.getAttribute("href") ===
                "#" + currentSection;

            link.classList.toggle("active", isActive);

            if (isActive) {

                link.setAttribute(
                    "aria-current", "location"
                );

            } else {

                link.removeAttribute("aria-current");

            }

        });

    }

    window.addEventListener(
        "scroll",
        updateNavigation,
        { passive: true }
    );

    updateNavigation();

}


// ========================================
// 未完成の詳細ページへの対策
// ========================================

const toast = document.getElementById("toast");

let toastTimer;

function showToast(message) {

    if (!toast) {
        return;
    }

    clearTimeout(toastTimer);

    toast.textContent = message;

    toast.classList.add("show");

    toastTimer = setTimeout(() => {

        toast.classList.remove("show");

    }, 3000);

}

document.querySelectorAll("[data-pending]").forEach(link => {

    link.addEventListener("click", event => {

        event.preventDefault();

        showToast("詳細ページは現在制作中です。");

    });

});


// ========================================
// 評価グラフの画像拡大表示
// ========================================

const resultImages = document.querySelectorAll(
    ".result-figure img"
);

resultImages.forEach(image => {

    image.addEventListener("click", () => {

        if (!image.complete || image.naturalWidth === 0) {
            return;
        }

        window.open(
            image.src,
            "_blank",
            "noopener,noreferrer"
        );

    });

    image.style.cursor = "zoom-in";

});
