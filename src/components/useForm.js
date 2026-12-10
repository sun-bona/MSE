import { useState } from 'react';

// Minimal form state + validation. `rules` maps field -> (value) => error | ''.
export default function useForm(initial, rules) {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const onChange = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((er) => ({ ...er, [name]: '' }));
  };

  const handleSubmit = (onValid) => (e) => {
    e.preventDefault();
    const next = {};
    Object.keys(rules).forEach((k) => {
      const msg = rules[k](values[k], values);
      if (msg) next[k] = msg;
    });
    setErrors(next);
    if (Object.keys(next).length === 0) {
      onValid(values);
      setSubmitted(true);
      setValues(initial);
    }
  };
  return { values, errors, onChange, handleSubmit, submitted, setSubmitted };
}
