// Most photos are cropped from dealer artwork. Responsive banners retain the full artwork.
// `position` is where the subject sits, for crops that use object-fit.

import utv from '../assets/photos/utv.jpg';
import motorcycle from '../assets/photos/motorcycle.jpg';
import dozer from '../assets/photos/dozer.jpg';
import excavator from '../assets/photos/excavator.jpg';
import landscaper from '../assets/photos/landscaper.jpg';
import boat from '../assets/photos/boat.jpg';
import motorcycleOils from '../assets/photos/motorcycle-oils.jpg';

import towing from '../assets/amsoil/diesel-oil-analysis/DESKTOP_2200x581_HERO_4_us.webp';
import towingMobile from '../assets/amsoil/diesel-oil-analysis/MOBILE_750x590_HERO_4_us.webp';

import marine from '../assets/amsoil/marine/DESKTOP_2200x581_HERO_13_us.jpg';
import marineMobile from '../assets/amsoil/marine/MOBILE_750x590_HERO_13_us.jpg';

export const photos = {
  'marine-banner': {
    src: marine,
    mobile: marineMobile,
    alt: 'Protect your weekend. Shop marine lubricants at AMSOIL.',
  },
  'diesel-towing': {
    src: towing,
    mobile: towingMobile,
    alt: 'Shop Diesel at AMSOIL. A pickup tows a fifth-wheel camper beside Max-Duty diesel oils. Protection you demand, performance you deserve.',
    position: 'right center',
  },
  utv: {
    src: utv,
    alt: 'A side-by-side UTV with its front wheels up on a rocky climb, driver in a helmet.',
    position: '50% 50%',
  },
  motorcycle: {
    src: motorcycle,
    alt: 'A rider leaning an adventure motorcycle with hard panniers through a bend on a country road.',
    position: '50% 40%',
  },
  dozer: {
    src: dozer,
    alt: 'A crawler dozer with a muddy blade and an excavator working a cleared construction site.',
    position: '65% 50%',
  },
  excavator: {
    src: excavator,
    alt: 'A yellow excavator working a ridge of red dirt under a blue sky.',
    position: '75% 50%',
  },
  landscaper: {
    src: landscaper,
    alt: 'A landscaper with a backpack leaf blower clearing autumn leaves, a stand-on mower behind him.',
    position: '85% 50%',
  },
  boat: {
    src: boat,
    alt: 'A family fishing from an aluminum boat with an outboard motor on a calm lake.',
    position: '70% 60%',
  },
  'motorcycle-oils': {
    src: motorcycleOils,
    alt: 'Five quart bottles of AMSOIL synthetic motorcycle oil, each with its viscosity grade on the label.',
    position: '50% 50%',
  },
};

export const photo = (name) => {
  const entry = photos[name];
  if (!entry) throw new Error(`Unknown photo: ${name}`);
  return entry;
};
