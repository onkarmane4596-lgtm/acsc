import { redirect } from 'next/navigation';

export default function DownloadsRootPage() {
    redirect('/admin/downloads/manage');
}
