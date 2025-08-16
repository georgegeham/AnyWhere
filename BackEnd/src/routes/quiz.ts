import { Router } from "express";
import Quiz from "../models/Quizzes";
import { Types } from "mongoose";

const router = Router();

/**
 * @desc Create a new quiz
 */
router.post("/", async (req, res) => {
  try {
    const { title, course, topic, dueDate, questions } = req.body;

    if (!title || !course || !topic || !dueDate || !questions) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const newQuiz = await Quiz.create({
      title,
      course: {
        id: new Types.ObjectId(course.id),
        name: course.name,
        code: course.code,
      },
      topic,
      dueDate,
      questions,
    });

    res.status(201).json(newQuiz);
  } catch (error) {
    res.status(500).json({ message: "Error creating quiz", error });
  }
});

/**
 * @desc Get all quizzes (without answers if dueDate not passed)
 */
router.get("/", async (_req, res) => {
  try {
    const quizzes = await Quiz.find().sort({ createdAt: -1 });
    const now = new Date();

    const safeQuizzes = quizzes.map((quiz) => {
      if (now < quiz.dueDate) {
        const safeQuestions = quiz.questions.map((q) => ({
          question: q.question,
          options: q.options,
          correctAnswer: q.correctAnswer,
        }));
        return { ...quiz.toObject(), questions: safeQuestions };
      }
      return quiz;
    });

    res.status(200).json(safeQuizzes);
  } catch (error) {
    res.status(500).json({ message: "Error fetching quizzes", error });
  }
});

/**
 * @desc Get a single quiz by ID (answers only after dueDate)
 */
router.get("/:id", async (req, res) => {
  try {
    const quiz = await Quiz.findById(req.params.id);
    if (!quiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    const now = new Date();
    if (now < quiz.dueDate) {
      // Hide answers
      const safeQuestions = quiz.questions.map((q) => ({
        question: q.question,
        options: q.options,
        correctAnswer: q.correctAnswer,
      }));
      return res.json({ ...quiz.toObject(), questions: safeQuestions });
    }

    res.json(quiz);
  } catch (error) {
    res.status(500).json({ message: "Error fetching quiz", error });
  }
});

/**
 * @desc Update a quiz
 */
router.put("/:id", async (req, res) => {
  try {
    const updatedQuiz = await Quiz.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedQuiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    res.json(updatedQuiz);
  } catch (error) {
    res.status(500).json({ message: "Error updating quiz", error });
  }
});

/**
 * @desc Delete a quiz
 */
router.delete("/:id", async (req, res) => {
  try {
    const deletedQuiz = await Quiz.findByIdAndDelete(req.params.id);

    if (!deletedQuiz) {
      return res.status(404).json({ message: "Quiz not found" });
    }

    res.json({ message: "Quiz deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting quiz", error });
  }
});

export default router;
