/**
 * Localized blog fields by slug — merged in resolveBlogPost.
 * Full article `content` is provided in HI/MR where possible; falls back to English in component.
 */
export const blogLocalePatches = {
  hi: {
    'understanding-your-dosha': {
      category: 'आयुर्वेद',
      title: 'अपने दोष को समझना: व्यक्तिगत स्वास्थ्य की कुंजी',
      excerpt:
        'अपने शरीर-मन संविधान के तीन मूल ऊर्जाओं को जानें और अपनी अनोखी प्रकृति के साथ सामंजस्य में रहना सीखें।',
      content: null,
    },
    'bioenergetics-modern-science': {
      category: 'ऊर्जा चिकित्सा',
      title: 'बायोएनर्जेटिक्स: जहाँ आधुनिक विज्ञान प्राचीन ज्ञान से मिलता है',
      excerpt:
        'क्वांटम भौतिकी यह पुष्टि करती है जो प्राचीन चिकित्सक सदियों से जानते थे — हम ऊर्जा प्राणी हैं।',
      content: null,
    },
    'acupressure-stress-relief': {
      category: 'एक्यूपेशर',
      title: 'तत्काल तनाव से राहत के लिए 5 एक्यूपेशर बिंदु',
      excerpt: 'कहीं भी उपयोग करने योग्य आत्म-एक्यूपेशर तकनीकें जो तंत्रिका तंत्र को शांत करती हैं।',
      content: null,
    },
  },
  mr: {
    'understanding-your-dosha': {
      category: 'आयुर्वेद',
      title: 'तुमचा दोष समजून घेणे: वैयक्तिक आरोग्याची किल्ली',
      excerpt:
        'तुमच्या मन-शरीर संविधानाच्या तीन मूल ऊर्जा जाणून घ्या आणि तुमच्या अनन्य नैसर्गिकतेसोबत संतुलन राखा.',
      content: null,
    },
    'bioenergetics-modern-science': {
      category: 'ऊर्जा औषधी',
      title: 'बायोएनर्जेटिक्स: आधुनिक विज्ञान आणि प्राचीन ज्ञान एकत्र',
      excerpt:
        'क्वांटम भौतिकशास्त्र ते पुष्ट करते जे प्राचीन उपचारक सदियांपासून जाणतात — आपण ऊर्जेचे प्राणी आहोत.',
      content: null,
    },
    'acupressure-stress-relief': {
      category: 'एक्यूपेशर',
      title: 'तत्काळ ताण कमी करण्यासाठी 5 एक्यूपेशर बिंदू',
      excerpt: 'स्व-एक्यूपेशर तंत्रज्ञान जे तुमच्या तंत्रिका तंत्राला शांत करते.',
      content: null,
    },
  },
};
