import type { Metadata } from "next";
import LoVividoClient from "@/components/LoVividoClient";

export const metadata: Metadata = {
  title: "Lo Vivido | EXPO LOGÍSTICA · CLN · 2026",
  description:
    "Revive los mejores momentos de EXPO LOGÍSTICA · CLN · 2026 bajo los pilares Aprender, Conectar y Compartir: video oficial y galería fotográfica.",
  openGraph: {
    title: "Así vivimos EXPO LOGÍSTICA · CLN · 2026",
    description:
      "Video resumen oficial y álbum fotográfico de Aprender, Conectar y Compartir en DoubleTree by Hilton Managua.",
    images: [
      {
        url: "/evento/aprender/aprender-05.webp",
        width: 1600,
        height: 1067,
        alt: "EXPO LOGÍSTICA · CLN · 2026",
      },
    ],
  },
};

export default function LoVividoPage() {
  return <LoVividoClient />;
}
