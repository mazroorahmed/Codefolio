import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { sendContactMessage } from '../../services/api';

// ContactForm is embedded in both portfolio templates.
// It accepts `username` so the backend knows who to email.
// `dark` prop flips the color scheme to match the Dark template.
const ContactForm = ({ username, dark = false }) => {
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [serverMessage, setServerMessage] = useState('');

  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    setStatus('loading');
    setServerMessage('');
    try {
      // sendContactMessage(username, data) — backend finds the owner's email internally
      const res = await sendContactMessage(username, data);
      setServerMessage(res.data.message);
      setStatus('success');
      reset();
    } catch (err) {
      setServerMessage(err.response?.data?.message || 'Something went wrong. Please try again.');
      setStatus('error');
    }
  };

  const inputClass = `w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 transition-colors
    ${dark
      ? 'bg-gray-800 border-gray-700 text-gray-100 placeholder-gray-500 focus:ring-green-400 focus:border-green-400'
      : 'bg-white border-gray-300 text-gray-800 placeholder-gray-400 focus:ring-blue-500 focus:border-blue-500'
    }`;

  const labelClass = `block text-sm font-medium mb-1 ${dark ? 'text-gray-300' : 'text-gray-700'}`;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-lg mx-auto">
      {/* Visitor name */}
      <div>
        <label className={labelClass}>Your Name</label>
        <input
          className={inputClass}
          placeholder="Jane Smith"
          {...register('name', { required: 'Name is required' })}
        />
        {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
      </div>

      {/* Visitor email */}
      <div>
        <label className={labelClass}>Your Email</label>
        <input
          type="email"
          className={inputClass}
          placeholder="jane@example.com"
          {...register('email', {
            required: 'Email is required',
            pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email' },
          })}
        />
        {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
      </div>

      {/* Message */}
      <div>
        <label className={labelClass}>Message</label>
        <textarea
          className={`${inputClass} resize-none`}
          rows={4}
          placeholder="I'd love to work with you on..."
          {...register('message', {
            required: 'Message is required',
            minLength: { value: 10, message: 'Message must be at least 10 characters' },
          })}
        />
        {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>}
      </div>

      {/* Success / error feedback */}
      {status === 'success' && (
        <div className="p-3 rounded-lg bg-green-500 bg-opacity-20 border border-green-500 text-green-400 text-sm">
          ✓ {serverMessage}
        </div>
      )}
      {status === 'error' && (
        <div className="p-3 rounded-lg bg-red-500 bg-opacity-20 border border-red-400 text-red-400 text-sm">
          {serverMessage}
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={status === 'loading'}
        className={`w-full py-2.5 px-6 rounded-lg font-medium text-sm transition-colors
          ${dark
            ? 'bg-green-400 text-gray-900 hover:bg-green-300 disabled:opacity-50'
            : 'bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50'
          }`}
      >
        {status === 'loading' ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  );
};

export default ContactForm;
