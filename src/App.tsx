// React
import { useState } from "react";
// React-Router
import { BrowserRouter, Route, Routes, NavLink, Link } from "react-router";
// Data
import { PROJECTS } from "./projects";
// Components
import { HomePage } from "./pages/HomePage";
// Icons
import { GiHamburgerMenu } from "react-icons/gi";

function NotFoundPage() {
  return (
    <section className="ml-30 text-center p-3">
      <h1 className="text-4xl">Page not Found</h1>
      <p className="my-5">That route does not exist in this project hub :|</p>
      <Link
        to="/"
        className="underline decoration-2 decoration-orange-400 hover:no-underline"
      >
        Back to all projects
      </Link>
    </section>
  );
}
// FC
function App() {
  const [isHideMenu, setIsHideMenu] = useState<boolean>(false);
  const handleHideMenu = (): void => {
    setIsHideMenu((prevVal) => !prevVal);
  };
  // set class for Active Link
  const navLinkClass = ({ isActive }: { isActive: boolean }): string => {
    return `mt-4 w-fit transition-colors ${isActive ? `text-red-400 font-bold` : `text-slate-300 hover:text-white`}`;
  };

  return (
    <>
      <BrowserRouter>
        <section className={`${isHideMenu ? `ml-15` : `ml-60`} transition-all`}>
          <header
            className={`${isHideMenu ? `-translate-x-45` : ``} transition-all fixed bg-slate-800 w-60 h-full p-5 top-0 left-0`}
          >
            <div className="flex items-center justify-between mb-5">
              <h1 className="text-xl">Projects</h1>
              <button
                aria-label="Open sidebar"
                aria-expanded={!isHideMenu}
                onClick={handleHideMenu}
              >
                <GiHamburgerMenu
                  aria-hidden="true"
                  className="text-2xl cursor-pointer text-slate-400 hover:text-slate-100"
                />
              </button>
            </div>
            <nav className="flex flex-col">
              <NavLink to="/" end className="w-fit">
                Home
              </NavLink>

              {PROJECTS.map((project) => (
                <NavLink
                  key={project.slug}
                  to={project.path}
                  className={navLinkClass}
                >
                  {project.title}
                </NavLink>
              ))}
            </nav>
          </header>
          <main className={`${isHideMenu ? `` : ``} `}>
            <Routes>
              <Route path="/" element={<HomePage />} />

              {PROJECTS.map(({ slug, path, Component }) => {
                return <Route key={slug} path={path} element={<Component />} />;
              })}
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
        </section>
      </BrowserRouter>
    </>
  );
}

export default App;
