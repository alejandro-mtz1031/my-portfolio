

var setVanta = () => {
    if (window.VANTA) window.VANTA.HALO({
        el: "#vanta-bg",  // <-- aquí va el ID que creaste
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.00,
        minWidth: 200.00,
        amplitudeFactor: 2.50,
        size: 1.20
    })
}

window.addEventListener("load", setVanta);



document.addEventListener("DOMContentLoaded", () => {
  // Tailwind Plus Elements se inicializa automáticamente al cargar el script
});

document.addEventListener('DOMContentLoaded', () => {
    const userMenuButton = document.getElementById('user-menu-button');
    const userMenu = document.getElementById('user-menu');

    // Muestra u oculta el menú al hacer clic en el botón
    userMenuButton.addEventListener('click', (event) => {
        event.stopPropagation(); // Evita que el clic se propague a la página
        
        const isHidden = userMenu.classList.contains('hidden');
        if (isHidden) {
            // Muestra el menú con una transición
            userMenu.classList.remove('hidden');
            setTimeout(() => {
                userMenu.classList.remove('opacity-0', 'scale-95');
                userMenu.classList.add('opacity-100', 'scale-100');
            }, 10); // Un pequeño retardo para que la transición funcione
        } else {
            // Oculta el menú con una transición
            userMenu.classList.remove('opacity-100', 'scale-100');
            userMenu.classList.add('opacity-0', 'scale-95');
            setTimeout(() => {
                userMenu.classList.add('hidden');
            }, 100); // Espera a que termine la animación para ocultarlo
        }
    });

    // Cierra el menú si se hace clic fuera de él
    document.addEventListener('click', () => {
        if (!userMenu.classList.contains('hidden')) {
            userMenu.classList.remove('opacity-100', 'scale-100');
            userMenu.classList.add('opacity-0', 'scale-95');
            setTimeout(() => {
                userMenu.classList.add('hidden');
            }, 100);
        }
    });
});

