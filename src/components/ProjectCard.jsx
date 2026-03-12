import { useNavigate } from "react-router-dom";

function ProjectCard({ project }) {
  const navigate = useNavigate();

  return (
    <div
      className="border rounded p-4 shadow hover:shadow-lg cursor-pointer"
      onClick={() => navigate(`/dpr/${project.id}`)}
    >
      <h3 className="text-lg font-semibold">{project.name}</h3>

      <p className="text-sm text-gray-500">
        Location: {project.location}
      </p>

      <p className="text-sm">
        Start Date: {project.startDate}
      </p>

      <span
        className={`text-xs px-2 py-1 rounded ${
          project.status === "Active"
            ? "bg-green-200 text-green-700"
            : "bg-gray-200"
        }`}
      >
        {project.status}
      </span>
    </div>
  );
}

export default ProjectCard;