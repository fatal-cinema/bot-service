import Redis from 'ioredis'
import { session, Telegraf } from 'telegraf'

import { CONFIG } from '@config/.'
import type { Session, TelegrafContext } from '@shared/interfaces'

import { registerBotHandlers } from './handlers'

const redis = new Redis({
	host: CONFIG.REDIS_HOST,
	port: CONFIG.REDIS_PORT,
	password: CONFIG.REDIS_PASSWORD,
	username: CONFIG.REDIS_USER,
})

export function createBot() {
	const bot = new Telegraf<TelegrafContext>(CONFIG.BOT_TOKEN)

	bot.use(
		session({
			defaultSession: (): Session => ({ initSessionId: undefined, userId: undefined }),
			store: {
				get: async key => {
					const data = await redis.get(`telegram_bot_sessions:${key}`)
					return data ? JSON.parse(data) : undefined
				},
				set: async (key, value) => {
					await redis.set(`telegram_bot_sessions:${key}`, JSON.stringify(value), 'EX', 3600)
				},
				delete: async key => {
					await redis.del(`telegram_bot_sessions:${key}`)
				},
			},
		})
	)

	bot.catch((err, ctx) => {
		console.error(`Bot error for ${ctx.updateType}:`, err)
		ctx.reply('Произошла ошибка, попробуйте позже').catch(() => {})
	})

	registerBotHandlers(bot)

	return bot
}
