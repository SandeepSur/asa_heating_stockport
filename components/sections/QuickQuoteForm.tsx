"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Lock, Loader2, ArrowRight } from "lucide-react";
import { siteData } from "@/data/site";
import { MagneticWrapper } from "@/components/ui/MotionPrimitives";

interface FormErrors {
  name?: string;
  phone?: string;
  address?: string;
  postcode?: string;
  service?: string;
}

export function QuickQuoteForm() {
  const { quoteForm, business } = siteData;

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [postcode, setPostcode] = useState("");
  const [service, setService] = useState(quoteForm.serviceOptions[0]);
  const [preferredDate, setPreferredDate] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState("");

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = "Please enter your full name.";
    }
    const digitsOnly = phone.replace(/\D/g, "");
    if (digitsOnly.length < 10 || digitsOnly.length > 13) {
      next.phone = "Enter a valid UK phone number.";
    }
    if (address.trim().length < 5) {
      next.address = "Please enter your street address.";
    }
    const cleanPostcode = postcode.trim().toUpperCase();
    if (!/^[A-Z]{1,2}\d[A-Z\d]?\s?\d[A-Z]{2}$/i.test(cleanPostcode) && cleanPostcode.length < 3) {
      next.postcode = "Enter your Stockport postcode (e.g. SK2 6EY).";
    }
    if (!service) {
      next.service = "Please choose a service.";
    }
    return next;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setServerError("");
    const foundErrors = validate();
    setErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          address: address.trim(),
          postcode: postcode.trim().toUpperCase(),
          service,
          preferredDate: preferredDate || undefined,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Unable to send request.");
      }
      setSubmitted(true);
    } catch (err) {
      setServerError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please call us directly."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="quote-form"
      aria-labelledby="quote-form-heading"
      className="relative z-20 -mt-10 sm:-mt-14 pb-10 bg-transparent"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[24px] bg-white/95 backdrop-blur-xl border border-[#1E3A5F]/12 shadow-[0_24px_60px_rgba(30,58,95,0.12)] p-6 sm:p-8">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="py-6 text-center max-w-xl mx-auto space-y-3"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  className="w-14 h-14 rounded-full bg-[#16A34A]/15 text-[#15803D] flex items-center justify-center mx-auto"
                >
                  <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
                </motion.div>
                <h2 className="font-heading font-bold text-2xl sm:text-3xl text-[#1E3A5F]">
                  Quote request received, {name.split(" ")[0]}!
                </h2>
                <p className="text-sm sm:text-base text-[#4A5568]">
                  A Stockport engineer will call or text you on{" "}
                  <strong className="text-[#1E3A5F]">{phone}</strong> within 1
                  hour during working hours with a fixed price for{" "}
                  <strong className="text-[#1E3A5F]">{service}</strong>.
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                  <a
                    href={business.phoneHref}
                    className="inline-flex items-center gap-2 rounded-full bg-[#1E3A5F] text-white text-sm font-semibold px-5 py-2.5"
                  >
                    Need it urgently? Call {business.phoneDisplay}
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setPhone("");
                      setAddress("");
                      setPostcode("");
                      setPreferredDate("");
                    }}
                    className="text-sm font-semibold text-[#4A5568] hover:text-[#1E3A5F] underline underline-offset-4"
                  >
                    Send another enquiry
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div key="form" initial={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-5">
                  <h2
                    id="quote-form-heading"
                    className="font-heading font-bold text-xl sm:text-2xl tracking-tight text-[#1E3A5F]"
                  >
                    {quoteForm.heading}
                  </h2>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#15803D] bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full self-start sm:self-auto">
                    <span className="w-2 h-2 rounded-full bg-[#16A34A]" aria-hidden="true" />
                    Avg. reply: 22 mins
                  </span>
                </div>

                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-3.5 items-start"
                >
                  {/* Full name */}
                  <div className="lg:col-span-3">
                    <label
                      htmlFor="quote-name"
                      className="block text-xs font-semibold text-[#1E3A5F] mb-1.5"
                    >
                      Full name <span className="text-[#D63A2F]">*</span>
                    </label>
                    <input
                      id="quote-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="e.g. Sarah Taylor"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors({ ...errors, name: undefined });
                      }}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "quote-name-err" : undefined}
                      className={`w-full h-12 rounded-xl border bg-[#F8FAFC] px-3.5 text-sm text-[#1E3A5F] placeholder:text-[#4A5568]/65 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D63A2F] transition ${
                        errors.name ? "border-red-500" : "border-[#1E3A5F]/15"
                      }`}
                    />
                    {errors.name && (
                      <p id="quote-name-err" className="mt-1 text-xs text-red-600 font-medium">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Phone number */}
                  <div className="lg:col-span-3">
                    <label
                      htmlFor="quote-phone"
                      className="block text-xs font-semibold text-[#1E3A5F] mb-1.5"
                    >
                      Phone number <span className="text-[#D63A2F]">*</span>
                    </label>
                    <input
                      id="quote-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      placeholder="07700 900123"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value);
                        if (errors.phone) setErrors({ ...errors, phone: undefined });
                      }}
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? "quote-phone-err" : undefined}
                      className={`w-full h-12 rounded-xl border bg-[#F8FAFC] px-3.5 text-sm text-[#1E3A5F] placeholder:text-[#4A5568]/65 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D63A2F] transition ${
                        errors.phone ? "border-red-500" : "border-[#1E3A5F]/15"
                      }`}
                    />
                    {errors.phone && (
                      <p id="quote-phone-err" className="mt-1 text-xs text-red-600 font-medium">
                        {errors.phone}
                      </p>
                    )}
                  </div>

                  {/* Address */}
                  <div className="lg:col-span-4">
                    <label
                      htmlFor="quote-address"
                      className="block text-xs font-semibold text-[#1E3A5F] mb-1.5"
                    >
                      Address <span className="text-[#D63A2F]">*</span>
                    </label>
                    <input
                      id="quote-address"
                      name="address"
                      type="text"
                      autoComplete="street-address"
                      placeholder="e.g. 14 Oakfield Road, Stockport"
                      value={address}
                      onChange={(e) => {
                        setAddress(e.target.value);
                        if (errors.address)
                          setErrors({ ...errors, address: undefined });
                      }}
                      aria-invalid={Boolean(errors.address)}
                      aria-describedby={
                        errors.address ? "quote-address-err" : undefined
                      }
                      className={`w-full h-12 rounded-xl border bg-[#F8FAFC] px-3.5 text-sm text-[#1E3A5F] placeholder:text-[#4A5568]/65 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D63A2F] transition ${
                        errors.address ? "border-red-500" : "border-[#1E3A5F]/15"
                      }`}
                    />
                    {errors.address && (
                      <p
                        id="quote-address-err"
                        className="mt-1 text-xs text-red-600 font-medium"
                      >
                        {errors.address}
                      </p>
                    )}
                  </div>

                  {/* Postcode */}
                  <div className="lg:col-span-2">
                    <label
                      htmlFor="quote-postcode"
                      className="block text-xs font-semibold text-[#1E3A5F] mb-1.5"
                    >
                      Postcode <span className="text-[#D63A2F]">*</span>
                    </label>
                    <input
                      id="quote-postcode"
                      name="postcode"
                      type="text"
                      autoComplete="postal-code"
                      placeholder="SK2 6EY"
                      value={postcode}
                      onChange={(e) => {
                        setPostcode(e.target.value);
                        if (errors.postcode)
                          setErrors({ ...errors, postcode: undefined });
                      }}
                      aria-invalid={Boolean(errors.postcode)}
                      aria-describedby={
                        errors.postcode ? "quote-postcode-err" : undefined
                      }
                      className={`w-full h-12 rounded-xl border bg-[#F8FAFC] px-3.5 text-sm uppercase text-[#1E3A5F] placeholder:normal-case placeholder:text-[#4A5568]/65 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D63A2F] transition ${
                        errors.postcode ? "border-red-500" : "border-[#1E3A5F]/15"
                      }`}
                    />
                    {errors.postcode && (
                      <p
                        id="quote-postcode-err"
                        className="mt-1 text-xs text-red-600 font-medium"
                      >
                        {errors.postcode}
                      </p>
                    )}
                  </div>

                  {/* Service needed */}
                  <div className="lg:col-span-5">
                    <label
                      htmlFor="quote-service"
                      className="block text-xs font-semibold text-[#1E3A5F] mb-1.5"
                    >
                      Service needed <span className="text-[#D63A2F]">*</span>
                    </label>
                    <select
                      id="quote-service"
                      name="service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full h-12 rounded-xl border border-[#1E3A5F]/15 bg-[#F8FAFC] px-3 text-sm text-[#1E3A5F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D63A2F] transition"
                    >
                      {quoteForm.serviceOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Preferred date (optional) */}
                  <div className="lg:col-span-4">
                    <label
                      htmlFor="quote-date"
                      className="block text-xs font-semibold text-[#1E3A5F] mb-1.5"
                    >
                      Preferred date{" "}
                      <span className="font-normal text-[#4A5568]">(optional)</span>
                    </label>
                    <input
                      id="quote-date"
                      name="preferredDate"
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full h-12 rounded-xl border border-[#1E3A5F]/15 bg-[#F8FAFC] px-3 text-sm text-[#1E3A5F] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D63A2F] transition"
                    />
                  </div>

                  {/* Submit button */}
                  <div className="md:col-span-2 lg:col-span-3 lg:pt-[22px]">
                    <MagneticWrapper className="w-full">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="btn-shine w-full h-12 rounded-full bg-[#D63A2F] hover:bg-[#B52E24] disabled:opacity-70 text-white font-semibold text-sm px-5 inline-flex items-center justify-center gap-2 shadow-[0_8px_22px_rgba(214,58,47,0.32)] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A5F]"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                            Sending...
                          </>
                        ) : (
                          <>
                            Get My Quote
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </>
                        )}
                      </button>
                    </MagneticWrapper>
                  </div>
                </form>

                {serverError && (
                  <p role="alert" className="mt-3 text-xs font-medium text-red-600">
                    {serverError}
                  </p>
                )}

                <p className="mt-4 flex items-center gap-1.5 text-xs text-[#4A5568]">
                  <Lock className="w-3.5 h-3.5 text-[#1E3A5F]/60 shrink-0" aria-hidden="true" />
                  <span>{quoteForm.reassurance}</span>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
