"use client";

import { useState } from "react";

import {
  useForm,
} from "react-hook-form";

import {
  zodResolver,
} from "@hookform/resolvers/zod";

import {
  contactSchema,
  type ContactFormData,
} from "@/lib/validations/contact-schema";

import LoadingSpinner from "@/components/ui/loading-spinner";

export default function ContactForm() {
  const [isSuccess, setIsSuccess] =
    useState(false);

  const [errorMessage, setErrorMessage] =
    useState("");

  const {
    register,

    handleSubmit,

    reset,

    formState: {
      errors,
      isSubmitting,
    },
  } = useForm<ContactFormData>({
    resolver: zodResolver(
      contactSchema
    ),

    defaultValues: {
      name: "",
      email: "",
      message: "",
      website: "",
    },
  });

  async function onSubmit(
    data: ContactFormData
  ) {
    setIsSuccess(false);

    setErrorMessage("");

    try {
      const response = await fetch(
        "/api/contact",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify(data),
        }
      );

      const result =
        await response.json();

      if (!response.ok) {
        throw new Error(
          result.message ||
            "Failed to send message."
        );
      }

      setIsSuccess(true);

      reset();
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="space-y-6"
    >
      {/* Name */}
      <div className="space-y-2">
        <label
          htmlFor="name"
          className="text-sm font-medium"
        >
          Name
        </label>

        <input
          id="name"
          type="text"
          placeholder="Your name"
          {...register("name")}
          aria-invalid={
            errors.name
              ? "true"
              : "false"
          }
          className="
            h-11
            w-full
            rounded-lg
            border
            bg-background
            px-4
            text-sm
            outline-none
            transition
            focus:border-primary
            focus:ring-2
            focus:ring-primary/20
          "
        />

        {errors.name && (
          <p
            role="alert"
            className="text-sm text-destructive"
          >
            {errors.name.message}
          </p>
        )}
      </div>

      {/* Email */}
      <div className="space-y-2">
        <label
          htmlFor="email"
          className="text-sm font-medium"
        >
          Email
        </label>

        <input
          id="email"
          type="email"
          placeholder="you@example.com"
          {...register("email")}
          aria-invalid={
            errors.email
              ? "true"
              : "false"
          }
          className="
            h-11
            w-full
            rounded-lg
            border
            bg-background
            px-4
            text-sm
            outline-none
            transition
            focus:border-primary
            focus:ring-2
            focus:ring-primary/20
          "
        />

        {errors.email && (
          <p
            role="alert"
            className="text-sm text-destructive"
          >
            {errors.email.message}
          </p>
        )}
      </div>

      {/* Message */}
      <div className="space-y-2">
        <label
          htmlFor="message"
          className="text-sm font-medium"
        >
          Message
        </label>

        <textarea
          id="message"
          rows={6}
          placeholder="Tell me about your project..."
          {...register("message")}
          aria-invalid={
            errors.message
              ? "true"
              : "false"
          }
          className="
            w-full
            resize-none
            rounded-lg
            border
            bg-background
            p-4
            text-sm
            outline-none
            transition
            focus:border-primary
            focus:ring-2
            focus:ring-primary/20
          "
        />

        {errors.message && (
          <p
            role="alert"
            className="text-sm text-destructive"
          >
            {errors.message.message}
          </p>
        )}
      </div>

      {/* Honeypot */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="hidden"
        {...register("website")}
      />

      {/* Error Message */}
      {errorMessage && (
        <div
          role="alert"
          className="
            rounded-lg
            border
            border-destructive/20
            bg-destructive/10
            p-4
            text-sm
            text-destructive
          "
        >
          <p className="font-medium">
            Unable to send your message.
          </p>

          <p className="mt-1">
            {errorMessage}
          </p>
        </div>
      )}

      {/* Success Message */}
      {isSuccess && (
        <div
          role="status"
          className="
            rounded-lg
            border
            border-green-500/20
            bg-green-500/10
            p-4
            text-sm
            text-green-700
          "
        >
          <p className="font-medium">
            Message sent successfully!
          </p>

          <p className="mt-1">
            Thanks for reaching out.
            I will get back to you soon.
          </p>
        </div>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="
          inline-flex
          h-11
          items-center
          justify-center
          gap-2
          rounded-lg
          bg-primary
          px-6
          text-sm
          font-medium
          text-primary-foreground
          transition-opacity
          hover:opacity-90
          disabled:cursor-not-allowed
          disabled:opacity-60
        "
      >
        {isSubmitting && (
          <LoadingSpinner />
        )}

        {isSubmitting
          ? "Sending..."
          : "Send Message"}
      </button>
    </form>
  );
}