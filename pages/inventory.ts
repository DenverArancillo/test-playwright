import { expect, type Page } from "@playwright/test"

export default class Inventory {
	readonly page: Page
	
	constructor(page: Page) {
		this.page = page
	}

	async verifyPageAtInventory() {
		expect(this.page.url()).toContain('/inventory.html')
	}
}