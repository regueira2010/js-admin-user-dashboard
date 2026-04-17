# 🚀 JS Admin Dashboard - Gestión de Usuarios

Este proyecto es una aplicación web interactiva desarrollada como examen final de JavaScript. Permite la gestión y visualización de datos de usuarios consumiendo una API externa, ofreciendo una experiencia de usuario (UX) dinámica mediante filtrado en tiempo real y un panel de control intuitivo.

## 🛠️ Tecnologías Utilizadas

* **JavaScript (ES6+):** Lógica orientada a objetos (Clases), manejo de asincronía y manipulación del DOM.
* **XMLHttpRequest (XHR):** Para el consumo de datos desde la API [JSONPlaceholder](https://jsonplaceholder.typicode.com/).
* **Bootstrap 5:** Framework de CSS para un diseño responsivo, moderno y "Dark Mode".
* **HTML5 & CSS3:** Estructura y estilos personalizados.

## ✨ Funcionalidades Clave

* **Consumo de API:** Carga automática de 10 usuarios al iniciar la aplicación.
* **Panel de Acciones:**
    * **Listar Usuarios:** Muestra los nombres de todos los usuarios.
    * **Información Básica:** Visualiza nombres, nombres de usuario y correos.
    * **Por Dirección:** Listado detallado de la ubicación física de cada usuario.
    * **Ver Compañías:** Muestra las empresas y sus respectivos "catchphrases".
    * **Orden Alfabético:** Reordena la lista de la A a la Z dinámicamente.
* **Modo Avanzado (Interactivo):** * Incluye un interruptor **ON/OFF** que habilita un buscador en el Navbar.
    * Permite filtrar usuarios por nombre en tiempo real.
    * Muestra fichas técnicas completas (Teléfono, Web, Dirección y Empresa).

## 📂 Estructura del Código

1.  **`UsuarioNombre` (Clase):** Centraliza la lógica de datos. Contiene los métodos de filtrado, formateo de direcciones y ordenamiento.
2.  **Manejo de Estados:** El sistema utiliza una lógica de "interruptor" para habilitar/deshabilitar el buscador, garantizando que la interfaz sea consistente.
3.  **Renderizado Dinámico:** Uso de `.map()` y `.filter()` para inyectar HTML limpio y eficiente en el contenedor principal.

## 🚀 Instalación y Uso

1.  Clona este repositorio o descarga los archivos.
2.  Abre el archivo `index.html` en cualquier navegador moderno.
3.  ¡Listo! No requiere dependencias externas ni servidores locales gracias al uso de CDN para Bootstrap.

---
**Desarrollado como proyecto de evaluación para Full Stack JavaScript (JS) training**