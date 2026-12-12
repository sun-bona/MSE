import LoanProductPage from '../../components/Product/LoanProductPage.jsx';
import { consumptionLoan } from '../../data/Product/consumptionLoan.js';
import '../../styles/loan-product.css';

export default function ConsumptionLoanPage() {
  return <LoanProductPage product={consumptionLoan}/>;
}