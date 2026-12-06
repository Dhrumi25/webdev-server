import mongoose from "mongoose";

const answerSchema = new mongoose.Schema(
  {
    questionId: String,
    answer: mongoose.Schema.Types.Mixed,
    correct: Boolean,
  },
  { _id: false },
);

const attemptSchema = new mongoose.Schema(
  {
    _id: String,
    quiz: String,
    user: String,
    attemptNumber: Number,
    answers: [answerSchema],
    score: Number,
    submittedAt: Date,
  },
  { collection: "quizattempts" },
);

export default attemptSchema;