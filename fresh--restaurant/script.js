// ============ NAVBAR SCROLL EFFECT ============
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
});

// ============ MOBILE NAV TOGGLE ============
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close menu when a link is clicked
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ============ REVEAL ON SCROLL ============
const revealEls = document.querySelectorAll(
  '.section-head, .card, .t-card, .gphoto, .about-text, .about-img, .contact-info, .contact-form'
);
revealEls.forEach(el => el.classList.add('reveal'));

const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => io.observe(el));

// ============ CONTACT FORM HANDLER ============
function handleSubmit(e) {
  e.preventDefault();
  const note = document.getElementById('formNote');
  note.textContent = '';
  note.style.color = '';

  // simulate send
  const btn = e.target.querySelector('button');
  const originalText = btn.textContent;
  btn.textContent = 'Sending...';
  btn.disabled = true;

  setTimeout(() => {
    btn.textContent = originalText;
    btn.disabled = false;
    note.textContent = '✓ Thank you! We will get back to you soon.';
    note.style.color = 'var(--leaf-deep)';
    e.target.reset();

    setTimeout(() => { note.textContent = ''; }, 5000);
  }, 900);
}

// ============ ACTIVE NAV LINK ON SCROLL ============
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  const y = window.scrollY + 120;
  sections.forEach(sec => {
    if (y >= sec.offsetTop && y < sec.offsetTop + sec.offsetHeight) {
      const id = sec.getAttribute('id');
      navAnchors.forEach(a => {
        a.style.color = '';
        if (a.getAttribute('href') === '#' + id) {
          a.style.color = 'var(--terracotta)';
        }
      });
    }
  });
});

// ============ LANGUAGE TRANSLATIONS ============
const translations = {
  en: {
    "nav.home": "Home", "nav.sweets": "Sweets", "nav.tradition": "Taste of Tradition",
    "nav.gallery": "Gallery", "nav.contact": "Contact",
    "hero.kicker": "— Welcome to Fresh —",
    "hero.title": "Where Every Meal <br/> Tells a Story",
    "hero.sub": "Authentic flavours, hand-pounded spices, and recipes passed down through generations. Step into a home of warm hospitality and timeless taste.",
    "hero.cta1": "Explore the Menu", "hero.cta2": "Reserve a Table",
    "about.kicker": "— Our Story —",
    "about.title": "A Traditional Home, <br/>A Modern Plate",
    "about.desc": "At <strong>Fresh Restaurant</strong>, every dish is a tribute to South Indian heritage. Our chefs grind spices on stone, simmer curries in earthen pots, and serve meals on banana leaves — just the way grandmothers did. We believe great food begins with pure ingredients and an honest heart.",
    "about.stat1": "Signature Dishes", "about.stat2": "Years of Tradition", "about.stat3": "Pure Ingredients",
    "sweets.kicker": "— Sweet Indulgence —", "sweets.title": "Our Famous Sweets",
    "sweets.sub": "Hand-crafted in small batches, our sweets carry the warmth of pure ghee, jaggery, and slow-cooked love.",
    "sweets.mysore.name": "Mysore Pak", "sweets.mysore.desc": "Melts in your mouth — pure ghee, gram flour, and palm sugar, cooked to golden perfection.",
    "sweets.jalebi.name": "Crispy Jalebi", "sweets.jalebi.desc": "Golden spirals soaked in saffron syrup — crisp outside, soft within. A sunset on a plate.",
    "sweets.laddu.name": "Motichoor Laddu", "sweets.laddu.desc": "Tiny saffron pearls bound in syrup and ghee — celebration in every bite.",
    "sweets.payasam.name": "Semiya Payasam", "sweets.payasam.desc": "Vermicelli simmered in milk with cardamom, cashews, and raisins — a festival favourite.",
    "sweets.badusha.name": "Badusha", "sweets.badusha.desc": "Flaky, syrup-glazed pastry rosettes — a wedding-day classic from our family kitchen.",
    "sweets.kaju.name": "Kaju Katli", "sweets.kaju.desc": "Diamond-cut cashew fudge dusted with edible silver — pure, soft, unforgettable.",
    "trad.kicker": "— Heritage on a Plate —", "trad.title": "Taste of Tradition",
    "trad.sub": "Time-honoured recipes from the heart of Tamil Nadu. Slow-cooked, deeply spiced, and served with stories.",
    "trad.banana.name": "Banana Leaf Sappadu", "trad.banana.desc": "A grand spread of rice, sambar, rasam, kuzhambu, poriyal, and payasam — served the traditional way on fresh banana leaf.",
    "trad.dosa.name": "Crispy Masala Dosa", "trad.dosa.desc": "Fermented rice crepe, spiced potato filling, three chutneys.",
    "trad.idli.name": "Idli & Sambar", "trad.idli.desc": "Steamed rice cakes with lentil stew and coconut chutney.",
    "trad.chicken.name": "Chettinad Chicken", "trad.chicken.desc": "Roasted spices, curry leaves, fiery and aromatic.",
    "trad.biryani.name": "Seeraga Samba Biryani", "trad.biryani.desc": "Tiny aromatic rice, slow-cooked mutton, Chettinad spice.",
    "trad.coffee.name": "Degree Filter Coffee", "trad.coffee.desc": "Freshly brewed decoction, frothy hot milk, in a brass tumbler-dabara.",
    "gallery.kicker": "— A Glimpse Inside —", "gallery.title": "Our Gallery",
    "gallery.sub": "From sunlit dining halls to candle-lit balconies — every corner has a story to tell.",
    "contact.kicker": "— Visit Us —", "contact.title": "Come Dine With Us",
    "contact.lead": "We'd love to host you. Drop in for a meal, ring us for a reservation, or send a note — we reply with the same warmth we cook with.",
    "contact.addrLabel": "Address", "contact.hoursLabel": "Hours", "contact.resLabel": "Reservations",
    "contact.formTitle": "Send a Message",
    "contact.name": "Your Name", "contact.email": "Your Email",
    "contact.subject": "Subject", "contact.message": "Tell us how we can help...",
    "contact.send": "Send Message",
    "footer.explore": "Explore", "footer.contact": "Contact", "footer.follow": "Follow"
  },
  fr: {
    "nav.home": "Accueil", "nav.sweets": "Sucreries", "nav.tradition": "Goût de la Tradition",
    "nav.gallery": "Galerie", "nav.contact": "Contact",
    "hero.kicker": "— Bienvenue chez Fresh —",
    "hero.title": "Où Chaque Repas <br/> Raconte une Histoire",
    "hero.sub": "Des saveurs authentiques, des épices pilées à la main et des recettes transmises de génération en génération. Entrez dans un foyer de chaleureuse hospitalité et de goût intemporel.",
    "hero.cta1": "Explorer le Menu", "hero.cta2": "Réserver une Table",
    "about.kicker": "— Notre Histoire —",
    "about.title": "Une Maison Traditionnelle, <br/>Une Assiette Moderne",
    "about.desc": "Chez <strong>Fresh Restaurant</strong>, chaque plat est un hommage au patrimoine de l'Inde du Sud. Nos chefs broient les épices sur pierre, mijotent les currys dans des pots en terre et servent les repas sur des feuilles de bananier — comme le faisaient les grands-mères. Nous croyons que la grande cuisine commence par des ingrédients purs et un cœur honnête.",
    "about.stat1": "Plats Signature", "about.stat2": "Ans de Tradition", "about.stat3": "Ingrédients Purs",
    "sweets.kicker": "— Douceurs Sucrées —", "sweets.title": "Nos Célèbres Sucreries",
    "sweets.sub": "Fabriquées artisanalement en petites quantités, nos sucreries portent la chaleur du ghee pur, du jaggery et d'un amour longuement mijoté.",
    "sweets.mysore.name": "Mysore Pak", "sweets.mysore.desc": "Fond dans la bouche — ghee pur, farine de pois chiches et sucre de palme, cuit à la perfection dorée.",
    "sweets.jalebi.name": "Jalebi Croustillant", "sweets.jalebi.desc": "Spirales dorées trempées dans du sirop de safran — croustillant dehors, doux dedans. Un coucher de soleil dans une assiette.",
    "sweets.laddu.name": "Laddu Motichoor", "sweets.laddu.desc": "Petites perles de safran liées dans du sirop et du ghee — une célébration à chaque bouchée.",
    "sweets.payasam.name": "Semiya Payasam", "sweets.payasam.desc": "Vermicelles mijotés dans du lait avec de la cardamome, des noix de cajou et des raisins secs — un favori de fête.",
    "sweets.badusha.name": "Badusha", "sweets.badusha.desc": "Rosettes feuilletées glacées au sirop — un classique de mariage de notre cuisine familiale.",
    "sweets.kaju.name": "Kaju Katli", "sweets.kaju.desc": "Fudge de noix de cajou en losange saupoudré d'argent comestible — pur, doux, inoubliable.",
    "trad.kicker": "— Patrimoine dans une Assiette —", "trad.title": "Goût de la Tradition",
    "trad.sub": "Des recettes séculaires du cœur du Tamil Nadu. Mijotées lentement, richement épicées, et servies avec des histoires.",
    "trad.banana.name": "Sappadu sur Feuille de Bananier", "trad.banana.desc": "Un grand festin de riz, sambar, rasam, kuzhambu, poriyal et payasam — servi à la manière traditionnelle sur une feuille de bananier fraîche.",
    "trad.dosa.name": "Masala Dosa Croustillant", "trad.dosa.desc": "Crêpe de riz fermentée, garniture de pommes de terre épicées, trois chutneys.",
    "trad.idli.name": "Idli & Sambar", "trad.idli.desc": "Galettes de riz cuites à la vapeur avec ragoût de lentilles et chutney à la noix de coco.",
    "trad.chicken.name": "Poulet Chettinad", "trad.chicken.desc": "Épices grillées, feuilles de curry, ardent et aromatique.",
    "trad.biryani.name": "Biryani Seeraga Samba", "trad.biryani.desc": "Petit riz aromatique, mouton mijoté lentement, épice Chettinad.",
    "trad.coffee.name": "Café Filtre Degré", "trad.coffee.desc": "Décoction fraîchement brassée, lait chaud mousseux, dans un tumbler-dabara en laiton.",
    "gallery.kicker": "— Un Aperçu de l'Intérieur —", "gallery.title": "Notre Galerie",
    "gallery.sub": "Des salles lumineuses aux balcons éclairés aux bougies — chaque coin a une histoire à raconter.",
    "contact.kicker": "— Rendez-nous Visite —", "contact.title": "Venez Dîner avec Nous",
    "contact.lead": "Nous serions ravis de vous accueillir. Venez manger, appelez-nous pour une réservation, ou envoyez un message — nous répondons avec la même chaleur que celle avec laquelle nous cuisinons.",
    "contact.addrLabel": "Adresse", "contact.hoursLabel": "Horaires", "contact.resLabel": "Réservations",
    "contact.formTitle": "Envoyer un Message",
    "contact.name": "Votre Nom", "contact.email": "Votre Email",
    "contact.subject": "Sujet", "contact.message": "Comment pouvons-nous vous aider...",
    "contact.send": "Envoyer le Message",
    "footer.explore": "Explorer", "footer.contact": "Contact", "footer.follow": "Suivre"
  }
};

let currentLang = 'en';

function applyTranslations(lang) {
  const t = translations[lang];
  // Text elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (t[key] !== undefined) el.innerHTML = t[key];
  });
  // Placeholders
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (t[key] !== undefined) el.setAttribute('placeholder', t[key]);
  });
  // Update html lang attribute
  document.documentElement.lang = lang;
}

document.getElementById('langToggle').addEventListener('click', () => {
  currentLang = currentLang === 'en' ? 'fr' : 'en';
  applyTranslations(currentLang);
  // Update button to show the OTHER language you can switch to
  document.getElementById('langFlag').textContent  = currentLang === 'en' ? '🇫🇷' : '🇬🇧';
  document.getElementById('langLabel').textContent = currentLang === 'en' ? 'Français' : 'English';
});
