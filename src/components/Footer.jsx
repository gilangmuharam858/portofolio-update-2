function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="relative z-20 bg-[#0B0C0E] border-t border-white/10 px-6 md:px-12 py-8">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs mono text-[#F4F3EF]/50 uppercase tracking-widest">
        <span>© {new Date().getFullYear()} GILANG MUHARAM — ALL RIGHTS RESERVED</span>

        <button
          type="button"
          onClick={scrollToTop}
          className="text-[#F4F3EF]/70 hover:text-[#D97757] transition-colors cursor-pointer"
        >
          BACK TO TOP ↑
        </button>
      </div>
    </footer>
  )
}

export default Footer