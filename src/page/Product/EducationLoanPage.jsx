import LoanProductPage from '../../components/Product/LoanProductPage.jsx';
import { educationLoan } from '../../data/Product/educationLoan.js';
import '../../styles/loan-product.css';

export default function EducationLoanPage() {
  return <LoanProductPage product={educationLoan}/>;
}