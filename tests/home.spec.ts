import homePage from "../pages/home/home.page";
import homeSettings from "../pages/home/home-settings.page";
import homeRules from "../pages/home/home-rules.page";

describe("Home Page", () => {
  it("should display all top nav tabs", async () => {
    await expect(homePage.homeTab).toBeDisplayed();
    await expect(homePage.settingsTab).toBeDisplayed();
    await expect(homePage.rulesTab).toBeDisplayed();
    await expect(homePage.disconnectTab).toBeDisplayed();
  });

  it("should display bottom nav icons", async () => {
    await expect(homePage.bottomNav.home).toBeDisplayed();
    await expect(homePage.bottomNav.community).toBeDisplayed();
    await expect(homePage.bottomNav.player).toBeDisplayed();
    await expect(homePage.bottomNav.liveAction).toBeDisplayed();
    await expect(homePage.bottomNav.chat).toBeDisplayed();
  });

  it("should navigate to Settings tab and show options", async () => {
    await homePage.settingsTab.click();
    await homeSettings.notificationsBtn.waitForDisplayed();
    await expect(homeSettings.notificationsBtn).toBeDisplayed();
    await expect(homeSettings.englishLangBtn).toBeDisplayed();
    await expect(homeSettings.romanianLangBtn).toBeDisplayed();
  });

  it("should navigate to Rules tab and show rule links", async () => {
    await homePage.rulesTab.click();
    await expect(homeRules.rulesHeader).toBeDisplayed();
    await expect(homeRules.communityGuidelinesBtn).toBeDisplayed();
    await expect(homeRules.chronoValuesBtn).toBeDisplayed();
    await expect(homeRules.radioFreqBtn).toBeDisplayed();
  });

  it("should open Community Guidelines and navigate back", async () => {
    await homePage.rulesTab.click();
    await homeRules.communityGuidelinesBtn.click();
    await expect($("~COMMUNITY GUIDELINES")).toBeDisplayed();
    await driver.back();
    await expect(homeRules.communityGuidelinesBtn).toBeDisplayed();
  });
});
