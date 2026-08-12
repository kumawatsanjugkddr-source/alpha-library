document.addEventListener("DOMContentLoaded", () => {

    /* ================= PRELOADER ================= */

    const preloader = document.getElementById("preloader");

    window.addEventListener("load", () => {
        setTimeout(() => {
            preloader.classList.add("hide");
        }, 700);
    });


    /* ================= MOBILE MENU ================= */

    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.querySelector(".nav-links");

    if (menuBtn) {
        menuBtn.addEventListener("click", () => {
            navLinks.classList.toggle("show");
        });
    }


    /* ================= NAVIGATION ================= */

    document.querySelectorAll(".nav-links a").forEach(link => {

        link.addEventListener("click", () => {
            navLinks.classList.remove("show");
        });

    });


    /* ================= SEARCH ================= */

    const searchInput = document.getElementById("searchInput");
    const searchBtn = document.getElementById("searchBtn");
    const bookCards = document.querySelectorAll(".book-card");


    function searchBooks() {

        const query = searchInput.value
            .toLowerCase()
            .trim();

        let found = 0;

        bookCards.forEach(card => {

            const text = card.innerText.toLowerCase();

            if (text.includes(query)) {

                card.style.display = "block";

                found++;

            } else {

                card.style.display = "none";

            }

        });


        if (query === "") {

            bookCards.forEach(card => {
                card.style.display = "block";
            });

        }

    }


    searchBtn.addEventListener("click", searchBooks);


    searchInput.addEventListener("keyup", event => {

        if (event.key === "Enter") {
            searchBooks();
        }

    });


    /* ================= CATEGORY FILTER ================= */

    const categoryButtons =
        document.querySelectorAll(".category-card");


    categoryButtons.forEach(button => {

        button.addEventListener("click", () => {

            const category =
                button.dataset.category;

            bookCards.forEach(card => {

                if (card.dataset.category === category) {

                    card.style.display = "block";

                } else {

                    card.style.display = "none";

                }

            });


            document
                .getElementById("library")
                .scrollIntoView({
                    behavior: "smooth"
                });

        });

    });


    /* ================= VIEW ALL ================= */

    const viewAllBtn =
        document.getElementById("viewAllBtn");

    if (viewAllBtn) {

        viewAllBtn.addEventListener("click", () => {

            bookCards.forEach(card => {
                card.style.display = "block";
            });

            searchInput.value = "";

        });

    }


    /* ================= BOOK MODAL ================= */

    const modal =
        document.getElementById("bookModal");

    const modalClose =
        document.getElementById("modalClose");

    const modalTitle =
        document.getElementById("modalTitle");

    const modalRead =
        document.getElementById("modalRead");


    document.querySelectorAll(".read-btn")
        .forEach(button => {

            button.addEventListener("click", () => {

                const bookName =
                    button.dataset.book;

                modalTitle.textContent =
                    bookName;

                modal.classList.add("show");

            });

        });


    /* CLOSE MODAL */

    modalClose.addEventListener("click", () => {

        modal.classList.remove("show");

    });


    /* CLOSE BY CLICKING OUTSIDE */

    modal.addEventListener("click", event => {

        if (event.target === modal) {

            modal.classList.remove("show");

        }

    });


    /* ESC KEY */

    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {

            modal.classList.remove("show");

        }

    });


    /* ================= MODAL READING ================= */

    modalRead.addEventListener("click", () => {

        alert(
            "📖 Reading system will be connected here!"
        );

    });


    /* ================= NEWSLETTER ================= */

    const newsletterForm =
        document.getElementById("newsletterForm");


    newsletterForm.addEventListener("submit", event => {

        event.preventDefault();

        const email =
            newsletterForm.querySelector("input").value;

        if (!email) {
            return;
        }

        alert(
            "🎉 Successfully subscribed!"
        );

        newsletterForm.reset();

    });


    /* ================= SCROLL ANIMATION ================= */

    const animatedElements =
        document.querySelectorAll(
            ".stat-card, .category-card, .book-card, .about-content, .about-image"
        );


    const observer =
        new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "visible"
                        );

                    }

                });

            },
            {
                threshold: 0.12
            }
        );


    animatedElements.forEach(element => {

        element.style.opacity = "0";
        element.style.transform =
            "translateY(25px)";
        element.style.transition =
            "opacity .7s ease, transform .7s ease";

        observer.observe(element);

    });


    /* ================= VISIBLE CLASS ================= */

    const style =
        document.createElement("style");

    style.innerHTML = `

        .visible {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }

    `;

    document.head.appendChild(style);


    /* ================= ACTIVE NAVBAR ================= */

    const sections =
        document.querySelectorAll("section[id]");

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - 150;

            if (
                window.scrollY >= sectionTop
            ) {

                current =
                    section.getAttribute("id");

            }

        });


        document
            .querySelectorAll(".nav-links a")
            .forEach(link => {

                link.classList.remove("active");

                if (
                    link.getAttribute("href") ===
                    "#" + current
                ) {

                    link.classList.add("active");

                }

            });

    });


    /* ================= BUTTON RIPPLE ================= */

    document
        .querySelectorAll(".btn")
        .forEach(button => {

            button.addEventListener("click", event => {

                const ripple =
                    document.createElement("span");

                ripple.style.position = "absolute";
                ripple.style.width = "10px";
                ripple.style.height = "10px";
                ripple.style.borderRadius = "50%";
                ripple.style.background =
                    "rgba(255,255,255,.5)";
                ripple.style.pointerEvents =
                    "none";

                const rect =
                    button.getBoundingClientRect();

                ripple.style.left =
                    event.clientX - rect.left + "px";

                ripple.style.top =
                    event.clientY - rect.top + "px";

                ripple.style.transform =
                    "translate(-50%,-50%)";

                ripple.style.animation =
                    "rippleEffect .6s ease-out";

                button.style.position =
                    "relative";

                button.style.overflow =
                    "hidden";

                button.appendChild(ripple);

                setTimeout(() => {
                    ripple.remove();
                }, 600);

            });

        });


    /* ================= CONSOLE ================= */

    console.log(
        "%c🚀 Alpha Library Loaded Successfully!",
        "color:#7c5cff;font-size:18px;font-weight:bold;"
    );

});