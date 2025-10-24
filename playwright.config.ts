import { defineConfig, devices } from '@playwright/test'

export default defineConfig({
    testDir: './tests',
    fullyParallel: true,
    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 2 : 0,
    workers: process.env.CI ? 1 : undefined,
    reporter: 'html',

    use: {
        baseURL: process.env.BASE_APP_URL,
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
        trace: 'retain-on-failure',
        viewport: null,
        launchOptions: {
            args: ['--start-maximized']
        }
    },

    projects: [
        {
            name:"authentication",
            use: {
                ...devices['Desktop Chrome'],
                browserName: 'chromium',
            },
            testMatch: 'authentication*',
        },
        {
            name: 'chrome',
            use: {
                ...devices['Desktop Chrome'],
                browserName: 'chromium',
                storageState: 'localStorage.json'
            },
            testIgnore: 'authentication*',
        },
    ],
})