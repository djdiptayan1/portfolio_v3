// Every site image lives in Cloudinary, folder Diptayan_portfolio/website.
// To swap one, use "Replace" on the asset there. No code change is needed.
export const image = (id, transform = 'f_auto,q_auto') => `https://res.cloudinary.com/dzfdedou1/image/upload/${transform}/${id}`;

export const PORTRAIT = image('dj-portrait_zviuhi', 'f_auto,q_auto,c_fill,g_face,w_640,h_800');
export const OG_IMAGE = image('dj-og_pn00ve', 'f_jpg,q_auto,c_fill,w_1200,h_630');
export const icon = (size) => image('dj-icon_xgufwv', `f_png,q_auto,c_fill,w_${size},h_${size}`);

const card = (id) => image(id, 'f_auto,q_auto,c_limit,w_800');
export const INTEREST_PHOTOS = {
    travel: ['dj-travel-1_byqsgj', 'dj-travel-2_fgnaya', 'dj-travel-3_ti3kqa'].map(card),
    photography: ['dj-photography-1_dxbvkr', 'dj-photography-2_zoyqca', 'dj-photography-3_gy4s2o'].map(card),
    food: ['dj-food-1_o9dsnd', 'dj-food-2_heb1kz', 'dj-food-3_tjc24u'].map(card),
    people: ['dj-people-1_konfau', 'dj-people-2_e8megl', 'dj-people-3_h8ulh8'].map(card),
};

// shortcut: newer screenshots than the database has, remove once the project record points to them.
export const PROJECT_IMAGES = { axcelz: ['dj-axcelz-1_i5swey', 'dj-axcelz-2_cugin1'].map((id) => image(id)) };
