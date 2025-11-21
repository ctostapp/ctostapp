import { FileText, Scale, AlertCircle, Users, CreditCard, Ban } from 'lucide-react';

function TermsConditions() {
  const sections = [
    {
      icon: FileText,
      title: 'Interpretation and Definitions',
      content: [
        {
          subtitle: 'Interpretation',
          text: `The words whose initial letters are capitalized have meanings defined under the following conditions.
The following definitions shall have the same meaning regardless of whether they appear in singular or plural.`,
        },
        {
          subtitle: 'Definitions',
          text: `For the purposes of these Terms and Conditions:

- Affiliate means an entity that controls, is controlled by, or is under common control with a party, where "control" means ownership of 50% or more of the shares, equity interest or other securities entitled to vote for election of directors or other managing authority.

- Country refers to: Florida, United States

- Company (referred to as either "the Company", "We", "Us" or "Our" in this Agreement) refers to ctostapp.

- Device means any device that can access the Service such as a computer, a cell phone or a digital tablet.

- Service refers to the Website.

- Terms and Conditions (also referred as "Terms") mean these Terms and Conditions that form the entire agreement between You and the Company regarding the use of the Service.

- Third-party Social Media Service means any services or content (including data, information, products or services) provided by a third-party that may be displayed, included or made available by the Service.

- Website refers to ctostapp, accessible from https://ctostapp.com/

- You means the individual accessing or using the Service, or the company, or other legal entity on behalf of which such individual is accessing or using the Service, as applicable.`,
        },
      ],
    },
    {
      icon: Users,
      title: 'Acknowledgment',
      content: [
        {
          text: `These are the Terms and Conditions governing the use of this Service and the agreement that operates between You and the Company.
These Terms and Conditions set out the rights and obligations of all users regarding the use of the Service.

Your access to and use of the Service is conditioned on Your acceptance of and compliance with these Terms and Conditions.
These Terms and Conditions apply to all visitors, users and others who access or use the Service.

By accessing or using the Service You agree to be bound by these Terms and Conditions.
If You disagree with any part of these Terms and Conditions then You may not access the Service.

You represent that you are over the age of 18. The Company does not permit those under 18 to use the Service.

Your access to and use of the Service is also conditioned on Your acceptance of and compliance with the Privacy Policy of the Company.
Please read Our Privacy Policy carefully before using Our Service.`,
        },
      ],
    },
    {
      icon: AlertCircle,
      title: 'Links to Other Websites',
      content: [
        {
          text: `Our Service may contain links to third-party web sites or services that are not owned or controlled by the Company.

The Company has no control over, and assumes no responsibility for, the content, privacy policies, or practices of any third party web sites or services.
You further acknowledge and agree that the Company shall not be responsible or liable, directly or indirectly, for any damage or loss caused or alleged to be caused by or in connection with
the use of or reliance on any such content, goods or services available on or through any such web sites or services.

We strongly advise You to read the terms and conditions and privacy policies of any third-party web sites or services that You visit.`,
        },
      ],
    },
    {
      icon: Ban,
      title: 'Termination',
      content: [
        {
          text: `We may terminate or suspend Your access immediately, without prior notice or liability, for any reason whatsoever,
including without limitation if You breach these Terms and Conditions.

Upon termination, Your right to use the Service will cease immediately.`,
        },
      ],
    },
    {
      icon: Scale,
      title: 'Limitation of Liability',
      content: [
        {
          text: `Notwithstanding any damages that You might incur, the entire liability of the Company and any of its suppliers under any provision
of this Terms and Your exclusive remedy for all of the foregoing shall be limited to the amount actually paid by You through the Service or 100 USD
if You haven't purchased anything through the Service.

To the maximum extent permitted by applicable law, in no event shall the Company or its suppliers be liable for any special, incidental, indirect,
or consequential damages whatsoever (including, but not limited to, damages for loss of profits, loss of data or other information, for business
interruption, for personal injury, loss of privacy arising out of or in any way related to the use of or inability to use the Service, third-party
software and/or third-party hardware used with the Service, or otherwise in connection with any provision of this Terms), even if the Company or
any supplier has been advised of the possibility of such damages and even if the remedy fails of its essential purpose.`,
        },
      ],
    },
    {
      icon: AlertCircle,
      title: '"AS IS" and "AS AVAILABLE" Disclaimer',
      content: [
        {
          text: `The Service is provided to You "AS IS" and "AS AVAILABLE" and with all faults and defects without warranty of any kind.
The Company expressly disclaims all warranties, whether express, implied, statutory or otherwise, with respect to the Service.`,
        },
      ],
    },
    {
      icon: Scale,
      title: 'Governing Law',
      content: [
        {
          text: `The laws of the Country, excluding its conflicts of law rules, shall govern this Terms and Your use of the Service.`,
        },
      ],
    },
    {
      icon: Users,
      title: 'Disputes Resolution',
      content: [
        {
          text: `If You have any concern or dispute about the Service, You agree to first try to resolve the dispute informally by contacting the Company.`,
        },
      ],
    },
    {
      icon: FileText,
      title: 'For European Union (EU) Users',
      content: [
        {
          text: `If You are a European Union consumer, you will benefit from any mandatory provisions of the law of the country in which You are resident.`,
        },
      ],
    },
    {
      icon: AlertCircle,
      title: 'United States Legal Compliance',
      content: [
        {
          text: `You represent and warrant that (i) You are not located in a country that is subject to the United States government embargo,
or that has been designated by the United States government as a "terrorist supporting" country, and (ii) You are not listed on any United States
government list of prohibited or restricted parties.`,
        },
      ],
    },
    {
      icon: Scale,
      title: 'Severability and Waiver',
      content: [
        {
          subtitle: 'Severability',
          text: `If any provision of these Terms is held to be unenforceable or invalid, such provision will be changed and interpreted to accomplish
the objectives of such provision to the greatest extent possible under applicable law and the remaining provisions will continue in full force and effect.`,
        },
        {
          subtitle: 'Waiver',
          text: `The failure to exercise a right or to require performance of an obligation under these Terms shall not affect a party's ability to
exercise such right or require such performance at any time thereafter nor shall the waiver of a breach constitute a waiver of any subsequent breach.`,
        },
      ],
    },
    {
      icon: FileText,
      title: 'Translation Interpretation',
      content: [
        {
          text: `These Terms and Conditions may have been translated if We have made them available to You on our Service.
You agree that the original English text shall prevail in the case of a dispute.`,
        },
      ],
    },
    {
      icon: Ban,
      title: 'Changes to These Terms and Conditions',
      content: [
        {
          text: `We reserve the right, at Our sole discretion, to modify or replace these Terms at any time.
If a revision is material We will make reasonable efforts to provide at least 30 days' notice prior to any new terms taking effect.`,
        },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#141E46] pt-28 md:pt-36 pb-16 text-[#FFF5E0]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-[#FFF5E0] to-[#8DECB4] bg-clip-text text-transparent">
              Terms &
            </span>
            <span className="bg-gradient-to-r from-[#41B06E] to-[#8DECB4] bg-clip-text text-transparent">
              {' '}Conditions
            </span>
          </h1>
          <p className="text-lg text-[#8DECB4]">
            Last Updated: November 13, 2025
          </p>
          <p className="text-[#FFF5E0]/70 mt-4 max-w-2xl mx-auto">
            Please read these terms and conditions carefully before using Our Service.
          </p>
        </div>

        <div className="space-y-8">
          {sections.map((section, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-[#1f2b64]/70 to-[#141E46]/60 backdrop-blur-lg rounded-3xl p-8 border border-[#8DECB4]/10 hover:border-[#8DECB4]/40 transition-all duration-500"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#41B06E] to-[#8DECB4] flex items-center justify-center flex-shrink-0 shadow-lg shadow-[#8DECB4]/30">
                  <section.icon className="text-[#141E46]" size={24} />
                </div>
                <h2 className="text-2xl font-bold text-[#FFF5E0] mt-2">
                  {section.title}
                </h2>
              </div>

              <div className="space-y-6 ml-16">
                {section.content.map((item, i) => (
                  <div key={i}>
                    {item.subtitle && (
                      <h3 className="text-lg font-semibold text-[#8DECB4] mb-2">
                        {item.subtitle}
                      </h3>
                    )}
                    <p className="text-[#FFF5E0]/80 leading-relaxed whitespace-pre-line">
                      {item.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="bg-gradient-to-br from-[#1f2b64]/70 to-[#141E46]/60 backdrop-blur-lg rounded-3xl p-8 border border-[#8DECB4]/10">
            <h2 className="text-2xl font-bold text-[#FFF5E0] mb-6">Contact Us</h2>
            <p className="text-[#FFF5E0]/80 leading-relaxed">
              If you have any questions about these Terms and Conditions, You can contact us:
            </p>
            <ul className="text-[#FFF5E0]/80 mt-4 list-disc list-inside space-y-1">
              <li>By email: contact@ctostapp.com</li>
              <li>By phone: +12315501090</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="text-[#8DECB4]/80 text-sm">
            By using ctostapp, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions.
          </p>
        </div>
      </div>
    </div>
  );
}

export default TermsConditions;
