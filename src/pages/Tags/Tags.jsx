import './Placeholder.css';

const Tags = () => {
  return (
    <div className="placeholder-page">
      <h1 className="page-title">Теги</h1>
      <p className="page-subtitle">Тег — це ключове слово, яке допомагає класифікувати ваше питання.</p>
      
      <div className="grid-list">
        {['javascript', 'python', 'react', 'node.js', 'css', 'html', 'c++', 'java', 'sql'].map(tag => (
          <div key={tag} className="card p-4 tag-card">
            <span className="badge">{tag}</span>
            <p className="mt-2 text-muted text-sm">{(Math.random() * 1000).toFixed(0)} питань</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Tags;
