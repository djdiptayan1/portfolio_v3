import React from 'react';
import Image from 'next/image';
import { resized } from '../../lib/images';

const cloudinary = ({ src, width }) => resized(src, width);

// Cloudinary images are resized by Cloudinary; other hosts go through the Next optimiser.
export default function Img(props) {
    return <Image loader={props.src.includes('res.cloudinary.com') ? cloudinary : undefined} {...props} />;
}
