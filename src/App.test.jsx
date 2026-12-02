import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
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

test('project modal opens, changes slides and closes with Escape', async () => {
  render(<App />);
  const trigger = screen.getByRole('button', { name: 'Learn more about Service Capture' });
  trigger.focus();
  fireEvent.click(trigger);

  const dialog = screen.getByRole('dialog', { name: 'Service Capture' });
  expect(document.body).toHaveClass('modal-open');
  expect(within(dialog).getByRole('link', { name: 'Visit Website' })).toHaveAttribute('href', 'https://servicecapture.app');

  const slides = () => dialog.querySelectorAll('.carousel-item');
  expect(slides()[0]).toHaveClass('active');
  fireEvent.click(within(dialog).getByRole('button', { name: 'Show screenshot 3' }));
  expect(slides()[2]).toHaveClass('active');
  fireEvent.click(within(dialog).getByRole('button', { name: 'Next screenshot' }));
  expect(slides()[0]).toHaveClass('active');

  fireEvent.keyDown(dialog, { key: 'Escape' });
  await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
  expect(document.body).not.toHaveClass('modal-open');
  expect(trigger).toHaveFocus();
});
