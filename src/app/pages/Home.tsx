import { Link } from 'react-router';
import { ArrowRight, Heart, Stethoscope, Users, Award, Star } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Home() {
  const departments = [
    { name: 'Cardiology', icon: Heart, description: 'Expert heart care services' },
    { name: 'Pediatrics', icon: Users, description: 'Children health specialists' },
    { name: 'Neurology', icon: Stethoscope, description: 'Brain & nervous system care' },
    { name: 'Orthopedics', icon: Award, description: 'Bone & joint treatments' },
  ];

  const doctors = [
    {
      name: 'Dr. Sarah Mitchell',
      specialty: 'Cardiologist',
      experience: '15+ years',
      image: 'https://images.unsplash.com/photo-1676552055618-22ec8cde399a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBkb2N0b3IlMjBzbWlsaW5nJTIwd2hpdGUlMjBjb2F0fGVufDF8fHx8MTc3MjAwMDYzM3ww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      name: 'Dr. Michael Chen',
      specialty: 'Pediatrician',
      experience: '12+ years',
      image: 'https://images.unsplash.com/photo-1755189118414-14c8dacdb082?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjBwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzIwMDA2MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      name: 'Dr. James Wilson',
      specialty: 'Surgeon',
      experience: '20+ years',
      image: 'https://images.unsplash.com/photo-1762237798212-bcc000c00891?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxlJTIwc3VyZ2VvbiUyMG1lZGljYWwlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzcxOTk3Nzc4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  const testimonials = [
    {
      name: 'Emily Johnson',
      text: 'The care I received was exceptional. The staff was professional, caring, and made me feel comfortable throughout my treatment.',
      rating: 5,
    },
    {
      name: 'Robert Davis',
      text: 'MediCare Hospital has state-of-the-art facilities and highly skilled doctors. I highly recommend their services.',
      rating: 5,
    },
    {
      name: 'Maria Garcia',
      text: 'From emergency care to follow-up appointments, every step was handled with utmost professionalism. Thank you!',
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1769147555720-71fc71bfc216?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3NwaXRhbCUyMGJ1aWxkaW5nJTIwZXh0ZXJpb3J8ZW58MXx8fHwxNzcxOTk0MjMzfDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Hospital exterior"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="text-white max-w-2xl">
            <h1 className="text-5xl mb-6">MediCare Hospital</h1>
            <p className="text-2xl mb-4">Your Health, Our Priority</p>
            <p className="text-xl mb-8 text-blue-100">
              Providing comprehensive healthcare services with compassion and excellence
            </p>
            <Link
              to="/appointments"
              className="inline-flex items-center space-x-2 bg-white text-blue-600 px-8 py-4 rounded-lg hover:bg-blue-50 transition-colors shadow-lg"
            >
              <span>Book Appointment</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Departments Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4 text-gray-900">Our Departments</h2>
            <p className="text-xl text-gray-600">Specialized care across multiple disciplines</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {departments.map((dept) => (
              <div
                key={dept.name}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
              >
                <dept.icon className="w-12 h-12 text-blue-600 mb-4" />
                <h3 className="text-xl mb-2 text-gray-900">{dept.name}</h3>
                <p className="text-gray-600">{dept.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Doctors Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4 text-gray-900">Meet Our Doctors</h2>
            <p className="text-xl text-gray-600">Expert healthcare professionals dedicated to your wellbeing</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {doctors.map((doctor) => (
              <div
                key={doctor.name}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
              >
                <ImageWithFallback
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-full h-80 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl mb-2 text-gray-900">{doctor.name}</h3>
                  <p className="text-blue-600 mb-2">{doctor.specialty}</p>
                  <p className="text-gray-600 mb-4">{doctor.experience} experience</p>
                  <Link
                    to="/appointments"
                    className="inline-block w-full text-center bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Book Appointment
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              to="/doctors"
              className="inline-flex items-center space-x-2 text-blue-600 hover:text-blue-700"
            >
              <span>View All Doctors</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4 text-gray-900">Patient Testimonials</h2>
            <p className="text-xl text-gray-600">What our patients say about us</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-blue-50 p-8 rounded-2xl border border-blue-100"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                <p className="text-gray-900">- {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl mb-6">Need Medical Attention?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Book an appointment with our expert doctors today
          </p>
          <Link
            to="/appointments"
            className="inline-flex items-center space-x-2 bg-white text-blue-600 px-8 py-4 rounded-lg hover:bg-blue-50 transition-colors shadow-lg"
          >
            <span>Schedule Your Visit</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
