import { useEffect, useState } from 'react'

function BackToTop() {
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        function updateVisibility() {
            setIsVisible(window.scrollY > 400)
        }

        updateVisibility()
        window.addEventListener('scroll', updateVisibility, { passive: true })
        return () => window.removeEventListener('scroll', updateVisibility)
    }, [])

    function scrollToTop() {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })
    }

    return (
        <button
            className={`back-to-top${isVisible ? ' is-visible' : ''}`}
            type="button"
            aria-label="Scroll to top"
            tabIndex={isVisible ? 0 : -1}
            onClick={scrollToTop}
        >
            <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 19V5m-7 7 7-7 7 7" />
            </svg>
        </button>
    )
}

export default BackToTop
