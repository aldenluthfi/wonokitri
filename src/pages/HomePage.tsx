import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import {
    IconCalendar,
    IconMapPin,
    IconClock,
} from "@tabler/icons-react"
import HeroBanner from "@/assets/images/homepage-banner.png"

export default function HomePage() {
    return (
        <>
            <div className="min-h-screen bg-background flex flex-col">
                <Header />

                <section className="flex-1 flex items-center relative bg-cover bg-center bg-no-repeat text-white py-16 sm:py-20 min-h-[60vh] sm:min-h-[70vh]" style={{ backgroundImage: `url(${HeroBanner})` }}>
                    <div className="absolute inset-0 bg-black/50"></div>
                    <div className="container mx-auto px-4 text-center relative z-10">
                        <h2 className="text-2xl sm:text-4xl lg:text-6xl font-bold mb-4 sm:mb-6 leading-tight">
                            Selamat Datang di Desa Wonokitri
                        </h2>
                        <p className="text-base sm:text-xl lg:text-2xl mb-6 sm:mb-8 opacity-90 max-w-4xl mx-auto leading-relaxed">
                            Portal informasi layanan desa, kegiatan masyarakat, dan sumber daya lokal
                        </p>
                    </div>
                </section>

                <section id="news" className="py-12 sm:py-16">
                    <div className="container mx-auto px-4">
                        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 lg:gap-12">
                            <div>
                                <h3 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">Informasi Terkini</h3>
                                <div className="space-y-4 sm:space-y-6">
                                    <Card>
                                        <CardHeader className="pb-3 sm:pb-6">
                                            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                                                <div className="flex-1">
                                                    <Badge className="mb-2 text-xs">
                                                        Pemerintah Desa
                                                    </Badge>
                                                    <CardTitle className="text-base sm:text-lg leading-tight">
                                                        Pembangunan Balai Desa Baru Dimulai Bulan Depan
                                                    </CardTitle>
                                                    <CardDescription className="flex items-center gap-2 mt-2">
                                                        <IconClock className="h-4 w-4" />
                                                        15 Januari 2025
                                                    </CardDescription>
                                                </div>
                                            </div>
                                        </CardHeader>
                                        <CardContent className="pt-0">
                                            <p className="text-muted-foreground text-sm leading-relaxed">
                                                Balai Desa Wonokitri yang baru akan dilengkapi dengan ruang pertemuan, kantor pelayanan, dan
                                                fasilitas umum untuk seluruh warga.
                                            </p>
                                        </CardContent>
                                    </Card>

                                    <Card>
                                        <CardHeader className="pb-3 sm:pb-6">
                                            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                                                <div className="flex-1">
                                                    <Badge className="mb-2 text-xs">
                                                        Infrastruktur
                                                    </Badge>
                                                    <CardTitle className="text-base sm:text-lg leading-tight">
                                                        Perbaikan Jalan Desa Berjalan Lancar
                                                    </CardTitle>
                                                    <CardDescription className="flex items-center gap-2 mt-2">
                                                        <IconClock className="h-4 w-4" />
                                                        12 Januari 2025
                                                    </CardDescription>
                                                </div>
                                            </div>
                                        </CardHeader>
                                        <CardContent className="pt-0">
                                            <p className="text-muted-foreground text-sm leading-relaxed">
                                                Perbaikan jalan utama desa lebih cepat dari jadwal dan diperkirakan selesai pada Maret 2025.
                                            </p>
                                        </CardContent>
                                    </Card>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8">Agenda Mendatang</h3>
                                <div className="space-y-4 sm:space-y-6">
                                    <Card>
                                        <CardHeader className="pb-3 sm:pb-6">
                                            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                                                <div className="flex-1">
                                                    <Badge className="mb-2 text-xs">Masyarakat</Badge>
                                                    <CardTitle className="text-base sm:text-lg leading-tight">
                                                        Festival Panen 2025
                                                    </CardTitle>
                                                    <CardDescription className="flex items-center gap-2 mt-2">
                                                        <IconCalendar className="h-4 w-4" />
                                                        14-16 Februari 2025
                                                    </CardDescription>
                                                </div>
                                            </div>
                                        </CardHeader>
                                        <CardContent className="pt-0">
                                            <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                                                Bergabunglah dengan kami dalam perayaan tiga hari penuh dengan kegiatan panen, pameran hasil pertanian, dan hiburan keluarga.
                                            </p>
                                            <div className="flex items-start gap-2 text-xs sm:text-sm text-muted-foreground">
                                                <IconMapPin className="h-4 w-4 flex-shrink-0 mt-0.5" />
                                                <span>Lapangan Desa Wonokitri</span>
                                            </div>
                                        </CardContent>
                                    </Card>

                                    <Card>
                                        <CardHeader className="pb-3 sm:pb-6">
                                            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                                                <div className="flex-1">
                                                    <Badge className="mb-2 text-xs">
                                                        Pemerintahan
                                                    </Badge>
                                                    <CardTitle className="text-base sm:text-lg leading-tight">
                                                        Musyawarah Desa
                                                    </CardTitle>
                                                    <CardDescription className="flex items-center gap-2 mt-2">
                                                        <IconCalendar className="h-4 w-4" />
                                                        28 Januari 2025 - 19:00 WIB
                                                    </CardDescription>
                                                </div>
                                            </div>
                                        </CardHeader>
                                        <CardContent className="pt-0">
                                            <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                                                Pertemuan bulanan untuk membahas urusan desa dan mendengar aspirasi warga.
                                            </p>
                                            <div className="flex items-start gap-2 text-xs sm:text-sm text-muted-foreground">
                                                <IconMapPin className="h-4 w-4 flex-shrink-0 mt-0.5" />
                                                <span>Balai Desa Wonokitri</span>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

            </div>

            <Footer />
        </>
    )
}