import ProjectCard from './ProjectCard'

const projects = [
    { fileName: 'project_01.exe', name: 'Project One', description: 'One line about it.' },
    { fileName: 'project_02.exe', name: 'Project Two', description: 'One line about it.' },
    { fileName: 'project_03.exe', name: 'Project Three', description: 'One line about it.' },
    { fileName: 'project_04.exe', name: 'Project Four', description: 'One line about it.' },
    { fileName: 'project_05.exe', name: 'Project Five', description: 'One line about it.' },
    { fileName: 'project_06.exe', name: 'Project Six', description: 'One line about it.' },
]

function Work() {
    return (
        <section className="work" id="work">
            <h2 className="selected-work-title">Selected work</h2>
            <div className="work-column1">
                {projects.slice(0, 3).map(p => <ProjectCard key={p.fileName} {...p} />)}
            </div>
            <div className="work-column2">
                {projects.slice(3).map(p => <ProjectCard key={p.fileName} {...p} />)}
            </div>
        </section>
    )
}

export default Work