import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import NewsletterPage from "./newsletter";

jest.mock("./articles.json", () => [
  {
    slug: "first-note",
    title: "First note",
    date: "2026-12-01",
    summary: "An older article",
    thumbnail: { src: "/newsletter/first.webp", alt: "First illustration" },
    sections: [{ paragraphs: ["An older paragraph."] }],
    sources: [],
  },
  {
    slug: "latest-note",
    title: "Latest note",
    date: "2026-12-20",
    summary: "A short preview",
    thumbnail: { src: "/newsletter/latest.webp", alt: "A diagram of the project" },
    sections: [{ heading: "What I learned", paragraphs: ["An article paragraph."] }],
    sources: [{ label: "React documentation", url: "https://react.dev/" }],
  },
]);

const renderNewsletter = (path) => render(
  <MemoryRouter initialEntries={[path]} future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
    <Routes>
      <Route path="/newsletter/:slug?" element={<NewsletterPage />} />
    </Routes>
  </MemoryRouter>
);

test("lists articles newest first and opens a complete article", () => {
  renderNewsletter("/newsletter");

  expect(screen.getAllByRole("heading", { level: 2 }).map((heading) => heading.textContent))
    .toEqual(["Latest note", "First note"]);
  expect(screen.getByText("A short preview")).toBeTruthy();
  expect(screen.getAllByText("1 min de lecture")).toHaveLength(2);

  fireEvent.click(screen.getByText("A short preview"));

  expect(screen.getByRole("heading", { level: 1, name: "Latest note" })).toBeTruthy();
  expect(screen.getByRole("img", { name: "A diagram of the project" }).getAttribute("src"))
    .toBe("/newsletter/latest.webp");
  expect(screen.getByText("An article paragraph.")).toBeTruthy();
  expect(screen.getByRole("link", { name: "React documentation" }).getAttribute("href"))
    .toBe("https://react.dev/");
});

test("opens an article when its preview image is clicked", () => {
  renderNewsletter("/newsletter");

  const card = screen.getByRole("link", { name: "Latest note" });
  fireEvent.click(card.querySelector("img"));
  expect(screen.getByRole("heading", { level: 1, name: "Latest note" })).toBeTruthy();
});

test("opens an article with the keyboard", () => {
  renderNewsletter("/newsletter");

  userEvent.tab();
  expect(document.activeElement).toBe(screen.getByRole("link", { name: "Latest note" }));
  userEvent.keyboard("{Enter}");
  expect(screen.getByRole("heading", { level: 1, name: "Latest note" })).toBeTruthy();
});

test("provides a way back to the list for an unknown article URL", () => {
  renderNewsletter("/newsletter/missing");

  expect(screen.getByRole("heading", { name: "Article not found" })).toBeTruthy();
  fireEvent.click(screen.getByRole("link", { name: "Back to Newsletter" }));
  expect(screen.getByRole("heading", { level: 1, name: "Newsletter" })).toBeTruthy();
});
