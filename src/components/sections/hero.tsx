import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative overflow-hidden py-20 md:py-32">
       {/* Background Image */}
       <div className="absolute inset-0 z-0">
            <Image 
                src="/cht-gsml-JacfRVlNmFQ-unsplash.jpg"
                alt="Background pattern"
                fill
                className="object-cover opacity-15" 
                priority
            />
            {/* White gradient overlay to fade into bottom and ensure text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/50 to-white/80"></div>
        </div>

      <div className="container relative z-10 mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl text-primary mb-6">
            Servicios Contables Profesionales
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mb-8 mx-auto md:mx-0">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-white shadow-lg">
              <Link href="#contacto">Contáctenos</Link>
            </Button>
            <Button variant="outline" size="lg" asChild className="border-primary text-primary hover:bg-primary/10 bg-white/50 backdrop-blur-sm">
              <Link href="#servicios">Nuestros Servicios</Link>
            </Button>
          </div>
        </div>
        <div className="flex-1 relative w-full aspect-video md:aspect-square max-w-lg rounded-2xl overflow-hidden shadow-2xl bg-white p-2">
           <div className="relative w-full h-full rounded-xl overflow-hidden">
               <Image 
                src="/placeholder.svg" 
                alt="Oficina Contable" 
                fill 
                className="object-cover"
                priority
               />
           </div>
        </div>
      </div>

       {/* Credits */}
       <div className="absolute bottom-4 right-4 z-10 text-[10px] text-muted-foreground/60">
        Photo by <a href="https://unsplash.com/@karepesinde?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" className="underline hover:text-primary" target="_blank" rel="noreferrer">Cht Gsml</a> on <a href="https://unsplash.com/photos/calculator-and-glasses-on-colorful-papers-JacfRVlNmFQ?utm_source=unsplash&utm_medium=referral&utm_content=creditCopyText" className="underline hover:text-primary" target="_blank" rel="noreferrer">Unsplash</a>
      </div>
    </section>
  )
}
