{
  // Menü auf dem Handy
  const kopf = document.querySelector(".kopf");
  const knopf = document.querySelector(".menue-knopf");
  knopf?.addEventListener("click", () => {
    const offen = kopf.classList.toggle("offen");
    knopf.setAttribute("aria-expanded", offen);
  });

  // Galerien: Pfeile und Tastatur
  for (const g of document.querySelectorAll(".galerie")) {
    const band = g.querySelector(".galerie-band");
    // Startfolie wie im Original
    if (band.dataset.start) {
      const start = () => band.scrollTo({ left: band.clientWidth * +band.dataset.start, behavior: "instant" });
      start();
      window.addEventListener("load", start, { once: true });
    }
    const schritt = (r) => band.scrollBy({ left: r * band.clientWidth * 0.8, behavior: "smooth" });
    g.querySelector(".zurueck").addEventListener("click", () => schritt(-1));
    g.querySelector(".weiter").addEventListener("click", () => schritt(1));
    band.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") schritt(-1);
      if (e.key === "ArrowRight") schritt(1);
    });
  }

  // Bilder groß anzeigen
  const kasten = document.querySelector(".leuchtkasten");
  const gross = kasten.querySelector("img");
  const zu = () => { kasten.hidden = true; gross.removeAttribute("src"); };
  document.addEventListener("click", (e) => {
    const bild = e.target.closest("img[data-gross]");
    if (!bild || bild.closest("a")) return;
    gross.src = bild.currentSrc || bild.src;
    kasten.hidden = false;
  });
  kasten.addEventListener("click", zu);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") zu(); });
}
