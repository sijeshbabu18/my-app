import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import MaintenanceScreen from './MaintenanceScreen';

test('shows the maintenance screen with the modal closed by default', () => {
  render(<MaintenanceScreen />);

  expect(screen.getByRole('heading', { name: 'Maintenance Screen' })).toBeInTheDocument();
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Show maintenance details' })).toBeInTheDocument();
});

test('opens the modal when the maintenance button is clicked', async () => {
  render(<MaintenanceScreen />);

  await userEvent.click(screen.getByRole('button', { name: 'Show maintenance details' }));
  expect(screen.getByRole('dialog', { name: 'Maintenance in progress' })).toBeInTheDocument();
});
