// Ensure ANDROID_HOME is set for Appium
process.env.ANDROID_HOME = process.env.ANDROID_HOME || "C:\\Users\\Arty\\AppData\\Local\\Android\\Sdk";
process.env.JAVA_HOME = process.env.JAVA_HOME || "C:\\PROGRA~1\\ECLIPS~1\\JDK-25~1.10-";

export const config: WebdriverIO.Config = {
  runner: "local",
  specs: ["./tests/**/*.spec.ts"],
  maxInstances: 1,
  capabilities: [
    {
      platformName: "Android",
      "appium:deviceName": "emulator-5554",
      "appium:automationName": "UiAutomator2",
      // We'll use the built-in Android settings app for learning — no APK needed
      "appium:appPackage": "com.android.settings",
      "appium:appActivity": "com.android.settings.Settings",
      "appium:noReset": true,
      "appium:forceAppLaunch": true,
    },
  ],
  logLevel: "warn",
  waitforTimeout: 10000,
  connectionRetryTimeout: 120000,
  connectionRetryCount: 3,
  services: ["appium"],
  port: 4723,
  framework: "mocha",
  mochaOpts: {
    ui: "bdd",
    timeout: 60000,
  },
  reporters: ["spec"],

  autoCompileOpts: {
    tsNodeOpts: {
      project: "./tsconfig.json",
    },
  },
};
