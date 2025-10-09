# This file is auto-generated from the current state of the database. Instead
# of editing this file, please use the migrations feature of Active Record to
# incrementally modify your database, and then regenerate this schema definition.
#
# This file is the source Rails uses to define your schema when running `bin/rails
# db:schema:load`. When creating a new database, `bin/rails db:schema:load` tends to
# be faster and is potentially less error prone than running all of your
# migrations from scratch. Old migrations may fail to apply correctly if those
# migrations use external dependencies or application code.
#
# It's strongly recommended that you check this file into your version control system.

ActiveRecord::Schema[7.2].define(version: 2024_10_07_000004) do
  # These are extensions that must be enabled in order to support this database
  enable_extension "plpgsql"

  create_table "building_custom_field_values", force: :cascade do |t|
    t.bigint "building_id", null: false
    t.bigint "custom_field_id", null: false
    t.text "value"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["building_id", "custom_field_id"], name: "index_building_custom_values_on_building_and_field", unique: true
    t.index ["building_id"], name: "index_building_custom_field_values_on_building_id"
    t.index ["custom_field_id"], name: "index_building_custom_field_values_on_custom_field_id"
  end

  create_table "buildings", force: :cascade do |t|
    t.bigint "client_id", null: false
    t.string "address", null: false
    t.string "city"
    t.string "state"
    t.string "zip_code"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["client_id"], name: "index_buildings_on_client_id"
    t.index ["state", "city"], name: "index_buildings_on_state_and_city"
    t.index ["zip_code"], name: "index_buildings_on_zip_code"
  end

  create_table "clients", force: :cascade do |t|
    t.string "name", null: false
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["name"], name: "index_clients_on_name"
  end

  create_table "custom_fields", force: :cascade do |t|
    t.bigint "client_id", null: false
    t.string "name", null: false
    t.string "field_type", null: false
    t.text "enum_options"
    t.text "description"
    t.datetime "created_at", null: false
    t.datetime "updated_at", null: false
    t.index ["client_id", "name"], name: "index_custom_fields_on_client_id_and_name", unique: true
    t.index ["client_id"], name: "index_custom_fields_on_client_id"
    t.index ["field_type"], name: "index_custom_fields_on_field_type"
  end

  add_foreign_key "building_custom_field_values", "buildings"
  add_foreign_key "building_custom_field_values", "custom_fields"
  add_foreign_key "buildings", "clients"
  add_foreign_key "custom_fields", "clients"
end
