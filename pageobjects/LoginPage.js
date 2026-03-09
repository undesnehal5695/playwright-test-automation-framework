class LoginPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator("#username");
    this.passwordInput = page.locator("#password");
    this.signInButton = page.getByText("Sign In");
    //this.loginHeader = page.getByText("Project Board Login");
  }

  async navigateToLoginPage() {
    await this.page.goto("https://animated-gingersnap-8cf7f2.netlify.app/");
  }

  // async verifyLoginPageVisible() {
  //   await expect(this.loginHeader).toBeVisible();
  // }

  async validLogin(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
  }
}

module.exports = { LoginPage };