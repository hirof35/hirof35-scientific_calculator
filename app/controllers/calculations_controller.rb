require 'csv'

class CalculationsController < ApplicationController
  before_action :authenticate_user!

  def index
    @calculations = current_user.calculations.order(created_at: :desc).limit(20)
    
    respond_to do |format|
      format.html
      format.csv { send_data generate_csv(@calculations), filename: "calc-history-#{Date.today}.csv" }
    end
  end

  def create
    @calculation = current_user.calculations.build(calculation_params)
    if @calculation.save
      # Turbo Frame用に最新履歴を再取得
      @calculations = current_user.calculations.order(created_at: :desc).limit(20)
      render :index
    else
      head :unprocessable_entity
    end
  end

  private

  def calculation_params
    params.require(:calculation).permit(:expression, :result)
  end

  def generate_csv(calculations)
    CSV.generate(headers: true) do |csv|
      csv << ["日時", "式", "結果"]
      calculations.each { |c| csv << [c.created_at, c.expression, c.result] }
    end
  end
end