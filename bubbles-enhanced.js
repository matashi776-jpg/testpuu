'use strict';

// This is a resilient bubbles implementation for the homepage background/visuals.
// Creates floating bubbles continuously. Lightweight and self-contained.

(function () {
    const MAX_BUBBLES = 25;
    let active = 0;
    let intervalId = null;

    function createBubble() {
        if (active >= MAX_BUBBLES) return;
        active++;

        const size = Math.random() * 50 + 30; // 30-80px
        const left = Math.random() * (window.innerWidth - size);
        const duration = Math.random() * 6 + 4; // 4-10s

        const bubble = document.createElement('div');
        bubble.className = 'bg-bubble';
        bubble.style.cssText = `
            position: fixed;
            left:${left}px;
            bottom:-${size}px;
            width:${size}px;
            height:${size}px;
            border-radius:50%;
            background: radial-gradient(circle at 30% 30%, rgba(255,255,255,0.9), rgba(152,216,168,0.6));
            box-shadow: 0 6px 18px rgba(0,0,0,0.06);
            z-index: 10;
            pointer-events: none;
            opacity: 0.9;
            transition: transform ${duration}s linear, opacity ${duration}s linear;
        `;
        document.body.appendChild(bubble);

        requestAnimationFrame(() => {
            bubble.style.transform = `translateY(-${window.innerHeight + 200}px)`;
            bubble.style.opacity = '0';
        });

        setTimeout(() => {
            if (bubble.parentElement) bubble.remove();
            active--;
        }, duration * 1000 + 200);
    }

    function start() {
        if (intervalId) clearInterval(intervalId);
        intervalId = setInterval(createBubble, 800);
        // spawn a few immediately
        for (let i = 0; i < 6; i++) setTimeout(createBubble, i * 200);
    }

    function stop() {
        if (intervalId) clearInterval(intervalId);
        document.querySelectorAll('.bg-bubble').forEach(b => b.remove());
        intervalId = null;
        active = 0;
    }

    document.addEventListener('DOMContentLoaded', start);
    window.addEventListener('beforeunload', stop);
})();