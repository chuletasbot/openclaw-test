export default function Hero() {
  return (
    <section className="flex min-h-screen items-center justify-center px-6 pt-20">
      <div className="max-w-3xl text-center">
        <p className="mb-4 text-sm font-medium uppercase tracking-widest text-brand">
          CTO en MEAT · Tech Creator
        </p>
        <h1 className="mb-6 text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
          Eduardo Aguad
        </h1>
        <p className="mx-auto mb-10 max-w-xl text-lg text-gray-400">
          Construyo productos tecnológicos, comparto lo que aprendo sobre
          Python, AI, Langchain & Ollama, y ayudo a equipos a escalar.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="#blog"
            className="rounded-full bg-brand px-8 py-3 text-sm font-semibold text-white transition hover:bg-brand-dark"
          >
            Leer el blog
          </a>
          <a
            href="#contact"
            className="rounded-full border border-gray-700 px-8 py-3 text-sm font-semibold text-gray-300 transition hover:border-white hover:text-white"
          >
            Contacto
          </a>
        </div>
      </div>
    </section>
  );
}
