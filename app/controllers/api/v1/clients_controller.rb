class Api::V1::ClientsController < ApplicationController
  protect_from_forgery with: :null_session
  def index
    @clients = Client.includes(:custom_fields)
    
    clients_data = @clients.map do |client|
      {
        id: client.id,
        name: client.name,
        custom_fields: client.custom_fields.map do |field|
          {
            id: field.id,
            name: field.name,
            field_type: field.field_type,
            description: field.description,
            enum_options: field.enum_field? ? field.enum_options_array : nil
          }
        end
      }
    end
    
    render json: {
      status: "success",
      clients: clients_data
    }
  end

  def show
    @client = Client.find_by(id: params[:id])
    
    unless @client
      render json: { status: "error", message: "Client not found" }, status: :not_found
      return
    end
    
    client_data = {
      id: @client.id,
      name: @client.name,
      custom_fields: @client.custom_fields.map do |field|
        {
          id: field.id,
          name: field.name,
          field_type: field.field_type,
          description: field.description,
          enum_options: field.enum_field? ? field.enum_options_array : nil
        }
      end
    }
    
    render json: {
      status: "success",
      client: client_data
    }
  end
end