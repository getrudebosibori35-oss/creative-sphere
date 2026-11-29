import { render, screen, fireEvent } from "@testing-library/react";
import App from "../App";

describe("creativespereApp", () => {
  test("displays the main heading", () => {
    render(<App />);

    expect(
      screen.getByRole("heading", {
        name: /we create digital experiences/i
      })
    ).toBeInTheDocument();
  });

  test("displays the existing projects", () => {
    render(<App />);

    expect(
      screen.getByText("Creative Brand Identity")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Modern Website Design")
    ).toBeInTheDocument();
  });

  test("searches for projects", () => {
    render(<App />);

    const searchInput = screen.getByRole("textbox", {
      name: /search projects/i
    });

    fireEvent.change(searchInput, {
      target: { value: "Branding" }
    });

    expect(
      screen.getByText("Creative Brand Identity")
    ).toBeInTheDocument();

    expect(
      screen.queryByText("Modern Website Design")
    ).not.toBeInTheDocument();
  });

  test("adds a new project", () => {
    render(<App />);

    fireEvent.change(
      screen.getByLabelText(/project name/i),
      {
        target: { value: "Mobile App Design" }
      }
    );

    fireEvent.change(
      screen.getByLabelText(/project category/i),
      {
        target: { value: "Web Design" }
      }
    );

    fireEvent.change(
      screen.getByLabelText(/project description/i),
      {
        target: { value: "A modern mobile application design." }
      }
    );

    fireEvent.click(
      screen.getByRole("button", {
        name: /add project/i
      })
    );

    expect(
      screen.getByText("Mobile App Design")
    ).toBeInTheDocument();
  });
});
