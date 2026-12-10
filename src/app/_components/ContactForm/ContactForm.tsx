"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { FaCircleCheck, FaHeadset, FaPaperPlane } from "react-icons/fa6";

const subjects = ["Order issue", "Shipping & delivery", "Returns & refunds", "Account help", "Other"];

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name"),
  email: z.string().trim().email("Please enter a valid email"),
  subject: z.string().min(1, "Please select a subject"),
  message: z.string().trim().min(10, "Message must be at least 10 characters"),
});

type FormValues = z.infer<typeof schema>;

const fieldClass =
  "h-12 w-full rounded-lg border border-gray-200 bg-white px-4 outline-none focus:border-green-600 focus:ring-2 focus:ring-green-600/20";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", email: "", subject: "", message: "" },
  });

  const onSubmit = async () => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    setSent(true);
    reset();
  };

  return (
    <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-gray-100">
      <div className="mb-6 flex items-center gap-4">
        <span className="grid size-12 place-items-center rounded-xl bg-green-50 text-xl text-green-600">
          <FaHeadset />
        </span>
        <div>
          <h2 className="text-xl font-bold text-gray-900">Send us a Message</h2>
          <p className="text-sm text-gray-500">Fill out the form and we&apos;ll get back to you</p>
        </div>
      </div>

      {sent && (
        <p role="status" className="mb-5 flex items-center gap-2 rounded-lg bg-green-50 p-3 text-green-700">
          <FaCircleCheck /> Thanks! Your message has been sent.
        </p>
      )}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <div className="grid gap-5 md:grid-cols-2">
          <div>
            <label htmlFor="name" className="mb-2 block text-sm font-medium">Full Name</label>
            <input id="name" placeholder="John Doe" className={fieldClass} {...register("name")} />
            {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>}
          </div>
          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium">Email Address</label>
            <input id="email" type="email" placeholder="john@example.com" className={fieldClass} {...register("email")} />
            {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>}
          </div>
        </div>

        <div>
          <label htmlFor="subject" className="mb-2 block text-sm font-medium">Subject</label>
          <select id="subject" className={fieldClass} {...register("subject")}>
            <option value="">Select a subject</option>
            {subjects.map((subject) => (
              <option key={subject} value={subject}>{subject}</option>
            ))}
          </select>
          {errors.subject && <p className="mt-1 text-sm text-red-600">{errors.subject.message}</p>}
        </div>

        <div>
          <label htmlFor="message" className="mb-2 block text-sm font-medium">Message</label>
          <textarea
            id="message"
            rows={5}
            placeholder="How can we help you?"
            className={`${fieldClass} h-auto py-3`}
            {...register("message")}
          />
          {errors.message && <p className="mt-1 text-sm text-red-600">{errors.message.message}</p>}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex items-center gap-3 rounded-lg bg-green-600 px-8 py-4 font-semibold text-white transition hover:bg-green-700 disabled:opacity-60"
        >
          <FaPaperPlane /> {isSubmitting ? "Sending..." : "Send Message"}
        </button>
      </form>
    </div>
  );
}