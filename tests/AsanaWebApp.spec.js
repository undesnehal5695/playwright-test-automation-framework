const { test } = require("@playwright/test");
const { LoginPage } = require("../pageobjects/LoginPage");
const { DashboardPage } = require("../pageobjects/DashboardPage");
const { WebApplicationPage } = require("../pageobjects/WebApplicationPage");
const { MobileApplicationPage } = require("../pageobjects/MobileApplicationPage");
const dataset=JSON.parse(JSON.stringify(require("../Utils/TestData.json")));

test.beforeEach(async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.navigateToLoginPage();
  await loginPage.validLogin(dataset.username, dataset.password);
});

test.only('Test Case 1 - Verify "Implement user authentication" in To Do coulmn', async ({ page }) => {
  const dashboardPage = new DashboardPage(page);
  const webApplicationPage = new WebApplicationPage(page);

  await dashboardPage.openWebApplication();
  await webApplicationPage.verifyPageLoaded();
  await webApplicationPage.verifyImplementUserAuthenticationInToDo();
});

test('Test Case 2 - Verify "Fix navigation bug" in To Do column', async ({ page }) => {
  const dashboardPage = new DashboardPage(page);
  const webApplicationPage = new WebApplicationPage(page);

  await dashboardPage.openWebApplication();
  await webApplicationPage.verifyPageLoaded();
  await webApplicationPage.verifyFixNavigationBugInToDo();
});

test('Test Case 3 - Verify "Design system updates" in In Progress column', async ({ page }) => {
  const dashboardPage = new DashboardPage(page);
  const webApplicationPage = new WebApplicationPage(page);

  await dashboardPage.openWebApplication();
  await webApplicationPage.verifyPageLoaded();
  await webApplicationPage.verifyDesignSystemUpdatesInProgress();
});

test('Test Case 4 - Verify "Push notification system" in To Do column', async ({ page }) => {
  const dashboardPage = new DashboardPage(page);
  const mobileApplicationPage = new MobileApplicationPage(page);

  await dashboardPage.openMobileApplication();
  await mobileApplicationPage.verifyPageLoaded();
  await mobileApplicationPage.verifyPushNotificationSystemInToDo();
});

test('Test Case 5 - Verify "Offline mode" in In Progress column', async ({ page }) => {
  const dashboardPage = new DashboardPage(page);
  const mobileApplicationPage = new MobileApplicationPage(page);

  await dashboardPage.openMobileApplication();
  await mobileApplicationPage.verifyPageLoaded();
  await mobileApplicationPage.verifyOfflineModeInProgress();
});

test('Test Case 6 - Verify "App icon design" in Done column', async ({ page }) => {
  const dashboardPage = new DashboardPage(page);
  const mobileApplicationPage = new MobileApplicationPage(page);

  await dashboardPage.openMobileApplication();
  await mobileApplicationPage.verifyPageLoaded();
  await mobileApplicationPage.verifyAppIconDesignInDone();
});