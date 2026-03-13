import { Navigation } from "../components/Navigation";
import { Footer } from "../components/Footer";
import {
  Brain,
  Workflow,
  BarChart3,
  Database,
  Cpu,
  Network,
  Code,
  Cloud,
  CheckCircle,
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function Services() {
  const mainServices = [
    {
      icon: <Brain className="w-12 h-12 text-blue-600" />,
      title: "AI Consulting & Strategy",
      description:
        "Expert guidance to navigate your AI transformation journey. We help you identify opportunities, develop strategies, and implement AI solutions that align with your business objectives.",
      features: [
        "AI Readiness Assessment",
        "Custom AI Strategy Development",
        "Technology Stack Selection",
        "Implementation Roadmap",
        "Change Management Support",
      ],
      image: "https://images.unsplash.com/photo-1697577418970-95d99b5a55cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwdGVjaG5vbG9neXxlbnwxfHx8fDE3NzI2OTk3NTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      icon: <Workflow className="w-12 h-12 text-blue-600" />,
      title: "Process Automation",
      description:
        "Streamline your operations with intelligent automation. From simple task automation to complex workflow orchestration, we help you work smarter, not harder.",
      features: [
        "Robotic Process Automation (RPA)",
        "Workflow Optimization",
        "Document Processing Automation",
        "Email & Communication Automation",
        "Integration with Existing Systems",
      ],
      image: "https://images.unsplash.com/photo-1716191299980-a6e8827ba10b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdXRvbWF0aW9uJTIwcm9ib3QlMjBhcm18ZW58MXx8fHwxNzcyNzk5NDQ4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      icon: <BarChart3 className="w-12 h-12 text-blue-600" />,
      title: "Machine Learning Solutions",
      description:
        "Build predictive models that learn from your data. Our ML solutions help you make data-driven decisions, forecast trends, and uncover hidden insights.",
      features: [
        "Predictive Analytics",
        "Natural Language Processing",
        "Computer Vision",
        "Recommendation Systems",
        "Anomaly Detection",
      ],
      image: "https://images.unsplash.com/photo-1717501219263-9aa2d6a768d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWNoaW5lJTIwbGVhcm5pbmclMjBuZXVyYWwlMjBuZXR3b3JrfGVufDF8fHx8MTc3Mjc3NTc3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
    {
      icon: <Database className="w-12 h-12 text-blue-600" />,
      title: "Data Analytics & Intelligence",
      description:
        "Transform raw data into actionable insights. Our analytics solutions help you understand your business better and make informed decisions.",
      features: [
        "Data Warehouse Design",
        "Business Intelligence Dashboards",
        "Real-time Analytics",
        "Data Visualization",
        "Performance Metrics & KPIs",
      ],
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzJTIwZGFzaGJvYXJkfGVufDF8fHx8MTc3Mjc5NjA3OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    },
  ];

  const additionalServices = [
    {
      icon: <Cpu className="w-8 h-8 text-purple-600" />,
      title: "AI Model Development",
      description: "Custom AI models tailored to your specific use cases",
    },
    {
      icon: <Network className="w-8 h-8 text-purple-600" />,
      title: "Neural Networks",
      description: "Deep learning solutions for complex pattern recognition",
    },
    {
      icon: <Code className="w-8 h-8 text-purple-600" />,
      title: "Custom Software Development",
      description: "Bespoke software solutions powered by AI",
    },
    {
      icon: <Cloud className="w-8 h-8 text-purple-600" />,
      title: "Cloud AI Deployment",
      description: "Scalable cloud infrastructure for your AI applications",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-purple-900 text-white pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            Our Services
          </h1>
          <p className="text-xl text-blue-100 max-w-3xl mx-auto">
            Comprehensive AI and automation solutions designed to transform your
            business operations and drive sustainable growth.
          </p>
        </div>
      </section>

      {/* Main Services */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-24">
            {mainServices.map((service, index) => (
              <div
                key={index}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? "lg:flex-row-reverse" : ""
                }`}
              >
                <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="mb-6">{service.icon}</div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">
                    {service.title}
                  </h2>
                  <p className="text-lg text-gray-600 mb-6">
                    {service.description}
                  </p>
                  <ul className="space-y-3">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-1 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <ImageWithFallback
                    src={service.image}
                    alt={service.title}
                    className="rounded-lg shadow-xl w-full h-[400px] object-cover"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Additional Capabilities
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Extended services to support your complete AI transformation
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {additionalServices.map((service, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-shadow"
              >
                <div className="mb-4">{service.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Industries We Serve
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our AI solutions are trusted across diverse sectors
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {[
              "Finance & Banking",
              "Healthcare",
              "Retail & E-commerce",
              "Manufacturing",
              "Logistics",
              "Telecommunications",
              "Energy & Utilities",
              "Insurance",
              "Real Estate",
              "Education",
            ].map((industry, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-purple-50 p-6 rounded-lg text-center hover:shadow-md transition-shadow"
              >
                <p className="font-semibold text-gray-800">{industry}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Let's Build Something Amazing
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Ready to explore how our services can transform your business?
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
          >
            Get in Touch
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
}
