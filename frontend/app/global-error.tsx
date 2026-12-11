'use client'

import NextError from 'next/error'
import { useEffect } from 'react'

export default function GlobalError({
  error
}: {
  error: Error & { digest?: string }
}) {

  useEffect(() => {
    console.error('[ERROR] Global error boundary', error)
  }, [error])

  return (
    <html lang="en">
      <body className="bg-gray-100 min-h-screen flex items-center justify-center">
        {/* Render the generic Next.js error UI*/}
        <NextError statusCode={0} />
      </body>
    </html>
  )
}
