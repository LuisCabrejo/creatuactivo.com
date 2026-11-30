# Arquitectura del reel de 45-60 segundos: retención, cierre que provoca pedir y voz (incluida la sintética)

Notas de investigación, 28 nov 2026. Etiquetas por hallazgo: **[OFICIAL]** = dicho por la plataforma · **[INDUSTRIA]** = dataset o blog de proveedor · **[PARES]** = revisado por pares · **[SECUNDARIO]** = reporte de prensa o agregador sobre un dato primario no consultado. **[ANTIGUO]** = anterior a 2024, posiblemente desactualizado. Confianza: alta / media / baja.

Advertencia general: casi todos los «benchmarks» de retención que circulan en 2025-2026 son de blogs de herramientas, definen las métricas de forma distinta y no son comparables entre sí. Meta, TikTok y YouTube no publican curvas de retención de referencia. Lo más sólido que hay son (a) las declaraciones de qué señales pesan, (b) un estudio de Emplifi de 2026 con 10.110 Reels y (c) la literatura revisada por pares sobre voz, ritmo y divulgación de IA.

---

## 1. ¿Qué dicen los datos 2025-2026 sobre retención y qué señales ordenan la distribución en Reels, TikTok y Shorts?

### Takeaway
En Instagram, Mosseri nombró en enero de 2025 tres señales: **tiempo de visualización, «me gusta» por alcance y envíos por alcance**, con los envíos un poco más importantes para quien no lo sigue (es decir, para el alcance nuevo). No existe un benchmark oficial de retención: los de la industria ubican la retención a 3 segundos alrededor del 50-58 % y la finalización de un video corto en 18-24 %, con confianza baja. El dato de campo propio (la mitad se va antes del primer cuarto de un video de 4 minutos) es coherente con la caída temprana y fuerte que describen todas las fuentes.

### Cited Findings
**Instagram / Meta**
- [OFICIAL vía SECUNDARIO · confianza media-alta] En enero de 2025 Mosseri nombró como las tres señales más importantes el tiempo de visualización, los «me gusta» y los envíos, y aconsejó seguir en Insights el tiempo promedio de visualización, los «me gusta» por alcance y los envíos por alcance. Varias fuentes coinciden en la misma formulación; una fecha la cita el 22 de enero de 2025 — [PostInstantly](https://postinstantly.com/guides/instagram-algorithm); [Reeldrop](https://www.reeldrop.io/blog/instagram-reels-algorithm/). No pude abrir el video original de Mosseri: la cita es de segunda mano, pero consistente entre fuentes.
- [OFICIAL vía SECUNDARIO · media] Los «me gusta» pesan *un poco* más con seguidores y los envíos *un poco* más con no seguidores; Mosseri no ordenó las tres señales entre sí — [Blck Alpaca](https://blckalpaca.at/en/knowledge-base/social-media/social-media-algorithms-distribution/instagram-algorithm-2026); [Alxo, «signals on the record»](https://alxo.ae/whats-on/instagram-ranking-2026-signals-on-the-record/).
- [Mito documentado · confianza alta en que NO es oficial] La afirmación repetida de que un envío vale «3 a 5 veces» un «me gusta» no tiene origen nombrado; Mosseri dijo «ligeramente», no un múltiplo. Tampoco son oficiales: «los guardados valen 3 veces», «los comentarios son la señal más importante» ni «el tiempo de visualización es el factor número uno» — [Reeldrop](https://www.reeldrop.io/blog/instagram-reels-algorithm/); [Alxo](https://alxo.ae/whats-on/instagram-ranking-2026-signals-on-the-record/).
- [OFICIAL vía SECUNDARIO · media] Mayo de 2024: según Mosseri, los envíos se correlacionan con el alcance más que cualquier otra cosa, y las tasas importan más que los conteos. Mayo de 2026: un post se juzga por su tasa de interacción entre quienes lo vieron — [Alxo](https://alxo.ae/whats-on/instagram-ranking-2026-signals-on-the-record/).
- [SECUNDARIO · baja] Una sola fuente reporta un comentario de Mosseri del 23 de octubre de 2026 según el cual los envíos pesan más que los comentarios; no está confirmado en ninguna otra — [ZoomSphere](https://www.zoomsphere.com/blog/instagram-algorithm-2026-what-actually-gets-reach).
- [OFICIAL · alta · ANTIGUO, mayo 2023] «Instagram Ranking Explained» (Mosseri, 31 may 2023): para Reels, las predicciones más importantes son «qué tan probable es que comparta un reel, que lo vea completo, que le dé me gusta y que vaya a la página del audio». Se reduce la visibilidad de reels de baja resolución, con marca de agua o ya publicados — [Instagram](https://about.instagram.com/blog/announcements/instagram-ranking-explained).
- [OFICIAL vía SECUNDARIO · media] Diciembre de 2024: lanzamiento de *Trial Reels*, que van primero a no seguidores. Agosto de 2024: «Views» pasa a ser la medida principal, con repeticiones incluidas. Abril de 2026: Insights agrega tasa de envío (*share rate*), tasa de salto (*skip rate*) y vistas en el tiempo. Las tarjetas de sistema de Meta (2023 en adelante) describen que Reels puntúa unos 100 candidatos para elegir el siguiente — [Alxo](https://alxo.ae/whats-on/instagram-ranking-2026-signals-on-the-record/).

**TikTok**
- [OFICIAL · alta · ANTIGUO, jun 2020] «Si un usuario termina de ver un video más largo de principio a fin» recibe más peso que los indicadores débiles; «ni el número de seguidores ni el historial de videos exitosos son factores directos» — [TikTok Newsroom](https://newsroom.tiktok.com/en-us/how-tiktok-recommends-videos-for-you). No encontré una actualización oficial 2025-2026 que la reemplace.
- [INDUSTRIA · baja] El programa Creator Rewards se enfoca en videos originales de más de un minuto y paga por vista calificada (el pago por mil que circula es una estimación de terceros) — [Daily Dot](https://www.dailydot.com/passionfruit/tiktok-creator-rewards-program). La página oficial de soporte no cargó.
- [INDUSTRIA · baja] Que la repetición (*rewatch*) y el bucle impulsan distribución es afirmación de blogs; TikTok nunca publicó valores por interacción — [Async](https://async.com/blog/how-does-the-tiktok-algorithm-work/); [VEED](https://www.veed.io/learn/reverse-engineering-how-tiktok-algorithm-works).

**YouTube Shorts**
- [OFICIAL vía PRENSA · alta] Desde el 31 de marzo de 2025, una «vista» de Shorts se cuenta cada vez que el video empieza o se repite, sin tiempo mínimo. La definición anterior pasó a llamarse **«vistas con interacción» (*engaged views*)**, que es la que rige la monetización y la elegibilidad del YPP; solo se ve en el modo avanzado de Analytics — [TechCrunch](https://techcrunch.com/2025/03/26/youtube-is-changing-how-youtube-shorts-views-are-counted); [Search Engine Journal](https://www.searchenginejournal.com/youtube-changes-shorts-view-counts-no-change-to-monetization/543005/).
- [SECUNDARIO · baja] Una sola fuente dice que desde el 24 de agosto de 2026 YouTube cuenta una vista pública desde el primer fotograma; no verificado en documentación oficial — [vidIQ](https://vidiq.com/blog/post/youtube-view-count-update/).

**Benchmarks de retención (todos INDUSTRIA, confianza baja)**
- Retención a 3 s promedio 50-58 % (los mejores, 60-70 %), retención a la mitad 35-42 %, finalización 18-24 %; benchmark general de video corto, no específico de Reels — [Grow-it](https://www.grow-it.se/en/resources/short-form-video-retention-benchmarks).
- Muestra de 1.000 reels (marzo 2026): mediana de ~54 % de retención a los 3 s en los reels que «pasaron» contra ~28 % en los que fallaron — [Creator Lane](https://creatorlanehq.com/blog/the-second-line-why-reels-die-at-three-seconds-2026).
- Meta no publica ningún benchmark oficial de retención a 3 s ni de porcentaje visto; la *tasa de salto* (abandono en los primeros 3 s) se confunde a menudo con la retención a 3 s — [Retensis](https://retensis.com/blog/instagram-reels-skip-rate-benchmarks-2026); [Alxo](https://alxo.ae/whats-on/instagram-ranking-2026-signals-on-the-record/).

**Primeros segundos (datos con muestra)**
- [INDUSTRIA · media-alta, mar 2026] Emplifi, 10.110 Reels de Facebook de 704 páginas de marca: con **voz humana en los primeros 3 s**, la retención a 10 s sube «casi 25 %» frente a solo música, la tasa de interacción es 5,6 % mayor y hay más reproducción con sonido. Con **una persona en pantalla al menos 1 s dentro de los primeros 3 s**, la retención a 10 s sube ~10 %, pero las vistas a 30 s bajan 2,4 %. Los videos verticales tienen 20,9 % más alcance — [Social Media Today](https://socialmediatoday.com/news/human-speech-and-presence-help-drive-reels-engagement/815381); [Emplifi](https://emplifi.io/resources/facebook-reels-data/). Ojo: es Facebook, cuentas de marca, y no distingue voz humana de voz sintética.
- [OFICIAL vía SECUNDARIO · media] Según consejos de Meta para anunciantes, mostrar la marca y el mensaje principal en los primeros 5 s hace a un creativo 1,7 veces más probable de quedar en el 20 % superior de intención de compra — [Social Media Today (resumen del buscador; la página no abrió)](https://www.socialmediatoday.com/news/meta-shares-reels-tips-for-marketers/806808/).

### Inferences
- El reel debe optimizarse para **envíos por alcance** además de tiempo de visualización: es la señal que más se asocia con llegar a no seguidores, que es el público de este reel. Un envío también es, en sí mismo, el gesto de «quiero que alguien más vea esto», que está más cerca del «ajá» que un «me gusta».
- La caída del video de 4 minutos (la mitad se va antes del minuto) sugiere que el primer 25 % concentra el abandono; trasladado a 60 s, el tramo crítico es 0-15 s, con el control en los 3 s y los 10 s (el punto que midió Emplifi).
- En YouTube, la razón *vistas con interacción / vistas* es ahora un indicador gratuito de la calidad del gancho, porque las «vistas» cuentan hasta los arranques de un fotograma.
- *Trial Reels* (a no seguidores) es el banco de pruebas natural para comparar dos ganchos del mismo reel sin quemar la audiencia propia.

### Gaps
- No encontré ningún benchmark oficial de Meta, TikTok o YouTube para la retención de videos de 45-60 s, ni curvas promedio por duración. Las cifras de industria no definen igual sus métricas.
- No pude abrir la fuente primaria de la declaración de enero de 2025 (video de Mosseri) ni la de abril de 2026 sobre Insights.
- No verifiqué el cambio a Reels de hasta 3 minutos ni su efecto en la distribución de videos de 60 s.
- No hay datos públicos de retención segmentados para audiencias hispanas o de 30-55 años.

---

## 2. Re-ganchos a mitad del video, bucles abiertos, finales en bucle e «interrupciones de patrón cada N segundos»: ¿práctica o evidencia?

### Takeaway
La evidencia revisada por pares confirma que un corte de escena captura la atención por un instante (menos de un segundo) y que guía mejor la atención cuando la imagen es simple; **no existe evidencia de un intervalo óptimo** («un corte cada 2-4 s» es heurística de industria). El bucle tiene datos a favor solo en videos de hasta 7 s; en 60 s no hay evidencia de que convenga sacrificar el cierre por un bucle.

### Cited Findings
- [PARES · media-alta, 2025] Con seguimiento ocular, los videos guían mejor la atención cuando la imagen es relativamente simple y cuando tienen más cortes; la sincronía de la atención sube unos dos tercios de segundo después de un corte, lo que sugiere un impulso breve — [Journal of the Academy of Marketing Science, «The dynamic effects of visual complexity and scene cuts on viewer attention»](https://link.springer.com/article/10.1007/s11747-025-01137-x). Mide atención, no retención ni persuasión.
- [PARES · media, 2022] Los cortes de continuidad pasan inadvertidos entre un cuarto y un tercio de las veces; los cortes pueden capturar la atención temporalmente y **perturbar el procesamiento y la codificación** de la información — [Scientific Reports](https://www.nature.com/articles/s41598-022-23992-2).
- [PARES · media · ANTIGUO, 2018] Los cortes reducen el parpadeo en el segundo siguiente; muchos no se perciben conscientemente. Audiovisuales caóticos y rápidos amplían el foco atencional pero reducen el procesamiento consciente — [Neuroscience / ScienceDirect](https://www.sciencedirect.com/science/article/abs/pii/S0306452218306882).
- [INDUSTRIA · baja] «Los Shorts de alto rendimiento promedian un corte cada 2-4 s»: afirmación de blog sin datos verificables — [OpusClip](https://www.opus.pro/blog/ideal-youtube-shorts-length-format-retention).
- [INDUSTRIA · media-alta, mar 2026] El bucle da una ventaja clara solo en microvideos de hasta 7 s: repeticiones +18,7 % e interacción +16,1 % — [Social Media Today / Emplifi](https://socialmediatoday.com/news/human-speech-and-presence-help-drive-reels-engagement/815381).
- [OFICIAL · alta · ANTIGUO, 2023] En Instagram, «ver el reel completo» es una de las predicciones principales — [Instagram](https://about.instagram.com/blog/announcements/instagram-ranking-explained). En TikTok, terminar un video largo es señal fuerte — [TikTok Newsroom, 2020](https://newsroom.tiktok.com/en-us/how-tiktok-recommends-videos-for-you).

### Inferences
- Un cambio visual cada pocos segundos sostiene la atención, pero el corte cuesta procesamiento. Para un reel que busca un «ajá» (que exige procesar), conviene **mover la imagen dentro de una escena simple** (un elemento que aparece, se arma o cambia de lugar) más que encadenar cortes duros, y **no cortar en el segundo del insight**: ahí la imagen se queda quieta y la voz respira.
- El «re-gancho» que tiene más sustento no es visual sino de expectativa: anunciar lo que viene (la promesa) y cumplirlo por tramos. Los momentos naturales son ~10-15 s (fin del primer cuarto, donde se cae la mitad en el dato de campo) y ~30 s.
- En 60 s, el bucle perfecto (la última frase empalma con la primera) es opcional y secundario: si compite con el cierre que invita a escribir, gana el cierre, porque el objetivo es la acción y el bucle solo tiene evidencia en ≤7 s.

### Gaps
- No encontré ningún estudio revisado por pares sobre re-ganchos a los 15 o 30 s, ni sobre bucles en videos de 45-60 s.
- No hay datos públicos que vinculen una frecuencia de corte con retención en Reels, TikTok o Shorts.

---

## 3. Cierres que producen acción (escribir, abrir el enlace) y no solo «me gusta»; ¿cerrar la brecha de curiosidad o dejarla abierta?

### Takeaway
La evidencia más consistente sobre la brecha de curiosidad es **negativa para el truco**: los titulares tipo *clickbait* reducen la credibilidad de la fuente y su efecto sobre la curiosidad o los clics no se sostiene en experimentos. Para una marca que vive de la confianza, conviene **entregar el «ajá» completo dentro del reel y abrir una segunda brecha, honesta y específica** (el «cómo se arma el suyo»), que solo se cierra pidiendo. No encontré estudios rigurosos sobre CTA por mensaje directo; lo que hay es la señal oficial de Instagram de que los envíos importan.

### Cited Findings
- [PARES · media-alta, 2021] Con contenido controlado, los titulares *clickbait* reducen significativamente la credibilidad de la noticia — [Penn State, CHI 2021](https://pike.psu.edu/publications/chi21.pdf).
- [PARES · media] En tres estudios (experimentos y análisis con clasificadores), el *clickbait* **no generó más curiosidad** que los titulares normales; los detectores de *clickbait* coincidieron apenas el 47 % de las veces. Los autores advierten que el laboratorio podría subestimar el efecto — [Penn State, «Does clickbait actually attract more clicks?»](https://pure.psu.edu/en/publications/does-clickbait-actually-atract-more-clicks-three-clickbait-studie/).
- [PARES · media] Un estudio controlado sobre compartir encontró que el *clickbait* lleva a inferir intención manipuladora y a desacreditar a la fuente (*source derogation*), lo que puede ir contra la viralidad — reportado entre los resultados de [PMC 8799425](https://pmc.ncbi.nlm.nih.gov/articles/PMC8799425) (atribución exacta de este hallazgo a ese artículo no verificada).
- [INDUSTRIA/TESIS · baja] Los titulares sin exageración se perciben más creíbles que los exagerados, aunque la exageración despierta curiosidad — [Tesis, Radboud](https://theses.ubn.ru.nl/items/b23014b5-038c-4de1-a4e4-4ccd33cfed82/full).
- [OFICIAL vía SECUNDARIO · media-alta] En Instagram, los envíos por alcance son una de las tres señales nombradas y pesan un poco más con no seguidores — [Blck Alpaca](https://blckalpaca.at/en/knowledge-base/social-media/social-media-algorithms-distribution/instagram-algorithm-2026); en 2023, «compartir el reel» encabezaba las predicciones de Reels — [Instagram](https://about.instagram.com/blog/announcements/instagram-ranking-explained).
- [OFICIAL vía SECUNDARIO · media] Meta aconseja poner marca y mensaje principal en los primeros 5 s (1,7 veces más probable de quedar en el 20 % superior de intención de compra) — [Social Media Today (resumen)](https://www.socialmediatoday.com/news/meta-shares-reels-tips-for-marketers/806808/). Es decir, la marca no se guarda para el final.

### Inferences
- **Cerrar a medias, de forma explícita:** el reel cierra la brecha del «qué» (el ajá: ser dueño de un sistema de distribución que se apoya en tres piezas que ya existen) y abre la del «cómo» y «para usted» (cómo se arma el suyo), que es real, específica y verificable al pedirla. Así se evita la penalización de credibilidad del *clickbait* (prometer y no entregar) y queda una razón concreta para escribir. Esto matiza la versión general de Loewenstein que ya investigaron: la brecha funciona, pero si el espectador siente que se le retuvo el contenido a propósito, castiga a la fuente.
- **Una sola acción, nombrada con su verbo y su destino** (escriba a Queswa en WhatsApp / abra el enlace / pida el video completo). Elegir una por reel según el objetivo de esa pieza. Pedir dos cosas (sígame *y* escríbame *y* compártalo) diluye.
- **El envío y la acción no compiten si el cierre hace las dos cosas sin pedir dos:** la frase final puede ser una idea que dan ganas de mandarle a alguien (la frase de identidad, o una línea de reconocimiento como «le pasa igual al que gana dos millones y al que gana más de veinte»), seguida de la única instrucción de acción. La frase genera el envío; la instrucción genera el mensaje.
- El cierre no debe usar urgencia falsa ni escasez fabricada (contradice el registro «Quiet Luxury» y la credibilidad); la razón para escribir es la curiosidad específica, no el reloj.

### Gaps
- No encontré estudios revisados por pares ni datos oficiales sobre CTA por mensaje directo («escriba la palabra X») contra CTA a enlace en Reels; las cifras de conversión que circulan sobre «comenta X y te mando el enlace» son de proveedores de automatización y no las verifiqué.
- No encontré investigación 2025-2026 que mida directamente «cerrar la brecha completa vs dejarla abierta» en video corto.
- No busqué ni verifiqué la literatura de un solo CTA (sobrecarga de opciones) para este formato; la recomendación de una sola acción es inferencia.

---

## 4. La narración: velocidad del habla, pausas y silencio, música y subtítulos (sonido apagado)

### Takeaway
Hablar rápido tiende a aumentar la credibilidad percibida, pero **reduce el escrutinio de los argumentos**: la gente distingue menos un argumento fuerte de uno débil. Un reel que busca que el espectador descubra algo necesita procesamiento, así que conviene un ritmo ágil y natural con pausas en el insight, no velocidad máxima. El español se habla con más sílabas por segundo que el inglés (7,82 contra 6,19 en lectura), con una tasa de información similar. La voz humana en los primeros 3 s le gana a la sola música en retención; la cifra del «85 % sin sonido» es antigua y no aplica a Reels, que se ven mayoritariamente con sonido (dato no verificado en fuente primaria de Meta).

### Cited Findings
**Velocidad**
- [PARES · alta · ANTIGUO, 1976] Miller, Maruyama, Beaber y Valone, «Speed of speech and persuasion»: la velocidad del habla funciona como señal general de credibilidad; hablar más rápido aumenta la persuasión, sin apoyo para explicaciones por procesamiento — [resumen vía Typeset](https://typeset.io/pdf/speed-of-speech-and-persuasion-48bx24hl8s.pdf).
- [PARES · alta · ANTIGUO, 1995] Smith y Shaffer, *Personality and Social Psychology Bulletin*: habla moderada (180 palabras por minuto) contra rápida (220 ppm, en inglés). El habla rápida redujo la diferencia de persuasión entre argumentos fuertes y débiles (menos elaboración del mensaje, coherente con el Modelo de Probabilidad de Elaboración) — [CiNii](https://cir.nii.ac.jp/crid/1363670321183928320).
- [SECUNDARIO · baja] Un resumen divulgativo atribuye a Smith y Shaffer (1991) que la velocidad ayuda cuando el mensaje va contra la actitud del oyente (impide contraargumentar) y perjudica cuando va a favor — [Spring.org.uk](https://www.spring.org.uk/persuasion). No verificado en el artículo original.
- [PARES · media, 2024] Una revisión en el *Journal of Nonverbal Behavior* describe el cuadro como mixto: algunos estudios hallan ventaja persuasiva del habla rápida y otros no — [Springer](https://link.springer.com/article/10.1007/s10919-024-00477-6) (texto completo no accesible; dato del resumen del buscador). También existe una crítica temprana al efecto — [Universidad de Arizona](https://experts.arizona.edu/en/publications/talking-fast-and-changing-attitudes-a-critique-and-clarification/).
- [PARES · alta · ANTIGUO, 2011] Pellegrino, Coupé y Marsico (*Language*, 87(3), 2011), tabla 1, texto leído: **español 7,82 sílabas/s (± 0,16)**, inglés 6,19, francés 7,18, italiano 6,99, alemán 5,97, japonés 7,84, mandarín 5,18. El español compensa con baja densidad de información por sílaba (0,63 contra 0,91 del inglés), y la tasa de información queda parecida (0,98 contra 1,08, referencia vietnamita = 1) — [Pellegrino et al. 2011, PDF](https://www.gwern.net/doc/cs/algorithm/information/2011-pellegrino.pdf). El seguimiento de 2019 con 17 idiomas estima unos 39 bits/s comunes — [CNRS](https://www.cnrs.fr/en/press/similar-information-rates-across-languages-despite-divergent-speech-rates); [Language Log](https://languagelog.ldc.upenn.edu/nll/?p=44386).

**Pausas y silencio**
- [PARES/WORKING PAPER · baja-media] En cientos de llamadas de servicio al cliente, los empleados que pausan con más frecuencia son percibidos más favorablemente, por vía de obtener asentimiento del cliente; el mismo texto reconoce que pausar mucho se ha asociado a menor persuasión y competencia — [Wharton, «The Power of Pausing»](https://faculty.wharton.upenn.edu/wp-content/uploads/2016/11/The-Power-of-Pausing-2.15.docx).
- [PARES · media, 2023] Las pausas silenciosas afectan la credibilidad y la fluidez percibidas de forma distinta según la tarea del oyente (foco en contenido o en estilo) — [Cambridge Core, «Task-dependent consequences of disfluency»](https://www.cambridge.org/core/product/24E2657CBFAEAE3A2BC7A2493983732F/core-reader).
- [PARES · baja · ANTIGUO] En un estudio antiguo, las pausas llenas («eh») dejaron mejor impresión que las silenciosas, y no pausar fue lo mejor — [Springer](https://link.springer.com/article/10.1007/BF02175503).
- [SECUNDARIO · baja · ANTIGUO, ~2011] Un reportaje de *Time* sobre un estudio de entrevistadores telefónicos describe que unas 4-5 pausas por minuto sonaban más creíbles que el habla perfectamente fluida — [Time Healthland](https://healthland.time.com/?p=33737) (la página no abrió; dato del resumen).

**Música**
- [INDUSTRIA · media-alta, mar 2026] La voz humana en los primeros 3 s le gana a la sola música: retención a 10 s casi +25 %, interacción +5,6 % — [Social Media Today / Emplifi](https://socialmediatoday.com/news/human-speech-and-presence-help-drive-reels-engagement/815381).
- [PARES · media] *Journal of Advertising Research*: 26.025 anuncios en video y tres experimentos. La música rápida aumenta la intención de compra en anuncios con **enfoque de promoción** (ganar, aspirar) y no tiene efecto en anuncios con **enfoque de prevención** (evitar una pérdida); el mecanismo es la presión de tiempo y el procesamiento heurístico, **no la activación** — [ARF / JAR](https://thearf.org/access-knowledge-2/publications/journal-of-advertising-research/when-fast-music-makes-ads-more-persuasive-and-when-it-doesnt/) (fecha exacta no verificada).
- [PARES · baja-media, 2022] En clips de cine con EEG, la presencia de música aumentó la atención, pero el tempo no hizo diferencia — [Frontiers in Psychology](https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2022.933497/pdf).
- [PARES · baja, 2021] En anuncios deportivos, el grupo con música de fondo mostró más activación emocional, atención, actitud hacia la marca e intención de compra que el grupo sin música (muestra pequeña, EEG) — [Texas A&M](https://stories.tamu.edu/?p=301024).

**Subtítulos y sonido**
- [INDUSTRIA · baja] Que el 80-85 % de los Reels se vea **con** sonido circula atribuido a datos internos de Instagram/Meta, sin publicación primaria localizada — [Adam Connell](https://adamconnell.me/instagram-reels-statistics/); [Voxbooster](https://voxbooster.com/blog/instagram-reels-statistics-2026).
- [INDUSTRIA · baja · probablemente ANTIGUO] La cifra opuesta, «más del 85 % del video social se ve sin audio», se sigue citando sin fuente primaria verificable — [OpusClip](https://www.opus.pro/blog/facebook-reels-caption-subtitle-best-practices); su origen probable es un reportaje de 2016 sobre el video de Facebook — [Digiday](https://digiday.com/media/silent-world-facebook-video/) (no lo abrí). No aplica a Reels de 2026.
- [OFICIAL vía SECUNDARIO · media] La guía de Meta citada por agencias: preparar el creativo para verse sin sonido con subtítulos y, a la vez, llevar voz o audio para quien lo oye — [Quickframe](https://quickframe.mountain.com/meta-platform-expert/). Los textos sobre la imagen dan «mejoras modestas» de interacción — [Social Media Today / Emplifi](https://socialmediatoday.com/news/human-speech-and-presence-help-drive-reels-engagement/815381).

### Inferences
- **Ritmo:** apuntar a un ritmo ágil de conversación, no a velocidad de locutor publicitario. La velocidad suma credibilidad, pero un insight necesita que el espectador procese, y la velocidad le quita procesamiento (Smith y Shaffer). Como referencia práctica: si 180 ppm era el ritmo «moderado» en inglés, 60 s dan como mucho unas 150-170 palabras habladas; restando pausas y el cierre, el guion queda en unas **130-150 palabras** (estimación propia, a validar con la duración real que entregue ElevenLabs). En español, la medida más estable es sílabas por segundo: la lectura natural ronda 7,8 sílabas/s, así que una narración que se sostenga cerca o algo por debajo de ese valor suena natural, y una muy por encima suena a anuncio.
- **La pausa como recurso:** una pausa breve (medio segundo a un segundo) **antes** de la palabra que lleva el insight, y otra **después** de la pregunta que el espectador debe contestarse por dentro. Las pausas moderadas ayudan; las largas o frecuentes restan competencia. Dos o tres pausas marcadas en 60 s es coherente con la evidencia; el silencio total con imagen quieta, solo en el «ajá».
- **Música:** debajo de la voz, nunca en su lugar, y nunca abriendo los primeros 3 s sin voz. El tempo rápido ayuda en los tramos de aspiración (enfoque de promoción) pero por vía heurística, que no es lo que busca el «ajá». Propuesta: tempo moderado y constante, un cambio de textura (no de volumen) en el insight. La idea de que una partitura electrónica mínima «suena a innovación» no tiene evidencia que yo haya encontrado.
- **Subtítulos:** siempre, desde el primer fotograma, sincronizados palabra a palabra, porque protegen al que ve sin sonido y refuerzan la palabra clave para el que oye. El reel debe entenderse sin sonido, pero diseñarse para oírse: la voz es la que retiene.

### Gaps
- No encontré normas publicadas de palabras por minuto para narración persuasiva en español latinoamericano ni estudios de velocidad y persuasión con hablantes hispanos.
- No encontré estudios sobre velocidad, pausas o prosodia aplicadas a **voces sintéticas** en publicidad.
- No encontré el dato primario de Meta sobre el porcentaje de Reels vistos con sonido.
- No hay evidencia de que un género musical comunique «innovación».

---

## 5. La voz sintética en 2024-2026: ¿resta confianza? Divulgación de IA, etiquetas de plataforma y la cara o la voz del fundador

### Takeaway
La voz sintética de calidad ya **no se distingue** de la humana: los clones se juzgan humanos a un nivel de azar, y las voces de IA se perciben más dominantes y a veces más confiables. El riesgo no está en cómo suena, sino en la **divulgación**: saber que algo es de IA activa el conocimiento de persuasión y baja la confianza (metaanálisis g = −0,44), con el efecto más fuerte en publicidad de venta. Las plataformas dicen que la etiqueta no reduce la distribución. La presencia humana al inicio mejora la retención temprana.

### Cited Findings
**¿Se distingue la voz sintética?**
- [PARES · alta, 2025] Lavan y colaboradores (Queen Mary University of London), *PLOS One*, «Voice clones sound realistic but not (yet) hyperrealistic»: los clones de voz pueden sonar tan realistas como las voces humanas, sin efecto de hiperrealismo; se hicieron con software comercial, con pocos minutos de grabación y casi sin costo. Ambos tipos de voz de IA se calificaron más dominantes que las humanas y algunas, más confiables — [QMUL, 21 oct 2025](https://www.qmul.ac.uk/news/latest-news/2025/science-and-engineering/se/ai-generated-voices-now-indistinguishable-from-real-human-voices.html).
- [SECUNDARIO sobre PARES · media-alta] En ese estudio, los clones se juzgaron humanos el 58 % de las veces (nivel de azar) y las voces sintéticas genéricas, ~41 % — [Singularity Hub](https://singularityhub.com/2025/09/29/people-cant-distinguish-ai-voice-clones-from-actual-humans-anymore/); [Al Jazeera](https://www.aljazeera.com/news/2025/10/6/ai-now-sounds-more-like-us-should-we-be-concerned). El porcentaje para voces humanas reales no lo verifiqué.

**Efecto de la divulgación de IA**
- [PARES · media-alta, 2026] Metaanálisis: efecto negativo consistente de la divulgación de IA sobre confianza, actitudes e intención de conducta en contextos digitales (**g = −0,44**). El rango va de casi cero (etiquetas en noticias, ~0,2 desviaciones estándar en grandes encuestas) a **más de una desviación estándar en publicidad de venta** con IA divulgada — [Computers in Human Behavior Reports / ScienceDirect](https://www.sciencedirect.com/science/article/pii/S2451958826004197) (cifras del resumen del buscador; la página dio 403).
- [PARES · media, 2025] Koning y Voorveld: la divulgación de IA aumenta el conocimiento conceptual sobre IA y el conocimiento de persuasión, y eso reduce la confianza en el anuncio y en la organización — [ResearchGate](https://www.researchgate.net/publication/396040263_Disclaimer_This_Content_Is_AI-Generated_How_AI-Disclosures_Influence_Trust_in_Advertisements_and_Organizations).
- [PARES · media, 2025] En anuncios de servicios, tres experimentos: la divulgación de IA baja la confianza y la actitud hacia el anuncio — [Journal of Retailing and Consumer Services](https://www.sciencedirect.com/science/article/abs/pii/S0969698925000104).
- [PARES · baja-media, 2026] Resultado nulo: una etiqueta explícita «Creado por IA» en una imagen publicitaria no redujo significativamente la credibilidad ni la autenticidad de marca — reportado entre [Shi y Jiang 2026, SAGE Open](https://journals.sagepub.com/doi/10.1177/21582440261417793) y [tesis de Jönköping](https://ju.diva-portal.org/smash/get/diva2:2069467/FULLTEXT01.pdf) (atribución exacta no verificada). Quienes tienen una visión positiva de la IA muestran caídas de confianza menores (mismo conjunto de resultados).

**Políticas y etiquetas de plataforma**
- [OFICIAL · alta] Meta aplica la etiqueta «AI Info» desde mayo de 2024, cuando detecta indicadores técnicos estándar de IA o cuando la persona declara contenido generado con IA; siguió la recomendación del Consejo Asesor de etiquetar en vez de retirar. Entre el 1 y el 29 de octubre de 2024, en Instagram hubo más de 220 millones de reels con vistas de la etiqueta y más de 7 millones con acciones sobre ella. La página (actualizada el 19 feb 2025) **no dice nada sobre el efecto en el alcance** — [Meta Transparency Center](https://transparency.meta.com/governance/tracking-impact/labeling-ai-content).
- [SECUNDARIO · media] Según TikTok, activar la etiqueta de contenido de IA no afecta la distribución mientras se cumplan las normas; TikTok no ha dicho que baje el contenido por ser hecho con IA; en 2026 TikTok educa a sus usuarios porque sus etiquetas podrían no ser eficaces — [Tubefilter, 14 jul 2026](https://www.tubefilter.com/2026/07/14/tiktok-ai-transparency-tools-content-labels/).
- [TESIS · baja] Comparando TikTok y YouTube Shorts, los videos de TikTok con etiqueta de IA tenían una mediana de vistas *mayor* que los no etiquetados (correlación, no causa) — [TU Delft](https://repository.tudelft.nl/file/File_629244e4-d687-4934-9a0c-e2ce0d95d851?preview=1).

**Presencia humana**
- [INDUSTRIA · media-alta, mar 2026] Una persona en pantalla al menos 1 s en los primeros 3 s: retención a 10 s ~+10 %, pero vistas a 30 s −2,4 %. La voz humana en los primeros 3 s: retención a 10 s casi +25 % frente a música — [Social Media Today / Emplifi](https://socialmediatoday.com/news/human-speech-and-presence-help-drive-reels-engagement/815381). El estudio no separa voz humana de sintética.

### Inferences
- **La voz sintética no es el problema; la sensación de haber sido engañado sí.** Una voz de ElevenLabs bien dirigida pasará por humana; si después se descubre, o si una etiqueta la delata, se activa el conocimiento de persuasión justo en una categoría (vender) donde la penalización es mayor. Por eso la voz sintética no debe hacerse pasar por una persona real.
- **Coherencia con la marca:** el negocio incluye «un asistente en línea» que es una IA (Queswa). Si la voz del narrador se presenta abiertamente como la de Queswa, la divulgación se vuelve demostración del producto («el asistente que atiende a sus clientes es el que le está hablando») en vez de confesión. No encontré evidencia directa de este encuadre: es una hipótesis para probar con *Trial Reels*.
- **La voz clonada de Luis sin aviso es el escenario de más riesgo**: es audio realista que representa a una persona real, toca la política de etiquetas de Meta y, si se descubre, castiga la confianza del fundador, que es el activo que cierra el 25 % en el uno a uno.
- **La cara del fundador:** según Emplifi, la persona al inicio sube la retención temprana pero no la de 30 s. Encaja con el dato de campo de que la gente empieza por confianza: la cara de Luis rinde más **al principio (1-2 s de presencia) o en el cierre** (quien invita a escribir), y la escena dibujada rinde en el mecanismo del medio.

### Gaps
- No encontré estudios 2024-2026 que midan específicamente la confianza o la persuasión de **narración sintética no divulgada** contra voz humana en publicidad en video, ni en español.
- No verifiqué si las reglas vigentes de Meta exigen declarar una narración sintética sobre una animación (sin persona real representada); la página de transparencia no lo detalla. Hay que revisar la ayuda de Meta («How to identify AI content on Meta products») y las políticas de contenido manipulado antes de decidir.
- Se reportan un estudio en *Journal of Consumer Research* (posts de TikTok con divulgación de IA con ~7-8 % menos «me gusta») y uno en *PNAS Nexus* (la etiqueta de IA baja la exactitud percibida sin cambiar mucho el compartir), pero no localicé los artículos primarios.
- No investigué la política de YouTube sobre contenido alterado o sintético.

---

## 6. Síntesis: estructura propuesta por segundos y guía de voz y sonido

### Takeaway
La estructura que mejor encaja con la evidencia pone **la voz y una imagen de reconocimiento en el segundo 0**, cumple la promesa por tramos antes del segundo 15 (donde se pierde la mitad), entrega el «ajá» completo entre los 25 y los 45 s con imagen quieta y pausa, y cierra con **una frase que dan ganas de enviar y una sola acción** que abre la segunda brecha (el «cómo se arma el suyo»). Todo es inferencia sobre la evidencia de las secciones 1 a 5, no un modelo validado.

### Cited Findings
- Voz en los primeros 3 s (+~25 % de retención a 10 s), persona en los primeros 3 s (+~10 % a 10 s, −2,4 % a 30 s) — [Emplifi vía Social Media Today](https://socialmediatoday.com/news/human-speech-and-presence-help-drive-reels-engagement/815381).
- Marca y mensaje en los primeros 5 s (1,7 veces más probable del 20 % superior de intención de compra) — [Meta vía Social Media Today](https://www.socialmediatoday.com/news/meta-shares-reels-tips-for-marketers/806808/).
- Los cortes dan un impulso de atención de menos de un segundo y guían mejor con imagen simple — [JAMS 2025](https://link.springer.com/article/10.1007/s11747-025-01137-x); los cortes perturban la codificación — [Scientific Reports 2022](https://www.nature.com/articles/s41598-022-23992-2).
- La velocidad reduce el procesamiento de argumentos — [Smith y Shaffer 1995](https://cir.nii.ac.jp/crid/1363670321183928320).
- La música rápida persuade en mensajes de promoción por vía heurística — [JAR](https://thearf.org/access-knowledge-2/publications/journal-of-advertising-research/when-fast-music-makes-ads-more-persuasive-and-when-it-doesnt/).
- El *clickbait* cuesta credibilidad — [CHI 2021](https://pike.psu.edu/publications/chi21.pdf).
- Envíos por alcance como señal oficial — [PostInstantly](https://postinstantly.com/guides/instagram-algorithm).
- La divulgación de IA baja la confianza, más en publicidad de venta — [Metaanálisis 2026](https://www.sciencedirect.com/science/article/pii/S2451958826004197).

### Inferences

**Estructura por segundos** (propuesta; los ejemplos describen funciones, no son copy aprobado)

| Tramo | Función cognitiva | Emoción | Recurso de imagen | Voz y sonido | Base |
|---|---|---|---|---|---|
| **0-3 s** | Reconocimiento inmediato: el espectador se ve en un hecho de su día (el villano narrado, nunca etiquetado) y la marca se identifica como firma seria. Una sola idea, sin preámbulo ni logo animado. | Tensión callada, el agobio de hoy («eso me pasa a mí») | Una imagen dibujada simple y concreta (la plata que entra y ya tiene dueño) o 1-2 s de la cara de Luis; subtítulo desde el fotograma 1 | La voz arranca en el fotograma 0; música baja o nada | Emplifi (voz y persona en los primeros 3 s); Meta (mensaje en 5 s) |
| **3-10 s** | Validar y prometer: confirmar que el reel va a explicar algo nuevo sobre ese problema y anunciar lo que viene (brecha específica y honesta) | Curiosidad moderada | Segundo plano que se mueve dentro de la misma escena (un elemento aparece), no un corte duro | Ritmo ágil; primera pausa breve tras la promesa | Retención a 10 s (Emplifi); caída temprana (dato de campo) |
| **10-25 s** | Mecanismo por contraste, de lo dado a lo nuevo: el par de la modernización en una frase (Uber no compró los carros) aplicado a la forma de hacer empresa. Pregunta interna que el espectador contesta solo. Re-gancho hacia los 15 s: «falta la pieza que lo cambia todo» | Interés que se vuelve anticipación | Antes y después en pantalla dividida, o las piezas que ya existen apareciendo una a una (fabricante, asistente, saber qué hacer) | Pausa de medio segundo después de la pregunta; música constante | Cortes y atención (JAMS); fin del primer cuarto |
| **25-45 s** | **El ajá:** las tres piezas se arman en el celular y aparece lo que es de la persona: cada cliente que llega por su enlace queda a su nombre. Lugar para el estatus de criterio (entender antes, ser dueño). Re-gancho hacia los 30 s | Descubrimiento, luego aspiración tranquila | La máquina armada: las piezas encajan en queswa.app; en el segundo del insight la imagen se queda quieta | Pausa de ~1 s antes de la palabra clave; cambio de textura musical, no de volumen | Velocidad y procesamiento (Smith y Shaffer); los cortes perturban la codificación |
| **45-60 s** | Cierre a medias: se nombra lo que se entendió (qué es) y se abre el «cómo se arma el suyo». Una frase para enviar (identidad o reconocimiento) y una sola acción con verbo y destino (escribirle a Queswa en WhatsApp / abrir el enlace / pedir el video completo) | Convicción serena, sin urgencia | Plano final limpio con la acción en texto grande; opcional, la cara de Luis invitando; 1-2 s de cola sin voz | Voz más pausada en la acción; la música cierra; bucle opcional, nunca a costa de la acción | *Clickbait* y credibilidad; envíos por alcance; bucle útil solo en ≤7 s |

**Guía de voz y sonido**
- Presupuesto: ~130-150 palabras para 60 s, con dos o tres pausas marcadas (estimación propia; medir la duración real que entregue ElevenLabs).
- Ritmo cercano a la lectura natural en español (unas 7,8 sílabas/s en Pellegrino 2011) o algo por debajo en los tramos del insight; nunca acelerar el «ajá».
- Voz humana o sintética desde el segundo 0, con la música debajo. Nada de intro musical sin voz.
- Subtítulos palabra a palabra desde el fotograma 1, con la palabra clave resaltada.
- La voz sintética no se hace pasar por una persona real: o se presenta como la voz de Queswa (hipótesis por probar), o se usa como narrador neutro sin atribución a Luis. Nunca un clon de Luis sin aviso.
- La cara de Luis donde rinde la confianza: 1-2 s al abrir o el cierre que invita a escribir.

**Métricas que separan interés de atención** (para el plan de medición del informe)
- Retención a 3 s y tasa de salto (gancho); retención a 10 s y a 15 s (promesa); tiempo promedio de visualización (Instagram); en YouTube, la razón vistas con interacción / vistas.
- **Envíos por alcance**: la señal oficial más cercana a «esto lo tiene que ver alguien».
- Acción: mensajes de WhatsApp atribuibles al reel, clics en el enlace, peticiones del video completo. Es la métrica de éxito; los «me gusta» por alcance son secundarios.
- Probar ganchos y la variante de voz (Queswa explícita contra narrador neutro) con *Trial Reels* en no seguidores.

### Gaps
- Ninguna fuente valida una estructura por segundos completa para 45-60 s: la tabla es una síntesis inferida, no un modelo probado.
- La estimación de palabras por minuto en español es una extrapolación desde el inglés.
- Los efectos de Emplifi son de Facebook y de marcas; no hay datos equivalentes publicados para Instagram, TikTok o Shorts, ni para audiencias hispanas.
