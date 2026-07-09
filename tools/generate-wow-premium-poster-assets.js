const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const outDir = path.join(root, 'assets', 'templates', 'wow_premium_pack');
const W = 1080;
const H = 1080;

const palettes = {
  saffron: ['#3B1304', '#9A3412', '#F97316', '#FACC15', '#FFF7AD'],
  turmeric: ['#422006', '#A16207', '#EAB308', '#FDE047', '#FFF7ED'],
  emerald: ['#021B12', '#065F46', '#10B981', '#A7F3D0', '#F0FDFA'],
  ruby: ['#2A0312', '#881337', '#E11D48', '#FB7185', '#FFF1F2'],
  royal: ['#12051E', '#4C1D95', '#7C3AED', '#F59E0B', '#FFF7ED'],
  nightGold: ['#020617', '#111827', '#78350F', '#D97706', '#FEF3C7'],
  peacock: ['#061628', '#0E7490', '#16A34A', '#38BDF8', '#FDE047'],
  rose: ['#3B0618', '#9D174D', '#EC4899', '#F9A8D4', '#FFF1F2'],
  ocean: ['#051923', '#0E7490', '#06B6D4', '#67E8F9', '#F0FDFA'],
  violet: ['#16051F', '#581C87', '#C026D3', '#F97316', '#FDE68A'],
  tricolor: ['#FF9933', '#FFF7ED', '#138808', '#0A3D91', '#F8FAFC'],
  christmas: ['#02130B', '#166534', '#991B1B', '#FACC15', '#F8FAFC'],
  corporateBlue: ['#020617', '#0F172A', '#1D4ED8', '#38BDF8', '#E0F2FE'],
  cyber: ['#020617', '#312E81', '#7C3AED', '#06B6D4', '#F0FDFA'],
  luxeBlack: ['#050509', '#111827', '#3F3F46', '#D97706', '#FEF3C7'],
  fresh: ['#052E16', '#15803D', '#84CC16', '#FDE047', '#F7FEE7'],
  candy: ['#431407', '#BE185D', '#F97316', '#F9A8D4', '#FFF7ED'],
  sunset: ['#2E1065', '#C2410C', '#F97316', '#FACC15', '#FFF7ED']
};

function row(id, title, subtitle, category, subcategory, label, motif, paletteKey, accent, preset, tags = []) {
  return {
    id,
    title,
    subtitle,
    category,
    subcategory,
    label,
    motif,
    palette: palettes[paletteKey],
    accent,
    preset,
    tags
  };
}

const specs = [
  row('wow_haldi_sunlit_marigold', 'Sunlit Haldi', 'Marigold lights and turmeric joy', 'wedding', 'haldi', 'Wedding', 'haldi', 'turmeric', '#FDE047', 'mandap3d', ['haldi', 'marigold']),
  row('wow_haldi_lotus_turmeric', 'Lotus Haldi', 'A glowing yellow ceremony invite', 'wedding', 'haldi', 'Wedding', 'haldi', 'saffron', '#FDE68A', 'confetti3d', ['haldi', 'lotus']),
  row('wow_mehndi_emerald_henna', 'Emerald Mehndi', 'Henna hands under jewel lanterns', 'wedding', 'mehndi', 'Wedding', 'mehndi', 'emerald', '#BBF7D0', 'rangoli3d', ['mehndi', 'henna']),
  row('wow_mehndi_lantern_courtyard', 'Lantern Mehndi', 'A courtyard full of music and color', 'wedding', 'mehndi', 'Wedding', 'mehndi', 'peacock', '#FDE68A', 'stage3d', ['mehndi', 'lantern']),
  row('wow_sangeet_neon_dhol', 'Neon Sangeet', 'Dhol beats, spotlights and dance', 'wedding', 'sangeet', 'Wedding', 'sangeet', 'violet', '#FDE047', 'stage3d', ['sangeet', 'dhol']),
  row('wow_sangeet_golden_stage', 'Golden Sangeet', 'A stage made for family energy', 'wedding', 'sangeet', 'Wedding', 'sangeet', 'nightGold', '#FDE68A', 'stage3d', ['sangeet', 'stage']),
  row('wow_royal_mandap_ruby', 'Royal Mandap', 'A regal wedding invitation', 'wedding', 'wedding_invite', 'Wedding', 'mandap', 'ruby', '#FDE68A', 'mandap3d', ['mandap', 'royal']),
  row('wow_floral_mandap_blush', 'Floral Mandap', 'Soft blooms and sacred vows', 'wedding', 'wedding_invite', 'Wedding', 'mandap', 'rose', '#FBCFE8', 'mandap3d', ['floral', 'mandap']),
  row('wow_reception_black_gold', 'Black Gold Reception', 'Dinner, blessings and luxury lights', 'wedding', 'reception', 'Wedding', 'reception', 'luxeBlack', '#FDE68A', 'luxury3d', ['reception', 'black gold']),
  row('wow_engagement_ring_aurora', 'Aurora Engagement', 'Two rings in a sky of light', 'wedding', 'engagement', 'Wedding', 'rings', 'royal', '#FDE68A', 'photoOrbit3d', ['engagement', 'rings']),
  row('wow_save_date_starry_lotus', 'Save The Date', 'Lotus stars for a beautiful beginning', 'wedding', 'save_the_date', 'Wedding', 'lotusStars', 'nightGold', '#FDE68A', 'photoOrbit3d', ['save the date']),
  row('wow_bride_entry_canopy', 'Bride Entry', 'A floral walk into forever', 'wedding', 'bride_entry', 'Wedding', 'canopy', 'rose', '#FBCFE8', 'stage3d', ['bride entry']),
  row('wow_baraat_punjabi_dhol', 'Baraat Welcome', 'Punjabi dhol, lights and royal energy', 'wedding', 'punjabi', 'Punjabi', 'dhol', 'saffron', '#FDE68A', 'confetti3d', ['punjabi', 'baraat']),
  row('wow_south_indian_temple_gold', 'Muhurtham Gold', 'Temple bells, silk and sacred vows', 'wedding', 'south_indian', 'South Indian', 'temple', 'saffron', '#FDE68A', 'mandap3d', ['south indian', 'muhurtham']),
  row('wow_bengali_alpana_luxe', 'Bengali Wedding', 'Alpana, red gold and blessings', 'wedding', 'bengali', 'Bengali', 'alpana', 'ruby', '#FDE68A', 'rangoli3d', ['bengali', 'alpana']),
  row('wow_gujarati_garba_neon', 'Garba Wedding', 'Dandiya lights and wedding joy', 'wedding', 'west_indian', 'Gujarati', 'garba', 'violet', '#FDE047', 'rangoli3d', ['gujarati', 'garba']),
  row('wow_marathi_pearl_halad', 'Pearl Halad', 'A sweet Marathi wedding moment', 'wedding', 'marathi', 'Marathi', 'pearls', 'turmeric', '#FDE68A', 'photoOrbit3d', ['marathi', 'halad']),
  row('wow_nikah_moonlit_lantern', 'Moonlit Nikah', 'Duas, lanterns and family blessings', 'wedding', 'nikah', 'Nikah', 'crescent', 'emerald', '#FDE68A', 'photoOrbit3d', ['nikah', 'crescent']),
  row('wow_christian_chapel_bloom', 'Chapel Blooms', 'Vows, flowers and graceful light', 'wedding', 'christian', 'Christian', 'chapel', 'rose', '#FBCFE8', 'spotlight', ['christian wedding']),
  row('wow_destination_beach_pheras', 'Beach Pheras', 'Destination vows by golden water', 'wedding', 'destination', 'Wedding', 'beach', 'ocean', '#FDE68A', 'photoOrbit3d', ['destination wedding']),
  row('wow_cocktail_rooftop_luxe', 'Rooftop Cocktail', 'Dress sharp, dance late', 'wedding', 'cocktail', 'Wedding', 'cocktail', 'cyber', '#C4B5FD', 'spotlight', ['cocktail']),
  row('wow_wedding_thank_you_roses', 'Wedding Thank You', 'For your love, blessings and presence', 'wedding', 'thank_you', 'Wedding', 'floral', 'rose', '#FBCFE8', 'photoOrbit3d', ['thank you']),
  row('wow_couple_photo_palace', 'Palace Couple Card', 'A premium frame for the couple', 'wedding', 'couple_photo', 'Wedding', 'photoFrame', 'royal', '#FDE68A', 'photoOrbit3d', ['couple photo']),
  row('wow_rsvp_liquid_glass', 'RSVP Glass Card', 'Modern RSVP with quiet luxury', 'wedding', 'rsvp', 'Wedding', 'glass', 'corporateBlue', '#BAE6FD', 'photoOrbit3d', ['rsvp', 'liquid glass']),
  row('wow_reception_champagne', 'Champagne Reception', 'An elegant evening celebration', 'wedding', 'reception', 'Wedding', 'champagne', 'nightGold', '#FDE68A', 'spotlight', ['reception']),
  row('wow_haldi_poolside_modern', 'Poolside Haldi', 'A modern yellow celebration', 'wedding', 'haldi', 'Wedding', 'haldi', 'ocean', '#FDE047', 'confetti3d', ['haldi', 'modern']),
  row('wow_mehndi_peacock_jewel', 'Peacock Mehndi', 'Jewel tones and henna details', 'wedding', 'mehndi', 'Wedding', 'peacock', 'peacock', '#38BDF8', 'rangoli3d', ['mehndi', 'peacock']),
  row('wow_sangeet_bollywood_lights', 'Bollywood Sangeet', 'A dance floor full of cinema lights', 'wedding', 'sangeet', 'Wedding', 'sangeet', 'ruby', '#FDE047', 'stage3d', ['sangeet', 'bollywood']),
  row('wow_varnamala_floral_shower', 'Varmala Shower', 'Flowers, smiles and sacred moments', 'wedding', 'varmala', 'Wedding', 'canopy', 'saffron', '#FDE68A', 'confetti3d', ['varmala']),
  row('wow_wedding_itinerary_multi_event', 'Wedding Itinerary', 'Haldi, Mehndi, Sangeet and Wedding', 'wedding', 'itinerary', 'Wedding', 'itinerary', 'royal', '#FDE68A', 'photoOrbit3d', ['multi event']),

  row('wow_diwali_palace_many_diyas', 'Palace Diwali', 'Many diyas and golden blessings', 'festival', 'diwali', 'Diwali', 'diwali', 'nightGold', '#FDE68A', 'fireworks3d', ['diwali', 'diyas']),
  row('wow_diwali_cosmic_rangoli', 'Cosmic Rangoli', 'A festival of lights in color', 'festival', 'diwali', 'Diwali', 'rangoli', 'violet', '#FDE047', 'rangoli3d', ['diwali', 'rangoli']),
  row('wow_diwali_lakshmi_lotus_gold', 'Lakshmi Lotus', 'Lotus light and festive grace', 'festival', 'diwali', 'Diwali', 'lotusStars', 'saffron', '#FDE68A', 'mandap3d', ['diwali', 'lakshmi']),
  row('wow_holi_color_cloud', 'Holi Color Cloud', 'Gulal clouds and happy energy', 'festival', 'holi', 'Holi', 'holi', 'candy', '#FDE047', 'confetti3d', ['holi', 'gulal']),
  row('wow_holi_rang_mahal', 'Rang Mahal Holi', 'A royal palace painted in color', 'festival', 'holi', 'Holi', 'holi', 'violet', '#FDE047', 'confetti3d', ['holi', 'rang']),
  row('wow_holi_pool_party', 'Holi Pool Party', 'Splash, music and bright color', 'festival', 'holi', 'Holi', 'pool', 'ocean', '#FDE047', 'stage3d', ['holi', 'pool party']),
  row('wow_eid_pearl_crescent', 'Pearl Eid', 'Moonlight, pearls and warm wishes', 'festival', 'eid', 'Eid', 'crescent', 'emerald', '#FDE68A', 'photoOrbit3d', ['eid', 'crescent']),
  row('wow_eid_lantern_dawat', 'Eid Daawat', 'Lanterns, dinner and family joy', 'festival', 'eid', 'Eid', 'lanterns', 'nightGold', '#FDE68A', 'stage3d', ['eid', 'daawat']),
  row('wow_ramadan_iftar_moon', 'Iftar Evening', 'A moonlit invitation to gather', 'festival', 'ramadan', 'Ramadan', 'crescent', 'corporateBlue', '#BAE6FD', 'photoOrbit3d', ['ramadan', 'iftar']),
  row('wow_navratri_garba_arena', 'Garba Arena', 'Nine nights of rhythm and light', 'festival', 'navratri', 'Navratri', 'garba', 'violet', '#FDE047', 'stage3d', ['navratri', 'garba']),
  row('wow_navratri_mata_aarti', 'Mata Aarti', 'Devotion, lamps and festive power', 'festival', 'navratri', 'Navratri', 'deityStage', 'ruby', '#FDE68A', 'mandap3d', ['navratri', 'aarti']),
  row('wow_dandiya_neon_night', 'Dandiya Neon', 'Colorful sticks and night lights', 'festival', 'navratri', 'Navratri', 'garba', 'cyber', '#FDE047', 'stage3d', ['dandiya']),
  row('wow_ganesh_gold_pandal', 'Golden Ganesh', 'Bappa blessings on a glowing stage', 'festival', 'ganesh_chaturthi', 'Ganesh', 'ganesh', 'saffron', '#FDE68A', 'mandap3d', ['ganesh', 'bappa']),
  row('wow_ganesh_modak_blessing', 'Modak Blessings', 'Sweet beginnings with Bappa', 'festival', 'ganesh_chaturthi', 'Ganesh', 'ganesh', 'turmeric', '#FDE047', 'photoOrbit3d', ['modak']),
  row('wow_durga_cinematic_pandal', 'Durga Pandal', 'Cinematic shakti and festive light', 'festival', 'durga_puja', 'Durga Puja', 'deityStage', 'ruby', '#FDBA74', 'stage3d', ['durga puja']),
  row('wow_durga_dhunuchi_flame', 'Dhunuchi Night', 'Flame, rhythm and celebration', 'festival', 'durga_puja', 'Durga Puja', 'deityStage', 'saffron', '#FDE68A', 'stage3d', ['dhunuchi']),
  row('wow_rakhi_jewel_thread', 'Jewel Rakhi', 'A royal thread of love', 'festival', 'raksha_bandhan', 'Rakhi', 'rakhi', 'rose', '#FBCFE8', 'photoOrbit3d', ['rakhi']),
  row('wow_rakhi_sibling_photo', 'Sibling Rakhi', 'A warm photo card for family', 'festival', 'raksha_bandhan', 'Rakhi', 'photoFrame', 'candy', '#FBCFE8', 'photoOrbit3d', ['rakhi', 'photo']),
  row('wow_pongal_harvest_pot', 'Harvest Pongal', 'Sugarcane, sunlight and abundance', 'festival', 'pongal_sankranti', 'Pongal', 'harvest', 'fresh', '#FDE68A', 'rangoli3d', ['pongal']),
  row('wow_onam_pookalam_luxe', 'Onam Pookalam', 'A floral harvest celebration', 'festival', 'onam', 'Onam', 'rangoli', 'fresh', '#FDE68A', 'rangoli3d', ['onam', 'pookalam']),
  row('wow_janmashtami_peacock_flute', 'Janmashtami', 'Peacock feathers and flute music', 'festival', 'janmashtami', 'Janmashtami', 'peacock', 'peacock', '#38BDF8', 'photoOrbit3d', ['janmashtami']),
  row('wow_independence_tricolor_light', 'Independence Day', 'A cinematic tribute to India', 'festival', 'national', 'National', 'tricolor', 'tricolor', '#0A3D91', 'photoOrbit3d', ['independence day']),
  row('wow_republic_ashoka_pride', 'Republic Day', 'Ashoka pride and national light', 'festival', 'national', 'National', 'tricolor', 'tricolor', '#0A3D91', 'photoOrbit3d', ['republic day']),
  row('wow_christmas_luxury_lights', 'Christmas Lights', 'A luxury festive greeting', 'festival', 'christmas_new_year', 'Christmas', 'christmas', 'christmas', '#FDE68A', 'fireworks3d', ['christmas']),
  row('wow_newyear_midnight_fireworks', 'Midnight New Year', 'Fireworks, countdown and sparkle', 'festival', 'christmas_new_year', 'New Year', 'fireworks', 'luxeBlack', '#FDE68A', 'fireworks3d', ['new year']),
  row('wow_lohri_bonfire_dhol', 'Lohri Bonfire', 'Fire, dhol and harvest joy', 'festival', 'lohri', 'Lohri', 'bonfire', 'saffron', '#FDBA74', 'confetti3d', ['lohri']),
  row('wow_sankranti_kite_sky', 'Kite Sankranti', 'A bright sky full of wishes', 'festival', 'pongal_sankranti', 'Sankranti', 'kites', 'ocean', '#FDE047', 'photoOrbit3d', ['sankranti', 'kites']),
  row('wow_baisakhi_harvest_gold', 'Baisakhi Gold', 'Fields, dhol and golden harvest', 'festival', 'baisakhi', 'Baisakhi', 'harvest', 'fresh', '#FDE68A', 'confetti3d', ['baisakhi']),
  row('wow_karwa_chauth_moon', 'Karwa Chauth', 'Moonlight, love and celebration', 'festival', 'karwa_chauth', 'Karwa Chauth', 'crescent', 'ruby', '#FDE68A', 'photoOrbit3d', ['karwa chauth']),
  row('wow_chhath_sunrise_prayer', 'Chhath Puja', 'Sunrise prayers by the water', 'festival', 'chhath', 'Chhath', 'sunrise', 'sunset', '#FDE68A', 'photoOrbit3d', ['chhath']),
  row('wow_mahashivratri_cosmic', 'Mahashivratri', 'Cosmic blue light and devotion', 'festival', 'mahashivratri', 'Mahashivratri', 'shiv', 'corporateBlue', '#BAE6FD', 'photoOrbit3d', ['shivratri']),
  row('wow_ram_navami_temple', 'Ram Navami', 'Temple light and sacred celebration', 'festival', 'ram_navami', 'Ram Navami', 'temple', 'saffron', '#FDE68A', 'mandap3d', ['ram navami']),
  row('wow_dussehra_ravan_fireworks', 'Happy Dussehra', 'Victory, fireworks and festive fire', 'festival', 'dussehra', 'Dussehra', 'fireworks', 'saffron', '#FDE68A', 'fireworks3d', ['dussehra']),
  row('wow_guru_purnima_light', 'Guru Purnima', 'Gratitude in a circle of light', 'festival', 'guru_purnima', 'Guru Purnima', 'lotusStars', 'nightGold', '#FDE68A', 'photoOrbit3d', ['guru purnima']),
  row('wow_teachers_day_gold', 'Teachers Day', 'A premium gratitude poster', 'festival', 'teachers_day', 'Teachers Day', 'spotlight', 'corporateBlue', '#FDE68A', 'spotlight', ['teachers day']),

  row('wow_birthday_kids_candy_lights', 'Birthday Fun', 'Candy color, balloons and sparkle', 'party', 'birthday_kids', 'Birthday', 'birthday', 'candy', '#F9A8D4', 'luxury3d', ['birthday kids']),
  row('wow_birthday_milestone_black_gold', 'Milestone Birthday', 'Black gold party energy', 'party', 'birthday', 'Birthday', 'birthday', 'luxeBlack', '#FDE68A', 'fireworks3d', ['milestone birthday']),
  row('wow_birthday_princess_castle', 'Princess Birthday', 'A magical pastel party invite', 'party', 'birthday_kids', 'Birthday', 'birthday', 'rose', '#FBCFE8', 'luxury3d', ['princess birthday']),
  row('wow_anniversary_champagne_luxe', 'Anniversary Night', 'Champagne lights and love', 'party', 'anniversary', 'Anniversary', 'champagne', 'nightGold', '#FDE68A', 'spotlight', ['anniversary']),
  row('wow_baby_shower_pastel_clouds', 'Baby Shower', 'Pastel clouds and soft blessings', 'party', 'baby_shower', 'Baby Shower', 'baby', 'ocean', '#BAE6FD', 'luxury3d', ['baby shower']),
  row('wow_naming_ceremony_lotus', 'Naming Ceremony', 'Lotus glow for a new beginning', 'party', 'naming_ceremony', 'Naming', 'lotusStars', 'rose', '#FBCFE8', 'photoOrbit3d', ['naming ceremony']),
  row('wow_housewarming_griha_pravesh', 'Housewarming', 'A glowing griha pravesh invite', 'party', 'housewarming', 'Housewarming', 'house', 'fresh', '#FDE68A', 'mandap3d', ['housewarming']),
  row('wow_kitty_party_glam', 'Kitty Party Glam', 'Gold sparkle and afternoon fun', 'party', 'kitty_party', 'Kitty Party', 'cocktail', 'rose', '#FBCFE8', 'stage3d', ['kitty party']),
  row('wow_farewell_neon_memories', 'Farewell Night', 'Neon memories and one last party', 'party', 'farewell', 'Farewell', 'spotlight', 'cyber', '#67E8F9', 'stage3d', ['farewell']),
  row('wow_graduation_spotlight', 'Graduation Party', 'A bright stage for achievement', 'party', 'graduation', 'Graduation', 'spotlight', 'corporateBlue', '#FDE68A', 'spotlight', ['graduation']),
  row('wow_pool_party_tropical', 'Pool Party', 'Tropical color and summer light', 'party', 'pool_party', 'Party', 'pool', 'ocean', '#FDE047', 'confetti3d', ['pool party']),
  row('wow_music_night_stage', 'Music Night', 'Live lights, beats and energy', 'party', 'music_night', 'Party', 'sangeet', 'violet', '#FDE047', 'stage3d', ['music night']),
  row('wow_dinner_party_candlelight', 'Dinner Party', 'Warm candlelight and good company', 'party', 'dinner_party', 'Party', 'diwali', 'nightGold', '#FDE68A', 'spotlight', ['dinner party']),
  row('wow_family_reunion_photo', 'Family Reunion', 'A photo-first card for memories', 'party', 'family_reunion', 'Family', 'photoFrame', 'fresh', '#FDE68A', 'photoOrbit3d', ['family reunion']),
  row('wow_bridal_shower_blush', 'Bridal Shower', 'Blush florals and celebration', 'party', 'bridal_shower', 'Party', 'floral', 'rose', '#FBCFE8', 'photoOrbit3d', ['bridal shower']),

  row('wow_webinar_blue_glass', 'Premium Webinar', 'A clean digital event poster', 'corporate', 'webinar', 'Corporate', 'webinar', 'corporateBlue', '#BAE6FD', 'luxury3d', ['webinar']),
  row('wow_seminar_premium_stage', 'Leadership Seminar', 'A premium stage for ideas', 'corporate', 'seminar', 'Corporate', 'stage', 'luxeBlack', '#FDE68A', 'spotlight', ['seminar']),
  row('wow_workshop_neon_grid', 'Creative Workshop', 'Hands-on learning with neon energy', 'corporate', 'workshop', 'Corporate', 'webinar', 'cyber', '#67E8F9', 'stage3d', ['workshop']),
  row('wow_product_launch_orbit', 'Product Launch', 'A cinematic reveal for your brand', 'business', 'product_launch', 'Business', 'product', 'cyber', '#67E8F9', 'product3d', ['product launch']),
  row('wow_grand_opening_ribbon', 'Grand Opening', 'Ribbon lights and launch energy', 'business', 'grand_opening', 'Business', 'ribbon', 'saffron', '#FDE68A', 'luxury3d', ['grand opening']),
  row('wow_sale_megadeal_burst', 'Mega Sale', 'Bright offers that stop the scroll', 'business', 'sale', 'Business', 'sale', 'ruby', '#FDE047', 'luxury3d', ['sale', 'offer']),
  row('wow_awards_night_trophy', 'Awards Night', 'A golden celebration of excellence', 'corporate', 'awards', 'Corporate', 'trophy', 'luxeBlack', '#FDE68A', 'luxury3d', ['awards']),
  row('wow_hiring_spotlight', 'We Are Hiring', 'A premium recruitment announcement', 'business', 'hiring', 'Business', 'spotlight', 'corporateBlue', '#BAE6FD', 'stage3d', ['hiring']),
  row('wow_conference_future_city', 'Future Conference', 'A city of ideas and innovation', 'corporate', 'conference', 'Corporate', 'city', 'corporateBlue', '#67E8F9', 'stage3d', ['conference']),
  row('wow_expo_booth_lights', 'Expo Showcase', 'Spotlight your booth and brand', 'corporate', 'expo', 'Corporate', 'stage', 'violet', '#FDE047', 'stage3d', ['expo']),
  row('wow_real_estate_luxury_openhouse', 'Luxury Open House', 'Premium property showcase', 'business', 'real_estate', 'Business', 'house', 'nightGold', '#FDE68A', 'photoOrbit3d', ['real estate']),
  row('wow_restaurant_food_festival', 'Food Festival', 'Flavor, lights and special offers', 'business', 'restaurant', 'Business', 'harvest', 'saffron', '#FDE68A', 'confetti3d', ['restaurant']),
  row('wow_salon_beauty_luxe', 'Beauty Studio', 'A luxe poster for your salon', 'business', 'salon', 'Business', 'floral', 'rose', '#FBCFE8', 'photoOrbit3d', ['salon', 'beauty']),
  row('wow_clinic_healthcare_trust', 'Health Camp', 'Clean, trusted healthcare outreach', 'business', 'clinic', 'Business', 'webinar', 'fresh', '#A7F3D0', 'photoOrbit3d', ['clinic', 'healthcare']),
  row('wow_gym_fitness_energy', 'Fitness Challenge', 'High-energy gym promotion', 'business', 'gym', 'Business', 'spotlight', 'ruby', '#FDE047', 'stage3d', ['gym', 'fitness']),
  row('wow_coaching_masterclass', 'Masterclass', 'A premium learning announcement', 'business', 'coaching', 'Business', 'webinar', 'corporateBlue', '#FDE68A', 'photoOrbit3d', ['coaching']),
  row('wow_finance_growth_summit', 'Growth Summit', 'Finance insights in a premium frame', 'corporate', 'finance', 'Corporate', 'growth', 'fresh', '#A7F3D0', 'stage3d', ['finance']),
  row('wow_tech_ai_event', 'AI Tech Event', 'Future-focused launch design', 'corporate', 'tech', 'Corporate', 'product', 'cyber', '#67E8F9', 'product3d', ['tech', 'ai']),
  row('wow_fashion_show_runway', 'Fashion Runway', 'Spotlights, style and bold color', 'business', 'fashion', 'Business', 'stage', 'luxeBlack', '#FBCFE8', 'spotlight', ['fashion show']),
  row('wow_travel_deal_sunset', 'Travel Deal', 'Sunset offers for dream trips', 'business', 'travel', 'Business', 'beach', 'sunset', '#FDE68A', 'luxury3d', ['travel'])
];

function esc(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function hash(value) {
  let out = 0;
  for (let i = 0; i < value.length; i++) out = (out * 31 + value.charCodeAt(i)) >>> 0;
  return out;
}

function defs(spec) {
  const [a, b, c, d, e] = spec.palette;
  return `
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${a}"/>
      <stop offset="30%" stop-color="${b}"/>
      <stop offset="62%" stop-color="${c}"/>
      <stop offset="86%" stop-color="${d}"/>
      <stop offset="100%" stop-color="${e}"/>
    </linearGradient>
    <radialGradient id="centerGlow" cx="50%" cy="48%" r="62%">
      <stop offset="0%" stop-color="${spec.accent}" stop-opacity="0.55"/>
      <stop offset="46%" stop-color="${spec.accent}" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="${spec.accent}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="line" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="${spec.accent}" stop-opacity="0"/>
      <stop offset="50%" stop-color="${spec.accent}" stop-opacity="0.92"/>
      <stop offset="100%" stop-color="${spec.accent}" stop-opacity="0"/>
    </linearGradient>
    <filter id="softGlow" x="-80%" y="-80%" width="260%" height="260%">
      <feGaussianBlur stdDeviation="9" result="blur"/>
      <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="bigGlow" x="-100%" y="-100%" width="300%" height="300%">
      <feGaussianBlur stdDeviation="24"/>
    </filter>
    <filter id="shadow" x="-40%" y="-40%" width="180%" height="180%">
      <feDropShadow dx="0" dy="24" stdDeviation="18" flood-color="#000000" flood-opacity="0.42"/>
    </filter>
    <pattern id="grain" width="54" height="54" patternUnits="userSpaceOnUse">
      <circle cx="12" cy="14" r="1.8" fill="#FFFFFF" opacity="0.08"/>
      <circle cx="42" cy="36" r="1.4" fill="${spec.accent}" opacity="0.13"/>
    </pattern>
  </defs>`;
}

function sparkleField(seed) {
  let out = '<g>';
  for (let i = 0; i < 112; i++) {
    const x = 28 + ((seed + i * 73) % 1024);
    const y = 36 + ((seed * 3 + i * 109) % 790);
    const r = 1.2 + ((seed + i) % 7) * 0.9;
    out += `<circle cx="${x}" cy="${y}" r="${r.toFixed(1)}" fill="#FFFFFF" opacity="${(0.06 + (i % 7) * 0.026).toFixed(2)}"/>`;
  }
  return `${out}</g>`;
}

function ambient(seed, spec) {
  const colors = [spec.palette[2], spec.palette[3], spec.accent, '#FFFFFF'];
  let out = '<g filter="url(#bigGlow)">';
  for (let i = 0; i < 10; i++) {
    const x = 90 + ((seed * 17 + i * 149) % 900);
    const y = 130 + ((seed * 23 + i * 97) % 650);
    const r = 70 + ((seed + i * 31) % 150);
    out += `<circle cx="${x}" cy="${y}" r="${r}" fill="${colors[i % colors.length]}" opacity="${(0.08 + (i % 4) * 0.035).toFixed(2)}"/>`;
  }
  return `${out}</g>`;
}

function beam(x, target, color, opacity = 0.13) {
  return `<path d="M${x} 95 L${target - 145} 830 L${target + 145} 830 Z" fill="${color}" opacity="${opacity}"/>`;
}

function flower(x, y, scale, fill, center = '#FFF7AD') {
  return `<g transform="translate(${x} ${y}) scale(${scale})" filter="url(#softGlow)">
    ${Array.from({ length: 9 }, (_, i) => `<ellipse cx="0" cy="-24" rx="12" ry="26" fill="${fill}" opacity="0.72" transform="rotate(${i * 40})"/>`).join('')}
    <circle cx="0" cy="0" r="13" fill="${center}" opacity="0.92"/>
  </g>`;
}

function garland(y, colorA, colorB, count = 11) {
  let out = `<g><path d="M110 ${y - 34} C320 ${y + 38} 760 ${y + 38} 970 ${y - 34}" fill="none" stroke="#FDE68A" stroke-width="8" opacity="0.4"/>`;
  for (let i = 0; i < count; i++) {
    const t = i / Math.max(1, count - 1);
    out += flower(125 + t * 830, y + Math.sin(t * Math.PI) * 52, 0.72, i % 2 ? colorA : colorB);
  }
  return `${out}</g>`;
}

function mandala(cx, cy, scale, accent) {
  let out = `<g transform="translate(${cx} ${cy}) scale(${scale})" filter="url(#softGlow)">`;
  const colors = [accent, '#FFFFFF', '#F97316', '#E11D48', '#22C55E', '#38BDF8', '#FDE047'];
  for (let ring = 0; ring < 5; ring++) {
    const count = 12 + ring * 8;
    const radius = 35 + ring * 39;
    for (let i = 0; i < count; i++) {
      out += `<ellipse cx="0" cy="${-radius}" rx="${10 + ring * 3}" ry="${30 + ring * 5}" fill="${colors[(i + ring) % colors.length]}" opacity="${0.2 + ring * 0.035}" transform="rotate(${(360 / count) * i + ring * 7})"/>`;
    }
  }
  return `${out}<circle cx="0" cy="0" r="34" fill="${accent}" opacity="0.9"/><circle cx="0" cy="0" r="13" fill="#FFFFFF" opacity="0.76"/></g>`;
}

function diya(x, y, scale, accent) {
  return `<g transform="translate(${x} ${y}) scale(${scale})" filter="url(#softGlow)">
    <ellipse cx="0" cy="42" rx="76" ry="22" fill="#000000" opacity="0.26"/>
    <path d="M-82 16 C-44 66 44 66 82 16 C40 42 -40 42 -82 16Z" fill="${accent}" opacity="0.9"/>
    <path d="M0 -72 C42 -26 17 26 0 42 C-20 18 -36 -25 0 -72Z" fill="#FFF7AD"/>
    <path d="M0 -42 C20 -16 10 15 0 29 C-12 10 -20 -16 0 -42Z" fill="#F97316"/>
  </g>`;
}

function lantern(x, y, scale, accent) {
  return `<g transform="translate(${x} ${y}) scale(${scale})" filter="url(#softGlow)">
    <line x1="0" y1="-92" x2="0" y2="-35" stroke="${accent}" stroke-width="5" opacity="0.58"/>
    <rect x="-38" y="-35" width="76" height="112" rx="27" fill="${accent}" opacity="0.22" stroke="#FFFFFF" stroke-opacity="0.26" stroke-width="4"/>
    <path d="M-20 -12 Q0 -38 20 -12 V48 Q0 70 -20 48Z" fill="#FFF7AD" opacity="0.72"/>
  </g>`;
}

function dhol(x, y, scale, accent, rotate = -12) {
  return `<g transform="translate(${x} ${y}) rotate(${rotate}) scale(${scale})" filter="url(#softGlow)">
    <ellipse cx="-82" cy="0" rx="24" ry="72" fill="#FFFFFF" opacity="0.35"/>
    <rect x="-82" y="-72" width="164" height="144" rx="38" fill="${accent}" opacity="0.5"/>
    <ellipse cx="82" cy="0" rx="24" ry="72" fill="#FFFFFF" opacity="0.35"/>
    <path d="M-55 -60 L55 60 M55 -60 L-55 60" stroke="#4C0519" stroke-width="10" opacity="0.5"/>
  </g>`;
}

function firework(cx, cy, radius, color) {
  let out = '<g filter="url(#softGlow)">';
  for (let i = 0; i < 30; i++) {
    const a = Math.PI * 2 * i / 30;
    out += `<line x1="${(cx + Math.cos(a) * radius * 0.2).toFixed(1)}" y1="${(cy + Math.sin(a) * radius * 0.2).toFixed(1)}" x2="${(cx + Math.cos(a) * radius).toFixed(1)}" y2="${(cy + Math.sin(a) * radius).toFixed(1)}" stroke="${color}" stroke-width="${3 + (i % 3)}" stroke-linecap="round" opacity="${0.28 + (i % 4) * 0.12}"/>`;
  }
  return `${out}<circle cx="${cx}" cy="${cy}" r="8" fill="${color}"/></g>`;
}

function arch(x, y, w, h, color, opacity = 0.15) {
  return `<path d="M${x} ${y + h} V${y + h * 0.34} Q${x + w / 2} ${y - h * 0.13} ${x + w} ${y + h * 0.34} V${y + h} Z" fill="${color}" opacity="${opacity}"/>`;
}

function rings(accent) {
  return `<g filter="url(#softGlow)">
    <circle cx="485" cy="615" r="150" fill="none" stroke="${accent}" stroke-width="24" opacity="0.56"/>
    <circle cx="610" cy="615" r="150" fill="none" stroke="#FFFFFF" stroke-width="18" opacity="0.28"/>
    <path d="M485 450 L525 390 L565 450" fill="${accent}" opacity="0.7"/>
    ${mandala(540, 670, 0.48, accent)}
  </g>`;
}

function temple(accent) {
  return `<g filter="url(#shadow)" opacity="0.92">
    <path d="M260 720 H820 V790 H260Z" fill="#FFFFFF" opacity="0.12"/>
    <path d="M300 720 H780 L742 632 H338Z" fill="${accent}" opacity="0.22"/>
    <path d="M350 632 H730 L688 542 H392Z" fill="#FFFFFF" opacity="0.13"/>
    <path d="M405 542 H675 L632 455 H448Z" fill="${accent}" opacity="0.18"/>
    <path d="M462 455 H618 L540 320Z" fill="#FFFFFF" opacity="0.13"/>
    ${Array.from({ length: 7 }, (_, i) => `<rect x="${334 + i * 62}" y="662" width="28" height="58" rx="12" fill="#000000" opacity="0.23"/>`).join('')}
  </g>`;
}

function photoFrame(accent) {
  return `<g filter="url(#shadow)">
    <rect x="325" y="390" width="430" height="360" rx="42" fill="#FFFFFF" opacity="0.12" stroke="${accent}" stroke-width="12" stroke-opacity="0.55"/>
    <circle cx="540" cy="535" r="112" fill="#FFFFFF" opacity="0.16"/>
    <path d="M380 725 C470 610 610 610 700 725" fill="${accent}" opacity="0.18"/>
    <text x="540" y="775" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" fill="#FFFFFF" opacity="0.7">Photo Slot Ready</text>
  </g>`;
}

function motif(spec) {
  const a = spec.accent;
  switch (spec.motif) {
    case 'haldi':
      return `${beam(150, 360, '#FDE047', 0.13)}${beam(930, 710, '#FFFFFF', 0.08)}${garland(375, '#F97316', '#FDE047', 13)}<ellipse cx="540" cy="690" rx="176" ry="48" fill="#FFF7AD" opacity="0.45" filter="url(#softGlow)"/><path d="M365 675 C420 785 660 785 715 675 C640 725 440 725 365 675Z" fill="${a}" opacity="0.72" filter="url(#softGlow)"/>${mandala(540, 630, 0.5, a)}${diya(170, 805, 0.55, a)}${diya(910, 805, 0.55, a)}`;
    case 'mehndi':
      return `${garland(382, '#22C55E', '#BBF7D0', 12)}${arch(150, 430, 780, 350, '#FFFFFF', 0.1)}${mandala(540, 665, 0.92, a)}<path d="M250 700 C180 585 250 455 350 505 C450 555 400 735 300 760Z" fill="#FFFFFF" opacity="0.13"/><path d="M830 700 C900 585 830 455 730 505 C630 555 680 735 780 760Z" fill="#FFFFFF" opacity="0.13"/>`;
    case 'sangeet':
      return `${beam(105, 400, a, 0.18)}${beam(540, 540, '#FFFFFF', 0.1)}${beam(980, 700, '#F472B6', 0.16)}<ellipse cx="540" cy="760" rx="405" ry="82" fill="#000000" opacity="0.25"/>${dhol(330, 665, 0.78, a)}${dhol(750, 665, 0.78, '#F97316', 12)}${firework(540, 315, 90, a)}`;
    case 'mandap':
      return `${arch(115, 330, 850, 470, a, 0.12)}<g filter="url(#shadow)"><path d="M225 590 Q540 330 855 590" fill="none" stroke="${a}" stroke-width="26" opacity="0.58"/><path d="M270 590 Q540 385 810 590" fill="none" stroke="#FFFFFF" stroke-width="8" opacity="0.22"/><path d="M275 590 V800 M805 590 V800 M215 800 H865" stroke="${a}" stroke-width="18" opacity="0.5"/></g>${garland(555, '#F97316', '#FDE047', 9)}${mandala(540, 690, 0.58, a)}${diya(170, 805, 0.52, a)}${diya(910, 805, 0.52, a)}`;
    case 'reception':
    case 'champagne':
      return `${beam(120, 390, a, 0.17)}${beam(540, 540, '#FFFFFF', 0.11)}${beam(960, 700, a, 0.17)}<ellipse cx="540" cy="742" rx="375" ry="80" fill="${a}" opacity="0.16"/><path d="M420 715 L500 520 L580 715 Z M600 715 L680 520 L760 715 Z" fill="#FFFFFF" opacity="0.16"/><path d="M500 520 H610 M680 520 H790" stroke="${a}" stroke-width="10" opacity="0.42"/>`;
    case 'rings':
      return rings(a);
    case 'lotusStars':
      return `${firework(210, 270, 76, a)}${firework(865, 260, 92, '#FFFFFF')}${mandala(540, 650, 1.05, a)}${diya(540, 820, 0.68, a)}`;
    case 'canopy':
      return `${arch(165, 345, 750, 420, '#FFFFFF', 0.1)}${garland(380, '#F9A8D4', a, 12)}<path d="M360 760 Q540 485 720 760" fill="none" stroke="${a}" stroke-width="18" opacity="0.42"/>${mandala(540, 705, 0.54, a)}`;
    case 'dhol':
      return `${dhol(300, 650, 0.92, a)}${dhol(780, 650, 0.92, '#F97316', 13)}${garland(380, '#F97316', '#FDE047', 10)}${firework(540, 280, 98, a)}`;
    case 'temple':
      return `${temple(a)}${garland(380, '#F97316', '#FDE047', 11)}${diya(540, 820, 0.7, a)}`;
    case 'alpana':
    case 'rangoli':
      return `${mandala(540, 645, 1.25, a)}<circle cx="540" cy="645" r="265" fill="none" stroke="${a}" stroke-width="10" stroke-dasharray="20 18" opacity="0.36"/>`;
    case 'garba':
      return `${mandala(540, 660, 1, a)}<line x1="300" y1="350" x2="790" y2="770" stroke="#FDE68A" stroke-width="20" stroke-linecap="round" opacity="0.74"/><line x1="785" y1="350" x2="300" y2="770" stroke="#F97316" stroke-width="20" stroke-linecap="round" opacity="0.74"/>`;
    case 'pearls':
      return `<path d="M310 365 C410 430 670 430 770 365" fill="none" stroke="${a}" stroke-width="10" opacity="0.5"/>${Array.from({ length: 15 }, (_, i) => `<circle cx="${300 + i * 35}" cy="${365 + Math.sin(i / 2) * 34}" r="12" fill="#FFFFFF" opacity="0.56"/>`).join('')}${mandala(540, 660, 0.86, a)}${diya(540, 820, 0.65, a)}`;
    case 'crescent':
      return `${lantern(190, 300, 0.84, a)}${lantern(890, 300, 0.84, a)}<circle cx="730" cy="355" r="132" fill="#FFFFFF" opacity="0.2"/><circle cx="790" cy="325" r="132" fill="#020617" opacity="0.74"/>${arch(165, 520, 750, 260, '#FFFFFF', 0.1)}${mandala(540, 705, 0.62, a)}`;
    case 'chapel':
      return `${arch(295, 360, 490, 430, '#FFFFFF', 0.12)}<path d="M540 430 V680 M455 545 H625" stroke="${a}" stroke-width="16" opacity="0.42"/><circle cx="285" cy="650" r="86" fill="#FBCFE8" opacity="0.16"/><circle cx="795" cy="650" r="86" fill="#FBCFE8" opacity="0.16"/>${mandala(540, 735, 0.54, a)}`;
    case 'beach':
      return `<circle cx="825" cy="305" r="120" fill="${a}" opacity="0.34" filter="url(#softGlow)"/><path d="M0 665 C255 565 595 825 1080 630 V850 H0Z" fill="#67E8F9" opacity="0.18"/><path d="M0 735 C300 620 620 835 1080 675 V850 H0Z" fill="#FFFFFF" opacity="0.18"/><path d="M250 735 C380 620 655 835 822 655" fill="none" stroke="${a}" stroke-width="18" opacity="0.42"/><path d="M175 770 C238 620 232 502 305 405 M305 405 C210 415 170 455 135 525 M305 405 C385 418 432 470 455 545" stroke="#FFFFFF" stroke-width="14" opacity="0.18" fill="none"/><path d="M690 455 L850 405 L780 495 Z" fill="#FFFFFF" opacity="0.2"/><path d="M690 455 L790 465 L760 520" fill="${a}" opacity="0.24"/>${mandala(540, 655, 0.72, a)}`;
    case 'cocktail':
      return `${beam(130, 390, a, 0.16)}${beam(940, 700, '#FFFFFF', 0.09)}<path d="M395 720 L500 505 L605 720 Z" fill="#FFFFFF" opacity="0.16"/><path d="M500 505 H650" stroke="${a}" stroke-width="12" opacity="0.5"/><circle cx="650" cy="505" r="24" fill="#E11D48" opacity="0.75"/>${firework(790, 310, 84, a)}`;
    case 'floral':
      return `${mandala(540, 635, 0.98, a)}<path d="M150 740 C360 600 710 850 930 690" fill="none" stroke="#22C55E" stroke-width="16" opacity="0.24"/>${flower(230, 590, 1.1, '#F9A8D4')}${flower(850, 590, 1.1, a)}`;
    case 'photoFrame':
      return photoFrame(a);
    case 'glass':
    case 'webinar':
      return `<g filter="url(#shadow)"><path d="M286 385 L725 330 L815 690 L360 760Z" fill="#FFFFFF" opacity="0.08" stroke="#FFFFFF" stroke-opacity="0.22" stroke-width="3"/><path d="M330 415 L720 370 L780 655 L380 708Z" fill="${a}" opacity="0.14"/><rect x="365" y="450" width="330" height="46" rx="23" fill="${a}" opacity="0.42"/><rect x="365" y="530" width="250" height="30" rx="15" fill="#FFFFFF" opacity="0.26"/><rect x="365" y="592" width="315" height="30" rx="15" fill="#FFFFFF" opacity="0.16"/><path d="M275 765 H805 L725 825 H355Z" fill="#FFFFFF" opacity="0.11"/><circle cx="738" cy="650" r="72" fill="${a}" opacity="0.24"/></g>${firework(230, 300, 70, a)}${firework(860, 355, 58, '#FFFFFF')}`;
    case 'diwali':
      return `${mandala(540, 620, 1.15, a)}${diya(140, 805, 0.58, a)}${diya(340, 835, 0.5, a)}${diya(540, 850, 0.72, a)}${diya(740, 835, 0.5, a)}${diya(940, 805, 0.58, a)}${lantern(220, 295, 0.72, a)}${lantern(860, 295, 0.72, a)}`;
    case 'holi':
      return `<g filter="url(#softGlow)"><circle cx="220" cy="360" r="135" fill="#FDE047" opacity="0.46"/><circle cx="850" cy="380" r="150" fill="#E11D48" opacity="0.43"/><circle cx="540" cy="660" r="225" fill="#F97316" opacity="0.27"/><circle cx="420" cy="620" r="130" fill="#38BDF8" opacity="0.28"/></g>${mandala(540, 670, 0.82, a)}`;
    case 'pool':
      return `<path d="M0 705 C260 610 580 800 1080 635 V850 H0Z" fill="#67E8F9" opacity="0.2"/><circle cx="245" cy="420" r="110" fill="#FDE047" opacity="0.34"/><path d="M190 690 C360 590 710 820 920 650" fill="none" stroke="#FFFFFF" stroke-width="18" opacity="0.24"/>${mandala(540, 650, 0.7, a)}`;
    case 'lanterns':
      return `${lantern(180, 300, 0.9, a)}${lantern(540, 245, 1.08, a)}${lantern(900, 300, 0.9, a)}${arch(150, 420, 780, 340, '#FFFFFF', 0.1)}${mandala(540, 670, 0.72, a)}`;
    case 'deityStage':
      return `${beam(160, 420, a, 0.17)}${beam(920, 660, '#FFFFFF', 0.09)}<path d="M540 330 V715 M480 440 Q540 275 600 440 M480 440 L380 360 M600 440 L700 360" stroke="${a}" stroke-width="22" fill="none" opacity="0.55"/>${mandala(540, 735, 0.76, a)}`;
    case 'ganesh':
      return `${arch(175, 360, 730, 430, a, 0.13)}<g transform="translate(540 590)" filter="url(#softGlow)"><circle r="155" fill="#FFFFFF" opacity="0.09"/><path d="M-55 -20 C-105 -115 28 -180 88 -96 C142 -20 75 70 12 35 C84 145 -52 150 -12 20 C-42 62 -92 44 -55 -20Z" fill="${a}" opacity="0.58"/></g>${diya(260, 805, 0.55, a)}${diya(820, 805, 0.55, a)}`;
    case 'rakhi':
      return `<path d="M70 600 C295 460 780 720 1010 560" fill="none" stroke="${a}" stroke-width="18" opacity="0.62"/><path d="M70 635 C310 525 760 750 1010 610" fill="none" stroke="#FFFFFF" stroke-width="6" opacity="0.24"/>${mandala(540, 600, 0.85, a)}<path d="M540 680 V845" stroke="${a}" stroke-width="9" opacity="0.68"/><circle cx="540" cy="872" r="35" fill="${a}" opacity="0.62"/>`;
    case 'harvest':
      return `${mandala(540, 640, 1.1, a)}<path d="M0 780 C320 660 650 860 1080 715 V850 H0Z" fill="#FFFFFF" opacity="0.13"/><circle cx="820" cy="315" r="102" fill="${a}" opacity="0.25"/>`;
    case 'peacock':
      return `<g transform="translate(550 610) rotate(-17)" filter="url(#softGlow)"><ellipse cx="0" cy="0" rx="120" ry="275" fill="#22C55E" opacity="0.2"/><ellipse cx="0" cy="-35" rx="75" ry="115" fill="#38BDF8" opacity="0.34"/><ellipse cx="0" cy="-35" rx="38" ry="55" fill="#172554" opacity="0.5"/><path d="M0 250 C-80 420 -180 520 -250 610" stroke="${a}" stroke-width="10" fill="none" opacity="0.5"/></g>${mandala(390, 650, 0.55, a)}`;
    case 'tricolor':
      return `<path d="M0 360 C280 260 560 450 1080 315 V485 C700 590 360 400 0 525Z" fill="#FF9933" opacity="0.62"/><path d="M0 510 C320 420 620 610 1080 465 V625 C720 735 390 545 0 665Z" fill="#FFFFFF" opacity="0.72"/><path d="M0 660 C300 570 620 765 1080 625 V820 C700 905 340 745 0 840Z" fill="#138808" opacity="0.68"/><circle cx="540" cy="590" r="78" fill="none" stroke="#0A3D91" stroke-width="12" opacity="0.65"/>`;
    case 'christmas':
      return `${firework(240, 270, 80, a)}${firework(850, 280, 90, '#FFFFFF')}<path d="M540 330 L390 700 H690Z" fill="#16A34A" opacity="0.32"/><path d="M540 430 L425 720 H655Z" fill="#22C55E" opacity="0.28"/>${Array.from({ length: 9 }, (_, i) => `<circle cx="${420 + i * 30}" cy="${620 - (i % 4) * 45}" r="13" fill="${i % 2 ? a : '#EF4444'}" opacity="0.75"/>`).join('')}`;
    case 'fireworks':
      return `${firework(260, 350, 105, a)}${firework(805, 330, 120, '#FFFFFF')}${firework(540, 610, 155, spec.palette[2])}`;
    case 'bonfire':
      return `${dhol(260, 665, 0.72, a)}${dhol(820, 665, 0.72, '#F97316', 12)}<g filter="url(#softGlow)"><path d="M540 745 C440 640 505 530 540 430 C575 530 640 640 540 745Z" fill="#FDE047" opacity="0.82"/><path d="M540 745 C485 660 525 585 540 520 C575 600 595 660 540 745Z" fill="#F97316" opacity="0.82"/></g>`;
    case 'kites':
      return `${Array.from({ length: 8 }, (_, i) => `<path d="M${160 + i * 110} ${330 + (i % 3) * 70} L${215 + i * 110} ${390 + (i % 3) * 70} L${160 + i * 110} ${450 + (i % 3) * 70} L${105 + i * 110} ${390 + (i % 3) * 70}Z" fill="${i % 2 ? a : '#F97316'}" opacity="0.45"/>`).join('')}<path d="M80 760 C320 540 620 820 1000 560" fill="none" stroke="#FFFFFF" stroke-width="5" opacity="0.25"/>`;
    case 'sunrise':
      return `<circle cx="540" cy="560" r="160" fill="${a}" opacity="0.38" filter="url(#softGlow)"/><path d="M0 725 C250 620 610 820 1080 650 V850 H0Z" fill="#FFFFFF" opacity="0.14"/><path d="M320 730 C430 645 650 645 760 730" fill="none" stroke="${a}" stroke-width="16" opacity="0.42"/>`;
    case 'shiv':
      return `${firework(540, 365, 120, '#BAE6FD')}<path d="M540 470 C470 570 490 705 540 780 C590 705 610 570 540 470Z" fill="${a}" opacity="0.3" filter="url(#softGlow)"/><path d="M390 650 H690 M540 500 V780" stroke="#FFFFFF" stroke-width="18" opacity="0.2"/>`;
    case 'spotlight':
    case 'stage':
      return `${beam(90, 390, a, 0.2)}${beam(540, 540, '#FFFFFF', 0.12)}${beam(990, 700, spec.palette[2], 0.18)}<ellipse cx="540" cy="770" rx="430" ry="92" fill="#000000" opacity="0.30"/><path d="M245 770 L835 770 L760 845 H320Z" fill="${a}" opacity="0.26" filter="url(#softGlow)"/><path d="M320 728 H760 L835 770 H245Z" fill="#FFFFFF" opacity="0.12"/><circle cx="330" cy="690" r="38" fill="#FFFFFF" opacity="0.13"/><circle cx="750" cy="690" r="38" fill="#FFFFFF" opacity="0.13"/>${firework(540, 300, 90, a)}${firework(245, 330, 64, '#FFFFFF')}`;
    case 'birthday':
      return `${firework(245, 305, 86, '#FDE047')}${firework(850, 310, 96, a)}<g filter="url(#shadow)"><ellipse cx="540" cy="745" rx="205" ry="54" fill="#000000" opacity="0.24"/><path d="M365 655 C365 610 715 610 715 655 V755 C715 805 365 805 365 755Z" fill="${a}" opacity="0.64"/><ellipse cx="540" cy="655" rx="175" ry="52" fill="#FFFFFF" opacity="0.3"/><path d="M430 555 C430 520 650 520 650 555 V650 C650 690 430 690 430 650Z" fill="#FFFFFF" opacity="0.18"/><ellipse cx="540" cy="555" rx="110" ry="35" fill="${a}" opacity="0.52"/><path d="M540 455 V535 M492 480 V548 M588 480 V548" stroke="#FFF7AD" stroke-width="13" stroke-linecap="round"/><path d="M540 420 C520 455 560 455 540 420 M492 445 C475 474 510 474 492 445 M588 445 C570 474 606 474 588 445" fill="#F97316" opacity="0.86"/><path d="M405 682 C460 720 620 720 675 682" stroke="#FFFFFF" stroke-width="9" opacity="0.32" fill="none"/></g><g filter="url(#softGlow)"><circle cx="205" cy="505" r="54" fill="#FDE047" opacity="0.42"/><circle cx="875" cy="495" r="60" fill="#F9A8D4" opacity="0.42"/><path d="M205 560 C225 640 270 700 315 750 M875 555 C850 635 810 700 765 750" stroke="#FFFFFF" stroke-width="4" opacity="0.24" fill="none"/></g>`;
    case 'baby':
      return `<g filter="url(#softGlow)"><circle cx="350" cy="570" r="112" fill="#FFFFFF" opacity="0.18"/><circle cx="720" cy="570" r="112" fill="#FFFFFF" opacity="0.18"/><circle cx="545" cy="520" r="132" fill="${a}" opacity="0.14"/><path d="M350 690 C430 565 650 565 730 690" fill="none" stroke="${a}" stroke-width="18" opacity="0.44"/></g><g filter="url(#shadow)"><rect x="392" y="670" width="96" height="96" rx="20" fill="#FFFFFF" opacity="0.16"/><rect x="500" y="635" width="96" height="96" rx="20" fill="${a}" opacity="0.3"/><rect x="608" y="670" width="96" height="96" rx="20" fill="#FFFFFF" opacity="0.16"/><text x="440" y="730" text-anchor="middle" font-family="Arial, sans-serif" font-size="42" font-weight="900" fill="#FFFFFF" opacity="0.72">A</text><text x="548" y="695" text-anchor="middle" font-family="Arial, sans-serif" font-size="42" font-weight="900" fill="#FFFFFF" opacity="0.72">B</text><text x="656" y="730" text-anchor="middle" font-family="Arial, sans-serif" font-size="42" font-weight="900" fill="#FFFFFF" opacity="0.72">C</text></g>${mandala(540, 625, 0.5, a)}`;
    case 'house':
      return `<g filter="url(#shadow)"><path d="M305 610 L540 405 L775 610 V795 H305Z" fill="#FFFFFF" opacity="0.13"/><path d="M540 405 L805 608 L748 638 L540 485 L332 638 L275 608Z" fill="${a}" opacity="0.38"/><path d="M332 638 L540 485 L748 638 V795 H332Z" fill="#FFFFFF" opacity="0.09"/><rect x="480" y="660" width="120" height="135" rx="24" fill="${a}" opacity="0.28"/><rect x="385" y="655" width="74" height="76" rx="16" fill="#FFFFFF" opacity="0.15"/><rect x="625" y="655" width="74" height="76" rx="16" fill="#FFFFFF" opacity="0.15"/><path d="M280 805 H800" stroke="#FFFFFF" stroke-width="12" opacity="0.14"/></g>${diya(540, 835, 0.6, a)}${diya(250, 820, 0.45, a)}${diya(830, 820, 0.45, a)}`;
    case 'product':
      return `<g filter="url(#shadow)"><ellipse cx="540" cy="800" rx="260" ry="64" fill="${a}" opacity="0.16"/><path d="M540 350 L760 475 V705 L540 835 L320 705 V475Z" fill="#FFFFFF" opacity="0.1"/><path d="M540 350 L760 475 L540 600 L320 475Z" fill="${a}" opacity="0.36"/><path d="M320 475 L540 600 V835 L320 705Z" fill="#FFFFFF" opacity="0.12"/><path d="M760 475 L540 600 V835 L760 705Z" fill="#000000" opacity="0.2"/><path d="M540 600 V835 M320 475 V705 M760 475 V705" stroke="#FFFFFF" stroke-width="7" opacity="0.24"/><path d="M242 608 C410 470 670 745 848 560" stroke="#FFFFFF" stroke-width="7" opacity="0.22" fill="none"/><circle cx="850" cy="560" r="22" fill="${a}" opacity="0.56"/></g>${firework(850, 300, 84, a)}`;
    case 'ribbon':
      return `<g filter="url(#shadow)"><path d="M160 505 H920 L862 585 H218Z" fill="${a}" opacity="0.62"/><path d="M218 585 H862 L805 648 H275Z" fill="#FFFFFF" opacity="0.12"/><path d="M540 418 L632 535 L540 652 L448 535Z" fill="#FFFFFF" opacity="0.25" filter="url(#softGlow)"/><path d="M165 505 L245 445 V505 M915 505 L835 445 V505" fill="${a}" opacity="0.35"/></g>${firework(540, 300, 90, a)}${mandala(540, 700, 0.64, a)}`;
    case 'sale':
      return `<g filter="url(#softGlow)"><path d="M540 320 L618 480 L790 452 L672 588 L770 740 L592 680 L456 820 L448 632 L260 575 L442 500Z" fill="${a}" opacity="0.48"/><path d="M365 500 H720 L775 610 L720 720 H365 L305 610Z" fill="#050509" opacity="0.42" stroke="#FFFFFF" stroke-opacity="0.24" stroke-width="4"/><text x="540" y="636" text-anchor="middle" font-family="Arial, sans-serif" font-size="102" font-weight="900" fill="#FFFFFF">SALE</text><circle cx="706" cy="560" r="20" fill="#FFFFFF" opacity="0.5"/></g>${firework(230, 310, 78, a)}${firework(850, 300, 82, '#FFFFFF')}`;
    case 'trophy':
      return `<g filter="url(#softGlow)"><path d="M410 405 H670 V540 C670 650 600 708 540 720 C480 708 410 650 410 540Z" fill="${a}" opacity="0.54"/><path d="M410 450 H320 C320 565 375 630 445 630 M670 450 H760 C760 565 705 630 635 630" stroke="#FFFFFF" stroke-width="22" opacity="0.26" fill="none"/><rect x="486" y="718" width="108" height="85" rx="18" fill="#FFFFFF" opacity="0.17"/><path d="M430 805 H650 L700 850 H380Z" fill="${a}" opacity="0.32"/><path d="M480 455 H600" stroke="#FFFFFF" stroke-width="9" opacity="0.25"/><path d="M540 330 L572 390 L640 402 L590 450 L603 518 L540 486 L477 518 L490 450 L440 402 L508 390Z" fill="#FFFFFF" opacity="0.2"/></g>${firework(250, 310, 72, a)}${firework(830, 330, 82, '#FFFFFF')}`;
    case 'city':
      return `<path d="M160 780 V540 H270 V780 M300 780 V470 H430 V780 M465 780 V570 H575 V780 M610 780 V430 H760 V780 M795 780 V520 H920 V780" fill="#FFFFFF" opacity="0.12"/><path d="M140 780 H940" stroke="${a}" stroke-width="12" opacity="0.45"/>${firework(540, 315, 92, a)}`;
    case 'growth':
      return `<path d="M220 735 H870" stroke="#FFFFFF" stroke-width="8" opacity="0.18"/><path d="M270 700 L430 600 L555 640 L780 430" fill="none" stroke="${a}" stroke-width="24" stroke-linecap="round" opacity="0.65"/><path d="M710 430 H780 V500" fill="none" stroke="${a}" stroke-width="24" stroke-linecap="round" opacity="0.65"/>${mandala(540, 690, 0.5, a)}`;
    case 'itinerary':
      return `<g filter="url(#shadow)">${['Haldi', 'Mehndi', 'Sangeet', 'Wedding'].map((label, i) => `<rect x="${185 + i * 180}" y="${445 + (i % 2) * 58}" width="145" height="190" rx="30" fill="#FFFFFF" opacity="${0.12 + i * 0.02}"/><circle cx="${258 + i * 180}" cy="${500 + (i % 2) * 58}" r="24" fill="${a}" opacity="0.55"/><text x="${258 + i * 180}" y="${610 + (i % 2) * 58}" text-anchor="middle" font-family="Arial, sans-serif" font-size="19" font-weight="800" fill="#FFFFFF" opacity="0.78">${label}</text>`).join('')}</g>${garland(370, '#F97316', '#FDE047', 10)}`;
    default:
      return `${mandala(540, 640, 1, a)}${firework(240, 280, 72, a)}${firework(840, 300, 86, '#FFFFFF')}`;
  }
}

function titleSize(text) {
  if (text.length > 24) return 52;
  if (text.length > 18) return 60;
  return 68;
}

function poster(spec, index) {
  const seed = hash(spec.id);
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  ${defs(spec)}
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect width="${W}" height="${H}" fill="url(#centerGlow)"/>
  ${ambient(seed, spec)}
  <rect width="${W}" height="${H}" fill="url(#grain)" opacity="0.62"/>
  ${sparkleField(seed)}
  <path d="M0 0 H1080 V1080 H0Z" fill="none" stroke="${spec.accent}" stroke-opacity="0.18" stroke-width="24"/>
  <rect x="34" y="34" width="1012" height="808" rx="44" fill="none" stroke="${spec.accent}" stroke-opacity="0.38" stroke-width="5"/>
  <rect x="62" y="62" width="956" height="750" rx="34" fill="none" stroke="#FFFFFF" stroke-opacity="0.14" stroke-width="2"/>
  ${beam(70 + (index % 4) * 48, 330 + (index % 5) * 60, '#FFFFFF', 0.06)}
  ${beam(1010 - (index % 5) * 44, 710 - (index % 4) * 55, spec.accent, 0.08)}
  ${motif(spec)}
  <g filter="url(#shadow)">
    <text x="540" y="150" text-anchor="middle" font-family="Georgia, 'Times New Roman', serif" font-size="${titleSize(spec.title)}" font-weight="800" fill="#FFFFFF">${esc(spec.title)}</text>
    <text x="540" y="216" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" font-weight="800" fill="#FFFFFF" opacity="0.92">${esc(spec.subtitle)}</text>
    <rect x="292" y="248" width="496" height="5" rx="3" fill="url(#line)"/>
  </g>
  <rect x="0" y="842" width="${W}" height="238" fill="#050509" opacity="0.91"/>
  <rect x="122" y="876" width="836" height="142" rx="34" fill="#FFFFFF" opacity="0.06" stroke="${spec.accent}" stroke-opacity="0.2" stroke-width="3"/>
  <path d="M185 914 H895 M240 968 H840" stroke="${spec.accent}" stroke-width="4" stroke-linecap="round" opacity="0.12"/>
</svg>`;
}

fs.mkdirSync(outDir, { recursive: true });
for (const [index, spec] of specs.entries()) {
  fs.writeFileSync(path.join(outDir, `${spec.id}.svg`), poster(spec, index));
}
console.log(`Generated ${specs.length} wow premium poster assets in ${path.relative(root, outDir)}`);
