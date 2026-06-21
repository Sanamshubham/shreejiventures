import React from 'react';

function TrustBadges() {
  return (
    <section className="mx-auto max-w-7xl">
      <div className="rounded-[2rem] bg-white p-6 shadow-sm dark:bg-slate-900">
        <p className="text-sm uppercase tracking-[0.24em] text-primary">Our commitments</p>
        <div className="mt-4 flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-3">
            <img src="/src/assets/organic.svg" alt="Organic" className="h-12 w-12" />
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">Certified Organic</p>
              <p className="text-sm text-slate-600 dark:text-slate-300">Natural sourcing & handling</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <img src="/src/assets/gmp.svg" alt="GMP" className="h-12 w-12" />
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">GMP Practices</p>
              <p className="text-sm text-slate-600 dark:text-slate-300">Hygienic manufacturing</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <img src="/src/assets/certified.svg" alt="Quality" className="h-12 w-12" />
            <div>
              <p className="font-semibold text-slate-900 dark:text-white">Quality Tested</p>
              <p className="text-sm text-slate-600 dark:text-slate-300">In-house QA for every batch</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default TrustBadges;
