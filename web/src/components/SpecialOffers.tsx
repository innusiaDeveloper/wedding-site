"use client";

import { useState } from "react";
import { QuickConsultationModal } from "@/components/QuickConsultationModal";

const offer = {
  title: "Подбор 3 площадок",
  subtitle: "с расчётом",
  description:
    "Бесплатно подберём три площадки под бюджет и формат свадьбы и сделаем детальный расчёт.",
  cta: "Получить подбор",
};

export function SpecialOffers() {
  const [consultationOpen, setConsultationOpen] = useState(false);

  return (
    <>
      <section
        id="special-offers"
        className="mx-auto max-w-7xl px-5 py-16 sm:py-20 lg:py-24"
      >
        <div className="mb-10 max-w-3xl sm:mb-14">
          <div className="font-ui text-[11px] uppercase tracking-[0.22em] text-brand-brown/50">
            Для наших пар
          </div>

          <h2 className="mt-4 font-display text-4xl font-light leading-[0.98] tracking-[-0.02em] text-brand-dark sm:text-5xl lg:text-6xl">
            Особые условия
          </h2>

          <p className="mt-5 max-w-2xl font-ui text-base leading-[1.8] text-brand-brown/80 sm:text-lg">
            Для пар, которые планируют свадьбу вместе с нами.
          </p>
        </div>

        <article
          className="
            group relative mx-auto max-w-4xl overflow-hidden
            rounded-[2.25rem]
            border border-brand-dark/10
            bg-white
            p-7
            shadow-[0_18px_55px_rgba(0,0,0,0.045)]
            transition-all duration-500
            hover:-translate-y-1
            hover:border-brand-green/30
            hover:shadow-[0_28px_80px_rgba(0,0,0,0.09)]
            sm:p-10
            lg:p-12
          "
        >
          <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-brand-olive/10 blur-3xl transition-all duration-500 group-hover:bg-brand-olive/20" />

          <div className="relative mx-auto flex min-h-[280px] max-w-2xl flex-col">
            <div className="font-ui text-[10px] uppercase tracking-[0.18em] text-brand-brown/45">
              Особые условия
            </div>

            <div className="mt-9">
              <h3 className="font-display text-4xl font-light leading-[0.95] tracking-[-0.025em] text-brand-dark sm:text-5xl lg:text-6xl">
                {offer.title}
              </h3>

              <div className="mt-2 font-display text-2xl font-light leading-[1.05] tracking-[-0.015em] text-brand-brown sm:text-3xl">
                {offer.subtitle}
              </div>

              <div className="mt-6 h-px w-12 bg-brand-green/35 transition-all duration-500 group-hover:w-20" />

              <p className="mt-5 max-w-xl font-ui text-sm leading-[1.8] text-brand-brown/75 sm:text-base">
                {offer.description}
              </p>
            </div>

            <div className="mt-auto pt-8">
              <button
                type="button"
                onClick={() => setConsultationOpen(true)}
                className="inline-flex items-center gap-2 font-ui text-sm font-medium text-brand-dark transition-colors hover:text-brand-deep"
              >
                {offer.cta}

                <span
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1"
                >
                  →
                </span>
              </button>
            </div>
          </div>
        </article>

        <p className="mt-6 max-w-3xl font-ui text-xs leading-[1.7] text-brand-brown/50">
          Условия подбора обсуждаются индивидуально и зависят от даты, формата
          и бюджета свадьбы.
        </p>
      </section>

      <QuickConsultationModal
        open={consultationOpen}
        onClose={() => setConsultationOpen(false)}
      />
    </>
  );
}
