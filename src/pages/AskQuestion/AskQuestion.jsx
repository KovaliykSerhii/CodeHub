import { tipsForAsking } from '../../data';
import './AskQuestion.css';

const AskQuestion = () => {
  return (
    <div className="ask-page">
      <div className="page-header">
        <h1 className="page-title">Задати питання</h1>
        <p className="page-subtitle">Детальне й конкретне питання швидше отримає хорошу відповідь</p>
      </div>

      <div className="ask-content flex gap-4">
        <div className="ask-form flex-col gap-4">
          <div className="form-section card">
            <h3 className="section-title">Основне</h3>
            
            <div className="form-group">
              <label>Заголовок питання *</label>
              <p className="help-text">Будьте конкретними — уявіть що ставите питання колезі</p>
              <input type="text" placeholder="Наприклад: Як усунути витік пам'яті в Python?" className="error-input" />
              <p className="error-text">⚠️ Заголовок занадто короткий — мінімум 15 символів</p>
            </div>

            <div className="form-group">
              <label>Опис проблеми *</label>
              <p className="help-text">Включіть повідомлення про помилки та що вже спробували</p>
              <textarea placeholder="Опишіть проблему докладно..." rows="6"></textarea>
            </div>
          </div>

          <div className="form-section card">
            <h3 className="section-title">Код та оточення</h3>
            
            <div className="form-group">
              <label>Мінімальний відтворюваний приклад</label>
              <p className="help-text">Вставте код що демонструє проблему</p>
              <div className="code-editor-mock">
                <code>// Мінімальний код що відтворює проблему...</code>
              </div>
            </div>
          </div>

          <div className="form-section card">
            <h3 className="section-title">Класифікація</h3>
            
            <div className="form-group">
              <label>Теги *</label>
              <p className="help-text">Додайте до 5 тегів що описують тему питання</p>
              <input type="text" placeholder="react-native, javascript, ios..." />
              <div className="tags-suggestions flex gap-2 mt-2">
                <span className="badge">react-native</span>
                <span className="badge">javascript</span>
                <span className="badge">python</span>
                <span className="badge">ios</span>
                <span className="badge">node.js</span>
              </div>
            </div>
          </div>

          <div className="form-actions flex justify-end gap-3 mt-4">
            <button className="btn btn-outline">Скасувати</button>
            <button className="btn btn-primary">Опублікувати питання</button>
          </div>
        </div>

        <aside className="ask-sidebar card">
          <div className="tips-header">
            💡 Поради для кращого питання
          </div>
          <ul className="tips-list flex-col gap-3">
            {tipsForAsking.map((tip, idx) => (
              <li key={idx} className="tip-item">• {tip}</li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
};

export default AskQuestion;
