import React from "react";
import { Link, useLocation } from "react-router-dom";

const Navigation = () => {
  const { pathname } = useLocation();

  const navItems = [
    { label: "Главная", href: "/", match: pathname === "/" },
    {
        label: "Каталог",
        href: "/catalog",
        match: pathname.startsWith("/catalog"),
    },
    { label: "Создать", href: "/product/create", match: pathname === "/product/create" },
  ];

  return (
    <nav aria-label="Основная навигация">
      <ul className="flex gap-8">
        {navItems.map(({ label, href, match }) => (
          <li key={label}>
            <Link
              to={href}
              className={`
                px-3 py-2 rounded-md text-sm font-medium transition-colors
                focus:outline-none focus:ring-2 focus:ring-blue-500
                ${
                  match
                    ? "bg-blue-100 text-blue-700"
                    : "text-gray-700 hover:text-blue-600 hover:bg-gray-100"
                }
              `}
              aria-current={match ? "page" : undefined}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Navigation;
