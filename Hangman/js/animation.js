function animateCorrectGuess() {
    const word = document.querySelector("#word");
    if (word) {
        word.classList.add("correct-animation");
        setTimeout(() => {
            word.classList.remove("correct-animation");
        }, 300);
    }
}

function animateWrongGuess() {
    const hangman = document.querySelector("#hangman");

    if (hangman) {
        hangman.classList.add("wrong-animation");

        setTimeout(() => {
            hangman.classList.remove("wrong-animation");
        }, 300);
    }
}
function startPinata() {
    const canvas = document.querySelector("#confetti");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    let pieces = [];
    for (let i = 0; i < 120; i++) {
        pieces.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height - canvas.height,
            r: Math.random() * 7 + 3,
            dx: (Math.random() - 0.5) * 5,
            dy: Math.random() * 4 + 2,
            color: `hsl(${Math.random() * 360}, 100%, 55%)`
        });
    }
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        pieces.forEach(piece => {
            ctx.beginPath();
            ctx.arc(piece.x, piece.y, piece.r, 0, Math.PI * 2);
            ctx.fillStyle = piece.color;
            ctx.fill();
            piece.x += piece.dx;
            piece.y += piece.dy;
        });
        pieces = pieces.filter(piece => piece.y < canvas.height + 20);
        if (pieces.length > 0) {
            requestAnimationFrame(animate);
        }
    }
    animate();
}