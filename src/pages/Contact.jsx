import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Mail, Phone, MapPin, Globe, CheckCircle, AlertCircle } from 'lucide-react';
import { submitContactRequest } from '../redux/slices/contactSlice';
import { showToast, hideToast } from '../redux/slices/uiSlice';

// Validation Schema
const schema = yup.object().shape({
  name: yup.string().required('Name is required').min(2, 'Name is too short'),
  email: yup.string().email('Invalid email address').required('Email is required'),
  subject: yup.string().required('Subject is required'),
  message: yup.string().required('Message is required').min(10, 'Message must be at least 10 characters'),
});

const Contact = () => {
  const dispatch = useDispatch();
  const { submitStatus } = useSelector((state) => state.contact);
  const { toast } = useSelector((state) => state.ui);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    const result = await dispatch(submitContactRequest(data));
    if (submitContactRequest.fulfilled.match(result)) {
      dispatch(showToast({ message: 'Message sent successfully!', type: 'success' }));
      reset();
      // Hide toast after 3 seconds
      setTimeout(() => dispatch(hideToast()), 3000);
    } else {
      dispatch(showToast({ message: 'Failed to send message. Please try again.', type: 'error' }));
      setTimeout(() => dispatch(hideToast()), 3000);
    }
  };

  return (
    <div className="contact-page section-padding">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h1 style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>Get In Touch</h1>
          <p style={{ color: 'var(--text-muted)', maxWidth: '700px', margin: '0 auto', fontSize: '1.1rem' }}>
            Have a question or ready to start your next project? Our team is here to help you prepare for a better tomorrow.
          </p>
        </div>

        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', 
          gap: '4rem' 
        }}>
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div style={{ marginBottom: '3rem' }}>
              <h2 style={{ fontSize: '1.8rem', marginBottom: '2rem' }}>Contact Information</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                  <div style={{ padding: '0.75rem', background: 'var(--bg-purple-tint)', borderRadius: '12px', color: 'var(--primary)' }}>
                    <Mail size={24} />
                  </div>
                  <div>
                    <h4 style={{ fontWeight: 700 }}>Email Us</h4>
                    <p style={{ color: 'var(--text-muted)' }}>info@finebase.com</p>
                    <p style={{ color: 'var(--text-muted)' }}>support@finebase.com</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                  <div style={{ padding: '0.75rem', background: 'var(--bg-purple-tint)', borderRadius: '12px', color: 'var(--primary)' }}>
                    <Phone size={24} />
                  </div>
                  <div>
                    <h4 style={{ fontWeight: 700 }}>Call Us</h4>
                    <p style={{ color: 'var(--text-muted)' }}>+1 (555) 123-4567</p>
                    <p style={{ color: 'var(--text-muted)' }}>Mon - Fri, 9am - 6pm EST</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                  <div style={{ padding: '0.75rem', background: 'var(--bg-purple-tint)', borderRadius: '12px', color: 'var(--primary)' }}>
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 style={{ fontWeight: 700 }}>Visit Us</h4>
                    <p style={{ color: 'var(--text-muted)' }}>123 Innovation Way, Suite 500</p>
                    <p style={{ color: 'var(--text-muted)' }}>Tech City, TC 10101</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Placeholder */}
            <div style={{ 
              width: '100%', 
              height: '250px', 
              background: '#e2e8f0', 
              borderRadius: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'var(--text-muted)',
              border: '1px solid #cbd5e1',
              overflow: 'hidden'
            }}>
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.25280821877!2d-74.11976373946229!3d40.69740344215607!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1652345678901!5m2!1sen!2s" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                title="Office Location"
              ></iframe>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="card"
            style={{ padding: '3rem' }}
          >
            <h2 style={{ fontSize: '1.8rem', marginBottom: '2rem' }}>Send Us a Message</h2>
            <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Full Name</label>
                <input 
                  {...register('name')}
                  type="text" 
                  placeholder="John Doe"
                  style={{ 
                    width: '100%', 
                    padding: '1rem', 
                    borderRadius: '12px', 
                    border: errors.name ? '1px solid #ef4444' : '1px solid #e2e8f0',
                    outline: 'none',
                    transition: 'border-color 0.3s'
                  }}
                  onFocus={(e) => e.target.style.borderColor = 'var(--primary)'}
                  onBlur={(e) => e.target.style.borderColor = errors.name ? '#ef4444' : '#e2e8f0'}
                />
                {errors.name && <p style={{ color: '#ef4444', fontSize: '0.85rem', marginTop: '0.25rem' }}>{errors.name.message}</p>}
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Email Address</label>
                  <input 
                    {...register('email')}
                    type="email" 
                    placeholder="john@example.com"
                    style={{ 
                      width: '100%', 
                      padding: '1rem', 
                      borderRadius: '12px', 
                      border: errors.email ? '1px solid #ef4444' : '1px solid #e2e8f0',
                      outline: 'none'
                    }}
                  />
                  {errors.email && <p style={{ color: '#ef4444', fontSize: '0.85rem', marginTop: '0.25rem' }}>{errors.email.message}</p>}
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Subject</label>
                  <input 
                    {...register('subject')}
                    type="text" 
                    placeholder="Project Inquiry"
                    style={{ 
                      width: '100%', 
                      padding: '1rem', 
                      borderRadius: '12px', 
                      border: errors.subject ? '1px solid #ef4444' : '1px solid #e2e8f0',
                      outline: 'none'
                    }}
                  />
                  {errors.subject && <p style={{ color: '#ef4444', fontSize: '0.85rem', marginTop: '0.25rem' }}>{errors.subject.message}</p>}
                </div>
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Message</label>
                <textarea 
                  {...register('message')}
                  rows="5" 
                  placeholder="How can we help you?"
                  style={{ 
                    width: '100%', 
                    padding: '1rem', 
                    borderRadius: '12px', 
                    border: errors.message ? '1px solid #ef4444' : '1px solid #e2e8f0',
                    outline: 'none',
                    resize: 'none'
                  }}
                ></textarea>
                {errors.message && <p style={{ color: '#ef4444', fontSize: '0.85rem', marginTop: '0.25rem' }}>{errors.message.message}</p>}
              </div>

              <button 
                type="submit" 
                className="btn btn-primary" 
                disabled={submitStatus === 'pending'}
                style={{ width: '100%', padding: '1.25rem', marginTop: '1rem' }}
              >
                {submitStatus === 'pending' ? 'Sending...' : 'Send Message'}
                <Send size={18} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>

    </div>
  );
};

export default Contact;
