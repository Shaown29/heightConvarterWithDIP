// Small separate converters (ISP)
class MeterToCm {
    convert(value) {
        return value * 100;
    }
}

class MeterToInch {
    convert(value) {
        return value * 39.37;
    }
}

// High-level depends on abstraction (DIP)
class App {
    constructor(converter) {
        this.converter = converter; // ✅ flexible
    }

    run() {
        let meter = 2;
        console.log("Result:", this.converter.convert(meter));
    }
}

// Use different converters easily
const cmApp = new App(new MeterToCm());
cmApp.run();   // 200

const inchApp = new App(new MeterToInch());
inchApp.run(); // 78.74