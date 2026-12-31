import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import Navbar from "./navbar";
import Footer from "../footer/footer";
import ScrollToTop from "../ScrollToTop/ScrollToTop";

const sectionTops = {};
const originalScrollIntoView = Element.prototype.scrollIntoView;
const originalScrollTo = window.scrollTo;
const originalMatchMedia = window.matchMedia;

const Location = () => {
  const { pathname, hash } = useLocation();
  return <div data-testid="location">{pathname}{hash}</div>;
};

const renderNavigation = (path) => render(
  <MemoryRouter initialEntries={[path]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
    <ScrollToTop />
    <Navbar />
    <Location />
    <Routes>
      <Route path="/" element={["home", "about", "experience", "projects", "contact"].map((id) => <section id={id} key={id}>{id}</section>)} />
      <Route path="/blog/:slug?" element={<div>Blog page</div>} />
    </Routes>
    <Footer />
  </MemoryRouter>
);

beforeEach(() => {
  localStorage.clear();
  document.documentElement.classList.remove("dark");
  Object.assign(sectionTops, { home: 0, about: 1000, experience: 2000, projects: 3000, contact: 4000 });
  window.matchMedia = jest.fn().mockReturnValue({ matches: false });
  window.scrollTo = jest.fn();
  Element.prototype.scrollIntoView = jest.fn();
  jest.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function () {
    return { top: sectionTops[this.id] ?? 0 };
  });
});

afterEach(() => {
  jest.restoreAllMocks();
  Element.prototype.scrollIntoView = originalScrollIntoView;
  window.scrollTo = originalScrollTo;
  window.matchMedia = originalMatchMedia;
  localStorage.clear();
  document.documentElement.classList.remove("dark");
});

test("navigates from another page to shareable anchors and scrolls on repeated clicks", () => {
  renderNavigation("/blog");

  const about = screen.getAllByRole("link", { name: "About" })[0];
  expect(about.getAttribute("href")).toBe("/#about");
  fireEvent.click(about);
  expect(screen.getByTestId("location").textContent).toBe("/#about");
  expect(Element.prototype.scrollIntoView).toHaveBeenCalledTimes(1);
  expect(Element.prototype.scrollIntoView.mock.instances[0].id).toBe("about");

  fireEvent.click(screen.getAllByRole("link", { name: "About" })[0]);
  expect(Element.prototype.scrollIntoView).toHaveBeenCalledTimes(2);
  fireEvent.click(screen.getAllByRole("link", { name: "Contact" })[2]);
  expect(screen.getByTestId("location").textContent).toBe("/#contact");
  expect(Element.prototype.scrollIntoView.mock.instances[2].id).toBe("contact");
});

test("updates the active navigation item as the visible section changes", () => {
  renderNavigation("/");
  expect(screen.getAllByRole("link", { name: "Home" })[0].getAttribute("aria-current")).toBe("page");

  sectionTops.about = -800;
  sectionTops.experience = 50;
  fireEvent.scroll(window);
  expect(screen.getAllByRole("link", { name: "Skills" })[0].getAttribute("aria-current")).toBe("location");
  expect(screen.getAllByRole("link", { name: "Home" })[0].hasAttribute("aria-current")).toBe(false);

  sectionTops.projects = 50;
  fireEvent.scroll(window);
  expect(screen.getAllByRole("link", { name: "Skills" })[0].hasAttribute("aria-current")).toBe(false);
  sectionTops.contact = 50;
  fireEvent.scroll(window);
  expect(screen.getAllByRole("link", { name: "Contact" })[0].getAttribute("aria-current")).toBe("location");
});

test("opens a shared anchor directly", () => {
  renderNavigation("/#experience");
  expect(Element.prototype.scrollIntoView.mock.instances[0].id).toBe("experience");
  expect(window.scrollTo).not.toHaveBeenCalled();
});

test("links to the blog from the navigation and footer and marks the blog active on an article", () => {
  renderNavigation("/blog/latest-note");

  const menuLinks = within(screen.getByRole("banner")).getAllByRole("link", { name: "Blog" });
  for (const link of menuLinks) {
    expect(link.getAttribute("href")).toBe("/blog");
    expect(link.getAttribute("aria-current")).toBe("page");
  }
  const footerLink = within(screen.getByRole("contentinfo")).getByRole("link", { name: "Blog" });
  expect(footerLink.getAttribute("href")).toBe("/blog");
});

test("defaults to light even when the system prefers dark, and saves theme changes", () => {
  window.matchMedia.mockReturnValue({ matches: true });
  renderNavigation("/blog");

  expect(document.documentElement.classList.contains("dark")).toBe(false);
  fireEvent.click(screen.getByRole("button", { name: "Toggle dark mode" }));
  expect(document.documentElement.classList.contains("dark")).toBe(true);
  expect(localStorage.getItem("theme")).toBe("dark");
  fireEvent.click(screen.getByRole("button", { name: "Toggle dark mode" }));
  expect(document.documentElement.classList.contains("dark")).toBe(false);
  expect(localStorage.getItem("theme")).toBe("light");
});

test("restores a saved dark theme", () => {
  localStorage.setItem("theme", "dark");
  renderNavigation("/blog");
  expect(document.documentElement.classList.contains("dark")).toBe(true);
});
