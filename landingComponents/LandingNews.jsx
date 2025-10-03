import React from 'react';

// NEWS DATA
const newsItems = [
  {
    image: '/news.svg',
    title: '2025/2026 Placement School Leaving Certificate Examination Registration Begins',
    description: 'The Abia State Examinations Development Commission has officially announced the commencement of registration for the 2025/2026 Placement School Leaving Certificate Examination (PSLCE). This crucial examination, administered by the Ministry of Education, is designed to assess and certify the academic performance of pupils in Primary 6 and Junior Secondary School (JSS3) across public and approved private schools in the state. Registration is now open for all eligible candidates through the Commission’s online portal, providing a fast, secure, and user-friendly platform for schools and parents. The digital process eliminates paperwork, reduces errors, and ensures real-time confirmation of entries and payments. Schools are required to log in to the EDC website to upload candidate data, select examination centers, and complete payment via approved channels.',
    imagePosition: 'left',
  },
  {
    image: '/news.svg',
    title: '2025/2026 Placement School Leaving Certificate Examination Registration Deadline',
    description: 'The deadline for registration for the 2025/2026 Placement School Leaving Certificate Examination is set for April 30, 2025. All schools and candidates are urged to complete their registrations well before the cutoff date to avoid last-minute complications. After this date, registration will no longer be accepted, and late entries will not be accommodated by the Commission.',
    imagePosition: 'right',
  },
  {
    image: '/news.svg',
    title: 'Frequently Asked Questions about PSLCE Registration',
    description: 'To assist candidates and schools during the registration process, the Abia State Examinations Development Commission has published a comprehensive FAQ section on their website. This resource addresses common inquiries related to eligibility, examination centers, and payment methods. Schools and parents are encouraged to consult this section to ensure a smooth registration experience and to clarify any uncertainties.',
    imagePosition: 'left',
  },
];

const NewsSection = ({ item, idx }) => {
  const isImageLeft = item.imagePosition === 'left';
  // SET HEIGHT -Based on index
  const sectionHeight = idx === 0 ? 424 : 393;
  // FIRST LINE - split description to put 'Registration is now' on a new line
  let descriptionContent;
  if (idx === 0) {
    const splitText = item.description.split('Registration is now');
    if (splitText.length > 1) {
      descriptionContent = (
        <>
          {splitText[0]}
          <br />
          <span className="">Registration is now</span>
          {splitText[1].startsWith(' open') ? splitText[1] : ' ' + splitText[1]}
        </>
      );
    } else {
      descriptionContent = item.description;
    }
  } else {
    descriptionContent = item.description;
  }
  return (
    <div
      className="flex items-start mt-10 mb-10 mx-auto"
      style={{ flexDirection: isImageLeft ? 'row' : 'row-reverse', width: 1104, height: sectionHeight, gap: 40 }}
    >
      <div
        className="flex items-center justify-center"
        style={{ width: 410, height: 320, background: 'none' }}
      >
        <img
          src={item.image}
          alt={item.title}
          className="object-cover  w-full h-full"
        />
      </div>
      <div className="flex flex-col text-left" style={{ width: 621 }}>
        <h1 className="text-2xl font-bold text-black mb-2">{item.title}</h1>
        <p className="text-black text-base">{descriptionContent}</p>
      </div>
    </div>
  );
};

const LandingNews = () => {
  return (
    <div className="flex flex-col gap-8 items-center">
      {newsItems.map((item, idx) => (
        <NewsSection key={idx} item={item} idx={idx} />
      ))}
    </div>
  );
};

export default LandingNews;
