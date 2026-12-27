/**
 * Consulta page content (route "/en/consulta").
 * ------------------------------------------------------------
 * The form validates in the browser and posts to /api/contacto
 * (functions/api/contacto.ts), which emails the request through Resend.
 * Partner applications (Referral Partner Program) arrive through the same form.
 */
export const consultation = {
  seo: {
    title: "Book a consultation",
    description: "Book a consultation with Salguero Law and let's review your legal, tax, corporate and wealth situation. You can also apply to the Referral Partner Program here.",
  },
  title: "Let's review your next\n",
  titleMuted: "international step",
  description: "A call with our team about your company, where you operate today and where you want to grow. If you are looking to become a partner, mention it in your message.",
  benefits: ["We analyze your legal, tax, corporate and wealth situation", "We compare jurisdictions: Mexico, the United States and Spain", "We define the next step, with no commitment"],
  logos: {
    title: "We work with",
    /** Sample audience names shown as text badges – replace with your customers. */
    items: ["Entrepreneurs", "Investors", "Professionals", "Family offices", "Startups", "Holdings", "Executives", "Advisors"],
  },
  form: {
    title: "Book your consultation",
    description: "We will reply within one business day.",
    fields: {
      name: { label: "Full name", placeholder: "Your name", error: "Please enter your name." },
      email: { label: "Work email", placeholder: "name@company.com", error: "Please enter a valid email address." },
      company: { label: "Company or activity", placeholder: "Your company or activity name", error: "Please enter your company or activity." },
      phone: { label: "Phone", placeholder: "+1 (555) 000-0000", error: "Please enter a valid phone number." },
      locations: {
        label: "Where do you operate or want to operate?",
        placeholder: "Select",
        options: ["Mexico", "United States", "Spain", "Mexico and the United States", "Multiple countries"],
        error: "Please select where you operate.",
      },
      message: { label: "Message (optional)", placeholder: "Tell us about your case or, if applicable, your interest in referring clients as a partner…" },
    },
    submit: "Send request",
    sending: "Sending…",
    errorSummary: "Please review the highlighted fields.",
    submitError: "We could not send your request. Please try again or email us at contacto@salguerolaw.com.",
    success: {
      title: "Thank you — your request was received",
      description: "We will write to you within one business day to schedule the call that suits you best.",
      again: "Send another request",
    },
  },
};
