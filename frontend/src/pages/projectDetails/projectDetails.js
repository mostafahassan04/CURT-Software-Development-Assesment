import { useEffect, useState } from "react";
import "./projectDetails.css";
import ConfirmationModal from "../../components/modals/confirmationModal";
import EditModal from "../../components/modals/editModal";

function ProjectDetails() {
  const [project, setProject] = useState(null);
  const [task, setTask] = useState(null);
  const [isConfirmationModalOpen, setIsConfirmationModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const projectId = window.location.pathname.split("/").pop();

  const fetchProjectDetails = async () => {
    try {
      const response = await fetch(`/projects/${projectId}`);
      const data = await response.json();
      try {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const projectTasksResponse = await fetch(`/tasks/project/${projectId}`);
        const projectTasksData = await projectTasksResponse.json();
        if (!projectTasksResponse.ok) {
          throw new Error("Network response was not ok");
        }
        setProject({ ...data, tasks: projectTasksData });
      } catch (error) {
        console.error("Error parsing JSON:", error);
      }
    } catch (error) {
      console.error("Error fetching project details:", error);
    }
  };

  useEffect(() => {
    fetchProjectDetails();
  }, []);

  const confirmDelete = async () => {
    try {
      const response = await fetch(`/projects/${project._id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      window.location.href = "/projects";
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  const saveChanges = async (updatedProjectData) => {
    try {
      const response = await fetch(`/projects/${project._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedProjectData),
      });

      if (!response.ok) throw new Error("Network response was not ok");
      const newProject = await response.json();
      setProject(newProject);
      fetchProjectDetails();

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
    } catch (error) {
      console.error("Error saving changes:", error);
    }
  };

  const addTask = async (newTaskData) => {

    newTaskData = { 
    ...newTaskData, 
    projectId: project._id, 
    createdAt: new Date() 
    };
    
    try {
      const response = await fetch(`/tasks/`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newTaskData),
      });

      
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const createdTask = await response.json();
      setTask(createdTask);
      fetchProjectDetails();
    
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
       <div>
         <button
           className="racing-btn ms-2"
           onClick={() => setIsConfirmationModalOpen(true)}
         >
           <i className="fa-solid fa-trash"></i> Delete Project
         </button>
         <ConfirmationModal
           isOpen={isConfirmationModalOpen}
           onClose={() => setIsConfirmationModalOpen(false)}
           title="Confirm Deletion"
           description={`Are you sure you want to delete ${project?.title} project?`}
           actions={
             <>
               <button
                 className="btn btn-danger ms-2"
                 onClick={() => {
                   confirmDelete();
                   setIsConfirmationModalOpen(false);
                 }}
               >
                 Delete
               </button>
               <button
                 className="btn btn-secondary ms-2"
                 onClick={() => setIsConfirmationModalOpen(false)}
               >
                 Cancel
               </button>
             </>
           }
         />

         <button
           className="racing-btn ms-2"
           onClick={() => setIsEditModalOpen(true)}
         >
           <i className="fa-solid fa-pencil-alt"></i> Edit Project
         </button>
         <EditModal
           isOpen={isEditModalOpen}
           onClose={() => setIsEditModalOpen(false)}
           title="Edit Project"
           initialValues={{
             title: `${project?.title}`,
             description: `${project?.description}`,
           }}
           onSave={(projectData) => setProject({ ...project, ...projectData })}
           actionFunction={saveChanges}
           action={["Save Changes"]}
           fields={[
             { name: "title", label: "Title", type: "text" },
             { name: "description", label: "description", type: "text" },
           ]}
         />
         <button
           className="racing-btn ms-2"
           onClick={() => setIsAddModalOpen(true)}
         >
           <i className="fa-solid fa-plus"></i> Add Task
         </button>

         <EditModal
           isOpen={isAddModalOpen}
           onClose={() => setIsAddModalOpen(false)}
           title="Add new task"
           initialValues={{
             title: "",
             status: "ToDo",
           }}
           onSave={(taskData) => setTask({ ...task, ...taskData })}
           actionFunction={addTask}
           action={["Add"]}
           fields={[
             { name: "title", label: "Title", type: "text" },
             {
               name: "status",
               label: "Status",
               type: "select",
               options: [
                 { value: "ToDo", label: "To Do" },
                 { value: "InProgress", label: "In Progress" },
                 { value: "Done", label: "Done" },
               ],
             },
           ]}
         />
       </div>
     </div>
     <div className="row g-4 justify-content-center mb-4">
       {project ? (
         <>
           {/* Project details */}
           <div className="col-md-12 text-center">
             <div className="project-details-card mt-4">
               <h1 className="my-4">{project.title}</h1>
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

           {/* Tasks section */}
           <div className="col-md-12">
             <h3 className="text-center mb-4">Project Tasks</h3>
           </div>

           {project.tasks && project.tasks.length > 0 ? (
             project.tasks.map((task) => (
               <div className="col-md-4 text-center" key={task._id}>
                 <div
                   className="task-card"
                   onClick={() => (window.location.href = `/tasks/${task._id}`)}
                 >
                   <h4>{task.title}</h4>
                   <p>
                     <strong>Status:</strong>{" "}
                     {task.status === "Done" ? (
                       <span className="text-success">
                         Done <i className="fas fa-check-circle"></i>
                       </span>
                     ) : task.status === "ToDo" ? (
                       <span className="text-danger">
                         TODO <i className="fa-solid fa-screwdriver-wrench"></i>
                       </span>
                     ) : task.status === "InProgress" ? (
                       <span className="text-primary">
                         In Progress <i className="fa-solid fa-spinner"></i>
                       </span>
                     ) : null}
                   </p>
                   <p>
                     <strong>Created At:</strong>{" "}
                     {new Date(task.createdAt).toLocaleDateString("en-GB", {
                       day: "2-digit",
                       month: "short",
                       year: "numeric",
                     })}
                   </p>
                 </div>
               </div>
             ))
           ) : (
             <div className="col-md-12 text-center">
               <p>No tasks found for this project.</p>
             </div>
           )}
         </>
       ) : (
         <p>Loading project details...</p>
       )}
     </div>
   </div>
 );

}

export default ProjectDetails;
