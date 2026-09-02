# Hardware y Lista de Materiales (BOM)

Este documento detalla los componentes necesarios para construir el robot de forma económica.

## Electrónica Principal

| Componente | Descripción | Cantidad | Precio Aprox. |
| :--- | :--- | :--- | :--- |
| **Raspberry Pi Pico 2 W** | Placa microcontrolador con chip RP2350. Ofrece Wi-Fi, BLE y bloques PIO para control de motores ultra-preciso. | 1 | $7 - $10 |
| **Driver de Motor L298N** | Controlador dual de puente H. Necesitaremos 2 módulos (usaremos 3 canales de los 4 disponibles) para controlar 3 motores DC. | 2 | $3 - $5 |
| **Módulo LM2596** | Regulador de voltaje Step-Down. Para bajar el voltaje de las baterías a 5V seguros para el ESP32. | 1 | $1 - $2 |
| **Baterías 18650** | Baterías de iones de litio (3.7V nominal). Usaremos 2 en serie (7.4V) que es perfecto para peso y potencia. | 2 | $6 - $10 |
| **Portapilas 18650** | Soporte para conectar las 2 baterías en serie (2S). | 1 | $1 |
| **Interruptor** | Para encendido y apagado general del robot. | 1 | $1 |
| **Módulo Step-Down USB (Nuevo)** | Módulo DC-DC que baja los 7.4V de las baterías a 5V con salida USB hembra (soporta 2A/3A). Dedicado a cargar el móvil. | 1 | $2 - $3 |
| **Cable USB Flat / Acodado** | Cable corto, plano (flat) o con conector a 90 grados (acodado) para conectar el módulo USB al smartphone sin que estorbe físicamente. | 1 | $3 - $5 |

## Sistema de Carga Inalámbrica (Nuevo)

Para hacer el robot completamente autónomo en su recarga, añadimos estos módulos:

| Componente | Descripción | Cantidad | Precio Aprox. |
| :--- | :--- | :--- | :--- |
| **Receptor Qi 5V** | Bobina receptora de carga inalámbrica (estándar Qi). Suele dar 5V a 1A o 2A. | 1 | $4 - $6 |
| **Módulo Cargador Boost 2S (5V a 8.4V)** | Módulo (ej. HX-2S o basado en CR8262) que toma los 5V del receptor Qi y los eleva (Boost) a 8.4V para cargar el pack 2S. | 1 | $2 - $4 |

## Mecánica y Motores

| Componente | Descripción | Cantidad | Precio Aprox. |
| :--- | :--- | :--- | :--- |
| **Motores con Encoder (Ej. N20 o JGA25)** | **Requerido para aprovechar PIO.** Motores DC con *encoder de cuadratura* (efecto Hall o discos ópticos). Esenciales para que la Pico 2 W pueda leer su posición y velocidad exactas por hardware sin bloquear el procesador. | 3 | $15 - $25 |
| **Ruedas Omniwheels** | Ruedas omnidireccionales compatibles con los ejes de tus motores (ej. 48mm para motor TT). | 3 | $6 - $10 |
| **Chasis Circular** | Base donde montar todo (Acrílico, MDF, o impresión 3D). | 1 | Variable |
| **Soporte para Móvil (Horizontal)** | Soporte genérico para sujetar el smartphone en la parte superior. **Recomendado fuertemente en orientación horizontal (apaisada)** para bajar el centro de gravedad y maximizar el campo de visión de la cámara para telepresencia y mapeo (SLAM). | 1 | $2 - $5 |

## Diagrama de Alimentación y Carga (Lógico)

**Circuito de Carga:**
1.  **Bobina Receptora Qi** (Recibe energía de una base estándar) -> Saca **5V**.
2.  **Módulo Cargador Boost 2S** -> Recibe 5V, saca **8.4V** controlados.
3.  **Baterías (2x 18650 en serie)** -> Se cargan con los 8.4V del módulo.

**Circuito de Potencia del Robot:**
1.  **Baterías (7.4V nominal)** -> Conectadas a través de un **Interruptor** a:
    *   Entrada de potencia (12V/VCC) de los Drivers L298N (para alimentar motores).
    *   Entrada IN+ del regulador LM2596 (para la Pico 2 W).
    *   Entrada IN+ del **Módulo Step-Down USB** (para el Móvil).
2.  **LM2596 (Salida ajustada a 5V)** -> Conectado a:
    *   Pin VSYS de la Raspberry Pi Pico 2 W.
3.  **Módulo Step-Down USB (Salida 5V)** -> Conectado a:
    *   Smartphone (vía el cable flat).
4.  **Raspberry Pi Pico 2 W** -> Sus pines de tierra (GND) unidos a la tierra común.

*Nota: Es crucial unir todas las tierras (GND) del sistema: baterías, Pico 2 W, L298N y LM2596.*
