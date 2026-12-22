"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { showcaseProjects } from "@/src/data/projects";
import { useLanguage } from "@/src/components/language/LanguageProvider";
import { useTheme } from "@/src/components/theme/ThemeProvider";
import { useEffect, useState } from "react";

const nomadgooImages = [
  "/projects/nomadgoo/NomadGOO_banner_divertido.png",
  "/projects/nomadgoo/01_inicio.png",
  "/projects/nomadgoo/02_categorias.png",
  "/projects/nomadgoo/03_trabalho.png",
  "/projects/nomadgoo/04_mudanca.png",
];

export default function WorkPreview() {
  const [nomadgooImageIndex, setNomadgooImageIndex] = useState(0);
  const { t } = useLanguage();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const fg = isDark ? "text-white" : "text-black";
  const fgSoft = isDark ? "text-neutral-400" : "text-[#616161]";

  useEffect(() => {
    const interval = window.setInterval(() => {
      setNomadgooImageIndex((current) => (current + 1) % nomadgooImages.length);
    }, 3500);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <section id="projects" className="w-full py-16 md:py-24 px-6 md:px-16 lg:px-24">
      <div className="max-w-[1400px] mx-auto flex flex-col gap-10 md:gap-16">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className={`text-3xl sm:text-4xl md:text-6xl font-medium tracking-tight ${fg}`}
          >
            {t("work.title")}
          </motion.h2>

          <p className={`max-w-xs text-xs font-light uppercase tracking-wider leading-relaxed ${fgSoft}`}>
            {t("work.subtitle")}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-10 md:gap-y-12">
          {showcaseProjects.map((project, index) => (
            <motion.a
              key={project.title}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: (index % 2) * 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-4 group cursor-pointer"
            >
              <div className="relative w-full aspect-[807/470] rounded-3xl overflow-hidden bg-neutral-200/40">
                {project.slug === "nomadgo" ? (
                  nomadgooImages.map((image, imageIndex) => (
                    <Image
                      key={image}
                      src={image}
                      alt={`${project.title} screenshot ${imageIndex + 1}`}
                      fill
                      priority={imageIndex === 0}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className={`object-cover transition-opacity duration-700 group-hover:scale-105 ${
                        imageIndex === nomadgooImageIndex ? "opacity-100" : "opacity-0"
                      }`}
                    />
                  ))
                ) : (
                  <Image
                    src={project.image!}
                    alt={project.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                )}
              </div>

              <div className="flex items-center gap-3">
                <span className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors flex-shrink-0 ${
                  isDark ? "border-white/20 group-hover:border-white" : "border-black/20 group-hover:border-black"
                }`}>
                  <ArrowUpRight className={`w-4 h-4 ${fg}`} />
                </span>
                <div className="min-w-0">
                  <h3 className={`text-lg sm:text-xl md:text-2xl font-medium ${fg}`}>
                    {project.title}
                  </h3>
                  {project.description && (
                    <p className={`text-xs sm:text-sm ${fgSoft}`}>{project.description}</p>
                  )}
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
