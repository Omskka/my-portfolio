import ProjectCard from './ProjectCard'

const projects = [
    {
        fileName: 'vulnerable-group-detection.exe',
        name: 'Vulnerable Group Detection',
        description: 'YOLOv8-powered accessibility system that detects vulnerable pedestrians and adapts crossing signals for safer journeys.',
        url: 'https://github.com/Omskka/VulnerableGroup_detection',
    },
    {
        fileName: 'owe-mate.apk',
        name: 'OweMate',
        description: 'A cross-platform Flutter app for tracking debts, managing requests, sharing balances, and keeping personal finances organized.',
        url: 'https://github.com/Omskka/OweMate',
    },
    {
        fileName: 're-framed.project',
        name: 'RE:Framed',
        description: 'A collaborative project exploring visual composition and interactive presentation.',
        url: 'https://gitlab.inf.uni-konstanz.de/oemer-murat.kirca/re-framed',
    },
]

const showProjects = false

function Work() {
    return (
        <section className="work" id="work">
            <h2 className="selected-work-title">Selected work</h2>
            {showProjects ? (
                <>
                    <div className="work-column1">
                        {projects.slice(0, 2).map(p => <ProjectCard key={p.fileName} {...p} />)}
                    </div>
                    <div className="work-column2">
                        {projects.slice(2).map(p => <ProjectCard key={p.fileName} {...p} />)}
                    </div>
                </>
            ) : (
                <p className="work-coming-soon">Coming soon</p>
            )}
        </section>
    )
}

export default Work