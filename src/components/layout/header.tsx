"use client"

import Link from "next/link"
import { Menu, X, Home, Briefcase, Mail, Calculator } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetHeader } from "@/components/ui/sheet"

export function Header() {
  const navItems = [
    { name: "Inicio", href: "/", icon: Home },
    { name: "Servicios", href: "#servicios", icon: Briefcase },
    { name: "Contacto", href: "#contacto", icon: Mail },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur-md shadow-sm supports-[backdrop-filter]:bg-white/80">
      <div className="container mx-auto px-4 flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center space-x-2 group">
                <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center group-hover:bg-primary/90 transition-colors">
                    <Calculator className="h-5 w-5 text-white" />
                </div>
                <span className="text-lg md:text-xl font-bold text-primary hidden sm:inline">Contaduría Integral</span>
                <span className="text-lg font-bold text-primary sm:hidden">Contaduría</span>
            </Link>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-medium transition-colors hover:text-primary text-foreground"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Mobile Nav */}
        <div className="md:hidden">
            <Sheet>
                <SheetTrigger asChild>
                    <Button 
                        variant="ghost" 
                        size="icon"
                        className="relative h-10 w-10 rounded-lg hover:bg-primary/10 transition-colors"
                        aria-label="Abrir menú"
                    >
                        <Menu className="h-6 w-6 text-primary" />
                    </Button>
                </SheetTrigger>
                <SheetContent side="right" className="w-[85vw] max-w-sm bg-white p-0">
                    <SheetHeader className="px-6 pt-6 pb-4 border-b">
                        <SheetTitle className="text-left flex items-center gap-2">
                            <div className="h-10 w-10 rounded-lg bg-primary flex items-center justify-center">
                                <Calculator className="h-6 w-6 text-white" />
                            </div>
                            <span className="text-xl font-bold text-primary">Menú</span>
                        </SheetTitle>
                    </SheetHeader>
                    <nav className="flex flex-col py-4 px-4">
                        {navItems.map((item, index) => {
                            const Icon = item.icon
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className="flex items-center gap-4 px-4 py-4 rounded-xl text-base font-medium transition-all hover:bg-primary/10 hover:text-primary text-foreground group"
                                >
                                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                                        <Icon className="h-5 w-5 text-primary group-hover:text-white transition-colors" />
                                    </div>
                                    <span>{item.name}</span>
                                </Link>
                            )
                        })}
                    </nav>
                    <div className="absolute bottom-0 left-0 right-0 p-4 border-t bg-muted/30">
                        <p className="text-xs text-center text-muted-foreground">
                            Contaduría Integral © {new Date().getFullYear()}
                        </p>
                    </div>
                </SheetContent>
            </Sheet>
        </div>
      </div>
    </header>
  )
}

