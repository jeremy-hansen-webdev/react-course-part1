import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import HelloWorldTest from "../../src/components/HelloWorldTest";

describe('HelloWorldTest', () => {
  it('should render hello world', () => {
    render(<HelloWorldTest/>)
    screen.getByRole("heading", {level: 1})
  })
})
