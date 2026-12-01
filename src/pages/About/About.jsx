import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaUsers,
  FaNewspaper,
  FaPenNib,
  FaFolderOpen,
  FaBullseye,
  FaBolt,
  FaHandshake,
  FaSyncAlt,
  FaEnvelope,
  FaCheckCircle,
} from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa6";

import author01 from "../../assets/authors/1.jpg"
import author02 from "../../assets/authors/2.jpg"
import author03 from "../../assets/authors/3.jpg"
import author04 from "../../assets/authors/4.jpg"
import author05 from "../../assets/authors/5.jpg"
import author06 from "../../assets/authors/6.jpg"
import author07 from "../../assets/authors/7.jpg"
import author08 from "../../assets/authors/8.jpg"
import author09 from "../../assets/authors/9.jpg"
import author010 from "../../assets/authors/10.jpg"
import author011 from "../../assets/authors/11.jpg"
import author012 from "../../assets/authors/12.jpg"
import author013 from "../../assets/authors/13.jpg"
import author014 from "../../assets/authors/14.jpg"
import author015 from "../../assets/authors/15.jpg"
import author016 from "../../assets/authors/16.jpg"
import author017 from "../../assets/authors/17.jpg"

const statsList = [
  { id: 1, value: "+2 مليون", label: "قارئ شهريًا", icon: FaUsers },
  { id: 2, value: "+500", label: "مقالة منشورة", icon: FaNewspaper },
  { id: 3, value: "+50", label: "كاتب خبير", icon: FaPenNib },
  { id: 4, value: "+15", label: "تصنيف", icon: FaFolderOpen },
];

const valuesList = [
  {
    id: 1,
    title: "الجودة أولًا",
    description: "محتوى مدروس ومكتوب بخبرة",
    icon: FaBullseye,
    featured: false,
  },
  {
    id: 2,
    title: "تركيز عملي",
    description: "أمثلة واقعية يمكنك تطبيقها اليوم",
    icon: FaBolt,
    featured: false,
  },
  {
    id: 3,
    title: "المجتمع",
    description: "تعلم مع آلاف المصورين",
    icon: FaHandshake,
    featured: false,
  },
  {
    id: 4,
    title: "دائمًا محدث",
    description: "أحدث الاتجاهات وأفضل الممارسات",
    icon: FaSyncAlt,
    featured: false,
  },
];


const writersList = [
  {
    id: 1,
    name: "إبراهيم حسن",
    role: "مصور طبيعة",
    image:author01
  },
  {
    id: 2,
    name: "محمد علي",
    role: "مصور بورتريه",
    image: author02
  },
  {
    id: 3,
    name: "سالم أحمد",
    role: "مصور محترف",
    image: author03
  },
  {
    id: 4,
    name: "جمال عبدالله",
    role: "مصور ومراجع تقني",
    image: author04
  },
  {
    id: 5,
    name: "ليث محمود",
    role: "فنان بصري",
    image:author05
  },
  {
    id: 6,
    name: "داود خالد",
    role: "مدرب تصوير",
    image: author06
  },
  {
    id: 7,
    name: "هاني الشمري",
    role: "مصور طعام",
    image:author07
  },
  {
    id: 8,
    name: "نادر سعيد",
    role: "مصور شوارع",
    image: author08
  },
  {
    id: 9,
    name: "خالد الفيصل",
    role: "مصور فلكي",
    image: author09
  },
  {
    id: 10,
    name: "سامي الحربي",
    role: "خبير تعديل صور",
    image: author010
  },
  {
    id: 11,
    name: "فارس العلي",
    role: "فنان فوتوغرافي",
    image:author011
  },
  {
    id: 12,
    name: "عمر الراشد",
    role: "مصور حياة برية",
    image: author012
  },
  {
    id: 13,
    name: "منصور الزهراني",
    role: "مصور زفاف",
    image: author013
  },
  {
    id: 14,
    name: "باسم المصري",
    role: "مصور فني",
    image: author014
  },
  {
    id: 15,
    name: "رامي الخطيب",
    role: "مصور ماكرو",
    image:author015
  },
  {
    id: 16,
    name: "طارق النعيمي",
    role: "مصور معماري",
    image: author016
  },
  {
    id: 17,
    name: "لؤي الصالح",
    role: "مصور تجاري",
    image:author017
  }]
function About() {
  const [showContactForm, setShowContactForm] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState(false);

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);

  function handleToggleForm() {
    setShowContactForm(function (prev) {
      return !prev;
    });
    setSubmittedMessage(false);
  }

  function handleContactSubmit(event) {
    event.preventDefault();

    const fullName = nameRef.current ? nameRef.current.value.trim() : "";
    const email = emailRef.current ? emailRef.current.value.trim() : "";
    const message = messageRef.current ? messageRef.current.value.trim() : "";

    if (!fullName || !email || !message) {
      return;
    }

    setSubmittedMessage(true);
    nameRef.current.value = "";
    emailRef.current.value = "";
    messageRef.current.value = "";
  }

  return (
    <div dir="rtl" className="bg-[#0a0a0a] text-white">
    
      <section className="pt-16 pb-14 px-4 border-b border-neutral-900">
        <div className="max-w-5xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-bold mb-5">
            <span>••</span>
            <span>من نحن</span>
          </span>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white leading-tight">
            مهمتنا هي <span className="text-orange-500">الإعلام والإلهام</span>
          </h1>

          <p className="text-neutral-400 text-sm sm:text-base max-w-2xl mx-auto mt-4 leading-relaxed">
            مدونة متخصصة في فن التصوير الفوتوغرافي، نشارك معكم أسرار المحترفين ونصائح عملية لتطوير مهاراتكم. نحن شغوفون بمشاركة المعرفة ومساعدة المصورين على تنمية مهاراتهم من خلال محتوى عالي الجودة.
          </p>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
            {statsList.map(function (item) {
              const IconComponent = item.icon;
              return (
                <div
                  key={item.id}
                  className="bg-neutral-900/80 border border-neutral-800 hover:border-orange-500/60 rounded-2xl p-6 transition duration-300"
                >
                  <IconComponent className="w-5 h-5 text-orange-500 mx-auto mb-3" />
                  <div className="text-2xl sm:text-3xl font-extrabold text-orange-400">
                    {item.value}
                  </div>
                  <div className="text-neutral-400 text-xs sm:text-sm mt-1">
                    {item.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      
      <section className="py-16 px-4 border-b border-neutral-900">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              <span className="text-orange-500">|</span> قيمنا{" "}
              <span className="text-orange-500">|</span>
            </h2>
            <p className="text-neutral-400 text-sm mt-2">
              المبادئ التي توجه كل ما نقوم بإنشائه
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {valuesList.map(function (valueItem) {
              const IconComponent = valueItem.icon;
              return (
                <div
                  key={valueItem.id}
                  className={
                    valueItem.featured
                      ? "rounded-2xl p-6 text-center  t bg-neutral-900/70 border border-neutral-800 hover:border-orange-500/50 text-white transition duration-300"
                      : "rounded-2xl p-6 text-center bg-neutral-900/70 border border-neutral-800 hover:border-orange-500/50 text-white transition duration-300"
                  }
                >
                  <IconComponent
                    className={
                      valueItem.featured
                        ? "w-6 h-6 text-white mx-auto mb-4"
                        : "w-6 h-6 text-orange-500 mx-auto mb-4"
                    }
                  />
                  <h3 className="font-bold text-base mb-1.5">
                    {valueItem.title}
                  </h3>
                  <p
                    className={
                      valueItem.featured
                        ? "text-orange-100 text-xs m-0"
                        : "text-neutral-400 text-xs m-0"
                    }
                  >
                    {valueItem.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block px-3.5 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-400 text-xs font-bold mb-3">
              • فريقنا
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white">
              تعرف على كتابنا
            </h2>
            <p className="text-neutral-400 text-sm mt-2 max-w-xl mx-auto">
              فريقنا من المصورين والكتاب ذوي الخبرة شغوفون بمشاركة معرفتهم مع المجتمع.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {writersList.map(function (writer) {
              return (
                <div
                  key={writer.id}
                  className="group bg-neutral-900/75 border border-neutral-800 hover:border-orange-500 rounded-2xl p-6 text-center transition duration-300"
                >
                  <div className="relative w-20 h-20 mx-auto mb-4">
                    <img
                      src={writer.image}
                      alt={writer.name}
                      className="w-20 h-20 rounded-full object-cover border-2 border-neutral-700 group-hover:border-orange-500 group-hover:scale-105 transition duration-300"
                    />
                    <span className="w-5 h-5 rounded-full bg-neutral-800 group-hover:bg-orange-500 text-orange-400 group-hover:text-white text-[10px] flex items-center justify-center absolute bottom-0 right-0 border border-neutral-900 transition duration-300">
                      ✓
                    </span>
                  </div>

                  <h3 className="text-white font-bold text-base">
                    {writer.name}
                  </h3>
                  <p className="text-orange-400/90 text-xs mt-1 mb-4">
                    {writer.role}
                  </p>

                  <div className="flex items-center justify-center gap-2">
                    <span className="w-8 h-8 rounded-lg bg-neutral-800/90 group-hover:border-orange-500/40 border border-transparent text-neutral-400 text-xs font-bold flex items-center justify-center transition">
                      <FaGithub />
                    </span>
                    <span className="w-8 h-8 rounded-lg bg-neutral-800/90 group-hover:border-orange-500/40 border border-transparent text-neutral-400 text-xs font-bold flex items-center justify-center transition">
                      < FaXTwitter/>
                    </span>
                    <span className="w-8 h-8 rounded-lg bg-neutral-800/90 group-hover:border-orange-500/40 border border-transparent text-neutral-400 text-xs font-bold flex items-center justify-center transition">
                      <FaYoutube />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      
      <section className="py-16 px-4 bg-gradient-to-l from-orange-600 via-orange-500 to-amber-500 text-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl sm:text-4xl font-extrabold">
            لديك أسئلة؟ دعنا نتحدث!
          </h2>
          <p className="text-orange-50/95 text-sm sm:text-base mt-3 max-w-xl mx-auto leading-relaxed">
            نحب أن نسمع منك. سواء كان لديك سؤال حول محتوانا، أو تريد المساهمة، أو تريد فقط إلقاء التحية، لا تتردد في التواصل.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-7">
            <button
              type="button"
              onClick={handleToggleForm}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-neutral-950 hover:bg-neutral-900 text-white font-bold text-sm transition cursor-pointer"
            >
              <FaEnvelope className="w-4 h-4" />
              <span>تواصل معنا</span>
            </button>

            <Link
              to="/blog"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/60 hover:bg-white/10 text-white font-bold text-sm  transition"
            >
              <span>تصفح المقالات</span>
            </Link>
          </div>

          {showContactForm && (
            <div className="mt-8 bg-neutral-950/90 border border-white/15 rounded-2xl p-6 text-right">
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs text-neutral-300 mb-1.5">
                    الاسم الكامل
                  </label>
                  <input
                    ref={nameRef}
                    type="text"
                    placeholder="اكتب اسمك"
                    className="w-full px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 focus:border-orange-400 focus:outline-none text-sm text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs text-neutral-300 mb-1.5">
                    البريد الإلكتروني
                  </label>
                  <input
                    ref={emailRef}
                    type="email"
                    placeholder="example@email.com"
                    className="w-full px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 focus:border-orange-400 focus:outline-none text-sm text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs text-neutral-300 mb-1.5">
                    رسالتك
                  </label>
                  <textarea
                    ref={messageRef}
                    rows="4"
                    placeholder="اكتب سؤالك أو رسالتك..."
                    className="w-full px-4 py-2.5 rounded-xl bg-neutral-900 border border-neutral-800 focus:border-orange-400 focus:outline-none text-sm text-white resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-orange-500 hover:bg-orange-400 text-white font-bold text-sm transition cursor-pointer"
                >
                  إرسال الرسالة
                </button>
              </form>

              {submittedMessage && (
                <div className="mt-4 p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 text-sm font-semibold flex items-center justify-center gap-2">
                  <FaCheckCircle className="w-4 h-4 shrink-0" />
                  <span>تم تسجيل بياناتك</span>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default About;
