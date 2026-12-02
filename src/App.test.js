import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the name, navigation and every section', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'David James' })).toBeInTheDocument();
  ['About', 'Training', 'Skills', 'Experience', 'Portfolio', 'Contact'].forEach((name) => {
    expect(screen.getAllByRole('link', { name })[0]).toBeInTheDocument();
  });
  ['about', 'training', 'skills', 'experience', 'portfolio', 'contact'].forEach((id) => {
    expect(document.querySelectorAll(`#${id}`)).toHaveLength(1);
  });
});

test('lists Service Capture as a project', () => {
  render(<App />);
  expect(screen.getAllByText('Service Capture').length).toBeGreaterThan(0);
});
