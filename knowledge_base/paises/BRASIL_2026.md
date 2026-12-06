# Brasil — datos oficiales 2026 (Gano Excel Brasil)

> **Qué es este archivo.** La transcripción verificable del material público de
> Gano Excel Brasil. **No es copy** y no se vectoriza: es la fuente de la que salen
> el inventario, las presentaciones y las cifras del catálogo brasileño. Si un pin
> o una ficha tiene que decir una cifra de Brasil, la cifra sale de aquí.
>
> **Fuentes (leídas el 5 dic 2026):**
> - El sitio oficial, `ganoexcel.com.br`: la lista de productos (`/nuestros-productos/`),
>   la página de cada uno (`/ganocafe3en1/`, `/ganocafe-clasico/`, `/ganocafe-latte/`,
>   `/ganochocolate/`), los paquetes (`/paquetes-empresariales/`), `/descarga/` y `/contacto/`.
> - La tabla nutricional de cada producto (`wp-content/uploads/2025/10/{3EN1,CLASICO,LATTE,CHOCOLATE}.jpg`,
>   cada una enlazada desde la página de su producto) y la foto de cada caja
>   (`wp-content/uploads/2025/09/{3EN1,CLASICO,LATTE,CHOCOLATE}.png`), que trae impresa la presentación.
> - El folleto «Oportunidade de Negócio» 2026 (`wp-content/uploads/2026/10/ONE-TO-ONE-BRASIL2026-APP_2.pdf`,
>   «Folha One to one» en `/descarga/`). Es imagen: se leyó a ojo, no por OCR.
>
> Antecedente: la investigación de expansión del 12 oct 2026 (queswa.app,
> `docs/investigaciones/research_notes/Expansión internacional y plataforma única/gano_excel_16_mercados.md`)
> y el plan por fases (queswa.app, `docs/arquitectura/mercados.md` § Fase 3).

---

## 1. Lo que falta antes de publicar el catálogo

### 1.1 🔴 El precio de una caja, en reales — NO es público

Ni el sitio, ni el folleto, ni `/descarga/` publican precio por producto, al por
menor ni de distribuidor (verificado el 5 dic 2026; `/loja/`, `/tienda/` y
`/shop/` dan 404). Tampoco aparece en Mercado Livre ni en otra tienda brasileña:
lo que circula en reales es el 3-in-1 de importación con Ganoderma, que no es el
producto de Gano Brasil.

Solo lo tienen el back office brasileño (`brazil.ganoexcel.com`, con una cuenta
inscrita allá) o la filial. **El Director lo está pidiendo (5 dic 2026).** Cuando
llegue, se anota aquí con su fuente y su fecha, y de aquí lo toma el catálogo.

#### 1.1.1 🔴 El precio cambia por estado (5 dic 2026)

Fuente: un diamante de Gano Excel, amigo del Director. Mandó una captura del back
office brasileño (`brazil.ganoexcel.com`) y dos audios.

- **Gano Brasil no tiene un precio único por producto: cambia según el estado.**
  El diamante dice: «ya no manejan catálogo así, porque en todos los estados es
  de diferente precio el producto». Y también: «si las personas van a afiliarse
  por otro estado, cambia el precio».
- **Precio de São Paulo**, según la captura:
  - GanoCafé 3 em 1 Trufado, código 541;
  - «Precio al por mayor» **$115.53**, «Precio al por menor» **$115.53**;
  - se lee como **R$ 115,53** por la caja de 15 sachês.
  - La captura estaba traducida al español por Chrome; el sitio escribe «$».
- **El precio al por mayor y el al por menor son el mismo.** En Colombia y en
  Estados Unidos el socio gana la diferencia entre los dos. En Brasil, en este
  producto, no hay diferencia que ganar.
- **Por qué cambia, sin confirmar:** lo más probable es el ICMS, el impuesto de
  cada estado. **Tampoco está claro de qué depende el precio:**
  - del estado donde está inscrita la cuenta (el audio dice «afiliarse por otro
    estado»);
  - o del estado al que se envía el pedido.
- **Próximo paso:** el Director pidió al diamante el código y la contraseña de
  una cuenta de consumidor brasileña, para leer los precios desde adentro.
- **Para el catálogo:** no se puede mostrar un solo precio para todo Brasil.
  Antes de poner precios hay que saber de qué depende. Después se decide entre:
  - pedir el estado del cliente;
  - o usar el del socio, si el precio depende de su cuenta.

### 1.2 ⚠️ Cómo compra el cliente

El sitio no tiene tienda ni publica Pix, boleto o tarjeta: solo la filial
(§5). Falta saber si un cliente puede comprar directo a Gano Brasil (como en
Colombia con la cuenta del distribuidor) o solo por medio del distribuidor, y
cómo se despacha. Se pregunta junto con los precios.

### 1.3 ⚠️ El catálogo se escribe en portugués

Decisión del Director (5 dic 2026): el catálogo de Brasil va completo en
portugués, con «você». No es una traducción del «usted»: el copy se propone en
el chat y lo aprueba el Director, como en Colombia.

---

## 2. Catálogo — 4 productos (Colombia tiene 22, Estados Unidos 17)

Todos son «Trufado»: la línea se presenta «com extratos de trufas» (folleto
2026) y el ingrediente de las cuatro listas es **«trufa em pó»**. **Ningún
producto menciona el Ganoderma**, ni en la página, ni en la lista de
ingredientes, ni en el frente de la caja (§4).

| id | Nombre oficial | Presentación (caja y tabla) | Preparo (página) | Lleva azúcar |
|---|---|---|---|---|
| `3em1` | GanoCafé 3 em 1 Trufado | 15 sachês de 21 g | 1 sachê + água quente | Sí (15 g añadidos por sachê) |
| `clasico` | GanoCafé Clasico Trufado | 20 sachês de 3 g | 1 sachê + 100 ml de água quente | No |
| `latte` | GanoCafé Latte Trufado | 15 sachês de 15 g | 1 sachê + 250 ml de água quente | Sí (6,2 g añadidos) |
| `chocolate` | GanoCafé Chocolate Trufado | 12 sachês de 23 g | 1 sachê em uma caneca + água quente; «pode ser servida fria ou quente» | Sí (10 g añadidos) |

El nombre se escribe distinto en el mismo sitio («3em1», «3 em 1», «3in1»;
«Clasico», «Classic»). En la caja: «GANOCAFE 3in1 TRUFADO», «Clasico TRUFADO».
Para el catálogo: **GanoCafé 3 em 1 Trufado** y **GanoCafé Clássico Trufado**,
con tilde, como se escribe en portugués (pendiente de visto bueno del Director).

### 2.1 Ingredientes, literales

- **3 em 1:** Açúcar, creme não lácteo (xarope de glicose em pó, gordura vegetal, caseinato de sódio, antiumectante dióxido de silício, regulador de acidez hidrogenofosfato de potássio, emulsificante mono e diglicerídeos de ácidos graxos, estabilizantes diacetil tartárico e ésteres de ácidos graxos de glicerol e trifosfato pentassódico), café solúvel e trufa em pó. ALÉRGICOS: CONTÉM LEITE. PODE CONTER SOJA, CEVADA E TRIGO. CONTÉM GLÚTEN. CONTÉM LACTOSE.
- **Clasico:** Pó de café instantâneo e trufa em pó. NÃO CONTÉM GLÚTEN.
- **Latte:** Creme não lácteo (…, el mismo del 3 em 1), café solúvel, creme de espuma (xarope de glicose, óleo vegetal hidrogenado, leite em pó, regulador de acidez hidrogenofosfato de potássio, emulsificante estearoil lactato de sódio), leite em pó desnatado, trufa em pó. ALÉRGICOS: CONTÉM LEITE. PODE CONTER SOJA, TRIGO E CEVADA. CONTÉM GLÚTEN. CONTÉM LACTOSE.
- **Chocolate:** Creme não lácteo (…), cacau em pó, creme de espuma (…), leite em pó desnatado, extrato de malte, aroma artificial de baunilha e trufa em pó. ALÉRGICOS: CONTÉM LEITE E CEVADA. PODE CONTER SOJA E TRIGO. CONTÉM GLÚTEN. CONTÉM LACTOSE.

### 2.2 Por sachê (tabla nutricional)

| | kcal | Azúcares añadidos | Grasas totales | Sodio |
|---|---|---|---|---|
| 3 em 1 (21 g) | 91 | 15 g | 2,5 g | 31 mg |
| Clasico (3 g) | 11 | — («não contém quantidades significativas») | — | 4,3 mg |
| Latte (15 g) | 73 | 6,2 g | 3,2 g | 25 mg |
| Chocolate (23 g) | 114 | 10 g | 5,5 g | 57 mg |

### 2.3 Fotos

Las de las cajas del sitio oficial, en `public/productos/brasil/` (`3em1.png`,
`clasico.png`, `latte.png`, `chocolate.png`), reducidas a 640 px de alto.

---

## 3. Paquetes ESP y puntos

### 3.1 Precio (folleto 2026, «Como começar?»)

| | Precio |
|---|---|
| ESP 3 | R$ 6.000 |
| ESP 2 | R$ 3.000 |
| ESP 1 | R$ 1.200 |
| Kit Inicial | (*) — el folleto no da cifra |
| Consumidor Inteligente | «5 caixas (pelo menos 50 PV)» |

### 3.2 Contenido (página `/paquetes-empresariales/`)

La página trae **dos versiones de cada paquete, con cantidades distintas**
(imágenes `4.-ESP-N_N.jpg` y `4.-fondo-ESP-N.jpg`). No se cita ninguna hasta
que la filial confirme la vigente:

| | Versión A | Versión B |
|---|---|---|
| ESP-3 | 15 3em1 · 15 Clasico · 5 Latte · Kit de negócios | 15 3em1 · 15 Clasico · Latte (sin cantidad) · Kit |
| ESP-2 | 8 3em1 · 6 Clasico · 3 Latte · Kit | 7 3em1 · 5 Clasico · 3 Latte · Kit |
| ESP-1 | 3 3em1 · 3 Clasico · 1 Latte · Kit | 3 3em1 · 2 Clasico · 1 Latte · Kit |

### 3.3 Puntos

El único dato por caja es el del ejemplo del folleto: **Ganocafé Clasico
Trufado = 52,5 PV · 46,5 CV**. Los demás productos no tienen PV publicado. La
compra mínima para estar activo es 50 PV; «ativo com 100 PV» duplica el GEN5.

### 3.4 El plan es el global

GEN5 por paquete (GEN 1: R$ 900 / 450 / 150 por ESP 3 / 2 / 1), Binario por
consumo recurrente (17 % el ESP 3, 16 % el ESP 2, 10 % el Kit Inicial la primera
vez; GCV), pagado en dólares y convertido a reales (el ejemplo del folleto usa
US$ 1 = R$ 6). El folleto trae «Rendimentos estimados» (R$ 28.650): son ejemplos
de ingreso, **no se citan** (sin promesas de ingreso). Su nota legal, literal:
«A Gano Excel não garante nem promete níveis de renda; estes dependem unicamente
do desempenho de vendas do Vendedor Independente/de Rede relacionado que usa
produtos comercializados pela Gano Excel que geram Volume Comissionável (CV).»

---

## 4. Lo que se puede decir

### 4.1 🔴 Sin declaraciones de salud, y sin el Ganoderma

- Gano Brasil no nombra el Ganoderma en sus productos: **el catálogo tampoco**.
  La línea es «trufada»; «trufa em pó» es el ingrediente.
- El material de Gano Brasil trae frases que **no se importan**: «oferece uma
  ampla variedade de benefícios à saúde», «adequado para pessoas com obesidade,
  pessoas em dieta» (Clasico), «para melhorar o seu humor» (Chocolate), «o
  mantém com energia» (Clasico), «proporcionar bem-estar todos os dias» (3 em 1).
- Antecedente: en 2025 Anvisa prohibió el café «Fellow Criativo» (Cafellow) por
  llevar extracto de un hongo no evaluado como alimento y prometer «controle de
  insulina» y «redução do colesterol»; volvió al mercado reformulado
  ([Gazeta SP](https://www.gazetasp.com.br/cotidiano/anvisa-suspende-venda-de-cafe-com-cogumelo-e-rotulo-confuso/1165863/),
  [NSC Total](https://www.nsctotal.com.br/cotidiano/cafe-com-extrato-de-cogumelo-barrado-pela-anvisa-volta-ao-mercado-veja-o-que-se-sabe)).
  La notificación de cada producto ante Anvisa sigue sin confirmar (pendiente
  de mercados.md).
- Se vende por lo que sí es: el sabor, el aroma, la presentación y el momento,
  igual que en Colombia y Estados Unidos.

### 4.2 Lo que sí se puede usar (datos de la caja y la página)

- Clasico: sin azúcar añadido, sin gluten, 11 kcal por sachê.
- Chocolate: se toma frío o caliente; lleva malta y vainilla.
- Latte: café con leche, «ligeiramente cremoso».
- 3 em 1: café, creme e açúcar en un sachê; café arábica (página: «os melhores grãos de café arábica»).
- La trufa, como la presenta Gano Brasil: «as trufas são cogumelos comestíveis
  reconhecidos mundialmente como uma iguaria de alto valor» (folleto).

### 4.2.1 La trufa en el sitio de Gano Brasil (leído completo el 5 dic 2026)

El sitio tiene 20 páginas (`/wp-json/wp/v2/pages`). La trufa es la protagonista
de los productos; el Ganoderma queda solo en la historia de la empresa.

- **En los productos, solo la trufa.** Las cuatro fichas y las cuatro listas de
  ingredientes dicen «trufa em pó». Ningún producto dice Ganoderma.
- **La página «Trufa»** (su dirección es `/ganoderma-lucidum/`) dice: «As trufas
  são cogumelos comestíveis considerados em todo o mundo como uma iguaria
  altamente valorizada. Existem mais de cem tipos diferentes de espécies de
  trufas […] apreciadas internacionalmente como alimentos valiosos devido ao seu
  sabor característico e aromas exclusivos.» y «A principal razão pela qual são
  consumidos é por causa dos seus maravilhosos sabores e aromas quando combinados
  com outros alimentos.» **No dice qué especie de trufa usan ni de dónde viene.**
- **Abajo, en la misma página, va un texto del Ganoderma** con declaraciones de
  salud («desintoxicar», «sistema imunológico», «analgésicas»). Ese texto **no
  se usa**.
- **En la historia de la empresa** («Suporte Científico», «Objetivo
  corporativo», «Visão») aparecen el micólogo Leow Soon Seng, las plantaciones
  de Kedah y «produtos à base de trufas e Ganoderma». Es la empresa, no el
  producto. «Objetivo corporativo» dice que las trufas se cultivan «nas
  plantações de nossa sede na Malásia»: es el único dato de origen, y es
  institucional, así que no se usa como dato del producto sin confirmarlo.
- **Las frases de sabor que sí se pueden tomar**, porque hablan del gusto:
  - «nossa exclusiva trufa» (3 em 1);
  - «um toque de trufa para tornar o café particularmente aromático, oferecendo
    incríveis sabores complementares ao café» (Latte);
  - «rico e sofisticado […] ligeiramente cremoso» (Latte);
  - «harmonia de aroma e sabor mais suave e especial» (3 em 1);
  - «pode ser servida fria ou quente» (Chocolate).
- **Por qué la trufa y no el Ganoderma no está confirmado.** La explicación más
  probable es la regulación de Anvisa: un hongo que no está evaluado como
  alimento no se puede vender en una bebida (el caso Fellow, §4.1), y la trufa
  es un hongo comestible de cocina. Las únicas decisiones de Anvisa que nombran
  el Ganoderma
  ([SEI 3505290](https://bibliotecadigital.anvisa.gov.br/jspui/bitstream/anvisa/19780/1/SEI_3505290_Decisao.pdf),
  [SEI 3453582](https://bibliotecadigital.anvisa.gov.br/jspui/bitstream/anvisa/19807/1/SEI_3453582_Decisao.pdf))
  multan la publicidad de cápsulas chinas sin registro; no prohíben el
  ingrediente. **Se le pregunta a la filial.**

### 4.2.2 Decisiones del texto en portugués (5 dic 2026)

El Director no lee portugués y dejó el texto a criterio de Claude («aquí tú
decides según el contexto que hemos trabajado»). Se decidió:

- **«Clássico», con tilde**, como se escribe en portugués. La caja y el sitio
  dicen «Clasico», en español.
- **La trufa es la protagonista**: va en el título de cada pieza
  («SUA MANHÃ COM SABOR DE TRUFA», «SEU CAFÉ PRETO, COM TRUFA», «SUA PAUSA COM
  SABOR DE TRUFA», «SEU CHOCOLATE, COM TRUFA») y en «lo que tienen en común».
- **Se aclara una vez que no es el bombón**: en «lo que tienen en común» y en
  una pregunta («É trufa de chocolate?»). En las piezas no se aclara.
- **Sin leyenda en la ficha**: la del folleto habla de «suplementos
  alimentares», y los cuatro productos son bebidas; ponerla los presentaría
  como suplementos. Las piezas tampoco la llevan mientras no haya un suplemento
  en el catálogo.
- **No se escribe «o mais pedido»**: no hay dato de Brasil que lo respalde.
- **No se promete despacho de Gano Excel**: el pago y la entrega «vocês
  combinam» con el distribuidor, hasta saber cómo compra el cliente (§1.2).

El catálogo está en `src/app/productos/catalogo-brasil.ts` y se abre con
`/productos/{slug}?pais=br`. Ningún socio lo ve por su inscripción hasta que
`paisCatalogo` mapee 'BR'. Antes de eso faltan los precios, y que el canal de
WhatsApp (`src/lib/wa-pedido.ts`) conozca los productos de Brasil. Mientras
tanto, el pedido no sale por WhatsApp: si saliera, el canal leería el «3 em 1»
como el 3 en 1 de Colombia, con su precio en pesos.

### 4.3 La leyenda

El folleto imprime: **«Nossos suplementos alimentares não são medicamentos e
não substituem uma dieta balanceada.»** Es la candidata a la leyenda de la
ficha y de las piezas de Brasil (el equivalente de la del INVIMA), pendiente de
decisión del Director.

---

## 5. La filial

GANO EXCEL COMERCIO DE ALIMENTOS LTDA · CNPJ 26.509.923/0001-67 · Av. Rebouças,
2455, Pinheiros, São Paulo/SP, CEP 05401-300 · Fone +55 11 3145-2250 ·
WhatsApp +55 11 93738-7333 · sac@ganoexcel.com.br · lunes a viernes 09:00–18:00,
sábado 09:00–13:00. Folleto: «Presença no Brasil desde 2025».

En `/descarga/` además: Calendário de Compras 2026, Contrato de Afiliação,
logotipo de Distribuidor Independente y «Oportunidade distribuidor independente»
(PDF de marzo 2026, sin leer).
