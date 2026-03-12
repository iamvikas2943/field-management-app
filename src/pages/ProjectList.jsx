import projects from "../data/projects";
import ProjectCard from "../components/ProjectCard";

function ProjectList() {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">
        Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-4">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
          />
        ))}
      </div>
    </div>
  );
}

export default ProjectList;