import { checkWinner, Player } from "./checkWinner";

describe("checkWinner", () => {
  it("should detect horizontal win", () => {
    const board: Player[][] = [
      ["X", "X", "X"],
      [null, "O", "O"],
      [null, null, null],
    ];
    expect(checkWinner(board)).toBe("X");
  });

  it("should detect vertical win", () => {
    const board: Player[][] = [
      ["O", "X", null],
      ["O", "X", null],
      ["O", null, "X"],
    ];
    expect(checkWinner(board)).toBe("O");
  });

  it("should detect diagonal win", () => {
    const board: Player[][] = [
      ["X", "O", "O"],
      [null, "X", null],
      [null, null, "X"],
    ];
    expect(checkWinner(board)).toBe("X");
  });

  it("should return null if no winner", () => {
    const board: Player[][] = [
      ["X", "O", "X"],
      ["X", "O", "O"],
      ["O", "X", "X"],
    ];
    expect(checkWinner(board)).toBe(null);
  });
});