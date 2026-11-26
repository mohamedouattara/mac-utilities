const scenarios = {
  battery: ["Mac unplugged", "Battery mode starts · SysMon tracks this session", "On battery", "The battery event appears in the notch"],
  report: ["Connected to power", "SysMon closes the battery session", "Battery session ready", "Open SysMon for the full session report"],
  usb: ["USB power draw detected", "SysMon recognizes an attached device", "Device drawing power", "See the event without leaving your current app"]
};
for (const demo of document.querySelectorAll("[data-integration]")) {
  const values = [...demo.querySelectorAll("[data-copy]")];
  const tabs = [...demo.querySelectorAll("[data-scenario]")];
  for (const button of tabs) {
    button.addEventListener("click", () => {
      const scenario = scenarios[button.dataset.scenario];
      if (!scenario) return;
      tabs.forEach(tab => tab.setAttribute("aria-pressed", String(tab === button)));
      values.forEach((value, index) => { value.textContent = scenario[index]; });
    });
  }
}
