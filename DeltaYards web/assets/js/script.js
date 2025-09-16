  // Mobile menu toggle
        const btn = document.getElementById('mobileBtn');
        const menu = document.getElementById('mobileMenu');
        btn.addEventListener('click', () => menu.classList.toggle('hidden'));

        // Header background on scroll
        const header = document.getElementById('siteHeader');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('bg-gray-800/95', 'backdrop-blur-sm');
            } else {
                header.classList.remove('bg-gray-800/95', 'backdrop-blur-sm');
            }
        });

        const slides = document.querySelectorAll('#slider > div');
        const dots = document.querySelectorAll('[data-slide]');
        let index = 0;

        function showSlide(i) {
            slides.forEach((s, n) => s.style.opacity = n === i ? '1' : '0');
            dots.forEach((d, n) => {
                d.classList.toggle('bg-white', n === i);
                d.classList.toggle('bg-white/50', n !== i);
            });
            index = i;
        }

        // Ensure carousel starts at first slide
        document.addEventListener('DOMContentLoaded', () => showSlide(0));

        document.getElementById('prev').onclick = () =>
            showSlide((index - 1 + slides.length) % slides.length);
        document.getElementById('next').onclick = () =>
            showSlide((index + 1) % slides.length);
        dots.forEach((d, n) => d.onclick = () => showSlide(n));

        // Auto-play
        setInterval(() => showSlide((index + 1) % slides.length), 6000);