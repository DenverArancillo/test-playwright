import { test as base } from '@playwright/test'
import { Login, Inventory } from '../pages'
import usersData from './users.json'

export { expect } from '@playwright/test'

export type UserCredentials = {
	username: string
	password: string
}

export type Users = {
	standard: UserCredentials
	locked_out: UserCredentials
	problem: UserCredentials
	performance_glitch: UserCredentials
	error: UserCredentials
	visual: UserCredentials
}

export type UserExtend = {
	users: Users
	login: Login
	inventory: Inventory
}

export const test = base.extend<UserExtend>({
	users: [usersData, { option: true }],
	login: async ({ page }, use) => await use(new Login(page)),
	inventory: async ({ page }, use) => await use(new Inventory(page))
})
