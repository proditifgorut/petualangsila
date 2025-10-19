import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { quizData } from '../../data/quiz';
import { CheckCircle, XCircle, Award, ArrowRight } from 'lucide-react';
import { useGame } from '../../context/GameContext';

interface QuizProps {
  levelId: number;
}

const Quiz: React.FC<QuizProps> = ({ levelId }) => {
  const navigate = useNavigate();
  const questions = quizData[levelId];
  const { addScore, completeMission } = useGame();

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isQuizFinished, setIsQuizFinished] = useState(false);

  const handleAnswerClick = (answerIndex: number) => {
    if (isAnswered) return;

    setSelectedAnswer(answerIndex);
    setIsAnswered(true);

    if (answerIndex === questions[currentQuestionIndex].correctAnswerIndex) {
      setQuizScore(prevScore => prevScore + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      const pointsPerCorrectAnswer = 150;
      addScore(quizScore * pointsPerCorrectAnswer);
      completeMission(levelId);
      setIsQuizFinished(true);
    }
  };

  const getButtonClass = (index: number) => {
    if (!isAnswered) {
      return 'bg-white hover:bg-brand-light';
    }
    if (index === questions[currentQuestionIndex].correctAnswerIndex) {
      return 'bg-green-200 border-green-500';
    }
    if (index === selectedAnswer) {
      return 'bg-red-200 border-red-500';
    }
    return 'bg-white opacity-60';
  };

  if (isQuizFinished) {
    return (
      <main className="flex-1 relative p-6 md:p-10 flex flex-col items-center justify-center bg-brand-light">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center bg-white p-10 rounded-2xl shadow-xl max-w-lg w-full"
        >
          <Award size={64} className="mx-auto text-yellow-500 mb-4" />
          <h2 className="text-3xl font-bold text-brand-dark mb-2">Kuis Selesai!</h2>
          <p className="text-gray-600 mb-6">Kamu telah menyelesaikan kuis untuk Sila ke-{levelId}.</p>
          <div className="bg-cream p-4 rounded-lg mb-8">
            <p className="text-lg text-brand-dark">Skor Akhir:</p>
            <p className="text-5xl font-bold text-brand-orange">{quizScore} / {questions.length}</p>
          </div>
          <button
            onClick={() => navigate('/levels')}
            className="w-full bg-brand-orange text-white font-bold py-3 rounded-full shadow-lg hover:bg-opacity-90 transition-all transform hover:scale-105"
          >
            Kembali ke Peta
          </button>
        </motion.div>
      </main>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <main className="flex-1 relative p-4 md:p-10 flex flex-col items-center justify-center bg-brand-light">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestionIndex}
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.3 }}
          className="bg-white p-6 md:p-8 rounded-2xl shadow-xl max-w-2xl w-full"
        >
          <p className="text-sm font-semibold text-brand-orange mb-2">Pertanyaan {currentQuestionIndex + 1} dari {questions.length}</p>
          <h2 className="text-xl md:text-2xl font-bold text-brand-dark mb-6">{currentQuestion.question}</h2>

          <div className="space-y-3">
            {currentQuestion.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswerClick(index)}
                disabled={isAnswered}
                className={`w-full text-left p-4 rounded-lg border-2 transition-all duration-300 flex justify-between items-center ${getButtonClass(index)}`}
              >
                <span className="font-medium text-brand-dark">{option}</span>
                {isAnswered && index === questions[currentQuestionIndex].correctAnswerIndex && <CheckCircle className="text-green-600" />}
                {isAnswered && index === selectedAnswer && index !== questions[currentQuestionIndex].correctAnswerIndex && <XCircle className="text-red-600" />}
              </button>
            ))}
          </div>

          {isAnswered && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 p-4 bg-cream rounded-lg"
            >
              <p className="font-semibold text-brand-dark">Penjelasan:</p>
              <p className="text-sm text-gray-700">{currentQuestion.explanation}</p>
              <button
                onClick={handleNextQuestion}
                className="w-full mt-4 bg-brand-teal text-brand-dark font-bold py-3 rounded-full shadow-md flex items-center justify-center gap-2 hover:bg-opacity-90"
              >
                {currentQuestionIndex < questions.length - 1 ? 'Lanjut' : 'Lihat Hasil'}
                <ArrowRight size={20} />
              </button>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </main>
  );
};

export default Quiz;
