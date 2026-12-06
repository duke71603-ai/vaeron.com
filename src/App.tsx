import React, { useState, useEffect, useRef } from 'react';
import { 
  ShoppingBag, 
  ArrowRight, 
  ChevronRight, 
  ChevronLeft, 
  Instagram, 
  Music, 
  Mail, 
  X, 
  Check, 
  Menu, 
  Sparkles,
  Maximize2,
  ShieldCheck,
  Truck,
  RotateCcw
} from 'lucide-react';

// Product data using the user's uploaded brand assets
const PRODUCTS = [
  {
    id: 'vaeron-01',
    name: 'VV-LIFESTYLE HEAVYWEIGHT TEE',
    subtitle: 'Edition 01 / Raw White',
    price: '₦30,000',
    description: 'Cut from 400gsm combed cotton jersey. Custom back graphic with screenprinted typography, relaxed boxy drop-shoulder silhouette.',
    frontImage: '/public/assets/aistudio/c39425c12669ea20a972cff8be28875f_5d18b6be.webp',
    backImage: '/public/assets/aistudio/24a8b779e31a3cfc2e0b5487b5b6ef13_82b12084.webp',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 'vaeron-02',
    name: 'RESTRAINT & MOTION HOODIE',
    subtitle: 'Edition 02 / Obsidian Black',
    price: '₦30,000',
    description: 'Double-layered loopback French terry at 400gsm. Acid-washed finish with tonal distressed embroidery on chest and sleeve.',
    frontImage: '/public/assets/aistudio/03fb11b5f163df5c639da81602e4e710_7cd1e5d3.webp',
    backImage: '/public/assets/aistudio/IMG-20261009-WA0071_d99f221f.jpg',
    sizes: ['S', 'M', 'L', 'XL']
  },
  {
    id: 'vaeron-03',
    name: 'FLAG BEARER GRAPHIC TEE',
    subtitle: 'Edition 03 / Vintage White',
    price: '₦30,000',
    description: '400gsm vintage treated cotton with archival distressed flag collage artwork. Hand-distressed collar and hem ribs.',
    frontImage: '/public/assets/aistudio/IMG-20261009-WA0021_da381c87.jpg',
    backImage: '/public/assets/aistudio/af1a2687463d34794f10cb6e57883f06_69581924.webp',
    sizes: ['S', 'M', 'L', 'XL', 'XXL']
  },
  {
    id: 'vaeron-04',
    name: 'SWAG IS MY LIFESTYLE TEE',
    subtitle: 'Edition 04 / Bone White',
    price: '₦30,000',
    description: '400gsm heavyweight jersey featuring high-density typography print on back and subtle rose emblem on front chest.',
    frontImage: '/public/assets/aistudio/IMG-20261009-WA0002_27ccc1f7.jpg',
    backImage: '/public/assets/aistudio/8e79915f8680367bd073c20aa32abcd4_05f0719f.webp',
    sizes: ['S', 'M', 'L', 'XL']
  }
];

const LOOKBOOK_ITEMS = [
  { id: 1, image: '/public/assets/aistudio/4883801f357955f17c427bf05b248c40_dfd28348.webp', title: 'Look 01 / Dual Monolith', subtitle: 'Heavyweight Cotton & Acid Denim' },
  { id: 2, image: '/public/assets/aistudio/grok_1792261992735_f7599e8d.jpg', title: 'Look 02 / Industrial Solitude', subtitle: 'Urban Twilight Session' },
  { id: 3, image: '/public/assets/aistudio/03fb11b5f163df5c639da81602e4e710_7cd1e5d3.webp', title: 'Look 03 / Monochrome Silhouette', subtitle: 'Studio Isolation' },
  { id: 4, image: '/public/assets/aistudio/af1a2687463d34794f10cb6e57883f06_69581924.webp', title: 'Look 04 / Collaborative Armor', subtitle: 'Series 01 Preview' },
  { id: 5, image: '/public/assets/aistudio/8e79915f8680367bd073c20aa32abcd4_05f0719f.webp', title: 'Look 05 / The Reflection', subtitle: 'Interior Architecture' }
];

export default function App() {
  // Custom cursor state
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [isPointer, setIsPointer] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  // Cart & Drawer state
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState<Array<{ product: typeof PRODUCTS[0]; size: string; quantity: number }>>([]);
  const [notification, setNotification] = useState<string | null>(null);

  // Quick view / Modal state
  const [selectedProduct, setSelectedProduct] = useState<typeof PRODUCTS[0] | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('M');

  // Lookbook modal state
  const [activeLookIndex, setActiveLookIndex] = useState<number | null>(null);

  // Newsletter state
  const [emailInput, setEmailInput] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  // Mobile menu state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Contact modal state
  const [contactOpen, setContactOpen] = useState(false);
  const [contactForm, setContactForm] = useState({ name: '', email: '', message: '' });
  const [contactSubmitted, setContactSubmitted] = useState(false);

  // Background tone shift based on scroll
  const [scrollProgress, setScrollProgress] = useState(0);

  // Canvas for atmospheric fog / particle effect
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
      
      const target = e.target as HTMLElement;
      if (target && (target.tagName === 'BUTTON' || target.tagName === 'A' || target.closest('button') || target.closest('a') || target.dataset.cursor === 'pointer')) {
        setIsPointer(true);
      } else {
        setIsPointer(false);
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress(window.scrollY / totalHeight);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Atmospheric background particle / fog canvas animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Particle nodes for ambient fog
    const particles = Array.from({ length: 45 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 120 + 40,
      vx: (Math.random() - 0.5) * 0.2,
      vy: (Math.random() - 0.5) * 0.2,
      opacity: Math.random() * 0.15 + 0.05
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Subtle gradient shifts
      const bgGrad = ctx.createRadialGradient(
        width * 0.5, height * 0.3, 50,
        width * 0.5, height * 0.5, width * 0.8
      );
      bgGrad.addColorStop(0, '#141414');
      bgGrad.addColorStop(0.5, '#0c0c0c');
      bgGrad.addColorStop(1, '#070707');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Render drifting fog blobs
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < -p.radius) p.x = width + p.radius;
        if (p.x > width + p.radius) p.x = -p.radius;
        if (p.y < -p.radius) p.y = height + p.radius;
        if (p.y > height + p.radius) p.y = -p.radius;

        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
        grad.addColorStop(0, `rgba(244, 242, 237, ${p.opacity * 0.4})`);
        grad.addColorStop(0.5, `rgba(120, 30, 50, ${p.opacity * 0.15})`); // subtle deep burgundy accent
        grad.addColorStop(1, 'rgba(12, 12, 12, 0)');

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const addToCart = (product: typeof PRODUCTS[0], size: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id && item.size === size);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id && item.size === size 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, size, quantity: 1 }];
    });
    setNotification(`Added ${product.name} (${size}) to bag.`);
    setTimeout(() => setNotification(null), 3500);
    setCartOpen(true);
  };

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => {
    const numericPrice = parseInt(item.product.price.replace(/[^\d]/g, ''), 10) || 0;
    return sum + (numericPrice * item.quantity);
  }, 0);

  return (
    <div className="min-h-screen text-[#f4f2ed] selection:bg-[#781e32] selection:text-white relative font-sans">
      
      {/* Custom Luxury Cursor */}
      <div 
        className="fixed pointer-events-none z-50 transition-transform duration-100 ease-out hidden md:block"
        style={{ 
          transform: `translate3d(${cursorPos.x}px, ${cursorPos.y}px, 0) translate(-50%, -50%)`,
        }}
      >
        <div className={`w-3 h-3 rounded-full bg-[#f4f2ed] transition-all duration-200 ${isPointer ? 'scale-[2.5] bg-transparent border border-[#f4f2ed]' : ''} ${isClicking ? 'scale-75' : ''}`} />
      </div>

      {/* Atmospheric Background Canvas */}
      <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0 opacity-80" />

      {/* Top Header */}
      <header className="fixed top-0 left-0 w-full z-40 bg-[#0c0c0c]/80 backdrop-blur-md border-b border-[#222222] transition-all duration-500">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Left Nav links */}
          <nav className="hidden md:flex items-center space-x-8 text-xs tracking-[0.25em] uppercase font-light text-[#a3a3a3]">
            <a href="#collection" className="hover:text-[#f4f2ed] transition-colors">Collection</a>
            <a href="#story" className="hover:text-[#f4f2ed] transition-colors">Craft</a>
            <a href="#lookbook" className="hover:text-[#f4f2ed] transition-colors">Lookbook</a>
            <button onClick={() => setContactOpen(true)} className="hover:text-[#f4f2ed] transition-colors uppercase">Contact</button>
          </nav>

          {/* Mobile Menu Trigger */}
          <button 
            onClick={() => setMobileMenuOpen(true)}
            className="md:hidden text-[#f4f2ed] p-2"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Center Brand Logo */}
          <a href="#" className="absolute left-1/2 -translate-x-1/2 text-center group">
            <h1 className="text-2xl md:text-3xl font-serif tracking-[0.3em] font-light text-[#f4f2ed] group-hover:tracking-[0.35em] transition-all duration-500">
              VÆRON
            </h1>
          </a>

          {/* Right Action (Cart Bag) */}
          <div className="flex items-center space-x-6">
            <button 
              onClick={() => setCartOpen(true)}
              className="relative flex items-center space-x-2 text-xs tracking-[0.2em] uppercase text-[#f4f2ed] hover:text-[#c4a47c] transition-colors py-2 px-3 border border-[#2a2a2a] rounded-full bg-[#161616]/60 backdrop-blur"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Bag</span>
              {totalCartItems > 0 && (
                <span className="w-5 h-5 rounded-full bg-[#781e32] text-white flex items-center justify-center text-[10px] font-semibold animate-pulse">
                  {totalCartItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-[#0c0c0c]/95 backdrop-blur-xl flex flex-col justify-center px-10 animate-fade-in">
          <button 
            onClick={() => setMobileMenuOpen(false)}
            className="absolute top-6 right-6 text-[#a3a3a3] hover:text-white p-2"
          >
            <X className="w-8 h-8" />
          </button>
          <div className="space-y-6 text-center font-serif text-3xl">
            <a href="#collection" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#781e32] transition-colors">Collection</a>
            <a href="#story" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#781e32] transition-colors">Craftsmanship</a>
            <a href="#lookbook" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#781e32] transition-colors">Lookbook</a>
            <button onClick={() => { setMobileMenuOpen(false); setContactOpen(true); }} className="block w-full hover:text-[#781e32] transition-colors">Contact</button>
            <a href="#signup" onClick={() => setMobileMenuOpen(false)} className="block hover:text-[#781e32] transition-colors text-xl">Early Access</a>
          </div>
        </div>
      )}

      {/* Floating Bottom Navigation Bar */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 hidden sm:flex items-center space-x-1 bg-[#141414]/90 border border-[#2a2a2a] backdrop-blur-xl px-5 py-2.5 rounded-full shadow-2xl">
        <a href="#" className="px-4 py-1 text-xs tracking-[0.2em] uppercase text-[#f4f2ed] hover:text-white transition-colors">Home</a>
        <span className="text-[#333]">/</span>
        <a href="#collection" className="px-4 py-1 text-xs tracking-[0.2em] uppercase text-[#a3a3a3] hover:text-white transition-colors">Collection</a>
        <span className="text-[#333]">/</span>
        <a href="#story" className="px-4 py-1 text-xs tracking-[0.2em] uppercase text-[#a3a3a3] hover:text-white transition-colors">Story</a>
        <span className="text-[#333]">/</span>
        <a href="#lookbook" className="px-4 py-1 text-xs tracking-[0.2em] uppercase text-[#a3a3a3] hover:text-white transition-colors">Lookbook</a>
      </div>

      {/* Sticky "Shop Now" Floating Action Button */}
      <div className="fixed bottom-6 right-6 z-30">
        <a 
          href="#collection"
          className="flex items-center space-x-3 bg-[#f4f2ed] text-[#0c0c0c] px-5 py-3 rounded-full text-xs font-medium tracking-[0.2em] uppercase shadow-2xl hover:bg-white hover:scale-105 transition-all duration-300 group"
        >
          <span>Shop Now</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>

      {/* Toast Notification */}
      {notification && (
        <div className="fixed top-24 right-6 z-50 bg-[#161616] border border-[#333] text-[#f4f2ed] px-5 py-3 rounded-xl shadow-2xl flex items-center space-x-3 animate-fade-in">
          <div className="w-2 h-2 rounded-full bg-[#781e32]" />
          <p className="text-xs tracking-wider">{notification}</p>
        </div>
      )}

      {/* Main Content Area */}
      <main className="relative z-10">

        {/* HERO SECTION */}
        <section className="relative h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden">
          
          {/* Atmospheric background photo overlay */}
          <div className="absolute inset-0 z-0 opacity-35 mix-blend-luminosity scale-105 animate-float pointer-events-none">
            <img 
              src="/public/assets/aistudio/4883801f357955f17c427bf05b248c40_dfd28348.webp" 
              alt="Vaeron Atmospheric Hero" 
              className="w-full h-full object-cover filter brightness-75"
            />
          </div>

          <div className="absolute inset-0 bg-gradient-to-b from-[#0c0c0c]/60 via-transparent to-[#0c0c0c] z-10 pointer-events-none" />

          <div className="relative z-20 max-w-4xl mx-auto space-y-6 pt-12">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full border border-[#333] bg-[#141414]/60 backdrop-blur-md text-[10px] tracking-[0.3em] uppercase text-[#a3a3a3]">
              <Sparkles className="w-3 h-3 text-[#781e32]" />
              <span>Series 01 / Uncompromising Restraint</span>
            </div>

            <h1 className="text-6xl sm:text-8xl md:text-9xl font-serif font-light tracking-[0.15em] text-[#f4f2ed] drop-shadow-2xl">
              VÆRON
            </h1>

            <p className="text-lg sm:text-2xl font-serif italic text-[#c4bcaf] tracking-wide max-w-xl mx-auto">
              "Wear the quiet."
            </p>

            <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="#collection" 
                className="w-full sm:w-auto px-8 py-4 bg-[#f4f2ed] text-[#0c0c0c] text-xs font-semibold tracking-[0.25em] uppercase rounded-none hover:bg-white transition-all duration-300"
              >
                Explore Collection
              </a>
              <a 
                href="#lookbook" 
                className="w-full sm:w-auto px-8 py-4 border border-[#333] text-[#f4f2ed] text-xs font-semibold tracking-[0.25em] uppercase hover:border-[#f4f2ed] transition-all duration-300 bg-[#141414]/40 backdrop-blur"
              >
                View Lookbook
              </a>
            </div>
          </div>

          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center space-y-2 opacity-60 hover:opacity-100 transition-opacity">
            <span className="text-[9px] tracking-[0.3em] uppercase text-[#a3a3a3]">Scroll</span>
            <div className="w-[1px] h-10 bg-gradient-to-b from-[#f4f2ed] to-transparent animate-pulse" />
          </div>
        </section>


        {/* COLLECTION SECTION */}
        <section id="collection" className="py-32 px-6 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-[#222] pb-6">
            <div>
              <span className="text-xs font-mono tracking-[0.3em] text-[#781e32] uppercase block mb-3">01 / Curated Drops</span>
              <h2 className="text-4xl sm:text-6xl font-serif font-light tracking-wide">The Collection</h2>
            </div>
            <p className="text-[#a3a3v3] text-sm max-w-md mt-4 md:mt-0 font-light text-[#a3a3a3]">
              Heavyweight cotton silhouettes engineered in limited artisanal runs. Hover to inspect front and back graphics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {PRODUCTS.map(product => (
              <div 
                key={product.id}
                className="group relative bg-[#111111] border border-[#222] rounded-none overflow-hidden transition-all duration-500 hover:border-[#444] hover:-translate-y-1"
              >
                {/* Image Container with hover reveal */}
                <div className="relative aspect-[3/4] overflow-hidden bg-[#161616] cursor-pointer" onClick={() => setSelectedProduct(product)}>
                  <img 
                    src={product.frontImage} 
                    alt={product.name}
                    className="absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 group-hover:opacity-0"
                  />
                  <img 
                    src={product.backImage} 
                    alt={`${product.name} Back`}
                    className="absolute inset-0 w-full h-full object-cover object-center opacity-0 transition-opacity duration-700 group-hover:opacity-100 scale-105"
                  />
                  
                  {/* Quick view badge */}
                  <div className="absolute top-4 right-4 bg-[#0c0c0c]/80 backdrop-blur-md border border-[#333] px-3 py-1 text-[10px] tracking-[0.2em] uppercase text-[#f4f2ed] opacity-0 group-hover:opacity-100 transition-opacity">
                    Inspect
                  </div>

                  <div className="absolute bottom-4 left-4 bg-[#0c0c0c]/95 backdrop-blur px-3 py-1 text-xs tracking-widest font-mono text-[#f4f2ed]">
                    {product.price}
                  </div>
                </div>

                {/* Product Info */}
                <div className="p-6 space-y-4">
                  <div>
                    <span className="text-[10px] tracking-[0.25em] uppercase text-[#888] block mb-1">{product.subtitle}</span>
                    <h3 className="text-lg font-serif tracking-wide text-[#f4f2ed]">{product.name}</h3>
                  </div>

                  <p className="text-xs text-[#999] line-clamp-2 font-light">{product.description}</p>

                  <div className="pt-2 flex items-center justify-between border-t border-[#1e1e1e]">
                    <div className="flex space-x-1.5">
                      {product.sizes.map(s => (
                        <span key={s} className="text-[10px] text-[#888] px-1.5 py-0.5 border border-[#222]">{s}</span>
                      ))}
                    </div>
                    <button 
                      onClick={() => setSelectedProduct(product)}
                      className="text-xs tracking-[0.15em] uppercase text-[#f4f2ed] hover:text-[#c4a47c] flex items-center space-x-1 group/btn"
                    >
                      <span>Details</span>
                      <ChevronRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>


        {/* BRAND STORY SECTION */}
        <section id="story" className="py-32 bg-[#090909] border-y border-[#1f1f1f] relative overflow-hidden">
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div className="space-y-8">
              <div>
                <span className="text-xs font-mono tracking-[0.3em] text-[#781e32] uppercase block mb-3">02 / Philosophy</span>
                <h2 className="text-4xl sm:text-6xl font-serif font-light tracking-wide leading-tight">
                  Craftsmanship & Restraint
                </h2>
              </div>

              <p className="text-base sm:text-lg text-[#b8b2a7] font-light leading-relaxed">
                VÆRON is built upon the rejection of noise. In an era saturated with ephemeral trends, we return to uncompromising silhouette architecture, heavy artisanal cottons, and quiet rebellion. Every seam, print placement, and wash is meticulously refined for those who speak through absence rather than excess.
              </p>

              <div className="grid grid-cols-2 gap-6 pt-4 border-t border-[#222]">
                <div>
                  <h4 className="text-2xl font-serif text-[#f4f2ed] mb-1">400 GSM</h4>
                  <p className="text-xs text-[#888] tracking-widest uppercase">Combed Luxury Cotton</p>
                </div>
                <div>
                  <h4 className="text-2xl font-serif text-[#f4f2ed] mb-1">Limited</h4>
                  <p className="text-xs text-[#888] tracking-widest uppercase">Numbered Editions Only</p>
                </div>
              </div>
            </div>

            <div className="relative aspect-[4/5] bg-[#141414] border border-[#262626] overflow-hidden group">
              <img 
                src="/public/assets/aistudio/c39425c12669ea20a972cff8be28875f_5d18b6be.webp" 
                alt="Vaeron Craftsmanship" 
                className="w-full h-full object-cover filter grayscale contrast-125 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0c] via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-8 left-8 right-8">
                <span className="text-[10px] tracking-[0.3em] uppercase text-[#a3a3a3] block mb-1">Atelier Studio</span>
                <p className="text-sm font-serif italic text-[#f4f2ed]">"Form follows silence."</p>
              </div>
            </div>

          </div>
        </section>


        {/* LOOKBOOK SECTION */}
        <section id="lookbook" className="py-32 px-6 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <span className="text-xs font-mono tracking-[0.3em] text-[#781e32] uppercase block mb-3">03 / Visual Archive</span>
              <h2 className="text-4xl sm:text-6xl font-serif font-light tracking-wide">Lookbook</h2>
            </div>
            <p className="text-sm text-[#a3a3a3] font-light max-w-sm mt-4 md:mt-0">
              Immersive documentation of Series 01. Click any frame to inspect in full resolution.
            </p>
          </div>

          {/* Horizontal / Grid Lookbook Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {LOOKBOOK_ITEMS.map((item, index) => (
              <div 
                key={item.id}
                onClick={() => setActiveLookIndex(index)}
                className="group relative aspect-[3/4] bg-[#141414] border border-[#222] overflow-hidden cursor-pointer"
              >
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-700 filter brightness-90 group-hover:brightness-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c0c] via-transparent to-transparent opacity-80 group-hover:opacity-40 transition-opacity" />
                
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] font-mono text-[#888] block">{item.subtitle}</span>
                    <h4 className="text-xs font-serif tracking-wider text-[#f4f2ed]">{item.title}</h4>
                  </div>
                  <Maximize2 className="w-4 h-4 text-[#888] group-hover:text-white transition-colors" />
                </div>
              </div>
            ))}
          </div>
        </section>


        {/* EMAIL SIGNUP SECTION */}
        <section id="signup" className="py-28 bg-[#111111] border-t border-[#222] relative">
          <div className="max-w-3xl mx-auto px-6 text-center space-y-8">
            <span className="text-xs font-mono tracking-[0.3em] text-[#781e32] uppercase block">04 / Early Access</span>
            <h2 className="text-4xl sm:text-5xl font-serif font-light tracking-wide">Join the list for early drops</h2>
            <p className="text-sm text-[#a3a3a3] font-light max-w-lg mx-auto">
              Subscribers receive private cryptographic drop links 24 hours prior to public release. No spam. Absolute discretion.
            </p>

            {newsletterSubscribed ? (
              <div className="bg-[#18281a] border border-[#284a2d] p-6 rounded-xl max-w-md mx-auto flex items-center justify-center space-x-3 text-[#7fe090]">
                <Check className="w-5 h-5" />
                <span className="text-xs tracking-wider uppercase font-medium">You are on the list. Welcome to VÆRON.</span>
              </div>
            ) : (
              <form 
                onSubmit={e => {
                  e.preventDefault();
                  if (emailInput.trim()) {
                    setNewsletterSubscribed(true);
                  }
                }}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <input 
                  type="email" 
                  required
                  placeholder="Enter your email address"
                  value={emailInput}
                  onChange={e => setEmailInput(e.target.value)}
                  className="flex-1 bg-[#181818] border border-[#333] px-5 py-4 text-xs text-[#f4f2ed] placeholder-[#667] focus:outline-none focus:border-[#781e32] transition-colors"
                />
                <button 
                  type="submit"
                  className="px-8 py-4 bg-[#f4f2ed] text-[#0c0c0c] text-xs font-semibold tracking-[0.2em] uppercase hover:bg-white transition-colors whitespace-nowrap"
                >
                  Join List
                </button>
              </form>
            )}
          </div>
        </section>

      </main>


      {/* FOOTER */}
      <footer className="bg-[#080808] border-t border-[#1f1f1f] text-[#888] py-16 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="space-y-4">
            <h3 className="text-xl font-serif text-[#f4f2ed] tracking-[0.25em]">VÆRON</h3>
            <p className="text-xs font-light leading-relaxed">
              Wear the quiet. Artisanal heavy streetwear crafted for uncompromising individuals.
            </p>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs tracking-[0.2em] uppercase text-[#f4f2ed] font-medium">Navigation</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#collection" className="hover:text-white transition-colors">Collection</a></li>
              <li><a href="#story" className="hover:text-white transition-colors">Craftsmanship</a></li>
              <li><a href="#lookbook" className="hover:text-white transition-colors">Lookbook</a></li>
              <li><a href="#signup" className="hover:text-white transition-colors">Early Access</a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs tracking-[0.2em] uppercase text-[#f4f2ed] font-medium">Social & Direct</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="https://instagram.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors flex items-center space-x-2"><Instagram className="w-3.5 h-3.5" /><span>Instagram</span></a></li>
              <li><a href="https://tiktok.com/@vaerontm" target="_blank" rel="noreferrer" className="hover:text-white transition-colors flex items-center space-x-2"><Music className="w-3.5 h-3.5" /><span>TikTok (@vaerontm)</span></a></li>
              <li><a href="https://wa.me/2348109126799?text=Hello%20V%C3%86RON,%20I%20would%20like%20to%20inquire%20about%20an%20order." target="_blank" rel="noreferrer" className="hover:text-white transition-colors flex items-center space-x-2"><span className="w-2 h-2 rounded-full bg-[#25d366]" /><span>WhatsApp (+234 810 912 6799)</span></a></li>
              <li><a href="mailto:concierge@vaeron.com" className="hover:text-white transition-colors flex items-center space-x-2"><Mail className="w-3.5 h-3.5" /><span>Concierge</span></a></li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs tracking-[0.2em] uppercase text-[#f4f2ed] font-medium">Atelier</h4>
            <p className="text-xs font-light leading-relaxed">
              Global shipping from primary studios. Secure encrypted checkout.
            </p>
            <div className="flex items-center space-x-3 pt-2 text-[#666]">
              <ShieldCheck className="w-4 h-4" />
              <Truck className="w-4 h-4" />
              <RotateCcw className="w-4 h-4" />
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-[#161616] flex flex-col sm:flex-row items-center justify-between text-[10px] tracking-widest text-[#555]">
          <p>© {new Date().getFullYear()} VÆRON STUDIOS. ALL RIGHTS RESERVED.</p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <a href="#" className="hover:text-[#aaa]">PRIVACY POLICY</a>
            <a href="#" className="hover:text-[#aaa]">TERMS OF SERVICE</a>
          </div>
        </div>
      </footer>


      {/* PRODUCT QUICK VIEW MODAL */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fade-in">
          <div className="bg-[#121212] border border-[#2a2a2a] max-w-4xl w-full max-h-[90vh] overflow-y-auto relative grid grid-cols-1 md:grid-cols-2 shadow-2xl">
            
            <button 
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-[#1a1a1a] text-[#aaa] hover:text-white rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Image Gallery preview */}
            <div className="bg-[#181818] p-6 flex flex-col justify-center items-center relative aspect-square">
              <img 
                src={selectedProduct.frontImage} 
                alt={selectedProduct.name} 
                className="max-h-[80%] object-contain mb-4"
              />
              <div className="text-[10px] tracking-[0.2em] uppercase text-[#888]">
                Hover cards in collection for back graphic view
              </div>
            </div>

            {/* Modal Info */}
            <div className="p-8 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <span className="text-xs font-mono tracking-[0.25em] text-[#781e32]">{selectedProduct.subtitle}</span>
                <h3 className="text-2xl sm:text-3xl font-serif text-[#f4f2ed]">{selectedProduct.name}</h3>
                <p className="text-xl font-mono text-[#c4a47c]">{selectedProduct.price}</p>
                <p className="text-xs text-[#aaa] font-light leading-relaxed">{selectedProduct.description}</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-[10px] tracking-[0.2em] uppercase text-[#888] block mb-2">Select Size</label>
                  <div className="grid grid-cols-4 gap-2">
                    {selectedProduct.sizes.map(size => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`py-2 text-xs font-mono border transition-all ${selectedSize === size ? 'border-[#f4f2ed] bg-[#f4f2ed] text-[#0c0c0c]' : 'border-[#2a2a2a] text-[#aaa] hover:border-[#444]'}`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                <button 
                  onClick={() => {
                    addToCart(selectedProduct, selectedSize);
                    setSelectedProduct(null);
                  }}
                  className="w-full py-4 bg-[#f4f2ed] text-[#0c0c0c] text-xs font-semibold tracking-[0.25em] uppercase hover:bg-white transition-colors"
                >
                  Add to Bag
                </button>
              </div>
            </div>

          </div>
        </div>
      )}


      {/* LOOKBOOK LIGHTBOX MODAL */}
      {activeLookIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4">
          <button 
            onClick={() => setActiveLookIndex(null)}
            className="absolute top-6 right-6 z-20 p-3 bg-[#161616] text-[#aaa] hover:text-white rounded-full transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          <button 
            onClick={() => setActiveLookIndex(prev => (prev !== null && prev > 0 ? prev - 1 : LOOKBOOK_ITEMS.length - 1))}
            className="absolute left-6 top-1/2 -translate-y-1/2 p-3 bg-[#161616]/80 text-[#aaa] hover:text-white rounded-full z-20"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button 
            onClick={() => setActiveLookIndex(prev => (prev !== null && prev < LOOKBOOK_ITEMS.length - 1 ? prev + 1 : 0))}
            className="absolute right-6 top-1/2 -translate-y-1/2 p-3 bg-[#161616]/80 text-[#aaa] hover:text-white rounded-full z-20"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="max-w-5xl max-h-[90vh] flex flex-col items-center">
            <img 
              src={LOOKBOOK_ITEMS[activeLookIndex].image} 
              alt={LOOKBOOK_ITEMS[activeLookIndex].title}
              className="max-h-[75vh] object-contain mb-4 border border-[#222]"
            />
            <div className="text-center">
              <span className="text-xs font-mono text-[#888] tracking-widest">{LOOKBOOK_ITEMS[activeLookIndex].subtitle}</span>
              <h4 className="text-lg font-serif text-[#f4f2ed]">{LOOKBOOK_ITEMS[activeLookIndex].title}</h4>
            </div>
          </div>
        </div>
      )}


      {/* SLIDE-OVER SHOPPING BAG */}
      {cartOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex justify-end animate-fade-in">
          <div className="w-full max-w-md bg-[#111111] border-l border-[#222] h-full flex flex-col justify-between shadow-2xl">
            
            {/* Bag Header */}
            <div className="p-6 border-b border-[#222] flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <ShoppingBag className="w-5 h-5 text-[#f4f2ed]" />
                <h3 className="text-sm font-serif tracking-[0.2em] uppercase">Shopping Bag ({totalCartItems})</h3>
              </div>
              <button onClick={() => setCartOpen(false)} className="text-[#888] hover:text-white p-1">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Bag Items list */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="text-center py-20 text-[#666] space-y-4">
                  <ShoppingBag className="w-10 h-10 mx-auto opacity-30" />
                  <p className="text-xs tracking-widest uppercase">Your bag is currently empty.</p>
                </div>
              ) : (
                cart.map((item, idx) => (
                  <div key={idx} className="flex space-x-4 pb-6 border-b border-[#1c1c1c]">
                    <img src={item.product.frontImage} alt={item.product.name} className="w-20 h-24 object-cover bg-[#181818]" />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="text-xs font-serif text-[#f4f2ed]">{item.product.name}</h4>
                        <span className="text-[10px] text-[#888] tracking-widest uppercase">Size: {item.size}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono text-[#c4a47c]">{item.product.price}</span>
                        <div className="flex items-center space-x-2 text-xs text-[#888]">
                          <span>Qty: {item.quantity}</span>
                          <button 
                            onClick={() => {
                              setCart(prev => prev.filter((_, i) => i !== idx));
                            }}
                            className="text-[#781e32] hover:underline ml-2 text-[10px] uppercase"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Bag Footer / Checkout */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-[#222] bg-[#0e0e0e] space-y-4">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#888] tracking-widest uppercase">Subtotal</span>
                  <span className="font-mono text-[#f4f2ed] text-sm">₦{cartSubtotal.toLocaleString()}</span>
                </div>
                <p className="text-[10px] text-[#666]">Shipping & calculated taxes computed at checkout.</p>
                <button 
                  onClick={() => {
                    alert('Proceeding to secure VÆRON encrypted checkout...');
                    setCart([]);
                    setCartOpen(false);
                  }}
                  className="w-full py-4 bg-[#f4f2ed] text-[#0c0c0c] text-xs font-semibold tracking-[0.25em] uppercase hover:bg-white transition-colors"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}

          </div>
        </div>
      )}

      {/* Floating WhatsApp / Direct Contact Button */}
      <div className="fixed bottom-6 left-6 z-30">
        <a 
          href="https://wa.me/2348109126799?text=Hello%20V%C3%86RON,%20I%20would%20like%20to%20inquire%20about%20an%20order."
          target="_blank"
          rel="noreferrer"
          className="flex items-center space-x-2 bg-[#25d366] text-white px-4 py-3 rounded-full text-xs font-semibold tracking-wider uppercase shadow-2xl hover:bg-[#20ba5a] hover:scale-105 transition-all duration-300"
          title="Chat on WhatsApp (+234 810 912 6799)"
        >
          <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
          <span>WhatsApp (+2348109126799)</span>
        </a>
      </div>

      {/* Contact Concierge Modal */}
      {contactOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-[#121212] border border-[#2a2a2a] max-w-lg w-full p-8 relative shadow-2xl space-y-6">
            <button 
              onClick={() => { setContactOpen(false); setContactSubmitted(false); }}
              className="absolute top-4 right-4 p-2 text-[#aaa] hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <span className="text-xs font-mono tracking-[0.3em] text-[#781e32] uppercase block mb-2">Concierge & Inquiries</span>
              <h3 className="text-2xl font-serif text-[#f4f2ed]">Reach VÆRON</h3>
              <p className="text-xs text-[#999] font-light mt-1">Have questions about sizing, drops, or custom orders? Drop us a message.</p>
            </div>

            {contactSubmitted ? (
              <div className="bg-[#18281a] border border-[#284a2d] p-6 rounded-xl text-center space-y-2 text-[#7fe090]">
                <Check className="w-6 h-6 mx-auto" />
                <h4 className="text-sm font-serif text-white">Message Dispatched</h4>
                <p className="text-xs text-[#a3a3a3]">Our concierge team will respond to your email within 24 hours.</p>
              </div>
            ) : (
              <form 
                onSubmit={e => {
                  e.preventDefault();
                  if (contactForm.name && contactForm.email && contactForm.message) {
                    setContactSubmitted(true);
                  }
                }}
                className="space-y-4"
              >
                <div>
                  <label className="text-[10px] uppercase tracking-widest text-[#888] block mb-1">Your Name</label>
                  <input 
                    type="text" 
                    required 
                    value={contactForm.name}
                    onChange={e => setContactForm({ ...contactForm, name: e.target.value })}
                    className="w-full bg-[#181818] border border-[#333] px-4 py-3 text-xs text-[#f4f2ed] focus:outline-none focus:border-[#781e32]"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-widest text-[#888] block mb-1">Email Address</label>
                  <input 
                    type="email" 
                    required 
                    value={contactForm.email}
                    onChange={e => setContactForm({ ...contactForm, email: e.target.value })}
                    className="w-full bg-[#181818] border border-[#333] px-4 py-3 text-xs text-[#f4f2ed] focus:outline-none focus:border-[#781e32]"
                    placeholder="concierge@example.com"
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-widest text-[#888] block mb-1">Message / Inquiry</label>
                  <textarea 
                    rows={4}
                    required 
                    value={contactForm.message}
                    onChange={e => setContactForm({ ...contactForm, message: e.target.value })}
                    className="w-full bg-[#181818] border border-[#333] px-4 py-3 text-xs text-[#f4f2ed] focus:outline-none focus:border-[#781e32]"
                    placeholder="Inquire about size availability, drop dates, or orders..."
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full py-3.5 bg-[#f4f2ed] text-[#0c0c0c] text-xs font-semibold tracking-[0.25em] uppercase hover:bg-white transition-colors"
                >
                  Send Inquiry
                </button>
              </form>
            )}

            <div className="pt-4 border-t border-[#222] space-y-2 text-xs text-[#888]">
              <div className="flex items-center justify-between">
                <span>WhatsApp: <a href="https://wa.me/2348109126799" target="_blank" rel="noreferrer" className="text-[#25d366] hover:underline font-mono">+234 810 912 6799</a></span>
                <span>TikTok: <a href="https://tiktok.com/@vaerontm" target="_blank" rel="noreferrer" className="text-[#f4f2ed] hover:underline font-mono">@vaerontm</a></span>
              </div>
              <div className="flex items-center justify-between">
                <span>Email: concierge@vaeron.com</span>
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-[#f4f2ed] hover:underline">Instagram DM</a>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
