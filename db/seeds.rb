# This file should ensure the existence of records required to run the application in every environment (production,
# development, test). The code here should be idempotent so that it can be executed at any point in every environment.
# The data can then be loaded with the bin/rails db:seed command (or created alongside the database with db:setup).

clients = [
  "Rock Walls Only",
  "Brick Walls Only", 
  "Modern Properties",
  "Historic Buildings Inc",
  "Green Architecture Co"
]

clients.each do |client_name|
  Client.find_or_create_by!(name: client_name)
end

Client.all.each do |client|
  case client.name
  when "Rock Walls Only"
    CustomField.find_or_create_by!(
      client: client,
      name: "rock_wall_size",
      field_type: "number",
      description: "Size of rock wall in feet"
    )
    CustomField.find_or_create_by!(
      client: client,
      name: "rock_wall_length",
      field_type: "number", 
      description: "Length of rock wall in feet"
    )
    CustomField.find_or_create_by!(
      client: client,
      name: "rock_type",
      field_type: "enum",
      enum_options: "Granite,Limestone,Sandstone,Slate",
      description: "Type of rock used"
    )
  when "Brick Walls Only"
    CustomField.find_or_create_by!(
      client: client,
      name: "brick_color",
      field_type: "freeform",
      description: "Color of the bricks"
    )
    CustomField.find_or_create_by!(
      client: client,
      name: "brick_count",
      field_type: "number",
      description: "Total number of bricks"
    )
    CustomField.find_or_create_by!(
      client: client,
      name: "mortar_type",
      field_type: "enum",
      enum_options: "Portland,Lime,Masonry,Refractory",
      description: "Type of mortar used"
    )
  when "Modern Properties"
    CustomField.find_or_create_by!(
      client: client,
      name: "smart_home_features",
      field_type: "freeform",
      description: "List of smart home features"
    )
    CustomField.find_or_create_by!(
      client: client,
      name: "energy_rating",
      field_type: "enum",
      enum_options: "A+,A,B,C,D",
      description: "Energy efficiency rating"
    )
    CustomField.find_or_create_by!(
      client: client,
      name: "solar_panels",
      field_type: "number",
      description: "Number of solar panels"
    )
  when "Historic Buildings Inc"
    CustomField.find_or_create_by!(
      client: client,
      name: "year_built",
      field_type: "number",
      description: "Year the building was constructed"
    )
    CustomField.find_or_create_by!(
      client: client,
      name: "architectural_style",
      field_type: "enum",
      enum_options: "Victorian,Colonial,Art Deco,Gothic Revival,Craftsman",
      description: "Architectural style of the building"
    )
    CustomField.find_or_create_by!(
      client: client,
      name: "historic_designation",
      field_type: "freeform",
      description: "Historic designation or landmark status"
    )
  when "Green Architecture Co"
    CustomField.find_or_create_by!(
      client: client,
      name: "leed_certification",
      field_type: "enum",
      enum_options: "Platinum,Gold,Silver,Certified,None",
      description: "LEED certification level"
    )
    CustomField.find_or_create_by!(
      client: client,
      name: "green_roof_area",
      field_type: "number",
      description: "Green roof area in square feet"
    )
    CustomField.find_or_create_by!(
      client: client,
      name: "sustainable_materials",
      field_type: "freeform",
      description: "List of sustainable materials used"
    )
  end
end

Client.all.each do |client|
  case client.name
  when "Rock Walls Only"
    building = Building.find_or_create_by!(
      client: client,
      address: "45 Main St",
      city: "Boulder",
      state: "CO",
      zip_code: "80302"
    )
    
    rock_wall_size = client.custom_fields.find_by(name: "rock_wall_size")
    rock_wall_length = client.custom_fields.find_by(name: "rock_wall_length")
    rock_type = client.custom_fields.find_by(name: "rock_type")
    
    building.set_custom_field_value(rock_wall_size, "15")
    building.set_custom_field_value(rock_wall_length, "26")
    building.set_custom_field_value(rock_type, "Granite")
    
  when "Brick Walls Only"
    building = Building.find_or_create_by!(
      client: client,
      address: "123 Side St",
      city: "Chicago",
      state: "IL", 
      zip_code: "60601"
    )
    
    brick_color = client.custom_fields.find_by(name: "brick_color")
    brick_count = client.custom_fields.find_by(name: "brick_count")
    mortar_type = client.custom_fields.find_by(name: "mortar_type")
    
    building.set_custom_field_value(brick_color, "red")
    building.set_custom_field_value(brick_count, "5000")
    building.set_custom_field_value(mortar_type, "Portland")
    
  when "Modern Properties"
    building = Building.find_or_create_by!(
      client: client,
      address: "789 Tech Way",
      city: "San Francisco",
      state: "CA",
      zip_code: "94105"
    )
    
    smart_home = client.custom_fields.find_by(name: "smart_home_features")
    energy_rating = client.custom_fields.find_by(name: "energy_rating")
    solar_panels = client.custom_fields.find_by(name: "solar_panels")
    
    building.set_custom_field_value(smart_home, "Smart thermostat, automated lighting, voice control")
    building.set_custom_field_value(energy_rating, "A+")
    building.set_custom_field_value(solar_panels, "24")
    
  when "Historic Buildings Inc"
    building = Building.find_or_create_by!(
      client: client,
      address: "456 Heritage Ave",
      city: "Boston",
      state: "MA",
      zip_code: "02101"
    )
    
    year_built = client.custom_fields.find_by(name: "year_built")
    arch_style = client.custom_fields.find_by(name: "architectural_style")
    historic_designation = client.custom_fields.find_by(name: "historic_designation")
    
    building.set_custom_field_value(year_built, "1892")
    building.set_custom_field_value(arch_style, "Victorian")
    building.set_custom_field_value(historic_designation, "National Historic Landmark")
    
  when "Green Architecture Co"
    building = Building.find_or_create_by!(
      client: client,
      address: "321 Eco Blvd",
      city: "Portland",
      state: "OR",
      zip_code: "97201"
    )
    
    leed_cert = client.custom_fields.find_by(name: "leed_certification")
    green_roof = client.custom_fields.find_by(name: "green_roof_area")
    sustainable_materials = client.custom_fields.find_by(name: "sustainable_materials")
    
    building.set_custom_field_value(leed_cert, "Platinum")
    building.set_custom_field_value(green_roof, "2500")
    building.set_custom_field_value(sustainable_materials, "Recycled steel, bamboo flooring, low-VOC paint")
  end
end

puts "Seeded #{Client.count} clients"
puts "Seeded #{CustomField.count} custom fields"
puts "Seeded #{Building.count} buildings"
puts "Seeded #{BuildingCustomFieldValue.count} custom field values"
