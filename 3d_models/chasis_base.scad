// OmniBot S3 - Chasis Base Circular
// Orientación: 3 ruedas omnidireccionales a 120 grados
// Unidades: Milímetros (mm)
// Diseñado para ser cortado en láser (Acrílico 3-4mm) o Impreso en 3D (PETG/PLA)

base_radius = 85;      // Radio total del robot (17cm diámetro)
base_thickness = 4;    // Grosor del plato (4mm es rígido para impresión 3D)
motor_angle = 120;     // Separación entre motores

// Medidas genéricas para tornillos M3
m3_radius = 1.6;

module omni_base() {
    difference() {
        // 1. Plato principal sólido
        cylinder(h = base_thickness, r = base_radius, $fn=120);
        
        // 2. Agujero central grande para pasar cables (Baterías a ESP32)
        translate([0, 0, -1])
            cylinder(h = base_thickness + 2, r = 18, $fn=60);
        
        // 3. Montajes para Motores (cada 120 grados)
        for(i = [0 : 2]) {
            rotate([0, 0, i * motor_angle]) {
                // Distancia de los motores desde el centro
                translate([base_radius - 12, 0, -1]) {
                    
                    // Agujeros para soportes universales de motores DC (tipo N20 o TT)
                    translate([0, 8, 0]) cylinder(h=10, r=m3_radius, $fn=20);
                    translate([0, -8, 0]) cylinder(h=10, r=m3_radius, $fn=20);
                    
                    // Muesca exterior para que la rueda no roce con el chasis
                    translate([10, -20, 0]) cube([20, 40, 10]);
                }
            }
        }
        
        // 4. Agujeros centrales para soportes (Standoffs de Nylon M3) para elevar la placa del ESP32
        // Distancia estándar genérica (se puede ajustar midiendo la placa ESP32-S3)
        esp_x = 22; // Separación en X / 2
        esp_y = 12; // Separación en Y / 2
        
        translate([-esp_y, -esp_x, -1]) cylinder(h=10, r=m3_radius, $fn=20);
        translate([esp_y, -esp_x, -1]) cylinder(h=10, r=m3_radius, $fn=20);
        translate([-esp_y, esp_x, -1]) cylinder(h=10, r=m3_radius, $fn=20);
        translate([esp_y, esp_x, -1]) cylinder(h=10, r=m3_radius, $fn=20);
    }
}

// Renderizar
omni_base();
