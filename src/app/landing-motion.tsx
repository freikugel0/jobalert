"use client";

import { Button } from "@/components";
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
import { motion as m } from "framer-motion";
import * as React from "react";
import Link from "next/link";

// Anim variants
const ease = [0.22, 1, 0.36, 1] as const;

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease } },
};

const fade = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.5, ease } },
};

const slideRight = {
  hidden: { opacity: 0, x: 24 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const pop = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.4, ease } },
};

const lineGrow = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.6, ease } },
};

export default function LandingWithMotion() {
  return (
    <div className="flex flex-col">
      {/* Section 1 - Hero */}
      <m.section
        className="p-8 pt-12 md:p-24 grid md:grid-cols-2 gap-12 w-full items-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={stagger}
      >
        <m.div className="flex flex-col gap-6" variants={fadeUp}>
          <m.div className="flex flex-col gap-2" variants={stagger}>
            <m.h1
              className="text-3xl lg:text-5xl font-semibold"
              variants={fadeUp}
            >
              Notifikasi Lamaran Kerja, Langsung ke Telegram.
            </m.h1>
            <m.span className="text-primary/70 text-lg" variants={fadeUp}>
              Pantau tawaran lamaran kerja dari beberapa job portal tanpa buka
              banyak tab
            </m.span>
          </m.div>
          <m.div className="flex items-center gap-4" variants={stagger}>
            <m.div variants={pop}>
              <Button asChild>
                <Link
                  href="https://t.me/jobalert0_bot"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get Started
                </Link>
              </Button>
            </m.div>
            <m.div variants={pop}>
              <Button variant={"outline"}>Lihat Demo</Button>
            </m.div>
          </m.div>
        </m.div>

        <m.div
          className="bg-card border rounded-xl shadow-lg p-4 flex flex-col gap-6"
          variants={slideRight}
        >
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

          {/* chat bubbles */}
          <m.div className="flex flex-col gap-2 w-full" variants={stagger}>
            <m.div
              className="p-4 ml-auto bg-primary text-secondary rounded-xl rounded-tr-sm"
              variants={fadeUp}
              transition={{ delay: 0.05 }}
            >
              {"/notify"}
            </m.div>
            <m.div
              className="p-4 mr-auto bg-secondary rounded-xl rounded-tl-sm flex flex-col gap-2"
              variants={fadeUp}
              transition={{ delay: 0.15 }}
            >
              <m.div
                className="border bg-green-500/5 px-4 py-2 rounded-xl flex items-center gap-2"
                variants={pop}
              >
                <CheckCircleIcon size={16} className="text-green-500" />
                <div className="flex flex-col">
                  <span className="text-sm font-semibold">
                    Senior Product Engineer
                  </span>
                  <span className="text-xs">LinkedIn - Lowongan dibuka</span>
                </div>
              </m.div>
              <m.div
                className="border bg-yellow-500/5 px-4 py-2 rounded-xl flex items-center gap-2"
                variants={pop}
              >
                <AlertCircleIcon size={16} className="text-yellow-500" />
                <div className="flex flex-col">
                  <span className="text-sm font-semibold">UI/UX Designer</span>
                  <span className="text-xs">
                    Indeed - Lowongan hampir ditutup
                  </span>
                </div>
              </m.div>
            </m.div>
          </m.div>
        </m.div>
      </m.section>

      {/* Section 2 - Job Portal List */}
      <m.section
        className="p-8 w-full border-y bg-secondary/10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <m.div
          className="flex flex-col items-center gap-8 w-full"
          variants={stagger}
        >
          <m.span
            className="text-2xl font-semibold text-center"
            variants={fadeUp}
          >
            Mendukung banyak portal kerja populer
          </m.span>
          <m.div
            className="grid grid-cols-2 md:flex md:items-center gap-6 text-center"
            variants={stagger}
          >
            {[
              "LinkedIn",
              "JobStreet",
              "Indeed",
              "Glints",
              "Kalibrr",
              "Jobsdb",
            ].map((name) => (
              <m.span
                key={name}
                className="rounded-md border p-6 hover:bg-card hover:cursor-pointer transition-all"
                variants={pop}
                whileHover={{ y: -2, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {name}
              </m.span>
            ))}
          </m.div>
        </m.div>
      </m.section>

      {/* Section 3 - Feature */}
      <m.section
        className="p-8 w-full scroll-mt-20"
        id="feature"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
      >
        <m.div className="flex flex-col items-center gap-10" variants={stagger}>
          <m.div
            className="flex flex-col items-center gap-2 text-center"
            variants={fadeUp}
          >
            <span className="text-2xl font-semibold">Fitur Unggulan</span>
            <span>
              Semua yang anda butuhkan untuk memantau lamaran kerja dengan
              efisien
            </span>
          </m.div>

          <div className="grid md:grid-cols-3 gap-4">
            {[
              {
                Icon: MailOpenIcon,
                title: "Satu Inboks",
                desc: "Semua status lamaran dari berbagai portal diringkas dalam satu tempat.",
              },
              {
                Icon: Clock3Icon,
                title: "Daily Alerts",
                desc: "Dapatkan notifikasi instan ke Telegram setiap ada update lamaran.",
              },
              {
                Icon: GlobeIcon,
                title: "Multi Portal",
                desc: "Dukung LinkedIn, JobStreet, Indeed, Glints, Kalibrr, dan lainnya.",
              },
              {
                Icon: FilterIcon,
                title: "Filter & Kata Kunci",
                desc: "Fokus hanya pada posisi yang relevan dengan preferensi Anda.",
              },
              {
                Icon: ShieldIcon,
                title: "Privasi Aman",
                desc: "Data Anda dienkripsi dan tidak pernah dibagikan kepada pihak ketiga.",
              },
              {
                Icon: FileTextIcon,
                title: "Ringkasan Harian",
                desc: "Terima rekap otomatis semua update lamaran setiap hari.",
              },
            ].map(({ Icon, title, desc }, i) => (
              <m.div
                key={title}
                className="border rounded-md p-6 flex flex-col gap-4"
                variants={fadeUp}
                whileHover={{ y: -4 }}
                transition={{ delay: i * 0.05, duration: 0.45, ease }}
              >
                <div className="bg-secondary p-2 mr-auto rounded-md shadow-md">
                  <Icon />
                </div>
                <span className="font-semibold">{title}</span>
                <span>{desc}</span>
              </m.div>
            ))}
          </div>
        </m.div>
      </m.section>

      {/* Section 4 - How It Works */}
      <m.section
        className="p-8 pt-12 md:p-24 w-full border-y bg-secondary/10 scroll-mt-20"
        id="how-it-works"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <m.div className="flex flex-col items-center gap-12" variants={stagger}>
          <m.div
            className="flex flex-col items-center gap-2 text-center"
            variants={fadeUp}
          >
            <span className="text-2xl font-semibold">Cara Kerja</span>
            <span>Mulai menerima notifikasi dalam 3 langkah sederhana.</span>
          </m.div>

          <div className="flex flex-col gap-4 md:flex-row md:gap-0 items-center w-full">
            {/* STEP 1 */}
            <m.div
              className="flex flex-col gap-4 items-center shrink-0"
              variants={fadeUp}
            >
              <div className="relative inline-flex">
                <m.div
                  className="p-3 rounded-full bg-secondary"
                  whileHover={{ scale: 1.05 }}
                >
                  <MessageCircleIcon size={28} className="text-primary" />
                </m.div>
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
            </m.div>

            {/* CONNECTOR */}
            <m.div
              className="grow basis-0 mx-4 h-0.5 bg-border origin-left"
              variants={lineGrow}
            />

            {/* STEP 2 */}
            <m.div
              className="flex flex-col gap-4 items-center shrink-0"
              variants={fadeUp}
            >
              <div className="relative inline-flex">
                <m.div
                  className="p-3 rounded-full bg-secondary"
                  whileHover={{ scale: 1.05 }}
                >
                  <SettingsIcon size={28} className="text-primary" />
                </m.div>
                <span className="absolute right-0 top-0 translate-x-1/2 -translate-y-1/2 grid place-items-center h-5 min-w-5 px-1 rounded-full bg-primary text-secondary text-xs font-medium leading-none shadow ring-2 ring-background">
                  2
                </span>
              </div>
              <div className="flex flex-col items-center gap-2 text-sm w-52 text-center">
                <span className="font-semibold">Pilih Job Portal</span>
                <span>Tentukan portal kerja yang ingin Anda pantau.</span>
              </div>
            </m.div>

            {/* CONNECTOR */}
            <m.div
              className="grow basis-0 mx-4 h-0.5 bg-border origin-left"
              variants={lineGrow}
            />

            {/* STEP 3 */}
            <m.div
              className="flex flex-col gap-4 items-center shrink-0"
              variants={fadeUp}
            >
              <div className="relative inline-flex">
                <m.div
                  className="p-3 rounded-full bg-secondary"
                  whileHover={{ scale: 1.05 }}
                >
                  <BellIcon size={28} className="text-primary" />
                </m.div>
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
            </m.div>
          </div>
        </m.div>
      </m.section>

      {/* Section 5 - Why */}
      <m.section
        className="p-8 pt-12 md:p-24 w-full"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.25 }}
      >
        <m.div className="flex flex-col items-center gap-10" variants={stagger}>
          <m.div
            className="flex flex-col items-center gap-2 text-center"
            variants={fadeUp}
          >
            <span className="text-2xl font-semibold">Mengapa JobAlert?</span>
            <span>
              Dirancang untuk membuat pencarian kerja Anda lebih efisien dan
              terorganisir.
            </span>
          </m.div>
          <div className="grid gap-4 md:grid-cols-3 md:gap-10">
            {[
              {
                Icon: Clock3Icon,
                title: "Hemat Waktu",
                desc: "Tidak perlu lagi login ke berbagai portal hanya untuk cek status lamara.",
              },
              {
                Icon: BellRingIcon,
                title: "Tidak Ketinggalan",
                desc: "Notifikasi setiap harinya memastikan Anda selalu tahu perkembangan terbaru.",
              },
              {
                Icon: SparklesIcon,
                title: "Sederhana Tanpa Ribet",
                desc: "Setup cepat, interface intuitif, dan langsung dapat manfaatnya.",
              },
            ].map(({ Icon, title, desc }, i) => (
              <m.div
                key={title}
                className="p-6 flex flex-col items-center text-center gap-4"
                variants={fadeUp}
                whileHover={{ y: -4 }}
                transition={{ delay: i * 0.05, duration: 0.45, ease }}
              >
                <div className="bg-secondary p-2 mx-auto rounded-md shadow-md">
                  <Icon />
                </div>
                <span className="font-semibold">{title}</span>
                <span>{desc}</span>
              </m.div>
            ))}
          </div>
        </m.div>
      </m.section>

      {/* Section 6 - FAQ */}
      <m.section
        className="p-8 pt-12 md:p-24 w-full border-y bg-secondary/10 scroll-mt-20"
        id="faq"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <m.div className="flex flex-col items-center gap-12" variants={stagger}>
          <m.div className="flex flex-col items-center gap-2" variants={fadeUp}>
            <span className="text-2xl font-semibold">Pertanyaan Umum</span>
            <span>
              Temukan jawaban untuk pertanyaan yang sering diajukan tentang
              JobAlert.
            </span>
          </m.div>

          <m.div
            className="flex flex-col gap-4 w-full md:w-2xl"
            variants={stagger}
          >
            {[
              {
                q: "Portal kerja apa saja yang didukung?",
                a: "Saat ini kami mendukung LinkedIn, JobStreet, Indeed, Glints, Kalibrr, dan Jobsdb. Kami terus menambahkan portal kerja baru sesuai permintaan pengguna.",
              },
              {
                q: "Apakah data saya aman?",
                a: "Keamanan data adalah prioritas utama kami. Semua data dienkripsi end-to-end, dan kami tidak pernah membagikan informasi Anda kepada pihak ketiga. Anda dapat menghapus akun dan semua data kapan saja.",
              },
              {
                q: "Berapa sering notifikasi dikirim?",
                a: "Anda dapat memilih Harian (sekali setiap hari), Mingguan (sekali setiap pekan), atau Setiap 12 jam (dua kali sehari). Kirimannya mengikuti jam yang Anda tentukan.",
              },
              {
                q: "Apa yang membuat hasil dianggap ‘relevan’?",
                a: "Kami mencocokkan dengan judul/keyword yang Anda pilih, serta preferensi lain yang Anda atur (mis. lokasi, tipe kerja, dsb. jika tersedia).",
              },
              {
                q: "Apakah ada batasan jumlah notifikasi?",
                a: "Kami batasi agar tetap nyaman dibaca. Jika banyak lowongan dalam satu periode, kami kirim ringkasan terkurasi agar tidak membanjiri Anda.",
              },
            ].map(({ q, a }) => (
              <m.div key={q} variants={fade}>
                <AnimatedCollapsible
                  trigger={
                    <div className="flex items-center justify-between gap-4 rounded-lg">
                      <span className="text-sm font-semibold">{q}</span>
                      <ChevronsUpDownIcon size={12} />
                    </div>
                  }
                >
                  <span className="pt-2 text-sm">{a}</span>
                </AnimatedCollapsible>
              </m.div>
            ))}
          </m.div>
        </m.div>
      </m.section>

      {/* Section 7 - Hero Footer */}
      <m.section
        className="p-8 pt-12 md:p-24 w-full bg-secondary"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <m.div className="flex flex-col items-center gap-6" variants={stagger}>
          <m.div
            className="flex flex-col items-center gap-4 text-center"
            variants={fadeUp}
          >
            <span>Siap untuk tidak melewatkan info lamaran kerja lagi?</span>
            <span>Mulai secara gratis.</span>
          </m.div>
          <m.div variants={pop}>
            <Button className="group" asChild>
              <Link
                href="https://t.me/jobalert0_bot"
                target="_blank"
                rel="noopener noreferrer"
              >
                Get Started
                <ArrowRightIcon className="transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </Button>
          </m.div>
        </m.div>
      </m.section>

      {/* Section 8 - Footer */}
      <m.section
        className="p-8 md:px-24 w-full border-y bg-secondary/10"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        <m.div className="flex justify-between items-center" variants={stagger}>
          <m.span variants={fadeUp}>
            © 2025 JobAlert. Semua hak dilindungi.
          </m.span>
          <m.div className="flex items-center gap-8" variants={stagger}>
            <m.span whileHover={{ y: -2 }} variants={fadeUp}>
              <SiInstagram />
            </m.span>
            <m.span whileHover={{ y: -2 }} variants={fadeUp}>
              <SiGithub />
            </m.span>
          </m.div>
        </m.div>
      </m.section>
    </div>
  );
}
