/**
 * Los robots que arman la tarjeta de vista previa al pegar un enlace. Se reconocen por el
 * user-agent — WhatsApp, Facebook/Instagram/Messenger, iMessage (usa el de Facebook),
 * Telegram, X, LinkedIn, Slack, Discord, Skype. A ellos no se les redirige: se les sirve
 * una página mínima con la tarjeta.
 */
const SCRAPERS_DE_PREVIEW = /whatsapp|facebookexternalhit|facebot|twitterbot|telegrambot|linkedinbot|slackbot|discordbot|skypeuripreview|pinterestbot|applebot/i

export function esScraperDePreview(userAgent: string | null | undefined): boolean {
  return SCRAPERS_DE_PREVIEW.test(userAgent ?? '')
}
