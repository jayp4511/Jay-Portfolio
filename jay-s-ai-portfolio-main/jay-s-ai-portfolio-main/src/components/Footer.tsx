export default function Footer() {
  return (
    <footer className="py-8 px-4 border-t border-border text-center">
      <p className="text-muted-foreground text-sm">
        © {new Date().getFullYear()} Jay Goswami. All rights reserved.
      </p>
      <p className="text-muted-foreground/60 text-xs mt-1">
        Built with React, Tailwind CSS & D3.js
      </p>
    </footer>
  );
}
