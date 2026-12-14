import { ArrowUpRight, Code2, FolderOpen, Layers3 } from "lucide-react";
import { locations, techStack } from "#constants/index.js";
import WindowWrapper from "#constants/hoc/WindowWrapper.jsx";
import { WindowControls } from "#components/index.js";
import useWindowStore from "#store/window.js";

const DeveloperLab = () => {
    const { openWindow } = useWindowStore();
    const projects = locations.work.children;
    const skills = techStack.flatMap(({ items }) => items);

    return (
        <>
            <div id="window-header">
                <WindowControls target="developerlab" />
                <h2>Developer Lab</h2>
                <span className="developer-live"><span /> Portfolio data</span>
            </div>
            <section className="developer-window">
                <header className="developer-heading">
                    <p className="eyebrow"><Layers3 size={13} /> ENGINEERING SNAPSHOT</p>
                    <h3>A small map of what I’m building.</h3>
                    <p>Counts below come from the projects and skills currently listed in this portfolio.</p>
                </header>
                <div className="developer-stats">
                    <article><FolderOpen size={19} /><strong>{projects.length}</strong><span>projects listed</span></article>
                    <article><Code2 size={19} /><strong>{skills.length}</strong><span>technologies listed</span></article>
                    <article><Layers3 size={19} /><strong>{techStack.length}</strong><span>skill categories</span></article>
                </div>
                <div className="developer-content">
                    <section>
                        <div className="developer-section-title">
                            <h4>Projects</h4>
                            <button type="button" onClick={() => openWindow("finder")}>Open Portfolio <ArrowUpRight size={13} /></button>
                        </div>
                        <div className="developer-projects">
                            {projects.map((project) => (
                                <button
                                    key={project.id}
                                    type="button"
                                    onClick={() => openWindow("finder", project)}
                                >
                                    <img src={project.icon} alt="" />
                                    <span>{project.name}</span>
                                    <ArrowUpRight size={14} />
                                </button>
                            ))}
                        </div>
                    </section>
                    <section>
                        <h4>Technology map</h4>
                        <div className="developer-skills">
                            {techStack.map(({ category, items }) => (
                                <article key={category}>
                                    <h5>{category}</h5>
                                    <div>{items.map((item) => <span key={item}>{item}</span>)}</div>
                                </article>
                            ))}
                        </div>
                    </section>
                </div>
                <p className="developer-footnote">GitHub activity and performance metrics are intentionally omitted until they can be sourced from verified data.</p>
            </section>
        </>
    );
};

export default WindowWrapper(DeveloperLab, "developerlab");
