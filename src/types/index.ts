export type Language = 'ar' | 'en';
export type ActiveTab = 'explore' | 'bookings' | 'portal';

export type DistrictId =
  | 'all'
  | 'heliopolis'
  | 'nasr_city'
  | 'maadi'
  | 'dokki_mohandessin'
  | 'zayed_october';

export type FeatureFilterId = 'ps5' | 'vip' | 'available' | 'hz120';

export type AmenityId = 'ac' | 'soundproof' | 'snacks' | 'shisha' | 'nonsmoking';

export type ControllerCount = 2 | 4;
export type PlayMode = 'single' | 'multi';
export type BookingDuration = 1 | 2 | 3 | 'open';
export type ReservationStatus = 'incoming' | 'active' | 'completed';

export interface GamerProfile {
  nameEn: string;
  nameAr: string;
  phone: string;
  loyaltyPoints: number;
  nextRewardPoints: number;
}

export interface SubArea {
  id: string;
  en: string;
  ar: string;
}

export interface District {
  id: DistrictId;
  en: string;
  ar: string;
  subAreas: SubArea[];
}

export interface RoomOption {
  id: string;
  type: 'vip';
  nameEn: string;
  nameAr: string;
  console: 'PS5 Pro' | 'PS5' | 'PS4 Pro';
  screenSpec: string;
  controllers: string;
  singlePriceEgp: number;
  multiPriceEgp: number;
  availableCount: number;
  maxPlayers: number;
}

export interface Venue {
  id: string;
  nameEn: string;
  nameAr: string;
  districtId: Exclude<DistrictId, 'all'>;
  subAreaId: string;
  subAreaEn: string;
  subAreaAr: string;
  addressEn: string;
  addressAr: string;
  distanceKm: number;
  rating: number;
  reviewCount: number;
  availableNow: number;
  totalStations: number;
  startingPriceEgp: number;
  consoles: ('PS5 Pro' | 'PS5' | 'PS4 Pro')[];
  hasVipRooms: boolean;
  has120Hz: boolean;
  screenHighlight: string;
  dualSenseNoteEn: string;
  dualSenseNoteAr: string;
  openHoursEn: string;
  openHoursAr: string;
  imageUrl: string;
  accentGradient: string;
  games: string[];
  amenities: AmenityId[];
  rooms: RoomOption[];
  isFeatured?: boolean;
}

export interface BookingRecord {
  id: string;
  code: string;
  pin: string;
  venueId: string;
  venueNameEn: string;
  venueNameAr: string;
  roomId: string;
  roomType: 'vip';
  roomLabelEn: string;
  roomLabelAr: string;
  consoleLabel: string;
  controllerCount: ControllerCount;
  playMode: PlayMode;
  bookingDateIso: string;
  bookingDateLabelEn: string;
  bookingDateLabelAr: string;
  timeSlot: string;
  duration: BookingDuration;
  hourlyRateEgp: number;
  estimatedTotalEgp: number | null; // null when duration === 'open'
  depositEgp?: number;
  feeEgp?: number;
  walletUsedEgp?: number;
  paidNowEgp?: number;
  freeHourRedeemed?: boolean;
  gamerNameEn: string;
  gamerNameAr: string;
  gamerPhone: string;
  status: ReservationStatus;
  createdAt: number;
  startedAt?: number;
  endedAt?: number;
  actualDurationSec?: number;
  finalEgp?: number;
  dateLabelEn?: string;
  dateLabelAr?: string;
}

export interface VenueLoyalty {
  venueId: string;
  venueNameEn: string;
  venueNameAr: string;
  hoursPlayed: number;
}

export interface PitchConfig {
  cafeNameEn: string;
  cafeNameAr: string;
  districtId: Exclude<DistrictId, 'all'>;
  subAreaEn: string;
  subAreaAr: string;
  isCustomized: boolean;
}

export interface ToastAlert {
  id: string;
  title: string;
  subtitle: string;
  tone: 'cyan' | 'purple' | 'emerald';
}
