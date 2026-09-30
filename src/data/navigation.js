import { services } from './services';

const toLinks = (category) =>
	services
		.filter((service) => service.category === category && service.slug !== 'facebook-advertising')
		.map((service) => ({ label: service.title, to: `/services/${service.slug}` }));

export const navLinks = [
	{ label: 'Home', to: '/' },
	{ label: 'About Us', to: '/about' },
	{
		label: 'Digital Marketing',
		to: '/services#digital-marketing',
		children: toLinks('digital-marketing'),
	},
	{
		label: 'Web Services',
		to: '/services#web-services',
		children: toLinks('web-services'),
	},
	{ label: 'Testimonials', to: '/testimonials' },
	{ label: 'Contact', to: '/contact' },
];
