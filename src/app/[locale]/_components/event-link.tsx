import type { ComponentPropsWithoutRef } from 'react'
import { Link } from '@/i18n/routing'
import { localize, words, type SiteEvent } from '@/lib/site-content'

const newTab = words(
  '(жаңа бетте ашылады)',
  '(откроется в новой вкладке)',
  '(opens in a new tab)'
)

/**
 * Link to a competition: its page here, or its own site in a new tab when the
 * event has `directUrl` (that site picks its language by itself).
 */
export default function EventLink({
  event,
  locale,
  children,
  ...props
}: { event: SiteEvent; locale: string } & Omit<
  ComponentPropsWithoutRef<'a'>,
  'href' | 'target' | 'rel'
>) {
  if (event.directUrl) {
    return (
      <a
        {...props}
        href={event.directUrl}
        target='_blank'
        rel='noreferrer'
      >
        {children}
        <span className='visually-hidden'> {localize(newTab, locale)}</span>
      </a>
    )
  }
  return (
    <Link {...props} href={`/competitions/${event.slug}`}>
      {children}
    </Link>
  )
}
