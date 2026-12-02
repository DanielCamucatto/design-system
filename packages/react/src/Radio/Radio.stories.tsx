import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent } from 'storybook/test';
import { Radio, RadioGroup, type RadioGroupProps } from './Radio.js';

const meta = {
  title: 'Components/RadioGroup',
  component: RadioGroup,
  subcomponents: { Radio },
  args: { legend: 'Delivery speed', defaultValue: 'standard', children: null },
  render: (args) => (
    <RadioGroup {...args}>
      <Radio value="standard" label="Standard" hint="Spread over the day, cheapest." />
      <Radio value="fast" label="Fast" hint="Within one hour." />
      <Radio value="scheduled" label="Scheduled" />
    </RadioGroup>
  ),
} satisfies Meta<typeof RadioGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const group = canvas.getByRole('radiogroup', { name: 'Delivery speed' });
    await expect(group).toBeInTheDocument();
    const [standard, fast, scheduled] = canvas.getAllByRole('radio');
    // Tab enters the group on the selected option; arrows move and select.
    await userEvent.tab();
    await expect(standard).toHaveFocus();
    await userEvent.keyboard('{ArrowDown}');
    await expect(fast).toHaveFocus();
    await expect(fast).toBeChecked();
    await userEvent.keyboard('{ArrowDown}');
    await expect(scheduled).toBeChecked();
    // Tab leaves the group in one step.
    await userEvent.tab();
    await expect(document.body).toHaveFocus();
  },
};

export const Inline: Story = {
  args: { inline: true },
};

export const WithError: Story = {
  args: { defaultValue: undefined, required: true, error: 'Choose a delivery speed.' },
  play: async ({ canvas }) => {
    const group = canvas.getByRole('radiogroup');
    await expect(group).toBeInvalid();
    await expect(group).toHaveAccessibleDescription('Choose a delivery speed.');
    for (const radio of canvas.getAllByRole('radio')) await expect(radio).toBeRequired();
  },
};

function ControlledGroup(args: RadioGroupProps) {
  const [value, setValue] = useState('fast');
  return (
    <div style={{ display: 'grid', gap: 12 }}>
      <RadioGroup {...args} value={value} onChange={setValue}>
        <Radio value="standard" label="Standard" />
        <Radio value="fast" label="Fast" />
      </RadioGroup>
      <output>Selected: {value}</output>
    </div>
  );
}

export const Controlled: Story = {
  render: (args) => <ControlledGroup {...args} />,
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('radio', { name: 'Standard' }));
    await expect(canvas.getByText('Selected: standard')).toBeInTheDocument();
  },
};

export const Disabled: Story = {
  args: { disabled: true },
};
