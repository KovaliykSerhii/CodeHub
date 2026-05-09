import '../Tags/Placeholder.css';

const Help = () => {
  return (
    <div className="placeholder-page">
      <h1 className="page-title">Довідка</h1>
      <p className="page-subtitle">Часті запитання та правила спільноти.</p>
      
      <div className="card p-4 flex-col gap-4">
        <div>
          <h4 style={{fontWeight: '600', color: 'var(--primary-color)'}}>Як задати хороше питання?</h4>
          <p className="text-muted mt-2 text-sm">Будьте конкретними, додайте код, що відтворює проблему, та розкажіть, що ви вже спробували.</p>
        </div>
        <div style={{borderTop: '1px solid var(--border-color)', paddingTop: '16px'}}>
          <h4 style={{fontWeight: '600', color: 'var(--primary-color)'}}>Як працює репутація?</h4>
          <p className="text-muted mt-2 text-sm">Ви отримуєте бали репутації, коли інші користувачі голосують за ваші питання та відповіді.</p>
        </div>
      </div>
    </div>
  );
};

export default Help;
