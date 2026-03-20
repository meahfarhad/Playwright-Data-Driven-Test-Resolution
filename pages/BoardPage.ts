import { Page, expect } from '@playwright/test';
export class BoardPage {
  readonly page: Page;
  constructor(page: Page) { this.page = page; }
  async navigateToApp(appName: string) { await this.page.getByRole('button', { name: appName }).click(); }
  async verifyTaskInColumnAndTags(taskName: string, columnName: string, tags: string[]) {
    const column = this.page.locator('.flex-col').filter({ hasText: columnName }).first();
    const taskCard = column.locator('.bg-white').filter({ hasText: taskName }).first();
    await expect(taskCard).toBeVisible({ timeout: 5000 });
    for (const tag of tags) {
      const tagElement = taskCard.getByText(tag, { exact: true });
      await expect(tagElement).toBeVisible();
    }
  }
}
