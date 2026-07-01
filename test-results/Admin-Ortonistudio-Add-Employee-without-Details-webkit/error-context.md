# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Admin\Ortonistudio.spec.js >> Add Employee without Details
- Location: tests\Admin\Ortonistudio.spec.js:30:5

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: page.goto: Test timeout of 60000ms exceeded.
Call log:
  - navigating to "https://opensource-demo.orangehrmlive.com/web/index.php/auth/login", waiting until "load"

```

# Test source

```ts
  1  | import {test,expect} from '@playwright/test';
  2  | 
  3  | test ("Add Employee", async({page})=>{
  4  | 
  5  |   await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  6  | 
  7  |   await page.locator("input[placeholder='Username']").fill('Admin');
  8  | 
  9  |   await page.locator("input[placeholder='Password']").fill('admin123');
  10 | 
  11 |   await page.locator("button[type='submit']").click();
  12 |   
  13 |   await page.getByRole('link', { name: 'PIM' }).click();
  14 | 
  15 |   await page.locator("(//a[@class='oxd-topbar-body-nav-tab-item'])[2]").click();
  16 | 
  17 |   await page.locator("input[name='firstName']").fill('Krishna');
  18 | 
  19 |   await page.locator("input[name='lastName']").fill('Manohar');
  20 | 
  21 |   await page.locator("(//input[@class='oxd-input oxd-input--active'])[2]").fill('84744');
  22 |   
  23 |   await expect(page.getByRole('button', { name: 'Save' })).toBeVisible();
  24 | 
  25 |   await page.getByRole('button', { name: 'Save' }).click();
  26 | 
  27 |   await expect(page.getByTitle('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewPersonalDetails/empNumber/351')).toBeVisible();
  28 | });
  29 | 
  30 | test ("Add Employee without Details", async({page})=>{
  31 | 
> 32 | await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
     |            ^ Error: page.goto: Test timeout of 60000ms exceeded.
  33 | 
  34 |   await page.locator("input[placeholder='Username']").fill('Admin');
  35 | 
  36 |   await page.locator("input[placeholder='Password']").fill('admin123');
  37 | 
  38 |   await page.locator("button[type='submit']").click();
  39 |   
  40 |   await page.getByRole('link', { name: 'PIM' }).click();
  41 | 
  42 |   await page.locator("(//a[@class='oxd-topbar-body-nav-tab-item'])[2]").click();
  43 | 
  44 |   await page.locator("input[name='firstName']").fill('');
  45 |   
  46 |   await expect(page.getByText('Required')).toBeVisible();
  47 | 
  48 |   await page.locator("input[name='lastName']").fill('');
  49 | 
  50 |   await expect(page.getByText('Required')).toBeVisible();
  51 | 
  52 |   await page.locator("(//input[@class='oxd-input oxd-input--active'])[2]").fill('84873947348047773987');
  53 | 
  54 |   await expect(page.getByText('Should not exceed 10 characters')).toBeVisible();
  55 | 
  56 | });
  57 | 
```