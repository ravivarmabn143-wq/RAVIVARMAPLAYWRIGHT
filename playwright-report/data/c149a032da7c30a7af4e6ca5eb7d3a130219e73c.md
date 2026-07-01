# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Admin\Ortonistudio.spec.js >> Add Employee
- Location: tests\Admin\Ortonistudio.spec.js:3:5

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: locator.click: Test timeout of 60000ms exceeded.
Call log:
  - waiting for locator('button[type=\'submit\']')
    - locator resolved to <button type="submit" data-v-10d463b7="" data-v-0af708be="" class="oxd-button oxd-button--medium oxd-button--main orangehrm-login-button">…</button>
  - attempting click action
    - waiting for element to be visible, enabled and stable
    - element is visible, enabled and stable
    - scrolling into view if needed
    - done scrolling
    - performing click action

```

# Page snapshot

```yaml
- generic [ref=e4]:
  - generic [ref=e6]:
    - img "company-branding" [ref=e8]
    - generic [ref=e9]:
      - heading "Login" [level=5] [ref=e10]
      - generic [ref=e11]:
        - generic [ref=e13]:
          - paragraph [ref=e14]: "Username : Admin"
          - paragraph [ref=e15]: "Password : admin123"
        - generic [ref=e16]:
          - generic [ref=e18]:
            - generic [ref=e19]:
              - generic [ref=e20]: 
              - generic [ref=e21]: Username
            - textbox "Username" [ref=e23]: Admin
          - generic [ref=e25]:
            - generic [ref=e26]:
              - generic [ref=e27]: 
              - generic [ref=e28]: Password
            - textbox "Password" [ref=e30]: admin123
          - button "Login" [ref=e32] [cursor=pointer]
          - paragraph [ref=e34] [cursor=pointer]: Forgot your password?
      - generic [ref=e35]:
        - generic [ref=e36]:
          - link [ref=e37]:
            - /url: https://www.linkedin.com/company/orangehrm/mycompany/
          - link [ref=e40]:
            - /url: https://www.facebook.com/OrangeHRM/
          - link [ref=e43]:
            - /url: https://twitter.com/orangehrm?lang=en
          - link [ref=e46]:
            - /url: https://www.youtube.com/c/OrangeHRMInc
        - generic [ref=e49]:
          - paragraph [ref=e50]: OrangeHRM OS 5.8
          - paragraph [ref=e51]:
            - text: © 2005 - 2026
            - link "OrangeHRM, Inc" [ref=e52]:
              - /url: http://www.orangehrm.com
            - text: . All rights reserved.
  - img "orangehrm-logo" [ref=e54]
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
> 11 |   await page.locator("button[type='submit']").click();
     |                                               ^ Error: locator.click: Test timeout of 60000ms exceeded.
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
  32 | await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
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