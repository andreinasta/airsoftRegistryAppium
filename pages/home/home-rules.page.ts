class HomeRulesPage {
  get rulesHeader() {
    return $("~GENERAL");
  }

  get communityGuidelinesBtn() {
    return $("~Community Guidelines");
  }

  get chronoValuesBtn() {
    return $("~Airsoft Chronograph Values");
  }

  get radioFreqBtn() {
    return $("~Radio frequency");
  }
}

export default new HomeRulesPage();
