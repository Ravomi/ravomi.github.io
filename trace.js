const trace = document.querySelector(".trace");
const controls = trace.querySelector(".trace-controls");
const choices = [...controls.querySelectorAll("button")];
const note = trace.querySelector(".trace-note");
const notes = {
  spike: "A bump at 9 ms tripped the old detector. The revised detector waited for the signal to persist.",
  sustained: "The signal held from 31 ms. The revised detector raised an alarm at 55 ms, 24 ms after onset.",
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
