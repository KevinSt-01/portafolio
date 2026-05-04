const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImg");
const closeBtn = document.querySelector(".close");

// abrir desde la CARD
document.querySelectorAll(".card").forEach(card => {
    card.addEventListener("click", () => {
        const img = card.querySelector("img");
        modal.classList.add("active"); // 🔥 aquí cambia todo
        modalImg.src = img.src;
    });
});

// cerrar con X
closeBtn.addEventListener("click", () => {
    modal.classList.remove("active");
});

// cerrar afuera
modal.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.classList.remove("active");
    }
});

document.querySelectorAll(".buttons a").forEach(btn => {    
    btn.addEventListener("click", (e) => {  
        e.stopPropagation();
    });
});