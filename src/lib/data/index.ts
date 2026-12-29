// ============================================================
// DATA ACCESS LAYER
// Every page/component reads content through these functions, never directly from
// fetchAPI. There is ONE FILE PER CMS ENDPOINT, named after the endpoint,
// so "where is X fetched?" is answered by the file name:
//
//   endpoint (…/api/v1/<name>)  file             exports
//   --------------------------  ---------------  ---------------------------------------------
//   slideshow                   slideshow.ts     getSlideshow
//   package + subpackage      subpackage.ts    getRooms, findRoomBySlug, getPackageItems, getPackageInfo
//   services                    services.ts      getFacilities, findFacilityBySlug, getAmenities, getHighlights
//   offers                      offers.ts        getOffers, findOfferBySlug
//   blog                        blog.ts          getBlogs, findBlogBySlug
//   testimonial                 testimonial.ts   getTestimonials
//   nearby                      nearby.ts        getNearbyAttractions
//   article_all                 article_all.ts   getArticles, getHomeAbout, getArticlePages, findArticleBySlug (-> /[slug])
//   gallery                     gallery.ts       getGalleryImages, getHomeGallery, getInnerGallery
//   faq                         faq.ts           getFaqs
//   siteregulars                siteregulars.ts  getSiteInfo     (name, favicon, contact, address)
//   menu                        menu.ts          getMenus        (header / footer / phone bar / drawer)
//   social                      social.ts        getSocial       (social profiles + booking platforms)
//
// Each function calls the live CMS (src/lib/api.ts) and maps the raw response into this project's own
// typed shapes (Room, Facility, ...) — components never see CMS field names. There is NO static
// content standing in for a section: when the CMS has nothing (or the fetch fails) a function returns
// [] / null / undefined and the section is not rendered (a [slug] page 404s). The only fallbacks are the
// site name/contact/address/menus in src/config/site.ts. Shared parsing helpers live in helpers.ts.
// To add an endpoint: new file here, one `export *` line below, one row in the table above.
// ============================================================

export * from "./slideshow";
export * from "./subpackage";
export * from "./services";
export * from "./offers";
export * from "./blog";
export * from "./testimonial";
export * from "./nearby";
export * from "./article_all";
export * from "./gallery";
export * from "./faq";
export * from "./siteregulars";
export * from "./menu";
export * from "./social";
