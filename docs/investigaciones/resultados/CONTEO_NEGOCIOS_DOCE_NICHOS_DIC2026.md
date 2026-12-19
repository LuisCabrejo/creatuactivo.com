# Conteo de negocios en los doce nichos: Dosquebradas y Villavicencio

15 dic 2026. Cierra el vacío que dejó el informe de Gemini sobre el mercado (que no publicó conteos por nicho): Claude descargó los registros de las dos cámaras de comercio y contó cada negocio **una sola vez**, en el primer nicho que le corresponde.

## Resultado

| Nicho | Dosquebradas | Villavicencio |
|---|---:|---:|
| Tiendas de barrio | 605 | 1.165 |
| Restaurantes | 331 | 874 |
| Droguerías | 128 | 414 |
| Salones y peluquerías | 196 | 440 |
| Panaderías | 165 | 294 |
| Supermercados y minimercados | 29 | 249 |
| Cafeterías | 128 | 200 |
| Odontología | 13 | 161 |
| Spas | 21 | 142 |
| Barberías | 62 | 121 |
| Gimnasios | 23 | 68 |
| Naturistas | 24 | 65 |
| **Total** | **1.725** | **4.193** |

**Casi 6.000 negocios registrados en las dos ciudades.** En Villavicencio ya se restaron 79 establecimientos de cadenas (D1, Ara, Cruz Verde, Farmatodo, La Rebaja, franquicias de comida). En Dosquebradas no hubo nada que restar: las cadenas se matriculan en la cámara de su ciudad de origen. El 98 % de los registros de Dosquebradas son microempresas.

**Lo que el conteo deja fuera: los negocios sin registro.** El DANE (Censo Económico Nacional Urbano 2024) encontró que cerca de la mitad de los negocios del país no tiene registro mercantil. El total real puede rondar el doble, pero esa cifra no se publica sin fuente municipal.

## Fuentes y método

- **Dosquebradas**: base de la Cámara de Comercio de Dosquebradas, `Base-de-Datos-Dosquebradas-2026.xlsx` (camado.org.co, publicada en junio de 2026). Trae 6.182 matrículas renovadas en 2025, de personas naturales y sociedades. Se clasificó por el CIIU principal más la actividad declarada.
- **Villavicencio**: Datos Abiertos, conjunto `pevq-v2xz` de la Cámara de Comercio de Villavicencio. Se tomaron los **establecimientos** activos de Villavicencio con última renovación en 2023, que es la más reciente que trae el conjunto: 18.154 en total. Se clasificó por el CIIU principal más el nombre del establecimiento.
- **Reglas, en este orden**:
  1. Odontología: CIIU 8622 u «odonto/dental».
  2. Gimnasios: «gym/gimnasio/acondicionamiento/fitness».
  3. Panaderías: CIIU 1081 o «panad/panif/repostería».
  4. Naturistas: comercio (47xx) con «naturista/natural».
  5. Droguerías: CIIU 4773 con «drog/farmac/medicamento».
  6. Supermercados y minimercados: CIIU 4711 con «súper/minimercado/autoservicio/mercado».
  7. Tiendas de barrio: el resto del 4711.
  8. Cafeterías: «cafetería/café», excepto los bares (5630).
  9. Restaurantes: CIIU 5611 o 5612, o «restaurante/corrientazo/almuerzo».
  10. Barberías: CIIU 9602 con «barber».
  11. Spas: CIIU 9602 o 9609 con «spa/estética/masaje», sin contar los spas de uñas.
  12. Salones y peluquerías: el resto del 9602.
- **Límites**:
  - La unidad no es la misma en las dos ciudades: en Dosquebradas se cuentan matrículas de comerciantes; en Villavicencio, locales.
  - Los datos de Villavicencio llegan a 2023.
  - Las palabras clave se equivocan en los bordes: un «natural» puede ser una frutería, y un «café» puede ser un bar con otro nombre.
  - Odontología sale baja en Dosquebradas porque los profesionales independientes no están obligados a matricularse.
- Las bases traen nombres, cédulas y correos de personas naturales. Solo se extrajeron conteos, y no se guardó ningún registro (Ley 1581).

## Hallazgos del informe de Gemini que sirven

Lo que conviene usar:

- **Villavicencio: 35.457 negocios urbanos, formales e informales** (DANE, Censo Económico Nacional Urbano 2024 preliminar, presentado el 11 nov 2025). Es el techo para toda la ciudad, no solo para los doce nichos.
- **El 88,4 % de los dueños de panaderías y tiendas trabaja por cuenta propia** (DANE, Encuesta de Micronegocios 2024). Atiende el negocio en persona, así que el WhatsApp lo lee el dueño.
- **Hay un antecedente con un QR en el mostrador**: el piloto «Estrategia Tenderos» de Claro. El tendero exhibe el código, el cliente paga en línea «sin intervención operativa del tendero» y la tienda acumula puntos (términos y condiciones vigentes hasta el 10 abr 2026). El tendero ya conoce la mecánica.
- **Las objeciones que el tendero ya tiene con este tipo de programas**:
  - le piden papeles;
  - el margen por transacción es bajo (en recargas, entre el 4,5 % y el 5,5 %);
  - le cuesta dejar el efectivo;
  - le pagan en puntos que vencen.
- **Gremios**: Fenalco Risaralda, Fenalco Meta, el Centro de Desarrollo Empresarial de la Cámara de Comercio de Villavicencio y Asocoldro (droguerías independientes). Quedan para una alianza más adelante, no para el piloto.

Lo que no se usa:

- **El «Plan Tenderos»**: es un anuncio político.
- **«Más de 10.000 tenderos en Risaralda»**: la nota no da su método.
- **Las cifras del SENA para Risaralda**: no cuadran entre sí.
- **Los montos de gasto de los hogares**: la encuesta de presupuestos del DANE (2016-2017) no los publica por municipio, y los suplementos no existen como categoría.
