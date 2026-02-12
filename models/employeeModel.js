import mongoose from "mongoose";

const employeeSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: [true, "Name is required"],
    trim: true 
  },
  course: { 
    type: String, 
    required: [true, "Course is required"],
    trim: true 
  },
  roll_no: { 
    type: String, 
    required: [true, "Roll number is required"],
    unique: true,
    trim: true 
  }
}, { 
  timestamps: true 
});

const Employee = mongoose.model("Employee", employeeSchema);

export default Employee;