import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent } from 'storybook/test';
import { Select } from './Select.js';

const meta = {
  title: 'Components/Select',
  component: Select,
  args: {
    label: 'Channel',
    defaultValue: 'sms',
    children: (
      <>
        <option value="sms">SMS</option>
        <option value="email">E-mail</option>
        <option value="whatsapp">WhatsApp</option>
      </>
    ),
  },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}>{Story()}</div>],
} satisfies Meta<typeof Select>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const select = canvas.getByRole('combobox', { name: 'Channel' });
    await userEvent.tab();
    await expect(select).toHaveFocus();
    await userEvent.selectOptions(select, 'whatsapp');
    await expect(select).toHaveValue('whatsapp');
  },
};

export const WithPlaceholder: Story = {
  args: {
    label: 'Provider',
    defaultValue: '',
    required: true,
    hint: 'Messages fail over to the next provider when this one is down.',
    children: (
      <>
        <option value="" disabled>
          Choose a provider
        </option>
        <option value="a">Provider A</option>
        <option value="b">Provider B</option>
      </>
    ),
  },
};

export const WithError: Story = {
  args: { error: 'WhatsApp needs an approved template first.', defaultValue: 'whatsapp' },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('combobox')).toBeInvalid();
  },
};
