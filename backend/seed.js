// seed.js
import mongoose from "mongoose";

// 1. Connect to MongoDB
const MONGO_URI = "mongodb://127.0.0.1:27017/CURT";
await mongoose.connect(MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// 2. Define Schemas
const projectSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  createdAt: { type: Date, default: Date.now },
});

const taskSchema = new mongoose.Schema({
  projectId: { type: mongoose.Schema.Types.ObjectId, ref: "Project" },
  title: { type: String, required: true },
  status: {
    type: String,
    enum: ["ToDo", "InProgress", "Done"],
    default: "ToDo",
  },
  createdAt: { type: Date, default: Date.now },
});

// 3. Create Models
const Project = mongoose.model("Project", projectSchema);
const Task = mongoose.model("Task", taskSchema);

// 4. Insert Mock Data
async function seedData() {
  try {
    // Clear old data
    await Project.deleteMany({});
    await Task.deleteMany({});

    // Create Projects
    const project1 = await Project.create({
      title: "Car Engine Upgrade",
      description: "Enhance performance for the upcoming championship.",
    });

    const project2 = await Project.create({
      title: "Team Strategy Planning",
      description: "Plan pit stops, tire changes, and race tactics.",
    });

    const project3 = await Project.create({
      title: "Race Car Design",
      description: "Design aerodynamic body and sponsor liveries.",
    });

    const project4 = await Project.create({
      title: "Driver Training",
      description: "Prepare drivers with simulators and track practice.",
    });

    // Tasks for project1
    await Task.insertMany([
      {
        projectId: project1._id,
        title: "Install turbocharger",
        status: "Done",
      },
      {
        projectId: project1._id,
        title: "Upgrade exhaust system",
        status: "InProgress",
      },
      {
        projectId: project1._id,
        title: "Test horsepower output",
        status: "ToDo",
      },
    ]);

    // Tasks for project2
    await Task.insertMany([
      { projectId: project2._id, title: "Analyze rival teams", status: "Done" },
      {
        projectId: project2._id,
        title: "Plan pit stop timings",
        status: "InProgress",
      },
      { projectId: project2._id, title: "Fuel load strategy", status: "ToDo" },
    ]);

    // Tasks for project3
    await Task.insertMany([
      {
        projectId: project3._id,
        title: "Sketch aerodynamic design",
        status: "Done",
      },
      {
        projectId: project3._id,
        title: "Apply sponsor logos",
        status: "InProgress",
      },
      { projectId: project3._id, title: "Wind tunnel testing", status: "ToDo" },
    ]);

    // Tasks for project4
    await Task.insertMany([
      { projectId: project4._id, title: "Simulator training", status: "Done" },
      {
        projectId: project4._id,
        title: "Endurance practice",
        status: "InProgress",
      },
      {
        projectId: project4._id,
        title: "Reaction time drills",
        status: "ToDo",
      },
    ]);

    console.log("✅ Racing team mock data inserted successfully!");
    process.exit();
  } catch (err) {
    console.error("❌ Error seeding data:", err);
    process.exit(1);
  }
}

// Run Seeder
seedData();
