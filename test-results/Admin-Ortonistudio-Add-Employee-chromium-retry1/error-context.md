# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Admin\Ortonistudio.spec.js >> Add Employee
- Location: tests\Admin\Ortonistudio.spec.js:3:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByTitle('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewPersonalDetails/empNumber/351')
Expected: visible
Timeout: 30000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 30000ms
  - waiting for getByTitle('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewPersonalDetails/empNumber/351')
    - waiting for" https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewPersonalDetails/empNumber/192" navigation to finish...
    - navigated to "https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewPersonalDetails/empNumber/192"

```

```yaml
- complementary:
  - navigation "Sidepanel":
    - link "client brand banner":
      - /url: https://www.orangehrm.com/
      - img "client brand banner"
    - textbox "Search"
    - button ""
    - separator
    - list:
      - listitem:
        - link "Admin":
          - /url: /web/index.php/admin/viewAdminModule
      - listitem:
        - link "PIM":
          - /url: /web/index.php/pim/viewPimModule
      - listitem:
        - link "Leave":
          - /url: /web/index.php/leave/viewLeaveModule
      - listitem:
        - link "Time":
          - /url: /web/index.php/time/viewTimeModule
      - listitem:
        - link "Recruitment":
          - /url: /web/index.php/recruitment/viewRecruitmentModule
      - listitem:
        - link "My Info":
          - /url: /web/index.php/pim/viewMyDetails
      - listitem:
        - link "Performance":
          - /url: /web/index.php/performance/viewPerformanceModule
      - listitem:
        - link "Dashboard":
          - /url: /web/index.php/dashboard/index
      - listitem:
        - link "Directory":
          - /url: /web/index.php/directory/viewDirectory
      - listitem:
        - link "Maintenance":
          - /url: /web/index.php/maintenance/viewMaintenanceModule
      - listitem:
        - link "Claim":
          - /url: /web/index.php/claim/viewClaimModule
          - img
          - text: Claim
      - listitem:
        - link "Buzz":
          - /url: /web/index.php/buzz/viewBuzz
- banner:
  - heading "PIM" [level=6]
  - link "Upgrade":
    - /url: https://orangehrm.com/open-source/upgrade-to-advanced
    - button "Upgrade"
  - list:
    - listitem:
      - img "profile picture"
      - paragraph: manda user
      - text: 
  - navigation "Topbar Menu":
    - list:
      - listitem: Configuration 
      - listitem:
        - link "Employee List":
          - /url: "#"
      - listitem:
        - link "Add Employee":
          - /url: "#"
      - listitem:
        - link "Reports":
          - /url: "#"
      - button ""
- heading "Krishna Manohar" [level=6]
- img "profile picture"
- tablist:
  - tab "Personal Details":
    - link "Personal Details":
      - /url: /web/index.php/pim/viewPersonalDetails/empNumber/192
  - tab "Contact Details":
    - link "Contact Details":
      - /url: /web/index.php/pim/contactDetails/empNumber/192
  - tab "Emergency Contacts":
    - link "Emergency Contacts":
      - /url: /web/index.php/pim/viewEmergencyContacts/empNumber/192
  - tab "Dependents":
    - link "Dependents":
      - /url: /web/index.php/pim/viewDependents/empNumber/192
  - tab "Immigration":
    - link "Immigration":
      - /url: /web/index.php/pim/viewImmigration/empNumber/192
  - tab "Job":
    - link "Job":
      - /url: /web/index.php/pim/viewJobDetails/empNumber/192
  - tab "Salary":
    - link "Salary":
      - /url: /web/index.php/pim/viewSalaryList/empNumber/192
  - tab "Report-to":
    - link "Report-to":
      - /url: /web/index.php/pim/viewReportToDetails/empNumber/192
  - tab "Qualifications":
    - link "Qualifications":
      - /url: /web/index.php/pim/viewQualifications/empNumber/192
  - tab "Memberships":
    - link "Memberships":
      - /url: /web/index.php/pim/viewMemberships/empNumber/192
- heading "Personal Details" [level=6]
- separator
- text: Employee Full Name*
- textbox "First Name": Krishna
- textbox "Middle Name"
- textbox "Last Name": Manohar
- separator
- text: Employee Id
- textbox: "84744"
- text: Other Id
- textbox
- text: Driver's License Number
- textbox
- text: License Expiry Date
- textbox "yyyy-dd-mm"
- text: 
- separator
- text: Nationality -- Select --  Marital Status -- Select --  Date of Birth
- textbox "yyyy-dd-mm"
- text:  Gender
- radio "Male"
- text: Male
- radio "Female"
- text: Female
- separator
- paragraph: "* Required"
- button "Save"
- separator
- heading "Custom Fields" [level=6]
- separator
- text: Blood Type -- Select --  Test_Field
- textbox
- separator
- button "Save"
- separator
- heading "Attachments" [level=6]
- button " Add"
- separator
- text: No Records Found
- table:
  - rowgroup:
    - row " File Name Description Size Type Date Added Added By Actions":
      - columnheader "":
        - checkbox ""
        - text: 
      - columnheader "File Name"
      - columnheader "Description"
      - columnheader "Size"
      - columnheader "Type"
      - columnheader "Date Added"
      - columnheader "Added By"
      - columnheader "Actions"
  - rowgroup
- paragraph: OrangeHRM OS 5.8
- paragraph:
  - text: © 2005 - 2026
  - link "OrangeHRM, Inc":
    - /url: http://www.orangehrm.com
  - text: . All rights reserved.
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
> 27 |   await expect(page.getByTitle('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewPersonalDetails/empNumber/351')).toBeVisible();
     |                                                                                                                                  ^ Error: expect(locator).toBeVisible() failed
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