import 'dotenv/config'

import {
    Page,
    Locator
} from '@playwright/test'


export class DemoModal {
    page: Page
    stayOnDemoButton: Locator

    constructor(page: Page) {
        this.page = page
        this.stayOnDemoButton = page.getByText('Stay on Demo')
    }

    async clickStayOnDemo() {
        await this.stayOnDemoButton.click()
    }
}