# Proyecto: Robot Omniwheel de 3 Ruedas (Raspberry Pi Pico 2 W)

Bienvenido a la documentación del proyecto para construir un robot económico de 3 ruedas omnidireccionales basado en Raspberry Pi Pico 2 W, diseñado para transportar un teléfono móvil controlado vía una app nativa/Flutter.

## Estructura de la Documentación

Toda la información del proyecto está organizada en los siguientes documentos dentro de la carpeta `docs/`:

*   [Hardware y Lista de Materiales (BOM)](docs/hardware_bom.md): Detalles sobre los componentes electrónicos, mecánicos y conexiones.
*   [Cinemática y Control](docs/cinematica.md): Fórmulas matemáticas y lógica para el movimiento de las 3 ruedas omnidireccionales.
*   [Software y Arquitectura](docs/software_app.md): Detalles sobre el firmware de la Raspberry Pi Pico 2 W y la arquitectura de la aplicación móvil (Flutter).

## Objetivo Principal
Crear una plataforma robótica de televigilancia 100% **OpenSource y DIY** de ultra-bajo costo. El robot servirá como base móvil para un smartphone reutilizado, diseñado específicamente para el **monitoreo de personas y animales** (mascotas). 

El smartphone actuará como los "ojos" y "cerebro" conectándose a **modelos de IA en la nube** (online) para abaratar costos y no requerir hardware costoso de procesamiento local. Mientras tanto, la Raspberry Pi Pico 2 W se encargará del control de bajo nivel (motores omnidireccionales y batería), comunicándose con el móvil vía Bluetooth (BLE) o Wi-Fi.

## Prototipo Conceptual (Configuración Ideal "Hamburguesa")

Para máxima estabilidad, ocultación de cables y mejor campo de visión (SLAM), el diseño final consta de dos pisos separados por pilares, con el teléfono en orientación horizontal e inclinado hacia abajo:

![Diseño en 2 Pisos (Hamburguesa)](docs/images/robot_v3_hamburger.jpg)

### Diseño 3D del Chasis para Imprimir

![Render del Chasis en 3D](docs/images/chasis_render.png)

El archivo `.stl` para imprimirlo tú mismo está disponible en la carpeta `3d_models/`.

## Hoja de Ruta (Fases de Desarrollo)

El proyecto se construirá de forma iterativa:

*   **Fase 1 (La base):** Firmware de la Pico 2 W para movimiento de ruedas omnidireccionales + App Flutter básica con Joystick para control remoto (BLE o Local Wi-Fi).
*   **Fase 2 (Telepresencia):** Integración de **WebRTC** en la app para transmitir el video de la cámara y audio, permitiendo conducción remota desde el exterior.
*   **Fase 3 (Inteligencia Automática):** Uso de visión artificial (ML Kit / TensorFlow) para reconocer personas y mascotas, permitiendo tracking y seguimiento autónomo.
*   **Fase 4 (Mapeo SLAM):** Integración de librerías AR (ARCore/ARKit) para mapeo espacial (Visual SLAM), creación de rutas y navegación 100% autónoma por la casa hasta la base de carga.
*   **Fase 5 (Asistente e Interacción):** Integración de LLMs, síntesis de voz, reconocimiento de audio y protocolos de comunicación nativos para emergencias y charla bidireccional.

