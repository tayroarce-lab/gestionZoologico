# Documentación: Sistema de Gestión de Zoológico

Este documento explica la arquitectura, el flujo lógico y la estructura de Programación Orientada a Objetos (POO) del proyecto **Gestión de Zoológico**.

## 1. Arquitectura General del Proyecto

El proyecto sigue una arquitectura modular en **JavaScript puro (Vanilla JS)** dividida en tres capas principales:

1. **Capa de Vista (`index.html`, `styles.css`):** Contiene la estructura de la página y los estilos visuales (implementados estrictamente en notación `camelCase`).
2. **Capa del Controlador (`main.js`):** Actúa como intermediario. Escucha los eventos del DOM (clics, envíos de formulario), llama a los servicios correspondientes y actualiza la UI dinámicamente.
3. **Capa de Servicios y Modelos (`js/services/` y `js/clases/`):** 
   - **Clases:** Modelan las entidades del negocio (Animales y Usuarios).
   - **Servicios:** Se encargan de la lógica central, incluyendo la persistencia de datos (guardar/leer desde `localStorage`) y la validación.

---

## 2. Modelado de Clases (POO)

El sistema hace un fuerte uso de **Herencia y Polimorfismo** para representar la fauna del zoológico. 

### Jerarquía de Animales
- `Animal` *(Clase Padre)*: Contiene las propiedades comunes de todos los animales (`id`, `nombre`, `especie`, `claseAnimal`) y métodos básicos como `mostrarInfo()`.
  - `Mamifero` *(Clase Hija)*: Hereda de `Animal`. Agrega la propiedad exclusiva `tipoPelaje`.
  - `Ave` *(Clase Hija)*: Hereda de `Animal`. Agrega la propiedad exclusiva `tamañoPico` y el método `volar()`.
  - `Reptil` *(Clase Hija)*: Hereda de `Animal`. Agrega la propiedad exclusiva `temperaturaCorporal` y el método `desplazarse()`.

### Roles de Seguridad
- `Usuario`: Crea los modelos de usuarios del sistema (`username`, `password`, `rol`).
- `Zoologico`: Actúa como una clase auxiliar para manejar listas de animales en la memoria de la clase si fuera requerido (aunque el proyecto recae mayormente en `localStorage`).

> *Polimorfismo en acción:* Dependiendo del tipo de animal que venga del `localStorage`, la fábrica de objetos `crearObjetoAnimal()` en `animalService.js` instancia la clase hija que corresponde (Mamífero, Ave o Reptil). Esto permite manejar distintos tipos de forma dinámica.

---

## 3. Flujo Principal del Código

El ciclo de vida de la aplicación sigue estos pasos:

### 1. Inicialización y Carga (`main.js`)
Al cargar el archivo `main.js`:
- Se inyectan dos usuarios "hardcodeados" mediante `crearCuenta(...)` (admin/admin123 y visitante/visit123) garantizando el acceso a las pruebas.
- Se ejecuta `mostrarPanelCorrecto()`, el cual verifica con `authService.js` si ya hay una sesión activa. Si la hay, renderiza el Zoo; de lo contrario, muestra el Login.

### 2. Flujo de Autenticación
1. El usuario introduce credenciales y presiona "Ingresar".
2. `btnLogin.addEventListener` captura los datos y llama a la función `login(usuario, password)` importada desde `authService.js`.
3. El servicio verifica las credenciales; si son válidas, guarda el usuario en `localStorage` (bajo la llave `sesionActual`) y se actualiza la interfaz. Dependiendo del `rol`, se muestra u oculta el "Panel de Administrador".

### 3. Crear / Editar Animales
1. El administrador llena el formulario. Al seleccionar la *Clase* (Mamífero, Ave, Reptil), el evento `change` dispara una función que adapta el campo extra de formulario dinámicamente.
2. Al dar submit (`animalForm.addEventListener`), se recopilan los datos y se crea un objeto de datos plano.
3. Se llama a `crearAnimal()` o `actualizarAnimal()` de `animalService.js`.
4. El servicio lee todo de `localStorage`, empuja (o actualiza) el dato y vuelve a sobrescribir la llave `animales` en el local storage local.

### 4. Renderizado Dinámico de Animales
1. La función `renderizarAnimales()` limpia la pantalla y trae los datos crudos desde `animalService.js`.
2. Ocurre una "hidratación de objetos": cada dato plano JSON pasa por `crearObjetoAnimal()`, convirtiéndose en una instancia POO de verdad (`Mamifero`, `Ave`, `Reptil`).
3. Se verifica qué rol tiene la cuenta. Si es administrador, se inyectan en el DOM (vía `document.createElement`) los botones de Editar y Eliminar utilizando Event Listeners anónimos que capturan el ID específico de ese animal en su respectiva tarjeta.

---

## Mejores Prácticas Aplicadas 

*   **Modularidad (ES6 Modules):** Cada clase y cada servicio vive en su propio archivo, usándose `import` / `export`.
*   **Encapsulamiento de lógica y LocalStorage:** `main.js` no sabe cómo ni dónde se guardan los datos, solo interactúa con las funciones de los Servicios.
*   **Convención camelCase:** Se adoptó esta nomenclatura de manera universal para HTML (IDs, Clases), CSS y JavaScript, garantizando escalabilidad y legibilidad.
