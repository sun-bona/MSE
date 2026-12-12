import LoanProductPage from '../../components/Product/LoanProductPage.jsx';
import { staffLoan } from '../../data/Product/staffLoan.js';
import '../../styles/loan-product.css';

export default function StaffLoanPage() {
  return <LoanProductPage product={staffLoan}/>;
}