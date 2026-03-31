'use strict';

// ==================== PRICE CALCULATOR ====================
function updatePrice() {
    const serviceSelect = document.getElementById('service-type');
    const hoursInput = document.getElementById('hours-count');
    const totalPriceElement = document.getElementById('total-price');
    const discountInfoElement = document.getElementById('discount-info');

    if (!serviceSelect || !hoursInput || !totalPriceElement || !discountInfoElement) return;

    const basePrice = parseInt(serviceSelect.value, 10) || 85;
    let hours = parseInt(hoursInput.value, 10) || 1;

    if (hours < 1) hours = 1;
    if (hours > 100) hours = 100;
    hoursInput.value = hours;

    let totalPrice = basePrice * hours;
    let discountText = '';

    if (hours >= 20) {
        totalPrice *= 0.75;
        discountText = '25% korting (20+ uren)!';
    } else if (hours >= 10) {
        totalPrice *= 0.8;
        discountText = '20% korting (10+ uren)!';
    } else if (hours >= 5) {
        totalPrice *= 0.9;
        discountText = '10% korting (5+ uren)!';
    }

    totalPriceElement.textContent = Math.round(totalPrice);
    discountInfoElement.textContent = discountText;
}

// WhatsApp and phone functions
function contactViaWhatsApp() {
    const serviceSelect = document.getElementById('service-type');
    const hoursInput = document.getElementById('hours-count');
    const totalPriceElement = document.getElementById('total-price');

    if (!serviceSelect || !hoursInput || !totalPriceElement) return;

    const serviceName = serviceSelect.options[serviceSelect.selectedIndex].text;
    const hours = parseInt(hoursInput.value, 10) || 1;
    const totalPrice = totalPriceElement.textContent;

    const message = `Hi! I’m interested in the ${serviceName} service. For ${hours} hour(s), the total is €${totalPrice}. Could you please confirm availability?`;
    const whatsappURL = `https://wa.me/32495821500?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank', 'noopener');

    showToast('💬 Opening WhatsApp...', 2000);
}

function contactViaPhone() {
    const phoneNumber = '+32495821500';
    window.location.href = `tel:${phoneNumber}`;
    showToast('📞 Calling...', 2000);
}

// init
document.addEventListener('DOMContentLoaded', () => {
    const serviceSelect = document.getElementById('service-type');
    const hoursInput = document.getElementById('hours-count');

    if (serviceSelect && hoursInput) {
        serviceSelect.addEventListener('change', updatePrice);
        hoursInput.addEventListener('input', updatePrice);
        updatePrice();
    }
});