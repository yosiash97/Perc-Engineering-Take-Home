class CustomField < ApplicationRecord
  belongs_to :client
  has_many :building_custom_field_values, dependent: :destroy

  FIELD_TYPES = %w[number freeform enum].freeze

  validates :name, presence: true, uniqueness: { scope: :client_id }
  validates :field_type, presence: true, inclusion: { in: FIELD_TYPES }
  validates :enum_options, presence: true, if: :enum_field?

  scope :for_client, ->(client) { where(client: client) }

  def enum_field?
    field_type == 'enum'
  end

  def number_field?
    field_type == 'number'
  end

  def freeform_field?
    field_type == 'freeform'
  end

  def enum_options_array
    return [] unless enum_field?
    enum_options.split(',').map(&:strip)
  end

  def validate_value(value)
    return true if value.blank?

    case field_type
    when 'number'
      Float(value) rescue false
    when 'enum'
      enum_options_array.include?(value)
    when 'freeform'
      true
    else
      false
    end
  end
end