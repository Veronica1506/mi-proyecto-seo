"use client";

import dynamic from "next/dynamic";

const LargeComponent = dynamic(() => import("./LargeComponent"), {
  ssr: false,
  loading: () => (
    <div className="rounded-md border border-zinc-200 bg-white p-5 text-sm text-zinc-600">
      Cargando modulo optimizado...
    </div>
  ),
});

export default function DynamicFeature() {
  return <LargeComponent />;
}
