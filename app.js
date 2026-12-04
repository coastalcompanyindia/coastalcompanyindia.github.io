/* Coastal Company website: language switch, today's catch, zones, recipes, 9 AM countdown.
   Prices, zones and recipes match the Android app (lib/catalog.dart, lib/logic.dart,
   lib/recipes_data.dart). Kannada and Tamil text is a first draft for a native speaker to check. */
(function () {
  'use strict';

  // ---------- Text in English, Kannada, Tamil ----------
  var T = {
    skip: ['Skip to content', 'ವಿಷಯಕ್ಕೆ ಹೋಗಿ', 'உள்ளடக்கத்திற்குச் செல்'],
    nav_catch: ["Today's catch", 'ಇಂದಿನ ಮೀನು', 'இன்றைய மீன்கள்'],
    nav_how: ['How it works', 'ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ', 'எப்படி வேலை செய்கிறது'],
    nav_delivery: ['Delivery', 'ಡೆಲಿವರಿ', 'டெலிவரி'],
    nav_recipes: ['Recipes', 'ಅಡುಗೆಗಳು', 'சமையல்'],
    nav_app: ['Get the app', 'ಆ್ಯಪ್ ಪಡೆಯಿರಿ', 'ஆப் பெறுங்கள்'],
    order_btn: ['Order online', 'ಆನ್‌ಲೈನ್ ಆರ್ಡರ್', 'ஆன்லைனில் ஆர்டர்'],
    order_note: [
      'iPhone or any phone: tap Order online. It works in the browser, no app needed.',
      'ಐಫೋನ್ ಅಥವಾ ಯಾವುದೇ ಫೋನ್: ಆನ್‌ಲೈನ್ ಆರ್ಡರ್ ಒತ್ತಿ. ಬ್ರೌಸರ್‌ನಲ್ಲೇ ಕೆಲಸ ಮಾಡುತ್ತದೆ, ಆ್ಯಪ್ ಬೇಕಿಲ್ಲ.',
      'ஐபோன் அல்லது எந்த போனும்: ஆன்லைனில் ஆர்டர் அழுத்துங்கள். பிரவுசரிலேயே வேலை செய்யும், ஆப் தேவையில்லை.'
    ],
    wa_btn: ['WhatsApp us', 'WhatsApp ಮಾಡಿ', 'WhatsApp செய்யுங்கள்'],
    privacy: ['Privacy policy', 'ಗೌಪ್ಯತಾ ನೀತಿ', 'தனியுரிமைக் கொள்கை'],
    hero_eyebrow: ['Bangalore', 'ಬೆಂಗಳೂರು', 'பெங்களூரு'],
    hero_title: ['Fresh from the coast, delivered to you.', 'ಕರಾವಳಿಯಿಂದ ತಾಜಾ, ನಿಮ್ಮ ಮನೆಬಾಗಿಲಿಗೆ.', 'கடற்கரையிலிருந்து புதிதாக, உங்கள் வீட்டு வாசலுக்கு.'],
    hero_sub: [
      'Pre-book fish, prawns, crab and squid before 9 AM. We clean and cut it the way you cook, weigh it, and deliver it the same day.',
      'ಬೆಳಿಗ್ಗೆ 9ರೊಳಗೆ ಮೀನು, ಸಿಗಡಿ, ಏಡಿ, ಬೊಂಡಾಸ್ ಮುಂಗಡ ಬುಕ್ ಮಾಡಿ. ನೀವು ಅಡುಗೆ ಮಾಡುವಂತೆ ಸ್ವಚ್ಛಗೊಳಿಸಿ ಕತ್ತರಿಸಿ, ತೂಕ ಮಾಡಿ, ಅದೇ ದಿನ ತಲುಪಿಸುತ್ತೇವೆ.',
      'காலை 9 மணிக்குள் மீன், இறால், நண்டு, கணவாய் முன்பதிவு செய்யுங்கள். நீங்கள் சமைக்கும் விதத்தில் சுத்தம் செய்து வெட்டி, எடை போட்டு, அதே நாளில் கொண்டு வருகிறோம்.'
    ],
    cta_app: ['Get the Android app', 'ಆಂಡ್ರಾಯ್ಡ್ ಆ್ಯಪ್ ಪಡೆಯಿರಿ', 'ஆண்ட்ராய்டு ஆப் பெறுங்கள்'],
    cta_catch: ["See today's catch", 'ಇಂದಿನ ಮೀನು ನೋಡಿ', 'இன்றைய மீன்களைப் பாருங்கள்'],
    clock_open: ["Today's booking closes in", 'ಇಂದಿನ ಬುಕಿಂಗ್ ಮುಚ್ಚಲು ಉಳಿದಿದೆ', 'இன்றைய முன்பதிவு முடிய'],
    clock_closed: ["Today's booking is closed · Book now for", 'ಇಂದಿನ ಬುಕಿಂಗ್ ಮುಗಿದಿದೆ · ಈಗ ಬುಕ್ ಮಾಡಿ', 'இன்றைய முன்பதிவு முடிந்தது · இப்போது முன்பதிவு'],
    tomorrow: ['Tomorrow', 'ನಾಳೆಗೆ', 'நாளைக்கு'],
    clock_open_short: ['Closes in', 'ಮುಚ್ಚಲು', 'முடிய'],
    slots_label: ['Delivery slots', 'ಡೆಲಿವರಿ ಸಮಯ', 'டெலிவரி நேரம்'],
    slot1: ['11 AM – 1 PM', 'ಬೆಳಿಗ್ಗೆ 11 – ಮಧ್ಯಾಹ್ನ 1', 'காலை 11 – மதியம் 1'],
    slot2: ['4 PM – 7 PM', 'ಸಂಜೆ 4 – 7', 'மாலை 4 – 7'],
    badge1: ['Cleaned & cut to order', 'ಆರ್ಡರ್‌ಗೆ ತಕ್ಕಂತೆ ಸ್ವಚ್ಛ, ಕತ್ತರಿಸಿದ', 'ஆர்டருக்கு ஏற்ப சுத்தம், வெட்டியது'],
    badge2: ['Pay at the door · UPI or cash', 'ಬಾಗಿಲಲ್ಲಿ ಪಾವತಿ · UPI ಅಥವಾ ನಗದು', 'வாசலில் கட்டணம் · UPI அல்லது பணம்'],
    badge3: ['Within 25 km', '25 ಕಿ.ಮೀ ಒಳಗೆ', '25 கி.மீ.க்குள்'],
    catch_eyebrow: ['Priced fresh every morning', 'ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ ಹೊಸ ಬೆಲೆ', 'தினமும் காலை புதிய விலை'],
    catch_title: ["Today's catch", 'ಇಂದಿನ ಮೀನು', 'இன்றைய மீன்கள்'],
    catch_sub: [
      'Prices are per kg before cleaning. Your final bill is made after weighing.',
      'ಬೆಲೆ ಸ್ವಚ್ಛಗೊಳಿಸುವ ಮೊದಲಿನ ಪ್ರತಿ ಕೆ.ಜಿಗೆ. ತೂಕದ ನಂತರ ಅಂತಿಮ ಬಿಲ್.',
      'விலை சுத்தம் செய்வதற்கு முன் ஒரு கிலோவுக்கு. எடைக்குப் பின் இறுதி பில்.'
    ],
    all: ['All', 'ಎಲ್ಲಾ', 'அனைத்தும்'],
    per_kg: ['/ kg', '/ ಕೆ.ಜಿ', '/ கிலோ'],
    sold_out: ['Not today', 'ಇಂದು ಇಲ್ಲ', 'இன்று இல்லை'],
    sample_note: [
      'Sample prices for preview. For today\'s live prices, tap Order online or open the app.',
      'ಮುನ್ನೋಟಕ್ಕಾಗಿ ಮಾದರಿ ಬೆಲೆಗಳು. ಇಂದಿನ ನಿಜವಾದ ಬೆಲೆಗೆ ಆನ್‌ಲೈನ್ ಆರ್ಡರ್ ಒತ್ತಿ ಅಥವಾ ಆ್ಯಪ್ ತೆರೆಯಿರಿ.',
      'முன்னோட்டத்திற்கான மாதிரி விலைகள். இன்றைய உண்மையான விலைக்கு ஆன்லைனில் ஆர்டர் அழுத்துங்கள் அல்லது ஆப்பைத் திறக்கவும்.'
    ],
    how_eyebrow: ['Simple and fresh', 'ಸರಳ ಮತ್ತು ತಾಜಾ', 'எளிமையாக, புதிதாக'],
    how_title: ['How pre-booking works', 'ಮುಂಗಡ ಬುಕಿಂಗ್ ಹೇಗೆ', 'முன்பதிவு எப்படி'],
    s1_t: ['Book before 9 AM', 'ಬೆಳಿಗ್ಗೆ 9ರೊಳಗೆ ಬುಕ್ ಮಾಡಿ', 'காலை 9க்குள் முன்பதிவு'],
    s1_d: ['Choose your seafood, how it is cut, and a delivery slot in the app.', 'ಆ್ಯಪ್‌ನಲ್ಲಿ ಮೀನು, ಕತ್ತರಿಸುವ ರೀತಿ ಮತ್ತು ಸಮಯ ಆಯ್ಕೆ ಮಾಡಿ.', 'ஆப்பில் கடல் உணவு, வெட்டும் முறை, நேரத்தைத் தேர்வு செய்யுங்கள்.'],
    s2_t: ['We clean and cut', 'ನಾವು ಸ್ವಚ್ಛಗೊಳಿಸಿ ಕತ್ತರಿಸುತ್ತೇವೆ', 'சுத்தம் செய்து வெட்டுகிறோம்'],
    s2_d: ['Done fresh at our shop, exactly the way you asked.', 'ನಮ್ಮ ಅಂಗಡಿಯಲ್ಲಿ, ನೀವು ಕೇಳಿದಂತೆಯೇ.', 'எங்கள் கடையில், நீங்கள் கேட்டபடியே.'],
    s3_t: ['Weighed, final bill', 'ತೂಕ, ಅಂತಿಮ ಬಿಲ್', 'எடை, இறுதி பில்'],
    s3_d: ['You pay only for the real weight. No guesswork.', 'ನಿಜವಾದ ತೂಕಕ್ಕೆ ಮಾತ್ರ ಪಾವತಿ.', 'உண்மையான எடைக்கு மட்டுமே கட்டணம்.'],
    s4_t: ['At your door', 'ನಿಮ್ಮ ಮನೆಬಾಗಿಲಿಗೆ', 'உங்கள் வாசலில்'],
    s4_d: ['Pay by UPI or cash when it arrives.', 'ಬಂದಾಗ UPI ಅಥವಾ ನಗದಿನಲ್ಲಿ ಪಾವತಿಸಿ.', 'வந்ததும் UPI அல்லது பணமாகச் செலுத்துங்கள்.'],
    cuts_title: ['Cut the way you cook', 'ನಿಮ್ಮ ಅಡುಗೆಗೆ ತಕ್ಕ ಕಟ್', 'உங்கள் சமையலுக்கு ஏற்ற வெட்டு'],
    del_eyebrow: ['Within 25 km of our shop', 'ನಮ್ಮ ಅಂಗಡಿಯಿಂದ 25 ಕಿ.ಮೀ ಒಳಗೆ', 'எங்கள் கடையிலிருந்து 25 கி.மீ.க்குள்'],
    del_title: ['Delivery charges', 'ಡೆಲಿವರಿ ಶುಲ್ಕ', 'டெலிவரி கட்டணம்'],
    del_sub: [
      'Three simple zones. The charge is fixed when you book and does not change after weighing.',
      'ಮೂರು ಸರಳ ವಲಯಗಳು. ಶುಲ್ಕ ಬುಕ್ ಮಾಡುವಾಗಲೇ ನಿಗದಿ, ತೂಕದ ನಂತರ ಬದಲಾಗುವುದಿಲ್ಲ.',
      'மூன்று எளிய மண்டலங்கள். கட்டணம் முன்பதிவின்போதே நிர்ணயம், எடைக்குப் பின் மாறாது.'
    ],
    zone: ['Zone', 'ವಲಯ', 'மண்டலம்'],
    km: ['km', 'ಕಿ.ಮೀ', 'கி.மீ'],
    to: ['to', 'ರಿಂದ', 'முதல்'],
    free_from: ['Free from {n}', '{n} ಮೇಲೆ ಉಚಿತ', '{n} முதல் இலவசம்'],
    min_order: ['Minimum order ₹300', 'ಕನಿಷ್ಠ ಆರ್ಡರ್ ₹300', 'குறைந்தபட்ச ஆர்டர் ₹300'],
    rec_eyebrow: ['Free recipes', 'ಉಚಿತ ಅಡುಗೆಗಳು', 'இலவச சமையல் குறிப்புகள்'],
    rec_title: ['Cook it like the coast', 'ಕರಾವಳಿಯ ರುಚಿಯಲ್ಲಿ ಅಡುಗೆ', 'கடற்கரை சுவையில் சமையுங்கள்'],
    rec_sub: [
      'Every recipe is free. Only the seafood comes from us; the rest is from your kitchen.',
      'ಎಲ್ಲಾ ಅಡುಗೆಗಳು ಉಚಿತ. ಸಮುದ್ರಾಹಾರ ನಮ್ಮಿಂದ; ಉಳಿದದ್ದು ನಿಮ್ಮ ಅಡುಗೆಮನೆಯಿಂದ.',
      'எல்லா சமையல் குறிப்புகளும் இலவசம். கடல் உணவு எங்களிடம்; மற்றவை உங்கள் சமையலறையில்.'
    ],
    min: ['min', 'ನಿಮಿಷ', 'நிமிடம்'],
    rec_all: ['Show all {n} recipes', 'ಎಲ್ಲಾ {n} ಅಡುಗೆಗಳನ್ನು ನೋಡಿ', 'அனைத்து {n} சமையல் குறிப்புகளையும் பாருங்கள்'],
    uses: ['Uses', 'ಬಳಸುವುದು', 'தேவை'],
    p1_t: ['Not available? We call you.', 'ಸಿಗದಿದ್ದರೆ? ನಾವು ಕರೆ ಮಾಡುತ್ತೇವೆ.', 'கிடைக்கவில்லையா? அழைக்கிறோம்.'],
    p1_d: ['If a fish runs out, our team phones you and you decide together.', 'ಮೀನು ಮುಗಿದರೆ ನಮ್ಮ ತಂಡ ಕರೆ ಮಾಡಿ ನಿಮ್ಮೊಂದಿಗೆ ತೀರ್ಮಾನಿಸುತ್ತದೆ.', 'மீன் தீர்ந்தால் எங்கள் குழு அழைத்து உங்களுடன் முடிவு செய்யும்.'],
    p2_t: ['Pay after weighing', 'ತೂಕದ ನಂತರ ಪಾವತಿ', 'எடைக்குப் பின் கட்டணம்'],
    p2_d: ['No advance payment. Pay the final bill at your door.', 'ಮುಂಗಡ ಪಾವತಿ ಇಲ್ಲ. ಅಂತಿಮ ಬಿಲ್ ಬಾಗಿಲಲ್ಲಿ.', 'முன்பணம் இல்லை. இறுதி பில் வாசலில்.'],
    p3_t: ['Cancel until 9 AM', 'ಬೆಳಿಗ್ಗೆ 9ರವರೆಗೆ ರದ್ದು', 'காலை 9 வரை ரத்து'],
    p3_d: ['Plans changed? Cancel free before the cut-off.', 'ಯೋಜನೆ ಬದಲಾಯಿತೇ? 9ರೊಳಗೆ ಉಚಿತವಾಗಿ ರದ್ದು ಮಾಡಿ.', 'திட்டம் மாறியதா? 9 மணிக்குள் இலவசமாக ரத்து செய்யுங்கள்.'],
    app_eyebrow: ['App and online', 'ಆ್ಯಪ್ ಮತ್ತು ಆನ್‌ಲೈನ್', 'ஆப் மற்றும் ஆன்லைன்'],
    app_title: ['Book in under a minute', 'ಒಂದು ನಿಮಿಷದಲ್ಲಿ ಬುಕ್ ಮಾಡಿ', 'ஒரு நிமிடத்தில் முன்பதிவு'],
    app_sub: [
      'Live prices, cleaning options, order tracking with notifications at every step, and free recipes. In English, Tamil, Kannada, Hindi, Telugu and Malayalam.',
      'ದಿನದ ಬೆಲೆ, ಕತ್ತರಿಸುವ ಆಯ್ಕೆ, ಪ್ರತಿ ಹಂತಕ್ಕೂ ನೋಟಿಫಿಕೇಶನ್‌ನೊಂದಿಗೆ ಆರ್ಡರ್ ಟ್ರ್ಯಾಕಿಂಗ್, ಮತ್ತು ಉಚಿತ ಅಡುಗೆಗಳು. ಇಂಗ್ಲಿಷ್, ತಮಿಳು, ಕನ್ನಡ, ಹಿಂದಿ, ತೆಲುಗು ಮತ್ತು ಮಲಯಾಳಂನಲ್ಲಿ.',
      'அன்றைய விலை, வெட்டும் தேர்வுகள், ஒவ்வொரு கட்டத்திலும் நோட்டிஃபிகேஷனுடன் ஆர்டர் கண்காணிப்பு, இலவச சமையல் குறிப்புகள். ஆங்கிலம், தமிழ், கன்னடம், இந்தி, தெலுங்கு, மலையாளத்தில்.'
    ],
    dl_btn: ['Download for Android', 'ಆಂಡ್ರಾಯ್ಡ್‌ಗೆ ಡೌನ್‌ಲೋಡ್', 'ஆண்ட்ராய்டுக்கு பதிவிறக்கு'],
    play_soon: ['Google Play · coming soon', 'Google Play · ಶೀಘ್ರದಲ್ಲೇ', 'Google Play · விரைவில்'],
    faq_title: ['Good to know', 'ತಿಳಿದಿರಲಿ', 'தெரிந்துகொள்ளுங்கள்'],
    q1: ['When will my order arrive?', 'ನನ್ನ ಆರ್ಡರ್ ಯಾವಾಗ ಬರುತ್ತದೆ?', 'என் ஆர்டர் எப்போது வரும்?'],
    a1: [
      'Book before 9 AM for delivery the same day, or pick tomorrow if that suits you better. Choose 11 AM – 1 PM or 4 PM – 7 PM. After 9 AM, your order comes the next day.',
      'ಅದೇ ದಿನದ ಡೆಲಿವರಿಗೆ ಬೆಳಿಗ್ಗೆ 9ರೊಳಗೆ ಬುಕ್ ಮಾಡಿ, ಅಥವಾ ಬೇಕಿದ್ದರೆ ನಾಳೆಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ. 11 – 1 ಅಥವಾ 4 – 7 ಆಯ್ಕೆ ಮಾಡಿ. 9ರ ನಂತರ ಮಾಡಿದರೆ ಮರುದಿನ ಬರುತ್ತದೆ.',
      'அதே நாள் டெலிவரிக்கு காலை 9க்குள் முன்பதிவு செய்யுங்கள், வேண்டுமானால் நாளையைத் தேர்வு செய்யலாம். 11 – 1 அல்லது 4 – 7 தேர்வு செய்யுங்கள். 9க்குப் பிறகு செய்தால் அடுத்த நாள் வரும்.'
    ],
    q2: ['Why can the final bill differ from the estimate?', 'ಅಂತಿಮ ಬಿಲ್ ಅಂದಾಜಿಗಿಂತ ಏಕೆ ಬೇರೆ ಆಗಬಹುದು?', 'இறுதி பில் மதிப்பீட்டிலிருந்து ஏன் மாறலாம்?'],
    a2: [
      'Seafood is priced per kg before cleaning. We weigh your order at the shop and you pay for the real weight.',
      'ಬೆಲೆ ಸ್ವಚ್ಛಗೊಳಿಸುವ ಮೊದಲಿನ ಪ್ರತಿ ಕೆ.ಜಿಗೆ. ಅಂಗಡಿಯಲ್ಲಿ ತೂಕ ಮಾಡಿ, ನಿಜವಾದ ತೂಕಕ್ಕೆ ಪಾವತಿಸುತ್ತೀರಿ.',
      'விலை சுத்தம் செய்வதற்கு முன் ஒரு கிலோவுக்கு. கடையில் எடை போட்டு, உண்மையான எடைக்கு செலுத்துகிறீர்கள்.'
    ],
    q3: ['Do you sell other groceries?', 'ಬೇರೆ ದಿನಸಿ ಮಾರುತ್ತೀರಾ?', 'மற்ற மளிகைப் பொருட்கள் விற்கிறீர்களா?'],
    a3: [
      'No. We sell only our own fresh seafood. Recipes list the other ingredients for you to use from your kitchen.',
      'ಇಲ್ಲ. ನಾವು ನಮ್ಮ ತಾಜಾ ಸಮುದ್ರಾಹಾರ ಮಾತ್ರ ಮಾರುತ್ತೇವೆ. ಉಳಿದ ಪದಾರ್ಥಗಳು ನಿಮ್ಮ ಅಡುಗೆಮನೆಯಿಂದ.',
      'இல்லை. எங்கள் புதிய கடல் உணவு மட்டுமே. மற்ற பொருட்கள் உங்கள் சமையலறையிலிருந்து.'
    ],
    q4: ['Which areas do you deliver to?', 'ಯಾವ ಪ್ರದೇಶಗಳಿಗೆ ಡೆಲಿವರಿ?', 'எந்தப் பகுதிகளுக்கு டெலிவரி?'],
    q5: ['I have an iPhone. How do I order?', 'ನನ್ನ ಬಳಿ ಐಫೋನ್ ಇದೆ. ಹೇಗೆ ಆರ್ಡರ್ ಮಾಡಲಿ?', 'என்னிடம் ஐபோன் உள்ளது. எப்படி ஆர்டர் செய்வது?'],
    a5: [
      'Tap Order online. It opens in Safari or any browser, with the same live prices, map, order tracking and recipes as the Android app.',
      'ಆನ್‌ಲೈನ್ ಆರ್ಡರ್ ಒತ್ತಿ. Safari ಅಥವಾ ಯಾವುದೇ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ತೆರೆಯುತ್ತದೆ; ಆಂಡ್ರಾಯ್ಡ್ ಆ್ಯಪ್‌ನಂತೆಯೇ ದಿನದ ಬೆಲೆ, ನಕ್ಷೆ, ಆರ್ಡರ್ ಟ್ರ್ಯಾಕಿಂಗ್, ಅಡುಗೆಗಳು.',
      'ஆன்லைனில் ஆர்டர் அழுத்துங்கள். Safari அல்லது எந்த பிரவுசரிலும் திறக்கும்; ஆண்ட்ராய்டு ஆப் போலவே அன்றைய விலை, வரைபடம், ஆர்டர் கண்காணிப்பு, சமையல் குறிப்புகள்.'
    ],
    q6: ['How do I contact you?', 'ನಿಮ್ಮನ್ನು ಹೇಗೆ ಸಂಪರ್ಕಿಸುವುದು?', 'உங்களை எப்படி தொடர்பு கொள்வது?'],
    a6: [
      'WhatsApp or call us on 8903751421, or email coastalcompanyindia@gmail.com.',
      '8903751421 ಗೆ WhatsApp ಅಥವಾ ಕರೆ ಮಾಡಿ, ಅಥವಾ coastalcompanyindia@gmail.com ಗೆ ಇಮೇಲ್ ಮಾಡಿ.',
      '8903751421 க்கு WhatsApp அல்லது அழைக்கவும், அல்லது coastalcompanyindia@gmail.com க்கு மின்னஞ்சல் செய்யவும்.'
    ],
    a4: [
      'Anywhere within 25 km of our shop in Bangalore. Further away? Put your pin on the map and tap "Notify me when you come". We will tell you when we start delivering there.',
      'ಬೆಂಗಳೂರಿನ ನಮ್ಮ ಅಂಗಡಿಯಿಂದ 25 ಕಿ.ಮೀ ಒಳಗೆ ಎಲ್ಲಿಯಾದರೂ. ಅದಕ್ಕಿಂತ ದೂರವೇ? ನಕ್ಷೆಯಲ್ಲಿ ಪಿನ್ ಇಟ್ಟು "ನೀವು ಬಂದಾಗ ನನಗೆ ತಿಳಿಸಿ" ಒತ್ತಿ. ಅಲ್ಲಿ ಡೆಲಿವರಿ ಶುರುವಾದಾಗ ತಿಳಿಸುತ್ತೇವೆ.',
      'பெங்களூருவில் உள்ள எங்கள் கடையிலிருந்து 25 கி.மீ.க்குள் எங்கும். அதற்கு மேல் தூரமா? வரைபடத்தில் பின் வைத்து "நீங்கள் வரும்போது எனக்குத் தெரிவியுங்கள்" அழுத்துங்கள். அங்கு டெலிவரி தொடங்கும்போது சொல்கிறோம்.'
    ],
    q7: ['Do you supply restaurants and hotels?', 'ರೆಸ್ಟೋರೆಂಟ್, ಹೋಟೆಲ್‌ಗಳಿಗೆ ಪೂರೈಸುತ್ತೀರಾ?', 'உணவகங்கள், ஹோட்டல்களுக்கு வழங்குகிறீர்களா?'],
    a7: [
      'Yes. In the app, open Account and tap "Apply as a restaurant". Once the shop approves, you get restaurant prices and a GST bill.',
      'ಹೌದು. ಆ್ಯಪ್‌ನಲ್ಲಿ ಖಾತೆ ತೆರೆದು "ರೆಸ್ಟೋರೆಂಟ್ ಆಗಿ ಅರ್ಜಿ ಹಾಕಿ" ಒತ್ತಿ. ಅಂಗಡಿ ಒಪ್ಪಿದ ನಂತರ ರೆಸ್ಟೋರೆಂಟ್ ಬೆಲೆ ಮತ್ತು GST ಬಿಲ್ ಸಿಗುತ್ತದೆ.',
      'ஆம். ஆப்பில் கணக்கு திறந்து "உணவகமாக விண்ணப்பிக்கவும்" அழுத்துங்கள். கடை ஒப்புதல் தந்ததும் உணவக விலையும் GST பில்லும் கிடைக்கும்.'
    ],
    tagline: ['Fresh from the coast, delivered to you.', 'ಕರಾವಳಿಯಿಂದ ತಾಜಾ, ನಿಮ್ಮ ಮನೆಬಾಗಿಲಿಗೆ.', 'கடற்கரையிலிருந்து புதிதாக, உங்கள் வாசலுக்கு.'],
    foot_visit: ['Find us', 'ನಮ್ಮ ವಿಳಾಸ', 'எங்கள் முகவரி'],
    foot_addr: ['Bangalore', 'ಬೆಂಗಳೂರು', 'பெங்களூரு'],
    foot_hours_t: ['Bookings', 'ಬುಕಿಂಗ್', 'முன்பதிவு'],
    credits_t: ['Photo credits', 'ಫೋಟೋ ಕೃಪೆ', 'புகைப்பட நன்றி'],
    credits_d: [
      'Fish photos from Wikimedia Commons, cropped and resized by us and shared under the same licence as each original.',
      'ಮೀನಿನ ಫೋಟೋಗಳು Wikimedia Commons ನಿಂದ; ನಾವು ಕತ್ತರಿಸಿ ಗಾತ್ರ ಬದಲಿಸಿದ್ದೇವೆ, ಮೂಲದ ಅದೇ ಪರವಾನಗಿಯಲ್ಲಿ.',
      'மீன் புகைப்படங்கள் Wikimedia Commons இலிருந்து; நாங்கள் வெட்டி அளவு மாற்றியுள்ளோம், மூலத்தின் அதே உரிமத்தில்.'
    ],
    foot_hours: [
      'Daily until 9 AM · Delivery 11 AM – 1 PM and 4 PM – 7 PM',
      'ಪ್ರತಿದಿನ ಬೆಳಿಗ್ಗೆ 9ರವರೆಗೆ · ಡೆಲಿವರಿ 11 – 1 ಮತ್ತು ಸಂಜೆ 4 – 7',
      'தினமும் காலை 9 வரை · டெலிவரி 11 – 1, மாலை 4 – 7'
    ]
  };

  var CATS = {
    fish: ['Fish', 'ಮೀನು', 'மீன்'],
    prawns: ['Prawns', 'ಸಿಗಡಿ', 'இறால்'],
    crab: ['Crab', 'ಏಡಿ', 'நண்டு'],
    squid: ['Squid', 'ಬೊಂಡಾಸ್', 'கணவாய்']
  };

  var CUTS = {
    whole: ['Whole', 'ಪೂರ್ತಿ', 'முழுது'],
    cleaned: ['Cleaned', 'ಸ್ವಚ್ಛಗೊಳಿಸಿದ', 'சுத்தம் செய்தது'],
    curry: ['Curry cut', 'ಸಾರಿಗೆ ತುಂಡು', 'குழம்பு துண்டு'],
    fry: ['Fry cut', 'ಫ್ರೈ ತುಂಡು', 'வறுவல் துண்டு'],
    fillet: ['Fillet', 'ಫಿಲೆಟ್', 'ஃபில்லெட்'],
    deveined: ['Cleaned & deveined', 'ಸ್ವಚ್ಛ, ನರ ತೆಗೆದದ್ದು', 'சுத்தம், நரம்பு எடுத்தது']
  };

  // Same list and sample prices as lib/catalog.dart
  var ITEMS = [
    { id: 'seer', cat: 'fish', price: 1100, cuts: ['fry', 'curry', 'fillet', 'cleaned', 'whole'], name: ['Seer fish (Vanjaram)', 'ಅಂಜಲ್ (ಸುರ್ಮೈ)', 'வஞ்சிரம்'] },
    { id: 'pomfret', cat: 'fish', price: 900, cuts: ['cleaned', 'fry', 'curry', 'whole'], name: ['Pomfret', 'ಮಾಂಜಿ (ಪಾಂಫ್ರೆಟ್)', 'வாவல்'] },
    { id: 'mackerel', cat: 'fish', price: 280, cuts: ['cleaned', 'curry', 'fry', 'whole'], name: ['Mackerel (Bangude)', 'ಬಂಗುಡೆ', 'அயிலை (கானாங்கெளுத்தி)'] },
    { id: 'sardine', cat: 'fish', price: 200, cuts: ['cleaned', 'whole'], name: ['Sardine (Mathi)', 'ಬೂತಾಯಿ', 'மத்தி'] },
    { id: 'salmon', cat: 'fish', price: 750, cuts: ['fry', 'curry', 'fillet', 'cleaned'], name: ['Indian salmon (Rawas)', 'ರಾವಸ್', 'காலா'] },
    { id: 'rohu', cat: 'fish', price: 260, cuts: ['curry', 'fry', 'cleaned', 'whole'], name: ['Rohu', 'ರೋಹು', 'ரோகு'], out: true },
    { id: 'prawns', cat: 'prawns', price: 550, cuts: ['deveined', 'whole'], name: ['Prawns, medium', 'ಸಿಗಡಿ, ಮಧ್ಯಮ', 'இறால், நடுத்தரம்'] },
    { id: 'tiger_prawns', cat: 'prawns', price: 950, cuts: ['deveined', 'whole'], name: ['Tiger prawns, large', 'ಟೈಗರ್ ಸಿಗಡಿ, ದೊಡ್ಡದು', 'புலி இறால், பெரியது'] },
    { id: 'crab', cat: 'crab', price: 480, cuts: ['cleaned', 'whole'], name: ['Mud crab', 'ಏಡಿ', 'நண்டு'] },
    { id: 'squid', cat: 'squid', price: 420, cuts: ['cleaned', 'whole'], name: ['Squid', 'ಬೊಂಡಾಸ್', 'கணவாய்'] }
  ];

  // Real photos from Wikimedia Commons (same as lib/photos.dart)
  var C = 'https://commons.wikimedia.org/wiki/File:';
  var PHOTOS = {
    seer: { src: 'img/fish/seer.jpg', by: 'Tristan Wang570', lic: 'CC BY-SA 4.0', page: C + 'A_catch_of_Narrow-banded_Spanish_Mackerel.jpg' },
    pomfret: { src: 'img/fish/pomfret.jpg', by: 'Nithin bolar k', lic: 'CC BY-SA 4.0', page: C + 'White_Pomfret.JPG' },
    mackerel: { src: 'img/fish/mackerel.jpg', by: 'Jean-Lou Justine', lic: 'CC BY-SA 4.0', page: C + 'Rastrelliger_kanagurta_JNC2855.JPG' },
    sardine: { src: 'img/fish/sardine.jpg', by: 'Nithin bolar k', lic: 'CC BY-SA 3.0', page: C + 'Indian_Oil_Sardine.JPG' },
    salmon: { src: 'img/fish/salmon.jpg', by: 'Salil Kumar Mukherjee', lic: 'CC BY-SA 4.0', page: C + 'Indian_Salmon_(Gurjali)_fish.jpg' },
    rohu: { src: 'img/fish/rohu.jpg', by: 'Salil Kumar Mukherjee', lic: 'CC BY-SA 4.0', page: C + 'Rohu_(Labeo_rohita).jpg' },
    prawns: { src: 'img/fish/prawns.jpg', by: 'BrokenSphere', lic: 'CC BY-SA 3.0', page: C + 'Detail_of_raw_shrimp.JPG' },
    tiger_prawns: { src: 'img/fish/tiger_prawns.jpg', by: 'Almandine', lic: 'CC BY-SA 3.0', page: C + 'Penaeus_monodon.jpg' },
    crab: { src: 'img/fish/crab.jpg', by: 'Susan Slater', lic: 'CC BY-SA 4.0', page: C + '200_-_puu_talay.jpg' },
    squid: { src: 'img/fish/squid.jpg', by: 'Andrew Malone', lic: 'CC BY 2.0', page: C + 'Squid_(356294505).jpg' }
  };

  // Same zones as lib/logic.dart
  var ZONES = [
    { n: 1, from: 0, to: 5, fee: 30, free: 500 },
    { n: 2, from: 5, to: 12, fee: 50, free: 800 },
    { n: 3, from: 12, to: 25, fee: 80, free: 1200 }
  ];

  // Same recipes as lib/recipes_data.dart
  var RECIPES = [
    { item: 'mackerel', min: 40, title: ['Mangalore fish curry', 'ಮಂಗಳೂರು ಮೀನು ಸಾರು', 'மங்களூர் மீன் குழம்பு'], blurb: ['Coconut and red chilli curry with mackerel.', 'ತೆಂಗಿನಕಾಯಿ ಮತ್ತು ಕೆಂಪು ಮೆಣಸಿನ ಬಂಗುಡೆ ಸಾರು.', 'தேங்காய், சிவப்பு மிளகாய் சேர்த்த அயிலை குழம்பு.'] },
    { item: 'seer', min: 30, title: ['Seer fish fry', 'ಅಂಜಲ್ ಫ್ರೈ', 'வஞ்சிரம் மீன் வறுவல்'], blurb: ['Spicy pan-fried seer slices.', 'ಖಾರದ ತವಾ ಅಂಜಲ್ ಫ್ರೈ.', 'காரமான தவா வஞ்சிரம் வறுவல்.'] },
    { item: 'prawns', min: 35, title: ['Prawn ghee roast', 'ಸಿಗಡಿ ತುಪ್ಪ ರೋಸ್ಟ್', 'இறால் நெய் ரோஸ்ட்'], blurb: ['Prawns roasted in ghee with a tangy red masala.', 'ಹುಳಿ ಖಾರದ ಕೆಂಪು ಮಸಾಲೆಯಲ್ಲಿ ತುಪ್ಪದ ಸಿಗಡಿ.', 'புளிப்பு கார சிவப்பு மசாலாவில் நெய் இறால்.'] },
    { item: 'crab', min: 45, title: ['Crab masala', 'ಏಡಿ ಮಸಾಲ', 'நண்டு மசாலா'], blurb: ['Thick pepper and onion masala with mud crab.', 'ಕಾಳುಮೆಣಸು ಈರುಳ್ಳಿಯ ಗಟ್ಟಿ ಏಡಿ ಮಸಾಲ.', 'மிளகு, வெங்காயம் சேர்த்த கெட்டியான நண்டு மசாலா.'] },
    { item: 'squid', min: 25, title: ['Squid pepper fry', 'ಬೊಂಡಾಸ್ ಪೆಪ್ಪರ್ ಫ್ರೈ', 'கணவாய் மிளகு வறுவல்'], blurb: ['Quick dry fry with black pepper and curry leaves.', 'ಕಾಳುಮೆಣಸು ಕರಿಬೇವಿನ ಬೇಗ ಆಗುವ ಡ್ರೈ ಫ್ರೈ.', 'மிளகு, கறிவேப்பிலை சேர்த்த விரைவான வறுவல்.'] },
    { item: 'sardine', min: 40, title: ['Sardine kuzhambu', 'ಬೂತಾಯಿ ಹುಳಿ ಸಾರು', 'மத்தி மீன் குழம்பு'], blurb: ['Tangy tamarind gravy, Tamil home style.', 'ತಮಿಳು ಮನೆ ಶೈಲಿಯ ಹುಣಸೆಹುಳಿ ಸಾರು.', 'வீட்டு முறை புளிக்குழம்பு.'] },
    { item: 'pomfret', min: 30, title: ['Pomfret rava fry', 'ಮಾಂಜಿ ರವಾ ಫ್ರೈ', 'வாவல் ரவா வறுவல்'], blurb: ['Crisp semolina-coated pomfret, Mangalore style.', 'ಮಂಗಳೂರು ಶೈಲಿಯ ಗರಿಗರಿ ರವಾ ಮಾಂಜಿ.', 'மங்களூர் முறையில் மொறுமொறுப்பான ரவா வாவல்.'] },
    { item: 'seer', min: 40, title: ['Kerala fish curry', 'ಕೇರಳ ಮೀನು ಸಾರು', 'கேரள மீன் கறி'], blurb: ['Red, sour curry with kudampuli and coconut oil.', 'ಕುಡಂಪುಳಿ, ತೆಂಗಿನ ಎಣ್ಣೆಯ ಕೆಂಪು ಹುಳಿ ಸಾರು.', 'குடம்புளி, தேங்காய் எண்ணெய் சேர்த்த சிவப்பு புளிக் கறி.'] },
    { item: 'salmon', min: 35, title: ['Fish moilee', 'ಮೀನು ಮೊಯ್ಲಿ', 'மீன் மொய்லி'], blurb: ['Mild coconut milk stew with ginger and green chilli.', 'ಶುಂಠಿ, ಹಸಿಮೆಣಸಿನ ಸೌಮ್ಯ ತೆಂಗಿನ ಹಾಲಿನ ಸಾರು.', 'இஞ்சி, பச்சை மிளகாய் சேர்த்த மென்மையான தேங்காய்ப் பால் குழம்பு.'] },
    { item: 'mackerel', min: 30, title: ['Mackerel masala fry', 'ಬಂಗುಡೆ ಮಸಾಲ ಫ್ರೈ', 'அயிலை மசாலா வறுவல்'], blurb: ['Whole mackerel stuffed with a red masala and pan fried.', 'ಕೆಂಪು ಮಸಾಲೆ ತುಂಬಿದ ಪೂರ್ತಿ ಬಂಗುಡೆ ತವಾ ಫ್ರೈ.', 'சிவப்பு மசாலா நிரப்பிய முழு அயிலை தவா வறுவல்.'] },
    { item: 'sardine', min: 25, title: ['Sardine pepper fry', 'ಬೂತಾಯಿ ಪೆಪ್ಪರ್ ಫ್ರೈ', 'மத்தி மிளகு வறுவல்'], blurb: ['Small sardines fried with pepper and curry leaves.', 'ಕಾಳುಮೆಣಸು, ಕರಿಬೇವಿನೊಂದಿಗೆ ಹುರಿದ ಬೂತಾಯಿ.', 'மிளகு, கறிவேப்பிலையுடன் வறுத்த மத்தி.'] },
    { item: 'salmon', min: 35, title: ['Rawas tawa tikka', 'ರಾವಸ್ ತವಾ ಟಿಕ್ಕಾ', 'காலா தவா டிக்கா'], blurb: ['Boneless Indian salmon in a spiced curd marinade.', 'ಮಸಾಲೆ ಮೊಸರಿನಲ್ಲಿ ನೆನೆಸಿದ ಮುಳ್ಳಿಲ್ಲದ ರಾವಸ್.', 'மசாலா தயிரில் ஊறிய முள் இல்லாத காலா மீன்.'] },
    { item: 'rohu', min: 40, title: ['Rohu macher jhol', 'ರೋಹು ಮಾಚೇರ್ ಝೋಲ್', 'ரோகு மாச்சேர் ஜோல்'], blurb: ['Light Bengali curry with potato and mustard oil.', 'ಆಲೂಗಡ್ಡೆ, ಸಾಸಿವೆ ಎಣ್ಣೆಯ ಹಗುರ ಬಂಗಾಳಿ ಸಾರು.', 'உருளைக்கிழங்கு, கடுகு எண்ணெய் சேர்த்த லேசான வங்காளக் குழம்பு.'] },
    { item: 'prawns', min: 35, title: ['Chettinad prawn masala', 'ಚೆಟ್ಟಿನಾಡ್ ಸಿಗಡಿ ಮಸಾಲ', 'செட்டிநாடு இறால் மசாலா'], blurb: ['Fennel, pepper and roasted coconut masala.', 'ಸೋಂಪು, ಕಾಳುಮೆಣಸು, ಹುರಿದ ತೆಂಗಿನ ಮಸಾಲೆ.', 'சோம்பு, மிளகு, வறுத்த தேங்காய் மசாலா.'] },
    { item: 'tiger_prawns', min: 20, title: ['Butter garlic tiger prawns', 'ಬಟರ್ ಗಾರ್ಲಿಕ್ ಟೈಗರ್ ಸಿಗಡಿ', 'பட்டர் கார்லிக் புலி இறால்'], blurb: ['Big prawns tossed in butter, garlic and pepper.', 'ಬೆಣ್ಣೆ, ಬೆಳ್ಳುಳ್ಳಿ, ಕಾಳುಮೆಣಸಿನಲ್ಲಿ ಹುರಿದ ದೊಡ್ಡ ಸಿಗಡಿ.', 'வெண்ணெய், பூண்டு, மிளகில் வதக்கிய பெரிய இறால்.'] },
    { item: 'crab', min: 35, title: ['Crab rasam', 'ಏಡಿ ರಸಂ', 'நண்டு ரசம்'], blurb: ['Peppery crab soup, good for a cold.', 'ಶೀತಕ್ಕೆ ಒಳ್ಳೆಯ ಕಾಳುಮೆಣಸಿನ ಏಡಿ ರಸಂ.', 'சளிக்கு நல்ல மிளகு நண்டு ரசம்.'] },
    { item: 'squid', min: 30, title: ['Squid sukka', 'ಬೊಂಡಾಸ್ ಸುಕ್ಕ', 'கணவாய் சுக்கா'], blurb: ['Dry Mangalore-style squid with roasted coconut.', 'ಹುರಿದ ತೆಂಗಿನಕಾಯಿಯ ಮಂಗಳೂರು ಶೈಲಿಯ ಒಣ ಬೊಂಡಾಸ್.', 'வறுத்த தேங்காயுடன் மங்களூர் முறை உலர் கணவாய்.'] },
    { item: 'prawns', min: 60, title: ['Prawn biryani', 'ಸಿಗಡಿ ಬಿರಿಯಾನಿ', 'இறால் பிரியாணி'], blurb: ['One-pot biryani with mint, curd and ghee.', 'ಪುದೀನ, ಮೊಸರು, ತುಪ್ಪದ ಒಂದೇ ಪಾತ್ರೆಯ ಬಿರಿಯಾನಿ.', 'புதினா, தயிர், நெய் சேர்த்த ஒரே பாத்திர பிரியாணி.'] }
  ];

  // ---------- Line drawings (no photos) ----------
  function art(kind, stroke, fill, accent, shape) {
    var s = 'stroke="' + stroke + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
    var a = 'stroke="' + accent + '" stroke-width="2.5" stroke-linecap="round" fill="none"';
    if (kind === 'prawns') {
      return '<svg viewBox="0 0 120 70" xmlns="http://www.w3.org/2000/svg">' +
        '<path d="M30 54 C 14 40 22 12 52 10 C 82 8 100 26 96 44 C 93 56 80 58 74 50" fill="' + fill + '" ' + s + '/>' +
        '<path d="M44 14 C 40 26 42 38 50 48 M60 11 C 56 24 58 38 66 48 M76 15 C 72 26 74 38 80 46" ' + a + '/>' +
        '<path d="M30 54 L 18 62 M30 54 L 22 66 M30 54 L 30 66" ' + s + ' fill="none"/>' +
        '<path d="M94 30 C 104 20 112 12 118 6 M92 26 C 100 14 104 8 106 2" ' + a + '/>' +
        '<circle cx="88" cy="32" r="2.6" fill="' + stroke + '"/></svg>';
    }
    if (kind === 'crab') {
      return '<svg viewBox="0 0 120 70" xmlns="http://www.w3.org/2000/svg">' +
        '<path d="M34 44 L 18 56 M36 48 L 24 64 M86 44 L 102 56 M84 48 L 96 64" ' + s + ' fill="none"/>' +
        '<path d="M38 30 C 30 20 24 14 16 16 M82 30 C 90 20 96 14 104 16" ' + s + ' fill="none"/>' +
        '<path d="M16 16 C 8 10 10 2 18 4 C 22 6 22 12 16 16 Z M104 16 C 112 10 110 2 102 4 C 98 6 98 12 104 16 Z" fill="' + fill + '" ' + s + '/>' +
        '<ellipse cx="60" cy="40" rx="28" ry="17" fill="' + fill + '" ' + s + '/>' +
        '<path d="M44 38 C 52 32 68 32 76 38" ' + a + '/>' +
        '<circle cx="52" cy="24" r="2.6" fill="' + stroke + '"/><circle cx="68" cy="24" r="2.6" fill="' + stroke + '"/></svg>';
    }
    if (kind === 'squid') {
      return '<svg viewBox="0 0 120 70" xmlns="http://www.w3.org/2000/svg">' +
        '<path d="M60 4 C 76 14 80 30 74 42 L 46 42 C 40 30 44 14 60 4 Z" fill="' + fill + '" ' + s + '/>' +
        '<path d="M50 42 C 46 54 38 58 34 66 M56 42 C 54 54 50 60 50 68 M64 42 C 66 54 70 60 70 68 M70 42 C 74 54 82 58 86 66" ' + s + ' fill="none"/>' +
        '<path d="M52 20 C 56 24 64 24 68 20" ' + a + '/>' +
        '<circle cx="54" cy="34" r="2.4" fill="' + stroke + '"/><circle cx="66" cy="34" r="2.4" fill="' + stroke + '"/></svg>';
    }
    var k = { pomfret: 1.4, sardine: 0.7, mackerel: 0.9, seer: 0.8, rohu: 1.1 }[shape] || 1;
    return '<svg viewBox="0 0 120 70" xmlns="http://www.w3.org/2000/svg"><g transform="translate(0 35) scale(1 ' + k + ') translate(0 -35)">' +
      '<path d="M8 35 C 28 10 70 8 92 30 L 114 14 L 107 35 L 114 56 L 92 40 C 70 62 28 60 8 35 Z" fill="' + fill + '" ' + s + '/>' +
      '<path d="M40 20 C 47 28 47 42 40 50" ' + a + '/>' +
      '<path d="M54 14 C 60 4 72 4 76 16" ' + s + ' fill="none"/>' +
      '<path d="M58 30 l6 5 l-6 5 M70 30 l6 5 l-6 5" ' + a + '/>' +
      '<circle cx="24" cy="31" r="3" fill="' + stroke + '"/></g></svg>';
  }

  function cutArt(kind) {
    var w = 'stroke="#FFFFFF" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"';
    var g = 'stroke="#D8B47C" stroke-width="2.4" fill="none" stroke-linecap="round"';
    var fish = '<path d="M6 32 C 16 18 36 17 46 29 L 56 21 L 53 32 L 56 43 L 46 35 C 36 47 16 46 6 32 Z" ' + w + '/>';
    var svgs = {
      whole: fish + '<circle cx="15" cy="30" r="1.8" fill="#fff"/>',
      cleaned: fish + '<path d="M30 8 v6 M27 11 h6 M46 10 v4 M44 12 h4" ' + g + '/>',
      curry: '<rect x="6" y="22" width="14" height="20" rx="3" ' + w + '/><rect x="24" y="22" width="14" height="20" rx="3" ' + w + '/><rect x="42" y="22" width="14" height="20" rx="3" ' + w + '/><path d="M13 28 v8 M31 28 v8 M49 28 v8" ' + g + '/>',
      fry: fish + '<path d="M22 20 L 18 44 M30 19 L 26 45 M38 21 L 34 43" ' + g + '/>',
      fillet: '<path d="M8 24 C 22 16 42 16 56 24 L 56 40 C 42 48 22 48 8 40 Z" ' + w + '/><path d="M16 30 C 24 34 30 34 38 30 M22 36 C 30 40 38 38 46 34" ' + g + '/>',
      deveined: '<path d="M18 48 C 6 38 12 14 34 12 C 54 10 62 26 58 38 C 56 46 46 48 42 42" ' + w + '/><path d="M24 40 C 20 30 26 20 36 18 C 46 16 52 24 52 32" stroke="#D8B47C" stroke-width="2.4" fill="none" stroke-dasharray="3 4" stroke-linecap="round"/>'
    };
    return '<svg viewBox="0 0 62 62" xmlns="http://www.w3.org/2000/svg">' + svgs[kind] + '</svg>';
  }

  // ---------- Language ----------
  var LANGS = ['en', 'kn', 'ta'];
  var lang = 'en';
  try { var saved = localStorage.getItem('coastal_lang'); if (LANGS.indexOf(saved) >= 0) lang = saved; } catch (e) {}
  function li() { return LANGS.indexOf(lang); }
  function tr(key) { var v = T[key]; return v ? v[li()] : key; }
  function pick(arr) { return arr[li()]; }

  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  function applyText() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = tr(el.getAttribute('data-i18n')); });
    document.querySelectorAll('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-lang') === lang)); });
  }

  // ---------- Today's catch ----------
  var filter = 'all';
  function renderFilters() {
    var keys = ['all', 'fish', 'prawns', 'crab', 'squid'];
    document.getElementById('filters').innerHTML = keys.map(function (k) {
      var label = k === 'all' ? tr('all') : pick(CATS[k]);
      return '<button type="button" role="tab" data-filter="' + k + '" aria-selected="' + (filter === k) + '">' + esc(label) + '</button>';
    }).join('');
  }
  function renderCatch() {
    var list = ITEMS.filter(function (i) { return filter === 'all' || i.cat === filter; });
    document.getElementById('catch-grid').innerHTML = list.map(function (i, n) {
      return '<article class="fish-card' + (i.out ? ' out' : '') + '" style="animation-delay:' + (n * 50) + 'ms">' +
        (i.out ? '<span class="sold">' + esc(tr('sold_out')) + '</span>' : '') +
        '<div class="art' + (PHOTOS[i.id] ? ' photo' : '') + '">' + (PHOTOS[i.id] ? '<img src="' + PHOTOS[i.id].src + '" alt="' + esc(pick(i.name)) + '" loading="lazy" width="900" height="600">' : art(i.cat, '#06244A', '#FFFFFF', '#AE7E44', i.id)) + '</div>' +
        '<div class="cat">' + esc(pick(CATS[i.cat])) + '</div>' +
        '<h3>' + esc(pick(i.name)) + '</h3>' +
        '<div class="price"><b>₹' + i.price + '</b><span>' + esc(tr('per_kg')) + '</span></div>' +
        '<div class="cut-tags">' + i.cuts.slice(0, 3).map(function (c) { return '<span>' + esc(pick(CUTS[c])) + '</span>'; }).join('') + '</div>' +
        '</article>';
    }).join('');
  }

  function renderCuts() {
    document.getElementById('cuts-grid').innerHTML = ['whole', 'cleaned', 'curry', 'fry', 'fillet', 'deveined'].map(function (c) {
      return '<div class="cut">' + cutArt(c) + '<span>' + esc(pick(CUTS[c])) + '</span></div>';
    }).join('');
  }

  function renderZones() {
    document.getElementById('zones').innerHTML = ZONES.map(function (z) {
      var range = z.from + ' ' + tr('to') + ' ' + z.to + ' ' + tr('km');
      var free = tr('free_from').replace('{n}', '₹' + z.free);
      return '<div class="zone reveal in"><span class="zone-badge">' + z.n + '</span>' +
        '<div><h3>' + esc(tr('zone')) + ' ' + z.n + '</h3><p>' + esc(range) + '</p></div>' +
        '<div class="fee"><b>₹' + z.fee + '</b><small>' + esc(free) + '</small></div></div>';
    }).join('');
  }

  function itemById(id) { for (var i = 0; i < ITEMS.length; i++) if (ITEMS[i].id === id) return ITEMS[i]; return null; }

  var showAllRecipes = false;
  function renderRecipes() {
    var wave = '<svg class="r-wave" viewBox="0 0 400 40" preserveAspectRatio="none"><path d="M0 22 C 80 6 160 34 240 20 C 310 8 360 16 400 12 L400 40 L0 40 Z" fill="#fff"/><path d="M0 22 C 80 6 160 34 240 20 C 310 8 360 16 400 12" fill="none" stroke="#AE7E44" stroke-width="2"/></svg>';
    var list = showAllRecipes ? RECIPES : RECIPES.slice(0, 6);
    var more = document.getElementById('recipe-more');
    more.hidden = showAllRecipes;
    more.textContent = tr('rec_all').replace('{n}', RECIPES.length);
    document.getElementById('recipe-grid').innerHTML = list.map(function (r) {
      var item = itemById(r.item);
      var pic = art(item.cat, '#FFFFFF', 'rgba(255,255,255,.06)', '#D8B47C', item.id).replace('<svg ', '<svg class="r-art" ');
      return '<article class="recipe reveal in"><div class="recipe-top">' + pic +
        '<span class="time">' + r.min + ' ' + esc(tr('min')) + '</span>' + wave + '</div>' +
        '<div class="recipe-body"><h3>' + esc(pick(r.title)) + '</h3><p>' + esc(pick(r.blurb)) + '</p>' +
        '<span class="uses">' + esc(tr('uses')) + ': ' + esc(pick(item.name)) + '</span></div></article>';
    }).join('');
  }

  function renderPhone() {
    var pick3 = ['seer', 'prawns', 'crab'].map(itemById);
    document.getElementById('ph-list').innerHTML = pick3.map(function (i) {
      return '<div class="ph-item"><span class="ph-ic">' + (PHOTOS[i.id] ? '<img src="' + PHOTOS[i.id].src + '" alt="">' : art(i.cat, '#06244A', '#fff', '#AE7E44', i.id)) + '</span>' +
        '<div><b>' + esc(pick(i.name)) + '</b><small>₹' + i.price + ' ' + esc(tr('per_kg')) + '</small></div><i>+</i></div>';
    }).join('');
  }

  function renderCredits() {
    document.getElementById('credits-list').innerHTML = ITEMS.filter(function (i) { return PHOTOS[i.id]; }).map(function (i) {
      var p = PHOTOS[i.id];
      return '<li>' + esc(pick(i.name)) + ': <a href="' + p.page + '" target="_blank" rel="noopener">' + esc(p.by) + '</a>, ' + esc(p.lic) + '</li>';
    }).join('');
  }

  function renderAll() {
    applyText(); renderFilters(); renderCatch(); renderCuts(); renderZones(); renderRecipes(); renderPhone(); renderCredits(); tick();
  }

  // ---------- 9 AM countdown, Bangalore time ----------
  function istNow() {
    var d = new Date();
    return new Date(d.getTime() + (d.getTimezoneOffset() + 330) * 60000);
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function tick() {
    var now = istNow();
    var cutoff = new Date(now); cutoff.setHours(9, 0, 0, 0);
    var card = document.querySelector('.clock-card');
    var label = document.getElementById('clock-label');
    var time = document.getElementById('clock-time');
    var ph = document.getElementById('ph-clock');
    var left = cutoff - now;
    if (left > 0) {
      var h = Math.floor(left / 3600000), m = Math.floor(left / 60000) % 60, s = Math.floor(left / 1000) % 60;
      card.classList.remove('closed');
      label.textContent = tr('clock_open');
      time.textContent = pad(h) + ':' + pad(m) + ':' + pad(s);
      ph.textContent = h + 'h ' + pad(m) + 'm';
    } else {
      card.classList.add('closed');
      label.textContent = tr('clock_closed');
      time.textContent = tr('tomorrow');
      ph.textContent = tr('tomorrow');
    }
  }

  // ---------- Events ----------
  document.querySelector('.lang').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-lang]'); if (!b) return;
    lang = b.getAttribute('data-lang');
    try { localStorage.setItem('coastal_lang', lang); } catch (err) {}
    renderAll();
  });
  document.getElementById('recipe-more').addEventListener('click', function () {
    showAllRecipes = true; renderRecipes();
  });
  document.getElementById('filters').addEventListener('click', function (e) {
    var b = e.target.closest('button[data-filter]'); if (!b) return;
    filter = b.getAttribute('data-filter'); renderFilters(); renderCatch();
  });

  var header = document.querySelector('.site-header');
  window.addEventListener('scroll', function () { header.classList.toggle('scrolled', window.scrollY > 10); }, { passive: true });

  renderAll();
  setInterval(tick, 1000);

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
  } else {
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
  }
})();
