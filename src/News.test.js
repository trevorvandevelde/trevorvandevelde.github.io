import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import News from "./News";

test("news entries show the date first and location last", () => {
  render(<News />);
  const items = document.querySelectorAll(".news-item p");
  items.forEach((item) => {
    expect(item.textContent).toMatch(/^\d{4}\/\d{2}\/\d{2}: .+ ?— [^—]+$/);
  });
  expect(items[0].textContent).toMatch(/^2026\/10\/27: .+ — Montreal, Canada$/);
  expect(items[1].textContent).toMatch(/^2026\/08\/30:/);
  expect(items[2].textContent).toMatch(/^2026\/03\/21:/);
  expect(items[items.length - 1].textContent).toMatch(/^2022\/04\/30:/);
  expect(items[items.length - 1].textContent).toContain("— Hanover, NH");
});

test("news entries with images show the image instead of the website preview", () => {
  render(<News />);
  const links = screen.getAllByRole("link");
  expect(screen.getByRole("link", { name: /MUTEK 2026/ }).getAttribute("href"))
    .toBe("https://montreal.mutek.org/en/shows/2026/play-2");
  expect(links.some((link) => link.getAttribute("href") === "/")).toBe(false);

  const item = links[0].closest(".news-item");
  expect(screen.queryByAltText("COCKPIT performance")).toBeNull();
  fireEvent.mouseEnter(item);
  expect(within(item).getByAltText("COCKPIT performance").closest(".news-preview-image")).toBeTruthy();
  expect(within(item).queryByTitle("Event website preview")).toBeNull();
  fireEvent.mouseLeave(item);
  expect(screen.queryByAltText("COCKPIT performance")).toBeNull();

  fireEvent.focus(links[0]);
  expect(within(item).getByAltText("COCKPIT performance")).toBeTruthy();
  fireEvent.blur(links[0]);
  expect(screen.queryByAltText("COCKPIT performance")).toBeNull();
});

test("news entries without images retain website previews", () => {
  render(<News />);
  const link = screen.getByRole("link", { name: /Mizzou New Music Festival/ });
  const item = link.closest(".news-item");
  fireEvent.mouseEnter(item);
  expect(within(item).getByTitle("Event website preview").getAttribute("src"))
    .toBe(link.getAttribute("href"));
});

test("news entries with images show previews even without a destination", () => {
  render(<News />);
  const text = screen.getByText(/Locus Collective/);
  const item = text.closest(".news-item");
  expect(item.querySelector("a")).toBeNull();
  fireEvent.mouseEnter(item);
  expect(within(item).getByAltText("Locus Ensemble performance")).toBeTruthy();
  fireEvent.mouseLeave(item);
  expect(text.tabIndex).toBe(0);
  fireEvent.focus(text);
  expect(within(item).getByAltText("Locus Ensemble performance")).toBeTruthy();
});

test("news entries without an image or destination do not show previews", () => {
  render(<News />);
  const text = screen.getByText(/i eat electric sheep/).closest("span");
  const item = text.closest(".news-item");
  expect(item.querySelector("a")).toBeNull();
  fireEvent.mouseEnter(item);
  expect(item.querySelector(".news-preview")).toBeNull();
  expect(text.tabIndex).toBe(-1);
});

test("positions a bottom-of-page preview above its link and updates after an image loads", () => {
  const bounds = jest.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function () {
    if (this.classList.contains("news-item")) {
      return { top: 700, bottom: 740, left: 100, width: 300, height: 40 };
    }
    return { top: 0, bottom: 200, left: 0, width: 250, height: 200 };
  });
  try {
    render(<News />);
    const item = screen.getAllByRole("link")[0].closest(".news-item");
    fireEvent.mouseEnter(item);
    const image = within(item).getByAltText("COCKPIT performance");
    expect(image.style.top).toBe("500px");
    expect(Number.parseFloat(image.style.left)).toBeGreaterThanOrEqual(100);
    expect(Number.parseFloat(image.style.left)).toBeLessThanOrEqual(150);
    Object.defineProperty(image, "naturalWidth", { configurable: true, value: 100 });
    Object.defineProperty(image, "naturalHeight", { configurable: true, value: 50 });
    fireEvent.load(image);
    expect(image.style.width).toBe("320px");
    expect(image.style.top).toBe("500px");
  } finally {
    bounds.mockRestore();
  }
});

test("enlarges portrait previews without changing their proportions", () => {
  render(<News />);
  const item = screen.getAllByRole("link")[0].closest(".news-item");
  fireEvent.mouseEnter(item);
  const image = within(item).getByAltText("COCKPIT performance");
  Object.defineProperty(image, "naturalWidth", { configurable: true, value: 100 });
  Object.defineProperty(image, "naturalHeight", { configurable: true, value: 200 });
  fireEvent.load(image);
  expect(image.style.width).toBe("130px");
});

test("varies image placement while keeping previews inside the viewport", () => {
  const bounds = jest.spyOn(Element.prototype, "getBoundingClientRect").mockImplementation(function () {
    if (this.classList.contains("news-item")) {
      return { top: 100, bottom: 140, left: 100, width: 500, height: 40 };
    }
    return { top: 0, bottom: 200, left: 0, width: 250, height: 200 };
  });
  try {
    render(<News />);
    const items = screen.getAllByRole("link").slice(0, 2).map((link) => link.closest(".news-item"));
    fireEvent.mouseEnter(items[0]);
    const firstLeft = Number.parseFloat(within(items[0]).getByAltText("COCKPIT performance").style.left);
    fireEvent.mouseLeave(items[0]);
    fireEvent.mouseEnter(items[1]);
    const secondLeft = Number.parseFloat(within(items[1]).getByAltText("COCKPIT performance").style.left);
    expect(firstLeft).not.toBe(secondLeft);
    expect(firstLeft).toBeGreaterThanOrEqual(0);
    expect(secondLeft + 250).toBeLessThanOrEqual(window.innerWidth);
  } finally {
    bounds.mockRestore();
  }
});
