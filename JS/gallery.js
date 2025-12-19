// DOM Elements
const projectsGrid = document.getElementById('projects-grid');
const modalElement = document.getElementById('projectModal');
const modalTitle = document.getElementById('projectModalLabel');
const modalImages = document.getElementById('projectModalImages');
const bootstrapModal = new bootstrap.Modal(modalElement);

const lightboxElement = document.getElementById('lightboxModal');
const lightboxImage = document.getElementById('lightboxImage');
const lightboxModal = new bootstrap.Modal(lightboxElement);
let currentPanzoom = null;

// Render Projects to Grid
function renderProjects() {
    if (!projectsGrid) return;
    projectsGrid.innerHTML = '';

    projects.forEach((project, index) => {
        const col = document.createElement('div');
        col.className = 'col-md-6 col-lg-4'; // Added col-lg-4 for 3 columns on large screens
        col.setAttribute('data-aos', 'fade-up');
        col.setAttribute('data-aos-delay', index * 100); // Staggered animation

        col.innerHTML = `
            <div class="card-custom rounded-4 bg-base shadow-effect h-100">
                <div class="card-custom-image rounded-4" style="overflow: hidden; height: 300px;">
                    <img src="${project.thumbnail || './Images/cv_image.jpg'}" 
                         class="d-block w-100 h-100 rounded-4 cursor-pointer project-trigger" 
                         style="object-fit: cover; transition: transform 0.5s ease;" 
                         alt="${project.name}"
                         data-id="${project.id}">
                </div>
                <div class="card-custom-content p-4">
                    <h4 class="mb-1">${project.name}</h4>
                    <p class="text-brand text-uppercase small mb-2">Architectural Visualization</p>
                    <button class="btn btn-sm btn-outline-brand mt-2 project-trigger" data-id="${project.id}">
                        View Project
                    </button>
                    <span class="ms-2 text-muted small">${project.images.length} Photos</span>
                </div>
            </div>
        `;
        projectsGrid.appendChild(col);
    });
}

// Open Project details in Modal
function openProjectModal(project) {
    modalTitle.textContent = project.name;
    modalImages.innerHTML = '';

    // Group images by room? or just mix them. 
    // Let's just render them all.
    project.images.forEach(img => {
        const col = document.createElement('div');
        col.className = 'col-md-6 mb-3';
        col.innerHTML = `
            <div class="position-relative overflow-hidden rounded-3 shadow-sm border border-secondary border-opacity-25 group-zoom-trigger" style="cursor: zoom-in;">
                 ${img.room && img.room !== 'General' ? `<span class="badge bg-brand position-absolute top-0 start-0 m-3 shadow-sm">${img.room}</span>` : ''}
                <img src="${img.src}" class="img-fluid w-100" loading="lazy" alt="${project.name}" style="object-fit: cover; min-height:200px;">
            </div>
        `;
        // Add click event to open Lightbox
        col.querySelector('.group-zoom-trigger').addEventListener('click', () => {
            openLightbox(img.src);
        });
        modalImages.appendChild(col);
    });

    bootstrapModal.show();
}

function openLightbox(src) {
    lightboxImage.src = src;
    lightboxModal.show();
}

// Initialize Panzoom when Lightbox opens
lightboxElement.addEventListener('shown.bs.modal', () => {
    if (currentPanzoom) {
        currentPanzoom.destroy();
    }
    currentPanzoom = Panzoom(lightboxImage, {
        maxScale: 5,
        contain: 'inside'
    });
    lightboxImage.parentElement.addEventListener('wheel', currentPanzoom.zoomWithWheel);
});

lightboxElement.addEventListener('hidden.bs.modal', () => {
    if (currentPanzoom) {
        currentPanzoom.destroy();
        currentPanzoom = null;
    }
    lightboxImage.src = '';
});


// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    renderProjects();

    // Close Lightbox on background click
    document.querySelector('#lightboxModal .zoom-container').addEventListener('click', (e) => {
        if (e.target === e.currentTarget) {
            lightboxModal.hide();
        }
    });

    // Event Delegation for Project Clicks
    projectsGrid.addEventListener('click', (e) => {
        if (e.target.classList.contains('project-trigger')) {
            const id = e.target.getAttribute('data-id');
            const project = projects.find(p => p.id === id);
            if (project) {
                openProjectModal(project);
            }
        }
    });
});
