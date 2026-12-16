// The decision tree from section 10 of the final report, copied from its printed rules.
// Each step asks one question. Go to "low" if the answer is at or under
// the limit, and to "high" if it is over. A plain number is the prediction.
const tree = {
  ask: "isSmoker", limit: 0.50,
  low: {
    ask: "age", limit: 46.50,
    low: {
      ask: "age", limit: 26.50,
      low: {
        ask: "children", limit: 1.50,
        low: {
          ask: "age", limit: 22.50,
          low: 2707.12,
          high: 4155.07
        },
        high: {
          ask: "isNorthwest", limit: 0.50,
          low: 4814.92,
          high: 10273.13
        }
      },
      high: {
        ask: "age", limit: 36.50,
        low: {
          ask: "children", limit: 0.50,
          low: 4547.89,
          high: 6814.71
        },
        high: {
          ask: "age", limit: 44.50,
          low: 7715.36,
          high: 9259.97
        }
      }
    },
    high: {
      ask: "age", limit: 51.50,
      low: {
        ask: "children", limit: 1.50,
        low: {
          ask: "age", limit: 48.50,
          low: 11045.09,
          high: 9249.76
        },
        high: 12539.64
      },
      high: {
        ask: "children", limit: 1.50,
        low: {
          ask: "age", limit: 58.50,
          low: 12504.06,
          high: 14076.59
        },
        high: {
          ask: "age", limit: 58.00,
          low: 14845.18,
          high: 18609.41
        }
      }
    }
  },
  high: {
    ask: "bmi", limit: 30.18,
    low: {
      ask: "age", limit: 41.00,
      low: {
        ask: "age", limit: 22.50,
        low: 16334.54,
        high: {
          ask: "bmi", limit: 24.82,
          low: 18304.35,
          high: 20985.38
        }
      },
      high: {
        ask: "age", limit: 56.50,
        low: {
          ask: "isMale", limit: 0.50,
          low: 22198.69,
          high: 25119.77
        },
        high: 28605.71
      }
    },
    high: {
      ask: "age", limit: 42.00,
      low: {
        ask: "age", limit: 28.00,
        low: {
          ask: "bmi", limit: 35.84,
          low: 34845.51,
          high: 37753.93
        },
        high: {
          ask: "bmi", limit: 34.60,
          low: 38600.64,
          high: 40509.23
        }
      },
      high: {
        ask: "age", limit: 52.00,
        low: {
          ask: "age", limit: 46.50,
          low: 44912.49,
          high: 43054.35
        },
        high: {
          ask: "bmi", limit: 35.53,
          low: 45783.49,
          high: 49497.32
        }
      }
    }
  }
};
