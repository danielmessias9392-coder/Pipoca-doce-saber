import { FormEvent, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  ClipboardList,
  Copy,
  X,
} from 'lucide-react';
import { buildWhatsAppUrl } from '../config/contact';
import { WhatsAppIcon } from './WhatsAppIcon';

type BookingMode = 'agendar' | 'orcamento';

interface EventFormData {
  fullName: string;
  whatsapp: string;
  eventType: string;
  eventDate: string;
  cityAndLocation: string;
  guestCount: string;
  notes: string;
}

const EVENT_TYPE_OPTIONS = [
  'Aniversário',
  'Casamento',
  'Evento escolar',
  'Corporativo',
  'Outros',
];

function formatPhoneMask(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

function formatDateBr(isoDate: string): string {
  if (!isoDate || !isoDate.includes('-')) return isoDate;
  const [year, month, day] = isoDate.split('-');
  return `${day}/${month}/${year}`;
}

export function EventBookingSection() {
  const todayIso = useMemo(() => new Date().toISOString().split('T')[0], []);
  const formWrapperRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  const [activeMode, setActiveMode] = useState<BookingMode | null>(null);
  const [formData, setFormData] = useState<EventFormData>({
    fullName: '',
    whatsapp: '',
    eventType: EVENT_TYPE_OPTIONS[0],
    eventDate: '',
    cityAndLocation: '',
    guestCount: '',
    notes: '',
  });
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedPayload, setSubmittedPayload] = useState<{
    message: string;
    whatsappUrl: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  function handleOpenForm(mode: BookingMode) {
    setActiveMode(mode);
    setErrorMessage(null);
    setSubmittedPayload(null);

    requestAnimationFrame(() => {
      formWrapperRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
      });
      nameInputRef.current?.focus();
    });
  }

  function updateField<K extends keyof EventFormData>(
    field: K,
    value: EventFormData[K],
  ) {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errorMessage) setErrorMessage(null);
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const nameTrim = formData.fullName.trim();
    const phoneDigits = formData.whatsapp.replace(/\D/g, '');
    const locationTrim = formData.cityAndLocation.trim();
    const guestsTrim = formData.guestCount.trim();

    if (nameTrim.length < 2) {
      setErrorMessage('Por favor, informe seu nome completo.');
      return;
    }

    if (phoneDigits.length < 10) {
      setErrorMessage('Por favor, informe um WhatsApp válido com DDD.');
      return;
    }

    if (!formData.eventDate) {
      setErrorMessage('Por favor, selecione a data desejada para o evento.');
      return;
    }

    if (locationTrim.length < 3) {
      setErrorMessage('Por favor, informe a cidade e o local do evento.');
      return;
    }

    if (!guestsTrim || Number(guestsTrim) <= 0) {
      setErrorMessage(
        'Por favor, informe a quantidade estimada de convidados.',
      );
      return;
    }

    const intentLabel =
      activeMode === 'agendar'
        ? 'Agendamento de data'
        : 'Solicitação de orçamento';

    const formattedMessage = [
      `Olá, Pipocas&churros Doce Sabor! Gostaria de realizar um(a) *${intentLabel}*:`,
      '',
      `• Nome completo: ${nameTrim}`,
      `• WhatsApp para contato: ${formData.whatsapp}`,
      `• Tipo de evento: ${formData.eventType}`,
      `• Data desejada: ${formatDateBr(formData.eventDate)}`,
      `• Cidade e local do evento: ${locationTrim}`,
      `• Quantidade estimada de convidados: ${guestsTrim} pessoas`,
      formData.notes.trim()
        ? `• Observações adicionais: ${formData.notes.trim()}`
        : '• Observações adicionais: Nenhuma observação adicional',
      '',
      'Aguardo o retorno da equipe para confirmar disponibilidade e detalhes!',
    ].join('\n');

    const whatsappUrl = buildWhatsAppUrl(formattedMessage);
    setSubmittedPayload({ message: formattedMessage, whatsappUrl });
    setCopied(false);

    // Trigger WhatsApp via programmatic anchor click (safe inside iframes)
    const link = document.createElement('a');
    link.href = whatsappUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  async function handleCopyMessage() {
    if (!submittedPayload) return;
    try {
      await navigator.clipboard.writeText(submittedPayload.message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      id="agendar-evento"
      className="py-16 sm:py-24 bg-cocoa-50 border-b border-cocoa-200"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-cocoa-900 text-cocoa-50 border border-gold-500/35 px-6 py-12 sm:px-12 sm:py-16 shadow-sm">
          {/* Header & Two Main CTA Buttons */}
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <p className="text-sm font-semibold text-gold-400">
              Pipocas&amp;churros Doce Sabor · Atendimento para Eventos
            </p>

            <h2 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-white [text-wrap:balance]">
              VAMOS FAZER PARTE DO SEU EVENTO?
            </h2>

            <p className="text-base sm:text-lg text-cocoa-100 leading-relaxed max-w-2xl mx-auto">
              Leve o sabor e a alegria da Doce Sabor para sua festa! Consulte
              nossas datas disponíveis e solicite seu orçamento.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => handleOpenForm('agendar')}
                aria-expanded={activeMode === 'agendar'}
                className={`inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm sm:text-base font-semibold tracking-wide rounded-xl transition-all whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-cocoa-900 ${
                  activeMode === 'agendar'
                    ? 'bg-crimson-700 text-white ring-2 ring-gold-400'
                    : 'bg-crimson-600 hover:bg-crimson-700 text-white'
                }`}
              >
                <CalendarDays className="w-5 h-5 shrink-0" />
                <span>AGENDAR UMA DATA</span>
              </button>

              <button
                type="button"
                onClick={() => handleOpenForm('orcamento')}
                aria-expanded={activeMode === 'orcamento'}
                className={`inline-flex items-center justify-center gap-2.5 px-7 py-4 text-sm sm:text-base font-semibold tracking-wide rounded-xl transition-all whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-300 focus-visible:ring-offset-2 focus-visible:ring-offset-cocoa-900 ${
                  activeMode === 'orcamento'
                    ? 'bg-gold-300 text-cocoa-950 ring-2 ring-white'
                    : 'bg-gold-400 hover:bg-gold-300 text-cocoa-950'
                }`}
              >
                <ClipboardList className="w-5 h-5 shrink-0" />
                <span>SOLICITAR ORÇAMENTO</span>
              </button>
            </div>
          </div>

          {/* Expandable Event Form Area */}
          {activeMode !== null && (
            <div
              ref={formWrapperRef}
              className="mt-10 sm:mt-12 pt-8 border-t border-gold-400/25"
            >
              <div className="max-w-3xl mx-auto bg-white text-cocoa-900 rounded-2xl border border-gold-400/40 p-6 sm:p-8 lg:p-10">
                <div className="flex items-start justify-between gap-4 pb-6 mb-6 border-b border-cocoa-100">
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-gold-600">
                      Atendimento direto via WhatsApp
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-cocoa-900">
                      {activeMode === 'agendar'
                        ? 'Agendar uma data para o seu evento'
                        : 'Solicitar orçamento para o seu evento'}
                    </h3>
                    <p className="text-sm text-cocoa-700">
                      Preencha os detalhes abaixo para enviar sua solicitação
                      organizada diretamente ao nosso WhatsApp.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveMode(null)}
                    aria-label="Fechar formulário"
                    className="w-10 h-10 rounded-lg border border-cocoa-200 text-cocoa-700 hover:bg-cocoa-100 flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-sm font-semibold text-cocoa-900 mb-1.5"
                      >
                        Nome completo *
                      </label>
                      <input
                        ref={nameInputRef}
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        placeholder="Ex.: Mariana Oliveira"
                        value={formData.fullName}
                        onChange={(e) =>
                          updateField('fullName', e.target.value)
                        }
                        className="w-full px-3.5 py-2.5 text-sm text-cocoa-900 bg-cocoa-50 border border-cocoa-200 rounded-lg placeholder:text-cocoa-600/60 focus:outline-none focus:border-gold-600 focus:ring-2 focus:ring-gold-500/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="whatsapp"
                        className="block text-sm font-semibold text-cocoa-900 mb-1.5"
                      >
                        WhatsApp para contato *
                      </label>
                      <input
                        id="whatsapp"
                        name="whatsapp"
                        type="tel"
                        required
                        placeholder="(11) 99999-9999"
                        value={formData.whatsapp}
                        onChange={(e) =>
                          updateField(
                            'whatsapp',
                            formatPhoneMask(e.target.value),
                          )
                        }
                        className="w-full px-3.5 py-2.5 text-sm text-cocoa-900 bg-cocoa-50 border border-cocoa-200 rounded-lg placeholder:text-cocoa-600/60 tabular-nums focus:outline-none focus:border-gold-600 focus:ring-2 focus:ring-gold-500/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="eventType"
                        className="block text-sm font-semibold text-cocoa-900 mb-1.5"
                      >
                        Tipo de evento *
                      </label>
                      <select
                        id="eventType"
                        name="eventType"
                        value={formData.eventType}
                        onChange={(e) =>
                          updateField('eventType', e.target.value)
                        }
                        className="w-full px-3.5 py-2.5 text-sm text-cocoa-900 bg-cocoa-50 border border-cocoa-200 rounded-lg focus:outline-none focus:border-gold-600 focus:ring-2 focus:ring-gold-500/20"
                      >
                        {EVENT_TYPE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="eventDate"
                        className="block text-sm font-semibold text-cocoa-900 mb-1.5"
                      >
                        Data desejada *
                      </label>
                      <input
                        id="eventDate"
                        name="eventDate"
                        type="date"
                        required
                        min={todayIso}
                        value={formData.eventDate}
                        onChange={(e) =>
                          updateField('eventDate', e.target.value)
                        }
                        className="w-full px-3.5 py-2.5 text-sm text-cocoa-900 bg-cocoa-50 border border-cocoa-200 rounded-lg tabular-nums focus:outline-none focus:border-gold-600 focus:ring-2 focus:ring-gold-500/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="cityAndLocation"
                        className="block text-sm font-semibold text-cocoa-900 mb-1.5"
                      >
                        Cidade e local do evento *
                      </label>
                      <input
                        id="cityAndLocation"
                        name="cityAndLocation"
                        type="text"
                        required
                        placeholder="Ex.: São Paulo · Salão Jardim Europa"
                        value={formData.cityAndLocation}
                        onChange={(e) =>
                          updateField('cityAndLocation', e.target.value)
                        }
                        className="w-full px-3.5 py-2.5 text-sm text-cocoa-900 bg-cocoa-50 border border-cocoa-200 rounded-lg placeholder:text-cocoa-600/60 focus:outline-none focus:border-gold-600 focus:ring-2 focus:ring-gold-500/20"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="guestCount"
                        className="block text-sm font-semibold text-cocoa-900 mb-1.5"
                      >
                        Quantidade estimada de convidados *
                      </label>
                      <input
                        id="guestCount"
                        name="guestCount"
                        type="number"
                        min={10}
                        max={10000}
                        required
                        placeholder="Ex.: 120"
                        value={formData.guestCount}
                        onChange={(e) =>
                          updateField('guestCount', e.target.value)
                        }
                        className="w-full px-3.5 py-2.5 text-sm text-cocoa-900 bg-cocoa-50 border border-cocoa-200 rounded-lg placeholder:text-cocoa-600/60 tabular-nums focus:outline-none focus:border-gold-600 focus:ring-2 focus:ring-gold-500/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="notes"
                      className="block text-sm font-semibold text-cocoa-900 mb-1.5"
                    >
                      Observações adicionais
                    </label>
                    <textarea
                      id="notes"
                      name="notes"
                      rows={3}
                      placeholder="Informe horário previsto, preferência de atendimento ou detalhes importantes do evento..."
                      value={formData.notes}
                      onChange={(e) => updateField('notes', e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm text-cocoa-900 bg-cocoa-50 border border-cocoa-200 rounded-lg placeholder:text-cocoa-600/60 focus:outline-none focus:border-gold-600 focus:ring-2 focus:ring-gold-500/20"
                    />
                  </div>

                  {errorMessage && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 p-3.5 rounded-lg bg-crimson-600/10 border border-crimson-600/30 text-sm text-crimson-700"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 text-base font-semibold text-white bg-crimson-600 hover:bg-crimson-700 rounded-xl transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-crimson-600 focus-visible:ring-offset-2"
                  >
                    <WhatsAppIcon className="w-5 h-5 shrink-0" />
                    <span>
                      {activeMode === 'agendar'
                        ? 'Enviar agendamento pelo WhatsApp'
                        : 'Enviar solicitação de orçamento'}
                    </span>
                  </button>
                </form>

                {submittedPayload && (
                  <div
                    role="status"
                    className="mt-6 p-5 rounded-xl bg-cocoa-50 border border-gold-500/40 space-y-3"
                  >
                    <div className="flex items-start gap-2.5 text-cocoa-900">
                      <CheckCircle2 className="w-5 h-5 text-gold-600 shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <p className="text-sm font-semibold">
                          Solicitação organizada para o WhatsApp
                        </p>
                        <p className="text-xs text-cocoa-700 leading-relaxed">
                          Se o WhatsApp não abriu automaticamente, toque no
                          botão abaixo para iniciar a conversa com todas as
                          informações preenchidas.
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      <a
                        href={submittedPayload.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-crimson-600 hover:bg-crimson-700 rounded-lg transition-colors"
                      >
                        <WhatsAppIcon className="w-4 h-4" />
                        <span>Abrir conversa no WhatsApp</span>
                      </a>

                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-cocoa-800 bg-white border border-cocoa-200 hover:bg-cocoa-100 rounded-lg transition-colors cursor-pointer"
                      >
                        <Copy className="w-4 h-4" />
                        <span>
                          {copied ? 'Mensagem copiada' : 'Copiar mensagem'}
                        </span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
