function playSound(id) {
    const sound = document.querySelector(`#${id}`);
    if (!sound) return;
    sound.currentTime = 0;
    sound.play().catch(() => {});
}
function playCorrectSound() {
    playSound("correctSound");
}
function playWrongSound() {
    playSound("wrongSound");
}
function playWinSound() {
    playSound("winSound");
}
function playLoseSound() {
    playSound("loseSound");
}