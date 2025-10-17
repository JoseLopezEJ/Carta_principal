document.addEventListener('DOMContentLoaded', function() {
    
    // --- CONFIGURACIÓN ---
    const urlSorpresa = "https://joselopezej.github.io/Carta/";
    const fechaObjetivo = new Date("2025-10-28T00:00:00");

    // --- ELEMENTOS DEL DOM ---
    const botonTesoro = document.getElementById('boton-tesoro');
    const modalEspera = document.getElementById('modal-espera');
    const cerrarModal = document.getElementById('cerrar-modal');
    const diasEl = document.getElementById('dias');
    const horasEl = document.getElementById('horas');
    const minutosEl = document.getElementById('minutos');
    const segundosEl = document.getElementById('segundos');
    
    let temporizadorInterval;

    // --- LÓGICA PRINCIPAL ---

    // 1. Iniciar Animaciones de Fondo
    function iniciarAnimaciones() {
        // Generador de Estrellas
        const estrellasContainer = document.querySelector('.estrellas-background');
        const numeroDeEstrellas = 100;
        for (let i = 0; i < numeroDeEstrellas; i++) {
            const estrella = document.createElement('div');
            estrella.classList.add('estrella');
            const size = Math.random() * 2 + 1;
            estrella.style.width = `${size}px`;
            estrella.style.height = `${size}px`;
            estrella.style.top = `${Math.random() * 100}%`;
            estrella.style.left = `${Math.random() * 100}%`;
            estrella.style.animationDuration = `${Math.random() * 2 + 1.5}s`;
            estrella.style.animationDelay = `${Math.random() * 3}s`;
            estrellasContainer.appendChild(estrella);
        }

        // Generador de Flores
        const floralContainer = document.querySelector('.decoracion-floral-inferior');
        const numeroDeFlores = 14;
        const flores = ['🌻', '🌷'];
        for (let i = 0; i < numeroDeFlores; i++) {
            const flor = document.createElement('div');
            flor.classList.add('flor-creciente');
            flor.innerText = flores[i % flores.length];
            flor.style.fontSize = `${Math.random() * 80 + 120}px`;
            flor.style.animationDuration = `${Math.random() * 4 + 5}s`;
            flor.style.animationDelay = `${Math.random() * 6}s`;
            if (i % 2 === 0) {
                flor.style.left = `${Math.random() * 30}%`;
            } else {
                flor.style.right = `${Math.random() * 30}%`;
                flor.style.transform = `scaleX(-1) rotate(${Math.random() * 10 - 5}deg)`;
            }
            floralContainer.appendChild(flor);
        }
    }

    // 2. Lógica del Botón y el Modal
    function manejarClickBoton() {
        const ahora = new Date();
        if (ahora < fechaObjetivo) {
            modalEspera.classList.add('visible');
            actualizarTemporizador();
            temporizadorInterval = setInterval(actualizarTemporizador, 1000);
        } else {
            window.open(urlSorpresa, '_blank');
        }
    }

    // 3. Lógica de la Cuenta Regresiva
    function actualizarTemporizador() {
        const ahora = new Date();
        const diferencia = fechaObjetivo - ahora;
        if (diferencia <= 0) {
            clearInterval(temporizadorInterval);
            diasEl.innerText = "00"; horasEl.innerText = "00"; minutosEl.innerText = "00"; segundosEl.innerText = "00";
            return;
        }
        const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
        const horas = Math.floor((diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutos = Math.floor((diferencia % (1000 * 60 * 60)) / (1000 * 60));
        const segundos = Math.floor((diferencia % (1000 * 60)) / 1000);
        diasEl.innerText = String(dias).padStart(2, '0');
        horasEl.innerText = String(horas).padStart(2, '0');
        minutosEl.innerText = String(minutos).padStart(2, '0');
        segundosEl.innerText = String(segundos).padStart(2, '0');
    }

    // 4. Lógica para Cerrar el Modal
    function cerrarElModal() {
        modalEspera.classList.remove('visible');
        clearInterval(temporizadorInterval);
    }

    // --- ASIGNAR EVENTOS ---
    botonTesoro.addEventListener('click', manejarClickBoton);
    cerrarModal.addEventListener('click', cerrarElModal);
    modalEspera.addEventListener('click', (e) => {
        if (e.target === modalEspera) {
            cerrarElModal();
        }
    });

    // --- INICIO ---
    iniciarAnimaciones();
});