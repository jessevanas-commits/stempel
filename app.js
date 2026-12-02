async function loadConfig() {
  try {
    const response = await fetch("config.json", { cache: "no-store" });
    if (!response.ok) return {};
    return await response.json();
  } catch {
    return {};
  }
}

function wireLink(selector, url) {
  const link = document.querySelector(selector);
  if (!link) return;
  const target = String(url || "").trim();
  if (!target) return;
  link.href = target;
  link.removeAttribute("aria-disabled");
}

function wireContact(config) {
  wireLink("#request", config.requestUrl);
  const mail = document.querySelector("#mailto");
  if (!mail) return;
  const email = String(config.contactEmail || "").trim();
  if (!email) return;
  mail.href = `mailto:${email}`;
  mail.textContent = email;
}

loadConfig().then((config) => {
  wireLink("#demo-customer", config.customerDemoUrl);
  wireLink("#demo-staff", config.staffDemoUrl);
  wireContact(config);
});
