import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import ProgressBar from '../components/ProgressBar';
import LikertScale from '../components/LikertScale';
import SituationCard from '../components/SituationCard';
import questionsData from '../data/questions.json';
import {
  calculateScores,
  clearProgress,
  loadProgress,
  saveProgress,
  saveResult
} from '../utils/scoring';
import {
  areAllQuestionsComplete,
  areRequiredQuestionsComplete,
  buildProgressState,
  createQuizSession,
  getSectionProgress,
  hasSavedAnswers,
  isAnswered,
  normalizeQuizProgress
} from '../utils/quizFlow.js';
import useDocumentTitle from '../hooks/useDocumentTitle';

const AUTO_NEXT_MS = 250;

export default function Quiz() {
  useDocumentTitle(
    'Hồ sơ tự khám phá — UniWay Nghề',
    'Hồ sơ khuynh hướng tự khám phá, thiết kế dựa trên năm chiều của mô hình Big Five.'
  );

  const navigate = useNavigate();
  const autoNextTimer = useRef(null);
  const [session, setSession] = useState(null);
  const [resumeCandidate, setResumeCandidate] = useState(null);
  const [validationMessage, setValidationMessage] = useState('');

  useEffect(() => {
    const candidate = normalizeQuizProgress(loadProgress(), questionsData);
    if (hasSavedAnswers(candidate)) {
      setResumeCandidate(candidate);
    } else {
      setSession(candidate);
      saveProgress(candidate);
    }

    return () => {
      if (autoNextTimer.current) clearTimeout(autoNextTimer.current);
    };
  }, []);

  const questionById = useMemo(
    () => new Map(questionsData.map(question => [question.id, question])),
    []
  );

  const orderedQuestions = useMemo(
    () => session?.order.map(id => questionById.get(id)).filter(Boolean) ?? [],
    [questionById, session?.order]
  );

  const currentQuestion = orderedQuestions[session?.currentIndex ?? 0];
  const sectionProgress = session ? getSectionProgress(questionsData, session.answers) : [];

  const cancelAutoNext = () => {
    if (autoNextTimer.current) {
      clearTimeout(autoNextTimer.current);
      autoNextTimer.current = null;
    }
  };

  const commitSession = (nextSession) => {
    setSession(nextSession);
    saveProgress(nextSession);
  };

  const finishQuiz = (answers) => {
    if (!areRequiredQuestionsComplete(questionsData, answers)) {
      setValidationMessage('Bạn cần trả lời đầy đủ Phần Khám phá và Phần Tình huống trước khi hoàn thành.');
      return;
    }
    if (!areAllQuestionsComplete(questionsData, answers)) {
      setValidationMessage('Hãy chọn một phương án ở câu hiện tại. Bạn luôn có thể chọn “Chưa rõ” hoặc “Khác”.');
      return;
    }

    const result = calculateScores(answers, questionsData);
    saveResult(result);
    clearProgress();
    navigate('/results');
  };

  const advance = (answers = session.answers) => {
    cancelAutoNext();
    setValidationMessage('');
    if (session.currentIndex >= orderedQuestions.length - 1) {
      finishQuiz(answers);
      return;
    }

    commitSession(buildProgressState(session, {
      answers,
      currentIndex: session.currentIndex + 1
    }));
  };

  const handleSelect = (value) => {
    cancelAutoNext();
    const nextAnswers = { ...session.answers, [currentQuestion.id]: value };
    commitSession(buildProgressState(session, { answers: nextAnswers }));
    setValidationMessage('');

    autoNextTimer.current = setTimeout(() => {
      advance(nextAnswers);
    }, AUTO_NEXT_MS);
  };

  const handleBack = () => {
    cancelAutoNext();
    setValidationMessage('');
    if (session.currentIndex === 0) {
      navigate('/');
      return;
    }
    commitSession(buildProgressState(session, { currentIndex: session.currentIndex - 1 }));
  };

  const handleContinue = () => {
    setSession(resumeCandidate);
    saveProgress(resumeCandidate);
    setResumeCandidate(null);
  };

  const handleRestart = () => {
    cancelAutoNext();
    clearProgress();
    const fresh = createQuizSession(questionsData);
    setResumeCandidate(null);
    commitSession(fresh);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />

      <main className="flex-1 w-full max-w-xl mx-auto px-4 py-6 sm:py-8 flex flex-col">
        <header className="mb-6 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-blue-600 mb-2">UniWay Nghề</p>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
            Hồ sơ khuynh hướng tự khám phá, thiết kế dựa trên năm chiều của mô hình Big Five
          </h1>
          <p className="mt-2 text-sm text-slate-600">Mỗi câu chỉ có một lựa chọn. Bạn có thể quay lại để sửa bất cứ lúc nào.</p>
        </header>

        {resumeCandidate && !session && (
          <section className="card my-auto text-center" role="dialog" aria-labelledby="resume-title" aria-describedby="resume-description">
            <div className="mx-auto mb-4 w-12 h-12 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center" aria-hidden="true">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 2m6-2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 id="resume-title" className="text-xl font-bold text-slate-900 mb-2">Bạn có muốn làm tiếp?</h2>
            <p id="resume-description" className="text-sm text-slate-600 mb-6">
              Tiến trình trước đã được lưu trên thiết bị này. Bạn có thể tiếp tục đúng vị trí đang dở hoặc bắt đầu lại.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <button type="button" onClick={handleContinue} className="btn-primary min-h-12 touch-manipulation">
                Làm tiếp
              </button>
              <button type="button" onClick={handleRestart} className="btn-secondary min-h-12 touch-manipulation">
                Làm lại từ đầu
              </button>
            </div>
          </section>
        )}

        {session && currentQuestion && (
          <>
            <div className="mb-6">
              <ProgressBar
                current={session.currentIndex + 1}
                total={orderedQuestions.length}
                section={currentQuestion.section}
                sections={sectionProgress}
              />
            </div>

            <div className="flex-1 flex flex-col justify-center mb-6">
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 sm:p-8" key={currentQuestion.id}>
                {currentQuestion.type === 'likert' ? (
                  <LikertScale
                    question={currentQuestion}
                    selectedValue={session.answers[currentQuestion.id]}
                    onSelect={handleSelect}
                  />
                ) : (
                  <SituationCard
                    question={currentQuestion}
                    selectedValue={session.answers[currentQuestion.id]}
                    onSelect={handleSelect}
                  />
                )}
              </div>
              <p className="min-h-6 mt-3 text-sm text-red-700 text-center" role="alert" aria-live="polite">
                {validationMessage}
              </p>
            </div>

            <div className="flex gap-3 mt-auto pb-2">
              <button
                type="button"
                onClick={handleBack}
                className="min-h-12 px-5 py-3 rounded-xl font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 transition-colors flex-1 touch-manipulation"
              >
                Quay lại
              </button>

              {isAnswered(session.answers, currentQuestion.id) && (
                <button
                  type="button"
                  onClick={() => advance()}
                  className="min-h-12 px-5 py-3 rounded-xl font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors flex-1 shadow-md shadow-blue-200 touch-manipulation"
                >
                  {session.currentIndex === orderedQuestions.length - 1 ? 'Hoàn thành' : 'Tiếp theo'}
                </button>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
