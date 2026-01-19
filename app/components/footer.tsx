export default function Footer() {
  return (
    <footer className="relative mt-32 overflow-hidden">
      <div className="absolute -top-20 left-0 w-full">
        <svg
          viewBox="0 0 1440 320"
          className="w-full h-24"
          preserveAspectRatio="none"
        >
          <path
            fill="#fbcfe8"
            d="M0,224L80,208C160,192,320,160,480,149.3C640,139,800,149,960,154.7C1120,160,1280,160,1360,160L1440,160L1440,0L0,0Z"
          />
        </svg>
      </div>

      {/* Footer content */}
      <div
        className="
          bg-gradient-to-b from-pink-200 to-pink-300
          text-rose-900
          text-center
          py-16
          px-6
        "
      >
        <p className="text-lg font-semibold tracking-wide">
          © {new Date().getFullYear()} Salsabila Abelia Yocelyn
        </p>

        <p className="text-sm text-rose-800 mt-2">
          SMK Telkom Malang • RPL • Frontend Developer ♡
        </p>

        <div className="mt-5 flex justify-center gap-4 text-xl">
          <span>🎀</span>
          <span>♡</span>
          <span>🎀</span>
        </div>
      </div>
    </footer>
  );
}
