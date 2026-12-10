import { useState } from 'react';
import { Modal } from 'react-bootstrap';
import '../../styles/awards-licenses.css';

import headOffice from '../../assets/images/license/HeadOffice.jpg';
import prekPnov from '../../assets/images/license/PrekPnov.jpg';
import pochentong from '../../assets/images/license/Pochentong.jpg';
import chbarMon from '../../assets/images/license/ChbarMon.jpg';
import dounKaev from '../../assets/images/license/DounKaev.jpg';
import taxCompliance from '../../assets/images/license/certificate1.png';
import accountingRecords from '../../assets/images/license/certificate2.png';

const licenses = [
  { title: 'ការិយាល័យកណ្តាល', image: headOffice },
  { title: 'សាខាខណ្ឌព្រែកព្នៅ', image: prekPnov },
  { title: 'សាខាខណ្ឌពោធិ៍សែនជ័យ', image: pochentong },
  { title: 'សាខាក្រុងច្បារមន', image: chbarMon },
  { title: 'សាខាក្រុងដូនកែវ', image: dounKaev },
];

const certificates = [
  { title: 'វិញ្ញាបនបត្រអនុលោមភាពសារពើពន្ធ', image: taxCompliance },
  { title: 'លិខិតបញ្ជាក់ស្តីពី ការកាន់បញ្ជិកាគណនេយ្យត្រឹមត្រូវ', image: accountingRecords },
];

function DocItem({ item, onOpen, className = '' }) {
  return (
    <section className={`al-item ${className}`}>
      <h2 className="al-item-title">{item.title}</h2>
      <button type="button" className="al-thumb" onClick={() => onOpen(item)} aria-label={item.title}>
        <img src={item.image} alt={item.title} loading="lazy" />
      </button>
    </section>
  );
}

export default function AwardsLicensesPage() {
  const [active, setActive] = useState(null);

  return (
    <div className="al-page">
      <div className="container">
        <p className="al-breadcrumb">អំពីយើង | ពានរង្វាន់ និងអាជ្ញាប័ណ្ណ</p>
        <h1 className="al-title">ពានរង្វាន់ និងអាជ្ញាប័ណ្ណ</h1>

        <div className="al-grid">
          {licenses.map((item) => (
            <DocItem key={item.title} item={item} onOpen={setActive} />
          ))}
        </div>

        {certificates.map((item) => (
          <DocItem key={item.title} item={item} onOpen={setActive} className="al-cert" />
        ))}
      </div>

      <Modal show={!!active} onHide={() => setActive(null)} size="lg" centered>
        <Modal.Header closeButton>
          <Modal.Title className="al-modal-title">{active?.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body className="text-center">
          {active && <img className="img-fluid" src={active.image} alt={active.title} />}
        </Modal.Body>
      </Modal>
    </div>
  );
}