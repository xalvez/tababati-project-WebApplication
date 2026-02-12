import mongoose from "mongoose";

// 1. Define the "Blueprint" (Schema)
const DoctorSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, "Please provide the doctor's name"],
  },
  // We don't need to manually add an 'id' field 
  // because MongoDB automatically creates a unique '_id' for us.
}, { 
  timestamps: true // This adds 'createdAt' and 'updatedAt' automatically
});

// 2. Export the Model
// This checks if the model exists already (important for Next.js hot-reloading)
// and if not, it creates it.
export default mongoose.models.Doctor || mongoose.model("Doctor", DoctorSchema);