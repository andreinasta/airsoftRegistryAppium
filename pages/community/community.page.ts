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
}

export default new CommunityPage();
