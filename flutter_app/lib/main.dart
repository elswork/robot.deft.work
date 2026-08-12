import 'package:flutter/material.dart';
import 'package:flutter_joystick/flutter_joystick.dart';
// import 'package:flutter_blue_plus/flutter_blue_plus.dart';

void main() {
  runApp(const OmniBotApp());
}

class OmniBotApp extends StatelessWidget {
  const OmniBotApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'OmniBot Control',
      theme: ThemeData.dark().copyWith(
        primaryColor: Colors.blueAccent,
        scaffoldBackgroundColor: const Color(0xFF121212),
      ),
      home: const ControlScreen(),
    );
  }
}

class ControlScreen extends StatefulWidget {
  const ControlScreen({super.key});

  @override
  State<ControlScreen> createState() => _ControlScreenState();
}

class _ControlScreenState extends State<ControlScreen> {
  // Aquí manejaremos el estado de conexión BLE en el futuro
  bool isConnected = false;
  
  // Variables de control
  double vx = 0;
  double vy = 0;
  double w = 0;

  void sendCommand() {
    if (!isConnected) return;
    
    // Aquí empaquetaremos y enviaremos por BLE
    String command = "${vx.toStringAsFixed(2)},${vy.toStringAsFixed(2)},${w.toStringAsFixed(2)}";
    // print("Enviando a ESP32: $command");
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text("OmniBot S3"),
        actions: [
          IconButton(
            icon: Icon(
              isConnected ? Icons.bluetooth_connected : Icons.bluetooth_disabled,
              color: isConnected ? Colors.green : Colors.red,
            ),
            onPressed: () {
              // TODO: Lógica para escanear y conectar al ESP32
              setState(() {
                isConnected = !isConnected; // Simulación visual
              });
            },
          )
        ],
      ),
      body: SafeArea(
        child: Column(
          children: [
            const Spacer(),
            
            // HUD Visual
            Text(
              "Vx: ${vx.toStringAsFixed(2)} | Vy: ${vy.toStringAsFixed(2)} | W: ${w.toStringAsFixed(2)}",
              style: const TextStyle(fontSize: 18, fontFamily: 'monospace'),
            ),
            
            const Spacer(),
            
            // Controles
            Row(
              mainAxisAlignment: MainAxisAlignment.spaceEvenly,
              children: [
                // Control de Rotación (Slider vertical o botones)
                Column(
                  children: [
                    const Text("Rotación (W)"),
                    Slider(
                      value: w,
                      min: -1.0,
                      max: 1.0,
                      onChanged: (val) {
                        setState(() => w = val);
                        sendCommand();
                      },
                      onChangeEnd: (val) {
                        setState(() => w = 0); // Vuelve a 0 al soltar
                        sendCommand();
                      },
                    ),
                  ],
                ),
                
                // Joystick principal (Vx, Vy)
                Joystick(
                  mode: JoystickMode.all,
                  listener: (details) {
                    setState(() {
                      vx = details.x;
                      // El eje Y en flutter_joystick es invertido visualmente respecto a nuestro modelo
                      vy = -details.y; 
                    });
                    sendCommand();
                  },
                ),
              ],
            ),
            const SizedBox(height: 50),
          ],
        ),
      ),
    );
  }
}
