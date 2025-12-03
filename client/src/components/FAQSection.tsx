import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    question: "What are the different types of virtual headsets available?",
    answer: "There are mainly three types of VR headsets: Tethered headsets (connected to a PC/Console for high power), Standalone headsets (wireless all-in-one devices like Meta Quest), and Smartphone VR (uses your phone as the display)."
  },
  {
    question: "How does a virtual headset work?",
    answer: "Virtual headsets are equipped with various sensors to track the user's movements. These sensors can include accelerometers, gyroscopes, and sometimes external cameras or base stations. They constantly monitor the position and orientation of the headset and sometimes the user's hand controllers. The headset has one or two high-resolution displays, one for each eye, positioned in front of the user's eyes. These displays show stereoscopic 3D images, creating a sense of depth and immersion."
  },
  {
    question: "Do I need a powerful computer to use a virtual headset?",
    answer: "It depends on the headset. Standalone headsets like the Meta Quest 3 do not require a PC. However, for high-end tethered headsets like the Valve Index or HTC Vive Pro 2, you will need a gaming PC with a strong dedicated graphics card."
  },
  {
    question: "What are the main applications of virtual headsets?",
    answer: "While gaming is the most popular use, VR is widely used in training (medical, military, aviation), education (virtual field trips), design (architecture, automotive), and social interaction (VRChat, virtual meetings)."
  }
];

export default function FAQSection() {
  return (
    <section className="py-20 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[128px] pointer-events-none transform translate-x-1/2 -translate-y-1/2" />

      <div className="container mx-auto px-6 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-4">
           <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="text-5xl md:text-7xl font-display font-bold mb-6"
           >
             F.A.Q.
           </motion.h2>
           <motion.div 
             initial={{ width: 0 }}
             whileInView={{ width: 100 }}
             viewport={{ once: true }}
             transition={{ duration: 1 }}
             className="h-1 bg-gradient-to-r from-primary to-transparent mb-8" 
           />
        </div>

        <div className="lg:col-span-8">
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <AccordionItem value={`item-${index}`} className="border-none bg-white/5 rounded-xl px-6 overflow-hidden data-[state=open]:bg-white/10 transition-colors">
                  <AccordionTrigger className="text-lg font-bold hover:text-primary py-6">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-400 leading-relaxed pb-6">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
