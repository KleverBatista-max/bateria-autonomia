# bateria-autonomia · v1.0

## Español

Estima la autonomía ideal en horas. Abre `index.html` en el navegador y cambia los valores. Funciona sin conexión. Para ejecutar las pruebas usa `node --test` con Node.js 20 o posterior.

**Fórmula** · Horas = capacidad utilizable (Wh) × (eficiencia en % / 100) / potencia (W).
Por ejemplo, 600 Wh × 0,90 / 75 W = 7,2 h.

La capacidad debe ser ≥ 0 y la eficiencia debe cumplir 0 < η ≤ 100 %. Usa 100 % si la capacidad ya incluye las pérdidas de conversión. Se requiere potencia positiva. Con 0 W no hay descarga por la carga. El modelo supone potencia y eficiencia constantes e ignora autodescarga, temperatura y desgaste.

## English

Estimates ideal battery runtime in hours. Open `index.html` in a browser and edit the values. Works offline. Run `node --test` with Node.js 20 or later to test.

**Formula** · Hours = usable capacity (Wh) × (efficiency in % / 100) / load power (W).
For example, 600 Wh × 0.90 / 75 W = 7.2 h.

Capacity must be ≥ 0 and efficiency must satisfy 0 < η ≤ 100%. Use 100% if capacity already accounts for conversion losses. Power must be positive. At 0 W the load draws no energy. The model assumes constant power and efficiency and ignores self-discharge, temperature and aging.

**Fuente de las unidades / Unit reference** · [EIA, Measuring electricity](https://www.eia.gov/energyexplained/electricity/measuring-electricity.php) · 1 Wh = 1 W × 1 h.
