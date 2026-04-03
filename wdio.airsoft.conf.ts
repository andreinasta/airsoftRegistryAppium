import { config as baseConfig } from "./wdio.conf";

export const config: WebdriverIO.Config = {
  ...baseConfig,
  specs: ["./tests/**/*.spec.ts"],
  capabilities: [
    {
      platformName: "Android",
      "appium:deviceName": "emulator-5554",
      "appium:automationName": "UiAutomator2",
      "appium:appPackage": "ro.arialsoft.airsoft_registry",
      "appium:appActivity": "ro.arialsoft.airsoft_registry.MainActivity",
      "appium:noReset": true,
    },
  ],
};
