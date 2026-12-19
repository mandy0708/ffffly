import type { WorkProjectDetail } from '@/lib/work-projects';
type ProjectCopy = Pick<WorkProjectDetail, 'title' | 'description' | 'role' | 'client' | 'deliverables' | 'narrative'> & Pick<WorkProjectDetail, 'narrativeGroups'>;
export const projectEnglish: Record<string, ProjectCopy> = {
  'northeastern-choice-branding': {
    title: 'Northeastern Choice — Brand & Packaging Design',
    description: 'As a former co-founder, I led branding, packaging, product copy and e-commerce pages, photography, print production and shipping.',
    role: 'Former Co-founder / Brand & Packaging Designer', client: 'Northeastern Choice (co-founded brand)',
    deliverables: ['Logo & visual identity', 'Product packaging range', 'Product pages & marketing visuals'],
    narrative: ['Northeastern Choice is an agricultural products brand I co-founded and helped operate. As both co-founder and designer, I managed the process from defining the brand and designing products to production and fulfilment. I have since left the business.'],
    narrativeGroups: [
      { title: 'Brand & Design', items: ['Defined the brand positioning and creative direction, and designed the logo and visual identity.', 'Designed a consistent packaging range across products and sizes.'] },
      { title: 'Content & Photography', items: ['Wrote product marketing copy and planned and designed e-commerce product pages.', 'Coordinated the photography company and crew, set the visual direction and managed product shoots.'] },
      { title: 'Production & Fulfilment', items: ['Worked with print suppliers and followed packaging through production.', 'Confirmed SKUs, product specifications and asset packs, coordinated logistics and arranged shipping.'] },
    ],
  },
  'yuanhuan-intelligent': {
    title: 'MetaCircle — Brand Identity', description: 'A brand identity and visual system for MetaCircle, an enterprise analytics platform.', role: 'Brand Designer', client: 'MetaCircle', deliverables: ['Logo & visual identity', 'Brand visual system', 'Brand applications'],
    narrative: ['MetaCircle provides business diagnostics and quality management for enterprises. Its identity needed to express both intelligence and continuous improvement. I built the core mark from dashed diamonds arranged in a ring: the diamonds suggest slices of data, while the ring represents an ongoing analytical feedback loop. The geometric language brings precision and order to the technology brand.', 'A deep purple gradient with brighter accents conveys expertise and a forward-looking outlook. The identity extends across the website, social channels, stationery, drinkware and illuminated signage, forming a cohesive and adaptable visual system.'],
  },
  'zhipu-brand-upgrade': {
    title: 'Zhipu — Brand Positioning & Identity Refresh', description: 'Leading a brand refresh from initial proposals through implementation.', role: 'Brand Designer', client: 'Zhipu', deliverables: ['Creative concept proposals', 'New brand logo', 'Visual identity system', 'Main brand website'],
    narrative: ['As Zhipu grew, its existing identity could no longer fully represent the business or support its international ambitions. Starting with brand strategy and audience insights, I identified three defining qualities: foundation models, academic rigour and safety. Through multiple creative proposals and rounds of alignment, I helped build consensus around a new logo and complete visual identity.'],
  },
  'zhipu-agent-openday': {
    title: 'Agent OpenDay', description: 'Event identity and on-site visual design for Zhipu’s Agent OpenDay.', role: 'Brand Design Lead', client: 'Zhipu', deliverables: ['Event key visual', 'Keynote presentations', 'Core event assets', 'Stage & venue production guidance'],
    narrative: ['Agent OpenDay introduced AutoGLM and GLM-PC and presented the GLM-OS concept for the first time. The central idea—a shift in human–computer interaction—was an abstract technical story that needed to be immediately understandable to hundreds of guests and the cameras covering the event.', 'I retained the brand’s signature technology blue and black, introducing flowing gradients and light effects to suggest the new forms of interaction enabled by agents. I designed the event identity, core assets and key guest presentations, then guided interns and suppliers in extending the system to stage screens and wayfinding. The result was a consistent visual language across the content and the physical venue.'],
  },
  'zhipu-foundation-model': {
    title: 'Zhipu — Model Launch Visuals & Benchmarks', description: 'A visual framework for foundation model launches and benchmark charts.', role: 'Brand Designer', client: 'Zhipu', deliverables: ['Brand design principles', 'Visual identity guidelines'],
    narrative: ['Foundation models sit at the heart of Zhipu’s technical story. Launch visuals shape first impressions, while benchmarks are among the most frequently quoted and shared launch assets. In 2025–2026, I established key visual layouts, an overall creative direction and benchmark chart guidelines to unify data presentation across the blog and marketing materials.', 'The framework supported a rigorous, credible public presence and gave frequent launches a consistent visual foundation.'],
  },
  '4paradigm-branding': {
    title: '4Paradigm — Brand Identity System', description: 'Building a coherent visual identity for 4Paradigm.', role: 'Brand Design Lead', client: '4Paradigm', deliverables: ['Model launch key visuals', 'Benchmark design guidelines', 'Model launch marketing assets'],
    narrative: ['In 2019, 4Paradigm was a rapidly growing enterprise AI company with strong technical capabilities but a need for consistent internal and external brand expression. I introduced a structured approach to identifying the brand’s defining qualities, then developed a complete visual identity manual and design standards. I also helped communicate these guidelines internally so the system could be applied consistently.', 'The identity system received both market and professional recognition. The visual identity won a K-Design Award in 2022, while the packaging received iF, Contemporary Good Design and Asia Design awards.'],
  },
  '4paradigm-marketing': {
    title: '4Paradigm — Marketing & Employer Branding', description: 'Marketing visuals and an employer-brand illustration system across key brand touchpoints.', role: 'Brand Designer', client: '4Paradigm', deliverables: ['Launch identities & applications', 'Employer-brand illustration guidelines & assets', 'Marketing posters', 'Company brochure'],
    narrative: ['For an enterprise business, every public appearance matters. Working from 4Paradigm’s “AI for Everyone” proposition, we developed complementary visual systems for marketing and employer branding. Marketing covered launches, offline campaigns, posters and company brochures; employer branding established a consistent illustration style and asset library for recruitment and corporate communications.', 'A shared approach to illustration, colour and texture connected the materials, allowing each appearance to strengthen an established brand impression rather than start from scratch.'],
  },
  '4paradigm-product-delivery': {
    title: '4Paradigm — Product Marketing & Documentation', description: 'AI computing appliances, accelerator cards, chronic care devices, robots and industry solutions.', role: 'Brand Design Lead', client: '4Paradigm', deliverables: ['Brochures', 'Product sheets', 'White papers', 'User manuals', 'Hardware visual design'],
    narrative: ['4Paradigm’s products spanned hardware, platforms and applications. As marketing and delivery materials grew, they needed a unified system. As brand design lead, I organised materials into four groups—corporate identity, product and solution marketing, documentation and specialist assets—and defined the purpose and design standards for each.', 'I established brochure templates with consistent colours, typography and layout grids, with distinct layouts and primary colours for hardware, platforms and applications. Company brochures, white papers and manuals followed the same visual language. I also designed the visual appearance of computing appliances and AI accelerator cards to connect the physical products with the brand.'],
  },
  '4paradigm-culture-ip': {
    title: '4Paradigm — Culture & Character Design', description: 'A brand character that makes company culture tangible and builds an emotional connection with employees.', role: 'Brand Designer', client: '4Paradigm', deliverables: ['Character design', 'Character guidelines'],
    narrative: ['The challenge: give company culture a recognisable vehicle that can communicate with employees on an emotional level.', 'The goal: help employees identify with the company’s culture in an enjoyable workplace, strengthening a sense of belonging while expressing the company’s personality.', 'The solution: a corporate character with the flexibility to carry stories and evolve into new content. It makes cultural values more approachable while keeping their expression consistent across touchpoints.'],
  },
  '4paradigm-heiwa-ip': {
    title: 'Heiwa — Brand Character & Merchandise', description: 'A friendly brand mascot inspired by 4Paradigm’s “AI for Everyone” vision.', role: 'Character Designer', client: '4Paradigm', deliverables: ['Character design concepts'],
    narrative: ['Heiwa brings a friendlier face to 4Paradigm’s “AI for Everyone” vision. A rounded charcoal body, expressive triangular ears and a playful expression make the technology brand more approachable. The dark palette and restrained lines retain its technical character, while oversized ears and round eyes make the mascot memorable.', 'I extended the character into everyday expressions and merchandise, including blankets, backpack badges and knitted-hat pins. These applications bring Heiwa into work and daily life, creating a warmer connection between the brand and its audiences.'],
  },
  '4paradigm-culture-system': {
    title: '4Paradigm — Culture Visual System', description: 'Translating the company’s vision and mission into a flexible visual language.', role: 'Brand Designer', client: '4Paradigm', deliverables: ['Vision & mission visuals', 'Culture symbol system', 'T-shirts & merchandise'],
    narrative: ['Built around 4Paradigm’s “AI for Everyone” vision and mission, this flexible system uses geometric symbols to echo the technical character of the brand.', 'The symbols extend from vision posters to T-shirts and other merchandise, making abstract cultural ideas visible and tangible in everyday work.'],
  },
  '4paradigm-onboarding-gifts': {
    title: '4Paradigm — Welcome Gifts & Milestone Badges', description: 'A gift and badge system for welcoming new hires and celebrating work anniversaries.', role: 'Brand Designer', client: '4Paradigm', deliverables: ['Welcome gift box', 'Work anniversary badges', 'Branded merchandise'],
    narrative: ['I designed a gift and badge system for new hires and work anniversaries. From a “Welcome” badge to badges marking 0, 1, 2 and 4 years, the friendly visual language recognises employees and their time with the company.', 'The gift packaging extends the brand identity, making each unboxing another moment in the employee’s brand experience.'],
  },
  '4paradigm-store-gifts': {
    title: '4Paradigm — Company Store Merchandise', description: 'Branded notebooks and socks for 4Paradigm’s internal merchandise store.', role: 'Brand Designer', client: '4Paradigm', deliverables: ['Notebook design', 'Sock design'],
    narrative: ['Using 4Paradigm’s character and colour palette, I developed everyday office merchandise. Embossed notebooks in deep blue and charcoal feature the walking mascot subtly on their covers, balancing practicality with recognition.', 'A range of socks combines contrasting purple, green and yellow with repeating character motifs, adding a playful expression of the technology brand to everyday wear.'],
  },
  '4paradigm-mahjong': {
    title: '4Paradigm — Custom Mahjong Set', description: 'Turning the brand’s visual system into a playful cultural gift.', role: 'Brand Designer', client: '4Paradigm', deliverables: ['Tile graphics', 'Custom gift box & accessories', 'Brand symbol applications'],
    narrative: ['I extended 4Paradigm’s visual language into a custom mahjong set. The “4” mark, brand colours and symbols are integrated into the tile designs, bringing the brand into an engaging, tactile everyday experience.', 'A matching gift box, dice and counters complete a coherent set with both collectible appeal and potential to spark conversation around the brand.'],
  },
  'tetellus-branding': {
    title: 'Tetellus — Brand Identity', description: 'A complete brand identity for an intelligent technology company.', role: 'Brand Designer', client: 'Tetellus', deliverables: ['Logo & visual identity', 'Brand visual system', 'Brand applications'],
    narrative: ['Guided by the idea of making technology accessible and building an intelligent world, I developed a complete identity for Tetellus. The logo, colour palette and geometric language balance technological confidence with approachability.', 'Deep blue, red-to-blue gradients and planetary and orbital symbols turn the brand’s promise of accessible technology into flexible assets for a wide range of applications.'],
  },
  'product-packaging-design': {
    title: 'Selected Product Packaging', description: 'Packaging for fragrance, tea, nutritional foods, fresh noodles and other lifestyle products.', role: 'Packaging Designer', client: 'Florid / ëmonster / Anwei / Noodle Diary / China Telecom', deliverables: ['Packaging structure & graphics', 'Gift boxes & outer packaging', 'Product range visual systems'],
    narrative: ['From herbal teas and scented candles to nutritional foods, fresh chicken-soup noodles and festive gift boxes, I developed packaging from structure to graphic expression across wellness, fragrance and lifestyle categories.', 'Each project starts with the brand’s character and product benefits. Colour and graphics communicate both functional and emotional value, creating a distinctive shelf presence while accounting for display and production requirements.'],
  },
  'meizhibao-branding': {
    title: 'MEIZHIBAO — Brand & Product Packaging', description: 'An identity and structural packaging system for a hair-care and personal-care brand.', role: 'Brand & Packaging Designer', client: 'MEIZHIBAO', deliverables: ['Logo & visual identity', 'Brand applications', 'Packaging structure & graphics'],
    narrative: ['MEIZHIBAO focuses on hair care and post-transplant care, requiring an identity that balances expertise with approachability. A fine, modern bilingual wordmark and restrained black and grey establish a professional tone. Fluid neon-green gradients suggest hair growth and vitality, giving the brand a distinctive visual signature.', 'Slim rectangular packaging extends this graphic language, with silver-grey inner boxes and cork supports balancing protection and the unboxing experience. Business cards, tote bags and outdoor lightboxes carry the same system across brand touchpoints.'],
  },
  'emonster-branding': {
    title: 'ëmonster — Fragrance Brand & Packaging', description: 'Building a fragrance brand from the ground up, including packaging for its first four scents.', role: 'Brand & Packaging Designer', client: 'ëmonster', deliverables: ['Logo & visual identity', 'Brand applications', 'Digital visuals', 'Fragrance range packaging'],
    narrative: ['ëmonster is a fragrance brand built from the ground up around an optimistic attitude: everything is going to be fine. Its rounded wordmark uses the two dots above the “ë” as a pair of eyes, giving the identity a playful expression. This face also appears as a relief on the ceramic fragrance vessels, creating a memorable product detail.', 'Flowing ripple textures unify the first collection. Echo of Youth, Love Love Love, Inner Peace and Beyond Dark use green, pink, yellow and grey respectively, paired with black ribbons and matching lids. Each scent has its own mood within a consistent family.'],
  },
};
