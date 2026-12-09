
const printButton = document.querySelector("#print");
const entries = [...document.querySelectorAll(".toc a")];
const chapters = entries.map((link) => document.querySelector(link.hash));

printButton.hidden = false;
printButton.addEventListener("click", () => window.print());

let closedForPrint = [];
window.addEventListener("beforeprint", () => {
  closedForPrint = [...document.querySelectorAll("details:not([open])")];
  closedForPrint.forEach((item) => { item.open = true; });
});
window.addEventListener("afterprint", () => {
  closedForPrint.forEach((item) => { item.open = false; });
  closedForPrint = [];
});

let scheduled = false;
function highlightChapter() {
  scheduled = false;
  const active = chapters.findLastIndex((chapter) => chapter.getBoundingClientRect().top <= 120);
  entries.forEach((entry, index) => {
    if (index === active) entry.setAttribute("aria-current", "location");
    else entry.removeAttribute("aria-current");
  });
}
function scheduleHighlight() {
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(highlightChapter);
}
window.addEventListener("scroll", scheduleHighlight, { passive: true });
window.addEventListener("resize", scheduleHighlight);
highlightChapter();
