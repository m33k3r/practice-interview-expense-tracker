class ExpensesController < ApplicationController
  def index
    render json: Expense.order(:id)
  end

  def claim
    expense = Expense.find(params[:id])
    expense.update!(claimed: true)
    render json: expense
  end

end
