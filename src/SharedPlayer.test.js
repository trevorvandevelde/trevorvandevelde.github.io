import React from "react";
import { render, screen } from "@testing-library/react";
import SharedPlayer from "./SharedPlayer";

jest.mock("react-player", () => ({ height, width, url }) =>
  require("react").createElement("div", {
    "data-testid": "player",
    "data-height": height,
    "data-width": width,
    "data-url": url
  })
);

test.each([
  "https://vimeo.com/705643225/e1284564be",
  "https://soundcloud.com/trevor-van-de-velde/u-can-be-anything",
])("uses consistent responsive sizing and spacing for %s", url => {
  const { container } = render(<SharedPlayer url={url} />);
  const wrapper = container.firstChild;
  const player = screen.getByTestId("player");
  expect(wrapper.style.aspectRatio).toBe("426 / 240");
  expect(wrapper.style.marginTop).toBe("10px");
  expect(player.getAttribute("data-width")).toBe("100%");
  expect(player.getAttribute("data-height")).toBe("100%");
  expect(player.getAttribute("data-url")).toBe(url);
});
