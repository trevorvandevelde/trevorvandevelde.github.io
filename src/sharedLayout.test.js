import React from "react";
import { render, screen } from "@testing-library/react";
import { SharedContact } from "./sharedLayout";

jest.mock("react-command-palette/dist/themes/chrome-theme", () => ({}));

test("provides email and Instagram contact links", () => {
  render(<SharedContact />);

  expect(screen.getByRole("link", { name: "email:trevorvandevelde(at)gmail.com" }).getAttribute("href"))
    .toBe("mailto:trevorvandevelde@gmail.com");
  expect(screen.getByRole("link", { name: "@vantrevor" }).getAttribute("href"))
    .toBe("https://instagram.com/vantrevor");
});
