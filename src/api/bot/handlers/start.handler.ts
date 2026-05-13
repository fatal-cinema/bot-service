import { Markup, Telegraf } from 'telegraf'

import type { TelegrafContext } from '@shared/interfaces'

export function registerStartHandler(bot: Telegraf<TelegrafContext>) {
	bot.start(async ctx => {
		const sessionId = ctx.payload

		if (!sessionId) {
			return ctx.reply(
				'Здравствуйте! Чтобы продолжить, пожалуйста, авторизуйтесь на сайте',
				Markup.inlineKeyboard([Markup.button.url('Перейти к авторизации', 'https://fatalcinema.ru/auth/login')])
			)
		}

		ctx.session.initSessionId = sessionId

		await ctx.reply(
			'Для завершения регистрации отправьте свой номер телефона',
			Markup.keyboard([[Markup.button.contactRequest('📱 Поделиться контактом')]])
				.resize()
				.oneTime()
		)
	})
}
