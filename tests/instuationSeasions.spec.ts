import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://stg.arabtherapy.com/ar');
await page.locator('[data-test-id="instant-therapy-card"]').click();  await page.getByTestId('slide-what-brought-you').getByText('الاكتئاب').click();
  await page.getByTestId('what-brought-you-next-btn').click();
await page.locator('#recently-symptoms-1').locator('..').click(); 
await page.getByTestId('recently-symptoms-next-btn').click();
await page.locator('[data-testid="have-treatment-before-2"]').click();
 await page.getByTestId('age-input').click();
  await page.getByTestId('age-input').fill('25');
  await page.getByTestId('age-next-btn').click();
  await page.getByTestId('gender-1').click();
  await page.getByTestId('country-id-autocomplete').click();
  await page.getByTestId('country-option-jordan').click();
  await page.getByTestId('country-id-next-btn').click();
  await page.getByTestId('are-you-religious-2').click();
  await page.getByTestId('family-history-of-psychological-problems-1').click();
  await page.getByTestId('suffer-physical-health-problems-2').click();
  await page.getByTestId('patient-preferred-contact-method-1').click();
  await page.getByTestId('how-did-you-hear-about-us-2').click();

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



await page.getByRole('link', { name: 'ابدأ استشارة فورية' }).click();
await page.waitForTimeout(5000);
  await page.locator('#payment-option-paymob-wallets > .payment-label > .radio-btn').click();
  await page.getByRole('textbox', { name: 'رقم الهاتف' }).fill('01010101010');
  await page.getByRole('button', { name: 'اشترك الآن' }).click();
  await page.locator('#userPin').fill('123456');
  await page.locator('#userOTP').fill('123456');
  await page.getByRole('button', { name: 'Pay with Wallet' }).click();
});



