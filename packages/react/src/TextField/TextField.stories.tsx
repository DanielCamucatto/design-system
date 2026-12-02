import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent } from 'storybook/test';
import { TextField } from './TextField.js';

const meta = {
  title: 'Components/TextField',
  component: TextField,
  args: { label: 'Campaign name', placeholder: 'Black Friday' },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}>{Story()}</div>],
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    // Clicking the label focuses the input: they are tied by id.
    await userEvent.click(canvas.getByText('Campaign name'));
    const input = canvas.getByRole('textbox', { name: 'Campaign name' });
    await expect(input).toHaveFocus();
    await userEvent.keyboard('Natal');
    await expect(input).toHaveValue('Natal');
  },
};

export const WithHint: Story = {
  args: { label: 'Sender', hint: 'Up to 11 characters, shown as the SMS sender.', maxLength: 11 },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('textbox')).toHaveAccessibleDescription(
      'Up to 11 characters, shown as the SMS sender.',
    );
  },
};

export const WithError: Story = {
  args: {
    label: 'E-mail',
    type: 'email',
    autoComplete: 'email',
    defaultValue: 'ana@',
    hint: 'We send the report here.',
    error: 'Enter a complete e-mail address, like ana@example.com.',
    required: true,
  },
  play: async ({ canvas }) => {
    const input = canvas.getByRole('textbox', { name: 'E-mail' });
    await expect(input).toBeInvalid();
    await expect(input).toBeRequired();
    // The error is read first, then the hint.
    await expect(input).toHaveAccessibleDescription(
      'Enter a complete e-mail address, like ana@example.com. We send the report here.',
    );
  },
};

export const Disabled: Story = {
  args: { disabled: true, defaultValue: 'Black Friday' },
  play: async ({ canvas }) => {
    await userEvent.tab();
    await expect(canvas.getByRole('textbox')).not.toHaveFocus();
  },
};

/** All states side by side, for review and the visual regression screenshots. */
export const States: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 20 }}>
      <TextField label="Campaign name" placeholder="Black Friday" />
      <TextField label="Sender" hint="Up to 11 characters." defaultValue="LOJA" />
      <TextField label="E-mail" required defaultValue="ana@" error="Enter a complete e-mail address." />
      <TextField label="Created by" defaultValue="ana@example.com" readOnly />
      <TextField label="Campaign id" defaultValue="cmp_8f2a" disabled />
    </div>
  ),
};
