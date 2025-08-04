import express from "express";
import notesRoutes from "./routes/notesRoutes.js";
import {connectDB} from "./config/db.js";
import dotenv from "dotenv";
dotenv.config();
const app = express();
const PORT = process.env.PORT || 5001

connectDB();
app.use(express.json());
app.use("/api/notes", notesRoutes)
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
  
});

//mongodb+srv://deekshabhat16:CqPP0PeY6CELZK30@cluster0.qtsh7hj.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0