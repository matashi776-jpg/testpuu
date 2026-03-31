'use strict';

// ==================== GLOBAL SETTINGS ====================
const CAT_NAMES = ['Fluffy', 'Whiskers', 'Mittens', 'Shadow', 'Pumpkin', 'Luna', 'Simba'];
let activeCats = [];
let catSpawnInterval = null;

function spawnCat() {
    // Limit number of cats
    if (activeCats.length >= 5) return;

    const randomName = CAT_NAMES[Math.floor(Math.random() * CAT_NAMES.length)];
    const catSize = Math.random() * 40 + 60; // 60-100px
    const startLeft = Math.random() > 0.5 ? -200 : window.innerWidth + 150;
    const direction = startLeft < 0 ? 1 : -1;
    const randomY = Math.random() * Math.max(window.innerHeight - 200, 200) + 50;

    const cat = document.createElement('div');
    cat.className = 'cat';
    cat.style.cssText = `
        position: fixed;
        top: ${randomY}px;
        left: ${startLeft}px;
        width: ${catSize}px;
        height: ${catSize}px;
        background: url('https://cdn.pixabay.com/photo/2017/08/30/02/24/cat-2717008_640.png') no-repeat center/contain;
        transform: scale(${direction}, 1);
        z-index: 999;
        pointer-events: auto;
        cursor: pointer;
        transition: transform 0.2s ease;
        will-change: transform;
    `;
    cat.dataset.name = randomName;

    cat.addEventListener('click', () => {
        showCatMessage(cat, `Meow! I’m ${randomName}!`);
    });

    document.body.appendChild(cat);
    activeCats.push(cat);

    // Animate via CSS transform
    requestAnimationFrame(() => {
        cat.style.transition = 'transform 14s linear';
        const distance = (window.innerWidth + 400) * direction;
        cat.style.transform = `translateX(${distance}px) scale(${direction},1)`;
    });

    // Remove after 15s
    setTimeout(() => {
        if (cat.parentElement) cat.remove();
        activeCats = activeCats.filter(c => c !== cat);
    }, 15000);
}

function showCatMessage(cat, message) {
    const messageBox = document.createElement('div');
    messageBox.className = 'cat-message';
    messageBox.style.cssText = `
        position: absolute;
        top: -40px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(255,255,255,0.95);
        color: #111;
        padding: 0.5rem 0.75rem;
        border-radius: 12px;
        font-size: 0.85rem;
        box-shadow: 0 4px 12px rgba(0,0,0,0.08);
        z-index: 10000;
    `;
    messageBox.textContent = message;
    cat.appendChild(messageBox);

    setTimeout(() => {
        if (messageBox.parentElement) messageBox.remove();
    }, 1600);
}

// Particles (subtle)
function createCatParticles(x, y) {
    for (let i = 0; i < 8; i++) {
        const p = document.createElement('div');
        p.style.cssText = `
            position: fixed;
            left: ${x}px;
            top: ${y}px;
            width: ${Math.random() * 8 + 6}px;
            height: ${Math.random() * 8 + 6}px;
            background: rgba(254, 211, 48, 0.9);
            border-radius: 50%;
            z-index: 10000;
            pointer-events: none;
            transform: translate(-50%, -50%);
            transition: transform 700ms ease-out, opacity 700ms ease-out;
            opacity: 1;
        `;
        document.body.appendChild(p);
        setTimeout(() => {
            p.style.transform = `translate(${(Math.random() - 0.5) * 200}px, ${(Math.random() - 0.5) * 200}px)`;
            p.style.opacity = '0';
        }, 20);
        setTimeout(() => {
            if (p.parentElement) p.remove();
        }, 800);
    }
}

function startAnimatedCats() {
    if (catSpawnInterval) clearInterval(catSpawnInterval);
    spawnCat();
    catSpawnInterval = setInterval(spawnCat, 8000 + Math.random() * 2000);
}

function stopAnimatedCats() {
    if (catSpawnInterval) clearInterval(catSpawnInterval);
    activeCats.forEach(c => c.remove());
    activeCats = [];
}

document.addEventListener('DOMContentLoaded', startAnimatedCats);