// Troque os endereços aqui. Link vazio ("") aparece na página como "em breve".
const LINKS = {
  wishlist: "https://www.amazon.com.br/hz/wishlist/ls/3CN77C4BIO5HT",
  skoob: "https://skoob.com.br/profile/10155787-folkloresz",
  tiktok: "https://www.tiktok.com/@itsemsreading",
  design: "https://www.instagram.com/itsemsdesign/",
  fotografia: "https://www.instagram.com/itsemsfotografia/",
  reading: "https://www.instagram.com/itsemsreading/",
  email: "mailto:contatoemillyss@gmail.com",
};

for (const a of document.querySelectorAll("[data-link]")) {
  const url = LINKS[a.dataset.link];
  if (url) {
    a.href = url;
  } else {
    a.classList.add("breve");
    a.setAttribute("aria-disabled", "true");
  }
}
