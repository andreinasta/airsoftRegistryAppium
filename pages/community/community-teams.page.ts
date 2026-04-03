class CommunityTeamsPage {
  get searchField() {
    return $("android.widget.EditText");
  }

  get teamCards() {
    return $$(
      "//android.widget.ScrollView//android.widget.ImageView[@content-desc]",
    );
  }
}

export default new CommunityTeamsPage();
