import { Suspense } from 'react';
import { CaseDetailContent } from '@/components/modules/case/case-detail-content';
import { CaseDetailContentSkeleton } from '@/components/modules/case/case-detail-content-skeleton';
import { CaseDetailTabs } from '@/components/modules/case/case-detail-tabs';

type Props = {
    params: Promise<{ process_id: string }>;
};

export default async function CasePage({ params }: Props) {
    const { process_id } = await params;

    return (
        <div className="flex flex-col gap-6">
            <Suspense fallback={<CaseDetailContentSkeleton />}>
                <CaseDetailContent processId={process_id} />
            </Suspense>

            {/* CaseDetailTabs é 'use client' com skeleton interno via useQuery */}
            <CaseDetailTabs processId={process_id} />
        </div>
    );
}
