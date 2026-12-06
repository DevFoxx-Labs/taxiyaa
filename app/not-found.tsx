import Link from "next/link";
import { routesData } from "@/data/routesData";
import { serviceHref } from "@/data/serviceRedirects";
import { servicesData } from "@/data/servicesData";
import { telHref } from "@/lib/settings/links";
import { getSettings } from "@/lib/settings/service";

/**
 * Custom 404.
 *
 * Next.js injects <meta name="robots" content="noindex"> for 404 responses on
 * its own; the root layout deliberately no longer declares a site-wide
 * canonical or "index, follow", which previously leaked onto this page and
 * pointed every 404 at the homepage (SEO-14).
 */
export default async function NotFound() {
  const contact = await getSettings("contact");
  const primaryPhone = contact.phones[0];

  const topRoutes = routesData.slice(0, 6);
  const topServices = servicesData.slice(0, 6);

  return (
    <main className="min-h-screen bg-[#0b0c10] text-slate-100 flex flex-col items-center justify-center px-4 py-20">
      <div className="max-w-3xl w-full space-y-10">
        <div className="space-y-3 text-center">
          <span className="text-xs font-black tracking-[0.2em] text-[#FAB304] uppercase">
            Error 404
          </span>
          <h1 className="text-3xl sm:text-4xl font-black text-white uppercase tracking-tight">
            This page took a wrong turn
          </h1>
          <p className="text-sm text-slate-400 font-medium">
            The page you were looking for does not exist or has moved. Pick a popular
            route or service below, or call our 24/7 hotline.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="btn-nova-neon px-6 py-3 text-xs font-extrabold uppercase"
          >
            Back to home
          </Link>
          {primaryPhone && (
            <a
              href={telHref(primaryPhone.e164)}
              className="px-6 py-3 rounded-lg border border-[#1e222d] bg-[#13151b] text-slate-200 text-xs font-bold uppercase hover:border-[#FAB304] transition-colors"
            >
              Call {primaryPhone.display}
            </a>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="card-nova p-6 space-y-3 border border-[#1e222d]">
            <h2 className="text-sm font-black text-white uppercase tracking-wider">
              Popular outstation routes
            </h2>
            <ul className="space-y-2 text-xs font-semibold">
              {topRoutes.map((routeItem) => (
                <li key={routeItem.id}>
                  <Link
                    href={`/routes/${routeItem.slug}`}
                    className="text-slate-300 hover:text-[#FAB304] transition-colors"
                  >
                    {routeItem.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="card-nova p-6 space-y-3 border border-[#1e222d]">
            <h2 className="text-sm font-black text-white uppercase tracking-wider">
              Our services
            </h2>
            <ul className="space-y-2 text-xs font-semibold">
              {topServices.map((service) => (
                <li key={service.id}>
                  <Link
                    href={serviceHref(service.slug)}
                    className="text-slate-300 hover:text-[#FAB304] transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
