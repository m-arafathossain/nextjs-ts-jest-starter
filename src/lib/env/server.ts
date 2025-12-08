import { createEnv } from '@t3-oss/env-nextjs'
import { z, type ZodType } from 'zod'

export const serverEnv = createEnv({
  server: {
    NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  } satisfies Record<string, ZodType>,
  runtimeEnv: {
    NODE_ENV: process.env.NODE_ENV,
  },
  skipValidation: !!process.env.SKIP_ENV_VALIDATION,
  emptyStringAsUndefined: true,
  onValidationError: (error) => {
    console.error('❌ Invalid server environment variables:')
    console.error(error)
    process.exit(1)
  },
  onInvalidAccess: (variable) => {
    throw new Error(
      `❌ Attempted to access a server-side environment variable on the client: ${variable}`
    )
  },
})
