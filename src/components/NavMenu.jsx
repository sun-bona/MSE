import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Navbar, Nav, NavDropdown, Container } from 'react-bootstrap';
import { navItems } from '../data/navData.js';
import { siteInfo } from '../data/siteInfo.js';
import { useLang, useT } from '../context/LangContext.jsx';

export default function NavMenu() {
  const lang = useLang();
  const t = useT();
  const [expanded, setExpanded] = useState(false);
  const close = () => setExpanded(false);

  return (
    <Navbar expand="lg" expanded={expanded} onToggle={setExpanded} className="main-nav" collapseOnSelect>
      <Container>
        <Navbar.Brand as={Link} to={`/${lang}/home`} className="brand">
          <img src={siteInfo.logo} alt={siteInfo.name} />
        </Navbar.Brand>
        <h4 className="brand-title text-primary-emphasis fw-bold pt-2">{siteInfo.name}</h4>
        <Navbar.Toggle aria-controls="main-menu" />
        <Navbar.Collapse id="main-menu">
          <Nav className="ms-auto">
            {navItems.map((item) =>
              item.children ? (
                <NavDropdown key={item.label.en} title={t(item.label)} renderMenuOnMount>
                  {item.children.map((c) => (
                    <NavDropdown.Item key={c.path} as={NavLink} to={`/${lang}/${c.path}`} onClick={close}>
                      {t(c.label)}
                    </NavDropdown.Item>
                  ))}
                </NavDropdown>
              ) : (
                <Nav.Link key={item.path} as={NavLink} to={`/${lang}/${item.path}`} onClick={close}>
                  {t(item.label)}
                </Nav.Link>
              )
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
