import { BottomNav } from "../components/bottom-nav.component";

class PlayerPage {
  bottomNav = new BottomNav();

  // Top nav tabs
  get profileTab() {
    return $("~PROFIL");
  }
  get mediaTab() {
    return $("~MEDIA");
  }
  get equipmentTab() {
    return $("~ECHIPAMENT");
  }
  get myTeamsTab() {
    return $("~ECHIPELE MELE");
  }
}

export default new PlayerPage();
