export default function ContactPage() {
  return (
    <main className="min-h-screen flex items-center justify-center from-pink-100 to-pink-200 px-6">
      <div className="bg-white rounded-3xl p-10 max-w-xl w-full text-center shadow-[0_20px_50px_rgba(255,182,193,0.4)]">
        <h1 className="text-4xl font-bold text-pink-700 mb-4">Contact Me 💌</h1>

        <p className="text-pink-500 mb-8">
          Feel free to reach out to me for collaboration or just to say hi!
        </p>

        <div className="space-y-4 text-pink-700 text-lg text-left">
          <p>
            <span className="font-semibold">Name:</span> Salsabila Abelia
            Yocelyn
          </p>
          <p>
            <span className="font-semibold">Email:</span> salsabila@gmail.com
          </p>
          <p>
            <span className="font-semibold">School:</span> SMK Telkom Malang
          </p>
          <p>
            <span className="font-semibold">Major:</span> RPL (Software
            Engineering)
          </p>
        </div>

        <a
          href="mailto:salsabila@gmail.com"
          className="
            inline-block mt-8
            px-8 py-3 rounded-full
            bg-pink-400 text-white
            font-semibold text-lg
            hover:bg-pink-500
            transition-all
            shadow-md
            hover:scale-105
          "
        >
          Send Message 💖
        </a>
      </div>
    </main>
  );
}
