import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import LoginPage from '../pages/LoginPage.jsx';

describe('LoginPage', () => {
  it('renders the login form by default with S\'identifier heading', () => {
    render(<LoginPage />);
    expect(screen.getByText("S'identifier")).toBeInTheDocument();
  });

  it('shows the email label', () => {
    render(<LoginPage />);
    expect(screen.getByText('E-mail ou numéro de portable')).toBeInTheDocument();
  });

  it('renders the email input field', () => {
    render(<LoginPage />);
    const input = screen.getByRole('textbox');
    expect(input).toBeInTheDocument();
  });

  it('shows the continue button', () => {
    render(<LoginPage />);
    expect(screen.getByText('Continuer')).toBeInTheDocument();
  });

  it('can switch to client registration view', () => {
    render(<LoginPage />);
    const registerButton = screen.getByText('Créer votre compte Goobol');
    fireEvent.click(registerButton);
    // After clicking, registration view should show name/email fields
    expect(screen.getByText(/Créez un compte Business|Créer votre compte|Inscription/i)).toBeInTheDocument();
  });

  it('renders the goobol branding', () => {
    render(<LoginPage />);
    expect(screen.getByText('goobol')).toBeInTheDocument();
    expect(screen.getByText('.cd')).toBeInTheDocument();
  });

  it('shows help button', () => {
    render(<LoginPage />);
    expect(screen.getByText("Besoin d'aide ?")).toBeInTheDocument();
  });
});
