/* =====================================================
   BIENVENIDA: el raviol que se abre
   Aparece una sola vez por visita (si recargás, no se
   repite). Se saltea tocando la pantalla o con Escape.
   No aparece si el celular tiene reducidas las animaciones.
   Para verla de nuevo al probar: link + #intro
===================================================== */
(function () {
  var html = document.documentElement;
  var reducir = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var vista = false;
  try { vista = sessionStorage.getItem("marietta-intro") === "1"; } catch (e) {}
  // Para probarla: agregá #intro al final del link y se muestra siempre
  var forzar = location.hash === "#intro";
  if (!forzar && (reducir || vista)) return;

  html.classList.add("intro");
  var terminado = false, inicio = false;

  function terminar() {
    if (terminado) return;
    terminado = true;
    html.classList.remove("intro", "intro-go");
    try { sessionStorage.setItem("marietta-intro", "1"); } catch (e) {}
    var sp = document.getElementById("splash");
    if (sp) sp.remove();
  }

  function empezar() {
    if (inicio) return;
    inicio = true;
    html.classList.add("intro-go");
    setTimeout(terminar, 2600);
  }

  // Espera a que cargue la foto del raviol (como mucho 1,2 segundos)
  var img = new Image();
  img.onload = empezar;
  img.onerror = terminar;
  img.src = "img/raviol.jpg";
  setTimeout(empezar, 1200);
  setTimeout(terminar, 5000);

  document.addEventListener("DOMContentLoaded", function () {
    var sp = document.getElementById("splash");
    if (sp) sp.addEventListener("click", terminar);
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") terminar(); });
})();