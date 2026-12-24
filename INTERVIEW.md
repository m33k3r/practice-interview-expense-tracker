# Add an expense

Travelers can claim seeded expenses but cannot enter new receipts.

- Add a form for merchant, category (Transit, Meals or Lodging) and USD amount.
- POST /api/expenses creates an unclaimed expense and returns 201. Persist integer cents. Reject blank merchants, unknown categories, nonpositive values and fractional cents with 422.
- On success clear the form and update the list and total. On failure show a useful message and preserve input.
- Demonstrate $0.10, $12.34 and an invalid amount. Editing and deleting receipts are out of scope.

## Timebox

Allow 60 minutes after setup. Spend about 10 minutes exploring, 35 implementing,
10 testing and 5 walking through your changes. Add focused automated coverage,
demonstrate the user flow and explain one tradeoff or remaining risk.
Keep unrelated functionality intact. No deployment or authentication work is needed.
