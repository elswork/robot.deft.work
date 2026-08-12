#include <Arduino.h>

/**
 * Robot Omniwheel 3 Ruedas - Firmware Base
 * Disposición:
 * Rueda 1: 30 grados
 * Rueda 2: 150 grados
 * Rueda 3: 270 grados
 */

// --- DEFINICIÓN DE PINES (Sujetos a cambio según cableado final) ---
// Motor 1
const int PIN_PWM_1 = 4;
const int PIN_DIR1_1 = 5;
const int PIN_DIR2_1 = 6;

// Motor 2
const int PIN_PWM_2 = 7;
const int PIN_DIR1_2 = 15;
const int PIN_DIR2_2 = 16;

// Motor 3
const int PIN_PWM_3 = 17;
const int PIN_DIR1_3 = 18;
const int PIN_DIR2_3 = 8;

// Variables de cinemática
float target_vx = 0.0;
float target_vy = 0.0;
float target_w = 0.0;

void setup() {
  Serial.begin(115200);
  Serial.println("OmniBot S3 - Iniciando sistema...");

  // Configurar pines de los motores como salida
  pinMode(PIN_PWM_1, OUTPUT);
  pinMode(PIN_DIR1_1, OUTPUT);
  pinMode(PIN_DIR2_1, OUTPUT);

  pinMode(PIN_PWM_2, OUTPUT);
  pinMode(PIN_DIR1_2, OUTPUT);
  pinMode(PIN_DIR2_2, OUTPUT);

  pinMode(PIN_PWM_3, OUTPUT);
  pinMode(PIN_DIR1_3, OUTPUT);
  pinMode(PIN_DIR2_3, OUTPUT);

  // Asegurar que todos los motores estén parados al inicio
  analogWrite(PIN_PWM_1, 0);
  analogWrite(PIN_PWM_2, 0);
  analogWrite(PIN_PWM_3, 0);
  
  Serial.println("Hardware inicializado. Esperando comandos...");
}

/**
 * Función de Cinemática Inversa
 * Traduce velocidades (Vx, Vy, W) a velocidad individual de cada rueda.
 */
void calculateKinematics(float vx, float vy, float w) {
  // Fórmulas para 3 omniwheels a 120 grados
  float v1 = -0.5 * vx + 0.866 * vy + w;
  float v2 = -0.5 * vx - 0.866 * vy + w;
  float v3 =  1.0 * vx +   0.0 * vy + w;

  // TODO: Implementar el mapeo a PWM y control de dirección (DIR1/DIR2)
}

void loop() {
  // Aquí irá la lógica de recepción BLE en el futuro
  
  // Por ahora, solo mantenemos el loop activo
  delay(10);
}
