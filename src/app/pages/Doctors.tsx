import { useState } from 'react';
import { Link } from 'react-router';
import { Calendar, Award } from 'lucide-react';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function Doctors() {
  const [selectedDepartment, setSelectedDepartment] = useState('All');

  const departments = ['All', 'Cardiology', 'Pediatrics', 'Neurology', 'Orthopedics', 'Surgery', 'Dermatology'];

  const doctors = [
    {
      name: 'Dr. Sarah Mitchell',
      specialty: 'Cardiologist',
      department: 'Cardiology',
      experience: '15 years',
      qualification: 'MD, DM (Cardiology)',
      image: 'https://images.unsplash.com/photo-1676552055618-22ec8cde399a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBkb2N0b3IlMjBzbWlsaW5nJTIwd2hpdGUlMjBjb2F0fGVufDF8fHx8MTc3MjAwMDYzM3ww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      name: 'Dr. Michael Chen',
      specialty: 'Pediatrician',
      department: 'Pediatrics',
      experience: '12 years',
      qualification: 'MD, DCH (Pediatrics)',
      image: 'https://images.unsplash.com/photo-1755189118414-14c8dacdb082?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkb2N0b3IlMjBwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdHxlbnwxfHx8fDE3NzIwMDA2MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      name: 'Dr. James Wilson',
      specialty: 'General Surgeon',
      department: 'Surgery',
      experience: '20 years',
      qualification: 'MBBS, MS (Surgery)',
      image: 'https://images.unsplash.com/photo-1762237798212-bcc000c00891?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxlJTIwc3VyZ2VvbiUyMG1lZGljYWwlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzcxOTk3Nzc4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      name: 'Dr. Priya Sharma',
      specialty: 'Neurologist',
      department: 'Neurology',
      experience: '14 years',
      qualification: 'MD, DM (Neurology)',
      image: 'https://images.unsplash.com/photo-1765248150160-5f13d6f98563?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaXZlcnNlJTIwZG9jdG9yJTIwcG9ydHJhaXQlMjBhc2lhbnxlbnwxfHx8fDE3NzIwMDA2MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      name: 'Dr. Robert Anderson',
      specialty: 'Orthopedic Surgeon',
      department: 'Orthopedics',
      experience: '18 years',
      qualification: 'MS, DNB (Orthopedics)',
      image: 'https://images.unsplash.com/photo-1659353885824-1199aeeebfc6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXJkaW9sb2dpc3QlMjBtZWRpY2FsJTIwc3BlY2lhbGlzdHxlbnwxfHx8fDE3NzIwMDA2MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      name: 'Dr. Emma Thompson',
      specialty: 'Dermatologist',
      department: 'Dermatology',
      experience: '10 years',
      qualification: 'MD, DDV (Dermatology)',
      image: 'https://images.unsplash.com/photo-1758691463331-2ac00e6f676f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZWRpYXRyaWNpYW4lMjBkb2N0b3IlMjBjaGlsZHJlbnxlbnwxfHx8fDE3NzIwMDA2MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  const filteredDoctors = selectedDepartment === 'All'
    ? doctors
    : doctors.filter(doctor => doctor.department === selectedDepartment);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl mb-6">Our Expert Doctors</h1>
          <p className="text-xl text-blue-100 max-w-3xl">
            Meet our team of highly qualified and experienced medical professionals
          </p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3">
            <span className="text-gray-700 self-center mr-4">Filter by Department:</span>
            {departments.map((dept) => (
              <button
                key={dept}
                onClick={() => setSelectedDepartment(dept)}
                className={`px-6 py-2 rounded-lg transition-colors ${
                  selectedDepartment === dept
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDoctors.map((doctor) => (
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
                  <h3 className="text-2xl mb-2 text-gray-900">{doctor.name}</h3>
                  <p className="text-blue-600 mb-1">{doctor.specialty}</p>
                  <p className="text-gray-600 mb-4">{doctor.qualification}</p>
                  
                  <div className="flex items-center space-x-2 text-gray-600 mb-4">
                    <Award className="w-5 h-5" />
                    <span>{doctor.experience} of experience</span>
                  </div>

                  <Link
                    to="/appointments"
                    className="flex items-center justify-center space-x-2 w-full bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Calendar className="w-5 h-5" />
                    <span>Book Now</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {filteredDoctors.length === 0 && (
            <div className="text-center py-20">
              <p className="text-xl text-gray-600">No doctors found in this department.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl mb-6">Can't Find the Right Specialist?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Contact us and we'll help you connect with the right doctor
          </p>
          <Link
            to="/contact"
            className="inline-block bg-white text-blue-600 px-8 py-4 rounded-lg hover:bg-blue-50 transition-colors shadow-lg"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
