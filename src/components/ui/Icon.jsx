import {
  ArrowUpRight, BadgeCheck, Briefcase, Building2, Check, ChevronDown, ChevronUp, Copy, Download,
  Bot, Boxes, Cpu, FolderGit2, Gauge, Github, GraduationCap, Languages, Layers, Linkedin, Mail, Map as MapIcon, MapPin,
  Menu, Package, Phone, Route, Smartphone, User, Users, X,
} from 'lucide-react';

// Named imports keep the rest of lucide out of the bundle: add new icons here.
const icons = {
  ArrowUpRight, BadgeCheck, Briefcase, Building2, Check, ChevronDown, ChevronUp, Copy, Download,
  Bot, Boxes, Cpu, FolderGit2, Gauge, Github, GraduationCap, Languages, Layers, Linkedin, Mail, Map: MapIcon, MapPin,
  Menu, Package, Phone, Route, Smartphone, User, Users, X,
};

export function Icon({ name, size = 16, className = '' }) {
  const LucideIcon = icons[name];
  return (
    <span className={`inline-flex items-center justify-center ${className}`} aria-hidden="true">
      {LucideIcon && <LucideIcon size={size} strokeWidth={1.75} />}
    </span>
  );
}
