import { EMAIL } from '../constants'

const isMobile = () => /Android|iPhone|iPad|iPod/i.test(navigator.userAgent)

export function composeEmail({ subject = '', body = '' } = {}) {
  const s = encodeURIComponent(subject)
  const b = encodeURIComponent(body)

  if (isMobile()) {
    // Phones: hand over to the default mail app
    window.location.href = `mailto:${EMAIL}?subject=${s}&body=${b}`
  } else {
    // Desktop: open Gmail compose directly (works even with no mail app set up)
    window.open(
      `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${s}&body=${b}`,
      '_blank',
      'noopener,noreferrer'
    )
  }
}