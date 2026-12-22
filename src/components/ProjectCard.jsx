function ProjectCard({ fileName, name, description }) {
    return (
        <article className="project-card">
            <div className="window" data-title={fileName}>
                <div className="window-body" />  {/* swap for an <img> later */}
            </div>
            <h3>{name}</h3>
            <p>{description}</p>
        </article>
    )
}

export default ProjectCard