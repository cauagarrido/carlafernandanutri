import treinoPhoto from '../assets/carla-instagram-treino.jpg';
import selfiePhoto from '../assets/carla-instagram-selfie.jpg';

export const brand = {
  name: 'Carla Fernanda',
  instagram: 'https://www.instagram.com/carlafernandanutri/',
  whatsapp: 'https://wa.me/5571997071408',
};

export const areas = [
  { title: 'Emagrecimento', copy: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt.', number: '01' },
  { title: 'Saúde da mulher', copy: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad minim veniam.', number: '02' },
  { title: 'Nutrição esportiva', copy: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis aute irure dolor in reprehenderit.', number: '03' },
];

export const questions = [
  { question: 'O atendimento pode ser presencial e online?', answer: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.' },
  { question: 'Quais são as áreas de atendimento?', answer: 'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.' },
  { question: 'Como faço para agendar uma consulta?', answer: 'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.' },
];

export const photos = [
  { src: treinoPhoto, alt: 'Carla Fernanda em um ambiente de treino', href: 'https://www.instagram.com/carlafernandanutri/p/DduecqLnJC0/', variant: 'photo-card--wide' },
  { src: selfiePhoto, alt: 'Carla Fernanda em uma selfie', href: 'https://www.instagram.com/carlafernandanutri/p/DgJAv8gGgnV/', variant: 'photo-card--portrait' },
];
