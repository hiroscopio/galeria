const images = [
    { url: 'https://via.placeholder.com/600/92c952', category: 'nature' },
    { url: 'https://via.placeholder.com/600/771796', category: 'urban' },
    { url: 'https://via.placeholder.com/600/24f355', category: 'nature' },
    { url: 'https://via.placeholder.com/600/d32776', category: 'urban' },
    { url: 'https://via.placeholder.com/600/f66b97', category: 'nature' },
];

const gallery = document.getElementById('gallery');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightbox-image');
let currentIndex = 0;

function loadImages(category = 'all') {
    gallery.innerHTML = '';
    images.filter(img => category === 'all' || img.category === category)
          .forEach((img, index) => {
              const imgElement = document.createElement('img');
              imgElement.src = img.url;
              imgElement.alt = `Image ${index + 1}`;
              imgElement.onclick = () => openLightbox(index);
              gallery.appendChild(imgElement);
          });
}

function openLightbox(index) {
    currentIndex = index;
    lightboxImage.src = images[index].url;
    lightbox.style.display = 'flex';
}

function closeLightbox() {
    lightbox.style.display = 'none';
}

function changeImage(direction) {
    currentIndex += direction;
    if (currentIndex < 0) currentIndex = images.length - 1;
    if (currentIndex >= images.length) currentIndex = 0;
    lightboxImage.src = images[currentIndex].url;
}

document.addEventListener('keydown', (event) => {
    if (lightbox.style.display === 'flex') {
        if (event.key === 'ArrowLeft') changeImage(-1);
        else if (event.key === 'ArrowRight') changeImage(1);
        else if (event.key === 'Escape') closeLightbox();
    }
});

function filterImages(category) {
    loadImages(category);
}

// Initial load
loadImages();