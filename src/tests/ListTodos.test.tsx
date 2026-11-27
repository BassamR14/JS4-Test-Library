import { render, screen } from "@testing-library/react";
import { test, expect, describe, it } from "vitest";
import { ListTodos } from "../components/ListTodos";

describe("Check if  component renders the title", () => {
  it("Should be Mina Todos", () => {
    render(<ListTodos todos={[]} />);
    expect(screen.getByText("Mina Todos")).toBeInTheDocument();
  });
});

describe("Check if todos list is empty", () => {
  test("it should say inga Todos ännu", () => {
    render(<ListTodos todos={[]} />);
    expect(screen.getByText("Inga todos ännu!")).toBeInTheDocument();
  });
});

describe("Show all todos that are sent in as props", () => {
  it("should show 2 todos", () => {
    // render(<ListTodos todos={["do the dishes", "do the laundry"]} />);
    // expect(screen.getByText("do the dishes")).toBeInTheDocument();
    // expect(screen.getByText("do the laundry")).toBeInTheDocument();

    const todos = ["do the dishes", "do the laundry"];
    render(<ListTodos todos={todos} />);

    todos.forEach((todo) => {
      expect(screen.getByText(todo)).toBeInTheDocument();
    });
  });
});

describe("The number of li elements should be the same as the todos", () => {
  it("Should be 2 li elements", () => {
    const todos = ["do the dishes", "do the laundry"];
    render(<ListTodos todos={todos} />);

    //getallbyrole queries by aria labels
    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(todos.length);
  });
});
