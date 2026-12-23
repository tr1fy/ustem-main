'use client'

import { useEffect, useState } from 'react'
import { localize, words } from '@/lib/site-content'

const text = {
  title: words(
    'Бет толық жүктелмеді',
    'Страница не загрузилась до конца',
    'The page did not load completely'
  ),
  body: words(
    'Интернет байланысын тексеріп, бетті жаңартыңыз.',
    'Проверьте интернет и обновите страницу.',
    'Check your connection and reload the page.'
  ),
  reload: words('Бетті жаңарту', 'Обновить страницу', 'Reload the page')
}

const KEY = 'ustem-error-reload'
const PAUSE = 20000

/** True once per 20 seconds, so a lasting error never reloads in a loop. */
function mayReload() {
  try {
    const last = Number(sessionStorage.getItem(KEY)) || 0
    if (Date.now() - last < PAUSE) return false
    sessionStorage.setItem(KEY, String(Date.now()))
    return true
  } catch {
    return false
  }
}

/**
 * Shown instead of Next's white «Application error» screen. The usual cause
 * is a script that did not arrive: the connection dropped, or a new version
 * was published while the page was open. A reload fixes both, so the first
 * error reloads by itself; if that did not help, the visitor sees a message.
 */
export default function ErrorView({ error }: { error: Error }) {
  const [show, setShow] = useState(false)
  useEffect(() => {
    console.error(error)
    if (mayReload()) window.location.reload()
    else setShow(true)
  }, [error])
  if (!show) return <main id='main-content' style={{ minHeight: '100vh' }} />
  const locale = window.location.pathname.split('/')[1]
  return (
    <main
      id='main-content'
      className='container'
      role='alert'
      style={{
        minHeight: '70vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'flex-start',
        gap: 24
      }}
    >
      <h1>{localize(text.title, locale)}</h1>
      <p>{localize(text.body, locale)}</p>
      <button
        type='button'
        className='btn btn-primary'
        onClick={() => window.location.reload()}
      >
        {localize(text.reload, locale)}
      </button>
    </main>
  )
}
