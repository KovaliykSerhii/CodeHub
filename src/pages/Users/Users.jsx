import '../Tags/Placeholder.css';

const Users = () => {
  return (
    <div className="placeholder-page">
      <h1 className="page-title">Користувачі</h1>
      <p className="page-subtitle">Знайдіть колег та експертів у різних технологіях.</p>
      
      <div className="grid-list">
        {['Олександр', 'Марія', 'Іван', 'Сергій', 'Олена', 'Дмитро'].map(user => (
          <div key={user} className="card p-4 flex gap-4 items-center">
            <div className="avatar" style={{width: '40px', height: '40px', fontSize: '16px'}}>{user[0]}</div>
            <div className="flex-col">
              <span style={{fontWeight: '600'}}>{user}</span>
              <span className="text-muted text-sm">{(Math.random() * 5000).toFixed(0)} репутація</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Users;
