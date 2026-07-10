// =========================
// LOADER
// =========================

window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.style.opacity = "0";

        setTimeout(() => {
            loader.style.display = "none";
        }, 500);

    }, 800);
});


// =========================
// DARK MODE
// =========================

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const icon = themeBtn.querySelector("i");

    if (document.body.classList.contains("dark")) {

        icon.classList.remove("ri-moon-fill");
        icon.classList.add("ri-sun-fill");

        localStorage.setItem("theme", "dark");

    } else {

        icon.classList.remove("ri-sun-fill");
        icon.classList.add("ri-moon-fill");

        localStorage.setItem("theme", "light");
    }
});


// =========================
// SAVED THEME
// =========================

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark");

    const icon = themeBtn.querySelector("i");

    icon.classList.remove("ri-moon-fill");
    icon.classList.add("ri-sun-fill");
}


// =========================
// STICKY HEADER SHADOW
// =========================

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");
    }
});





// =========================
// BUTTON RIPPLE EFFECT
// =========================

const buttons = document.querySelectorAll("button");

buttons.forEach((button) => {

    button.addEventListener("click", function (e) {

        const circle = document.createElement("span");

        const diameter = Math.max(
            this.clientWidth,
            this.clientHeight
        );

        const radius = diameter / 2;

        circle.style.width = circle.style.height = `${diameter}px`;

        circle.style.left =
            `${e.clientX - this.offsetLeft - radius}px`;

        circle.style.top =
            `${e.clientY - this.offsetTop - radius}px`;

        circle.classList.add("ripple");

        const ripple = this.querySelector(".ripple");

        if (ripple) {

            ripple.remove();
        }

        this.appendChild(circle);
    });
});


// =========================
// NEWSLETTER
// =========================

const newsletterForm = document.querySelector(".newsletter-form");

newsletterForm.addEventListener("submit", (e) => {

    e.preventDefault();

    const input = newsletterForm.querySelector("input");

    if (input.value.trim() === "") {

        alert("Please enter your email.");

        return;
    }

    alert("Subscribed successfully!");

    input.value = "";
});
// =========================
// MOBILE MENU
// =========================

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    const icon = menuBtn.querySelector("i");

    if (navLinks.classList.contains("active")) {

        icon.classList.remove("ri-menu-3-line");

        icon.classList.add("ri-close-line");

    } else {

        icon.classList.remove("ri-close-line");

        icon.classList.add("ri-menu-3-line");
    }
});
// =========================
// CART PANEL
// =========================

const cartBtn = document.getElementById("cartBtn");

const cartPanel = document.getElementById("cartPanel");

const closeCart = document.getElementById("closeCart");

const overlay = document.getElementById("overlay");

cartBtn.addEventListener("click", () => {

    cartPanel.classList.add("active");

    overlay.classList.add("active");

});

closeCart.addEventListener("click", closeCartPanel);

overlay.addEventListener("click", closeCartPanel);

function closeCartPanel() {

    cartPanel.classList.remove("active");

    overlay.classList.remove("active");

}
// =========================
// ADD TO CART
// =========================

const addButtons = document.querySelectorAll(".add-to-cart");

const cartItems = document.getElementById("cartItems");

const cartTotal = document.getElementById("cartTotal");

const cartCount = document.getElementById("cartCount");

let total = 0;

let count = 0;

addButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const card = button.closest(".food-card");

        const name = card.dataset.name;

        const price = Number(card.dataset.price);

        const image = card.dataset.image;

        total += price;

        count++;

        cartTotal.textContent = `₹${total}`;

        cartCount.textContent = count;

       const item = document.createElement("div");

item.classList.add("cart-item");

item.innerHTML = `

    <img src="${image}" alt="${name}">

    <div class="cart-info">

        <h4>${name}</h4>

        <p class="item-price">₹${price}</p>

        <div class="quantity-controls">

            <button class="minus-btn">−</button>

            <span class="quantity">1</span>

            <button class="plus-btn">+</button>

            <button class="delete-btn">

                <i class="ri-delete-bin-line"></i>

            </button>

        </div>

    </div>
`;

cartItems.appendChild(item);
const quantityText = item.querySelector(".quantity");

const plusBtn = item.querySelector(".plus-btn");

const minusBtn = item.querySelector(".minus-btn");

const deleteBtn = item.querySelector(".delete-btn");

let quantity = 1;

plusBtn.addEventListener("click", () => {

    quantity++;

    total += price;

    count++;

    quantityText.textContent = quantity;

    cartTotal.textContent = `₹${total}`;

    cartCount.textContent = count;

});

minusBtn.addEventListener("click", () => {

    if (quantity > 1) {

        quantity--;

        total -= price;

        count--;

        quantityText.textContent = quantity;

        cartTotal.textContent = `₹${total}`;

        cartCount.textContent = count;
    }

});

deleteBtn.addEventListener("click", () => {

    total -= quantity * price;

    count -= quantity;

    cartTotal.textContent = `₹${total}`;

    cartCount.textContent = count;

    item.remove();

});

    });

});
// =========================
// WISHLIST
// =========================

const wishlistButtons = document.querySelectorAll(".wishlist-btn");

const wishlistCount = document.getElementById("wishlistCount");

let favoriteItems = 0;

wishlistButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const icon = button.querySelector("i");

        button.classList.toggle("active");

        if (button.classList.contains("active")) {

            icon.classList.remove("ri-heart-line");

            icon.classList.add("ri-heart-fill");

            favoriteItems++;

        } else {

            icon.classList.remove("ri-heart-fill");

            icon.classList.add("ri-heart-line");

            favoriteItems--;

        }

        wishlistCount.textContent = favoriteItems;
        if (button.classList.contains("active")) {

    showToast("Added to wishlist");

} else {

    showToast("Removed from wishlist");

}

    });

});
// =========================
// SEARCH SUGGESTIONS
// =========================

const searchInput = document.getElementById("searchInput");

const searchSuggestions = document.getElementById("searchSuggestions");

const searchData = [

    "Margherita Pizza",
    "Cheese Burger",
    "Hakka Noodles",
    "Chicken Biryani",
    "Italian House",
    "Burger Hub",
    "Spice Garden",
    "Desserts",
    "Cold Drinks",
    "Pasta",
    "French Fries"

];

searchInput.addEventListener("input", () => {

    const value = searchInput.value.toLowerCase();

    searchSuggestions.innerHTML = "";

    if (value === "") {

        searchSuggestions.style.display = "none";

        return;
    }

    const results = searchData.filter(item =>

        item.toLowerCase().includes(value)

    );

    if (results.length === 0) {

        searchSuggestions.style.display = "none";

        return;
    }

    results.forEach(result => {

        const div = document.createElement("div");

        div.classList.add("search-item");

        div.textContent = result;

        div.addEventListener("click", () => {

            searchInput.value = result;

            searchSuggestions.style.display = "none";

        });

        searchSuggestions.appendChild(div);

    });

    searchSuggestions.style.display = "block";

});

document.addEventListener("click", (e) => {

    if (!e.target.closest(".search-box")) {

        searchSuggestions.style.display = "none";
    }

});
// =========================
// PASSWORD STRENGTH
// =========================

const passwordInput = document.getElementById("password");

if (passwordInput) {

    const strengthBar = document.getElementById("strengthBar");

    const strengthText = document.getElementById("strengthText");

    passwordInput.addEventListener("input", () => {

        const value = passwordInput.value;

        let strength = 0;

        if (value.length >= 6) strength++;

        if (/[A-Z]/.test(value)) strength++;

        if (/[0-9]/.test(value)) strength++;

        if (/[^A-Za-z0-9]/.test(value)) strength++;

        if (strength === 1) {

            strengthBar.style.width = "25%";

            strengthBar.style.background = "red";

            strengthText.textContent = "Weak password";

        }

        else if (strength === 2) {

            strengthBar.style.width = "50%";

            strengthBar.style.background = "orange";

            strengthText.textContent = "Medium password";

        }

        else if (strength === 3) {

            strengthBar.style.width = "75%";

            strengthBar.style.background = "gold";

            strengthText.textContent = "Good password";

        }

        else if (strength === 4) {

            strengthBar.style.width = "100%";

            strengthBar.style.background = "green";

            strengthText.textContent = "Strong password";

        }

        else {

            strengthBar.style.width = "0%";

            strengthText.textContent = "Password strength";

        }

    });

}
// =========================
// FORGOT PASSWORD
// =========================

const forgotPasswordForm = document.getElementById("forgotPasswordForm");

if (forgotPasswordForm) {

    forgotPasswordForm.addEventListener("submit", (e) => {

        // e.preventDefault();

        const email = document.getElementById("resetEmail").value;

        alert(

            `Password reset link has been sent to ${email}`

        );

        forgotPasswordForm.reset();

    });

}
// =========================
// OTP AUTO FOCUS
// =========================

const otpInputs = document.querySelectorAll(".otp-input");

if (otpInputs.length > 0) {

    otpInputs.forEach((input, index) => {

        input.addEventListener("input", () => {

            if (

                input.value.length === 1 &&
                index < otpInputs.length - 1

            ) {

                otpInputs[index + 1].focus();

            }

        });

        input.addEventListener("keydown", (e) => {

            if (

                e.key === "Backspace" &&
                input.value === "" &&
                index > 0

            ) {

                otpInputs[index - 1].focus();

            }

        });

    });

}
// =========================
// TOAST
// =========================

const toast = document.getElementById("toast");

const toastMessage = document.getElementById("toastMessage");

function showToast(message) {

    toastMessage.textContent = message;

    toast.classList.add("show");

    setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);
}
// =========================
// PROFILE MENU
// =========================

const profileBtn = document.getElementById("profileBtn");

const profileDropdown = document.getElementById("profileDropdown");

profileBtn.addEventListener("click", (e) => {

    e.stopPropagation();

    profileDropdown.classList.toggle("show");

});

document.addEventListener("click", (e) => {

    if (

        !e.target.closest(".profile-container")

    ) {

        profileDropdown.classList.remove("show");

    }

});
// =========================
// SCROLL TO TOP
// =========================

const scrollTopBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        scrollTopBtn.classList.add("show");

    } else {

        scrollTopBtn.classList.remove("show");

    }

});

scrollTopBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});
// =========================
// NOTIFICATIONS
// =========================

const notificationBtn = document.getElementById("notificationBtn");

const notificationPanel = document.getElementById("notificationPanel");

if (notificationBtn && notificationPanel) {

    notificationBtn.addEventListener("click", (e) => {

        e.stopPropagation();

        notificationPanel.classList.toggle("show");

    });

    document.addEventListener("click", (e) => {

        if (!e.target.closest(".notification-container")) {

            notificationPanel.classList.remove("show");

        }

    });

}