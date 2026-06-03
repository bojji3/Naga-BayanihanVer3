import React from 'react';
import { ArrowLeft, Phone, Mail, MapPin, Globe, ExternalLink } from 'lucide-react';
import { Screen } from '../App';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

interface EmergencyContactsPageProps {
  onNavigate: (screen: Screen) => void;
}

export function EmergencyContactsPage({ onNavigate }: EmergencyContactsPageProps) {
  const emergencyContacts = {
    government: [
      {
        name: "CITY DISASTER RISK REDUCTION MANAGEMENT OFFICE",
        address: "2nd Floor Social Development Center Bldg., City Hall Complex, J. Miranda Ave., Concepcion Pequeña, Naga City, Camarines Sur",
        phones: ["(54) 205-2980 local 3060", "+63 947-633-0066"],
        email: "cdrrmo@naga.gov.ph"
      },
      {
        name: "CITY SOCIAL WELFARE AND DEVELOPMENT OFFICE",
        address: "G/F Social Development Center Bldg., City Hall Complex, J. Miranda Avenue, Concepcion Pequeña, Naga City, Camarines Sur",
        phones: ["(54) 205-2980 local 3040"],
        email: "cswdo@naga.gov.ph"
      },
      {
        name: "SOLID WASTE MANAGEMENT OFFICE",
        address: "Naga City Motorpool Compound, Roxas Ave., Concepcion Pequeña, naga City",
        phones: ["+63 963-089-4310", "(54) 881-8990"],
        email: "swmonaga17@yahoo.com"
      }
    ],
    police: [
      {
        name: "Emergency Police",
        phones: ["911"],
        note: "Call 911 for Emergencies"
      },
      {
        name: "NAGA CITY POLICE OFFICE",
        address: "Barlin St. Sta. Cruz, Naga City, Phil. 4400",
        phones: ["0908-325-4787", "0908-737-4228"]
      },
      {
        name: "CITY MOBILE FORCE COMPANY",
        address: "Zone 5 Km 7, Pacol, Naga City",
        phones: ["0908-325-4787", "0908-737-4228"]
      },
      {
        name: "POLICE STATION 1",
        address: "General Luna St., Zone 1, Brgy. Sta. Cruz, Naga City, Camarines Sur",
        phones: ["0998-598-6083"],
        coverage: "Abella, Dinaga, Igualdad, Sta. Cruz, Sabang, San Francisco"
      },
      {
        name: "POLICE STATION 2",
        address: "Panganiban Drive cor. Roxas Ave., Zone 6, Concepcion Pequena, Naga City, Camarines Sur",
        phones: ["0998-598-6085"],
        coverage: "Concepcion Grande, Concepcion Pequena, Tinago"
      },
      {
        name: "POLICE STATION 3",
        address: "Peñafrancia Ave., Zone 1, Brgy. Peñafrancia, Naga City, Camarines Sur",
        phones: ["0998-598-6087"],
        coverage: "Bagumbayan Norte, Bag. Sur, Calauag, Liboton, San Felipe, Peñafrancia, Queborac"
      },
      {
        name: "POLICE STATION 4",
        address: "Nursery Road (Pacol to Cararayan) Brgy., Carolina, Naga City, Camarines Sur",
        phones: ["0998-598-6089"],
        coverage: "Carolina, Pacol, Panicuason, San Isidro"
      },
      {
        name: "POLICE STATION 5",
        address: "Ninoy and Cory Aquino Ave., Zone 3, Brgy. Triangulo, Naga City, Camarines Sur",
        phones: ["0961-0452-0223"],
        coverage: "Dayandang, Lerma, Mabulo, Tabuco, Triangulo"
      },
      {
        name: "POLICE STATION 6",
        address: "Zone 2 Cararayan, Naga City, Camarines Sur",
        phones: ["0921-475-1636"],
        coverage: "Balatas, Cararayan, Del Rosario"
      }
    ],
    fire: [
      {
        name: "BUREAU OF FIRE PROTECTION (NAGA CITY)",
        address: "J. Miranda Ave., Zone 5, Brgy. Concepción Pequeña, Naga City, Camarines Sur",
        phones: ["09230839429", "09209861476"],
        website: "https://web.facebook.com/profile.php?id=61574094959343"
      },
      {
        name: "CHIN PO TONG VOLUNTEER FIRE BRIGADE",
        address: "Carnation St., Zone 4, Brgy. Triangulo, Naga City, Camarines Sur",
        phones: ["0910-2968-888", "095-6811-2000"],
        website: "https://www.facebook.com/CPTVFB/"
      },
      {
        name: "NAGA WHITE (NAGA CITY FILIPINO-CHINESE VOLUNTEER FIREFIGHTERS INC.)",
        address: "Mayflower St cor. San Leandro St., Zone 5, Brgy. Concepción Pequeña, Naga City, Camarines Sur",
        phones: ["09173081800"],
        website: "https://www.facebook.com/Naga-White-Naga-City-Filipino-Chinese-Volunteer-Firefighters-inc-139901936392/"
      }
    ],
    hospitals: [
      {
        name: "NAGA CITY GENERAL HOSPITAL",
        address: "Leon SA Aureus St., Batalas, Naga City, Philippine",
        email: "ncgh@naga.gov.ph"
      },
      {
        name: "OUR LADY OF LOURDES INFIRMARY",
        address: "Km. 12, Brgy. Carolina, Naga City, Camarines Sur"
      },
      {
        name: "BICOL MEDICAL CENTER",
        address: "Panganiban Drive cor. J. Miranda Ave., Zone 5, Concepcion Pequena, Naga City, Camarines Sur",
        phones: ["(054) 472 6125 to 31"],
        email: "bmc.nagacity@gmail.com",
        website: "https://bmc.doh.gov.ph/",
        facebook: "https://www.facebook.com/BicolMedicalCenter/"
      },
      {
        name: "BICOL ACCESS HEALTH CENTRUM",
        address: "Central Business District II, Zone 4, Brgy. Triangulo, Naga City, Camarines Sur",
        phones: ["0939-983-3522"],
        email: "comms@accesshealth.com.ph",
        website: "http://accesshealth.com.ph/"
      },
      {
        name: "NICC HOSPITAL",
        address: "Roxas Avenue, (Diversion Road), Zone 3, Brgy. Triangulo, Naga City, Camarines Sur",
        phones: ["(+63 54) 475 00 00", "(+63) 917 894 16 47"],
        website: "http://www.niccdoctorshospital.com/"
      },
      {
        name: "DR. NILO O. ROA MEMORIAL FOUNDATION HOSPITAL",
        address: "Dimasalang St., Zone 3, Brgy. San Francisco, Naga City, Camarines Sur",
        phones: ["(54) 472-29-98"],
        facebook: "https://www.facebook.com/NiloRoaHospital/"
      },
      {
        name: "ST. JOHN HOSPITAL, INC.",
        address: "Panganiban Drive, Zone 7, Brgy. Tinago, Naga City, Camarines Sur",
        phones: ["(054) 472 4521"],
        facebook: "https://www.facebook.com/St-John-Hospital-Naga-City-121528031850133/"
      },
      {
        name: "USI MOTHER SETON HOSPITAL",
        address: "Roxas Avenue (Diversion Road), Zone 3, Brgy. Triangulo, Naga City, Camarines Sur"
      },
      {
        name: "PHILIPPINE RED CROSS CAMARINES SUR",
        address: "Panganiban Dr, Naga City, Camarines Sur",
        phones: ["0951 652 4563"],
        email: "camarines.sur@redcross.org.ph",
        website: "redcross.org.ph"
      }
    ],
    utilities: [
      {
        name: "CAMARINES SUR ELECTRIC COOPERATIVE II (CASURECO II)",
        address: "del Rosario, Naga City, Philippines",
        phones: ["(054)-205-2900"],
        email: "casurecoii@yahoo.com",
        facebook: "https://facebook.com/CASURECOII"
      },
      {
        name: "GENERAL SERVICES OFFICE (STREETLIGHT)- CITY GOVERNMENT OF NAGA",
        address: "Old LTO Building., City Hall Complex, Ma. Cristina St., Concepción Pequeña, Naga City, Camarines Sur",
        phones: ["(054) 205-2980 loc 3200", "+63 9481083489"]
      },
      {
        name: "METRO NAGA WATER DISTRICT",
        address: "#40 J. Miranda Avenue, Naga City, Camarines Sur",
        phones: ["0967-485-3675 (Globe)", "0919 648 6365 (Smart)", "054 206 3040 Landline"],
        email: "mnwaterdistrict@mnwd.gov.ph",
        website: "https://www.mnwd.gov.ph/"
      }
    ],
    weather: [
      {
        name: "PAGASA",
        fullName: "Philippine Atmospheric, Geophysical and Astronomical Services Administration (PAGASA)"
      }
    ]
  };

  const formatPhoneNumber = (phone: string) => {
    return phone.replace(/[^\d+]/g, '');
  };

  const ContactCard = ({ contact, category }: { contact: any; category: string }) => (
    <Card className="mb-4">
      <CardHeader className="pb-3">
        <CardTitle className="text-base text-slate-800">{contact.name}</CardTitle>
        {contact.fullName && (
          <p className="text-sm text-slate-600 mt-1">{contact.fullName}</p>
        )}
      </CardHeader>
      <CardContent className="space-y-3">
        {contact.address && (
          <div className="flex items-start space-x-2">
            <MapPin size={16} className="text-slate-500 mt-0.5 flex-shrink-0" />
            <p className="text-sm text-slate-600">{contact.address}</p>
          </div>
        )}
        
        {contact.phones && contact.phones.length > 0 && (
          <div className="space-y-2">
            {contact.phones.map((phone: string, index: number) => (
              <div key={index} className="flex items-center space-x-2">
                <Phone size={16} className="text-blue-600 flex-shrink-0" />
                <a 
                  href={`tel:${formatPhoneNumber(phone)}`}
                  className="text-sm text-blue-600 hover:text-blue-800 underline"
                >
                  {phone}
                </a>
              </div>
            ))}
          </div>
        )}

        {contact.email && (
          <div className="flex items-center space-x-2">
            <Mail size={16} className="text-green-600 flex-shrink-0" />
            <a 
              href={`mailto:${contact.email}`}
              className="text-sm text-green-600 hover:text-green-800 underline"
            >
              {contact.email}
            </a>
          </div>
        )}

        {contact.website && (
          <div className="flex items-center space-x-2">
            <Globe size={16} className="text-purple-600 flex-shrink-0" />
            <a 
              href={contact.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-purple-600 hover:text-purple-800 underline flex items-center"
            >
              Website <ExternalLink size={12} className="ml-1" />
            </a>
          </div>
        )}

        {contact.facebook && (
          <div className="flex items-center space-x-2">
            <Globe size={16} className="text-blue-500 flex-shrink-0" />
            <a 
              href={contact.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-blue-500 hover:text-blue-700 underline flex items-center"
            >
              Facebook <ExternalLink size={12} className="ml-1" />
            </a>
          </div>
        )}

        {contact.coverage && (
          <div className="mt-2 p-2 bg-slate-50 rounded-lg">
            <p className="text-xs text-slate-700"><strong>Area Coverage:</strong> {contact.coverage}</p>
          </div>
        )}

        {contact.note && (
          <div className="mt-2 p-2 bg-red-50 rounded-lg border border-red-200">
            <p className="text-xs text-red-800 font-medium">{contact.note}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="flex flex-col h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-4 py-3">
        <div className="flex items-center space-x-3">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onNavigate('home')}
            className="p-1"
          >
            <ArrowLeft size={20} />
          </Button>
          <h1 className="text-lg font-medium text-slate-800">Emergency Contacts</h1>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {/* Emergency Alert */}
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
          <div className="flex items-center space-x-2 mb-2">
            <Phone size={20} className="text-red-600" />
            <h2 className="font-medium text-red-800">Emergency Hotline</h2>
          </div>
          <p className="text-red-700 mb-3">For immediate emergencies, call:</p>
          <a 
            href="tel:911"
            className="inline-block bg-red-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-red-700 transition-colors"
          >
            📞 911
          </a>
        </div>

        {/* Government Offices */}
        <div className="mb-6">
          <h2 className="text-lg font-medium text-slate-800 mb-3">Government Offices</h2>
          {emergencyContacts.government.map((contact, index) => (
            <ContactCard key={index} contact={contact} category="government" />
          ))}
        </div>

        {/* Police */}
        <div className="mb-6">
          <h2 className="text-lg font-medium text-slate-800 mb-3">Police Stations</h2>
          {emergencyContacts.police.map((contact, index) => (
            <ContactCard key={index} contact={contact} category="police" />
          ))}
        </div>

        {/* Fire Protection */}
        <div className="mb-6">
          <h2 className="text-lg font-medium text-slate-800 mb-3">Fire Protection</h2>
          {emergencyContacts.fire.map((contact, index) => (
            <ContactCard key={index} contact={contact} category="fire" />
          ))}
        </div>

        {/* Hospitals */}
        <div className="mb-6">
          <h2 className="text-lg font-medium text-slate-800 mb-3">Hospitals & Medical Centers</h2>
          {emergencyContacts.hospitals.map((contact, index) => (
            <ContactCard key={index} contact={contact} category="hospitals" />
          ))}
        </div>

        {/* Utilities */}
        <div className="mb-6">
          <h2 className="text-lg font-medium text-slate-800 mb-3">Utilities & Infrastructure</h2>
          {emergencyContacts.utilities.map((contact, index) => (
            <ContactCard key={index} contact={contact} category="utilities" />
          ))}
        </div>

        {/* Weather */}
        <div className="mb-6">
          <h2 className="text-lg font-medium text-slate-800 mb-3">Weather Information</h2>
          {emergencyContacts.weather.map((contact, index) => (
            <ContactCard key={index} contact={contact} category="weather" />
          ))}
        </div>
      </div>
    </div>
  );
}