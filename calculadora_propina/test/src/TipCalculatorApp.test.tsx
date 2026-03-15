import { describe, expect, test } from 'vitest'
import TipCalculatorApp from '../../src/TipCalculatorApp';
import { render } from '@testing-library/react'

describe("TipCalculatorApp", () => {
  test("Should Render Component Properly", () => {
    const { container } = render(<TipCalculatorApp />);

    expect(container).toMatchSnapshot();

  });
});
