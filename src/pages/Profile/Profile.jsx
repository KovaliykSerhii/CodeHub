import { useState } from 'react';
import { currentUser } from '../../data';
import './Profile.css';

const Profile = () => {
  const [activeTab, setActiveTab] = useState('Зведення');
  const tabs = ['Зведення', 'Відповіді', 'Питання', 'Теги', 'Значки'];

  const filteredActivity = activeTab === 'Відповіді' 
    ? currentUser.recentActivity.filter(a => a.type === 'answer')
    : activeTab === 'Питання'
    ? currentUser.recentActivity.filter(a => a.type === 'question')
    : currentUser.recentActivity;

  return (
    <div className="profile-page">
      <div className="profile-header card flex gap-4 items-center">
        <div className="profile-avatar">
          {currentUser.username}
        </div>
        <div className="profile-info flex-col">
          <div className="flex justify-between items-center w-full">
            <h1 className="profile-name">{currentUser.name}</h1>
            <div className="profile-actions flex gap-3">
              <button className="btn btn-outline">Редагувати профіль</button>
              <button className="btn btn-danger">Видалити акаунт</button>
            </div>
          </div>
          <p className="profile-meta">
            {currentUser.role} · {currentUser.skills.join(', ')} · {currentUser.location}
          </p>
          <p className="profile-joined">Учасник з: {currentUser.memberSince}</p>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card card">
          <h3 className="stat-value">{currentUser.reputation.toLocaleString('uk-UA')}</h3>
          <p className="stat-label">Репутація</p>
        </div>
        <div className="stat-card card">
          <h3 className="stat-value">{currentUser.answersCount}</h3>
          <p className="stat-label">Відповіді</p>
        </div>
        <div className="stat-card card">
          <h3 className="stat-value">{currentUser.questionsCount}</h3>
          <p className="stat-label">Питання</p>
        </div>
        <div className="stat-card card">
          <h3 className="stat-value">{currentUser.reach}</h3>
          <p className="stat-label">Охоплення</p>
        </div>
      </div>

      <div className="profile-tabs">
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

      {(activeTab === 'Зведення' || activeTab === 'Значки') && (
        <div className="badges-section card">
          <h3 className="section-title">Значки</h3>
          <div className="badges-list flex gap-4">
            <div className="badge-item">
              <div className="badge-icon gold"></div>
              <span>Золото ×{currentUser.badges.gold}</span>
            </div>
            <div className="badge-item">
              <div className="badge-icon silver"></div>
              <span>Срібло ×{currentUser.badges.silver}</span>
            </div>
            <div className="badge-item">
              <div className="badge-icon bronze"></div>
              <span>Бронза ×{currentUser.badges.bronze}</span>
            </div>
          </div>
        </div>
      )}

      {(activeTab === 'Зведення' || activeTab === 'Відповіді' || activeTab === 'Питання') && (
        <div className="activity-section">
          <h3 className="section-title">
            {activeTab === 'Зведення' ? 'Остання активність' : activeTab === 'Відповіді' ? 'Ваші відповіді' : 'Ваші питання'}
          </h3>
          <div className="activity-list flex-col gap-3">
            {filteredActivity.length > 0 ? filteredActivity.map((act, idx) => (
              <div key={idx} className="activity-item card flex justify-between items-center">
                <div className="flex gap-4 items-center">
                  <span className="activity-type">{act.type === 'answer' ? 'Відповів:' : 'Запитав:'}</span>
                  <span className="activity-title">{act.title}</span>
                </div>
                <div className="activity-meta flex gap-4">
                  <span className="activity-votes">{act.votes} гол.</span>
                  <span className="activity-time">{act.time}</span>
                </div>
              </div>
            )) : <p className="text-muted">Немає активності в цій категорії.</p>}
          </div>
        </div>
      )}

      {activeTab === 'Теги' && (
        <div className="tags-section card p-6">
          <h3 className="section-title">Ваші теги</h3>
          <div className="flex gap-2 mt-4">
            {currentUser.skills.map(skill => (
              <span key={skill} className="badge">{skill}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
