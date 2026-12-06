import model from "./model";
import { v4 as uuidv4 } from "uuid";

function computePoints(questions: any[] = []) {
  return questions.reduce((sum, q) => sum + (q.points || 0), 0);
}

export default function QuizzesDao() {
  function findQuizzesForCourse(courseId: string) {
    return model.find({ course: courseId });
  }
  function findQuizById(quizId: string) {
    return model.findById(quizId);
  }
  function createQuiz(courseId: string) {
    return model.create({
      _id: uuidv4(),
      course: courseId,
      title: "New Quiz",
      questions: [],
    });
  }
  function updateQuiz(quizId: string, updates: any) {
    if (updates.questions) {
      updates.points = computePoints(updates.questions);
    }
    return model.updateOne({ _id: quizId }, { $set: updates });
  }
  function deleteQuiz(quizId: string) {
    return model.deleteOne({ _id: quizId });
  }
  return {
    findQuizzesForCourse,
    findQuizById,
    createQuiz,
    updateQuiz,
    deleteQuiz,
  };
}