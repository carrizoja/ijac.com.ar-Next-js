import { describe, expect, it } from "vitest";

import { cloudinaryImage } from "./cloudinary";

const base = "https://res.cloudinary.com/dovghglgj/image/upload";

describe("cloudinaryImage", () => {
  it("adds a transformation to an untransformed upload URL", () => {
    expect(cloudinaryImage(`${base}/v1789578387/ijac/Staff/perfil.png`, "f_auto,q_auto,w_160")).toBe(
      `${base}/f_auto,q_auto,w_160/v1789578387/ijac/Staff/perfil.png`,
    );
  });

  it("replaces an existing transformation instead of stacking a second one", () => {
    expect(cloudinaryImage(`${base}/f_auto,q_auto,c_limit,w_1600/v1755040556/ijac/services/tech.jpg`, "f_auto,q_auto,c_limit,w_960")).toBe(
      `${base}/f_auto,q_auto,c_limit,w_960/v1755040556/ijac/services/tech.jpg`,
    );
  });

  it("works on any Cloudinary account", () => {
    expect(
      cloudinaryImage("https://res.cloudinary.com/ijac-it-solutions/image/upload/v1664910063/portfolio/alegut.jpg", "w_160"),
    ).toBe("https://res.cloudinary.com/ijac-it-solutions/image/upload/w_160/v1664910063/portfolio/alegut.jpg");
  });

  it("leaves URLs that are not Cloudinary uploads unchanged", () => {
    expect(cloudinaryImage("/logo_ijac_pos.png", "w_160")).toBe("/logo_ijac_pos.png");
    expect(cloudinaryImage("https://assets.aceternity.com/x.png", "w_160")).toBe("https://assets.aceternity.com/x.png");
  });
});
