import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent } from 'storybook/test';
import { Checkbox } from './Checkbox.js';

const meta = {
  title: 'Components/Checkbox',
  component: Checkbox,
  args: { label: 'Send a copy to my e-mail' },
} satisfies Meta<typeof Checkbox>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const box = canvas.getByRole('checkbox', { name: 'Send a copy to my e-mail' });
    await userEvent.tab();
    await expect(box).toHaveFocus();
    await userEvent.keyboard(' ');
    await expect(box).toBeChecked();
    // The label is the click target too.
    await userEvent.click(canvas.getByText('Send a copy to my e-mail'));
    await expect(box).not.toBeChecked();
  },
};

export const WithHint: Story = {
  args: {
    label: 'Respect quiet hours',
    hint: 'No messages between 9 pm and 8 am, recipient time.',
    defaultChecked: true,
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('checkbox')).toHaveAccessibleDescription(
      'No messages between 9 pm and 8 am, recipient time.',
    );
  },
};

const CHANNELS = ['SMS', 'E-mail', 'WhatsApp'];

function ChannelPicker() {
  const [checked, setChecked] = useState<string[]>(['SMS']);
  const all = checked.length === CHANNELS.length;
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <Checkbox
        label="All channels"
        checked={all}
        indeterminate={checked.length > 0 && !all}
        onChange={() => setChecked(all ? [] : CHANNELS)}
      />
      <div style={{ display: 'grid', gap: 12, paddingInlineStart: 26 }}>
        {CHANNELS.map((channel) => (
          <Checkbox
            key={channel}
            label={channel}
            checked={checked.includes(channel)}
            onChange={(e) =>
              setChecked((prev) => (e.target.checked ? [...prev, channel] : prev.filter((c) => c !== channel)))
            }
          />
        ))}
      </div>
    </div>
  );
}

/** A parent checkbox that is "mixed" when only some children are checked. */
export const Indeterminate: Story = {
  render: () => <ChannelPicker />,
  play: async ({ canvas }) => {
    const parent = canvas.getByRole('checkbox', { name: 'All channels' });
    await expect(parent).toBePartiallyChecked();
    await userEvent.click(parent);
    await expect(parent).toBeChecked();
    for (const channel of CHANNELS) await expect(canvas.getByRole('checkbox', { name: channel })).toBeChecked();
    await userEvent.click(canvas.getByRole('checkbox', { name: 'E-mail' }));
    await expect(parent).toBePartiallyChecked();
  },
};

export const Disabled: Story = {
  args: { disabled: true, defaultChecked: true },
};

/** All states side by side, for review and the visual regression screenshots. */
export const States: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 12 }}>
      <Checkbox label="Unchecked" />
      <Checkbox label="Checked" defaultChecked />
      <Checkbox label="Indeterminate" indeterminate />
      <Checkbox label="With hint" hint="Help text under the label." />
      <Checkbox label="Disabled" disabled />
      <Checkbox label="Disabled and checked" disabled defaultChecked />
    </div>
  ),
};
