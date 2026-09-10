export const accounts = [
  {
    id: "checking",
    name: "Everyday Checking",
    type: "Checking",
    number: "•••• 4821",
    balance: 8420.35,
    available: 8420.35,
  },
  {
    id: "savings",
    name: "Primary Savings",
    type: "Savings",
    number: "•••• 1094",
    balance: 24850.0,
    available: 24850.0,
  },
  {
    id: "credit",
    name: "Visa Credit Card",
    type: "Credit",
    number: "•••• 7732",
    balance: -1264.2,
    available: 8735.8,
    limit: 10000,
  },
];

export const formatMoney = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(Math.abs(value));