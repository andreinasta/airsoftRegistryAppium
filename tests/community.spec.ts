import homePage from "../pages/home/home.page";
import communityPage from "../pages/community/community.page";
import communityPlayers from "../pages/community/community-players.page";
import communityTeams from "../pages/community/community-teams.page";
import communityEvents from "../pages/community/community-events.page";
import communityLocations from "../pages/community/community-locations.page";
import communityMarket from "../pages/community/community-market.page";

describe("Community", () => {
  before(async () => {
    await homePage.bottomNav.community.click();
  });

  describe("Players Tab", () => {
    // TODO: add tests
  });

  describe("Teams Tab", () => {
    // TODO: add tests
  });

  describe("Events Tab", () => {
    // TODO: add tests
  });

  describe("Locations Tab", () => {
    // TODO: add tests
  });

  describe("Market Tab", () => {
    // TODO: add tests
  });
});
