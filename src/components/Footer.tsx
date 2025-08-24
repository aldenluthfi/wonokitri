import { IconBuilding, IconPhone, IconMail, IconMapPin } from "@tabler/icons-react"

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-12 sm:py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 xl:grid-cols-6 gap-6 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-2 lg:pr-8 xl:border-r border-primary-foreground/20">
            <div className="flex items-center gap-3 mb-4 lg:mb-6">
              <IconBuilding className="h-6 w-6 sm:h-8 sm:w-8" />
              <div>
                <h4 className="text-lg sm:text-xl font-bold">Desa Wonokitri</h4>
                <p className="text-xs sm:text-sm opacity-80">Kecamatan Pasuruan, Jawa Timur</p>
              </div>
            </div>
            <p className="text-sm opacity-90 leading-relaxed mb-4">
              Melayani masyarakat dengan dedikasi dan transparansi untuk kemajuan desa bersama. 
              Wonokitri merupakan desa yang kaya akan potensi alam dan budaya lokal.
            </p>
            <div className="flex items-start gap-2 text-sm opacity-80">
              <IconMapPin className="h-4 w-4 flex-shrink-0 mt-0.5" />
              <span>Wonokitri, Pasuruan, Jawa Timur 67177</span>
            </div>
          </div>

          <div className="xl:pl-8 sm:col-span-2 xl:col-span-1">
            <h5 className="font-semibold mb-3 lg:mb-4 text-base lg:text-lg">Profil Desa</h5>
            <ul className="space-y-2 lg:space-y-3 text-sm">
              <li>
                <a href="#sejarah" className="hover:text-accent transition-colors hover:underline">
                  Sejarah
                </a>
              </li>
              <li>
                <a href="#organisasi" className="hover:text-accent transition-colors hover:underline">
                  Organisasi
                </a>
              </li>
            </ul>
          </div>

          <div className="sm:col-span-2 xl:col-span-1">
            <h5 className="font-semibold mb-3 lg:mb-4 text-base lg:text-lg">Potensi Desa</h5>
            <ul className="space-y-2 lg:space-y-3 text-sm">
              <li>
                <a href="#pendidikan" className="hover:text-accent transition-colors hover:underline">
                  Pendidikan
                </a>
              </li>
              <li>
                <a href="#kebudayaan" className="hover:text-accent transition-colors hover:underline">
                  Kebudayaan dan Kesenian
                </a>
              </li>
              <li>
                <a href="#umkm" className="hover:text-accent transition-colors hover:underline">
                  UMKM
                </a>
              </li>
            </ul>
          </div>

          <div className="sm:col-span-2 xl:col-span-1">
            <h5 className="font-semibold mb-3 lg:mb-4 text-base lg:text-lg">Perangkat Desa</h5>
            <ul className="space-y-2 lg:space-y-3 text-sm">
              <li>
                <a href="#pkk" className="hover:text-accent transition-colors hover:underline">
                  PKK
                </a>
              </li>
              <li>
                <a href="#posyandu" className="hover:text-accent transition-colors hover:underline">
                  Posyandu
                </a>
              </li>
            </ul>
          </div>

          <div className="sm:col-span-2 lg:col-span-1">
            <h5 className="font-semibold mb-3 lg:mb-4 text-base lg:text-lg">Kontak Kami</h5>
            <div className="space-y-3 lg:space-y-4 text-sm">
              <div className="flex items-center gap-3">
                <IconPhone className="h-4 w-4 flex-shrink-0" />
                <span>(0343) 123-4567</span>
              </div>
              <div className="flex items-center gap-3">
                <IconMail className="h-4 w-4 flex-shrink-0" />
                <span className="break-all">info@wonokitri.desa.id</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-8 lg:mt-12 pt-6 lg:pt-8 text-center text-sm opacity-90">
          <p>&copy; 2025 Desa Wonokitri</p>
        </div>
      </div>
    </footer>
  )
}

