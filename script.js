const galleryItems = document.querySelectorAll(".gallery-item");
const filterButtons = document.querySelectorAll(".filter-btn");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");

const closeBtn = document.getElementById("close");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

let visibleImages = [];
let currentIndex = 0;



filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const category = button.dataset.category;

       
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        
        galleryItems.forEach(item => {

            if (
                category === "all" ||
                item.dataset.category === category
            ) {
                item.style.display = "block";
            } else {
                item.style.display = "none";
            }

        });

    });

});



galleryItems.forEach(item => {

    item.addEventListener("click", () => {

        visibleImages = Array.from(galleryItems)
            .filter(item => item.style.display !== "none");

        currentIndex = visibleImages.indexOf(item);

        updateLightbox();

        lightbox.style.display = "flex";

    });

});



function updateLightbox() {

    const item = visibleImages[currentIndex];

    const image = item.querySelector("img");
    const title = item.querySelector("h3");

    lightboxImg.src = image.src;
    lightboxCaption.textContent = title.textContent;

}



nextBtn.addEventListener("click", (event) => {

    event.stopPropagation();

    currentIndex++;

    if (currentIndex >= visibleImages.length) {
        currentIndex = 0;
    }

    updateLightbox();

});



prevBtn.addEventListener("click", (event) => {

    event.stopPropagation();

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = visibleImages.length - 1;
    }

    updateLightbox();

});



closeBtn.addEventListener("click", () => {

    lightbox.style.display = "none";

});



lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {
        lightbox.style.display = "none";
    }

});


document.addEventListener("keydown", (event) => {

    if (lightbox.style.display !== "flex") return;

    if (event.key === "ArrowRight") {
        nextBtn.click();
    }

    if (event.key === "ArrowLeft") {
        prevBtn.click();
    }

    if (event.key === "Escape") {
        lightbox.style.display = "none";
    }

});