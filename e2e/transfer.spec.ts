import { test, expect } from './app';

test.describe('New transfer', () => {
  test('FR-10 invalid input is explained and nothing is sent', async ({ app }) => {
    const d = await app.openTransfer();
    const review = d.getByRole('button', { name: 'Review transfer' });

    await app.fillTransfer('12345', '100');
    await review.click();
    await expect(d.getByText('Enter the full 10-digit account number.')).toBeVisible();

    await app.fillTransfer('1000000008', '100');                // same as the From account
    await review.click();
    await expect(d.getByText('Choose a different account to send to.')).toBeVisible();

    await app.fillTransfer('1000000016', '10.555');
    await review.click();
    await expect(d.getByText('Enter an amount like 1500 or 1500.50.')).toBeVisible();

    await app.fillTransfer('1000000016', '90000');
    await review.click();
    await expect(d.getByText("That's more than the ฿84,250.00 available.")).toBeVisible();

    await expect(d.getByRole('button', { name: /^Send / })).toHaveCount(0);   // never reached review
  });

  test('FR-11 review shows amount, accounts and a safe-to-retry note before sending', async ({ app }) => {
    const d = await app.openTransfer();
    await app.fillTransfer('1000000032', '1500');
    await d.getByRole('button', { name: 'Review transfer' }).click();
    await expect(d.getByText('฿1,500.00').first()).toBeVisible();
    await expect(d.getByText('Bob (rent) (xxxxxx0032)')).toBeVisible();   // saved payee name resolved
    await expect(d.getByText(/pressing Send again is safe/)).toBeVisible();
    await d.getByRole('button', { name: 'Edit' }).click();             // back to details, values kept
    await expect(d.getByLabel('Amount')).toHaveValue('1500');
  });

  test('FR-12 completed transfer debits the account once and appears first in history', async ({ app }) => {
    await app.send('1000000016', '300.00', 'COMPLETED');
    await expect(app.transferDrawer().getByRole('heading', { name: 'Money sent' })).toBeVisible();
    await app.transferDrawer().getByRole('button', { name: 'Done' }).click();

    await expect(app.page.getByText('฿100,630.50')).toBeVisible();     // total minus 300.00
    await app.goTo('Transfers');
    const first = app.page.getByRole('table').getByRole('row').nth(1);
    await expect(first).toContainText('−฿300.00');
    await expect(first).toContainText('Completed');
  });

  test('FR-13 failed transfer says why and moves no money', async ({ app }) => {
    await app.send('1000000016', '300.00', 'FAILED');
    const d = app.transferDrawer();
    await expect(d.getByRole('heading', { name: 'Transfer not sent' })).toBeVisible();
    await expect(d.getByText(/No money was moved/)).toBeVisible();
    await d.getByRole('button', { name: 'Done' }).click();
    await expect(app.page.getByText('฿100,930.50')).toBeVisible();     // unchanged
  });

  test('FR-14 timeout is shown as being confirmed, never as failed, and tells the user not to resend', async ({ app }) => {
    await app.send('1000000016', '300.00', 'UNKNOWN');
    const d = app.transferDrawer();
    await expect(d.getByRole('heading', { name: 'We are confirming your transfer' })).toBeVisible();
    await expect(d.getByText(/don't send it again/)).toBeVisible();
    await expect(d.getByRole('heading', { name: 'Transfer not sent' })).toHaveCount(0);
  });

  test('FR-15 a transfer being confirmed resolves without a reload', async ({ app }) => {
    await app.goTo('Transfers');
    await app.page.getByRole('tab', { name: 'Being confirmed' }).click();
    await app.page.getByRole('table').getByRole('row').nth(1).click();
    const detail = app.page.getByRole('dialog', { name: 'Transfer details' });
    await expect(detail.getByText('Being confirmed')).toBeVisible();

    await app.settleUnknownAsCompleted();

    await app.page.getByRole('tab', { name: 'Being confirmed' }).click();
    await expect(app.page.getByText('No transfers match these filters')).toBeVisible();
  });

  test('FR-16 each new transfer gets its own Idempotency-Key', async ({ app }) => {
    await app.send('1000000016', '10.00');
    const first = await app.requestKey();
    await app.transferDrawer().getByRole('button', { name: 'Done' }).click();
    await expect(app.transferDrawer()).toBeHidden();

    await app.send('1000000016', '20.00');
    const second = await app.requestKey();
    expect(first).toMatch(/^[0-9a-f-]{18}/);
    expect(second).not.toEqual(first);
  });

  test('FR-17 Send cannot be pressed twice while the request is in flight', async ({ app }) => {
    const d = await app.openTransfer();
    await app.fillTransfer('1000000016', '50');
    await d.getByRole('button', { name: 'Review transfer' }).click();
    await d.getByRole('button', { name: /^Send / }).click();
    await expect(d.getByText('Sending…')).toBeVisible();
    // While in flight, no primary action may be clickable (hidden or disabled are both fine)
    const primary = d.getByRole('button', { name: /^(Send |Done|Review transfer)/ }).filter({ visible: true });
    for (const button of await primary.all()) await expect(button).toBeDisabled();
  });

  test('FR-18 Escape and Cancel close the transfer without sending', async ({ app }) => {
    await app.openTransfer();
    await app.page.keyboard.press('Escape');
    await expect(app.transferDrawer()).toBeHidden();
    await app.openTransfer();
    await app.transferDrawer().getByRole('button', { name: 'Cancel' }).click();
    await expect(app.transferDrawer()).toBeHidden();
    await app.goTo('Transfers');
    await expect(app.page.getByText('10 of 10 transfers')).toBeVisible();
  });
});
