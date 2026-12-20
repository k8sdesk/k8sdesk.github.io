// Shows the newest release's version next to the download button. The download links already point at
// "latest", so if GitHub can't be reached nothing breaks: the label just stays generic.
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
