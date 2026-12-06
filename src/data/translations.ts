import type { AmenityId, BookingDuration, FeatureFilterId, Language, PlayerCount } from '../types';

export const TRANSLATIONS = {
  ar: {
    brandSubtitle: 'بلايستيشن لاونج وحجز فوري في القاهرة',
    heroTitle: 'احجز مكانك',
    heroHighlight: 'في أقرب سايبر ليك',
    heroSubtitle: 'من غير مكالمات ولا انتظار على الفاضي — شوف الأجهزة الفاضية دلوقتي واحجز في ثواني.',
    gamerMode: 'وضع اللاعب',
    cashierMode: 'حجوزات المكان',
    myBookingsBtn: 'حجوزاتي',
    replayIntro: 'إعادة الإنترو',
    pitchCustomizer: 'تخصيص العرض',
    searchPlaceholder: 'دوّر باسم السايبر أو المنطقة...',
    availableNow: 'فاضي دلوقتي',
    vipRooms: 'أوض VIP',
    startingFrom: 'يبدأ من',
    egpPerHr: 'ج/ساعة',
    egp: 'جنيه',
    km: 'كم',
    devicesAvailableNow: (n: number) =>
      n === 0
        ? 'كله مشغول دلوقتي'
        : n === 1
          ? 'جهاز واحد فاضي دلوقتي'
          : `${n} أجهزة فاضية دلوقتي`,
    bookNow: 'احجز مكانك',
    featuredBadge: 'الأقرب والمميز',
    pitchLiveBadge: 'نسخة العرض المباشر',
    noResultsTitle: 'مفيش سايبر مطابق للفلتر ده دلوقتي',
    noResultsSub: 'جرّب تغيّر المنطقة أو تشيل فلتر من الفلاتر اللي فوق.',
    resetFilters: 'رجّع كل القاهرة',
    // Gamer Account & My Bookings Drawer
    loggedInAs: 'مسجّل دخول باسم',
    loyaltyPointsLabel: 'نقاط الولاء',
    loyaltyRewardNote: (remaining: number) =>
      remaining > 0
        ? `فاضلك ${remaining} نقطة وتاخد ساعة PS5 هدية 🎁`
        : 'مبروك! معاك ساعة PS5 هدية جاهزة 🎁',
    activeReservationsTitle: 'حجوزاتك الحالية',
    pastHistoryTitle: 'سجل جلساتك اللي فاتت',
    noActiveBookings: 'معندكش حجز نشط دلوقتي — اختار سايبر واحجز في ثواني!',
    ptsSuffix: 'نقطة',
    // Venue Modal
    hardwareSpecs: 'الأجهزة والشاشات',
    roomPricing: 'الأوض والأسعار (ساعة)',
    singleRate: 'سنجل',
    multiRate: 'مالتي',
    installedGames: 'الألعاب الموجودة',
    amenities: 'الخدمات والمميزات',
    instantBooking: 'حجز فوري في 3 خطوات',
    step1Title: 'اختار الأوضة والعدد',
    step2Title: 'الوقت والمدة',
    step3Title: 'حجزك تمام ✅',
    playerCountLabel: 'عدد الأفراد',
    playerCountOption: (c: PlayerCount) =>
      c === 1 ? 'فردي' : c === 2 ? 'ثنائي' : '4 أفراد',
    playerCountTag: (c: PlayerCount) =>
      c === 1 ? 'فردي (Single)' : c === 2 ? '2 أفراد (Multi)' : '4 أفراد (Multi)',
    pickTimeSlot: 'اختار الميعاد',
    pickDuration: 'المدة',
    openTimeLabel: 'وقت مفتوح ∞',
    openTimeBillingNote: 'الحساب حسب الوقت الفعلي لما تخلص',
    durationLabel: (d: BookingDuration) =>
      d === 'open'
        ? 'وقت مفتوح ∞'
        : d === 1
          ? 'ساعة'
          : d === 2
            ? 'ساعتين'
            : `${d} ساعات`,
    bookingAttachedAccount: 'الحجز هيتسجّل أوتوماتيك على حسابك:',
    totalPrice: 'الإجمالي',
    hourlyRateLabel: 'سعر الساعة',
    continueBtn: 'كمّل للخطوة الجاية',
    confirmBookingBtn: 'أكّد الحجز دلوقتي',
    backBtn: 'رجوع',
    bookingConfirmedTitle: 'حجزك تمام ✅',
    bookingConfirmedSub: 'ورّي الـ QR ده للكاشير أول ما توصل ومكانك مستنيك!',
    bookingSyncedNote: 'الحجز اتبعت أوتوماتيك على بوابة حجوزات المكان دلوقتي',
    viewInCashier: 'شوفه في حجوزات المكان',
    doneBtn: 'تمام، ارجع للسايبرات',
    bookingCodeLabel: 'كود الحجز',
    // Reservations-Only Cafe Portal
    cashierHeaderBadge: 'بوابة حجوزات يلا سايبر فقط',
    simulateBookingBtn: 'تجربة حجز جديد من التطبيق',
    todayAppRevenue: 'إيرادات يلا سايبر النهاردة',
    extraHoursLabel: 'ساعات من التطبيق',
    appBookingsCount: 'إجمالي الحجوزات',
    incomingSectionTitle: 'حجوزات قادمة',
    activeSectionTitle: 'جلسات شغالة دلوقتي',
    completedSectionTitle: 'سجل الحجوزات المنتهية',
    noIncomingEmpty: 'مفيش حجوزات قادمة دلوقتي — جرّب زر "تجربة حجز جديد" فوق.',
    noActiveEmpty: 'مفيش جلسات شغالة دلوقتي — أكّد وصول أي حجز قادم عشان تبدأ الوقت.',
    noCompletedEmpty: 'لسه مفيش جلسات منتهية النهاردة.',
    checkInStartBtn: 'تأكيد الوصول وبدء الوقت',
    endCheckoutBtn: 'إنهاء الجلسة والحساب',
    runningBill: 'الحساب الحالي',
    elapsedTime: 'الوقت الشغال',
    actualTimePlayed: 'الوقت الفعلي',
    finalAmount: 'الإجمالي النهائي',
    reservationTime: 'الميعاد',
    receiptModalTitle: 'إيصال الجلسة ✅',
    receiptModalSub: 'تم إنهاء الجلسة وتسجيلها في سجل الحجوزات المنتهية.',
    receiptCloseBtn: 'تمام، إغلاق الإيصال',
    newAppBookingToastTitle: 'حجز جديد وصل!',
    simulatedBookingDetail: (room: string, slot: string) =>
      `حجز جديد: ${room} — الساعة ${slot}`,
    // Pitch Customizer
    pitchModalTitle: 'تخصيص العرض للعميل (Pitch Mode)',
    pitchModalSub: 'اكتب اسم السايبر والمنطقة قبل ما تدخل، والبرنامج هيتغير فوراً باسم المكان.',
    cafeNameLabel: 'اسم السايبر (عربي أو إنجليزي)',
    cafeNamePlaceholder: 'مثلاً: Joker PlayStation Lounge',
    districtLabel: 'المنطقة الرئيسية',
    subAreaLabel: 'الحي / الشارع',
    subAreaPlaceholder: 'مثلاً: الكوربة / عباس العقاد',
    applyPitchBtn: 'طبّق التخصيص فوراً',
    resetPitchBtn: 'رجّع الافتراضي',
    statsVenues: (n: number) => `${n} سايبر متاح`,
    statsOpenNow: (n: number) => `${n} جهاز فاضي دلوقتي`,
  },
  en: {
    brandSubtitle: 'Cairo PlayStation Lounge Instant Booking',
    heroTitle: 'Reserve Your Spot',
    heroHighlight: 'at Cairo’s Best PS Lounges',
    heroSubtitle: 'No phone calls, no waiting — see live open consoles and lock your seat in seconds.',
    gamerMode: 'Gamer View',
    cashierMode: 'Cafe Portal',
    myBookingsBtn: 'My Bookings',
    replayIntro: 'Replay Intro',
    pitchCustomizer: 'Pitch Customizer',
    searchPlaceholder: 'Search PlayStation lounge or area...',
    availableNow: 'Available Now',
    vipRooms: 'VIP Rooms',
    startingFrom: 'From',
    egpPerHr: 'EGP/hr',
    egp: 'EGP',
    km: 'km',
    devicesAvailableNow: (n: number) =>
      n === 0
        ? 'Fully Booked Now'
        : n === 1
          ? '1 Console Open Now'
          : `${n} Consoles Open Now`,
    bookNow: 'Reserve Your Spot',
    featuredBadge: 'Top Rated Nearby',
    pitchLiveBadge: 'Live Pitch Preview',
    noResultsTitle: 'No lounges match your filters right now',
    noResultsSub: 'Try switching the neighborhood or clearing one of the quick filters.',
    resetFilters: 'Show All Cairo',
    // Gamer Account & My Bookings Drawer
    loggedInAs: 'Logged in as',
    loyaltyPointsLabel: 'Loyalty Points',
    loyaltyRewardNote: (remaining: number) =>
      remaining > 0
        ? `${remaining} pts away from a free PS5 hour 🎁`
        : 'Congrats! Free PS5 hour unlocked 🎁',
    activeReservationsTitle: 'Active Reservations',
    pastHistoryTitle: 'Past Session History',
    noActiveBookings: 'No active reservation right now — pick a lounge and book in seconds!',
    ptsSuffix: 'pts',
    // Venue Modal
    hardwareSpecs: 'Hardware & Screens',
    roomPricing: 'Rooms & Hourly Rates',
    singleRate: 'Single',
    multiRate: 'Multi',
    installedGames: 'Installed Games Library',
    amenities: 'Venue Amenities',
    instantBooking: '3-Step Instant Booking',
    step1Title: 'Room & Players',
    step2Title: 'Time & Duration',
    step3Title: 'Booking Confirmed ✅',
    playerCountLabel: 'Number of Players',
    playerCountOption: (c: PlayerCount) =>
      c === 1 ? '1 Player' : c === 2 ? '2 Players' : '4 Players',
    playerCountTag: (c: PlayerCount) =>
      c === 1 ? '1 Player - Single' : c === 2 ? '2 Players - Multi' : '4 Players - Multi',
    pickTimeSlot: 'Pick Time Slot',
    pickDuration: 'Duration',
    openTimeLabel: 'Open Time ∞',
    openTimeBillingNote: 'Billed by actual time played at checkout',
    durationLabel: (d: BookingDuration) =>
      d === 'open' ? 'Open Time ∞' : d === 1 ? '1 hr' : `${d} hrs`,
    bookingAttachedAccount: 'Reservation automatically linked to your account:',
    totalPrice: 'Total',
    hourlyRateLabel: 'Hourly Rate',
    continueBtn: 'Continue',
    confirmBookingBtn: 'Confirm Booking',
    backBtn: 'Back',
    bookingConfirmedTitle: 'Booking Confirmed ✅',
    bookingConfirmedSub: 'Show this QR pass to the cashier when you arrive — your console is locked in!',
    bookingSyncedNote: 'Instantly synced to the Cafe Reservations Portal',
    viewInCashier: 'Open Cafe Portal',
    doneBtn: 'Back to Lounges',
    bookingCodeLabel: 'Booking Pass',
    // Reservations-Only Cafe Portal
    cashierHeaderBadge: 'Yalla Cyber Reservations-Only Portal',
    simulateBookingBtn: 'Simulate New App Booking',
    todayAppRevenue: 'Today’s Yalla Cyber Revenue',
    extraHoursLabel: 'App Session Hours',
    appBookingsCount: 'Total App Bookings',
    incomingSectionTitle: 'Incoming Reservations',
    activeSectionTitle: 'Active App Sessions',
    completedSectionTitle: 'Completed Sessions Log',
    noIncomingEmpty: 'No incoming reservations right now — use "Simulate New App Booking" above.',
    noActiveEmpty: 'No active app sessions — check in an incoming reservation to start its timer.',
    noCompletedEmpty: 'No completed sessions logged yet today.',
    checkInStartBtn: 'Check-In & Start Session',
    endCheckoutBtn: 'End Session & Checkout',
    runningBill: 'Running Bill',
    elapsedTime: 'Live Timer',
    actualTimePlayed: 'Actual Time',
    finalAmount: 'Final Total',
    reservationTime: 'Time Slot',
    receiptModalTitle: 'Session Receipt ✅',
    receiptModalSub: 'Session ended and saved to the Completed Sessions Log.',
    receiptCloseBtn: 'Done & Close Receipt',
    newAppBookingToastTitle: 'New App Booking!',
    simulatedBookingDetail: (room: string, slot: string) =>
      `New Booking: ${room} — ${slot}`,
    // Pitch Customizer
    pitchModalTitle: 'Live Sales Pitch Customizer',
    pitchModalSub: 'Type any prospect’s Cafe Name & Neighborhood to instantly personalize the #1 card and Cafe Portal.',
    cafeNameLabel: 'Cafe Name',
    cafeNamePlaceholder: 'e.g., Joker PlayStation Lounge',
    districtLabel: 'Main District',
    subAreaLabel: 'Neighborhood / Street',
    subAreaPlaceholder: 'e.g., El Korba / Abbas El Akkad',
    applyPitchBtn: 'Apply Live Preview',
    resetPitchBtn: 'Reset Default',
    statsVenues: (n: number) => `${n} Lounges`,
    statsOpenNow: (n: number) => `${n} Open Now`,
  },
} as const;

export const FEATURE_CHIPS: { id: FeatureFilterId; ar: string; en: string }[] = [
  { id: 'ps5', ar: 'PS5 متاح', en: 'PS5 Available' },
  { id: 'vip', ar: 'أوض VIP', en: 'VIP Rooms' },
  { id: 'available', ar: 'فاضي دلوقتي', en: 'Available Now' },
  { id: 'hz120', ar: 'شاشات 120Hz', en: '120Hz Screens' },
];

export const AMENITY_LABELS: Record<AmenityId, { ar: string; en: string }> = {
  ac: { ar: 'تكييف ثلاجة', en: 'Strong A/C' },
  soundproof: { ar: 'VIP عزل صوت', en: 'Soundproof VIP' },
  snacks: { ar: 'سناكس ومشروبات', en: 'Snacks & Drinks' },
  shisha: { ar: 'شيشة متاحة', en: 'Shisha' },
  nonsmoking: { ar: 'منطقة غير مدخنين', en: 'Non-Smoking Zone' },
};

export function getCopy(lang: Language) {
  return TRANSLATIONS[lang];
}
