export default function LargeComponent() {
  return (
    <section className="rounded-md border border-emerald-200 bg-emerald-50 p-5 text-emerald-950">
      <p className="text-sm font-semibold uppercase tracking-[0.12em] text-emerald-700">
        Lazy loading activo
      </p>
      <h2 className="mt-2 text-2xl font-semibold">Componente cargado bajo demanda</h2>
      <p className="mt-3 text-sm leading-6 text-emerald-900">
        Este bloque se carga con next/dynamic para reducir el JavaScript inicial
        de la pagina principal.
      </p>
    </section>
  );
}
