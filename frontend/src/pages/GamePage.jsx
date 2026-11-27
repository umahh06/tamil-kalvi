import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import GameShell from '../components/games/GameShell';
import MultipleChoiceEngine from '../components/games/MultipleChoiceEngine';
import MatchingPairsEngine from '../components/games/MatchingPairsEngine';
import SequencePuzzleEngine from '../components/games/SequencePuzzleEngine';
import MemoryCardsEngine from '../components/games/MemoryCardsEngine';
import MissingLetterEngine from '../components/games/MissingLetterEngine';
import ResultModal from '../components/games/ResultModal';
import { useProgress } from '../context/ProgressContext';
import { useSoundSettings } from '../context/SoundContext';

import { maruthamGames } from '../data/maruthamData';
import { neithalGames } from '../data/neithalData';
import { paalaiGames } from '../data/paalaiData';

export default function GamePage() {
  const { sectionId, gameId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const levelNum = parseInt(searchParams.get('level') || '1', 10);

  const { recordLevelCompletion } = useProgress();
  const { playSuccess, playTryAgain } = useSoundSettings();

  // Find game & level
  const allGames = [...maruthamGames, ...neithalGames, ...paalaiGames];
  const game = allGames.find((g) => g.id === gameId);
  const currentLevel = game?.levels?.find((lvl) => lvl.level === levelNum) || game?.levels?.[0];

  // Gameplay state
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [showResultModal, setShowResultModal] = useState(false);
  const [resultData, setResultData] = useState(null);

  useEffect(() => {
    // Reset state when level changes
    setCurrentQIndex(0);
    setScore(0);
    setHintsUsed(0);
    setSelectedAnswer(null);
    setIsAnswerSubmitted(false);
    setIsCorrect(false);
    setFeedback(null);
    setShowResultModal(false);
    setResultData(null);
  }, [gameId, levelNum]);

  if (!game || !currentLevel) {
    return <div className="p-8 text-center">Loading game level...</div>;
  }

  const questions = currentLevel.questions || [];
  const totalQuestions = questions.length || 1;
  const currentQ = questions[currentQIndex];

  // Handle Multiple Choice / Picture Quiz answer
  const handleSelectMCAnswer = (answer) => {
    if (isAnswerSubmitted) return;
    setSelectedAnswer(answer);
    setIsAnswerSubmitted(true);

    const correct = answer === currentQ.correctAnswer;
    setIsCorrect(correct);

    if (correct) {
      playSuccess();
      const points = 10;
      setScore((prev) => prev + points);
      setFeedback({
        type: 'success',
        text: 'Super! That is the correct answer!',
        textTa: 'சபாஷ்! மிகச் சரியான விடை!'
      });

      setTimeout(() => {
        advanceNextQuestion(score + points);
      }, 1200);
    } else {
      playTryAgain();
      setFeedback({
        type: 'error',
        text: `Not quite! The correct answer is: ${currentQ.correctAnswer}`,
        textTa: `பரவாயில்லை! சரியான விடை: ${currentQ.correctAnswer}`
      });

      setTimeout(() => {
        advanceNextQuestion(score);
      }, 1800);
    }
  };

  const advanceNextQuestion = (latestScore) => {
    setSelectedAnswer(null);
    setIsAnswerSubmitted(false);
    setFeedback(null);

    if (currentQIndex + 1 < questions.length) {
      setCurrentQIndex((prev) => prev + 1);
    } else {
      // Completed all questions in this level
      finishLevel(latestScore, questions.length * 10);
    }
  };

  // Handle Sequence / Matching / Memory completion directly
  const handleEngineComplete = (earnedScore, maxScore) => {
    finishLevel(earnedScore, maxScore);
  };

  const finishLevel = async (earnedScore, maxScore) => {
    const res = await recordLevelCompletion({
      sectionId,
      gameId,
      level: levelNum,
      score: earnedScore,
      maxScore,
      hintsUsed,
    });

    setResultData({
      stars: res.stars_earned,
      tokens: res.tokens_earned,
      score: earnedScore,
      maxScore,
      message: res.message,
      messageTa: res.message_ta,
      hasNextLevel: levelNum < (game.levels?.length || 5),
    });
    setShowResultModal(true);
  };

  // Hint action
  const handleUseHint = () => {
    if (currentQ?.hint) {
      setHintsUsed((prev) => prev + 1);
      setFeedback({
        type: 'info',
        text: currentQ.hint,
        textTa: currentQ.hintTa || currentQ.hint
      });
    }
  };

  return (
    <div className="bg-kolam-pattern min-h-screen pb-16">
      
      <GameShell
        title={game.title}
        titleTa={game.titleTa}
        sectionId={sectionId}
        level={levelNum}
        currentQuestionIndex={currentQIndex}
        totalQuestions={totalQuestions}
        score={score}
        onUseHint={currentQ?.hint ? handleUseHint : null}
        audioTextToSpeak={currentQ?.audioText || currentQ?.questionTa || game.titleTa}
        feedback={feedback}
      >
        {/* Render appropriate interactive engine */}
        {game.type === 'multiple_choice' || game.type === 'picture_quiz' ? (
          <MultipleChoiceEngine
            question={currentQ}
            selectedAnswer={selectedAnswer}
            onSelectAnswer={handleSelectMCAnswer}
            isAnswerSubmitted={isAnswerSubmitted}
            isCorrect={isCorrect}
          />
        ) : game.type === 'matching_pairs' ? (
          <MatchingPairsEngine
            pairs={currentLevel.pairs || []}
            onComplete={handleEngineComplete}
          />
        ) : game.type === 'sequence_puzzle' ? (
          <SequencePuzzleEngine
            prompt={currentLevel.prompt}
            promptTa={currentLevel.promptTa}
            steps={currentLevel.steps || []}
            onComplete={handleEngineComplete}
          />
        ) : game.type === 'memory_cards' ? (
          <MemoryCardsEngine
            cards={currentLevel.cards || []}
            onComplete={handleEngineComplete}
          />
        ) : game.type === 'missing_letter' ? (
          <MissingLetterEngine
            question={currentQ}
            onComplete={(s, m) => advanceNextQuestion(score + s)}
          />
        ) : (
          <div>Game engine loading...</div>
        )}
      </GameShell>

      {/* Level Complete Modal */}
      {resultData && (
        <ResultModal
          isOpen={showResultModal}
          stars={resultData.stars}
          tokens={resultData.tokens}
          score={resultData.score}
          maxScore={resultData.maxScore}
          message={resultData.message}
          messageTa={resultData.messageTa}
          hasNextLevel={resultData.hasNextLevel}
          onNextLevel={() => {
            setShowResultModal(false);
            navigate(`/section/${sectionId}/game/${gameId}/play?level=${levelNum + 1}`);
          }}
          onReplay={() => {
            setShowResultModal(false);
            setCurrentQIndex(0);
            setScore(0);
          }}
          onBackToMap={() => {
            setShowResultModal(false);
            navigate(`/section/${sectionId}/game/${gameId}/levels`);
          }}
        />
      )}

    </div>
  );
}
