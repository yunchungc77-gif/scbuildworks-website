const featuredGrid = document.getElementById("featuredGalleryGrid");
const archiveGrid = document.getElementById("galleryArchiveGrid");
const archiveCount = document.getElementById("galleryArchiveCount");

if (featuredGrid && Array.isArray(featuredGalleryProjects)) {
    featuredGrid.innerHTML = featuredGalleryProjects.map((project) => `
        <article class="gallery-feature-card">
            <img src="${project.image}" alt="${project.title}" loading="lazy">
            <div class="gallery-feature-content">
                <span class="project-badge">${project.badge}</span>
                <h3>${project.title}</h3>
                <p>${project.description}</p>
            </div>
        </article>
    `).join("");
}

if (archiveGrid && Array.isArray(galleryArchiveFiles)) {
    archiveGrid.innerHTML = galleryArchiveFiles.map((fileName, index) => `
        <figure class="archive-card">
            <img
                src="/images/projects/inbound/${fileName}"
                alt="SC Buildworks gallery image ${index + 1}"
                loading="lazy"
            >
        </figure>
    `).join("");
}

if (archiveCount) {
    archiveCount.textContent = `${galleryArchiveFiles.length} archive photos`;
}
