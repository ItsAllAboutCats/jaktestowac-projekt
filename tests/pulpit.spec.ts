import { test, expect } from '@playwright/test';

test.describe('Pulpit tets', () => {

    test('quick payment with correct data', async ({ page }) => {
        await page.goto('https://demo-bank.vercel.app/pulpit.html');
        await page.getByTestId('login-input').fill('testerLO');
        await page.getByTestId('password-input').fill('makapaka');
        await page.getByTestId('login-button').click();

        await page.locator('#widget_1_transfer_receiver').selectOption('2');
        await page.locator('#widget_1_transfer_amount').fill('150');
        await page.locator('#widget_1_transfer_title').fill('Zwrot Środków');

        await page.getByRole('button', { name: 'wykonaj' }).click();
        await page.getByTestId('close-button').click();

        await expect(page.locator('#show_messages')).toContainText('Przelew wykonany! Chuck')

    })

    test.only('successful mobile top-up', async ({ page }) => {
        //login
        await page.goto('https://demo-bank.vercel.app/pulpit.html');
        await page.getByTestId('login-input').fill('testerLO');
        await page.getByTestId('password-input').fill('makapaka');
        await page.getByTestId('login-button').click();

        //top-up
        await page.locator('#widget_1_topup_receiver').selectOption('500 xxx xxx');
        await page.locator('#widget_1_topup_amount').fill('40');
        await page.locator('#uniform-widget_1_topup_agreement span').click();
        await page.getByRole('button', { name: 'doładuj telefon' }).click();
        await page.getByTestId('close-button').click();

        //expect
        await expect(page.getByTestId('message-text')).toContainText('Doładowanie wykonane! 40')
    })
});