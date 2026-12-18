const trace = document.querySelector(".trace");
const controls = trace.querySelector(".trace-controls");
const choices = [...controls.querySelectorAll("button")];
const note = trace.querySelector(".trace-note");
const notes = {
  mono1: "128×64 SSD1306 / SH1106 OLED renders in a 128 B stack page buffer with zero heap allocation.",
  rgb565: "284×240 ST7789 SPI TFT streams 4-line RGB565 strips from a 2,272 B stack buffer, returning to 0 B/frame when idle.",
};

for (const choice of choices) {
  choice.addEventListener("click", () => {
    const event = choice.dataset.eventChoice;
    trace.dataset.event = event;
    note.textContent = notes[event];
    for (const button of choices) {
      button.setAttribute("aria-pressed", String(button === choice));
    }
  });
}
controls.hidden = false;
