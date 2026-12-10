import React from "react";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import MainPage from "./MainPage";

jest.mock("./content", () => ({ projects: {} }));
jest.mock("react-command-palette/dist/themes/chrome-theme", () => ({}));

test.each([
  ["/projects", true],
  ["/", false],
])("applies the shared project width only to project pages (parent: %s)", (prev, isProject) => {
  render(
    <MemoryRouter>
      <MainPage
        prev={prev}
        title="Example"
        body={<p>Example body</p>}
        history={{ push: jest.fn() }}
      />
    </MemoryRouter>
  );
  expect(Boolean(screen.getByText("Example body").closest(".project-detail"))).toBe(isProject);
});
