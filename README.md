# EMI Calculator

A simple and elegant loan EMI (Equated Monthly Installment) calculator built with React and Vite.

![image alt](https://github.com/amarkharate2/emi-calculator/blob/ac6d9eff73192268331a4548367cba1403a36290/Emi%20Pic1.png)

![image alt](https://github.com/amarkharate2/emi-calculator/blob/ac6d9eff73192268331a4548367cba1403a36290/Emi%20Pic2.png)

## Features

- **Loan Amount Input**: Enter the principal amount you want to borrow
- **Interest Rate Input**: Specify the annual interest rate
- **Tenure Input**: Set the loan duration in years
- **Input Validation**: Real-time validation for all inputs with error messages
- **EMI Calculation**: Calculates monthly EMI using the standard formula
- **Total Interest Display**: Shows the total interest you'll pay over the loan tenure
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Modern UI**: Clean, professional interface with gradient background

## EMI Formula

The calculator uses the standard EMI formula:

```
Monthly EMI = P × R × (1 + R)^N / ((1 + R)^N - 1)
```

Where:
- **P** = Principal (Loan Amount)
- **R** = Monthly Interest Rate (Annual Rate / 12 / 100)
- **N** = Number of Months (Tenure in Years × 12)

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/emi-calculator.git
cd emi-calculator
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

## How to Use

1. **Enter Loan Amount**: Type the principal amount you want to borrow
2. **Enter Interest Rate**: Specify the annual interest rate (in percentage)
3. **Enter Tenure**: Set the loan duration in years
4. **Click Calculate**: Press the "Calculate EMI" button
5. **View Results**: See your monthly EMI and total interest payable

You can reset the form at any time using the "Reset" button.

## Build for Production

To create a production build:

```bash
npm run build
```

The optimized files will be in the `dist/` directory.

## Tech Stack

- **React** - UI library
- **Vite** - Build tool and dev server
- **CSS3** - Styling with gradients and animations

## Project Structure

```
emi-calculator/
├── src/
│   ├── App.jsx          # Main calculator component
│   ├── App.css          # Component styles
│   ├── index.css        # Global styles
│   ├── main.jsx         # React entry point
│   └── ...
├── public/              # Static assets
├── package.json         # Dependencies and scripts
├── vite.config.js       # Vite configuration
└── README.md            # This file
```

## Validation

The calculator validates:
- Loan amount must be greater than 0
- Interest rate must be 0 or greater
- Tenure must be greater than 0

All fields are required for calculation.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for educational purposes.

## Author

Built as a frontend task demonstration.

---

**Note**: This calculator is for educational purposes. Always consult with a financial advisor for actual loan calculations.
