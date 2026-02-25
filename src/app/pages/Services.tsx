import { Link } from 'react-router';
import {
  Ambulance,
  HeartPulse,
  Stethoscope,
  Activity,
  Syringe,
  TestTube,
  Pill,
  Baby,
  Brain,
  Bone,
  Eye,
  Ear,
  Timer,
  Shield,
  Users,
  BedDouble,
} from 'lucide-react';

export function Services() {
  const emergencyServices = {
    title: 'Emergency Care',
    description: '24/7 emergency medical services with rapid response team',
    icon: Ambulance,
    features: [
      'Trauma care',
      'Cardiac emergencies',
      'Stroke management',
      'Critical care ambulance',
    ],
  };

  const services = [
    {
      name: 'Intensive Care Unit (ICU)',
      icon: HeartPulse,
      description: 'Advanced critical care with state-of-the-art monitoring systems',
      features: ['24/7 monitoring', 'Ventilator support', 'Expert intensivists'],
    },
    {
      name: 'Surgery',
      icon: Stethoscope,
      description: 'Comprehensive surgical services across multiple specialties',
      features: ['Minimally invasive surgery', 'Robotic surgery', 'Day care procedures'],
    },
    {
      name: 'Cardiology',
      icon: Activity,
      description: 'Complete cardiac care from diagnosis to treatment',
      features: ['ECG & Echo', 'Angiography', 'Cardiac rehabilitation'],
    },
    {
      name: 'Laboratory',
      icon: TestTube,
      description: 'NABL accredited diagnostic laboratory services',
      features: ['Blood tests', 'Pathology', 'Microbiology', 'Biochemistry'],
    },
    {
      name: 'Pharmacy',
      icon: Pill,
      description: '24/7 in-house pharmacy with comprehensive medication',
      features: ['Prescription medicines', 'Generic drugs', 'Home delivery'],
    },
    {
      name: 'Radiology',
      icon: BedDouble,
      description: 'Advanced imaging services for accurate diagnosis',
      features: ['X-Ray', 'CT Scan', 'MRI', 'Ultrasound'],
    },
    {
      name: 'Pediatrics',
      icon: Baby,
      description: 'Specialized healthcare for infants, children, and adolescents',
      features: ['Vaccination', 'Growth monitoring', 'Pediatric ICU'],
    },
    {
      name: 'Neurology',
      icon: Brain,
      description: 'Comprehensive neurological care and treatment',
      features: ['Stroke care', 'Epilepsy treatment', 'Neuro rehabilitation'],
    },
    {
      name: 'Orthopedics',
      icon: Bone,
      description: 'Advanced bone and joint care services',
      features: ['Joint replacement', 'Sports medicine', 'Fracture care'],
    },
    {
      name: 'Ophthalmology',
      icon: Eye,
      description: 'Complete eye care and vision correction services',
      features: ['Cataract surgery', 'LASIK', 'Glaucoma treatment'],
    },
    {
      name: 'ENT',
      icon: Ear,
      description: 'Ear, nose, and throat specialist services',
      features: ['Hearing tests', 'Endoscopy', 'Voice therapy'],
    },
    {
      name: 'Dialysis',
      icon: Syringe,
      description: 'Advanced dialysis services for kidney patients',
      features: ['Hemodialysis', 'CRRT', 'Trained staff'],
    },
  ];

  const specialFeatures = [
    { icon: Timer, title: '24/7 Services', description: 'Round-the-clock medical care' },
    { icon: Shield, title: 'Insurance Support', description: 'Cashless treatment facility' },
    { icon: Users, title: 'Expert Team', description: 'Highly qualified professionals' },
    { icon: Ambulance, title: 'Ambulance Service', description: 'Emergency transportation' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl mb-6">Our Services</h1>
          <p className="text-xl text-blue-100 max-w-3xl">
            Comprehensive healthcare services under one roof with world-class facilities
          </p>
        </div>
      </section>

      {/* Emergency Care Highlight */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-red-50 rounded-2xl p-12 border-2 border-red-200">
            <div className="flex flex-col lg:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <div className="w-32 h-32 bg-red-600 rounded-full flex items-center justify-center">
                  <emergencyServices.icon className="w-16 h-16 text-white" />
                </div>
              </div>
              <div className="flex-1">
                <h2 className="text-4xl mb-4 text-gray-900">{emergencyServices.title}</h2>
                <p className="text-xl text-gray-700 mb-6">{emergencyServices.description}</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {emergencyServices.features.map((feature, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex-shrink-0">
                <div className="text-center bg-white p-6 rounded-xl shadow-lg">
                  <p className="text-gray-600 mb-2">Emergency Hotline</p>
                  <p className="text-3xl text-red-600">911</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4 text-gray-900">Medical Services</h2>
            <p className="text-xl text-gray-600">
              State-of-the-art healthcare facilities across multiple specialties
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.name}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow"
              >
                <service.icon className="w-12 h-12 text-blue-600 mb-4" />
                <h3 className="text-xl mb-3 text-gray-900">{service.name}</h3>
                <p className="text-gray-600 mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, index) => (
                    <li key={index} className="flex items-center space-x-2 text-sm text-gray-700">
                      <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Special Features */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl mb-4">Why Choose Us</h2>
            <p className="text-xl text-blue-100">
              Premium healthcare facilities with patient-centric approach
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {specialFeatures.map((feature) => (
              <div key={feature.title} className="text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 rounded-full mb-4">
                  <feature.icon className="w-10 h-10" />
                </div>
                <h3 className="text-xl mb-2">{feature.title}</h3>
                <p className="text-blue-100">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl mb-6 text-gray-900">Need Medical Assistance?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Book an appointment or contact us for more information about our services
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/appointments"
              className="inline-block bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 transition-colors shadow-lg"
            >
              Book Appointment
            </Link>
            <Link
              to="/contact"
              className="inline-block bg-gray-100 text-gray-900 px-8 py-4 rounded-lg hover:bg-gray-200 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
