import { fireEvent, render, screen } from '@testing-library/react';
import Modal from './Modal';

test('renders the dialog when its flag is true', () => {
  render(
    <Modal isOpen title="Example dialog">
      <p>Dialog content</p>
    </Modal>,
  );

  const dialog = screen.getByRole('dialog', { name: 'Example dialog' });
  expect(dialog).toBeInTheDocument();
  expect(dialog.closest('.modal-backdrop').parentElement).toBe(document.body);
  expect(screen.getByText('Dialog content')).toBeInTheDocument();
});

test('renders nothing when its flag is false', () => {
  const { container } = render(
    <Modal isOpen={false} title="Example dialog">
      <p>Dialog content</p>
    </Modal>,
  );

  expect(container).toBeEmptyDOMElement();
});

test('closes from the close button, backdrop, and Escape key', () => {
  const onClose = jest.fn();
  render(
    <Modal isOpen title="Example dialog" onClose={onClose}>
      <p>Dialog content</p>
    </Modal>,
  );

  fireEvent.click(screen.getByRole('button', { name: 'Close dialog' }));
  fireEvent.click(document.querySelector('.modal-backdrop'));
  fireEvent.keyDown(window, { key: 'Escape' });

  expect(onClose).toHaveBeenCalledTimes(3);
});
