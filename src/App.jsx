import { useState } from 'react';
import Header from './components/Header.jsx';
import PhotoCard from './components/PhotoCard.jsx';
import Footer from './components/Footer.jsx';
import useReveal from './hooks/useReveal.js';
import { areas, brand, photos, questions } from './content.js';
import logo from '../assets/logo-cf-cartao.png';

function SectionEyebrow({ children }) { return <p className="eyebrow">{children}</p>; }

function WhatsAppIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.7a8.4 8.4 0 0 1-12.4 7.4L3 20.4l1.3-4.8a8.4 8.4 0 1 1 16.2-3.9Zm-8.4-6.5a6.4 6.4 0 0 0-5.5 9.7l.3.5-.8 2.8 2.9-.8.5.3a6.4 6.4 0 1 0 2.6-12.5Zm3.5 8.1c-.2-.1-1.2-.6-1.4-.7-.2-.1-.3-.1-.5.1-.1.2-.5.7-.6.8-.1.2-.2.2-.4.1-1.2-.6-2-1.1-2.8-2.5-.2-.3.2-.3.6-1 .1-.1.1-.3 0-.4l-.6-1.5c-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.8s.8 2.1.9 2.2c.1.1 1.6 2.5 3.9 3.4 1.4.6 2 .6 2.7.5.4-.1 1.2-.5 1.4-1 .2-.5.2-.9.2-1s-.2-.2-.4-.3Z" /></svg>;
}

export default function App() {
  const [expandedFaq, setExpandedFaq] = useState(0);
  useReveal();
  return <>
    <a className="skip-link" href="#conteudo">Ir para o conteúdo</a>
    <Header logo={logo} />
    <main id="conteudo">
      <section className="hero" id="inicio" aria-labelledby="hero-title">
        <div className="hero-copy" data-reveal="left">
          <SectionEyebrow><span className="eyebrow-rule" /> Nutricionista <span className="eyebrow-sep">·</span> Pojuca e online</SectionEyebrow>
          <h1 id="hero-title">Nutrição para uma vida mais <em>leve.</em></h1>
          <p className="hero-lede">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
          <div className="hero-actions"><a className="button button-dark" href={`${brand.whatsapp}?text=Ol%C3%A1%2C%20Carla!%20Gostaria%20de%20marcar%20uma%20consulta.`} target="_blank" rel="noreferrer">Marcar uma consulta <span aria-hidden="true">↗</span></a><a className="text-link" href="#atuacao">Conheça as áreas de atendimento <span aria-hidden="true">↓</span></a></div>
          <div className="hero-tags"><span>Emagrecimento</span><span>Saúde da mulher</span><span>Nutrição esportiva</span></div>
        </div>
        <div className="hero-visual" data-reveal="right">
          <PhotoCard photo={photos[0]} className="hero-photo" eager />
          <div className="hero-seal" aria-hidden="true"><img src={logo} alt="" /></div>
          <span className="visual-note">Nutrição<br />com propósito</span>
        </div>
        <a className="scroll-cue" href="#sobre"><span>Role para continuar</span><b aria-hidden="true">↓</b></a>
      </section>

      <section className="intro section-wrap" id="sobre" aria-labelledby="about-title" data-reveal>
        <div className="section-index"><span>01</span><i /><span>Sobre a Carla</span></div>
        <div className="intro-content"><div className="intro-heading"><SectionEyebrow>Carla Fernanda · Nutricionista</SectionEyebrow><h2 id="about-title">Cuidado nutricional que respeita <em>a sua jornada.</em></h2></div>
          <div className="intro-text"><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas.</p><p>Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p><a className="underlined-link" href={brand.whatsapp} target="_blank" rel="noreferrer">Fale com a Carla <span aria-hidden="true">↗</span></a></div>
        </div>
      </section>

      <section className="areas" id="atuacao" aria-labelledby="areas-title">
        <div className="areas-head section-wrap" data-reveal><div><SectionEyebrow>Áreas de atendimento</SectionEyebrow><h2 id="areas-title">O que você busca <em>hoje?</em></h2></div><p className="areas-aside">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor.</p></div>
        <div className="area-list section-wrap">{areas.map((area, index) => <article className="area-row" key={area.number} data-reveal style={{ '--reveal-delay': `${index * 90}ms` }}><span className="area-index">{area.number}</span><div><h3>{area.title}</h3><p>{area.copy}</p></div><span className="area-symbol" aria-hidden="true">↗</span></article>)}</div>
      </section>

      <section className="method section-wrap" id="metodo">
        <div className="method-photo-wrap" data-reveal="left"><PhotoCard photo={photos[1]} className="method-photo" /><span className="photo-source">Foto original · Instagram</span></div>
        <div className="method-copy" data-reveal="right"><SectionEyebrow>02 <span className="eyebrow-rule" /> Acompanhamento</SectionEyebrow><h2 id="method-title">Um cuidado pensado para <em>você.</em></h2><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Cras mattis consectetur purus sit amet fermentum.</p>
          <div className="method-points"><div><span>A</span><p>Atendimento presencial</p></div><div><span>B</span><p>Atendimento online</p></div><div><span>C</span><p>Emagrecimento, saúde da mulher e esporte</p></div></div><a className="underlined-link" href={brand.instagram} target="_blank" rel="noreferrer">Acompanhe no Instagram <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <section className="gallery" id="galeria" aria-labelledby="gallery-title">
        <div className="gallery-head section-wrap" data-reveal><div><SectionEyebrow>Instagram · @carlafernandanutri</SectionEyebrow><h2 id="gallery-title">Um pouco do dia a dia <em>da Carla.</em></h2></div><a className="underlined-link" href={brand.instagram} target="_blank" rel="noreferrer">Ver perfil no Instagram <span aria-hidden="true">↗</span></a></div>
        <div className="gallery-strip section-wrap">{photos.map((photo, index) => <PhotoCard key={photo.src} photo={photo} className={`gallery-photo gallery-photo--${index + 1}`} />)}<div className="gallery-note" data-reveal><img src={logo} alt="" loading="lazy" /><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p></div></div>
      </section>

      <section className="faq section-wrap" id="faq" aria-labelledby="faq-title"><div data-reveal><SectionEyebrow>Dúvidas frequentes</SectionEyebrow><h2 id="faq-title">Como funciona o <em>atendimento?</em></h2></div>
        <div className="faq-list" data-reveal>{questions.map((item, index) => <details key={item.question} open={expandedFaq === index} onToggle={(event) => { if (event.currentTarget.open) setExpandedFaq(index); }}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div>
      </section>

      <section className="appointment" aria-labelledby="appointment-title"><div className="appointment-inner" data-reveal><div className="appointment-copy"><SectionEyebrow>Atendimento presencial e online</SectionEyebrow><h2 id="appointment-title">Vamos conversar sobre seus objetivos?</h2><p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p><a className="button button-light" href={`${brand.whatsapp}?text=Ol%C3%A1%2C%20Carla!%20Gostaria%20de%20marcar%20uma%20consulta.`} target="_blank" rel="noreferrer">Marcar uma consulta <span aria-hidden="true">↗</span></a></div><div className="appointment-mark"><img src={logo} alt="Logo CF de Carla Fernanda" /></div></div></section>
    </main>
    <Footer logo={logo} />
    <a className="whatsapp-float" href={`${brand.whatsapp}?text=Ol%C3%A1%2C%20Carla!%20Gostaria%20de%20marcar%20uma%20consulta.`} target="_blank" rel="noreferrer" aria-label="Marcar uma consulta"><WhatsAppIcon /></a>
  </>;
}
