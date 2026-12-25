// Also shows the newest release's version next to the download button. The download links already point at
// "latest", so if GitHub can't be reached nothing breaks: the label just stays generic.
// Settings come from config.js: the test-mode set when the page is opened on this computer, the
// published set everywhere else.
const SITE_CONFIG = (() => {
  const local = ["localhost", "127.0.0.1", "[::1]", ""].includes(location.hostname) || location.hostname.endsWith(".localhost");
  return (local ? window.K8SDESK_LOCAL_CONFIG : window.K8SDESK_CONFIG) || {};
})();

// "Manage subscription": Dodo's customer portal, where a customer signs in with the email they paid
// with to cancel, change the payment method, download invoices or find their license keys. Shown
// only when config.js has the business id.
(() => {
  const { businessId = "", dodoMode = "live" } = SITE_CONFIG;
  if (!/^bus_[A-Za-z0-9_]{1,60}$/.test(businessId)) return;
  const host = dodoMode === "test" ? "test.customer.dodopayments.com" : "customer.dodopayments.com";
  for (const el of document.querySelectorAll("[data-portal]")) {
    el.href = `https://${host}/login/${businessId}`;
    el.hidden = false;
  }
})();

// Buy buttons: each opens Dodo's checkout for its product. Team is sold by the seat, so its link
// carries the seat count as the quantity and Dodo sends one license key per seat. A plan whose
// product id is missing from config.js keeps its card and shows no button.
(() => {
  const cfg = SITE_CONFIG;
  const host = cfg.dodoMode === "test" ? "test.checkout.dodopayments.com" : "checkout.dodopayments.com";
  const products = { monthly: cfg.productMonthly, lifetime: cfg.productLifetime, team: cfg.productTeam };
  const link = (plan, quantity) => `https://${host}/buy/${products[plan]}?quantity=${quantity}`;
  let any = false;
  for (const el of document.querySelectorAll("[data-buy]")) {
    const plan = el.dataset.buy;
    if (!/^pdt_[A-Za-z0-9_]{1,60}$/.test(products[plan] || "")) continue;
    el.href = link(plan, 1);
    el.hidden = false;
    any = true;
  }
  const note = document.querySelector("[data-buy-note]");
  if (note) note.hidden = !any;

  const seats = document.querySelector("[data-seats]");
  const buy = document.querySelector('[data-buy="team"]');
  if (!seats || !buy || buy.hidden) return;
  const MIN = 2, MAX = 100;
  const price = Number(seats.dataset.seatPrice);
  const input = seats.querySelector("input");
  const total = seats.querySelector("[data-seat-total]");
  const steps = [...seats.querySelectorAll("[data-seat-step]")];
  let count = 5;
  const show = (typing) => {
    const n = Math.min(MAX, Math.max(MIN, count));
    if (!typing) input.value = String((count = n));
    total.textContent = `$${(n * price).toLocaleString("en-US")}/year`;
    buy.href = link("team", n);
    for (const b of steps) b.disabled = Number(b.dataset.seatStep) < 0 ? n <= MIN : n >= MAX;
  };
  for (const b of steps) b.addEventListener("click", () => { count = Math.min(MAX, Math.max(MIN, count)) + Number(b.dataset.seatStep); show(); });
  input.addEventListener("input", () => { count = Number(input.value.replace(/\D/g, "")) || 0; show(true); });
  input.addEventListener("blur", () => show());
  seats.hidden = false;
  show();
})();

(async () => {
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());
  try {
    const res = await fetch("https://api.github.com/repos/k8sdesk/k8sdesk/releases/latest", { headers: { Accept: "application/vnd.github+json" } });
    if (!res.ok) return;
    const release = await res.json();
    const version = String(release.tag_name || "").replace(/^v/, "");
    if (!/^\d+\.\d+\.\d+/.test(version)) return;
    for (const el of document.querySelectorAll("[data-version]")) el.textContent = `Version ${version}`;
  } catch {
    // Offline or rate-limited.
  }
})();
