import React from "react";
import { render, screen, within } from "@testing-library/react";
import content from "./content";
import { photosFromContext } from "./projectPhotos";
import projectPhotoContexts from "./projectPhotoContexts";

jest.mock("react-native", () => ({ Text: "span", StyleSheet: {} }));
jest.mock("react-player", () => () => null);
jest.mock("react-embed", () => () => null);
jest.mock("react-iframe", () => () => null);
jest.mock("./SharedPlayer", () => ({ height, style }) =>
  require("react").createElement("div", { "data-testid": "shared-player", "data-height": height, style })
);
jest.mock("./News", () => () => null);
jest.mock("./projectPhotoContexts", () => {
  const fs = require("fs");
  const path = require("path");
  const makeContext = folder => {
    const context = key => key;
    context.keys = () => fs.readdirSync(path.join(process.cwd(), "src/pictures", folder))
      .filter(name => /\.(jpe?g|png|gif|webp|avif|bmp)$/i.test(name))
      .map(name => `./${name}`);
    return context;
  };
  return {
    hackingGrains: makeContext("hackingGrains"),
    cockpit: makeContext("cockpit"),
    superlubricity: makeContext("SUPERLUBRICITY"),
    marionettes: makeContext("MARIONETTES"),
  };
});

test("photo folders can add, remove, and order images without changing the gallery", () => {
  const context = key => ({ default: `url:${key}` });
  context.keys = () => ["./photo10.jpg", "./photo2.png", "./photo1.jpg"];
  const photos = photosFromContext(context, "Project");
  expect(photos.map(photo => photo.src)).toEqual([
    "url:./photo1.jpg", "url:./photo2.png", "url:./photo10.jpg"
  ]);
  expect(photos.map(photo => photo.alt)).toEqual([
    "Project photo: photo1", "Project photo: photo2", "Project photo: photo10"
  ]);
  context.keys = () => [];
  expect(photosFromContext(context, "Project")).toEqual([]);
});

test("Hacking Grains displays its project photos alongside its description", () => {
  render(content.projects["hacking-grains"].body);
  const gallery = screen.getByRole("region", { name: "Hacking Grains photos" });
  const images = within(gallery).queryAllByRole("img");
  expect(images).toHaveLength(projectPhotoContexts.hackingGrains.keys().length);
  expect(screen.getByText(/Hacking Grains is an installation/)).toBeTruthy();
});

test("COCKPIT displays its project photos alongside its description", () => {
  render(content.projects.COCKPIT.body);
  const gallery = screen.getByRole("region", { name: "COCKPIT photos" });
  const images = within(gallery).queryAllByRole("img");
  expect(images).toHaveLength(projectPhotoContexts.cockpit.keys().length);
  expect(screen.getByText(/COCKPIT is a collaborative performance project/)).toBeTruthy();
  expect(screen.getByRole("link", { name: "RHIZOME" }).getAttribute("href")).toBe("https://rhizome.org");
});

test("SUPERLUBRICITY displays all project photos alongside its description", () => {
  render(content.projects.SUPERLUBRICITY.body);
  const gallery = screen.getByRole("region", { name: "SUPERLUBRICITY photos" });
  const images = within(gallery).queryAllByRole("img");
  expect(images).toHaveLength(projectPhotoContexts.superlubricity.keys().length);
  if (images.length > 0) {
    expect(images[0].style.marginTop).toBe("10px");
  }
  if (images.length > 1) {
    expect(images[1].style.marginTop).toBe("10px");
  }
  expect(screen.getByText(/Superlubricity is the state between sliding systems/)).toBeTruthy();
});

test("MARIONETTE(S) displays photos from its project folder", () => {
  render(content.projects["MARIONETTE(S)"].body);
  const gallery = screen.getByRole("region", { name: "MARIONETTE(S) photos" });
  const images = within(gallery).queryAllByRole("img");
  expect(images.map(image => image.getAttribute("src")).sort())
    .toEqual(projectPhotoContexts.marionettes.keys().sort());
  expect(images.every(image => image.alt)).toBe(true);
});
