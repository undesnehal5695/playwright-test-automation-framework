const { expect } = require("@playwright/test");

class WebApplicationPage {
  constructor(page) {
    this.page = page;
    this.header = page.locator('h1:has-text("Web Application")');
    this.toDoColumn = page.locator(".bg-gray-50").nth(0);
    this.inProgressColumn = page.locator(".bg-gray-50").nth(1);
  }

  async verifyPageLoaded() {
    await expect(this.header).toBeVisible();
  }

  async verifyImplementUserAuthenticationInToDo() {
    await expect(this.toDoColumn).toContainText("Implement user authentication");
    await expect(this.toDoColumn).toContainText("Feature");
    await expect(this.toDoColumn).toContainText("High Priority");
  }

  async verifyFixNavigationBugInToDo() {
    await expect(this.toDoColumn).toContainText("Fix navigation bug");
    await expect(this.toDoColumn).toContainText("Bug");
  }

  async verifyDesignSystemUpdatesInProgress() {
    await expect(this.inProgressColumn).toContainText("Design system updates");
    await expect(this.inProgressColumn).toContainText("Design");
  }
}

module.exports = { WebApplicationPage };