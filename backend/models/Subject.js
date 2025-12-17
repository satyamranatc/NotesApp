import mongoose from "mongoose";

const topicSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    required: true,
  },
  code: {
    type: String,
    required: false,
  },
  language: {
    type: String, // e.g., 'javascript', 'python', 'cpp'
    default: "javascript",
  },
});

const subjectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      unique: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    description: {
      type: String,
      required: true,
    },
    icon: {
      type: String, // Storing lucide icon name or image url
      default: "Code",
    },
    gradient: {
      type: String, // CSS gradient string for the card
      default: "from-blue-500 to-cyan-500",
    },
    topics: [topicSchema],
  },
  {
    timestamps: true,
  }
);

const Subject = mongoose.model("Subject", subjectSchema);

export default Subject;
