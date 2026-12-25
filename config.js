// Site settings. The site has no build step, so this file is its configuration: edit a value
// here and push. Nothing in it is secret.

// The published site (k8sdesk.github.io) uses these. Fill them in with Dodo's live-mode values.
window.K8SDESK_CONFIG = {
  // "live", or "test" to send the buy buttons and the portal link to Dodo's test mode.
  dodoMode: "live",
  // Dodo product ids (pdt_…) for that mode. A plan with no id shows its card without a buy button.
  productMonthly: "",
  productLifetime: "",
  productTeam: "",
  // Dodo business id (bus_…). With it set, the footer shows "Manage subscription", which opens
  // Dodo's customer portal. Empty: no link.
  businessId: "",
};

// The site opened on this computer (localhost) uses these instead: Dodo's test mode and its
// test-mode products, so a local preview can be clicked through without real money.
window.K8SDESK_LOCAL_CONFIG = {
  dodoMode: "test",
  productMonthly: "pdt_0NuqINHoNLQyYQ2Le3Qgb",
  productLifetime: "pdt_0NuqIZhzQwBx9QyQqHGOk",
  productTeam: "pdt_0NuqIh3EaVMwmMlu1gPCY",
  businessId: "bus_0NuqDxaodIQXUkecI41RR",
};
