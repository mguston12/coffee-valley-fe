import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Layout = ({ children }) => {
  const navigate = useNavigate();
  const today = new Date().toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="min-h-screen flex flex-col">
      <header>
        <div className="container mx-auto">
          <h2 className="text-2xl font-bold italic text-orange-900">
            Coffee Valley
          </h2>
          <h4 className="italic mb-5">
            Taste the love in every cup! <br /> One Alewife Center 3rd Floor{" "}
            <br /> Cambridge, MA 02140
          </h4>

          <nav className="flex items-center gap-40 text-white bg-orange-900 px-4 py-2 text-center">
            <Link to="/home">Home</Link>
            <Link to="/catalog">Catalog</Link>
            <Link disabled to="/distributors">Order Status</Link>
            <Link to="/distributors">Distributors</Link>
            <Link to="/distributors">Uploads</Link>
            <Link to="/">Logout</Link>
          </nav>
        </div>
      </header>

      <main className="flex-grow container mx-auto p-8">{children}</main>

      <footer className="p-4 border-t text-center">
        <p className="font-bold">Today's Date: March 21, 2002</p>
      </footer>
    </div>
  );
};

export default Layout;
