'use strict';

// Open article modal (uses DATA.articles)
function openArticleModal(articleId) {
    // Find article in DATA
    try {
        const articles = DATA.articles[cur];
        if (!articles) return;
        const article = articles.find((a) => a.id === articleId);
        if (!article) return;

        // Create modal container
        const modal = document.createElement('div');
        modal.id = 'article-modal';
        modal.className = 'glass';
        modal.style.maxWidth = '800px';
        modal.style.margin = '2rem auto';
        modal.style.position = 'fixed';
        modal.style.top = '50%';
        modal.style.left = '50%';
        modal.style.transform = 'translate(-50%, -50%)';
        modal.style.zIndex = '2000';
        modal.style.maxHeight = '90vh';
        modal.style.overflowY = 'auto';

        modal.innerHTML = `
            <h2>${escapeHtml(article.title)}</h2>
            <p style="color:#999; font-size:0.9rem;">✍️ ${escapeHtml(article.author)} | 📅 ${escapeHtml(article.date)} | ⏱️ ${escapeHtml(article.readTime)}</p>
            <div style="line-height:1.6; color:#333; margin-top:1rem;">${escapeHtml(article.content)}</div>
            <div style="text-align:right; margin-top:1.25rem;">
                <button class="button" id="close-article-modal" aria-label="Close article">Close</button>
            </div>
        `;

        document.body.appendChild(modal);
        document.body.style.overflow = 'hidden';

        document.getElementById('close-article-modal').addEventListener('click', closeArticleModal);
    } catch (e) {
        console.error('openArticleModal error', e);
    }
}

function closeArticleModal() {
    const modal = document.getElementById('article-modal');
    if (modal) modal.remove();
    document.body.style.overflow = 'auto';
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

// If renderArticles exists (e.g., in script.js), it will render; ensure articles are displayed at load.
document.addEventListener('DOMContentLoaded', () => {
    // If script.js provided renderArticles, call it; otherwise render here
    if (typeof renderArticles === 'function') {
        try { renderArticles(); } catch (e) { console.warn('renderArticles error', e); }
        return;
    }

    // Fallback render if not present
    const articlesSection = document.getElementById('articles-list');
    if (!articlesSection) return;
    const articles = (DATA && DATA.articles && DATA.articles[cur]) || [];
    articlesSection.innerHTML = articles.map(article => `
        <div class="glass" style="margin-bottom:1rem;">
            <h3>${escapeHtml(article.title)}</h3>
            <div style="color:#999; font-size:0.9rem; margin-bottom:0.75rem;">✍️ ${escapeHtml(article.author)} | 📅 ${escapeHtml(article.date)} | ⏱️ ${escapeHtml(article.readTime)}</div>
            <div style="color:#666;">${escapeHtml(article.content.slice(0, 120))}...</div>
            <div style="margin-top:1rem;">
                <button class="button" onclick="openArticleModal(${article.id})">📖 Read More</button>
            </div>
        </div>
    `).join('');
});