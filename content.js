/* =================================================================
   CONTENT FILE  —  Website ki saari TEXT aur PHOTOS yahan se badlein
   (Ye aik file SAARE pages ke liye hai)
   -----------------------------------------------------------------
   Rules (bas 3 cheezein yaad rakhein):
   1. Sirf "  " (double quotes) ke andar ka text badlein.
   2. Har line ke aakhir wala comma ( , ) mat hatayein.
   3. Photo lagani ho: photo ko "images" folder mein daalein,
      phir neeche uska naam likhein, jaise: "images/ceiling-1.jpg"
      Photo hatani ho: us poori line ko delete kar dein.
   ================================================================= */

window.SITE = {

  /* ---------- BUSINESS DETAILS ---------- */
  business: {
    name: "Harmesh Singh Technical Services",
    nameArabic: "مؤسسة هارميش سينغ للخدمات الفنية",
    address: "Office 1912, Business Bay, Dubai, UAE",
    mapQuery: "Business Bay, Dubai",              // Google Map isi se banega
    email: "harmeshsingh038@gmail.com",
    hours: "Saturday to Thursday, 8 am to 8 pm",   // client se confirm karein
    mainWhatsapp: "971557684156",                  // quote form isi number pe jayega (+ aur space ke bagair)
    mainPhone: "+971 55 768 4156",
    since: "2023",

    // HERO PHOTOS (Home page ke sab se upar full-screen slideshow).
    // Khali [] chhorein to animated room design dikhega.
    //   heroImages: ["images/hero-1.jpg", "images/hero-2.jpg", "images/hero-3.jpg"]
    heroImages: []
  },

  /* ---------- CONTACT PEOPLE ---------- */
  contacts: [
    { name: "Harmesh Singh",   role: "Owner", phone: "+971 55 768 4156", whatsapp: "971557684156" },
    { name: "Amanpreet Singh", role: "",      phone: "+971 52 767 6187", whatsapp: "971527676187" }
  ],

  /* ---------- 3 MAIN SERVICES (har aik ka apna page hai) ----------
     image: "" khali ho to design texture dikhega. Photo ho to naam likhein. */
  featured: [
    {
      id: "gypsum",
      page: "gypsum-ceiling-dubai.html",
      title: "Gypsum ceilings & partitions",
      text: "Flat and designer false ceilings, cove lighting pockets, bulkheads and light partitions for villas, apartments, offices and shops.",
      intro: "A good ceiling changes the whole room. We design and fit gypsum false ceilings, bulkheads and partition walls with clean joints, a level finish and neat light cut-outs, ready for paint.",
      points: ["False ceiling & bulkheads", "Gypsum partition walls", "Cove & hidden light details", "Access panels & repairs"],
      image: "images/gypsum.jpg",
      types: [
        { title: "Designer false ceilings", text: "Layered and stepped ceilings with cove lighting, curtain pelmets and spot-light cut-outs." },
        { title: "Gypsum partitions", text: "Light partition walls to split rooms, make offices or build a TV wall, with insulation if needed." },
        { title: "Bulkheads & boxing", text: "Hide AC ducts, pipes and wiring behind a clean, straight gypsum bulkhead." },
        { title: "Repair & patching", text: "Fix cracked joints, water-damaged boards and old access panels, then match the paint." }
      ],
      faq: [
        { q: "How long does a false ceiling take?", a: "A normal living room is usually framed, boarded and finished in a few days. We give you the exact timeline in the written quote." },
        { q: "Can you add lights in the ceiling?", a: "Yes. We plan spot lights and cove LED strips with the ceiling design and our electrician wires them." },
        { q: "Do you paint the ceiling too?", a: "Yes. Gypsum work, putty and painting are done by the same team, so you get one finished job." }
      ]
    },
    {
      id: "carpentry",
      page: "carpentry-dubai.html",
      title: "Carpentry & wood flooring",
      text: "Doors, wardrobes, kitchen cabinet repairs, skirting and wood or laminate flooring, measured on site and fitted by our own carpenters.",
      intro: "From a squeaking door to a full built-in wardrobe, our carpenters measure on site and build to fit your space. We also lay wood and laminate floors with proper levelling and skirting.",
      points: ["Doors & frames", "Wardrobes & cabinets", "Wood & laminate flooring", "Skirting & shelving"],
      image: "images/carpentry.jpg",
      types: [
        { title: "Built-in wardrobes", text: "Made to the size of your wall with shelves, hanging space and soft-close doors." },
        { title: "Doors & frames", text: "New doors, frame repairs, locks, hinges and doors that no longer close properly." },
        { title: "Wood & laminate flooring", text: "Floor levelling, underlay, flooring and matching skirting in one job." },
        { title: "Kitchen & cabinet repairs", text: "Replace hinges, shutters and worktops, or refresh old cabinets." }
      ],
      faq: [
        { q: "Can you match my existing doors or cabinets?", a: "Usually yes. Send us a photo and we will suggest the closest finish." },
        { q: "Do you remove old flooring?", a: "Yes. We remove the old floor, level the base and take the waste away." },
        { q: "Do you work in rented apartments?", a: "Yes. We often do move-in and move-out repairs for tenants and landlords." }
      ]
    },
    {
      id: "painting",
      page: "painting-dubai.html",
      title: "Painting & wallpaper",
      text: "Interior and exterior painting with proper wall prep, crack filling and two-coat finish. Furniture covered, floors protected.",
      intro: "Painting looks simple until it is done badly. We fill cracks, sand and prime before we paint, cover your furniture and floors, and leave the place clean when we finish.",
      points: ["Interior & exterior paint", "Move-in / move-out repaint", "Wallpaper fixing", "Crack & damp patch repair"],
      image: "images/painting.jpg",
      types: [
        { title: "Apartment & villa repaint", text: "Full repaint for move-in, move-out or a fresh look, done room by room." },
        { title: "Feature walls", text: "Bold colour, textured paint or wallpaper on one wall to lift the room." },
        { title: "Exterior painting", text: "Weather-resistant paint for boundary walls, facades and outdoor areas." },
        { title: "Wallpaper fixing", text: "Old wallpaper removed, walls prepared and new wallpaper fixed with straight joins." }
      ],
      faq: [
        { q: "Do I need to move my furniture?", a: "No. We move and cover furniture and protect the floors before we start." },
        { q: "Can you help choose colours?", a: "Yes. We can bring colour cards and test patches so you see the colour on your own wall." },
        { q: "How many coats do you apply?", a: "Normally a primer where needed and two finish coats. The quote lists exactly what is included." }
      ]
    }
  ],

  /* ---------- BAAQI SERVICES (Services page aur Home pe list) ----------
     icon ke options: tile, ac, plaster, bolt, pipe, gear, wallpaper */
  services: [
    { icon: "tile",      title: "Floor & wall tiling",        text: "Ceramic, porcelain and marble tiles for floors, bathrooms and kitchens." },
    { icon: "ac",        title: "AC & ventilation",           text: "Installation, servicing, duct cleaning and air filtration." },
    { icon: "plaster",   title: "Plaster works",              text: "Wall plastering, patching and surface preparation." },
    { icon: "bolt",      title: "Electrical maintenance",     text: "Sockets, switches, lights, DB checks and fittings repair." },
    { icon: "pipe",      title: "Plumbing & sanitary",        text: "Leaks, heaters, mixers, WC and bathroom fittings." },
    { icon: "gear",      title: "Electromechanical",          text: "Installation and maintenance of pumps, motors and equipment." },
    { icon: "wallpaper", title: "Annual maintenance",         text: "One team for all repairs in your villa, flat or office." }
  ],

  /* ---------- PHOTO GALLERY (Home pe pehli 8, Our Work page pe sab) ----------
     category ke options: gypsum, carpentry, painting, tiling, other
     NAYI PHOTO: photo "images" folder mein daalein aur aik line add karein:
       { file: "images/naam.jpg", category: "gypsum", title: "Photo ka naam" },
     PHOTO HATANI: poori line delete kar dein.
     file: "" khali ho to design texture dikhega (jab tak asli photo na aaye). */
  gallery: [
    { file: "images/gallery-1.jpg", category: "gypsum",    title: "Living room false ceiling, JVC" },
    { file: "images/gallery-2.jpg", category: "painting",  title: "Villa repaint, Al Barsha" },
    { file: "images/gallery-3.jpg", category: "carpentry", title: "Built-in wardrobe, Dubai Marina" },
    { file: "images/gallery-4.jpg", category: "gypsum",    title: "Office partition, Business Bay" },
    { file: "images/gallery-5.jpg", category: "tiling",    title: "Bathroom tiling, Al Nahda" },
    { file: "images/gallery-6.jpg", category: "carpentry", title: "Wood flooring, Arabian Ranches" },
    { file: "images/gallery-7.jpg", category: "painting",  title: "Feature wall, Downtown" },
    { file: "images/gallery-8.jpg", category: "other",     title: "AC servicing, Deira" }
  ],

  /* ---------- AREAS WE COVER ---------- */
  areas: [
    "Business Bay", "Downtown", "Dubai Marina", "JLT", "JVC", "Al Barsha",
    "Arabian Ranches", "Mirdif", "Deira", "Bur Dubai", "Al Nahda", "Silicon Oasis",
    "Palm Jumeirah", "International City", "Dubai Hills", "Sharjah (on request)"
  ]
};
