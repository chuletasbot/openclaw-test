const posts = [
  {
    title: "Primeros pasos con Langchain y Python",
    desc: "Una guía práctica para construir cadenas de procesamiento con LLMs usando Langchain.",
    tag: "Langchain",
  },
  {
    title: "Ollama: modelos de AI en tu máquina local",
    desc: "Cómo correr modelos de lenguaje localmente sin depender de APIs externas.",
    tag: "AI",
  },
  {
    title: "Optimización de queries en MySQL",
    desc: "Técnicas avanzadas para mejorar el rendimiento de tus consultas SQL.",
    tag: "MySQL",
  },
  {
    title: "Automatización con Python y scripting",
    desc: "Scripts útiles para automatizar tareas repetitivas en tu día a día.",
    tag: "Python",
  },
];

export default function Blog() {
  return (
    <section id="blog" className="py-24 px-6 bg-gray-900/30">
      <div className="mx-auto max-w-3xl">
        <h2 className="mb-2 text-sm font-medium uppercase tracking-widest text-brand">
          Blog
        </h2>
        <h3 className="mb-10 text-3xl font-bold sm:text-4xl">
          Últimos posts
        </h3>

        <div className="grid gap-6 sm:grid-cols-2">
          {posts.map((p) => (
            <a
              key={p.title}
              href="https://blog.aguad.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl border border-gray-800 bg-gray-950 p-6 transition hover:border-brand/50"
            >
              <span className="mb-3 inline-block rounded-full bg-brand/10 px-3 py-1 text-xs font-medium text-brand">
                {p.tag}
              </span>
              <h4 className="mb-2 text-lg font-semibold text-white group-hover:text-brand transition">
                {p.title}
              </h4>
              <p className="text-sm text-gray-500">{p.desc}</p>
            </a>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href="https://blog.aguad.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-brand hover:underline"
          >
            Ver todos los posts →
          </a>
        </div>
      </div>
    </section>
  );
}
