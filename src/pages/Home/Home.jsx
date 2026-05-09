import { useState } from 'react';
import { Link } from 'react-router-dom';
import { questions } from '../../data';
import './Home.css';

const Home = () => {
  const [activeTab, setActiveTab] = useState('Цікаві');
  const tabs = ['Цікаві', 'З нагородою', 'Гарячі', 'Тиждень', 'Місяць'];

  return (
    <div className="home-page">
      <div className="page-header flex justify-between items-center">
        <h1 className="page-title">Топ питань</h1>
        <Link to="/ask" className="btn btn-primary">+ Задати питання</Link>
      </div>

      <div className="tabs">
        {tabs.map(tab => (
          <button 
            key={tab} 
            className={`tab ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="questions-list">
        {questions.map(q => (
          <div key={q.id} className="question-item card">
            <div className="q-stats">
              <div className="stat">
                <span className="stat-value">{q.votes}</span>
                <span className="stat-label">голосів</span>
              </div>
              <div className={`stat ${q.answersCount > 0 ? 'has-answers' : ''}`}>
                <span className="stat-value">{q.answersCount}</span>
                <span className="stat-label">відп.</span>
              </div>
              <div className="stat">
                <span className="stat-value">{q.views}</span>
                <span className="stat-label">перегл.</span>
              </div>
            </div>
            <div className="q-content">
              <Link to={`/question/${q.id}`} className="q-title">{q.title}</Link>
              <p className="q-desc">{q.description}</p>
              <div className="q-meta flex justify-between items-center">
                <div className="q-tags flex gap-2">
                  {q.tags.map(tag => (
                    <span key={tag} className="badge">{tag}</span>
                  ))}
                </div>
                <div className="q-author">
                  <span className="author-name">{q.author.name}</span>, {q.author.time}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
