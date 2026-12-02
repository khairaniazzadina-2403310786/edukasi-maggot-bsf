const menu = document.getElementById("menu");
const menuBtn = document.getElementById("menuBtn");

menuBtn.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});

menu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    menu.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", false);
  });
});

const themeBtn = document.getElementById("themeBtn");

function setTheme(dark) {
  document.body.classList.toggle("dark", dark);
  themeBtn.textContent = dark ? "Mode terang" : "Mode gelap";
}

try {
  setTheme(localStorage.getItem("theme") === "dark");
} catch (e) {}

themeBtn.addEventListener("click", () => {
  const dark = !document.body.classList.contains("dark");
  setTheme(dark);
  try {
    localStorage.setItem("theme", dark ? "dark" : "light");
  } catch (e) {}
});

const wasteInfo = {
  sisa: "Organik. Bisa menjadi pakan maggot. Cacah dan jangan terlalu basah.",
  sayur: "Organik. Bisa untuk maggot, kompos, atau bahan pupuk cair.",
  buah: "Organik. Untuk maggot, campur dengan sisa makanan atau ampas tahu.",
  daun: "Organik. Cocok untuk kompos atau biopori, dan cacahannya bisa menyerap air di wadah maggot.",
  plastik: "Anorganik. Bersihkan, keringkan, lalu setor ke bank sampah. Jangan dicampur pakan maggot.",
  baterai: "Limbah berbahaya (B3). Simpan terpisah dan serahkan ke tempat pengumpulan khusus."
};

const wasteButtons = document.querySelectorAll("[data-waste]");

wasteButtons.forEach(button => {
  button.addEventListener("click", () => {
    wasteButtons.forEach(b => b.classList.toggle("active", b === button));
    document.getElementById("wasteResult").textContent = wasteInfo[button.dataset.waste];
  });
});

const questions = [
  {
    text: "Maggot yang dipakai untuk mengolah sampah adalah larva dari...",
    options: ["Lalat rumah", "Lalat tentara hitam (BSF)", "Nyamuk"],
    answer: 1,
    note: "Maggot BSF berasal dari lalat tentara hitam."
  },
  {
    text: "Apa yang dilakukan jika wadah maggot terlalu basah?",
    options: ["Menambah air", "Menambah buah berair", "Menambah bahan penyerap seperti sekam atau dedak"],
    answer: 2,
    note: "Media yang terlalu basah membuat larva sulit bergerak."
  },
  {
    text: "Mana yang tidak boleh dicampur ke pakan maggot?",
    options: ["Plastik", "Sisa sayur", "Ampas tahu"],
    answer: 0,
    note: "Plastik harus dipisahkan sejak dari dapur."
  },
  {
    text: "Apa peran mikroorganisme dalam bioponik?",
    options: ["Menggantikan air", "Mengurai bahan organik menjadi nutrisi tanaman", "Menggantikan cahaya"],
    answer: 1,
    note: "Nutrisi dari bahan organik perlu diurai agar bisa diserap tanaman."
  },
  {
    text: "Baterai bekas sebaiknya...",
    options: ["Dimasukkan ke kompos", "Dimasukkan ke biopori", "Dipisahkan sebagai limbah berbahaya"],
    answer: 2,
    note: "Baterai termasuk limbah B3."
  }
];

const quiz = document.getElementById("quiz");
const score = document.getElementById("score");

quiz.innerHTML = questions.map((q, i) => `
  <fieldset>
    <legend>${i + 1}. ${q.text}</legend>
    ${q.options.map((option, j) => `<label><input type="radio" name="q${i}" value="${j}">${option}</label>`).join("")}
    <p class="note"></p>
  </fieldset>`).join("") +
  '<button class="btn" type="submit">Cek jawaban</button><button class="btn light" type="reset">Ulangi</button>';

quiz.addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(quiz);
  if (questions.some((q, i) => !data.has("q" + i))) {
    score.textContent = "Jawab semua soal dulu.";
    return;
  }
  let correct = 0;
  quiz.querySelectorAll(".note").forEach((note, i) => {
    const right = Number(data.get("q" + i)) === questions[i].answer;
    if (right) correct++;
    note.textContent = (right ? "Benar. " : "Belum tepat. ") + questions[i].note;
  });
  score.textContent = `Skor kamu ${correct * 100 / questions.length}.`;
});

quiz.addEventListener("reset", () => {
  quiz.querySelectorAll(".note").forEach(note => note.textContent = "");
  score.textContent = "";
});

document.getElementById("year").textContent = new Date().getFullYear();
