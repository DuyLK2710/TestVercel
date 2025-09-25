import { defineConfig } from 'astro/config';
import sitemap from "@astrojs/sitemap";
import tailwindcss from '@tailwindcss/vite';
import { FaFacebook, FaTiktok, FaInstagram, FaGoogle, FaWhatsapp } from "react-icons/fa";

export default defineConfig({
vite: {
    plugins: [tailwindcss()],
  },
    // add yur domain name here
   site: 'https://yoursite.com',
  integrations: [sitemap()]
});