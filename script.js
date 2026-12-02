// 1. Cambio de idioma ES/EN.
//    El idioma activo se guarda en el atributo lang de <html>; el CSS oculta los
//    elementos del otro idioma. La elección se recuerda en localStorage.
// 2. Menú ☰ para pantallas pequeñas.

(function () {
    const SUPPORTED = ['es', 'en'];

    function getInitialLang() {
        const saved = localStorage.getItem('lang');
        if (SUPPORTED.includes(saved)) return saved;
        // Si no hay preferencia guardada, usar el idioma del navegador
        return navigator.language.startsWith('es') ? 'es' : 'en';
    }

    function setLang(lang) {
        document.documentElement.lang = lang;
        localStorage.setItem('lang', lang);
    }

    // Se ejecuta de inmediato (en el <head>), antes de que se dibuje la página
    setLang(getInitialLang());

    // Los botones todavía no existen aquí: se conectan cuando el HTML termina de cargar
    document.addEventListener('DOMContentLoaded', function () {
        // --- Idioma ---
        document.getElementById('lang-toggle').addEventListener('click', function () {
            setLang(document.documentElement.lang === 'es' ? 'en' : 'es');
        });

        // --- Menú ☰ ---
        const nav = document.getElementById('nav');
        const menuButton = document.getElementById('menu-toggle');

        function setMenuOpen(open) {
            nav.classList.toggle('nav--open', open);
            menuButton.setAttribute('aria-expanded', open);
        }

        menuButton.addEventListener('click', function () {
            setMenuOpen(!nav.classList.contains('nav--open'));
        });

        // Cerrar el menú al elegir una sección
        document.querySelectorAll('#nav-links a').forEach(function (link) {
            link.addEventListener('click', function () {
                setMenuOpen(false);
            });
        });
    });
})();
