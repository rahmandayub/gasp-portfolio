import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t-[3px] border-black bg-black text-white">
      <div className="max-w-6xl mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="font-mono text-sm">
          &copy; {new Date().getFullYear()} Gasp Portfolio
        </p>
        <div className="flex gap-6">
          <Link href="https://github.com" className="text-sm hover:text-yellow transition-colors duration-150" target="_blank" rel="noopener noreferrer">
            GitHub
          </Link>
          <Link href="https://linkedin.com" className="text-sm hover:text-yellow transition-colors duration-150" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </Link>
          <Link href="mailto:hello@example.com" className="text-sm hover:text-yellow transition-colors duration-150">
            Email
          </Link>
        </div>
      </div>
    </footer>
  );
}
