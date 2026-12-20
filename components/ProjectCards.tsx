import { SheetLink } from '@/components/SheetLink';
import { PROJECTS, getRole } from '@/content/profile';

/** The projects from before the platform work, each with one figure. */
export function ProjectCards() {
    return (
        <ul className="projects">
            {PROJECTS.map((project) => (
                <li key={project.title} className="project">
                    <p className="project__metric">
                        {project.metric === 'lights' ? (
                            <span className="lights" aria-hidden="true">
                                <span />
                                <span />
                                <span />
                            </span>
                        ) : (
                            <span className="project__value">{project.metric}</span>
                        )}
                        <span className="project__unit">{project.unit}</span>
                    </p>
                    <h3>{project.title}</h3>
                    <p className="project__text">{project.text}</p>
                    <p className="project__where">
                        {project.where}, {project.when}
                    </p>
                    <p className="project__link">
                        {project.link ? (
                            <a href={project.link.href} rel="noopener">
                                {project.link.label}
                            </a>
                        ) : (
                            <SheetLink href={`/experience/#${project.role}`}>
                                Role: {getRole(project.role).short}
                            </SheetLink>
                        )}
                    </p>
                </li>
            ))}
        </ul>
    );
}
