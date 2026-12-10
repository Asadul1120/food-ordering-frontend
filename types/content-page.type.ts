
export interface ContentPageSection {
  heading: string;
  body: string;
  bullets: string[];
}

export interface ContentPage {
  id?: string;
  slug: string;
  eyebrow: string;
  title: string;
  description: string;
  sections: ContentPageSection[];
  isPublished?: boolean;
  updatedAt: string;
}

export interface UpdateContentPagePayload {
  eyebrow: string;
  title: string;
  description: string;
  sections: ContentPageSection[];
  isPublished: boolean;
}
