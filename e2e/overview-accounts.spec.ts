import { test, expect } from './app';

test.describe('Overview and accounts', () => {
  test('FR-01 total balance is the exact sum of all accounts', async ({ app }) => {
    // 84,250.00 + 12,480.50 + 4,200.00
    await expect(app.page.getByText('฿100,930.50')).toBeVisible();
  });

  test('FR-02 every account shows name, number, status and balance', async ({ app }) => {
    await app.goTo('Accounts');
    const table = app.page.getByRole('table');
    for (const [name, no, balance] of [
      ['Everyday savings', '1000000008', '฿84,250.00'],
      ['Current account', '1000000016', '฿12,480.50'],
      ['Holiday fund', '1000000024', '฿4,200.00'],
    ]) {
      const row = table.getByRole('row', { name: new RegExp(name) });
      await expect(row).toContainText(no);
      await expect(row).toContainText(balance);
    }
    await expect(table.getByRole('row', { name: /Holiday fund/ })).toContainText('Frozen');
  });

  test('FR-03 a frozen account cannot start a transfer', async ({ app }) => {
    const card = app.page.getByRole('article').filter({ hasText: 'Holiday fund' });
    await expect(card.getByRole('button', { name: 'Transfer' })).toBeDisabled();

    await app.openTransfer();
    const from = app.transferDrawer().getByLabel('From');
    await expect(from.locator('option')).toHaveCount(2);           // only ACTIVE accounts
    await expect(from).not.toContainText('Holiday fund');
  });

  test('FR-04 opening an account requires a first deposit of at least 500.00', async ({ app }) => {
    await app.page.getByRole('button', { name: 'Open account' }).first().click();
    const dialog = app.page.getByRole('dialog', { name: 'Open a new account' });
    await dialog.getByLabel('First deposit').fill('499.99');
    await dialog.getByRole('button', { name: 'Open account' }).click();
    await expect(dialog.getByText('The first deposit must be at least ฿500.00.')).toBeVisible();

    await dialog.getByLabel('First deposit').fill('1500');
    await dialog.getByRole('button', { name: 'Open account' }).click();
    await expect(dialog).toBeHidden();
    await app.goTo('Accounts');
    await expect(app.page.getByRole('table').getByText('฿1,500.00')).toBeVisible();
  });
});
