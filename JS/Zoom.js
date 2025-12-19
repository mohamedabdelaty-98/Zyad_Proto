function enableZoom(carouselId) {
    const activeImg = document.querySelector(`#${carouselId} .carousel-item.active .zoom-img`);
    if (!activeImg) return;

    activeImg.style.transform = "";
    activeImg._panzoom && activeImg._panzoom.destroy();

    const panzoom = Panzoom(activeImg, {
        maxScale: 5,
        contain: "outside"
    });

    activeImg._panzoom = panzoom;
    activeImg.parentElement.addEventListener("wheel", panzoom.zoomWithWheel);
}

// Activate zoom when switching slides
document.getElementById("masterCarousel").addEventListener("slid.bs.carousel", () => enableZoom("masterCarousel"));
document.getElementById("bathCarousel").addEventListener("slid.bs.carousel", () => enableZoom("bathCarousel"));

// Activate on tab change
document.addEventListener("shown.bs.tab", e => {
    if (e.target.dataset.bsTarget === "#masterTab") enableZoom("masterCarousel");
    if (e.target.dataset.bsTarget === "#bathTab") enableZoom("bathCarousel");
});

// Activate when modal opens
document.getElementById("project1Modal").addEventListener("shown.bs.modal", () => {
    enableZoom("masterCarousel");
});