import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import CardNav from './CardNav';

const Header: React.FC = () => {
	const { language, toggleLanguage, t } = useLanguage();

	const navItems = [
		{
			label: t('nav.home'),
			bgColor: 'rgba(13, 7, 22, 0.7)',
			textColor: '#fff',
			href: '/'
		},
		{
			label: t('nav.stations'),
			bgColor: 'rgba(23, 13, 39, 0.7)',
			textColor: '#fff',
			href: '/stations'
		},
		{
			label: t('nav.franchise'),
			bgColor: 'rgba(39, 30, 55, 0.7)',
			textColor: '#fff',
			href: '/franchises'
		},
		{
			label: t('nav.projects'),
			bgColor: 'rgba(55, 46, 71, 0.7)',
			textColor: '#fff',
			href: '/projects'
		},
		{
			label: t('nav.about'),
			bgColor: 'rgba(71, 62, 87, 0.7)',
			textColor: '#fff',
			href: '/about'
		},
		{
			label: t('nav.support'),
			bgColor: 'rgba(103, 94, 119, 0.7)',
			textColor: '#fff',
			href: '/support'
		}
	];

	const LanguageToggle = (
		<button
			onClick={toggleLanguage}
			className="px-2 py-1 text-sm rounded-md border border-black/10 bg-white/80 hover:bg-white transition-colors"
			aria-label="Toggle language"
		>
			{language.code === 'en' ? 'العربية' : 'English'}
		</button>
	);

	return (
		<CardNav
			logo="/logo.png"
			logoAlt="RAMZ Logo"
			items={navItems}
			baseColor="#fff"
			menuColor="#000"
			ease="power3.out"
			rightContent={LanguageToggle}
		/>
	);
};

export default Header;