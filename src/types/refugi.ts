export type Nullable<T> = T | null;

export type RefugiRawData = {
  register_id: Nullable<number>,
  prefix: Nullable<string>,
  suffix: Nullable<string>,
  name: Nullable<string>,
  created: Nullable<string>,
  modified: Nullable<string>,
  status: Nullable<string>,
  status_name: Nullable<string>,
  core_type: Nullable<string>,
  core_type_name: Nullable<string>,
  body: Nullable<string>;
  tickets_data: [];
  addresses: Array<
    {
      place: Nullable<string>;
      district_name: Nullable<string>;
      district_id: Nullable<string>;
      neighborhood_id: Nullable<string>;
      neighborhood_name_: Nullable<string>;
      address_name: Nullable<string>;
      address_id: Nullable<string>;
      block_id: Nullable<string>;
      start_street_number: Nullable<number>;
      end_street_number: Nullable<number>;
      street_number_1: Nullable<string>
      street_number_2: Nullable<string>;
      stairs: Nullable<string>;
      level: Nullable<string>
      door: Nullable<string>;
      zip_code: Nullable<string>;
      province: Nullable<string>;
      town: Nullable<string>;
      country: Nullable<string>;
      comments: Nullable<string>;
      position: Nullable<number>;
      position_relative: Nullable<string>;
      main_address: Nullable<boolean>;
      road_name: Nullable<string>;
      road_id: Nullable<string>;
      roadtype_name: Nullable<string>;
      roadtype_id: Nullable<string>;
      location: {
        type: string;
        geometries: Array<{
          type: string;
          coordinates: Array<number>
        }>
      };
      location_imi: {
        type: string;
        geometries: Array<{
          type: string;
          coordinates: Array<number>
        }>
      };
      location_25831: {
        type: string;
        geometries: Array<{
          type: string;
          coordinates: Array<number>
        }>
      };
      location_4326: {
      };
      location_4326_latlon: {
      };
      location_23031: {
      };
      related_entity: null;
      related_entity_data: null;
      hide_address: boolean;
      transport_data: string;
      web: Nullable<string>;
    }>;
  entity_types_data: Array<{ id: number; name: string }>
  attribute_categories: Array<{
    id: number;
    name: string;
    description: string;
    category: number;
    type: string;
    options: Array<unknown>;
    values: Array<{
      id: number;
      value: string;
      integer_value: Nullable<number>;
      float_value: Nullable<number>;
      char_value: Nullable<string>;
      text_value: Nullable<string>;
      datetime_value: Nullable<string>;
      email_value: Nullable<string>;
      phone_value: Nullable<string>;
      url_value: Nullable<string>;
      url_visible_value: Nullable<string>;
      responsible_value: Nullable<string>;
      contact_person_value: Nullable<string>;
      icon_option_value: Nullable<string>;
      outstanding: boolean;
      description: string;
      attribute: number;
      category_id: number;
      cateogry_name: string;
      attribute_name: string;
      attribute_type: string;
      option_value_data: Nullable<unknown>;
      icon_option_value_data: Nullable<string>;
      responsible_title: Nullable<string>;
      responsible_jobtitle: Nullable<string>;
    }>
  }>;
  values: Array<{
    id: number;
    value: string;
    integer_value: Nullable<number>;
    float_value: Nullable<number>;
    char_value: Nullable<string>;
    text_value: Nullable<string>;
    datetime_value: Nullable<string>;
    email_value: Nullable<string>;
    phone_value: Nullable<string>;
    url_value: Nullable<string>;
    url_visible_value: Nullable<string>;
    responsible_value: Nullable<string>;
    contact_person_value: Nullable<string>;
    icon_option_value: Nullable<string>;
    outstanding: boolean;
    description: string;
    attribute: number;
    category_id: number;
    cateogry_name: string;
    attribute_name: string;
    attribute_type: string;
    option_value_data: Nullable<unknown>;
    icon_option_value_data: Nullable<string>;
    responsible_title: Nullable<string>;
    responsible_jobtitle: Nullable<string>;

  }>
  from_relationships: Array<unknown>;
  to_relationships: Array<unknown>;
  classifications_data: Array<{
    id: number;
    name: string;
    full_path: string;
    dependency_group: number;
    parent_id: number;
    tree_id: number;
    asia_id: string;
    core_type: string;
    level: number;
  }>;
  timetable: {
    id: number;
    html: string;
    hide: boolean;
    alert: string;
    descriptions_control: number;
  }
  image_data: Nullable<{ image: Nullable<string> }>;
  gallery_data: Array<unknown>
  warnings: Array<unknown>;
  geo_epgs_25831: {
    x: number;
    y: number;
  };
  geo_epgs_4326_latlon: {
    lat: number;
    lon: number;
  };
  is_section_of_data: Nullable<unknown>;
  sections_data: Array<unknown>;
  start_date: Nullable<string>;
  end_date: Nullable<string>;
  estimated_dates: Nullable<unknown>;
  languages_data: Nullable<unknown>;
  type: Nullable<unknown>;
  type_name: Nullable<unknown>;
  period: Nullable<unknown>;
  period_name: Nullable<unknown>;
  event_states_name: Nullable<unknown>;
  event_status: Nullable<unknown>;
  ical: string;
  ownership: {
    text: string;
    id: string;
  };
  accessibility: {
    text: string;
    id: string;
  }
}

export type Refugi = {
  id: number;
  name: Nullable<string>;
  accessibility: Nullable<string>;
  ownership: Nullable<string>;
  location: Nullable<{
    address_name: Nullable<string>;
    street_number_1: Nullable<string>;
    street_number_2: Nullable<string>;
    neighborhood_name: Nullable<string>;
  }>;
  timetable: Nullable<TimetablePeriod[]>;
  features: Nullable<Array<string>>;
  image: Nullable<string>;
  description: Nullable<string>;
  website: Nullable<string>;
  phone_number: Nullable<string>;
  coords: { lat: number; lon: number };
}

export type TimetablePeriod = {
  period: string;
  entries: {
    days: string;
    hours: string;
  }[];
};