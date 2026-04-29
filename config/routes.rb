Rails.application.routes.draw do
  # Deviseのルートを先に書く
  devise_for :users

  # ログイン後のリダイレクト先やトップページを定義
  root "calculations#index"

  # 計算機能のルート（CSV出力のためにindexも必要）
  resources :calculations, only: [:index, :create]
end