export default function Welcome() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white text-gray-800 px-6">
      {/* Logo */}
      <img
        src="/images/logoYakes.jpg" 
        alt="Logo" 
        className="h-20 w-auto mb-6"
      />

      {/* Title */}
      <h1 className="text-5xl md:text-6xl font-extrabold text-red-600 mb-3 text-center">
        Data Mitra Yakes Telkom
      </h1>
      <h2 className="text-2xl md:text-3xl font-medium text-gray-700 mb-10 text-center">
        Regional Jawa Barat
      </h2>

      {/* Divider Accent */}
      <div className="w-32 h-2 bg-blue-300 rounded-full mb-12"></div>

      {/* Description */}
      <p className="text-lg md:text-xl text-center text-gray-600 leading-relaxed max-w-2xl mb-12">
        Sistem pendataan mitra Yakes Telkom untuk karyawan, 
        dengan tampilan sederhana, profesional, dan modern.
      </p>

      {/* Buttons */}
      <div className="flex space-x-6">
        <a
          href="/login"
          className="px-8 py-3 rounded-2xl bg-red-600 text-white text-lg font-semibold shadow-lg hover:bg-red-700 transition"
        >
          Login
        </a>
        <a
          href="/register"
          className="px-8 py-3 rounded-2xl bg-gray-200 text-gray-800 text-lg font-semibold shadow-lg hover:bg-gray-300 transition"
        >
          Register
        </a>
      </div>

      {/* Footer */}
      <footer className="absolute bottom-6 text-sm text-gray-400">
        © 2025 Yakes Telkom Regional Jabar
      </footer>
    </div>
  );
}
