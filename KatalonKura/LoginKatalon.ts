import { expect, Locator, Page } from "@playwright/test";

//crear una clase
export class LoginPage{
    private readonly usernameText: Locator
    private readonly passwordText: Locator
    private readonly loginButton: Locator

    //aqui es pura localizacion
    constructor(page: Page){
        this.usernameText = page.locator('input[id=\'txt-username\']')        
        this.passwordText = page.locator('input[id=\'txt-password\']')   
        this.loginButton = page.getByRole('button', {name: 'Login'})

    }

    //para las interacciones
    //si se quiere no hardcodear un valor, se pasa un parametro para que sea personalizado
    //y ese parametro tambien pasa en el await
    async fillUsername(username: string){
        await this.usernameText.fill(username)
    }

    async fillPassword(password: string){
        await this.passwordText.fill(password)
    }


    async clickonLogin(){

        await this.loginButton.click()

    }


    //se puede hacer todo el proceso de llenar los campos en uno solo
    /*
    async loginwithcredentials(username:string, password:string){
    await this.fillusername(username)
    await this.fillpassword(password)
    await this.clickOnLogin()
    
    }



    */
}

export class AppointmentPage{
    private readonly titleText: Locator
    private readonly facilities: Locator
    private readonly healthProgramMedicaid: Locator
    private readonly healthProgramMedicare: Locator
    private readonly healthProgramNone: Locator
    private readonly Tokyo: Locator
    private readonly HongKong: Locator
    private readonly Seoul: Locator
    private readonly date: Locator
    private readonly bookButton: Locator
    private readonly checkButton: Locator




    //aqui es pura localizacion
    constructor(page: Page){
        this.titleText = page.getByText('Facility')      
        this.facilities = page.locator('#combo_facility') 
        this.Tokyo = page.getByText('Tokyo CURA Healthcare Center')
        this.HongKong = page.getByText('HongKong CURA Healthcare Center')
        this.Seoul = page.getByText('Seoul CURA Healthcare Center')
        this.healthProgramMedicaid = page.locator('#radio_program_medicaid')
        this.healthProgramMedicare = page.locator('#radio_program_medicare')
        this.healthProgramNone = page.locator('#radio_program_none')
        //this.date = page.locator('#txt_visit_date')
        this.date = page.locator('input[id=\'txt_visit_date\']')
        this.bookButton = page.getByText('Book Appointment')   
        this.checkButton = page.locator('input[id=\'chk_hospotal_readmission\']')   



    }

    //para las interacciones
    //si se quiere no hardcodear un valor, se pasa un parametro para que sea personalizado
    //y ese parametro tambien pasa en el await

    async facilityCheck(){
        await this.facilities.click()
    }
    /*async selectFacility(facilityName: string) {
    await this.facilities.selectOption({
      label: facilityName
    })
    }*/

    async readmissionCheck(){
        await this.checkButton.click()
    }

    async verifyReadmissionIsChecked() {
  await expect(this.checkButton).toBeChecked();
}

   async selectHealthcareProgram(program: string) {
  switch (program) {
    case 'Medicaid':
      await this.healthProgramMedicaid.check();
      break;

    case 'Medicare':
      await this.healthProgramMedicare.check();
      break;

    case 'None':
      await this.healthProgramNone.check();
      break;

    default:
      throw new Error(`Programa no válido: ${program}`);
  }
}
    async selectMedicaidProgram(){
        await this.healthProgramMedicaid.click()
    }

    async selectNoneProgram(){
        await this.healthProgramNone.click()
    }




    async fillDate(){
        await this.date.click()
    }

    async fillDateData(date: string){
        await this.date.fill(date)
        
    }


    async clickBook(){

        await this.bookButton.click()

    }


    //se puede hacer todo el proceso de llenar los campos en uno solo
    /*
    async loginwithcredentials(username:string, password:string){
    await this.fillusername(username)
    await this.fillpassword(password)
    await this.clickOnLogin()
    
    }



    */
}