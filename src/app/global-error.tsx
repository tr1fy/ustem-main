'use client'

import ErrorView from './[locale]/_components/error-view'

/** Errors in the layout itself (header, footer): replaces the whole page. */
export default function GlobalError({ error }: { error: Error }) {
  return (
    <html lang='kk'>
      <body>
        <ErrorView error={error} />
      </body>
    </html>
  )
}
