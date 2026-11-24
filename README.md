# Harmesh Singh Technical Services — Website

## Pages
- index.html               -> Home
- services.html            -> Saari services
- gypsum-ceiling-dubai.html, carpentry-dubai.html, painting-dubai.html -> har main service ka apna page
- gallery.html             -> Our Work (saari photos, filter ke sath)
- about.html               -> About us
- contact.html             -> Quote form, numbers, map

## Files
- content.js   -> SAARA TEXT, NUMBERS AUR PHOTOS YAHAN SE BADLEIN (saare pages ke liye aik hi file)
- style.css    -> design aur rang (sab se upar :root mein rang badal sakte hain)
- script.js    -> functionality (chhedne ki zarurat nahi)
- images/      -> photos ka folder
- Service page ki details (What we do, FAQ) bhi content.js mein `featured:` ke andar hain.

## Photo kaise lagayein
1. Photo ko `images` folder mein daalein, misal: `images/ceiling-1.jpg`
2. `content.js` kholein, `gallery:` wali list mein ye line add karein:
   { file: "images/ceiling-1.jpg", category: "gypsum", title: "False ceiling, JVC" },
3. Save karein. Bas.
- Photo hatani ho: wo poori line delete kar dein.
- Category options: gypsum, carpentry, painting, tiling, other
- Service ki badi photo: `featured:` mein `image: "images/naam.jpg"`
- Hero (sab se upar) photos: `heroImages: ["images/hero-1.jpg", "images/hero-2.jpg"]`
  Photos daalte hi hero full-screen slideshow ban jata hai (har 6 second baad photo badalti hai).
  Khali `[]` chhorein to animated room design dikhega.
  Hero photos chouri (landscape) aur kam az kam 1600px wide honi chahiye.

## Computer pe dekhna
index.html pe double click karein. Browser mein khul jayegi.

## Live karna (GitHub + Vercel)
1. GitHub pe nayi repository banayein (misal: harmesh-singh-website)
2. "Add file > Upload files" se ye saari files aur images folder upload karein
3. vercel.com > Add New Project > wo repository select > Deploy
4. Domain: Vercel project > Settings > Domains mein client ka domain add karein
Aage se photo add karni ho: GitHub pe images folder mein upload karein, content.js edit karein (pencil icon), Commit. Vercel khud update kar dega.
