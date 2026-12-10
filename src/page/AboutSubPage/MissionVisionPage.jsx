import { FaRegLightbulb, FaBullseye } from 'react-icons/fa';
import '../../styles/mission-vision.css';


const visionMission = {
  breadcrumb: 'ABOUT US | Vision Mission & Core Value',
  title: 'Vision Mission & Core Value',
  sectionTitle: 'Vision & Mission',
  vision: {
    title: 'Vision',
    text: 'To be a leading financial institution in Cambodia achieving great impact on improving living standard for current and new generations.',
  },
  mission: {
    title: 'Mission',
    text: 'To offer the most reliable Financing Services to Medium, Small and Micro - Enterprises and Individuals by creating sustainable market to support current and succeeding generation and social performance to achieve their goal with better life in the future.',
  },
  coreTitle: 'Core Values',
  coreValues: [
    { no: '01', label: 'Integrity', color: '#3d7fc6' },
    { no: '02', label: 'Humanity', color: '#4a9a4f' },
    { no: '03', label: 'Future-Oriented', color: '#f9c23c' },
    { no: '04', label: 'Challenge', color: '#ea8a3b' },
    { no: '05', label: 'Passion', color: '#e0302f' },
  ],
};

function VisionMissionCard({ icon, title, text }) {
  return (
    <div className="vm-card-wrap">
      <div className="vm-icon">{icon}</div>
      {/* <span className="vm-dot" /> */}
      <article className="vm-card">
        <h3>{title}</h3>
        <p>{text}</p>
      </article>
    </div>
  );
}

function CoreValueCard({ no, label, color }) {
  return (
    <li className="cv-item" style={{ '--c': color }}>
      <div className="cv-track">
        <span className="cv-bar" />
        <span className="cv-pin"><b>{no}</b></span>
        <span className="cv-tip" />
      </div>
      <h4>{label}</h4>
    </li>
  );
}

export default function MissionVisionPage() {
  const d = visionMission;

  return (
    <div className="vm-page">
      <div className="container">
        <p className="vm-breadcrumb">{d.breadcrumb}</p>
        <h1 className="vm-title">{d.title}</h1>

        <fieldset className="vm-box vm-box-top">
          <legend>{d.sectionTitle}</legend>
          <div className="row justify-content-center g-4">
            <div className="col-12 col-sm-6 col-lg-5 d-flex justify-content-center">
              <VisionMissionCard icon={<FaRegLightbulb />} title={d.vision.title} text={d.vision.text} />
            </div>
            <div className="col-12 col-sm-6 col-lg-5 d-flex justify-content-center">
              <VisionMissionCard icon={<FaBullseye />} title={d.mission.title} text={d.mission.text} />
            </div>
          </div>
        </fieldset>

        <fieldset className="vm-box vm-box-core">
          <legend>{d.coreTitle}</legend>
          <ul className="cv-list">
            {d.coreValues.map((v) => <CoreValueCard key={v.no} {...v} />)}
          </ul>
        </fieldset>
      </div>
    </div>
  );
}
