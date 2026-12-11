import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import DateTimeScreen from './DateTimeScreen';

test('shows an empty time input with a clock picker', () => {
  render(<DateTimeScreen />);

  const timeInput = screen.getByRole('textbox', { name: 'Select time' });
  expect(timeInput).toBeInTheDocument();
  expect(timeInput).toHaveValue('');
});

test('switches the time picker layout to RTL without translating the screen', async () => {
  render(<DateTimeScreen />);

  const timePicker = screen.getByRole('textbox', { name: 'Select time' }).closest('.ant-picker');
  await userEvent.click(screen.getByRole('button', { name: 'اردو' }));

  expect(timePicker).toHaveClass('ant-picker-rtl');
  expect(screen.getByRole('heading', { name: 'Your Aadhaar Insights' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'English' })).toBeInTheDocument();

  await userEvent.click(screen.getByRole('button', { name: 'English' }));
  expect(timePicker).not.toHaveClass('ant-picker-rtl');
});

test('shows the Aadhaar insights panel and expandable FAQs', async () => {
  render(<DateTimeScreen />);

  expect(screen.getByRole('heading', { name: 'Your Aadhaar Insights' })).toBeInTheDocument();
  expect(screen.getByText('Your biometrics are rarely used. It’s safer to lock biometrics when you don’t need them.')).toBeInTheDocument();
  expect(screen.getByText('Identity uses')).toBeInTheDocument();
  expect(screen.getByText('Failed authentications')).toBeInTheDocument();
  expect(screen.getByText('Security changes')).toBeInTheDocument();

  const faq = screen.getByText('How far back can I view my history?');
  await userEvent.click(faq);
  expect(screen.getByText(/view your identity history for the last 6 months/i)).toBeVisible();
});

test('opens a picker with hours, minutes, and seconds', async () => {
  render(<DateTimeScreen />);

  await userEvent.click(screen.getByRole('textbox', { name: 'Select time' }));

  const columns = document.querySelectorAll('.ant-picker-time-panel-column');
  expect(columns).toHaveLength(3);
  expect(Array.from(columns, (column) => column.getAttribute('data-type'))).toEqual([
    'hour',
    'minute',
    'second',
  ]);
  expect(Array.from(columns, (column) => column.querySelectorAll('li').length)).toEqual([
    24, 60, 60,
  ]);
  const cancelButton = screen.getByRole('button', { name: 'Cancel' });
  const chooseButton = screen.getByRole('button', { name: 'Choose' });
  expect(cancelButton).toBeInTheDocument();
  expect(chooseButton).toBeEnabled();
  expect(cancelButton.closest('[class*="timePickerPanelWrapper"]')).toContainElement(chooseButton);
});

test('confirms the selected time when Choose is clicked', async () => {
  render(<DateTimeScreen />);
  const timeInput = screen.getByRole('textbox', { name: 'Select time' });

  await userEvent.click(timeInput);
  await userEvent.click(screen.getByRole('button', { name: 'Choose' }));

  expect(timeInput).toHaveValue('00:00:00');
  expect(screen.queryByRole('button', { name: 'Choose' })).not.toBeInTheDocument();
});

test('discards the draft when Cancel is clicked', async () => {
  render(<DateTimeScreen />);
  const timeInput = screen.getByRole('textbox', { name: 'Select time' });

  await userEvent.click(timeInput);
  await userEvent.click(screen.getByRole('button', { name: 'Cancel' }));

  expect(timeInput).toHaveValue('');
  expect(screen.queryByRole('button', { name: 'Choose' })).not.toBeInTheDocument();
});
