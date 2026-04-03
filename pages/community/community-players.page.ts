class CommunityPlayersPage {
  get searchField() {
    return $("android.widget.EditText");
  }

  get playerCards() {
    return $$("//android.widget.ScrollView//android.view.View[@content-desc]");
  }
}

export default new CommunityPlayersPage();
