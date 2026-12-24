
import { useState } from 'react'

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    function closeMenu() {
        setIsMenuOpen(false)
    }

    return (
        <nav className="navbar" id="top">
            <a className="navbar-brand" href="#top">Ömer Murat Kirca</a>
            <button
                className="navbar-toggle"
                type="button"
                aria-expanded={isMenuOpen}
                aria-controls="primary-navigation"
                aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
                <span className="navbar-toggle-text">{isMenuOpen ? 'Close' : 'Menu'}</span>
                <span className={`navbar-toggle-icon${isMenuOpen ? ' is-open' : ''}`} aria-hidden="true">
                    <span />
                    <span />
                    <span />
                </span>
            </button>
            <ul
                className={`navbar-list${isMenuOpen ? ' is-open' : ''}`}
                id="primary-navigation"
            >
                <li><a href="#about" onClick={closeMenu}>About</a></li>
                <li><a href="#work" onClick={closeMenu}>Work</a></li>
                <li><a href="#contact" onClick={closeMenu}>Contact</a></li>
                <li><a href="/src/assets/resume.pdf" download onClick={closeMenu}>Download CV</a></li>
            </ul>
        </nav>
    )
}

export default Navbar
