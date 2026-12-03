import { SetupDoc } from '@/components/doc/bulma/setupdoc';
import { DocComponent } from '@/components/doc/common/doccomponent';

const BulmaDemo = () => {
    const docs = [
        {
            id: 'setup',
            label: 'Setup',
            component: SetupDoc
        }
    ];

    const description = `
    <a href="https://bulma.io/" className="font-medium hover:underline text-primary">Bulma</a> is a free, open source framework that provides ready-to-use frontend components and utilities.
    `;

    return <DocComponent title="Bulma - PrimeReact" header="Bulma" description={description} componentDocs={docs} hideTabMenu />;
};

export default BulmaDemo;
