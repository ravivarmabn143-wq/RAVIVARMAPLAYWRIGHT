import {test,expect} from '@playwright/test';

test ("Add Employee", async({page})=>{

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  await page.locator("input[placeholder='Username']").fill('Admin');

  await page.locator("input[placeholder='Password']").fill('admin123');

  await page.locator("button[type='submit']").click();
  
  await page.getByRole('link', { name: 'PIM' }).click();

  await page.locator("(//a[@class='oxd-topbar-body-nav-tab-item'])[2]").click();

  await page.locator("input[name='firstName']").fill('Krishna');

  await page.locator("input[name='lastName']").fill('Manohar');

  await page.locator("(//input[@class='oxd-input oxd-input--active'])[2]").fill('84744');
  
  await expect(page.getByRole('button', { name: 'Save' })).toBeVisible();

  await page.getByRole('button', { name: 'Save' }).click();

  await expect(page.getByTitle('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewPersonalDetails/empNumber/351')).toBeVisible();
});

test ("Add Employee without Details", async({page})=>{

await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  await page.locator("input[placeholder='Username']").fill('Admin');

  await page.locator("input[placeholder='Password']").fill('admin123');

  await page.locator("button[type='submit']").click();
  
  await page.getByRole('link', { name: 'PIM' }).click();

  await page.locator("(//a[@class='oxd-topbar-body-nav-tab-item'])[2]").click();

  await page.locator("input[name='firstName']").fill('');
  
  await expect(page.getByText('Required')).toBeVisible();

  await page.locator("input[name='lastName']").fill('');

  await expect(page.getByText('Required')).toBeVisible();

  await page.locator("(//input[@class='oxd-input oxd-input--active'])[2]").fill('84873947348047773987');

  await expect(page.getByText('Should not exceed 10 characters')).toBeVisible();

});
