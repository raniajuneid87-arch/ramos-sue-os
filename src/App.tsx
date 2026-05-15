/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Flower, 
  Menu, 
  X, 
  Instagram, 
  Mail, 
  Download, 
  ChevronRight, 
  Heart, 
  Brush, 
  Sparkles,
  BookOpen
} from 'lucide-react';

// --- Constants ---

const IMAGES = {
  hero: "https://images.unsplash.com/photo-1522673607200-1648832cee98?auto=format&fit=crop&q=80&w=2000",
  magazine_prev: "https://images.unsplash.com/photo-1562690868-60bbe7293e94?auto=format&fit=crop&q=80&w=800",
  gallery: [
    "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1563241527-3004b7be0fee?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1464333033031-0ee73968607e?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&q=80&w=800"
  ],
  categories: {
    dream: "/floral-art.png",
    workshops: "/magazine-3.png",
    subscription: "/gallery-1.png",
    gallery: "https://images.unsplash.com/photo-1549466600-62963737651a?auto=format&fit=crop&q=80&w=800"
  },
  team: [
    "/artist-1.png",
    "/artist-2.png",
    "/artist-3.png",
    "https://images.unsplash.com/photo-1549466600-62963737651a?auto=format&fit=crop&q=80&w=800"
  ]
};

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Revista', href: '#revista' },
    { name: 'Club de las Flores', href: '#club' },
    { name: 'Artistas', href: '#artistas' },
    { name: 'Nosotros', href: '#nosotros' },
    { name: 'Contacto', href: '#contacto' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? 'bg-cream/80 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-8'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#inicio" className="font-serif text-2xl tracking-widest uppercase text-ink flex items-center gap-2">
          <Flower className="w-6 h-6 text-sage" />
          <span className="hidden sm:inline">Ramos & Sueños</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-10">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-sm uppercase tracking-widest text-ink/70 hover:text-sage transition-colors duration-300"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden text-ink"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-cream border-t border-ink/10 flex flex-col items-center py-10 gap-6 md:hidden shadow-xl"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className="text-lg uppercase tracking-widest text-ink hover:text-sage"
              >
                {link.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const SectionHeading = ({ children, subtitle, light = false }: { children: React.ReactNode, subtitle?: string, light?: boolean }) => (
  <div className="mb-16 text-center max-w-2xl mx-auto">
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className={`editorial-heading text-4xl md:text-5xl lg:text-6xl mb-4 ${light ? 'text-white' : 'text-ink'}`}
    >
      {children}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className={`text-sm uppercase tracking-[0.3em] ${light ? 'text-white/70' : 'text-ink/60'}`}
      >
        {subtitle}
      </motion.p>
    )}
  </div>
);

const MagazineCard = ({ title, text, image, icon: Icon }: { title: string, text: string, image: string, icon: any }) => (
  <motion.div 
    whileHover={{ y: -10 }}
    className="group relative overflow-hidden bg-white rounded-2xl shadow-soft h-[500px]"
  >
    <div className="absolute inset-0">
      <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
      <div className="absolute inset-0 bg-ink/20 group-hover:bg-ink/40 transition-colors" />
    </div>
    <div className="absolute inset-0 p-8 flex flex-col justify-end text-white">
      <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
        <Icon className="w-10 h-10 mb-4 text-rose" />
        <h3 className="font-serif text-2xl mb-2">{title}</h3>
        <p className="text-white/80 text-sm leading-relaxed">{text}</p>
      </div>
    </div>
  </motion.div>
);

export default function App() {
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [newsEmail, setNewsEmail] = useState('');
  const [isClubModalOpen, setIsClubModalOpen] = useState(false);
  const [clubForm, setClubForm] = useState({ name: '', email: '' });
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: 'loading', message: 'Enviando...' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: contactForm.name,
          email: contactForm.email,
          content: contactForm.message
        })
      });
      const data = await res.json();
      if (res.ok) {
        setStatus({ type: 'success', message: '¡Mensaje enviado correctamente!' });
        setContactForm({ name: '', email: '', message: '' });
      } else {
        setStatus({ type: 'error', message: data.error || 'Error al enviar' });
      }
    } catch (err) {
      setStatus({ type: 'error', message: 'No se pudo conectar con el servidor' });
    }
    setTimeout(() => setStatus({ type: '', message: '' }), 5000);
  };

  const handleNewsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsEmail) return;
    setStatus({ type: 'loading', message: 'Suscribiendo...' });
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: newsEmail })
      });
      const data = await res.json();
      if (res.ok) {
        setStatus({ type: 'success', message: '¡Gracias por suscribirte!' });
        setNewsEmail('');
      } else {
        setStatus({ type: 'error', message: data.error || 'Error al suscribir' });
      }
    } catch (err) {
      setStatus({ type: 'error', message: 'Error de conexión' });
    }
    setTimeout(() => setStatus({ type: '', message: '' }), 5000);
  };

  const handleClubSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: 'loading', message: 'Procesando...' });
    try {
      const res = await fetch('/api/join-club', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(clubForm)
      });
      const data = await res.json();
      if (res.ok) {
        setStatus({ type: 'success', message: '¡Bienvenido al club!' });
        setTimeout(() => setIsClubModalOpen(false), 2000);
        setClubForm({ name: '', email: '' });
      } else {
        setStatus({ type: 'error', message: data.error || 'Error al unirse' });
      }
    } catch (err) {
      setStatus({ type: 'error', message: 'Error de conexión' });
    }
    setTimeout(() => setStatus({ type: '', message: '' }), 5000);
  };

  return (
    <main className="overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section id="inicio" className="relative h-screen w-full flex items-center justify-center p-6 bg-cream overflow-hidden">
        {/* Background Gradient & Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-rose/10 via-cream to-sage/10" />
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #4A5D4E 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        
        <div className="relative text-center z-10">
          <motion.p 
            initial={{ opacity: 0, letterSpacing: "1em" }}
            animate={{ opacity: 1, letterSpacing: "0.5em" }}
            transition={{ duration: 1.5 }}
            className="text-xs sm:text-sm uppercase text-sage mb-6 tracking-[0.5em]"
          >
            Donde las flores cuentan historias
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="editorial-heading text-7xl md:text-8xl lg:text-[10rem] text-ink mb-12"
          >
            Ramos & <br />
            <span className="italic text-rose">Sueños</span>
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
          >
            <a 
              href="#revista"
              className="inline-flex items-center gap-4 bg-ink text-cream px-10 py-5 rounded-full text-sm uppercase tracking-widest hover:bg-sage transition-all duration-300 hover:scale-105 active:scale-95 group shadow-xl"
            >
              Explorar la revista
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-ink/30"
        >
          <div className="w-[1px] h-20 bg-gradient-to-b from-ink/30 to-transparent mx-auto" />
        </motion.div>
      </section>

      {/* Revista Digital Section */}
      <section id="revista" className="py-24 px-6 max-w-7xl mx-auto">
        <SectionHeading subtitle="El arte de contemplar">Revista Digital</SectionHeading>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <MagazineCard 
            title="Sueño del mes"
            text="Cada mes una flor especial y la historia emocional que la acompaña."
            image={IMAGES.categories.dream}
            icon={Heart}
          />
          <MagazineCard 
            title="Talleres creativos"
            text="Sesiones virtuales de diseño floral, fotografía y escritura poética."
            image={IMAGES.categories.workshops}
            icon={Brush}
          />
          <MagazineCard 
            title="Suscripción emocional"
            text="Historias y reflexiones exclusivas que llegan directo al corazón."
            image={IMAGES.categories.subscription}
            icon={Sparkles}
          />
        </div>

        {/* PDF Download Section */}
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-20 glass-card p-8 md:p-16 rounded-3xl flex flex-col md:flex-row items-center gap-12 overflow-hidden relative"
        >
          <div className="w-full md:w-1/3 aspect-[3/4] relative rounded-xl overflow-hidden shadow-2xl">
            <img src={IMAGES.magazine_prev} alt="Revista Primavera 2026" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h3 className="editorial-heading text-4xl md:text-5xl mb-4">Edición Primavera 2026</h3>
            <p className="text-ink/60 text-lg mb-10 max-w-lg">
              Sumérgete en nuestra edición más personal hasta la fecha. Una oda al renacimiento, la fragilidad y el color.
            </p>
            <a 
              href="/revista.pdf" 
              download="Revista_Digital_Ramos_y_Suenos.pdf"
              className="inline-flex items-center gap-3 border-2 border-ink px-10 py-4 rounded-full text-sm uppercase tracking-widest hover:bg-ink hover:text-white transition-all group active:scale-95 shadow-lg"
            >
              <Download className="w-5 h-5 group-hover:bounce" />
              Descargar revista
            </a>
          </div>
        </motion.div>
      </section>

      {/* Manifiesto Section */}
      <section className="py-32 bg-sage text-cream px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-20 opacity-10">
          <Flower className="w-80 h-80 rotate-12" />
        </div>
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-sm uppercase tracking-[0.4em] mb-12 opacity-80"
          >
            Nuestro Manifiesto
          </motion.p>
          <motion.blockquote 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="editorial-heading text-4xl md:text-6xl italic leading-tight"
          >
            "Transformar las flores en un medio de expresión artística capaz de despertar sentimientos y conectar con las personas a través de la belleza natural."
          </motion.blockquote>
        </div>
      </section>

      {/* Club Section */}
      <section id="club" className="py-24 px-6 bg-cream">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative group">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="relative aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl"
            >
              <img 
                src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=1000" 
                alt="El Club de las Flores" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-ink/10 group-hover:bg-transparent transition-colors duration-500" />
            </motion.div>
            {/* Decorative elements */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-rose/20 rounded-full blur-3xl" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-sage/20 rounded-full blur-3xl" />
          </div>

          <div>
            <SectionHeading subtitle="Comunidad Selecta">El Club de las Flores</SectionHeading>
            <div className="space-y-8 mb-12">
              <div className="flex gap-6 items-start">
                <div className="bg-rose/20 p-3 rounded-full text-rose">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif text-xl mb-1">Sueño del mes</h4>
                  <p className="text-ink/60">Cada mes una flor especial y la historia emocional que la acompaña.</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="bg-sage/20 p-3 rounded-full text-sage">
                  <Brush className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif text-xl mb-1">Talleres creativos</h4>
                  <p className="text-ink/60">Sesiones virtuales de diseño floral, fotografía y escritura poética.</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="bg-rose/20 p-3 rounded-full text-rose">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif text-xl mb-1">Suscripción emocional</h4>
                  <p className="text-ink/60">Historias y reflexiones exclusivas que llegan directo al corazón.</p>
                </div>
              </div>
              <div className="flex gap-6 items-start">
                <div className="bg-sage/20 p-3 rounded-full text-sage">
                  <Heart className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif text-xl mb-1">Galería de emociones</h4>
                  <p className="text-ink/60">Un espacio donde artistas invitados comparten su visión floral.</p>
                </div>
              </div>
            </div>
            <button 
              onClick={() => setIsClubModalOpen(true)}
              className="w-full sm:w-auto bg-ink text-white px-12 py-5 rounded-full text-sm uppercase tracking-widest hover:bg-sage transition-all hover:scale-105 active:scale-95 shadow-xl"
            >
              Unirme al club
            </button>
          </div>
        </div>
      </section>

      {/* Club Modal */}
      <AnimatePresence>
        {isClubModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsClubModalOpen(false)}
              className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative bg-cream w-full max-w-lg rounded-3xl p-10 shadow-2xl overflow-hidden"
            >
              <button 
                onClick={() => setIsClubModalOpen(false)}
                className="absolute top-6 right-6 text-ink/40 hover:text-ink"
              >
                <X className="w-6 h-6" />
              </button>
              
              <div className="text-center mb-10">
                <Flower className="w-12 h-12 text-sage mx-auto mb-6" />
                <h3 className="editorial-heading text-4xl mb-2">Únete al Club</h3>
                <p className="text-ink/60 text-sm">Forma parte de nuestra comunidad artística floral.</p>
              </div>

              <form onSubmit={handleClubSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-ink/60 ml-2">Nombre Completo</label>
                  <input 
                    type="text" 
                    required
                    value={clubForm.name}
                    onChange={(e) => setClubForm({ ...clubForm, name: e.target.value })}
                    className="w-full bg-white border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-sage focus:outline-none transition-all shadow-sm" 
                    placeholder="Tu nombre..." 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-widest text-ink/60 ml-2">Email</label>
                  <input 
                    type="email" 
                    required
                    value={clubForm.email}
                    onChange={(e) => setClubForm({ ...clubForm, email: e.target.value })}
                    className="w-full bg-white border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-sage focus:outline-none transition-all shadow-sm" 
                    placeholder="tu@email.com" 
                  />
                </div>
                <button type="submit" className="w-full bg-ink text-white py-5 rounded-2xl font-medium uppercase tracking-widest hover:bg-sage transition-all hover:shadow-xl active:scale-95">
                  Confirmar Registro
                </button>

                {status.message && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className={`text-center text-sm p-4 rounded-xl ${status.type === 'success' ? 'bg-sage/20 text-sage' : status.type === 'error' ? 'bg-rose/20 text-rose' : 'bg-ink/10 text-ink'}`}
                  >
                    {status.message}
                  </motion.div>
                )}
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Artistas Gallery Section */}
      <section id="artistas" className="py-32 bg-[#0F110E] text-white px-6">
        <SectionHeading subtitle="Miradas Únicas" light>Artistas</SectionHeading>
        
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">
          {[
            { name: "Elena", role: "Directora Creativa", img: "/artist-1.png", bio: "Apasionada por capturar la esencia emocional de cada brote." },
            { name: "Sonia", role: "Maestra Florista", img: "/artist-2.png", bio: "Experta en el lenguaje silencioso de las flores y su armonía." },
            { name: "Marco", role: "Logística Floral", img: "/artist-3.png", bio: "El nexo entre el campo y tu corazón, cuidando cada detalle." }
          ].map((artist, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2 }}
              className="group text-center"
            >
              <div className="relative mb-8 inline-block">
                <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-2 border-white/10 p-2 group-hover:border-rose/50 transition-colors duration-500">
                  <img 
                    src={artist.img} 
                    alt={artist.name} 
                    className="w-full h-full object-cover rounded-full transition-all duration-700 group-hover:scale-105" 
                  />
                </div>
                <motion.div 
                  initial={{ scale: 0 }}
                  whileHover={{ scale: 1 }}
                  className="absolute -bottom-2 -right-2 bg-rose text-white p-4 rounded-full shadow-xl"
                >
                  <Instagram className="w-5 h-5" />
                </motion.div>
              </div>
              <h4 className="editorial-heading text-3xl mb-2">{artist.name}</h4>
              <p className="text-xs uppercase tracking-widest text-rose mb-4">{artist.role}</p>
              <p className="text-white/50 text-sm leading-relaxed max-w-xs mx-auto">
                {artist.bio}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Nosotros Section */}
      <section id="nosotros" className="py-24 px-6 bg-cream">
        <div className="max-w-4xl mx-auto text-center">
          <SectionHeading subtitle="Nuestra Raíz">Nosotros</SectionHeading>
          <div className="editorial-heading text-2xl md:text-4xl text-ink/80 leading-relaxed mb-12 italic">
            "Ramos & Sueños es una revista digital y comunidad artística centrada en el arte floral y las emociones. Creemos que cada pétalo encierra una historia y que el diseño floral es una forma de poesía visual para el alma."
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contacto" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <SectionHeading subtitle="Conversamos">Contacto</SectionHeading>
            <p className="text-ink/60 text-lg mb-12">
              ¿Tienes una colaboración en mente? ¿O simplemente quieres compartir una historia floral? Estamos aquí para escucharte.
            </p>
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-ink">
                <Mail className="w-6 h-6 text-sage" />
                <span className="text-lg">hola@ramossueños.art</span>
              </div>
              <div className="flex items-center gap-4 text-ink">
                <Instagram className="w-6 h-6 text-rose" />
                <span className="text-lg">@ramossueños_</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleContactSubmit} className="space-y-8 bg-cream/30 p-10 rounded-3xl border border-ink/5 shadow-inner">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-ink/60 ml-2">Nombre</label>
                <input 
                  type="text" 
                  required
                  value={contactForm.name}
                  onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                  className="w-full bg-white border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-sage focus:outline-none transition-all shadow-sm" 
                  placeholder="Tu nombre artístico..." 
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-ink/60 ml-2">Email</label>
                <input 
                  type="email" 
                  required
                  value={contactForm.email}
                  onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                  className="w-full bg-white border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-sage focus:outline-none transition-all shadow-sm" 
                  placeholder="tu@email.com" 
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-ink/60 ml-2">Mensaje</label>
              <textarea 
                rows={5} 
                required
                value={contactForm.message}
                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                className="w-full bg-white border-none rounded-2xl px-6 py-4 focus:ring-2 focus:ring-sage focus:outline-none transition-all shadow-sm resize-none" 
                placeholder="Cuéntanos tu historia..." 
              />
            </div>
            <button type="submit" className="w-full bg-ink text-white py-5 rounded-2xl font-medium uppercase tracking-widest hover:bg-sage transition-all hover:shadow-xl active:scale-95">
              Enviar Mensaje
            </button>
            
            {status.message && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`text-center text-sm p-4 rounded-xl ${status.type === 'success' ? 'bg-sage/20 text-sage' : status.type === 'error' ? 'bg-rose/20 text-rose' : 'bg-ink/10 text-ink'}`}
              >
                {status.message}
              </motion.div>
            )}
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-ink/5 bg-cream/20">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <div className="font-serif text-3xl mb-8 tracking-[0.2em] text-ink uppercase">Ramos & Sueños</div>
          <p className="text-ink/40 max-w-lg mb-10 italic">
            "En el silencio de un jardín floreciendo, encontramos las palabras que nunca pudimos decir."
          </p>
          
          <div className="flex gap-8 mb-12">
            <a href="#" className="p-3 bg-white rounded-full shadow-sm hover:scale-110 transition-transform text-ink/60 hover:text-rose"><Instagram className="w-6 h-6" /></a>
            <a href="#" className="p-3 bg-white rounded-full shadow-sm hover:scale-110 transition-transform text-ink/60 hover:text-sage"><Mail className="w-6 h-6" /></a>
          </div>

          <div className="mb-12 w-full max-w-sm">
            <h4 className="text-xs uppercase tracking-widest text-ink/60 mb-4">Newsletter</h4>
            <form onSubmit={handleNewsSubmit} className="flex gap-2">
              <input 
                type="email" 
                required
                value={newsEmail}
                onChange={(e) => setNewsEmail(e.target.value)}
                className="flex-1 bg-white border-none rounded-full px-6 py-3 text-sm focus:outline-none shadow-sm" 
                placeholder="Tu email..." 
              />
              <button type="submit" className="bg-ink text-white px-6 py-3 rounded-full text-sm uppercase tracking-widest hover:bg-sage transition-all">OK</button>
            </form>
          </div>

          <div className="text-[10px] uppercase tracking-widest text-ink/30 border-t border-ink/5 pt-8 w-full">
            &copy; {new Date().getFullYear()} Ramos & Sueños. Todos los derechos reservados. <br className="sm:hidden" /> Arte y Naturaleza en cada píxel.
          </div>
        </div>
      </footer>
    </main>
  );
}

