import { PROTO_PATHS } from '@fatal-cinema/contracts'
import { TELEGRAM_SERVICE_NAME, TELEGRAM_V1_PACKAGE_NAME, TelegramServiceClient } from '@fatal-cinema/contracts/gen/telegram'
import { credentials, loadPackageDefinition } from '@grpc/grpc-js'
import { loadSync } from '@grpc/proto-loader'

import { CONFIG } from '@config/.'

const packageDef = loadSync(PROTO_PATHS.TELEGRAM, {
	keepCase: false,
	longs: String,
	enums: String,
	defaults: true,
	oneofs: true,
})

const proto = loadPackageDefinition(packageDef) as unknown as any

export const telegramClient: TelegramServiceClient = new proto.telegram.v1.TelegramService(
	CONFIG.TELEGRAM_GRPC_URL,
	credentials.createInsecure()
)
