# Cinemática del Robot de 3 Ruedas Omniwheels

Un robot de 3 ruedas omnidireccionales dispuestas a 120 grados una de otra tiene movimiento holonómico. Esto significa que puede moverse en cualquier dirección $(X, Y)$ y rotar $(\omega)$ sobre su propio eje simultáneamente y de forma independiente.

## Disposición

Imaginemos el robot visto desde arriba (plano XY). El centro del robot es el origen $(0,0)$.
Las ruedas están dispuestas en los siguientes ángulos respecto al eje X frontal (asumiendo que el eje Y apunta hacia el frente del robot y el X a la derecha):

*   **Rueda 1:** Ángulo $\alpha_1 = 30^\circ$
*   **Rueda 2:** Ángulo $\alpha_2 = 150^\circ$
*   **Rueda 3:** Ángulo $\alpha_3 = 270^\circ$

## Fórmulas de Cinemática Inversa

El ESP32-S3 recibe del teléfono 3 valores deseados:
*   $V_x$: Velocidad lineal en el eje X (izquierda/derecha).
*   $V_y$: Velocidad lineal en el eje Y (adelante/atrás).
*   $\omega$: Velocidad angular (rotación sobre su propio centro).

Para lograr esto, necesitamos calcular la velocidad lineal en la superficie que debe tener cada rueda ($V_1, V_2, V_3$). La matriz de cinemática inversa estándar para esta configuración es:

$$V_1 = -V_x \cdot \sin(30^\circ) + V_y \cdot \cos(30^\circ) + R \cdot \omega$$
$$V_2 = -V_x \cdot \sin(150^\circ) + V_y \cdot \cos(150^\circ) + R \cdot \omega$$
$$V_3 = -V_x \cdot \sin(270^\circ) + V_y \cdot \cos(270^\circ) + R \cdot \omega$$

Sabiendo los valores de seno y coseno:
*   $\sin(30^\circ) = 0.5, \cos(30^\circ) = \approx 0.866$
*   $\sin(150^\circ) = 0.5, \cos(150^\circ) = \approx -0.866$
*   $\sin(270^\circ) = -1, \cos(270^\circ) = 0$

Las fórmulas simplificadas que se programarán en el firmware (C/C++) son:

```cpp
// R representa la distancia desde el centro del robot al centro de la rueda.
// Para propósitos de PWM normalizado, a menudo se omite R si la rotación es abstracta.

float v1 = -0.5 * Vx + 0.866 * Vy + W;
float v2 = -0.5 * Vx - 0.866 * Vy + W;
float v3 =  1.0 * Vx +   0.0 * Vy + W;
```

## Control de Motores (PWM)

Los valores calculados ($v1, v2, v3$) indicarán la velocidad y dirección.
1.  **Magnitud:** El valor absoluto indica el duty cycle (PWM) a enviar al driver del motor (mapeado de 0 a 255).
2.  **Signo:** Si el valor es positivo, el motor gira hacia adelante. Si es negativo, el motor gira en reversa.
