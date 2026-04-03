import { BottomNav } from "../components/bottom-nav.component";

class HomePage {
  bottomNav = new BottomNav();

  // Top nav tabs
  get homeTab() {
    return $("~ACASA");
  }
  get settingsTab() {
    return $("~SETARI");
  }
  get rulesTab() {
    return $("~REGULI");
  }
  get disconnectTab() {
    return $("~DECONECTARE");
  }
}

export default new HomePage();
