// collapsible.js

document.addEventListener('DOMContentLoaded', function () {
    const faqToggles = document.querySelectorAll('.faq-toggle');

    faqToggles.forEach(toggle => {
        const faqItem = toggle.closest('.faq-item');
        const answer = faqItem.querySelector('.faq-answer');
        const chevron = toggle.querySelector('.chevron');
        
        // Inisialisasi: Semua jawaban tertutup saat dimuat
        answer.style.maxHeight = '0';
        faqItem.classList.remove('open');
        if (chevron) { // Cek apakah chevron ada
            chevron.textContent = 'expand_more';
        }

        toggle.addEventListener('click', () => {
            const isCurrentlyOpen = faqItem.classList.contains('open');

            // 1. Tutup semua item FAQ lainnya
            document.querySelectorAll('.faq-item').forEach(item => {
                const otherAnswer = item.querySelector('.faq-answer');
                const otherChevron = item.querySelector('.chevron');
                if (item !== faqItem) {
                    item.classList.remove('open');
                    otherAnswer.style.maxHeight = '0';
                    if (otherChevron) {
                        otherChevron.textContent = 'expand_more'; 
                    }
                }
            });

            // 2. Toggle item yang diklik
            if (isCurrentlyOpen) {
                // TUTUP
                faqItem.classList.remove('open');
                answer.style.maxHeight = '0';
                if (chevron) {
                    chevron.textContent = 'expand_more'; 
                }
            } else {
                // BUKA
                faqItem.classList.add('open');
                // Mengatur max-height menggunakan scrollHeight
                answer.style.maxHeight = answer.scrollHeight + 'px';
                if (chevron) {
                    chevron.textContent = 'expand_less'; 
                }
            }
        });
    });
});