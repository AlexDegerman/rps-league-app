import { captureServer } from "./sentinel.js"

type Extra = Record<string, unknown>

export const logger = {
  error: (message: string, error?: unknown, extra?: Extra) => {
    console.error(
      `[ERROR] ${message}`,
      ...(error !== undefined ? [error] : []),
      ...(extra !== undefined ? [extra] : [])
    )
    captureServer(error instanceof Error ? error : new Error(message), {
      component: message
    })
  },

  warn: (message: string, extra?: Extra) => {
    console.warn(`[WARN] ${message}`, ...(extra !== undefined ? [extra] : []))
  },

  info: (message: string, extra?: Extra) => {
    console.log(`[INFO] ${message}`, ...(extra !== undefined ? [extra] : []))
  },

  // For BigInt-heavy contexts - stringify for readable logs
  errorWithPoints: (
    message: string,
    error?: unknown,
    extra?: Extra & { points?: bigint; balance?: bigint }
  ) => {
    const safeExtra = extra
      ? {
          ...extra,
          ...(extra.points !== undefined && {
            points: extra.points.toString()
          }),
          ...(extra.balance !== undefined && {
            balance: extra.balance.toString()
          })
        }
      : undefined

    logger.error(message, error, safeExtra)
  }
}
