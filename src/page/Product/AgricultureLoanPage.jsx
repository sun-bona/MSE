import LoanProductPage from '../../components/Product/LoanProductPage.jsx';
import { agricultureLoan } from '../../data/Product/agricultureLoan.js';
import '../../styles/loan-product.css';

export default function AgricultureLoanPage() {
  return <LoanProductPage product={agricultureLoan}/>;
}