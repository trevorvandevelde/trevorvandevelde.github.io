import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import Home from "./Home";

jest.mock("react-command-palette/dist/themes/chrome-theme", () => ({}));
jest.mock("./content", () => ({
  projects: {
    "hacking-grains": { path: "/projects/hacking-grains" },
    "the-body-you-dream-of-is-your-own": { path: "/projects/the-body-you-dream-of-is-your-own" },
    COCKPIT: { path: "/projects/cockpit" },
    SUPERLUBRICITY: { path: "/projects/superlubricity" },
    "MARIONETTE(S)": { path: "/projects/marionettes" }
  }
}));
jest.mock("./commandUtils", () => ({
  commandCreator: () => [],
  getCommandsSource: () => ({})
}));
jest.mock("./sharedLayout", () => ({
  getLeftColStyle: () => ({}),
  getCommandPaletteStyle: () => ({}),
  normalizePath: path => path,
  SharedCommandPalette: () => null,
  SharedHeader: () => null,
  SharedContact: () => null
}));
jest.mock("./pictures/home/hackingGrains1.jpg", () => "hacking-grains.jpg");
jest.mock("./pictures/home/hackingGrains_Mahjong.jpeg", () => "mahjong.jpeg");
jest.mock("./pictures/home/LocusEnsemble2024.05.25-315.jpg", () => "superlubricity.jpg");
jest.mock("./pictures/home/MUTEK27_Jenn Mong-Trevor Van de Velde_Bruno Aïello-Destombes_DSC02823.jpg", () => "cockpit.jpg");
jest.mock("./pictures/home/bodypic.jpg", () => "bodypic.jpg");
jest.mock("./pictures/home/marionette.jpg", () => "marionette.jpg");

test("links the mahjong and body photos to their respective projects", () => {
  render(<MemoryRouter><Home /></MemoryRouter>);

  expect(screen.getByAltText("Hacking Grains performance with amplified rice").closest("a").getAttribute("href"))
    .toBe("/projects/hacking-grains");
  expect(screen.getByAltText("An eye on a television screen from the body you dream of is your own").closest("a").getAttribute("href"))
    .toBe("/projects/the-body-you-dream-of-is-your-own");
  expect(screen.getAllByText("Hacking Grains (2022)")).toHaveLength(1);
  expect(screen.getByAltText("Hacking Grains performance with amplified rice").closest("a").textContent).toBe("");
});

test("links the MARIONETTE(S) featured photo to its project", () => {
  render(<MemoryRouter><Home /></MemoryRouter>);
  const image = screen.getByAltText("Two MARIONETTE(S) performers using string controllers around a drum");
  expect(image.closest("a").getAttribute("href")).toBe("/projects/marionettes");
  expect(image.closest("a").textContent).toBe("MARIONETTE(S) (2026)");
});
