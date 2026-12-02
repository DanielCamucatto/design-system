import { Button, Checkbox, Radio, RadioGroup, Select, Switch, TextField } from '@danielcamucatto/react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { type FormEvent, useState } from 'react';
import { expect, userEvent } from 'storybook/test';

/** Every form component together, the way an app would use them. */
function CampaignForm() {
  const [errors, setErrors] = useState<{ name?: string }>({});
  const [sent, setSent] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = new FormData(event.currentTarget).get('name');
    if (!name) {
      setErrors({ name: 'Give the campaign a name.' });
      // Move focus to the first invalid field so keyboard and screen reader users land on it.
      event.currentTarget.querySelector<HTMLInputElement>('[name="name"]')?.focus();
      return;
    }
    setErrors({});
    setSent(true);
  };

  return (
    <form noValidate onSubmit={submit} style={{ display: 'grid', gap: 20, maxWidth: 420 }}>
      <TextField name="name" label="Campaign name" required error={errors.name} autoComplete="off" />
      <Select name="channel" label="Channel" defaultValue="sms">
        <option value="sms">SMS</option>
        <option value="email">E-mail</option>
        <option value="whatsapp">WhatsApp</option>
      </Select>
      <RadioGroup name="speed" legend="Delivery speed" defaultValue="standard" inline>
        <Radio value="standard" label="Standard" />
        <Radio value="fast" label="Fast" />
      </RadioGroup>
      <Checkbox name="quiet" label="Respect quiet hours" hint="No messages between 9 pm and 8 am." defaultChecked />
      <Switch name="failover" label="Fail over to the backup provider" />
      <div style={{ display: 'flex', gap: 12 }}>
        <Button type="submit" variant="primary">
          Create campaign
        </Button>
        <Button type="reset" variant="ghost">
          Clear
        </Button>
      </div>
      <p role="status" style={{ margin: 0 }}>
        {sent ? 'Campaign created.' : ''}
      </p>
    </form>
  );
}

const meta = {
  title: 'Examples/Campaign form',
  component: CampaignForm,
  parameters: { layout: 'padded' },
} satisfies Meta<typeof CampaignForm>;

export default meta;

export const Default: StoryObj<typeof meta> = {
  play: async ({ canvas }) => {
    // Submitting empty puts focus on the invalid field and explains why.
    await userEvent.click(canvas.getByRole('button', { name: 'Create campaign' }));
    const name = canvas.getByRole('textbox', { name: 'Campaign name' });
    await expect(name).toHaveFocus();
    await expect(name).toHaveAccessibleDescription('Give the campaign a name.');
    // Fixing it and pressing Enter submits.
    await userEvent.keyboard('Natal{Enter}');
    await expect(canvas.getByRole('status')).toHaveTextContent('Campaign created.');
  },
};
