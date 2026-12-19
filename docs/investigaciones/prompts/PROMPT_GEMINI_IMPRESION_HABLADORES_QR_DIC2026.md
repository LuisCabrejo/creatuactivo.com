# Prompt para Gemini: dónde mandar a hacer el hablador con código QR (Eje Cafetero y Bogotá)

**Fecha:** 19 dic 2026 · **Para:** Gemini Deep Research · **Contexto interno:** campaña de negocios locales con QR ([project_negocios_locales_qr]); la pieza ya existe en `/hablador/{slug}` (10 × 15 cm vertical, PDF con 3 mm de sangrado).

---

## Prompt (copiar desde aquí)

Actúe como un analista de compras para una pequeña empresa colombiana. Necesito saber **dónde mandar a hacer, en el Eje Cafetero o en Bogotá, un hablador de mostrador con código QR**, cuánto cuesta y cuánto tarda, para pedidos pequeños que van a crecer.

### Qué es la pieza

- Un hablador de mostrador **vertical de 10 × 15 cm** (el PDF ya está listo para imprenta: 10 × 15 cm con 3 mm de sangrado, en CMYK).
- Va sobre el mostrador de un negocio pequeño: tienda de barrio, panadería, cafetería, droguería, tienda naturista, salón de belleza, barbería, gimnasio, consultorio odontológico. El cliente escanea el QR con su celular a un brazo de distancia.
- **Cada pieza lleva un código QR distinto** (uno por negocio). Esto es importante: no es un tiraje de 500 piezas iguales, sino muchas piezas con el mismo diseño y un QR diferente en cada una (impresión de datos variables).
- **La pieza se le envía al dueño por mensajería**: la campaña es en línea y no se visitan los negocios. El empaque, el peso y el costo del envío nacional cuentan tanto como el de la pieza.

### Los dos estilos que me interesan

**Estilo A — Pieza impresa autoportante**, como el hablador de pago con QR que Redeban o los bancos dejan en los mostradores: una lámina rígida impresa a todo color, con esquinas redondeadas, que se para sola o en una base. Investigue los materiales posibles (PVC espumado o sintra, poliestireno, cartón microcorrugado o cartulina plastificada, acrílico con impresión UV directa, otros) y los formatos (tipo carpa o «tent card», en L con base, con pie troquelado, con base de acrílico).

**Estilo B — Porta-hablador de acrílico con hoja intercambiable**: un soporte de acrílico transparente (en L, en T o tipo portarretrato) dentro del cual se mete una hoja impresa que se puede cambiar. Interesa porque el soporte se compra una vez y el diseño se cambia sin tirar la pieza. Busque especialmente **soportes que reciban una hoja de 10 × 15 cm** (por ejemplo, portarretratos o porta-avisos de acrílico de 10 × 15) y si se consiguen al por mayor.

### Qué necesito que investigue

1. **Proveedores locales**, ciudad por ciudad: **Pereira, Dosquebradas, Santa Rosa de Cabal, Manizales, Armenia y Bogotá** (si encuentra otra ciudad del Eje Cafetero con proveedores relevantes, inclúyala). Imprentas digitales, litografías, talleres de acrílico y corte láser, empresas de material POP y publicidad para punto de venta.
2. **Proveedores en línea con envío a toda Colombia**: tiendas web de impresión, vendedores de Mercado Libre Colombia, fabricantes de acrílico que vendan por WhatsApp o por su página.
3. **Precios por unidad** para **10, 50, 100 y 500 unidades**, en pesos colombianos, y el pedido mínimo. Separe el costo del soporte y el de la impresión cuando el proveedor los cobre aparte.
4. **Si imprimen datos variables** (un QR distinto por pieza) y si eso cambia el precio o el pedido mínimo.
5. **Tiempo de entrega** y si despachan a otras ciudades (con qué transportadora y cuánto cuesta un envío de una o dos piezas).
6. **Durabilidad en un mostrador real**: resistencia a la grasa, la humedad y la limpieza (pensando en cafeterías y panaderías); si el acrílico produce reflejos que impidan leer el QR, y qué acabado lo evita (mate, antirreflejo).
7. **El costo puesto en la puerta del dueño**: pieza + empaque + envío nacional de una sola unidad, para cada estilo.

### Formato de la respuesta

- **Una tabla por estilo** con estas columnas: proveedor · ciudad · canal (local, web, Mercado Libre, WhatsApp) · material y formato · tamaño · precio por unidad a 10 / 50 / 100 / 500 · pedido mínimo · ¿datos variables? · tiempo de entrega · envío · enlace de la fuente · fecha de la consulta.
- Contactos **solo de empresas** (página web, WhatsApp o teléfono comercial publicado); nada de datos personales.
- Marque cada precio como **publicado** (lo vio en la página o en la publicación) o **estimado** (deducido o de una cotización de referencia). No invente precios: si no hay un precio publicado, dígalo.
- Al final: **una recomendación para el piloto** (unas 30 piezas, cada una con su QR, enviadas a dueños en Dosquebradas y Villavicencio) y **otra para escalar** (500 piezas al año en varias ciudades), con el costo total estimado de cada una y por qué.
- Señale los riesgos: proveedores sin reseñas, precios desactualizados, piezas que se doblan en el envío, QR que no se lee a través del acrílico.

## Hasta aquí el prompt

---

## Notas para nosotros (no se copian a Gemini)

- La medida y el sangrado salen de `src/app/hablador/[slug]/page.tsx` (`?sangrado=1`).
- Si el estilo B resulta el más barato, el modelo operativo cambia: se compran soportes al por mayor y cada dueño recibe la hoja con su QR (o la imprime él mismo desde el PDF). Eso se decide con los dos resultados en la mano.
