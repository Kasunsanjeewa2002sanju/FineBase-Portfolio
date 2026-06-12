import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, AlertCircle, X } from 'lucide-react';
import { hideToast } from '../redux/slices/uiSlice';

const Toast = () => {
  const { toast } = useSelector((state) => state.ui);
  const dispatch = useDispatch();

  useEffect(() => {
    if (toast.visible) {
      const timer = setTimeout(() => {
        dispatch(hideToast());
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [toast.visible, dispatch]);

  return (
    <AnimatePresence>
      {toast.visible && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
          style={{
            position: 'fixed',
            bottom: '2rem',
            right: '2rem',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            padding: '1rem 1.5rem',
            borderRadius: '1rem',
            backgroundColor: 'white',
            color: 'var(--text-main)',
            boxShadow: 'var(--shadow-xl)',
            border: `1px solid ${toast.type === 'success' ? '#10b981' : '#ef4444'}`,
            minWidth: '300px'
          }}
        >
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            backgroundColor: toast.type === 'success' ? '#ecfdf5' : '#fef2f2',
            color: toast.type === 'success' ? '#10b981' : '#ef4444'
          }}>
            {toast.type === 'success' ? <CheckCircle size={24} /> : <AlertCircle size={24} />}
          </div>
          
          <div style={{ flex: 1 }}>
            <p style={{ fontWeight: 700, margin: 0 }}>
              {toast.type === 'success' ? 'Success' : 'Error'}
            </p>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', margin: 0 }}>
              {toast.message}
            </p>
          </div>

          <button 
            onClick={() => dispatch(hideToast())}
            style={{ color: 'var(--text-light)', padding: '0.25rem' }}
          >
            <X size={18} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toast;
