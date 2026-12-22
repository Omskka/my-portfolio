import starWhite from '../assets/svg/star.svg'

function About() {
    return (
        <section className='about'>
            <div className='about-column1'>
                <h2 className='about-title'>About</h2>
            </div>
            <div className='about-column2'>
                <div className='about-description'>
                    <h3>Master's student in Konstanz. I make things for fun and sometimes for class. A few of them are below. </h3>
                </div>
                <div className='about-star'>
                    <img src={starWhite} alt="star logo" width={200} height={100} />
                </div>
            </div>
        </section>
    )
}

export default About
