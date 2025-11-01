import { expect, Locator, type Page } from "@playwright/test"

export default class Inventory {
	readonly page: Page
	readonly itemList: Locator
	readonly header: Locator
	readonly secondHeader: Locator
	readonly shoppingCartIcon: Locator
	
	constructor(page: Page) {
		this.page = page
		this.itemList = page.locator('div[data-test="inventory-list"]')
		this.header = page.getByText('Swag Labs')
		this.secondHeader = page.getByText('Products')
		this.shoppingCartIcon = page.locator('#shopping_cart_container a')
	}

	verifyPageUrlAtInventory() {
		expect(this.page.url()).toContain('/inventory.html')
	}

	async verifyInventoryPageHasLoaded() {
		await expect(this.header).toBeVisible()
		await expect(this.secondHeader).toBeVisible()
		await expect(this.itemList).toBeVisible()
		await expect(this.shoppingCartIcon).toBeVisible()
	}
}