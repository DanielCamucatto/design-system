import {
  Button,
  Checkbox,
  Dialog,
  Radio,
  RadioGroup,
  Select,
  Switch,
  Tab,
  TabList,
  TabPanel,
  Tabs,
  TextField,
  Tooltip,
  useToast,
} from '@danielcamucatto/react';
import { vars } from '@danielcamucatto/tokens';
import { useEffect, useState } from 'react';

export function App() {
  const { toast } = useToast();
  const [dark, setDark] = useState(false);
  const [confirming, setConfirming] = useState(false);

  // On <html>, so everything follows the theme: toasts and dialogs included.
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  }, [dark]);

  return (
    <div className="page">
      <header className="header">
        <h1>Black Friday</h1>
        <Switch label="Dark theme" checked={dark} onChange={(e) => setDark(e.target.checked)} />
      </header>

      <Tabs defaultValue="settings">
        <TabList aria-label="Campaign sections">
          <Tab value="settings">Settings</Tab>
          <Tab value="audience">Audience</Tab>
        </TabList>

        <TabPanel value="settings">
          <form
            className="form"
            onSubmit={(e) => {
              e.preventDefault();
              toast({ title: 'Campaign saved', tone: 'success' });
            }}
          >
            <TextField name="name" label="Campaign name" defaultValue="Black Friday" required />
            <Select name="channel" label="Channel" defaultValue="sms">
              <option value="sms">SMS</option>
              <option value="email">E-mail</option>
            </Select>
            <RadioGroup name="speed" legend="Delivery speed" defaultValue="standard" inline>
              <Radio value="standard" label="Standard" />
              <Radio value="fast" label="Fast" />
            </RadioGroup>
            <Checkbox name="quiet" label="Respect quiet hours" defaultChecked />
            <div className="actions">
              <Button type="submit" variant="primary">
                Save
              </Button>
              <Tooltip content="Removes the campaign and its pending messages.">
                <Button variant="danger" onClick={() => setConfirming(true)}>
                  Delete
                </Button>
              </Tooltip>
            </div>
          </form>
        </TabPanel>

        <TabPanel value="audience">
          {/* Tokens are also available from TypeScript as CSS variable references. */}
          <p style={{ color: vars.color.text.secondary }}>12,400 recipients in 3 segments.</p>
        </TabPanel>
      </Tabs>

      <Dialog
        open={confirming}
        onClose={() => setConfirming(false)}
        title="Delete “Black Friday”?"
        description="The campaign and its pending messages will be removed."
        actions={
          <>
            <Button onClick={() => setConfirming(false)}>Cancel</Button>
            <Button
              variant="danger"
              onClick={() => {
                setConfirming(false);
                toast({ title: 'Campaign deleted', tone: 'danger', duration: 4000 });
              }}
            >
              Delete
            </Button>
          </>
        }
      />
    </div>
  );
}
