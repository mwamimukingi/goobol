import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { StarRating } from '../Home.jsx';
import { MemoryRouter } from 'react-router-dom';

function renderWithRouter(ui) {
  return render(<MemoryRouter>{ui}</MemoryRouter>);
}

describe('StarRating', () => {
  it('renders 5 star elements', () => {
    const { container } = renderWithRouter(<StarRating rating={4} reviews={100} />);
    const stars = container.querySelectorAll('svg');
    expect(stars.length).toBe(5);
  });

  it('displays the review count formatted with locale', () => {
    renderWithRouter(<StarRating rating={3} reviews={1500} />);
    expect(screen.getByText('1,500')).toBeInTheDocument();
  });

  it('displays 0 when reviews is undefined', () => {
    renderWithRouter(<StarRating rating={5} reviews={undefined} />);
    expect(screen.getByText('0')).toBeInTheDocument();
  });

  it('fills the correct number of stars based on rating', () => {
    const { container } = renderWithRouter(<StarRating rating={3.6} reviews={50} />);
    // Math.round(3.6) = 4, so 4 stars should be filled (have fill class)
    const filledStars = container.querySelectorAll('.fill-\\[\\#ffa41c\\]');
    expect(filledStars.length).toBe(4);
  });

  it('renders with rating 0 showing no filled stars', () => {
    const { container } = renderWithRouter(<StarRating rating={0} reviews={10} />);
    const filledStars = container.querySelectorAll('.fill-\\[\\#ffa41c\\]');
    expect(filledStars.length).toBe(0);
  });

  it('renders with rating 5 showing all stars filled', () => {
    const { container } = renderWithRouter(<StarRating rating={5} reviews={200} />);
    const filledStars = container.querySelectorAll('.fill-\\[\\#ffa41c\\]');
    expect(filledStars.length).toBe(5);
  });
});
