import Terms from '@/app/components/Terms';
import RootLayoutSrb from '@/app/layoutsrb';

export const metadata = { title: 'Uslovi korišćenja' };

export default function Page() {
    return <RootLayoutSrb><Terms locale="sr" /></RootLayoutSrb>;
}
