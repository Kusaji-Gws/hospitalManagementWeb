import { Target, Eye, Award, Users, Building2, ShieldCheck } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function AboutUs() {
  const achievements = [
    { icon: Award, title: 'JCI Accredited', description: 'International healthcare standards' },
    { icon: Users, title: '50,000+ Patients', description: 'Served annually with excellence' },
    { icon: Building2, title: '200+ Beds', description: 'Modern hospital infrastructure' },
    { icon: ShieldCheck, title: 'ISO Certified', description: 'Quality management system' },
  ];

  const certifications = [
    'Joint Commission International (JCI) Accreditation',
    'ISO 9001:2015 Certified',
    'National Accreditation Board for Hospitals (NABH)',
    'College of American Pathologists (CAP) Accreditation',
    'NABL Accreditation for Laboratory Services',
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl mb-6">About MediCare Hospital</h1>
          <p className="text-xl text-blue-100 max-w-3xl">
            A legacy of excellence in healthcare, serving our community since 1995
          </p>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl mb-6 text-gray-900">Who We Are</h2>
              <p className="text-lg text-gray-700 mb-4">
                MediCare Hospital is a premier multi-specialty healthcare institution committed to
                providing world-class medical services with compassion and care. For over 30 years,
                we have been at the forefront of medical innovation and patient care.
              </p>
              <p className="text-lg text-gray-700 mb-4">
                Our team of highly qualified doctors, nurses, and healthcare professionals work
                tirelessly to ensure that every patient receives personalized attention and the
                best possible treatment outcomes.
              </p>
              <p className="text-lg text-gray-700">
                With state-of-the-art facilities, cutting-edge technology, and a patient-first
                approach, we strive to set new standards in healthcare delivery.
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1704453961898-38a07a700128?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwdGVhbSUyMGRvY3RvcnMlMjBudXJzZXN8ZW58MXx8fHwxNzcxOTk0MjYyfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Medical team"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-12 rounded-2xl shadow-lg">
              <Target className="w-16 h-16 text-blue-600 mb-6" />
              <h2 className="text-3xl mb-4 text-gray-900">Our Mission</h2>
              <p className="text-lg text-gray-700">
                To provide accessible, affordable, and high-quality healthcare services to all
                sections of society. We are committed to improving the health and wellbeing of our
                community through compassionate care, medical excellence, and continuous innovation.
              </p>
            </div>
            <div className="bg-white p-12 rounded-2xl shadow-lg">
              <Eye className="w-16 h-16 text-blue-600 mb-6" />
              <h2 className="text-3xl mb-4 text-gray-900">Our Vision</h2>
              <p className="text-lg text-gray-700">
                To be the most trusted and preferred healthcare provider, recognized for clinical
                excellence, patient safety, and compassionate care. We aspire to set benchmarks in
                healthcare delivery and become a center of excellence for medical education and
                research.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Infrastructure Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4 text-gray-900">Our Infrastructure</h2>
            <p className="text-xl text-gray-600">
              Modern facilities designed for optimal patient care
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1580615633399-a69c661568c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3NwaXRhbCUyMHdhaXRpbmclMjByb29tJTIwY2xlYW58ZW58MXx8fHwxNzcyMDAwNjM1fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Hospital waiting room"
                className="w-full h-80 object-cover"
              />
              <div className="p-6 bg-white">
                <h3 className="text-xl mb-2 text-gray-900">Modern Waiting Areas</h3>
                <p className="text-gray-600">
                  Comfortable and spacious waiting areas designed for patient convenience
                </p>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1769147555720-71fc71bfc216?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBob3NwaXRhbCUyMGJ1aWxkaW5nJTIwZXh0ZXJpb3J8ZW58MXx8fHwxNzcxOTk0MjMzfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Hospital building"
                className="w-full h-80 object-cover"
              />
              <div className="p-6 bg-white">
                <h3 className="text-xl mb-2 text-gray-900">State-of-the-Art Facility</h3>
                <p className="text-gray-600">
                  Advanced medical equipment and technology for accurate diagnostics
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4">Our Achievements</h2>
            <p className="text-xl text-blue-100">
              Recognition for excellence in healthcare delivery
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {achievements.map((achievement) => (
              <div key={achievement.title} className="text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 rounded-full mb-4">
                  <achievement.icon className="w-10 h-10" />
                </div>
                <h3 className="text-2xl mb-2">{achievement.title}</h3>
                <p className="text-blue-100">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4 text-gray-900">Certifications & Accreditations</h2>
            <p className="text-xl text-gray-600">
              Recognized for maintaining international quality standards
            </p>
          </div>
          <div className="max-w-3xl mx-auto">
            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-200">
              <ul className="space-y-4">
                {certifications.map((cert, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <ShieldCheck className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                    <span className="text-lg text-gray-700">{cert}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
