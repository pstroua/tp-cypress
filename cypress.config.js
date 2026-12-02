const { defineConfig } = require("cypress");
const { allureCypress } = require("allure-cypress/reporter")

module.exports = defineConfig({
  //module  didié pour la partie mochkawsome (rapport)
  reporter: "mochawesome",
  reporterOptions: {
    reportDir: "cypress/reports/mochawesome",
    overwrite: false,
    html: false,
    json: true,
  },
  e2e: {

    /*video: true,
    screenshotsFolder: "cypress/screenshots",
    videosFolder: "cypress/videos",*/

    setupNodeEvents(on, config) {
      const envName = config.env.configFile || "recette" //récuperer le nom de fichier de configuration à utiliser
      const envConfig = require(`./cypress/config/${envName}.json`) // récuperer le path de fichier
      config  = {...config,...envConfig} //Fusionnement de deux objets

      //Pour tags 
      const { plugin: cypressGrepPlugin } = require("@cypress/grep/plugin")
      cypressGrepPlugin(config)

      //allure report
      allureCypress(on, config, {resultsDir: "./allure-results",})

      
      return config 
    },
  },
});
