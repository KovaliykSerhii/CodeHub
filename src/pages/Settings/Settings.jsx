import '../Tags/Placeholder.css';

const Settings = () => {
  return (
    <div className="placeholder-page">
      <h1 className="page-title">Налаштування</h1>
      
      <div className="card p-4" style={{maxWidth: '600px'}}>
        <h3 style={{marginBottom: '16px'}}>Особисті дані</h3>
        <div className="flex-col gap-4">
          <div>
            <label style={{display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '600'}}>Ім'я</label>
            <input type="text" defaultValue="Serhii K." />
          </div>
          <div>
            <label style={{display: 'block', marginBottom: '8px', fontSize: '14px', fontWeight: '600'}}>Посада</label>
            <input type="text" defaultValue="Full-stack розробник" />
          </div>
          <button className="btn btn-primary mt-2" style={{alignSelf: 'flex-start'}}>Зберегти зміни</button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
