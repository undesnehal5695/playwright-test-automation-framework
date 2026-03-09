class DashboardPage {
  constructor(page) {
    this.page = page;
    this.webApplicationCard = page.locator(".w-full").filter({ hasText: "Web Application" });
    this.mobileApplicationCard = page.locator(".w-full").filter({ hasText: "Mobile Application" });
  }

  async openWebApplication() {
    await this.webApplicationCard.click();
  }

  async openMobileApplication() {
    await this.mobileApplicationCard.click();
  }
}

module.exports = { DashboardPage };