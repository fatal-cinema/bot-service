import type { Context } from 'telegraf'

export interface Session {
	initSessionId?: string
	userId?: string
}

export interface TelegrafContext extends Context {
	session: Session
}
