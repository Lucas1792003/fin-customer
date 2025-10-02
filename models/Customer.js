import mongoose from "mongoose";

const customerSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    dateOfBirth: { type: Date },
    memberNumber: { type: Number, required: true, unique: true, index: true },
    interests: { type: [String], default: [] },
  },
  { timestamps: true }
);

const Customer =
  mongoose.models.customer || mongoose.model("customer", customerSchema);

export default Customer;
