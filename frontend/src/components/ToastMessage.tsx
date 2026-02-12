import React from 'react';
import { Toast, ToastContainer } from 'react-bootstrap';
import { useCart } from '../context/CartContext';

export const ToastMessage: React.FC = () => {
  const { toast, hideToast } = useCart();

  return (
    <ToastContainer position="top-end" className="p-3">
      <Toast
        bg={
          toast.variant === 'success'
            ? 'success'
            : toast.variant === 'warning'
            ? 'warning'
            : 'danger'
        }
        onClose={hideToast}
        show={toast.show}
        delay={2500}
        autohide
      >
        <Toast.Body className="text-white">{toast.message}</Toast.Body>
      </Toast>
    </ToastContainer>
  );
};

