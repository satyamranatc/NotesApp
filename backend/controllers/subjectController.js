import Subject from "../models/Subject.js";

// @desc    Get all subjects (for landing page)
// @route   GET /api/subjects
export const getAllSubjects = async (req, res) => {
  try {
    // Return only necessary fields for the card grid to keep it light
    const subjects = await Subject.find({}, 'title slug description icon gradient');
    res.json(subjects);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// @desc    Get single subject with all topics
// @route   GET /api/subjects/:slug
export const getSubjectBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const subject = await Subject.findOne({ slug });

    if (!subject) {
      return res.status(404).json({ message: "Subject not found" });
    }

    res.json(subject);
  } catch (error) {
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};
