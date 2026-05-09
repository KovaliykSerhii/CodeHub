import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { questions } from '../../data';
import { ChevronUp, ChevronDown } from 'lucide-react';
import './QuestionDetails.css';

const QuestionDetails = () => {
  const { id } = useParams();
  const q = questions.find(q => q.id === id) || questions[1]; // fallback to q2 for demo

  const [qVote, setQVote] = useState(q.votes);
  const [qUserVote, setQUserVote] = useState(0); // 1 = upvoted, -1 = downvoted, 0 = neutral

  const [aVotes, setAVotes] = useState(
    q.answers ? q.answers.reduce((acc, a) => ({ ...acc, [a.id]: { count: a.votes, userVote: 0 } }), {}) : {}
  );

  const handleQVote = (val) => {
    if (qUserVote === val) {
      setQVote(q.votes);
      setQUserVote(0);
    } else {
      setQVote(q.votes + val);
      setQUserVote(val);
    }
  };

  const handleAVote = (aId, val) => {
    setAVotes(prev => {
      const current = prev[aId];
      if (current.userVote === val) {
        return { ...prev, [aId]: { count: q.answers.find(a => a.id === aId).votes, userVote: 0 } };
      } else {
        return { ...prev, [aId]: { count: q.answers.find(a => a.id === aId).votes + val, userVote: val } };
      }
    });
  };

  return (
    <div className="question-page">
      <div className="breadcrumb">
        <Link to="/">Питання</Link> / <Link to="/tags">Python</Link> / <Link to="/tags/memory">memory</Link>
      </div>

      <div className="page-header">
        <h1 className="page-title">{q.title}</h1>
        <div className="q-meta flex gap-4">
          <div className="q-tags flex gap-2">
            {q.tags.map(tag => <span key={tag} className="badge">{tag}</span>)}
          </div>
          <div className="q-author">
            <span className="author-name">{q.author.name}</span> · {q.author.time} · переглянуто {q.views} разів
          </div>
        </div>
      </div>

      <div className="q-body flex gap-4">
        <div className="vote-controls flex-col items-center">
          <button className={`vote-btn ${qUserVote === 1 ? 'active-vote' : ''}`} onClick={() => handleQVote(1)}>
            <ChevronUp size={24} />
          </button>
          <span className={`vote-score ${qUserVote === 1 ? 'vote-positive' : qUserVote === -1 ? 'vote-negative' : ''}`}>
            {qVote > 0 ? `+${qVote}` : qVote}
          </span>
          <button className={`vote-btn ${qUserVote === -1 ? 'active-vote' : ''}`} onClick={() => handleQVote(-1)}>
            <ChevronDown size={24} />
          </button>
        </div>
        
        <div className="q-content-box">
          <p className="q-text">{q.description}</p>
          {q.codeSnippet && (
            <div className="code-block">
              <code>{q.codeSnippet}</code>
            </div>
          )}
        </div>
      </div>

      <div className="answers-section">
        <h2 className="section-title">{q.answersCount} Відповіді</h2>
        
        <div className="answers-list flex-col gap-4">
          {q.answers && q.answers.map((a) => {
            const aVoteData = aVotes[a.id];
            return (
              <div key={a.id} className={`answer-item card flex gap-4 ${a.isAccepted ? 'accepted-answer' : ''}`}>
                <div className="vote-controls flex-col items-center">
                  <button className={`vote-btn ${aVoteData?.userVote === 1 ? 'active-vote' : ''}`} onClick={() => handleAVote(a.id, 1)}>
                    <ChevronUp size={24} />
                  </button>
                  <span className={`vote-score ${aVoteData?.userVote === 1 ? 'vote-positive' : aVoteData?.userVote === -1 ? 'vote-negative' : ''}`}>
                    {aVoteData?.count > 0 ? `+${aVoteData.count}` : aVoteData?.count}
                  </span>
                  <button className={`vote-btn ${aVoteData?.userVote === -1 ? 'active-vote' : ''}`} onClick={() => handleAVote(a.id, -1)}>
                    <ChevronDown size={24} />
                  </button>
                </div>
                
                <div className="a-content-box flex-col">
                  {a.isAccepted && (
                    <div className="accepted-badge flex justify-between items-center">
                      <span className="flex items-center gap-2">✓ Прийнята відповідь</span>
                      <button className="btn btn-danger btn-sm">Видалити</button>
                    </div>
                  )}
                  <p className="a-text">{a.content}</p>
                  {a.codeSnippet && (
                    <div className="code-block">
                      <code>{a.codeSnippet}</code>
                    </div>
                  )}
                  <div className="a-author align-self-end mt-4">
                    <span className="author-name">{a.author.name}</span> · {a.author.time}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="your-answer-section card mt-4">
        <div className="form-group">
          <label>Ваша відповідь</label>
          <textarea placeholder="Напишіть детальну відповідь..." rows="6"></textarea>
        </div>
        <div className="form-actions flex justify-end gap-3 mt-4">
          <button className="btn btn-outline">Скасувати</button>
          <button className="btn btn-primary">Опублікувати відповідь</button>
        </div>
      </div>
    </div>
  );
};

export default QuestionDetails;
