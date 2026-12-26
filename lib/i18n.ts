export type Lang = "ar" | "en";

export const LANG_COOKIE = "lang";
export const dirOf = (lang: Lang) => (lang === "ar" ? "rtl" : "ltr");

/** Interface text is written in English in the code; this is its Arabic. */
const ar: Record<string, string> = {
  // Navigation
  Home: "الرئيسية",
  Explore: "استكشف",
  Friends: "الأصدقاء",
  Saved: "المحفوظات",
  Notifications: "الإشعارات",
  Messages: "الرسائل",
  "Yalla Book": "يلا بوك",
  Main: "القائمة الرئيسية",
  "Account menu": "قائمة الحساب",
  "Your profile": "صفحتك الشخصية",
  "View profile": "عرض الصفحة الشخصية",
  "Log out": "تسجيل الخروج",
  "{n} unread": "{n} غير مقروء",
  Close: "إغلاق",
  "Go back": "رجوع",
  Back: "رجوع",
  Cancel: "إلغاء",
  Save: "حفظ",
  "Saving...": "جارٍ الحفظ...",
  "Try again": "إعادة المحاولة",

  // Feed
  "What's on your mind?": "بماذا تفكر؟",
  "Create a post": "إنشاء منشور",
  Photo: "صورة",
  Video: "فيديو",
  Post: "منشور",
  Publish: "نشر",
  "Publishing...": "جارٍ النشر...",
  "Selected photo": "الصورة المختارة",
  "Remove media": "إزالة الملف",
  Upload: "الرفع",
  "Story shared": "تم نشر القصة",
  "Your story wasn't shared. Try again.": "لم يتم نشر القصة. حاول مرة أخرى.",
  "Your saved posts weren't updated. Try again.":
    "لم يتم تحديث المحفوظات. حاول مرة أخرى.",
  "Saved posts didn't load": "تعذر تحميل المحفوظات",
  "Something went wrong on our side. Try again in a little while.":
    "حدث خطأ من جانبنا. حاول مرة أخرى بعد قليل.",
  "Posts didn't load": "تعذر تحميل المنشورات",
  "Check your connection and try again.": "تحقق من الاتصال وحاول مرة أخرى.",
  "No posts yet": "لا توجد منشورات بعد",
  "Write the first one, or follow people to fill your feed.":
    "اكتب أول منشور، أو تابع أشخاصًا لتظهر منشوراتهم هنا.",
  "This post isn't available": "هذا المنشور غير متاح",
  "It may have been deleted, or the connection dropped.":
    "ربما تم حذفه، أو انقطع الاتصال.",
  Like: "إعجاب",
  Liked: "أعجبك",
  Comment: "تعليق",
  "Save post": "حفظ المنشور",
  "Remove from saved": "إزالة من المحفوظات",
  "Removed from saved": "تمت الإزالة من المحفوظات",
  "Write a comment": "اكتب تعليقًا",
  "Post comment": "نشر التعليق",
  "Edit comment": "تعديل التعليق",
  "Delete comment": "حذف التعليق",
  "No comments yet. Start the conversation.":
    "لا توجد تعليقات بعد. ابدأ المحادثة.",
  "Comments didn't load. Close and reopen to try again.":
    "تعذر تحميل التعليقات. أغلقها وافتحها للمحاولة مرة أخرى.",

  // Stories
  Stories: "القصص",
  "Add story": "أضف قصة",
  "New story": "قصة جديدة",
  "{name}'s story": "قصة {name}",
  new: "جديدة",
  "Stories didn't load. Refresh to try again.":
    "تعذر تحميل القصص. حدّث الصفحة للمحاولة مرة أخرى.",
  Text: "نص",
  "Story preview": "معاينة القصة",
  "Choose a photo": "اختر صورة",
  "Choose a video": "اختر فيديو",
  "Write something": "اكتب شيئًا",
  "Story text": "نص القصة",
  "Background {n}": "الخلفية {n}",
  "Share story": "مشاركة القصة",
  "Sharing...": "جارٍ المشاركة...",
  "Previous story": "القصة السابقة",
  "Next story": "القصة التالية",
  "Delete story": "حذف القصة",
  "Close viewers": "إغلاق المشاهدات",
  "No one has seen this yet": "لم يشاهدها أحد بعد",

  // People
  "People to follow": "أشخاص قد تتابعهم",
  "People you may know": "أشخاص قد تعرفهم",
  Follow: "متابعة",
  Following: "تتابعه",
  Trending: "الرائج",
  "Trending posts": "المنشورات الرائجة",
  "Your friends": "أصدقاؤك",
  Suggestions: "اقتراحات",
  Message: "مراسلة",
  "No friends yet": "لا يوجد أصدقاء بعد",
  "Find people you know and follow them.": "ابحث عن أشخاص تعرفهم وتابعهم.",
  "See suggestions": "عرض الاقتراحات",
  "No suggestions right now": "لا توجد اقتراحات الآن",

  // Search
  Search: "بحث",
  "Search people and posts": "ابحث عن أشخاص ومنشورات",
  "Clear search": "مسح البحث",
  "Recent searches": "عمليات البحث الأخيرة",
  "Clear all": "مسح الكل",
  "Remove {name}": "إزالة {name}",
  People: "الأشخاص",
  Posts: "المنشورات",
  "Photo or video": "صورة أو فيديو",
  "No results for “{query}”": "لا توجد نتائج لـ «{query}»",
  "Check the spelling, or try a shorter word.":
    "تحقق من الكتابة، أو جرّب كلمة أقصر.",

  // Profile
  Followers: "متابعون",
  "No followers yet": "لا يوجد متابعون بعد",
  "Not following anyone yet": "لا يتابع أحدًا بعد",
  "No likes yet": "لا توجد إعجابات بعد",
  "This list didn't load": "تعذر تحميل القائمة",
  "Following ": "يتابع",
  "Posts ": "منشورات",
  "Saved ": "محفوظ",
  "Edit profile": "تعديل الصفحة الشخصية",
  "Change photo": "تغيير الصورة",
  Name: "الاسم",
  Bio: "نبذة",
  "New password (optional)": "كلمة مرور جديدة (اختياري)",
  "Save changes": "حفظ التغييرات",
  "This profile isn't available": "هذه الصفحة غير متاحة",
  "The account may have been removed, or the link is wrong.":
    "ربما تم حذف الحساب، أو أن الرابط غير صحيح.",
  "You haven't posted yet": "لم تنشر شيئًا بعد",
  "Your photos, videos and thoughts will show up here.":
    "ستظهر هنا صورك وفيديوهاتك وأفكارك.",
  "Write a post": "اكتب منشورًا",
  "Nothing saved yet": "لا توجد محفوظات بعد",
  "Tap the bookmark on any post to keep it here.":
    "اضغط «حفظ» على أي منشور ليظهر هنا.",
  "Only you can see what you save.": "أنت فقط من يرى محفوظاتك.",
  "Browse posts": "تصفح المنشورات",
  "Open post": "فتح المنشور",
  "Edit post": "تعديل المنشور",
  "Delete post": "حذف المنشور",
  "Delete post?": "حذف المنشور؟",
  "Deleting...": "جارٍ الحذف...",
  "The post, its likes and its comments will be gone for good.":
    "سيُحذف المنشور وإعجاباته وتعليقاته نهائيًا.",
  "Post text": "نص المنشور",
  "Post media": "ملف المنشور",
  "Undo media change": "التراجع عن تغيير الملف",
  "Change media": "تغيير الملف",
  "Add media": "إضافة ملف",

  // Notifications
  "Mark all as read": "تحديد الكل كمقروء",
  All: "الكل",
  Likes: "الإعجابات",
  Comments: "التعليقات",
  Follows: "المتابعات",
  "liked your post": "أعجب بمنشورك",
  "commented on your post": "علّق على منشورك",
  "started following you": "بدأ بمتابعتك",
  "sent you a message": "أرسل لك رسالة",
  Someone: "شخص ما",
  New: "جديد",
  "Delete notification": "حذف الإشعار",
  "Nothing here yet": "لا يوجد شيء هنا بعد",
  "Likes, comments and new followers will show up here.":
    "ستظهر هنا الإعجابات والتعليقات والمتابعون الجدد.",

  // Chat
  Conversations: "المحادثات",
  Chat: "المحادثة",
  "Back to home": "العودة إلى الرئيسية",
  "Back to conversations": "العودة إلى المحادثات",
  "Search conversations": "ابحث في المحادثات",
  "No matches": "لا توجد نتائج",
  "No conversations yet": "لا توجد محادثات بعد",
  "Open someone's profile to message them.":
    "افتح صفحة أي شخص لمراسلته.",
  "No messages yet": "لا توجد رسائل بعد",
  "Pick a conversation": "اختر محادثة",
  "Choose someone from the list to read and reply.":
    "اختر شخصًا من القائمة للقراءة والرد.",
  "No messages yet. Say hello.": "لا توجد رسائل بعد. ابدأ بالتحية.",
  "Write a message": "اكتب رسالة",
  "Send message": "إرسال الرسالة",
  Sending: "جارٍ الإرسال",
  Sent: "تم الإرسال",
  Read: "تمت القراءة",

  // Accounts
  "Welcome back": "مرحبًا بعودتك",
  "Create your account": "أنشئ حسابك",
  "Stay close to the people who matter.": "ابقَ قريبًا ممن يهمونك.",
  "Share your moments, follow your friends and chat with them in one place.":
    "شارك لحظاتك، وتابع أصدقاءك، وتحدث معهم في مكان واحد.",
  Email: "البريد الإلكتروني",
  Password: "كلمة المرور",
  "Full name": "الاسم الكامل",
  "Confirm password": "تأكيد كلمة المرور",
  "Forgot your password?": "نسيت كلمة المرور؟",
  "Sign in": "تسجيل الدخول",
  "Signing in...": "جارٍ الدخول...",
  or: "أو",
  "Continue with Google": "المتابعة باستخدام Google",
  "New here?": "ليس لديك حساب؟",
  "Create an account": "أنشئ حسابًا",
  "Create account": "إنشاء الحساب",
  "Creating account...": "جارٍ إنشاء الحساب...",
  "Already have an account?": "لديك حساب بالفعل؟",
  "Show password": "إظهار كلمة المرور",
  "Hide password": "إخفاء كلمة المرور",
  "Step {n} of 3": "الخطوة {n} من 3",
  "Reset your password": "إعادة تعيين كلمة المرور",
  "Enter your email and we'll send you a 6-digit code.":
    "أدخل بريدك الإلكتروني وسنرسل لك رمزًا من 6 أرقام.",
  "Check your email": "تحقق من بريدك الإلكتروني",
  "We sent a code to {email}.": "أرسلنا رمزًا إلى {email}.",
  "Choose a new password": "اختر كلمة مرور جديدة",
  "You'll sign in with it next.": "ستستخدمها عند تسجيل الدخول.",
  "Send code": "إرسال الرمز",
  "Sending...": "جارٍ الإرسال...",
  "6-digit code": "رمز من 6 أرقام",
  Continue: "متابعة",
  "Checking...": "جارٍ التحقق...",
  "Use a different email": "استخدام بريد آخر",
  "New password": "كلمة المرور الجديدة",
  "Save password": "حفظ كلمة المرور",
  "Back to sign in": "العودة إلى تسجيل الدخول",

  // Validation
  "Name must be at least 3 characters": "الاسم يجب أن يكون 3 أحرف على الأقل",
  "Name must be at most 30 characters": "الاسم يجب ألا يزيد عن 30 حرفًا",
  "Too many attempts, please try again after an hour":
    "محاولات كثيرة. حاول مرة أخرى بعد ساعة.",
  "Invalid email address": "البريد الإلكتروني غير صحيح",
  "Invalid email": "البريد الإلكتروني غير صحيح",
  "Password must be at least 6 characters":
    "كلمة المرور يجب أن تكون 6 أحرف على الأقل",
  "Password is required": "أدخل كلمة المرور",
  "Confirm password is required": "أكّد كلمة المرور",
  "Passwords do not match": "كلمتا المرور غير متطابقتين",
  "Passwords don't match": "كلمتا المرور غير متطابقتين",
  "OTP must be 6 digits": "الرمز يجب أن يكون 6 أرقام",

  // Toasts
  "Signed in": "تم تسجيل الدخول",
  "Sign in failed. Try again.": "تعذر تسجيل الدخول. حاول مرة أخرى.",
  "Account created. Sign in to continue.":
    "تم إنشاء الحساب. سجّل الدخول للمتابعة.",
  "Your account wasn't created. Try again.":
    "لم يتم إنشاء الحساب. حاول مرة أخرى.",
  "Logged out": "تم تسجيل الخروج",
  "Too many requests. Try again in a moment.":
    "طلبات كثيرة. حاول مرة أخرى بعد قليل.",
  "Code sent to your email": "تم إرسال الرمز إلى بريدك",
  "The code wasn't sent. Try again.": "لم يتم إرسال الرمز. حاول مرة أخرى.",
  "Code confirmed": "تم تأكيد الرمز",
  "That code isn't right": "الرمز غير صحيح",
  "Password changed": "تم تغيير كلمة المرور",
  "The password wasn't changed. Try again.":
    "لم يتم تغيير كلمة المرور. حاول مرة أخرى.",
  "Video must be less than 50MB": "حجم الفيديو يجب أن يكون أقل من 50 ميجابايت",
  Posted: "تم النشر",
  "Your post didn't go through. Try again.":
    "لم يتم نشر المنشور. حاول مرة أخرى.",
  "Profile updated": "تم تحديث الصفحة الشخصية",
  "Your changes weren't saved. Try again.":
    "لم يتم حفظ التغييرات. حاول مرة أخرى.",
  "Add some text or media first": "أضف نصًا أو ملفًا أولًا",
  "Post updated": "تم تحديث المنشور",
  "Post deleted": "تم حذف المنشور",
  "The post wasn't deleted. Try again.": "لم يتم حذف المنشور. حاول مرة أخرى.",
  "The story wasn't deleted. Try again.": "لم يتم حذف القصة. حاول مرة أخرى.",
  "The chat didn't open. Try again.": "تعذر فتح المحادثة. حاول مرة أخرى.",
};

export const translate = (
  lang: Lang,
  phrase: string,
  values?: Record<string, string | number>,
) => {
  const text = (lang === "ar" && ar[phrase]) || phrase;
  return text
    .trimEnd()
    .replace(/\{(\w+)\}/g, (match, key) => String(values?.[key] ?? match));
};

/** Translate outside React components, e.g. in toasts. */
export const tr = (phrase: string) =>
  translate(document.documentElement.lang === "ar" ? "ar" : "en", phrase);

const nouns = {
  like: { en: ["like", "likes"], ar: ["إعجاب واحد", "إعجابان", "إعجابات", "إعجابًا", "إعجاب"] },
  comment: { en: ["comment", "comments"], ar: ["تعليق واحد", "تعليقان", "تعليقات", "تعليقًا", "تعليق"] },
  post: { en: ["post", "posts"], ar: ["منشور واحد", "منشوران", "منشورات", "منشورًا", "منشور"] },
  view: { en: ["view", "views"], ar: ["مشاهدة واحدة", "مشاهدتان", "مشاهدات", "مشاهدة", "مشاهدة"] },
};

const arabicPlurals = new Intl.PluralRules("ar");

export const countLabel = (lang: Lang, n: number, noun: keyof typeof nouns) => {
  if (lang === "en") return `${n} ${nouns[noun].en[n === 1 ? 0 : 1]}`;
  const [one, two, few, many, other] = nouns[noun].ar;
  switch (arabicPlurals.select(n)) {
    case "one":
      return one;
    case "two":
      return two;
    case "few":
      return `${n} ${few}`;
    case "many":
      return `${n} ${many}`;
    default:
      return `${n} ${other}`;
  }
};
