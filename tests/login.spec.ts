import { test, expect } from '@playwright/test';
test.describe('User login to Demobank', () => {
  test('Successful login with correct credentials', async ({ page }) => {
    await page.goto('https://demo-bank.vercel.app/index.html');

    await page.getByTestId('login-input').fill('testerLO');
    await page.getByTestId('password-input').fill('makapaka');
    await page.getByTestId('login-button').click();


    await expect(page.getByTestId('user-name')).toHaveText('Jan Demobankowy')
  });

  test('Unsuccessful login with short username', async ({ page }) => {
    await page.goto('https://demo-bank.vercel.app/index.html');
    await page.locator('div').nth(5).click();
    await page.getByTestId('login-input').fill('tester');
    await page.getByTestId('password-input').click();

    await expect(page.getByTestId('error-login-id')).toHaveText('identyfikator ma min. 8 znaków')
  })
  test('Unsuccessful login with short password', async ({ page }) => {

    //makapaka
    await page.goto('https://demo-bank.vercel.app/index.html');
    await page.locator('div').nth(5).click();
    await page.getByTestId('login-input').fill('tester');
    await page.getByTestId('password-input').fill('maka');
    await page.getByTestId('password-input').blur()


    await expect(page.getByTestId('error-login-password')).toHaveText('hasło ma min. 8 znaków')

  })
})