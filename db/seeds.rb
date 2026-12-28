if Rails.env.development? && Expense.none?
  Expense.create!(merchant: "North Rail", category: "Transit", cents: 2840, claimed: false)
  Expense.create!(merchant: "Elm Inn", category: "Lodging", cents: 14800, claimed: true)
  Expense.create!(merchant: "Taco Club", category: "Meals", cents: 1595, claimed: false)
  Expense.create!(merchant: "Airport Express", category: "Transit", cents: 850, claimed: true)
end
