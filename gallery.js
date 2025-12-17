const images = [
    {
        preview: 'https://cdn.pixabay.com/photo/2019/05/14/16/43/rchids-4202820__480.jpg',
        original: 'https://cdn.pixabay.com/photo/2019/05/14/16/43/rchids-4202820_1280.jpg',
        description: 'Hokkaido Flower',
    },
    {
        preview: 'https://cdn.pixabay.com/photo/2019/05/14/22/05/container-4203677__340.jpg',
        original: 'https://cdn.pixabay.com/photo/2019/05/14/22/05/container-4203677_1280.jpg',
        description: 'Container Haulage Freight',
    },
    {
        preview: 'https://cdn.pixabay.com/photo/2019/05/16/09/47/beach-4206785__340.jpg',
        original: 'https://cdn.pixabay.com/photo/2019/05/16/09/47/beach-4206785_1280.jpg',
        description: 'Aerial Beach View',
    },
];

const galleryContainer = document.querySelector('.gallery');

// 1. Створення розмітки
const galleryMarkup = images.map(({ preview, original, description }) => 
    `<li class="gallery-item">
        <img 
            class="gallery-image" 
            src="${preview}" 
            data-source="${original}" 
            alt="${description}" 
        />
    </li>`
).join('');

galleryContainer.innerHTML = galleryMarkup;

// 2. Делегування та basicLightbox
galleryContainer.addEventListener('click', (event) => {
    event.preventDefault();
    
    const isImage = event.target.classList.contains('gallery-image');
    if (!isImage) return;

    const largeImageURL = event.target.dataset.source;
    
    // Вивід у консоль за завданням
    console.log(largeImageURL);

    // Відкриття модального вікна
    const instance = basicLightbox.create(`
        <img src="${largeImageURL}" width="800" height="600">
    `);

    instance.show();
});