import 'dotenv/config'

import {
    Page,
    Locator
} from '@playwright/test'

import { Credentials } from '../types'
import { BasePage } from './BasePage'
import { url } from '../urls'

export class LoginPage extends BasePage {
    loginLabel: Locator
    loginButton: Locator
    loginField: Locator
    passwordField: Locator

    constructor(page: Page) {
        super(page)
        this.loginLabel = page.getByText('Log in').first()
        this.loginField = page.locator('#email')
        this.passwordField = page.locator('#password')
        this.loginButton = page.locator('[data-test="login-form-submit"]')
    }

    async goto() {
        await this.page.goto(url.baseSite)
    }

    async login(credentials: Credentials) {
        await this.clickLoginLabel()
        await this.fillLoginField(credentials.login)
        await this.fillPasswordField(credentials.password)
        await this.clickLoginButton()
    }

    private async fillLoginField(login: string) {
        await this.loginField.fill(login)
    }

    private async fillPasswordField(password: string) {
        await this.passwordField.fill(password)
    }

    private async clickLoginLabel() {
        await this.loginLabel.click()
    }

    private async clickLoginButton() {
        await this.loginButton.click()
    }
}