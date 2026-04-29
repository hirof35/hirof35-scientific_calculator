# app/models/user.rb
class User < ApplicationRecord
  # Deviseの設定（すでにあるはずです）
  devise :database_authenticatable, :registerable,
         :recoverable, :rememberable, :validatable

  # この一行を追加！
  has_many :calculations, dependent: :destroy
end
