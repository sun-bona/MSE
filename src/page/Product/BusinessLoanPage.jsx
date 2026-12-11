import LoanProductPage from '../../components/Product/LoanProductPage.jsx';
import { businessLoan } from '../../data/Product/businessLoan.js';
import '../../styles/loan-product.css';

export default function BusinessLoanPage() {
  return <LoanProductPage product={businessLoan}/>;
}