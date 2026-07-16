export const FIELD_ALIASES: Record<string, string[]> = {
  created_at: ['created_at', 'date', 'created date', 'lead date', 'time', 'timestamp', 'created'],
  name: ['name', 'full name', 'customer name', 'client', 'lead name', 'contact person', 'prospect'],
  email: ['email', 'email address', 'mail', 'e-mail'],
  country_code: ['country_code', 'dial code', 'country dial code', 'phone code', 'area code'],
  mobile_without_country_code: ['mobile_without_country_code', 'mobile', 'phone', 'phone number', 'cell', 'contact number', 'mobile number'],
  company: ['company', 'organization', 'business'],
  city: ['city', 'location', 'town'],
  state: ['state', 'province'],
  country: ['country', 'nation'],
  lead_owner: ['lead_owner', 'owner', 'assigned to', 'agent', 'sales rep'],
  crm_status: ['crm_status', 'status', 'lead status', 'stage'],
  crm_note: ['remarks', 'comments', 'notes', 'crm_note'],
  data_source: ['data_source', 'source', 'lead source', 'utm_source', 'campaign'],
  possession_time: ['possession_time', 'possession', 'possession date', 'move in', 'timing'],
  description: ['description', 'additional description', 'details', 'about'],
};

export const CRM_FIELDS = Object.keys(FIELD_ALIASES);

