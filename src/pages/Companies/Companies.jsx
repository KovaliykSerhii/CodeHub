import '../Tags/Placeholder.css';

const Companies = () => {
  return (
    <div className="placeholder-page">
      <h1 className="page-title">Компанії</h1>
      <p className="page-subtitle">Компанії, які використовують CodeHub для пошуку талантів.</p>
      
      <div className="grid-list">
        {['GlobalTech', 'InnovateSoft', 'WebSolutions', 'DataCorp'].map(company => (
          <div key={company} className="card p-4 flex-col gap-2">
            <span style={{fontWeight: '600', fontSize: '18px'}}>{company}</span>
            <span className="text-muted text-sm">📍 Київ, Україна</span>
            <span className="badge" style={{width: 'max-content'}}>Відкриті вакансії: {(Math.random() * 10).toFixed(0)}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Companies;
