import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import App from './App';

test('renderiza a página inicial do portfólio', () => {
  render(<App />);
  expect(screen.getAllByText(/PAULO EWERSON/i)[0]).toBeInTheDocument();
  expect(screen.getByText(/RPA UiPath/i)).toBeInTheDocument();
  expect(screen.getAllByText(/ANBIMA CPA-10/i).length).toBeGreaterThan(0);
});
