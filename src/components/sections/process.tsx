import Image from "next/image"

export function Process() {
    return (
        <section className="py-24 bg-background">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row gap-12 items-center">
                     <div className="flex-1 order-2 md:order-1 relative w-full aspect-square max-w-md rounded-2xl overflow-hidden shadow-xl bg-white p-2">
                        <div className="relative w-full h-full rounded-xl overflow-hidden">
                            <Image 
                                src="/placeholder.svg" 
                                alt="Proceso Contable" 
                                fill 
                                className="object-cover"
                            />
                        </div>
                    </div>
                    <div className="flex-1 order-1 md:order-2">
                        <h2 className="text-3xl font-bold tracking-tight text-primary mb-6">
                            Normas internacionales y cumplimiento
                        </h2>
                        <div className="space-y-6">
                            <div className="flex gap-4 p-6 bg-white rounded-xl shadow-sm border border-border/50">
                                <span className="text-4xl font-bold text-secondary/30">01</span>
                                <div>
                                    <h3 className="text-xl font-semibold mb-2 text-primary">Análisis</h3>
                                    <p className="text-muted-foreground">Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.</p>
                                </div>
                            </div>
                             <div className="flex gap-4 p-6 bg-white rounded-xl shadow-sm border border-border/50">
                                <span className="text-4xl font-bold text-secondary/30">02</span>
                                <div>
                                    <h3 className="text-xl font-semibold mb-2 text-primary">Estrategia</h3>
                                    <p className="text-muted-foreground">Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.</p>
                                </div>
                            </div>
                             <div className="flex gap-4 p-6 bg-white rounded-xl shadow-sm border border-border/50">
                                <span className="text-4xl font-bold text-secondary/30">03</span>
                                <div>
                                    <h3 className="text-xl font-semibold mb-2 text-primary">Ejecución</h3>
                                    <p className="text-muted-foreground">Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
