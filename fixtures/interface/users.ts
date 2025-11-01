export type UserCredentials = {
	username: string
	password: string
}

export type UsersData = {
	standard: UserCredentials
	locked_out: UserCredentials
	problem: UserCredentials
	performance_glitch: UserCredentials
	error: UserCredentials
	visual: UserCredentials
}

export type Users = {
	users: UsersData
}
