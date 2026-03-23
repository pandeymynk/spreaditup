import { useState } from 'react';

const INITIAL = {
  name: '',
  email: '',
  phone: '',
  company: '',
  industry: '',
  pkg: '',
  message: '',
};

function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = 'Name is required';
  if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
    errors.email = 'A valid email is required';
  if (!form.message.trim()) errors.message = 'Please tell us about your goals';
  return errors;
}

/**
 * Manages contact form state, validation, and submission flag.
 */
export function useFormState() {
  const [form, setForm]     = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [sent, setSent]     = useState(false);

  const setField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const submit = (e) => {
    e.preventDefault();
    const errs = validate(form);
    if (Object.keys(errs).length) {
      setErrors(errs);
      return;
    }
    setSent(true);
  };

  const reset = () => {
    setForm(INITIAL);
    setErrors({});
    setSent(false);
  };

  return { form, errors, sent, setField, submit, reset };
}
