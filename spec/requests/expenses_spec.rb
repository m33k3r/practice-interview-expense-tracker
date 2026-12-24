require_relative "../rails_helper"

RSpec.describe "Travel expenses", type: :request do
  let!(:record) { Expense.create!(merchant: "North Rail", category: "Transit", cents: 2840, claimed: false) }


  it "lists the saved expense" do
    get "/api/expenses"
    expect(response).to have_http_status(:ok)
    expect(response.parsed_body.first.fetch("id")).to eq(record.id)
  end

  it "marks an expense as claimed" do
    patch "/api/expenses/#{record.id}/claim"
    expect(record.reload.claimed).to be(true)
  end
end
