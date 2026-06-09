import Link from 'next/link';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#F8FAFC] px-4">
      <main className="flex flex-col items-center text-center">
        <h1 className="text-5xl font-bold text-[#0F172A] tracking-tight">
          My SkillUp Tasks
        </h1>
        <p className="mt-4 max-w-md text-lg text-[#64748B]">
          Platform pengembangan diri untuk mencatat dan mengelola skill yang
          sedang kamu pelajari.
        </p>
        <div className="mt-10 flex gap-4">
          <Link
            href="/login"
            className="rounded-lg bg-[#2563EB] px-8 py-3 font-medium text-white transition-colors hover:bg-[#1D4ED8]"
          >
            Masuk
          </Link>
          <Link
            href="/register"
            className="rounded-lg border border-[#E2E8F0] bg-white px-8 py-3 font-medium text-[#0F172A] transition-colors hover:bg-[#F8FAFC]"
          >
            Daftar
          </Link>
        </div>
      </main>
    </div>
  );
}
