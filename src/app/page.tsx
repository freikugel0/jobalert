import { Button, Separator } from "@/components";
import AnimatedCollapsible from "@/components/animated-collapsible";
import {
  AlertCircleIcon,
  ArrowRightIcon,
  BellIcon,
  BellRingIcon,
  CheckCircleIcon,
  ChevronsUpDownIcon,
  Clock3Icon,
  EllipsisVerticalIcon,
  FileTextIcon,
  FilterIcon,
  GlobeIcon,
  MailOpenIcon,
  MessageCircleIcon,
  SettingsIcon,
  ShieldIcon,
  SparklesIcon,
} from "lucide-react";
import { SiInstagram, SiGithub } from "@icons-pack/react-simple-icons";

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Section 1 - Hero */}
      <section className="p-10 pt-12 md:p-24 grid md:grid-cols-2 gap-12 w-full items-center">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h1 className="text-5xl font-semibold">
              Notifikasi Lamaran Kerja, Langsung ke Telegram.
            </h1>
            <span className="text-primary/70 text-lg">
              Pantau status lamaran dari beberapa job portal tanpa buka banyak
              tab
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Button>Get Started</Button>
            <Button variant={"outline"}>Lihat Demo</Button>
          </div>
        </div>
        <div className="bg-card border rounded-xl shadow-lg p-4 flex flex-col gap-6">
          <div className="p-2 flex justify-between items-center gap-4 border-b">
            <div className="flex items-center gap-2">
              <div className="bg-primary p-4 rounded-full" />
              <div className="flex flex-col">
                <span className="text-sm font-semibold">JobAlert Bot</span>
                <span className="text-xs">Online</span>
              </div>
            </div>
            <EllipsisVerticalIcon size={20} />
          </div>
          <div className="flex flex-col gap-2 w-full">
            <div className="p-4 ml-auto bg-primary text-secondary rounded-xl rounded-tr-sm">
              {"/notify"}
            </div>
            <div className="p-4 mr-auto bg-secondary rounded-xl rounded-tl-sm flex flex-col gap-2">
              <div className="border bg-green-500/5 px-4 py-2 rounded-xl flex items-center gap-2">
                <CheckCircleIcon size={16} className="text-green-500" />
                <div className="flex flex-col">
                  <span className="text-sm font-semibold">
                    Senior Product Engineer
                  </span>
                  <span className="text-xs">LinkedIn - Lowongan dibuka</span>
                </div>
              </div>
              <div className="border bg-yellow-500/5 px-4 py-2 rounded-xl flex items-center gap-2">
                <AlertCircleIcon size={16} className="text-yellow-500" />
                <div className="flex flex-col">
                  <span className="text-sm font-semibold">UI/UX Designer</span>
                  <span className="text-xs">
                    Indeed - Lowongan hampir ditutup
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Section 2 - Job Portal List */}
      <section className="p-10 w-full border-y bg-secondary/10">
        <div className="flex flex-col items-center gap-8 w-full">
          <span className="text-2xl font-semibold text-center">
            Mendukung banyak portal kerja populer
          </span>
          <div className="grid grid-cols-2 md:flex md:items-center gap-6 text-center">
            <span className="rounded-md border p-6 hover:bg-card hover:cursor-pointer transition-all">
              LinkedIn
            </span>
            <span className="rounded-md border p-6 hover:bg-card hover:cursor-pointer transition-all">
              JobStreet
            </span>
            <span className="rounded-md border p-6 hover:bg-card hover:cursor-pointer transition-all">
              Indeed
            </span>
            <span className="rounded-md border p-6 hover:bg-card hover:cursor-pointer transition-all">
              Glints
            </span>
            <span className="rounded-md border p-6 hover:bg-card hover:cursor-pointer transition-all">
              Kalibrr
            </span>
            <span className="rounded-md border p-6 hover:bg-card hover:cursor-pointer transition-all">
              Jobsdb
            </span>
          </div>
        </div>
      </section>
      {/* Section 3 - Feature */}
      <section className="p-10 w-full scroll-mt-20" id="feature">
        <div className="flex flex-col items-center gap-10">
          <div className="flex flex-col items-center gap-2 text-center">
            <span className="text-2xl font-semibold">Fitur Unggulan</span>
            <span>
              Semua yang anda butuhkan untuk memantau lamaran kerja dengan
              efisien
            </span>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="border rounded-md p-6 flex flex-col gap-4">
              <div className="bg-secondary p-2 mr-auto rounded-md shadow-md">
                <MailOpenIcon />
              </div>
              <span className="font-semibold">Satu Inboks</span>
              <span>
                Semua status lamaran dari berbagai portal diringkas dalam satu
                tempat.
              </span>
            </div>
            <div className="border rounded-md p-6 flex flex-col gap-4">
              <div className="bg-secondary p-2 mr-auto rounded-md shadow-md">
                <Clock3Icon />
              </div>
              <span className="font-semibold">Daily Alerts</span>
              <span>
                Dapatkan notifikasi instan ke Telegram setiap ada update
                lamaran.
              </span>
            </div>
            <div className="border rounded-md p-6 flex flex-col gap-4">
              <div className="bg-secondary p-2 mr-auto rounded-md shadow-md">
                <GlobeIcon />
              </div>
              <span className="font-semibold">Multi Portal</span>
              <span>
                Dukung LinkedIn, JobStreet, Indeed, Glints, Kalibrr, dan
                lainnya.
              </span>
            </div>
            <div className="border rounded-md p-6 flex flex-col gap-4">
              <div className="bg-secondary p-2 mr-auto rounded-md shadow-md">
                <FilterIcon />
              </div>
              <span className="font-semibold">Filter & Kata Kunci</span>
              <span>
                Fokus hanya pada posisi yang relevan dengan preferensi Anda.
              </span>
            </div>
            <div className="border rounded-md p-6 flex flex-col gap-4">
              <div className="bg-secondary p-2 mr-auto rounded-md shadow-md">
                <ShieldIcon />
              </div>
              <span className="font-semibold">Privasi Aman</span>
              <span>
                Data Anda dienkripsi dan tidak pernah dibagikan kepada pihak
                ketiga.
              </span>
            </div>
            <div className="border rounded-md p-6 flex flex-col gap-4">
              <div className="bg-secondary p-2 mr-auto rounded-md shadow-md">
                <FileTextIcon />
              </div>
              <span className="font-semibold">Ringkasan Harian</span>
              <span>
                Terima rekap otomatis semua update lamaran setiap hari.
              </span>
            </div>
          </div>
        </div>
      </section>
      {/* Section 4 - How It Works */}
      <section
        className="p-10 pt-12 md:p-24 w-full border-y bg-secondary/10 scroll-mt-20"
        id="how-it-works"
      >
        <div className="flex flex-col items-center gap-12">
          <div className="flex flex-col items-center gap-2 text-center">
            <span className="text-2xl font-semibold">Cara Kerja</span>
            <span>Mulai menerima notifikasi dalam 3 langkah sederhana.</span>
          </div>

          <div className="flex flex-col gap-4 md:flex-row md:gap-0 items-center w-full">
            {/* STEP 1 */}
            <div className="flex flex-col gap-4 items-center shrink-0">
              <div className="relative inline-flex">
                <div className="p-3 rounded-full bg-secondary">
                  <MessageCircleIcon size={28} className="text-primary" />
                </div>
                <span className="absolute right-0 top-0 translate-x-1/2 -translate-y-1/2 grid place-items-center h-5 min-w-5 px-1 rounded-full bg-primary text-secondary text-xs font-medium leading-none shadow ring-2 ring-background">
                  1
                </span>
              </div>
              <div className="flex flex-col items-center gap-2 text-sm w-52 text-center">
                <span className="font-semibold">Hubungkan Telegram</span>
                <span>
                  Daftarkan akun dan hubungkan dengan bot Telegram kami.
                </span>
              </div>
            </div>

            {/* CONNECTOR */}
            <Separator className="grow basis-0 mx-4 h-0.5 bg-border" />

            {/* STEP 2 */}
            <div className="flex flex-col gap-4 items-center shrink-0">
              <div className="relative inline-flex">
                <div className="p-3 rounded-full bg-secondary">
                  <SettingsIcon size={28} className="text-primary" />
                </div>
                <span className="absolute right-0 top-0 translate-x-1/2 -translate-y-1/2 grid place-items-center h-5 min-w-5 px-1 rounded-full bg-primary text-secondary text-xs font-medium leading-none shadow ring-2 ring-background">
                  2
                </span>
              </div>
              <div className="flex flex-col items-center gap-2 text-sm w-52 text-center">
                <span className="font-semibold">Pilih Job Portal</span>
                <span>Tentukan portal kerja yang ingin Anda pantau.</span>
              </div>
            </div>

            {/* CONNECTOR */}
            <Separator className="grow basis-0 mx-4 h-0.5 bg-border" />

            {/* STEP 3 */}
            <div className="flex flex-col gap-4 items-center shrink-0">
              <div className="relative inline-flex">
                <div className="p-3 rounded-full bg-secondary">
                  <BellIcon size={28} className="text-primary" />
                </div>
                <span className="absolute right-0 top-0 translate-x-1/2 -translate-y-1/2 grid place-items-center h-5 min-w-5 px-1 rounded-full bg-primary text-secondary text-xs font-medium leading-none shadow ring-2 ring-background">
                  3
                </span>
              </div>
              <div className="flex flex-col items-center gap-2 text-sm w-52 text-center">
                <span className="font-semibold">Terima Notifikasi</span>
                <span>
                  Dapatkan update status lamaran langsung ke Telegram.
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Section 5 - Why */}
      <section className="p-10 pt-12 md:p-24 w-full">
        <div className="flex flex-col items-center gap-10">
          <div className="flex flex-col items-center gap-2 text-center">
            <span className="text-2xl font-semibold">Mengapa JobAlert?</span>
            <span>
              Dirancang untuk membuat pencarian kerja Anda lebih efisien dan
              terorganisir.
            </span>
          </div>
          <div className="grid gap-4 md:grid-cols-3 md:gap-10">
            <div className="p-6 flex flex-col items-center text-center gap-4">
              <div className="bg-secondary p-2 mx-auto rounded-md shadow-md">
                <Clock3Icon />
              </div>
              <span className="font-semibold">Hemat Waktu</span>
              <span>
                Tidak perlu lagi login ke berbagai portal hanya untuk cek status
                lamara.
              </span>
            </div>
            <div className="p-6 flex flex-col items-center text-center gap-4">
              <div className="bg-secondary p-2 mx-auto rounded-md shadow-md">
                <BellRingIcon />
              </div>
              <span className="font-semibold">Tidak Ketinggalan</span>
              <span>
                Notifikasi setiap harinya memastikan Anda selalu tahu
                perkembangan terbaru.
              </span>
            </div>
            <div className="p-6 flex flex-col items-center text-center gap-4">
              <div className="bg-secondary p-2 mx-auto rounded-md shadow-md">
                <SparklesIcon />
              </div>
              <span className="font-semibold">Sederhana Tanpa Ribet</span>
              <span>
                Setup cepat, interface intuitif, dan langsung dapat manfaatnya.
              </span>
            </div>
          </div>
        </div>
      </section>
      {/* Section 6 - FAQ */}
      <section
        className="p-10 pt-12 md:p-24 w-full border-y bg-secondary/10 scroll-mt-20"
        id="faq"
      >
        <div className="flex flex-col items-center gap-12">
          <div className="flex flex-col items-center gap-2">
            <span className="text-2xl font-semibold">Pertanyaan Umum</span>
            <span>
              Temukan jawaban untuk pertanyaan yang sering diajukan tentang
              JobAlert.
            </span>
          </div>
          <div className="flex flex-col gap-4 w-full md:w-2xl">
            <AnimatedCollapsible
              trigger={
                <div className="flex items-center justify-between gap-4 rounded-lg">
                  <span className="text-sm font-semibold">
                    Portal kerja apa saja yang didukung?
                  </span>
                  <ChevronsUpDownIcon size={12} />
                </div>
              }
            >
              <span className="pt-2 text-sm">
                Saat ini kami mendukung LinkedIn, JobStreet, Indeed, Glints,
                Kalibrr, dan Jobsdb. Kami terus menambahkan portal kerja baru
                sesuai permintaan pengguna.
              </span>
            </AnimatedCollapsible>
            <AnimatedCollapsible
              trigger={
                <div className="flex items-center justify-between gap-4 rounded-lg">
                  <span className="text-sm font-semibold">
                    Apakah data saya aman?
                  </span>
                  <ChevronsUpDownIcon size={12} />
                </div>
              }
            >
              <span className="pt-2 text-sm">
                Keamanan data adalah prioritas utama kami. Semua data dienkripsi
                end-to-end, dan kami tidak pernah membagikan informasi Anda
                kepada pihak ketiga. Anda dapat menghapus akun dan semua data
                kapan saja.
              </span>
            </AnimatedCollapsible>
            <AnimatedCollapsible
              trigger={
                <div className="flex items-center justify-between gap-4 rounded-lg">
                  <span className="text-sm font-semibold">
                    Berapa sering notifikasi dikirim?
                  </span>
                  <ChevronsUpDownIcon size={12} />
                </div>
              }
            >
              <span className="pt-2 text-sm">
                Anda dapat memilih Harian (sekali setiap hari), Mingguan (sekali
                setiap pekan), atau Setiap 12 jam (dua kali sehari). Kirimannya
                mengikuti jam yang Anda tentukan.
              </span>
            </AnimatedCollapsible>
            <AnimatedCollapsible
              trigger={
                <div className="flex items-center justify-between gap-4 rounded-lg">
                  <span className="text-sm font-semibold">
                    Apa yang membuat hasil dianggap “relevan”?
                  </span>
                  <ChevronsUpDownIcon size={12} />
                </div>
              }
            >
              <span className="pt-2 text-sm">
                Kami mencocokkan dengan judul/keyword yang Anda pilih, serta
                preferensi lain yang Anda atur (mis. lokasi, tipe kerja, dsb.
                jika tersedia).
              </span>
            </AnimatedCollapsible>
            <AnimatedCollapsible
              trigger={
                <div className="flex items-center justify-between gap-4 rounded-lg">
                  <span className="text-sm font-semibold">
                    Apakah ada batasan jumlah notifikasi?
                  </span>
                  <ChevronsUpDownIcon size={12} />
                </div>
              }
            >
              <span className="pt-2 text-sm">
                Kami batasi agar tetap nyaman dibaca. Jika banyak lowongan dalam
                satu periode, kami kirim ringkasan terkurasi agar tidak
                membanjiri Anda.
              </span>
            </AnimatedCollapsible>
          </div>
        </div>
      </section>
      {/* Section 7 - Hero Footer */}
      <section className="p-10 pt-12 md:p-24 w-full bg-secondary">
        <div className="flex flex-col items-center gap-6">
          <div className="flex flex-col items-center gap-4">
            <span>Siap untuk tidak melewatkan info lamaran kerja lagi?</span>
            <span>Mulai secara gratis.</span>
          </div>
          <Button className="group">
            Get Started
            <ArrowRightIcon className="transition-transform duration-200 group-hover:translate-x-0.5" />
          </Button>
        </div>
      </section>
      {/* Section 8 - Footer */}
      <section className="p-12 md:px-24 w-full border-y bg-secondary/10">
        <div className="flex justify-between items-center">
          <span>© 2025 JobAlert. Semua hak dilindungi.</span>
          <div className="flex items-center gap-8">
            <SiInstagram />
            <SiGithub />
          </div>
        </div>
      </section>
    </div>
  );
}
