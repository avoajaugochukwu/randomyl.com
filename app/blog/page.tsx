import { pageMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import { getAllPosts } from '@/lib/posts';
import { PostRow } from '@/components/PostRow';
import Hero from '@/components/common/Hero';

export const metadata: Metadata = pageMetadata({
  title: 'Randomyl Guides: Games, Word Lists and More',
  description: 'Randomyl guides: question lists for game night, word lists, QR code how-tos, phone number formats and Bible questions answered plainly.',
  path: '/blog',
});

export default function BlogIndex() {
  const posts = getAllPosts();

  return (
    <>
      <Hero
        title="Randomyl Guides"
        description="Randomyl guides for game night, word games, QR codes, phone number formats and Bible questions. Lists you can read straight off the screen."
        tag="Writing"
        crumb={[{ label: 'Home', href: '/' }, { label: 'Blog' }]}
      />

      <section className="posts-a" style={{ paddingTop: 'clamp(24px,3vw,40px)' }}>
        <div className="wrap">
          {posts.length > 0 ? (
            <div className="posts-list">
              {posts.map((post) => (
                <PostRow key={post.id} post={post} />
              ))}
            </div>
          ) : (
            <p className="lede">No posts found.</p>
          )}
        </div>
      </section>
    </>
  );
}
