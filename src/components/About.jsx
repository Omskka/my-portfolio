import animation1 from '../assets/images/optimized/animation1.png'
import animation2 from '../assets/images/optimized/animation2.png'
import animation3 from '../assets/images/optimized/animation3.png'
import animation4 from '../assets/images/optimized/animation4.png'

const talkingFrames = [animation1, animation2, animation3, animation4]

function About() {
    return (
        <section className='about'>
            <div className='about-column1'>
                <h2 className='about-title'>About</h2>
            </div>
            <div className='about-column2'>
                <div className='about-character'>
                    <div className='about-description'>
                        <h3>Master's student in Konstanz. I make things for fun and sometimes for class. A few of them are below.</h3>
                    </div>
                    <div className='about-avatar-wrap'>
                        {talkingFrames.map((frame, index) => (
                            <img
                                className={`about-avatar about-avatar--${index + 1}`}
                                key={frame}
                                src={frame}
                                alt={index === 0 ? 'Pixel art portrait of me' : ''}
                                aria-hidden={index !== 0}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About
