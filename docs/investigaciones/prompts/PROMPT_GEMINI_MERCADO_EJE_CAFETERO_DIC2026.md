# INVESTIGACIÓN: el registro de negocios de las cámaras de comercio del Eje Cafetero, y cómo se agrupan sus dueños

**Para:** Gemini (Deep Research)
**Fecha:** 15 dic 2026
**Autor:** Luis Cabrejo Parra, CreaTuActivo.com
**Uso:** interno. Las cifras sirven para mostrarle a un dueño de negocio que hay un plan serio para llegar a todo su mercado. Cada número necesita su fuente, su fecha y su método.

---

## 1. El contexto (no lo reabra)

CreaTuActivo.com le propone al dueño de un negocio local que ponga en su mostrador un código QR con sus datos. El QR lleva a un catálogo de café, suplementos y cuidado personal que fabrica Gano Excel. Cuando un cliente del negocio compra por ese QR, la compra queda a nombre del dueño.

Ya hicimos esta investigación para Dosquebradas y Villavicencio. **Lo que funcionó fue encontrar la base de datos descargable de cada cámara de comercio**: con el archivo en la mano, contamos nosotros los negocios por código CIIU. Lo que no funcionó fue buscar los conteos por nicho en boletines y notas de prensa, porque casi nunca los publican.

**Por eso esta vez su trabajo principal es encontrar los archivos, no contar.**

## 2. Las ciudades y sus cámaras

| Ciudad | Departamento | Cámara de comercio que la registra (verifíquelo) |
|---|---|---|
| Pereira | Risaralda | Cámara de Comercio de Pereira |
| Santa Rosa de Cabal | Risaralda | Cámara de Comercio de Santa Rosa de Cabal |
| Manizales | Caldas | Cámara de Comercio de Manizales por Caldas |
| Villamaría | Caldas | ¿Cámara de Manizales? |
| Chinchiná | Caldas | ¿Cámara de Manizales o una propia? |
| Armenia | Quindío | Cámara de Comercio de Armenia y del Quindío |
| Calarcá | Quindío | ¿Cámara de Armenia? |
| Cartago | Valle del Cauca | Cámara de Comercio de Cartago |

Si alguna de estas ciudades la registra otra cámara, corríjalo. Si falta una ciudad de más de 50.000 habitantes en el Eje Cafetero, agréguela.

## 3. Lo que necesito

### 3.1 La base de datos de cada cámara (lo más importante)

Para cada cámara, busque un archivo descargable con los comerciantes o los establecimientos matriculados. Busque en:

- el sitio de la cámara: secciones de transparencia, estudios económicos o bases de datos;
- **datos.gov.co**, buscando el nombre de la cámara;
- RUES.

Para cada archivo que encuentre, deme:

- **la URL directa de descarga**, o el identificador del conjunto en datos.gov.co (por ejemplo, `pevq-v2xz`);
- su fecha de publicación y el último año de renovación que incluye;
- sus columnas: confirme si trae el **CIIU principal**, el **año de renovación**, el **estado de la matrícula**, el **municipio**, el **tamaño de la empresa** y si distingue **personas, sociedades y establecimientos**;
- cuántos registros tiene, si lo dice.

Si una cámara no publica base descargable, dígalo. En ese caso busque su informe o boletín más reciente con el número de matriculados **por código CIIU o por actividad**, y deme los números de estos códigos con su fuente:

- 1081: panaderías
- 4711: tiendas de barrio, minimercados y supermercados
- 4729: alimentos especializados, donde caen algunas naturistas
- 4773: droguerías, cosméticos y naturistas
- 5611 y 5612: restaurantes
- 5613: cafeterías
- 9602: peluquerías, barberías y spas
- 9311 y 9319: gimnasios
- 8622: odontología

### 3.2 El total de negocios de cada ciudad según el DANE

El Censo Económico Nacional Urbano 2024 publicó sus resultados por municipio. Para cada ciudad, deme:

- las unidades económicas totales, con su desglose en comercio, servicios e industria;
- el enlace al anexo o al comunicado;
- la fecha de publicación.

Si solo encuentra la cifra en prensa regional, désela marcada como prensa y con el enlace.

Para Pereira, Manizales y Armenia, deme también lo que diga la **Encuesta de Micronegocios (EMICRON)** del DANE para su área metropolitana: cuántos micronegocios hay y qué proporción no tiene registro mercantil, con su año.

### 3.3 Cómo se agrupan los dueños en cada ciudad

Para cada ciudad, deme con su canal de contacto público:

- seccionales de Fenalco;
- asociaciones de tenderos, panaderos, peluqueros y barberos, droguistas y restaurantes;
- programas de la cámara de comercio para comerciantes de barrio.

Agregue los eventos con fecha confirmada **entre enero y junio de 2027**: ferias, el Día del Tendero o capacitaciones de la cámara.

## 4. Reglas

- **Cada cifra va con su fuente, su fecha y su enlace.** Sin enlace, no va.
- **No estime, no reparta porcentajes y no proyecte ingresos.** Si un dato no existe, escriba «no encontrado» y siga.
- Distinga lo oficial (DANE, cámaras) de la prensa y de los agregadores.
- No incluya datos de personas (nombres, cédulas ni correos) aunque la base los traiga: solo la ruta al archivo.
- No investigue el gasto de los hogares ni antecedentes de programas con tenderos: ya los tenemos.

## 5. Al final

Una tabla con una fila por ciudad y estas columnas:

- cámara de comercio;
- URL o identificador de la base;
- año de renovación más reciente de la base;
- ¿trae CIIU? (sí o no);
- unidades económicas según el censo del DANE;
- gremio principal, con su contacto.
