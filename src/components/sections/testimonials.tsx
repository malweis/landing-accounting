import Image from "next/image"
import { Card } from "@/components/ui/card"

export function Testimonials() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold tracking-tight text-center text-primary mb-16">
          Lo que dicen nuestros clientes
        </h2>
        
        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <Card className="flex flex-col gap-4 p-8 bg-background border-border shadow-md">
                <blockquote className="text-lg italic text-muted-foreground">
                    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam."
                </blockquote>
                <div className="flex items-center gap-4 mt-auto">
                    <div className="h-12 w-12 rounded-full overflow-hidden relative bg-white border border-border">
                         <Image src="/placeholder.svg" alt="Cliente" fill className="object-cover" />
                    </div>
                    <div>
                        <div className="font-semibold text-primary">Juan Pérez</div>
                        <div className="text-sm text-secondary">Director General</div>
                    </div>
                </div>
            </Card>

            <Card className="flex flex-col gap-4 p-8 bg-background border-border shadow-md">
                <blockquote className="text-lg italic text-muted-foreground">
                    "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident."
                </blockquote>
                <div className="flex items-center gap-4 mt-auto">
                    <div className="h-12 w-12 rounded-full overflow-hidden relative bg-white border border-border">
                        <Image src="/placeholder.svg" alt="Cliente" fill className="object-cover" />
                    </div>
                    <div>
                        <div className="font-semibold text-primary">María González</div>
                        <div className="text-sm text-secondary">Gerente Financiero</div>
                    </div>
                </div>
            </Card>
        </div>
      </div>
    </section>
  )
}
