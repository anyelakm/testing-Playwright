import { Locator, Page } from "@playwright/test"

//crear una clase
export class LoginPage{
    private readonly usernameTextBox: Locator
    private readonly passwordText: Locator
    private readonly loginButton: Locator

    //aqui es pura localizacion
    constructor(page: Page){
        this.usernameTextBox = page.getByRole('textbox', {name: 'Username'})
        this.passwordText = page.getByRole('textbox', {name: 'Password'})
        this.loginButton = page.getByRole('button', {name: 'Login'})

    }

    //para las interacciones
    //si se quiere no hardcodear un valor, se pasa un parametro para que sea personalizado
    //y ese parametro tambien pasa en el await
    async fillUsername(username: string){
        await this.usernameTextBox.fill(username)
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