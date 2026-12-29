-- Verified external openings found 2026-12-28. Pay is stored only when the source listed it.

insert into job_listings (
  id, title, company, city, state, location_label, job_type, pay_info, description,
  apply_email, apply_url, how_to_apply, source_url, source_name, status, is_seed, is_free,
  is_external, employment_type, requirements, date_found, posted_at, expires_at, approved_at
) values (
  'ext-2026-12-28-01',
  'Delivery Driver - Rockford',
  'Viking Electric (Sonepar)',
  'Rockford',
  'IL',
  'Rockford, IL',
  'cargo-van',
  '$21.00-$26.00 an hour',
  'Viking Electric is hiring a full-time, non-CDL driver to deliver electrical products locally from its Rockford warehouse. Drivers use a box truck, straight truck, or sprinter van, start at 5:00 AM Monday through Friday, and return home each night. The role also includes vehicle inspections, unloading, and warehouse duties.',
  null,
  'https://career.sonepar.com/job/Rockford-Delivery-Driver-Rockford-IL-61107/1468408733/',
  'Apply on the employer''s site.',
  'https://career.sonepar.com/job/Rockford-Delivery-Driver-Rockford-IL-61107/1468408733/',
  'Sonepar Careers',
  'approved',
  false,
  true,
  true,
  'employee',
  'At least 21 years old
Valid driver''s license
One year of related driving experience and/or training
Able to pass and maintain a DOT physical
Able to lift packages up to 85 pounds
Authorized to work in the United States without visa sponsorship',
  date '2026-12-28',
  date '2026-12-28',
  date '2026-12-28' + interval '30 days',
  now()
)
on conflict (id) do update set
  title = excluded.title,
  company = excluded.company,
  city = excluded.city,
  state = excluded.state,
  location_label = excluded.location_label,
  job_type = excluded.job_type,
  pay_info = excluded.pay_info,
  description = excluded.description,
  apply_url = excluded.apply_url,
  how_to_apply = excluded.how_to_apply,
  source_url = excluded.source_url,
  source_name = excluded.source_name,
  status = excluded.status,
  is_external = true,
  employment_type = excluded.employment_type,
  requirements = excluded.requirements,
  date_found = excluded.date_found,
  posted_at = excluded.posted_at,
  expires_at = excluded.expires_at;

insert into job_listings (
  id, title, company, city, state, location_label, job_type, pay_info, description,
  apply_email, apply_url, how_to_apply, source_url, source_name, status, is_seed, is_free,
  is_external, employment_type, requirements, date_found, posted_at, expires_at, approved_at
) values (
  'ext-2026-12-28-02',
  'Delivery Driver (Non-CDL Driver)',
  'Farmer''s Fridge',
  'Vernon',
  'CA',
  'Vernon, CA',
  'cargo-van',
  '$24 per hour',
  'Farmer''s Fridge is hiring a full-time, non-CDL driver to deliver food to wholesale retail partners and its refrigerated food machines in Vernon, California. The driver operates a company-owned refrigerated van and records completed deliveries on an iPad. Overnight shifts run Sunday, Monday, Tuesday, and Thursday from 9:15 PM to 5:15 AM.',
  null,
  'https://www.jobtarget.com/jobs/jt-5fj5uj0qmj/delivery-driver-non-cdl-driver-vernon-california',
  'Apply on the employer''s site.',
  'https://www.jobtarget.com/jobs/jt-5fj5uj0qmj/delivery-driver-non-cdl-driver-vernon-california',
  'JobTarget',
  'approved',
  false,
  true,
  true,
  'employee',
  'Non-CDL driver
Able to lift at least 50 pounds
Able to use computers, Microsoft software, and iPads
Able to read and follow delivery instructions
Some knowledge of minor repairs to vans or smart fridges',
  date '2026-12-28',
  date '2026-12-28',
  date '2026-12-28' + interval '30 days',
  now()
)
on conflict (id) do update set
  title = excluded.title,
  company = excluded.company,
  city = excluded.city,
  state = excluded.state,
  location_label = excluded.location_label,
  job_type = excluded.job_type,
  pay_info = excluded.pay_info,
  description = excluded.description,
  apply_url = excluded.apply_url,
  how_to_apply = excluded.how_to_apply,
  source_url = excluded.source_url,
  source_name = excluded.source_name,
  status = excluded.status,
  is_external = true,
  employment_type = excluded.employment_type,
  requirements = excluded.requirements,
  date_found = excluded.date_found,
  posted_at = excluded.posted_at,
  expires_at = excluded.expires_at;

insert into job_listings (
  id, title, company, city, state, location_label, job_type, pay_info, description,
  apply_email, apply_url, how_to_apply, source_url, source_name, status, is_seed, is_free,
  is_external, employment_type, requirements, date_found, posted_at, expires_at, approved_at
) values (
  'ext-2026-12-28-03',
  'Customer Delivery Driver',
  'TireHub',
  'Aurora',
  'CO',
  'Aurora, CO',
  'cargo-van',
  'Starting wage of $22.50',
  'TireHub is hiring a full-time driver to deliver tire orders from its logistics center and collect proof of delivery from customers. The company provides a van, which the driver maintains logs for and inspects after each route. Day shifts vary, and employees must be available Monday through Saturday.',
  null,
  'https://recruiting.ultipro.com/haw1005hawne/jobboard/fb14a429-ca54-48db-b7e0-0c5ea1ad056e/opportunitydetail?opportunityid=6765c95d-3621-4581-978d-085d7b18dc1b',
  'Apply on the employer''s site.',
  'https://recruiting.ultipro.com/haw1005hawne/jobboard/fb14a429-ca54-48db-b7e0-0c5ea1ad056e/opportunitydetail?opportunityid=6765c95d-3621-4581-978d-085d7b18dc1b',
  'TireHub Careers (UKG)',
  'approved',
  false,
  true,
  true,
  'employee',
  'At least 19 years old
Valid driver''s license and at least 3 years of driving history
High school diploma or equivalent
One year of general work experience
Able to lift, pull, push, or move tires and inventory
Secure, legal parking if required to keep the van at home',
  date '2026-12-28',
  date '2026-12-28',
  date '2026-12-28' + interval '30 days',
  now()
)
on conflict (id) do update set
  title = excluded.title,
  company = excluded.company,
  city = excluded.city,
  state = excluded.state,
  location_label = excluded.location_label,
  job_type = excluded.job_type,
  pay_info = excluded.pay_info,
  description = excluded.description,
  apply_url = excluded.apply_url,
  how_to_apply = excluded.how_to_apply,
  source_url = excluded.source_url,
  source_name = excluded.source_name,
  status = excluded.status,
  is_external = true,
  employment_type = excluded.employment_type,
  requirements = excluded.requirements,
  date_found = excluded.date_found,
  posted_at = excluded.posted_at,
  expires_at = excluded.expires_at;

insert into job_listings (
  id, title, company, city, state, location_label, job_type, pay_info, description,
  apply_email, apply_url, how_to_apply, source_url, source_name, status, is_seed, is_free,
  is_external, employment_type, requirements, date_found, posted_at, expires_at, approved_at
) values (
  'ext-2026-12-28-04',
  'Independent Delivery Driver – Cargo Van / Sprinter Van ($175 Per Route)',
  'KSK Logistics Solution',
  'Dallas',
  'TX',
  'Dallas, TX',
  'cargo-van',
  '$175 per completed and approved route',
  'KSK Logistics Solution is seeking 1099 owner-operators to deliver packages on local routes in Dallas using a cargo van or sprinter van. Routes can include up to 80 packages and generally cover less than 80 miles, with weekly payments. Drivers cover their own operating expenses, and routes depend on availability.',
  null,
  'https://couriergigs.com/jobs/883423840-independent-delivery-driver-cargo-van-sprinter-van-$175-per-route',
  'Apply on the employer''s site.',
  'https://couriergigs.com/jobs/883423840-independent-delivery-driver-cargo-van-sprinter-van-$175-per-route',
  'Couriergigs',
  'approved',
  false,
  true,
  true,
  'contractor',
  'Own or have authorized access to a reliable cargo van or sprinter van
Valid driver''s license
Smartphone with reliable internet access
$1,000,000 commercial auto liability insurance and $100,000 cargo insurance
Able to load and unload packages
Complete onboarding and receive approval before starting',
  date '2026-12-28',
  date '2026-12-28',
  date '2026-12-28' + interval '30 days',
  now()
)
on conflict (id) do update set
  title = excluded.title,
  company = excluded.company,
  city = excluded.city,
  state = excluded.state,
  location_label = excluded.location_label,
  job_type = excluded.job_type,
  pay_info = excluded.pay_info,
  description = excluded.description,
  apply_url = excluded.apply_url,
  how_to_apply = excluded.how_to_apply,
  source_url = excluded.source_url,
  source_name = excluded.source_name,
  status = excluded.status,
  is_external = true,
  employment_type = excluded.employment_type,
  requirements = excluded.requirements,
  date_found = excluded.date_found,
  posted_at = excluded.posted_at,
  expires_at = excluded.expires_at;

insert into job_listings (
  id, title, company, city, state, location_label, job_type, pay_info, description,
  apply_email, apply_url, how_to_apply, source_url, source_name, status, is_seed, is_free,
  is_external, employment_type, requirements, date_found, posted_at, expires_at, approved_at
) values (
  'ext-2026-12-28-05',
  'Cargo Delivery Partner (Van/Pickup Truck Required)',
  'Fetch Package',
  'Seattle',
  'WA',
  'Seattle, WA',
  'cargo-van',
  '$70-80 (Depending on location) for each completed route (3 hours)',
  'Fetch Package is seeking contract delivery partners to pick up regular and oversized packages from Fetch facilities and deliver them to apartment communities. Drivers choose their delivery time blocks for pre-planned routes. Oversized packages may need to be carried up as many as four flights of stairs.',
  null,
  'https://couriergigs.com/jobs/880039084-cargo-delivery-partner-van-pickup-truck-required',
  'Apply on the employer''s site.',
  'https://couriergigs.com/jobs/880039084-cargo-delivery-partner-van-pickup-truck-required',
  'Couriergigs',
  'approved',
  false,
  true,
  true,
  'contractor',
  'Pickup truck, box truck, cargo vehicle, or minivan
Valid driver''s license and valid car insurance
iPhone or Android smartphone
Able to handle 70-150 pounds with proper equipment
Own dolly, wagon, or other lifting aid',
  date '2026-12-28',
  date '2026-12-28',
  date '2026-12-28' + interval '30 days',
  now()
)
on conflict (id) do update set
  title = excluded.title,
  company = excluded.company,
  city = excluded.city,
  state = excluded.state,
  location_label = excluded.location_label,
  job_type = excluded.job_type,
  pay_info = excluded.pay_info,
  description = excluded.description,
  apply_url = excluded.apply_url,
  how_to_apply = excluded.how_to_apply,
  source_url = excluded.source_url,
  source_name = excluded.source_name,
  status = excluded.status,
  is_external = true,
  employment_type = excluded.employment_type,
  requirements = excluded.requirements,
  date_found = excluded.date_found,
  posted_at = excluded.posted_at,
  expires_at = excluded.expires_at;

insert into job_listings (
  id, title, company, city, state, location_label, job_type, pay_info, description,
  apply_email, apply_url, how_to_apply, source_url, source_name, status, is_seed, is_free,
  is_external, employment_type, requirements, date_found, posted_at, expires_at, approved_at
) values (
  'ext-2026-12-28-06',
  'CARGO VAN Owner Operators in Phoenix, AZ',
  'Dropoff, Inc.',
  'Phoenix',
  'AZ',
  'Phoenix, AZ',
  'cargo-van',
  null,
  'Dropoff is seeking cargo van owner-operators in Phoenix for scheduled daily delivery routes. This contracted position pays by the delivery, and drivers use their own vehicles. Applicants complete an interest form on Dropoff''s careers page.',
  null,
  'https://dropoffinc.applytojob.com/apply/FK0EjD1tg5/CARGO-VAN-Owner-Operators-In-Phoenix-AZ',
  'Apply on the employer''s site.',
  'https://dropoffinc.applytojob.com/apply/FK0EjD1tg5/CARGO-VAN-Owner-Operators-In-Phoenix-AZ',
  'Dropoff Careers',
  'approved',
  false,
  true,
  true,
  'contractor',
  'At least 21 years old
Registered, insured, and inspected van less than 10 years old
Current driver''s license and clean driving record
Solid knowledge of the city
Comfortable using a smartphone and apps',
  date '2026-12-28',
  date '2026-12-28',
  date '2026-12-28' + interval '30 days',
  now()
)
on conflict (id) do update set
  title = excluded.title,
  company = excluded.company,
  city = excluded.city,
  state = excluded.state,
  location_label = excluded.location_label,
  job_type = excluded.job_type,
  pay_info = excluded.pay_info,
  description = excluded.description,
  apply_url = excluded.apply_url,
  how_to_apply = excluded.how_to_apply,
  source_url = excluded.source_url,
  source_name = excluded.source_name,
  status = excluded.status,
  is_external = true,
  employment_type = excluded.employment_type,
  requirements = excluded.requirements,
  date_found = excluded.date_found,
  posted_at = excluded.posted_at,
  expires_at = excluded.expires_at;

insert into job_listings (
  id, title, company, city, state, location_label, job_type, pay_info, description,
  apply_email, apply_url, how_to_apply, source_url, source_name, status, is_seed, is_free,
  is_external, employment_type, requirements, date_found, posted_at, expires_at, approved_at
) values (
  'ext-2026-12-28-07',
  'Owner/Operator - Delivery Driver - Cargo/Sprinter Van',
  'Pace Runners',
  'Madison',
  'AL',
  'Madison, AL',
  'cargo-van',
  null,
  'Pace Runners is seeking independent owner-operators with a cargo or sprinter van for multi-stop, business-to-business deliveries in and around Huntsville, Alabama. Routes are dispatched in the morning, Monday through Friday, with deliveries during the day. Drivers use the Pace delivery app to track and document deliveries.',
  null,
  'https://couriergigs.com/jobs/880039139-owner-operator-delivery-driver-cargo-sprinter-van',
  'Apply on the employer''s site.',
  'https://couriergigs.com/jobs/880039139-owner-operator-delivery-driver-cargo-sprinter-van',
  'Couriergigs',
  'approved',
  false,
  true,
  true,
  'contractor',
  'Own or lease a working cargo or sprinter van
Insurance with 50/100/50 limits
Meet background and drug screening requirements
At least 18 years old',
  date '2026-12-28',
  date '2026-12-28',
  date '2026-12-28' + interval '30 days',
  now()
)
on conflict (id) do update set
  title = excluded.title,
  company = excluded.company,
  city = excluded.city,
  state = excluded.state,
  location_label = excluded.location_label,
  job_type = excluded.job_type,
  pay_info = excluded.pay_info,
  description = excluded.description,
  apply_url = excluded.apply_url,
  how_to_apply = excluded.how_to_apply,
  source_url = excluded.source_url,
  source_name = excluded.source_name,
  status = excluded.status,
  is_external = true,
  employment_type = excluded.employment_type,
  requirements = excluded.requirements,
  date_found = excluded.date_found,
  posted_at = excluded.posted_at,
  expires_at = excluded.expires_at;

insert into job_listings (
  id, title, company, city, state, location_label, job_type, pay_info, description,
  apply_email, apply_url, how_to_apply, source_url, source_name, status, is_seed, is_free,
  is_external, employment_type, requirements, date_found, posted_at, expires_at, approved_at
) values (
  'ext-2026-12-28-08',
  'Independent Delivery Contractors - Cargo Vans',
  'Capstone Logistics / Last Mile',
  'Pewaukee',
  'WI',
  'Pewaukee, WI',
  'cargo-van',
  '$1200-1500 A Week',
  'Capstone Logistics is seeking 1099 contractors with cargo vans or high-roof or extended sprinter vans for local retail merchandise deliveries. Freight pickup is in Milwaukee, and routes run Monday through Friday with drivers home daily.',
  null,
  'https://www.cbdriver.com/independent-delivery-contractors-cargo-vans-74738-ad.aspx',
  'Apply on the employer''s site.',
  'https://www.cbdriver.com/independent-delivery-contractors-cargo-vans-74738-ad.aspx',
  'CBDriver',
  'approved',
  false,
  true,
  true,
  'contractor',
  'At least 21 years old
Valid driver''s license; no CDL required
Cargo van or high-roof/extended sprinter van meeting vehicle requirements
Able to use a smartphone
Commercial insurance preferred
Listing specifies 13-18 months of experience and a liftgate',
  date '2026-12-28',
  date '2026-12-28',
  date '2026-12-28' + interval '30 days',
  now()
)
on conflict (id) do update set
  title = excluded.title,
  company = excluded.company,
  city = excluded.city,
  state = excluded.state,
  location_label = excluded.location_label,
  job_type = excluded.job_type,
  pay_info = excluded.pay_info,
  description = excluded.description,
  apply_url = excluded.apply_url,
  how_to_apply = excluded.how_to_apply,
  source_url = excluded.source_url,
  source_name = excluded.source_name,
  status = excluded.status,
  is_external = true,
  employment_type = excluded.employment_type,
  requirements = excluded.requirements,
  date_found = excluded.date_found,
  posted_at = excluded.posted_at,
  expires_at = excluded.expires_at;

insert into job_listings (
  id, title, company, city, state, location_label, job_type, pay_info, description,
  apply_email, apply_url, how_to_apply, source_url, source_name, status, is_seed, is_free,
  is_external, employment_type, requirements, date_found, posted_at, expires_at, approved_at
) values (
  'ext-2026-12-28-09',
  'Cargo Van or Sprinter Courier Driver (Independent Contractor) in Charleston',
  'Dash Courier & Logistics',
  'North Charleston',
  'SC',
  'North Charleston, SC',
  'cargo-van',
  '$42,663.00 - $51,141.00 per year',
  'Dash Courier & Logistics is seeking independent couriers in the Charleston area who drive a late-model small cargo van, regular cargo van, or sprinter van. Most work consists of same-day deliveries for medical facilities and other industries, with occasional scheduled routes. The company recruits for all shifts and is especially interested in drivers with open availability; it states that the listed pay range is not a guarantee.',
  null,
  'https://couriergigs.com/jobs/901666382-cargo-van-or-sprinter-courier-driver-independent-contractor-in-charleston',
  'Apply on the employer''s site.',
  'https://couriergigs.com/jobs/901666382-cargo-van-or-sprinter-courier-driver-independent-contractor-in-charleston',
  'Couriergigs',
  'approved',
  false,
  true,
  true,
  'contractor',
  'At least 21 years old
Valid driver''s license
Social Security card or proof of citizenship
Current vehicle registration
Auto liability insurance of at least $100K/$300K/$50K per accident
Smartphone with GPS
Good motor vehicle record and pass a background check',
  date '2026-12-28',
  date '2026-12-28',
  timestamptz '2027-01-01 16:30:00 America/Chicago',
  now()
)
on conflict (id) do update set
  title = excluded.title,
  company = excluded.company,
  city = excluded.city,
  state = excluded.state,
  location_label = excluded.location_label,
  job_type = excluded.job_type,
  pay_info = excluded.pay_info,
  description = excluded.description,
  apply_url = excluded.apply_url,
  how_to_apply = excluded.how_to_apply,
  source_url = excluded.source_url,
  source_name = excluded.source_name,
  status = excluded.status,
  is_external = true,
  employment_type = excluded.employment_type,
  requirements = excluded.requirements,
  date_found = excluded.date_found,
  posted_at = excluded.posted_at,
  expires_at = excluded.expires_at;

insert into job_listings (
  id, title, company, city, state, location_label, job_type, pay_info, description,
  apply_email, apply_url, how_to_apply, source_url, source_name, status, is_seed, is_free,
  is_external, employment_type, requirements, date_found, posted_at, expires_at, approved_at
) values (
  'ext-2026-12-28-10',
  'High Roof Extended Sprinter Van- Tire Delivery Route (Mon-Fri)',
  'EP Logistics',
  'Fort Myers',
  'FL',
  'Fort Myers, FL',
  'cargo-van',
  null,
  'EP Logistics, which describes itself in the posting as Evans Pro Logistics, is seeking owner-operators with high-roof extended sprinter vans for a tire delivery route in Fort Myers. The route runs Monday through Friday and typically covers under 250 miles per day. Drivers are paid weekly by direct deposit, one week in arrears, and are reimbursed for mileage over 250 miles per day.',
  null,
  'https://couriergigs.com/jobs/900491525-high-roof-extended-sprinter-van-tire-delivery-route-mon-fri',
  'Apply on the employer''s site.',
  'https://couriergigs.com/jobs/900491525-high-roof-extended-sprinter-van-tire-delivery-route-mon-fri',
  'Couriergigs',
  'approved',
  false,
  true,
  true,
  'contractor',
  'Own and maintain a high-roof extended sprinter van
Maintain required insurance
Have a backup driver available for absences or breakdowns
Wear a company-provided uniform
Professional appearance and timely communication with dispatch',
  date '2026-12-28',
  date '2026-12-28',
  timestamptz '2026-12-31 22:23:00 America/Chicago',
  now()
)
on conflict (id) do update set
  title = excluded.title,
  company = excluded.company,
  city = excluded.city,
  state = excluded.state,
  location_label = excluded.location_label,
  job_type = excluded.job_type,
  pay_info = excluded.pay_info,
  description = excluded.description,
  apply_url = excluded.apply_url,
  how_to_apply = excluded.how_to_apply,
  source_url = excluded.source_url,
  source_name = excluded.source_name,
  status = excluded.status,
  is_external = true,
  employment_type = excluded.employment_type,
  requirements = excluded.requirements,
  date_found = excluded.date_found,
  posted_at = excluded.posted_at,
  expires_at = excluded.expires_at;
