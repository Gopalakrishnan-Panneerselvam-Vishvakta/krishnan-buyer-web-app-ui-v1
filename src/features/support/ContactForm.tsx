'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { submitContactTicket } from '@/lib/bff/support/browser-client';
import type { ContactDestination } from '@/lib/bff/support/types';
import { formatOrderShortId } from '@/lib/bff/orders/types';
import { BffError } from '@/lib/bff/errors';
import { fetchSession } from '@/lib/bff/session/browser-client';
import {
  buildStructuredMessage,
  getContactIntentGroups,
  getContactIntents,
  getIntentDetailFields,
  intentFromLegacyCategory,
  resolveContactIntent,
  type ContactIntentConfig,
} from '@/features/support/contactCatalog';

const PREFERRED_CONTACT_OPTIONS = [
  { value: 'email', label: 'Email (default)' },
  { value: 'phone', label: 'Phone call' },
  { value: 'either', label: 'Email or phone — whichever is faster' },
] as const;

const URGENCY_OPTIONS = [
  { value: 'standard', label: 'Standard — within 1 business day' },
  { value: 'time_sensitive', label: 'Time-sensitive — delivery or event deadline' },
  { value: 'critical', label: 'Critical — safety, fraud, or major payment issue' },
] as const;

type ContactFormProps = {
  destination: ContactDestination;
};

export function ContactForm({ destination }: ContactFormProps) {
  const searchParams = useSearchParams();
  const intents = useMemo(() => getContactIntents(destination), [destination]);
  const intentGroups = useMemo(() => getContactIntentGroups(destination), [destination]);
  const isSeller = destination === 'seller';

  const initialIntent = useMemo(() => {
    const fromIntent = searchParams.get('intent');
    if (fromIntent && intents.some((item) => item.id === fromIntent)) return fromIntent;
    const legacy = intentFromLegacyCategory(destination, searchParams.get('category'));
    if (legacy) return legacy;
    return intents[0]!.id;
  }, [destination, intents, searchParams]);

  const initialOrderId = searchParams.get('orderId') ?? '';
  const initialSubject = searchParams.get('subject') ?? '';

  const [intentId, setIntentId] = useState(initialIntent);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredContact, setPreferredContact] = useState<(typeof PREFERRED_CONTACT_OPTIONS)[number]['value']>(
    'email',
  );
  const [urgency, setUrgency] = useState<(typeof URGENCY_OPTIONS)[number]['value']>('standard');
  const [pinCode, setPinCode] = useState('');
  const [orderId, setOrderId] = useState(initialOrderId);
  const [subject, setSubject] = useState(initialSubject);
  const [intentDetails, setIntentDetails] = useState<Record<string, string>>({});
  const [message, setMessage] = useState('');
  const [attachmentNotes, setAttachmentNotes] = useState('');
  const [consent, setConsent] = useState(false);
  const [sessionLabel, setSessionLabel] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [reference, setReference] = useState<string | null>(null);
  const [subjectTouched, setSubjectTouched] = useState(Boolean(initialSubject));

  const intent = resolveContactIntent(destination, intentId);
  const detailFields = useMemo(() => getIntentDetailFields(intent), [intent]);
  const showPinField =
    !isSeller && (intent.apiCategory === 'orders' || intent.apiCategory === 'returns');

  useEffect(() => {
    void fetchSession().then((session) => {
      if (!session.authenticated || !session.customer) return;
      setSessionLabel(session.customer.displayName);
      setName((current) => current || session.customer!.displayName);
      setEmail((current) => current || session.customer!.email);
    });
  }, []);

  useEffect(() => {
    if (!subjectTouched && !initialSubject) {
      setSubject(intent.subjectHint);
    }
  }, [intent.subjectHint, initialSubject, subjectTouched]);

  function onIntentChange(nextId: string) {
    setIntentId(nextId);
    const next = resolveContactIntent(destination, nextId);
    if (!subjectTouched) {
      setSubject(next.subjectHint);
    }
    setIntentDetails({});
  }

  function setDetailField(id: string, value: string) {
    setIntentDetails((prev) => ({ ...prev, [id]: value }));
  }

  function validateOrderId(rule: ContactIntentConfig['orderId'], value: string): string | null {
    const trimmed = value.trim();
    if (rule === 'required' && !trimmed) {
      return 'Order number is required for this request type.';
    }
    return null;
  }

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);

    if (!consent) {
      setError('Please confirm we may contact you about this request.');
      setSubmitting(false);
      return;
    }

    const orderError = validateOrderId(intent.orderId, orderId);
    if (orderError && (intent.orderId === 'required' || isSeller)) {
      setError(orderError);
      setSubmitting(false);
      return;
    }

    for (const field of detailFields) {
      if (field.required && !intentDetails[field.id]?.trim()) {
        setError(`${field.label} is required for this request type.`);
        setSubmitting(false);
        return;
      }
    }

    if (preferredContact === 'phone' && !phone.trim()) {
      setError('Add a phone number when phone is your preferred contact method.');
      setSubmitting(false);
      return;
    }

    try {
      const urgencyLabel =
        URGENCY_OPTIONS.find((item) => item.value === urgency)?.label ?? urgency;
      const preferredLabel =
        PREFERRED_CONTACT_OPTIONS.find((item) => item.value === preferredContact)?.label ??
        preferredContact;

      const bodyMessage = buildStructuredMessage(intent, message, {
        phone,
        preferredContact: preferredLabel,
        urgency: isSeller ? undefined : urgencyLabel,
        pinCode: showPinField ? pinCode : undefined,
        attachmentNotes,
        intentDetails,
      });

      const response = await submitContactTicket({
        name: name.trim(),
        email: email.trim(),
        category: intent.apiCategory,
        orderId: orderId.trim() || undefined,
        subject: subject.trim(),
        message: bodyMessage,
        destination,
      });
      setReference(response.ticket.referenceNumber);
    } catch (cause) {
      setError(cause instanceof BffError ? cause.message : 'Could not submit your message.');
    } finally {
      setSubmitting(false);
    }
  }

  if (reference) {
    return (
      <div className="contact-flow__success">
        <div className="contact-flow__success-icon" aria-hidden="true">
          ✓
        </div>
        <h2 className="contact-flow__success-title">
          {isSeller ? 'Message sent to the seller' : 'Case submitted'}
        </h2>
        <p className="contact-flow__success-copy">
          Reference <strong>{reference}</strong>.{' '}
          {isSeller
            ? 'The seller typically replies by email within 1–2 business days.'
            : 'Eythal customer service will email you within 1 business day. Keep this reference for follow-up.'}
        </p>
        <div className="contact-flow__success-actions">
          {isSeller ? (
            <Link href="/account?view=orders" className="contact-flow__btn contact-flow__btn--primary">
              Back to orders
            </Link>
          ) : (
            <>
              <Link href="/help" className="contact-flow__btn contact-flow__btn--primary">
                Help centre
              </Link>
              <Link href="/account?view=orders" className="contact-flow__btn contact-flow__btn--ghost">
                Your orders
              </Link>
            </>
          )}
        </div>
      </div>
    );
  }

  const orderShort = orderId.trim() ? formatOrderShortId(orderId.trim()) : null;
  const messageCount = message.length;

  function renderIntentSelect() {
    if (intentGroups) {
      return (
        <select
          value={intentId}
          onChange={(event) => onIntentChange(event.target.value)}
          className="contact-flow__input contact-flow__select"
        >
          {intentGroups.map((group) => (
            <optgroup key={group.id} label={group.label}>
              {group.intentIds.map((id) => {
                const item = intents.find((entry) => entry.id === id);
                if (!item) return null;
                return (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                );
              })}
            </optgroup>
          ))}
        </select>
      );
    }

    return (
      <select
        value={intentId}
        onChange={(event) => onIntentChange(event.target.value)}
        className="contact-flow__input contact-flow__select"
      >
        {intents.map((item) => (
          <option key={item.id} value={item.id}>
            {item.label}
          </option>
        ))}
      </select>
    );
  }

  return (
    <div className="contact-flow">
      <ol className="contact-flow__steps" aria-label="Form sections">
        <li className="contact-flow__step contact-flow__step--active">
          <span className="contact-flow__step-index">1</span>
          Request
        </li>
        <li className="contact-flow__step contact-flow__step--active">
          <span className="contact-flow__step-index">2</span>
          Contact
        </li>
        <li className="contact-flow__step contact-flow__step--active">
          <span className="contact-flow__step-index">3</span>
          Case details
        </li>
        <li className="contact-flow__step contact-flow__step--active">
          <span className="contact-flow__step-index">4</span>
          Message
        </li>
      </ol>

      <div className="contact-flow__grid">
        <form onSubmit={(event) => void onSubmit(event)} className="contact-flow__form">
          <div className={`contact-flow__banner contact-flow__banner--${destination}`}>
            <p className="contact-flow__banner-title">
              {isSeller ? 'Message goes to the seller' : 'Case routed to Eythal customer service'}
            </p>
            <p className="contact-flow__banner-copy">{intent.lede}</p>
          </div>

          {error ? (
            <p role="alert" className="contact-flow__alert">
              {error}
            </p>
          ) : null}

          <fieldset className="contact-flow__section contact-flow__section--card">
            <legend className="contact-flow__section-title">
              <span className="contact-flow__section-num">1</span>
              Request classification
            </legend>
            <label className="contact-flow__field">
              <span className="contact-flow__label">{isSeller ? 'Topic' : 'Request type'}</span>
              {renderIntentSelect()}
            </label>
            {!isSeller ? (
              <label className="contact-flow__field">
                <span className="contact-flow__label">Priority</span>
                <select
                  value={urgency}
                  onChange={(event) =>
                    setUrgency(event.target.value as (typeof URGENCY_OPTIONS)[number]['value'])
                  }
                  className="contact-flow__input contact-flow__select"
                >
                  {URGENCY_OPTIONS.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </label>
            ) : null}
          </fieldset>

          <fieldset className="contact-flow__section contact-flow__section--card">
            <legend className="contact-flow__section-title">
              <span className="contact-flow__section-num">2</span>
              Contact information
            </legend>
            {sessionLabel ? (
              <p className="contact-flow__session-note">
                Signed in as <strong>{sessionLabel}</strong> — we pre-filled your account details.
              </p>
            ) : null}
            <div className="contact-flow__row">
              <label className="contact-flow__field">
                <span className="contact-flow__label">Full name</span>
                <input
                  required
                  autoComplete="name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="contact-flow__input"
                />
              </label>
              <label className="contact-flow__field">
                <span className="contact-flow__label">Email for updates</span>
                <input
                  required
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="contact-flow__input"
                />
              </label>
            </div>
            <div className="contact-flow__row">
              <label className="contact-flow__field">
                <span className="contact-flow__label">
                  Mobile number
                  <span className="contact-flow__label-note"> (optional)</span>
                </span>
                <input
                  type="tel"
                  autoComplete="tel"
                  inputMode="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  className="contact-flow__input"
                  placeholder="+91 …"
                />
              </label>
              <label className="contact-flow__field">
                <span className="contact-flow__label">Preferred contact method</span>
                <select
                  value={preferredContact}
                  onChange={(event) =>
                    setPreferredContact(
                      event.target.value as (typeof PREFERRED_CONTACT_OPTIONS)[number]['value'],
                    )
                  }
                  className="contact-flow__input contact-flow__select"
                >
                  {PREFERRED_CONTACT_OPTIONS.map((item) => (
                    <option key={item.value} value={item.value}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </fieldset>

          <fieldset className="contact-flow__section contact-flow__section--card">
            <legend className="contact-flow__section-title">
              <span className="contact-flow__section-num">3</span>
              Case details
            </legend>
            <label className="contact-flow__field">
              <span className="contact-flow__label">
                Order number
                {intent.orderId === 'optional' ? (
                  <span className="contact-flow__label-note"> (optional)</span>
                ) : intent.orderId === 'recommended' ? (
                  <span className="contact-flow__label-note"> (recommended)</span>
                ) : (
                  <span className="contact-flow__label-note"> (required)</span>
                )}
              </span>
              <input
                required={intent.orderId === 'required' || isSeller}
                value={orderId}
                onChange={(event) => setOrderId(event.target.value)}
                className="contact-flow__input contact-flow__input--mono"
                spellCheck={false}
                autoComplete="off"
                placeholder="e.g. ord_… or from Your orders"
              />
              {orderShort ? (
                <p className="contact-flow__hint">Shown on your account as Order #{orderShort}</p>
              ) : intent.orderId === 'recommended' ? (
                <p className="contact-flow__hint">Adding your order number helps us resolve this faster.</p>
              ) : null}
            </label>

            {showPinField ? (
              <label className="contact-flow__field">
                <span className="contact-flow__label">
                  Delivery PIN
                  <span className="contact-flow__label-note"> (optional)</span>
                </span>
                <input
                  value={pinCode}
                  onChange={(event) => setPinCode(event.target.value.replace(/\D/g, '').slice(0, 6))}
                  className="contact-flow__input contact-flow__input--mono"
                  inputMode="numeric"
                  placeholder="6-digit PIN if relevant"
                />
              </label>
            ) : null}

            {detailFields.map((field) => (
              <label key={field.id} className="contact-flow__field">
                <span className="contact-flow__label">
                  {field.label}
                  {!field.required ? <span className="contact-flow__label-note"> (optional)</span> : null}
                </span>
                <input
                  required={field.required}
                  value={intentDetails[field.id] ?? ''}
                  onChange={(event) => setDetailField(field.id, event.target.value)}
                  maxLength={field.maxLength}
                  className="contact-flow__input"
                  placeholder={field.placeholder}
                />
              </label>
            ))}
          </fieldset>

          <fieldset className="contact-flow__section contact-flow__section--card">
            <legend className="contact-flow__section-title">
              <span className="contact-flow__section-num">4</span>
              Message &amp; attachments
            </legend>
            <label className="contact-flow__field">
              <span className="contact-flow__label">Subject</span>
              <input
                required
                value={subject}
                onChange={(event) => {
                  setSubjectTouched(true);
                  setSubject(event.target.value);
                }}
                maxLength={160}
                className="contact-flow__input"
              />
            </label>
            <label className="contact-flow__field">
              <span className="contact-flow__label">Describe the issue</span>
              <textarea
                required
                minLength={10}
                maxLength={4000}
                rows={7}
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                className="contact-flow__input contact-flow__textarea"
                placeholder={intent.messagePlaceholder}
              />
              <p className="contact-flow__char-count" aria-live="polite">
                {messageCount} / 4000 characters
              </p>
            </label>
            <label className="contact-flow__field">
              <span className="contact-flow__label">
                Photo or document links
                <span className="contact-flow__label-note"> (optional)</span>
              </span>
              <textarea
                maxLength={500}
                rows={2}
                value={attachmentNotes}
                onChange={(event) => setAttachmentNotes(event.target.value)}
                className="contact-flow__input contact-flow__textarea contact-flow__textarea--sm"
                placeholder="Paste secure links (cloud drive, etc.) — do not include passwords."
              />
            </label>

            <label className="contact-flow__consent">
              <input
                type="checkbox"
                checked={consent}
                onChange={(event) => setConsent(event.target.checked)}
                className="contact-flow__consent-input"
              />
              <span>
                I agree that Eythal may contact me about this request using the details above. I will not
                share passwords or OTPs in this form.
              </span>
            </label>
          </fieldset>

          <div className="contact-flow__actions">
            <button
              type="submit"
              disabled={submitting}
              className="contact-flow__btn contact-flow__btn--primary"
            >
              {submitting ? 'Submitting case…' : isSeller ? 'Send to seller' : 'Submit support case'}
            </button>
            {!isSeller ? (
              <Link href="/help" className="contact-flow__btn contact-flow__btn--ghost">
                Browse help centre
              </Link>
            ) : (
              <Link href="/contact" className="contact-flow__btn contact-flow__btn--ghost">
                Eythal customer service
              </Link>
            )}
          </div>
        </form>

        <aside className="contact-flow__aside" aria-label="Guidance">
          <div className="contact-flow__panel">
            <h2 className="contact-flow__panel-title">What to include</h2>
            <ul className="contact-flow__checklist">
              {intent.checklist.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          {intent.relatedLinks && intent.relatedLinks.length > 0 ? (
            <div className="contact-flow__panel">
              <h2 className="contact-flow__panel-title">Self-service</h2>
              <ul className="contact-flow__links">
                {intent.relatedLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="contact-flow__panel contact-flow__panel--muted">
            <h2 className="contact-flow__panel-title">Data &amp; privacy</h2>
            <p className="contact-flow__panel-copy">
              We use your submission only to handle this case. Sensitive payment data should be limited to
              references — never full card numbers.
            </p>
          </div>

          {!isSeller ? (
            <div className="contact-flow__panel contact-flow__panel--help-link">
              <Link href="/help" className="contact-flow__aside-primary-link">
                Help centre
              </Link>
              <p className="contact-flow__panel-copy">Browse policies, FAQs, and self-service guides.</p>
            </div>
          ) : null}

          <div className="contact-flow__panel contact-flow__panel--muted">
            <h2 className="contact-flow__panel-title">Response time</h2>
            <p className="contact-flow__panel-copy">
              {isSeller
                ? 'Sellers reply directly by email. Eythal can help if you do not hear back within 48 hours.'
                : 'Standard cases: within one business day. Time-sensitive delivery issues are prioritised.'}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
