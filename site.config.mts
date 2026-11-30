import type { AstroInstance } from 'astro';
import { Facebook, Github, Instagram, Youtube } from 'lucide-astro';

export interface SocialLink {
	name: string;
	url: string;
	icon: AstroInstance;
}

export default {
	title: 'AC',
	favicon: 'favicon.ico',
	owner: 'Alden Cole',
	profileImage: 'profile.webp',
	socialLinks: [
		{
			name: 'Facebook',
			url: 'https://www.facebook.com/aldencolehandmadeknives/',
			icon: Facebook,
		} as SocialLink,
		{
			name: 'YouTube',
			url: 'https://www.youtube.com/@a.colehandmadeknives6616',
			icon: Youtube,
		} as SocialLink,
	],
};
