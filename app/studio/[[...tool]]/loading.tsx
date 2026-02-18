'use client'

export default function StudioLoading() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-[#1a1f1e]">
      <div className="text-center">
        <div className="w-16 h-16 border-4 border-[#7fc8a9] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-[#7fc8a9] text-xl font-[family-name:var(--font-orbitron)]">
          Loading Studio...
        </p>
      </div>
    </div>
  )
}

