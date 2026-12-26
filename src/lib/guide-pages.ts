import type { Metadata } from 'next';
import { shareImage } from './seo';
import type { ServicePage } from './service-pages';

/**
 * Guides answer one buyer question each and link to the service page that does the work.
 * They reuse the ServicePage shape but live under /guides/, carry no Service schema, and must
 * not repeat a question another page already answers. Copy rules: COPY.md §7.5 "Guides".
 */
export type GuidePage = ServicePage;

function guideMeta(slug: string, title: string, description: string, shareDescription: string): Metadata {
  const url = `https://ksways.co/guides/${slug}`;
  return {
    title,
    description,
    alternates: { canonical: `/guides/${slug}` },
    openGraph: { title, description: shareDescription, url, siteName: 'KSWAYS', type: 'article', images: [shareImage] },
    twitter: { card: 'summary_large_image', title, description: shareDescription, images: [shareImage] },
  };
}

export const guidePages: GuidePage[] = [
  {
    slug: 'appoint-korea-origin-forwarder',
    contentUpdated: '2026-12-26',
    published: '2026-12-23',
    meta: guideMeta(
      'appoint-korea-origin-forwarder',
      'How to Appoint a Korea Origin Freight Forwarder — KSWAYS Guide',
      'How overseas buyers and forwarders appoint a freight forwarder at Korea origin: which Incoterms allow it, what to send, and what the origin side coordinates.',
      'Which Incoterms let a buyer appoint the Korea-side forwarder, what to send, and what the origin side coordinates.',
    ),
    eyebrow: 'Korea Origin Forwarder Guide',
    title: 'How to appoint a freight forwarder at Korea origin',
    lead: 'To appoint a Korea origin forwarder, the party that contracts the main carriage sends the forwarder a routing instruction with the supplier’s contact, the cargo details, the Incoterms rule, and any nominated consolidator or carrier. Under EXW and FCA (and FAS or FOB, which are for sea and inland waterway only) that party is the buyer, directly or through its own forwarder abroad; under C and D terms the seller books the main carriage, so a change of forwarder has to be agreed with the seller. KSWAYS can act as the Korea origin forwarder for ocean and air cargo, subject to exporter documentation, cargo acceptance, and the agreed scope.',
    sections: [
      {
        title: 'Check the Incoterms rule first',
        body: 'The Incoterms rule in the sales contract decides who books the main carriage, and so who can appoint the forwarder in Korea.',
        items: [
          'EXW — the buyer arranges pickup, Korean export clearance, and the main carriage',
          'FCA — the seller clears export; the buyer contracts the main carriage, by any mode',
          'FAS, FOB — the same split, for sea and inland waterway only',
          'CPT, CIP, DAP, DPU, DDP — the seller contracts the main carriage, by any mode',
          'CFR, CIF — the seller contracts the main carriage, for sea and inland waterway only',
        ],
      },
      {
        title: 'Send a routing instruction',
        body: 'A routing instruction tells the origin forwarder who the supplier is, what is moving, and how it should travel. The more of it you send at the start, the fewer questions go back and forth before pickup.',
        items: [
          'Supplier (shipper) company, contact person, and pickup address',
          'Commodity, HS code if known, package count, dimensions, and gross weight',
          'Incoterms rule and named place',
          'Destination city, port, or airport',
          'Cargo ready date and required arrival date',
          'Consignee and notify party',
          'Nominated consolidator, carrier, or booking number, if any',
        ],
      },
      {
        title: 'Agree the handover point with your supplier',
        body: 'Under EXW the buyer’s side collects from the supplier, who releases the cargo and provides the exporter documents. Under FCA the seller delivers to the named place; when that place is the supplier’s premises, the seller loads the collecting vehicle and the buyer’s forwarder takes over from there. Under FAS the seller delivers alongside the ship at the named port, and under FOB on board it, so there is no inland pickup for the buyer’s side. Give the supplier the origin forwarder’s contact early so the handover point, ready date, and documents can be confirmed directly.',
      },
      {
        title: 'What the origin side coordinates',
        body: 'Once appointed, the Korea origin forwarder works from the supplier’s door to the point where the main carriage starts. Each step depends on the exporter’s documents and the scope agreed with you.',
        items: [
          'Contact with the supplier on ready date, packing, and documents',
          'Pickup from the supplier, where it is in scope',
          'Exporter and declarant in Korea confirmed by the shipper and supplier, with the documents ready',
          'Delivery to the consolidator’s CFS, the container terminal, or the airport cargo terminal',
          'Shipment documents and milestone updates sent to you',
        ],
      },
      {
        title: 'What stays outside the origin scope',
        body: 'Import clearance and duties are handled at destination: by the consignee or its customs broker under most rules, and arranged by the seller under DDP. Payment for the goods and the commercial terms stay between buyer and seller.',
      },
    ],
    related: [
      {
        label: 'EXW pickup in Korea',
        body: 'Buying EXW? See how KSWAYS handles supplier pickup, local transport, and handover to your nominated consolidator.',
        href: '/services/exw-pickup-korea',
      },
      {
        label: 'Incoterms from Korea',
        body: 'Compare all eleven Incoterms® 2020 rules, including where EXW and FCA differ, from the Korea side.',
        href: '/services/incoterms-korea',
      },
      {
        label: 'For freight forwarders and network members',
        body: 'Forwarders abroad, WCAworld members, MarcoPoloLine Group members, and EAN Networks members can appoint KSWAYS as their Korea origin agent.',
        href: '/network/korea-agent-network',
      },
    ],
    checklistTitle: 'Information for a Korea origin appointment',
    checklist: [
      'Supplier company, contact, and pickup address',
      'Commodity and HS code if known',
      'Package count, dimensions, and gross weight',
      'Incoterms rule and named place',
      'Destination city, port, or airport',
      'Cargo ready date',
      'Required arrival date',
      'Consignee and notify party',
      'Nominated consolidator or carrier, if any',
      'Booking number, if booked',
    ],
    faqs: [
      {
        question: 'Who can appoint a freight forwarder at Korea origin?',
        answer: 'The party that contracts the main carriage. Under EXW and FCA that is the buyer, who can appoint a Korea origin forwarder directly or through its own forwarder abroad; FAS and FOB split it the same way, for sea and inland waterway only. Under CPT, CIP, CFR, CIF, DAP, DPU, and DDP the seller books the carriage, so a change of forwarder has to be agreed with the seller.',
      },
      {
        question: 'Does my supplier have to agree to the forwarder I appoint?',
        answer: 'The supplier does not choose the buyer’s forwarder under EXW or F terms, but it still releases the cargo and provides the exporter documents, and under FCA, FAS, and FOB it delivers the cargo to the named place, alongside the ship, or on board. Share the forwarder’s contact with the supplier early so the handover point, ready date, and documents can be confirmed.',
      },
      {
        question: 'What should a routing instruction for Korea include?',
        answer: 'The supplier’s contact and pickup address, the cargo details, the Incoterms rule and named place, the destination, the ready date, and any nominated consolidator, carrier, or booking number. A complete instruction at the start saves questions before pickup.',
      },
      {
        question: 'Does the Korea origin forwarder handle import clearance at destination?',
        answer: 'No. Import clearance and duties are handled at destination: by the consignee or its customs broker under most rules, and arranged by the seller under DDP. The Korea origin forwarder coordinates the Korea side and sends the shipment documents so the destination side can prepare.',
      },
    ],
  },
  {
    slug: 'lcl-nominated-consolidator-korea',
    contentUpdated: '2026-12-26',
    published: '2026-12-23',
    meta: guideMeta(
      'lcl-nominated-consolidator-korea',
      'LCL from Korea with a Nominated Consolidator — KSWAYS Guide',
      'How LCL from Korea works when your consolidator is already nominated: CFS cut-off, matching the booking, packing for consolidation, and the origin pickup.',
      'CFS cut-off, matching the booking, and packing for consolidation when your LCL consolidator from Korea is already nominated.',
    ),
    eyebrow: 'LCL Consolidation Guide',
    title: 'LCL from Korea with a nominated consolidator',
    lead: 'When your LCL cargo from Korea is booked with a consolidator you nominated, the origin task is to get the supplier’s cargo to that consolidator’s CFS (container freight station) before the receiving cut-off, with Korean export clearance completed by the exporter’s side and the cargo matching the booking. Where the Incoterms rule leaves that leg to the buyer, as EXW does, KSWAYS can collect from the supplier and deliver to the nominated CFS against your booking, subject to cargo acceptance and the scope agreed in advance; the shipper and supplier confirm the exporter and the declarant in Korea. If nothing is booked yet, KSWAYS can quote the LCL move itself.',
    sections: [
      {
        title: 'How a nominated LCL booking works',
        body: 'The buyer, or the buyer’s forwarder abroad, books space with an LCL consolidator that runs a consolidation service from Korea. The consolidator receives cargo from several shippers at its CFS, loads it into a shared container, and ships it under that booking. Who moves the cargo from the supplier to the CFS depends on the Incoterms rule: under EXW it is the buyer’s side, so a Korea origin forwarder can collect it; under FCA with the CFS as the named place, the seller delivers it there.',
      },
      {
        title: 'What the CFS expects',
        body: 'A CFS receives cargo against a booking. Cargo that arrives without the booking reference, or that does not match it, can be held until the details are corrected.',
        items: [
          'Booking number and the consolidator’s reference',
          'Marks on every package that match the shipping documents',
          'Package count, dimensions, and gross weight that match the booking',
          'Delivery before the CFS receiving cut-off',
          'Export clearance completed by the exporter’s side in time for the sailing',
        ],
      },
      {
        title: 'Why the cargo has to match the booking',
        body: 'LCL is usually charged per revenue ton: the greater of the volume in cubic metres or the weight in metric tonnes. If the cargo measured at the CFS differs from the booking, the consolidator may re-measure and re-rate it, and cargo that misses the cut-off can move to a later sailing. Comparing the supplier’s packing list with the booking before pickup helps catch differences before the cargo reaches the CFS.',
      },
      {
        title: 'Packing for consolidation',
        body: 'LCL cargo is handled several times and stacked with other shippers’ cargo, so packing has to survive the CFS as well as the voyage.',
        items: [
          'Outer cartons strong enough to be stacked',
          'Cartons palletised and wrapped where possible',
          'No loose or unmarked items',
          'Orientation and fragile marks where needed',
          'Dangerous goods declared to the consolidator before booking',
        ],
      },
      {
        title: 'Not booked yet?',
        body: 'If no consolidator is nominated, KSWAYS can quote LCL from Korea as a full ocean freight service, from supplier pickup to the destination port.',
      },
    ],
    related: [
      {
        label: 'EXW pickup in Korea',
        body: 'Buying EXW with a consolidator already booked? See how KSWAYS hands the cargo over to that booking without booking it twice.',
        href: '/services/exw-pickup-korea',
      },
      {
        label: 'Ocean freight from Korea',
        body: 'FCL and LCL from Korea when nothing is booked yet, with container suitability and loading review.',
        href: '/services/ocean-freight-korea',
      },
      {
        label: 'How to appoint a Korea origin forwarder',
        body: 'Which Incoterms let a buyer appoint the Korea-side forwarder, and what to send in the routing instruction.',
        href: '/guides/appoint-korea-origin-forwarder',
      },
    ],
    checklistTitle: 'Information for a nominated LCL pickup',
    checklist: [
      'Consolidator name and booking number',
      'CFS address and receiving cut-off',
      'Supplier company, contact, and pickup address',
      'Package count, dimensions, and gross weight',
      'Packing list and shipping marks',
      'Incoterms rule and named place',
      'Cargo ready date',
      'DG or special handling details, if any',
    ],
    faqs: [
      {
        question: 'What is a CFS cut-off in LCL shipping?',
        answer: 'It is the latest time the consolidator’s container freight station accepts cargo for a given sailing. Cargo that arrives later can move to the next sailing, so pickup in Korea is planned back from the cut-off the consolidator gives with the booking.',
      },
      {
        question: 'How is LCL from Korea usually charged?',
        answer: 'Usually per revenue ton: the greater of the cargo volume in cubic metres or its weight in metric tonnes. Accurate dimensions and weight in the booking help avoid re-rating at the CFS.',
      },
      {
        question: 'What happens if LCL cargo does not match the booking?',
        answer: 'The consolidator may re-measure the cargo, update the charges, or hold it until the booking is corrected. Comparing the supplier’s packing list with the booking before pickup helps catch differences early.',
      },
      {
        question: 'Can dangerous goods go in an LCL shipment from Korea?',
        answer: 'Only if the consolidator accepts them. Dangerous goods have to be declared before booking with the product documents, and many LCL services accept them only on agreed terms or not at all.',
      },
    ],
  },
  {
    slug: 'ship-korean-cosmetics-overseas',
    contentUpdated: '2026-12-26',
    published: '2026-12-23',
    meta: guideMeta(
      'ship-korean-cosmetics-overseas',
      'Shipping Korean Cosmetics Overseas: Documents, DG Screening and Packing',
      'What to prepare before shipping cosmetics from Korea: commercial documents, dangerous goods screening from each product’s SDS, and packing for air or ocean freight.',
      'Documents, SDS-based dangerous goods screening, and packing for shipping cosmetics from Korea by air or ocean.',
    ),
    eyebrow: 'Korean Cosmetics Shipping Guide',
    title: 'Shipping Korean cosmetics overseas',
    lead: 'Before cosmetics leave Korea, three things need to be settled: the commercial documents, a dangerous goods screening of every product from its safety data sheet (SDS), and packing that suits the route. Whether a product is regulated for transport depends on its formula, not its category: products with flammable liquids, propellant gas, or lithium batteries can be dangerous goods, and air and ocean freight apply different rules. KSWAYS can review cosmetics shipments case by case before booking, subject to the product documents, carrier acceptance, and the agreed scope.',
    sections: [
      {
        title: 'Documents for a cosmetics shipment',
        body: 'Customs and carriers read the same set of documents, so product names, quantities, and values should match across them. Many cosmetic and toilet preparations fall under HS Chapter 33; the exporter confirms the code for each product line.',
        items: [
          'Commercial invoice with product names, quantities, unit values, and the Incoterms rule',
          'Packing list by carton or pallet',
          'SDS for each product, in English where possible',
          'HS code for each product line',
          'Ingredient lists or certificates, if the importer asks for them',
        ],
      },
      {
        title: 'Dangerous goods screening from the SDS',
        body: 'Screening starts with each product’s SDS. Where a product is regulated for transport, the transport information section (section 14 in the GHS format) gives the UN number, proper shipping name, transport hazard class, and the packing group where one is assigned (aerosols, for example, have none). Air cargo follows the IATA Dangerous Goods Regulations and sea cargo the IMDG Code. Classification and carrier acceptance are separate checks: a regulated product stays regulated even when a carrier accepts it, and acceptance by sea does not mean acceptance by air. If section 14 is blank or unclear, the classification is confirmed with the manufacturer before booking.',
        items: [
          'Perfumes, nail products, and alcohol-based liquids that may be flammable',
          'Aerosol sprays, mists, and mousses that use propellant gas',
          'Beauty devices with built-in or packed lithium batteries, screened from the battery details the manufacturer provides',
          'Any product with other hazard statements on its SDS',
        ],
      },
      {
        title: 'Packing for air and ocean',
        body: 'Liquids and creams are the main packing risk: a single leaking bottle can damage a whole carton and the cargo stacked with it.',
        items: [
          'Caps sealed and liquids bagged against leaks',
          'Outer cartons strong enough to be stacked',
          'Bottles and jars packed upright, with orientation marks',
          'Cartons palletised and wrapped for consolidated cargo',
          'Carton marks and numbers that match the packing list',
          'Regulated products packed, marked, and labelled to the applicable dangerous goods rules',
        ],
      },
      {
        title: 'Heat and timing',
        body: 'Some formulas are sensitive to heat, and containers or airport ramps can get hot in summer. If the manufacturer gives a storage temperature range, send it with the enquiry so the route, the container type, and the timing can be reviewed together.',
      },
      {
        title: 'Rules at destination',
        body: 'Import requirements for cosmetics, such as product notification, labelling, or a local responsible person, are set by the destination country. The importer confirms them before the goods ship, because they cannot be fixed once the cargo has arrived.',
      },
    ],
    related: [
      {
        label: 'Special cargo review',
        body: 'Dangerous goods, temperature-sensitive, and other special cargo reviewed before booking.',
        href: '/services/special-cargo-korea',
      },
      {
        label: 'Air freight from Korea',
        body: 'For launches, samples, and urgent restocks where timing matters more than cost.',
        href: '/services/air-freight-korea',
      },
      {
        label: 'Ocean freight from Korea',
        body: 'FCL and LCL for larger replenishment orders.',
        href: '/services/ocean-freight-korea',
      },
    ],
    checklistTitle: 'Information for a cosmetics shipment review',
    checklist: [
      'Product list with names and quantities',
      'SDS for each product',
      'Battery details from the manufacturer, for devices with lithium batteries',
      'HS codes if known',
      'Commercial invoice and packing list, or drafts',
      'Carton count, dimensions, and gross weight',
      'Storage temperature range, if any',
      'Pickup address and cargo ready date',
      'Destination and Incoterms rule',
    ],
    faqs: [
      {
        question: 'Are cosmetics dangerous goods for air freight?',
        answer: 'Some are. Products with flammable liquids, propellant gas, or lithium batteries can be regulated under the IATA Dangerous Goods Regulations. The classification comes from each product’s SDS, or the battery details for a device, not from the product category. Whether a carrier then accepts a regulated product is a separate check.',
      },
      {
        question: 'What documents are needed to ship cosmetics from Korea?',
        answer: 'Usually a commercial invoice, a packing list, an SDS for each product, and HS codes confirmed by the exporter. The importer may need further documents for destination clearance, which depend on the destination country.',
      },
      {
        question: 'Can cosmetics go by ocean if air freight does not accept them?',
        answer: 'Sometimes. Sea freight follows the IMDG Code rather than the IATA rules, and acceptance can differ by product and carrier. KSWAYS can review both routes from the product documents before recommending one.',
      },
      {
        question: 'Why is an SDS needed for products that are not hazardous?',
        answer: 'Carriers and forwarders use the SDS to confirm that a product is not regulated for transport. Without it, or the manufacturer’s battery details for a battery device, a product cannot be screened, and the booking can wait until it is classified.',
      },
    ],
  },
];

/** Public path of a guide page. */
export function guidePagePath(slug: string) {
  return `/guides/${slug}`;
}

export function getGuidePage(slug: string) {
  return guidePages.find((page) => page.slug === slug);
}
