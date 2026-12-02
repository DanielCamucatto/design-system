import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useRef } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { Button } from '../Button/Button.js';
import { ToastProvider, useToast } from './Toast.js';

function Demo() {
  const { toast } = useToast();
  return (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      <Button
        onClick={() =>
          toast({
            title: 'Campaign scheduled',
            description: 'Black Friday starts sending at 9:00.',
            tone: 'success',
            action: { label: 'Undo', onClick: () => toast({ title: 'Schedule cancelled' }) },
          })
        }
      >
        Schedule
      </Button>
      <Button onClick={() => toast({ title: 'Draft saved', duration: 1500 })}>Save draft</Button>
      <Button
        variant="danger"
        onClick={() =>
          toast({ title: 'Provider unavailable', description: 'Messages are queued and will retry.', tone: 'danger' })
        }
      >
        Simulate an outage
      </Button>
    </div>
  );
}

const meta = {
  title: 'Components/Toast',
  component: ToastProvider,
  args: { children: <Demo /> },
  parameters: { layout: 'padded' },
} satisfies Meta<typeof ToastProvider>;

export default meta;
type Story = StoryObj<typeof meta>;

const page = () => within(document.body);

export const Default: Story = {
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Schedule' }));
    const region = page().getByRole('region', { name: 'Notifications' });
    // Fades in, so wait for it to be fully shown.
    await waitFor(() => expect(within(region).getByText('Campaign scheduled')).toBeVisible());
    // Announced through the polite live region that was already on the page.
    await expect(page().getByRole('status')).toHaveTextContent(
      'Campaign scheduled. Black Friday starts sending at 9:00.',
    );
    // The action runs and closes the toast.
    await userEvent.click(within(region).getByRole('button', { name: 'Undo' }));
    await expect(within(region).queryByText('Campaign scheduled')).not.toBeInTheDocument();
    await waitFor(() => expect(within(region).getByText('Schedule cancelled')).toBeVisible());
  },
};

export const ErrorsWaitForTheUser: Story = {
  play: async ({ canvas }) => {
    await userEvent.click(canvas.getByRole('button', { name: 'Simulate an outage' }));
    // Errors go to the assertive region and do not auto-hide.
    await expect(page().getByRole('alert')).toHaveTextContent('Provider unavailable');
    await userEvent.click(page().getByRole('button', { name: 'Dismiss: Provider unavailable' }));
    await expect(page().queryByText('Provider unavailable', { selector: 'p' })).not.toBeInTheDocument();
  },
};

export const AutoHideAndQueue: Story = {
  play: async ({ canvas }) => {
    const region = page().getByRole('region', { name: 'Notifications' });
    const save = canvas.getByRole('button', { name: 'Save draft' });
    for (let i = 0; i < 4; i++) await userEvent.click(save);
    // Three on screen, the fourth waits.
    await expect(within(region).getAllByRole('listitem')).toHaveLength(3);
    // Hovering any toast pauses all of them.
    const [first] = within(region).getAllByRole('listitem');
    await userEvent.hover(first!);
    await new Promise((resolve) => setTimeout(resolve, 1800));
    await expect(within(region).getAllByRole('listitem')).toHaveLength(3);
    await userEvent.unhover(first!);
    // After the others time out, the queued one shows and then hides too.
    await waitFor(() => expect(within(region).queryAllByRole('listitem')).toHaveLength(0), { timeout: 6000 });
  },
};

function ShowAllTones() {
  const { toast } = useToast();
  const shown = useRef(false);
  useEffect(() => {
    if (shown.current) return;
    shown.current = true;
    toast({ title: 'Draft saved', duration: Infinity });
    toast({
      title: 'Campaign scheduled',
      description: 'Starts sending at 9:00.',
      tone: 'success',
      duration: Infinity,
      action: { label: 'Undo', onClick: () => {} },
    });
    toast({ title: 'Provider unavailable', description: 'Messages are queued and will retry.', tone: 'danger' });
  }, [toast]);
  return null;
}

/** One toast per tone, kept on screen, for review and the visual regression screenshots. */
export const Tones: Story = {
  args: { children: <ShowAllTones /> },
};
