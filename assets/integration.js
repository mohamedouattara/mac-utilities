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

const replays = new WeakMap();
for (const replay of document.querySelectorAll("[data-replay]")) {
  const image = replay.querySelector("img[data-animated]");
  const button = replay.querySelector("button");
  if (!image || !button) continue;
  const still = image.getAttribute("src");
  let playing = false;

  function setPlaying(value) {
    if (playing === value) return;
    playing = value;
    image.src = playing ? image.dataset.animated : still;
    button.textContent = playing ? "Stop animation" : "Play capture";
  }

  replays.set(replay, setPlaying);
  button.addEventListener("click", () => setPlaying(!playing));
  button.hidden = false;
}

for (const stage of document.querySelectorAll("[data-product-stage]")) {
  const choices = stage.querySelector(".stage-controls");
  if (!choices) continue;
  const buttons = [...choices.querySelectorAll("button[aria-controls]")];
  const panels = [...stage.querySelectorAll(".stage-panel")];

  function select(active) {
    for (const button of buttons) button.setAttribute("aria-pressed", String(button === active));
    for (const panel of panels) {
      panel.hidden = panel.id !== active.getAttribute("aria-controls");
      if (panel.hidden) {
        panel.querySelector("video")?.pause();
        const replay = panel.querySelector("[data-replay]");
        if (replay) replays.get(replay)?.(false);
      }
    }
  }

  if (buttons.length) {
    select(buttons[0]);
    choices.hidden = false;
    for (const button of buttons) button.addEventListener("click", () => select(button));
  }
}
