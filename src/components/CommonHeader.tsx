/**
 * Common Header Component
 *
 * Shared navigation header used across all pages.
 */
import { useState } from "react";

interface CommonHeaderProps {
  activePage?: string;
}

export default function CommonHeader({
  activePage = "home",
}: CommonHeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    { href: "#/", label: "Home", key: "home" },
    { href: "#/news", label: "News", key: "news" },
    { href: "#/research", label: "Research", key: "research" },
    { href: "#/team", label: "Team", key: "team" },
    { href: "#/pubs", label: "Pubs", key: "pubs" },
    {
      href: "#/positions",
      label: "Open Positions",
      key: "positions",
    },
    {
      href: "#/new-member",
      label: "Member Form",
      key: "new-member",
    },
  ];

  const closeMobileMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <a
          href="#/"
          className="flex items-center space-x-2"
          onClick={closeMobileMenu}
          aria-label="Go to NIO-Lab homepage"
        >
          <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center transform hover:scale-105 transition-transform duration-200">
            <span className="text-white font-bold text-lg">NIO</span>
          </div>

          <span className="text-xl font-bold text-gray-900">
            NIO-Lab
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav
          className="hidden md:flex items-center gap-6"
          aria-label="Main navigation"
        >
          {navItems.map((item) => {
            const isActive = activePage === item.key;

            return (
              <a
                key={item.key}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`whitespace-nowrap transition-colors duration-200 hover:text-blue-600 ${
                  isActive
                    ? "text-blue-600 font-medium"
                    : "text-gray-600"
                } ${
                  item.key === "new-member"
                    ? "border border-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50"
                    : ""
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="md:hidden text-gray-600 hover:text-gray-900 transition-colors"
          onClick={() => setIsMenuOpen((previousState) => !previousState)}
          aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            {isMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div
            id="mobile-navigation"
            className="md:hidden absolute top-full left-0 right-0 bg-white shadow-lg border-t"
          >
            <nav
              className="container mx-auto px-4 py-4 space-y-2"
              aria-label="Mobile navigation"
            >
              {navItems.map((item) => {
                const isActive = activePage === item.key;

                return (
                  <a
                    key={item.key}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`block py-2 px-4 rounded-lg transition-colors duration-200 ${
                      isActive
                        ? "bg-blue-50 text-blue-600 font-medium"
                        : "text-gray-600 hover:bg-gray-50"
                    } ${
                      item.key === "new-member"
                        ? "border border-blue-600 text-blue-600"
                        : ""
                    }`}
                    onClick={closeMobileMenu}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}