import React, { Suspense } from 'react';
import GelleryDisplay from '@/components/productGelery/GelleryDisplay';
import GelleryBanner from '@/components/productGelery/gelleryBanner';

export default function Gellry() {
    return (
        <div>
            <GelleryBanner />

            <div className="text-[#0E6B66] text-xl text-center font-bold mt-8 -mb-5">
                <h4>আমাদের ডেলিভারি করা কিছু প্রোডাক্টের ছবি</h4>
            </div>

            <Suspense fallback={<p className="text-center py-10">Loading Gallery...</p>}>
                <GalleryContent />
            </Suspense>
        </div>
    );
}

import GalleryContent from '@/components/productGelery/GalleryContent';