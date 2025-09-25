import { render, screen, fireEvent, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Home from './Home';

const renderWithRouter = (ui) => render(<MemoryRouter>{ui}</MemoryRouter>);

test('Home Component > renders Theme Song heading and Search Bar', () => {
  renderWithRouter(<Home />);

  const cards = screen.getAllByRole('button');

  expect(within(cards[0]).getByText(/^Love$/i)).toBeInTheDocument();
  expect(within(cards[1]).getByText(/^Dream$/i)).toBeInTheDocument();
  expect(within(cards[2]).getByText(/^Night$/i)).toBeInTheDocument();

  expect(screen.getByRole('heading', { name: /Theme Song/i })).toBeInTheDocument();
  expect(screen.getByPlaceholderText(/Search/i)).toBeInTheDocument();
});

test('Home Component > filters cards based on search input', () => {
  renderWithRouter(<Home />);
  const input = screen.getByPlaceholderText(/Search/i);

  fireEvent.change(input, { target: { value: 'Dream' } });

  const cards = screen.getAllByRole('button');
  const dreamCard = cards.find(card => within(card).queryByText(/^Dream$/i));
  expect(dreamCard).toBeInTheDocument();

  cards.forEach(card => {
    if (card !== dreamCard) {
      expect(within(card).queryByText(/Love|Night/i)).not.toBeInTheDocument();
    }
  });
});

