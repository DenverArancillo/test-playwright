import { expect, type Locator, type Page } from '@playwright/test'
import { UserCredentials } from '../fixtures/interface/users'

export default class Login {
	readonly page: Page
	readonly loginLogo: Locator
	readonly userName: Locator
	readonly password: Locator
	readonly loginButton: Locator
	readonly errorMessageContainer: Locator

	constructor(page: Page) {
		this.page = page
		this.loginLogo = page.getByText('Swag Labs')
		this.userName = page.getByPlaceholder('Username')
		this.password = page.getByPlaceholder('Password')
		this.loginButton = page.getByRole('button', { name: 'Login' })
		this.errorMessageContainer = page.getByTestId('error')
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

	async verifyFormElementsAreVisible() {
		await expect(this.loginLogo).toBeVisible()

		await expect(this.userName).toBeVisible()
		await expect(this.userName).toBeEditable()

		await expect(this.password).toBeVisible()
		await expect(this.password).toBeEditable()
		
		await expect(this.loginButton).toBeVisible()
		await expect(this.loginButton).toBeEnabled()
		
		await this.clickLoginButton()
		await expect(this.errorMessageContainer).toBeVisible()
	}
}
