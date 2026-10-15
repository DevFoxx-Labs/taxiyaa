import { MetadataRoute } from 'next';
import { servicesData } from '@/data/servicesData';
import { routesData } from '@/data/routesData';
import { citiesData } from '@/data/citiesData';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://taxiyaa.com';

  const serviceUrls = servicesData.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  const routeUrls = routesData.map((routeItem) => ({
    url: `${baseUrl}/routes/${routeItem.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  const cityHubUrls = citiesData.map((city) => ({
    url: `${baseUrl}/${city.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  const cityServiceUrls = citiesData.flatMap((city) =>
    city.services.map((srv) => ({
      url: `${baseUrl}/${city.slug}/${srv.slug}`,
      lastModified: new Date(),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }))
  );

  const directServiceUrls = [
    '/hire-car-on-rent-suv-on-rent',
    '/hire-luxury-cars-luxury-suvs-luxury-vans-on-rent',
    '/hire-tempo-traveller-on-rent',
    '/maharaja-tempo-traveller-on-rent',
    '/hire-minibus-on-rent',
    '/hire-luxury-bus-on-rent',
    '/local-travel-city-tours-airport-transfers',
    '/corporate-travel-staff-transportation-services-in-india',
    '/wedding-car-rental-wedding-bus-rental',
    '/vacations-holidays-pilgrimage-bus-rental',
    '/get-a-quotation-trip-information',
    '/get-quotation',
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }));

  const companyAndLegalUrls = [
    '/about',
    '/about-us',
    '/about-urban-cruise',
    '/contact',
    '/contact-us',
    '/contact-urban-cruise',
    '/testimonials',
    '/news-media',
    '/careers',
    '/careers-at-urban-cruise',
    '/coming-soon',
    '/comingsoon',
    '/partner-with-us',
    '/partner-program',
    '/help-center',
    '/faqs',
    '/cancellation-policy',
    '/refund',
    '/terms-and-conditions',
    '/terms',
    '/privacy-policy',
    '/privacy',
    '/cookies',
    '/cookie-policy',
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/routes`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/services`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    ...companyAndLegalUrls,
    ...directServiceUrls,
    ...cityHubUrls,
    ...cityServiceUrls,
    ...serviceUrls,
    ...routeUrls,
  ];
}
