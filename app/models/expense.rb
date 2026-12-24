class Expense < ApplicationRecord
  validates :cents, numericality: { only_integer: true, greater_than: 0 }
  validates :merchant, :category, presence: true
end
