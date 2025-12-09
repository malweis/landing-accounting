"use client"

import { Button } from "@/components/ui/button"
import { Mail, Phone } from "lucide-react"

export function Contact() {
  return (
    <section id="contacto" className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
      {/* Background decoration - keeping it subtle */}
      <div className="absolute inset-0 bg-[url('/placeholder.svg')] opacity-5 bg-cover bg-center mix-blend-overlay"></div>
      
      <div className="container mx-auto px-4 text-center relative z-10">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6 text-white">
          ¿Tiene alguna consulta financiera?
        </h2>
        <p className="text-primary-foreground/80 text-lg max-w-2xl mx-auto mb-12">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Contáctenos hoy mismo para resolver sus dudas.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-6 max-w-xl mx-auto mb-16">
            {/* WhatsApp Option */}
            <Button 
                asChild 
                className="h-auto py-6 px-8 flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#128C7E] text-white text-lg rounded-xl shadow-lg border-none hover:scale-105 transition-transform"
            >
                <a 
                    href="https://wa.me/1234567890" 
                    target="_blank"
                    rel="noopener noreferrer"
                >
                    <Phone className="h-6 w-6" />
                    <span>WhatsApp</span>
                </a>
            </Button>

            {/* Email Option */}
            <Button 
                asChild 
                variant="secondary"
                className="h-auto py-6 px-8 flex items-center justify-center gap-3 bg-secondary text-white hover:bg-secondary/90 border-transparent text-lg rounded-xl shadow-lg hover:scale-105 transition-transform"
            >
                <a href="mailto:info@contaduria.com">
                    <Mail className="h-6 w-6" />
                    <span>Enviar Email</span>
                </a>
            </Button>
        </div>
      </div>
    </section>
  )
}
