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

        <div className="max-w-md mx-auto bg-white/10 backdrop-blur-sm p-8 rounded-2xl border border-white/20">
             <h3 className="text-xl font-semibold mb-4 text-white">Suscríbase a nuestro boletín</h3>
             <p className="text-sm text-primary-foreground/70 mb-4">Reciba noticias y actualizaciones contables.</p>
             <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                <input 
                    type="email" 
                    placeholder="Su correo electrónico" 
                    className="flex-1 px-4 py-2 rounded-lg bg-white/20 border-transparent placeholder:text-white/50 text-white focus:outline-none focus:ring-2 focus:ring-white/50"
                />
                <Button type="submit" className="bg-white text-primary hover:bg-slate-100 font-semibold">
                    Suscribirse
                </Button>
             </form>
        </div>
      </div>
    </section>
  )
}
