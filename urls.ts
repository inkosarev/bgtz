import 'dotenv/config'

export const url = {
    baseSite: process.env.BASE_SITE_URL || '',
    baseApp: process.env.BASE_APP_URL || '',
    bot: '/bot',
    trading: '/trading',
}