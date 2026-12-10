import { timingSafeEqual } from 'crypto'
import type { NextFunction, Request, Response } from 'express'

export function requireInternalSecret(
  req: Request,
  res: Response,
  next: NextFunction
): void {
  const secret = Buffer.from(process.env.INTERNAL_SERVICE_SECRET ?? '')
  const provided = Buffer.from(req.header('x-internal-secret') ?? '')

  const valid =
    secret.length > 0 &&
    provided.length === secret.length &&
    timingSafeEqual(provided, secret)

  if (!valid) {
    res.status(401).json({ error: 'Unauthorized' })
    return
  }
  next()
}
