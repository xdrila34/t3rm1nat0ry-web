

import { useState } from "react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const faqs = [
  {
    question: "What services do you offer?",
    answer: "I provide custom Twitch graphics including logos, panels, banners, overlays, and full branding kits tailored for streamers.",
    image: "/faq/1.jpg",
  },
  {
    question: "How does the design process work?",
    answer: "After you contact me, we discuss your vision and requirements. I provide mockups for your review, and once approved, deliver the final assets in high quality formats.",
    image: "/faq/2.jpg",
  },
  {
    question: "What can I expect in the work?",
    answer: (
      <ul className="list-disc pl-5 space-y-1">
        <li>Logo concepts with different color schemes</li>
        <li>Panel and banner layout previews</li>
        <li>Overlay samples for various scenes (Starting Soon, BRB, etc.)</li>
        <li>Branding kit summary (fonts, colors, iconography)</li>
      </ul>
    ),
    image: "/faq/3.jpg",
  },
  {
    question: "How long does it take?",
    answer: "Most projects are completed within 3-6 hours, depending on how booked I am.",
    image: "/faq/4.jpg",
  },
  {
    question: "How do I get started?",
    answer: "Simply use the contact form or reach out via social media. I’ll respond promptly to discuss your project!",
    image: "/faq/5.jpg",
  },
  {
    question: "What are your prices?",
    answer: (
      <span>
        Prices don&apos;t matter that much. No matter the payment, I will try my best to do the work and to make the client (you) happy. $25-40 is a rough estimate on the value of the work.
      </span>
    ),
    image: "/faq/6.jpg",
  },
];


const FAQ = () => {
  const [open, setOpen] = useState(faqs[0].question);
  const currentFaq = faqs.find(f => f.question === open) || faqs[0];

  return (
    <section id="faq" className="py-24 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-primary text-sm font-medium uppercase tracking-wider">FAQ</span>
          <h2 className="text-3xl sm:text-4xl font-bold mt-3 mb-4">Frequently Asked Questions</h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            Answers to common questions about my Twitch branding services and process.
          </p>
        </div>
        <Card className="glass-card">
          <CardContent className="p-0">
            <div className="hidden md:grid md:grid-cols-2">
              <div className="flex flex-col justify-center min-h-[400px] border-r border-border">
                <Accordion type="single" value={open} onValueChange={v => setOpen(v || faqs[0].question)} className="divide-y divide-border">
                  {faqs.map((faq, i) => (
                    <AccordionItem value={faq.question} key={i}>
                      <AccordionTrigger className="text-lg font-semibold text-foreground px-6 py-5">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="px-6 pb-5 text-muted-foreground">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
              <div className="flex flex-col items-center justify-center min-h-[400px] w-full p-8">
                <img src={currentFaq.image.startsWith('/faq/') ? currentFaq.image : `/faq/${currentFaq.image}`} alt="Preview" className="w-full h-[320px] rounded-2xl shadow-xl object-cover" />
              </div>
            </div>
            {/* Mobile fallback: stack vertically */}
            <div className="md:hidden flex flex-col">
              <Accordion type="single" value={open} onValueChange={v => setOpen(v || faqs[0].question)} className="divide-y divide-border">
                {faqs.map((faq, i) => (
                  <AccordionItem value={faq.question} key={i}>
                    <AccordionTrigger className="text-lg font-semibold text-foreground px-6 py-5">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-5 text-muted-foreground">
                      {faq.answer}
                      <div className="mt-6 flex flex-col items-center">
                        <img src={faq.image.startsWith('/faq/') ? faq.image : `/faq/${faq.image}`} alt="Preview" className="w-full h-[220px] rounded-2xl shadow-xl object-cover" />
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default FAQ;
