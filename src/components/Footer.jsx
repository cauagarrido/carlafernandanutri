export default function Footer({ logo }) {
  return <footer className="site-footer">
    <a className="brand footer-brand" href="#inicio"><img className="brand-logo" src={logo} alt="" /><span className="brand-copy"><strong>Carla Fernanda</strong><small>Nutricionista</small></span></a>
    <div className="footer-contact"><a href="https://wa.me/5571997071408" target="_blank" rel="noreferrer">(71) 99707-1408</a><a href="https://www.instagram.com/carlafernandanutri/" target="_blank" rel="noreferrer">@carlafernandanutri</a><span>Pojuca · Bahia · Atendimento online</span></div>
    <p className="copyright">© {new Date().getFullYear()} Carla Fernanda</p>
  </footer>;
}
