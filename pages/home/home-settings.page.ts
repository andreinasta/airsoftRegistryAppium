class HomeSettingsPage {
  // App Settings
  get notificationsBtn() {
    return $("~Notificari");
  }

  get englishLangBtn() {
    return $("~EN");
  }

  get romanianLangBtn() {
    return $("~RO");
  }

  // Application Info
  get versionBtn() {
    return $('//android.view.View[contains(@content-desc, "Versiune")]');
  }

  // Legal
  get termsAndConditionsBtn() {
    return $("~Termeni si Conditii");
  }

  get privacyPolicyBtn() {
    return $("~Politica de Confidentialitate");
  }

  // Account Actions
  get disconnectAccountBtn() {
    return $('(//android.view.View[@content-desc="DECONECTARE"])[2]');
  }

  get exportAccountBtn() {
    return $('//android.view.View[contains(@content-desc, "SOLICITĂ EXPORT")]');
  }

  get deleteAccountBtn() {
    return $('//android.view.View[contains(@content-desc, "ȘTERGE CONTUL")]');
  }
}

export default new HomeSettingsPage();
