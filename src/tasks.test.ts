import { describe, it, expect } from "vitest";
import {
  createUser,
  createBook,
  calculateArea,
  getStatusColor,
  capitalizeFirstLetter,
  trimAndFormat,
  getFirstElement,
  findById,
} from "./tasks";

describe("createUser", () => {
  it("creates user", () => {
    const user = createUser(1, "Катя");
    expect(user.isActive).toBe(true);
  });
});

describe("createBook", () => {
  it("creates book", () => {
    const book = createBook({
      title: "1984",
      author: "Оруэлл",
      genre: "fiction",
    });

    expect(book.title).toBe("1984");
  });
});

describe("calculateArea", () => {
  it("circle", () => {
    expect(calculateArea("circle", 5)).toBeGreaterThan(70);
  });

  it("square", () => {
    expect(calculateArea("square", 4)).toBe(16);
  });
});

describe("getStatusColor", () => {
  it("active", () => {
    expect(getStatusColor("active")).toBe("green");
  });
});

describe("capitalizeFirstLetter", () => {
  it("works", () => {
    expect(capitalizeFirstLetter("hello")).toBe("Hello");
  });
});

describe("trimAndFormat", () => {
  it("works", () => {
    expect(trimAndFormat("  hi  ")).toBe("hi");
  });
});

describe("getFirstElement", () => {
  it("works", () => {
    expect(getFirstElement([1, 2, 3])).toBe(1);
  });
});

describe("findById", () => {
  it("finds item", () => {
    const arr = [{ id: 1 }, { id: 2 }];
    expect(findById(arr, 2)).toEqual({ id: 2 });
  });
});