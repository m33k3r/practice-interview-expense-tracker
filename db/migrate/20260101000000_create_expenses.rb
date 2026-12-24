class CreateExpenses < ActiveRecord::Migration[8.1]
  def change
    create_table :expenses do |t|
      t.string :merchant, null: false
      t.string :category, null: false
      t.integer :cents, null: false
      t.boolean :claimed, null: false
      t.timestamps
    end

  end
end
