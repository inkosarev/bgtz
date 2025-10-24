import { test as base } from '@playwright/test'

import { LoginPage } from '../pages/LoginPage'
import { TradingPage } from '../pages/TradingPage'

type Fixture = {
  loginPage: LoginPage
  tradingPage: TradingPage
  onOrderPlaceMessage: (callback: Function) => void
}

export const test = base.extend<Fixture>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page))
  },

  tradingPage: async ({ page }, use) => {
    await use(new TradingPage(page))
  },

  onOrderPlaceMessage: async ({ page }, use) => {
    const onMessage = (callback: Function) => {
      page.on('websocket', (ws) => {
        ws.on('framereceived', (frame) => {
          if (typeof frame.payload === 'string') {
            const data = JSON.parse(frame.payload)
            if (data[0] === 5) {
              const price = data[1][0].params.price
              callback(price)
            }
          }
        })
      })
    }

    await use(onMessage)
  },
})
