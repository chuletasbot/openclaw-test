export default function Footer() {
  return (
    <footer className="border-t border-gray-800 py-8 px-6">
      <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} Eduardo Aguad. Todos los derechos
          reservados.
        </p>
        <div className="flex gap-6 text-sm text-gray-500">
          <a
            href="https://blog.aguad.dev"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition"
          >
            Blog
          </a>
          <a
            href="https://t.me/eaguad"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition"
          >
            Telegram
          </a>
        </div>
      </div>
    </footer>
  );
}
