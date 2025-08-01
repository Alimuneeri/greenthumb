---
layout: page
title: Customer Reviews
permalink: /reviews/
---

## What Our Happy Customers Say

We are incredibly grateful for the positive feedback we receive from our community of plant lovers. Read what they have to say about their GreenThumb Nursery experience!

<div class="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
    {% for testimonial in site.data.testimonials %}
    <div class="bg-white p-8 rounded-lg shadow-lg flex flex-col justify-between">
        <p class="text-xl italic text-gray-700 mb-6">"{{ testimonial.quote }}"</p>
        <div class="flex items-center">
            <img src="{{ testimonial.image | default: 'https://placehold.co/80x80/C0E0F0/333333?text=User' }}" alt="{{ testimonial.author }}" class="w-16 h-16 object-cover rounded-full shadow-md border-2 border-green-300 mr-4 flex-shrink-0">
            <div>
                <p class="font-semibold text-gray-900 text-lg">{{ testimonial.author }}</p>
                <p class="text-sm text-gray-600">{{ testimonial.location_or_title }}</p>
            </div>
        </div>
    </div>
    {% endfor %}
</div>
