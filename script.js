// 1. Cambio de idioma ES/EN.
//    El idioma activo se guarda en el atributo lang de <html>; el CSS oculta los
//    elementos del otro idioma. La elección se recuerda en localStorage.
// 2. Modo claro/oscuro: igual que el idioma, con el atributo data-theme de <html>.
// 3. Menú ☰ para pantallas pequeñas.
// 4. Botón "volver arriba".
// 5. Fórmulas con KaTeX.

(function () {
    const root = document.documentElement; // la etiqueta <html>

    // ---------- Idioma ----------
    const LANGS = ['es', 'en'];

    function getInitialLang() {
        const saved = localStorage.getItem('lang');
        if (LANGS.includes(saved)) return saved;
        // Si no hay preferencia guardada, usar el idioma del navegador
        return navigator.language.startsWith('es') ? 'es' : 'en';
    }

    function setLang(lang) {
        root.lang = lang;
        localStorage.setItem('lang', lang);
    }

    // ---------- Tema ----------
    function getInitialTheme() {
        const saved = localStorage.getItem('theme');
        if (saved === 'light' || saved === 'dark') return saved;
        // Si no hay preferencia guardada, usar la del sistema operativo
        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    function setTheme(theme, save) {
        root.dataset.theme = theme;
        if (save) localStorage.setItem('theme', theme);
    }

    // Se ejecuta de inmediato (en el <head>), antes de que se dibuje la página.
    // El tema solo se guarda cuando el visitante pulsa el botón; mientras tanto
    // sigue al sistema operativo.
    setLang(getInitialLang());
    setTheme(getInitialTheme(), false);

    // Los botones todavía no existen aquí: se conectan cuando el HTML termina de cargar
    document.addEventListener('DOMContentLoaded', function () {
        // --- Idioma ---
        document.getElementById('lang-toggle').addEventListener('click', function () {
            setLang(root.lang === 'es' ? 'en' : 'es');
        });

        // --- Tema ---
        document.getElementById('theme-toggle').addEventListener('click', function () {
            setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true);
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

        // --- Volver arriba: visible después de bajar 400px ---
        const backToTop = document.getElementById('back-to-top');

        function updateBackToTop() {
            backToTop.classList.toggle('is-visible', window.scrollY > 400);
        }

        window.addEventListener('scroll', updateBackToTop, { passive: true });
        updateBackToTop();

        // --- Fórmulas ---
        // KaTeX se carga con "defer", así que ya está disponible en este momento.
        // Si no cargó (por ejemplo, sin internet), la página funciona igual.
        if (window.renderMathInElement) {
            renderMathInElement(document.body, {
                delimiters: [
                    { left: '$$', right: '$$', display: true },   // fórmula en su propia línea
                    { left: '\\(', right: '\\)', display: false },
                    { left: '$', right: '$', display: false }     // fórmula dentro del texto
                ],
                throwOnError: false
            });
        }
    });
})();
