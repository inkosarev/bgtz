import { expect } from '@playwright/test'
import { test } from '../fixtures/index.fixture'
import { randomInt } from 'crypto'
import { priceRange, volumeRange } from '../config'

test('Place limit order', async ({ onOrderPlaceMessage, tradingPage }) => {
    let currentPrice = ''

    tradingPage.goto()

    await tradingPage.header.clickProfileButton()
    await tradingPage.header.checkDemoCheckbox()

    // Проверка демо-режима
    await expect(tradingPage.header.demoMode).toBeVisible()
    await tradingPage.demoModal.clickStayOnDemo()
    await tradingPage.clickLimtOrderButton()

    // Проверка выбора лимитного ордера
    await expect(tradingPage.trailingTakeProfitCheckbox).toBeVisible()
    await tradingPage.clickBuyButton

    await tradingPage.setPrice(
        randomInt(priceRange.min, priceRange.max)
    )

    currentPrice = await tradingPage.priceInput.inputValue()

    // Проверка установки значения цены
    expect(
        Number(await tradingPage.priceInput.inputValue())
    ).toBeGreaterThan(0)

    await tradingPage.setVolumeRange(
        randomInt(volumeRange.min, volumeRange.max)
    )

    // Проверка установки значения объема
    await expect(
        Number(await tradingPage.volumeInput.inputValue())
    ).toBeGreaterThan(0)

    onOrderPlaceMessage(
        //Проверка совпадения цен
        (price: number) => expect(price).toEqual(currentPrice)
    )

    await tradingPage.clickBuyButton()
    const placedOrderPrice = Number(await tradingPage.priceCell.textContent())

    // Проверка совпадения цен
    expect(placedOrderPrice).toEqual(Number(currentPrice.replace(/\s/g, "")))
})
