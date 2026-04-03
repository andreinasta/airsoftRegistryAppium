import homePage from "../pages/home/home.page";
import playerPage from "../pages/player/player.page";
import playerProfile from "../pages/player/player-profile.page";
import playerMedia from "../pages/player/player-media.page";
import playerEquipment from "../pages/player/player-equipment.page";
import playerTeams from "../pages/player/player-teams.page";

describe("Player", () => {
  before(async () => {
    await homePage.bottomNav.player.click();
  });

  describe("Profile Tab", () => {
    // TODO: add tests
  });

  describe("Media Tab", () => {
    // TODO: add tests
  });

  describe("Equipment Tab", () => {
    // TODO: add tests
  });

  describe("My Teams Tab", () => {
    // TODO: add tests
  });
});
