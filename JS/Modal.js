const modals = ['./ProjectsModal/scarletvilla.html', 'project2Modal.html'];
    const container = document.getElementById('modals-container');

    modals.forEach(file => {
      fetch(file)
        .then(res => res.text())
        .then(html => container.insertAdjacentHTML('beforeend', html));
    });

document.addEventListener("click", function (e) {
    // Check if clicked element is an image with class carousel-img
    if (e.target.classList.contains("carousel-img")) {
        const imgSrc = e.target.getAttribute("src");
        window.open(imgSrc, "_blank");
    }
});