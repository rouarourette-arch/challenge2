const game = createHangman();

document.addEventListener("DOMContentLoaded", () => {
    showHome();

    const continueBtn = document.querySelector("#continueBtn");

    if (continueBtn) {
        continueBtn.disabled = true;
    }
});
const themeBtn = document.querySelector("#themeBtn");
themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");
    themeBtn.textContent = document.body.classList.contains("light")
        ? "🌙 Dark Mode"
        : "☀️ Light Mode";
});