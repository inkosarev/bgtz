import 'dotenv/config'

import {
    Page,
    Locator
} from '@playwright/test'


export class Header {
    page: Page
    userProfile: Locator
    demoCheckbox: Locator
    tradingNavButton: Locator
    demoMode: Locator

    constructor(page: Page) {
        this.page = page
        this.userProfile = page.locator('[data-test-id="header-settings"]')
        this.demoCheckbox = page.locator('span:has-text("Demo") + label')
        this.tradingNavButton = page.locator('data-test-id=header-trading')
        this.demoMode = page.getByText('Demo mode')
    }

    async clickProfileButton() {
        await this.userProfile.click()
    }

    async clickTradingNavButton() {
        await this.tradingNavButton.click()
    }

    async checkDemoCheckbox() {
        await this.demoCheckbox.check()
    }
}