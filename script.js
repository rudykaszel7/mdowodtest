function updateClock() {
    const now = new Date();
    const timeEl = document.getElementById("time");
    const dateEl = document.getElementById("date");

    if (timeEl) {
        timeEl.textContent = now.toLocaleTimeString("pl-PL");
    }

    if (dateEl) {
        dateEl.textContent = now.toLocaleDateString("pl-PL", {
            day: "numeric",
            month: "numeric",
            year: "numeric"
        });
    }
}

updateClock();
setInterval(updateClock, 1000);

// Wybieranie zdjęcia z iPhone'a (bezpieczne sprawdzenie, czy element istnieje)
const photoUpload = document.getElementById("photoUpload");
if (photoUpload) {
    photoUpload.addEventListener("change", function () {
        const file = this.files[0];
        if (file) {
            const imageURL = URL.createObjectURL(file);
            const photoPreview = document.getElementById("photoPreview");
            if (photoPreview) {
                photoPreview.src = imageURL;
            }
        }
    });
}