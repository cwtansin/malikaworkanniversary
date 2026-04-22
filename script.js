// Initialize Lucide Icons
lucide.createIcons();

// Scroll Reveal Logic
function reveal() {
    var reveals = document.querySelectorAll(".reveal");
    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 100;
        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}
window.addEventListener("scroll", reveal);
// Trigger once on load
setTimeout(reveal, 100);

// Confetti Generator
function createConfetti() {
    const colors = ['#f2d74e', '#95c3de', '#ff9a91', '#a2d39b', '#f4a6d7'];
    const confettiCount = 100;

    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        
        // Randomize properties
        const color = colors[Math.floor(Math.random() * colors.length)];
        const left = Math.random() * 100 + 'vw';
        const animationDuration = Math.random() * 3 + 2 + 's';
        const delay = Math.random() * 2 + 's';
        
        confetti.style.backgroundColor = color;
        confetti.style.left = left;
        confetti.style.animation = `fall ${animationDuration} ${delay} ease-in forwards`;
        
        // Add some shapes (circles or squares)
        if (Math.random() > 0.5) confetti.style.borderRadius = '50%';

        document.body.appendChild(confetti);

        // Cleanup after animation
        setTimeout(() => {
            confetti.remove();
        }, (parseFloat(animationDuration) + parseFloat(delay)) * 1000);
    }
}

// Easter Egg Logic for Tanveer's Bubble
function triggerTanveerEasterEgg(event, element) {
    // Give the card a quick, playful "vroom" shake
    element.style.transform = 'scale(1.05) rotate(-3deg)';
    setTimeout(() => { element.style.transform = ''; }, 200);

    // Double confetti for the Grand Prix podium vibe
    createConfetti();
    setTimeout(createConfetti, 300);

    // Launch localized fireworks radiating from the mouse click
    createFireworks(event.clientX, event.clientY);
}

// Fireworks Generator
function createFireworks(x, y) {
    const colors = ['#f87171', '#fbbf24', '#34d399', '#60a5fa', '#a78bfa']; // Bright, cheerful colors
    const numParticles = 40;

    for (let i = 0; i < numParticles; i++) {
        const particle = document.createElement('div');
        particle.classList.add('firework-particle');
        
        // Set start position right at the cursor
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        // Calculate random explosion spread
        const angle = Math.random() * Math.PI * 2;
        const velocity = 40 + Math.random() * 120; // How far the sparks fly
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;

        // Pass custom properties to our CSS animation
        particle.style.setProperty('--tx', `${tx}px`);
        particle.style.setProperty('--ty', `${ty}px`);

        document.body.appendChild(particle);

        // Clean up the DOM after the bang
        setTimeout(() => particle.remove(), 800);
    }
}

// Trigger confetti on load and bind to the hero text
window.onload = () => {
    createConfetti();
    // Let them click the hero to trigger more confetti!
    const heroName = document.getElementById('hero-name');
    if (heroName) {
        heroName.addEventListener('click', createConfetti);
    }
};