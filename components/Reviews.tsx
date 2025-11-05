import React from 'react';
import { StarIcon } from './icons';

const reviews = [
  {
    name: 'Priya S.',
    stars: 5,
    text: 'Excellent and quick visa help! Mr. Sonu guided me perfectly through my Schengen application.',
  },
  {
    name: 'Rohan K.',
    stars: 5,
    text: 'Professional and trustworthy consultancy. They have deep knowledge of the requirements. Highly recommended for Europe visa assistance.',
  },
  {
    name: 'Anjali M.',
    stars: 4,
    text: 'Quick photo and document service near VFS Delhi. They know the exact specifications needed, which saved me a lot of time. Great experience!',
  },
  {
    name: 'Vikram G.',
    stars: 5,
    text: 'I was in a rush to get my visa appointment, and they handled the urgent slot booking perfectly. Very reliable and efficient team.',
  }
];

const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-20 lg:py-28 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-text-charcoal mb-4">What Our Customers Say</h2>
          <p className="text-lg text-text-charcoal/80 max-w-2xl mx-auto">Real stories from travelers we’ve helped on their journey.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10 max-w-4xl mx-auto">
          {reviews.map((review, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-xl flex flex-col">
              <div className="flex items-center mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <StarIcon
                    key={i}
                    className={`w-6 h-6 ${i < review.stars ? 'text-accent-gold' : 'text-gray-300'}`}
                  />
                ))}
              </div>
              <p className="text-text-charcoal/90 mb-6 flex-grow">"{review.text}"</p>
              <p className="font-bold text-text-charcoal text-right">- {review.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;