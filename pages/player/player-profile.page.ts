class PlayerProfilePage {
  // Profile view
  get usernameHeader() {
    return $("~artylenius");
  }

  get blockedUsersBtn() {
    return $("~Utilizatori blocati");
  }

  // Edit profile trigger
  get editProfileBtn() {
    return $(
      '//android.view.View[@content-desc="artylenius"]/preceding-sibling::android.view.View',
    );
  }

  // Edit profile form
  get editProfileHeader() {
    return $('//android.view.View[contains(@content-desc, "EDITEAZA PROFIL")]');
  }

  get saveBtn() {
    return $("~SAVE");
  }

  get callsignField() {
    return $(
      '//android.view.View[@content-desc="INDICATIV"]/following-sibling::android.widget.EditText',
    );
  }

  get fullNameField() {
    return $(
      '//android.view.View[@content-desc="NUME COMPLET"]/following-sibling::android.widget.EditText',
    );
  }

  get birthDateField() {
    return $(
      '//android.view.View[@content-desc="DATA NASTERII"]/following-sibling::android.widget.EditText',
    );
  }

  get biographyField() {
    return $(
      '//android.view.View[@content-desc="PREVIEW"]/following-sibling::android.widget.EditText',
    );
  }

  get searchCityBtn() {
    return $("~Cauta un oras...");
  }

  get profileVisibilityToggle() {
    return $('//android.view.View[contains(@content-desc, "PROFIL PUBLIC")]');
  }

  get receiveDirectMessagesToggle() {
    return $('//android.view.View[contains(@content-desc, "MESAJE DIRECTE")]');
  }

  get userVerifiedBadge() {
    return $("~VERIFICAT");
  }
}

export default new PlayerProfilePage();
