class CommunityMarketPage {
  get searchField() {
    return $("android.widget.EditText");
  }

  get allListingsChip() {
    return $("~TOATE");
  }

  get myListingsChip() {
    return $("~ALE MELE");
  }

  get noListingsMsg() {
    return $("~NICIUN ANUNT GASIT");
  }

  get addListingBtn() {
    return $("~Anunt Nou");
  }
}

export default new CommunityMarketPage();
