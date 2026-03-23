"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import { useStore } from "@nanostores/react"
import { X, Check } from "lucide-react"
import { $booking, closeBooking } from "@/stores/booking"
import { packages } from "@/data/packages"
import {
  generateAvailableDates,
  TIME_SLOTS,
  TIME_SLOT_LABELS,
  type PackageId,
  type TimeSlot,
  type ContactMethod,
} from "@/lib/booking-schema"

const availableDates = generateAvailableDates()

export default function BookingModal() {
  const booking = useStore($booking)
  const [step, setStep] = useState(1)
  const [selectedPackage, setSelectedPackage] = useState("")
  const [selectedDate, setSelectedDate] = useState("")
  const [selectedTime, setSelectedTime] = useState("")
  const [contactMethod, setContactMethod] = useState<ContactMethod>("email")
  const [name, setName] = useState("")
  const [contact, setContact] = useState("")
  const [notes, setNotes] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  // Animation states
  const [isVisible, setIsVisible] = useState(false)
  const [isClosing, setIsClosing] = useState(false)
  const [stepDirection, setStepDirection] = useState<"forward" | "backward">("forward")
  const [stepAnimating, setStepAnimating] = useState(false)

  const modalRef = useRef<HTMLDivElement>(null)
  const prevOpenRef = useRef(false)

  // Handle open/close with animation
  useEffect(() => {
    if (booking.open && !prevOpenRef.current) {
      // Opening
      if (booking.preselectedPackage) {
        setSelectedPackage(booking.preselectedPackage)
        setStep(2)
      } else {
        setStep(1)
      }
      setIsSuccess(false)
      setIsClosing(false)
      setIsVisible(true)
      document.body.style.overflow = "hidden"
    } else if (!booking.open && prevOpenRef.current) {
      // Will be handled by handleClose
    }
    prevOpenRef.current = booking.open
  }, [booking.open, booking.preselectedPackage])

  const handleClose = useCallback(() => {
    setIsClosing(true)
    setTimeout(() => {
      closeBooking()
      setIsVisible(false)
      setIsClosing(false)
      document.body.style.overflow = ""
      // Reset form
      setStep(1)
      setSelectedPackage("")
      setSelectedDate("")
      setSelectedTime("")
      setName("")
      setContact("")
      setNotes("")
      setIsSuccess(false)
      setIsSubmitting(false)
    }, 300)
  }, [])

  // Trap focus inside modal
  useEffect(() => {
    if (!isVisible) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose()
        return
      }
      if (e.key !== "Tab" || !modalRef.current) return

      const focusable = modalRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      )
      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault()
        last?.focus()
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault()
        first?.focus()
      }
    }

    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [isVisible, handleClose])

  // Animate step transitions
  const animateToStep = useCallback((newStep: number, direction: "forward" | "backward") => {
    setStepDirection(direction)
    setStepAnimating(true)
    setTimeout(() => {
      setStep(newStep)
      setStepAnimating(false)
    }, 200)
  }, [])

  const handleNext = () => {
    if (step < 3) animateToStep(step + 1, "forward")
  }

  const handleBack = () => {
    if (step > 1) animateToStep(step - 1, "backward")
  }

  const handleSubmit = async () => {
    setIsSubmitting(true)
    await new Promise((resolve) => setTimeout(resolve, 800))
    setIsSubmitting(false)
    setIsSuccess(true)
  }

  const canProceedStep1 = selectedPackage !== ""
  const canProceedStep2 = selectedDate !== "" && selectedTime !== ""
  const canSubmit = name.trim() !== "" && contact.trim() !== ""

  if (!isVisible) return null

  return (
    <div
      className={`booking-overlay px-2 md:px-0 ${isClosing ? "booking-overlay--closing" : ""}`}
      onClick={handleClose}
    >
      {/* Modal */}
      <div
        ref={modalRef}
        className={`booking-modal ${isClosing ? "booking-modal--closing" : ""}`}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute right-4 top-4 z-10 rounded-full p-2 transition-colors hover:bg-[#F3ECE4]"
          aria-label="Zamknij formularz"
        >
          <X size={24} className="text-[#1C1A18]" />
        </button>

        {/* Content */}
        <div className="overflow-y-auto p-6 pb-24 md:p-8 md:pb-24">
          {/* Progress Indicator */}
          {!isSuccess && (
            <div className="mb-8">
              <div className="mb-2 flex items-center justify-center">
                {[1, 2, 3].map((s) => (
                  <div key={s} className="flex items-center">
                    <div
                      className={`flex h-8 w-8 items-center justify-center rounded-full text-sm font-medium transition-colors ${
                        s === step
                          ? "bg-[#8C5E3C] text-white"
                          : s < step
                            ? "bg-[#8C5E3C]/20 text-[#8C5E3C]"
                            : "bg-[#F3ECE4] text-[#7A6F66]"
                      }`}
                    >
                      {s < step ? <Check size={16} /> : s}
                    </div>
                    {s < 3 && (
                      <div
                        className={`h-0.5 w-8 md:w-16 mx-1 ${s < step ? "bg-[#8C5E3C]" : "bg-[#F3ECE4]"}`}
                      />
                    )}
                  </div>
                ))}
              </div>
              <div className="mx-auto hidden max-w-[320px] justify-between text-[12px] text-[#7A6F66] md:flex">
                <span>Pakiet</span>
                <span>Termin</span>
                <span>Kontakt</span>
              </div>
            </div>
          )}

          {/* Step Content */}
          <div
            className={`booking-step ${
              stepAnimating
                ? stepDirection === "forward"
                  ? "booking-step--exit-left"
                  : "booking-step--exit-right"
                : "booking-step--enter"
            }`}
          >
            {!isSuccess ? (
              <>
                {/* Step 1: Package Selection */}
                {step === 1 && (
                  <div>
                    <h2
                      id="modal-title"
                      className="mb-6 text-center font-heading text-[24px] text-[#1C1A18]"
                    >
                      Wybierz pakiet
                    </h2>
                    <div className="space-y-3 md:grid md:grid-cols-3 md:gap-3 md:space-y-0">
                      {packages.map((pkg) => (
                        <button
                          key={pkg.id}
                          onClick={() => setSelectedPackage(pkg.id)}
                          className={`w-full rounded-2xl border-2 p-4 transition-all ${
                            selectedPackage === pkg.id
                              ? "border-[#8C5E3C] bg-[#8C5E3C]/[0.08]"
                              : "border-[rgba(28,26,24,0.15)] hover:border-[#8C5E3C]/50"
                          }`}
                        >
                          <div className="flex items-center justify-between md:flex-col md:items-center">
                            <div className="text-left md:text-center">
                              {pkg.featured && (
                                <span className="mb-1 inline-block rounded-full bg-[#8C5E3C] px-2.5 py-0.5 text-xs font-medium text-white">
                                  Najpopularniejszy
                                </span>
                              )}
                              <p className="font-medium text-[#1C1A18]">{pkg.name}</p>
                              <p className="mt-0.5 font-heading text-lg font-semibold">
                                {pkg.price} {pkg.currency}
                              </p>
                              <p className="mt-0.5 text-xs text-[#7A6F66]">
                                {pkg.duration} · {pkg.photos} zdjęć
                              </p>
                            </div>
                            {selectedPackage === pkg.id && (
                              <Check size={20} className="text-[#8C5E3C] md:mt-2" />
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Step 2: Date & Time Selection */}
                {step === 2 && (
                  <div>
                    <h2 className="mb-6 text-center font-heading text-[24px] text-[#1C1A18]">
                      Wybierz termin
                    </h2>

                    {/* Date Grid */}
                    <div className="mb-6">
                      <label className="mb-3 block text-[14px] text-[#7A6F66]">Data</label>
                      <div className="grid grid-cols-4 gap-2 md:grid-cols-5">
                        {availableDates.map((d) => (
                          <button
                            key={d.date}
                            onClick={() => d.available && setSelectedDate(d.date)}
                            disabled={!d.available}
                            className={`rounded-xl p-3 text-[13px] transition-all ${
                              selectedDate === d.date
                                ? "bg-[#8C5E3C] text-white"
                                : d.available
                                  ? "border border-[rgba(28,26,24,0.15)] bg-[#FFFDF9] text-[#1C1A18] hover:border-[#8C5E3C]"
                                  : "cursor-not-allowed bg-transparent text-[#7A6F66]/40"
                            }`}
                          >
                            {d.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Time Slots */}
                    <div>
                      <label className="mb-3 block text-[14px] text-[#7A6F66]">Pora dnia</label>
                      <div className="space-y-2">
                        {TIME_SLOTS.map((slot) => (
                          <button
                            key={slot}
                            onClick={() => setSelectedTime(slot)}
                            className={`w-full rounded-xl p-3 text-[14px] transition-all ${
                              selectedTime === slot
                                ? "bg-[#8C5E3C] text-white"
                                : "border border-[rgba(28,26,24,0.15)] bg-[#FFFDF9] text-[#1C1A18] hover:border-[#8C5E3C]"
                            }`}
                          >
                            {TIME_SLOT_LABELS[slot as TimeSlot]}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Contact Details */}
                {step === 3 && (
                  <div>
                    <h2 className="mb-6 text-center font-heading text-[24px] text-[#1C1A18]">
                      Twoje dane
                    </h2>

                    {/* Name Input */}
                    <div className="mb-4">
                      <label htmlFor="name" className="mb-2 block text-[14px] text-[#7A6F66]">
                        Imię <span className="text-[#8C5E3C]">*</span>
                      </label>
                      <input
                        id="name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jak masz na imię?"
                        className="w-full rounded-xl border border-[rgba(28,26,24,0.2)] bg-[#FFFDF9] p-3 text-[#1C1A18] placeholder:text-[#7A6F66]/50 focus:border-[#8C5E3C] focus:outline-none focus:ring-2 focus:ring-[rgba(140,94,60,0.12)]"
                      />
                    </div>

                    {/* Contact Method Toggle */}
                    <div className="mb-4">
                      <div className="mb-2 flex gap-4">
                        <button
                          onClick={() => {
                            setContactMethod("email")
                            setContact("")
                          }}
                          className={`pb-2 text-[14px] transition-all ${
                            contactMethod === "email"
                              ? "border-b-2 border-[#8C5E3C] font-medium text-[#8C5E3C]"
                              : "text-[#7A6F66]"
                          }`}
                        >
                          Email
                        </button>
                        <button
                          onClick={() => {
                            setContactMethod("phone")
                            setContact("")
                          }}
                          className={`pb-2 text-[14px] transition-all ${
                            contactMethod === "phone"
                              ? "border-b-2 border-[#8C5E3C] font-medium text-[#8C5E3C]"
                              : "text-[#7A6F66]"
                          }`}
                        >
                          Telefon
                        </button>
                      </div>
                      <input
                        type={contactMethod === "email" ? "email" : "tel"}
                        value={contact}
                        onChange={(e) => setContact(e.target.value)}
                        placeholder={
                          contactMethod === "email" ? "twoj@email.pl" : "+48 123 456 789"
                        }
                        className="w-full rounded-xl border border-[rgba(28,26,24,0.2)] bg-[#FFFDF9] p-3 text-[#1C1A18] placeholder:text-[#7A6F66]/50 focus:border-[#8C5E3C] focus:outline-none focus:ring-2 focus:ring-[rgba(140,94,60,0.12)]"
                      />
                    </div>

                    {/* Notes Textarea */}
                    <div className="mb-4">
                      <label htmlFor="notes" className="mb-2 block text-[14px] text-[#7A6F66]">
                        Uwagi (opcjonalnie)
                      </label>
                      <textarea
                        id="notes"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Np. rasa psa, preferowane miejsce..."
                        rows={3}
                        className="w-full resize-none rounded-xl border border-[rgba(28,26,24,0.2)] bg-[#FFFDF9] p-3 text-[#1C1A18] placeholder:text-[#7A6F66]/50 focus:border-[#8C5E3C] focus:outline-none focus:ring-2 focus:ring-[rgba(140,94,60,0.12)]"
                      />
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="mt-8 flex gap-3">
                  {step > 1 && (
                    <button
                      onClick={handleBack}
                      className="flex-1 rounded-full border-2 border-[#8C5E3C] py-3 font-medium text-[#8C5E3C] transition-all hover:bg-[#8C5E3C] hover:text-white"
                    >
                      Wstecz
                    </button>
                  )}
                  <button
                    onClick={() => {
                      if (step === 3) {
                        handleSubmit()
                      } else {
                        handleNext()
                      }
                    }}
                    disabled={
                      (step === 1 && !canProceedStep1) ||
                      (step === 2 && !canProceedStep2) ||
                      (step === 3 && (!canSubmit || isSubmitting))
                    }
                    className="flex-1 rounded-full bg-[#8C5E3C] py-3 font-medium text-white transition-all hover:-translate-y-0.5 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0"
                  >
                    {step === 3 ? (isSubmitting ? "Wysyłanie..." : "Wyślij") : "Dalej"}
                  </button>
                </div>
              </>
            ) : (
              /* Success State */
              <div className="booking-success py-8 text-center">
                <div className="booking-success__icon mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-[#8C5E3C]">
                  <Check size={32} className="text-white" />
                </div>
                <h2 className="mb-3 font-heading text-[28px] text-[#1C1A18]">Gotowe!</h2>
                <p className="mb-8 text-[15px] leading-[1.6] text-[#7A6F66]">
                  Wkrótce się z Tobą skontaktuję, aby potwierdzić szczegóły sesji.
                </p>
                <button
                  onClick={handleClose}
                  className="rounded-full bg-[#8C5E3C] px-8 py-3 font-medium text-white transition-all hover:-translate-y-0.5 hover:shadow-lg"
                >
                  Zamknij
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Disclaimer Footer */}
        {!isSuccess && (
          <div className="sticky bottom-0 left-0 right-0 border-t border-[rgba(28,26,24,0.1)] bg-[#F3ECE4] px-6 py-3 text-center text-[12px] text-[#7A6F66]">
            To jest projekt demo - dane nie zostaną nigdzie wysłane.
          </div>
        )}
      </div>
    </div>
  )
}
