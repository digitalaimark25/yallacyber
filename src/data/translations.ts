import type { AmenityId, BookingDuration, FeatureFilterId, Language, PlayMode } from '../types';

export const TRANSLATIONS = {
  ar: {
    brandSubtitle: 'بلايستيشن لاونج وحجز فوري في القاهرة',
    greeting: (name: string) => `مساء الخير، ${name}`,
    locationPickerSub: 'اختار منطقتك في القاهرة',
    allCairoLabel: 'كل القاهرة',
    seeTimes: 'شوف المواعيد',
    distanceAway: (km: number) => `${km} كم منك`,
    venuesNearYou: 'الأماكن القريبة منك',
    seeAll: 'شوف الكل',
    showLess: 'رجوع للرئيسية',
    roomsFreeShort: (n: number) =>
      n === 0 ? 'مكتمل' : n === 1 ? 'غرفة فاضية' : `${n} غرف فاضية`,
    quickMyBookingsTitle: 'حجوزاتي النشطة',
    quickMyBookingsSub: 'شوف كود التفعيل وتاريخك',
    quickInstantBookTitle: 'أقرب غرفة فاضية',
    quickInstantBookSub: 'احجز أوضة VIP في ثواني',
    // Bottom Navigation
    navExplore: 'استكشف',
    navBookings: 'حجوزاتي',
    navPortal: 'بوابة المكان',
    // Header & Demo Tools
    demoToolsTitle: 'أدوات العرض',
    replayIntro: 'إعادة الإنترو',
    pitchCustomizer: 'تخصيص العرض للعميل',
    searchPlaceholder: 'دوّر باسم السايبر أو المنطقة...',
    filtersLabel: 'فلاتر',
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
          ? 'غرفة واحدة فاضية دلوقتي'
          : `${n} غرف فاضية دلوقتي`,
    bookNow: 'احجز',
    noResultsTitle: 'مفيش سايبر مطابق للفلتر ده دلوقتي',
    noResultsSub: 'جرّب تغيّر المنطقة أو تشيل فلتر من الفلاتر اللي فوق.',
    resetFilters: 'رجّع كل القاهرة',
    // Gamer Account & My Bookings Tab
    myBookingsBtn: 'حجوزاتي',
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
    // Venue Modal & Controller Count
    hardwareSpecs: 'الأجهزة والشاشات',
    roomPricing: 'الأوض والأسعار (ساعة)',
    singleRate: 'سنجل',
    multiRate: 'مالتي',
    installedGames: 'الألعاب الموجودة',
    amenities: 'الخدمات والمميزات',
    step1Title: 'الحجز السريع',
    step2Title: 'الوقت والمدة',
    step3Title: 'حجزك تمام ✅',
    privateRoomBadge: 'غرفة خاصة',
    pickDateLabel: 'اختار اليوم',
    quickTimesLabel: 'مواعيد متاحة',
    controllerCountLabel: 'عدد الدراعات',
    singleControllersTitle: 'سنجل (2 دراع)',
    multiControllersTitle: 'مالتي (4 دراعات)',
    controllerTierTag: (mode: PlayMode) =>
      mode === 'single' ? 'سنجل • 2 دراع' : 'مالتي • 4 دراعات',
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
    bookingConfirmedSub: 'ادي الكود ده للكاشير لما توصل عشان يبدألك الوقت',
    bookingSyncedNote: 'الحجز اتبعت أوتوماتيك على بوابة المكان دلوقتي',
    viewInCashier: 'شوفه في بوابة المكان',
    doneBtn: 'تمام، ارجع للسايبرات',
    bookingCodeLabel: 'كود التفعيل (PIN)',
    pinModalTitle: 'تأكيد وصول العميل',
    pinModalSub: 'ادخل كود العميل المكون من 4 أرقام',
    pinError: 'الكود غلط — اتأكد من العميل',
    pinVerifyBtn: 'تحقق وبدء الوقت',
    pinCancelBtn: 'إلغاء',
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
  },
  en: {
    brandSubtitle: 'Cairo PlayStation Lounge Instant Booking',
    greeting: (name: string) => `Good evening, ${name}`,
    locationPickerSub: 'Choose your area in Cairo',
    allCairoLabel: 'All Cairo',
    seeTimes: 'See times',
    distanceAway: (km: number) => `${km} km away`,
    venuesNearYou: 'Venues near you',
    seeAll: 'See all',
    showLess: 'Back to Home',
    roomsFreeShort: (n: number) =>
      n === 0 ? 'Full' : n === 1 ? '1 Room Free' : `${n} Rooms Free`,
    quickMyBookingsTitle: 'My Bookings',
    quickMyBookingsSub: 'View check-in PIN & history',
    quickInstantBookTitle: 'Instant Book',
    quickInstantBookSub: 'Lock nearest VIP room now',
    // Bottom Navigation
    navExplore: 'Explore',
    navBookings: 'Bookings',
    navPortal: 'Cafe Portal',
    // Header & Demo Tools
    demoToolsTitle: 'Demo Tools',
    replayIntro: 'Replay Intro',
    pitchCustomizer: 'Pitch Customizer',
    searchPlaceholder: 'Search PlayStation lounge or area...',
    filtersLabel: 'Filters',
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
          ? '1 Room Available Now'
          : `${n} Rooms Available Now`,
    bookNow: 'Book',
    noResultsTitle: 'No lounges match your filters right now',
    noResultsSub: 'Try switching the neighborhood or clearing one of the quick filters.',
    resetFilters: 'Show All Cairo',
    // Gamer Account & My Bookings Tab
    myBookingsBtn: 'My Bookings',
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
    // Venue Modal & Controller Count
    hardwareSpecs: 'Hardware & Screens',
    roomPricing: 'Rooms & Hourly Rates',
    singleRate: 'Single',
    multiRate: 'Multi',
    installedGames: 'Installed Games Library',
    amenities: 'Venue Amenities',
    step1Title: 'Quick Booking',
    step2Title: 'Time & Duration',
    step3Title: 'Booking Confirmed ✅',
    privateRoomBadge: 'Private Room',
    pickDateLabel: 'Pick a Day',
    quickTimesLabel: 'Available Times',
    controllerCountLabel: 'Controllers',
    singleControllersTitle: 'Single (2 Controllers)',
    multiControllersTitle: 'Multi (4 Controllers)',
    controllerTierTag: (mode: PlayMode) =>
      mode === 'single' ? 'Single • 2 Controllers' : 'Multi • 4 Controllers',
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
    bookingConfirmedSub: 'Share this 4-digit PIN with the cashier upon arrival to start your session',
    bookingSyncedNote: 'Instantly synced to the Cafe Reservations Portal',
    viewInCashier: 'Open Cafe Portal',
    doneBtn: 'Back to Lounges',
    bookingCodeLabel: 'Check-In PIN',
    pinModalTitle: 'Customer Check-In Verification',
    pinModalSub: "Enter Customer's 4-Digit PIN",
    pinError: 'Incorrect PIN — please verify with the customer',
    pinVerifyBtn: 'Verify & Start Session',
    pinCancelBtn: 'Cancel',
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
