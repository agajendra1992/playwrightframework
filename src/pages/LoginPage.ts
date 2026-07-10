import { Page } from "@playwright/test";
import HomePage from "./HomePage";
export default class LoginPage {
    private readonly usernameInputLabel: string = "Email";
    private readonly continueButtonText: string = "Continue";
    private readonly passwordInputXpath: string = "//input[@name='password']";
    private readonly loginButtonText: string = "Log In";

    constructor(private page: Page) {}

    async navigateToLoginPage() {
        await this.page.goto('/');
    }

    async fillUsername(username: string) {
        await this.page.getByLabel(this.usernameInputLabel).fill(username); 
    }

    async clickContinueButton() {
        await this.page.getByRole('button', { name: this.continueButtonText }).click();
    }

    async fillPassword(password: string) {
        await this.page.locator(`xpath=${this.passwordInputXpath}`).fill(password);
    }

    async clickLoginButton() {
        await this.page.getByRole('button', { name: this.loginButtonText }).click();
    }

    async login(username: string, password: string) {
        await this.fillUsername(username);
        await this.clickContinueButton();
        await this.fillPassword(password);
        await this.clickLoginButton();
        return new HomePage(this.page);
    }
}