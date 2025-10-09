class BuildingCustomFieldValue < ApplicationRecord
  belongs_to :building
  belongs_to :custom_field

  validates :building_id, uniqueness: { scope: :custom_field_id }
  validate :value_matches_custom_field_type

  private

  def value_matches_custom_field_type
    return if value.blank?
    return if custom_field.validate_value(value)

    case custom_field.field_type
    when 'number'
      errors.add(:value, 'must be a valid number')
    when 'enum'
      errors.add(:value, "must be one of: #{custom_field.enum_options}")
    end
  end
end