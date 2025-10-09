class Api::V1::BuildingsController < ApplicationController
  protect_from_forgery with: :null_session
  before_action :set_building, only: [:show, :update]

  def index
    page = params[:page].to_i > 0 ? params[:page].to_i : 1
    per_page = params[:per_page].to_i > 0 ? params[:per_page].to_i : 10
    
    @buildings = Building.with_client_and_custom_values
                        .limit(per_page)
                        .offset((page - 1) * per_page)
    
    total_count = Building.count
    total_pages = (total_count.to_f / per_page).ceil
    
    buildings_data = @buildings.map do |building|
      building_hash = {
        id: building.id.to_s,
        client_name: building.client.name,
        address: building.full_address
      }
      
      building.client.custom_fields.each do |custom_field|
        value = building.custom_field_value(custom_field) || ""
        building_hash[custom_field.name] = value
      end
      
      building_hash
    end

    render json: {
      status: "success",
      buildings: buildings_data,
      pagination: {
        current_page: page,
        total_pages: total_pages,
        total_count: total_count
      }
    }
  end

  def show
    building_hash = {
      id: @building.id.to_s,
      client_name: @building.client.name,
      address: @building.address,
      city: @building.city,
      state: @building.state,
      zip_code: @building.zip_code,
      client_id: @building.client_id
    }
    
    @building.client.custom_fields.each do |custom_field|
      value = @building.custom_field_value(custom_field) || ""
      building_hash[custom_field.name] = value
    end
    
    render json: {
      status: "success",
      building: building_hash
    }
  end

  def create
    @client = Client.find_by(id: params[:client_id])
    
    unless @client
      render json: { status: "error", message: "Client not found" }, status: :not_found
      return
    end

    @building = @client.buildings.build(building_params)
    
    if @building.save
      if set_custom_field_values(@building, params)
        render json: { status: "success", message: "Building created successfully", building_id: @building.id }
      else
        @building.destroy
        render json: { status: "error", errors: @building.errors.full_messages }, status: :unprocessable_entity
      end
    else
      render json: { status: "error", errors: @building.errors.full_messages }, status: :unprocessable_entity
    end
  end

  def update
    if @building.update(building_params)
      if set_custom_field_values(@building, params)
        render json: { status: "success", message: "Building updated successfully" }
      else
        render json: { status: "error", errors: @building.errors.full_messages }, status: :unprocessable_entity
      end
    else
      render json: { status: "error", errors: @building.errors.full_messages }, status: :unprocessable_entity
    end
  end

  private

  def set_building
    @building = Building.find_by(id: params[:id])
    unless @building
      render json: { status: "error", message: "Building not found" }, status: :not_found
    end
  end

  def building_params
    params.require(:building).permit(:address, :city, :state, :zip_code)
  end

  def set_custom_field_values(building, params)
    return true unless params[:custom_fields]
    
    params[:custom_fields].each do |field_name, value|
      custom_field = building.client.custom_fields.find_by(name: field_name)
      
      unless custom_field
        building.errors.add(:base, "Unknown custom field: #{field_name}")
        return false
      end
      
      next if value.blank?
      
      unless custom_field.validate_value(value)
        case custom_field.field_type
        when 'number'
          building.errors.add(:base, "#{field_name} must be a valid number")
        when 'enum'
          building.errors.add(:base, "#{field_name} must be one of: #{custom_field.enum_options}")
        end
        return false
      end
      
      building.set_custom_field_value(custom_field, value)
    end
    
    true
  end
end