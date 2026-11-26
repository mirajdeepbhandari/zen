// Text of the two legal pages: Privacy Policy (/privacy) and Terms & Conditions (/terms).
// Both are shown by components/Legal.jsx.
//
// IMPORTANT: this is a general starting template, not legal advice. Have it reviewed by a lawyer
// and adjusted to your registered company name, address and country before the site goes live.
//
// Shape of each document:
//   title    the page heading
//   updated  shown as "Last updated ..."
//   intro    one opening paragraph
//   sections a list of [heading, [paragraph, paragraph, ...]]

const email = 'info@forthzen.com'

export const privacy = {
  title: 'Privacy Policy',
  updated: 'November 2026',
  intro:
    'This policy explains what information FORTHZEN collects when you visit this website or contact us, how we use it, and the choices you have.',
  sections: [
    [
      'Who we are',
      [
        'FORTHZEN provides AI, software development, IT services and consulting. In this policy, "we", "us" and "our" mean FORTHZEN, and "you" means anyone who visits this website or gets in touch with us.',
      ],
    ],
    [
      'Information we collect',
      [
        'Information you give us. When you request a consultation or write to us, we receive the details you choose to send: your name, company, email address, the service you are interested in, and your message.',
        'Information collected automatically. Like most websites, our hosting provider keeps standard technical logs, such as your IP address, browser type and the pages requested, to keep the site secure and working.',
        'This website does not use advertising or tracking cookies. Fonts are loaded from Google Fonts, which means Google receives your IP address when the page loads.',
      ],
    ],
    [
      'How we use your information',
      [
        'We use the information you send us to reply to your enquiry, prepare a proposal, and provide the services you ask for.',
        'We use technical logs only to operate, protect and improve the website. We do not sell your information, and we do not use it for advertising.',
      ],
    ],
    [
      'When we share information',
      [
        'We share information only with service providers who help us run our business, such as email and hosting providers, and only as far as they need it to do that work.',
        'We may also disclose information if the law requires it, or to protect our rights, our clients or the public.',
      ],
    ],
    [
      'How long we keep it',
      [
        'We keep enquiry details for as long as we need them to answer you and to maintain our business records, and then delete them. If you become a client, the agreement between us sets out how project information is handled.',
      ],
    ],
    [
      'How we protect it',
      [
        'We use reasonable technical and organisational measures to protect the information we hold, including encrypted connections and restricted access. No method of transmission or storage is completely secure, so we cannot guarantee absolute security.',
      ],
    ],
    [
      'Your choices and rights',
      [
        'You can ask us for a copy of the personal information we hold about you, ask us to correct or delete it, or ask us to stop contacting you. Depending on where you live, you may have further rights under your local data protection law.',
        `To make a request, write to ${email}. We will reply within a reasonable time.`,
      ],
    ],
    [
      'Links to other websites',
      [
        'This website links to other sites, including our social media pages. We are not responsible for the content or privacy practices of those sites, so please read their own policies.',
      ],
    ],
    [
      'Changes to this policy',
      [
        'We may update this policy from time to time. The date at the top of the page shows when it was last changed. If the changes are significant, we will make that clear on this website.',
      ],
    ],
    ['Contact us', [`If you have a question about this policy or about your information, write to ${email}.`]],
  ],
}

export const terms = {
  title: 'Terms & Conditions',
  updated: 'November 2026',
  intro:
    'These terms apply to your use of the FORTHZEN website. By using the website you agree to them. If you do not agree, please do not use the website.',
  sections: [
    [
      'About these terms',
      [
        'These terms cover this website only. Any work FORTHZEN carries out for a client is governed by a separate written agreement or proposal signed by both sides. If that agreement and these terms disagree, the agreement applies.',
      ],
    ],
    [
      'Using the website',
      [
        'You may use this website for lawful purposes only. You must not try to gain unauthorised access to it, disrupt it, copy it in bulk by automated means, or use it to send harmful or misleading material.',
      ],
    ],
    [
      'Our services',
      [
        'The descriptions of our services on this website are general information, not an offer or a commitment. Scope, timelines, prices and responsibilities for any project are set out in the written proposal agreed with each client.',
        'Examples, figures and sample screens shown on the website are for illustration.',
      ],
    ],
    [
      'Intellectual property',
      [
        'The content of this website, including its text, design, graphics and code, belongs to FORTHZEN or its licensors and is protected by law. You may view and share pages for your own information, but you may not reuse the content commercially without our written permission.',
        'Names and logos of other organisations shown on the website belong to their respective owners.',
      ],
    ],
    [
      'Links to other websites',
      [
        'This website contains links to websites we do not control. We provide them for convenience and are not responsible for their content or for anything that happens when you use them.',
      ],
    ],
    [
      'No warranty',
      [
        'We work to keep the information on this website accurate and up to date, but we provide it "as is", without any promise that it is complete, current or free of errors, or that the website will always be available.',
      ],
    ],
    [
      'Limitation of liability',
      [
        'To the fullest extent the law allows, FORTHZEN is not liable for any loss or damage arising from your use of this website or from relying on its content. Nothing in these terms limits liability that cannot be limited by law.',
      ],
    ],
    [
      'Changes to these terms',
      [
        'We may change these terms at any time by updating this page. The date at the top shows when they were last changed. Continuing to use the website after a change means you accept the updated terms.',
      ],
    ],
    [
      'Governing law',
      [
        'These terms are governed by the laws of the country in which FORTHZEN is registered, and the courts of that country have jurisdiction over any dispute about them.',
      ],
    ],
    ['Contact us', [`If you have a question about these terms, write to ${email}.`]],
  ],
}
