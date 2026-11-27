import React, { useState, useEffect } from 'react';
import {
  Search,
  CheckCircle2,
  AlertCircle,
  FileText,
  Building2,
  Mail,
  Phone,
  Calendar,
  ExternalLink,
  Download,
  Loader2,
  FileCheck,
  ShieldCheck,
  Eye,
  Info,
  Clock,
  RefreshCw,
  Sparkles
} from 'lucide-react';

export interface OfferCompany {
  _id?: string;
  name?: string;
  email?: string;
  phone?: string;
}

export interface OfferFile {
  url: string;
  originalName?: string;
  size?: number;
  format?: string;
}

export interface OfferData {
  _id: string;
  reference: string;
  status: string;
  company: OfferCompany;
  file: OfferFile;
  notes?: string;
  createdAt?: string;
}

export interface OfferApiResponse {
  success: boolean;
  message?: string;
  data?: OfferData;
  errors?: any[];
}

interface OfferLetterVerificationProps {
  defaultCompanyId?: string;
  initialReference?: string;
}

export const OfferLetterVerification: React.FC<OfferLetterVerificationProps> = ({
  defaultCompanyId = '6b090f7c4e3e8cad2c1f638d',
  initialReference = ''
}) => {
  const [reference, setReference] = useState(initialReference);
  const [companyId, setCompanyId] = useState(defaultCompanyId);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [loading, setLoading] = useState(false);
  const [offer, setOffer] = useState<OfferData | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [copiedRef, setCopiedRef] = useState(false);

  // Auto-fill from query params if available
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const urlRef = params.get('reference') || params.get('ref');
      const urlCompanyId = params.get('companyId');
      if (urlRef) {
        const cleanRef = urlRef.trim().toUpperCase();
        setReference(cleanRef);
      }
      if (urlCompanyId) {
        setCompanyId(urlCompanyId.trim());
      }
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Automatically uppercase and clean whitespace
    setReference(e.target.value.toUpperCase());
    if (errorMsg) setErrorMsg(null);
  };

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleanRef = reference.trim().toUpperCase();
    if (!cleanRef) {
      setErrorMsg('Please enter an Offer Letter Reference Number to verify.');
      return;
    }

    setLoading(true);
    setErrorMsg(null);
    setHasSearched(true);
    setOffer(null);

    try {
      const targetCompanyId = companyId.trim() || defaultCompanyId;
      const endpoint = `https://offer-letter-app-one.vercel.app/api/v1/public/offers?companyId=${encodeURIComponent(
        targetCompanyId
      )}&reference=${encodeURIComponent(cleanRef)}`;

      const response = await fetch(endpoint, {
        method: 'GET',
        headers: {
          Accept: 'application/json'
        }
      });

      const result: OfferApiResponse = await response.json();

      if (response.ok && result.success && result.data) {
        setOffer(result.data);
      } else {
        setErrorMsg(
          result.message ||
            'Offer letter not found. Please verify your reference number and company ID.'
        );
      }
    } catch (err: any) {
      setErrorMsg(
        'Unable to complete verification due to a network or server issue. Please try again shortly.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCopyReference = (refText: string) => {
    if (navigator?.clipboard?.writeText) {
      navigator.clipboard.writeText(refText);
      setCopiedRef(true);
      setTimeout(() => setCopiedRef(false), 2000);
    }
  };

  // Determine file type
  const isPdf = (file?: OfferFile): boolean => {
    if (!file) return false;
    if (file.format && file.format.toLowerCase() === 'pdf') return true;
    if (file.url && file.url.toLowerCase().split('?')[0].endsWith('.pdf')) return true;
    if (file.originalName && file.originalName.toLowerCase().endsWith('.pdf')) return true;
    return false;
  };

  const isImage = (file?: OfferFile): boolean => {
    if (!file) return false;
    const format = file.format?.toLowerCase() || '';
    if (['jpg', 'jpeg', 'png', 'webp', 'svg', 'gif'].includes(format)) return true;
    const urlClean = (file.url || '').toLowerCase().split('?')[0];
    return /\.(jpg|jpeg|png|webp|svg|gif)$/i.test(urlClean);
  };

  const formatFileSize = (bytes?: number): string => {
    if (!bytes || isNaN(bytes)) return '';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const formatDate = (dateStr?: string): string => {
    if (!dateStr) return 'N/A';
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
      });
    } catch {
      return dateStr;
    }
  };

  const getStatusBadge = (status?: string) => {
    const s = (status || 'Approved').toLowerCase();
    if (s === 'approved' || s === 'verified' || s === 'active') {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          {status || 'Approved'}
        </span>
      );
    }
    if (s === 'sent' || s === 'pending') {
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-500/15 text-amber-300 border border-amber-500/30">
          <Clock className="w-3.5 h-3.5" />
          {status || 'Sent'}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-500/20 text-slate-300 border border-slate-500/30">
        <Info className="w-3.5 h-3.5" />
        {status || 'Draft'}
      </span>
    );
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Executive Header */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/25 text-indigo-400 text-xs font-medium uppercase tracking-wider mb-4 shadow-sm">
          <ShieldCheck className="w-4 h-4 text-indigo-400" />
          Official Document Verification Portal
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-3">
          Offer Letter & Document Verification
        </h1>
        <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
          Verify authenticity and securely preview official employment offer letters, company credentials, and issued verification records.
        </p>
      </div>

      {/* Search Console */}
      <div className="bg-slate-900/80 backdrop-blur-xl border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-2xl mb-8 transition-all duration-300 hover:border-slate-700/80">
        <form onSubmit={handleSearch} className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400">
                <Search className="w-5 h-5 text-indigo-400" />
              </div>
              <input
                type="text"
                value={reference}
                onChange={handleInputChange}
                placeholder="Enter Reference (e.g. OFF-2026-CZY9LD)"
                disabled={loading}
                autoFocus
                className="w-full pl-12 pr-4 py-3.5 bg-slate-950/70 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 transition-all font-mono text-sm sm:text-base tracking-wide"
              />
              {reference && !loading && (
                <button
                  type="button"
                  onClick={() => {
                    setReference('');
                    setErrorMsg(null);
                  }}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-xs text-slate-500 hover:text-slate-300"
                >
                  Clear
                </button>
              )}
            </div>

            <button
              type="submit"
              disabled={loading || !reference.trim()}
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-600/50 disabled:cursor-not-allowed text-white font-medium text-sm sm:text-base rounded-xl transition-all shadow-lg shadow-indigo-600/25 hover:shadow-indigo-600/40 active:scale-[0.99]"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Verifying...</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="w-5 h-5" />
                  <span>Verify / Search</span>
                </>
              )}
            </button>
          </div>

          {/* Quick reference examples & company toggle */}
          <div className="flex flex-wrap items-center justify-between text-xs text-slate-400 pt-1 gap-2">
            <div className="flex items-center gap-2">
              <span className="text-slate-500">Sample:</span>
              <button
                type="button"
                onClick={() => {
                  setReference('OFF-2026-CZY9LD');
                  if (errorMsg) setErrorMsg(null);
                }}
                className="font-mono text-indigo-400 hover:text-indigo-300 underline underline-offset-2 transition-colors"
              >
                OFF-2026-CZY9LD
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="text-slate-500 hover:text-slate-300 flex items-center gap-1 transition-colors"
            >
              <span>{showAdvanced ? 'Hide Company ID' : 'Company ID Settings'}</span>
            </button>
          </div>

          {/* Optional Advanced Company ID settings */}
          {showAdvanced && (
            <div className="pt-3 border-t border-slate-800/80 mt-2">
              <label className="block text-xs font-medium text-slate-400 mb-1.5">
                Target Company ID
              </label>
              <input
                type="text"
                value={companyId}
                onChange={(e) => setCompanyId(e.target.value)}
                placeholder="6b090f7c4e3e8cad2c1f638d"
                className="w-full px-3.5 py-2 bg-slate-950/80 border border-slate-800 rounded-lg text-slate-300 text-xs font-mono focus:outline-none focus:border-indigo-500"
              />
              <p className="text-[11px] text-slate-500 mt-1">
                Defaults to verified company instance (<span className="font-mono text-slate-400">{defaultCompanyId}</span>).
              </p>
            </div>
          )}
        </form>
      </div>

      {/* Loading Skeleton */}
      {loading && (
        <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-8 text-center space-y-4">
          <div className="inline-flex p-4 rounded-full bg-indigo-500/10 text-indigo-400">
            <Loader2 className="w-8 h-8 animate-spin" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">Validating Offer Letter Record</h3>
            <p className="text-sm text-slate-400 mt-1">
              Communicating with official verification servers...
            </p>
          </div>
        </div>
      )}

      {/* Error Alert Banner */}
      {!loading && errorMsg && (
        <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-5 mb-8 flex items-start gap-3.5 text-red-200">
          <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
          <div className="flex-1">
            <h4 className="text-sm font-semibold text-red-300">Verification Notice</h4>
            <p className="text-sm text-red-300/90 mt-0.5">{errorMsg}</p>
            <div className="mt-3 text-xs text-red-400/80 flex items-center gap-2">
              <span>Tip: Make sure the reference code is exact and contains no invalid characters.</span>
            </div>
          </div>
        </div>
      )}

      {/* Success Result View */}
      {!loading && offer && (
        <div className="space-y-6 animate-in fade-in-50 duration-500">
          {/* Executive Verification Summary Card */}
          <div className="bg-gradient-to-b from-slate-900/90 to-slate-950/90 backdrop-blur-xl border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
            {/* Subtle verification badge watermark */}
            <div className="absolute top-0 right-0 -mr-8 -mt-8 w-44 h-44 rounded-full bg-emerald-500/5 blur-3xl pointer-events-none" />

            {/* Top Bar: Reference & Status */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800/80">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <div className="p-1 rounded-full bg-emerald-500/20 text-emerald-400">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                    Official Document Verified
                  </span>
                </div>
                <div className="flex items-center gap-3 pt-1">
                  <h2 className="text-2xl sm:text-3xl font-bold font-mono text-white tracking-wide">
                    {offer.reference}
                  </h2>
                  <button
                    type="button"
                    onClick={() => handleCopyReference(offer.reference)}
                    className="text-xs text-slate-400 hover:text-white bg-slate-800/60 px-2.5 py-1 rounded-md border border-slate-700/60 transition-colors"
                    title="Copy reference number"
                  >
                    {copiedRef ? 'Copied!' : 'Copy'}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-3">
                {getStatusBadge(offer.status)}
              </div>
            </div>

            {/* Meta Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-6">
              {/* Company Info */}
              <div className="bg-slate-950/50 border border-slate-800/60 rounded-xl p-4.5 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-400 uppercase tracking-wider">
                  <Building2 className="w-4 h-4 text-indigo-400" />
                  <span>Issuing Organization</span>
                </div>
                <div>
                  <p className="text-base font-semibold text-white">
                    {offer.company?.name || 'Authorized Entity'}
                  </p>
                  {offer.company?.email && (
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-1">
                      <Mail className="w-3.5 h-3.5 text-slate-500" />
                      <a
                        href={`mailto:${offer.company.email}`}
                        className="hover:text-indigo-400 transition-colors"
                      >
                        {offer.company.email}
                      </a>
                    </div>
                  )}
                  {offer.company?.phone && (
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-0.5">
                      <Phone className="w-3.5 h-3.5 text-slate-500" />
                      <span>{offer.company.phone}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Document Details */}
              <div className="bg-slate-950/50 border border-slate-800/60 rounded-xl p-4.5 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-400 uppercase tracking-wider">
                  <FileText className="w-4 h-4 text-indigo-400" />
                  <span>Document Details</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-white truncate" title={offer.file?.originalName}>
                    {offer.file?.originalName || 'Offer_Letter_Document'}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400 mt-1">
                    <span className="uppercase font-mono font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                      {offer.file?.format || (isPdf(offer.file) ? 'PDF' : 'IMAGE')}
                    </span>
                    {offer.file?.size && (
                      <span>{formatFileSize(offer.file.size)}</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Timestamp & Verification Notes */}
              <div className="bg-slate-950/50 border border-slate-800/60 rounded-xl p-4.5 space-y-2.5 md:col-span-2 lg:col-span-1">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-400 uppercase tracking-wider">
                  <Calendar className="w-4 h-4 text-indigo-400" />
                  <span>Issued Date & Record</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">
                    {formatDate(offer.createdAt)}
                  </p>
                  <p className="text-xs text-emerald-400/90 mt-1 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>{offer.notes || 'Verified official document record'}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Document Viewer Section */}
          <div className="bg-slate-900/90 backdrop-blur-xl border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-2xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <Eye className="w-5 h-5 text-indigo-400" />
                <h3 className="text-lg font-semibold text-white">Document Preview</h3>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2.5">
                <a
                  href={offer.file?.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs sm:text-sm font-medium transition-all shadow-md shadow-indigo-600/20"
                >
                  <Download className="w-4 h-4" />
                  <span>Download File</span>
                </a>
                <a
                  href={offer.file?.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-lg text-xs sm:text-sm font-medium border border-slate-700 transition-all"
                  title="Open document in a new tab"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Open Direct</span>
                </a>
              </div>
            </div>

            {/* Document Content Box */}
            <div className="mt-6">
              {offer.file?.url ? (
                <>
                  {isPdf(offer.file) ? (
                    <div className="w-full flex flex-col items-center">
                      <div className="w-full rounded-xl overflow-hidden border border-slate-800 bg-slate-950 shadow-inner">
                        <iframe
                          src={offer.file.url}
                          title="Offer Letter PDF Document"
                          className="w-full h-[620px] rounded-xl border-0"
                        />
                      </div>
                      <p className="text-xs text-slate-500 mt-2.5 text-center">
                        If the embedded PDF does not load in your browser, click "Download File" or "Open Direct" above.
                      </p>
                    </div>
                  ) : isImage(offer.file) ? (
                    <div className="w-full flex flex-col items-center justify-center p-4 bg-slate-950/70 border border-slate-800 rounded-xl">
                      <img
                        src={offer.file.url}
                        alt="Offer Letter Document Preview"
                        className="max-h-[650px] w-auto max-w-full object-contain mx-auto rounded-lg shadow-xl border border-slate-800"
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    /* Fallback for other document types or generic URLs */
                    <div className="w-full rounded-xl border border-slate-800 bg-slate-950/50 p-10 text-center space-y-4">
                      <div className="inline-flex p-4 rounded-full bg-indigo-500/10 text-indigo-400">
                        <FileCheck className="w-10 h-10" />
                      </div>
                      <div>
                        <h4 className="text-base font-semibold text-white">
                          Official Document Available
                        </h4>
                        <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
                          The document is formatted as{' '}
                          <span className="font-mono text-slate-300 uppercase">
                            {offer.file.format || 'external document'}
                          </span>
                          . Access or download it directly using the button below.
                        </p>
                      </div>
                      <a
                        href={offer.file.url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-medium transition-all shadow-md shadow-indigo-600/25"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Open / Download Document</span>
                      </a>
                    </div>
                  )}
                </>
              ) : (
                <div className="p-8 text-center text-slate-400 bg-slate-950 rounded-xl border border-slate-800">
                  <p>No document attachment was attached to this offer record.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Initial Empty State Guide */}
      {!loading && !offer && !hasSearched && (
        <div className="bg-slate-900/40 border border-slate-800/80 rounded-2xl p-8 sm:p-10 text-center max-w-2xl mx-auto">
          <div className="w-12 h-12 rounded-xl bg-indigo-500/10 text-indigo-400 flex items-center justify-center mx-auto mb-4 border border-indigo-500/20">
            <FileCheck className="w-6 h-6" />
          </div>
          <h3 className="text-base font-semibold text-white mb-1.5">
            Instant Verification System
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-md mx-auto mb-6">
            Enter your official Reference Number found on the top header of your offer letter.
            All documents retrieved are authenticated directly against corporate records.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
            <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800/60">
              <span className="text-[11px] font-semibold text-indigo-400 uppercase tracking-wider block mb-1">
                Step 1
              </span>
              <p className="text-xs text-slate-300">
                Locate your Reference ID (e.g. OFF-2026-XXXX).
              </p>
            </div>
            <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800/60">
              <span className="text-[11px] font-semibold text-indigo-400 uppercase tracking-wider block mb-1">
                Step 2
              </span>
              <p className="text-xs text-slate-300">
                Enter code and initiate the verification request.
              </p>
            </div>
            <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-800/60">
              <span className="text-[11px] font-semibold text-indigo-400 uppercase tracking-wider block mb-1">
                Step 3
              </span>
              <p className="text-xs text-slate-300">
                Preview verified PDF/Image and download securely.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OfferLetterVerification;
