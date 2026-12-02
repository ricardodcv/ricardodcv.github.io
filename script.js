// Cambio de idioma ES/EN.
// El idioma activo se guarda en el atributo lang de <html>; el CSS oculta los
// elementos del otro idioma. La elección se recuerda en localStorage.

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

    // El botón todavía no existe aquí: se conecta cuando el HTML termina de cargar
    document.addEventListener('DOMContentLoaded', function () {
        document.getElementById('lang-toggle').addEventListener('click', function () {
            setLang(document.documentElement.lang === 'es' ? 'en' : 'es');
        });
    });
})();
