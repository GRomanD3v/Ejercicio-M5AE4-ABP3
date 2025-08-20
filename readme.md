# Javascript Asíncrono Funciones Callback
### Autor: Gonzalo Román R.
### Repositorio: https://github.com/GRomanD3v/Ejercicio-M5AE4-ABP3.git
---

### Aprendizaje Esperado
Reconocer los elementos fundamentales del Domain Object Model y los
mecanismos para la manipulación de elementos en un documento html

### Funcionalidades
El proyecto se divide en dos secciones principales, cada una explorando un concepto de los callbacks:

### 1. Saludo y Callback Simple
Una función principal llamada saludar toma otra función (gustasDeUnCafe) como callback.

- La función principal se encarga de mostrar un saludo ("Buenos días").

- El callback se invoca al final de la función principal para mostrar un mensaje adicional ("¿Quieres un café?").

- Esta sección del proyecto demuestra el flujo básico de una función callback, donde una función se ejecuta después de que otra ha completado su tarea principal. La interacción del usuario se activa con un botón que inicia el proceso.

### 2. Operaciones Matemáticas con Múltiples Callbacks
Una función principal llamada operaciones realiza cálculos matemáticos básicos y utiliza dos callbacks para manejar los resultados.
Operaciones recibe dos números (a y b) y dos callbacks (minora y potencias).

- Calcula la diferencia (a - b) y la potencia (a^b).

- Invocación de Callbacks: Llama a minora para mostrar la diferencia y a potencias para mostrar el resultado de la elevación, pasando los valores originales de a y b a las funciones anónimas para crear mensajes dinámicos y descriptivos.

- Esta sección es completamente interactiva: los usuarios pueden ingresar sus propios números, y la aplicación mostrará los resultados actualizados al hacer clic en un botón.
--- 

### Estructura del Proyecto
El proyecto se organiza en tres archivos principales:

1. index.html: Contiene la estructura de la página web, incluyendo los botones, campos de entrada y los contenedores donde se muestran los resultados.

2. script.js: Contiene toda la lógica de JavaScript para ambos ejercicios, incluyendo las funciones callback, el manejo de eventos y la manipulación del DOM.

3. tyles.css: Proporciona los estilos visuales para una presentación limpia y moderna, con un diseño de "tarjetas" centradas.
