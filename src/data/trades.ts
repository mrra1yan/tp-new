export const OTHER_TRADE = 'Other';

export const PRIMARY_TRADES = [
  'General Builder',
  'Electrician',
  'Plumbing & Heating',
  'Gas Engineer',
  'Kitchens & Bathrooms',
  'Extensions & Loft Conversions',
  'Carpentry & Joinery',
  'Plastering & Drylining',
  'Painting & Decorating',
  'Roofing',
  'Flooring & Tiling',
  'Windows & Doors',
  'Landscaping & Driveways',
  'Fencing & Decking',
  'Bricklaying & Groundwork',
  'Damp Proofing & Insulation',
  'Air Conditioning & Heat Pumps',
  'Solar & EV Chargers',
  'Handyman & Property Maintenance',
  OTHER_TRADE,
] as const;

export const BUSINESS_TYPES = ['Limited company', 'Partnership'] as const;

export const VAT_RATES = ['0%', '5%', '20%'] as const;

export const DEPOSIT_OPTIONS = ['None', '10%', '25%', '33%', '50%'] as const;

export const UK_MOCK_ADDRESSES = [
  {
    label: '14 Millhouse Lane, Sheffield, S10 4LP',
    line1: '14 Millhouse Lane',
    city: 'Sheffield',
    postcode: 'S10 4LP',
  },
  {
    label: 'Unit 4, Kelham Works, Sheffield, S3 8RY',
    line1: 'Unit 4, Kelham Works',
    city: 'Sheffield',
    postcode: 'S3 8RY',
  },
  {
    label: '27 Oakwood Avenue, Leeds, LS8 2HZ',
    line1: '27 Oakwood Avenue',
    city: 'Leeds',
    postcode: 'LS8 2HZ',
  },
  {
    label: '82 Station Road, Bristol, BS16 5EA',
    line1: '82 Station Road',
    city: 'Bristol',
    postcode: 'BS16 5EA',
  },
  {
    label: '5 Foundry Yard, Manchester, M4 5BA',
    line1: '5 Foundry Yard',
    city: 'Manchester',
    postcode: 'M4 5BA',
  },
  {
    label: '9 Harbour Street, Whitby, YO21 3PZ',
    line1: '9 Harbour Street',
    city: 'Whitby',
    postcode: 'YO21 3PZ',
  },
] as const;
