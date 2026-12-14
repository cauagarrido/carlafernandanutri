import { useState } from 'react';

export default function Header({ logo }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <header className="site-header">
    <a className="brand" href="#inicio" aria-label="Carla Fernanda, início" onClick={close}>
      <img className="brand-logo" src={logo} alt="" />
      <span className="brand-copy"><strong>Carla Fernanda</strong><small>Nutricionista</small></span>
    </a>
    <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="nav-principal" aria-label={open ? 'Fechar menu' : 'Abrir menu'} onClick={() => setOpen(!open)}><span /><span /></button>
    <nav className={`nav ${open ? 'is-open' : ''}`} id="nav-principal" aria-label="Navegação principal">
      <a href="#sobre" onClick={close}>Sobre</a><a href="#atuacao" onClick={close}>Atuação</a><a href="#metodo" onClick={close}>Acompanhamento</a><a href="#galeria" onClick={close}>Instagram</a>
      <a className="nav-cta" href="https://wa.me/5571997071408?text=Ol%C3%A1%2C%20Carla!%20Gostaria%20de%20marcar%20uma%20consulta." target="_blank" rel="noreferrer">Marcar uma consulta <span aria-hidden="true">↗</span></a>
    </nav>
  </header>;
}
