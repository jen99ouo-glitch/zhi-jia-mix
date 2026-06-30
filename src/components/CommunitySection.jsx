import { SectionHeading } from './SectionHeading';

export function CommunitySection() {
  return (
    <section className="section-shell split-section community reveal" id="community">
      <figure className="preview-frame">
        <img src="/landing/community-feed-preview.png" alt="Community feed preview" loading="lazy" />
      </figure>
      <div className="split-copy">
        <SectionHeading
          eyebrow="Community sharing"
          title="Share your nails. Remix your inspiration."
          copy="Publish nail photos, like, save and comment, then use another post as inspiration for a fresh AI-generated version."
        />
        <div className="community-actions">
          <span>Post</span>
          <span>Like</span>
          <span>Save</span>
          <span>Use as Inspiration</span>
        </div>
      </div>
    </section>
  );
}
