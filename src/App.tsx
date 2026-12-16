import { useState, useEffect, FormEvent } from 'react';
import {
  MapPin,
  Clock,
  ArrowUpRight,
  Check,
  Calculator,
  Menu,
  X,
  Copy,
  Layers,
  Phone,
  ChevronDown,
  Instagram,
} from 'lucide-react';
import { ResilientImage } from './components/ResilientImage';
import {
  APPLICATIONS,
  FAQS,
  HERO_IMAGE,
  KEY_SPECIFICATIONS,
  PANEL_CATEGORIES,
  PANEL_PRODUCTS,
  PanelCategory,
  PanelProduct,
  SHOWROOM_INFO,
} from './data/catalog';

interface FormState {
  name: string;
  phone: string;
  locality: string;
  panelType: string;
  areaSqFt: string;
  notes: string;
}

const INITIAL_FORM: FormState = {
  name: '',
  phone: '',
  locality: 'Gopal Nagar / Navyug Market',
  panelType: 'Architectural WPC Fluted Series',
  areaSqFt: '96',
  notes: '',
};

export default function App() {
  const [activeCategory, setActiveCategory] = useState<PanelCategory>('all');
  const [selectedProduct, setSelectedProduct] = useState<PanelProduct | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  // Resolve canonical URL and absolute OpenGraph URLs for SPA SEO
  useEffect(() => {
    const canonicalUrl = window.location.origin + window.location.pathname;
    const absoluteOgImage = `${window.location.origin}/og-image.jpg`;

    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    const upsertMeta = (attr: 'property' | 'name', key: string, content: string) => {
      let tag = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attr, key);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', absoluteOgImage);
    upsertMeta('name', 'twitter:image', absoluteOgImage);
  }, []);

  // Wall Panel Area Calculator state
  const [wallWidthFt, setWallWidthFt] = useState('12');
  const [wallHeightFt, setWallHeightFt] = useState('9.5');
  const [calcProfile, setCalcProfile] = useState<'wpc' | 'charcoal' | 'pvc'>('wpc');

  // Quote Request Form state
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const filteredProducts =
    activeCategory === 'all'
      ? PANEL_PRODUCTS
      : PANEL_PRODUCTS.filter((item) => item.category === activeCategory);

  // Calculator math
  const parsedWidth = Math.max(0, parseFloat(wallWidthFt) || 0);
  const parsedHeight = Math.max(0, parseFloat(wallHeightFt) || 0);
  const rawAreaSqFt = parsedWidth * parsedHeight;

  const coveragePerPanel: Record<'wpc' | 'charcoal' | 'pvc', { sqFt: number; label: string }> = {
    wpc: { sqFt: 4.95, label: 'WPC Fluted (160 × 2,900 mm)' },
    charcoal: { sqFt: 3.2, label: 'Charcoal Louver (122 × 2,440 mm)' },
    pvc: { sqFt: 7.8, label: 'PVC Panel (250 × 2,900 mm)' },
  };

  const selectedProfileMeta = coveragePerPanel[calcProfile];
  const recommendedPanels =
    rawAreaSqFt > 0 ? Math.ceil((rawAreaSqFt * 1.05) / selectedProfileMeta.sqFt) : 0;

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectForEstimate = (product: PanelProduct) => {
    setForm((prev) => ({
      ...prev,
      panelType: product.name,
    }));
    setSelectedProduct(null);
    setSubmittedSummary(null);
    scrollToSection('estimate');
  };

  const handleApplyCalculator = () => {
    const profileMap: Record<'wpc' | 'charcoal' | 'pvc', string> = {
      wpc: 'Architectural WPC Fluted Series',
      charcoal: 'Matte Charcoal & Bronze Louvers',
      pvc: 'Moisture-Guard PVC Wall Panels',
    };
    setForm((prev) => ({
      ...prev,
      panelType: profileMap[calcProfile],
      areaSqFt: rawAreaSqFt > 0 ? String(Math.round(rawAreaSqFt)) : prev.areaSqFt,
      notes:
        rawAreaSqFt > 0
          ? `Wall size ${parsedWidth} ft × ${parsedHeight} ft (~${recommendedPanels} panels incl. 5% trim buffer).`
          : prev.notes,
    }));
    setSubmittedSummary(null);
    scrollToSection('estimate');
  };

  const validateAndSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errors: Partial<Record<keyof FormState, string>> = {};

    if (form.name.trim().length < 2) {
      errors.name = 'Please enter your name.';
    }
    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      errors.phone = 'Enter a valid 10-digit phone or WhatsApp number.';
    }
    const areaNum = parseFloat(form.areaSqFt);
    if (isNaN(areaNum) || areaNum <= 0) {
      errors.areaSqFt = 'Enter an approximate area in sq. ft.';
    }

    setFormErrors(errors);
    if (Object.keys(errors).length > 0) return;

    const summaryText = [
      `SS DECOR Estimate Request`,
      `Name: ${form.name.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Ghaziabad Area: ${form.locality}`,
      `Panel Collection: ${form.panelType}`,
      `Approx. Wall Area: ${form.areaSqFt} sq. ft.`,
      form.notes.trim() ? `Notes: ${form.notes.trim()}` : null,
    ]
      .filter(Boolean)
      .join('\n');

    setSubmittedSummary(summaryText);
    setCopiedSummary(false);
  };

  const handleCopySummary = async () => {
    if (!submittedSummary) return;
    try {
      await navigator.clipboard.writeText(submittedSummary);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    } catch {
      setCopiedSummary(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#18181B]">
      {/* Top Navigation Bar — 3-Zone Contract */}
      <header className="sticky top-0 z-40 bg-[#F8F7F4]/95 backdrop-blur-sm border-b border-zinc-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element wordmark */}
          <a
            href="#top"
            className="font-display text-lg font-bold tracking-tight text-[#18181B] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5A2B] rounded-sm"
          >
            {SHOWROOM_INFO.brand}
          </a>

          {/* Zone 2: 4 concise single-line links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-600"
          >
            <a
              href="#collection"
              className="hover:text-[#18181B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Collection
            </a>
            <a
              href="#applications"
              className="hover:text-[#18181B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Applications
            </a>
            <a
              href="#calculator"
              className="hover:text-[#18181B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Calculator
            </a>
            <a
              href="#showroom"
              className="hover:text-[#18181B] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Showroom
            </a>
          </nav>

          {/* Zone 3: 1 primary action + mobile menu trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('estimate')}
              className="px-4 py-2 text-sm font-medium text-white bg-[#18181B] hover:bg-[#27272A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5A2B] focus-visible:ring-offset-2"
            >
              Request Quote
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-zinc-200 text-[#18181B] hover:bg-zinc-100 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile"
            className="md:hidden border-t border-zinc-200 bg-[#F8F7F4] px-4 py-4 flex flex-col gap-2"
          >
            {[
              { id: 'collection', label: 'Collection' },
              { id: 'applications', label: 'Applications' },
              { id: 'calculator', label: 'Panel Calculator' },
              { id: 'showroom', label: 'Showroom & Directions' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="text-left px-3 py-2.5 text-sm font-medium text-zinc-700 hover:text-[#18181B] hover:bg-zinc-100 rounded-lg cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </nav>
        )}
      </header>

      <main id="top">
        {/* Section 1: Hero Proposition */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between py-2">
              <div>
                <p className="text-sm font-medium text-[#8C5A2B] mb-4">
                  Gopal Nagar, Ghaziabad <span aria-hidden="true">·</span> Opposite Navyug Market
                </p>
                <h1 className="font-display text-[clamp(2.25rem,4vw,3.65rem)] font-semibold tracking-tight leading-[1.08] text-[#18181B] text-balance mb-6">
                  Architectural Fluted Panels for Modern Interiors
                </h1>
                <p className="text-base sm:text-lg text-zinc-600 leading-relaxed max-w-xl mb-8">
                  SS DECOR supplies and installs precision WPC fluted panels, matte charcoal
                  louvers, UV marble sheets, and moisture-proof PVC wall cladding from our Hapur
                  Road showroom in Ghaziabad.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-5 pt-2">
                <button
                  type="button"
                  onClick={() => scrollToSection('estimate')}
                  className="px-6 py-3 text-sm font-medium text-white bg-[#18181B] hover:bg-[#27272A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5A2B] focus-visible:ring-offset-2"
                >
                  Book Site Measurement
                </button>
                <a
                  href={SHOWROOM_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 text-sm font-mono font-medium tabular-nums text-[#18181B] hover:text-[#8C5A2B] transition-colors whitespace-nowrap shrink-0 py-2"
                >
                  <Phone className="w-4 h-4 text-[#8C5A2B]" aria-hidden="true" />
                  <span>{SHOWROOM_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={SHOWROOM_INFO.googleMapsShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-600 hover:text-[#18181B] transition-colors whitespace-nowrap shrink-0 py-2"
                >
                  <span>Visit Google Listing</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] sm:min-h-[380px] lg:min-h-[440px] rounded-xl overflow-hidden border border-zinc-200 bg-[#ECEAE4]">
                <ResilientImage
                  src={HERO_IMAGE}
                  alt="Warm walnut WPC fluted wall panels behind a living room TV unit with recessed lighting"
                  fallbackTitle="WPC Fluted Feature Wall"
                  loading="eager"
                  className="w-full h-full lg:h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Full-width 4-column Architectural Spec Strip */}
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-zinc-200 rounded-xl bg-white divide-y sm:divide-y-0 sm:divide-x divide-zinc-200">
            {KEY_SPECIFICATIONS.map((spec) => (
              <div key={spec.label} className="p-6">
                <div className="font-mono text-2xl font-medium text-[#18181B] tabular-nums mb-1">
                  {spec.value}
                </div>
                <div className="text-sm font-semibold text-[#18181B] mb-1">{spec.label}</div>
                <p className="text-xs text-zinc-500 leading-relaxed">{spec.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Section 2: Panel Collection & Material Filter */}
        <section
          id="collection"
          className="border-t border-zinc-200 bg-white py-16 lg:py-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div>
                <p className="text-sm font-medium text-[#8C5A2B] mb-2">Material Catalogue</p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#18181B] text-balance">
                  Wall Finishes Stocked in Ghaziabad
                </h2>
              </div>

              {/* Interactive Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter panel collections"
                className="flex flex-wrap items-center gap-1 p-1 bg-[#F2F1EE] rounded-lg self-start lg:self-auto"
              >
                {PANEL_CATEGORIES.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      role="tab"
                      aria-selected={isActive}
                      type="button"
                      onClick={() => setActiveCategory(cat.id)}
                      className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-white text-[#18181B] shadow-xs'
                          : 'text-zinc-600 hover:text-[#18181B]'
                      }`}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Asymmetric Bento Collection Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product, index) => {
                const isLeadCard = activeCategory === 'all' && index === 0;
                return (
                  <article
                    key={product.id}
                    className={`group flex flex-col border border-zinc-200 rounded-xl overflow-hidden bg-[#F8F7F4] ${
                      isLeadCard ? 'md:col-span-2 lg:col-span-2' : ''
                    }`}
                  >
                    <div
                      className={`overflow-hidden bg-[#ECEAE4] border-b border-zinc-200 ${
                        isLeadCard ? 'aspect-[16/9] lg:aspect-[2/1]' : 'aspect-[4/3]'
                      }`}
                    >
                      <ResilientImage
                        src={product.image}
                        alt={`${product.name} architectural wall panel finish`}
                        fallbackTitle={product.name}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                      <div>
                        {/* Unboxed metadata with typographic separators */}
                        <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 mb-2 font-mono tabular-nums">
                          <span className="font-sans font-medium text-[#8C5A2B]">
                            {product.categoryLabel}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{product.dimensions}</span>
                          <span aria-hidden="true">·</span>
                          <span>{product.thickness} thick</span>
                        </div>

                        <h3 className="font-display text-xl font-semibold text-[#18181B] mb-2">
                          {product.name}
                        </h3>
                        <p className="text-sm text-zinc-600 leading-relaxed mb-4">
                          {product.summary}
                        </p>

                        <p className="text-xs text-zinc-500">
                          <span className="font-medium text-zinc-700">Shades:</span>{' '}
                          {product.finishes.join(' · ')}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-zinc-200/80 flex items-center justify-between gap-4">
                        <span className="font-mono text-sm font-medium text-[#18181B] tabular-nums">
                          {product.priceRange}
                        </span>
                        <div className="flex items-center gap-3 shrink-0">
                          <button
                            type="button"
                            onClick={() => setSelectedProduct(product)}
                            className="text-xs font-medium text-zinc-600 hover:text-[#18181B] underline underline-offset-4 cursor-pointer whitespace-nowrap"
                          >
                            Specifications
                          </button>
                          <button
                            type="button"
                            onClick={() => handleSelectForEstimate(product)}
                            className="px-3.5 py-2 text-xs font-medium text-white bg-[#18181B] hover:bg-[#27272A] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                          >
                            Select Panel
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 3: Applications & Ghaziabad Service Standards */}
        <section id="applications" className="border-t border-zinc-200 bg-[#F8F7F4] py-16 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              <div className="lg:col-span-5">
                <p className="text-sm font-medium text-[#8C5A2B] mb-2">Where Panels Perform</p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#18181B] text-balance mb-4">
                  Clean Dry-Wall Cladding Without Masonry Mess
                </h2>
                <p className="text-base text-zinc-600 leading-relaxed mb-8">
                  Every panel is cut to site height and fitted with concealed clips and high-bond
                  adhesive. Most residential TV walls and bedroom elevations in Ghaziabad are
                  completed within a single working day.
                </p>

                <div className="border border-zinc-200 rounded-xl bg-white p-6 space-y-4">
                  <div className="text-sm font-semibold text-[#18181B]">
                    Ghaziabad &amp; NCR Service Coverage
                  </div>
                  <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-zinc-600">
                    {SHOWROOM_INFO.serviceAreas.map((area) => (
                      <div key={area} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-[#8C5A2B] shrink-0" aria-hidden="true" />
                        <span>{area}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 divide-y divide-zinc-200 border-t border-b border-zinc-200">
                {APPLICATIONS.map((app) => (
                  <div key={app.number} className="py-6 flex flex-col sm:flex-row gap-3 sm:gap-6">
                    <span className="font-mono text-sm font-medium text-[#8C5A2B] tabular-nums shrink-0 pt-0.5">
                      {app.number}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-[#18181B] mb-1.5">
                        {app.title}
                      </h3>
                      <p className="text-sm text-zinc-600 leading-relaxed mb-2">
                        {app.description}
                      </p>
                      <p className="text-xs font-medium text-zinc-500">{app.materialNote}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Wall Area Calculator, Showroom Info & Estimate Form */}
        <section
          id="showroom"
          className="border-t border-zinc-200 bg-white py-16 lg:py-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Column: Panel Calculator + Showroom Address */}
              <div className="lg:col-span-5 space-y-8">
                {/* Interactive Wall Area Calculator */}
                <div
                  id="calculator"
                  className="border border-zinc-200 rounded-xl bg-[#F8F7F4] p-6"
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Calculator className="w-4 h-4 text-[#8C5A2B]" aria-hidden="true" />
                    <h2 className="font-display text-lg font-semibold text-[#18181B]">
                      Quick Panel Requirement Calculator
                    </h2>
                  </div>
                  <p className="text-xs text-zinc-600 mb-5">
                    Estimate sheet count including a 5% site-cutting allowance.
                  </p>

                  <div className="space-y-4">
                    <div>
                      <label
                        htmlFor="calc-profile"
                        className="block text-xs font-medium text-zinc-700 mb-1.5"
                      >
                        Panel Profile
                      </label>
                      <select
                        id="calc-profile"
                        value={calcProfile}
                        onChange={(e) =>
                          setCalcProfile(e.target.value as 'wpc' | 'charcoal' | 'pvc')
                        }
                        className="w-full px-3 py-2.5 text-sm bg-white border border-zinc-300 rounded-lg text-[#18181B] focus:outline-none focus:ring-2 focus:ring-[#8C5A2B]"
                      >
                        <option value="wpc">WPC Fluted (160 × 2,900 mm · 4.95 sq.ft)</option>
                        <option value="charcoal">
                          Charcoal Louver (122 × 2,440 mm · 3.20 sq.ft)
                        </option>
                        <option value="pvc">PVC Wall Panel (250 × 2,900 mm · 7.80 sq.ft)</option>
                      </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="calc-width"
                          className="block text-xs font-medium text-zinc-700 mb-1.5"
                        >
                          Wall Width (ft)
                        </label>
                        <input
                          id="calc-width"
                          type="number"
                          min="1"
                          step="0.5"
                          value={wallWidthFt}
                          onChange={(e) => setWallWidthFt(e.target.value)}
                          className="w-full px-3 py-2.5 text-sm font-mono tabular-nums bg-white border border-zinc-300 rounded-lg text-[#18181B] focus:outline-none focus:ring-2 focus:ring-[#8C5A2B]"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="calc-height"
                          className="block text-xs font-medium text-zinc-700 mb-1.5"
                        >
                          Wall Height (ft)
                        </label>
                        <input
                          id="calc-height"
                          type="number"
                          min="1"
                          step="0.5"
                          value={wallHeightFt}
                          onChange={(e) => setWallHeightFt(e.target.value)}
                          className="w-full px-3 py-2.5 text-sm font-mono tabular-nums bg-white border border-zinc-300 rounded-lg text-[#18181B] focus:outline-none focus:ring-2 focus:ring-[#8C5A2B]"
                        />
                      </div>
                    </div>

                    <div className="pt-3 border-t border-zinc-200 flex items-center justify-between">
                      <div>
                        <div className="text-xs text-zinc-500">Total Wall Area</div>
                        <div className="font-mono text-lg font-medium text-[#18181B] tabular-nums">
                          {rawAreaSqFt.toFixed(1)} sq. ft.
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-zinc-500">Panels Needed</div>
                        <div className="font-mono text-lg font-medium text-[#8C5A2B] tabular-nums">
                          {recommendedPanels} pcs
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={handleApplyCalculator}
                      className="w-full py-2.5 px-4 text-xs font-medium text-[#18181B] bg-white hover:bg-zinc-100 border border-zinc-300 rounded-lg transition-colors cursor-pointer"
                    >
                      Use This Area in Estimate Form
                    </button>
                  </div>
                </div>

                {/* Showroom Location Card */}
                <div className="border border-zinc-200 rounded-xl bg-white p-6 space-y-4">
                  <h2 className="font-display text-lg font-semibold text-[#18181B]">
                    Visit the Ghaziabad Showroom
                  </h2>

                  <div className="flex items-start gap-3 text-sm text-zinc-600">
                    <MapPin className="w-4 h-4 text-[#8C5A2B] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="font-medium text-[#18181B]">{SHOWROOM_INFO.brand}</p>
                      <p>{SHOWROOM_INFO.addressLine1}</p>
                      <p>{SHOWROOM_INFO.addressLine2}</p>
                      <p>{SHOWROOM_INFO.cityStatePin}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-sm text-zinc-600">
                    <Phone className="w-4 h-4 text-[#8C5A2B] shrink-0" aria-hidden="true" />
                    <a
                      href={SHOWROOM_INFO.phoneHref}
                      className="font-mono font-medium tabular-nums text-[#18181B] hover:text-[#8C5A2B] transition-colors"
                    >
                      {SHOWROOM_INFO.phoneDisplay}
                    </a>
                  </div>

                  <div className="flex items-center gap-3 text-sm text-zinc-600">
                    <Clock className="w-4 h-4 text-[#8C5A2B] shrink-0" aria-hidden="true" />
                    <span>{SHOWROOM_INFO.hours}</span>
                  </div>

                  <div className="flex items-center gap-3 text-sm text-zinc-600">
                    <Instagram className="w-4 h-4 text-[#8C5A2B] shrink-0" aria-hidden="true" />
                    <a
                      href={SHOWROOM_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#18181B] hover:text-[#8C5A2B] transition-colors inline-flex items-center gap-1"
                    >
                      <span>{SHOWROOM_INFO.instagramHandle}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <a
                      href={SHOWROOM_INFO.phoneHref}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#18181B] hover:bg-[#27272A] rounded-lg transition-colors whitespace-nowrap"
                    >
                      <Phone className="w-4 h-4" aria-hidden="true" />
                      <span>Call Showroom</span>
                    </a>
                    <a
                      href={SHOWROOM_INFO.googleMapsShareUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#18181B] bg-[#F2F1EE] hover:bg-zinc-200 rounded-lg transition-colors whitespace-nowrap"
                    >
                      <span>Open Directions on Google</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Column: Validated Quote & Site Measurement Form */}
              <div
                id="estimate"
                className="lg:col-span-7 border border-zinc-200 rounded-xl bg-[#F8F7F4] p-6 sm:p-8"
              >
                <p className="text-sm font-medium text-[#8C5A2B] mb-1">Free Measurement &amp; Quote</p>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-[#18181B] mb-2">
                  Request Material Pricing or Site Visit
                </h2>
                <p className="text-sm text-zinc-600 mb-6">
                  Share your wall dimensions and preferred finish to receive per-panel pricing,
                  trim accessories list, and installation schedule for your Ghaziabad location.
                </p>

                {submittedSummary ? (
                  <div
                    role="status"
                    className="border border-zinc-200 rounded-xl bg-white p-6 space-y-4"
                  >
                    <div className="flex items-center gap-2.5 text-[#18181B]">
                      <span className="w-7 h-7 rounded-full bg-[#8C5A2B]/15 text-[#8C5A2B] flex items-center justify-center shrink-0">
                        <Check className="w-4 h-4" aria-hidden="true" />
                      </span>
                      <h3 className="font-display text-lg font-semibold">
                        Estimate Summary Prepared
                      </h3>
                    </div>
                    <p className="text-sm text-zinc-600">
                      Your project brief is ready. Copy these details to share at our Hapur Road
                      showroom counter or via your preferred messaging app.
                    </p>
                    <pre className="p-4 rounded-lg bg-[#F8F7F4] border border-zinc-200 text-xs font-mono text-zinc-800 whitespace-pre-wrap">
                      {submittedSummary}
                    </pre>
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <a
                        href={`${SHOWROOM_INFO.whatsappBaseUrl}?text=${encodeURIComponent(submittedSummary)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-[#18181B] hover:bg-[#27272A] rounded-lg transition-colors whitespace-nowrap"
                      >
                        <span>Send via WhatsApp</span>
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </a>
                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-[#18181B] bg-[#F2F1EE] hover:bg-zinc-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Copy className="w-4 h-4" aria-hidden="true" />
                        <span>{copiedSummary ? 'Copied to Clipboard' : 'Copy Brief'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setSubmittedSummary(null)}
                        className="px-4 py-2.5 text-sm font-medium text-zinc-700 hover:text-[#18181B] border border-zinc-300 bg-white rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Edit Details
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={validateAndSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="lead-name"
                          className="block text-sm font-medium text-[#18181B] mb-1.5"
                        >
                          Full Name
                        </label>
                        <input
                          id="lead-name"
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          placeholder="e.g., Rohit Sharma"
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-zinc-300 rounded-lg text-[#18181B] placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#8C5A2B]"
                        />
                        {formErrors.name && (
                          <p className="mt-1 text-xs text-red-700">{formErrors.name}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="lead-phone"
                          className="block text-sm font-medium text-[#18181B] mb-1.5"
                        >
                          Phone / WhatsApp Number
                        </label>
                        <input
                          id="lead-phone"
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          placeholder="10-digit mobile number"
                          className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-white border border-zinc-300 rounded-lg text-[#18181B] placeholder:font-sans placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#8C5A2B]"
                        />
                        {formErrors.phone && (
                          <p className="mt-1 text-xs text-red-700">{formErrors.phone}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="lead-locality"
                          className="block text-sm font-medium text-[#18181B] mb-1.5"
                        >
                          Ghaziabad Locality
                        </label>
                        <select
                          id="lead-locality"
                          value={form.locality}
                          onChange={(e) => setForm({ ...form, locality: e.target.value })}
                          className="w-full px-3.5 py-2.5 text-sm bg-white border border-zinc-300 rounded-lg text-[#18181B] focus:outline-none focus:ring-2 focus:ring-[#8C5A2B]"
                        >
                          {SHOWROOM_INFO.serviceAreas.map((area) => (
                            <option key={area} value={area}>
                              {area}
                            </option>
                          ))}
                          <option value="Other Ghaziabad / NCR Sector">
                            Other Ghaziabad / NCR Sector
                          </option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="lead-area"
                          className="block text-sm font-medium text-[#18181B] mb-1.5"
                        >
                          Approx. Wall Area (sq. ft.)
                        </label>
                        <input
                          id="lead-area"
                          type="number"
                          min="1"
                          value={form.areaSqFt}
                          onChange={(e) => setForm({ ...form, areaSqFt: e.target.value })}
                          className="w-full px-3.5 py-2.5 text-sm font-mono tabular-nums bg-white border border-zinc-300 rounded-lg text-[#18181B] focus:outline-none focus:ring-2 focus:ring-[#8C5A2B]"
                        />
                        {formErrors.areaSqFt && (
                          <p className="mt-1 text-xs text-red-700">{formErrors.areaSqFt}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="lead-panel"
                        className="block text-sm font-medium text-[#18181B] mb-1.5"
                      >
                        Preferred Panel Collection
                      </label>
                      <select
                        id="lead-panel"
                        value={form.panelType}
                        onChange={(e) => setForm({ ...form, panelType: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-zinc-300 rounded-lg text-[#18181B] focus:outline-none focus:ring-2 focus:ring-[#8C5A2B]"
                      >
                        {PANEL_PRODUCTS.map((p) => (
                          <option key={p.id} value={p.name}>
                            {p.name} ({p.priceRange})
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="lead-notes"
                        className="block text-sm font-medium text-[#18181B] mb-1.5"
                      >
                        Project Notes (Optional)
                      </label>
                      <textarea
                        id="lead-notes"
                        rows={3}
                        value={form.notes}
                        onChange={(e) => setForm({ ...form, notes: e.target.value })}
                        placeholder="Mention TV unit, bedroom headboard, damp wall condition, or preferred shade..."
                        className="w-full px-3.5 py-2.5 text-sm bg-white border border-zinc-300 rounded-lg text-[#18181B] placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-[#8C5A2B]"
                      />
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <button
                        type="submit"
                        className="px-6 py-3 text-sm font-medium text-white bg-[#18181B] hover:bg-[#27272A] rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5A2B] focus-visible:ring-offset-2"
                      >
                        Generate Estimate Brief
                      </button>
                      <span className="text-xs text-zinc-500">
                        Or call{' '}
                        <a
                          href={SHOWROOM_INFO.phoneHref}
                          className="font-mono font-medium tabular-nums text-[#18181B] hover:text-[#8C5A2B] underline underline-offset-2"
                        >
                          {SHOWROOM_INFO.phoneDisplay}
                        </a>{' '}
                        daily from 10:00 AM.
                      </span>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Frequently Asked Questions (aligned with FAQPage JSON-LD) */}
        <section id="faq" className="border-t border-zinc-200 bg-[#F8F7F4] py-16 lg:py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <p className="text-sm font-medium text-[#8C5A2B] mb-2">Common Questions</p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#18181B] text-balance mb-8">
              Fluted Panel Pricing, Durability &amp; Installation in Ghaziabad
            </h2>

            <div className="border-t border-zinc-200 divide-y divide-zinc-200">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={faq.question} className="py-5">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8C5A2B] rounded-sm"
                    >
                      <span className="font-display text-base sm:text-lg font-medium text-[#18181B]">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-zinc-500 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#8C5A2B]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3 text-sm text-zinc-600 leading-relaxed pr-8">
                        {faq.answer}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-zinc-200 bg-[#F8F7F4] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="font-display text-base font-bold text-[#18181B]">
              {SHOWROOM_INFO.brand}
            </div>
            <p className="text-xs text-zinc-500 mt-1">
              {SHOWROOM_INFO.addressLine1}, {SHOWROOM_INFO.addressLine2}, Ghaziabad 201001{' '}
              <span aria-hidden="true">·</span>{' '}
              <a
                href={SHOWROOM_INFO.phoneHref}
                className="font-mono font-medium tabular-nums text-[#18181B] hover:text-[#8C5A2B] transition-colors"
              >
                {SHOWROOM_INFO.phoneDisplay}
              </a>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-zinc-600">
            <a href="#collection" className="hover:text-[#18181B] transition-colors">
              Collection
            </a>
            <a href="#applications" className="hover:text-[#18181B] transition-colors">
              Applications
            </a>
            <a href="#calculator" className="hover:text-[#18181B] transition-colors">
              Calculator
            </a>
            <a
              href={SHOWROOM_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#18181B] transition-colors inline-flex items-center gap-1"
            >
              <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Instagram</span>
            </a>
            <a
              href={SHOWROOM_INFO.googleMapsShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#18181B] transition-colors inline-flex items-center gap-1"
            >
              <span>Google Listing</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <p className="text-xs text-zinc-500">
            © {new Date().getFullYear()} {SHOWROOM_INFO.brand}. All rights reserved.
          </p>
        </div>
      </footer>

      {/* Technical Specification Modal */}
      {selectedProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="spec-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="w-full max-w-lg rounded-xl bg-white border border-zinc-200 overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#8C5A2B]" aria-hidden="true" />
                <span className="text-xs font-medium text-[#8C5A2B]">
                  {selectedProduct.categoryLabel}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="Close specifications"
                className="p-1.5 rounded-lg text-zinc-500 hover:text-[#18181B] hover:bg-zinc-100 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              <div>
                <h3
                  id="spec-modal-title"
                  className="font-display text-xl font-semibold text-[#18181B]"
                >
                  {selectedProduct.name}
                </h3>
                <p className="text-sm text-zinc-600 mt-1.5 leading-relaxed">
                  {selectedProduct.summary}
                </p>
              </div>

              <dl className="grid grid-cols-2 gap-4 py-4 border-y border-zinc-200 text-sm">
                <div>
                  <dt className="text-xs text-zinc-500">Dimensions</dt>
                  <dd className="font-mono font-medium text-[#18181B] tabular-nums mt-0.5">
                    {selectedProduct.dimensions}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-zinc-500">Profile Thickness</dt>
                  <dd className="font-mono font-medium text-[#18181B] tabular-nums mt-0.5">
                    {selectedProduct.thickness}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-zinc-500">Coverage / Piece</dt>
                  <dd className="font-mono font-medium text-[#18181B] tabular-nums mt-0.5">
                    {selectedProduct.coverageSqFt} sq. ft.
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-zinc-500">Indicative Rate</dt>
                  <dd className="font-mono font-medium text-[#8C5A2B] tabular-nums mt-0.5">
                    {selectedProduct.priceRange}
                  </dd>
                </div>
              </dl>

              <div>
                <div className="text-xs font-medium text-zinc-500 mb-1">Recommended For</div>
                <p className="text-sm text-[#18181B]">{selectedProduct.idealFor}</p>
              </div>

              <div>
                <div className="text-xs font-medium text-zinc-500 mb-1">Available Finishes</div>
                <p className="text-sm text-[#18181B]">
                  {selectedProduct.finishes.join(' · ')}
                </p>
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  className="px-4 py-2.5 text-sm font-medium text-zinc-700 hover:text-[#18181B] border border-zinc-300 rounded-lg cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectForEstimate(selectedProduct)}
                  className="px-4 py-2.5 text-sm font-medium text-white bg-[#18181B] hover:bg-[#27272A] rounded-lg cursor-pointer"
                >
                  Add to Estimate
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
