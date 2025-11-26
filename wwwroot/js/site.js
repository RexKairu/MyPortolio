document.addEventListener("DOMContentLoaded", () => {
    const btn = document.getElementById("seeMoreBtn");
    const morePhotos = document.getElementById("morePhotos");
    let isOpen = false;

    btn.addEventListener("click", () => {
        if (!isOpen) {
            morePhotos.style.display = "flex";
            setTimeout(() => { morePhotos.style.opacity = "1"; }, 50);
            btn.textContent = "See Less";
            isOpen = true;
            setTimeout(() => { morePhotos.scrollIntoView({ behavior: "smooth", block: "start" }); }, 100);
        } else {
            morePhotos.style.opacity = "0";
            setTimeout(() => { morePhotos.style.display = "none"; }, 500);
            btn.textContent = "See More";
            isOpen = false;
            setTimeout(() => { btn.scrollIntoView({ behavior: "smooth", block: "start" }); }, 550);
        }
    });

    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightboxImg");
    const bgPrev = document.getElementById("backgroundPrev");
    const bgNext = document.getElementById("backgroundNext");
    const closeLightbox = document.getElementById("closeLightbox");
    const nextImg = document.getElementById("nextImg");
    const prevImg = document.getElementById("prevImg");

    const allImages = Array.from(document.querySelectorAll(".zoomable"));
    let visibleImages = allImages.slice(0, document.querySelectorAll(".image-row1 img, .image-row2 img").length);
    let currentIndex = 0;

    function updateVisibleImages() {
        visibleImages = allImages.slice(0, isOpen ? allImages.length : visibleImages.length);
    }

    function updateLightbox() {
        bgPrev.src = visibleImages[(currentIndex - 1 + visibleImages.length) % visibleImages.length].src;
        bgNext.src = visibleImages[(currentIndex + 1) % visibleImages.length].src;

        lightboxImg.classList.add("fade");
        setTimeout(() => {
            lightboxImg.src = visibleImages[currentIndex].src;
            lightboxImg.classList.remove("fade");
        }, 200);
    }

    allImages.forEach((img) => {
        img.addEventListener("click", () => {
            updateVisibleImages();
            if (!visibleImages.includes(img)) return;
            currentIndex = visibleImages.indexOf(img);
            lightbox.style.display = "flex";
            updateLightbox();
        });
    });

    nextImg.addEventListener("click", (e) => { e.stopPropagation(); currentIndex = (currentIndex + 1) % visibleImages.length; updateLightbox(); });
    prevImg.addEventListener("click", (e) => { e.stopPropagation(); currentIndex = (currentIndex - 1 + visibleImages.length) % visibleImages.length; updateLightbox(); });
    closeLightbox.addEventListener("click", () => { lightbox.style.display = "none"; });
    lightbox.addEventListener("click", (e) => { if (e.target === lightbox) lightbox.style.display = "none"; });

    document.addEventListener("keydown", (e) => {
        if (lightbox.style.display === "flex") {
            if (e.key === "ArrowRight") nextImg.click();
            if (e.key === "ArrowLeft") prevImg.click();
            if (e.key === "Escape") closeLightbox.click();
        }
    });
});
