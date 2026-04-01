import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { faqs } from '@/data/pricing';

export function FAQ() {
  return (
    <div className="max-w-4xl mx-auto">
      <h2 className="text-4xl text-center mb-12 text-foreground font-serif">Preguntas frecuentes</h2>
      <Accordion type="single" collapsible className="w-full">
        {faqs.map((faq) => (
          <AccordionItem key={faq.id} value={faq.id} className="border-b" style={{ borderColor: '#e8e4de' }}>
            <AccordionTrigger className="text-left font-sans">{faq.question}</AccordionTrigger>
            <AccordionContent style={{ color: '#8a7e6b' }} className="font-sans">{faq.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
