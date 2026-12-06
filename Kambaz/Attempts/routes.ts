import AttemptsDao from "./dao";
import QuizzesDao from "../Quizzes/dao";

export default function AttemptRoutes(app) {
  const dao = AttemptsDao();
  const quizzesDao = QuizzesDao();

  const getLastAttempt = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const { quizId } = req.params;
    const attempt = await dao.findLastAttempt(quizId, currentUser._id);
    res.json(attempt);
  };

  const getAttemptCount = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const { quizId } = req.params;
    const count = await dao.countAttempts(quizId, currentUser._id);
    res.json({ count });
  };

  const submitAttempt = async (req, res) => {
    const currentUser = req.session["currentUser"];
    if (!currentUser) {
      res.sendStatus(401);
      return;
    }
    const { quizId } = req.params;

    const quiz = await quizzesDao.findQuizById(quizId);
    if (!quiz) {
      res.sendStatus(404);
      return;
    }
    const alreadyTaken = await dao.countAttempts(quizId, currentUser._id);
    const allowed = quiz.multipleAttempts ? quiz.howManyAttempts : 1;
    if (alreadyTaken >= allowed) {
      res.status(403).json({ message: "No attempts remaining" });
      return;
    }

    const attempt = await dao.submitAttempt(
      quizId,
      currentUser._id,
      req.body.answers,
    );
    res.json(attempt);
  };

  app.get("/api/quizzes/:quizId/attempts/last", getLastAttempt);
  app.get("/api/quizzes/:quizId/attempts/count", getAttemptCount);
  app.post("/api/quizzes/:quizId/attempts", submitAttempt);
}