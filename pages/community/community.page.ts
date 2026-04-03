import { BottomNav } from "../components/bottom-nav.component";

class CommunityPage {
  bottomNav = new BottomNav();

  // Top nav tabs
  get playersTab() {
    return $("~JUCATORI");
  }
  get teamsTab() {
    return $("~ECHIPE");
  }
  get eventsTab() {
    return $("~EVENIMENTE");
  }
  get locationsTab() {
    return $("~TERENURI");
  }
  get marketTab() {
    return $("~MARKET");
  }

  // Shared across tabs
  get searchField() {
    return $("android.widget.EditText");
  }

  // Players Tab
  get playerCards() {
    return $$("//android.widget.ScrollView//android.view.View[@content-desc]");
  }

  // Teams Tab
  get teamCards() {
    return $$(
      "//android.widget.ScrollView//android.widget.ImageView[@content-desc]",
    );
  }

  // Events Tab
  get eventCards() {
    return $$("//android.widget.ScrollView//android.view.View[@content-desc]");
  }

  // Locations Tab - Filter Chips
  get allChip() {
    return $("~TOATE");
  }
  get exteriorChip() {
    return $("~EXTERIOR");
  }
  get interiorChip() {
    return $("~INTERIOR");
  }
  get mixtChip() {
    return $("~MIXT");
  }

  get locationCards() {
    return $$("//android.widget.ScrollView//android.view.View[@content-desc]");
  }
}

export default new CommunityPage();
