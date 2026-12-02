import type { Meta, StoryObj } from '@storybook/react-vite';
import { expect, userEvent } from 'storybook/test';
import { Tab, TabList, TabPanel, Tabs, type TabsProps } from './Tabs.js';

function CampaignTabs(props: Partial<TabsProps>) {
  return (
    <Tabs defaultValue="overview" {...props}>
      <TabList aria-label="Campaign sections">
        <Tab value="overview">Overview</Tab>
        <Tab value="messages">Messages</Tab>
        <Tab value="providers" disabled>
          Providers
        </Tab>
        <Tab value="settings">Settings</Tab>
      </TabList>
      <TabPanel value="overview">12,400 messages queued, 98.2% delivered so far.</TabPanel>
      <TabPanel value="messages">Message list with status per recipient.</TabPanel>
      <TabPanel value="providers">Provider health and failover.</TabPanel>
      <TabPanel value="settings">Quiet hours, sender name and retry policy.</TabPanel>
    </Tabs>
  );
}

const meta = {
  title: 'Components/Tabs',
  component: CampaignTabs,
  subcomponents: { Tabs, TabList, Tab, TabPanel },
  parameters: { layout: 'padded' },
} satisfies Meta<typeof CampaignTabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Automatic: Story = {
  play: async ({ canvas }) => {
    const tab = (name: string) => canvas.getByRole('tab', { name });
    await expect(canvas.getByRole('tablist', { name: 'Campaign sections' })).toBeInTheDocument();
    // One Tab stop: Tab enters on the selected tab.
    await userEvent.tab();
    await expect(tab('Overview')).toHaveFocus();
    // Arrows move and select; the disabled tab is skipped; the ends wrap.
    await userEvent.keyboard('{ArrowRight}');
    await expect(tab('Messages')).toHaveAttribute('aria-selected', 'true');
    await expect(canvas.getByRole('tabpanel')).toHaveTextContent('Message list');
    await userEvent.keyboard('{ArrowRight}');
    await expect(tab('Settings')).toHaveFocus();
    await userEvent.keyboard('{ArrowRight}');
    await expect(tab('Overview')).toHaveFocus();
    await userEvent.keyboard('{End}');
    await expect(tab('Settings')).toHaveAttribute('aria-selected', 'true');
    await userEvent.keyboard('{Home}');
    await expect(tab('Overview')).toHaveFocus();
    // The next Tab goes to the panel, which is named by its tab.
    await userEvent.tab();
    await expect(canvas.getByRole('tabpanel', { name: 'Overview' })).toHaveFocus();
  },
};

export const Manual: Story = {
  args: { activation: 'manual' },
  play: async ({ canvas }) => {
    await userEvent.tab();
    await userEvent.keyboard('{ArrowRight}');
    // Focus moved, selection did not.
    await expect(canvas.getByRole('tab', { name: 'Messages' })).toHaveFocus();
    await expect(canvas.getByRole('tab', { name: 'Overview' })).toHaveAttribute('aria-selected', 'true');
    await userEvent.keyboard('{Enter}');
    await expect(canvas.getByRole('tab', { name: 'Messages' })).toHaveAttribute('aria-selected', 'true');
  },
};

/** Without interaction, for the visual regression screenshots. */
export const Static: Story = {};
