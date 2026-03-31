'use strict';

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contact-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = (document.getElementById('name') || {}).value || 'Anonymous';
        const email = (document.getElementById('email') || {}).value || '';
        const message = (document.getElementById('message') || {}).value || '';

        // Basic validation
        if (!email || !message) {
            showToast('Please fill in required fields', 2500);
            return;
        }

        // Simulated submission (no backend). In production, call an API endpoint here.
        setTimeout(() => {
            showToast('Thanks! Your message has been received.', 3000);
            form.reset();
        }, 700);
    });
});