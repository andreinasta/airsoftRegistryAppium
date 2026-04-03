import homePage from "../pages/home/home.page";
import liveActionPage from "../pages/live-action/live-action.page";
import liveActionMap from "../pages/live-action/live-action-map";
import liveActionCapture from "../pages/live-action/live-action-capture";

describe("Live Action", () => {
  before(async () => {
    await homePage.bottomNav.liveAction.click();
  });

  describe("Map Tab", () => {
    // TODO: add tests
  });

  describe("Capture Tab", () => {
    // TODO: add tests
  });
});
