function ProjectCard({ fileName, name, description, url }) {
    return (
        <article className="project-card">
            <a className="project-card-link" href={url} target="_blank" rel="noreferrer">
                <div className="window" data-title={fileName}>
                    <div className="window-body" />
                </div>
                <h3>{name}</h3>
                <p>{description}</p>
            </a>
        </article>
    )
}

export default ProjectCard