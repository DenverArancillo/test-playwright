import { test as base } from './users'
import { Login, Inventory } from '../pages'

type PageObjects = {
	login: Login
	inventory: Inventory
}

export const test = base.extend<PageObjects>({
	login: async ({ page }, use) => await use(new Login(page)),
	inventory: async ({ page }, use) => await use(new Inventory(page))
})
