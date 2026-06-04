/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ChevronDown, HelpCircle, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FAQItem } from '../types';

const FAQS: FAQItem[] = [
  {
    question: "Is SpaceFlow AI free of charge?",
    answer: "Yes, you can start redesigning rooms immediately with our free Starter quota. It allows you to explore various core design styles and test the AI capabilities at no cost. For professionals needing 4K high-resolution downloads, unlimited staging, and commercial rights, we offer affordable premium plans."
  },
  {
    question: "Do I need any 3D modeling or design experience?",
    answer: "Not at all. SpaceFlow AI is built for everyone, from absolute beginners to professional interior designers. There is no complex software to learn. Simply upload a photo of your space, select a design style like Japandi or Modern Farmhouse, and our AI does 100% of the heavy lifting in seconds."
  },
  {
    question: "Can I virtually stage a completely empty room?",
    answer: "Absolutely. Virtual staging is one of our most powerful features, highly favored by real estate agents. Upload a photo of an empty property, and SpaceFlow AI will intelligently map the geometry and fill it with realistic, perfectly scaled furniture and lighting to help buyers visualize the home's potential."
  },
  {
    question: "Who owns the rights to the generated images?",
    answer: "Users subscribed to our Pro and Agency plans receive full commercial usage rights. You can confidently use the photorealistic renders on real estate MLS listings, social media, marketing materials, and professional client presentations without any copyright concerns."
  },
  {
    question: "Does SpaceFlow AI work on my phone or do I need a computer?",
    answer: "Both! SpaceFlow AI offers a seamless cross-platform experience. You can manage complex projects using our web studio on your desktop or laptop, or download the companion SpaceFlow AI mobile app (available on iOS and Android) to snap photos and redesign spaces directly from your phone."
  },
  {
    question: "How is this different from regular interior design software?",
    answer: "Traditional CAD or 3D rendering software (like SketchUp or AutoCAD) takes months to learn and hours to render a single image. SpaceFlow AI removes the technical barrier. It transforms rough sketches or standard smartphone photos into stunning, photorealistic architectural renders in under 60 seconds."
  },
  {
    question: "Can I change just one piece of furniture instead of the whole room?",
    answer: "Yes. SpaceFlow AI includes an intuitive object-editing feature. If you love the generated room but want to change a specific sofa or swap out the wall color, you can select that exact item and regenerate it without altering the rest of your beautiful design."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleIndex = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div id="faq-section" className="space-y-16">
      
      {/* FAQ title block */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="text-xs uppercase font-extrabold tracking-widest text-[#FF7A59] font-mono flex items-center justify-center gap-1.5">
          <MessageSquare className="w-4 h-4 text-[#FF7A59]" />
          Common Inquiries
        </span>
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
          Frequently Asked Questions
        </h2>
        <p className="text-sm md:text-base text-text-muted">
          Everything you need to know about our rendering engines, rights ownership, and platform capabilities.
        </p>
      </div>

      {/* Accordion panel container */}
      <div className="max-w-4xl mx-auto space-y-4">
        {FAQS.map((faq, idx) => {
          const isOpen = idx === openIndex;
          return (
            <div
              key={idx}
              className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                isOpen
                  ? 'bg-white/[0.04] border-[#6D5EF8]/30 shadow-[0_4px_25px_rgba(109,94,248,0.05)]'
                  : 'bg-white/[0.01] border-white/5 hover:border-white/10'
              }`}
            >
              {/* Question Click Header */}
              <button
                onClick={() => toggleIndex(idx)}
                className="w-full text-left p-6 flex justify-between items-center gap-4 cursor-pointer text-white focus:outline-none"
              >
                <div className="flex items-center gap-3">
                  <HelpCircle className={`w-4.5 h-4.5 flex-shrink-0 transition-colors ${isOpen ? 'text-primary' : 'text-gray-500'}`} />
                  <span className="text-sm md:text-base font-bold tracking-tight">
                    {faq.question}
                  </span>
                </div>
                {/* Accordion rotation indicator arrow */}
                <span className={`p-1.5 rounded-full bg-white/5 transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180 bg-primary/20 text-primary' : 'text-gray-400'}`}>
                  <ChevronDown className="w-4 h-4" />
                </span>
              </button>

              {/* Collapsible Answer Paragraph */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="p-6 pt-0 border-t border-white/5 text-xs md:text-sm text-gray-300 leading-relaxed pl-[38px]">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

    </div>
  );
}
