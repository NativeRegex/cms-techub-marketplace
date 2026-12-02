import { 
  Shield, Database, Book, Cloud, MapPin, 
  Phone, Mail, Monitor, Wifi, Cpu, 
  Settings, ArrowRight, ArrowLeft, ChevronRight,
  Code, Wrench, Server
} from 'lucide-react';

export const IconShield = ({ className = 'w-6 h-6' }) => <Shield className={className} />;
export const IconDatabase = ({ className = 'w-6 h-6' }) => <Database className={className} />;
export const IconBook = ({ className = 'w-6 h-6' }) => <Book className={className} />;
export const IconCloud = ({ className = 'w-6 h-6' }) => <Cloud className={className} />;
export const IconMapPin = ({ className = 'w-6 h-6' }) => <MapPin className={className} />;
export const IconPhone = ({ className = 'w-6 h-6' }) => <Phone className={className} />;
export const IconMail = ({ className = 'w-6 h-6' }) => <Mail className={className} />;
export const IconMonitor = ({ className = 'w-6 h-6' }) => <Monitor className={className} />;
export const IconWifi = ({ className = 'w-6 h-6' }) => <Wifi className={className} />;
export const IconCpu = ({ className = 'w-6 h-6' }) => <Cpu className={className} />;
export const IconSettings = ({ className = 'w-6 h-6' }) => <Settings className={className} />;

// New missing icons added here:
export const IconCode = ({ className = 'w-6 h-6' }) => <Code className={className} />;
export const IconWrench = ({ className = 'w-6 h-6' }) => <Wrench className={className} />;
export const IconServer = ({ className = 'w-6 h-6' }) => <Server className={className} />;

// Arrows
export const IconArrowRight = ({ className = 'w-6 h-6' }) => <ArrowRight className={className} />;
export const IconArrowLeft = ({ className = 'w-6 h-6' }) => <ArrowLeft className={className} />;
export const IconChevronRight = ({ className = 'w-6 h-6' }) => <ChevronRight className={className} />;
