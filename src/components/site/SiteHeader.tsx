import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu } from "lucide-react";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { BRAND, NAV } from "@/content/site";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { btn } from "./blocks";

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="sticky top-0 z-40 print:hidden">
      <p className="bg-evergreen-deep px-4 py-1.5 text-center text-[0.78rem] leading-snug text-primary-foreground/90">
        {BRAND.conceptNote}
      </p>
      <header className="border-b border-border/70 bg-background/90 backdrop-blur-md">
        <div className="mx-auto flex h-[4.5rem] max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link to="/" className="rounded-md">
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {NAV.map((group) => (
              <DropdownMenu key={group.label} modal={false}>
                <DropdownMenuTrigger className="group inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.95rem] font-medium text-foreground/85 transition-colors hover:bg-secondary hover:text-primary data-[state=open]:bg-secondary data-[state=open]:text-primary">
                  {group.label}
                  <ChevronDown className="size-4 text-sage-deep transition-transform duration-200 group-data-[state=open]:rotate-180" aria-hidden="true" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" sideOffset={10} className="w-80 rounded-2xl border-border bg-card p-2 shadow-soft">
                  {group.links.map((link) => (
                    <DropdownMenuItem key={link.to} asChild className="cursor-pointer rounded-xl px-3.5 py-2.5 focus:bg-secondary">
                      <Link to={link.to} className="flex flex-col items-start gap-0.5">
                        <span className="text-[0.95rem] font-medium text-foreground">{link.label}</span>
                        {link.note ? <span className="text-[0.82rem] text-muted-foreground">{link.note}</span> : null}
                      </Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link to="/care" className={cn(btn.outline, "hidden min-h-10 px-5 sm:inline-flex")}>
              Explore care
            </Link>
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger
                className="inline-flex size-11 items-center justify-center rounded-full border border-border text-primary hover:bg-secondary lg:hidden"
                aria-label="Open menu"
              >
                <Menu className="size-5" aria-hidden="true" />
              </SheetTrigger>
              <SheetContent side="right" className="w-full overflow-y-auto border-border bg-background p-6 sm:max-w-md">
                <SheetHeader className="text-left">
                  <SheetTitle className="font-serif text-2xl font-medium text-primary">Menu</SheetTitle>
                  <SheetDescription className="sr-only">Site navigation</SheetDescription>
                </SheetHeader>
                <nav aria-label="Mobile" className="mt-4">
                  <Accordion type="single" collapsible defaultValue={NAV[0]?.label ?? ""}>
                    {NAV.map((group) => (
                      <AccordionItem key={group.label} value={group.label} className="border-border">
                        <AccordionTrigger className="py-4 font-serif text-lg font-medium hover:no-underline">{group.label}</AccordionTrigger>
                        <AccordionContent>
                          <ul className="space-y-1 pb-2">
                            {group.links.map((link) => (
                              <li key={link.to}>
                                <Link
                                  to={link.to}
                                  onClick={() => setMobileOpen(false)}
                                  className="block rounded-lg px-3 py-2.5 text-base text-foreground/90 hover:bg-secondary"
                                  activeProps={{ className: "bg-secondary text-primary" }}
                                  activeOptions={{ exact: true }}
                                >
                                  {link.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                  <div className="mt-6 grid gap-3">
                    <Link to="/care" onClick={() => setMobileOpen(false)} className={btn.primary}>
                      Explore care
                    </Link>
                    <Link to="/contact" onClick={() => setMobileOpen(false)} className={btn.outline}>
                      Contact
                    </Link>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </div>
  );
}
