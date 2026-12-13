import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Words from "./Words";

const FAQ = [
  ["Do my guests need an app?", "No. The invite is a link that opens in the browser on any phone, tablet or laptop."],
  ["Do I have to design or type anything myself?", "No. You send us the names, events, photos and guest list, and we set everything up for you."],
  ["Can I change something after the links are sent?", "Yes. Tell us what changed and we update the invite. Your guests keep the same link and see the new details."],
  ["Can I invite some guests to only one event?", "Yes. Each guest sees only the events you choose for them, with the number of seats you have kept."],
  ["What happens after the wedding?", "Personal guest links close after the end date you choose. A version of the invite without the guest list stays online for you to keep."],
  ["Is it only for weddings?", "No. We also make invites for anniversaries and other family celebrations."],
  ["How much does it cost?", "It depends on the design and what you would like included. Message us on Instagram with your date and we will send you a quote."],
];

export default function FaqSection() {
  return (
    <section id="questions" className="wrap band faq">
      <Words>Questions, answered</Words>
      <Accordion type="single" collapsible>
        {FAQ.map(([q, a]) => (
          <AccordionItem key={q} value={q}>
            <AccordionTrigger>{q}</AccordionTrigger>
            <AccordionContent>{a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
