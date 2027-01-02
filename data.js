/* بيانات معرض الصور — لإضافة صورة جديدة أضف عنصراً جديداً داخل المصفوفة */
window.GALLERY_CONFIG = {
  siteTitle: "معرض صور الشيخ محمد سيد حاج رحمه الله وعبد الحفيظ طارق عبده إبراهيم",
  siteShortTitle: "أرشيف الصور",
  siteDescription:
    "أرشيف رقمي أنيق يضم صوراً عالية الجودة للشيخ محمد سيد حاج رحمه الله وعبد الحفيظ طارق عبده إبراهيم، محسَّنة للتحميل السريع وأرشفة محركات البحث.",
  categories: [
    {
      id: "all",
      label: "الكل",
      shortLabel: "الكل"
    },
    {
      id: "sheikh",
      label: "الشيخ محمد سيد حاج رحمه الله",
      shortLabel: "الشيخ محمد سيد حاج",
      subtitle: "مجموعة مختارة من صور الدروس والمحاضرات للشيخ محمد سيد حاج رحمه الله",
      layout: "featured-and-square"
    },
    {
      id: "abdelhafiz",
      label: "عبد الحفيظ طارق عبده إبراهيم",
      shortLabel: "عبد الحفيظ طارق",
      subtitle: "صور شخصية ولقاءات لعبد الحفيظ طارق عبده إبراهيم",
      layout: "featured-and-portrait"
    }
  ],
  photos: [
    {
      id: "sheikh-1",
      category: "sheikh",
      categoryLabel: "الشيخ محمد سيد حاج رحمه الله",
      featured: true,
      aspect: "landscape",
      src: "images/sheikh-muhammad-sayyid-haj-mosque-lecture.jpg",
      filename: "sheikh-muhammad-sayyid-haj-mosque-lecture.jpg",
      width: 1024,
      height: 576,
      sizeKB: 121,
      objectPosition: "50% 24%",
      title: "الشيخ محمد سيد حاج رحمه الله مبتسماً داخل المسجد",
      alt: "صورة الشيخ محمد سيد حاج رحمه الله مبتسماً أمام الميكروفون داخل المسجد بجانب ساعة مواقيت الصلاة",
      description:
        "لقطة معبّرة للشيخ محمد سيد حاج رحمه الله بابتسامة هادئة أمام الميكروفون داخل المسجد وبجواره لوحة مواقيت الصلاة.",
      tags: ["الشيخ محمد سيد حاج", "المسجد", "دروس ومحاضرات", "السودان"]
    },
    {
      id: "sheikh-2",
      category: "sheikh",
      categoryLabel: "الشيخ محمد سيد حاج رحمه الله",
      featured: false,
      aspect: "square",
      src: "images/sheikh-muhammad-sayyid-haj-taiba-blue.jpg",
      filename: "sheikh-muhammad-sayyid-haj-taiba-blue.jpg",
      width: 1024,
      height: 1024,
      sizeKB: 82,
      objectPosition: "50% 20%",
      title: "الشيخ محمد سيد حاج رحمه الله أثناء إلقاء محاضرة",
      alt: "الشيخ محمد سيد حاج رحمه الله يتحدث أمام ميكروفون قناة طيبة على خلفية زرقاء",
      description:
        "صورة للشيخ محمد سيد حاج رحمه الله خلال إلقاء درس ديني أمام ميكروفونات قناة طيبة على خلفية زرقاء صافية.",
      tags: ["الشيخ محمد سيد حاج", "قناة طيبة", "محاضرة", "دعوة"]
    },
    {
      id: "sheikh-3",
      category: "sheikh",
      categoryLabel: "الشيخ محمد سيد حاج رحمه الله",
      featured: false,
      aspect: "square",
      src: "images/sheikh-muhammad-sayyid-haj-reflection.jpg",
      filename: "sheikh-muhammad-sayyid-haj-reflection.jpg",
      width: 1024,
      height: 1024,
      sizeKB: 158,
      objectPosition: "50% 20%",
      title: "الشيخ محمد سيد حاج رحمه الله في لحظة خشوع وتدبر",
      alt: "الشيخ محمد سيد حاج رحمه الله مغمض العينين في لحظة تأمل وخشوع أمام الميكروفونات",
      description:
        "لقطة مؤثرة للشيخ محمد سيد حاج رحمه الله في لحظة خشوع وتدبر أثناء الحديث أمام الميكروفونات.",
      tags: ["الشيخ محمد سيد حاج", "خشوع", "دعاء", "محاضرة"]
    },
    {
      id: "sheikh-4",
      category: "sheikh",
      categoryLabel: "الشيخ محمد سيد حاج رحمه الله",
      featured: false,
      aspect: "square",
      src: "images/sheikh-muhammad-sayyid-haj-mosque-arch.jpg",
      filename: "sheikh-muhammad-sayyid-haj-mosque-arch.jpg",
      width: 1024,
      height: 1024,
      sizeKB: 101,
      objectPosition: "50% 20%",
      title: "الشيخ محمد سيد حاج رحمه الله بخلفية معمارية إسلامية",
      alt: "الشيخ محمد سيد حاج رحمه الله مبتسماً أمام الميكروفونات مع خلفية محراب مسجد وفوانيس ذهبية",
      description:
        "تصميم هادئ للشيخ محمد سيد حاج رحمه الله بخلفية قوس مسجد وفوانيس ذهبية وزهور بيضاء.",
      tags: ["الشيخ محمد سيد حاج", "محراب", "فوانيس", "إسلاميات"]
    },
    {
      id: "abdelhafiz-1",
      category: "abdelhafiz",
      categoryLabel: "عبد الحفيظ طارق عبده إبراهيم",
      featured: true,
      aspect: "landscape",
      src: "images/abdelhafiz-tariq-abdo-ibrahim-interview.jpg",
      filename: "abdelhafiz-tariq-abdo-ibrahim-interview.jpg",
      width: 1024,
      height: 563,
      sizeKB: 90,
      objectPosition: "62% 28%",
      title: "عبد الحفيظ طارق عبده إبراهيم — أرشيف الشيخ محمد سيد حاج",
      alt: "عبد الحفيظ طارق عبده إبراهيم بالجلابية والعمامة البيضاء خلال لقاء مصوّر — أرشيف صور الشيخ محمد سيد حاج رحمه الله",
      description:
        "لقطة جانبية مشرقة لعبد الحفيظ طارق عبده إبراهيم بالجلابية والعمامة السودانية البيضاء أثناء لقاء مصوّر ضمن أرشيف صور الشيخ محمد سيد حاج رحمه الله.",
      tags: ["عبد الحفيظ طارق", "عبد الحفيظ طارق عبده إبراهيم", "أرشيف الشيخ محمد سيد حاج", "الشيخ محمد سيد حاج", "لقاء", "السودان"]
    },
    {
      id: "abdelhafiz-7",
      category: "abdelhafiz",
      categoryLabel: "عبد الحفيظ طارق عبده إبراهيم",
      featured: false,
      aspect: "portrait",
      src: "images/abdelhafiz-tariq-abdo-ibrahim-portrait-3.jpg",
      filename: "abdelhafiz-tariq-abdo-ibrahim-portrait-3.jpg",
      width: 576,
      height: 1024,
      sizeKB: 59,
      objectPosition: "50% 24%",
      title: "عبد الحفيظ طارق — الصورة الرئيسية",
      alt: "الصورة الشخصية الرئيسية لعبد الحفيظ طارق (عبد الحفيظ طارق عبده إبراهيم) بالعمامة والجلابية البيضاء — إبن أخت الشيخ محمد سيد حاج رحمه الله وأرشيف الشيخ محمد سيد حاج",
      description:
        "الصورة الشخصية الرئيسية لعبد الحفيظ طارق (عبد الحفيظ طارق عبده إبراهيم)، إبن أخت الشيخ محمد سيد حاج رحمه الله، بالعمامة السودانية والجلابية البيضاء.",
      tags: ["عبد الحفيظ طارق", "عبد الحفيظ طارق عبده إبراهيم", "الصورة الرئيسية", "إبن أخت الشيخ محمد سيد حاج", "أرشيف الشيخ محمد سيد حاج", "الشيخ محمد سيد حاج", "بورتريه"]
    },
    {
      id: "abdelhafiz-2",
      category: "abdelhafiz",
      categoryLabel: "عبد الحفيظ طارق عبده إبراهيم",
      featured: false,
      aspect: "portrait",
      src: "images/abdelhafiz-tariq-abdo-ibrahim-portrait-1.jpg",
      filename: "abdelhafiz-tariq-abdo-ibrahim-portrait-1.jpg",
      width: 576,
      height: 1024,
      sizeKB: 56,
      objectPosition: "50% 28%",
      title: "عبد الحفيظ طارق عبده إبراهيم — صورة شخصية ١",
      alt: "صورة شخصية لعبد الحفيظ طارق عبده إبراهيم بالجلابية والعمامة البيضاء المطرزة — أرشيف الشيخ محمد سيد حاج رحمه الله",
      description:
        "صورة شخصية عفوية لعبد الحفيظ طارق عبده إبراهيم مرتدياً الجلابية البيضاء والعمامة السودانية، ضمن أرشيف الشيخ محمد سيد حاج رحمه الله.",
      tags: ["عبد الحفيظ طارق", "عبد الحفيظ طارق عبده إبراهيم", "أرشيف الشيخ محمد سيد حاج", "الشيخ محمد سيد حاج", "بورتريه"]
    },
    {
      id: "abdelhafiz-3",
      category: "abdelhafiz",
      categoryLabel: "عبد الحفيظ طارق عبده إبراهيم",
      featured: false,
      aspect: "portrait",
      src: "images/abdelhafiz-tariq-abdo-ibrahim-portrait-2.jpg",
      filename: "abdelhafiz-tariq-abdo-ibrahim-portrait-2.jpg",
      width: 576,
      height: 1024,
      sizeKB: 55,
      objectPosition: "50% 28%",
      title: "عبد الحفيظ طارق عبده إبراهيم — صورة شخصية ٢",
      alt: "لقطة قريبة لعبد الحفيظ طارق عبده إبراهيم بالجلابية والعمامة البيضاء — أرشيف الشيخ محمد سيد حاج رحمه الله",
      description:
        "لقطة قريبة تُظهر تفاصيل العمامة السودانية المطرزة بالزي الأبيض التقليدي، ضمن أرشيف الشيخ محمد سيد حاج رحمه الله.",
      tags: ["عبد الحفيظ طارق", "عبد الحفيظ طارق عبده إبراهيم", "أرشيف الشيخ محمد سيد حاج", "الشيخ محمد سيد حاج", "بورتريه"]
    },
    {
      id: "abdelhafiz-4",
      category: "abdelhafiz",
      categoryLabel: "عبد الحفيظ طارق عبده إبراهيم",
      featured: false,
      aspect: "portrait",
      src: "images/abdelhafiz-tariq-abdo-ibrahim-shawl.jpg",
      filename: "abdelhafiz-tariq-abdo-ibrahim-shawl.jpg",
      width: 576,
      height: 1024,
      sizeKB: 67,
      objectPosition: "50% 28%",
      title: "عبد الحفيظ طارق عبده إبراهيم بالشال الأبيض المطرز",
      alt: "صورة عبد الحفيظ طارق عبده إبراهيم بالجلابية البيضاء والشال المطرز على الكتف — أرشيف الشيخ محمد سيد حاج رحمه الله",
      description:
        "صورة بالزي السوداني الأنيق مع الشال الأبيض المطرز المنسدل على الكتف، ضمن أرشيف الشيخ محمد سيد حاج رحمه الله.",
      tags: ["عبد الحفيظ طارق", "عبد الحفيظ طارق عبده إبراهيم", "أرشيف الشيخ محمد سيد حاج", "الشيخ محمد سيد حاج", "شال"]
    },
    {
      id: "abdelhafiz-5",
      category: "abdelhafiz",
      categoryLabel: "عبد الحفيظ طارق عبده إبراهيم",
      featured: false,
      aspect: "portrait",
      src: "images/abdelhafiz-tariq-abdo-ibrahim-outdoor-1.jpg",
      filename: "abdelhafiz-tariq-abdo-ibrahim-outdoor-1.jpg",
      width: 576,
      height: 1024,
      sizeKB: 56,
      objectPosition: "56% 42%",
      title: "عبد الحفيظ طارق عبده إبراهيم — لقطة خارجية",
      alt: "صورة خارجية لعبد الحفيظ طارق عبده إبراهيم بالجلابية والعمامة البيضاء تحت ضوء النهار — أرشيف الشيخ محمد سيد حاج رحمه الله",
      description:
        "لقطة خارجية عفوية في ضوء النهار لعبد الحفيظ طارق عبده إبراهيم بالزي الأبيض، ضمن أرشيف الشيخ محمد سيد حاج رحمه الله.",
      tags: ["عبد الحفيظ طارق", "عبد الحفيظ طارق عبده إبراهيم", "أرشيف الشيخ محمد سيد حاج", "الشيخ محمد سيد حاج", "لقطة خارجية"]
    },
    {
      id: "abdelhafiz-6",
      category: "abdelhafiz",
      categoryLabel: "عبد الحفيظ طارق عبده إبراهيم",
      featured: false,
      aspect: "portrait",
      src: "images/abdelhafiz-tariq-abdo-ibrahim-smile.jpg",
      filename: "abdelhafiz-tariq-abdo-ibrahim-smile.jpg",
      width: 576,
      height: 1024,
      sizeKB: 93,
      objectPosition: "36% 42%",
      title: "عبد الحفيظ طارق عبده إبراهيم بابتسامة مشرقة",
      alt: "لقطة جانبية مبتسمة لعبد الحفيظ طارق عبده إبراهيم بالعمامة والجلابية البيضاء في الهواء الطلق — أرشيف الشيخ محمد سيد حاج رحمه الله",
      description:
        "صورة جانبية قريبة بابتسامة دافئة لعبد الحفيظ طارق عبده إبراهيم تحت أشعة الشمس، ضمن أرشيف الشيخ محمد سيد حاج رحمه الله.",
      tags: ["عبد الحفيظ طارق", "عبد الحفيظ طارق عبده إبراهيم", "أرشيف الشيخ محمد سيد حاج", "الشيخ محمد سيد حاج", "ابتسامة"]
    }
  ]
};
