# Hardware y Lista de Materiales (BOM)

Este documento detalla los componentes necesarios para construir el robot de forma económica.

## Electrónica Principal

| Componente | Descripción | Cantidad | Precio Aprox. |
| :--- | :--- | :--- | :--- |
| **ESP32-S3** | Placa de desarrollo microcontrolador (WROOM o NodeMCU). Ofrece Wi-Fi, BLE y suficientes pines I/O. | 1 | $5 - $8 |
| **Driver de Motor L298N** | Controlador dual de puente H. Necesitaremos 2 módulos (usaremos 3 canales de los 4 disponibles) para controlar 3 motores DC. | 2 | $3 - $5 |
| **Módulo LM2596** | Regulador de voltaje Step-Down. Para bajar el voltaje de las baterías a 5V seguros para el ESP32. | 1 | $1 - $2 |
| **Baterías 18650** | Baterías de iones de litio (3.7V nominal). Se recomiendan 2 o 3 en serie (7.4V - 11.1V). | 2 - 3 | $6 - $10 |
| **Portapilas 18650** | Soporte para conectar las baterías en serie. | 1 | $1 |
| **Interruptor** | Para encendido y apagado general del robot. | 1 | $1 |

## Mecánica y Motores

| Componente | Descripción | Cantidad | Precio Aprox. |
| :--- | :--- | :--- | :--- |
| **Motores TT** (Yellow Motors) | Motores DC con reductora, muy económicos. Opción económica. | 3 | $3 - $5 |
| **(Opcional) Motores N20 con Encoder** | *Recomendado*. Más precisos y pequeños. Requieren ruedas compatibles. | 3 | $9 - $15 |
| **Ruedas Omniwheels** | Ruedas omnidireccionales compatibles con los ejes de tus motores (ej. 48mm para motor TT). | 3 | $6 - $10 |
| **Chasis Circular** | Base donde montar todo (Acrílico, MDF, o impresión 3D). | 1 | Variable |
| **Soporte para Móvil** | Soporte genérico para sujetar el smartphone en la parte superior. | 1 | $2 - $5 |

## Diagrama de Alimentación (Lógico)

1.  **Baterías (7.4V - 11.1V)** -> Conectadas a:
    *   Entrada de potencia (12V) de los Drivers L298N.
    *   Entrada IN+ del regulador LM2596.
2.  **LM2596 (Salida ajustada a 5V)** -> Conectado a:
    *   Pin VIN/5V del ESP32-S3.
3.  **ESP32-S3 (3.3V)** -> Conectado a:
    *   No alimentar potencia desde aquí, solo usar pines GND en común con todo el sistema.

*Nota: Es crucial unir todas las tierras (GND) del sistema: baterías, ESP32, L298N y LM2596.*
