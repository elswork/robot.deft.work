# Software y Arquitectura (App + Firmware)

El sistema de software consta de dos partes principales: El firmware embebido en el robot (ESP32-S3) y la aplicación de control en el smartphone (Flutter).

## 1. Firmware (ESP32-S3)

El ESP32-S3 será programado idealmente usando **Arduino IDE** o **PlatformIO** por su facilidad para manejar librerías, aunque ESP-IDF es otra opción más profesional.

### Tareas Principales del Firmware:
1.  **Inicialización de Comunicaciones:** Iniciar un servidor BLE (Bluetooth Low Energy) con un Servicio y una Característica (Characteristic) que acepte escrituras (Write).
2.  **Inicialización de Hardware:** Configurar 6 pines del ESP32 como salidas PWM (2 pines para controlar dirección/velocidad por cada uno de los 3 motores usando el L298N).
3.  **Bucle de Recepción (Loop):** Escuchar paquetes de datos entrantes desde el móvil.
4.  **Procesamiento:** Decodificar el comando (ej. cadena de texto `X,Y,W` o paquete binario).
5.  **Cinemática:** Aplicar las fórmulas para calcular la velocidad individual de las 3 ruedas.
6.  **Actuación:** Actualizar los valores PWM en los pines de los motores.

### Protocolo de Comunicación (Propuesta BLE)
El móvil envía un string empaquetado repetidamente (ej. a 20 Hz):
`"<Vx>,<Vy>,<W>"`
Ejemplo: `0.5,1.0,0.0` (Movimiento diagonal hacia adelante).
El ESP32 parsea este string, extrae los flotantes, y ejecuta el control.

## 2. Aplicación Móvil (Flutter)

Flutter es ideal para este proyecto, ya que compila para Android e iOS, y existen paquetes sólidos para BLE.

### Paquetes Clave:
*   `flutter_blue_plus`: Para buscar el ESP32, conectarse e interactuar con sus características BLE.
*   `flutter_joystick` o similar: Para proveer la interfaz visual (UI) para el control en los ejes X e Y. Un control deslizante (slider) adicional puede manejar la rotación ($\omega$).

### Arquitectura de la App y Casos de Uso Avanzados:
1.  **Conexión y Control Básico:**
    *   **Escaneo BLE / Wi-Fi:** Búsqueda y conexión al ESP32.
    *   **Control Remoto Local:** Joystick virtual para enviar vectores (Vx, Vy, W).
2.  **Monitorización Remota (WebRTC):**
    *   La app actúa como nodo usando **WebRTC**. Permite conectarse desde el exterior (vía 4G/Wi-Fi) usando otro teléfono u ordenador para ver la cámara en tiempo real con latencia ultrabaja y escuchar audio bidireccional.
3.  **Inteligencia y Tracking (ML Kit / TFLite):**
    *   Procesamiento de imágenes on-device para detectar rostros, personas o mascotas. 
    *   La app calcula la desviación del objetivo respecto al centro de la imagen y envía comandos al ESP32 para que el robot gire y persiga al objetivo automáticamente.
4.  **Mapeo y Navegación Autónoma (Visual SLAM):**
    *   Uso de tecnologías de Realidad Aumentada (**ARCore** en Android / **ARKit** en iOS) para localizar el robot en el espacio y mapear la casa.
    *   Permite marcar puntos de interés (Waypoints) como "Base de Carga".
    *   El robot calcula rutas en el mapa virtual y se desplaza sorteando obstáculos gracias a la agilidad de las ruedas omnidireccionales.
5.  **Interacción por Voz, Asistente de IA y Emergencias:**
    *   **Comunicación Natural:** Integración de STT (Speech-to-Text) y TTS (Text-to-Speech) junto con un LLM (como Gemini/ChatGPT API) para conversar fluidamente con personas.
    *   **Interacción Animal:** Reproducción de comandos de audio pregrabados (la voz del dueño) o sonidos específicos para interactuar con mascotas.
    *   **Protocolo de Emergencia:** Si el robot detecta una anomalía (ej. una persona mayor en el suelo mediante CV, ruidos fuertes, o petición de ayuda por voz), la app Flutter usa la API nativa de llamadas del teléfono (`tel:`) o integraciones como Twilio/WhatsApp para llamar automáticamente a un familiar o a servicios de emergencia.
