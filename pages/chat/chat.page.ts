import { BottomNav } from "../components/bottom-nav.component";

class ChatPage {
  bottomNav = new BottomNav();

  // Top bar
  get chatHeader() {
    return $("~CHAT");
  }
  get onlineCountHeader() {
    return $('//android.view.View[contains(@content-desc, "ONLINE")]');
  }

  // Global Groups
  get globalCategory() {
    return $("~GLOBAL");
  }

  get announcementsGroup() {
    return $("~Announcements");
  }

  get publicGroup() {
    return $('//android.view.View[contains(@content-desc, "Public")]');
  }

  get nightGamesGroup() {
    return $("~Night Games");
  }

  get supportGroup() {
    return $("~Suport Aplicație");
  }

  // Personal Groups
  get groupsCategory() {
    return $("~GRUPURI");
  }

  get addGroupButton() {
    return $('//android.view.View[@content-desc="GRUPURI"]/android.view.View');
  }
}

export default new ChatPage();
