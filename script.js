// 1. ALTERNADOR DE TEMA (DARK/LIGHT MODE)
const themeToggleBtn = document.getElementById('theme-toggle');
const body = document.body;

if (localStorage.getItem('theme') === 'dark') {
    body.classList.add('dark-mode');
    themeToggleBtn.textContent = '☀️';
}

// Evento para cambiar el tema al hacer clic
themeToggleBtn.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    
    // Guardar la preferencia y cambiar el ícono
    if (body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
        themeToggleBtn.textContent = '☀️';
    } else {
        localStorage.setItem('theme', 'light');
        themeToggleBtn.textContent = '🌙';
    }
});

// 2. MENÚ HAMBURGUESA
const menuToggleBtn = document.getElementById('menu-toggle');
const menu = document.querySelector('nav ul');

menuToggleBtn.addEventListener('click', () => {
    // Agrega o quita la clase 'activo' para mostrar/ocultar
    menu.classList.toggle('activo');
});

// 3. VALIDACIÓN DE FORMULARIO
const formulario = document.querySelector('form');
const divError = document.getElementById('mensaje-error');

formulario.addEventListener('submit', (evento) => {
    // Interceptar y evitar que la página se recargue
    evento.preventDefault();
    divError.textContent = ''; // Limpiar errores previos

    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensaje = document.getElementById('mensaje').value.trim();

    // Validar que no haya campos vacíos
    if (nombre === '' || email === '' || mensaje === '') {
        divError.textContent = 'Por favor, completa todos los campos.';
        return;
    }

    // Validar formato de correo usando una Expresión Regular simple
    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(email)) {
        divError.textContent = 'Por favor, ingresa un correo electrónico válido.';
        return;
    }

    // Si todo es correcto, mostramos éxito en el DOM
    divError.style.color = 'green';
    divError.textContent = '¡Mensaje enviado correctamente!';
    
    // Opcional: Limpiar el formulario después de enviar
    formulario.reset();
    
    // Devolver el color original al div de error después de unos segundos
    setTimeout(() => {
        divError.textContent = '';
        divError.style.color = 'red';
    }, 4000);
});