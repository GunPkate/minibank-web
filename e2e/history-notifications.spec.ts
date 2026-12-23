import { test, expect } from './app';

test.describe('Transfer history', () => {
  test.beforeEach(async ({ app }) => app.goTo('Transfers'));

  test('FR-20 status tabs filter the list', async ({ app }) => {
    const rows = app.page.getByRole('table').getByRole('row');
    await app.page.getByRole('tab', { name: 'Failed' }).click();
    await expect(app.page.getByText('3 of 10 transfers')).toBeVisible();
    for (const r of await rows.all().then(all => all.slice(1))) await expect(r).toContainText('Failed');
    await app.page.getByRole('tab', { name: 'All' }).click();
    await expect(app.page.getByText('10 of 10 transfers')).toBeVisible();
  });

  test('FR-21 search finds by account number or amount, and an empty result offers a reset', async ({ app }) => {
    await app.page.getByLabel('Search by account or amount').fill('1000000057');
    await expect(app.page.getByText('2 of 10 transfers')).toBeVisible();
    await app.page.getByLabel('Search by account or amount').fill('2,850');
    await expect(app.page.getByText('1 of 10 transfers')).toBeVisible();
    await app.page.getByLabel('Search by account or amount').fill('no-such-thing');
    await expect(app.page.getByText('No transfers match these filters')).toBeVisible();
    await app.page.getByRole('button', { name: 'Clear filters' }).click();
    await expect(app.page.getByText('10 of 10 transfers')).toBeVisible();
  });

  test('FR-22 failed transfers show a readable reason and can be retried', async ({ app }) => {
    await expect(app.page.getByText('Not enough money in the account')).toBeVisible();
    await app.page.getByRole('table').getByRole('row', { name: /New Year gift/ }).click();
    const detail = app.page.getByRole('dialog', { name: 'Transfer details' });
    await detail.getByRole('button', { name: 'Try this transfer again' }).click();
    await expect(app.transferDrawer().getByLabel('Amount')).toHaveValue('15000.00');   // prefilled
  });
});

test.describe('Notifications', () => {
  test('FR-30 notifications list money in and out, with masked account numbers', async ({ app }) => {
    await app.goTo('Notifications');
    await expect(app.page.getByText(/Received ฿5,000.00 from account xxxxxx0040/).filter({ visible: true })).toBeVisible();
    await expect(app.page.getByText(/\b1000000040\b/)).toHaveCount(0);   // never the full number
  });

  test('FR-31 mark all as read clears the unread count', async ({ app }) => {
    await expect(app.nav('Notifications')).toHaveAccessibleName(/3/);
    await app.goTo('Notifications');
    await app.page.getByRole('button', { name: 'Mark all as read' }).click();
    await expect(app.nav('Notifications')).toHaveAccessibleName(/^Notifications$/);
  });
});
