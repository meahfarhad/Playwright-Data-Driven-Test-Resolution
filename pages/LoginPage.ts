import { Page } from '@playwright/test';
export class LoginPage {
  readonly page: Page;
  constructor(page: Page) { this.page = page; }
  async navigate() { await this.page.goto('https://animated-gingersnap-8cf7f2.netlify.app/'); }
  async login(username: string, password: string) {
    await this.page.locator('#username').fill(username);
    await this.page.locator('#password').fill(password);
    await this.page.getByRole('button', { name: /sign in/i }).click();
  }
}
