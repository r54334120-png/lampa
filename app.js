// Elementlarni olish
const lamp = document.getElementById("lamp");
const onBtn = document.querySelector(".on");
const offBtn = document.querySelector(".off");

// Lampa yoqish
onBtn.addEventListener("click", () => {
  lamp.src = "yon.webp"; // yoqilgan lampa rasmi
});

// Lampa o‘chirish
offBtn.addEventListener("click", () => {
  lamp.src = "o'ch.webp"; // o‘chirilgan lampa rasmi
});