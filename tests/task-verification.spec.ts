import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { BoardPage } from '../pages/BoardPage';
import testData from '../test-data.json';

test.describe('Asana Demo App - Task Verification', () => {
  
  for (const data of testData) {
    // Notice the backticks (`) and variables (${}) here!
    test(`${data.id}: Verify "${data.task}" is in "${data.column}"`, async ({ page }) => {
      
      const loginPage = new LoginPage(page);
      const boardPage = new BoardPage(page);

      await loginPage.navigate();
      await loginPage.login('admin', 'password123');
      await boardPage.navigateToApp(data.app);
      await boardPage.verifyTaskInColumnAndTags(data.task, data.column, data.tags);
      
    });
  }
});