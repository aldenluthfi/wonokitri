import { IconBuilding, IconMenu2, IconUsers, IconPlant, IconBook, IconPalette, IconShoppingBag, IconHeart } from "@tabler/icons-react"
import { useState } from "react"
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import Menu from "./Menu"

export default function Header() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-lg">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <IconBuilding className="h-6 w-6 sm:h-8 sm:w-8" />
            <div>
              <h1 className="text-lg sm:text-xl font-bold">Desa Wonokitri</h1>
              <p className="text-xs sm:text-sm opacity-90 hidden sm:block">Melayani Masyarakat dengan Sepenuh Hati</p>
            </div>
          </div>

          <Menu />

          <Drawer open={isDrawerOpen} onOpenChange={setIsDrawerOpen} direction="right">
            <DrawerTrigger asChild>
              <button
                className="lg:hidden p-2 hover:bg-primary-foreground/10 rounded-md transition-colors"
                aria-label="Toggle menu"
              >
                <IconMenu2 className="h-6 w-6" />
              </button>
            </DrawerTrigger>
            <DrawerContent className="bg-primary text-primary-foreground border-primary-foreground/20">
              <DrawerHeader>
                <DrawerTitle className="text-primary-foreground">Menu Navigasi</DrawerTitle>
              </DrawerHeader>
              <nav className="px-4 flex-1">
                <Accordion type="single" collapsible className="w-full">
                  <AccordionItem value="profil" className="">
                    <AccordionTrigger className="text-primary-foreground hover:text-accent hover:no-underline">
                      <div className="flex items-center gap-2">
                        <IconBuilding className="w-4 h-4" />
                        Profil Desa
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-3 pl-4">
                        <a
                          href="#sejarah"
                          className="flex items-center gap-2 text-sm hover:text-accent transition-colors py-2"
                          onClick={() => setIsDrawerOpen(false)}
                        >
                          <IconBook className="w-4 h-4" />
                          Sejarah
                        </a>
                        <a
                          href="#organisasi"
                          className="flex items-center gap-2 text-sm hover:text-accent transition-colors py-2"
                          onClick={() => setIsDrawerOpen(false)}
                        >
                          <IconUsers className="w-4 h-4" />
                          Organisasi
                        </a>
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="potensi" className="">
                    <AccordionTrigger className="text-primary-foreground hover:text-accent hover:no-underline">
                      <div className="flex items-center gap-2">
                        <IconPlant className="w-4 h-4" />
                        Potensi Desa
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-3 pl-4">
                        <a
                          href="#pendidikan"
                          className="flex items-center gap-2 text-sm hover:text-accent transition-colors py-2"
                          onClick={() => setIsDrawerOpen(false)}
                        >
                          <IconBook className="w-4 h-4" />
                          Pendidikan
                        </a>
                        <a
                          href="#kebudayaan"
                          className="flex items-center gap-2 text-sm hover:text-accent transition-colors py-2"
                          onClick={() => setIsDrawerOpen(false)}
                        >
                          <IconPalette className="w-4 h-4" />
                          Kebudayaan dan Kesenian
                        </a>
                        <a
                          href="#umkm"
                          className="flex items-center gap-2 text-sm hover:text-accent transition-colors py-2"
                          onClick={() => setIsDrawerOpen(false)}
                        >
                          <IconShoppingBag className="w-4 h-4" />
                          UMKM
                        </a>
                      </div>
                    </AccordionContent>
                  </AccordionItem>

                  <AccordionItem value="perangkat" className="">
                    <AccordionTrigger className="text-primary-foreground hover:text-accent hover:no-underline">
                      <div className="flex items-center gap-2">
                        <IconUsers className="w-4 h-4" />
                        Perangkat Desa
                      </div>
                    </AccordionTrigger>
                    <AccordionContent>
                      <div className="space-y-3 pl-4">
                        <a
                          href="#pkk"
                          className="flex items-center gap-2 text-sm hover:text-accent transition-colors py-2"
                          onClick={() => setIsDrawerOpen(false)}
                        >
                          <IconUsers className="w-4 h-4" />
                          PKK
                        </a>
                        <a
                          href="#posyandu"
                          className="flex items-center gap-2 text-sm hover:text-accent transition-colors py-2"
                          onClick={() => setIsDrawerOpen(false)}
                        >
                          <IconHeart className="w-4 h-4" />
                          Posyandu
                        </a>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </nav>
            </DrawerContent>
          </Drawer>
        </div>
      </div>
    </header>
  )
}