const wrapper = document.querySelector(".wrapper");
const question = document.querySelector(".question");
const gif = document.querySelector(".gif");
const iyaBtn = document.querySelector(".iya-btn");
const gakBtn = document.querySelector(".ga-btn");

iyaBtn.addEventListener("click", () => {
    question.innerHTML = "YEYYY FADRELL JUGA SAYANG FIAAA 💖";
    gif.src = "https://raw.githubusercontent.com/DzarelDeveloper/Img/main/gif.webp";

    // Atur posisi GIF agar tampil di tengah layar dan lebih besar
    gif.style.position = "fixed";
    gif.style.top = "50%";
    gif.style.left = "50%";
    gif.style.transform = "translate(-50%, -50%) scale(1.4)";
    gif.style.zIndex = "10";

    // Tambahkan jarak antar elemen biar tampak rapi
    question.style.marginBottom = "220px";
    gif.style.marginTop = "50px";
    wrapper.style.gap = "50px";

    // Jauhkan tombol agar tidak menempel di GIF
    iyaBtn.style.marginTop = "350px";
    gakBtn.style.marginTop = "350px";

    // Kunci halaman agar tidak bisa discroll (biar pas di layar)
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
});

gakBtn.addEventListener("mouseover", () => {
    const gakBtnRect = gakBtn.getBoundingClientRect();
    const maxX = window.innerWidth - gakBtnRect.width;
    const maxY = window.innerHeight - gakBtnRect.height;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    gakBtn.style.left = randomX + "px";
    gakBtn.style.top = randomY + "px";
});
