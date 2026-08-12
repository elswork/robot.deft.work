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

### Arquitectura de la App:
1.  **Pantalla de Escaneo (Scan Screen):** Busca dispositivos BLE cercanos. Filtra por el nombre asignado al robot (ej. "OmniBot-S3").
2.  **Pantalla de Control (Control Screen):** Una vez conectado, muestra el Joystick y los controles.
3.  **Bucle de Envío:** Un temporizador (Timer) o un listener en el Joystick que, cada 50ms (20Hz), lee los valores actuales del Joystick X, Y y el slider de rotación, los empaqueta y los envía mediante la característica BLE conectada.
