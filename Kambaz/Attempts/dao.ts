import model from "./model";
import { v4 as uuidv4 } from "uuid";
import QuizzesDao from "../Quizzes/dao";

function gradeAnswer(question, submitted) {
  if (question.type === "MULTIPLE_CHOICE") {
    const correctChoice = question.choices.find((c) => c.correct);
    return correctChoice && correctChoice._id === submitted;
  }
  if (question.type === "TRUE_FALSE") {
    return question.trueFalseAnswer === submitted;
  }
  if (question.type === "FILL_IN_BLANK") {
    const normalized = String(submitted || "").trim().toLowerCase();
    return (question.possibleAnswers || []).some(
      (a) => a.trim().toLowerCase() === normalized,
    );
  }
  return false;
}

export default function AttemptsDao() {
  const quizzesDao = QuizzesDao();

  async function countAttempts(quizId: string, userId: string) {
    return model.countDocuments({ quiz: quizId, user: userId });
  }

  async function findLastAttempt(quizId: string, userId: string) {
    return model
      .findOne({ quiz: quizId, user: userId })
      .sort({ attemptNumber: -1 });
  }

  async function submitAttempt(
    quizId: string,
    userId: string,
    submittedAnswers: { questionId: string; answer: any }[],
  ) {
    const quiz = await quizzesDao.findQuizById(quizId);
    if (!quiz) return null;

    const previousCount = await countAttempts(quizId, userId);
    const attemptNumber = previousCount + 1;

    let totalScore = 0;
    const gradedAnswers = submittedAnswers.map((submitted) => {
      const question = quiz.questions.find(
        (q: any) => q._id === submitted.questionId,
      );
      const isCorrect = question
        ? gradeAnswer(question, submitted.answer)
        : false;
      if (isCorrect && question) totalScore += question.points || 0;
      return {
        questionId: submitted.questionId,
        answer: submitted.answer,
        correct: isCorrect,
      };
    });

    return model.create({
      _id: uuidv4(),
      quiz: quizId,
      user: userId,
      attemptNumber,
      answers: gradedAnswers,
      score: totalScore,
      submittedAt: new Date(),
    });
  }

  return { countAttempts, findLastAttempt, submitAttempt };
}