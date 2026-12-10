import { Form, Button, Alert } from 'react-bootstrap';
import PageBanner from '../components/PageBanner.jsx';
import useForm from '../components/useForm.js';
import { useT } from '../context/LangContext.jsx';

export default function FeedbackPage() {
  const t = useT();
  const req = t({ kh: 'ចាំបាច់ត្រូវបំពេញ', en: 'This field is required' });
  const { values, errors, onChange, handleSubmit, submitted } = useForm(
    { name: '', email: '', phone: '', message: '' },
    {
      name: (v) => (v.trim() ? '' : req),
      email: (v) => (!v || /^\S+@\S+\.\S+$/.test(v) ? '' : t({ kh: 'អ៊ីមែលមិនត្រឹមត្រូវ', en: 'Enter a valid email' })),
      message: (v) => (v.trim() ? '' : req),
    }
  );

  // TODO(backend): POST `data` to the feedback/complaint API endpoint once it exists.
  const submit = handleSubmit((data) => console.info('Feedback (not sent, no API):', data));

  return (
    <>
      <PageBanner title={t({ kh: 'សំនូមពរ', en: 'Feedback' })} />
      <section className="container section-body form-wrap">
        {submitted && (
          <Alert variant="success">
            {t({ kh: 'មតិត្រូវបានកត់ត្រា (ផ្នែកខាងមុខប៉ុណ្ណោះ មិនទាន់ភ្ជាប់ទៅម៉ាស៊ីនបម្រើ)។', en: 'Feedback captured (frontend only, no server connected yet).' })}
          </Alert>
        )}
        <Form noValidate onSubmit={submit}>
          <Form.Group className="mb-3">
            <Form.Label>{t({ kh: 'ឈ្មោះ', en: 'Name' })}</Form.Label>
            <Form.Control name="name" value={values.name} onChange={onChange} isInvalid={!!errors.name} />
            <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control name="email" value={values.email} onChange={onChange} isInvalid={!!errors.email} />
            <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>{t({ kh: 'លេខទូរស័ព្ទ', en: 'Phone number' })}</Form.Label>
            <Form.Control name="phone" value={values.phone} onChange={onChange} />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>{t({ kh: 'សារ', en: 'Message' })}</Form.Label>
            <Form.Control as="textarea" rows={5} name="message" value={values.message} onChange={onChange} isInvalid={!!errors.message} />
            <Form.Control.Feedback type="invalid">{errors.message}</Form.Control.Feedback>
          </Form.Group>
          <Button type="submit" className="btn-brand">{t({ kh: 'បញ្ជូន', en: 'Submit' })}</Button>
        </Form>
      </section>
    </>
  );
}
