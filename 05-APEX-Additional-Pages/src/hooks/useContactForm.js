import { useState } from 'react';
import { sendContactMessage } from '../api/mockApi.js';

const emptyForm = {
  name: '', email: '', phone: '', category: 'custom-rig', orderId: '',
  subject: '', message: '', updates: true, consent: false,
};

export default function useContactForm() {
  const [form, setForm] = useState(emptyForm);
  const [attachment, setAttachment] = useState(null);
  const [sending, setSending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [ticket, setTicket] = useState('');
  const [error, setError] = useState('');

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    setForm(previous => ({ ...previous, [name]: type === 'checkbox' ? checked : value }));
    setSuccess(false);
    setError('');
  }

  function handleFile(event) {
    const file = event.target.files[0];
    setAttachment(file ? { name: file.name, size: file.size } : null);
    setSuccess(false);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSending(true);
    setSuccess(false);
    setError('');
    try {
      const saved = await sendContactMessage({ ...form, attachment });
      setTicket('APX-' + saved.id);
      setSuccess(true);
    } catch (error) { setError(error.message); }
    finally { setSending(false); }
  }

  return { form, attachment, sending, success, ticket, error, handleChange, handleFile, handleSubmit };
}
