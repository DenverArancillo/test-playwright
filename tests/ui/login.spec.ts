import { test } from '../../fixtures/login'
import { faker } from '@faker-js/faker'

test.describe('Smoke test for Login', { tag: '@smoke' }, () => {
	test('Login as standard user', async ({ users, login, inventory }) => {
		await login.navigateToLogin()
		await login.loginAsUser(users.standard)
		await inventory.verifyInventoryPageHasLoaded()
		inventory.verifyPageUrlAtInventory()
	})

	test('Error on login for password', async ({ users, login }) => {
		await login.navigateToLogin()
		await login.typeUsername(users.standard.username)
		await login.typePassword(faker.word.adjective())
		await login.clickLoginButton()

		await login.verifyErrorMessageOnLogin('Epic sadface: Username and password do not match any user in this service')
	})
})

test.describe('Component test for Login', { tag: ['@smoke', '@component'] }, async () => {
	test('Verify form elements are visible', async ({ login }) => {
		await login.navigateToLogin()
		await login.verifyFormElementsAreVisible()
	})
})

test.describe('Regression test for Login', { tag: '@regression' }, () => {
	test('Login as locked out user', async ({ users, login }) => {
		await login.navigateToLogin()
		await login.loginAsUser(users.locked_out)

		await login.verifyErrorMessageOnLogin('Epic sadface: Sorry, this user has been locked out.')
	})

	test('Login as problem user', async ({ users, login, inventory }) => {
		await login.navigateToLogin()
		await login.loginAsUser(users.problem)
		await inventory.verifyInventoryPageHasLoaded()
		inventory.verifyPageUrlAtInventory()
	})

	test('Login as performance glitch user', async ({ users, login, inventory }) => {
		await login.navigateToLogin()
		await login.loginAsUser(users.performance_glitch)
		await inventory.verifyInventoryPageHasLoaded()
		inventory.verifyPageUrlAtInventory()
	})

	test('Login as error user', async ({ users, login, inventory }) => {
		await login.navigateToLogin()
		await login.loginAsUser(users.error)
		await inventory.verifyInventoryPageHasLoaded()
		inventory.verifyPageUrlAtInventory()
	})
})
