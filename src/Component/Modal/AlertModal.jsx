import React from 'react';
import './AlertModal.css';

const AlertModal = ({ isOpen, type, title, message, onClose }) => {
  if (!isOpen) return null;

  const getIcon = () => {
    switch (type) {
      case 'blocked':
        return '🚫';
      case 'pending':
        return '⚠️';
      case 'success':
        return '✅';
      case 'warning':
        return '⚠️';
      default:
        return 'ℹ️';
    }
  };

  const getTypeClass = () => {
    switch (type) {
      case 'blocked':
        return 'modal-blocked';
      case 'pending':
        return 'modal-pending';
      case 'success':
        return 'modal-success';
      case 'warning':
        return 'modal-warning';
      default:
        return 'modal-info';
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className={`modal-content ${getTypeClass()}`} onClick={(e) => e.stopPropagation()}>
        <div className="modal-icon">
          {getIcon()}
        </div>
        <h3 className="modal-title">{title}</h3>
        <p className="modal-message">{message}</p>
        <button className="modal-button" onClick={onClose}>
          ok
        </button>
      </div>
    </div>
  );
};

export default AlertModal;
