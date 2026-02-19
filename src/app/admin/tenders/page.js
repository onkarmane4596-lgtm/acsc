import { redirect } from 'next/navigation';

export default function TendersRootPage() {
    redirect('/admin/tenders/manage');
}
