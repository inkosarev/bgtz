import 'dotenv/config'

import {
    Page,
    Locator
} from '@playwright/test'

import { BasePage } from './BasePage'
import { url } from '../urls'


export class TradingPage extends BasePage {
    limitOrderButton: Locator
    priceInput: Locator
    volumeInput: Locator
    buySelectButton: Locator
    buyButton: Locator
    volumeRange: Locator
    priceCell: Locator
    trailingTakeProfitCheckbox: Locator

    constructor(page: Page) {
        super(page)
        this.limitOrderButton = page.locator('[data-id=limit]')
        this.buySelectButton = page.getByRole('button', { name: "Buy" })
        this.buyButton = page.getByRole('button', { name: "Buy BTC" })
        this.volumeRange = page.locator('[data-orientation="horizontal"][role="group"]').last()
        this.priceInput = page.getByRole('textbox', { name: 'Price' })
        this.volumeInput = page.getByRole('textbox', { name: 'Amount' })
        this.priceCell = page.getByTestId('order_price').first()
        this.trailingTakeProfitCheckbox = page.getByText('Trailing Take Profit')
    }

    async goto() {
        await this.page.goto(url.trading)
    }

    async clickLimtOrderButton() {
        await this.limitOrderButton.click()
    }

    async clickBuySelectButton() {
        await this.buySelectButton.click()
    }

    async clickBuyButton() {
        await this.buyButton.click()
    }

    async setPrice(price: number) {
        await this.priceInput.fill(`${price}`)
    }

    async setVolumeRange(percetage: number) {
        const rangeBox = await this.volumeRange.boundingBox()
        if (!rangeBox) return
        const x = rangeBox.x + (rangeBox.width * percetage / 100)
        const y = rangeBox.y + (rangeBox.height / 2)
        await this.volumeRange.hover()
        await this.page.mouse.down()
        await this.page.mouse.move(x, y)
        await this.page.mouse.up()
    }
}