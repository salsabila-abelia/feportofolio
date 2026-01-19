import Link from "next/link";

const Header = () => {
  return (
    <header className=" sticky top-0 z-50 bg-pink-300/60 backdrop-blur-md text-pink-900 py-4">
      <nav
        className="container mx-auto flex flex-col sm:flex-row
  justify-between items-center px-6 gap-4"
      >
        <Link href="/" className="text-2xl font-bold">
          ✿ Portofolio
        </Link>

        {/* MENU */}
        <ul className="flex gap-6">
          {["Home", "Portofolio", "Blog", "Sertifikat", "Contact"].map(
            (item) => (
              <li key={item}>
                <Link
                  href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                  className="
                  px-2 py-2 rounded-full
                  text-lg font-medium text-pink-700
                  transition-all duration-300 ease-out
                  hover:bg-white hover:shadow-lg
                  hover:text-pink-500
                  hover:scale-105
                  active:scale-95
                "
                >
                  {item}
                </Link>
              </li>
            ),
          )}
        </ul>
      </nav>
    </header>
  );
};

export default Header;
