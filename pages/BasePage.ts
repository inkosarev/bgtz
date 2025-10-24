import { Page } from '@playwright/test'
import { Header } from './components/Header'
import { DemoModal } from './components/DemoModal'

export class BasePage {
    page: Page
    header: Header
    demoModal: DemoModal

    constructor(page: Page) {
        this.page = page
        this.header = new Header(page)
        this.demoModal = new DemoModal(page)
    }
}