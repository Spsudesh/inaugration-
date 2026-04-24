document.addEventListener('DOMContentLoaded', () => {
    const inaugurateBtn = document.getElementById('inaugurateBtn');
    const curtainContainer = document.getElementById('curtainContainer');
    const body = document.body;
    let confettiInterval;

    // Use the background canvas for sprinkles/rain
    const backgroundCanvas = document.getElementById('backgroundCanvas');
    const myConfetti = confetti.create(backgroundCanvas, {
        resize: true,
        useWorker: true
    });


    const fireConfetti = () => {
        // Left side blast
        confetti({
            particleCount: 150,
            angle: 60,
            spread: 70,
            origin: { x: 0, y: 0.9 },
            colors: ['#c5a059', '#ffffff', '#8b0000']
        });

        // Right side blast
        confetti({
            particleCount: 150,
            angle: 120,
            spread: 70,
            origin: { x: 1, y: 0.9 },
            colors: ['#c5a059', '#ffffff', '#8b0000']
        });
    };

    const fireSparkles = () => {
        const defaults = { 
            startVelocity: 5, // Lower start velocity to focus on gravity fall
            spread: 360, 
            ticks: 1000, // Very long life
            zIndex: 0,
            decay: 0.95, // Slower slowdown
            gravity: 0.8 // Heavier gravity for faster descent
        };

        const randomInRange = (min, max) => Math.random() * (max - min) + min;

        // Infinite loop for continuous sparkles
        setInterval(function() {
            // Increased particle count and frequency for better visibility
            const particleCount = 2; // Few but very frequent for a "raining" feel
            
            // Sparkles raining from top
            myConfetti({
                ...defaults,
                particleCount,
                origin: { x: randomInRange(0, 1), y: -0.1 },
                colors: ['#c5a059', '#ffffff', '#ffd700'],
                scalar: randomInRange(0.7, 1.2), // Bigger particles
                drift: randomInRange(-0.4, 0.4),
                gravity: randomInRange(0.3, 0.5)
            });
        }, 50); // Faster frequency
    };

    const startInauguration = () => {
        console.log("Inauguration Started!");
        
        // 1. Open Curtains
        curtainContainer.classList.add('curtain-open');
        body.classList.add('show-content');

        // 2. Initial Effects
        setTimeout(() => {
            // fireConfetti(); // Commented as requested
            fireSparkles(); // Now infinite and more visible
            
            // 3. Commented the 5-second cycle for big blasts
            // confettiInterval = setInterval(fireConfetti, 5000);
            
            // Allow scrolling after reveal
            body.style.overflow = 'auto';
        }, 1000);

        // Remove the curtain from DOM after animation completes
        setTimeout(() => {
            curtainContainer.style.display = 'none';
        }, 3000);
    };

    inaugurateBtn.addEventListener('click', startInauguration);

    // Optional: Auto-trigger if needed for testing, but button click is more ceremonial
});
