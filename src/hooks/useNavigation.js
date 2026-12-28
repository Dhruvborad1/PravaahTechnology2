import { useCallback, useEffect, useState } from 'react'

const NAVIGATE_EVENT = 'app:navigate'

function normalizePath(path) {
  if (!path || path === '/') return '/'
  return path.replace(/\/+$/, '') || '/'
}

function parseHref(href) {
  if (!href) return { pathname: '/', hash: '' }
  if (href.startsWith('#')) {
    return { pathname: '/', hash: href.slice(1) }
  }
  const [rawPath, rawHash = ''] = href.split('#')
  return {
    pathname: normalizePath(rawPath),
    hash: rawHash,
  }
}

function scrollToTarget(hash) {
  if (!hash) {
    window.scrollTo({ top: 0, behavior: 'instant' })
    return
  }

  // Wait a frame so newly mounted page sections exist in the DOM.
  requestAnimationFrame(() => {
    const target = document.getElementById(hash)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  })
}

/**
 * Navigates cleanly across pages and section anchors using the browser History API.
 */
export function navigate(href) {
  const { pathname, hash } = parseHref(href)
  const targetUrl = hash ? `${pathname}#${hash}` : pathname
  const currentUrl = `${normalizePath(window.location.pathname)}${window.location.hash}`

  if (currentUrl !== targetUrl) {
    window.history.pushState({}, '', targetUrl)
    window.dispatchEvent(new Event(NAVIGATE_EVENT))
  }

  scrollToTarget(hash)
}

/**
 * Subscribes to current route pathname/hash and returns an `onLinkClick` helper for SPA links.
 */
export function useNavigation() {
  const [locationState, setLocationState] = useState(() => ({
    pathname: normalizePath(window.location.pathname),
    hash: window.location.hash.replace(/^#/, ''),
  }))

  useEffect(() => {
    const syncLocation = () => {
      setLocationState({
        pathname: normalizePath(window.location.pathname),
        hash: window.location.hash.replace(/^#/, ''),
      })
    }

    window.addEventListener('popstate', syncLocation)
    window.addEventListener(NAVIGATE_EVENT, syncLocation)

    return () => {
      window.removeEventListener('popstate', syncLocation)
      window.removeEventListener(NAVIGATE_EVENT, syncLocation)
    }
  }, [])

  const handleLinkClick = useCallback((event, href, afterNavigate) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }

    event.preventDefault()
    navigate(href)
    afterNavigate?.()
  }, [])

  return {
    pathname: locationState.pathname,
    hash: locationState.hash,
    navigate,
    handleLinkClick,
  }
}
