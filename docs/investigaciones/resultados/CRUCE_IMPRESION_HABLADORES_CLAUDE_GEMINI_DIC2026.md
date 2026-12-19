# Cruce: dónde mandar a hacer el hablador con QR — Claude × Gemini

**Fecha:** 19 dic 2026 · **Fuentes:** `IMPRESION_HABLADORES_QR_CLAUDE_DIC2026.md` (búsqueda corta) y `IMPRESION_HABLADORES_QR_GEMINI_DIC2026.md` (95 fuentes, mucho más completa) · **Prompt:** `prompts/PROMPT_GEMINI_IMPRESION_HABLADORES_QR_DIC2026.md`

## 1. En qué coinciden

- **Nadie publica precios por volumen** (10 / 50 / 100 / 500). Todo lo de escala se cotiza.
- **El soporte de acrílico de 15 × 10 cm en T cuesta unos $16.000 al detal** en Mercado Libre y Falabella.
- **Los «habladores QR en acrílico» que se venden hechos ($80.000–$150.000) son piezas de lujo** para restaurantes, no para cientos de mostradores.
- **El reflejo del acrílico brillante es un riesgo real para el QR**; el acabado mate lo evita.
- **Hay que probar la pieza física con tres celulares antes de producir el lote.**

## 2. Dónde Gemini corrige mi investigación

1. **El envío pesa más que la pieza.** Gemini lo calcula: el empaque y la mensajería son del **49 % al 90 % del costo puesto en la puerta del dueño**. Una caja pequeña entre ciudades cuesta de $13.769 (con agregador) a $25.000; dentro de la misma ciudad, unos $8.800. Mi documento lo había dejado como «por cotizar». Esto cambia la pregunta: **el material importa menos que cómo llega la pieza.**
2. **Mi estimado del estilo B ($4.000–$8.000 por pieza) era optimista.** Se apoyaba en un paquete de 5 soportes a $11.990 que no verifiqué y que Gemini no encontró. Además, Gemini advierte que muchos soportes vendidos como «cuarto de carta» miden **10 × 14, 14 × 11 o 10 × 11 cm**, y la hoja vertical de 15 cm no les cabe. El costo realista del estilo B es **unos $17.600 por pieza sin envío**.
3. **El precio por cm² de Marketgraf** (que me daba unos $7.650 por pieza) Gemini no lo vio publicado. Queda como referencia por confirmar, no como precio.
4. **El acrílico no aguanta el alcohol.** Según la ficha de Semadeni, el acrílico (PMMA) **se agrieta y se nubla con etanol, limpiavidrios con amoníaco y acetona**. Esos son justo los productos de limpieza de un consultorio odontológico, un salón de belleza y una barbería. En el estilo B esto pesa más que el reflejo.

## 3. Lo que Gemini aportó y yo no tenía

- **Proveedores en el Eje Cafetero que imprimen un QR distinto en cada pieza:**
  - **Grafitel**, con plantas en Pereira y Manizales: impresión UV, corte láser y una línea propia de datos variables con QR. Cotiza en menos de 24 horas.
  - **Soluciones Gráfikas**, en Dosquebradas: hace habladores publicitarios y tiene corte láser. No confirma datos variables.
- **En Bogotá:** Impresión Digital (datos variables con QR desde una hoja de cálculo) y Taller 322 (pedido mínimo de 6 a 12 unidades, flete publicado de $15.000 a $25.000).
- **El *tent card*** (cartulina de 300 g plastificada mate, en triángulo): **$3.000 por unidad** publicado por Logograma, sin tamaño, IVA ni pedido mínimo. Es la opción más barata.
- **El empaque**: una caja kraft de **22,5 × 15 × 7 cm a $2.295** (Mega Distribuciones) queda por debajo de 1 kg de peso volumétrico. **Dos piezas en la misma caja pagan el mismo flete que una.**
- **Santa Rosa de Cabal no tiene taller propio**: se produce en Dosquebradas o Pereira.

## 4. El QR del hablador frente a las recomendaciones de Gemini (verificado en el código)

Revisé cómo se genera el QR en `src/app/hablador/[slug]/page.tsx`. Casi toda la lista técnica de Gemini ya se cumple:

| Recomendación de Gemini | El hablador hoy |
|---|---|
| Negro sobre blanco, sin invertir | Sí (`#111111` sobre blanco) |
| Vectorial, nunca JPG | Sí (SVG; el PDF sale vectorial) |
| Corrección de errores L o M sin logo | Sí (nivel M, sin logo) |
| Zona de silencio de unos 4 módulos | Casi: 2,6 mm de recuadro blanco, unos 4 módulos |
| La URL impresa como respaldo | Sí (línea `hab-enlace` bajo el QR) |
| Nombre o *slug* legible para no cruzar piezas al empacar | Sí: la URL impresa lleva el *slug* |
| URL corta | Media: `https://creatuactivo.com/{slug}/hablador-naturista`, unos 50 caracteres (versión 4 del QR, 33 módulos) |
| **QR de 5 × 5 a 6 × 6 cm para un brazo de distancia** | **No: el símbolo mide unos 22 mm (27 mm con el recuadro)** |

**El único punto abierto es el tamaño.** El comentario del código dice que 27 mm se escanean a un brazo de distancia. Pero Gemini cita tablas que piden 4 cm como mínimo, y no se ha probado detrás de acrílico. Agrandar el QR cambia la pieza aprobada (20-21 nov 2026), así que eso lo decide el Director **después de la prueba física**, no antes. Una URL más corta (por ejemplo `/{slug}/h`) bajaría el QR a 29 módulos sin cambiar el tamaño; también es una decisión de él.

## 5. Recomendación revisada

**No haría la prueba A/B de materiales que propone Gemini** (15 *tent cards* + 15 acrílicos). El piloto tiene que medir si el dueño dice que sí y si el cliente escanea. Con dos materiales, una diferencia en los escaneos no se puede atribuir al negocio ni al material. Un solo material.

**Para el piloto (30 piezas): poliestireno o PVC con laminado mate, de 10 × 15 cm, hecho en Dosquebradas o Pereira.** Grafitel o Soluciones Gráfikas, un QR distinto por pieza.
- **Por qué este material:**
  - No refleja la luz.
  - No le teme al alcohol de un consultorio, salón o barbería.
  - Se ve como la pieza de un banco.
  - Pesa poco.
- **Costo estimado (Gemini):** $12.000–$20.000 por pieza en pedidos pequeños. Hay que cotizarlo.
- **Por qué no el acrílico:** el QR se redirige desde el servidor, así que cambiar el destino no exige reimprimir. La ventaja del acrílico (cambiar la hoja) solo vale si cambia el texto impreso.
- **El *tent card* de $3.000 queda como plan B** si el presupuesto aprieta. Se dobla en el envío y dura menos.

**Cómo llega la pieza, que es lo que más cuesta:**
- **Dosquebradas:** el dueño ya decidió cuando recibe la pieza. La regla de no visitar aplica **antes** de la decisión, así que la entrega en persona es posible y ahorra unos $8.800 por pieza; si se hace o no, lo decide usted. Si no, se envía con mensajería local.
- **Villavicencio:** se envía por un agregador (MiPaquete, Max Envíos o Skydropx), en caja kraft de 22,5 × 15 × 7 cm, a unos $14.000–$25.000.
- Si un dueño tiene dos puntos de atención, las dos piezas van en la misma caja.

**Presupuesto aproximado del piloto**, sobre los números de Gemini y por cotizar:

| Concepto | Cálculo | Total |
|---|---|---|
| Piezas | 30 × $15.000 | $450.000 |
| Empaque, solo Villavicencio | 15 × $3.000 | $45.000 |
| Fletes a Villavicencio | 15 × $20.000 | $300.000 |
| **Total, entregando en persona en Dosquebradas** | | **≈ $795.000** |
| Total con mensajería local en Dosquebradas | suma 15 × $8.800 + empaque | ≈ $970.000 |

## 6. Siguientes pasos

1. **Pedir dos muestras** a Grafitel y a Soluciones Gráfikas: una pieza de 10 × 15 en poliestireno o PVC mate, con el PDF real de `/hablador/{slug}?sangrado=1`, más la cotización para 30, 100 y 500 unidades con QR distinto en cada una. La solicitud de cotización de la sección «Lista de verificación» del documento de Gemini sirve tal cual.
2. **Prueba física de escaneo** con la muestra: tres celulares, luz de mostrador, a un brazo de distancia. Si falla, se le propone al Director agrandar el QR o acortar la URL.
3. **Cotizar en un agregador** el envío de Dosquebradas a Villavicencio de una caja de 22,5 × 15 × 7 cm.
4. Decidir si la pieza de Dosquebradas se entrega en persona.
