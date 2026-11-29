import { sections } from './sections';

export type Story = {
  title: string;
  section: (typeof sections)[number];
  date: string;
  slug: string;
  dek: string;
  image?: string;
};

const IMAGE_MAP: Record<string, string> = {
  'slu-foundation-week-kickoff': '/images/foundation-week-kickoff.jpg',
  'slu-foundation-week-day-1': '/images/foundation-week-day-1.jpg',
  'slu-foundation-week-day-2': '/images/foundation-week-day-2.jpg',
  'slu-foundation-week-day-3': '/images/foundation-week-day-3.jpg',
  'slu-career-orientation-grade-12': '/images/career-orientation.jpg',
  'slu-final-research-defense-batch-2027': '/images/final-research-defense.jpg',
  'slu-concludes-rosary-month-eucharistic-celebration': '/images/rosary-month-celebration.jpg',
  'happy-birthday-sir-alejandro-pablico': '/images/birthday-principal.jpg',
  'the-pax-in-sheeps-clothing': '/images/pax-in-sheeps-clothing.jpg',
  'landas-2026-day-1': '/images/landas-day-1.jpg',
  'landas-2026-day-2-highlights': '/images/landas-day-2.jpg',
  'talk-thesis-to-me': '/images/talk-thesis-to-me.jpg',
  'slu-symphony-of-a-victory': '/images/symphony-of-a-victory.jpg',
  'louisians-dance-to-victory-inter-pe': '/images/inter-pe-dance-competition.jpg',
  'campus-in-conversation': '/images/symphony-of-a-victory.jpg',
  'stories-between-classes': '/images/symphony-of-a-victory.jpg',
  'work-behind-the-game': '/images/inter-pe-dance-competition.jpg',
  'small-questions': '/images/symphony-of-a-victory.jpg',
  'editorial-desk': '/images/pax-in-sheeps-clothing.jpg',
  'campus-owes-readers': '/images/symphony-of-a-victory.jpg',
  'one-panel-many-questions': '/images/pax-in-sheeps-clothing.jpg',
  'sound-desk-preview': '/images/symphony-of-a-victory.jpg',
};

export const stories: Story[] = [
  {
    title: 'A campus in conversation',
    section: 'News',
    date: 'PLACEHOLDER • 4 MIN READ',
    slug: 'campus-in-conversation',
    image: IMAGE_MAP['campus-in-conversation'],
    dek:
      'A sample stand-in for a reported story about the questions shaping campus life.',
  },
  {
    title: 'The stories between classes',
    section: 'Features',
    date: 'PLACEHOLDER • 6 MIN READ',
    slug: 'stories-between-classes',
    image: IMAGE_MAP['stories-between-classes'],
    dek:
      'An illustrative feature placeholder about the everyday rhythms of student life.',
  },
  {
    title: 'The work behind the game',
    section: 'Sports',
    date: 'PLACEHOLDER • 3 MIN READ',
    slug: 'work-behind-the-game',
    image: IMAGE_MAP['work-behind-the-game'],
    dek:
      'A sample sports feature slot for coverage, analysis and campus athletics.',
  },
  {
    title: 'Small questions, larger discoveries',
    section: 'Sci-Tech',
    date: 'PLACEHOLDER • 5 MIN READ',
    slug: 'small-questions',
    image: IMAGE_MAP['small-questions'],
    dek:
      'A replaceable space for student reporting on science, technology and ideas.',
  },
  {
    title: 'An editorial desk, still taking shape',
    section: 'Editorial',
    date: 'PLACEHOLDER • EDITORIAL',
    slug: 'editorial-desk',
    image: IMAGE_MAP['editorial-desk'],
    dek:
      'A clearly marked sample headline reserved for a future staff editorial.',
  },
  {
    title: 'What a campus owes its readers',
    section: 'Opinion',
    date: 'PLACEHOLDER • 4 MIN READ',
    slug: 'campus-owes-readers',
    image: IMAGE_MAP['campus-owes-readers'],
    dek:
      'Opinion placeholder. Replace with a clearly attributed, edited contribution.',
  },
  {
    title: 'One panel, many questions',
    section: 'Cartoon',
    date: 'PLACEHOLDER • CARTOON',
    slug: 'one-panel-many-questions',
    image: IMAGE_MAP['one-panel-many-questions'],
    dek:
      'A reserved space for an original cartoon and its artist credit.',
  },
  {
    title: 'Listen closely: a sound desk preview',
    section: 'Multimedia',
    date: 'PLACEHOLDER • AUDIO',
    slug: 'sound-desk-preview',
    image: IMAGE_MAP['sound-desk-preview'],
    dek:
      'A reserved space for a verified student audio or video feature.',
  },
  {
    title: 'A Legacy of Excellence, A Celebration of the Arts: SLU BEdS Foundation Week Day 3!',
    section: 'Features',
    date: 'November 28, 2026',
    slug: 'slu-foundation-week-day-3',
    dek: 'Saint Louis University celebrates its 115th Foundation Anniversary with a Science Month exhibit ribbon-cutting and performances by SLU-CCA groups.',
    image: IMAGE_MAP['slu-foundation-week-day-3'],
    body: `The celebration continues as Saint Louis University marks its 115th Foundation Anniversary through another day of meaningful activities on November 25, 2026, commemorating more than a century of faith, service, and excellence.

The occasion also marks the birthday of School Principal Alejandro P. Pablico. The SLU community extends its warmest birthday greetings and wishes him continued success and abundant blessings.

One of the highlights of the day is the ribbon-cutting ceremony for the Science Month Celebration exhibit, led by Sir Alejandro P. Pablico, Ma’am Ria Robles , Ma’am Lorna Lucas, Ma’am Annaliza Pagaling, and Mr. Almark Bisaya. The ceremony was witnessed by the students of 12 STEM B – St. Therese of Lisieux, who joined as spectators in celebrating the exhibit’s presentation.

Adding rhythm and color to the festivities, the Saint Louis University Center of Culture and the Arts (SLU-CCA) takes center stage through a series of musical, dance, and theatrical performances featuring Tanghalang SLU, SLU Symphonic Band, SLU Dance Troupe, SLU Orchestra, and SLU Glee Club!

✍️: Miravalles, G.`,
  },
  {
    title: 'The Excitement Keeps Going: SLU BEdS Foundation Week Day 2!',
    section: 'Features',
    date: 'November 28, 2026',
    slug: 'slu-foundation-week-day-2',
    dek: 'Different clubs and organizations prepare their booths, exhibits, and performances for Foundation Week.',
    image: IMAGE_MAP['slu-foundation-week-day-2'],
    body: `The excitement continues as different clubs and organizations prepare their booths, exhibits, and performances for the much-awaited Foundation Week celebration! Showcasing creativity, talent, and school spirit, each organization brings something unique to the festivities. 🏞️💙

📸: Bayona, C., Rollon, J., Velasco, D.
✍️: Umengan, C.`,
  },
  {
    title: 'A look back at the highlights of Day 1 of SLU BEdS Foundation Week 2026!',
    section: 'Features',
    date: 'November 25, 2026',
    slug: 'slu-foundation-week-day-1',
    dek: 'A look back at the highlights of Day 1 of Foundation Week 2026.',
    image: IMAGE_MAP['slu-foundation-week-day-1'],
    body: `A look back at the highlights of Day 1 of SLU BEdS Foundation Week 2026! 💛💙`,
  },
  {
    title: 'SLU BEdS kicks off Foundation Week 2026!',
    section: 'News',
    date: 'November 25, 2026',
    slug: 'slu-foundation-week-kickoff',
    dek: 'SLU BEdS kicked off its Foundation Week celebration on November 23, 2026, with an opening program highlighted by the ceremonial dropping of banners.',
    image: IMAGE_MAP['slu-foundation-week-kickoff'],
    body: `SLU BEdS kicked off its Foundation Week celebration on November 23, 2026, with an opening program highlighted by the ceremonial dropping of banners.

Hosted by masters of ceremonies Jurimae Nica P. Balaoag and Franz Jeremiah W. Carpio, the program gathered students from different grade levels to witness the banner unveiling, marking the start of a week-long celebration. 🎉

✍️: Aberin, K.
📸: Sison, R., Soriano, A.`,
  },
  {
    title: 'Happy Birthday, Sir Alejandro P. Pablico!',
    section: 'News',
    date: 'November 25, 2026',
    slug: 'happy-birthday-sir-alejandro-pablico',
    dek: 'The Louisian family extends its warmest birthday greetings to Principal Alejandro P. Pablico.',
    image: IMAGE_MAP['happy-birthday-sir-alejandro-pablico'],
    body: `The Louisian family extends its warmest birthday greetings to our beloved principal. May your special day be filled with happiness and meaningful moments. We pray that you may be blessed with good health, happiness, and many more years of success. Thank you for your continuous dedication and guidance to the SLU BEdS community, Sir! 💕

Layout by: Andaya, R.`,
  },
  {
    title: 'The Pax in Sheep\'s Clothing',
    section: 'Editorial',
    date: 'November 19, 2026',
    slug: 'the-pax-in-sheeps-clothing',
    dek: 'Just like an orange cunning fox, the Pax is not what truly meets the eye.',
    image: IMAGE_MAP['the-pax-in-sheeps-clothing'],
    body: `Just like an orange cunning fox, the Pax is not what truly meets the eye.

Behind the hollow promise of technological advancement and innovation lies a true horror awaiting the nation: the failure to uphold our role as environmental stewards and the inevitable depletion of natural resources. While President Marcos Jr. presents Pax Silica as an initiator of the Philippines’ promising economic growth, the price of progress comes at a heavy expense—in which the cost is the nation itself.

Thus, on the 13th of November 2026, seven Baguio-Benguet universities marched from downtown Baguio to Igorot Park in a mass walkout intended to oppose Trump’s arrival in the Philippines and express their strong opposition to Pax Silica. The universities present were Saint Louis University, University of the Cordilleras, University of Baguio, University of the Philippines Baguio, Benguet State University, Easter College, and Baguio National Science High School.

Department of Environment and Natural Resources (DENR) Secretary Juan Miguel Cuna confirmed that no environmental assessment has been conducted on Pax Silica. A project of this scale requires transparent environmental assessments through which every Filipino can determine whether its benefits outweigh its shortcomings. What environmental safeguards do we truly have to ensure that Pax Silica does not drain the nation of its resources?

To illustrate the utility demands of Pax Silica, Albay 1st District Representative Cielo Lagman states that the project requires 130 million liters of water alongside 3 gigawatts of electricity, or 16% of Luzon’s current grid capacity. This level of consumption is equivalent to the daily consumption of 600,000 households, which also poses potential detrimental challenges during El Niño. It is evident that we may not be able to cope with the grand project’s staggering demands. The implications reveal fatal flaws in decision-making, wherein national sustainability and security are at risk.

There must be more transparent consultations with various departments concerning the construction of such projects. In the government’s pursuit of innovation, numerous questions regarding their maintenance are always left unanswered. These decisions require careful planning and consideration of their implementation, benefits, and shortcomings. While the ambition of this project stands tall, it should be of no use to us if the marginalized are made to bear its costs.

Pax may be as sly as a fox. Yet, the nation is well aware that it is not what meets the eye.

✍️: De Guzman, P.
🖼️: Agonas, L.`,
  },
  {
    title: 'SLU BEdS Concludes Rosary, Mission Month with Eucharistic Celebration',
    section: 'News',
    date: 'November 16, 2026',
    slug: 'slu-concludes-rosary-month-eucharistic-celebration',
    dek: 'Saint Louis University Basic Education School marked the culmination of Rosary and Mission Month with a Eucharistic Celebration on November 16, 2026.',
    image: IMAGE_MAP['slu-concludes-rosary-month-eucharistic-celebration'],
    body: `The Saint Louis University Basic Education School (SLU BEdS) marked the culmination of Rosary and Mission Month with a Eucharistic Celebration held on November 16, 2026, at the SLU BEdS Open Court.

Before concluding his homily, Rev. Fr. Isaac encouraged Louisians to set a good example wherever they go. “Be a good example wherever you are. You can continue being a Christian by continuing to have the values of faith,” he said, encouraging everyone to keep their faith and hope in God.

“Believe and trust that God will provide everything, no matter how broken you are. Trust in humanity. Continue to do good no matter what; that is the way of being a missionary,” he added.

Before the final blessing, Rev. Fr. Isaac thanked everyone who offered the student-made rosary bracelets and invited the community to extend their hands to bless the rosaries, which will be donated to the hospital community.

Following this, Mr. Alejandro P. Pablico thanked Rev. Fr. Isaac for presiding over the celebration and left the community with a Latin phrase, “In omnibus amare, in omnibus servire,” meaning “in everything, love and serve the Lord” reminding Louisians to carry a spirit of humble service into everything they do.

✍️: Vergara, S.
📸: Abella, A., Adan, L., Tecson, L.`,
  },
  {
    title: 'LANAS 2026: Day 2 Highlights!',
    section: 'Multimedia',
    date: 'November 17, 2026',
    slug: 'landas-2026-day-2-highlights',
    dek: 'Day 2 of LANDAS brought Grade 12 students closer to their future careers through discussions on SONAHBS and SOL.',
    image: IMAGE_MAP['landas-2026-day-2-highlights'],
    videoUrl: 'https://www.facebook.com/share/v/1ALSHMFRLt/',
    body: `The journey continues! Day 2 of LANDAS brought Grade 12 students closer to their future careers through discussions on the School of Nursing, Allied Health and Biological Sciences (SONAHBS) and the School of Law (SOL), alongside an informative session on available scholarships and financial grants.

The day also featured inspiring stories from Louisian alumni representing ABM, HUMSS, and STEM, reminding students that success is not only about the path we choose but also the purpose we carry along the way.

As we take our next steps, may we find the courage to pursue our dreams and serve with purpose.

🎥 Broadcasters: Balingit, C., Foronda, H., Pascua, A.
🎥 Video Editor: Dela Cruz, K.`,
  },
  {
    title: 'The Symphony of a Victory: Three Bands, One Passion',
    section: 'Features',
    date: 'November 16, 2026',
    slug: 'the-symphony-of-a-victory',
    dek: 'Three bands from SLU BEdS - SH showcased their musical talents and earned recognition.',
    image: IMAGE_MAP['slu-symphony-of-a-victory'],
    body: `Every performance begins long before the first note ever reaches an audience. Behind the music, the synchronicity, and the applause are stories of friendship, countless hours of practice, and a shared ambition that brings hearts together as one unique song.

In the recent Battle of the Bands competition held in Baguio City, three bands from SLU BEdS - SH showcased their musical talents and earned recognition on stage: Unwinded, whose member Chris Josef Corpuz was named Best Drummer; J&J Sessions, which secured second place; and SiyangHi, which proudly took home the championship title.

According to all three bands, while winning is an exciting achievement, it is the people who truly make the moments worthwhile. Building connections, strengthening bonds, and sharing experiences create memories that no trophy could ever surpass. It is about recognizing one another’s potential and hard work, coming together as one, and creating art through music. Every obstacle becomes worth overcoming for the joy of bringing people together.

Being part of a band is not simply about stepping onto a stage and playing songs. Although performing under bright lights is thrilling, it is also about having the dedication and passion to show up alongside bandmates with whom one has built a symphony of shared experiences. Ultimately, it is this companionship that makes a victory truly meaningful.

✍️: Antolin, H.
📸: De Leon, C., Shutterbug Photography`,
  },
  {
    title: 'LANDAS 2026: Day 1 Highlights!',
    section: 'Multimedia',
    date: 'November 17, 2026',
    slug: 'landas-2026-day-1',
    dek: 'Grade 12 students explored their strengths and discovered academic opportunities at SEA, SAMCIS, STELA, and SOM.',
    image: IMAGE_MAP['landas-2026-day-1'],
    videoUrl: 'https://www.facebook.com/share/v/1cjATsjTtF/',
    body: `A day of self-discovery, inspiration, and endless possibilities! Relive the highlights of Day 1 as Grade 12 students explored their strengths and discovered the diverse academic opportunities offered by the School of Engineering and Architecture (SEA), School of Accountancy, Management, Computing and Information Studies (SAMCIS), School of Teacher Education and Liberal Arts (STELA), and School of Medicine (SOM).

From creativity and innovation to business, education, and healthcare, students took their first steps toward discovering where their passions could lead.

Every journey begins with a direction. Where will yours lead?

🎥 Broadcasters: Balaoag, J., Liclican, D.
🎥 Video Editor: Grospe, M.`,
  },
  {
    title: 'Talk Thesis to Me',
    section: 'Features',
    date: 'November 16, 2026',
    slug: 'talk-thesis-to-me',
    dek: 'Grade 12 researchers defend their final research studies.',
    image: IMAGE_MAP['talk-thesis-to-me'],
    body: `Look who did their research! Looks like the Louisian halls are quite busy these days, but not with the usual chatter. Lo and behold, Louisian researchers take the floor as Grade 12 researchers take the spotlight for the second day of their Final Research Defense, spearheaded by Sir Nelwyn Tejada. Adding to this academic agenda was guest speaker Ms. Angela Aratas, whose words of encouragement pushed the researchers to become their best selves and highlighted the significance of the pursuit of knowledge. And believe it or not, this was an academic affair worth waiting for.

After months of experimentation and data gathering, literature reviews, countless sleepless nights, and academic crashouts, the researchers finally took center stage to present their innovative ideas and defend their studies. Ideas once formed through hours of brainstorming have evolved into reality and completed investigations, ready to face the verdict of panelists who are prepared to question, evaluate, and deliver their final judgments.

Conducting research is one thing, but defending it? That is a different question. Throughout the day, researchers presented their data, findings, conclusions, and credible evidence. Every data point demands proof, every question seeks clarity, and every panelist challenges the researchers’ understanding of their own studies. But beyond the presentations and anxiety, the defense celebrated the curious case of brilliance and the young minds who turned their ideas into something meaningful. Their confidence was overwhelming, but their citations and conclusions were even more compelling.

No defense comes without pressure and doubts. After all, research is not about being right all the time; it is about being able to adapt and recalibrate when the circumstances demand it.

As the second day of the final defense comes to an end, it turns out that the Grade 12 researchers have more to offer than just their ideas—they have perseverance, ambition, and determination to stand firm with their work. The hypothesis is proven, findings are examined, and questions are answered. Until the next bright idea, keep your sources cited and your brains sharp. Who says academia can’t make the headlines?

✍️: Cabrera, G.
📸: Sison, R., Soriano, A.`,
  },
  {
    title: 'SLU BEdS Opens Final Research Defense for Batch 2027',
    section: 'News',
    date: 'November 16, 2026',
    slug: 'slu-final-research-defense-batch-2027',
    dek: 'Grade 12 student-researchers defend their final research studies at the Final Research Defense.',
    image: IMAGE_MAP['slu-final-research-defense-batch-2027'],
    body: `Taking on the challenge of making research meaningful, Grade 12 student-researchers of Saint Louis University Basic Education School (SLU BEdS) formally opened the Final Research Defense of Batch 2027 anchored on the theme “Touchdown: Return from the Stars - Louisian Researchers Bringing New Discoveries Back to Earth,” at GD Hall on November 12, 2026.

SLU BEdS Principal Alejandro P. Pablico commended the graduating batch for their perseverance and reminded them that integrity outweighs technical complexity during their panel presentations.

“Remember that research is not about having all answers. It is about asking the right questions, being honest with evidence, remaining open to new perspectives, and having the courage to acknowledge the limitations of your work,” Pablico said.

Meanwhile, keynote Speaker Angeila Greff R. Aratas, an alumna of SLU Senior High School Batch 2018 Adamanta, highlighted the social responsibility behind every research study.

“The success of your research mission should not be measured only by how far we travel, but what we bring back. Because what is the point of reaching the stars if we forget the people here on Earth?” Aratas said, encouraging the student-researchers to become effective storytellers of the truth.

Furthermore, Aratas was awarded the Outstanding SLU-BEdS Alumni Louisian Research Icon Award for showcasing Christian living and academic excellence.

The program concluded with a recitation of the Louisian Researcher Affirmation led by Assistant Principal for Academics Lornia E. Lucas, followed by a countdown before students proceeded to their assigned defense rooms.`,
  },
  {
    title: '“Where Do I Go From Here?”: SLU BEdS Holds Career Orientation for Grade 12 Students',
    section: 'News',
    date: 'November 15, 2026',
    slug: 'slu-career-orientation-grade-12',
    dek: 'SLU BEdS holds Career Orientation for Grade 12 students.',
    image: IMAGE_MAP['slu-career-orientation-grade-12'],
    body: `For many students, the transition from high school to college is a rough path to navigate, where the road seems so long that it feels intimidating. Faced with challenges in choosing career paths, the decision-making process can be difficult when the road signs pointing to the tracks they want to explore are overwhelming. In this time of uncertainty, the Center for Counseling and Wellness (CCW) organized LANDAS (Linking Aspirations and Navigating Decisions towards Achieving Success) for graduating students, held on November 10–11, 2026, at the Prince Bernard Gym, SLU Main Campus.

Before facing the journey ahead, Day 1 of LANDAS kicked off with an interactive activity designed to help students reflect on their strengths and weaknesses. This was followed by the opening remarks of Principal Mr. Alejandro Pablico, who instilled the idea that every journey requires direction.

With their minds fueled by inspiration, the graduating class was introduced to the world of creativity and innovation, ready to shape the world through the School of Engineering and Architecture (SEA). For those who understand the language of numbers, business, and the world of cyberspace, the School of Accountancy, Management, Computing and Information Studies (SAMCIS) opens its doors.

Meanwhile, for those driven to understand people, culture, and education, the School of Teacher Education and Liberal Arts (STELA) welcomes future mind-shapers and communicators. Lastly, the School of Medicine (SOM) concluded the day with a current medical student sharing her pre-med journey, inspiring future physicians.

Before the engine for Day 2 started to rev up, Grade 12 students buckled up to enjoy the ride toward their destinations, where their passions and practical considerations intersected. For students who aim to touch lives down to their cells and organs, the School of Nursing, Allied Health and Biological Sciences (SONAHBS) has a lot to offer.

Meanwhile, for students who define saving lives through protecting people’s rights, liberty, and property, the School of Law (SOL) is ready to serve, emphasizing the importance of future lawyers’ voices and the gavel’s tak-tak in making a difference in the world. This was followed by a talk regarding scholarships and grants that students can utilize as financial assistance.

After the career orientation and overview of each department, an exciting segment awaited the students as they met three alumni from different strands: Ms. Sheila Marie L. Tibay (ABM), Mikee Alimorong Ganotan (HUMSS), and Mr. Troy Cruz Quebral (STEM). All three embody what it means to be a Louisian with a purpose: to serve their communities despite moments of uncertainty, encouraging all aspiring Louisian professionals to do the same.

✍️: Canite, K., Dumo, S.
📸: Sison, R., Soriano, A., Tecson, L., Velasco, D.`,
  },
  {
    title: 'Louisians Dance to Victory in Inter-PE Hip-hop and Aerobic Dance Competitions 2026',
    section: 'Features',
    date: 'November 4, 2026',
    slug: 'louisians-dance-to-victory-inter-pe',
    dek: 'Louisians showcased their creativity, coordination, and teamwork as Grade 11 and Grade 12 students took the stage for their respective Inter-PE Aerobic Dance and Hip-hop Competitions.',
    image: IMAGE_MAP['louisians-dance-to-victory-inter-pe'],
    body: `The Louisians showcased their creativity, coordination, and teamwork as Grade 11 and Grade 12 students took the stage for their respective Inter-PE Aerobic Dance and Hip-hop Competitions on October 26, 2026, as part of their Performance-Based Examination (PBE).

The Grade 11 sections demonstrated their skills and energy in the Aerobic Dance Competition, with Care F claiming the championship. The following sections secured the top eight spots:

🏆 AEROBIC DANCE COMPETITION – GRADE 11
🏅 1st Place – Care F
🏅 2nd Place – Care C
🏅 3rd Place – Forge C
🏅 4th Place – Care B
🏅 5th Place – Care A
🏅 6th Place – Care D
🏅 7th Place – Forge B
🏅 8th Place – Shape A

Meanwhile, in the Hip-hop category, Grade 12 STEM H emerged as champion, delivering a lively and synchronized performance. The following sections completed the top eight:

🏆 HIP-HOP COMPETITION – GRADE 12
🏅 1st Place – STEM H
🏅 2nd Place – STEM A
🏅 3rd Place – ABM B
🏅 4th Place – STEM G
🏅 5th Place – STEM B
🏅 6th Place – STEM C
🏅 7th Place – HUMSS B
🏅 8th Place – STEM J

Beyond the rankings, both competitions provided students with opportunities to express themselves through movement, incorporating creativity, cultural elements, and teamwork into their performances.

Ultimately, the competitions highlighted the Louisians’ dedication, discipline, and camaraderie, proving that success in dance goes beyond winning, it also comes from working together, expressing individuality, and celebrating the spirit of the school community.

✍️: Ong Cua, I., Pradez, A.
📸: Abrigo, A., Adan, L., Tecson, L., Yparraguirre, C.`,
  },
];
