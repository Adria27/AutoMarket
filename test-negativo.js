const { Builder, By } = require('selenium-webdriver');
require('chromedriver');

(async function () {

    let driver = await new Builder().forBrowser('chrome').build();

    await driver.get('file://' + __dirname + '/index.html');

    await driver.findElement(By.id('usuario')).sendKeys('admin');
    await driver.findElement(By.id('password')).sendKeys('wrong');
    await driver.findElement(By.tagName('button')).click();

    console.log(" Prueba negativa lista");

})();