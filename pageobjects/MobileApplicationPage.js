const { expect } = require("@playwright/test");

class MobileApplicationPage {
  constructor(page) {
    this.page = page;
    this.header = page.locator('h1:has-text("Mobile Application")');
    this.toDoColumn = page.locator(".bg-gray-50").nth(0);
    this.inProgressColumn = page.locator(".bg-gray-50").nth(1);
    this.doneColumn = page.locator(".bg-gray-50").nth(3);
  }

  async verifyPageLoaded() {
    await expect(this.header).toBeVisible();
  }

  async verifyPushNotificationSystemInToDo() {
    await expect(this.toDoColumn).toContainText("Push notification system");
    await expect(this.toDoColumn).toContainText("Feature");
  }

  async verifyOfflineModeInProgress() {
    await expect(this.inProgressColumn).toContainText("Offline mode");
    await expect(this.inProgressColumn).toContainText("Feature");
    await expect(this.inProgressColumn).toContainText("High Priority");
  }

  async verifyAppIconDesignInDone() {
    await expect(this.doneColumn).toContainText("App icon design");
    await expect(this.doneColumn).toContainText("Design");
  }
}

module.exports = { MobileApplicationPage };