import { test, expect } from '@playwright/test';

test('Add employee with valid details', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('link', { name: 'PIM' }).click();
  await page.getByRole('link', { name: 'Add Employee' }).click();
  await page.getByRole('textbox', { name: 'First Name' }).fill('vishnu');
  await page.getByRole('textbox', { name: 'Middle Name' }).fill('murthy');
  await page.getByRole('textbox', { name: 'Last Name' }).fill('avathar');
  await page.getByRole('textbox').nth(4).fill('837547');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByText('vishnu avathar')).toBeVisible();

});

test('Add Employee with invalid details', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('link', { name: 'PIM' }).click();
  await page.getByRole('link', { name: 'Add Employee' }).click();
  await page.getByRole('textbox', { name: 'First Name' }).fill('jfdkjfdjfljfpjflkjfljdfkljfjfjfjajfdjfldjf');
  await page.getByRole('textbox', { name: 'Last Name' }).fill('fdkljfkldfu9ufjf9ufj9ffj9fdiidkfifiodfifiiffff');
  await page.getByRole('textbox').nth(4).fill('r8309403843094083');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByText('Should not exceed 30 characters')).toBeVisible();
  await expect(page.getByText('Should not exceed 30 characters')).toBeVisible();
  await expect(page.getByText('Should not exceed 10 characters')).toBeVisible();
});
test('Verify Job Title with valid credentials', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByText('Job').click();
  await page.getByRole('menuitem', { name: 'Job Titles' }).click();
  await page.getByRole('button', { name: ' Add' }).click();
  await page.getByRole('textbox').nth(1).fill('senior');
  await page.getByRole('textbox', { name: 'Type description here' }).fill('engineer');
  await page.getByRole('textbox', { name: 'Add note' }).fill('nothing');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page,getByText('https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewJobTitleList')).toBeVisible();  

});

test('Verify Job Title with Invalid details', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByText('Job').click();
  await page.getByRole('menuitem', { name: 'Job Titles' }).click();
  await page.getByRole('button', { name: ' Add' }).click();
  await page.getByRole('textbox').nth(1).fill('');
  await page.getByRole('textbox', { name: 'Type description here' }).fill('');
  await page.getByRole('textbox', { name: 'Add note' }).fill('');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByText('Required')).toBeVisible();

});
test('Verify paygrade with valid details', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByText('Job').click();
  await page.getByRole('menuitem', { name: 'Pay Grades' }).click();
  await page.getByRole('button', { name: ' Add' }).click();
  await page.locator('form').getByRole('textbox').fill('virat kohli');
  await page.getByRole('button', { name: 'Save' }).click();

});

test('Verify paygrade with Invalid details', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByText('Job').click();
  await page.getByRole('menuitem', { name: 'Pay Grades' }).click();
  await page.getByRole('button', { name: ' Add' }).click();
  await page.locator('form').getByRole('textbox').fill('');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByText('Required')).toBeVisible();

});
test('Verify Employement status valid details', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByText('Job').click();
  await page.getByRole('menuitem', { name: 'Employment Status' }).click();
  await page.getByRole('button', { name: ' Add' }).click();
  await page.locator('form').getByRole('textbox').fill('kdlkadjf9fjdjfdffarafadfrerer');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect (page.getByText('https://opensource-demo.orangehrmlive.com/web/index.php/admin/saveEmploymentStatus')).toBeVisible();

});
test('Verify Employement status invalid details', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByText('Job').click();
  await page.getByRole('menuitem', { name: 'Employment Status' }).click();
  await page.getByRole('button', { name: ' Add' }).click();
  await page.locator('form').getByRole('textbox').fill('');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByText('Required')).toBeVisible();

});
test('Verify Job categories Details valid details', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByText('Job').click();
  await page.getByRole('listitem').filter({ hasText: /^Job Categories$/ }).click();
  await page.getByRole('button', { name: ' Add' }).click();
  await page.locator('form').getByRole('textbox').fill('dfhoiasyffhdfkldoiufui');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByText('https://opensource-demo.orangehrmlive.com/web/index.php/admin/jobCategory')).toBeVisible();
});

test('Verify Job categories Details invalid details', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByText('Job').click();
  await page.getByRole('listitem').filter({ hasText: /^Job Categories$/ }).click();
  await page.getByRole('button', { name: ' Add' }).click();
  await page.locator('form').getByRole('textbox').fill('fhfhdjfhdfhkfhkfyhfkdjhfkhfkjdhfdhfkdhfdhfkjdhfkjdhfkhdfjhfkhkfhh');
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByText('Should not exceed 50 characters')).toBeVisible();
});

test('Verify Job Location Details valid details', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.getByRole('link', { name: 'Admin' }).click();
  await page.getByText('Organization').click();
  await page.getByRole('menuitem', { name: 'Locations' }).click();
  await page.getByRole('textbox').nth(1).fill('ramesh');
  await page.getByRole('textbox').nth(2).fill('kabul');
  await page.getByRole('option', { name: 'Afghanistan' }).click();
  await page.getByRole('button', { name: 'Search' }).click();

});
