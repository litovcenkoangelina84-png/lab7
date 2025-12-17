const formData = { email: "", message: "" };
const STORAGE_KEY = "feedback-form-state";
const form = document.querySelector(".feedback-form");

// Функція для заповнення полів при завантаженні
function populateForm() {
    const savedData = localStorage.getItem(STORAGE_KEY);
    if (savedData) {
        try {
            const parsedData = JSON.parse(savedData);
            formData.email = parsedData.email || "";
            formData.message = parsedData.message || "";
            
            form.elements.email.value = formData.email;
            form.elements.message.value = formData.message;
        } catch (error) {
            console.error("Помилка парсингу даних з сховища");
        }
    }
}

populateForm();

// Делегування події input
form.addEventListener("input", (e) => {
    formData[e.target.name] = e.target.value.trim();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
});

// Обробка сабміту
form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!formData.email || !formData.message) {
        alert("Fill please all fields");
        return;
    }

    console.log(formData);

    // Очищення
    localStorage.removeItem(STORAGE_KEY);
    formData.email = "";
    formData.message = "";
    form.reset();
});