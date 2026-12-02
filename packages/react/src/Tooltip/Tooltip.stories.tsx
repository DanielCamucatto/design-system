import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { Button } from '../Button/Button.js';
import { Tooltip } from './Tooltip.js';

const meta = {
  title: 'Components/Tooltip',
  component: Tooltip,
  args: {
    content: 'Copies the recipients and the content into a new draft.',
    children: <Button>Duplicate</Button>,
  },
  parameters: { layout: 'centered' },
} satisfies Meta<typeof Tooltip>;

export default meta;
type Story = StoryObj<typeof meta>;

const page = () => within(document.body);

export const Default: Story = {
  play: async ({ canvas }) => {
    const button = canvas.getByRole('button', { name: 'Duplicate' });
    const tooltip = page().getByRole('tooltip', { hidden: true });
    // It describes the button without renaming it.
    await expect(button).toHaveAccessibleName('Duplicate');
    await expect(button).toHaveAccessibleDescription('Copies the recipients and the content into a new draft.');
    // Keyboard focus shows it; Esc hides it and keeps focus on the button.
    await userEvent.tab();
    await waitFor(() => expect(tooltip).toBeVisible());
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(tooltip).not.toBeVisible());
    await expect(button).toHaveFocus();
    // Leaving the button hides it.
    await userEvent.tab();
    await expect(tooltip).not.toBeVisible();
  },
};

export const OnHover: Story = {
  play: async ({ canvas }) => {
    const tooltip = page().getByRole('tooltip', { hidden: true });
    await userEvent.hover(canvas.getByRole('button'));
    await waitFor(() => expect(tooltip).toBeVisible());
    // The pointer can move onto the tooltip without it closing (WCAG 1.4.13, hoverable).
    await userEvent.unhover(canvas.getByRole('button'));
    await userEvent.hover(tooltip);
    await new Promise((resolve) => setTimeout(resolve, 200));
    await expect(tooltip).toBeVisible();
    await userEvent.unhover(tooltip);
    await waitFor(() => expect(tooltip).not.toBeVisible());
  },
};
