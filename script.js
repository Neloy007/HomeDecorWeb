// ===============================
// PRODUCT DATABASE
// ===============================

const products = [

    // SOFAS

    {
        id: 1,
        name_en: "Velvet Luxe Sofa",
        name_ar: "أريكة مخمل فاخرة",
        category: "sofa",
        seat: 1,
        price: "$499",
        image: "sofa1.jpeg"
    },

    {
        id: 2,
        name_en: "Modern 2-Seater",
        name_ar: "أريكة عصرية لمقعدين",
        category: "sofa",
        seat: 2,
        price: "$799",
        image: "sofa2.jpeg"
    },

    {
        id: 3,
        name_en: "Chesterfield 3-Seater",
        name_ar: "تشيسترفيلد 3 مقاعد",
        category: "sofa",
        seat: 3,
        price: "$1,099",
        image: "sofa3.jpeg"
    },

    {
        id: 4,
        name_en: "L-Shape 5-Seat Set",
        name_ar: "مجموعة 5 مقاعد",
        category: "sofa",
        seat: 5,
        price: "$1,890",
        image: "sofa4.jpeg"
    },

    {
        id: 5,
        name_en: "Premium 7-Seat Sectional",
        name_ar: "طقم 7 مقاعد فاخر",
        category: "sofa",
        seat: 7,
        price: "$2,490",
        image: "sofa5.jpeg"
    },

    {
        id: 6,
        name_en: "Royal 9-Seat Set",
        name_ar: "طقم 9 مقاعد ملكي",
        category: "sofa",
        seat: 9,
        price: "$3,299",
        image: "sofa6.jpeg"
    },

    {
        id: 7,
        name_en: "Minimalist Single Sofa",
        name_ar: "أريكة مفردة بسيطة",
        category: "sofa",
        seat: 1,
        price: "$449",
        image: "sofa7.jpeg"
    },

    {
        id: 8,
        name_en: "Elegant 2-Seater",
        name_ar: "أريكة أنيقة لمقعدين",
        category: "sofa",
        seat: 2,
        price: "$849",
        image: "sofa8.jpeg"
    },

    {
        id: 9,
        name_en: "Luxury Recliner Sofa",
        name_ar: "أريكة استرخاء فاخرة",
        category: "sofa",
        seat: 3,
        price: "$1,250",
        image: "sofa9.jpeg"
    },

    {
        id: 10,
        name_en: "Family Sofa Set",
        name_ar: "طقم أريكة عائلي",
        category: "sofa",
        seat: 5,
        price: "$1,750",
        image: "sofa10.jpeg"
    },

    // CHAIRS

    {
        id: 11,
        name_en: "Designer Accent Chair",
        name_ar: "كرسي مميز",
        category: "chair",
        seat: 1,
        price: "$289",
        image: "chair1.jpeg"
    },

    // CURTAINS

    {
        id: 12,
        name_en: "Velvet Blackout Curtains",
        name_ar: "ستائر مخمل عازلة",
        category: "curtain",
        price: "$189/pair",
        image: "curtain1.jpeg"
    },

    {
        id: 13,
        name_en: "Linen Airy Curtains",
        name_ar: "ستائر كتان شفافة",
        category: "curtain",
        price: "$129/pair",
        image: "curtain2.jpeg"
    },

    {
        id: 14,
        name_en: "Silk Jacquard Curtains",
        name_ar: "ستائر حرير جاكار",
        category: "curtain",
        price: "$249/pair",
        image: "curtain3.jpeg"
    },

    {
        id: 15,
        name_en: "Thermal Insulated Curtains",
        name_ar: "ستائر معزولة",
        category: "curtain",
        price: "$199/pair",
        image: "curtain4.jpeg"
    },

    {
        id: 16,
        name_en: "Sheer Voile Curtains",
        name_ar: "ستائر شفافة",
        category: "curtain",
        price: "$89/pair",
        image: "curtain5.jpeg"
    },

    {
        id: 17,
        name_en: "Roman Shades",
        name_ar: "ستائر رومانية",
        category: "curtain",
        price: "$159/pair",
        image: "curtain6.jpeg"
    },

    {
        id: 18,
        name_en: "Printed Cotton Curtains",
        name_ar: "ستائر قطن مطبوع",
        category: "curtain",
        price: "$109/pair",
        image: "curtain7.jpeg"
    },

    {
        id: 19,
        name_en: "Damask Curtains",
        name_ar: "ستائر داماسك",
        category: "curtain",
        price: "$179/pair",
        image: "curtain8.jpeg"
    },

    {
        id: 20,
        name_en: "Metallic Curtains",
        name_ar: "ستائر معدنية لامعة",
        category: "curtain",
        price: "$229/pair",
        image: "curtain9.jpeg"
    },

    {
        id: 21,
        name_en: "Organic Linen Blend",
        name_ar: "مزيج كتان عضوي",
        category: "curtain",
        price: "$149/pair",
        image: "curtain10.jpeg"
    }

];

// ===============================
// GLOBAL VARIABLES
// ===============================

const body = document.body;

const hero =
    document.getElementById("hero");

const nav =
    document.querySelector("nav");

const productsGrid =
    document.getElementById("productsGrid");

const cartModal =
    document.getElementById("cartModal");

const checkoutModal =
    document.getElementById("checkoutModal");

let currentCategory = "all";

let currentSeat = "all";

let cart = [];

// ===============================
// LANGUAGE
// ===============================

function isArabic() {

    return body.classList.contains("arabic");
}

function setLanguage(lang) {

    if (lang === "ar") {

        body.classList.add("arabic");

        document.documentElement.lang = "ar";

        document.dir = "rtl";

        document
            .getElementById("lang-en")
            ?.classList.remove("active");

        document
            .getElementById("lang-ar")
            ?.classList.add("active");

        localStorage.setItem("prefLang", "ar");

    } else {

        body.classList.remove("arabic");

        document.documentElement.lang = "en";

        document.dir = "ltr";

        document
            .getElementById("lang-ar")
            ?.classList.remove("active");

        document
            .getElementById("lang-en")
            ?.classList.add("active");

        localStorage.setItem("prefLang", "en");
    }

    updatePlaceholders();

    renderProducts();

    updateCartUI();
}

document
    .getElementById("lang-en")
    ?.addEventListener("click", () => {

        setLanguage("en");
    });

document
    .getElementById("lang-ar")
    ?.addEventListener("click", () => {

        setLanguage("ar");
    });

setLanguage(
    localStorage.getItem("prefLang") || "en"
);

// ===============================
// PRODUCTS
// ===============================

function renderProducts() {

    if (!productsGrid) return;

    const filteredProducts =
        products.filter(product => {

            // CATEGORY FILTER

            if (
                currentCategory !== "all" &&
                product.category !== currentCategory
            ) {
                return false;
            }

            // SEAT FILTER

            if (
                currentSeat !== "all" &&
                product.category === "sofa"
            ) {
                return (
                    product.seat ===
                    Number(currentSeat)
                );
            }

            if (
                currentSeat !== "all" &&
                product.category !== "sofa"
            ) {
                return false;
            }

            return true;
        });

    productsGrid.innerHTML = "";

    filteredProducts.forEach(product => {

        const name =
            isArabic()
                ? product.name_ar
                : product.name_en;

        const seatLabel =
            product.seat
                ? `${product.seat} ${
                    isArabic()
                        ? "مقاعد"
                        : "Seats"
                  }`
                : (
                    isArabic()
                        ? "ستائر فاخرة"
                        : "Luxury Curtains"
                  );

        const card =
            document.createElement("div");

        card.className =
            "glass-card product-card animate-fade";

        card.innerHTML = `
            <img
                class="product-img"
                src="${product.image}"
                alt="${name}"
                loading="lazy"
                onerror="this.src='https://placehold.co/600x400?text=Home+Decor'"
            >

            <h3>${name}</h3>

            <div class="seat-badge">
                ${seatLabel}
            </div>

            <div class="price">
                ${product.price}
            </div>

            <button class="btn btn-glow order-btn">
                ${
                    isArabic()
                        ? "اطلب الآن"
                        : "Order Now"
                }
            </button>
        `;

        card
            .querySelector(".order-btn")
            .addEventListener("click", () => {

                orderProduct(product);
            });

        productsGrid.appendChild(card);
    });

    toggleSeatFilters();
}

// ===============================
// SEAT FILTER VISIBILITY
// ===============================

function toggleSeatFilters() {

    const seatGroup =
        document.getElementById(
            "seatFilterGroup"
        );

    if (!seatGroup) return;

    if (
        currentCategory === "sofa" ||
        currentCategory === "all"
    ) {

        seatGroup.style.display = "flex";

    } else {

        seatGroup.style.display = "none";
    }
}

// ===============================
// CART
// ===============================

function orderProduct(product) {

    cart.push(product);

    updateCartUI();

    cartModal.classList.add("active");
}

function updateCartUI() {

    const cartItems =
        document.getElementById("cartItems");

    const cartTotal =
        document.getElementById("cartTotal");

    if (!cartItems || !cartTotal) return;

    // EMPTY CART

    if (cart.length === 0) {

        cartItems.innerHTML = `
            <p style="text-align:center; opacity:.7;">
                ${
                    isArabic()
                        ? "السلة فارغة"
                        : "Your cart is empty"
                }
            </p>
        `;

        cartTotal.innerText = "$0";

        return;
    }

    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {

        const numericPrice =
            parseFloat(
                item.price.replace(
                    /[^0-9.]/g,
                    ""
                )
            );

        total += numericPrice;

        const div =
            document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `
            <div>
                <h4>
                    ${
                        isArabic()
                            ? item.name_ar
                            : item.name_en
                    }
                </h4>

                <p>${item.price}</p>
            </div>

            <button
                class="btn btn-glow"
                onclick="removeCartItem(${index})"
            >
                ✕
            </button>
        `;

        cartItems.appendChild(div);
    });

    cartTotal.innerText =
        `$${total.toFixed(2)}`;
}

function removeCartItem(index) {

    cart.splice(index, 1);

    updateCartUI();
}

// ===============================
// FILTERS
// ===============================

document
    .querySelectorAll(".filter-btn")
    .forEach(btn => {

        btn.addEventListener("click", () => {

            document
                .querySelectorAll(".filter-btn")
                .forEach(item => {

                    item.classList.remove("active");
                });

            btn.classList.add("active");

            currentCategory =
                btn.dataset.cat;

            // RESET SEAT FILTER

            if (currentCategory !== "sofa") {

                currentSeat = "all";

                document
                    .querySelectorAll(".seat-filter")
                    .forEach(item => {

                        item.classList.remove("active");
                    });

                document
                    .querySelector('[data-seat="all"]')
                    ?.classList.add("active");
            }

            renderProducts();
        });
    });

document
    .querySelectorAll(".seat-filter")
    .forEach(btn => {

        btn.addEventListener("click", () => {

            currentCategory = "sofa";

            document
                .querySelectorAll(".filter-btn")
                .forEach(item => {

                    item.classList.remove("active");
                });

            document
                .querySelector('[data-cat="sofa"]')
                ?.classList.add("active");

            document
                .querySelectorAll(".seat-filter")
                .forEach(item => {

                    item.classList.remove("active");
                });

            btn.classList.add("active");

            currentSeat =
                btn.dataset.seat;

            renderProducts();
        });
    });

// ===============================
// PLACEHOLDERS
// ===============================

function updatePlaceholders() {

    const name =
        document.getElementById("customerName");

    const email =
        document.getElementById("customerEmail");

    const details =
        document.getElementById("details");

    if (isArabic()) {

        if (name) {
            name.placeholder = "الاسم الكامل";
        }

        if (email) {
            email.placeholder =
                "البريد الإلكتروني";
        }

        if (details) {
            details.placeholder =
                "تفاصيل الطلب";
        }

    } else {

        if (name) {
            name.placeholder =
                "Full Name";
        }

        if (email) {
            email.placeholder =
                "Email Address";
        }

        if (details) {
            details.placeholder =
                "Order Details";
        }
    }
}

// ===============================
// FORMS
// ===============================

document
    .getElementById("serviceForm")
    ?.addEventListener("submit", e => {

        e.preventDefault();

        alert(
            isArabic()
                ? "تم إرسال الطلب بنجاح"
                : "Request submitted successfully"
        );

        e.target.reset();
    });

document
    .getElementById("checkoutForm")
    ?.addEventListener("submit", e => {

        e.preventDefault();

        alert(
            isArabic()
                ? "تم تأكيد الطلب بنجاح"
                : "Order placed successfully"
        );

        cart = [];

        updateCartUI();

        checkoutModal.classList.remove("active");

        e.target.reset();
    });

// ===============================
// BUTTONS
// ===============================

document
    .getElementById("exploreBtn")
    ?.addEventListener("click", () => {

        document
            .getElementById("products")
            ?.scrollIntoView({
                behavior: "smooth"
            });
    });

document
    .getElementById("quoteFloatBtn")
    ?.addEventListener("click", () => {

        document
            .getElementById("booking")
            ?.scrollIntoView({
                behavior: "smooth"
            });
    });

// ===============================
// MODALS
// ===============================

document
    .querySelector(".close-modal")
    ?.addEventListener("click", () => {

        cartModal.classList.remove("active");
    });

document
    .querySelector(".close-checkout")
    ?.addEventListener("click", () => {

        checkoutModal.classList.remove("active");
    });

document
    .getElementById("checkoutBtn")
    ?.addEventListener("click", () => {

        cartModal.classList.remove("active");

        checkoutModal.classList.add("active");
    });

window.addEventListener("click", e => {

    if (e.target === cartModal) {

        cartModal.classList.remove("active");
    }

    if (e.target === checkoutModal) {

        checkoutModal.classList.remove("active");
    }
});

// ===============================
// SCROLL EFFECTS
// ===============================

window.addEventListener("scroll", () => {

    // HERO EFFECT

    if (hero) {

        if (window.scrollY > 80) {

            hero.classList.add("scrolled");

        } else {

            hero.classList.remove("scrolled");
        }
    }

    // NAV EFFECT

    if (nav) {

        if (window.scrollY > 50) {

            nav.classList.add("scrolled");

        } else {

            nav.classList.remove("scrolled");
        }
    }
});

// ===============================
// ANIMATIONS
// ===============================

const observer =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add(
                        "animate-fade"
                    );

                    observer.unobserve(
                        entry.target
                    );
                }
            });
        },
        {
            threshold: 0.1
        }
    );

document
    .querySelectorAll(
        ".glass-card, .service-item"
    )
    .forEach(el => {

        observer.observe(el);
    });

// ===============================
// FOOTER YEAR
// ===============================

document
    .querySelectorAll("footer p")
    .forEach(el => {

        el.innerHTML =
            el.innerHTML.replace(
                "2026",
                new Date().getFullYear()
            );
    });

// ===============================
// INIT
// ===============================

renderProducts();

updateCartUI();

console.log(
    "Home Decor Luxury Website Loaded Successfully"
);