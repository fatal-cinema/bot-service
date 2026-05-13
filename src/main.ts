import { createBot } from '@api/bot/bot.factory'

async function bootstrap() {
	try {
		const bot = createBot()

		bot.launch()

		console.log('Telegram bot started')

		process.once('SIGINT', () => {
			console.log('SIGINT received, stopping bot...')
			bot.stop('SIGINT')
		})

		process.once('SIGTERM', () => {
			console.log('SIGTERM received, stopping bot...')
			bot.stop('SIGTERM')
		})
	} catch (error) {
		console.error('Failed to start bot: ', error)

		process.exit(1)
	}
}

bootstrap()
