const { Builder, By } = require('selenium-webdriver');
require('chromedriver');
const fs = require('fs');

//  Escritura humana
async function escribirLento(elemento, texto, driver) {
    for (let letra of texto) {
        await elemento.sendKeys(letra);
        await driver.sleep(120);
    }
}

//  Función para agregar vehículo
async function agregarVehiculo(driver, marcaTxt, modeloTxt, precioTxt, index) {

    let marca = await driver.findElement(By.id('marca'));
    await marca.clear();
    await escribirLento(marca, marcaTxt, driver);

    await driver.sleep(400);

    let modelo = await driver.findElement(By.id('modelo'));
    await modelo.clear();
    await escribirLento(modelo, modeloTxt, driver);

    await driver.sleep(400);

    let precio = await driver.findElement(By.id('precio'));
    await precio.clear();
    await escribirLento(precio, precioTxt, driver);

    await driver.sleep(600);

    await driver.findElement(By.xpath("//button[contains(text(),'Agregar')]")).click();

    await driver.sleep(1500);

    //  Screenshot por cada carro
    let img = await driver.takeScreenshot();
    fs.writeFileSync(`Screenshots/vehiculo_${index}.png`, img, 'base64');
}

(async function () {

    let driver = await new Builder().forBrowser('chrome').build();

    if (!fs.existsSync('Screenshots')) {
        fs.mkdirSync('Screenshots');
    }

    await driver.get('file://' + __dirname + '/index.html');

    await driver.sleep(1500);

    //  LOGIN
    await escribirLento(await driver.findElement(By.id('usuario')), "admin", driver);
    await driver.sleep(500);

    await escribirLento(await driver.findElement(By.id('password')), "1234", driver);
    await driver.sleep(800);

    await driver.findElement(By.tagName('button')).click();
    await driver.sleep(2000);

    //  login
    let loginShot = await driver.takeScreenshot();
    fs.writeFileSync('Screenshots/0_login.png', loginShot, 'base64');

    // 🚗 LISTA DE VEHÍCULOS
    let vehiculos = [
        { marca: "Toyota", modelo: "Corolla", precio: "200000" },
        { marca: "Honda", modelo: "Civic", precio: "350000" },
        { marca: "Ford", modelo: "Focus", precio: "180000" },
        { marca: "BMW", modelo: "X5", precio: "900000" }
    ];

    //  AGREGAR TODOS
    for (let i = 0; i < vehiculos.length; i++) {
        let v = vehiculos[i];

        await agregarVehiculo(driver, v.marca, v.modelo, v.precio, i + 1);
    }

    console.log(" Se agregaron múltiples vehículos automáticamente");

})();