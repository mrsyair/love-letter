const openLetter = document.getElementById("openLetter");
const letter = document.getElementById("letter");
openLetter.addEventListener("click", () => {
  letter.classList.remove("hidden");
  letter.scrollIntoView({ behavior: "smooth", block: "center" });
  openLetter.textContent = "♡ My letter is open";
});

const response = document.getElementById("response");
document.getElementById("yesBtn").addEventListener("click", () => {
  response.textContent = "That makes me really happy. Thank you for giving us a chance. ♡";
  response.classList.remove("hidden");
});
document.getElementById("laterBtn").addEventListener("click", () => {
  response.textContent = "Of course. Take all the time you need. I'll respect your feelings. ♡";
  response.classList.remove("hidden");
});
