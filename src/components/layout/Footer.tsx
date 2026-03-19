export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8 text-center text-sm text-neutral-500">
      <p>© {new Date().getFullYear()} Diego. Construido con Next.js & Tailwind CSS.</p>
    </footer>
  );
}
