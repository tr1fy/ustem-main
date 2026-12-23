'use client'

import ErrorView from './_components/error-view'

/** Errors inside a page: the header and footer stay in place. */
export default function PageError({ error }: { error: Error }) {
  return <ErrorView error={error} />
}
