
// MOBILE MENU

const menuBtn = document.getElementById("menuBtn");
const navigation = document.querySelector(".navigation");

menuBtn.addEventListener("click", () => {
    navigation.classList.toggle("active");

    menuBtn.textContent = navigation.classList.contains("active")
        ? "✕"
        : "☰";
});

// CLOSE MENU AFTER CLICK

document.querySelectorAll(".navigation a").forEach(link => {
    link.addEventListener("click", () => {
        navigation.classList.remove("active");
        menuBtn.textContent = "☰";
    });
});

// SCROLL ANIMATION

const elements = document.querySelectorAll(
    ".section-heading, .about-content, .feature-card, .world-content, .gallery-grid, .join"
);

elements.forEach(element => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

elements.forEach(element => {
    observer.observe(element);
});

// IMAGE VIEWER

const images = document.querySelectorAll(".gallery-grid img");

const viewer = document.createElement("div");
viewer.className = "image-viewer";

viewer.innerHTML = `
    <button class="close-viewer">✕</button>
    <img src="" alt="ROB RUN screenshot">
`;

document.body.appendChild(viewer);

const viewerImage = viewer.querySelector("img");

images.forEach(image => {
    image.addEventListener("click", () => {
        viewerImage.src = image.src;
        viewer.classList.add("active");
    });
});

viewer.addEventListener("click", event => {
    if (
        event.target === viewer ||
        event.target.classList.contains("close-viewer")
    ) {
        viewer.classList.remove("active");
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        viewer.classList.remove("active");
    }
});

console.log("ROB RUN FAN SITE loaded!");
