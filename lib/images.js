// Site photos and screenshots live in Cloudinary, folder Diptayan_portfolio/website.
// To swap one, use "Replace" on the asset there; no code change is needed.
// Favicons and the share image are the exception: they stay in public/.
export const image = (id, transform = 'f_auto,q_auto') => `https://res.cloudinary.com/dzfdedou1/image/upload/${transform}/${id}`;

export const PORTRAIT = image('dj-portrait_zviuhi', 'f_auto,q_auto,c_fill,g_face,w_640,h_800');

const card = (id) => image(id, 'f_auto,q_auto,c_limit,w_800');
export const INTEREST_PHOTOS = {
    travel: ['dj-travel-1_byqsgj', 'dj-travel-2_fgnaya', 'dj-travel-3_ti3kqa'].map(card),
    photography: ['dj-photography-1_dxbvkr', 'dj-photography-2_zoyqca', 'dj-photography-3_gy4s2o'].map(card),
    food: ['dj-food-1_o9dsnd', 'dj-food-2_heb1kz', 'dj-food-3_tjc24u'].map(card),
    people: ['dj-people-1_konfau', 'dj-people-2_e8megl', 'dj-people-3_h8ulh8'].map(card),
};

// Cloudinary URL at a given width: AVIF/WebP, eco quality, never upscaled.
// Replaces any transform already in the URL.
export const resized = (url, width) =>
    url.replace(/\/upload\/(?:[a-z]{1,2}_[^/]*\/)*/, `/upload/f_auto,q_auto:eco,c_limit,w_${width}/`);
