import { useEffect, useState } from "react";
import ConfirmationModal from "../../components/modals/confirmationModal.jsx";
import EditModal from "../../components/modals/editModal.jsx";
import "./taskDetails.css";

function TaskDetails() {
  const [task, setTask] = useState(null);
  const [isConfirmationModalOpen, setIsConfirmationModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const taskId = window.location.pathname.split("/").pop();
  const fetchTaskDetails = async () => {
    try {
      const response = await fetch(`/tasks/${taskId}`);
      const data = await response.json();
      console.log("when task arrive", data);
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      setTask(data);
      
    } catch (error) {
      console.error("Error fetching task details:", error);
    }
  };

  useEffect(() => {
    fetchTaskDetails();
  }, []);

  const confirmDelete = async () => {
    try {
      const response = await fetch(`/tasks/${task._id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      window.location.href = document.referrer;
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  const saveChanges = async (updatedTaskData) => {
    try {
      const response = await fetch(`/tasks/${task._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updatedTaskData),
      });

      if (!response.ok) throw new Error("Network response was not ok");
      const newTask = await response.json();
      setTask(newTask); 
      fetchTaskDetails();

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
            <i className="fa-solid fa-trash"></i> Delete Task
          </button>
          <ConfirmationModal
            isOpen={isConfirmationModalOpen}
            onClose={() => setIsConfirmationModalOpen(false)}
            title="Confirm Deletion"
            description={`Are you sure you want to delete ${task?.title} task?`}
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
            <i className="fa-solid fa-pencil-alt"></i> Edit Task
          </button>
          <EditModal
            isOpen={isEditModalOpen}
            onClose={() => setIsEditModalOpen(false)}
            title="Edit Task"
            initialValues={{
              title: `${task?.title}`,
              status: `${task?.status}`,
            }}
            onSave={(taskData) => setTask({ ...task, ...taskData })}
            actionFunction={saveChanges}
            action={["Save Changes"]}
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
        {task ? (
          <>
            <div className="col-md-12 text-center">
              <div className="task-details-card mt-4">
                <h1 className="my-4">{task?.title}</h1>
                <p>
                  <strong>Status:</strong>{" "}
                  {task?.status === "Done" ? (
                    <span className="text-success">
                      Done <i className="fas fa-check-circle"></i>
                    </span>
                  ) : task?.status === "ToDo" ? (
                    <span className="text-danger">
                      TODO <i className="fa-solid fa-screwdriver-wrench"></i>
                    </span>
                  ) : task?.status === "InProgress" ? (
                    <span className="text-primary">
                      In Progress <i className="fa-solid fa-spinner"></i>
                    </span>
                  ) : null}
                </p>
                <p>
                  <strong>Created At:</strong>{" "}
                  {new Date(task?.createdAt).toLocaleDateString("en-GB", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </p>
              </div>
            </div>
          </>
        ) : (
          <p>Loading task details...</p>
        )}
      </div>
    </div>
  );
}
export default TaskDetails;
