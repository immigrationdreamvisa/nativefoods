import React, { useState } from 'react';
import {
  Briefcase,
  Search,
  Sparkles,
  MapPin,
  Clock,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Users,
  HeartHandshake,
  Globe,
  Award,
  Send,
  FileCheck
} from 'lucide-react';
import { OfferLetterVerification } from './OfferLetterVerification';

interface CareersPageProps {
  currentLang: 'en' | 'pt';
  onNavigateContact?: () => void;
  initialTab?: 'openings' | 'verify';
}

interface JobOpening {
  id: string;
  titleEn: string;
  titlePt: string;
  departmentEn: string;
  departmentPt: string;
  locationEn: string;
  locationPt: string;
  typeEn: string;
  typePt: string;
  descriptionEn: string;
  descriptionPt: string;
  tags: string[];
}

const JOB_OPENINGS: JobOpening[] = [
  {
    id: 'job-1',
    titleEn: 'International Logistics & Supply Chain Coordinator',
    titlePt: 'Coordenador de Logística Internacional e Cadeia de Abastecimento',
    departmentEn: 'Supply Chain & Operations',
    departmentPt: 'Operações e Logística',
    locationEn: 'Lisbon / Sintra, Portugal',
    locationPt: 'Lisboa / Sintra, Portugal',
    typeEn: 'Full-time · Hybrid',
    typePt: 'Tempo Integral · Híbrido',
    descriptionEn:
      'Manage cold-chain shipping logistics from Pará, Brazil to modern distribution centers and retail hubs across Europe.',
    descriptionPt:
      'Gerir a cadeia de frio internacional desde o Pará até aos centros de distribuição e retalho na Europa.',
    tags: ['Cold Chain', 'Import/Export', 'Operations']
  },
  {
    id: 'job-2',
    titleEn: 'Food Safety & Quality Assurance Specialist',
    titlePt: 'Especialista em Qualidade e Segurança Alimentar',
    departmentEn: 'Quality & Regulatory',
    departmentPt: 'Qualidade e Regulamentação',
    locationEn: 'Lisbon, Portugal',
    locationPt: 'Lisboa, Portugal',
    typeEn: 'Full-time · On-site',
    typePt: 'Tempo Integral · Presencial',
    descriptionEn:
      'Oversee microbiological testing, traceability protocols, IFS/BRC certification, and organic compliance audits.',
    descriptionPt:
      'Supervisionar ensaios microbiológicos, rastreabilidade, certificações IFS/BRC e auditorias de conformidade biológica.',
    tags: ['HACCP', 'IFS/BRC', 'Microbiology']
  },
  {
    id: 'job-3',
    titleEn: 'B2B Key Account Manager – Modern Distribution',
    titlePt: 'Gestor de Contas B2B – Moderna Distribuição',
    departmentEn: 'Commercial Sales',
    departmentPt: 'Vendas e Comercial',
    locationEn: 'Porto / Lisbon, Portugal',
    locationPt: 'Porto / Lisboa, Portugal',
    typeEn: 'Full-time · Field/Hybrid',
    typePt: 'Tempo Integral · Híbrido',
    descriptionEn:
      'Drive retail expansion across major supermarket chains, Cash & Carry networks, and premium HORECA partners.',
    descriptionPt:
      'Expandir parcerias na moderna distribuição, redes de Cash & Carry e canal HORECA premium.',
    tags: ['B2B Sales', 'Retail', 'HORECA']
  },
  {
    id: 'job-4',
    titleEn: 'Brand & Digital Growth Marketing Executive',
    titlePt: 'Especialista em Marketing Digital e Crescimento de Marca',
    departmentEn: 'Marketing & Brand Strategy',
    departmentPt: 'Marketing e Estratégia de Marca',
    locationEn: 'Lisbon, Portugal',
    locationPt: 'Lisboa, Portugal',
    typeEn: 'Full-time · Hybrid',
    typePt: 'Tempo Integral · Híbrido',
    descriptionEn:
      'Champion superfood education, lead consumer campaigns, and elevate the digital presence of The Native Foods Company in Europe.',
    descriptionPt:
      'Liderar campanhas de sensibilização sobre superalimentos e potenciar a presença digital da The Native Foods Company.',
    tags: ['Digital Growth', 'Content', 'Brand']
  }
];

export const CareersPage: React.FC<CareersPageProps> = ({
  currentLang,
  onNavigateContact,
  initialTab = 'openings'
}) => {
  const [activeTab, setActiveTab] = useState<'openings' | 'verify'>(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash.toLowerCase();
      if (hash.includes('verify') || hash.includes('offer')) return 'verify';
      const params = new URLSearchParams(window.location.search);
      if (params.get('tab') === 'verify' || params.get('ref') || params.get('reference')) return 'verify';
    }
    return initialTab;
  });
  const [selectedDept, setSelectedDept] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const departments = [
    'All',
    ...Array.from(new Set(JOB_OPENINGS.map((j) => (currentLang === 'en' ? j.departmentEn : j.departmentPt))))
  ];

  const filteredJobs = JOB_OPENINGS.filter((job) => {
    const title = currentLang === 'en' ? job.titleEn : job.titlePt;
    const dept = currentLang === 'en' ? job.departmentEn : job.departmentPt;
    const matchesDept = selectedDept === 'All' || dept === selectedDept;
    const matchesSearch =
      title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dept.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesDept && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#FBF4D8] text-[#171717]">
      {/* Editorial Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FFFDF8] to-[#FBF4D8] border-b border-[#171717]/10 py-16 sm:py-24">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#4F5CF5]/10 border border-[#4F5CF5]/20 text-[#4F5CF5] text-xs font-bold uppercase tracking-widest shadow-xs">
              <Briefcase className="w-3.5 h-3.5" />
              <span>{currentLang === 'en' ? 'Careers at Native Foods' : 'Carreiras na Native Foods'}</span>
            </div>

            <h1 className="font-sans text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-[#171717]">
              {currentLang === 'en' ? (
                <>
                  Shape the Future of <span className="text-[#4F5CF5]">Wild Superfoods</span>
                </>
              ) : (
                <>
                  Construa o Futuro dos <span className="text-[#4F5CF5]">Superalimentos</span>
                </>
              )}
            </h1>

            <p className="text-sm sm:text-base text-[#777777] leading-relaxed max-w-2xl mx-auto">
              {currentLang === 'en'
                ? 'Join our European headquarters in Portugal. We bridge sustainable Amazonian harvesting with premium European distribution.'
                : 'Junte-se à nossa equipa em Portugal. Unimos a colheita sustentável da Amazónia à distribuição de excelência na Europa.'}
            </p>

            {/* Quick Switch Tabs: Job Openings vs Offer Verification */}
            <div className="pt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setActiveTab('openings')}
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-sm ${
                  activeTab === 'openings'
                    ? 'bg-[#4F5CF5] text-[#FFFDF8] shadow-md shadow-[#4F5CF5]/25 -translate-y-0.5'
                    : 'bg-[#FFFDF8] text-[#171717] hover:bg-[#FBF4D8] border border-[#171717]/10'
                }`}
              >
                <Briefcase className="w-4 h-4" />
                <span>
                  {currentLang === 'en' ? 'Explore Opportunities' : 'Vagas Disponíveis'} ({JOB_OPENINGS.length})
                </span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('verify')}
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-sm ${
                  activeTab === 'verify'
                    ? 'bg-slate-900 text-white shadow-md shadow-slate-900/30 -translate-y-0.5'
                    : 'bg-slate-900/10 text-slate-900 hover:bg-slate-900/20 border border-slate-900/20'
                }`}
              >
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                <span>
                  {currentLang === 'en' ? 'Check / Verify Offer Letter' : 'Verificar Carta de Oferta'}
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* TAB 1: OFFER LETTER VERIFICATION SECTION */}
      {activeTab === 'verify' && (
        <section className="bg-slate-950 py-12 sm:py-16 transition-all duration-300">
          <div className="max-w-7xl mx-auto px-6 sm:px-8">
            <div className="text-center max-w-xl mx-auto mb-6">
              <span className="text-xs font-mono uppercase tracking-widest text-indigo-400 block mb-1">
                {currentLang === 'en' ? 'Candidate Authentication System' : 'Autenticação de Candidatos'}
              </span>
              <p className="text-xs sm:text-sm text-slate-400">
                {currentLang === 'en'
                  ? 'Have you received an official offer of employment? Use your unique reference number to verify its authenticity and view the approved document.'
                  : 'Recebeu uma proposta de contratação oficial? Insira o seu número de referência para confirmar a autenticidade e consultar o documento aprovado.'}
              </p>
            </div>

            {/* Embedded Offer Letter Verification Component */}
            <OfferLetterVerification />

            <div className="text-center pt-8">
              <button
                type="button"
                onClick={() => setActiveTab('openings')}
                className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
              >
                <span>{currentLang === 'en' ? '← Back to Job Openings' : '← Voltar às Vagas Abertas'}</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* TAB 2: JOB OPENINGS & CULTURE */}
      {activeTab === 'openings' && (
        <>
          {/* Values / Why Join Grid */}
          <section className="py-14 sm:py-20 bg-[#FFFDF8] border-b border-[#171717]/10">
            <div className="max-w-7xl mx-auto px-6 sm:px-8">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="p-6 rounded-2xl bg-[#FBF4D8]/60 border border-[#171717]/10 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-[#4F5CF5] text-[#FFFDF8] flex items-center justify-center">
                    <Globe className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-base text-[#171717]">
                    {currentLang === 'en' ? 'Global Impact' : 'Impacto Global'}
                  </h4>
                  <p className="text-xs text-[#777777] leading-relaxed">
                    {currentLang === 'en'
                      ? 'Support sustainable bioeconomy in the Amazon while supplying leading European markets.'
                      : 'Apoie a bioeconomia sustentável no Pará enquanto abastece os principais mercados europeus.'}
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#FBF4D8]/60 border border-[#171717]/10 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-[#4F5CF5] text-[#FFFDF8] flex items-center justify-center">
                    <Award className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-base text-[#171717]">
                    {currentLang === 'en' ? 'Purity Standards' : 'Padrões de Pureza'}
                  </h4>
                  <p className="text-xs text-[#777777] leading-relaxed">
                    {currentLang === 'en'
                      ? 'Work with pure 100% organic, additive-free superfood fruit pulps and derivatives.'
                      : 'Trabalhe com produtos 100% biológicos, sem aditivos e com rastreabilidade total.'}
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#FBF4D8]/60 border border-[#171717]/10 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-[#4F5CF5] text-[#FFFDF8] flex items-center justify-center">
                    <Users className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-base text-[#171717]">
                    {currentLang === 'en' ? 'Collaborative Team' : 'Equipa Colaborativa'}
                  </h4>
                  <p className="text-xs text-[#777777] leading-relaxed">
                    {currentLang === 'en'
                      ? 'High-trust, agile work culture based in Sintra/Lisbon with hybrid flexibility.'
                      : 'Cultura ágil e transparente em Sintra/Lisboa com flexibilidade de trabalho híbrido.'}
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#FBF4D8]/60 border border-[#171717]/10 space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-[#4F5CF5] text-[#FFFDF8] flex items-center justify-center">
                    <HeartHandshake className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-base text-[#171717]">
                    {currentLang === 'en' ? 'Fair Trade Ethos' : 'Comércio Justo'}
                  </h4>
                  <p className="text-xs text-[#777777] leading-relaxed">
                    {currentLang === 'en'
                      ? 'Direct partnerships with over 120 riverine families protecting the floodplain canopy.'
                      : 'Parcerias diretas com mais de 120 famílias ribeirinhas que preservam a floresta.'}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Job Listings Console */}
          <section className="py-16 sm:py-20 max-w-7xl mx-auto px-6 sm:px-8">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-10">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#4F5CF5] block mb-1">
                  {currentLang === 'en' ? 'Open Positions' : 'Oportunidades em Aberto'}
                </span>
                <h2 className="font-sans text-3xl sm:text-4xl font-bold text-[#171717]">
                  {currentLang === 'en' ? 'Join Our Growing Mission' : 'Faça Parte da Nossa Missão'}
                </h2>
              </div>

              {/* Offer Verification Notice Banner */}
              <div
                onClick={() => setActiveTab('verify')}
                className="group p-4 rounded-xl bg-slate-900 text-white border border-slate-800 flex items-center gap-3.5 cursor-pointer shadow-lg hover:border-indigo-500/50 transition-all duration-200"
              >
                <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400 group-hover:scale-110 transition-transform">
                  <FileCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white group-hover:text-indigo-300 transition-colors">
                    {currentLang === 'en' ? 'Received an Offer Letter?' : 'Recebeu uma Carta de Oferta?'}
                  </p>
                  <p className="text-[11px] text-slate-400">
                    {currentLang === 'en' ? 'Click here to verify reference code →' : 'Clique para verificar o código →'}
                  </p>
                </div>
              </div>
            </div>

            {/* Filter Controls */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-[#777777] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  placeholder={currentLang === 'en' ? 'Search roles, skills...' : 'Pesquisar cargos, competências...'}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FFFDF8] border border-[#171717]/15 text-xs sm:text-sm text-[#171717] placeholder-[#777777] focus:outline-none focus:border-[#4F5CF5]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
                {departments.map((dept) => (
                  <button
                    key={dept}
                    type="button"
                    onClick={() => setSelectedDept(dept)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                      selectedDept === dept
                        ? 'bg-[#171717] text-[#FFFDF8]'
                        : 'bg-[#FFFDF8] text-[#777777] hover:text-[#171717] border border-[#171717]/10'
                    }`}
                  >
                    {dept}
                  </button>
                ))}
              </div>
            </div>

            {/* Job Cards */}
            <div className="space-y-4">
              {filteredJobs.length > 0 ? (
                filteredJobs.map((job) => (
                  <div
                    key={job.id}
                    className="p-6 rounded-2xl bg-[#FFFDF8] border border-[#171717]/10 hover:border-[#4F5CF5]/50 hover:shadow-lg transition-all duration-300 flex flex-col md:flex-row md:items-center justify-between gap-6 group"
                  >
                    <div className="space-y-2 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#4F5CF5] bg-[#4F5CF5]/10 px-2.5 py-0.5 rounded-full">
                          {currentLang === 'en' ? job.departmentEn : job.departmentPt}
                        </span>
                        <span className="text-[11px] font-medium text-[#777777] flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          {currentLang === 'en' ? job.locationEn : job.locationPt}
                        </span>
                        <span className="text-[11px] font-medium text-[#777777] flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {currentLang === 'en' ? job.typeEn : job.typePt}
                        </span>
                      </div>

                      <h3 className="font-sans text-xl font-bold text-[#171717] group-hover:text-[#4F5CF5] transition-colors">
                        {currentLang === 'en' ? job.titleEn : job.titlePt}
                      </h3>

                      <p className="text-xs text-[#777777] leading-relaxed max-w-2xl">
                        {currentLang === 'en' ? job.descriptionEn : job.descriptionPt}
                      </p>

                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        {job.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#FBF4D8] text-[#171717]/80 border border-[#171717]/8"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="shrink-0 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={onNavigateContact}
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#4F5CF5] hover:bg-[#3D4AE0] text-[#FFFDF8] rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-200 shadow-sm hover:-translate-y-0.5 cursor-pointer"
                      >
                        <span>{currentLang === 'en' ? 'Apply Now' : 'Candidatar'}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-12 text-center bg-[#FFFDF8] rounded-2xl border border-[#171717]/10 space-y-2">
                  <p className="text-sm font-semibold text-[#171717]">
                    {currentLang === 'en' ? 'No open positions matched your filter' : 'Nenhuma vaga encontrada para este filtro'}
                  </p>
                  <p className="text-xs text-[#777777]">
                    {currentLang === 'en'
                      ? 'Try clearing your search query or selecting a different department.'
                      : 'Tente limpar a pesquisa ou selecionar outro departamento.'}
                  </p>
                </div>
              )}
            </div>

            {/* General Application Callout */}
            <div className="mt-12 p-8 rounded-2xl bg-gradient-to-r from-[#FBF4D8] to-[#FFFDF8] border border-[#171717]/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-1">
                <h4 className="font-sans text-xl font-bold text-[#171717]">
                  {currentLang === 'en' ? "Don't see your specific role?" : 'Não encontrou o seu perfil?'}
                </h4>
                <p className="text-xs sm:text-sm text-[#777777] max-w-xl">
                  {currentLang === 'en'
                    ? 'We are always keen to hear from passionate food technologists, supply chain experts, and brand ambassadors in Europe.'
                    : 'Estamos sempre atentos a engenheiros alimentares, especialistas em logística e embaixadores de marca.'}
                </p>
              </div>

              <button
                type="button"
                onClick={onNavigateContact}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#171717] hover:bg-[#2D3036] text-[#FFFDF8] rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer shrink-0"
              >
                <Send className="w-4 h-4" />
                <span>{currentLang === 'en' ? 'Send Open Application' : 'Candidatura Espontânea'}</span>
              </button>
            </div>
          </section>
        </>
      )}
    </div>
  );
};

export default CareersPage;
