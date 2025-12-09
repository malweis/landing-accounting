export function Footer() {
  return (
    <footer className="py-8 border-t bg-background text-center text-sm text-muted-foreground">
      <div className="container mx-auto px-4">
        <p>&copy; {new Date().getFullYear()} Contaduría Integral. Todos los derechos reservados.</p>
      </div>
    </footer>
  )
}

