import React from 'react';
import { Link } from 'react-router-dom';
import './Auth.css';
function AuthForm({ title, fields, onSubmit, buttonText, isLoading, error, subtext, linkText, linkTo }) {
  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">{title}</h2>
        <form onSubmit={onSubmit} className="auth-form">
          {error && <div className="error-message">{error}</div>}
          {fields.map(field => (
            <div key={field.name} className="form-group">
              <label htmlFor={field.name} className="form-label">{field.label}</label>
              <input
                id={field.name}
                type={field.type || 'text'}
                value={field.value}
                onChange={field.onChange}
                className="form-input"
                required
              />
            </div>
          ))}
          <button type="submit" className="submit-button" disabled={isLoading}>
            {isLoading ? 'Processing...' : buttonText}
          </button>
        </form>
        {subtext && linkTo && linkText && (
          <p className="subtext">
            {subtext}{' '}
            <Link to={linkTo} className="subtext-link">
              {linkText}
            </Link>
          </p>
        )}
      </div>
    </div>
  );
}

export default AuthForm;