import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/login';

test.only('test login class', async ({page}) => {

  const Login = new LoginPage(page);
  await page.goto('https://the-internet.herokuapp.com/login');
  await Login.login('tomsmith', 'SuperSecretPassword!');
})

test('test', async ({ page }) => {
  await page.goto('https://the-internet.herokuapp.com/login');
  await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('tomsmith');
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('SuperSecretPassword!');
  await page.getByRole('button', { name: 'Login' }).click();
});