'use strict';

// This file attaches fallback handlers for game buttons if inline onclick isn't used.
// It expects game functions to be defined globally (startBubblePopGame, startCatClickerGame).
document.addEventListener('DOMContentLoaded', () => {
    // Attach to present buttons
    const bubbleBtn = document.querySelector('button[onclick="startBubblePopGame()"]') || document.querySelector('#games .button');
    if (bubbleBtn) {
        bubbleBtn.addEventListener('click', (e) => {
            if (typeof startBubblePopGame === 'function') {
                startBubblePopGame();
            } else {
                console.warn('startBubblePopGame is not defined');
            }
        });
    }

    const catBtn = Array.from(document.querySelectorAll('button')).find(btn => btn.textContent.includes('Cat Clicker') || btn.getAttribute('onclick')?.includes('startCatClickerGame'));
    if (catBtn) {
        catBtn.addEventListener('click', (e) => {
            if (typeof startCatClickerGame === 'function') {
                startCatClickerGame();
            } else {
                console.warn('startCatClickerGame is not defined');
            }
        });
    }
});