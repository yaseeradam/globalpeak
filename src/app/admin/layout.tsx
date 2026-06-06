export default function AdminLayout({ children }: { children: React.ReactNode }) {
  // Intentionally has no Navbar or Footer — admin has its own sidebar chrome
  return <>{children}</>;
}
