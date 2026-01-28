import mongoose from "mongoose";

const optionSchema = new mongoose.Schema({
  text: { type: String, required: true },
  votes: { type: Number, default: 0 }
});

const pollSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: true
    },
    options: {
      type: [optionSchema],
      validate: v => v.length >= 2
    },
    type: {
      type: String,
      enum: ["single", "multiple"],
      required: true
    },
    category: {
      type: String,
      required: true
    },
    expiryDate: {
      type: Date,
      required: true
    },
    createdBy: {
      type: String // user/admin id
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true }
);

export default mongoose.model("Poll", pollSchema);
