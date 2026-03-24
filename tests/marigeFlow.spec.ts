import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://stg.arabtherapy.com/ar');
  await page.getByText('ابدأ الآن إنشاء حساب').click();
  await page.getByTestId('therapist-type-2').click();
  await page.getByTestId('prefer-to-attend-the-sessions-together-1').click();
  await page.getByTestId('relationship-status-1').click();
  await page.getByTestId('current-relationship-duration-1').click();
  await page.getByTestId('who-requested-the-therapy-1').click();
  await page.getByText('ضعف في التواصل').click();
  await page.getByTestId('main-challenges-next-btn').click();
  await page.getByTestId('previously-sought-couples-therapy-2').click();
  await page.getByText('تحسين التواصل').click();
  await page.getByTestId('main-goal-couples-therapy-next-btn').click();
  await page.getByTestId('preferred-therapist-gender-1').click();
  await page.getByTestId('country-id-autocomplete').click();
  await page.getByTestId('country-option-jordan').click();
  await page.getByTestId('country-id-next-btn').click();
  await page.getByTestId('how-did-you-hear-about-us-1').click();
  await page.getByTestId('patient-preferred-contact-method-1').click();

// 1️⃣ First Name
  await page.evaluate(() => {
    const firstNameInput = document.getElementById('register-first-name') as HTMLInputElement;
    if (firstNameInput) {
      firstNameInput.value = 'Ayyash Automation';
      firstNameInput.dispatchEvent(new Event('input', { bubbles: true }));
      firstNameInput.dispatchEvent(new Event('change', { bubbles: true }));
    }
  });
  // 2️⃣ Last Name with random 3 digits
  const randomNumber = Math.floor(100 + Math.random() * 900);
  const lastNameValue = `Test${randomNumber}`;

  await page.evaluate((lastName) => {
    const lastNameInput = document.getElementById('register-last-name') as HTMLInputElement;
    if (lastNameInput) {
      lastNameInput.value = lastName;
      lastNameInput.dispatchEvent(new Event('input', { bubbles: true }));
      lastNameInput.dispatchEvent(new Event('change', { bubbles: true }));
      console.log(`Last name filled: ${lastName}`);
    }
  }, lastNameValue);

  // ⏱️ wait 2 sec after inserting last name
  await page.waitForTimeout(2000);

  // 3️⃣ Email
  const emailValue = `Mohammad.Ayyash+AyyashAutomation${lastNameValue}@Arabtherapy.com`;

  await page.evaluate((email) => {
    const emailInput = document.getElementById('register-email') as HTMLInputElement;
    if (emailInput) {
      emailInput.value = email;
      emailInput.dispatchEvent(new Event('input', { bubbles: true }));
      emailInput.dispatchEvent(new Event('change', { bubbles: true }));
      console.log(`Email filled: ${email}`);
    }
  }, emailValue);

  // ⏱️ wait 2 sec after filling email
  await page.waitForTimeout(2000);
  const passwordValue = '1234';

  await page.evaluate((password) => {
    const passwordInput = document.getElementById('register-password') as HTMLInputElement;
    if (passwordInput) {
      passwordInput.value = password;
      passwordInput.dispatchEvent(new Event('input', { bubbles: true }));
      passwordInput.dispatchEvent(new Event('change', { bubbles: true }));
      console.log(`Password filled: ${password}`);
    }
  }, passwordValue);

  await page.evaluate(() => {
    const checkbox = document.getElementById('register-terms') as HTMLInputElement;

    if (checkbox && !checkbox.checked) {
      checkbox.checked = true;

      // Trigger Vue/Vuetify reactivity
      checkbox.dispatchEvent(new Event('input', { bubbles: true }));
      checkbox.dispatchEvent(new Event('change', { bubbles: true }));

      console.log('Terms & conditions checkbox checked');
    }
  });
  await page.getByTestId('register-submit').click();
  await page.waitForTimeout(10000);
});