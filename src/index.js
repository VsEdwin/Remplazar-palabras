import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import '../dist/public/css/main.css'
import SweetAlert2 from 'sweetalert2';

const bloqueTexto = document.getElementById('bloque-texto');
const inputPalabra = document.getElementById('in_palabra');
const inputReemplazo = document.getElementById('in_reemplazo');
const botonBuscar = document.getElementById('btn_buscar');
const botonReemplazar = document.getElementById('btn_reemplazar');
const resultado = document.getElementById('resultado');
const botonLimpiar = document.getElementById('btn_limpiar');
const contadorCoincidencias = document.getElementById('contador-coincidencias');


botonBuscar.addEventListener('click', () => {
    const frase = bloqueTexto.value;
    const palabra = inputPalabra.value;

    if (frase === '' || palabra === '') {
        SweetAlert2.fire({
            icon: 'error',
            title: 'Error',
            text: 'Por favor, ingresa una frase y una palabra para buscar.',
        });
        return;
    }

    const regex = new RegExp(`(${palabra})`, 'gi');
    
    const matches = frase.match(new RegExp(palabra, 'gi'));
    const numeroCoincidencias = matches ? matches.length : 0;

    contadorCoincidencias.textContent = numeroCoincidencias;

    const fraseRemarcada = frase.replace(regex, '<mark>$1</mark>');
    resultado.innerHTML = fraseRemarcada;
});


const limpiarResultado = () => {
    resultado.innerHTML = '<p class="text-muted">Aquí aparecerá el texto con la palabra resaltada.</p>';
    contadorCoincidencias.textContent = '0';
};

inputPalabra.addEventListener('input', limpiarResultado);
bloqueTexto.addEventListener('input', limpiarResultado);


botonLimpiar.addEventListener('click', () => {
    bloqueTexto.value = '';
    inputPalabra.value = '';
    inputReemplazo.value = '';
    limpiarResultado();
});

inputPalabra.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        event.preventDefault();
        botonBuscar.click();
    }
});

bloqueTexto.addEventListener('keypress', (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
        event.preventDefault();
        botonBuscar.click();
    }
});

botonReemplazar.addEventListener('click', () => {
    const frase = bloqueTexto.value;
    const palabra = inputPalabra.value;
    const reemplazo = inputReemplazo.value;

    if (frase === '' || palabra === '' || reemplazo === '') {
        SweetAlert2.fire({
            icon: 'error',
            title: 'Error',
            text: 'Por favor, completa todos los campos antes de reemplazar.',
        });
        return;
    }

    const regex = new RegExp(palabra, 'gi');
    const matches = frase.match(regex);
    
    if (!matches) {
        SweetAlert2.fire({
            icon: 'warning',
            title: 'Atención',
            text: 'No se encontraron coincidencias para reemplazar.',
        });
        return;
    }

    const textoReemplazado = frase.replace(regex, reemplazo);
    resultado.innerHTML = textoReemplazado;
    
    SweetAlert2.fire({
        icon: 'success',
        title: 'Éxito',
        text: `Se reemplazaron ${matches.length} coincidencias.`,
    });
});