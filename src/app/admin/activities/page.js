import { redirect } from 'next/navigation';

export default function ActivitiesRootPage() {
    redirect('/admin/activities/manage');
}
