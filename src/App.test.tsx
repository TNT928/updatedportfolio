import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

beforeEach(() => {
  // jsdom does not implement the browser media-query and video APIs.
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: jest.fn().mockReturnValue({
      matches: true,
      addEventListener: jest.fn(),
      removeEventListener: jest.fn(),
    }),
  });
  jest.spyOn(HTMLMediaElement.prototype, 'pause').mockImplementation(() => {});
});

afterEach(() => jest.restoreAllMocks());

test('renders the VanderLoon Media navigation', () => {
  render(<App />);
  expect(screen.getAllByRole('link', { name: /VanderLoon Media/i }).length).toBeGreaterThan(0);
});

test('renders the homepage tagline with the four-point star', () => {
  render(<App />);
  const star = screen.getByText('✦', { exact: true });
  expect(star).toHaveAttribute('aria-hidden', 'true');
  expect(star.parentElement).toHaveTextContent('Films ✦ Photography');
});
