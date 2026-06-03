import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import Services from '../pages/Services.jsx';

function renderServices(props = {}) {
  return render(
    <MemoryRouter>
      <Services {...props} />
    </MemoryRouter>
  );
}

describe('Services', () => {
  it('renders the FAQ section with all questions', () => {
    renderServices();
    expect(screen.getByText('Comment fonctionne la garantie de séquestre Goobol ?')).toBeInTheDocument();
    expect(screen.getByText('Quels sont les délais de livraison à Goma ?')).toBeInTheDocument();
    expect(screen.getByText('Que faire en cas de matériel non conforme ou défectueux ?')).toBeInTheDocument();
    expect(screen.getByText('Comment puis-je payer mes achats sur Goobol ?')).toBeInTheDocument();
  });

  it('filters FAQ based on search input', () => {
    renderServices();
    const searchInput = screen.getByPlaceholderText(/Décrivez votre problème/i);
    fireEvent.change(searchInput, { target: { value: 'garantie' } });
    expect(screen.getByText('Comment fonctionne la garantie de séquestre Goobol ?')).toBeInTheDocument();
    expect(screen.queryByText('Quels sont les délais de livraison à Goma ?')).not.toBeInTheDocument();
  });

  it('shows the support form submit button', () => {
    renderServices();
    expect(screen.getByText("Soumettre le ticket d'aide")).toBeInTheDocument();
  });

  it('shows error when submitting empty support message', () => {
    renderServices();
    const form = screen.getByText("Soumettre le ticket d'aide").closest('form');
    fireEvent.submit(form);
    expect(screen.getByText(/veuillez rédiger un message/i)).toBeInTheDocument();
  });

  it('renders greeting with first name from currentUser', () => {
    renderServices();
    expect(screen.getByText(/Mwami/)).toBeInTheDocument();
  });

  it('expands a FAQ answer when clicked', () => {
    renderServices();
    const question = screen.getByText('Comment fonctionne la garantie de séquestre Goobol ?');
    fireEvent.click(question);
    expect(screen.getByText(/séquestre sécurisé/i)).toBeInTheDocument();
  });
});
