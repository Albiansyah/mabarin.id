// app/dashboard/layout.tsx
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-[#07070d] text-white">
      {/* Sidebar atau Navbar Dashboard lo bisa ditaruh di sini nanti */}
      <main>
        {children}
      </main>
    </div>
  )
}