import { Book } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 mt-12 shadow-inner">
      <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Logo / Project Name */}
        <div className="flex items-center gap-2 text-white font-bold text-2xl mb-4 md:mb-0">
          <Book size={28} className="text-green-400" />
          <span>Library Management</span>
        </div>

        {/* Links */}
        <div className="flex flex-wrap gap-6 text-gray-400 text-sm justify-center">
          <a href="/books" className="hover:text-white transition-colors">
            All Books
          </a>
          <a href="/create-book" className="hover:text-white transition-colors">
            Add Book
          </a>
          <a
            href="/borrow-summary"
            className="hover:text-white transition-colors"
          >
            Borrow Summary
          </a>
        </div>

        {/* Credits */}
        <div className="text-gray-400 text-sm text-center md:text-right mt-4 md:mt-0">
          &copy; {new Date().getFullYear()} Built with ❤️ by Biplob Sordar
        </div>
      </div>
    </footer>
  );
};

export default Footer;
