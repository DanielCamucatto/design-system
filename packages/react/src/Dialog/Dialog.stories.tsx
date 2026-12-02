import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { Button } from '../Button/Button.js';
import { TextField } from '../TextField/TextField.js';
import { Dialog, type DialogProps } from './Dialog.js';

function DialogDemo(props: Partial<DialogProps> & { trigger?: string }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>{props.trigger ?? 'Delete campaign'}</Button>
      <Dialog
        title="Delete “Black Friday”?"
        description="The campaign and its 12,400 pending messages will be removed. Sent messages stay in the reports."
        actions={
          <>
            <Button onClick={close}>Cancel</Button>
            <Button variant="danger" onClick={close}>
              Delete
            </Button>
          </>
        }
        {...props}
        open={open}
        onClose={close}
      />
    </>
  );
}

const meta = {
  title: 'Components/Dialog',
  component: DialogDemo,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof DialogDemo>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The dialog renders in the top layer, outside the story root, so queries go through `document.body`. */
const page = () => within(document.body);

export const Confirm: Story = {
  play: async ({ canvas }) => {
    const trigger = canvas.getByRole('button', { name: 'Delete campaign' });
    await userEvent.click(trigger);
    const dialog = await page().findByRole('dialog', { name: 'Delete “Black Friday”?' });
    await expect(dialog).toHaveAccessibleDescription(/12,400 pending messages/);
    // Focus moves inside. Tab never reaches the page behind the dialog: after the last button it
    // leaves for the browser's controls (seen here as <body>) and comes back to the first.
    await expect(dialog).toContainElement(document.activeElement as HTMLElement);
    for (let i = 0; i < 6; i++) {
      await userEvent.tab();
      const focused = document.activeElement;
      if (focused !== document.body) await expect(dialog).toContainElement(focused as HTMLElement);
      await expect(trigger).not.toHaveFocus();
    }
    // Esc closes and focus returns to the trigger.
    await userEvent.keyboard('{Escape}');
    await waitFor(() => expect(dialog).not.toBeVisible());
    await expect(trigger).toHaveFocus();
  },
};

export const WithForm: Story = {
  args: {
    trigger: 'Rename campaign',
    title: 'Rename campaign',
    description: undefined,
    closeOnBackdrop: false,
    size: 'sm',
    children: <TextField label="Name" defaultValue="Black Friday" data-autofocus />,
    actions: undefined,
  },
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Rename campaign' }));
    // `data-autofocus` puts focus on the field instead of the close button.
    const field = await page().findByRole('textbox', { name: 'Name' });
    await waitFor(() => expect(field).toHaveFocus());
    // The close button is labelled for screen readers.
    await userEvent.click(page().getByRole('button', { name: 'Close' }));
    await waitFor(() => expect(page().queryByRole('dialog')).not.toBeInTheDocument());
  },
};

/** Opened on load, for the visual regression screenshots. */
export const Open: Story = {
  tags: ['!autodocs'],
  render: () => (
    <Dialog
      open
      onClose={() => {}}
      title="Delete “Black Friday”?"
      description="The campaign and its 12,400 pending messages will be removed."
      actions={
        <>
          <Button>Cancel</Button>
          <Button variant="danger">Delete</Button>
        </>
      }
    />
  ),
};
