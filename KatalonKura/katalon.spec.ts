import { test, expect } from '@playwright/test';
//aqui se importa el archivo del page object model
import { AppointmentPage, LoginPage } from './LoginKatalon';



test('make an appointment', async ({ page }) => {
  await page.goto('https://katalon-demo-cura.herokuapp.com/');
  await page.getByText('Make Appointment').click()
  //await page.getByRole('link', {name: 'Make Appointment' })
  await expect (page.getByText('Please login to make appointment.')).toBeVisible()
  const loginPage = new LoginPage(page)
  await loginPage.fillUsername('John Doe') //aqui se tiene que pasar el parametro del POM dentro del parentesis
  await loginPage.fillPassword('ThisIsNotAPassword')
  await loginPage.clickonLogin()
  await expect (page.getByText('Facility')).toBeVisible()
  const appointmentPage = new AppointmentPage(page)
  await appointmentPage.facilityCheck()
  await page.keyboard.type('HongKong')

  await page.keyboard.press('Enter')
  //await expect (page.getByText('HongKong CURA Healthcare Center')).toBeVisible()


  await appointmentPage.selectHealthcareProgram('Medicare')
  //await page.pause();
  await appointmentPage.fillDate()
  await appointmentPage.fillDateData('25/07/2026')
  //await page.pause();
 // await page.pause();
  await page.keyboard.press('Enter')
  await appointmentPage.clickBook()
  await expect (page.getByText('Go to Homepage')).toBeVisible()


});


test('negative test, no date selected', async ({ page }) => {
  await page.goto('https://katalon-demo-cura.herokuapp.com/');
  await page.getByText('Make Appointment').click()
  await expect (page.getByText('Please login to make appointment.')).toBeVisible()
  const loginPage = new LoginPage(page)


  await loginPage.fillUsername('John Doe')
  await loginPage.fillPassword('ThisIsNotAPassword')
  await loginPage.clickonLogin()


  await expect (page.getByText('Facility')).toBeVisible()
  const appointmentPage = new AppointmentPage(page)
  await appointmentPage.facilityCheck()
  await page.keyboard.type('Seoul')
  await page.keyboard.press('Enter')

  await appointmentPage.selectMedicaidProgram()
  //await page.pause();
  await appointmentPage.clickBook()
  await expect (page.getByText('Go to Homepage')).not.toBeVisible();

});

test('checkbox validation', async ({ page }) => {
  await page.goto('https://katalon-demo-cura.herokuapp.com/');
  await page.getByText('Make Appointment').click()
  await expect (page.getByText('Please login to make appointment.')).toBeVisible()
  const loginPage = new LoginPage(page)


  await loginPage.fillUsername('John Doe')
  await loginPage.fillPassword('ThisIsNotAPassword')
  await loginPage.clickonLogin()


  await expect (page.getByText('Facility')).toBeVisible()
  const appointmentPage = new AppointmentPage(page)
  await appointmentPage.facilityCheck()
  await page.keyboard.type('HongKong')

  await page.keyboard.press('Enter')
  //await expect (page.getByText('HongKong CURA Healthcare Center')).toBeVisible()
  await page.getByText('Apply for hospital readmission').click()
  //await appointmentPage.verifyReadmissionIsChecked()
  await appointmentPage.selectHealthcareProgram('Medicaid')
  await appointmentPage.fillDate()
  await appointmentPage.fillDateData('25/07/2026')
  //await page.pause();
  await page.keyboard.press('Enter')
  await appointmentPage.clickBook()
  await expect (page.getByText('Go to Homepage')).toBeVisible()
});

 // Click the get started link.
  /*await page.locator('input[id=\'user-name\']').fill('standard_user')
  //await page.locator('#password').fill('secret_sauce');
  await page.getByRole('textbox', {name: 'Password'}).fill('secret_sauce')
  //await page.locator('#login-button').click();
  await page.getByRole('button', {name: 'Login'}).click()
  await expect(page.getByText('Products')).toBeVisible()*/
  //aqui vamos a llamar a la accion del object model
  //await page.getByRole('link', {name: 'Make Appointment'}).click()
  //await page.locator('#btn-make-appointment').click()