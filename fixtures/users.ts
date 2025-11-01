import { test as base } from '@playwright/test'
import type { Users } from './interface/users'
import usersData from './testdata/users.json'

export const test = base.extend<Users>({
	users: usersData
})
