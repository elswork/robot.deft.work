# Proyecto: Robot Omniwheel de 3 Ruedas (ESP32-S3)

Bienvenido a la documentación del proyecto para construir un robot económico de 3 ruedas omnidireccionales basado en ESP32-S3, diseñado para transportar un teléfono móvil controlado vía una app nativa/Flutter.

## Estructura de la Documentación

Toda la información del proyecto está organizada en los siguientes documentos dentro de la carpeta `docs/`:

*   [Hardware y Lista de Materiales (BOM)](docs/hardware_bom.md): Detalles sobre los componentes electrónicos, mecánicos y conexiones.
*   [Cinemática y Control](docs/cinematica.md): Fórmulas matemáticas y lógica para el movimiento de las 3 ruedas omnidireccionales.
*   [Software y Arquitectura](docs/software_app.md): Detalles sobre el firmware del ESP32-S3 y la arquitectura de la aplicación móvil (Flutter).

## Objetivo Principal
Crear una plataforma robótica de bajo costo y fácil de ensamblar que sirva como base móvil para un smartphone. El smartphone actuará como los "ojos" y/o "cerebro" de alto nivel (procesamiento de imágenes, telepresencia, etc.), mientras que el ESP32-S3 se encarga del control de bajo nivel (motores y batería) comunicándose vía Bluetooth (BLE) o Wi-Fi.

## Prototipo Conceptual (V2 - Con Carga Inalámbrica)

![Visión general del prototipo v2](docs/images/robot_v2_overview.jpg)

![Detalle cercano del prototipo v2](docs/images/robot_v2_close.jpg)

