import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { CheckCircle2, ExternalLink, MapPin, MessageCircle, RotateCcw, Send } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { contactSchema, type ContactFormValues } from '../../schemas/contactSchema';
import type { ContactDetails, CoverageAndContactConfig } from '../../types/content';
import { buildDirectWhatsAppUrl, buildOnboardingWhatsAppUrl } from '../../utils/whatsapp';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { FormField } from '../ui/FormField';
import { SectionHeader } from '../ui/SectionHeader';

interface CoverageAndContactProps {
  readonly coverageAndContact: CoverageAndContactConfig;
  readonly contact: ContactDetails;
}

const BASE_INPUT_CLASSES =
  'w-full rounded-lg border bg-surface-base px-3.5 py-2.5 text-sm text-brand-graphite placeholder:text-brand-steel/70 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-cyan-dark/25';

function getInputClassName(hasError: boolean): string {
  return `${BASE_INPUT_CLASSES} ${
    hasError
      ? 'border-mondelez-crimson focus:border-mondelez-crimson'
      : 'border-brand-border focus:border-brand-cyan-dark'
  }`;
}

export function CoverageAndContact({
  coverageAndContact,
  contact,
}: CoverageAndContactProps) {
  const [submittedData, setSubmittedData] = useState<ContactFormValues | null>(null);
  const { form, existingClient } = coverageAndContact;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    mode: 'onTouched',
    defaultValues: {
      businessName: '',
      contactName: '',
      locality: '',
      whatsapp: '',
      commerceType: '',
    },
  });

  const onSubmit = (data: ContactFormValues) => {
    setSubmittedData(data);
  };

  const handleReset = () => {
    setSubmittedData(null);
    reset();
  };

  const existingClientWhatsappUrl = buildDirectWhatsAppUrl(
    contact.whatsappNumberE164,
    existingClient.prefilledMessage
  );

  const submittedWhatsappUrl = submittedData
    ? buildOnboardingWhatsAppUrl(contact.whatsappNumberE164, submittedData)
    : '#';

  const summaryItems = submittedData
    ? [
        { label: form.confirmation.summaryLabels.businessName, value: submittedData.businessName },
        { label: form.confirmation.summaryLabels.contactName, value: submittedData.contactName },
        { label: form.confirmation.summaryLabels.locality, value: submittedData.locality },
        { label: form.confirmation.summaryLabels.whatsapp, value: submittedData.whatsapp },
        { label: form.confirmation.summaryLabels.commerceType, value: submittedData.commerceType },
      ]
    : [];

  return (
    <section
      id={coverageAndContact.coverageId}
      aria-labelledby="cobertura-heading"
      className="bg-surface-muted py-16 sm:py-20 lg:py-24"
    >
      <Container>
        <SectionHeader
          eyebrow={coverageAndContact.header.eyebrow}
          title={coverageAndContact.header.title}
          subtitle={coverageAndContact.header.subtitle}
          titleId="cobertura-heading"
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-brand-border bg-surface-base p-6 shadow-card sm:p-7">
              <h3 className="font-display text-lg font-bold text-brand-graphite">
                {coverageAndContact.zonesTitle}
              </h3>

              <ul className="mt-5 space-y-3.5">
                {coverageAndContact.zones.map((zone) => (
                  <li
                    key={zone.name}
                    className={`rounded-xl border p-4 ${
                      zone.isPrimary
                        ? 'border-brand-cyan/40 bg-brand-ice/60'
                        : 'border-brand-border bg-surface-muted/60'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="flex items-center gap-2 font-display text-sm font-bold text-brand-graphite sm:text-base">
                        <MapPin
                          className="h-4 w-4 shrink-0 text-brand-cyan-dark"
                          aria-hidden="true"
                        />
                        <span>{zone.name}</span>
                      </p>
                      {zone.isPrimary && (
                        <span className="rounded-full bg-brand-cyan-dark px-2.5 py-0.5 text-xs font-semibold text-white">
                          {coverageAndContact.primaryZoneBadge}
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 pl-6 text-xs leading-relaxed text-brand-steel sm:text-sm">
                      {zone.detail}
                    </p>
                  </li>
                ))}
              </ul>

              <p className="mt-5 text-xs leading-relaxed text-brand-steel sm:text-sm">
                {coverageAndContact.coverageFootnote}
              </p>
            </div>

            <div className="rounded-2xl border border-mondelez-purple/20 bg-surface-base p-6 shadow-card sm:p-7">
              <div className="flex items-start gap-3">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mondelez-purple/10 text-mondelez-purple">
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-brand-graphite">
                    {existingClient.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-brand-steel">
                    {existingClient.description}
                  </p>
                </div>
              </div>

              <a
                href={existingClientWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-brand-cyan-dark/40 bg-brand-ice/70 px-4 py-2.5 text-sm font-semibold text-brand-cyan-dark transition-colors hover:bg-brand-ice"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{existingClient.buttonLabel}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div
            id={coverageAndContact.contactId}
            className="scroll-mt-24 rounded-2xl border border-brand-border bg-surface-base p-6 shadow-elevated sm:p-8 lg:col-span-7"
          >
            {submittedData ? (
              <div role="status" aria-live="polite" className="space-y-6">
                <div className="flex items-start gap-3.5">
                  <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-ice text-brand-cyan-dark">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-brand-graphite sm:text-2xl">
                      {form.confirmation.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-brand-steel sm:text-base">
                      {form.confirmation.description}
                    </p>
                  </div>
                </div>

                <dl className="divide-y divide-brand-border rounded-xl border border-brand-border bg-surface-muted/70 px-4 sm:px-5">
                  {summaryItems.map((item) => (
                    <div
                      key={item.label}
                      className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <dt className="text-xs font-semibold uppercase tracking-wider text-brand-steel">
                        {item.label}
                      </dt>
                      <dd className="text-sm font-semibold text-brand-graphite">{item.value}</dd>
                    </div>
                  ))}
                </dl>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <a
                    href={submittedWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-brand-cyan-dark px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#085575] sm:text-base"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{form.confirmation.whatsappButtonLabel}</span>
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>

                  <Button type="button" variant="secondary" size="md" onClick={handleReset}>
                    <RotateCcw className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{form.confirmation.resetButtonLabel}</span>
                  </Button>
                </div>
              </div>
            ) : (
              <div>
                <h3 className="font-display text-xl font-bold text-brand-graphite sm:text-2xl">
                  {form.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-steel">{form.subtitle}</p>

                <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <FormField
                      id="businessName"
                      label={form.fields.businessName.label}
                      errorMessage={errors.businessName?.message}
                    >
                      <input
                        id="businessName"
                        type="text"
                        autoComplete="organization"
                        placeholder={form.fields.businessName.placeholder}
                        aria-invalid={Boolean(errors.businessName)}
                        aria-describedby={errors.businessName ? 'businessName-error' : undefined}
                        className={getInputClassName(Boolean(errors.businessName))}
                        {...register('businessName')}
                      />
                    </FormField>

                    <FormField
                      id="contactName"
                      label={form.fields.contactName.label}
                      errorMessage={errors.contactName?.message}
                    >
                      <input
                        id="contactName"
                        type="text"
                        autoComplete="name"
                        placeholder={form.fields.contactName.placeholder}
                        aria-invalid={Boolean(errors.contactName)}
                        aria-describedby={errors.contactName ? 'contactName-error' : undefined}
                        className={getInputClassName(Boolean(errors.contactName))}
                        {...register('contactName')}
                      />
                    </FormField>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <FormField
                      id="commerceType"
                      label={form.fields.commerceType.label}
                      errorMessage={errors.commerceType?.message}
                    >
                      <select
                        id="commerceType"
                        aria-invalid={Boolean(errors.commerceType)}
                        aria-describedby={errors.commerceType ? 'commerceType-error' : undefined}
                        className={getInputClassName(Boolean(errors.commerceType))}
                        {...register('commerceType')}
                      >
                        <option value="">{form.fields.commerceType.placeholder}</option>
                        {form.commerceTypeOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </FormField>

                    <FormField
                      id="locality"
                      label={form.fields.locality.label}
                      errorMessage={errors.locality?.message}
                    >
                      <select
                        id="locality"
                        aria-invalid={Boolean(errors.locality)}
                        aria-describedby={errors.locality ? 'locality-error' : undefined}
                        className={getInputClassName(Boolean(errors.locality))}
                        {...register('locality')}
                      >
                        <option value="">{form.fields.locality.placeholder}</option>
                        {form.localityOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </FormField>
                  </div>

                  <FormField
                    id="whatsapp"
                    label={form.fields.whatsapp.label}
                    helperText={form.fields.whatsapp.helperText}
                    errorMessage={errors.whatsapp?.message}
                  >
                    <input
                      id="whatsapp"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder={form.fields.whatsapp.placeholder}
                      aria-invalid={Boolean(errors.whatsapp)}
                      aria-describedby={
                        errors.whatsapp ? 'whatsapp-error' : 'whatsapp-helper'
                      }
                      className={getInputClassName(Boolean(errors.whatsapp))}
                      {...register('whatsapp')}
                    />
                  </FormField>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full"
                  >
                    <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{form.submitLabel}</span>
                  </Button>
                </form>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
