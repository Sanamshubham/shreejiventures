import { useState } from 'react';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';

function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-soft transition dark:border-slate-700 dark:bg-slate-900">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex w-full items-center justify-between text-left text-slate-900 dark:text-slate-100"
      >
        <span className="font-semibold">{question}</span>
        {open ? <FiChevronUp /> : <FiChevronDown />}
      </button>
      {open && <p className="mt-4 text-slate-600 dark:text-slate-300">{answer}</p>}
    </div>
  );
}

export default FAQItem;
