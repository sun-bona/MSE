import { Form, Button, Alert } from 'react-bootstrap';
import PageBanner from '../components/PageBanner.jsx';
import useForm from '../components/useForm.js';
import { navItems } from '../data/navData.js';
import { useT } from '../context/LangContext.jsx';

const loanTypes = navItems.find((i) => i.label.en === 'Products').children;

export default function LoanRequestPage() {
  const t = useT();
  const req = t({ kh: 'ចាំបាច់ត្រូវបំពេញ', en: 'This field is required' });
  const { values, errors, onChange, handleSubmit, submitted } = useForm(
    { name: '', phone: '', loanType: '', amount: '', address: '', note: '' },
    {
      name: (v) => (v.trim() ? '' : req),
      phone: (v) => (/^[0-9\s+]{8,15}$/.test(v) ? '' : t({ kh: 'លេខទូរស័ព្ទមិនត្រឹមត្រូវ', en: 'Enter a valid phone number' })),
      loanType: (v) => (v ? '' : req),
      amount: (v) => (Number(v) > 0 ? '' : t({ kh: 'ចំនួនទឹកប្រាក់មិនត្រឹមត្រូវ', en: 'Enter a valid amount' })),
    }
  );

  // TODO(backend): POST `data` to the loan request API endpoint once it exists.
  const submit = handleSubmit((data) => console.info('Loan request (not sent, no API):', data));

  return (
    <>
      <PageBanner title={t({ kh: 'សំណើឥណទាន', en: 'Online Loan Request' })} />
      <section className="container section-body form-wrap">
        {submitted && (
          <Alert variant="success">
            {t({ kh: 'សំណើត្រូវបានកត់ត្រា (ផ្នែកខាងមុខប៉ុណ្ណោះ មិនទាន់ភ្ជាប់ទៅម៉ាស៊ីនបម្រើ)។', en: 'Request captured (frontend only, no server connected yet).' })}
          </Alert>
        )}
        <Form noValidate onSubmit={submit}>
          <Form.Group className="mb-3">
            <Form.Label>{t({ kh: 'ឈ្មោះ', en: 'Full name' })}</Form.Label>
            <Form.Control name="name" value={values.name} onChange={onChange} isInvalid={!!errors.name} />
            <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>{t({ kh: 'លេខទូរស័ព្ទ', en: 'Phone number' })}</Form.Label>
            <Form.Control name="phone" value={values.phone} onChange={onChange} isInvalid={!!errors.phone} />
            <Form.Control.Feedback type="invalid">{errors.phone}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>{t({ kh: 'ប្រភេទឥណទាន', en: 'Loan type' })}</Form.Label>
            <Form.Select name="loanType" value={values.loanType} onChange={onChange} isInvalid={!!errors.loanType}>
              <option value="">--</option>
              {loanTypes.map((l) => <option key={l.path} value={l.path}>{t(l.label)}</option>)}
            </Form.Select>
            <Form.Control.Feedback type="invalid">{errors.loanType}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>{t({ kh: 'ចំនួនទឹកប្រាក់ (USD)', en: 'Amount (USD)' })}</Form.Label>
            <Form.Control type="number" min="0" name="amount" value={values.amount} onChange={onChange} isInvalid={!!errors.amount} />
            <Form.Control.Feedback type="invalid">{errors.amount}</Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>{t({ kh: 'អាសយដ្ឋាន', en: 'Address' })}</Form.Label>
            <Form.Control name="address" value={values.address} onChange={onChange} />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>{t({ kh: 'ចំណាំ', en: 'Note' })}</Form.Label>
            <Form.Control as="textarea" rows={3} name="note" value={values.note} onChange={onChange} />
          </Form.Group>
          <Button type="submit" className="btn-brand">{t({ kh: 'បញ្ជូន', en: 'Submit' })}</Button>
        </Form>
      </section>
    </>
  );
}
