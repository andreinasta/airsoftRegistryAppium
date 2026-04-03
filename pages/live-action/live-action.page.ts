import { BottomNav } from "../components/bottom-nav.component";

class LiveActionPage {
  bottomNav = new BottomNav();

  // Top nav tabs
  get mapTab() {
    return $("~HARTA");
  }
  get captureTab() {
    return $("~CAPTURA");
  }
}

export default new LiveActionPage();
