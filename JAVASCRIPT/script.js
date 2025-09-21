// Obtener referencias a los elementos del DOM
const abrirModalBtn = document.getElementById('abrirModalBtn');
const cerrarModalBtn = document.getElementById('cerrarModalBtn');
const aceptarTerminosBtn = document.getElementById('aceptarTerminosBtn');
const modalOverlay = document.getElementById('modalOverlay');
const acceptTermsCheckbox = document.getElementById('acceptTerms');

/* 
   Estas líneas obtienen referencias a los elementos HTML usando sus IDs:
   - abrirModalBtn: Botón que abre el modal
   - cerrarModalBtn: Botón que cierra el modal  
   - aceptarTerminosBtn: Botón para aceptar los términos
   - modalOverlay: Fondo oscuro semitransparente del modal
   - acceptTermsCheckbox: Casilla de verificación para aceptar términos
*/

// Función para abrir el modal
abrirModalBtn.addEventListener('click', () => {
    modalOverlay.classList.add('visible');
    document.body.style.overflow = 'hidden'; // Evitar scroll en el fondo
});

/* 
   Agrega un event listener al botón de abrir modal:
   - Cuando se hace clic, añade la clase 'visible' al overlay para mostrarlo
   - Deshabilita el scroll del body (overflow: hidden) para que no se pueda
     hacer scroll en el contenido de fondo mientras el modal está abierto
*/

// Función para cerrar el modal
cerrarModalBtn.addEventListener('click', () => {
    modalOverlay.classList.remove('visible');
    document.body.style.overflow = ''; // Restaurar scroll
    acceptTermsCheckbox.checked = false; // Desmarcar checkbox
});

/* 
   Agrega un event listener al botón de cerrar modal:
   - Cuando se hace clic, remueve la clase 'visible' para ocultar el modal
   - Restaura el scroll del body (overflow: '')
   - Desmarca la casilla de aceptación de términos
*/

// Cerrar modal al hacer clic fuera del contenido
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) {
        modalOverlay.classList.remove('visible');
        document.body.style.overflow = '';
        acceptTermsCheckbox.checked = false;
    }
});

/* 
   Agrega un event listener al overlay del modal:
   - Cuando se hace clic, verifica si el objetivo del evento (e.target) 
     es exactamente el overlay (no uno de sus hijos)
   - Si es así, cierra el modal, restaura el scroll y desmarca el checkbox
   - Esto permite cerrar el modal haciendo clic en el fondo oscuro alrededor
     del contenido del modal
*/

// Función para aceptar los términos
aceptarTerminosBtn.addEventListener('click', () => {
    if (acceptTermsCheckbox.checked) {
        alert('¡Términos aceptados correctamente! Ahora puedes acceder a nuestro soporte técnico.');
        modalOverlay.classList.remove('visible');
        document.body.style.overflow = '';
        acceptTermsCheckbox.checked = false;
        
        // Cambiar el texto del botón principal
        abrirModalBtn.innerHTML = '<i class="fas fa-check-circle"></i> Términos Aceptados';
        abrirModalBtn.style.backgroundColor = '#2ecc71';
    } else {
        alert('Por favor, lee y acepta los términos y condiciones para continuar.');
    }
});

/* 
   Agrega un event listener al botón de aceptar términos:
   - Primero verifica si la casilla de términos está marcada (checked)
   - Si está marcada:
        * Muestra un mensaje de éxito con alert()
        * Cierra el modal
        * Restaura el scroll
        * Desmarca el checkbox
        * Cambia el texto y color del botón principal para indicar que los términos fueron aceptados
   - Si no está marcada, muestra un mensaje pidiendo que se acepten los términos
*/

// Cerrar con la tecla Escape
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalOverlay.classList.contains('visible')) {
        modalOverlay.classList.remove('visible');
        document.body.style.overflow = '';
        acceptTermsCheckbox.checked = false;
    }
});

/* 
   Agrega un event listener al documento para detectar teclas presionadas:
   - Cuando se presiona una tecla, verifica si es la tecla Escape (e.key === 'Escape')
   - Y si el modal está visible (contiene la clase 'visible')
   - Si ambas condiciones se cumplen, cierra el modal, restaura el scroll y desmarca el checkbox
   - Esto permite una experiencia de usuario mejorada cerrando el modal con la tecla Escape
*/