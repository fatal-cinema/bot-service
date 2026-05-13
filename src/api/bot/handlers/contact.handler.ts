import { promisify } from 'node:util'
import { TelegramCompleteRequest, TelegramCompleteResponse } from '@fatal-cinema/contracts/gen/telegram'
import { Telegraf } from 'telegraf'
import { message } from 'telegraf/filters'

import { telegramClient } from '@core/grpc/telegram.client'
import { TelegrafContext } from '@shared/interfaces'

const telegramCompleteAsync = promisify<TelegramCompleteRequest, TelegramCompleteResponse>(
	telegramClient.telegramComplete.bind(telegramClient)
)

export function RegisterContactHandler(bot: Telegraf<TelegrafContext>) {
	bot.on(message('contact'), async ctx => {
		const phone = ctx.message.contact.phone_number

		if (!ctx.chat.id || !ctx.session.initSessionId) {
			return ctx.reply('Произошла ошибка. Пожалуйста, начните процесс через сайт.')
		}

		const request: TelegramCompleteRequest = { phone, sessionId: ctx.session.initSessionId }

		const { sessionId } = await telegramCompleteAsync(request)

		await ctx.reply('✅ Номер получен, завершаем регистрацию...', {
			reply_markup: { remove_keyboard: true },
		})

		await ctx.reply('Регистрация успешно завершена!', {
			reply_markup: {
				inline_keyboard: [[{ text: 'Вернуться на сайт', url: `https://fatalcinema.ru/auth/tg-finalize?sessionId=${sessionId}` }]],
			},
		})
	})
}
