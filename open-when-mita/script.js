const letters = {
  sad: {
    title: "Kalau kamu sedang sedih...",
    message: `Hai, Mita. nKalau hari ini terasa berat, nggak apa-apa untuk istirahat sebentar. Kamu nggak harus pura-pura baik-baik saja atau menyelesaikan semuanya sekaligus. Ingat, satu hari yang sulit bukan berarti hidupmu selalu akan seperti ini. Kamu tetap berharga, bahkan di hari ketika kamu merasa kurang baik. Semoga setelah membaca ini, hatimu terasa sedikit lebih tenang. Pelan-pelan saja, ya. Aku dukung kamu.`
  },
  miss: {
    title: "Kalau kamu merindukanku...",
    message: `Mitaaa, sedang kangen, ya? ♡ nAnggap surat kecil ini sebagai pengingat bahwa ada seseorang yang senang punya kamu di hidupnya. Jarak atau kesibukan mungkin bikin kita nggak selalu bisa bersama setiap saat, tapi itu nggak mengurangi arti dirimu. Simpan senyum kecilmu hari ini. Nanti kita buat lebih banyak cerita indah lagi.`
  },
  happy: {
    title: "Kalau kamu sedang bahagia...",
    message: `YAY, Mita sedang bahagia! 🌷 Aku ikut senang kalau ada hal baik yang terjadi padamu. Jangan lupa menikmati momen kecil seperti ini, merayakan pencapaianmu, dan memberi apresiasi untuk dirimu sendiri.\\n\\nSemoga kebahagiaan hari ini jadi satu dari banyak hal baik yang akan datang. Terus bersinar dengan caramu sendiri, ya!`
  },
  sleep: {
    title: "Kalau kamu belum bisa tidur...",
    message: `Selamat malam, Mita. 🌙 Tarik napas pelan, lepaskan hal-hal yang belum bisa kamu selesaikan malam ini. Besok masih ada waktu untuk mencoba lagi. Kamu sudah melewati hari ini sebaik yang kamu bisa.\\n\\nSemoga malam ini terasa damai dan tidurmu nyenyak. Jangan lupa istirahat yang cukup. Good night, Mita. ♡`
  },
  love: {
    title: "Kalau kamu butuh sedikit cinta...",
    message: `Mita, ada beberapa hal yang ingin aku ingatkan. kamu berharga. Perasaanmu penting. Usahamu berarti. Kamu nggak perlu menjadi sempurna untuk pantas dihargai dan disayangi. Terima kasih sudah menjadi dirimu sendiri. Semoga kamu selalu dikelilingi orang-orang yang memperlakukanmu dengan baik, termasuk dirimu sendiri. ♡`
  },
  secret: {
    title: "Surprise kecil untuk Mita! 🎀",
    message: `SELAMAT! Kamu menemukan surat rahasia! Kalau aku bisa mengirim satu hal lewat layar ini, aku ingin mengirimkan satu pelukan hangat dan senyum paling tulus. Terima kasih sudah membuka website kecil ini. Dibuat khusus untuk mengingatkanmu bahwa kamu pantas mendapatkan hal-hal baik, hari ini dan seterusnya. Psst... jangan lupa senyum, Mita. Kamu manis saat bahagia. ♡`
  }
};

const modal = document.getElementById("letterModal");
const modalTitle = document.getElementById("modalTitle");
const modalMessage = document.getElementById("modalMessage");
const closeModal = () => {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
};

document.querySelectorAll(".letter-card").forEach(card => {
  card.addEventListener("click", () => {
    const letter = letters[card.dataset.letter];
    modalTitle.textContent = letter.title;
    modalMessage.textContent = letter.message;
    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
    document.getElementById("closeModal").focus();
  });
});

document.getElementById("closeModal").addEventListener("click", closeModal);
document.getElementById("backButton").addEventListener("click", closeModal);
modal.addEventListener("click", event => {
  if (event.target.dataset.close === "true") closeModal();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeModal();
});

// Musik hanya mulai setelah pengunjung menekan tombol (aturan autoplay browser).
const music = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");
const musicIcon = document.getElementById("musicIcon");

musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicLabel.textContent = "Pause music";
      musicIcon.textContent = "♫";
      musicToggle.setAttribute("aria-pressed", "true");
    } catch {
      musicLabel.textContent = "Add music.mp3";
      alert("Tambahkan file musik bernama music.mp3 ke folder website, lalu coba lagi.");
    }
  } else {
    music.pause();
    musicLabel.textContent = "Play music";
    musicIcon.textContent = "♫";
    musicToggle.setAttribute("aria-pressed", "false");
  }
});

// Hati dekoratif yang bergerak perlahan di latar.
const heartLayer = document.querySelector(".floating-hearts");
function makeHeart() {
  const heart = document.createElement("span");
  heart.className = "heart";
  heart.textContent = Math.random() > 0.5 ? "♡" : "♥";
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.fontSize = `${12 + Math.random() * 15}px`;
  const duration = 9 + Math.random() * 8;
  heart.style.animationDuration = `${duration}s`;
  heartLayer.appendChild(heart);
  setTimeout(() => heart.remove(), duration * 1000);
}
for (let i = 0; i < 9; i++) setTimeout(makeHeart, i * 450);
setInterval(makeHeart, 1500);

