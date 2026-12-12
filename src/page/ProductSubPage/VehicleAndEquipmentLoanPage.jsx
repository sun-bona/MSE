import LoanProductPage from '../../components/Product/LoanProductPage.jsx';
import { vehicleAndEquipmentLoan } from '../../data/Product/vehicleAndEquipmentLoan.js';
import '../../styles/loan-product.css';

export default function VehicleAndEquipmentLoanPage() {
  return <LoanProductPage product={vehicleAndEquipmentLoan}/>;
}