import iziToast from "izitoast";
import "izitoast/dist/css/iziToast.min.css";
import SimpleLightbox from "simplelightbox";
import "simplelightbox/dist/simple-lightbox.min.css";

const form = document.querySelector("#search-form");
const gallery = document.querySelector(".gallery");
const loader = document.querySelector(".loader");

const API_KEY = "53776919-7cb0db024c5104195ef0a395a"; 
const BASE_URL = "https://pixabay.com/api/";

const lightbox = new SimpleLightbox('.gallery a', {
    captionsData: 'alt',
    captionDelay: 250,
});

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const query = e.target.elements.query.value.trim();

    if (!query) {
        iziToast.warning({ title: 'Caution', message: 'Please enter a search query!' });
        return;
    }

    gallery.innerHTML = "";
    loader.style.display = "block";

    const params = new URLSearchParams({
        key: API_KEY,
        q: query,
        image_type: "photo",
        orientation: "horizontal",
        safesearch: true,
    });

    fetch(`${BASE_URL}?${params}`)
        .then(response => {
            if (!response.ok) {
                throw new Error(response.statusText);
            }
            return response.json();
        })
        .then(data => {
            if (data.hits.length === 0) {
                iziToast.error({
                    title: 'Error',
                    message: "Sorry, there are no images matching your search query. Please try again!",
                    position: 'topRight'
                });
                return;
            }

            const markup = data.hits.map(img => `
                <li class="gallery-item">
                    <a href="${img.largeImageURL}">
                        <img class="gallery-image" src="${img.webformatURL}" alt="${img.tags}" loading="lazy" />
                    </a>
                    <div class="info">
                        <p class="info-item"><b>Likes</b>${img.likes}</p>
                        <p class="info-item"><b>Views</b>${img.views}</p>
                        <p class="info-item"><b>Comments</b>${img.comments}</p>
                        <p class="info-item"><b>Downloads</b>${img.downloads}</p>
                    </div>
                </li>
            `).join("");
            
            gallery.innerHTML = markup;
            lightbox.refresh();
        })
        .catch(err => {
            console.error(err);
            iziToast.error({ title: 'Error', message: 'Something went wrong!' });
        })
        .finally(() => {
            loader.style.display = "none";
            form.reset();
        });
});