import { useEffect, useState } from "react";
import "./projects.css";
import EditModal from "../../components/modals/editModal";

function Projects() {
  const [projects, setProjects] = useState([]);
  const [project, setProject] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const fetchProjects = async () => {
    try {
      const response = await fetch("/projects/"); // works if proxy set
      const data = await response.json();
      setProjects(data);
    } catch (error) {
      console.error("Error fetching projects:", error);
    }
  };
  
  useEffect(() => {

    fetchProjects();
  }, []);

  const addProject = async (newProjectData) => {
        newProjectData = {
          ...newProjectData,
          createdAt: new Date(),
        };
    try {
      const response = await fetch(`/projects/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newProjectData),
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const createdProject = await response.json();
      setProject(createdProject);
      fetchProjects();

    } catch (error) {
      console.error("Error saving changes:", error);
    }
  };


  return (
    <div className="container">
      <div className="action-buttons mt-3 d-flex justify-content-between">
        <div>
          <button
            className="racing-btn"
            onClick={() => (window.location.href = document.referrer)}
          >
            <i className="fa-solid fa-arrow-left"></i>
          </button>
        </div>
        <button
          className="racing-btn ms-2"
          onClick={() => setIsAddModalOpen(true)}
        >
          <i className="fa-solid fa-plus"></i> Add Project
        </button>
        <EditModal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          title="Add new project"
          initialValues={{
            title: "",
            description: "",
          }}
          onSave={(projectData) => setProject({ ...project, ...projectData })}
          actionFunction={addProject}
          action={["Add"]}
          fields={[
            { name: "title", label: "Title", type: "text" },
            { name: "description", label: "description", type: "text" },
          ]}
        />
      </div>
      <h1 className="my-projects-title text-center">My Projects</h1>
      <div className="row g-4 mb-4 justify-content-center">
        {projects.map((project) => (
          <div className="col-md-4" key={project._id}>
            <div
              className="project-card text-center "
              onClick={() =>
                (window.location.href = `/projects/${project._id}`)
              }
            >
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <p>
                <strong>Created At:</strong>{" "}
                {new Date(project.createdAt).toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
export default Projects;
