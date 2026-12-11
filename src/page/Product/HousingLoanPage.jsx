import LoanProductPage from '../../components/Product/LoanProductPage.jsx';
import { housingLoan } from '../../data/Product/HousingLoan.js';
import '../../styles/loan-product.css';

export default function HousingLoanPage() {
  return <LoanProductPage product={housingLoan}/>;
}