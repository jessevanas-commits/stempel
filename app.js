async function loadConfig() {
  try {
    const response = await fetch("config.json", { cache: "no-store" });
    if (!response.ok) return {};
    return await response.json();
  } catch {
    return {};
  }
}

function wireDemo(config) {
  const link = document.querySelector("#demo");
  const note = document.querySelector("#demo-note");
  const url = String(config.appUrl || "").trim();
  if (!link || !note) return;
  if (!url) {
    link.setAttribute("aria-disabled", "true");
    link.addEventListener("click", (event) => event.preventDefault());
    return;
  }
  link.href = url;
  link.textContent = "Bekijk de demo";
  link.removeAttribute("aria-disabled");
  note.textContent = "De demo opent de echte app. Geen installatie.";
}

function wireForm(config) {
  const form = document.querySelector("#contact");
  const note = document.querySelector("#form-note");
  if (!form || !note) return;
  const email = String(config.contactEmail || "").trim();
  const formspree = String(config.formspreeId || "").trim();
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const lines = [
      `Zaak: ${data.get("zaak") || ""}`,
      `Naam: ${data.get("naam") || ""}`,
      `E-mail: ${data.get("email") || ""}`,
      `Gsm: ${data.get("gsm") || ""}`,
      `Gemeente: ${data.get("gemeente") || ""}`,
      `Interesse: ${data.get("plan") || ""}`,
      "",
      String(data.get("bericht") || ""),
    ];
    if (formspree) {
      note.textContent = "Versturen…";
      fetch(`https://formspree.io/f/${formspree}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      })
        .then((response) => {
          if (!response.ok) throw new Error("form");
          form.reset();
          note.textContent = "Verstuurd. We antwoorden meestal binnen twee werkdagen.";
        })
        .catch(() => {
          note.textContent = "Versturen lukte niet. Mail ons rechtstreeks.";
        });
      return;
    }
    if (!email) {
      note.textContent = "Het contactadres staat nog niet in config.json. Vul contactEmail in.";
      return;
    }
    const href = `mailto:${email}?subject=${encodeURIComponent("Stempel voor mijn zaak")}&body=${encodeURIComponent(lines.join("\n"))}`;
    window.location.href = href;
    note.textContent = "Je e-mailprogramma opent met dit bericht. Verstuur het daar.";
  });
}

loadConfig().then((config) => {
  wireDemo(config);
  wireForm(config);
});
