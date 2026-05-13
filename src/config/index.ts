import * as dotenv from 'dotenv'

dotenv.config()

export const CONFIG = {
	BOT_TOKEN: process.env.BOT_TOKEN ?? '',
	TELEGRAM_GRPC_URL: process.env.TELEGRAM_GRPC_URL ?? '',
	REDIS_USER: process.env.REDIS_USER ?? '',
	REDIS_PASSWORD: process.env.REDIS_PASSWORD ?? '',
	REDIS_HOST: process.env.REDIS_HOST ?? '',
	REDIS_PORT: parseInt(process.env.REDIS_PORT ?? '0'),
}
