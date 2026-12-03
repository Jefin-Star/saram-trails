import {useEffect, useState, type FormEvent} from 'react';
import {
  AlertCircle,
  CheckCircle2,
  MessageCircle,
  Send,
} from 'lucide-react';
import {CONTACT_INFO} from '../data/saramData';

export const TRAVEL_PACKAGE_OPTIONS = [
  'Kerala Holidays',
  'Pilgrimage / 108 Shivalaya',
  'South India',
  'Pan-India',
  'International',
  'Chauffeur Car',
  'Group Tour',
  'Ayurveda',
  'Hotels/Tickets',
];

const TRAVELLER_TYPE_OPTIONS = [
  'Individual',
  'Couple',
  'Corporate',
  'Friends',
  'Family',
  'Senior Citizen Group',
  'Students Group',
  'Association Group',
  'Pilgrimage Group',
  'Other',
];

const VEHICLE_CATEGORY_OPTIONS = [
  'Not Sure / Need Recommendation',
  'Executive Sedan (Dzire / Etios)',
  'MPV / SUV (Innova Crysta / Hycross)',
  'Luxury Sedan (Camry / Mercedes / BMW)',
  'Tempo Traveller (12–17 Seater)',
  'Mini Coach / Tourist Bus (20–45 Seater)',
];

const ACCOMMODATION_CATEGORY_OPTIONS = [
  'Not Sure',
  'Premium',
  'Standard',
  'Budget',
  'Luxury',
  'Resort',
  'Houseboat',
];

const YES_NO_UNSURE_OPTIONS = ['Yes', 'No', 'Not Sure'] as const;
type YesNoUnsure = (typeof YES_NO_UNSURE_OPTIONS)[number];

const SPECIAL_PREFERENCE_PRESETS = [
  'Sattvic / Pure Vegetarian Food',
  'Wheelchair / Senior Support',
  'Houseboat Stay',
  'Temple Darshan Assistance',
];

interface EnquirySectionProps {
  preselectedType?: string;
  preselectedDestination?: string;
}

interface FormState {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  travelType: string;
  destinations: string;
  travelStartDate: string;
  returnDate: string;
  travellerType: string;
  adults: string;
  children: string;
  seniors: string;
  vehicleRequired: YesNoUnsure;
  pickupLocation: string;
  dropoffLocation: string;
  vehicleCategory: string;
  accommodationRequired: YesNoUnsure;
  accommodationCategory: string;
  numberOfRooms: string;
  specialRequirements: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  city?: string;
  returnDate?: string;
}

const inputClassName =
  'mt-1.5 block min-h-[44px] w-full rounded-lg border border-[#E4E0D8] bg-[#FAF9F6] px-3.5 py-2 text-sm text-[#171B18] placeholder:text-[#565D58]/60 focus:border-[#0B3B2E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B3B2E]/20';

export default function EnquirySection({
  preselectedType,
  preselectedDestination,
}: EnquirySectionProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    city: '',
    travelType: preselectedType || 'Kerala Holidays',
    destinations: preselectedDestination || '',
    travelStartDate: '',
    returnDate: '',
    travellerType: 'Family',
    adults: '2',
    children: '0',
    seniors: '0',
    vehicleRequired: 'Yes',
    pickupLocation: '',
    dropoffLocation: '',
    vehicleCategory: 'MPV / SUV (Innova Crysta / Hycross)',
    accommodationRequired: 'Yes',
    accommodationCategory: 'Premium',
    numberOfRooms: '1',
    specialRequirements: '',
  });

  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedType || preselectedDestination) {
      setForm((prev) => ({
        ...prev,
        travelType: preselectedType || prev.travelType,
        destinations: preselectedDestination || prev.destinations,
      }));
      setSubmittedSummary(null);
    }
  }, [preselectedType, preselectedDestination]);

  const toggleRequirementPreset = (preset: string) => {
    setSelectedTags((prev) =>
      prev.includes(preset)
        ? prev.filter((item) => item !== preset)
        : [...prev, preset],
    );
  };

  const buildWhatsAppMessage = (): string => {
    const combinedNeeds = [
      ...selectedTags,
      form.specialRequirements.trim(),
    ]
      .filter(Boolean)
      .join(', ');

    const lines = [
      'Namaste Saram Trails, I would like to plan a journey:',
      `Name: ${form.fullName.trim() || 'Guest'}`,
      `Phone / WhatsApp: ${form.phone.trim() || 'Not provided'}`,
      `Email: ${form.email.trim() || 'Not provided'}`,
      `City: ${form.city.trim() || 'Not provided'}`,
      '',
      '— Trip Details —',
      `Travel Type: ${form.travelType}`,
      `Type of Travellers: ${form.travellerType}`,
      `Preferred Destination(s): ${form.destinations.trim() || 'Flexible'}`,
      `Travel Start Date: ${form.travelStartDate || 'Flexible'}`,
      `Return Date: ${form.returnDate || 'Flexible'}`,
      `Group Size: Adults (${form.adults || 0}), Children (${form.children || 0}), Senior Citizens (${form.seniors || 0})`,
      '',
      '— Vehicle & Transportation —',
      `Transportation Required: ${form.vehicleRequired}`,
      ...(form.vehicleRequired !== 'No'
        ? [
            `Pickup Location: ${form.pickupLocation.trim() || 'To be decided'}`,
            `Drop-off Location: ${form.dropoffLocation.trim() || 'To be decided'}`,
            `Preferred Vehicle Category: ${form.vehicleCategory}`,
          ]
        : []),
      '',
      '— Accommodation & Stay —',
      `Accommodation Required: ${form.accommodationRequired}`,
      ...(form.accommodationRequired !== 'No'
        ? [
            `Category: ${form.accommodationCategory}`,
            `Number of Rooms: ${form.numberOfRooms || '1'}`,
          ]
        : []),
      '',
      `Special Requirements: ${combinedNeeds || 'None specified'}`,
    ];

    return lines.join('\n');
  };

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const cleanedPhone = form.phone.replace(/[\s\-()]/g, '');
    if (!cleanedPhone || cleanedPhone.length < 7) {
      nextErrors.phone = 'Please enter a valid mobile or WhatsApp number.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!form.email.trim() || !emailRegex.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.city.trim()) {
      nextErrors.city = 'Please enter your city or departure location.';
    }
    if (
      form.travelStartDate &&
      form.returnDate &&
      form.returnDate < form.travelStartDate
    ) {
      nextErrors.returnDate =
        'Return date cannot be earlier than travel start date.';
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const message = buildWhatsAppMessage();
    setSubmittedSummary(message);
  };

  const whatsappDirectUrl = `${CONTACT_INFO.whatsappHref}?text=${encodeURIComponent(
    buildWhatsAppMessage(),
  )}`;

  return (
    <section
      id="enquiry"
      className="border-b border-[#E4E0D8] bg-[#FAF9F6] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Guidance */}
          <div className="lg:col-span-4">
            <p className="text-sm font-medium text-[#C81E5A]">
              Plan Your Journey
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#171B18] [text-wrap:balance] sm:text-4xl">
              Share Your Preferences with Our Kochi Desk
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#565D58]">
              Tell us who is traveling, your preferred dates, vehicle
              preferences, and stay needs. We respond with a clear, customized
              plan.
            </p>

            <div className="mt-8 space-y-5 border-t border-[#E4E0D8] pt-6">
              <div>
                <p className="text-xs font-semibold text-[#0B3B2E]">
                  Direct WhatsApp Desk
                </p>
                <a
                  href={CONTACT_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-2 font-mono text-base font-medium tabular-nums text-[#171B18] underline-offset-4 hover:text-[#C81E5A] hover:underline"
                >
                  {CONTACT_INFO.whatsappDisplay}
                </a>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#0B3B2E]">
                  Official Email
                </p>
                <a
                  href={CONTACT_INFO.emailHref}
                  className="mt-1 inline-block text-sm font-medium text-[#171B18] underline-offset-4 hover:text-[#C81E5A] hover:underline"
                >
                  {CONTACT_INFO.email}
                </a>
              </div>

              <div className="rounded-xl border border-[#E4E0D8] bg-white p-5">
                <p className="text-xs font-semibold text-[#171B18]">
                  Thoughtful Elder &amp; Family Care
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#565D58]">
                  Include senior citizen count and dietary notes so we reserve
                  ground-floor rooms, wheelchair-friendly vehicles, and Sattvic
                  kitchens in advance.
                </p>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-8">
            {submittedSummary ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-xl border border-[#0B3B2E]/30 bg-white p-8"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-[#0B3B2E]"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-[#171B18]">
                      Enquiry Ready for Saram Trails
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#565D58]">
                      Thank you, {form.fullName}. Your journey preferences have
                      been prepared. Send this directly to our Kochi WhatsApp
                      desk for immediate assistance, or submit via email.
                    </p>
                  </div>
                </div>

                <pre className="mt-6 whitespace-pre-wrap rounded-lg border border-[#E4E0D8] bg-[#FAF9F6] p-4 font-sans text-sm leading-relaxed text-[#171B18]">
                  {submittedSummary}
                </pre>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] whitespace-nowrap shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0B3B2E] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#072920]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Send via WhatsApp Now</span>
                  </a>

                  <a
                    href={`${CONTACT_INFO.emailHref}?subject=${encodeURIComponent(
                      `Travel Enquiry: ${form.travelType} — ${form.fullName}`,
                    )}&body=${encodeURIComponent(submittedSummary)}`}
                    className="inline-flex min-h-[44px] whitespace-nowrap shrink-0 items-center justify-center gap-2 rounded-lg border border-[#E4E0D8] bg-white px-5 py-2.5 text-sm font-medium text-[#171B18] transition-colors hover:bg-[#F2EFE9]"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Send via Email</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmittedSummary(null)}
                    className="inline-flex min-h-[44px] whitespace-nowrap shrink-0 items-center justify-center rounded-lg px-4 py-2.5 text-sm font-medium text-[#565D58] hover:text-[#171B18]"
                  >
                    Edit Enquiry
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-xl border border-[#E4E0D8] bg-white p-6 sm:p-8"
              >
                {/* Section 01: Contact Details */}
                <div>
                  <div className="mb-4">
                    <span className="font-mono text-xs font-medium tabular-nums text-[#C81E5A]">
                      01.
                    </span>
                    <h3 className="font-display text-xl font-semibold text-[#171B18]">
                      Contact Details
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-sm font-medium text-[#171B18]"
                      >
                        Full Name <span className="text-[#C81E5A]">*</span>
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        value={form.fullName}
                        onChange={(e) => {
                          setForm({...form, fullName: e.target.value});
                          if (errors.fullName) {
                            setErrors({...errors, fullName: undefined});
                          }
                        }}
                        placeholder="e.g. Ananthakrishnan Nair"
                        className={inputClassName}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]">
                          <AlertCircle
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    {/* Mobile / WhatsApp Number */}
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-[#171B18]"
                      >
                        Mobile / WhatsApp Number{' '}
                        <span className="text-[#C81E5A]">*</span>
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => {
                          setForm({...form, phone: e.target.value});
                          if (errors.phone) {
                            setErrors({...errors, phone: undefined});
                          }
                        }}
                        placeholder="e.g. +91 8136 890 767"
                        className={inputClassName}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]">
                          <AlertCircle
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>

                    {/* Email Address */}
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-[#171B18]"
                      >
                        Email Address <span className="text-[#C81E5A]">*</span>
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => {
                          setForm({...form, email: e.target.value});
                          if (errors.email) {
                            setErrors({...errors, email: undefined});
                          }
                        }}
                        placeholder="e.g. youremail@example.com"
                        className={inputClassName}
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]">
                          <AlertCircle
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    {/* City / Location */}
                    <div>
                      <label
                        htmlFor="city"
                        className="block text-sm font-medium text-[#171B18]"
                      >
                        City / Location{' '}
                        <span className="text-[#C81E5A]">*</span>
                      </label>
                      <input
                        id="city"
                        type="text"
                        required
                        value={form.city}
                        onChange={(e) => {
                          setForm({...form, city: e.target.value});
                          if (errors.city) {
                            setErrors({...errors, city: undefined});
                          }
                        }}
                        placeholder="e.g. Kochi, Bengaluru, Dubai, Chennai"
                        className={inputClassName}
                      />
                      {errors.city && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]">
                          <AlertCircle
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{errors.city}</span>
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Section 02: Trip Details */}
                <div className="mt-8 border-t border-[#E4E0D8] pt-6">
                  <div className="mb-4">
                    <span className="font-mono text-xs font-medium tabular-nums text-[#C81E5A]">
                      02.
                    </span>
                    <h3 className="font-display text-xl font-semibold text-[#171B18]">
                      Trip Details
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Travel Type / Package Interest */}
                    <div>
                      <label
                        htmlFor="travelType"
                        className="block text-sm font-medium text-[#171B18]"
                      >
                        Travel Type / Package Interest
                      </label>
                      <select
                        id="travelType"
                        value={form.travelType}
                        onChange={(e) =>
                          setForm({...form, travelType: e.target.value})
                        }
                        className={inputClassName}
                      >
                        {TRAVEL_PACKAGE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Type of Travellers */}
                    <div>
                      <label
                        htmlFor="travellerType"
                        className="block text-sm font-medium text-[#171B18]"
                      >
                        Type of Travellers
                      </label>
                      <select
                        id="travellerType"
                        value={form.travellerType}
                        onChange={(e) =>
                          setForm({...form, travellerType: e.target.value})
                        }
                        className={inputClassName}
                      >
                        {TRAVELLER_TYPE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Travel Start Date */}
                    <div>
                      <label
                        htmlFor="travelStartDate"
                        className="block text-sm font-medium text-[#171B18]"
                      >
                        Travel Start Date
                      </label>
                      <input
                        id="travelStartDate"
                        type="date"
                        value={form.travelStartDate}
                        onChange={(e) => {
                          const nextStart = e.target.value;
                          setForm({...form, travelStartDate: nextStart});
                          if (
                            errors.returnDate &&
                            (!form.returnDate || form.returnDate >= nextStart)
                          ) {
                            setErrors({...errors, returnDate: undefined});
                          }
                        }}
                        className={`${inputClassName} font-mono tabular-nums`}
                      />
                    </div>

                    {/* Return Date */}
                    <div>
                      <label
                        htmlFor="returnDate"
                        className="block text-sm font-medium text-[#171B18]"
                      >
                        Return Date
                      </label>
                      <input
                        id="returnDate"
                        type="date"
                        min={form.travelStartDate || undefined}
                        value={form.returnDate}
                        onChange={(e) => {
                          setForm({...form, returnDate: e.target.value});
                          if (errors.returnDate) {
                            setErrors({...errors, returnDate: undefined});
                          }
                        }}
                        className={`${inputClassName} font-mono tabular-nums`}
                      />
                      {errors.returnDate && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#B91C1C]">
                          <AlertCircle
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{errors.returnDate}</span>
                        </p>
                      )}
                    </div>

                    {/* Preferred Destination(s) */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="destinations"
                        className="block text-sm font-medium text-[#171B18]"
                      >
                        Preferred Destination(s)
                      </label>
                      <input
                        id="destinations"
                        type="text"
                        value={form.destinations}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            destinations: e.target.value,
                          })
                        }
                        placeholder="e.g. Munnar, Alleppey Houseboat & Guruvayur Temple"
                        className={inputClassName}
                      />
                    </div>

                    {/* Group Size */}
                    <div className="sm:col-span-2">
                      <span className="block text-sm font-medium text-[#171B18]">
                        Group Size
                      </span>
                      <div className="mt-1.5 grid grid-cols-3 gap-3">
                        <div>
                          <label
                            htmlFor="adults"
                            className="block text-xs text-[#565D58]"
                          >
                            Adults
                          </label>
                          <input
                            id="adults"
                            type="number"
                            min="1"
                            max="100"
                            value={form.adults}
                            onChange={(e) =>
                              setForm({...form, adults: e.target.value})
                            }
                            className="mt-1 block min-h-[44px] w-full rounded-lg border border-[#E4E0D8] bg-[#FAF9F6] px-3 py-2 font-mono text-sm tabular-nums text-[#171B18] focus:border-[#0B3B2E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B3B2E]/20"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="children"
                            className="block text-xs text-[#565D58]"
                          >
                            Children
                          </label>
                          <input
                            id="children"
                            type="number"
                            min="0"
                            max="100"
                            value={form.children}
                            onChange={(e) =>
                              setForm({...form, children: e.target.value})
                            }
                            className="mt-1 block min-h-[44px] w-full rounded-lg border border-[#E4E0D8] bg-[#FAF9F6] px-3 py-2 font-mono text-sm tabular-nums text-[#171B18] focus:border-[#0B3B2E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B3B2E]/20"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="seniors"
                            className="block text-xs text-[#565D58]"
                          >
                            Senior Citizens
                          </label>
                          <input
                            id="seniors"
                            type="number"
                            min="0"
                            max="100"
                            value={form.seniors}
                            onChange={(e) =>
                              setForm({...form, seniors: e.target.value})
                            }
                            className="mt-1 block min-h-[44px] w-full rounded-lg border border-[#E4E0D8] bg-[#FAF9F6] px-3 py-2 font-mono text-sm tabular-nums text-[#171B18] focus:border-[#0B3B2E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B3B2E]/20"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Section 03: Vehicle and Transportation Requirements */}
                <div className="mt-8 border-t border-[#E4E0D8] pt-6">
                  <div className="mb-4">
                    <span className="font-mono text-xs font-medium tabular-nums text-[#C81E5A]">
                      03.
                    </span>
                    <h3 className="font-display text-xl font-semibold text-[#171B18]">
                      Vehicle and Transportation Requirements
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Transportation Required Choice */}
                    <div className="sm:col-span-2">
                      <span className="block text-sm font-medium text-[#171B18]">
                        Do you require a vehicle / chauffeur transportation?
                      </span>
                      <div
                        role="group"
                        aria-label="Vehicle and transportation required"
                        className="mt-2 inline-flex flex-wrap gap-2"
                      >
                        {YES_NO_UNSURE_OPTIONS.map((option) => {
                          const selected = form.vehicleRequired === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              aria-pressed={selected}
                              onClick={() =>
                                setForm({...form, vehicleRequired: option})
                              }
                              className={`min-h-[40px] whitespace-nowrap shrink-0 rounded-lg border px-4 py-2 text-xs font-medium transition-colors ${
                                selected
                                  ? 'border-[#0B3B2E] bg-[#0B3B2E] text-white'
                                  : 'border-[#E4E0D8] bg-[#FAF9F6] text-[#565D58] hover:border-[#0B3B2E]/40 hover:text-[#171B18]'
                              }`}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Pickup Location */}
                    <div>
                      <label
                        htmlFor="pickupLocation"
                        className="block text-sm font-medium text-[#171B18]"
                      >
                        Pickup Location
                      </label>
                      <input
                        id="pickupLocation"
                        type="text"
                        value={form.pickupLocation}
                        onChange={(e) =>
                          setForm({...form, pickupLocation: e.target.value})
                        }
                        placeholder="e.g. Cochin International Airport (COK)"
                        className={inputClassName}
                      />
                    </div>

                    {/* Drop-off Location */}
                    <div>
                      <label
                        htmlFor="dropoffLocation"
                        className="block text-sm font-medium text-[#171B18]"
                      >
                        Drop-off Location
                      </label>
                      <input
                        id="dropoffLocation"
                        type="text"
                        value={form.dropoffLocation}
                        onChange={(e) =>
                          setForm({...form, dropoffLocation: e.target.value})
                        }
                        placeholder="e.g. Ernakulam Junction Railway Station"
                        className={inputClassName}
                      />
                    </div>

                    {/* Preferred Vehicle Category */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="vehicleCategory"
                        className="block text-sm font-medium text-[#171B18]"
                      >
                        Preferred Vehicle Category
                      </label>
                      <select
                        id="vehicleCategory"
                        value={form.vehicleCategory}
                        onChange={(e) =>
                          setForm({...form, vehicleCategory: e.target.value})
                        }
                        className={inputClassName}
                      >
                        {VEHICLE_CATEGORY_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Section 04: Accommodation and Stay */}
                <div className="mt-8 border-t border-[#E4E0D8] pt-6">
                  <div className="mb-4">
                    <span className="font-mono text-xs font-medium tabular-nums text-[#C81E5A]">
                      04.
                    </span>
                    <h3 className="font-display text-xl font-semibold text-[#171B18]">
                      Accommodation and Stay
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Accommodation Required */}
                    <div className="sm:col-span-2">
                      <span className="block text-sm font-medium text-[#171B18]">
                        Accommodation Required
                      </span>
                      <div
                        role="group"
                        aria-label="Accommodation required"
                        className="mt-2 inline-flex flex-wrap gap-2"
                      >
                        {YES_NO_UNSURE_OPTIONS.map((option) => {
                          const selected =
                            form.accommodationRequired === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              aria-pressed={selected}
                              onClick={() =>
                                setForm({
                                  ...form,
                                  accommodationRequired: option,
                                })
                              }
                              className={`min-h-[40px] whitespace-nowrap shrink-0 rounded-lg border px-4 py-2 text-xs font-medium transition-colors ${
                                selected
                                  ? 'border-[#0B3B2E] bg-[#0B3B2E] text-white'
                                  : 'border-[#E4E0D8] bg-[#FAF9F6] text-[#565D58] hover:border-[#0B3B2E]/40 hover:text-[#171B18]'
                              }`}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Category */}
                    <div>
                      <label
                        htmlFor="accommodationCategory"
                        className="block text-sm font-medium text-[#171B18]"
                      >
                        Category
                      </label>
                      <select
                        id="accommodationCategory"
                        value={form.accommodationCategory}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            accommodationCategory: e.target.value,
                          })
                        }
                        className={inputClassName}
                      >
                        {ACCOMMODATION_CATEGORY_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Number of Rooms */}
                    <div>
                      <label
                        htmlFor="numberOfRooms"
                        className="block text-sm font-medium text-[#171B18]"
                      >
                        Number of Rooms
                      </label>
                      <input
                        id="numberOfRooms"
                        type="number"
                        min="0"
                        max="100"
                        value={form.numberOfRooms}
                        onChange={(e) =>
                          setForm({...form, numberOfRooms: e.target.value})
                        }
                        className={`${inputClassName} font-mono tabular-nums`}
                      />
                    </div>
                  </div>
                </div>

                {/* Section 05: Special Requirements */}
                <div className="mt-8 border-t border-[#E4E0D8] pt-6">
                  <div className="mb-4">
                    <span className="font-mono text-xs font-medium tabular-nums text-[#C81E5A]">
                      05.
                    </span>
                    <h3 className="font-display text-xl font-semibold text-[#171B18]">
                      Special Requirements
                    </h3>
                  </div>

                  <div>
                    <div className="flex flex-wrap gap-2">
                      {SPECIAL_PREFERENCE_PRESETS.map((preset) => {
                        const selected = selectedTags.includes(preset);
                        return (
                          <button
                            key={preset}
                            type="button"
                            onClick={() => toggleRequirementPreset(preset)}
                            aria-pressed={selected}
                            className={`min-h-[38px] whitespace-nowrap shrink-0 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                              selected
                                ? 'border-[#0B3B2E] bg-[#0B3B2E] text-white'
                                : 'border-[#E4E0D8] bg-[#FAF9F6] text-[#565D58] hover:border-[#0B3B2E]/40 hover:text-[#171B18]'
                            }`}
                          >
                            {preset}
                          </button>
                        );
                      })}
                    </div>
                    <label htmlFor="specialRequirements" className="sr-only">
                      Additional Special Requirements
                    </label>
                    <textarea
                      id="specialRequirements"
                      rows={3}
                      value={form.specialRequirements}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          specialRequirements: e.target.value,
                        })
                      }
                      placeholder="Sattvic food preferences, wheelchair or senior support, private houseboat requests, or specific temple darshan timings..."
                      className="mt-3 block w-full rounded-lg border border-[#E4E0D8] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#171B18] placeholder:text-[#565D58]/60 focus:border-[#0B3B2E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B3B2E]/20"
                    />
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#E4E0D8] pt-6">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] whitespace-nowrap shrink-0 items-center justify-center gap-2 rounded-lg bg-[#C81E5A] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#A01446] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C81E5A] focus-visible:ring-offset-2"
                  >
                    <span>Review &amp; Submit Enquiry</span>
                    <Send className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] whitespace-nowrap shrink-0 items-center justify-center gap-2 rounded-lg border border-[#0B3B2E] bg-white px-5 py-2.5 text-sm font-medium text-[#0B3B2E] transition-colors hover:bg-[#0B3B2E] hover:text-white"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Enquire Directly on WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
