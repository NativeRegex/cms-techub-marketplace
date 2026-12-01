import { Link } from 'react-router-dom';
import {
  IconCode, IconWifi, IconWrench, IconServer,
  IconShield, IconDatabase, IconBook, IconCloud
} from '../Icons';

const ICON_MAP = {
  code:     IconCode,
  wifi:     IconWifi,
  wrench:   IconWrench,
  server:   IconServer,
  shield:   IconShield,
  database: IconDatabase,
  book:     IconBook,
  cloud:    IconCloud,
};

export default function ServiceCard({ service }) {
  const IconComponent = ICON_MAP[service.icon] || IconCode;

  return (
    <Link to={`/services/${service.id}`} className="group">
      <div className="card-glass h-full flex flex-col">
        <div className="w-14 h-14 rounded-xl bg-[#00F0C8]/10 flex items-center justify-center mb-4 group-hover:bg-[#00F0C8]/20 transition-colors">
          <IconComponent className="w-7 h-7 text-[#00F0C8]" />
        </div>
        <div className="text-xs uppercase tracking-wider text-[#FFB020] mb-2">
          {service.category}
        </div>
        <h3 className="text-xl font-bold text-[#E6EDF3] mb-2 group-hover:text-[#00F0C8] transition-colors">
          {service.title}
        </h3>
        <p className="text-sm text-[#8B98A5] line-clamp-3 mb-4 flex-1">
          {service.description}
        </p>
        <div className="flex justify-between items-center pt-4 border-t border-[#00F0C8]/10">
          <span className="text-[#00F0C8] font-semibold text-sm">{service.price}</span>
          <span className="text-[#00F0C8] text-sm group-hover:translate-x-1 transition-transform">
            Learn more →
          </span>
        </div>
      </div>
    </Link>
  );
}
