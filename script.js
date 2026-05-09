document.getElementById('revealBtn').addEventListener('click', function() {
    const message = document.getElementById('secretMessage');
    const btn = this;

    // 1. Confetti Explosion
    confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#ff4d6d', '#d63384', '#ff85a1', '#f8bbd0']
    });

    // 2. Extra random bursts (celebration effect)
    var duration = 3 * 1000;
    var end = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 3,
            angle: 60,
            spread: 55,
            origin: { x: 0 },
            colors: ['#ff4d6d', '#d63384']
        });
        confetti({
            particleCount: 3,
            angle: 120,
            spread: 55,
            origin: { x: 1 },
            colors: ['#ff4d6d', '#d63384']
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    }());

    // 3. Show message and update UI
    message.classList.remove('hidden');
    btn.textContent = "I Love You Mushu Mama! ❤️";
    btn.style.pointerEvents = "none"; // Button click disable after reveal
    
    document.body.style.backgroundColor = "#ffe3ed";
});