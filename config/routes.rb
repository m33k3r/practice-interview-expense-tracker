Rails.application.routes.draw do
  scope :api do
    resources :expenses, only: [:index] do
      patch :claim, on: :member
    end

  end
end
