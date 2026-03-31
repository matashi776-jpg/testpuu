'use strict';

// Simple bubble pop game and cat clicker game implementations.
// Provides startBubblePopGame() and startCatClickerGame() used by UI.

let gameModal = null;

// Bubble Pop Game
let bubbleInterval = null;
let bubbleTimerInterval = null;
let bubbleScore = 0;
let bubbleTimeLeft = 30;

function startBubblePopGame() {
    if (document.getElementById('bubble-game-modal')) return;

    bubbleScore = 0;
    bubbleTimeLeft = 30;

    gameModal = document.createElement('div');
    gameModal.id = 'bubble-game-modal';
    gameModal.className = 'glass';
    gameModal.style.position = 'fixed';
    gameModal.style.top = '50%';
    gameModal.style.left = '50%';
    gameModal.style.transform = 'translate(-50%, -50%)';
    gameModal.style.zIndex = '3000';
    gameModal.style.maxWidth = '700px';
    gameModal.style.width = '90%';
    gameModal.innerHTML = `
        <h2>🫧 Bubble Pop Game</h2>
        <p>Pop as many bubbles as you can in <strong id="bubble-time">${bubbleTimeLeft}</strong>s</p>
        <div style="font-size:1.25rem; margin:0.5rem 0;">Score: <strong id="bubble-score">0</strong></div>
        <div id="bubble-play-area" style="position:relative; height:300px;"></div>
        <div style="margin-top:1rem; display:flex; gap:0.5rem; justify-content:center;">
            <button class="button" id="end-bubble-game">End Game</button>
            <button class="button" id="close-bubble-game">Close</button>
        </div>
    `;
    document.body.appendChild(gameModal);
    document.body.style.overflow = 'hidden';

    document.getElementById('end-bubble-game').addEventListener('click', endBubblePopGame);
    document.getElementById('close-bubble-game').addEventListener('click', closeBubbleModal);

    // Start spawning bubbles
    bubbleInterval = setInterval(spawnGameBubble, 700);
    bubbleTimerInterval = setInterval(() => {
        bubbleTimeLeft--;
        const tEl = document.getElementById('bubble-time');
        if (tEl) tEl.textContent = bubbleTimeLeft;
        if (bubbleTimeLeft <= 0) {
            endBubblePopGame();
        }
    }, 1000);
}

function spawnGameBubble() {
    const area = document.getElementById('bubble-play-area');
    if (!area) return;

    const size = Math.random() * 40 + 40;
    const left = Math.random() * (area.clientWidth - size);
    const bubble = document.createElement('div');
    bubble.className = 'game-bubble';
    bubble.style.cssText = `
        position:absolute;
        bottom:-${size}px;
        left:${left}px;
        width:${size}px;
        height:${size}px;
        border-radius:50%;
        background: radial-gradient(circle at 30% 30%, rgba(255,255,255,0.95), rgba(168, 230, 207, 0.6));
        border: 2px solid rgba(255,255,255,0.9);
        box-shadow: 0 4px 10px rgba(0,0,0,0.08);
        cursor:pointer;
        transition: transform 0.2s ease;
    `;
    area.appendChild(bubble);

    // animate upward
    requestAnimationFrame(() => {
        bubble.style.transform = `translateY(-360px)`;
        bubble.style.transition = `transform ${2 + Math.random() * 3}s linear`;
    });

    bubble.addEventListener('click', (e) => {
        bubbleScore++;
        const scoreEl = document.getElementById('bubble-score');
        if (scoreEl) scoreEl.textContent = bubbleScore;
        popEffect(bubble);
    });

    // remove after animation
    setTimeout(() => {
        if (bubble.parentElement) bubble.remove();
    }, 6000);
}

function popEffect(el) {
    el.style.transform += ' scale(0.4)';
    el.style.opacity = '0';
    el.style.pointerEvents = 'none';
    setTimeout(() => {
        if (el.parentElement) el.remove();
    }, 300);
}

function endBubblePopGame() {
    clearInterval(bubbleInterval);
    clearInterval(bubbleTimerInterval);
    bubbleInterval = null;
    bubbleTimerInterval = null;

    const final = document.createElement('div');
    final.className = 'glass';
    final.style.position = 'fixed';
    final.style.top = '50%';
    final.style.left = '50%';
    final.style.transform = 'translate(-50%, -50%)';
    final.style.zIndex = '3100';
    final.style.maxWidth = '400px';
    final.innerHTML = `
        <h2>🎉 Game Over!</h2>
        <p>Your final score: <strong>${bubbleScore}</strong></p>
        <div style="text-align:center; margin-top:1rem;">
            <button class="button" id="close-final-bubble">Close</button>
        </div>
    `;
    document.body.appendChild(final);
    document.getElementById('close-final-bubble').addEventListener('click', () => {
        closeBubbleModal();
        final.remove();
    });

    // Save score locally (leaderboard)
    saveScoreLocally('Bubble Pop', bubbleScore);
}

function closeBubbleModal() {
    const modal = document.getElementById('bubble-game-modal');
    if (modal) modal.remove();
    document.body.style.overflow = 'auto';
    // cleanup any lingering bubbles in play area
    document.querySelectorAll('.game-bubble').forEach(b => b.remove());
}

// Cat Clicker Game
let catInterval = null;
let catScore = 0;
let catTimeLeft = 30;
let catTimerInterval = null;

function startCatClickerGame() {
    if (document.getElementById('cat-game-modal')) return;

    catScore = 0;
    catTimeLeft = 30;

    const modal = document.createElement('div');
    modal.id = 'cat-game-modal';
    modal.className = 'glass';
    modal.style.position = 'fixed';
    modal.style.top = '50%';
    modal.style.left = '50%';
    modal.style.transform = 'translate(-50%, -50%)';
    modal.style.zIndex = '3000';
    modal.style.maxWidth = '700px';
    modal.style.width = '90%';
    modal.innerHTML = `
        <h2>🐱 Cat Clicker</h2>
        <p>Click cats as they appear. Time left: <strong id="cat-time">${catTimeLeft}</strong>s</p>
        <div style="font-size:1.25rem; margin:0.5rem 0;">Score: <strong id="cat-score">0</strong></div>
        <div id="cat-play-area" style="position:relative; height:300px;"></div>
        <div style="margin-top:1rem; display:flex; gap:0.5rem; justify-content:center;">
            <button class="button" id="end-cat-game">End Game</button>
            <button class="button" id="close-cat-game">Close</button>
        </div>
    `;
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';

    document.getElementById('end-cat-game').addEventListener('click', endCatClickerGame);
    document.getElementById('close-cat-game').addEventListener('click', closeCatModal);

    catInterval = setInterval(spawnGameCat, 700);
    catTimerInterval = setInterval(() => {
        catTimeLeft--;
        const tEl = document.getElementById('cat-time');
        if (tEl) tEl.textContent = catTimeLeft;
        if (catTimeLeft <= 0) {
            endCatClickerGame();
        }
    }, 1000);
}

function spawnGameCat() {
    const area = document.getElementById('cat-play-area');
    if (!area) return;

    const size = Math.random() * 40 + 60;
    const startLeft = Math.random() > 0.5 ? -200 : area.clientWidth + 150;
    const topPos = Math.random() * (area.clientHeight - size);
    const direction = startLeft < 0 ? 1 : -1;

    const cat = document.createElement('div');
    cat.className = 'game-cat';
    cat.style.cssText = `
        position:absolute;
        left:${startLeft}px;
        top:${topPos}px;
        width:${size}px;
        height:${size}px;
        background: url('https://cdn.pixabay.com/photo/2017/08/30/02/24/cat-2717008_640.png') no-repeat center/contain;
        cursor:pointer;
        transition: transform 5s linear;
        z-index: 1000;
    `;
    area.appendChild(cat);

    // move across area
    requestAnimationFrame(() => {
        cat.style.transform = `translateX(${direction * (area.clientWidth + 400)}px)`;
    });

    cat.addEventListener('click', (e) => {
        catScore++;
        const scoreEl = document.getElementById('cat-score');
        if (scoreEl) scoreEl.textContent = catScore;
        // small pop effect
        cat.style.transform += ' scale(0.7)';
        cat.style.opacity = '0';
        cat.style.pointerEvents = 'none';
    });

    setTimeout(() => {
        if (cat.parentElement) cat.remove();
    }, 5200);
}

function endCatClickerGame() {
    clearInterval(catInterval);
    clearInterval(catTimerInterval);
    catInterval = null;
    clearInterval(catTimerInterval);

    const result = document.createElement('div');
    result.className = 'glass';
    result.style.position = 'fixed';
    result.style.top = '50%';
    result.style.left = '50%';
    result.style.transform = 'translate(-50%, -50%)';
    result.style.zIndex = '3100';
    result.style.maxWidth = '400px';
    result.innerHTML = `
        <h2>🎉 Game Over!</h2>
        <p>Your Cat Clicker score: <strong>${catScore}</strong></p>
        <div style="text-align:center; margin-top:1rem;">
            <button class="button" id="close-cat-result">Close</button>
        </div>
    `;
    document.body.appendChild(result);
    document.getElementById('close-cat-result').addEventListener('click', () => {
        closeCatModal();
        result.remove();
    });

    // Save to local leaderboard
    saveScoreLocally('Cat Clicker', catScore);
}

function closeCatModal() {
    const modal = document.getElementById('cat-game-modal');
    if (modal) modal.remove();
    document.body.style.overflow = 'auto';
    document.querySelectorAll('.game-cat').forEach(c => c.remove());
}

function saveScoreLocally(gameName, score) {
    try {
        const entry = { name: gameName, score: score, date: new Date().toISOString() };
        const existing = JSON.parse(localStorage.getItem('gameScores') || '[]');
        existing.push(entry);
        // Sort descending
        existing.sort((a, b) => b.score - a.score);
        localStorage.setItem('gameScores', JSON.stringify(existing.slice(0, 100))); // keep last 100
    } catch (e) {
        console.warn('saveScoreLocally error', e);
    }
}