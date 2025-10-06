document.addEventListener('DOMContentLoaded', () => {
    // Navegación por tarjetas de inicio
    const cards = document.querySelectorAll('.card[data-target]');
    const intro = document.getElementById('intro');
    const sections = Array.from(document.querySelectorAll('.exercise-section'));
    const sideLinks = document.querySelectorAll('.side-link');

    function showSection(id) {
        sections.forEach(sec => sec.style.display = 'none');
        intro.style.display = 'none';
        const target = document.getElementById(id);
        if (target) target.style.display = 'block';
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    cards.forEach(btn => btn.addEventListener('click', () => showSection(btn.dataset.target)));
    sideLinks.forEach(link => link.addEventListener('click', () => {
        sideLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        showSection(link.dataset.target);
    }));

    // Permitir regresar al inicio con Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            sections.forEach(sec => sec.style.display = 'none');
            intro.style.display = 'block';
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
});


