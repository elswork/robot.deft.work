#include <Arduino.h>
#include <BLEDevice.h>
#include <BLEServer.h>
#include <BLEUtils.h>
#include <BLE2902.h>

// UUIDs genéricos para el servicio BLE (pueden generarse otros si se desea)
#define SERVICE_UUID        "4fafc201-1fb5-459e-8fcc-c5c9c331914b"
#define CHARACTERISTIC_UUID "beb5483e-36e1-4688-b7f5-ea07361b26a8"

bool deviceConnected = false;

// Prototipo de la función cinemática
void calculateKinematics(float vx, float vy, float w);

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

class MyServerCallbacks: public BLEServerCallbacks {
    void onConnect(BLEServer* pServer) {
      deviceConnected = true;
      Serial.println("Cliente BLE Conectado desde Flutter!");
    };
    void onDisconnect(BLEServer* pServer) {
      deviceConnected = false;
      Serial.println("Cliente BLE Desconectado! Frenando motores...");
      // Parada de emergencia si se pierde la conexión
      target_vx = 0; target_vy = 0; target_w = 0;
      calculateKinematics(0, 0, 0);
      
      // Reiniciar el anuncio para que se pueda reconectar
      pServer->startAdvertising(); 
    }
};

class MyCallbacks: public BLECharacteristicCallbacks {
    void onWrite(BLECharacteristic *pCharacteristic) {
      String value = pCharacteristic->getValue().c_str();

      if (value.length() > 0) {
        // Esperamos un string con formato: "Vx,Vy,W" (ej: "0.5,-1.0,0.0")
        int firstComma = value.indexOf(',');
        int secondComma = value.indexOf(',', firstComma + 1);
        
        if (firstComma > 0 && secondComma > 0) {
          target_vx = value.substring(0, firstComma).toFloat();
          target_vy = value.substring(firstComma + 1, secondComma).toFloat();
          target_w = value.substring(secondComma + 1).toFloat();
          
          // Ejecutar el movimiento
          calculateKinematics(target_vx, target_vy, target_w);
        }
      }
    }
};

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
  
  Serial.println("Hardware inicializado. Configurando BLE...");

  // --- CONFIGURACIÓN BLE ---
  BLEDevice::init("OmniBot-S3"); // Nombre visible en el Bluetooth
  BLEServer *pServer = BLEDevice::createServer();
  pServer->setCallbacks(new MyServerCallbacks());

  BLEService *pService = pServer->createService(SERVICE_UUID);
  
  BLECharacteristic *pCharacteristic = pService->createCharacteristic(
                                         CHARACTERISTIC_UUID,
                                         BLECharacteristic::PROPERTY_READ |
                                         BLECharacteristic::PROPERTY_WRITE |
                                         BLECharacteristic::PROPERTY_NOTIFY
                                       );

  pCharacteristic->setCallbacks(new MyCallbacks());
  pCharacteristic->addDescriptor(new BLE2902());

  pService->start();
  BLEAdvertising *pAdvertising = BLEDevice::getAdvertising();
  pAdvertising->addServiceUUID(SERVICE_UUID);
  pAdvertising->setScanResponse(true);
  BLEDevice::startAdvertising();
  
  Serial.println("Servidor BLE encendido. ¡Listo para emparejar y recibir comandos!");
}

/**
 * Controla un motor individual mapeando su velocidad a PWM y Dirección
 * @param pwmPin Pin conectado al Enable (ENA/ENB) del L298N
 * @param dir1Pin Pin conectado a IN1/IN3
 * @param dir2Pin Pin conectado a IN2/IN4
 * @param velocity Velocidad calculada (ej. -1.0 a 1.0)
 */
void setMotor(int pwmPin, int dir1Pin, int dir2Pin, float velocity) {
  // 1. Mapear velocidad (asumiendo entrada máx aprox -1.5 a 1.5 dependiendo de los vectores)
  // Multiplicamos por 255 para obtener un rango PWM (0-255)
  int pwmValue = abs(velocity * 255);
  
  // Limitar el valor máximo a 255
  if (pwmValue > 255) pwmValue = 255;

  // 2. Controlar la dirección
  if (velocity > 0.01) {
    // Adelante
    digitalWrite(dir1Pin, HIGH);
    digitalWrite(dir2Pin, LOW);
  } else if (velocity < -0.01) {
    // Atrás
    digitalWrite(dir1Pin, LOW);
    digitalWrite(dir2Pin, HIGH);
  } else {
    // Detenido (Freno)
    digitalWrite(dir1Pin, LOW);
    digitalWrite(dir2Pin, LOW);
    pwmValue = 0;
  }

  // 3. Aplicar potencia PWM
  analogWrite(pwmPin, pwmValue);
}

/**
 * Función de Cinemática Inversa
 * Traduce velocidades deseadas (Vx, Vy, W) a movimiento real en los motores.
 */
void calculateKinematics(float vx, float vy, float w) {
  // Fórmulas para 3 omniwheels a 120 grados
  float v1 = -0.5 * vx + 0.866 * vy + w;
  float v2 = -0.5 * vx - 0.866 * vy + w;
  float v3 =  1.0 * vx +   0.0 * vy + w;

  // Enviar las velocidades a cada driver de motor
  setMotor(PIN_PWM_1, PIN_DIR1_1, PIN_DIR2_1, v1);
  setMotor(PIN_PWM_2, PIN_DIR1_2, PIN_DIR2_2, v2);
  setMotor(PIN_PWM_3, PIN_DIR1_3, PIN_DIR2_3, v3);
}

void loop() {
  // Aquí irá la lógica de recepción BLE en el futuro
  
  // Por ahora, solo mantenemos el loop activo
  delay(10);
}
