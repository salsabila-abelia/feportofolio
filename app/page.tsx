"use client";

import Image from "next/image";
import { Typewriter } from "react-simple-typewriter";

export default function Home() {
  return (
    <div className="min-h-screen flex justify-center items-center bg-pink-100">
      <main
        className="bg-white rounded-3xl shadow-lg max-w-4xl w-full p-12
  mt-5
  transition-all duration-500 hover:shadow-2xl hover:-translate-y-1"
      >
        {/* PROFILE */}
        <section className="flex items-center gap-8">
          <Image
            src="/fotoaku.jpeg"
            alt="Foto saya"
            width={260}
            height={260}
            className="rounded-full border-4 border-pink-300 transition duration-300 hover:scale-105 shadow-[0_0_30px_rgba(255,182,193,0.6)]"
          />

          <div>
            <h1 className="text-4xl font-bold text-pink-700">
              <Typewriter
                words={["Hi, I’m Salsabila Abelia Yocelyn ! 🌸"]}
                typeSpeed={80}
                deleteSpeed={50}
                delaySpeed={2000}
                cursor
                cursorStyle="|"
              />
            </h1>
            <p className="mt-2 text-pink-600 font-medium">
              Student of Software Engineering (RPL)
            </p>
          </div>
        </section>

        {/* ABOUT */}
        <section className="mt-12">
          <h2 className="text-2xl font-semibold text-rose-800 mb-4">
            About Me
          </h2>

          <p className="leading-relaxed text-rose-900">
            My name is <strong>Cece</strong>, I am a 16-year-old student from
            <strong> SMK Telkom Malang</strong>, currently in class XI majoring
            in Software Engineering (RPL).
          </p>

          <p className="mt-4 leading-relaxed text-rose-900">
            I am currently focusing on learning{" "}
            <strong>Front-End Development</strong>, especially using{" "}
            <strong>Next.js</strong> and <strong>Tailwind CSS</strong>. I have
            already mastered <strong>Back-End fundamentals</strong> and enjoy
            building structured, clean, and aesthetic web applications.
          </p>

          <p className="mt-4 text-rose-900">
            📍 Address: Jl. Mawar Indah No. 21, London
          </p>
        </section>

        <section
          id="contact"
          className="mt-40 px-20 py-24 bg-gradient-to-b from-pink-100 to-pink-200 rounded-t-[4rem]"
        >
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-pink-700 mb-4">
              Contact Me 💌
            </h2>

            <p className="text-pink-500 mb-10">
              Feel free to reach out to me for collaboration, projects, or just
              to say hi!
            </p>

            {/* CARD */}
            <div className="bg-white rounded-3xl p-10 shadow-[0_20px_50px_rgba(255,182,193,0.4)]">
              <div className="space-y-4 text-pink-700 text-lg">
                <p>
                  <span className="font-semibold">Name:</span> Salsabila Abelia
                  Yocelyn
                </p>

                <p>
                  <span className="font-semibold">Email:</span>{" "}
                  salsabila@gmail.com
                </p>

                <p>
                  <span className="font-semibold">School:</span> SMK Telkom
                  Malang
                </p>

                <p>
                  <span className="font-semibold">Major:</span> RPL (Software
                  Engineering)
                </p>
              </div>

              {/* BUTTON */}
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
          </div>
        </section>
      </main>
    </div>
  );
}
