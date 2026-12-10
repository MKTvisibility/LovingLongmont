// Prefer the owner's reviewed correction until the legacy publication is replaced in Command Center.
const legacyId = '28434f07-2feb-5181-b106-44b784cc4366';
const route = 'wells-athletics.html';
const pages = ['businesses.html', 'sports-fitness-equipment.html'];
const content = {
  "name": "Wells Athletics",
  "description": "Wells Athletics is a cheer gym in Longmont offering recreational cheer classes and competitive cheer teams.",
  "categories": [
    "Sports & Fitness",
    "Cheerleading"
  ],
  "address": "455 Weaver Park Road, Suite 100, Longmont, CO 80501",
  "phone": "+1 (720) 727-4910",
  "phone_contact_mode": "call_or_text",
  "website": "https://www.wellsathleticsco.com/",
  "visit_url": "https://www.wellsathleticsco.com/cheer-classes-longmont/",
  "visit_label": "Explore Cheer Programs ↗",
  "image_url": "https://www.wellsathleticsco.com/wp-content/uploads/2025/06/well-Asthletics-1024x298.webp",
  "gallery": [
    {
      "url": "https://www.wellsathleticsco.com/wp-content/uploads/2025/06/well-Asthletics-1024x298.webp",
      "alt": "Wells Athletics logo",
      "enabled": true
    }
  ]
};

export function applyPublicationCorrections(rows, site = 'Loving Longmont') {
  if (site !== 'Loving Longmont') return rows;
  return rows.map(row => {
    if (row.business_id !== legacyId || !row.active ||
        !(row.sites || ['Loving Longmont']).includes(site) ||
        !/batting cages/i.test(row.public_content?.name || '')) return row;
    return {...row, route, directory: true, spotlight_pages: pages,
      site_placements: {...row.site_placements, [site]: pages}, public_content: content};
  });
}
