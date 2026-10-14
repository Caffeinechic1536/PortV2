"use client";

import React from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";
import { EDUCATION, EXPERIENCE } from "@/data/constants";
import { config } from "@/data/config";

export default function ResumeView() {
  return (
    <div className="flex min-h-screen flex-col font-sans">
      <style
        dangerouslySetInnerHTML={{
          __html:
            "@media (max-width: 767px){ header { display: none !important; } }",
        }}
      />

      <div className="mx-auto w-full max-w-3xl px-4 pb-24 pt-16 md:pt-24">
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to portfolio
          </Link>
        </motion.div>

        <motion.article
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-xl md:p-10"
        >
          <header className="border-b border-border pb-6">
            <h1 className="font-display text-4xl font-bold tracking-tight">
              {config.author}
            </h1>
            <p className="mt-2 text-muted-foreground">{config.role}</p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">
              {config.description.short}
            </p>
          </header>

          <section className="mt-8">
            <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Experience
            </h2>
            <div className="mt-4 space-y-6">
              {EXPERIENCE.map((item) => (
                <div key={item.id}>
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="font-display text-lg font-bold">{item.title}</h3>
                    <p className="font-mono text-xs text-muted-foreground">
                      {item.startDate} — {item.endDate}
                    </p>
                  </div>
                  <p className="text-sm text-muted-foreground">{item.company}</p>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-foreground/80">
                    {item.description.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-10">
            <h2 className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Education
            </h2>
            <div className="mt-4 space-y-4">
              {EDUCATION.map((item) => (
                <div key={item.degree}>
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                    <h3 className="font-display text-lg font-bold">{item.school}</h3>
                    <p className="font-mono text-xs text-muted-foreground">{item.year}</p>
                  </div>
                  <p className="text-sm">{item.degree}</p>
                  <p className="text-sm text-muted-foreground">{item.detail}</p>
                </div>
              ))}
            </div>
          </section>
        </motion.article>
      </div>
    </div>
  );
}
