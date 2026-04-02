import { render, screen, fireEvent } from "@testing-library/react";
import App from "../App";

test("renders Tic-Tac-Toe board and allows clicks", () => {
    render(<App />);
    const squares = screen.getAllByRole("button");
    expect(squares.length).toBe(9);

    fireEvent.click(squares[0]);
    expect(squares[0]).toHaveTextContent("X");

    fireEvent.click(squares[1]);
    expect(squares[1]).toHaveTextContent("O");
});