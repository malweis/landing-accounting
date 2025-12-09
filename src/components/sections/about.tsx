import Image from "next/image"

export function About() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1">
             <h2 className="text-3xl font-bold tracking-tight text-primary mb-6">
              Nuestro enfoque es la precisión y la transparencia
            </h2>
            <p className="text-lg text-muted-foreground mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
            <p className="text-lg text-muted-foreground">
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
          </div>
          <div className="flex-1 relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-xl bg-white p-2">
             <div className="relative w-full h-full rounded-xl overflow-hidden">
                <Image 
                src="/placeholder.svg" 
                alt="Reunión de equipo" 
                fill 
                className="object-cover"
                />
             </div>
          </div>
        </div>
      </div>
    </section>
  )
}
