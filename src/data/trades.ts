export const OTHER_TRADE = "Other";

export const PRIMARY_TRADES = [
  "General Builder",
  "Electrician",
  "Plumbing & Heating",
  "Gas Engineer",
  "Kitchens & Bathrooms",
  "Extensions & Loft Conversions",
  "Carpentry & Joinery",
  "Plastering & Drylining",
  "Painting & Decorating",
  "Roofing",
  "Flooring & Tiling",
  "Windows & Doors",
  "Landscaping & Driveways",
  "Fencing & Decking",
  "Bricklaying & Groundwork",
  "Damp Proofing & Insulation",
  "Air Conditioning & Heat Pumps",
  "Solar & EV Chargers",
  "Handyman & Property Maintenance",
  OTHER_TRADE,
] as const;

export const TOP_QUICK_TRADES = [
  "General Builder",
  "Electrician",
  "Plumbing & Heating",
  "Kitchens & Bathrooms",
  "Extensions & Loft Conversions",
  "Carpentry & Joinery",
] as const;

export const BUSINESS_TYPES = [
  "Limited company",
  "Sole trader",
  "Partnership",
] as const;

export const UK_MOCK_ADDRESSES = [
  {
    label: "14 Millhouse Lane, Sheffield, S10 4LP",
    address: "14 Millhouse Lane",
    city: "Sheffield",
    postcode: "S10 4LP",
  },
  {
    label: "Unit 4, Kelham Works, Sheffield, S3 8RY",
    address: "Unit 4, Kelham Works",
    city: "Sheffield",
    postcode: "S3 8RY",
  },
  {
    label: "27 Oakwood Avenue, Leeds, LS8 2HZ",
    address: "27 Oakwood Avenue",
    city: "Leeds",
    postcode: "LS8 2HZ",
  },
  {
    label: "82 Station Road, Bristol, BS16 5EA",
    address: "82 Station Road",
    city: "Bristol",
    postcode: "BS16 5EA",
  },
  {
    label: "5 Foundry Yard, Manchester, M4 5BA",
    address: "5 Foundry Yard",
    city: "Manchester",
    postcode: "M4 5BA",
  },
] as const;
