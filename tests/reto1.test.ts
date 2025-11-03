import { translatePossessed } from "@retos/reto1";

describe("Reto 1: Suma", () => {
  test("test 1 reverse cadena", () => {
    expect(translatePossessed("i yojnE gnihctaw uoy")).toBe(
      "i Enjoy watching you"
    );
  });
  test("test 2 reverse cadena", () => {
    expect(translatePossessed("siht si gnorw")).toBe("this is wrong");
  });
  test("test 3 reverse cadena", () => {
    expect(translatePossessed("     ")).toBe("");
  });
});
