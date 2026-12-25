import me from '../assets/images/me.webp'
import { FaInstagram, FaGithub, FaLinkedin } from 'react-icons/fa'

const links = [
    { name: 'Instagram', url: 'https://www.instagram.com/o.muratkrca/', Icon: FaInstagram },
    { name: 'GitHub', url: 'https://github.com/Omskka', Icon: FaGithub },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/%C3%B6mer-murat-k%C4%B1rca-4a93a7231/', Icon: FaLinkedin },
]

function renderItems(hidden) {
    return links.map(({ name, url, Icon }) => (
        <span className="scroll-item" key={name}>
            <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={hidden ? -1 : undefined}
            >
                <Icon aria-hidden="true" />
                {name}
            </a>
            <span className="scroll-sep" aria-hidden="true">✦</span>
        </span>
    ))
}
function Hero() {
    return (
        <section className="hero">
            <div className="hero-inner">
                <div className="hero-text">
                    <h1>Hi, I'm <em>Murat.</em> <br />Take a look around.</h1></div>
                <div className="hero-art">
                    <div className="art-orb" />
                    <div className="art-ring" />
                    <div className="art-half" />
                    <div className="art-star art-star--white" />
                    <div className="art-star art-star--sun" />
                    <img className="art-photo" src={me} alt="Murat" fetchPriority="high" />
                    <div className="art-sticker">Open for<br />work</div>
                </div>
            </div>
            <div className="hero-buttons">
                <a className="hero-button" id="see-my-work-bt" href="#work">SEE MY WORK</a>
                <a className="hero-button" href='#contact' id="get-in-touch-bt">GET IN TOUCH</a>
            </div>
            <div className="scroll-container">
                <div className="scroll-track">
                    <div className="scroll-group">{renderItems(false)}</div>
                    <div className="scroll-group" aria-hidden="true">{renderItems(true)}</div>
                </div>
            </div>
        </section >
    )
}

export default Hero