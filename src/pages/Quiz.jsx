import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, RotateCcw, Trophy, X } from 'lucide-react';
import PageIntro from '../components/PageIntro.jsx';
import { quizQuestions } from '../data/quizData.js';

export default function Quiz() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [complete, setComplete] = useState(false);

  const question = quizQuestions[current];
  const score = answers.reduce((total, answer, index) => total + (answer === quizQuestions[index].answer ? 1 : 0), 0);

  function submitAnswer() {
    if (selected === null) return;
    const updatedAnswers = [...answers, selected];
    setAnswers(updatedAnswers);
    setSelected(null);
    if (current === quizQuestions.length - 1) {
      const finalScore = updatedAnswers.reduce((total, answer, index) => total + (answer === quizQuestions[index].answer ? 1 : 0), 0);
      window.localStorage.setItem('oceancare-quiz-result', JSON.stringify({
        score: finalScore,
        total: quizQuestions.length,
        completedAt: new Date().toISOString(),
      }));
      setComplete(true);
    } else {
      setCurrent(current + 1);
    }
  }

  function restartQuiz() {
    setCurrent(0);
    setSelected(null);
    setAnswers([]);
    setComplete(false);
  }

  return (
    <>
      <PageIntro eyebrow="Curiosity check" title={<>Ten questions.<br /><em>A deeper blue view.</em></>} description="A friendly check-in on the marine life, ocean science, and conservation ideas from across OceanCare. Take your time—learning is the point." />
      <section className="quiz-section">
        <div className="quiz-card">
          <div className="quiz-card-top">
            <span className="quiz-label">{complete ? 'Your ocean snapshot' : 'The OceanCare quiz'}</span>
            <span className="quiz-count">{complete ? '10 / 10' : `${current + 1} / ${quizQuestions.length}`}</span>
          </div>
          <div className="quiz-progress-track" role="progressbar" aria-label="Quiz progress" aria-valuenow={complete ? 100 : Math.round((current / quizQuestions.length) * 100)} aria-valuemin="0" aria-valuemax="100">
            <div className="quiz-progress-bar" style={{ width: `${complete ? 100 : (current / quizQuestions.length) * 100}%` }} />
          </div>
          {!complete ? (
            <div className="question-content">
              <span className="eyebrow">Question {String(current + 1).padStart(2, '0')}</span>
              <h2>{question.question}</h2>
              <div className="answer-list" role="group" aria-label="Answer choices">
                {question.options.map((option, index) => (
                  <button type="button" className={`answer-option${selected === index ? ' answer-selected' : ''}`} key={option} onClick={() => setSelected(index)}>
                    <span className="answer-letter">{String.fromCharCode(65 + index)}</span>{option}
                    {selected === index && <Check size={17} className="answer-check" />}
                  </button>
                ))}
              </div>
              <div className="quiz-controls">
                <span>{selected === null ? 'Choose the answer that feels right' : 'Answer selected — ready when you are'}</span>
                <button type="button" className="button button-dark" onClick={submitAnswer} disabled={selected === null}>
                  {current === quizQuestions.length - 1 ? 'See my results' : 'Next question'} <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ) : (
            <div className="quiz-results">
              <div className="result-badge"><Trophy size={28} /></div>
              <span className="eyebrow">You made it through</span>
              <h2>{score}<span> / {quizQuestions.length}</span></h2>
              <p>{score >= 8 ? 'Wonderful work. Your ocean knowledge is making waves.' : score >= 5 ? 'A lovely start. There’s always more to discover beneath the surface.' : 'Every ocean expert starts with a first question. Keep exploring and try again.'}</p>
              <div className="result-review">
                <h3>Your answers, revisited</h3>
                {quizQuestions.map((item, index) => {
                  const correct = answers[index] === item.answer;
                  return (
                    <div className={`review-item ${correct ? 'review-correct' : 'review-incorrect'}`} key={item.question}>
                      <div className="review-heading"><span className="review-status">{correct ? <Check size={15} /> : <X size={15} />}</span><strong>{String(index + 1).padStart(2, '0')}. {item.question}</strong></div>
                      <p><b>Correct answer:</b> {item.options[item.answer]}</p>
                      {!correct && <p><b>Your answer:</b> {item.options[answers[index]]}</p>}
                      <p className="review-explanation">{item.explanation}</p>
                    </div>
                  );
                })}
              </div>
              <button type="button" className="button button-dark" onClick={restartQuiz}><RotateCcw size={16} /> Try again</button>
            </div>
          )}
        </div>
        <p className="quiz-note"><ArrowLeft size={14} /> No time limit, no pressure. Your last completed score is saved on this device.</p>
      </section>
    </>
  );
}
