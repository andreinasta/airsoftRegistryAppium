class CommunityLocationsPage {
  get searchField() {
    return $("android.widget.EditText");
  }

  // Filter Chips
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

export default new CommunityLocationsPage();
