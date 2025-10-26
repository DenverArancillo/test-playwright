import { expect, type Locator, type Page } from '@playwright/test'
import { UserCredentials } from '../testdata/users'

export default class Login {
	readonly page: Page
	readonly loginLogo: Locator
	readonly userName: Locator
	readonly password: Locator
	readonly loginButton: Locator
	readonly errorMessageContainer: Locator

	constructor(page: Page) {
		this.page = page
		this.loginLogo = page.locator('div.login_logo')
		this.userName = page.locator('input#user-name')
		this.password = page.locator('input#password')
		this.loginButton = page.locator('input#login-button')
		this.errorMessageContainer = page.locator('h3[data-test="error"]')
	}

	async navigateToLogin() {
		await this.page.goto('/')
	}

	async typeUsername(username: string) {
		await this.userName.fill(username)
	}

	async typePassword(password: string) {
		await this.password.fill(password)
	}

	async clickLoginButton() {
		await this.loginButton.click()
	}

	async loginAsUser(user: UserCredentials) {
		await this.typeUsername(user.username)
		await this.typePassword(user.password)
		await this.clickLoginButton()
	}

	async verifyErrorMessageOnLogin(errorMessage: string) {
		await expect(this.errorMessageContainer).toHaveText(errorMessage)
	}
}
