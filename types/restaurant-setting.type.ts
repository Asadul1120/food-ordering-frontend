
export interface RestaurantHour {
  dayOfWeek: number;
  isClosed: boolean;
  opensAt: string | null;
  closesAt: string | null;
}

export interface RestaurantSetting {
  name: string;
  tagline: string | null;
  description: string | null;
  logoUrl: string | null;
  phone: string | null;
  whatsappNumber: string | null;

  // Email addresses
  supportEmail: string | null;
  email: string | null;

  address: string | null;
  deliveryArea: string | null;
  googleMapsUrl: string | null;
  facebookUrl: string | null;

  // Hero Section
  heroBadge: string | null;

  heroStat1Value: string | null;
  heroStat1Label: string | null;

  heroStat2Value: string | null;
  heroStat2Label: string | null;

  heroStat3Value: string | null;
  heroStat3Label: string | null;

  // Footer
  footerDescription: string | null;

  timezone: string;
  hours: RestaurantHour[];
}
