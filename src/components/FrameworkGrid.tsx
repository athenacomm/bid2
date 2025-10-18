
import FrameworkCard from './FrameworkCard';

const FrameworkGrid = () => {
  const frameworks = [
    {
      id: 1,
      title: "Technology Products and Associated Services (TPAS)",
      agency: "Crown Commercial Service",
      category: "Technology",
      expiryDate: "31 Oct 2025",
      description: "Comprehensive framework for technology products including hardware, software, and associated services for public sector organizations.",
      value: "£2.5B",
      status: "Active" as const,
      isNew: true
    },
    {
      id: 2,
      title: "Management Consultancy Framework Three (MCF3)",
      agency: "Crown Commercial Service",
      category: "Consultancy",
      expiryDate: "12 Dec 2024",
      description: "Framework for management consultancy services including strategy, operations, and transformation consulting.",
      value: "£3.2B",
      status: "Active" as const
    },
    {
      id: 3,
      title: "Vehicle Purchase Framework",
      agency: "Yorkshire Purchasing Organisation",
      category: "Transport",
      expiryDate: "15 Mar 2025",
      description: "Framework for the purchase of vehicles including cars, vans, and specialist vehicles for public sector use.",
      value: "£450M",
      status: "Active" as const
    },
    {
      id: 4,
      title: "Legal Services Framework",
      agency: "Crown Commercial Service",
      category: "Legal",
      expiryDate: "30 Jun 2025",
      description: "Comprehensive legal services framework covering commercial law, employment law, and regulatory compliance.",
      value: "£800M",
      status: "Active" as const,
      isNew: true
    },
    {
      id: 5,
      title: "Facilities Management Framework",
      agency: "Eastern Shires Purchasing Organisation",
      category: "Facilities",
      expiryDate: "22 Aug 2024",
      description: "Framework for facilities management services including cleaning, security, and maintenance services.",
      value: "£1.1B",
      status: "Active" as const
    },
    {
      id: 6,
      title: "Construction Works Framework",
      agency: "London Borough Framework",
      category: "Construction",
      expiryDate: "10 Nov 2025",
      description: "Framework for construction works including building, civil engineering, and infrastructure projects.",
      value: "£2.8B",
      status: "Active" as const
    },
    {
      id: 7,
      title: "Professional Services Framework",
      agency: "Scotland Excel",
      category: "Professional Services",
      expiryDate: "05 Jan 2025",
      description: "Framework for professional services including HR, finance, and project management consultancy.",
      value: "£650M",
      status: "Active" as const
    },
    {
      id: 8,
      title: "Utilities Framework",
      agency: "NEPO (North Eastern Purchasing Organisation)",
      category: "Utilities",
      expiryDate: "18 Sep 2024",
      description: "Framework for utilities services including electricity, gas, and water supply for public sector organizations.",
      value: "£1.5B",
      status: "Active" as const
    }
  ];

  // Cap the frameworks to show only the first 4
  const displayedFrameworks = frameworks.slice(0, 4);

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-biddable-navy mb-4">
            Featured Frameworks
          </h2>
          <p className="text-lg text-gray-600">
            Explore active public sector tender frameworks and procurement opportunities
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {displayedFrameworks.map((framework) => (
            <FrameworkCard
              key={framework.id}
              title={framework.title}
              agency={framework.agency}
              category={framework.category}
              expiryDate={framework.expiryDate}
              description={framework.description}
              value={framework.value}
              status={framework.status}
              isNew={framework.isNew}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FrameworkGrid;
