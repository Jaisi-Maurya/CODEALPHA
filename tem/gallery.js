const searchInput = document.getElementById('searchInput');
const categoryBtns = document.querySelectorAll('.category-btn');
const items = document.querySelectorAll('.gallery .item');

// Filter function
function filterGallery() {
  const searchTerm = searchInput.value.toLowerCase();
  const activeCat = document.querySelector('.category-btn.active').dataset.cat;

  items.forEach(item => { 
    const title = item.dataset.title.toLowerCase();
    const category = item.dataset.cat;
    const matchesSearch = title.includes(searchTerm);
    const matchesCat = activeCat === 'all' || category === activeCat;
    item.style.display = (matchesSearch && matchesCat) ? 'block' : 'none';
  });
}

// Search input listener
searchInput.addEventListener('input', filterGallery);

// Category button listeners
categoryBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    categoryBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    filterGallery();
  });
});

// Lightbox preview (optional)
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const closeBtn = document.querySelector('.lightbox .close');

const galleryImages= document.querySelectorAll('.gallery img');

galleryImages.forEach(img =>{
  img.addEventListener('click', (e) => {
    lightboxImg.src=e.target.src;
    lightbox.style.display ='flex';
  });
});


closeBtn.addEventListener('click', () => {
  lightbox.style.display = 'none';
});

lightbox.addEventListener('click', e => {
  if (e.target === lightbox) lightbox.style.display = 'none';
});
