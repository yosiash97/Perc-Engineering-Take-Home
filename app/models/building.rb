class Building < ApplicationRecord
  belongs_to :client
  has_many :building_custom_field_values, dependent: :destroy
  has_many :custom_fields, through: :building_custom_field_values

  validates :address, presence: true

  scope :with_client_and_custom_values, -> {
    includes(:client, building_custom_field_values: :custom_field)
  }

  def custom_field_value(custom_field)
    building_custom_field_values.find_by(custom_field: custom_field)&.value
  end

  def set_custom_field_value(custom_field, value)
    return if value.blank?

    unless custom_field.validate_value(value)
      errors.add(:base, "Invalid value for #{custom_field.name}")
      return false
    end

    building_custom_field_value = building_custom_field_values.find_or_initialize_by(custom_field: custom_field)
    building_custom_field_value.value = value
    building_custom_field_value.save
  end

  def full_address
    [address, city, state, zip_code].compact.join(', ')
  end
end