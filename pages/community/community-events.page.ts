class CommunityEventsPage {
  get searchField() {
    return $("android.widget.EditText");
  }

  get eventCards() {
    return $$("//android.widget.ScrollView//android.view.View[@content-desc]");
  }
}

export default new CommunityEventsPage();
