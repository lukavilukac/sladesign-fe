import Terms from '@/app/components/Terms';
import RootLayoutEng from '@/app/layouteng';

export const metadata = { title: 'Terms of use' };

export default function Page() {
    return <RootLayoutEng><Terms locale="en" /></RootLayoutEng>;
}
