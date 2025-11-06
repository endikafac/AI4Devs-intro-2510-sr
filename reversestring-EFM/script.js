/**
 * script.js
 * Lógica de la aplicación Reversor de Cadenas (Reactiva y Condicional).
 * - La inversión de texto es en tiempo real (evento 'input').
 * - El resultado (y el botón Copiar) solo se muestra si la cadena tiene > 3 caracteres.
 */

// 1. Obtención de elementos del DOM (Optimización)
const inputStringEl = document.getElementById('inputString');
const outputResultEl = document.getElementById('outputResult');
const outputGroupEl = document.getElementById('outputGroup'); // Nuevo: Contenedor de salida
const copyButtonEl = document.getElementById('copyButton');
const copyMessageEl = document.getElementById('copyMessage');

// Constante para el umbral de activación (Buena Práctica: Evita "números mágicos")
const MIN_LENGTH = 3; 

/**
 * Función de alto rendimiento para invertir una cadena.
 * Uso de Split-Reverse-Join, el método más rápido e idiomático en JS para strings.
 * @param {string} str - La cadena de texto a invertir.
 * @returns {string} - La cadena invertida.
 */
const reverseString = (str) => {
    // Robustez: Manejo de entrada no string o vacía
    if (typeof str !== 'string' || str.length === 0) {
        return '';
    }
    
    return str.split('').reverse().join('');
};

/**
 * Función principal para gestionar la inversión, visibilidad y estado.
 * Se ejecuta en cada pulsación de tecla ('input' event).
 */
const handleInput = () => {
    const inputValue = inputStringEl.value;
    const trimmedLength = inputValue.trim().length;

    // 1. Lógica Condicional: Mostrar/Ocultar y Calcular
    if (trimmedLength > MIN_LENGTH) {
        // Mostrar el área de salida y realizar la inversión (Requisitos: > 3 letras)
        outputGroupEl.classList.remove('hidden');
        
        const reversed = reverseString(inputValue);
        outputResultEl.textContent = reversed;

        // Habilitar el botón Copiar
        copyButtonEl.disabled = false;
        
    } else {
        // Ocultar el área de salida
        outputGroupEl.classList.add('hidden');

        // Limpiar el contenido y deshabilitar el botón
        outputResultEl.textContent = '';
        copyButtonEl.disabled = true;
        copyMessageEl.textContent = ''; // Limpiar cualquier mensaje de copia anterior
    }
};

/**
 * Manejador de evento para copiar el resultado al portapapeles.
 */
const handleCopy = async () => {
    const textToCopy = outputResultEl.textContent;

    if (textToCopy.length === 0 || copyButtonEl.disabled) return; // Doble chequeo

    try {
        // Uso de la API moderna del Portapapeles (navigator.clipboard)
        await navigator.clipboard.writeText(textToCopy);
        
        // Feedback al usuario (Usabilidad)
        copyMessageEl.textContent = '¡Copiado al portapapeles!';
        setTimeout(() => {
            copyMessageEl.textContent = ''; // Limpia el mensaje después de 2 segundos
        }, 2000);

    } catch (err) {
        console.error('Error al intentar copiar:', err);
        copyMessageEl.textContent = 'Error al copiar. Intenta manualmente.';
    }
};

/**
 * Inicialización de la aplicación: Registro de Event Listeners.
 */
const initApp = () => {
    // 1. Evento principal: Escucha cambios en el input en tiempo real.
    inputStringEl.addEventListener('input', handleInput);
    
    // 2. Evento para Copiar
    copyButtonEl.addEventListener('click', handleCopy);

    // Inicializar el estado de la aplicación
    handleInput(); // Ejecutar una vez para establecer el estado inicial (oculto)
};

// Iniciar la aplicación al cargar el script
initApp();