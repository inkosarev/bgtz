import { test as authSetup } from '../fixtures/index.fixture'
import { url } from '../urls'

authSetup('Authentication', async ({ page, context, loginPage }) => {
    const credentials = {
        login: process.env.LOGIN ?? '',
        password: process.env.PASSWORD ?? '',
    }

    await loginPage.goto()
    await loginPage.login(credentials)
    await page.waitForURL(url.bot)
    await context.storageState({ path: 'localStorage.json' })
})
