# 📏 Height Converter (JavaScript OOP Demo)

This project demonstrates two different approaches to designing a simple **height conversion system** using **Object-Oriented Programming (OOP)** in JavaScript.

It converts values from **meters** into:
- Centimeters (cm)
- Inches (inch)

---

## 🚀 Features

- Convert meters → centimeters
- Convert meters → inches
- Two design approaches:
  - **Version 1:** Single class with multiple methods
  - **Version 2:** Strategy-based design (flexible & scalable)

---

## 🧠 Concepts Demonstrated

- Classes and Objects  
- Method design  
- Constructor usage  
- Dependency Injection  
- Strategy Pattern  
- Code modularity and scalability  

---

## 📂 Project Structure

index.html
└── Embedded JavaScript



---

## ⚙️ How It Works

### 🔹 Version 1 (Basic Approach)

- A single class (`HeightConverter`) handles all conversions.
- Methods:
  - `convertToCm()`
  - `convertToInch()`
- The `App` class directly uses this converter.

**Flow:**
App → HeightConverter → Conversion Methods


✔ Simple  
❌ Not scalable (adding new conversions requires modifying the same class)

---

### 🔹 Version 2 (Improved Design)

- Each conversion has its own class:
  - `MeterToCm`
  - `MeterToInch`
- A generic `App2` class accepts any converter.

**Flow:**
App2 → Injected Converter → convert()


✔ Flexible  
✔ Scalable  
✔ Follows Single Responsibility Principle  
✔ Easy to extend (just add a new converter class)

---

## 🖥️ Example Output

### Version 1
```
This is the version 1
Input meter: 2
CM: 200
Inch: 78.74
```


### Version 2

This is the version 2
Input meter: 20
Result: 2000

Input meter: 20
Result: 787.4


---

## 📚 Key Takeaways

| Feature            | Version 1   | Version 2   |
|--------------------|------------|------------|
| Design             | Monolithic | Modular    |
| Flexibility        | Low        | High       |
| Scalability        | Poor       | Excellent  |
| Maintainability    | Hard       | Easy       |

---

## 🔧 How to Run

1. Save the file as `index.html`
2. Open it in any browser
3. Open Developer Console (`F12`)
4. View the output logs

---

## 💡 Future Improvements

- Add UI input fields (instead of hardcoded values)
- Support more units (feet, yards, etc.)
- Convert in both directions (cm → meter, inch → meter)
- Add error handling and validation
- Convert into a reusable library/module

---

## 🏁 Summary

This project shows how code design evolves:

- Start simple (Version 1)
- Improve flexibility using better architecture (Version 2)

It highlights the importance of **modular design and scalability** in real-world applications.