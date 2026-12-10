import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import ProjectGallery from "./ProjectGallery";

test("shows each image linked to its project", () => {
  const projects = [
    { title: "First project", image: "first.jpg", alt: "First image", year: 2022, path: "/projects/first" },
    { title: "Second project", image: "second.jpg", alt: "Second image", year: 2026, path: "/projects/second" },
    { title: "Third project", image: "third.jpg", alt: "Third image", year: 2026, path: "/projects/third" }
  ];
  render(<MemoryRouter><ProjectGallery projects={projects} /></MemoryRouter>);

  expect(screen.getByAltText("First image").closest("a").getAttribute("href")).toBe("/projects/first");
  expect(screen.getByAltText("Second image").closest("a").getAttribute("href")).toBe("/projects/second");
  expect(screen.getAllByRole("link").map((link) => link.textContent)).toEqual([
    "Second project", "Third project", "First project"
  ]);
  expect(projects[0].title).toBe("First project");
  expect(screen.queryByRole("button")).toBeNull();
});

test("renders nothing for an empty list", () => {
  const { container } = render(<MemoryRouter><ProjectGallery projects={[]} /></MemoryRouter>);
  expect(container.firstChild).toBeNull();
});
