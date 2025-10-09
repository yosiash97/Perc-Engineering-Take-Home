class CreateBuildingCustomFieldValues < ActiveRecord::Migration[7.2]
  def change
    create_table :building_custom_field_values do |t|
      t.references :building, null: false, foreign_key: true
      t.references :custom_field, null: false, foreign_key: true
      t.text :value

      t.timestamps
    end

    add_index :building_custom_field_values, [:building_id, :custom_field_id], 
              unique: true, name: 'index_building_custom_values_on_building_and_field'
  end
end