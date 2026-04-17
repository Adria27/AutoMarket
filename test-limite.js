const { Builder, By } = require('selenium-webdriver');
require('chromedriver');

(async function () {

    let driver = await new Builder().forBrowser('chrome').build();

    await driver.get('file://' + __dirname + '/index.html');

    await driver.findElement(By.id('usuario')).sendKeys('admin');
    await driver.findElement(By.id('password')).sendKeys('1234');
    await driver.findElement(By.tagName('button')).click();

    await driver.sleep(1000);

    await driver.findElement(By.id('marca')).sendKeys('Bugatti');
    await driver.findElement(By.id('modelo')).sendKeys('Chiron');
    await driver.findElement(By.id('precio')).sendKeys('999999999');

    console.log(" Prueba límite lista");

})();