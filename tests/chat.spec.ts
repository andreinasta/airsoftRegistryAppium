import homePage from "../pages/home/home.page";
import chatPage from "../pages/chat/chat.page";

describe("Chat", () => {
  before(async () => {
    await homePage.bottomNav.chat.click();
  });

  describe("Global Groups", () => {
    // TODO: add tests
  });

  describe("Personal Groups", () => {
    // TODO: add tests
  });
});
