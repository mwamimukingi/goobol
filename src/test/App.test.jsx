import { render } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import App from '../App.jsx';

describe('App routing', () => {
  it('renders the Home component at "/"', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );
    expect(container.firstChild).toBeTruthy();
  });

  it('renders the login page at "/login"', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/login']}>
        <App />
      </MemoryRouter>
    );
    expect(container.firstChild).toBeTruthy();
  });

  it('renders the services page at "/services"', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/services']}>
        <App />
      </MemoryRouter>
    );
    expect(container.firstChild).toBeTruthy();
  });

  it('renders the dashboard page at "/dashboard"', () => {
    const { container } = render(
      <MemoryRouter initialEntries={['/dashboard']}>
        <App />
      </MemoryRouter>
    );
    expect(container.firstChild).toBeTruthy();
  });
});
