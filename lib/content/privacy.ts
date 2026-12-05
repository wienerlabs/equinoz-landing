import type { L } from '@/lib/i18n'
import { site } from '@/lib/site'

export type PrivacyBlock = { text: L } | { list: L[] }
export type PrivacySection = { id: L; title: L; blocks: PrivacyBlock[] }

const email = site.email
const whatsapp = site.whatsapp.display

export const privacy = {
  seo: {
    title: { tr: 'Gizlilik bildirimi', en: 'Privacy notice' },
    description: {
      tr: 'Equinoz’un WhatsApp, web sitesi formu ve e-posta yoluyla aldığı kişisel bilgileri neden ve nasıl kullandığı, WhatsApp’taki otomatik asistan ve haklarınız.',
      en: 'Why and how Equinoz uses the personal information it receives by WhatsApp, the website form and email, the automated assistant on WhatsApp, and your rights.',
    },
  },
  title: { tr: 'Gizlilik bildirimi', en: 'Privacy notice' },
  lead: {
    tr: 'Bize WhatsApp’tan, web sitemizdeki formdan ya da e-postayla yazdığınızda bazı kişisel bilgilerinizi alırız. Bu sayfada hangi bilgileri neden aldığımızı, kimlerin bizim adımıza işlediğini ve haklarınızı sade bir dille anlatıyoruz.',
    en: 'When you write to us on WhatsApp, through the form on our website or by email, we receive some of your personal information. This page explains in plain words what we receive and why, who processes it on our behalf, and what your rights are.',
  },
  updatedLabel: { tr: 'Son güncelleme', en: 'Last updated' },
  updated: { tr: '5 Aralık 2026', en: '5 December 2026' },
  onThisPage: { tr: 'Bu sayfada', en: 'On this page' },
  sections: [
    {
      id: { tr: 'biz-kimiz', en: 'who-we-are' },
      title: { tr: 'Biz kimiz', en: 'Who we are' },
      blocks: [
        {
          text: {
            tr: 'Kişisel bilgilerinizden sorumlu olan şirket (veri sorumlusu) Equinoz LLC’dir. Equinoz LLC, Birleşik Arap Emirlikleri’nde, Dubai’de kurulu bir Mainland şirketidir.',
            en: 'The company responsible for your personal information (the controller) is Equinoz LLC, a mainland company in Dubai, United Arab Emirates.',
          },
        },
        {
          text: {
            tr: `Gizlilikle ilgili her soru ve talebiniz için ${email} adresine yazabilirsiniz. WhatsApp numaramız: ${whatsapp}.`,
            en: `For any privacy question or request, write to ${email}. Our WhatsApp number is ${whatsapp}.`,
          },
        },
      ],
    },
    {
      id: { tr: 'bilgileri-nasil-aliriz', en: 'how-we-receive-it' },
      title: { tr: 'Bilgilerinizi nasıl alırız', en: 'How we receive your information' },
      blocks: [
        { text: { tr: 'Kişisel bilgilerinizi üç yoldan alırız:', en: 'We receive personal information in three ways:' } },
        {
          list: [
            {
              tr: `WhatsApp Business numaramız (${whatsapp}).`,
              en: `Our WhatsApp Business number (${whatsapp}).`,
            },
            {
              tr: 'Web sitemizdeki iletişim formu. Form bugün yazdıklarınızı hazır bir WhatsApp ya da e-posta mesajı olarak açar; ileride talebinizi bize doğrudan da iletebilir.',
              en: 'The contact form on our website. Today the form opens what you typed as a ready WhatsApp or email message; in future it may also send your request to us directly.',
            },
            { tr: `E-posta (${email}).`, en: `Email (${email}).` },
          ],
        },
      ],
    },
    {
      id: { tr: 'hangi-bilgiler', en: 'what-we-collect' },
      title: { tr: 'Hangi bilgileri alırız', en: 'What we collect' },
      blocks: [
        {
          text: {
            tr: 'WhatsApp’tan yazdığınızda ya da formu doldurduğunuzda şu bilgileri alabiliriz:',
            en: 'When you write to us on WhatsApp or fill in the form, we may receive:',
          },
        },
        {
          list: [
            { tr: 'Adınız ve soyadınız.', en: 'Your name and surname.' },
            {
              tr: 'Telefon numaranız; WhatsApp’tan yazdıysanız WhatsApp numaranız ve WhatsApp profil adınız.',
              en: 'Your phone number; if you write on WhatsApp, your WhatsApp number and WhatsApp profile name.',
            },
            { tr: 'Paylaşırsanız e-posta adresiniz.', en: 'Your email address, if you give it.' },
            { tr: 'Uyruğunuz ve pasaport türünüz.', en: 'Your nationality and passport type.' },
            { tr: 'Yaşadığınız ülke.', en: 'Your country of residence.' },
            {
              tr: 'Bizi nereden duyduğunuz. Meta bu bilgiyi bize iletirse, geldiğiniz reklam ya da gönderi; formda ise formu hangi sayfamızdan gönderdiğiniz.',
              en: 'How you heard of us. If Meta passes it on, the ad or post you came from; on the form, the page of our website you sent it from.',
            },
            {
              tr: 'İlgilendiğiniz hizmetler: şirket kuruluşu, oturum vizesi, kurumsal banka hesabı, muhasebe, KDV ve Kurumlar Vergisi, bordro, family office ve holding yapılanması, yatırım danışmanlığı, QFZP ve gayrimenkul.',
              en: 'The services you are interested in: company formation, residence visa, corporate bank account, accounting, VAT and Corporate Tax, payroll, family office and holding structures, investment advisory, QFZP and real estate.',
            },
            { tr: 'İhtiyacınızı anlatan açıklamanız.', en: 'Your description of what you need.' },
            {
              tr: 'BAE’de hâlihazırda bir şirketiniz olup olmadığı; mevcut işiniz ve planlarınızla ilgili ayrıntılar.',
              en: 'Whether you already have a company in the UAE, and details about your existing business and your plans.',
            },
            { tr: 'Mesajlarınızın içeriği.', en: 'The content of your messages.' },
          ],
        },
        {
          text: {
            tr: 'Sesli mesaj, fotoğraf ya da belge gönderirseniz bunlar bize ulaşır; ancak otomatik asistanımız bunları okumaz.',
            en: 'If you send voice notes, photos or documents, they reach us, but our automated assistant does not read them.',
          },
        },
      ],
    },
    {
      id: { tr: 'neden-kullaniriz', en: 'why-we-use-it' },
      title: { tr: 'Bilgilerinizi neden kullanırız', en: 'Why we use your information' },
      blocks: [
        { text: { tr: 'Bu bilgileri şunlar için kullanırız:', en: 'We use this information to:' } },
        {
          list: [
            { tr: 'Talebinizi yanıtlamak.', en: 'Answer your request.' },
            { tr: 'Size hangi hizmetlerimizin uygun olduğunu anlamak.', en: 'Understand which of our services fit you.' },
            { tr: 'İlk görüşmeyi ve size özel teklifi hazırlamak.', en: 'Prepare the first meeting and a proposal for you.' },
            { tr: 'Hizmetlerimizi sunmak.', en: 'Provide our services.' },
          ],
        },
      ],
    },
    {
      id: { tr: 'otomatik-asistan', en: 'automated-assistant' },
      title: { tr: 'WhatsApp’taki otomatik asistan', en: 'The automated assistant on WhatsApp' },
      blocks: [
        {
          text: {
            tr: 'WhatsApp numaramıza ilk kez yazdığınızda size otomatik bir asistan yanıt verebilir. Asistan ilk mesajında Equinoz’un otomatik asistanı olduğunu ve görüşmeyi bir çalışma arkadaşımızın sürdüreceğini söyler.',
            en: 'When you write to our WhatsApp number for the first time, an automated assistant may answer. In its first message it says that it is Equinoz’s automated assistant and that a colleague will continue the conversation.',
          },
        },
        {
          text: {
            tr: 'Asistan yukarıdaki soruları sorar, talebinizi not alır ve görüşmeyi ekibimizden birine aktarır. Fiyat vermez. Hukuki, vergisel ya da vize uygunluğu konusunda tavsiye vermez. Hakkınızda hiçbir karar almaz.',
            en: 'The assistant asks the questions listed above, takes down your request and hands the conversation to a member of our team. It does not give prices. It does not give legal, tax or visa-eligibility advice. It makes no decisions about you.',
          },
        },
        {
          text: {
            tr: 'Ekibimizden biri yazışmanın özetini okur ve görüşmeyi devralır. İstediğiniz an bir insanla görüşmek istediğinizi yazabilirsiniz; asistan o anda durur.',
            en: 'A member of our team reads the summary and takes over. You can ask for a person at any time, and the assistant stops.',
          },
        },
        {
          text: {
            tr: `Asistanla konuşmak istemiyorsanız bunu yazmanız ya da ${email} adresine e-posta göndermeniz yeterli.`,
            en: `If you would rather not talk to the assistant, just say so, or email ${email}.`,
          },
        },
      ],
    },
    {
      id: { tr: 'saklama-ve-hizmet-saglayicilar', en: 'storage-and-providers' },
      title: {
        tr: 'Bilgileriniz nerede tutulur, kimler işler',
        en: 'Where your information is kept and who processes it',
      },
      blocks: [
        {
          text: {
            tr: 'Bilgilerinizi bizim adımıza şu hizmet sağlayıcılar işler:',
            en: 'These providers process your information on our behalf:',
          },
        },
        {
          list: [
            {
              tr: 'Ofis sistemimiz Microsoft Azure üzerinde, BAE’deki UAE North bölgesinde çalışır.',
              en: 'Our office system runs on Microsoft Azure, in the UAE North region in the UAE.',
            },
            { tr: 'E-postamız Microsoft 365 üzerinde çalışır.', en: 'Our email runs on Microsoft 365.' },
            {
              tr: 'WhatsApp mesajları Meta (WhatsApp) ve Meta’nın WhatsApp Business çözüm ortağı 360dialog (Almanya) üzerinden geçer.',
              en: 'WhatsApp messages pass through Meta (WhatsApp) and 360dialog, Meta’s WhatsApp Business Solution Provider, based in Germany.',
            },
            {
              tr: 'Otomatik asistan, ABD merkezli Anthropic’in yapay zekâ modeli Claude ile çalışır.',
              en: 'The automated assistant runs on Claude, an AI model by the US-based provider Anthropic.',
            },
            {
              tr: 'Web sitemiz ve formumuz, web sitemizi barındıran hizmet sağlayıcı üzerinde çalışır.',
              en: 'Our website and its form run on our website hosting provider.',
            },
          ],
        },
        {
          text: {
            tr: 'Kişisel verilerinizi satmayız. İzniniz olmadan, talebinizle ilgisi olmayan pazarlama için kullanmayız.',
            en: 'We do not sell personal data. We do not use it for unrelated marketing without your consent.',
          },
        },
      ],
    },
    {
      id: { tr: 'ne-kadar-sakliyoruz', en: 'how-long-we-keep-it' },
      title: { tr: 'Ne kadar süre saklarız', en: 'How long we keep it' },
      blocks: [
        {
          text: {
            tr: 'Bilgilerinizi, talebinizi yanıtlamak ve size hizmet vermek için gerektiği sürece ve BAE mevzuatının gerektirdiği süre boyunca saklarız. Sonrasında siler ya da anonim hâle getiririz.',
            en: 'We keep your information for as long as we need it to handle your request and provide our services, and for as long as UAE law requires. After that, we delete it or make it anonymous.',
          },
        },
      ],
    },
    {
      id: { tr: 'haklariniz', en: 'your-rights' },
      title: { tr: 'Haklarınız', en: 'Your rights' },
      blocks: [
        { text: { tr: 'Kişisel bilgilerinizle ilgili olarak:', en: 'You can:' } },
        {
          list: [
            {
              tr: 'Hakkınızda tuttuğumuz bilgilere erişim talep edebilirsiniz.',
              en: 'Ask for access to the information we hold about you.',
            },
            {
              tr: 'Yanlış ya da eksik bilgilerin düzeltilmesini talep edebilirsiniz.',
              en: 'Ask us to correct information that is wrong or incomplete.',
            },
            { tr: 'Bilgilerinizin silinmesini talep edebilirsiniz.', en: 'Ask us to delete your information.' },
            {
              tr: 'Bilgilerinizin işlenmesine itiraz edebilir ya da işlenmesinin kısıtlanmasını talep edebilirsiniz.',
              en: 'Object to our processing of it, or ask us to restrict it.',
            },
            { tr: 'Verdiğiniz izni geri alabilirsiniz.', en: 'Withdraw consent you have given.' },
          ],
        },
        {
          text: {
            tr: `Bunlar için ${email} adresine yazmanız yeterli. Talebinizi, yürürlükteki BAE mevzuatının öngördüğü süre içinde yanıtlarız.`,
            en: `To do any of this, email ${email}. We answer within the period set by applicable UAE law.`,
          },
        },
      ],
    },
    {
      id: { tr: 'gecerli-hukuk', en: 'governing-law' },
      title: { tr: 'Geçerli hukuk', en: 'Governing law' },
      blocks: [
        {
          text: {
            tr: 'Bu bildirim, Birleşik Arap Emirlikleri’nin yürürlükteki kişisel verilerin korunması mevzuatına tabidir.',
            en: 'This notice is governed by the applicable data protection law of the United Arab Emirates.',
          },
        },
      ],
    },
  ] satisfies PrivacySection[],
}
