'use client';

import useGellery from '@/hooks/useGellery';
import GelleryDisplay from './GelleryDisplay';

export default function GalleryContent() {
    const gallerys = useGellery();

    return <GelleryDisplay gallerys={gallerys} />;
}