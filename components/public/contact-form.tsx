"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Send } from "lucide-react";
import {
  contactFormSchema,
  type ContactFormValues,
} from "@/lib/validations/portfolio";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Alert, Spinner } from "@/components/ui/states";

export function ContactForm() {
  const [status, setStatus] = useState<{
    type: "idle" | "success" | "warning" | "error";
    message?: string;
  }>({ type: "idle" });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      website: "",
    },
  });

  const onSubmit = async (data: ContactFormValues) => {
    setStatus({ type: "idle" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();

      if (!res.ok) {
        setStatus({
          type: "error",
          message: json.error || "Failed to send message. Please try again.",
        });
        return;
      }

      if (json.emailWarning) {
        setStatus({
          type: "warning",
          message:
            json.message ||
            "Your message was saved, though email notification could not be sent right now.",
        });
      } else {
        setStatus({
          type: "success",
          message:
            json.message ||
            "Thank you! Your message has been received and a confirmation email has been sent.",
        });
      }
      reset();
    } catch {
      setStatus({
        type: "error",
        message: "Network error. Please try again in a moment.",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {/* Honeypot field */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        {...register("website")}
      />

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Name"
          htmlFor="contact-name"
          error={errors.name?.message}
          className="[&_label]:font-mono [&_label]:text-[11px] [&_label]:font-semibold [&_label]:uppercase [&_label]:tracking-[0.08em] [&_label]:text-[#3F524B] dark:[&_label]:text-[#98A4B3]"
        >
          <Input
            id="contact-name"
            placeholder="Your full name"
            aria-invalid={Boolean(errors.name)}
            className="h-11 rounded-xl border-[#CFE0D8] bg-[#F8FCFA] px-3.5 text-[#0B1411] shadow-none placeholder:text-[#6B8178] hover:border-[#9EB8AC] focus-visible:border-[#059669] focus-visible:ring-[#059669]/15 dark:border-white/12 dark:bg-[#101820] dark:text-[#F3F6F8] dark:placeholder:text-[#64748B] dark:hover:border-white/25 dark:focus-visible:border-[#2EE686] dark:focus-visible:ring-[#2EE686]/15"
            {...register("name")}
          />
        </Field>

        <Field
          label="Email"
          htmlFor="contact-email"
          error={errors.email?.message}
          className="[&_label]:font-mono [&_label]:text-[11px] [&_label]:font-semibold [&_label]:uppercase [&_label]:tracking-[0.08em] [&_label]:text-[#3F524B] dark:[&_label]:text-[#98A4B3]"
        >
          <Input
            id="contact-email"
            type="email"
            placeholder="you@company.com"
            aria-invalid={Boolean(errors.email)}
            className="h-11 rounded-xl border-[#CFE0D8] bg-[#F8FCFA] px-3.5 text-[#0B1411] shadow-none placeholder:text-[#6B8178] hover:border-[#9EB8AC] focus-visible:border-[#059669] focus-visible:ring-[#059669]/15 dark:border-white/12 dark:bg-[#101820] dark:text-[#F3F6F8] dark:placeholder:text-[#64748B] dark:hover:border-white/25 dark:focus-visible:border-[#2EE686] dark:focus-visible:ring-[#2EE686]/15"
            {...register("email")}
          />
        </Field>
      </div>

      <Field
        label="Subject"
        htmlFor="contact-subject"
        error={errors.subject?.message}
        className="[&_label]:font-mono [&_label]:text-[11px] [&_label]:font-semibold [&_label]:uppercase [&_label]:tracking-[0.08em] [&_label]:text-[#3F524B] dark:[&_label]:text-[#98A4B3]"
      >
        <Input
          id="contact-subject"
          placeholder="What would you like to discuss?"
          aria-invalid={Boolean(errors.subject)}
          className="h-11 rounded-xl border-[#CFE0D8] bg-[#F8FCFA] px-3.5 text-[#0B1411] shadow-none placeholder:text-[#6B8178] hover:border-[#9EB8AC] focus-visible:border-[#059669] focus-visible:ring-[#059669]/15 dark:border-white/12 dark:bg-[#101820] dark:text-[#F3F6F8] dark:placeholder:text-[#64748B] dark:hover:border-white/25 dark:focus-visible:border-[#2EE686] dark:focus-visible:ring-[#2EE686]/15"
          {...register("subject")}
        />
      </Field>

      <Field
        label="Message"
        htmlFor="contact-message"
        error={errors.message?.message}
        className="[&_label]:font-mono [&_label]:text-[11px] [&_label]:font-semibold [&_label]:uppercase [&_label]:tracking-[0.08em] [&_label]:text-[#3F524B] dark:[&_label]:text-[#98A4B3]"
      >
        <Textarea
          id="contact-message"
          rows={5}
          placeholder="Share details about the role, project, or question..."
          aria-invalid={Boolean(errors.message)}
          className="min-h-[136px] rounded-xl border-[#CFE0D8] bg-[#F8FCFA] px-3.5 py-3 text-[#0B1411] shadow-none placeholder:text-[#6B8178] hover:border-[#9EB8AC] focus-visible:border-[#059669] focus-visible:ring-[#059669]/15 dark:border-white/12 dark:bg-[#101820] dark:text-[#F3F6F8] dark:placeholder:text-[#64748B] dark:hover:border-white/25 dark:focus-visible:border-[#2EE686] dark:focus-visible:ring-[#2EE686]/15"
          {...register("message")}
        />
      </Field>

      {status.type !== "idle" && status.message && (
        <Alert
          variant={
            status.type === "error"
              ? "danger"
              : status.type === "warning"
                ? "warning"
                : "success"
          }
        >
          {status.message}
        </Alert>
      )}

      <div className="pt-1">
        <Button
          type="submit"
          variant="accent"
          size="lg"
          disabled={isSubmitting}
          className="group h-11 w-full rounded-xl bg-[#059669] px-6 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#047857] dark:bg-[#2EE686] dark:text-[#070B0F] dark:shadow-[0_0_24px_rgba(46,230,134,0.18)] dark:hover:bg-[#26D67B] sm:w-auto"
        >
          {isSubmitting ? (
            <>
              <Spinner />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              <span>Send Message</span>
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
