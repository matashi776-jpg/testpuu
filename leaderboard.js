'use strict';

document.addEventListener('DOMContentLoaded', () => {
    const el = document.getElementById('leaderboard-scores');
    if (!el) return;
    renderLeaderboard(el);
});

function renderLeaderboard(container) {
    try {
        const scores = JSON.parse(localStorage.getItem('gameScores') || '[]');
        if (!scores || !scores.length) {
            container.innerHTML = `<div class="glass"><p>No scores yet — play a game to appear here!</p></div>`;
            return;
        }
        const grouped = scores.slice(0, 10);
        container.innerHTML = `
            <div class="glass">
                <h3>Top Scores</h3>
                <ol>
                    ${grouped.map(s => `<li><strong>${escapeHtml(s.name)}</strong> — ${s.score}</li>`).join('')}
                </ol>
            </div>
        `;
    } catch (e) {
        console.error('renderLeaderboard error', e);
        container.innerHTML = `<div class="glass"><p>Error loading leaderboard.</p></div>`;
    }
}

function escapeHtml(str) {
    if (typeof str !== 'string') return str;
    return str.replace(/[&<>"'`=\/]/g, function (s) {
        return ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;',
            '/': '&#x2F;',
            '`': '&#x60;',
            '=': '&#x3D;'
        })[s];
    });
}