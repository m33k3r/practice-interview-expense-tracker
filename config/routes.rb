Rails.application.routes.draw do
  scope :api do
    resources :expenses, only: :index
  end
end
