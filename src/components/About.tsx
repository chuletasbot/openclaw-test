export default function About() {
  return (
    <section id="about" className="py-24 px-6">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-2 text-sm font-medium uppercase tracking-widest text-brand">
          Sobre mí
        </h2>
        <h3 className="mb-8 text-3xl font-bold sm:text-4xl">
          Tecnología, liderazgo &amp; contenido
        </h3>
        <div className="space-y-5 text-gray-400 leading-relaxed">
          <p>
            Soy <strong className="text-white">Eduardo Aguad</strong>, CTO en{" "}
            <strong className="text-white">MEAT</strong> donde lidero el equipo
            de ingeniería construyendo productos que escalan. Me apasiona la
            intersección entre desarrollo de software, inteligencia artificial y
            la creación de contenido técnico.
          </p>
          <p>
            Escribo regularmente en{" "}
            <a
              href="https://blog.aguad.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand hover:underline"
            >
              blog.aguad.dev
            </a>{" "}
            sobre Python, MySQL, Langchain, Ollama y herramientas de AI.
            Comparto lo que aprendo para que otros puedan avanzar más rápido.
          </p>
          <p>
            Cuando no estoy programando, estoy explorando las últimas novedades
            en modelos de lenguaje, automatización y DevOps.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {[
            { label: "Python", icon: "🐍" },
            { label: "AI / LLMs", icon: "🤖" },
            { label: "Langchain", icon: "🔗" },
            { label: "DevOps", icon: "⚙️" },
          ].map((s) => (
            <div
              key={s.label}
              className="rounded-xl border border-gray-800 bg-gray-900/50 p-5 text-center transition hover:border-brand/50"
            >
              <span className="text-3xl">{s.icon}</span>
              <p className="mt-2 text-sm font-medium text-gray-300">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
