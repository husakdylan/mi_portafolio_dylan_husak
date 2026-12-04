/* Tema claro/oscuro: respeta el sistema la primera vez y recuerda tu elección */
(function () {
    var root = document.documentElement;
    var saved = null;

    try {
        saved = localStorage.getItem("theme");
    } catch (e) {}

    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    root.setAttribute("data-theme", saved || (prefersDark ? "dark" : "light"));

    document.addEventListener("DOMContentLoaded", function () {
        var btn = document.getElementById("theme-toggle");
        if (!btn) return;

        function updateLabel() {
            var isDark = root.getAttribute("data-theme") === "dark";
            btn.setAttribute("aria-label", isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
        }

        updateLabel();

        btn.addEventListener("click", function () {
            var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
            root.setAttribute("data-theme", next);
            try {
                localStorage.setItem("theme", next);
            } catch (e) {}
            updateLabel();
        });
    });
})();
