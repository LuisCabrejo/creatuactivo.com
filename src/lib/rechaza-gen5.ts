/**
 * Copyright © 2026 CreaTuActivo.com
 *
 * ¿La persona RECHAZA el GEN5 (o los paquetes empresariales) en este mensaje?
 *
 * Faver (12 nov 2026) escribió «no me interesa el GEN5, quiero trabajar solo
 * con Kit», y el pin de cifras le dictó el ejemplo del GEN5 con el ESP-3: el
 * pin dispara con solo ver «gen5» (`_nombraGen5` y `preguntaSobreCifras` en
 * `getPinCifrasGEN5`, src/app/api/nexus/route.ts) y no miraba la negación.
 * Con esto, quien rechaza el GEN5 no recibe su ejemplo; si en el mismo mensaje
 * pide la renta, recibe la renta.
 *
 * Cuenta una negación de interés o de intención («no me interesa», «no
 * quiero», «sin», «nada de», «olvídese de») o el «solo con el Kit». Una duda
 * no es un rechazo: «no entiendo el GEN5» pide que se lo expliquen. Y el
 * «paquete» a secas tampoco: «no quiero comprar el paquete todavía» habla del
 * precio, no del bono.
 */

// Lo que se rechaza: el GEN5 (con o sin «bono») o los paquetes empresariales.
const OBJETO = '(?:el\\s+|lo\\s+del?\\s+|los\\s+|ese\\s+|eso\\s+del?\\s+|del\\s+)?(?:bono\\s+)?(?:g[eé]?n+[\\s.-]?5|paquetes?\\s+empresarial(?:es)?)'
const VERBO = '(?:me\\s+)?(?:in?t+[eé]?r+[eé]s[a-z]*|quiero|quisiera|necesito|pienso|voy\\s+a|llama|gusta|convence|sirve)'
const CIERRE = '(?![a-záéíóúñ0-9])'

const ANTES = new RegExp(`(?<![a-záéíóúñ])no\\s+${VERBO}${CIERRE}[^.?!]{0,30}?${OBJETO}${CIERRE}`, 'i')
const DESPUES = new RegExp(`${OBJETO}[^.?!]{0,25}?(?<![a-záéíóúñ])no\\s+${VERBO}${CIERRE}`, 'i')
const SIN = new RegExp(`(?<![a-záéíóúñ])(?:sin|nada\\s+de|olv[ií]d[ea][a-z]*(?:\\s+de)?)\\s+${OBJETO}${CIERRE}`, 'i')
const SOLO_KIT = /(?<![a-záéíóúñ])(?:solo|s[oó]lo|[uú]nicamente)\s+(?:quiero\s+|voy\s+a\s+(?:trabajar|arrancar|empezar|iniciar)\s+)?(?:trabajar\s+)?(?:con\s+)?(?:el\s+)?kit(?![a-záéíóúñ])/i

export function rechazaElGen5(mensaje: string): boolean {
  const m = String(mensaje || '')
  return ANTES.test(m) || DESPUES.test(m) || SIN.test(m) || SOLO_KIT.test(m)
}
