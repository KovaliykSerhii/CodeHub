import './LoginModal.css';

const LoginModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content card" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>CODEHUB</h2>
          <h3>Вітаємо в CodeHub</h3>
          <p>Увійдіть, щоб задавати питання та відповідати</p>
        </div>
        
        <div className="social-login flex gap-4">
          <button className="btn btn-outline flex-1">GitHub</button>
          <button className="btn btn-outline flex-1">Google</button>
        </div>
        
        <div className="divider"><span>або</span></div>
        
        <form className="login-form flex-col gap-4">
          <div className="form-group">
            <label>Email адреса *</label>
            <input type="email" placeholder="your@email.com" />
          </div>
          <div className="form-group">
            <label>Пароль *</label>
            <div className="password-input">
              <input type="password" placeholder="Мінімум 8 символів" />
              <button type="button" className="btn-show-pass">Показати</button>
            </div>
            <p className="help-text warning-text">⚠️ Мін. 8 символів, 1 цифра та 1 спецсимвол</p>
            <a href="#" className="forgot-pass">Забули пароль?</a>
          </div>
          
          <button type="button" className="btn btn-primary w-full mt-2">Увійти</button>
        </form>
        
        <div className="modal-footer mt-4">
          <p>Немає акаунту? <a href="#">Зареєструватись →</a></p>
          <div className="registration-prompt mt-4">
            <h4>Реєстрація</h4>
            <button className="btn btn-outline w-full mt-2">Створити акаунт</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
