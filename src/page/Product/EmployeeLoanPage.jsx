import LoanProductPage from '../../components/Product/LoanProductPage.jsx';
import { employeeLoan } from '../../data/Product/employeeLoan.js';
import '../../styles/loan-product.css';

export default function EmployeeLoanPage() {
  return <LoanProductPage product={employeeLoan}/>;
}