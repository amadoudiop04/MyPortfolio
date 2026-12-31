import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import BlogPage from "./newsletter";

jest.mock("./articles.json", () => [
  {
    slug: "first-note",
    title: "First note",
    date: "2026-12-01",
    summary: "An older article",
    thumbnail: { src: "/newsletter/first.webp", alt: "First illustration" },
    sections: [{ paragraphs: [{ text: "An older paragraph." }] }],
  },
  {
    slug: "latest-note",
    title: "Latest note",
    date: "2026-12-20",
    summary: "A short preview",
    thumbnail: { src: "/newsletter/latest.webp", alt: "A diagram of the project" },
    sections: [{
      heading: "What I learned",
      paragraphs: [
        { text: "An article paragraph.", sources: [{ label: "React documentation", url: "https://react.dev/" }] },
        { text: "A paragraph without sources." },
        { text: "Another article paragraph.", sources: [{ label: "MDN", url: "https://developer.mozilla.org/" }] },
      ],
    }],
  },
]);

const renderBlog = (path) => render(
  <MemoryRouter initialEntries={[path]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
    <Routes>
      <Route path="/blog/:slug?" element={<BlogPage />} />
    </Routes>
  </MemoryRouter>
);

test("lists articles newest first and opens a complete article", () => {
  renderBlog("/blog");

  expect(screen.getByRole("heading", { level: 1, name: "Blog" })).toBeTruthy();
  expect(screen.getAllByRole("heading", { level: 2 }).map((heading) => heading.textContent))
    .toEqual(["Latest note", "First note"]);
  expect(screen.getByText("A short preview")).toBeTruthy();
  expect(screen.getAllByText("1 min de lecture")).toHaveLength(2);

  fireEvent.click(screen.getByText("A short preview"));

  expect(screen.getByRole("heading", { level: 1, name: "Latest note" })).toBeTruthy();
  expect(screen.getByRole("img", { name: "A diagram of the project" }).getAttribute("src"))
    .toBe("/newsletter/latest.webp");
});

test("shows each source only below its corresponding paragraph", () => {
  renderBlog("/blog/latest-note");

  const reactSources = screen.getByText("An article paragraph.").nextElementSibling;
  expect(within(reactSources).getByRole("link", { name: "React documentation" }).getAttribute("href"))
    .toBe("https://react.dev/");
  const mdnSources = screen.getByText("Another article paragraph.").nextElementSibling;
  expect(within(mdnSources).getByRole("link", { name: "MDN" }).getAttribute("href"))
    .toBe("https://developer.mozilla.org/");
  expect(screen.getByText("A paragraph without sources.").nextElementSibling).toBeNull();
  expect(screen.getAllByText("Sources")).toHaveLength(2);
  expect(screen.getAllByRole("link", { name: /React documentation|MDN/ })).toHaveLength(2);
});

test("opens an article when its preview image is clicked", () => {
  renderBlog("/blog");

  const card = screen.getByRole("link", { name: "Latest note" });
  expect(card.getAttribute("href")).toBe("/blog/latest-note");
  fireEvent.click(card.querySelector("img"));
  expect(screen.getByRole("heading", { level: 1, name: "Latest note" })).toBeTruthy();
});

test("opens an article with the keyboard", () => {
  renderBlog("/blog");

  userEvent.tab();
  expect(document.activeElement).toBe(screen.getByRole("link", { name: "Latest note" }));
  userEvent.keyboard("{Enter}");
  expect(screen.getByRole("heading", { level: 1, name: "Latest note" })).toBeTruthy();
});

test("provides a way back to the list for an unknown article URL", () => {
  renderBlog("/blog/missing");

  expect(screen.getByRole("heading", { name: "Article not found" })).toBeTruthy();
  fireEvent.click(screen.getByRole("link", { name: "Back to Blog" }));
  expect(screen.getByRole("heading", { level: 1, name: "Blog" })).toBeTruthy();
});
