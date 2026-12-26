import type { PrivacyPolicyText } from './privacy-policy';

// Approved policy text (owner, 2026-12-26). Change it only with a new effective date, and keep the
// earlier version readable on the site: section 12 promises both. Edit both languages together.
export const privacyPolicyEn: PrivacyPolicyText = {
  intro: 'KSWAYS CO.,LTD. (“KSWAYS”, “we”) publishes this policy under the Personal Information Protection Act of Korea (PIPA). It covers use of ksways.co, quote inquiries, call bookings and shipments we handle.',
  sections: [
    {
      id: 'purposes',
      title: '1. Purposes, data and legal basis',
      blocks: [
        { type: 'paragraph', text: 'We process only the personal data needed for the purposes below. This data may be processed without consent under PIPA. If a purpose changes, we take the steps the law requires.' },
        {
          type: 'table',
          columns: ['Activity', 'Purpose', 'Data', 'Legal basis'],
          rows: [
            [
              'Quote inquiries',
              'Prepare a quote, reply, keep a record of the inquiry',
              'Required: company name, contact name and title, email. Optional: phone, pickup place, pickup contact’s name, phone and email, anything you write in the notes',
              'PIPA Article 15(1)4 (steps requested by the person before a contract)',
            ],
            [
              'Email and phone inquiries',
              'Handle and answer the inquiry',
              'Name, company, contact details, content of the inquiry',
              'Same',
            ],
            [
              'Call bookings',
              'Take the booking, send schedule details, hold the call',
              'Required: name, email, company name, job title, company website, country and city, network membership, purpose of the meeting, booking time and time zone. Optional: additional notes, email addresses of other guests',
              'Same',
            ],
            [
              'Shipments',
              'Booking, pickup and delivery, shipping documents, customs clearance, status updates, settlement',
              'Shipper, consignee and notify party: company name, contact name, address, phone, email. Pickup and delivery contacts’ names and contact details. Contact persons’ details in customs documents. Billing contact’s name and contact details',
              'Contracting party: PIPA Article 15(1)4 (performance of a contract). Other contacts: Article 15(1)6 (legitimate interests). Customs and tax: Article 15(1)2 (legal obligation)',
            ],
            [
              'Website operation',
              'Visit statistics, stable operation and security',
              'Visit time, page, referrer, country, region and city, operating system, browser, device type, and the IP address needed to handle the connection',
              'PIPA Article 15(1)6 (legitimate interests)',
            ],
          ],
        },
        { type: 'paragraph', text: 'Quote requests also contain cargo details such as origin, destination, commodity and weight. These are not personal data in themselves, but we handle them to the same standard while they are kept with contact details.' },
        { type: 'paragraph', text: 'If you give us another person’s details, such as a pickup contact, please tell that person first and include only what is needed. We do not ask for national ID numbers, personal customs clearance codes, health information or similar data. Please do not send it.' },
        { type: 'paragraph', text: 'Our services are for business customers, and we handle only cargo consigned to companies. We do not knowingly collect data from children under 14. We do not use personal data for advertising messages or automated decisions.' },
      ],
    },
    {
      id: 'retention',
      title: '2. Retention',
      blocks: [
        {
          type: 'table',
          columns: ['Data', 'Period'],
          rows: [
            [
              'Quote and general inquiries that do not lead to a contract',
              '1 year from the last contact',
            ],
            [
              'Call bookings',
              '1 year from the call',
            ],
            [
              'Data used only for shipment contact (not part of the documents below)',
              '1 year from completion of the shipment',
            ],
            [
              'Email sending records (Resend)',
              '30 days from sending',
            ],
            [
              'Books and important documents for contracted business',
              '10 years (Commercial Act, Article 33); slips and similar documents 5 years',
            ],
            [
              'Books and evidence required by tax law',
              '5 years, or 7 years for offshore transactions (Framework Act on National Taxes, Article 85-3)',
            ],
            [
              'Records we declare or prepare under the Customs Act',
              'From acceptance of the declaration: 5 years for imports, 3 years for exports, 2 years for cargo manifests and bonded transport (Customs Act, Article 12; Enforcement Decree, Article 3)',
            ],
          ],
        },
        { type: 'paragraph', text: 'You may ask us to delete your data before these periods end. We will do so without delay unless the law requires us to keep it.' },
      ],
    },
    {
      id: 'deletion',
      title: '3. Deletion',
      blocks: [
        { type: 'paragraph', text: 'When the retention period ends or the purpose is met, we delete the data without delay. On the instruction of the Representative, who is our privacy officer, a staff member checks and deletes the relevant emails, quote ledger records, call booking records and files on company PCs, including from the trash. Paper documents are shredded or burned. Data deleted from Google Workspace may take up to 180 days to be fully removed from Google’s systems. Data we must keep by law is stored separately from other personal data.' },
      ],
    },
    {
      id: 'third-parties',
      title: '4. Provision to third parties',
      blocks: [
        { type: 'paragraph', text: 'We do not provide personal data received at the quote or call stage to third parties. We do not sell personal data.' },
        { type: 'paragraph', text: 'When you place a shipment with us, we provide data as follows, only as far as needed to move and clear the cargo.' },
        {
          type: 'table',
          columns: ['Recipient', 'Purpose', 'Data', 'Retention'],
          rows: [
            [
              'Shipping lines, airlines, road carriers, and warehouse and terminal operators that work with us in Korea',
              'Transport, pickup, storage, delivery',
              'Company name, company address and company phone number of the shipper, consignee and notify party, and their contact persons’ names and company email addresses',
              'Until the purpose is met, or for the period required by law',
            ],
            [
              'Customs brokers',
              'Import and export declarations',
              'The data above and information in customs documents',
              'Same',
            ],
            [
              'Customs and other authorities',
              'Declarations and submissions required by law',
              'Data specified by law',
              'Period set by the relevant law',
            ],
          ],
        },
        { type: 'paragraph', text: 'The actual recipients differ for each shipment. We tell you who they are on request.' },
        { type: 'paragraph', text: 'We send overseas partners (WCA, MPL and EAN members, and companies with which we have an agency agreement) and overseas carriers company information only, such as company name, company address, company phone number and shared company email address. We do not provide personal data to them.' },
      ],
    },
    {
      id: 'processors',
      title: '5. Processors',
      blocks: [
        {
          type: 'table',
          columns: ['Processor', 'Work'],
          rows: [
            [
              'Vercel Inc.',
              'Website hosting, handling of quote form submissions, visit statistics',
            ],
            [
              'Plus Five Five, Inc. (Resend)',
              'Sending quote request emails',
            ],
            [
              'Google Asia Pacific Pte. Ltd. (Google Workspace)',
              'Receiving and storing email, storing the quote ledger, video calls',
            ],
            [
              'Cal.com, Inc.',
              'Taking and managing call bookings, video calls',
            ],
          ],
        },
        { type: 'paragraph', text: 'We update this policy if a processor or its work changes.' },
      ],
    },
    {
      id: 'overseas-transfers',
      title: '6. Transfers outside Korea',
      blocks: [
        { type: 'paragraph', text: 'These processors run servers outside Korea. Under PIPA Article 28-8(1)3, we disclose the following for processing and storage needed to conclude and perform a contract.' },
        {
          type: 'table',
          columns: ['Recipient and contact', 'Country', 'Data', 'When and how', 'Purpose', 'Retention'],
          rows: [
            [
              'Vercel Inc. (privacy@vercel.com)',
              'United States',
              'Quote form entries, connection data',
              'Encrypted transfer when you visit the site or send the form',
              'Hosting, form handling, visit statistics',
              'Form content is not stored on the site after sending. The visitor identifier is discarded within 24 hours',
            ],
            [
              'Plus Five Five, Inc. (privacy@resend.com)',
              'United States',
              'Quote form entries',
              'Encrypted transfer when you send the form',
              'Sending email',
              '30 days',
            ],
            [
              'Google Asia Pacific Pte. Ltd. (70 Pasir Panjang Road, #03-71, Mapletree Business City, Singapore 117371, support.google.com/a/contact/googlecloud_dpr)',
              'Singapore, the United States and other countries with Google data centers (google.com/about/datacenters/locations)',
              'Emails and attached documents, quote requests, call details',
              'Network transfer when email arrives, a ledger record is made or a call is held',
              'Email and document storage, video calls',
              'Periods in section 2, then full removal within up to 180 days',
            ],
            [
              'Cal.com, Inc. (privacy@cal.com)',
              'United States',
              'Booking entries, connection data',
              'Encrypted transfer when you visit the site or book',
              'Taking and managing bookings, video calls',
              'Periods in section 2. If we close our account, normally deleted within 90 days',
            ],
          ],
        },
        { type: 'paragraph', lead: 'If you do not want your data transferred abroad.', text: 'Do not use the quote form or online booking. Call us on +82 2 6961 5778 instead. You will not be able to use the form or online booking, but we can still quote and advise you by phone. Emails sent to info@ksways.co are stored in Google Workspace, so please call if you want to avoid that too.' },
        { type: 'paragraph', lead: 'Work with overseas partners.', text: 'If you place an international shipment, we send the overseas partners and carriers described in section 4 company information only. We do not transfer personal data outside Korea in this process.' },
      ],
    },
    {
      id: 'automatic-collection',
      title: '7. Automatic collection and how to refuse it',
      blocks: [
        { type: 'paragraph', text: 'We do not use advertising cookies or ad tracking tools. The site uses the following.' },
        {
          type: 'table',
          columns: ['Tool', 'Use', 'Kept for', 'How to refuse'],
          rows: [
            [
              'Vercel Web Analytics',
              'Visit statistics. It sets no cookies and counts visits with a temporary identifier made from the request',
              'Identifier discarded within 24 hours',
              'Use your browser’s tracking protection or a blocking extension',
            ],
            [
              'Cal.com cookie (__cf_bm)',
              'Blocks automated traffic to the booking tool',
              'Expires automatically after a short time',
              'Block third-party cookies. The booking window may not open correctly',
            ],
            [
              'Browser storage (quote draft)',
              'Keeps your unfinished quote request in your own browser',
              'Until you close the tab',
              'Close the tab or clear site data',
            ],
            [
              'Browser storage (display setting)',
              'Remembers your light or dark choice',
              'Until you clear it',
              'Clear site data',
            ],
          ],
        },
        { type: 'paragraph', text: 'Browser storage stays on your device. A quote draft is not sent to us until you submit it. You can block cookies in your browser’s privacy settings.' },
      ],
    },
    {
      id: 'your-rights',
      title: '8. Your rights',
      blocks: [
        { type: 'paragraph', text: 'You may ask at any time to access, correct, delete or stop the processing of your personal data, and may withdraw consent. Contact us by email at info@ksways.co, or by phone, fax or post.' },
        {
          type: 'list',
          items: [
            { text: 'We confirm that you are the person concerned or an authorized representative, then act and tell you the result within 10 days of your request.' },
            { text: 'A representative must submit a power of attorney. A legal guardian may exercise the rights of a child under 14.' },
            { text: 'Deletion may be limited for data we must keep by law. In that case we explain why and how to object.' },
            { text: 'If we received your data from a customer rather than from you, for example as a consignee company’s contact or a pickup contact, we tell you the source, the purpose and your right to stop the processing as soon as you ask.' },
          ],
        },
      ],
    },
    {
      id: 'security',
      title: '9. Security measures',
      blocks: [
        {
          type: 'list',
          items: [
            { lead: 'Encryption in transit:', text: 'the website and the quote form use HTTPS.' },
            { lead: 'Minimal storage:', text: 'we do not store quote form content in a website database or write it to server logs.' },
            { lead: 'Fixed recipient:', text: 'quote requests from the website go only to our designated email address.' },
            { lead: 'Access control:', text: 'only the staff in charge and other KSWAYS employees can see the emails and quote ledger.' },
            { lead: 'Account protection:', text: 'work accounts use two-step verification.' },
            { lead: 'Company PCs:', text: 'the PCs that hold shipping documents are protected by a login password and antivirus software.' },
          ],
        },
      ],
    },
    {
      id: 'privacy-officer',
      title: '10. Privacy officer',
      blocks: [
        {
          type: 'table',
          columns: ['Item', 'Details'],
          rows: [
            [
              'Officer',
              'S.K. Kim, Representative',
            ],
            [
              'Staff member in charge of deletion',
              'Bang, Kihoon, Team Leader',
            ],
            [
              'Phone',
              { text: '+82 2 6961 5778', href: 'tel:+82269615778' },
            ],
            [
              'Email',
              { text: 'info@ksways.co', href: 'mailto:info@ksways.co' },
            ],
            [
              'Fax',
              '+82 2 6961 5765',
            ],
            [
              'Address',
              'RM 909, Gangseo IT Valley, 82, Hwagok-ro 68-gil, Gangseo-gu, Seoul 07566, Republic of Korea',
            ],
            [
              'Company',
              'KSWAYS CO.,LTD. (Business registration no. 196-81-01177)',
            ],
          ],
        },
        { type: 'paragraph', text: 'Access requests, complaints and requests for remedy are also handled at these contacts.' },
      ],
    },
    {
      id: 'remedies',
      title: '11. Remedies',
      blocks: [
        { type: 'paragraph', text: 'You can also contact these Korean authorities. The numbers are for calls within Korea.' },
        {
          type: 'table',
          columns: ['Authority', 'Phone', 'Website'],
          rows: [
            [
              'Personal Information Dispute Mediation Committee',
              '1833-6972',
              { text: 'kopico.go.kr', href: 'https://www.kopico.go.kr' },
            ],
            [
              'Personal Information Infringement Report Center',
              '118',
              { text: 'privacy.kisa.or.kr', href: 'https://privacy.kisa.or.kr' },
            ],
            [
              'Supreme Prosecutors’ Office',
              '1301',
              { text: 'spo.go.kr', href: 'https://www.spo.go.kr' },
            ],
            [
              'Korean National Police Agency',
              '182',
              { text: 'ecrm.police.go.kr', href: 'https://ecrm.police.go.kr' },
            ],
          ],
        },
      ],
    },
    {
      id: 'changes',
      title: '12. Changes',
      blocks: [
        { type: 'paragraph', text: 'This policy applies from 1 January 2027. Before a change takes effect, we post the change and its effective date on the website. Earlier versions remain available.' },
      ],
    },
  ],
};
