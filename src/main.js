
import { BUSINESS } from "./config.js";
import "./styles.css";
import logoMark from "./assets/logo-mark.png";
import heroTins from "./assets/hero-tins.jpg";
import brake1 from "./assets/brake-1.jpg";
import brake2 from "./assets/brake-2.jpg";
import brake3 from "./assets/brake-3.jpg";
import olive1 from "./assets/olive-1.jpg";
import olive2 from "./assets/olive-2.jpg";
import olive3 from "./assets/olive-3.jpg";
import olive4 from "./assets/olive-4.jpg";
import fDrOrange from "./assets/food-dr-orange.jpg";
import fGhee from "./assets/food-ghee.jpg";
import fDrBlue from "./assets/food-dr-blue.jpg";
import fPropre from "./assets/food-propre.jpg";
import fOats from "./assets/food-oats.jpg";
import fGheePair from "./assets/food-ghee-pair.jpg";
import fHoney from "./assets/food-honey.jpg";
import fPanjeeri from "./assets/food-panjeeri.jpg";
import dryPoster from "./assets/dry-poster.jpg";
import dryPrinted from "./assets/dry-printed.jpg";
import dryPlain from "./assets/dry-plain.jpg";
import milkTin from "./assets/milk-tin.jpg";
import customPrinted from "./assets/custom-printed.jpg";
import goldenTins from "./assets/golden-tins.jpg";
import aboutHero from "./assets/about-hero.jpg";

const image = {
  hero: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=2000&q=85",
  tins: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=1200&q=85",
  food: "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=85",
  olive: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=1200&q=85",
  production: "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=1400&q=85",
  dryfruit: "https://images.unsplash.com/photo-1599599810694-b5ac4ddc7d7b?auto=format&fit=crop&w=1200&q=85",
  soap: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?auto=format&fit=crop&w=1200&q=85",
  milk: "https://images.unsplash.com/photo-1563636619-e9143da7973b?auto=format&fit=crop&w=1200&q=85"
};

const products = [
  { title:"Food-grade tin containers", category:"Food packaging", text:"Tin packaging options for products where material selection and intended use matter.", image:fDrOrange, image2:fGhee, href:"/food-grade" },
  { title:"Non-food-grade tin containers", category:"General packaging", text:"Packaging solutions for wax, soap, personal care and selected industrial applications.", image:brake3, href:"/non-food-grade" },
  { title:"Olive oil & edible oil tins", category:"Oil packaging", text:"A range of tin formats for olive oil, ghee and other edible oil products.", image:olive1, href:"/olive-oil" },
  { title:"Dry fruit & confectionery tins", category:"Food packaging", text:"Distinctive metal packaging for dry fruits, sweets, cakes and specialty foods.", image:dryPrinted, href:"/dry-fruit" },
  { title:"Powdered milk packaging", category:"Food packaging", text:"Tin packaging options for powdered milk and other dry food products. Sample label design shown; we supply the tins.", image:milkTin, href:"/food-grade" },
  { title:"Custom printed tins", category:"Custom solutions", text:"Printed packaging developed around your product, dimensions and brand artwork.", image:customPrinted, href:"/custom-packaging" }
];

const routes = {
  "/": { title:"Packaging that carries your brand forward.", desc:"Tin packaging solutions for businesses that care about product, presentation and partnership.", render:home },
  "/about": { title:"Built around practical packaging partnerships.", desc:"Prime Tijarat connects businesses with tin packaging solutions backed by manufacturing experience.", render:about },
  "/products": { title:"Tin packaging for different products and industries.", desc:"Explore packaging categories and start a conversation about the right format for your product.", render:productsPage },
  "/food-grade": { title:"Food-grade packaging begins with the right specification.", desc:"Discuss your product, filling process and packaging requirements with our team.", render:foodPage },
  "/non-food-grade": { title:"Packaging for products beyond the pantry.", desc:"Tin packaging options for soap, wax and selected non-food applications.", render:nonFoodPage },
  "/olive-oil": { title:"Olive oil & edible oil tins.", desc:"More tin formats for olive and edible oils.", render:olivePage },
  "/dry-fruit": { title:"Dry fruit & confectionery tins.", desc:"Round tins for dry fruits, sweets and gifts.", render:dryFruitPage },
  "/custom-packaging": { title:"Your product. Your dimensions. Your identity.", desc:"Explore custom tin packaging and printed solutions for your brand.", render:customPage },
  "/industries": { title:"Serving brands across product categories.", desc:"Packaging conversations shaped around the product being packed and the market it serves.", render:industriesPage },
  "/capabilities": { title:"Manufacturing experience. Practical solutions.", desc:"A closer look at the packaging capabilities and production context behind Prime Tijarat.", render:capabilitiesPage },
  "/contact": { title:"Let's talk packaging.", desc:"Tell us what you are looking to pack. We'll help you take the next step.", render:contactPage },
  "/quote": { title:"Request a packaging quotation.", desc:"Share your product, size, quantity and printing requirements to start a quotation.", render:quotePage }
};

const navItems = [
  ["Home","/"],["About","/about"],["Products","/products"],["Industries","/industries"],["Capabilities","/capabilities"],["Contact","/contact"]
];

function link(path,label,cls="") { return `<a class="${cls}" href="#${path}">${label}</a>`; }
function header(active) {
  return `<header class="site-header"><a class="brand" href="#/" aria-label="Prime Tijarat home"><img class="brand-mark" src="${logoMark}" alt=""><span class="brand-copy"><strong>PRIME TIJARAT</strong><small>YOUR PARTNER IN EVERY DEAL</small></span></a>
  <button class="menu-toggle" aria-label="Toggle navigation" aria-expanded="false"><span></span><span></span></button>
  <nav class="main-nav" aria-label="Main navigation">${navItems.map(([n,p])=>link(p,n,active===p?"active":"")).join("")}${link("/quote","Request a quote","nav-cta")}</nav></header>`;
}
function footer() {
 return `<footer class="footer"><div class="footer-top"><div><a class="brand brand-light" href="#/"><img class="brand-mark" src="${logoMark}" alt=""><span class="brand-copy"><strong>PRIME TIJARAT</strong><small>YOUR PARTNER IN EVERY DEAL</small></span></a><p class="footer-note">Your partner in every deal.<br>Business-to-business tin packaging solutions.</p></div><div><h4>Explore</h4>${link("/products","Products")}${link("/food-grade","Food-grade packaging")}${link("/non-food-grade","Non-food-grade packaging")}${link("/custom-packaging","Custom solutions")}</div><div><h4>Company</h4>${link("/about","About us")}${link("/industries","Industries")}${link("/capabilities","Capabilities")}${link("/contact","Contact")}</div><div><h4>Start a conversation</h4><p>${BUSINESS.phoneDisplay}</p><p>${BUSINESS.email}</p><p>${BUSINESS.location}</p>${link("/quote","Request a quotation","footer-link-cta")}</div></div><div class="footer-bottom"><span>© ${new Date().getFullYear()} Prime Tijarat. All rights reserved.</span><span>Manufacturing facility: ${BUSINESS.parentFacility}</span></div></footer>`;
}
function shell(path,content) {
 const r=routes[path]||routes["/"];
 return `${header(path)}<main id="main-content">${content}</main>${footer()}<a class="floating-quote" href="#/quote">Request a quote <span>↗</span></a>`;
}
function pageHero(eyebrow,title,desc,photo="") {
 return `<section class="page-hero ${photo?"with-photo":""}" ${photo?`style="--hero-image:url('${photo}')"`:""}><div class="page-hero-inner"><p class="eyebrow">${eyebrow}</p><h1>${title}</h1><p class="lead">${desc}</p></div></section>`;
}
function sectionHead(kicker,title,desc="") { return `<div class="section-head"><p class="eyebrow">${kicker}</p><h2>${title}</h2>${desc?`<p>${desc}</p>`:""}</div>`; }
function cardGrid(items) {
 return `<div class="product-grid">${items.map(p=>`<div class="product-item"><a class="product-card" href="#${p.href}"><div class="product-image${p.image2?" duo":""}"><img src="${p.image}" alt="${p.title}" loading="lazy">${p.image2?`<img src="${p.image2}" alt="${p.title}" loading="lazy">`:""}</div><div class="product-card-body"><span class="card-kicker">${p.category}</span><h3>${p.title}</h3><p>${p.text}</p><span class="text-link">Explore solution <b>↗</b></span></div></a><a class="wa-quote" href="https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(`Hello Prime Tijarat, I would like a quotation for: ${p.title}`)}" target="_blank" rel="noopener noreferrer">Quote on WhatsApp</a></div>`).join("")}</div>`;
}
function ctaBand(title,desc,button="Start a conversation",href="/quote") {
 return `<section class="cta-band"><div><p class="eyebrow">LET'S BUILD THE RIGHT FIT</p><h2>${title}</h2><p>${desc}</p></div>${link(href,`${button} <span>↗</span>`,"button button-light")}</section>`;
}
function home() {
 return `<section class="hero"><div class="hero-image" style="background-image:url('${heroTins}')"></div><div class="hero-shade"></div><div class="hero-content"><p class="eyebrow eyebrow-light">B2B TIN PACKAGING SOLUTIONS · PAKISTAN</p><h1>Packaging that<br><em>carries your brand.</em></h1><p>Thoughtful tin packaging solutions for food, consumer goods and growing businesses.</p><div class="hero-actions">${link("/products","Explore our products","button button-light")}${link("/about","Get to know us","button button-outline")}</div><div class="hero-foot"><span>YOUR PARTNER IN EVERY DEAL.</span><span>01 — PACKAGING SOLUTIONS</span></div></div></section>
 <section class="intro-section section-pad"><div class="intro-label"><span class="eyebrow">PRIME TIJARAT</span><span class="vertical-line"></span><span class="muted">A packaging partner</span></div><div class="intro-copy"><h2>Good packaging does more than contain a product. <em>It represents it.</em></h2><p>Prime Tijarat supplies tin packaging solutions to businesses across Pakistan. From everyday product requirements to custom printed formats, we help you explore packaging options that make sense for your product and your brand.</p>${link("/about","Discover Prime Tijarat ↗","text-link")}</div></section>
 <section class="section-pad soft-section">${sectionHead("OUR SOLUTIONS","A format for every product conversation.","Explore our packaging categories and tell us what you need to pack.")}${cardGrid(products.slice(0,3))}<div class="section-bottom">${link("/products","View all product categories ↗","text-link")}</div></section>
 <section class="split-section"><div class="split-image"><img class="real-photo" src="${goldenTins}" alt="Gold-finish round tin containers on a table" loading="lazy"></div><div class="split-copy"><p class="eyebrow">THE RIGHT SPECIFICATION MATTERS</p><h2>Food-grade or non-food-grade? Start with the product.</h2><p>Packaging selection depends on what goes inside, how it is filled, stored and transported. Our team can help you begin with the right questions.</p><div class="split-links">${link("/food-grade","Explore food-grade packaging ↗","text-link")}${link("/non-food-grade","Explore non-food-grade packaging ↗","text-link")}</div></div></section>
 <section class="section-pad">${sectionHead("MADE FOR BUSINESS","Packaging conversations built around your requirements.","Product, dimensions, quantity, artwork and intended use all matter. We work with you to understand the brief.")}<div class="value-grid"><article><span>01</span><h3>Product-first thinking</h3><p>Begin with the product and its intended application, not a one-size-fits-all container.</p></article><article><span>02</span><h3>Custom possibilities</h3><p>Discuss sizes, shapes, finishes and printed presentation based on feasibility.</p></article><article><span>03</span><h3>Manufacturing context</h3><p>Our supply work is connected to the experience of Wahid Tin Containers.</p></article></div></section>
 ${ctaBand("Have a product in mind? Let's talk packaging.","Share your requirements and start a practical conversation about your next tin packaging order.")}`;
}
function about() {
 return `${pageHero("ABOUT PRIME TIJARAT","A partner in the business of packaging.","Prime Tijarat supplies tin packaging solutions to businesses across Pakistan.",aboutHero).replace("with-photo","with-photo about-hero")}
 <section class="section-pad two-col"><div>${sectionHead("WHO WE ARE","Packaging supply, backed by manufacturing experience.")}</div><div class="prose"><p>Prime Tijarat is a B2B packaging supplier focused on helping businesses source tin containers for a range of product categories. We work with customers to understand the application, packaging format, quantity and presentation they require.</p><p>Our business is connected to Wahid Tin Containers, the parent manufacturing facility. This relationship informs our understanding of tin packaging and the practical considerations involved in taking a packaging requirement forward.</p><p>We believe a good supplier relationship is built on clear specifications, realistic expectations and consistent communication.</p></div></section>
 <section class="soft-section section-pad">${sectionHead("OUR APPROACH","Your product comes first.")}<div class="value-grid"><article><span>01</span><h3>Understand</h3><p>We start by understanding the product, intended use and order requirements.</p></article><article><span>02</span><h3>Explore</h3><p>We discuss suitable packaging formats, specifications and customization options.</p></article><article><span>03</span><h3>Coordinate</h3><p>We align on quotation details, artwork, quantities and next steps.</p></article></div></section>${ctaBand("Let's discuss what your business needs.","A clear brief is the best place to start.")}`;
}
function productsPage() {
 return `${pageHero("PRODUCT RANGE","Tin packaging for products with different needs.","Explore our main categories. Final suitability and specifications should always be confirmed against your product and application.")}<section class="section-pad">${cardGrid(products)}</section><section class="section-pad">${sectionHead("SIZE GUIDE","Our tin size range.","Confirm exact dimensions, capacity and availability with our team before ordering.")}<div class="size-wrap"><table class="size-table"><thead><tr><th>Format</th><th>Sizes</th><th>Details</th></tr></thead><tbody><tr><th scope="row">Round tins</th><td>65mm to 7.5 inch diameter</td><td>Easy open ends with plastic lids, or metal lids, depending on the format</td></tr><tr><th scope="row">Round 99mm</th><td>400g and 800g (same diameter, different height)</td><td>Easy open end and plastic lid</td></tr><tr><th scope="row">Round 73mm and 65mm</th><td>Ask us for heights and capacities</td><td>Easy open ends and plastic lids</td></tr><tr><th scope="row">Golden round cans</th><td>3 inch, 4 inch, 5.5 inch, 7.5 inch</td><td>Metal lids</td></tr><tr><th scope="row">Olive & edible oil tins</th><td>100ml, 250ml, 500ml, 1L, 4L</td><td>Ask us for dimensions</td></tr><tr><th scope="row">Brake oil tins</th><td>200ml, 350ml, 500ml, 750ml</td><td>65mm diameter, different heights</td></tr></tbody></table></div></section><section class="section-pad soft-section">${sectionHead("MINIMUM ORDER","Minimum order quantities.","Quantities are in pieces. For other formats, ask our team.")}<table class="size-table moq-table"><thead><tr><th>Tin</th><th>Printed</th><th>Plain</th></tr></thead><tbody><tr><th scope="row">Round 99mm, 400g</th><td data-label="Printed">16,000</td><td data-label="Plain">1,000</td></tr><tr><th scope="row">Round 99mm, 800g</th><td data-label="Printed">10,000</td><td data-label="Plain">1,000</td></tr><tr><th scope="row">Brake oil tins (each size)</th><td data-label="Printed">3,700</td><td data-label="Plain">Not available</td></tr><tr><th scope="row">Olive oil 100ml</th><td data-label="Printed">3,700</td><td data-label="Plain">1,000</td></tr><tr><th scope="row">Olive oil 250ml</th><td data-label="Printed">3,700</td><td data-label="Plain">1,000</td></tr><tr><th scope="row">Olive oil 500ml</th><td data-label="Printed">7,000</td><td data-label="Plain">500</td></tr><tr><th scope="row">Olive oil 1L</th><td data-label="Printed">7,000</td><td data-label="Plain">500</td></tr><tr><th scope="row">Olive oil 4L</th><td data-label="Printed">4,000</td><td data-label="Plain">500</td></tr></tbody></table><p class="moq-note"><strong>Retail orders:</strong> golden round cans from 3 inch to 7.5 inch are available in retail quantities of up to 60 pieces.</p></section>${ctaBand("Not sure which format is right?","Tell us what you are packing and we'll help you start with the right questions.")}`;
}
function olivePage() {
 return `${pageHero("EDIBLE OIL PACKAGING","Olive oil & edible oil tins.","More tin formats for olive and edible oils. Brand names are blurred; confirm sizes and specifications with our team.")}<section class="section-pad"><div class="shot-grid">${[olive2,olive4,olive3].map((src,i)=>`<img src="${src}" alt="Olive oil tin format ${i+1}" loading="lazy">`).join("")}</div></section>${ctaBand("Need tins for your oil?","Share your size and quantity and request a quotation.")}`;
}
function dryFruitPage() {
 return `${pageHero("GIFTS & CONFECTIONERY","Dry fruit & confectionery tins.","Round tins for dry fruits, sweets, announcements and gifting, plain or with custom stickers and printing.")}<section class="section-pad"><div class="shot-grid">${[dryPoster,dryPrinted,dryPlain].map((src,i)=>`<img src="${src}" alt="Dry fruit and gift tin ${i+1}" loading="lazy">`).join("")}</div></section>${ctaBand("Planning gift tins?","Share your occasion, design and quantity and request a quotation.")}`;
}
function foodPage() {
 return `${pageHero("FOOD-GRADE PACKAGING","The right food packaging starts with the right questions.","Discuss the product, contents, filling process and storage requirements before confirming a packaging specification.",image.food)}
 <section class="section-pad two-col"><div>${sectionHead("FOOD APPLICATIONS","Tin packaging for food businesses.")}</div><div class="prose"><p>Prime Tijarat supplies tin packaging options for food-related applications including edible oils, ghee, dry fruits, powdered milk, cakes and other food products.</p><p>Food contact suitability is specification-dependent. Material grade, internal coating, seams, closures, filling process and intended storage conditions must be assessed before a container is selected.</p><p>Do not assume that every tin container is suitable for every food product. Share your application with us so the relevant requirements can be discussed and verified.</p></div></section>
 <section class="soft-section section-pad">${sectionHead("PRODUCT CATEGORIES","Explore food packaging applications.")}${cardGrid(products.filter(p=>["Food packaging","Oil packaging"].includes(p.category)))}</section><section class="section-pad">${sectionHead("FOOD TINS","Milk, ghee and dry food formats.","Images are illustrative. The Prime Tijarat dry milk can is a sample label design; we supply the tins. Brand names and logos belong to their respective owners; confirm sizes and specifications with our team.")}<div class="shot-grid shot-grid-2">${[milkTin,fDrOrange,fGhee,fDrBlue,fPropre,fOats,fGheePair,fHoney,fPanjeeri,goldenTins].map((src,i)=>`<img src="${src}" alt="Food tin format ${i+1}" loading="lazy">`).join("")}</div></section><section class="section-pad">${sectionHead("OLIVE OIL TINS","Formats for olive and edible oils.","Brand names are blurred. Some images are illustrative; confirm sizes and specifications with our team.")}<div class="shot-grid shot-grid-2">${[olive1,olive2,olive3,olive4].map((src,i)=>`<img src="${src}" alt="Olive oil tin format ${i+1}" loading="lazy">`).join("")}</div></section>${ctaBand("Tell us what goes inside.","Share your product and intended use so we can discuss suitable packaging options.")}`;
}
function nonFoodPage() {
 return `${pageHero("NON-FOOD-GRADE PACKAGING","Purpose-built packaging beyond food.","Tin packaging options for selected non-food product categories, with format and finish shaped around the application.",image.soap)}
 <section class="section-pad two-col"><div>${sectionHead("NON-FOOD APPLICATIONS","A different product. A different packaging brief.")}</div><div class="prose"><p>Non-food tin packaging can serve a wide range of product and presentation needs. Prime Tijarat works with businesses exploring tins for soap, wax and selected general-purpose applications.</p><p>Compatibility depends on the contents and conditions of use. Chemical interaction, corrosion resistance, closure requirements and handling should be reviewed before finalizing a specification.</p><p>Share the product details and we can help identify what needs to be considered.</p></div></section><section class="section-pad">${sectionHead("BRAKE FLUID PACKAGING","Dome-top tins for brake fluid.","Custom printed formats. Designs shown are for illustration; confirm sizes and specifications with our team.")}<div class="shot-grid">${[brake1,brake2,brake3].map((src,i)=>`<img src="${src}" alt="Brake fluid tin design ${i+1}" loading="lazy">`).join("")}</div></section>${ctaBand("Have a non-food packaging requirement?","Let's discuss the product, format, quantity and finish.")}`;
}
function customPage() {
 return `${pageHero("CUSTOM PACKAGING","Make the packaging recognizably yours.","Explore custom tin packaging options shaped around your product dimensions, brand artwork and order requirements.",customPrinted)}
 <section class="section-pad two-col"><div>${sectionHead("CUSTOM SOLUTIONS","From a packaging brief to a considered format.")}</div><div class="prose"><p>Custom packaging can involve dimensions, container shape, printing, finish, closure and other product-specific requirements. Feasibility depends on the design, tooling, materials, production method and order quantity.</p><p>For a useful first discussion, share your reference images or artwork, target dimensions, expected quantity and intended product. We can then identify the information needed for a quotation.</p></div></section>
 <section class="soft-section section-pad">${sectionHead("WHAT TO SHARE","A stronger brief makes a better starting point.")}<div class="value-grid"><article><span>01</span><h3>Product & use</h3><p>What will the container hold? How will it be filled and used?</p></article><article><span>02</span><h3>Size & quantity</h3><p>Share target dimensions and estimated order volume.</p></article><article><span>03</span><h3>Artwork & references</h3><p>Provide design files, sketches or examples of the finish you want.</p></article></div></section>${ctaBand("Have a custom idea?","Send us your brief and reference artwork.","Request a custom quote")}`;
}
function industriesPage() {
 const inds=[["Food & edible oils","Tins for olive oil, ghee, dry fruits, powdered milk and other food products."],["Personal care & soap","Packaging options for soap and selected personal care products."],["Wax & specialty products","Tin formats for wax and other suitable non-food applications."],["Bakeries & confectionery","Packaging ideas for cakes, sweets and specialty food products."]];
 return `${pageHero("INDUSTRIES WE SERVE","Different industries. Different packaging priorities.","We work across product categories where tin packaging can support protection, storage and brand presentation.")}<section class="section-pad"><div class="industry-grid">${inds.map((x,i)=>`<article><span>0${i+1}</span><h3>${x[0]}</h3><p>${x[1]}</p></article>`).join("")}</div></section>${ctaBand("Your industry not listed?","Tell us about your product and we'll discuss whether a tin packaging solution may fit.")}`;
}
function capabilitiesPage() {
 return `${pageHero("MANUFACTURING CAPABILITIES","A practical understanding of tin packaging.","Prime Tijarat's supply work is connected to the manufacturing experience of Wahid Tin Containers.",image.production)}
 <section class="section-pad two-col"><div>${sectionHead("OUR MANUFACTURING CONTEXT","Capabilities should be discussed against the actual brief.")}</div><div class="prose"><p>Packaging requirements can involve container dimensions, tinplate specifications, body construction, closures, printing, seaming and finishing. The appropriate process depends on the product and the design.</p><p>Through our relationship with Wahid Tin Containers, we bring manufacturing context into packaging discussions. Specific machinery, tolerances, production capacity, coatings and certifications should be confirmed for each project rather than assumed.</p></div></section>
 <section class="soft-section section-pad">${sectionHead("A PROJECT BRIEF","The details that help us assess feasibility.")}<div class="value-grid"><article><span>01</span><h3>Container format</h3><p>Shape, dimensions, capacity and closure requirements.</p></article><article><span>02</span><h3>Material & application</h3><p>Intended contents, material requirements and storage conditions.</p></article><article><span>03</span><h3>Print & quantity</h3><p>Artwork, print coverage, order volume and delivery expectations.</p></article></div></section>${ctaBand("Let's assess your packaging requirement.","Share the technical and commercial details you already have.")}`;
}
function contactPage() {
 return `${pageHero("CONTACT","Let's talk about your packaging requirement.","Reach out to Prime Tijarat to discuss tin packaging, custom requirements or a quotation.")}<section class="section-pad contact-layout"><div><p class="eyebrow">GET IN TOUCH</p><h2>Start with a conversation.</h2><p class="muted">Replace the contact placeholders in <code>src/config.js</code> before publishing.</p><div class="contact-details"><div><small>PHONE</small><a href="${BUSINESS.phoneE164?`tel:+${BUSINESS.phoneE164}`:"#/contact"}">${BUSINESS.phoneDisplay}</a></div><div><small>EMAIL</small><a href="${BUSINESS.email.includes("@")?`mailto:${BUSINESS.email}`:"#/contact"}">${BUSINESS.email}</a></div><div><small>LOCATION</small><span>${BUSINESS.location}</span></div></div></div>${contactForm()}</section>`;
}
function quotePage() {
 return `${pageHero("REQUEST A QUOTE","Let's get the details right.","Share a few details about your packaging requirement. The more specific your brief, the more useful the next conversation can be.")}<section class="section-pad form-section"><div class="form-intro"><p class="eyebrow">PACKAGING ENQUIRY</p><h2>Tell us about your project.</h2><p class="muted">Fields marked * are required. Submitting opens a prepared WhatsApp message if a WhatsApp number is configured, otherwise your email app will be used.</p></div>${quoteForm()}</section>`;
}
function contactForm() {
 return `<form class="inquiry-form" data-form="contact"><label>Your name *<input name="name" required autocomplete="name"></label><label>Business / company<input name="company" autocomplete="organization"></label><label>Email or phone *<input name="contact" required></label><label>How can we help? *<textarea name="message" rows="4" required></textarea></label><button class="button button-dark" type="submit">Prepare enquiry <span>↗</span></button><p class="form-status" aria-live="polite"></p></form>`;
}
function quoteForm() {
 return `<form class="inquiry-form quote-form" data-form="quote"><div class="form-row"><label>Your name *<input name="name" required autocomplete="name"></label><label>Company name<input name="company" autocomplete="organization"></label></div><div class="form-row"><label>Phone / WhatsApp *<input name="contact" required autocomplete="tel"></label><label>Email<input name="email" type="email" autocomplete="email"></label></div><div class="form-row"><label>Product category *<select name="category" required><option value="">Select a category</option><option>Food-grade tin packaging</option><option>Non-food-grade tin packaging</option><option>Olive oil / edible oil</option><option>Dry fruits / confectionery</option><option>Powdered milk</option><option>Soap / wax</option><option>Custom printed tins</option><option>Other</option></select></label><label>Estimated quantity<select name="quantity"><option value="">Select quantity</option><option>Under 1,000</option><option>1,000–5,000</option><option>5,000–10,000</option><option>10,000–25,000</option><option>25,000+</option><option>Not decided</option></select></label></div><div class="form-row"><label>Target size / capacity<input name="size" placeholder="e.g. 100ml, 500g, dimensions"></label><label>Printing requirement<select name="printing"><option value="">Select one</option><option>Plain</option><option>Printed</option><option>Not sure yet</option></select></label></div><label>Tell us about your requirement *<textarea name="message" rows="5" required placeholder="Product, intended use, preferred container, delivery location and any other details..."></textarea></label><button class="button button-dark" type="submit">Prepare quotation request <span>↗</span></button><p class="form-status" aria-live="polite"></p></form>`;
}

function renderPage(path) {
 const route=routes[path]||routes["/"];
 document.title = `${path==="/"?"":route.title+" | "}Prime Tijarat`;
 document.querySelector('meta[name="description"]')?.setAttribute("content",route.desc);
 document.getElementById("app").innerHTML=shell(path,route.render());
 bindInteractions();
 window.scrollTo({top:0,behavior:"instant"});
}
function bindInteractions() {
 const toggle=document.querySelector(".menu-toggle"), nav=document.querySelector(".main-nav");
 toggle?.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});
 nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle?.setAttribute("aria-expanded","false");}));
 document.querySelectorAll("form[data-form]").forEach(form=>form.addEventListener("submit",e=>{
   e.preventDefault();
   if(!form.reportValidity()) return;
   const data=Object.fromEntries(new FormData(form).entries());
   const isQuote=form.dataset.form==="quote";
   const subject=encodeURIComponent(isQuote?"Prime Tijarat — Quotation Request":"Prime Tijarat — Website Enquiry");
   const body=encodeURIComponent(Object.entries(data).filter(([,v])=>String(v).trim()).map(([k,v])=>`${k.replace(/([A-Z])/g," $1")}: ${v}`).join("\n"));
   const message=`Hello Prime Tijarat,\n\n${isQuote?"I would like to request a quotation.":"I have a general enquiry."}\n\n${decodeURIComponent(body)}`;
   const status=form.querySelector(".form-status");
   if(BUSINESS.whatsappNumber) {
     window.open(`https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`,"_blank","noopener,noreferrer");
     status.textContent="Your enquiry has been prepared in WhatsApp. Please review and press Send there.";
   } else if(BUSINESS.email.includes("@")) {
     window.location.href=`mailto:${BUSINESS.email}?subject=${subject}&body=${body}`;
     status.textContent="Your email app should open with the enquiry prepared. Please send it from your email app.";
   } else {
     status.textContent="The form is validated, but no destination is configured. Add a WhatsApp number or business email in src/config.js to receive enquiries.";
   }
 }));
}
function currentPath(){const p=location.hash.replace(/^#/,"");return routes[p]?p:"/";}
window.addEventListener("hashchange",()=>renderPage(currentPath()));
if(!location.hash) history.replaceState(null,"",`${location.pathname}#/`);
renderPage(currentPath());

document.head.insertAdjacentHTML("beforeend",`<link rel="icon" type="image/png" href="${logoMark}">`);
